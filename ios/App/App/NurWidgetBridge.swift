import Foundation
import Capacitor
import WidgetKit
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
        CAPPluginMethod(name: "update", returnType: CAPPluginReturnPromise)
    ]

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
