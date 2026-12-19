import React, { useEffect, useRef, useState } from 'react';
import Hls from 'hls.js';
import {
  Loader2,
  Maximize2,
  Pause,
  Play,
  Radio,
  Square,
  Tv,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { stopAllAudio } from '../utils/audioEngine';
import { LanguageCode } from '../data/translations';
import { getUi } from '../data/uiI18n';

interface KaabaLivePanelProps {
  isDarkTheme: boolean;
  lang?: LanguageCode;
}

interface QuranRadioStation {
  id: string;
  name: string;
  subtitle: string;
  url: string;
}

const QURAN_RADIO_STATIONS: QuranRadioStation[] = [
  {
    id: 'alafasy',
    name: 'Mişâri Râşid el-Afâsî',
    subtitle: '24 Saat Kesintisiz Kur’an-ı Kerim',
    url: 'https://backup.qurango.net/radio/mishary_alafasi',
  },
  {
    id: 'muaiqly',
    name: 'Mâhir el-Muaykilî',
    subtitle: 'Mescid-i Harâm İmamı • 24 Saat Canlı',
    url: 'https://backup.qurango.net/radio/maher_al_meaqli',
  },
  {
    id: 'shuraim',
    name: 'Suud eş-Şüreym',
    subtitle: 'Mescid-i Harâm (Kâbe) İmamı • 24 Saat Canlı',
    url: 'https://backup.qurango.net/radio/saud_alshuraim',
  },
  {
    id: 'minshawi',
    name: 'Muhammed Sıddîk el-Minşâvî',
    subtitle: 'Huşûlu Hatim • 24 Saat Canlı',
    url: 'https://backup.qurango.net/radio/mohammed_siddiq_alminshawi',
  },
  {
    id: 'dosari',
    name: 'Yâsir ed-Devserî',
    subtitle: 'Mescid-i Harâm • 24 Saat Canlı',
    url: 'https://backup.qurango.net/radio/yasser_aldosari',
  },
  {
    id: 'husary',
    name: 'Mahmud Halil el-Husarî',
    subtitle: 'Tecvidli Hatim • 24 Saat Canlı',
    url: 'https://backup.qurango.net/radio/mahmoud_khalil_alhussary',
  },
  {
    id: 'abdulbasit',
    name: 'Abdülbâsit Abdüssamed',
    subtitle: 'Mücevved Tilavet • 24 Saat Canlı',
    url: 'https://backup.qurango.net/radio/abdulbasit_abdulsamad_mojawwad',
  },
];

// Resmî doğrudan HLS yayın akışları — YouTube logosu, reklam ve dış bağlantı yoktur
const LIVE_VIDEO_CHANNELS = [
  {
    id: 'makkah',
    title: 'Kâbe-i Muazzama (Mekke)',
    hlsUrl: 'https://cdn-globecast.akamaized.net/live/eds/saudi_quran/hls_roku/index.m3u8',
  },
  {
    id: 'madinah',
    title: 'Mescid-i Nebevî (Medine)',
    hlsUrl: 'https://cdn-globecast.akamaized.net/live/eds/saudi_sunnah/hls_roku/index.m3u8',
  },
] as const;

export const KaabaLivePanel: React.FC<KaabaLivePanelProps> = ({ lang = 'tr' }) => {
  const ui = getUi(lang);
  const [channelId, setChannelId] = useState<'makkah' | 'madinah'>('makkah');
  const [videoLoading, setVideoLoading] = useState<boolean>(true);
  const [videoPlaying, setVideoPlaying] = useState<boolean>(false);
  const [videoMuted, setVideoMuted] = useState<boolean>(false);
  const [videoError, setVideoError] = useState<string>('');

  const [activeRadioId, setActiveRadioId] = useState<string | null>(null);
  const [radioLoading, setRadioLoading] = useState<boolean>(false);
  const [radioError, setRadioError] = useState<string>('');

  const videoRef = useRef<HTMLVideoElement | null>(null);
  const videoContainerRef = useRef<HTMLDivElement | null>(null);
  const hlsRef = useRef<Hls | null>(null);
  const radioAudioRef = useRef<HTMLAudioElement | null>(null);

  const activeChannel =
    LIVE_VIDEO_CHANNELS.find((c) => c.id === channelId) || LIVE_VIDEO_CHANNELS[0];

  // Saf HLS video oynatıcıyı bağla (Safari/iOS yerel HLS, Chrome/Android hls.js)
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    setVideoLoading(true);
    setVideoError('');
    setVideoPlaying(false);

    if (hlsRef.current) {
      hlsRef.current.destroy();
      hlsRef.current = null;
    }

    const tryAutoPlay = () => {
      video.muted = false;
      setVideoMuted(false);
      video
        .play()
        .then(() => {
          setVideoPlaying(true);
          setVideoLoading(false);
        })
        .catch(() => {
          // Tarayıcı sesli otomatik başlatmayı engellerse sessiz başlat, tek dokunuşla ses açılsın
          video.muted = true;
          setVideoMuted(true);
          video
            .play()
            .then(() => {
              setVideoPlaying(true);
              setVideoLoading(false);
            })
            .catch(() => {
              setVideoLoading(false);
            });
        });
    };

    if (video.canPlayType('application/vnd.apple.mpegurl')) {
      video.src = activeChannel.hlsUrl;
      video.onloadedmetadata = tryAutoPlay;
      video.onerror = () => {
        setVideoLoading(false);
        setVideoError('Canlı yayına bağlanılamadı. İnternet bağlantınızı kontrol edip tekrar deneyin.');
      };
    } else if (Hls.isSupported()) {
      const hls = new Hls({
        enableWorker: true,
        lowLatencyMode: true,
        backBufferLength: 30,
      });
      hlsRef.current = hls;
      hls.loadSource(activeChannel.hlsUrl);
      hls.attachMedia(video);
      hls.on(Hls.Events.MANIFEST_PARSED, tryAutoPlay);
      hls.on(Hls.Events.ERROR, (_event, data) => {
        if (data.fatal) {
          if (data.type === Hls.ErrorTypes.NETWORK_ERROR) {
            hls.startLoad();
          } else {
            setVideoLoading(false);
            setVideoError('Canlı yayın şu an yüklenemedi. İnternet bağlantınızı kontrol edin.');
          }
        }
      });
    } else {
      setVideoLoading(false);
      setVideoError('Bu tarayıcı canlı akış formatını desteklemiyor.');
    }

    return () => {
      if (hlsRef.current) {
        hlsRef.current.destroy();
        hlsRef.current = null;
      }
      video.pause();
      video.removeAttribute('src');
      video.load();
    };
  }, [activeChannel.hlsUrl]);

  useEffect(() => {
    return () => {
      if (radioAudioRef.current) {
        radioAudioRef.current.pause();
        radioAudioRef.current.src = '';
        radioAudioRef.current = null;
      }
    };
  }, []);

  const toggleVideoPlay = () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      video.play().then(() => setVideoPlaying(true)).catch(() => {});
    } else {
      video.pause();
      setVideoPlaying(false);
    }
  };

  const toggleVideoMute = () => {
    const video = videoRef.current;
    if (!video) return;
    const nextMuted = !video.muted;
    video.muted = nextMuted;
    setVideoMuted(nextMuted);
    if (!nextMuted && activeRadioId) {
      stopRadio();
    }
  };

  const handleFullscreen = () => {
    const el = videoContainerRef.current || videoRef.current;
    if (!el) return;
    if (document.fullscreenElement) {
      document.exitFullscreen().catch(() => {});
    } else if (el.requestFullscreen) {
      el.requestFullscreen().catch(() => {});
    } else if ((videoRef.current as any)?.webkitEnterFullscreen) {
      (videoRef.current as any).webkitEnterFullscreen();
    }
  };

  const stopRadio = () => {
    if (radioAudioRef.current) {
      radioAudioRef.current.pause();
      radioAudioRef.current.src = '';
      radioAudioRef.current = null;
    }
    setActiveRadioId(null);
    setRadioLoading(false);
  };

  const toggleRadio = (station: QuranRadioStation) => {
    stopAllAudio();
    setRadioError('');

    if (activeRadioId === station.id) {
      stopRadio();
      return;
    }

    // Kur'an radyosu açıldığında Kâbe görüntüsünü sessize al (Kâbe'yi izlerken seçili kâriden dinle)
    if (videoRef.current && !videoRef.current.muted) {
      videoRef.current.muted = true;
      setVideoMuted(true);
    }

    stopRadio();
    setActiveRadioId(station.id);
    setRadioLoading(true);

    const audio = new Audio(station.url);
    radioAudioRef.current = audio;

    audio.onplaying = () => {
      setRadioLoading(false);
      if ('mediaSession' in navigator) {
        navigator.mediaSession.metadata = new MediaMetadata({
          title: station.name,
          artist: 'Nur-u Dua & Ezan Vakitleri — Canlı Kur’an-ı Kerim',
          album: '24 Saat Kur’an-ı Kerim',
        });
        navigator.mediaSession.setActionHandler('pause', () => stopRadio());
        navigator.mediaSession.setActionHandler('stop', () => stopRadio());
      }
    };

    audio.onerror = () => {
      setRadioLoading(false);
      setActiveRadioId(null);
      setRadioError('Canlı Kur’an yayınına bağlanılamadı; başka bir okuyucu deneyebilirsiniz.');
    };

    audio.play().catch(() => {
      setRadioLoading(false);
      setActiveRadioId(null);
      setRadioError('Ses yayını başlatılamadı; lütfen tekrar dokunun.');
    });
  };

  return (
    <div className="max-w-5xl mx-auto space-y-5 pb-20 animate-fadeIn">
      {/* SAF CANLI KÂBE GÖRÜNTÜSÜ — BAĞLANTI, REKLAM VE YOUTUBE YOK */}
      <div className="t-card rounded-3xl p-3 sm:p-4 border shadow-lg space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2 px-1">
          <div className="flex items-center space-x-2.5">
            <span className="inline-flex items-center space-x-1.5 text-[11px] font-bold px-2.5 py-1 rounded-full bg-rose-600 text-white">
              <span className="w-2 h-2 rounded-full bg-white animate-pulse" />
              <span>{ui.liveBadge}</span>
            </span>
            <h2 className="text-base sm:text-lg font-extrabold">
              {activeChannel.id === 'makkah' ? ui.kaabaMakkah : ui.kaabaMadinah}
            </h2>
          </div>

          {/* Mekke / Medine Geçişi */}
          <div className="flex items-center gap-1.5">
            {LIVE_VIDEO_CHANNELS.map((ch) => (
              <button
                key={ch.id}
                type="button"
                onClick={() => setChannelId(ch.id)}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold inline-flex items-center space-x-1.5 transition-all cursor-pointer border ${
                  channelId === ch.id ? 't-accent-btn border-transparent shadow' : 't-subtle'
                }`}
              >
                <Tv className="w-3.5 h-3.5" />
                <span>{ch.id === 'makkah' ? ui.kaabaMakkah : ui.kaabaMadinah}</span>
              </button>
            ))}
          </div>
        </div>

        {/* SAF VİDEO ALANI */}
        <div
          ref={videoContainerRef}
          className="relative w-full aspect-video rounded-2xl overflow-hidden bg-black group"
        >
          <video
            ref={videoRef}
            playsInline
            autoPlay
            onClick={toggleVideoPlay}
            className="w-full h-full object-cover cursor-pointer"
          />

          {/* Yükleniyor Göstergesi */}
          {videoLoading && !videoError && (
            <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/60 text-white space-y-2 pointer-events-none">
              <Loader2 className="w-8 h-8 animate-spin text-amber-400" />
              <span className="text-xs font-bold">{activeChannel.title} bağlanıyor...</span>
            </div>
          )}

          {/* Hata Durumu */}
          {videoError && (
            <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/80 text-white p-6 text-center space-y-3">
              <p className="text-xs sm:text-sm font-semibold opacity-90">{videoError}</p>
              <button
                type="button"
                onClick={() => setChannelId((c) => (c === 'makkah' ? 'makkah' : 'madinah'))}
                className="px-4 py-2 rounded-xl bg-emerald-600 text-white text-xs font-bold cursor-pointer"
              >
                Tekrar Bağlan
              </button>
            </div>
          )}

          {/* Sessiz Başladıysa Tek Tıkla Ses Aç */}
          {!videoLoading && !videoError && videoMuted && !activeRadioId && (
            <button
              type="button"
              onClick={toggleVideoMute}
              className="absolute top-3 right-3 px-3.5 py-2 rounded-full bg-black/70 hover:bg-black/90 text-white text-xs font-bold flex items-center space-x-1.5 backdrop-blur-sm border border-white/15 cursor-pointer"
            >
              <VolumeX className="w-4 h-4 text-amber-400" />
              <span>Kur’an Sesini Aç</span>
            </button>
          )}

          {/* Alt Sade Oynatma Kontrol Çubuğu */}
          <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between px-3 py-2 rounded-2xl bg-black/55 backdrop-blur-md text-white border border-white/10">
            <div className="flex items-center space-x-2">
              <button
                type="button"
                onClick={toggleVideoPlay}
                className="p-1.5 rounded-xl bg-white/15 hover:bg-white/25 cursor-pointer"
                title={videoPlaying ? 'Duraklat' : 'Oynat'}
              >
                {videoPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
              </button>
              <button
                type="button"
                onClick={toggleVideoMute}
                className="p-1.5 rounded-xl bg-white/15 hover:bg-white/25 cursor-pointer"
                title={videoMuted ? 'Sesi Aç' : 'Sessize Al'}
              >
                {videoMuted ? <VolumeX className="w-4 h-4 text-amber-300" /> : <Volume2 className="w-4 h-4" />}
              </button>
              <span className="text-xs font-bold opacity-90 hidden sm:inline">
                {activeChannel.title} • 24 Saat Canlı
              </span>
            </div>

            <button
              type="button"
              onClick={handleFullscreen}
              className="p-1.5 rounded-xl bg-white/15 hover:bg-white/25 cursor-pointer"
              title="Tam Ekran"
            >
              <Maximize2 className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* 24 SAAT CANLI KUR'AN-I KERİM DİNLE (ARKA PLANDA ÇALAR) */}
      <div className="t-card rounded-3xl p-5 border space-y-4 shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center space-x-2.5">
            <Radio className="w-5 h-5 text-emerald-500" />
            <div>
              <h3 className="font-bold text-base sm:text-lg">24 Saat Canlı Kur’an-ı Kerim</h3>
              <p className="text-xs t-muted">
                Kâbe görüntüsünü izlerken veya ekran kapalıyken arka planda kesintisiz Kur’an-ı Kerim dinleyin.
              </p>
            </div>
          </div>
          {activeRadioId && (
            <button
              type="button"
              onClick={stopRadio}
              className="px-3.5 py-1.5 rounded-xl text-xs font-bold bg-rose-600 text-white flex items-center space-x-1 cursor-pointer"
            >
              <Square className="w-3.5 h-3.5" />
              <span>Durdur</span>
            </button>
          )}
        </div>

        {radioError && (
          <div className="p-3 rounded-xl bg-rose-500/10 border border-rose-500/30 text-xs text-rose-500 font-semibold">
            {radioError}
          </div>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {QURAN_RADIO_STATIONS.map((station) => {
            const isPlaying = activeRadioId === station.id;
            return (
              <div
                key={station.id}
                className={`rounded-2xl p-4 border flex flex-col justify-between space-y-3 transition-all ${
                  isPlaying ? 't-accent-soft border-emerald-500/50 shadow' : 't-subtle'
                }`}
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <div className="font-bold text-sm">{station.name}</div>
                    <div className="text-[11px] t-muted mt-0.5">{station.subtitle}</div>
                  </div>
                  {isPlaying && !radioLoading && (
                    <Volume2 className="w-4 h-4 text-emerald-500 animate-pulse shrink-0" />
                  )}
                </div>

                <button
                  type="button"
                  onClick={() => toggleRadio(station)}
                  className={`w-full py-2 px-3 rounded-xl text-xs font-bold flex items-center justify-center space-x-1.5 cursor-pointer ${
                    isPlaying ? 'bg-rose-600 text-white' : 't-accent-btn'
                  }`}
                >
                  {isPlaying && radioLoading ? (
                    <>
                      <Loader2 className="w-3.5 h-3.5 animate-spin" />
                      <span>Bağlanıyor...</span>
                    </>
                  ) : isPlaying ? (
                    <>
                      <Square className="w-3.5 h-3.5" />
                      <span>Durdur</span>
                    </>
                  ) : (
                    <>
                      <Play className="w-3.5 h-3.5" />
                      <span>Canlı Dinle</span>
                    </>
                  )}
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
