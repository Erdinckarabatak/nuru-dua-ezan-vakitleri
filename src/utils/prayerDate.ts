import tzLookup from 'tz-lookup';

const MONTHS_TR = ['Muharrem','Safer','Rebiülevvel','Rebiülahir','Cemaziyelevvel','Cemaziyelahir','Recep','Şaban','Ramazan','Şevval','Zilkade','Zilhicce'];
const MONTHS_EN = ['Muharram','Safar','Rabi al-Awwal','Rabi al-Thani','Jumada al-Awwal','Jumada al-Thani','Rajab','Shaban','Ramadan','Shawwal','Dhul Qadah','Dhul Hijjah'];
const MONTHS_AR = ['محرم','صفر','ربيع الأول','ربيع الآخر','جمادى الأولى','جمادى الآخرة','رجب','شعبان','رمضان','شوال','ذو القعدة','ذو الحجة'];

export function timezoneForCoordinates(lat: number, lng: number): string {
  if (!Number.isFinite(lat) || !Number.isFinite(lng) || Math.abs(lat)>90 || Math.abs(lng)>180) throw new Error('Invalid coordinates');
  const zone = tzLookup(lat, lng);
  new Intl.DateTimeFormat('en-US', { timeZone: zone });
  return zone;
}

// Adhan expects a Date whose LOCAL calendar components represent the requested day.
export function prayerCalendarDate(instant: Date, zone: string, offsetDays = 0): Date {
  const parts = new Intl.DateTimeFormat('en-US', {calendar:'gregory', numberingSystem:'latn', timeZone:zone, year:'numeric', month:'numeric', day:'numeric'}).formatToParts(instant);
  const get = (k: string) => Number(parts.find(p => p.type===k)?.value);
  return new Date(get('year'), get('month')-1, get('day')+offsetDays, 12);
}

export function hijriParts(date: Date, zone?: string) {
  try {
    const f = new Intl.DateTimeFormat('en-US', {calendar:'islamic-umalqura', numberingSystem:'latn', timeZone:zone, day:'numeric', month:'numeric', year:'numeric'});
    if (f.resolvedOptions().calendar !== 'islamic-umalqura') return null;
    const parts = f.formatToParts(date);
    const get = (k: string) => Number(parts.find(p=>p.type===k)?.value);
    const year=get('year'), month=get('month'), day=get('day');
    return Number.isInteger(year) && year>0 && month>=1 && month<=12 && day>=1 && day<=30 ? {year,month,day} : null;
  } catch { return null; }
}

export function getHijriDateString(date: Date, locale = 'tr-TR', zone?: string): string {
  const p = hijriParts(date, zone);
  if (!p) return '';
  const lang = locale.split('-')[0];
  const n = new Intl.NumberFormat(locale, {useGrouping:false});
  const months = lang==='tr' ? MONTHS_TR : lang==='ar' ? MONTHS_AR : MONTHS_EN;
  const era = lang==='tr' ? 'H.' : lang==='ar' ? 'هـ' : 'AH';
  return `${n.format(p.day)} ${months[p.month-1]} ${n.format(p.year)} ${era}`;
}
