package com.nurudua.ezanvakitleri;

import android.Manifest;
import android.app.*;
import android.content.*;
import android.content.pm.PackageManager;
import android.os.Build;
import android.util.Log;
import org.json.*;
import java.util.ArrayList;
import java.util.Comparator;

final class PrayerAlarmScheduler {
    static final String TAG = "NurPrayerAlarm";
    static final String ALARM = "com.nurudua.ezanvakitleri.PRAYER_ALARM";
    static final String CHANNEL = "prayer_reminders_v1";
    static final String PLAYBACK_CHANNEL = "prayer_playback_v1";
    static final String PREFS = "native_prayer_alarms_v1";
    static final int MAIN = 4101, REMINDER = 4102, TEST = 4103;
    static android.content.SharedPreferences prefs(Context c) { return c.getSharedPreferences(PREFS, Context.MODE_PRIVATE); }
    static AlarmManager alarm(Context c) { return c.getSystemService(AlarmManager.class); }
    static NotificationManager notifications(Context c) { return c.getSystemService(NotificationManager.class); }
    static boolean exact(Context c) { return Build.VERSION.SDK_INT < 31 || alarm(c).canScheduleExactAlarms(); }
    static boolean permitted(Context c) {
        return (Build.VERSION.SDK_INT < 33 || c.checkSelfPermission(Manifest.permission.POST_NOTIFICATIONS) == PackageManager.PERMISSION_GRANTED)
            && notifications(c).areNotificationsEnabled();
    }
    static void channels(Context c) {
        NotificationChannel reminder = new NotificationChannel(CHANNEL, "Namaz vakti ve hatırlatmalar", NotificationManager.IMPORTANCE_DEFAULT);
        reminder.setSound(null, null);
        reminder.enableVibration(true);
        notifications(c).createNotificationChannel(reminder);
        NotificationChannel playback = new NotificationChannel(PLAYBACK_CHANNEL, "Ezan ses oynatma", NotificationManager.IMPORTANCE_LOW);
        playback.setSound(null, null);
        notifications(c).createNotificationChannel(playback);
    }
    static boolean channelEnabled(Context c) {
        channels(c);
        return notifications(c).getNotificationChannel(CHANNEL).getImportance() != NotificationManager.IMPORTANCE_NONE;
    }
    static PendingIntent launch(Context c) {
        return PendingIntent.getActivity(c, 4120, new Intent(c, MainActivity.class).addFlags(Intent.FLAG_ACTIVITY_CLEAR_TOP | Intent.FLAG_ACTIVITY_SINGLE_TOP), PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE);
    }
    static PendingIntent operation(Context c, int id, JSONObject event) {
        Intent i = new Intent(c, PrayerAlarmReceiver.class).setAction(ALARM).putExtra("slot", id);
        if (event != null) i.putExtra("event", event.toString());
        return PendingIntent.getBroadcast(c, id, i, PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE);
    }
    static JSONArray read(Context c) {
        try { return new JSONArray(prefs(c).getString("events", "[]")); }
        catch (JSONException e) { return new JSONArray(); }
    }
    static JSONObject next(JSONArray events, String kind, long now) {
        JSONObject result = null;
        for (int i=0;i<events.length();i++) {
            JSONObject e=events.optJSONObject(i);
            if (e==null || e.optLong("at")<now-120000 || !kind.equals(e.optString("kind"))) continue;
            if (result==null || e.optLong("at")<result.optLong("at")) result=e;
        }
        return result;
    }
    static synchronized void replace(Context c, JSONArray events, boolean enabled, boolean stopPlayback) {
        prefs(c).edit().putString("events", events.toString()).putBoolean("enabled", enabled).commit();
        if (stopPlayback || !enabled) c.stopService(new Intent(c, PrayerPlaybackService.class));
        rearm(c);
    }
    static void schedule(Context c, int slot, JSONObject event) {
        PendingIntent pi=operation(c,slot,event);
        alarm(c).cancel(pi);
        if (event==null || !permitted(c) || !channelEnabled(c)) return;
        long at=event.optLong("at");
        if (at<System.currentTimeMillis()-120000) return;
        at=Math.max(at,System.currentTimeMillis()+250);
        try {
            if (exact(c)) {
                if (slot==MAIN || slot==TEST) alarm(c).setAlarmClock(new AlarmManager.AlarmClockInfo(at,launch(c)), pi);
                else alarm(c).setExactAndAllowWhileIdle(AlarmManager.RTC_WAKEUP,at,pi);
            } else {
                // Approximate notification only. Never play delayed adhan without exact access.
                if (slot!=TEST) alarm(c).setAndAllowWhileIdle(AlarmManager.RTC_WAKEUP,at,pi);
            }
        } catch (SecurityException e) {
            Log.w(TAG,"Alarm permission changed",e);
        }
    }
    static synchronized void rearm(Context c) {
        JSONArray events=prefs(c).getBoolean("enabled",false)?read(c):new JSONArray();
        long now=System.currentTimeMillis();
        schedule(c, MAIN, next(events,"prayer",now));
        schedule(c, REMINDER, next(events,"reminder",now));
        JSONObject test=null;
        try { test=new JSONObject(prefs(c).getString("test","{}")); } catch (Exception ignored) {}
        schedule(c,TEST,test);
    }
    static synchronized void scheduleTest(Context c, String mode, String asset) throws JSONException {
        JSONObject event=new JSONObject();
        event.put("at",System.currentTimeMillis()+15000);
        event.put("kind","test");
        event.put("title","Ezan bildirim testi");
        event.put("body","15 saniye sonra planlanan Android bildirimi.");
        event.put("mode",mode);
        event.put("asset",asset);
        prefs(c).edit().putString("test",event.toString()).putString("lastAudio","test scheduled").commit();
        schedule(c,TEST,event);
    }
    static synchronized void fired(Context c, int slot, JSONObject event) {
        long now=System.currentTimeMillis(), at=event.optLong("at");
        if (slot==TEST) {
            try {
                JSONObject saved=new JSONObject(prefs(c).getString("test","{}"));
                if(saved.optLong("at")!=at) return;
            } catch(Exception e){return;}
            prefs(c).edit().remove("test").commit();
        } else {
            if (!prefs(c).getBoolean("enabled",false)) return;
            JSONArray source=read(c), remaining=new JSONArray();
            boolean found=false;
            for(int i=0;i<source.length();i++) {
                JSONObject row=source.optJSONObject(i);
                if(row==null) continue;
                if(!found && row.toString().equals(event.toString())) {found=true;continue;}
                if(row.optLong("at")>=now-120000) remaining.put(row);
            }
            if(!found) return;
            prefs(c).edit().putString("events",remaining.toString()).commit();
        }
        rearm(c);
        if(!permitted(c) || !channelEnabled(c) || at>now+2000) return;
        long late=now-at;
        if(late>15*60*1000L) return;
        String mode=event.optString("mode","silent");
        boolean sound=exact(c) && late<=120000 && ("adhan".equals(mode)||"chime".equals(mode));
        int notificationId=slot==TEST?4133:4130+(int)((at/60000)%30000);
        String title=event.optString("title","Namaz vakti");
        String body=event.optString("body","Nur-u Dua");
        if(late>120000 && slot==MAIN) body="Vakit bildirimi gecikmeli ulaştı; ezan çalınmadı.";
        prefs(c).edit().putLong("lastFired",now).putString("lastTitle",title).putString("lastAudio",sound?"starting":"notification only").commit();
        Log.i(TAG,"FIRED slot="+slot+" lateMs="+late+" mode="+mode);
        Notification notification=new Notification.Builder(c,CHANNEL)
            .setSmallIcon(android.R.drawable.ic_lock_idle_alarm).setContentTitle(title).setContentText(body)
            .setStyle(new Notification.BigTextStyle().bigText(body)).setContentIntent(launch(c))
            .setAutoCancel(true).setVisibility(Notification.VISIBILITY_PUBLIC).build();
        try { notifications(c).notify(notificationId,notification); }
        catch (SecurityException e) { return; }
        if(sound) {
            Intent playback=new Intent(c,PrayerPlaybackService.class).putExtra("event",event.toString());
            try { c.startForegroundService(playback); }
            catch (RuntimeException e) { Log.w(TAG,"Playback not allowed",e); prefs(c).edit().putString("lastAudio","foreground start denied").apply(); }
        }
    }
}
