import androidAlertText from '../data/androidAlertText.json';
import React,{useEffect,useState} from 'react';
import { BellRing } from 'lucide-react';
import { NativePrayer, runNativePrayerTest, type NativeStatus, type AlertStatus, PRAYER_SYNC_FINISHED, nativeAlertStatus, openPrayerSettings, requestPrayerNotificationPermission, isNativePrayerAlarm, isIOSPrayerAlarm } from '../utils/nativePrayerAlarm';
import type {LanguageCode} from '../data/translations';

export function NativeEzanControls({lang,enabled}:{lang:LanguageCode;enabled:boolean}){
  const tr=lang==='tr';
  const label = (key: keyof typeof androidAlertText) => androidAlertText[key][lang as keyof (typeof androidAlertText)[typeof key]] ?? key;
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
      setMessage(tr?'Test 15 saniye sonra çalışacak. Seçili ses modu kullanılır. Ekranı kilitleyebilirsiniz.':label('Test scheduled in 15 seconds. You can lock the screen.'));
    }catch{
      setMessage(tr?'Test başlatılamadı. Android izinlerini kontrol edin.':label('Test could not be scheduled. Check Android permissions.'));
    }finally{setBusy(false);void refresh();}
  };
  if(!status)return <div aria-busy="true" className="t-card min-h-24 rounded-xl border" />;
  const ready=status.notifications&&status.exact;
  return <div data-prayer-status className="rounded-xl border t-card px-3 py-2 text-[11px] space-y-2">
    <div className="flex flex-wrap items-center justify-between gap-2">
      <span className="font-bold">{tr?'Android ezan bildirimleri':label('Android prayer alerts')}: {enabled?(ready?(status.nextAt ? (tr?'Hazır':label('Ready')) : (tr?'Vakit planlanmadı':label('No prayer scheduled'))):(tr?'İzin gerekli':label('Permission required'))):(tr?'Kapalı':label('Off'))}</span>
      {!status.notifications?<button type="button" className="rounded-lg border px-2.5 py-1.5 font-bold cursor-pointer" onClick={async()=>{if(asked)await NativePrayer.openNotificationSettings();else {setAsked(true);setStatus(await NativePrayer.requestNotifications());}}}>{tr?(asked?'Bildirim ayarları':'Bildirim izni ver'):(asked?label('Notification settings'):label('Allow notifications'))}</button>:
       !status.exact?<button type="button" className="rounded-lg border px-2.5 py-1.5 font-bold cursor-pointer" onClick={()=>NativePrayer.openExactSettings()}>{tr?'Kesin alarm izni ver':label('Allow exact alarms')}</button>:
       <button type="button" disabled={busy} className="inline-flex gap-1 items-center rounded-lg px-2.5 py-1.5 bg-emerald-700 text-white font-bold cursor-pointer" onClick={test}><BellRing className="w-3.5 h-3.5"/>{tr?'Ezan Alarmını Test Et (15 sn)':label('Test alert (15s)')}</button>}
    </div>
    {!ready&&enabled&&<p className="opacity-80">{tr?'Ekran kapalıyken zamanında ezan için iki izin de gereklidir.':label('Both permissions are needed for timely alerts while the screen is locked.')}</p>}
    {ready&&enabled&&status.nextAt>0&&<p className="opacity-75">{tr?'60 günlük vakitler planlanır; uygulamayı düzenli açarak yenileyin. Ezan, alarm ses seviyesini kullanır. Sessiz mod ve Rahatsız Etmeyin ayarı korunur.':label('60 days scheduled; open the app regularly to refresh. Uses alarm volume; silent mode and Do Not Disturb are respected.')}</p>}
    <div className="flex flex-wrap items-center gap-3">
      <button type="button" className="text-xs underline underline-offset-2 font-semibold cursor-pointer" onClick={async()=>{try{const r=await NativePrayer.pinWidget({kind:'prayer'});setMessage(r.requested?(tr?'Vakit widget’ı ekleme isteğini onaylayın.':label('Confirm the prayer widget request.')):(tr?'Ana ekrana uzun basın, Widget’lar bölümünden Nur-u Dua’yı seçin.':label('Long press the home screen, open Widgets and choose Nur-u Dua.')));}catch{setMessage(tr?'Widget’lar menüsünden Nur-u Dua’yı ekleyin.':label('Add Nur-u Dua from the Widgets menu.'));}}}>{tr?'Vakit widget’ını ana ekrana ekle':label('Add prayer widget')}</button>
      <button type="button" className="text-xs underline underline-offset-2 font-semibold cursor-pointer" onClick={async()=>{try{const r=await NativePrayer.pinWidget({kind:'verse'});setMessage(r.requested?(tr?'Gönül Ayeti widget’ı ekleme isteğini onaylayın.':label('Confirm the verse widget request.')):(tr?'Ana ekrana uzun basın, Widget’lar bölümünden Nur-u Dua — Gönül Ayeti’ni seçin.':label('Long press the home screen and choose Nur-u Dua — Daily Verse.')));}catch{setMessage(tr?'Widget’lar menüsünden Gönül Ayeti widget’ını ekleyin.':label('Add the Daily Verse widget from the Widgets menu.'));}}}>{tr?'Gönül Ayeti widget’ını ekle':label('Add daily verse widget')}</button>
    </div>
    {message&&<p role="status" className="font-semibold">{message}</p>}
    {status.lastTitle==='Ezan bildirim testi'&&status.lastFired>0&&<p className="opacity-80">{tr?'Son test bildirimi':label('Last test notification')}: {new Date(status.lastFired).toLocaleTimeString()} · {status.lastAudio.startsWith('started')||status.lastAudio==='playback finished'||status.lastAudio==='completed'?(tr?'Ses başlatıldı':label('Audio started')):status.lastAudio==='notification only'?(tr?'Yalnızca bildirim':label('Notification only')):(tr?'Ses durumunu kontrol edin':label('Check audio status'))}</p>}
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

const iosTestLabels: Record<string,string[]> = {
  "tr": [
    "Ezan bildirimini test et (15 sn)",
    "Şimdi ekranı kilitleyin. Test bildirimi 15 saniye sonra gelecek.",
    "Test kurulamadı. Bildirim ve ses ayarlarını kontrol edin.",
    "Sessiz modda test bildirimi sessiz gelir.",
    "Ekran kilitliyken ezan modunda kaydın ilk 28 saniyesi çalar."
  ],
  "en": [
    "Test prayer alert (15s)",
    "Lock the screen now. The test is due in 15 seconds.",
    "Could not schedule the test. Check notification and sound settings.",
    "Silent mode sends a silent test.",
    "In adhan mode the lock screen alert plays the first 28 seconds."
  ],
  "ar": [
    "اختبار تنبيه الأذان (١٥ ثانية)",
    "أقفل الشاشة الآن. يصل التنبيه بعد ١٥ ثانية.",
    "تعذر ضبط الاختبار. تحقق من إعدادات الإشعارات والصوت.",
    "يصل الاختبار بلا صوت في الوضع الصامت.",
    "في وضع الأذان ومع قفل الشاشة تسمع أول ٢٨ ثانية من التسجيل."
  ],
  "de": [
    "Gebetsruf testen (15 s)",
    "Jetzt Bildschirm sperren. Der Test folgt in 15 Sekunden.",
    "Test nicht möglich. Mitteilungen und Ton prüfen.",
    "Im lautlosen Modus bleibt der Test stumm.",
    "Bei gesperrtem Bildschirm erklingen im Adhan-Modus die ersten 28 Sekunden."
  ],
  "fr": [
    "Tester l’appel à la prière (15 s)",
    "Verrouillez l’écran. Le test aura lieu dans 15 secondes.",
    "Échec du test. Vérifiez les notifications et le son.",
    "En mode silencieux, le test est muet.",
    "En mode adhan, les 28 premières secondes sont diffusées sur l’écran verrouillé."
  ],
  "es": [
    "Probar el aviso de oración (15 s)",
    "Bloquea la pantalla. La prueba llegará en 15 segundos.",
    "No se pudo programar. Comprueba las notificaciones y el sonido.",
    "En modo silencioso la prueba no suena.",
    "En modo adán, con la pantalla bloqueada suenan los primeros 28 segundos."
  ],
  "ru": [
    "Проверить азан (15 с)",
    "Заблокируйте экран. Уведомление придёт через 15 секунд.",
    "Сбой проверки. Проверьте настройки уведомлений и звука.",
    "В беззвучном режиме проверка проходит без звука.",
    "В режиме азана при заблокированном экране звучат первые 28 секунд записи."
  ],
  "ur": [
    "اذان کی اطلاع آزمائیں (۱۵ سیکنڈ)",
    "اب اسکرین لاک کریں۔ اطلاع ۱۵ سیکنڈ بعد آئے گی۔",
    "آزمائش نہ ہو سکی۔ اطلاع اور آواز کی ترتیبات دیکھیں۔",
    "خاموش حالت میں اطلاع بغیر آواز کے آئے گی۔",
    "اذان کے موڈ میں بند اسکرین پر ریکارڈنگ کے پہلے ۲۸ سیکنڈ سنائی دیں گے۔"
  ]
};

export function IOSAlertTest({lang, silent}:{lang:LanguageCode; silent:boolean}) {
  const [message, setMessage] = useState('');
  const [test, success, failure, mute, clip] = iosTestLabels[lang] ?? iosTestLabels.en;
  useEffect(() => setMessage(''), [lang]);
  return <div className="rounded-xl border t-card px-3 py-2 text-xs space-y-2">
    <button type="button" className="t-accent-btn rounded-lg px-3 py-2 font-bold" onClick={async () => {
      try {
        await runNativePrayerTest();
        setMessage(success);
      } catch {
        setMessage(failure);
      }
    }}>{test}</button>
    <p>{silent ? mute : clip}</p>
    {message && <p role="status">{message}</p>}
  </div>;
}
