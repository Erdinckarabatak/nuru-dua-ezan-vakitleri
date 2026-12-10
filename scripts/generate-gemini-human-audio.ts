/**
 * Nur-u Dua & Ezan Programı — Gemini 2.5 Flash Native Human TTS Toplu Ses Üreticisi
 *
 * Kullanım:
 *   GEMINI_API_KEY="AIza..." npx tsx scripts/generate-gemini-human-audio.ts --ar-sample
 *   GEMINI_API_KEY="AIza..." npx tsx scripts/generate-gemini-human-audio.ts --all --voice=Charon --mode=both
 */
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { GoogleGenAI } from '@google/genai';
import dotenv from 'dotenv';
import { buildUnifiedDeduplicatedCatalog, getDailyDuaForDay, getDayOfYear } from '../src/utils/duaHub';
import { DAILY_TIME_SLOTS } from '../src/data/rehberDuasData';
import { QURAN_STORIES } from '../src/data/quranStoriesData';

dotenv.config();

const apiKey = process.env.GEMINI_API_KEY?.trim();
if (!apiKey) {
  console.error('❌ GEMINI_API_KEY bulunamadı.');
  process.exit(1);
}

const args = process.argv.slice(2);
const isArSample = args.includes('--ar-sample');
const isTrSample = args.includes('--tr-sample');
const isAll = args.includes('--all');
const forceOverwrite = args.includes('--force');
const ludoUpgrade = args.includes('--ludo-upgrade');
const storiesFirst = args.includes('--stories-first');
const idsArg = args.find((a) => a.startsWith('--ids='))?.split('=')[1] || '';
const filterIds = idsArg ? new Set(idsArg.split(',').map((s) => s.trim()).filter(Boolean)) : null;
const modelArg = args.find((a) => a.startsWith('--model='))?.split('=')[1] || 'gemini-3.8-flash-tts';
const voiceArg = args.find((a) => a.startsWith('--voice='))?.split('=')[1] || 'Ludo';
const arVoiceArg = args.find((a) => a.startsWith('--ar-voice='))?.split('=')[1] || 'Ludo';
const modeArg = (args.find((a) => a.startsWith('--mode='))?.split('=')[1] || 'both') as 'tr' | 'ar' | 'both';
const concurrency = Math.max(1, Math.min(5, Number(args.find((a) => a.startsWith('--concurrency='))?.split('=')[1] || 1)));
const paceMs = Math.max(0, Number(args.find((a) => a.startsWith('--pace='))?.split('=')[1] || 3200));

const ROOT = process.cwd();
const LUDO_STATE_PATH = path.join(ROOT, 'scripts', '.ludo-done.json');

function loadLudoDoneSet(): Set<string> {
  try {
    if (fs.existsSync(LUDO_STATE_PATH)) {
      const arr = JSON.parse(fs.readFileSync(LUDO_STATE_PATH, 'utf8'));
      if (Array.isArray(arr)) return new Set(arr.map(String));
    }
  } catch {}
  return new Set<string>();
}

function saveLudoDoneSet(doneSet: Set<string>) {
  fs.writeFileSync(LUDO_STATE_PATH, JSON.stringify([...doneSet].sort(), null, 2) + '\n', 'utf8');
}
const HAS_AFCONVERT = process.platform === 'darwin' && fs.existsSync('/usr/bin/afconvert');
const ai = new GoogleGenAI({ apiKey });

const TR_STYLE_META =
  'sakin, ağır tempolu bir belgesel anlatıcısı, doğal ve duru İstanbul Türkçesi, virgülde kısa, noktada uzun durak';

const AR_STYLE_META =
  'calm, reverent, slow-paced classical Arabic reciter, warm dignified male voice, gentle natural pauses at punctuation';

/**
 * Türkçe TTS telaffuz temizliği:
 * - "Hz." -> "Hazreti", "(a.s.)" -> "aleyhisselam", "(s.a.v.)" -> "sallallahu aleyhi ve sellem" vb.
 * - "Kur'ân" / "Kur'an" -> "Kuran", "âyet" -> "ayet" gibi uzatma şapkalarını (â/î/û) düz harfe çevirir.
 */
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

/**
 * Uzun metinleri (ör. Kur'an kıssaları) okuma kalitesi bozulmasın diye 50–70 kelimelik
 * cümle sınırlarına uygun parçalara böler.
 */
function splitIntoTtsChunks(text: string, targetMinWords = 50, targetMaxWords = 70): string[] {
  const words = text.trim().split(/\s+/).filter(Boolean);
  if (words.length <= targetMaxWords) return [text.trim()];

  const sentences = text
    .trim()
    .split(/(?<=[.!?;])\s+/)
    .map((s) => s.trim())
    .filter(Boolean);

  const chunks: string[] = [];
  let current = '';
  let currentWords = 0;

  const pushCurrent = () => {
    if (current.trim()) {
      chunks.push(current.trim());
      current = '';
      currentWords = 0;
    }
  };

  for (const sentence of sentences) {
    const sWords = sentence.split(/\s+/).filter(Boolean);
    if (sWords.length > targetMaxWords) {
      pushCurrent();
      // Tek cümle 70 kelimeden uzunsa virgül/kelime sınırından 55'er kelimelik parçalara böl
      for (let i = 0; i < sWords.length; i += 55) {
        chunks.push(sWords.slice(i, i + 55).join(' '));
      }
      continue;
    }
    if (currentWords > 0 && currentWords + sWords.length > targetMaxWords) {
      pushCurrent();
    }
    current = current ? `${current} ${sentence}` : sentence;
    currentWords += sWords.length;
    if (currentWords >= targetMinWords) {
      pushCurrent();
    }
  }
  pushCurrent();
  return chunks;
}

function polishPcmEdges(rawPcm: Buffer, sampleRate = 24000): Buffer {
  // Tekil bayt hizalama + yumuşak giriş/çıkış (fade-in/out) + 160ms temiz bitiş sessizliği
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

function saveAsM4aOrWav(wavBuf: Buffer, destPathNoExt: string): string {
  if (HAS_AFCONVERT) {
    const tmpWav = path.join(os.tmpdir(), `nur_gen_${Date.now()}_${Math.random().toString(36).slice(2, 7)}.wav`);
    const outM4a = `${destPathNoExt}.m4a`;
    try {
      fs.writeFileSync(tmpWav, wavBuf);
      execFileSync('/usr/bin/afconvert', ['-f', 'm4af', '-d', 'aac', '-b', '48000', tmpWav, outM4a], {
        stdio: 'ignore',
        timeout: 20000,
      });
      return outM4a;
    } finally {
      try { fs.unlinkSync(tmpWav); } catch {}
    }
  }
  const outWav = `${destPathNoExt}.wav`;
  fs.writeFileSync(outWav, wavBuf);
  return outWav;
}

/**
 * Gemini 3.8 Flash TTS tek parça sentezi:
 * KRİTİK KURAL: Okunacak `text` alanına ASLA stil komutu/prompt birleştirilmez!
 * Stil yalnızca Google AI Studio'nun kullandığı v1beta/interactions `speech_metadata.style` alanında taşınır.
 * Ayrıca uzunluk güvenlik kontrolü (duration sanity guard) ile bozuk/fazla konuşmalı kayıtlar engellenir.
 */
async function synthesizeChunkPcm(
  chunkText: string,
  lang: 'tr' | 'ar',
  voiceName: string
): Promise<{ pcm: Buffer; sampleRate: number }> {
  const styleMeta = lang === 'ar' ? AR_STYLE_META : TR_STYLE_META;
  const wordCount = chunkText.trim().split(/\s+/).filter(Boolean).length;
  const maxReasonableSec = Math.max(24, wordCount * 2.2);

  // 1) Birincil: Resmi v1beta/interactions API (speech_metadata.style — asla sesli okunmaz)
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 55000);
  try {
    const resp = await fetch('https://generativelanguage.googleapis.com/v1beta/interactions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-goog-api-key': apiKey!,
      },
      signal: controller.signal,
      body: JSON.stringify({
        model: modelArg,
        input: [
          {
            type: 'user_input',
            content: [
              {
                type: 'text',
                text: chunkText,
                annotations: [{ type: 'speech_metadata', style: styleMeta }],
              },
            ],
          },
        ],
        response_format: { type: 'audio' },
        generation_config: {
          speech_config: [{ voice: voiceName }],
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
        const isWav = rawBuf.length > 44 && rawBuf.subarray(0, 4).toString('ascii') === 'RIFF';
        const sampleRate = isWav ? rawBuf.readUInt32LE(24) || 24000 : 24000;
        const pcm = isWav ? rawBuf.subarray(44) : rawBuf;
        const durSec = pcm.length / (sampleRate * 2);
        if (durSec > maxReasonableSec) {
          throw new Error(`Ses süresi anormal uzun (${durSec.toFixed(1)}s > ${maxReasonableSec.toFixed(0)}s, ${wordCount} kelime) — reddedildi.`);
        }
        return { pcm, sampleRate };
      }
    } else if (resp.status === 429) {
      const errBody = await resp.text();
      throw new Error(errBody || '429 RESOURCE_EXHAUSTED PerDay');
    } else if (resp.status >= 500) {
      const errBody = await resp.text();
      throw new Error(`${resp.status} ${errBody}`);
    }
  } finally {
    clearTimeout(timer);
  }

  // 2) Güvenli yedek: generateContent — YİNE YALNIZCA SAF VERBATİM METİN (0 prompt kelimesi!)
  const timeoutPromise = new Promise<never>((_, reject) =>
    setTimeout(() => reject(new Error('Request timeout (55s)')), 55000)
  );
  const res = await Promise.race([
    ai.models.generateContent({
      model: modelArg,
      contents: [{ parts: [{ text: chunkText }] }],
      config: {
        responseModalities: ['AUDIO'],
        speechConfig: {
          voiceConfig: {
            prebuiltVoiceConfig: { voiceName },
          },
        },
      },
    }),
    timeoutPromise,
  ]);

  const part: any = res.candidates?.[0]?.content?.parts?.find((p: any) => p?.inlineData?.data);
  const b64: string | undefined = part?.inlineData?.data;
  if (!b64) throw new Error('Gemini boş ses döndürdü.');

  const mimeIn = String(part?.inlineData?.mimeType || 'audio/L16;codec=pcm;rate=24000');
  const rawBuf = Buffer.from(b64, 'base64');
  const rateMatch = mimeIn.match(/rate=(\d+)/i);
  const isWav = rawBuf.length > 44 && rawBuf.subarray(0, 4).toString('ascii') === 'RIFF';
  const sampleRate = rateMatch ? Number(rateMatch[1]) : isWav ? rawBuf.readUInt32LE(24) || 24000 : 24000;
  const pcm = isWav ? rawBuf.subarray(44) : rawBuf;
  const durSec = pcm.length / (sampleRate * 2);
  if (durSec > maxReasonableSec) {
    throw new Error(`Ses süresi anormal uzun (${durSec.toFixed(1)}s > ${maxReasonableSec.toFixed(0)}s, ${wordCount} kelime) — reddedildi.`);
  }
  return { pcm, sampleRate };
}

async function synthesizeOne(text: string, lang: 'tr' | 'ar', voiceName: string): Promise<Buffer> {
  const cleaned = lang === 'tr' ? normalizeTurkishForTts(text) : text.replace(/[•۝]/g, ', ').trim();
  const chunks = splitIntoTtsChunks(cleaned, 50, 70);
  if (chunks.length === 1) {
    const { pcm, sampleRate } = await synthesizeChunkPcm(chunks[0], lang, voiceName);
    return pcmToWavBuffer(pcm, sampleRate);
  }
  const pcmParts: Buffer[] = [];
  let outRate = 24000;
  for (let i = 0; i < chunks.length; i++) {
    const { pcm, sampleRate } = await synthesizeChunkPcm(chunks[i], lang, voiceName);
    outRate = sampleRate;
    pcmParts.push(pcm);
    if (i < chunks.length - 1) {
      // Parçalar arasında doğal ~350ms nefes boşluğu + RPM kotasını aşmamak için 6.2s bekleme
      pcmParts.push(Buffer.alloc(Math.floor(sampleRate * 0.35) * 2));
      await sleep(Math.max(paceMs, 6200));
    }
  }
  return pcmToWavBuffer(Buffer.concat(pcmParts), outRate);
}

function updateHumanAudioManifest() {
  const humanRoot = path.join(ROOT, 'public', 'audio', 'human');
  const keys: string[] = [];
  if (fs.existsSync(humanRoot)) {
    for (const profile of fs.readdirSync(humanRoot).sort()) {
      const pDir = path.join(humanRoot, profile);
      if (!fs.statSync(pDir).isDirectory()) continue;
      for (const f of fs.readdirSync(pDir).sort()) {
        if (f.endsWith('.m4a')) {
          keys.push(`${profile}/${f.replace(/\.m4a$/, '')}`);
        }
      }
    }
  }
  const outPath = path.join(ROOT, 'src', 'data', 'generatedHumanAudioIds.ts');
  const content = `// Otomatik üretildi — public/audio/human/ içindeki mevcut .m4a insan sesleri\nexport const BUNDLED_HUMAN_AUDIO_KEYS = new Set<string>([\n${keys
    .map((k) => `  '${k}',`)
    .join('\n')}\n]);\n`;
  fs.writeFileSync(outPath, content, 'utf8');
  console.log(`📝 Manifest güncellendi: ${keys.length} insan sesi kaydı (${outPath})`);
}

const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

async function main() {
  const { all: allDuas } = buildUnifiedDeduplicatedCatalog('tr');
  console.log(`Toplam katalog: ${allDuas.length} benzersiz dua.`);

  if (isTrSample) {
    const sampleDir = path.join(ROOT, 'public', 'audio', 'human-samples');
    fs.mkdirSync(sampleDir, { recursive: true });
    const dua = allDuas.find((d) => d.id === 'qd-2') || allDuas[0];
    const dest = path.join(sampleDir, `${dua.id}-tr-${voiceArg}`);
    console.log(`🎙️ Türkçe örnek üretiliyor [${modelArg} / ${voiceArg}]: ${dua.title}`);
    const wav = await synthesizeOne(dua.translation, 'tr', voiceArg);
    const out = saveAsM4aOrWav(wav, dest);
    console.log(`✅ Üretildi: ${out}`);
    return;
  }

  if (isArSample) {
    const sampleDir = path.join(ROOT, 'public', 'audio', 'human-samples');
    fs.mkdirSync(sampleDir, { recursive: true });
    // Bir hadis duası seçelim (Rabbena veya sabah duası)
    const dua = allDuas.find((d) => d.id === 'qd-2') || allDuas.find((d) => d.arabicText?.trim());
    if (!dua) throw new Error('Arapça dua bulunamadı.');
    const dest = path.join(sampleDir, `${dua.id}-ar-${arVoiceArg}`);
    console.log(`🎙️ Arapça örnek üretiliyor [${modelArg} / ${arVoiceArg}]: ${dua.title}`);
    const wav = await synthesizeOne(dua.arabicText, 'ar', arVoiceArg);
    const out = saveAsM4aOrWav(wav, dest);
    console.log(`✅ Üretildi: ${out}`);
    return;
  }

  if (!isAll) {
    console.log('Kullanım: --ar-sample veya --all --voice=Charon --mode=tr|ar|both');
    return;
  }

  const profileTr = voiceArg === 'Enceladus' ? 'tr-human-huzur' : voiceArg === 'Orus' ? 'tr-human-berrak' : 'tr-human-vakur';
  const profileAr = voiceArg === 'Enceladus' ? 'ar-human-huzur' : 'ar-human-vakur';
  const dirTr = path.join(ROOT, 'public', 'audio', 'human', profileTr);
  const dirAr = path.join(ROOT, 'public', 'audio', 'human', profileAr);
  fs.mkdirSync(dirTr, { recursive: true });
  fs.mkdirSync(dirAr, { recursive: true });

  // Öncelikli dualar: Sabah, Öğle, Akşam, Gece, Cuma, Ramazan, Seher, Mübarek Geceler + önümüzdeki 14 günün Günün Duası
  const priorityIds = new Set<string>();
  const todayDay = getDayOfYear();
  for (let offset = 0; offset < 14; offset++) {
    const d = getDailyDuaForDay(allDuas, ((todayDay - 1 + offset) % 365) + 1);
    if (d) priorityIds.add(d.id);
  }
  for (const slot of DAILY_TIME_SLOTS) {
    for (const id of slot.fixedSunnahIds) priorityIds.add(id);
  }

  const orderedDuas = [
    ...allDuas.filter((d) => priorityIds.has(d.id)),
    ...(args.includes('--priority-only') ? [] : allDuas.filter((d) => !priorityIds.has(d.id))),
  ];

  type Job = { id: string; lang: 'tr' | 'ar'; text: string; dir: string; profile: string };
  const duaJobs: Job[] = [];
  for (const dua of orderedDuas) {
    if ((modeArg === 'tr' || modeArg === 'both') && dua.translation?.trim()) {
      duaJobs.push({ id: dua.id, lang: 'tr', text: dua.translation, dir: dirTr, profile: profileTr });
    }
    if ((modeArg === 'ar' || modeArg === 'both') && dua.arabicText?.trim()) {
      duaJobs.push({ id: dua.id, lang: 'ar', text: dua.arabicText, dir: dirAr, profile: profileAr });
    }
  }

  // 24 Kur'an Kıssası + Kıssa Duaları da Gemini 3.8 Flash TTS (Ludo) kuyruğuna dahil edilir
  const storyJobs: Job[] = [];
  if (!args.includes('--priority-only')) {
    for (const story of QURAN_STORIES) {
      if (modeArg === 'tr' || modeArg === 'both') {
        storyJobs.push({
          id: `story-tr-${story.id}`,
          lang: 'tr',
          text: `${story.title}. ${story.narrative.join(' ')}`,
          dir: dirTr,
          profile: profileTr,
        });
      }
      if ((modeArg === 'tr' || modeArg === 'both') && story.storyDua?.translation?.trim()) {
        storyJobs.push({ id: `story-dua-tr-${story.id}`, lang: 'tr', text: story.storyDua.translation, dir: dirTr, profile: profileTr });
      }
      if ((modeArg === 'ar' || modeArg === 'both') && story.storyDua?.arabicText?.trim()) {
        storyJobs.push({ id: `story-dua-ar-${story.id}`, lang: 'ar', text: story.storyDua.arabicText, dir: dirAr, profile: profileAr });
      }
    }
  }

  const jobs: Job[] = storiesFirst ? [...storyJobs, ...duaJobs] : [...duaJobs, ...storyJobs];

  const activeJobs = filterIds ? jobs.filter((j) => filterIds.has(j.id)) : jobs;
  if (filterIds) {
    console.log(`🎯 Filtrelenen hedef sayısı: ${activeJobs.length} (${[...filterIds].join(', ')})`);
  }

  const ludoDone = loadLudoDoneSet();
  let idx = 0;
  let generated = 0;
  let skipped = 0;
  let failed = 0;
  let quotaExhausted = false;

  async function worker() {
    while (idx < activeJobs.length && !quotaExhausted) {
      const job = activeJobs[idx++];
      const base = path.join(job.dir, job.id);
      const trackKey = `${job.profile}/${job.id}`;
      if (ludoUpgrade) {
        if (!forceOverwrite && ludoDone.has(trackKey) && fs.existsSync(`${base}.m4a`)) {
          skipped++;
          continue;
        }
      } else if (!forceOverwrite && fs.existsSync(`${base}.m4a`)) {
        skipped++;
        continue;
      }
      for (let attempt = 1; attempt <= 3; attempt++) {
        if (quotaExhausted) break;
        try {
          const startedAt = Date.now();
          const chosenVoice = job.lang === 'ar' ? arVoiceArg : voiceArg;
          const wav = await synthesizeOne(job.text, job.lang, chosenVoice);
          saveAsM4aOrWav(wav, base);
          if (chosenVoice === 'Ludo' && modelArg.includes('3.8')) {
            ludoDone.add(trackKey);
          }
          generated++;
          if (generated % 10 === 0) {
            updateHumanAudioManifest();
            saveLudoDoneSet(ludoDone);
          }
          console.log(`✅ [${job.lang.toUpperCase()} • ${chosenVoice}] ${job.id} (${generated} yeni, ${skipped} mevcut, ${failed} hata / ${activeJobs.length})`);
          const elapsed = Date.now() - startedAt;
          if (elapsed < paceMs) await sleep(paceMs - elapsed);
          break;
        } catch (err: any) {
          const msg = String(err?.message || err || '');
          const retryMatch = msg.match(/retry in (\d+(?:\.\d+)?)s/i) || msg.match(/"retryDelay":"(\d+)s"/i);
          const waitMs = retryMatch ? Math.ceil(Number(retryMatch[1]) * 1000) + 2000 : 8000 * attempt;
          const isDailyQuota = /PerDay|DailyLimit|GenerateRequestsPerDay|requests per day|\d+h\d+m/i.test(msg) || waitMs > 300000;
          if (isDailyQuota) {
            console.warn(`🛑 Günlük Google Gemini TTS kotası doldu [${job.id}] — detay: ${msg.slice(0, 260)}`);
            quotaExhausted = true;
            break;
          }
          console.warn(`⚠️ [${job.lang}] ${job.id} deneme ${attempt} (${Math.round(waitMs/1000)}s bekle): ${msg.slice(0, 140)}`);
          if (attempt === 3) {
            failed++;
          } else {
            await sleep(waitMs);
          }
        }
      }
    }
  }

  await Promise.all(Array.from({ length: concurrency }, () => worker()));
  updateHumanAudioManifest();
  saveLudoDoneSet(ludoDone);
  console.log(`\n🎉 Bitti! Yeni: ${generated}, Mevcut: ${skipped}, Hata: ${failed} (Toplam Ludo: ${ludoDone.size})`);
}

main().catch((err) => {
  console.error('❌ Kritik hata:', err?.message || err);
  process.exit(1);
});
