import SwiftUI
import WidgetKit

private struct WatchWidgetEntry: TimelineEntry {
    let date: Date
    let schedule: WatchSchedule
    var next: WatchPrayer? { schedule.nextPrayer(after: date) }
}

private struct WatchWidgetProvider: TimelineProvider {
    func placeholder(in context: Context) -> WatchWidgetEntry {
        WatchWidgetEntry(date: Date(), schedule: WatchSchedule.sample())
    }

    func getSnapshot(in context: Context, completion: @escaping (WatchWidgetEntry) -> Void) {
        let s = NurWatchStore.load() ?? (context.isPreview ? WatchSchedule.sample() : WatchSchedule.waiting())
        completion(WatchWidgetEntry(date: Date(), schedule: s))
    }

    func getTimeline(in context: Context, completion: @escaping (Timeline<WatchWidgetEntry>) -> Void) {
        let now = Date()
        let s = NurWatchStore.load() ?? WatchSchedule.waiting()
        var dates = [now]
        let limit = now.addingTimeInterval(24 * 60 * 60)
        dates += s.events.map(\.date).filter { $0 > now && $0 < limit }.map { $0.addingTimeInterval(1) }
        if let midnight = s.calendar.date(byAdding: .day, value: 1, to: s.calendar.startOfDay(for: now)), midnight < limit {
            dates.append(midnight)
        }
        let entries = Array(Set(dates)).sorted().map { WatchWidgetEntry(date: $0, schedule: s) }
        completion(Timeline(entries: entries, policy: .after(now.addingTimeInterval(6 * 60 * 60))))
    }
}

private struct WatchPrayerComplicationView: View {
    @Environment(\.widgetFamily) private var family
    let entry: WatchWidgetEntry

    @ViewBuilder
    var body: some View {
        switch family {
        case .accessoryCircular:
            circularView
        case .accessoryCorner:
            cornerView
        case .accessoryInline:
            inlineView
        case .accessoryRectangular:
            rectangularView
        default:
            rectangularView
        }
    }

    @ViewBuilder
    private var circularView: some View {
        if let next = entry.next {
            Gauge(value: entry.schedule.progressToNext(at: entry.date), in: 0...1) {
                Image(systemName: "moon.stars.fill")
            } currentValueLabel: {
                VStack(spacing: 0) {
                    Text(entry.schedule.time(next.date))
                        .font(.system(size: 13, weight: .heavy, design: .rounded))
                        .monospacedDigit()
                        .minimumScaleFactor(0.7)
                    Text(next.label)
                        .font(.system(size: 8.5, weight: .semibold))
                        .lineLimit(1)
                        .minimumScaleFactor(0.65)
                }
            }
            .gaugeStyle(.accessoryCircularCapacity)
            .tint(NurWatchPalette.gold)
            .modifier(WatchWidgetContainerModifier())
        } else {
            Image(systemName: "moon.stars.fill")
                .modifier(WatchWidgetContainerModifier())
        }
    }

    @ViewBuilder
    private var cornerView: some View {
        if let next = entry.next {
            Text(entry.schedule.time(next.date))
                .font(.system(size: 17, weight: .heavy, design: .rounded))
                .foregroundColor(NurWatchPalette.gold)
                .monospacedDigit()
                .modifier(CornerCurveModifier())
                .widgetLabel {
                    Text("\(next.label) · ") + Text(next.date, style: .timer)
                }
                .modifier(WatchWidgetContainerModifier())
        } else {
            Image(systemName: "moon.stars.fill")
                .widgetLabel { Text("Nur-u Dua") }
                .modifier(WatchWidgetContainerModifier())
        }
    }

    @ViewBuilder
    private var inlineView: some View {
        if let next = entry.next {
            HStack(spacing: 4) {
                Image(systemName: "moon.stars.fill")
                Text("\(next.label) \(entry.schedule.time(next.date)) · ") + Text(next.date, style: .timer)
            }
        } else {
            Label("Nur-u Dua", systemImage: "moon.stars.fill")
        }
    }

    @ViewBuilder
    private var rectangularView: some View {
        if let next = entry.next {
            VStack(alignment: .leading, spacing: 2) {
                HStack(spacing: 4) {
                    Image(systemName: "moon.stars.fill")
                        .font(.system(size: 10, weight: .bold))
                        .foregroundColor(NurWatchPalette.gold)
                    Text(next.label)
                        .font(.caption.bold())
                        .foregroundColor(NurWatchPalette.gold)
                        .lineLimit(1)
                    Spacer(minLength: 2)
                    Text(entry.schedule.time(next.date))
                        .font(.caption.bold())
                        .monospacedDigit()
                }
                HStack(spacing: 4) {
                    Text(entry.schedule.label("remain", entry.schedule.isTurkish ? "Kalan" : "In"))
                        .font(.caption2)
                        .opacity(0.78)
                    Text(next.date, style: .timer)
                        .font(.system(size: 15, weight: .heavy, design: .rounded))
                        .monospacedDigit()
                        .lineLimit(1)
                }
                Text(entry.schedule.city)
                    .font(.caption2)
                    .opacity(0.72)
                    .lineLimit(1)
            }
            .frame(maxWidth: .infinity, alignment: .leading)
            .modifier(WatchWidgetContainerModifier())
        } else {
            VStack(alignment: .leading, spacing: 2) {
                Text("Nur-u Dua & Ezan").font(.caption.bold())
                Text(entry.schedule.label("openPhone", entry.schedule.isTurkish ? "Vakitler için iPhone’u açın" : "Open iPhone app")).font(.caption2)
            }
            .modifier(WatchWidgetContainerModifier())
        }
    }
}

private struct WatchVerseComplicationView: View {
    let entry: WatchWidgetEntry

    var body: some View {
        let q = entry.schedule.resolvedQuote
        VStack(alignment: .leading, spacing: 2) {
            HStack(spacing: 4) {
                Image(systemName: "sparkles")
                    .font(.system(size: 9.5, weight: .bold))
                    .foregroundColor(NurWatchPalette.gold)
                Text(entry.schedule.label("verse", entry.schedule.isTurkish ? "Gönül Ayeti" : "Daily Verse"))
                    .font(.system(size: 10.5, weight: .bold))
                    .foregroundColor(NurWatchPalette.gold)
            }
            Text("“\(q.text)”")
                .font(.system(size: 11, weight: .medium))
                .lineLimit(2)
            Text(q.source)
                .font(.system(size: 9, weight: .semibold))
                .opacity(0.75)
                .lineLimit(1)
        }
        .frame(maxWidth: .infinity, alignment: .leading)
        .modifier(WatchWidgetContainerModifier())
    }
}

private struct CornerCurveModifier: ViewModifier {
    func body(content: Content) -> some View {
        if #available(watchOS 10.0, *) {
            content.widgetCurvesContent()
        } else {
            content
        }
    }
}

private struct WatchWidgetContainerModifier: ViewModifier {
    func body(content: Content) -> some View {
        if #available(watchOS 10.0, *) {
            content.containerBackground(for: .widget) { NurWatchPalette.background }
        } else {
            content
        }
    }
}

struct NurWatchPrayerWidget: Widget {
    var body: some WidgetConfiguration {
        StaticConfiguration(kind: "NurWatchPrayerWidget", provider: WatchWidgetProvider()) { entry in
            WatchPrayerComplicationView(entry: entry)
        }
        .configurationDisplayName("Nur-u Dua · Vakitler")
        .description("Saat kadranında sıradaki vakit ve canlı geri sayım.")
        .supportedFamilies([
            .accessoryCircular,
            .accessoryCorner,
            .accessoryRectangular,
            .accessoryInline
        ])
    }
}

struct NurWatchVerseWidget: Widget {
    var body: some WidgetConfiguration {
        StaticConfiguration(kind: "NurWatchVerseWidget", provider: WatchWidgetProvider()) { entry in
            WatchVerseComplicationView(entry: entry)
        }
        .configurationDisplayName("Nur-u Dua · Gönül Ayeti")
        .description("Seçtiğiniz ayet veya hadis Smart Stack’te.")
        .supportedFamilies([.accessoryRectangular])
    }
}

@main
struct NurWatchWidgetBundle: WidgetBundle {
    var body: some Widget {
        NurWatchPrayerWidget()
        NurWatchVerseWidget()
    }
}
