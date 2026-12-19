import React, { useEffect, useMemo, useState } from 'react';
import {
  BookOpen,
  Check,
  ChevronLeft,
  ChevronRight,
  Copy,
  Heart,
  Loader2,
  ScrollText,
  Search,
  Share2,
  Shuffle,
  Square,
  Sun,
  Type,
  Volume2,
} from 'lucide-react';
import {
  AuthenticHadith,
  HADITH_BOOKS,
  HADITH_TOPICS,
  HadithBookFilter,
  HadithTopicId,
  SAHIH_HADITHS_COLLECTION,
} from '../data/hadithCollectionData';
import { copyTextSafe, getDayOfYear, openWhatsAppText } from '../utils/duaHub';
import { playDuaAudio, setActiveAudioPlaybackRate, stopAllAudio } from '../utils/audioEngine';
import { LanguageCode } from '../data/translations';
import { getUi } from '../data/uiI18n';

const HADITH_FAVS_KEY = 'nur_hadith_favs';
const HADITH_FONT_KEY = 'nur_hadith_font_px';
const HADITH_SPEED_KEY = 'nur_hadith_speed_v1';

function normalizeTr(s: string): string {
  return s
    .toLocaleLowerCase('tr-TR')
    .replace(/â/g, 'a')
    .replace(/î/g, 'i')
    .replace(/û/g, 'u')
    .replace(/[‘’']/g, '');
}

export const HadithHubPanel: React.FC<{ lang?: LanguageCode }> = ({ lang = 'tr' }) => {
  const ui = getUi(lang);
  const todayOfYear = useMemo(() => getDayOfYear(), []);
  const [selectedDay, setSelectedDay] = useState<number>(todayOfYear);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedBook, setSelectedBook] = useState<HadithBookFilter | 'all'>('all');
  const [selectedTopic, setSelectedTopic] = useState<HadithTopicId | 'all' | 'favs'>('all');
  const [showArabic, setShowArabic] = useState<boolean>(true);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const [textPx, setTextPx] = useState<number>(() => {
    try {
      const n = parseInt(localStorage.getItem(HADITH_FONT_KEY) || '15', 10);
      if (n >= 13 && n <= 22) return n;
    } catch {}
    return 15;
  });

  const [favIds, setFavIds] = useState<string[]>(() => {
    try {
      const raw = localStorage.getItem(HADITH_FAVS_KEY);
      if (raw) return JSON.parse(raw);
    } catch {}
    return [];
  });

  const [hadithSpeed, setHadithSpeed] = useState<number>(() => {
    try {
      const v = parseFloat(localStorage.getItem(HADITH_SPEED_KEY) || '0.90');
      if (v >= 0.8 && v <= 1.05) return v;
    } catch {}
    return 0.90;
  });

  const [playingKey, setPlayingKey] = useState<string | null>(null);
  const [loadingKey, setLoadingKey] = useState<string | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(HADITH_SPEED_KEY, String(hadithSpeed));
    } catch {}
    setActiveAudioPlaybackRate(hadithSpeed);
  }, [hadithSpeed]);

  useEffect(() => {
    try {
      localStorage.setItem(HADITH_FAVS_KEY, JSON.stringify(favIds));
    } catch {}
  }, [favIds]);

  useEffect(() => {
    try {
      localStorage.setItem(HADITH_FONT_KEY, String(textPx));
    } catch {}
  }, [textPx]);

  useEffect(() => {
    return () => {
      stopAllAudio();
    };
  }, []);

  const dailyHadith: AuthenticHadith = useMemo(() => {
    const idx = ((selectedDay - 1) % SAHIH_HADITHS_COLLECTION.length + SAHIH_HADITHS_COLLECTION.length) % SAHIH_HADITHS_COLLECTION.length;
    return SAHIH_HADITHS_COLLECTION[idx];
  }, [selectedDay]);

  const toggleFav = (id: string) => {
    setFavIds((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  };

  const handlePlay = (h: AuthenticHadith, mode: 'ar' | 'tr') => {
    const key = `${h.id}:${mode}`;
    if (playingKey === key || loadingKey === key) {
      stopAllAudio();
      setPlayingKey(null);
      setLoadingKey(null);
      return;
    }

    const text =
      mode === 'ar'
        ? h.arabicText
        : `${h.title}. ${h.narrator} rivayet ediyor: ${h.translationTr} Kaynak: ${h.source}.`;

    playDuaAudio({
      duaId: h.id,
      mode,
      text,
      playbackRate: hadithSpeed,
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

  const handleShare = (h: AuthenticHadith) => {
    const lines = [
      `📜 *Hadis-i Şerif — ${h.title}*`,
      '',
      h.arabicText,
      '',
      `“${h.translationTr}”`,
      '',
      `👤 Râvi: ${h.narrator}`,
      `📚 Kaynak: ${h.source}`,
      '',
      '— Nur-u Dua & Ezan Vakitleri (Ücretsiz Sahih Hadis Rehberi)',
    ];
    openWhatsAppText(lines.join('\n'));
  };

  const handleCopy = async (h: AuthenticHadith) => {
    const txt = `${h.title}\n\n${h.arabicText}\n\n“${h.translationTr}”\nRâvi: ${h.narrator}\nKaynak: ${h.source}`;
    const ok = await copyTextSafe(txt);
    if (ok) {
      setCopiedId(h.id);
      setTimeout(() => setCopiedId(null), 1600);
    }
  };

  const filteredHadiths = useMemo(() => {
    const q = normalizeTr(searchQuery.trim());
    return SAHIH_HADITHS_COLLECTION.filter((h) => {
      if (selectedBook !== 'all' && h.book !== selectedBook) return false;
      if (selectedTopic === 'favs' && !favIds.includes(h.id)) return false;
      if (selectedTopic !== 'all' && selectedTopic !== 'favs' && h.topic !== selectedTopic) {
        return false;
      }
      if (!q) return true;
      const topicLabel = HADITH_TOPICS.find((t) => t.id === h.topic)?.label || '';
      const hay = normalizeTr(
        `${h.title} ${h.translationTr} ${h.narrator} ${h.source} ${h.book} ${topicLabel} ${h.lesson} ${h.arabicText}`
      );
      return hay.includes(q);
    });
  }, [searchQuery, selectedBook, selectedTopic, favIds]);

  const pickRandomDay = () => {
    const rnd = Math.floor(Math.random() * SAHIH_HADITHS_COLLECTION.length) + 1;
    setSelectedDay(rnd);
  };

  return (
    <div className="max-w-5xl mx-auto space-y-6 pb-20 animate-fadeIn">
      {/* BÖLÜM 1: HER GÜN BİR HADİS (GÜNÜN HADİSİ KARTI) */}
      <div className="t-hero rounded-3xl p-6 sm:p-7 border border-white/10 shadow-lg space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="space-y-1">
            <div className="inline-flex items-center space-x-2 text-[11px] font-bold uppercase tracking-wider px-3 py-1 rounded-full bg-white/15">
              <Sun className="w-3.5 h-3.5 text-amber-300" />
              <span>Her Gün Bir Hadis • {selectedDay}. Gün</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold">
              {lang === 'tr' ? 'Sahih Hadis-i Şerifler & Hadis Arama' : ui.navHadith}
            </h2>
            <p className="text-xs sm:text-sm opacity-90">
              Kütüb-i Sitte (Buhârî, Müslim, Tirmizî, Ebû Dâvûd, Nesâî, İbn Mâce), Riyâzü’s-Sâlihîn,
              Kırk Hadis, Muvatta ve Müsned kaynaklı sahih hadisler.
            </p>
          </div>

          <div className="flex items-center space-x-1.5">
            <button
              type="button"
              onClick={() => setSelectedDay((d) => (d <= 1 ? 365 : d - 1))}
              className="p-2 rounded-xl bg-white/15 hover:bg-white/25 transition-colors cursor-pointer"
              title="Önceki Günün Hadisi"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => setSelectedDay(todayOfYear)}
              className="px-3 py-1.5 rounded-xl bg-white/15 hover:bg-white/25 text-xs font-bold cursor-pointer"
            >
              Bugün
            </button>
            <button
              type="button"
              onClick={() => setSelectedDay((d) => (d >= 365 ? 1 : d + 1))}
              className="p-2 rounded-xl bg-white/15 hover:bg-white/25 transition-colors cursor-pointer"
              title="Sonraki Günün Hadisi"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={pickRandomDay}
              className="px-3 py-1.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 text-xs font-extrabold inline-flex items-center space-x-1 cursor-pointer"
              title="Rastgele Sahih Hadis Getir"
            >
              <Shuffle className="w-3.5 h-3.5" />
              <span>Rastgele</span>
            </button>
          </div>
        </div>

        {/* GÜNÜN HADİSİ İÇERİĞİ */}
        <div className="bg-black/25 rounded-2xl p-5 border border-white/15 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-xs font-extrabold text-amber-300">
              Günün Hadisi — {dailyHadith.title}
            </span>
            <span className="text-[11px] px-2.5 py-0.5 rounded-full bg-white/15 font-bold">
              {dailyHadith.book}
            </span>
          </div>

          {showArabic && (
            <p
              dir="rtl"
              className="font-arabic text-right text-xl sm:text-2xl leading-loose text-amber-100"
            >
              {dailyHadith.arabicText}
            </p>
          )}

          <p style={{ fontSize: `${textPx + 1}px` }} className="font-semibold leading-relaxed">
            “{dailyHadith.translationTr}”
          </p>

          <div className="text-xs opacity-85 space-y-1 pt-1 border-t border-white/10">
            <div>
              <strong>Râvi:</strong> {dailyHadith.narrator} • <strong>Kaynak:</strong>{' '}
              {dailyHadith.source}
            </div>
            <div className="text-amber-200/95">
              <strong>Hayat Dersi:</strong> {dailyHadith.lesson}
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2 pt-1">
            <button
              type="button"
              onClick={() => handlePlay(dailyHadith, 'ar')}
              className="px-3 py-1.5 rounded-xl bg-white/15 hover:bg-white/25 text-xs font-bold inline-flex items-center space-x-1.5 cursor-pointer"
            >
              {loadingKey === `${dailyHadith.id}:ar` ? (
                <Loader2 className="w-3.5 h-3.5 animate-spin" />
              ) : playingKey === `${dailyHadith.id}:ar` ? (
                <Square className="w-3.5 h-3.5" />
              ) : (
                <Volume2 className="w-3.5 h-3.5" />
              )}
              <span>{playingKey === `${dailyHadith.id}:ar` ? 'Durdur' : 'Arapça Dinle'}</span>
            </button>
            <button
              type="button"
              onClick={() => handlePlay(dailyHadith, 'tr')}
              className="px-3 py-1.5 rounded-xl bg-white/15 hover:bg-white/25 text-xs font-bold inline-flex items-center space-x-1.5 cursor-pointer"
            >
              {loadingKey === `${dailyHadith.id}:tr` ? (
                <Loader2 className="w-3.5 h-3.5 animate-spin" />
              ) : playingKey === `${dailyHadith.id}:tr` ? (
                <Square className="w-3.5 h-3.5" />
              ) : (
                <Volume2 className="w-3.5 h-3.5" />
              )}
              <span>{playingKey === `${dailyHadith.id}:tr` ? 'Durdur' : 'Türkçe Dinle'}</span>
            </button>
            <button
              type="button"
              onClick={() => handleShare(dailyHadith)}
              className="px-3 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold inline-flex items-center space-x-1.5 cursor-pointer"
            >
              <Share2 className="w-3.5 h-3.5" />
              <span>WhatsApp Paylaş</span>
            </button>
          </div>
        </div>
      </div>

      {/* BÖLÜM 2: HADİS ARA + KAYNAK KİTAP VE KONU FİLTRELERİ */}
      <div className="t-card rounded-3xl p-5 border space-y-4 shadow-sm">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-3 items-center">
          <div className="md:col-span-7 relative">
            <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 t-muted" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Hadis Ara: niyet, anne, namaz, komşu, sabır, Buhârî, tebessüm..."
              className="t-subtle w-full pl-10 pr-4 py-2.5 rounded-2xl border text-xs sm:text-sm font-semibold focus:outline-none"
            />
          </div>

          <div className="md:col-span-5 flex flex-wrap items-center justify-end gap-2">
            <button
              type="button"
              onClick={() => setShowArabic((v) => !v)}
              className={`px-3 py-2 rounded-xl text-xs font-bold border cursor-pointer ${
                showArabic ? 't-accent-btn border-transparent' : 't-subtle'
              }`}
            >
              {showArabic ? '✓ Arapça Açık' : 'Arapça Gizli'}
            </button>

            <div
              className="t-subtle flex items-center rounded-xl border px-1.5 py-1 space-x-0.5"
              title="Arapça ve Türkçe Okuma Hızı"
            >
              <Volume2 className="w-3.5 h-3.5 opacity-60 mx-1" />
              {([0.85, 0.9, 1.0] as const).map((spd) => (
                <button
                  key={spd}
                  type="button"
                  onClick={() => setHadithSpeed(spd)}
                  className={`px-2 py-0.5 rounded-lg text-[11px] font-bold cursor-pointer transition-colors ${
                    Math.abs(hadithSpeed - spd) < 0.01 ? 't-accent-btn' : 'opacity-75 hover:opacity-100'
                  }`}
                >
                  {spd === 1 ? '1.0×' : `${spd.toFixed(2)}×`}
                </button>
              ))}
            </div>

            <div className="t-subtle flex items-center rounded-xl border px-1.5 py-1 space-x-1">
              <button
                type="button"
                onClick={() => setTextPx((p) => Math.max(13, p - 1))}
                className="px-2 py-0.5 text-xs font-bold cursor-pointer"
                title="Yazıyı Küçült"
              >
                A-
              </button>
              <Type className="w-3.5 h-3.5 opacity-60" />
              <button
                type="button"
                onClick={() => setTextPx((p) => Math.min(22, p + 1))}
                className="px-2 py-0.5 text-xs font-bold cursor-pointer"
                title="Yazıyı Büyüt"
              >
                A+
              </button>
            </div>
          </div>
        </div>

        {/* Kaynak Hadis Kitabı Filtresi */}
        <div className="space-y-1.5">
          <div className="text-[11px] font-extrabold uppercase tracking-wider t-muted flex items-center space-x-1.5">
            <BookOpen className="w-3.5 h-3.5" />
            <span>Hadis Kitabına Göre Filtrele (Kütüb-i Sitte &amp; Büyük Kaynaklar)</span>
          </div>
          <div className="flex flex-wrap gap-1.5">
            <button
              type="button"
              onClick={() => setSelectedBook('all')}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold border cursor-pointer ${
                selectedBook === 'all' ? 't-accent-btn border-transparent' : 't-subtle'
              }`}
            >
              Tümü ({SAHIH_HADITHS_COLLECTION.length})
            </button>
            {HADITH_BOOKS.map((book) => {
              const cnt = SAHIH_HADITHS_COLLECTION.filter((h) => h.book === book).length;
              return (
                <button
                  key={book}
                  type="button"
                  onClick={() => setSelectedBook(book)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold border cursor-pointer ${
                    selectedBook === book ? 't-accent-btn border-transparent' : 't-subtle'
                  }`}
                >
                  {book} ({cnt})
                </button>
              );
            })}
          </div>
        </div>

        {/* Konu Kategorisi Filtresi */}
        <div className="space-y-1.5">
          <div className="text-[11px] font-extrabold uppercase tracking-wider t-muted flex items-center space-x-1.5">
            <ScrollText className="w-3.5 h-3.5" />
            <span>Konuya Göre Filtrele</span>
          </div>
          <div className="flex flex-wrap gap-1.5">
            <button
              type="button"
              onClick={() => setSelectedTopic('all')}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold border cursor-pointer ${
                selectedTopic === 'all' ? 't-accent-btn border-transparent' : 't-subtle'
              }`}
            >
              Tüm Konular
            </button>
            <button
              type="button"
              onClick={() => setSelectedTopic('favs')}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold border cursor-pointer inline-flex items-center space-x-1 ${
                selectedTopic === 'favs' ? 'bg-rose-600 text-white border-rose-600' : 't-subtle'
              }`}
            >
              <Heart className="w-3 h-3" />
              <span>Favorilerim ({favIds.length})</span>
            </button>
            {HADITH_TOPICS.map((tp) => (
              <button
                key={tp.id}
                type="button"
                onClick={() => setSelectedTopic(tp.id)}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold border cursor-pointer ${
                  selectedTopic === tp.id ? 't-accent-btn border-transparent' : 't-subtle'
                }`}
              >
                {tp.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* SONUÇ BAŞLIĞI */}
      <div className="flex items-center justify-between px-1">
        <div className="text-xs font-bold t-muted">
          Gösterilen Sahih Hadis: <strong>{filteredHadiths.length}</strong> /{' '}
          {SAHIH_HADITHS_COLLECTION.length}
        </div>
        {(searchQuery || selectedBook !== 'all' || selectedTopic !== 'all') && (
          <button
            type="button"
            onClick={() => {
              setSearchQuery('');
              setSelectedBook('all');
              setSelectedTopic('all');
            }}
            className="text-xs font-bold underline cursor-pointer"
          >
            Filtreleri Sıfırla
          </button>
        )}
      </div>

      {/* HADİS KARTLARI LİSTESİ */}
      {filteredHadiths.length === 0 ? (
        <div className="t-card rounded-3xl p-8 border text-center text-sm t-muted">
          Aradığınız kritere uygun hadis bulunamadı. Farklı bir kelime veya kaynak seçebilirsiniz.
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filteredHadiths.map((h) => {
            const isFav = favIds.includes(h.id);
            const topicLabel = HADITH_TOPICS.find((t) => t.id === h.topic)?.label || '';
            const arPlaying = playingKey === `${h.id}:ar`;
            const trPlaying = playingKey === `${h.id}:tr`;

            return (
              <article
                key={h.id}
                className="t-card rounded-3xl p-5 border flex flex-col justify-between space-y-4 shadow-sm"
              >
                <div className="space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-1.5">
                      <span className="t-accent-soft text-[10px] font-extrabold px-2.5 py-0.5 rounded-full">
                        {h.book}
                      </span>
                      <span className="t-subtle text-[10px] font-bold px-2.5 py-0.5 rounded-full border">
                        {topicLabel}
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() => toggleFav(h.id)}
                      className={`p-1.5 rounded-xl border cursor-pointer ${
                        isFav ? 'bg-rose-600 text-white border-rose-600' : 't-subtle'
                      }`}
                      title="Favorilere Ekle/Çıkar"
                    >
                      <Heart className="w-3.5 h-3.5" fill={isFav ? 'currentColor' : 'none'} />
                    </button>
                  </div>

                  <h3 className="text-base sm:text-lg font-extrabold leading-snug">{h.title}</h3>

                  {showArabic && (
                    <div
                      dir="rtl"
                      className="t-subtle rounded-2xl p-3.5 border font-arabic text-right text-lg leading-loose"
                    >
                      {h.arabicText}
                    </div>
                  )}

                  <p
                    style={{ fontSize: `${textPx}px` }}
                    className="font-semibold leading-relaxed"
                  >
                    “{h.translationTr}”
                  </p>

                  <div className="t-accent-soft rounded-xl p-3 text-xs leading-relaxed">
                    <strong>Hikmet &amp; Uygulama:</strong> {h.lesson}
                  </div>
                </div>

                <div className="space-y-3 pt-2 border-t border-current/10">
                  <div className="text-[11px] t-muted space-y-0.5">
                    <div>
                      <strong>Râvi:</strong> {h.narrator}
                    </div>
                    <div>
                      <strong>Kaynak:</strong> {h.source}
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => handlePlay(h, 'ar')}
                      className={`px-2.5 py-1.5 rounded-xl text-[11px] font-bold border inline-flex items-center space-x-1 cursor-pointer ${
                        arPlaying ? 'bg-rose-600 text-white border-rose-600' : 't-subtle'
                      }`}
                    >
                      {loadingKey === `${h.id}:ar` ? (
                        <Loader2 className="w-3 h-3 animate-spin" />
                      ) : arPlaying ? (
                        <Square className="w-3 h-3" />
                      ) : (
                        <Volume2 className="w-3 h-3" />
                      )}
                      <span>{arPlaying ? 'Durdur' : 'Arapça'}</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => handlePlay(h, 'tr')}
                      className={`px-2.5 py-1.5 rounded-xl text-[11px] font-bold border inline-flex items-center space-x-1 cursor-pointer ${
                        trPlaying ? 'bg-rose-600 text-white border-rose-600' : 't-subtle'
                      }`}
                    >
                      {loadingKey === `${h.id}:tr` ? (
                        <Loader2 className="w-3 h-3 animate-spin" />
                      ) : trPlaying ? (
                        <Square className="w-3 h-3" />
                      ) : (
                        <Volume2 className="w-3 h-3" />
                      )}
                      <span>{trPlaying ? 'Durdur' : 'Dinle (TR)'}</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => handleCopy(h)}
                      className="t-subtle px-2.5 py-1.5 rounded-xl text-[11px] font-bold border inline-flex items-center space-x-1 cursor-pointer"
                    >
                      {copiedId === h.id ? (
                        <Check className="w-3 h-3 text-emerald-500" />
                      ) : (
                        <Copy className="w-3 h-3" />
                      )}
                      <span>{copiedId === h.id ? 'Kopyalandı' : 'Kopyala'}</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => handleShare(h)}
                      className="px-2.5 py-1.5 rounded-xl text-[11px] font-bold bg-emerald-600 hover:bg-emerald-500 text-white inline-flex items-center space-x-1 cursor-pointer ml-auto"
                    >
                      <Share2 className="w-3 h-3" />
                      <span>Paylaş</span>
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
};
