package com.nurudua.ezanvakitleri;

import android.content.*;
import android.util.Log;
import org.json.JSONObject;

public class PrayerAlarmReceiver extends BroadcastReceiver {
    @Override public void onReceive(Context c, Intent i) {
        if (PrayerAlarmScheduler.ALARM.equals(i.getAction())) {
            try {
                String json=i.getStringExtra("event");
                if(json!=null) PrayerAlarmScheduler.fired(c,i.getIntExtra("slot",0),new JSONObject(json));
            } catch(Exception e) { Log.w(PrayerAlarmScheduler.TAG,"Alarm handling failed",e); }
        } else {
            PrayerAlarmScheduler.rearm(c);
            PrayerWidget.updateAll(c);
        }
    }
}
