import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  Award,
  BookOpenCheck,
  CheckCircle2,
  GraduationCap,
  Headphones,
  HelpCircle,
  Pause,
  Play,
  RefreshCw,
  Repeat,
  Sparkles,
  Square,
  Type,
  Volume2,
} from 'lucide-react';
import {
  detectWordTajweed,
  ELIFBA_LETTERS,
  ElifBaLetter,
  getQuranComTranslationId,
  getQuranComWbwLang,
  HAREKE_AND_READING_LESSONS,
  LEARNING_MALE_RECITERS,
  LearningReciter,
  NAMAZ_SURAHS_QUICK,
  OFFLINE_FATIHA_WBW,
  TAJWEED_GUIDE,
  WbwVerse,
  WbwWord,
} from '../data/quranLearningData';
import { getLocalizedSurahName, QURAN_SURAHS_114 } from '../data/quranSurahMeta';

type LearningTab = 'kelime' | 'elifba' | 'muallim' | 'ilerleme';
type PlaybackSpeed = 0.5 | 0.6 | 0.7 | 0.8 | 0.9 | 1;
type WordPauseMs = 0 | 800 | 1500 | 2500 | 4000;
type MuallimRepeat = 1 | 3 | 5 | 0; // 0 = sonsuz
type MuallimPauseMode = 'off' | '2s' | '3s' | '5s' | 'auto';

const LEARNING_SPEED_OPTIONS: PlaybackSpeed[] = [0.5, 0.6, 0.7, 0.8, 0.9, 1];

function applyNaturalRate(el: HTMLAudioElement, rate: number) {
  el.playbackRate = rate;
  try {
    el.preservesPitch = true;
    (el as unknown as { webkitPreservesPitch?: boolean }).webkitPreservesPitch = true;
    (el as unknown as { mozPreservesPitch?: boolean }).mozPreservesPitch = true;
  } catch {
    // ignore unsupported pitch flag
  }
}

interface LearningProgress {
  learnedLetters: string[];
  completedSurahs: number[];
  practicedToday: number;
  lastDate: string;
  streakDays: number;
  quizCorrect: number;
}

const PROGRESS_STORAGE_KEY = 'nur_quran_learning_progress_v1';
const WBW_CACHE_PREFIX = 'nur_wbw_v1_';
const SEGMENTS_CACHE_PREFIX = 'nur_wbw_seg_v1_';

interface VerseAudioTiming {
  verseKey: string;
  fromMs: number;
  toMs: number;
  segments: Array<[number, number, number]>; // [wordPos, startMs, endMs]
}

interface ChapterAudioTimings {
  audioUrl: string;
  byVerse: Record<string, VerseAudioTiming>;
}

// Çevrimdışı / yedek durum için Arapça harf & uzatma ağırlıklı kelime zamanı hesaplayıcı
function computeWordWeights(words: WbwWord[]): number[] {
  const raw = words.map((w) => {
    const s = w.textUthmani || '';
    const baseLen = Math.max(2, s.replace(/[\u064B-\u065F\u0670\u06D6-\u06ED]/g, '').length);
    const maddBonus = (s.match(/[ٰٓاوي]/g) || []).length * 1.1;
    const shaddahBonus = (s.match(/ّ/g) || []).length * 0.9;
    return baseLen + maddBonus + shaddahBonus;
  });
  const total = raw.reduce((a, b) => a + b, 0) || 1;
  return raw.map((v) => v / total);
}

function todayIso(): string {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

function loadProgress(): LearningProgress {
  const today = todayIso();
  try {
    const raw = localStorage.getItem(PROGRESS_STORAGE_KEY);
    if (!raw) {
      return { learnedLetters: [], completedSurahs: [], practicedToday: 0, lastDate: today, streakDays: 0, quizCorrect: 0 };
    }
    const parsed = JSON.parse(raw) as Partial<LearningProgress>;
    const sameDay = parsed.lastDate === today;
    return {
      learnedLetters: Array.isArray(parsed.learnedLetters) ? parsed.learnedLetters : [],
      completedSurahs: Array.isArray(parsed.completedSurahs) ? parsed.completedSurahs : [],
      practicedToday: sameDay ? Number(parsed.practicedToday || 0) : 0,
      lastDate: today,
      streakDays: Number(parsed.streakDays || 0),
      quizCorrect: Number(parsed.quizCorrect || 0),
    };
  } catch {
    return { learnedLetters: [], completedSurahs: [], practicedToday: 0, lastDate: today, streakDays: 0, quizCorrect: 0 };
  }
}

function saveProgress(next: LearningProgress) {
  try {
    localStorage.setItem(PROGRESS_STORAGE_KEY, JSON.stringify(next));
  } catch {
    // ignore storage quota
  }
}

function stripHtmlTags(html: string): string {
  return html
    .replace(/<sup[^>]*>.*?<\/sup>/gi, '')
    .replace(/<[^>]+>/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

function pad3(n: number): string {
  return String(n).padStart(3, '0');
}

function wbwAudioFullUrl(rel: string | null): string | null {
  if (!rel) return null;
  if (rel.startsWith('http://') || rel.startsWith('https://')) return rel;
  return `https://audio.qurancdn.com/${rel.replace(/^\/+/, '')}`;
}

interface QuranLearningPanelProps {
  lang: string;
}

export const QuranLearningPanel: React.FC<QuranLearningPanelProps> = ({ lang }) => {
  const isTr = lang === 'tr';
  const tx = useCallback((trText: string, enText: string) => (isTr ? trText : enText), [isTr]);

  const [activeTab, setActiveTab] = useState<LearningTab>('kelime');
  const [muallimReciterId, setMuallimReciterId] = useState<string>('husary_muallim');

  // Ortak ses yöneticisi — SADECE DOĞRULANMIŞ ERKEK HOCA/HAFIZ MP3'LERİ (sıfır TTS / sıfır kadın sesi)
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const seqTokenRef = useRef<number>(0);
  const pauseTimerRef = useRef<number | null>(null);
  const countdownIntervalRef = useRef<number | null>(null);
  const rafRef = useRef<number | null>(null);
  const muallimPausedRef = useRef<boolean>(false);
  const muallimResumeResolveRef = useRef<(() => void) | null>(null);
  const timingsCacheRef = useRef<Record<string, ChapterAudioTimings>>({});

  const [audioError, setAudioError] = useState<string>('');
  const [activeAudioTag, setActiveAudioTag] = useState<string | null>(null);

  // Öğrenme ilerlemesi (yerel — hesap gerektirmez)
  const [progress, setProgress] = useState<LearningProgress>(() => loadProgress());

  const bumpPractice = useCallback((count = 1) => {
    setProgress((prev) => {
      const today = todayIso();
      const practicedToday = (prev.lastDate === today ? prev.practicedToday : 0) + count;
      const streakDays = prev.practicedToday === 0 && practicedToday > 0 ? Math.max(1, prev.streakDays + 1) : Math.max(prev.streakDays, 1);
      const next: LearningProgress = { ...prev, practicedToday, lastDate: today, streakDays };
      saveProgress(next);
      return next;
    });
  }, []);

  const stopAllAudio = useCallback(() => {
    seqTokenRef.current += 1;
    if (rafRef.current !== null) {
      window.cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
    if (pauseTimerRef.current !== null) {
      window.clearTimeout(pauseTimerRef.current);
      pauseTimerRef.current = null;
    }
    if (countdownIntervalRef.current !== null) {
      window.clearInterval(countdownIntervalRef.current);
      countdownIntervalRef.current = null;
    }
    if (audioRef.current) {
      try {
        audioRef.current.pause();
        audioRef.current.onended = null;
        audioRef.current.onerror = null;
        audioRef.current.src = '';
      } catch {
        // ignore
      }
      audioRef.current = null;
    }
    setActiveAudioTag(null);
    setPlayingWordKey(null);
    setAutoVerseKey(null);
    muallimPausedRef.current = false;
    if (muallimResumeResolveRef.current) {
      muallimResumeResolveRef.current();
      muallimResumeResolveRef.current = null;
    }
    setMuallimPaused(false);
    setMuallimRunning(false);
    setMuallimWaitingSec(0);
  }, []);

  useEffect(() => {
    return () => {
      stopAllAudio();
    };
  }, [stopAllAudio]);

  const playSingleUrl = useCallback(
    (url: string, rate = 1, tag?: string): Promise<number> => {
      return new Promise((resolve, reject) => {
        setAudioError('');
        if (audioRef.current) {
          try {
            audioRef.current.pause();
            audioRef.current.onended = null;
            audioRef.current.onerror = null;
          } catch {
            // ignore
          }
        }
        const el = new Audio(url);
        el.preload = 'auto';
        applyNaturalRate(el, rate);
        audioRef.current = el;
        if (tag) setActiveAudioTag(tag);

        const startedAt = Date.now();
        el.onended = () => {
          const dur = Number.isFinite(el.duration) && el.duration > 0 ? el.duration / rate : (Date.now() - startedAt) / 1000;
          if (tag) setActiveAudioTag((cur) => (cur === tag ? null : cur));
          resolve(dur);
        };
        el.onerror = () => {
          if (tag) setActiveAudioTag((cur) => (cur === tag ? null : cur));
          setAudioError(
            tx(
              'Ses yüklenemedi. İnternet bağlantınızı kontrol edip tekrar dokunun.',
              'Could not load audio. Check your internet connection and tap again.'
            )
          );
          reject(new Error('Audio failed'));
        };
        el.play().catch((err) => {
          if (tag) setActiveAudioTag((cur) => (cur === tag ? null : cur));
          reject(err);
        });
      });
    },
    [tx]
  );

  // =========================================================================
  // BÖLÜM 1 & 2: KELİME KELİME DOKUN-DİNLE KUR'AN DURUMU
  // =========================================================================
  const [selectedSurah, setSelectedSurah] = useState<number>(1);
  const [focusAyah, setFocusAyah] = useState<number | null>(null);
  const [verses, setVerses] = useState<WbwVerse[]>(OFFLINE_FATIHA_WBW);
  const [loadingVerses, setLoadingVerses] = useState<boolean>(false);
  const [versesSourceNote, setVersesSourceNote] = useState<string>('');

  const [wordSpeed, setWordSpeed] = useState<PlaybackSpeed>(1);
  const [wordPauseMs, setWordPauseMs] = useState<WordPauseMs>(1500);
  const [showTranslit, setShowTranslit] = useState<boolean>(true);
  const [showWordMeaning, setShowWordMeaning] = useState<boolean>(true);
  const [showVerseMeal, setShowVerseMeal] = useState<boolean>(true);
  const [showTajweed, setShowTajweed] = useState<boolean>(true);
  const [largeMode, setLargeMode] = useState<boolean>(false);

  const [playingWordKey, setPlayingWordKey] = useState<string | null>(null);
  const [autoVerseKey, setAutoVerseKey] = useState<string | null>(null);
  const [selectedWordInfo, setSelectedWordInfo] = useState<{
    word: WbwWord;
    verseKey: string;
    tajweedId: ReturnType<typeof detectWordTajweed>;
  } | null>(null);

  // Sure kelime-kelime verisini Quran.com API v4'ten çek (+ localStorage cache)
  useEffect(() => {
    let cancelled = false;
    const wbwLang = getQuranComWbwLang(lang);
    const transId = getQuranComTranslationId(lang);
    const cacheKey = `${WBW_CACHE_PREFIX}${selectedSurah}_${focusAyah || 'all'}_${wbwLang}_${transId}`;

    async function loadSurahWbw() {
      // Çevrimdışı Fatiha anında göster
      if (selectedSurah === 1 && !focusAyah && lang === 'tr') {
        setVerses(OFFLINE_FATIHA_WBW);
      }

      // Önbellek kontrolü
      try {
        const cached = localStorage.getItem(cacheKey);
        if (cached) {
          const parsed = JSON.parse(cached) as WbwVerse[];
          if (Array.isArray(parsed) && parsed.length > 0) {
            setVerses(parsed);
            setVersesSourceNote('');
            return;
          }
        }
      } catch {
        // ignore cache error
      }

      setLoadingVerses(true);
      setVersesSourceNote('');

      try {
        const endpoint = focusAyah
          ? `https://api.quran.com/api/v4/verses/by_key/${selectedSurah}:${focusAyah}?language=${wbwLang}&words=true&word_fields=text_uthmani,audio_url&translations=${transId}`
          : `https://api.quran.com/api/v4/verses/by_chapter/${selectedSurah}?language=${wbwLang}&words=true&word_fields=text_uthmani,audio_url&translations=${transId}&per_page=50`;

        const res = await fetch(endpoint);
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const json = await res.json();
        const rawList = focusAyah ? (json?.verse ? [json.verse] : []) : (json?.verses || []);

        const mapped: WbwVerse[] = rawList.map((v: any) => {
          const rawWords = Array.isArray(v.words) ? v.words : [];
          const words: WbwWord[] = rawWords
            .filter((w: any) => w.char_type_name !== 'end')
            .map((w: any) => ({
              id: Number(w.id),
              position: Number(w.position),
              textUthmani: String(w.text_uthmani || w.text || ''),
              transliteration: String(w.transliteration?.text || ''),
              translation: String(w.translation?.text || ''),
              audioUrl: w.audio_url ? String(w.audio_url) : null,
              isEndMarker: false,
            }));
          const fullTranslation =
            Array.isArray(v.translations) && v.translations[0]?.text
              ? stripHtmlTags(String(v.translations[0].text))
              : '';
          return {
            verseNumber: Number(v.verse_number),
            verseKey: String(v.verse_key),
            words,
            fullTranslation,
          };
        });

        if (!cancelled && mapped.length > 0) {
          setVerses(mapped);
          try {
            localStorage.setItem(cacheKey, JSON.stringify(mapped));
          } catch {
            // ignore storage limit
          }
        }
      } catch {
        if (!cancelled) {
          if (selectedSurah === 1 && !focusAyah) {
            setVerses(OFFLINE_FATIHA_WBW);
            setVersesSourceNote(tx('Çevrimdışı Fâtiha paketi gösteriliyor.', 'Showing offline Al-Fatihah bundle.'));
          } else {
            setVersesSourceNote(
              tx(
                'Bu surenin kelime-kelime verisi için internet bağlantısı gerekiyor.',
                'Internet connection is needed to fetch word-by-word data for this surah.'
              )
            );
          }
        }
      } finally {
        if (!cancelled) setLoadingVerses(false);
      }
    }

    void loadSurahWbw();
    return () => {
      cancelled = true;
    };
  }, [selectedSurah, focusAyah, lang, tx]);

  const handleWordTap = useCallback(
    async (verseKey: string, word: WbwWord) => {
      stopAllAudio();
      const key = `${verseKey}_${word.position}`;
      setPlayingWordKey(key);
      setSelectedWordInfo({
        word,
        verseKey,
        tajweedId: detectWordTajweed(word.textUthmani),
      });
      const url = wbwAudioFullUrl(word.audioUrl);
      if (!url) return;
      try {
        await playSingleUrl(url, wordSpeed, key);
        bumpPractice(1);
      } catch {
        // handled by playSingleUrl
      } finally {
        setPlayingWordKey((cur) => (cur === key ? null : cur));
      }
    },
    [stopAllAudio, playSingleUrl, wordSpeed, bumpPractice]
  );

  const handleAutoFollowVerse = useCallback(
    async (verse: WbwVerse) => {
      if (autoVerseKey === verse.verseKey) {
        stopAllAudio();
        return;
      }
      stopAllAudio();
      const myToken = seqTokenRef.current;
      setAutoVerseKey(verse.verseKey);

      for (const word of verse.words) {
        if (seqTokenRef.current !== myToken) return;
        const key = `${verse.verseKey}_${word.position}`;
        setPlayingWordKey(key);
        setSelectedWordInfo({
          word,
          verseKey: verse.verseKey,
          tajweedId: detectWordTajweed(word.textUthmani),
        });
        const url = wbwAudioFullUrl(word.audioUrl);
        if (url) {
          try {
            await playSingleUrl(url, wordSpeed, key);
          } catch {
            if (seqTokenRef.current !== myToken) return;
          }
        }
        if (seqTokenRef.current !== myToken) return;
        if (wordPauseMs > 0) {
          await new Promise<void>((resolve) => {
            pauseTimerRef.current = window.setTimeout(() => {
              pauseTimerRef.current = null;
              resolve();
            }, wordPauseMs);
          });
        }
      }

      if (seqTokenRef.current === myToken) {
        setPlayingWordKey(null);
        setAutoVerseKey(null);
        bumpPractice(2);
      }
    },
    [autoVerseKey, stopAllAudio, playSingleUrl, wordSpeed, wordPauseMs, bumpPractice]
  );

  // Milisaniye hassasiyetinde kelime zamanlamasını (segments) Quran.com v4'ten getir ve önbellekle
  const loadChapterTimings = useCallback(
    async (reciter: LearningReciter, surahNum: number): Promise<ChapterAudioTimings | null> => {
      const memKey = `${reciter.quranComReciterId}_${surahNum}`;
      if (timingsCacheRef.current[memKey]) return timingsCacheRef.current[memKey];
      const lsKey = `${SEGMENTS_CACHE_PREFIX}${memKey}`;
      try {
        const cached = localStorage.getItem(lsKey);
        if (cached) {
          const parsed = JSON.parse(cached) as ChapterAudioTimings;
          if (parsed?.audioUrl && parsed?.byVerse) {
            timingsCacheRef.current[memKey] = parsed;
            return parsed;
          }
        }
      } catch {
        // ignore cache
      }

      try {
        const res = await fetch(
          `https://api.quran.com/api/v4/chapter_recitations/${reciter.quranComReciterId}/${surahNum}?segments=true`
        );
        if (!res.ok) return null;
        const json = await res.json();
        const af = json?.audio_file;
        if (!af?.audio_url || !Array.isArray(af?.timestamps)) return null;
        const byVerse: Record<string, VerseAudioTiming> = {};
        for (const t of af.timestamps) {
          const segs: Array<[number, number, number]> = Array.isArray(t.segments)
            ? t.segments
                .filter((s: any) => Array.isArray(s) && s.length >= 3 && Number.isFinite(Number(s[1])) && Number.isFinite(Number(s[2])))
                .map((s: any) => [Number(s[0]), Number(s[1]), Number(s[2])] as [number, number, number])
            : [];
          byVerse[String(t.verse_key)] = {
            verseKey: String(t.verse_key),
            fromMs: Number(t.timestamp_from || 0),
            toMs: Number(t.timestamp_to || 0),
            segments: segs,
          };
        }
        const data: ChapterAudioTimings = { audioUrl: String(af.audio_url), byVerse };
        timingsCacheRef.current[memKey] = data;
        try {
          localStorage.setItem(lsKey, JSON.stringify(data));
        } catch {
          // ignore quota
        }
        return data;
      } catch {
        return null;
      }
    },
    []
  );

  // Tam ayeti gerçek zamanlı KELİME KELİME VURGULAMALI (60 FPS karaoke takip) çal!
  const playSyncedAyah = useCallback(
    async (verse: WbwVerse, reciter: LearningReciter, rate: number, tag: string, myToken: number): Promise<number> => {
      const timings = await loadChapterTimings(reciter, selectedSurah);
      if (seqTokenRef.current !== myToken) return 0;

      const verseTiming = timings?.byVerse?.[verse.verseKey];
      const hasExactSegments = Boolean(timings?.audioUrl && verseTiming && verseTiming.segments.length > 0);

      const activateWordByPos = (pos: number) => {
        const found = verse.words.find((w) => w.position === pos) || verse.words[Math.max(0, Math.min(verse.words.length - 1, pos - 1))];
        if (!found) return;
        const nextKey = `${verse.verseKey}_${found.position}`;
        setPlayingWordKey((prev) => (prev === nextKey ? prev : nextKey));
        setSelectedWordInfo((prev) =>
          prev && prev.verseKey === verse.verseKey && prev.word.position === found.position
            ? prev
            : { word: found, verseKey: verse.verseKey, tajweedId: detectWordTajweed(found.textUthmani) }
        );
      };

      // 1) ÖNCELİK: Milisaniye hassasiyetli gerçek kelime zaman damgaları (tüm 114 sure!)
      if (hasExactSegments && timings && verseTiming) {
        const segs = verseTiming.segments;
        const startMs = Math.max(0, segs[0]?.[1] ?? verseTiming.fromMs);
        const lastSegEndMs = segs.reduce((mx, s) => Math.max(mx, s[2]), verseTiming.fromMs);
        const stopMs = Math.min(
          verseTiming.toMs > startMs ? verseTiming.toMs : lastSegEndMs + 350,
          lastSegEndMs + 350
        );

        return await new Promise<number>((resolve, reject) => {
          setAudioError('');
          if (audioRef.current) {
            try {
              audioRef.current.pause();
              audioRef.current.onended = null;
              audioRef.current.onerror = null;
            } catch {
              // ignore
            }
          }

          const el = new Audio(timings.audioUrl);
          el.preload = 'auto';
          applyNaturalRate(el, rate);
          audioRef.current = el;
          setActiveAudioTag(tag);

          let finished = false;
          const finish = () => {
            if (finished) return;
            finished = true;
            if (rafRef.current !== null) {
              window.cancelAnimationFrame(rafRef.current);
              rafRef.current = null;
            }
            try {
              el.pause();
            } catch {
              // ignore
            }
            setActiveAudioTag((cur) => (cur === tag ? null : cur));
            setPlayingWordKey(null);
            resolve(Math.max(1.5, (stopMs - startMs) / 1000 / rate));
          };

          const tick = () => {
            if (finished || seqTokenRef.current !== myToken) {
              finish();
              return;
            }
            const curMs = el.currentTime * 1000;
            if (!muallimPausedRef.current && curMs >= stopMs) {
              finish();
              return;
            }
            if (!muallimPausedRef.current) {
              // Aktif kelimeyi milisaniye segmentlerinden bul
              let activePos: number | null = null;
              for (const [pos, sMs, eMs] of segs) {
                if (curMs >= sMs - 30 && curMs <= eMs + 40) {
                  activePos = pos;
                  break;
                }
              }
              if (activePos === null) {
                // Küçük geçiş boşluğunda son başlayan kelimeyi tut (titreşim olmasın)
                for (let i = segs.length - 1; i >= 0; i--) {
                  if (curMs >= segs[i][1] - 30) {
                    activePos = segs[i][0];
                    break;
                  }
                }
              }
              if (activePos !== null) activateWordByPos(activePos);
            }
            rafRef.current = window.requestAnimationFrame(tick);
          };

          const beginFromStart = () => {
            if (seqTokenRef.current !== myToken) {
              finish();
              return;
            }
            const targetSec = startMs / 1000;
            const startPlayback = () => {
              if (finished || seqTokenRef.current !== myToken) {
                finish();
                return;
              }
              applyNaturalRate(el, rate);
              if (segs[0]) activateWordByPos(segs[0][0]);
              el.play()
                .then(() => {
                  rafRef.current = window.requestAnimationFrame(tick);
                })
                .catch((err) => {
                  finish();
                  reject(err);
                });
            };

            if (targetSec > 0.05) {
              let started = false;
              const go = () => {
                if (started) return;
                started = true;
                el.onseeked = null;
                startPlayback();
              };
              el.onseeked = go;
              window.setTimeout(go, 600);
              try {
                el.currentTime = targetSec;
              } catch {
                go();
              }
            } else {
              startPlayback();
            }
          };

          el.onended = finish;
          el.onerror = () => {
            if (finished) return;
            finished = true;
            if (rafRef.current !== null) {
              window.cancelAnimationFrame(rafRef.current);
              rafRef.current = null;
            }
            setActiveAudioTag((cur) => (cur === tag ? null : cur));
            setPlayingWordKey(null);
            reject(new Error('Chapter audio error'));
          };

          if (el.readyState >= 1) {
            beginFromStart();
          } else {
            el.onloadedmetadata = () => {
              el.onloadedmetadata = null;
              beginFromStart();
            };
          }
        });
      }

      // 2) YEDEK: EveryAyah MP3 + Arapça harf/uzatma ağırlıklı canlı kelime takipçisi (sıfır kesinti)
      const fallbackUrl = `https://everyayah.com/data/${reciter.everyAyahFolder}/${pad3(selectedSurah)}${pad3(
        verse.verseNumber
      )}.mp3`;
      const weights = computeWordWeights(verse.words);
      const cumulative: number[] = [];
      let acc = 0;
      for (const w of weights) {
        acc += w;
        cumulative.push(acc);
      }

      return await new Promise<number>((resolve, reject) => {
        setAudioError('');
        if (audioRef.current) {
          try {
            audioRef.current.pause();
            audioRef.current.onended = null;
            audioRef.current.onerror = null;
          } catch {
            // ignore
          }
        }
        const el = new Audio(fallbackUrl);
        el.preload = 'auto';
        applyNaturalRate(el, rate);
        audioRef.current = el;
        setActiveAudioTag(tag);
        const startedAt = Date.now();
        let finished = false;

        const finish = () => {
          if (finished) return;
          finished = true;
          if (rafRef.current !== null) {
            window.cancelAnimationFrame(rafRef.current);
            rafRef.current = null;
          }
          const dur =
            Number.isFinite(el.duration) && el.duration > 0 ? el.duration / rate : (Date.now() - startedAt) / 1000;
          setActiveAudioTag((cur) => (cur === tag ? null : cur));
          setPlayingWordKey(null);
          resolve(dur);
        };

        const tick = () => {
          if (finished || seqTokenRef.current !== myToken) {
            finish();
            return;
          }
          if (Number.isFinite(el.duration) && el.duration > 0 && verse.words.length > 0) {
            const ratio = Math.min(0.999, Math.max(0, el.currentTime / el.duration));
            const idx = cumulative.findIndex((c) => ratio <= c);
            const word = verse.words[idx >= 0 ? idx : verse.words.length - 1];
            if (word) activateWordByPos(word.position);
          }
          rafRef.current = window.requestAnimationFrame(tick);
        };

        el.onended = finish;
        el.onerror = () => {
          if (finished) return;
          finished = true;
          if (rafRef.current !== null) {
            window.cancelAnimationFrame(rafRef.current);
            rafRef.current = null;
          }
          setActiveAudioTag((cur) => (cur === tag ? null : cur));
          setPlayingWordKey(null);
          setAudioError(
            tx(
              'Ses yüklenemedi. İnternet bağlantınızı kontrol edip tekrar dokunun.',
              'Could not load audio. Check your internet connection and tap again.'
            )
          );
          reject(new Error('Fallback audio error'));
        };

        if (verse.words[0]) activateWordByPos(verse.words[0].position);
        el.play()
          .then(() => {
            rafRef.current = window.requestAnimationFrame(tick);
          })
          .catch((err) => {
            finish();
            reject(err);
          });
      });
    },
    [loadChapterTimings, selectedSurah, tx]
  );

  const handlePlayFullAyahTeacher = useCallback(
    async (verse: WbwVerse) => {
      const tag = `full_${selectedSurah}_${verse.verseNumber}`;
      if (activeAudioTag === tag) {
        stopAllAudio();
        return;
      }
      stopAllAudio();
      const myToken = seqTokenRef.current;
      const reciter = LEARNING_MALE_RECITERS.find((r) => r.id === muallimReciterId) || LEARNING_MALE_RECITERS[0];
      try {
        await playSyncedAyah(verse, reciter, wordSpeed, tag, myToken);
        if (seqTokenRef.current === myToken) bumpPractice(2);
      } catch {
        // handled
      }
    },
    [activeAudioTag, stopAllAudio, selectedSurah, muallimReciterId, playSyncedAyah, wordSpeed, bumpPractice]
  );

  const toggleSurahCompleted = useCallback((surahNum: number) => {
    setProgress((prev) => {
      const exists = prev.completedSurahs.includes(surahNum);
      const completedSurahs = exists
        ? prev.completedSurahs.filter((n) => n !== surahNum)
        : [...prev.completedSurahs, surahNum];
      const next = { ...prev, completedSurahs };
      saveProgress(next);
      return next;
    });
  }, []);

  // =========================================================================
  // BÖLÜM 2: ELİF-BA & HAREKE ATÖLYESİ + MİNİ SESLİ TEST
  // =========================================================================
  const [selectedLetter, setSelectedLetter] = useState<ElifBaLetter>(ELIFBA_LETTERS[0]);
  const [quizActive, setQuizActive] = useState<boolean>(false);
  const [quizTarget, setQuizTarget] = useState<ElifBaLetter | null>(null);
  const [quizChoices, setQuizChoices] = useState<ElifBaLetter[]>([]);
  const [quizFeedback, setQuizFeedback] = useState<'idle' | 'correct' | 'wrong'>('idle');

  const playElifBaClip = useCallback(
    async (letterId: string, kind: 'name' | 'fatha' | 'kasra' | 'damma') => {
      stopAllAudio();
      const url = `${import.meta.env.BASE_URL}audio/elifba/${letterId}_${kind}.mp3`;
      const tag = `elifba_${letterId}_${kind}`;
      try {
        await playSingleUrl(url, 1, tag);
        bumpPractice(1);
      } catch {
        // handled
      }
    },
    [stopAllAudio, playSingleUrl, bumpPractice]
  );

  const toggleLetterLearned = useCallback((letterId: string) => {
    setProgress((prev) => {
      const exists = prev.learnedLetters.includes(letterId);
      const learnedLetters = exists
        ? prev.learnedLetters.filter((id) => id !== letterId)
        : [...prev.learnedLetters, letterId];
      const next = { ...prev, learnedLetters };
      saveProgress(next);
      return next;
    });
  }, []);

  const startQuizRound = useCallback(() => {
    const pool = [...ELIFBA_LETTERS];
    const target = pool[Math.floor(Math.random() * pool.length)];
    const distractors = pool
      .filter((l) => l.id !== target.id)
      .sort(() => Math.random() - 0.5)
      .slice(0, 3);
    const options = [target, ...distractors].sort(() => Math.random() - 0.5);
    setQuizActive(true);
    setQuizTarget(target);
    setQuizChoices(options);
    setQuizFeedback('idle');
    void playElifBaClip(target.id, 'name');
  }, [playElifBaClip]);

  const handleQuizAnswer = useCallback(
    (chosen: ElifBaLetter) => {
      if (!quizTarget) return;
      if (chosen.id === quizTarget.id) {
        setQuizFeedback('correct');
        setProgress((prev) => {
          const next = { ...prev, quizCorrect: prev.quizCorrect + 1 };
          saveProgress(next);
          return next;
        });
        bumpPractice(2);
      } else {
        setQuizFeedback('wrong');
      }
    },
    [quizTarget, bumpPractice]
  );

  // =========================================================================
  // BÖLÜM 3: MUALLİM & EZBER ("HOCA OKUR, SEN TEKRAR ET")
  // =========================================================================
  const [muallimSpeed, setMuallimSpeed] = useState<PlaybackSpeed>(1);
  const [muallimUltraSlowWbw, setMuallimUltraSlowWbw] = useState<boolean>(false);
  const [muallimRepeat, setMuallimRepeat] = useState<MuallimRepeat>(1);
  const [muallimPause, setMuallimPause] = useState<MuallimPauseMode>('2s');
  const [muallimAutoNext, setMuallimAutoNext] = useState<boolean>(true);
  const [muallimAyahIdx, setMuallimAyahIdx] = useState<number>(0);
  const [muallimRunning, setMuallimRunning] = useState<boolean>(false);
  const [muallimPaused, setMuallimPaused] = useState<boolean>(false);
  const [muallimCurrentRep, setMuallimCurrentRep] = useState<number>(1);
  const [muallimWaitingSec, setMuallimWaitingSec] = useState<number>(0);

  useEffect(() => {
    setMuallimAyahIdx(0);
  }, [selectedSurah, focusAyah]);

  const activeMuallimReciter = useMemo(
    () => LEARNING_MALE_RECITERS.find((r) => r.id === muallimReciterId) || LEARNING_MALE_RECITERS[0],
    [muallimReciterId]
  );

  // Hız değişince o an çalan sese anında uygula (durdurmadan canlı yavaşlat/hızlandır)
  useEffect(() => {
    if (audioRef.current) {
      applyNaturalRate(audioRef.current, activeTab === 'muallim' ? muallimSpeed : wordSpeed);
    }
  }, [activeTab, muallimSpeed, wordSpeed]);

  // Seçili sure ve hafızın milisaniye kelime zaman damgalarını önceden hazırla (iOS/Safari anında oynatma için)
  useEffect(() => {
    void loadChapterTimings(activeMuallimReciter, selectedSurah);
  }, [activeMuallimReciter, selectedSurah, loadChapterTimings]);

  const toggleMuallimPause = useCallback(() => {
    if (!muallimRunning) return;
    if (muallimPausedRef.current) {
      muallimPausedRef.current = false;
      setMuallimPaused(false);
      if (audioRef.current && audioRef.current.paused) {
        void audioRef.current.play().catch(() => {});
      }
      if (muallimResumeResolveRef.current) {
        const fn = muallimResumeResolveRef.current;
        muallimResumeResolveRef.current = null;
        fn();
      }
    } else {
      muallimPausedRef.current = true;
      setMuallimPaused(true);
      if (audioRef.current && !audioRef.current.paused) {
        try {
          audioRef.current.pause();
        } catch {
          // ignore
        }
      }
    }
  }, [muallimRunning]);

  const waitWhilePaused = useCallback(async (myToken: number) => {
    if (!muallimPausedRef.current || seqTokenRef.current !== myToken) return;
    await new Promise<void>((resolve) => {
      muallimResumeResolveRef.current = resolve;
    });
  }, []);

  const waitWithCountdown = useCallback(async (seconds: number, myToken: number) => {
    const rounded = Math.max(1, Math.round(seconds));
    setMuallimWaitingSec(rounded);
    let left = rounded;
    await new Promise<void>((resolve) => {
      countdownIntervalRef.current = window.setInterval(() => {
        if (seqTokenRef.current !== myToken) {
          if (countdownIntervalRef.current !== null) window.clearInterval(countdownIntervalRef.current);
          resolve();
          return;
        }
        if (muallimPausedRef.current) return; // Duraklatıldıysa geri sayımı dondur
        left -= 1;
        setMuallimWaitingSec(Math.max(0, left));
        if (left <= 0) {
          if (countdownIntervalRef.current !== null) {
            window.clearInterval(countdownIntervalRef.current);
            countdownIntervalRef.current = null;
          }
          resolve();
        }
      }, 1000);
    });
  }, []);

  const startMuallimSession = useCallback(
    async (startIdx: number) => {
      if (verses.length === 0) return;
      stopAllAudio();
      const myToken = seqTokenRef.current;
      muallimPausedRef.current = false;
      setMuallimPaused(false);
      setMuallimRunning(true);

      const endIdx = muallimAutoNext ? verses.length : Math.min(verses.length, startIdx + 1);
      for (let idx = startIdx; idx < endIdx; idx++) {
        if (seqTokenRef.current !== myToken) return;
        await waitWhilePaused(myToken);
        if (seqTokenRef.current !== myToken) return;
        setMuallimAyahIdx(idx);
        const verse = verses[idx];
        const maxReps = muallimRepeat === 0 ? 999 : muallimRepeat;

        for (let rep = 1; rep <= maxReps; rep++) {
          if (seqTokenRef.current !== myToken) return;
          await waitWhilePaused(myToken);
          if (seqTokenRef.current !== myToken) return;
          setMuallimCurrentRep(rep);
          setMuallimWaitingSec(0);
          let spokenDur = 4;
          try {
            if (muallimUltraSlowWbw) {
              // Ultra Yavaş Kelime Kelime Muallim: 320 kbps net stüdyo kelime sesini bozmadan (0.9x–1x) aralarında 1.35 sn bekleyerek okur
              const wbwStart = Date.now();
              const crispWordRate = muallimSpeed >= 0.9 ? muallimSpeed : 0.9;
              for (const w of verse.words) {
                if (seqTokenRef.current !== myToken) return;
                await waitWhilePaused(myToken);
                if (seqTokenRef.current !== myToken) return;
                const wKey = `${verse.verseKey}_${w.position}`;
                setPlayingWordKey(wKey);
                setSelectedWordInfo({ word: w, verseKey: verse.verseKey, tajweedId: detectWordTajweed(w.textUthmani) });
                const u = wbwAudioFullUrl(w.audioUrl);
                if (u) {
                  await playSingleUrl(u, crispWordRate, wKey);
                }
                if (seqTokenRef.current !== myToken) return;
                await new Promise<void>((resolve) => {
                  pauseTimerRef.current = window.setTimeout(() => {
                    pauseTimerRef.current = null;
                    resolve();
                  }, 1350);
                });
                await waitWhilePaused(myToken);
              }
              setPlayingWordKey(null);
              spokenDur = Math.max(3, (Date.now() - wbwStart) / 1000);
            } else {
              spokenDur = await playSyncedAyah(
                verse,
                activeMuallimReciter,
                muallimSpeed,
                `muallim_${verse.verseKey}`,
                myToken
              );
            }
          } catch {
            if (seqTokenRef.current !== myToken) return;
            break;
          }
          if (seqTokenRef.current !== myToken) return;
          bumpPractice(1);

          if (muallimPause !== 'off') {
            const waitSec =
              muallimPause === '2s'
                ? 2
                : muallimPause === '3s'
                ? 3
                : muallimPause === '5s'
                ? 5
                : Math.min(12, Math.max(3, Math.ceil(spokenDur)));
            await waitWithCountdown(waitSec, myToken);
          }
        }
      }

      if (seqTokenRef.current === myToken) {
        muallimPausedRef.current = false;
        setMuallimPaused(false);
        setMuallimRunning(false);
        setMuallimWaitingSec(0);
      }
    },
    [
      verses,
      stopAllAudio,
      muallimAutoNext,
      muallimUltraSlowWbw,
      waitWhilePaused,
      muallimRepeat,
      activeMuallimReciter,
      playSingleUrl,
      playSyncedAyah,
      muallimSpeed,
      muallimPause,
      waitWithCountdown,
      bumpPractice,
    ]
  );

  const selectedSurahMeta = useMemo(
    () => QURAN_SURAHS_114.find((s) => s.number === selectedSurah) || QURAN_SURAHS_114[0],
    [selectedSurah]
  );

  const dailyGoalPct = Math.min(100, Math.round((progress.practicedToday / 15) * 100));
  const elifBaPct = Math.round((progress.learnedLetters.length / ELIFBA_LETTERS.length) * 100);
  const namazSurahPct = Math.round((progress.completedSurahs.length / NAMAZ_SURAHS_QUICK.length) * 100);

  return (
    <div className="max-w-5xl mx-auto space-y-4 pb-12 animate-fadeIn">
      {/* ÜST KARŞILAMA & 4 ANA BÖLÜM SEKME ÇUBUĞU */}
      <div className="t-card rounded-3xl p-4 sm:p-5 border shadow-sm space-y-3.5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-11 h-11 rounded-2xl t-accent-btn flex items-center justify-center shrink-0 shadow">
              <GraduationCap className="w-6 h-6" />
            </div>
            <div className="min-w-0">
              <h2 className="text-lg sm:text-xl font-black tracking-tight truncate">
                {tx("Kur'an-ı Kerim Öğreniyorum", 'Learn to Read the Holy Quran')}
              </h2>
              <p className="text-xs opacity-80">
                {tx(
                  'Kelime kelime dokun-dinle • Elif-Ba & Harekeler • %100 erkek hoca & muallim okuyuşu',
                  'Tap-to-hear word-by-word • Elif-Ba & vowels • 100% male teacher reciters'
                )}
              </p>
            </div>
          </div>

          {/* Aile / Çocuk Büyük Yazı Modu + Günlük Seri Rozeti */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setLargeMode((v) => !v)}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold border transition-all cursor-pointer ${
                largeMode ? 't-accent-btn border-transparent shadow-sm' : 't-subtle border-current/15'
              }`}
              title={tx('Çocuklar ve büyükler için ekstra büyük Arapça yazı', 'Extra-large Arabic font for families')}
            >
              <Type className="w-3.5 h-3.5" />
              <span>{tx('Büyük Yazı', 'Large Text')}</span>
            </button>
            <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-extrabold bg-emerald-700/15 text-emerald-900 dark:bg-emerald-400/20 dark:text-emerald-200 border border-emerald-700/25 dark:border-emerald-400/30">
              <Award className="w-3.5 h-3.5" />
              <span>{progress.practicedToday}/15</span>
            </div>
          </div>
        </div>

        {/* 4 BÖLÜM SEKME ÇUBUĞU */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
          {(
            [
              { id: 'kelime' as LearningTab, label: tx('Kelime Kelime', 'Word by Word'), sub: tx('Dokun & Dinle', 'Tap & Listen'), icon: Volume2 },
              { id: 'elifba' as LearningTab, label: tx('Elif-Ba & Hareke', 'Elif-Ba & Vowels'), sub: tx('28 Harf + Test', '28 Letters + Quiz'), icon: BookOpenCheck },
              { id: 'muallim' as LearningTab, label: tx('Muallim & Ezber', 'Teacher Repeat'), sub: tx('Hoca Okur, Tekrar Et', 'Listen & Repeat'), icon: Headphones },
              { id: 'ilerleme' as LearningTab, label: tx('Tecvid & İlerleme', 'Tajweed & Stats'), sub: tx('Renkli Kurallar', 'Color Rules'), icon: Sparkles },
            ]
          ).map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => {
                  stopAllAudio();
                  setActiveTab(tab.id);
                }}
                className={`rounded-2xl px-3 py-2.5 border text-left transition-all cursor-pointer flex items-center gap-2.5 ${
                  active ? 't-accent-btn border-transparent shadow-md' : 't-subtle border-current/10 hover:border-current/30'
                }`}
              >
                <Icon className="w-4 h-4 shrink-0" />
                <div className="min-w-0">
                  <div className="text-xs font-extrabold leading-tight truncate">{tab.label}</div>
                  <div className={`text-[10px] truncate ${active ? 'opacity-90' : 'opacity-65'}`}>{tab.sub}</div>
                </div>
              </button>
            );
          })}
        </div>

        {audioError && (
          <div className="rounded-xl px-3 py-2 text-xs font-semibold bg-amber-500/15 text-amber-900 dark:text-amber-200 border border-amber-500/30">
            {audioError}
          </div>
        )}
      </div>

      {/* =================================================================== */}
      {/* SEKME 1: KELİME KELİME DOKUNMATİK KUR'AN                            */}
      {/* =================================================================== */}
      {activeTab === 'kelime' && (
        <div className="space-y-4">
          {/* Namaz Sureleri Hızlı Seçim + Tüm 114 Sure */}
          <div className="t-card rounded-3xl p-4 border space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="text-xs font-extrabold uppercase tracking-wider opacity-75">
                {tx('Hızlı Başla — Namaz Sureleri', 'Quick Start — Prayer Surahs')}
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <select
                  value={muallimReciterId}
                  onChange={(e) => {
                    stopAllAudio();
                    setMuallimReciterId(e.target.value);
                  }}
                  aria-label={tx('Hafız seçin', 'Select Reciter')}
                  className="t-subtle rounded-xl px-2.5 py-1.5 text-xs font-bold border border-current/15 max-w-[210px]"
                >
                  {LEARNING_MALE_RECITERS.map((r) => (
                    <option key={r.id} value={r.id}>
                      {r.slowTier ? '⭐ ' : ''}
                      {isTr ? r.shortNameTr : r.shortNameEn}
                    </option>
                  ))}
                </select>
                <select
                  value={selectedSurah}
                  onChange={(e) => {
                    stopAllAudio();
                    setFocusAyah(null);
                    setSelectedSurah(Number(e.target.value));
                  }}
                  aria-label={tx('Sure seçin', 'Select Surah')}
                  className="t-subtle rounded-xl px-3 py-1.5 text-xs font-bold border border-current/15 max-w-[230px]"
                >
                  {QURAN_SURAHS_114.map((s) => (
                    <option key={s.number} value={s.number}>
                      {s.number}. {getLocalizedSurahName(s, lang)} ({s.ayahCount})
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="flex gap-1.5 overflow-x-auto pb-1">
              {NAMAZ_SURAHS_QUICK.map((q) => {
                const isSelected = selectedSurah === q.surahNumber && (focusAyah || null) === (q.focusAyah || null);
                const done = progress.completedSurahs.includes(q.surahNumber);
                return (
                  <button
                    key={`${q.surahNumber}_${q.focusAyah || 'all'}`}
                    type="button"
                    onClick={() => {
                      stopAllAudio();
                      setSelectedSurah(q.surahNumber);
                      setFocusAyah(q.focusAyah || null);
                    }}
                    className={`shrink-0 rounded-xl px-3 py-1.5 text-xs font-bold border transition-all cursor-pointer flex items-center gap-1.5 ${
                      isSelected ? 't-accent-btn border-transparent shadow-sm' : 't-subtle border-current/10 hover:border-current/30'
                    }`}
                  >
                    {done && <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0" />}
                    <span>{isTr ? q.nameTr : q.nameEn}</span>
                  </button>
                );
              })}
            </div>

            {/* Hız, Bekleme ve Katman Kontrolleri */}
            <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-current/10 text-xs">
              <div className="flex flex-wrap items-center gap-1">
                <span className="font-bold opacity-70">{tx('Hız:', 'Speed:')}</span>
                {LEARNING_SPEED_OPTIONS.map((spd) => (
                  <button
                    key={spd}
                    type="button"
                    onClick={() => setWordSpeed(spd)}
                    className={`px-2 py-1 rounded-lg font-extrabold cursor-pointer ${
                      wordSpeed === spd ? 't-accent-btn' : 't-subtle opacity-80'
                    }`}
                  >
                    {spd.toFixed(spd === 1 ? 0 : 1)}x
                  </button>
                ))}
              </div>

              <div className="flex flex-wrap items-center gap-1">
                <span className="font-bold opacity-70">{tx('Kelime arası:', 'Pause:')}</span>
                {(
                  [
                    { v: 0 as WordPauseMs, l: '0 sn' },
                    { v: 800 as WordPauseMs, l: '0.8 sn' },
                    { v: 1500 as WordPauseMs, l: '1.5 sn' },
                    { v: 2500 as WordPauseMs, l: '2.5 sn' },
                    { v: 4000 as WordPauseMs, l: '4 sn' },
                  ]
                ).map((p) => (
                  <button
                    key={p.v}
                    type="button"
                    onClick={() => setWordPauseMs(p.v)}
                    className={`px-2 py-1 rounded-lg font-extrabold cursor-pointer ${
                      wordPauseMs === p.v ? 't-accent-btn' : 't-subtle opacity-80'
                    }`}
                  >
                    {p.l}
                  </button>
                ))}
              </div>

              <div className="flex flex-wrap items-center gap-1.5 ml-auto">
                {[
                  { active: showTranslit, set: setShowTranslit, label: tx('Okunuş', 'Translit') },
                  { active: showWordMeaning, set: setShowWordMeaning, label: tx('Kelime Anlamı', 'Word Meaning') },
                  { active: showVerseMeal, set: setShowVerseMeal, label: tx('Ayet Meali', 'Translation') },
                  { active: showTajweed, set: setShowTajweed, label: tx('Renkli Tecvid', 'Tajweed') },
                ].map((opt) => (
                  <button
                    key={opt.label}
                    type="button"
                    onClick={() => opt.set((v) => !v)}
                    className={`px-2.5 py-1 rounded-full text-[11px] font-bold border cursor-pointer transition-colors ${
                      opt.active
                        ? 'bg-emerald-700/15 text-emerald-900 dark:bg-emerald-400/20 dark:text-emerald-200 border-emerald-700/30 dark:border-emerald-400/35'
                        : 't-subtle border-current/15 opacity-60'
                    }`}
                  >
                    {opt.active ? '✓ ' : ''}
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Seçili Kelime Canlı Bilgi Şeridi */}
          {selectedWordInfo && (
            <div className="t-accent-soft rounded-2xl p-3.5 border border-current/15 flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-3 min-w-0">
                <span className="font-arabic text-3xl sm:text-4xl font-bold leading-none" dir="rtl">
                  {selectedWordInfo.word.textUthmani}
                </span>
                <div className="min-w-0">
                  <div className="text-sm font-black">{selectedWordInfo.word.transliteration || '—'}</div>
                  <div className="text-xs font-semibold opacity-85">
                    {selectedWordInfo.word.translation || tx('Kelime anlamı', 'Word meaning')} • {selectedWordInfo.verseKey}
                  </div>
                </div>
              </div>
              {selectedWordInfo.tajweedId && (() => {
                const rule = TAJWEED_GUIDE.find((t) => t.id === selectedWordInfo.tajweedId);
                if (!rule) return null;
                return (
                  <div className="text-xs rounded-xl px-3 py-1.5 t-card border flex items-center gap-2 max-w-md">
                    <span className="w-2.5 h-2.5 rounded-full shrink-0" style={{ backgroundColor: rule.dotColor }} />
                    <span>
                      <strong>{isTr ? rule.titleTr : rule.titleEn}:</strong> {isTr ? rule.descTr : rule.descEn}
                    </span>
                  </div>
                );
              })()}
            </div>
          )}

          {/* Sure Başlığı & Tamamladım Düğmesi */}
          <div className="flex flex-wrap items-center justify-between gap-2 px-1">
            <div>
              <h3 className="text-base sm:text-lg font-black">
                {selectedSurahMeta.number}. {getLocalizedSurahName(selectedSurahMeta, lang)}{' '}
                <span className="font-arabic font-normal opacity-80 ml-1">{selectedSurahMeta.arabicName}</span>
                {focusAyah ? ` • ${tx('Ayet', 'Ayah')} ${focusAyah}` : ''}
              </h3>
              <p className="text-xs opacity-75">
                {tx(
                  'Herhangi bir Arapça kelimeye dokun — hoca o kelimeyi yavaşça okusun.',
                  'Tap any Arabic word — the male reciter pronounces that exact word slowly.'
                )}
              </p>
            </div>
            <button
              type="button"
              onClick={() => toggleSurahCompleted(selectedSurah)}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-extrabold border cursor-pointer transition-colors ${
                progress.completedSurahs.includes(selectedSurah)
                  ? 'bg-emerald-700 text-white border-emerald-700'
                  : 't-card border-current/15'
              }`}
            >
              <CheckCircle2 className="w-4 h-4" />
              <span>
                {progress.completedSurahs.includes(selectedSurah)
                  ? tx('Bu Sureyi Öğrendim ✓', 'Completed ✓')
                  : tx('Öğrendim Olarak İşaretle', 'Mark Completed')}
              </span>
            </button>
          </div>

          {versesSourceNote && (
            <div className="t-subtle rounded-2xl px-4 py-2.5 text-xs font-semibold">{versesSourceNote}</div>
          )}

          {loadingVerses ? (
            <div className="t-card rounded-3xl p-8 border text-center text-sm font-bold opacity-75">
              {tx('Kelime kelime sesler ve mealler hazırlanıyor...', 'Loading word-by-word audio & translations...')}
            </div>
          ) : (
            <div className="space-y-3.5">
              {verses.map((verse) => {
                const isAuto = autoVerseKey === verse.verseKey;
                const fullTag = `full_${selectedSurah}_${verse.verseNumber}`;
                const isFullPlaying = activeAudioTag === fullTag;

                return (
                  <div key={verse.verseKey} className="t-card rounded-3xl p-4 sm:p-5 border shadow-sm space-y-3.5">
                    {/* Ayet Üst Kontrolleri */}
                    <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-current/10">
                      <span className="inline-flex items-center justify-center px-2.5 py-1 rounded-full text-xs font-black t-accent-soft">
                        {tx('Ayet', 'Ayah')} {verse.verseNumber}
                      </span>
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => void handleAutoFollowVerse(verse)}
                          className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-extrabold cursor-pointer transition-all ${
                            isAuto ? 'bg-rose-600 text-white' : 't-accent-btn'
                          }`}
                        >
                          {isAuto ? <Square className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                          <span>{isAuto ? tx('Durdur', 'Stop') : tx('Kelime Kelime Oku', 'Word-by-Word')}</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => void handlePlayFullAyahTeacher(verse)}
                          className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold border cursor-pointer transition-all ${
                            isFullPlaying ? 't-accent-btn border-transparent' : 't-subtle border-current/15'
                          }`}
                        >
                          {isFullPlaying ? <Pause className="w-3.5 h-3.5" /> : <Headphones className="w-3.5 h-3.5" />}
                          <span>{tx('Hoca (Tam Ayet)', 'Teacher Full')}</span>
                        </button>
                      </div>
                    </div>

                    {/* Dokunmatik Kelime Kartları (Sağdan Sola) */}
                    <div dir="rtl" className="flex flex-wrap gap-2 sm:gap-2.5 justify-start">
                      {verse.words.map((word) => {
                        const wKey = `${verse.verseKey}_${word.position}`;
                        const isPlaying = playingWordKey === wKey;
                        const tajweedId = showTajweed ? detectWordTajweed(word.textUthmani) : null;
                        const tajweedMeta = tajweedId ? TAJWEED_GUIDE.find((t) => t.id === tajweedId) : null;

                        return (
                          <button
                            key={wKey}
                            type="button"
                            onClick={() => void handleWordTap(verse.verseKey, word)}
                            className={`group relative rounded-2xl px-3 py-2.5 border text-center transition-all duration-150 cursor-pointer flex flex-col items-center justify-center gap-1 min-w-[76px] ${
                              isPlaying
                                ? 't-accent-btn border-amber-400 ring-2 ring-amber-400/80 scale-[1.06] shadow-lg'
                                : 't-subtle border-current/12 hover:border-current/35 hover:shadow-sm'
                            }`}
                          >
                            <span
                              className={`font-arabic font-bold leading-snug ${
                                largeMode ? 'text-3xl sm:text-4xl' : 'text-2xl sm:text-[28px]'
                              } ${!isPlaying && tajweedMeta ? tajweedMeta.colorClass : ''}`}
                            >
                              {word.textUthmani}
                            </span>

                            {showTranslit && word.transliteration && (
                              <span
                                dir="ltr"
                                className={`${largeMode ? 'text-xs' : 'text-[11px]'} font-extrabold leading-tight ${
                                  isPlaying ? 'opacity-100 underline decoration-amber-300 decoration-2 underline-offset-2' : 'opacity-85'
                                }`}
                              >
                                {word.transliteration}
                              </span>
                            )}

                            {showWordMeaning && word.translation && (
                              <span
                                dir="ltr"
                                className={`${largeMode ? 'text-[11px]' : 'text-[10px]'} font-medium leading-tight max-w-[115px] ${
                                  isPlaying ? 'opacity-95' : 'opacity-70'
                                }`}
                              >
                                {word.translation}
                              </span>
                            )}

                            {isPlaying && (
                              <span className="w-full h-1 rounded-full bg-amber-300 mt-0.5 animate-pulse" />
                            )}

                            {tajweedMeta && !isPlaying && (
                              <span
                                className="w-1.5 h-1.5 rounded-full mt-0.5"
                                style={{ backgroundColor: tajweedMeta.dotColor }}
                                title={isTr ? tajweedMeta.titleTr : tajweedMeta.titleEn}
                              />
                            )}
                          </button>
                        );
                      })}
                    </div>

                    {/* Ayet Meali (Kullanıcının Dilinde) */}
                    {showVerseMeal && verse.fullTranslation && (
                      <div className="pt-2.5 border-t border-current/10 text-xs sm:text-sm leading-relaxed opacity-90">
                        <span className="font-extrabold mr-1.5 opacity-70">{tx('Anlamı:', 'Meaning:')}</span>
                        {verse.fullTranslation}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}

      {/* =================================================================== */}
      {/* SEKME 2: ELİF-BA, HAREKE ATÖLYESİ & MİNİ SESLİ TEST                 */}
      {/* =================================================================== */}
      {activeTab === 'elifba' && (
        <div className="space-y-4">
          {/* Seçili Harf Detay & Hareke Atölyesi */}
          <div className="t-card rounded-3xl p-4 sm:p-6 border shadow-sm space-y-4">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div className="flex items-center gap-4">
                <button
                  type="button"
                  onClick={() => void playElifBaClip(selectedLetter.id, 'name')}
                  className="w-20 h-20 sm:w-24 sm:h-24 rounded-3xl t-accent-btn flex flex-col items-center justify-center shadow-md cursor-pointer shrink-0"
                  title={tx('Harfin sesini dinle', 'Listen to letter')}
                >
                  <span className="font-arabic text-5xl sm:text-6xl leading-none">{selectedLetter.arabic}</span>
                  <Volume2 className="w-3.5 h-3.5 mt-1 opacity-90" />
                </button>

                <div className="space-y-1.5">
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="text-xl font-black">
                      {selectedLetter.order}. {isTr ? selectedLetter.nameTr : selectedLetter.nameEn}
                    </h3>
                    <span
                      className={`px-2.5 py-0.5 rounded-full text-[10px] font-extrabold ${
                        selectedLetter.category === 'kalin'
                          ? 'bg-amber-600/15 text-amber-900 dark:bg-amber-400/20 dark:text-amber-200'
                          : selectedLetter.category === 'peltek'
                          ? 'bg-sky-700/15 text-sky-900 dark:bg-sky-400/20 dark:text-sky-200'
                          : 'bg-emerald-700/15 text-emerald-900 dark:bg-emerald-400/20 dark:text-emerald-200'
                      }`}
                    >
                      {selectedLetter.category === 'kalin'
                        ? tx('Kalın Harf', 'Heavy Letter')
                        : selectedLetter.category === 'peltek'
                        ? tx('Peltek Harf', 'Interdental')
                        : tx('İnce Harf', 'Light Letter')}
                    </span>
                  </div>
                  <p className="text-xs sm:text-sm opacity-85 max-w-xl">
                    {isTr ? selectedLetter.makhrajTr : selectedLetter.makhrajEn}
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => toggleLetterLearned(selectedLetter.id)}
                className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-extrabold border cursor-pointer ${
                  progress.learnedLetters.includes(selectedLetter.id)
                    ? 'bg-emerald-700 text-white border-emerald-700'
                    : 't-subtle border-current/15'
                }`}
              >
                <CheckCircle2 className="w-4 h-4" />
                <span>
                  {progress.learnedLetters.includes(selectedLetter.id)
                    ? tx('Öğrendim ✓', 'Learned ✓')
                    : tx('Öğrendim İşaretle', 'Mark Learned')}
                </span>
              </button>
            </div>

            {/* Başta - Ortada - Sonda Yazılış + Hareke Atölyesi (Üstün / Esre / Ötre) */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {/* Yazılış Şekilleri */}
              <div className="t-subtle rounded-2xl p-3.5 space-y-2">
                <div className="text-[11px] font-extrabold uppercase tracking-wider opacity-75">
                  {tx('Kelime İçinde Yazılışı', 'Letter Forms')}
                </div>
                <div className="grid grid-cols-4 gap-2 text-center" dir="rtl">
                  {[
                    { label: tx('Tek', 'Alone'), val: selectedLetter.forms.isolated },
                    { label: tx('Başta', 'Start'), val: selectedLetter.forms.initial },
                    { label: tx('Ortada', 'Middle'), val: selectedLetter.forms.medial },
                    { label: tx('Sonda', 'End'), val: selectedLetter.forms.final },
                  ].map((f) => (
                    <div key={f.label} className="t-card rounded-xl py-2 border border-current/10">
                      <div className="font-arabic text-2xl sm:text-3xl font-bold">{f.val}</div>
                      <div className="text-[10px] font-bold opacity-70 mt-0.5">{f.label}</div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Hareke Atölyesi — Dokun & Dinle */}
              <div className="t-subtle rounded-2xl p-3.5 space-y-2">
                <div className="text-[11px] font-extrabold uppercase tracking-wider opacity-75">
                  {tx('Hareke Atölyesi (Dokun & Dinle)', 'Vowel Studio (Tap & Listen)')}
                </div>
                <div className="grid grid-cols-3 gap-2">
                  {(
                    [
                      { kind: 'fatha' as const, label: tx('Üstün', 'Fatha'), ar: selectedLetter.fathaAr, read: selectedLetter.fathaRead },
                      { kind: 'kasra' as const, label: tx('Esre', 'Kasra'), ar: selectedLetter.kasraAr, read: selectedLetter.kasraRead },
                      { kind: 'damma' as const, label: tx('Ötre', 'Damma'), ar: selectedLetter.dammaAr, read: selectedLetter.dammaRead },
                    ]
                  ).map((h) => {
                    const tag = `elifba_${selectedLetter.id}_${h.kind}`;
                    const playing = activeAudioTag === tag;
                    return (
                      <button
                        key={h.kind}
                        type="button"
                        onClick={() => void playElifBaClip(selectedLetter.id, h.kind)}
                        className={`rounded-xl py-2 px-2 border text-center transition-all cursor-pointer ${
                          playing ? 't-accent-btn border-transparent scale-[1.03]' : 't-card border-current/10 hover:border-current/35'
                        }`}
                      >
                        <div className="font-arabic text-3xl font-bold leading-snug">{h.ar}</div>
                        <div className="text-xs font-black">{h.read}</div>
                        <div className="text-[10px] opacity-75">{h.label}</div>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Kur'an'dan Gerçek Erkek Hafız Kelime Örneği */}
            <div className="t-accent-soft rounded-2xl p-3.5 flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <span className="font-arabic text-3xl font-bold" dir="rtl">
                  {selectedLetter.sampleWordAr}
                </span>
                <div>
                  <div className="text-xs font-black">
                    {tx("Kur'an'dan Canlı Örnek:", 'Live Quran Example:')} {selectedLetter.sampleWordRead}
                  </div>
                  <div className="text-[11px] opacity-80">{selectedLetter.sampleWordTr}</div>
                </div>
              </div>
              <button
                type="button"
                onClick={() => {
                  const u = wbwAudioFullUrl(selectedLetter.sampleWbwAudio);
                  if (u) void playSingleUrl(u, 0.85, `sample_${selectedLetter.id}`);
                }}
                className="t-accent-btn inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-extrabold cursor-pointer"
              >
                <Volume2 className="w-4 h-4" />
                <span>{tx('Hafızdan Dinle', 'Hear Qari')}</span>
              </button>
            </div>
          </div>

          {/* 28 HARF DOKUNMATİK TABLOSU (RTL Sağdan Sola) */}
          <div className="t-card rounded-3xl p-4 sm:p-5 border space-y-3">
            <div className="flex items-center justify-between gap-2">
              <h4 className="text-sm font-black">
                {tx('28 Arapça Harf (Dokun & Dinle)', '28 Arabic Letters (Tap & Listen)')}
              </h4>
              <span className="text-xs font-bold opacity-70">
                {progress.learnedLetters.length} / {ELIFBA_LETTERS.length}
              </span>
            </div>
            <div dir="rtl" className="grid grid-cols-4 sm:grid-cols-7 gap-2">
              {ELIFBA_LETTERS.map((letter) => {
                const isSel = selectedLetter.id === letter.id;
                const learned = progress.learnedLetters.includes(letter.id);
                return (
                  <button
                    key={letter.id}
                    type="button"
                    onClick={() => {
                      setSelectedLetter(letter);
                      void playElifBaClip(letter.id, 'name');
                    }}
                    className={`relative rounded-2xl py-2.5 px-1.5 border text-center transition-all cursor-pointer ${
                      isSel
                        ? 't-accent-btn border-transparent shadow-md scale-[1.03]'
                        : 't-subtle border-current/10 hover:border-current/35'
                    }`}
                  >
                    {learned && (
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 absolute top-1.5 left-1.5" />
                    )}
                    <div className={`font-arabic font-bold leading-snug ${largeMode ? 'text-4xl' : 'text-3xl'}`}>
                      {letter.arabic}
                    </div>
                    <div dir="ltr" className="text-[11px] font-extrabold truncate mt-0.5">
                      {isTr ? letter.nameTr.split(' ')[0] : letter.nameEn}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* MİNİ SESLİ ALIŞTIRMA (QUIZ) */}
          <div className="t-card rounded-3xl p-4 sm:p-5 border space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <HelpCircle className="w-5 h-5 opacity-80" />
                <div>
                  <h4 className="text-sm font-black">{tx('Mini Sesli Harf Alıştırması', 'Quick Audio Letter Quiz')}</h4>
                  <p className="text-xs opacity-75">
                    {tx('Hoca bir harf okur, doğru harfi bularak kulağını geliştir.', 'Listen to the teacher and pick the matching letter.')}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={startQuizRound}
                className="t-accent-btn inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-extrabold cursor-pointer"
              >
                <RefreshCw className="w-3.5 h-3.5" />
                <span>{quizActive ? tx('Yeni Soru', 'Next Question') : tx('Alıştırmayı Başlat', 'Start Quiz')}</span>
              </button>
            </div>

            {quizActive && quizTarget && (
              <div className="t-subtle rounded-2xl p-4 space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <button
                    type="button"
                    onClick={() => void playElifBaClip(quizTarget.id, 'name')}
                    className="t-accent-btn inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-extrabold cursor-pointer"
                  >
                    <Volume2 className="w-4 h-4" />
                    <span>{tx('Sesi Tekrar Dinle', 'Replay Sound')}</span>
                  </button>
                  <span className="text-xs font-extrabold opacity-80">
                    {tx('Doğru Sayısı:', 'Correct:')} {progress.quizCorrect}
                  </span>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {quizChoices.map((ch) => (
                    <button
                      key={ch.id}
                      type="button"
                      onClick={() => handleQuizAnswer(ch)}
                      className="t-card rounded-2xl py-3 px-2 border border-current/15 hover:border-current/45 text-center cursor-pointer transition-all"
                    >
                      <div className="font-arabic text-4xl font-bold">{ch.arabic}</div>
                      <div className="text-xs font-bold mt-1">{isTr ? ch.nameTr : ch.nameEn}</div>
                    </button>
                  ))}
                </div>

                {quizFeedback === 'correct' && (
                  <div className="rounded-xl px-3 py-2 text-xs font-extrabold bg-emerald-700/15 text-emerald-900 dark:bg-emerald-400/20 dark:text-emerald-200 flex items-center justify-between">
                    <span>
                      {tx(`Mâşâallah! Doğru cevap: ${quizTarget.nameTr}`, `Great job! Correct: ${quizTarget.nameEn}`)}
                    </span>
                    <button type="button" onClick={startQuizRound} className="underline font-black cursor-pointer">
                      {tx('Sonraki →', 'Next →')}
                    </button>
                  </div>
                )}
                {quizFeedback === 'wrong' && (
                  <div className="rounded-xl px-3 py-2 text-xs font-extrabold bg-rose-600/15 text-rose-900 dark:bg-rose-400/20 dark:text-rose-200">
                    {tx('Yaklaştın! Sesi tekrar dinleyip bir kez daha dene.', 'Almost! Replay the sound and try again.')}
                  </div>
                )}
              </div>
            )}
          </div>

          {/* HAREKELER, CEZİM, ŞEDDE, TENVİN VE MED DERSLERİ */}
          <div className="space-y-3">
            <h4 className="text-sm font-black px-1">
              {tx('Okuma Kuralları (Cezim • Şedde • Tenvin • Med)', 'Reading Rules (Sukoon • Shaddah • Tanween • Madd)')}
            </h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {HAREKE_AND_READING_LESSONS.map((lesson) => (
                <div key={lesson.id} className="t-card rounded-3xl p-4 border space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <h5 className="text-sm font-black">{isTr ? lesson.titleTr : lesson.titleEn}</h5>
                    <span className="font-arabic text-2xl font-bold px-2.5 py-0.5 rounded-xl t-accent-soft">
                      {lesson.symbol}
                    </span>
                  </div>
                  <p className="text-xs opacity-80 leading-relaxed">{isTr ? lesson.summaryTr : lesson.summaryEn}</p>
                  <div className="grid grid-cols-3 gap-2">
                    {lesson.examples.map((ex) => {
                      const tag = `rule_${lesson.id}_${ex.read}`;
                      const playing = activeAudioTag === tag;
                      return (
                        <button
                          key={ex.ar}
                          type="button"
                          onClick={() => {
                            const u = wbwAudioFullUrl(ex.wbwAudio);
                            if (u) void playSingleUrl(u, 0.85, tag);
                          }}
                          className={`rounded-2xl p-2 border text-center cursor-pointer transition-all ${
                            playing ? 't-accent-btn border-transparent' : 't-subtle border-current/12 hover:border-current/35'
                          }`}
                        >
                          <div className="font-arabic text-2xl font-bold leading-snug" dir="rtl">
                            {ex.ar}
                          </div>
                          <div className="text-[11px] font-extrabold mt-0.5">{ex.read}</div>
                          <div className="text-[10px] opacity-70 truncate">{isTr ? ex.tr : ex.en}</div>
                        </button>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* =================================================================== */}
      {/* SEKME 3: MUALLİM & EZBER ("HOCA OKUR, SEN TEKRAR ET")               */}
      {/* =================================================================== */}
      {activeTab === 'muallim' && (
        <div className="space-y-4">
          {/* Öğretmen Hafız Seçimi + Sure + Tekrar/Bekleme Ayarları */}
          <div className="t-card rounded-3xl p-4 sm:p-5 border space-y-4">
            <div className="space-y-2.5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="text-xs font-extrabold uppercase tracking-wider opacity-75">
                  {tx(
                    `Erkek Öğretmen Hafız Seçin (${LEARNING_MALE_RECITERS.length} Hafız)`,
                    `Select Male Teacher Reciter (${LEARNING_MALE_RECITERS.length} Reciters)`
                  )}
                </div>
                <select
                  value={muallimReciterId}
                  onChange={(e) => {
                    stopAllAudio();
                    setMuallimReciterId(e.target.value);
                  }}
                  aria-label={tx('Öğretmen Hafız Seçin', 'Select Teacher Reciter')}
                  className="t-subtle rounded-xl px-3 py-1.5 text-xs font-bold border border-current/15 max-w-full sm:max-w-[300px]"
                >
                  {LEARNING_MALE_RECITERS.map((r) => (
                    <option key={r.id} value={r.id}>
                      {r.slowTier ? '⭐ ' : ''}
                      {isTr ? r.nameTr : r.nameEn}
                    </option>
                  ))}
                </select>
              </div>

              <div className="flex gap-2 overflow-x-auto pb-1.5">
                {LEARNING_MALE_RECITERS.map((r) => {
                  const selected = muallimReciterId === r.id;
                  return (
                    <button
                      key={r.id}
                      type="button"
                      onClick={() => {
                        stopAllAudio();
                        setMuallimReciterId(r.id);
                      }}
                      className={`shrink-0 w-[205px] rounded-2xl p-2.5 border text-left transition-all cursor-pointer flex items-center gap-2.5 ${
                        selected ? 't-accent-btn border-transparent shadow-sm' : 't-subtle border-current/12 hover:border-current/35'
                      }`}
                    >
                      <Headphones className="w-4 h-4 shrink-0" />
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center gap-1 min-w-0">
                          <span className="text-xs font-black truncate">{isTr ? r.shortNameTr : r.shortNameEn}</span>
                          {r.slowTier && (
                            <span
                              className={`shrink-0 text-[9px] font-black px-1.5 py-0.5 rounded-full ${
                                selected
                                  ? 'bg-white/20 text-white'
                                  : 'bg-amber-500/20 text-amber-900 dark:text-amber-200'
                              }`}
                            >
                              {tx('Çok Yavaş', 'Slow')}
                            </span>
                          )}
                        </div>
                        <div className={`text-[11px] truncate ${selected ? 'opacity-90' : 'opacity-70'}`}>
                          {isTr ? r.styleTr : r.styleEn}
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2 border-t border-current/10 text-xs">
              {/* Hız */}
              <div className="space-y-1.5">
                <div className="font-extrabold opacity-75">{tx('Okuma Hızı', 'Recitation Speed')}</div>
                <div className="grid grid-cols-6 gap-1">
                  {LEARNING_SPEED_OPTIONS.map((spd) => (
                    <button
                      key={spd}
                      type="button"
                      onClick={() => setMuallimSpeed(spd)}
                      className={`py-1.5 rounded-xl text-[11px] font-extrabold cursor-pointer ${
                        muallimSpeed === spd ? 't-accent-btn' : 't-subtle'
                      }`}
                    >
                      {spd.toFixed(spd === 1 ? 0 : 1)}x
                    </button>
                  ))}
                </div>
              </div>

              {/* Ayet Tekrarı */}
              <div className="space-y-1.5">
                <div className="font-extrabold opacity-75 flex items-center gap-1">
                  <Repeat className="w-3.5 h-3.5" />
                  <span>{tx('Her Ayet Tekrarı', 'Ayah Repeat')}</span>
                </div>
                <div className="flex gap-1">
                  {([1, 3, 5, 0] as MuallimRepeat[]).map((rep) => (
                    <button
                      key={rep}
                      type="button"
                      onClick={() => setMuallimRepeat(rep)}
                      className={`flex-1 py-1.5 rounded-xl font-extrabold cursor-pointer ${
                        muallimRepeat === rep ? 't-accent-btn' : 't-subtle'
                      }`}
                    >
                      {rep === 0 ? '∞' : `${rep}x`}
                    </button>
                  ))}
                </div>
              </div>

              {/* Hoca Duraklama ("Sen Tekrar Et") */}
              <div className="space-y-1.5">
                <div className="font-extrabold opacity-75">{tx('Sen Tekrar Et Beklemesi', 'Repeat-After-Me Pause')}</div>
                <div className="grid grid-cols-5 gap-1">
                  {(
                    [
                      { id: 'off' as MuallimPauseMode, label: tx('Yok', 'Off') },
                      { id: '2s' as MuallimPauseMode, label: '2 sn' },
                      { id: '3s' as MuallimPauseMode, label: '3 sn' },
                      { id: '5s' as MuallimPauseMode, label: '5 sn' },
                      { id: 'auto' as MuallimPauseMode, label: tx('Oto', 'Auto') },
                    ]
                  ).map((p) => (
                    <button
                      key={p.id}
                      type="button"
                      onClick={() => setMuallimPause(p.id)}
                      className={`py-1.5 rounded-xl text-[11px] font-extrabold cursor-pointer ${
                        muallimPause === p.id ? 't-accent-btn' : 't-subtle'
                      }`}
                    >
                      {p.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Sure Seçici + Otomatik Akış + Başlat / Duraklat / Durdur */}
            <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-current/10">
              <div className="flex flex-wrap items-center gap-2">
                <select
                  value={selectedSurah}
                  onChange={(e) => {
                    stopAllAudio();
                    setFocusAyah(null);
                    setSelectedSurah(Number(e.target.value));
                  }}
                  className="t-subtle rounded-xl px-3 py-2 text-xs font-bold border border-current/15"
                >
                  {QURAN_SURAHS_114.map((s) => (
                    <option key={s.number} value={s.number}>
                      {s.number}. {getLocalizedSurahName(s, lang)} ({s.ayahCount})
                    </option>
                  ))}
                </select>

                <button
                  type="button"
                  onClick={() => setMuallimAutoNext((v) => !v)}
                  className={`px-3 py-2 rounded-xl text-xs font-extrabold border cursor-pointer transition-colors ${
                    muallimAutoNext
                      ? 'bg-emerald-700/15 text-emerald-900 dark:bg-emerald-400/20 dark:text-emerald-200 border-emerald-700/30 dark:border-emerald-400/35'
                      : 't-subtle border-current/15 opacity-75'
                  }`}
                >
                  {muallimAutoNext ? '✓ ' : ''}
                  {tx('Otomatik Sonraki Ayet', 'Auto-Advance Ayahs')}
                </button>

                <button
                  type="button"
                  onClick={() => {
                    stopAllAudio();
                    setMuallimUltraSlowWbw((v) => !v);
                  }}
                  className={`px-3 py-2 rounded-xl text-xs font-extrabold border cursor-pointer transition-colors ${
                    muallimUltraSlowWbw
                      ? 'bg-amber-500/20 text-amber-950 dark:bg-amber-400/20 dark:text-amber-200 border-amber-600/40 dark:border-amber-400/40'
                      : 't-subtle border-current/15 opacity-80'
                  }`}
                  title={tx('Sesi bozmadan her kelimeyi tane tane çok yavaş okur (~0.25x hissi)', 'Reads one word at a time super slowly without distorting voice')}
                >
                  {muallimUltraSlowWbw ? '✓ ' : ''}
                  {tx('Çok Yavaş (Tane Tane)', 'Ultra-Slow (Word-by-Word)')}
                </button>
              </div>

              <div className="flex items-center gap-2">
                {muallimRunning && (
                  <button
                    type="button"
                    onClick={toggleMuallimPause}
                    className={`inline-flex items-center gap-1.5 px-4 py-2.5 rounded-2xl text-xs font-black shadow cursor-pointer ${
                      muallimPaused
                        ? 'bg-emerald-700 text-white'
                        : 'bg-amber-500 text-slate-950'
                    }`}
                  >
                    {muallimPaused ? <Play className="w-4 h-4" /> : <Pause className="w-4 h-4" />}
                    <span>{muallimPaused ? tx('Devam Et', 'Resume') : tx('Duraklat (Pause)', 'Pause')}</span>
                  </button>
                )}

                <button
                  type="button"
                  onClick={() => {
                    if (muallimRunning) stopAllAudio();
                    else void startMuallimSession(muallimAyahIdx);
                  }}
                  className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-2xl text-xs font-black shadow cursor-pointer ${
                    muallimRunning ? 'bg-rose-600 text-white' : 't-accent-btn'
                  }`}
                >
                  {muallimRunning ? <Square className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                  <span>
                    {muallimRunning
                      ? tx('Durdur', 'Stop')
                      : tx('Muallim Dersini Başlat', 'Start Teacher Session')}
                  </span>
                </button>
              </div>
            </div>
          </div>

          {/* Aktif Muallim Ayet Çalışma Kartı */}
          {verses[muallimAyahIdx] && (
            <div className="t-card rounded-3xl p-5 sm:p-7 border shadow-sm space-y-4 text-center">
              <div className="flex items-center justify-between gap-2 text-xs font-extrabold opacity-75">
                <span>
                  {getLocalizedSurahName(selectedSurahMeta, lang)} • {tx('Ayet', 'Ayah')}{' '}
                  {verses[muallimAyahIdx].verseNumber} / {verses.length}
                </span>
                <span>
                  {muallimPaused
                    ? tx('Duraklatıldı — Devam etmek için dokun', 'Paused — Tap Resume')
                    : muallimRunning
                    ? tx(
                        `Tekrar ${muallimCurrentRep}/${muallimRepeat === 0 ? '∞' : muallimRepeat}`,
                        `Repeat ${muallimCurrentRep}/${muallimRepeat === 0 ? '∞' : muallimRepeat}`
                      )
                    : isTr
                    ? activeMuallimReciter.nameTr
                    : activeMuallimReciter.nameEn}
                </span>
              </div>

              {/* Sen Tekrar Et Canlı Duraklama Uyarısı */}
              {muallimWaitingSec > 0 && (
                <div className="rounded-2xl px-4 py-3 bg-emerald-700/15 text-emerald-900 dark:bg-emerald-400/20 dark:text-emerald-200 border border-emerald-700/30 text-sm font-black animate-pulse">
                  {tx(
                    `Şimdi sesli tekrar et... (${muallimWaitingSec} sn)`,
                    `Now repeat aloud... (${muallimWaitingSec}s)`
                  )}
                </div>
              )}

              {/* Canlı Kelime Kelime Vurgulu Arapça Ayet (Hoca okurken her kelime altıyla birlikte parlar!) */}
              <div dir="rtl" className="flex flex-wrap items-center justify-center gap-x-2.5 gap-y-3 py-1">
                {verses[muallimAyahIdx].words.map((word) => {
                  const wKey = `${verses[muallimAyahIdx].verseKey}_${word.position}`;
                  const isActive = playingWordKey === wKey;
                  return (
                    <button
                      key={wKey}
                      type="button"
                      onClick={() => void handleWordTap(verses[muallimAyahIdx].verseKey, word)}
                      className={`rounded-2xl px-3 py-2 transition-all duration-150 cursor-pointer flex flex-col items-center gap-1 border ${
                        isActive
                          ? 't-accent-btn border-amber-400 ring-2 ring-amber-400/80 scale-[1.08] shadow-lg'
                          : 'border-transparent hover:bg-current/5'
                      }`}
                    >
                      <span
                        className={`font-arabic font-bold leading-snug ${
                          largeMode ? 'text-4xl sm:text-5xl' : 'text-3xl sm:text-4xl'
                        }`}
                      >
                        {word.textUthmani}
                      </span>
                      {word.transliteration && (
                        <span
                          dir="ltr"
                          className={`text-xs sm:text-sm font-extrabold transition-colors ${
                            isActive ? 'opacity-100 underline decoration-amber-300 decoration-2 underline-offset-2' : 'opacity-75'
                          }`}
                        >
                          {word.transliteration}
                        </span>
                      )}
                      {isActive && <span className="w-full h-1 rounded-full bg-amber-300 animate-pulse" />}
                    </button>
                  );
                })}
              </div>

              {verses[muallimAyahIdx].fullTranslation && (
                <p className="text-xs sm:text-sm opacity-80 max-w-2xl mx-auto leading-relaxed pt-2 border-t border-current/10">
                  {verses[muallimAyahIdx].fullTranslation}
                </p>
              )}

              <div className="flex flex-wrap items-center justify-center gap-2 pt-2">
                <button
                  type="button"
                  disabled={muallimAyahIdx <= 0}
                  onClick={() => {
                    const prevIdx = Math.max(0, muallimAyahIdx - 1);
                    if (muallimRunning) {
                      void startMuallimSession(prevIdx);
                    } else {
                      setMuallimAyahIdx(prevIdx);
                    }
                  }}
                  className="t-subtle px-4 py-2 rounded-xl text-xs font-extrabold disabled:opacity-40 cursor-pointer"
                >
                  {tx('← Önceki', '← Prev')}
                </button>

                <button
                  type="button"
                  onClick={() => {
                    if (!muallimRunning) void startMuallimSession(muallimAyahIdx);
                    else toggleMuallimPause();
                  }}
                  className={`inline-flex items-center gap-1.5 px-5 py-2 rounded-xl text-xs font-black shadow cursor-pointer ${
                    !muallimRunning
                      ? 't-accent-btn'
                      : muallimPaused
                      ? 'bg-emerald-700 text-white'
                      : 'bg-amber-500 text-slate-950'
                  }`}
                >
                  {!muallimRunning || muallimPaused ? <Play className="w-3.5 h-3.5" /> : <Pause className="w-3.5 h-3.5" />}
                  <span>
                    {!muallimRunning
                      ? tx('Başlat', 'Start')
                      : muallimPaused
                      ? tx('Devam Et', 'Resume')
                      : tx('Duraklat', 'Pause')}
                  </span>
                </button>

                <button
                  type="button"
                  disabled={muallimAyahIdx >= verses.length - 1}
                  onClick={() => {
                    const nextIdx = Math.min(verses.length - 1, muallimAyahIdx + 1);
                    if (muallimRunning) {
                      void startMuallimSession(nextIdx);
                    } else {
                      setMuallimAyahIdx(nextIdx);
                    }
                  }}
                  className="t-subtle px-4 py-2 rounded-xl text-xs font-extrabold disabled:opacity-40 cursor-pointer"
                >
                  {tx('Sonraki →', 'Next →')}
                </button>
              </div>
            </div>
          )}
        </div>
      )}

      {/* =================================================================== */}
      {/* SEKME 4: ÖĞRENME İLERLEMEM & RENKLİ TECVİD REHBERİ                  */}
      {/* =================================================================== */}
      {activeTab === 'ilerleme' && (
        <div className="space-y-4">
          {/* İlerleme Kartları */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div className="t-card rounded-3xl p-4 border space-y-2">
              <div className="text-xs font-extrabold opacity-75">{tx('Günlük Pratik Hedefi', 'Daily Practice Goal')}</div>
              <div className="text-2xl font-black">
                {progress.practicedToday} / 15 <span className="text-xs font-bold opacity-70">{tx('pratik', 'items')}</span>
              </div>
              <div className="h-2 rounded-full bg-current/10 overflow-hidden">
                <div className="h-full t-accent-btn transition-all" style={{ width: `${dailyGoalPct}%` }} />
              </div>
              <div className="text-[11px] opacity-75">
                {tx(`Aktif Seri: ${progress.streakDays} gün`, `Active Streak: ${progress.streakDays} days`)}
              </div>
            </div>

            <div className="t-card rounded-3xl p-4 border space-y-2">
              <div className="text-xs font-extrabold opacity-75">{tx('Elif-Ba Harfleri', 'Elif-Ba Letters')}</div>
              <div className="text-2xl font-black">
                {progress.learnedLetters.length} / {ELIFBA_LETTERS.length}
              </div>
              <div className="h-2 rounded-full bg-current/10 overflow-hidden">
                <div className="h-full bg-emerald-600 transition-all" style={{ width: `${elifBaPct}%` }} />
              </div>
              <div className="text-[11px] opacity-75">
                {tx(`Sesli Test Doğru: ${progress.quizCorrect}`, `Quiz Correct: ${progress.quizCorrect}`)}
              </div>
            </div>

            <div className="t-card rounded-3xl p-4 border space-y-2">
              <div className="text-xs font-extrabold opacity-75">{tx('Namaz Sureleri', 'Prayer Surahs')}</div>
              <div className="text-2xl font-black">
                {progress.completedSurahs.length} / {NAMAZ_SURAHS_QUICK.length}
              </div>
              <div className="h-2 rounded-full bg-current/10 overflow-hidden">
                <div className="h-full bg-amber-500 transition-all" style={{ width: `${namazSurahPct}%` }} />
              </div>
              <div className="text-[11px] opacity-75">
                {tx('İlerleme yalnızca cihazınızda saklanır.', 'Progress is stored privately on-device.')}
              </div>
            </div>
          </div>

          {/* İnteraktif Renkli Tecvid Rehberi (12 Temel Kural) */}
          <div className="t-card rounded-3xl p-4 sm:p-5 border space-y-3">
            <div>
              <h3 className="text-base font-black">
                {tx('Kapsamlı Tecvid Rehberi (12 Temel Kural • Canlı Sesli)', 'Complete Tajweed Guide (12 Core Rules • Audio)')}
              </h3>
              <p className="text-xs opacity-75">
                {tx(
                  'Kur’an-ı Kerim’i doğru ve güzel okumak için 12 temel tecvid kuralı. Her kuralın örneğine dokunup erkek hafızdan dinleyin.',
                  '12 essential Tajweed rules for accurate recitation. Tap any example to hear the male Qari.'
                )}
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {TAJWEED_GUIDE.map((rule) => {
                const tag = `taj_${rule.id}`;
                const playing = activeAudioTag === tag;
                return (
                  <div key={rule.id} className="t-subtle rounded-2xl p-4 border border-current/10 flex flex-col justify-between gap-3">
                    <div className="space-y-1.5">
                      <div className="flex items-center gap-2">
                        <span className="w-3 h-3 rounded-full shrink-0" style={{ backgroundColor: rule.dotColor }} />
                        <h4 className={`text-sm font-black ${rule.colorClass}`}>
                          {isTr ? rule.titleTr : rule.titleEn}
                        </h4>
                      </div>
                      <p className="text-xs opacity-85 leading-relaxed">{isTr ? rule.descTr : rule.descEn}</p>
                    </div>

                    <button
                      type="button"
                      onClick={() => {
                        const u = wbwAudioFullUrl(rule.wbwAudio);
                        if (u) void playSingleUrl(u, 1, tag);
                      }}
                      className={`rounded-xl px-3 py-2 border flex items-center justify-between gap-2 cursor-pointer transition-all ${
                        playing ? 't-accent-btn border-transparent' : 't-card border-current/12 hover:border-current/35'
                      }`}
                    >
                      <div className="flex items-center gap-2.5 min-w-0">
                        <span className={`font-arabic text-xl sm:text-2xl font-bold shrink-0 ${!playing ? rule.colorClass : ''}`} dir="rtl">
                          {rule.exampleAr}
                        </span>
                        <span className="text-xs font-extrabold truncate">{rule.exampleRead}</span>
                      </div>
                      <Volume2 className="w-4 h-4 shrink-0" />
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
