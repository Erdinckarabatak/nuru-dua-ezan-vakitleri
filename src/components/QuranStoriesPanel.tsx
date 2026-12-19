import React, { useMemo, useState } from 'react';
import {
  BookOpen,
  ChevronDown,
  ChevronUp,
  Heart,
  Search,
  Sparkles,
  Square,
  Volume2,
} from 'lucide-react';
import {
  QURAN_STORIES,
  QuranStory,
  STORY_CATEGORY_LABELS,
  StoryCategory,
} from '../data/quranStoriesData';
import {
  ArabicDuaVoiceId,
  playDuaAudio,
  stopAllAudio,
  TurkishVoiceId,
} from '../utils/audioEngine';
import { normalizeTurkish } from '../utils/duaHub';

interface QuranStoriesPanelProps {
  lang?: string;
  turkishVoice: TurkishVoiceId;
  arabicDuaVoice: ArabicDuaVoiceId;
  onOpenQuranReader?: (surahNumber?: number) => void;
}

const STORIES_UI: Record<
  string,
  {
    badge: string;
    title: string;
    subtitle: string;
    openQuran: string;
    searchPlaceholder: string;
    empty: string;
    categories: Record<'all' | StoryCategory, string>;
  }
> = {

  "ku": {
    "badge": "Rêbera Quranê",
    "title": "Çîrokên Quranê",
    "subtitle": "Çîrok, ayet û dersên wan.",
    "openQuran": "Quranê veke",
    "searchPlaceholder": "Li çîrokekê an pêxemberekî bigere",
    "empty": "Çîrok nehat dîtin.",
    "categories": {
      "all": "Hemû",
      "peygamberler": "Pêxember",
      "salihler": "Kesên çak",
      "ibretler": "Îbret"
    }
  },
  "ru": {
    "badge": "Путеводитель по Корану",
    "title": "Истории из Корана",
    "subtitle": "Истории пророков и праведников, аяты и уроки.",
    "openQuran": "Открыть Коран",
    "searchPlaceholder": "Найти историю или пророка",
    "empty": "Истории не найдены.",
    "categories": {
      "all": "Все",
      "peygamberler": "Пророки",
      "salihler": "Праведники",
      "ibretler": "Назидательные истории"
    }
  },
  "ms": {
    "badge": "Panduan al-Quran",
    "title": "Kisah dalam al-Quran",
    "subtitle": "Kisah para nabi dan orang soleh, ayat dan pengajaran.",
    "openQuran": "Buka al-Quran",
    "searchPlaceholder": "Cari kisah atau nabi",
    "empty": "Tiada kisah ditemui.",
    "categories": {
      "all": "Semua",
      "peygamberler": "Para nabi",
      "salihler": "Orang soleh",
      "ibretler": "Pengajaran"
    }
  },
  "id": {
    "badge": "Panduan Al-Qur’an",
    "title": "Kisah dalam Al-Qur’an",
    "subtitle": "Kisah para nabi dan orang saleh, ayat serta hikmahnya.",
    "openQuran": "Buka Al-Qur’an",
    "searchPlaceholder": "Cari kisah atau nabi",
    "empty": "Kisah tidak ditemukan.",
    "categories": {
      "all": "Semua",
      "peygamberler": "Para nabi",
      "salihler": "Orang saleh",
      "ibretler": "Pelajaran"
    }
  },
  "ur": {
    "badge": "رہنمائے قرآن",
    "title": "قرآنی قصے",
    "subtitle": "انبیا اور صالحین کے واقعات، آیات اور ان سے حاصل ہونے والے اسباق۔",
    "openQuran": "قرآن کھولیں",
    "searchPlaceholder": "قصہ یا نبی تلاش کریں",
    "empty": "کوئی قصہ نہیں ملا۔",
    "categories": {
      "all": "سب",
      "peygamberler": "انبیا",
      "salihler": "صالحین",
      "ibretler": "عبرت آموز واقعات"
    }
  }
,
  tr: {
    badge: 'Kur’an-ı Kerim Rehberi',
    title: 'Kur’an-ı Kerim’de Geçen Kıssalar',
    subtitle:
      'Peygamberlerin sabır ve tevekkül mücadeleleri, salih kulların örnek hayatları ve Kur’an’ın ibret dolu kıssaları — ayet kaynakları, alınacak hikmetler ve doğal insan sesiyle dinleme seçeneğiyle.',
    openQuran: 'Kur’an-ı Kerim’i Aç',
    searchPlaceholder: 'Kıssa veya peygamber ara (Örn: Hz. Yûsuf, Hz. Mûsâ, Ashâb-ı Kehf, Lokmân, Kârûn, Sabır)...',
    empty: 'Aramanızla eşleşen kıssa bulunamadı. Farklı bir kelime deneyebilirsiniz.',
    categories: STORY_CATEGORY_LABELS,
  },
  en: {
    badge: 'Noble Quran Guide',
    title: 'Stories from the Noble Quran',
    subtitle:
      'Stories of the Prophets, righteous servants, and timeless lessons from the Quran — with verse references, reflections, and natural voice narration.',
    openQuran: 'Open Noble Quran',
    searchPlaceholder: 'Search story or prophet (e.g. Yusuf, Musa, Ashab al-Kahf, Luqman)...',
    empty: 'No matching Quran story found. Try another keyword.',
    categories: {
      all: 'All Stories',
      peygamberler: 'Prophets',
      salihler: 'Righteous Servants',
      ibretler: 'Lessons & Wisdom',
    },
  },
  ar: {
    badge: 'دليل القرآن الكريم',
    title: 'قصص من القرآن الكريم',
    subtitle:
      'قصص الأنبياء والصالحين وعبر القرآن الكريم مع مراجع الآيات والدروس المستفادة والاستماع الصوتي.',
    openQuran: 'افتح القرآن الكريم',
    searchPlaceholder: 'ابحث عن قصة أو نبي (مثل: يوسف، موسى، أصحاب الكهف، لقمان)...',
    empty: 'لم يتم العثور على قصة مطابقة. جرّب كلمة أخرى.',
    categories: {
      all: 'الكل',
      peygamberler: 'قصص الأنبياء',
      salihler: 'الصالحون',
      ibretler: 'عبر وحكم',
    },
  },
  de: {
    badge: 'Koran-Ratgeber',
    title: 'Geschichten aus dem Heiligen Koran',
    subtitle:
      'Geschichten der Propheten, rechtschaffener Diener und zeitlose Lehren aus dem Koran mit Versangaben und Vorlesefunktion.',
    openQuran: 'Heiligen Koran öffnen',
    searchPlaceholder: 'Geschichte oder Prophet suchen (z. B. Yusuf, Musa, Luqman)...',
    empty: 'Keine passende Geschichte gefunden. Versuchen Sie ein anderes Stichwort.',
    categories: {
      all: 'Alle',
      peygamberler: 'Propheten',
      salihler: 'Rechtschaffene',
      ibretler: 'Lehren',
    },
  },
  fr: {
    badge: 'Guide du Saint Coran',
    title: 'Récits du Saint Coran',
    subtitle:
      'Récits des Prophètes, des pieux serviteurs et leçons du Coran avec références des versets et écoute audio.',
    openQuran: 'Ouvrir le Saint Coran',
    searchPlaceholder: 'Rechercher un récit ou un prophète (ex. Youssouf, Moussa, Luqman)...',
    empty: 'Aucun récit correspondant trouvé. Essayez un autre mot-clé.',
    categories: {
      all: 'Tous',
      peygamberler: 'Prophètes',
      salihler: 'Pieux serviteurs',
      ibretler: 'Leçons',
    },
  },
  es: {
    badge: 'Guía del Sagrado Corán',
    title: 'Relatos del Sagrado Corán',
    subtitle:
      'Relatos de los Profetas, siervos piadosos y enseñanzas del Corán con referencias de versículos y escucha en audio.',
    openQuran: 'Abrir el Sagrado Corán',
    searchPlaceholder: 'Buscar relato o profeta (ej. Yusuf, Musa, Luqman)...',
    empty: 'No se encontró ningún relato coincidente. Prueba con otra palabra.',
    categories: {
      all: 'Todos',
      peygamberler: 'Profetas',
      salihler: 'Siervos piadosos',
      ibretler: 'Lecciones',
    },
  },
};

const storyControls: Record<string,{verse:string;lessons:string;stop:string;turkish:string;arabic:string}> = {
  "tr": {
    "verse": "Kilit ayet",
    "lessons": "Kıssadan dersler",
    "stop": "Durdur",
    "turkish": "Türkçe dinle",
    "arabic": "Arapça dinle"
  },
  "en": {
    "verse": "Key verse",
    "lessons": "Lessons from the story",
    "stop": "Stop",
    "turkish": "Listen in Turkish",
    "arabic": "Listen in Arabic"
  },
  "ar": {
    "verse": "الآية المحورية",
    "lessons": "العبر المستفادة",
    "stop": "إيقاف",
    "turkish": "استمع بالتركية",
    "arabic": "استمع بالعربية"
  },
  "ku": {
    "verse": "Ayeta sereke",
    "lessons": "Dersên çîrokê",
    "stop": "Rawestîne",
    "turkish": "Bi tirkî guhdarî bike",
    "arabic": "Bi erebî guhdarî bike"
  },
  "de": {
    "verse": "Schlüsselvers",
    "lessons": "Lehren aus der Geschichte",
    "stop": "Stoppen",
    "turkish": "Auf Türkisch anhören",
    "arabic": "Auf Arabisch anhören"
  },
  "fr": {
    "verse": "Verset clé",
    "lessons": "Leçons du récit",
    "stop": "Arrêter",
    "turkish": "Écouter en turc",
    "arabic": "Écouter en arabe"
  },
  "es": {
    "verse": "Aleya clave",
    "lessons": "Enseñanzas del relato",
    "stop": "Detener",
    "turkish": "Escuchar en turco",
    "arabic": "Escuchar en árabe"
  },
  "ms": {
    "verse": "Ayat utama",
    "lessons": "Pengajaran kisah",
    "stop": "Hentikan",
    "turkish": "Dengar dalam bahasa Turki",
    "arabic": "Dengar dalam bahasa Arab"
  },
  "id": {
    "verse": "Ayat utama",
    "lessons": "Pelajaran dari kisah",
    "stop": "Hentikan",
    "turkish": "Dengarkan dalam bahasa Turki",
    "arabic": "Dengarkan dalam bahasa Arab"
  },
  "ur": {
    "verse": "مرکزی آیت",
    "lessons": "قصے سے سبق",
    "stop": "روکیں",
    "turkish": "ترکی میں سنیں",
    "arabic": "عربی میں سنیں"
  },
  "ru": {
    "verse": "Ключевой аят",
    "lessons": "Уроки истории",
    "stop": "Остановить",
    "turkish": "Слушать по-турецки",
    "arabic": "Слушать по-арабски"
  }
};

type StoryText = Pick<QuranStory, 'title' | 'subtitle' | 'summary' | 'narrative' | 'keyVerseTranslation' | 'lessons'> & {
  duaTitle?: string;
  duaTranslation?: string;
};

const storyLocales = import.meta.glob<Record<string,StoryText>>('../data/storyLocales/*.json', {
  eager:true, import:'default',
});

export const QuranStoriesPanel: React.FC<QuranStoriesPanelProps> = ({
  lang = 'tr',
  turkishVoice,
  arabicDuaVoice,
  onOpenQuranReader,
}) => {
  const controls = storyControls[lang] || storyControls.en;
  const ui = STORIES_UI[lang] || STORIES_UI.en;
  const [category, setCategory] = useState<'all' | StoryCategory>('all');
  const [query, setQuery] = useState('');
  const [expandedId, setExpandedId] = useState<string>(QURAN_STORIES[0].id);
  const [playingKey, setPlayingKey] = useState<string | null>(null);
  const [loadingKey, setLoadingKey] = useState<string | null>(null);

  const stories = useMemo(() => QURAN_STORIES.map(story => {
    const translation = storyLocales[`../data/storyLocales/${story.id}.json`]?.[lang];
    if (!translation) return story;
    const {duaTitle, duaTranslation, ...fields} = translation;
    const storyDua = story.storyDua && duaTitle && duaTranslation
      ? {...story.storyDua, title:duaTitle, translation:duaTranslation} : story.storyDua;
    return {...story, ...fields, storyDua};
  }), [lang]);
  const filteredStories = useMemo(() => {
    const q = normalizeTurkish(query.trim());
    return stories.filter((s) => {
      if (category !== 'all' && s.category !== category) return false;
      if (!q) return true;
      const hay = normalizeTurkish(
        [s.title, s.subtitle, s.surahRef, s.summary, ...s.narrative, ...s.lessons,
         s.keyVerseRef, s.keyVerseArabic, s.keyVerseTranslit, s.keyVerseTranslation,
         s.storyDua?.title, s.storyDua?.source, s.storyDua?.arabicText,
         s.storyDua?.transliteration, s.storyDua?.translation].join(' ')
      );
      return hay.includes(q);
    });
  }, [category, query, stories]);

  const handleToggleAudio = (
    key: string,
    mode: 'tr' | 'ar',
    text: string
  ) => {
    if (playingKey === key || loadingKey === key) {
      stopAllAudio();
      setPlayingKey(null);
      setLoadingKey(null);
      return;
    }
    stopAllAudio();
    playDuaAudio({
      duaId: key,
      mode,
      text,
      turkishVoice,
      arabicDuaVoice,
      onLoading: () => {
        setLoadingKey(key);
        setPlayingKey(null);
      },
      onPlaying: () => {
        setLoadingKey(null);
        setPlayingKey(key);
      },
      onEnd: () => {
        setLoadingKey(null);
        setPlayingKey(null);
      },
    });
  };

  return (
    <div className="max-w-5xl mx-auto space-y-6 pb-20 animate-fadeIn">
      {/* ÜST BAŞLIK KARTI */}
      <div className="t-card rounded-3xl p-6 sm:p-7 border space-y-4">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
              <Sparkles className="w-3.5 h-3.5" />
              <span>{ui.badge}</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-extrabold">
              📖 {ui.title} ({QURAN_STORIES.length})
            </h2>
            <p className="text-xs sm:text-sm opacity-80 max-w-2xl">
              {ui.subtitle}
            </p>
          </div>
          {onOpenQuranReader && (
            <button
              type="button"
              onClick={() => onOpenQuranReader()}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-extrabold bg-emerald-600 hover:bg-emerald-500 text-white cursor-pointer shrink-0"
            >
              <BookOpen className="w-3.5 h-3.5" />
              <span>{ui.openQuran}</span>
            </button>
          )}
        </div>

        {/* Arama ve Kategori Filtreleri */}
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <Search className="w-4 h-4 absolute left-3.5 top-3 opacity-60" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={ui.searchPlaceholder}
              className="t-subtle w-full rounded-2xl pl-10 pr-4 py-2.5 text-xs sm:text-sm border focus:outline-none"
            />
          </div>
          <div className="flex flex-wrap gap-1.5">
            {(['all', 'peygamberler', 'salihler', 'ibretler'] as const).map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                className={`px-3 py-2 rounded-xl text-xs font-bold border transition-all cursor-pointer ${
                  category === cat
                    ? 't-accent-btn border-transparent shadow-sm'
                    : 't-subtle hover:border-emerald-500/50'
                }`}
              >
                {ui.categories[cat]}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* KISSA LİSTESİ */}
      {filteredStories.length === 0 ? (
        <div className="t-card rounded-3xl p-8 border text-center text-sm opacity-75">
          {ui.empty}
        </div>
      ) : (
        <div className="space-y-4">
          {filteredStories.map((story: QuranStory, idx: number) => {
            const isOpen = expandedId === story.id;
            const storyAudioKey = `story-tr-${story.id}`;
            const duaArKey = `story-dua-ar-${story.id}`;
            const duaTrKey = `story-dua-tr-${story.id}`;
            const categoryBadge = ui.categories[story.category];

            return (
              <div
                key={story.id}
                className={`t-card rounded-3xl border transition-all overflow-hidden ${
                  isOpen ? 'border-emerald-500/50 shadow-md' : 'hover:border-emerald-500/30'
                }`}
              >
                {/* Kart Başlığı (Tıklanabilir) */}
                <button
                  type="button"
                  onClick={() => setExpandedId(isOpen ? '' : story.id)}
                  className="w-full text-left p-5 flex items-start justify-between gap-4 cursor-pointer"
                >
                  <div className="space-y-1.5 min-w-0">
                    <div className="flex flex-wrap items-center gap-2 text-[11px] font-bold">
                      <span className="px-2 py-0.5 rounded-full bg-emerald-600/15 text-emerald-700 dark:text-emerald-300 border border-emerald-500/25">
                        #{idx + 1} • {categoryBadge}
                      </span>
                      <span className="px-2 py-0.5 rounded-full t-subtle border">
                        📖 {story.surahRef}
                      </span>
                    </div>
                    <h3 className="text-base sm:text-lg font-extrabold leading-snug">
                      {story.title}
                    </h3>
                    <p className="text-xs opacity-75">{story.summary}</p>
                  </div>
                  <div className="p-2 rounded-xl t-subtle border shrink-0 mt-1">
                    {isOpen ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                  </div>
                </button>

                {/* Genişletilmiş Kıssa İçeriği */}
                {isOpen && (
                  <div className="px-5 pb-6 pt-2 border-t border-current/10 space-y-5">
                    {/* Dinle & Kur'an'da Oku Araç Çubuğu */}
                    <div className="flex flex-wrap items-center gap-2">
                      <button
                        type="button"
                        onClick={() =>
                          handleToggleAudio(
                            storyAudioKey,
                            'tr',
                            `${story.title}. ${story.narrative.join(' ')}`
                          )
                        }
                        className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-extrabold border cursor-pointer transition-colors ${
                          playingKey === storyAudioKey
                            ? 'bg-rose-600 text-white border-rose-500'
                            : 'bg-emerald-600 hover:bg-emerald-500 text-white border-transparent'
                        }`}
                      >
                        {loadingKey === storyAudioKey ? (
                          <span aria-busy="true">⏳</span>
                        ) : playingKey === storyAudioKey ? (
                          <>
                            <Square className="w-3.5 h-3.5" />
                            <span>{controls.stop}</span>
                          </>
                        ) : (
                          <>
                            <Volume2 className="w-3.5 h-3.5" />
                            <span>🎙️ {controls.turkish}</span>
                          </>
                        )}
                      </button>

                      {onOpenQuranReader && (
                        <button
                          type="button"
                          onClick={() => onOpenQuranReader(story.surahNumber)}
                          className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold t-subtle border hover:border-emerald-500/50 cursor-pointer"
                        >
                          <BookOpen className="w-3.5 h-3.5" />
                          <span>{ui.openQuran} · {story.surahNumber}</span>
                        </button>
                      )}
                    </div>

                    {/* Kıssa Anlatımı */}
                    <div className="space-y-3 text-sm leading-relaxed opacity-95">
                      <h4 className="font-semibold">{story.subtitle}</h4>
                      {story.narrative.map((para, pIdx) => (
                        <p key={pIdx}>{para}</p>
                      ))}
                    </div>

                    {/* Kıssanın Kilit Ayeti */}
                    <div className="rounded-2xl p-4 sm:p-5 border border-amber-500/30 bg-amber-500/5 space-y-2.5">
                      <div className="text-[11px] font-extrabold uppercase tracking-wider text-amber-600 dark:text-amber-300">
                        ✨ {controls.verse} — {story.keyVerseRef}
                      </div>
                      <p
                        dir="rtl"
                        className="text-xl sm:text-2xl leading-loose font-arabic text-right"
                      >
                        {story.keyVerseArabic}
                      </p>
                      <p className="text-xs italic opacity-80">{story.keyVerseTranslit}</p>
                      <p className="text-xs sm:text-sm font-semibold leading-relaxed">
                        “{story.keyVerseTranslation}”
                      </p>
                    </div>

                    {/* Alınacak İbretler ve Hikmetler */}
                    <div className="rounded-2xl p-4 border t-subtle space-y-2">
                      <div className="text-xs font-extrabold uppercase tracking-wider flex items-center gap-1.5 text-emerald-600 dark:text-emerald-400">
                        <Heart className="w-3.5 h-3.5" />
                        <span>{controls.lessons}</span>
                      </div>
                      <ul className="space-y-1.5 text-xs sm:text-sm opacity-90 list-disc pl-5">
                        {story.lessons.map((lesson, lIdx) => (
                          <li key={lIdx}>{lesson}</li>
                        ))}
                      </ul>
                    </div>

                    {/* Kıssayla Bağlantılı Kur'an Duası */}
                    {story.storyDua && (
                      <div className="rounded-2xl p-4 sm:p-5 border border-emerald-500/35 bg-emerald-500/5 space-y-2.5">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <div>
                            <div className="text-xs font-extrabold text-emerald-700 dark:text-emerald-300">
                              🤲 {story.storyDua.title}
                            </div>
                            <div className="text-[11px] opacity-70">{story.storyDua.source}</div>
                          </div>
                          <div className="flex flex-wrap gap-1.5">
                            <button
                              type="button"
                              onClick={() =>
                                handleToggleAudio(duaArKey, 'ar', story.storyDua!.arabicText)
                              }
                              className={`px-2.5 py-1.5 rounded-xl text-[11px] font-bold border cursor-pointer ${
                                playingKey === duaArKey
                                  ? 'bg-rose-600 text-white border-rose-500'
                                  : 't-subtle hover:border-emerald-500/50'
                              }`}
                            >
                              {loadingKey === duaArKey
                                ? '⏳...'
                                : playingKey === duaArKey
                                ? controls.stop
                                : controls.arabic}
                            </button>
                            <button
                              type="button"
                              onClick={() =>
                                handleToggleAudio(duaTrKey, 'tr', story.storyDua!.translation)
                              }
                              className={`px-2.5 py-1.5 rounded-xl text-[11px] font-bold border cursor-pointer ${
                                playingKey === duaTrKey
                                  ? 'bg-rose-600 text-white border-rose-500'
                                  : 'bg-emerald-600 hover:bg-emerald-500 text-white border-transparent'
                              }`}
                            >
                              {loadingKey === duaTrKey
                                ? '⏳...'
                                : playingKey === duaTrKey
                                ? controls.stop
                                : controls.turkish}
                            </button>
                          </div>
                        </div>
                        <p
                          dir="rtl"
                          className="text-lg sm:text-xl leading-loose font-arabic text-right"
                        >
                          {story.storyDua.arabicText}
                        </p>
                        <p className="text-xs italic opacity-80">
                          {story.storyDua.transliteration}
                        </p>
                        <p className="text-xs sm:text-sm font-medium leading-relaxed">
                          {story.storyDua.translation}
                        </p>
                      </div>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
