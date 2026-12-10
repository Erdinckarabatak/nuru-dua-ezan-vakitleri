import React, { useEffect, useMemo, useState } from 'react';
import { X, Smartphone, Sparkles, Clock, Lock, BookOpen, PlusCircle, CheckCircle2, Watch, Compass, RotateCcw } from 'lucide-react';
import {
  isNativePrayerAlarm,
  NativePrayer,
  readPrayerWidgetSnapshot,
} from '../utils/nativePrayerAlarm';
import type { LanguageCode } from '../data/translations';

interface WidgetStudioModalProps {
  open: boolean;
  onClose: () => void;
  lang: LanguageCode;
  isSerene: boolean;
  onEditVerse?: () => void;
}

type PreviewTab = 'all' | 'home' | 'lock' | 'verse' | 'watch';
type WatchScreen = 'prayers' | 'zikir' | 'qibla' | 'verse';

function formatCountdown(ms: number): string {
  const totalSec = Math.max(0, Math.floor(ms / 1000));
  const h = Math.floor(totalSec / 3600);
  const m = Math.floor((totalSec % 3600) / 60);
  const s = totalSec % 60;
  return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

function formatShortCountdown(ms: number): string {
  const totalSec = Math.max(0, Math.floor(ms / 1000));
  const h = Math.floor(totalSec / 3600);
  const m = Math.floor((totalSec % 3600) / 60);
  return h > 0 ? `${h}:${String(m).padStart(2, '0')}` : `${m} dk`;
}

const WIDGET_BG: React.CSSProperties = {
  background: 'linear-gradient(135deg, #0B2220 0%, #0E1E30 52%, #091321 100%)',
  border: '1px solid rgba(235, 202, 122, 0.34)',
  color: '#F5F3EB',
  boxShadow: '0 14px 32px rgba(4, 12, 20, 0.42)',
};

export const WidgetStudioModal: React.FC<WidgetStudioModalProps> = ({
  open,
  onClose,
  lang,
  isSerene,
  onEditVerse,
}) => {
  const [now, setNow] = useState(() => new Date());
  const [tab, setTab] = useState<PreviewTab>('all');
  const [watchScreen, setWatchScreen] = useState<WatchScreen>('prayers');
  const [watchZikir, setWatchZikir] = useState(0);
  const [pinMsg, setPinMsg] = useState('');
  const tr = lang === 'tr';

  useEffect(() => {
    if (!open) return;
    setNow(new Date());
    const id = window.setInterval(() => setNow(new Date()), 1000);
    return () => window.clearInterval(id);
  }, [open]);

  const snap = useMemo(() => readPrayerWidgetSnapshot(now), [Math.floor(now.getTime() / 15000), open]);
  const dayKey = (at: number) =>
    new Intl.DateTimeFormat('en-CA', {
      timeZone: snap.zone,
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
    }).format(at);
  const fmt = (at: number) =>
    new Intl.DateTimeFormat('en-GB', {
      timeZone: snap.zone,
      hour: '2-digit',
      minute: '2-digit',
      hourCycle: 'h23',
    }).format(at);

  const next = snap.events.find((p) => p.at > now.getTime());
  const today = snap.events.filter((p) => dayKey(p.at) === dayKey(now.getTime())).slice(0, 6);
  const remainingMs = next ? Math.max(0, next.at - now.getTime()) : 0;
  const countdown = formatCountdown(remainingMs);
  const shortCountdown = formatShortCountdown(remainingMs);
  const clockNow = new Intl.DateTimeFormat('en-GB', {
    hour: '2-digit',
    minute: '2-digit',
    hourCycle: 'h23',
  }).format(now);
  const kaabaSrc = `${import.meta.env.BASE_URL}icon-192.png`;

  if (!open) return null;

  const handlePinAndroid = async (kind: 'prayer' | 'verse') => {
    try {
      const res = await NativePrayer.pinWidget({ kind });
      setPinMsg(
        res.requested
          ? tr
            ? 'Ana ekrana ekleme penceresi açıldı, onaylayarak ekleyebilirsiniz.'
            : 'Home screen confirmation opened.'
          : tr
          ? 'Telefon ana ekranında boş bir yere uzun basıp Widget’lar menüsünden Nur-u Dua’yı seçin.'
          : 'Long press your home screen, open Widgets and select Nur-u Dua.'
      );
    } catch {
      setPinMsg(
        tr
          ? 'Telefon ana ekranında boş bir yere uzun basıp Widget’lar menüsünden Nur-u Dua’yı seçin.'
          : 'Long press your home screen, open Widgets and select Nur-u Dua.'
      );
    }
  };

  const showHome = tab === 'all' || tab === 'home';
  const showLock = tab === 'all' || tab === 'lock';
  const showVerse = tab === 'all' || tab === 'verse';
  const showWatch = tab === 'all' || tab === 'watch';
  const zikirPhrase =
    Math.floor((watchZikir % 99) / 33) === 0
      ? 'Sübhanallah'
      : Math.floor((watchZikir % 99) / 33) === 1
      ? 'Elhamdülillah'
      : 'Allahu Ekber';
  const zikirStep = watchZikir % 33 === 0 && watchZikir > 0 ? 33 : watchZikir % 33;

  return (
    <div
      className="fixed inset-0 z-[90] flex items-center justify-center p-3 sm:p-5 pt-[max(0.75rem,env(safe-area-inset-top,0px))] pb-[max(0.75rem,env(safe-area-inset-bottom,0px))] bg-black/65 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label={tr ? 'Telefon Widget Önizleme ve Kurulum' : 'Phone Widgets Preview'}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        className={`w-full max-w-2xl max-h-[90dvh] overflow-y-auto rounded-3xl border shadow-2xl p-4 sm:p-6 space-y-5 ${
          isSerene
            ? 'bg-[#FAF8F2] border-[#D8CEB8] text-[#1A2E25]'
            : 'bg-[#171B20] border-[#2E3640] text-[#F1F3F5]'
        }`}
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-3">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-emerald-700 dark:text-amber-300">
              <Smartphone className="w-3.5 h-3.5" />
              <span>{tr ? 'iPhone, Android & Apple Watch Stüdyosu' : 'iPhone, Android & Apple Watch Studio'}</span>
            </div>
            <h2 className="text-lg sm:text-xl font-black tracking-tight">
              {tr ? 'Telefon Widget’ları (Canlı Önizleme)' : 'Phone Widgets (Live Preview)'}
            </h2>
            <p className="text-xs opacity-75">
              {tr
                ? 'Tüm widget’lar tamamen ücretsiz ve internetsiz çalışır. Aşağıdaki önizlemeler şu anki şehriniz ve seçili Gönül Ayetinizle canlı hesaplanıyor.'
                : 'All widgets work 100% free and offline using your active city and selected verse.'}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={tr ? 'Kapat' : 'Close'}
            className="p-2 rounded-xl border border-current/15 hover:bg-black/5 cursor-pointer shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Category filter pills */}
        <div className="flex flex-wrap items-center gap-1.5">
          {(
            [
              { id: 'all', label: tr ? 'Hepsi' : 'All' },
              { id: 'home', label: tr ? 'Ana Ekran' : 'Home Screen' },
              { id: 'lock', label: tr ? 'iPhone Kilit Ekranı' : 'Lock Screen' },
              { id: 'verse', label: tr ? 'Gönül Ayeti' : 'Daily Verse' },
              { id: 'watch', label: '⌚ Apple Watch' },
            ] as const
          ).map((item) => {
            const active = tab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setTab(item.id)}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold border transition cursor-pointer ${
                  active
                    ? 'bg-emerald-700 text-white border-emerald-700'
                    : isSerene
                    ? 'bg-white border-[#DDD6C7] text-[#1A2E25]'
                    : 'bg-[#20262D] border-[#333C47] text-white'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </div>

        {/* HOME SCREEN WIDGETS */}
        {showHome && (
          <div className="space-y-4">
            {/* 1. Medium + Small side by side */}
            <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-start">
              {/* Small 2x2 */}
              <div className="sm:col-span-5 space-y-1.5">
                <div className="text-[11px] font-bold opacity-75">
                  {tr ? '1. Küçük Vakit Widget’ı (2×2)' : '1. Small Prayer Widget (2×2)'}
                </div>
                <div
                  className="rounded-[22px] p-3.5 flex flex-col justify-between aspect-square max-w-[188px]"
                  style={WIDGET_BG}
                >
                  <div className="flex items-center gap-2">
                    <img
                      src={kaabaSrc}
                      alt=""
                      className="w-6 h-6 rounded-md object-cover shrink-0"
                    />
                    <div className="min-w-0">
                      <div className="text-[11px] font-bold text-[#EBCA7A] leading-tight truncate">
                        Nur-u Dua
                      </div>
                      <div className="text-[9.5px] text-[#C2D6CE] leading-tight truncate">
                        {snap.city}
                      </div>
                    </div>
                  </div>
                  <div className="space-y-1 my-1">
                    <div className="text-[11px] font-bold text-[#F5F3EB]/90">
                      {next ? next.label : tr ? 'Vakitler' : 'Prayers'}
                    </div>
                    <div className="text-[29px] font-black leading-none tracking-tight text-[#EBCA7A] tabular-nums">
                      {next ? fmt(next.at) : '--:--'}
                    </div>
                    <div className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-bold tabular-nums bg-[#EBCA7A]/20 border border-[#EBCA7A]/35 text-[#F5F3EB]">
                      <Clock className="w-3 h-3 text-[#EBCA7A]" />
                      <span>{countdown}</span>
                    </div>
                  </div>
                  <div className="text-[9.5px] text-[#C2D6CE]/90 truncate">
                    {snap.hijri || snap.city}
                  </div>
                </div>
              </div>

              {/* Medium 4x2 */}
              <div className="sm:col-span-7 space-y-1.5">
                <div className="text-[11px] font-bold opacity-75">
                  {tr ? '2. Orta Vakit Widget’ı (4×2 · 6 Vakit Şeridi)' : '2. Medium Prayer Widget (4×2)'}
                </div>
                <div className="rounded-[22px] p-3.5 space-y-2.5" style={WIDGET_BG}>
                  <div className="flex items-center gap-2">
                    <img src={kaabaSrc} alt="" className="w-6 h-6 rounded-md object-cover shrink-0" />
                    <div className="text-[11.5px] font-bold text-[#EBCA7A] truncate">
                      Nur-u Dua <span className="text-[#F5F3EB]/85 font-semibold">· {snap.city}</span>
                    </div>
                    <div className="ml-auto text-[9.5px] font-semibold text-[#C2D6CE] truncate">
                      {snap.hijri}
                    </div>
                  </div>

                  <div className="flex items-center justify-between gap-2">
                    <div>
                      <div className="text-[10px] font-bold text-[#C2D6CE]">
                        {tr ? 'Sıradaki vakit' : 'Next prayer'} · {next?.label || '—'}
                      </div>
                      <div className="text-[28px] font-black leading-tight text-[#EBCA7A] tabular-nums">
                        {next ? fmt(next.at) : '--:--'}
                      </div>
                    </div>
                    <div className="px-2.5 py-1.5 rounded-xl bg-[#EBCA7A]/20 border border-[#EBCA7A]/40 text-right">
                      <div className="text-[9px] font-semibold text-[#C2D6CE]">
                        {tr ? 'Vakte Kalan' : 'Remaining'}
                      </div>
                      <div className="text-[16px] font-black text-[#F5F3EB] tabular-nums leading-tight">
                        {countdown}
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-6 gap-1">
                    {today.map((p) => {
                      const isNext = next && p.at === next.at;
                      return (
                        <div
                          key={`${p.at}-${p.label}`}
                          className="rounded-lg py-1.5 px-0.5 text-center"
                          style={{
                            background: isNext ? '#EBCA7A' : 'rgba(255,255,255,0.07)',
                            color: isNext ? '#091321' : '#F5F3EB',
                          }}
                        >
                          <div
                            className="text-[8.5px] font-semibold truncate"
                            style={{ opacity: isNext ? 0.9 : 0.78 }}
                          >
                            {p.label}
                          </div>
                          <div className="text-[11px] font-black tabular-nums">{fmt(p.at)}</div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>

            {/* 3. Large 4x4 (Prayers + Gönül Ayeti) */}
            <div className="space-y-1.5">
              <div className="text-[11px] font-bold opacity-75">
                {tr
                  ? '3. Büyük Widget (4×4 · Vakitler + Gönül Ayeti / Hadisi)'
                  : '3. Large Widget (4×4 · Prayers + Daily Verse)'}
              </div>
              <div className="rounded-[24px] p-4 space-y-3 max-w-[390px]" style={WIDGET_BG}>
                <div className="flex items-center gap-2">
                  <img src={kaabaSrc} alt="" className="w-6 h-6 rounded-md object-cover shrink-0" />
                  <div className="text-[12px] font-bold text-[#EBCA7A] truncate">
                    Nur-u Dua <span className="text-[#F5F3EB]/90 font-semibold">· {snap.city}</span>
                  </div>
                  <div className="ml-auto text-[10px] font-semibold text-[#C2D6CE] truncate">
                    {snap.hijri}
                  </div>
                </div>

                <div className="flex items-center justify-between gap-2">
                  <div>
                    <div className="text-[10.5px] font-bold text-[#C2D6CE]">
                      {tr ? 'Sıradaki vakit' : 'Next prayer'} · {next?.label || '—'}
                    </div>
                    <div className="text-[30px] font-black leading-tight text-[#EBCA7A] tabular-nums">
                      {next ? fmt(next.at) : '--:--'}
                    </div>
                  </div>
                  <div className="px-3 py-1.5 rounded-xl bg-[#EBCA7A]/20 border border-[#EBCA7A]/40 text-right">
                    <div className="text-[9.5px] font-semibold text-[#C2D6CE]">
                      {tr ? 'Vakte Kalan' : 'Remaining'}
                    </div>
                    <div className="text-[17px] font-black text-[#F5F3EB] tabular-nums leading-tight">
                      {countdown}
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-6 gap-1">
                  {today.map((p) => {
                    const isNext = next && p.at === next.at;
                    return (
                      <div
                        key={`lg-${p.at}-${p.label}`}
                        className="rounded-lg py-1.5 px-0.5 text-center"
                        style={{
                          background: isNext ? '#EBCA7A' : 'rgba(255,255,255,0.07)',
                          color: isNext ? '#091321' : '#F5F3EB',
                        }}
                      >
                        <div className="text-[8.5px] font-semibold truncate">{p.label}</div>
                        <div className="text-[11px] font-black tabular-nums">{fmt(p.at)}</div>
                      </div>
                    );
                  })}
                </div>

                <div
                  className="rounded-xl p-3 space-y-1.5"
                  style={{
                    background: 'rgba(255,255,255,0.06)',
                    border: '1px solid rgba(235, 202, 122, 0.32)',
                  }}
                >
                  <div className="flex items-center justify-between gap-2 text-[10px]">
                    <span className="inline-flex items-center gap-1 font-bold text-[#EBCA7A]">
                      <Sparkles className="w-3 h-3" />
                      {tr ? 'Gönül Ayeti / Hadisi' : 'Daily Verse / Hadith'}
                    </span>
                    <span className="text-[#C2D6CE] font-semibold truncate">{snap.quote.source}</span>
                  </div>
                  {snap.quote.arabic && (
                    <div
                      dir="rtl"
                      className="text-right text-[14px] leading-relaxed font-semibold text-[#EBCA7A]"
                    >
                      {snap.quote.arabic}
                    </div>
                  )}
                  <div className="text-[12px] leading-snug text-[#F5F3EB]/95">
                    “{snap.quote.text}”
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* iOS LOCK SCREEN WIDGETS */}
        {showLock && (
          <div className="space-y-1.5">
            <div className="flex items-center gap-1.5 text-[11px] font-bold opacity-75">
              <Lock className="w-3.5 h-3.5" />
              <span>
                {tr
                  ? '4. iPhone Kilit Ekranı Widget’ları (Telefonu Açmadan Görün)'
                  : '4. iPhone Lock Screen Widgets'}
              </span>
            </div>
            <div
              className="rounded-[28px] p-5 text-white max-w-[360px] space-y-3"
              style={{
                background:
                  'radial-gradient(circle at 50% 0%, rgba(28,74,64,0.85) 0%, #0D1724 65%, #070C14 100%)',
                border: '1px solid rgba(255,255,255,0.16)',
              }}
            >
              {/* Inline widget above clock */}
              <div className="text-center text-[12px] font-semibold tracking-tight text-white/90">
                ☾ {next ? `${next.label} ${fmt(next.at)} · ${shortCountdown}` : 'Nur-u Dua'}
              </div>
              {/* Simulated iOS Lock Screen Clock */}
              <div className="text-center text-[56px] font-black leading-none tracking-tight text-white/95 tabular-nums">
                {clockNow}
              </div>
              {/* Rectangular + Circular widgets below clock */}
              <div className="flex items-center justify-center gap-3 pt-1">
                {/* Rectangular */}
                <div className="flex-1 rounded-2xl px-3 py-2 bg-white/12 backdrop-blur-md border border-white/15 text-left space-y-0.5">
                  <div className="flex items-center justify-between text-[11px] font-bold">
                    <span>☾ {next?.label || 'Vakit'}</span>
                    <span className="tabular-nums">{next ? fmt(next.at) : '--:--'}</span>
                  </div>
                  <div className="text-[14px] font-black tabular-nums leading-tight">
                    <span className="text-[10px] font-semibold opacity-80 mr-1">
                      {tr ? 'Kalan' : 'In'}
                    </span>
                    {countdown}
                  </div>
                  <div className="text-[10px] opacity-75 truncate">{snap.city}</div>
                </div>
                {/* Circular */}
                <div className="w-[66px] h-[66px] rounded-full bg-white/12 backdrop-blur-md border border-white/20 flex flex-col items-center justify-center text-center p-1 shrink-0">
                  <span className="text-[9px] leading-none opacity-85">☾</span>
                  <span className="text-[13px] font-black tabular-nums leading-tight">
                    {next ? fmt(next.at) : '--:--'}
                  </span>
                  <span className="text-[8.5px] font-semibold opacity-85 truncate max-w-[54px]">
                    {next?.label || 'Nur'}
                  </span>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* DEDICATED DAILY VERSE WIDGET */}
        {showVerse && (
          <div className="space-y-1.5">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-1.5 text-[11px] font-bold opacity-75">
                <BookOpen className="w-3.5 h-3.5" />
                <span>
                  {tr
                    ? '5. Özel Gönül Ayeti / Hadisi Widget’ı (iPhone & Android)'
                    : '5. Dedicated Daily Verse Widget'}
                </span>
              </div>
              {onEditVerse && (
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onEditVerse();
                  }}
                  className="text-[11px] font-bold underline underline-offset-2 text-emerald-700 dark:text-amber-300 cursor-pointer"
                >
                  {tr ? 'Gönül Ayetini Değiştir →' : 'Edit Verse →'}
                </button>
              )}
            </div>
            <div className="rounded-[22px] p-4 space-y-2 max-w-[360px]" style={WIDGET_BG}>
              <div className="flex items-center gap-2">
                <img src={kaabaSrc} alt="" className="w-5 h-5 rounded-md object-cover shrink-0" />
                <span className="text-[11px] font-bold text-[#EBCA7A]">
                  {tr ? 'Nur-u Dua · Gönül Ayeti' : 'Nur-u Dua · Daily Verse'}
                </span>
                <span className="ml-auto text-[9.5px] text-[#C2D6CE]">{snap.hijri}</span>
              </div>
              {snap.quote.arabic && (
                <div
                  dir="rtl"
                  className="text-right text-[15px] leading-relaxed font-semibold text-[#EBCA7A]"
                >
                  {snap.quote.arabic}
                </div>
              )}
              <div className="text-[12.5px] leading-snug text-[#F5F3EB]">“{snap.quote.text}”</div>
              <div className="text-[10px] font-bold text-[#C2D6CE]">
                {snap.quote.source || 'Nur-u Dua'}
              </div>
            </div>
          </div>
        )}

        {/* APPLE WATCH LIVE PREVIEW (4 SCREENS + WATCH FACE COMPLICATIONS) */}
        {showWatch && (
          <div className="space-y-2.5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-1.5 text-[11px] font-bold opacity-75">
                <Watch className="w-3.5 h-3.5" />
                <span>
                  {tr
                    ? '6. Apple Watch Uygulaması & Kadran Widget’ları (Canlı Deneyin)'
                    : '6. Apple Watch App & Watch Face Complications'}
                </span>
              </div>
              <div className="flex flex-wrap gap-1">
                {(
                  [
                    { id: 'prayers', label: tr ? 'Vakitler' : 'Prayers' },
                    { id: 'zikir', label: tr ? 'Zikirmatik' : 'Dhikr' },
                    { id: 'qibla', label: tr ? 'Kıble' : 'Qibla' },
                    { id: 'verse', label: tr ? 'Gönül Ayeti' : 'Verse' },
                  ] as const
                ).map((scr) => (
                  <button
                    key={scr.id}
                    type="button"
                    onClick={() => setWatchScreen(scr.id)}
                    className={`px-2 py-1 rounded-lg text-[10.5px] font-bold border cursor-pointer transition ${
                      watchScreen === scr.id
                        ? 'bg-[#12372A] text-[#EBCA7A] border-[#EBCA7A]/60'
                        : isSerene
                        ? 'bg-white border-[#DDD6C7] text-[#1A2E25]'
                        : 'bg-[#20262D] border-[#333C47] text-white'
                    }`}
                  >
                    {scr.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-5">
              {/* Realistic Apple Watch Bezel */}
              <div className="relative inline-flex items-center">
                <div
                  className="w-[192px] h-[230px] rounded-[42px] p-[9px] shadow-2xl relative"
                  style={{
                    background: 'linear-gradient(145deg, #2B3038 0%, #12151A 100%)',
                    border: '2px solid #3C434E',
                  }}
                >
                  {/* Digital Crown */}
                  <div
                    className="absolute -right-[7px] top-[50px] w-[7px] h-[34px] rounded-r-md"
                    style={{
                      background: 'linear-gradient(180deg, #525965 0%, #262B33 100%)',
                      border: '1px solid #101216',
                    }}
                  />
                  {/* Side button */}
                  <div className="absolute -right-[5px] top-[102px] w-[5px] h-[44px] rounded-r-sm bg-[#2A3038]" />

                  {/* Inner OLED Screen */}
                  <div
                    className="w-full h-full rounded-[33px] p-3 flex flex-col justify-between overflow-hidden"
                    style={{
                      background: 'linear-gradient(145deg, #0B2220 0%, #0E1E30 55%, #070E18 100%)',
                      color: '#F5F3EB',
                    }}
                  >
                    {/* Watch status bar */}
                    <div className="flex items-center justify-between text-[9.5px] font-bold">
                      <span className="text-[#EBCA7A] truncate max-w-[95px]">
                        {watchScreen === 'prayers'
                          ? snap.city
                          : watchScreen === 'zikir'
                          ? zikirPhrase
                          : watchScreen === 'qibla'
                          ? tr
                            ? 'Kıble'
                            : 'Qibla'
                          : tr
                          ? 'Gönül Ayeti'
                          : 'Verse'}
                      </span>
                      <span className="tabular-nums text-white/85">{clockNow}</span>
                    </div>

                    {watchScreen === 'prayers' && (
                      <div className="space-y-1.5 my-auto">
                        <div className="rounded-xl p-2 bg-white/8 border border-[#EBCA7A]/40">
                          <div className="text-[9.5px] font-bold text-[#C2D6CE]">
                            {tr ? 'Sıradaki' : 'Next'} · {next?.label || '—'}
                          </div>
                          <div className="flex items-baseline justify-between gap-1">
                            <span className="text-[22px] font-black text-[#EBCA7A] tabular-nums leading-tight">
                              {next ? fmt(next.at) : '--:--'}
                            </span>
                            <span className="text-[11px] font-bold text-[#F5F3EB] tabular-nums">
                              {countdown}
                            </span>
                          </div>
                        </div>
                        <div className="space-y-1">
                          {today.slice(0, 3).map((p) => {
                            const isNext = next && p.at === next.at;
                            return (
                              <div
                                key={`w-${p.at}`}
                                className="flex items-center justify-between px-2 py-1 rounded-lg text-[10.5px] font-bold"
                                style={{
                                  background: isNext ? '#EBCA7A' : 'rgba(255,255,255,0.07)',
                                  color: isNext ? '#070E18' : '#F5F3EB',
                                }}
                              >
                                <span>{p.label}</span>
                                <span className="tabular-nums">{fmt(p.at)}</span>
                              </div>
                            );
                          })}
                        </div>
                      </div>
                    )}

                    {watchScreen === 'zikir' && (
                      <div className="flex flex-col items-center justify-center gap-1.5 my-auto">
                        <button
                          type="button"
                          onClick={() => setWatchZikir((c) => c + 1)}
                          className="w-[104px] h-[104px] rounded-full flex flex-col items-center justify-center relative cursor-pointer active:scale-95 transition"
                          style={{
                            background: `conic-gradient(#EBCA7A ${(zikirStep / 33) * 360}deg, rgba(255,255,255,0.14) 0deg)`,
                          }}
                          title={tr ? 'Zikir saymak için dokun' : 'Tap to count'}
                        >
                          <div className="w-[86px] h-[86px] rounded-full bg-[#0A1922] flex flex-col items-center justify-center">
                            <span className="text-[28px] font-black tabular-nums leading-none text-[#F5F3EB]">
                              {zikirStep}
                            </span>
                            <span className="text-[9px] font-semibold text-[#C2D6CE] mt-0.5">
                              / 33 · {tr ? 'Dokun' : 'Tap'}
                            </span>
                          </div>
                        </button>
                        <div className="w-full flex items-center justify-between text-[9.5px] px-1 text-[#C2D6CE]">
                          <span>
                            {tr ? 'Toplam' : 'Total'}: {watchZikir}
                          </span>
                          <button
                            type="button"
                            onClick={() => setWatchZikir(0)}
                            aria-label={tr ? 'Sıfırla' : 'Reset'}
                            className="text-[#EBCA7A] cursor-pointer"
                          >
                            <RotateCcw className="w-3 h-3" />
                          </button>
                        </div>
                      </div>
                    )}

                    {watchScreen === 'qibla' && (
                      <div className="flex flex-col items-center justify-center gap-1.5 my-auto">
                        <div className="w-[92px] h-[92px] rounded-full border-[3px] border-[#2EC484] flex flex-col items-center justify-center relative bg-emerald-950/30">
                          <Compass
                            className="w-8 h-8 text-[#2EC484]"
                            style={{ transform: `rotate(${snap.qiblaDeg || 151}deg)` }}
                          />
                          <span className="text-[11px] font-black text-[#EBCA7A] tabular-nums mt-0.5">
                            {Math.round(snap.qiblaDeg || 151)}°
                          </span>
                        </div>
                        <div className="text-[10.5px] font-extrabold text-[#2EC484]">
                          {tr ? 'Kıble Hazır ✓' : 'Qibla Ready ✓'}
                        </div>
                        <div className="text-[9.5px] text-[#C2D6CE]">
                          {snap.city} · {(snap.kaabaKm || 2398).toLocaleString()} km
                        </div>
                      </div>
                    )}

                    {watchScreen === 'verse' && (
                      <div className="my-auto rounded-xl p-2 bg-white/6 border border-[#EBCA7A]/35 space-y-1">
                        {snap.quote.arabic && (
                          <div
                            dir="rtl"
                            className="text-right text-[12px] leading-snug font-semibold text-[#EBCA7A] line-clamp-2"
                          >
                            {snap.quote.arabic}
                          </div>
                        )}
                        <div className="text-[10.5px] leading-snug text-[#F5F3EB] line-clamp-3">
                          “{snap.quote.text}”
                        </div>
                        <div className="text-[8.5px] font-bold text-[#C2D6CE] truncate">
                          {snap.quote.source}
                        </div>
                      </div>
                    )}

                    {/* Page dots matching watchOS TabView */}
                    <div className="flex items-center justify-center gap-1 pt-0.5">
                      {(['prayers', 'zikir', 'qibla', 'verse'] as const).map((dot) => (
                        <span
                          key={dot}
                          className={`w-1.5 h-1.5 rounded-full ${
                            watchScreen === dot ? 'bg-[#EBCA7A]' : 'bg-white/25'
                          }`}
                        />
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Watch Face Complications Preview */}
              <div className="flex-1 min-w-[210px] space-y-2.5">
                <div className="text-[11px] font-bold opacity-80">
                  {tr ? 'Saat Kadranı Widget’ları (Complications)' : 'Watch Face Complications'}
                </div>
                <div className="flex items-center gap-2.5">
                  {/* Circular Gauge */}
                  <div
                    className="w-[64px] h-[64px] rounded-full flex flex-col items-center justify-center text-center shrink-0"
                    style={{
                      background: 'conic-gradient(#EBCA7A 235deg, rgba(255,255,255,0.16) 0deg)',
                    }}
                  >
                    <div className="w-[54px] h-[54px] rounded-full bg-[#091321] flex flex-col items-center justify-center text-white">
                      <span className="text-[11.5px] font-black text-[#EBCA7A] tabular-nums leading-tight">
                        {next ? fmt(next.at) : '--:--'}
                      </span>
                      <span className="text-[8px] text-[#C2D6CE] truncate max-w-[44px]">
                        {next?.label || 'Vakit'}
                      </span>
                    </div>
                  </div>
                  {/* Smart Stack Rectangular */}
                  <div
                    className="flex-1 rounded-2xl px-3 py-2 text-white space-y-0.5"
                    style={WIDGET_BG}
                  >
                    <div className="flex items-center justify-between text-[10.5px] font-bold text-[#EBCA7A]">
                      <span>☾ {next?.label || 'Vakit'}</span>
                      <span className="tabular-nums">{next ? fmt(next.at) : '--:--'}</span>
                    </div>
                    <div className="text-[13px] font-black tabular-nums">
                      <span className="text-[9.5px] font-semibold text-[#C2D6CE] mr-1">
                        {tr ? 'Kalan' : 'In'}
                      </span>
                      {countdown}
                    </div>
                    <div className="text-[9px] text-[#C2D6CE] truncate">{snap.city}</div>
                  </div>
                </div>
                <p className="text-[11px] opacity-75 leading-relaxed">
                  {tr
                    ? '• 33-33-33 tesbihatta Digital Crown çevirerek veya dokunarak sayar; 33, 66 ve 99’da özel titreşim verir.\n• Kıble pusulası bilekte yönü bulunca yeşil onay ve titreşim verir.'
                    : '• 33-33-33 dhikr counter with Digital Crown + haptic pulses at 33/66/99.\n• Wrist Qibla compass with green alignment haptic.'}
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Setup Guide + Android 1-Tap Pin */}
        <div
          className={`rounded-2xl border p-4 space-y-3 text-xs ${
            isSerene ? 'bg-white border-[#DDD6C7]' : 'bg-[#20262D] border-[#333C47]'
          }`}
        >
          <div className="font-black text-sm flex items-center gap-1.5">
            <CheckCircle2 className="w-4 h-4 text-emerald-600" />
            <span>{tr ? 'Telefona Nasıl Eklenir?' : 'How to Add on Your Phone'}</span>
          </div>

          {isNativePrayerAlarm() && (
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => void handlePinAndroid('prayer')}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-emerald-700 hover:bg-emerald-600 text-white font-bold cursor-pointer"
              >
                <PlusCircle className="w-4 h-4" />
                <span>{tr ? 'Vakit Widget’ını Ana Ekrana Ekle' : 'Pin Prayer Widget'}</span>
              </button>
              <button
                type="button"
                onClick={() => void handlePinAndroid('verse')}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-emerald-700 text-emerald-800 dark:text-amber-300 dark:border-amber-300/50 font-bold cursor-pointer"
              >
                <PlusCircle className="w-4 h-4" />
                <span>{tr ? 'Gönül Ayeti Widget’ını Ekle' : 'Pin Daily Verse Widget'}</span>
              </button>
            </div>
          )}
          {pinMsg && <p className="font-semibold text-emerald-700 dark:text-amber-300">{pinMsg}</p>}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 opacity-90">
            <div className="space-y-1">
              <div className="font-extrabold">📱 iPhone (iOS 16+)</div>
              <p className="leading-relaxed">
                {tr
                  ? '• Ana Ekran: Boş bir yere uzun bas → sol üstten (+) → “Nur-u Dua” ara → Küçük, Orta, Büyük veya Gönül Ayeti seç.'
                  : '• Home Screen: Long-press → tap (+) → search “Nur-u Dua” → pick Small, Medium, Large, or Daily Verse.'}
              </p>
              <p className="leading-relaxed">
                {tr
                  ? '• Kilit Ekranı: Kilit ekranına uzun bas → Özelleştir → Kilit Ekranı → Saat üstü veya altına “Nur-u Dua” ekle.'
                  : '• Lock Screen: Long-press lock screen → Customize → add “Nur-u Dua” above or below the clock.'}
              </p>
            </div>
            <div className="space-y-1">
              <div className="font-extrabold">🤖 Android &amp; ⌚ Apple Watch</div>
              <p className="leading-relaxed">
                {tr
                  ? '• Android: Ana ekrana uzun bas → Widget’lar → “Nur-u Dua” Namaz Vakitleri veya Gönül Ayeti widget’ını sürükle.'
                  : '• Android: Long-press home screen → Widgets → drag Nur-u Dua Prayer Times or Daily Verse.'}
              </p>
              <p className="leading-relaxed">
                {tr
                  ? '• Apple Watch: iPhone’a yüklenince saatte otomatik görünür; saat kadranına uzun basıp Düzenle’den “Nur-u Dua” ekle.'
                  : '• Apple Watch: Installs automatically with the iPhone app; long-press your watch face → Edit to add “Nur-u Dua”.'}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
