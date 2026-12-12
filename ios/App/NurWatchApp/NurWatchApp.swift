import SwiftUI
import WatchKit
import WatchConnectivity
import CoreLocation

final class WatchSyncManager: NSObject, ObservableObject, WCSessionDelegate {
    @Published var schedule: WatchSchedule
    @Published var isSyncedFromPhone: Bool

    override init() {
        if let stored = NurWatchStore.load() {
            self.schedule = stored
            self.isSyncedFromPhone = true
        } else {
            self.schedule = WatchSchedule.waiting()
            self.isSyncedFromPhone = false
        }
        super.init()
        activateSession()
    }

    func activateSession() {
        guard WCSession.isSupported() else { return }
        let session = WCSession.default
        session.delegate = self
        session.activate()
    }

    func requestSync() {
        guard WCSession.isSupported() else { return }
        let session = WCSession.default
        guard session.activationState == .activated else { return }
        if !session.receivedApplicationContext.isEmpty {
            apply(dictionary: session.receivedApplicationContext)
        }
        guard session.isReachable else { return }
        session.sendMessage(["request": "sync"], replyHandler: { [weak self] reply in
            self?.apply(dictionary: reply)
        }, errorHandler: nil)
    }

    private func apply(dictionary: [String: Any]) {
        guard let payload = dictionary["payload"] as? String,
              let data = payload.data(using: .utf8),
              let decoded = try? JSONDecoder().decode(WatchSchedule.self, from: data),
              !decoded.events.isEmpty else { return }
        DispatchQueue.main.async {
            guard !decoded.city.isEmpty, TimeZone(identifier: decoded.zone) != nil,
                  decoded.nextPrayer() != nil,
                  (decoded.generatedAt ?? 0) >= (self.schedule.generatedAt ?? 0) else { return }
            if let stamp = decoded.generatedAt, stamp == self.schedule.generatedAt && self.isSyncedFromPhone { return }
            NurWatchStore.save(json: payload)
            self.schedule = decoded
            self.isSyncedFromPhone = true
        }
    }

    func session(_ session: WCSession, activationDidCompleteWith activationState: WCSessionActivationState, error: Error?) {
        guard activationState == .activated else { return }
        requestSync()
    }

    func sessionReachabilityDidChange(_ session: WCSession) {
        if session.isReachable { requestSync() }
    }

    func session(_ session: WCSession, didReceiveApplicationContext applicationContext: [String: Any]) {
        apply(dictionary: applicationContext)
    }

    func session(_ session: WCSession, didReceiveMessage message: [String: Any]) {
        apply(dictionary: message)
    }

    func session(_ session: WCSession, didReceiveUserInfo userInfo: [String: Any] = [:]) {
        apply(dictionary: userInfo)
    }
}

final class WatchCompassManager: NSObject, ObservableObject, CLLocationManagerDelegate {
    @Published var heading: Double = 0
    @Published var hasHeading: Bool = false
    private let manager = CLLocationManager()

    override init() {
        super.init()
        manager.delegate = self
        manager.headingFilter = 2
    }

    func start() {
        guard CLLocationManager.headingAvailable() else {
            hasHeading = false
            return
        }
        if manager.authorizationStatus == .notDetermined {
            manager.requestWhenInUseAuthorization()
        }
        manager.startUpdatingHeading()
    }

    func stop() {
        manager.stopUpdatingHeading()
    }

    func locationManager(_ manager: CLLocationManager, didUpdateHeading newHeading: CLHeading) {
        let value = newHeading.trueHeading >= 0 ? newHeading.trueHeading : newHeading.magneticHeading
        guard value >= 0 else { return }
        DispatchQueue.main.async {
            self.heading = value
            self.hasHeading = true
        }
    }
}

@main
struct NurWatchApp: App {
    @StateObject private var sync = WatchSyncManager()

    var body: some Scene {
        WindowGroup {
            NurWatchRootView()
                .environmentObject(sync)
        }
    }
}

struct NurWatchRootView: View {
    @EnvironmentObject private var sync: WatchSyncManager
    @State private var selectedTab = 0
    @Environment(\.scenePhase) private var scenePhase

    private var syncButton: some View {
        Button {
            sync.requestSync()
        } label: {
            Label(sync.schedule.label("sync", sync.schedule.isTurkish ? "iPhone ile Eşitle" : "Sync with iPhone"), systemImage: "arrow.triangle.2.circlepath")
        }.buttonStyle(.bordered).padding()
    }

    var body: some View {
        TabView(selection: $selectedTab) {
            Group {
                if sync.isSyncedFromPhone && sync.schedule.nextPrayer() != nil {
                    WatchPrayersView()
                } else {
                    syncButton
                }
            }.tag(0)
            WatchZikirmatikView().tag(1)
            Group {
                if sync.isSyncedFromPhone && sync.schedule.qiblaDeg != nil && sync.schedule.kaabaKm != nil {
                    WatchQiblaView()
                } else { syncButton }
            }.tag(2)
            WatchVerseView().tag(3)
        }
        .tabViewStyle(.page)
        .onChange(of: scenePhase) { phase in
            if phase == .active { sync.requestSync() }
        }
        .onAppear {
            sync.requestSync()
        }
    }
}

// MARK: - 1. Namaz Vakitleri + Canlı Geri Sayım
private struct WatchPrayersView: View {
    @EnvironmentObject private var sync: WatchSyncManager

    var body: some View {
        TimelineView(.periodic(from: .now, by: 30)) { context in
            let now = context.date
            let s = sync.schedule
            let next = s.nextPrayer(after: now)
            let today = s.todayPrayers(for: now)

            ScrollView {
                VStack(alignment: .leading, spacing: 5) {
                    HStack(spacing: 4) {
                        Image(systemName: "moon.stars.fill")
                            .font(.system(size: 10))
                            .foregroundColor(NurWatchPalette.gold)
                        Text(s.city)
                            .font(.system(size: 11, weight: .bold))
                            .foregroundColor(NurWatchPalette.gold)
                            .lineLimit(1)
                        Spacer(minLength: 2)
                        if let hijri = s.hijri, !hijri.isEmpty {
                            Text(hijri)
                                .font(.system(size: 9, weight: .semibold))
                                .foregroundColor(NurWatchPalette.muted)
                                .lineLimit(1)
                        }
                    }

                    if let next = next {
                        VStack(alignment: .leading, spacing: 2) {
                            Text((sync.schedule.label("next", s.isTurkish ? "Sıradaki" : "Next")) + " · " + next.label)
                                .font(.system(size: 10, weight: .bold))
                                .foregroundColor(NurWatchPalette.muted)
                            HStack(alignment: .firstTextBaseline, spacing: 5) {
                                Text(s.time(next.date))
                                    .font(.system(size: 21, weight: .heavy, design: .rounded))
                                    .foregroundColor(NurWatchPalette.gold)
                                    .monospacedDigit()
                                Spacer(minLength: 2)
                                Text(next.date, style: .timer)
                                    .font(.system(size: 12.5, weight: .bold, design: .rounded))
                                    .foregroundColor(NurWatchPalette.cream)
                                    .monospacedDigit()
                                    .multilineTextAlignment(.trailing)
                            }
                        }
                        .padding(.horizontal, 8)
                        .padding(.vertical, 6)
                        .background(Color.white.opacity(0.08))
                        .overlay(
                            RoundedRectangle(cornerRadius: 10)
                                .stroke(NurWatchPalette.gold.opacity(0.42), lineWidth: 1)
                        )
                        .clipShape(RoundedRectangle(cornerRadius: 10))
                    }

                    VStack(spacing: 3) {
                        ForEach(today, id: \.self) { p in
                            let isNext = p.at == next?.at
                            HStack {
                                Text(p.label)
                                    .font(.system(size: 11, weight: isNext ? .heavy : .semibold))
                                    .foregroundColor(isNext ? NurWatchPalette.bgBottom : NurWatchPalette.cream)
                                Spacer()
                                Text(s.time(p.date))
                                    .font(.system(size: 11.5, weight: .heavy, design: .rounded))
                                    .foregroundColor(isNext ? NurWatchPalette.bgBottom : NurWatchPalette.gold)
                                    .monospacedDigit()
                            }
                            .padding(.horizontal, 8)
                            .padding(.vertical, 4.5)
                            .background(isNext ? NurWatchPalette.gold : Color.white.opacity(0.06))
                            .clipShape(RoundedRectangle(cornerRadius: 8))
                        }
                    }

                    Group {
                        Button {
                            sync.requestSync()
                        } label: {
                            Label(
                                sync.schedule.label("sync", s.isTurkish ? "iPhone ile Eşitle" : "Sync with iPhone"),
                                systemImage: "arrow.triangle.2.circlepath"
                            )
                            .font(.system(size: 11, weight: .bold))
                        }
                        .buttonStyle(.bordered)
                        .tint(NurWatchPalette.gold)
                    }
                }
                .padding(.horizontal, 6)
                .padding(.vertical, 4)
            }
            .background(NurWatchPalette.background.ignoresSafeArea())
        }
    }
}

// MARK: - 2. Titreşimli 33-33-33 Zikirmatik (Digital Crown destekli)
private struct WatchZikirmatikView: View {
    @EnvironmentObject private var sync: WatchSyncManager
    @AppStorage("nur_watch_zikir_count") private var count: Int = 0
    @AppStorage("nur_watch_zikir_total") private var totalCount: Int = 0
    @AppStorage("nur_watch_zikir_mode") private var tesbihatMode: Bool = true
    @State private var crownValue: Double = 0
    @State private var lastCrownStep: Int = 0

    private var currentPhrase: String {
        let tr = sync.schedule.isTurkish
        if !tesbihatMode { return sync.schedule.label("free", tr ? "Serbest Zikir" : "Free Dhikr") }
        let idx = (count % 99) / 33
        switch idx {
        case 0: return "Sübhanallah"
        case 1: return "Elhamdülillah"
        default: return "Allahu Ekber"
        }
    }

    private var stageCount: Int {
        tesbihatMode ? (count % 33) : count
    }

    private var ringProgress: Double {
        if !tesbihatMode { return Double(count % 33) / 33.0 }
        let mod = count % 33
        return (mod == 0 && count > 0) ? 1.0 : Double(mod) / 33.0
    }

    private func increment() {
        count += 1
        totalCount += 1
        let device = WKInterfaceDevice.current()
        if tesbihatMode {
            if count % 99 == 0 {
                device.play(.success)
            } else if count % 33 == 0 {
                device.play(.directionUp)
            } else {
                device.play(.click)
            }
        } else if count % 33 == 0 {
            device.play(.directionUp)
        } else {
            device.play(.click)
        }
    }

    var body: some View {
        let tr = sync.schedule.isTurkish
        VStack(spacing: 6) {
            HStack {
                Text(currentPhrase)
                    .font(.system(size: 12, weight: .bold))
                    .foregroundColor(NurWatchPalette.gold)
                    .lineLimit(1)
                Spacer()
                Button {
                    tesbihatMode.toggle()
                    WKInterfaceDevice.current().play(.click)
                } label: {
                    Text(tesbihatMode ? "33×3" : "∞")
                        .font(.system(size: 10, weight: .heavy))
                        .foregroundColor(NurWatchPalette.bgBottom)
                        .padding(.horizontal, 6)
                        .padding(.vertical, 2)
                        .background(NurWatchPalette.gold)
                        .clipShape(Capsule())
                }
                .buttonStyle(.plain)
            }
            .padding(.horizontal, 8)

            Button(action: increment) {
                ZStack {
                    Circle()
                        .stroke(Color.white.opacity(0.14), lineWidth: 9)
                    Circle()
                        .trim(from: 0, to: ringProgress)
                        .stroke(
                            NurWatchPalette.gold,
                            style: StrokeStyle(lineWidth: 9, lineCap: .round)
                        )
                        .rotationEffect(.degrees(-90))
                        .animation(.easeOut(duration: 0.16), value: ringProgress)

                    VStack(spacing: 1) {
                        Text("\(tesbihatMode ? (stageCount == 0 && count > 0 ? 33 : stageCount) : count)")
                            .font(.system(size: 32, weight: .heavy, design: .rounded))
                            .foregroundColor(NurWatchPalette.cream)
                            .monospacedDigit()
                        Text(tesbihatMode ? "/ 33  (\(count % 99 == 0 && count > 0 ? 99 : count % 99)/99)" : (sync.schedule.label("tap", tr ? "Dokun" : "Tap")))
                            .font(.system(size: 10, weight: .semibold))
                            .foregroundColor(NurWatchPalette.muted)
                    }
                }
                .frame(width: 108, height: 108)
            }
            .buttonStyle(.plain)
            .focusable(true)
            .digitalCrownRotation(
                $crownValue,
                from: 0,
                through: 9999,
                by: 1,
                sensitivity: .low,
                isContinuous: true,
                isHapticFeedbackEnabled: false
            )
            .onChange(of: crownValue) { newVal in
                let step = Int(newVal.rounded())
                if step > lastCrownStep {
                    lastCrownStep = step
                    increment()
                } else {
                    lastCrownStep = step
                }
            }

            HStack {
                Text("\(sync.schedule.label("total", tr ? "Toplam" : "Total")): \(totalCount)")
                    .font(.system(size: 10, weight: .semibold))
                    .foregroundColor(NurWatchPalette.muted)
                Spacer()
                Button {
                    count = 0
                    crownValue = 0
                    lastCrownStep = 0
                    WKInterfaceDevice.current().play(.retry)
                } label: {
                    Image(systemName: "arrow.counterclockwise")
                        .font(.system(size: 11, weight: .bold))
                        .foregroundColor(NurWatchPalette.gold)
                }
                .buttonStyle(.plain)
            }
            .padding(.horizontal, 10)
        }
        .frame(maxWidth: .infinity, maxHeight: .infinity)
        .background(NurWatchPalette.background.ignoresSafeArea())
    }
}

// MARK: - 3. Bilekte Canlı Kıble Pusulası
private struct WatchQiblaView: View {
    @EnvironmentObject private var sync: WatchSyncManager
    @StateObject private var compass = WatchCompassManager()
    @State private var wasAligned = false

    private var targetBearing: Double {
        sync.schedule.qiblaDeg ?? 0
    }

    private var relativeAngle: Double {
        let diff = (targetBearing - compass.heading + 540).truncatingRemainder(dividingBy: 360) - 180
        return diff
    }

    private var isAligned: Bool {
        compass.hasHeading && abs(relativeAngle) <= 8
    }

    var body: some View {
        let s = sync.schedule
        let tr = s.isTurkish
        VStack(spacing: 5) {
            HStack(spacing: 4) {
                Text(sync.schedule.label("qibla", tr ? "Kıble Pusulası" : "Qibla Compass"))
                    .font(.system(size: 11.5, weight: .bold))
                    .foregroundColor(isAligned ? NurWatchPalette.emerald : NurWatchPalette.gold)
                Spacer()
                Text("\(Int(targetBearing.rounded()))°")
                    .font(.system(size: 11, weight: .heavy, design: .rounded))
                    .foregroundColor(NurWatchPalette.cream)
                    .monospacedDigit()
            }
            .padding(.horizontal, 8)

            ZStack {
                Circle()
                    .stroke(
                        isAligned ? NurWatchPalette.emerald : NurWatchPalette.gold.opacity(0.45),
                        lineWidth: isAligned ? 5 : 3
                    )
                    .frame(width: 96, height: 96)

                // Cardinal markers rotating opposite to heading
                Text("N")
                    .font(.system(size: 9, weight: .bold))
                    .foregroundColor(NurWatchPalette.muted)
                    .offset(y: -38)
                    .rotationEffect(.degrees(-compass.heading))

                // Qibla needle
                VStack(spacing: 2) {
                    Image(systemName: "location.north.fill")
                        .font(.system(size: 26, weight: .bold))
                        .foregroundColor(isAligned ? NurWatchPalette.emerald : NurWatchPalette.gold)
                    Text("🕋")
                        .font(.system(size: 14))
                }
                .rotationEffect(.degrees(compass.hasHeading ? relativeAngle : targetBearing))
                .animation(.easeOut(duration: 0.18), value: compass.heading)
            }

            if isAligned {
                Text(sync.schedule.label("aligned", tr ? "Kıble Bulundu ✓" : "Qibla Aligned ✓"))
                    .font(.system(size: 11.5, weight: .heavy))
                    .foregroundColor(NurWatchPalette.emerald)
            } else if compass.hasHeading {
                Text(
                    relativeAngle > 0
                        ? (s.label("right", tr ? "Sağa dön" : "Turn right") + " → \(Int(abs(relativeAngle)))°")
                        : ("← " + s.label("left", tr ? "Sola dön" : "Turn left") + " \(Int(abs(relativeAngle)))°")
                )
                .font(.system(size: 11, weight: .bold))
                .foregroundColor(NurWatchPalette.cream)
                .monospacedDigit()
            } else {
                Text("\(s.city) · \(Int((s.kaabaKm ?? 0).rounded())) km")
                    .font(.system(size: 10.5, weight: .semibold))
                    .foregroundColor(NurWatchPalette.muted)
                    .lineLimit(1)
            }
        }
        .frame(maxWidth: .infinity, maxHeight: .infinity)
        .background(NurWatchPalette.background.ignoresSafeArea())
        .onAppear { compass.start() }
        .onDisappear { compass.stop() }
        .onChange(of: isAligned) { aligned in
            if aligned && !wasAligned {
                WKInterfaceDevice.current().play(.success)
            }
            wasAligned = aligned
        }
    }
}

// MARK: - 4. Gönül Ayeti / Hadisi
private struct WatchVerseView: View {
    @EnvironmentObject private var sync: WatchSyncManager

    var body: some View {
        let s = sync.schedule
        let q = s.resolvedQuote
        ScrollView {
            VStack(alignment: .leading, spacing: 7) {
                HStack(spacing: 4) {
                    Image(systemName: "sparkles")
                        .font(.caption2)
                        .foregroundColor(NurWatchPalette.gold)
                    Text(sync.schedule.label("verse", s.isTurkish ? "Gönül Ayeti" : "Daily Verse"))
                        .font(.system(size: 11.5, weight: .bold))
                        .foregroundColor(NurWatchPalette.gold)
                }

                if !q.arabic.isEmpty {
                    Text(q.arabic)
                        .font(.system(size: 15, weight: .semibold))
                        .foregroundColor(NurWatchPalette.gold)
                        .multilineTextAlignment(.trailing)
                        .frame(maxWidth: .infinity, alignment: .trailing)
                }

                Text("“\(q.text)”")
                    .font(.system(size: 12.5, weight: .medium))
                    .foregroundColor(NurWatchPalette.cream)
                    .fixedSize(horizontal: false, vertical: true)

                if !q.source.isEmpty {
                    Text(q.source)
                        .font(.system(size: 10, weight: .bold))
                        .foregroundColor(NurWatchPalette.muted)
                }
            }
            .padding(10)
            .background(Color.white.opacity(0.06))
            .overlay(
                RoundedRectangle(cornerRadius: 14)
                    .stroke(NurWatchPalette.gold.opacity(0.32), lineWidth: 1)
            )
            .clipShape(RoundedRectangle(cornerRadius: 14))
            .padding(.horizontal, 4)
            .padding(.vertical, 4)
        }
        .background(NurWatchPalette.background.ignoresSafeArea())
    }
}
