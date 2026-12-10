package com.nurudua.ezanvakitleri;

import android.app.*;
import android.content.*;
import android.content.res.AssetFileDescriptor;
import android.media.*;
import android.os.*;
import android.util.Log;
import org.json.JSONObject;

public class PrayerPlaybackService extends Service {
    private MediaPlayer player;
    private AudioManager audioManager;
    private AudioFocusRequest focus;
    private final Handler handler=new Handler(Looper.getMainLooper());
    private final Runnable stopTask=()->{record("playback finished");stopSelf();};
    @Override public IBinder onBind(Intent intent) {return null;}
    private void record(String status) {
        PrayerAlarmScheduler.prefs(this).edit().putString("lastAudio",status).apply();
        Log.i(PrayerAlarmScheduler.TAG,"AUDIO "+status);
    }
    @Override public int onStartCommand(Intent intent,int flags,int id) {
        if(intent==null || "STOP".equals(intent.getAction())) {stopSelf();return START_NOT_STICKY;}
        try {
            JSONObject event=new JSONObject(intent.getStringExtra("event"));
            PrayerAlarmScheduler.channels(this);
            PendingIntent stop=PendingIntent.getService(this,4190,new Intent(this,PrayerPlaybackService.class).setAction("STOP"),PendingIntent.FLAG_UPDATE_CURRENT|PendingIntent.FLAG_IMMUTABLE);
            Notification note=new Notification.Builder(this,PrayerAlarmScheduler.PLAYBACK_CHANNEL)
                .setSmallIcon(android.R.drawable.ic_lock_idle_alarm).setContentTitle(event.optString("title","Ezan"))
                .setContentText("Ezan sesi çalıyor").setContentIntent(PrayerAlarmScheduler.launch(this))
                .addAction(new Notification.Action.Builder(null,"Durdur",stop).build()).setOngoing(true)
                .setCategory(Notification.CATEGORY_SERVICE).build();
            startForeground(4191,note);
            release();
            if(!PrayerAlarmScheduler.permitted(this) || !PrayerAlarmScheduler.channelEnabled(this)) {record("notifications disabled");stopSelf();return START_NOT_STICKY;}
            audioManager=getSystemService(AudioManager.class);
            // Respect the device's silence/DND settings and media volume.
            if(audioManager.getRingerMode()!=AudioManager.RINGER_MODE_NORMAL
                || PrayerAlarmScheduler.notifications(this).getCurrentInterruptionFilter()!=NotificationManager.INTERRUPTION_FILTER_ALL
                || audioManager.getStreamVolume(AudioManager.STREAM_ALARM)==0) {
                record("device silent or DND");stopSelf();return START_NOT_STICKY;
            }
            String asset="chime".equals(event.optString("mode"))?"audio/adhan/nur-work-chime.wav":event.optString("asset");
            if(!asset.matches("audio/adhan/[a-zA-Z0-9-]+\\.(mp3|wav)")) {record("invalid local audio");stopSelf();return START_NOT_STICKY;}
            AudioAttributes attrs=new AudioAttributes.Builder().setUsage(AudioAttributes.USAGE_ALARM).setContentType(AudioAttributes.CONTENT_TYPE_MUSIC).build();
            focus=new AudioFocusRequest.Builder(AudioManager.AUDIOFOCUS_GAIN_TRANSIENT_MAY_DUCK).setAudioAttributes(attrs).setOnAudioFocusChangeListener(change->{if(change==AudioManager.AUDIOFOCUS_LOSS||change==AudioManager.AUDIOFOCUS_LOSS_TRANSIENT)stopSelf();}).build();
            if(audioManager.requestAudioFocus(focus)!=AudioManager.AUDIOFOCUS_REQUEST_GRANTED){record("audio focus denied");stopSelf();return START_NOT_STICKY;}
            player=new MediaPlayer();
            player.setAudioAttributes(attrs);
            player.setWakeMode(this,PowerManager.PARTIAL_WAKE_LOCK);
            try(AssetFileDescriptor fd=getAssets().openFd("public/"+asset)) {
                player.setDataSource(fd.getFileDescriptor(),fd.getStartOffset(),fd.getLength());
            }
            player.setOnCompletionListener(mp->{record("completed");stopSelf();});
            player.setOnErrorListener((mp,w,x)->{record("media error "+w+"/"+x);stopSelf();return true;});
            player.setOnPreparedListener(mp->{mp.start();record("started "+asset);if("test".equals(event.optString("kind")))handler.postDelayed(stopTask,12000);else handler.postDelayed(stopTask,10*60*1000L);});
            player.prepareAsync();
        } catch(Exception e) {Log.e(PrayerAlarmScheduler.TAG,"Playback failure",e);record("playback error: "+e.getClass().getSimpleName());stopSelf();}
        return START_NOT_STICKY;
    }
    private void release() {
        handler.removeCallbacks(stopTask);
        if(player!=null){player.release();player=null;}
        if(audioManager!=null&&focus!=null){audioManager.abandonAudioFocusRequest(focus);focus=null;}
    }
    @Override public void onDestroy(){release();stopForeground(STOP_FOREGROUND_REMOVE);super.onDestroy();}
}
