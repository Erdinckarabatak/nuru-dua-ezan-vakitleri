package com.nurudua.ezanvakitleri;

import android.hardware.*;
import android.content.Context;
import android.view.Surface;
import com.getcapacitor.*;
import com.getcapacitor.annotation.CapacitorPlugin;

@CapacitorPlugin(name="NurCompass")
public class CompassPlugin extends Plugin implements SensorEventListener {
    private SensorManager manager;
    private Sensor sensor;
    private volatile double heading=Double.NaN, tilt=0, declination=0;
    private volatile int accuracy=SensorManager.SENSOR_STATUS_UNRELIABLE;
    private volatile long updated=0;
    private boolean requested=false;
    @Override public void load(){
        manager=(SensorManager)getContext().getSystemService(Context.SENSOR_SERVICE);
        sensor=manager.getDefaultSensor(Sensor.TYPE_ROTATION_VECTOR);
        if(sensor==null) sensor=manager.getDefaultSensor(Sensor.TYPE_GEOMAGNETIC_ROTATION_VECTOR);
    }
    @PluginMethod public void start(PluginCall call){
        Double lat=call.getDouble("lat"),lon=call.getDouble("lon");
        if(lat==null||lon==null||!Double.isFinite(lat)||!Double.isFinite(lon)||Math.abs(lat)>90||Math.abs(lon)>180){call.reject("Invalid location");return;}
        getActivity().runOnUiThread(()->{
            if(sensor==null){call.reject("No compass sensor");return;}
            declination=new GeomagneticField(lat.floatValue(),lon.floatValue(),0,System.currentTimeMillis()).getDeclination();
            requested=true;updated=0;accuracy=0;
            if(!manager.registerListener(this,sensor,SensorManager.SENSOR_DELAY_UI)){requested=false;call.reject("Sensor unavailable");return;}
            call.resolve();
        });
    }
    @PluginMethod public void stop(PluginCall call){getActivity().runOnUiThread(()->{requested=false;manager.unregisterListener(this);updated=0;call.resolve();});}
    @PluginMethod public void reading(PluginCall call){
        JSObject result=new JSObject();
        boolean valid=Double.isFinite(heading)&&updated>0&&android.os.SystemClock.elapsedRealtime()-updated<2500;
        result.put("available",valid);
        if(valid){result.put("heading",heading);result.put("tilt",tilt);result.put("accuracy",accuracy);}
        call.resolve(result);
    }
    @Override public void onSensorChanged(SensorEvent event){
        float[] m=new float[9],screen=new float[9],o=new float[3];
        SensorManager.getRotationMatrixFromVector(m,event.values);
        int rotation=getActivity().getWindowManager().getDefaultDisplay().getRotation();
        int x=SensorManager.AXIS_X,y=SensorManager.AXIS_Y;
        if(rotation==Surface.ROTATION_90){x=SensorManager.AXIS_Y;y=SensorManager.AXIS_MINUS_X;}
        else if(rotation==Surface.ROTATION_180){x=SensorManager.AXIS_MINUS_X;y=SensorManager.AXIS_MINUS_Y;}
        else if(rotation==Surface.ROTATION_270){x=SensorManager.AXIS_MINUS_Y;y=SensorManager.AXIS_X;}
        if(!SensorManager.remapCoordinateSystem(m,x,y,screen))return;
        SensorManager.getOrientation(screen,o);
        heading=(Math.toDegrees(o[0])+declination+360)%360;
        tilt=Math.max(Math.abs(Math.toDegrees(o[1])),Math.abs(Math.toDegrees(o[2])));
        accuracy=event.accuracy;
        updated=android.os.SystemClock.elapsedRealtime();
    }
    @Override public void onAccuracyChanged(Sensor s,int a){accuracy=a;}
    @Override protected void handleOnPause(){manager.unregisterListener(this);updated=0;}
    @Override protected void handleOnResume(){if(requested&&sensor!=null)manager.registerListener(this,sensor,SensorManager.SENSOR_DELAY_UI);}
    @Override protected void handleOnDestroy(){requested=false;manager.unregisterListener(this);}
}
