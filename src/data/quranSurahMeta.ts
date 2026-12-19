// Kur'an-ı Kerim 114 Sure ve 30 Cüz Tam Rehberi + Çevrimdışı Temel Sureler

export interface SurahMeta {
  number: number;
  turkishName: string;
  arabicName: string;
  meaningTr: string;
  ayahCount: number;
  revelationType: 'Mekkî' | 'Medenî';
  juzStart: number;
}

export interface JuzMeta {
  juz: number;
  surahNumber: number;
  ayahNumber: number;
  label: string;
  surahRangeTr: string;
}

export interface QuranAyahItem {
  numberInSurah: number;
  arabic: string;
  transliteration: string;
  translationTr: string;
  juz?: number;
  page?: number;
}

export interface QuranPageAyahItem extends QuranAyahItem {
  surahNumber: number;
  surahNameTr: string;
  surahNameAr: string;
  juz: number;
  page: number;
}

// Medine Mushafı'na (604 sayfa) göre 114 surenin tam başlangıç sayfa numaraları
export const SURAH_START_PAGES: number[] = [
  1, 2, 50, 77, 106, 128, 151, 177, 187, 208,
  221, 235, 249, 255, 262, 267, 282, 293, 305, 312,
  322, 332, 342, 350, 359, 367, 377, 385, 396, 404,
  411, 415, 418, 428, 434, 440, 446, 453, 458, 467,
  477, 483, 489, 496, 499, 502, 507, 511, 515, 518,
  520, 523, 526, 528, 531, 534, 537, 542, 545, 549,
  551, 553, 554, 556, 558, 560, 562, 564, 566, 568,
  570, 572, 574, 575, 577, 578, 580, 582, 583, 585,
  586, 587, 587, 589, 590, 591, 591, 592, 593, 594,
  595, 595, 596, 596, 597, 597, 598, 598, 599, 599,
  600, 600, 601, 601, 601, 602, 602, 602, 603, 603,
  603, 604, 604, 604,
];

// 30 Cüz'ün tam başlangıç Mushaf sayfa numaraları
export const JUZ_START_PAGES: number[] = [
  1, 22, 42, 62, 82, 102, 121, 142, 162, 182,
  201, 222, 242, 262, 282, 302, 322, 342, 362, 382,
  402, 422, 442, 462, 482, 502, 522, 542, 562, 582,
];

export function getSurahStartPage(surahNumber: number): number {
  return SURAH_START_PAGES[surahNumber - 1] || 1;
}

export function getJuzStartPage(juzNumber: number): number {
  return JUZ_START_PAGES[juzNumber - 1] || 1;
}

export const QURAN_SURAHS_114: SurahMeta[] = [
  { number: 1, turkishName: 'Fâtiha', arabicName: 'الفاتحة', meaningTr: 'Açılış', ayahCount: 7, revelationType: 'Mekkî', juzStart: 1 },
  { number: 2, turkishName: 'Bakara', arabicName: 'البقرة', meaningTr: 'İnek', ayahCount: 286, revelationType: 'Medenî', juzStart: 1 },
  { number: 3, turkishName: 'Âl-i İmrân', arabicName: 'آل عمران', meaningTr: 'İmrân Ailesi', ayahCount: 200, revelationType: 'Medenî', juzStart: 3 },
  { number: 4, turkishName: 'Nisâ', arabicName: 'النساء', meaningTr: 'Kadınlar', ayahCount: 176, revelationType: 'Medenî', juzStart: 4 },
  { number: 5, turkishName: 'Mâide', arabicName: 'المائدة', meaningTr: 'Sofra', ayahCount: 120, revelationType: 'Medenî', juzStart: 6 },
  { number: 6, turkishName: 'En‘âm', arabicName: 'الأنعام', meaningTr: 'Hayvanlar', ayahCount: 165, revelationType: 'Mekkî', juzStart: 7 },
  { number: 7, turkishName: 'A‘râf', arabicName: 'الأعراف', meaningTr: 'Yüksek Yerler', ayahCount: 206, revelationType: 'Mekkî', juzStart: 8 },
  { number: 8, turkishName: 'Enfâl', arabicName: 'الأنفال', meaningTr: 'Savaş Ganimetleri', ayahCount: 75, revelationType: 'Medenî', juzStart: 9 },
  { number: 9, turkishName: 'Tevbe', arabicName: 'التوبة', meaningTr: 'Tövbe', ayahCount: 129, revelationType: 'Medenî', juzStart: 10 },
  { number: 10, turkishName: 'Yûnus', arabicName: 'يونس', meaningTr: 'Hz. Yûnus', ayahCount: 109, revelationType: 'Mekkî', juzStart: 11 },
  { number: 11, turkishName: 'Hûd', arabicName: 'هود', meaningTr: 'Hz. Hûd', ayahCount: 123, revelationType: 'Mekkî', juzStart: 11 },
  { number: 12, turkishName: 'Yûsuf', arabicName: 'يوسف', meaningTr: 'Hz. Yûsuf', ayahCount: 111, revelationType: 'Mekkî', juzStart: 12 },
  { number: 13, turkishName: 'Ra‘d', arabicName: 'الرعد', meaningTr: 'Gök Gürültüsü', ayahCount: 43, revelationType: 'Medenî', juzStart: 13 },
  { number: 14, turkishName: 'İbrâhîm', arabicName: 'ابراهيم', meaningTr: 'Hz. İbrâhîm', ayahCount: 52, revelationType: 'Mekkî', juzStart: 13 },
  { number: 15, turkishName: 'Hicr', arabicName: 'الحجر', meaningTr: 'Hicr Bölgesi', ayahCount: 99, revelationType: 'Mekkî', juzStart: 14 },
  { number: 16, turkishName: 'Nahl', arabicName: 'النحل', meaningTr: 'Bal Arısı', ayahCount: 128, revelationType: 'Mekkî', juzStart: 14 },
  { number: 17, turkishName: 'İsrâ', arabicName: 'الإسراء', meaningTr: 'Gece Yürüyüşü', ayahCount: 111, revelationType: 'Mekkî', juzStart: 15 },
  { number: 18, turkishName: 'Kehf', arabicName: 'الكهف', meaningTr: 'Mağara', ayahCount: 110, revelationType: 'Mekkî', juzStart: 15 },
  { number: 19, turkishName: 'Meryem', arabicName: 'مريم', meaningTr: 'Hz. Meryem', ayahCount: 98, revelationType: 'Mekkî', juzStart: 16 },
  { number: 20, turkishName: 'Tâhâ', arabicName: 'طه', meaningTr: 'Tâ-Hâ', ayahCount: 135, revelationType: 'Mekkî', juzStart: 16 },
  { number: 21, turkishName: 'Enbiyâ', arabicName: 'الأنبياء', meaningTr: 'Peygamberler', ayahCount: 112, revelationType: 'Mekkî', juzStart: 17 },
  { number: 22, turkishName: 'Hac', arabicName: 'الحج', meaningTr: 'Hac İbadeti', ayahCount: 78, revelationType: 'Medenî', juzStart: 17 },
  { number: 23, turkishName: 'Mü’minûn', arabicName: 'المؤمنون', meaningTr: 'Müminler', ayahCount: 118, revelationType: 'Mekkî', juzStart: 18 },
  { number: 24, turkishName: 'Nûr', arabicName: 'النور', meaningTr: 'Nur', ayahCount: 64, revelationType: 'Medenî', juzStart: 18 },
  { number: 25, turkishName: 'Furkân', arabicName: 'الفرقان', meaningTr: 'Hak ile Batılı Ayıran', ayahCount: 77, revelationType: 'Mekkî', juzStart: 18 },
  { number: 26, turkishName: 'Şuarâ', arabicName: 'الشعراء', meaningTr: 'Şairler', ayahCount: 227, revelationType: 'Mekkî', juzStart: 19 },
  { number: 27, turkishName: 'Neml', arabicName: 'النمل', meaningTr: 'Karınca', ayahCount: 93, revelationType: 'Mekkî', juzStart: 19 },
  { number: 28, turkishName: 'Kasas', arabicName: 'القصص', meaningTr: 'Kıssalar', ayahCount: 88, revelationType: 'Mekkî', juzStart: 20 },
  { number: 29, turkishName: 'Ankebût', arabicName: 'العنكبوت', meaningTr: 'Örümcek', ayahCount: 69, revelationType: 'Mekkî', juzStart: 20 },
  { number: 30, turkishName: 'Rûm', arabicName: 'الروم', meaningTr: 'Rumlular', ayahCount: 60, revelationType: 'Mekkî', juzStart: 21 },
  { number: 31, turkishName: 'Lokmân', arabicName: 'لقمان', meaningTr: 'Hz. Lokmân', ayahCount: 34, revelationType: 'Mekkî', juzStart: 21 },
  { number: 32, turkishName: 'Secde', arabicName: 'السجدة', meaningTr: 'Secde', ayahCount: 30, revelationType: 'Mekkî', juzStart: 21 },
  { number: 33, turkishName: 'Ahzâb', arabicName: 'الأحزاب', meaningTr: 'Gruplar', ayahCount: 73, revelationType: 'Medenî', juzStart: 21 },
  { number: 34, turkishName: 'Sebe’', arabicName: 'سبإ', meaningTr: 'Sebe Kavmi', ayahCount: 54, revelationType: 'Mekkî', juzStart: 22 },
  { number: 35, turkishName: 'Fâtır', arabicName: 'فاطر', meaningTr: 'Yaratan', ayahCount: 45, revelationType: 'Mekkî', juzStart: 22 },
  { number: 36, turkishName: 'Yâsîn', arabicName: 'يس', meaningTr: 'Yâ-Sîn (Kur’an’ın Kalbi)', ayahCount: 83, revelationType: 'Mekkî', juzStart: 22 },
  { number: 37, turkishName: 'Sâffât', arabicName: 'الصافات', meaningTr: 'Saf Tutanlar', ayahCount: 182, revelationType: 'Mekkî', juzStart: 23 },
  { number: 38, turkishName: 'Sâd', arabicName: 'ص', meaningTr: 'Sâd', ayahCount: 88, revelationType: 'Mekkî', juzStart: 23 },
  { number: 39, turkishName: 'Zümer', arabicName: 'الزمر', meaningTr: 'Zümreler', ayahCount: 75, revelationType: 'Mekkî', juzStart: 23 },
  { number: 40, turkishName: 'Mü’min (Gâfir)', arabicName: 'غافر', meaningTr: 'Bağışlayan', ayahCount: 85, revelationType: 'Mekkî', juzStart: 24 },
  { number: 41, turkishName: 'Fussilet', arabicName: 'فصلت', meaningTr: 'Ayrıntılı Açıklanan', ayahCount: 54, revelationType: 'Mekkî', juzStart: 24 },
  { number: 42, turkishName: 'Şûrâ', arabicName: 'الشورى', meaningTr: 'Danışma', ayahCount: 53, revelationType: 'Mekkî', juzStart: 25 },
  { number: 43, turkishName: 'Zuhruf', arabicName: 'الزخرف', meaningTr: 'Altın Süsler', ayahCount: 89, revelationType: 'Mekkî', juzStart: 25 },
  { number: 44, turkishName: 'Duhân', arabicName: 'الدخان', meaningTr: 'Duman', ayahCount: 59, revelationType: 'Mekkî', juzStart: 25 },
  { number: 45, turkishName: 'Câsiye', arabicName: 'الجاثية', meaningTr: 'Diz Çökenler', ayahCount: 37, revelationType: 'Mekkî', juzStart: 25 },
  { number: 46, turkishName: 'Ahkâf', arabicName: 'الأحقاف', meaningTr: 'Kum Tepeleri', ayahCount: 35, revelationType: 'Mekkî', juzStart: 26 },
  { number: 47, turkishName: 'Muhammed', arabicName: 'محمد', meaningTr: 'Hz. Muhammed (s.a.v.)', ayahCount: 38, revelationType: 'Medenî', juzStart: 26 },
  { number: 48, turkishName: 'Fetih', arabicName: 'الفتح', meaningTr: 'Fetih', ayahCount: 29, revelationType: 'Medenî', juzStart: 26 },
  { number: 49, turkishName: 'Hucurât', arabicName: 'الحجرات', meaningTr: 'Odalar', ayahCount: 18, revelationType: 'Medenî', juzStart: 26 },
  { number: 50, turkishName: 'Kâf', arabicName: 'ق', meaningTr: 'Kâf', ayahCount: 45, revelationType: 'Mekkî', juzStart: 26 },
  { number: 51, turkishName: 'Zâriyât', arabicName: 'الذاريات', meaningTr: 'Savuran Rüzgârlar', ayahCount: 60, revelationType: 'Mekkî', juzStart: 26 },
  { number: 52, turkishName: 'Tûr', arabicName: 'الطور', meaningTr: 'Tûr Dağı', ayahCount: 49, revelationType: 'Mekkî', juzStart: 27 },
  { number: 53, turkishName: 'Necm', arabicName: 'النجم', meaningTr: 'Yıldız', ayahCount: 62, revelationType: 'Mekkî', juzStart: 27 },
  { number: 54, turkishName: 'Kamer', arabicName: 'القمر', meaningTr: 'Ay', ayahCount: 55, revelationType: 'Mekkî', juzStart: 27 },
  { number: 55, turkishName: 'Rahmân', arabicName: 'الرحمن', meaningTr: 'Rahmân', ayahCount: 78, revelationType: 'Medenî', juzStart: 27 },
  { number: 56, turkishName: 'Vâkıa', arabicName: 'الواقعة', meaningTr: 'Kıyamet Olayı', ayahCount: 96, revelationType: 'Mekkî', juzStart: 27 },
  { number: 57, turkishName: 'Hadîd', arabicName: 'الحديد', meaningTr: 'Demir', ayahCount: 29, revelationType: 'Medenî', juzStart: 27 },
  { number: 58, turkishName: 'Mücâdele', arabicName: 'المجادلة', meaningTr: 'Tartışan Kadın', ayahCount: 22, revelationType: 'Medenî', juzStart: 28 },
  { number: 59, turkishName: 'Haşr', arabicName: 'الحشر', meaningTr: 'Toplanma / Sürgün', ayahCount: 24, revelationType: 'Medenî', juzStart: 28 },
  { number: 60, turkishName: 'Mümtehine', arabicName: 'الممتحنة', meaningTr: 'İmtihan Edilen', ayahCount: 13, revelationType: 'Medenî', juzStart: 28 },
  { number: 61, turkishName: 'Saff', arabicName: 'الصف', meaningTr: 'Saf Tutmak', ayahCount: 14, revelationType: 'Medenî', juzStart: 28 },
  { number: 62, turkishName: 'Cum‘a', arabicName: 'الجمعة', meaningTr: 'Cuma Günü', ayahCount: 11, revelationType: 'Medenî', juzStart: 28 },
  { number: 63, turkishName: 'Münâfikûn', arabicName: 'المنافقون', meaningTr: 'Münafıklar', ayahCount: 11, revelationType: 'Medenî', juzStart: 28 },
  { number: 64, turkishName: 'Tegâbün', arabicName: 'التغابن', meaningTr: 'Aldanma Günü', ayahCount: 18, revelationType: 'Medenî', juzStart: 28 },
  { number: 65, turkishName: 'Talâk', arabicName: 'الطلاق', meaningTr: 'Boşanma', ayahCount: 12, revelationType: 'Medenî', juzStart: 28 },
  { number: 66, turkishName: 'Tahrîm', arabicName: 'التحريم', meaningTr: 'Haram Kılma', ayahCount: 12, revelationType: 'Medenî', juzStart: 28 },
  { number: 67, turkishName: 'Mülk (Tebâreke)', arabicName: 'الملك', meaningTr: 'Mülk / Hükümranlık', ayahCount: 30, revelationType: 'Mekkî', juzStart: 29 },
  { number: 68, turkishName: 'Kalem', arabicName: 'القلم', meaningTr: 'Kalem', ayahCount: 52, revelationType: 'Mekkî', juzStart: 29 },
  { number: 69, turkishName: 'Hâkka', arabicName: 'الحاقة', meaningTr: 'Gerçekleşecek Kıyamet', ayahCount: 52, revelationType: 'Mekkî', juzStart: 29 },
  { number: 70, turkishName: 'Meâric', arabicName: 'المعارج', meaningTr: 'Yükselme Dereceleri', ayahCount: 44, revelationType: 'Mekkî', juzStart: 29 },
  { number: 71, turkishName: 'Nûh', arabicName: 'نوح', meaningTr: 'Hz. Nûh', ayahCount: 28, revelationType: 'Mekkî', juzStart: 29 },
  { number: 72, turkishName: 'Cin', arabicName: 'الجن', meaningTr: 'Cinler', ayahCount: 28, revelationType: 'Mekkî', juzStart: 29 },
  { number: 73, turkishName: 'Müzzemmil', arabicName: 'المزمل', meaningTr: 'Örtüsüne Bürünen', ayahCount: 20, revelationType: 'Mekkî', juzStart: 29 },
  { number: 74, turkishName: 'Müddessir', arabicName: 'المدثر', meaningTr: 'Bürünüp Sarınan', ayahCount: 56, revelationType: 'Mekkî', juzStart: 29 },
  { number: 75, turkishName: 'Kıyâmet', arabicName: 'القيامة', meaningTr: 'Kıyamet', ayahCount: 40, revelationType: 'Mekkî', juzStart: 29 },
  { number: 76, turkishName: 'İnsân', arabicName: 'الانسان', meaningTr: 'İnsan', ayahCount: 31, revelationType: 'Medenî', juzStart: 29 },
  { number: 77, turkishName: 'Mürselât', arabicName: 'المرسلات', meaningTr: 'Gönderilenler', ayahCount: 50, revelationType: 'Mekkî', juzStart: 29 },
  { number: 78, turkishName: 'Nebe’ (Amme)', arabicName: 'النبإ', meaningTr: 'Büyük Haber', ayahCount: 40, revelationType: 'Mekkî', juzStart: 30 },
  { number: 79, turkishName: 'Nâziât', arabicName: 'النازعات', meaningTr: 'Söküp Çıkaranlar', ayahCount: 46, revelationType: 'Mekkî', juzStart: 30 },
  { number: 80, turkishName: 'Abese', arabicName: 'عبس', meaningTr: 'Yüzünü Ekşitti', ayahCount: 42, revelationType: 'Mekkî', juzStart: 30 },
  { number: 81, turkishName: 'Tekvîr', arabicName: 'التكوير', meaningTr: 'Dürülme', ayahCount: 29, revelationType: 'Mekkî', juzStart: 30 },
  { number: 82, turkishName: 'İnfitâr', arabicName: 'الإنفطار', meaningTr: 'Yarılma', ayahCount: 19, revelationType: 'Mekkî', juzStart: 30 },
  { number: 83, turkishName: 'Mutaffifîn', arabicName: 'المطففين', meaningTr: 'Ölçüde Hile Yapanlar', ayahCount: 36, revelationType: 'Mekkî', juzStart: 30 },
  { number: 84, turkishName: 'İnşikâk', arabicName: 'الإنشقاق', meaningTr: 'Yarılıp Açılma', ayahCount: 25, revelationType: 'Mekkî', juzStart: 30 },
  { number: 85, turkishName: 'Burûc', arabicName: 'البروج', meaningTr: 'Burçlar', ayahCount: 22, revelationType: 'Mekkî', juzStart: 30 },
  { number: 86, turkishName: 'Târık', arabicName: 'الطارق', meaningTr: 'Gece Gelen Yıldız', ayahCount: 17, revelationType: 'Mekkî', juzStart: 30 },
  { number: 87, turkishName: 'A‘lâ', arabicName: 'الأعلى', meaningTr: 'En Yüce', ayahCount: 19, revelationType: 'Mekkî', juzStart: 30 },
  { number: 88, turkishName: 'Gâşiye', arabicName: 'الغاشية', meaningTr: 'Kaplayıp Bürüyecek Olan', ayahCount: 26, revelationType: 'Mekkî', juzStart: 30 },
  { number: 89, turkishName: 'Fecr', arabicName: 'الفجر', meaningTr: 'Tan Yeri', ayahCount: 30, revelationType: 'Mekkî', juzStart: 30 },
  { number: 90, turkishName: 'Beled', arabicName: 'البلد', meaningTr: 'Şehir (Mekke)', ayahCount: 20, revelationType: 'Mekkî', juzStart: 30 },
  { number: 91, turkishName: 'Şems', arabicName: 'الشمس', meaningTr: 'Güneş', ayahCount: 15, revelationType: 'Mekkî', juzStart: 30 },
  { number: 92, turkishName: 'Leyl', arabicName: 'الليل', meaningTr: 'Gece', ayahCount: 21, revelationType: 'Mekkî', juzStart: 30 },
  { number: 93, turkishName: 'Duhâ', arabicName: 'الضحى', meaningTr: 'Kuşluk Vakti', ayahCount: 11, revelationType: 'Mekkî', juzStart: 30 },
  { number: 94, turkishName: 'İnşirâh', arabicName: 'الشرح', meaningTr: 'Göğsün Açılması', ayahCount: 8, revelationType: 'Mekkî', juzStart: 30 },
  { number: 95, turkishName: 'Tîn', arabicName: 'التين', meaningTr: 'İncir', ayahCount: 8, revelationType: 'Mekkî', juzStart: 30 },
  { number: 96, turkishName: 'Alak', arabicName: 'العلق', meaningTr: 'İlk Vahiy (Oku!)', ayahCount: 19, revelationType: 'Mekkî', juzStart: 30 },
  { number: 97, turkishName: 'Kadir', arabicName: 'القدر', meaningTr: 'Kadir Gecesi', ayahCount: 5, revelationType: 'Mekkî', juzStart: 30 },
  { number: 98, turkishName: 'Beyyine', arabicName: 'البينة', meaningTr: 'Apaçık Delil', ayahCount: 8, revelationType: 'Medenî', juzStart: 30 },
  { number: 99, turkishName: 'Zilzâl', arabicName: 'الزلزلة', meaningTr: 'Sarsıntı', ayahCount: 8, revelationType: 'Medenî', juzStart: 30 },
  { number: 100, turkishName: 'Âdiyât', arabicName: 'العاديات', meaningTr: 'Koşan Atlar', ayahCount: 11, revelationType: 'Mekkî', juzStart: 30 },
  { number: 101, turkishName: 'Kâria', arabicName: 'القارعة', meaningTr: 'Çarpan Kıyamet', ayahCount: 11, revelationType: 'Mekkî', juzStart: 30 },
  { number: 102, turkishName: 'Tekâsür', arabicName: 'التكاثر', meaningTr: 'Çoğaltma Yarışı', ayahCount: 8, revelationType: 'Mekkî', juzStart: 30 },
  { number: 103, turkishName: 'Asr', arabicName: 'العصر', meaningTr: 'Zaman / İkindi', ayahCount: 3, revelationType: 'Mekkî', juzStart: 30 },
  { number: 104, turkishName: 'Hümeze', arabicName: 'الهمزة', meaningTr: 'Arkadan Çekiştiren', ayahCount: 9, revelationType: 'Mekkî', juzStart: 30 },
  { number: 105, turkishName: 'Fîl', arabicName: 'الفيل', meaningTr: 'Fil Ordusu', ayahCount: 5, revelationType: 'Mekkî', juzStart: 30 },
  { number: 106, turkishName: 'Kureyş', arabicName: 'قريش', meaningTr: 'Kureyş Kabilesi', ayahCount: 4, revelationType: 'Mekkî', juzStart: 30 },
  { number: 107, turkishName: 'Mâûn', arabicName: 'الماعون', meaningTr: 'Ufak Yardım', ayahCount: 7, revelationType: 'Mekkî', juzStart: 30 },
  { number: 108, turkishName: 'Kevser', arabicName: 'الكوثر', meaningTr: 'Bol Nimet', ayahCount: 3, revelationType: 'Mekkî', juzStart: 30 },
  { number: 109, turkishName: 'Kâfirûn', arabicName: 'الكافرون', meaningTr: 'İnkârcılar', ayahCount: 6, revelationType: 'Mekkî', juzStart: 30 },
  { number: 110, turkishName: 'Nasr', arabicName: 'النصر', meaningTr: 'Yardım ve Fetih', ayahCount: 3, revelationType: 'Medenî', juzStart: 30 },
  { number: 111, turkishName: 'Tebbet (Mesed)', arabicName: 'المسد', meaningTr: 'Hurma Lifi', ayahCount: 5, revelationType: 'Mekkî', juzStart: 30 },
  { number: 112, turkishName: 'İhlâs', arabicName: 'الإخلاص', meaningTr: 'Samimiyet / Tevhid', ayahCount: 4, revelationType: 'Mekkî', juzStart: 30 },
  { number: 113, turkishName: 'Felak', arabicName: 'الفلق', meaningTr: 'Sabah Aydınlığı', ayahCount: 5, revelationType: 'Mekkî', juzStart: 30 },
  { number: 114, turkishName: 'Nâs', arabicName: 'الناس', meaningTr: 'İnsanlar', ayahCount: 6, revelationType: 'Mekkî', juzStart: 30 },
];

export const JUZ_LIST_30: JuzMeta[] = [
  { juz: 1, surahNumber: 1, ayahNumber: 1, label: 'Fâtiha 1. Ayet', surahRangeTr: 'Fâtiha – Bakara (141)' },
  { juz: 2, surahNumber: 2, ayahNumber: 142, label: 'Bakara 142. Ayet', surahRangeTr: 'Bakara (142–252)' },
  { juz: 3, surahNumber: 2, ayahNumber: 253, label: 'Bakara 253. Ayet', surahRangeTr: 'Bakara (253) – Âl-i İmrân (92)' },
  { juz: 4, surahNumber: 3, ayahNumber: 93, label: 'Âl-i İmrân 93. Ayet', surahRangeTr: 'Âl-i İmrân (93) – Nisâ (23)' },
  { juz: 5, surahNumber: 4, ayahNumber: 24, label: 'Nisâ 24. Ayet', surahRangeTr: 'Nisâ (24–147)' },
  { juz: 6, surahNumber: 4, ayahNumber: 148, label: 'Nisâ 148. Ayet', surahRangeTr: 'Nisâ (148) – Mâide (81)' },
  { juz: 7, surahNumber: 5, ayahNumber: 82, label: 'Mâide 82. Ayet', surahRangeTr: 'Mâide (82) – En‘âm (110)' },
  { juz: 8, surahNumber: 6, ayahNumber: 111, label: 'En‘âm 111. Ayet', surahRangeTr: 'En‘âm (111) – A‘râf (87)' },
  { juz: 9, surahNumber: 7, ayahNumber: 88, label: 'A‘râf 88. Ayet', surahRangeTr: 'A‘râf (88) – Enfâl (40)' },
  { juz: 10, surahNumber: 8, ayahNumber: 41, label: 'Enfâl 41. Ayet', surahRangeTr: 'Enfâl (41) – Tevbe (92)' },
  { juz: 11, surahNumber: 9, ayahNumber: 93, label: 'Tevbe 93. Ayet', surahRangeTr: 'Tevbe (93) – Yûnus – Hûd (5)' },
  { juz: 12, surahNumber: 11, ayahNumber: 6, label: 'Hûd 6. Ayet', surahRangeTr: 'Hûd (6) – Yûsuf (52)' },
  { juz: 13, surahNumber: 12, ayahNumber: 53, label: 'Yûsuf 53. Ayet', surahRangeTr: 'Yûsuf (53) – Ra‘d – İbrâhîm' },
  { juz: 14, surahNumber: 15, ayahNumber: 1, label: 'Hicr 1. Ayet', surahRangeTr: 'Hicr – Nahl' },
  { juz: 15, surahNumber: 17, ayahNumber: 1, label: 'İsrâ 1. Ayet', surahRangeTr: 'İsrâ – Kehf (74)' },
  { juz: 16, surahNumber: 18, ayahNumber: 75, label: 'Kehf 75. Ayet', surahRangeTr: 'Kehf (75) – Meryem – Tâhâ' },
  { juz: 17, surahNumber: 21, ayahNumber: 1, label: 'Enbiyâ 1. Ayet', surahRangeTr: 'Enbiyâ – Hac' },
  { juz: 18, surahNumber: 23, ayahNumber: 1, label: 'Mü’minûn 1. Ayet', surahRangeTr: 'Mü’minûn – Nûr – Furkân (20)' },
  { juz: 19, surahNumber: 25, ayahNumber: 21, label: 'Furkân 21. Ayet', surahRangeTr: 'Furkân (21) – Şuarâ – Neml (55)' },
  { juz: 20, surahNumber: 27, ayahNumber: 56, label: 'Neml 56. Ayet', surahRangeTr: 'Neml (56) – Kasas – Ankebût (45)' },
  { juz: 21, surahNumber: 29, ayahNumber: 46, label: 'Ankebût 46. Ayet', surahRangeTr: 'Ankebût (46) – Rûm – Lokmân – Secde – Ahzâb (30)' },
  { juz: 22, surahNumber: 33, ayahNumber: 31, label: 'Ahzâb 31. Ayet', surahRangeTr: 'Ahzâb (31) – Sebe’ – Fâtır – Yâsîn (27)' },
  { juz: 23, surahNumber: 36, ayahNumber: 28, label: 'Yâsîn 28. Ayet', surahRangeTr: 'Yâsîn (28) – Sâffât – Sâd – Zümer (31)' },
  { juz: 24, surahNumber: 39, ayahNumber: 32, label: 'Zümer 32. Ayet', surahRangeTr: 'Zümer (32) – Mü’min – Fussilet (46)' },
  { juz: 25, surahNumber: 41, ayahNumber: 47, label: 'Fussilet 47. Ayet', surahRangeTr: 'Fussilet (47) – Şûrâ – Zuhruf – Duhân – Câsiye' },
  { juz: 26, surahNumber: 46, ayahNumber: 1, label: 'Ahkâf 1. Ayet', surahRangeTr: 'Ahkâf – Muhammed – Fetih – Hucurât – Kâf – Zâriyât (30)' },
  { juz: 27, surahNumber: 51, ayahNumber: 31, label: 'Zâriyât 31. Ayet', surahRangeTr: 'Zâriyât (31) – Tûr – Necm – Kamer – Rahmân – Vâkıa – Hadîd' },
  { juz: 28, surahNumber: 58, ayahNumber: 1, label: 'Mücâdele 1. Ayet', surahRangeTr: 'Mücâdele – Haşr – Mümtehine – Saff – Cum‘a – Tahrîm' },
  { juz: 29, surahNumber: 67, ayahNumber: 1, label: 'Mülk 1. Ayet', surahRangeTr: 'Mülk – Kalem – Hâkka – Meâric – Nûh – Cin – Mürselât' },
  { juz: 30, surahNumber: 78, ayahNumber: 1, label: 'Nebe’ (Amme) 1. Ayet', surahRangeTr: 'Nebe’ (Amme) – Nâs (Son 37 Sure)' },
];

// İnternet olmadığında bile anında açılan temel namaz sureleri (çevrimdışı yedek)
export const OFFLINE_FALLBACK_SURAHS: Record<number, QuranAyahItem[]> = {
  1: [
    { numberInSurah: 1, arabic: 'بِسْمِ ٱللَّهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ', transliteration: 'Bismillâhirrahmânirrahîm.', translationTr: 'Rahmân ve Rahîm olan Allah’ın adıyla.' },
    { numberInSurah: 2, arabic: 'ٱلْحَمْدُ لِلَّهِ رَبِّ ٱلْعَٰلَمِينَ', transliteration: 'Elhamdü lillâhi Rabbi’l-âlemîn.', translationTr: 'Hamd, âlemlerin Rabbi Allah’a mahsustur.' },
    { numberInSurah: 3, arabic: 'ٱلرَّحْمَٰنِ ٱلرَّحِيمِ', transliteration: 'Er-Rahmânir-Rahîm.', translationTr: 'O, Rahmândır ve Rahîmdir.' },
    { numberInSurah: 4, arabic: 'مَٰلِكِ يَوْمِ ٱلدِّينِ', transliteration: 'Mâliki yevmi’d-dîn.', translationTr: 'Ceza (hesap) gününün sahibidir.' },
    { numberInSurah: 5, arabic: 'إِيَّاكَ نَعْبُدُ وَإِيَّاكَ نَسْتَعِينُ', transliteration: 'İyyâke na‘büdü ve iyyâke nesteîn.', translationTr: 'Ancak Sana kulluk eder ve ancak Senden yardım dileriz.' },
    { numberInSurah: 6, arabic: 'ٱهْدِنَا ٱلصِّرَٰطَ ٱلْمُسْتَقِيمَ', transliteration: 'İhdine’s-sırâta’l-müstakîm.', translationTr: 'Bizi dosdoğru yola ilet.' },
    { numberInSurah: 7, arabic: 'صِرَٰطَ ٱلَّذِينَ أَنْعَمْتَ عَلَيْهِمْ غَيْرِ ٱلْمَغْضُوبِ عَلَيْهِمْ وَلَا ٱلضَّآلِّينَ', transliteration: 'Sırâtallezîne en‘amte aleyhim gayri’l-magdûbi aleyhim ve le’d-dâllîn.', translationTr: 'Kendilerine nimet verdiklerinin yoluna; gazaba uğrayanların ve sapıtanların yoluna değil.' },
  ],
  103: [
    { numberInSurah: 1, arabic: 'وَٱلْعَصْرِ', transliteration: 'Ve’l-asr.', translationTr: 'Asra (zamana) yemin olsun ki,' },
    { numberInSurah: 2, arabic: 'إِنَّ ٱلْإِنسَٰنَ لَفِى خُسْرٍ', transliteration: 'İnne’l-insâne lefî husr.', translationTr: 'İnsan gerçekten ziyan içindedir.' },
    { numberInSurah: 3, arabic: 'إِلَّا ٱلَّذِينَ ءَامَنُوا۟ وَعَمِلُوا۟ ٱلصَّٰلِحَٰتِ وَتَوَاصَوْا۟ بِٱلْحَقِّ وَتَوَاصَوْا۟ بِٱلصَّبْرِ', transliteration: 'İllellezîne âmenû ve amilü’s-sâlihâti ve tevâsav bi’l-hakkı ve tevâsav bi’s-sabr.', translationTr: 'Ancak iman edip salih ameller işleyenler, birbirlerine hakkı ve sabrı tavsiye edenler müstesna.' },
  ],
  108: [
    { numberInSurah: 1, arabic: 'إِنَّآ أَعْطَيْنَٰكَ ٱلْكَوْثَرَ', transliteration: 'İnnâ a‘taynâke’l-kevser.', translationTr: 'Şüphesiz biz sana Kevser’i (bol nimeti) verdik.' },
    { numberInSurah: 2, arabic: 'فَصَلِّ لِرَبِّكَ وَٱنْحَرْ', transliteration: 'Fesalli li-Rabbike venhar.', translationTr: 'Öyleyse Rabbin için namaz kıl ve kurban kes.' },
    { numberInSurah: 3, arabic: 'إِنَّ شَانِئَكَ هُوَ ٱلْأَبْتَرُ', transliteration: 'İnne şânieke hüve’l-ebter.', translationTr: 'Asıl soyu kesik olan, sana kin besleyendir.' },
  ],
  112: [
    { numberInSurah: 1, arabic: 'قُلْ هُوَ ٱللَّهُ أَحَدٌ', transliteration: 'Kul hüvallâhü ehad.', translationTr: 'De ki: O Allah, birdir.' },
    { numberInSurah: 2, arabic: 'ٱللَّهُ ٱلصَّمَدُ', transliteration: 'Allâhü’s-Samed.', translationTr: 'Allah Samed’dir (her şey O’na muhtaçtır; O hiçbir şeye muhtaç değildir).' },
    { numberInSurah: 3, arabic: 'لَمْ يَلِدْ وَلَمْ يُولَدْ', transliteration: 'Lem yelid ve lem yûled.', translationTr: 'O doğurmamıştır ve doğurulmamıştır.' },
    { numberInSurah: 4, arabic: 'وَلَمْ يَكُن لَّهُۥ كُفُوًا أَحَدٌۢ', transliteration: 'Ve lem yekün lehû küfüven ehad.', translationTr: 'Hiçbir şey O’nun dengi değildir.' },
  ],
  113: [
    { numberInSurah: 1, arabic: 'قُلْ أَعُوذُ بِرَبِّ ٱلْفَلَقِ', transliteration: 'Kul eûzü bi-Rabbi’l-felak.', translationTr: 'De ki: Sabahın Rabbine sığınırım;' },
    { numberInSurah: 2, arabic: 'مِن شَرِّ مَا خَلَقَ', transliteration: 'Min şerri mâ halak.', translationTr: 'Yarattığı şeylerin şerrinden,' },
    { numberInSurah: 3, arabic: 'وَمِن شَرِّ غَاسِقٍ إِذَا وَقَبَ', transliteration: 'Ve min şerri gâsikın izâ vekab.', translationTr: 'Karanlığı çöktüğü zaman gecenin şerrinden,' },
    { numberInSurah: 4, arabic: 'وَمِن شَرِّ ٱلنَّفَّٰثَٰتِ فِى ٱلْعُقَدِ', transliteration: 'Ve min şerri’n-neffâsâti fi’l-ukad.', translationTr: 'Düğümlere üfleyenlerin şerrinden,' },
    { numberInSurah: 5, arabic: 'وَمِن شَرِّ حَاسِدٍ إِذَا حَسَدَ', transliteration: 'Ve min şerri hâsidin izâ hased.', translationTr: 'Ve haset ettiği zaman hasetçinin şerrinden.' },
  ],
  114: [
    { numberInSurah: 1, arabic: 'قُلْ أَعُوذُ بِرَبِّ ٱلنَّاسِ', transliteration: 'Kul eûzü bi-Rabbi’n-nâs.', translationTr: 'De ki: İnsanların Rabbine sığınırım,' },
    { numberInSurah: 2, arabic: 'مَلِكِ ٱلنَّاسِ', transliteration: 'Meliki’n-nâs.', translationTr: 'İnsanların Melikine (hükümdarına),' },
    { numberInSurah: 3, arabic: 'إِلَٰهِ ٱلنَّاسِ', transliteration: 'İlâhi’n-nâs.', translationTr: 'İnsanların İlahına;' },
    { numberInSurah: 4, arabic: 'مِن شَرِّ ٱلْوَسْوَاسِ ٱلْخَنَّاسِ', transliteration: 'Min şerri’l-vesvâsi’l-hannâs.', translationTr: 'Sinsi vesvesecinin şerrinden,' },
    { numberInSurah: 5, arabic: 'ٱلَّذِى يُوَسْوِسُ فِى صُدُورِ ٱلنَّاسِ', transliteration: 'Ellezî yüvesvisü fî sudûri’n-nâs.', translationTr: 'O ki insanların göğüslerine vesvese verir,' },
    { numberInSurah: 6, arabic: 'مِنَ ٱلْجِنَّةِ وَٱلنَّاسِ', transliteration: 'Mine’l-cinneti ve’n-nâs.', translationTr: 'Gerek cinlerden gerek insanlardan.' },
  ],
};

// Çevrimdışı örnek Mushaf sayfaları (Sayfa 1: Fâtiha, Sayfa 604: İhlâs + Felak + Nâs)
export const SURAH_NAMES_INTL: string[] = [
  'Al-Fatihah', 'Al-Baqarah', 'Aal-i-Imran', 'An-Nisa', "Al-Ma'idah", "Al-An'am", "Al-A'raf", 'Al-Anfal', 'At-Tawbah', 'Yunus',
  'Hud', 'Yusuf', "Ar-Ra'd", 'Ibrahim', 'Al-Hijr', 'An-Nahl', 'Al-Isra', 'Al-Kahf', 'Maryam', 'Ta-Ha',
  'Al-Anbiya', 'Al-Hajj', "Al-Mu'minun", 'An-Nur', 'Al-Furqan', "Ash-Shu'ara", 'An-Naml', 'Al-Qasas', 'Al-Ankabut', 'Ar-Rum',
  'Luqman', 'As-Sajdah', 'Al-Ahzab', 'Saba', 'Fatir', 'Ya-Sin', 'As-Saffat', 'Sad', 'Az-Zumar', 'Ghafir',
  'Fussilat', 'Ash-Shura', 'Az-Zukhruf', 'Ad-Dukhan', 'Al-Jathiyah', 'Al-Ahqaf', 'Muhammad', 'Al-Fath', 'Al-Hujurat', 'Qaf',
  'Adh-Dhariyat', 'At-Tur', 'An-Najm', 'Al-Qamar', 'Ar-Rahman', "Al-Waqi'ah", 'Al-Hadid', 'Al-Mujadila', 'Al-Hashr', 'Al-Mumtahanah',
  'As-Saff', "Al-Jumu'ah", 'Al-Munafiqun', 'At-Taghabun', 'At-Talaq', 'At-Tahrim', 'Al-Mulk', 'Al-Qalam', 'Al-Haqqah', "Al-Ma'arij",
  'Nuh', 'Al-Jinn', 'Al-Muzzammil', 'Al-Muddaththir', 'Al-Qiyamah', 'Al-Insan', 'Al-Mursalat', 'An-Naba', "An-Nazi'at", 'Abasa',
  'At-Takwir', 'Al-Infitar', 'Al-Mutaffifin', 'Al-Inshiqaq', 'Al-Buruj', 'At-Tariq', "Al-A'la", 'Al-Ghashiyah', 'Al-Fajr', 'Al-Balad',
  'Ash-Shams', 'Al-Layl', 'Ad-Duhaa', 'Ash-Sharh', 'At-Tin', 'Al-Alaq', 'Al-Qadr', 'Al-Bayyinah', 'Az-Zalzalah', 'Al-Adiyat',
  "Al-Qari'ah", 'At-Takathur', 'Al-Asr', 'Al-Humazah', 'Al-Fil', 'Quraysh', "Al-Ma'un", 'Al-Kawthar', 'Al-Kafirun', 'An-Nasr',
  'Al-Masad', 'Al-Ikhlas', 'Al-Falaq', 'An-Nas',
];

export function getLocalizedSurahName(meta: SurahMeta, lang: string = 'tr'): string {
  if (lang === 'tr') return meta.turkishName;
  if (lang === 'ar' || lang === 'ur') return meta.arabicName;
  return SURAH_NAMES_INTL[meta.number - 1] || meta.turkishName;
}

export function getOfflineFallbackPage(pageNum: number): QuranPageAyahItem[] | null {
  const buildForSurahs = (surahNums: number[], juz: number): QuranPageAyahItem[] => {
    const out: QuranPageAyahItem[] = [];
    for (const sNum of surahNums) {
      const meta = QURAN_SURAHS_114.find((s) => s.number === sNum);
      const list = OFFLINE_FALLBACK_SURAHS[sNum];
      if (!meta || !list) continue;
      for (const a of list) {
        out.push({
          ...a,
          surahNumber: sNum,
          surahNameTr: meta.turkishName,
          surahNameAr: meta.arabicName,
          juz,
          page: pageNum,
        });
      }
    }
    return out;
  };
  if (pageNum === 1) return buildForSurahs([1], 1);
  if (pageNum === 604) return buildForSurahs([112, 113, 114], 30);
  return null;
}
