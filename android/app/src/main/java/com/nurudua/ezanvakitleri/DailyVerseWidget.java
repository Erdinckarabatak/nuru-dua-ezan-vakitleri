package com.nurudua.ezanvakitleri;

import android.appwidget.*;
import android.content.*;
import android.os.Bundle;
import android.view.View;
import android.widget.RemoteViews;

public class DailyVerseWidget extends AppWidgetProvider {
    static void updateAll(Context c) {
        AppWidgetManager manager = AppWidgetManager.getInstance(c);
        int[] ids = manager.getAppWidgetIds(new ComponentName(c, DailyVerseWidget.class));
        if (ids.length == 0) return;

        SharedPreferences p = PrayerWidget.prefs(c);
        String lang = p.getString("lang", "tr");
        boolean tr = "tr".equals(lang);
        String hijri = p.getString("hijri", "");
        String arabic = p.getString("quote_arabic", "");
        String text = p.getString("quote_text", "");
        String source = p.getString("quote_source", "");

        if (arabic.isEmpty() && text.isEmpty()) {
            arabic = "فَإِنَّ مَعَ الْعُسْرِ يُسْرًا ۝ إِنَّ مَعَ الْعُسْرِ يُسْرًا";
            text = tr ? "Şüphesiz güçlükle beraber bir kolaylık vardır." : "Indeed, with hardship comes ease.";
            source = tr ? "İnşirah Suresi, 94/5–6" : "Surah Ash-Sharh, 94:5–6";
        }

        for (int id : ids) {
            RemoteViews views = new RemoteViews(c.getPackageName(), R.layout.daily_verse_widget);
            views.setOnClickPendingIntent(R.id.verse_widget_root, PrayerAlarmScheduler.launch(c));
            views.setTextViewText(R.id.verse_widget_title, tr ? "Nur-u Dua · Gönül Ayeti" : "Nur-u Dua · Daily Verse");
            views.setTextViewText(R.id.verse_widget_hijri, hijri);
            if (arabic.isEmpty()) {
                views.setViewVisibility(R.id.verse_widget_arabic, View.GONE);
            } else {
                views.setViewVisibility(R.id.verse_widget_arabic, View.VISIBLE);
                views.setTextViewText(R.id.verse_widget_arabic, arabic);
            }
            views.setTextViewText(R.id.verse_widget_text, "“" + text + "”");
            views.setTextViewText(R.id.verse_widget_source, source.isEmpty() ? "Nur-u Dua" : source);
            manager.updateAppWidget(id, views);
        }
    }

    @Override public void onUpdate(Context c, AppWidgetManager m, int[] ids) { updateAll(c); }
    @Override public void onAppWidgetOptionsChanged(Context c, AppWidgetManager m, int id, Bundle options) { updateAll(c); }
    @Override public void onEnabled(Context c) { updateAll(c); }
}
