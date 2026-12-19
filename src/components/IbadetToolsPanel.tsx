import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  BookOpenCheck,
  Calendar,
  CheckCircle2,
  ChevronRight,
  Flame,
  HeartHandshake,
  Minus,
  Moon,
  Plus,
  RotateCcw,
  ShieldCheck,
  Sparkles,
  Trash2,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { LanguageCode } from '../data/translations';
import { getUi } from '../data/uiI18n';
import {
  DAILY_PRAYER_LIST,
  DailyPrayerKey,
  IbadetTrackerState,
  calculatePrayerStreak,
  countCompletedPrayers,
  emptyDailyLog,
  getLocalDateISO,
  getRecentDateISOs,
  loadIbadetTracker,
  saveIbadetTracker,
} from '../utils/ibadetTracker';

export type IbadetToolsTab = 'zikirmatik' | 'gunluk' | 'hatim' | 'kaza' | 'dinigunler';

interface ZikirPreset {
  id: string;
  arabic: string;
  title: string;
  meaning: string;
  target: number;
  isCustom?: boolean;
}

interface KazaCounts {
  sabah: number;
  ogle: number;
  ikindi: number;
  aksam: number;
  yatsi: number;
  vitir: number;
  oruc: number;
}

interface HolyDayItem {
  id: string;
  dateISO: string; // YYYY-MM-DD
  hijri: string;
  title: string;
  emoji: string;
  description: string;
  occasionId: string; // Sevdiklerime Dua'daki ilgili özel gün ID'si
}

const ZIKIR_STORAGE_KEY = 'nur_zikirmatik_v1';
const KAZA_STORAGE_KEY = 'nur_kaza_tracker_v1';

const TESBIHAT_STAGES = [
  {
    arabic: 'سُبْحَانَ اللّٰهِ',
    title: 'Sübhânallah',
    meaning: 'Allah her türlü noksan sıfattan münezzehtir.',
    target: 33,
  },
  {
    arabic: 'اَلْحَمْدُ لِلّٰهِ',
    title: 'Elhamdülillah',
    meaning: 'Bütün hamd ve övgüler yalnızca Allah’a mahsustur.',
    target: 33,
  },
  {
    arabic: 'اَللّٰهُ اَكْبَرُ',
    title: 'Allâhu Ekber',
    meaning: 'Allah en büyüktür.',
    target: 33,
  },
];

const DEFAULT_ZIKIR_PRESETS: ZikirPreset[] = [
  {
    id: 'estagfirullah',
    arabic: 'أَسْتَغْفِرُ اللّٰهَ الْعَظِيمَ',
    title: 'Estağfirullâhe’l-Azîm',
    meaning: 'Yüce Allah’tan bağışlanma dilerim.',
    target: 100,
  },
  {
    id: 'salavat',
    arabic: 'اَللّٰهُمَّ صَلِّ عَلَى سَيِّدِنَا مُحَمَّدٍ',
    title: 'Salavat-ı Şerife',
    meaning: 'Allah’ım! Efendimiz Hz. Muhammed’e salât ve selam eyle.',
    target: 100,
  },
  {
    id: 'tevhid',
    arabic: 'لَا إِلٰهَ إِلَّا اللّٰهُ',
    title: 'Kelime-i Tevhid (Lâ ilâhe illallâh)',
    meaning: 'Allah’tan başka ilah yoktur.',
    target: 100,
  },
  {
    id: 'subhanallahi-ve-bihamdihi',
    arabic: 'سُبْحَانَ اللّٰهِ وَبِحَمْدِهِ',
    title: 'Sübhânallâhi ve bi-hamdihî',
    meaning: 'Allah’ı hamd ile tesbih ederim (Buhârî, Deavât, 65).',
    target: 100,
  },
  {
    id: 'havkale',
    arabic: 'لَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللّٰهِ',
    title: 'Lâ havle ve lâ kuvvete illâ billâh',
    meaning: 'Güç ve kuvvet yalnızca yüce Allah’tandır (Cennet hazinesi).',
    target: 100,
  },
  {
    id: 'hasbunallah',
    arabic: 'حَسْبُنَا اللّٰهُ وَنِعْمَ الْوَكِيلُ',
    title: 'Hasbünallâhu ve ni‘mel vekîl',
    meaning: 'Allah bize yeter; O ne güzel vekildir.',
    target: 100,
  },
  {
    id: 'ya-hayyu',
    arabic: 'يَا حَيُّ يَا قَيُّومُ بِرَحْمَتِكَ أَسْتَغِيثُ',
    title: 'Yâ Hayyu Yâ Kayyûm',
    meaning: 'Ey daima diri ve her şeyi ayakta tutan Allah’ım, rahmetinle yardım dilerim.',
    target: 100,
  },
];

// 2026–2027 Diyanet Dini Günler & Kandiller Takvimi (Hicrî 1447–1449)
const ISLAMIC_HOLY_DAYS: HolyDayItem[] = [
  {
    id: 'ucaylar-2026b',
    dateISO: '2026-12-10',
    hijri: '1 Receb 1448',
    title: 'Üç Ayların Başlangıcı',
    emoji: '☪️',
    description: 'Receb, Şaban ve Ramazan rahmet mevsiminin başlangıcı.',
    occasionId: 'uc-aylar',
  },
  {
    id: 'regaib-2026b',
    dateISO: '2026-12-10',
    hijri: 'Receb İlk Cuma Gecesi 1448',
    title: 'Regaib Kandili',
    emoji: '🕯️',
    description: 'Receb ayının ilk cuma gecesi — dua, rahmet ve mağfiret gecesi.',
    occasionId: 'regaib-kandili',
  },
  {
    id: 'mirac-2027',
    dateISO: '2027-01-05',
    hijri: '26 Receb 1448',
    title: 'Miraç Kandili',
    emoji: '🌌',
    description: 'Beş vakit namazın ve Âmenerrasûlü’nün ümmete hediye edildiği gece.',
    occasionId: 'mirac-kandili',
  },
  {
    id: 'berat-2027',
    dateISO: '2027-01-23',
    hijri: '14 Şaban 1448',
    title: 'Berat Kandili',
    emoji: '🕊️',
    description: 'Günahlardan arınma, kurtuluş ve Ramazan’ın müjdecisi.',
    occasionId: 'berat-kandili',
  },
  {
    id: 'ramazan-2027',
    dateISO: '2027-02-08',
    hijri: '1 Ramazan 1448',
    title: 'Ramazan-ı Şerif Başlangıcı',
    emoji: '✨',
    description: 'On bir ayın sultanı Ramazan ayının ilk günü ve ilk orucu.',
    occasionId: 'ramazan-serif',
  },
  {
    id: 'kadir-2027',
    dateISO: '2027-03-05',
    hijri: '26 Ramazan 1448',
    title: 'Kadir Gecesi',
    emoji: '🌟',
    description: 'Kur’an-ı Kerim’in indirildiği, bin aydan daha hayırlı gece.',
    occasionId: 'kadir-gecesi',
  },
  {
    id: 'arefe-rb-2027',
    dateISO: '2027-03-08',
    hijri: '29 Ramazan 1448',
    title: 'Ramazan Bayramı Arefesi',
    emoji: '🤲',
    description: 'Ramazan’a veda ve bayrama kavuşma günü.',
    occasionId: 'arefe-gunu',
  },
  {
    id: 'rb-2027',
    dateISO: '2027-03-09',
    hijri: '1 Şevval 1448',
    title: 'Ramazan Bayramı (1. Gün)',
    emoji: '🌙',
    description: 'Oruç ve ibadet ayının ardından rahmet ve kardeşlik bayramı.',
    occasionId: 'ramazan-bayrami',
  },
  {
    id: 'arefe-kb-2027',
    dateISO: '2027-05-15',
    hijri: '9 Zilhicce 1448',
    title: 'Kurban Bayramı Arefesi',
    emoji: '🤲',
    description: 'Arafat’ta vakfe ve teşrik tekbirlerinin başladığı mübarek gün.',
    occasionId: 'arefe-gunu',
  },
  {
    id: 'kb-2027',
    dateISO: '2027-05-16',
    hijri: '10 Zilhicce 1448',
    title: 'Kurban Bayramı (1. Gün)',
    emoji: '🐑',
    description: 'Teslimiyet, paylaşma ve Allah’a yakınlaşma bayramı.',
    occasionId: 'kurban-bayrami',
  },
  {
    id: 'hicri-2027',
    dateISO: '2027-06-06',
    hijri: '1 Muharrem 1449',
    title: 'Hicri Yılbaşı (1449)',
    emoji: '☪️',
    description: 'Yeni Hicri yılın ve Muharrem ayının ilk günü.',
    occasionId: 'asure-muharrem',
  },
  {
    id: 'asure-2027',
    dateISO: '2027-06-15',
    hijri: '10 Muharrem 1449',
    title: 'Aşure Günü',
    emoji: '🥣',
    description: 'Bereket, şükür ve paylaşma günü.',
    occasionId: 'asure-muharrem',
  },
  {
    id: 'mevlid-2027',
    dateISO: '2027-08-14',
    hijri: '11 Rebîülevvel 1449',
    title: 'Mevlid Kandili',
    emoji: '🌹',
    description: 'Âlemlere rahmet Hz. Muhammed’in (s.a.v.) dünyayı şereflendirdiği gece.',
    occasionId: 'mevlid-kandili',
  },
];

const DEFAULT_KAZA: KazaCounts = {
  sabah: 0,
  ogle: 0,
  ikindi: 0,
  aksam: 0,
  yatsi: 0,
  vitir: 0,
  oruc: 0,
};

const KAZA_ROWS: { key: keyof KazaCounts; label: string; emoji: string; unit: string }[] = [
  { key: 'sabah', label: 'Sabah Namazı', emoji: '🌙', unit: 'vakit' },
  { key: 'ogle', label: 'Öğle Namazı', emoji: '☀️', unit: 'vakit' },
  { key: 'ikindi', label: 'İkindi Namazı', emoji: '🌤️', unit: 'vakit' },
  { key: 'aksam', label: 'Akşam Namazı', emoji: '🌇', unit: 'vakit' },
  { key: 'yatsi', label: 'Yatsı Namazı', emoji: '🌌', unit: 'vakit' },
  { key: 'vitir', label: 'Vitir Namazı', emoji: '✨', unit: 'vakit' },
  { key: 'oruc', label: 'Kaza Orucu', emoji: '🥣', unit: 'gün' },
];

export const IbadetToolsPanel: React.FC<{
  initialTab?: IbadetToolsTab;
  lang?: LanguageCode;
  onOpenOccasionDua?: (occasionId: string) => void;
}> = ({ initialTab = 'zikirmatik', lang = 'tr', onOpenOccasionDua }) => {
  const ui = getUi(lang);
  const [activeTab, setActiveTab] = useState<IbadetToolsTab>(initialTab);

  // =========================================================================
  // 1. ZİKİRMATİK & 33-33-33 NAMAZ TESBİHATI DURUMU
  // =========================================================================
  const [zikirMode, setZikirMode] = useState<'tesbihat' | 'serbest'>('tesbihat');
  const [tesbihatStage, setTesbihatStage] = useState<number>(0); // 0,1,2 -> 3 = tamamlandı
  const [tesbihatCount, setTesbihatCount] = useState<number>(0);
  const [soundEnabled, setSoundEnabled] = useState<boolean>(true);
  const audioCtxRef = useRef<AudioContext | null>(null);

  const [zikirState, setZikirState] = useState<{
    selectedId: string;
    counts: Record<string, number>;
    todayTotal: number;
    todayKey: string;
    lifetimeTotal: number;
    customPresets: ZikirPreset[];
  }>(() => {
    const todayKey = new Date().toISOString().slice(0, 10);
    try {
      const raw = localStorage.getItem(ZIKIR_STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        return {
          selectedId: parsed.selectedId || 'estagfirullah',
          counts: parsed.counts || {},
          todayTotal: parsed.todayKey === todayKey ? parsed.todayTotal || 0 : 0,
          todayKey,
          lifetimeTotal: parsed.lifetimeTotal || 0,
          customPresets: Array.isArray(parsed.customPresets) ? parsed.customPresets : [],
        };
      }
    } catch {}
    return {
      selectedId: 'estagfirullah',
      counts: {},
      todayTotal: 0,
      todayKey,
      lifetimeTotal: 0,
      customPresets: [],
    };
  });

  const [newZikirTitle, setNewZikirTitle] = useState<string>('');
  const [newZikirTarget, setNewZikirTarget] = useState<string>('100');

  useEffect(() => {
    try {
      localStorage.setItem(ZIKIR_STORAGE_KEY, JSON.stringify(zikirState));
    } catch {}
  }, [zikirState]);

  const allPresets = useMemo(
    () => [...DEFAULT_ZIKIR_PRESETS, ...zikirState.customPresets],
    [zikirState.customPresets]
  );
  const activePreset =
    allPresets.find((p) => p.id === zikirState.selectedId) || DEFAULT_ZIKIR_PRESETS[0];
  const currentPresetCount = zikirState.counts[activePreset.id] || 0;

  const playSoftTap = (chime = false) => {
    if (typeof navigator !== 'undefined' && 'vibrate' in navigator) {
      try {
        navigator.vibrate(chime ? [25, 40, 25] : 12);
      } catch {}
    }
    if (!soundEnabled) return;
    try {
      const Ctx = window.AudioContext || (window as any).webkitAudioContext;
      if (!Ctx) return;
      if (!audioCtxRef.current) audioCtxRef.current = new Ctx();
      const ctx = audioCtxRef.current;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.value = chime ? 660 : 420;
      gain.gain.setValueAtTime(chime ? 0.08 : 0.035, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + (chime ? 0.18 : 0.05));
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + (chime ? 0.19 : 0.055));
    } catch {}
  };

  const handleTapZikir = () => {
    const todayKey = new Date().toISOString().slice(0, 10);
    if (zikirMode === 'tesbihat') {
      if (tesbihatStage >= 3) {
        setTesbihatStage(0);
        setTesbihatCount(0);
        return;
      }
      const next = tesbihatCount + 1;
      if (next >= 33) {
        playSoftTap(true);
        if (tesbihatStage < 2) {
          setTesbihatStage((s) => s + 1);
          setTesbihatCount(0);
        } else {
          setTesbihatStage(3);
          setTesbihatCount(33);
        }
      } else {
        playSoftTap(false);
        setTesbihatCount(next);
      }
      setZikirState((prev) => ({
        ...prev,
        todayKey,
        todayTotal: (prev.todayKey === todayKey ? prev.todayTotal : 0) + 1,
        lifetimeTotal: prev.lifetimeTotal + 1,
      }));
    } else {
      const next = currentPresetCount + 1;
      playSoftTap(next > 0 && next % activePreset.target === 0);
      setZikirState((prev) => ({
        ...prev,
        counts: { ...prev.counts, [activePreset.id]: next },
        todayKey,
        todayTotal: (prev.todayKey === todayKey ? prev.todayTotal : 0) + 1,
        lifetimeTotal: prev.lifetimeTotal + 1,
      }));
    }
  };

  const handleAddCustomZikir = (e: React.FormEvent) => {
    e.preventDefault();
    const title = newZikirTitle.trim();
    const target = Math.max(1, Math.min(100000, parseInt(newZikirTarget, 10) || 100));
    if (!title) return;
    const item: ZikirPreset = {
      id: `custom-${Date.now()}`,
      arabic: '',
      title,
      meaning: 'Kişisel zikir hedefiniz',
      target,
      isCustom: true,
    };
    setZikirState((prev) => ({
      ...prev,
      selectedId: item.id,
      customPresets: [...prev.customPresets, item],
    }));
    setZikirMode('serbest');
    setNewZikirTitle('');
    setNewZikirTarget('100');
  };

  // =========================================================================
  // 2. KAZA NAMAZI & ORUCU TAKİPÇİSİ DURUMU
  // =========================================================================
  const [kaza, setKaza] = useState<{
    remaining: KazaCounts;
    initialTotal: number;
    completedCount: number;
  }>(() => {
    try {
      const raw = localStorage.getItem(KAZA_STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        return {
          remaining: { ...DEFAULT_KAZA, ...(parsed.remaining || {}) },
          initialTotal: parsed.initialTotal || 0,
          completedCount: parsed.completedCount || 0,
        };
      }
    } catch {}
    return { remaining: DEFAULT_KAZA, initialTotal: 0, completedCount: 0 };
  });

  const [bulkYears, setBulkYears] = useState<string>('');
  const [bulkDays, setBulkDays] = useState<string>('');

  useEffect(() => {
    try {
      localStorage.setItem(KAZA_STORAGE_KEY, JSON.stringify(kaza));
    } catch {}
  }, [kaza]);

  const totalRemainingPrayers =
    kaza.remaining.sabah +
    kaza.remaining.ogle +
    kaza.remaining.ikindi +
    kaza.remaining.aksam +
    kaza.remaining.yatsi +
    kaza.remaining.vitir;
  const totalRemainingAll = totalRemainingPrayers + kaza.remaining.oruc;
  const kazaProgressPct =
    kaza.completedCount + totalRemainingAll > 0
      ? Math.round((kaza.completedCount / (kaza.completedCount + totalRemainingAll)) * 100)
      : 0;

  const adjustKaza = (key: keyof KazaCounts, delta: number) => {
    setKaza((prev) => {
      const cur = prev.remaining[key] || 0;
      const nextVal = Math.max(0, cur + delta);
      const diff = nextVal - cur;
      return {
        remaining: { ...prev.remaining, [key]: nextVal },
        initialTotal: diff > 0 ? prev.initialTotal + diff : prev.initialTotal,
        completedCount: diff < 0 ? prev.completedCount + Math.abs(diff) : prev.completedCount,
      };
    });
  };

  const applyBulkKaza = (e: React.FormEvent) => {
    e.preventDefault();
    const y = Math.max(0, parseInt(bulkYears, 10) || 0);
    const d = Math.max(0, parseInt(bulkDays, 10) || 0);
    const totalDays = y * 365 + d;
    if (totalDays <= 0) return;
    setKaza((prev) => ({
      remaining: {
        ...prev.remaining,
        sabah: prev.remaining.sabah + totalDays,
        ogle: prev.remaining.ogle + totalDays,
        ikindi: prev.remaining.ikindi + totalDays,
        aksam: prev.remaining.aksam + totalDays,
        yatsi: prev.remaining.yatsi + totalDays,
        vitir: prev.remaining.vitir + totalDays,
      },
      initialTotal: prev.initialTotal + totalDays * 6,
      completedCount: prev.completedCount,
    }));
    setBulkYears('');
    setBulkDays('');
  };

  // =========================================================================
  // 3. DİNİ GÜNLER & KANDİLLER TAKVİMİ (CANLI GERİ SAYIM)
  // =========================================================================
  const holyDaysWithCountdown = useMemo(() => {
    const today = new Date();
    const todayMidnight = new Date(today.getFullYear(), today.getMonth(), today.getDate()).getTime();
    return ISLAMIC_HOLY_DAYS.map((item) => {
      const [y, m, d] = item.dateISO.split('-').map(Number);
      const targetMs = new Date(y, m - 1, d).getTime();
      const diffDays = Math.round((targetMs - todayMidnight) / (1000 * 60 * 60 * 24));
      const formattedTr = new Date(y, m - 1, d).toLocaleDateString('tr-TR', {
        day: 'numeric',
        month: 'long',
        year: 'numeric',
        weekday: 'long',
      });
      return { ...item, diffDays, formattedTr };
    });
  }, []);

  const nextHolyDay = useMemo(
    () => holyDaysWithCountdown.find((d) => d.diffDays >= 0) || holyDaysWithCountdown[0],
    [holyDaysWithCountdown]
  );

  // =========================================================================
  // GÜNLÜK NAMAZ & ORUÇ TAKİBİ + MAZERET MODU + 30 CÜZ HATİM TAKİBİ
  // =========================================================================
  const todayISO = useMemo(() => getLocalDateISO(new Date()), []);
  const [selectedDayISO, setSelectedDayISO] = useState<string>(todayISO);
  const [tracker, setTracker] = useState<IbadetTrackerState>(() => loadIbadetTracker());

  useEffect(() => {
    saveIbadetTracker(tracker);
  }, [tracker]);

  const activeDayLog = tracker.logs[selectedDayISO] || emptyDailyLog(false);
  const recentDays = useMemo(() => getRecentDateISOs(todayISO, 7), [todayISO]);
  const prayerStreak = useMemo(() => calculatePrayerStreak(tracker.logs, todayISO), [tracker.logs, todayISO]);
  const totalFastedDays = useMemo(
    () => Object.values(tracker.logs).filter((l) => l.fasted).length,
    [tracker.logs]
  );
  const hatimPercent = Math.round((tracker.hatimCompletedJuz.length / 30) * 100);

  const toggleDailyPrayer = (prayerKey: DailyPrayerKey) => {
    setTracker((prev) => {
      const cur = prev.logs[selectedDayISO] || emptyDailyLog(false);
      return {
        ...prev,
        logs: {
          ...prev.logs,
          [selectedDayISO]: {
            ...cur,
            excused: false,
            prayers: { ...cur.prayers, [prayerKey]: !cur.prayers[prayerKey] },
          },
        },
      };
    });
  };

  const toggleDailyFasting = () => {
    setTracker((prev) => {
      const cur = prev.logs[selectedDayISO] || emptyDailyLog(false);
      return {
        ...prev,
        logs: {
          ...prev.logs,
          [selectedDayISO]: { ...cur, fasted: !cur.fasted },
        },
      };
    });
  };

  const toggleExcusedMode = () => {
    setTracker((prev) => {
      const nextExcused = !prev.excusedMode;
      const todayLog = prev.logs[todayISO] || emptyDailyLog(false);
      return {
        ...prev,
        excusedMode: nextExcused,
        logs: {
          ...prev.logs,
          [todayISO]: { ...todayLog, excused: nextExcused },
        },
      };
    });
  };

  const toggleHatimJuz = (juzNo: number) => {
    setTracker((prev) => {
      const exists = prev.hatimCompletedJuz.includes(juzNo);
      const next = exists
        ? prev.hatimCompletedJuz.filter((n) => n !== juzNo)
        : [...prev.hatimCompletedJuz, juzNo].sort((a, b) => a - b);
      return { ...prev, hatimCompletedJuz: next };
    });
  };

  const completeAndResetHatim = () => {
    setTracker((prev) => ({
      ...prev,
      hatimCompletedJuz: [],
      totalHatims: prev.totalHatims + 1,
    }));
  };

  // =========================================================================
  // RENDER
  // =========================================================================
  return (
    <div className="max-w-5xl mx-auto space-y-6 pb-20 animate-fadeIn">
      {/* ÜST HERO + 3 SEKME */}
      <div className="t-hero rounded-3xl p-6 border border-white/10 shadow-lg space-y-4">
        <div className="space-y-1">
          <div className="inline-flex items-center space-x-2 text-[11px] font-bold uppercase tracking-wider px-3 py-1 rounded-full bg-white/15">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Günlük İbadet Yardımcıları • %100 Ücretsiz &amp; Çevrimdışı</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold">
            {ui.toolsHeroTitle}
          </h2>
          <p className="text-xs sm:text-sm opacity-90">
            {ui.toolsHeroSubtitle}
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          {(
            [
              { id: 'zikirmatik', label: ui.tabZikir },
              { id: 'gunluk', label: '✅ Günlük Takip & Mazeret' },
              { id: 'hatim', label: `📖 Hatim (${tracker.hatimCompletedJuz.length}/30)` },
              { id: 'kaza', label: ui.tabKaza },
              { id: 'dinigunler', label: ui.tabHolyDays },
            ] as const
          ).map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setActiveTab(t.id)}
              className={`px-4 py-2.5 rounded-2xl text-xs font-extrabold border cursor-pointer transition-all ${
                activeTab === t.id
                  ? 'bg-amber-400 text-slate-950 border-amber-300 shadow'
                  : 'bg-white/12 text-white border-white/15 hover:bg-white/20'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>
      </div>

      {/* =================================================================== */}
      {/* SEKME 1: ZİKİRLER & 33-33-33 NAMAZ SONRASI TESBİHAT REHBERİ         */}
      {/* =================================================================== */}
      {activeTab === 'zikirmatik' && (
        <div className="space-y-6">
          {/* Namaz Sonrası 33-33-33 Tesbihat */}
          <div className="t-card rounded-3xl p-5 sm:p-6 border space-y-4">
            <div>
              <h3 className="text-base sm:text-lg font-extrabold">
                🕌 Namaz Sonrası Tesbihat (33–33–33 &amp; Tevhid)
              </h3>
              <p className="text-xs t-muted mt-0.5">
                Farz namazların ardından Peygamber Efendimiz’in (s.a.v.) sünneti üzere okunan tesbihat sırası:
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5">
              {TESBIHAT_STAGES.map((st, idx) => (
                <div
                  key={st.title}
                  className="t-subtle rounded-2xl p-4 border space-y-2 text-center"
                >
                  <div className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-extrabold bg-emerald-700/15 text-emerald-900 border border-emerald-700/25 dark:bg-emerald-400/20 dark:text-emerald-200 dark:border-emerald-400/35">
                    {idx + 1}. Adım • {st.target} Defa
                  </div>
                  <div dir="rtl" className="font-arabic text-2xl sm:text-3xl font-bold leading-relaxed">
                    {st.arabic}
                  </div>
                  <div className="text-sm font-extrabold">{st.title}</div>
                  <div className="text-xs t-muted">{st.meaning}</div>
                </div>
              ))}
            </div>

            <div className="t-subtle rounded-2xl p-4 border space-y-2 text-center">
              <div className="text-[11px] font-extrabold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
                Tesbihat Sonu Tevhid (100.’yü Tamamlama)
              </div>
              <p dir="rtl" className="font-arabic text-xl sm:text-2xl leading-loose">
                لَا إِلٰهَ إِلَّا اللّٰهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ
              </p>
              <p className="text-xs italic opacity-85">
                “Lâ ilâhe illallâhü vahdehû lâ şerîke leh, lehü’l-mülkü ve lehü’l-hamdü ve hüve alâ külli şey’in kadîr.”
              </p>
              <p className="text-xs t-muted">
                Allah’tan başka ilah yoktur; O tektir, ortağı yoktur. Mülk O’nundur, hamd O’nadır ve O her şeye kadirdir. (Müslim, Mesâcid, 146)
              </p>
            </div>
          </div>

          {/* Günlük Zikirler & Salavatlar */}
          <div className="space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="text-base sm:text-lg font-extrabold">
                📿 Günlük Faziletli Zikirler &amp; Salavatlar ({allPresets.length})
              </h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {allPresets.map((p) => (
                <div
                  key={p.id}
                  className="t-card rounded-3xl p-5 border flex flex-col justify-between gap-3"
                >
                  <div className="space-y-2">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-sm font-extrabold">{p.title}</span>
                      <div className="flex items-center gap-1.5 shrink-0">
                        <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-emerald-700/15 text-emerald-900 border border-emerald-700/25 dark:bg-emerald-400/20 dark:text-emerald-200 dark:border-emerald-400/35">
                          Tavsiye: {p.target} defa
                        </span>
                        {p.isCustom && (
                          <button
                            type="button"
                            onClick={() =>
                              setZikirState((prev) => ({
                                ...prev,
                                customPresets: prev.customPresets.filter((x) => x.id !== p.id),
                                selectedId:
                                  prev.selectedId === p.id ? 'estagfirullah' : prev.selectedId,
                              }))
                            }
                            className="p-1.5 rounded-lg hover:bg-rose-500/20 text-rose-500 cursor-pointer"
                            title="Zikri Sil"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        )}
                      </div>
                    </div>
                    {p.arabic && (
                      <div dir="rtl" className="font-arabic text-xl sm:text-2xl leading-loose text-right">
                        {p.arabic}
                      </div>
                    )}
                    <p className="text-xs t-muted leading-relaxed">{p.meaning}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Kendi Zikir Notunu Ekle */}
          <form onSubmit={handleAddCustomZikir} className="t-card rounded-3xl p-5 border space-y-3">
            <h4 className="text-sm font-extrabold">Kendi Günlük Zikrini Listeye Ekle</h4>
            <div className="flex flex-col sm:flex-row gap-2">
              <input
                type="text"
                value={newZikirTitle}
                onChange={(e) => setNewZikirTitle(e.target.value)}
                placeholder="Örn: Yâ Latîf, Salât-ı Tefriciye, Sübhânallâhi’l-Azîm..."
                className="t-subtle flex-1 rounded-xl px-3 py-2 border text-xs font-semibold focus:outline-none"
              />
              <input
                type="number"
                min={1}
                max={100000}
                value={newZikirTarget}
                onChange={(e) => setNewZikirTarget(e.target.value)}
                placeholder="Adet (örn. 100)"
                className="t-subtle w-full sm:w-32 rounded-xl px-3 py-2 border text-xs font-bold focus:outline-none"
              />
              <button
                type="submit"
                className="t-accent-btn px-4 py-2 rounded-xl text-xs font-extrabold inline-flex items-center justify-center space-x-1 cursor-pointer shrink-0"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Listeye Ekle</span>
              </button>
            </div>
          </form>
        </div>
      )}

      {/* =================================================================== */}
      {/* SEKME 2: KAZA NAMAZI & KAZA ORUCU TAKİPÇİSİ                         */}
      {/* =================================================================== */}
      {activeTab === 'kaza' && (
        <div className="space-y-5">
          {/* Özet Kartı */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="t-card rounded-3xl p-5 border space-y-1">
              <div className="text-xs t-muted font-bold">{ui.remainingPrayers}</div>
              <div className="text-3xl font-black font-mono text-emerald-600">
                {totalRemainingPrayers.toLocaleString('tr-TR')}
              </div>
              <div className="text-[11px] t-muted">
                Yaklaşık {Math.ceil(totalRemainingPrayers / 6)} günlük namaz borcu
              </div>
            </div>
            <div className="t-card rounded-3xl p-5 border space-y-1">
              <div className="text-xs t-muted font-bold">{ui.remainingFasts}</div>
              <div className="text-3xl font-black font-mono text-amber-600">
                {kaza.remaining.oruc.toLocaleString('tr-TR')} gün
              </div>
              <div className="text-[11px] t-muted">Tutuldukça -1 ile kolayca düşün</div>
            </div>
            <div className="t-card rounded-3xl p-5 border space-y-2">
              <div className="flex items-center justify-between text-xs font-bold">
                <span>{ui.completedLabel}</span>
                <span className="text-emerald-600">%{kazaProgressPct}</span>
              </div>
              <div className="text-2xl font-black font-mono">
                {kaza.completedCount.toLocaleString('tr-TR')} adet
              </div>
              <div className="w-full h-2 rounded-full bg-current/10 overflow-hidden">
                <div
                  className="h-full bg-emerald-500 rounded-full transition-all"
                  style={{ width: `${kazaProgressPct}%` }}
                />
              </div>
            </div>
          </div>

          {/* Hızlı Yıl/Gün Hesaplayıcı */}
          <form
            onSubmit={applyBulkKaza}
            className="t-card rounded-3xl p-5 border flex flex-wrap items-end gap-3"
          >
            <div className="flex-1 min-w-[200px]">
              <h3 className="text-sm font-extrabold">Hızlı Kaza Borcu Hesapla &amp; Ekle</h3>
              <p className="text-[11px] t-muted">
                Kaç yıl veya kaç günlük namaz borcunuz varsa yazın; 6 vakte (Sabah, Öğle, İkindi, Akşam, Yatsı, Vitir) otomatik eklensin.
              </p>
            </div>
            <label className="text-[11px] font-bold space-y-1">
              <span>Yıl</span>
              <input
                type="number"
                min={0}
                max={80}
                value={bulkYears}
                onChange={(e) => setBulkYears(e.target.value)}
                placeholder="Örn. 2"
                className="t-subtle w-24 block rounded-xl px-3 py-2 border text-xs font-bold"
              />
            </label>
            <label className="text-[11px] font-bold space-y-1">
              <span>+ Gün</span>
              <input
                type="number"
                min={0}
                max={364}
                value={bulkDays}
                onChange={(e) => setBulkDays(e.target.value)}
                placeholder="Örn. 15"
                className="t-subtle w-24 block rounded-xl px-3 py-2 border text-xs font-bold"
              />
            </label>
            <button
              type="submit"
              className="t-accent-btn px-4 py-2.5 rounded-xl text-xs font-extrabold cursor-pointer"
            >
              Borca Ekle
            </button>
          </form>

          {/* Vakit Bazlı Kaza Kartları */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
            {KAZA_ROWS.map((row) => {
              const val = kaza.remaining[row.key] || 0;
              return (
                <div
                  key={row.key}
                  className="t-card rounded-3xl p-5 border flex flex-col justify-between space-y-4"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <span className="text-xl">{row.emoji}</span>
                      <div>
                        <div className="font-extrabold text-sm">{row.label}</div>
                        <div className="text-[11px] t-muted">Kalan {row.unit}</div>
                      </div>
                    </div>
                    <div className="text-2xl font-black font-mono">{val}</div>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      disabled={val <= 0}
                      onClick={() => adjustKaza(row.key, -1)}
                      className="flex-1 py-2.5 px-3 rounded-xl text-xs font-extrabold bg-emerald-600 hover:bg-emerald-500 text-white disabled:opacity-40 inline-flex items-center justify-center space-x-1 cursor-pointer"
                    >
                      <Minus className="w-3.5 h-3.5" />
                      <span>{row.key === 'oruc' ? ui.fastedOneBtn : ui.prayedOneBtn}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => adjustKaza(row.key, 1)}
                      className="t-subtle py-2.5 px-3 rounded-xl border text-xs font-bold inline-flex items-center space-x-1 cursor-pointer"
                      title="1 Ekle"
                    >
                      <Plus className="w-3.5 h-3.5" />
                      <span>+1</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => adjustKaza(row.key, 10)}
                      className="t-subtle py-2.5 px-2.5 rounded-xl border text-xs font-bold cursor-pointer"
                      title="10 Ekle"
                    >
                      +10
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* =================================================================== */}
      {/* SEKME 3: DİNİ GÜNLER & KANDİLLER TAKVİMİ (GERİ SAYIMLI)             */}
      {/* =================================================================== */}
      {activeTab === 'dinigunler' && (
        <div className="space-y-5">
          {/* Yaklaşan İlk Mübarek Gün Kartı */}
          {nextHolyDay && (
            <div className="t-card rounded-3xl p-6 border-2 border-amber-400/60 shadow-sm flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center space-x-4">
                <div className="w-14 h-14 rounded-2xl bg-amber-400/20 border border-amber-400/50 flex items-center justify-center text-3xl shrink-0">
                  {nextHolyDay.emoji}
                </div>
                <div>
                  <div className="text-[11px] font-extrabold uppercase tracking-wider text-amber-600">
                    {ui.nextHolyDay}
                  </div>
                  <h3 className="text-xl font-extrabold">{nextHolyDay.title}</h3>
                  <div className="text-xs t-muted">
                    {nextHolyDay.formattedTr} • {nextHolyDay.hijri}
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2.5">
                <div className="px-4 py-2 rounded-2xl bg-emerald-600 text-white font-black text-sm">
                  {nextHolyDay.diffDays === 0
                    ? ui.todayExcl
                    : `${nextHolyDay.diffDays} ${ui.daysLeft}`}
                </div>
                {onOpenOccasionDua && (
                  <button
                    type="button"
                    onClick={() => onOpenOccasionDua(nextHolyDay.occasionId)}
                    className="t-accent-btn px-4 py-2.5 rounded-2xl text-xs font-extrabold inline-flex items-center space-x-1.5 cursor-pointer"
                  >
                    <HeartHandshake className="w-4 h-4" />
                    <span>{ui.prepareDayDuaBtn}</span>
                    <ChevronRight className="w-4 h-4" />
                  </button>
                )}
              </div>
            </div>
          )}

          {/* Tüm Dini Günler Listesi */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
            {holyDaysWithCountdown.map((item) => {
              const isPast = item.diffDays < 0;
              const isToday = item.diffDays === 0;
              return (
                <div
                  key={item.id}
                  className={`t-card rounded-3xl p-5 border flex flex-col justify-between space-y-3 ${
                    isToday ? 'ring-2 ring-amber-400' : isPast ? 'opacity-65' : ''
                  }`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex items-start space-x-3">
                      <span className="text-2xl">{item.emoji}</span>
                      <div>
                        <div className="font-extrabold text-sm">{item.title}</div>
                        <div className="text-xs t-muted mt-0.5 flex items-center space-x-1">
                          <Calendar className="w-3 h-3" />
                          <span>{item.formattedTr}</span>
                        </div>
                        <div className="text-[11px] opacity-75 font-semibold">{item.hijri}</div>
                      </div>
                    </div>

                    <span
                      className={`px-2.5 py-1 rounded-full text-[11px] font-extrabold shrink-0 ${
                        isToday
                          ? 'bg-amber-400 text-slate-950'
                          : isPast
                          ? 'bg-current/10 opacity-75'
                          : 'bg-emerald-700/15 text-emerald-900 border border-emerald-700/25 dark:bg-emerald-400/20 dark:text-emerald-200 dark:border-emerald-400/35'
                      }`}
                    >
                      {isToday
                        ? 'Bugün'
                        : isPast
                        ? `${Math.abs(item.diffDays)} gün önce`
                        : `${item.diffDays} gün kaldı`}
                    </span>
                  </div>

                  <p className="text-xs t-muted leading-relaxed">{item.description}</p>

                  {onOpenOccasionDua && (
                    <button
                      type="button"
                      onClick={() => onOpenOccasionDua(item.occasionId)}
                      className="t-subtle w-full py-2 px-3 rounded-xl border text-xs font-bold inline-flex items-center justify-center space-x-1.5 hover:border-emerald-500 cursor-pointer"
                    >
                      <HeartHandshake className="w-3.5 h-3.5 text-emerald-600" />
                      <span>Bu Gün İçin Sevdiklerine Dua Gönder →</span>
                    </button>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* =================================================================== */}
      {/* SEKME 4: GÜNLÜK NAMAZ & ORUÇ TAKİBİ + HANIMLAR İÇİN MAZERET MODU    */}
      {/* =================================================================== */}
      {activeTab === 'gunluk' && (
        <div className="space-y-5">
          {/* Özet Kartlar */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div className="t-card rounded-2xl p-4 border flex items-center justify-between">
              <div>
                <div className="text-[11px] font-bold t-muted">Seçili Gün Namazı</div>
                <div className="text-2xl font-extrabold mt-0.5">
                  {activeDayLog.excused ? 'Mazeretli' : `${countCompletedPrayers(activeDayLog)} / 5`}
                </div>
              </div>
              <CheckCircle2 className="w-7 h-7 text-emerald-600" />
            </div>
            <div className="t-card rounded-2xl p-4 border flex items-center justify-between">
              <div>
                <div className="text-[11px] font-bold t-muted">Kesintisiz Seri</div>
                <div className="text-2xl font-extrabold mt-0.5">{prayerStreak} Gün</div>
              </div>
              <Flame className="w-7 h-7 text-amber-500" />
            </div>
            <div className="t-card rounded-2xl p-4 border flex items-center justify-between">
              <div>
                <div className="text-[11px] font-bold t-muted">Tutulan Oruç</div>
                <div className="text-2xl font-extrabold mt-0.5">{totalFastedDays} Gün</div>
              </div>
              <Moon className="w-7 h-7 text-indigo-500" />
            </div>
          </div>

          {/* Son 7 Gün Seçici */}
          <div className="t-card rounded-3xl p-5 border space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="font-extrabold text-sm">📅 Son 7 Günlük İbadet Çizelgesi</h3>
              <span className="text-[11px] t-muted">Geçmiş güne tıklayıp düzenleyebilirsiniz</span>
            </div>
            <div className="grid grid-cols-7 gap-1.5 sm:gap-2">
              {recentDays.map((iso) => {
                const entry = tracker.logs[iso];
                const cnt = countCompletedPrayers(entry);
                const isSel = selectedDayISO === iso;
                const dObj = new Date(`${iso}T12:00:00`);
                const dayLabel = dObj.toLocaleDateString('tr-TR', { weekday: 'short' });
                const dayNum = dObj.getDate();
                return (
                  <button
                    key={iso}
                    type="button"
                    onClick={() => setSelectedDayISO(iso)}
                    className={`rounded-2xl p-2 border text-center transition-all cursor-pointer ${
                      isSel
                        ? 'bg-emerald-700 text-white border-emerald-600 shadow'
                        : entry?.excused
                        ? 'bg-rose-500/15 border-rose-400/40'
                        : cnt === 5
                        ? 'bg-emerald-500/15 border-emerald-500/40'
                        : 't-subtle'
                    }`}
                  >
                    <div className="text-[10px] font-bold opacity-80">{dayLabel}</div>
                    <div className="text-sm font-extrabold">{dayNum}</div>
                    <div className="text-[10px] font-bold mt-0.5">
                      {entry?.excused ? '🌸 Muaf' : `${cnt}/5`}
                    </div>
                  </button>
                );
              })}
            </div>

            {/* 5 Vakit İşaretleme */}
            <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5 pt-2">
              {DAILY_PRAYER_LIST.map((p) => {
                const checked = Boolean(activeDayLog.prayers[p.key]);
                return (
                  <button
                    key={p.key}
                    type="button"
                    onClick={() => toggleDailyPrayer(p.key)}
                    className={`rounded-2xl p-3.5 border text-left transition-all cursor-pointer flex items-center justify-between ${
                      checked
                        ? 'bg-emerald-600 text-white border-emerald-500 shadow-sm'
                        : 't-subtle hover:border-emerald-500/50'
                    }`}
                  >
                    <span className="font-extrabold text-xs sm:text-sm">{p.label}</span>
                    <CheckCircle2 className={`w-4 h-4 ${checked ? 'opacity-100' : 'opacity-30'}`} />
                  </button>
                );
              })}
            </div>

            {/* Oruç Takibi */}
            <button
              type="button"
              onClick={toggleDailyFasting}
              className={`w-full rounded-2xl p-3.5 border text-xs font-extrabold flex items-center justify-between cursor-pointer transition-all ${
                activeDayLog.fasted
                  ? 'bg-indigo-600 text-white border-indigo-500'
                  : 't-subtle hover:border-indigo-500/50'
              }`}
            >
              <span>🌙 {selectedDayISO === todayISO ? 'Bugün Oruçluyum / Oruç Tuttum' : `${selectedDayISO} — Oruç Tutuldu`}</span>
              <span>{activeDayLog.fasted ? '✓ İşaretli' : 'İşaretle'}</span>
            </button>
          </div>

          {/* Hanımlar İçin Mazeret (Özel Gün) Modu */}
          <div className="t-card rounded-3xl p-5 border space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="space-y-1">
                <div className="inline-flex items-center gap-1.5 text-xs font-extrabold text-rose-600 dark:text-rose-400">
                  <ShieldCheck className="w-4 h-4" />
                  <span>Hanımlar İçin Mazeret (Özel Gün) Modu</span>
                </div>
                <p className="text-xs t-muted max-w-xl">
                  Özel günlerde aktif ettiğinizde devamlılık seriniz (streak) bozulmaz; dilerseniz ezan hatırlatıcıları da otomatik duraklatılır.
                </p>
              </div>
              <button
                type="button"
                onClick={toggleExcusedMode}
                className={`px-4 py-2 rounded-xl text-xs font-extrabold cursor-pointer transition-all ${
                  tracker.excusedMode
                    ? 'bg-rose-600 text-white shadow'
                    : 't-subtle border hover:border-rose-400'
                }`}
              >
                {tracker.excusedMode ? '🌸 Mazeret Modu Aktif (Kapat)' : '🌸 Mazeret Modunu Aç'}
              </button>
            </div>

            <label className="flex items-center gap-2 text-xs font-semibold cursor-pointer">
              <input
                type="checkbox"
                checked={tracker.pauseAlertsInExcused}
                onChange={(e) => setTracker((prev) => ({ ...prev, pauseAlertsInExcused: e.target.checked }))}
                className="accent-rose-600 w-4 h-4"
              />
              <span>Mazeret modu açıkken ezan / namaz bildirimlerini sessizce duraklat</span>
            </label>
          </div>
        </div>
      )}

      {/* =================================================================== */}
      {/* SEKME 5: 30 CÜZ GÖRSEL HATİM TAKİBİ                                 */}
      {/* =================================================================== */}
      {activeTab === 'hatim' && (
        <div className="t-card rounded-3xl p-6 border space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <div className="inline-flex items-center gap-1.5 text-xs font-extrabold text-emerald-600 dark:text-emerald-400">
                <BookOpenCheck className="w-4 h-4" />
                <span>30 Cüz Kur’an-ı Kerim Hatim Takibi</span>
              </div>
              <h3 className="text-lg sm:text-xl font-extrabold mt-0.5">
                {tracker.hatimCompletedJuz.length} / 30 Cüz Tamamlandı (%{hatimPercent})
              </h3>
              <p className="text-xs t-muted mt-0.5">
                Okuduğunuz her cüzün üzerine dokunarak işaretleyin. Toplam tamamlanan hatim: <strong>{tracker.totalHatims}</strong>
              </p>
            </div>
            {tracker.hatimCompletedJuz.length === 30 && (
              <button
                type="button"
                onClick={completeAndResetHatim}
                className="px-4 py-2.5 rounded-xl text-xs font-extrabold bg-emerald-600 hover:bg-emerald-500 text-white shadow cursor-pointer"
              >
                🎉 Hatmi Tamamla (+1) &amp; Yeni Hatim Başlat
              </button>
            )}
          </div>

          {/* İlerleme Çubuğu */}
          <div className="w-full h-3 rounded-full bg-current/10 overflow-hidden">
            <div
              className="h-full bg-emerald-600 transition-all duration-300"
              style={{ width: `${hatimPercent}%` }}
            />
          </div>

          {/* 30 Cüz Izgarası */}
          <div className="grid grid-cols-3 sm:grid-cols-5 md:grid-cols-6 gap-2.5">
            {Array.from({ length: 30 }, (_, i) => i + 1).map((juz) => {
              const done = tracker.hatimCompletedJuz.includes(juz);
              return (
                <button
                  key={`juz-${juz}`}
                  type="button"
                  onClick={() => toggleHatimJuz(juz)}
                  className={`rounded-2xl p-3 border text-center transition-all cursor-pointer ${
                    done
                      ? 'bg-emerald-600 text-white border-emerald-500 shadow-sm'
                      : 't-subtle hover:border-emerald-500/60'
                  }`}
                >
                  <div className="text-xs font-extrabold">{juz}. Cüz</div>
                  <div className="text-[10px] opacity-85 mt-0.5">{done ? '✓ Okundu' : 'Bekliyor'}</div>
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};
