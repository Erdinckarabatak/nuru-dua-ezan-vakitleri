import { prayerSettings } from '../data/prayerSettings';
import panelStrings from '../data/prayerPanels.json';
import { LanguageContext } from '../data/languageContext';
import React, { useEffect, useMemo, useState } from 'react';
import {
  Bell,
  BookOpen,
  Calendar,
  Check,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock,
  Copy,
  Eye,
  EyeOff,
  GraduationCap,
  HeartHandshake,
  NotebookPen,
  Plus,
  RotateCcw,
  Share2,
  ShieldCheck,
  Sparkles,
  Sun,
  Trash2,
  Users,
  Volume2,
} from 'lucide-react';
import {
  CategorySlug,
  DAILY_TIME_SLOTS,
  DUA_CATEGORIES_20,
  GUIDED_DUA_STEPS,
  HANEFI_GUIDE_SECTIONS,
  PERSONAL_DUA_TOPICS,
  PERSONAL_PROGRAM_PRESETS,
  PersonalTopicGroup,
  SOURCE_KIND_LABELS,
  TimeSlot,
} from '../data/rehberDuasData';
import {
  formatOccasionPrayer,
  LovedOccasionGroup,
  SPECIAL_DAYS_AND_LOVED_CATEGORIES,
} from '../data/specialDaysDuasData';
import {
  buildPersonalDuaFlow,
  getDailyDuaForDay,
  getDayOfYear,
  openWhatsAppShare,
  PersonalDuaDuration,
  PersonalDuaOccasion,
  PersonalDuaPlanResult,
  PersonalDuaScope,
  PersonalDuaTone,
  resolveDuasByIds,
  UnifiedDua,
} from '../utils/duaHub';
import { playDuaAudio, stopAllAudio } from '../utils/audioEngine';
import { LanguageCode } from '../data/translations';
import { categoryNames } from '../data/categoryNames';
import { getUi } from '../data/uiI18n';
import { AppTheme, DuaCard, FontScale } from './DuaCard';

interface SharedPanelProps {
  allDuas: UnifiedDua[];
  rawById: Record<string, UnifiedDua>;
  favorites: string[];
  onToggleFavorite: (id: string) => void;
  onOpenMemorize: (id: string) => void;
  theme: AppTheme;
  fontScale: FontScale;
}

export interface JournalEntry {
  id: string;
  title: string;
  content: string;
  createdAt: string;
}

export interface ReminderSchedule {
  sabah: string;
  ogle: string;
  aksam: string;
  gece: string;
  enabled: boolean;
}

// 1. SABAH, AKŞAM, VAKİT DUALARI & 365 GÜNLÜK PROGRAM (PDF BÖLÜM 02 & 08)
function panelText(language: LanguageCode) {
  return (panelStrings as Partial<Record<LanguageCode, typeof panelStrings.en>>)[language] ?? panelStrings.en;
}
function guideText(language: LanguageCode, key: string) {
  const entry = panelText(language)[key as keyof typeof panelStrings.en];
  if (!entry || typeof entry === 'string') throw new Error('Missing guide entry ' + key);
  return entry;
}
function categorySubtitle(language: LanguageCode, category: typeof DUA_CATEGORIES_20[number]) {
  if (language === 'tr') return category.subtitle;
  const id = category.slug === 'hac-umre' ? 'hac-umre-cat' : category.slug;
  return panelText(language)[id as keyof typeof panelStrings.en] as string;
}

export const DailyPrayerPanel: React.FC<
  SharedPanelProps & {
    initialSlot?: TimeSlot;
    reminders: ReminderSchedule;
    onUpdateReminders: (r: ReminderSchedule) => void;
  }
> = ({
  allDuas,
  rawById,
  favorites,
  onToggleFavorite,
  onOpenMemorize,
  theme,
  fontScale,
  initialSlot = 'sabah',
  reminders,
  onUpdateReminders,
}) => {
  const lang = React.useContext(LanguageContext);
  const local = panelText(lang);
  const [activeSlot, setActiveSlot] = useState<TimeSlot>(initialSlot);
  const todayDay = useMemo(() => getDayOfYear(), []);
  const [selectedDay, setSelectedDay] = useState<number>(todayDay);
  const [notifMsg, setNotifMsg] = useState<string>('');

  const isSerene = theme === 'serene';
  const currentSlotDef = DAILY_TIME_SLOTS.find((s) => s.id === activeSlot) || DAILY_TIME_SLOTS[0];
  const slotDuas = useMemo(
    () => resolveDuasByIds(currentSlotDef.fixedSunnahIds, rawById),
    [currentSlotDef, rawById]
  );
  const daily365Dua = useMemo(
    () => getDailyDuaForDay(allDuas, selectedDay),
    [allDuas, selectedDay]
  );

  const handleEnableBrowserNotif = async () => {
    if (typeof window === 'undefined' || !('Notification' in window)) {
      setNotifMsg((lang === 'tr' ? 'Hatırlatma saatleriniz cihazınıza kaydedildi.' : local.saved));
      onUpdateReminders({ ...reminders, enabled: true });
      return;
    }
    const perm = await Notification.requestPermission();
    onUpdateReminders({ ...reminders, enabled: perm === 'granted' });
    setNotifMsg(
      perm === 'granted'
        ? (lang === 'tr' ? 'Tarayıcı bildirimleri etkinleştirildi ve saatleriniz kaydedildi.' : local.enabled)
        : (lang === 'tr' ? 'Saatleriniz kaydedildi (bildirim izni tarayıcı ayarlarından açılabilir).' : local.saved)
    );
  };

  return (
    <div className="max-w-5xl mx-auto space-y-6 pb-20">
      {/* 365 Günlük Günün Duası Banner */}
      <div
        className={`rounded-3xl p-6 sm:p-7 border space-y-4 ${
          isSerene
            ? 'bg-[#12372A] border-[#1F5140] text-[#FCFBF7] shadow-lg'
            : 'bg-gradient-to-br from-[#1e1f20] to-[#1a222b] border-[#333538] text-white shadow-xl'
        }`}
      >
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center space-x-2.5">
            <Sun className={`w-5 h-5 ${isSerene ? 'text-[#D8B467]' : 'text-[#8ab4f8]'}`} />
            <div>
              <span
                className={`text-[11px] font-bold uppercase tracking-widest ${
                  isSerene ? 'text-[#D8B467]' : 'text-[#8ab4f8]'
                }`}
              >
                {lang === 'tr' ? <>365 Günlük Dua Programı • {selectedDay}. Gün</> : <>{getUi(lang).navDaily} · {selectedDay}/365</>}
              </span>
              <h2 className="text-xl sm:text-2xl font-extrabold">{lang === 'tr' ? 'Günün Duası' : local.daily}</h2>
            </div>
          </div>

          <div className="flex items-center space-x-2">
            <button
              type="button"
              onClick={() => setSelectedDay((d) => (d <= 1 ? 365 : d - 1))}
              className="p-2 rounded-xl bg-white/10 hover:bg-white/20 transition-colors cursor-pointer"
              title={lang === 'tr' ? 'Önceki Gün' : local.prev}
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => setSelectedDay(todayDay)}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold cursor-pointer ${
                isSerene
                  ? 'bg-[#D8B467] text-[#12372A]'
                  : 'bg-[#8ab4f8] text-slate-950'
              }`}
            >
              {getUi(lang).todayLabel} ({todayDay}/365)
            </button>
            <button
              type="button"
              onClick={() => setSelectedDay((d) => (d >= 365 ? 1 : d + 1))}
              className="p-2 rounded-xl bg-white/10 hover:bg-white/20 transition-colors cursor-pointer"
              title={lang === 'tr' ? 'Sonraki Gün' : local.next}
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        <p className="text-xs opacity-85">
          {lang === 'tr' ? <>Her gün doğrulanmış arşivden farklı bir dua ile maneviyatınızı tazeleyin. Sünnette belirli
          vakitlerde okunması tavsiye edilen sabit sabah-akşam duaları ise değiştirilmeden aşağıda
          ayrıca korunmaktadır.</> : local.intro}
        </p>

        {daily365Dua && (
          <div className="pt-1">
            <DuaCard
              {...daily365Dua}
              isFavorite={favorites.includes(daily365Dua.id)}
              onToggleFavorite={onToggleFavorite}
              onMemorize={onOpenMemorize}
              theme={theme}
              fontScale={fontScale}
            />
          </div>
        )}
      </div>

      {/* Vakit Sekmeleri */}
      <div className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h3 className={`text-xl font-bold ${isSerene ? 'text-[#12372A]' : 'text-white'}`}>
              {lang === 'tr' ? 'Vakitlere Göre Sabit Sünnet Duaları' : local.slots}
            </h3>
            <p className={`text-xs ${isSerene ? 'text-[#4F645A]' : 'text-[#c4c7c5]'}`}>
              {lang === 'tr' ? <>Sabah, öğle, akşam, gece, Cuma, Ramazan, seher ve mübarek geceler için doğrulanmış dualar.</> : local.slotDesc}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap gap-2">
          {DAILY_TIME_SLOTS.map((slot) => {
            const active = activeSlot === slot.id;
            return (
              <button
                key={slot.id}
                type="button"
                onClick={() => setActiveSlot(slot.id)}
                className={`px-3.5 py-2 rounded-2xl text-xs font-bold transition-all border cursor-pointer ${
                  active
                    ? isSerene
                      ? 'bg-[#12372A] text-[#FCFBF7] border-[#12372A]'
                      : 'bg-[#8ab4f8] text-slate-950 border-[#8ab4f8]'
                    : isSerene
                    ? 'bg-[#FCFBF7] text-[#1A2E25] border-[#DDD6C7] hover:border-[#C5A059]'
                    : 'bg-[#1e1f20] text-[#c4c7c5] border-[#333538] hover:border-[#8ab4f8]'
                }`}
              >
                <span className="opacity-75 mr-1.5">{lang==='tr' || slot.id==='sabah' ? slot.timeLabel : null}</span>
                <span>{lang==='tr' ? slot.title : guideText(lang,slot.id).title}</span>
              </button>
            );
          })}
        </div>

        <div
          className={`p-4 rounded-2xl border text-xs ${
            isSerene
              ? 'bg-[#F4F1E8] border-[#E0D8C8] text-[#354B41]'
              : 'bg-[#1e1f20] border-[#333538] text-[#c4c7c5]'
          }`}
        >
          <strong className={isSerene ? 'text-[#12372A]' : 'text-white'}>{lang==='tr' ? currentSlotDef.title : guideText(lang,activeSlot).title}:</strong>{' '}
          {lang==='tr' ? currentSlotDef.description : guideText(lang,activeSlot).description}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {slotDuas.map((dua) => (
            <DuaCard
              key={dua.id}
              {...dua}
              isFavorite={favorites.includes(dua.id)}
              onToggleFavorite={onToggleFavorite}
              onMemorize={onOpenMemorize}
              theme={theme}
              fontScale={fontScale}
            />
          ))}
        </div>
      </div>

      {/* Günlük Hatırlatma Saatleri (PDF Bölüm 08) */}
      <div
        className={`rounded-3xl p-6 border space-y-4 ${
          isSerene
            ? 'bg-[#FCFBF7] border-[#DDD6C7] text-[#1A2E25]'
            : 'bg-[#1e1f20] border-[#333538] text-white'
        }`}
      >
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center space-x-2">
            <Bell className={`w-5 h-5 ${isSerene ? 'text-[#8A611C]' : 'text-[#8ab4f8]'}`} />
            <div>
              <h4 className="font-bold text-base">{lang === 'tr' ? 'Kişisel Dua Hatırlatma Saatlerim' : local.times}</h4>
              <p className={`text-xs ${isSerene ? 'text-[#556B60]' : 'text-[#c4c7c5]'}`}>
                {lang === 'tr' ? 'Bildirim saatlerinizi kendi günlük düzeninize göre belirleyin (yalnızca cihazınızda saklanır).' : local.timeDesc}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={handleEnableBrowserNotif}
            className={`px-4 py-2 rounded-xl text-xs font-bold cursor-pointer ${
              isSerene
                ? 'bg-[#12372A] text-white hover:bg-[#1B4C3A]'
                : 'bg-[#8ab4f8] text-slate-950 hover:bg-[#76a3f7]'
            }`}
          >
            {lang === 'tr' ? 'Saatleri Kaydet & Bildirimi Aç' : local.save}
          </button>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {(
            [
              { key: 'sabah', label: 'Sabah Duası' },
              { key: 'ogle', label: 'Öğle Şükür' },
              { key: 'aksam', label: 'Akşam Duası' },
              { key: 'gece', label: 'Yatmadan Önce' },
            ] as const
          ).map((item) => (
            <label
              key={item.key}
              className={`p-3 rounded-2xl border flex flex-col space-y-1.5 ${
                isSerene ? 'bg-[#F5F2EA] border-[#E0D8C8]' : 'bg-[#131314] border-[#333538]'
              }`}
            >
              <span className="text-xs font-semibold flex items-center space-x-1">
                <Clock className="w-3.5 h-3.5 opacity-70" />
                <span>{lang==='tr' ? item.label : guideText(lang,item.key).title}</span>
              </span>
              <input
                type="time"
                value={reminders[item.key]}
                onChange={(e) =>
                  onUpdateReminders({ ...reminders, [item.key]: e.target.value })
                }
                className={`rounded-lg px-2 py-1 text-sm font-bold border focus:outline-none ${
                  isSerene
                    ? 'bg-white border-[#D4CCB8] text-[#12372A]'
                    : 'bg-[#1e1f20] border-[#444746] text-white'
                }`}
              />
            </label>
          ))}
        </div>
        {notifMsg && <p className="text-xs font-semibold text-emerald-500">{notifMsg}</p>}
      </div>
    </div>
  );
};

// 2. İHTİYACA GÖRE 20 DUA KATEGORİSİ (PDF BÖLÜM 03)
export const Categories20Panel: React.FC<SharedPanelProps & {lang:LanguageCode}> = ({
  lang, allDuas,
  favorites,
  onToggleFavorite,
  onOpenMemorize,
  theme,
  fontScale,
}) => {
  const [selectedSlug, setSelectedSlug] = useState<CategorySlug>('saglik-sifa');
  const isSerene = theme === 'serene';

  const counts = useMemo(() => {
    const map: Record<string, number> = {};
    for (const cat of DUA_CATEGORIES_20) {
      map[cat.slug] = allDuas.filter((d) => d.categories.includes(cat.slug)).length;
    }
    return map;
  }, [allDuas]);

  const activeCategory =
    DUA_CATEGORIES_20.find((c) => c.slug === selectedSlug) || DUA_CATEGORIES_20[0];
  const categoryDuas = useMemo(
    () => allDuas.filter((d) => d.categories.includes(selectedSlug)),
    [allDuas, selectedSlug]
  );

  return (
    <div className="max-w-6xl mx-auto space-y-6 pb-20">
      <div className="border-b pb-4 border-current/10">
        <h2 className={`text-2xl font-bold ${isSerene ? 'text-[#12372A]' : 'text-white'}`}>
          {lang === 'tr' ? 'İhtiyaca Göre 20 Dua Kategorisi' : getUi(lang).navCategories20}
        </h2>
        <p className={`text-xs mt-1 ${isSerene ? 'text-[#4F645A]' : 'text-[#c4c7c5]'}`}>
          {lang==='tr' ? <>Hayatın her anı için tüm doğrulanmış kaynaklardan tekrarsız olarak derlenmiş {allDuas.length} özgün kayıt.</> : <>{panelText(lang).count} · {allDuas.length}</>}
        </p>
      </div>

      {/* 20 Kategori Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-2.5">
        {DUA_CATEGORIES_20.map((cat) => {
          const isActive = cat.slug === selectedSlug;
          return (
            <button
              key={cat.slug}
              type="button"
              onClick={() => setSelectedSlug(cat.slug)}
              className={`text-left p-3.5 rounded-2xl border transition-all cursor-pointer ${
                isActive
                  ? isSerene
                    ? 'bg-[#12372A] text-[#FCFBF7] border-[#12372A] shadow-md'
                    : 'bg-[#8ab4f8] text-slate-950 border-[#8ab4f8] shadow-md'
                  : isSerene
                  ? 'bg-[#FCFBF7] text-[#1A2E25] border-[#DDD6C7] hover:border-[#C5A059]'
                  : 'bg-[#1e1f20] text-[#e3e3e3] border-[#333538] hover:border-[#8ab4f8]'
              }`}
            >
              <div className="flex items-center justify-between gap-1">
                <span className="text-xs font-bold leading-snug">{lang==='tr' ? cat.title : categoryNames[lang][cat.slug]}</span>
                <span
                  className={`text-[10px] font-bold px-1.5 py-0.5 rounded-full shrink-0 ${
                    isActive
                      ? isSerene
                        ? 'bg-[#D8B467] text-[#12372A]'
                        : 'bg-slate-950/20 text-slate-950'
                      : isSerene
                      ? 'bg-[#EFE9DA] text-[#5B523F]'
                      : 'bg-[#2d2f31] text-[#8ab4f8]'
                  }`}
                >
                  {counts[cat.slug] || 0}
                </span>
              </div>
              <p
                className={`text-[10px] mt-1 line-clamp-2 ${
                  isActive ? 'opacity-85' : isSerene ? 'text-[#596D63]' : 'text-[#9aa0a6]'
                }`}
              >
                {categorySubtitle(lang,cat)}
              </p>
            </button>
          );
        })}
      </div>

      {/* Seçili Kategori Duaları */}
      <div className="space-y-4 pt-2">
        <div className="flex items-center justify-between">
          <div>
            <h3 className={`text-xl font-bold ${isSerene ? 'text-[#12372A]' : 'text-white'}`}>
              {lang==='tr' ? activeCategory.title : categoryNames[lang][activeCategory.slug]}
            </h3>
            <p className={`text-xs ${isSerene ? 'text-[#4F645A]' : 'text-[#c4c7c5]'}`}>
              {categorySubtitle(lang,activeCategory)} — {categoryDuas.length} {lang==='tr' ? 'doğrulanmış dua' : panelText(lang).count}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {categoryDuas.map((dua) => (
            <DuaCard
              key={dua.id}
              {...dua}
              isFavorite={favorites.includes(dua.id)}
              onToggleFavorite={onToggleFavorite}
              onMemorize={onOpenMemorize}
              theme={theme}
              fontScale={fontScale}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

interface SavedPersonalProgram {
  id: string;
  title: string;
  createdAt: string;
  topicIds: string[];
  duration: PersonalDuaDuration;
  scope: PersonalDuaScope;
  tone: PersonalDuaTone;
  occasion: PersonalDuaOccasion;
  personNames: string;
  customIntention: string;
}

const TOPIC_GROUP_META: Array<{ id: PersonalTopicGroup; title: string; emoji: string }> = [
  { id: 'saglik', title: 'Sağlık, Korunma & Kalp Ferahlığı', emoji: '🩺' },
  { id: 'maddi', title: 'Rızık, İş, Borç & Eğitim / Sınav', emoji: '💼' },
  { id: 'aile', title: 'Evlilik, Aile, Evlat & Anne-Baba', emoji: '🏡' },
  { id: 'manevi', title: 'Tövbe, İman, Güzel Ahlak & Ümmet', emoji: '🕋' },
];

// 3. KİŞİYE ÖZEL KAPSAMLI DUA STÜDYOSU (24 Konu + 8 Hazır Paket + İsim & Özel Hacet + Esmâ + 3 Kaynak Katmanı + Kayıtlı Programlarım)
export const PersonalDuaProgramPanel: React.FC<
  SharedPanelProps & {
    onSaveToJournal: (title: string, content: string) => void;
    onSendToAi: (prompt: string) => void;
  }
> = ({
  allDuas,
  favorites,
  onToggleFavorite,
  onOpenMemorize,
  theme,
  fontScale,
  onSaveToJournal,
  onSendToAi,
}) => {
  const [selectedTopics, setSelectedTopics] = useState<string[]>(['saglik', 'zenginlik', 'aile', 'huzur']);
  const [duration, setDuration] = useState<PersonalDuaDuration>(7);
  const [scope, setScope] = useState<PersonalDuaScope>('all');
  const [tone, setTone] = useState<PersonalDuaTone>('icten');
  const [occasion, setOccasion] = useState<PersonalDuaOccasion>('hervakit');
  const [personNames, setPersonNames] = useState<string>('');
  const [customIntention, setCustomIntention] = useState<string>('');
  const [rotationSeed, setRotationSeed] = useState<number>(0);
  const [esmaCounter, setEsmaCounter] = useState<Record<string, number>>({});
  const [isPlayingPrayer, setIsPlayingPrayer] = useState<boolean>(false);
  const [copiedPrayer, setCopiedPrayer] = useState<boolean>(false);
  const [savedNotice, setSavedNotice] = useState<boolean>(false);
  const [programSavedNotice, setProgramSavedNotice] = useState<boolean>(false);
  const [savedPrograms, setSavedPrograms] = useState<SavedPersonalProgram[]>(() => {
    try {
      const raw = localStorage.getItem('nur_saved_personal_programs');
      if (raw) return JSON.parse(raw);
    } catch {}
    return [];
  });

  const isSerene = theme === 'serene';

  // Açılışta ve seçimler değiştiğinde canlı kişisel dua akışını otomatik hazır tut
  const plan = useMemo<PersonalDuaPlanResult>(
    () =>
      buildPersonalDuaFlow(allDuas, {
        selectedTopicIds: selectedTopics,
        durationMinutes: duration,
        scope,
        tone,
        occasion,
        personNames,
        customIntention,
        rotationSeed,
      }),
    [allDuas, selectedTopics, duration, scope, tone, occasion, personNames, customIntention, rotationSeed]
  );

  const persistPrograms = (next: SavedPersonalProgram[]) => {
    setSavedPrograms(next);
    try {
      localStorage.setItem('nur_saved_personal_programs', JSON.stringify(next));
    } catch {}
  };

  const toggleTopic = (id: string) => {
    setSelectedTopics((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
    setSavedNotice(false);
  };

  const applyPreset = (presetId: string) => {
    const p = PERSONAL_PROGRAM_PRESETS.find((x) => x.id === presetId);
    if (!p) return;
    setSelectedTopics(p.topicIds);
    setDuration(p.duration);
    setTone(p.tone);
    setOccasion(p.occasion);
    setRotationSeed((s) => s + 1);
    setSavedNotice(false);
  };

  const handleSaveToRoutineList = () => {
    const labelPreview = plan.selectedLabels.slice(0, 2).join(' • ');
    const title = personNames.trim()
      ? `${personNames.trim()} İçin Özel Duam (${duration} dk)`
      : `${labelPreview || 'Kişisel Duam'} (${duration} dk)`;
    const item: SavedPersonalProgram = {
      id: `prog-${Date.now()}`,
      title,
      createdAt: new Date().toLocaleDateString('tr-TR', { day: 'numeric', month: 'short' }),
      topicIds: selectedTopics,
      duration,
      scope,
      tone,
      occasion,
      personNames,
      customIntention,
    };
    persistPrograms([item, ...savedPrograms].slice(0, 12));
    setProgramSavedNotice(true);
    setTimeout(() => setProgramSavedNotice(false), 3000);
  };

  const loadSavedProgram = (p: SavedPersonalProgram) => {
    setSelectedTopics(p.topicIds);
    setDuration(p.duration);
    setScope(p.scope);
    setTone(p.tone);
    setOccasion(p.occasion);
    setPersonNames(p.personNames);
    setCustomIntention(p.customIntention);
    setRotationSeed((s) => s + 1);
  };

  const handleSave = () => {
    const allSourceDuas = [...plan.quranDuas, ...plan.hadithDuas, ...plan.sahabaScholarDuas];
    const content = [
      `Seçilen Konular: ${plan.selectedLabels.join(', ')} (${plan.durationMinutes} dk)`,
      plan.personNames ? `İsmen Dua Edilenler: ${plan.personNames}` : '',
      plan.customIntention ? `Özel Niyet: ${plan.customIntention}` : '',
      '',
      '--- ÖZGÜN TÜRKÇE YAKARIŞ ---',
      plan.originalTurkishPrayer,
      '',
      '--- ÖNERİLEN ESMÂÜ’L-HÜSNÂ ---',
      ...plan.esmaList.map((e) => `• ${e.name} (${e.arabic}) — ${e.meaning} [${e.count}x]`),
      '',
      '--- KAYNAKLI KUR’AN, HADİS & SAHABE DUALARI ---',
      ...allSourceDuas.map((d) => `• ${d.title} (${d.source}): ${d.translation}`),
    ]
      .filter(Boolean)
      .join('\n');
    onSaveToJournal(`Kişisel Duam (${plan.selectedLabels.slice(0, 2).join(', ')})`, content);
    setSavedNotice(true);
  };

  const totalSourceDuasCount =
    plan.quranDuas.length + plan.hadithDuas.length + plan.sahabaScholarDuas.length;

  return (
    <div className="max-w-5xl mx-auto space-y-6 pb-20">
      {/* ÜST STÜDYO KARTI */}
      <div
        className={`rounded-3xl p-5 sm:p-8 border space-y-6 ${
          isSerene
            ? 'bg-[#FCFBF7] border-[#DDD6C7] text-[#1A2E25] shadow-md'
            : 'bg-[#1e1f20] border-[#333538] text-white shadow-xl'
        }`}
      >
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="space-y-1.5 max-w-2xl">
            <span
              className={`inline-flex items-center gap-1.5 text-[11px] font-extrabold px-3 py-1 rounded-full border ${
                isSerene
                  ? 'bg-emerald-50 text-emerald-800 border-emerald-200'
                  : 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30'
              }`}
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>Kişiye Özel Kapsamlı Dua Stüdyosu • 24 Konu • 8 Hazır Paket</span>
            </span>
            <h2 className={`text-2xl sm:text-3xl font-extrabold ${isSerene ? 'text-[#12372A]' : 'text-white'}`}>
              Sana ve Sevdiklerine Özel Dua Programını Oluştur
            </h2>
            <p className={`text-xs sm:text-sm ${isSerene ? 'text-[#546B60]' : 'text-[#c4c7c5]'}`}>
              İster tek tıkla hazır paket seç, ister 24 konudan dilediğini işaretle; sevdiklerinin ismini ve kalbindeki özel cümleyi ekle. Sana özel yakarış, Esmâü’l-Hüsnâ, Kur’an ayetleri, Peygamberimiz’in (s.a.v.) hadisleri ve Sahabe/Âlim duaları eksiksiz hazırlansın.
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setSelectedTopics([])}
              className="px-3 py-1.5 rounded-xl text-xs font-bold border border-current/15 hover:bg-current/10 cursor-pointer"
            >
              Seçimi Temizle ({selectedTopics.length})
            </button>
          </div>
        </div>

        {/* KAYITLI KİŞİSEL PROGRAMLARIM (Varsa Göster) */}
        {savedPrograms.length > 0 && (
          <div
            className={`rounded-2xl p-4 border space-y-2.5 ${
              isSerene ? 'bg-[#F4F8F5] border-[#CDE0D3]' : 'bg-[#131314] border-[#333538]'
            }`}
          >
            <div className="text-xs font-extrabold flex items-center gap-1.5">
              <span>📌 Kayıtlı Kişisel Dua Programlarım ({savedPrograms.length})</span>
            </div>
            <div className="flex flex-wrap gap-2">
              {savedPrograms.map((sp) => (
                <div
                  key={sp.id}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border text-xs font-bold ${
                    isSerene ? 'bg-white border-[#D6E4DA]' : 'bg-[#1e1f20] border-[#444746]'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => loadSavedProgram(sp)}
                    className="cursor-pointer hover:underline text-left"
                  >
                    {sp.title}
                  </button>
                  <button
                    type="button"
                    onClick={() => persistPrograms(savedPrograms.filter((x) => x.id !== sp.id))}
                    className="opacity-60 hover:opacity-100 text-rose-500 cursor-pointer ml-1"
                    title="Sil"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* 1. 8 TEK TIK HAZIR DUA PAKETİ */}
        <div className="space-y-2.5">
          <h3 className="text-xs font-extrabold uppercase tracking-wider opacity-80">
            1. Hızlı Başlangıç — Hazır Dua Paketleri (Tek Tıkla Yükle)
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
            {PERSONAL_PROGRAM_PRESETS.map((preset) => (
              <button
                key={preset.id}
                type="button"
                onClick={() => applyPreset(preset.id)}
                className={`p-3.5 rounded-2xl border text-left transition-all cursor-pointer hover:scale-[1.01] ${
                  isSerene
                    ? 'bg-white border-[#DDD6C7] hover:border-[#14533C] text-[#1A2E25]'
                    : 'bg-[#131314] border-[#333538] hover:border-[#8ab4f8] text-white'
                }`}
              >
                <div className="text-sm font-extrabold flex items-center gap-1.5">
                  <span>{preset.emoji}</span>
                  <span className="leading-snug">{preset.title}</span>
                </div>
                <p className="text-[11px] opacity-75 mt-1 leading-snug">{preset.description}</p>
              </button>
            ))}
          </div>
        </div>

        {/* 2. 4 GRUP ALTINDA 24 ZENGİN NİYET KONUSU */}
        <div className="space-y-4">
          <h3 className="text-xs font-extrabold uppercase tracking-wider opacity-80">
            2. Dua Konularını Seç (İstediğin Kadar İşaretleyebilirsin — 24 Konu)
          </h3>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            {TOPIC_GROUP_META.map((grp) => {
              const groupItems = PERSONAL_DUA_TOPICS.filter((t) => t.group === grp.id);
              return (
                <div
                  key={grp.id}
                  className={`rounded-2xl p-4 border space-y-2.5 ${
                    isSerene ? 'bg-[#F6F3EB] border-[#E4DDD0]' : 'bg-[#151617] border-[#2d2f31]'
                  }`}
                >
                  <div className="text-xs font-extrabold flex items-center gap-1.5">
                    <span>{grp.emoji}</span>
                    <span>{grp.title}</span>
                  </div>
                  <div className="space-y-2">
                    {groupItems.map((topic) => {
                      const checked = selectedTopics.includes(topic.id);
                      return (
                        <button
                          key={topic.id}
                          type="button"
                          onClick={() => toggleTopic(topic.id)}
                          className={`w-full flex items-start space-x-2.5 p-2.5 rounded-xl border text-left transition-all cursor-pointer ${
                            checked
                              ? isSerene
                                ? 'bg-[#E9F3EC] border-[#14533C] text-[#12372A]'
                                : 'bg-[#8ab4f8]/15 border-[#8ab4f8] text-white'
                              : isSerene
                              ? 'bg-white border-[#DDD6C7] text-[#304239] hover:border-[#C5A059]'
                              : 'bg-[#1e1f20] border-[#333538] text-[#c4c7c5] hover:border-[#55595e]'
                          }`}
                        >
                          <div
                            className={`w-4 h-4 mt-0.5 rounded flex items-center justify-center border shrink-0 ${
                              checked
                                ? isSerene
                                  ? 'bg-[#14533C] border-[#14533C] text-white'
                                  : 'bg-[#8ab4f8] border-[#8ab4f8] text-slate-950'
                                : isSerene
                                ? 'border-[#BFB7A6]'
                                : 'border-[#55595e]'
                            }`}
                          >
                            {checked && <Check className="w-3 h-3" />}
                          </div>
                          <div className="min-w-0">
                            <div className="text-xs font-bold leading-snug">
                              {topic.icon} {topic.label}
                            </div>
                            <div className="text-[10px] opacity-70 leading-snug mt-0.5">{topic.subtitle}</div>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* 3. DERİN KİŞİSELLEŞTİRME: İSİM, ÖZEL HACET CÜMLESİ, SÜRE, KİMİN İÇİN, ÜSLUP & VAKİT */}
        <div
          className={`rounded-2xl p-4 sm:p-5 border space-y-4 ${
            isSerene ? 'bg-white border-[#E2DACB]' : 'bg-[#131314] border-[#333538]'
          }`}
        >
          <h3 className="text-xs font-extrabold uppercase tracking-wider opacity-80">
            3. Duanı Tamamen Kendine Özel Kıl (İsim, Özel Dilek, Üslup ve Süre)
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="text-xs font-bold block">
                İsmen Dua Etmek İstediğin Kişiler (İsteğe Bağlı)
              </label>
              <input
                type="text"
                value={personNames}
                onChange={(e) => setPersonNames(e.target.value)}
                placeholder="Örn: Annem Fatma, babam Ahmet, oğlum Yusuf..."
                className={`w-full rounded-xl px-3.5 py-2.5 text-xs border focus:outline-none ${
                  isSerene
                    ? 'bg-[#FCFBF7] border-[#D4CCB8] text-[#12372A]'
                    : 'bg-[#1e1f20] border-[#444746] text-white placeholder-[#8e949a]'
                }`}
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-bold block">
                Kalbindeki Özel Hacet / Cümle (Doğrudan Duana Eklenir)
              </label>
              <input
                type="text"
                value={customIntention}
                onChange={(e) => setCustomIntention(e.target.value)}
                placeholder="Örn: Hayırlı bir evlilik, bu haftaki mülakatım, evimizin bereketi..."
                className={`w-full rounded-xl px-3.5 py-2.5 text-xs border focus:outline-none ${
                  isSerene
                    ? 'bg-[#FCFBF7] border-[#D4CCB8] text-[#12372A]'
                    : 'bg-[#1e1f20] border-[#444746] text-white placeholder-[#8e949a]'
                }`}
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 pt-1">
            {/* Süre */}
            <div className="space-y-1.5">
              <label className="text-xs font-bold block">Program Genişliği</label>
              <select
                value={duration}
                onChange={(e) => setDuration(Number(e.target.value) as PersonalDuaDuration)}
                className={`w-full rounded-xl px-3 py-2 text-xs font-bold border ${
                  isSerene ? 'bg-[#FCFBF7] border-[#D4CCB8]' : 'bg-[#1e1f20] border-[#444746] text-white'
                }`}
              >
                <option value={3}>3 dk — Özlü (5 Kaynaklı Dua)</option>
                <option value={7}>7 dk — Dengeli (9 Kaynaklı Dua)</option>
                <option value={15}>15 dk — Geniş (15 Kaynaklı Dua)</option>
                <option value={30}>30 dk — Çok Kapsamlı (24 Dua)</option>
              </select>
            </div>

            {/* Kimin İçin */}
            <div className="space-y-1.5">
              <label className="text-xs font-bold block">Kimin İçin?</label>
              <select
                value={scope}
                onChange={(e) => setScope(e.target.value as PersonalDuaScope)}
                className={`w-full rounded-xl px-3 py-2 text-xs font-bold border ${
                  isSerene ? 'bg-[#FCFBF7] border-[#D4CCB8]' : 'bg-[#1e1f20] border-[#444746] text-white'
                }`}
              >
                <option value="self">Yalnızca Kendim İçin</option>
                <option value="family">Kendim &amp; Ailem İçin</option>
                <option value="parents">Anne ve Babam İçin</option>
                <option value="children">Eşim &amp; Evlatlarım İçin</option>
                <option value="named">İsmini Yazdığım Sevdiklerim İçin</option>
                <option value="all">Kendim, Ailem ve Tüm Müminler İçin</option>
              </select>
            </div>

            {/* Üslup / Ton */}
            <div className="space-y-1.5">
              <label className="text-xs font-bold block">Dua Üslubu / Tonu</label>
              <select
                value={tone}
                onChange={(e) => setTone(e.target.value as PersonalDuaTone)}
                className={`w-full rounded-xl px-3 py-2 text-xs font-bold border ${
                  isSerene ? 'bg-[#FCFBF7] border-[#D4CCB8]' : 'bg-[#1e1f20] border-[#444746] text-white'
                }`}
              >
                <option value="icten">İçten &amp; Gözyaşlı Yakarış</option>
                <option value="huzur">Huzurlu &amp; Tevekkül Dolu</option>
                <option value="umut">Umut &amp; İnşirah Veren</option>
                <option value="sukur">Şükür &amp; Hamd Ağırlıklı</option>
              </select>
            </div>

            {/* Vakit */}
            <div className="space-y-1.5">
              <label className="text-xs font-bold block">Okuma Vakti</label>
              <select
                value={occasion}
                onChange={(e) => setOccasion(e.target.value as PersonalDuaOccasion)}
                className={`w-full rounded-xl px-3 py-2 text-xs font-bold border ${
                  isSerene ? 'bg-[#FCFBF7] border-[#D4CCB8]' : 'bg-[#1e1f20] border-[#444746] text-white'
                }`}
              >
                <option value="hervakit">Her Vakit Okunabilir</option>
                <option value="sabah">Sabah &amp; Güne Başlarken</option>
                <option value="namaz">Farz Namaz Sonrası</option>
                <option value="seher">Gece / Seher &amp; Teheccüd</option>
                <option value="cuma">Cuma &amp; Mübarek Gece</option>
              </select>
            </div>
          </div>
        </div>

        {/* AKSİYON DÜĞMELERİ */}
        <div className="flex flex-wrap items-center gap-2.5 pt-1">
          <button
            type="button"
            onClick={() => setRotationSeed((s) => s + 1)}
            className={`py-3 px-5 rounded-2xl font-extrabold text-xs sm:text-sm inline-flex items-center gap-2 cursor-pointer shadow transition-all ${
              isSerene
                ? 'bg-[#12372A] hover:bg-[#1B4B39] text-[#FCFBF7]'
                : 'bg-[#8ab4f8] hover:bg-[#76a3f7] text-slate-950'
            }`}
          >
            <RotateCcw className="w-4 h-4" />
            <span>Farklı Kaynaklı Dualarla Yenile ({totalSourceDuasCount} Dua)</span>
          </button>

          <button
            type="button"
            onClick={handleSaveToRoutineList}
            className="py-3 px-4 rounded-2xl font-extrabold text-xs bg-emerald-600 hover:bg-emerald-500 text-white inline-flex items-center gap-1.5 cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            <span>{programSavedNotice ? 'Programlarım’a Eklendi ✓' : 'Programlarım’a Kaydet'}</span>
          </button>

          <button
            type="button"
            onClick={() => {
              const labels = plan.selectedLabels.join(', ');
              const extraName = personNames.trim() ? ` İsmen: ${personNames.trim()}.` : '';
              const extraWish = customIntention.trim() ? ` Özel hacetim: ${customIntention.trim()}.` : '';
              onSendToAi(
                `Şu konularda (${labels}), yaklaşık ${duration} dakikalık çok kapsamlı ve gönülden bir dua hazırla.${extraName}${extraWish}`
              );
            }}
            className={`py-3 px-4 rounded-2xl font-extrabold text-xs inline-flex items-center gap-1.5 border cursor-pointer ${
              isSerene
                ? 'bg-[#F5EBD6] border-[#D8B467] text-[#12372A] hover:bg-[#ECDDBB]'
                : 'bg-[#282a2c] border-[#444746] text-[#8ab4f8] hover:bg-[#333538]'
            }`}
          >
            <Sparkles className="w-4 h-4" />
            <span>AI Dua Asistanı ile Daha da Derinleştir</span>
          </button>
        </div>
      </div>

      {/* CANLI OLUŞTURULAN 5 BÖLÜMLÜ KİŞİSEL DUA REHBERİ */}
      <div className="space-y-6 animate-fadeIn">
        {/* KISA DUA ADABI REHBERİ */}
        <div
          className={`rounded-2xl p-4 border text-xs space-y-1.5 ${
            isSerene ? 'bg-[#F4FAF6] border-[#C8DEC9] text-[#143326]' : 'bg-[#16241f] border-emerald-500/30 text-emerald-100'
          }`}
        >
          <div className="font-extrabold">🤲 Kişisel Dua Akışı Nasıl Okunur?</div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-1.5 opacity-90">
            {plan.adabSteps.map((st, idx) => (
              <div key={idx}>{st}</div>
            ))}
          </div>
        </div>

        {/* BÖLÜM 1: SANA ÖZEL GENİŞ TÜRKÇE YAKARIŞ KARTI */}
        <div
          className={`rounded-3xl p-6 sm:p-7 border space-y-4 ${
            isSerene
              ? 'bg-[#FCFBF7] border-[#C5A059] text-[#1A2E25]'
              : 'bg-[#1e1f20] border-[#8ab4f8]/40 text-white'
          }`}
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="space-y-1">
              <div className="flex flex-wrap items-center gap-2">
                <span
                  className={`text-[11px] font-bold px-3 py-1 rounded-full border ${
                    isSerene
                      ? 'bg-[#F7ECEC] text-[#8B3A3A] border-[#E2C2C2]'
                      : SOURCE_KIND_LABELS.original.badgeClass
                  }`}
                >
                  1. Sana Özel Türkçe Yakarış (Ayet/Hadis Metni Değildir)
                </span>
                <span className="text-xs font-semibold opacity-75">
                  {plan.durationMinutes} dk • {plan.selectedLabels.length} Niyet Başlığı
                </span>
              </div>
              <div className="text-xs opacity-75">
                Seçilen Konular: <strong>{plan.selectedLabels.join(' • ')}</strong>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  if (isPlayingPrayer) {
                    stopAllAudio();
                    setIsPlayingPrayer(false);
                    return;
                  }
                  setIsPlayingPrayer(true);
                  playDuaAudio({
                    mode: 'tr',
                    text: plan.originalTurkishPrayer,
                    cacheable: false,
                    onEnd: () => setIsPlayingPrayer(false),
                  });
                }}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold flex items-center space-x-1.5 cursor-pointer ${
                  isPlayingPrayer
                    ? 'bg-emerald-600 text-white'
                    : isSerene
                    ? 'bg-[#EFECE3] text-[#12372A]'
                    : 'bg-[#282a2c] text-[#e3e3e3]'
                }`}
              >
                <Volume2 className="w-3.5 h-3.5" />
                <span>{isPlayingPrayer ? 'Durdur' : 'İnsan Sesiyle Dinle'}</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  navigator.clipboard.writeText(plan.originalTurkishPrayer);
                  setCopiedPrayer(true);
                  setTimeout(() => setCopiedPrayer(false), 2500);
                }}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold flex items-center space-x-1 cursor-pointer border ${
                  isSerene ? 'bg-white border-[#DDD6C7]' : 'bg-[#131314] border-[#444746]'
                }`}
              >
                <Copy className="w-3.5 h-3.5" />
                <span>{copiedPrayer ? 'Kopyalandı ✓' : 'Kopyala'}</span>
              </button>

              <button
                type="button"
                onClick={handleSave}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold flex items-center space-x-1 cursor-pointer ${
                  isSerene ? 'bg-[#12372A] text-white' : 'bg-[#8ab4f8] text-slate-950'
                }`}
              >
                <NotebookPen className="w-3.5 h-3.5" />
                <span>{savedNotice ? 'Deftere Kaydedildi ✓' : 'Defterime Kaydet'}</span>
              </button>

              <button
                type="button"
                onClick={() =>
                  openWhatsAppShare({
                    title: `Kişisel Duam (${plan.selectedLabels.slice(0, 3).join(', ')})`,
                    translation: plan.originalTurkishPrayer,
                    source: 'Özgün Türkçe Dua',
                  })
                }
                className="px-3 py-1.5 rounded-xl text-xs font-bold bg-emerald-600 text-white flex items-center space-x-1 cursor-pointer"
              >
                <Share2 className="w-3.5 h-3.5" />
                <span>Paylaş</span>
              </button>
            </div>
          </div>

          <div
            className={`whitespace-pre-line leading-relaxed pt-1 ${
              fontScale === 'xl'
                ? 'text-lg'
                : fontScale === 'lg'
                ? 'text-base'
                : 'text-sm'
            }`}
          >
            {plan.originalTurkishPrayer}
          </div>
        </div>

        {/* BÖLÜM 2: SEÇİLEN KONULARA ÖZEL ESMÂÜ'L-HÜSNÂ & CANLI ZİKİR SAYACI */}
        {plan.esmaList.length > 0 && (
          <div
            className={`rounded-3xl p-5 sm:p-6 border space-y-3.5 ${
              isSerene ? 'bg-[#FCFBF7] border-[#DDD6C7] text-[#1A2E25]' : 'bg-[#1e1f20] border-[#333538] text-white'
            }`}
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h3 className="text-base sm:text-lg font-extrabold">
                  2. Niyetlerine Uygun Esmâü’l-Hüsnâ &amp; Zikirler ({plan.esmaList.length})
                </h3>
                <p className="text-xs opacity-75">
                  Duana başlamadan önce Allah’ın bu güzel isimleriyle zikir edip gönlünü hazırlayabilirsin.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
              {plan.esmaList.map((e) => (
                <div
                  key={e.name}
                  className={`p-3.5 rounded-2xl border text-left ${
                    isSerene
                      ? 'bg-white border-[#E4DDD0]'
                      : 'bg-[#131314] border-[#333538]'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-extrabold">{e.name}</span>
                    <span className="font-arabic text-base font-bold text-emerald-600 dark:text-emerald-300">
                      {e.arabic}
                    </span>
                  </div>
                  <div className="text-[11px] opacity-75 mt-1">{e.meaning}</div>
                  <div className="mt-2 text-[11px] font-bold text-emerald-600 dark:text-emerald-300">
                    Tavsiye: {e.count} defa
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* BÖLÜM 3: KUR'AN-I KERİM DUALARI */}
        {plan.quranDuas.length > 0 && (
          <div className="space-y-3">
            <h3 className={`text-lg font-extrabold ${isSerene ? 'text-[#12372A]' : 'text-white'}`}>
              3. Seçtiğin Konulara Uygun Kur’an-ı Kerim Ayet Duaları ({plan.quranDuas.length})
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {plan.quranDuas.map((dua) => (
                <DuaCard
                  key={dua.id}
                  {...dua}
                  isFavorite={favorites.includes(dua.id)}
                  onToggleFavorite={onToggleFavorite}
                  onMemorize={onOpenMemorize}
                  theme={theme}
                  fontScale={fontScale}
                />
              ))}
            </div>
          </div>
        )}

        {/* BÖLÜM 4: PEYGAMBER EFENDİMİZ'İN (S.A.V.) SAHİH HADİS DUALARI */}
        {plan.hadithDuas.length > 0 && (
          <div className="space-y-3">
            <h3 className={`text-lg font-extrabold ${isSerene ? 'text-[#12372A]' : 'text-white'}`}>
              4. Peygamber Efendimiz’in (s.a.v.) Sahih Hadis Duaları ({plan.hadithDuas.length})
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {plan.hadithDuas.map((dua) => (
                <DuaCard
                  key={dua.id}
                  {...dua}
                  isFavorite={favorites.includes(dua.id)}
                  onToggleFavorite={onToggleFavorite}
                  onMemorize={onOpenMemorize}
                  theme={theme}
                  fontScale={fontScale}
                />
              ))}
            </div>
          </div>
        )}

        {/* BÖLÜM 5: BÜYÜK SAHABELER VE İSLAM ÂLİMLERİNİN DUALARI */}
        {plan.sahabaScholarDuas.length > 0 && (
          <div className="space-y-3">
            <h3 className={`text-lg font-extrabold ${isSerene ? 'text-[#12372A]' : 'text-white'}`}>
              5. Büyük Sahabeler ve İslam Âlimlerinin Duaları ({plan.sahabaScholarDuas.length})
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {plan.sahabaScholarDuas.map((dua) => (
                <DuaCard
                  key={dua.id}
                  {...dua}
                  isFavorite={favorites.includes(dua.id)}
                  onToggleFavorite={onToggleFavorite}
                  onMemorize={onOpenMemorize}
                  theme={theme}
                  fontScale={fontScale}
                />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

// 4. 9 ADIMLI REHBERLİ DUA SİSTEMİ (PDF BÖLÜM 07)
export const GuidedDuaPanel: React.FC<{
  theme: AppTheme;
  fontScale: FontScale;
}> = ({ theme, fontScale }) => {
  const [stepIdx, setStepIdx] = useState<number>(0);
  const [personalWish, setPersonalWish] = useState<string>('');
  const [completed, setCompleted] = useState<boolean>(false);

  const isSerene = theme === 'serene';
  const step = GUIDED_DUA_STEPS[stepIdx];

  return (
    <div className="max-w-3xl mx-auto space-y-6 pb-20">
      <div className="space-y-2">
        <h2 className={`text-2xl font-bold ${isSerene ? 'text-[#12372A]' : 'text-white'}`}>
          Rehberli Dua Sistemi (9 Adım)
        </h2>
        <p className={`text-xs ${isSerene ? 'text-[#4F645A]' : 'text-[#c4c7c5]'}`}>
          Dua ederken ne söyleyeceğini toparlamakta zorlananlar için dua adabından yararlanılarak hazırlanmış
          adım adım rehberdir. <strong>Duanın geçerli olması için zorunlu bir sıra değildir</strong>; Allah’a her
          an, her şekilde içtenlikle yönelinebilir.
        </p>
      </div>

      {/* Adım Göstergesi */}
      <div className="grid grid-cols-3 sm:grid-cols-9 gap-1.5">
        {GUIDED_DUA_STEPS.map((s, idx) => (
          <button
            key={s.stepNumber}
            type="button"
            onClick={() => {
              setStepIdx(idx);
              setCompleted(false);
            }}
            className={`py-2 rounded-xl text-xs font-bold transition-all border cursor-pointer ${
              idx === stepIdx
                ? isSerene
                  ? 'bg-[#12372A] text-[#FCFBF7] border-[#12372A]'
                  : 'bg-[#8ab4f8] text-slate-950 border-[#8ab4f8]'
                : idx < stepIdx
                ? isSerene
                  ? 'bg-[#E5F2EA] text-[#14533C] border-[#BBD9C6]'
                  : 'bg-emerald-500/20 text-emerald-300 border-emerald-500/30'
                : isSerene
                ? 'bg-[#FCFBF7] text-[#5C6F65] border-[#DDD6C7]'
                : 'bg-[#1e1f20] text-[#9aa0a6] border-[#333538]'
            }`}
          >
            {s.stepNumber}
          </button>
        ))}
      </div>

      {/* Aktif Adım Kartı */}
      {!completed ? (
        <div
          className={`rounded-3xl p-6 sm:p-8 border space-y-5 ${
            isSerene
              ? 'bg-[#FCFBF7] border-[#DDD6C7] text-[#1A2E25] shadow-md'
              : 'bg-[#1e1f20] border-[#333538] text-white shadow-xl'
          }`}
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span
              className={`text-xs font-bold px-3 py-1 rounded-full ${
                isSerene ? 'bg-[#EFE9DA] text-[#8A611C]' : 'bg-[#282a2c] text-[#8ab4f8]'
              }`}
            >
              Adım {step.stepNumber} / {GUIDED_DUA_STEPS.length}
            </span>
            <span
              className={`text-[11px] font-bold px-2.5 py-1 rounded-full border ${
                SOURCE_KIND_LABELS[step.sourceKind].badgeClass
              }`}
            >
              {SOURCE_KIND_LABELS[step.sourceKind].label} • {step.source}
            </span>
          </div>

          <div>
            <h3 className={`text-xl sm:text-2xl font-extrabold ${isSerene ? 'text-[#12372A]' : 'text-white'}`}>
              {step.title}
            </h3>
            <p className={`text-xs mt-1 ${isSerene ? 'text-[#556B60]' : 'text-[#c4c7c5]'}`}>
              {step.subtitle}
            </p>
          </div>

          {step.arabicText && (
            <div
              dir="rtl"
              className={`font-arabic text-right px-3 py-2 rounded-xl border leading-[1.75] ${
                fontScale === 'xl' ? 'text-[19px]' : fontScale === 'lg' ? 'text-[17px]' : 'text-[15px]'
              } ${
                isSerene
                  ? 'bg-[#EFF5F0] border-[#D3E3D8] text-[#12372A]'
                  : 'bg-[#131314] border-[#333538] text-[#8ab4f8]'
              }`}
            >
              {step.arabicText}
            </div>
          )}

          {step.transliteration && (
            <p className={`italic text-sm ${isSerene ? 'text-[#394E44]' : 'text-[#c4c7c5]'}`}>
              {step.transliteration}
            </p>
          )}

          <p
            className={`leading-relaxed ${
              fontScale === 'xl' ? 'text-lg' : fontScale === 'lg' ? 'text-base' : 'text-sm'
            }`}
          >
            {step.turkishText}
          </p>

          {/* 5. Adımda kullanıcı kendi niyetini ekleyebilir */}
          {step.stepNumber === 5 && (
            <div className="space-y-1.5">
              <label className="text-xs font-bold block">
                Kendi özel niyetinizi buraya yazabilirsiniz (isteğe bağlı, sadece bu ekranda kalır):
              </label>
              <textarea
                rows={3}
                value={personalWish}
                onChange={(e) => setPersonalWish(e.target.value)}
                placeholder="Örn: Allah’ım, yeni işimde bereket ve kolaylık ver; kalbime huzur nasip eyle..."
                className={`w-full rounded-2xl p-3.5 text-sm border focus:outline-none ${
                  isSerene
                    ? 'bg-white border-[#D4CCB8] text-[#12372A]'
                    : 'bg-[#131314] border-[#444746] text-white'
                }`}
              />
            </div>
          )}

          <div
            className={`p-3.5 rounded-2xl text-xs border ${
              isSerene
                ? 'bg-[#F5F2EA] border-[#E0D8C8] text-[#45564E]'
                : 'bg-[#131314] border-[#333538] text-[#c4c7c5]'
            }`}
          >
            <strong>Dua Adabı Notu:</strong> {step.tip}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
            <div className="flex flex-wrap items-center gap-2 min-w-0 max-w-full">
              <button
                type="button"
                disabled={stepIdx === 0}
                onClick={() => setStepIdx((i) => Math.max(0, i - 1))}
                className={`px-4 py-2 rounded-xl text-xs font-bold disabled:opacity-40 cursor-pointer ${
                  isSerene ? 'bg-[#EFECE3] text-[#12372A]' : 'bg-[#282a2c] text-white'
                }`}
              >
                ← Önceki Adım
              </button>
              <button
                type="button"
                onClick={() =>
                  playDuaAudio({
                    duaId: `guided-${step.stepNumber}`,
                    mode: step.arabicText ? 'ar' : 'tr',
                    text: step.arabicText || `${step.title}. ${step.turkishText}`,
                    source: step.source,
                  })
                }
                className={`px-3.5 py-2 rounded-xl text-xs font-bold flex items-center space-x-1 cursor-pointer ${
                  isSerene ? 'bg-[#EFECE3] text-[#12372A]' : 'bg-[#282a2c] text-[#c4c7c5]'
                }`}
              >
                <Volume2 className="w-3.5 h-3.5" />
                <span>{step.arabicText ? 'Arapça Dinle' : 'Türkçe Dinle'}</span>
              </button>
              {step.arabicText && (
                <button
                  type="button"
                  onClick={() =>
                    playDuaAudio({
                      duaId: `guided-${step.stepNumber}`,
                      mode: 'tr',
                      text: `${step.title}. ${step.turkishText}`,
                    })
                  }
                  className={`px-3 py-2 rounded-xl text-xs font-bold flex items-center space-x-1 cursor-pointer ${
                    isSerene ? 'bg-[#EFECE3] text-[#12372A]' : 'bg-[#282a2c] text-[#c4c7c5]'
                  }`}
                >
                  <Volume2 className="w-3.5 h-3.5" />
                  <span>TR Dinle</span>
                </button>
              )}
              <button
                type="button"
                onClick={() =>
                  openWhatsAppShare({
                    title: `Rehberli Dua (${step.stepNumber}. Adım): ${step.title}`,
                    arabicText: step.arabicText,
                    transliteration: step.transliteration,
                    translation: step.turkishText,
                    source: step.source,
                  })
                }
                className="px-3 py-2 rounded-xl text-xs font-bold bg-emerald-600 text-white flex items-center space-x-1 cursor-pointer"
              >
                <Share2 className="w-3.5 h-3.5" />
                <span>WhatsApp</span>
              </button>
            </div>

            {stepIdx < GUIDED_DUA_STEPS.length - 1 ? (
              <button
                type="button"
                onClick={() => {
                  stopAllAudio();
                  setStepIdx((i) => i + 1);
                }}
                className={`px-5 py-2.5 rounded-xl text-xs font-bold cursor-pointer ${
                  isSerene ? 'bg-[#12372A] text-white' : 'bg-[#8ab4f8] text-slate-950'
                }`}
              >
                Sonraki Adım →
              </button>
            ) : (
              <button
                type="button"
                onClick={() => {
                  stopAllAudio();
                  setCompleted(true);
                }}
                className="px-5 py-2.5 rounded-xl text-xs font-bold bg-emerald-600 text-white cursor-pointer"
              >
                Âmin — Duayı Tamamla
              </button>
            )}
          </div>
        </div>
      ) : (
        <div
          className={`rounded-3xl p-8 border text-center space-y-4 ${
            isSerene
              ? 'bg-[#FCFBF7] border-[#C5A059] text-[#12372A]'
              : 'bg-[#1e1f20] border-emerald-500/40 text-white'
          }`}
        >
          <CheckCircle2 className="w-12 h-12 text-emerald-500 mx-auto" />
          <h3 className="text-2xl font-extrabold">Allah Dualarınızı Kabul Eylesin — Âmin</h3>
          <p className={`text-sm max-w-lg mx-auto ${isSerene ? 'text-[#4F645A]' : 'text-[#c4c7c5]'}`}>
            9 adımlı rehberli duanızı tamamladınız. Rabbimiz kalbinizden geçen tüm hayırlı niyetleri
            rahmetiyle kabul buyursun.
          </p>
          {personalWish && (
            <div
              className={`p-4 rounded-2xl text-xs text-left max-w-lg mx-auto border ${
                isSerene ? 'bg-[#F5F2EA] border-[#E0D8C8]' : 'bg-[#131314] border-[#333538]'
              }`}
            >
              <strong>Özel Niyetiniz:</strong> {personalWish}
            </div>
          )}
          <button
            type="button"
            onClick={() => {
              setStepIdx(0);
              setCompleted(false);
            }}
            className={`px-5 py-2.5 rounded-xl text-xs font-bold cursor-pointer ${
              isSerene ? 'bg-[#12372A] text-white' : 'bg-[#8ab4f8] text-slate-950'
            }`}
          >
            Baştan Tekrar Başla
          </button>
        </div>
      )}
    </div>
  );
};

// 5. HANEFİ MEZHEBİ İBADET & İLMİHAL REHBERİ (PDF BÖLÜM 10)
export const HanefiGuidePanel: React.FC<SharedPanelProps> = ({
  rawById,
  favorites,
  onToggleFavorite,
  onOpenMemorize,
  theme,
  fontScale,
}) => {
  const lang = React.useContext(LanguageContext);
  const local = panelText(lang);
  const [selectedId, setSelectedId] = useState<string>('kunut');
  const isSerene = theme === 'serene';

  const section =
    HANEFI_GUIDE_SECTIONS.find((s) => s.id === selectedId) || HANEFI_GUIDE_SECTIONS[0];
  const sectionDuas = useMemo(
    () => resolveDuasByIds(section.linkedDuaIds, rawById),
    [section, rawById]
  );

  return (
    <div className="max-w-5xl mx-auto space-y-6 pb-20">
      <div className="space-y-1 border-b pb-4 border-current/10">
        <div className="flex items-center space-x-2">
          <ShieldCheck className={`w-6 h-6 ${isSerene ? 'text-[#14533C]' : 'text-amber-400'}`} />
          <h2 className={`text-2xl font-bold ${isSerene ? 'text-[#12372A]' : 'text-white'}`}>
            {lang==='tr' ? 'İbadet & Namaz Duaları Rehberi' : getUi(lang).navIbadetDuas}
          </h2>
        </div>
        <p className={`text-xs ${isSerene ? 'text-[#4F645A]' : 'text-[#c4c7c5]'}`}>
          {lang === 'tr' ? <>Diyanet İşleri Başkanlığı ve sahih sünnet kaynaklarına uygun bütün Kunut, namaza başlama, namaz içi,
          tesbihat, abdest, istihare, cenaze, hac-umre ve Ramazan duaları bir arada.</> : local.guide}
        </p>
      </div>

      {/* Konu Sekmeleri */}
      <div className="flex flex-wrap gap-2">
        {HANEFI_GUIDE_SECTIONS.map((sec) => (
          <button
            key={sec.id} data-guide-id={sec.id}
            type="button"
            onClick={() => setSelectedId(sec.id)}
            className={`px-3.5 py-2 rounded-2xl text-xs font-bold border transition-all cursor-pointer ${
              selectedId === sec.id
                ? isSerene
                  ? 'bg-[#12372A] text-[#FCFBF7] border-[#12372A]'
                  : 'bg-amber-400 text-slate-950 border-amber-400'
                : isSerene
                ? 'bg-[#FCFBF7] text-[#1A2E25] border-[#DDD6C7] hover:border-[#C5A059]'
                : 'bg-[#1e1f20] text-[#c4c7c5] border-[#333538] hover:border-amber-400/60'
            }`}
          >
            {lang==='tr' ? sec.title : guideText(lang,sec.id).title}
          </button>
        ))}
      </div>

      {/* Fıkhi Uygulama Özeti */}
      <div
        className={`rounded-3xl p-6 border space-y-3 ${
          isSerene
            ? 'bg-[#F8F4EA] border-[#DFD4BC] text-[#1A2E25]'
            : 'bg-[#1e1f20] border-amber-500/30 text-[#e3e3e3]'
        }`}
      >
        <h3 className={`text-lg font-extrabold ${isSerene ? 'text-[#12372A]' : 'text-amber-300'}`}>
          {lang==='tr' ? section.title : guideText(lang,section.id).title}
        </h3>
        <p className="text-sm font-medium">{lang==='tr' ? section.summary : guideText(lang,section.id).description}</p>
        <ul data-guide-details={section.id} className="space-y-1.5 text-xs list-disc ps-5 opacity-90">
          {(lang === 'tr' ? section.details : prayerSettings(lang).sections[section.id as keyof ReturnType<typeof prayerSettings>['sections']]).map((d, idx) => (
            <li key={idx}>{d}</li>
          ))}
        </ul>
      </div>

      {/* İlgili Dualar */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {sectionDuas.map((dua) => (
          <DuaCard
            key={dua.id}
            {...dua}
            isFavorite={favorites.includes(dua.id)}
            onToggleFavorite={onToggleFavorite}
            onMemorize={onOpenMemorize}
            theme={theme}
            fontScale={fontScale}
          />
        ))}
      </div>
    </div>
  );
};

// 6. SEVDİKLERİME DUA + CUMA, BAYRAM VE TÜM MÜBAREK GÜNLER (HER GÖNDERİMDE FARKLI DUA)
const SENT_OCCASION_DUAS_KEY = 'nur_sent_loved_duas_v1';

export const LovedOnesDuaPanel: React.FC<{
  theme: AppTheme;
  fontScale: FontScale;
  lang?: LanguageCode;
  onSaveToJournal: (title: string, content: string) => void;
  initialCategoryId?: string;
}> = ({ theme, fontScale, lang = 'tr', onSaveToJournal, initialCategoryId }) => {
  const ui = getUi(lang);
  const [groupTab, setGroupTab] = useState<LovedOccasionGroup>('special_days');
  const [categoryId, setCategoryId] = useState<string>(initialCategoryId || 'cuma');

  useEffect(() => {
    if (!initialCategoryId) return;
    const match = SPECIAL_DAYS_AND_LOVED_CATEGORIES.find((c) => c.id === initialCategoryId);
    if (match) {
      setGroupTab(match.group);
      setCategoryId(match.id);
    }
  }, [initialCategoryId]);
  const [personName, setPersonName] = useState<string>('');
  const [copied, setCopied] = useState(false);
  const [saved, setSaved] = useState(false);
  const [statusNotice, setStatusNotice] = useState<string>('');

  // Gönderilmiş/kullanılmış dua kimliklerini kategori bazlı kalıcı sakla (her gönderimde farklı dua gelsin)
  const [sentByCategory, setSentByCategory] = useState<Record<string, string[]>>(() => {
    try {
      const raw = localStorage.getItem(SENT_OCCASION_DUAS_KEY);
      if (raw) return JSON.parse(raw);
    } catch {}
    return {};
  });

  // Her kategori için şu an ekranda gösterilen benzersiz dua ID'si
  const [activePrayerIdByCat, setActivePrayerIdByCat] = useState<Record<string, string>>({});

  useEffect(() => {
    try {
      localStorage.setItem(SENT_OCCASION_DUAS_KEY, JSON.stringify(sentByCategory));
    } catch {}
  }, [sentByCategory]);

  const isSerene = theme === 'serene';

  const groupCategories = useMemo(
    () => SPECIAL_DAYS_AND_LOVED_CATEGORIES.filter((c) => c.group === groupTab),
    [groupTab]
  );

  const activeCategory = useMemo(
    () =>
      SPECIAL_DAYS_AND_LOVED_CATEGORIES.find((c) => c.id === categoryId) ||
      SPECIAL_DAYS_AND_LOVED_CATEGORIES[0],
    [categoryId]
  );

  const sentList = sentByCategory[activeCategory.id] || [];

  // Gönderilmemiş sıradaki benzersiz duayı bul
  const pickNextUnsentId = (catId: string, usedIds: string[], excludeId?: string): string => {
    const cat =
      SPECIAL_DAYS_AND_LOVED_CATEGORIES.find((c) => c.id === catId) ||
      SPECIAL_DAYS_AND_LOVED_CATEGORIES[0];
    const usedSet = new Set(usedIds);
    const unsent = cat.prayers.filter((p) => !usedSet.has(p.id) && p.id !== excludeId);
    if (unsent.length > 0) return unsent[0].id;
    const anyOther = cat.prayers.filter((p) => p.id !== excludeId);
    return (anyOther[0] || cat.prayers[0]).id;
  };

  const currentPrayerId =
    activePrayerIdByCat[activeCategory.id] || pickNextUnsentId(activeCategory.id, sentList);

  const activeVariantIndex = Math.max(
    0,
    activeCategory.prayers.findIndex((p) => p.id === currentPrayerId)
  );
  const activeVariant = activeCategory.prayers[activeVariantIndex] || activeCategory.prayers[0];

  const formattedPrayer = formatOccasionPrayer(activeVariant, activeCategory, personName);
  const nameLabel = personName.trim() ? personName.trim() : activeCategory.defaultGreeting;
  const remainingUnsent = Math.max(
    0,
    activeCategory.prayers.length -
      new Set(sentList.filter((id) => activeCategory.prayers.some((p) => p.id === id))).size
  );

  // Manuel olarak bir sonraki farklı duaya geç
  const handleCycleDifferentDua = () => {
    const usedSet = new Set(sentList);
    const all = activeCategory.prayers;
    // Önce henüz gönderilmemiş başka bir duaya geç; hepsi gönderildiyse sıradakine geç
    const unsentOthers = all.filter((p) => !usedSet.has(p.id) && p.id !== activeVariant.id);
    const next =
      unsentOthers.length > 0
        ? unsentOthers[(activeVariantIndex + 1) % unsentOthers.length] || unsentOthers[0]
        : all[(activeVariantIndex + 1) % all.length];
    setActivePrayerIdByCat((prev) => ({ ...prev, [activeCategory.id]: next.id }));
    setSaved(false);
    setStatusNotice('');
  };

  // Gönderim veya kopyalama sonrası mevcut duayı "gönderildi" işaretle ve otomatik YENİ farklı duayı hazırla
  const markCurrentSentAndAdvance = (actionLabel: string) => {
    const catId = activeCategory.id;
    const justSentId = activeVariant.id;
    let nextUsed = Array.from(new Set([...sentList, justSentId]));
    // Kategorideki bütün benzersiz dualar bir tur tamamlandıysa temiz yeni döngü başlat
    if (nextUsed.length >= activeCategory.prayers.length) {
      nextUsed = [justSentId];
    }
    const nextId = pickNextUnsentId(catId, nextUsed, justSentId);
    const nextIdx = Math.max(0, activeCategory.prayers.findIndex((p) => p.id === nextId)) + 1;

    setSentByCategory((prev) => ({ ...prev, [catId]: nextUsed }));
    setActivePrayerIdByCat((prev) => ({ ...prev, [catId]: nextId }));
    setSaved(false);
    setStatusNotice(
      `${actionLabel}! Bir sonraki gönderiminiz için yeni ve farklı bir dua (#${nextIdx}/${activeCategory.prayers.length}) otomatik hazırlandı.`
    );
  };

  return (
    <div className="max-w-4xl mx-auto space-y-5 pb-20">
      <div className="space-y-1.5">
        <div className="flex items-center space-x-2">
          <HeartHandshake className={`w-6 h-6 ${isSerene ? 'text-[#14533C]' : 'text-rose-400'}`} />
          <h2 className={`text-2xl font-bold ${isSerene ? 'text-[#12372A]' : 'text-white'}`}>
            {lang === 'tr' ? 'Sevdiklerime Dua • Cuma, Bayram & Özel Günler' : ui.navLovedOnes}
          </h2>
        </div>
        <p className={`text-xs ${isSerene ? 'text-[#4F645A]' : 'text-[#c4c7c5]'}`}>
          Cuma mesajı, Ramazan ve Kurban Bayramları, tüm kandiller, Kadir Gecesi, Üç Aylar, Arefe,
          Aşure ve tüm sevdikleriniz için <strong>120 benzersiz dua</strong> — her gönderdiğinizde
          sistem otomatik olarak daha önce yollamadığınız farklı bir dua hazırlar.
        </p>
      </div>

      {/* ÜST SEKME: MÜBAREK GÜNLER (CUMA / BAYRAM / KANDİL) <-> AİLEM & SEVDİKLERİM */}
      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => {
            setGroupTab('special_days');
            if (activeCategory.group !== 'special_days') setCategoryId('cuma');
            setStatusNotice('');
          }}
          className={`px-4 py-2.5 rounded-2xl text-xs font-extrabold border inline-flex items-center space-x-2 cursor-pointer transition-all ${
            groupTab === 'special_days'
              ? isSerene
                ? 'bg-[#12372A] text-white border-[#12372A] shadow'
                : 'bg-[#8ab4f8] text-slate-950 border-[#8ab4f8] shadow'
              : isSerene
              ? 'bg-[#FCFBF7] text-[#1A2E25] border-[#DDD6C7]'
              : 'bg-[#1e1f20] text-[#c4c7c5] border-[#333538]'
          }`}
        >
          <Calendar className="w-4 h-4" />
          <span>Cuma, Bayram &amp; Mübarek Günler (12 Özel Gün)</span>
        </button>

        <button
          type="button"
          onClick={() => {
            setGroupTab('loved_ones');
            if (activeCategory.group !== 'loved_ones') setCategoryId('anne-baba');
            setStatusNotice('');
          }}
          className={`px-4 py-2.5 rounded-2xl text-xs font-extrabold border inline-flex items-center space-x-2 cursor-pointer transition-all ${
            groupTab === 'loved_ones'
              ? isSerene
                ? 'bg-[#12372A] text-white border-[#12372A] shadow'
                : 'bg-[#8ab4f8] text-slate-950 border-[#8ab4f8] shadow'
              : isSerene
              ? 'bg-[#FCFBF7] text-[#1A2E25] border-[#DDD6C7]'
              : 'bg-[#1e1f20] text-[#c4c7c5] border-[#333538]'
          }`}
        >
          <HeartHandshake className="w-4 h-4" />
          <span>Ailem &amp; Sevdiklerim İçin (6 Yakınlık)</span>
        </button>
      </div>

      <div
        className={`rounded-3xl p-5 sm:p-6 border space-y-5 ${
          isSerene ? 'bg-[#FCFBF7] border-[#DDD6C7] text-[#1A2E25]' : 'bg-[#1e1f20] border-[#333538] text-white'
        }`}
      >
        {/* KATEGORİ BUTONLARI */}
        <div className="flex flex-wrap gap-2">
          {groupCategories.map((cat) => {
            const isActive = activeCategory.id === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => {
                  setCategoryId(cat.id);
                  setSaved(false);
                  setStatusNotice('');
                }}
                className={`px-3.5 py-2 rounded-2xl text-xs font-bold border transition-all cursor-pointer inline-flex items-center space-x-1.5 ${
                  isActive
                    ? isSerene
                      ? 'bg-[#12372A] text-white border-[#12372A] shadow-sm'
                      : 'bg-[#8ab4f8] text-slate-950 border-[#8ab4f8] shadow-sm'
                    : isSerene
                    ? 'bg-white text-[#1A2E25] border-[#DDD6C7] hover:border-[#12372A]/40'
                    : 'bg-[#131314] text-[#c4c7c5] border-[#333538] hover:border-[#8ab4f8]/50'
                }`}
              >
                <span>{cat.emoji}</span>
                <span>{cat.shortLabel}</span>
                <span className="text-[10px] opacity-70">({cat.prayers.length})</span>
              </button>
            );
          })}
        </div>

        {/* KİŞİ ADI / HİTAP ALANI */}
        <div className="space-y-1.5">
          <label className="text-xs font-bold block">
            Göndereceğiniz kişinin adı veya hitap (isteğe bağlı):
          </label>
          <input
            type="text"
            value={personName}
            onChange={(e) => {
              setPersonName(e.target.value);
              setSaved(false);
            }}
            placeholder={
              groupTab === 'special_days'
                ? 'Örn: Canım Annem, Ahmet Abi, Kıymetli Dostum (boş bırakırsanız genel hitap kullanılır)...'
                : 'Örn: Annem Ayşe, Oğlum Yusuf, Dedem Ahmet...'
            }
            className={`w-full rounded-2xl px-4 py-3 text-sm border focus:outline-none ${
              isSerene
                ? 'bg-white border-[#D4CCB8] text-[#12372A]'
                : 'bg-[#131314] border-[#444746] text-white'
            }`}
          />
        </div>

        {/* KAYNAK AYET / HADİS DAYANAĞI */}
        <div
          className={`p-4 rounded-2xl border text-xs space-y-1 ${
            isSerene ? 'bg-[#EFF5F0] border-[#D3E3D8] text-[#12372A]' : 'bg-[#131314] border-[#333538] text-[#8ab4f8]'
          }`}
        >
          <div className="font-bold">
            {activeCategory.emoji} {activeCategory.label} — Dayanak ({activeCategory.refTitle}):
          </div>
          <div className="italic">{activeCategory.refText}</div>
        </div>

        {/* GÖNDERİM SONRASI YENİ DUA BİLDİRİMİ */}
        {statusNotice && (
          <div className="px-4 py-2.5 rounded-2xl bg-emerald-500/15 border border-emerald-500/35 text-xs font-bold flex items-center space-x-2 text-emerald-700 dark:text-emerald-300">
            <CheckCircle2 className="w-4 h-4 shrink-0" />
            <span>{statusNotice}</span>
          </div>
        )}

        {/* HER SEFERİNDE FARKLI DUA KARTI */}
        <div
          className={`rounded-2xl p-4 sm:p-5 border space-y-3 ${
            isSerene ? 'bg-white border-[#E4DCCA]' : 'bg-[#131314] border-[#333538]'
          }`}
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-2">
              <span
                className={`inline-block text-[10px] font-bold px-2.5 py-0.5 rounded-full border ${
                  SOURCE_KIND_LABELS.original.badgeClass
                }`}
              >
                Farklı Dua #{activeVariantIndex + 1} / {activeCategory.prayers.length} • {activeVariant.tag}
              </span>
              <span className="text-[11px] opacity-70 font-semibold">
                ({remainingUnsent} gönderilmemiş yeni dua hazır)
              </span>
            </div>

            <button
              type="button"
              onClick={handleCycleDifferentDua}
              className={`px-3 py-1.5 rounded-xl text-xs font-extrabold border inline-flex items-center space-x-1.5 cursor-pointer transition-all ${
                isSerene
                  ? 'bg-[#F4EFE2] border-[#C9A86A] text-[#12372A] hover:bg-[#ECE3CE]'
                  : 'bg-[#282a2c] border-[#444746] text-[#8ab4f8] hover:bg-[#333538]'
              }`}
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Farklı Bir Dua Getir</span>
            </button>
          </div>

          <p
            className={`leading-relaxed font-medium ${
              fontScale === 'xl' ? 'text-lg' : fontScale === 'lg' ? 'text-base' : 'text-sm'
            }`}
          >
            {formattedPrayer}
          </p>

          <div className="text-[11px] opacity-65 pt-1 flex flex-wrap items-center justify-between gap-2">
            <span>
              <Sparkles className="w-3 h-3 inline mr-1" />
              WhatsApp ile gönderdiğinizde veya kopyaladığınızda bir sonraki sefer için otomatik farklı bir dua gelir.
            </span>
            {sentList.length > 0 && (
              <button
                type="button"
                onClick={() => {
                  setSentByCategory((prev) => ({ ...prev, [activeCategory.id]: [] }));
                  setStatusNotice('Bu gün için gönderim geçmişi sıfırlandı; tüm dualar yeniden hazır.');
                }}
                className="underline font-bold cursor-pointer opacity-80 hover:opacity-100"
              >
                Geçmişi Sıfırla
              </button>
            )}
          </div>
        </div>

        {/* EYLEM BUTONLARI */}
        <div className="flex flex-wrap gap-2 pt-1">
          <button
            type="button"
            onClick={() => {
              const toSend = formattedPrayer;
              openWhatsAppShare({
                title: `${activeCategory.emoji} ${activeCategory.label} (${nameLabel})`,
                translation: toSend,
                source: `${activeCategory.refTitle}`,
              });
              markCurrentSentAndAdvance('WhatsApp paylaşımı açıldı');
            }}
            className="px-4 py-2.5 rounded-xl text-xs font-extrabold bg-emerald-600 hover:bg-emerald-500 text-white flex items-center space-x-1.5 cursor-pointer shadow-sm"
          >
            <Share2 className="w-3.5 h-3.5" />
            <span>{ui.shareWhatsApp}</span>
          </button>

          <button
            type="button"
            onClick={() => {
              const toCopy = formattedPrayer;
              navigator.clipboard.writeText(toCopy).catch(() => {});
              setCopied(true);
              setTimeout(() => setCopied(false), 1800);
              markCurrentSentAndAdvance('Dua kopyalandı');
            }}
            className={`px-3.5 py-2.5 rounded-xl text-xs font-bold flex items-center space-x-1.5 cursor-pointer ${
              isSerene ? 'bg-[#EFECE3] text-[#12372A]' : 'bg-[#282a2c] text-white'
            }`}
          >
            <Copy className="w-3.5 h-3.5" />
            <span>{copied ? ui.copied : ui.copy}</span>
          </button>

          <button
            type="button"
            onClick={() =>
              playDuaAudio({ mode: 'tr', text: formattedPrayer, cacheable: false })
            }
            className={`px-3.5 py-2.5 rounded-xl text-xs font-bold flex items-center space-x-1.5 cursor-pointer ${
              isSerene ? 'bg-[#EFECE3] text-[#12372A]' : 'bg-[#282a2c] text-white'
            }`}
          >
            <Volume2 className="w-3.5 h-3.5" />
            <span>{ui.listen}</span>
          </button>

          <button
            type="button"
            onClick={() => {
              onSaveToJournal(`${activeCategory.label} - ${nameLabel}`, formattedPrayer);
              setSaved(true);
            }}
            className={`px-3.5 py-2.5 rounded-xl text-xs font-bold flex items-center space-x-1.5 cursor-pointer ${
              isSerene ? 'bg-[#12372A] text-white' : 'bg-[#8ab4f8] text-slate-950'
            }`}
          >
            <NotebookPen className="w-3.5 h-3.5" />
            <span>{saved ? '✓' : ui.saveToJournal}</span>
          </button>
        </div>
      </div>
    </div>
  );
};

// 7. ÇOCUKLAR İÇİN DUALAR (PDF BÖLÜM 11)
export const KidsDuaPanel: React.FC<SharedPanelProps> = ({
  allDuas,
  rawById,
  favorites,
  onToggleFavorite,
  onOpenMemorize,
  theme,
  fontScale,
}) => {
  const lang = React.useContext(LanguageContext);
  const local = panelText(lang);
  const isSerene = theme === 'serene';
  const kidsDuas = useMemo(() => {
    const tagged = allDuas.filter((d) => d.isKids);
    const extraRefs = resolveDuasByIds(['ks-10', 'ks-11', 'qd-32', 'qd-36', 'qd-37'], rawById);
    const ids = new Set(tagged.map((t) => t.id));
    return [...tagged, ...extraRefs.filter((e) => !ids.has(e.id))];
  }, [allDuas, rawById]);

  return (
    <div className="max-w-5xl mx-auto space-y-6 pb-20">
      <div className="space-y-1 border-b pb-4 border-current/10">
        <div className="flex items-center space-x-2">
          <Users className={`w-6 h-6 ${isSerene ? 'text-[#14533C]' : 'text-[#8ab4f8]'}`} />
          <h2 className={`text-2xl font-bold ${isSerene ? 'text-[#12372A]' : 'text-white'}`}>
            {lang==='tr' ? 'Çocuklar İçin Günlük Dualar' : getUi(lang).navKids}
          </h2>
        </div>
        <p className={`text-xs ${isSerene ? 'text-[#4F645A]' : 'text-[#c4c7c5]'}`}>
          {lang === 'tr' ? <>Yemek, uyku, uyanma, ders/sınav ve anne-baba sevgisi için çocukların kolayca dinleyip
          ezberleyebileceği kısa dualar.</> : local.children}
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {kidsDuas.map((dua) => (
          <DuaCard
            key={dua.id}
            {...dua}
            isFavorite={favorites.includes(dua.id)}
            onToggleFavorite={onToggleFavorite}
            onMemorize={onOpenMemorize}
            theme={theme}
            fontScale={fontScale}
          />
        ))}
      </div>
    </div>
  );
};

// 8. KİŞİSEL DUA DEFTERİ & DUA EZBERLEME SİSTEMİ (PDF BÖLÜM 11)
export const JournalAndMemorizePanel: React.FC<{
  allDuas: UnifiedDua[];
  initialMode: 'journal' | 'memorize';
  memorizeDuaId: string | null;
  journal: JournalEntry[];
  onAddJournal: (title: string, content: string) => void;
  onDeleteJournal: (id: string) => void;
  theme: AppTheme;
  fontScale: FontScale;
}> = ({
  allDuas,
  initialMode,
  memorizeDuaId,
  journal,
  onAddJournal,
  onDeleteJournal,
  theme,
  fontScale,
}) => {
  const [mode, setMode] = useState<'journal' | 'memorize'>(initialMode);
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');

  // Ezberleme durumu
  const arabicDuas = useMemo(() => allDuas.filter((d) => d.arabicText), [allDuas]);
  const [selectedMemId, setSelectedMemId] = useState<string>(
    memorizeDuaId || arabicDuas[0]?.id || ''
  );
  const [hideArabic, setHideArabic] = useState(false);
  const [hideTranslit, setHideTranslit] = useState(false);
  const [hideMeaning, setHideMeaning] = useState(false);
  const [repeatCount, setRepeatCount] = useState(0);

  const isSerene = theme === 'serene';
  const activeMemDua =
    arabicDuas.find((d) => d.id === (memorizeDuaId || selectedMemId)) || arabicDuas[0];

  React.useEffect(() => {
    setMode(initialMode);
  }, [initialMode]);

  React.useEffect(() => {
    if (memorizeDuaId) {
      setSelectedMemId(memorizeDuaId);
      setRepeatCount(0);
      setMode('memorize');
    }
  }, [memorizeDuaId]);

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !content.trim()) return;
    onAddJournal(title.trim(), content.trim());
    setTitle('');
    setContent('');
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6 pb-20">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b pb-4 border-current/10">
        <div>
          <h2 className={`text-2xl font-bold ${isSerene ? 'text-[#12372A]' : 'text-white'}`}>
            Dua Ezberleme Atölyesi &amp; Kişisel Dua Defterim
          </h2>
          <p className={`text-xs ${isSerene ? 'text-[#4F645A]' : 'text-[#c4c7c5]'}`}>
            Özel dualarınız ve ezber ilerlemeniz yalnızca kendi cihazınızda saklanır; hiçbir sunucuya gönderilmez.
          </p>
        </div>

        <div className="flex flex-wrap gap-2 min-w-0 max-w-full">
          <button
            type="button"
            onClick={() => setMode('memorize')}
            className={`px-4 py-2 rounded-xl text-xs font-bold flex items-center space-x-1.5 cursor-pointer ${
              mode === 'memorize'
                ? isSerene
                  ? 'bg-[#12372A] text-white'
                  : 'bg-[#8ab4f8] text-slate-950'
                : isSerene
                ? 'bg-[#FCFBF7] text-[#1A2E25] border border-[#DDD6C7]'
                : 'bg-[#1e1f20] text-[#c4c7c5] border border-[#333538]'
            }`}
          >
            <GraduationCap className="w-4 h-4" />
            <span>Dua Ezberleme</span>
          </button>
          <button
            type="button"
            onClick={() => setMode('journal')}
            className={`px-4 py-2 rounded-xl text-xs font-bold flex items-center space-x-1.5 cursor-pointer ${
              mode === 'journal'
                ? isSerene
                  ? 'bg-[#12372A] text-white'
                  : 'bg-[#8ab4f8] text-slate-950'
                : isSerene
                ? 'bg-[#FCFBF7] text-[#1A2E25] border border-[#DDD6C7]'
                : 'bg-[#1e1f20] text-[#c4c7c5] border border-[#333538]'
            }`}
          >
            <NotebookPen className="w-4 h-4" />
            <span>Dua Defterim ({journal.length})</span>
          </button>
        </div>
      </div>

      {mode === 'journal' ? (
        <div className="space-y-6">
          <form
            onSubmit={handleAdd}
            className={`rounded-3xl p-6 border space-y-4 ${
              isSerene ? 'bg-[#FCFBF7] border-[#DDD6C7] text-[#1A2E25]' : 'bg-[#1e1f20] border-[#333538] text-white'
            }`}
          >
            <h3 className="font-bold text-base flex items-center space-x-2">
              <Plus className="w-4 h-4" />
              <span>Yeni Kişisel Dua / Not Ekle</span>
            </h3>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Başlık (Örn: Ailem için özel duam, Sınav öncesi niyetim...)"
              className={`w-full rounded-2xl px-4 py-3 text-sm border focus:outline-none ${
                isSerene
                  ? 'bg-white border-[#D4CCB8] text-[#12372A]'
                  : 'bg-[#131314] border-[#444746] text-white'
              }`}
            />
            <textarea
              rows={4}
              value={content}
              onChange={(e) => setContent(e.target.value)}
              placeholder="Kalbinizden geçen duayı veya manevi notunuzu yazın..."
              className={`w-full rounded-2xl px-4 py-3 text-sm border focus:outline-none ${
                isSerene
                  ? 'bg-white border-[#D4CCB8] text-[#12372A]'
                  : 'bg-[#131314] border-[#444746] text-white'
              }`}
            />
            <button
              type="submit"
              className={`px-5 py-2.5 rounded-xl text-xs font-bold cursor-pointer ${
                isSerene ? 'bg-[#12372A] text-white' : 'bg-[#8ab4f8] text-slate-950'
              }`}
            >
              Defterime Kaydet
            </button>
          </form>

          {journal.length === 0 ? (
            <div
              className={`rounded-3xl p-8 border text-center text-sm ${
                isSerene ? 'bg-[#FCFBF7] border-[#DDD6C7] text-[#5C6F65]' : 'bg-[#1e1f20] border-[#333538] text-[#9aa0a6]'
              }`}
            >
              Henüz kişisel dua defterinizde kayıt yok. Yukarıdan yeni bir dua ekleyebilir veya “Kişisel
              Duam” bölümünden oluşturduğunuz duaları buraya kaydedebilirsiniz.
            </div>
          ) : (
            <div className="space-y-4">
              {journal.map((entry) => (
                <div
                  key={entry.id}
                  className={`rounded-3xl p-5 border space-y-2.5 ${
                    isSerene ? 'bg-[#FCFBF7] border-[#DDD6C7] text-[#1A2E25]' : 'bg-[#1e1f20] border-[#333538] text-white'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="font-bold text-base">{entry.title}</h4>
                      <span className="text-[11px] opacity-65">{entry.createdAt}</span>
                    </div>
                    <div className="flex flex-wrap items-center gap-2 min-w-0 max-w-full">
                      <button
                        type="button"
                        onClick={() =>
                          playDuaAudio({ mode: 'tr', text: entry.content, cacheable: false })
                        }
                        className={`p-2 rounded-xl cursor-pointer ${
                          isSerene ? 'bg-[#EFECE3] text-[#12372A]' : 'bg-[#282a2c] text-[#c4c7c5]'
                        }`}
                        title="Dinle"
                      >
                        <Volume2 className="w-4 h-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          openWhatsAppShare({
                            title: entry.title,
                            translation: entry.content,
                            source: 'Kişisel Dua Defterim',
                          })
                        }
                        className="p-2 rounded-xl bg-emerald-700/15 text-emerald-800 dark:bg-emerald-400/20 dark:text-emerald-300 hover:bg-emerald-500/25 cursor-pointer"
                        title="WhatsApp ile Paylaş"
                      >
                        <Share2 className="w-4 h-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => onDeleteJournal(entry.id)}
                        className="p-2 rounded-xl bg-rose-700/15 text-rose-700 dark:bg-rose-400/20 dark:text-rose-300 hover:bg-rose-500/25 cursor-pointer"
                        title="Sil"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                  <p className="text-sm whitespace-pre-line leading-relaxed opacity-90">
                    {entry.content}
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>
      ) : (
        <div
          className={`rounded-3xl p-6 sm:p-8 border space-y-5 ${
            isSerene ? 'bg-[#FCFBF7] border-[#DDD6C7] text-[#1A2E25]' : 'bg-[#1e1f20] border-[#333538] text-white'
          }`}
        >
          <div className="space-y-2">
            <label className="text-xs font-bold block">Ezberlemek İstediğiniz Duayı Seçin:</label>
            <select
              value={activeMemDua?.id || ''}
              onChange={(e) => {
                setSelectedMemId(e.target.value);
                setRepeatCount(0);
              }}
              className={`w-full rounded-2xl px-4 py-3 text-sm font-semibold border focus:outline-none ${
                isSerene
                  ? 'bg-white border-[#D4CCB8] text-[#12372A]'
                  : 'bg-[#131314] border-[#444746] text-white'
              }`}
            >
              {arabicDuas.map((d) => (
                <option key={d.id} value={d.id}>
                  {d.title} ({d.source})
                </option>
              ))}
            </select>
          </div>

          {activeMemDua && (
            <>
              {/* Gizle / Göster Kontrolleri */}
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => setHideArabic((v) => !v)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold flex items-center space-x-1.5 border cursor-pointer ${
                    isSerene ? 'bg-[#F4F1E8] border-[#DFD8C8]' : 'bg-[#282a2c] border-[#444746]'
                  }`}
                >
                  {hideArabic ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
                  <span>{hideArabic ? 'Arapçayı Göster' : 'Arapçayı Gizle'}</span>
                </button>
                <button
                  type="button"
                  onClick={() => setHideTranslit((v) => !v)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold flex items-center space-x-1.5 border cursor-pointer ${
                    isSerene ? 'bg-[#F4F1E8] border-[#DFD8C8]' : 'bg-[#282a2c] border-[#444746]'
                  }`}
                >
                  {hideTranslit ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
                  <span>{hideTranslit ? 'Okunuşu Göster' : 'Okunuşu Gizle'}</span>
                </button>
                <button
                  type="button"
                  onClick={() => setHideMeaning((v) => !v)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold flex items-center space-x-1.5 border cursor-pointer ${
                    isSerene ? 'bg-[#F4F1E8] border-[#DFD8C8]' : 'bg-[#282a2c] border-[#444746]'
                  }`}
                >
                  {hideMeaning ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
                  <span>{hideMeaning ? 'Anlamı Göster' : 'Anlamı Gizle'}</span>
                </button>
              </div>

              <div className="space-y-4">
                <h3 className="text-lg font-extrabold">{activeMemDua.title}</h3>

                <div
                  dir="rtl"
                  className={`px-3.5 py-2.5 rounded-xl border text-right font-arabic leading-[1.75] transition-all ${
                    fontScale === 'xl' ? 'text-[19px]' : fontScale === 'lg' ? 'text-[17px]' : 'text-[15px]'
                  } ${
                    isSerene
                      ? 'bg-[#EFF5F0] border-[#D3E3D8] text-[#12372A]'
                      : 'bg-[#131314] border-[#333538] text-[#8ab4f8]'
                  } ${hideArabic ? 'blur-md select-none' : ''}`}
                >
                  {activeMemDua.arabicText}
                </div>

                {activeMemDua.transliteration && (
                  <p
                    className={`italic text-sm p-3 rounded-xl border ${
                      isSerene ? 'bg-[#F5F2EA] border-[#E0D8C8]' : 'bg-[#131314] border-[#333538]'
                    } ${hideTranslit ? 'blur-sm select-none' : ''}`}
                  >
                    {activeMemDua.transliteration}
                  </p>
                )}

                <p
                  className={`text-sm leading-relaxed ${hideMeaning ? 'blur-sm select-none' : ''}`}
                >
                  {activeMemDua.translation}
                </p>
              </div>

              {/* Tekrar Sayacı & Sesli Dinleme */}
              <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-current/10">
                <div className="flex flex-wrap items-center gap-2 min-w-0 max-w-full">
                  <button
                    type="button"
                    onClick={() =>
                      playDuaAudio({
                        duaId: activeMemDua.id,
                        mode: 'ar',
                        text: activeMemDua.arabicText,
                        source: activeMemDua.source,
                      })
                    }
                    className={`px-3.5 py-2 rounded-xl text-xs font-bold flex items-center space-x-1.5 cursor-pointer ${
                      isSerene ? 'bg-[#EFECE3] text-[#12372A]' : 'bg-[#282a2c] text-white'
                    }`}
                  >
                    <Volume2 className="w-4 h-4" />
                    <span>Arapça Dinle</span>
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      playDuaAudio({
                        duaId: activeMemDua.id,
                        mode: 'tr',
                        text: activeMemDua.translation,
                      })
                    }
                    className={`px-3.5 py-2 rounded-xl text-xs font-bold flex items-center space-x-1.5 cursor-pointer ${
                      isSerene ? 'bg-[#EFECE3] text-[#12372A]' : 'bg-[#282a2c] text-white'
                    }`}
                  >
                    <Volume2 className="w-4 h-4" />
                    <span>Türkçe Dinle</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => openWhatsAppShare(activeMemDua)}
                    className="px-3.5 py-2 rounded-xl text-xs font-bold bg-emerald-600 text-white flex items-center space-x-1.5 cursor-pointer"
                  >
                    <Share2 className="w-4 h-4" />
                    <span>WhatsApp</span>
                  </button>
                </div>

                <div className="flex flex-wrap items-center gap-2 min-w-0 max-w-full">
                  <span className="text-xs font-bold">Tekrar: {repeatCount}</span>
                  <button
                    type="button"
                    onClick={() => setRepeatCount((c) => c + 1)}
                    className={`px-4 py-2 rounded-xl text-xs font-bold cursor-pointer ${
                      isSerene ? 'bg-[#12372A] text-white' : 'bg-[#8ab4f8] text-slate-950'
                    }`}
                  >
                    +1 Tekrar Okudum
                  </button>
                  <button
                    type="button"
                    onClick={() => setRepeatCount(0)}
                    className={`p-2 rounded-xl cursor-pointer ${
                      isSerene ? 'bg-[#EFECE3] text-[#12372A]' : 'bg-[#282a2c] text-[#c4c7c5]'
                    }`}
                    title="Sıfırla"
                  >
                    <RotateCcw className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </>
          )}
        </div>
      )}
    </div>
  );
};
