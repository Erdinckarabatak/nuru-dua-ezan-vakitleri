// Dünya Geneli Ezan Programı — 8 Gerçek Ezan Kaydı (Hafız Muhsin Kara 2 Makam Dahil), Tüm Mezhepler, Tüm Hesaplama Metotları ve Şehir Rehberi

export type CalcMethodId =
  | 'Turkey'
  | 'Fazilet'
  | 'IGMG'
  | 'NorthAmerica'
  | 'MuslimWorldLeague'
  | 'UmmAlQura'
  | 'Egyptian'
  | 'Karachi'
  | 'MoonsightingCommittee'
  | 'Dubai'
  | 'Kuwait'
  | 'Qatar'
  | 'Singapore'
  | 'Tehran';

export type MadhhabId = 'Hanafi' | 'Shafi';
export type HighLatRuleId = 'Auto' | 'MiddleOfTheNight' | 'SeventhOfTheNight' | 'TwilightAngle';

export interface AdhanTrack {
  id: string;
  country: 'Türkiye' | 'Suudi Arabistan' | 'Mısır';
  countryCode: 'TR' | 'SA' | 'EG';
  muezzin: string;
  style: string;
  location: string;
  url: string;
}

export interface CityLocation {
  id: string;
  name: string;
  country: string;
  lat: number;
  lng: number;
  timeZone: string;
  recommendedMethod: CalcMethodId;
  recommendedMadhhab: MadhhabId;
}

const ADHAN_BASE = ((import.meta as any)?.env?.BASE_URL || '/').replace(/\/+$/, '');

// 3 Ülkeden (Türkiye, Suudi Arabistan, Mısır) toplam 8 gerçek ezan kaydı (Hafız Muhsin Kara'nın 2 farklı makamı dahil)
export const ADHAN_TRACKS: AdhanTrack[] = [
  {
    id: 'tr-muhsin-kara',
    country: 'Türkiye',
    countryCode: 'TR',
    muezzin: 'Hafız Muhsin Kara — Segâh Makamı',
    style: 'Segâh Makamı Türk Ezanı (Dünya Ezan Okuma 1.si)',
    location: 'Türkiye',
    url: `${ADHAN_BASE}/audio/adhan/tr-0-muhsin-kara.mp3`,
  },
  {
    id: 'tr-muhsin-kara-dunya',
    country: 'Türkiye',
    countryCode: 'TR',
    muezzin: 'Hafız Muhsin Kara — Dünya 1.liği Ezanı',
    style: 'Hicaz / Cami İçi Canlı Türk Ezanı',
    location: 'Türkiye',
    url: `${ADHAN_BASE}/audio/adhan/tr-0b-muhsin-kara-dunya.mp3`,
  },
  {
    id: 'tr-1',
    country: 'Türkiye',
    countryCode: 'TR',
    muezzin: 'Fatih Özer',
    style: 'İstanbul Makamı (Klasik Türk Ezanı)',
    location: 'İstanbul, Türkiye',
    url: `${ADHAN_BASE}/audio/adhan/tr-1-fatih-ozer.mp3`,
  },
  {
    id: 'tr-2',
    country: 'Türkiye',
    countryCode: 'TR',
    muezzin: 'M. Özcan Güneşdoğdu',
    style: 'Rast / Uşşak Türk Ezanı',
    location: 'Türkiye',
    url: `${ADHAN_BASE}/audio/adhan/tr-2-ozcan-gunesdogdu.mp3`,
  },
  {
    id: 'sa-1',
    country: 'Suudi Arabistan',
    countryCode: 'SA',
    muezzin: 'Şeyh İsam Ali Han',
    style: 'Mescid-i Harâm Ezanı',
    location: 'Mekke-i Mükerreme, Suudi Arabistan',
    url: `${ADHAN_BASE}/audio/adhan/sa-1-mekke-esam.mp3`,
  },
  {
    id: 'sa-2',
    country: 'Suudi Arabistan',
    countryCode: 'SA',
    muezzin: 'Şeyh Abdülmecid es-Süreyhî',
    style: 'Mescid-i Nebevî Ezanı',
    location: 'Medine-i Münevvere, Suudi Arabistan',
    url: `${ADHAN_BASE}/audio/adhan/sa-2-medine-sureyhi.mp3`,
  },
  {
    id: 'eg-1',
    country: 'Mısır',
    countryCode: 'EG',
    muezzin: 'Şeyh Abdünnâsır Harak',
    style: 'Mısır Makamı (Huzurlu Kahire Ezanı)',
    location: 'Kahire, Mısır',
    url: `${ADHAN_BASE}/audio/adhan/eg-1-harak.mp3`,
  },
  {
    id: 'eg-2',
    country: 'Mısır',
    countryCode: 'EG',
    muezzin: 'Kahire Klasik Müezzini',
    style: 'Geleneksel Mısır Ezanı',
    location: 'Kahire, Mısır',
    url: `${ADHAN_BASE}/audio/adhan/eg-2-kahire.mp3`,
  },
];

export const CALC_METHODS: { id: CalcMethodId; name: string; region: string; note?: string }[] = [
  { id: 'Turkey', name: 'Diyanet İşleri Başkanlığı', region: 'Türkiye ve Balkanlar (Resmî)', note: '18° İmsak / 17° Yatsı • Diyanet resmî temkinleri' },
  { id: 'Fazilet', name: 'Fazilet Takvimi (Temkinli)', region: 'Türkiye & Dünya Geneli', note: '19° İmsak + ihtiyat temkini (oruç/namazda en temkinli ölçü)' },
  { id: 'IGMG', name: 'IGMG (Millî Görüş)', region: 'Avrupa & Kanada Türk Camileri', note: '18° İmsak / 17° Yatsı • Yüksek enlem uyumlu Avrupa standardı' },
  { id: 'NorthAmerica', name: 'ISNA (Kuzey Amerika)', region: 'Kanada ve ABD', note: '15° İmsak / 15° Yatsı • Kuzey Amerika camileri standardı' },
  { id: 'MuslimWorldLeague', name: 'Müslüman Dünya Ligi (MWL)', region: 'Avrupa ve Dünya Geneli', note: '18° İmsak / 17° Yatsı' },
  { id: 'UmmAlQura', name: 'Ümmü’l-Kurâ (Mekke)', region: 'Suudi Arabistan', note: '18.5° İmsak / Akşam +90 dk Yatsı' },
  { id: 'Egyptian', name: 'Mısır Genel Araştırma Kurumu', region: 'Mısır, Afrika ve Orta Doğu', note: '19.5° İmsak / 17.5° Yatsı' },
  { id: 'Karachi', name: 'Karaçi İslam İlimleri Üniversitesi', region: 'Pakistan, Hindistan, Orta Asya', note: '18° İmsak / 18° Yatsı' },
  { id: 'MoonsightingCommittee', name: 'Moonsighting Committee', region: 'Yüksek Enlemler / Kanada / İngiltere', note: 'Yüksek enlemler için mevsimsel ayarlı' },
  { id: 'Dubai', name: 'Dubai / BAE', region: 'Birleşik Arap Emirlikleri', note: '18.2° İmsak / 18.2° Yatsı' },
  { id: 'Kuwait', name: 'Kuveyt', region: 'Kuveyt', note: '18° İmsak / 17.5° Yatsı' },
  { id: 'Qatar', name: 'Katar', region: 'Katar', note: '18° İmsak / Akşam +90 dk Yatsı' },
  { id: 'Singapore', name: 'Singapur (MUIS)', region: 'Singapur, Malezya, Endonezya', note: '20° İmsak / 18° Yatsı' },
  { id: 'Tehran', name: 'Tahran Üniversitesi', region: 'İran', note: '17.7° İmsak / 14° Yatsı' },
];

export const MADHHAB_OPTIONS: { id: MadhhabId; name: string; detail: string }[] = [
  {
    id: 'Shafi',
    name: 'Asr-ı Evvel (Diyanet Resmî & Cumhur)',
    detail: 'İkindi vakti: Gölge boyu cismin 1 katı olunca girer. Diyanet resmî takvimi ile birebir uyumludur.',
  },
  {
    id: 'Hanafi',
    name: 'Asr-ı Sânî (Geç İkindi — Gölge 2 Katı)',
    detail: 'İkindi vakti: Gölge boyu cismin 2 katı olunca (yaklaşık 35–60 dk sonra) girer.',
  },
];

export const HIGH_LAT_OPTIONS: { id: HighLatRuleId; name: string }[] = [
  { id: 'Auto', name: 'Otomatik (Enleme Göre Önerilen)' },
  { id: 'SeventhOfTheNight', name: 'Gecenin Yedide Biri (Kanada / Kuzey Avrupa)' },
  { id: 'MiddleOfTheNight', name: 'Gecenin Yarısı' },
  { id: 'TwilightAngle', name: 'Şafak Açısı Esaslı' },
];

// İnternetsiz anında kullanılabilen dünya çapında şehir kataloğu (Türkiye, Kanada, ABD, Avrupa, İslam Dünyası)
export const WORLD_CITIES: CityLocation[] = [
  // TÜRKİYE
  { id: 'tr-ist', name: 'İstanbul', country: 'Türkiye', lat: 41.0082, lng: 28.9784, timeZone: 'Europe/Istanbul', recommendedMethod: 'Turkey', recommendedMadhhab: 'Hanafi' },
  { id: 'tr-ank', name: 'Ankara', country: 'Türkiye', lat: 39.9334, lng: 32.8597, timeZone: 'Europe/Istanbul', recommendedMethod: 'Turkey', recommendedMadhhab: 'Hanafi' },
  { id: 'tr-izm', name: 'İzmir', country: 'Türkiye', lat: 38.4237, lng: 27.1428, timeZone: 'Europe/Istanbul', recommendedMethod: 'Turkey', recommendedMadhhab: 'Hanafi' },
  { id: 'tr-bur', name: 'Bursa', country: 'Türkiye', lat: 40.1885, lng: 29.0610, timeZone: 'Europe/Istanbul', recommendedMethod: 'Turkey', recommendedMadhhab: 'Hanafi' },
  { id: 'tr-ant', name: 'Antalya', country: 'Türkiye', lat: 36.8969, lng: 30.7133, timeZone: 'Europe/Istanbul', recommendedMethod: 'Turkey', recommendedMadhhab: 'Hanafi' },
  { id: 'tr-kon', name: 'Konya', country: 'Türkiye', lat: 37.8746, lng: 32.4932, timeZone: 'Europe/Istanbul', recommendedMethod: 'Turkey', recommendedMadhhab: 'Hanafi' },
  { id: 'tr-ada', name: 'Adana', country: 'Türkiye', lat: 37.0000, lng: 35.3213, timeZone: 'Europe/Istanbul', recommendedMethod: 'Turkey', recommendedMadhhab: 'Hanafi' },
  { id: 'tr-gaz', name: 'Gaziantep', country: 'Türkiye', lat: 37.0662, lng: 37.3833, timeZone: 'Europe/Istanbul', recommendedMethod: 'Turkey', recommendedMadhhab: 'Hanafi' },
  { id: 'tr-kay', name: 'Kayseri', country: 'Türkiye', lat: 38.7312, lng: 35.4787, timeZone: 'Europe/Istanbul', recommendedMethod: 'Turkey', recommendedMadhhab: 'Hanafi' },
  { id: 'tr-tra', name: 'Trabzon', country: 'Türkiye', lat: 41.0027, lng: 39.7168, timeZone: 'Europe/Istanbul', recommendedMethod: 'Turkey', recommendedMadhhab: 'Hanafi' },
  { id: 'tr-sam', name: 'Samsun', country: 'Türkiye', lat: 41.2867, lng: 36.3300, timeZone: 'Europe/Istanbul', recommendedMethod: 'Turkey', recommendedMadhhab: 'Hanafi' },
  { id: 'tr-diy', name: 'Diyarbakır', country: 'Türkiye', lat: 37.9144, lng: 40.2306, timeZone: 'Europe/Istanbul', recommendedMethod: 'Turkey', recommendedMadhhab: 'Shafi' },
  { id: 'tr-erz', name: 'Erzurum', country: 'Türkiye', lat: 39.9043, lng: 41.2679, timeZone: 'Europe/Istanbul', recommendedMethod: 'Turkey', recommendedMadhhab: 'Hanafi' },
  { id: 'tr-esk', name: 'Eskişehir', country: 'Türkiye', lat: 39.7767, lng: 30.5206, timeZone: 'Europe/Istanbul', recommendedMethod: 'Turkey', recommendedMadhhab: 'Hanafi' },
  { id: 'tr-urf', name: 'Şanlıurfa', country: 'Türkiye', lat: 37.1591, lng: 38.7969, timeZone: 'Europe/Istanbul', recommendedMethod: 'Turkey', recommendedMadhhab: 'Hanafi' },

  // KANADA
  { id: 'ca-tor', name: 'Toronto', country: 'Kanada', lat: 43.6532, lng: -79.3832, timeZone: 'America/Toronto', recommendedMethod: 'NorthAmerica', recommendedMadhhab: 'Hanafi' },
  { id: 'ca-mis', name: 'Mississauga', country: 'Kanada', lat: 43.5890, lng: -79.6441, timeZone: 'America/Toronto', recommendedMethod: 'NorthAmerica', recommendedMadhhab: 'Hanafi' },
  { id: 'ca-mtl', name: 'Montreal', country: 'Kanada', lat: 45.5017, lng: -73.5673, timeZone: 'America/Toronto', recommendedMethod: 'NorthAmerica', recommendedMadhhab: 'Hanafi' },
  { id: 'ca-ott', name: 'Ottawa', country: 'Kanada', lat: 45.4215, lng: -75.6972, timeZone: 'America/Toronto', recommendedMethod: 'NorthAmerica', recommendedMadhhab: 'Hanafi' },
  { id: 'ca-van', name: 'Vancouver', country: 'Kanada', lat: 49.2827, lng: -123.1207, timeZone: 'America/Vancouver', recommendedMethod: 'NorthAmerica', recommendedMadhhab: 'Hanafi' },
  { id: 'ca-cal', name: 'Calgary', country: 'Kanada', lat: 51.0447, lng: -114.0719, timeZone: 'America/Edmonton', recommendedMethod: 'NorthAmerica', recommendedMadhhab: 'Hanafi' },
  { id: 'ca-edm', name: 'Edmonton', country: 'Kanada', lat: 53.5461, lng: -113.4938, timeZone: 'America/Edmonton', recommendedMethod: 'NorthAmerica', recommendedMadhhab: 'Hanafi' },
  { id: 'ca-win', name: 'Winnipeg', country: 'Kanada', lat: 49.8951, lng: -97.1384, timeZone: 'America/Winnipeg', recommendedMethod: 'NorthAmerica', recommendedMadhhab: 'Hanafi' },
  { id: 'ca-hal', name: 'Halifax', country: 'Kanada', lat: 44.6488, lng: -63.5752, timeZone: 'America/Halifax', recommendedMethod: 'NorthAmerica', recommendedMadhhab: 'Hanafi' },

  // ABD
  { id: 'us-nyc', name: 'New York', country: 'ABD', lat: 40.7128, lng: -74.0060, timeZone: 'America/New_York', recommendedMethod: 'NorthAmerica', recommendedMadhhab: 'Hanafi' },
  { id: 'us-chi', name: 'Chicago', country: 'ABD', lat: 41.8781, lng: -87.6298, timeZone: 'America/Chicago', recommendedMethod: 'NorthAmerica', recommendedMadhhab: 'Hanafi' },
  { id: 'us-det', name: 'Detroit / Dearborn', country: 'ABD', lat: 42.3223, lng: -83.1763, timeZone: 'America/Detroit', recommendedMethod: 'NorthAmerica', recommendedMadhhab: 'Hanafi' },
  { id: 'us-hou', name: 'Houston', country: 'ABD', lat: 29.7604, lng: -95.3698, timeZone: 'America/Chicago', recommendedMethod: 'NorthAmerica', recommendedMadhhab: 'Hanafi' },
  { id: 'us-lax', name: 'Los Angeles', country: 'ABD', lat: 34.0522, lng: -118.2437, timeZone: 'America/Los_Angeles', recommendedMethod: 'NorthAmerica', recommendedMadhhab: 'Hanafi' },

  // AVRUPA
  { id: 'de-ber', name: 'Berlin', country: 'Almanya', lat: 52.5200, lng: 13.4050, timeZone: 'Europe/Berlin', recommendedMethod: 'Turkey', recommendedMadhhab: 'Hanafi' },
  { id: 'de-cgn', name: 'Köln', country: 'Almanya', lat: 50.9375, lng: 6.9603, timeZone: 'Europe/Berlin', recommendedMethod: 'Turkey', recommendedMadhhab: 'Hanafi' },
  { id: 'de-fra', name: 'Frankfurt', country: 'Almanya', lat: 50.1109, lng: 8.6821, timeZone: 'Europe/Berlin', recommendedMethod: 'Turkey', recommendedMadhhab: 'Hanafi' },
  { id: 'de-muc', name: 'Münih', country: 'Almanya', lat: 48.1351, lng: 11.5820, timeZone: 'Europe/Berlin', recommendedMethod: 'Turkey', recommendedMadhhab: 'Hanafi' },
  { id: 'gb-lon', name: 'Londra', country: 'Birleşik Krallık', lat: 51.5072, lng: -0.1276, timeZone: 'Europe/London', recommendedMethod: 'MoonsightingCommittee', recommendedMadhhab: 'Hanafi' },
  { id: 'fr-par', name: 'Paris', country: 'Fransa', lat: 48.8566, lng: 2.3522, timeZone: 'Europe/Paris', recommendedMethod: 'MuslimWorldLeague', recommendedMadhhab: 'Hanafi' },
  { id: 'nl-ams', name: 'Amsterdam', country: 'Hollanda', lat: 52.3676, lng: 4.9041, timeZone: 'Europe/Amsterdam', recommendedMethod: 'Turkey', recommendedMadhhab: 'Hanafi' },
  { id: 'be-bru', name: 'Brüksel', country: 'Belçika', lat: 50.8503, lng: 4.3517, timeZone: 'Europe/Brussels', recommendedMethod: 'Turkey', recommendedMadhhab: 'Hanafi' },
  { id: 'at-vie', name: 'Viyana', country: 'Avusturya', lat: 48.2082, lng: 16.3738, timeZone: 'Europe/Vienna', recommendedMethod: 'Turkey', recommendedMadhhab: 'Hanafi' },
  { id: 'ch-zur', name: 'Zürih', country: 'İsviçre', lat: 47.3769, lng: 8.5417, timeZone: 'Europe/Zurich', recommendedMethod: 'Turkey', recommendedMadhhab: 'Hanafi' },

  // İSLAM DÜNYASI & DİĞER
  { id: 'sa-mek', name: 'Mekke-i Mükerreme', country: 'Suudi Arabistan', lat: 21.4225, lng: 39.8262, timeZone: 'Asia/Riyadh', recommendedMethod: 'UmmAlQura', recommendedMadhhab: 'Shafi' },
  { id: 'sa-med', name: 'Medine-i Münevvere', country: 'Suudi Arabistan', lat: 24.4672, lng: 39.6111, timeZone: 'Asia/Riyadh', recommendedMethod: 'UmmAlQura', recommendedMadhhab: 'Shafi' },
  { id: 'eg-cai', name: 'Kahire', country: 'Mısır', lat: 30.0444, lng: 31.2357, timeZone: 'Africa/Cairo', recommendedMethod: 'Egyptian', recommendedMadhhab: 'Shafi' },
  { id: 'ps-kud', name: 'Kudüs', country: 'Filistin', lat: 31.7767, lng: 35.2345, timeZone: 'Asia/Jerusalem', recommendedMethod: 'Egyptian', recommendedMadhhab: 'Shafi' },
  { id: 'az-bak', name: 'Bakü', country: 'Azerbaycan', lat: 40.4093, lng: 49.8671, timeZone: 'Asia/Baku', recommendedMethod: 'Turkey', recommendedMadhhab: 'Hanafi' },
  { id: 'ba-sar', name: 'Saraybosna', country: 'Bosna Hersek', lat: 43.8563, lng: 18.4131, timeZone: 'Europe/Sarajevo', recommendedMethod: 'Turkey', recommendedMadhhab: 'Hanafi' },
  { id: 'ae-dxb', name: 'Dubai', country: 'BAE', lat: 25.2048, lng: 55.2708, timeZone: 'Asia/Dubai', recommendedMethod: 'Dubai', recommendedMadhhab: 'Shafi' },
  { id: 'au-syd', name: 'Sidney', country: 'Avustralya', lat: -33.8688, lng: 151.2093, timeZone: 'Australia/Sydney', recommendedMethod: 'MuslimWorldLeague', recommendedMadhhab: 'Hanafi' },
];

// Kullanıcının cihaz saat dilimine göre otomatik şehir ve hesaplama metodu belirler
export function detectInitialCityFromTimezone(): CityLocation {
  try {
    const tz = Intl.DateTimeFormat().resolvedOptions().timeZone;
    const exact = WORLD_CITIES.find((c) => c.timeZone === tz);
    if (exact) return exact;
    if (tz.startsWith('America/')) {
      return WORLD_CITIES.find((c) => c.id === 'ca-tor') || WORLD_CITIES[0];
    }
    if (tz.startsWith('Europe/')) {
      return WORLD_CITIES.find((c) => c.id === 'tr-ist') || WORLD_CITIES[0];
    }
    if (tz.startsWith('Asia/Riyadh')) {
      return WORLD_CITIES.find((c) => c.id === 'sa-mek') || WORLD_CITIES[0];
    }
    if (tz.startsWith('Africa/Cairo')) {
      return WORLD_CITIES.find((c) => c.id === 'eg-cai') || WORLD_CITIES[0];
    }
  } catch {
    // fallback
  }
  return WORLD_CITIES[0];
}

// Kâbe'ye (21.4225° N, 39.8262° E) kuş uçuşu mesafe (km)
export function distanceToKaabaKm(lat: number, lng: number): number {
  const R = 6371;
  const toRad = (deg: number) => (deg * Math.PI) / 180;
  const dLat = toRad(21.4225 - lat);
  const dLng = toRad(39.8262 - lng);
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(lat)) * Math.cos(toRad(21.4225)) * Math.sin(dLng / 2) ** 2;
  return Math.round(R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a)));
}

export const EZAN_ADABI_NOTES = [
  'Ezan okunurken konuşmayı bırakıp huşû ile dinlemek ve müezzinin söylediği cümleleri içtenlikle tekrar etmek sünnettir.',
  'Müezzin “Hayye ale’s-salâh” ve “Hayye ale’l-felâh” dediğinde dinleyen kimse “Lâ havle ve lâ kuvvete illâ billâh” (Güç ve kuvvet ancak Allah’tandır) der.',
  'Sabah ezanında “es-Salâtü hayrun mine’n-nevm” (Namaz uykudan hayırlıdır) dendiğinde “Sadakte ve berirte” (Doğru söyledin, iyilik ettin) denir.',
  'Ezan bittikten sonra Peygamber Efendimize (s.a.v.) salavat getirilir ve hemen ardından Ezan Duası okunur.',
  'Ezan ile kamet arasında yapılan duaların geri çevrilmeyeceği sahih hadislerle müjdelenmiştir (Ebû Dâvûd, Salât, 35; Tirmizî, Salât, 44).',
];
