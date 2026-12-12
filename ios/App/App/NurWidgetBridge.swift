import Foundation
import Capacitor
import WidgetKit
import UserNotifications
import UIKit
import AVFoundation
import WatchConnectivity

final class NurWatchPhoneRelay: NSObject, WCSessionDelegate {
    static let shared = NurWatchPhoneRelay()
    private let payloadLock = NSLock()
    private var cachedPayload: String?
    private var lastPayload: String? {
        payloadLock.lock()
        defer { payloadLock.unlock() }
        return cachedPayload
    }

    private override init() {
        super.init()
    }

    func activate() {
        guard WCSession.isSupported() else { return }
        let session = WCSession.default
        if session.delegate == nil {
            session.delegate = self
            session.activate()
        }
    }

    func push(payload: String) {
        payloadLock.lock()
        defer { payloadLock.unlock() }
        // Ignore a late activation replay if a newer city arrived meanwhile.
        if let old = cachedPayload, old != payload, timestamp(old) > timestamp(payload) { return }
        cachedPayload = payload
        guard WCSession.isSupported() else { return }
        let session = WCSession.default
        if session.delegate == nil {
            session.delegate = self
            session.activate()
            return
        }
        guard session.activationState == .activated else { return }
        guard session.isPaired, session.isWatchAppInstalled else { return }
        do {
            try session.updateApplicationContext(["payload": payload])
            if session.isReachable {
                session.sendMessage(["payload": payload], replyHandler: nil, errorHandler: { _ in })
            }
        } catch {
            session.transferUserInfo(["payload": payload, "ts": Date().timeIntervalSince1970])
        }
    }

    private func timestamp(_ value: String) -> Double {
        let dict = try? JSONSerialization.jsonObject(with: Data(value.utf8)) as? [String: Any]
        return (dict?["generatedAt"] as? NSNumber)?.doubleValue ?? 0
    }

    private func loadCachedPayload() -> String? {
        if let lastPayload { return lastPayload }
        guard let url = FileManager.default.containerURL(forSecurityApplicationGroupIdentifier: "group.com.nurudua.ezanvakitleri"),
              let data = try? Data(contentsOf: url.appendingPathComponent("prayer-widget.json")),
              let text = String(data: data, encoding: .utf8) else { return nil }
        return text
    }

    func session(_ session: WCSession, activationDidCompleteWith activationState: WCSessionActivationState, error: Error?) {
        guard activationState == .activated, let payload = loadCachedPayload() else { return }
        push(payload: payload)
    }

    func sessionWatchStateDidChange(_ session: WCSession) {
        guard let payload = loadCachedPayload() else { return }
        push(payload: payload)
    }

    func sessionDidBecomeInactive(_ session: WCSession) {}

    func sessionDidDeactivate(_ session: WCSession) {
        session.activate()
    }

    func session(_ session: WCSession, didReceiveMessage message: [String: Any], replyHandler: @escaping ([String: Any]) -> Void) {
        if message["request"] as? String == "sync", let payload = loadCachedPayload() {
            replyHandler(["payload": payload])
        } else {
            replyHandler([:])
        }
    }
}

@objc(NurWidgetBridge)
public class NurWidgetBridge: CAPPlugin, CAPBridgedPlugin {
    public let identifier = "NurWidgetBridge"
    public let jsName = "NurWidget"
    public let pluginMethods: [CAPPluginMethod] = [
        CAPPluginMethod(name: "allowPrayerAlerts", returnType: CAPPluginReturnPromise),
        CAPPluginMethod(name: "prayerStatus", returnType: CAPPluginReturnPromise),
        CAPPluginMethod(name: "openPrayerSettings", returnType: CAPPluginReturnPromise),
        CAPPluginMethod(name: "testPrayerAlert", returnType: CAPPluginReturnPromise),
        CAPPluginMethod(name: "schedulePrayerAlerts", returnType: CAPPluginReturnPromise),
        CAPPluginMethod(name: "update", returnType: CAPPluginReturnPromise)
    ]

    @objc public func allowPrayerAlerts(_ call: CAPPluginCall) {
        UNUserNotificationCenter.current().requestAuthorization(options: [.alert, .sound]) { granted, error in
            if let error { call.reject(error.localizedDescription) } else { call.resolve(["granted":granted]) }
        }
    }

    @objc public func prayerStatus(_ call: CAPPluginCall) {
        Task {
            let center = UNUserNotificationCenter.current()
            let settings = await center.notificationSettings()
            let requests = await center.pendingNotificationRequests()
            // Each pending prayer identifier contains its absolute delivery time in ms.
            // A relative trigger by itself cannot tell us when it was registered.
            let prefix = "nur.prayer."
            let now = Date().timeIntervalSince1970 * 1000
            let next = requests.compactMap { request -> Double? in
                guard request.identifier.hasPrefix(prefix),
                      let at = Double(request.identifier.dropFirst(prefix.count)), at > now else { return nil }
                return at
            }.min()
            call.resolve([
                "notifications": settings.authorizationStatus == .authorized && settings.alertSetting == .enabled && settings.lockScreenSetting != .disabled,
                "canRequest": settings.authorizationStatus == .notDetermined || settings.authorizationStatus == .provisional,
                "sounds": settings.soundSetting == .enabled,
                "nextAt": next ?? 0,
                "exact": true
            ])
        }
    }

    @objc public func openPrayerSettings(_ call: CAPPluginCall) {
        DispatchQueue.main.async {
            guard let url = URL(string: UIApplication.openNotificationSettingsURLString) else {
                call.reject("Notification settings unavailable")
                return
            }
            UIApplication.shared.open(url) { opened in
                if opened { call.resolve() } else { call.reject("Unable to open settings") }
            }
        }
    }

    @objc public func testPrayerAlert(_ call: CAPPluginCall) {
        guard let asset = call.getString("asset"), let mode = call.getString("mode") else {
            call.reject("Missing alert sound")
            return
        }
        Task {
            let center = UNUserNotificationCenter.current()
            let settings = await center.notificationSettings()
            guard settings.authorizationStatus == .authorized, settings.alertSetting == .enabled && settings.lockScreenSetting != .disabled,
                  mode == "silent" || settings.soundSetting == .enabled else {
                call.reject("Notification access required")
                return
            }
            do {
                let content = UNMutableNotificationContent()
                content.title = "Nur-u Dua"
                content.body = call.getString("body") ?? "Ezan bildirim testi"
                if mode != "silent" {
                    content.sound = try prayerSound(mode == "chime" ? "nur-work-chime.wav" : asset)
                }
                let trigger = UNTimeIntervalNotificationTrigger(timeInterval: 15, repeats: false)
                try await center.add(UNNotificationRequest(identifier: "nur.test.prayer", content: content, trigger: trigger))
                call.resolve()
            } catch { call.reject(error.localizedDescription) }
        }
    }

    private func prayerSound(_ asset: String) throws -> UNNotificationSound {
        let filename = (asset as NSString).lastPathComponent
        guard !filename.isEmpty, let source = Bundle.main.url(forResource:filename, withExtension:nil, subdirectory:"public/audio/adhan") else {
            throw CocoaError(.fileNoSuchFile)
        }
        let folder = FileManager.default.urls(for:.libraryDirectory, in:.userDomainMask)[0].appendingPathComponent("Sounds")
        try FileManager.default.createDirectory(at:folder, withIntermediateDirectories:true)
        let name = "nur-" + (filename as NSString).deletingPathExtension + ".caf"
        let target = folder.appendingPathComponent(name)
        if !FileManager.default.fileExists(atPath:target.path) {
            let input = try AVAudioFile(forReading:source)
            let format = input.processingFormat
            let frames = AVAudioFrameCount(min(input.length, AVAudioFramePosition(format.sampleRate * 28)))
            guard frames > 0, let buffer = AVAudioPCMBuffer(pcmFormat:format, frameCapacity:frames) else { throw CocoaError(.fileReadCorruptFile) }
            try input.read(into:buffer, frameCount:frames)
            let temp = folder.appendingPathComponent(UUID().uuidString + ".caf")
            defer { try? FileManager.default.removeItem(at:temp) }
            do {
                let file = try AVAudioFile(forWriting:temp, settings:[AVFormatIDKey:kAudioFormatLinearPCM, AVSampleRateKey:format.sampleRate, AVNumberOfChannelsKey:format.channelCount, AVLinearPCMBitDepthKey:16, AVLinearPCMIsFloatKey:false, AVLinearPCMIsBigEndianKey:false])
                try file.write(from:buffer)
            }
            try FileManager.default.moveItem(at:temp,to:target)
        }
        return UNNotificationSound(named:UNNotificationSoundName(rawValue:name))
    }

    @objc public func schedulePrayerAlerts(_ call: CAPPluginCall) {
        let events = call.getArray("events", JSObject.self) ?? []
        Task {
            let center = UNUserNotificationCenter.current()
            let pending = await center.pendingNotificationRequests()
            let own = pending.filter { $0.identifier.hasPrefix("nur.prayer.") || $0.identifier.hasPrefix("nur.reminder.") }
            // Leave space for the test alert without displacing a prayer.
            let otherCount = pending.count - own.count
            let reserve = pending.contains { $0.identifier == "nur.test.prayer" } ? 0 : 1
            let now = Date().timeIntervalSince1970 * 1000
            let selected = events.filter { (($0["at"] as? NSNumber)?.doubleValue ?? 0) > now + 1000 }
                .prefix(max(0, 64 - otherCount - reserve))
            if events.isEmpty {
                center.removePendingNotificationRequests(withIdentifiers: ["nur.test.prayer"])
            }
            func identifier(_ row: JSObject) -> String? {
                guard let at = row["at"] as? NSNumber else { return nil }
                let prefix = row["kind"] as? String == "reminder" ? "nur.reminder." : "nur.prayer."
                return prefix + at.stringValue
            }
            let ids = Set(selected.compactMap(identifier))
            center.removePendingNotificationRequests(withIdentifiers:own.map { $0.identifier }.filter { !ids.contains($0) })
            let auth = await center.notificationSettings().authorizationStatus
            guard auth == .authorized || auth == .provisional else { call.resolve(); return }
            do {
                for row in selected {
                    guard let at = row["at"] as? NSNumber, let requestID = identifier(row) else { continue }
                    let fireDate = Date(timeIntervalSince1970: at.doubleValue / 1000)
                    let content = UNMutableNotificationContent()
                    content.title = row["title"] as? String ?? "Nur-u Dua"
                    content.body = row["body"] as? String ?? ""
                    if (row["mode"] as? String) != "silent" {
                        let asset = row["mode"] as? String == "chime" ? "nur-work-chime.wav" : (row["asset"] as? String ?? "")
                        content.sound = (try? prayerSound(asset)) ?? .default
                    }
                    guard fireDate.timeIntervalSinceNow >= 1 else { continue }
                    var utc = Calendar(identifier: .gregorian)
                    utc.timeZone = TimeZone(secondsFromGMT: 0)!
                    let parts = utc.dateComponents([.year, .month, .day, .hour, .minute, .second, .timeZone], from: fireDate)
                    let trigger = UNCalendarNotificationTrigger(dateMatching: parts, repeats: false)
                    try await center.add(UNNotificationRequest(identifier: requestID, content: content, trigger: trigger))
                }
                call.resolve()
            } catch { call.reject(error.localizedDescription) }
        }
    }
    public override func load() {
        NurWatchPhoneRelay.shared.activate()
    }

    @objc public func update(_ call: CAPPluginCall) {
        guard let json = call.getString("payload"), json.utf8.count < 250000,
              let data = json.data(using: .utf8) else {
            call.reject("Invalid prayer schedule")
            return
        }
        NurWatchPhoneRelay.shared.push(payload: json)
        guard let url = FileManager.default.containerURL(forSecurityApplicationGroupIdentifier: "group.com.nurudua.ezanvakitleri") else {
            call.reject("Widget App Group is not configured")
            return
        }
        do {
            let file = url.appendingPathComponent("prayer-widget.json")
            if (try? Data(contentsOf: file)) != data {
                try data.write(to: file, options: .atomic)
                WidgetCenter.shared.reloadAllTimelines()
            }
            call.resolve()
        } catch { call.reject("Widget data could not be saved") }
    }
}

public class NurBridgeViewController: CAPBridgeViewController {
    public override func capacitorDidLoad() {
        bridge?.registerPluginInstance(NurWidgetBridge())
    }
}
