// 11 Dilde Tam Arayüz Çeviri Motoru (Apple App Store & Küresel Yayın Hazırlığı)
// Desteklenen diller: tr, en, ar (RTL), ku, de, fr, es, id, ru, ur (RTL), ms

import { LanguageCode } from './translations';

export const QURAN_TRANSLATION_EDITIONS: Record<LanguageCode, { id: string; label: string }> = {
  tr: { id: 'tr.diyanet', label: 'Diyanet Meali' },
  en: { id: 'en.sahih', label: 'Saheeh International' },
  ar: { id: 'ar.muyassar', label: 'التفسير الميسر' },
  ku: { id: 'ku.asan', label: 'ته‌فسیری ئاسان (Kurdî)' },
  de: { id: 'de.bubenheim', label: 'Bubenheim & Elyas' },
  fr: { id: 'fr.hamidullah', label: 'Muhammad Hamidullah' },
  es: { id: 'es.cortes', label: 'Julio Cortés' },
  id: { id: 'id.indonesian', label: 'Kemenag Indonesia' },
  ru: { id: 'ru.kuliev', label: 'Эльмир Кулиев' },
  ur: { id: 'ur.jalandhry', label: 'فتح محمد جالندھری' },
  ms: { id: 'ms.basmeih', label: 'Abdullah Basmeih' },
};

export const RTL_LANGUAGES: Set<LanguageCode> = new Set(['ar', 'ur']);

export interface AppUiStrings {
  // Uygulama & Üst Çubuk
  appTitle: string;
  newChat: string;
  shareApp: string;
  themesBtn: string;
  nextTheme: string;
  langLabel: string;
  freeBgFooter: string;

  // Yan Menü Grupları
  grpMain: string;
  grpSearch: string;
  grpLibrary: string;
  grpTools: string;

  // Yan Menü Öğeleri
  navEzan: string;
  navQuran: string;
  navHadith: string;
  navIlmihal: string;
  navKaaba: string;
  navIbadetTools: string;
  navDaily: string;
  navPersonal: string;
  navGuided: string;
  navAiChat: string;
  navLovedOnes: string;
  navCategories20: string;
  navNiyetSearch: string;
  navIbadetDuas: string;
  navEsma: string;
  navQuranLib: string;
  navHadithLib: string;
  navKutubLib: string;
  navImamsLib: string;
  navProphetsLib: string;
  navHisnLib: string;
  navEzkarLib: string;
  navSurahLib: string;
  navRecipeLib: string;
  navKids: string;
  navTasbih: string;
  navJournal: string;
  navCalendar: string;
  navFavorites: string;
  navDevices: string;

  // Ezan Vakitleri
  prayerFajr: string;
  prayerSunrise: string;
  prayerDhuhr: string;
  prayerAsr: string;
  prayerMaghrib: string;
  prayerIsha: string;
  findGps: string;
  changeCity: string;
  shareTimes: string;
  nextPrayer: string;
  currentPrayer: string;
  selectedAdhan: string;
  listenAdhan: string;
  stopAdhan: string;
  localTimeSahur: string;
  midnight: string;
  tahajjud: string;
  kerahetSafe: string;
  ramadanMode: string;
  ramadanModeOn: string;
  iftarCountdown: string;
  sahurCountdown: string;
  fastingDuration: string;
  tabToday: string;
  tabAdhans: string;
  tabMosques: string;
  tabImsakiye: string;
  tabQibla: string;
  tabAdhanDua: string;
  calcSettingsTitle: string;
  calcMethodLabel: string;
  asrMethodLabel: string;
  preAlertLabel: string;
  manualOffsetTitle: string;
  perPrayerMuezzinTitle: string;
  nearbyMosquesTitle: string;
  directions: string;
  openGoogleMaps: string;
  qiblaAngle: string;
  distanceKaaba: string;
  previewPlay: string;
  stop: string;
  setDefaultAdhan: string;
  defaultBadge: string;
  selectedBadge: string;

  // Kur'an-ı Kerim (604 Sayfa Mushaf)
  quranTitle: string;
  quranSubtitle: string;
  hatimProgress: string;
  continueReading: string;
  continuePageBtn: string;
  openMushafBtn: string;
  quickOpen: string;
  pageWord: string;
  juzWord: string;
  surahWord: string;
  ayahWord: string;
  tab114Surahs: string;
  tab30Juz: string;
  tabBookmarks: string;
  indexBtn: string;
  bookModeBtn: string;
  cardsModeBtn: string;
  fontSettingsBtn: string;
  listenPageBtn: string;
  listenSurahBtn: string;
  iStoppedHereBtn: string;
  showPageMealBtn: string;
  pageMealOnBtn: string;
  prevPageBtn: string;
  nextPageBtn: string;
  goBtn: string;
  mealLabel: string;

  // Zikirmatik, Kaza & Dini Günler
  toolsHeroTitle: string;
  toolsHeroSubtitle: string;
  tabZikir: string;
  tabKaza: string;
  tabHolyDays: string;
  tesbihat33Btn: string;
  freeZikirBtn: string;
  todayLabel: string;
  totalLabel: string;
  tapToCount: string;
  resetCounter: string;
  targetLabel: string;
  remainingPrayers: string;
  remainingFasts: string;
  completedLabel: string;
  prayedOneBtn: string;
  fastedOneBtn: string;
  nextHolyDay: string;
  daysLeft: string;
  todayExcl: string;
  prepareDayDuaBtn: string;

  // Canlı Kâbe
  kaabaTitle: string;
  kaabaSubtitle: string;
  kaabaMakkah: string;
  kaabaMadinah: string;
  liveBadge: string;
  liveQuranRadios: string;
  listen: string;

  // Ortak
  copy: string;
  copied: string;
  shareWhatsApp: string;
  saveToJournal: string;
  settingsTitle: string;
  themesLabel: string;
  turkishFontsLabel: string;
  arabicFontsLabel: string;
  fontSizeLabel: string;
}

const TR: AppUiStrings = {
  appTitle: 'Nur-u Dua & Ezan Programı',
  newChat: 'AI Dua Asistanı',
  shareApp: 'Programı Paylaş',
  themesBtn: '12 Tema & Yazı Tipi',
  nextTheme: 'Sonraki tema',
  langLabel: 'Dil / Language',
  freeBgFooter: 'Ücretsiz • Arka Plan Aktif',

  grpMain: 'Ezan, Kur’an, Hadis & İlmihal',
  grpSearch: 'Kategoriler & Arama',
  grpLibrary: 'Kaynaklar & İbadet Rehberi',
  grpTools: 'Araçlarım',

  navEzan: 'Ezan Vakitleri & Kıble',
  navQuran: 'Kur’an-ı Kerim (114 Sure)',
  navHadith: 'Sahih Hadisler (Her Gün 1 Hadis)',
  navIlmihal: 'Büyük İslam İlmihali',
  navKaaba: 'Canlı Kâbe & Kur’an (24/7)',
  navIbadetTools: 'Zikirler, Kaza & Kandiller',
  navDaily: 'Sabah & Akşam / 365 Gün',
  navPersonal: 'Kişisel Duam (Program)',
  navGuided: 'Rehberli Dua (9 Adım)',
  navAiChat: 'AI Dua Asistanı',
  navLovedOnes: 'Sevdiklerime Dua',
  navCategories20: 'İhtiyaca Göre 20 Kategori',
  navNiyetSearch: 'Niyet & Hacet Rehberi',
  navIbadetDuas: 'İbadet & Namaz Duaları',
  navEsma: 'Esmaül Hüsna (99 İsim)',
  navQuranLib: 'Surelerde Geçen Dualar',
  navHadithLib: 'Hadis Duaları',
  navKutubLib: 'Kütüb-ü Sitte Duaları',
  navImamsLib: 'Büyük İmamlar & Sahabe',
  navProphetsLib: 'Peygamber Duaları',
  navHisnLib: "Hısnü'l-Müslim Zikirleri",
  navEzkarLib: 'el-Ezkâr & Yeni Kaynaklar',
  navSurahLib: 'Faziletli Sureler',
  navRecipeLib: 'Esma Reçeteleri',
  navKids: 'Çocuklar İçin Dualar',
  navTasbih: 'Namaz Tesbihatı & Zikirler',
  navJournal: 'Dua Defteri & Ezberleme',
  navCalendar: 'Kandiller & Dini Günler',
  navFavorites: 'Favorilerim',
  navDevices: 'iPhone / Android / Mac / Win',

  prayerFajr: 'İmsak / Sabah',
  prayerSunrise: 'Güneş',
  prayerDhuhr: 'Öğle',
  prayerAsr: 'İkindi',
  prayerMaghrib: 'Akşam',
  prayerIsha: 'Yatsı',
  findGps: 'Konumumu Bul (GPS)',
  changeCity: 'Şehir Değiştir',
  shareTimes: 'Vakitleri Paylaş',
  nextPrayer: 'Sıradaki Vakit',
  currentPrayer: 'İçinde Bulunulan Vakit',
  selectedAdhan: 'Seçili Ezan',
  listenAdhan: 'Ezanı Dinle',
  stopAdhan: 'Ezanı Durdur',
  localTimeSahur: 'Yerel Saat & Seher',
  midnight: 'Gece Yarısı',
  tahajjud: 'Teheccüd / Seher',
  kerahetSafe: 'Kerahet Vakti Dışında',
  ramadanMode: '🌙 Ramazan / Oruç Modu',
  ramadanModeOn: '🌙 Ramazan / Oruç Sayacı Açık',
  iftarCountdown: 'İftara (Akşam Ezanına) Kalan Süre',
  sahurCountdown: 'Sahura (İmsak Vaktine) Kalan Süre',
  fastingDuration: 'Günlük Oruç Süresi',
  tabToday: 'Bugünün Vakitleri & Ayarlar',
  tabAdhans: '6 Ezan & Vakte Özel Müezzin',
  tabMosques: 'Yakındaki Camiler',
  tabImsakiye: '30 Günlük İmsakiye',
  tabQibla: 'Kıble Pusulası',
  tabAdhanDua: 'Ezan Duası & Adabı',
  calcSettingsTitle: 'Vakit Hesaplama & Hatırlatma Ayarları',
  calcMethodLabel: 'Hesaplama Kurumu / Metodu (14 Ölçü)',
  asrMethodLabel: 'İkindi Vakti Ölçüsü',
  preAlertLabel: 'Vakit Öncesi Hatırlatma Uyarısı',
  manualOffsetTitle: 'Vakit Bazlı Manuel Dakika / Temkin Ayarı (-30 … +30 dk)',
  perPrayerMuezzinTitle: 'Her Namaz Vaktine Ayrı Müezzin / Makam Ata',
  nearbyMosquesTitle: 'Yakındaki Camiler',
  directions: 'Yol Tarifi',
  openGoogleMaps: 'Google Haritalar’da Aç',
  qiblaAngle: 'Kıble Açısı',
  distanceKaaba: 'Kâbe’ye Mesafe',
  previewPlay: 'Ön Dinle',
  stop: 'Durdur',
  setDefaultAdhan: 'Ezanım Yap',
  defaultBadge: 'Varsayılan',
  selectedBadge: 'Seçili',

  quranTitle: 'Kur’an-ı Kerim',
  quranSubtitle: 'Gerçek Kur’an-ı Kerim kitabı gibi sayfa sayfa, art arda akıcı okuyun; dilediğiniz ayete dokunup dinleyin, “Burada Kaldım” işaretleyin veya mealine bakın.',
  hatimProgress: 'Hatim Takibi',
  continueReading: 'Kaldığınız Yerden Devam Edin',
  continuePageBtn: 'Kaldığım Sayfadan Devam Et',
  openMushafBtn: 'Mushaf’ı Aç (Sayfa 1)',
  quickOpen: 'Hızlı Aç',
  pageWord: 'Sayfa',
  juzWord: 'Cüz',
  surahWord: 'Suresi',
  ayahWord: 'Ayet',
  tab114Surahs: '114 Sure',
  tab30Juz: '30 Cüz',
  tabBookmarks: 'Ayraçlarım',
  indexBtn: 'Fihrist',
  bookModeBtn: 'Kitap (Sayfa Sayfa)',
  cardsModeBtn: 'Ayet Ayet & Meal',
  fontSettingsBtn: 'Harf & Ayarlar',
  listenPageBtn: 'Sayfayı Dinle',
  listenSurahBtn: 'Sureyi Dinle',
  iStoppedHereBtn: 'Burada Kaldım',
  showPageMealBtn: 'Sayfa Mealini Göster',
  pageMealOnBtn: '✓ Sayfa Meali Açık',
  prevPageBtn: 'Önceki Sayfa',
  nextPageBtn: 'Sonraki Sayfa',
  goBtn: 'Git',
  mealLabel: 'Meal',

  toolsHeroTitle: 'Zikirler, Kaza Takibi & Dini Günler',
  toolsHeroSubtitle: 'Namaz sonrası 33–33–33 tesbihat ve günlük zikirleri okuyun, kaza namazı ve oruç borçlarınızı kolayca takip edin, kandillere ve bayramlara kaç gün kaldığını canlı görün.',
  tabZikir: '📿 Zikirler & 33-33-33 Tesbihat',
  tabKaza: '📋 Kaza Namazı & Oruç Takibi',
  tabHolyDays: '🗓️ Dini Günler & Kandiller Takvimi',
  tesbihat33Btn: 'Namaz Sonrası Tesbihat (33–33–33)',
  freeZikirBtn: 'Serbest Zikirmatik & Hedefler',
  todayLabel: 'Bugün',
  totalLabel: 'Toplam',
  tapToCount: 'Dokun / Say',
  resetCounter: 'Sıfırla',
  targetLabel: 'Hedef',
  remainingPrayers: 'Kalan Kaza Namazı',
  remainingFasts: 'Kalan Kaza Orucu',
  completedLabel: 'Kılınan / Tamamlanan',
  prayedOneBtn: '1 Kıldım',
  fastedOneBtn: '1 Gün Tuttum',
  nextHolyDay: 'Sıradaki Mübarek Gün',
  daysLeft: 'gün kaldı',
  todayExcl: 'BUGÜN!',
  prepareDayDuaBtn: 'Bu Günün Duasını Hazırla',

  kaabaTitle: 'Canlı Kâbe-i Muazzama & Mescid-i Nebevî',
  kaabaSubtitle: '24 saat kesintisiz, reklamsız ve bağlantısız saf canlı yayın + 6 canlı Kur’an-ı Kerim radyosu.',
  kaabaMakkah: 'Kâbe-i Muazzama (Mekke)',
  kaabaMadinah: 'Mescid-i Nebevî (Medine)',
  liveBadge: 'CANLI 24/7',
  liveQuranRadios: '24 Saat Canlı Kur’an-ı Kerim Radyoları (Erkek Kâriler)',
  listen: 'Dinle',

  copy: 'Kopyala',
  copied: 'Kopyalandı ✓',
  shareWhatsApp: 'WhatsApp ile Gönder',
  saveToJournal: 'Defterime Kaydet',
  settingsTitle: 'Temalar, Yazı Tipleri ve Okuma Ayarları',
  themesLabel: 'Renk Temaları (12 Ücretsiz Seçenek)',
  turkishFontsLabel: 'Arayüz Yazı Tipi',
  arabicFontsLabel: 'Arapça Hat / Yazı Tipi',
  fontSizeLabel: 'Yazı Boyutu',
};

const EN: AppUiStrings = {
  appTitle: 'Nur-u Dua & Prayer Times',
  newChat: 'AI Prayer Assistant',
  shareApp: 'Share App',
  themesBtn: '12 Themes & Fonts',
  nextTheme: 'Next theme',
  langLabel: 'Language',
  freeBgFooter: '100% Free • Background Active',

  grpMain: 'Prayer, Quran, Hadith & Guide',
  grpSearch: 'Categories & Search',
  grpLibrary: 'Sources & Worship Library',
  grpTools: 'My Tools',

  navEzan: 'Prayer Times & Qibla',
  navQuran: 'Holy Quran (604-Page Mushaf)',
  navHadith: 'Sahih Hadith (Daily & Search)',
  navIlmihal: 'Islamic Knowledge Guide',
  navKaaba: 'Live Kaaba & Quran (24/7)',
  navIbadetTools: 'Tasbih, Qada & Holy Days',
  navDaily: 'Morning & Evening / 365 Days',
  navPersonal: 'My Personal Dua Plan',
  navGuided: 'Guided Dua (9 Steps)',
  navAiChat: 'AI Prayer Assistant',
  navLovedOnes: 'Duas for Loved Ones & Eid',
  navCategories20: '20 Dua Categories',
  navNiyetSearch: 'Intention & Need Search',
  navIbadetDuas: 'Prayer & Worship Duas',
  navEsma: '99 Names of Allah (Asma)',
  navQuranLib: 'Duas from the Quran',
  navHadithLib: 'Prophetic Hadith Duas',
  navKutubLib: 'Kutub al-Sittah Duas',
  navImamsLib: 'Great Imams & Companions',
  navProphetsLib: 'Duas of the Prophets',
  navHisnLib: 'Hisn al-Muslim Adhkar',
  navEzkarLib: 'Al-Adhkar & Classics',
  navSurahLib: 'Virtuous Surahs',
  navRecipeLib: 'Asma Spiritual Sets',
  navKids: 'Daily Duas for Kids',
  navTasbih: 'Digital Tasbih (33-33-33)',
  navJournal: 'Dua Journal & Memorize',
  navCalendar: 'Islamic Holy Days Calendar',
  navFavorites: 'Favorites',
  navDevices: 'iPhone / Android / Mac / Win',

  prayerFajr: 'Fajr',
  prayerSunrise: 'Sunrise',
  prayerDhuhr: 'Dhuhr',
  prayerAsr: 'Asr',
  prayerMaghrib: 'Maghrib',
  prayerIsha: 'Isha',
  findGps: 'Locate Me (GPS)',
  changeCity: 'Change City',
  shareTimes: 'Share Times',
  nextPrayer: 'Next Prayer',
  currentPrayer: 'Current Prayer',
  selectedAdhan: 'Selected Adhan',
  listenAdhan: 'Play Adhan',
  stopAdhan: 'Stop Adhan',
  localTimeSahur: 'Local Time & Tahajjud',
  midnight: 'Midnight',
  tahajjud: 'Last Third / Tahajjud',
  kerahetSafe: 'Outside Makruh Time',
  ramadanMode: '🌙 Ramadan / Fasting Mode',
  ramadanModeOn: '🌙 Ramadan Countdown On',
  iftarCountdown: 'Time Remaining Until Iftar (Maghrib)',
  sahurCountdown: 'Time Remaining Until Suhoor (Fajr)',
  fastingDuration: 'Daily Fasting Duration',
  tabToday: 'Today’s Times & Settings',
  tabAdhans: '6 Adhans & Per-Prayer Voice',
  tabMosques: 'Nearby Mosques',
  tabImsakiye: '30-Day Schedule',
  tabQibla: 'Qibla Compass',
  tabAdhanDua: 'Adhan Dua & Etiquette',
  calcSettingsTitle: 'Prayer Calculation & Reminder Settings',
  calcMethodLabel: 'Calculation Method (14 Standards)',
  asrMethodLabel: 'Asr Calculation Standard',
  preAlertLabel: 'Pre-Prayer Reminder Alert',
  manualOffsetTitle: 'Manual Minute Adjustments (-30 … +30 min)',
  perPrayerMuezzinTitle: 'Assign a Different Muezzin Per Prayer',
  nearbyMosquesTitle: 'Nearby Mosques',
  directions: 'Directions',
  openGoogleMaps: 'Open in Google Maps',
  qiblaAngle: 'Qibla Angle',
  distanceKaaba: 'Distance to Kaaba',
  previewPlay: 'Preview',
  stop: 'Stop',
  setDefaultAdhan: 'Set as Adhan',
  defaultBadge: 'Default',
  selectedBadge: 'Selected',

  quranTitle: 'The Holy Quran',
  quranSubtitle: 'Read page-by-page like a printed 604-page Mushaf; tap any verse to listen, mark “I Stopped Here”, or read its translation.',
  hatimProgress: 'Khatm Progress',
  continueReading: 'Continue Where You Left Off',
  continuePageBtn: 'Resume Last Page',
  openMushafBtn: 'Open Mushaf (Page 1)',
  quickOpen: 'Quick Open',
  pageWord: 'Page',
  juzWord: 'Juz',
  surahWord: 'Surah',
  ayahWord: 'Ayah',
  tab114Surahs: '114 Surahs',
  tab30Juz: '30 Juz',
  tabBookmarks: 'Bookmarks',
  indexBtn: 'Index',
  bookModeBtn: 'Mushaf Book (Pages)',
  cardsModeBtn: 'Verse by Verse',
  fontSettingsBtn: 'Font & Settings',
  listenPageBtn: 'Listen Page',
  listenSurahBtn: 'Listen Surah',
  iStoppedHereBtn: 'I Stopped Here',
  showPageMealBtn: 'Show Page Translation',
  pageMealOnBtn: '✓ Translation Shown',
  prevPageBtn: 'Previous Page',
  nextPageBtn: 'Next Page',
  goBtn: 'Go',
  mealLabel: 'Translation',

  toolsHeroTitle: 'Tasbih, Qada Tracker & Holy Days',
  toolsHeroSubtitle: 'Recite post-prayer 33-33-33 tasbihat, track missed prayers & fasts, and see live countdowns to Islamic holy nights.',
  tabZikir: '📿 Tasbih & 33-33-33 Dhikr',
  tabKaza: '📋 Qada Prayers & Fasts',
  tabHolyDays: '🗓️ Islamic Holy Days Calendar',
  tesbihat33Btn: 'Post-Prayer Tasbihat (33-33-33)',
  freeZikirBtn: 'Free Tasbih & Custom Goals',
  todayLabel: 'Today',
  totalLabel: 'Total',
  tapToCount: 'Tap / Count',
  resetCounter: 'Reset',
  targetLabel: 'Goal',
  remainingPrayers: 'Remaining Qada Prayers',
  remainingFasts: 'Remaining Qada Fasts',
  completedLabel: 'Completed',
  prayedOneBtn: 'Prayed 1',
  fastedOneBtn: 'Fasted 1 Day',
  nextHolyDay: 'Next Blessed Day',
  daysLeft: 'days left',
  todayExcl: 'TODAY!',
  prepareDayDuaBtn: 'Prepare Greeting Dua',

  kaabaTitle: 'Live Kaaba (Makkah) & Masjid an-Nabawi',
  kaabaSubtitle: 'Pure 24/7 ad-free live stream with zero links + 6 live 24/7 Quran radio channels.',
  kaabaMakkah: 'Kaaba — Masjid al-Haram (Makkah)',
  kaabaMadinah: 'Masjid an-Nabawi (Madinah)',
  liveBadge: 'LIVE 24/7',
  liveQuranRadios: '24/7 Live Quran Radio Channels (Male Reciters)',
  listen: 'Listen',

  copy: 'Copy',
  copied: 'Copied ✓',
  shareWhatsApp: 'Share on WhatsApp',
  saveToJournal: 'Save to Journal',
  settingsTitle: 'Themes, Fonts & Reading Settings',
  themesLabel: 'Color Themes (12 Free Options)',
  turkishFontsLabel: 'Interface Font',
  arabicFontsLabel: 'Arabic Calligraphy Script',
  fontSizeLabel: 'Text Size',
};

const AR: AppUiStrings = {
  appTitle: 'نور الدعاء ومواقيت الصلاة',
  newChat: 'مساعد الدعاء الذكي',
  shareApp: 'مشاركة التطبيق',
  themesBtn: '١٢ ثيم وخطوط',
  nextTheme: 'السمة التالية',
  langLabel: 'اللغة',
  freeBgFooter: 'مجاني ١٠٠٪ • يعمل بالخلفية',

  grpMain: 'الصلاة، القرآن، الحديث والفقه',
  grpSearch: 'الأقسام والبحث',
  grpLibrary: 'المصادر والأدعية',
  grpTools: 'أدواتي',

  navEzan: 'مواقيت الصلاة والقبلة',
  navQuran: 'القرآن الكريم (المصحف ٦٠٤ صفحة)',
  navHadith: 'الأحاديث الصحيحة (حديث اليوم)',
  navIlmihal: 'دليل الفقه والعبادات',
  navKaaba: 'بث مباشر للكعبة والقرآن (٢٤/٧)',
  navIbadetTools: 'المسبحة، القضاء والتقويم الهجري',
  navDaily: 'أذكار الصباح والمساء / ٣٦٥ يوماً',
  navPersonal: 'برنامجي اليومي للدعاء',
  navGuided: 'الدعاء الموجّه (٩ خطوات)',
  navAiChat: 'مساعد الدعاء الذكي',
  navLovedOnes: 'أدعية للأحبة والجمعة والأعياد',
  navCategories20: '٢٠ تصنيفاً للأدعية',
  navNiyetSearch: 'البحث حسب الحاجة',
  navIbadetDuas: 'أدعية الصلاة والعبادات',
  navEsma: 'أسماء الله الحسنى (٩٩)',
  navQuranLib: 'أدعية من القرآن الكريم',
  navHadithLib: 'الأدعية النبوية الصحيحة',
  navKutubLib: 'أدعية الكتب الستة',
  navImamsLib: 'أدعية الأئمة والصحابة',
  navProphetsLib: 'أدعية الأنبياء',
  navHisnLib: 'حصن المسلم',
  navEzkarLib: 'الأذكار للنووي',
  navSurahLib: 'فضائل السور',
  navRecipeLib: 'تأملات الأسماء الحسنى',
  navKids: 'أدعية يومية للأطفال',
  navTasbih: 'المسبحة الإلكترونية (٣٣-٣٣-٣٣)',
  navJournal: 'دفتر الأدعية والحفظ',
  navCalendar: 'المناسبات الإسلامية والأعياد',
  navFavorites: 'المفضلة',
  navDevices: 'معاينة الأجهزة',

  prayerFajr: 'الفجر',
  prayerSunrise: 'الشروق',
  prayerDhuhr: 'الظهر',
  prayerAsr: 'العصر',
  prayerMaghrib: 'المغرب',
  prayerIsha: 'العشاء',
  findGps: 'تحديد موقعي (GPS)',
  changeCity: 'تغيير المدينة',
  shareTimes: 'مشاركة المواقيت',
  nextPrayer: 'الصلاة القادمة',
  currentPrayer: 'الوقت الحالي',
  selectedAdhan: 'المؤذن المختار',
  listenAdhan: 'استماع للأذان',
  stopAdhan: 'إيقاف الأذان',
  localTimeSahur: 'الوقت المحلي والثلث الأخير',
  midnight: 'منتصف الليل',
  tahajjud: 'التهجد / السحر',
  kerahetSafe: 'خارج أوقات الكراهة',
  ramadanMode: '🌙 وضع رمضان والصيام',
  ramadanModeOn: '🌙 عداد رمضان مفعّل',
  iftarCountdown: 'المتبقي على الإفطار (المغرب)',
  sahurCountdown: 'المتبقي على السحور (الفجر)',
  fastingDuration: 'مدة الصيام اليوم',
  tabToday: 'مواقيت اليوم والإعدادات',
  tabAdhans: '٦ أصوات أذان وتخصيص لكل صلاة',
  tabMosques: 'المساجد القريبة',
  tabImsakiye: 'إمساكية ٣٠ يوماً',
  tabQibla: 'بوصلة القبلة',
  tabAdhanDua: 'دعاء الأذان وآدابه',
  calcSettingsTitle: 'إعدادات حساب المواقيت والتنبيهات',
  calcMethodLabel: 'طريقة الحساب (١٤ هيئة)',
  asrMethodLabel: 'حساب وقت العصر',
  preAlertLabel: 'تنبيه قبل دخول الوقت',
  manualOffsetTitle: 'تعديل الدقائق يدوياً (-٣٠ … +٣٠ دقيقة)',
  perPrayerMuezzinTitle: 'اختيار مؤذن مختلف لكل صلاة',
  nearbyMosquesTitle: 'المساجد القريبة',
  directions: 'الاتجاهات',
  openGoogleMaps: 'فتح في خرائط جوجل',
  qiblaAngle: 'زاوية القبلة',
  distanceKaaba: 'المسافة إلى الكعبة',
  previewPlay: 'استماع',
  stop: 'إيقاف',
  setDefaultAdhan: 'اعتماد الأذان',
  defaultBadge: 'افتراضي',
  selectedBadge: 'مختار',

  quranTitle: 'القرآن الكريم',
  quranSubtitle: 'اقرأ القرآن الكريم صفحة بصفحة كما في المصحف الشريف، واضغط على أي آية للاستماع أو حفظ موضع التوقف أو قراءة التفسير الميسر.',
  hatimProgress: 'متابعة الختمة',
  continueReading: 'تابع من حيث توقفت',
  continuePageBtn: 'متابعة القراءة',
  openMushafBtn: 'فتح المصحف (صفحة ١)',
  quickOpen: 'فتح سريع',
  pageWord: 'صفحة',
  juzWord: 'جزء',
  surahWord: 'سورة',
  ayahWord: 'آية',
  tab114Surahs: '١١٤ سورة',
  tab30Juz: '٣٠ جزءاً',
  tabBookmarks: 'العلامات المرجعية',
  indexBtn: 'الفهرس',
  bookModeBtn: 'المصحف (صفحة بصفحة)',
  cardsModeBtn: 'آية بآية والتفسير',
  fontSettingsBtn: 'الخط والإعدادات',
  listenPageBtn: 'استماع للصفحة',
  listenSurahBtn: 'استماع للسورة',
  iStoppedHereBtn: 'توقفت هنا',
  showPageMealBtn: 'عرض التفسير الميسر',
  pageMealOnBtn: '✓ التفسير ظاهر',
  prevPageBtn: 'الصفحة السابقة',
  nextPageBtn: 'الصفحة التالية',
  goBtn: 'انتقال',
  mealLabel: 'التفسير الميسر',

  toolsHeroTitle: 'المسبحة، قضاء الصلوات والتقويم الإسلامي',
  toolsHeroSubtitle: 'تسبيح ما بعد الصلاة (٣٣-٣٣-٣٣)، متابعة الصلوات والصيام الفائت، وعدّ تنازلي للأيام المباركة.',
  tabZikir: '📿 المسبحة والتسبيح (٣٣-٣٣-٣٣)',
  tabKaza: '📋 متابعة القضاء والصيام',
  tabHolyDays: '🗓️ الأيام والمناسبات الإسلامية',
  tesbihat33Btn: 'تسبيح بعد الصلاة (٣٣-٣٣-٣٣)',
  freeZikirBtn: 'تسبيح حر وأهداف خاصة',
  todayLabel: 'اليوم',
  totalLabel: 'المجموع',
  tapToCount: 'اضغط للتسبيح',
  resetCounter: 'تصفير',
  targetLabel: 'الهدف',
  remainingPrayers: 'الصلوات الفائتة المتبقية',
  remainingFasts: 'أيام الصيام المتبقية',
  completedLabel: 'تم أداؤه',
  prayedOneBtn: 'صليت ١',
  fastedOneBtn: 'صمت يوماً',
  nextHolyDay: 'المناسبة المباركة القادمة',
  daysLeft: 'يوم متبقي',
  todayExcl: 'اليوم!',
  prepareDayDuaBtn: 'تجهيز دعاء التهنئة',

  kaabaTitle: 'البث المباشر للكعبة المشرفة والمسجد النبوي',
  kaabaSubtitle: 'بث مباشر نقي على مدار الساعة بدون إعلانات + ٦ إذاعات مباشرة للقرآن الكريم.',
  kaabaMakkah: 'الكعبة المشرفة (مكة المكرمة)',
  kaabaMadinah: 'المسجد النبوي (المدينة المنورة)',
  liveBadge: 'مباشر ٢٤/٧',
  liveQuranRadios: 'إذاعات القرآن الكريم المباشرة على مدار الساعة',
  listen: 'استماع',

  copy: 'نسخ',
  copied: 'تم النسخ ✓',
  shareWhatsApp: 'إرسال عبر واتساب',
  saveToJournal: 'حفظ في الدفتر',
  settingsTitle: 'الثيمات، الخطوط وإعدادات القراءة',
  themesLabel: 'ألوان التطبيق (١٢ خياراً مجانياً)',
  turkishFontsLabel: 'خط الواجهة',
  arabicFontsLabel: 'خط المصحف العربي',
  fontSizeLabel: 'حجم الخط',
};

const KU: AppUiStrings = {
  ...EN,
  appTitle: 'Nur-u Dua & Demên Bangê',
  newChat: 'Alîkarê Duayê yê AI',
  shareApp: 'Bernameyê Parve Bike',
  themesBtn: '12 Tema & Tîp',
  langLabel: 'Ziman',
  freeBgFooter: '100% Belaş • Li Paşperdeyê Çalak',

  grpMain: 'Bang, Quran, Hedîs & Îlmîhal',
  grpSearch: 'Kategorî & Lêgerîn',
  grpLibrary: 'Çavkanî & Duayên Îbadetê',
  grpTools: 'Amûrên Min',

  navEzan: 'Demên Bangê & Qîble',
  navQuran: 'Qurana Pîroz (Mushaf 604 Rûpel)',
  navHadith: 'Hedîsên Sehîh (Her Roj Hedîsek)',
  navIlmihal: 'Îlmîhala Îslamî',
  navKaaba: 'Kabe & Quran Zindî (24/7)',
  navIbadetTools: 'Zikirmatîk, Qeza & Rojên Pîroz',
  navDaily: 'Sibê & Êvar / 365 Roj',
  navPersonal: 'Bernameya Min a Duayê',
  navGuided: 'Duaya Rêberî (9 Gav)',
  navAiChat: 'Alîkarê Duayê yê AI',
  navLovedOnes: 'Dua ji bo Hezkiriyan & Cejn',
  navCategories20: '20 Kategoriyên Duayan',
  navNiyetSearch: 'Lêgerîna Niyet û Hecetê',
  navIbadetDuas: 'Duayên Nimêj û Îbadetê',
  navEsma: 'Esmaul Husna (99 Nav)',
  navQuranLib: 'Duayên di Quranê de',
  navHadithLib: 'Duayên Hedîsan',
  navKutubLib: 'Duayên Kutub-î Sitte',
  navImamsLib: 'Îmamên Mezin & Sehabe',
  navProphetsLib: 'Duayên Pêxemberan',
  navHisnLib: 'Hisnul-Muslim',
  navEzkarLib: 'El-Ezkar',
  navSurahLib: 'Sûreyên Fazîletdar',
  navRecipeLib: 'Reçeteyên Esmayan',
  navKids: 'Dua ji bo Zarokan',
  navTasbih: 'Zikirmatîka Dîjîtal (33-33-33)',
  navJournal: 'Deftera Duayan & Ezber',
  navCalendar: 'Salnameya Rojên Pîroz',
  navFavorites: 'Bijareyên Min',

  prayerFajr: 'Îmsak / Sibê',
  prayerSunrise: 'Rojhilat',
  prayerDhuhr: 'Nîvro',
  prayerAsr: 'Esr / Berêvar',
  prayerMaghrib: 'Êvar',
  prayerIsha: 'Îşa / Şev',
  findGps: 'Cihê Min Bibîne (GPS)',
  changeCity: 'Bajar Biguherîne',
  shareTimes: 'Deman Parve Bike',
  nextPrayer: 'Dema Pêş',
  currentPrayer: 'Dema Niha',
  selectedAdhan: 'Banga Bijartî',
  listenAdhan: 'Guhdarî Bike',
  stopAdhan: 'Rawestîne',
  localTimeSahur: 'Demjimêra Herêmî & Seher',
  midnight: 'Nîvê Şevê',
  tahajjud: 'Tehecud / Seher',
  kerahetSafe: 'Derveyî Dema Kerahetê',
  ramadanMode: '🌙 Moda Remezanê',
  ramadanModeOn: '🌙 Remezan Çalak e',
  iftarCountdown: 'Dema Mayî heta Fitara Êvarê',
  sahurCountdown: 'Dema Mayî heta Paşîvê (Îmsak)',
  fastingDuration: 'Dirêjahiya Rojiyê',
  tabToday: 'Demên Îro & Mîheng',
  tabAdhans: '6 Dengên Bangê',
  tabMosques: 'Mizgeftên Nêzîk',
  tabImsakiye: 'Îmsakiyeya 30 Rojî',
  tabQibla: 'Qîblenûma',
  tabAdhanDua: 'Duaya Bangê',
  nearbyMosquesTitle: 'Mizgeftên Nêzîk',
  directions: 'Rê Nîşan Bide',
  qiblaAngle: 'Goşeya Qîbleyê',
  distanceKaaba: 'Dûrahiya Kabeyê',
  previewPlay: 'Guhdarî Bike',
  stop: 'Rawestîne',
  setDefaultAdhan: 'Bike Banga Min',

  quranTitle: 'Qurana Pîroz',
  quranSubtitle: 'Wekî pirtûka Mushafê rûpel bi rûpel bixwîne; li ser her ayetê bitikîne da ku guhdarî bikî an cihê xwe tomar bikî.',
  hatimProgress: 'Şopandina Xetmê',
  continueReading: 'Ji Cihê Ku Te Hişt Berdewam Bike',
  continuePageBtn: 'Berdewam Bike',
  openMushafBtn: 'Mushafê Veke (Rûpel 1)',
  pageWord: 'Rûpel',
  juzWord: 'Cuz',
  surahWord: 'Sûre',
  ayahWord: 'Ayet',
  tab114Surahs: '114 Sûre',
  tab30Juz: '30 Cuz',
  tabBookmarks: 'Nîşanker',
  indexBtn: 'Lîste',
  bookModeBtn: 'Pirtûk (Rûpel bi Rûpel)',
  cardsModeBtn: 'Ayet bi Ayet',
  fontSettingsBtn: 'Tîp & Mîheng',
  listenPageBtn: 'Rûpelê Guhdarî Bike',
  iStoppedHereBtn: 'Li Vir Mam',
  showPageMealBtn: 'Wergera Rûpelê Nîşan Bide',
  prevPageBtn: 'Rûpela Berê',
  nextPageBtn: 'Rûpela Pêş',
  goBtn: 'Biçe',
  mealLabel: 'Werger',

  toolsHeroTitle: 'Zikirmatîk, Qeza & Rojên Pîroz',
  tabZikir: '📿 Zikirmatîk (33-33-33)',
  tabKaza: '📋 Şopandina Qezayê',
  tabHolyDays: '🗓️ Rojên Pîroz & Qendîl',
  todayLabel: 'Îro',
  totalLabel: 'Giştî',
  tapToCount: 'Bitikîne / Bihejmêre',
  resetCounter: 'Sifir Bike',
  daysLeft: 'roj man',
  prepareDayDuaBtn: 'Duaya Vê Rojê Amade Bike',
  kaabaTitle: 'Kabe û Mescîda Nebewî Zindî (24/7)',
  liveBadge: 'ZINDÎ 24/7',
  listen: 'Guhdarî',
  copy: 'Kopî Bike',
  copied: 'Hat Kopîkirin ✓',
  shareWhatsApp: 'Bi WhatsAppê Bişîne',
  saveToJournal: 'Li Defterê Tomar Bike',
};

const DE: AppUiStrings = {
  ...EN,
  appTitle: 'Nur-u Dua & Gebetszeiten',
  newChat: 'AI-Gebetsassistent',
  shareApp: 'App teilen',
  themesBtn: '12 Themen & Schrift',
  nextTheme: 'Nächstes Farbschema',
  langLabel: 'Sprache',
  freeBgFooter: '100% Kostenlos • Hintergrund aktiv',

  grpMain: 'Gebet, Koran, Hadith & Wissen',
  grpSearch: 'Kategorien & Suche',
  grpLibrary: 'Quellen & Bittgebete',
  grpTools: 'Meine Werkzeuge',

  navEzan: 'Gebetszeiten & Qibla',
  navQuran: 'Heiliger Koran (604 Seiten)',
  navHadith: 'Sahih Hadithe (Täglich & Suche)',
  navIlmihal: 'Islamischer Leitfaden (Ilmihal)',
  navKaaba: 'Live Kaaba & Koran (24/7)',
  navIbadetTools: 'Tasbih, Qada & Feiertage',
  navDaily: 'Morgen & Abend / 365 Tage',
  navPersonal: 'Mein Dua-Programm',
  navGuided: 'Geführtes Dua (9 Schritte)',
  navAiChat: 'AI-Gebetsassistent',
  navLovedOnes: 'Duas für Liebste, Freitag & Fest',
  navCategories20: '20 Dua-Kategorien',
  navNiyetSearch: 'Suche nach Anliegen',
  navIbadetDuas: 'Gebets- & Andachtsduas',
  navEsma: '99 Namen Allahs (Asma)',
  navQuranLib: 'Bittgebete aus dem Koran',
  navHadithLib: 'Hadith-Bittgebete',
  navKutubLib: 'Kutub as-Sitta Duas',
  navImamsLib: 'Große Imame & Gefährten',
  navProphetsLib: 'Bittgebete der Propheten',
  navHisnLib: 'Hisn al-Muslim',
  navEzkarLib: 'Al-Adhkar & Klassiker',
  navSurahLib: 'Segensreiche Suren',
  navRecipeLib: 'Asma-Empfehlungen',
  navKids: 'Duas für Kinder',
  navTasbih: 'Digitaler Tasbih (33-33-33)',
  navJournal: 'Dua-Tagebuch & Lernen',
  navCalendar: 'Islamische Feiertage',
  navFavorites: 'Favoriten',

  prayerFajr: 'Fadschr (Imsak)',
  prayerSunrise: 'Sonnenaufgang',
  prayerDhuhr: 'Dhuhr (Mittag)',
  prayerAsr: 'Asr (Nachmittag)',
  prayerMaghrib: 'Maghrib (Abend)',
  prayerIsha: 'Ischa (Nacht)',
  findGps: 'Standort (GPS)',
  changeCity: 'Stadt ändern',
  shareTimes: 'Zeiten teilen',
  nextPrayer: 'Nächstes Gebet',
  currentPrayer: 'Aktuelles Gebet',
  selectedAdhan: 'Gewählter Adhan',
  listenAdhan: 'Adhan anhören',
  stopAdhan: 'Stoppen',
  localTimeSahur: 'Ortszeit & Tahadschud',
  midnight: 'Mitternacht',
  tahajjud: 'Letztes Drittel / Tahadschud',
  kerahetSafe: 'Außerhalb der Karaha-Zeit',
  ramadanMode: '🌙 Ramadan / Fastenmodus',
  ramadanModeOn: '🌙 Ramadan-Countdown aktiv',
  iftarCountdown: 'Zeit bis zum Iftar (Maghrib)',
  sahurCountdown: 'Zeit bis zum Sahur (Fadschr)',
  fastingDuration: 'Tägliche Fastendauer',
  tabToday: 'Heutige Zeiten & Optionen',
  tabAdhans: '6 Adhans & Gebets-Muezzin',
  tabMosques: 'Moscheen in der Nähe',
  tabImsakiye: '30-Tage-Plan',
  tabQibla: 'Qibla-Kompass',
  tabAdhanDua: 'Adhan-Dua & Etikette',
  calcSettingsTitle: 'Berechnung & Erinnerungen',
  calcMethodLabel: 'Berechnungsmethode (14 Standards)',
  asrMethodLabel: 'Asr-Berechnung',
  preAlertLabel: 'Erinnerung vor Gebetszeit',
  manualOffsetTitle: 'Manuelle Minuten-Anpassung (-30 … +30 Min.)',
  perPrayerMuezzinTitle: 'Eigener Muezzin pro Gebetszeit',
  nearbyMosquesTitle: 'Moscheen in der Nähe',
  directions: 'Route',
  openGoogleMaps: 'In Google Maps öffnen',
  qiblaAngle: 'Qibla-Winkel',
  distanceKaaba: 'Entfernung zur Kaaba',
  previewPlay: 'Anhören',
  stop: 'Stopp',
  setDefaultAdhan: 'Als Adhan wählen',
  defaultBadge: 'Standard',
  selectedBadge: 'Aktiv',

  quranTitle: 'Der Heilige Koran',
  quranSubtitle: 'Lesen Sie Seite für Seite wie in einem echten 604-Seiten-Mushaf; tippen Sie auf jeden Vers zum Anhören oder Markieren.',
  hatimProgress: 'Chatm-Fortschritt',
  continueReading: 'Weiterlesen',
  continuePageBtn: 'Letzte Seite öffnen',
  openMushafBtn: 'Mushaf öffnen (Seite 1)',
  quickOpen: 'Schnellzugriff',
  pageWord: 'Seite',
  juzWord: 'Dschuz',
  surahWord: 'Sure',
  ayahWord: 'Vers',
  tab114Surahs: '114 Suren',
  tab30Juz: '30 Dschuz',
  tabBookmarks: 'Lesezeichen',
  indexBtn: 'Übersicht',
  bookModeBtn: 'Mushaf-Buch (Seiten)',
  cardsModeBtn: 'Vers für Vers',
  fontSettingsBtn: 'Schrift & Optionen',
  listenPageBtn: 'Seite anhören',
  listenSurahBtn: 'Sure anhören',
  iStoppedHereBtn: 'Hier aufgehört',
  showPageMealBtn: 'Seiten-Übersetzung',
  pageMealOnBtn: '✓ Übersetzung an',
  prevPageBtn: 'Vorherige Seite',
  nextPageBtn: 'Nächste Seite',
  goBtn: 'Los',
  mealLabel: 'Übersetzung',

  toolsHeroTitle: 'Tasbih, Qada-Tracker & Islamische Feiertage',
  toolsHeroSubtitle: 'Nachgebets-Tasbihat (33-33-33), Nachholgebete & Fastentage verwalten und Countdown zu gesegneten Tagen.',
  tabZikir: '📿 Tasbih (33-33-33)',
  tabKaza: '📋 Nachholgebete (Qada)',
  tabHolyDays: '🗓️ Islamische Feiertage',
  tesbihat33Btn: 'Tasbihat nach dem Gebet (33-33-33)',
  freeZikirBtn: 'Freier Tasbih & Ziele',
  todayLabel: 'Heute',
  totalLabel: 'Gesamt',
  tapToCount: 'Tippen / Zählen',
  resetCounter: 'Zurücksetzen',
  targetLabel: 'Ziel',
  remainingPrayers: 'Offene Qada-Gebete',
  remainingFasts: 'Offene Fastentage',
  completedLabel: 'Erledigt',
  prayedOneBtn: '1 Gebetet',
  fastedOneBtn: '1 Tag Gefastet',
  nextHolyDay: 'Nächster gesegneter Tag',
  daysLeft: 'Tage übrig',
  todayExcl: 'HEUTE!',
  prepareDayDuaBtn: 'Gruß-Dua vorbereiten',

  kaabaTitle: 'Live Kaaba (Mekka) & Prophetenmoschee',
  kaabaSubtitle: 'Werbefreier 24/7-Livestream + 6 Live-Koran-Radiosender.',
  kaabaMakkah: 'Kaaba — Al-Haram (Mekka)',
  kaabaMadinah: 'Prophetenmoschee (Medina)',
  liveBadge: 'LIVE 24/7',
  liveQuranRadios: '24/7 Live-Koran-Radiosender',
  listen: 'Anhören',

  copy: 'Kopieren',
  copied: 'Kopiert ✓',
  shareWhatsApp: 'Per WhatsApp teilen',
  saveToJournal: 'Im Tagebuch speichern',
  settingsTitle: 'Themen, Schriftarten & Leseoptionen',
  themesLabel: 'Farbthemen (12 kostenlos)',
  turkishFontsLabel: 'Schriftart',
  arabicFontsLabel: 'Arabische Schrift',
  fontSizeLabel: 'Schriftgröße',
};

const FR: AppUiStrings = {
  ...EN,
  appTitle: 'Nur-u Dua & Horaires de Prière',
  newChat: 'Assistant Dua IA',
  shareApp: 'Partager',
  themesBtn: '12 Thèmes & Polices',
  nextTheme: 'Thème suivant',
  langLabel: 'Langue',
  freeBgFooter: '100% Gratuit • Arrière-plan actif',

  grpMain: 'Prière, Coran, Hadith & Guide',
  grpSearch: 'Catégories & Recherche',
  grpLibrary: 'Sources & Invocations',
  grpTools: 'Mes Outils',

  navEzan: 'Horaires de Prière & Qibla',
  navQuran: 'Saint Coran (Mushaf 604 pages)',
  navHadith: 'Hadiths Sahih (Quotidien)',
  navIlmihal: 'Guide Islamique (Ilmihal)',
  navKaaba: 'Kaaba & Coran en Direct (24/7)',
  navIbadetTools: 'Tasbih, Qada & Jours Saints',
  navDaily: 'Matin & Soir / 365 Jours',
  navLovedOnes: 'Duas pour Proches, Vendredi & Aïd',
  navFavorites: 'Favoris',

  prayerFajr: 'Fajr',
  prayerSunrise: 'Lever du soleil',
  prayerDhuhr: 'Dhuhr',
  prayerAsr: 'Asr',
  prayerMaghrib: 'Maghrib',
  prayerIsha: 'Isha',
  findGps: 'Ma position (GPS)',
  changeCity: 'Changer de ville',
  shareTimes: 'Partager',
  nextPrayer: 'Prochaine Prière',
  listenAdhan: 'Écouter l’Adhan',
  stopAdhan: 'Arrêter',
  tabToday: 'Horaires & Réglages',
  tabAdhans: '6 Adhans & Muezzin par Prière',
  tabMosques: 'Mosquées à Proximité',
  tabImsakiye: 'Calendrier 30 Jours',
  tabQibla: 'Boussole Qibla',
  tabAdhanDua: 'Dua après l’Adhan',
  nearbyMosquesTitle: 'Mosquées à Proximité',
  directions: 'Itinéraire',

  quranTitle: 'Le Saint Coran',
  continueReading: 'Reprendre la lecture',
  continuePageBtn: 'Reprendre la dernière page',
  pageWord: 'Page',
  juzWord: 'Juz',
  surahWord: 'Sourate',
  ayahWord: 'Verset',
  bookModeBtn: 'Livre Mushaf (Pages)',
  cardsModeBtn: 'Verset par Verset',
  listenPageBtn: 'Écouter la page',
  iStoppedHereBtn: 'Je me suis arrêté ici',
  prevPageBtn: 'Page précédente',
  nextPageBtn: 'Page suivante',
  mealLabel: 'Traduction',

  toolsHeroTitle: 'Tasbih, Rattrapage (Qada) & Jours Saints',
  daysLeft: 'jours restants',
  prepareDayDuaBtn: 'Préparer une Dua',
  kaabaTitle: 'Kaaba (La Mecque) & Médine en Direct',
  liveBadge: 'EN DIRECT 24/7',
  listen: 'Écouter',
  copy: 'Copier',
  copied: 'Copié ✓',
  shareWhatsApp: 'Partager sur WhatsApp',
};

const ES: AppUiStrings = {
  ...EN,
  appTitle: 'Nur-u Dua y Horarios de Oración',
  newChat: 'Asistente Dua IA',
  shareApp: 'Compartir',
  themesBtn: '12 Temas y Fuentes',
  nextTheme: 'Tema siguiente',
  langLabel: 'Idioma',
  freeBgFooter: '100% Gratis • Segundo plano activo',

  navEzan: 'Horarios de Oración y Qibla',
  navQuran: 'Sagrado Corán (Mushaf 604 pág.)',
  navHadith: 'Hadices Sahih (Diario)',
  navIlmihal: 'Guía Islámica',
  navKaaba: 'Kaaba y Corán en Vivo (24/7)',
  navIbadetTools: 'Tasbih, Qada y Días Sagrados',
  navLovedOnes: 'Duas para Seres Queridos y Eid',
  navFavorites: 'Favoritos',

  prayerFajr: 'Fajr',
  prayerSunrise: 'Amanecer',
  prayerDhuhr: 'Dhuhr',
  prayerAsr: 'Asr',
  prayerMaghrib: 'Maghrib',
  prayerIsha: 'Isha',
  findGps: 'Mi ubicación (GPS)',
  changeCity: 'Cambiar ciudad',
  shareTimes: 'Compartir',
  nextPrayer: 'Próxima Oración',
  listenAdhan: 'Escuchar Adhan',
  stopAdhan: 'Detener',
  tabMosques: 'Mezquitas Cercanas',
  directions: 'Cómo llegar',
  quranTitle: 'El Sagrado Corán',
  pageWord: 'Página',
  bookModeBtn: 'Libro Mushaf (Páginas)',
  cardsModeBtn: 'Verso por Verso',
  iStoppedHereBtn: 'Me detuve aquí',
  prevPageBtn: 'Página anterior',
  nextPageBtn: 'Página siguiente',
  mealLabel: 'Traducción',
  daysLeft: 'días restantes',
  liveBadge: 'EN VIVO 24/7',
  copy: 'Copiar',
  copied: 'Copiado ✓',
  shareWhatsApp: 'Enviar por WhatsApp',
};

const ID: AppUiStrings = {
  ...EN,
  appTitle: 'Nur-u Dua & Jadwal Sholat',
  newChat: 'Asisten Doa AI',
  shareApp: 'Bagikan',
  themesBtn: '12 Tema & Font',
  langLabel: 'Bahasa',
  freeBgFooter: '100% Gratis • Latar Belakang Aktif',

  navEzan: 'Jadwal Sholat & Kiblat',
  navQuran: 'Al-Qur’an (Mushaf 604 Halaman)',
  navHadith: 'Hadits Shahih (Harian)',
  navIlmihal: 'Panduan Ilmu Islam',
  navKaaba: 'Live Ka’bah & Qur’an (24/7)',
  navIbadetTools: 'Tasbih, Qadha & Hari Besar',
  navLovedOnes: 'Doa untuk Keluarga, Jumat & Idul Fitri',
  navFavorites: 'Favorit',

  prayerFajr: 'Subuh',
  prayerSunrise: 'Terbit',
  prayerDhuhr: 'Dzuhur',
  prayerAsr: 'Ashar',
  prayerMaghrib: 'Maghrib',
  prayerIsha: 'Isya',
  findGps: 'Lokasi Saya (GPS)',
  changeCity: 'Ganti Kota',
  shareTimes: 'Bagikan Jadwal',
  nextPrayer: 'Sholat Berikutnya',
  listenAdhan: 'Putar Adzan',
  stopAdhan: 'Berhenti',
  tabMosques: 'Masjid Terdekat',
  directions: 'Rute',
  quranTitle: 'Al-Qur’an Al-Karim',
  pageWord: 'Halaman',
  bookModeBtn: 'Mushaf (Per Halaman)',
  cardsModeBtn: 'Ayat per Ayat',
  iStoppedHereBtn: 'Tandai Terakhir Baca',
  prevPageBtn: 'Halaman Sebelumnya',
  nextPageBtn: 'Halaman Berikutnya',
  mealLabel: 'Terjemahan',
  daysLeft: 'hari lagi',
  liveBadge: 'LANGSUNG 24/7',
  copy: 'Salin',
  copied: 'Disalin ✓',
  shareWhatsApp: 'Kirim ke WhatsApp',
};

const RU: AppUiStrings = {
  ...EN,
  appTitle: 'Нур-у Дуа и Время Намаза',
  newChat: 'AI-помощник Дуа',
  shareApp: 'Поделиться',
  themesBtn: '12 Тем и Шрифты',
  nextTheme: 'Следующая тема',
  langLabel: 'Язык',
  freeBgFooter: '100% Бесплатно • Фон активен',

  navEzan: 'Время Намаза и Кибла',
  navQuran: 'Священный Коран (604 стр.)',
  navHadith: 'Сахих Хадисы (Ежедневно)',
  navIlmihal: 'Основы Ислама (Ильмихал)',
  navKaaba: 'Кааба и Коран Онлайн (24/7)',
  navIbadetTools: 'Тасбих, Каза и Праздники',
  navLovedOnes: 'Дуа для близких, Пятница и Ид',
  navFavorites: 'Избранное',

  prayerFajr: 'Фаджр',
  prayerSunrise: 'Восход',
  prayerDhuhr: 'Зухр',
  prayerAsr: 'Аср',
  prayerMaghrib: 'Магриб',
  prayerIsha: 'Иша',
  findGps: 'Моё местоположение',
  changeCity: 'Сменить город',
  shareTimes: 'Поделиться',
  nextPrayer: 'Следующий намаз',
  listenAdhan: 'Слушать азан',
  stopAdhan: 'Остановить',
  tabMosques: 'Мечети рядом',
  directions: 'Маршрут',
  quranTitle: 'Священный Коран',
  pageWord: 'Страница',
  bookModeBtn: 'Книга Мусхаф (Стр.)',
  cardsModeBtn: 'Аят за аятом',
  iStoppedHereBtn: 'Я остановился здесь',
  prevPageBtn: 'Предыдущая',
  nextPageBtn: 'Следующая',
  mealLabel: 'Перевод',
  daysLeft: 'дн. осталось',
  liveBadge: 'ОНЛАЙН 24/7',
  copy: 'Копировать',
  copied: 'Скопировано ✓',
  shareWhatsApp: 'Отправить в WhatsApp',
};

const UR: AppUiStrings = {
  ...AR,
  appTitle: 'نورِ دعا اور اوقاتِ نماز',
  newChat: 'AI دعا اسسٹنٹ',
  shareApp: 'ایپ شیئر کریں',
  themesBtn: '۱۲ تھیمز اور فونٹس',
  nextTheme: 'اگلی تھیم',
  langLabel: 'زبان',
  freeBgFooter: '۱۰۰٪ مفت • پس منظر فعال',

  navEzan: 'اوقاتِ نماز اور قبلہ',
  navQuran: 'قرآنِ مجید (۶۰۴ صفحات مصحف)',
  navHadith: 'صحیح احادیث (روزانہ حدیث)',
  navIlmihal: 'اسلامی تعلیمات و مسائل',
  navKaaba: 'لائیو کعبہ اور قرآن (۲۴/۷)',
  navIbadetTools: 'تسبیح، قضا نماز اور اسلامی ایام',
  navLovedOnes: 'پیاروں کے لیے دعا، جمعہ اور عید',
  navFavorites: 'پسندیدہ',

  prayerFajr: 'فجر',
  prayerSunrise: 'طلوعِ آفتاب',
  prayerDhuhr: 'ظہر',
  prayerAsr: 'عصر',
  prayerMaghrib: 'مغرب',
  prayerIsha: 'عشاء',
  findGps: 'میرا مقام (GPS)',
  changeCity: 'شہر تبدیل کریں',
  shareTimes: 'اوقات شیئر کریں',
  nextPrayer: 'اگلی نماز',
  listenAdhan: 'اذان سنیں',
  stopAdhan: 'روکیں',
  tabMosques: 'قریبی مساجد',
  directions: 'راستہ',
  quranTitle: 'قرآنِ مجید',
  pageWord: 'صفحہ',
  bookModeBtn: 'مصحف کتاب (صفحہ بہ صفحہ)',
  cardsModeBtn: 'آیت بہ آیت و ترجمہ',
  iStoppedHereBtn: 'یہاں رکا ہوں',
  prevPageBtn: 'پچھلا صفحہ',
  nextPageBtn: 'اگلا صفحہ',
  mealLabel: 'اردو ترجمہ',
  daysLeft: 'دن باقی',
  liveBadge: 'لائیو ۲۴/۷',
  copy: 'کاپی کریں',
  copied: 'کاپی ہو گیا ✓',
  shareWhatsApp: 'واٹس ایپ پر بھیجیں',
};

const MS: AppUiStrings = {
  ...ID,
  appTitle: 'Nur-u Dua & Waktu Solat',
  navEzan: 'Waktu Solat & Kiblat',
  navQuran: 'Al-Quran (Mushaf 604 Muka Surat)',
  prayerFajr: 'Subuh',
  prayerSunrise: 'Syuruk',
  prayerDhuhr: 'Zohor',
  prayerAsr: 'Asar',
  prayerMaghrib: 'Maghrib',
  prayerIsha: 'Isyak',
  nextPrayer: 'Solat Seterusnya',
  pageWord: 'Muka Surat',
  iStoppedHereBtn: 'Saya Berhenti Di Sini',
  prevPageBtn: 'Muka Sebelumnya',
  nextPageBtn: 'Muka Seterusnya',
};

export const UI_I18N: Record<LanguageCode, AppUiStrings> = {
  tr: TR,
  en: EN,
  ar: AR,
  ku: KU,
  de: DE,
  fr: FR,
  es: ES,
  id: ID,
  ru: RU,
  ur: UR,
  ms: MS,
};

export function getUi(lang: LanguageCode): AppUiStrings {
  return UI_I18N[lang] || TR;
}
