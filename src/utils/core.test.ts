import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {
  BUNDLED_HUMAN_AUDIO_KEYS,
  isValidAudioResponse,
  resolvePublicAssetUrl,
} from './audioEngine';
import { ADHAN_TRACKS, WORLD_CITIES, activeAdhanId, availablePrayerTracks } from '../data/adhanData';
import { sacredDays } from '../data/calendarData';
import { WORK_ALARM_TONES, haversineDistanceKm, loadEzanSharedSettings } from './ezanSettings';
import { calculatePrayerStreak } from './ibadetTracker';
import { parseBackupPayload } from './backupRestore';
import { buildUnifiedDeduplicatedCatalog, composeOfflineCustomDuaCard, normalizeArabicKey, smartSearchUnifiedDuas } from './duaHub';
import { allProphetDuasCatalog } from '../data/allProphetDuasData';
import { greatImamsDuasCatalog } from '../data/greatImamsDuasData';
import { quranDuasCatalog } from '../data/quranDuasData';
import { getLocalizedSurahName, QURAN_SURAHS_114 } from '../data/quranSurahMeta';
import { DEFAULT_OFFSETS } from './prayerParams';
import { hadithDuasCatalog } from '../data/hadithDuasData';
import { kutubSitteDuasCatalog } from '../data/kutubSitteDuasData';
import { createNativePrayerEvents, formatWidgetHijri, readWidgetQuote } from './nativePrayerAlarm';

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
  assert.equal(ADHAN_TRACKS.length, 6);
  assert.deepEqual([...new Set(ADHAN_TRACKS.map(t => t.countryCode))].sort(), ['EG', 'TR']);
  assert.deepEqual(fs.readdirSync('public/audio/adhan').filter(s => s.endsWith('.mp3')).sort(),
    ADHAN_TRACKS.map(t => t.url.split('/').pop()).sort());
  assert.equal(activeAdhanId('removed-voice'), ADHAN_TRACKS[0].id);
  assert.deepEqual(availablePrayerTracks({fajr:'removed-voice', isha:ADHAN_TRACKS[2].id}), {isha:ADHAN_TRACKS[2].id});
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


test('Native schedule keeps five daily prayers across Toronto clock changes and uses bundled audio', () => {
  const city = WORLD_CITIES.find(c => c.id === 'ca-tor')!;
  const now = new Date('2026-03-07T00:00:00-05:00');
  const settings = {
    city, cfg: { ...loadEzanSharedSettings(city.recommendedMethod), soundMode: 'adhan' as const, bgNotificationsEnabled: true },
    offsets: DEFAULT_OFFSETS, track: 'retired-track', per: {},
    alerts: { fajr: true, dhuhr: true, asr: true, maghrib: true, isha: true },
  };
  const prayers = createNativePrayerEvents(now, settings, 3).filter(e => e.kind === 'prayer');
  assert.equal(prayers.length, 15);
  const formatter = new Intl.DateTimeFormat('en-CA', { timeZone: city.timeZone, day: '2-digit' });
  for (const day of ['07','08','09']) {
    assert.equal(prayers.filter(e => formatter.format(e.at) === day).length, 5);
  }
  prayers.forEach((e, i) => {
    assert.ok(e.at > (i ? prayers[i - 1].at : now.getTime()));
    assert.equal(e.mode, 'adhan');
    assert.ok(fs.existsSync(path.join('public', e.asset!)));
  });
  const muted = createNativePrayerEvents(now, {
    ...settings, cfg: { ...settings.cfg, soundMode: 'silent' },
    alerts: { ...settings.alerts, fajr: false },
  }, 1).filter(e => e.kind === 'prayer');
  assert.deepEqual(muted.map(e => e.at), prayers.slice(1, 5).map(e => e.at));
  assert.ok(muted.every(e => e.mode === 'silent'));
  assert.deepEqual(createNativePrayerEvents(now, {
    ...settings, cfg: { ...settings.cfg, bgNotificationsEnabled: false },
  }), []);
});

test('All 34 hadith cards have eight titles, meanings and explanations', () => {
  assert.equal(hadithDuasCatalog.length, 34);
  assert.equal(new Set(hadithDuasCatalog.map(row => row.id)).size, 34);
  for (const row of hadithDuasCatalog) {
    assert.ok(row.arabicText && row.transliteration && row.sourceHadith);
    for (const lang of ['tr','en','ar','de','fr','es','ru','ur'] as const) {
      for (const field of ['title','translation','virtueOrOccasion'] as const) {
        assert.ok(row[field][lang]?.trim(), [row.id, field, lang].join(' '));
      }
    }
  }
});

test('Kutub-i Sitte keeps 40 unique cards and all eight locales for ks-1 through ks-40', () => {
  assert.equal(kutubSitteDuasCatalog.length, 40);
  assert.equal(new Set(kutubSitteDuasCatalog.map(row => row.id)).size, 40);
  for (const [index, row] of kutubSitteDuasCatalog.entries()) {
    assert.equal(row.id, 'ks-' + (index + 1));
    assert.ok(row.arabicText && row.transliteration && row.reference && row.sourceBook);
    for (const lang of ['tr','en','ar','de','fr','es','ru','ur'] as const) {
      for (const field of ['title','translation','virtueOrContext'] as const) {
        assert.ok(row[field][lang]?.trim(), [row.id, field, lang].join(' '));
      }
    }
  }
});

test('42 Quran, 48 prophet and 30 imam cards have all eight localized fields', () => {
  const ids = new Set<string>();
  for (const [catalog, count] of [[quranDuasCatalog, 42], [allProphetDuasCatalog, 48], [greatImamsDuasCatalog, 30]] as const) {
    assert.equal(catalog.length, count);
    for (const row of catalog) {
      assert.ok(row.id && !ids.has(row.id), row.id);
      ids.add(row.id);
      const note = 'lesson' in row ? row.lesson : 'context' in row ? row.context : row.reflection;
      const source = 'authorOrSource' in row ? row.authorOrSource : row.surahAyah;
      assert.ok(row.arabicText && row.transliteration && source, row.id);
      for (const lang of ['tr','en','ar','de','fr','es','ru','ur'] as const) {
        assert.ok([row.title, row.translation, note].every(field => field[lang]?.trim()), row.id + ' ' + lang);
      }
    }
  }
});

test('Library finds alternate titles and preserves different endings without duplicate results', () => {
  for (const lang of ['tr','en','ar','de','fr','es','ru','ur'] as const) {
    const { rawById } = buildUnifiedDeduplicatedCatalog(lang);
    const catalog = Object.values(rawById);
    for (const id of ['qd-3', 'qd-14', 'qd-47', 'imam-ibnabbas-1']) {
      const row = rawById[id];
      const matches = smartSearchUnifiedDuas(catalog, row.title);
      assert.ok(matches.some(m => m.title === row.title && m.arabicText === row.arabicText), lang + ' ' + id);
      assert.equal(matches.filter(m => normalizeArabicKey(m.arabicText) === normalizeArabicKey(row.arabicText)).length, 1);
    }
    const quran = smartSearchUnifiedDuas(catalog, '', 'quran');
    assert.ok(quran.every(m => m.sourceKind === 'quran'));
    assert.ok(['qd-47', 'qd-50'].every(id => quran.some(m => m.id === id)));
  }
});

import { androidUpdate, latestAndroidRelease, RELEASES_PAGE } from './androidUpdate';

function androidRelease(build: number) {
  const tag = 'android-v1.3.24-b' + build;
  const name = 'Nur-u-Dua-v1.3.24-b' + build + '.apk';
  return { draft: false, tag_name: tag, assets: [{
    state: 'uploaded', size: 177000000, name,
    browser_download_url: RELEASES_PAGE + '/download/' + tag + '/' + name,
  }] };
}

test('Android settings select the newest published build even if the version name is unchanged', () => {
  const data = [androidRelease(51), androidRelease(54), androidRelease(52)];
  assert.equal(androidUpdate(data, 53)?.build, 54);
  assert.equal(androidUpdate(data, 54), null);
  assert.equal(androidUpdate(data, 55), null);
  assert.equal(androidUpdate(data, 53)?.url, data[1].assets[0].browser_download_url);
});

test('Missing releases, drafts, non-Android tags and untrusted URLs are never updates', () => {
  const draft = {...androidRelease(55), draft: true};
  const wrong = androidRelease(55);
  wrong.assets[0].browser_download_url = 'https://example.org/file.apk';
  const partial = androidRelease(56);
  partial.assets[0].state = 'starter';
  const other = {...androidRelease(99), tag_name: 'ios-v1.3.24-b99'};
  assert.equal(latestAndroidRelease([wrong, draft, partial, other]), null);
  assert.throws(() => androidUpdate([], 53));
  assert.throws(() => androidUpdate({message: 'error'}, 53));
});
import { languages as appLanguages } from '../data/translations';
import { applePrayerEvents, createWidgetEvents } from './nativePrayerAlarm';
import { appleText, appleQuote } from '../data/applePrayerText';

test('Localized cards keep titles, meanings, source notes and repetition instructions in all selectable languages', () => {
  const catalog=buildUnifiedDeduplicatedCatalog('tr');
  assert.equal(catalog.all.length,311);
  assert.equal(Object.keys(catalog.rawById).length,370);
  for (const {code} of appLanguages) {
    const current=buildUnifiedDeduplicatedCatalog(code);
    assert.deepEqual(current.all.map(card => card.id), catalog.all.map(card => card.id));
    for (const ref of Object.values(catalog.rawById)) {
      const card=current.rawById[ref.id];
      assert.equal(card.arabicText,ref.arabicText,ref.id);
      for (const field of ['title','translation','note','repeatSuggestion'] as const) {
        if (!ref[field]) continue;
        const value = card[field]?.trim();
        const description = [code,ref.id,field].join('/');
        assert.ok(value && !/undefined|\[object Object\]|^@\d+|\uFFFD/.test(value),description);
        if (code !== 'tr') assert.notEqual(value,ref[field]?.trim(),description);
        if (field==='title' || field==='translation') {
          if (code==='ar' || code==='ur') assert.match(value,/\p{Script=Arabic}/u,description);
          if (code==='ru') assert.match(value,/\p{Script=Cyrillic}/u,description);
        }
      }
    }
  }
});

test('iOS schedules the correct city and translated prayer, keeping inactive and muted preferences', () => {
  const instant=new Date('2026-11-01T04:00:00Z');
  for(const id of ['ca-tor','ca-van']){
    const city=WORLD_CITIES.find(c=>c.id===id)!;
    const s={city, cfg:{...loadEzanSharedSettings(city.recommendedMethod),bgNotificationsEnabled:true, preAlertMin:0, kerahetAlert:false, soundMode:'adhan' as const},
      offsets:DEFAULT_OFFSETS,track: ADHAN_TRACKS[0].id, per:{}, alerts:{fajr:true,dhuhr:true,asr:true,maghrib:true,isha:true}};
    const base=applePrayerEvents(instant,s,'tr');
    assert.equal(base.length,64);
    for(const {code} of appLanguages){
      const events=applePrayerEvents(instant,s,code);
      const widget=createWidgetEvents(instant,s,code,14,true);
      assert.equal(widget.length,84);
      assert.deepEqual(events.map(e=>e.at),base.map(e=>e.at));
      for (const event of events) {
        assert.equal(event.kind,'prayer');
        assert.ok(event.title.endsWith(city.name) && event.body.includes(appleText(code).prayer));
        assert.ok(widget.some(w=>w.at===event.at&&event.title.startsWith(w.label)), event.title);
        assert.ok(event.mode==='adhan' && fs.existsSync(path.join('public',event.asset!)));
      }
      for (let i=0;i<7;i++) assert.ok(appleQuote(code,i).text.length>3);
    }
    assert.deepEqual(applePrayerEvents(instant,{...s,cfg:{...s.cfg,bgNotificationsEnabled:false}},'tr'),[]);
    assert.ok(applePrayerEvents(instant,{...s,cfg:{...s.cfg,soundMode:'silent'}},'en').every(e=>e.mode==='silent'));
  }
});

import { esmaulHusnaData } from '../data/esmaData';
import { prayerHomeText } from '../data/prayerHomeText';

test('99 names have localized meanings and each language has ten distinct search topics', () => {
  assert.equal(esmaulHusnaData.length, 99);
  for (const { code } of appLanguages) {
    const topics = prayerHomeText(code).topics.split(',');
    assert.equal(new Set(topics).size, 10);
    assert.ok(topics.every(s => s.trim() !== ''));
    for (const item of esmaulHusnaData) {
      for (const field of [item.meaning, item.virtue]) {
        assert.ok(field[code]?.trim(), code + ' ' + item.name);
        if (code !== 'tr') assert.notEqual(field[code], field.tr);
      }
    }
  }
});

test('iOS keeps a week of main alerts, merges overlapping reminders and respects silent mode', () => {
  const now = new Date('2026-12-12T09:00:00Z');
  const city = WORLD_CITIES.find(c=>c.id==='ca-tor')!;
  const cfg = {...loadEzanSharedSettings(city.recommendedMethod),bgNotificationsEnabled:true,
    preAlertMin:45,kerahetAlert:true,soundMode:'adhan' as const};
  const s={city,cfg,offsets:DEFAULT_OFFSETS,track:ADHAN_TRACKS[0].id,per:{},
    alerts:{fajr:true,dhuhr:true,asr:true,maghrib:true,isha:true}};
  const main = createNativePrayerEvents(now,s,7).filter(e=>e.kind==='prayer');
  for(const {code} of appLanguages) {
    const events=applePrayerEvents(now,s,code).slice(0,63);
    assert.equal(events.length,63);
    assert.equal(new Set(events.map(e=>e.at)).size,events.length);
    for (const e of main) assert.ok(events.some(r=>e.at===r.at && r.kind==='prayer' && r.mode==='adhan'));
    assert.ok(events.some(r=>r.kind==='reminder' && r.mode==='chime'));
    assert.ok(events.some(r=>r.kind==='reminder' && r.mode==='silent'));
    const preDhuhr=events.find(r=>r.at===main[1].at-45*60000)!;
    assert.equal(preDhuhr.mode,'chime');
    assert.ok(preDhuhr.body.includes(prayerHomeText(code).karahat));
    assert.ok(applePrayerEvents(now,{...s,cfg:{...cfg,soundMode:'silent'}},code).every(r=>r.mode==='silent'));
    assert.ok(!applePrayerEvents(now,{...s,cfg:{...cfg,bgNotificationsEnabled:false}},code).length);
  }
});

import { HANEFI_GUIDE_SECTIONS, APP_ETHICS_PRINCIPLES } from '../data/rehberDuasData';
import { CALC_METHODS, HIGH_LAT_OPTIONS, MADHHAB_OPTIONS, EZAN_ADABI_NOTES } from '../data/adhanData';
import { APP_THEMES } from '../data/themesData';
import { prayerSettings, localizedOptions } from '../data/prayerSettings';

test('every guide step, source, rule and adhan etiquette entry has its own translation', () => {
  for (const {code} of appLanguages) {
    if (code === 'tr') continue;
    const p = prayerSettings(code);
    for (const [source,translated] of [
      [APP_ETHICS_PRINCIPLES.sources,p.references], [APP_ETHICS_PRINCIPLES.aiRules,p.principles],
      [APP_ETHICS_PRINCIPLES.neverDo,p.avoid], [EZAN_ADABI_NOTES,p.etiquette],
      ...HANEFI_GUIDE_SECTIONS.map(g => [g.details,p.sections[g.id as keyof typeof p.sections]])
    ]) {
      assert.equal(translated.length, source.length, code);
      translated.forEach((value,i) => {
        assert.ok(value.trim().length > 0);
        assert.notEqual(value,source[i]);
        if (code==='ar' || code==='ur') assert.match(value,/\p{Script=Arabic}/u);
        if (code==='ru') assert.match(value,/\p{Script=Cyrillic}/u);
      });
    }
    assert.equal(Object.values(p.sections).flat().length,30);
  }
});

test('localized selectors preserve the identities of all recordings, tones and calculation methods', () => {
  for (const {code} of appLanguages) {
    const p = prayerSettings(code);
    const o = localizedOptions(code);
    assert.equal(p.themes.length, APP_THEMES.length);
    assert.equal(p.subtitles.length, APP_THEMES.length);
    assert.equal(p.toneNames.length,WORK_ALARM_TONES.length);
    assert.equal(p.styles.length,ADHAN_TRACKS.length);
    for (const t of ADHAN_TRACKS) {
      const a=o.track(t);
      assert.equal(a.id,t.id);
      assert.equal(a.url,t.url);
      assert.ok(a.muezzin && a.style && a.location);
      if (code!=='tr') assert.notEqual(a.style,t.style);
    }
    for (const t of WORK_ALARM_TONES) {
      const a=o.tone(t);
      assert.equal(a.id,t.id);
      assert.ok(a.name && a.desc);
      if (code!=='tr') assert.notEqual(a.desc,t.desc);
    }
    for (const m of CALC_METHODS) assert.ok(o.method(m) && o.methodNote(m.id));
    for (const m of MADHHAB_OPTIONS) assert.ok(o.asr(m).detail);
    for (const m of HIGH_LAT_OPTIONS) assert.ok(o.high(m));
    for (const city of WORLD_CITIES) assert.ok(o.cityLabel(city) && !o.cityLabel(city).includes('undefined'));
  }
});
