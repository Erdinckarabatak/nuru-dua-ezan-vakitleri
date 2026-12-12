import { prayerHomeText } from '../data/prayerHomeText';
import { IBADET_TRACKER_EVENT, loadIbadetTracker } from './ibadetTracker';
import { appleText, appleQuote } from '../data/applePrayerText';
import { Capacitor, registerPlugin } from '@capacitor/core';
import { Coordinates, PrayerTimes, Qibla } from 'adhan';
import { ADHAN_TRACKS, activeAdhanId, availablePrayerTracks, detectInitialCityFromTimezone, distanceToKaabaKm, type CityLocation } from '../data/adhanData';
import { loadEzanSharedSettings, EZAN_SETTINGS_EVENT, type EzanSoundMode } from './ezanSettings';
import { buildAdhanParams, DEFAULT_OFFSETS, type PrayerKey } from './prayerParams';
import { getUi } from '../data/uiI18n';
import { readAppLanguage, type LanguageCode } from '../data/translations';
import { getHijriDateString, prayerCalendarDate, timezoneForCoordinates } from './prayerDate';

export type AlertStatus = {
  notifications: boolean;
  exact: boolean;
  nextAt: number;
  canRequest?: boolean;
  sounds?: boolean;
};
export type NativeStatus = AlertStatus & { enabled: boolean; lastFired: number; lastTitle: string; lastAudio: string };
export interface WidgetQuote {
  arabic: string;
  text: string;
  source: string;
}
type Event = {at:number;kind:'prayer'|'reminder';title:string;body:string;mode:EzanSoundMode;asset:string};
interface PrayerAlarmPlugin {
  status():Promise<NativeStatus>;
  requestNotifications():Promise<NativeStatus>;
  openNotificationSettings():Promise<void>;
  openExactSettings():Promise<void>;
  replaceSchedule(options:{events:Event[];enabled:boolean;stopPlayback:boolean}):Promise<NativeStatus>;
  test(options:{mode:EzanSoundMode;asset:string}):Promise<NativeStatus>;
  stop():Promise<void>;
  updateWidget(options:{events:{at:number;label:string}[];city:string;zone:string;lang:string;hijri?:string;quote?:WidgetQuote}):Promise<void>;
  pinWidget(options?:{kind?:'prayer'|'verse'}):Promise<{requested:boolean}>;
}

const DEFAULT_WIDGET_QUOTES: Array<{
  arabic: string;
  tr: string;
  en: string;
  sourceTr: string;
  sourceEn: string;
}> = [
  {
    arabic: 'فَإِنَّ مَعَ الْعُسْرِ يُسْرًا ۝ إِنَّ مَعَ الْعُسْرِ يُسْرًا',
    tr: 'Şüphesiz güçlükle beraber bir kolaylık vardır.',
    en: 'Indeed, with hardship comes ease.',
    sourceTr: 'İnşirah Suresi, 94/5–6',
    sourceEn: 'Surah Ash-Sharh, 94:5–6',
  },
  {
    arabic: 'أَلَا بِذِكْرِ اللَّهِ تَطْمَئِنُّ الْقُلُوبُ',
    tr: 'Bilesiniz ki kalpler ancak Allah’ı anmakla huzur bulur.',
    en: 'Verily, in the remembrance of Allah do hearts find rest.',
    sourceTr: 'Ra‘d Suresi, 13/28',
    sourceEn: 'Surah Ar-Ra‘d, 13:28',
  },
  {
    arabic: 'لَا يُكَلِّفُ اللَّهُ نَفْسًا إِلَّا وُسْعَهَا',
    tr: 'Allah, hiçbir kimseye gücünün yeteceğinden fazlasını yüklemez.',
    en: 'Allah does not burden a soul beyond what it can bear.',
    sourceTr: 'Bakara Suresi, 2/286',
    sourceEn: 'Surah Al-Baqarah, 2:286',
  },
  {
    arabic: 'وَمَنْ يَتَوَكَّلْ عَلَى اللَّهِ فَهُوَ حَسْبُهُ',
    tr: 'Kim Allah’a tevekkül ederse, O kendisine yeter.',
    en: 'Whoever puts their trust in Allah, He is sufficient for them.',
    sourceTr: 'Talâk Suresi, 65/3',
    sourceEn: 'Surah At-Talaq, 65:3',
  },
  {
    arabic: 'لَئِنْ شَكَرْتُمْ لَأَزِيدَنَّكُمْ',
    tr: 'Eğer şükrederseniz, elbette size (nimetimi) artırırım.',
    en: 'If you are grateful, I will surely increase you in favor.',
    sourceTr: 'İbrâhîm Suresi, 14/7',
    sourceEn: 'Surah Ibrahim, 14:7',
  },
  {
    arabic: 'إِنَّ اللَّهَ مَعَ الصَّابِرِينَ',
    tr: 'Şüphesiz Allah sabredenlerle beraberdir.',
    en: 'Indeed, Allah is with the patient.',
    sourceTr: 'Bakara Suresi, 2/153',
    sourceEn: 'Surah Al-Baqarah, 2:153',
  },
  {
    arabic: 'إِنَّمَا الْأَعْمَالُ بِالنِّيَّاتِ',
    tr: 'Ameller ancak niyetlere göre değer kazanır.',
    en: 'Actions are judged only by intentions.',
    sourceTr: 'Sahîh-i Buhârî, Bed’ü’l-Vahy 1',
    sourceEn: 'Sahih al-Bukhari, 1',
  },
];

export function readWidgetQuote(lang: LanguageCode, now = new Date()): WidgetQuote {
  try {
    const raw = typeof localStorage !== 'undefined' ? localStorage.getItem('nur_ezan_custom_verse') : null;
    if (raw) {
      const parsed = JSON.parse(raw);
      const arabic = String(parsed?.arabic || '').trim();
      const text = String(parsed?.translation || parsed?.text || '').trim();
      const source = String(parsed?.source || '').trim();
      if (arabic || text) {
        return { arabic, text: text || arabic, source };
      }
    }
  } catch {}
  const dayIndex = Math.floor(now.getTime() / 86400000) % DEFAULT_WIDGET_QUOTES.length;
  const pick = DEFAULT_WIDGET_QUOTES[Math.abs(dayIndex)];
  if (Capacitor.getPlatform() === 'ios' && lang !== 'tr' && lang !== 'en') {
    return { arabic: pick.arabic, ...appleQuote(lang, Math.abs(dayIndex)) };
  }
  const isTr = lang === 'tr';
  return {
    arabic: pick.arabic,
    text: isTr ? pick.tr : pick.en,
    source: isTr ? pick.sourceTr : pick.sourceEn,
  };
}

export function formatWidgetHijri(now: Date, lang: LanguageCode, zone: string): string {
  const locale = lang === 'tr' ? 'tr-TR' : lang === 'ar' ? 'ar-SA' : lang === 'de' ? 'de-DE' : 'en-US';
  return getHijriDateString(now, locale, zone);
}
const IOSWidget = registerPlugin<{
  update(options: {payload: string}): Promise<void>;
  allowPrayerAlerts(): Promise<{granted: boolean}>;
  schedulePrayerAlerts(options: {events: Event[]}): Promise<void>;
  prayerStatus(): Promise<AlertStatus>;
  openPrayerSettings(): Promise<void>;
  testPrayerAlert(options: {mode: EzanSoundMode; asset: string; body: string}): Promise<void>;
}>('NurWidget');
export const PRAYER_SYNC_FINISHED = 'nur-prayer-sync-finished';
export const isIOSPrayerAlarm = () => Capacitor.getPlatform() === 'ios' && Capacitor.isPluginAvailable('NurWidget');
export const nativeAlertStatus = (): Promise<AlertStatus> =>
  isIOSPrayerAlarm() ? IOSWidget.prayerStatus() : NativePrayer.status();
export const openPrayerSettings = () =>
  isIOSPrayerAlarm() ? IOSWidget.openPrayerSettings() : NativePrayer.openNotificationSettings();

export const NativePrayer = registerPlugin<PrayerAlarmPlugin>('PrayerAlarm');
export function isNativePrayerAlarm(){return Capacitor.getPlatform()==='android' && Capacitor.isPluginAvailable('PrayerAlarm');}
function read<T>(key:string,fallback:T):T {
  try {const v=localStorage.getItem(key);return v?JSON.parse(v) as T:fallback;} catch{return fallback;}
}
function settings() {
  let city=read<CityLocation>('nur_ezan_city',detectInitialCityFromTimezone());
  if (!city || typeof city.id !== 'string' || !Number.isFinite(city.lat) || !Number.isFinite(city.lng)) {
    city = detectInitialCityFromTimezone();
  }
  if(city.id.startsWith('gps-')||city.id.startsWith('osm-')) {
    try {city={...city,timeZone:timezoneForCoordinates(city.lat,city.lng)};} catch {}
  }
  const cfg=loadEzanSharedSettings(city.recommendedMethod);
  const offsets={...DEFAULT_OFFSETS,...read('nur_ezan_offsets',{})};
  const alerts = {fajr:true, dhuhr:true, asr:true, maghrib:true, isha:true,
    ...read<Partial<Record<PrayerKey,boolean>>>('nur_ezan_alerts', {})};
  const per: Partial<Record<PrayerKey, string>>=availablePrayerTracks(read('nur_ezan_per_prayer_tracks',{}));
  const track=activeAdhanId(localStorage.getItem('nur_ezan_track'));
  return {city,cfg,offsets,alerts,per,track};
}
function assetFor(track:string){
  const selected = ADHAN_TRACKS.find(t=>t.id===track) || ADHAN_TRACKS[0];
  return 'audio/adhan/' + selected.url.split('/').pop();
}
export async function runNativePrayerTest(){
  const {cfg,track}=settings();
  const options = {mode: cfg.soundMode, asset: assetFor(track)};
  if (isIOSPrayerAlarm()) {
    return IOSWidget.testPrayerAlert({...options, body: appleText(readAppLanguage()).test});
  }
  return NativePrayer.test(options);
}
export async function requestPrayerNotificationPermission(){
  try {
    if(isNativePrayerAlarm()) {
      await NativePrayer.requestNotifications();
      window.dispatchEvent(new window.Event('focus'));
    }
    else if(Capacitor.getPlatform()==='ios' && Capacitor.isPluginAvailable('NurWidget')) {
      const result = await IOSWidget.allowPrayerAlerts();
      if (result.granted) window.dispatchEvent(new window.Event('focus'));
    } else if(typeof Notification!=='undefined') await Notification.requestPermission();
  } catch {}
}
export async function stopNativePrayerPlayback(){if(isNativePrayerAlarm()) await NativePrayer.stop().catch(()=>{});}
const CONFIG_CHANGED='nur-native-prayer-config-changed';
export function notifyPrayerConfigChanged(){window.dispatchEvent(new Event(CONFIG_CHANGED));}
export function createWidgetEvents(now:Date,s:ReturnType<typeof settings>,lang:LanguageCode,days=60,includePast=false){
  const {city,cfg,offsets}=s;const ui=getUi(lang);
  const labels={fajr:ui.prayerFajr,sunrise:ui.prayerSunrise,dhuhr:ui.prayerDhuhr,asr:ui.prayerAsr,maghrib:ui.prayerMaghrib,isha:ui.prayerIsha};
  const coords=new Coordinates(city.lat,city.lng),params=buildAdhanParams(cfg.method,cfg.madhhab,cfg.highLat,coords,offsets);
  const rows:{at:number;label:string}[]=[];
  for(let i=0;i<days;i++){const pt=new PrayerTimes(coords,prayerCalendarDate(now,city.timeZone,i),params);for(const k of Object.keys(labels) as (keyof typeof labels)[]){const at=pt[k].getTime();if(Number.isFinite(at)&&(includePast||at>now.getTime()))rows.push({at,label:labels[k]});}}
  return rows.sort((a,b)=>a.at-b.at);
}
const LABELS={fajr:'İmsak / Sabah',dhuhr:'Öğle',asr:'İkindi',maghrib:'Akşam',isha:'Yatsı'} as const;
export function createNativePrayerEvents(now:Date, s:ReturnType<typeof settings>, days=60, iosLang?:LanguageCode):Event[] {
  const {city,cfg,offsets,alerts,per,track}=s;
  const ui = iosLang ? getUi(iosLang) : undefined;
  const ios = iosLang ? prayerHomeText(iosLang) : undefined;
  const names = ui ? {fajr:ui.prayerFajr,dhuhr:ui.prayerDhuhr,asr:ui.prayerAsr,maghrib:ui.prayerMaghrib,isha:ui.prayerIsha} : undefined;
  const prayerText = iosLang ? appleText(iosLang).prayer : undefined;
  if(!cfg.bgNotificationsEnabled)return [];
  const coords=new Coordinates(city.lat,city.lng);
  const params=buildAdhanParams(cfg.method,cfg.madhhab,cfg.highLat,coords,offsets);
  const events:Event[]=[];
  const add=(at:number,kind:Event['kind'],title:string,body:string,mode:EzanSoundMode,asset='')=>{
    if(Number.isFinite(at)&&at>now.getTime()+1000)events.push({at,kind,title,body,mode,asset});
  };
  for(let i=0;i<days;i++){
    const day=prayerCalendarDate(now,city.timeZone,i);
    const pt=new PrayerTimes(coords,day,params);
    for(const k of Object.keys(LABELS) as (keyof typeof LABELS)[]){
      if(!alerts[k])continue;
      const at=pt[k].getTime();
      const name = names?.[k];
      add(at,'prayer',(name || LABELS[k]+' vakti girdi')+' — '+city.name,(prayerText || 'Namaz vakti')+'. Nur-u Dua',cfg.soundMode,assetFor(per[k]||track));
      if(cfg.preAlertMin>0) {
        const title = ios && name ? name + ' · ' + ios.before.replace('#',String(cfg.preAlertMin)) : LABELS[k]+' vaktine '+cfg.preAlertMin+' dk kaldı';
        add(at-cfg.preAlertMin*60000,'reminder',title+' — '+city.name,ui?.preAlertLabel || 'Namaz hazırlığı için vakit yaklaşıyor.','silent');
      }
    }
    if(cfg.kerahetAlert){
      const mode=cfg.soundMode==='silent'?'silent':'chime';
      const karahat = (at:number, name:string, fallback:string) => {
        const title = ios ? ios.karahat : fallback;
        add(at,'reminder',title+' — '+city.name,ios ? name : 'Kerahet vakti başladı.',mode);
      };
      const prior = ios?.before.replace('#','45');
      karahat(pt.sunrise.getTime(),ui?.prayerSunrise || '', 'Güneş doğuşu uyarısı');
      karahat(pt.dhuhr.getTime()-45*60000,ui?.prayerDhuhr+' · '+prior,'Öğle öncesi uyarısı');
      karahat(pt.maghrib.getTime()-45*60000,ui?.prayerMaghrib+' · '+prior,'Akşam öncesi uyarısı');
    }
  }
  return events.sort((a,b)=>a.at-b.at);
}
export function applePrayerEvents(now:Date, s:ReturnType<typeof settings>, lang:LanguageCode) {
  const rows = createNativePrayerEvents(now, s, 60, lang);
  // One alert per instant. An adhan always wins, even if two reminders coincide.
  const byTime = new Map<number,Event>();
  for (const row of rows) {
    const previous = byTime.get(row.at);
    if (!previous || row.kind === 'prayer') byTime.set(row.at, row);
    else if (previous.kind === 'reminder') {
      byTime.set(row.at, {...previous, body: row.title, mode: row.mode === 'silent' ? previous.mode : row.mode});
    }
  }
  const unique = Array.from(byTime.values());
  // Prioritize seven days of the five main prayers. The remaining slots go to
  // the next reminders and prayers in chronological order. iOS reserves one test slot.
  const primary = unique.filter(e=>e.kind==='prayer' && e.at < now.getTime()+7*86400000);
  const reserved = new Set(primary.map(e=>e.at));
  const other = unique.filter(e=>!reserved.has(e.at));
  return [...primary, ...other].slice(0,64);

}

export function startNativePrayerSync(){
  const android=isNativePrayerAlarm(),ios=isIOSPrayerAlarm();
  if(!android&&!ios)return;
  let timer:number|undefined, fingerprint='', previousMode:EzanSoundMode|undefined, active=true;
  let queue=Promise.resolve();
  const refresh=(force=false)=>{
    if(!active)return;
    queue=queue.then(async()=>{
      const s=settings(),now=new Date(), day=prayerCalendarDate(now,s.city.timeZone);
      const lang=readAppLanguage();
      const hijri=ios ? getHijriDateString(now,lang,s.city.timeZone) : formatWidgetHijri(now,lang,s.city.timeZone);
      const quote=readWidgetQuote(lang,now);
      const qiblaDeg=Math.round(Qibla(new Coordinates(s.city.lat,s.city.lng))*10)/10;
      const kaabaKm=Math.round(distanceToKaabaKm(s.city.lat,s.city.lng));
      const tracker = ios ? loadIbadetTracker() : null;
      const paused = Boolean(tracker?.excusedMode && tracker.pauseAlertsInExcused);
      const key=JSON.stringify([s,day.toDateString(),lang,hijri,quote,qiblaDeg,paused]);
      if(!force&&key===fingerprint)return;
      const stopPlayback=previousMode!==undefined&&previousMode!==s.cfg.soundMode;
      if(android){
        const events=createNativePrayerEvents(now,s);
        await NativePrayer.replaceSchedule({events,enabled:s.cfg.bgNotificationsEnabled,stopPlayback});
        await NativePrayer.updateWidget({events:createWidgetEvents(now,s,lang,60,true),city:s.city.name,zone:s.city.timeZone,lang,hijri,quote});
      }else if(ios){
        await Promise.all([
            IOSWidget.update({payload:JSON.stringify({generatedAt:now.getTime(),labels:appleText(lang),events:createWidgetEvents(now,s,lang,14,true),city:s.city.name,zone:s.city.timeZone,lang,hijri,quote,qiblaDeg,kaabaKm})}),
            IOSWidget.schedulePrayerAlerts({events:paused ? [] : applePrayerEvents(now,s,lang)}),
        ]);
      }
      previousMode=s.cfg.soundMode;fingerprint=key;
    }).catch(e=>console.warn('Prayer schedule sync failed',e)).finally(() => {
      if (active) window.dispatchEvent(new window.Event(PRAYER_SYNC_FINISHED));
    });
  };
  const changed=()=>{window.clearTimeout(timer);timer=window.setTimeout(()=>refresh(),180);};
  const resume=()=>{if(document.visibilityState==='visible')refresh(true);};
  if(ios)window.addEventListener(IBADET_TRACKER_EVENT,changed);
  window.addEventListener(CONFIG_CHANGED,changed);
  window.addEventListener(EZAN_SETTINGS_EVENT,changed);
  window.addEventListener('focus',resume);
  document.addEventListener('visibilitychange',resume);
  const interval=window.setInterval(()=>refresh(),60000);
  refresh();
  return ()=>{active=false;window.clearTimeout(timer);window.clearInterval(interval);if(ios)window.removeEventListener(IBADET_TRACKER_EVENT,changed);window.removeEventListener(CONFIG_CHANGED,changed);window.removeEventListener(EZAN_SETTINGS_EVENT,changed);window.removeEventListener('focus',resume);document.removeEventListener('visibilitychange',resume);};
}

// The mini panel is read-only: it never starts a second alarm scheduler.
export function readPrayerWidgetSnapshot(now = new Date()){
 const s=settings(),lang=readAppLanguage();
 const qiblaDeg=Math.round(Qibla(new Coordinates(s.city.lat,s.city.lng))*10)/10;
 const kaabaKm=Math.round(distanceToKaabaKm(s.city.lat,s.city.lng));
 return {
   city:s.city.name,
   zone:s.city.timeZone,
   lang,
   hijri:formatWidgetHijri(now,lang,s.city.timeZone),
   quote:readWidgetQuote(lang,now),
   qiblaDeg,
   kaabaKm,
   events:createWidgetEvents(now,s,lang,2,true),
 };
}
