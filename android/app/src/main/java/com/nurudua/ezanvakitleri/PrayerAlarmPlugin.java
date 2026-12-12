package com.nurudua.ezanvakitleri;

import android.Manifest;
import android.content.Intent;
import android.net.Uri;
import android.os.Build;
import android.provider.Settings;
import com.getcapacitor.*;
import com.getcapacitor.annotation.*;
import org.json.*;

@CapacitorPlugin(name="PrayerAlarm", permissions={@Permission(alias="notifications", strings={Manifest.permission.POST_NOTIFICATIONS})})
public class PrayerAlarmPlugin extends Plugin {
    private JSObject state() {
        JSObject o=new JSObject();
        o.put("notifications",PrayerAlarmScheduler.permitted(getContext())&&PrayerAlarmScheduler.channelEnabled(getContext()));
        o.put("exact",PrayerAlarmScheduler.exact(getContext()));
        JSONObject next = PrayerAlarmScheduler.next(PrayerAlarmScheduler.read(getContext()), "prayer", System.currentTimeMillis());
        o.put("nextAt", next == null ? 0L : next.optLong("at"));
        o.put("enabled",PrayerAlarmScheduler.prefs(getContext()).getBoolean("enabled",false));
        o.put("lastFired",PrayerAlarmScheduler.prefs(getContext()).getLong("lastFired",0));
        o.put("lastTitle",PrayerAlarmScheduler.prefs(getContext()).getString("lastTitle",""));
        o.put("lastAudio",PrayerAlarmScheduler.prefs(getContext()).getString("lastAudio",""));
        return o;
    }
    @PluginMethod public void status(PluginCall call){call.resolve(state());}
    @PluginMethod public void requestNotifications(PluginCall call) {
        if(Build.VERSION.SDK_INT>=33 && getPermissionState("notifications")!=PermissionState.GRANTED) {
            requestPermissionForAlias("notifications",call,"notificationCallback");
        } else {call.resolve(state());}
    }
    @PermissionCallback private void notificationCallback(PluginCall call){PrayerAlarmScheduler.rearm(getContext());call.resolve(state());}
    @PluginMethod public void openNotificationSettings(PluginCall call) {
        Intent intent=new Intent(Settings.ACTION_APP_NOTIFICATION_SETTINGS).putExtra(Settings.EXTRA_APP_PACKAGE,getContext().getPackageName());
        getActivity().runOnUiThread(()->getActivity().startActivity(intent));call.resolve();
    }
    @PluginMethod public void openExactSettings(PluginCall call) {
        if(Build.VERSION.SDK_INT>=31 && !PrayerAlarmScheduler.exact(getContext())) {
            Intent intent=new Intent(Settings.ACTION_REQUEST_SCHEDULE_EXACT_ALARM,Uri.parse("package:"+getContext().getPackageName()));
            getActivity().runOnUiThread(()->getActivity().startActivity(intent));
        }
        call.resolve();
    }
    @PluginMethod public void replaceSchedule(PluginCall call) {
        JSArray events=call.getArray("events",new JSArray());
        if(events.length()>1200){call.reject("Too many events");return;}
        PrayerAlarmScheduler.replace(getContext(),events,Boolean.TRUE.equals(call.getBoolean("enabled",false)),Boolean.TRUE.equals(call.getBoolean("stopPlayback",false)));
        call.resolve(state());
    }
    @PluginMethod public void updateWidget(PluginCall call) {
        JSArray events=call.getArray("events",new JSArray());
        if(events.length()>500){call.reject("Too many widget events");return;}
        JSObject quote=call.getObject("quote");
        String qArabic=quote==null?"":quote.getString("arabic","");
        String qText=quote==null?"":quote.getString("text","");
        String qSource=quote==null?"":quote.getString("source","");
        PrayerWidget.replace(
            getContext(),
            events,
            call.getString("city",""),
            call.getString("zone","UTC"),
            call.getString("lang","tr"),
            call.getString("hijri",""),
            qArabic,
            qText,
            qSource
        );
        call.resolve();
    }
    @PluginMethod public void pinWidget(PluginCall call) {
        android.appwidget.AppWidgetManager manager=android.appwidget.AppWidgetManager.getInstance(getContext());
        JSObject result=new JSObject();
        boolean requested=false;
        String kind=call.getString("kind","prayer");
        Class<?> target="verse".equals(kind)?DailyVerseWidget.class:PrayerWidget.class;
        if(manager.isRequestPinAppWidgetSupported()){
            requested=manager.requestPinAppWidget(new android.content.ComponentName(getContext(),target),null,null);
        }
        result.put("requested",requested);
        call.resolve(result);
    }
    @PluginMethod public void test(PluginCall call) {
        if(!PrayerAlarmScheduler.permitted(getContext())||!PrayerAlarmScheduler.channelEnabled(getContext())||!PrayerAlarmScheduler.exact(getContext())){call.reject("Bildirim ve kesin alarm izinleri gerekli.");return;}
        try {PrayerAlarmScheduler.scheduleTest(getContext(),call.getString("mode","silent"),call.getString("asset",""));call.resolve(state());}
        catch(Exception e){call.reject("Test planlanamadı",e);}
    }
    @PluginMethod public void stop(PluginCall call){getContext().stopService(new Intent(getContext(),PrayerPlaybackService.class));call.resolve();}
    @Override protected void handleOnResume(){PrayerAlarmScheduler.rearm(getContext());PrayerWidget.updateAll(getContext());DailyVerseWidget.updateAll(getContext());}
}
