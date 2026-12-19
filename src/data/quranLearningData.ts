// Kur'an-ı Kerim Öğreniyorum — Müfredat, 28 Elif-Ba Harfi, Harekeler, Namaz Sureleri,
// %100 Erkek Muallim Hafızlar ve Renkli Tecvid Kuralları Verisi

export interface ElifBaLetter {
  id: string;
  order: number;
  arabic: string;
  forms: { isolated: string; initial: string; medial: string; final: string };
  nameTr: string;
  nameEn: string;
  phonetic: string;
  category: 'ince' | 'kalin' | 'peltek';
  makhrajTr: string;
  makhrajEn: string;
  fathaAr: string;
  fathaRead: string;
  kasraAr: string;
  kasraRead: string;
  dammaAr: string;
  dammaRead: string;
  sampleWordAr: string;
  sampleWordRead: string;
  sampleWordTr: string;
  sampleWbwAudio: string; // Gerçek erkek hafız Kur'an kelime sesi (audio.qurancdn.com)
}

export const ELIFBA_LETTERS: ElifBaLetter[] = [
  {
    id: '01_elif', order: 1, arabic: 'ا',
    forms: { isolated: 'ا', initial: 'ا', medial: 'ـا', final: 'ـا' },
    nameTr: 'Elif', nameEn: 'Alif', phonetic: 'e / a', category: 'ince',
    makhrajTr: 'Boğazın en derininden hafif ve net çıkar; harekesine göre e, i, u sesi verir.',
    makhrajEn: 'Produced smoothly from the deepest throat; carries the vowel of its diacritic.',
    fathaAr: 'أَ', fathaRead: 'e', kasraAr: 'إِ', kasraRead: 'i', dammaAr: 'أُ', dammaRead: 'u',
    sampleWordAr: 'ٱلْحَمْدُ', sampleWordRead: 'el-hamdü', sampleWordTr: 'Hamd', sampleWbwAudio: 'wbw/001_002_001.mp3',
  },
  {
    id: '02_be', order: 2, arabic: 'ب',
    forms: { isolated: 'ب', initial: 'بـ', medial: 'ـبـ', final: 'ـب' },
    nameTr: 'Be', nameEn: 'Ba', phonetic: 'b', category: 'ince',
    makhrajTr: 'İki dudağın hafifçe kapanıp açılmasıyla çıkar. Altında tek nokta vardır.',
    makhrajEn: 'Articulated by closing both lips softly; has one dot underneath.',
    fathaAr: 'بَ', fathaRead: 'be', kasraAr: 'بِ', kasraRead: 'bi', dammaAr: 'بُ', dammaRead: 'bü',
    sampleWordAr: 'بِسْمِ', sampleWordRead: 'bismi', sampleWordTr: 'Adıyla', sampleWbwAudio: 'wbw/001_001_001.mp3',
  },
  {
    id: '03_te', order: 3, arabic: 'ت',
    forms: { isolated: 'ت', initial: 'تـ', medial: 'ـتـ', final: 'ـت' },
    nameTr: 'Te', nameEn: 'Ta', phonetic: 't', category: 'ince',
    makhrajTr: 'Dil ucu üst ön dişlerin köküne değerek ince bir t sesi çıkarır. Üstünde iki nokta vardır.',
    makhrajEn: 'Tip of the tongue touches the roots of the upper front teeth; two dots above.',
    fathaAr: 'تَ', fathaRead: 'te', kasraAr: 'تِ', kasraRead: 'ti', dammaAr: 'تُ', dammaRead: 'tü',
    sampleWordAr: 'تَبَّتْ', sampleWordRead: 'tebbet', sampleWordTr: 'Kurusun', sampleWbwAudio: 'wbw/111_001_001.mp3',
  },
  {
    id: '04_se', order: 4, arabic: 'ث',
    forms: { isolated: 'ث', initial: 'ثـ', medial: 'ـثـ', final: 'ـث' },
    nameTr: 'Se (Peltek)', nameEn: 'Tha', phonetic: 'th (peltek s)', category: 'peltek',
    makhrajTr: 'Dil ucu üst ön dişlerin ucuna hafifçe değdirilerek peltek okunur. Üstünde üç nokta vardır.',
    makhrajEn: 'Tip of the tongue gently touches the edge of upper front teeth (soft "th").',
    fathaAr: 'ثَ', fathaRead: 'se', kasraAr: 'ثِ', kasraRead: 'si', dammaAr: 'ثُ', dammaRead: 'sü',
    sampleWordAr: 'ٱلْكَوْثَرَ', sampleWordRead: 'el-kevser', sampleWordTr: 'Kevser', sampleWbwAudio: 'wbw/108_001_003.mp3',
  },
  {
    id: '05_cim', order: 5, arabic: 'ج',
    forms: { isolated: 'ج', initial: 'جـ', medial: 'ـجـ', final: 'ـج' },
    nameTr: 'Cim', nameEn: 'Jeem', phonetic: 'c', category: 'ince',
    makhrajTr: 'Dil ortası üst damağa değerek net bir c sesi verir. Karnında tek nokta vardır.',
    makhrajEn: 'Middle of the tongue touches the upper palate for a crisp "j" sound.',
    fathaAr: 'جَ', fathaRead: 'ce', kasraAr: 'جِ', kasraRead: 'ci', dammaAr: 'جُ', dammaRead: 'cü',
    sampleWordAr: 'جَآءَ', sampleWordRead: 'câe', sampleWordTr: 'Geldiği zaman', sampleWbwAudio: 'wbw/110_001_002.mp3',
  },
  {
    id: '06_ha', order: 6, arabic: 'ح',
    forms: { isolated: 'ح', initial: 'حـ', medial: 'ـحـ', final: 'ـح' },
    nameTr: 'Ha (Boğaz)', nameEn: 'Ha', phonetic: 'ḥ (temiz boğaz h)', category: 'ince',
    makhrajTr: 'Boğazın ortasından hafif hırıltısız, nefesli ve temiz çıkar. Noktasızdır.',
    makhrajEn: 'Smooth, breathy "h" from the middle of the throat without roughness.',
    fathaAr: 'حَ', fathaRead: 'ha', kasraAr: 'حِ', kasraRead: 'hi', dammaAr: 'حُ', dammaRead: 'hu',
    sampleWordAr: 'ٱلرَّحِيمِ', sampleWordRead: 'er-rahîm', sampleWordTr: 'Merhametli', sampleWbwAudio: 'wbw/001_001_004.mp3',
  },
  {
    id: '07_hha', order: 7, arabic: 'خ',
    forms: { isolated: 'خ', initial: 'خـ', medial: 'ـخـ', final: 'ـخ' },
    nameTr: 'Hı (Kalın)', nameEn: 'Kha', phonetic: 'kh (hırıltılı)', category: 'kalin',
    makhrajTr: 'Boğazın ağza en yakın üst kısmından kalın ve hafif hırıltılı çıkar. Üstünde nokta vardır.',
    makhrajEn: 'Deep, slightly raspy heavy sound from the upper throat; one dot above.',
    fathaAr: 'خَ', fathaRead: 'ha', kasraAr: 'خِ', kasraRead: 'hı', dammaAr: 'خُ', dammaRead: 'hu',
    sampleWordAr: 'خَلَقَ', sampleWordRead: 'halaka', sampleWordTr: 'Yarattı', sampleWbwAudio: 'wbw/113_002_003.mp3',
  },
  {
    id: '08_dal', order: 8, arabic: 'د',
    forms: { isolated: 'د', initial: 'د', medial: 'ـد', final: 'ـد' },
    nameTr: 'Dal', nameEn: 'Dal', phonetic: 'd', category: 'ince',
    makhrajTr: 'Dil ucu üst ön dişlerin köküne dokunarak yumuşak bir d sesi verir.',
    makhrajEn: 'Tip of the tongue touches the roots of the upper front teeth for a clear "d".',
    fathaAr: 'دَ', fathaRead: 'de', kasraAr: 'دِ', kasraRead: 'di', dammaAr: 'دُ', dammaRead: 'dü',
    sampleWordAr: 'ٱلدِّينِ', sampleWordRead: 'ed-dîn', sampleWordTr: 'Din / Hesap', sampleWbwAudio: 'wbw/001_004_003.mp3',
  },
  {
    id: '09_zel', order: 9, arabic: 'ذ',
    forms: { isolated: 'ذ', initial: 'ذ', medial: 'ـذ', final: 'ـذ' },
    nameTr: 'Zel (Peltek)', nameEn: 'Dhal', phonetic: 'dh (peltek z)', category: 'peltek',
    makhrajTr: 'Dil ucu üst ön dişlerin ucuna değerek peltek bir z sesi verir. Üstünde tek nokta vardır.',
    makhrajEn: 'Tip of the tongue gently touches the edge of upper front teeth (voiced "th").',
    fathaAr: 'ذَ', fathaRead: 'ze', kasraAr: 'ذِ', kasraRead: 'zi', dammaAr: 'ذُ', dammaRead: 'zü',
    sampleWordAr: 'ٱلَّذِينَ', sampleWordRead: 'ellezîne', sampleWordTr: 'O kimseler ki', sampleWbwAudio: 'wbw/001_007_002.mp3',
  },
  {
    id: '10_ra', order: 10, arabic: 'ر',
    forms: { isolated: 'ر', initial: 'ر', medial: 'ـر', final: 'ـر' },
    nameTr: 'Ra', nameEn: 'Ra', phonetic: 'r', category: 'kalin',
    makhrajTr: 'Dil ucu üst damağa yakın vurarak çıkar; üstün ve ötrede kalın, esrede ince okunur.',
    makhrajEn: 'Tip of the tongue taps the upper gum ridge; heavy with fatha/damma, light with kasra.',
    fathaAr: 'رَ', fathaRead: 'ra', kasraAr: 'رِ', kasraRead: 'ri', dammaAr: 'رُ', dammaRead: 'ru',
    sampleWordAr: 'رَبِّ', sampleWordRead: 'rabbi', sampleWordTr: 'Rabbi', sampleWbwAudio: 'wbw/001_002_003.mp3',
  },
  {
    id: '11_ze', order: 11, arabic: 'ز',
    forms: { isolated: 'ز', initial: 'ز', medial: 'ـز', final: 'ـز' },
    nameTr: 'Ze (Keskin)', nameEn: 'Zay', phonetic: 'z', category: 'ince',
    makhrajTr: 'Dil ucu alt ön dişlerin iç yüzüne yaklaşarak keskin ve net bir z sesi verir.',
    makhrajEn: 'Crisp buzzing "z" from the tip of the tongue near the lower front teeth.',
    fathaAr: 'زَ', fathaRead: 'ze', kasraAr: 'زِ', kasraRead: 'zi', dammaAr: 'زُ', dammaRead: 'zü',
    sampleWordAr: 'زُلْزِلَتِ', sampleWordRead: 'zülzilet', sampleWordTr: 'Sarsıldığı zaman', sampleWbwAudio: 'wbw/099_001_002.mp3',
  },
  {
    id: '12_sin', order: 12, arabic: 'س',
    forms: { isolated: 'س', initial: 'سـ', medial: 'ـسـ', final: 'ـس' },
    nameTr: 'Sin', nameEn: 'Seen', phonetic: 's', category: 'ince',
    makhrajTr: 'İnce ve keskin bir s harfidir. Üç dişlidir ve noktasızdır.',
    makhrajEn: 'Clear, light "s" sound; written with three teeth and no dots.',
    fathaAr: 'سَ', fathaRead: 'se', kasraAr: 'سِ', kasraRead: 'si', dammaAr: 'سُ', dammaRead: 'sü',
    sampleWordAr: 'ٱلنَّاسِ', sampleWordRead: 'en-nâs', sampleWordTr: 'İnsanlar', sampleWbwAudio: 'wbw/114_001_004.mp3',
  },
  {
    id: '13_sin2', order: 13, arabic: 'ش',
    forms: { isolated: 'ش', initial: 'شـ', medial: 'ـشـ', final: 'ـش' },
    nameTr: 'Şın', nameEn: 'Sheen', phonetic: 'ş', category: 'ince',
    makhrajTr: 'Dil ortasından ağız içine yayılarak yumuşak ş sesi verir. Üstünde üç nokta vardır.',
    makhrajEn: 'Soft spreading "sh" sound from the middle of the tongue; three dots above.',
    fathaAr: 'شَ', fathaRead: 'şe', kasraAr: 'شِ', kasraRead: 'şi', dammaAr: 'شُ', dammaRead: 'şü',
    sampleWordAr: 'شَرِّ', sampleWordRead: 'şerri', sampleWordTr: 'Şerrinden', sampleWbwAudio: 'wbw/113_002_002.mp3',
  },
  {
    id: '14_sad', order: 14, arabic: 'ص',
    forms: { isolated: 'ص', initial: 'صـ', medial: 'ـصـ', final: 'ـص' },
    nameTr: 'Sad (Kalın)', nameEn: 'Sad', phonetic: 's (kalın)', category: 'kalin',
    makhrajTr: 'Dil arkası üst damağa doğru yükseltilerek kalın ve tok bir s sesi çıkarılır.',
    makhrajEn: 'Heavy, emphatic "s" produced by raising the back of the tongue.',
    fathaAr: 'صَ', fathaRead: 'sa', kasraAr: 'صِ', kasraRead: 'sı', dammaAr: 'صُ', dammaRead: 'su',
    sampleWordAr: 'ٱلصِّرَٰطَ', sampleWordRead: 'es-sırât', sampleWordTr: 'Doğru yol', sampleWbwAudio: 'wbw/001_006_002.mp3',
  },
  {
    id: '15_dad', order: 15, arabic: 'ض',
    forms: { isolated: 'ض', initial: 'ضـ', medial: 'ـضـ', final: 'ـض' },
    nameTr: 'Dad (Kalın)', nameEn: 'Dad', phonetic: 'd (kalın)', category: 'kalin',
    makhrajTr: 'Dil kenarı üst azı dişlerine yaslanarak kalın ve dolgun bir d sesi çıkarılır.',
    makhrajEn: 'Emphatic deep "d" with the side of the tongue against the upper molars.',
    fathaAr: 'ضَ', fathaRead: 'da', kasraAr: 'ضِ', kasraRead: 'dı', dammaAr: 'ضُ', dammaRead: 'du',
    sampleWordAr: 'ٱلضَّآلِّينَ', sampleWordRead: 'ed-dâllîn', sampleWordTr: 'Sapıtanlar', sampleWbwAudio: 'wbw/001_007_009.mp3',
  },
  {
    id: '16_ti', order: 16, arabic: 'ط',
    forms: { isolated: 'ط', initial: 'طـ', medial: 'ـطـ', final: 'ـط' },
    nameTr: 'Tı (Kalın)', nameEn: 'Ta (Heavy)', phonetic: 't (kalın)', category: 'kalin',
    makhrajTr: 'Dil arkası yükselerek kalın ve kuvvetli bir t sesi çıkarılır.',
    makhrajEn: 'Strong, emphatic heavy "t" with the back of the tongue raised.',
    fathaAr: 'طَ', fathaRead: 'ta', kasraAr: 'طِ', kasraRead: 'tı', dammaAr: 'طُ', dammaRead: 'tu',
    sampleWordAr: 'صِرَٰطَ', sampleWordRead: 'sırâta', sampleWordTr: 'Yolu', sampleWbwAudio: 'wbw/001_007_001.mp3',
  },
  {
    id: '17_zi', order: 17, arabic: 'ظ',
    forms: { isolated: 'ظ', initial: 'ظـ', medial: 'ـظـ', final: 'ـظ' },
    nameTr: 'Zı (Kalın Peltek)', nameEn: 'Dha (Heavy)', phonetic: 'z (kalın peltek)', category: 'peltek',
    makhrajTr: 'Dil ucu üst dişlerin ucuna değerek kalın ve peltek bir z sesi verir.',
    makhrajEn: 'Heavy, emphatic voiced "th" with the back of the tongue raised.',
    fathaAr: 'ظَ', fathaRead: 'za', kasraAr: 'ظِ', kasraRead: 'zı', dammaAr: 'ظُ', dammaRead: 'zu',
    sampleWordAr: 'ٱلْعَظِيمُ', sampleWordRead: 'el-azîm', sampleWordTr: 'Yüce', sampleWbwAudio: 'wbw/002_255_049.mp3',
  },
  {
    id: '18_ayn', order: 18, arabic: 'ع',
    forms: { isolated: 'ع', initial: 'عـ', medial: 'ـعـ', final: 'ـع' },
    nameTr: 'Ayn', nameEn: 'Ayn', phonetic: '‘a (boğazdan)', category: 'ince',
    makhrajTr: 'Boğazın ortası hafifçe sıkılarak derin ve temiz bir ayn sesi çıkarılır.',
    makhrajEn: 'Deep voiced pharyngeal sound from the middle of the throat.',
    fathaAr: 'عَ', fathaRead: 'a', kasraAr: 'عِ', kasraRead: 'i', dammaAr: 'عُ', dammaRead: 'u',
    sampleWordAr: 'نَعْبُدُ', sampleWordRead: 'na‘büdü', sampleWordTr: 'Kulluk ederiz', sampleWbwAudio: 'wbw/001_005_002.mp3',
  },
  {
    id: '19_gayn', order: 19, arabic: 'غ',
    forms: { isolated: 'غ', initial: 'غـ', medial: 'ـغـ', final: 'ـغ' },
    nameTr: 'Gayn (Kalın)', nameEn: 'Ghayn', phonetic: 'ğ / g (kalın)', category: 'kalin',
    makhrajTr: 'Boğazın üst kısmından kalın ve hafif gırtlaktan ğ/g arası çıkar. Üstünde nokta vardır.',
    makhrajEn: 'Heavy voiced sound from the upper throat (similar to French "r").',
    fathaAr: 'غَ', fathaRead: 'ga', kasraAr: 'غِ', kasraRead: 'gı', dammaAr: 'غُ', dammaRead: 'gu',
    sampleWordAr: 'غَيْرِ', sampleWordRead: 'gayri', sampleWordTr: 'Değil / Başka', sampleWbwAudio: 'wbw/001_007_005.mp3',
  },
  {
    id: '20_fe', order: 20, arabic: 'ف',
    forms: { isolated: 'ف', initial: 'فـ', medial: 'ـفـ', final: 'ـف' },
    nameTr: 'Fe', nameEn: 'Fa', phonetic: 'f', category: 'ince',
    makhrajTr: 'Üst ön dişler alt dudağın içine hafifçe değerek net bir f sesi verir.',
    makhrajEn: 'Upper front teeth touch the inside of the lower lip for a clean "f".',
    fathaAr: 'فَ', fathaRead: 'fe', kasraAr: 'فِ', kasraRead: 'fi', dammaAr: 'فُ', dammaRead: 'fü',
    sampleWordAr: 'ٱلْفَلَقِ', sampleWordRead: 'el-felak', sampleWordTr: 'Sabahın aydınlığı', sampleWbwAudio: 'wbw/113_001_004.mp3',
  },
  {
    id: '21_kaf', order: 21, arabic: 'ق',
    forms: { isolated: 'ق', initial: 'قـ', medial: 'ـقـ', final: 'ـق' },
    nameTr: 'Kaf (Kalın)', nameEn: 'Qaf', phonetic: 'q (kalın k)', category: 'kalin',
    makhrajTr: 'Dil kökü küçük dile yakın üst damağa vurarak kalın ve tok bir k sesi çıkarır. İki noktalıdır.',
    makhrajEn: 'Deep emphatic "q" from the very back of the tongue against the soft palate.',
    fathaAr: 'قَ', fathaRead: 'ka', kasraAr: 'قِ', kasraRead: 'kı', dammaAr: 'قُ', dammaRead: 'ku',
    sampleWordAr: 'قُلْ', sampleWordRead: 'kul', sampleWordTr: 'De ki', sampleWbwAudio: 'wbw/112_001_001.mp3',
  },
  {
    id: '22_kef', order: 22, arabic: 'ك',
    forms: { isolated: 'ك', initial: 'كـ', medial: 'ـكـ', final: 'ـك' },
    nameTr: 'Kef (İnce)', nameEn: 'Kaf', phonetic: 'k (ince)', category: 'ince',
    makhrajTr: 'Kaf harfinin biraz önünden, zarif ve ince bir k sesi olarak çıkar.',
    makhrajEn: 'Light, crisp "k" articulated slightly forward of Qaf.',
    fathaAr: 'كَ', fathaRead: 'ke', kasraAr: 'كِ', kasraRead: 'ki', dammaAr: 'كُ', dammaRead: 'kü',
    sampleWordAr: 'مَـٰلِكِ', sampleWordRead: 'mâliki', sampleWordTr: 'Sahibi', sampleWbwAudio: 'wbw/001_004_001.mp3',
  },
  {
    id: '23_lam', order: 23, arabic: 'ل',
    forms: { isolated: 'ل', initial: 'لـ', medial: 'ـلـ', final: 'ـل' },
    nameTr: 'Lam', nameEn: 'Lam', phonetic: 'l', category: 'ince',
    makhrajTr: 'Dil ucu üst diş etlerine değerek ince ve akıcı bir l sesi verir.',
    makhrajEn: 'Smooth, clear "l" with the tip of the tongue touching the upper gums.',
    fathaAr: 'لَ', fathaRead: 'le', kasraAr: 'لِ', kasraRead: 'li', dammaAr: 'لُ', dammaRead: 'lü',
    sampleWordAr: 'ٱلْعَـٰلَمِينَ', sampleWordRead: 'el-âlemîn', sampleWordTr: 'Âlemlerin', sampleWbwAudio: 'wbw/001_002_004.mp3',
  },
  {
    id: '24_mim', order: 24, arabic: 'م',
    forms: { isolated: 'م', initial: 'مـ', medial: 'ـمـ', final: 'ـم' },
    nameTr: 'Mim', nameEn: 'Meem', phonetic: 'm', category: 'ince',
    makhrajTr: 'İki dudak yumuşakça birleşerek geniz tınısıyla m sesi verir.',
    makhrajEn: 'Produced softly by closing both lips with a gentle nasal resonance.',
    fathaAr: 'مَ', fathaRead: 'me', kasraAr: 'مِ', kasraRead: 'mi', dammaAr: 'مُ', dammaRead: 'mü',
    sampleWordAr: 'ٱلْمُسْتَقِيمَ', sampleWordRead: 'el-müstakîm', sampleWordTr: 'Dosdoğru', sampleWbwAudio: 'wbw/001_006_003.mp3',
  },
  {
    id: '25_nun', order: 25, arabic: 'ن',
    forms: { isolated: 'ن', initial: 'نـ', medial: 'ـنـ', final: 'ـن' },
    nameTr: 'Nun', nameEn: 'Noon', phonetic: 'n', category: 'ince',
    makhrajTr: 'Dil ucu üst diş etine değerek hafif geniz tınısıyla n sesi verir. Üstünde tek nokta vardır.',
    makhrajEn: 'Tip of the tongue touches the upper gum ridge; one dot above.',
    fathaAr: 'نَ', fathaRead: 'ne', kasraAr: 'نِ', kasraRead: 'ni', dammaAr: 'نُ', dammaRead: 'nü',
    sampleWordAr: 'نَسْتَعِينُ', sampleWordRead: 'nesteîn', sampleWordTr: 'Yardım dileriz', sampleWbwAudio: 'wbw/001_005_004.mp3',
  },
  {
    id: '26_vav', order: 26, arabic: 'و',
    forms: { isolated: 'و', initial: 'و', medial: 'ـو', final: 'ـو' },
    nameTr: 'Vav', nameEn: 'Waw', phonetic: 'v / w', category: 'ince',
    makhrajTr: 'İki dudak öne doğru yuvarlatılarak (dişler dudağa değmeden) v/w sesi çıkarılır.',
    makhrajEn: 'Rounded lips pushed gently forward (like English "w").',
    fathaAr: 'وَ', fathaRead: 've', kasraAr: 'وِ', kasraRead: 'vi', dammaAr: 'وُ', dammaRead: 'vü',
    sampleWordAr: 'وَلَا', sampleWordRead: 've lâ', sampleWordTr: 'Ve değil', sampleWbwAudio: 'wbw/001_007_008.mp3',
  },
  {
    id: '27_he', order: 27, arabic: 'ه',
    forms: { isolated: 'ه', initial: 'هـ', medial: 'ـهـ', final: 'ـه' },
    nameTr: 'He', nameEn: 'Ha (Soft)', phonetic: 'h', category: 'ince',
    makhrajTr: 'Boğazın en derininden yumuşak ve rahat bir h sesi olarak çıkar.',
    makhrajEn: 'Soft, relaxed "h" from the deepest part of the throat.',
    fathaAr: 'هَ', fathaRead: 'he', kasraAr: 'هِ', kasraRead: 'hi', dammaAr: 'هُ', dammaRead: 'hü',
    sampleWordAr: 'ٱهْدِنَا', sampleWordRead: 'ihdinâ', sampleWordTr: 'Bizi ilet', sampleWbwAudio: 'wbw/001_006_001.mp3',
  },
  {
    id: '28_ye', order: 28, arabic: 'ي',
    forms: { isolated: 'ي', initial: 'يـ', medial: 'ـيـ', final: 'ـي' },
    nameTr: 'Ye', nameEn: 'Ya', phonetic: 'y', category: 'ince',
    makhrajTr: 'Dil ortası üst damağa yaklaşarak y sesi verir. Altında iki nokta vardır.',
    makhrajEn: 'Middle of the tongue rises toward the palate for a clear "y" sound.',
    fathaAr: 'يَ', fathaRead: 'ye', kasraAr: 'يِ', kasraRead: 'yi', dammaAr: 'يُ', dammaRead: 'yü',
    sampleWordAr: 'يَوْمِ', sampleWordRead: 'yevmi', sampleWordTr: 'Günü', sampleWbwAudio: 'wbw/001_004_002.mp3',
  },
];

export interface ReadingRuleLesson {
  id: string;
  titleTr: string;
  titleEn: string;
  symbol: string;
  badgeColor: string;
  summaryTr: string;
  summaryEn: string;
  examples: Array<{
    ar: string;
    read: string;
    tr: string;
    en: string;
    wbwAudio: string;
  }>;
}

export const HAREKE_AND_READING_LESSONS: ReadingRuleLesson[] = [
  {
    id: 'harekeler',
    titleTr: 'Üstün, Esre ve Ötre',
    titleEn: 'Fatha, Kasra & Damma',
    symbol: 'َ  ِ  ُ',
    badgeColor: 'amber',
    summaryTr: 'Üstün harfin üstünde (e/a), Esre altında (i/ı), Ötre üstünde kıvrık (u/ü) okutur.',
    summaryEn: 'Fatha (above) gives "a/e", Kasra (below) gives "i", and Damma (above) gives "u".',
    examples: [
      { ar: 'بِسْمِ', read: 'Bismi', tr: 'Adıyla', en: 'In the name', wbwAudio: 'wbw/001_001_001.mp3' },
      { ar: 'خَلَقَ', read: 'Halaka', tr: 'Yarattı', en: 'He created', wbwAudio: 'wbw/113_002_003.mp3' },
      { ar: 'قُلْ', read: 'Kul', tr: 'De ki', en: 'Say', wbwAudio: 'wbw/112_001_001.mp3' },
    ],
  },
  {
    id: 'cezim',
    titleTr: 'Cezim (Sükûn — Bağlama)',
    titleEn: 'Sukoon (Connecting Sound)',
    symbol: 'ْ',
    badgeColor: 'sky',
    summaryTr: 'Üzerinde cezim olan harf harekesizdir; kendinden önceki harfe bağlanarak okunur.',
    summaryEn: 'A letter with Sukoon has no vowel and connects directly to the preceding letter.',
    examples: [
      { ar: 'ٱلْحَمْدُ', read: 'El-hamdü', tr: 'Hamd', en: 'All praise', wbwAudio: 'wbw/001_002_001.mp3' },
      { ar: 'نَعْبُدُ', read: 'Na‘büdü', tr: 'Kulluk ederiz', en: 'We worship', wbwAudio: 'wbw/001_005_002.mp3' },
      { ar: 'لَمْ', read: 'Lem', tr: 'Değildir / Olmadı', en: 'Not', wbwAudio: 'wbw/112_003_001.mp3' },
    ],
  },
  {
    id: 'sedde',
    titleTr: 'Şedde (Çift Okuma)',
    titleEn: 'Shaddah (Doubled Letter)',
    symbol: 'ّ',
    badgeColor: 'emerald',
    summaryTr: 'Şeddeli harf iki kere okunur: önce cezimli gibi tutulur, sonra kendi harekesiyle açılır.',
    summaryEn: 'A letter with Shaddah is pronounced twice: held firmly first, then released with its vowel.',
    examples: [
      { ar: 'رَبِّ', read: 'Rab-bi', tr: 'Rabbi', en: 'Lord', wbwAudio: 'wbw/001_002_003.mp3' },
      { ar: 'إِيَّاكَ', read: 'İy-yâke', tr: 'Yalnız sana', en: 'You alone', wbwAudio: 'wbw/001_005_001.mp3' },
      { ar: 'ٱلصَّمَدُ', read: 'Es-samedü', tr: 'Her şeyin muhtaç olduğu', en: 'The Eternal', wbwAudio: 'wbw/112_002_002.mp3' },
    ],
  },
  {
    id: 'tenvin',
    titleTr: 'Tenvin (Çift Hareke — en / in / ün)',
    titleEn: 'Tanween (-an / -in / -un)',
    symbol: 'ً  ٍ  ٌ',
    badgeColor: 'violet',
    summaryTr: 'İki üstün (-en/-an), iki esre (-in) ve iki ötre (-ün/-un) kelimenin sonuna n sesi ekler.',
    summaryEn: 'Double vowels at the end of a word add an "n" sound: -an, -in, or -un.',
    examples: [
      { ar: 'أَحَدٌ', read: 'Ehadün', tr: 'Birdir / Tektir', en: 'One', wbwAudio: 'wbw/112_001_004.mp3' },
      { ar: 'أَفْوَاجًا', read: 'Efvâcen', tr: 'Bölük bölük', en: 'In crowds', wbwAudio: 'wbw/110_002_007.mp3' },
      { ar: 'مَّسَدٍ', read: 'Mesedin', tr: 'Bükülmüş liften', en: 'Of palm fiber', wbwAudio: 'wbw/111_005_005.mp3' },
    ],
  },
  {
    id: 'med',
    titleTr: 'Med (Uzatma & Çeker)',
    titleEn: 'Madd (Elongation)',
    symbol: 'ٓ  ٰ',
    badgeColor: 'rose',
    summaryTr: 'Elif, Vav, Ye veya dalgalı med işareti sesi 2 ila 4 elif miktarı uzatır.',
    summaryEn: 'Elongation letters and the wavy Madd sign stretch the vowel smoothly (2–4 counts).',
    examples: [
      { ar: 'ٱلرَّحْمَـٰنِ', read: 'Er-rahmâni', tr: 'Rahmân', en: 'Most Gracious', wbwAudio: 'wbw/001_001_003.mp3' },
      { ar: 'جَآءَ', read: 'Câââe', tr: 'Geldiği zaman', en: 'Comes', wbwAudio: 'wbw/110_001_002.mp3' },
      { ar: 'ٱلضَّآلِّينَ', read: 'Ed-dâââllîn', tr: 'Sapıtanlar', en: 'Those astray', wbwAudio: 'wbw/001_007_009.mp3' },
    ],
  },
];

export interface TajweedGuideItem {
  id:
    | 'med'
    | 'gunne'
    | 'kalkale'
    | 'lafzatullah'
    | 'ihfa'
    | 'izhar'
    | 'idgam'
    | 'iklab'
    | 'sakin_mim'
    | 'ra_hukmu'
    | 'semsi_kameri'
    | 'vakif';
  level: 'temel' | 'ileri';
  titleTr: string;
  titleEn: string;
  colorClass: string;
  dotColor: string;
  descTr: string;
  descEn: string;
  exampleAr: string;
  exampleRead: string;
  wbwAudio: string;
}

export const TAJWEED_GUIDE: TajweedGuideItem[] = [
  {
    id: 'med',
    level: 'temel',
    titleTr: '1. Med (Uzatma Kuralları)',
    titleEn: '1. Madd (Elongation)',
    colorClass: 'text-rose-700 dark:text-rose-300',
    dotColor: '#e11d48',
    descTr: 'Med harfleri (ا و ي) ve dalgalı med (ٓ) veya çeker (ٰ) bulunan yerde ses 2 ile 4–5 elif miktarı uzatılır.',
    descEn: 'Stretch the vowel smoothly for 2 to 4–5 counts where Madd letters or the Madd sign appear.',
    exampleAr: 'ٱلضَّآلِّينَ',
    exampleRead: 'ed-dâââllîn (Fâtiha 7)',
    wbwAudio: 'wbw/001_007_009.mp3',
  },
  {
    id: 'gunne',
    level: 'temel',
    titleTr: '2. Gunne (Genizden Tutma)',
    titleEn: '2. Ghunnah (Nasal Hold)',
    colorClass: 'text-emerald-700 dark:text-emerald-300',
    dotColor: '#059669',
    descTr: 'Şeddeli Nûn (نّ) ve Şeddeli Mîm (مّ) harflerinde ses genizde ~1,5 elif tutularak yumuşak okunur.',
    descEn: 'Hold the nasal sound for ~2 beats on doubled Noon (نّ) or Meem (مّ).',
    exampleAr: 'ٱلنَّاسِ',
    exampleRead: 'en-nnâs (Nâs 1)',
    wbwAudio: 'wbw/114_001_004.mp3',
  },
  {
    id: 'kalkale',
    level: 'temel',
    titleTr: '3. Kalkale (Vurgulu Sekme)',
    titleEn: '3. Qalqalah (Echo Bounce)',
    colorClass: 'text-sky-700 dark:text-sky-300',
    dotColor: '#0284c7',
    descTr: 'ق ط ب ج د (Kutbu Ced) harfleri cezimli olunca harfi yutmadan hafifçe sekerek net okunur.',
    descEn: 'Letters ق ط ب ج د with Sukoon bounce lightly with a crisp echoing release.',
    exampleAr: 'يَلِدْ',
    exampleRead: 'yelid(e) (İhlâs 3)',
    wbwAudio: 'wbw/112_003_002.mp3',
  },
  {
    id: 'lafzatullah',
    level: 'temel',
    titleTr: '4. Lafzatullah (Allah Lafzı)',
    titleEn: '4. Lafzatullah (Name of Allah)',
    colorClass: 'text-amber-700 dark:text-amber-300',
    dotColor: '#d97706',
    descTr: 'Önceki hareke üstün/ötreyse kalın (Allâh), esreyse ince (Bismillâhi) okunur.',
    descEn: 'Pronounced heavy after fatha/damma (Allāh) and light after kasra (Billāhi).',
    exampleAr: 'ٱللَّهُ',
    exampleRead: 'Allâhü (İhlâs 1)',
    wbwAudio: 'wbw/112_001_003.mp3',
  },
  {
    id: 'ihfa',
    level: 'ileri',
    titleTr: '5. İhfâ (Gizleyerek Okuma)',
    titleEn: '5. Ikhfa (Concealing Noon)',
    colorClass: 'text-violet-700 dark:text-violet-300',
    dotColor: '#7c3aed',
    descTr: 'Sakin Nûn (نْ) veya Tenvîn’den sonra 15 ihfâ harfi gelince nûn sesi dil damağa değmeden genizden gizlenir.',
    descEn: 'Hide the Noon sound softly in the nose before any of the 15 Ikhfa letters.',
    exampleAr: 'مِن شَرِّ مَا خَلَقَ',
    exampleRead: 'min(g) şerri mâ halak (Felak 2)',
    wbwAudio: 'https://everyayah.com/data/Husary_Muallim_128kbps/113002.mp3',
  },
  {
    id: 'izhar',
    level: 'ileri',
    titleTr: '6. İzhâr (Açık ve Net Okuma)',
    titleEn: '6. Izhar (Clear Pronunciation)',
    colorClass: 'text-teal-700 dark:text-teal-300',
    dotColor: '#0d9488',
    descTr: 'Sakin Nûn veya Tenvîn’den sonra 6 boğaz harfi (ء ه ع ح غ خ) gelince nûn hiç gizlenmeden açıkça okunur.',
    descEn: 'Pronounce Noon clearly without nasal hiding before the 6 throat letters (ء ه ع ح غ خ).',
    exampleAr: 'أَنْعَمْتَ',
    exampleRead: 'en‘amte (Fâtiha 7)',
    wbwAudio: 'wbw/001_007_003.mp3',
  },
  {
    id: 'idgam',
    level: 'ileri',
    titleTr: '7. İdğâm (Harfleri Birbirine Katma)',
    titleEn: '7. Idgham (Merging Letters)',
    colorClass: 'text-indigo-700 dark:text-indigo-300',
    dotColor: '#4f46e5',
    descTr: 'Sakin Nûn/Tenvîn’den sonra ي م ن و (gunneli) veya ل ر (gunnesiz) gelince ilk harf ikinciye katılır.',
    descEn: 'Merge Noon/Tanween into ي م ن و (with ghunnah) or ل ر (without ghunnah).',
    exampleAr: 'وَلَمْ يَكُن لَّهُۥ',
    exampleRead: 've lem yekül-lehû (İhlâs 4)',
    wbwAudio: 'https://everyayah.com/data/Husary_Muallim_128kbps/112004.mp3',
  },
  {
    id: 'iklab',
    level: 'ileri',
    titleTr: '8. İklâb (Nûn’u Mîm’e Çevirme)',
    titleEn: '8. Iqlab (Noon to Meem)',
    colorClass: 'text-fuchsia-700 dark:text-fuchsia-300',
    dotColor: '#c026d3',
    descTr: 'Sakin Nûn veya Tenvîn’den sonra ب (Be) harfi gelince nûn sesi dudaklar hafifçe yaklaşarak “m”ye döner.',
    descEn: 'When Noon/Tanween is followed by ب (Ba), it smoothly turns into a light nasal Meem.',
    exampleAr: 'لَيُنۢبَذَنَّ',
    exampleRead: 'leyümbezenne (Hümeze 4)',
    wbwAudio: 'https://everyayah.com/data/Husary_Muallim_128kbps/104004.mp3',
  },
  {
    id: 'sakin_mim',
    level: 'ileri',
    titleTr: '9. Sakin Mîm Kuralları',
    titleEn: '9. Meem Sakinah Rules',
    colorClass: 'text-cyan-700 dark:text-cyan-300',
    dotColor: '#0891b2',
    descTr: 'Cezimli Mîm’den (مْ) sonra ب gelirse dudaktan ihfâ, م gelirse gunneli idğâm, diğer harflerde açık okunur.',
    descEn: 'Meem with Sukoon hides softly before ب, merges with nasal hold before م, and is clear elsewhere.',
    exampleAr: 'تَرْمِيهِم بِحِجَارَةٍ',
    exampleRead: 'termîhim bi-hicâratin (Fîl 4)',
    wbwAudio: 'https://everyayah.com/data/Husary_Muallim_128kbps/105004.mp3',
  },
  {
    id: 'ra_hukmu',
    level: 'ileri',
    titleTr: '10. Râ (ر) Harfinin Hükmü',
    titleEn: '10. Rules of Letter Ra (ر)',
    colorClass: 'text-orange-700 dark:text-orange-300',
    dotColor: '#ea580c',
    descTr: 'Râ harfi üstün veya ötre alınca kalın (Rabbi), esre alınca ince (Min şerri) okunur.',
    descEn: 'Ra is heavy with fatha or damma (Rabbi) and light with kasra (Min sharri).',
    exampleAr: 'رَبِّ',
    exampleRead: 'Rabbi (kalın Râ • Fâtiha 2)',
    wbwAudio: 'wbw/001_002_003.mp3',
  },
  {
    id: 'semsi_kameri',
    level: 'ileri',
    titleTr: '11. Şemsî & Kamerî (El Takısı — ال)',
    titleEn: '11. Sun & Moon Letters (ال)',
    colorClass: 'text-lime-700 dark:text-lime-300',
    dotColor: '#65a30d',
    descTr: 'Şemsî harflerde Lâm okunmaz, sonraki harf şeddeli okunur (Er-Rahmân); Kamerî harflerde Lâm okunur (El-Hamdü).',
    descEn: 'In Sun letters Lam merges into the next letter (Ar-Rahman); in Moon letters Lam is pronounced (Al-Hamdu).',
    exampleAr: 'ٱلرَّحْمَـٰنِ',
    exampleRead: 'er-Rahmâni (Şemsî • Fâtiha 1)',
    wbwAudio: 'wbw/001_001_003.mp3',
  },
  {
    id: 'vakif',
    level: 'ileri',
    titleTr: '12. Durak (Secâvend) İşaretleri',
    titleEn: '12. Waqf (Stopping Signs)',
    colorClass: 'text-slate-700 dark:text-slate-300',
    dotColor: '#475569',
    descTr: 'Ayet içinde م (mutlaka dur), ط / قلى (durmak evlâ), ج (durulabilir), لا (durmadan geç) işaretlerine dikkat edilir.',
    descEn: 'Key pause signs: م (must stop), ط/قلى (better to stop), ج (optional), لا (do not stop).',
    exampleAr: 'إِيَّاكَ نَعْبُدُ وَإِيَّاكَ نَسْتَعِينُ',
    exampleRead: 'Ayet sonunda nefes verip durulur (Fâtiha 5)',
    wbwAudio: 'https://everyayah.com/data/Husary_Muallim_128kbps/001005.mp3',
  },
];

export function detectWordTajweed(textUthmani: string): TajweedGuideItem['id'] | null {
  if (!textUthmani) return null;
  if (/للَّه|ٱللَّه|اللَّه/.test(textUthmani)) return 'lafzatullah';
  if (/ٓ/.test(textUthmani)) return 'med';
  if (/[نم]ّ/.test(textUthmani)) return 'gunne';
  if (/نۢ|ۭ/.test(textUthmani)) return 'iklab';
  if (/[قطبجد][ْۡ]/.test(textUthmani)) return 'kalkale';
  if (/ن[ْۡ][ءهعحغخ]/.test(textUthmani)) return 'izhar';
  return null;
}

export interface LearningReciter {
  id: string;
  everyAyahFolder: string;
  quranComReciterId: number; // Millisecond-exact word-timing segments on api.quran.com v4
  nameTr: string;
  nameEn: string;
  shortNameTr: string;
  shortNameEn: string;
  styleTr: string;
  styleEn: string;
  slowTier?: boolean; // Doğal olarak en yavaş / öğrenme odaklı okuyuş
}

// %100 DOĞRULANMIŞ, STÜDYO NETLİĞİNDE YETİŞKİN ERKEK MUALLİM & HAFIZLAR — SIFIR KADIN / ÇOCUK SESİ
export const LEARNING_MALE_RECITERS: LearningReciter[] = [
  {
    id: 'husary_muallim',
    everyAyahFolder: 'Husary_Muallim_128kbps',
    quranComReciterId: 12,
    nameTr: 'Mahmud Halil el-Husarî (Muallim)',
    nameEn: 'Mahmoud Khalil Al-Husary (Teacher)',
    shortNameTr: 'Husarî (Muallim)',
    shortNameEn: 'Husary (Teacher)',
    styleTr: 'Stüdyo netliğinde yavaş öğretim okuyuşu',
    styleEn: 'Studio-clear slow teacher recitation',
    slowTier: true,
  },
  {
    id: 'abdulbasit_mujawwad',
    everyAyahFolder: 'Abdul_Basit_Mujawwad_128kbps',
    quranComReciterId: 1,
    nameTr: 'Abdülbâsit Abdüssamed (Mücevved)',
    nameEn: 'Abdul Basit Abdus Samad (Mujawwad)',
    shortNameTr: 'Abdülbâsit (Mücevved)',
    shortNameEn: 'Abdul Basit (Slow)',
    styleTr: 'Doğal çok yavaş, berrak makamlı okuyuş',
    styleEn: 'Naturally very slow, crystal-clear mujawwad',
    slowTier: true,
  },
  {
    id: 'minshawi_murattal',
    everyAyahFolder: 'Minshawy_Murattal_128kbps',
    quranComReciterId: 9,
    nameTr: 'Muhammed Sıddık el-Minşâvî (Murattel)',
    nameEn: 'Al-Minshawi (Murattal — Solo)',
    shortNameTr: 'Minşâvî (Murattel)',
    shortNameEn: 'Minshawi (Murattal)',
    styleTr: 'Stüdyo netliğinde tek başına klasik okuyuş',
    styleEn: 'Studio-clear solo classic recitation',
  },
  {
    id: 'abdulbasit',
    everyAyahFolder: 'Abdul_Basit_Murattal_192kbps',
    quranComReciterId: 2,
    nameTr: 'Abdülbâsit Abdüssamed (Murattel)',
    nameEn: 'Abdul Basit Abdus Samad (Murattal)',
    shortNameTr: 'Abdülbâsit (Murattel)',
    shortNameEn: 'Abdul Basit',
    styleTr: '192 kbps klasik belirgin mahreçli murattel',
    styleEn: '192 kbps classic murattal with crisp articulation',
  },
  {
    id: 'afasy',
    everyAyahFolder: 'Alafasy_128kbps',
    quranComReciterId: 7,
    nameTr: 'Mişârî Râşid el-Afâsî',
    nameEn: 'Mishary Rashid Alafasy',
    shortNameTr: 'Mişârî el-Afâsî',
    shortNameEn: 'Mishary Alafasy',
    styleTr: 'Akıcı, berrak ve huzurlu okuyuş',
    styleEn: 'Clear, soothing modern recitation',
  },
  {
    id: 'shuraym',
    everyAyahFolder: 'Saood_ash-Shuraym_128kbps',
    quranComReciterId: 10,
    nameTr: 'Suûd eş-Şüreym (Kâbe İmamı)',
    nameEn: 'Saud Al-Shuraim (Imam of Makkah)',
    shortNameTr: 'eş-Şüreym (Kâbe)',
    shortNameEn: 'Al-Shuraim',
    styleTr: 'Tok, belirgin ve ezbere uygun okuyuş',
    styleEn: 'Crisp, clear memorization-friendly recitation',
  },
  {
    id: 'shatri',
    everyAyahFolder: 'Abu_Bakr_Ash-Shaatree_128kbps',
    quranComReciterId: 4,
    nameTr: 'Ebû Bekir eş-Şâtırî',
    nameEn: 'Abu Bakr Al-Shatri',
    shortNameTr: 'eş-Şâtırî',
    shortNameEn: 'Al-Shatri',
    styleTr: 'Modern, tertemiz mahreçli ve huzurlu',
    styleEn: 'Modern, calm & ultra-clear articulation',
  },
];

export interface QuickLearnSurah {
  surahNumber: number;
  nameTr: string;
  nameEn: string;
  arabicName: string;
  ayahCount: number;
  tagTr: string;
  tagEn: string;
  focusAyah?: number; // örn. Ayetel Kürsi için 255
}

export const NAMAZ_SURAHS_QUICK: QuickLearnSurah[] = [
  { surahNumber: 1, nameTr: 'Fâtiha', nameEn: 'Al-Fatihah', arabicName: 'الفاتحة', ayahCount: 7, tagTr: 'Her rekâtta', tagEn: 'Every rakah' },
  { surahNumber: 112, nameTr: 'İhlâs', nameEn: 'Al-Ikhlas', arabicName: 'الإخلاص', ayahCount: 4, tagTr: 'En kolay başlangıç', tagEn: 'Easiest start' },
  { surahNumber: 108, nameTr: 'Kevser', nameEn: 'Al-Kawthar', arabicName: 'الكوثر', ayahCount: 3, tagTr: '3 ayet', tagEn: '3 verses' },
  { surahNumber: 113, nameTr: 'Felak', nameEn: 'Al-Falaq', arabicName: 'الفلق', ayahCount: 5, tagTr: 'Korunma suresi', tagEn: 'Protection' },
  { surahNumber: 114, nameTr: 'Nâs', nameEn: 'An-Nas', arabicName: 'الناس', ayahCount: 6, tagTr: 'Korunma suresi', tagEn: 'Protection' },
  { surahNumber: 103, nameTr: 'Asr', nameEn: 'Al-Asr', arabicName: 'العصر', ayahCount: 3, tagTr: '3 ayet', tagEn: '3 verses' },
  { surahNumber: 110, nameTr: 'Nasr', nameEn: 'An-Nasr', arabicName: 'النصر', ayahCount: 3, tagTr: '3 ayet', tagEn: '3 verses' },
  { surahNumber: 109, nameTr: 'Kâfirûn', nameEn: 'Al-Kafirun', arabicName: 'الكافرون', ayahCount: 6, tagTr: 'Namaz suresi', tagEn: 'Prayer surah' },
  { surahNumber: 105, nameTr: 'Fîl', nameEn: 'Al-Fil', arabicName: 'الفيل', ayahCount: 5, tagTr: 'Namaz suresi', tagEn: 'Prayer surah' },
  { surahNumber: 106, nameTr: 'Kureyş', nameEn: 'Quraysh', arabicName: 'قريش', ayahCount: 4, tagTr: 'Namaz suresi', tagEn: 'Prayer surah' },
  { surahNumber: 107, nameTr: 'Mâûn', nameEn: 'Al-Maun', arabicName: 'الماعون', ayahCount: 7, tagTr: 'Namaz suresi', tagEn: 'Prayer surah' },
  { surahNumber: 2, nameTr: 'Âyetel Kürsî', nameEn: 'Ayat al-Kursi', arabicName: 'آية الكرسي', ayahCount: 1, tagTr: 'Bakara 255', tagEn: 'Al-Baqarah 255', focusAyah: 255 },
];

export interface WbwWord {
  id: number;
  position: number;
  textUthmani: string;
  transliteration: string;
  translation: string;
  audioUrl: string | null;
  isEndMarker: boolean;
}

export interface WbwVerse {
  verseNumber: number;
  verseKey: string;
  words: WbwWord[];
  fullTranslation: string;
}

export function getQuranComTranslationId(lang: string): number {
  switch (lang) {
    case 'tr': return 77;  // Diyanet İşleri Başkanlığı Meali
    case 'en': return 85;  // M.A.S. Abdel Haleem
    case 'de': return 27;  // Frank Bubenheim & Nadeem
    case 'fr': return 31;  // Muhammad Hamidullah
    case 'es': return 83;  // Sheikh Isa Garcia
    default: return 85;
  }
}

export function getQuranComWbwLang(lang: string): string {
  if (['tr', 'en', 'de', 'fr', 'es', 'ar'].includes(lang)) return lang;
  return 'en';
}

// Çevrimdışı anında açılan Fâtiha Suresi yedeği (internet yoksa bile sıfır bekleme)
export const OFFLINE_FATIHA_WBW: WbwVerse[] = [
  {
    verseNumber: 1,
    verseKey: '1:1',
    fullTranslation: 'Rahmân ve Rahîm olan Allah’ın adıyla.',
    words: [
      { id: 1, position: 1, textUthmani: 'بِسْمِ', transliteration: 'Bismi', translation: 'Adıyla', audioUrl: 'wbw/001_001_001.mp3', isEndMarker: false },
      { id: 2, position: 2, textUthmani: 'ٱللَّهِ', transliteration: 'llâhi', translation: 'Allah’ın', audioUrl: 'wbw/001_001_002.mp3', isEndMarker: false },
      { id: 3, position: 3, textUthmani: 'ٱلرَّحْمَـٰنِ', transliteration: 'er-Rahmâni', translation: 'Rahmân', audioUrl: 'wbw/001_001_003.mp3', isEndMarker: false },
      { id: 4, position: 4, textUthmani: 'ٱلرَّحِيمِ', transliteration: 'er-Rahîm', translation: 'Rahîm', audioUrl: 'wbw/001_001_004.mp3', isEndMarker: false },
    ],
  },
  {
    verseNumber: 2,
    verseKey: '1:2',
    fullTranslation: 'Hamd, âlemlerin Rabbi olan Allah’a mahsustur.',
    words: [
      { id: 5, position: 1, textUthmani: 'ٱلْحَمْدُ', transliteration: 'El-hamdü', translation: 'Hamd', audioUrl: 'wbw/001_002_001.mp3', isEndMarker: false },
      { id: 6, position: 2, textUthmani: 'لِلَّهِ', transliteration: 'lillâhi', translation: 'Allah’adır', audioUrl: 'wbw/001_002_002.mp3', isEndMarker: false },
      { id: 7, position: 3, textUthmani: 'رَبِّ', transliteration: 'Rabbi', translation: 'Rabbi', audioUrl: 'wbw/001_002_003.mp3', isEndMarker: false },
      { id: 8, position: 4, textUthmani: 'ٱلْعَـٰلَمِينَ', transliteration: 'l-âlemîn', translation: 'âlemlerin', audioUrl: 'wbw/001_002_004.mp3', isEndMarker: false },
    ],
  },
  {
    verseNumber: 3,
    verseKey: '1:3',
    fullTranslation: 'O, Rahmân’dır ve Rahîm’dir.',
    words: [
      { id: 9, position: 1, textUthmani: 'ٱلرَّحْمَـٰنِ', transliteration: 'Er-Rahmâni', translation: 'Rahmân', audioUrl: 'wbw/001_003_001.mp3', isEndMarker: false },
      { id: 10, position: 2, textUthmani: 'ٱلرَّحِيمِ', transliteration: 'er-Rahîm', translation: 'Rahîm', audioUrl: 'wbw/001_003_002.mp3', isEndMarker: false },
    ],
  },
  {
    verseNumber: 4,
    verseKey: '1:4',
    fullTranslation: 'Ceza (hesap) gününün sahibidir.',
    words: [
      { id: 11, position: 1, textUthmani: 'مَـٰلِكِ', transliteration: 'Mâliki', translation: 'Sahibi', audioUrl: 'wbw/001_004_001.mp3', isEndMarker: false },
      { id: 12, position: 2, textUthmani: 'يَوْمِ', transliteration: 'yevmi', translation: 'gününün', audioUrl: 'wbw/001_004_002.mp3', isEndMarker: false },
      { id: 13, position: 3, textUthmani: 'ٱلدِّينِ', transliteration: 'd-dîn', translation: 'din / hesap', audioUrl: 'wbw/001_004_003.mp3', isEndMarker: false },
    ],
  },
  {
    verseNumber: 5,
    verseKey: '1:5',
    fullTranslation: '(Rabbimiz!) Ancak sana kulluk eder ve yalnız senden yardım dileriz.',
    words: [
      { id: 14, position: 1, textUthmani: 'إِيَّاكَ', transliteration: 'İyyâke', translation: 'Yalnız sana', audioUrl: 'wbw/001_005_001.mp3', isEndMarker: false },
      { id: 15, position: 2, textUthmani: 'نَعْبُدُ', transliteration: 'na‘büdü', translation: 'kulluk ederiz', audioUrl: 'wbw/001_005_002.mp3', isEndMarker: false },
      { id: 16, position: 3, textUthmani: 'وَإِيَّاكَ', transliteration: 've iyyâke', translation: 've yalnız senden', audioUrl: 'wbw/001_005_003.mp3', isEndMarker: false },
      { id: 17, position: 4, textUthmani: 'نَسْتَعِينُ', transliteration: 'nesteîn', translation: 'yardım dileriz', audioUrl: 'wbw/001_005_004.mp3', isEndMarker: false },
    ],
  },
  {
    verseNumber: 6,
    verseKey: '1:6',
    fullTranslation: 'Bizi dosdoğru yola ilet.',
    words: [
      { id: 18, position: 1, textUthmani: 'ٱهْدِنَا', transliteration: 'İhdinâ', translation: 'Bizi ilet', audioUrl: 'wbw/001_006_001.mp3', isEndMarker: false },
      { id: 19, position: 2, textUthmani: 'ٱلصِّرَٰطَ', transliteration: 's-sırâta', translation: 'yola', audioUrl: 'wbw/001_006_002.mp3', isEndMarker: false },
      { id: 20, position: 3, textUthmani: 'ٱلْمُسْتَقِيمَ', transliteration: 'l-müstakîm', translation: 'dosdoğru', audioUrl: 'wbw/001_006_003.mp3', isEndMarker: false },
    ],
  },
  {
    verseNumber: 7,
    verseKey: '1:7',
    fullTranslation: 'Kendilerine nimet verdiklerinin yoluna; gazaba uğrayanların ve sapıtanlarınkine değil.',
    words: [
      { id: 21, position: 1, textUthmani: 'صِرَٰطَ', transliteration: 'Sırâta', translation: 'Yoluna', audioUrl: 'wbw/001_007_001.mp3', isEndMarker: false },
      { id: 22, position: 2, textUthmani: 'ٱلَّذِينَ', transliteration: 'llezîne', translation: 'o kimselerin ki', audioUrl: 'wbw/001_007_002.mp3', isEndMarker: false },
      { id: 23, position: 3, textUthmani: 'أَنْعَمْتَ', transliteration: 'en‘amte', translation: 'nimet verdin', audioUrl: 'wbw/001_007_003.mp3', isEndMarker: false },
      { id: 24, position: 4, textUthmani: 'عَلَيْهِمْ', transliteration: 'aleyhim', translation: 'onlara', audioUrl: 'wbw/001_007_004.mp3', isEndMarker: false },
      { id: 25, position: 5, textUthmani: 'غَيْرِ', transliteration: 'gayri', translation: 'değil', audioUrl: 'wbw/001_007_005.mp3', isEndMarker: false },
      { id: 26, position: 6, textUthmani: 'ٱلْمَغْضُوبِ', transliteration: 'l-magdûbi', translation: 'gazaba uğrayanların', audioUrl: 'wbw/001_007_006.mp3', isEndMarker: false },
      { id: 27, position: 7, textUthmani: 'عَلَيْهِمْ', transliteration: 'aleyhim', translation: 'kendilerine', audioUrl: 'wbw/001_007_007.mp3', isEndMarker: false },
      { id: 28, position: 8, textUthmani: 'وَلَا', transliteration: 've lâ', translation: 've değil', audioUrl: 'wbw/001_007_008.mp3', isEndMarker: false },
      { id: 29, position: 9, textUthmani: 'ٱلضَّآلِّينَ', transliteration: 'd-dâllîn', translation: 'sapıtanların', audioUrl: 'wbw/001_007_009.mp3', isEndMarker: false },
    ],
  },
];
