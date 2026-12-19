import { dailyDutyLabels } from '../data/ilmihalDailyDuties';
import { worshipDutyLabels } from '../data/ilmihalWorshipDuties';
import { prophetLabels } from '../data/ilmihalProphetLabels';
import {ilmihalQuestions} from '../data/ilmihalQuestions';
import { chapterSubtitles } from '../data/ilmihalChapterSubtitles';
import { zakatLabels } from '../data/ilmihalZakatLabels';
import { prayerTableLabels } from '../data/ilmihalPrayerTableLabels';
import { chapterLabels } from '../data/ilmihalChapterLabels';
import React, { useEffect, useMemo, useState } from 'react';
import {
  BookOpenCheck,
  Calculator,
  CheckCircle2,
  Circle,
  GraduationCap,
  HelpCircle,
  Search,
  Share2,
  ShieldCheck,
  Sparkles,
  Type,
} from 'lucide-react';
import {
  FIFTY_FOUR_FARDS,
  ILMIHAL_CHAPTERS as turkishChapters,
  PRAYER_RAKAT_TABLE,
  THIRTY_TWO_FARDS,
  TWENTY_FIVE_PROPHETS,
} from '../data/ilmihalData';
import { LanguageCode } from '../data/translations';
import type { IlmihalLesson } from '../data/ilmihalData';
import { ilmihalPanelLabels } from '../data/ilmihalPanelLabels';
import { getShareLabels } from '../data/shareMessages';
import { openWhatsAppText } from '../utils/duaHub';

interface IlmihalPanelProps {
  lang?: LanguageCode;
  onOpenHanefiDuas?: () => void;
  onOpenQuranReader?: () => void;
}

const READ_STORAGE_KEY = 'nur_ilmihal_read_lessons';
const FONT_STORAGE_KEY = 'nur_ilmihal_font_px';

const lessonPacks = import.meta.glob<Record<string, Omit<IlmihalLesson, 'id'>>>('../data/ilmihalLocales/*.json', { eager: true, import: 'default' });

const supplementsByLesson: Record<string, string[]> = {
  'namaz-adim-adim': PRAYER_RAKAT_TABLE.flatMap(row => Object.values(row)),
  'zekat-sartlari': Object.keys(zakatLabels.en),
  'farzlar-ozet': [...THIRTY_TWO_FARDS.flatMap(group => [group.group, ...group.items]), ...FIFTY_FOUR_FARDS],
  'siyer-ozet': TWENTY_FIVE_PROPHETS.flatMap(prophet => [prophet.name, prophet.title]),
};

function normalize(s: string, lang: string): string {
  return s
    .toLocaleLowerCase(lang)
    .replace(/â/g, 'a')
    .replace(/î/g, 'i')
    .replace(/û/g, 'u');
}

export const IlmihalPanel: React.FC<IlmihalPanelProps> = ({
  lang = 'tr',
  onOpenHanefiDuas,
  onOpenQuranReader,
}) => {
  const ILMIHAL_CHAPTERS = useMemo(() => turkishChapters.map(chapter => ({
    ...chapter,
    subtitle: chapterSubtitles[lang]?.[chapter.id] ?? chapter.subtitle,
    lessons: chapter.lessons.map(lesson => {
      const localized = lessonPacks[`../data/ilmihalLocales/${lesson.id}.json`]?.[lang];
      return {
        ...(localized ?? lesson),
        id: lesson.id,
        qa: localized?.qa ?? lesson.qa?.map(item => ilmihalQuestions[lang]?.[item.question] ?? item),
      };
    })
  })), [lang]);
  const labels = ilmihalPanelLabels[lang as keyof typeof ilmihalPanelLabels] ?? ilmihalPanelLabels.tr;
  const share = getShareLabels(lang);
  const supplementLabels = useMemo(() => ({
    ...prayerTableLabels[lang], ...zakatLabels[lang], ...dailyDutyLabels[lang],
    ...worshipDutyLabels[lang], ...prophetLabels[lang],
  }), [lang]);
  const supplementText = (value: string) => supplementLabels[value] ?? value;
  const [selectedChapterId, setSelectedChapterId] = useState<string>(ILMIHAL_CHAPTERS[0].id);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [textPx, setTextPx] = useState<number>(() => {
    try {
      const saved = parseInt(localStorage.getItem(FONT_STORAGE_KEY) || '15', 10);
      if (saved >= 13 && saved <= 22) return saved;
    } catch {}
    return 15;
  });

  const [readIds, setReadIds] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem(READ_STORAGE_KEY);
      if (saved) return JSON.parse(saved);
    } catch {}
    return [];
  });

  // İnteraktif Zekât Hesaplayıcı
  const [cashAndBank, setCashAndBank] = useState<string>('0');
  const [goldGrams, setGoldGrams] = useState<string>('0');
  const [goldGramPrice, setGoldGramPrice] = useState<string>('3200');
  const [tradeAssets, setTradeAssets] = useState<string>('0');
  const [debts, setDebts] = useState<string>('0');

  useEffect(() => {
    try {
      localStorage.setItem(READ_STORAGE_KEY, JSON.stringify(readIds));
    } catch {}
  }, [readIds]);

  useEffect(() => {
    try {
      localStorage.setItem(FONT_STORAGE_KEY, String(textPx));
    } catch {}
  }, [textPx]);

  const allLessonIds = useMemo(
    () => ILMIHAL_CHAPTERS.flatMap((c) => c.lessons.map((l) => l.id)),
    [ILMIHAL_CHAPTERS]
  );

  const progressPct = Math.round((readIds.length / Math.max(1, allLessonIds.length)) * 100);

  const toggleRead = (lessonId: string) => {
    setReadIds((prev) =>
      prev.includes(lessonId) ? prev.filter((id) => id !== lessonId) : [...prev, lessonId]
    );
  };

  const activeChapter =
    ILMIHAL_CHAPTERS.find((c) => c.id === selectedChapterId) || ILMIHAL_CHAPTERS[0];

  const searchResults = useMemo(() => {
    const q = normalize(searchQuery.trim(), lang);
    if (!q) return null;
    const matches: Array<{ chapterTitle: string; chapterId: string; lesson: typeof activeChapter.lessons[number] }> = [];
    for (const ch of ILMIHAL_CHAPTERS) {
      for (const l of ch.lessons) {
        const hay = normalize(
          [
            chapterLabels[lang]?.[ch.id] || ch.title,
            ch.subtitle,
            ...(supplementsByLesson[l.id] ?? []).map(text => supplementLabels[text] ?? text),
            l.title,
            l.summary,
            l.keyRule || '',
            ...(l.steps || []),
            ...l.points,
            l.shafiNote || '',
            ...(l.qa || []).flatMap((x) => [x.question, x.answer]),
          ].join(' '), lang
        );
        if (hay.includes(q)) {
          matches.push({ chapterTitle: chapterLabels[lang]?.[ch.id] || ch.shortTitle, chapterId: ch.id, lesson: l });
        }
      }
    }
    return matches;
  }, [searchQuery, lang, ILMIHAL_CHAPTERS, supplementLabels]);

  const zakatCalc = useMemo(() => {
    const cash = parseFloat(cashAndBank) || 0;
    const grams = parseFloat(goldGrams) || 0;
    const gPrice = parseFloat(goldGramPrice) || 3200;
    const trade = parseFloat(tradeAssets) || 0;
    const debt = parseFloat(debts) || 0;
    const totalAssets = cash + grams * gPrice + trade;
    const netWealth = Math.max(0, totalAssets - debt);
    const nisapThreshold = 80.18 * gPrice;
    const isObligatory = netWealth >= nisapThreshold && nisapThreshold > 0;
    const zakatAmount = isObligatory ? netWealth * 0.025 : 0;
    return { totalAssets, netWealth, nisapThreshold, isObligatory, zakatAmount };
  }, [cashAndBank, goldGrams, goldGramPrice, tradeAssets, debts]);

  const handleShareLesson = (title: string, summary: string, keyRule?: string) => {
    const lines = [
      `📖 *${labels.title} — ${title}*`,
      '',
      summary,
      ...(keyRule ? ['', `✅ *${labels.rule}:* ${keyRule}`] : []),
      '',
      `— Nur-u Dua · ${share.free}`,
    ];
    openWhatsAppText(lines.join('\n'));
  };

  return (
    <div className="max-w-5xl mx-auto space-y-6 pb-20 animate-fadeIn">
      {/* ÜST HERO & ÖĞRENME İLERLEMESİ */}
      <div className="t-hero rounded-3xl p-6 sm:p-7 border border-white/10 shadow-lg space-y-4">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="space-y-1.5 max-w-2xl">
            <div className="inline-flex items-center space-x-2 text-[11px] font-bold uppercase tracking-wider px-3 py-1 rounded-full bg-white/15">
              <GraduationCap className="w-3.5 h-3.5" />
              <span>{labels.sources}</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold">{labels.title}</h2>
            <p className="text-xs sm:text-sm opacity-90">
              {labels.intro}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {onOpenHanefiDuas && (
              <button
                type="button"
                onClick={onOpenHanefiDuas}
                className="px-3.5 py-2 rounded-2xl text-xs font-bold bg-white/15 hover:bg-white/25 transition-colors flex items-center space-x-1.5 cursor-pointer"
              >
                <ShieldCheck className="w-4 h-4" />
                <span>{labels.prayers}</span>
              </button>
            )}
            {onOpenQuranReader && (
              <button
                type="button"
                onClick={onOpenQuranReader}
                className="px-3.5 py-2 rounded-2xl text-xs font-bold bg-amber-400 text-slate-950 hover:bg-amber-300 transition-colors flex items-center space-x-1.5 cursor-pointer"
              >
                <BookOpenCheck className="w-4 h-4" />
                <span>{labels.quran}</span>
              </button>
            )}
          </div>
        </div>

        {/* İlerleme Çubuğu + Arama + Yazı Boyutu */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-3 pt-1">
          <div className="md:col-span-5 bg-black/20 rounded-2xl p-3 border border-white/10 space-y-1.5">
            <div className="flex items-center justify-between text-xs font-bold">
              <span>{labels.progress}</span>
              <span>
                {readIds.length} / {allLessonIds.length} {labels.topics} ({new Intl.NumberFormat(lang, { style: 'percent' }).format(progressPct / 100)})
              </span>
            </div>
            <div className="w-full h-2 rounded-full bg-white/20 overflow-hidden">
              <div
                className="h-full bg-amber-400 rounded-full transition-all"
                style={{ width: `${progressPct}%` }}
              />
            </div>
          </div>

          <div className="md:col-span-5 relative flex items-center">
            <Search className="w-4 h-4 absolute left-3.5 opacity-70 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={labels.search}
              className="w-full pl-10 pr-4 py-2.5 rounded-2xl bg-white/15 text-white placeholder:text-white/70 text-xs font-semibold border border-white/15 focus:outline-none focus:border-amber-300"
            />
          </div>

          <div className="md:col-span-2 flex items-center justify-center bg-black/20 rounded-2xl px-2 py-1.5 border border-white/10 space-x-1">
            <button
              type="button"
              onClick={() => setTextPx((p) => Math.max(13, p - 1))}
              className="px-2 py-1 rounded-lg bg-white/15 hover:bg-white/25 text-xs font-bold cursor-pointer"
              title={labels.smaller}
            >
              A-
            </button>
            <Type className="w-3.5 h-3.5 opacity-80" />
            <button
              type="button"
              onClick={() => setTextPx((p) => Math.min(22, p + 1))}
              className="px-2 py-1 rounded-lg bg-white/15 hover:bg-white/25 text-xs font-bold cursor-pointer"
              title={labels.larger}
            >
              A+
            </button>
          </div>
        </div>
      </div>

      {/* BÖLÜM SEKMELERİ (9 ANA BÖLÜM) */}
      <div className="flex flex-wrap gap-2">
        {ILMIHAL_CHAPTERS.map((ch) => {
          const isActive = !searchQuery.trim() && selectedChapterId === ch.id;
          const chapterDoneCount = ch.lessons.filter((l) => readIds.includes(l.id)).length;
          return (
            <button
              key={ch.id}
              type="button"
              onClick={() => {
                setSearchQuery('');
                setSelectedChapterId(ch.id);
              }}
              className={`px-3.5 py-2 rounded-2xl text-xs font-bold border transition-all flex items-center space-x-1.5 cursor-pointer ${
                isActive ? 't-accent-btn border-transparent shadow' : 't-card hover:border-current/30'
              }`}
            >
              <span>{ch.emoji}</span>
              <span>{chapterLabels[lang]?.[ch.id] || ch.shortTitle}</span>
              {chapterDoneCount === ch.lessons.length && ch.lessons.length > 0 && (
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
              )}
            </button>
          );
        })}
      </div>

      {/* ARAMA SONUÇLARI VEYA AKTİF BÖLÜM */}
      {searchResults ? (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-base font-extrabold">
              {labels.results} · “{searchQuery}” ({searchResults.length})
            </h3>
            <button
              type="button"
              onClick={() => setSearchQuery('')}
              className="text-xs font-bold underline opacity-80 cursor-pointer"
            >
              {labels.clear}
            </button>
          </div>

          {searchResults.length === 0 ? (
            <div className="t-card rounded-3xl p-8 border text-center text-sm t-muted">
              {labels.empty}
            </div>
          ) : (
            searchResults.map(({ chapterTitle, chapterId, lesson }) => (
              <div key={lesson.id} className="t-card rounded-3xl p-5 sm:p-6 border space-y-3 shadow-sm">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      setSearchQuery('');
                      setSelectedChapterId(chapterId);
                    }}
                    className="t-accent-soft text-[11px] font-bold px-2.5 py-1 rounded-full cursor-pointer"
                  >
                    {chapterTitle} → {labels.go}
                  </button>
                  <button
                    type="button"
                    onClick={() => handleShareLesson(lesson.title, lesson.summary, lesson.keyRule)}
                    className="px-2.5 py-1 rounded-xl text-[11px] font-bold bg-emerald-600 text-white inline-flex items-center space-x-1 cursor-pointer"
                  >
                    <Share2 className="w-3 h-3" />
                    <span>{share.share}</span>
                  </button>
                </div>
                <h4 className="text-lg font-extrabold">{lesson.title}</h4>
                <p style={{ fontSize: `${textPx}px` }} className="leading-relaxed opacity-90">
                  {lesson.summary}
                </p>
                {lesson.keyRule && (
                  <div className="t-accent-soft rounded-2xl p-3.5 border border-current/15 text-xs sm:text-sm font-semibold leading-relaxed">
                    ✨ {lesson.keyRule}
                  </div>
                )}
                <ul
                  style={{ fontSize: `${textPx - 1}px` }}
                  className="list-disc pl-5 space-y-1.5 leading-relaxed opacity-90"
                >
                  {lesson.points.map((pt, i) => (
                    <li key={i}>{pt}</li>
                  ))}
                </ul>
              </div>
            ))
          )}
        </div>
      ) : (
        <div className="space-y-5">
          {/* Bölüm Başlık Kartı */}
          <div className="t-card rounded-3xl p-5 border flex flex-wrap items-center justify-between gap-3">
            <div>
              <h3 className="text-xl font-extrabold flex items-center space-x-2">
                <span>{activeChapter.emoji}</span>
                <span>{chapterLabels[lang]?.[activeChapter.id] || activeChapter.title}</span>
              </h3>
              <p className="text-xs t-muted mt-1">{activeChapter.subtitle}</p>
            </div>
            <span className="t-accent-soft text-xs font-bold px-3 py-1 rounded-full">
              {activeChapter.lessons.length} {labels.topics}
            </span>
          </div>

          {/* Ders Kartları */}
          {activeChapter.lessons.map((lesson) => {
            const isRead = readIds.includes(lesson.id);
            return (
              <article
                key={lesson.id}
                className="t-card rounded-3xl p-5 sm:p-6 border space-y-4 shadow-sm"
              >
                <div className="flex flex-wrap items-start justify-between gap-3 border-b border-current/10 pb-3">
                  <div className="space-y-1">
                    <h4 className="text-lg sm:text-xl font-extrabold">{lesson.title}</h4>
                    <p
                      style={{ fontSize: `${textPx}px` }}
                      className="leading-relaxed t-muted font-medium"
                    >
                      {lesson.summary}
                    </p>
                  </div>
                  <div className="flex items-center space-x-2 shrink-0">
                    <button
                      type="button"
                      onClick={() => toggleRead(lesson.id)}
                      className={`px-3 py-1.5 rounded-xl text-xs font-bold border inline-flex items-center space-x-1.5 cursor-pointer transition-all ${
                        isRead
                          ? 'bg-emerald-600 text-white border-emerald-600'
                          : 't-subtle hover:border-emerald-500'
                      }`}
                    >
                      {isRead ? (
                        <CheckCircle2 className="w-3.5 h-3.5" />
                      ) : (
                        <Circle className="w-3.5 h-3.5" />
                      )}
                      <span>{isRead ? labels.read : labels.unread}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => handleShareLesson(lesson.title, lesson.summary, lesson.keyRule)}
                      className="p-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white cursor-pointer"
                      title={share.whatsapp}
                    >
                      <Share2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                {lesson.keyRule && (
                  <div className="t-accent-soft rounded-2xl p-4 border border-current/15 space-y-1">
                    <div className="text-[11px] font-extrabold uppercase tracking-wider flex items-center space-x-1.5">
                      <Sparkles className="w-3.5 h-3.5" />
                      <span>{labels.rule}</span>
                    </div>
                    <p
                      style={{ fontSize: `${textPx}px` }}
                      className="font-semibold leading-relaxed"
                    >
                      {lesson.keyRule}
                    </p>
                  </div>
                )}

                {lesson.steps && lesson.steps.length > 0 && (
                  <div className="t-subtle rounded-2xl p-4 border space-y-2.5">
                    <div className="text-xs font-extrabold uppercase tracking-wider">
                      {labels.steps}
                    </div>
                    <ol
                      style={{ fontSize: `${textPx}px` }}
                      className="space-y-2 leading-relaxed"
                    >
                      {lesson.steps.map((st, idx) => (
                        <li key={idx} className="flex items-start space-x-2">
                          <span className="font-bold opacity-85">{st}</span>
                        </li>
                      ))}
                    </ol>
                  </div>
                )}

                <ul
                  style={{ fontSize: `${textPx}px` }}
                  className="list-disc pl-5 space-y-2 leading-relaxed"
                >
                  {lesson.points.map((pt, idx) => (
                    <li key={idx}>{pt}</li>
                  ))}
                </ul>

                {lesson.shafiNote && (
                  <div className="rounded-2xl p-3.5 border border-amber-500/30 bg-amber-500/10 text-xs sm:text-sm leading-relaxed">
                    <strong>{labels.note}</strong> {lesson.shafiNote}
                  </div>
                )}

                {lesson.qa && lesson.qa.length > 0 && (
                  <div className="space-y-2.5 pt-2">
                    <div className="text-xs font-extrabold uppercase tracking-wider flex items-center space-x-1.5">
                      <HelpCircle className="w-4 h-4" />
                      <span>{labels.faq}</span>
                    </div>
                    {lesson.qa.map((item, idx) => (
                      <div key={idx} className="t-subtle rounded-2xl p-4 border space-y-1">
                        <div className="font-bold text-sm">{item.question}</div>
                        <p
                          style={{ fontSize: `${textPx - 1}px` }}
                          className="leading-relaxed t-muted"
                        >
                          {item.answer}
                        </p>
                      </div>
                    ))}
                  </div>
                )}
              </article>
            );
          })}

          {/* EK MODÜL 1: NAMAZ REKAT TABLOSU (Namaz Bölümünde) */}
          {activeChapter.id === 'namaz' && (
            <div className="t-card rounded-3xl p-5 sm:p-6 border space-y-4 shadow-sm">
              <div>
                <h4 className="text-lg font-extrabold">
                  {supplementText('5 Vakit, Cuma, Teravih, Bayram ve Cenaze Namazı Rekât Tablosu')}
                </h4>
                <p className="text-xs t-muted mt-0.5">
                  {supplementText('Tüm vakit namazlarının sünnet, farz, son sünnet ve vacip rekât sayıları:')}
                </p>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse text-xs sm:text-sm">
                  <thead>
                    <tr className="border-b border-current/15 text-[11px] uppercase t-muted">
                      <th className="py-2.5 px-2">{supplementText('Namaz')}</th>
                      <th className="py-2.5 px-2">{supplementText('İlk Sünnet')}</th>
                      <th className="py-2.5 px-2">{supplementText('Farz')}</th>
                      <th className="py-2.5 px-2">{supplementText('Son Sünnet')}</th>
                      <th className="py-2.5 px-2">{supplementText('Vacip')}</th>
                      <th className="py-2.5 px-2">{supplementText('Toplam')}</th>
                    </tr>
                  </thead>
                  <tbody>
                    {PRAYER_RAKAT_TABLE.map((row) => (
                      <tr key={row.name} className="border-b border-current/10">
                        <td className="py-3 px-2 font-bold">
                          <div>{supplementText(row.name)}</div>
                          <div className="text-[11px] font-normal t-muted mt-0.5">{supplementText(row.note)}</div>
                        </td>
                        <td className="py-3 px-2">{supplementText(row.firstSunnah)}</td>
                        <td className="py-3 px-2 font-extrabold text-emerald-600">{supplementText(row.fard)}</td>
                        <td className="py-3 px-2">{supplementText(row.lastSunnah)}</td>
                        <td className="py-3 px-2 font-bold text-amber-600">{supplementText(row.wajib)}</td>
                        <td className="py-3 px-2 font-extrabold whitespace-nowrap">{supplementText(row.total)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* EK MODÜL 2: İNTERAKTİF ZEKÂT HESAPLAYICI (Zekât Bölümünde) */}
          {activeChapter.id === 'zekat' && (
            <div className="t-card rounded-3xl p-5 sm:p-6 border space-y-4 shadow-sm">
              <div className="flex items-center space-x-2">
                <Calculator className="w-5 h-5 text-emerald-500" />
                <div>
                  <h4 className="text-lg font-extrabold">{supplementText('Kolay Zekât Hesaplayıcı (%2,5 — Kırkta Bir)')}</h4>
                  <p className="text-xs t-muted">
                    {supplementText('Nakit, altın ve ticari varlıklarınızdan borçlarınızı düşerek 80,18 gr altın nisabına göre zekât hesabınızı anında görün.')}
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                <label className="space-y-1 text-xs font-bold block">
                  <span>{supplementText('Nakit / Banka / Döviz Toplamı')}</span>
                  <input
                    type="number"
                    min="0"
                    value={cashAndBank}
                    onChange={(e) => setCashAndBank(e.target.value)}
                    className="t-subtle w-full rounded-xl px-3 py-2 border text-sm font-bold"
                  />
                </label>
                <label className="space-y-1 text-xs font-bold block">
                  <span>{supplementText('Altın Miktarı (Gram)')}</span>
                  <input
                    type="number"
                    min="0"
                    value={goldGrams}
                    onChange={(e) => setGoldGrams(e.target.value)}
                    className="t-subtle w-full rounded-xl px-3 py-2 border text-sm font-bold"
                  />
                </label>
                <label className="space-y-1 text-xs font-bold block">
                  <span>{supplementText('Güncel 1 Gram Altın Fiyatı')}</span>
                  <input
                    type="number"
                    min="1"
                    value={goldGramPrice}
                    onChange={(e) => setGoldGramPrice(e.target.value)}
                    className="t-subtle w-full rounded-xl px-3 py-2 border text-sm font-bold"
                  />
                </label>
                <label className="space-y-1 text-xs font-bold block">
                  <span>{supplementText('Ticaret Malı / Alacaklar')}</span>
                  <input
                    type="number"
                    min="0"
                    value={tradeAssets}
                    onChange={(e) => setTradeAssets(e.target.value)}
                    className="t-subtle w-full rounded-xl px-3 py-2 border text-sm font-bold"
                  />
                </label>
                <label className="space-y-1 text-xs font-bold block">
                  <span>{supplementText('Ödenecek Borçlar (Düşülür)')}</span>
                  <input
                    type="number"
                    min="0"
                    value={debts}
                    onChange={(e) => setDebts(e.target.value)}
                    className="t-subtle w-full rounded-xl px-3 py-2 border text-sm font-bold"
                  />
                </label>
              </div>

              <div className="t-accent-soft rounded-2xl p-4 border border-current/15 grid grid-cols-1 sm:grid-cols-3 gap-3 text-center">
                <div>
                  <div className="text-[11px] t-muted font-bold">{supplementText('Net Zekâta Tabi Varlık')}</div>
                  <div className="text-lg font-black">
                    {zakatCalc.netWealth.toLocaleString(lang, { maximumFractionDigits: 0 })}
                  </div>
                </div>
                <div>
                  <div className="text-[11px] t-muted font-bold">{supplementText('Nisap Eşiği (80,18 gr Altın)')}</div>
                  <div className="text-lg font-black">
                    {zakatCalc.nisapThreshold.toLocaleString(lang, { maximumFractionDigits: 0 })}
                  </div>
                </div>
                <div>
                  <div className="text-[11px] t-muted font-bold">{supplementText('Verilecek Zekât (%2,5)')}</div>
                  <div className="text-lg font-black text-emerald-600">
                    {zakatCalc.isObligatory
                      ? zakatCalc.zakatAmount.toLocaleString(lang, { maximumFractionDigits: 2 })
                      : supplementText('Nisap Altında (0)')}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* EK MODÜL 3: 32 FARZ & 54 FARZ TAM LİSTE */}
          {activeChapter.id === 'farzlar-32-54' && (
            <div className="space-y-5">
              <div className="t-card rounded-3xl p-5 sm:p-6 border space-y-4 shadow-sm">
                <h4 className="text-lg font-extrabold">{supplementText('32 Farz — Tam Liste')}</h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {THIRTY_TWO_FARDS.map((grp) => (
                    <div key={grp.group} className="t-subtle rounded-2xl p-4 border space-y-2">
                      <div className="font-extrabold text-sm">{supplementText(grp.group)}</div>
                      <ol
                        style={{ fontSize: `${textPx - 1}px` }}
                        className="list-decimal pl-5 space-y-1 leading-relaxed"
                      >
                        {grp.items.map((it, idx) => (
                          <li key={idx}>{supplementText(it)}</li>
                        ))}
                      </ol>
                    </div>
                  ))}
                </div>
              </div>

              <div className="t-card rounded-3xl p-5 sm:p-6 border space-y-4 shadow-sm">
                <h4 className="text-lg font-extrabold">{supplementText('54 Farz — Tam Liste')}</h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
                  {FIFTY_FOUR_FARDS.map((item, idx) => (
                    <div
                      key={idx}
                      style={{ fontSize: `${textPx - 1}px` }}
                      className="t-subtle rounded-xl px-3.5 py-2.5 border flex items-start space-x-2.5"
                    >
                      <span className="t-accent-btn w-6 h-6 rounded-full text-[11px] font-black flex items-center justify-center shrink-0 mt-0.5">
                        {idx + 1}
                      </span>
                      <span className="leading-snug">{supplementText(item)}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* EK MODÜL 4: KUR'AN'DA ADI GEÇEN 25 PEYGAMBER */}
          {activeChapter.id === 'siyer-peygamberler' && (
            <div className="t-card rounded-3xl p-5 sm:p-6 border space-y-4 shadow-sm">
              <div>
                <h4 className="text-lg font-extrabold">{supplementText('Kur’an-ı Kerim’de Adı Geçen 25 Peygamber')}</h4>
                <p className="text-xs t-muted">
                  {supplementText('Bütün peygamberlere iman etmek imanın şartlarındandır.')}
                </p>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                {TWENTY_FIVE_PROPHETS.map((p, idx) => (
                  <div key={p.name} className="t-subtle rounded-2xl p-3.5 border space-y-1">
                    <div className="flex items-center space-x-2">
                      <span className="t-accent-btn w-5 h-5 rounded-full text-[10px] font-black flex items-center justify-center shrink-0">
                        {idx + 1}
                      </span>
                      <span className="font-extrabold text-sm">{supplementText(p.name)}</span>
                    </div>
                    <p className="text-xs t-muted leading-snug">{supplementText(p.title)}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
