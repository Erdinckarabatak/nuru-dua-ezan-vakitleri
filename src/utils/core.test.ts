import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {
  BUNDLED_HUMAN_AUDIO_KEYS,
  isValidAudioResponse,
  resolvePublicAssetUrl,
} from './audioEngine';
import { ADHAN_TRACKS } from '../data/adhanData';
import { sacredDays } from '../data/calendarData';
import { WORK_ALARM_TONES, haversineDistanceKm } from './ezanSettings';
import { calculatePrayerStreak } from './ibadetTracker';
import { parseBackupPayload } from './backupRestore';
import { composeOfflineCustomDuaCard } from './duaHub';
import { getLocalizedSurahName, QURAN_SURAHS_114 } from '../data/quranSurahMeta';
import { formatWidgetHijri, readWidgetQuote } from './nativePrayerAlarm';

test('BUNDLED_HUMAN_AUDIO_KEYS entries all exist on disk in public/audio/human', () => {
  const root = process.cwd();
  for (const key of BUNDLED_HUMAN_AUDIO_KEYS) {
    const filePath = path.join(root, 'public', 'audio', 'human', `${key}.m4a`);
    assert.equal(fs.existsSync(filePath), true, `Missing bundled human audio: ${filePath}`);
  }
});

test('isValidAudioResponse accepts audio MIME types and rejects HTML SPA fallback', () => {
  const audioRes = { ok: true, headers: new Headers({ 'content-type': 'audio/mpeg' }) };
  const octetRes = { ok: true, headers: new Headers({ 'content-type': 'application/octet-stream' }) };
  const htmlRes = { ok: true, headers: new Headers({ 'content-type': 'text/html; charset=utf-8' }) };
  const errRes = { ok: false, headers: new Headers({ 'content-type': 'audio/mpeg' }) };

  assert.equal(isValidAudioResponse(audioRes), true);
  assert.equal(isValidAudioResponse(octetRes), true);
  assert.equal(isValidAudioResponse(htmlRes), false);
  assert.equal(isValidAudioResponse(errRes), false);
});

test('resolvePublicAssetUrl normalizes leading slashes cleanly', () => {
  assert.equal(resolvePublicAssetUrl('audio/tr/test.mp3'), '/audio/tr/test.mp3');
  assert.equal(resolvePublicAssetUrl('/audio/tr/test.mp3'), '/audio/tr/test.mp3');
});

test('ADHAN_TRACKS all point to existing MP3 files in public/audio/adhan', () => {
  const root = process.cwd();
  assert.ok(ADHAN_TRACKS.length >= 8);
  for (const track of ADHAN_TRACKS) {
    const rel = track.url.replace(/^\/+/, '');
    const filePath = path.join(root, 'public', rel);
    assert.equal(fs.existsSync(filePath), true, `Missing adhan file: ${filePath}`);
  }
});

test('sacredDays covers 2026, 2027, and 2028 with valid ISO dates and unique IDs', () => {
  const years = new Set(sacredDays.map((d) => d.date.slice(0, 4)));
  assert.equal(years.has('2026'), true);
  assert.equal(years.has('2027'), true);
  assert.equal(years.has('2028'), true);

  const ids = new Set<string>();
  for (const day of sacredDays) {
    assert.match(day.date, /^\d{4}-\d{2}-\d{2}$/);
    assert.equal(ids.has(day.id), false, `Duplicate sacredDay id: ${day.id}`);
    ids.add(day.id);
  }
});

test('WORK_ALARM_TONES provides 6 unique workplace/kerahet alarm options', () => {
  assert.equal(WORK_ALARM_TONES.length, 6);
  const ids = new Set(WORK_ALARM_TONES.map((t) => t.id));
  assert.equal(ids.size, 6);
});

test('calculatePrayerStreak preserves streak across excused days', () => {
  const full = { sabah: true, ogle: true, ikindi: true, aksam: true, yatsi: true };
  const empty = { sabah: false, ogle: false, ikindi: false, aksam: false, yatsi: false };
  const logs = {
    '2026-12-05': { prayers: full, fasted: false },
    '2026-12-06': { prayers: empty, fasted: false, excused: true },
    '2026-12-07': { prayers: full, fasted: true },
  };
  assert.equal(calculatePrayerStreak(logs, '2026-12-07'), 3);
});

test('parseBackupPayload filters only nur_ / nuru_ keys and rejects invalid JSON', () => {
  const valid = JSON.stringify({
    app: 'Nur-u Dua',
    schemaVersion: 1,
    data: { nur_ezan_method: 'Turkey', malicious_key: 'ignore' },
  });
  const parsed = parseBackupPayload(valid);
  assert.deepEqual(parsed, { nur_ezan_method: 'Turkey' });
  assert.throws(() => parseBackupPayload('{}'));
});

test('haversineDistanceKm calculates realistic distance between Istanbul and Ankara', () => {
  const km = haversineDistanceKm(41.0082, 28.9784, 39.9334, 32.8597);
  assert.ok(km > 330 && km < 370, `Expected ~350km, got ${km}`);
});

test('composeOfflineCustomDuaCard generates topic-matched prayers for parents and Cuma', () => {
  const parents = composeOfflineCustomDuaCard('Annem ve babam için şifa ve hayırlı uzun ömür duası oluştur');
  assert.ok(parents.title.includes('Anne ve Baba'));
  assert.ok(parents.verifiedSource.includes('İsrâ'));
  const cuma = composeOfflineCustomDuaCard('Cuma mesajı ve duası yaz');
  assert.ok(cuma.title.includes('Cuma'));
  assert.ok(cuma.verifiedSource.includes('Ahzâb'));
});

test('getLocalizedSurahName returns international names for non-Turkish languages', () => {
  assert.equal(getLocalizedSurahName(QURAN_SURAHS_114[0], 'tr'), 'Fâtiha');
  assert.equal(getLocalizedSurahName(QURAN_SURAHS_114[0], 'es'), 'Al-Fatihah');
  assert.equal(getLocalizedSurahName(QURAN_SURAHS_114[1], 'en'), 'Al-Baqarah');
  assert.equal(getLocalizedSurahName(QURAN_SURAHS_114[0], 'ar'), 'الفاتحة');
});

test('widget helpers return valid Hijri string and daily quote fallback', () => {
  const sampleDate = new Date('2026-12-08T12:00:00Z');
  const hijri = formatWidgetHijri(sampleDate, 'tr', 'Europe/Istanbul');
  assert.ok(hijri.length > 4, `Expected Hijri date string, got "${hijri}"`);
  const quoteTr = readWidgetQuote('tr', sampleDate);
  assert.ok(quoteTr.arabic.length > 0 && quoteTr.text.length > 5 && quoteTr.source.length > 3);
  const quoteEn = readWidgetQuote('en', sampleDate);
  assert.ok(quoteEn.text.length > 5 && quoteEn.source.length > 3);
});
