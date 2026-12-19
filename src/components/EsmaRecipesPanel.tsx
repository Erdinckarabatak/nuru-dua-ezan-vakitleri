import React, { useMemo, useState } from 'react';
import {
  ChevronDown,
  ChevronUp,
  Search,
  Sparkles,
  Square,
  Volume2,
} from 'lucide-react';
import { esmaRecipes, EsmaRecipe } from '../data/surahData';
import { esmaulHusnaData, EsmaItem } from '../data/esmaData';
import {
  ArabicDuaVoiceId,
  playDuaAudio,
  stopAllAudio,
  TurkishVoiceId,
} from '../utils/audioEngine';
import {
  normalizeTurkish,
  smartSearchUnifiedDuas,
  UnifiedDua,
} from '../utils/duaHub';
import { AppTheme, DuaCard, FontScale } from './DuaCard';

interface EsmaRecipesPanelProps {
  allDuas: UnifiedDua[];
  favorites: string[];
  onToggleFavorite: (id: string) => void;
  onMemorize: (id: string) => void;
  theme: AppTheme;
  fontScale: FontScale;
  turkishVoice: TurkishVoiceId;
  arabicDuaVoice: ArabicDuaVoiceId;
}

function normalizeEsmaRoot(raw: string): string {
  return normalizeTurkish(raw)
    .replace(/^ya\s+/i, '')
    .replace(/^(el|er|es|ez|ed|et|en|eş|al|ar|as|az)-?/i, '')
    .replace(/gh/g, 'g')
    .replace(/sh/g, 's')
    .replace(/yy/g, 'y')
    .replace(/[^a-zçğıöşü]/g, '');
}

function findEsmaDetails(label: string): EsmaItem | undefined {
  const target = normalizeEsmaRoot(label);
  if (!target) return undefined;
  return (
    esmaulHusnaData.find((e) => normalizeEsmaRoot(e.name) === target) ||
    esmaulHusnaData.find((e) => {
      const n = normalizeEsmaRoot(e.name);
      return n.includes(target) || target.includes(n);
    })
  );
}

function findRecommendedDuasForRecipe(
  recipe: EsmaRecipe,
  allDuas: UnifiedDua[]
): UnifiedDua[] {
  const norm = normalizeTurkish(`${recipe.situation} ${recipe.explanation}`);

  // 1) Akıllı arama (eş anlamlılarla)
  const rawTokens = norm
    .split(/[^a-zçğıöşü0-9]+/)
    .filter((w) => w.length >= 4 && !['icin', 'olan', 'olma', 'veya', 'karsi', 'etme', 'bulma'].includes(w));

  const picked: UnifiedDua[] = [];
  const seen = new Set<string>();
  const addUnique = (items: UnifiedDua[], limit: number) => {
    for (const d of items) {
      if (seen.has(d.id)) continue;
      seen.add(d.id);
      picked.push(d);
      if (picked.length >= limit) break;
    }
  };

  // Önce doğrudan cümle / kilit kelimelerle ara
  const keywordHints: Array<{ match: RegExp; query: string }> = [
    { match: /huzur|sukunet|bunalim|stres|vesvese|uyku|ofke|keder|darlik|depresyon/, query: 'sıkıntı' },
    { match: /borc|taksit|maddi|fakirlik/, query: 'borç' },
    { match: /rizik|ticaret|bereket|kazanc|is\b|kariyer|yatirim|ortak|tarim|musteri/, query: 'rızık' },
    { match: /sifa|hasta|ameliyat|goz|kulak|saglik|yorgunluk|agri/, query: 'şifa' },
    { match: /ilim|hafiza|ezber|sinav|zihin|unutkan|basiret|istisare|karar/, query: 'sınav' },
    { match: /aile|evlilik|es\b|yuva|evlat|cocuk|nesil|komsu|dost|gurbet/, query: 'aile' },
    { match: /tovbe|gunah|af\b|arinma|kusur|aliskanlik|nefis/, query: 'tövbe' },
    { match: /korku|korunma|zalim|dusman|iftira|nazar|kabus|afet|savas|mulk/, query: 'nazar' },
    { match: /yolculuk|seyahat|deniz|hava/, query: 'yolculuk' },
    { match: /sabah|aksam|teheccud|ibadet|namaz/, query: 'sabah' },
  ];

  for (const hint of keywordHints) {
    if (hint.match.test(norm)) {
      addUnique(smartSearchUnifiedDuas(allDuas, hint.query), 3);
      if (picked.length >= 3) break;
    }
  }

  if (picked.length < 3) {
    for (const tok of rawTokens.slice(0, 4)) {
      addUnique(smartSearchUnifiedDuas(allDuas, tok), 3);
      if (picked.length >= 3) break;
    }
  }

  if (picked.length < 3) {
    const fallback = allDuas.filter(
      (d) => d.categories.includes('huzur-mutluluk') || d.categories.includes('iman')
    );
    addUnique(fallback, 3);
  }

  return picked.slice(0, 3);
}

export const EsmaRecipesPanel: React.FC<EsmaRecipesPanelProps> = ({
  allDuas,
  favorites,
  onToggleFavorite,
  onMemorize,
  theme,
  fontScale,
  turkishVoice,
  arabicDuaVoice,
}) => {
  const isSerene = theme === 'serene';
  const [query, setQuery] = useState('');
  const [expandedId, setExpandedId] = useState<number>(esmaRecipes[0]?.id ?? 1);
  const [playingKey, setPlayingKey] = useState<string | null>(null);
  const [loadingKey, setLoadingKey] = useState<string | null>(null);

  const filtered = useMemo(() => {
    const q = normalizeTurkish(query.trim());
    if (!q) return esmaRecipes;
    return esmaRecipes.filter((r) =>
      normalizeTurkish(`${r.situation} ${r.explanation} ${r.esmaList.join(' ')}`).includes(q)
    );
  }, [query]);

  const handlePlay = (key: string, mode: 'tr' | 'ar', text: string) => {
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
    <div className="space-y-4">
      {/* Arama Kutusu */}
      <div className="relative">
        <Search className="w-4 h-4 absolute left-3.5 top-3.5 opacity-60" />
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Esma reçetesi veya niyet ara (Örn: huzur, rızık, borç, şifa, evlilik, Ya Latif, sınav)..."
          className={`w-full rounded-2xl pl-10 pr-4 py-2.5 text-xs sm:text-sm border focus:outline-none ${
            isSerene
              ? 'bg-[#FCFBF7] border-[#DDD6C7] text-[#12372A]'
              : 'bg-[#1e1f20] border-[#333538] text-white'
          }`}
        />
      </div>

      <p className="text-xs opacity-75">
        Herhangi bir reçetenin üzerine tıkladığınızda ilgili <strong>Esmâü’l-Hüsnâ anlamları</strong>,{' '}
        <strong>tavsiye edilen zikir adedi</strong>, <strong>özel niyet duası</strong> ve{' '}
        <strong>Kur’an &amp; Hadis kaynaklı tavsiye edilen dualar</strong> açılır.
      </p>

      {filtered.length === 0 ? (
        <div
          className={`rounded-3xl p-8 border text-center text-sm opacity-75 ${
            isSerene ? 'bg-[#FCFBF7] border-[#DDD6C7]' : 'bg-[#1e1f20] border-[#333538]'
          }`}
        >
          Aramanızla eşleşen Esma reçetesi bulunamadı.
        </div>
      ) : (
        <div className="space-y-3.5">
          {filtered.map((recipe) => {
            const isOpen = expandedId === recipe.id;
            const esmaDetails = isOpen ? recipe.esmaList.map((name) => ({ label: name, info: findEsmaDetails(name) })) : [];
            const relatedDuas = isOpen ? findRecommendedDuasForRecipe(recipe, allDuas) : [];
            const esmaListText = recipe.esmaList.join(', ');
            const niyetText = `Ey ${esmaListText} olan Yüce Rabbim! ${recipe.situation} niyetiyle kapına yöneldim. ${recipe.explanation} Güzel isimlerinin hürmetine gönlüme ferahlık, işlerime kolaylık ve hayırlı kapılar ihsan eyle. Âmin.`;
            const niyetKey = `recipe-niyet-${recipe.id}`;
            const esmaArKey = `recipe-esma-ar-${recipe.id}`;

            return (
              <div
                key={recipe.id}
                className={`rounded-3xl border transition-all overflow-hidden ${
                  isSerene
                    ? isOpen
                      ? 'bg-[#FCFBF7] border-[#14533C] text-[#1A2E25] shadow-md'
                      : 'bg-[#FCFBF7] border-[#DDD6C7] text-[#1A2E25] hover:border-[#C5A059]'
                    : isOpen
                    ? 'bg-[#1e1f20] border-[#8ab4f8] text-white shadow-md'
                    : 'bg-[#1e1f20] border-[#333538] text-white hover:border-[#8ab4f8]/50'
                }`}
              >
                {/* Tıklanabilir Kart Başlığı */}
                <button
                  type="button"
                  onClick={() => setExpandedId(isOpen ? 0 : recipe.id)}
                  className="w-full text-left p-5 flex items-start justify-between gap-3 cursor-pointer"
                >
                  <div className="space-y-2 min-w-0">
                    <div className="flex flex-wrap items-center gap-1.5">
                      <span
                        className={`text-[11px] font-extrabold px-2.5 py-0.5 rounded-full ${
                          isSerene
                            ? 'bg-[#12372A]/10 text-[#12372A]'
                            : 'bg-[#8ab4f8]/15 text-[#8ab4f8]'
                        }`}
                      >
                        #{recipe.id} • Tavsiye Edilen Zikir: {recipe.dhikrCount} defa
                      </span>
                      {recipe.esmaList.map((esma) => (
                        <span
                          key={esma}
                          className={`text-[11px] font-bold px-2.5 py-0.5 rounded-full border ${
                            isSerene
                              ? 'bg-amber-50 border-amber-300/70 text-amber-900'
                              : 'bg-amber-500/15 border-amber-400/35 text-amber-200'
                          }`}
                        >
                          {esma}
                        </span>
                      ))}
                    </div>
                    <h4 className="text-base font-extrabold leading-snug">{recipe.situation}</h4>
                    <p className="text-xs opacity-80">{recipe.explanation}</p>
                  </div>

                  <div className="flex items-center gap-1.5 shrink-0 mt-1">
                    <span className="hidden sm:inline text-[11px] font-bold opacity-75">
                      {isOpen ? 'Kapat' : 'Detay & Duaları Gör'}
                    </span>
                    <div className="p-2 rounded-xl border border-current/15">
                      {isOpen ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                    </div>
                  </div>
                </button>

                {/* Genişletilmiş İçerik */}
                {isOpen && (
                  <div className="px-5 pb-6 pt-3 border-t border-current/10 space-y-5">
                    {/* 1. 3 Esmâü'l-Hüsnâ Kartları (Arapça + Anlam) */}
                    <div className="space-y-2.5">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="text-xs font-extrabold uppercase tracking-wider flex items-center gap-1.5 text-emerald-600 dark:text-emerald-400">
                          <Sparkles className="w-3.5 h-3.5" />
                          <span>Bu Reçetenin Esmâü’l-Hüsnâları</span>
                        </div>
                        {esmaDetails.some((x) => x.info?.arabic) && (
                          <button
                            type="button"
                            onClick={() =>
                              handlePlay(
                                esmaArKey,
                                'ar',
                                esmaDetails
                                  .map((x) => x.info?.arabic || x.label)
                                  .join('، يَا ')
                                  .replace(/^/, 'يَا ')
                              )
                            }
                            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-[11px] font-bold border cursor-pointer ${
                              playingKey === esmaArKey
                                ? 'bg-rose-600 text-white border-rose-500'
                                : 'bg-emerald-600 hover:bg-emerald-500 text-white border-transparent'
                            }`}
                          >
                            {loadingKey === esmaArKey ? (
                              <span>⏳ Hazırlanıyor...</span>
                            ) : playingKey === esmaArKey ? (
                              <>
                                <Square className="w-3 h-3" />
                                <span>Durdur</span>
                              </>
                            ) : (
                              <>
                                <Volume2 className="w-3 h-3" />
                                <span>Esmâları Arapça Dinle</span>
                              </>
                            )}
                          </button>
                        )}
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                        {esmaDetails.map(({ label, info }) => (
                          <div
                            key={label}
                            className={`rounded-2xl p-3.5 border space-y-1 ${
                              isSerene
                                ? 'bg-white border-[#E5DEC9]'
                                : 'bg-[#131314] border-[#333538]'
                            }`}
                          >
                            <div className="flex items-center justify-between gap-2">
                              <span className="font-extrabold text-sm">{label}</span>
                              {info?.arabic && (
                                <span dir="rtl" className="text-lg font-arabic text-emerald-600 dark:text-emerald-400">
                                  {info.arabic}
                                </span>
                              )}
                            </div>
                            <p className="text-[11px] opacity-80 leading-relaxed">
                              {info?.meaning?.tr || 'Yüce Allah’ın güzel isimlerinden biri.'}
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* 2. Bu Reçeteye Özel Türkçe Niyet Duası */}
                    <div
                      className={`rounded-2xl p-4 border space-y-2 ${
                        isSerene
                          ? 'bg-amber-50/70 border-amber-300/60'
                          : 'bg-amber-500/10 border-amber-400/30'
                      }`}
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="text-xs font-extrabold">
                          🤲 Reçete Sonu Niyet Duası
                        </div>
                        <button
                          type="button"
                          onClick={() => handlePlay(niyetKey, 'tr', niyetText)}
                          className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-xl text-[11px] font-bold border cursor-pointer ${
                            playingKey === niyetKey
                              ? 'bg-rose-600 text-white border-rose-500'
                              : 'bg-emerald-600 hover:bg-emerald-500 text-white border-transparent'
                          }`}
                        >
                          {loadingKey === niyetKey ? (
                            <span>⏳...</span>
                          ) : playingKey === niyetKey ? (
                            <>
                              <Square className="w-3 h-3" />
                              <span>Durdur</span>
                            </>
                          ) : (
                            <>
                              <Volume2 className="w-3 h-3" />
                              <span>Türkçe Dinle</span>
                            </>
                          )}
                        </button>
                      </div>
                      <p className="text-xs sm:text-sm leading-relaxed font-medium opacity-95">
                        “{niyetText}”
                      </p>
                    </div>

                    {/* 4. Bu Durum İçin Tavsiye Edilen Kaynaklı Dualar (Kur'an & Hadis) */}
                    <div className="space-y-3">
                      <div className="text-xs font-extrabold uppercase tracking-wider opacity-85">
                        📖 Bu Niyet İçin Tavsiye Edilen Kaynaklı Dualar ({relatedDuas.length})
                      </div>
                      <div className="grid grid-cols-1 gap-4">
                        {relatedDuas.map((dua) => (
                          <DuaCard
                            key={`${recipe.id}-${dua.id}`}
                            {...dua}
                            isFavorite={favorites.includes(dua.id)}
                            onToggleFavorite={onToggleFavorite}
                            onMemorize={onMemorize}
                            theme={theme}
                            fontScale={fontScale}
                          />
                        ))}
                      </div>
                    </div>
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
