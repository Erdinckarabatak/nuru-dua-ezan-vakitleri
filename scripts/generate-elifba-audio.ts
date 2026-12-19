/**
 * Generates 100% male teacher (ar-SA-HamedNeural) offline MP3 clips for the
 * 28 Elif-Ba Arabic letters and their 3 core hareke forms (Üstün/Esre/Ötre).
 * Zero female voices. Idempotent: skips files that already exist and are > 1KB.
 */
import fs from 'node:fs';
import path from 'node:path';
import { MsEdgeTTS, OUTPUT_FORMAT } from 'msedge-tts';

const OUT_DIR = path.join(process.cwd(), 'public', 'audio', 'elifba');
fs.mkdirSync(OUT_DIR, { recursive: true });

interface LetterSpec {
  id: string;
  char: string;
  spokenName: string;
  fatha: string;
  kasra: string;
  damma: string;
}

const LETTERS: LetterSpec[] = [
  { id: '01_elif', char: 'ا', spokenName: 'أَلِف', fatha: 'أَ', kasra: 'إِ', damma: 'أُ' },
  { id: '02_be', char: 'ب', spokenName: 'بَاء', fatha: 'بَ', kasra: 'بِ', damma: 'بُ' },
  { id: '03_te', char: 'ت', spokenName: 'تَاء', fatha: 'تَ', kasra: 'تِ', damma: 'تُ' },
  { id: '04_se', char: 'ث', spokenName: 'ثَاء', fatha: 'ثَ', kasra: 'ثِ', damma: 'ثُ' },
  { id: '05_cim', char: 'ج', spokenName: 'جِيم', fatha: 'جَ', kasra: 'جِ', damma: 'جُ' },
  { id: '06_ha', char: 'ح', spokenName: 'حَاء', fatha: 'حَ', kasra: 'حِ', damma: 'حُ' },
  { id: '07_hha', char: 'خ', spokenName: 'خَاء', fatha: 'خَ', kasra: 'خِ', damma: 'خُ' },
  { id: '08_dal', char: 'د', spokenName: 'دَال', fatha: 'دَ', kasra: 'دِ', damma: 'دُ' },
  { id: '09_zel', char: 'ذ', spokenName: 'ذَال', fatha: 'ذَ', kasra: 'ذِ', damma: 'ذُ' },
  { id: '10_ra', char: 'ر', spokenName: 'رَاء', fatha: 'رَ', kasra: 'رِ', damma: 'رُ' },
  { id: '11_ze', char: 'ز', spokenName: 'زَاي', fatha: 'زَ', kasra: 'زِ', damma: 'زُ' },
  { id: '12_sin', char: 'س', spokenName: 'سِين', fatha: 'سَ', kasra: 'سِ', damma: 'سُ' },
  { id: '13_sin2', char: 'ش', spokenName: 'شِين', fatha: 'شَ', kasra: 'شِ', damma: 'شُ' },
  { id: '14_sad', char: 'ص', spokenName: 'صَاد', fatha: 'صَ', kasra: 'صِ', damma: 'صُ' },
  { id: '15_dad', char: 'ض', spokenName: 'ضَاد', fatha: 'ضَ', kasra: 'ضِ', damma: 'ضُ' },
  { id: '16_ti', char: 'ط', spokenName: 'طَاء', fatha: 'طَ', kasra: 'طِ', damma: 'طُ' },
  { id: '17_zi', char: 'ظ', spokenName: 'ظَاء', fatha: 'ظَ', kasra: 'ظِ', damma: 'ظُ' },
  { id: '18_ayn', char: 'ع', spokenName: 'عَيْن', fatha: 'عَ', kasra: 'عِ', damma: 'عُ' },
  { id: '19_gayn', char: 'غ', spokenName: 'غَيْن', fatha: 'غَ', kasra: 'غِ', damma: 'غُ' },
  { id: '20_fe', char: 'ف', spokenName: 'فَاء', fatha: 'فَ', kasra: 'فِ', damma: 'فُ' },
  { id: '21_kaf', char: 'ق', spokenName: 'قَاف', fatha: 'قَ', kasra: 'قِ', damma: 'قُ' },
  { id: '22_kef', char: 'ك', spokenName: 'كَاف', fatha: 'كَ', kasra: 'كِ', damma: 'كُ' },
  { id: '23_lam', char: 'ل', spokenName: 'لَام', fatha: 'لَ', kasra: 'لِ', damma: 'لُ' },
  { id: '24_mim', char: 'م', spokenName: 'مِيم', fatha: 'مَ', kasra: 'مِ', damma: 'مُ' },
  { id: '25_nun', char: 'ن', spokenName: 'نُون', fatha: 'نَ', kasra: 'نِ', damma: 'نُ' },
  { id: '26_vav', char: 'و', spokenName: 'وَاو', fatha: 'وَ', kasra: 'وِ', damma: 'وُ' },
  { id: '27_he', char: 'ه', spokenName: 'هَاء', fatha: 'هَ', kasra: 'هِ', damma: 'هُ' },
  { id: '28_ye', char: 'ي', spokenName: 'يَاء', fatha: 'يَ', kasra: 'يِ', damma: 'يُ' },
];

async function synthMaleArabic(text: string): Promise<Buffer> {
  const tts = new MsEdgeTTS();
  try {
    await tts.setMetadata('ar-SA-HamedNeural', OUTPUT_FORMAT.AUDIO_24KHZ_48KBITRATE_MONO_MP3);
    const { audioStream } = tts.toStream(text, { rate: '-22%', pitch: '-3Hz' });
    const chunks: Buffer[] = [];
    await new Promise<void>((resolve, reject) => {
      const timer = setTimeout(() => reject(new Error('TTS timeout')), 30000);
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
    return Buffer.concat(chunks);
  } finally {
    try {
      tts.close();
    } catch {
      // ignore close errors
    }
  }
}

async function generateFile(filename: string, spoken: string) {
  const target = path.join(OUT_DIR, filename);
  if (fs.existsSync(target) && fs.statSync(target).size > 1000) return 'skip';
  for (let attempt = 1; attempt <= 3; attempt++) {
    try {
      const buf = await synthMaleArabic(spoken);
      if (buf.length < 600) throw new Error(`Audio too small (${buf.length} bytes)`);
      fs.writeFileSync(target, buf);
      return 'ok';
    } catch (err) {
      if (attempt === 3) throw err;
      await new Promise((r) => setTimeout(r, 600 * attempt));
    }
  }
  return 'ok';
}

async function main() {
  const jobs: Array<{ file: string; text: string }> = [];
  for (const l of LETTERS) {
    jobs.push({ file: `${l.id}_name.mp3`, text: l.spokenName });
    jobs.push({ file: `${l.id}_fatha.mp3`, text: l.fatha });
    jobs.push({ file: `${l.id}_kasra.mp3`, text: l.kasra });
    jobs.push({ file: `${l.id}_damma.mp3`, text: l.damma });
  }

  let created = 0;
  let skipped = 0;
  const CONCURRENCY = 4;
  let idx = 0;

  async function worker() {
    while (idx < jobs.length) {
      const cur = jobs[idx++];
      const res = await generateFile(cur.file, cur.text);
      if (res === 'ok') created++;
      else skipped++;
    }
  }

  await Promise.all(Array.from({ length: CONCURRENCY }, () => worker()));
  const totalBytes = fs
    .readdirSync(OUT_DIR)
    .filter((f) => f.endsWith('.mp3'))
    .reduce((acc, f) => acc + fs.statSync(path.join(OUT_DIR, f)).size, 0);
  console.log(
    `Elif-Ba male audio ready: ${created} generated, ${skipped} skipped, ${jobs.length} total (${(
      totalBytes / 1024
    ).toFixed(1)} KB)`
  );
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
