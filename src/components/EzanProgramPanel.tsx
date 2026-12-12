import { prayerSettings, localizedOptions } from '../data/prayerSettings';
import adhanTranslations from '../data/duaCardLocales.json';
import { libraryLabel } from '../data/duaLibraryLabels';
import { appleText } from '../data/applePrayerText';
import { prayerHomeText } from '../data/prayerHomeText';
import './AndroidSettings.css';
import { getShareLabels } from '../data/shareMessages';
import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  Coordinates,
  PrayerTimes,
  Qibla,
  SunnahTimes,
} from 'adhan';
import {
  AlertTriangle,
  Bell,
  BellOff,
  BookOpen,
  Building2,
  Calendar,
  Check,
  ChevronRight,
  ChevronLeft,
  Edit3,
  Home,
  Clock,
  Compass,
  ExternalLink,
  Globe,
  Image as ImageIcon,
  Loader2,
  MapPin,
  Moon,
  Navigation,
  Play,
  Search,
  Share2,
  SlidersHorizontal,
  Smartphone,
  Square,
  Sun,
  Sunrise,
  Sunset,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import {
  ADHAN_TRACKS, activeAdhanId, availablePrayerTracks,
  CALC_METHODS,
  CalcMethodId,
  CityLocation,
  detectInitialCityFromTimezone,
  distanceToKaabaKm,
  EZAN_ADABI_NOTES,
  HIGH_LAT_OPTIONS,
  HighLatRuleId,
  MADHHAB_OPTIONS,
  MadhhabId,
  WORLD_CITIES,
} from '../data/adhanData';
import { buildAdhanParams, DEFAULT_OFFSETS, type PrayerKey, type PrayerOffsets } from '../utils/prayerParams';
import { isIOSPrayerAlarm, isNativePrayerAlarm, requestPrayerNotificationPermission, notifyPrayerConfigChanged, stopNativePrayerPlayback } from '../utils/nativePrayerAlarm';
import { AndroidUpdate } from './AndroidUpdate';
import { NativeEzanControls, usePrayerSetup, IOSAlertTest } from './NativeEzanControls';
import { LiveQibla } from './LiveQibla';
import { HomeVersePickerModal, type HomeVerseEntry, type HomeVersePreset } from './HomeVersePickerModal';
import { WidgetStudioModal } from './WidgetStudioModal';
import { getHijriDateString, hijriParts, prayerCalendarDate, timezoneForCoordinates } from '../utils/prayerDate';
import { playDuaAudio, resolvePublicAssetUrl, stopAllAudio } from '../utils/audioEngine';
import { normalizeTurkish, openWhatsAppShare, openWhatsAppText } from '../utils/duaHub';
import { AppTheme, FontScale } from './DuaCard';
import { LanguageCode } from '../data/translations';
import { getUi } from '../data/uiI18n';
import {
  EZAN_SETTINGS_EVENT,
  EzanSoundMode,
  WORK_ALARM_TONES,
  WorkAlarmToneId,
  haversineDistanceKm,
  loadEzanSharedSettings,
  playGentleWorkChime,
  saveEzanSharedSettings,
} from '../utils/ezanSettings';
import { loadIbadetTracker } from '../utils/ibadetTracker';

interface EzanProgramPanelProps {
  theme: AppTheme;
  fontScale: FontScale;
  lang?: LanguageCode;
  homeResetNonce?: number;
}


const PRAYER_META: { key: PrayerKey; label: string; sub: string; icon: any; hasAdhan: boolean }[] = [
  { key: 'fajr', label: 'İmsak / Sabah', sub: 'Fecr-i Sâdık', icon: Moon, hasAdhan: true },
  { key: 'sunrise', label: 'Güneş', sub: 'Sabah Vakti Sonu', icon: Sunrise, hasAdhan: false },
  { key: 'dhuhr', label: 'Öğle', sub: 'Zeval Sonrası', icon: Sun, hasAdhan: true },
  { key: 'asr', label: 'İkindi', sub: 'Mezhebe Göre', icon: Sun, hasAdhan: true },
  { key: 'maghrib', label: 'Akşam', sub: 'Güneş Batışı', icon: Sunset, hasAdhan: true },
  { key: 'isha', label: 'Yatsı', sub: 'Gece Başlangıcı', icon: Moon, hasAdhan: true },
];

type PerPrayerTracks = Partial<Record<PrayerKey, string>>;

interface NearbyMosque {
  id: string;
  name: string;
  address: string;
  lat: number;
  lng: number;
  distanceKm: number;
}

function haversineKm(lat1: number, lng1: number, lat2: number, lng2: number): number {
  const R = 6371;
  const toRad = (deg: number) => (deg * Math.PI) / 180;
  const dLat = toRad(lat2 - lat1);
  const dLng = toRad(lng2 - lng1);
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLng / 2) ** 2;
  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

function formatTimeInZone(date: Date, timeZone: string): string {
  try {
    return new Intl.DateTimeFormat('tr-TR', {
      hour: '2-digit',
      minute: '2-digit',
      hour12: false,
      timeZone,
    }).format(date);
  } catch {
    return date.toLocaleTimeString('tr-TR', { hour: '2-digit', minute: '2-digit', hour12: false });
  }
}

function formatCountdown(ms: number): string {
  if (!Number.isFinite(ms) || ms <= 0) return '00:00';
  // Display whole minutes remaining without changing the actual prayer or alarm times.
  const totalMin = Math.ceil(ms / 60000);
  const h = Math.floor(totalMin / 60);
  const m = totalMin % 60;
  return [h, m].map((v) => String(v).padStart(2, '0')).join(':');
}

const LOCALE_BY_LANG: Record<LanguageCode, string> = {
  tr: 'tr-TR',
  en: 'en-US',
  ar: 'ar-SA',
  ku: 'tr-TR',
  de: 'de-DE',
  fr: 'fr-FR',
  es: 'es-ES',
  id: 'id-ID',
  ru: 'ru-RU',
  ur: 'ur-PK',
  ms: 'ms-MY',
};

const HOME_VERSE_PRESETS: HomeVersePreset[] = [
  {
    id: 'insirah',
    label: 'İnşirah 94/5–6',
    arabic: 'فَإِنَّ مَعَ الْعُسْرِ يُسْرًا ۝ إِنَّ مَعَ الْعُسْرِ يُسْرًا',
    translationTr: 'Şüphesiz güçlükle beraber bir kolaylık vardır. Gerçekten güçlükle beraber bir kolaylık vardır.',
    translationEn: 'Indeed, with hardship comes ease. Truly, with hardship comes ease.',
    sourceTr: 'İnşirah Suresi, 94/5–6',
    sourceEn: 'Surah Ash-Sharh, 94:5–6',
  },
  {
    id: 'rad-28',
    label: 'Ra‘d 13/28',
    arabic: 'أَلَا بِذِكْرِ اللَّهِ تَطْمَئِنُّ الْقُلُوبُ',
    translationTr: 'Bilesiniz ki kalpler ancak Allah’ı anmakla huzur bulur.',
    translationEn: 'Verily, in the remembrance of Allah do hearts find rest.',
    sourceTr: 'Ra‘d Suresi, 13/28',
    sourceEn: 'Surah Ar-Ra‘d, 13:28',
  },
  {
    id: 'bakara-286',
    label: 'Bakara 2/286',
    arabic: 'لَا يُكَلِّفُ اللَّهُ نَفْسًا إِلَّا وُسْعَهَا',
    translationTr: 'Allah, hiçbir kimseye gücünün yeteceğinden fazlasını yüklemez.',
    translationEn: 'Allah does not burden a soul beyond that it can bear.',
    sourceTr: 'Bakara Suresi, 2/286',
    sourceEn: 'Surah Al-Baqarah, 2:286',
  },
  {
    id: 'talak-3',
    label: 'Talâk 65/3',
    arabic: 'وَمَنْ يَتَوَكَّلْ عَلَى اللَّهِ فَهُوَ حَسْبُهُ',
    translationTr: 'Kim Allah’a tevekkül ederse, O kendisine yeter.',
    translationEn: 'And whoever puts their trust in Allah, then He is sufficient for them.',
    sourceTr: 'Talâk Suresi, 65/3',
    sourceEn: 'Surah At-Talaq, 65:3',
  },
  {
    id: 'ibrahim-7',
    label: 'İbrâhîm 14/7',
    arabic: 'لَئِنْ شَكَرْتُمْ لَأَزِيدَنَّكُمْ',
    translationTr: 'Eğer şükrederseniz, elbette size (nimetimi) artırırım.',
    translationEn: 'If you are grateful, I will surely increase you in favor.',
    sourceTr: 'İbrâhîm Suresi, 14/7',
    sourceEn: 'Surah Ibrahim, 14:7',
  },
  {
    id: 'bakara-153',
    label: 'Bakara 2/153',
    arabic: 'إِنَّ اللَّهَ مَعَ الصَّابِرِينَ',
    translationTr: 'Şüphesiz Allah sabredenlerle beraberdir.',
    translationEn: 'Indeed, Allah is with the patient.',
    sourceTr: 'Bakara Suresi, 2/153',
    sourceEn: 'Surah Al-Baqarah, 2:153',
  },
  {
    id: 'hadis-niyet',
    label: 'Hadis • Niyet',
    arabic: 'إِنَّمَا الأَعْمَالُ بِالنِّيَّاتِ',
    translationTr: 'Ameller ancak niyetlere göredir; herkesin niyet ettiği ne ise eline geçecek olan da odur.',
    translationEn: 'Actions are judged by intentions, and every person will have what they intended.',
    sourceTr: 'Buhârî, Bed’ü’l-Vahy, 1',
    sourceEn: 'Sahih al-Bukhari, 1',
  },
  {
    id: 'hadis-fayda',
    label: 'Hadis • Hayırlı İnsan',
    arabic: 'خَيْرُ النَّاسِ أَنْفَعُهُمْ لِلنَّاسِ',
    translationTr: 'İnsanların en hayırlısı, insanlara en faydalı olanıdır.',
    translationEn: 'The best of people are those who are most beneficial to people.',
    sourceTr: 'Taberânî; Sahîhu’l-Câmi‘, 3289',
    sourceEn: 'Al-Mu‘jam al-Awsat; Sahih al-Jami‘, 3289',
  },
];

export const EzanProgramPanel: React.FC<EzanProgramPanelProps> = ({ theme, fontScale, lang = 'tr', homeResetNonce = 0 }) => {
  const isSerene = theme === 'serene';
  const ui = getUi(lang);
  const panel = prayerSettings(lang);
  const options = useMemo(() => localizedOptions(lang), [lang]);
  const minuteUnit = lang === 'tr' ? 'dk' : panel.min;
  const homeText = useMemo(() => prayerHomeText(lang), [lang]);
  const dateLocale = LOCALE_BY_LANG[lang] || 'tr-TR';

  const prayerLabels: Record<PrayerKey, string> = {
    fajr: ui.prayerFajr,
    sunrise: ui.prayerSunrise,
    dhuhr: ui.prayerDhuhr,
    asr: ui.prayerAsr,
    maghrib: ui.prayerMaghrib,
    isha: ui.prayerIsha,
  };

  // Kayıtlı şehir / otomatik saat dilimi tespiti
  const [city, setCity] = useState<CityLocation>(() => {
    try {
      const saved = localStorage.getItem('nur_ezan_city');
      if (saved) {
        const stored: CityLocation = JSON.parse(saved);
        if (stored.id.startsWith('osm-') || stored.id.startsWith('gps-')) {
          return { ...stored, timeZone: timezoneForCoordinates(stored.lat, stored.lng) };
        }
        return stored;
      }
    } catch {}
    return detectInitialCityFromTimezone();
  });

  const [method, setMethod] = useState<CalcMethodId>(() => {
    try {
      const saved = localStorage.getItem('nur_ezan_method') as CalcMethodId | null;
      if (saved) return saved;
    } catch {}
    return detectInitialCityFromTimezone().recommendedMethod;
  });

  const [madhhab, setMadhhab] = useState<MadhhabId>(() => {
    try {
      const saved = localStorage.getItem('nur_ezan_madhhab') as MadhhabId | null;
      if (saved === 'Hanafi' || saved === 'Shafi') return saved;
    } catch {}
    // Diyanet resmî takvimi ile tam uyum için Asr-ı Evvel varsayılan
    return 'Shafi';
  });

  const [highLat, setHighLat] = useState<HighLatRuleId>(() => {
    try {
      const saved = localStorage.getItem('nur_ezan_highlat') as HighLatRuleId | null;
      if (saved) return saved;
    } catch {}
    return 'Auto';
  });

  const [manualOffsets, setManualOffsets] = useState<PrayerOffsets>(() => {
    try {
      const saved = localStorage.getItem('nur_ezan_offsets');
      if (saved) return { ...DEFAULT_OFFSETS, ...JSON.parse(saved) };
    } catch {}
    return DEFAULT_OFFSETS;
  });

  const [preAlertMin, setPreAlertMin] = useState<number>(() => {
    try {
      const saved = localStorage.getItem('nur_ezan_pre_alert_min');
      if (saved !== null) return Number(saved) || 0;
    } catch {}
    return 15;
  });

  const [perPrayerTracks, setPerPrayerTracks] = useState<PerPrayerTracks>(() => {
    try {
      const saved = localStorage.getItem('nur_ezan_per_prayer_tracks');
      if (saved) return availablePrayerTracks(JSON.parse(saved));
    } catch {}
    return {};
  });

  const [ramadanMode, setRamadanMode] = useState<boolean>(() => {
    try {
      const saved = localStorage.getItem('nur_ezan_ramadan_mode');
      if (saved !== null) return saved === 'true';
    } catch {}
    // Hicrî ay Ramazan ise otomatik aç
    return hijriParts(new Date(), city.timeZone)?.month === 9;
  });

  const [selectedAdhanId, setSelectedAdhanId] = useState<string>(() => {
    try {
      return activeAdhanId(localStorage.getItem('nur_ezan_track'));
    } catch {
      return 'tr-muhsin-kara';
    }
  });

  const [alerts, setAlerts] = useState<Record<PrayerKey, boolean>>(() => {
    try {
      const saved = localStorage.getItem('nur_ezan_alerts');
      if (saved) return { fajr: true, sunrise: false, dhuhr: true, asr: true, maghrib: true, isha: true, ...JSON.parse(saved) };
    } catch {}
    return { fajr: true, sunrise: false, dhuhr: true, asr: true, maghrib: true, isha: true };
  });

  const [soundMode, setSoundMode] = useState<EzanSoundMode>(() => loadEzanSharedSettings().soundMode);
  const [workAlarmTone, setWorkAlarmTone] = useState<WorkAlarmToneId>(() => loadEzanSharedSettings().workAlarmTone);
  const [kerahetAlarmTone, setKerahetAlarmTone] = useState<WorkAlarmToneId>(() => loadEzanSharedSettings().kerahetAlarmTone);
  const [kerahetAlert, setKerahetAlert] = useState<boolean>(() => loadEzanSharedSettings().kerahetAlert);
  const [bgNotificationsEnabled, setBgNotificationsEnabled] = useState<boolean>(
    () => loadEzanSharedSettings().bgNotificationsEnabled
  );
  const [autoFollowLocation, setAutoFollowLocation] = useState<boolean>(
    () => loadEzanSharedSettings().autoFollowLocation
  );
  const [prayerQuietModeMin, setPrayerQuietModeMin] = useState<number>(
    () => loadEzanSharedSettings().prayerQuietModeMin
  );
  const [quietUntilTs, setQuietUntilTs] = useState<number>(0);
  const [now, setNow] = useState<Date>(() => new Date());
  const [subView, setSubView] = useState<'today' | 'ayarlar' | 'ezanlar' | 'imsakiye' | 'kible' | 'camiler' | 'dua'>('today');
  type EzanHomeLayout = 'siradaki' | 'gokyuzu' | 'kadran';
  type WallpaperPreset = 'medina-court' | 'kaaba-tawaf' | 'kaaba-night' | 'sunrise' | 'ayasofya-interior' | 'mosque-night' | 'kaaba' | 'golden-dawn' | 'theme-sky' | 'verse' | 'custom';
  const [homeLayout, setHomeLayout] = useState<EzanHomeLayout>(() => {
    try {
      const saved = localStorage.getItem('nur_ezan_home_layout') as EzanHomeLayout | null;
      if (saved && ['siradaki', 'gokyuzu', 'kadran'].includes(saved)) return saved;
    } catch {}
    return 'gokyuzu';
  });
  const [wallpaperPreset, setWallpaperPreset] = useState<WallpaperPreset>(() => {
    try {
      const saved = localStorage.getItem('nur_ezan_wallpaper_preset') as WallpaperPreset | 'medina-dome' | null;
      if (saved === 'medina-dome') return 'medina-court';
      if (saved && ['medina-court', 'kaaba-tawaf', 'kaaba-night', 'sunrise', 'ayasofya-interior', 'mosque-night', 'kaaba', 'golden-dawn', 'theme-sky', 'verse', 'custom'].includes(saved)) return saved;
    } catch {}
    return 'sunrise';
  });
  const [customHomeVerse, setCustomHomeVerse] = useState<HomeVerseEntry>(() => {
    try {
      const raw = localStorage.getItem('nur_ezan_custom_verse');
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && (parsed.arabic || parsed.translation)) {
          return {
            arabic: String(parsed.arabic || ''),
            translation: String(parsed.translation || ''),
            source: String(parsed.source || ''),
          };
        }
      }
    } catch {}
    const def = HOME_VERSE_PRESETS[0];
    return {
      arabic: def.arabic,
      translation: lang === 'tr' ? def.translationTr : def.translationEn,
      source: lang === 'tr' ? def.sourceTr : def.sourceEn,
    };
  });
  const [verseEditorOpen, setVerseEditorOpen] = useState(false);
  const [widgetStudioOpen, setWidgetStudioOpen] = useState(false);

  const openVerseEditor = () => {
    setVerseEditorOpen(true);
  };

  const handleSaveHomeVerse = (entry: HomeVerseEntry) => {
    const cleaned: HomeVerseEntry = {
      arabic: entry.arabic.trim(),
      translation: entry.translation.trim(),
      source: entry.source.trim(),
    };
    if (!cleaned.arabic && !cleaned.translation) return;
    setCustomHomeVerse(cleaned);
    setWallpaperPreset('verse');
    try {
      localStorage.setItem('nur_ezan_custom_verse', JSON.stringify(cleaned));
    } catch {}
    notifyPrayerConfigChanged();
    setVerseEditorOpen(false);
  };
  const [customWallpaper, setCustomWallpaper] = useState<string>(() => {
    try {
      return localStorage.getItem('nur_ezan_custom_wallpaper') || '';
    } catch {
      return '';
    }
  });
  const wallpaperInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    try {
      localStorage.setItem('nur_ezan_home_layout', homeLayout);
    } catch {}
  }, [homeLayout]);

  useEffect(() => {
    try {
      localStorage.setItem('nur_ezan_wallpaper_preset', wallpaperPreset);
    } catch {}
  }, [wallpaperPreset]);

  const handleWallpaperUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        const maxW = 900;
        const scale = Math.min(1, maxW / img.width);
        const canvas = document.createElement('canvas');
        canvas.width = Math.round(img.width * scale);
        canvas.height = Math.round(img.height * scale);
        const ctx = canvas.getContext('2d');
        if (!ctx) return;
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        const dataUrl = canvas.toDataURL('image/jpeg', 0.78);
        setCustomWallpaper(dataUrl);
        setWallpaperPreset('custom');
        try {
          localStorage.setItem('nur_ezan_custom_wallpaper', dataUrl);
        } catch {}
      };
      img.src = String(reader.result || '');
    };
    reader.readAsDataURL(file);
    e.target.value = '';
  };
  const panelRef = useRef<HTMLDivElement>(null);
  const tabRailRef = useRef<HTMLDivElement>(null);
  const isRtl = lang === 'ar' || lang === 'ur';
  useEffect(() => {
    const content = panelRef.current?.closest('.nur-app-content');
    if (content) content.scrollTop = 0;
    const rail = tabRailRef.current;
    const active = rail?.querySelector<HTMLButtonElement>('[aria-current="page"]');
    if (rail && active) {
      const r = rail.getBoundingClientRect();
      const b = active.getBoundingClientRect();
      if (b.left < r.left) rail.scrollLeft -= r.left - b.left;
      else if (b.right > r.right) rail.scrollLeft += b.right - r.right;
    }
  }, [subView]);
  // Only the prayer home follows the visible viewport (including mobile browser chrome).
  useEffect(() => {
    if (subView !== 'today') return;
    const root = panelRef.current?.closest<HTMLElement>('.app-themed-root');
    if (!root) return;
    const html = document.documentElement;
    const update = () => {
      const vv = window.visualViewport;
      // Do not force a resized layout while the user intentionally pinch-zooms.
      const h = vv && Math.abs(vv.scale - 1) < .01 ? Math.min(window.innerHeight, vv.height) : window.innerHeight;
      root.style.setProperty('--nur-visible-height', Math.floor(h) + 'px');
      root.dataset.homeHeight = h < 500 ? 'short' : h < 650 ? 'compact' : 'normal';
    };
    update();
    html.classList.add('nur-home-locked');
    window.addEventListener('resize', update);
    window.addEventListener('orientationchange', update);
    window.visualViewport?.addEventListener('resize', update);
    return () => {
      html.classList.remove('nur-home-locked');
      root.style.removeProperty('--nur-visible-height');
      delete root.dataset.homeHeight;
      window.removeEventListener('resize', update);
      window.removeEventListener('orientationchange', update);
      window.visualViewport?.removeEventListener('resize', update);
    };
  }, [subView]);
  const slideTabs = () => {
    const rail = tabRailRef.current;
    if (!rail) return;
    const dir = isRtl ? -1 : 1;
    const max = rail.scrollWidth - rail.clientWidth;
    if (Math.abs(rail.scrollLeft) >= max - 4) rail.scrollTo({left: 0, behavior: 'smooth'});
    else rail.scrollBy({left: dir * Math.max(120, rail.clientWidth * .72), behavior: 'smooth'});
  };

  // Yakındaki Camiler durumu
  const [mosques, setMosques] = useState<NearbyMosque[]>([]);
  const [mosquesLoading, setMosquesLoading] = useState<boolean>(false);
  const [mosquesError, setMosquesError] = useState<string>('');
  const [mosqueRadiusKm, setMosqueRadiusKm] = useState<number>(8);
  const [mosqueRadiusNote, setMosqueRadiusNote] = useState<string>('');
  const gpsText: Record<string,string> = {en:'Allow location access and try again.',ar:'اسمح بالوصول إلى الموقع ثم أعد المحاولة.',de:'Standortzugriff erlauben und erneut versuchen.',fr:'Autorisez la localisation et réessayez.',es:'Permite el acceso a la ubicación e inténtalo de nuevo.',id:'Izinkan akses lokasi dan coba lagi.',ms:'Benarkan akses lokasi dan cuba lagi.',ru:'Разрешите доступ к геолокации и повторите попытку.',ur:'مقام تک رسائی کی اجازت دیں اور دوبارہ کوشش کریں۔',ku:'Destûra cihê xwe bide û dîsa biceribîne.'};
  const mosqueRequest = useRef(0);
  const [mosqueOrigin, setMosqueOrigin] = useState<{lat:number; lng:number} | null>(null);
  const lastPreAlertKeyRef = useRef<string>('');
  const lastKerahetAlertKeyRef = useRef<string>('');

  // Üst Ayarlar penceresinden yapılan değişiklikleri anında senkronize et
  useEffect(() => {
    const onExternalSettings = () => {
      const cfg = loadEzanSharedSettings(detectInitialCityFromTimezone().recommendedMethod);
      setMethod(cfg.method);
      setMadhhab(cfg.madhhab);
      setHighLat(cfg.highLat);
      setPreAlertMin(cfg.preAlertMin);
      setSoundMode(cfg.soundMode);
      setWorkAlarmTone(cfg.workAlarmTone);
      setKerahetAlarmTone(cfg.kerahetAlarmTone);
      setKerahetAlert(cfg.kerahetAlert);
      setBgNotificationsEnabled(cfg.bgNotificationsEnabled);
      setAutoFollowLocation(cfg.autoFollowLocation);
      setPrayerQuietModeMin(cfg.prayerQuietModeMin);
    };
    window.addEventListener(EZAN_SETTINGS_EVENT, onExternalSettings);
    return () => window.removeEventListener(EZAN_SETTINGS_EVENT, onExternalSettings);
  }, []);

  // Şehir arama ve GPS
  const [citySearch, setCitySearch] = useState<string>('');
  const [showCityPicker, setShowCityPicker] = useState<boolean>(false);
  const [gpsStatus, setGpsStatus] = useState<string>('');
  const [onlineCityResults, setOnlineCityResults] = useState<CityLocation[]>([]);
  const [searchingOnline, setSearchingOnline] = useState<boolean>(false);
  useEffect(() => { setGpsStatus(''); setOnlineCityResults([]); }, [lang]);

  // Ezan ses oynatıcısı
  const [playingTrackId, setPlayingTrackId] = useState<string | null>(null);
  const adhanAudioRef = useRef<HTMLAudioElement | null>(null);
  const lastTriggeredKeyRef = useRef<string>('');

  // Ezan duası ses durumu
  const [duaAudioMode, setDuaAudioMode] = useState<'ar' | 'tr' | null>(null);

  // Üst çubuktaki Ana Sayfa ikonuna basılınca tüm alt ekranları ve pencereleri kapatıp ana sayfaya dön
  useEffect(() => {
    if (!homeResetNonce) return;
    setSubView('today');
    setVerseEditorOpen(false);
    setWidgetStudioOpen(false);
    setShowCityPicker(false);
    setDuaAudioMode(null);
    if (adhanAudioRef.current) {
      adhanAudioRef.current.pause();
      adhanAudioRef.current.currentTime = 0;
    }
    setPlayingTrackId(null);
  }, [homeResetNonce]);

  useEffect(() => {
    localStorage.setItem('nur_ezan_city', JSON.stringify(city));
  }, [city]);
  useEffect(() => {
    saveEzanSharedSettings({ method });
  }, [method]);
  useEffect(() => {
    saveEzanSharedSettings({ madhhab });
  }, [madhhab]);
  useEffect(() => {
    saveEzanSharedSettings({ highLat });
  }, [highLat]);
  useEffect(() => {
    localStorage.setItem('nur_ezan_track', selectedAdhanId);
  }, [selectedAdhanId]);
  useEffect(() => {
    localStorage.setItem('nur_ezan_alerts', JSON.stringify(alerts));
  }, [alerts]);
  useEffect(() => {
    saveEzanSharedSettings({ soundMode });
  }, [soundMode]);
  useEffect(() => {
    saveEzanSharedSettings({ workAlarmTone });
  }, [workAlarmTone]);
  useEffect(() => {
    saveEzanSharedSettings({ kerahetAlarmTone });
  }, [kerahetAlarmTone]);
  useEffect(() => {
    saveEzanSharedSettings({ kerahetAlert });
  }, [kerahetAlert]);
  useEffect(() => {
    saveEzanSharedSettings({ bgNotificationsEnabled });
  }, [bgNotificationsEnabled]);
  useEffect(() => {
    saveEzanSharedSettings({ autoFollowLocation });
  }, [autoFollowLocation]);
  useEffect(() => {
    saveEzanSharedSettings({ prayerQuietModeMin });
  }, [prayerQuietModeMin]);

  // Seyahatte Otomatik Konum Güncelleme ("Follow Me" — >15 km hareket algılanırsa şehri otomatik günceller)
  // iOS WKWebView her açılışta web konum izni sormasın diye: sadece izin zaten verildiyse ve son kontrolden >= 6 saat geçtiyse çalışır.
  useEffect(() => {
    if (!autoFollowLocation || typeof navigator === 'undefined' || !navigator.geolocation) return;
    const isCapacitorIos =
      typeof window !== 'undefined' &&
      (window.location.protocol === 'capacitor:' || /iPhone|iPad|iPod/i.test(navigator.userAgent));
    if (isCapacitorIos) return;
    try {
      const lastCheck = Number(localStorage.getItem('nur_ezan_gps_last_checked') || '0');
      if (Date.now() - lastCheck < 6 * 60 * 60 * 1000) return;
    } catch {}
    let cancelled = false;
    const runCheck = () => {
      try {
        localStorage.setItem('nur_ezan_gps_last_checked', String(Date.now()));
      } catch {}
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          if (cancelled) return;
          const distKm = haversineDistanceKm(city.lat, city.lng, pos.coords.latitude, pos.coords.longitude);
          if (distKm > 15) {
            handleDetectGps();
          }
        },
        () => {},
        { enableHighAccuracy: false, timeout: 8000, maximumAge: 10 * 60 * 1000 }
      );
    };
    if (navigator.permissions?.query) {
      navigator.permissions
        .query({ name: 'geolocation' as PermissionName })
        .then((res) => {
          if (!cancelled && res.state === 'granted') runCheck();
        })
        .catch(() => {});
    }
    return () => {
      cancelled = true;
    };
  }, [autoFollowLocation]);
  useEffect(() => {
    localStorage.setItem('nur_ezan_offsets', JSON.stringify(manualOffsets));
  }, [manualOffsets]);
  useEffect(() => {
    saveEzanSharedSettings({ preAlertMin });
  }, [preAlertMin]);
  useEffect(() => {
    localStorage.setItem('nur_ezan_per_prayer_tracks', JSON.stringify(perPrayerTracks));
  }, [perPrayerTracks]);
  useEffect(() => {
    localStorage.setItem('nur_ezan_ramadan_mode', String(ramadanMode));
  }, [ramadanMode]);

  // Canlı saniye sayacı
  useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  // Temizlik
  useEffect(() => {
    return () => {
      if (adhanAudioRef.current) {
        adhanAudioRef.current.pause();
        adhanAudioRef.current = null;
      }
    };
  }, []);

  const coords = useMemo(() => new Coordinates(city.lat, city.lng), [city.lat, city.lng]);
  const params = useMemo(
    () => buildAdhanParams(method, madhhab, highLat, coords, manualOffsets),
    [method, madhhab, highLat, coords, manualOffsets]
  );

  // Bugün ve yarının namaz vakitleri
  const cityDay = prayerCalendarDate(now, city.timeZone);
  const dayKey = `${cityDay.getFullYear()}-${cityDay.getMonth()}-${cityDay.getDate()}`;
  const hijriDate = useMemo(() => getHijriDateString(now, dateLocale, city.timeZone), [dayKey, dateLocale, city.timeZone]);
  const isRamadanMonth = useMemo(() => hijriParts(now, city.timeZone)?.month === 9, [dayKey, city.timeZone]);
  const { todayTimes, tomorrowTimes, sunnahTimes, qiblaDeg, kaabaKm } = useMemo(() => {
    const today = prayerCalendarDate(now, city.timeZone);
    const tomorrow = prayerCalendarDate(now, city.timeZone, 1);
    const tTimes = new PrayerTimes(coords, today, params);
    const tmTimes = new PrayerTimes(coords, tomorrow, params);
    const sTimes = new SunnahTimes(tTimes);
    return {
      todayTimes: tTimes,
      tomorrowTimes: tmTimes,
      sunnahTimes: sTimes,
      qiblaDeg: Qibla(coords),
      kaabaKm: distanceToKaabaKm(city.lat, city.lng),
    };
  }, [coords, params, dayKey, city.lat, city.lng, city.timeZone]);

  // Sıradaki vakit ve geri sayım
  const nextInfo = useMemo(() => {
    const ordered: { key: PrayerKey; label: string; time: Date }[] = [
      { key: 'fajr', label: prayerLabels.fajr, time: todayTimes.fajr },
      { key: 'sunrise', label: prayerLabels.sunrise, time: todayTimes.sunrise },
      { key: 'dhuhr', label: prayerLabels.dhuhr, time: todayTimes.dhuhr },
      { key: 'asr', label: prayerLabels.asr, time: todayTimes.asr },
      { key: 'maghrib', label: prayerLabels.maghrib, time: todayTimes.maghrib },
      { key: 'isha', label: prayerLabels.isha, time: todayTimes.isha },
    ];
    for (const item of ordered) {
      if (item.time.getTime() > now.getTime()) {
        return {
          ...item,
          remainingMs: item.time.getTime() - now.getTime(),
        };
      }
    }
    return {
      key: 'fajr' as PrayerKey,
      label: prayerLabels.fajr,
      time: tomorrowTimes.fajr,
      remainingMs: tomorrowTimes.fajr.getTime() - now.getTime(),
    };
  }, [todayTimes, tomorrowTimes, now, lang]);

  // Şu anki aktif vakit
  const currentPrayerKey: PrayerKey = useMemo(() => {
    const t = now.getTime();
    if (t >= todayTimes.isha.getTime()) return 'isha';
    if (t >= todayTimes.maghrib.getTime()) return 'maghrib';
    if (t >= todayTimes.asr.getTime()) return 'asr';
    if (t >= todayTimes.dhuhr.getTime()) return 'dhuhr';
    if (t >= todayTimes.sunrise.getTime()) return 'sunrise';
    return t >= todayTimes.fajr.getTime() ? 'fajr' : 'isha';
  }, [todayTimes, now]);

  // Canlı Kerahet Vakti tespiti (Güneş +45dk, Öğle -45dk, Akşam -45dk)
  const kerahetInfo = useMemo(() => {
    const t = now.getTime();
    const minMs = 60 * 1000;
    const sunriseEnd = todayTimes.sunrise.getTime() + 45 * minMs;
    if (t >= todayTimes.sunrise.getTime() && t < sunriseEnd) {
      return {
        active: true,
        label: (lang === 'tr' ? 'Güneş Doğuşu (İşrak) Kerahet Vakti' : panel.rise),
        remainingMin: Math.ceil((sunriseEnd - t) / minMs),
      };
    }
    const istivaStart = todayTimes.dhuhr.getTime() - 45 * minMs;
    if (t >= istivaStart && t < todayTimes.dhuhr.getTime()) {
      return {
        active: true,
        label: (lang === 'tr' ? 'Öğle Öncesi (İstivâ / Zevâl) Kerahet Vakti' : panel.noon),
        remainingMin: Math.ceil((todayTimes.dhuhr.getTime() - t) / minMs),
      };
    }
    const sunsetStart = todayTimes.maghrib.getTime() - 45 * minMs;
    if (t >= sunsetStart && t < todayTimes.maghrib.getTime()) {
      return {
        active: true,
        label: (lang === 'tr' ? 'Güneş Batışı Kerahet Vakti (Sadece günün ikindi farzı kılınabilir)' : panel.sunset),
        remainingMin: Math.ceil((todayTimes.maghrib.getTime() - t) / minMs),
      };
    }
    return { active: false, label: (lang === 'tr' ? 'Kerahet Vakti Dışında' : ui.kerahetSafe), remainingMin: 0 };
  }, [now, todayTimes, lang]);

  // Ramazan / Oruç Modu: İftara ve Sahura kalan süre + günlük oruç süresi
  const ramadanInfo = useMemo(() => {
    const t = now.getTime();
    const fajrMs = todayTimes.fajr.getTime();
    const maghribMs = todayTimes.maghrib.getTime();
    const fastDurationMs = Math.max(0, maghribMs - fajrMs);
    const fastH = Math.floor(fastDurationMs / 3600000);
    const fastM = Math.floor((fastDurationMs % 3600000) / 60000);

    if (t >= fajrMs && t < maghribMs) {
      return {
        phase: 'iftar' as const,
        title: (lang === 'tr' ? 'İftara (Akşam Ezanına) Kalan Süre' : ui.iftarCountdown),
        targetTime: formatTimeInZone(todayTimes.maghrib, city.timeZone),
        remainingMs: maghribMs - t,
        fastDurationLabel: [fastH,lang==='tr'?'saat':panel.hr,fastM,minuteUnit].join(' '),
      };
    }
    const nextFajr = t < fajrMs ? todayTimes.fajr : tomorrowTimes.fajr;
    return {
      phase: 'sahur' as const,
      title: (lang === 'tr' ? 'Sahura (İmsak Vaktine) Kalan Süre' : ui.sahurCountdown),
      targetTime: formatTimeInZone(nextFajr, city.timeZone),
      remainingMs: nextFajr.getTime() - t,
      fastDurationLabel: [fastH,lang==='tr'?'saat':panel.hr,fastM,minuteUnit].join(' '),
    };
  }, [now, todayTimes, tomorrowTimes, city.timeZone, lang]);

  // Yakındaki Camileri çoklu kaynakla getir (/api/mosques/nearby + mobil doğrudan Nominatim & Photon yedeği)
  const fetchNearbyMosquesClientFallback = async (radiusKm: number, origin: {lat:number; lng:number}): Promise<NearbyMosque[]> => {
    const latDeg = radiusKm / 111;
    const lngDeg = radiusKm / Math.max(20, 111 * Math.cos((origin.lat * Math.PI) / 180));
    const minLon = origin.lng - lngDeg;
    const maxLon = origin.lng + lngDeg;
    const minLat = origin.lat - latDeg;
    const maxLat = origin.lat + latDeg;
    const nonMuslimRe =
      /\b(church|cathedral|chapel|parish|baptist|catholic|orthodox|synagogue|temple|gurdwara|sikh|hindu|buddhist|kilise|havra|sinagog|kirche|église|iglesia)\b/i;
    const mosqueRe =
      /\b(mosque|masjid|mesjid|cami|camii|camisi|mescid|mescidi|moschee|mosquée|mezquita|islamic center|islamic centre|islamic society|islamic cultural|diyanet|muslim association|muslim society|musalla|musallah|jamia|jami|icna|isna)\b/i;

    const collected: NearbyMosque[] = [];
    await Promise.all([
      ...['mosque', 'masjid', 'cami', 'islamic center'].map(async (term) => {
        try {
          const r = await fetch(
            `https://nominatim.openstreetmap.org/search?format=jsonv2&addressdetails=1&extratags=1&q=${encodeURIComponent(
              term
            )}&viewbox=${minLon},${maxLat},${maxLon},${minLat}&bounded=1&limit=20`
          );
          if (!r.ok) return;
          const arr = await r.json();
          for (const x of arr || []) {
            const xLat = Number(x.lat);
            const xLng = Number(x.lon);
            const name = String(x.name || x.display_name?.split(',')[0] || '').trim();
            if (!name || !Number.isFinite(xLat) || !Number.isFinite(xLng)) continue;
            const hay = `${name} ${x.display_name || ''}`;
            if (nonMuslimRe.test(hay)) continue;
            const rel = String(x.extratags?.religion || '').toLowerCase();
            if (!(rel === 'muslim' || x.type === 'mosque' || mosqueRe.test(name))) continue;
            const dist = haversineKm(origin.lat, origin.lng, xLat, xLng);
            if (dist > radiusKm) continue;
            collected.push({
              id: `nom-${x.place_id || xLat}`,
              name,
              address:
                String(x.display_name || '').split(',').slice(1, 4).join(',').trim() ||
                '',
              lat: xLat,
              lng: xLng,
              distanceKm: dist,
            });
          }
        } catch {}
      }),
      ...['mosque', 'masjid', 'cami'].map(async (term) => {
        try {
          const r = await fetch(
            `https://photon.komoot.io/api/?q=${encodeURIComponent(term)}&lat=${origin.lat}&lon=${origin.lng}&osm_tag=amenity:place_of_worship&bbox=${minLon},${minLat},${maxLon},${maxLat}&limit=20`
          );
          if (!r.ok) return;
          const json = await r.json();
          for (const f of json?.features || []) {
            const coords = f?.geometry?.coordinates;
            const p = f?.properties || {};
            const name = String(p.name || '').trim();
            if (!name || !Array.isArray(coords)) continue;
            const xLng = Number(coords[0]);
            const xLat = Number(coords[1]);
            if (nonMuslimRe.test(`${name} ${p.street || ''}`) || !mosqueRe.test(name)) continue;
            const dist = haversineKm(origin.lat, origin.lng, xLat, xLng);
            if (dist > radiusKm) continue;
            collected.push({
              id: `pho-${p.osm_id || xLat}`,
              name,
              address:
                [p.street, p.city || p.country].filter(Boolean).join(', ') ||
                '',
              lat: xLat,
              lng: xLng,
              distanceKm: dist,
            });
          }
        } catch {}
      }),
    ]);

    collected.sort((a, b) => a.distanceKm - b.distanceKm);
    const uniq: NearbyMosque[] = [];
    for (const item of collected) {
      const k = item.name.toLocaleLowerCase('tr-TR').replace(/[^a-z0-9çğıöşü]/g, '');
      if (
        !uniq.find(
          (u) =>
            u.name.toLocaleLowerCase('tr-TR').replace(/[^a-z0-9çğıöşü]/g, '') === k ||
            haversineKm(u.lat, u.lng, item.lat, item.lng) < 0.08
        )
      ) {
        uniq.push(item);
      }
    }
    return uniq.slice(0, 24);
  };

  const fetchNearbyMosques = async (radiusKm: number = mosqueRadiusKm) => {
    const request = ++mosqueRequest.current;
    setMosquesLoading(true);
    setMosques([]);
    setMosqueOrigin(null);
    setMosquesError('');
    setMosqueRadiusNote('');
    try {
      let position: GeolocationPosition;
      try {
        position = await new Promise<GeolocationPosition>((resolve, reject) => navigator.geolocation.getCurrentPosition(resolve, reject, {enableHighAccuracy:true, maximumAge:0, timeout:20000}));
      } catch {
        if (request === mosqueRequest.current) setMosquesError(lang === 'tr' ? 'Konum alınamadı. Konum iznini açıp yeniden deneyin.' : gpsText[lang]);
        return;
      }
      if (request !== mosqueRequest.current) return;
      const origin = {lat:position.coords.latitude, lng:position.coords.longitude};
      setMosqueOrigin(origin);
      let rows: NearbyMosque[] = [];
      let usedRadius = radiusKm;

      // 1) Önce yerel/web çoklu kaynaklı API'yi dene (Nominatim + Photon + Önbellek)
      try {
        const apiRes = await fetch(
          `/api/mosques/nearby?lat=${encodeURIComponent(origin.lat)}&lng=${encodeURIComponent(
            origin.lng
          )}&radius=${encodeURIComponent(radiusKm)}`
        );
        if (apiRes.ok) {
          const data = await apiRes.json();
          if (Array.isArray(data?.mosques)) {
            rows = data.mosques;
            usedRadius = Number(data.usedRadiusKm || radiusKm);
          }
        }
      } catch {
        // Mobil (Capacitor) veya statik pakette yerel API yoksa doğrudan istemci yedeğine düş
      }

      // 2) Yerel API yoksa veya boş döndüyse doğrudan istemci Nominatim + Photon yedeğini çalıştır
      if (rows.length === 0) {
        rows = await fetchNearbyMosquesClientFallback(radiusKm, origin);
        if (rows.length === 0 && radiusKm < 25) {
          usedRadius = 25;
          rows = await fetchNearbyMosquesClientFallback(25, origin);
        }
      }

      if (request !== mosqueRequest.current) return;
      rows = rows.filter(m => Number.isFinite(m.lat) && Number.isFinite(m.lng))
        .map(m => ({...m, distanceKm:haversineKm(origin.lat, origin.lng, m.lat, m.lng)}))
        .filter(m => m.distanceKm <= usedRadius).sort((a,b) => a.distanceKm-b.distanceKm);
      setMosques(rows);
      if (rows.length > 0 && usedRadius > radiusKm) {
        setMosqueRadiusNote(
          lang==='tr' ? `${radiusKm} km içinde kayıt bulunmadığı için arama otomatik olarak ${usedRadius} km çapına genişletildi.` : panel.wider + ' · ' + radiusKm + ' → ' + usedRadius + ' km'
        );
      }
      if (rows.length === 0) {
        setMosquesError(
          lang==='tr' ? `${usedRadius} km çapında kayıtlı cami bulunamadı; sağ üstteki Google Haritalar düğmesiyle anında görebilirsiniz.` : panel.noMosque + ' · ' + usedRadius + ' km'
        );
      }
    } catch {
      if (request === mosqueRequest.current) setMosquesError((lang === 'tr' ? 'Cami listesi şu an alınamadı. Aşağıdaki Haritada Camileri Göster düğmesiyle doğrudan açabilirsiniz.' : panel.unavailableList));
    } finally {
      if (request === mosqueRequest.current) setMosquesLoading(false);
    }
  };

  useEffect(() => {
    if (subView === 'camiler') void fetchNearbyMosques(mosqueRadiusKm);
    return () => { mosqueRequest.current++; };
  }, [subView, mosqueRadiusKm, lang]);

  useEffect(() => {
    notifyPrayerConfigChanged();
  }, [city, method, madhhab, highLat, manualOffsets, preAlertMin, selectedAdhanId, perPrayerTracks, alerts, soundMode, kerahetAlert, bgNotificationsEnabled]);

  // Vakit girdiğinde (her vakte ayrı müezzin desteğiyle) ve vakitten önce otomatik ezan & bildirim tetikleyici
  useEffect(() => {
    if (isNativePrayerAlarm() || !bgNotificationsEnabled) return;
    const trackerState = loadIbadetTracker();
    if (trackerState.excusedMode && trackerState.pauseAlertsInExcused) return;
    if (quietUntilTs > now.getTime()) return;
    const checkKeys: PrayerKey[] = ['fajr', 'dhuhr', 'asr', 'maghrib', 'isha'];
    for (const k of checkKeys) {
      if (!alerts[k]) continue;
      const pTime = todayTimes[k].getTime();
      const diff = now.getTime() - pTime;
      const trigId = `${dayKey}-${k}`;

      // 1. Vakit öncesi hatırlatma (5 / 10 / 15 / 30 / 45 dk önce)
      if (preAlertMin > 0) {
        const preTarget = pTime - preAlertMin * 60 * 1000;
        const preDiff = now.getTime() - preTarget;
        const preId = `${dayKey}-pre-${k}-${preAlertMin}`;
        if (preDiff >= 0 && preDiff < 2500 && lastPreAlertKeyRef.current !== preId) {
          lastPreAlertKeyRef.current = preId;
          if (typeof window !== 'undefined' && 'Notification' in window && Notification.permission === 'granted') {
            new Notification([prayerLabels[k], homeText.before.replace('#',String(preAlertMin)), options.cityName(city.name)].join(' · '), {
              body: ui.preAlertLabel,
            });
          }
        }
      }

      // 2. Vakit girişi bildirimi + 3 Mod (Tam Ezan / İş Yeri Nazik Alarmı / Tamamen Sessiz)
      if (diff >= 0 && diff < 2500 && lastTriggeredKeyRef.current !== trigId) {
        lastTriggeredKeyRef.current = trigId;
        const assignedTrackId = perPrayerTracks[k] || selectedAdhanId;
        const track = ADHAN_TRACKS.find((tr) => tr.id === assignedTrackId) || ADHAN_TRACKS[0];
        if (typeof window !== 'undefined' && 'Notification' in window && Notification.permission === 'granted') {
          new Notification(prayerLabels[k]+' — '+options.cityName(city.name), {
            body: soundMode === 'adhan' ? options.track(track).muezzin : soundMode === 'chime' ? homeText.chime : homeText.silent,
          });
        }
        if (soundMode === 'adhan') {
          playAdhanTrack(track.id);
        } else if (soundMode === 'chime') {
          playGentleWorkChime(workAlarmTone);
        } else if (typeof navigator !== 'undefined' && 'vibrate' in navigator) {
          try {
            navigator.vibrate([120, 80, 120]);
          } catch {}
        }
        if (prayerQuietModeMin > 0) {
          setQuietUntilTs(Date.now() + prayerQuietModeMin * 60 * 1000);
        }
      }
    }

    // 3. Kerahet Vakti Girişi Hatırlatıcısı (İsteğe Bağlı)
    if (kerahetAlert && kerahetInfo.active) {
      const kId = `${dayKey}-kerahet-${kerahetInfo.label}`;
      if (lastKerahetAlertKeyRef.current !== kId) {
        lastKerahetAlertKeyRef.current = kId;
        if (typeof window !== 'undefined' && 'Notification' in window && Notification.permission === 'granted') {
          new Notification('⚠️ '+homeText.karahat+' — '+options.cityName(city.name), {
            body: kerahetInfo.label+' ('+kerahetInfo.remainingMin+' '+minuteUnit+')',
          });
        }
        if (soundMode !== 'silent') {
          playGentleWorkChime(kerahetAlarmTone);
        }
      }
    }
  }, [now, alerts, todayTimes, dayKey, city.name, soundMode, workAlarmTone, kerahetAlarmTone, kerahetAlert, bgNotificationsEnabled, kerahetInfo, selectedAdhanId, perPrayerTracks, preAlertMin]);

  const stopAdhanTrack = () => {
    if (adhanAudioRef.current) {
      adhanAudioRef.current.pause();
      adhanAudioRef.current.currentTime = 0;
      adhanAudioRef.current = null;
    }
    setPlayingTrackId(null);
  };

  const playAdhanTrack = (trackId: string) => {
    stopAllAudio();
    if (playingTrackId === trackId) {
      stopAdhanTrack();
      return;
    }
    stopAdhanTrack();
    const track = ADHAN_TRACKS.find((t) => t.id === trackId);
    if (!track) return;
    const audio = new Audio(track.url);
    adhanAudioRef.current = audio;
    setPlayingTrackId(trackId);
    audio.onended = () => setPlayingTrackId(null);
    audio.onerror = () => setPlayingTrackId(null);
    audio.play().catch(() => setPlayingTrackId(null));
  };

  // GPS ile otomatik dünya geneli konum bulma
  const handleDetectGps = () => {
    if (!navigator.geolocation) {
      setGpsStatus((lang === 'tr' ? 'Cihazınızda konum servisi desteklenmiyor; listeden şehrinizi seçebilirsiniz.' : panel.unavailable));
      return;
    }
    setGpsStatus((lang === 'tr' ? 'Konumunuz bulunuyor...' : panel.finding));
    navigator.geolocation.getCurrentPosition(
      async (pos) => {
        const { latitude, longitude } = pos.coords;
        const localTz = timezoneForCoordinates(latitude, longitude);
        let detectedName = `${lang==='tr' ? 'Konumum' : panel.me} (${latitude.toFixed(2)}, ${longitude.toFixed(2)})`;
        let detectedCountry = lang==='tr' ? 'Yerel Saat' : panel.localTime;
        let recMethod: CalcMethodId = localTz.startsWith('America/')
          ? 'NorthAmerica'
          : localTz === 'Europe/Istanbul'
          ? 'Turkey'
          : 'MuslimWorldLeague';

        try {
          const res = await fetch(
            `https://nominatim.openstreetmap.org/reverse?format=json&lat=${latitude}&lon=${longitude}&accept-language=${lang}`
          );
          if (res.ok) {
            const data = await res.json();
            const addr = data.address || {};
            detectedName = addr.city || addr.town || addr.province || addr.state || detectedName;
            detectedCountry = addr.country || detectedCountry;
            const cc = (addr.country_code || '').toLowerCase();
            if (cc === 'tr') recMethod = 'Turkey';
            else if (cc === 'ca' || cc === 'us') recMethod = 'NorthAmerica';
            else if (cc === 'sa') recMethod = 'UmmAlQura';
            else if (cc === 'eg') recMethod = 'Egyptian';
            else if (cc === 'gb') recMethod = 'MoonsightingCommittee';
            else if (cc === 'de' || cc === 'nl' || cc === 'at' || cc === 'be') recMethod = 'Turkey';
          }
        } catch {
          // çevrimdışıysa koordinatla devam et
        }

        const newCity: CityLocation = {
          id: `gps-${Date.now()}`,
          name: detectedName,
          country: detectedCountry,
          lat: latitude,
          lng: longitude,
          timeZone: localTz,
          recommendedMethod: recMethod,
          recommendedMadhhab: madhhab,
        };
        setCity(newCity);
        setMethod(recMethod);
        setGpsStatus(`${lang==='tr' ? 'Konum ayarlandı' : panel.activeCity} · ${detectedName}, ${detectedCountry} (${localTz})`);
        setShowCityPicker(false);
      },
      () => {
        setGpsStatus((lang === 'tr' ? 'Konum izni alınamadı. Aşağıdan şehrinizi yazarak hemen seçebilirsiniz.' : panel.noGps));
      },
      { timeout: 10000 }
    );
  };

  // Dünya çapında şehir arama (çevrimdışı katalog + isteğe bağlı çevrimiçi global arama)
  const filteredOfflineCities = useMemo(() => {
    const q = normalizeTurkish(citySearch.trim());
    if (!q) return WORLD_CITIES;
    return WORLD_CITIES.filter((c) =>
      normalizeTurkish([c.name, c.country, options.cityLabel(c)].join(' ')).includes(q)
    );
  }, [citySearch, options]);

  const handleGlobalOnlineSearch = async () => {
    if (!citySearch.trim()) return;
    setSearchingOnline(true);
    try {
      const res = await fetch(
        `https://nominatim.openstreetmap.org/search?format=json&limit=5&addressdetails=1&accept-language=${lang}&q=${encodeURIComponent(
          citySearch.trim()
        )}`
      );
      if (res.ok) {
        const rows = await res.json();
        const mapped: CityLocation[] = rows.map((r: any, idx: number) => {
          const cc = (r.address?.country_code || '').toLowerCase();
          const recMethod: CalcMethodId =
            cc === 'tr'
              ? 'Turkey'
              : cc === 'ca' || cc === 'us'
              ? 'NorthAmerica'
              : cc === 'sa'
              ? 'UmmAlQura'
              : cc === 'eg'
              ? 'Egyptian'
              : 'MuslimWorldLeague';
          return {
            id: `osm-${idx}-${r.place_id}`,
            name: r.name || r.display_name.split(',')[0],
            country: r.address?.country || '',
            lat: parseFloat(r.lat),
            lng: parseFloat(r.lon),
            timeZone: timezoneForCoordinates(parseFloat(r.lat), parseFloat(r.lon)),
            recommendedMethod: recMethod,
            recommendedMadhhab: cc === 'sa' || cc === 'eg' ? 'Shafi' : 'Hanafi',
          };
        });
        setOnlineCityResults(mapped);
      }
    } catch {
      setOnlineCityResults([]);
    } finally {
      setSearchingOnline(false);
    }
  };

  // 30 günlük imsakiye
  const monthlySchedule = useMemo(() => {
    const list: { dateLabel: string; fajr: string; sunrise: string; dhuhr: string; asr: string; maghrib: string; isha: string }[] = [];
    for (let i = 0; i < 30; i++) {
      const d = prayerCalendarDate(now, city.timeZone, i);
      const pt = new PrayerTimes(coords, d, params);
      list.push({
        dateLabel: d.toLocaleDateString(dateLocale, { day: '2-digit', month: 'short', weekday: 'short' }),
        fajr: formatTimeInZone(pt.fajr, city.timeZone),
        sunrise: formatTimeInZone(pt.sunrise, city.timeZone),
        dhuhr: formatTimeInZone(pt.dhuhr, city.timeZone),
        asr: formatTimeInZone(pt.asr, city.timeZone),
        maghrib: formatTimeInZone(pt.maghrib, city.timeZone),
        isha: formatTimeInZone(pt.isha, city.timeZone),
      });
    }
    return list;
  }, [coords, params, dayKey, city.timeZone, dateLocale]);

  const handleShareTodaysTimes = () => {
    const share = getShareLabels(lang);
    const dateStr = now.toLocaleDateString(dateLocale, {
      timeZone: city.timeZone,
      day: 'numeric',
      month: 'long',
      year: 'numeric',
      weekday: 'long',
    });
    const methodLabel = lang === 'tr' ? CALC_METHODS.find(m => m.id === method)?.name || method : options.methods[method];
    const madhhabLabel = madhhab === 'Hanafi' ? share.hanafi : share.shafii;
    const text = [
      `🕌 *${share.timesHeading} — ${options.cityName(city.name)} (${options.country(city.country)})*`,
      `📅 ${dateStr}`,
      `⚙️ ${methodLabel} • ${madhhabLabel}`,
      '',
      `🌙 ${share.fajr}: ${formatTimeInZone(todayTimes.fajr, city.timeZone)}`,
      `🌅 ${share.sunrise}: ${formatTimeInZone(todayTimes.sunrise, city.timeZone)}`,
      `☀️ ${share.dhuhr}: ${formatTimeInZone(todayTimes.dhuhr, city.timeZone)}`,
      `🌤️ ${share.asr}: ${formatTimeInZone(todayTimes.asr, city.timeZone)}`,
      `🌇 ${share.maghrib}: ${formatTimeInZone(todayTimes.maghrib, city.timeZone)}`,
      `🌌 ${share.isha}: ${formatTimeInZone(todayTimes.isha, city.timeZone)}`,
      '',
      `🧭 ${share.bearing}: ${Math.round(qiblaDeg)}°`,
      `— ${share.heading}`,
    ].join('\n');
    openWhatsAppText(text);
  };

  const selectedAdhan = ADHAN_TRACKS.find((t) => t.id === selectedAdhanId) || ADHAN_TRACKS[0];

  const hasPrayers = PRAYER_META.some(item => item.hasAdhan && alerts[item.key]);
  const setup = usePrayerSetup(lang, bgNotificationsEnabled, soundMode !== 'silent', hasPrayers);
  const needsSetup = soundMode !== 'silent' && setup;
  const setupAction = () => {
    if (!bgNotificationsEnabled) {
      setBgNotificationsEnabled(true);
      void requestPrayerNotificationPermission();
    } else if (setup?.run) {
      void setup.run();
    } else {
      setSubView('ayarlar');
    }
  };
  const handleRequestNotifications = async () => {
    await requestPrayerNotificationPermission();
  };

  const turkishAdhanPrayer = {
    id: 'rehber-ezan-1',
    title: 'Ezan Duası (Ezan Okunduktan Sonra)',
    arabicText:
      'اَللّٰهُمَّ رَبَّ هٰذِهِ الدَّعْوَةِ التَّامَّةِ وَالصَّلَاةِ الْقَائِمَةِ، آتِ مُحَمَّدًا الْوَسِيلَةَ وَالْفَضِيلَةَ، وَابْعَثْهُ مَقَامًا مَحْمُودًا الَّذِي وَعَدْتَهُ',
    transliteration:
      'Allâhümme Rabbe hâzihi’d-da‘veti’t-tâmmeti ve’s-salâti’l-kâimeh, âti Muhammedeni’l-vesîlete ve’l-fazîlete veb‘ashü makâmen mahmûdenillezî veadteh.',
    translation:
      'Ey bu eksiksiz davetin ve kılınacak namazın Rabbi olan Allah’ım! Hz. Muhammed’e vesileyi ve fazileti ver; O’nu kendisine vadettiğin Makâm-ı Mahmûd’a ulaştır.',
    source: 'Buhârî, Ezân, 8; Ebû Dâvûd, Salât, 37',
  };

  const translatedAdhanPrayer = adhanTranslations['rehber-ezan-1'];
  const ezanDuasi = lang === 'tr' ? turkishAdhanPrayer : {
    ...turkishAdhanPrayer,
    ...(translatedAdhanPrayer[lang as keyof typeof translatedAdhanPrayer] ?? translatedAdhanPrayer.en),
    source: 'Al-Bukhari, Adhan 8 · Abu Dawud, Salat 37',
  };

  return (
    <div ref={panelRef} data-view={subView} className={`nur-ezan-panel max-w-5xl mx-auto ${subView === "today" ? "nur-ezan-today" : subView === 'ayarlar' && isNativePrayerAlarm() ? "space-y-3.5 sm:space-y-4 pb-12" : "space-y-3.5 sm:space-y-4 pb-12 animate-fadeIn"}`}>
      {subView !== 'today' && <div className="flex flex-wrap items-center gap-2">
        <button type="button" data-ezan-home onClick={() => setSubView('today')} className="inline-flex items-center gap-2 rounded-xl border t-card px-3 py-2 text-xs font-bold cursor-pointer"><Home className="w-4 h-4"/>{homeText.home}</button>
        {subView === 'ezanlar' && <button type="button" onClick={() => setSubView('ayarlar')} className="inline-flex items-center gap-2 rounded-xl border t-card px-3 py-2 text-xs font-bold cursor-pointer"><SlidersHorizontal className="w-4 h-4"/>{homeText.back}</button>}
      </div>}
      {/* GÖRÜNÜM SEÇİCİ (5 TEMA UYUMLU ANA EKRAN STİLİ + DUVAR KAĞIDI) */}
      {subView === 'today' && (
        <div className="flex flex-col sm:flex-row sm:flex-wrap sm:items-center sm:justify-between gap-1.5">
          <div className="nur-layout-strip flex items-center gap-1.5 overflow-x-auto no-scrollbar py-0.5">
            {(
              [
                { id: 'gokyuzu', label: homeText.sky },
                { id: 'siradaki', label: homeText.upcoming },
                { id: 'kadran', label: homeText.dial },
              ] as const
            ).map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => setHomeLayout(opt.id)}
                className={`px-2.5 py-1 rounded-xl text-[11px] font-bold border whitespace-nowrap shrink-0 transition-all cursor-pointer ${
                  homeLayout === opt.id ? 't-accent-btn border-transparent shadow-sm' : 't-card hover:opacity-90'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>

          {homeLayout === 'gokyuzu' && (
            <div className="nur-wallpaper-strip flex items-center gap-1.5 overflow-x-auto no-scrollbar py-0.5 sm:flex-wrap">
              {(
                [
                  { id: 'sunrise', label: homeText.aya, thumb: 'wallpapers/sunrise-horizon.jpg?v=4' },
                  { id: 'ayasofya-interior', label: homeText.dome, thumb: 'wallpapers/ayasofya-interior.jpg?v=1' },
                  { id: 'theme-sky', label: homeText.bridge, thumb: 'wallpapers/twilight-dome.jpg?v=2' },
                  { id: 'mosque-night', label: homeText.suleyman, thumb: 'wallpapers/mosque-night.jpg?v=3' },
                  { id: 'kaaba', label: homeText.mecca, thumb: 'wallpapers/kaaba-aerial.jpg?v=2' },
                  { id: 'kaaba-tawaf', label: ({tr:'Kâbe', en:'Kaaba', ar:'الكعبة', de:'Kaaba', fr:'Kaaba', es:'Kaaba', ru:'Кааба', ur:'کعبہ'} as Partial<Record<LanguageCode,string>>)[lang] ?? 'Kaaba', thumb: 'assets/nur-kaaba-wide-8fa8988c.jpg' },
                  { id: 'kaaba-night', label: homeText.night, thumb: 'wallpapers/kaaba-night.jpg' },
                  { id: 'medina-court', label: ({tr:'Medine', en:'Medina', ar:'المدينة المنورة', de:'Medina', fr:'Médine', es:'Medina', ru:'Медина', ur:'مدینہ منورہ'} as Partial<Record<LanguageCode,string>>)[lang] ?? 'Medina', thumb: 'assets/nur-medina-wide-a452a434.jpg' },
                  { id: 'golden-dawn', label: homeText.dawn, thumb: 'wallpapers/golden-dawn.jpg?v=2' },
                ] as const
              ).map((wp) => (
                <button
                  key={wp.id}
                  type="button"
                  onClick={() => setWallpaperPreset(wp.id)}
                  className={`pl-1 pr-2 py-0.5 rounded-xl text-[10px] font-bold border inline-flex items-center gap-1.5 shrink-0 whitespace-nowrap cursor-pointer transition-all ${
                    wallpaperPreset === wp.id ? 't-accent-btn border-transparent shadow-sm' : 't-card'
                  }`}
                >
                  <img
                    src={resolvePublicAssetUrl(wp.thumb)}
                    alt=""
                    className="w-5 h-5 rounded-lg object-cover border border-white/25 shrink-0"
                  />
                  <span>{wp.label}</span>
                </button>
              ))}
              <button
                type="button"
                onClick={() => wallpaperInputRef.current?.click()}
                className={`px-2.5 py-1 rounded-xl text-[10px] font-bold border inline-flex items-center gap-1 shrink-0 whitespace-nowrap cursor-pointer transition-all ${
                  wallpaperPreset === 'custom' && customWallpaper ? 't-accent-btn border-transparent shadow-sm' : 't-card'
                }`}
              >
                <ImageIcon className="w-3.5 h-3.5" />
                <span>{homeText.photo}</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  let hasSaved = false;
                  try {
                    hasSaved = Boolean(localStorage.getItem('nur_ezan_custom_verse'));
                  } catch {}
                  if (wallpaperPreset === 'verse' || !hasSaved) {
                    setWallpaperPreset('verse');
                    openVerseEditor();
                  } else {
                    setWallpaperPreset('verse');
                  }
                }}
                className={`px-2.5 py-1 rounded-xl text-[10px] font-bold border inline-flex items-center gap-1 shrink-0 whitespace-nowrap cursor-pointer transition-all ${
                  wallpaperPreset === 'verse' ? 't-accent-btn border-transparent shadow-sm' : 't-card'
                }`}
              >
                <BookOpen className="w-3.5 h-3.5" />
                <span>{homeText.addVerse}</span>
              </button>
              <input
                ref={wallpaperInputRef}
                type="file"
                accept="image/*"
                onChange={handleWallpaperUpload}
                className="hidden"
              />
            </div>
          )}
        </div>
      )}

      {/* GÖRÜNÜM 5: SAAT KADRANI (TEMAYA TAM UYUMLU DÖNER KADRAN + VAKİTLER — RESİM 2 SAĞ) */}
      {subView === 'today' && homeLayout === 'kadran' && (() => {
        const clockTime = now.toLocaleTimeString('en-GB', { timeZone: city.timeZone, hour:'2-digit', minute:'2-digit', hourCycle:'h23' });
        const [hour, minute] = clockTime.split(':').map(Number);
        return (
          <div className="nur-kadran-card t-hero rounded-3xl p-5 sm:p-6 border border-white/15 shadow-xl space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
              <button
                type="button"
                onClick={() => setSubView('ayarlar')}
                className="inline-flex items-center gap-1.5 font-bold text-sm cursor-pointer"
              >
                <MapPin className="w-3.5 h-3.5" style={{ color: 'var(--nur-menu-gold, #E4C477)' }} />
                <span>{options.cityLabel(city)}</span>
              </button>
              <span className="text-xs opacity-90 font-semibold">
                {now.toLocaleDateString(dateLocale, { timeZone: city.timeZone, day: 'numeric', month: 'long', weekday: 'long' })}
                {hijriDate ? ` • ${hijriDate}` : ''}
              </span>
            </div>

            <div className="flex flex-col items-center justify-center py-1">
              <svg viewBox="0 0 240 240" role="img" aria-label={city.name + ' ' + clockTime} className="nur-ayasofya-clock">
                <defs>
                  <linearGradient id="clockGold" x2="1" y2="1" gradientUnits="objectBoundingBox"><stop stopColor="#735323"/><stop offset=".33" stopColor="#f4d486"/><stop offset=".67" stopColor="#ad792d"/><stop offset="1" stopColor="#ecd18f"/></linearGradient>
                </defs>
                <image href={resolvePublicAssetUrl('wallpapers/ayasofya-clock.webp')} width="240" height="240"/>
                <path d="M117 124 L116 94 L120 61 L124 94 L123 124 Z" fill="url(#clockGold)" stroke="#765427" transform={`rotate(${hour%12*30+minute/2} 120 120)`}/>
                <path d="M118 126 L117.5 89 L120 33 L122.5 89 L122 126 Z" fill="url(#clockGold)" stroke="#765427" transform={`rotate(${minute*6} 120 120)`}/>
                <circle cx="120" cy="120" r="6" fill="url(#clockGold)" stroke="#674b26"/>
              </svg>
              <p className="text-center text-xs font-bold">{nextInfo.label} · {formatTimeInZone(nextInfo.time,city.timeZone)} · {formatCountdown(nextInfo.remainingMs)}</p>
            </div>

            <div className="grid grid-cols-3 border-t border-white/15 pt-2">
              {PRAYER_META.map((item, idx) => {
                const isNext = nextInfo.key === item.key;
                const timeStr = formatTimeInZone(todayTimes[item.key], city.timeZone);
                const alertOn = alerts[item.key];
                return (
                  <button
                    key={item.key}
                    type="button"
                    onClick={() => {
                      if (!item.hasAdhan) return;
                      handleRequestNotifications();
                      setAlerts((prev) => ({ ...prev, [item.key]: !prev[item.key] }));
                    }}
                    className={`px-2 py-3 text-center transition-all cursor-pointer ${
                      idx % 3 !== 2 ? 'border-r border-white/15' : ''
                    } ${idx < 3 ? 'border-b border-white/15' : ''} ${
                      isNext ? 'bg-white/12' : 'hover:bg-white/8'
                    }`}
                  >
                    <div className="flex items-center justify-center gap-1 text-[11px] opacity-90 font-semibold">
                      {item.hasAdhan && (
                        alertOn ? (
                          <Bell className="w-3 h-3" style={{ color: 'var(--nur-menu-gold, #E4C477)' }} />
                        ) : (
                          <BellOff className="w-3 h-3 opacity-45" />
                        )
                      )}
                      <span className="truncate">{prayerLabels[item.key]}</span>
                    </div>
                    <div
                      className="text-lg sm:text-xl font-black font-mono mt-0.5"
                      style={isNext ? { color: 'var(--nur-menu-gold, #E4C477)' } : undefined}
                    >
                      {timeStr}
                    </div>
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={() => playAdhanTrack(selectedAdhan.id)}
              className="w-full py-3 rounded-full text-xs font-extrabold flex items-center justify-center gap-2 cursor-pointer transition-colors bg-white/10 hover:bg-white/20"
              style={{ border: '1.5px solid var(--nur-menu-gold, #E4C477)', color: 'var(--nur-menu-gold, #E4C477)' }}
            >
              {playingTrackId === selectedAdhan.id ? <Square className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
              <span>{playingTrackId === selectedAdhan.id ? ui.stopAdhan : ui.listenAdhan}</span>
            </button>
          </div>
        );
      })()}

      {/* ÜST TARİH & KÜÇÜK KONUM ŞERİDİ (RESMİN ÜSTÜNÜ KAPATMADAN SAĞ ÜSTTE SADE KONUM) */}
      {subView === 'today' && homeLayout !== 'kadran' && (
        <div className="flex items-center justify-between gap-2 px-1">
          <p className="text-[11px] t-muted font-semibold truncate">
            {now.toLocaleDateString(dateLocale, {
              timeZone: city.timeZone,
              day: 'numeric',
              month: 'short',
              weekday: 'short',
            })}
            {hijriDate ? ` • ${hijriDate}` : ''}
          </p>
          <button
            type="button"
            onClick={() => setSubView('ayarlar')}
            title={ui.changeCity}
            className="inline-flex items-center gap-1 font-bold text-[11px] t-muted hover:opacity-100 shrink-0 cursor-pointer"
          >
            <MapPin className="w-3 h-3 shrink-0" style={{ color: 'var(--accent)' }} />
            <span>{options.cityLabel(city)}</span>
          </button>
        </div>
      )}

      {/* ÜST CANLI VAKİT & GERİ SAYIM BANNERI (DENGELİ, GÜN ŞERİDİ, SIRADAKİ VAKİT, GÖKYÜZÜ) */}
      {subView === "today" && homeLayout !== 'kadran' && (() => {
        const nextIdx = PRAYER_META.findIndex((p) => p.key === nextInfo.key);
        const progressPct = Math.max(12, Math.min(95, ((nextIdx >= 0 ? nextIdx : 0) / 6) * 100 + 16));
        const isSky = homeLayout === 'gokyuzu';
        const isVerseMode = isSky && wallpaperPreset === 'verse';
        const skyPhotoUrl =
          wallpaperPreset === 'custom' && customWallpaper
            ? customWallpaper
            : wallpaperPreset === 'sunrise'
            ? resolvePublicAssetUrl('wallpapers/sunrise-horizon.jpg?v=4')
            : wallpaperPreset === 'ayasofya-interior'
            ? resolvePublicAssetUrl('wallpapers/ayasofya-interior.jpg?v=1')
            : wallpaperPreset === 'mosque-night'
            ? resolvePublicAssetUrl('wallpapers/mosque-night.jpg?v=3')
            : wallpaperPreset === 'kaaba'
            ? resolvePublicAssetUrl('wallpapers/kaaba-aerial.jpg?v=2')
            : wallpaperPreset === 'kaaba-night' ? resolvePublicAssetUrl('wallpapers/kaaba-night.jpg')
            : wallpaperPreset === 'kaaba-tawaf' ? resolvePublicAssetUrl('assets/nur-kaaba-wide-8fa8988c.jpg')
            : wallpaperPreset === 'medina-court' ? resolvePublicAssetUrl('assets/nur-medina-wide-a452a434.jpg')
            : wallpaperPreset === 'golden-dawn'
            ? resolvePublicAssetUrl('wallpapers/golden-dawn.jpg?v=2')
            : resolvePublicAssetUrl('wallpapers/twilight-dome.jpg?v=2');
        const skyStyle: React.CSSProperties | undefined =
          isSky && !isVerseMode
            ? {
                backgroundImage: `linear-gradient(180deg, rgba(0,0,0,0.03) 0%, rgba(0,0,0,0.14) 45%, color-mix(in srgb, var(--hero-bg) 42%, rgba(0,0,0,0.58)) 100%), url("${skyPhotoUrl}")`,
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                color: '#FFFFFF',
              }
            : undefined;
        return (
          <div
            style={skyStyle}
            className={`nur-ezan-banner ${
              isVerseMode
                ? 't-hero min-h-[195px] sm:min-h-[250px] flex flex-col justify-between'
                : isSky
                ? 'nur-sky-banner min-h-[195px] sm:min-h-[275px] flex flex-col justify-end'
                : 't-hero'
            } rounded-3xl p-4 sm:p-6 border border-white/15 shadow-xl relative overflow-hidden`}
          >
            {isVerseMode ? (
              <div className="relative z-10 flex flex-col justify-between flex-1 gap-3">
                {/* Üst etiket + Düzenle düğmesi */}
                <div className="flex items-center justify-between gap-2">
                  <span
                    className="inline-flex items-center gap-1.5 text-[10px] font-extrabold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-white/10"
                    style={{ color: 'var(--nur-menu-gold, #E4C477)' }}
                  >
                    <BookOpen className="w-3 h-3" />
                    <span>{appleText(lang).daily}</span>
                  </span>
                  <button
                    type="button"
                    onClick={openVerseEditor}
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-bold bg-white/12 hover:bg-white/22 transition-colors cursor-pointer"
                    style={{ color: 'var(--nur-menu-gold, #E4C477)', minHeight: '26px' }}
                  >
                    <Edit3 className="w-3 h-3" />
                    <span>{lang === 'tr' ? 'Ara / Değiştir' : panel.editVerse}</span>
                  </button>
                </div>

                {/* Ayet veya Hadis Metni (Arapça + İstenilen Dilde Meal + Kaynak) */}
                <div className="text-center space-y-2 py-1 px-1 sm:px-4">
                  {customHomeVerse.arabic && (
                    <p
                      dir="rtl"
                      className="font-arabic text-xl sm:text-2xl leading-relaxed font-semibold"
                      style={{ color: 'var(--nur-menu-gold, #E4C477)' }}
                    >
                      {customHomeVerse.arabic}
                    </p>
                  )}
                  {customHomeVerse.translation && (
                    <p className="text-xs sm:text-sm leading-relaxed font-medium opacity-95 max-w-2xl mx-auto">
                      “{customHomeVerse.translation}”
                    </p>
                  )}
                  {customHomeVerse.source && (
                    <p className="text-[11px] font-bold opacity-80" style={{ color: 'var(--nur-menu-gold, #E4C477)' }}>
                      — {customHomeVerse.source}
                    </p>
                  )}
                </div>

                {/* Altta sade geri sayım ve ilerleme şeridi */}
                <div className="border-t border-white/15 pt-2.5 space-y-1.5">
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span className="font-bold opacity-90 truncate">
                      {nextInfo.label} {lang === 'tr' ? 'vaktine kalan' : ui.nextPrayer} • {formatTimeInZone(nextInfo.time, city.timeZone)}
                    </span>
                    <span
                      className="font-mono text-lg sm:text-xl font-black tracking-wider shrink-0"
                      style={{ color: 'var(--nur-menu-gold, #E4C477)' }}
                    >
                      {formatCountdown(nextInfo.remainingMs)}
                    </span>
                  </div>
                  <div className="h-1 rounded-full bg-white/20 overflow-hidden">
                    <div
                      className="h-full rounded-full transition-all"
                      style={{ width: `${progressPct}%`, backgroundColor: 'var(--nur-menu-gold, #E4C477)' }}
                    />
                  </div>
                </div>
              </div>
            ) : homeLayout === 'siradaki' || isSky ? (
              <div className={`relative z-10 ${isSky ? 'nur-sky-countdown pt-2 pb-0.5 sm:pt-10 sm:pb-1' : 'py-2 sm:py-3'} text-center space-y-1`}>
                <div className="text-xs font-bold opacity-90 drop-shadow">
                  {homeLayout === 'siradaki'
                    ? `${lang === 'tr' ? 'Sıradaki vakit' : ui.nextPrayer} • ${nextInfo.label} (${formatTimeInZone(nextInfo.time, city.timeZone)})`
                    : `${nextInfo.label} ${lang === 'tr' ? 'vaktine kalan' : ui.nextPrayer}`}
                </div>
                <div
                  className="nur-countdown-digits text-4xl sm:text-5xl font-black tracking-wider leading-none font-mono drop-shadow"
                  style={{ color: isSky ? '#FFFFFF' : 'var(--nur-menu-gold, #E4C477)' }}
                >
                  {formatCountdown(nextInfo.remainingMs)}
                </div>
                {isSky && (
                  <>
                    <div className="text-xs font-bold opacity-95 drop-shadow">
                      {nextInfo.label} • {formatTimeInZone(nextInfo.time, city.timeZone)}
                    </div>
                    <div className="max-w-xs mx-auto pt-1">
                      <div className="h-1.5 rounded-full bg-white/30 overflow-hidden">
                        <div className="h-full rounded-full transition-all" style={{ width: `${progressPct}%`, backgroundColor: 'var(--nur-menu-gold, #E4C477)' }} />
                      </div>
                    </div>
                  </>
                )}
                {homeLayout === 'siradaki' && (
                  <div className="pt-1.5">
                    <button
                      type="button"
                      onClick={() => playAdhanTrack(selectedAdhan.id)}
                      className="px-6 py-2 rounded-full text-xs font-extrabold bg-black/15 hover:bg-black/25 inline-flex items-center gap-2 cursor-pointer transition-colors"
                      style={{ border: '1.5px solid var(--nur-menu-gold, #E4C477)', color: 'var(--nur-menu-gold, #E4C477)' }}
                    >
                      {playingTrackId === selectedAdhan.id ? <Square className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                      <span>{playingTrackId === selectedAdhan.id ? ui.stopAdhan : ui.listenAdhan}</span>
                    </button>
                  </div>
                )}
              </div>
            ) : (
              /* DENGELİ & GÜN ŞERİDİ HERO (RESİM 1 SOL & SAĞ) */
              <div className="flex items-center justify-between gap-3">
                <div className="min-w-0 space-y-1">
                  <div className="text-xs sm:text-sm font-bold opacity-90">
                    {nextInfo.label} {lang === 'tr' ? 'vaktine kalan' : ui.nextPrayer}
                  </div>
                  <div
                    className="nur-countdown-digits text-4xl sm:text-5xl font-black tracking-wider leading-none font-mono"
                    style={{ color: 'var(--nur-menu-gold, #E4C477)' }}
                  >
                    {formatCountdown(nextInfo.remainingMs)}
                  </div>
                  <div className="nur-countdown-caption text-xs sm:text-sm opacity-90 font-semibold">
                    {nextInfo.label} • {formatTimeInZone(nextInfo.time, city.timeZone)}
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => playAdhanTrack(selectedAdhan.id)}
                  className="nur-listen-button px-4 py-3 rounded-2xl text-xs font-extrabold flex flex-col items-center justify-center gap-1.5 shrink-0 cursor-pointer transition-colors bg-black/15 hover:bg-black/25 min-w-[90px]"
                  style={{ border: '1.5px solid var(--nur-menu-gold, #E4C477)', color: 'var(--nur-menu-gold, #E4C477)' }}
                >
                  {playingTrackId === selectedAdhan.id ? (
                    <>
                      <Square className="w-4 h-4" />
                      <span>{ui.stopAdhan}</span>
                    </>
                  ) : (
                    <>
                      <Play className="w-4 h-4" />
                      <span>{ui.listenAdhan}</span>
                    </>
                  )}
                </button>
              </div>
            )}
          </div>
        );
      })()}

      {/* SIRADAKİ VAKİT / SADE LİSTE GÖRÜNÜMÜ (RESİM 1 ORTA & RESİM 2 SOL) */}
      {subView === 'today' && homeLayout === 'siradaki' && (
        <div className="nur-siradaki-list t-card rounded-2xl border overflow-hidden divide-y divide-current/10 shadow-sm">
          {PRAYER_META.map((item) => {
            const isNext = nextInfo.key === item.key;
            const timeStr = formatTimeInZone(todayTimes[item.key], city.timeZone);
            const alertOn = alerts[item.key];
            return (
              <div
                key={item.key}
                className={`px-4 py-3 flex items-center justify-between gap-3 transition-colors ${
                  isNext ? 't-accent-soft font-extrabold border-l-4' : ''
                }`}
                style={isNext ? { borderLeftColor: 'var(--nur-menu-gold, var(--accent))' } : undefined}
              >
                <div className="flex items-center gap-3 min-w-0">
                  {item.hasAdhan ? (
                    <button
                      type="button"
                      onClick={() => {
                        handleRequestNotifications();
                        setAlerts((prev) => ({ ...prev, [item.key]: !prev[item.key] }));
                      }}
                      className={`p-1.5 rounded-xl cursor-pointer transition-colors ${
                        alertOn ? 't-accent-btn' : 't-subtle opacity-50'
                      }`}
                    >
                      {alertOn ? <Bell className="w-3.5 h-3.5" /> : <BellOff className="w-3.5 h-3.5" />}
                    </button>
                  ) : (
                    <span className="w-7 inline-block" />
                  )}
                  <span className="text-sm font-bold truncate">{prayerLabels[item.key]}</span>
                </div>
                <div className="flex items-center gap-2">
                  {isNext && (
                    <span className="t-accent-btn px-2 py-0.5 rounded-full text-[10px] font-extrabold">
                      {lang === 'tr' ? 'Sıradaki' : ui.nextPrayer}
                    </span>
                  )}
                  <span className="text-base sm:text-lg font-black font-mono">{timeStr}</span>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* BUGÜNÜN 6 NAMAZ VAKTİ KARTLARI (DENGELİ, GÜN ŞERİDİ VE GÖKYÜZÜ GÖRÜNÜMLERİNDE) */}
      {subView === 'today' && (homeLayout === 'gokyuzu') && (
        <div className="nur-prayer-grid grid grid-cols-2 sm:grid-cols-3 gap-2.5 sm:gap-3.5">
          {PRAYER_META.map((item) => {
            const Icon = item.icon;
            const isCurrent = currentPrayerKey === item.key;
            const isNext = nextInfo.key === item.key;
            const timeStr = formatTimeInZone(todayTimes[item.key], city.timeZone);
            const alertOn = alerts[item.key];
            return (
              <div
                key={item.key}
                data-prayer={item.key}
                data-prayer-state={isNext ? 'next' : isCurrent ? 'current' : 'other'}
                className={`nur-prayer-card relative overflow-hidden rounded-2xl px-3 py-2.5 sm:px-4 sm:py-3.5 border flex flex-col items-center justify-center text-center gap-1 transition-colors ${
                  isNext
                    ? 't-accent-soft shadow-md ring-1 ring-current/25'
                    : 't-card'
                }`}
              >
                <div className="nur-prayer-title flex items-center justify-center gap-1.5 max-w-full">
                  <Icon className="w-3.5 h-3.5 shrink-0 opacity-85" />
                  <span className="nur-prayer-name font-bold text-[12px] sm:text-[13.5px] leading-tight truncate">
                    {prayerLabels[item.key]}
                  </span>
                </div>

                <div className="nur-prayer-time-row flex flex-col items-center justify-center gap-1 w-full">
                  <div className="nur-prayer-time text-[20px] sm:text-[26px] font-black font-mono leading-tight tracking-tight">
                    {timeStr}
                  </div>
                  {isNext ? (
                    <span title={ui.nextPrayer} className="nur-prayer-status t-accent-btn px-2 py-0.5 rounded-full text-[9px] font-extrabold leading-none shrink-0">
                      {lang === "tr" ? "Sıradaki" : lang === "en" ? "Next" : ui.nextPrayer}
                    </span>
                  ) : isCurrent ? (
                    <span title={ui.currentPrayer} className="nur-prayer-status t-subtle border px-2 py-0.5 rounded-full text-[9px] font-extrabold leading-none shrink-0">
                      {lang === "tr" ? "Şimdi" : lang === "en" ? "Now" : ui.currentPrayer}
                    </span>
                  ) : null}
                </div>

                {item.hasAdhan && (
                  <button
                    type="button"
                    onClick={() => {
                      handleRequestNotifications();
                      setAlerts((prev) => ({ ...prev, [item.key]: !prev[item.key] }));
                    }}
                    title={alertOn ? homeText.alertOn : homeText.alertOff}
                    aria-pressed={alertOn}
                    aria-label={`${prayerLabels[item.key]}: ${alertOn ? (homeText.alertOn) : (homeText.alertOff)}`}
                    className={`nur-prayer-bell absolute right-2 bottom-2 w-7 h-7 sm:w-8 sm:h-8 rounded-lg flex items-center justify-center cursor-pointer transition-colors shrink-0 ${
                      alertOn ? 't-accent-btn' : 'bg-current/5 opacity-45'
                    }`}
                  >
                    {alertOn ? <Bell className="w-3.5 h-3.5" /> : <BellOff className="w-3.5 h-3.5" />}
                  </button>
                )}
              </div>
            );
          })}
        </div>
      )}

      {subView === 'today' && homeLayout === 'gokyuzu' && (
        <button
          type="button"
          onClick={() => playAdhanTrack(selectedAdhan.id)}
          className="nur-gokyuzu-listen t-accent-btn w-full py-2 sm:py-2.5 rounded-2xl text-xs font-extrabold flex items-center justify-center gap-2 shadow cursor-pointer shrink-0"
        >
          {playingTrackId === selectedAdhan.id ? <Square className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
          <span>{playingTrackId === selectedAdhan.id ? ui.stopAdhan : ui.listenAdhan}</span>
        </button>
      )}

      {/* NAMAZ VAKİTLERİNİN ALTINDA SAĞDA ÇOK UFAK HOPARLÖR EZAN AÇ/KAPAT & WİDGET DÜĞMESİ */}
      {subView === "today" && <div className="nur-ezan-actions flex flex-nowrap sm:flex-wrap items-center justify-between gap-1.5 sm:gap-2">
        {subView === 'today' ? <button type="button" onClick={() => setSubView('ayarlar')} className="nur-quick-settings inline-flex items-center gap-1.5 rounded-xl border t-card px-2.5 sm:px-3 py-1.5 sm:py-2 text-xs font-bold cursor-pointer"><SlidersHorizontal className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0"/><span className="truncate">{homeText.times}</span></button> : <span/>}
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            data-widget-studio-trigger
            onClick={() => setWidgetStudioOpen(true)}
            className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-bold border transition-all cursor-pointer ${
              isSerene
                ? 'bg-[#FCFBF7] text-[#12372A] border-[#D8CEB8] hover:border-[#C5A059]'
                : 'bg-[#1e1f20] text-[#E4C477] border-[#3a3f46] hover:border-[#E4C477]/60'
            }`}
          >
            <Smartphone className="w-3.5 h-3.5" />
            <span>{homeText.widgets}</span>
          </button>
          <button
            type="button"
            onClick={() => {
              if (needsSetup) {
                setupAction();
              } else if (soundMode === 'silent') {
                setBgNotificationsEnabled(true);
                handleRequestNotifications();
                setSoundMode('adhan');
              } else {
                stopAdhanTrack();
                void stopNativePrayerPlayback();
                setSoundMode('silent');
              }
            }}
            title={needsSetup ? setup.label : soundMode === 'silent' ? homeText.off : homeText.on}
            className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-bold border transition-all cursor-pointer ${
              (needsSetup || soundMode === 'silent')
                ? isSerene
                  ? 'bg-rose-50 text-rose-700 border-rose-200 hover:bg-rose-100'
                  : 'bg-rose-500/15 text-rose-300 border-rose-400/35 hover:bg-rose-500/25'
                : isSerene
                ? 'bg-emerald-50 text-emerald-800 border-emerald-200 hover:bg-emerald-100'
                : 'bg-emerald-500/15 text-emerald-300 border-emerald-400/35 hover:bg-emerald-500/25'
            }`}
          >
            {needsSetup ? <span>{setup.label}</span> : soundMode === 'silent' ? (
              <>
                <VolumeX className="w-3.5 h-3.5" />
                <span>{homeText.off}</span>
              </>
            ) : (
              <>
                <Volume2 className="w-3.5 h-3.5" />
                <span>{homeText.on}</span>
              </>
            )}
          </button>
        </div>
      </div>}

      {/* ALT SEKMELER — NAMAZ VAKİTLERİNİN ALTINDA, ÖLÇÜ/ALARM/TEMKİN ÜSTÜNDE */}
      <nav aria-label={homeText.menu} className="nur-ezan-tabs">
      <div ref={tabRailRef} className="nur-ezan-tab-rail flex flex-wrap gap-2">
        {(
          [
            { id: 'kible', label: homeText.qibla, icon: Compass },
            { id: 'ayarlar', label: homeText.settings, icon: SlidersHorizontal },
            { id: 'camiler', label: homeText.mosques, icon: Building2 },
            { id: 'imsakiye', label: lang === 'tr' ? 'İmsakiye' : lang === 'en' ? 'Schedule' : ui.tabImsakiye, icon: Calendar },
          ] as const
        ).filter(tab => tab.id !== "imsakiye" || isRamadanMonth).map((tab) => {
          const Icon = tab.icon;
          const active = subView === tab.id || ((subView === 'ezanlar' || subView === 'dua') && tab.id === 'ayarlar');
          return (
            <button
              key={tab.id}
              type="button"
              aria-current={active ? "page" : undefined}
              data-ezan-tab={tab.id}
              onClick={() => setSubView(tab.id)}
              className={`nur-ezan-tab px-3.5 py-2 rounded-2xl text-xs font-bold flex items-center space-x-1.5 border transition-all cursor-pointer ${
                active
                  ? isSerene
                    ? 'bg-[#12372A] text-[#FCFBF7] border-[#12372A]'
                    : 'bg-[#8ab4f8] text-slate-950 border-[#8ab4f8]'
                  : isSerene
                  ? 'bg-[#FCFBF7] text-[#1A2E25] border-[#DDD6C7] hover:border-[#C5A059]'
                  : 'bg-[#1e1f20] text-[#c4c7c5] border-[#333538] hover:border-[#8ab4f8]'
              }`}
            >
              <Icon className="w-3.5 h-3.5" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>
      <button type="button" onClick={slideTabs} aria-label={homeText.scroll} className="nur-tab-scroll t-card rounded-xl border cursor-pointer">
        {isRtl ? <ChevronLeft className="w-5 h-5"/> : <ChevronRight className="w-5 h-5"/>}
      </button>
      </nav>

      {/* Alarm permission/test and calculation details remain accessible in settings. */}
      {subView === 'ayarlar' && isIOSPrayerAlarm() && (
        setup ? <button type="button" className="t-accent-btn rounded-lg px-3 py-2 text-xs font-bold" onClick={setupAction}>{setup.label}</button>
          : <IOSAlertTest lang={lang} silent={soundMode === 'silent'} />
      )}
      {subView === 'ayarlar' && <AndroidUpdate lang={lang} />}
      {subView === 'ayarlar' && isNativePrayerAlarm() && <NativeEzanControls lang={lang} enabled={bgNotificationsEnabled} />}
      {subView === 'ayarlar' && (
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setWidgetStudioOpen(true)}
            className="rounded-xl px-3.5 py-2 text-xs font-extrabold inline-flex items-center gap-1.5 bg-[#12372A] text-[#E4C477] border border-[#C5A059]/50 shadow-sm cursor-pointer hover:opacity-95"
          >
            <Smartphone className="w-4 h-4" />
            <span>{homeText.studio}</span>
          </button>
          {!isNativePrayerAlarm() && (
            <a data-mini-widget href="/?widget=1" target="_blank" rel="noopener noreferrer" className="t-card rounded-xl border px-3 py-2 text-xs font-bold inline-flex items-center gap-1.5">
              <Clock className="w-4 h-4"/>{homeText.mini}
            </a>
          )}
        </div>
      )}
      {/* SEKME 1: ÖLÇÜ, ALARM & TEMKİN ÖZET ÇUBUĞU */}
      {subView === 'ayarlar' && (
        <div
          className={`rounded-2xl px-4 py-3 border flex flex-wrap items-center justify-between gap-2 text-xs ${
            isSerene ? 'bg-[#FCFBF7] border-[#DDD6C7] text-[#1A2E25]' : 'bg-[#1e1f20] border-[#333538] text-white'
          }`}
        >
          <div className="opacity-85">
            {lang==='tr' ? 'Aktif Ölçü' : panel.method} · <strong>{lang==='tr' ? CALC_METHODS.find((m) => m.id === method)?.name : options.methods[method]}</strong> • {lang==='tr' ? 'Mod' : panel.mode} ·{' '}
            <strong>
              {soundMode === 'adhan'
                ? (lang === 'tr' ? '🕌 Tam Ezan' : '🕌 ' + homeText.voice)
                : soundMode === 'chime'
                ? (lang === 'tr' ? '🔔 İş Yeri Alarmı (Kısa Zil)' : '🔔 ' + homeText.chime)
                : (lang === 'tr' ? '🔇 Tamamen Sessiz / Titreşim' : '🔇 ' + homeText.silent)}
            </strong>
          </div>
          <button
            type="button"
            onClick={() => setSubView('ezanlar')}
            data-ezan-voices
            className="px-3 py-1.5 rounded-xl text-xs font-extrabold bg-emerald-600 hover:bg-emerald-500 text-white cursor-pointer"
          >
            {lang === 'tr' ? 'Ezan sesi ve müezzin seçimi →' : panel.voices + ' →'}
          </button>
          <button type="button" data-ezan-schedule onClick={() => setSubView('imsakiye')} className="inline-flex items-center gap-1.5 rounded-xl border t-card px-3 py-2 text-xs font-bold cursor-pointer">
            <Calendar className="w-4 h-4 shrink-0"/>{lang === 'tr' ? '30 günlük namaz vakitleri' : ui.tabImsakiye}
          </button>
          <button type="button" data-ezan-dua onClick={() => setSubView('dua')} className="inline-flex items-center gap-1.5 rounded-xl border t-card px-3 py-2 text-xs font-bold cursor-pointer">
            <Sun className="w-4 h-4 shrink-0"/>{ui.tabAdhanDua}
          </button>
        </div>
      )}

      {/* SEKME 1B: KONUM (GPS), ŞEHİR, PAYLAŞ, KERAHET, RAMAZAN SAYACI, İŞ YERİ ALARMI & TEMKİN AYARLARI */}
      {subView === 'ayarlar' && (
        <div className="space-y-5">
          {/* Konum (GPS), Şehir Değiştir & Vakitleri Paylaş */}
          <div
            className={`rounded-3xl p-6 border space-y-4 ${
              isSerene ? 'bg-[#FCFBF7] border-[#DDD6C7] text-[#1A2E25]' : 'bg-[#1e1f20] border-[#333538] text-white'
            }`}
          >
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h3 className="font-bold text-base">{lang === 'tr' ? <>📍 Konum (GPS), Şehir Değiştir &amp; Vakitleri Paylaş</> : '📍 ' + panel.location}</h3>
                <p className="text-xs opacity-75">
                  {lang==='tr' ? 'Aktif Şehir' : panel.activeCity} · <strong>{options.cityLabel(city)}</strong> ({city.timeZone})
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={handleDetectGps}
                  className={`px-3.5 py-2 rounded-xl text-xs font-bold flex items-center space-x-1.5 cursor-pointer ${
                    isSerene
                      ? 'bg-[#D8B467] text-[#12372A] hover:bg-[#e4c47d]'
                      : 'bg-[#8ab4f8] text-slate-950 hover:bg-[#76a3f7]'
                  }`}
                >
                  <Navigation className="w-3.5 h-3.5" />
                  <span>{ui.findGps}</span>
                </button>
                <button
                  type="button"
                  data-city-picker onClick={() => setShowCityPicker((v) => !v)}
                  className={`px-3.5 py-2 rounded-xl text-xs font-bold border flex items-center space-x-1.5 cursor-pointer ${
                    isSerene
                      ? 'bg-white border-[#D4CCB8] text-[#12372A] hover:border-[#C5A059]'
                      : 'bg-white/10 border-white/15 text-white hover:bg-white/20'
                  }`}
                >
                  <Globe className="w-3.5 h-3.5" />
                  <span>{ui.changeCity}</span>
                </button>
                <button
                  type="button"
                  onClick={handleShareTodaysTimes}
                  className="px-3.5 py-2 rounded-xl text-xs font-bold bg-emerald-600 hover:bg-emerald-500 text-white flex items-center space-x-1.5 cursor-pointer"
                >
                  <Share2 className="w-3.5 h-3.5" />
                  <span>{ui.shareTimes}</span>
                </button>
              </div>
            </div>

            {gpsStatus && <p className="text-xs text-emerald-500 font-semibold">{gpsStatus}</p>}

            {/* ŞEHİR SEÇİCİ PANELİ (Dünya Geneli) */}
            {showCityPicker && (
              <div className="pt-3 border-t border-current/10 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h4 className="font-bold text-sm">{lang === 'tr' ? <>Dünya Geneli Şehir Seçimi (Türkiye, Kanada, Avrupa, ABD, İslam Dünyası)</> : panel.cityList}</h4>
                  <button
                    type="button"
                    onClick={() => setShowCityPicker(false)}
                    className="text-xs font-bold opacity-70 hover:opacity-100 cursor-pointer"
                  >
                    {lang === 'tr' ? <>Kapat ✕</> : panel.close + ' ✕'}
                  </button>
                </div>

                <div className="flex gap-2">
                  <div className="relative flex-1">
                    <Search className="w-4 h-4 absolute left-3.5 top-3.5 opacity-60" />
                    <input
                      type="text"
                      value={citySearch}
                      onChange={(e) => setCitySearch(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter') handleGlobalOnlineSearch();
                      }}
                      placeholder={lang==='tr' ? 'Şehir veya ülke yazın (Örn: Toronto, İstanbul, Montreal, Berlin, Ankara, Mekke)...' : panel.cityHint}
                      className={`w-full rounded-2xl pl-10 pr-4 py-2.5 text-sm border focus:outline-none ${
                        isSerene ? 'bg-white border-[#D4CCB8] text-[#12372A]' : 'bg-[#131314] border-[#444746] text-white'
                      }`}
                    />
                  </div>
                  <button
                    type="button"
                    onClick={handleGlobalOnlineSearch}
                    disabled={searchingOnline}
                    className={`px-4 py-2 rounded-2xl text-xs font-bold flex items-center space-x-1.5 cursor-pointer ${
                      isSerene ? 'bg-[#12372A] text-white' : 'bg-[#8ab4f8] text-slate-950'
                    }`}
                  >
                    {searchingOnline ? <Loader2 className="w-4 h-4 animate-spin" /> : <Globe className="w-4 h-4" />}
                    <span>{lang === 'tr' ? <>Dünyada Ara</> : panel.world}</span>
                  </button>
                </div>

                {onlineCityResults.length > 0 && (
                  <div className="space-y-1.5">
                    <div className="text-[11px] font-bold opacity-75">{lang === 'tr' ? <>Küresel Arama Sonuçları:</> : panel.worldResults}</div>
                    <div className="flex flex-wrap gap-2">
                      {onlineCityResults.map((c) => (
                        <button
                          key={c.id}
                          type="button"
                          onClick={() => {
                            setCity(c);
                            setMethod(c.recommendedMethod);
                            setMadhhab(c.recommendedMadhhab);
                            setShowCityPicker(false);
                          }}
                          className={`px-3 py-1.5 rounded-xl text-xs font-bold border cursor-pointer ${
                            isSerene
                              ? 'bg-[#E9F3EC] border-[#BBD9C6] text-[#12372A]'
                              : 'bg-[#8ab4f8]/15 border-[#8ab4f8]/40 text-[#8ab4f8]'
                          }`}
                        >
                          {options.cityLabel(c)}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2 max-h-60 overflow-y-auto pr-1">
                  {filteredOfflineCities.map((c) => (
                    <button
                      key={c.id}
                      type="button"
                      onClick={() => {
                        setCity(c);
                        setMethod(c.recommendedMethod);
                        setMadhhab(c.recommendedMadhhab);
                        setShowCityPicker(false);
                      }}
                      className={`text-left px-3 py-2 rounded-xl border text-xs transition-all cursor-pointer ${
                        city.id === c.id
                          ? isSerene
                            ? 'bg-[#12372A] text-white border-[#12372A] font-bold'
                            : 'bg-[#8ab4f8] text-slate-950 border-[#8ab4f8] font-bold'
                          : isSerene
                          ? 'bg-white border-[#DDD6C7] hover:border-[#C5A059]'
                          : 'bg-[#131314] border-[#333538] hover:border-[#8ab4f8]'
                      }`}
                    >
                      <div className="font-bold truncate">{options.cityName(c.name)}</div>
                      <div className="text-[10px] opacity-70 truncate">{options.country(c.country)}</div>
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Kerahet Vakti Durumu & Ramazan / Oruç Sayacı */}
          <div
            className={`rounded-3xl p-6 border space-y-4 ${
              isSerene ? 'bg-[#FCFBF7] border-[#DDD6C7] text-[#1A2E25]' : 'bg-[#1e1f20] border-[#333538] text-white'
            }`}
          >
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h3 className="font-bold text-base">{lang === 'tr' ? <>🌙 Kerahet Vakti &amp; Ramazan Sayacı</> : '🌙 ' + panel.season}</h3>
                <p className="text-xs opacity-75">
                  {lang === 'tr' ? <>Anlık kerahet vakti kontrolü ile iftar/sahur geri sayımını buradan takip edebilirsiniz.</> : panel.seasonDetail}
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <span
                  className={`inline-flex items-center space-x-1.5 text-xs font-bold px-3 py-1.5 rounded-full border ${
                    kerahetInfo.active
                      ? 'bg-amber-500/20 border-amber-400/60 text-amber-600 dark:text-amber-200'
                      : 'bg-emerald-500/15 border-emerald-500/40 text-emerald-700 dark:text-emerald-300'
                  }`}
                >
                  {kerahetInfo.active ? (
                    <AlertTriangle className="w-3.5 h-3.5" />
                  ) : (
                    <Check className="w-3.5 h-3.5" />
                  )}
                  <span>
                    {kerahetInfo.active
                      ? `${kerahetInfo.label} (${kerahetInfo.remainingMin} ${minuteUnit})`
                      : ui.kerahetSafe}
                  </span>
                </span>

                <button
                  type="button"
                  data-ramadan onClick={() => setRamadanMode((v) => !v)}
                  className={`inline-flex items-center space-x-1.5 text-xs font-bold px-3.5 py-1.5 rounded-full border cursor-pointer transition-all ${
                    ramadanMode
                      ? 'bg-amber-400 text-slate-950 border-amber-300'
                      : isSerene
                      ? 'bg-white border-[#D4CCB8] text-[#12372A] hover:border-[#C5A059]'
                      : 'bg-white/10 border-white/20 text-white hover:bg-white/20'
                  }`}
                >
                  <Moon className="w-3.5 h-3.5" />
                  <span>{ramadanMode ? ui.ramadanModeOn : ui.ramadanMode}</span>
                </button>
              </div>
            </div>

            {ramadanMode && (
              <div className="rounded-2xl bg-gradient-to-r from-amber-500/15 via-emerald-500/15 to-amber-500/15 border border-amber-400/35 p-4 flex flex-wrap items-center justify-between gap-3">
                <div>
                  <div className="text-[11px] font-extrabold uppercase tracking-wider text-amber-600 dark:text-amber-300">
                    🌙 {ramadanInfo.phase === 'iftar' ? ui.iftarCountdown : ui.sahurCountdown} ({ramadanInfo.targetTime})
                  </div>
                  <div className="text-2xl sm:text-3xl font-black font-mono text-amber-700 dark:text-amber-200 mt-0.5">
                    {formatCountdown(ramadanInfo.remainingMs)}
                  </div>
                </div>
                <div className="text-xs text-right space-y-0.5 opacity-95">
                  <div>
                    {ui.prayerFajr}: <strong className="font-mono">{formatTimeInZone(todayTimes.fajr, city.timeZone)}</strong>
                  </div>
                  <div>
                    {ui.prayerMaghrib}: <strong className="font-mono">{formatTimeInZone(todayTimes.maghrib, city.timeZone)}</strong>
                  </div>
                  <div className="text-[11px] font-bold text-amber-700 dark:text-amber-200">
                    {ui.fastingDuration}: {ramadanInfo.fastDurationLabel}
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Ezan Okuyacak Hoca / Müezzin Seçimi */}
          <div
            className={`rounded-3xl p-6 border space-y-3 ${
              isSerene ? 'bg-[#FCFBF7] border-[#DDD6C7] text-[#1A2E25]' : 'bg-[#1e1f20] border-[#333538] text-white'
            }`}
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h3 className="font-bold text-base">{lang === 'tr' ? <>🕌 Ezan Okuyacak Hoca / Müezzin Seçimi</> : '🕌 ' + panel.muezzin}</h3>
                <p className="text-xs opacity-75">
                  {lang === 'tr' ? <>Vakit girdiğinde ve ana ekrandaki Ezan Dinle düğmesinde okunacak hocayı buradan seçebilirsiniz.</> : panel.chooseVoice}
                </p>
              </div>
              <button
                type="button"
                onClick={() => playAdhanTrack(selectedAdhan.id)}
                className={`px-3.5 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 cursor-pointer ${
                  playingTrackId === selectedAdhan.id
                    ? 'bg-rose-600 text-white'
                    : 'bg-emerald-600 hover:bg-emerald-500 text-white'
                }`}
              >
                {playingTrackId === selectedAdhan.id ? (
                  <>
                    <Square className="w-3.5 h-3.5" />
                    <span>{lang === 'tr' ? <>Durdur</> : ui.stop}</span>
                  </>
                ) : (
                  <>
                    <Play className="w-3.5 h-3.5" />
                    <span>{lang === 'tr' ? <>Seçili Hocayı Dinle</> : panel.listenSelected}</span>
                  </>
                )}
              </button>
            </div>
            <select
              value={selectedAdhanId}
              onChange={(e) => setSelectedAdhanId(e.target.value)}
              className={`w-full rounded-2xl px-3.5 py-2.5 text-xs sm:text-sm font-bold border ${
                isSerene ? 'bg-white border-[#D4CCB8] text-[#12372A]' : 'bg-[#131314] border-[#444746] text-white'
              }`}
            >
              {ADHAN_TRACKS.map((t) => (
                <option key={t.id} value={t.id}>
                  {options.track(t).muezzin} — {options.country(t.country)} ({options.track(t).style})
                </option>
              ))}
            </select>
          </div>

          {/* İş Yeri / Sessiz / Tam Ezan Modu + Kerahet Alarmı */}
          <div
            className={`rounded-3xl p-6 border space-y-4 ${
              isSerene ? 'bg-[#FCFBF7] border-[#DDD6C7] text-[#1A2E25]' : 'bg-[#1e1f20] border-[#333538] text-white'
            }`}
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h3 className="font-bold text-base">
                  {lang === 'tr' ? <>🔔 İş Yeri Alarmı, Sessiz Mod &amp; Kerahet Vakti Uyarısı</> : '🔔 ' + panel.alarmHeading}
                </h3>
                <p className="text-xs opacity-75">
                  {lang === 'tr' ? <>İş yerinde veya toplantıda ezan sesi çalmadan nazik kısa alarm ya da tamamen sessiz bildirim kullanabilirsiniz.</> : panel.workDetail}
                </p>
              </div>
              <button
                type="button"
                onClick={() => playGentleWorkChime(workAlarmTone)}
                className="px-3.5 py-2 rounded-xl text-xs font-bold bg-emerald-600 hover:bg-emerald-500 text-white cursor-pointer"
              >
                {lang === 'tr' ? <>🔔 İş Yeri Alarmını Test Et</> : '🔔 ' + panel.testTone}
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              {(
                [
                  {
                    id: 'adhan' as EzanSoundMode,
                    title: (lang === 'tr' ? '🕌 Tam Ezan Oku' : '🕌 ' + homeText.voice),
                    desc: (lang === 'tr' ? 'Vakit girince seçili müezzinin ezanını sesli olarak okur.' : panel.fullAlert),
                  },
                  {
                    id: 'chime' as EzanSoundMode,
                    title: (lang === 'tr' ? '🔔 İş Yeri Alarmı (Kısa Nazik Zil)' : '🔔 ' + homeText.chime),
                    desc: (lang === 'tr' ? 'Ezan sesi çalmaz; ofiste rahatsız etmeyen 2 notalı kısa bir alarm ve bildirim verir.' : homeText.chimeDetail),
                  },
                  {
                    id: 'silent' as EzanSoundMode,
                    title: (lang === 'tr' ? '🔇 Tamamen Sessiz / Titreşim' : '🔇 ' + homeText.silent),
                    desc: (lang === 'tr' ? 'Hiç ses çıkarmaz; toplantı ve iş ortamında sadece sessiz bildirim ve kısa titreşim verir.' : homeText.silentDetail),
                  },
                ] as const
              ).map((m) => (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => {
                    handleRequestNotifications();
                    setSoundMode(m.id);
                    if (m.id === 'chime') playGentleWorkChime(workAlarmTone);
                  }}
                  className={`text-left p-4 rounded-2xl border transition-all cursor-pointer ${
                    soundMode === m.id
                      ? isSerene
                        ? 'bg-[#12372A] text-white border-[#12372A] shadow'
                        : 'bg-[#8ab4f8] text-slate-950 border-[#8ab4f8] shadow'
                      : isSerene
                      ? 'bg-white border-[#DDD6C7]'
                      : 'bg-[#131314] border-[#333538]'
                  }`}
                >
                  <div className="font-extrabold text-sm">{m.title}</div>
                  <div className="text-[11px] opacity-80 mt-1">{m.desc}</div>
                </button>
              ))}
            </div>

            {/* MÜEZZİN VE EZAN ÖRNEKLERİ (TÜRKİYE • MISIR — DURDURANA KADAR ÇALAR) */}
            <div
              className={`rounded-2xl p-4 sm:p-5 border space-y-4 ${
                isSerene ? 'bg-white border-[#DDD6C7]' : 'bg-[#131314] border-[#333538]'
              }`}
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h4 className="font-extrabold text-sm">
                    {lang === 'tr' ? <>🎙️ İmam / Müezzin ve Ezan Örnekleri (Türkiye • Mısır)</> : '🎙️ ' + panel.samples}
                  </h4>
                  <p className="text-[11px] opacity-75 mt-0.5">
                    {lang === 'tr' ? <>İstediğiniz imamın ezan örneğini dinleyin — siz <strong>Durdur</strong> tuşuna basana kadar kesintisiz çalar.</> : panel.samplesInfo}
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  {playingTrackId && (
                    <button
                      type="button"
                      onClick={stopAdhanTrack}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-extrabold bg-rose-600 hover:bg-rose-500 text-white cursor-pointer"
                    >
                      <Square className="w-3.5 h-3.5" />
                      <span>{lang === 'tr' ? <>Ezanı Durdur</> : ui.stopAdhan}</span>
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => setSubView('ezanlar')}
                    className={`px-3 py-1.5 rounded-xl text-xs font-bold border cursor-pointer ${
                      isSerene ? 'bg-[#FCFBF7] border-[#C5A059] text-[#12372A]' : 'bg-[#1e1f20] border-[#444746] text-[#8ab4f8]'
                    }`}
                  >
                    {lang === 'tr' ? <>Her Vakte Ayrı Müezzin →</> : ui.perPrayerMuezzinTitle + ' →'}
                  </button>
                </div>
              </div>

              <div className="space-y-3">
                {(['Türkiye', 'Mısır'] as const).map((country) => {
                  const flag = country === 'Türkiye' ? '🇹🇷' : '🇪🇬';
                  const countryTracks = ADHAN_TRACKS.filter((t) => t.country === country);
                  return (
                    <div key={`inline-${country}`} className="space-y-2">
                      <div className={`text-[11px] font-extrabold uppercase tracking-wider ${isSerene ? 'text-[#8A611C]' : 'text-[#8ab4f8]'}`}>
                        {flag} {options.country(country)} ({countryTracks.length})
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                        {countryTracks.map((track) => {
                          const isSelected = selectedAdhanId === track.id;
                          const isPlaying = playingTrackId === track.id;
                          return (
                            <div
                              key={`inline-track-${track.id}`}
                              className={`rounded-2xl p-3.5 border flex flex-col justify-between gap-2.5 transition-all ${
                                isSelected
                                  ? isSerene
                                    ? 'bg-[#E9F3EC] border-[#14533C] text-[#12372A] shadow-sm'
                                    : 'bg-[#8ab4f8]/15 border-[#8ab4f8] text-white shadow-sm'
                                  : isSerene
                                  ? 'bg-[#FCFBF7] border-[#DDD6C7] text-[#1A2E25]'
                                  : 'bg-[#1e1f20] border-[#333538] text-white'
                              }`}
                            >
                              <div className="flex items-start justify-between gap-2">
                                <div className="min-w-0">
                                  <div className="font-bold text-xs sm:text-sm leading-snug">{options.track(track).muezzin}</div>
                                  <div className="text-[11px] opacity-75 mt-0.5">{options.track(track).style}</div>
                                </div>
                                {isSelected && (
                                  <span className="px-2 py-0.5 rounded-full text-[10px] font-extrabold bg-emerald-600 text-white shrink-0">
                                    {lang === 'tr' ? <>✓ Seçili</> : '✓ ' + ui.selectedBadge}
                                  </span>
                                )}
                              </div>
                              <div className="flex items-center gap-2">
                                <button
                                  type="button"
                                  onClick={() => playAdhanTrack(track.id)}
                                  className={`flex-1 py-1.5 px-3 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 cursor-pointer transition-colors ${
                                    isPlaying
                                      ? 'bg-rose-600 hover:bg-rose-500 text-white'
                                      : isSerene
                                      ? 'bg-[#12372A] text-white hover:opacity-90'
                                      : 'bg-[#282a2c] hover:bg-[#333538] text-white'
                                  }`}
                                >
                                  {isPlaying ? <Square className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                                  <span>{isPlaying ? ui.stop : ui.previewPlay}</span>
                                </button>
                                <button
                                  type="button"
                                  onClick={() => {
                                    setSelectedAdhanId(track.id);
                                    setSoundMode('adhan');
                                  }}
                                  disabled={isSelected && soundMode === 'adhan'}
                                  className={`py-1.5 px-3 rounded-xl text-xs font-bold border cursor-pointer disabled:opacity-50 ${
                                    isSerene
                                      ? 'bg-white border-[#C5A059] text-[#12372A]'
                                      : 'bg-[#131314] border-[#444746] text-[#8ab4f8]'
                                  }`}
                                >
                                  {isSelected && soundMode === 'adhan' ? ui.defaultBadge : (lang==='tr' ? 'Bunu Seç' : panel.select)}
                                </button>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* İŞ YERİ ALARM SESİ ÖRNEKLERİ (EZAN ÇALMADAN NAZİK UYARI SEÇİMİ) */}
            <div
              className={`rounded-2xl p-4 sm:p-5 border space-y-3 ${
                soundMode === 'chime'
                  ? isSerene
                    ? 'bg-[#E9F3EC]/70 border-[#14533C]'
                    : 'bg-[#8ab4f8]/10 border-[#8ab4f8]/60'
                  : isSerene
                  ? 'bg-white border-[#DDD6C7]'
                  : 'bg-[#131314] border-[#333538]'
              }`}
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h4 className="font-extrabold text-sm">
                    {lang === 'tr' ? <>🔔 İş Yeri / Ofis Alarm Sesi Örnekleri (Ezan Vakti Girince)</> : '🔔 ' + panel.tones}
                  </h4>
                  <p className="text-[11px] opacity-75 mt-0.5">
                    {lang === 'tr' ? <>İş yerinde ezan okunmasını istemeyenler için 6 farklı nazik uyarı sesi — tıklayıp dinleyin, hoşunuza gideni seçin.</> : panel.tonesInfo}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    handleRequestNotifications();
                    setSoundMode('chime');
                    playGentleWorkChime(workAlarmTone);
                  }}
                  className="px-3 py-1.5 rounded-xl text-xs font-bold bg-emerald-600 hover:bg-emerald-500 text-white cursor-pointer"
                >
                  {lang === 'tr' ? <>▶ Seçili Alarmı Dinle</> : '▶ ' + panel.playTone}
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
                {WORK_ALARM_TONES.map((tone) => {
                  const isPicked = workAlarmTone === tone.id;
                  return (
                    <div
                      key={`work-tone-${tone.id}`}
                      className={`rounded-2xl p-3 border flex flex-col justify-between gap-2 transition-all ${
                        isPicked
                          ? isSerene
                            ? 'bg-[#12372A] text-white border-[#12372A] shadow-sm'
                            : 'bg-[#8ab4f8] text-slate-950 border-[#8ab4f8] shadow-sm'
                          : isSerene
                          ? 'bg-[#FCFBF7] border-[#DDD6C7] text-[#1A2E25]'
                          : 'bg-[#1e1f20] border-[#333538] text-white'
                      }`}
                    >
                      <div>
                        <div className="font-extrabold text-xs">{options.tone(tone).name}</div>
                        <div className="text-[11px] opacity-80 mt-0.5">{options.tone(tone).desc}</div>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => playGentleWorkChime(tone.id)}
                          className={`flex-1 py-1.5 px-2.5 rounded-xl text-[11px] font-bold flex items-center justify-center gap-1 cursor-pointer ${
                            isPicked
                              ? 'bg-white/20 hover:bg-white/30'
                              : isSerene
                              ? 'bg-white border border-[#DDD6C7] text-[#12372A]'
                              : 'bg-[#282a2c] text-white'
                          }`}
                        >
                          <Play className="w-3 h-3" />
                          <span>{lang === 'tr' ? <>Dinle</> : ui.previewPlay}</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            handleRequestNotifications();
                            setWorkAlarmTone(tone.id);
                            setSoundMode('chime');
                            playGentleWorkChime(tone.id);
                          }}
                          className={`py-1.5 px-2.5 rounded-xl text-[11px] font-bold cursor-pointer ${
                            isPicked
                              ? 'bg-emerald-500 text-white'
                              : isSerene
                              ? 'bg-[#12372A] text-white'
                              : 'bg-[#8ab4f8]/25 text-[#8ab4f8]'
                          }`}
                        >
                          {isPicked ? '✓ ' + ui.selectedBadge : (lang==='tr' ? 'Seç' : panel.select)}
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            <label
              className={`flex items-start space-x-2.5 p-3.5 rounded-2xl border text-xs cursor-pointer ${
                isSerene ? 'bg-white border-[#DDD6C7]' : 'bg-[#131314] border-[#333538]'
              }`}
            >
              <input
                type="checkbox"
                checked={bgNotificationsEnabled}
                onChange={(e) => {
                  if (e.target.checked) handleRequestNotifications();
                  setBgNotificationsEnabled(e.target.checked);
                }}
                className="accent-emerald-700 w-4 h-4 mt-0.5 shrink-0"
              />
              <div>
                <div className="font-bold">{lang === 'tr' ? <>🔔 Arka Plan Ezan Bildirimleri (Varsayılan: Açık)</> : '🔔 ' + homeText.background}</div>
                <div className="text-[11px] opacity-75 mt-0.5">
                  {lang === 'tr' ? <>Cihazınızda ekran kapalıyken çalışması için bildirim ve zamanlı alarm izinleri gerekir. Kapatmak için bu seçeneği kullanabilirsiniz.</> : homeText.check}
                </div>
              </div>
            </label>

            <div
              className={`p-3.5 rounded-2xl border space-y-3 ${
                isSerene ? 'bg-white border-[#DDD6C7]' : 'bg-[#131314] border-[#333538]'
              }`}
            >
              <label className="flex items-center space-x-2.5 text-xs font-bold cursor-pointer">
                <input
                  type="checkbox"
                  checked={kerahetAlert}
                  onChange={(e) => {
                    handleRequestNotifications();
                    setKerahetAlert(e.target.checked);
                  }}
                  className="accent-emerald-700 w-4 h-4 shrink-0"
                />
                <span>
                  {lang === 'tr' ? <>⚠️ Kerahet Vakti Girince Hatırlat (Güneş doğuşu +45 dk, öğle öncesi 45 dk ve akşam öncesi 45 dk — sessiz modda sadece bildirim verir)</> : '⚠️ ' + panel.karSummary}
                </span>
              </label>

              {kerahetAlert && (
                <div className="flex flex-wrap items-center gap-2 pt-1 pl-6">
                  <span className="text-[11px] font-bold opacity-80">{lang === 'tr' ? <>Kerahet Uyarı Sesi:</> : panel.karSound}</span>
                  <select
                    value={kerahetAlarmTone}
                    onChange={(e) => {
                      const nextTone = e.target.value as WorkAlarmToneId;
                      setKerahetAlarmTone(nextTone);
                      playGentleWorkChime(nextTone);
                    }}
                    className={`rounded-xl px-2.5 py-1.5 text-xs font-bold border focus:outline-none ${
                      isSerene ? 'bg-[#FCFBF7] border-[#D4CCB8] text-[#12372A]' : 'bg-[#1e1f20] border-[#444746] text-white'
                    }`}
                  >
                    {WORK_ALARM_TONES.map((t) => (
                      <option key={`kerahet-${t.id}`} value={t.id}>
                        {options.tone(t).name}
                      </option>
                    ))}
                  </select>
                  <button
                    type="button"
                    onClick={() => playGentleWorkChime(kerahetAlarmTone)}
                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl text-xs font-bold bg-amber-600 hover:bg-amber-500 text-white cursor-pointer"
                  >
                    <Play className="w-3 h-3" />
                    <span>{lang === 'tr' ? <>Kerahet Sesini Dinle</> : ui.previewPlay+' · '+panel.karSound}</span>
                  </button>
                </div>
              )}
            </div>

            {/* SEYAHATTE OTOMATİK KONUM ("FOLLOW ME") & NAMAZDAYIM (OTOMATİK SESSİZ) MODU */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              <label
                className={`flex items-start space-x-2.5 p-3.5 rounded-2xl border text-xs cursor-pointer ${
                  isSerene ? 'bg-white border-[#DDD6C7]' : 'bg-[#131314] border-[#333538]'
                }`}
              >
                <input
                  type="checkbox"
                  checked={autoFollowLocation}
                  onChange={(e) => setAutoFollowLocation(e.target.checked)}
                  className="accent-emerald-700 w-4 h-4 mt-0.5 shrink-0"
                />
                <div>
                  <div className="font-bold">🧭 {lang==='tr' ? 'Seyahatte Otomatik Konum (Follow Me)' : panel.travel}</div>
                  <div className="text-[11px] opacity-75 mt-0.5">
                    {lang === 'tr' ? <>Farklı bir şehre (&gt;15 km) gittiğinizde GPS ile şehri ve namaz vakitlerini otomatik günceller.</> : panel.travelDetail}
                  </div>
                </div>
              </label>

              <div
                className={`p-3.5 rounded-2xl border space-y-2 text-xs ${
                  isSerene ? 'bg-white border-[#DDD6C7]' : 'bg-[#131314] border-[#333538]'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <div className="font-bold">{lang === 'tr' ? <>🕌 Namazdayım (Otomatik Sessiz Mod)</> : '🕌 ' + panel.quiet}</div>
                  {quietUntilTs > now.getTime() ? (
                    <button
                      type="button"
                      onClick={() => setQuietUntilTs(0)}
                      className="px-2.5 py-1 rounded-lg text-[11px] font-extrabold bg-rose-600 text-white cursor-pointer"
                    >
                      {lang==='tr' ? 'Sessizi Kapat' : panel.unmute} ({Math.ceil((quietUntilTs - now.getTime()) / 60000)} {minuteUnit})
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={() => {
                        stopAdhanTrack();
                        stopAllAudio();
                        setQuietUntilTs(Date.now() + (prayerQuietModeMin || 20) * 60 * 1000);
                      }}
                      className="px-2.5 py-1 rounded-lg text-[11px] font-bold bg-emerald-600 text-white cursor-pointer"
                    >
                      {lang === 'tr' ? <>Şimdi Başlat</> : panel.start}
                    </button>
                  )}
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-[11px] opacity-75">{lang === 'tr' ? <>Vakit girince sessiz süre:</> : panel.duration}</span>
                  <select
                    value={prayerQuietModeMin}
                    onChange={(e) => setPrayerQuietModeMin(Number(e.target.value))}
                    className={`rounded-xl px-2.5 py-1 text-xs font-bold border focus:outline-none ${
                      isSerene ? 'bg-[#FCFBF7] border-[#D4CCB8] text-[#12372A]' : 'bg-[#1e1f20] border-[#444746] text-white'
                    }`}
                  >
                    <option value={0}>{lang === 'tr' ? <>Kapalı</> : homeText.reminderOff}</option>
                    <option value={15}>{lang === 'tr' ? <>15 dakika</> : '15 ' + minuteUnit}</option>
                    <option value={20}>{lang === 'tr' ? <>20 dakika</> : '20 ' + minuteUnit}</option>
                    <option value={30}>{lang === 'tr' ? <>30 dakika</> : '30 ' + minuteUnit}</option>
                  </select>
                </div>
              </div>
            </div>
          </div>

          {/* Mezhep, Hesaplama Metodu ve Yüksek Enlem Ayarları */}
          <div
            className={`rounded-3xl p-6 border space-y-5 ${
              isSerene ? 'bg-[#FCFBF7] border-[#DDD6C7] text-[#1A2E25]' : 'bg-[#1e1f20] border-[#333538] text-white'
            }`}
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h3 className="font-bold text-base">{ui.calcSettingsTitle}</h3>
                <p className="text-xs opacity-75">
                  {lang === 'tr' ? <>Diyanet, Fazilet Takvimi, IGMG, ISNA ve diğer 14 kurumdan istediğinizi seçip dakika temkini ayarlayın.</> : panel.methodInfo}
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {/* Mezhep */}
              <div className="space-y-1.5">
                <label className="text-xs font-bold block">{ui.asrMethodLabel}</label>
                <div className="space-y-2">
                  {MADHHAB_OPTIONS.map((m) => (
                    <button
                      key={m.id}
                      type="button"
                      onClick={() => setMadhhab(m.id)}
                      className={`w-full text-left p-3 rounded-2xl border text-xs transition-all cursor-pointer ${
                        madhhab === m.id
                          ? isSerene
                            ? 'bg-[#12372A] text-white border-[#12372A]'
                            : 'bg-[#8ab4f8] text-slate-950 border-[#8ab4f8]'
                          : isSerene
                          ? 'bg-white border-[#DDD6C7]'
                          : 'bg-[#131314] border-[#333538]'
                      }`}
                    >
                      <div className="font-bold">{options.asr(m).name}</div>
                      <div className="text-[10px] opacity-80 mt-0.5">{options.asr(m).detail}</div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Hesaplama Metodu */}
              <div className="space-y-1.5">
                <label className="text-xs font-bold block">{ui.calcMethodLabel}</label>
                <select
                  value={method}
                  onChange={(e) => setMethod(e.target.value as CalcMethodId)}
                  className={`w-full rounded-2xl px-3.5 py-3 text-xs font-bold border focus:outline-none ${
                    isSerene ? 'bg-white border-[#D4CCB8] text-[#12372A]' : 'bg-[#131314] border-[#444746] text-white'
                  }`}
                >
                  {CALC_METHODS.map((cm) => (
                    <option key={cm.id} value={cm.id}>
                      {options.method(cm)}
                    </option>
                  ))}
                </select>
                <p className="text-[11px] opacity-75">
                  {options.methodNote(method) ||
                    'Türkiye için Diyanet veya Fazilet Takvimi, Avrupa için IGMG, Kanada/ABD için ISNA önerilir.'}
                </p>

                {/* Vakit Öncesi Hatırlatma */}
                <div className="pt-2 space-y-1">
                  <label className="text-xs font-bold block">{ui.preAlertLabel}</label>
                  <select
                    value={preAlertMin}
                    onChange={(e) => {
                      handleRequestNotifications();
                      setPreAlertMin(Number(e.target.value));
                    }}
                    className={`w-full rounded-2xl px-3 py-2.5 text-xs font-bold border focus:outline-none ${
                      isSerene ? 'bg-white border-[#D4CCB8] text-[#12372A]' : 'bg-[#131314] border-[#444746] text-white'
                    }`}
                  >
                    <option value={0}>{lang === 'tr' ? <>Kapalı (Sadece vakit girince uyar)</> : homeText.reminderOff}</option>
                    <option value={5}>{lang === 'tr' ? <>5 dakika önce hatırlat</> : homeText.before.replace('#', '5')}</option>
                    <option value={10}>{lang === 'tr' ? <>10 dakika önce hatırlat</> : homeText.before.replace('#', '10')}</option>
                    <option value={15}>{lang === 'tr' ? <>15 dakika önce hatırlat</> : homeText.before.replace('#', '15')}</option>
                    <option value={30}>{lang === 'tr' ? <>30 dakika önce hatırlat (Sahur / Hazırlık)</> : homeText.before.replace('#', '30')}</option>
                    <option value={45}>{lang === 'tr' ? <>45 dakika önce hatırlat (Kerahet öncesi)</> : homeText.before.replace('#', '45')}</option>
                  </select>
                </div>
              </div>

              {/* Yüksek Enlem */}
              <div className="space-y-1.5">
                <label className="text-xs font-bold block">{lang === 'tr' ? <>Yüksek Enlem Kuralı (Kanada / Kuzey Avrupa)</> : homeText.high}</label>
                <select
                  value={highLat}
                  onChange={(e) => setHighLat(e.target.value as HighLatRuleId)}
                  className={`w-full rounded-2xl px-3.5 py-3 text-xs font-bold border focus:outline-none ${
                    isSerene ? 'bg-white border-[#D4CCB8] text-[#12372A]' : 'bg-[#131314] border-[#444746] text-white'
                  }`}
                >
                  {HIGH_LAT_OPTIONS.map((hl) => (
                    <option key={hl.id} value={hl.id}>
                      {options.high(hl)}
                    </option>
                  ))}
                </select>
                <p className="text-[11px] opacity-70">
                  {lang === 'tr' ? <>Yaz aylarında gecelerin çok kısaldığı yüksek enlem şehirlerinde imsak ve yatsı vakitlerini doğru hesaplar.</> : panel.highInfo}

                </p>
              </div>
            </div>

            {/* Vakit Bazlı Manuel Dakika / Temkin İnce Ayarı (-30..+30 dk) */}
            <div
              className={`p-4 rounded-2xl border space-y-3 ${
                isSerene ? 'bg-white border-[#DDD6C7]' : 'bg-[#131314] border-[#333538]'
              }`}
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center space-x-2">
                  <SlidersHorizontal className="w-4 h-4 text-emerald-600" />
                  <div>
                    <div className="text-xs font-extrabold">
                      {ui.manualOffsetTitle}
                    </div>
                    <div className="text-[11px] opacity-70">
                      {lang === 'tr' ? <>Kendi caminizin veya yerel takviminizin saatine göre her vakti 1’er dakika ince ayarlayabilirsiniz.</> : panel.minuteAdjust}
                    </div>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setManualOffsets(DEFAULT_OFFSETS)}
                  className="text-[11px] font-bold underline opacity-75 hover:opacity-100 cursor-pointer"
                >
                  {lang === 'tr' ? <>Tümünü Sıfırla</> : panel.reset}
                </button>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2">
                {PRAYER_META.map((pm) => {
                  const val = manualOffsets[pm.key] || 0;
                  return (
                    <div
                      key={`offset-${pm.key}`}
                      className={`rounded-xl p-2 border text-center space-y-1.5 ${
                        isSerene ? 'bg-[#FAF7F0] border-[#E4DCC8]' : 'bg-[#1e1f20] border-[#333538]'
                      }`}
                    >
                      <div className="text-[11px] font-bold truncate">{prayerLabels[pm.key]}</div>
                      <div className="flex items-center justify-center space-x-1.5">
                        <button
                          type="button"
                          onClick={() =>
                            setManualOffsets((prev) => ({
                              ...prev,
                              [pm.key]: Math.max(-30, (prev[pm.key] || 0) - 1),
                            }))
                          }
                          className="w-6 h-6 rounded-lg bg-current/10 font-black text-xs cursor-pointer"
                        >
                          -
                        </button>
                        <span className="text-xs font-mono font-extrabold w-10">
                          {val > 0 ? `+${val}` : val} {minuteUnit}
                        </span>
                        <button
                          type="button"
                          onClick={() =>
                            setManualOffsets((prev) => ({
                              ...prev,
                              [pm.key]: Math.min(30, (prev[pm.key] || 0) + 1),
                            }))
                          }
                          className="w-6 h-6 rounded-lg bg-current/10 font-black text-xs cursor-pointer"
                        >
                          +
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Kerahat Vakitleri Bilgilendirmesi */}
            <div
              className={`p-4 rounded-2xl border text-xs space-y-1 ${
                isSerene ? 'bg-[#F4F1E8] border-[#E0D8C8] text-[#354B41]' : 'bg-[#131314] border-[#333538] text-[#c4c7c5]'
              }`}
            >
              {lang === 'tr' ? <><strong className={isSerene ? 'text-[#12372A]' : 'text-white'}>Kerahat Vakitleri Notu:</strong>{' '} Güneş doğduktan sonra yaklaşık 45 dakika, öğle namazından önce (istivâ/zeval) yaklaşık 45 dakika ve güneş batmadan önce yaklaşık 45 dakika kerahat vaktidir (ikindi namazının farzı o gün kılınmamışsa güneş batmadan önce kılınabilir).</> : <><strong>{homeText.karahat}</strong> {panel.karNote}</>}



            </div>
          </div>
        </div>
      )}

      {/* SEKME 2: 6 FARKLI GERÇEK EZAN OKUNUŞU (TÜRKİYE, MISIR) */}
      {subView === 'ezanlar' && (
        <div className="space-y-5">
          <div>
            <h3 className={`text-xl font-bold ${isSerene ? 'text-[#12372A]' : 'text-white'}`}>
              {lang === 'tr' ? <>6 Farklı Gerçek Ezan Okunuşu</> : panel.six}
            </h3>
            <p className="text-xs opacity-75">
              {lang === 'tr' ? <>Türkiye’den 4 (Hafız Muhsin Kara’nın 2 farklı makamı dahil) ve Mısır’dan 2 gerçek ezan kaydı — çevrimdışı ve anında çalışır. Dilediğinizi dinleyin, varsayılan yapın veya her vakte ayrı müezzin atayın.</> : panel.sixInfo}

            </p>
          </div>

          {/* HER VAKTE AYRI MÜEZZİN / MAKAM SEÇİMİ */}
          <div
            className={`rounded-3xl p-5 border space-y-3 ${
              isSerene ? 'bg-[#FCFBF7] border-[#DDD6C7] text-[#1A2E25]' : 'bg-[#1e1f20] border-[#333538] text-white'
            }`}
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h4 className="font-extrabold text-sm">{ui.perPrayerMuezzinTitle}</h4>
                <p className="text-[11px] opacity-75">
                  {lang === 'tr' ? <>İsterseniz Sabah, Öğle, İkindi, Akşam ve Yatsı vakitlerinde farklı müezzinlerin ezan okumasını seçebilirsiniz.</> : panel.assign}
                </p>
              </div>
              {Object.keys(perPrayerTracks).length > 0 && (
                <button
                  type="button"
                  onClick={() => setPerPrayerTracks({})}
                  className="text-[11px] font-bold underline opacity-75 hover:opacity-100 cursor-pointer"
                >
                  {lang === 'tr' ? <>Hepsini Varsayılana Döndür</> : panel.restore}
                </button>
              )}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-2.5">
              {PRAYER_META.filter((p) => p.hasAdhan).map((pm) => (
                <label key={`per-${pm.key}`} className="space-y-1 text-[11px] font-bold block">
                  <span>{prayerLabels[pm.key]}</span>
                  <select
                    value={perPrayerTracks[pm.key] || ''}
                    onChange={(e) => {
                      const val = e.target.value;
                      setPerPrayerTracks((prev) => {
                        const next = { ...prev };
                        if (!val) delete next[pm.key];
                        else next[pm.key] = val;
                        return next;
                      });
                    }}
                    className={`w-full rounded-xl px-2.5 py-2 text-xs font-semibold border focus:outline-none ${
                      isSerene ? 'bg-white border-[#D4CCB8] text-[#12372A]' : 'bg-[#131314] border-[#444746] text-white'
                    }`}
                  >
                    <option value="">{ui.defaultBadge} ({options.track(selectedAdhan).muezzin.split('—')[0].trim()})</option>
                    {ADHAN_TRACKS.map((tr) => (
                      <option key={tr.id} value={tr.id}>
                        {options.track(tr).muezzin}
                      </option>
                    ))}
                  </select>
                </label>
              ))}
            </div>
          </div>

          {(['Türkiye', 'Mısır'] as const).map((country) => {
            const countryTracks = ADHAN_TRACKS.filter((t) => t.country === country);
            return (
            <div key={country} className="space-y-2.5">
              <h4
                className={`text-xs font-extrabold uppercase tracking-wider ${
                  isSerene ? 'text-[#8A611C]' : 'text-[#8ab4f8]'
                }`}
              >
                {options.country(country)} · {lang==='tr' ? 'Ezan kayıtları' : homeText.voice} ({countryTracks.length})
              </h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {countryTracks.map((track) => {
                  const isSelected = selectedAdhanId === track.id;
                  const isPlaying = playingTrackId === track.id;
                  return (
                    <div
                      key={track.id}
                      className={`rounded-3xl p-5 border flex flex-col justify-between space-y-4 transition-all ${
                        isSelected
                          ? isSerene
                            ? 'bg-[#E9F3EC] border-[#14533C] text-[#12372A] shadow'
                            : 'bg-[#8ab4f8]/15 border-[#8ab4f8] text-white shadow'
                          : isSerene
                          ? 'bg-[#FCFBF7] border-[#DDD6C7] text-[#1A2E25]'
                          : 'bg-[#1e1f20] border-[#333538] text-white'
                      }`}
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <div className="font-bold text-base">{options.track(track).muezzin}</div>
                          <div className="text-xs opacity-80">{options.track(track).style}</div>
                          <div className="text-[11px] opacity-65 mt-0.5">{options.track(track).location}</div>
                        </div>
                        {isSelected && (
                          <span className="px-2.5 py-1 rounded-full text-[10px] font-bold bg-emerald-600 text-white flex items-center space-x-1 shrink-0">
                            <Check className="w-3 h-3" />
                            <span>{lang === 'tr' ? <>Seçili</> : ui.selectedBadge}</span>
                          </span>
                        )}
                      </div>

                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => playAdhanTrack(track.id)}
                          className={`flex-1 py-2 px-3 rounded-xl text-xs font-bold flex items-center justify-center space-x-1.5 cursor-pointer ${
                            isPlaying
                              ? 'bg-rose-600 text-white'
                              : isSerene
                              ? 'bg-[#12372A] text-white'
                              : 'bg-[#282a2c] hover:bg-[#333538] text-white'
                          }`}
                        >
                          {isPlaying ? <Square className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                          <span>{isPlaying ? ui.stop : ui.previewPlay}</span>
                        </button>

                        <button
                          type="button"
                          onClick={() => setSelectedAdhanId(track.id)}
                          disabled={isSelected}
                          className={`py-2 px-4 rounded-xl text-xs font-bold border cursor-pointer disabled:opacity-50 ${
                            isSerene
                              ? 'bg-white border-[#C5A059] text-[#12372A]'
                              : 'bg-[#131314] border-[#444746] text-[#8ab4f8]'
                          }`}
                        >
                          {isSelected ? ui.defaultBadge : ui.setDefaultAdhan}
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
            );
          })}
        </div>
      )}

      {/* SEKME 3: EZAN DUASI & EZAN ADABI */}
      {subView === 'dua' && (
        <div className="space-y-5">
          <div
            className={`rounded-3xl p-6 border space-y-4 ${
              isSerene ? 'bg-[#FCFBF7] border-[#DDD6C7] text-[#1A2E25]' : 'bg-[#1e1f20] border-[#333538] text-white'
            }`}
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-sky-700/15 text-sky-900 border border-sky-700/25 dark:bg-sky-400/20 dark:text-sky-200 dark:border-sky-400/35">
                  {lang==='tr' ? 'Sahih Hadis' : libraryLabel(lang,'Hadisler')} • {ezanDuasi.source}
                </span>
                <h3 className="text-xl font-extrabold mt-2">{ezanDuasi.title}</h3>
              </div>
            </div>

            <div
              dir="rtl"
              className={`font-arabic text-right px-3.5 py-2.5 rounded-xl border leading-relaxed ${
                fontScale === 'xl' ? 'text-lg' : fontScale === 'lg' ? 'text-base' : 'text-[15px]'
              } ${
                isSerene ? 'bg-[#EFF5F0] border-[#D3E3D8] text-[#12372A]' : 'bg-[#131314] border-[#333538] text-[#8ab4f8]'
              }`}
            >
              {ezanDuasi.arabicText}
            </div>

            <div className="space-y-1">
              <div className="text-[10px] font-bold uppercase tracking-wider opacity-70">{lang === 'tr' ? <>Türkçe Okunuşu</> : panel.translit}</div>
              <p className="text-sm italic opacity-90">{ezanDuasi.transliteration}</p>
            </div>

            <div className="space-y-1">
              <div className="text-[10px] font-bold uppercase tracking-wider opacity-70">{lang === 'tr' ? <>Türkçe Anlamı</> : panel.meaning}</div>
              <p className="text-sm leading-relaxed">{ezanDuasi.translation}</p>
            </div>

            <div className="flex flex-wrap gap-2 pt-2">
              <button
                type="button"
                onClick={() => {
                  stopAdhanTrack();
                  if (duaAudioMode === 'ar') {
                    stopAllAudio();
                    setDuaAudioMode(null);
                  } else {
                    setDuaAudioMode('ar');
                    playDuaAudio({
                      duaId: ezanDuasi.id,
                      mode: 'ar',
                      text: ezanDuasi.arabicText,
                      onEnd: () => setDuaAudioMode(null),
                    });
                  }
                }}
                className={`px-3.5 py-2 rounded-xl text-xs font-bold flex items-center space-x-1.5 cursor-pointer ${
                  duaAudioMode === 'ar'
                    ? 'bg-emerald-600 text-white'
                    : isSerene
                    ? 'bg-[#EFECE3] text-[#12372A]'
                    : 'bg-[#282a2c] text-white'
                }`}
              >
                {duaAudioMode === 'ar' ? <Square className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5" />}
                <span>{duaAudioMode === 'ar' ? ui.stop : (lang==='tr' ? 'Arapça Dinle' : homeText.arVoice)}</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  stopAdhanTrack();
                  if (duaAudioMode === 'tr') {
                    stopAllAudio();
                    setDuaAudioMode(null);
                  } else {
                    setDuaAudioMode('tr');
                    playDuaAudio({
                      duaId: ezanDuasi.id,
                      mode: 'tr',
                      text: turkishAdhanPrayer.translation,
                      onEnd: () => setDuaAudioMode(null),
                    });
                  }
                }}
                className={`px-3.5 py-2 rounded-xl text-xs font-bold flex items-center space-x-1.5 cursor-pointer ${
                  duaAudioMode === 'tr'
                    ? 'bg-emerald-600 text-white'
                    : isSerene
                    ? 'bg-[#EFECE3] text-[#12372A]'
                    : 'bg-[#282a2c] text-white'
                }`}
              >
                {duaAudioMode === 'tr' ? <Square className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5" />}
                <span>{duaAudioMode === 'tr' ? ui.stop : (lang==='tr' ? 'Türkçe Dinle' : homeText.trVoice)}</span>
              </button>

              <button
                type="button"
                onClick={() => openWhatsAppShare(ezanDuasi)}
                className="px-3.5 py-2 rounded-xl text-xs font-bold bg-emerald-600 text-white flex items-center space-x-1.5 cursor-pointer"
              >
                <Share2 className="w-3.5 h-3.5" />
                <span>{getShareLabels(lang).whatsapp}</span>
              </button>
            </div>
          </div>

          <div
            className={`rounded-3xl p-6 border space-y-3 ${
              isSerene ? 'bg-[#F8F4EA] border-[#DFD4BC] text-[#1A2E25]' : 'bg-[#1e1f20] border-[#333538] text-[#e3e3e3]'
            }`}
          >
            <h4 className="font-bold text-base">{lang === 'tr' ? <>Ezanı Dinleme ve İcabet Etme Adabı</> : panel.adab}</h4>
            <ul className="list-disc pl-5 space-y-1.5 text-xs leading-relaxed opacity-90">
              {(lang==='tr' ? EZAN_ADABI_NOTES : panel.etiquette).map((note, idx) => (
                <li key={idx}>{note}</li>
              ))}
            </ul>
          </div>
        </div>
      )}

      {/* SEKME 4: 30 GÜNLÜK İMSAKİYE */}
      {subView === 'imsakiye' && (
        <div
          className={`rounded-3xl p-5 border overflow-x-auto ${
            isSerene ? 'bg-[#FCFBF7] border-[#DDD6C7] text-[#1A2E25]' : 'bg-[#1e1f20] border-[#333538] text-white'
          }`}
        >
          <div className="mb-4">
            <h3 className="font-bold text-lg">
              {options.cityName(city.name)} — {lang==='tr' ? '30 Günlük İmsakiye ve Namaz Vakitleri' : ui.tabImsakiye}
            </h3>
            <p className="text-xs opacity-70">
              {lang==='tr' ? CALC_METHODS.find((m) => m.id === method)?.name : options.methods[method]} •{' '}
              {madhhab === 'Hanafi' ? getShareLabels(lang).hanafi : getShareLabels(lang).shafii} • {lang==='tr' ? 'Saat Dilimi' : panel.zone} · {city.timeZone}
            </p>
          </div>
          <table className="w-full text-xs text-left border-collapse">
            <thead>
              <tr className="border-b border-current/15 opacity-75">
                <th className="py-2 pr-3">#</th>
                <th className="py-2 px-2">{ui.prayerFajr}</th>
                <th className="py-2 px-2">{ui.prayerSunrise}</th>
                <th className="py-2 px-2">{ui.prayerDhuhr}</th>
                <th className="py-2 px-2">{ui.prayerAsr}</th>
                <th className="py-2 px-2">{ui.prayerMaghrib}</th>
                <th className="py-2 pl-2">{ui.prayerIsha}</th>
              </tr>
            </thead>
            <tbody>
              {monthlySchedule.map((row, idx) => (
                <tr
                  key={idx}
                  className={`border-b border-current/10 ${
                    idx === 0
                      ? isSerene
                        ? 'bg-[#E9F3EC] font-bold text-[#12372A]'
                        : 'bg-[#8ab4f8]/15 font-bold'
                      : ''
                  }`}
                >
                  <td className="py-2 pr-3 whitespace-nowrap">{row.dateLabel}</td>
                  <td className="py-2 px-2 font-mono">{row.fajr}</td>
                  <td className="py-2 px-2 font-mono">{row.sunrise}</td>
                  <td className="py-2 px-2 font-mono">{row.dhuhr}</td>
                  <td className="py-2 px-2 font-mono">{row.asr}</td>
                  <td className="py-2 px-2 font-mono">{row.maghrib}</td>
                  <td className="py-2 pl-2 font-mono">{row.isha}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* SEKME 6: YAKINDAKİ CAMİLER BULUCU */}
      {subView === 'camiler' && (
        <div
          className={`rounded-3xl p-6 border space-y-5 ${
            isSerene ? 'bg-[#FCFBF7] border-[#DDD6C7] text-[#1A2E25]' : 'bg-[#1e1f20] border-[#333538] text-white'
          }`}
        >
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h3 className="text-xl font-extrabold flex items-center space-x-2">
                <Building2 className="w-5 h-5 text-emerald-600" />
                <span>{ui.nearbyMosquesTitle}</span>
              </h3>
              <p className="text-xs opacity-75">
                {lang === 'tr' ? <>Konumunuza en yakın cami ve mescitleri mesafeye göre sıralar ve tek tıkla yol tarifi açar.</> : panel.near}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {[5, 8, 15, 25].map((km) => (
                <button
                  key={km}
                  type="button"
                  onClick={() => {
                    setMosqueRadiusKm(km);

                  }}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold border cursor-pointer ${
                    mosqueRadiusKm === km
                      ? isSerene
                        ? 'bg-[#12372A] text-white border-[#12372A]'
                        : 'bg-[#8ab4f8] text-slate-950 border-[#8ab4f8]'
                      : isSerene
                      ? 'bg-white border-[#DDD6C7]'
                      : 'bg-[#131314] border-[#333538]'
                  }`}
                >
                  {km} km
                </button>
              ))}
              <a
                href={mosqueOrigin ? `https://www.google.com/maps/search/mosque/@${mosqueOrigin.lat},${mosqueOrigin.lng},14z` : "https://www.google.com/maps/search/?api=1&query=mosque"}
                target="_blank"
                rel="noopener noreferrer"
                className="px-3.5 py-1.5 rounded-xl text-xs font-bold bg-emerald-600 hover:bg-emerald-500 text-white inline-flex items-center space-x-1.5"
              >
                <ExternalLink className="w-3.5 h-3.5" />
                <span>{ui.openGoogleMaps}</span>
              </a>
            </div>
          </div>

          {mosqueRadiusNote && !mosquesLoading && (
            <div className="px-3.5 py-2 rounded-xl text-[11px] font-semibold bg-amber-500/15 text-amber-700 dark:text-amber-300 border border-amber-500/30">
              ℹ️ {mosqueRadiusNote}
            </div>
          )}

          {mosquesLoading ? (
            <div className="py-10 flex flex-col items-center justify-center space-y-2">
              <Loader2 className="w-7 h-7 animate-spin text-emerald-600" />
              <div className="text-xs font-bold opacity-80">
                {ui.nearbyMosquesTitle} ({mosqueRadiusKm} km)…
              </div>
            </div>
          ) : mosquesError ? (
            <div className="p-5 rounded-2xl border border-current/15 text-center space-y-3">
              <p className="text-xs opacity-85">{mosquesError}</p>
              <button
                type="button"
                onClick={() => fetchNearbyMosques(mosqueRadiusKm)}
                className="px-4 py-2 rounded-xl text-xs font-bold bg-emerald-600 text-white cursor-pointer"
              >
                {lang==='tr' ? 'Tekrar Ara' : panel.again}
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {mosques.map((m) => (
                <div
                  key={m.id}
                  className={`rounded-2xl p-4 border flex flex-col justify-between gap-3 ${
                    isSerene ? 'bg-white border-[#E4DCCA]' : 'bg-[#131314] border-[#333538]'
                  }`}
                >
                  <div className="min-w-0 space-y-1">
                    <div className="font-extrabold text-sm leading-snug break-words">{m.name}</div>
                    <div className="text-[11px] opacity-75 leading-snug line-clamp-2">{m.address}</div>
                  </div>
                  <div className="flex items-center justify-between gap-2 pt-1 border-t border-current/10">
                    <div className="text-xs font-bold text-emerald-600">
                      📍 {m.distanceKm < 1 ? `${Math.round(m.distanceKm * 1000)} m` : `${m.distanceKm.toFixed(1)} km`}
                    </div>
                    <a
                      href={`https://www.google.com/maps/dir/?api=1&destination=${m.lat},${m.lng}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-3 py-1.5 rounded-xl text-xs font-bold bg-emerald-600 hover:bg-emerald-500 text-white shrink-0 inline-flex items-center space-x-1"
                    >
                      <Navigation className="w-3.5 h-3.5" />
                      <span>{ui.directions}</span>
                    </a>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {subView === 'kible' && <LiveQibla city={city.name} lat={city.lat} lon={city.lng} bearing={qiblaDeg} distance={kaabaKm} lang={lang} onLocation={handleDetectGps}/>}

      {/* AYET ARA / HADİS ARA / ELLE YAZ SEÇİCİ PENCERESİ */}
      <HomeVersePickerModal
        isOpen={verseEditorOpen}
        onClose={() => setVerseEditorOpen(false)}
        lang={lang}
        currentVerse={customHomeVerse}
        presets={HOME_VERSE_PRESETS}
        onSave={handleSaveHomeVerse}
      />

      {/* TELEFON WİDGET STÜDYOSU (CANLI ÖNİZLEME & KURULUM) */}
      <WidgetStudioModal
        open={widgetStudioOpen}
        onClose={() => setWidgetStudioOpen(false)}
        lang={lang}
        isSerene={isSerene}
        onEditVerse={openVerseEditor}
      />

    </div>
  );
};
