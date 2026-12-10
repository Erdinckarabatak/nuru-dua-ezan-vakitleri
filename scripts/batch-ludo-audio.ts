/**
 * Nur-u Dua & Ezan Programı — Gemini 3.8 Flash TTS (Ludo) Resmi Batch API Ses Üreticisi (v2 — Stüdyo Kalite & Streaming)
 *
 * Güvenlik & Ses Kalitesi Garantileri:
 * 1. Okunacak `text` alanına ASLA stil/prompt talimatı eklenmez (hard security assertion).
 * 2. Her TTS parçasına ayrı ayrı DC-offset temizliği + soft peak limiter (0 kırpılma/cızırtı)
 *    + kosinüs fade-in (15ms) / fade-out (45ms) + temiz sessizlik boşlukları uygulanır.
 * 3. 64kbps mono AAC (afconvert) ile kristal netlikte kayıt.
 * 4. Büyük çıktı JSONL dosyaları akış (stream -> disk -> readline) ile okunur; RAM sınırına takılmaz.
 * 5. --scope=stories-hadiths | duas-tr | duas-ar ile paralel güvenli toplu iş desteği.
 */
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import readline from 'node:readline';
import { Readable } from 'node:stream';
import { pipeline } from 'node:stream/promises';
import { execFileSync } from 'node:child_process';
import { GoogleGenAI } from '@google/genai';
import dotenv from 'dotenv';
import { buildUnifiedDeduplicatedCatalog } from '../src/utils/duaHub';
import { DAILY_TIME_SLOTS } from '../src/data/rehberDuasData';
import { QURAN_STORIES } from '../src/data/quranStoriesData';
import { SAHIH_HADITHS_COLLECTION } from '../src/data/hadithCollectionData';

dotenv.config();

const apiKey = process.env.GEMINI_API_KEY?.trim();
if (!apiKey) {
  console.error('❌ GEMINI_API_KEY bulunamadı (.env dosyasını kontrol edin).');
  process.exit(1);
}

const args = process.argv.slice(2);
const doSubmit = args.includes('--submit');
const doStatus = args.includes('--status');
const doCollect = args.includes('--collect');
const doWatch = args.includes('--watch');
const doDryRun = args.includes('--dry-run');
const isTestMini = args.includes('--test-mini');
const includeHadiths = args.includes('--include-hadiths');
const forceOverwrite = args.includes('--force');
const scopeArg = (args.find((a) => a.startsWith('--scope='))?.split('=')[1] || 'all') as
  | 'all'
  | 'stories-hadiths'
  | 'duas-tr'
  | 'duas-ar';
const modeArg = (args.find((a) => a.startsWith('--mode='))?.split('=')[1] || 'both') as 'tr' | 'ar' | 'both';
const modelArg = args.find((a) => a.startsWith('--model='))?.split('=')[1] || 'gemini-3.8-flash-tts';
const voiceArg = args.find((a) => a.startsWith('--voice='))?.split('=')[1] || 'Ludo';
const arVoiceArg = args.find((a) => a.startsWith('--ar-voice='))?.split('=')[1] || 'Ludo';
const maxJobsArg = Number(args.find((a) => a.startsWith('--limit='))?.split('=')[1] || 0);

const ROOT = process.cwd();
const LUDO_DONE_PATH = path.join(ROOT, 'scripts', '.ludo-done.json');
const BATCH_STATE_PATH = path.join(
  ROOT,
  'scripts',
  scopeArg === 'all' ? '.ludo-batch-state.json' : `.ludo-batch-${scopeArg}.json`
);
const HAS_AFCONVERT = process.platform === 'darwin' && fs.existsSync('/usr/bin/afconvert');
const ai = new GoogleGenAI({ apiKey });

interface LogicalAudioJob {
  key: string;
  profile: string;
  id: string;
  lang: 'tr' | 'ar';
  text: string;
  wordCount: number;
  dir: string;
}

interface BatchState {
  jobName: string;
  scope: string;
  model: string;
  createdAt: string;
  displayName: string;
  totalRequests: number;
  logicalJobs: Record<
    string,
    {
      profile: string;
      id: string;
      lang: 'tr' | 'ar';
      dir: string;
      wordCount: number;
      partCount: number;
    }
  >;
}

function loadLudoDoneSet(): Set<string> {
  try {
    if (fs.existsSync(LUDO_DONE_PATH)) {
      const arr = JSON.parse(fs.readFileSync(LUDO_DONE_PATH, 'utf8'));
      if (Array.isArray(arr)) return new Set(arr.map(String));
    }
  } catch {}
  return new Set<string>();
}

function mergeAndSaveLudoDoneSet(newlyCompleted: Iterable<string>): number {
  const merged = loadLudoDoneSet();
  for (const k of newlyCompleted) merged.add(k);
  const tmp = `${LUDO_DONE_PATH}.${process.pid}.tmp`;
  fs.writeFileSync(tmp, JSON.stringify([...merged].sort(), null, 2) + '\n', 'utf8');
  fs.renameSync(tmp, LUDO_DONE_PATH);
  return merged.size;
}

function normalizeTurkishForTts(raw: string): string {
  return raw
    .replace(/[*#_~`<>[\]{}]/g, ' ')
    .replace(/[•۝]/g, ', ')
    .replace(/\s*—\s*/g, ', ')
    .replace(/\bHz\.\s*/gi, 'Hazreti ')
    .replace(/\bb\.\s+/g, 'bin ')
    .replace(/\(\s*a\.s\.?\s*\)/gi, 'aleyhisselam')
    .replace(/\(\s*s\.a\.v\.?\s*\)/gi, 'sallallahu aleyhi ve sellem')
    .replace(/\(\s*r\.a\.?\s*\)/gi, 'radıyallahu anh')
    .replace(/\(\s*r\.anhâ?\s*\)/gi, 'radıyallahu anha')
    .replace(/\(\s*c\.c\.?\s*\)/gi, 'celle celaluhu')
    .replace(/Kur['’´`]?[âa]n/gi, (m) => (m[0] === 'k' ? 'kuran' : 'Kuran'))
    .replace(/Â/g, 'A')
    .replace(/â/g, 'a')
    .replace(/Î/g, 'I')
    .replace(/î/g, 'i')
    .replace(/Û/g, 'U')
    .replace(/û/g, 'u')
    .replace(/[‘’]/g, "'")
    .replace(/\s+([,.;:!?])/g, '$1')
    .replace(/\s+/g, ' ')
    .trim();
}

function normalizeArabicForTts(raw: string): string {
  return raw
    .replace(/[*#_~`<>[\]{}]/g, ' ')
    .replace(/[•۝]/g, '، ')
    .replace(/\s+/g, ' ')
    .trim();
}

function splitIntoTtsChunks(text: string, targetMinWords = 50, targetMaxWords = 70): string[] {
  const words = text.trim().split(/\s+/).filter(Boolean);
  if (words.length <= targetMaxWords) return [text.trim()];

  const sentences = text
    .trim()
    .split(/(?<=[.!?;؟])\s+/)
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
      for (let i = 0; i < sWords.length; i += targetMaxWords) {
        chunks.push(sWords.slice(i, i + targetMaxWords).join(' '));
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
  return chunks.length > 0 ? chunks : [text.trim()];
}

/**
 * Stüdyo seviyesi tekil parça DSP temizliği:
 * - Gemini 3.8 Flash TTS parça sonu dijital cızırtı darbesini (rail-to-rail burst) cerrahi olarak temizler
 * - DC-offset sıfırlama (dip gürültü ve geçiş tıkırtısını önler)
 * - Soft peak limiting (0 dijital kırpılma / 0 cızırtı)
 * - Kosinüs fade-in (15ms) ve fade-out (35ms)
 */
function polishSingleChunkPcm(rawPcm: Buffer, sampleRate = 24000): Buffer {
  const usableLen = rawPcm.length - (rawPcm.length % 2);
  if (usableLen <= 0) return Buffer.alloc(0);
  const totalSamples = usableLen / 2;
  const samples = new Int16Array(totalSamples);
  for (let i = 0; i < totalSamples; i++) {
    samples[i] = rawPcm.readInt16LE(i * 2);
  }

  // 0) Parça sonu veya içi dijital cızırtı darbesini temizle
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
    while (cs > Math.max(0, fStart - 8) && (frameDiff[cs - 1] > 0.25 || framePeak[cs - 1] > 0.35)) cs--;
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

  // 1) DC offset ve maksimum tepe değeri ölç
  let sum = 0;
  let maxAbs = 0;
  for (let i = 0; i < effectiveLen; i++) {
    const v = samples[i];
    sum += v;
    const av = Math.abs(v);
    if (av > maxAbs) maxAbs = av;
  }
  const dcOffset = sum / effectiveLen;
  const maxAllowed = 30500; // ~ -0.6 dBFS güvenli tavan (0 clipping / cızırtı)
  const scale = maxAbs > maxAllowed ? maxAllowed / maxAbs : 1.0;

  const out = Buffer.allocUnsafe(effectiveLen * 2);
  const fadeInSamples = Math.min(Math.floor(sampleRate * 0.015), Math.floor(effectiveLen / 4));
  const fadeOutSamples = Math.min(Math.floor(sampleRate * 0.035), Math.floor(effectiveLen / 4));

  for (let i = 0; i < effectiveLen; i++) {
    let val = (samples[i] - dcOffset) * scale;
    if (i < fadeInSamples) {
      const gain = 0.5 * (1 - Math.cos((Math.PI * i) / fadeInSamples));
      val *= gain;
    } else if (i >= effectiveLen - fadeOutSamples) {
      const distFromEnd = effectiveLen - 1 - i;
      const gain = 0.5 * (1 - Math.cos((Math.PI * distFromEnd) / fadeOutSamples));
      val *= gain;
    }
    const clamped = Math.max(-32767, Math.min(32767, Math.round(val)));
    out.writeInt16LE(clamped, i * 2);
  }
  return out;
}

function pcmToWavBuffer(stitchedPcm: Buffer, sampleRate = 24000, channels = 1, bitsPerSample = 16): Buffer {
  const leadSilence = Buffer.alloc(Math.floor(sampleRate * 0.03) * 2);
  const tailSilence = Buffer.alloc(Math.floor(sampleRate * 0.18) * 2);
  const pcmBuf = Buffer.concat([leadSilence, stitchedPcm, tailSilence]);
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
  fs.mkdirSync(path.dirname(destPathNoExt), { recursive: true });
  if (HAS_AFCONVERT) {
    const tmpWav = path.join(os.tmpdir(), `nur_batch_${process.pid}_${Date.now()}_${Math.random().toString(36).slice(2, 6)}.wav`);
    const outM4a = `${destPathNoExt}.m4a`;
    const tmpM4a = `${destPathNoExt}.${process.pid}.tmp.m4a`;
    try {
      fs.writeFileSync(tmpWav, wavBuf);
      // 64kbps mono AAC: tertemiz, cızırtısız stüdyo konuşma kalitesi
      execFileSync('/usr/bin/afconvert', ['-f', 'm4af', '-d', 'aac', '-b', '64000', tmpWav, tmpM4a], {
        stdio: 'ignore',
        timeout: 25000,
      });
      fs.renameSync(tmpM4a, outM4a);
      return outM4a;
    } finally {
      try {
        fs.unlinkSync(tmpWav);
      } catch {}
      try {
        if (fs.existsSync(tmpM4a)) fs.unlinkSync(tmpM4a);
      } catch {}
    }
  }
  const outWav = `${destPathNoExt}.wav`;
  fs.writeFileSync(outWav, wavBuf);
  return outWav;
}

function updateHumanAudioManifest() {
  const humanRoot = path.join(ROOT, 'public', 'audio', 'human');
  const keys: string[] = [];
  if (fs.existsSync(humanRoot)) {
    for (const profile of fs.readdirSync(humanRoot).sort()) {
      const pDir = path.join(humanRoot, profile);
      if (!fs.statSync(pDir).isDirectory()) continue;
      for (const file of fs.readdirSync(pDir).sort()) {
        if (!/\.(m4a|wav|mp3)$/i.test(file)) continue;
        if (/\.tmp\./i.test(file)) continue;
        if (/\s\d+\.(m4a|wav|mp3)$/i.test(file)) continue;
        const id = file.replace(/\.(m4a|wav|mp3)$/i, '');
        keys.push(`${profile}/${id}`);
      }
    }
  }
  const outPath = path.join(ROOT, 'src', 'data', 'generatedHumanAudioIds.ts');
  const content = `// Otomatik üretildi (batch-ludo-audio.ts) — Paketlenmiş Gemini 3.8 Flash TTS (Ludo) + insan sesi kayıtları
export const BUNDLED_HUMAN_AUDIO_KEYS = new Set<string>([
${keys.map((k) => `  ${JSON.stringify(k)},`).join('\n')}
]);
`;
  const tmp = `${outPath}.${process.pid}.tmp`;
  fs.writeFileSync(tmp, content, 'utf8');
  fs.renameSync(tmp, outPath);
  console.log(`📝 Manifest güncellendi: ${keys.length} insan sesi kaydı (${outPath})`);
}

function buildTargetJobs(): LogicalAudioJob[] {
  const profileTr = 'tr-human-vakur';
  const profileAr = 'ar-human-vakur';
  const dirTr = path.join(ROOT, 'public', 'audio', 'human', profileTr);
  const dirAr = path.join(ROOT, 'public', 'audio', 'human', profileAr);
  const doneSet = loadLudoDoneSet();

  const { all } = buildUnifiedDeduplicatedCatalog('tr');
  const jobs: LogicalAudioJob[] = [];
  const seen = new Set<string>();

  const pushJob = (id: string, lang: 'tr' | 'ar', rawText: string) => {
    if (typeof rawText !== 'string' || !rawText.trim()) return;
    const cleaned = lang === 'tr' ? normalizeTurkishForTts(rawText) : normalizeArabicForTts(rawText);
    if (!cleaned || cleaned.length < 3) return;
    const profile = lang === 'tr' ? profileTr : profileAr;
    const dir = lang === 'tr' ? dirTr : dirAr;
    const key = `${profile}/${id}`;
    if (seen.has(key)) return;
    seen.add(key);
    if (!forceOverwrite && doneSet.has(key)) return;
    const wordCount = cleaned.split(/\s+/).filter(Boolean).length;
    jobs.push({ key, profile, id, lang, text: cleaned, wordCount, dir });
  };

  if (isTestMini) {
    const fatiha = all.find((d) => d.id === 'qd-1');
    const had1 = SAHIH_HADITHS_COLLECTION.find((h) => h.id === 'had-1');
    if (fatiha) {
      pushJob('qd-1', 'tr', fatiha.translation);
      pushJob('qd-1', 'ar', fatiha.arabicText);
    }
    if (had1) pushJob('had-1', 'tr', had1.translationTr);
    return jobs;
  }

  // Scope: stories-hadiths (24 Kur'an Kıssası + Kıssa Duaları + 60 Sahih Hadis TR & AR)
  if (scopeArg === 'all' || scopeArg === 'stories-hadiths') {
    for (const story of QURAN_STORIES) {
      if (modeArg === 'tr' || modeArg === 'both') {
        const fullStory = `${story.title}. ${story.narrative.join(' ')}`;
        pushJob(`story-tr-${story.id}`, 'tr', fullStory);
        if (story.storyDua?.translation) {
          pushJob(`story-dua-tr-${story.id}`, 'tr', story.storyDua.translation);
        }
      }
      if (modeArg === 'ar' || modeArg === 'both') {
        if (story.storyDua?.arabicText) {
          pushJob(`story-dua-ar-${story.id}`, 'ar', story.storyDua.arabicText);
        }
      }
    }
    if (scopeArg === 'stories-hadiths' || includeHadiths) {
      for (const h of SAHIH_HADITHS_COLLECTION) {
        if ((modeArg === 'tr' || modeArg === 'both') && h.translationTr?.trim()) {
          pushJob(h.id, 'tr', h.translationTr);
        }
        if ((modeArg === 'ar' || modeArg === 'both') && h.arabicText?.trim()) {
          pushJob(h.id, 'ar', h.arabicText);
        }
      }
    }
  }

  // Scope: duas-tr veya duas-ar (311 benzersiz dua, günlük vakit duaları öncelikli)
  if (scopeArg === 'all' || scopeArg === 'duas-tr' || scopeArg === 'duas-ar') {
    const priorityIds = new Set<string>();
    for (const slot of DAILY_TIME_SLOTS) {
      for (const id of slot.fixedSunnahIds) priorityIds.add(id);
    }
    const orderedDuas = [
      ...all.filter((d) => priorityIds.has(d.id)),
      ...all.filter((d) => !priorityIds.has(d.id)),
    ];
    for (const dua of orderedDuas) {
      if ((scopeArg === 'duas-tr' || (scopeArg === 'all' && (modeArg === 'tr' || modeArg === 'both'))) && dua.translation?.trim()) {
        pushJob(dua.id, 'tr', dua.translation);
      }
      if ((scopeArg === 'duas-ar' || (scopeArg === 'all' && (modeArg === 'ar' || modeArg === 'both'))) && dua.arabicText?.trim()) {
        pushJob(dua.id, 'ar', dua.arabicText);
      }
    }
  }

  return maxJobsArg > 0 ? jobs.slice(0, maxJobsArg) : jobs;
}

const FORBIDDEN_PROMPT_LEAK_PATTERNS = [
  /belgesel anlatıcı/i,
  /virgülde kısa/i,
  /noktada uzun durak/i,
  /İstanbul Türkçesi/i,
  /aşağıdaki .* seslendir/i,
  /speech_metadata/i,
  /systemInstruction/i,
];

function assertPureSpokenText(key: string, text: string) {
  for (const pat of FORBIDDEN_PROMPT_LEAK_PATTERNS) {
    if (pat.test(text)) {
      throw new Error(`🚨 GÜVENLİK ENGELİ: [${key}] içinde yasaklı stil/prompt ifadesi tespit edildi: ${pat}`);
    }
  }
}

async function submitBatch() {
  const jobs = buildTargetJobs();
  if (jobs.length === 0) {
    console.log(`✅ [${scopeArg}] Üretilecek kalan ses kaydı yok — tamamı zaten Ludo!`);
    return;
  }

  const lines: string[] = [];
  const logicalMap: BatchState['logicalJobs'] = {};
  let totalWords = 0;

  for (const job of jobs) {
    const chunks = splitIntoTtsChunks(job.text, 50, 70);
    totalWords += job.wordCount;
    logicalMap[job.key] = {
      profile: job.profile,
      id: job.id,
      lang: job.lang,
      dir: job.dir,
      wordCount: job.wordCount,
      partCount: chunks.length,
    };
    const targetVoice = job.lang === 'ar' ? arVoiceArg : voiceArg;
    for (let i = 0; i < chunks.length; i++) {
      const partText = chunks[i];
      assertPureSpokenText(`${job.key}#${i}`, partText);
      const reqObj = {
        key: `${job.key}__part_${i}_of_${chunks.length}`,
        request: {
          contents: [{ parts: [{ text: partText }] }],
          generationConfig: {
            responseModalities: ['AUDIO'],
            speechConfig: {
              voiceConfig: {
                prebuiltVoiceConfig: {
                  voiceName: targetVoice,
                },
              },
            },
          },
        },
      };
      lines.push(JSON.stringify(reqObj));
    }
  }

  console.log(
    `📦 [${scopeArg}] Batch hazır: ${jobs.length} ses dosyası (${lines.length} TTS parçası, ~${totalWords} kelime), model=${modelArg}, voice=${voiceArg}`
  );
  console.log(`🔒 Güvenlik kontrolü geçti: 0 stil/prompt sızıntısı, %100 saf metin.`);

  if (doDryRun) {
    console.log('🧪 --dry-run aktif, API isteği gönderilmedi.');
    return;
  }

  const tag = isTestMini ? 'mini-test' : scopeArg;
  const displayName = `nuru-dua-ludo-${tag}-${Date.now()}`;
  const tmpJsonl = path.join(os.tmpdir(), `${displayName}.jsonl`);
  fs.writeFileSync(tmpJsonl, lines.join('\n') + '\n', 'utf8');

  const uploaded = await ai.files.upload({
    file: tmpJsonl,
    config: {
      mimeType: 'application/jsonl',
      displayName: `${displayName}-input`,
    },
  });
  try {
    fs.unlinkSync(tmpJsonl);
  } catch {}

  if (!uploaded.name) throw new Error('JSONL dosyası yüklenemedi.');
  console.log(`☁️ [${scopeArg}] JSONL yüklendi: ${uploaded.name}`);

  const batchJob = await ai.batches.create({
    model: modelArg,
    src: { fileName: uploaded.name },
    config: { displayName },
  });

  if (!batchJob.name) throw new Error('Batch işi oluşturulamadı.');

  const state: BatchState = {
    jobName: batchJob.name,
    scope: scopeArg,
    model: modelArg,
    createdAt: new Date().toISOString(),
    displayName,
    totalRequests: lines.length,
    logicalJobs: logicalMap,
  };
  fs.writeFileSync(BATCH_STATE_PATH, JSON.stringify(state, null, 2) + '\n', 'utf8');

  console.log(`🚀 [${scopeArg}] Batch işi başlatıldı!`);
  console.log(`   Job Name : ${batchJob.name}`);
  console.log(`   Durum    : ${batchJob.state}`);
  console.log(`   Hedef    : ${jobs.length} ses dosyası (${lines.length} parça)`);
}

async function checkStatus(): Promise<{ state: BatchState; job: any }> {
  if (!fs.existsSync(BATCH_STATE_PATH)) {
    throw new Error(`Aktif batch durumu bulunamadı (${BATCH_STATE_PATH} yok).`);
  }
  const state: BatchState = JSON.parse(fs.readFileSync(BATCH_STATE_PATH, 'utf8'));
  const job = await ai.batches.get({ name: state.jobName });
  console.log(`📊 [${state.scope}] Durum: ${job.state} | Job: ${state.jobName} | Parça: ${state.totalRequests}`);
  if (job.error) console.log('❌ Hata:', JSON.stringify(job.error));
  return { state, job };
}

async function collectBatch() {
  const { state, job } = await checkStatus();
  const st = String(job.state || '');
  if (st !== 'JOB_STATE_SUCCEEDED') {
    return false;
  }

  const tmpOutJsonl = path.join(os.tmpdir(), `nuru_batch_out_${state.scope}_${Date.now()}.jsonl`);
  const destFileName = job?.dest?.fileName;
  if (destFileName) {
    console.log(`⬇️ [${state.scope}] Çıktı dosyası akışla (stream) indiriliyor: ${destFileName}`);
    const url = `https://generativelanguage.googleapis.com/download/v1beta/${destFileName}:download?alt=media`;
    const resp = await fetch(url, { headers: { 'x-goog-api-key': apiKey! } });
    if (!resp.ok || !resp.body) {
      throw new Error(`Çıktı indirilemedi (${resp.status}): ${await resp.text()}`);
    }
    await pipeline(Readable.fromWeb(resp.body as any), fs.createWriteStream(tmpOutJsonl));
  } else if (Array.isArray(job?.dest?.inlinedResponses)) {
    fs.writeFileSync(
      tmpOutJsonl,
      job.dest.inlinedResponses.map((r: any) => JSON.stringify(r)).join('\n') + '\n',
      'utf8'
    );
  } else {
    throw new Error('Batch çıktısında dest.fileName veya inlinedResponses bulunamadı.');
  }

  // Çok parçalı işler için geçici parça deposu (tamamlanan her dosya diske yazılır yazılmaz bellekten silinir!)
  const partCache = new Map<string, Map<number, { pcm: Buffer; sampleRate: number }>>();
  const newlyCompleted: string[] = [];
  let savedCount = 0;
  let rejectedCount = 0;
  let parseErrors = 0;
  let lineCount = 0;

  const finalizeLogicalJob = (logicalKey: string, partMap: Map<number, { pcm: Buffer; sampleRate: number }>) => {
    const meta = state.logicalJobs[logicalKey];
    if (!meta) return;
    const pcmParts: Buffer[] = [];
    let sr = 24000;
    let totalPcmBytes = 0;

    for (let i = 0; i < meta.partCount; i++) {
      const item = partMap.get(i);
      if (!item) {
        rejectedCount++;
        return;
      }
      sr = item.sampleRate;
      const cleanChunk = polishSingleChunkPcm(item.pcm, sr);
      pcmParts.push(cleanChunk);
      totalPcmBytes += cleanChunk.length;
      if (i < meta.partCount - 1) {
        const pauseBuf = Buffer.alloc(Math.floor(sr * 0.35) * 2);
        pcmParts.push(pauseBuf);
        totalPcmBytes += pauseBuf.length;
      }
    }

    const durSec = totalPcmBytes / (sr * 2);
    const maxReasonableSec = Math.max(24, meta.wordCount * 2.6);
    if (durSec < 0.7 || durSec > maxReasonableSec) {
      console.warn(
        `🚨 SÜRE GÜVENLİK REDDİ: ${logicalKey} (${durSec.toFixed(1)}s, sınır 0.7s–${maxReasonableSec.toFixed(0)}s, ${meta.wordCount} kelime)`
      );
      rejectedCount++;
      return;
    }

    const wavBuf = pcmToWavBuffer(Buffer.concat(pcmParts), sr);
    saveAsM4aOrWav(wavBuf, path.join(meta.dir, meta.id));
    newlyCompleted.push(logicalKey);
    savedCount++;
    if (savedCount <= 10 || savedCount % 25 === 0) {
      console.log(`✅ [${state.scope} • ${savedCount}] ${logicalKey} (${durSec.toFixed(1)}s)`);
    }
  };

  try {
    const rl = readline.createInterface({
      input: fs.createReadStream(tmpOutJsonl, { encoding: 'utf8' }),
      crlfDelay: Infinity,
    });

    for await (const line of rl) {
      if (!line.trim()) continue;
      lineCount++;
      let obj: any;
      try {
        obj = JSON.parse(line);
      } catch {
        parseErrors++;
        continue;
      }
      const key = String(obj?.key || '');
      const m = key.match(/^(.+)__part_(\d+)_of_(\d+)$/);
      if (!m) {
        parseErrors++;
        continue;
      }
      const logicalKey = m[1];
      const partIdx = Number(m[2]);
      const meta = state.logicalJobs[logicalKey];
      if (!meta) continue;

      const part = obj?.response?.candidates?.[0]?.content?.parts?.find((p: any) => p?.inlineData?.data);
      const b64: string | undefined = part?.inlineData?.data;
      if (!b64) {
        console.warn(`⚠️ Boş ses yanıtı: ${key}`, obj?.error?.message || '');
        parseErrors++;
        continue;
      }
      const mimeIn = String(part?.inlineData?.mimeType || 'audio/L16;codec=pcm;rate=24000');
      const rawBuf = Buffer.from(b64, 'base64');
      const rateMatch = mimeIn.match(/rate=(\d+)/i);
      const isWav = rawBuf.length > 44 && rawBuf.subarray(0, 4).toString('ascii') === 'RIFF';
      const sampleRate = rateMatch ? Number(rateMatch[1]) : isWav ? rawBuf.readUInt32LE(24) || 24000 : 24000;
      const pcm = isWav ? rawBuf.subarray(44) : rawBuf;

      let partMap = partCache.get(logicalKey);
      if (!partMap) {
        partMap = new Map();
        partCache.set(logicalKey, partMap);
      }
      partMap.set(partIdx, { pcm, sampleRate });

      // Tüm parçalar geldiği anda anında birleştirip diske kaydet ve bellekten sil!
      if (partMap.size === meta.partCount) {
        finalizeLogicalJob(logicalKey, partMap);
        partCache.delete(logicalKey);
      }
    }
  } finally {
    try {
      fs.unlinkSync(tmpOutJsonl);
    } catch {}
  }

  // Eksik parça kalanlar varsa raporla
  for (const [k, pm] of partCache.entries()) {
    const meta = state.logicalJobs[k];
    console.warn(`⚠️ Eksik parça: ${k} (${pm.size}/${meta?.partCount || '?'})`);
    rejectedCount++;
  }

  const totalLudo = mergeAndSaveLudoDoneSet(newlyCompleted);
  updateHumanAudioManifest();
  console.log(
    `\n🎉 [${state.scope}] Batch tamamlandı! Satır: ${lineCount} | Kaydedilen: ${savedCount} | Reddedilen/Eksik: ${rejectedCount} | Parse hatası: ${parseErrors} | Toplam Ludo: ${totalLudo}`
  );
  return true;
}

async function watchBatch() {
  while (true) {
    const done = await collectBatch();
    if (done) break;
    const { job } = await checkStatus();
    const st = String(job.state || '');
    if (st === 'JOB_STATE_FAILED' || st === 'JOB_STATE_CANCELLED' || st === 'JOB_STATE_EXPIRED') {
      throw new Error(`Batch başarısız sonlandı: ${st}`);
    }
    await new Promise((r) => setTimeout(r, 20000));
  }
}

async function main() {
  if (doSubmit) {
    await submitBatch();
    if (doWatch && !doDryRun) await watchBatch();
    return;
  }
  if (doWatch) {
    await watchBatch();
    return;
  }
  if (doCollect) {
    await collectBatch();
    return;
  }
  if (doStatus) {
    await checkStatus();
    return;
  }
  console.log('Kullanım: --submit --scope=stories-hadiths|duas-tr|duas-ar|all [--dry-run] [--watch] | --status | --collect');
}

main().catch((err) => {
  console.error('❌ Batch hatası:', err?.message || err);
  process.exit(1);
});
