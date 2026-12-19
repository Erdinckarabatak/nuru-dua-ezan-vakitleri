import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  BookOpen,
  Check,
  Edit3,
  Loader2,
  PenLine,
  RotateCcw,
  ScrollText,
  Search,
  Sparkles,
  X,
} from 'lucide-react';
import { QURAN_SURAHS_114 } from '../data/quranSurahMeta';
import { quranDuasCatalog } from '../data/quranDuasData';
import {
  HADITH_TOPICS,
  SAHIH_HADITHS_COLLECTION,
  type HadithTopicId,
} from '../data/hadithCollectionData';
import { QURAN_TRANSLATION_EDITIONS } from '../data/uiI18n';
import type { LanguageCode } from '../data/translations';
import { offlineQuranSurah, readOfflineQuran } from '../utils/quranOffline';

export interface HomeVerseEntry {
  arabic: string;
  translation: string;
  source: string;
}

export interface HomeVersePreset {
  id: string;
  label: string;
  arabic: string;
  translationTr: string;
  translationEn: string;
  sourceTr: string;
  sourceEn: string;
}

interface AyahSearchHit {
  key: string;
  surahNumber: number;
  ayahNumber: number;
  surahNameTr: string;
  arabic?: string;
  translation: string;
  source: string;
  badge?: string;
}

interface HomeVersePickerModalProps {
  isOpen: boolean;
  onClose: () => void;
  lang: LanguageCode;
  currentVerse: HomeVerseEntry;
  presets: HomeVersePreset[];
  onSave: (entry: HomeVerseEntry) => void;
}

const BASMALA_PREFIX = 'بِسْمِ ٱللَّهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ';
const BASMALA_ALT = 'بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ';

function stripLeadingBasmala(arabic: string, surahNumber: number, ayahNumber: number): string {
  const cleaned = arabic.replace(/^\uFEFF/, '').trim();
  if (surahNumber === 1 || surahNumber === 9 || ayahNumber !== 1) return cleaned;
  if (cleaned.startsWith(BASMALA_PREFIX)) return cleaned.slice(BASMALA_PREFIX.length).trim();
  if (cleaned.startsWith(BASMALA_ALT)) return cleaned.slice(BASMALA_ALT.length).trim();
  return cleaned;
}

function normalizeSearch(input: string): string {
  return input
    .toLocaleLowerCase('tr-TR')
    .replace(/[âàá]/g, 'a')
    .replace(/[îìíı]/g, 'i')
    .replace(/[ûùúü]/g, 'u')
    .replace(/[ö]/g, 'o')
    .replace(/[ğ]/g, 'g')
    .replace(/[ş]/g, 's')
    .replace(/[ç]/g, 'c')
    .replace(/[‘’'`´".,!?;:()\-–—]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

/**
 * Kullanıcının girdiği "2:255", "94/5", "Bakara 255", "İnşirah 5", "Ayetel Kürsi" gibi
 * doğrudan ayet referanslarını otomatik çözer.
 */
function parseDirectAyahQuery(raw: string): { surahNumber: number; ayahNumber: number } | null {
  const trimmed = raw.trim();
  if (!trimmed) return null;

  const norm = normalizeSearch(trimmed);
  if (norm === 'ayetel kursi' || norm === 'ayet el kursi' || norm === 'kursi') {
    return { surahNumber: 2, ayahNumber: 255 };
  }
  if (norm === 'amenerrasulu' || norm === 'amenerrasul') {
    return { surahNumber: 2, ayahNumber: 285 };
  }
  if (norm === 'rabbena' || norm === 'rabbena atina') {
    return { surahNumber: 2, ayahNumber: 201 };
  }

  // "2:255" veya "2/255" veya "94 5"
  const numMatch = trimmed.match(/^(\d{1,3})\s*[:/\s.-]\s*(\d{1,3})$/);
  if (numMatch) {
    const sNum = Number(numMatch[1]);
    const aNum = Number(numMatch[2]);
    const meta = QURAN_SURAHS_114.find((s) => s.number === sNum);
    if (meta && aNum >= 1 && aNum <= meta.ayahCount) {
      return { surahNumber: sNum, ayahNumber: aNum };
    }
  }

  // "Bakara 255", "İnşirah 5", "Fatiha 1"
  const nameNumMatch = norm.match(/^([a-z\s]+?)\s+(\d{1,3})$/);
  if (nameNumMatch) {
    const surahQuery = nameNumMatch[1].replace(/\bsuresi\b/g, '').trim();
    const aNum = Number(nameNumMatch[2]);
    if (surahQuery.length >= 2) {
      const meta = QURAN_SURAHS_114.find((s) => {
        const sn = normalizeSearch(s.turkishName);
        return sn === surahQuery || sn.startsWith(surahQuery) || sn.includes(surahQuery);
      });
      if (meta && aNum >= 1 && aNum <= meta.ayahCount) {
        return { surahNumber: meta.number, ayahNumber: aNum };
      }
    }
  }

  return null;
}

const MEAL_LANG_OPTIONS: { code: LanguageCode; short: string; label: string }[] = [
  { code: 'tr', short: 'TR', label: 'Türkçe (Diyanet)' },
  { code: 'en', short: 'EN', label: 'English (Saheeh)' },
  { code: 'ar', short: 'AR', label: 'العربية (التفسير الميسر)' },
  { code: 'de', short: 'DE', label: 'Deutsch' },
  { code: 'fr', short: 'FR', label: 'Français' },
  { code: 'ku', short: 'KU', label: 'Kurdî' },
  { code: 'es', short: 'ES', label: 'Español' },
  { code: 'id', short: 'ID', label: 'Bahasa Indonesia' },
  { code: 'ru', short: 'RU', label: 'Русский' },
  { code: 'ur', short: 'UR', label: 'اردو' },
  { code: 'ms', short: 'MS', label: 'Bahasa Melayu' },
];

export const HomeVersePickerModal: React.FC<HomeVersePickerModalProps> = ({
  isOpen,
  onClose,
  lang,
  currentVerse,
  presets,
  onSave,
}) => {
  const isTr = lang === 'tr';
  const [activeTab, setActiveTab] = useState<'ayah' | 'hadith' | 'manual'>('ayah');

  // === TAB 1: AYET ARA (Sure + Ayet Seçici ve Kelime Araması) ===
  const [selectedSurah, setSelectedSurah] = useState<number>(94); // İnşirâh varsayılan
  const [selectedAyahNum, setSelectedAyahNum] = useState<string>('5');
  const [mealLang, setMealLang] = useState<LanguageCode>(lang);
  const [ayahQuery, setAyahQuery] = useState<string>('');
  const [ayahLoading, setAyahLoading] = useState<boolean>(false);
  const [ayahError, setAyahError] = useState<string>('');
  const [fetchedAyah, setFetchedAyah] = useState<HomeVerseEntry | null>(null);
  const [ayahSearchHits, setAyahSearchHits] = useState<AyahSearchHit[]>([]);
  const [hasSearchedAyah, setHasSearchedAyah] = useState<boolean>(false);
  const [pickingHitKey, setPickingHitKey] = useState<string | null>(null);
  const searchAbortRef = useRef<AbortController | null>(null);

  // === TAB 2: HADİS ARA ===
  const [hadithQuery, setHadithQuery] = useState<string>('');
  const [hadithTopic, setHadithTopic] = useState<HadithTopicId | 'all'>('all');

  // === TAB 3: ELLE YAZ ===
  const [draftVerse, setDraftVerse] = useState<HomeVerseEntry>(currentVerse);

  // Modal her açıldığında güncel ayeti taslağa al ve eski arama filtrelerini temizle
  useEffect(() => {
    if (isOpen) {
      setDraftVerse(currentVerse);
      setMealLang(lang);
      setAyahError('');
      setAyahQuery('');
      setAyahSearchHits([]);
      setHasSearchedAyah(false);
      setFetchedAyah(null);
      setHadithQuery('');
      setHadithTopic('all');
    }
    return () => {
      searchAbortRef.current?.abort();
    };
  }, [isOpen, currentVerse, lang]);

  const currentSurahMeta = useMemo(
    () => QURAN_SURAHS_114.find((s) => s.number === selectedSurah) || QURAN_SURAHS_114[0],
    [selectedSurah]
  );

  // Tekil bir ayeti çevrimdışı paketten veya AlQuran.cloud API'den getir
  const fetchExactAyah = async (
    surahNum: number,
    ayahNum: number,
    targetLang: LanguageCode = mealLang
  ): Promise<HomeVerseEntry | null> => {
    const meta = QURAN_SURAHS_114.find((s) => s.number === surahNum);
    if (!meta) return null;
    const clampedAyah = Math.max(1, Math.min(meta.ayahCount, Math.floor(ayahNum)));

    // 1) Çevrimdışı indirili Kur'an varsa anında oku
    try {
      const offlineList = await offlineQuranSurah(surahNum, targetLang);
      const found = offlineList?.find((v) => v.numberInSurah === clampedAyah);
      if (found) {
        return {
          arabic: found.arabic,
          translation: found.translationTr,
          source: isTr
            ? `${meta.turkishName} Suresi, ${surahNum}/${clampedAyah}`
            : `Surah ${meta.turkishName}, ${surahNum}:${clampedAyah}`,
        };
      }
    } catch {}

    // 2) Çevrimiçi resmi AlQuran.cloud API (Arapça Uthmani + seçili dilde meal)
    const editionId = (QURAN_TRANSLATION_EDITIONS[targetLang] || QURAN_TRANSLATION_EDITIONS.tr).id;
    const url = `https://api.alquran.cloud/v1/ayah/${surahNum}:${clampedAyah}/editions/quran-uthmani,${encodeURIComponent(editionId)}`;
    const resp = await fetch(url);
    if (!resp.ok) throw new Error('API_ERROR');
    const json = await resp.json();
    const data = json?.data;
    if (!Array.isArray(data) || data.length < 2) throw new Error('NO_DATA');
    const arabicRaw = String(data[0]?.text || '');
    const translationRaw = String(data[1]?.text || '').trim();
    const arabic = stripLeadingBasmala(arabicRaw, surahNum, clampedAyah);
    return {
      arabic,
      translation: translationRaw,
      source: isTr
        ? `${meta.turkishName} Suresi, ${surahNum}/${clampedAyah}`
        : `Surah ${meta.turkishName}, ${surahNum}:${clampedAyah}`,
    };
  };

  const handleFetchSelectedSurahAyah = async () => {
    const parsedNum = Number(selectedAyahNum) || 1;
    const clamped = Math.max(1, Math.min(currentSurahMeta.ayahCount, Math.floor(parsedNum)));
    setSelectedAyahNum(String(clamped));
    setAyahError('');
    setAyahLoading(true);
    try {
      const result = await fetchExactAyah(selectedSurah, clamped, mealLang);
      if (result) {
        setFetchedAyah(result);
      } else {
        setAyahError(isTr ? 'Ayet bulunamadı.' : 'Verse not found.');
      }
    } catch {
      setAyahError(
        isTr
          ? 'Ayete şu an erişilemedi. İnternet bağlantını kontrol et veya Elle Yaz sekmesini kullan.'
          : 'Could not fetch this verse right now. Check your connection or use the Write Manually tab.'
      );
    } finally {
      setAyahLoading(false);
    }
  };

  const handleSearchAyah = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    const q = ayahQuery.trim();
    if (!q) {
      setAyahSearchHits([]);
      setHasSearchedAyah(false);
      setAyahError('');
      return;
    }

    searchAbortRef.current?.abort();
    const controller = new AbortController();
    searchAbortRef.current = controller;

    setAyahError('');
    setAyahLoading(true);
    setHasSearchedAyah(true);

    try {
      // 1) Kullanıcı doğrudan "2:255", "Bakara 255", "Ayetel Kürsi" gibi referans yazdıysa anında getir!
      const directRef = parseDirectAyahQuery(q);
      if (directRef) {
        setSelectedSurah(directRef.surahNumber);
        setSelectedAyahNum(String(directRef.ayahNumber));
        const exact = await fetchExactAyah(directRef.surahNumber, directRef.ayahNumber, mealLang);
        if (exact) {
          setFetchedAyah(exact);
          setAyahSearchHits([]);
          setAyahLoading(false);
          return;
        }
      }

      const normQ = normalizeSearch(q);
      const collected: AyahSearchHit[] = [];
      const seenKeys = new Set<string>();

      // 2) Çevrimdışı tam Kur'an yüklüyse yerel 6.236 ayet içinde anında ara
      try {
        const offlineCorpus = await readOfflineQuran(mealLang);
        if (offlineCorpus?.verses?.length) {
          for (const v of offlineCorpus.verses) {
            const hay = normalizeSearch(`${v.surahNameTr} ${v.translationTr} ${v.arabic}`);
            if (hay.includes(normQ)) {
              const key = `${v.surahNumber}:${v.numberInSurah}`;
              if (!seenKeys.has(key)) {
                seenKeys.add(key);
                collected.push({
                  key,
                  surahNumber: v.surahNumber,
                  ayahNumber: v.numberInSurah,
                  surahNameTr: v.surahNameTr,
                  arabic: v.arabic,
                  translation: v.translationTr,
                  source: isTr
                    ? `${v.surahNameTr} Suresi, ${v.surahNumber}/${v.numberInSurah}`
                    : `Surah ${v.surahNameTr}, ${v.surahNumber}:${v.numberInSurah}`,
                });
                if (collected.length >= 25) break;
              }
            }
          }
        }
      } catch {}

      // 3) Kur'an Duaları yerel kataloğunda ara (Arapçası hazır, çevrimdışı da çalışır)
      for (const item of quranDuasCatalog) {
        const trText = item.translation[mealLang] || item.translation.tr || item.translation.en || '';
        const titleText = item.title[mealLang] || item.title.tr || '';
        const hay = normalizeSearch(`${item.surahAyah} ${titleText} ${trText} ${item.arabicText}`);
        if (hay.includes(normQ)) {
          const key = `qd-${item.id}`;
          if (!seenKeys.has(key)) {
            seenKeys.add(key);
            collected.push({
              key,
              surahNumber: 0,
              ayahNumber: 0,
              surahNameTr: item.surahAyah,
              arabic: item.arabicText,
              translation: trText,
              source: item.surahAyah,
              badge: isTr ? 'Kur’an Duası' : 'Quranic Dua',
            });
          }
        }
      }

      // 4) Canlı AlQuran.cloud tam meal araması (6.236 ayetin tamamında)
      if (collected.length < 15) {
        try {
          const editionId = (QURAN_TRANSLATION_EDITIONS[mealLang] || QURAN_TRANSLATION_EDITIONS.tr).id;
          const resp = await fetch(
            `https://api.alquran.cloud/v1/search/${encodeURIComponent(q)}/all/${encodeURIComponent(editionId)}`,
            { signal: controller.signal }
          );
          if (resp.ok) {
            const json = await resp.json();
            const matches = Array.isArray(json?.data?.matches) ? json.data.matches : [];
            for (const m of matches) {
              const sNum = Number(m?.surah?.number || 0);
              const aNum = Number(m?.numberInSurah || 0);
              const text = String(m?.text || '').trim();
              if (!sNum || !aNum || !text) continue;
              const key = `${sNum}:${aNum}`;
              if (seenKeys.has(key)) continue;
              seenKeys.add(key);
              const meta = QURAN_SURAHS_114.find((s) => s.number === sNum);
              const sName = meta?.turkishName || String(m?.surah?.englishName || `Sure ${sNum}`);
              collected.push({
                key,
                surahNumber: sNum,
                ayahNumber: aNum,
                surahNameTr: sName,
                translation: text,
                source: isTr ? `${sName} Suresi, ${sNum}/${aNum}` : `Surah ${sName}, ${sNum}:${aNum}`,
              });
              if (collected.length >= 25) break;
            }
          }
        } catch (err: any) {
          if (err?.name === 'AbortError') return;
        }
      }

      setAyahSearchHits(collected);
      if (collected.length === 0) {
        setAyahError(
          isTr
            ? `"${q}" için eşleşen ayet bulunamadı. Farklı bir kelime dene veya yukarıdan Sure ve Ayet numarası seç.`
            : `No verses found for "${q}". Try another word or pick a Surah & Ayah above.`
        );
      }
    } finally {
      setAyahLoading(false);
    }
  };

  // Arama sonucundan bir ayeti seç (Arapçası eksikse anında çekip uygula veya düzenlemeye gönder)
  const applyAyahSearchHit = async (hit: AyahSearchHit, mode: 'save' | 'edit') => {
    setPickingHitKey(hit.key);
    try {
      let arabic = hit.arabic || '';
      let translation = hit.translation;
      if (!arabic && hit.surahNumber > 0 && hit.ayahNumber > 0) {
        const fetched = await fetchExactAyah(hit.surahNumber, hit.ayahNumber, mealLang);
        if (fetched) {
          arabic = fetched.arabic;
          if (fetched.translation) translation = fetched.translation;
        }
      }
      const entry: HomeVerseEntry = {
        arabic,
        translation,
        source: hit.source,
      };
      if (mode === 'save') {
        onSave(entry);
      } else {
        setDraftVerse(entry);
        setActiveTab('manual');
      }
    } catch {
      const entry: HomeVerseEntry = {
        arabic: hit.arabic || '',
        translation: hit.translation,
        source: hit.source,
      };
      if (mode === 'save') {
        onSave(entry);
      } else {
        setDraftVerse(entry);
        setActiveTab('manual');
      }
    } finally {
      setPickingHitKey(null);
    }
  };

  // === HADİS FİLTRELEME ===
  const hadithCountByTopic = useMemo(() => {
    const counts: Record<string, number> = {};
    for (const h of SAHIH_HADITHS_COLLECTION) {
      counts[h.topic] = (counts[h.topic] || 0) + 1;
    }
    return counts;
  }, []);

  const filteredHadiths = useMemo(() => {
    const normQ = normalizeSearch(hadithQuery);
    return SAHIH_HADITHS_COLLECTION.filter((h) => {
      if (hadithTopic !== 'all' && h.topic !== hadithTopic) return false;
      if (!normQ) return true;
      const haystack = normalizeSearch(
        `${h.title} ${h.translationTr} ${h.source} ${h.book} ${h.narrator} ${h.lesson} ${h.arabicText}`
      );
      return haystack.includes(normQ);
    });
  }, [hadithQuery, hadithTopic]);

  const handleSaveManual = () => {
    const cleaned: HomeVerseEntry = {
      arabic: draftVerse.arabic.trim(),
      translation: draftVerse.translation.trim(),
      source: draftVerse.source.trim(),
    };
    if (!cleaned.arabic && !cleaned.translation) return;
    onSave(cleaned);
  };

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-[120] bg-black/65 backdrop-blur-sm flex items-center justify-center p-2.5 sm:p-4 pt-[max(0.75rem,env(safe-area-inset-top,0px))] pb-[max(0.75rem,env(safe-area-inset-bottom,0px))]"
      onClick={onClose}
    >
      <div
        className="t-card w-full max-w-xl max-h-[90dvh] flex flex-col rounded-3xl border shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Üst Başlık */}
        <div className="px-4 sm:px-5 pt-4 pb-3 border-b border-black/10 dark:border-white/10 space-y-3 shrink-0">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2 min-w-0">
              <BookOpen className="w-5 h-5 shrink-0" style={{ color: 'var(--accent)' }} />
              <div className="min-w-0">
                <h3 className="text-sm sm:text-base font-extrabold truncate">
                  {isTr ? 'Ana Ekrana Ayet veya Hadis Ekle' : 'Add Verse or Hadith to Home'}
                </h3>
                <p className="text-[11px] t-muted truncate">
                  {isTr
                    ? 'Ayet ara, Sahih Hadis seç veya sevdiğin metni elle yaz'
                    : 'Search any Quran verse, pick a Sahih Hadith, or write your own'}
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={onClose}
              className="p-1.5 rounded-xl t-subtle border cursor-pointer shrink-0"
              aria-label={isTr ? 'Kapat' : 'Close'}
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* 3 Ana Seçenek Sekmesi: Ayet Ara | Hadis Ara | Elle Yaz */}
          <div className="grid grid-cols-3 gap-1.5 p-1 rounded-2xl t-subtle border">
            <button
              type="button"
              onClick={() => setActiveTab('ayah')}
              className={`py-2 px-2 rounded-xl text-xs font-extrabold inline-flex items-center justify-center gap-1.5 cursor-pointer transition-all ${
                activeTab === 'ayah' ? 't-accent-btn shadow-sm' : 'opacity-80 hover:opacity-100'
              }`}
            >
              <BookOpen className="w-3.5 h-3.5 shrink-0" />
              <span>{isTr ? 'Ayet Ara' : 'Search Verse'}</span>
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('hadith')}
              className={`py-2 px-2 rounded-xl text-xs font-extrabold inline-flex items-center justify-center gap-1.5 cursor-pointer transition-all ${
                activeTab === 'hadith' ? 't-accent-btn shadow-sm' : 'opacity-80 hover:opacity-100'
              }`}
            >
              <ScrollText className="w-3.5 h-3.5 shrink-0" />
              <span>{isTr ? 'Hadis Ara' : 'Search Hadith'}</span>
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('manual')}
              className={`py-2 px-2 rounded-xl text-xs font-extrabold inline-flex items-center justify-center gap-1.5 cursor-pointer transition-all ${
                activeTab === 'manual' ? 't-accent-btn shadow-sm' : 'opacity-80 hover:opacity-100'
              }`}
            >
              <PenLine className="w-3.5 h-3.5 shrink-0" />
              <span>{isTr ? 'Elle Yaz' : 'Write Own'}</span>
            </button>
          </div>
        </div>

        {/* Kaydırılabilir İçerik Gövdesi */}
        <div className="flex-1 overflow-y-auto px-4 sm:px-5 py-4 space-y-4">
          {/* ==================== SEKME 1: AYET ARA ==================== */}
          {activeTab === 'ayah' && (
            <div className="space-y-4">
              {/* Kelime, Konu veya Referansla Arama Çubuğu */}
              <form onSubmit={handleSearchAyah} className="space-y-2">
                <div className="flex gap-1.5">
                  <div className="relative flex-1">
                    <Search className="w-4 h-4 t-muted absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      type="text"
                      value={ayahQuery}
                      onChange={(e) => setAyahQuery(e.target.value)}
                      placeholder={
                        isTr
                          ? 'Kelime veya ayet ara (sabır, şükür, Bakara 255, 94:5)...'
                          : 'Search keyword or ref (patience, 2:255, 94:5)...'
                      }
                      className="t-subtle w-full rounded-2xl pl-9 pr-3 py-2.5 text-xs sm:text-sm border focus:outline-none"
                    />
                  </div>
                  <button
                    type="submit"
                    disabled={ayahLoading}
                    className="t-accent-btn px-4 py-2 rounded-2xl text-xs font-extrabold inline-flex items-center gap-1.5 cursor-pointer shrink-0 disabled:opacity-50"
                  >
                    {ayahLoading ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Search className="w-3.5 h-3.5" />}
                    <span>{isTr ? 'Ara' : 'Search'}</span>
                  </button>
                </div>

                {/* Sure + Ayet Numarası + Meal Dili Seçici */}
                <div className="t-subtle rounded-2xl p-2.5 border space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[10px] font-extrabold uppercase tracking-wider t-muted">
                      {isTr ? 'Sure ve Ayet Numarasından Seç (114 Sure)' : 'Pick by Surah & Ayah (114 Surahs)'}
                    </span>
                    <select
                      value={mealLang}
                      onChange={(e) => setMealLang(e.target.value as LanguageCode)}
                      aria-label={isTr ? 'Meal Dili' : 'Translation Language'}
                      className="t-card rounded-lg px-2 py-0.5 text-[10px] font-bold border cursor-pointer focus:outline-none"
                    >
                      {MEAL_LANG_OPTIONS.map((opt) => (
                        <option key={opt.code} value={opt.code}>
                          {opt.label}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="grid grid-cols-12 gap-1.5 items-center">
                    <select
                      value={selectedSurah}
                      onChange={(e) => {
                        const s = Number(e.target.value);
                        setSelectedSurah(s);
                        setSelectedAyahNum('1');
                      }}
                      aria-label={isTr ? 'Sure Seç' : 'Select Surah'}
                      className="col-span-6 sm:col-span-7 t-card rounded-xl px-2.5 py-2 text-xs font-bold border cursor-pointer focus:outline-none"
                    >
                      {QURAN_SURAHS_114.map((s) => (
                        <option key={s.number} value={s.number}>
                          {s.number}. {s.turkishName} ({s.ayahCount})
                        </option>
                      ))}
                    </select>
                    <input
                      type="number"
                      min={1}
                      max={currentSurahMeta.ayahCount}
                      value={selectedAyahNum}
                      onChange={(e) => setSelectedAyahNum(e.target.value)}
                      aria-label={isTr ? 'Ayet Numarası' : 'Ayah Number'}
                      placeholder="Ayet"
                      className="col-span-3 sm:col-span-2 t-card rounded-xl px-2 py-2 text-xs font-extrabold text-center border focus:outline-none"
                    />
                    <button
                      type="button"
                      onClick={handleFetchSelectedSurahAyah}
                      disabled={ayahLoading}
                      className="col-span-3 t-accent-btn py-2 px-2 rounded-xl text-xs font-extrabold cursor-pointer disabled:opacity-50"
                    >
                      {isTr ? 'Getir' : 'Load'}
                    </button>
                  </div>
                </div>
              </form>

              {ayahError && (
                <div className="text-xs text-amber-500 font-semibold px-3 py-2 rounded-xl bg-amber-500/10 border border-amber-500/20">
                  {ayahError}
                </div>
              )}

              {/* Getirilen Doğrudan Ayet Önizleme Kartı */}
              {fetchedAyah && (
                <div className="t-hero rounded-2xl p-4 border border-white/15 space-y-2.5 shadow-md">
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className="text-[10px] font-extrabold uppercase tracking-wider inline-flex items-center gap-1"
                      style={{ color: 'var(--nur-menu-gold, #E4C477)' }}
                    >
                      <Sparkles className="w-3 h-3" />
                      <span>{fetchedAyah.source}</span>
                    </span>
                  </div>
                  {fetchedAyah.arabic && (
                    <p
                      dir="rtl"
                      className="font-arabic text-lg sm:text-xl leading-relaxed text-right font-semibold"
                      style={{ color: 'var(--nur-menu-gold, #E4C477)' }}
                    >
                      {fetchedAyah.arabic}
                    </p>
                  )}
                  <p className="text-xs sm:text-sm leading-relaxed opacity-95">“{fetchedAyah.translation}”</p>
                  <div className="flex items-center justify-end gap-2 pt-1">
                    <button
                      type="button"
                      onClick={() => {
                        setDraftVerse(fetchedAyah);
                        setActiveTab('manual');
                      }}
                      className="px-3 py-1.5 rounded-xl text-[11px] font-bold bg-white/12 hover:bg-white/20 inline-flex items-center gap-1 cursor-pointer"
                    >
                      <Edit3 className="w-3 h-3" />
                      <span>{isTr ? 'Düzenle' : 'Edit'}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => onSave(fetchedAyah)}
                      className="t-accent-btn px-3.5 py-1.5 rounded-xl text-[11px] font-extrabold inline-flex items-center gap-1 cursor-pointer shadow-sm"
                    >
                      <Check className="w-3.5 h-3.5" />
                      <span>{isTr ? 'Ana Ekrana Ekle' : 'Set on Home'}</span>
                    </button>
                  </div>
                </div>
              )}

              {/* Arama Sonuçları Listesi */}
              {ayahSearchHits.length > 0 && (
                <div className="space-y-2">
                  <div className="text-[11px] font-bold uppercase tracking-wider t-muted">
                    {isTr
                      ? `Arama Sonuçları (${ayahSearchHits.length})`
                      : `Search Results (${ayahSearchHits.length})`}
                  </div>
                  <div className="space-y-2">
                    {ayahSearchHits.map((hit) => {
                      const isBusy = pickingHitKey === hit.key;
                      return (
                        <div key={hit.key} className="t-subtle rounded-2xl p-3 border space-y-1.5">
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-[11px] font-extrabold" style={{ color: 'var(--accent)' }}>
                              {hit.source}
                            </span>
                            {hit.badge && (
                              <span className="text-[9px] font-bold px-2 py-0.5 rounded-full t-card border">
                                {hit.badge}
                              </span>
                            )}
                          </div>
                          {hit.arabic && (
                            <p dir="rtl" className="font-arabic text-base leading-relaxed text-right opacity-95">
                              {hit.arabic}
                            </p>
                          )}
                          <p className="text-xs leading-relaxed opacity-90">{hit.translation}</p>
                          <div className="flex items-center justify-end gap-1.5 pt-1">
                            <button
                              type="button"
                              disabled={isBusy}
                              onClick={() => applyAyahSearchHit(hit, 'edit')}
                              className="px-2.5 py-1 rounded-xl text-[11px] font-bold t-card border inline-flex items-center gap-1 cursor-pointer disabled:opacity-50"
                            >
                              <Edit3 className="w-3 h-3" />
                              <span>{isTr ? 'Düzenle' : 'Edit'}</span>
                            </button>
                            <button
                              type="button"
                              disabled={isBusy}
                              onClick={() => applyAyahSearchHit(hit, 'save')}
                              className="t-accent-btn px-3 py-1 rounded-xl text-[11px] font-extrabold inline-flex items-center gap-1 cursor-pointer disabled:opacity-50"
                            >
                              {isBusy ? (
                                <Loader2 className="w-3 h-3 animate-spin" />
                              ) : (
                                <Check className="w-3 h-3" />
                              )}
                              <span>{isTr ? 'Ana Ekrana Ekle' : 'Set on Home'}</span>
                            </button>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Arama yapılmadığında hazır seçkin ayetler */}
              {!hasSearchedAyah && !fetchedAyah && (
                <div className="space-y-2">
                  <div className="text-[11px] font-bold uppercase tracking-wider t-muted">
                    {isTr ? 'Seçkin ve Çok Sevilen Ayetler' : 'Popular Authentic Verses'}
                  </div>
                  <div className="space-y-2">
                    {presets
                      .filter((p) => !p.id.startsWith('hadis-'))
                      .map((preset) => {
                        const entry: HomeVerseEntry = {
                          arabic: preset.arabic,
                          translation: isTr ? preset.translationTr : preset.translationEn,
                          source: isTr ? preset.sourceTr : preset.sourceEn,
                        };
                        return (
                          <div key={preset.id} className="t-subtle rounded-2xl p-3 border space-y-1.5">
                            <div className="flex items-center justify-between gap-2">
                              <span className="text-[11px] font-extrabold" style={{ color: 'var(--accent)' }}>
                                {entry.source}
                              </span>
                            </div>
                            <p dir="rtl" className="font-arabic text-base leading-relaxed text-right">
                              {entry.arabic}
                            </p>
                            <p className="text-xs leading-relaxed opacity-90">“{entry.translation}”</p>
                            <div className="flex items-center justify-end gap-1.5 pt-0.5">
                              <button
                                type="button"
                                onClick={() => {
                                  setDraftVerse(entry);
                                  setActiveTab('manual');
                                }}
                                className="px-2.5 py-1 rounded-xl text-[11px] font-bold t-card border inline-flex items-center gap-1 cursor-pointer"
                              >
                                <Edit3 className="w-3 h-3" />
                                <span>{isTr ? 'Düzenle' : 'Edit'}</span>
                              </button>
                              <button
                                type="button"
                                onClick={() => onSave(entry)}
                                className="t-accent-btn px-3 py-1 rounded-xl text-[11px] font-extrabold inline-flex items-center gap-1 cursor-pointer"
                              >
                                <Check className="w-3 h-3" />
                                <span>{isTr ? 'Ana Ekrana Ekle' : 'Set on Home'}</span>
                              </button>
                            </div>
                          </div>
                        );
                      })}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* ==================== SEKME 2: HADİS ARA ==================== */}
          {activeTab === 'hadith' && (
            <div className="space-y-3">
              {/* Hadis Arama Çubuğu */}
              <div className="relative">
                <Search className="w-4 h-4 t-muted absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="text"
                  value={hadithQuery}
                  onChange={(e) => setHadithQuery(e.target.value)}
                  placeholder={
                    isTr
                      ? 'Hadis, konu, râvi veya kitap ara (niyet, sabır, anne, Buhârî)...'
                      : 'Search hadith, topic, narrator, or book (intention, patience, Bukhari)...'
                  }
                  className="t-subtle w-full rounded-2xl pl-9 pr-8 py-2.5 text-xs sm:text-sm border focus:outline-none"
                />
                {hadithQuery && (
                  <button
                    type="button"
                    onClick={() => setHadithQuery('')}
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 t-muted cursor-pointer"
                    aria-label={isTr ? 'Temizle' : 'Clear'}
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>

              {/* Konu Filtreleri */}
              <div className="flex gap-1.5 overflow-x-auto pb-1">
                <button
                  type="button"
                  onClick={() => {
                    setHadithTopic('all');
                    setHadithQuery('');
                  }}
                  className={`px-2.5 py-1 rounded-xl text-[11px] font-bold border whitespace-nowrap shrink-0 cursor-pointer transition-all ${
                    hadithTopic === 'all' ? 't-accent-btn border-transparent shadow-sm' : 't-subtle'
                  }`}
                >
                  {isTr ? `Tümü (${SAHIH_HADITHS_COLLECTION.length})` : `All (${SAHIH_HADITHS_COLLECTION.length})`}
                </button>
                {HADITH_TOPICS.map((topic) => (
                  <button
                    key={topic.id}
                    type="button"
                    onClick={() => {
                      setHadithTopic(topic.id);
                      setHadithQuery('');
                    }}
                    className={`px-2.5 py-1 rounded-xl text-[11px] font-bold border whitespace-nowrap shrink-0 cursor-pointer transition-all ${
                      hadithTopic === topic.id ? 't-accent-btn border-transparent shadow-sm' : 't-subtle'
                    }`}
                  >
                    {topic.label} ({hadithCountByTopic[topic.id] || 0})
                  </button>
                ))}
              </div>

              {/* Hadis Sonuç Listesi */}
              <div className="space-y-2">
                {filteredHadiths.length === 0 ? (
                  <div className="t-subtle rounded-2xl p-5 text-center space-y-2.5 border">
                    <p className="text-xs t-muted">
                      {isTr
                        ? 'Bu aramayla eşleşen hadis bulunamadı. Aramayı temizleyip tüm hadisleri görebilir veya Elle Yaz sekmesinden kendi hadisini ekleyebilirsin.'
                        : 'No matching hadith found. Clear the search to browse all hadiths, or write your own.'}
                    </p>
                    <div className="flex items-center justify-center flex-wrap gap-2">
                      {(hadithQuery || hadithTopic !== 'all') && (
                        <button
                          type="button"
                          onClick={() => {
                            setHadithQuery('');
                            setHadithTopic('all');
                          }}
                          className="t-card px-3.5 py-1.5 rounded-xl text-xs font-extrabold border inline-flex items-center gap-1.5 cursor-pointer"
                        >
                          <RotateCcw className="w-3.5 h-3.5" />
                          <span>{isTr ? 'Aramayı Temizle' : 'Clear Filter'}</span>
                        </button>
                      )}
                      <button
                        type="button"
                        onClick={() => setActiveTab('manual')}
                        className="t-accent-btn px-3.5 py-1.5 rounded-xl text-xs font-extrabold inline-flex items-center gap-1.5 cursor-pointer"
                      >
                        <PenLine className="w-3.5 h-3.5" />
                        <span>{isTr ? 'Elle Yazmaya Geç' : 'Write Manually'}</span>
                      </button>
                    </div>
                  </div>
                ) : (
                  filteredHadiths.map((h) => {
                    const entry: HomeVerseEntry = {
                      arabic: h.arabicText,
                      translation: h.translationTr,
                      source: h.source,
                    };
                    return (
                      <div key={h.id} className="t-subtle rounded-2xl p-3 border space-y-1.5">
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-xs font-extrabold">{h.title}</span>
                          <span
                            className="text-[10px] font-bold px-2 py-0.5 rounded-full t-card border shrink-0"
                            style={{ color: 'var(--accent)' }}
                          >
                            {h.book}
                          </span>
                        </div>
                        <p dir="rtl" className="font-arabic text-base leading-relaxed text-right">
                          {h.arabicText}
                        </p>
                        <p className="text-xs leading-relaxed opacity-90">“{h.translationTr}”</p>
                        <p className="text-[10px] t-muted">
                          {h.narrator} • {h.source}
                        </p>
                        <div className="flex items-center justify-end gap-1.5 pt-1">
                          <button
                            type="button"
                            onClick={() => {
                              setDraftVerse(entry);
                              setActiveTab('manual');
                            }}
                            className="px-2.5 py-1 rounded-xl text-[11px] font-bold t-card border inline-flex items-center gap-1 cursor-pointer"
                          >
                            <Edit3 className="w-3 h-3" />
                            <span>{isTr ? 'Düzenle' : 'Edit'}</span>
                          </button>
                          <button
                            type="button"
                            onClick={() => onSave(entry)}
                            className="t-accent-btn px-3 py-1 rounded-xl text-[11px] font-extrabold inline-flex items-center gap-1 cursor-pointer"
                          >
                            <Check className="w-3 h-3" />
                            <span>{isTr ? 'Ana Ekrana Ekle' : 'Set on Home'}</span>
                          </button>
                        </div>
                      </div>
                    );
                  })
                )}
              </div>
            </div>
          )}

          {/* ==================== SEKME 3: ELLE YAZ ==================== */}
          {activeTab === 'manual' && (
            <div className="space-y-3.5">
              <div className="flex items-center justify-between gap-2">
                <p className="text-xs t-muted leading-relaxed">
                  {isTr
                    ? 'Sevdiğin herhangi bir ayeti, hadisi veya hikmetli sözü Arapçasıyla birlikte Türkçe ya da dilediğin dilde yaz.'
                    : 'Write any verse, hadith, or reflection in Arabic and any language you prefer.'}
                </p>
                <button
                  type="button"
                  onClick={() => setDraftVerse({ arabic: '', translation: '', source: '' })}
                  className="px-2.5 py-1 rounded-xl text-[11px] font-bold t-subtle border inline-flex items-center gap-1 shrink-0 cursor-pointer"
                >
                  <RotateCcw className="w-3 h-3" />
                  <span>{isTr ? 'Temizle' : 'Clear'}</span>
                </button>
              </div>

              {/* Canlı Mini Önizleme */}
              {(draftVerse.arabic.trim() || draftVerse.translation.trim()) && (
                <div className="t-hero rounded-2xl p-3.5 border border-white/15 text-center space-y-1.5">
                  <div
                    className="text-[9px] font-extrabold uppercase tracking-wider opacity-75"
                    style={{ color: 'var(--nur-menu-gold, #E4C477)' }}
                  >
                    {isTr ? 'Ana Ekran Önizlemesi' : 'Home Screen Preview'}
                  </div>
                  {draftVerse.arabic.trim() && (
                    <p
                      dir="rtl"
                      className="font-arabic text-lg leading-relaxed font-semibold"
                      style={{ color: 'var(--nur-menu-gold, #E4C477)' }}
                    >
                      {draftVerse.arabic}
                    </p>
                  )}
                  {draftVerse.translation.trim() && (
                    <p className="text-xs leading-relaxed opacity-95">“{draftVerse.translation}”</p>
                  )}
                  {draftVerse.source.trim() && (
                    <p className="text-[10px] font-bold opacity-80" style={{ color: 'var(--nur-menu-gold, #E4C477)' }}>
                      — {draftVerse.source}
                    </p>
                  )}
                </div>
              )}

              <div className="space-y-3">
                <div className="space-y-1">
                  <label className="text-xs font-bold block">
                    {isTr ? 'Arapça Metin (İsteğe bağlı)' : 'Arabic Text (Optional)'}
                  </label>
                  <textarea
                    dir="rtl"
                    rows={2}
                    value={draftVerse.arabic}
                    onChange={(e) => setDraftVerse((prev) => ({ ...prev, arabic: e.target.value }))}
                    placeholder="فَإِنَّ مَعَ الْعُسْرِ يُسْرًا..."
                    className="t-subtle w-full rounded-2xl px-3.5 py-2.5 text-base font-arabic border focus:outline-none"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-bold block">
                    {isTr ? 'Meal veya Hadis Metni (Türkçe veya istediğin dilde)' : 'Translation / Hadith (Any language)'}
                  </label>
                  <textarea
                    rows={3}
                    value={draftVerse.translation}
                    onChange={(e) => setDraftVerse((prev) => ({ ...prev, translation: e.target.value }))}
                    placeholder={
                      isTr
                        ? 'Şüphesiz güçlükle beraber bir kolaylık vardır...'
                        : 'Indeed, with hardship comes ease...'
                    }
                    className="t-subtle w-full rounded-2xl px-3.5 py-2.5 text-sm border focus:outline-none"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-bold block">
                    {isTr ? 'Kaynak (İsteğe bağlı)' : 'Source (Optional)'}
                  </label>
                  <input
                    type="text"
                    value={draftVerse.source}
                    onChange={(e) => setDraftVerse((prev) => ({ ...prev, source: e.target.value }))}
                    placeholder={isTr ? 'Örn: İnşirah Suresi, 94/5–6 veya Buhârî, 1' : 'e.g. Surah Ash-Sharh 94:5–6'}
                    className="t-subtle w-full rounded-2xl px-3.5 py-2 text-xs border focus:outline-none"
                  />
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Alt Çubuk */}
        <div className="px-4 sm:px-5 py-3 border-t border-black/10 dark:border-white/10 flex items-center justify-end gap-2 shrink-0">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 rounded-xl text-xs font-bold t-subtle border cursor-pointer"
          >
            {isTr ? 'Kapat' : 'Close'}
          </button>
          {activeTab === 'ayah' && fetchedAyah && (
            <button
              type="button"
              onClick={() => onSave(fetchedAyah)}
              className="t-accent-btn px-5 py-2 rounded-xl text-xs font-extrabold inline-flex items-center gap-1.5 cursor-pointer shadow-sm"
            >
              <Check className="w-4 h-4" />
              <span>{isTr ? 'Ana Ekrana Ekle' : 'Set on Home'}</span>
            </button>
          )}
          {activeTab === 'manual' && (
            <button
              type="button"
              onClick={handleSaveManual}
              disabled={!draftVerse.arabic.trim() && !draftVerse.translation.trim()}
              className="t-accent-btn px-5 py-2 rounded-xl text-xs font-extrabold inline-flex items-center gap-1.5 cursor-pointer disabled:opacity-40"
            >
              <Check className="w-4 h-4" />
              <span>{isTr ? 'Ana Ekrana Kaydet' : 'Save to Home'}</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
