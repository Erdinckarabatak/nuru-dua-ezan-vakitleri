import { prayerSettings, localizedOptions } from './data/prayerSettings';
import { prayerHomeText } from './data/prayerHomeText';
import { libraryLabel } from './data/duaLibraryLabels';
import { getShareLabels } from './data/shareMessages';
import { LanguageContext } from './data/languageContext';
import { Capacitor } from '@capacitor/core';
import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowRight,
  ArrowUp,
  BookMarked,
  BookOpen,
  BookOpenCheck,
  Calendar,
  Check,
  Clock,
  Compass,
  Copy,
  Globe,
  GraduationCap,
  Grid,
  Heart,
  HeartHandshake,
  HelpCircle,
  Home,
  Layers,
  Library,
  ListChecks,
  Menu,
  Moon,
  NotebookPen,
  Palette,
  Plus,
  Scroll,
  Search,
  Send,
  Settings,
  Share2,
  Shield,
  ShieldCheck,
  Sparkles,
  Star,
  Sun,
  Tv,
  Type,
  Users,
  Volume2,
  X,
} from 'lucide-react';
import {
  CalculationMethod,
  Coordinates,
  Madhab,
  PrayerTimes,
} from 'adhan';
import {
  CALC_METHODS,
  CalcMethodId,
  HIGH_LAT_OPTIONS,
  HighLatRuleId,
  MADHHAB_OPTIONS,
  MadhhabId,
} from './data/adhanData';
import {
  EZAN_SETTINGS_EVENT,
  EzanSoundMode,
  loadEzanSharedSettings,
  playGentleWorkChime,
  saveEzanSharedSettings,
} from './utils/ezanSettings';
import { languages, LanguageCode, readAppLanguage, t } from './data/translations';
import { getUi, RTL_LANGUAGES } from './data/uiI18n';
import { getMissionNote } from './data/missionNote';
import { esmaulHusnaData } from './data/esmaData';
import { sacredDays } from './data/calendarData';
import { quranDuasCatalog } from './data/quranDuasData';
import { hadithDuasCatalog } from './data/hadithDuasData';
import { hisnDuasCatalog } from './data/hisnData';
import { allProphetDuasCatalog } from './data/allProphetDuasData';
import { greatImamsDuasCatalog } from './data/greatImamsDuasData';
import { kutubSitteDuasCatalog, kutubSource } from './data/kutubSitteDuasData';
import { virtuousSurahs, esmaRecipes } from './data/surahData';
import {
  APP_ETHICS_PRINCIPLES,
  SOURCE_KIND_LABELS,
  VERIFIED_NEW_DUAS,
} from './data/rehberDuasData';
import {
  buildUnifiedDeduplicatedCatalog,
  composeOfflineCustomDuaCard,
  getAppShareText,
  copyTextSafe,
  normalizeTurkish,
  openWhatsAppShare,
  shareAppNative,
  shareAppOnWhatsApp,
  smartSearchUnifiedDuas,
  UnifiedDua,
} from './utils/duaHub';
import { isNativePrayerAlarm, notifyPrayerConfigChanged, startNativePrayerSync, requestPrayerNotificationPermission } from './utils/nativePrayerAlarm';
import { EzanProgramPanel } from './components/EzanProgramPanel';
import { KaabaLivePanel } from './components/KaabaLivePanel';
import { ADHAN_TRACKS, availablePrayerTracks, detectInitialCityFromTimezone } from './data/adhanData';
import {
  APP_THEMES,
  AppThemeId,
  ARABIC_FONTS,
  ArabicFontId,
  getThemeDef,
  UI_FONTS,
  UiFontId,
} from './data/themesData';
import {
  ARABIC_DUA_VOICES,
  ARABIC_RECITERS,
  ArabicDuaVoiceId,
  ArabicReciterId,
  getSavedArabicDuaVoice,
  getSavedReciter,
  getSavedTurkishVoice,
  playDuaAudio,
  stopAllAudio,
  TURKISH_VOICES,
  TurkishVoiceId,
} from './utils/audioEngine';
import { AppTheme, DuaCard, FontScale } from './components/DuaCard';
import { IlmihalPanel } from './components/IlmihalPanel';
import { QuranReaderPanel } from './components/QuranReaderPanel';
import { QuranLearningPanel } from './components/QuranLearningPanel';
import { QuranStoriesPanel } from './components/QuranStoriesPanel';
import { EsmaRecipesPanel } from './components/EsmaRecipesPanel';
import { HadithHubPanel } from './components/HadithHubPanel';
import { APP_BUILD_NUMBER, APP_VERSION } from './version';
import { AndroidUpdate } from './components/AndroidUpdate';
import { IbadetToolsPanel, IbadetToolsTab } from './components/IbadetToolsPanel';
import { downloadUserBackupFile, restoreUserBackupFromJson } from './utils/backupRestore';
import {
  Categories20Panel,
  DailyPrayerPanel,
  GuidedDuaPanel,
  HanefiGuidePanel,
  JournalAndMemorizePanel,
  JournalEntry,
  KidsDuaPanel,
  LovedOnesDuaPanel,
  PersonalDuaProgramPanel,
  ReminderSchedule,
} from './components/RehberPanels';

type ActiveTab =
  | 'ezan'
  | 'quran-reader'
  | 'quran-learn'
  | 'kissalar'
  | 'hadith-hub'
  | 'ilmihal'
  | 'kaaba'
  | 'daily'
  | 'personal'
  | 'guided'
  | 'chat'
  | 'lovedones'
  | 'categories20'
  | 'search'
  | 'hanefi'
  | 'esma'
  | 'library'
  | 'kids'
  | 'tasbih'
  | 'kaza'
  | 'journal'
  | 'calendar'
  | 'favorites';

type LibrarySubTab =
  | 'quran'
  | 'hadith'
  | 'kutub'
  | 'imams'
  | 'prophets'
  | 'hisn'
  | 'ezkar'
  | 'surahs'
  | 'recipes';

const FONT_SCALES: FontScale[] = ['sm', 'md', 'lg', 'xl'];
const FONT_SCALE_LABELS: Record<FontScale, string> = {
  sm: 'Küçük',
  md: 'Normal',
  lg: 'Büyük',
  xl: 'Çok Büyük',
};

const TASBIH_PRESETS = [
  { label: 'Sübhânallâh', target: 33, meaning: 'Allah bütün noksan sıfatlardan uzaktır.' },
  { label: 'Elhamdülillâh', target: 33, meaning: 'Hamd yalnızca Allah’a mahsustur.' },
  { label: 'Allâhu Ekber', target: 33, meaning: 'Allah en büyüktür.' },
  { label: 'Estağfirullâh', target: 100, meaning: 'Allah’tan bağışlanma dilerim.' },
  { label: 'Lâ ilâhe illallâh', target: 100, meaning: 'Allah’tan başka ilah yoktur.' },
  { label: 'Allâhümme salli alâ Muhammed', target: 100, meaning: 'Peygamber Efendimize salavat.' },
];

export default function App() {
  const [lang, setLang] = useState<LanguageCode>(readAppLanguage);
  const ui = getUi(lang);
  const help = prayerSettings(lang);
  const localOptions = useMemo(() => localizedOptions(lang), [lang]);
  const copy = useMemo(() => prayerHomeText(lang), [lang]);
  const iosApp = Capacitor.getPlatform() === 'ios';
  const shareLabels = getShareLabels(lang);

  useEffect(() => {
    try {
      localStorage.setItem('nur_app_lang', lang);
      if (Capacitor.getPlatform() === 'ios') notifyPrayerConfigChanged();
    } catch {}
    if (typeof document !== 'undefined') {
      document.documentElement.lang = lang;
      document.documentElement.dir = RTL_LANGUAGES.has(lang) ? 'rtl' : 'ltr';
    }
  }, [lang]);
  const [activeTab, setActiveTab] = useState<ActiveTab>('ezan');
  const [lovedOccasionId, setLovedOccasionId] = useState<string>('cuma');
  const [sidebarOpen, setSidebarOpen] = useState<boolean>(() =>
    typeof window !== 'undefined' ? window.innerWidth >= 900 : true
  );
  const [themeId, setThemeId] = useState<AppThemeId>('serene');
  function cycleTheme() {
    setThemeId(current => {
      const index = APP_THEMES.findIndex(theme => theme.id === current);
      return APP_THEMES[(index + 1) % APP_THEMES.length].id;
    });
  }
  const [uiFont, setUiFont] = useState<UiFontId>('jakarta');
  const [arabicFont, setArabicFont] = useState<ArabicFontId>('amiri');
  const [normalFontScale, setFontScale] = useState<FontScale>('md');
  const [simpleMode,setSimpleMode] = useState(()=>localStorage.getItem('nur_simple_mode')==='true');
  const fontScale:FontScale = simpleMode?'xl':normalFontScale;
  useEffect(()=>{localStorage.setItem('nur_simple_mode',String(simpleMode));},[simpleMode]);
  const [arabicReciter, setArabicReciter] = useState<ArabicReciterId>(() => getSavedReciter());
  const [turkishVoice, setTurkishVoice] = useState<TurkishVoiceId>(() => getSavedTurkishVoice());
  const [arabicDuaVoice, setArabicDuaVoice] = useState<ArabicDuaVoiceId>(() => getSavedArabicDuaVoice());
  const [voiceTestState, setVoiceTestState] = useState<'idle' | 'loading-tr' | 'playing-tr' | 'loading-ar' | 'playing-ar'>('idle');
  const [bgServiceReady, setBgServiceReady] = useState<boolean>(false);

  // Modals
  const [showHelpModal, setShowHelpModal] = useState<boolean>(false);
  const [showSettingsModal, setShowSettingsModal] = useState<boolean>(false);
  const settingsScrollRef = useRef<HTMLDivElement | null>(null);
  const [showSettingsScrollTop, setShowSettingsScrollTop] = useState<boolean>(false);
  useEffect(() => {
    if (!showSettingsModal) setShowSettingsScrollTop(false);
  }, [showSettingsModal]);
  const [showShareAppModal, setShowShareAppModal] = useState<boolean>(false);
  const [showLangMenu, setShowLangMenu] = useState<boolean>(false);
  const [appLinkCopied, setAppLinkCopied] = useState<boolean>(false);
  const [showReviewThanks, setShowReviewThanks] = useState<boolean>(false);
  const [homeResetNonce, setHomeResetNonce] = useState<number>(0);
  const missionNote = getMissionNote(lang);

  // Ortak Ezan Vakti, Hesaplama Ölçüsü & İş Yeri / Sessiz Modu Ayarları (Ayarlar penceresi + Ezan paneli canlı senkronize)
  const [ezanCfg, setEzanCfg] = useState(() => loadEzanSharedSettings('Turkey'));
  useEffect(() => {
    const syncCfg = () => setEzanCfg(loadEzanSharedSettings('Turkey'));
    window.addEventListener(EZAN_SETTINGS_EVENT, syncCfg);
    return () => window.removeEventListener(EZAN_SETTINGS_EVENT, syncCfg);
  }, []);
  const updateEzanCfg = (partial: Partial<typeof ezanCfg>) => {
    setEzanCfg((prev) => ({ ...prev, ...partial }));
    saveEzanSharedSettings(partial);
  };

  const [quranInitialSurah, setQuranInitialSurah] = useState<number | null>(null);
  const contentScrollRef = useRef<HTMLDivElement | null>(null);
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    setShowScrollTop(false);
    if (contentScrollRef.current) {
      contentScrollRef.current.scrollTop = 0;
    }
  }, [activeTab]);

  // Yapay Zeka chat state (AI Dua • Gönülden Niyaz)
  const [chatMessages, setChatMessages] = useState<
    Array<{
      id: string;
      sender: 'user' | 'assistant';
      text: string;
      duaCard?: any;
      offlineMatches?: UnifiedDua[];
      sourceQuery?: string;
      timestamp: string;
    }>
  >([
    {
      id: 'm1',
      sender: 'assistant',
      text: 'Selamün aleyküm! Burası AI Dua Asistanı. İçinizden geçen derdi, şükrü veya niyeti kendi kelimelerinizle yazın (örneğin: “Migrenim var, başım çok ağrıyor”, “Bana huzurlu bir gece duası yaz” veya “Annem için şifa duası”). Size her seferinde farklı, samimi ve gönülden bir dua yazayım.',
      timestamp: 'Şimdi',
    },
  ]);
  const [promptInput, setPromptInput] = useState<string>('');
  const [isGenerating, setIsGenerating] = useState<boolean>(false);

  // Library subtab
  const [libraryTab, setLibraryTab] = useState<LibrarySubTab>('quran');
  const [surahSearch, setSurahSearch] = useState<string>('');
  const [playingSurahKey, setPlayingSurahKey] = useState<string | null>(null);

  // Search input & source filter
  const [searchQuery, setSearchQuery] = useState<string>('borç');
  const [searchSourceFilter, setSearchSourceFilter] = useState<'all' | 'quran' | 'hadith' | 'sahaba'>('all');

  // Tasbih
  const [tasbihCount, setTasbihCount] = useState<number>(0);
  const [currentDhikr, setCurrentDhikr] = useState<string>('Sübhânallâh');
  const [tasbihTarget, setTasbihTarget] = useState<number>(33);

  // Favorites
  const [favorites, setFavorites] = useState<string[]>(['qd-7', 'hd-1', 'rehber-sabah-1']);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  // Esma counts
  const [esmaCounts, setEsmaCounts] = useState<Record<number, number>>({});

  // Kişisel Dua Defteri & Ezberleme (Ezberleme önde)
  const [journal, setJournal] = useState<JournalEntry[]>([]);
  const [journalInitialMode, setJournalInitialMode] = useState<'journal' | 'memorize'>('memorize');
  const [memorizeDuaId, setMemorizeDuaId] = useState<string | null>(null);

  // Hatırlatma saatleri
  const [reminders, setReminders] = useState<ReminderSchedule>({
    sabah: '06:00',
    ogle: '13:00',
    aksam: '18:30',
    gece: '22:30',
    enabled: false,
  });

  const chatEndRef = useRef<HTMLDivElement>(null);

  const dict = t[lang] || t['tr'];
  const isRtl = lang === 'ar' || lang === 'ur';
  const activeThemeDef = useMemo(() => getThemeDef(themeId), [themeId]);
  const theme: AppTheme = activeThemeDef.isDark ? 'dark' : 'serene';
  const isSerene = !activeThemeDef.isDark;

  // Tekrarsız birleştirilmiş tüm dua havuzu
  const { all: allUnifiedDuas, rawById } = useMemo(
    () => buildUnifiedDeduplicatedCatalog(lang),
    [lang]
  );

  // LocalStorage yükleme
  useEffect(() => {
    try {
      const savedFavs = localStorage.getItem('nur_favs');
      if (savedFavs) setFavorites(JSON.parse(savedFavs));
      const savedTheme = localStorage.getItem('nur_theme') as AppThemeId | null;
      if (savedTheme && APP_THEMES.some((th) => th.id === savedTheme)) setThemeId(savedTheme);
      const savedUiFont = localStorage.getItem('nur_ui_font') as UiFontId | null;
      if (savedUiFont && UI_FONTS.some((f) => f.id === savedUiFont)) setUiFont(savedUiFont);
      const savedArFont = localStorage.getItem('nur_ar_font') as ArabicFontId | null;
      if (savedArFont && ARABIC_FONTS.some((f) => f.id === savedArFont)) setArabicFont(savedArFont);
      const savedFont = localStorage.getItem('nur_font') as FontScale | null;
      if (savedFont && FONT_SCALES.includes(savedFont)) setFontScale(savedFont);
      const savedJournal = localStorage.getItem('nur_journal');
      if (savedJournal) setJournal(JSON.parse(savedJournal));
      const savedReminders = localStorage.getItem('nur_reminders');
      if (savedReminders) setReminders(JSON.parse(savedReminders));
    } catch {
      // ignore malformed localStorage
    }
  }, []);

  // Seçili tema + Türkçe & Arapça yazı tiplerini kök CSS değişkenlerine anında uygula
  useEffect(() => {
    const root = document.documentElement;
    for (const [k, v] of Object.entries(activeThemeDef.vars)) {
      root.style.setProperty(k, v);
    }
    const uiStack = UI_FONTS.find((f) => f.id === uiFont)?.stack || UI_FONTS[0].stack;
    const arStack = ARABIC_FONTS.find((f) => f.id === arabicFont)?.stack || ARABIC_FONTS[0].stack;
    root.style.setProperty('--nur-clock-ink', activeThemeDef.isDark ? activeThemeDef.vars['--accent'] : activeThemeDef.vars['--hero-bg']);
    root.style.setProperty('--nur-menu-gold', activeThemeDef.id === 'fecr' ? '#E4C477' : activeThemeDef.isDark ? activeThemeDef.vars['--accent'] : '#E4C477');
    root.style.setProperty('--font-ui', uiStack);
    root.style.setProperty('--font-arabic', arStack);
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) metaTheme.setAttribute('content', activeThemeDef.vars['--bg-sidebar']);
  }, [activeThemeDef, uiFont, arabicFont]);

  useEffect(() => startNativePrayerSync(), []);

  // PWA Service Worker kaydı & Arka Plan Ezan Vakti İzleyici (uygulama başka sekmedeyken de çalışır)
  useEffect(() => {
    if (isNativePrayerAlarm()) return;
    if ('serviceWorker' in navigator) {
      navigator.serviceWorker
        .register('/sw.js')
        .then(() => setBgServiceReady(true))
        .catch(() => {});
    }

    const triggeredSet = new Set<string>();
    const checkBgPrayer = () => {
      try {
        const sharedCfg = loadEzanSharedSettings('Turkey');
        if (!sharedCfg.bgNotificationsEnabled) return;
        const city = JSON.parse(localStorage.getItem('nur_ezan_city') || 'null') || detectInitialCityFromTimezone();
        const methodKey = localStorage.getItem('nur_ezan_method') || city.recommendedMethod || 'Turkey';
        const madhhabKey = localStorage.getItem('nur_ezan_madhhab') || city.recommendedMadhhab || 'Hanafi';
        const savedAlerts = JSON.parse(
          localStorage.getItem('nur_ezan_alerts') ||
            '{"fajr":true,"dhuhr":true,"asr":true,"maghrib":true,"isha":true}'
        );
        const coords = new Coordinates(city.lat, city.lng);
        const params =
          methodKey === 'NorthAmerica'
            ? CalculationMethod.NorthAmerica()
            : methodKey === 'UmmAlQura'
            ? CalculationMethod.UmmAlQura()
            : methodKey === 'Egyptian'
            ? CalculationMethod.Egyptian()
            : methodKey === 'MuslimWorldLeague'
            ? CalculationMethod.MuslimWorldLeague()
            : CalculationMethod.Turkey();
        params.madhab = madhhabKey === 'Shafi' ? Madhab.Shafi : Madhab.Hanafi;
        const now = new Date();
        const pt = new PrayerTimes(coords, now, params);
        const map: Array<{ key: 'fajr' | 'dhuhr' | 'asr' | 'maghrib' | 'isha'; label: string }> = [
          { key: 'fajr', label: 'İmsak / Sabah' },
          { key: 'dhuhr', label: 'Öğle' },
          { key: 'asr', label: 'İkindi' },
          { key: 'maghrib', label: 'Akşam' },
          { key: 'isha', label: 'Yatsı' },
        ];
        for (const item of map) {
          if (!savedAlerts[item.key]) continue;
          const diff = now.getTime() - pt[item.key].getTime();
          const trigKey = `${now.toDateString()}-${item.key}`;
          if (diff >= 0 && diff < 25000 && !triggeredSet.has(trigKey)) {
            triggeredSet.add(trigKey);
            const title = `🕌 ${item.label} Ezan Vakti Girdi — ${city.name}`;
            const body =
              sharedCfg.soundMode === 'adhan'
                ? 'Nur-u Dua & Ezan Vakitleri: Hayye ale’s-salâh, hayye ale’l-felâh.'
                : sharedCfg.soundMode === 'chime'
                ? 'İş Yeri Alarmı: Namaz vakti girdi.'
                : 'Sessiz Bildirim: Namaz vakti girdi.';
            if (navigator.serviceWorker?.controller) {
              navigator.serviceWorker.controller.postMessage({
                type: 'SHOW_PRAYER_NOTIFICATION',
                title,
                body,
              });
            } else if ('Notification' in window && Notification.permission === 'granted') {
              new Notification(title, { body });
            }
            if (sharedCfg.soundMode === 'adhan') {
              const perPrayer = availablePrayerTracks(JSON.parse(localStorage.getItem('nur_ezan_per_prayer_tracks') || '{}'));
              const trackId = perPrayer[item.key] || localStorage.getItem('nur_ezan_track') || ADHAN_TRACKS[0].id;
              const track = ADHAN_TRACKS.find((tr) => tr.id === trackId) || ADHAN_TRACKS[0];
              new Audio(track.url).play().catch(() => {});
            } else if (sharedCfg.soundMode === 'chime') {
              playGentleWorkChime();
            }
          }
        }
      } catch {
        // ignore background calculation errors
      }
    };

    const bgInterval = setInterval(checkBgPrayer, 15000);
    return () => clearInterval(bgInterval);
  }, []);

  useEffect(() => {
    localStorage.setItem('nur_favs', JSON.stringify(favorites));
  }, [favorites]);

  useEffect(() => {
    localStorage.setItem('nur_theme', themeId);
  }, [themeId]);

  useEffect(() => {
    localStorage.setItem('nur_ui_font', uiFont);
  }, [uiFont]);

  useEffect(() => {
    localStorage.setItem('nur_ar_font', arabicFont);
  }, [arabicFont]);

  useEffect(() => {
    localStorage.setItem('nur_font', normalFontScale);
  }, [normalFontScale]);

  useEffect(() => {
    localStorage.setItem('nur_journal', JSON.stringify(journal));
  }, [journal]);

  useEffect(() => {
    localStorage.setItem('nur_reminders', JSON.stringify(reminders));
  }, [reminders]);

  useEffect(() => {
    localStorage.setItem('nur_arabic_reciter', arabicReciter);
  }, [arabicReciter]);

  useEffect(() => {
    localStorage.setItem('nur_turkish_voice', turkishVoice);
  }, [turkishVoice]);

  useEffect(() => {
    localStorage.setItem('nur_arabic_dua_voice', arabicDuaVoice);
  }, [arabicDuaVoice]);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [chatMessages, isGenerating]);

  const copyToClipboard = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2500);
  };

  const toggleFavorite = (id: string) => {
    setFavorites((prev) => (prev.includes(id) ? prev.filter((f) => f !== id) : [...prev, id]));
  };

  const addJournalEntry = (title: string, content: string) => {
    const newEntry: JournalEntry = {
      id: `j-${Date.now()}`,
      title,
      content,
      createdAt: new Date().toLocaleDateString('tr-TR', {
        day: '2-digit',
        month: 'long',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
      }),
    };
    setJournal((prev) => [newEntry, ...prev]);
  };

  const deleteJournalEntry = (id: string) => {
    setJournal((prev) => prev.filter((e) => e.id !== id));
  };

  const openMemorizeFor = (id: string) => {
    setMemorizeDuaId(id);
    setJournalInitialMode('memorize');
    setActiveTab('journal');
  };

  const stepFontScale = (delta: number) => {
    const idx = FONT_SCALES.indexOf(fontScale);
    const nextIdx = Math.max(0, Math.min(FONT_SCALES.length - 1, idx + delta));
    setFontScale(FONT_SCALES[nextIdx]);
  };

  const searchCatalog = useMemo(() => Object.values(rawById), [rawById]);
  const searchTopics = useMemo(() => copy.topics.split(','), [copy]);
  // Topic buttons use stable catalogue IDs, even when a translation uses a synonym.
  const topicIndex = useMemo(() => {
    const base = lang === 'tr' ? searchCatalog : Object.values(buildUnifiedDeduplicatedCatalog('tr').rawById);
    const keys = prayerHomeText('tr').topics.split(',');
    return searchTopics.map((label, i) => {
      const ids = smartSearchUnifiedDuas(base, keys[i], 'all').map(row => row.id);
      const localized = smartSearchUnifiedDuas(searchCatalog, label, 'all').map(row => row.id);
      const items = [...new Set([...ids, ...localized])].map(id => rawById[id]).filter(Boolean);
      return { label, items };
    });
  }, [searchTopics, searchCatalog, lang, rawById]);
  const searchResults = useMemo(() => {
    const selected = topicIndex.find(t => t.label.toLowerCase() === searchQuery.trim().toLowerCase());
    return selected
      ? smartSearchUnifiedDuas(selected.items, '', searchSourceFilter)
      : smartSearchUnifiedDuas(searchCatalog, searchQuery, searchSourceFilter);
  }, [searchCatalog, searchQuery, searchSourceFilter, topicIndex]);

  const favoriteDuas = useMemo(() => {
    const seen = new Set<string>();
    const list: UnifiedDua[] = [];
    for (const id of favorites) {
      const item = rawById[id];
      if (!item || seen.has(item.id)) continue;
      seen.add(item.id);
      list.push(item);
    }
    return list;
  }, [favorites, rawById]);

  const handleGeminiSubmit = async (customQuery?: string, previousTitle?: string) => {
    const q = customQuery || promptInput;
    if (!q.trim()) return;

    if (activeTab !== 'chat') setActiveTab('chat');

    const userMsg = {
      id: Date.now().toString(),
      sender: 'user' as const,
      text: q,
      timestamp: new Date().toLocaleTimeString('tr-TR', { hour: '2-digit', minute: '2-digit' }),
    };

    setChatMessages((prev) => [...prev, userMsg]);
    setPromptInput('');
    setIsGenerating(true);

    // Arşivde ilgili doğrulanmış eşleşmeleri ve sıfır maliyetli dinamik dua kartını hazır tut
    const offlineMatches = smartSearchUnifiedDuas(allUnifiedDuas, q, 'all').slice(0, 2);
    const offlineCard = composeOfflineCustomDuaCard(q);

    // Ücretsiz uygulama maliyet koruması: cihaz başına günlük 10 canlı AI isteği (dolunca sıfır maliyetli dinamik dua motoruna geçer)
    let canCallLiveApi = true;
    const todayKey = new Date().toISOString().slice(0, 10);
    const quotaStorageKey = 'nur_ai_dua_daily_quota_v1';
    try {
      const raw = localStorage.getItem(quotaStorageKey);
      const parsed = raw ? JSON.parse(raw) : { date: todayKey, count: 0 };
      const used = parsed?.date === todayKey ? Number(parsed.count || 0) : 0;
      if (used >= 10) {
        canCallLiveApi = false;
      }
    } catch {}

    if (!canCallLiveApi) {
      setIsGenerating(false);
      setChatMessages((prev) => [
        ...prev,
        {
          id: (Date.now() + 1).toString(),
          sender: 'assistant' as const,
          text: '',
          sourceQuery: q,
          duaCard: offlineCard,
          offlineMatches: offlineMatches.slice(0, 1),
          timestamp: new Date().toLocaleTimeString('tr-TR', { hour: '2-digit', minute: '2-digit' }),
        },
      ]);
      return;
    }

    try {
      const apiBase = ((import.meta as any)?.env?.VITE_API_BASE_URL || '').replace(/\/+$/, '');
      const res = await fetch(`${apiBase}/api/generate-dua`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          topic: q,
          mood: 'Samimi, sıcak ve kalpten',
          language: languages.find((l) => l.code === lang)?.name || 'Turkish',
          targetPerson: 'Kendim ve sevdiklerim için',
          variationSeed: `${Date.now()}-${Math.floor(Math.random() * 100000)}`,
          previousTitle,
        }),
      });
      const data = await res.json();
      setIsGenerating(false);

      if (res.ok && data && (data.originalTurkishPrayer || data.arabicText)) {
        try {
          const raw = localStorage.getItem(quotaStorageKey);
          const parsed = raw ? JSON.parse(raw) : { date: todayKey, count: 0 };
          const used = parsed?.date === todayKey ? Number(parsed.count || 0) : 0;
          localStorage.setItem(quotaStorageKey, JSON.stringify({ date: todayKey, count: used + 1 }));
        } catch {}
        const aiMsg = {
          id: (Date.now() + 1).toString(),
          sender: 'assistant' as const,
          text: '',
          sourceQuery: q,
          duaCard: data,
          offlineMatches: offlineMatches.slice(0, 1),
          timestamp: new Date().toLocaleTimeString('tr-TR', { hour: '2-digit', minute: '2-digit' }),
        };
        setChatMessages((prev) => [...prev, aiMsg]);
      } else {
        const fallbackMsg = {
          id: (Date.now() + 1).toString(),
          sender: 'assistant' as const,
          text: '',
          sourceQuery: q,
          duaCard: offlineCard,
          offlineMatches: offlineMatches.slice(0, 1),
          timestamp: new Date().toLocaleTimeString('tr-TR', { hour: '2-digit', minute: '2-digit' }),
        };
        setChatMessages((prev) => [...prev, fallbackMsg]);
      }
    } catch {
      setIsGenerating(false);
      const fallbackMsg = {
        id: (Date.now() + 1).toString(),
        sender: 'assistant' as const,
        text: '',
        sourceQuery: q,
        duaCard: offlineCard,
        offlineMatches: offlineMatches.slice(0, 1),
        timestamp: new Date().toLocaleTimeString('tr-TR', { hour: '2-digit', minute: '2-digit' }),
      };
      setChatMessages((prev) => [...prev, fallbackMsg]);
    }
  };

  // Tüm Dua bölümleri tek "Dualar" sekmesi altında toplanır (20 Kategori en solda, yanında Sabah & Akşam ve diğerleri)
  const DUA_HUB_TABS: Array<{ id: ActiveTab; label: string; emoji: string }> = [
    { id: 'categories20', label: lang === 'tr' ? '20 Kategori' : ui.navCategories20, emoji: '🗂️' },
    { id: 'daily', label: lang === 'tr' ? 'Sabah & Akşam' : ui.navDaily, emoji: '☀️' },
    { id: 'search', label: lang === 'tr' ? 'Niyet & Hacet' : ui.navNiyetSearch, emoji: '🔍' },
    { id: 'chat', label: ui.navAiChat, emoji: '✨' },
    { id: 'lovedones', label: lang === 'tr' ? 'Sevdiklerime' : ui.navLovedOnes, emoji: '💛' },
    { id: 'personal', label: lang === 'tr' ? 'Kişisel Duam' : ui.navPersonal, emoji: '🧭' },
    { id: 'guided', label: lang === 'tr' ? '9 Adım Rehber' : ui.navGuided, emoji: '📋' },
    { id: 'hanefi', label: lang === 'tr' ? 'İbadet Duaları' : ui.navIbadetDuas, emoji: '🕌' },
    { id: 'esma', label: lang === 'tr' ? 'Esmaül Hüsna' : ui.navEsma, emoji: '⭐' },
    { id: 'library', label: lang === 'tr' ? 'Kur’an & Hadis Arşivi' : ui.grpLibrary, emoji: '📚' },
    { id: 'kids', label: lang === 'tr' ? 'Çocuk Duaları' : ui.navKids, emoji: '👶' },
    { id: 'journal', label: lang === 'tr' ? 'Dua Defterim' : ui.navJournal, emoji: '📓' },
    { id: 'favorites', label: `${lang === 'tr' ? 'Favoriler' : ui.navFavorites} (${favoriteDuas.length})`, emoji: '❤️' },
  ];
  const isDuaHubActive = DUA_HUB_TABS.some((t) => t.id === activeTab);

  // Sadeleştirilmiş Sidebar menü grupları (Karmaşa olmadan tek bakışta!)
  const navGroups: Array<{
    title: string;
    items: Array<{ id: string; label: string; icon: any; badge?: string }>;
  }> = [
    {
      title: ui.grpMain,
      items: [
        { id: 'ezan', label: ui.navEzan, icon: Clock, badge: lang === 'tr' ? 'Canlı' : 'Live' },
        {
          id: 'dualar',
          label: prayerHomeText(lang).archive,
          icon: HeartHandshake,
          badge: '311',
        },
        {
          id: 'chat',
          label: ui.navAiChat,
          icon: Sparkles,
        },
        {
          id: 'categories20',
          label: lang === 'tr' ? '20 Kategori' : ui.navCategories20,
          icon: Grid,
          badge: '20',
        },
        { id: 'quran-reader', label: ui.navQuran, icon: BookOpenCheck, badge: '604' },
        {
          id: 'quran-learn',
          label:
            lang === 'tr'
              ? 'Kur’an Öğreniyorum'
              : lang === 'ar'
              ? 'تعلّم القرآن'
              : lang === 'de'
              ? 'Koran lernen'
              : lang === 'fr'
              ? 'Apprendre le Coran'
              : lang === 'es'
              ? 'Aprender el Corán'
              : 'Learn Quran',
          icon: GraduationCap,
          badge: lang === 'tr' ? 'Yeni' : 'New',
        },
        {
          id: 'kissalar',
          label:
            lang === 'tr'
              ? 'Kur’an Kıssaları'
              : lang === 'ar'
              ? 'قصص القرآن'
              : lang === 'de'
              ? 'Koran-Geschichten'
              : lang === 'fr'
              ? 'Récits du Coran'
              : lang === 'es'
              ? 'Relatos del Corán'
              : 'Quran Stories',
          icon: BookMarked,
          badge: '24',
        },
        { id: 'hadith-hub', label: lang === 'tr' ? 'Sahih Hadisler' : ui.navHadith, icon: Scroll, badge: 'Sahih' },
        { id: 'ilmihal', label: ui.navIlmihal, icon: GraduationCap },
        { id: 'kaaba', label: ui.navKaaba, icon: Tv, badge: '24/7' },
      ],
    },
    {
      title: ui.grpTools,
      items: [
        { id: 'kaza', label: lang === 'tr' ? 'Zikir, Takip, Hatim & Kaza' : ui.navIbadetTools, icon: Layers, badge: '33-33' },
        { id: 'calendar', label: ui.navCalendar, icon: Calendar },
      ],
    },
  ];

  const simpleIds=['ezan','dualar','quran-reader','kaza'];
  const visibleNavGroups=simpleMode?[{title:lang==='tr'?'Temel Menü':'Essential menu',items:simpleIds.flatMap(id=>navGroups.flatMap(g=>g.items).filter(i=>i.id===id))}]:navGroups;
  const toggleSimpleMode=()=>{
    if(!simpleMode){setActiveTab('ezan');setSidebarOpen(false);}
    setSimpleMode(v=>!v);
  };

  const goHomeAndCloseAll = () => {
    stopAllAudio();
    setShowHelpModal(false);
    setShowSettingsModal(false);
    setShowShareAppModal(false);
    setShowLangMenu(false);
    setShowReviewThanks(false);
    setActiveTab('ezan');
    setHomeResetNonce((n) => n + 1);
    if (typeof window !== 'undefined' && window.innerWidth < 900) {
      setSidebarOpen(false);
    }
    if (contentScrollRef.current) {
      contentScrollRef.current.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const homeLabels = {tr:'Ana menüye dön',en:'Back to main menu',ar:'العودة إلى القائمة الرئيسية',ku:'Vegere menuya sereke',de:'Zum Hauptmenü',fr:'Menu principal',es:'Volver al menú principal',id:'Kembali ke menu utama',ru:'В главное меню',ur:'مرکزی مینو پر واپس جائیں',ms:'Kembali ke menu utama'};
  const homeAction = useRef(goHomeAndCloseAll);
  homeAction.current = goHomeAndCloseAll;
  useEffect(() => {
    const back = (event: Event) => {
      const nested = document.querySelector('.nur-ezan-panel:not([data-view="today"])');
      if (activeTab === 'ezan' && !nested && !(sidebarOpen && window.innerWidth < 900) && !showSettingsModal && !showHelpModal && !showLangMenu && !showShareAppModal) return;
      event.preventDefault();
      homeAction.current();
    };
    window.addEventListener('nur-device-back', back);
    return () => window.removeEventListener('nur-device-back', back);
  }, [activeTab, sidebarOpen, showSettingsModal, showHelpModal, showLangMenu, showShareAppModal]);

  useEffect(() => {
    if (activeTab !== 'ezan' && !history.state?.nurSection) history.pushState({nurSection:true}, '');
    const returnHome = () => homeAction.current();
    window.addEventListener('popstate', returnHome);
    return () => window.removeEventListener('popstate', returnHome);
  }, [activeTab]);

  const handleNavClick = (id: string) => {
    if (id === 'dualar') {
      if (!isDuaHubActive) setActiveTab('categories20');
    } else if (id.endsWith('-lib')) {
      setActiveTab('library');
      if (id === 'quran-lib') setLibraryTab('quran');
      if (id === 'hadith-lib') setLibraryTab('hadith');
      if (id === 'kutub-lib') setLibraryTab('kutub');
      if (id === 'imams-lib') setLibraryTab('imams');
      if (id === 'prophet-lib') setLibraryTab('prophets');
      if (id === 'hisn-lib') setLibraryTab('hisn');
      if (id === 'ezkar-lib') setLibraryTab('ezkar');
      if (id === 'surah-lib') setLibraryTab('surahs');
      if (id === 'recipe-lib') setLibraryTab('recipes');
    } else {
      if (id === 'journal') setJournalInitialMode('memorize');
      setActiveTab(id as ActiveTab);
    }
    if (typeof window !== 'undefined' && window.innerWidth < 900) {
      setSidebarOpen(false);
    }
  };

  const isNavItemActive = (id: string) => {
    if (id === 'dualar') return isDuaHubActive;
    if (id.endsWith('-lib') && activeTab === 'library') {
      if (id === 'quran-lib') return libraryTab === 'quran';
      if (id === 'hadith-lib') return libraryTab === 'hadith';
      if (id === 'kutub-lib') return libraryTab === 'kutub';
      if (id === 'imams-lib') return libraryTab === 'imams';
      if (id === 'prophet-lib') return libraryTab === 'prophets';
      if (id === 'hisn-lib') return libraryTab === 'hisn';
      if (id === 'ezkar-lib') return libraryTab === 'ezkar';
      if (id === 'surah-lib') return libraryTab === 'surahs';
      if (id === 'recipe-lib') return libraryTab === 'recipes';
    }
    return activeTab === id;
  };

  return (
    <LanguageContext.Provider value={lang}><div
      data-theme-id={activeThemeDef.id}
      data-platform={Capacitor.getPlatform()}
      data-theme-mode={activeThemeDef.isDark ? "dark" : "light"}
      className={`app-themed-root ${activeTab === "ezan" ? "nur-ezan-root" : ""} ${simpleMode?'nur-simple-mode':''} t-app h-screen w-screen overflow-hidden flex transition-colors ${
        isRtl ? 'rtl' : 'ltr'
      }`}
    >
      {/* SIDEBAR */}
      <aside
        className={`nur-app-sidebar ${sidebarOpen ? 'nur-sidebar-open w-72' : 'w-0'} t-sidebar border-r flex flex-col transition-all duration-300 z-30 shrink-0 overflow-hidden`}
      >
        {/* Sidebar Top */}
        <div className="p-4 flex items-center justify-between shrink-0">
          <button
            type="button"
            onClick={() => handleNavClick('chat')}
            className={`flex items-center space-x-2 text-xs font-extrabold px-4 py-3 rounded-2xl shadow transition-all border cursor-pointer ${
              isSerene
                ? 'bg-[#1A4B3A] hover:bg-[#235D49] text-[#FCFBF7] border-[#D8B467]/50'
                : 'bg-[#282a2c] hover:bg-[#333538] text-white border-[#444746]'
            }`}
          >
            <Sparkles className={`w-4 h-4 ${isSerene ? 'text-[#D8B467]' : 'text-[#8ab4f8]'}`} />
            <span>{ui.navAiChat}</span>
          </button>

          <button
            type="button"
            onClick={() => setSidebarOpen(false)}
            className="lg:hidden p-2 rounded-xl opacity-80 hover:bg-white/10 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Nav Groups */}
        <div className="flex-grow overflow-y-auto px-3 pb-4 space-y-4 no-scrollbar">
          {visibleNavGroups.map((group) => (
            <div key={group.title} className="space-y-1">
              <div
                className={`text-[10px] font-bold uppercase tracking-wider px-3 py-1 ${
                  isSerene ? 'text-[#D8B467]' : 'text-[#8ab4f8]'
                }`}
              >
                {group.title}
              </div>

              {group.items.map((item) => {
                const Icon = item.icon;
                const active = isNavItemActive(item.id);
                return (
                  <button
                    key={item.id}
                    type="button"
                    data-nav-id={item.id}
                    aria-current={active ? "page" : undefined}
                    onClick={() => handleNavClick(item.id)}
                    className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                      active
                        ? isSerene
                          ? 'bg-[#D8B467] text-[#12372A] font-bold shadow'
                          : 'bg-[#333538] text-white font-bold'
                        : isSerene
                        ? 'text-[#D6E2DC] hover:bg-[#1A4B3A] hover:text-white'
                        : 'text-[#c4c7c5] hover:bg-[#2d2f31] hover:text-white'
                    }`}
                  >
                    <span className="flex items-center space-x-2.5 truncate">
                      <Icon
                        className={`w-4 h-4 shrink-0 ${
                          active
                            ? isSerene
                              ? 'text-[#12372A]'
                              : 'text-[#8ab4f8]'
                            : isSerene
                            ? 'text-[#D8B467]/90'
                            : 'text-[#c4c7c5]'
                        }`}
                      />
                      <span className="truncate">{item.label}</span>
                    </span>
                    {item.badge && (
                      <span
                        className={`text-[10px] px-2 py-0.5 rounded-full font-extrabold shrink-0 ${
                          active
                            ? isSerene
                              ? 'bg-black/15 text-[#0f291e]'
                              : 'bg-white/15 text-white'
                            : isSerene
                            ? 'bg-[#D8B467]/20 text-[#D8B467]'
                            : 'bg-[#8ab4f8]/20 text-[#8ab4f8]'
                        }`}
                      >
                        {item.badge}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          ))}
        </div>

        {/* Sidebar Bottom: Language & Zero-Ad Trust Note */}
        <div className="t-sidebar-deep p-3.5 border-t space-y-2.5 shrink-0">
          <button type="button" onClick={toggleSimpleMode} className="w-full rounded-xl border border-current/30 px-3 py-3 text-sm font-bold">{simpleMode?(lang==='tr'?'Tüm menüleri göster':help.allMenus):(lang==='tr'?'Sade kullanım':help.simple)}</button>
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs opacity-85 flex items-center space-x-1.5">
              <Globe className={`w-4 h-4 ${isSerene ? 'text-[#D8B467]' : 'text-[#8ab4f8]'}`} />
              <span>{ui.langLabel}</span>
            </span>
            <button
              type="button"
              onClick={() => {
                if (typeof window !== 'undefined' && window.innerWidth < 900) {
                  setSidebarOpen(false);
                }
                setShowLangMenu((v) => !v);
              }}
              className={`text-xs font-bold rounded-lg px-2.5 py-1 border focus:outline-none cursor-pointer inline-flex items-center space-x-1 ${
                isSerene
                  ? 'bg-[#1A4B3A] text-white border-[#D8B467]/40 hover:bg-[#23634D]'
                  : 'bg-[#2d2f31] text-white border-[#444746] hover:bg-[#3a3d40]'
              }`}
            >
              <span className="nur-lang-name">{languages.find((l) => l.code === lang)?.nativeName || 'Türkçe'}</span><span className="nur-lang-code hidden">{lang.toUpperCase()}</span>
              <span className="opacity-70">▾</span>
            </button>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => {
                if (typeof window !== 'undefined' && window.innerWidth < 900) {
                  setSidebarOpen(false);
                }
                setShowShareAppModal(true);
              }}
              className={`flex-1 py-2.5 px-3 rounded-xl text-xs font-bold flex items-center justify-center space-x-1.5 transition-all cursor-pointer ${
                isSerene
                  ? 'bg-[#D8B467] text-[#12372A] hover:bg-[#e3c279]'
                  : 'bg-emerald-600 hover:bg-emerald-500 text-white'
              }`}
            >
              <Share2 className="w-3.5 h-3.5 shrink-0" />
              <span className="truncate">{shareLabels.dialog}</span>
            </button>
            <button
              type="button"
              onClick={() => {
                if (typeof window !== 'undefined' && window.innerWidth < 900) {
                  setSidebarOpen(false);
                }
                setShowSettingsModal(true);
              }}
              title={ui.settingsTitle || 'Ayarlar'}
              aria-label={ui.settingsTitle || 'Ayarlar'}
              className={`w-10 h-10 shrink-0 rounded-xl border flex items-center justify-center transition-all cursor-pointer ${
                isSerene
                  ? 'bg-[#1A4B3A] text-[#D8B467] border-[#D8B467]/50 hover:bg-[#23634D]'
                  : 'bg-[#2d2f31] text-[#8ab4f8] border-[#444746] hover:bg-[#3a3d40]'
              }`}
            >
              <Settings className="w-4 h-4" />
            </button>
          </div>
          <div className="flex justify-center">
            <span className="nur-creator-credit inline-block px-2 py-0.5 text-[10px] font-medium tracking-wide">
              ERDINCH
            </span>
          </div>
          <div className="text-[10px] opacity-80 text-center flex items-center justify-center gap-1.5 flex-wrap">
            <a
              href="https://www.nurudua.com"
              target="_blank"
              rel="noopener noreferrer"
              className="underline underline-offset-2 hover:opacity-100"
            >
              www.nurudua.com
            </a>
            <span>•</span>
            <span>v{APP_VERSION} (#{APP_BUILD_NUMBER})</span>
          </div>
        </div>
      </aside>

      {sidebarOpen && <button type="button" aria-label={lang === 'tr' ? 'Menüyü kapat' : help.close} className="nur-sidebar-backdrop" onClick={() => setSidebarOpen(false)} />}
      {/* MAIN CONTENT AREA */}
      <main className="nur-app-main t-app flex-grow flex flex-col relative overflow-hidden h-full min-w-0 min-h-0">
        {/* Top Header */}
        <header className="nur-app-header t-header h-16 px-3 sm:px-4 border-b flex items-center justify-between gap-2 shrink-0 z-40">
          <div className="flex items-center space-x-1.5 sm:space-x-2 min-w-0">
            <button
              type="button"
              onClick={() => setSidebarOpen((o) => !o)}
              className="p-2 rounded-xl hover:bg-current/10 transition-colors cursor-pointer shrink-0"
              title={lang === 'tr' ? 'Menüyü Aç/Kapat' : help.menuTitle}
              aria-label={lang === 'tr' ? 'Menüyü Aç/Kapat' : help.menuTitle}
            >
              <Menu className="w-5 h-5" />
            </button>
            <button
              type="button"
              onClick={goHomeAndCloseAll}
              className={`p-2 rounded-xl transition-colors cursor-pointer shrink-0 ${
                activeTab === 'ezan'
                  ? 'bg-current/10 hover:bg-current/15'
                  : 'hover:bg-current/10'
              }`}
              title={copy.home}
              aria-label={copy.home}
            >
              <Home className="w-5 h-5" />
            </button>
            <div
              role="button"
              tabIndex={0}
              onClick={goHomeAndCloseAll}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  goHomeAndCloseAll();
                }
              }}
              className="flex items-center space-x-2 min-w-0 text-left cursor-pointer hover:opacity-90 transition-opacity"
              title={copy.home}
            >
              <img src={`${import.meta.env.BASE_URL}icon-192.png`} alt="" className="nur-brand-icon shrink-0 object-contain"/>
              <span className="nur-brand-title font-semibold min-w-0" title={ui.appTitle}>{lang === 'tr' ? 'Nur-u Dua & Ezan Programı' : ui.appTitle}</span>
              <span className="hidden 2xl:inline-block whitespace-nowrap text-[10px] font-bold px-2.5 py-0.5 rounded-full border t-accent-soft border-current/15">
                {lang==='tr' ? activeThemeDef.name : help.themes[APP_THEMES.findIndex(t => t.id === activeThemeDef.id)]}
              </span>
            </div>
          </div>

          {/* Sağ Araç Çubuğu: Özel 11 Dil Menüsü | Programı Paylaş | 12 Tema & Font | Yazı Boyutu | İlkeler | Ayarlar */}
          <div className="flex items-center space-x-1 sm:space-x-1.5 shrink-0 relative">
            <div className="relative">
              <button
                type="button"
                aria-label={ui.langLabel}
                onClick={() => setShowLangMenu((v) => !v)}
                className="inline-flex items-center space-x-1.5 px-2.5 py-1.5 rounded-xl border border-current/20 t-subtle text-xs font-bold cursor-pointer hover:border-emerald-500/60 transition-all whitespace-nowrap"
              >
                <Globe className="w-3.5 h-3.5 shrink-0 opacity-85" />
                <span className="nur-lang-name">{languages.find((l) => l.code === lang)?.nativeName || 'Türkçe'}</span><span className="nur-lang-code hidden">{lang.toUpperCase()}</span>
                <span className="text-[10px] opacity-70">▾</span>
              </button>
            </div>
            <button
              type="button"
              onClick={() => setShowShareAppModal(true)}
              title={shareLabels.dialog}
              className="simple-hide nur-header-share inline-flex items-center space-x-1.5 px-2 sm:px-2.5 py-1.5 rounded-xl text-xs font-bold bg-emerald-600 hover:bg-emerald-500 text-white transition-all cursor-pointer whitespace-nowrap"
            >
              <Share2 className="w-3.5 h-3.5 shrink-0" />
              <span className="hidden 2xl:inline">{shareLabels.dialog}</span>
            </button>
            <button
              type="button"
              onClick={cycleTheme}
              title={ui.nextTheme}
              aria-label={ui.nextTheme}
              className="nur-header-palette t-accent-btn inline-grid h-11 w-11 shrink-0 place-items-center rounded-xl transition-colors cursor-pointer"
            >
              <Palette aria-hidden="true" className="h-5 w-5" />
            </button>

            <div
              className={`simple-hide hidden sm:flex items-center rounded-xl border px-1 py-0.5 whitespace-nowrap ${
                isSerene ? 'bg-[#F4F1E8] border-[#DFD8C8]' : 'bg-[#282a2c] border-[#444746]'
              }`}
              title={ui.fontSizeLabel+' · '+(lang==='tr' ? FONT_SCALE_LABELS[fontScale] : help.sizes[FONT_SCALES.indexOf(fontScale)])}
            >
              <button
                type="button"
                onClick={() => stepFontScale(-1)}
                disabled={fontScale === 'sm'}
                className="px-2 py-1 text-xs font-bold disabled:opacity-30 cursor-pointer"
              >
                A-
              </button>
              <Type className="w-3.5 h-3.5 opacity-60" />
              <button
                type="button"
                onClick={() => stepFontScale(1)}
                disabled={fontScale === 'xl'}
                className="px-2 py-1 text-xs font-bold disabled:opacity-30 cursor-pointer"
              >
                A+
              </button>
            </div>

            <button
              type="button"
              onClick={() => setShowHelpModal(true)}
              data-app-sources title={lang==='tr' ? 'Kaynaklarımız ve İlkelerimiz' : help.help}
              className={`hidden sm:inline-flex p-2 rounded-xl transition-colors cursor-pointer ${
                isSerene ? 'hover:bg-[#EFECE3]' : 'hover:bg-[#2d2f31]'
              }`}
            >
              <HelpCircle className="w-5 h-5" />
            </button>

            <button
              type="button"
              onClick={() => setShowSettingsModal(true)}
              data-general-settings title={copy.settings}
              className={`p-1.5 sm:p-2 rounded-xl transition-colors cursor-pointer ${
                isSerene ? 'hover:bg-[#EFECE3]' : 'hover:bg-[#2d2f31]'
              }`}
            >
              <Settings className="w-4 h-4 sm:w-5 sm:h-5" />
            </button>
          </div>
        </header>

        {simpleMode&&<div className="nur-simple-nav flex gap-2 px-3 py-2 border-b t-header overflow-x-auto shrink-0">
          {visibleNavGroups[0].items.slice(0,3).map(item=>{const Icon=item.icon;return <button key={item.id} onClick={()=>handleNavClick(item.id)} className={`flex-1 min-w-0 rounded-xl px-2 py-3 flex flex-col items-center gap-1 font-bold ${activeTab===item.id?'t-accent-btn':'t-subtle'}`}><Icon className="w-5 h-5"/><span>{item.label}</span></button>;})}
          <button onClick={toggleSimpleMode} className="rounded-xl border px-2 py-3 text-xs font-bold">{lang==='tr'?'Tüm menü':'Full menu'}</button>
        </div>}
        {activeTab !== 'ezan' && <nav className="nur-section-back t-header border-b px-3 py-1 shrink-0">
          <button type="button" onClick={goHomeAndCloseAll} className="inline-flex min-h-11 items-center gap-2 rounded-xl px-3 font-bold">
            <Home size={17}/>{homeLabels[lang]}
          </button>
        </nav>}
        {/* Dynamic Content Area */}
        <div
          ref={contentScrollRef}
          onScroll={(e) => setShowScrollTop(e.currentTarget.scrollTop > 140)}
          key={activeTab}
          className={`nur-app-content ${activeTab === "ezan" ? "nur-ezan-content" : ""} flex-grow min-h-0 overflow-y-auto p-4 sm:p-6 space-y-6 no-scrollbar`}
        >
          {/* TEK SEKME ALTINDA DUA MERKEZİ ÜST ALT-SEKMELERİ */}
          {isDuaHubActive && (
            <div className="max-w-5xl mx-auto t-card rounded-2xl p-2.5 sm:p-3 border shadow-sm">
              <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-0.5">
                {DUA_HUB_TABS.map((dt) => {
                  const isCurrent = activeTab === dt.id;
                  return (
                    <button
                      key={`dua-hub-${dt.id}`}
                      type="button"
                      onClick={() => handleNavClick(dt.id)}
                      className={`px-3 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap shrink-0 border transition-all cursor-pointer ${
                        isCurrent
                          ? 't-accent-btn border-transparent shadow-sm'
                          : 't-subtle hover:border-emerald-500/50'
                      }`}
                    >
                      <span className="mr-1">{dt.emoji}</span>
                      <span>{dt.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* NEW TAB: DÜNYA GENELİ EZAN PROGRAMI */}
          {activeTab === 'ezan' && <EzanProgramPanel theme={theme} fontScale={fontScale} lang={lang} homeResetNonce={homeResetNonce} />}

          {/* NEW TAB: 114 SURE KUR'AN-I KERİM OKUYUCU & KALDIĞI YERDEN DEVAM */}
          {activeTab === 'quran-reader' && (
            <QuranReaderPanel
              lang={lang}
              initialSurah={quranInitialSurah}
              onInitialSurahHandled={() => setQuranInitialSurah(null)}
            />
          )}

          {/* NEW TAB: KUR'AN-I KERİM ÖĞRENİYORUM (KELİME KELİME, ELİF-BA, MUALLİM & TECVİD) */}
          {activeTab === 'quran-learn' && <QuranLearningPanel lang={lang} />}

          {/* NEW TAB: KUR'AN-I KERİM'DE GEÇEN KISSALAR (24 SEÇKİN KISSA) */}
          {activeTab === 'kissalar' && (
            <QuranStoriesPanel
              lang={lang}
              turkishVoice={turkishVoice}
              arabicDuaVoice={arabicDuaVoice}
              onOpenQuranReader={(surahNumber?: number) => {
                if (surahNumber) setQuranInitialSurah(surahNumber);
                setActiveTab('quran-reader');
              }}
            />
          )}

          {/* NEW TAB: SAHİH HADİSLER — HER GÜN BİR HADİS & HADİS ARA */}
          {activeTab === 'hadith-hub' && <HadithHubPanel lang={lang} />}

          {/* NEW TAB: KAPSAMLI BÜYÜK İSLAM İLMİHALİ */}
          {activeTab === 'ilmihal' && (
            <IlmihalPanel
              lang={lang}
              onOpenHanefiDuas={() => setActiveTab('hanefi')}
              onOpenQuranReader={() => setActiveTab('quran-reader')}
            />
          )}

          {/* NEW TAB: 24 SAAT CANLI KÂBE & KUR'AN YAYINI */}
          {activeTab === 'kaaba' && <KaabaLivePanel isDarkTheme={activeThemeDef.isDark} lang={lang} />}

          {/* NEW TAB: SABAH, AKŞAM & 365 GÜNLÜK PROGRAM */}
          {activeTab === 'daily' && (
            <DailyPrayerPanel
              allDuas={allUnifiedDuas}
              rawById={rawById}
              favorites={favorites}
              onToggleFavorite={toggleFavorite}
              onOpenMemorize={openMemorizeFor}
              theme={theme}
              fontScale={fontScale}
              reminders={reminders}
              onUpdateReminders={setReminders}
            />
          )}

          {/* NEW TAB: KİŞİYE ÖZEL DUA PROGRAMI */}
          {activeTab === 'personal' && (
            <PersonalDuaProgramPanel
              allDuas={allUnifiedDuas}
              rawById={rawById}
              favorites={favorites}
              onToggleFavorite={toggleFavorite}
              onOpenMemorize={openMemorizeFor}
              theme={theme}
              fontScale={fontScale}
              onSaveToJournal={addJournalEntry}
              onSendToAi={(prompt) => handleGeminiSubmit(prompt)}
            />
          )}

          {/* NEW TAB: 9 ADIMLI REHBERLİ DUA SİSTEMİ */}
          {activeTab === 'guided' && <GuidedDuaPanel theme={theme} fontScale={fontScale} />}

          {/* NEW TAB: SEVDİKLERİME DUA */}
          {activeTab === 'lovedones' && (
            <LovedOnesDuaPanel
              theme={theme}
              fontScale={fontScale}
              lang={lang}
              onSaveToJournal={addJournalEntry}
              initialCategoryId={lovedOccasionId}
            />
          )}

          {/* NEW TAB: 20 DUA KATEGORİSİ */}
          {activeTab === 'categories20' && (
            <Categories20Panel lang={lang}
              allDuas={allUnifiedDuas}
              rawById={rawById}
              favorites={favorites}
              onToggleFavorite={toggleFavorite}
              onOpenMemorize={openMemorizeFor}
              theme={theme}
              fontScale={fontScale}
            />
          )}

          {/* NEW TAB: HANEFİ MEZHEBİ İBADET & İLMİHAL */}
          {activeTab === 'hanefi' && (
            <HanefiGuidePanel
              allDuas={allUnifiedDuas}
              rawById={rawById}
              favorites={favorites}
              onToggleFavorite={toggleFavorite}
              onOpenMemorize={openMemorizeFor}
              theme={theme}
              fontScale={fontScale}
            />
          )}

          {/* NEW TAB: ÇOCUKLAR İÇİN DUALAR */}
          {activeTab === 'kids' && (
            <KidsDuaPanel
              allDuas={allUnifiedDuas}
              rawById={rawById}
              favorites={favorites}
              onToggleFavorite={toggleFavorite}
              onOpenMemorize={openMemorizeFor}
              theme={theme}
              fontScale={fontScale}
            />
          )}

          {/* NEW TAB: KİŞİSEL DUA DEFTERİ & EZBERLEME */}
          {activeTab === 'journal' && (
            <JournalAndMemorizePanel
              allDuas={allUnifiedDuas}
              initialMode={journalInitialMode}
              memorizeDuaId={memorizeDuaId}
              journal={journal}
              onAddJournal={addJournalEntry}
              onDeleteJournal={deleteJournalEntry}
              theme={theme}
              fontScale={fontScale}
            />
          )}

          {/* TAB 1: AI CHAT (DUAMI HAZIRLA) */}
          {activeTab === 'chat' && (
            <div className="max-w-3xl mx-auto space-y-6 animate-fadeIn pb-24">
              {/* Hızlı Kısayol Kartları */}
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5">
                {[
                  { tab: 'ezan' as ActiveTab, title: lang === 'tr' ? 'Ezan Vakitleri' : ui.navEzan, sub: '6 Ezan & Kıble', icon: Clock },
                  { tab: 'kaaba' as ActiveTab, title: lang === 'tr' ? 'Canlı Kâbe' : ui.navKaaba, sub: '24/7 Kur’an TV', icon: Tv },
                  { tab: 'daily' as ActiveTab, title: lang === 'tr' ? 'Sabah & Akşam' : ui.navDaily, sub: '365 Gün Program', icon: Sun },
                  { tab: 'personal' as ActiveTab, title: lang === 'tr' ? 'Kişisel Duam' : ui.navPersonal, sub: 'Süre & Niyet Seç', icon: Compass },
                  { tab: 'guided' as ActiveTab, title: lang === 'tr' ? 'Rehberli Dua' : ui.navGuided, sub: '9 Adımda Dua', icon: ListChecks },
                  { tab: 'categories20' as ActiveTab, title: lang === 'tr' ? '20 Kategori' : ui.navCategories20, sub: `${allUnifiedDuas.length} Dua`, icon: Grid },
                ].map((card) => {
                  const Icon = card.icon;
                  return (
                    <button
                      key={card.tab}
                      type="button"
                      onClick={() => setActiveTab(card.tab)}
                      className={`text-left p-3.5 rounded-2xl border transition-all cursor-pointer ${
                        isSerene
                          ? 'bg-[#FCFBF7] border-[#DDD6C7] hover:border-[#C5A059] text-[#12372A]'
                          : 'bg-[#1e1f20] border-[#333538] hover:border-[#8ab4f8] text-white'
                      }`}
                    >
                      <Icon className={`w-4 h-4 mb-1.5 ${isSerene ? 'text-[#8A611C]' : 'text-[#8ab4f8]'}`} />
                      <div className="text-xs font-bold">{card.title}</div>
                      <div className="text-[10px] opacity-70">{card.sub}</div>
                    </button>
                  );
                })}
              </div>

              {/* AI Dua — Gönülden Niyaz Kutusu */}
              <div className="t-card rounded-3xl p-5 sm:p-6 border space-y-4 shadow-sm">
                <div className="space-y-1.5">
                  <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-extrabold bg-emerald-700 text-white">
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>{ui.navAiChat}</span>
                  </div>
                  <h1 className="text-2xl sm:text-3xl font-extrabold">
                    {lang === 'tr'
                      ? 'İçinden Geçeni Yaz — Sana Özel Samimi Bir Dua Yazayım'
                      : lang === 'ar'
                      ? 'اكتب ما في قلبك — وسأكتب لك دعاءً صادقاً يناسب حالك'
                      : lang === 'de'
                      ? 'Schreib, was dich bewegt — ein persönliches Herzensbittgebet'
                      : lang === 'fr'
                      ? 'Écris ce que tu ressens — une invocation sincère pour ton cœur'
                      : 'Share What’s in Your Heart — Get a Personal, Heartfelt Dua'}
                  </h1>
                  <p className="text-xs sm:text-sm t-muted leading-relaxed">
                    {lang === 'tr'
                      ? 'Bazen acı, yorgunluk ya da heyecan anında kelimeler boğazımızda düğümlenir. Derdini ya da şükrünü kendi cümlelerinle yaz (ör. “Migrenim var, başım ağrıyor” veya “Huzurlu bir gece duası”); her seferinde hâline özel, gönülden yeni bir dua yazılsın.'
                      : 'Sometimes words are hard to find in moments of pain, worry, or gratitude. Describe your situation in your own words and receive a fresh, deeply personal Islamic prayer every time.'}
                  </p>
                </div>

                <div className="space-y-2.5">
                  <textarea
                    rows={3}
                    value={promptInput}
                    onChange={(e) => setPromptInput(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' && !e.shiftKey) {
                        e.preventDefault();
                        handleGeminiSubmit();
                      }
                    }}
                    placeholder={
                      lang === 'tr'
                        ? 'Örn: Allah’ım migrenim var, başım çok ağrıyor, bana şifa ver... veya Bana huzurlu bir gece duası yazar mısın?'
                        : 'e.g. I have a severe migraine, please write a healing dua... or Write me a peaceful night prayer.'
                    }
                    className="t-subtle w-full rounded-2xl p-3.5 text-sm font-medium border focus:outline-none resize-none placeholder:opacity-65"
                  />
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-[11px] t-muted">
                      {lang === 'tr'
                        ? '✓ Her seferinde benzersiz yeni dua • ✓ Erkek sesiyle dinlenebilir • ✓ Sahih ayet/hadis eşlikçisi'
                        : '✓ Fresh unique prayer every time • ✓ Male voice audio • ✓ Authentic Quran/Hadith companion'}
                    </span>
                    <button
                      type="button"
                      onClick={() => handleGeminiSubmit()}
                      disabled={!promptInput.trim() || isGenerating}
                      className="px-5 py-2.5 rounded-2xl text-xs sm:text-sm font-extrabold bg-emerald-700 hover:bg-emerald-600 text-white inline-flex items-center gap-2 shadow-sm disabled:opacity-45 cursor-pointer transition-all"
                    >
                      <Sparkles className="w-4 h-4" />
                      <span>
                        {isGenerating
                          ? lang === 'tr'
                            ? 'Duanız Yazılıyor...'
                            : 'Writing Your Dua...'
                          : lang === 'tr'
                          ? 'Duamı Yaz'
                          : lang === 'ar'
                          ? 'اكتب دعائي'
                          : 'Write My Dua'}
                      </span>
                    </button>
                  </div>
                </div>
              </div>

              {/* Hızlı Örnek Niyetler */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1">
                {(lang === 'tr'
                  ? [
                      'Bana huzurlu bir gece duası yazar mısın?',
                      'Migrenim var, başım çok ağrıyor, bana şifa duası yaz.',
                      'Annem ve babam için şifa ve hayırlı uzun ömür duası yaz.',
                      'Sıkıntıdayım, gönlüme ferahlık ve sekînet duası yaz.',
                      'İşlerim ve rızkım için hayırlı bereket kapısı duası yaz.',
                      'Önemli bir sınava gireceğim, zihin açıklığı ve başarı duası yaz.',
                    ]
                  : [
                      'Please write me a peaceful night prayer before sleep.',
                      'I have a bad migraine and headache, please write a healing dua.',
                      'Write a heartfelt dua for my parents’ health and long life.',
                      'My heart feels heavy and anxious, write a dua for peace and relief.',
                      'Write a dua for halal sustenance, ease, and barakah in my work.',
                      'I have an important exam coming up, write a dua for clarity and success.',
                    ]
                ).map((suggestion) => (
                  <button
                    key={suggestion}
                    type="button"
                    onClick={() => handleGeminiSubmit(suggestion)}
                    className="t-card text-left p-3.5 rounded-2xl text-xs font-bold transition-all flex items-center justify-between group border hover:border-emerald-600 cursor-pointer"
                  >
                    <span>{suggestion}</span>
                    <ArrowRight className="w-4 h-4 opacity-50 group-hover:opacity-100 transition-opacity shrink-0 ml-2" />
                  </button>
                ))}
              </div>

              {/* Chat Messages */}
              <div className="space-y-5 pt-2">
                {chatMessages.map((msg) => (
                  <div
                    key={msg.id}
                    className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'} animate-fadeIn`}
                  >
                    <div
                      className={`max-w-2xl rounded-3xl p-5 space-y-4 ${
                        msg.sender === 'user'
                          ? 't-accent-btn rounded-tr-sm text-sm shadow-sm'
                          : 't-card border rounded-tl-sm shadow-sm'
                      }`}
                    >
                      {msg.text && <p className="leading-relaxed whitespace-pre-wrap text-sm">{msg.text}</p>}

                      {msg.duaCard && (
                        <div className="t-subtle rounded-2xl p-5 space-y-4 border">
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <span className="t-accent-soft text-xs font-bold px-3 py-1 rounded-full border border-current/20">
                              {msg.duaCard.title}
                            </span>

                            <div className="flex flex-wrap items-center gap-2.5">
                              <button
                                type="button"
                                onClick={() =>
                                  playDuaAudio({
                                    mode: 'tr',
                                    text:
                                      msg.duaCard.originalTurkishPrayer ||
                                      msg.duaCard.translation ||
                                      '',
                                    cacheable: false,
                                    freeOnly: true,
                                  })
                                }
                                className="text-xs font-semibold flex items-center space-x-1 opacity-85 hover:opacity-100 cursor-pointer"
                              >
                                <Volume2 className="w-3.5 h-3.5" />
                                <span>{lang === 'tr' ? 'Dinle' : 'Listen'}</span>
                              </button>
                              {(msg as any).sourceQuery && (
                                <button
                                  type="button"
                                  disabled={isGenerating}
                                  onClick={() => handleGeminiSubmit((msg as any).sourceQuery, msg.duaCard.title)}
                                  className="text-xs font-semibold flex items-center space-x-1 opacity-85 hover:opacity-100 cursor-pointer disabled:opacity-40"
                                >
                                  <Sparkles className="w-3.5 h-3.5" />
                                  <span>{lang === 'tr' ? 'Başka Dua Yaz' : 'New Version'}</span>
                                </button>
                              )}
                              <button
                                type="button"
                                onClick={() =>
                                  openWhatsAppShare({
                                    title: msg.duaCard.title,
                                    arabicText: msg.duaCard.arabicText,
                                    transliteration: msg.duaCard.transliteration,
                                    translation:
                                      (lang === 'tr' && msg.duaCard.originalTurkishPrayer) || msg.duaCard.translation,
                                    source: msg.duaCard.verifiedSource,
                                  })
                                }
                                className="text-xs font-semibold text-emerald-500 flex items-center space-x-1 cursor-pointer"
                              >
                                <Share2 className="w-3.5 h-3.5" />
                                <span>{shareLabels.share}</span>
                              </button>
                              <button
                                type="button"
                                onClick={() =>
                                  copyToClipboard(
                                    [
                                      msg.duaCard.title,
                                      msg.duaCard.originalTurkishPrayer || '',
                                      msg.duaCard.warmClosing || '',
                                    ]
                                      .filter(Boolean)
                                      .join('\n\n'),
                                    msg.duaCard.title
                                  )
                                }
                                className="text-xs font-semibold flex items-center space-x-1 opacity-85 hover:opacity-100 cursor-pointer"
                              >
                                <Copy className="w-3.5 h-3.5" />
                                <span>{copiedId === msg.duaCard.title ? (lang === 'tr' ? 'Kopyalandı' : 'Copied') : (lang === 'tr' ? 'Kopyala' : 'Copy')}</span>
                              </button>
                            </div>
                          </div>

                          {/* 1. Gönülden Kişisel Dua Metni */}
                          {msg.duaCard.originalTurkishPrayer && (
                            <div className="space-y-3">
                              <p className="text-[15px] leading-[1.8] whitespace-pre-line font-medium">
                                {msg.duaCard.originalTurkishPrayer}
                              </p>
                              {msg.duaCard.warmClosing && (
                                <p className="text-xs italic opacity-75 pt-1 border-t border-current/10">
                                  {msg.duaCard.warmClosing}
                                </p>
                              )}
                            </div>
                          )}

                          {/* 2. Doğrulanmış Kur'an / Hadis Önerisi */}
                          {msg.duaCard.arabicText && (
                            <div className="space-y-2 pt-2 border-t border-current/10">
                              <div className="flex flex-wrap items-center justify-between gap-2">
                                <span className="text-[10px] font-bold uppercase tracking-wider opacity-75">
                                  Önerilen Kaynaklı Dua ({msg.duaCard.sourceType || 'Kur’an / Hadis'})
                                </span>
                                {msg.duaCard.verifiedSource && (
                                  <span className="text-[11px] font-semibold opacity-80">
                                    Kaynak: {msg.duaCard.verifiedSource}
                                  </span>
                                )}
                              </div>
                              <p
                                dir="rtl"
                                className="t-card text-[15px] font-arabic text-right leading-[1.75] px-3 py-2 rounded-xl border"
                              >
                                {msg.duaCard.arabicText}
                              </p>
                              {msg.duaCard.transliteration && (
                                <p className="text-xs italic opacity-80">{msg.duaCard.transliteration}</p>
                              )}
                              {msg.duaCard.translation && (
                                <p className="text-xs leading-relaxed">“{msg.duaCard.translation}”</p>
                              )}
                            </div>
                          )}

                          {msg.duaCard.reflection && (
                            <p
                              className={`text-xs p-3 rounded-xl ${
                                isSerene ? 'bg-[#EFECE3] text-[#354B41]' : 'bg-[#2d2f31] text-[#c4c7c5]'
                              }`}
                            >
                              {msg.duaCard.reflection}
                            </p>
                          )}

                          {Array.isArray(msg.duaCard.practicalTips) &&
                            msg.duaCard.practicalTips.length > 0 && (
                              <ul className="text-xs list-disc pl-5 space-y-1 opacity-85">
                                {msg.duaCard.practicalTips.map((tip: string, i: number) => (
                                  <li key={i}>{tip}</li>
                                ))}
                              </ul>
                            )}
                        </div>
                      )}

                      {/* Çevrimdışı doğrulanmış eşleşmeler */}
                      {msg.offlineMatches && msg.offlineMatches.length > 0 && (
                        <div className="space-y-3">
                          {msg.offlineMatches.map((m) => (
                            <DuaCard
                              key={m.id}
                              {...m}
                              isFavorite={favorites.includes(m.id)}
                              onToggleFavorite={toggleFavorite}
                              onMemorize={openMemorizeFor}
                              theme={theme}
                              fontScale={fontScale}
                            />
                          ))}
                        </div>
                      )}

                      <div className="text-[10px] opacity-60 text-right">{msg.timestamp}</div>
                    </div>
                  </div>
                ))}

                {isGenerating && (
                  <div className="flex justify-start animate-fadeIn">
                    <div
                      className={`rounded-3xl rounded-tl-sm px-5 py-4 flex items-center space-x-2.5 border ${
                        isSerene
                          ? 'bg-[#FCFBF7] border-[#DDD6C7] text-[#12372A]'
                          : 'bg-[#1e1f20] border-[#333538] text-[#c4c7c5]'
                      }`}
                    >
                      <Sparkles className="w-4 h-4 text-[#8ab4f8] animate-spin" />
                      <span className="text-xs">Güvenilir kaynak ilkeleriyle duanız hazırlanıyor...</span>
                    </div>
                  </div>
                )}

                <div ref={chatEndRef} />
              </div>
            </div>
          )}

          {/* TAB 2: SMART SEARCH (NİYET & HACET — TÜM TEKRARSIZ ARŞİV) */}
          {activeTab === 'search' && (
            <div className="max-w-5xl mx-auto space-y-6 animate-fadeIn pb-20">
              <div
                className={`rounded-3xl p-6 sm:p-8 border space-y-5 ${
                  isSerene
                    ? 'bg-[#FCFBF7] border-[#DDD6C7] text-[#1A2E25] shadow-sm'
                    : 'bg-[#1e1f20] border-[#333538] text-white shadow-xl'
                }`}
              >
                <div>
                  <h2 className="text-2xl font-bold mb-1">{lang === 'tr' ? 'Niyet & Hacet Rehberi (Tüm Arşivde Akıllı Arama)' : ui.navNiyetSearch}</h2>
                  <p className="text-xs opacity-75">
                    {lang === 'tr' ? <>Aradığınız niyet, duygu veya konuyu yazın. Kur’an, Kütüb-ü Sitte, İslam İlmihali, el-Ezkâr
                    ve Sahabe dualarının tamamında tekrarsız olarak arama yapılır.</> : copy.searchIntro}
                  </p>
                </div>

                <div className="relative">
                  <Search
                    className={`absolute left-4 top-4 w-5 h-5 ${
                      isSerene ? 'text-[#14533C]' : 'text-[#8ab4f8]'
                    }`}
                  />
                  <input
                    type="text"
                    placeholder={lang==='tr' ? 'Niyet yazın (Örn: sıkıntı, şifa, borç, kunut, sabah, nazar, yolculuk, evlilik...)' : copy.searchHint}
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className={`w-full rounded-2xl pl-12 pr-4 py-3.5 text-sm border focus:outline-none ${
                      isSerene
                        ? 'bg-white border-[#D4CCB8] text-[#12372A] focus:border-[#14533C]'
                        : 'bg-[#131314] border-[#444746] text-white placeholder-[#c4c7c5] focus:border-[#8ab4f8]'
                    }`}
                  />
                </div>

                <div className="flex flex-wrap gap-1.5">
                  {topicIndex.map(
                    ({label: tag, items}) => (
                      <button
                        key={tag}
                        type="button"
                        onClick={() => setSearchQuery(tag)}
                        className={`px-3 py-1.5 rounded-full text-xs font-bold border cursor-pointer transition-all ${
                          normalizeTurkish(searchQuery) === normalizeTurkish(tag)
                            ? isSerene
                              ? 'bg-[#12372A] text-white border-[#12372A]'
                              : 'bg-[#8ab4f8] text-slate-950 border-[#8ab4f8]'
                            : isSerene
                            ? 'bg-[#F4F1E8] text-[#354B41] border-[#DFD8C8] hover:border-[#12372A]/40'
                            : 'bg-[#131314] text-[#c4c7c5] border-[#333538] hover:border-[#8ab4f8]/50'
                        }`}
                      >
                        #{tag} ({smartSearchUnifiedDuas(items, '', searchSourceFilter).length})
                      </button>
                    )
                  )}
                </div>

                {/* Kaynak Türü Filtresi: Tümü / Kur'an / Peygamberimiz (Hadis) / Sahabe & Büyük Âlimler */}
                <div className="flex flex-wrap items-center justify-between gap-2 pt-1 border-t border-current/10">
                  <div className="flex flex-wrap gap-1.5">
                    {(
                      [
                        { id: 'all', label: copy.allSources },
                        { id: 'quran', label: '📖 ' + ui.quranTitle },
                        { id: 'hadith', label: '🌙 ' + libraryLabel(lang, 'Hadisler') },
                        { id: 'sahaba', label: '🕌 ' + copy.companions },
                      ] as const
                    ).map((sf) => (
                      <button
                        key={sf.id}
                        type="button"
                        onClick={() => setSearchSourceFilter(sf.id)}
                        className={`px-3 py-1 rounded-xl text-[11px] font-bold border cursor-pointer ${
                          searchSourceFilter === sf.id
                            ? 'bg-emerald-600 text-white border-emerald-600'
                            : isSerene
                            ? 'bg-white border-[#DDD6C7] text-[#1A2E25]'
                            : 'bg-[#131314] border-[#333538] text-[#c4c7c5]'
                        }`}
                      >
                        {sf.label}
                      </button>
                    ))}
                  </div>
                  <p className="text-xs font-semibold opacity-80">
                    {copy.results} · <strong>{searchResults.length}</strong>
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {searchResults.map((dua) => (
                  <DuaCard
                    key={dua.id}
                    {...dua}
                    isFavorite={favorites.includes(dua.id)}
                    onToggleFavorite={toggleFavorite}
                    onMemorize={openMemorizeFor}
                    theme={theme}
                    fontScale={fontScale}
                  />
                ))}
              </div>
            </div>
          )}

          {/* TAB 3: ESMAÜL HÜSNA */}
          {activeTab === 'esma' && (
            <div className="max-w-5xl mx-auto space-y-6 animate-fadeIn pb-20">
              <div className="border-b border-current/10 pb-4">
                <h2 className={`text-2xl font-bold ${isSerene ? 'text-[#12372A]' : 'text-white'}`}>
                  {lang==='tr' ? 'Esmaül Hüsna (Allah’ın 99 Güzel İsmi)' : ui.navEsma}
                </h2>
                <p className="text-xs opacity-75">
                  {lang==='tr' ? 'Allah’ın 99 güzel ismi, anlamları, faziletleri ve tavsiye edilen okuma adetleri.' : copy.namesDesc}
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                {esmaulHusnaData.map((esma) => (
                  <div
                    key={esma.number}
                    className={`rounded-3xl p-6 border shadow flex flex-col justify-between ${
                      isSerene
                        ? 'bg-[#FCFBF7] border-[#DDD6C7] text-[#1A2E25]'
                        : 'bg-[#1e1f20] border-[#333538] text-white'
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between mb-3">
                        <span
                          className={`text-xs font-bold px-3 py-1 rounded-full ${
                            isSerene
                              ? 'bg-[#E9F3EC] text-[#14533C]'
                              : 'bg-[#8ab4f8]/10 text-[#8ab4f8]'
                          }`}
                        >
                          #{esma.number}
                        </span>
                        <span className="text-xs opacity-70">Tavsiye: {esma.dhikrCount} defa</span>
                      </div>
                      <div className="flex items-center justify-between mb-3">
                        <h3 className="text-base font-bold">{esma.name}</h3>
                        <span
                          className={`text-lg font-arabic ${
                            isSerene ? 'text-[#8A611C]' : 'text-[#c58af9]'
                          }`}
                        >
                          {esma.arabic}
                        </span>
                      </div>
                      <p className="text-xs opacity-85 mb-2">
                        {esma.meaning[lang] || esma.meaning['tr'] || esma.meaning['en']}
                      </p>
                      {(esma.virtue[lang] || esma.virtue['tr']) && (
                        <p className="text-[11px] opacity-70 leading-relaxed mb-3">
                          ✨ {lang !== 'tr' && lang !== 'en' && <>{copy.intention} · </>}{esma.virtue[lang] || esma.virtue['tr']}
                        </p>
                      )}
                    </div>
                    <div className="pt-3 border-t border-current/10 flex items-center justify-between gap-2">
                      <span className="text-[11px] font-semibold opacity-70">
                        {lang==='tr' ? <>Tavsiye Okuma: {esma.dhikrCount} defa</> : <>{shareLabels.count} · {esma.dhikrCount}</>}
                      </span>
                      <button
                        type="button"
                        onClick={() =>
                          openWhatsAppShare({
                            title: `${shareLabels.names} #${esma.number}: ${esma.name}`,
                            arabicText: esma.arabic,
                            translation: esma.meaning[lang] || esma.meaning['tr'] || esma.meaning['en'],
                            source: `${shareLabels.count}: ${esma.dhikrCount}`,
                          })
                        }
                        title={shareLabels.whatsapp}
                        className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl text-[11px] font-bold bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 hover:bg-emerald-500/25 cursor-pointer"
                      >
                        <Share2 className="w-3.5 h-3.5" />
                        <span>{shareLabels.share}</span>
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 4: DUA KÜTÜPHANESİ (MEVCUT TÜM KOLEKSİYONLAR KORUNUR + YENİ KAYNAKLAR) */}
          {activeTab === 'library' && (
            <div className="max-w-5xl mx-auto space-y-6 animate-fadeIn pb-20">
              <div className="border-b border-current/10 pb-4 flex flex-wrap gap-3 items-center justify-between">
                <div>
                  <h2 className={`text-2xl font-bold ${isSerene ? 'text-[#12372A]' : 'text-white'}`}>
                    {libraryLabel(lang, 'Dua Kütüphanesi')}
                  </h2>
                  <p className="text-xs opacity-75">
                    {libraryLabel(lang, 'Kur’an, hadis, âlimler ve günlük dualar. Her kartın kaynak ve açıklama bölümünü inceleyebilirsiniz.')}
                  </p>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {(
                    [
                      { id: 'quran', label: `${libraryLabel(lang, "Sure Duaları")} (${quranDuasCatalog.length})` },
                      { id: 'prophets', label: `${libraryLabel(lang, "Peygamber Duaları")} (${allProphetDuasCatalog.length})` },
                      { id: 'hadith', label: `${libraryLabel(lang, "Hadisler")} (${hadithDuasCatalog.length})` },
                      { id: 'kutub', label: `${libraryLabel(lang, "Kütüb-ü Sitte")} (${kutubSitteDuasCatalog.length})` },
                      { id: 'imams', label: `${libraryLabel(lang, "Büyük İmamlar & Sahabe")} (${greatImamsDuasCatalog.length})` },
                      { id: 'hisn', label: `${libraryLabel(lang, "Hısnü'l-Müslim")} (${hisnDuasCatalog.length})` },
                      { id: 'ezkar', label: `${libraryLabel(lang, "el-Ezkâr & Yeni")} (${VERIFIED_NEW_DUAS.length})` },
                      { id: 'surahs', label: `${libraryLabel(lang, "Faziletli Sureler")} (${virtuousSurahs.length})` },
                      { id: 'recipes', label: `${libraryLabel(lang, "Esma Reçeteleri")} (${esmaRecipes.length})` },
                    ] as const
                  ).map((tab) => (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setLibraryTab(tab.id)}
                      className={`px-3 py-1.5 rounded-xl text-xs font-bold border transition-all cursor-pointer ${
                        libraryTab === tab.id
                          ? isSerene
                            ? 'bg-[#12372A] text-white border-[#12372A]'
                            : 'bg-[#8ab4f8] text-slate-950 border-[#8ab4f8]'
                          : isSerene
                          ? 'bg-[#FCFBF7] text-[#1A2E25] border-[#DDD6C7]'
                          : 'bg-[#1e1f20] text-[#c4c7c5] border-[#333538]'
                      }`}
                    >
                      {tab.label}
                    </button>
                  ))}
                </div>
              </div>

              {libraryTab === 'surahs' && (
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="relative flex-1 min-w-[240px]">
                    <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 opacity-50" />
                    <input
                      type="text"
                      value={surahSearch}
                      onChange={(e) => setSurahSearch(e.target.value)}
                      placeholder="Sure veya fazilet ara (örn: rızık, şifa, kabir, cuma, ferahlık, Yâsîn, Kehf...)"
                      className={`w-full pl-10 pr-4 py-2.5 rounded-2xl border text-xs font-medium outline-none ${
                        isSerene
                          ? 'bg-[#FCFBF7] border-[#DDD6C7] text-[#1A2E25]'
                          : 'bg-[#1e1f20] border-[#333538] text-white'
                      }`}
                    />
                  </div>
                  <div className="text-xs font-bold opacity-75">
                    {
                      virtuousSurahs.filter((s) => {
                        const q = surahSearch.trim().toLocaleLowerCase('tr-TR');
                        if (!q) return true;
                        const hay = `${s.name} ${s.arabicName} ${s.source} ${s.meaning.tr || ''} ${s.meaning.en || ''} ${s.virtue.tr || ''} ${s.virtue.en || ''} ${s.recommendedTimes.tr || ''}`.toLocaleLowerCase('tr-TR');
                        return hay.includes(q);
                      }).length
                    }{' '}
                    / {virtuousSurahs.length} Sure &amp; Özel Ayet
                  </div>
                </div>
              )}

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {libraryTab === 'quran' &&
                  quranDuasCatalog.map((item) => (
                    <DuaCard
                      key={item.id}
                      id={item.id}
                      title={item.title[lang] || item.title['tr'] || item.title['en']}
                      arabicText={item.arabicText}
                      transliteration={item.transliteration}
                      translation={item.translation[lang] || item.translation['tr'] || item.translation['en']}
                      source={item.surahAyah}
                      sourceKind="quran"
                      note={item.reflection[lang] || item.reflection['tr'] || item.prophetOrContext}
                      isFavorite={favorites.includes(item.id)}
                      onToggleFavorite={toggleFavorite}
                      onMemorize={openMemorizeFor}
                      theme={theme}
                      fontScale={fontScale}
                    />
                  ))}

                {libraryTab === 'hadith' &&
                  hadithDuasCatalog.map((item) => (
                    <DuaCard
                      key={item.id}
                      id={item.id}
                      title={item.title[lang] || item.title['tr'] || item.title['en']}
                      arabicText={item.arabicText}
                      transliteration={item.transliteration}
                      translation={item.translation[lang] || item.translation['tr'] || item.translation['en']}
                      source={item.sourceHadith}
                      sourceKind="hadith"
                      note={item.virtueOrOccasion[lang] || item.virtueOrOccasion['tr']}
                      isFavorite={favorites.includes(item.id)}
                      onToggleFavorite={toggleFavorite}
                      onMemorize={openMemorizeFor}
                      theme={theme}
                      fontScale={fontScale}
                    />
                  ))}

                {libraryTab === 'kutub' &&
                  kutubSitteDuasCatalog.map((item) => (
                    <DuaCard
                      key={item.id}
                      id={item.id}
                      title={item.title[lang] || item.title['tr'] || item.title['en']}
                      arabicText={item.arabicText}
                      transliteration={item.transliteration}
                      translation={item.translation[lang] || item.translation['tr'] || item.translation['en']}
                      source={kutubSource(item, lang)}
                      sourceKind="hadith"
                      note={item.virtueOrContext[lang] || item.virtueOrContext['tr']}
                      isFavorite={favorites.includes(item.id)}
                      onToggleFavorite={toggleFavorite}
                      onMemorize={openMemorizeFor}
                      theme={theme}
                      fontScale={fontScale}
                    />
                  ))}

                {libraryTab === 'imams' &&
                  greatImamsDuasCatalog.map((item) => (
                    <DuaCard
                      key={item.id}
                      id={item.id}
                      title={item.title[lang] || item.title['tr'] || item.title['en']}
                      arabicText={item.arabicText}
                      transliteration={item.transliteration}
                      translation={item.translation[lang] || item.translation['tr'] || item.translation['en']}
                      source={item.authorOrSource}
                      sourceKind="sahaba"
                      note={item.context[lang] || item.context['tr']}
                      isFavorite={favorites.includes(item.id)}
                      onToggleFavorite={toggleFavorite}
                      onMemorize={openMemorizeFor}
                      theme={theme}
                      fontScale={fontScale}
                    />
                  ))}

                {libraryTab === 'prophets' &&
                  allProphetDuasCatalog.map((item) => (
                    <DuaCard
                      key={item.id}
                      id={item.id}
                      title={item.title[lang] || item.title['tr'] || item.title['en']}
                      arabicText={item.arabicText}
                      transliteration={item.transliteration}
                      translation={item.translation[lang] || item.translation['tr'] || item.translation['en']}
                      source={`${item.prophetName} • ${item.surahAyah}`}
                      sourceKind="quran"
                      note={item.lesson[lang] || item.lesson['tr']}
                      isFavorite={favorites.includes(item.id)}
                      onToggleFavorite={toggleFavorite}
                      onMemorize={openMemorizeFor}
                      theme={theme}
                      fontScale={fontScale}
                    />
                  ))}

                {libraryTab === 'hisn' &&
                  hisnDuasCatalog.map((item) => (
                    <DuaCard
                      key={item.id}
                      id={item.id}
                      title={item.title[lang] || item.title['tr'] || item.title['en']}
                      arabicText={item.arabicText}
                      transliteration={item.transliteration}
                      translation={item.translation[lang] || item.translation['tr'] || item.translation['en']}
                      source={rawById[item.id].source}
                      sourceKind="hadith"
                      note={item.occasion[lang] || item.occasion['tr']}
                      isFavorite={favorites.includes(item.id)}
                      onToggleFavorite={toggleFavorite}
                      onMemorize={openMemorizeFor}
                      theme={theme}
                      fontScale={fontScale}
                    />
                  ))}

                {libraryTab === 'ezkar' &&
                  VERIFIED_NEW_DUAS.map(({id}) => rawById[id]).map((item) => (
                    <DuaCard
                      key={item.id}
                      {...item}
                      isFavorite={favorites.includes(item.id)}
                      onToggleFavorite={toggleFavorite}
                      onMemorize={openMemorizeFor}
                      theme={theme}
                      fontScale={fontScale}
                    />
                  ))}

                {libraryTab === 'surahs' &&
                  virtuousSurahs
                    .filter((surah) => {
                      const q = surahSearch.trim().toLocaleLowerCase('tr-TR');
                      if (!q) return true;
                      const hay = `${surah.name} ${surah.arabicName} ${surah.source} ${surah.meaning.tr || ''} ${surah.meaning.en || ''} ${surah.virtue.tr || ''} ${surah.virtue.en || ''} ${surah.recommendedTimes.tr || ''}`.toLocaleLowerCase('tr-TR');
                      return hay.includes(q);
                    })
                    .map((surah) => {
                      const arPlayKey = `${surah.id}-ar`;
                      const trPlayKey = `${surah.id}-tr`;
                      const virtueText = surah.virtue[lang] || surah.virtue['tr'] || surah.virtue['en'];
                      const meaningText = surah.meaning[lang] || surah.meaning['tr'] || surah.meaning['en'];
                      const timeText =
                        surah.recommendedTimes[lang] || surah.recommendedTimes['tr'] || surah.recommendedTimes['en'];
                      const transText =
                        surah.translation[lang] || surah.translation['tr'] || surah.translation['en'];

                      return (
                        <div
                          key={surah.id}
                          className={`rounded-3xl p-5 sm:p-6 space-y-3.5 border flex flex-col justify-between ${
                            isSerene
                              ? 'bg-[#FCFBF7] border-[#DDD6C7] text-[#1A2E25]'
                              : 'bg-[#1e1f20] border-[#333538] text-white'
                          }`}
                        >
                          <div className="space-y-3">
                            <div className="flex flex-wrap items-center justify-between gap-2">
                              <div className="flex items-center gap-2">
                                <span
                                  className={`text-[10px] font-extrabold px-2.5 py-0.5 rounded-full ${
                                    isSerene
                                      ? 'bg-[#12372A] text-white'
                                      : 'bg-[#8ab4f8]/20 text-[#8ab4f8] border border-[#8ab4f8]/30'
                                  }`}
                                >
                                  Sure #{surah.surahNumber}
                                </span>
                                <span
                                  className={`text-sm font-arabic font-bold ${
                                    isSerene ? 'text-[#8A611C]' : 'text-[#8ab4f8]'
                                  }`}
                                >
                                  {surah.arabicName}
                                </span>
                              </div>
                              <span
                                className={`text-[10px] font-bold px-2.5 py-0.5 rounded-full border ${
                                  isSerene
                                    ? 'bg-emerald-50 text-emerald-800 border-emerald-200'
                                    : 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30'
                                }`}
                              >
                                {meaningText}
                              </span>
                            </div>

                            <div>
                              <h4 className="text-base font-extrabold">{surah.name}</h4>
                              <div className="text-[11px] opacity-65 mt-0.5">📚 {surah.source}</div>
                            </div>

                            <p className="text-xs leading-relaxed opacity-90">{virtueText}</p>

                            <div
                              className={`rounded-2xl px-3.5 py-2.5 border text-[11px] flex items-start gap-2 ${
                                isSerene
                                  ? 'bg-[#F3EFE5] border-[#E3DCCB]'
                                  : 'bg-[#131314] border-[#333538]'
                              }`}
                            >
                              <Clock className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                              <div>
                                <span className="font-bold">Önerilen Vakit: </span>
                                <span className="opacity-85">{timeText}</span>
                              </div>
                            </div>

                            <div
                              className={`rounded-2xl p-3.5 border space-y-2 ${
                                isSerene
                                  ? 'bg-[#EFF5F0] border-[#D3E3D8]'
                                  : 'bg-[#131314] border-[#333538]'
                              }`}
                            >
                              <div
                                dir="rtl"
                                className={`font-arabic text-right leading-loose ${
                                  fontScale === 'xl' ? 'text-xl' : fontScale === 'lg' ? 'text-lg' : 'text-base'
                                } ${isSerene ? 'text-[#12372A]' : 'text-[#8ab4f8]'}`}
                              >
                                {surah.sampleAyah}
                              </div>
                              <p className="text-[11px] italic opacity-85 leading-relaxed">“{transText}”</p>
                            </div>
                          </div>

                          <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-current/10">
                            <button
                              type="button"
                              onClick={() => {
                                if (playingSurahKey === arPlayKey) {
                                  stopAllAudio();
                                  setPlayingSurahKey(null);
                                  return;
                                }
                                setPlayingSurahKey(arPlayKey);
                                playDuaAudio({
                                  duaId: `${surah.id}-sample`,
                                  mode: 'ar',
                                  text: surah.sampleAyah,
                                  quranAyahs: surah.sampleAyahRefs,
                                  onEnd: () => setPlayingSurahKey((cur) => (cur === arPlayKey ? null : cur)),
                                });
                              }}
                              className={`px-3 py-1.5 rounded-xl text-[11px] font-bold inline-flex items-center gap-1.5 cursor-pointer ${
                                playingSurahKey === arPlayKey
                                  ? 'bg-emerald-600 text-white'
                                  : isSerene
                                  ? 'bg-[#EFECE3] hover:bg-[#E4DEC9] text-[#12372A]'
                                  : 'bg-[#282a2c] hover:bg-[#333538] text-white'
                              }`}
                            >
                              <Volume2 className="w-3.5 h-3.5" />
                              <span>{playingSurahKey === arPlayKey ? 'Durdur' : 'Arapça Dinle'}</span>
                            </button>

                            <button
                              type="button"
                              onClick={() => {
                                if (playingSurahKey === trPlayKey) {
                                  stopAllAudio();
                                  setPlayingSurahKey(null);
                                  return;
                                }
                                setPlayingSurahKey(trPlayKey);
                                playDuaAudio({
                                  duaId: `${surah.id}-virtue`,
                                  mode: 'tr',
                                  text: `${surah.name}. ${virtueText}`,
                                  freeOnly: true,
                                  onEnd: () => setPlayingSurahKey((cur) => (cur === trPlayKey ? null : cur)),
                                });
                              }}
                              className={`px-3 py-1.5 rounded-xl text-[11px] font-bold inline-flex items-center gap-1.5 cursor-pointer ${
                                playingSurahKey === trPlayKey
                                  ? 'bg-emerald-600 text-white'
                                  : isSerene
                                  ? 'bg-[#EFECE3] hover:bg-[#E4DEC9] text-[#12372A]'
                                  : 'bg-[#282a2c] hover:bg-[#333538] text-white'
                              }`}
                            >
                              <Volume2 className="w-3.5 h-3.5" />
                              <span>{playingSurahKey === trPlayKey ? 'Durdur' : 'Faziletini Dinle'}</span>
                            </button>

                            <button
                              type="button"
                              onClick={() => {
                                try {
                                  localStorage.setItem('nur_quran_surah', String(surah.surahNumber));
                                } catch {}
                                setActiveTab('quran-reader');
                              }}
                              className="px-3 py-1.5 rounded-xl text-[11px] font-bold bg-emerald-600 hover:bg-emerald-500 text-white inline-flex items-center gap-1.5 ml-auto cursor-pointer"
                            >
                              <BookOpen className="w-3.5 h-3.5" />
                              <span>Kur’an’da Oku</span>
                            </button>
                          </div>
                        </div>
                      );
                    })}
              </div>

              {libraryTab === 'recipes' && (
                <EsmaRecipesPanel
                  allDuas={allUnifiedDuas}
                  favorites={favorites}
                  onToggleFavorite={toggleFavorite}
                  onMemorize={openMemorizeFor}
                  theme={theme}
                  fontScale={fontScale}
                  turkishVoice={turkishVoice}
                  arabicDuaVoice={arabicDuaVoice}
                />
              )}
            </div>
          )}

          {/* TAB 5 & 6: ZİKİRMATİK (33-33-33), KAZA TAKİBİ & DİNİ GÜNLER TAKVİMİ */}
          {(activeTab === 'tasbih' || activeTab === 'kaza' || activeTab === 'calendar') && (
            <IbadetToolsPanel
              key={activeTab}
              lang={lang}
              initialTab={
                activeTab === 'kaza'
                  ? ('kaza' as IbadetToolsTab)
                  : activeTab === 'calendar'
                  ? ('dinigunler' as IbadetToolsTab)
                  : ('zikirmatik' as IbadetToolsTab)
              }
              onOpenOccasionDua={(occasionId) => {
                setLovedOccasionId(occasionId);
                setActiveTab('lovedones');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
            />
          )}

          {/* TAB 7: FAVORİLERİM (TÜM KOLEKSİYONLARDAN TEKRARSIZ) */}
          {activeTab === 'favorites' && (
            <div className="max-w-5xl mx-auto space-y-6 animate-fadeIn pb-20">
              <div className="border-b border-current/10 pb-4">
                <h2 className="text-2xl font-bold">
                  {ui.navFavorites} ({favoriteDuas.length})
                </h2>
                <p className="text-xs t-muted mt-1">
                  {lang === 'tr'
                    ? 'Tüm bölümlerden kaydettiğiniz favori dualarınız burada güvenle saklanır.'
                    : lang === 'de'
                    ? 'Ihre gespeicherten Lieblings-Bittgebete aus allen Bereichen werden hier sicher aufbewahrt.'
                    : lang === 'es'
                    ? 'Tus súplicas favoritas guardadas de todas las secciones se conservan aquí.'
                    : lang === 'fr'
                    ? 'Vos invocations favorites enregistrées depuis toutes les sections sont conservées ici.'
                    : lang === 'ar'
                    ? 'تُحفظ أدعيتك المفضلة من جميع الأقسام هنا بأمان.'
                    : 'Your saved favorite prayers from all sections are safely kept here.'}
                </p>
              </div>

              {favoriteDuas.length === 0 ? (
                <div className="t-card rounded-3xl p-8 border text-center text-sm t-muted">
                  {lang === 'tr'
                    ? 'Henüz favori duanız bulunmuyor. Herhangi bir duadaki “Kaydet” butonuna tıklayarak buraya ekleyebilirsiniz.'
                    : lang === 'de'
                    ? 'Sie haben noch keine Favoriten. Tippen Sie bei einem Bittgebet auf „Speichern“, um es hier hinzuzufügen.'
                    : lang === 'es'
                    ? 'Aún no tienes súplicas favoritas. Toca el botón “Guardar” en cualquier súplica para añadirla aquí.'
                    : lang === 'fr'
                    ? 'Vous n’avez pas encore de favoris. Appuyez sur « Enregistrer » sur une invocation pour l’ajouter ici.'
                    : lang === 'ar'
                    ? 'لا توجد أدعية مفضلة بعد. اضغط على زر «حفظ» في أي دعاء لإضافته هنا.'
                    : 'You have no favorite prayers yet. Tap the “Save” button on any prayer to add it here.'}
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  {favoriteDuas.map((dua) => (
                    <DuaCard
                      key={dua.id}
                      {...dua}
                      isFavorite={true}
                      onToggleFavorite={toggleFavorite}
                      onMemorize={openMemorizeFor}
                      theme={theme}
                      fontScale={fontScale}
                    />
                  ))}
                </div>
              )}
            </div>
          )}
        </div>

        {/* BOTTOM PROMPT BAR (AI DUA • GÖNÜLDEN NİYAZ) */}
        {activeTab === 'chat' && (
          <div className="p-4 shrink-0 z-20 t-header border-t">
            <div className="max-w-3xl mx-auto t-card rounded-3xl p-3 shadow-xl border transition-all">
              <textarea
                rows={2}
                placeholder={
                  lang === 'tr'
                    ? 'AI Dua: İçinizden geçeni yazın (Örn: Migrenim var, başım çok ağrıyor şifa ver veya bana huzurlu bir gece duası yaz)...'
                    : lang === 'ar'
                    ? 'دعاء AI: اكتب ما في قلبك (مثلاً: أشعر بصداع شديد وأرجو الشفاء، أو اكتب لي دعاءً للنوم)...'
                    : lang === 'de'
                    ? 'AI Dua: Schreiben Sie, was Sie bewegt (z. B. Ich habe Migräne, bitte ein Heilungsgebet oder ein Nachtgebet)...'
                    : lang === 'ku'
                    ? 'AI Dua: Tiştê di dilê te de ye binivîse (Mînak: Serê min pir diêşe, duayek şîfayê an duayek şevê binivîse)...'
                    : 'AI Dua: Share what is in your heart (e.g., I have a migraine, please write a healing prayer or a peaceful night prayer)...'
                }
                value={promptInput}
                onChange={(e) => setPromptInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && !e.shiftKey) {
                    e.preventDefault();
                    handleGeminiSubmit();
                  }
                }}
                className="w-full bg-transparent text-sm focus:outline-none resize-none px-2 placeholder:opacity-60"
              />
              <div className="flex items-center justify-between gap-2 pt-2 px-2 border-t border-current/10">
                <span className="text-[11px] t-muted">
                  {lang === 'tr'
                    ? 'Her seferinde niyetinize özel yeni dua yazar • Yalnızca erkek okuyucu sesi'
                    : lang === 'ar'
                    ? 'يكتب دعاءً جديداً خاصاً بنيتك في كل مرة • بصوت قارئ ذكوري فقط'
                    : lang === 'de'
                    ? 'Schreibt jedes Mal ein neues persönliches Bittgebet • Nur männliche Stimme'
                    : lang === 'ku'
                    ? 'Her carê ji bo niyeta te duayeke nû dinivîse • Tenê dengê mêr'
                    : 'Writes a fresh personal prayer every time • Male voice only'}
                </span>
                <button
                  type="button"
                  onClick={() => handleGeminiSubmit()}
                  disabled={!promptInput.trim() || isGenerating}
                  className="t-accent-btn px-4 py-2 rounded-full text-xs font-bold inline-flex items-center gap-1.5 transition-all disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer shadow shrink-0"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>
                    {lang === 'tr'
                      ? 'Duamı Yaz'
                      : lang === 'ar'
                      ? 'اكتب دعائي'
                      : lang === 'de'
                      ? 'Gebet schreiben'
                      : lang === 'ku'
                      ? 'Duaya Min Binivîse'
                      : 'Write Prayer'}
                  </span>
                </button>
              </div>
            </div>
          </div>
        )}
        {/* YUKARI ÇIK OKU — TEMAYA TAM UYUMLU (AŞAĞI İNİNCE SAĞDA BELİRİR) */}
        {showScrollTop && (
          <button
            type="button"
            onClick={() => {
              contentScrollRef.current?.scrollTo({ top: 0, behavior: 'smooth' });
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            aria-label={lang === 'tr' ? 'Sayfanın en başına dön' : 'Back to top'}
            title={lang === 'tr' ? 'Yukarı Çık' : 'Back to Top'}
            className={`t-accent-btn fixed right-4 sm:right-6 ${
              activeTab === 'chat' ? 'bottom-36' : 'bottom-6'
            } z-[95] w-11 h-11 rounded-full shadow-xl border border-white/20 flex items-center justify-center transition-transform hover:scale-105 active:scale-95 cursor-pointer`}
          >
            <ArrowUp className="w-5 h-5" />
          </button>
        )}
      </main>

      {/* MODAL 0: 11 DİL SEÇİM MENÜSÜ (ÜST KATMAN — MOBİL MENÜ ÜZERİNDE HER ZAMAN GÖRÜNÜR) */}
      {showLangMenu && (
        <div
          className="fixed inset-0 bg-black/45 z-[130] flex items-start justify-end rtl:justify-start p-4 pt-[max(4rem,calc(var(--nur-inset-top)+3.25rem))] pb-[max(1rem,var(--nur-inset-bottom))]"
          onClick={(e) => {
            if (e.target === e.currentTarget) setShowLangMenu(false);
          }}
        >
          <div className="t-card w-64 max-w-[90vw] rounded-2xl border shadow-2xl p-2 max-h-[78vh] overflow-y-auto space-y-1">
            <div className="flex items-center justify-between px-2.5 py-1.5 border-b border-current/10 mb-1">
              <span className="text-[11px] font-extrabold uppercase tracking-wider t-muted">
                {ui.langLabel} ({languages.length})
              </span>
              <button
                type="button"
                onClick={() => setShowLangMenu(false)}
                className="p-1 rounded-lg hover:bg-current/10 cursor-pointer"
                aria-label={shareLabels.close}
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>
            {languages.map((l) => {
              const active = l.code === lang;
              return (
                <button
                  key={l.code}
                  type="button"
                  onClick={() => {
                    setLang(l.code);
                    setShowLangMenu(false);
                  }}
                  className={`w-full text-left px-3 py-2.5 rounded-xl text-xs font-bold flex items-center justify-between transition-colors cursor-pointer ${
                    active ? 't-accent-btn shadow-sm' : 'hover:bg-current/10'
                  }`}
                >
                  <span className="flex items-center space-x-2">
                    <span className="text-[10px] uppercase opacity-70 font-mono w-5">
                      {l.code}
                    </span>
                    <span>{l.nativeName}</span>
                  </span>
                  {active && <Check className="w-3.5 h-3.5 shrink-0" />}
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* MODAL 3: PROGRAMI PAYLAŞ */}
      {showShareAppModal && (
        <div
          className="fixed inset-0 bg-black/60 z-[120] flex items-center justify-center p-4 pt-[max(1rem,var(--nur-inset-top))] pb-[max(1rem,var(--nur-inset-bottom))]"
          onClick={(e) => {
            if (e.target === e.currentTarget) setShowShareAppModal(false);
          }}
        >
          <div
            role="dialog" aria-label={shareLabels.dialog} dir={lang === 'ur' || lang === 'ar' ? 'rtl' : 'ltr'}
            className={`max-w-md w-full max-h-full overflow-y-auto rounded-3xl p-6 border space-y-5 ${
              isSerene
                ? 'bg-[#FCFBF7] border-[#DDD6C7] text-[#1A2E25]'
                : 'bg-[#1e1f20] border-[#333538] text-[#e3e3e3]'
            }`}
          >
            <div className="flex items-center justify-between border-b border-current/10 pb-3">
              <h3 className="text-lg font-extrabold">{shareLabels.dialog}</h3>
              <button
                type="button"
                aria-label={shareLabels.close}
                onClick={() => setShowShareAppModal(false)}
                className="p-1.5 rounded-xl hover:bg-current/10 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <p className="text-xs leading-relaxed opacity-85">
              {shareLabels.intro}
            </p>

            <div
              className={`p-3.5 rounded-2xl border text-xs whitespace-pre-line leading-relaxed ${
                isSerene ? 'bg-[#F4F1E8] border-[#DFD8C8]' : 'bg-[#131314] border-[#333538]'
              }`}
            >
              {getAppShareText(lang)}
            </div>

            <div className="flex flex-col gap-2.5">
              <button
                type="button"
                onClick={() => shareAppOnWhatsApp(lang)}
                className="w-full py-3 rounded-2xl text-xs font-bold bg-emerald-600 hover:bg-emerald-500 text-white flex items-center justify-center space-x-2 cursor-pointer"
              >
                <Share2 className="w-4 h-4" />
                <span>{shareLabels.whatsapp}</span>
              </button>

              <button
                type="button"
                onClick={async () => {
                  if (!(await copyTextSafe(getAppShareText(lang)))) return;
                  setAppLinkCopied(true);
                  setTimeout(() => setAppLinkCopied(false), 2500);
                }}
                className={`w-full py-3 rounded-2xl text-xs font-bold flex items-center justify-center space-x-2 border cursor-pointer ${
                  isSerene
                    ? 'bg-white border-[#D4CCB8] text-[#12372A]'
                    : 'bg-[#282a2c] border-[#444746] text-white'
                }`}
              >
                {appLinkCopied ? <Check className="w-4 h-4 text-emerald-500" /> : <Copy className="w-4 h-4" />}
                <span>{appLinkCopied ? shareLabels.copied : shareLabels.copy}</span>
              </button>

              <button
                type="button"
                onClick={async () => {
                  const result = await shareAppNative(lang);
                  if (result === 'copied') {
                    setAppLinkCopied(true);
                    setTimeout(() => setAppLinkCopied(false), 2500);
                  }
                }}
                className="t-accent-btn w-full py-2.5 rounded-2xl text-xs font-bold cursor-pointer"
              >
                {shareLabels.other}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* MODAL 1: KAYNAKLARIMIZ & İLKELERİMİZ (PDF BÖLÜM 04, 09, 10, 16) */}
      {showHelpModal && (
        <div
          className="fixed inset-0 bg-black/60 z-[120] flex items-center justify-center p-4 pt-[max(1rem,var(--nur-inset-top))] pb-[max(1rem,var(--nur-inset-bottom))]"
          onClick={(e) => {
            if (e.target === e.currentTarget) setShowHelpModal(false);
          }}
        >
          <div
            className={`max-w-2xl w-full max-h-[85vh] overflow-y-auto rounded-3xl p-6 sm:p-7 border space-y-5 ${
              isSerene
                ? 'bg-[#FCFBF7] border-[#DDD6C7] text-[#1A2E25]'
                : 'bg-[#1e1f20] border-[#333538] text-[#e3e3e3]'
            }`}
          >
            <div className="flex items-center justify-between border-b border-current/10 pb-3">
              <h3 className="text-lg font-extrabold">{lang==='tr' ? 'Kaynaklarımız, İlkelerimiz ve Şeffaflık' : help.heading}</h3>
              <button
                type="button"
                onClick={() => setShowHelpModal(false)}
                className="p-1.5 rounded-xl hover:bg-current/10 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-4 text-xs leading-relaxed">
              <div>
                <h4 className="font-bold text-sm mb-1.5">{lang==='tr' ? 'Temel Dini Kaynaklarımız' : help.sources}</h4>
                <ul className="list-disc pl-5 space-y-1 opacity-90">
                  {(lang==='tr' ? APP_ETHICS_PRINCIPLES.sources : help.references).map((s, i) => (
                    <li key={i}>{s}</li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="font-bold text-sm mb-1.5">{lang==='tr' ? 'Yapay Zekâ Kırmızı Çizgilerimiz' : help.rules}</h4>
                <ul className="list-disc pl-5 space-y-1 opacity-90">
                  {(lang==='tr' ? APP_ETHICS_PRINCIPLES.aiRules : help.principles).map((r, i) => (
                    <li key={i}>{r}</li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="font-bold text-sm mb-1.5">{lang==='tr' ? 'Kesinlikle Yapmadıklarımız' : help.never}</h4>
                <ul className="list-disc pl-5 space-y-1 opacity-90">
                  {(lang==='tr' ? APP_ETHICS_PRINCIPLES.neverDo : help.avoid).map((n, i) => (
                    <li key={i}>{n}</li>
                  ))}
                </ul>
              </div>

              <div
                className={`p-3.5 rounded-2xl border ${
                  isSerene ? 'bg-[#F4F1E8] border-[#DFD8C8]' : 'bg-[#131314] border-[#333538]'
                }`}
              >
                <strong>{lang==='tr' ? 'İlmî Hassasiyet Notu:' : help.note}</strong> {lang==='tr' ? <>Tüm Kur’an duaları, hadis duaları, sahabe duaları,
                ibadet ve ilmihal duaları ile özgün Türkçe yakarışlar ayrı rozetlerle işaretlenmiştir.
                Bütün dini metinler Diyanet İşleri Başkanlığı ve sahih hadis kaynakları esas alınarak hazırlanmıştır.</> : help.about}
              </div>

              <div
                className={`p-4 rounded-2xl border space-y-2 ${
                  isSerene ? 'bg-[#F4F1E8] border-[#DFD8C8]' : 'bg-[#131314] border-[#333538]'
                }`}
              >
                <h4 className="font-bold text-sm">
                  {lang === 'tr' ? 'Hakkında & Resmi İletişim' : help.contact}
                </h4>
                <div className="flex flex-wrap items-center gap-x-5 gap-y-1.5 text-xs font-semibold">
                  <a
                    href="https://www.nurudua.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-emerald-800 dark:text-emerald-300 underline underline-offset-2 hover:opacity-80"
                  >
                    <Globe className="w-3.5 h-3.5 shrink-0" />
                    <span>www.nurudua.com</span>
                  </a>
                  <a
                    href="mailto:info@nurudua.com"
                    className="inline-flex items-center gap-1.5 text-emerald-800 dark:text-emerald-300 underline underline-offset-2 hover:opacity-80"
                  >
                    <span>✉️ info@nurudua.com</span>
                  </a>
                </div>
                <p className="text-[11px] opacity-75">
                  {lang==='tr' ? 'Nur-u Dua & Ezan Programı' : 'Nur-u Dua'} • v{APP_VERSION} (#{APP_BUILD_NUMBER})
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* MODAL 2: AYARLAR — 12 ÜCRETSİZ TEMA, 6 TÜRKÇE YAZI TİPİ, 4 ARAPÇA HAT & SESLER */}
      {showSettingsModal && (
        <div
          className="fixed inset-0 bg-black/60 z-[120] flex items-center justify-center p-4 pt-[max(1rem,var(--nur-inset-top))] pb-[max(1rem,var(--nur-inset-bottom))]"
          onClick={(e) => {
            if (e.target === e.currentTarget) setShowSettingsModal(false);
          }}
        >
          <div className="relative max-w-2xl w-full">
            <div
              ref={settingsScrollRef}
              onScroll={(e) => setShowSettingsScrollTop(e.currentTarget.scrollTop > 120)}
              className="t-card w-full max-h-[88vh] overflow-y-auto rounded-3xl p-6 border space-y-6 shadow-2xl"
            >
            <div className="flex items-center justify-between border-b border-current/10 pb-3">
              <div>
                <h3 className="text-lg font-extrabold">{ui.settingsTitle}</h3>
                <p className="text-[11px] t-muted">{lang==='tr' ? <>Tüm 12 renk teması ve yazı tipleri tamamen ücretsizdir.</> : copy.freeStyles}</p>
              </div>
              <button
                type="button"
                data-general-close onClick={() => setShowSettingsModal(false)}
                className="p-1.5 rounded-xl hover:bg-current/10 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-5">
              <AndroidUpdate lang={lang} />
              {/* 1. NAMAZ VAKTİ ÖLÇÜSÜ, İŞ YERİ ALARMI, SESSİZ MOD & KERAHET UYARISI */}
              <div className="t-subtle rounded-2xl p-4 border space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <div className="text-sm font-extrabold">
                      {lang==='tr' ? <>🕌 Ezan Vakti Ölçüsü, İş Yeri Alarmı &amp; Sessiz Mod</> : ui.calcSettingsTitle}
                    </div>
                    <p className="text-[11px] t-muted">
                      {lang==='tr' ? <>Diyanet, Fazilet Takvimi, IGMG, ISNA ölçüsünü ve iş yeri / toplantı sessiz alarm modunu buradan ayarlayın.</> : null}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => playGentleWorkChime()}
                    className="px-3 py-1.5 rounded-xl text-[11px] font-bold bg-emerald-600 hover:bg-emerald-500 text-white cursor-pointer"
                  >
                    🔔 {lang === 'tr' ? 'Alarm Sesini Test Et' : help.testTone}
                  </button>
                </div>

                {/* 3 Modlu Bildirim Seçici: Tam Ezan / İş Yeri Kısa Alarmı / Sessiz */}
                <div className="space-y-1.5">
                  <label className="text-xs font-bold block">{lang==='tr' ? <>Vakit Girdiğinde Nasıl Uyarılsın?</> : copy.choose}</label>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                    {(
                      [
                        {
                          id: 'adhan' as EzanSoundMode,
                          title: '🕌 ' + copy.voice,
                          desc: iosApp ? copy.voiceDetail : lang !== 'tr' ? help.fullAlert : 'Seçili müezzinle sesli ezan okur',
                        },
                        {
                          id: 'chime' as EzanSoundMode,
                          title: '🔔 ' + copy.chime,
                          desc: copy.chimeDetail,
                        },
                        {
                          id: 'silent' as EzanSoundMode,
                          title: '🔇 ' + copy.silent,
                          desc: copy.silentDetail,
                        },
                      ] as const
                    ).map((m) => (
                      <button
                        key={m.id}
                        type="button"
                        onClick={() => updateEzanCfg({ soundMode: m.id })}
                        className={`text-left p-3 rounded-2xl border transition-all cursor-pointer ${
                          ezanCfg.soundMode === m.id
                            ? 't-accent-btn border-transparent shadow-sm'
                            : 't-card hover:border-current/35'
                        }`}
                      >
                        <div className="text-xs font-extrabold">{m.title}</div>
                        <div className="text-[10px] opacity-80 mt-0.5">{m.desc}</div>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Arka Plan Ezan Bildirimleri (Varsayılan: Açık) */}
                <label className="flex items-start space-x-2.5 text-xs cursor-pointer p-2.5 rounded-xl t-card border">
                  <input
                    type="checkbox"
                    checked={ezanCfg.bgNotificationsEnabled}
                    onChange={(e) => {
                      updateEzanCfg({ bgNotificationsEnabled: e.target.checked });
                      if (e.target.checked) void requestPrayerNotificationPermission();
                    }}
                    className="accent-emerald-600 w-4 h-4 mt-0.5 shrink-0"
                  />
                  <div>
                    <div className="font-bold">{lang==='tr' ? <>🔔 Arka Plan Ezan Bildirimleri (Varsayılan: Açık)</> : copy.background}</div>
                    <div className="text-[11px] opacity-75 mt-0.5">
                      {lang==='tr' && !iosApp ? <>Cihazınızda ekran kapalıyken çalışması için bildirim ve zamanlı alarm izinleri gerekir. İzinleri Ezan Vakitleri ekranından kontrol edebilirsiniz.</> : copy.check}
                    </div>
                  </div>
                </label>

                {/* Kerahet Vakti Uyarısı */}
                <label className="flex items-center space-x-2.5 text-xs font-bold cursor-pointer p-2.5 rounded-xl t-card border">
                  <input
                    type="checkbox"
                    checked={ezanCfg.kerahetAlert}
                    onChange={(e) => updateEzanCfg({ kerahetAlert: e.target.checked })}
                    className="accent-emerald-600 w-4 h-4"
                  />
                  <span>
                    {lang==='tr' ? <>⚠️ Kerahet Vakti Girince Uyar (Güneş doğuşu, öğle öncesi 45 dk ve akşam öncesi 45 dk)</> : copy.karahat}
                  </span>
                </label>

                {/* Hesaplama Kurumu, İkindi Ölçüsü, Ön Uyarı ve Yüksek Enlem */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div className="space-y-1">
                    <label className="text-xs font-bold block">{lang==='tr' ? <>Hesaplama Kurumu (14 Ölçü)</> : ui.calcMethodLabel}</label>
                    <select
                      value={ezanCfg.method}
                      onChange={(e) => updateEzanCfg({ method: e.target.value as CalcMethodId })}
                      className="t-card w-full rounded-xl px-3 py-2 text-xs font-bold border"
                    >
                      {CALC_METHODS.map((cm) => (
                        <option key={cm.id} value={cm.id}>
                          {localOptions.method(cm)}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="space-y-1">
                    <label className="text-xs font-bold block">{lang==='tr' ? <>İkindi Vakti Ölçüsü</> : ui.asrMethodLabel}</label>
                    <select
                      value={ezanCfg.madhhab}
                      onChange={(e) => updateEzanCfg({ madhhab: e.target.value as MadhhabId })}
                      className="t-card w-full rounded-xl px-3 py-2 text-xs font-bold border"
                    >
                      {MADHHAB_OPTIONS.map((m) => (
                        <option key={m.id} value={m.id}>
                          {localOptions.asr(m).name}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="space-y-1">
                    <label className="text-xs font-bold block">{lang==='tr' ? <>Vakit Öncesi Hatırlatma</> : ui.preAlertLabel}</label>
                    <select
                      value={ezanCfg.preAlertMin}
                      onChange={(e) => updateEzanCfg({ preAlertMin: Number(e.target.value) })}
                      className="t-card w-full rounded-xl px-3 py-2 text-xs font-bold border"
                    >
                      <option value={0}>{copy.reminderOff}</option>
                      <option value={5}>{lang==='tr' ? '5 dakika önce' : copy.before.replace('#', '5')}</option>
                      <option value={10}>{lang==='tr' ? '10 dakika önce' : copy.before.replace('#', '10')}</option>
                      <option value={15}>{lang==='tr' ? '15 dakika önce' : copy.before.replace('#', '15')}</option>
                      <option value={30}>{lang==='tr' ? '30 dakika önce (Sahur / Hazırlık)' : copy.before.replace('#', '30')}</option>
                      <option value={45}>{lang==='tr' ? '45 dakika önce (Kerahet öncesi)' : copy.before.replace('#', '45')}</option>
                    </select>
                  </div>

                  <div className="space-y-1">
                    <label className="text-xs font-bold block">{lang==='tr' ? <>Yüksek Enlem Kuralı</> : copy.high}</label>
                    <select
                      value={ezanCfg.highLat}
                      onChange={(e) => updateEzanCfg({ highLat: e.target.value as HighLatRuleId })}
                      className="t-card w-full rounded-xl px-3 py-2 text-xs font-bold border"
                    >
                      {HIGH_LAT_OPTIONS.map((hl) => (
                        <option key={hl.id} value={hl.id}>
                          {localOptions.high(hl)}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
              </div>

              {/* 12 Ücretsiz Renk Teması */}
              <div className="space-y-2.5">
                <label className="text-xs font-bold block">
                  {lang==='tr' ? <>Renk Temaları (12 Ücretsiz Seçenek) — Seçili: {activeThemeDef.name}</> : ui.themesLabel}
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                  {APP_THEMES.map((th, themeIndex) => {
                    const active = themeId === th.id;
                    return (
                      <button
                        key={th.id}
                        type="button"
                        onClick={() => setThemeId(th.id)}
                        className={`text-left p-3 rounded-2xl border transition-all cursor-pointer ${
                          active
                            ? 'ring-2 ring-emerald-500 border-emerald-500 font-bold'
                            : 'border-current/15 hover:border-current/40'
                        }`}
                      >
                        <div className="flex items-center space-x-1.5 mb-2">
                          {th.swatches.map((hex, i) => (
                            <span
                              key={i}
                              style={{ backgroundColor: hex }}
                              className="w-5 h-5 rounded-full border border-black/15 shadow-sm"
                            />
                          ))}
                          {active && <Check className="w-3.5 h-3.5 text-emerald-500 ml-auto" />}
                        </div>
                        <div className="text-xs font-bold leading-tight">{lang==='tr' ? th.name : help.themes[themeIndex]}</div>
                        <div className="text-[10px] t-muted mt-0.5 line-clamp-1">{lang==='tr' ? th.subtitle : help.subtitles[themeIndex]}</div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* 6 Türkçe Yazı Tipi */}
              <div className="space-y-2">
                <label className="text-xs font-bold block">{lang==='tr' ? <>Türkçe Yazı Tipi (Standart + 5 Özel Stil)</> : ui.turkishFontsLabel}</label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {UI_FONTS.map((f) => (
                    <button
                      key={f.id}
                      type="button"
                      onClick={() => setUiFont(f.id)}
                      style={{ fontFamily: f.stack }}
                      className={`text-left p-3 rounded-2xl border transition-all cursor-pointer ${
                        uiFont === f.id
                          ? 'ring-2 ring-emerald-500 border-emerald-500 t-accent-soft'
                          : 'border-current/15 hover:border-current/40'
                      }`}
                    >
                      <div className="text-xs font-bold flex items-center justify-between">
                        <span>{lang==='tr' ? f.name : f === UI_FONTS[0] ? help.fontDefault : f.name.split('(')[1]?.replace(')', '') || f.name}</span>
                        {uiFont === f.id && <Check className="w-3.5 h-3.5 text-emerald-500" />}
                      </div>
                      <div className="text-xs opacity-80 mt-0.5">{lang==='tr' ? f.preview : help.preview}</div>
                    </button>
                  ))}
                </div>
              </div>

              {/* 4 Arapça Hat Seçeneği */}
              <div className="space-y-2">
                <label className="text-xs font-bold block">{lang==='tr' ? <>Arapça Hat / Yazı Tipi</> : ui.arabicFontsLabel}</label>
                <div className="grid grid-cols-2 gap-2">
                  {ARABIC_FONTS.map((af) => (
                    <button
                      key={af.id}
                      type="button"
                      onClick={() => setArabicFont(af.id)}
                      className={`p-2.5 rounded-2xl border text-left transition-all cursor-pointer ${
                        arabicFont === af.id
                          ? 'ring-2 ring-emerald-500 border-emerald-500 t-accent-soft'
                          : 'border-current/15'
                      }`}
                    >
                      <div className="text-[11px] font-bold">{lang==='tr' ? af.name : af.name.split('(')[1]?.replace(')', '') || af.name}</div>
                      <div
                        dir="rtl"
                        style={{ fontFamily: af.stack }}
                        className="text-sm text-right mt-1"
                      >
                        بِسْمِ اللّٰهِ الرَّحْمٰنِ الرَّحِيمِ
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              <div className="rounded-2xl border t-card p-4">
                <label className="flex items-center justify-between gap-4 cursor-pointer">
                  <span><span className="block font-bold text-sm">{lang==='tr'?'Sade kullanım modu':help.simple}</span><span className="block text-xs opacity-80 mt-1">{lang==='tr'?'Büyük yazılar, büyük düğmeler ve temel ibadet menüleri.':help.simpleIntro}</span></span>
                  <input type="checkbox" checked={simpleMode} onChange={toggleSimpleMode} className="accent-emerald-700 w-6 h-6 shrink-0" />
                </label>
              </div>
              {/* Yazı Boyutu */}
              <div className="space-y-2">
                <label className="text-xs font-bold block">
                  {lang==='tr' ? <>Yazı Boyutu ({FONT_SCALE_LABELS[fontScale]})</> : ui.fontSizeLabel}
                </label>
                <div className="grid grid-cols-4 gap-2">
                  {FONT_SCALES.map((sc) => (
                    <button
                      key={sc}
                      type="button"
                      onClick={() => setFontScale(sc)}
                      disabled={simpleMode}
                      className={`py-2 rounded-xl text-xs font-bold border cursor-pointer ${
                        fontScale === sc ? 't-accent-btn border-transparent' : 'border-current/20 opacity-80'
                      }`}
                    >
                      {lang==='tr' ? FONT_SCALE_LABELS[sc] : help.sizes[FONT_SCALES.indexOf(sc)]}
                    </button>
                  ))}
                </div>
              </div>

              {/* 🎙️ Doğal İnsan Sesi & Kur'an Hatibi Ayarları */}
              <div className="p-4 rounded-2xl border border-emerald-500/30 bg-emerald-500/5 space-y-3">
                <div>
                  <h4 className="text-xs font-extrabold uppercase tracking-wider flex items-center gap-1.5">
                    <span>{lang==='tr' ? <>🎙️ Doğal İnsan Sesi (Türkçe & Arapça — Makine Sesi Yok)</> : copy.trVoice + ' · ' + copy.arVoice}</span>
                  </h4>
                  <p className="text-[11px] opacity-75 mt-0.5">
                    {lang==='tr' ? <>Gemini 2.5 Doğal İnsan Sesi motoru ile sıcak, nefesli ve gönülden okunan Türkçe ve Arapça dua sesleri.</> : ui.previewPlay}
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div className="space-y-1">
                    <label className="text-[11px] font-bold block">{lang==='tr' ? <>Türkçe Doğal İnsan Sesi</> : copy.trVoice}</label>
                    <select
                      value={turkishVoice}
                      onChange={(e) => setTurkishVoice(e.target.value as TurkishVoiceId)}
                      className="t-subtle w-full rounded-xl px-2.5 py-2 text-xs font-bold border"
                    >
                      {TURKISH_VOICES.map((v, voiceIndex) => (
                        <option key={v.id} value={v.id}>
                          {lang==='tr' ? v.name : help.voicesTr[voiceIndex]}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="space-y-1">
                    <label className="text-[11px] font-bold block">{lang==='tr' ? <>Arapça Dua Hatibi (Doğal İnsan)</> : copy.arVoice}</label>
                    <select
                      value={arabicDuaVoice}
                      onChange={(e) => setArabicDuaVoice(e.target.value as ArabicDuaVoiceId)}
                      className="t-subtle w-full rounded-xl px-2.5 py-2 text-xs font-bold border"
                    >
                      {ARABIC_DUA_VOICES.map((v, voiceIndex) => (
                        <option key={v.id} value={v.id}>
                          {lang==='tr' ? v.name : help.voicesAr[voiceIndex]}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="space-y-1">
                    <label className="text-[11px] font-bold block">{lang==='tr' ? <>Kur’an Tilaveti Kârisi (Hafız)</> : copy.reader}</label>
                    <select
                      value={arabicReciter}
                      onChange={(e) => setArabicReciter(e.target.value as ArabicReciterId)}
                      className="t-subtle w-full rounded-xl px-2.5 py-2 text-xs font-bold border"
                    >
                      {ARABIC_RECITERS.map((r) => (
                        <option key={r.id} value={r.id}>
                          {r.name}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2 pt-1">
                  <button
                    type="button"
                    onClick={() => {
                      if (voiceTestState === 'playing-tr' || voiceTestState === 'loading-tr') {
                        stopAllAudio();
                        setVoiceTestState('idle');
                        return;
                      }
                      playDuaAudio({
                        duaId: 'test-human-tr',
                        mode: 'tr',
                        turkishVoice,
                        text: 'Allah’ım, kalbimize huzur, evimize bereket, sevdiklerimize sağlık ve afiyet nasip eyle. Âmin.',
                        onLoading: () => setVoiceTestState('loading-tr'),
                        onPlaying: () => setVoiceTestState('playing-tr'),
                        onEnd: () => setVoiceTestState('idle'),
                      });
                    }}
                    className={`px-3 py-1.5 rounded-xl text-xs font-bold border cursor-pointer transition-colors ${
                      voiceTestState === 'playing-tr'
                        ? 'bg-emerald-600 text-white border-emerald-500'
                        : 't-subtle hover:border-emerald-500/60'
                    }`}
                  >
                    {voiceTestState === 'loading-tr'
                      ? (lang==='tr' ? '⏳ Türkçe Ses Hazırlanıyor...' : copy.loadingVoice + ' · ' + copy.trVoice)
                      : voiceTestState === 'playing-tr'
                      ? (lang==='tr' ? '⏹ Türkçe Testi Durdur' : ui.stop + ' · ' + copy.trVoice)
                      : (lang==='tr' ? '🔊 Türkçe İnsan Sesini Test Et' : ui.previewPlay + ' · ' + copy.trVoice)}
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      if (voiceTestState === 'playing-ar' || voiceTestState === 'loading-ar') {
                        stopAllAudio();
                        setVoiceTestState('idle');
                        return;
                      }
                      playDuaAudio({
                        duaId: 'test-human-ar',
                        mode: 'ar',
                        arabicDuaVoice,
                        text: 'رَبَّنَا آتِنَا فِي الدُّنْيَا حَسَنَةً وَفِي الْآخِرَةِ حَسَنَةً وَقِنَا عَذَابَ النَّارِ',
                        onLoading: () => setVoiceTestState('loading-ar'),
                        onPlaying: () => setVoiceTestState('playing-ar'),
                        onEnd: () => setVoiceTestState('idle'),
                      });
                    }}
                    className={`px-3 py-1.5 rounded-xl text-xs font-bold border cursor-pointer transition-colors ${
                      voiceTestState === 'playing-ar'
                        ? 'bg-emerald-600 text-white border-emerald-500'
                        : 't-subtle hover:border-emerald-500/60'
                    }`}
                  >
                    {voiceTestState === 'loading-ar'
                      ? (lang==='tr' ? '⏳ Arapça Ses Hazırlanıyor...' : copy.loadingVoice + ' · ' + copy.arVoice)
                      : voiceTestState === 'playing-ar'
                      ? (lang==='tr' ? '⏹ Arapça Testi Durdur' : ui.stop + ' · ' + copy.arVoice)
                      : (lang==='tr' ? '🔊 Arapça İnsan Sesini Test Et' : ui.previewPlay + ' · ' + copy.arVoice)}
                  </button>
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-bold block">{ui.langLabel}</label>
                <select
                  value={lang}
                  onChange={(e) => setLang(e.target.value as LanguageCode)}
                  className="t-subtle w-full rounded-xl px-3 py-2 text-xs font-bold border"
                >
                  {languages.map((l) => (
                    <option key={l.code} value={l.code}>
                      {l.nativeName}
                    </option>
                  ))}
                </select>
              </div>

              {/* Tek Tıkla Veri Yedekle / Geri Yükle (JSON) */}
              <div className="t-subtle rounded-2xl p-3.5 border space-y-2">
                <div className="text-xs font-extrabold">{lang==='tr' ? <>💾 Veri Yedekle &amp; Geri Yükle (Cihaz Değişikliği İçin)</> : help.backups}</div>
                <p className="text-[11px] opacity-75">
                  {lang==='tr' ? <>Kaza namazları, günlük takip, 30 cüz hatim, zikirler, favori dualar ve tüm ezan ayarlarınızı tek dosyada yedekleyin veya geri yükleyin.</> : help.backupInfo}
                </p>
                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      const count = downloadUserBackupFile();
                      alert((lang==='tr' ? 'Yedek dosyası indirildi' : help.saved)+' · '+count);
                    }}
                    className="px-3 py-1.5 rounded-xl text-xs font-bold bg-emerald-600 hover:bg-emerald-500 text-white cursor-pointer"
                  >
                    {lang==='tr' ? <>⬇ Yedeği İndir (JSON)</> : help.download}
                  </button>
                  <label className="px-3 py-1.5 rounded-xl text-xs font-bold border t-card cursor-pointer hover:border-emerald-500">
                    {lang==='tr' ? <>⬆ Yedekten Geri Yükle</> : help.restoreBackup}
                    <input
                      type="file"
                      accept="application/json,.json"
                      className="hidden"
                      onChange={(e) => {
                        const file = e.target.files?.[0];
                        if (!file) return;
                        const reader = new FileReader();
                        reader.onload = () => {
                          try {
                            const count = restoreUserBackupFromJson(String(reader.result || ''));
                            alert(count+' · '+(lang==='tr' ? 'Kayıt geri yüklendi. Yenileniyor…' : help.restored));
                            window.location.reload();
                          } catch (err: any) {
                            alert(lang==='tr' ? err?.message || 'Yedek dosyası okunamadı.' : help.readError);
                          }
                        };
                        reader.readAsText(file);
                        e.target.value = '';
                      }}
                    />
                  </label>
                </div>
              </div>

              {/* YASAL UYARI, GİZLİLİK VE SORUMLULUK REDDİ */}
              <div className="t-subtle rounded-2xl p-4 border space-y-2">
                <div className="text-xs font-extrabold">
                  {lang === 'tr'
                    ? '⚖️ Yasal Uyarı, Gizlilik ve Sorumluluk Reddi'
                    : '⚖️ ' + help.legal}
                </div>
                {lang === 'tr' ? (
                  <ul className="text-[11px] leading-relaxed opacity-85 space-y-1.5 list-disc pl-4">
                    <li>
                      <strong>Bağımsız ve Ücretsiz Uygulama:</strong> Nur-u Dua &amp; Ezan Programı tamamen ücretsiz, reklamsız ve kâr amacı gütmeyen bağımsız bir ibadet yardımcısıdır; Diyanet İşleri Başkanlığı veya herhangi bir resmî kurumu temsil etmez.
                    </li>
                    <li>
                      <strong>Gizlilik ve Veri Güvenliği:</strong> Namaz kayıtları, zikir, hatim takibi ve ayarlar bu cihazda saklanır. Çevrim içi şehir araması, konum belirleme ve yakındaki camileri bulma sırasında arama sözcükleri veya koordinatlar harita hizmetlerine gönderilebilir.
                    </li>
                    <li>
                      <strong>Namaz Vakitleri ve Temkin:</strong> Vakitler uluslararası astronomik formüllerle (Diyanet, Fazilet, IGMG, ISNA vb.) hesaplanır. Bulunduğunuz yerin resmî takvimiyle 1–2 dakika fark olursa Ayarlar bölümündeki dakika temkinini kullanabilirsiniz.
                    </li>
                    <li>
                      <strong>Dinî Hüküm / Fetva Uyarısı:</strong> Uygulamadaki dua, ilmihal ve rehber metinleri genel bilgilendirme amaçlıdır; bağlayıcı fetva veya tıbbî/hukukî tavsiye yerine geçmez. Fıkhî konularda yetkili müftülük ve güvenilir ilmihal kaynaklarına başvurunuz.
                    </li>
                  </ul>
                ) : (
                  <ul className="text-[11px] leading-relaxed opacity-85 space-y-1.5 list-disc pl-4">
                    <li>{help.free}</li>
                    <li>{help.locationInfo}</li>
                    <li>{help.precision}</li>
                    <li>{help.guidance}</li>
                  </ul>
                )}
              </div>

              {/* GÖNÜLDEN BİR NOT — AYARLAR EN ALTTA (11 DİLDE) */}
              <div
                className={`rounded-2xl p-4 border shadow-sm transition-all ${
                  isSerene
                    ? 'bg-gradient-to-br from-[#F4FAF6] via-[#FCFBF7] to-[#F7F1E1] border-[#C8DEC9] text-[#143326]'
                    : 'bg-gradient-to-br from-[#162721] via-[#1c1f20] to-[#231f17] border-emerald-500/30 text-white'
                }`}
              >
                <div className="space-y-1.5">
                  <h4 className="text-sm font-extrabold leading-snug">
                    {missionNote.title}
                  </h4>
                  <p className="text-xs leading-relaxed opacity-90">
                    {missionNote.body}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2 mt-3">
                  <button
                    type="button"
                    onClick={() => {
                      setShowSettingsModal(false);
                      setShowShareAppModal(true);
                    }}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-extrabold bg-emerald-600 hover:bg-emerald-500 text-white shadow-sm cursor-pointer transition-colors"
                  >
                    <Share2 className="w-3.5 h-3.5" />
                    <span>{shareLabels.dialog}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setShowReviewThanks(true);
                      setTimeout(() => setShowReviewThanks(false), 7000);
                    }}
                    className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-extrabold border cursor-pointer transition-colors ${
                      isSerene
                        ? 'bg-amber-50 hover:bg-amber-100 text-amber-900 border-amber-300'
                        : 'bg-amber-500/15 hover:bg-amber-500/25 text-amber-300 border-amber-400/35'
                    }`}
                  >
                    <Star className="w-3.5 h-3.5 fill-current" />
                    <span>{missionNote.reviewBtn}</span>
                  </button>
                </div>

                {showReviewThanks && (
                  <div className="mt-3 px-3.5 py-2.5 rounded-2xl text-xs font-semibold bg-emerald-600/15 border border-emerald-500/35 flex items-center gap-2">
                    <Heart className="w-4 h-4 text-emerald-500 shrink-0 fill-current" />
                    <span>{missionNote.reviewThanks}</span>
                  </div>
                )}

                <div className="mt-4 pt-3 border-t border-current/10 flex flex-wrap items-center justify-between gap-2 text-xs font-semibold">
                  <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
                    <a
                      href="https://www.nurudua.com"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-emerald-800 dark:text-emerald-300 underline underline-offset-2 hover:opacity-80"
                    >
                      <Globe className="w-3.5 h-3.5 shrink-0" />
                      <span>www.nurudua.com</span>
                    </a>
                    <a
                      href="mailto:info@nurudua.com"
                      className="inline-flex items-center gap-1.5 text-emerald-800 dark:text-emerald-300 underline underline-offset-2 hover:opacity-80"
                    >
                      <span>✉️ info@nurudua.com</span>
                    </a>
                  </div>
                  <span className="text-[11px] opacity-70">
                    v{APP_VERSION} (#{APP_BUILD_NUMBER})
                  </span>
                </div>
              </div>

            </div>
            </div>

            {showSettingsScrollTop && (
              <button
                type="button"
                onClick={() => settingsScrollRef.current?.scrollTo({ top: 0, behavior: 'smooth' })}
                aria-label={lang === 'tr' ? 'Ayarlar başına hızlı çık' : 'Scroll settings to top'}
                title={lang === 'tr' ? 'Yukarı Çık' : 'Back to Top'}
                className="t-accent-btn absolute bottom-4 right-4 z-30 w-11 h-11 rounded-full shadow-xl border border-white/25 flex items-center justify-center transition-transform hover:scale-105 active:scale-95 cursor-pointer"
              >
                <ArrowUp className="w-5 h-5" />
              </button>
            )}
          </div>
        </div>
      )}
    </div></LanguageContext.Provider>
  );
}
