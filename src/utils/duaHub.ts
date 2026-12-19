import { libraryLabel } from '../data/duaLibraryLabels';
import duaCardLocales from '../data/duaCardLocales.json';
import { getShareLabels } from '../data/shareMessages';
import { LanguageCode } from '../data/translations';
import { initialDuas } from '../data/duaData';
import { quranDuasCatalog } from '../data/quranDuasData';
import { hadithDuasCatalog } from '../data/hadithDuasData';
import { hisnDuasCatalog } from '../data/hisnData';
import { allProphetDuasCatalog } from '../data/allProphetDuasData';
import { greatImamsDuasCatalog } from '../data/greatImamsDuasData';
import { kutubSitteDuasCatalog, kutubSource } from '../data/kutubSitteDuasData';
import {
  CategorySlug,
  DUA_CATEGORIES_20,
  PERSONAL_DUA_TOPICS,
  SourceKind,
  VERIFIED_NEW_DUAS,
} from '../data/rehberDuasData';
import { HACET_DUAS_CATALOG, HACET_SYNONYMS, HacetTopicSlug } from '../data/hacetDuasData';
import { EXPANDED_CATEGORY_DUAS } from '../data/expandedCategoryDuasData';

export interface UnifiedDua {
  id: string;
  title: string;
  arabicText: string;
  transliteration: string;
  translation: string;
  source: string;
  sourceKind: SourceKind;
  note?: string;
  repeatSuggestion?: string;
  categories: CategorySlug[];
  hacetTags?: HacetTopicSlug[];
  isKids?: boolean;
}

// Arapça metni hareke, uzatma ve noktalama işaretlerinden arındırarak kesin tekrarsızlık anahtarı üretir
export function normalizeArabicKey(text: string): string {
  if (!text) return '';
  return text
    .replace(/[\u064B-\u065F\u0670\u06D6-\u06ED\u0640]/g, '') // hareke ve tatvil
    .replace(/[أإآٱ]/g, 'ا')
    .replace(/ى/g, 'ي')
    .replace(/ة/g, 'ه')
    .replace(/[^\u0621-\u064A]/g, '')
    .trim();
}

export function normalizeTurkish(text: string): string {
  return text
    .toLocaleLowerCase('tr-TR')
    .replace(/[âà]/g, 'a')
    .replace(/[îì]/g, 'i')
    .replace(/[ûù]/g, 'u')
    .replace(/['’`]/g, '');
}

function inferCategories(searchableText: string, explicit: CategorySlug[] = []): CategorySlug[] {
  const set = new Set<CategorySlug>(explicit);
  const norm = normalizeTurkish(searchableText);
  for (const cat of DUA_CATEGORIES_20) {
    if (cat.keywords.some((kw) => norm.includes(normalizeTurkish(kw)))) {
      set.add(cat.slug);
    }
  }
  return Array.from(set);
}

function pickLang(rec: Record<string, string> | undefined, lang: LanguageCode): string {
  if (!rec) return '';
  return rec[lang] || rec['tr'] || rec['en'] || Object.values(rec)[0] || '';
}

// Mevcut TÜM kataloglar + Yeni Doğrulanmış Rehber Dualarını TEKRARSIZ (deduplicated) olarak birleştirir.
// Hiçbir mevcut dua silinmez; aynı Arapça metne sahip mükerrer kayıtlar birleştirilmiş görünümde iki kez gösterilmez.
export function buildUnifiedDeduplicatedCatalog(lang: LanguageCode): {
  all: UnifiedDua[];
  byId: Record<string, UnifiedDua>;
  rawById: Record<string, UnifiedDua>;
} {
  const all: UnifiedDua[] = [];
  const byId: Record<string, UnifiedDua> = {};
  const rawById: Record<string, UnifiedDua> = {};
  const seenArabicKeys = new Set<string>();
  const seenTurkishTitles = new Set<string>();

  const locales: Record<string, Partial<Record<LanguageCode, Pick<UnifiedDua, 'title'|'translation'|'note'|'repeatSuggestion'>>>> = duaCardLocales;
  const register = (item: UnifiedDua) => {
    const localized = locales[item.id]?.[lang];
    if (localized) item = { ...item, ...localized };
    rawById[item.id] = item;

    const arKey = normalizeArabicKey(item.arabicText);
    const titleKey = normalizeTurkish(item.title);

    // Eğer Arapça metni (ilk 42 harfi) daha önce eklendiyse tekrar listeye alma, sadece id referansını koru
    const shortArKey = arKey.length >= 16 ? arKey.slice(0, 42) : arKey;
    if (shortArKey && seenArabicKeys.has(shortArKey)) {
      return;
    }
    if (!shortArKey && seenTurkishTitles.has(titleKey)) {
      return;
    }

    if (shortArKey) seenArabicKeys.add(shortArKey);
    if (titleKey) seenTurkishTitles.add(titleKey);

    all.push(item);
    byId[item.id] = item;
  };

  // 1. Önce Kur'an-ı Kerim duaları (en yüksek kaynak önceliği)
  for (const q of quranDuasCatalog) {
    const title = pickLang(q.title, lang);
    const translation = pickLang(q.translation, lang);
    const note = pickLang(q.reflection, lang);
    register({
      id: q.id,
      title,
      arabicText: q.arabicText,
      transliteration: q.transliteration,
      translation,
      source: q.surahAyah,
      sourceKind: 'quran',
      note: note || q.prophetOrContext,
      categories: inferCategories(`${q.title.tr} ${q.translation.tr} ${q.prophetOrContext} ${q.reflection.tr}`),
    });
  }

  // 2. Kütüb-i Sitte duaları
  for (const k of kutubSitteDuasCatalog) {
    const title = pickLang(k.title, lang);
    const translation = pickLang(k.translation, lang);
    const note = pickLang(k.virtueOrContext, lang);
    register({
      id: k.id,
      title,
      arabicText: k.arabicText,
      transliteration: k.transliteration,
      translation,
      source: kutubSource(k, lang),
      sourceKind: 'hadith',
      note,
      categories: inferCategories(`${k.title.tr} ${k.translation.tr} ${k.virtueOrContext.tr}`),
    });
  }

  // 3. Hadis duaları
  for (const h of hadithDuasCatalog) {
    const title = pickLang(h.title, lang);
    const translation = pickLang(h.translation, lang);
    const note = pickLang(h.virtueOrOccasion, lang);
    register({
      id: h.id,
      title,
      arabicText: h.arabicText,
      transliteration: h.transliteration,
      translation,
      source: h.sourceHadith,
      sourceKind: 'hadith',
      note,
      categories: inferCategories(`${h.title.tr} ${h.translation.tr} ${h.virtueOrOccasion.tr}`),
    });
  }

  // 4. Hısnü'l-Müslim zikirleri
  for (const hs of hisnDuasCatalog) {
    const title = pickLang(hs.title, lang);
    const translation = pickLang(hs.translation, lang);
    const note = pickLang(hs.occasion, lang);
    register({
      id: hs.id,
      title,
      arabicText: hs.arabicText,
      transliteration: hs.transliteration,
      translation,
      source: lang === 'tr' ? `Hısnü'l-Müslim • ${hs.category}` : libraryLabel(lang, "Hısnü'l-Müslim") + ' • ' + title,
      sourceKind: 'hadith',
      note,
      categories: inferCategories(`${hs.title.tr} ${hs.translation.tr} ${hs.category} ${hs.occasion.tr}`),
    });
  }

  // 5. Yeni doğrulanmış rehber duaları (Sabah/Akşam, Hanefi, el-Ezkâr, Sahabe, Çocuk)
  for (const v of VERIFIED_NEW_DUAS) {
    register({
      id: v.id,
      title: v.title,
      arabicText: v.arabicText,
      transliteration: v.transliteration,
      translation: v.translation,
      source: v.source,
      sourceKind: v.sourceKind,
      note: v.note,
      repeatSuggestion: v.repeatSuggestion,
      categories: inferCategories(`${v.title} ${v.translation} ${v.note || ''}`, v.categories),
      isKids: v.isKids,
    });
  }

  // 5b. Niyet & Hacet Rehberi — Kur'an, Hadis, Sahabe ve Büyük Âlimlerden 10 Temel Konu Arşivi
  for (const hc of HACET_DUAS_CATALOG) {
    register({
      id: hc.id,
      title: hc.title,
      arabicText: hc.arabicText,
      transliteration: hc.transliteration,
      translation: hc.translation,
      source: hc.source,
      sourceKind: hc.sourceKind,
      note: hc.note,
      repeatSuggestion: hc.repeatSuggestion,
      categories: inferCategories(`${hc.title} ${hc.translation} ${hc.note}`, hc.categories),
      hacetTags: hc.hacetTags,
    });
  }

  // 5c. Tüm 20 Kategoriyi Zenginleştiren Doğrulanmış Dua Arşivi (Hac/Umre, Vefat, Yolculuk, Evlat, Şifa, Ümmet, Aile)
  for (const ex of EXPANDED_CATEGORY_DUAS) {
    register({
      id: ex.id,
      title: ex.title,
      arabicText: ex.arabicText,
      transliteration: ex.transliteration,
      translation: ex.translation,
      source: ex.source,
      sourceKind: ex.sourceKind,
      note: ex.note,
      repeatSuggestion: ex.repeatSuggestion,
      categories: inferCategories(`${ex.title} ${ex.translation} ${ex.note}`, ex.categories),
    });
  }

  // 6. Büyük İmamlar, Mezhep İmamları & Sahabe Duaları
  for (const e of greatImamsDuasCatalog) {
    const title = pickLang(e.title, lang);
    const translation = pickLang(e.translation, lang);
    const note = pickLang(e.context, lang);
    register({
      id: e.id,
      title,
      arabicText: e.arabicText,
      transliteration: e.transliteration,
      translation,
      source: e.authorOrSource,
      sourceKind: 'sahaba',
      note,
      categories: inferCategories(`${e.title.tr} ${e.translation.tr} ${e.context.tr}`),
    });
  }

  // 7. Peygamber duaları
  for (const p of allProphetDuasCatalog) {
    const title = pickLang(p.title, lang);
    const translation = pickLang(p.translation, lang);
    const note = pickLang(p.lesson, lang);
    register({
      id: p.id,
      title,
      arabicText: p.arabicText,
      transliteration: p.transliteration,
      translation,
      source: `${p.prophetName} • ${p.surahAyah}`,
      sourceKind: 'quran',
      note,
      categories: inferCategories(`${p.title.tr} ${p.translation.tr} ${p.prophetName} ${p.lesson.tr}`),
    });
  }

  // 8. Başlangıç duaları (favorilerle geriye dönük uyumluluk için rawById'de her zaman bulunur)
  for (const d of initialDuas) {
    const title = pickLang(d.title, lang);
    const translation = pickLang(d.translation, lang);
    const transliteration = pickLang(d.transliteration, lang);
    const note = pickLang(d.reflection, lang);
    register({
      id: d.id,
      title,
      arabicText: d.arabicText,
      transliteration,
      translation,
      source: d.source,
      sourceKind: d.category === 'quran' ? 'quran' : 'hadith',
      note,
      categories: inferCategories(`${d.title.tr} ${d.translation.tr} ${(d.tags || []).join(' ')}`),
    });
  }

  return { all, byId, rawById };
}

export function getDayOfYear(date = new Date()): number {
  const start = new Date(date.getFullYear(), 0, 0);
  const diff = date.getTime() - start.getTime();
  const oneDay = 1000 * 60 * 60 * 24;
  return Math.max(1, Math.min(365, Math.floor(diff / oneDay)));
}

export function getDailyDuaForDay(allDuas: UnifiedDua[], dayOfYear: number): UnifiedDua | null {
  if (!allDuas.length) return null;
  const idx = ((dayOfYear - 1) * 7) % allDuas.length;
  return allDuas[idx];
}

export function resolveDuasByIds(
  ids: string[],
  rawById: Record<string, UnifiedDua>
): UnifiedDua[] {
  const result: UnifiedDua[] = [];
  const seen = new Set<string>();
  for (const id of ids) {
    const item = rawById[id];
    if (!item) continue;
    const key = normalizeArabicKey(item.arabicText).slice(0, 42) || item.id;
    if (seen.has(key)) continue;
    seen.add(key);
    result.push(item);
  }
  return result;
}

export type PersonalDuaDuration = 3 | 7 | 15 | 30;
export type PersonalDuaScope = 'self' | 'family' | 'parents' | 'children' | 'named' | 'all';
export type PersonalDuaTone = 'huzur' | 'icten' | 'umut' | 'sukur';
export type PersonalDuaOccasion = 'hervakit' | 'sabah' | 'namaz' | 'seher' | 'cuma';

export interface PersonalDuaOptions {
  selectedTopicIds: string[];
  durationMinutes: PersonalDuaDuration;
  scope: PersonalDuaScope;
  tone: PersonalDuaTone;
  occasion: PersonalDuaOccasion;
  personNames?: string;
  customIntention?: string;
  rotationSeed?: number;
}

export interface PersonalDuaPlanResult {
  durationMinutes: PersonalDuaDuration;
  scope: PersonalDuaScope;
  tone: PersonalDuaTone;
  occasion: PersonalDuaOccasion;
  personNames: string;
  customIntention: string;
  selectedLabels: string[];
  esmaList: Array<{ arabic: string; name: string; meaning: string; count: number }>;
  quranDuas: UnifiedDua[];
  hadithDuas: UnifiedDua[];
  sahabaScholarDuas: UnifiedDua[];
  adabSteps: string[];
  originalTurkishPrayer: string;
}

function rotateSlice<T>(items: T[], limit: number, seed: number): T[] {
  if (items.length <= limit) return items;
  const start = ((seed * 3) % items.length + items.length) % items.length;
  const out: T[] = [];
  for (let i = 0; i < limit; i++) {
    out.push(items[(start + i) % items.length]);
  }
  return out;
}

export function buildPersonalDuaFlow(
  allDuas: UnifiedDua[],
  opts: PersonalDuaOptions
): PersonalDuaPlanResult {
  const {
    selectedTopicIds,
    durationMinutes,
    scope,
    tone,
    occasion,
    personNames = '',
    customIntention = '',
    rotationSeed = 0,
  } = opts;

  const topics = PERSONAL_DUA_TOPICS.filter((t) => selectedTopicIds.includes(t.id));
  const activeTopics = topics.length > 0 ? topics : [PERSONAL_DUA_TOPICS[0], PERSONAL_DUA_TOPICS[6], PERSONAL_DUA_TOPICS[13]];

  const wantedCats = new Set<CategorySlug>();
  activeTopics.forEach((t) => t.categorySlugs.forEach((c) => wantedCats.add(c)));

  const matched = allDuas.filter((d) => d.categories.some((c) => wantedCats.has(c)));

  const quranLimit = durationMinutes === 3 ? 2 : durationMinutes === 7 ? 3 : durationMinutes === 15 ? 5 : 8;
  const hadithLimit = durationMinutes === 3 ? 2 : durationMinutes === 7 ? 4 : durationMinutes === 15 ? 6 : 10;
  const sahabaLimit = durationMinutes === 3 ? 1 : durationMinutes === 7 ? 2 : durationMinutes === 15 ? 4 : 6;

  const quranPool = matched.filter((d) => d.sourceKind === 'quran');
  const hadithPool = matched.filter((d) => d.sourceKind === 'hadith');
  const sahabaPool = matched.filter((d) => d.sourceKind === 'sahaba' || d.sourceKind === 'hanefi');

  const quranDuas = rotateSlice(quranPool, quranLimit, rotationSeed);
  const hadithDuas = rotateSlice(hadithPool, hadithLimit, rotationSeed);
  const sahabaScholarDuas = rotateSlice(sahabaPool, sahabaLimit, rotationSeed);

  // Tekrarsız Esmâü'l-Hüsnâ önerileri
  const esmaMap = new Map<string, { arabic: string; name: string; meaning: string; count: number }>();
  for (const t of activeTopics) {
    for (const e of t.esmaSuggestions) {
      if (!esmaMap.has(e.name)) esmaMap.set(e.name, e);
    }
  }
  const esmaList = Array.from(esmaMap.values()).slice(0, 8);

  // Vakit ve Üsluba göre açılış (Hamd & Salavat)
  const occasionPhrase: Record<PersonalDuaOccasion, string> = {
    hervakit: 'şu mübarek anda ellerimi ve gönlümü dergâhına açıyorum',
    sabah: 'yeni bir günün sabahında, seher bereketiyle kapına yöneliyorum',
    namaz: 'huzurunda kıldığım namazın ardından boynum bükük, kalbim ümitle dolu olarak yakarıyorum',
    seher: 'gecenin sükûnetinde, duaların geri çevrilmediği seher vaktinde rahmetine sığınıyorum',
    cuma: 'bu mübarek günün ve eşref saatinin hürmetine sonsuz keremine el açıyorum',
  };

  const toneOpening: Record<PersonalDuaTone, string> = {
    huzur:
      'Rahmân ve Rahîm olan Allah’ın adıyla. Hamd; kalplere sekinet indiren, kulunu asla yalnız bırakmayan Âlemlerin Rabbi Allah’a mahsustur. Sevgili Peygamberimiz Hz. Muhammed Mustafa’ya (s.a.v.), ehl-i beytine ve ashâbına salât ve selâm olsun.',
    icten:
      'Rahmân ve Rahîm olan Allah’ın adıyla. Ey kırık kalplerin sırdaşı, gizli gözyaşlarının ve fısıltıların sahibi Yüce Rabbim! Sana sonsuz hamd, Habîbin Hz. Muhammed’e (s.a.v.) salât ve selâm ile kapına geldim; acizliğimi ve muhtaçlığımı yalnızca sana arz ediyorum.',
    umut:
      'Rahmân ve Rahîm olan Allah’ın adıyla. Hamd; zorlukların ardından kolaylık, karanlıkların ardından aydınlık yaratan Fettâh ve Kerîm Allah’a mahsustur. Rahmet Peygamberi Efendimiz’e (s.a.v.) salât ve selâm olsun.',
    sukur:
      'Rahmân ve Rahîm olan Allah’ın adıyla. Aldığımız her nefes, imanımız, sağlığımız ve saymakla bitiremeyeceğimiz bütün nimetlerin için sana sonsuz hamd ve şükürler olsun Rabbim! Efendimiz Hz. Muhammed’e (s.a.v.) salât ve selâm olsun.',
  };

  const opening = `${toneOpening[tone]} Ya Rabbi, ${occasionPhrase[occasion]}.`;

  const useSelf = scope === 'self';
  const bodyLines = activeTopics.map((t) => (useSelf ? t.originalPrayerSelf : t.originalPrayerAll));

  const cleanNames = personNames.trim();
  const cleanWish = customIntention.trim();

  const personalParagraphs: string[] = [];
  if (cleanNames) {
    personalParagraphs.push(
      `Ya Rabbi! Özellikle ismen dua ettiğim "${cleanNames}" için rahmet, şifa, hidayet, hayırlı ömür ve iki cihan saadeti niyaz ediyorum; onları her türlü kaza, bela, nazar ve sıkıntıdan muhafaza eyle, gönüllerindeki hayırlı muratları en güzel şekilde ihsan buyur.`
    );
  } else if (scope === 'parents') {
    personalParagraphs.push(
      'Ya Rabbi! Üzerimde tarifsiz emeği bulunan anneme ve babama sağlık, afiyet, huzur ve rızana uygun hayırlı ömürler ver; ahirete göçen büyüklerimize de sonsuz rahmetinle muamele eyle.'
    );
  } else if (scope === 'children') {
    personalParagraphs.push(
      'Ya Rabbi! Eşimi ve gözümün nuru evlatlarımı her türlü kötülükten koru; yuvamızı sevgi, iman ve bereket yuvası kıl, neslimizi salih ve hayırlı eyle.'
    );
  }

  if (cleanWish) {
    personalParagraphs.push(
      `Ey kalplerden geçeni hakkıyla bilen Rabbim! Gönlümdeki özel niyetimi sana arz ediyorum: "${cleanWish}". Bu dileğim dünyam ve ahiretim için hayırlı ise onu bana kolaylaştır, bereketlendir ve en güzel vakitte nasip eyle; hakkımda her daim en hayırlı kapıları aç.`
    );
  }

  const closingByScope: Record<PersonalDuaScope, string> = {
    self: 'Allah’ım, kalbimden geçen bu hayırlı dualarımı dergâh-ı izzetinde kabul eyle; hakkımda en hayırlı olanı gönlüme razı kıl. Sübhâne Rabbike Rabbi’l-izzeti ammâ yesıfûn, ve selâmün ale’l-mürselîn, ve’l-hamdü lillâhi Rabbi’l-âlemîn. Âmin.',
    family:
      'Allah’ım, kendim ve canım ailem için ettiğim bu duaları kabul buyur; yuvamızı iki cihanda huzur ve bereketle kuşat. Ve’l-hamdü lillâhi Rabbi’l-âlemîn. Âmin.',
    parents:
      'Allah’ım, kendim, annem, babam ve bütün aile büyüklerim için yaptığım bu yakarışları rahmetinle kabul eyle. Ve’l-hamdü lillâhi Rabbi’l-âlemîn. Âmin.',
    children:
      'Allah’ım, kendim, eşim ve evlatlarımız için ettiğim bu duaları kabul buyur; bizleri cennetinde de bir araya getir. Ve’l-hamdü lillâhi Rabbi’l-âlemîn. Âmin.',
    named:
      'Allah’ım, ismen andığım sevdiklerim ve kendim için ettiğim bu samimi duaları katında makbul eyle; hiçbirimizi kapından boş çevirme. Ve’l-hamdü lillâhi Rabbi’l-âlemîn. Âmin.',
    all: 'Allah’ım, kendim, ailem, sevdiklerim ve yeryüzündeki bütün mümin kardeşlerim için ettiğim bu duaları kabul eyle; bizleri dünyada da ahirette de iyilik ve güzelliklere ulaştır. Sübhâne Rabbike Rabbi’l-izzeti ammâ yesıfûn, ve selâmün ale’l-mürselîn, ve’l-hamdü lillâhi Rabbi’l-âlemîn. Âmin.',
  };

  const adabSteps = [
    '1. Abdestli olarak kıbleye yönelin; kalbinizi dünya telaşından sıyırıp Allah’ın rahmetine odaklayın.',
    '2. Önce Eûzü-Besmele çekin, Allah’a hamd edin ve Peygamber Efendimiz’e (s.a.v.) salavat getirin.',
    '3. Aşağıdaki Önerilen Esmâü’l-Hüsnâ’ları zikredip ardından Özel Türkçe Yakarışınızı ve Kaynaklı Kur’an/Hadis/Sahabe dualarını huşû ile okuyun.',
    '4. Duanızı tekrar salavat, Fâtiha-i Şerîfe ve "Âmin" ile tamamlayıp ellerinizi yüzünüze sürün.',
  ];

  return {
    durationMinutes,
    scope,
    tone,
    occasion,
    personNames: cleanNames,
    customIntention: cleanWish,
    selectedLabels: activeTopics.map((t) => t.label),
    esmaList,
    quranDuas,
    hadithDuas,
    sahabaScholarDuas,
    adabSteps,
    originalTurkishPrayer: [opening, ...bodyLines, ...personalParagraphs, closingByScope[scope]].join('\n\n'),
  };
}

export async function copyTextSafe(text: string): Promise<boolean> {
  try {
    if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {}
  try {
    if (typeof document !== 'undefined') {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.setAttribute('readonly', '');
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      const ok = document.execCommand('copy');
      document.body.removeChild(ta);
      if (ok) return true;
    }
  } catch {}
  return false;
}

export function openWhatsAppText(text: string) {
  const url = `https://wa.me/?text=${encodeURIComponent(text)}`;
  if (typeof window === 'undefined') return;
  const isCapacitorNative = Boolean((window as any).Capacitor?.isNativePlatform?.());
  if (isCapacitorNative) {
    // Capacitor iOS/Android WKWebView intercepts external https navigation cleanly via UIApplication.open
    const a = document.createElement('a');
    a.href = url;
    a.target = '_blank';
    a.rel = 'noopener noreferrer';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    return;
  }
  const win = window.open(url, '_blank', 'noopener,noreferrer');
  if (!win) {
    const a = document.createElement('a');
    a.href = url;
    a.target = '_blank';
    a.rel = 'noopener noreferrer';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  }
}

export function openWhatsAppShare(dua: {
  title: string;
  arabicText?: string;
  transliteration?: string;
  translation: string;
  source?: string;
}) {
  const labels = getShareLabels();
  const parts = [
    `🤲 *${dua.title}*`,
    dua.arabicText ? `\n${dua.arabicText}` : '',
    dua.transliteration ? `\n*${labels.pronunciation}:* ${dua.transliteration}` : '',
    `\n*${labels.meaning}:* ${dua.translation}`,
    dua.source ? `\n_${labels.source}: ${dua.source}_` : '',
    `\n— ${labels.heading}`,
  ].filter(Boolean);

  openWhatsAppText(parts.join('\n'));
}

const PUBLIC_APP_URL = 'https://erdinckarabatak.github.io/nuru-dua-ezan-vakitleri/';

function getShareableAppUrl(): string {
  if (typeof window !== 'undefined') {
    const { protocol, origin, hostname } = window.location;
    if ((protocol === 'https:' || protocol === 'http:') && hostname !== 'localhost' && hostname !== '127.0.0.1') {
      return origin;
    }
  }
  return PUBLIC_APP_URL;
}

export function getAppShareText(lang?: string): string {
  const labels = getShareLabels(lang);
  return [
    `🕌 *${labels.heading}*`,
    '',
    ...[labels.library, labels.times, labels.live, labels.reader].map(line => `• ${line}`),
    '',
    `${labels.open}: ${getShareableAppUrl()}`,
  ].join('\n');
}

export function shareAppOnWhatsApp(lang?: string) {
  openWhatsAppText(getAppShareText(lang));
}

export async function shareAppNative(lang?: string) {
  const text = getAppShareText(lang);
  const shareUrl = getShareableAppUrl();
  if (typeof navigator !== 'undefined' && typeof navigator.share === 'function') {
    try {
      await navigator.share({
        title: getShareLabels(lang).heading,
        text,
        url: shareUrl,
      });
      return 'shared';
    } catch (err: any) {
      if (err?.name === 'AbortError') return 'cancelled';
    }
  }
  return (await copyTextSafe(text)) ? 'copied' : 'failed';
}

// Niyet & Hacet Rehberi Akıllı Eş Anlamlı + Etiket Tabanlı Arama Motoru
export function smartSearchUnifiedDuas(
  all: UnifiedDua[],
  rawQuery: string,
  sourceFilter: 'all' | 'quran' | 'hadith' | 'sahaba' = 'all'
): UnifiedDua[] {
  const filteredBySource =
    sourceFilter === 'all' ? all : all.filter((d) => d.sourceKind === sourceFilter);

  const qRaw = rawQuery.trim();
  // Aynı duanın farklı katalog başlıklarını önce ara, sonra tam metne göre tekilleştir.
  const uniqueResults = (rows: UnifiedDua[]) => {
    const seen = new Set<string>();
    return rows.filter(row => {
      const key = normalizeArabicKey(row.arabicText) || row.id;
      if (seen.has(key)) return false;
      seen.add(key);
      return true;
    });
  };
  if (!qRaw) return uniqueResults(filteredBySource);

  const qNorm = normalizeTurkish(qRaw);
  const asciiKey = qNorm
    .replace(/ı/g, 'i')
    .replace(/ş/g, 's')
    .replace(/ğ/g, 'g')
    .replace(/ü/g, 'u')
    .replace(/ö/g, 'o')
    .replace(/ç/g, 'c');

  const synonymTerms = HACET_SYNONYMS[asciiKey] || [];

  const scored: Array<{ dua: UnifiedDua; score: number }> = [];
  for (const d of filteredBySource) {
    let score = 0;
    const hay = normalizeTurkish(
      `${d.title} ${d.translation} ${d.transliteration} ${d.source} ${d.note || ''}`
    );
    const hayAscii = hay
      .replace(/ı/g, 'i')
      .replace(/ş/g, 's')
      .replace(/ğ/g, 'g')
      .replace(/ü/g, 'u')
      .replace(/ö/g, 'o')
      .replace(/ç/g, 'c');

    if (d.hacetTags?.some((t) => normalizeTurkish(t) === qNorm)) {
      score += 100;
    }
    const title = normalizeTurkish(d.title);
    if (title === qNorm) {
      score += 200;
    } else if (title.includes(qNorm)) {
      score += 60;
    }
    if (hay.includes(qNorm)) {
      score += 40;
    }
    for (const syn of synonymTerms) {
      if (hayAscii.includes(syn)) {
        score += 12;
      }
    }

    if (score > 0) {
      scored.push({ dua: d, score });
    }
  }

  scored.sort((a, b) => b.score - a.score);
  return uniqueResults(scored.map((s) => s.dua));
}

let offlineDuaSeedCounter = 0;

function pickVariant<T>(items: T[], salt: number): T {
  return items[Math.abs(salt) % items.length];
}

// Çevrimdışı / Akıllı Dinamik Dua Oluşturucu (Her istekte konuya özel ve farklı üslupla özgün Türkçe yakarış + kaynaklı ayet/hadis üretir)
export function composeOfflineCustomDuaCard(rawTopic: string): {
  title: string;
  originalTurkishPrayer: string;
  warmClosing?: string;
  sourceType: string;
  verifiedSource: string;
  arabicText: string;
  transliteration: string;
  translation: string;
  reflection: string;
  practicalTips: string[];
} {
  const cleanTopic = rawTopic.trim();
  const low = normalizeTurkish(cleanTopic);
  const seed = (++offlineDuaSeedCounter) + Date.now() % 97;

  const openings = [
    'Rahmân ve Rahîm olan Allah’ın adıyla. Hamd, gönüllerden geçen en gizli niyetleri dahi bilen Âlemlerin Rabbi Allah’a mahsustur. Salât ve selâm sevgili Peygamberimiz Hz. Muhammed Mustafa’ya (s.a.v.), âline ve ashâbına olsun.',
    'Eûzü billâhi mine’ş-şeytâni’r-racîm, Bismillâhirrahmânirrahîm. Sonsuz hamd ve şükür, rahmeti her şeyi kuşatan Yüce Rabbimize; salât ve selâm âlemlere rahmet olarak gönderilen Efendimize (s.a.v.) olsun.',
    'Allah’ın adıyla başlar, O’na sonsuz hamd ederiz. Gönüllerin şifası, kapıların açıcısı olan Rabbimize sığınır, Peygamber Efendimiz’e (s.a.v.) salât ve selâm göndeririz.',
  ];
  const closings = [
    'Hakkımızda hayırlı olanı gönlümüze razı, gönlümüzdekini de hakkımızda hayırlı ve bereketli eyle. Dualarımızı dergâh-ı izzetinde kabul buyur. Âmin.',
    'Bizi ve sevdiklerimizi dünyada da ahirette de iyilik ve afiyetle kuşat; rahmet kapılarını üzerimize daima açık tut. Elhamdülillâhi Rabbil’âlemîn. Âmin.',
    'Ya Rabbel’âlemîn! Niyetimizi halis, yolumuzu aydınlık, sonumuzu hayırlı eyle. Efendimiz’in (s.a.v.) hürmetine yakarışımızı kabul eyle. Âmin.',
  ];
  const open = pickVariant(openings, seed);
  const close = pickVariant(closings, seed + 1);

  // 0A. Gece / Uyku / Yatmadan Önce Duası
  if (/gece|uyku|uyuma|yatmadan|aksam|uykusu/.test(low)) {
    const prayer = pickVariant(
      [
        'Allah’ım,\n\nBugün bana verdiğin sağlık, nefes, rızık ve yaşadığım her bir an için sana şükürler olsun. Günün yorgunluğunu, zihnimin karmaşasını ve kalbimin ağırlığını senin rahmetine bırakıyorum.\n\nBilerek ya da bilmeyerek işlediğim hataları affet, gönlümü ferahlat. Beni, ailemi ve sevdiklerimi gecenin karanlığından, her türlü kötülükten, kazadan ve beladan muhafaza eyle. Evimize huzur, kalbimize sekînet ver.\n\nGözlerimi huzurla kapatıp, yarın sabaha sağlıkla, bereketle ve hayırlı kapılarla uyanmayı nasip et.\n\nAmin.',
        'Allah’ım, ey kalplere huzur indiren es-Selâm ve el-Hafîz,\n\nBu gece başımı yastığa koyarken günün bütün telaşını, yorgunluğunu ve yükünü sana emanet ediyorum. Gönlüme dinginlik, bedenime dinlenme ve ruhuma ferahlık ihsan eyle.\n\nGece boyunca beni ve sevdiklerimi rahmetinle kuşat; kötü rüyalardan, korkulardan ve her türlü zarardan koru. Yarınki güne iman tazeliği, sağlık ve hayırlı haberlerle uyanmamızı nasip eyle.\n\nAmin.',
      ],
      seed
    );
    return {
      title: 'Huzurlu Gece ve Uyku Duası',
      originalTurkishPrayer: prayer,
      warmClosing: 'Hayırlı ve huzurlu geceler dilerim.',
      sourceType: 'Sahih Hadis',
      verifiedSource: 'Buhârî, Deavât, 7',
      arabicText: 'بِاسْمِكَ اللَّهُمَّ أَمُوتُ وَأَحْيَا',
      transliteration: 'Bismike Allâhümme emûtü ve ahyâ.',
      translation: 'Allah’ım! Senin adınla ölür (uyur) ve senin adınla dirilirim (uyanırım).',
      reflection: 'Yatmadan önce kalbi arındırıp geceyi Allah’a emanet etmek derin bir huzur vesilesidir.',
      practicalTips: [
        'Uyumadan önce İhlâs, Felak, Nâs surelerini ve Âyetü’l-Kürsî’yi okuyabilirsiniz.',
      ],
    };
  }

  // 0B. Migren / Baş Ağrısı Özel Şifa Duası
  if (/migren|basim|bas agri|zonkla/.test(low)) {
    const prayer = pickVariant(
      [
        'Allah’ım, ey bütün şifaların sahibi olan Şâfî,\n\nŞu an başımda hissettiğim bu ağrıyı, zonklamayı ve ağırlığı sana arz ediyorum. Senin şifan olmadan hiçbir dert dinmez, senin rahmetinle her acı hafifler.\n\nEy insanların Rabbi, bu rahatsızlığı benden gider ve bana şifa ver. Şifa veren ancak sensin; senin vereceğin şifadan başka şifa yoktur. Bana hiçbir hastalık ve ağrı izi bırakmayacak şekilde tam bir şifa ihsan eyle.\n\nZihnimi dinginleştir, bedenime rahatlık, gözlerime huzurlu bir uyku ver. Sabaha dinç, ferahlamış ve sağlıkla uyanmayı nasip et.\n\nAmin.',
        'Allah’ım, ey dertlere derman veren Rahîm ve Şâfî,\n\nBaşımdaki bu şiddetli ağrıyı ve yorgunluğu senden başka hafifletecek kimse yok. Rahmet elinle bu sızıyı dindir, şakaklarımdaki baskıyı ve gözlerimdeki ağırlığı gider.\n\nBedenime serinlik, zihnime berraklık ve gönlüme sabır ihsan eyle. Bu ağrıyı günahlarıma kefaret kıl ve bana yeniden sıhhatle, huzurla nefes almayı nasip eyle.\n\nAmin.',
      ],
      seed
    );
    return {
      title: 'Migren ve Baş Ağrısı İçin Şifa Duası',
      originalTurkishPrayer: prayer,
      warmClosing: 'Rabbim acil şifa ve derin bir ferahlık versin.',
      sourceType: 'Sahih Hadis',
      verifiedSource: 'Buhârî, Merdâ, 20; Müslim, Selâm, 46',
      arabicText:
        'اللَّهُمَّ رَبَّ النَّاسِ أَذْهِبِ الْبَأْسَ، اشْفِ أَنْتَ الشَّافِي، لَا شِفَاءَ إِلَّا شِفَاؤُكَ، شِفَاءً لَا يُغَادِرُ سَقَمًا',
      transliteration:
        'Allâhümme Rabbe’n-nâs, ezhibi’l-be’se işfi ente’ş-Şâfî, lâ şifâe illâ şifâük, şifâen lâ yüğâdiru sekamâ.',
      translation:
        'Ey insanların Rabbi olan Allah’ım! Bu sıkıntıyı gider; şifa ver, şifa veren ancak sensin. Senin şifandan başka şifa yoktur; geride hiçbir hastalık bırakmayacak bir şifa ihsan eyle.',
      reflection: 'Elinizi ağrıyan yerin üzerine koyup üç kez Bismillah ve yedi kez şifa duası okumak sünnettir.',
      practicalTips: [
        'Sessiz ve loş bir ortamda dinlenirken tıbbi tedavinizi aksatmadan bu duayı okuyabilirsiniz.',
      ],
    };
  }

  // 1. Anne & Baba (Ebeveyn) — Şifa / Uzun Ömür / Hayır
  if (/anne|baba|ebeveyn|valide|peder/.test(low)) {
    const mid = pickVariant(
      [
        'Ey merhametlilerin en merhametlisi Yüce Rabbim! Beni küçükken şefkatle büyütüp yetiştiren, üzerimde sayısız emeği bulunan canım anneme ve babama sağlık, sıhhat, huzur ve hayırlı uzun ömürler ihsan eyle. Bedenlerine tam şifa, kalplerine ferahlık, yüzlerine tebessüm ver; onları her türlü hastalıktan, kazadan, beladan ve üzüntüden muhafaza buyur.',
        'Allah’ım! Annemi ve babamı rahmetinle kuşat; geçmiş günahlarını bağışla, ömürlerini iman, ibadet ve afiyet içinde bereketlendir. Bana onlara karşı daima güler yüzlü, vefalı ve hayırlı bir evlat olmayı, hayır dualarını almayı nasip eyle.',
      ],
      seed
    );
    return {
      title: 'Anne ve Baba İçin Şifa, Afiyet ve Hayırlı Uzun Ömür Duası',
      originalTurkishPrayer: [open, mid, close].join('\n\n'),
      sourceType: "Kur'an-ı Kerim",
      verifiedSource: 'İsrâ Suresi, 24. Ayet',
      arabicText: 'رَبِّ ارْحَمْهُمَا كَمَا رَبَّيَانِي صَغِيرًا',
      transliteration: 'Rabbi’rhamhümâ kemâ rabbeyânî sağîrâ.',
      translation: 'Rabbim! Küçüklüğümde onlar beni nasıl şefkatle yetiştirdilerse, şimdi sen de onlara öyle merhamet et.',
      reflection: 'Anne-babaya yapılan dua, Kur’an-ı Kerim’de doğrudan emredilen en bereketli ve kabulü ümit edilen dualardandır.',
      practicalTips: [
        'Her farz namazın ardından İsrâ 24. ayeti okuyup anne-babanızın ismini anarak dua edin.',
        'Onları bugün arayıp gönüllerini almak duanın en güzel fiilî adımıdır.',
      ],
    };
  }

  // 2. Cuma Mesajı & Mübarek Gün Tebriği
  if (/cuma|kandil|bayram|mesaj|tebrik/.test(low)) {
    const mid = pickVariant(
      [
        'Ey rahmeti sonsuz Rabbim! Bu mübarek Cuma gününün bereketiyle kalplerimize huzur, evlerimize bereket, sevdiklerimize sağlık ve afiyet nasip eyle. Darda olanlara çıkış yolu, hastalara acil şifa, gönlü kırık olanlara ferahlık ver. Cumamız mübarek, dualarımız makbul olsun.',
        'Allah’ım! Bu mübarek günde affına, mağfiretine ve sonsuz lütfuna sığınıyoruz. Günahlarımızı bağışla, rızkımızı helal ve bereketli kıl, sevdiklerimizle aramızdaki muhabbeti daim eyle. Hayırlı, huzurlu ve bereketli Cumalar dilerim.',
        'Ya Rabbî! Bu mübarek Cuma saatinde açılan elleri boş çevirme; bize dünyada iyilik, ahirette selâmet, gönlümüze iman tadı ve sükûnet ihsan eyle. Sevdiklerimizle birlikte nice hayırlı Cumalara ulaşmayı nasip eyle.',
      ],
      seed
    );
    return {
      title: 'Mübarek Cuma Duası ve Paylaşım Mesajı',
      originalTurkishPrayer: [open, mid, close].join('\n\n'),
      sourceType: "Kur'an-ı Kerim",
      verifiedSource: 'Ahzâb Suresi, 56. Ayet',
      arabicText: 'إِنَّ اللَّهَ وَمَلَائِكَتَهُ يُصَلُّونَ عَلَى النَّبِيِّ ۚ يَا أَيُّهَا الَّذِينَ آمَنُوا صَلُّوا عَلَيْهِ وَسَلِّمُوا تَسْلِيمًا',
      transliteration: 'İnnallâhe ve melâiketehû yüsallûne ale’n-nebiyy, yâ eyyühellezîne âmenû sallû aleyhi ve sellimû teslîmâ.',
      translation: 'Şüphesiz Allah ve melekleri Peygamber’e salât ederler. Ey iman edenler! Siz de ona salât edin ve tam bir teslimiyetle selâm verin.',
      reflection: 'Cuma günü Peygamber Efendimiz’e (s.a.v.) bol salavat getirmek ve sevdiklerimize gıyabında dua etmek sünnettir.',
      practicalTips: [
        'Bu duayı doğrudan kopyalayıp WhatsApp veya mesajla sevdiklerinize gönderebilirsiniz.',
        'Cuma günü ikindi ile akşam arasındaki icabet saatinde dua etmeye özen gösterin.',
      ],
    };
  }

  // 3. Çocuklar / Evlatlar
  if (/cocuk|evlat|oglum|kizim|nesil|bebek/.test(low)) {
    const mid = pickVariant(
      [
        'Ey nesilleri ıslah eden ve kalplere hidayet veren Yüce Rabbim! Evlatlarımı salih, merhametli, güzel ahlaklı, sağlıklı ve başarılı kullarından eyle. Onları her türlü kötülükten, yanlış arkadaşlıktan, kazadan ve nazardan muhafaza buyur; ilimlerini, anlayışlarını ve imanlarını artır.',
        'Allah’ım! Çocuklarımı hem benim hem de ümmetin göz aydınlığı kıl. Onlara hayırlı bir gelecek, helal kazanç, gönül huzuru ve senin rızana uygun bir ömür nasip eyle.',
      ],
      seed
    );
    return {
      title: 'Evlatlar İçin Hidayet, Sağlık ve Başarı Duası',
      originalTurkishPrayer: [open, mid, close].join('\n\n'),
      sourceType: "Kur'an-ı Kerim",
      verifiedSource: 'İbrâhîm Suresi, 40. Ayet',
      arabicText: 'رَبِّ اجْعَلْنِي مُقِيمَ الصَّلَاةِ وَمِن ذُرِّيَّتِي ۚ رَبَّنَا وَتَقَبَّلْ دُعَاءِ',
      transliteration: 'Rabbi’c‘alnî mukîme’s-salâti ve min zürriyyetî, Rabbenâ ve tekabbel duâ.',
      translation: 'Rabbim! Beni ve soyumdan gelecekleri namazı dosdoğru kılanlardan eyle; Rabbimiz, duamı kabul buyur.',
      reflection: 'Anne-babanın evladı için yaptığı dua hadislerde reddedilmeyen dualar arasında zikredilmiştir.',
      practicalTips: [
        'Çocuklarınızın başını okşayarak ve güzel sözlerle onlara hayır dua edin.',
        'Sabah evden çıkarken Âyetü’l-Kürsî okuyup onları Allah’a emanet edin.',
      ],
    };
  }

  // 4. Sınav / İlim / Zihin Açıklığı / Başarı
  if (/sinav|okul|ders|basari|zihin|mulakat|universite|ilim/.test(low)) {
    const mid = pickVariant(
      [
        'Ey ilmi her şeyi kuşatan el-Alîm ve el-Fettâh olan Rabbim! Gireceğim bu sınavda ve tüm hayırlı gayretlerimde gönlüme ferahlık, zihnime berraklık ve işime kolaylık ver. Bildiklerimi en doğru şekilde hatırlamamı, heyecandan ve şaşkınlıktan uzak durmamı nasip eyle; emeğimi hayırlı ve güzel bir başarıyla taçlandır.',
        'Allah’ım! Faydalı ilim, güçlü hafıza ve hikmetli kavrayış ihsan eyle. Zor görüneni lütfunla kolaylaştır, hakkımda en hayırlı kapıyı aç ve beni mahcup etme.',
      ],
      seed
    );
    return {
      title: 'Sınav, Zihin Açıklığı ve Hayırlı Başarı Duası',
      originalTurkishPrayer: [open, mid, close].join('\n\n'),
      sourceType: "Kur'an-ı Kerim",
      verifiedSource: 'Tâhâ Suresi, 25–28. Ayetler',
      arabicText: 'رَبِّ اشْرَحْ لِي صَدْرِي ۝ وَيَسِّرْ لِي أَمْرِي ۝ وَاحْلُلْ عُقْدَةً مِّن لِّسَانِي ۝ يَفْقَهُوا قَوْلِي',
      transliteration: 'Rabbi’şrah lî sadrî, ve yessir lî emrî, vahlül ukdeten min lisânî, yefkahû kavlî.',
      translation: 'Rabbim! Göğsüme ferahlık ver, işimi bana kolaylaştır, dilimdeki düğümü çöz ki sözümü iyi anlasınlar.',
      reflection: 'Hz. Mûsâ’nın (a.s.) bu duası, önemli sınav, mülakat ve konuşmalar öncesinde gönül ferahlığı için okunur.',
      practicalTips: [
        'Sınava veya mülakata başlamadan önce derin bir nefes alıp Besmele ve Tâhâ 25–28 ayetlerini okuyun.',
        'Elinden gelen çalışmayı yaptıktan sonra sonucu Allah’a tevekkül edin.',
      ],
    };
  }

  // 5. Evlilik / Hayırlı Eş / Yuva
  if (/evlen|evlilik|es |hayirli es|kismet|yuva|nikah|bekar/.test(low)) {
    const mid = pickVariant(
      [
        'Ey kalplerin sahibi ve her hayrın hazinesi elinde olan Yüce Rabbim! Gönlümdeki helal yuva kurma ve hayırlı bir eşe kavuşma niyetimi rahmetinle kabul buyur. Bana; dinimde, dünyamda ve ahiretimde göz aydınlığı olacak, merhametli, sadık, güzel ahlaklı ve senin rızanı gözeten hayırlı bir eş nasip eyle. Beni de ona huzur, vefa ve hayır getiren salih bir eş kıl.',
        'Allah’ım! Kuracağım yuvayı sevgi, saygı, muhabbet, helal rızık ve bereketle kuşat; kalplerimizi senin itaatin ve rızan üzere birleştir. Gönlüme göre, hayırlı ve merhametli bir kısmetle beni en güzel zamanda buluştur.',
      ],
      seed
    );
    return {
      title: 'Hayırlı Eş, Gönül Huzuru ve Mübarek Yuva Duası',
      originalTurkishPrayer: [open, mid, close].join('\n\n'),
      sourceType: "Kur'an-ı Kerim",
      verifiedSource: 'Furkân Suresi, 74. Ayet',
      arabicText:
        'رَبَّنَا هَبْ لَنَا مِنْ أَزْوَاجِنَا وَذُرِّيَّاتِنَا قُرَّةَ أَعْيُنٍ وَاجْعَلْنَا لِلْمُتَّقِينَ إِمَامًا',
      transliteration:
        'Rabbenâ heb lenâ min ezvâcinâ ve zürriyyâtinâ kurrate a‘yünin vec‘alnâ li’l-müttekîne imâmâ.',
      translation:
        'Rabbimiz! Bize gözümüzü aydınlatacak eşler ve nesiller bağışla ve bizi takva sahiplerine önder kıl.',
      reflection:
        'Hayırlı bir evlilik niyeti başlı başına ibadet sevabı taşır. Furkân 74. ayet ile Kasas 24. ayeti birlikte okumak çok tavsiye edilmiştir.',
      practicalTips: [
        'Farz namazların ardından ve seher vakitlerinde içtenlikle dua edin.',
        'Önemli karar aşamalarında iki rekât İstihâre namazı kılıp Allah’tan hayırlısını dileyin.',
      ],
    };
  }

  // 6. Borç / Rızık / İş
  if (/borc|rizik|para|gecim|is |islerim|ticaret|kazanc|bereket/.test(low)) {
    const mid = pickVariant(
      [
        `Ey bütün hazinelerin tek sahibi Rezzâk olan Rabbim! "${cleanTopic}" niyetimle kapına yöneldim. Üzerimdeki maddi darlığı ve borç yükünü lütfunla hafiflet; bana kimseye muhtaç etmeyecek helal, temiz ve bereketli kazanç kapıları aç. Helalinle beni haramından koru, fazlınla beni senden başkasına el açtırma.`,
        `Allah’ım! İşlerime kolaylık, kazancıma bereket, emeğime hayırlı karşılık ihsan eyle. Tıkanan rızık kapılarımı el-Fettâh isminin hürmetine aç; beni helal lokma ile rızıklandır ve borçlarımdan en kısa sürede kurtulmayı nasip eyle.`,
      ],
      seed
    );
    return {
      title: 'Helal Rızık, Borç Ödeme Kolaylığı ve Bereket Duası',
      originalTurkishPrayer: [open, mid, close].join('\n\n'),
      sourceType: 'Sahih Hadis',
      verifiedSource: 'Tirmizî, Deavât 110',
      arabicText: 'اللَّهُمَّ اكْفِنِي بِحَلَالِكَ عَنْ حَرَامِكَ، وَأَغْنِنِي بِفَضْلِكَ عَمَّنْ سِوَاكَ',
      transliteration: 'Allâhümme’kfinî bi-halâlike an harâmik, ve ağninî bi-fadlike ammen sivâk.',
      translation:
        'Allah’ım! Helal kıldıklarınla beni haramlarından koru ve lütfunla beni senden başkasına muhtaç etme.',
      reflection:
        'Helal gayretle birlikte yapılan tevekkül duası kalbe ferahlık, kazanca bereket katar.',
      practicalTips: [
        'Sabah erken saatlerin bereketinden istifade edin ve istiğfara devam edin.',
        'Az da olsa sadaka vererek rızkın bereketlenmesine vesile olun.',
      ],
    };
  }

  // 7. Şifa / Hastalık
  if (/hasta|sifa|agri|saglik|ameliyat|afiyet/.test(low)) {
    const mid = pickVariant(
      [
        `Ey dertlere derman yaratan eş-Şâfî olan Yüce Rabbim! "${cleanTopic}" niyetiyle ellerimi dergâhına açıyorum. Bedenimize ve gönlümüze hiçbir iz bırakmayacak tam bir şifa, güç ve afiyet ihsan eyle; bu imtihanı günahlarımıza kefaret ve derecelerimize vesile kıl.`,
        `Allah’ım! Senden başka gerçek şifa veren yoktur. Hastalığımızı rahmetinle gider, tedavi süreçlerimizi hayırla sonuçlandır, bedenimize sıhhat ve kalbimize sükûnet ver.`,
      ],
      seed
    );
    return {
      title: 'Acil Şifa, Sağlık ve Gönül Ferahlığı Duası',
      originalTurkishPrayer: [open, mid, close].join('\n\n'),
      sourceType: 'Sahih Hadis',
      verifiedSource: 'Buhârî, Merdâ 20; Müslim, Selâm 46',
      arabicText:
        'اللَّهُمَّ رَبَّ النَّاسِ أَذْهِبِ الْبَأْسَ، اشْفِ أَنْتَ الشَّافِي، لَا شِفَاءَ إِلَّا شِفَاؤُكَ، شِفَاءً لَا يُغَادِرُ سَقَمًا',
      transliteration:
        'Allâhümme Rabbe’n-nâs, ezhibi’l-be’se işfi ente’ş-Şâfî, lâ şifâe illâ şifâük, şifâen lâ yüğâdiru sekamâ.',
      translation:
        'Ey insanların Rabbi olan Allah’ım! Bu sıkıntıyı gider; şifa ver, şifa veren ancak sensin. Senin şifandan başka şifa yoktur; geride hiçbir hastalık bırakmayacak bir şifa ihsan eyle.',
      reflection:
        'Tıbbi tedaviye riayet etmekle birlikte şifayı doğrudan Allah’tan istemek müminin en güçlü sığınağıdır.',
      practicalTips: [
        'Fâtiha, İhlâs, Felak ve Nâs surelerini okuyup şifa niyetiyle dua edin.',
        'Hastaya moral ve umut veren güzel sözler söyleyin.',
      ],
    };
  }

  // 8. Huzur / Sıkıntı / Darlık / Stres
  if (/huzur|sikinti|darlik|uzuntu|stres|kaygi|bunald|ferah/.test(low)) {
    const mid = pickVariant(
      [
        `Ey kalpleri evirip çeviren ve darlıktan sonra mutlaka ferahlık yaratan Rabbim! Gönlümdeki ağırlığı, kaygıyı ve sıkıntıyı rahmetinle gider. Kalbime sekînet, ruhuma genişlik ve hayatıma dinginlik ihsan eyle; beni umutsuzluktan koru ve önüme ummadığım yerden hayırlı çıkış kapıları aç.`,
        `Allah’ım! Sana sığındım, yükümü sana arz ettim. Göğsümü daraltan ne varsa lütfunla ferahlat; hüznümü sevince, endişemi güvene ve tevekküle çevir.`,
      ],
      seed
    );
    return {
      title: 'Gönül Ferahlığı, Huzur ve Sıkıntıdan Kurtuluş Duası',
      originalTurkishPrayer: [open, mid, close].join('\n\n'),
      sourceType: "Kur'an-ı Kerim",
      verifiedSource: 'Enbiyâ Suresi, 87. Ayet (Hz. Yûnus Duası)',
      arabicText: 'لَا إِلَٰهَ إِلَّا أَنتَ سُبْحَانَكَ إِنِّي كُنتُ مِنَ الظَّالِمِينَ',
      transliteration: 'Lâ ilâhe illâ ente sübhâneke innî küntü mine’z-zâlimîn.',
      translation: 'Senden başka hiçbir ilah yoktur. Seni tüm noksanlıklardan tenzih ederim. Gerçekten ben nefsine zulmedenlerden oldum.',
      reflection: 'Hz. Yûnus’un (a.s.) bu yakarışıyla dua eden müminin sıkıntısına Allah’ın ferahlık vereceği sahih hadislerde müjdelenmiştir.',
      practicalTips: [
        'Sıkıntı anında abdest alıp iki rekât namaz kılmak ve bu ayeti sakin nefesle okumak kalbi hızla rahatlatır.',
      ],
    };
  }

  // 9. Genel her türlü özel niyet için (her seferinde farklı üslupla!)
  const generalMid = pickVariant(
    [
      `Ey merhameti sonsuz Yüce Rabbim! Kalbimdeki "${cleanTopic}" niyetimi senin sonsuz rahmetine ve kudretine arz ediyorum. Bu isteğim dünyam ve ahiretim için hayırlı ise onu bana en güzel ve kolay yollarla nasip eyle, bereketlendir ve gönlümü ferahlat.`,
      `Allah’ım! "${cleanTopic}" muradımla senin yüce kapına yöneldim. Sen her şeye gücü yeten el-Kâdir ve lütuf sahibi el-Kerîm’sin. Bu niyetimi hakkımda hayırla neticelendir, önümdeki engelleri kaldır ve beni her adımda doğruluk, sabır ve şükür üzere sabit kıl.`,
    ],
    seed
  );
  return {
    title: `Özel Niyet Duası: ${cleanTopic.slice(0, 48)}${cleanTopic.length > 48 ? '…' : ''}`,
    originalTurkishPrayer: [open, generalMid, close].join('\n\n'),
    sourceType: "Kur'an-ı Kerim",
    verifiedSource: 'Bakara Suresi, 201. Ayet',
    arabicText: 'رَبَّنَا آتِنَا فِي الدُّنْيَا حَسَنَةً وَفِي الْآخِرَةِ حَسَنَةً وَقِنَا عَذَابَ النَّارِ',
    transliteration: 'Rabbenâ âtinâ fi’d-dünyâ haseneten ve fi’l-âhirati haseneten ve kınâ azâbe’n-nâr.',
    translation:
      'Rabbimiz! Bize dünyada da iyilik ve güzellik ver, ahirette de iyilik ve güzellik ver ve bizi ateş azabından koru.',
    reflection:
      'Samimi bir kalple, hamd ve salavat ile başlayan her hayırlı dua Allah katında çok kıymetlidir.',
    practicalTips: [
      'Duanıza Allah’a hamd ve Peygamberimize salavat ile başlayıp yine salavat ile bitirin.',
      'Aynı niyet için tekrar "Başka Dua Yaz" dediğinizde farklı bir yakarış üslubuyla yeni dua hazırlanır.',
    ],
  };
}
