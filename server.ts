import express from 'express';
import http from 'http';
import fs from 'fs';
import os from 'os';
import crypto from 'crypto';
import { execFileSync } from 'child_process';
import { fileURLToPath } from 'url';
import path from 'path';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI } from '@google/genai';
import { MsEdgeTTS, OUTPUT_FORMAT } from 'msedge-tts';
import dotenv from 'dotenv';

dotenv.config();

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const HUMAN_AUDIO_DIR = path.resolve(__dirname, 'public', 'audio', 'human');
const HAS_AFCONVERT = process.platform === 'darwin' && fs.existsSync('/usr/bin/afconvert');

interface HumanVoiceProfile {
  id: string;
  lang: 'tr' | 'ar';
  geminiVoice: string;
  stylePrompt: string;
  fallbackEdgeVoice: string;
  label: string;
}

const HUMAN_VOICE_PROFILES: Record<string, HumanVoiceProfile> = {
  'tr-human-vakur': {
    id: 'tr-human-vakur',
    lang: 'tr',
    geminiVoice: 'Ludo',
    stylePrompt:
      'sakin, ağır tempolu bir belgesel anlatıcısı, doğal ve duru İstanbul Türkçesi, virgülde kısa, noktada uzun durak',
    fallbackEdgeVoice: 'tr-TR-AhmetNeural',
    label: 'Doğal İnsan Sesi — Vakur & Sıcak (Ludo)',
  },
  'tr-human-huzur': {
    id: 'tr-human-huzur',
    lang: 'tr',
    geminiVoice: 'Enceladus',
    stylePrompt:
      'çok huzurlu, yumuşak ve şefkatli bir anlatıcı, doğal İstanbul Türkçesi, virgülde kısa, noktada uzun durak',
    fallbackEdgeVoice: 'tr-TR-AhmetNeural',
    label: 'Doğal İnsan Sesi — Huzurlu & Yumuşak',
  },
  'tr-human-berrak': {
    id: 'tr-human-berrak',
    lang: 'tr',
    geminiVoice: 'Charon',
    stylePrompt:
      'sakin, vakur ve berrak bir belgesel anlatıcısı, doğal İstanbul Türkçesi, virgülde kısa, noktada uzun durak',
    fallbackEdgeVoice: 'tr-TR-AhmetNeural',
    label: 'Doğal İnsan Sesi — Berrak & Akıcı',
  },
  'ar-human-vakur': {
    id: 'ar-human-vakur',
    lang: 'ar',
    geminiVoice: 'Ludo',
    stylePrompt:
      'calm, reverent, slow-paced classical Arabic reciter, warm and dignified voice, natural gentle pauses at punctuation',
    fallbackEdgeVoice: 'ar-SA-HamedNeural',
    label: 'Doğal Arapça Hatip — Huşulu & Vakur (Ludo)',
  },
  'ar-human-huzur': {
    id: 'ar-human-huzur',
    lang: 'ar',
    geminiVoice: 'Enceladus',
    stylePrompt:
      'serene, gentle, slow-paced classical Arabic devotional voice, soft natural pauses',
    fallbackEdgeVoice: 'ar-SA-HamedNeural',
    label: 'Doğal Arapça Hatip — Yumuşak & Huzurlu',
  },
};

const LEGACY_VOICE_ALIAS: Record<string, string> = {
  'tr-ahmet-vakur': 'tr-human-vakur',
  'tr-ahmet-sade': 'tr-human-berrak',
  'ar-hamed-vakur': 'ar-human-vakur',
};

function polishPcmEdges(rawPcm: Buffer, sampleRate = 24000): Buffer {
  const usableLen = rawPcm.length - (rawPcm.length % 2);
  const pcm = Buffer.from(rawPcm.subarray(0, usableLen));
  const totalSamples = pcm.length / 2;
  const fadeInSamples = Math.min(Math.floor(sampleRate * 0.012), Math.floor(totalSamples / 4));
  const fadeOutSamples = Math.min(Math.floor(sampleRate * 0.045), Math.floor(totalSamples / 4));
  for (let i = 0; i < fadeInSamples; i++) {
    const gain = i / fadeInSamples;
    pcm.writeInt16LE(Math.round(pcm.readInt16LE(i * 2) * gain), i * 2);
  }
  for (let i = 0; i < fadeOutSamples; i++) {
    const idx = totalSamples - 1 - i;
    const gain = i / fadeOutSamples;
    pcm.writeInt16LE(Math.round(pcm.readInt16LE(idx * 2) * gain), idx * 2);
  }
  const tailSilence = Buffer.alloc(Math.floor(sampleRate * 0.16) * 2);
  return Buffer.concat([pcm, tailSilence]);
}

function pcmToWavBuffer(rawPcmBuf: Buffer, sampleRate = 24000, channels = 1, bitsPerSample = 16): Buffer {
  const pcmBuf = polishPcmEdges(rawPcmBuf, sampleRate);
  const header = Buffer.alloc(44);
  const byteRate = sampleRate * channels * (bitsPerSample / 8);
  const blockAlign = channels * (bitsPerSample / 8);
  header.write('RIFF', 0);
  header.writeUInt32LE(36 + pcmBuf.length, 4);
  header.write('WAVE', 8);
  header.write('fmt ', 12);
  header.writeUInt32LE(16, 16);
  header.writeUInt16LE(1, 20);
  header.writeUInt16LE(channels, 22);
  header.writeUInt32LE(sampleRate, 24);
  header.writeUInt32LE(byteRate, 28);
  header.writeUInt16LE(blockAlign, 32);
  header.writeUInt16LE(bitsPerSample, 34);
  header.write('data', 36);
  header.writeUInt32LE(pcmBuf.length, 40);
  return Buffer.concat([header, pcmBuf]);
}

function compressWavToM4aIfAvailable(wavBuf: Buffer): { buf: Buffer; mime: string; ext: 'm4a' | 'wav' } {
  if (!HAS_AFCONVERT) {
    return { buf: wavBuf, mime: 'audio/wav', ext: 'wav' };
  }
  const tmpId = `nur_tts_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
  const tmpWav = path.join(os.tmpdir(), `${tmpId}.wav`);
  const tmpM4a = path.join(os.tmpdir(), `${tmpId}.m4a`);
  try {
    fs.writeFileSync(tmpWav, wavBuf);
    execFileSync('/usr/bin/afconvert', ['-f', 'm4af', '-d', 'aac', '-b', '64000', tmpWav, tmpM4a], {
      stdio: 'ignore',
      timeout: 15000,
    });
    const m4aBuf = fs.readFileSync(tmpM4a);
    if (m4aBuf.length > 256) {
      return { buf: m4aBuf, mime: 'audio/mp4', ext: 'm4a' };
    }
  } catch {
    // afconvert hata verirse doğrudan WAV döndür
  } finally {
    try { fs.unlinkSync(tmpWav); } catch {}
    try { fs.unlinkSync(tmpM4a); } catch {}
  }
  return { buf: wavBuf, mime: 'audio/wav', ext: 'wav' };
}

function normalizeTurkishForTts(raw: string): string {
  return raw
    .replace(/[•۝]/g, ', ')
    .replace(/\s*—\s*/g, ', ')
    .replace(/\bHz\.\s*/gi, 'Hazreti ')
    .replace(/\(\s*a\.s\.\s*\)/gi, 'aleyhisselam')
    .replace(/\(\s*s\.a\.v\.?\s*\)/gi, 'sallallahu aleyhi ve sellem')
    .replace(/\(\s*r\.a\.?\s*\)/gi, 'radıyallahu anh')
    .replace(/\(\s*c\.c\.?\s*\)/gi, 'celle celaluhu')
    .replace(/Kur['’´`]?[âa]n/gi, (m) => (m[0] === 'k' ? 'kuran' : 'Kuran'))
    .replace(/Â/g, 'A')
    .replace(/â/g, 'a')
    .replace(/Î/g, 'I')
    .replace(/î/g, 'i')
    .replace(/Û/g, 'U')
    .replace(/û/g, 'u')
    .replace(/\s+/g, ' ')
    .trim();
}

function splitIntoTtsChunks(text: string, minWords = 50, maxWords = 70): string[] {
  const words = text.trim().split(/\s+/).filter(Boolean);
  if (words.length <= maxWords) return [text.trim()];
  const sentences = text.trim().split(/(?<=[.!?;])\s+/).map((s) => s.trim()).filter(Boolean);
  const chunks: string[] = [];
  let cur = '';
  let curW = 0;
  const flush = () => { if (cur.trim()) { chunks.push(cur.trim()); cur = ''; curW = 0; } };
  for (const s of sentences) {
    const sw = s.split(/\s+/).filter(Boolean);
    if (sw.length > maxWords) {
      flush();
      for (let i = 0; i < sw.length; i += 55) chunks.push(sw.slice(i, i + 55).join(' '));
      continue;
    }
    if (curW > 0 && curW + sw.length > maxWords) flush();
    cur = cur ? `${cur} ${s}` : s;
    curW += sw.length;
    if (curW >= minWords) flush();
  }
  flush();
  return chunks;
}

/**
 * Gemini 3.8 Flash TTS tek parça sentezi:
 * KRİTİK: `text` alanına ASLA stil talimatı/prompt eklenmez — yalnızca okunacak saf metin gönderilir!
 * Stil bilgisi yalnızca Google AI Studio'nun kullandığı resmi v1beta/interactions `speech_metadata.style` alanında taşınır.
 */
async function synthesizeChunkGemini38(
  ai: GoogleGenAI,
  apiKey: string,
  verbatimText: string,
  profile: HumanVoiceProfile
): Promise<{ pcm: Buffer; sampleRate: number } | null> {
  // 1) Resmi Interactions API (speech_metadata.style — stil asla sesli okunmaz)
  try {
    const resp = await fetch('https://generativelanguage.googleapis.com/v1beta/interactions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-goog-api-key': apiKey,
      },
      body: JSON.stringify({
        model: 'gemini-3.8-flash-tts',
        input: [
          {
            type: 'user_input',
            content: [
              {
                type: 'text',
                text: verbatimText,
                annotations: [{ type: 'speech_metadata', style: profile.stylePrompt }],
              },
            ],
          },
        ],
        response_format: { type: 'audio' },
        generation_config: {
          speech_config: [{ voice: profile.geminiVoice }],
        },
      }),
    });
    if (resp.ok) {
      const data: any = await resp.json();
      const b64: string | undefined =
        data?.output_audio?.data ||
        data?.outputs?.find((o: any) => o?.type === 'audio' && o?.data)?.data ||
        data?.outputs?.flatMap((o: any) => o?.content || [])?.find((c: any) => c?.data)?.data;
      if (b64) {
        const rawBuf = Buffer.from(b64, 'base64');
        if (rawBuf.length > 256) {
          const isWav = rawBuf.length > 44 && rawBuf.subarray(0, 4).toString('ascii') === 'RIFF';
          const sampleRate = isWav ? rawBuf.readUInt32LE(24) || 24000 : 24000;
          const pcm = isWav ? rawBuf.subarray(44) : rawBuf;
          return { pcm, sampleRate };
        }
      }
    } else if (resp.status === 429) {
      throw new Error(`429 quota exceeded on interactions`);
    }
  } catch (err: any) {
    if (String(err?.message || '').includes('429')) throw err;
  }

  // 2) Güvenli yedek: generateContent — YİNE YALNIZCA SAF METİN (0 prompt kelimesi!)
  const res = await ai.models.generateContent({
    model: 'gemini-3.8-flash-tts',
    contents: [
      {
        parts: [{ text: verbatimText }],
      },
    ],
    config: {
      responseModalities: ['AUDIO'],
      speechConfig: {
        voiceConfig: {
          prebuiltVoiceConfig: { voiceName: profile.geminiVoice },
        },
      },
    },
  });

  const part: any = res.candidates?.[0]?.content?.parts?.find((p: any) => p?.inlineData?.data);
  const b64: string | undefined = part?.inlineData?.data;
  if (!b64) return null;

  const mimeIn = String(part?.inlineData?.mimeType || 'audio/L16;codec=pcm;rate=24000');
  const rawBuf = Buffer.from(b64, 'base64');
  if (rawBuf.length < 256) return null;

  const rateMatch = mimeIn.match(/rate=(\d+)/i);
  const isWav = rawBuf.length > 44 && rawBuf.subarray(0, 4).toString('ascii') === 'RIFF';
  const sampleRate = rateMatch ? Number(rateMatch[1]) : isWav ? rawBuf.readUInt32LE(24) || 24000 : 24000;
  const pcm = isWav ? rawBuf.subarray(44) : rawBuf;
  return { pcm, sampleRate };
}

/**
 * Gemini 3.8 Flash TTS parça sonundaki dijital cızırtı darbesini (rail-to-rail burst)
 * milisaniye hassasiyetinde algılayıp temizler + DC-offset / yumuşak fade uygular.
 */
function polishAndStripBuzzPcm(rawPcm: Buffer, sampleRate = 24000): Buffer {
  const usableLen = rawPcm.length - (rawPcm.length % 2);
  if (usableLen <= 0) return Buffer.alloc(0);
  const totalSamples = usableLen / 2;
  const samples = new Int16Array(totalSamples);
  for (let i = 0; i < totalSamples; i++) {
    samples[i] = rawPcm.readInt16LE(i * 2);
  }

  // 1) 5ms pencerelerde dijital cızırtı (peak > 0.55 & sample-to-sample jump > 0.60) tara
  const win = Math.max(16, Math.floor(sampleRate * 0.005));
  const nFrames = Math.floor(totalSamples / win);
  const frameRms = new Float32Array(nFrames);
  const framePeak = new Float32Array(nFrames);
  const frameDiff = new Float32Array(nFrames);
  const frameBuzz = new Uint8Array(nFrames);

  for (let fi = 0; fi < nFrames; fi++) {
    const base = fi * win;
    let sumSq = 0;
    let pk = 0;
    let maxD = 0;
    let prev = samples[base];
    for (let k = 0; k < win; k++) {
      const s = samples[base + k];
      sumSq += s * s;
      const a = Math.abs(s);
      if (a > pk) pk = a;
      if (k > 0) {
        const d = Math.abs(s - prev);
        if (d > maxD) maxD = d;
      }
      prev = s;
    }
    const rms = Math.sqrt(sumSq / win) / 32768;
    const peak = pk / 32768;
    const diff = maxD / 32768;
    frameRms[fi] = rms;
    framePeak[fi] = peak;
    frameDiff[fi] = diff;
    if ((peak > 0.55 && diff > 0.6 && rms > 0.08) || (peak > 0.72 && diff > 0.65)) {
      frameBuzz[fi] = 1;
    }
  }

  // 120ms (24 pencere) içindeki bitişik darbe parçalarını birleştir
  const regions: Array<[number, number]> = [];
  for (let fi = 0; fi < nFrames; fi++) {
    if (!frameBuzz[fi]) continue;
    if (regions.length > 0 && fi - regions[regions.length - 1][1] <= 24) {
      regions[regions.length - 1][1] = fi + 1;
    } else {
      regions.push([fi, fi + 1]);
    }
  }

  let effectiveLen = totalSamples;
  for (const [fStart, fEnd] of regions) {
    let cs = fStart;
    while (cs > Math.max(0, fStart - 8) && (frameDiff[cs - 1] > 0.25 || framePeak[cs - 1] > 0.35)) {
      cs--;
    }
    cs = Math.max(0, cs - 2);
    let ce = fEnd;
    while (ce < Math.min(nFrames, fEnd + 35)) {
      if (framePeak[ce] < 0.008 && frameRms[ce] < 0.003) break;
      ce++;
    }
    ce = Math.min(nFrames, ce + 3);
    const sStart = cs * win;
    const sEnd = Math.min(totalSamples, ce * win);
    if (totalSamples - sEnd < Math.floor(sampleRate * 0.45)) {
      effectiveLen = Math.min(effectiveLen, sStart);
    } else {
      const fadeOut = Math.min(Math.floor(sampleRate * 0.03), sStart);
      for (let k = 0; k < fadeOut; k++) {
        const idx = sStart - fadeOut + k;
        samples[idx] = Math.round(samples[idx] * 0.5 * (1 + Math.cos((Math.PI * k) / fadeOut)));
      }
      for (let idx = sStart; idx < sEnd; idx++) samples[idx] = 0;
      const fadeIn = Math.min(Math.floor(sampleRate * 0.02), totalSamples - sEnd);
      for (let k = 0; k < fadeIn; k++) {
        const idx = sEnd + k;
        samples[idx] = Math.round(samples[idx] * 0.5 * (1 - Math.cos((Math.PI * k) / fadeIn)));
      }
    }
  }

  if (effectiveLen <= 0) return Buffer.alloc(0);

  // 2) DC offset + yumuşak tepe sınırlama + kosinüs fade-in/out
  let sum = 0;
  let maxAbs = 0;
  for (let i = 0; i < effectiveLen; i++) {
    const v = samples[i];
    sum += v;
    const av = Math.abs(v);
    if (av > maxAbs) maxAbs = av;
  }
  const dcOffset = sum / effectiveLen;
  const maxAllowed = 30500;
  const scale = maxAbs > maxAllowed ? maxAllowed / maxAbs : 1.0;

  const out = Buffer.allocUnsafe(effectiveLen * 2);
  const fadeInSamples = Math.min(Math.floor(sampleRate * 0.015), Math.floor(effectiveLen / 4));
  const fadeOutSamples = Math.min(Math.floor(sampleRate * 0.035), Math.floor(effectiveLen / 4));
  for (let i = 0; i < effectiveLen; i++) {
    let val = (samples[i] - dcOffset) * scale;
    if (i < fadeInSamples) {
      val *= 0.5 * (1 - Math.cos((Math.PI * i) / fadeInSamples));
    } else if (i >= effectiveLen - fadeOutSamples) {
      const dist = effectiveLen - 1 - i;
      val *= 0.5 * (1 - Math.cos((Math.PI * dist) / fadeOutSamples));
    }
    out.writeInt16LE(Math.max(-32767, Math.min(32767, Math.round(val))), i * 2);
  }
  return out;
}

async function synthesizeWithGeminiHumanTTS(
  ai: GoogleGenAI,
  text: string,
  profile: HumanVoiceProfile
): Promise<{ buf: Buffer; mime: string; ext: 'm4a' | 'wav' } | null> {
  const apiKey = process.env.GEMINI_API_KEY?.trim() || '';
  const cleaned = profile.lang === 'tr' ? normalizeTurkishForTts(text) : text.replace(/[•۝]/g, ', ').trim();
  const chunks = splitIntoTtsChunks(cleaned, 50, 70);
  const pcmParts: Buffer[] = [];
  let sampleRate = 24000;

  for (let i = 0; i < chunks.length; i++) {
    const out = await synthesizeChunkGemini38(ai, apiKey, chunks[i], profile);
    if (!out) return null;
    sampleRate = out.sampleRate;
    pcmParts.push(polishAndStripBuzzPcm(out.pcm, sampleRate));
    if (i < chunks.length - 1) {
      pcmParts.push(Buffer.alloc(Math.floor(sampleRate * 0.35) * 2));
    }
  }

  const wavBuf = pcmToWavBuffer(Buffer.concat(pcmParts), sampleRate);
  return compressWavToM4aIfAvailable(wavBuf);
}

// Yalnızca çevrimdışı / kota aşımı yedeği: perde bozması (+0Hz) olmadan temiz doğal okuma
async function synthesizeWithEdgeFallback(text: string, edgeVoice: string): Promise<Buffer> {
  const tts = new MsEdgeTTS();
  try {
    await tts.setMetadata(edgeVoice, OUTPUT_FORMAT.AUDIO_24KHZ_48KBITRATE_MONO_MP3);
    const { audioStream } = tts.toStream(text, {
      rate: '-2%',
      pitch: '+0Hz',
    });
    const chunks: Buffer[] = [];
    for await (const chunk of audioStream) {
      chunks.push(Buffer.from(chunk));
    }
    return Buffer.concat(chunks);
  } finally {
    try {
      tts.close();
    } catch {
      // ignore close errors
    }
  }
}

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '1mb' }));

  const httpServer = http.createServer(app);

  // Gemini AI Client setup
  const apiKey = process.env.GEMINI_API_KEY;
  const ai = apiKey ? new GoogleGenAI({ apiKey }) : null;

  // Bellek içi TTS önbelleği (disk önbelleği ile birlikte çalışır)
  const ttsCache = new Map<string, { buf: Buffer; mime: string; engine: string }>();
  const MAX_TTS_CACHE = 120;

  // API kota koruması için IP bazlı hafif hız sınırlayıcı (sliding window)
  const createRateLimiter = (maxRequests: number, windowMs: number) => {
    const hits = new Map<string, number[]>();
    return (req: express.Request, res: express.Response, next: express.NextFunction) => {
      const ip = String(req.ip || req.socket.remoteAddress || 'unknown');
      const now = Date.now();
      const recent = (hits.get(ip) || []).filter((ts) => now - ts < windowMs);
      if (recent.length >= maxRequests) {
        res.setHeader('Retry-After', String(Math.ceil(windowMs / 1000)));
        return res.status(429).json({ error: 'Çok fazla istek gönderildi. Lütfen kısa bir süre sonra tekrar deneyin.' });
      }
      recent.push(now);
      hits.set(ip, recent);
      if (hits.size > 500) {
        const firstKey = hits.keys().next().value;
        if (firstKey) hits.delete(firstKey);
      }
      return next();
    };
  };

  const duaRateLimit = createRateLimiter(20, 10 * 60 * 1000);
  const ttsRateLimit = createRateLimiter(60, 10 * 60 * 1000);

  // API Routes — AI Dua Asistanı (Sıfır Maliyet Öncelikli + Günlük Bütçe Korumalı)
  const MAX_DAILY_GLOBAL = Number(process.env.AI_DUA_MAX_DAILY_GLOBAL || 250);
  const MAX_DAILY_PER_IP = Number(process.env.AI_DUA_MAX_DAILY_PER_IP || 10);
  let dailyBucketDate = new Date().toISOString().slice(0, 10);
  let dailyGlobalCount = 0;
  const dailyIpCounts = new Map<string, number>();

  const geminiFreeKey = process.env.GEMINI_FREE_API_KEY?.trim();
  const aiFree = geminiFreeKey ? new GoogleGenAI({ apiKey: geminiFreeKey }) : ai;

  app.post('/api/generate-dua', duaRateLimit, async (req, res) => {
    try {
      const { topic, language, mood, targetPerson, variationSeed, previousTitle } = req.body || {};

      // Günlük bütçe kilidi (asla sürpriz fatura oluşmaz)
      const today = new Date().toISOString().slice(0, 10);
      if (today !== dailyBucketDate) {
        dailyBucketDate = today;
        dailyGlobalCount = 0;
        dailyIpCounts.clear();
      }
      const ip = String(req.ip || req.socket.remoteAddress || 'unknown');
      const ipUsed = dailyIpCounts.get(ip) || 0;
      if (dailyGlobalCount >= MAX_DAILY_GLOBAL || ipUsed >= MAX_DAILY_PER_IP) {
        return res.status(429).json({
          error: 'Günlük ücretsiz canlı AI dua kotası doldu; çevrimdışı dinamik dua motoruna geçiliyor.',
          quotaExceeded: true,
        });
      }

      const targetLang = language || 'Turkish';
      const salt = variationSeed || `${Date.now()}-${Math.floor(Math.random() * 10000)}`;
      const prompt = `Sen Ehl-i Sünnet edebiyle konuşan, şefkatli, edebi dili çok güçlü, kalbe dokunan bir İslami dua rehberisin.

GÖREVİN:
Kullanıcı kendi günlük cümleleriyle derdini, hastalığını, şükür hâlini veya isteğini yazıyor (örneğin "migrenim var, başım çok ağrıyor", "bana bir gece duası yaz", "yarın ameliyatım var", "borçlarım yüzünden uyuyamıyorum"). Birçok insan o an kelimeleri toparlayamadığı için sen onun yerine Rabbine arz edebileceği çok samimi, akıcı, derin ve gönülden bir dua yazıyorsun.

ÜSLUP ÖRNEĞİ (bu sıcaklıkta, sadelikte ve ruhta yaz — ama her seferinde ÖZGÜN cümleler kur):
"Allah’ım, ey bütün şifaların sahibi olan Şâfî,

Şu an başımda hissettiğim bu ağrıyı, zonklamayı ve ağırlığı sana arz ediyorum. Senin şifan olmadan hiçbir dert dinmez, senin rahmetinle her acı hafifler.

Ey insanların Rabbi, bu rahatsızlığı benden gider ve bana şifa ver. Şifa veren ancak sensin; senin vereceğin şifadan başka şifa yoktur. Bana hiçbir hastalık ve ağrı izi bırakmayacak şekilde tam bir şifa ihsan eyle.

Zihnimi dinginleştir, bedenime rahatlık, gözlerime huzurlu bir uyku ver. Sabaha dinç, ferahlamış ve sağlıkla uyanmayı nasip et.

Amin."

KESİN KURALLAR:
1. ASLA soğuk, ders verir gibi veya robotik yazma. Doğrudan kullanıcının ağzından Allah’a yönelen ("Allah’ım...", "Rabbim...") samimi bir dua yaz.
2. Kullanıcının yazdığı ÖZEL DETAYI (ör. migren, baş ağrısı, gece yorgunluğu, sınav heyecanı, anne-baba, borç, ameliyat, evlat vb.) duanın kalbine doğal biçimde işle; genel geçer kalıp cümlelerle geçiştirme.
3. Duaya niyete en uygun güzel bir Esmâü’l-Hüsnâ ile başla (ör. eş-Şâfî, er-Rezzâk, el-Fettâh, es-Selâm, el-Hafîz, er-Rahîm, el-Kerîm).
4. Duayı 3–4 nefes alan, akıcı paragraf halinde yaz (paragraflar arasında mutlaka boş satır "\\n\\n" bırak) ve sonunu "Amin." ile bitir.
5. Her çağrıda farklı ve özgün bir ifade kur (çeşitlilik anahtarı: ${salt}${previousTitle ? `, önceki başlığı tekrarlama: ${previousTitle}` : ''}).
6. ASLA ayet veya hadis uydurma! Yalnızca %100 kesin bildiğin sahih bir Kur'an ayeti veya sahih hadis duasını ayrı "verifiedSource / arabicText / translation" alanına koy.
7. Asla kesin kabul/şifa garantisi verme, fetva verme, "yarat/yaratmak" fiilini insan için kullanma.
8. Yanıtın TAMAMINI kullanıcının seçtiği dilde (${targetLang}) — ya da kullanıcı farklı bir dilde yazdıysa o dilde — kusursuz ve akıcı yaz.

Kullanıcı İsteği:
- Kullanıcının yazdığı hâl / niyet: ${topic || 'Huzur, sağlık ve hayırlı bir gece'}
- Ruh hâli / ton: ${mood || 'Samimi, huzurlu ve kalpten'}
- Kimin için: ${targetPerson || 'Kendim ve sevdiklerim için'}

Yanıtı YALNIZCA aşağıdaki alanlara sahip geçerli bir JSON nesnesi olarak döndür:
- title: Dua için sade, sıcak bir başlık (${targetLang})
- originalTurkishPrayer: Kullanıcının doğrudan okuyabileceği, paragraflara ayrılmış (\\n\\n), "Amin." ile biten kalpten kişisel dua metni (${targetLang})
- warmClosing: Duanın altında gösterilecek tek cümlelik şefkatli bir temenni (ör. "Hayırlı ve huzurlu geceler dilerim." veya "Rabbim acil şifalar ve gönül ferahlığı versin.") (${targetLang})
- sourceType: Eşlikçi doğrulanmış kaynağın türü ("Kur'an-ı Kerim" veya "Sahih Hadis")
- verifiedSource: Kesin kaynak adı (Örn: "Bakara Suresi, 201" veya "Buhârî, Merda, 20")
- arabicText: Yalnızca o doğrulanmış ayet veya sahih hadisin doğru Arapça metni
- transliteration: O Arapça metnin Latin harfli okunuşu
- translation: O ayet veya hadisin ${targetLang} dilindeki doğru anlamı
- reflection: 1–2 cümlelik kısa manevi teselli notu (${targetLang})`;

      let text = '';
      let usedEngine = '';
      let lastErr: any = null;

      // KATMAN 1: Groq %100 Ücretsiz Katman (kredi kartı gerektirmez — GROQ_API_KEY tanımlıysa ilk bunu kullanır)
      const groqKey = process.env.GROQ_API_KEY?.trim();
      if (!text && groqKey) {
        for (const groqModel of ['llama-3.3-70b-versatile', 'llama-3.1-8b-instant']) {
          try {
            const gResp = await fetch('https://api.groq.com/openai/v1/chat/completions', {
              method: 'POST',
              headers: {
                Authorization: `Bearer ${groqKey}`,
                'Content-Type': 'application/json',
              },
              body: JSON.stringify({
                model: groqModel,
                temperature: 0.9,
                response_format: { type: 'json_object' },
                messages: [
                  { role: 'system', content: 'Sadece istenen JSON şemasında geçerli JSON nesnesi döndür.' },
                  { role: 'user', content: prompt },
                ],
              }),
              signal: AbortSignal.timeout(18000),
            });
            if (gResp.ok) {
              const gJson: any = await gResp.json();
              const content = gJson?.choices?.[0]?.message?.content;
              if (content) {
                text = String(content);
                usedEngine = `groq-free:${groqModel}`;
                break;
              }
            }
          } catch (err: any) {
            lastErr = err;
          }
        }
      }

      // KATMAN 2: OpenRouter :free Modelleri (%100 ücretsiz — OPENROUTER_API_KEY tanımlıysa)
      const openRouterKey = process.env.OPENROUTER_API_KEY?.trim();
      if (!text && openRouterKey) {
        for (const orModel of ['meta-llama/llama-3.3-70b-instruct:free', 'google/gemma-3-27b-it:free']) {
          try {
            const orResp = await fetch('https://openrouter.ai/api/v1/chat/completions', {
              method: 'POST',
              headers: {
                Authorization: `Bearer ${openRouterKey}`,
                'Content-Type': 'application/json',
                'HTTP-Referer': 'https://nurudua.app',
                'X-Title': 'Nur-u Dua AI Dua Asistani',
              },
              body: JSON.stringify({
                model: orModel,
                temperature: 0.9,
                messages: [
                  { role: 'system', content: 'Sadece istenen JSON şemasında geçerli JSON nesnesi döndür.' },
                  { role: 'user', content: prompt },
                ],
              }),
              signal: AbortSignal.timeout(20000),
            });
            if (orResp.ok) {
              const orJson: any = await orResp.json();
              const content = orJson?.choices?.[0]?.message?.content;
              if (content) {
                text = String(content);
                usedEngine = `openrouter-free:${orModel}`;
                break;
              }
            }
          } catch (err: any) {
            lastErr = err;
          }
        }
      }

      // KATMAN 3: Google Gemini (en ekonomik/ücretsiz model olan gemini-2.5-flash-lite İLK SIRADA!)
      if (!text && aiFree) {
        const candidateModels = [
          'gemini-2.5-flash-lite',
          'gemini-2.5-flash',
          'gemini-flash-latest',
        ];
        for (const modelName of candidateModels) {
          try {
            const response = await aiFree.models.generateContent({
              model: modelName,
              contents: prompt,
              config: {
                responseMimeType: 'application/json',
                temperature: 0.92,
              },
            });
            if (response.text) {
              text = response.text;
              usedEngine = `gemini:${modelName}`;
              break;
            }
          } catch (err: any) {
            lastErr = err;
          }
        }
      }

      if (!text) {
        throw lastErr || new Error('Yapay zekâdan yanıt alınamadı.');
      }

      const cleanedJson = text.replace(/^```json\s*/i, '').replace(/```\s*$/i, '').trim();
      const parsedData = JSON.parse(cleanedJson);
      dailyGlobalCount += 1;
      dailyIpCounts.set(ip, ipUsed + 1);
      res.setHeader('X-AI-Dua-Engine', usedEngine || 'unknown');
      res.json(parsedData);
    } catch (error: any) {
      console.error('Error generating dua:', error?.message || 'Unknown error');
      res.status(503).json({ error: error?.message || 'Dua hazırlanırken bir hata oluştu.' });
    }
  });

  // Ultra-Doğal İnsan Sesi API'si (Birincil: Disk Önbelleği / Ludo; freeOnly=true ise %100 Ücretsiz Erkek Edge Neural)
  app.post('/api/tts', ttsRateLimit, async (req, res) => {
    try {
      const { text, lang = 'tr', voiceName = 'tr-human-vakur', duaId, cacheable = true, freeOnly = false } = req.body || {};
      if (!text || typeof text !== 'string' || !text.trim()) {
        return res.status(400).json({ error: 'Okunacak metin boş.' });
      }

      const mappedVoice = LEGACY_VOICE_ALIAS[voiceName] || voiceName;
      const defaultProfileKey = lang === 'ar' ? 'ar-human-vakur' : 'tr-human-vakur';
      const profileKey = HUMAN_VOICE_PROFILES[mappedVoice] ? mappedVoice : defaultProfileKey;
      const profile = HUMAN_VOICE_PROFILES[profileKey];

      // Metni temizle (gereksiz semboller doğal nefesi bozmasın)
      const cleaned = text
        .replace(/[•۝]/g, ', ')
        .replace(/\s+/g, ' ')
        .trim()
        .slice(0, 1500);

      const safeDuaId =
        typeof duaId === 'string' && /^[a-zA-Z0-9_-]{2,80}$/.test(duaId) ? duaId : null;
      const textHash = crypto
        .createHash('sha256')
        .update(`${profileKey}|${cleaned}`)
        .digest('hex')
        .slice(0, 16);
      const diskBaseName = safeDuaId || `h_${textHash}`;
      const diskDir = path.join(HUMAN_AUDIO_DIR, profileKey);
      const cacheKey = `${profileKey}|${diskBaseName}|${textHash}`;

      // 1) Bellek önbelleği (0 ms)
      if (cacheable && ttsCache.has(cacheKey)) {
        const cached = ttsCache.get(cacheKey)!;
        res.setHeader('Content-Type', cached.mime);
        res.setHeader('X-Voice-Engine', cached.engine);
        return res.send(cached.buf);
      }

      // 2) Kalıcı disk önbelleği (önceden veya daha önce üretilmiş gerçek insan sesi — 0 ms)
      if (cacheable) {
        const m4aPath = path.join(diskDir, `${diskBaseName}.m4a`);
        const wavPath = path.join(diskDir, `${diskBaseName}.wav`);
        if (fs.existsSync(m4aPath)) {
          const buf = fs.readFileSync(m4aPath);
          ttsCache.set(cacheKey, { buf, mime: 'audio/mp4', engine: 'gemini-human-cached' });
          res.setHeader('Content-Type', 'audio/mp4');
          res.setHeader('X-Voice-Engine', 'gemini-human-cached');
          return res.send(buf);
        }
        if (fs.existsSync(wavPath)) {
          const buf = fs.readFileSync(wavPath);
          ttsCache.set(cacheKey, { buf, mime: 'audio/wav', engine: 'gemini-human-cached' });
          res.setHeader('Content-Type', 'audio/wav');
          res.setHeader('X-Voice-Engine', 'gemini-human-cached');
          return res.send(buf);
        }
      }

      // 3) Birincil Motor: Gemini Doğal İnsan Sesi (yalnızca freeOnly=false ise; AI Dua okumalarında ücretli TTS atlanır!)
      if (ai && !freeOnly) {
        try {
          const humanAudio = await synthesizeWithGeminiHumanTTS(ai, cleaned, profile);
          if (humanAudio && humanAudio.buf.length > 256) {
            if (cacheable) {
              try {
                fs.mkdirSync(diskDir, { recursive: true });
                fs.writeFileSync(path.join(diskDir, `${diskBaseName}.${humanAudio.ext}`), humanAudio.buf);
              } catch (diskErr: any) {
                console.warn('Human audio disk cache warning:', diskErr?.message || diskErr);
              }
              if (ttsCache.size >= MAX_TTS_CACHE) {
                const firstKey = ttsCache.keys().next().value;
                if (firstKey) ttsCache.delete(firstKey);
              }
              ttsCache.set(cacheKey, { buf: humanAudio.buf, mime: humanAudio.mime, engine: 'gemini-human-live' });
            }
            res.setHeader('Content-Type', humanAudio.mime);
            res.setHeader('X-Voice-Engine', 'gemini-human-live');
            return res.send(humanAudio.buf);
          }
        } catch (geminiErr: any) {
          console.warn('Gemini Human TTS fallback triggered:', geminiErr?.message || geminiErr);
        }
      }

      // 4) Acil Yedek (çevrimdışı / kota aşımı): Perde bozması olmadan temiz doğal Neural ses
      const mp3Buf = await synthesizeWithEdgeFallback(cleaned, profile.fallbackEdgeVoice);
      if (!mp3Buf || mp3Buf.length < 100) {
        return res.status(502).json({ error: 'Ses dosyası oluşturulamadı.' });
      }
      res.setHeader('Content-Type', 'audio/mpeg');
      res.setHeader('X-Voice-Engine', 'neural-fallback');
      return res.send(mp3Buf);
    } catch (error: any) {
      console.error('TTS error:', error?.message || 'Unknown error');
      res.status(500).json({ error: 'Seslendirme sırasında hata oluştu.' });
    }
  });

  // 114 Sure Kur'an-ı Kerim API Önbellekli Proxy (11 Dilde Meal Desteği)
  const QURAN_MEAL_BY_LANG: Record<string, string> = {
    tr: 'tr.diyanet',
    en: 'en.sahih',
    ar: 'ar.muyassar',
    ku: 'ku.asan',
    de: 'de.bubenheim',
    fr: 'fr.hamidullah',
    es: 'es.cortes',
    id: 'id.indonesian',
    ru: 'ru.kuliev',
    ur: 'ur.jalandhry',
    ms: 'ms.basmeih',
  };

  const quranSurahCache = new Map<string, any>();
  app.get('/api/quran/:surah', async (req, res) => {
    try {
      const surahNum = parseInt(req.params.surah, 10);
      if (!Number.isFinite(surahNum) || surahNum < 1 || surahNum > 114) {
        return res.status(400).json({ error: 'Geçersiz sure numarası (1-114).' });
      }
      const langParam = String(req.query.lang || 'tr').toLowerCase();
      const mealEdition = QURAN_MEAL_BY_LANG[langParam] || 'tr.diyanet';
      const cacheKey = `${langParam}:${surahNum}`;
      if (quranSurahCache.has(cacheKey)) {
        return res.json(quranSurahCache.get(cacheKey));
      }

      const upstream = await fetch(
        `https://api.alquran.cloud/v1/surah/${surahNum}/editions/quran-uthmani,${mealEdition},tr.transliteration`
      );
      if (!upstream.ok) {
        return res.status(502).json({ error: 'Kur’an verisi alınamadı.' });
      }
      const json: any = await upstream.json();
      const editions = json?.data;
      if (!Array.isArray(editions) || editions.length < 3) {
        return res.status(502).json({ error: 'Eksik sure verisi.' });
      }

      const arAyahs = editions[0]?.ayahs || [];
      const trAyahs = editions[1]?.ayahs || [];
      const transAyahs = editions[2]?.ayahs || [];

      const BASMALA_PREFIX = 'بِسْمِ ٱللَّهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ';
      const ayahs = arAyahs.map((a: any, i: number) => {
        let arabic = String(a.text || '').replace(/^\uFEFF/, '').trim();
        if (surahNum !== 1 && surahNum !== 9 && a.numberInSurah === 1 && arabic.startsWith(BASMALA_PREFIX)) {
          arabic = arabic.slice(BASMALA_PREFIX.length).trim();
        }
        return {
          numberInSurah: a.numberInSurah,
          arabic,
          translationTr: String(trAyahs[i]?.text || '').trim(),
          transliteration: String(transAyahs[i]?.text || '').trim(),
          juz: a.juz,
          page: a.page,
        };
      });

      const payload = { surah: surahNum, lang: langParam, edition: mealEdition, ayahs };
      quranSurahCache.set(cacheKey, payload);
      return res.json(payload);
    } catch (err: any) {
      console.error('Quran API error:', err?.message || err);
      return res.status(500).json({ error: 'Sure yüklenirken sunucu hatası oluştu.' });
    }
  });

  // 604 Sayfa Kur'an-ı Kerim Mushaf Sayfa Proxy (11 Dilde Meal Desteği + Arapça/Okunuş Ortak Önbellek)
  const quranPageCache = new Map<string, any>();
  const quranPageArabicCache = new Map<number, any[]>();
  const quranPageTranslitCache = new Map<number, any[]>();
  app.get('/api/quran/page/:page', async (req, res) => {
    try {
      const pageNum = parseInt(req.params.page, 10);
      if (!Number.isFinite(pageNum) || pageNum < 1 || pageNum > 604) {
        return res.status(400).json({ error: 'Geçersiz Mushaf sayfa numarası (1-604).' });
      }
      const langParam = String(req.query.lang || 'tr').toLowerCase();
      const mealEdition = QURAN_MEAL_BY_LANG[langParam] || 'tr.diyanet';
      const cacheKey = `${langParam}:${pageNum}`;
      if (quranPageCache.has(cacheKey)) {
        return res.json(quranPageCache.get(cacheKey));
      }

      const [arAyahs, trJson, transAyahs] = await Promise.all([
        quranPageArabicCache.has(pageNum)
          ? Promise.resolve(quranPageArabicCache.get(pageNum)!)
          : fetch(`https://api.alquran.cloud/v1/page/${pageNum}/quran-uthmani`)
              .then((r) => (r.ok ? r.json() : null))
              .then((j: any) => {
                const list = j?.data?.ayahs || [];
                if (list.length > 0) quranPageArabicCache.set(pageNum, list);
                return list;
              }),
        fetch(`https://api.alquran.cloud/v1/page/${pageNum}/${mealEdition}`).then((r) =>
          r.ok ? r.json() : null
        ),
        quranPageTranslitCache.has(pageNum)
          ? Promise.resolve(quranPageTranslitCache.get(pageNum)!)
          : fetch(`https://api.alquran.cloud/v1/page/${pageNum}/tr.transliteration`)
              .then((r) => (r.ok ? r.json() : null))
              .then((j: any) => {
                const list = j?.data?.ayahs || [];
                if (list.length > 0) quranPageTranslitCache.set(pageNum, list);
                return list;
              }),
      ]);
      if (!arAyahs || arAyahs.length === 0) {
        return res.status(502).json({ error: 'Mushaf sayfası alınamadı.' });
      }
      const trAyahs = (trJson as any)?.data?.ayahs || [];

      const BASMALA_PREFIX = 'بِسْمِ ٱللَّهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ';
      const ayahs = arAyahs.map((a: any, i: number) => {
        const sNum = Number(a?.surah?.number || 1);
        let arabic = String(a.text || '').replace(/^\uFEFF/, '').trim();
        if (sNum !== 1 && sNum !== 9 && a.numberInSurah === 1 && arabic.startsWith(BASMALA_PREFIX)) {
          arabic = arabic.slice(BASMALA_PREFIX.length).trim();
        }
        return {
          surahNumber: sNum,
          surahNameAr: String(a?.surah?.name || '').trim(),
          numberInSurah: a.numberInSurah,
          arabic,
          translationTr: String(trAyahs[i]?.text || '').trim(),
          transliteration: String(transAyahs[i]?.text || '').trim(),
          juz: Number(a.juz || 1),
          page: pageNum,
        };
      });

      const payload = {
        page: pageNum,
        lang: langParam,
        edition: mealEdition,
        juz: ayahs[0]?.juz || 1,
        ayahs,
      };
      quranPageCache.set(cacheKey, payload);
      return res.json(payload);
    } catch (err: any) {
      console.error('Quran Page API error:', err?.message || err);
      return res.status(500).json({ error: 'Mushaf sayfası yüklenirken sunucu hatası oluştu.' });
    }
  });

  // Yakındaki Camiler Çoklu Kaynaklı Arama API'si (Nominatim + Photon + Akıllı Önbellek)
  const mosqueCache = new Map<string, { ts: number; data: any }>();
  const haversineKmServer = (lat1: number, lon1: number, lat2: number, lon2: number): number => {
    const toRad = (d: number) => (d * Math.PI) / 180;
    const dLat = toRad(lat2 - lat1);
    const dLon = toRad(lon2 - lon1);
    const a =
      Math.sin(dLat / 2) ** 2 +
      Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLon / 2) ** 2;
    return 6371 * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  };
  const NON_MUSLIM_RE =
    /\b(church|cathedral|chapel|parish|baptist|catholic|orthodox|synagogue|temple|gurdwara|sikh|hindu|buddhist|kilise|havra|sinagog|kirche|église|iglesia)\b/i;
  const MOSQUE_NAME_RE =
    /\b(mosque|masjid|mesjid|cami|camii|camisi|mescid|mescidi|moschee|mosquée|mezquita|islamic center|islamic centre|islamic society|islamic cultural|diyanet|muslim association|muslim society|musalla|musallah|jamia|jami|icna|isna|fatih|süleymaniye|ayasofya|sultanahmet)\b/i;

  const queryNearbyMosquesMultiSource = async (lat: number, lng: number, radiusKm: number, cityHint: string) => {
    const latDeg = radiusKm / 111;
    const lngDeg = radiusKm / Math.max(20, 111 * Math.cos((lat * Math.PI) / 180));
    const minLon = lng - lngDeg;
    const maxLon = lng + lngDeg;
    const minLat = lat - latDeg;
    const maxLat = lat + latDeg;
    const ua = 'NuruDuaEzanVakitleri/1.2.3 (https://github.com/Erdinckarabatak/nuru-dua-ezan-vakitleri)';

    const rawItems: Array<{ id: string; name: string; address: string; lat: number; lng: number; distanceKm: number }> = [];

    const nominatimTerms = ['mosque', 'masjid', 'cami', 'islamic center', 'moschee'];
    const photonTerms = ['mosque', 'masjid', 'cami'];

    await Promise.all([
      ...nominatimTerms.map(async (term) => {
        try {
          const url = `https://nominatim.openstreetmap.org/search?format=jsonv2&addressdetails=1&extratags=1&q=${encodeURIComponent(
            term
          )}&viewbox=${minLon},${maxLat},${maxLon},${minLat}&bounded=1&limit=25`;
          const r = await fetch(url, {
            headers: { 'User-Agent': ua, Accept: 'application/json' },
            signal: AbortSignal.timeout(7000),
          });
          if (!r.ok) return;
          const arr = (await r.json()) as any[];
          for (const x of arr || []) {
            const xLat = Number(x.lat);
            const xLng = Number(x.lon);
            if (!Number.isFinite(xLat) || !Number.isFinite(xLng)) continue;
            const name = String(x.name || x.display_name?.split(',')[0] || '').trim();
            if (!name) continue;
            const religion = String(x.extratags?.religion || '').toLowerCase();
            const hay = `${name} ${x.display_name || ''}`;
            if (NON_MUSLIM_RE.test(hay)) continue;
            const isMosque = religion === 'muslim' || x.type === 'mosque' || MOSQUE_NAME_RE.test(name);
            if (!isMosque) continue;
            const dist = haversineKmServer(lat, lng, xLat, xLng);
            if (dist > radiusKm) continue;
            const addr = x.address || {};
            const addrLine =
              [addr.road, addr.house_number, addr.suburb || addr.neighbourhood, addr.city || addr.town || addr.state]
                .filter(Boolean)
                .join(', ') ||
              String(x.display_name || '').split(',').slice(1, 4).join(',').trim() ||
              cityHint;
            rawItems.push({
              id: `nom-${x.place_id || `${xLat.toFixed(4)}-${xLng.toFixed(4)}`}`,
              name,
              address: addrLine,
              lat: xLat,
              lng: xLng,
              distanceKm: dist,
            });
          }
        } catch {
          // tek kaynak hatası diğerlerini etkilemez
        }
      }),
      ...photonTerms.map(async (term) => {
        try {
          const url = `https://photon.komoot.io/api/?q=${encodeURIComponent(
            term
          )}&lat=${lat}&lon=${lng}&osm_tag=amenity:place_of_worship&bbox=${minLon},${minLat},${maxLon},${maxLat}&limit=20`;
          const r = await fetch(url, {
            headers: { 'User-Agent': ua, Accept: 'application/json' },
            signal: AbortSignal.timeout(6500),
          });
          if (!r.ok) return;
          const json = (await r.json()) as any;
          for (const f of json?.features || []) {
            const coords = f?.geometry?.coordinates;
            if (!Array.isArray(coords) || coords.length < 2) continue;
            const xLng = Number(coords[0]);
            const xLat = Number(coords[1]);
            if (!Number.isFinite(xLat) || !Number.isFinite(xLng)) continue;
            const props = f.properties || {};
            const name = String(props.name || '').trim();
            if (!name) continue;
            const hay = `${name} ${props.street || ''} ${props.city || ''}`;
            if (NON_MUSLIM_RE.test(hay)) continue;
            if (!MOSQUE_NAME_RE.test(name)) continue;
            const dist = haversineKmServer(lat, lng, xLat, xLng);
            if (dist > radiusKm) continue;
            const addrLine =
              [props.street, props.housenumber, props.district, props.city || props.country]
                .filter(Boolean)
                .join(', ') || cityHint;
            rawItems.push({
              id: `pho-${props.osm_id || `${xLat.toFixed(4)}-${xLng.toFixed(4)}`}`,
              name,
              address: addrLine,
              lat: xLat,
              lng: xLng,
              distanceKm: dist,
            });
          }
        } catch {
          // tek kaynak hatası diğerlerini etkilemez
        }
      }),
    ]);

    // Aynı camiyi isim veya ~80m yakınlık üzerinden tekilleştir
    rawItems.sort((a, b) => a.distanceKm - b.distanceKm);
    const deduped: typeof rawItems = [];
    for (const item of rawItems) {
      const normName = item.name.toLocaleLowerCase('tr-TR').replace(/[^a-z0-9çğıöşü]/g, '');
      const dup = deduped.find(
        (d) =>
          d.name.toLocaleLowerCase('tr-TR').replace(/[^a-z0-9çğıöşü]/g, '') === normName ||
          haversineKmServer(d.lat, d.lng, item.lat, item.lng) < 0.08
      );
      if (!dup) deduped.push(item);
    }
    return deduped.slice(0, 24);
  };

  app.get('/api/mosques/nearby', async (req, res) => {
    try {
      const lat = Number(req.query.lat);
      const lng = Number(req.query.lng);
      const radiusKm = Math.min(50, Math.max(2, Number(req.query.radius) || 8));
      const cityHint = String(req.query.city || '').trim() || 'Yakın Çevre';
      if (!Number.isFinite(lat) || !Number.isFinite(lng)) {
        return res.status(400).json({ error: 'Geçersiz konum koordinatları.' });
      }

      const cacheKey = `${lat.toFixed(2)}:${lng.toFixed(2)}:${radiusKm}`;
      const cached = mosqueCache.get(cacheKey);
      if (cached && Date.now() - cached.ts < 1000 * 60 * 30) {
        return res.json(cached.data);
      }

      let mosques = await queryNearbyMosquesMultiSource(lat, lng, radiusKm, cityHint);
      let usedRadiusKm = radiusKm;

      // Seçilen dar çapta cami yoksa otomatik olarak 25 km'ye genişlet
      if (mosques.length === 0 && radiusKm < 25) {
        usedRadiusKm = 25;
        mosques = await queryNearbyMosquesMultiSource(lat, lng, usedRadiusKm, cityHint);
      }

      const payload = {
        mosques,
        requestedRadiusKm: radiusKm,
        usedRadiusKm,
        count: mosques.length,
      };
      if (mosques.length > 0) {
        mosqueCache.set(cacheKey, { ts: Date.now(), data: payload });
      }
      return res.json(payload);
    } catch (err: any) {
      console.error('Nearby Mosques API error:', err?.message || err);
      return res.status(500).json({ error: 'Yakındaki camiler aranırken bir hata oluştu.' });
    }
  });

  // Vite middleware setup for development — attaches HMR to httpServer so no port 24678 collision occurs
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: {
        middlewareMode: true,
        hmr: process.env.DISABLE_HMR === 'true' ? false : { server: httpServer },
      },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    app.use(
      express.static(distPath, {
        setHeaders: (res, filePath) => {
          if (filePath.endsWith('index.html') || filePath.endsWith('sw.js')) {
            res.setHeader('Cache-Control', 'no-store, no-cache, must-revalidate');
          }
        },
      })
    );
    app.get('*', (_req, res) => {
      res.setHeader('Cache-Control', 'no-store, no-cache, must-revalidate');
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  const PORT = Number(process.env.PORT || 3000);
  httpServer.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
