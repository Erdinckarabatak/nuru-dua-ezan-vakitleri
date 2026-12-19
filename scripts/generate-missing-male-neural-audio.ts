/**
 * Eksik kalan tüm Dua (TR + AR) ve 24 Kur'an Kıssası seslerini %100 erkek nöral sesle
 * (tr-TR-AhmetNeural & ar-SA-HamedNeural) tamamlar ve pregeneratedAudioIds.ts manifestini günceller.
 */
import fs from 'node:fs';
import path from 'node:path';
import { MsEdgeTTS, OUTPUT_FORMAT } from 'msedge-tts';
import { buildUnifiedDeduplicatedCatalog } from '../src/utils/duaHub';
import { QURAN_STORIES } from '../src/data/quranStoriesData';
import { BUNDLED_HUMAN_AUDIO_KEYS } from '../src/data/generatedHumanAudioIds';

const ROOT = process.cwd();
const DIR_TR = path.join(ROOT, 'public', 'audio', 'tr');
const DIR_AR = path.join(ROOT, 'public', 'audio', 'ar');
fs.mkdirSync(DIR_TR, { recursive: true });
fs.mkdirSync(DIR_AR, { recursive: true });

async function synthEdge(text: string, lang: 'tr' | 'ar'): Promise<Buffer> {
  const voice = lang === 'ar' ? 'ar-SA-HamedNeural' : 'tr-TR-AhmetNeural';
  const cleaned = text.replace(/[•۝]/g, ', ').replace(/\s+/g, ' ').trim();
  const tts = new MsEdgeTTS();
  try {
    await tts.setMetadata(voice, OUTPUT_FORMAT.AUDIO_24KHZ_48KBITRATE_MONO_MP3);
    const { audioStream } = tts.toStream(cleaned, {
      rate: lang === 'ar' ? '-10%' : '-8%',
      pitch: '-2Hz',
    });
    const chunks: Buffer[] = [];
    await new Promise<void>((resolve, reject) => {
      const timer = setTimeout(() => reject(new Error('Edge TTS timeout')), 75000);
      audioStream.on('data', (c: Buffer) => chunks.push(Buffer.from(c)));
      audioStream.on('end', () => {
        clearTimeout(timer);
        resolve();
      });
      audioStream.on('error', (err: Error) => {
        clearTimeout(timer);
        reject(err);
      });
    });
    const buf = Buffer.concat(chunks);
    if (buf.length < 512) throw new Error('Boş ses döndü');
    return buf;
  } finally {
    try {
      tts.close();
    } catch {}
  }
}

function updatePregeneratedManifest() {
  const arIds = fs
    .readdirSync(DIR_AR)
    .filter((f) => f.endsWith('.mp3'))
    .map((f) => f.slice(0, -4))
    .sort();
  const trIds = fs
    .readdirSync(DIR_TR)
    .filter((f) => f.endsWith('.mp3'))
    .map((f) => f.slice(0, -4))
    .sort();

  const out = [
    '// Otomatik oluşturulmuş doğrulanmış yerel MP3 manifesti (Sıfır robot sesi, %100 doğal erkek hatip sesleri)',
    'export const PREGENERATED_AR_IDS = new Set<string>([',
    ...arIds.map((id) => `  ${JSON.stringify(id)},`),
    ']);',
    '',
    'export const PREGENERATED_TR_IDS = new Set<string>([',
    ...trIds.map((id) => `  ${JSON.stringify(id)},`),
    ']);',
    '',
  ].join('\n');

  fs.writeFileSync(path.join(ROOT, 'src', 'data', 'pregeneratedAudioIds.ts'), out, 'utf8');
  console.log(`📝 Manifest güncellendi: ${arIds.length} AR + ${trIds.length} TR yerel erkek ses.`);
}

async function main() {
  const { all } = buildUnifiedDeduplicatedCatalog('tr');
  type Job = { id: string; lang: 'tr' | 'ar'; text: string; outPath: string };
  const jobs: Job[] = [];

  for (const d of all) {
    if (d.translation?.trim()) {
      const outPath = path.join(DIR_TR, `${d.id}.mp3`);
      if (!BUNDLED_HUMAN_AUDIO_KEYS.has(`tr-human-vakur/${d.id}`) && !fs.existsSync(outPath)) {
        jobs.push({ id: d.id, lang: 'tr', text: d.translation, outPath });
      }
    }
    if (d.arabicText?.trim()) {
      const outPath = path.join(DIR_AR, `${d.id}.mp3`);
      if (!BUNDLED_HUMAN_AUDIO_KEYS.has(`ar-human-vakur/${d.id}`) && !fs.existsSync(outPath)) {
        jobs.push({ id: d.id, lang: 'ar', text: d.arabicText, outPath });
      }
    }
  }

  // 24 Kur'an Kıssası + Kıssa Duaları (AR & TR)
  for (const story of QURAN_STORIES) {
    const storyId = `story-tr-${story.id}`;
    const storyPath = path.join(DIR_TR, `${storyId}.mp3`);
    if (!fs.existsSync(storyPath)) {
      jobs.push({
        id: storyId,
        lang: 'tr',
        text: `${story.title}. ${story.narrative.join(' ')}`,
        outPath: storyPath,
      });
    }
    if (story.storyDua?.arabicText?.trim()) {
      const arId = `story-dua-ar-${story.id}`;
      const arPath = path.join(DIR_AR, `${arId}.mp3`);
      if (!fs.existsSync(arPath)) {
        jobs.push({ id: arId, lang: 'ar', text: story.storyDua.arabicText, outPath: arPath });
      }
    }
    if (story.storyDua?.translation?.trim()) {
      const trId = `story-dua-tr-${story.id}`;
      const trPath = path.join(DIR_TR, `${trId}.mp3`);
      if (!fs.existsSync(trPath)) {
        jobs.push({ id: trId, lang: 'tr', text: story.storyDua.translation, outPath: trPath });
      }
    }
  }

  console.log(`🎙️ Üretilecek eksik erkek nöral ses sayısı: ${jobs.length}`);
  let idx = 0;
  let okCount = 0;
  let failCount = 0;

  async function worker() {
    while (idx < jobs.length) {
      const job = jobs[idx++];
      for (let attempt = 1; attempt <= 3; attempt++) {
        try {
          const buf = await synthEdge(job.text, job.lang);
          fs.writeFileSync(job.outPath, buf);
          okCount++;
          if (okCount % 10 === 0 || okCount === jobs.length) {
            console.log(`✅ ${okCount}/${jobs.length} tamamlandı (${failCount} hata) — son: [${job.lang.toUpperCase()}] ${job.id}`);
          }
          break;
        } catch (err: any) {
          if (attempt === 3) {
            failCount++;
            console.warn(`❌ [${job.lang}] ${job.id}: ${err?.message || err}`);
          } else {
            await new Promise((r) => setTimeout(r, 1200 * attempt));
          }
        }
      }
    }
  }

  await Promise.all(Array.from({ length: 4 }, () => worker()));
  updatePregeneratedManifest();
  console.log(`🎉 Tamamlandı! Yeni üretilen: ${okCount}, Hata: ${failCount}`);
}

main().catch((err) => {
  console.error('❌ Kritik hata:', err);
  process.exit(1);
});
