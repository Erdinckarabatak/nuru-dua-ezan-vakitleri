import React, { useState } from 'react';
import {
  Bookmark,
  Check,
  ChevronDown,
  ChevronUp,
  Copy,
  GraduationCap,
  Loader2,
  Share2,
  Square,
  Volume2,
} from 'lucide-react';
import { SOURCE_KIND_LABELS, SourceKind } from '../data/rehberDuasData';
import { copyTextSafe, openWhatsAppShare } from '../utils/duaHub';
import {
  ARABIC_RECITERS,
  getSavedReciter,
  playDuaAudio,
  stopAllAudio,
  supportsExactQuranReciterAudio,
} from '../utils/audioEngine';

export type AppTheme = 'dark' | 'serene';
export type FontScale = 'sm' | 'md' | 'lg' | 'xl';

export interface DuaCardProps {
  id: string;
  title: string;
  arabicText?: string;
  transliteration?: string;
  translation: string;
  source?: string;
  sourceKind?: SourceKind;
  note?: string;
  repeatSuggestion?: string;
  isFavorite: boolean;
  onToggleFavorite: (id: string) => void;
  onMemorize?: (id: string) => void;
  theme: AppTheme;
  fontScale: FontScale;
}

// Daha da kompakt, ekranda az yer kaplayan zarif Arapça yazı boyutları
const ARABIC_SIZE: Record<FontScale, string> = {
  sm: 'text-[13px] leading-[1.7]',
  md: 'text-[15px] leading-[1.75]',
  lg: 'text-[17px] leading-[1.85]',
  xl: 'text-[19px] leading-[1.9]',
};

const BODY_SIZE: Record<FontScale, string> = {
  sm: 'text-xs leading-relaxed',
  md: 'text-sm leading-relaxed',
  lg: 'text-base leading-relaxed',
  xl: 'text-lg leading-relaxed',
};

const TITLE_SIZE: Record<FontScale, string> = {
  sm: 'text-sm',
  md: 'text-base',
  lg: 'text-lg',
  xl: 'text-xl',
};

export const DuaCard: React.FC<DuaCardProps> = ({
  id,
  title,
  arabicText,
  transliteration,
  translation,
  source,
  sourceKind = 'hadith',
  note,
  repeatSuggestion,
  isFavorite,
  onToggleFavorite,
  onMemorize,
  theme,
  fontScale,
}) => {
  const [copied, setCopied] = useState(false);
  const [audioState, setAudioState] = useState<{
    mode: 'ar' | 'tr' | null;
    status: 'idle' | 'loading' | 'playing';
    engineLabel?: string;
  }>({ mode: null, status: 'idle' });
  const [showSourceDetails, setShowSourceDetails] = useState(false);

  const isSerene = theme === 'serene';
  const badgeInfo = SOURCE_KIND_LABELS[sourceKind] || SOURCE_KIND_LABELS.hadith;
  const isQuranAudio = supportsExactQuranReciterAudio(id, source);
  const reciterShort =
    ARABIC_RECITERS.find((r) => r.id === getSavedReciter())?.shortName || 'Afâsî';

  const handleCopy = () => {
    const fullText = [
      title,
      arabicText || '',
      transliteration ? `Okunuşu: ${transliteration}` : '',
      `Anlamı: ${translation}`,
      source ? `Kaynak: ${source}` : '',
    ]
      .filter(Boolean)
      .join('\n\n');
    void copyTextSafe(fullText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleListen = (mode: 'ar' | 'tr') => {
    if (audioState.mode === mode && audioState.status !== 'idle') {
      stopAllAudio();
      setAudioState({ mode: null, status: 'idle' });
      return;
    }

    const textToSpeak = mode === 'ar' && arabicText ? arabicText : `${title}. ${translation}`;
    playDuaAudio({
      duaId: id,
      mode,
      text: textToSpeak,
      source,
      onLoading: () => setAudioState({ mode, status: 'loading' }),
      onPlaying: (engineLabel) => setAudioState({ mode, status: 'playing', engineLabel }),
      onEnd: () => setAudioState({ mode: null, status: 'idle' }),
    });
  };

  return (
    <article
      className={`rounded-3xl p-4 sm:p-5 flex flex-col justify-between space-y-3 transition-all border ${
        isSerene
          ? 'bg-[#FCFBF7] border-[#DDD6C7] text-[#1A2E25] shadow-sm hover:border-[#C5A059]'
          : 'bg-[#1e1f20] border-[#333538] text-[#e3e3e3] shadow-md hover:border-[#4b5158]'
      }`}
    >
      <div className="space-y-2.5">
        {/* Üst Bilgi: Kaynak Türü Rozeti ve Tekrar Tavsiyesi */}
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span
            className={`text-[11px] font-bold px-2.5 py-0.5 rounded-full border ${
              isSerene
                ? sourceKind === 'quran'
                  ? 'bg-[#E8F3EC] text-[#14533C] border-[#BBD9C6]'
                  : sourceKind === 'hanefi'
                  ? 'bg-[#F8F1E1] text-[#8A611C] border-[#E3CE9E]'
                  : sourceKind === 'original'
                  ? 'bg-[#F7ECEC] text-[#8B3A3A] border-[#E2C2C2]'
                  : 'bg-[#EAF1F8] text-[#1D4E78] border-[#C1D7EA]'
                : badgeInfo.badgeClass
            }`}
          >
            {badgeInfo.label}
          </span>
          {repeatSuggestion && (
            <span
              className={`text-[11px] font-semibold px-2.5 py-0.5 rounded-full ${
                isSerene
                  ? 'bg-[#EFE9DA] text-[#5B523F]'
                  : 'bg-[#2d2f31] text-[#c4c7c5]'
              }`}
            >
              {repeatSuggestion}
            </span>
          )}
        </div>

        {/* Başlık */}
        <h4 className={`${TITLE_SIZE[fontScale]} font-bold ${isSerene ? 'text-[#12372A]' : 'text-white'}`}>
          {title}
        </h4>

        {/* Arapça Metin (Kompakt & Rahat Okunur) */}
        {arabicText && (
          <div
            dir="rtl"
            className={`${ARABIC_SIZE[fontScale]} font-arabic text-right px-3 py-2 rounded-xl border ${
              isSerene
                ? 'bg-[#EFF5F0] border-[#D3E3D8] text-[#12372A]'
                : 'bg-[#131314] border-[#333538] text-[#8ab4f8]'
            }`}
          >
            {arabicText}
          </div>
        )}

        {/* Türkçe Okunuşu */}
        {transliteration && (
          <div className="space-y-0.5">
            <span
              className={`text-[10px] font-bold uppercase tracking-wider ${
                isSerene ? 'text-[#8A611C]' : 'text-[#8ab4f8]'
              }`}
            >
              Türkçe Okunuşu
            </span>
            <p className={`${BODY_SIZE[fontScale]} italic ${isSerene ? 'text-[#394E44]' : 'text-[#c4c7c5]'}`}>
              {transliteration}
            </p>
          </div>
        )}

        {/* Türkçe Anlamı */}
        <div className="space-y-0.5">
          <span
            className={`text-[10px] font-bold uppercase tracking-wider ${
              isSerene ? 'text-[#14533C]' : 'text-[#c58af9]'
            }`}
          >
            Türkçe Anlamı
          </span>
          <p
            className={`${BODY_SIZE[fontScale]} whitespace-pre-line ${
              isSerene ? 'text-[#1F2E27]' : 'text-[#e3e3e3]'
            }`}
          >
            {translation}
          </p>
        </div>

        {/* Aktif Ses Bilgisi */}
        {audioState.status !== 'idle' && (
          <div
            className={`text-[11px] font-semibold px-3 py-1 rounded-xl inline-flex items-center space-x-1.5 ${
              isSerene
                ? 'bg-[#E5F2EA] text-[#14533C]'
                : 'bg-emerald-500/15 text-emerald-300'
            }`}
          >
            {audioState.status === 'loading' ? (
              <>
                <Loader2 className="w-3 h-3 animate-spin" />
                <span>Ses hazırlanıyor...</span>
              </>
            ) : (
              <>
                <Volume2 className="w-3 h-3" />
                <span>Okunuyor: {audioState.engineLabel}</span>
              </>
            )}
          </div>
        )}

        {/* Sade Kaynak & Detay Bölümü */}
        {(source || note) && (
          <div className="pt-0.5">
            <button
              type="button"
              onClick={() => setShowSourceDetails((prev) => !prev)}
              className={`inline-flex items-center space-x-1 text-[11px] font-semibold transition-colors cursor-pointer ${
                isSerene
                  ? 'text-[#546B60] hover:text-[#12372A]'
                  : 'text-[#9aa0a6] hover:text-[#8ab4f8]'
              }`}
            >
              <span>Kaynak ve açıklama</span>
              {showSourceDetails ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
            </button>
            {showSourceDetails && (
              <div
                className={`mt-1.5 p-3 rounded-xl text-xs space-y-1 border ${
                  isSerene
                    ? 'bg-[#F4F1E8] border-[#E0D8C8] text-[#45564E]'
                    : 'bg-[#131314] border-[#333538] text-[#c4c7c5]'
                }`}
              >
                {source && (
                  <p>
                    <strong className={isSerene ? 'text-[#12372A]' : 'text-white'}>Kaynak:</strong> {source}
                  </p>
                )}
                {note && <p>{note}</p>}
              </div>
            )}
          </div>
        )}
      </div>

      {/* Alt İşlem Çubuğu: Dinle | Kaydet | Paylaş | Kopyala | Ezberle */}
      <div
        className={`pt-3 border-t flex flex-wrap items-center gap-1.5 ${
          isSerene ? 'border-[#E6E0D3]' : 'border-[#333538]'
        }`}
      >
        <div className="flex flex-wrap items-center gap-1.5 mr-auto">
          {arabicText && (
            <button
              type="button"
              onClick={() => handleListen('ar')}
              title={
                isQuranAudio
                  ? `${reciterShort} Tilaveti ile Arapça Dinle`
                  : 'Arapça Hatip Sesiyle Dinle'
              }
              className={`inline-flex items-center space-x-1 px-2.5 py-1.5 rounded-xl text-[11px] font-semibold transition-colors cursor-pointer ${
                audioState.mode === 'ar'
                  ? 'bg-emerald-600 text-white'
                  : isSerene
                  ? 'bg-[#EFECE3] hover:bg-[#E2DCCB] text-[#12372A]'
                  : 'bg-[#282a2c] hover:bg-[#333538] text-[#c4c7c5]'
              }`}
            >
              {audioState.mode === 'ar' && audioState.status === 'loading' ? (
                <Loader2 className="w-3 h-3 animate-spin" />
              ) : audioState.mode === 'ar' ? (
                <Square className="w-3 h-3" />
              ) : (
                <Volume2 className="w-3.5 h-3.5" />
              )}
              <span>
                {audioState.mode === 'ar'
                  ? 'Durdur'
                  : isQuranAudio
                  ? `${reciterShort} (AR)`
                  : 'Arapça'}
              </span>
            </button>
          )}

          <button
            type="button"
            onClick={() => handleListen('tr')}
            title="Türkçe Hatip Sesiyle Dinle"
            className={`inline-flex items-center space-x-1 px-2.5 py-1.5 rounded-xl text-[11px] font-semibold transition-colors cursor-pointer ${
              audioState.mode === 'tr'
                ? 'bg-emerald-600 text-white'
                : isSerene
                ? 'bg-[#EFECE3] hover:bg-[#E2DCCB] text-[#12372A]'
                : 'bg-[#282a2c] hover:bg-[#333538] text-[#c4c7c5]'
            }`}
          >
            {audioState.mode === 'tr' && audioState.status === 'loading' ? (
              <Loader2 className="w-3 h-3 animate-spin" />
            ) : audioState.mode === 'tr' ? (
              <Square className="w-3 h-3" />
            ) : (
              <Volume2 className="w-3.5 h-3.5" />
            )}
            <span>{audioState.mode === 'tr' ? 'Durdur' : 'Dinle (TR)'}</span>
          </button>

          {onMemorize && (
            <button
              type="button"
              onClick={() => onMemorize(id)}
              title="Ezberleme Modunda Aç"
              className={`inline-flex items-center space-x-1 px-2.5 py-1.5 rounded-xl text-[11px] font-semibold transition-colors cursor-pointer ${
                isSerene
                  ? 'bg-[#EFECE3] hover:bg-[#E2DCCB] text-[#12372A]'
                  : 'bg-[#282a2c] hover:bg-[#333538] text-[#c4c7c5]'
              }`}
            >
              <GraduationCap className="w-3.5 h-3.5" />
              <span>Ezberle</span>
            </button>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          <button
            type="button"
            onClick={() => onToggleFavorite(id)}
            title={isFavorite ? 'Favorilerden Çıkar' : 'Favorilere Kaydet'}
            className={`inline-flex items-center space-x-1 px-2.5 py-1.5 rounded-xl text-[11px] font-semibold transition-colors cursor-pointer ${
              isFavorite
                ? isSerene
                  ? 'bg-[#14533C] text-white'
                  : 'bg-[#8ab4f8] text-slate-950'
                : isSerene
                ? 'bg-[#EFECE3] hover:bg-[#E2DCCB] text-[#12372A]'
                : 'bg-[#282a2c] hover:bg-[#333538] text-[#c4c7c5]'
            }`}
          >
            <Bookmark className="w-3.5 h-3.5" />
            <span>{isFavorite ? 'Kaydedildi' : 'Kaydet'}</span>
          </button>

          <button
            type="button"
            onClick={() =>
              openWhatsAppShare({ title, arabicText, transliteration, translation, source })
            }
            title="WhatsApp ile Paylaş"
            className="t-accent-soft inline-flex items-center space-x-1 px-2.5 py-1.5 rounded-xl text-[11px] font-semibold transition-colors cursor-pointer"
          >
            <Share2 className="w-3.5 h-3.5" />
            <span>WhatsApp</span>
          </button>

          <button
            type="button"
            onClick={async () => {
              const appUrl = 'https://erdinckarabatak.github.io/nuru-dua-ezan-vakitleri/';
              const shareBody = [
                `🤲 ${title}`,
                arabicText || '',
                transliteration ? `Okunuşu: ${transliteration}` : '',
                `Anlamı: ${translation}`,
                source ? `Kaynak: ${source}` : '',
                `Nur-u Dua & Ezan Programı: ${appUrl}`,
              ]
                .filter(Boolean)
                .join('\n\n');
              if (typeof navigator !== 'undefined' && typeof navigator.share === 'function') {
                try {
                  await navigator.share({ title, text: shareBody, url: appUrl });
                  return;
                } catch (e: any) {
                  if (e?.name === 'AbortError') return;
                }
              }
              const ok = await copyTextSafe(shareBody);
              if (ok) {
                setCopied(true);
                setTimeout(() => setCopied(false), 2000);
              }
            }}
            title="Diğer Uygulamalarla Paylaş veya Linki Kopyala"
            className="t-subtle inline-flex items-center space-x-1 px-2.5 py-1.5 rounded-xl text-[11px] font-semibold border transition-colors cursor-pointer"
          >
            {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
            <span>{copied ? 'Link Kopyalandı' : 'Diğer / Link'}</span>
          </button>
        </div>
      </div>
    </article>
  );
};
