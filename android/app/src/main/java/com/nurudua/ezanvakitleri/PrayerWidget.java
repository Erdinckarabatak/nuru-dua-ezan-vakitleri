package com.nurudua.ezanvakitleri;

import android.app.*;
import android.appwidget.*;
import android.content.*;
import android.os.*;
import android.view.View;
import android.widget.RemoteViews;
import org.json.*;
import java.text.SimpleDateFormat;
import java.util.Date;
import java.util.Calendar;
import java.util.Locale;
import java.util.TimeZone;

public class PrayerWidget extends AppWidgetProvider {
    static final String REFRESH = "com.nurudua.ezanvakitleri.WIDGET_REFRESH";
    static final String PREF = "widget_schedule";

    static SharedPreferences prefs(Context c) {
        return c.getSharedPreferences(PREF, Context.MODE_PRIVATE);
    }

    static void replace(
        Context c,
        JSONArray events,
        String city,
        String zone,
        String lang,
        String hijri,
        String quoteArabic,
        String quoteText,
        String quoteSource
    ) {
        prefs(c).edit()
            .putString("events", events.toString())
            .putString("city", city == null ? "" : city)
            .putString("zone", zone == null || zone.isEmpty() ? "UTC" : zone)
            .putString("lang", lang == null || lang.isEmpty() ? "tr" : lang)
            .putString("hijri", hijri == null ? "" : hijri)
            .putString("quote_arabic", quoteArabic == null ? "" : quoteArabic)
            .putString("quote_text", quoteText == null ? "" : quoteText)
            .putString("quote_source", quoteSource == null ? "" : quoteSource)
            .commit();
        updateAll(c);
        DailyVerseWidget.updateAll(c);
    }

    static PendingIntent operation(Context c) {
        return PendingIntent.getBroadcast(
            c,
            4201,
            new Intent(c, PrayerWidget.class).setAction(REFRESH),
            PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE
        );
    }

    static JSONObject next(Context c, long now) {
        try {
            JSONArray a = new JSONArray(prefs(c).getString("events", "[]"));
            JSONObject result = null;
            for (int i = 0; i < a.length(); i++) {
                JSONObject e = a.optJSONObject(i);
                if (e != null && e.optLong("at") > now && (result == null || e.optLong("at") < result.optLong("at"))) {
                    result = e;
                }
            }
            return result;
        } catch (Exception e) {
            return null;
        }
    }

    static void updateAll(Context c) {
        AppWidgetManager manager = AppWidgetManager.getInstance(c);
        int[] ids = manager.getAppWidgetIds(new ComponentName(c, PrayerWidget.class));
        AlarmManager alarms = c.getSystemService(AlarmManager.class);
        PendingIntent refresh = operation(c);
        if (alarms != null) alarms.cancel(refresh);
        if (ids.length == 0) return;

        long now = System.currentTimeMillis();
        JSONObject next = next(c, now);
        SharedPreferences p = prefs(c);
        String city = p.getString("city", "");
        String zoneId = p.getString("zone", "UTC");
        String lang = p.getString("lang", "tr");
        String hijri = p.getString("hijri", "");
        boolean tr = "tr".equals(lang);

        String quoteArabic = p.getString("quote_arabic", "");
        String quoteText = p.getString("quote_text", "");
        String quoteSource = p.getString("quote_source", "");
        if (quoteArabic.isEmpty() && quoteText.isEmpty()) {
            quoteArabic = "فَإِنَّ مَعَ الْعُسْرِ يُسْرًا ۝ إِنَّ مَعَ الْعُسْرِ يُسْرًا";
            quoteText = tr ? "Şüphesiz güçlükle beraber bir kolaylık vardır." : "Indeed, with hardship comes ease.";
            quoteSource = tr ? "İnşirah Suresi, 94/5–6" : "Surah Ash-Sharh, 94:5–6";
        }

        if (next != null && alarms != null) {
            long at = next.optLong("at");
            Calendar midnight = Calendar.getInstance(TimeZone.getTimeZone(zoneId));
            midnight.setTimeInMillis(now);
            midnight.add(Calendar.DATE, 1);
            midnight.set(Calendar.HOUR_OF_DAY, 0);
            midnight.set(Calendar.MINUTE, 0);
            midnight.set(Calendar.SECOND, 0);
            midnight.set(Calendar.MILLISECOND, 0);
            long refreshAt = Math.min(at, midnight.getTimeInMillis()) + 500;
            boolean exact = PrayerAlarmScheduler.exact(c);
            try {
                if (exact) alarms.setExact(AlarmManager.RTC, refreshAt, refresh);
                else alarms.set(AlarmManager.RTC, refreshAt, refresh);
            } catch (SecurityException e) {
                alarms.set(AlarmManager.RTC, refreshAt, refresh);
            }
        }

        SimpleDateFormat fmt = new SimpleDateFormat("HH:mm", Locale.ROOT);
        SimpleDateFormat dateFmt = new SimpleDateFormat("yyyy-MM-dd", Locale.ROOT);
        TimeZone tz = TimeZone.getTimeZone(zoneId);
        fmt.setTimeZone(tz);
        dateFmt.setTimeZone(tz);

        for (int id : ids) {
            Bundle opts = manager.getAppWidgetOptions(id);
            int minW = opts.getInt(AppWidgetManager.OPTION_APPWIDGET_MIN_WIDTH, 0);
            int minH = opts.getInt(AppWidgetManager.OPTION_APPWIDGET_MIN_HEIGHT, 0);
            boolean large = minW >= 240 && minH >= 200;
            boolean medium = !large && minW >= 220;

            int layoutId = large ? R.layout.prayer_widget_large
                : (medium ? R.layout.prayer_widget_medium : R.layout.prayer_widget);
            RemoteViews views = new RemoteViews(c.getPackageName(), layoutId);
            views.setOnClickPendingIntent(R.id.widget_root, PrayerAlarmScheduler.launch(c));
            views.setTextViewText(R.id.widget_brand, city.isEmpty() ? "Nur-u Dua" : "Nur-u Dua · " + city);

            if (next == null) {
                views.setTextViewText(R.id.widget_prayer, tr ? "Namaz vakitleri" : "Prayer times");
                views.setTextViewText(R.id.widget_details, tr ? "Vakitleri güncellemek için açın" : "Open app to refresh");
                views.setViewVisibility(R.id.widget_countdown_box, View.GONE);
                views.setChronometer(R.id.widget_countdown, SystemClock.elapsedRealtime(), "%s", false);
            } else {
                long at = next.optLong("at");
                long remainingMs = Math.max(0L, at - now);
                long base = SystemClock.elapsedRealtime() + remainingMs;
                views.setTextViewText(R.id.widget_prayer, next.optString("label", "") + " · " + fmt.format(new Date(at)));
                views.setViewVisibility(R.id.widget_countdown_box, View.VISIBLE);
                views.setTextViewText(R.id.widget_countdown_label, tr ? "Kalan " : "In ");
                if (Build.VERSION.SDK_INT >= 24) {
                    views.setChronometerCountDown(R.id.widget_countdown, true);
                }
                views.setChronometer(R.id.widget_countdown, base, "%s", true);
                views.setTextViewText(
                    R.id.widget_details,
                    !hijri.isEmpty() ? hijri : (tr ? "Sıradaki vakit · Açmak için dokunun" : "Next prayer · Tap to open")
                );
            }

            if (medium || large) {
                int[] cells = {
                    R.id.widget_day_0, R.id.widget_day_1, R.id.widget_day_2,
                    R.id.widget_day_3, R.id.widget_day_4, R.id.widget_day_5
                };
                for (int cell : cells) {
                    views.setTextViewText(cell, "");
                    views.setInt(cell, "setBackgroundResource", R.drawable.prayer_widget_cell);
                    views.setTextColor(cell, 0xFFF5F3EB);
                }
                try {
                    JSONArray events = new JSONArray(p.getString("events", "[]"));
                    int n = 0;
                    String today = dateFmt.format(new Date(now));
                    long nextAt = next == null ? -1L : next.optLong("at", -1L);
                    for (int i = 0; i < events.length() && n < 6; i++) {
                        JSONObject e = events.optJSONObject(i);
                        if (e == null) continue;
                        long atMs = e.optLong("at");
                        Date d = new Date(atMs);
                        if (today.equals(dateFmt.format(d))) {
                            boolean isNext = atMs == nextAt;
                            views.setTextViewText(cells[n], e.optString("label") + "\n" + fmt.format(d));
                            views.setInt(
                                cells[n],
                                "setBackgroundResource",
                                isNext ? R.drawable.prayer_widget_cell_active : R.drawable.prayer_widget_cell
                            );
                            views.setTextColor(cells[n], isNext ? 0xFF091321 : 0xFFF5F3EB);
                            n++;
                        }
                    }
                } catch (Exception ignored) {
                }
            }

            if (large) {
                views.setTextViewText(R.id.widget_quote_title, tr ? "Gönül Ayeti / Hadisi" : "Daily Verse / Hadith");
                views.setTextViewText(R.id.widget_quote_source, quoteSource);
                if (quoteArabic.isEmpty()) {
                    views.setViewVisibility(R.id.widget_quote_arabic, View.GONE);
                } else {
                    views.setViewVisibility(R.id.widget_quote_arabic, View.VISIBLE);
                    views.setTextViewText(R.id.widget_quote_arabic, quoteArabic);
                }
                views.setTextViewText(R.id.widget_quote_text, "“" + quoteText + "”");
            }

            manager.updateAppWidget(id, views);
        }

        android.util.Log.i("NurPrayerWidget", "Updated " + ids.length + " widget(s), next=" + (next == null ? "none" : next.optString("label")));
    }

    @Override public void onUpdate(Context c, AppWidgetManager m, int[] ids) { updateAll(c); }
    @Override public void onAppWidgetOptionsChanged(Context c, AppWidgetManager m, int id, Bundle options) { updateAll(c); }
    @Override public void onEnabled(Context c) { updateAll(c); }
    @Override public void onDisabled(Context c) {
        AlarmManager alarms = c.getSystemService(AlarmManager.class);
        if (alarms != null) alarms.cancel(operation(c));
    }
    @Override public void onReceive(Context c, Intent i) {
        super.onReceive(c, i);
        if (REFRESH.equals(i.getAction())) updateAll(c);
    }
}
