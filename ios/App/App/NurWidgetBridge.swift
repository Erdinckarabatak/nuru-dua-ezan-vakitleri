import Foundation
import Capacitor
import WidgetKit
import UserNotifications
import UIKit
import AVFoundation
import WatchConnectivity

final class NurWatchPhoneRelay: NSObject, WCSessionDelegate {
    static let shared = NurWatchPhoneRelay()
    private var lastPayload: String?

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
        lastPayload = payload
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
            try session.updateApplicationContext(["payload": payload, "ts": Date().timeIntervalSince1970])
        } catch {
            session.transferUserInfo(["payload": payload, "ts": Date().timeIntervalSince1970])
        }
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
        guard let source = Bundle.main.url(forResource:filename, withExtension:nil, subdirectory:"public/audio/adhan") else { return .default }
        let folder = FileManager.default.urls(for:.libraryDirectory, in:.userDomainMask)[0].appendingPathComponent("Sounds")
        try FileManager.default.createDirectory(at:folder, withIntermediateDirectories:true)
        let name = "nur-" + (filename as NSString).deletingPathExtension + ".caf"
        let target = folder.appendingPathComponent(name)
        if !FileManager.default.fileExists(atPath:target.path) {
            let input = try AVAudioFile(forReading:source)
            let format = input.processingFormat
            let frames = AVAudioFrameCount(min(input.length, AVAudioFramePosition(format.sampleRate * 28)))
            guard frames > 0, let buffer = AVAudioPCMBuffer(pcmFormat:format, frameCapacity:frames) else { return .default }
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
            let own = pending.filter { $0.identifier.hasPrefix("nur.prayer.") }
            // Leave space for the test alert without displacing a prayer.
            let otherCount = pending.count - own.count
            let reserve = pending.contains { $0.identifier == "nur.test.prayer" } ? 0 : 1
            let selected = events.prefix(max(0, 64 - otherCount - reserve))
            if events.isEmpty {
                center.removePendingNotificationRequests(withIdentifiers: ["nur.test.prayer"])
            }
            let ids = Set(selected.compactMap { ($0["at"] as? NSNumber)?.stringValue }.map { "nur.prayer." + $0 })
            center.removePendingNotificationRequests(withIdentifiers:own.map { $0.identifier }.filter { !ids.contains($0) })
            let auth = await center.notificationSettings().authorizationStatus
            guard auth == .authorized || auth == .provisional else { call.resolve(); return }
            do {
                for row in selected {
                    guard let at = row["at"] as? NSNumber else { continue }
                    let interval = at.doubleValue / 1000 - Date().timeIntervalSince1970
                    guard interval >= 1 else { continue }
                    let content = UNMutableNotificationContent()
                    content.title = row["title"] as? String ?? "Nur-u Dua"
                    content.body = row["body"] as? String ?? ""
                    if (row["mode"] as? String) != "silent" {
                        let asset = row["mode"] as? String == "chime" ? "nur-work-chime.wav" : (row["asset"] as? String ?? "")
                        content.sound = (try? prayerSound(asset)) ?? .default
                    }
                    try await center.add(UNNotificationRequest(identifier:"nur.prayer." + at.stringValue,content:content,trigger:UNTimeIntervalNotificationTrigger(timeInterval:interval,repeats:false)))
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
              let url = FileManager.default.containerURL(forSecurityApplicationGroupIdentifier: "group.com.nurudua.ezanvakitleri"),
              let data = json.data(using: .utf8) else {
            call.reject("Widget App Group is not configured")
            return
        }
        do {
            let file = url.appendingPathComponent("prayer-widget.json")
            if (try? Data(contentsOf: file)) != data {
                try data.write(to: file, options: .atomic)
                WidgetCenter.shared.reloadAllTimelines()
            }
            NurWatchPhoneRelay.shared.push(payload: json)
            call.resolve()
        } catch { call.reject("Widget data could not be saved") }
    }
}

public class NurBridgeViewController: CAPBridgeViewController {
    public override func capacitorDidLoad() {
        bridge?.registerPluginInstance(NurWidgetBridge())
    }
}
