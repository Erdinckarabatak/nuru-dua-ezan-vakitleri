import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  Bookmark,
  BookmarkCheck,
  BookOpen,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Copy,
  FileText,
  History,
  List,
  Loader2,
  MapPin,
  Play,
  Search,
  Share2,
  SlidersHorizontal,
  Square,
  Type,
  Volume2,
} from 'lucide-react';
import { copyTextSafe, openWhatsAppText } from '../utils/duaHub';
import {
  getJuzStartPage,
  getLocalizedSurahName,
  getOfflineFallbackPage,
  getSurahStartPage,
  JUZ_LIST_30,
  OFFLINE_FALLBACK_SURAHS,
  QURAN_SURAHS_114,
  QuranAyahItem,
  QuranPageAyahItem,
  SurahMeta,
} from '../data/quranSurahMeta';
import { ARABIC_RECITERS, ArabicReciterId, getSavedReciter, stopAllAudio } from '../utils/audioEngine';
import { ARABIC_FONTS, ArabicFontId } from '../data/themesData';
import { LanguageCode } from '../data/translations';
import { offlineQuranPage, offlineQuranSurah } from '../utils/quranOffline';
import { OfflineQuranControls } from './OfflineQuranControls';
import { getUi, QURAN_TRANSLATION_EDITIONS } from '../data/uiI18n';

interface LastReadPosition {
  surahNumber: number;
  surahName: string;
  ayahNumber: number;
  juz: number;
  page?: number;
  updatedAt: string;
}

interface QuranBookmark {
  id: string;
  surahNumber: number;
  surahName: string;
  ayahNumber: number;
  page?: number;
  arabicPreview: string;
  savedAt: string;
}

type ReadingStyle = 'book' | 'cards';
type MushafPaperStyle = 'mushaf' | 'theme' | 'night';

interface QuranReaderSettings {
  readingStyle: ReadingStyle;
  paperStyle: MushafPaperStyle;
  arabicSizePx: number;
  turkishSizePx: number;
  arabicLineHeight: number;
  arabicFont: ArabicFontId;
  showTransliteration: boolean;
  showTranslation: boolean;
  showPageMealBelow: boolean;
  autoAdvanceAudio: boolean;
}

const READING_MARK_KEY = 'nur_quran_manual_read';
const LAST_READ_KEY = 'nur_quran_last_read';
const BOOKMARKS_KEY = 'nur_quran_bookmarks';
const COMPLETED_KEY = 'nur_quran_completed_surahs';
const SETTINGS_KEY = 'nur_quran_settings_v2';

const DEFAULT_SETTINGS: QuranReaderSettings = {
  readingStyle: 'book',
  paperStyle: 'mushaf',
  arabicSizePx: 28,
  turkishSizePx: 14,
  arabicLineHeight: 2.35,
  arabicFont: 'amiri',
  showTransliteration: true,
  showTranslation: true,
  showPageMealBelow: false,
  autoAdvanceAudio: true,
};

function pad3(n: number): string {
  return String(n).padStart(3, '0');
}

function normalizeTr(s: string): string {
  return s
    .toLocaleLowerCase('tr-TR')
    .replace(/â/g, 'a')
    .replace(/î/g, 'i')
    .replace(/û/g, 'u')
    .replace(/[‘’']/g, '');
}

const ARABIC_FONT_FAMILY_MAP: Record<ArabicFontId, string> = {
  amiri: "'Amiri', serif",
  scheherazade: "'Scheherazade New', serif",
  'noto-naskh': "'Noto Naskh Arabic', serif",
  'noto-sans': "'Noto Sans Arabic', sans-serif",
};

const BASMALA_CLEAN = 'بِسْمِ ٱللَّهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ';

function getSurahMetaByNum(num: number): SurahMeta {
  return QURAN_SURAHS_114.find((s) => s.number === num) || QURAN_SURAHS_114[0];
}

function ayahKey(surahNum: number, ayahNum: number): string {
  return `${surahNum}:${ayahNum}`;
}

// Sunucu proxy veya doğrudan AlQuran Cloud API üzerinden tek Mushaf sayfası getirir (11 dilde meal destekli)
async function loadMushafPage(pageNum: number, lang: LanguageCode = 'tr'): Promise<QuranPageAyahItem[] | null> {
  const safePage = Math.max(1, Math.min(604, Math.floor(pageNum)));
  const downloaded = await offlineQuranPage(safePage,lang);
  if(downloaded?.length)return downloaded;
  const mealEdition = QURAN_TRANSLATION_EDITIONS[lang]?.id || 'tr.diyanet';
  const cacheKey = `nur_quran_page_v2_${lang}_${safePage}`;
  try {
    const cached = localStorage.getItem(cacheKey);
    if (cached) {
      const parsed = JSON.parse(cached);
      if (Array.isArray(parsed) && parsed.length > 0) return parsed;
    }
  } catch {}

  const enrichSurahNames = (list: any[]): QuranPageAyahItem[] =>
    list.map((a) => {
      const sNum = Number(a.surahNumber || a?.surah?.number || 1);
      const meta = getSurahMetaByNum(sNum);
      return {
        surahNumber: sNum,
        surahNameTr: meta.turkishName,
        surahNameAr: a.surahNameAr || meta.arabicName,
        numberInSurah: Number(a.numberInSurah || 1),
        arabic: String(a.arabic || '').trim(),
        translationTr: String(a.translationTr || '').trim(),
        transliteration: String(a.transliteration || '').trim(),
        juz: Number(a.juz || meta.juzStart),
        page: safePage,
      };
    });

  try {
    const r = await fetch(`/api/quran/page/${safePage}?lang=${encodeURIComponent(lang)}`);
    if (r.ok) {
      const j = await r.json();
      if (Array.isArray(j?.ayahs) && j.ayahs.length > 0) {
        const items = enrichSurahNames(j.ayahs);
        try {
          localStorage.setItem(cacheKey, JSON.stringify(items));
        } catch {}
        return items;
      }
    }
  } catch {}

  try {
    const [arRes, trRes, transRes] = await Promise.all([
      fetch(`https://api.alquran.cloud/v1/page/${safePage}/quran-uthmani`),
      fetch(`https://api.alquran.cloud/v1/page/${safePage}/${mealEdition}`),
      fetch(`https://api.alquran.cloud/v1/page/${safePage}/tr.transliteration`),
    ]);
    if (arRes.ok) {
      const [arJson, trJson, transJson] = await Promise.all([
        arRes.json(),
        trRes.ok ? trRes.json() : Promise.resolve(null),
        transRes.ok ? transRes.json() : Promise.resolve(null),
      ]);
      const arList = arJson?.data?.ayahs || [];
      const trList = trJson?.data?.ayahs || [];
      const transList = transJson?.data?.ayahs || [];
      if (arList.length > 0) {
        const items: QuranPageAyahItem[] = arList.map((a: any, i: number) => {
          const sNum = Number(a?.surah?.number || 1);
          const meta = getSurahMetaByNum(sNum);
          let arabic = String(a.text || '').replace(/^\uFEFF/, '').trim();
          if (sNum !== 1 && sNum !== 9 && a.numberInSurah === 1 && arabic.startsWith(BASMALA_CLEAN)) {
            arabic = arabic.slice(BASMALA_CLEAN.length).trim();
          }
          return {
            surahNumber: sNum,
            surahNameTr: meta.turkishName,
            surahNameAr: String(a?.surah?.name || meta.arabicName).trim(),
            numberInSurah: Number(a.numberInSurah || 1),
            arabic,
            translationTr: String(trList[i]?.text || '').trim(),
            transliteration: String(transList[i]?.text || '').trim(),
            juz: Number(a.juz || meta.juzStart),
            page: safePage,
          };
        });
        try {
          localStorage.setItem(cacheKey, JSON.stringify(items));
        } catch {}
        return items;
      }
    }
  } catch {}

  const fallback=getOfflineFallbackPage(safePage);
  return lang==='tr'?fallback:fallback?.map(a=>({...a,translationTr:''}))||null;
}

export const QuranReaderPanel: React.FC<{
  lang?: LanguageCode;
  initialSurah?: number | null;
  onInitialSurahHandled?: () => void;
}> = ({ lang = 'tr', initialSurah = null, onInitialSurahHandled }) => {
  const ui = getUi(lang);
  const isTr = lang === 'tr';
  const mealEditionInfo = QURAN_TRANSLATION_EDITIONS[lang] || QURAN_TRANSLATION_EDITIONS.tr;
  const [viewMode, setViewMode] = useState<'index' | 'reader'>('index');
  const [indexTab, setIndexTab] = useState<'surahs' | 'juz' | 'bookmarks'>('surahs');
  const [search, setSearch] = useState<string>('');
  const [indexPageJump, setIndexPageJump] = useState<string>('');

  // Kitap (Sayfa Sayfa 1-604) durumları
  const [activePageNum, setActivePageNum] = useState<number>(1);
  const [pageAyahs, setPageAyahs] = useState<QuranPageAyahItem[]>([]);
  const [loadingPage, setLoadingPage] = useState<boolean>(false);
  const [pageLoadError, setPageLoadError] = useState<string>('');
  const [selectedBookAyahKey, setSelectedBookAyahKey] = useState<string | null>(null);
  const [jumpPageInput, setJumpPageInput] = useState<string>('');
  const [savedToast, setSavedToast] = useState<string>('');

  // Ayet Ayet (Sure Kartları) durumları
  const [activeSurahNum, setActiveSurahNum] = useState<number>(1);
  const [ayahs, setAyahs] = useState<QuranAyahItem[]>([]);
  const [loadingSurah, setLoadingSurah] = useState<boolean>(false);
  const [loadError, setLoadError] = useState<string>('');
  const [targetScrollAyah, setTargetScrollAyah] = useState<number | null>(null);
  const [highlightedAyah, setHighlightedAyah] = useState<number | null>(null);
  const [jumpAyahInput, setJumpAyahInput] = useState<string>('');

  const [showTextSettings, setShowTextSettings] = useState<boolean>(false);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  // Dokunmatik sayfa çevirme (swipe)
  const touchStartXRef = useRef<number | null>(null);
  const touchStartYRef = useRef<number | null>(null);

  // Kaldığı yer, ayraçlar, hatim ilerlemesi, harf ayarları
  const [lastRead, setLastRead] = useState<LastReadPosition | null>(() => {
    try {
      const raw = localStorage.getItem(LAST_READ_KEY);
      if (raw) return JSON.parse(raw);
    } catch {}
    return null;
  });

  const [readingMark, setReadingMark] = useState<LastReadPosition | null>(() => {
    try { return JSON.parse(localStorage.getItem(READING_MARK_KEY) || 'null'); } catch { return null; }
  });
  const resumeReading = readingMark || lastRead;
  const [bookmarks, setBookmarks] = useState<QuranBookmark[]>(() => {
    try {
      const raw = localStorage.getItem(BOOKMARKS_KEY);
      if (raw) return JSON.parse(raw);
    } catch {}
    return [];
  });

  const [completedSurahs, setCompletedSurahs] = useState<number[]>(() => {
    try {
      const raw = localStorage.getItem(COMPLETED_KEY);
      if (raw) return JSON.parse(raw);
    } catch {}
    return [];
  });

  const [settings, setSettings] = useState<QuranReaderSettings>(() => {
    try {
      const raw = localStorage.getItem(SETTINGS_KEY);
      if (raw) return { ...DEFAULT_SETTINGS, ...JSON.parse(raw) };
      // Eski v1 ayarları varsa harf büyüklüğü ve hat stilini koru, kitap modunu varsayılan aç
      const oldRaw = localStorage.getItem('nur_quran_settings_v1');
      if (oldRaw) {
        const old = JSON.parse(oldRaw);
        return {
          ...DEFAULT_SETTINGS,
          arabicSizePx: old.arabicSizePx || DEFAULT_SETTINGS.arabicSizePx,
          turkishSizePx: old.turkishSizePx || DEFAULT_SETTINGS.turkishSizePx,
          arabicLineHeight: old.arabicLineHeight || DEFAULT_SETTINGS.arabicLineHeight,
          arabicFont: old.arabicFont || DEFAULT_SETTINGS.arabicFont,
          autoAdvanceAudio:
            typeof old.autoAdvanceAudio === 'boolean' ? old.autoAdvanceAudio : true,
        };
      }
    } catch {}
    return DEFAULT_SETTINGS;
  });

  // Gerçek Erkek Kâri Sesli Tilavet
  const [reciter, setReciter] = useState<ArabicReciterId>(() => getSavedReciter());
  const [playingKey, setPlayingKey] = useState<string | null>(null); // "surah:ayah"
  const [audioLoadingKey, setAudioLoadingKey] = useState<string | null>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const playTokenRef = useRef<number>(0);
  const autoAdvanceRef = useRef<boolean>(settings.autoAdvanceAudio);

  useEffect(() => {
    autoAdvanceRef.current = settings.autoAdvanceAudio;
  }, [settings.autoAdvanceAudio]);

  useEffect(() => {
    try {
      localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings));
    } catch {}
  }, [settings]);

  useEffect(() => {
    try {
      localStorage.setItem(BOOKMARKS_KEY, JSON.stringify(bookmarks));
    } catch {}
  }, [bookmarks]);

  useEffect(() => {
    try {
      localStorage.setItem(COMPLETED_KEY, JSON.stringify(completedSurahs));
    } catch {}
  }, [completedSurahs]);

  useEffect(() => {
    try {
      localStorage.setItem('nur_arabic_reciter', reciter);
    } catch {}
  }, [reciter]);

  const stopQuranAudio = useCallback(() => {
    playTokenRef.current++;
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.src = '';
      audioRef.current = null;
    }
    setPlayingKey(null);
    setAudioLoadingKey(null);
  }, []);

  useEffect(() => {
    return () => {
      stopQuranAudio();
    };
  }, [stopQuranAudio]);

  const activeSurahMeta: SurahMeta = getSurahMetaByNum(activeSurahNum);

  const showSavedFeedback = (msg: string) => {
    setSavedToast(msg);
    setTimeout(() => {
      setSavedToast((prev) => (prev === msg ? '' : prev));
    }, 2400);
  };

  const saveLastRead = useCallback(
    (surahNum: number, ayahNum: number, juzNum?: number, pageNum?: number, showNotice = false) => {
      const meta = getSurahMetaByNum(surahNum);
      const resolvedPage = pageNum || getSurahStartPage(surahNum);
      const pos: LastReadPosition = {
        surahNumber: surahNum,
        surahName: meta.turkishName,
        ayahNumber: ayahNum,
        juz: juzNum || meta.juzStart,
        page: resolvedPage,
        updatedAt: new Date().toLocaleString('tr-TR', {
          day: '2-digit',
          month: 'short',
          hour: '2-digit',
          minute: '2-digit',
        }),
      };
      if (showNotice) {
        setReadingMark(pos);
        try { localStorage.setItem(READING_MARK_KEY, JSON.stringify(pos)); } catch {}
      }
      setLastRead(pos);
      setHighlightedAyah(ayahNum);
      try {
        localStorage.setItem(LAST_READ_KEY, JSON.stringify(pos));
      } catch {}
      if (showNotice) {
        showSavedFeedback(
          `Kaldığınız yer kaydedildi: Sayfa ${resolvedPage} • ${meta.turkishName} ${ayahNum}. Ayet`
        );
      }
    },
    []
  );

  // =========================================================================
  // VERİ YÜKLEYİCİLER: 604 SAYFA MUSHAF + 114 SURE
  // =========================================================================
  const fetchPageData = useCallback(
    async (pageNum: number, preferredAyahKey?: string | null) => {
      const safePage = Math.max(1, Math.min(604, Math.floor(pageNum)));
      setLoadingPage(true);
      setPageLoadError('');
      setActivePageNum(safePage);

      const items = await loadMushafPage(safePage, lang);
      if (items && items.length > 0) {
        setPageAyahs(items);
        setActiveSurahNum(items[0].surahNumber);
        if (preferredAyahKey && items.some((x) => ayahKey(x.surahNumber, x.numberInSurah) === preferredAyahKey)) {
          setSelectedBookAyahKey(preferredAyahKey);
        } else {
          setSelectedBookAyahKey(ayahKey(items[0].surahNumber, items[0].numberInSurah));
        }
        setLoadingPage(false);

        // Bir sonraki sayfayı arka planda sessizce önbelleğe al (sayfa çevirme anında olsun)
        if (safePage < 604) {
          loadMushafPage(safePage + 1, lang).catch(() => {});
        }
        return items;
      }

      setPageAyahs([]);
      setPageLoadError(
        'Bu sayfa henüz indirilen Kur’an metninde bulunmuyor. İnternetle açın veya Kur’an ana ekranından tamamını indirin.'
      );
      setLoadingPage(false);
      return null;
    },
    [lang]
  );

  const fetchSurahData = useCallback(async (surahNum: number) => {
    setLoadingSurah(true);
    setLoadError('');

    const downloaded=await offlineQuranSurah(surahNum,lang);
    if(downloaded?.length){setAyahs(downloaded);setLoadingSurah(false);return downloaded;}
    const mealEd = QURAN_TRANSLATION_EDITIONS[lang]?.id || 'tr.diyanet';
    const cacheKey = `nur_quran_surah_v2_${lang}_${surahNum}`;
    try {
      const cached = localStorage.getItem(cacheKey);
      if (cached) {
        const parsed = JSON.parse(cached);
        if (Array.isArray(parsed) && parsed.length > 0) {
          setAyahs(parsed);
          setLoadingSurah(false);
          return parsed as QuranAyahItem[];
        }
      }
    } catch {}

    const fetchFromProxyOrCloud = async (): Promise<QuranAyahItem[] | null> => {
      try {
        const r = await fetch(`/api/quran/${surahNum}?lang=${encodeURIComponent(lang)}`);
        if (r.ok) {
          const j = await r.json();
          if (Array.isArray(j?.ayahs) && j.ayahs.length > 0) return j.ayahs;
        }
      } catch {}

      try {
        const direct = await fetch(
          `https://api.alquran.cloud/v1/surah/${surahNum}/editions/quran-uthmani,${mealEd},tr.transliteration`
        );
        if (direct.ok) {
          const json = await direct.json();
          const editions = json?.data;
          if (Array.isArray(editions) && editions.length >= 3) {
            const arList = editions[0]?.ayahs || [];
            const trList = editions[1]?.ayahs || [];
            const transList = editions[2]?.ayahs || [];
            return arList.map((a: any, i: number) => {
              let arabic = String(a.text || '').replace(/^\uFEFF/, '').trim();
              if (
                surahNum !== 1 &&
                surahNum !== 9 &&
                a.numberInSurah === 1 &&
                arabic.startsWith(BASMALA_CLEAN)
              ) {
                arabic = arabic.slice(BASMALA_CLEAN.length).trim();
              }
              return {
                numberInSurah: a.numberInSurah,
                arabic,
                translationTr: String(trList[i]?.text || '').trim(),
                transliteration: String(transList[i]?.text || '').trim(),
                juz: a.juz,
                page: a.page,
              };
            });
          }
        }
      } catch {}
      return null;
    };

    const fetched = await fetchFromProxyOrCloud();
    if (fetched && fetched.length > 0) {
      setAyahs(fetched);
      try {
        localStorage.setItem(cacheKey, JSON.stringify(fetched));
      } catch {}
      setLoadingSurah(false);
      return fetched;
    }

    if (OFFLINE_FALLBACK_SURAHS[surahNum]) {
      const fallback=OFFLINE_FALLBACK_SURAHS[surahNum].map(a=>lang==='tr'?a:{...a,translationTr:''});
      setAyahs(fallback);
      setLoadingSurah(false);
      return fallback;
    }

    setAyahs([]);
    setLoadError(
      'Bu sureyi okumak için internetle açın veya Kur’an ana ekranından tamamını indirin.'
    );
    setLoadingSurah(false);
    return null;
  }, [lang]);

  // Dil değiştiğinde açık sayfa veya surenin mealini yeni dilde otomatik yenile
  useEffect(() => {
    if (viewMode !== 'reader') return;
    if (settings.readingStyle === 'book') {
      fetchPageData(activePageNum, selectedBookAyahKey);
    } else {
      fetchSurahData(activeSurahNum);
    }
  }, [lang]);

  // Kıssalardan veya başka bir ekrandan belirli bir sureye yönlendirildiğinde doğrudan o sureyi aç
  useEffect(() => {
    if (initialSurah && initialSurah >= 1 && initialSurah <= 114) {
      openSurah(initialSurah, 1);
      onInitialSurahHandled?.();
    }
  }, [initialSurah]);

  // Mushaf sayfasını doğrudan aç (Sayfa 1..604)
  const openPage = useCallback(
    (pageNum: number, focusAyahKey?: string | null, autoSaveLastRead = false) => {
      stopQuranAudio();
      const safePage = Math.max(1, Math.min(604, Math.floor(pageNum)));
      setViewMode('reader');
      setSettings((s) => (s.readingStyle === 'book' ? s : { ...s, readingStyle: 'book' }));
      fetchPageData(safePage, focusAyahKey).then((items) => {
        if (items && items.length > 0 && autoSaveLastRead) {
          const target =
            (focusAyahKey &&
              items.find((x) => ayahKey(x.surahNumber, x.numberInSurah) === focusAyahKey)) ||
            items[0];
          saveLastRead(target.surahNumber, target.numberInSurah, target.juz, safePage, false);
        }
      });
    },
    [fetchPageData, saveLastRead, stopQuranAudio]
  );

  // Sure veya belirli bir ayeti aç (aktif okuma moduna göre Kitap Sayfası veya Ayet Kartları açar)
  const openSurah = useCallback(
    (surahNum: number, ayahNum: number = 1, knownPage?: number) => {
      stopQuranAudio();
      const meta = getSurahMetaByNum(surahNum);
      const startPage = knownPage || getSurahStartPage(surahNum);
      setActiveSurahNum(surahNum);
      setViewMode('reader');
      setHighlightedAyah(ayahNum);

      if (settings.readingStyle === 'book') {
        // Eğer spesifik bir ayet (örn. Bakara 142 — 2. Cüz başı) istendiyse ve sayfa bilinmiyorsa sure verisinden tam sayfayı bul
        if (ayahNum > 1 && (!knownPage || knownPage === getSurahStartPage(surahNum))) {
          setLoadingPage(true);
          fetchSurahData(surahNum).then((surahList) => {
            const found = surahList?.find((x) => x.numberInSurah === ayahNum);
            const resolvedPage = found?.page || startPage;
            saveLastRead(surahNum, ayahNum, found?.juz || meta.juzStart, resolvedPage, false);
            fetchPageData(resolvedPage, ayahKey(surahNum, ayahNum));
          });
        } else {
          saveLastRead(surahNum, ayahNum, meta.juzStart, startPage, false);
          fetchPageData(startPage, ayahKey(surahNum, ayahNum));
        }
      } else {
        setTargetScrollAyah(ayahNum);
        saveLastRead(surahNum, ayahNum, meta.juzStart, startPage, false);
        fetchSurahData(surahNum);
      }
    },
    [fetchPageData, fetchSurahData, saveLastRead, settings.readingStyle, stopQuranAudio]
  );

  // Görünüm değiştir (Kitap / Sayfa Sayfa <-> Ayet Ayet & Meal) — kaldığı sure/sayfa senkronize kalır
  const switchReadingStyle = (nextStyle: ReadingStyle) => {
    if (nextStyle === settings.readingStyle) return;
    stopQuranAudio();
    setSettings((s) => ({ ...s, readingStyle: nextStyle }));

    if (nextStyle === 'book') {
      const currentAyahObj = ayahs.find((a) => a.numberInSurah === (highlightedAyah || 1));
      const targetPage = currentAyahObj?.page || getSurahStartPage(activeSurahNum);
      fetchPageData(targetPage, ayahKey(activeSurahNum, highlightedAyah || 1));
    } else {
      const selectedItem =
        pageAyahs.find((x) => ayahKey(x.surahNumber, x.numberInSurah) === selectedBookAyahKey) ||
        pageAyahs[0];
      const sNum = selectedItem?.surahNumber || activeSurahNum;
      const aNum = selectedItem?.numberInSurah || 1;
      setActiveSurahNum(sNum);
      setTargetScrollAyah(aNum);
      setHighlightedAyah(aNum);
      fetchSurahData(sNum);
    }
  };

  useEffect(() => {
    if (viewMode !== 'reader' || settings.readingStyle !== 'book' || loadingPage || !selectedBookAyahKey) return;
    const frame = requestAnimationFrame(() => {
      document.querySelector(`[data-mushaf-ayah="${selectedBookAyahKey}"]`)?.scrollIntoView({block:'center'});
    });
    return () => cancelAnimationFrame(frame);
  }, [viewMode, settings.readingStyle, loadingPage, selectedBookAyahKey]);

  // Klavye ok tuşlarıyla sayfa çevirme (Kitap modunda)
  useEffect(() => {
    if (viewMode !== 'reader' || settings.readingStyle !== 'book') return;
    const onKey = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement)?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
      if (e.key === 'ArrowRight' && activePageNum < 604) {
        openPage(activePageNum + 1);
      } else if (e.key === 'ArrowLeft' && activePageNum > 1) {
        openPage(activePageNum - 1);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [viewMode, settings.readingStyle, activePageNum, openPage]);

  // Sure kart görünümünde hedef ayete yumuşak kaydır
  useEffect(() => {
    if (
      viewMode === 'reader' &&
      settings.readingStyle === 'cards' &&
      !loadingSurah &&
      ayahs.length > 0 &&
      targetScrollAyah
    ) {
      const timer = setTimeout(() => {
        const el = document.querySelector(`[data-quran-ayah="${targetScrollAyah}"]`);
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'center' });
        setTargetScrollAyah(null);
      }, 120);
      return () => clearTimeout(timer);
    }
  }, [viewMode, settings.readingStyle, loadingSurah, ayahs, targetScrollAyah]);

  // =========================================================================
  // GERÇEK ERKEK KÂRİ SESLİ TİLAVET — SAYFA SAYFA OTOMATİK SAYFA ÇEVİREREK ÇALAR!
  // =========================================================================
  const playBookFromAyah = (startSurah: number, startAyah: number) => {
    stopAllAudio();
    const targetKey = ayahKey(startSurah, startAyah);
    if (playingKey === targetKey) {
      stopQuranAudio();
      return;
    }

    stopQuranAudio();
    const token = ++playTokenRef.current;

    const playOnPageList = (list: QuranPageAyahItem[], idx: number, pageNum: number) => {
      if (token !== playTokenRef.current) return;
      const item = list[idx];
      if (!item) {
        // Sayfanın son ayeti bitti -> otomatik sonraki sayfaya geç ve okumaya devam et!
        if (autoAdvanceRef.current && pageNum < 604) {
          const nextPage = pageNum + 1;
          setLoadingPage(true);
          setActivePageNum(nextPage);
          loadMushafPage(nextPage, lang).then((nextItems) => {
            if (token !== playTokenRef.current) return;
            if (nextItems && nextItems.length > 0) {
              setPageAyahs(nextItems);
              setActiveSurahNum(nextItems[0].surahNumber);
              setLoadingPage(false);
              if (nextPage < 604) loadMushafPage(nextPage + 1, lang).catch(() => {});
              playOnPageList(nextItems, 0, nextPage);
            } else {
              setLoadingPage(false);
              stopQuranAudio();
            }
          });
        } else {
          stopQuranAudio();
        }
        return;
      }

      const key = ayahKey(item.surahNumber, item.numberInSurah);
      setAudioLoadingKey(key);
      setPlayingKey(key);
      setSelectedBookAyahKey(key);
      saveLastRead(item.surahNumber, item.numberInSurah, item.juz, pageNum, false);

      const url = `https://everyayah.com/data/${reciter}/${pad3(item.surahNumber)}${pad3(item.numberInSurah)}.mp3`;
      const audio = new Audio(url);
      audioRef.current = audio;

      audio.onplaying = () => {
        if (token !== playTokenRef.current) return;
        setAudioLoadingKey(null);
        const reciterLabel = ARABIC_RECITERS.find((r) => r.id === reciter)?.name || 'Afâsî';
        if (typeof navigator !== 'undefined' && 'mediaSession' in navigator) {
          navigator.mediaSession.metadata = new MediaMetadata({
            title: `Sayfa ${pageNum} • ${item.surahNameTr} ${item.numberInSurah}. Ayet`,
            artist: reciterLabel,
            album: 'Nur-u Dua & Ezan Vakitleri • Kur’an-ı Kerim',
          });
          navigator.mediaSession.setActionHandler('pause', () => stopQuranAudio());
          navigator.mediaSession.setActionHandler('stop', () => stopQuranAudio());
        }
      };

      audio.onended = () => {
        if (token !== playTokenRef.current) return;
        if (autoAdvanceRef.current) {
          playOnPageList(list, idx + 1, pageNum);
        } else {
          setPlayingKey(null);
          setAudioLoadingKey(null);
        }
      };

      audio.onerror = () => {
        if (token !== playTokenRef.current) return;
        setAudioLoadingKey(null);
        setPlayingKey(null);
      };

      audio.play().catch(() => {
        if (token !== playTokenRef.current) return;
        setAudioLoadingKey(null);
        setPlayingKey(null);
      });
    };

    const startIdx = Math.max(
      0,
      pageAyahs.findIndex((a) => a.surahNumber === startSurah && a.numberInSurah === startAyah)
    );
    playOnPageList(pageAyahs, startIdx, activePageNum);
  };

  // Ayet Ayet kart görünümü için sesli oynatma
  const playFromCardAyah = (startAyahNum: number) => {
    stopAllAudio();
    const targetKey = ayahKey(activeSurahNum, startAyahNum);
    if (playingKey === targetKey) {
      stopQuranAudio();
      return;
    }

    stopQuranAudio();
    const token = ++playTokenRef.current;

    const playSingle = (ayahNum: number) => {
      if (token !== playTokenRef.current) return;
      const item = ayahs.find((a) => a.numberInSurah === ayahNum);
      if (!item) {
        stopQuranAudio();
        return;
      }

      const key = ayahKey(activeSurahNum, ayahNum);
      setAudioLoadingKey(key);
      setPlayingKey(key);
      saveLastRead(activeSurahNum, ayahNum, item.juz, item.page, false);

      const el = document.querySelector(`[data-quran-ayah="${ayahNum}"]`);
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'center' });

      const url = `https://everyayah.com/data/${reciter}/${pad3(activeSurahNum)}${pad3(ayahNum)}.mp3`;
      const audio = new Audio(url);
      audioRef.current = audio;

      audio.onplaying = () => {
        if (token !== playTokenRef.current) return;
        setAudioLoadingKey(null);
        const reciterLabel = ARABIC_RECITERS.find((r) => r.id === reciter)?.name || 'Afâsî';
        if (typeof navigator !== 'undefined' && 'mediaSession' in navigator) {
          navigator.mediaSession.metadata = new MediaMetadata({
            title: `${activeSurahMeta.turkishName} Suresi — ${ayahNum}. Ayet`,
            artist: reciterLabel,
            album: 'Nur-u Dua & Ezan Vakitleri • Kur’an-ı Kerim',
          });
          navigator.mediaSession.setActionHandler('pause', () => stopQuranAudio());
          navigator.mediaSession.setActionHandler('stop', () => stopQuranAudio());
        }
      };

      audio.onended = () => {
        if (token !== playTokenRef.current) return;
        if (autoAdvanceRef.current && ayahNum < activeSurahMeta.ayahCount) {
          playSingle(ayahNum + 1);
        } else {
          setPlayingKey(null);
          setAudioLoadingKey(null);
        }
      };

      audio.onerror = () => {
        if (token !== playTokenRef.current) return;
        setAudioLoadingKey(null);
        setPlayingKey(null);
      };

      audio.play().catch(() => {
        if (token !== playTokenRef.current) return;
        setAudioLoadingKey(null);
        setPlayingKey(null);
      });
    };

    playSingle(startAyahNum);
  };

  const toggleBookmark = (surahNum: number, ayah: QuranAyahItem, pageNum?: number) => {
    const meta = getSurahMetaByNum(surahNum);
    const id = ayahKey(surahNum, ayah.numberInSurah);
    if (!bookmarks.some(b => b.id === id)) saveLastRead(surahNum, ayah.numberInSurah, ayah.juz, pageNum || ayah.page, true);
    setBookmarks((prev) => {
      if (prev.some((b) => b.id === id)) {
        return prev.filter((b) => b.id !== id);
      }
      return [
        {
          id,
          surahNumber: surahNum,
          surahName: meta.turkishName,
          ayahNumber: ayah.numberInSurah,
          page: pageNum || ayah.page || getSurahStartPage(surahNum),
          arabicPreview: ayah.arabic.slice(0, 75),
          savedAt: new Date().toLocaleDateString('tr-TR'),
        },
        ...prev,
      ];
    });
  };

  const toggleSurahCompleted = (surahNum: number) => {
    setCompletedSurahs((prev) =>
      prev.includes(surahNum) ? prev.filter((n) => n !== surahNum) : [...prev, surahNum]
    );
  };

  const handleShareAyah = (surahNum: number, ayah: QuranAyahItem) => {
    const meta = getSurahMetaByNum(surahNum);
    const text = [
      `📖 *${meta.turkishName} Suresi, ${ayah.numberInSurah}. Ayet*`,
      '',
      ayah.arabic,
      '',
      ayah.translationTr,
      '',
      '— Nur-u Dua & Ezan Vakitleri (Ücretsiz Kur’an-ı Kerim)',
    ].join('\n');
    openWhatsAppText(text);
  };

  const handleCopyAyah = async (surahNum: number, ayah: QuranAyahItem) => {
    const meta = getSurahMetaByNum(surahNum);
    const txt = `${meta.turkishName} ${ayah.numberInSurah}\n${ayah.arabic}\n${ayah.translationTr}`;
    const ok = await copyTextSafe(txt);
    if (ok) {
      const k = ayahKey(surahNum, ayah.numberInSurah);
      setCopiedKey(k);
      setTimeout(() => setCopiedKey(null), 1600);
    }
  };

  // Mevcut Mushaf sayfasını sure bloklarına ayır (aynı sayfada birden fazla sure olabilir, örn. 604. sayfa)
  const pageSurahBlocks = useMemo(() => {
    const blocks: { surahNumber: number; items: QuranPageAyahItem[] }[] = [];
    for (const item of pageAyahs) {
      const last = blocks[blocks.length - 1];
      if (last && last.surahNumber === item.surahNumber) {
        last.items.push(item);
      } else {
        blocks.push({ surahNumber: item.surahNumber, items: [item] });
      }
    }
    return blocks;
  }, [pageAyahs]);

  const selectedBookAyah = useMemo(() => {
    if (!pageAyahs.length) return null;
    return (
      pageAyahs.find((a) => ayahKey(a.surahNumber, a.numberInSurah) === selectedBookAyahKey) ||
      pageAyahs[0]
    );
  }, [pageAyahs, selectedBookAyahKey]);

  const pageHeaderSurahLabel = useMemo(() => {
    if (!pageSurahBlocks.length) return activeSurahMeta.turkishName;
    const names = pageSurahBlocks.map((b) => getSurahMetaByNum(b.surahNumber).turkishName);
    return Array.from(new Set(names)).join(' • ');
  }, [pageSurahBlocks, activeSurahMeta.turkishName]);

  // Cüz yanında Türkçe hangi sure ve ayet aralığında olunduğunu net gösterir
  const pageSurahRangeNote = useMemo(() => {
    if (!pageSurahBlocks.length) return `${activeSurahMeta.turkishName} Suresi`;
    return pageSurahBlocks
      .map((b) => {
        const name = getSurahMetaByNum(b.surahNumber).turkishName;
        const firstA = b.items[0]?.numberInSurah;
        const lastA = b.items[b.items.length - 1]?.numberInSurah;
        if (!firstA) return `${name} Suresi`;
        return firstA === lastA
          ? `${name} (${firstA}. Ayet)`
          : `${name} (${firstA}–${lastA}. Ayet)`;
      })
      .join(' • ');
  }, [pageSurahBlocks, activeSurahMeta.turkishName]);

  const pageHeaderArabicLabel = useMemo(() => {
    if (!pageSurahBlocks.length) return activeSurahMeta.arabicName;
    return getSurahMetaByNum(pageSurahBlocks[0].surahNumber).arabicName;
  }, [pageSurahBlocks, activeSurahMeta.arabicName]);

  const currentPageJuz = pageAyahs[0]?.juz || activeSurahMeta.juzStart;

  const filteredSurahs = useMemo(() => {
    const q = normalizeTr(search.trim());
    if (!q) return QURAN_SURAHS_114;
    return QURAN_SURAHS_114.filter(
      (s) =>
        normalizeTr(s.turkishName).includes(q) ||
        normalizeTr(s.meaningTr).includes(q) ||
        String(s.number) === q
    );
  }, [search]);

  const arabicFontFamily = ARABIC_FONT_FAMILY_MAP[settings.arabicFont] || "'Amiri', serif";
  const hatimPercent = Math.round((completedSurahs.length / 114) * 100);

  // Kâğıt rengi stilleri (Gerçek Mushaf Kremi / Uygulama Teması / Gece Mushafı)
  const mushafSheetClasses =
    settings.paperStyle === 'mushaf'
      ? 'bg-[#FBF6E8] text-[#17231B] border-[#C9A86A] shadow-[0_14px_40px_rgba(36,28,12,0.12)]'
      : settings.paperStyle === 'night'
      ? 'bg-[#151A17] text-[#F1EAD8] border-[#6E5B37] shadow-[0_14px_40px_rgba(0,0,0,0.45)]'
      : 't-card border';

  const mushafInnerFrameBorder =
    settings.paperStyle === 'mushaf'
      ? 'border-[#C9A86A]/70'
      : settings.paperStyle === 'night'
      ? 'border-[#8D7342]/45'
      : 'border-current/15';

  const mushafBannerClasses =
    settings.paperStyle === 'mushaf'
      ? 'bg-gradient-to-r from-[#EFE3C2] via-[#F7EED4] to-[#EFE3C2] border-[#C59E56] text-[#12372A]'
      : settings.paperStyle === 'night'
      ? 'bg-gradient-to-r from-[#1E2722] via-[#25312A] to-[#1E2722] border-[#8D7342]/60 text-[#E8CFA0]'
      : 't-subtle border';

  // =========================================================================
  // GÖRÜNÜM 1: 114 SURE • 30 CÜZ • 604 SAYFA MUSHAF ANA EKRANI
  // =========================================================================
  if (viewMode === 'index') {
    return (
      <div className="max-w-5xl mx-auto space-y-6 pb-20 animate-fadeIn">
        <OfflineQuranControls lang={lang} />
        {/* HERO + KALDIĞIN YERDEN DEVAM ET */}
        <div className="t-hero rounded-3xl p-6 sm:p-7 border border-white/10 shadow-lg space-y-4">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div className="space-y-1.5">
              <div className="inline-flex items-center space-x-2 text-[11px] font-bold uppercase tracking-wider px-3 py-1 rounded-full bg-white/15">
                <BookOpen className="w-3.5 h-3.5" />
                <span>604 {ui.pageWord} • {ui.tab114Surahs} • {ui.tab30Juz} • {mealEditionInfo.label}</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold">{ui.quranTitle}</h2>
              <p className="text-xs sm:text-sm opacity-90 max-w-2xl">
                {ui.quranSubtitle}
              </p>
            </div>

            {/* Hatim İlerleme */}
            <div className="bg-black/25 rounded-2xl px-4 py-3 border border-white/10 min-w-[200px] space-y-1.5">
              <div className="flex items-center justify-between text-xs font-bold">
                <span>{ui.hatimProgress}</span>
                <span>
                  {completedSurahs.length} / 114 (%{hatimPercent})
                </span>
              </div>
              <div className="w-full h-2 rounded-full bg-white/20 overflow-hidden">
                <div
                  className="h-full bg-amber-400 rounded-full transition-all"
                  style={{ width: `${hatimPercent}%` }}
                />
              </div>
            </div>
          </div>

          {/* KALDIĞINIZ YERDEN DEVAM EDİN KARTI */}
          <div className="bg-white/12 rounded-2xl p-4 border border-white/15 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center space-x-3">
              <div className="w-11 h-11 rounded-2xl bg-amber-400 text-slate-950 flex items-center justify-center shrink-0">
                <History className="w-5 h-5" />
              </div>
              <div>
                <div className="text-[11px] uppercase tracking-wider font-bold text-amber-300">
                  {ui.continueReading}
                </div>
                {resumeReading ? (
                  <div className="text-sm sm:text-base font-extrabold">
                    {ui.pageWord} {resumeReading.page || getSurahStartPage(resumeReading.surahNumber)} •{' '}
                    {resumeReading.surahNumber}. {resumeReading.surahName} • {resumeReading.ayahNumber}. {ui.ayahWord}
                    <span className="text-xs font-normal opacity-80 ml-2">
                      ({resumeReading.juz}. {ui.juzWord} • {resumeReading.updatedAt})
                    </span>
                  </div>
                ) : (
                  <div className="text-sm font-bold opacity-90">
                    Okumaya 1. Sayfa (Fâtiha Suresi) ile başlayın; kaldığınız sayfa ve ayet otomatik kaydedilir.
                  </div>
                )}
              </div>
            </div>

            <button
              type="button"
              onClick={() =>
                resumeReading
                  ? openSurah(resumeReading.surahNumber, resumeReading.ayahNumber, resumeReading.page)
                  : openPage(1)
              }
              className="px-4 py-2.5 rounded-2xl text-xs font-extrabold bg-amber-400 hover:bg-amber-300 text-slate-950 inline-flex items-center space-x-1.5 cursor-pointer shadow"
            >
              <span>{resumeReading ? ui.continuePageBtn : ui.openMushafBtn}</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          {/* HIZLI SAYFA AÇ (1-604) + POPÜLER SURELER */}
          <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-[11px] font-bold opacity-80">
                {isTr ? 'Hızlı Aç:' : lang === 'es' ? 'Acceso rápido:' : lang === 'de' ? 'Schnellzugriff:' : lang === 'fr' ? 'Accès rapide:' : lang === 'ar' ? 'فتح سريع:' : 'Quick Open:'}
              </span>
              {[1, 36, 67, 78, 48, 55, 56, 18].map((sNum) => {
                const sMeta = getSurahMetaByNum(sNum);
                return (
                  <button
                    key={sNum}
                    type="button"
                    onClick={() => openSurah(sNum, 1)}
                    className="px-3 py-1 rounded-full text-xs font-bold bg-white/15 hover:bg-white/25 transition-colors cursor-pointer"
                  >
                    {getLocalizedSurahName(sMeta, lang)}
                  </button>
                );
              })}
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                const p = parseInt(indexPageJump, 10);
                if (p >= 1 && p <= 604) {
                  openPage(p, null, true);
                }
              }}
              className="flex items-center space-x-1.5 bg-black/20 rounded-2xl px-2.5 py-1.5 border border-white/15"
            >
              <span className="text-[11px] font-bold opacity-85 whitespace-nowrap">{ui.pageWord} (1–604):</span>
              <input
                type="number"
                min={1}
                max={604}
                value={indexPageJump}
                onChange={(e) => setIndexPageJump(e.target.value)}
                placeholder="440"
                className="w-20 bg-white/15 text-white placeholder-white/60 rounded-xl px-2 py-1 text-xs font-bold focus:outline-none"
              />
              <button
                type="submit"
                className="px-2.5 py-1 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 text-xs font-extrabold cursor-pointer"
              >
                {isTr ? 'Aç' : lang === 'es' ? 'Abrir' : lang === 'de' ? 'Öffnen' : lang === 'fr' ? 'Ouvrir' : lang === 'ar' ? 'فتح' : 'Open'}
              </button>
            </form>
          </div>
        </div>

        {/* SEKMELER: 114 SURE | 30 CÜZ | AYRAÇLARIM + ARAMA */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap gap-2">
            {[
              { id: 'surahs', label: ui.tab114Surahs },
              { id: 'juz', label: ui.tab30Juz },
              { id: 'bookmarks', label: `${ui.tabBookmarks} (${bookmarks.length})` },
            ].map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => setIndexTab(t.id as any)}
                className={`px-4 py-2 rounded-2xl text-xs font-bold border cursor-pointer transition-all ${
                  indexTab === t.id ? 't-accent-btn border-transparent shadow' : 't-card'
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>

          {indexTab === 'surahs' && (
            <div className="relative w-full sm:w-72">
              <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 t-muted" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder={
                  isTr
                    ? 'Sure adı veya numarası ara (örn. Yasin, 36)...'
                    : lang === 'es'
                    ? 'Buscar sura por nombre o número (ej. Ya-Sin, 36)...'
                    : lang === 'de'
                    ? 'Sure nach Name oder Nummer suchen (z. B. Ya-Sin, 36)...'
                    : lang === 'fr'
                    ? 'Rechercher une sourate (ex. Ya-Sin, 36)...'
                    : lang === 'ar'
                    ? 'ابحث عن السورة بالاسم أو الرقم (مثل: يس، 36)...'
                    : 'Search surah by name or number (e.g. Ya-Sin, 36)...'
                }
                className="t-card w-full pl-9 pr-3 py-2 rounded-2xl border text-xs font-semibold focus:outline-none"
              />
            </div>
          )}
        </div>

        {/* 114 SURE LİSTESİ */}
        {indexTab === 'surahs' && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {filteredSurahs.map((s) => {
              const isDone = completedSurahs.includes(s.number);
              const isLast = lastRead?.surahNumber === s.number;
              const startPage = getSurahStartPage(s.number);
              return (
                <button
                  key={s.number}
                  type="button"
                  onClick={() =>
                    openSurah(
                      s.number,
                      isLast ? lastRead.ayahNumber : 1,
                      isLast ? lastRead.page : startPage
                    )
                  }
                  className={`t-card rounded-2xl p-4 border text-left flex items-center justify-between gap-3 hover:border-emerald-500/60 transition-all cursor-pointer ${
                    isLast ? 'ring-2 ring-amber-400/70' : ''
                  }`}
                >
                  <div className="flex items-center space-x-3 min-w-0">
                    <div
                      className={`w-9 h-9 rounded-xl text-xs font-black flex items-center justify-center shrink-0 ${
                        isDone ? 'bg-emerald-600 text-white' : 't-accent-soft'
                      }`}
                    >
                      {s.number}
                    </div>
                    <div className="min-w-0">
                      <div className="font-extrabold text-sm flex items-center space-x-1.5">
                        <span className="truncate">{getLocalizedSurahName(s, lang)}</span>
                        {isDone && <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0" />}
                      </div>
                      <div className="text-[11px] t-muted truncate">
                        {isTr
                          ? `Sayfa ${startPage} • ${s.ayahCount} Ayet • ${s.meaningTr}`
                          : `${ui.pageWord} ${startPage} • ${s.ayahCount} ${ui.ayahWord} • ${ui.juzWord} ${s.juzStart}`}
                      </div>
                      {isLast && (
                        <div className="text-[10px] font-bold text-amber-600 mt-0.5">
                          ● {ui.continueReading}: {ui.pageWord} {lastRead.page || startPage}, {lastRead.ayahNumber}
                        </div>
                      )}
                    </div>
                  </div>
                  <div
                    className="text-xl shrink-0 opacity-90"
                    dir="rtl"
                    style={{ fontFamily: arabicFontFamily }}
                  >
                    {s.arabicName}
                  </div>
                </button>
              );
            })}
          </div>
        )}

        {/* 30 CÜZ LİSTESİ */}
        {indexTab === 'juz' && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {JUZ_LIST_30.map((j) => {
              const pStart = getJuzStartPage(j.juz);
              return (
                <button
                  key={j.juz}
                  type="button"
                  onClick={() => openSurah(j.surahNumber, j.ayahNumber, pStart)}
                  className="t-card rounded-2xl p-4 border text-left flex items-center justify-between hover:border-emerald-500/60 transition-all cursor-pointer"
                >
                  <div className="flex items-center space-x-3">
                    <div className="t-accent-btn w-10 h-10 rounded-xl text-xs font-black flex items-center justify-center">
                      {j.juz}. Cüz
                    </div>
                    <div className="min-w-0">
                      <div className="font-extrabold text-sm truncate">{j.surahRangeTr}</div>
                      <div className="text-[11px] t-muted truncate">
                        Sayfa {pStart} • Başlangıç: {j.label}
                      </div>
                    </div>
                  </div>
                  <ChevronRight className="w-4 h-4 t-muted" />
                </button>
              );
            })}
          </div>
        )}

        {/* AYRAÇLARIM (YER İMLERİ) */}
        {indexTab === 'bookmarks' && (
          <div className="space-y-3">
            {bookmarks.length === 0 ? (
              <div className="t-card rounded-3xl p-8 border text-center text-sm t-muted">
                Henüz ayraç eklemediniz. Mushaf sayfasında herhangi bir ayete dokunup ayraç
                simgesine basarak yer imi ekleyebilirsiniz.
              </div>
            ) : (
              bookmarks.map((b) => (
                <div
                  key={b.id}
                  className="t-card rounded-2xl p-4 border flex flex-wrap items-center justify-between gap-3"
                >
                  <button
                    type="button"
                    onClick={() => openSurah(b.surahNumber, b.ayahNumber, b.page)}
                    className="text-left flex-1 min-w-0 cursor-pointer"
                  >
                    <div className="font-extrabold text-sm">
                      Sayfa {b.page || getSurahStartPage(b.surahNumber)} • {b.surahNumber}. {b.surahName} Suresi — {b.ayahNumber}. Ayet
                    </div>
                    <div
                      dir="rtl"
                      className="text-base mt-1 truncate opacity-85"
                      style={{ fontFamily: arabicFontFamily }}
                    >
                      {b.arabicPreview}
                    </div>
                  </button>
                  <button
                    type="button"
                    onClick={() => openSurah(b.surahNumber, b.ayahNumber, b.page)}
                    className="t-accent-btn px-3.5 py-2 rounded-xl text-xs font-bold cursor-pointer"
                  >
                    Sayfaya Git →
                  </button>
                </div>
              ))
            )}
          </div>
        )}
      </div>
    );
  }

  // =========================================================================
  // GÖRÜNÜM 2: KUR'AN-I KERİM OKUYUCU (SAYFA SAYFA KİTAP + AYET AYET MODU)
  // =========================================================================
  const isBookMode = settings.readingStyle === 'book';
  const currentSurahForHatim = isBookMode
    ? selectedBookAyah?.surahNumber || activeSurahNum
    : activeSurahNum;
  const currentSurahForHatimMeta = getSurahMetaByNum(currentSurahForHatim);
  const isSurahDone = completedSurahs.includes(currentSurahForHatim);

  return (
    <div className="max-w-4xl mx-auto space-y-4 pb-24 animate-fadeIn">
      {/* ÜST KONTROL ÇUBUĞU */}
      <div className="t-card rounded-3xl p-4 border shadow-sm space-y-3.5">
        <div className="flex flex-wrap items-center justify-between gap-2.5">
          {/* Sol: Geri + Başlık */}
          <div className="flex items-center space-x-2.5">
            <button
              type="button"
              onClick={() => {
                stopQuranAudio();
                setViewMode('index');
              }}
              className="t-subtle px-3 py-2 rounded-xl border text-xs font-bold inline-flex items-center space-x-1.5 cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>{ui.indexBtn}</span>
            </button>
            <div>
              <h2 className="text-base sm:text-lg font-extrabold leading-tight">
                {isBookMode
                  ? `${ui.pageWord} ${activePageNum} / 604 — ${pageHeaderSurahLabel}`
                  : `${activeSurahMeta.number}. ${activeSurahMeta.turkishName}`}
              </h2>
              <div className="text-[11px] t-muted">
                {isBookMode
                  ? `${currentPageJuz}. ${ui.juzWord} • ${mealEditionInfo.label}`
                  : `${activeSurahMeta.ayahCount} ${ui.ayahWord} • ${activeSurahMeta.juzStart}. ${ui.juzWord} • ${mealEditionInfo.label}`}
              </div>
            </div>
          </div>

          {/* Sağ: Görünüm Seçici + Harf Ayarları */}
          <div className="flex flex-wrap items-center gap-2">
            {/* 2 MOD GEÇİŞİ: KİTAP (SAYFA SAYFA) <-> AYET AYET */}
            <div className="t-subtle p-1 rounded-2xl border inline-flex items-center">
              <button
                type="button"
                onClick={() => switchReadingStyle('book')}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold inline-flex items-center space-x-1.5 cursor-pointer transition-all ${
                  isBookMode ? 't-accent-btn shadow-sm' : 'opacity-80 hover:opacity-100'
                }`}
              >
                <BookOpen className="w-3.5 h-3.5" />
                <span>{ui.bookModeBtn}</span>
              </button>
              <button
                type="button"
                onClick={() => switchReadingStyle('cards')}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold inline-flex items-center space-x-1.5 cursor-pointer transition-all ${
                  !isBookMode ? 't-accent-btn shadow-sm' : 'opacity-80 hover:opacity-100'
                }`}
              >
                <List className="w-3.5 h-3.5" />
                <span>{ui.cardsModeBtn}</span>
              </button>
            </div>

            <button
              type="button"
              onClick={() => setShowTextSettings((v) => !v)}
              className={`px-3 py-2 rounded-xl text-xs font-bold inline-flex items-center space-x-1.5 border cursor-pointer ${
                showTextSettings ? 't-accent-btn border-transparent' : 't-subtle'
              }`}
            >
              <SlidersHorizontal className="w-3.5 h-3.5" />
              <span>{ui.fontSettingsBtn}</span>
            </button>
          </div>
        </div>

        {/* HIZLI EYLEM ÇUBUĞU: DİNLE + BURADA KALDIM + SAYFA ÇEVİRME */}
        <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-current/10">
          <div className="flex flex-wrap items-center gap-2">
            {/* Dinle / Durdur */}
            <button
              type="button"
              onClick={() => {
                if (playingKey) {
                  stopQuranAudio();
                } else if (isBookMode) {
                  const target = selectedBookAyah || pageAyahs[0];
                  if (target) playBookFromAyah(target.surahNumber, target.numberInSurah);
                } else {
                  playFromCardAyah(highlightedAyah || 1);
                }
              }}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold inline-flex items-center space-x-1.5 cursor-pointer shadow-sm ${
                playingKey ? 'bg-rose-600 text-white' : 'bg-emerald-600 hover:bg-emerald-500 text-white'
              }`}
            >
              {playingKey ? <Square className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5" />}
              <span>
                {playingKey
                  ? `${ui.stop} (${playingKey.split(':')[1]})`
                  : isBookMode
                  ? ui.listenPageBtn
                  : ui.listenSurahBtn}
              </span>
            </button>

            {/* Burada Kaldım (Tek Tıkla Kayıt) */}
            <button
              type="button"
              onClick={() => {
                if (isBookMode && selectedBookAyah) {
                  saveLastRead(
                    selectedBookAyah.surahNumber,
                    selectedBookAyah.numberInSurah,
                    selectedBookAyah.juz,
                    activePageNum,
                    true
                  );
                } else if (!isBookMode) {
                  const aNum = highlightedAyah || 1;
                  const aObj = ayahs.find((x) => x.numberInSurah === aNum);
                  saveLastRead(activeSurahNum, aNum, aObj?.juz, aObj?.page, true);
                }
              }}
              className="px-3.5 py-2 rounded-xl text-xs font-bold inline-flex items-center space-x-1.5 cursor-pointer bg-amber-400 hover:bg-amber-300 text-slate-950 shadow-sm"
            >
              <MapPin className="w-3.5 h-3.5" />
              <span>{ui.iStoppedHereBtn}</span>
            </button>

            {/* Kitap modunda Sayfa Altı Meal aç/kapa */}
            {isBookMode && (
              <button
                type="button"
                onClick={() =>
                  setSettings((s) => ({ ...s, showPageMealBelow: !s.showPageMealBelow }))
                }
                className={`px-3 py-2 rounded-xl text-xs font-bold border inline-flex items-center space-x-1.5 cursor-pointer ${
                  settings.showPageMealBelow ? 't-accent-btn border-transparent' : 't-subtle'
                }`}
              >
                <FileText className="w-3.5 h-3.5" />
                <span>{settings.showPageMealBelow ? ui.pageMealOnBtn : ui.showPageMealBtn}</span>
              </button>
            )}
          </div>

          {/* Sağ: Kitap modunda Hızlı Sayfa Git (1-604) */}
          {isBookMode ? (
            <div className="flex items-center space-x-1.5">
              <button
                type="button"
                disabled={activePageNum <= 1}
                onClick={() => openPage(activePageNum - 1)}
                className="t-subtle px-2.5 py-1.5 rounded-xl border text-xs font-bold inline-flex items-center space-x-1 disabled:opacity-40 cursor-pointer"
                title="Önceki Sayfa"
              >
                <ChevronLeft className="w-4 h-4" />
                <span className="hidden sm:inline">Önceki</span>
              </button>
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  const p = parseInt(jumpPageInput, 10);
                  if (p >= 1 && p <= 604) {
                    openPage(p);
                    setJumpPageInput('');
                  }
                }}
                className="flex items-center space-x-1"
              >
                <input
                  type="number"
                  min={1}
                  max={604}
                  value={jumpPageInput}
                  onChange={(e) => setJumpPageInput(e.target.value)}
                  placeholder={`Syf ${activePageNum}`}
                  className="t-card w-20 px-2 py-1.5 rounded-xl border text-xs font-bold text-center focus:outline-none"
                />
                <button
                  type="submit"
                  className="t-accent-btn px-2.5 py-1.5 rounded-xl text-xs font-bold cursor-pointer"
                >
                  Git
                </button>
              </form>
              <button
                type="button"
                disabled={activePageNum >= 604}
                onClick={() => openPage(activePageNum + 1)}
                className="t-accent-btn px-2.5 py-1.5 rounded-xl text-xs font-bold inline-flex items-center space-x-1 disabled:opacity-40 cursor-pointer"
                title="Sonraki Sayfa"
              >
                <span className="hidden sm:inline">Sonraki</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          ) : (
            <button
              type="button"
              onClick={() => toggleSurahCompleted(activeSurahNum)}
              className={`px-3 py-2 rounded-xl text-xs font-bold border inline-flex items-center space-x-1 cursor-pointer ${
                isSurahDone ? 'bg-emerald-600 text-white border-emerald-600' : 't-subtle'
              }`}
            >
              <CheckCircle2 className="w-3.5 h-3.5" />
              <span>{isSurahDone ? 'Okundu ✓' : 'Sure Bitti'}</span>
            </button>
          )}
        </div>

        {/* KAYDEDİLDİ BİLDİRİM ŞERİDİ */}
        {savedToast && (
          <div className="px-3.5 py-2 rounded-xl bg-amber-400/20 border border-amber-500/40 text-xs font-extrabold flex items-center space-x-2">
            <CheckCircle2 className="w-4 h-4 text-amber-600 shrink-0" />
            <span>{savedToast}</span>
          </div>
        )}

        {/* HARF BÜYÜKLÜĞÜ, SATIR ARALIĞI, KÂĞIT RENGİ VE KÂRİ AYARLARI */}
        {showTextSettings && (
          <div className="t-subtle rounded-2xl p-4 border space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Arapça Harf Boyutu */}
              <div className="space-y-2">
                <div className="flex items-center justify-between text-xs font-bold">
                  <span className="flex items-center space-x-1.5">
                    <Type className="w-3.5 h-3.5" />
                    <span>Arapça Harf Büyüklüğü</span>
                  </span>
                  <span className="t-accent-soft px-2 py-0.5 rounded-full font-black">
                    {settings.arabicSizePx} px
                  </span>
                </div>
                <div className="flex items-center space-x-2">
                  <button
                    type="button"
                    onClick={() =>
                      setSettings((s) => ({ ...s, arabicSizePx: Math.max(18, s.arabicSizePx - 2) }))
                    }
                    className="t-card px-2.5 py-1 rounded-lg border text-xs font-black cursor-pointer"
                  >
                    A-
                  </button>
                  <input
                    type="range"
                    min={18}
                    max={52}
                    step={2}
                    value={settings.arabicSizePx}
                    onChange={(e) =>
                      setSettings((s) => ({ ...s, arabicSizePx: Number(e.target.value) }))
                    }
                    className="flex-1 accent-emerald-600 cursor-pointer"
                  />
                  <button
                    type="button"
                    onClick={() =>
                      setSettings((s) => ({ ...s, arabicSizePx: Math.min(52, s.arabicSizePx + 2) }))
                    }
                    className="t-card px-2.5 py-1 rounded-lg border text-xs font-black cursor-pointer"
                  >
                    A+
                  </button>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {[
                    { label: 'Küçük', px: 22 },
                    { label: 'Orta', px: 28 },
                    { label: 'Büyük', px: 36 },
                    { label: 'Çok Büyük', px: 44 },
                  ].map((preset) => (
                    <button
                      key={preset.px}
                      type="button"
                      onClick={() => setSettings((s) => ({ ...s, arabicSizePx: preset.px }))}
                      className={`px-2.5 py-1 rounded-lg text-[11px] font-bold border cursor-pointer ${
                        settings.arabicSizePx === preset.px
                          ? 't-accent-btn border-transparent'
                          : 't-card'
                      }`}
                    >
                      {preset.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Satır Aralığı + Türkçe Meal Boyutu */}
              <div className="space-y-2">
                <div className="flex items-center justify-between text-xs font-bold">
                  <span>Türkçe Meal &amp; Okunuş Boyutu</span>
                  <span className="t-accent-soft px-2 py-0.5 rounded-full font-black">
                    {settings.turkishSizePx} px
                  </span>
                </div>
                <div className="flex items-center space-x-2">
                  <button
                    type="button"
                    onClick={() =>
                      setSettings((s) => ({ ...s, turkishSizePx: Math.max(12, s.turkishSizePx - 1) }))
                    }
                    className="t-card px-2.5 py-1 rounded-lg border text-xs font-black cursor-pointer"
                  >
                    A-
                  </button>
                  <input
                    type="range"
                    min={12}
                    max={24}
                    step={1}
                    value={settings.turkishSizePx}
                    onChange={(e) =>
                      setSettings((s) => ({ ...s, turkishSizePx: Number(e.target.value) }))
                    }
                    className="flex-1 accent-emerald-600 cursor-pointer"
                  />
                  <button
                    type="button"
                    onClick={() =>
                      setSettings((s) => ({ ...s, turkishSizePx: Math.min(24, s.turkishSizePx + 1) }))
                    }
                    className="t-card px-2.5 py-1 rounded-lg border text-xs font-black cursor-pointer"
                  >
                    A+
                  </button>
                </div>

                <div className="flex flex-wrap items-center gap-1.5 pt-0.5">
                  <span className="text-[11px] font-bold t-muted">Satır Aralığı:</span>
                  {[
                    { label: 'Sıkı', val: 1.9 },
                    { label: 'Normal', val: 2.35 },
                    { label: 'Rahat (Geniş)', val: 2.8 },
                  ].map((lh) => (
                    <button
                      key={lh.val}
                      type="button"
                      onClick={() => setSettings((s) => ({ ...s, arabicLineHeight: lh.val }))}
                      className={`px-2.5 py-1 rounded-lg text-[11px] font-bold border cursor-pointer ${
                        settings.arabicLineHeight === lh.val
                          ? 't-accent-btn border-transparent'
                          : 't-card'
                      }`}
                    >
                      {lh.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Hat Stili, Erkek Kâri ve Mushaf Kâğıt Rengi */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2 border-t border-current/10">
              <label className="space-y-1 text-[11px] font-bold block">
                <span>Arapça Hat Stili</span>
                <select
                  value={settings.arabicFont}
                  onChange={(e) =>
                    setSettings((s) => ({ ...s, arabicFont: e.target.value as ArabicFontId }))
                  }
                  className="t-card w-full rounded-xl px-2.5 py-2 border text-xs font-bold"
                >
                  {ARABIC_FONTS.map((f) => (
                    <option key={f.id} value={f.id}>
                      {f.name}
                    </option>
                  ))}
                </select>
              </label>

              <label className="space-y-1 text-[11px] font-bold block">
                <span>Kur’an Okuyucu (Erkek Kâri)</span>
                <select
                  value={reciter}
                  onChange={(e) => setReciter(e.target.value as ArabicReciterId)}
                  className="t-card w-full rounded-xl px-2.5 py-2 border text-xs font-bold"
                >
                  {ARABIC_RECITERS.map((r) => (
                    <option key={r.id} value={r.id}>
                      {r.name}
                    </option>
                  ))}
                </select>
              </label>

              {isBookMode ? (
                <div className="space-y-1 text-[11px] font-bold">
                  <span>Mushaf Kâğıt Rengi</span>
                  <div className="flex gap-1.5">
                    {(
                      [
                        { id: 'mushaf', label: 'Mushaf Kremi' },
                        { id: 'theme', label: 'Tema' },
                        { id: 'night', label: 'Gece' },
                      ] as const
                    ).map((p) => (
                      <button
                        key={p.id}
                        type="button"
                        onClick={() => setSettings((s) => ({ ...s, paperStyle: p.id }))}
                        className={`flex-1 py-2 px-2 rounded-xl text-[11px] font-bold border cursor-pointer ${
                          settings.paperStyle === p.id
                            ? 't-accent-btn border-transparent'
                            : 't-card'
                        }`}
                      >
                        {p.label}
                      </button>
                    ))}
                  </div>
                </div>
              ) : (
                <div className="space-y-1 text-[11px] font-bold">
                  <span>Ayete Hızlı Git (1–{activeSurahMeta.ayahCount})</span>
                  <div className="flex space-x-1.5">
                    <input
                      type="number"
                      min={1}
                      max={activeSurahMeta.ayahCount}
                      value={jumpAyahInput}
                      onChange={(e) => setJumpAyahInput(e.target.value)}
                      placeholder="Ayet no..."
                      className="t-card w-full rounded-xl px-2.5 py-1.5 border text-xs font-bold"
                    />
                    <button
                      type="button"
                      onClick={() => {
                        const n = parseInt(jumpAyahInput, 10);
                        if (n >= 1 && n <= activeSurahMeta.ayahCount) {
                          const target = ayahs.find(a => a.numberInSurah === n);
                          saveLastRead(activeSurahNum, n, target?.juz, target?.page);
                          const el = document.querySelector(`[data-quran-ayah="${n}"]`);
                          el?.scrollIntoView({ behavior: 'smooth', block: 'center' });
                        }
                      }}
                      className="t-accent-btn px-3 py-1.5 rounded-xl text-xs font-bold cursor-pointer shrink-0"
                    >
                      Git
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* Ek Anahtarlar */}
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() =>
                  setSettings((s) => ({ ...s, autoAdvanceAudio: !s.autoAdvanceAudio }))
                }
                className={`px-3 py-1.5 rounded-xl text-xs font-bold border cursor-pointer ${
                  settings.autoAdvanceAudio ? 't-accent-btn border-transparent' : 't-card'
                }`}
              >
                {settings.autoAdvanceAudio
                  ? '✓ Dinlerken Sonraki Ayet & Sayfaya Otomatik Geç'
                  : 'Tek Ayet Çal'}
              </button>
              {!isBookMode && (
                <>
                  <button
                    type="button"
                    onClick={() =>
                      setSettings((s) => ({ ...s, showTransliteration: !s.showTransliteration }))
                    }
                    className={`px-3 py-1.5 rounded-xl text-xs font-bold border cursor-pointer ${
                      settings.showTransliteration ? 't-accent-btn border-transparent' : 't-card'
                    }`}
                  >
                    {settings.showTransliteration ? '✓ Türkçe Okunuş Açık' : 'Türkçe Okunuş Kapalı'}
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setSettings((s) => ({ ...s, showTranslation: !s.showTranslation }))
                    }
                    className={`px-3 py-1.5 rounded-xl text-xs font-bold border cursor-pointer ${
                      settings.showTranslation ? 't-accent-btn border-transparent' : 't-card'
                    }`}
                  >
                    {settings.showTranslation ? '✓ Diyanet Meali Açık' : 'Diyanet Meali Kapalı'}
                  </button>
                </>
              )}
            </div>
          </div>
        )}
      </div>

      {/* ===================================================================== */}
      {/* MOD A: GERÇEK KUR'AN-I KERİM KİTABI (SAYFA SAYFA 1–604 MUSHAF)        */}
      {/* ===================================================================== */}
      {isBookMode ? (
        <div className="space-y-4">
          {loadingPage ? (
            <div className="t-card rounded-3xl p-14 border flex flex-col items-center justify-center space-y-3">
              <Loader2 className="w-8 h-8 animate-spin text-emerald-500" />
              <div className="text-sm font-bold">
                Mushaf-ı Şerif • {activePageNum}. Sayfa açılıyor...
              </div>
            </div>
          ) : pageLoadError ? (
            <div className="t-card rounded-3xl p-8 border text-center space-y-3">
              <p className="text-sm font-semibold text-rose-500">{pageLoadError}</p>
              <button
                type="button"
                onClick={() => fetchPageData(activePageNum)}
                className="t-accent-btn px-4 py-2 rounded-xl text-xs font-bold cursor-pointer"
              >
                Tekrar Dene
              </button>
            </div>
          ) : (
            <>
              {/* GERÇEK MUSHAF SAYFA ÇERÇEVESİ (Dokunmatik kaydırarak sayfa çevrilebilir) */}
              <div
                onTouchStart={(e) => {
                  touchStartXRef.current = e.touches[0]?.clientX ?? null;
                  touchStartYRef.current = e.touches[0]?.clientY ?? null;
                }}
                onTouchEnd={(e) => {
                  if (touchStartXRef.current === null || touchStartYRef.current === null) return;
                  const dx = (e.changedTouches[0]?.clientX ?? 0) - touchStartXRef.current;
                  const dy = (e.changedTouches[0]?.clientY ?? 0) - touchStartYRef.current;
                  touchStartXRef.current = null;
                  touchStartYRef.current = null;
                  if (Math.abs(dx) > 65 && Math.abs(dx) > Math.abs(dy) * 1.4) {
                    // Sağa veya sola kaydırarak kitap sayfası çevirme
                    if (dx < 0 && activePageNum < 604) openPage(activePageNum + 1);
                    if (dx > 0 && activePageNum > 1) openPage(activePageNum - 1);
                  }
                }}
                className={`rounded-[28px] p-2.5 sm:p-4 border-2 transition-colors ${mushafSheetClasses}`}
              >
                {/* İç Tezhip Çerçevesi */}
                <div className={`rounded-[22px] border-2 p-4 sm:p-7 space-y-5 ${mushafInnerFrameBorder}`}>
                  {/* SAYFA ÜST BİLGİ ŞERİDİ (CÜZ + TÜRKÇE SURE NOTU • SAYFA • SURE) */}
                  <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-current/15 text-xs font-bold">
                    <span className="px-2.5 py-1 rounded-full bg-current/5 inline-flex items-center space-x-1.5">
                      <span>{currentPageJuz}. Cüz</span>
                      <span className="opacity-45">•</span>
                      <span>{pageSurahRangeNote}</span>
                    </span>
                    <span className="px-3.5 py-1 rounded-full border border-[#C59E56]/70 bg-[#C59E56]/15 font-extrabold tracking-wide">
                      Sayfa {activePageNum} / 604
                    </span>
                    <span className="flex items-center space-x-1.5 text-right">
                      <span className="opacity-85">{pageHeaderSurahLabel} Suresi</span>
                      <span
                        dir="rtl"
                        className="text-base font-bold"
                        style={{ fontFamily: arabicFontFamily }}
                      >
                        {pageHeaderArabicLabel}
                      </span>
                    </span>
                  </div>

                  {/* SAYFA İÇİ SURE BLOKLARI VE KESİNTİSİZ ART ARDA AKAN AYETLER */}
                  <div className="space-y-6">
                    {pageSurahBlocks.map((block) => {
                      const sMeta = getSurahMetaByNum(block.surahNumber);
                      const startsOnThisPage = block.items[0]?.numberInSurah === 1;
                      const showBasmala =
                        startsOnThisPage && block.surahNumber !== 1 && block.surahNumber !== 9;

                      return (
                        <div key={`${activePageNum}-${block.surahNumber}`} className="space-y-3.5">
                          {/* SÛRE BAŞLIĞI TEZHİP ŞERİDİ (Sadece surenin 1. ayeti bu sayfadaysa) */}
                          {startsOnThisPage && (
                            <div
                              className={`rounded-2xl border-2 px-4 py-2.5 flex flex-wrap items-center justify-between gap-2 ${mushafBannerClasses}`}
                            >
                              <div className="text-xs font-extrabold">
                                {sMeta.number}. {sMeta.turkishName} Suresi
                                <span className="font-semibold opacity-75 ml-1.5">
                                  ({sMeta.ayahCount} Ayet • {sMeta.revelationType})
                                </span>
                              </div>
                              <div
                                dir="rtl"
                                className="text-xl sm:text-2xl font-bold"
                                style={{ fontFamily: arabicFontFamily }}
                              >
                                سُورَةُ {sMeta.arabicName}
                              </div>
                            </div>
                          )}

                          {/* BESMELE */}
                          {showBasmala && (
                            <div
                              dir="rtl"
                              className="text-center font-medium py-1"
                              style={{
                                fontFamily: arabicFontFamily,
                                fontSize: `${Math.min(38, settings.arabicSizePx + 1)}px`,
                              }}
                            >
                              {BASMALA_CLEAN}
                            </div>
                          )}

                          {/* KESİNTİSİZ, ART ARDA AKAN KUR'AN-I KERİM METNİ (MUSHAF AKIŞI) */}
                          <div
                            dir="rtl"
                            className="text-justify [text-align-last:center] select-text"
                            style={{
                              fontFamily: arabicFontFamily,
                              fontSize: `${settings.arabicSizePx}px`,
                              lineHeight: settings.arabicLineHeight,
                            }}
                          >
                            {block.items.map((a) => {
                              const k = ayahKey(a.surahNumber, a.numberInSurah);
                              const isPlaying = playingKey === k;
                              const isSelected = selectedBookAyahKey === k;
                              const isLastHere =
                                lastRead?.surahNumber === a.surahNumber &&
                                lastRead?.ayahNumber === a.numberInSurah;
                              const isBookmarked = bookmarks.some((b) => b.id === k);

                              return (
                                <span
                                  key={k}
                                  data-mushaf-ayah={k}
                                  onClick={() => setSelectedBookAyahKey(k)}
                                  className={`inline cursor-pointer rounded-xl px-1 transition-colors ${
                                    isPlaying
                                      ? 'bg-emerald-500/25 ring-1 ring-emerald-500/50'
                                      : isSelected
                                      ? 'bg-amber-400/25'
                                      : isLastHere
                                      ? 'bg-amber-400/15'
                                      : 'hover:bg-current/5'
                                  }`}
                                  title={`${sMeta.turkishName} ${a.numberInSurah}. Ayet — Seç, dinle veya kaldığın yer yap`}
                                >
                                  {a.arabic}{' '}
                                  <span
                                    className={`inline-flex items-center justify-center font-sans font-extrabold align-middle mx-1 px-1.5 py-0.5 rounded-full border text-[0.46em] leading-none ${
                                      isLastHere
                                        ? 'bg-amber-400 text-slate-950 border-amber-500 shadow-sm'
                                        : isPlaying
                                        ? 'bg-emerald-600 text-white border-emerald-600'
                                        : isBookmarked
                                        ? 'bg-emerald-600/20 border-emerald-600 text-emerald-800 dark:text-emerald-200 dark:border-emerald-400'
                                        : 'border-[#C59E56]/75 bg-[#C59E56]/15'
                                    }`}
                                  >
                                    {isLastHere ? '📍 ' : ''}﴿{a.numberInSurah}﴾
                                  </span>{' '}
                                </span>
                              );
                            })}
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  {/* SAYFA ALT NUMARA ŞERİDİ */}
                  <div className="pt-4 mt-4 border-t border-current/15 flex flex-col items-center space-y-1">
                    <div className="text-xs font-extrabold tracking-widest opacity-80">
                      ✦ {activePageNum} ✦
                    </div>
                    <div className="text-[11px] opacity-65 text-center">
                      Bir ayete dokunarak o ayetten dinleyebilir, “Burada Kaldım” işaretleyebilir veya mealini okuyabilirsiniz.
                    </div>
                  </div>
                </div>
              </div>

              {/* SEÇİLİ / OKUNAN AYET ÇUBUĞU (DİNLE • BURADA KALDIM • AYRAÇ • MEAL) */}
              {selectedBookAyah && (() => {
                const k = ayahKey(selectedBookAyah.surahNumber, selectedBookAyah.numberInSurah);
                const isPlaying = playingKey === k;
                const isLoadingAudio = audioLoadingKey === k;
                const isLastHere =
                  lastRead?.surahNumber === selectedBookAyah.surahNumber &&
                  lastRead?.ayahNumber === selectedBookAyah.numberInSurah;
                const isBookmarked = bookmarks.some((b) => b.id === k);
                const isCopied = copiedKey === k;

                return (
                  <div className="t-card rounded-3xl p-4 sm:p-5 border shadow-sm space-y-3">
                    <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 border-b border-current/10">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="t-accent-btn px-2.5 py-1 rounded-xl text-xs font-black">
                          {selectedBookAyah.surahNameTr} • {selectedBookAyah.numberInSurah}. Ayet
                        </span>
                        <span className="text-xs t-muted font-semibold">
                          Sayfa {activePageNum} • {selectedBookAyah.juz}. Cüz
                        </span>
                        {isLastHere && (
                          <span className="px-2 py-0.5 rounded-full text-[10px] font-extrabold bg-amber-400/25 text-amber-700 border border-amber-500/40">
                            📍 Kaldığınız Yer
                          </span>
                        )}
                      </div>

                      <div className="flex flex-wrap items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() =>
                            playBookFromAyah(
                              selectedBookAyah.surahNumber,
                              selectedBookAyah.numberInSurah
                            )
                          }
                          className={`px-3 py-1.5 rounded-xl text-xs font-bold inline-flex items-center space-x-1.5 cursor-pointer ${
                            isPlaying
                              ? 'bg-rose-600 text-white'
                              : 'bg-emerald-600 hover:bg-emerald-500 text-white'
                          }`}
                        >
                          {isLoadingAudio ? (
                            <Loader2 className="w-3.5 h-3.5 animate-spin" />
                          ) : isPlaying ? (
                            <Square className="w-3.5 h-3.5" />
                          ) : (
                            <Play className="w-3.5 h-3.5" />
                          )}
                          <span>{isPlaying ? 'Durdur' : 'Bu Ayetten Dinle'}</span>
                        </button>

                        <button
                          type="button"
                          onClick={() =>
                            saveLastRead(
                              selectedBookAyah.surahNumber,
                              selectedBookAyah.numberInSurah,
                              selectedBookAyah.juz,
                              activePageNum,
                              true
                            )
                          }
                          className={`px-3 py-1.5 rounded-xl text-xs font-bold border inline-flex items-center space-x-1.5 cursor-pointer ${
                            isLastHere
                              ? 'bg-amber-400 text-slate-950 border-amber-500'
                              : 't-subtle'
                          }`}
                        >
                          <MapPin className="w-3.5 h-3.5" />
                          <span>{isLastHere ? ui.iStoppedHereBtn + ' ✓' : ui.iStoppedHereBtn}</span>
                        </button>

                        <button
                          type="button"
                          onClick={() =>
                            toggleBookmark(
                              selectedBookAyah.surahNumber,
                              selectedBookAyah,
                              activePageNum
                            )
                          }
                          className={`px-2.5 py-1.5 rounded-xl text-xs font-bold border inline-flex items-center space-x-1 cursor-pointer ${
                            isBookmarked
                              ? 'bg-emerald-600 text-white border-emerald-600'
                              : 't-subtle'
                          }`}
                          title="Ayraç Ekle / Kaldır"
                        >
                          {isBookmarked ? (
                            <BookmarkCheck className="w-3.5 h-3.5" />
                          ) : (
                            <Bookmark className="w-3.5 h-3.5" />
                          )}
                          <span className="hidden sm:inline">{isBookmarked ? 'Ayraçlı' : 'Ayraç'}</span>
                        </button>

                        <button
                          type="button"
                          onClick={() =>
                            handleCopyAyah(selectedBookAyah.surahNumber, selectedBookAyah)
                          }
                          className="t-subtle p-1.5 rounded-xl border cursor-pointer"
                          title="Ayeti Kopyala"
                        >
                          <Copy className="w-3.5 h-3.5" />
                          {isCopied && <span className="sr-only">Kopyalandı</span>}
                        </button>

                        <button
                          type="button"
                          onClick={() =>
                            handleShareAyah(selectedBookAyah.surahNumber, selectedBookAyah)
                          }
                          className="p-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white cursor-pointer"
                          title="WhatsApp'tan Paylaş"
                        >
                          <Share2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>

                    {/* Seçili Ayetin Okunuşu ve Diyanet Meali */}
                    <div className="space-y-1.5">
                      {selectedBookAyah.transliteration && (
                        <p
                          className="italic t-muted leading-relaxed"
                          style={{ fontSize: `${Math.max(12, settings.turkishSizePx - 1)}px` }}
                        >
                          {selectedBookAyah.transliteration}
                        </p>
                      )}
                      {selectedBookAyah.translationTr && (
                        <p
                          className="font-medium leading-relaxed"
                          style={{ fontSize: `${settings.turkishSizePx}px` }}
                        >
                          <span className="font-extrabold opacity-70 mr-1.5">
                            {ui.mealLabel} ({mealEditionInfo.label}):
                          </span>
                          {selectedBookAyah.translationTr}
                        </p>
                      )}
                    </div>
                  </div>
                );
              })()}

              {/* İSTEĞE BAĞLI: BU SAYFANIN TÜM DİYANET MEALİ */}
              {settings.showPageMealBelow && pageAyahs.length > 0 && (
                <div className="t-card rounded-3xl p-5 border space-y-3">
                  <div className="flex items-center justify-between pb-2 border-b border-current/10">
                    <h3 className="text-sm font-extrabold">
                      Sayfa {activePageNum} — Diyanet Türkçe Meali
                    </h3>
                    <span className="text-[11px] t-muted">{pageAyahs.length} Ayet</span>
                  </div>
                  <div className="space-y-2.5">
                    {pageAyahs.map((a) => {
                      const k = ayahKey(a.surahNumber, a.numberInSurah);
                      const isSelected = selectedBookAyahKey === k;
                      return (
                        <div
                          key={`meal-${k}`}
                          onClick={() => setSelectedBookAyahKey(k)}
                          className={`p-2.5 rounded-2xl cursor-pointer transition-colors ${
                            isSelected ? 'bg-amber-400/15 border border-amber-400/40' : 'hover:bg-current/5'
                          }`}
                          style={{ fontSize: `${settings.turkishSizePx}px` }}
                        >
                          <span className="font-extrabold text-xs t-accent-soft px-2 py-0.5 rounded-lg mr-2">
                            {a.surahNameTr} {a.numberInSurah}
                          </span>
                          <span className="leading-relaxed">{a.translationTr}</span>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* ALT KİTAP SAYFA ÇEVİRME ÇUBUĞU */}
              <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                <button
                  type="button"
                  disabled={activePageNum <= 1}
                  onClick={() => {
                    openPage(activePageNum - 1);
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="t-card px-4 py-3 rounded-2xl border text-xs sm:text-sm font-extrabold inline-flex items-center space-x-1.5 disabled:opacity-40 cursor-pointer shadow-sm"
                >
                  <ChevronLeft className="w-4 h-4" />
                  <span>{ui.prevPageBtn} ({Math.max(1, activePageNum - 1)})</span>
                </button>

                <button
                  type="button"
                  onClick={() => toggleSurahCompleted(currentSurahForHatim)}
                  className={`px-4 py-2.5 rounded-2xl text-xs font-bold border cursor-pointer ${
                    isSurahDone ? 'bg-emerald-600 text-white border-emerald-600' : 't-card'
                  }`}
                >
                  {isSurahDone
                    ? `✓ ${currentSurahForHatimMeta.turkishName} Okundu`
                    : `${currentSurahForHatimMeta.turkishName} Suresini Okundu İşaretle`}
                </button>

                <button
                  type="button"
                  disabled={activePageNum >= 604}
                  onClick={() => {
                    openPage(activePageNum + 1);
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="t-accent-btn px-5 py-3 rounded-2xl text-xs sm:text-sm font-extrabold inline-flex items-center space-x-1.5 disabled:opacity-40 cursor-pointer shadow"
                >
                  <span>{ui.nextPageBtn} ({Math.min(604, activePageNum + 1)})</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </>
          )}
        </div>
      ) : (
        /* =================================================================== */
        /* MOD B: AYET AYET + MEAL + OKUNUŞ + SESLİ TAKİP KART GÖRÜNÜMÜ        */
        /* =================================================================== */
        <div className="space-y-4">
          {activeSurahNum !== 1 && activeSurahNum !== 9 && (
            <div
              dir="rtl"
              style={{
                fontFamily: arabicFontFamily,
                fontSize: `${Math.min(40, settings.arabicSizePx + 2)}px`,
              }}
              className="t-card rounded-3xl py-4 px-5 border text-center font-medium tracking-wide"
            >
              {BASMALA_CLEAN}
            </div>
          )}

          {loadingSurah ? (
            <div className="t-card rounded-3xl p-12 border flex flex-col items-center justify-center space-y-3">
              <Loader2 className="w-8 h-8 animate-spin text-emerald-500" />
              <div className="text-sm font-bold">
                {activeSurahMeta.turkishName} Suresi yükleniyor...
              </div>
            </div>
          ) : loadError ? (
            <div className="t-card rounded-3xl p-8 border text-center space-y-3">
              <p className="text-sm font-semibold text-rose-500">{loadError}</p>
              <button
                type="button"
                onClick={() => fetchSurahData(activeSurahNum)}
                className="t-accent-btn px-4 py-2 rounded-xl text-xs font-bold cursor-pointer"
              >
                Tekrar Dene
              </button>
            </div>
          ) : (
            <div className="space-y-3.5">
              {ayahs.map((a) => {
                const k = ayahKey(activeSurahNum, a.numberInSurah);
                const isPlaying = playingKey === k;
                const isLoading = audioLoadingKey === k;
                const isLastHere =
                  lastRead?.surahNumber === activeSurahNum &&
                  lastRead?.ayahNumber === a.numberInSurah;
                const isBookmarked = bookmarks.some((b) => b.id === k);
                const isCopied = copiedKey === k;

                return (
                  <div
                    key={a.numberInSurah}
                    data-quran-ayah={a.numberInSurah}
                    className={`t-card rounded-3xl p-4 sm:p-6 border space-y-3.5 transition-all ${
                      isPlaying
                        ? 'ring-2 ring-emerald-500 shadow-md'
                        : isLastHere
                        ? 'ring-2 ring-amber-400/80'
                        : ''
                    }`}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-current/10">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="t-accent-btn px-2.5 py-1 rounded-xl text-xs font-black">
                          {activeSurahMeta.turkishName} Suresi • {a.numberInSurah}. Ayet
                        </span>
                        <span className="text-[11px] t-muted font-semibold">
                          ({activeSurahNum}:{a.numberInSurah}) • {a.juz || activeSurahMeta.juzStart}. Cüz
                          {a.page ? ` • Sayfa ${a.page}` : ''}
                        </span>
                        {isLastHere && (
                          <span className="px-2 py-0.5 rounded-full text-[10px] font-extrabold bg-amber-400/20 text-amber-600 border border-amber-400/40">
                            ● Kaldığınız Yer
                          </span>
                        )}
                      </div>

                      <div className="flex flex-wrap items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => playFromCardAyah(a.numberInSurah)}
                          className={`px-2.5 py-1.5 rounded-xl text-xs font-bold inline-flex items-center space-x-1 cursor-pointer ${
                            isPlaying ? 'bg-rose-600 text-white' : 't-subtle border'
                          }`}
                          title="Bu ayetten dinle"
                        >
                          {isLoading ? (
                            <Loader2 className="w-3.5 h-3.5 animate-spin" />
                          ) : isPlaying ? (
                            <Square className="w-3.5 h-3.5" />
                          ) : (
                            <Play className="w-3.5 h-3.5" />
                          )}
                          <span>{isPlaying ? 'Durdur' : 'Dinle'}</span>
                        </button>

                        <button
                          type="button"
                          onClick={() =>
                            saveLastRead(activeSurahNum, a.numberInSurah, a.juz, a.page, true)
                          }
                          className={`px-2.5 py-1.5 rounded-xl text-xs font-bold border inline-flex items-center space-x-1 cursor-pointer ${
                            isLastHere
                              ? 'bg-amber-400 text-slate-950 border-amber-400'
                              : 't-subtle'
                          }`}
                          title={ui.iStoppedHereBtn}
                        >
                          <MapPin className="w-3.5 h-3.5" />
                          <span className="hidden sm:inline">Burada Kaldım</span>
                        </button>

                        <button
                          type="button"
                          onClick={() => toggleBookmark(activeSurahNum, a, a.page)}
                          className={`p-1.5 rounded-xl border cursor-pointer ${
                            isBookmarked ? 'bg-emerald-600 text-white border-emerald-600' : 't-subtle'
                          }`}
                          title="Ayraçlara Ekle/Çıkar"
                        >
                          {isBookmarked ? (
                            <BookmarkCheck className="w-3.5 h-3.5" />
                          ) : (
                            <Bookmark className="w-3.5 h-3.5" />
                          )}
                        </button>

                        <button
                          type="button"
                          onClick={() => handleCopyAyah(activeSurahNum, a)}
                          className="t-subtle p-1.5 rounded-xl border cursor-pointer"
                          title="Kopyala"
                        >
                          <Copy className="w-3.5 h-3.5" />
                          {isCopied && <span className="sr-only">Kopyalandı</span>}
                        </button>

                        <button
                          type="button"
                          onClick={() => handleShareAyah(activeSurahNum, a)}
                          className="p-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white cursor-pointer"
                          title="WhatsApp'tan Paylaş"
                        >
                          <Share2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>

                    <p
                      dir="rtl"
                      className="text-right font-medium"
                      style={{
                        fontFamily: arabicFontFamily,
                        fontSize: `${settings.arabicSizePx}px`,
                        lineHeight: settings.arabicLineHeight,
                      }}
                    >
                      {a.arabic}
                    </p>

                    {settings.showTransliteration && a.transliteration && (
                      <p
                        className="italic t-muted leading-relaxed"
                        style={{ fontSize: `${Math.max(12, settings.turkishSizePx - 1)}px` }}
                      >
                        {a.transliteration}
                      </p>
                    )}

                    {settings.showTranslation && a.translationTr && (
                      <p
                        className="leading-relaxed font-medium"
                        style={{ fontSize: `${settings.turkishSizePx}px` }}
                      >
                        {a.translationTr}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          )}

          {/* ÖNCEKİ / SONRAKİ SURE GEÇİŞ ÇUBUĞU */}
          <div className="flex items-center justify-between gap-3 pt-2">
            <button
              type="button"
              disabled={activeSurahNum <= 1}
              onClick={() => openSurah(activeSurahNum - 1, 1)}
              className="t-card px-4 py-2.5 rounded-2xl border text-xs font-bold inline-flex items-center space-x-1.5 disabled:opacity-40 cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
              <span>Önceki Sure</span>
            </button>

            <button
              type="button"
              onClick={() => toggleSurahCompleted(activeSurahNum)}
              className={`px-4 py-2.5 rounded-2xl text-xs font-bold border cursor-pointer ${
                isSurahDone ? 'bg-emerald-600 text-white border-emerald-600' : 't-card'
              }`}
            >
              {isSurahDone ? '✓ Sure Tamamlandı' : 'Sureyi Tamamlandı İşaretle'}
            </button>

            <button
              type="button"
              disabled={activeSurahNum >= 114}
              onClick={() => openSurah(activeSurahNum + 1, 1)}
              className="t-accent-btn px-4 py-2.5 rounded-2xl text-xs font-bold inline-flex items-center space-x-1.5 disabled:opacity-40 cursor-pointer"
            >
              <span>Sonraki Sure</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
