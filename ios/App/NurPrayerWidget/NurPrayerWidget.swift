import UIKit
import SwiftUI
import WidgetKit

private struct Prayer: Codable, Hashable {
    let at: Double
    let label: String
    var date: Date { Date(timeIntervalSince1970: at / 1000) }
}

private struct WidgetQuote: Codable, Hashable {
    let arabic: String
    let text: String
    let source: String
}

private struct Schedule: Codable {
    let city: String
    let zone: String
    let lang: String
    let hijri: String?
    let quote: WidgetQuote?
    let events: [Prayer]

    var generatedAt: Double? = nil
    var labels: [String: String]? = nil
    func label(_ key: String, _ fallback: String) -> String {
        labels?[key] ?? fallback
    }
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

    static func sample(now: Date = Date()) -> Schedule {
        let cal = Calendar(identifier: .gregorian)
        let start = cal.startOfDay(for: now)
        func mk(_ h: Int, _ m: Int, _ label: String) -> Prayer {
            let d = cal.date(byAdding: .minute, value: h * 60 + m, to: start) ?? now
            return Prayer(at: d.timeIntervalSince1970 * 1000, label: label)
        }
        let today = [
            mk(5, 42, "İmsak"),
            mk(7, 10, "Güneş"),
            mk(13, 05, "Öğle"),
            mk(16, 15, "İkindi"),
            mk(18, 48, "Akşam"),
            mk(20, 12, "Yatsı")
        ]
        let tomorrowFajr = Prayer(at: (cal.date(byAdding: .day, value: 1, to: today[0].date) ?? now.addingTimeInterval(3600)).timeIntervalSince1970 * 1000, label: "İmsak")
        return Schedule(
            city: "İstanbul",
            zone: TimeZone.current.identifier,
            lang: "tr",
            hijri: "Nur-u Dua",
            quote: WidgetQuote(
                arabic: "فَإِنَّ مَعَ الْعُسْرِ يُسْرًا ۝ إِنَّ مَعَ الْعُسْرِ يُسْرًا",
                text: "Şüphesiz güçlükle beraber bir kolaylık vardır.",
                source: "İnşirah Suresi, 94/5–6"
            ),
            events: today + [tomorrowFajr]
        )
    }
}

private struct Entry: TimelineEntry {
    let date: Date
    let schedule: Schedule?
    let isPreview: Bool

    var activeSchedule: Schedule? { schedule ?? (isPreview ? Schedule.sample(now: date) : nil) }
    var next: Prayer? { activeSchedule?.events.first { $0.date > date } }
    var today: [Prayer] {
        guard let schedule = activeSchedule else { return [] }
        return Array(schedule.events.filter { schedule.calendar.isDate($0.date, inSameDayAs: date) }.prefix(6))
    }
    var quote: WidgetQuote {
        if let q = activeSchedule?.quote, (!q.text.isEmpty || !q.arabic.isEmpty) { return q }
        let isTr = (activeSchedule?.lang ?? "tr") == "tr"
        return WidgetQuote(
            arabic: "فَإِنَّ مَعَ الْعُسْرِ يُسْرًا ۝ إِنَّ مَعَ الْعُسْرِ يُسْرًا",
            text: isTr ? "Şüphesiz güçlükle beraber bir kolaylık vardır." : "Indeed, with hardship comes ease.",
            source: isTr ? "İnşirah Suresi, 94/5–6" : "Surah Ash-Sharh, 94:5–6"
        )
    }
}

private struct Provider: TimelineProvider {
    func placeholder(in context: Context) -> Entry {
        Entry(date: Date(), schedule: nil, isPreview: true)
    }

    private func load() -> Schedule? {
        guard let folder = FileManager.default.containerURL(forSecurityApplicationGroupIdentifier: "group.com.nurudua.ezanvakitleri"),
              let data = try? Data(contentsOf: folder.appendingPathComponent("prayer-widget.json")),
              let s = try? JSONDecoder().decode(Schedule.self, from: data), !s.events.isEmpty else { return nil }
        return s
    }

    func getSnapshot(in context: Context, completion: @escaping (Entry) -> Void) {
        let loaded = load()
        completion(Entry(date: Date(), schedule: loaded, isPreview: context.isPreview))
    }

    func getTimeline(in context: Context, completion: @escaping (Timeline<Entry>) -> Void) {
        let now = Date(), s = load()
        var dates = [now]
        if let s = s {
            let limit = now.addingTimeInterval(24 * 60 * 60)
            dates += s.events.map(\.date).filter { $0 > now && $0 < limit }.map { $0.addingTimeInterval(1) }
            if let midnight = s.calendar.date(byAdding: .day, value: 1, to: s.calendar.startOfDay(for: now)), midnight < limit {
                dates.append(midnight)
            }
        }
        let entries = Array(Set(dates)).sorted().map { Entry(date: $0, schedule: s, isPreview: false) }
        completion(Timeline(entries: entries, policy: .after(now.addingTimeInterval(12 * 60 * 60))))
    }
}

private enum NurPalette {
    static let bgTop = Color(red: 11/255, green: 34/255, blue: 32/255)      // deep emerald-night
    static let bgMid = Color(red: 14/255, green: 30/255, blue: 48/255)      // midnight teal-navy
    static let bgBottom = Color(red: 9/255, green: 19/255, blue: 33/255)    // rich night
    static let gold = Color(red: 235/255, green: 202/255, blue: 122/255)    // warm gold
    static let goldSoft = Color(red: 235/255, green: 202/255, blue: 122/255).opacity(0.18)
    static let cream = Color(red: 245/255, green: 243/255, blue: 235/255)
    static let muted = Color(red: 194/255, green: 214/255, blue: 206/255)

    static var backgroundGradient: LinearGradient {
        LinearGradient(colors: [bgTop, bgMid, bgBottom], startPoint: .topLeading, endPoint: .bottomTrailing)
    }
}

private struct PrayerView: View {
    @Environment(\.widgetFamily) private var family
    let entry: Entry

    var tr: Bool { (entry.activeSchedule?.lang ?? "tr") == "tr" }

    @ViewBuilder
    var body: some View {
        switch family {
        case .accessoryInline:
            inlineLockView
        case .accessoryCircular:
            circularLockView
        case .accessoryRectangular:
            rectangularLockView
        case .systemSmall:
            styledContainer { smallHomeView }
        case .systemMedium:
            styledContainer { mediumHomeView }
        case .systemLarge:
            styledContainer { largeHomeView }
        default:
            styledContainer { mediumHomeView }
        }
    }

    @ViewBuilder
    private func styledContainer<Content: View>(@ViewBuilder content: () -> Content) -> some View {
        if #available(iOS 17.0, *) {
            content()
                .frame(maxWidth: .infinity, maxHeight: .infinity, alignment: .topLeading)
                .containerBackground(for: .widget) { NurPalette.backgroundGradient }
        } else {
            content()
                .padding(13)
                .frame(maxWidth: .infinity, maxHeight: .infinity, alignment: .topLeading)
                .background(NurPalette.backgroundGradient)
        }
    }

    // MARK: - Lock Screen Views (iOS 16+)
    @ViewBuilder
    private var inlineLockView: some View {
        if let next = entry.next, let s = entry.activeSchedule {
            HStack(spacing: 4) {
                Image(systemName: "moon.stars.fill")
                Text("\(next.label) \(s.time(next.date)) · ") + Text(next.date, style: .timer)
            }
        } else {
            Label("Nur-u Dua", systemImage: "moon.stars.fill")
        }
    }

    @ViewBuilder
    private var circularLockView: some View {
        ZStack {
            if #available(iOS 17.0, *) {
                // containerBackground handles accessory backdrop on iOS 17+
            } else {
                AccessoryWidgetBackground()
            }
            if let next = entry.next, let s = entry.activeSchedule {
                VStack(spacing: 1) {
                    Image(systemName: "moon.stars.fill")
                        .font(.system(size: 10, weight: .semibold))
                    Text(s.time(next.date))
                        .font(.system(size: 14, weight: .heavy, design: .rounded))
                        .monospacedDigit()
                        .minimumScaleFactor(0.75)
                    Text(next.label)
                        .font(.system(size: 9, weight: .semibold))
                        .lineLimit(1)
                        .minimumScaleFactor(0.65)
                }
                .padding(4)
            } else {
                Image(systemName: "moon.stars.fill").font(.title3)
            }
        }
        .modifier(AccessoryBackgroundModifier())
    }

    @ViewBuilder
    private var rectangularLockView: some View {
        Group {
            if let next = entry.next, let s = entry.activeSchedule {
                VStack(alignment: .leading, spacing: 2) {
                    HStack(spacing: 4) {
                        Image(systemName: "moon.stars.fill").font(.system(size: 10))
                        Text(next.label).font(.caption.bold()).lineLimit(1)
                        Spacer(minLength: 2)
                        Text(s.time(next.date)).font(.caption.bold()).monospacedDigit()
                    }
                    HStack(spacing: 4) {
                        Text((entry.activeSchedule?.labels?["remain"] ?? (tr ? "Kalan" : "In"))).font(.caption2).opacity(0.8)
                        Text(next.date, style: .timer)
                            .font(.system(size: 16, weight: .heavy, design: .rounded))
                            .monospacedDigit()
                            .lineLimit(1)
                    }
                    Text(s.city).font(.caption2).opacity(0.75).lineLimit(1)
                }
            } else {
                VStack(alignment: .leading, spacing: 2) {
                    Text("Nur-u Dua & Ezan").font(.caption.bold())
                    Text((entry.activeSchedule?.labels?["open"] ?? (tr ? "Vakitler için uygulamayı açın" : "Open app to sync times"))).font(.caption2)
                }
            }
        }
        .modifier(AccessoryBackgroundModifier())
    }

    // MARK: - Home Screen Small
    private var smallHomeView: some View {
        VStack(alignment: .leading, spacing: 5) {
            HStack(spacing: 6) {
                if let image = UIImage(named: "Kaaba.png") {
                    Image(uiImage: image)
                        .resizable()
                        .scaledToFill()
                        .frame(width: 26, height: 26)
                        .clipShape(RoundedRectangle(cornerRadius: 7))
                }
                VStack(alignment: .leading, spacing: 0) {
                    Text("Nur-u Dua")
                        .font(.system(size: 11, weight: .bold))
                        .foregroundColor(NurPalette.gold)
                        .lineLimit(1)
                    if let city = entry.activeSchedule?.city, !city.isEmpty {
                        Text(city)
                            .font(.system(size: 9.5, weight: .medium))
                            .foregroundColor(NurPalette.muted)
                            .lineLimit(1)
                    }
                }
                Spacer(minLength: 0)
            }

            Spacer(minLength: 2)

            if let next = entry.next, let s = entry.activeSchedule {
                Text(next.label)
                    .font(.system(size: 12, weight: .bold))
                    .foregroundColor(NurPalette.cream.opacity(0.9))
                    .lineLimit(1)
                Text(s.time(next.date))
                    .font(.system(size: 30, weight: .heavy, design: .rounded))
                    .foregroundColor(NurPalette.gold)
                    .monospacedDigit()
                    .minimumScaleFactor(0.75)

                HStack(spacing: 4) {
                    Image(systemName: "hourglass")
                        .font(.system(size: 9, weight: .bold))
                    Text(next.date, style: .timer)
                        .font(.system(size: 12, weight: .bold, design: .rounded))
                        .monospacedDigit()
                        .lineLimit(1)
                }
                .foregroundColor(NurPalette.cream)
                .padding(.horizontal, 7)
                .padding(.vertical, 3)
                .background(NurPalette.goldSoft)
                .clipShape(Capsule())

                if let hijri = s.hijri, !hijri.isEmpty {
                    Text(hijri)
                        .font(.system(size: 9, weight: .medium))
                        .foregroundColor(NurPalette.muted.opacity(0.85))
                        .lineLimit(1)
                        .padding(.top, 1)
                }
            } else {
                Text((entry.activeSchedule?.labels?["open"] ?? (tr ? "Vakitleri güncellemek için uygulamayı açın" : "Open app to update prayer times")))
                    .font(.caption)
                    .foregroundColor(NurPalette.cream)
                    .fixedSize(horizontal: false, vertical: true)
            }
            Spacer(minLength: 0)
        }
    }

    // MARK: - Home Screen Medium
    private var mediumHomeView: some View {
        VStack(alignment: .leading, spacing: 6) {
            headerRow
            if let next = entry.next, let s = entry.activeSchedule {
                heroRow(next: next, schedule: s)
                if !entry.today.isEmpty {
                    sixPrayerGrid(next: next, schedule: s)
                }
            } else {
                Text((entry.activeSchedule?.labels?["open"] ?? (tr ? "Vakitleri güncellemek için uygulamayı açın" : "Open app to update prayer times")))
                    .font(.caption)
                    .foregroundColor(NurPalette.cream)
            }
            Spacer(minLength: 0)
        }
    }

    // MARK: - Home Screen Large (Prayers + Günün Ayeti)
    private var largeHomeView: some View {
        VStack(alignment: .leading, spacing: 9) {
            headerRow
            if let next = entry.next, let s = entry.activeSchedule {
                heroRow(next: next, schedule: s)
                if !entry.today.isEmpty {
                    sixPrayerGrid(next: next, schedule: s)
                }
            } else {
                Text((entry.activeSchedule?.labels?["open"] ?? (tr ? "Vakitleri güncellemek için uygulamayı açın" : "Open app to update prayer times")))
                    .font(.caption)
                    .foregroundColor(NurPalette.cream)
            }

            // Günün Ayeti / Gönül Ayeti Kartı
            VStack(alignment: .leading, spacing: 5) {
                HStack(spacing: 5) {
                    Image(systemName: "sparkles")
                        .font(.system(size: 10, weight: .bold))
                        .foregroundColor(NurPalette.gold)
                    Text((entry.activeSchedule?.labels?["daily"] ?? (tr ? "Gönül Ayeti / Hadisi" : "Daily Verse / Hadith")))
                        .font(.system(size: 10.5, weight: .bold))
                        .foregroundColor(NurPalette.gold)
                    Spacer(minLength: 0)
                    if !entry.quote.source.isEmpty {
                        Text(entry.quote.source)
                            .font(.system(size: 9.5, weight: .semibold))
                            .foregroundColor(NurPalette.muted)
                            .lineLimit(1)
                    }
                }
                if !entry.quote.arabic.isEmpty {
                    Text(entry.quote.arabic)
                        .font(.system(size: 14, weight: .semibold))
                        .foregroundColor(NurPalette.gold)
                        .multilineTextAlignment(.trailing)
                        .frame(maxWidth: .infinity, alignment: .trailing)
                        .lineLimit(2)
                }
                Text("“\(entry.quote.text)”")
                    .font(.system(size: 12, weight: .medium))
                    .foregroundColor(NurPalette.cream.opacity(0.95))
                    .lineLimit(3)
                    .fixedSize(horizontal: false, vertical: true)
            }
            .padding(10)
            .background(Color.white.opacity(0.06))
            .overlay(
                RoundedRectangle(cornerRadius: 12)
                    .stroke(NurPalette.gold.opacity(0.32), lineWidth: 1)
            )
            .clipShape(RoundedRectangle(cornerRadius: 12))

            Spacer(minLength: 0)
        }
    }

    private var headerRow: some View {
        HStack(spacing: 6) {
            if let image = UIImage(named: "Kaaba.png") {
                Image(uiImage: image)
                    .resizable()
                    .scaledToFill()
                    .frame(width: 24, height: 24)
                    .clipShape(RoundedRectangle(cornerRadius: 6))
            }
            Text("Nur-u Dua")
                .font(.system(size: 11.5, weight: .bold))
                .foregroundColor(NurPalette.gold)
                .lineLimit(1)
            if let city = entry.activeSchedule?.city, !city.isEmpty {
                Text("· \(city)")
                    .font(.system(size: 11, weight: .semibold))
                    .foregroundColor(NurPalette.cream.opacity(0.9))
                    .lineLimit(1)
            }
            Spacer(minLength: 4)
            if let hijri = entry.activeSchedule?.hijri, !hijri.isEmpty {
                Text(hijri)
                    .font(.system(size: 9.5, weight: .semibold))
                    .foregroundColor(NurPalette.muted)
                    .lineLimit(1)
            }
        }
    }

    private func heroRow(next: Prayer, schedule: Schedule) -> some View {
        HStack(alignment: .center, spacing: 8) {
            VStack(alignment: .leading, spacing: 1) {
                Text(((entry.activeSchedule?.labels?["next"] ?? (tr ? "Sıradaki vakit" : "Next prayer"))) + " · " + next.label)
                    .font(.system(size: 10.5, weight: .bold))
                    .foregroundColor(NurPalette.muted)
                    .lineLimit(1)
                Text(schedule.time(next.date))
                    .font(.system(size: 28, weight: .heavy, design: .rounded))
                    .foregroundColor(NurPalette.gold)
                    .monospacedDigit()
            }
            Spacer(minLength: 4)
            VStack(alignment: .trailing, spacing: 1) {
                Text((entry.activeSchedule?.labels?["remain"] ?? (tr ? "Vakte Kalan" : "Remaining")))
                    .font(.system(size: 9.5, weight: .semibold))
                    .foregroundColor(NurPalette.muted)
                Text(next.date, style: .timer)
                    .font(.system(size: 18, weight: .heavy, design: .rounded))
                    .foregroundColor(NurPalette.cream)
                    .monospacedDigit()
                    .multilineTextAlignment(.trailing)
                    .frame(minWidth: 72, alignment: .trailing)
            }
            .padding(.horizontal, 10)
            .padding(.vertical, 5)
            .background(NurPalette.goldSoft)
            .overlay(RoundedRectangle(cornerRadius: 10).stroke(NurPalette.gold.opacity(0.38), lineWidth: 1))
            .clipShape(RoundedRectangle(cornerRadius: 10))
        }
    }

    private func sixPrayerGrid(next: Prayer, schedule: Schedule) -> some View {
        HStack(spacing: 4) {
            ForEach(entry.today, id: \.self) { p in
                let isNext = p.at == next.at
                VStack(spacing: 2) {
                    Text(p.label)
                        .font(.system(size: 8.5, weight: isNext ? .bold : .medium))
                        .foregroundColor(isNext ? NurPalette.bgBottom : NurPalette.muted)
                        .lineLimit(1)
                        .minimumScaleFactor(0.65)
                    Text(schedule.time(p.date))
                        .font(.system(size: 11.5, weight: .heavy, design: .rounded))
                        .foregroundColor(isNext ? NurPalette.bgBottom : NurPalette.cream)
                        .monospacedDigit()
                        .minimumScaleFactor(0.75)
                }
                .frame(maxWidth: .infinity)
                .padding(.vertical, 5)
                .padding(.horizontal, 2)
                .background(isNext ? NurPalette.gold : Color.white.opacity(0.06))
                .clipShape(RoundedRectangle(cornerRadius: 8))
            }
        }
    }
}

// MARK: - Dedicated Daily Verse / Hadith Widget
private struct DailyVerseView: View {
    @Environment(\.widgetFamily) private var family
    let entry: Entry
    var tr: Bool { (entry.activeSchedule?.lang ?? "tr") == "tr" }

    var contentView: some View {
        VStack(alignment: .leading, spacing: 6) {
            HStack(spacing: 5) {
                Image(systemName: "book.closed.fill")
                    .font(.system(size: 11, weight: .bold))
                    .foregroundColor(NurPalette.gold)
                Text((entry.activeSchedule?.labels?["verse"] ?? (tr ? "Gönül Ayeti" : "Daily Verse")))
                    .font(.system(size: 11, weight: .bold))
                    .foregroundColor(NurPalette.gold)
                    .lineLimit(1)
                Spacer(minLength: 4)
                if family != .systemSmall, let hijri = entry.activeSchedule?.hijri, !hijri.isEmpty {
                    Text(hijri)
                        .font(.system(size: 9.5, weight: .semibold))
                        .foregroundColor(NurPalette.muted)
                        .lineLimit(1)
                }
            }

            Spacer(minLength: 2)

            if !entry.quote.arabic.isEmpty {
                Text(entry.quote.arabic)
                    .font(.system(size: family == .systemSmall ? 12.5 : 15, weight: .semibold))
                    .foregroundColor(NurPalette.gold)
                    .multilineTextAlignment(.trailing)
                    .frame(maxWidth: .infinity, alignment: .trailing)
                    .lineLimit(family == .systemSmall ? 2 : 2)
            }

            Text("“\(entry.quote.text)”")
                .font(.system(size: family == .systemSmall ? 11 : 12.5, weight: .medium))
                .foregroundColor(NurPalette.cream)
                .lineLimit(family == .systemSmall ? 4 : 3)
                .fixedSize(horizontal: false, vertical: true)

            Spacer(minLength: 2)

            HStack {
                Text(entry.quote.source.isEmpty ? "Nur-u Dua" : entry.quote.source)
                    .font(.system(size: 9.5, weight: .bold))
                    .foregroundColor(NurPalette.muted)
                    .lineLimit(1)
                Spacer(minLength: 0)
            }
        }
        .frame(maxWidth: .infinity, maxHeight: .infinity, alignment: .topLeading)
    }

    var body: some View {
        if #available(iOS 17.0, *) {
            contentView.containerBackground(for: .widget) { NurPalette.backgroundGradient }
        } else {
            contentView.padding(13).background(NurPalette.backgroundGradient)
        }
    }
}

private struct AccessoryBackgroundModifier: ViewModifier {
    func body(content: Content) -> some View {
        if #available(iOS 17.0, *) {
            content.containerBackground(for: .widget) { Color.clear }
        } else {
            content
        }
    }
}

struct NurPrayerWidget: Widget {
    var body: some WidgetConfiguration {
        StaticConfiguration(kind: "NurPrayerWidget", provider: Provider()) { entry in
            PrayerView(entry: entry)
        }
        .configurationDisplayName("Nur-u Dua · Namaz Vakitleri")
        .description("Canlı geri sayım, günlük 6 namaz vakti, kilit ekranı ve Gönül Ayeti.")
        .supportedFamilies([
            .systemSmall,
            .systemMedium,
            .systemLarge,
            .accessoryCircular,
            .accessoryRectangular,
            .accessoryInline
        ])
    }
}

struct NurDailyVerseWidget: Widget {
    var body: some WidgetConfiguration {
        StaticConfiguration(kind: "NurDailyVerseWidget", provider: Provider()) { entry in
            DailyVerseView(entry: entry)
        }
        .configurationDisplayName("Nur-u Dua · Gönül Ayeti")
        .description("Seçtiğiniz ayet veya sahih hadisi ana ekranınızda görün.")
        .supportedFamilies([.systemSmall, .systemMedium])
    }
}

@main
struct NurWidgetBundle: WidgetBundle {
    var body: some Widget {
        NurPrayerWidget()
        NurDailyVerseWidget()
    }
}
