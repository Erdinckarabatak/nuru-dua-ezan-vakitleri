import translations from './prayerSettings.json';
import { ADHAN_TRACKS, type AdhanTrack, CALC_METHODS, HIGH_LAT_OPTIONS, MADHHAB_OPTIONS, type CityLocation, type CalcMethodId } from './adhanData';
import { WORK_ALARM_TONES } from '../utils/ezanSettings';
import { getUi } from './uiI18n';
import type { LanguageCode } from './translations';

export function prayerSettings(lang: LanguageCode): typeof translations.en {
  return translations[lang as keyof typeof translations] ?? translations.en;
}

const regions: Record<string, string> = {
  Türkiye:'TR', Kanada:'CA', ABD:'US', Almanya:'DE', 'Birleşik Krallık':'GB',
  Fransa:'FR', Hollanda:'NL', Belçika:'BE', Avusturya:'AT', İsviçre:'CH',
  'Suudi Arabistan':'SA', Mısır:'EG', Filistin:'PS', Azerbaycan:'AZ',
  'Bosna Hersek':'BA', BAE:'AE', Avustralya:'AU',
};
export function localizedOptions(lang: LanguageCode) {
  const p = prayerSettings(lang);
  const ui = getUi(lang);
  const tr = lang === 'tr';
  const regionNames = new Intl.DisplayNames([lang], {type:'region'});
  const region = (code:string) => regionNames.of(code) || code;
  const country = (name:string) => tr || !regions[name] ? name : region(regions[name]);
  const cities:Record<string,string> = {
    'Münih':p.muc, Londra:p.lon, 'Brüksel':p.bru, Viyana:p.vie, 'Zürih':p.zur,
    'Mekke-i Mükerreme':p.mak,'Medine-i Münevvere':p.mad,Kahire:p.cairo,
    'Kudüs':p.jer,'Bakü':p.bak,Saraybosna:p.sar,Sidney:p.syd,'Köln':p.cgn,'İstanbul':p.ist
  };
  const cityName = (name:string) => tr ? name : (cities[name] ?? name);
  const cityLabel = (city:CityLocation) => [cityName(city.name),country(city.country)].filter(Boolean).join(', ');
  const methods:Record<CalcMethodId,string>={
    Turkey:'Diyanet · '+region('TR'), Fazilet:'Fazilet · '+region('TR'), IGMG:'IGMG (Millî Görüş)',
    NorthAmerica:'ISNA · '+region('CA')+' / '+region('US'), MuslimWorldLeague:p.league+' (MWL)',
    UmmAlQura:'Umm al-Qura · '+p.mak, Egyptian:p.survey, Karachi:p.karachi,
    MoonsightingCommittee:p.committee, Dubai:'Dubai · '+region('AE'), Kuwait:region('KW'),
    Qatar:region('QA'), Singapore:'MUIS · '+region('SG'), Tehran:p.tehran,
  };
  const angles:Record<CalcMethodId,[string,string]> = {
    Turkey:['18°','17°'],Fazilet:['19°',''],IGMG:['18°','17°'],NorthAmerica:['15°','15°'],
    MuslimWorldLeague:['18°','17°'],UmmAlQura:['18.5°',ui.prayerMaghrib+' +90 '+p.min],
    Egyptian:['19.5°','17.5°'],Karachi:['18°','18°'],MoonsightingCommittee:['',''],
    Dubai:['18.2°','18.2°'],Kuwait:['18°','17.5°'],Qatar:['18°',ui.prayerMaghrib+' +90 '+p.min],
    Singapore:['20°','18°'],Tehran:['17.7°','14°'],
  };
  function methodNote(id: CalcMethodId) {
    if (tr) return CALC_METHODS.find(m=>m.id===id)?.note;
    if (id==='MoonsightingCommittee') return p.seasonal;
    const [dawn,night] = angles[id];
    return ui.prayerFajr+' '+dawn+' · '+(night ? ui.prayerIsha+' '+night : p.safetyMargin);
  }
  const method = (m:typeof CALC_METHODS[number]) => tr ? m.name+' ('+m.region+')' : methods[m.id];
  const asr = (m:typeof MADHHAB_OPTIONS[number]) => tr ? m : m.id==='Shafi' ?
    { name:p.firstAsr, detail:p.firstAsrInfo } : { name:p.laterAsr, detail:p.laterAsrInfo };
  const high = (option:typeof HIGH_LAT_OPTIONS[number]) => tr ? option.name :
    ({ Auto:p.auto, SeventhOfTheNight:p.seventh, MiddleOfTheNight:p.half, TwilightAngle:p.angle })[option.id];
  const tracks = ADHAN_TRACKS.map((track,idx) => ({
    ...track, country:country(track.country),style:p.styles[idx],
    muezzin:['Muhsin Kara · Segâh','Muhsin Kara · '+p.winner,'Fatih Özer','M. Özcan Güneşdoğdu',
      lang==='ar' ? 'عبد الناصر حرك' : 'Abdel Nasser Harak',p.cairoVoice][idx],
    location:track.location.split(', ').map(part=>country(cityName(part))).join(', '),
  }));
  const track = (t:AdhanTrack) => tr ? t : tracks.find(v=>v.id===t.id) ?? t;
  const tones = WORK_ALARM_TONES.map((t,i) => ({...t,name:p.toneNames[i],desc:p.toneDescriptions[i]}));
  const tone = (t:typeof WORK_ALARM_TONES[number]) => tr ? t : tones.find(v=>v.id===t.id) ?? t;
  return { country,cityName,cityLabel,method,methodNote,asr,high,track,tone,methods };
}
