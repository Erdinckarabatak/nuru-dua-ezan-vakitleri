import { Capacitor } from '@capacitor/core';
// Kur'an-ı Kerim Gerçek Hafız Tilaveti (EveryAyah Açık Ses Arşivi)
// + Gemini 2.5 Flash Doğal İnsan Sesi Motoru (/api/tts + Kalıcı İnsan Sesi Önbelleği)
// + Çevrimdışı Yedek Sesler (/audio/human & /audio/ar & /audio/tr)

import { PREGENERATED_AR_IDS, PREGENERATED_TR_IDS } from '../data/pregeneratedAudioIds';
import { BUNDLED_HUMAN_AUDIO_KEYS } from '../data/generatedHumanAudioIds';
export { BUNDLED_HUMAN_AUDIO_KEYS };

export function resolvePublicAssetUrl(assetPath: string): string {
  const base = ((import.meta as any)?.env?.BASE_URL || '/').replace(/\/+$/, '');
  const clean = assetPath.replace(/^\/+/, '');
  return `${base}/${clean}`;
}

export function isValidAudioResponse(res: Pick<Response, 'ok' | 'headers'>): boolean {
  if (!res.ok) return false;
  const ct = (res.headers.get('content-type') || '').toLowerCase();
  return ct.includes('audio/') || ct.includes('application/octet-stream');
}

export type ArabicReciterId =
  | 'Alafasy_128kbps'
  | 'MaherAlMuaiqly128kbps'
  | 'Husary_128kbps'
  | 'Abdul_Basit_Murattal_192kbps';

export type TurkishVoiceId = 'tr-human-vakur' | 'tr-human-huzur' | 'tr-human-berrak';
export type ArabicDuaVoiceId = 'ar-human-vakur' | 'ar-human-huzur';

export interface ReciterOption {
  id: ArabicReciterId;
  name: string;
  shortName: string;
  style: string;
}

export interface TurkishVoiceOption {
  id: TurkishVoiceId;
  name: string;
  description: string;
}

export interface ArabicDuaVoiceOption {
  id: ArabicDuaVoiceId;
  name: string;
  description: string;
}

export const ARABIC_RECITERS: ReciterOption[] = [
  {
    id: 'Alafasy_128kbps',
    name: 'Mişâri Râşid el-Afâsî',
    shortName: 'Afâsî',
    style: 'Huzurlu, berrak ve duygulu kıraat',
  },
  {
    id: 'MaherAlMuaiqly128kbps',
    name: 'Mâhir el-Muaykilî',
    shortName: 'Muaykilî',
    style: 'Kâbe imamı, yumuşak ve etkileyici kıraat',
  },
  {
    id: 'Husary_128kbps',
    name: 'Mahmud Halil el-Husarî',
    shortName: 'Husarî',
    style: 'Tecvidi en net, ezberleme için ideal kıraat',
  },
  {
    id: 'Abdul_Basit_Murattal_192kbps',
    name: 'Abdülbâsit Abdüssamed',
    shortName: 'Abdülbâsit',
    style: 'Klasik, derin ve güçlü müretteb tilavet',
  },
];

export const TURKISH_VOICES: TurkishVoiceOption[] = [
  {
    id: 'tr-human-vakur',
    name: '🎙️ Doğal İnsan Sesi — Vakur & Sıcak (Erkek)',
    description: 'Gerçek insan sıcaklığı, doğal nefes ve gönülden dua tonu',
  },
  {
    id: 'tr-human-huzur',
    name: '🎙️ Doğal İnsan Sesi — Huzurlu & Yumuşak (Erkek)',
    description: 'Şefkatli, alçakgönüllü ve derin sükûnet veren yakarış',
  },
  {
    id: 'tr-human-berrak',
    name: '🎙️ Doğal İnsan Sesi — Berrak & Akıcı (Erkek)',
    description: 'Net, akıcı ve sıcak sohbet tadında Türkçe okuma',
  },
];

export const ARABIC_DUA_VOICES: ArabicDuaVoiceOption[] = [
  {
    id: 'ar-human-vakur',
    name: '🎙️ Doğal Arapça Hatip — Huşulu & Vakur (Erkek)',
    description: 'Fasih, doğal nefesli ve huşu dolu Arapça dua okuyuşu',
  },
  {
    id: 'ar-human-huzur',
    name: '🎙️ Doğal Arapça Hatip — Yumuşak & Huzurlu (Erkek)',
    description: 'Yumuşak, sakin ve kalbe ferahlık veren Arapça dua tonu',
  },
];

const SURAH_MAP: Record<string, number> = {
  fatiha: 1, bakara: 2, aliimran: 3, aliamran: 3, nisa: 4, maide: 5, enam: 6, araf: 7,
  enfal: 8, tevbe: 9, yunus: 10, hud: 11, yusuf: 12, rad: 13, ibrahim: 14, hicr: 15,
  nahl: 16, isra: 17, kehf: 18, meryem: 19, taha: 20, enbiya: 21, hac: 22, muminun: 23,
  nur: 24, furkan: 25, suara: 26, neml: 27, kasas: 28, ankebut: 29, rum: 30, lokman: 31,
  secde: 32, ahzab: 33, sebe: 34, fatir: 35, yasin: 36, saffat: 37, sad: 38, zumer: 39,
  mumin: 40, gafir: 40, fussilet: 41, sura: 42, zuhruf: 43, duhan: 44, casiye: 45, ahkaf: 46,
  muhammed: 47, fetih: 48, hucurat: 49, kaf: 50, zariyat: 51, tur: 52, necm: 53, kamer: 54,
  rahman: 55, vakia: 56, hadid: 57, mucadele: 58, hasr: 59, mumtehine: 60, saf: 61, cuma: 62,
  munafikun: 63, tegabun: 64, talak: 65, tahrim: 66, mulk: 67, kalem: 68, hakka: 69, mearic: 70,
  nuh: 71, cin: 72, muzzemmil: 73, muddessir: 74, kiyame: 75, insan: 76, murselat: 77, nebe: 78,
  naziat: 79, abese: 80, tekvir: 81, infitar: 82, mutaffifin: 83, insikak: 84, buruc: 85, tarik: 86,
  ala: 87, gasiye: 88, fecr: 89, beled: 90, sems: 91, leyl: 92, duha: 93, insirah: 94, tin: 95,
  alak: 96, kadir: 97, beyyine: 98, zilzal: 99, adiyat: 100, karia: 101, tekasur: 102, asr: 103,
  humeze: 104, fil: 105, kureys: 106, maun: 107, kevser: 108, kafirun: 109, nasr: 110, tebbet: 111,
  ihlas: 112, felak: 113, nas: 114,
};

function normSurahKey(raw: string): string {
  return raw
    .toLocaleLowerCase('tr-TR')
    .replace(/â/g, 'a')
    .replace(/î/g, 'i')
    .replace(/û/g, 'u')
    .replace(/ç/g, 'c')
    .replace(/ğ/g, 'g')
    .replace(/ı/g, 'i')
    .replace(/ö/g, 'o')
    .replace(/ş/g, 's')
    .replace(/ü/g, 'u')
    .replace(/[^a-z]/g, '');
}

export interface ParsedQuranRef {
  surah: number;
  startAyah: number;
  endAyah: number;
}

export function parseQuranReference(source?: string): ParsedQuranRef | null {
  if (!source) return null;
  const match = source.match(/([A-Za-zÇĞİÖŞÜçğıöşüÂÎÛâîû'’\- ]+?)\s+Suresi[,\s]+(\d+)(?:\s*[-–]\s*(\d+))?/i);
  if (!match) return null;
  const surahRaw = match[1].split('•').pop()?.trim() || match[1];
  const surahNum = SURAH_MAP[normSurahKey(surahRaw)];
  if (!surahNum) return null;
  const startAyah = parseInt(match[2], 10);
  const endAyah = match[3] ? parseInt(match[3], 10) : startAyah;
  if (!startAyah || endAyah < startAyah || endAyah - startAyah > 15) return null;
  return { surah: surahNum, startAyah, endAyah };
}

function pad3(n: number): string {
  return String(n).padStart(3, '0');
}

// Karttaki Arapça metni ayetin başından sonuna TAMAMINI içeren Kur'an duaları (birebir ayet eşleşmesi -> Gerçek Erkek Hafız / Kâri Tilaveti)
export const EXACT_FULL_VERSE_DUA_IDS = new Set<string>([
  'qd-1',   // Fâtiha 1-7
  'qd-5',   // Bakara 128
  'qd-6',   // Bakara 129
  'qd-12',  // Âl-i İmrân 8
  'qd-14',  // Âl-i İmrân 26
  'qd-18',  // Âl-i İmrân 53
  'qd-31',  // İbrâhîm 40-41
  'qd-36',  // Tâhâ 25-28
  'life-2', // Tâhâ 25-28
  'qd-42',  // Müminûn 97-98
  'qd-46',  // Şuarâ 83-85
  'qd-55',  // Nûh 28
  'qd-56',  // Felak 1-5
  'qd-57',  // Nâs 1-6
  'qd-59',  // Âl-i İmrân 194
  'qd-62',  // İbrâhîm 38
  'qd-67',  // Bakara 255 (Âyetel Kürsî)
  'qd-69',  // Âl-i İmrân 9
  'qd-70',  // İhlâs 1-4
  'hacet-sifa-5',               // Şuarâ 80
  'exp-sifa-suara-80',          // Şuarâ 80
  'hacet-nazar-2',              // Kalem 51-52
  'exp-vefat-anne-baba-ibrahim',// İbrâhîm 41
  'pd-15',  // Hûd 56
  'pd-16',  // Sâffât 100
  'pd-18',  // Şuarâ 169
  'pd-25',  // Mâide 118
  'guided-1', // Fâtiha 1 (Besmele)
  'guided-2', // Fâtiha 2 (Hamd)
  'guided-6', // İbrâhîm 41
  'guided-9', // Sâffât 180-182
]);

export function supportsExactQuranReciterAudio(duaId?: string, source?: string): boolean {
  if (!duaId || !EXACT_FULL_VERSE_DUA_IDS.has(duaId)) return false;
  return Boolean(parseQuranReference(source));
}

export function buildEveryAyahUrls(ref: ParsedQuranRef, reciter: ArabicReciterId): string[] {
  const urls: string[] = [];
  for (let a = ref.startAyah; a <= ref.endAyah; a++) {
    urls.push(`https://everyayah.com/data/${reciter}/${pad3(ref.surah)}${pad3(a)}.mp3`);
  }
  return urls;
}

let activeAudio: HTMLAudioElement | null = null;
let activeAbort: AbortController | null = null;
let activeBlobUrl: string | null = null;
let playbackToken = 0;
const sessionHumanBlobCache = new Map<string, { url: string; label: string }>();

export function getSavedReciter(): ArabicReciterId {
  try {
    const v = localStorage.getItem('nur_arabic_reciter') as ArabicReciterId | null;
    if (v && ARABIC_RECITERS.some((r) => r.id === v)) return v;
  } catch {}
  return 'Alafasy_128kbps';
}

export function getSavedTurkishVoice(): TurkishVoiceId {
  try {
    const v = localStorage.getItem('nur_turkish_voice');
    if (v === 'tr-ahmet-vakur') return 'tr-human-vakur';
    if (v === 'tr-ahmet-sade') return 'tr-human-berrak';
    if (v && TURKISH_VOICES.some((t) => t.id === v)) return v as TurkishVoiceId;
  } catch {}
  return 'tr-human-vakur';
}

export function getSavedArabicDuaVoice(): ArabicDuaVoiceId {
  try {
    const v = localStorage.getItem('nur_arabic_dua_voice');
    if (v && ARABIC_DUA_VOICES.some((a) => a.id === v)) return v as ArabicDuaVoiceId;
  } catch {}
  return 'ar-human-vakur';
}

export function stopAllAudio() {
  playbackToken++;
  if (activeAbort) {
    activeAbort.abort();
    activeAbort = null;
  }
  if (activeAudio) {
    activeAudio.pause();
    activeAudio.src = '';
    activeAudio = null;
  }
  if (activeBlobUrl) {
    URL.revokeObjectURL(activeBlobUrl);
    activeBlobUrl = null;
  }
  try {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
  } catch {}
}

function speakWithNativeSpeech(
  text: string,
  mode: 'ar' | 'tr',
  token: number,
  onPlaying?: () => void
): Promise<boolean> {
  return new Promise<boolean>((resolve) => {
    try {
      if (typeof window === 'undefined' || !('speechSynthesis' in window) || !text.trim()) {
        resolve(false);
        return;
      }
      window.speechSynthesis.cancel();
      const cleaned = text.replace(/[•۝]/g, ', ').replace(/\s+/g, ' ').trim();
      const utter = new SpeechSynthesisUtterance(cleaned);
      const targetLang = mode === 'ar' ? 'ar' : 'tr';
      utter.lang = mode === 'ar' ? 'ar-SA' : 'tr-TR';
      utter.rate = mode === 'ar' ? 0.86 : 0.92;
      utter.pitch = 1.0;

      const voices = window.speechSynthesis.getVoices();
      const femalePattern =
        /yelda|emel|filiz|aylin|ebru|derya|seda|selin|elif|asli|aslı|meryem|fatma|ayse|ayşe|samantha|victoria|karen|moira|tessa|kate|serena|martha|nicky|allison|ava|susan|zira|hazel|helena|anna|amelie|audrey|alice|claire|leyla|zeynep|sara|salma|laila|zariyah|mariam|fatima|amina|nora|noura|hoda|lana|amira|aisha|female|woman|kadın|bayan|google türkçe|google us english/i;
      const malePattern =
        /\b(cem|yekta|tolga|ahmet|maged|majed|tarik|hamed|omar|bassel|yusuf|kerem|daniel|alex|aaron|arthur|fred|ralph|oliver|george|male|erkek)\b/i;
      // KESİN KURAL: Yalnızca açıkça erkek olduğu bilinen seslere izin ver; bilinmeyen veya kadın sesini ASLA çalma!
      const matchingMale = voices.filter(
        (v) =>
          v.lang.toLowerCase().startsWith(targetLang) &&
          !femalePattern.test(v.name) &&
          malePattern.test(v.name)
      );
      const preferred =
        matchingMale.find((v) => /enhanced|premium|siri/i.test(v.name)) ||
        matchingMale[0];
      if (!preferred) {
        // Cihazda doğrulanmış erkek sesi yoksa kadın sesi çalma riskine ASLA girme
        resolve(false);
        return;
      }
      utter.voice = preferred;
      utter.pitch = 0.92;

      let settled = false;
      const done = (ok: boolean) => {
        if (!settled) {
          settled = true;
          resolve(ok);
        }
      };
      utter.onstart = () => {
        if (token !== playbackToken) {
          window.speechSynthesis.cancel();
          done(true);
          return;
        }
        onPlaying?.();
      };
      utter.onend = () => done(true);
      utter.onerror = () => done(false);

      window.speechSynthesis.speak(utter);
      // Bazı iOS/Safari sürümlerinde onstart geç tetiklenebilir; 300ms sonra çalıyor bildir
      setTimeout(() => {
        if (!settled && token === playbackToken && window.speechSynthesis.speaking) {
          onPlaying?.();
        }
      }, 300);
    } catch {
      resolve(false);
    }
  });
}

export function setActiveAudioPlaybackRate(rate: number) {
  const safe = Math.max(0.7, Math.min(1.3, Number(rate) || 1));
  if (activeAudio) {
    try {
      activeAudio.preservesPitch = true;
      (activeAudio as any).webkitPreservesPitch = true;
      (activeAudio as any).mozPreservesPitch = true;
      activeAudio.playbackRate = safe;
    } catch {}
  }
}

async function playUrlSequence(
  urls: string[],
  token: number,
  onPlaying?: () => void,
  mediaTitle?: string,
  playbackRate = 1
): Promise<boolean> {
  const safeRate = Math.max(0.7, Math.min(1.3, Number(playbackRate) || 1));
  const applyRate = (audio: HTMLAudioElement) => {
    if (safeRate === 1) return;
    try {
      audio.preservesPitch = true;
      (audio as any).webkitPreservesPitch = true;
      (audio as any).mozPreservesPitch = true;
      audio.playbackRate = safeRate;
    } catch {}
  };

  for (let i = 0; i < urls.length; i++) {
    if (token !== playbackToken) return true;
    const ok = await new Promise<boolean>((resolve) => {
      const audio = new Audio(urls[i]);
      activeAudio = audio;
      applyRate(audio);
      let started = false;
      audio.onloadedmetadata = () => applyRate(audio);
      audio.onplaying = () => {
        applyRate(audio);
        if (!started) {
          started = true;
          if (i === 0) {
            onPlaying?.();
            if (typeof navigator !== 'undefined' && 'mediaSession' in navigator) {
              navigator.mediaSession.metadata = new MediaMetadata({
                title: mediaTitle || 'Sesli Dua Okuma',
                artist: 'Nur-u Dua & Ezan Vakitleri',
                album: 'Arka Plan Ses Oynatıcı',
              });
              navigator.mediaSession.setActionHandler('pause', () => stopAllAudio());
              navigator.mediaSession.setActionHandler('stop', () => stopAllAudio());
            }
          }
        }
      };
      audio.onended = () => resolve(true);
      audio.onerror = () => resolve(false);
      audio.play().catch(() => resolve(false));
    });
    if (!ok) return false;
  }
  return true;
}

export interface PlayDuaOptions {
  duaId?: string;
  mode: 'ar' | 'tr';
  text: string;
  source?: string;
  /** Kesin Kur'an sure/ayet listesi verildiğinde doğrudan gerçek Hafız/Kâri tilaveti çalar (EveryAyah) */
  quranAyahs?: Array<{ surah: number; ayah: number }>;
  reciter?: ArabicReciterId;
  turkishVoice?: TurkishVoiceId;
  arabicDuaVoice?: ArabicDuaVoiceId;
  cacheable?: boolean;
  /** Özel AI Dua okumaları için ücretli Gemini TTS'i atlar, %100 ücretsiz erkek Edge Neural sesi kullanır */
  freeOnly?: boolean;
  /** Oynatma hızı (ör. 0.90 = %10 daha sakin, ton bozulmadan preservesPitch açık) */
  playbackRate?: number;
  onLoading?: () => void;
  onPlaying?: (engineLabel: string) => void;
  onEnd?: () => void;
}

// KESİNLİKLE ROBOT SESİ YOKTUR:
// 1) Tam ayet Kur'an duaları -> Gerçek Hafız / Kâri Tilaveti (EveryAyah)
// 2) Tüm Türkçe & Arapça dualar -> Gemini 2.5 Flash Doğal İnsan Sesi (/api/tts + Kalıcı Disk/Oturum Önbelleği)
// 3) Çevrimdışı (internetsiz mobil paket) -> Önceden üretilmiş /audio/human/*.m4a, yoksa yerel /audio/*.mp3 yedeği
export async function playDuaAudio(opts: PlayDuaOptions): Promise<void> {
  stopAllAudio();
  const token = ++playbackToken;
  const reciter = opts.reciter || getSavedReciter();
  const trVoice = opts.turkishVoice || getSavedTurkishVoice();
  const arVoice = opts.arabicDuaVoice || getSavedArabicDuaVoice();
  const targetVoiceId = opts.mode === 'ar' ? arVoice : trVoice;
  const voiceLabel =
    opts.mode === 'ar'
      ? ARABIC_DUA_VOICES.find((v) => v.id === arVoice)?.name.replace(/^🎙️\s*/, '') || 'Doğal Arapça Hatip'
      : TURKISH_VOICES.find((v) => v.id === trVoice)?.name.replace(/^🎙️\s*/, '') || 'Doğal Türkçe İnsan Sesi';

  const rate = opts.playbackRate ?? 1;

  opts.onLoading?.();

  // 1. Kesin sure/ayet listesi veya tam ayet Kur'an dualarında -> Gerçek Erkek Hafız / Kâri Tilaveti (EveryAyah.com MP3, %100 Tecvidli & Ücretsiz)
  if (navigator.onLine && opts.mode === 'ar') {
    if (opts.quranAyahs && opts.quranAyahs.length > 0) {
      const urls = opts.quranAyahs.map(
        (ref) => `https://everyayah.com/data/${reciter}/${pad3(ref.surah)}${pad3(ref.ayah)}.mp3`
      );
      const reciterName = ARABIC_RECITERS.find((r) => r.id === reciter)?.shortName || 'Afâsî';
      const ok = await playUrlSequence(urls, token, () => opts.onPlaying?.(`${reciterName} Tilaveti`), undefined, rate);
      if (ok) {
        if (token === playbackToken) opts.onEnd?.();
        return;
      }
    }
    if (supportsExactQuranReciterAudio(opts.duaId, opts.source)) {
      const quranRef = parseQuranReference(opts.source);
      if (quranRef) {
        const urls = buildEveryAyahUrls(quranRef, reciter);
        const reciterName = ARABIC_RECITERS.find((r) => r.id === reciter)?.shortName || 'Afâsî';
        const ok = await playUrlSequence(urls, token, () => opts.onPlaying?.(`${reciterName} Tilaveti`), undefined, rate);
        if (ok) {
          if (token === playbackToken) opts.onEnd?.();
          return;
        }
      }
    }
  }

  // 2. Aynı oturumda daha önce çalınmış Doğal İnsan Sesi varsa 0 ms anında başlat
  const sessionKey = `${targetVoiceId}|${opts.duaId || opts.text.slice(0, 120)}`;
  if (opts.cacheable !== false && sessionHumanBlobCache.has(sessionKey)) {
    const cached = sessionHumanBlobCache.get(sessionKey)!;
    const ok = await playUrlSequence([cached.url], token, () => opts.onPlaying?.(cached.label), undefined, rate);
    if (ok) {
      if (token === playbackToken) opts.onEnd?.();
      return;
    }
  }

  // 3. Birincil Motor: Gemini 2.5 Flash Doğal İnsan Sesi (/api/tts — diske kalıcı önbellekler, 2. çalmada 0 ms!)
  if (token !== playbackToken) return;
  try {
    if(Capacitor.isNativePlatform() || !navigator.onLine) throw new Error('Use bundled audio');
    const controller = new AbortController();
    activeAbort = controller;
    const apiBase = ((import.meta as any)?.env?.VITE_API_BASE_URL || '').replace(/\/+$/, '');
    const res = await fetch(`${apiBase}/api/tts`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      signal: controller.signal,
      body: JSON.stringify({
        text: opts.text,
        lang: opts.mode,
        voiceName: targetVoiceId,
        duaId: opts.duaId,
        cacheable: opts.cacheable !== false,
        freeOnly: Boolean(opts.freeOnly),
      }),
    });

    if (token !== playbackToken) return;

    if (isValidAudioResponse(res)) {
      const blob = await res.blob();
      if (token !== playbackToken) return;
      if (blob.size > 0) {
        const blobUrl = URL.createObjectURL(blob);
        if (opts.cacheable !== false) {
          if (sessionHumanBlobCache.size >= 40) {
            const oldest = sessionHumanBlobCache.keys().next().value;
            if (oldest) {
              const oldEntry = sessionHumanBlobCache.get(oldest);
              if (oldEntry) URL.revokeObjectURL(oldEntry.url);
              sessionHumanBlobCache.delete(oldest);
            }
          }
          sessionHumanBlobCache.set(sessionKey, { url: blobUrl, label: voiceLabel });
        } else {
          activeBlobUrl = blobUrl;
        }
        const ok = await playUrlSequence([blobUrl], token, () => opts.onPlaying?.(voiceLabel), undefined, rate);
        if (ok) {
          if (token === playbackToken) opts.onEnd?.();
          return;
        }
      }
    }
  } catch {
    if (token !== playbackToken) return;
  }

  // 4. Çevrimdışı / Statik Mobil Paket Yedeği: Önce pakette gerçekten bulunan İnsan Sesi (.m4a), yoksa yerel MP3
  if (opts.duaId) {
    const defaultHumanProfile = opts.mode === 'ar' ? 'ar-human-vakur' : 'tr-human-vakur';
    const candidateKeys = [
      `${targetVoiceId}/${opts.duaId}`,
      `${defaultHumanProfile}/${opts.duaId}`,
    ];
    for (const humanKey of candidateKeys) {
      if (BUNDLED_HUMAN_AUDIO_KEYS.has(humanKey)) {
        const bundledHumanUrl = resolvePublicAssetUrl(`audio/human/${humanKey}.m4a`);
        const okHuman = await playUrlSequence([bundledHumanUrl], token, () => opts.onPlaying?.(voiceLabel), undefined, rate);
        if (okHuman) {
          if (token === playbackToken) opts.onEnd?.();
          return;
        }
      }
    }

    const hasLocal =
      (opts.mode === 'ar' && PREGENERATED_AR_IDS.has(opts.duaId)) ||
      (opts.mode === 'tr' && PREGENERATED_TR_IDS.has(opts.duaId));
    if (hasLocal) {
      const okLocal = await playUrlSequence(
        [resolvePublicAssetUrl(`audio/${opts.mode}/${opts.duaId}.mp3`)],
        token,
        () => opts.onPlaying?.(opts.mode === 'ar' ? 'Arapça Çevrimdışı Ses' : 'Türkçe Çevrimdışı Ses'),
        undefined,
        rate
      );
      if (okLocal) {
        if (token === playbackToken) opts.onEnd?.();
        return;
      }
    }
  }

  // 5. Evrensel Yedek (Kıssalar, AI Özel Dualar, Günün Duası vb. için sessiz kalmayı önler)
  if (token === playbackToken && opts.text?.trim()) {
    await speakWithNativeSpeech(opts.text, opts.mode, token, () =>
      opts.onPlaying?.(opts.mode === 'ar' ? 'Arapça Sesli Okuma' : 'Türkçe Sesli Okuma')
    );
  }

  if (token === playbackToken) opts.onEnd?.();
}
