import React,{useEffect,useState} from 'react';
import { BellRing } from 'lucide-react';
import { NativePrayer, runNativePrayerTest, type NativeStatus, type AlertStatus, PRAYER_SYNC_FINISHED, nativeAlertStatus, openPrayerSettings, requestPrayerNotificationPermission, isNativePrayerAlarm, isIOSPrayerAlarm } from '../utils/nativePrayerAlarm';
import type {LanguageCode} from '../data/translations';

export function NativeEzanControls({lang,enabled}:{lang:LanguageCode;enabled:boolean}){
  const tr=lang==='tr';
  const [status,setStatus]=useState<NativeStatus|null>(null);
  const [message,setMessage]=useState('');
  const [busy,setBusy]=useState(false);
  const [asked,setAsked]=useState(false);
  const refresh=()=>NativePrayer.status().then(setStatus).catch(()=>{});
  useEffect(()=>{
    void refresh();
    const timer=window.setInterval(refresh,3000);
    window.addEventListener('focus',refresh);
    document.addEventListener('visibilitychange',refresh);
    return()=>{window.clearInterval(timer);window.removeEventListener('focus',refresh);document.removeEventListener('visibilitychange',refresh);};
  },[]);
  const test=async()=>{
    setBusy(true);setMessage('');
    try {
      await runNativePrayerTest();
      setMessage(tr?'Test 15 saniye sonra çalışacak. Seçili ses modu kullanılır. Ekranı kilitleyebilirsiniz.':'Test scheduled in 15 seconds. You can lock the screen.');
    }catch{
      setMessage(tr?'Test başlatılamadı. Android izinlerini kontrol edin.':'Test could not be scheduled. Check Android permissions.');
    }finally{setBusy(false);void refresh();}
  };
  if(!status)return <div aria-busy="true" className="t-card min-h-24 rounded-xl border" />;
  const ready=status.notifications&&status.exact;
  return <div data-prayer-status className="rounded-xl border t-card px-3 py-2 text-[11px] space-y-2">
    <div className="flex flex-wrap items-center justify-between gap-2">
      <span className="font-bold">{tr?'Android ezan bildirimleri':'Android prayer alerts'}: {enabled?(ready?(status.nextAt ? (tr?'Hazır':'Ready') : (tr?'Vakit planlanmadı':'No prayer scheduled')):(tr?'İzin gerekli':'Permission required')):(tr?'Kapalı':'Off')}</span>
      {!status.notifications?<button type="button" className="rounded-lg border px-2.5 py-1.5 font-bold cursor-pointer" onClick={async()=>{if(asked)await NativePrayer.openNotificationSettings();else {setAsked(true);setStatus(await NativePrayer.requestNotifications());}}}>{tr?(asked?'Bildirim ayarları':'Bildirim izni ver'):(asked?'Notification settings':'Allow notifications')}</button>:
       !status.exact?<button type="button" className="rounded-lg border px-2.5 py-1.5 font-bold cursor-pointer" onClick={()=>NativePrayer.openExactSettings()}>{tr?'Kesin alarm izni ver':'Allow exact alarms'}</button>:
       <button type="button" disabled={busy} className="inline-flex gap-1 items-center rounded-lg px-2.5 py-1.5 bg-emerald-700 text-white font-bold cursor-pointer" onClick={test}><BellRing className="w-3.5 h-3.5"/>{tr?'Ezan Alarmını Test Et (15 sn)':'Test alert (15s)'}</button>}
    </div>
    {!ready&&enabled&&<p className="opacity-80">{tr?'Ekran kapalıyken zamanında ezan için iki izin de gereklidir.':'Both permissions are needed for timely alerts while the screen is locked.'}</p>}
    {ready&&enabled&&status.nextAt>0&&<p className="opacity-75">{tr?'60 günlük vakitler planlanır; uygulamayı düzenli açarak yenileyin. Ezan, alarm ses seviyesini kullanır. Sessiz mod ve Rahatsız Etmeyin ayarı korunur.':'60 days scheduled; open the app regularly to refresh. Uses alarm volume; silent mode and Do Not Disturb are respected.'}</p>}
    <div className="flex flex-wrap items-center gap-3">
      <button type="button" className="text-xs underline underline-offset-2 font-semibold cursor-pointer" onClick={async()=>{try{const r=await NativePrayer.pinWidget({kind:'prayer'});setMessage(r.requested?(tr?'Vakit widget’ı ekleme isteğini onaylayın.':'Confirm the prayer widget request.'):(tr?'Ana ekrana uzun basın, Widget’lar bölümünden Nur-u Dua’yı seçin.':'Long press the home screen, open Widgets and choose Nur-u Dua.'));}catch{setMessage(tr?'Widget’lar menüsünden Nur-u Dua’yı ekleyin.':'Add Nur-u Dua from the Widgets menu.');}}}>{tr?'Vakit widget’ını ana ekrana ekle':'Add prayer widget'}</button>
      <button type="button" className="text-xs underline underline-offset-2 font-semibold cursor-pointer" onClick={async()=>{try{const r=await NativePrayer.pinWidget({kind:'verse'});setMessage(r.requested?(tr?'Gönül Ayeti widget’ı ekleme isteğini onaylayın.':'Confirm the verse widget request.'):(tr?'Ana ekrana uzun basın, Widget’lar bölümünden Nur-u Dua — Gönül Ayeti’ni seçin.':'Long press the home screen and choose Nur-u Dua — Daily Verse.'));}catch{setMessage(tr?'Widget’lar menüsünden Gönül Ayeti widget’ını ekleyin.':'Add the Daily Verse widget from the Widgets menu.');}}}>{tr?'Gönül Ayeti widget’ını ekle':'Add daily verse widget'}</button>
    </div>
    {message&&<p role="status" className="font-semibold">{message}</p>}
    {status.lastTitle==='Ezan bildirim testi'&&status.lastFired>0&&<p className="opacity-80">{tr?'Son test bildirimi':'Last test notification'}: {new Date(status.lastFired).toLocaleTimeString()} · {status.lastAudio.startsWith('started')||status.lastAudio==='playback finished'||status.lastAudio==='completed'?(tr?'Ses başlatıldı':'Audio started'):status.lastAudio==='notification only'?(tr?'Yalnızca bildirim':'Notification only'):(tr?'Ses durumunu kontrol edin':'Check audio status')}</p>}
  </div>;
}

const setupLabels: Record<string, string[]> = {
  tr: ['Ezanı etkinleştir', 'Alarm izni ver', 'Bildirim ayarları', 'Vakit seç', 'Alarmı kontrol et', 'Kontrol ediliyor', 'Bildirimleri aç'],
  en: ['Enable adhan', 'Allow alarms', 'Notification settings', 'Select prayers', 'Check alerts', 'Checking', 'Enable alerts'],
  ar: ['فعّل الأذان', 'اسمح بالمنبّهات', 'إعدادات الإشعارات', 'اختر الصلوات', 'تحقّق من التنبيهات', 'جارٍ التحقّق', 'فعّل التنبيهات'],
  de: ['Adhan aktivieren', 'Alarme erlauben', 'Mitteilungen', 'Gebete wählen', 'Alarme prüfen', 'Prüfung läuft', 'Hinweise aktivieren'],
  fr: ['Activer l’adhan', 'Autoriser les alarmes', 'Notifications', 'Choisir les prières', 'Vérifier les alertes', 'Vérification', 'Activer les alertes'],
  es: ['Activar el adán', 'Permitir alarmas', 'Notificaciones', 'Elegir oraciones', 'Revisar alertas', 'Comprobando', 'Activar avisos'],
  ru: ['Включить азан', 'Разрешить будильники', 'Уведомления', 'Выбрать намазы', 'Проверить сигнал', 'Проверка', 'Включить оповещения'],
  ur: ['اذان فعال کریں', 'الارم کی اجازت دیں', 'اطلاع کی ترتیبات', 'نمازیں چنیں', 'الارم جانچیں', 'جانچ جاری ہے', 'اطلاعات فعال کریں'],
};

export function usePrayerSetup(lang: LanguageCode, enabled: boolean, audible: boolean, hasPrayers: boolean) {
  const native = isNativePrayerAlarm() || isIOSPrayerAlarm();
  const [status, setStatus] = useState<AlertStatus | null>(null);
  const [asked, setAsked] = useState(false);
  const [failed, setFailed] = useState(false);
  const labels = setupLabels[lang] ?? setupLabels.en;
  useEffect(() => {
    if (!native) return;
    let current = true;
    let revision = 0;
    const check = async () => {
      if (document.hidden) return;
      const request = ++revision;
      try {
        const result = await nativeAlertStatus();
        if (current && revision === request) {
          setFailed(false);
          setStatus(result);
        }
      } catch {
        if (current && revision === request) setFailed(true);
      }
    };
    void check();
    window.addEventListener(PRAYER_SYNC_FINISHED, check);
    window.addEventListener('focus', check);
    document.addEventListener('visibilitychange', check);
    return () => {
      current = false;
      window.removeEventListener(PRAYER_SYNC_FINISHED, check);
      window.removeEventListener('focus', check);
      document.removeEventListener('visibilitychange', check);
    };
  }, [native]);
  if (!native) return null;
  function action(label: string, run?: () => Promise<void>) {
    return {label, run: run ? () => run().catch(() => setFailed(true)) : undefined};
  }
  if (!enabled) return action(labels[6]);
  if (!hasPrayers) return action(labels[3]);
  if (failed) return action(labels[4], async () => {
    setStatus(await nativeAlertStatus());
    setFailed(false);
    window.dispatchEvent(new Event('focus'));
  });
  if (!status) return action(labels[5]);
  if (!status.notifications) {
    if (status.canRequest === false || asked) return action(labels[2], openPrayerSettings);
    return action(labels[0], async () => {
      setAsked(true);
      await requestPrayerNotificationPermission();
      setStatus(await nativeAlertStatus());
    });
  }
  if (audible && status.sounds === false) return action(labels[2], openPrayerSettings);
  if (!status.exact) return action(labels[1], () => NativePrayer.openExactSettings());
  if (!status.nextAt) return action(labels[4], async () => {
    window.dispatchEvent(new Event('focus'));
  });
  return null;
}

export function IOSAlertTest({lang, silent}:{lang:LanguageCode; silent:boolean}) {
  const [message, setMessage] = useState('');
  const tr = lang === 'tr';
  return <div className="rounded-xl border t-card px-3 py-2 text-xs space-y-2">
    <button type="button" className="t-accent-btn rounded-lg px-3 py-2 font-bold" onClick={async () => {
      try {
        await runNativePrayerTest();
        setMessage(tr ? 'Şimdi ekranı kilitleyin. Test bildirimi 15 saniye sonra gelecek.' : 'Lock the screen now. The test notification is due in 15 seconds.');
      } catch {
        setMessage(tr ? 'Test kurulamadı. Bildirim ve ses ayarlarını kontrol edin.' : 'Unable to schedule the test. Check notification and sound settings.');
      }
    }}>{tr ? 'Ezan bildirimini test et (15 sn)' : 'Test prayer alert (15s)'}</button>
    <p>{silent ? (tr ? 'Sessiz modda test bildirimi sessiz gelir.' : 'Silent mode sends a silent test.') : (tr ? 'iPhone kilitliyken ezanın ilk 28 saniyesi bildirim sesi olarak kullanılır.' : 'On the lock screen the adhan alert uses the first 28 seconds of the recording.')}</p>
    {message && <p role="status">{message}</p>}
  </div>;
}
