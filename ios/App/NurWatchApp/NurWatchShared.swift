import Foundation
import SwiftUI
import WidgetKit

struct WatchPrayer: Codable, Hashable {
    let at: Double
    let label: String
    var date: Date { Date(timeIntervalSince1970: at / 1000) }
}

struct WatchQuote: Codable, Hashable {
    let arabic: String
    let text: String
    let source: String
}

struct WatchSchedule: Codable {
    let city: String
    let zone: String
    let lang: String
    let hijri: String?
    let quote: WatchQuote?
    let qiblaDeg: Double?
    let kaabaKm: Double?
    let events: [WatchPrayer]

    var generatedAt: Double? = nil
    var labels: [String: String]? = nil
    func label(_ key: String, _ fallback: String) -> String {
        labels?[key] ?? fallback
    }
    var isTurkish: Bool { lang == "tr" }

    var calendar: Calendar {
        var c = Calendar(identifier: .gregorian)
        c.timeZone = TimeZone(identifier: zone) ?? .current
        return c
    }

    func time(_ date: Date) -> String {
        let f = DateFormatter()
        f.locale = Locale(identifier: "en_US_POSIX")
        f.timeZone = calendar.timeZone
        f.dateFormat = "HH:mm"
        return f.string(from: date)
    }

    func nextPrayer(after now: Date = Date()) -> WatchPrayer? {
        events.first { $0.date > now }
    }

    func todayPrayers(for now: Date = Date()) -> [WatchPrayer] {
        Array(events.filter { calendar.isDate($0.date, inSameDayAs: now) }.prefix(6))
    }

    func progressToNext(at now: Date = Date()) -> Double {
        guard let nextIdx = events.firstIndex(where: { $0.date > now }) else { return 0 }
        let nextDate = events[nextIdx].date
        let prevDate = nextIdx > 0 ? events[nextIdx - 1].date : nextDate.addingTimeInterval(-3 * 3600)
        let total = max(60, nextDate.timeIntervalSince(prevDate))
        let elapsed = max(0, min(total, now.timeIntervalSince(prevDate)))
        return elapsed / total
    }

    var resolvedQuote: WatchQuote {
        if let q = quote, (!q.text.isEmpty || !q.arabic.isEmpty) { return q }
        return WatchQuote(
            arabic: "فَإِنَّ مَعَ الْعُسْرِ يُسْرًا ۝ إِنَّ مَعَ الْعُسْرِ يُسْرًا",
            text: isTurkish ? "Şüphesiz güçlükle beraber bir kolaylık vardır." : "Indeed, with hardship comes ease.",
            source: isTurkish ? "İnşirah Suresi, 94/5–6" : "Surah Ash-Sharh, 94:5–6"
        )
    }

    static func waiting() -> WatchSchedule {
        WatchSchedule(city: "", zone: TimeZone.current.identifier, lang: Locale.preferredLanguages.first?.components(separatedBy: "-").first ?? "en", hijri: nil, quote: nil, qiblaDeg: nil, kaabaKm: nil, events: [])
    }

    static func sample(now: Date = Date()) -> WatchSchedule {
        let cal = Calendar(identifier: .gregorian)
        let start = cal.startOfDay(for: now)
        func mk(_ h: Int, _ m: Int, _ label: String) -> WatchPrayer {
            let d = cal.date(byAdding: .minute, value: h * 60 + m, to: start) ?? now
            return WatchPrayer(at: d.timeIntervalSince1970 * 1000, label: label)
        }
        let today = [
            mk(5, 42, "İmsak"),
            mk(7, 10, "Güneş"),
            mk(13, 05, "Öğle"),
            mk(16, 15, "İkindi"),
            mk(18, 48, "Akşam"),
            mk(20, 12, "Yatsı")
        ]
        let tomorrowFajr = WatchPrayer(
            at: (cal.date(byAdding: .day, value: 1, to: today[0].date) ?? now.addingTimeInterval(3600)).timeIntervalSince1970 * 1000,
            label: "İmsak"
        )
        return WatchSchedule(
            city: "İstanbul",
            zone: TimeZone.current.identifier,
            lang: "tr",
            hijri: "Nur-u Dua",
            quote: WatchQuote(
                arabic: "فَإِنَّ مَعَ الْعُسْرِ يُسْرًا ۝ إِنَّ مَعَ الْعُسْرِ يُسْرًا",
                text: "Şüphesiz güçlükle beraber bir kolaylık vardır.",
                source: "İnşirah Suresi, 94/5–6"
            ),
            qiblaDeg: 151.6,
            kaabaKm: 2398,
            events: today + [tomorrowFajr]
        )
    }
}

enum NurWatchStore {
    static let appGroupId = "group.com.nurudua.ezanvakitleri"
    static let fileName = "prayer-widget.json"
    private static let fallbackKey = "nur_watch_schedule_json"

    static func save(json: String) {
        guard let data = json.data(using: .utf8) else { return }
        if let folder = FileManager.default.containerURL(forSecurityApplicationGroupIdentifier: appGroupId) {
            try? data.write(to: folder.appendingPathComponent(fileName), options: .atomic)
        }
        UserDefaults.standard.set(json, forKey: fallbackKey)
        WidgetCenter.shared.reloadAllTimelines()
    }

    static func load() -> WatchSchedule? {
        if let folder = FileManager.default.containerURL(forSecurityApplicationGroupIdentifier: appGroupId),
           let data = try? Data(contentsOf: folder.appendingPathComponent(fileName)),
           let parsed = try? JSONDecoder().decode(WatchSchedule.self, from: data),
           !parsed.events.isEmpty {
            return parsed
        }
        if let raw = UserDefaults.standard.string(forKey: fallbackKey),
           let data = raw.data(using: .utf8),
           let parsed = try? JSONDecoder().decode(WatchSchedule.self, from: data),
           !parsed.events.isEmpty {
            return parsed
        }
        return nil
    }
}

enum NurWatchPalette {
    static let bgTop = Color(red: 11/255, green: 34/255, blue: 32/255)
    static let bgMid = Color(red: 14/255, green: 30/255, blue: 48/255)
    static let bgBottom = Color(red: 7/255, green: 14/255, blue: 24/255)
    static let gold = Color(red: 235/255, green: 202/255, blue: 122/255)
    static let emerald = Color(red: 46/255, green: 196/255, blue: 132/255)
    static let cream = Color(red: 245/255, green: 243/255, blue: 235/255)
    static let muted = Color(red: 194/255, green: 214/255, blue: 206/255)

    static var background: LinearGradient {
        LinearGradient(colors: [bgTop, bgMid, bgBottom], startPoint: .topLeading, endPoint: .bottomTrailing)
    }
}
