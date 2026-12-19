// Doğrulanmış, tekrarsız Türkçe dua, ibadet ve rehber veri modülü
// Kaynaklar: Diyanet İşleri Başkanlığı, TDV İslam Ansiklopedisi, Sahih-i Buhârî, Sahih-i Müslim,
// Sünen-i Ebû Dâvûd, Sünen-i Tirmizî, Sünen-i Nesâî, Sünen-i İbn Mâce, İmam Nevevî (el-Ezkâr & Riyâzü's-Sâlihîn), Hanefi İlmihali.

export type SourceKind = 'quran' | 'hadith' | 'sahaba' | 'hanefi' | 'original';

export type CategorySlug =
  | 'saglik-sifa'
  | 'rizik-zenginlik'
  | 'is-ticaret'
  | 'borc-maddi'
  | 'aile'
  | 'evlilik'
  | 'evlatlar'
  | 'tovbe-istigfar'
  | 'iman'
  | 'sukur'
  | 'huzur-mutluluk'
  | 'korku-endise'
  | 'korunma'
  | 'ilim-egitim'
  | 'yolculuk'
  | 'vefat-edenler'
  | 'ahiret'
  | 'islam-alemi'
  | 'hac-umre'
  | 'gunluk-hayat';

export type TimeSlot =
  | 'sabah'
  | 'ogle'
  | 'aksam'
  | 'gece'
  | 'cuma'
  | 'ramazan'
  | 'seher'
  | 'mubarek';

export interface VerifiedDuaEntry {
  id: string;
  title: string;
  arabicText: string;
  transliteration: string;
  translation: string;
  source: string;
  sourceKind: SourceKind;
  categories: CategorySlug[];
  timeSlots?: TimeSlot[];
  hanefiTopic?:
    | 'kunut'
    | 'namaz-ici'
    | 'namaz-sonrasi'
    | 'abdest'
    | 'istihare'
    | 'cenaze'
    | 'hac-umre'
    | 'ramazan-oruc'
    | 'dua-adabi';
  isKids?: boolean;
  repeatSuggestion?: string;
  note?: string;
}

export interface DuaCategoryDef {
  slug: CategorySlug;
  title: string;
  subtitle: string;
  keywords: string[];
}

export const SOURCE_KIND_LABELS: Record<SourceKind, { label: string; badgeClass: string }> = {
  quran: {
    label: "Kur'an-ı Kerim",
    badgeClass: 'bg-emerald-700/15 text-emerald-900 border-emerald-700/30 dark:bg-emerald-400/20 dark:text-emerald-200 dark:border-emerald-400/35',
  },
  hadith: {
    label: 'Hadis-i Şerif',
    badgeClass: 'bg-sky-700/15 text-sky-900 border-sky-700/30 dark:bg-sky-400/20 dark:text-sky-200 dark:border-sky-400/35',
  },
  sahaba: {
    label: 'Sahabe / Âlim',
    badgeClass: 'bg-purple-700/15 text-purple-900 border-purple-700/30 dark:bg-purple-400/20 dark:text-purple-200 dark:border-purple-400/35',
  },
  hanefi: {
    label: 'İbadet & İlmihal',
    badgeClass: 'bg-amber-700/15 text-amber-900 border-amber-700/30 dark:bg-amber-400/20 dark:text-amber-200 dark:border-amber-400/35',
  },
  original: {
    label: 'Özgün Türkçe Dua',
    badgeClass: 'bg-rose-700/15 text-rose-900 border-rose-700/30 dark:bg-rose-400/20 dark:text-rose-200 dark:border-rose-400/35',
  },
};

// PDF Bölüm 03: Tam 20 Dua Kategorisi
export const DUA_CATEGORIES_20: DuaCategoryDef[] = [
  {
    slug: 'saglik-sifa',
    title: 'Sağlık ve Şifa',
    subtitle: 'Hastalık, afiyet, sağlıklı ömür',
    keywords: ['şifa', 'sağlık', 'hastalık', 'afiyet', 'beden', 'sıhhat', 'eyyûb', 'eyyub'],
  },
  {
    slug: 'rizik-zenginlik',
    title: 'Rızık ve Zenginlik',
    subtitle: 'Helal kazanç, bolluk, bereket',
    keywords: ['rızık', 'bereket', 'bolluk', 'zenginlik', 'helal', 'mülk', 'geçim'],
  },
  {
    slug: 'is-ticaret',
    title: 'İş ve Ticaret',
    subtitle: 'Başarı, hayırlı müşteriler, kazanç',
    keywords: ['iş', 'ticaret', 'başarı', 'kolaylık', 'çarşı', 'pazar', 'kazanç', 'hayırlı iş'],
  },
  {
    slug: 'borc-maddi',
    title: 'Borç ve Maddi Sıkıntı',
    subtitle: 'Borçlardan kurtulma, geçim kolaylığı',
    keywords: ['borç', 'fakirlik', 'maddi', 'geçim', 'sıkıntı', 'darlık'],
  },
  {
    slug: 'aile',
    title: 'Aile',
    subtitle: 'Eş, anne, baba ve çocuklar',
    keywords: ['aile', 'anne', 'baba', 'ebeveyn', 'yuva', 'kardeş', 'ev halkı'],
  },
  {
    slug: 'evlilik',
    title: 'Evlilik',
    subtitle: 'Hayırlı eş, huzurlu yuva',
    keywords: ['evlilik', 'eş', 'nikâh', 'nikah', 'yuva', 'evlenen'],
  },
  {
    slug: 'evlatlar',
    title: 'Evlatlar',
    subtitle: 'Eğitim, sağlık, güzel ahlak',
    keywords: ['evlat', 'çocuk', 'nesil', 'zürriyet', 'salih nesil'],
  },
  {
    slug: 'tovbe-istigfar',
    title: 'Tövbe ve İstiğfar',
    subtitle: 'Günahların bağışlanması',
    keywords: ['tövbe', 'istiğfar', 'bağışlanma', 'mağfiret', 'günah', 'af', 'affet'],
  },
  {
    slug: 'iman',
    title: 'İman',
    subtitle: 'İmanın kuvvetlenmesi, hidayet',
    keywords: ['iman', 'hidayet', 'sebat', 'din', 'kalp', 'takva', 'tevekkül'],
  },
  {
    slug: 'sukur',
    title: 'Şükür',
    subtitle: 'Allah’ın verdiği nimetlere şükür',
    keywords: ['şükür', 'hamd', 'nimet', 'teşekkür', 'razı'],
  },
  {
    slug: 'huzur-mutluluk',
    title: 'Huzur ve Mutluluk',
    subtitle: 'Kalp huzuru, manevi ferahlık',
    keywords: ['huzur', 'ferahlık', 'inşirah', 'mutluluk', 'nur', 'kalp'],
  },
  {
    slug: 'korku-endise',
    title: 'Korku ve Endişe',
    subtitle: 'Üzüntü, stres, sıkıntı',
    keywords: ['korku', 'endişe', 'üzüntü', 'hüzün', 'sıkıntı', 'keder', 'karabasan', 'stres'],
  },
  {
    slug: 'korunma',
    title: 'Korunma',
    subtitle: 'Nazar, haset ve kötülüklerden korunma',
    keywords: ['korunma', 'nazar', 'haset', 'şeytan', 'vesvese', 'zarar', 'felak', 'nâs', 'sığınma'],
  },
  {
    slug: 'ilim-egitim',
    title: 'İlim ve Eğitim',
    subtitle: 'Faydalı ilim, sınav ve öğrenme',
    keywords: ['ilim', 'eğitim', 'sınav', 'ders', 'bilgi', 'zihin', 'hikmet', 'anlayış'],
  },
  {
    slug: 'yolculuk',
    title: 'Yolculuk',
    subtitle: 'Güvenli ve hayırlı yolculuk',
    keywords: ['yolculuk', 'sefer', 'yola', 'ulaşmak', 'evden çıkış'],
  },
  {
    slug: 'vefat-edenler',
    title: 'Vefat Edenler',
    subtitle: 'Merhum yakınlarımız için dua',
    keywords: ['vefat', 'cenaze', 'merhum', 'ölü', 'taziye', 'kabir', 'ölen'],
  },
  {
    slug: 'ahiret',
    title: 'Ahiret',
    subtitle: 'Cennet, hesap günü, bağışlanma',
    keywords: ['ahiret', 'cennet', 'cehennem', 'hesap', 'kıyamet', 'güzel ölüm'],
  },
  {
    slug: 'islam-alemi',
    title: 'İslam Âlemi',
    subtitle: 'Mazlumlar, ihtiyaç sahipleri, barış',
    keywords: ['mazlum', 'islam âlemi', 'ümmet', 'zulüm', 'müminler', 'barış', 'kardeşlik'],
  },
  {
    slug: 'hac-umre',
    title: 'Hac ve Umre',
    subtitle: 'İbadet ve ziyaret duaları',
    keywords: ['hac', 'umre', 'telbiye', 'arafat', 'kâbe', 'ihram', 'tavaf'],
  },
  {
    slug: 'gunluk-hayat',
    title: 'Günlük Hayat',
    subtitle: 'Evden çıkma, yemek, uyku, uyanma',
    keywords: ['yemek', 'uyku', 'uyanma', 'sabah', 'akşam', 'ev', 'ezan', 'cami', 'abdest', 'kıyafet', 'yağmur'],
  },
];

// Mevcut dosyalarda OLMAYAN, tamamen yeni, doğrulanmış ve tekrarsız dualar
export const VERIFIED_NEW_DUAS: VerifiedDuaEntry[] = [
  // ================= SABAH, AKŞAM VE VAKİT DUALARI (Sünnette Sabit) =================
  {
    id: 'rehber-sabah-1',
    title: 'Sabah Olunca Okunan Sünnet Duası',
    arabicText: 'اَللّٰهُمَّ بِكَ أَصْبَحْنَا وَبِكَ أَمْسَيْنَا وَبِكَ نَحْيَا وَبِكَ نَمُوتُ وَإِلَيْكَ النُّشُورُ',
    transliteration: 'Allâhümme bike asbahnâ ve bike emseynâ ve bike nahyâ ve bike nemûtü ve ileyke’n-nüşûr.',
    translation: 'Allah’ım! Senin lütfunla sabaha ulaştık, senin lütfunla akşama erdik. Senin dilemenle yaşar, senin dilemenle ölürüz. Dönüş ve yeniden diriliş ancak sanadır.',
    source: 'Tirmizî, Deavât, 13; Ebû Dâvûd, Edeb, 110; İmam Nevevî, el-Ezkâr',
    sourceKind: 'hadith',
    categories: ['gunluk-hayat', 'sukur', 'iman'],
    timeSlots: ['sabah'],
    repeatSuggestion: 'Her sabah 1 defa',
    note: 'Sünnette sabit sabah zikirlerindendir; sabah güne tevhit ve teslimiyetle başlamak için okunur.',
  },
  {
    id: 'rehber-sabah-2',
    title: 'Bedene, Kulağa ve Göze Afiyet Duası',
    arabicText: 'اَللّٰهُمَّ عَافِنِي فِي بَدَنِي، اَللّٰهُمَّ عَافِنِي فِي سَمْعِي، اَللّٰهُمَّ عَافِنِي فِي بَصَرِي، لَا إِلٰهَ إِلَّا أَنْتَ',
    transliteration: 'Allâhümme âfinî fî bedenî, Allâhümme âfinî fî sem‘î, Allâhümme âfinî fî besarî, lâ ilâhe illâ ente.',
    translation: 'Allah’ım! Bedenime sağlık ve afiyet ver. Allah’ım! Kulağıma sağlık ve afiyet ver. Allah’ım! Gözüme sağlık ve afiyet ver. Senden başka hak ilah yoktur.',
    source: 'Ebû Dâvûd, Edeb, 109; Ahmed b. Hanbel, Müsned',
    sourceKind: 'hadith',
    categories: ['saglik-sifa', 'gunluk-hayat', 'korunma'],
    timeSlots: ['sabah', 'aksam'],
    repeatSuggestion: 'Sabah ve akşam 3’er defa',
  },
  {
    id: 'rehber-sabah-3',
    title: 'Allah’tan, İslam’dan ve Peygamberimizden Rıza Zikri',
    arabicText: 'رَضِيتُ بِاللّٰهِ رَبًّا، وَبِالْإِسْلَامِ دِينًا، وَبِمُحَمَّدٍ صَلَّى اللّٰهُ عَلَيْهِ وَسَلَّمَ نَبِيًّا',
    transliteration: 'Radîtü billâhi rabben ve bi’l-İslâmi dînen ve bi-Muhammedin sallallâhu aleyhi ve selleme nebiyyen.',
    translation: 'Rab olarak Allah’tan, din olarak İslam’dan ve peygamber olarak Hz. Muhammed’den (s.a.v.) razı oldum.',
    source: 'Ebû Dâvûd, Vitir, 26; Tirmizî, Deavât, 10',
    sourceKind: 'hadith',
    categories: ['iman', 'huzur-mutluluk', 'gunluk-hayat'],
    timeSlots: ['sabah', 'aksam'],
    repeatSuggestion: 'Sabah ve akşam 3’er defa',
  },
  {
    id: 'rehber-sabah-4',
    title: 'Hayy ve Kayyûm İstiğâse (Yardım) Duası',
    arabicText: 'يَا حَيُّ يَا قَيُّومُ بِرَحْمَتِكَ أَسْتَغِيثُ، أَصْلِحْ لِي شَأْنِي كُلَّهُ وَلَا تَكِلْنِي إِلَى نَفْسِي طَرْفَةَ عَيْنٍ',
    transliteration: 'Yâ Hayyü yâ Kayyûm, bi-rahmetike estağîsü, aslih lî şe’nî küllehû ve lâ tekilnî ilâ nefsî tarfete aynin.',
    translation: 'Ey daima diri olan (Hayy) ve her şeyi ayakta tutan (Kayyûm) Allah’ım! Rahmetinle senden yardım diliyorum. Bütün işlerimi düzelt ve beni göz açıp kapayıncaya kadar bile nefsimle baş başa bırakma.',
    source: 'Tirmizî, Deavât, 90; Nesâî, Amelü’l-Yevm, 570; Hâkim',
    sourceKind: 'hadith',
    categories: ['is-ticaret', 'korku-endise', 'huzur-mutluluk'],
    timeSlots: ['sabah', 'aksam'],
    repeatSuggestion: 'Sabah, akşam ve sıkıntı anlarında',
    note: 'Peygamber Efendimizin (s.a.v.) kızı Hz. Fâtıma’ya (r.a.) sabah ve akşam okumasını tavsiye ettiği duadır.',
  },
  {
    id: 'rehber-sabah-5',
    title: 'İslam Fıtratı Üzere Sabaha Ulaşma Duası',
    arabicText: 'أَصْبَحْنَا عَلَى فِطْرَةِ الْإِسْلَامِ وَعَلَى كَلِمَةِ الْإِخْلَاصِ وَعَلَى دِينِ نَبِيِّنَا مُحَمَّدٍ صَلَّى اللّٰهُ عَلَيْهِ وَسَلَّمَ',
    transliteration: 'Asbahnâ alâ fıtrati’l-İslâmi ve alâ kelimeti’l-ihlâsı ve alâ dîni nebiyyinâ Muhammedin sallallâhu aleyhi ve sellem.',
    translation: 'İslam fıtratı, ihlâs (tevhit) kelimesi ve Peygamberimiz Hz. Muhammed’in (s.a.v.) dini üzere sabaha ulaştık.',
    source: 'Ahmed b. Hanbel, Müsned, III/406; Nesâî, Amelü’l-Yevm',
    sourceKind: 'hadith',
    categories: ['iman', 'gunluk-hayat'],
    timeSlots: ['sabah'],
    repeatSuggestion: 'Her sabah 1 defa',
  },
  {
    id: 'rehber-ogle-1',
    title: 'Gün İçi Nimetlere Şükür Duası',
    arabicText: 'اَللّٰهُمَّ مَا أَصْبَحَ بِي مِنْ نِعْمَةٍ أَوْ بِأَحَدٍ مِنْ خَلْقِكَ فَمِنْكَ وَحْدَكَ لَا شَرِيكَ لَكَ، فَلَكَ الْحَمْدُ وَلَكَ الشُّكْرُ',
    transliteration: 'Allâhümme mâ asbaha bî min ni‘metin ev bi-ehadin min halkıke fe-minke vahdeke lâ şerîke leke, fe-leke’l-hamdü ve leke’ş-şükr.',
    translation: 'Allah’ım! Benimle veya yarattıklarından herhangi biriyle sabaha ulaşan her nimet yalnızca Sendendir. Senin hiçbir ortağın yoktur. Hamd de şükür de yalnız Sana mahsustur.',
    source: 'Ebû Dâvûd, Edeb, 110; İmam Nevevî, el-Ezkâr',
    sourceKind: 'hadith',
    categories: ['sukur', 'gunluk-hayat', 'rizik-zenginlik'],
    timeSlots: ['sabah', 'ogle'],
    repeatSuggestion: 'Sabah ve öğle vakti',
  },
  {
    id: 'rehber-aksam-1',
    title: 'Akşam Olunca Okunan Sünnet Duası',
    arabicText: 'اَللّٰهُمَّ بِكَ أَمْسَيْنَا وَبِكَ أَصْبَحْنَا وَبِكَ نَحْيَا وَبِكَ نَمُوتُ وَإِلَيْكَ الْمَصِيرُ',
    transliteration: 'Allâhümme bike emseynâ ve bike asbahnâ ve bike nahyâ ve bike nemûtü ve ileyke’l-masîr.',
    translation: 'Allah’ım! Senin lütfunla akşama ulaştık, senin lütfunla sabaha erdik. Senin dilemenle yaşar, senin dilemenle ölürüz. Nihai dönüş yalnız Sanadır.',
    source: 'Tirmizî, Deavât, 13; Ebû Dâvûd, Edeb, 110',
    sourceKind: 'hadith',
    categories: ['gunluk-hayat', 'sukur', 'ahiret'],
    timeSlots: ['aksam'],
    repeatSuggestion: 'Her akşam 1 defa',
  },
  {
    id: 'rehber-aksam-2',
    title: 'Dünya, Ahiret, Aile ve Mal İçin Afiyet Duası',
    arabicText: 'اَللّٰهُمَّ إِنِّي أَسْأَلُكَ الْعَفْوَ وَالْعَافِيَةَ فِي الدُّنْيَا وَالْآخِرَةِ، اَللّٰهُمَّ إِنِّي أَسْأَلُكَ الْعَفْوَ وَالْعَافِيَةَ فِي دِينِي وَدُنْيَايَ وَأَهْلِي وَمَالِي',
    transliteration: 'Allâhümme innî es’elüke’l-afve ve’l-âfiyete fi’d-dünyâ ve’l-âhirah. Allâhümme innî es’elüke’l-afve ve’l-âfiyete fî dînî ve dünyâye ve ehlî ve mâlî.',
    translation: 'Allah’ım! Senden dünya ve ahirette af ve afiyet dilerim. Allah’ım! Dinim, dünyam, ailem ve malım hakkında Senden af ve afiyet isterim.',
    source: 'Ebû Dâvûd, Edeb, 110; İbn Mâce, Dua, 14',
    sourceKind: 'hadith',
    categories: ['aile', 'saglik-sifa', 'korunma', 'ahiret'],
    timeSlots: ['sabah', 'aksam'],
    repeatSuggestion: 'Sabah ve akşam düzenli okunur',
  },
  {
    id: 'rehber-seher-1',
    title: 'Seher Vakti İstiğfarı',
    arabicText: 'أَسْتَغْفِرُ اللّٰهَ الْعَظِيمَ الَّذِي لَا إِلٰهَ إِلَّا هُوَ الْحَيَّ الْقَيُّومَ وَأَتُوبُ إِلَيْهِ',
    transliteration: 'Estağfirullâhe’l-azîm ellezî lâ ilâhe illâ hüve’l-hayye’l-kayyûme ve etûbü ileyh.',
    translation: 'Kendisinden başka ilah olmayan, daima diri (Hayy) ve her şeyi ayakta tutan (Kayyûm) yüce Allah’tan bağışlanma diler ve O’na tövbe ederim.',
    source: 'Ebû Dâvûd, Vitir, 26; Tirmizî, Deavât, 118',
    sourceKind: 'hadith',
    categories: ['tovbe-istigfar', 'ahiret', 'huzur-mutluluk'],
    timeSlots: ['seher', 'gece'],
    repeatSuggestion: 'Seher vakti ve namazlardan sonra',
  },
  {
    id: 'rehber-cuma-1',
    title: 'Cuma Günü Helal Rızık ve Bereket Yakarışı',
    arabicText: 'اَللّٰهُمَّ يَا غَنِيُّ يَا حَمِيدُ، يَا مُبْدِئُ يَا مُعِيدُ، يَا رَحِيمُ يَا وَدُودُ، أَغْنِنِي بِحَلَالِكَ عَنْ حَرَامِكَ وَبِفَضْلِكَ عَمَّنْ سِوَاكَ',
    transliteration: 'Allâhümme yâ Ganiyyü yâ Hamîdü, yâ Mübdiü yâ Muîdü, yâ Rahîmü yâ Vedûd! Eğninî bi-halâlike an harâmike ve bi-fadlike ammen sivâk.',
    translation: 'Ey hiçbir şeye muhtaç olmayan Ganî, övgüye layık Hamîd, örneksiz yaratan Mübdi, tekrar dirilten Muîd, merhametli Rahîm ve kullarını çok seven Vedûd Allah’ım! Beni helal kıldıklarınla yetindir, haramlardan koru ve lütfunla Senden başkasına muhtaç etme.',
    source: 'Klasik Dua Mecmuaları (Esmaü’l-Hüsna ile yakarış; Cuma icabet saatinde okunur)',
    sourceKind: 'sahaba',
    categories: ['rizik-zenginlik', 'is-ticaret', 'borc-maddi'],
    timeSlots: ['cuma'],
    note: 'Cuma gününde duaların kabulüne vesile olan icabet saatinde (özellikle ikindi ile akşam arası) okunması güzel görülen meşhur yakarıştır.',
  },
  {
    id: 'rehber-ramazan-1',
    title: 'İftar Duası (Oruç Açarken)',
    arabicText: 'اَللّٰهُمَّ لَكَ صُمْتُ وَبِكَ آمَنْتُ وَعَلَيْكَ تَوَكَّلْتُ وَعَلَى رِزْقِكَ أَفْطَرْتُ',
    transliteration: 'Allâhümme leke sumtü ve bike âmentü ve aleyke tevekkeltü ve alâ rızkıke eftartü.',
    translation: 'Allah’ım! Senin rızan için oruç tuttum, Sana iman ettim, Sana güvenip dayandım ve Senin verdiğin rızıkla orucumu açtım.',
    source: 'Ebû Dâvûd, Savm, 22; Diyanet İşleri Başkanlığı İlmihali',
    sourceKind: 'hanefi',
    categories: ['gunluk-hayat', 'sukur'],
    timeSlots: ['ramazan', 'mubarek'],
    hanefiTopic: 'ramazan-oruc',
  },
  {
    id: 'rehber-ramazan-2',
    title: 'İftar Sonrası Şükür ve Ecir Duası',
    arabicText: 'ذَهَبَ الظَّمَأُ وَابْتَلَّتِ الْعُرُوقُ وَثَبَتَ الْأَجْرُ إِنْ شَاءَ اللّٰهُ',
    transliteration: 'Zehebe’z-zameü vebtelleti’l-urûku ve sebete’l-ecru inşâallâh.',
    translation: 'Susuzluk gitti, damarlar ıslandı ve inşallah ecir (sevap) sabit oldu.',
    source: 'Ebû Dâvûd, Savm, 22; İmam Nevevî, el-Ezkâr',
    sourceKind: 'hadith',
    categories: ['sukur', 'gunluk-hayat'],
    timeSlots: ['ramazan'],
    hanefiTopic: 'ramazan-oruc',
  },

  // ================= İBADET & NAMAZ DUALARI (TÜM SAHİH SÜNNET DUALARI BİR ARADA) =================
  {
    id: 'hanefi-subhaneke',
    title: 'Sübhaneke Duası (Namaza Başlama ve Cenaze Namazı)',
    arabicText: 'سُبْحَانَكَ اَللّٰهُمَّ وَبِحَمْدِكَ وَتَبَارَكَ اسْمُكَ وَتَعَالٰى جَدُّكَ (وَجَلَّ ثَنَآؤُكَ) وَلَا إِلٰهَ غَيْرُكَ',
    transliteration: 'Sübhânekellâhümme ve bi-hamdik, ve tebârekesmük, ve teâlâ ceddük (ve celle senâük*) ve lâ ilâhe ğayrük.',
    translation: 'Allah’ım! Sen eksik sıfatlardan pak ve uzaksın. Seni daima böyle tenzih eder ve överim. Senin adın mübarektir. Varlığın her şeyden üstündür. (Cenaze namazında: Senin şanın yücedir.) Senden başka ilah yoktur.',
    source: 'Ebû Dâvûd, Salât, 121; Tirmizî, Salât, 67; Diyanet İşleri Başkanlığı',
    sourceKind: 'hanefi',
    categories: ['iman', 'sukur', 'gunluk-hayat'],
    hanefiTopic: 'namaz-ici',
    note: 'İftitah tekbirinden sonra okunan sünnet açılış duasıdır; parantez içindeki "ve celle senâük" kısmı cenaze namazında eklenir.',
  },
  {
    id: 'ibadet-veccehtu',
    title: 'Namaza Başlama Duası (Veccehtü — İftitah Duası)',
    arabicText: 'وَجَّهْتُ وَجْهِيَ لِلَّذِي فَطَرَ السَّمَاوَاتِ وَالْأَرْضَ حَنِيفًا وَمَا أَنَا مِنَ الْمُشْرِكِينَ، إِنَّ صَلَاتِي وَنُسُكِي وَمَحْيَايَ وَمَمَاتِي لِلّٰهِ رَبِّ الْعَالَمِينَ',
    transliteration: 'Veccehtü vechiye lillezî fetare’s-semâvâti ve’l-arda hanîfen ve mâ ene mine’l-müşrikîn; inne salâtî ve nüsükî ve mahyâye ve memâtî lillâhi Rabbi’l-âlemîn.',
    translation: 'Ben yüzümü, gökleri ve yeri yoktan yaratan Allah’a, hakka yönelen (hanîf) bir kul olarak çevirdim; ben müşriklerden değilim. Şüphesiz namazım, ibadetlerim, hayatım ve ölümüm âlemlerin Rabbi olan Allah içindir.',
    source: 'Müslim, Salâtü’l-Müsâfirîn, 201; Ebû Dâvûd, Salât, 121',
    sourceKind: 'hanefi',
    categories: ['iman', 'sukur', 'gunluk-hayat'],
    hanefiTopic: 'namaz-ici',
    note: 'Peygamber Efendimizin (s.a.v.) iftitah tekbirinden hemen sonra okuduğu sahih namaza başlama (açılış) dualarındandır.',
  },
  {
    id: 'hanefi-ettehiyyatu',
    title: 'Ettehiyyâtü (Tahiyyat) Duası',
    arabicText: 'اَلتَّحِيَّاتُ لِلّٰهِ وَالصَّلَوَاتُ وَالطَّيِّبَاتُ، اَلسَّلَامُ عَلَيْكَ أَيُّهَا النَّبِيُّ وَرَحْمَةُ اللّٰهِ وَبَرَكَاتُهُ، اَلسَّلَامُ عَلَيْنَا وَعَلَى عِبَادِ اللّٰهِ الصَّالِحِينَ، أَشْهَدُ أَنْ لَا إِلٰهَ إِلَّا اللّٰهُ وَأَشْهَدُ أَنَّ مُحَمَّدًا عَبْدُهُ وَرَسُولُهُ',
    transliteration: 'Ettehiyyâtü lillâhi ve’s-salavâtü ve’t-tayyibât. Es-selâmü aleyke eyyühe’n-nebiyyü ve rahmetullâhi ve berakâtüh. Es-selâmü aleynâ ve alâ ibâdillâhi’s-sâlihîn. Eşhedü en lâ ilâhe illallâh ve eşhedü enne Muhammeden abdühû ve Resûlüh.',
    translation: 'Dil, beden ve mal ile yapılan bütün ibadetler Allah’adır. Ey Peygamber! Allah’ın selamı, rahmeti ve bereketi senin üzerine olsun. Selam bizim ve Allah’ın bütün salih kullarının üzerine olsun. Şahitlik ederim ki Allah’tan başka ilah yoktur ve yine şahitlik ederim ki Muhammed, O’nun kulu ve elçisidir.',
    source: 'Buhârî, Ezân, 148; Müslim, Salât, 55 (İbn Mes‘ûd rivayeti)',
    sourceKind: 'hanefi',
    categories: ['iman', 'gunluk-hayat'],
    hanefiTopic: 'namaz-ici',
    note: 'Namazların oturuşlarında (ka‘de) okunan mübarek tahiyyat ve şehadet duasıdır.',
  },
  {
    id: 'hanefi-salli',
    title: 'Allahümme Salli Duası (Salavat-ı İbrâhîmiyye)',
    arabicText: 'اَللّٰهُمَّ صَلِّ عَلَى مُحَمَّدٍ وَعَلَى آلِ مُحَمَّدٍ، كَمَا صَلَّيْتَ عَلَى إِبْرَاهِيمَ وَعَلَى آلِ إِبْرَاهِيمَ، إِنَّكَ حَمِيدٌ مَجِيدٌ',
    transliteration: 'Allâhümme salli alâ Muhammedin ve alâ âli Muhammed. Kemâ salleyte alâ İbrâhîme ve alâ âli İbrâhîm. İnneke hamîdün mecîd.',
    translation: 'Allah’ım! Hz. Muhammed’e ve Muhammed’in ailesine (ümmetine) rahmet eyle; şerefini yücelt. Tıpkı Hz. İbrahim’e ve İbrahim’in ailesine rahmet ettiğin gibi. Şüphesiz övülmeye layık olan ve şan-şeref sahibi olan yalnız Sensin.',
    source: 'Buhârî, Enbiyâ, 10; Müslim, Salât, 66; Diyanet İlmihali',
    sourceKind: 'hanefi',
    categories: ['iman', 'gunluk-hayat'],
    hanefiTopic: 'namaz-ici',
  },
  {
    id: 'hanefi-barik',
    title: 'Allahümme Bârik Duası',
    arabicText: 'اَللّٰهُمَّ بَارِكْ عَلَى مُحَمَّدٍ وَعَلَى آلِ مُحَمَّدٍ، كَمَا بَارَكْتَ عَلَى إِبْرَاهِيمَ وَعَلَى آلِ إِبْرَاهِيمَ، إِنَّكَ حَمِيدٌ مَجِيدٌ',
    transliteration: 'Allâhümme bârik alâ Muhammedin ve alâ âli Muhammed. Kemâ bârekte alâ İbrâhîme ve alâ âli İbrâhîm. İnneke hamîdün mecîd.',
    translation: 'Allah’ım! Hz. Muhammed’e ve Muhammed’in ailesine (ümmetine) bereket, hayır ve bolluk ihsan et. Tıpkı Hz. İbrahim’e ve İbrahim’in ailesine bereket verdiğin gibi. Şüphesiz övülmeye layık olan ve şan-şeref sahibi olan yalnız Sensin.',
    source: 'Buhârî, Enbiyâ, 10; Müslim, Salât, 66; Diyanet İlmihali',
    sourceKind: 'hanefi',
    categories: ['iman', 'rizik-zenginlik', 'gunluk-hayat'],
    hanefiTopic: 'namaz-ici',
  },
  {
    id: 'hanefi-kunut-1',
    title: 'Kunut Duası 1 (Allâhümme İnnâ Nesteînük)',
    arabicText: 'اَللّٰهُمَّ إِنَّا نَسْتَعِينُكَ وَنَسْتَغْفِرُكَ وَنَسْتَهْدِيكَ وَنُؤْمِنُ بِكَ وَنَتُوبُ إِلَيْكَ وَنَتَوَكَّلُ عَلَيْكَ وَنُثْنِي عَلَيْكَ الْخَيْرَ كُلَّهُ نَشْكُرُكَ وَلَا نَكْفُرُكَ وَنَخْلَعُ وَنَتْرُكُ مَنْ يَفْجُرُكَ',
    transliteration: 'Allâhümme innâ nesteînüke ve nestağfirüke ve nestehdîk. Ve nü’minü bike ve netûbü ileyk. Ve netevekkelü aleyke ve nüsnî aleyke’l-hayra küllehû neşkürüke ve lâ nekfürük. Ve nahleu ve netrükü men yefcürük.',
    translation: 'Allah’ım! Senden yardım isteriz, günahlarımızı bağışlamanı ve bizi hidayete erdirmeni dileriz. Sana inanır, Sana tövbe eder ve Sana tevekkül ederiz. Seni bütün hayırlarla över, Sana şükrederiz; hiçbir nimetini inkâr etmeyiz. Sana isyan edenleri terk eder ve onlardan uzaklaşırız.',
    source: 'İbn Ebî Şeybe, Musannef; Diyanet İşleri Başkanlığı İlmihali',
    sourceKind: 'hanefi',
    categories: ['iman', 'tovbe-istigfar', 'sukur'],
    hanefiTopic: 'kunut',
    note: 'Vitir namazının 3. rekâtında okunan temel Kunut dualarındandır.',
  },
  {
    id: 'hanefi-kunut-2',
    title: 'Kunut Duası 2 (Allâhümme İyyâke Na‘büdü)',
    arabicText: 'اَللّٰهُمَّ إِيَّاكَ نَعْبُدُ وَلَكَ نُصَلِّي وَنَسْجُدُ وَإِلَيْكَ نَسْعَى وَنَحْفِدُ نَرْجُو رَحْمَتَكَ وَنَخْشَى عَذَابَكَ إِنَّ عَذَابَكَ بِالْكُفَّارِ مُلْحِقٌ',
    transliteration: 'Allâhümme iyyâke na‘büdü ve leke nüsallî ve nescüdü ve ileyke nes‘â ve nahfidü nercû rahmeteke ve nahşâ azâbeke inne azâbeke bi’l-küffâri mülhık.',
    translation: 'Allah’ım! Biz yalnız Sana kulluk ederiz. Namazı yalnız Senin için kılar, ancak Sana secde ederiz. Yalnız Sana koşar ve rızana ulaştıracak işlere gayret ederiz. Rahmetini umar, azabından korkarız. Şüphesiz Senin azabın inkâr edenlere ulaşır.',
    source: 'Beyhakî, es-Sünenü’l-Kübrâ; Diyanet İşleri Başkanlığı İlmihali',
    sourceKind: 'hanefi',
    categories: ['iman', 'ahiret'],
    hanefiTopic: 'kunut',
    note: 'Kunut 1 duasının hemen ardından okunur. Ezbere bilmeyenler öğreninceye kadar "Rabbenâ âtinâ..." ayetini okuyabilir.',
  },
  {
    id: 'ibadet-kunut-hidayet',
    title: 'Kunut Duası 3 (Allâhümmehdinî Fîmen Hedeyt)',
    arabicText: 'اَللّٰهُمَّ اهْدِنِي فِيمَنْ هَدَيْتَ، وَعَافِنِي فِيمَنْ عَافَيْتَ، وَتَوَلَّنِي فِيمَنْ تَوَلَّيْتَ، وَبَارِكْ لِي فِيمَا أَعْطَيْتَ، وَقِنِي شَرَّ مَا قَضَيْتَ، فَإِنَّكَ تَقْضِي وَلَا يُقْضَى عَلَيْكَ، تَبَارَكْتَ رَبَّنَا وَتَعَالَيْتَ',
    transliteration: 'Allâhümmehdinî fîmen hedeyte, ve âfinî fîmen âfeyte, ve tevellenî fîmen tevelleyte, ve bârik lî fîmâ a‘tayte, ve kınî şerra mâ kadayte; feinneke takdî ve lâ yukdâ aleyk, tebârekte Rabbenâ ve teâleyt.',
    translation: 'Allah’ım! Hidayete erdirdiklerinle birlikte beni de hidayete erdir, afiyet verdiklerinle birlikte bana da afiyet ver, dost edindiklerinle birlikte beni de dost edin, bana verdiğin nimetleri bereketli kıl ve hükmettiğin şeylerin şerrinden beni koru. Şüphesiz Sen hüküm verirsin, Senin üzerine hüküm verilmez. Ey Rabbimiz! Sen pek mübarek ve pek yücesin.',
    source: 'Ebû Dâvûd, Vitir, 5; Tirmizî, Vitir, 10; Nesâî, Kıyâmü’l-Leyl, 51',
    sourceKind: 'hanefi',
    categories: ['iman', 'huzur-mutluluk', 'korunma'],
    hanefiTopic: 'kunut',
    note: 'Peygamber Efendimizin (s.a.v.) torunu Hz. Hasan’a (r.a.) öğrettiği, sabah ve vitir namazlarında okunan çok faziletli sahih Kunut duasıdır.',
  },
  {
    id: 'hanefi-namaz-selam',
    title: 'Namaz Sonrası Selam ve Esenlik Duası',
    arabicText: 'اَللّٰهُمَّ أَنْتَ السَّلَامُ وَمِنْكَ السَّلَامُ، تَبَارَكْتَ يَا ذَا الْجَلَالِ وَالْإِكْرَامِ',
    transliteration: 'Allâhümme ente’s-selâmü ve minke’s-selâm, tebârekte yâ ze’l-celâli ve’l-ikrâm.',
    translation: 'Allah’ım! Sen Selâm’sın (her türlü eksiklikten uzaksın); selam ve esenlik ancak Sendendir. Ey azamet ve ikram sahibi Rabbim, Senin şanın pek yücedir.',
    source: 'Müslim, Mesâcid, 135; Diyanet İşleri Başkanlığı İlmihali',
    sourceKind: 'hanefi',
    categories: ['huzur-mutluluk', 'gunluk-hayat'],
    hanefiTopic: 'namaz-sonrasi',
    note: 'Farz namazlarda selam verdikten hemen sonra okunur; ardından sünnet veya Âyetel Kürsî + 33’er tesbihat (Sübhânallâh, Elhamdülillâh, Allâhu Ekber) yapılır.',
  },
  {
    id: 'hanefi-abdest-sonra',
    title: 'Abdest Sonrası Sünnet Duası',
    arabicText: 'أَشْهَدُ أَنْ لَا إِلٰهَ إِلَّا اللّٰهُ وَحْدَهُ لَا شَرِيكَ لَهُ وَأَشْهَدُ أَنَّ مُحَمَّدًا عَبْدُهُ وَرَسُولُهُ، اَللّٰهُمَّ اجْعَلْنِي مِنَ التَّوَّابِينَ وَاجْعَلْنِي مِنَ الْمُتَطَهِّرِينَ',
    transliteration: 'Eşhedü en lâ ilâhe illallâhü vahdehû lâ şerîke leh ve eşhedü enne Muhammeden abdühû ve Resûlüh. Allâhümmec‘alnî mine’t-tevvâbîne vec‘alnî mine’l-mütetahhirîn.',
    translation: 'Şahitlik ederim ki tek olan ve ortağı bulunmayan Allah’tan başka ilah yoktur. Yine şahitlik ederim ki Hz. Muhammed O’nun kulu ve elçisidir. Allah’ım! Beni çokça tövbe edenlerden ve tertemiz olan kullarından eyle.',
    source: 'Müslim, Tahâret, 17; Tirmizî, Tahâret, 41',
    sourceKind: 'hanefi',
    categories: ['tovbe-istigfar', 'gunluk-hayat', 'iman'],
    hanefiTopic: 'abdest',
    note: 'Abdeste "Eûzü-Besmele" ile başlamak ve abdest bitince bu duayı okumak sünnettir.',
  },
  {
    id: 'hanefi-cenaze',
    title: 'Cenaze Namazı Duası',
    arabicText: 'اَللّٰهُمَّ اغْفِرْ لِحَيِّنَا وَمَيِّتِنَا وَشَاهِدِنَا وَغَائِبِنَا وَذَكَرِنَا وَأُنْثَانَا وَصَغِيرِنَا وَكَبِيرِنَا، اَللّٰهُمَّ مَنْ أَحْيَيْتَهُ مِنَّا فَأَحْيِهِ عَلَى الْإِسْلَامِ وَمَنْ تَوَفَّيْتَهُ مِنَّا فَتَوَفَّهُ عَلَى الْإِيمَانِ',
    transliteration: 'Allâhümmağfir li-hayyinâ ve meyyitinâ ve şâhidinâ ve ğâibinâ ve zekerinâ ve ünsânâ ve sağîrinâ ve kebîrinâ. Allâhümme men ahyeytehû minnâ fe-ahyihî ale’l-İslâm ve men teveffeytehû minnâ fe-teveffehû ale’l-îmân.',
    translation: 'Allah’ım! Dirilerimizi, ölülerimizi, burada bulunanlarımızı, bulunmayanlarımızı, erkeklerimizi, kadınlarımızı, küçüklerimizi ve büyüklerimizi bağışla. Allah’ım! Bizden yaşattıklarını İslam üzere yaşat; vefat ettirdiklerini de iman üzere vefat ettir.',
    source: 'Ebû Dâvûd, Cenâiz, 56; Tirmizî, Cenâiz, 38; Diyanet İşleri Başkanlığı',
    sourceKind: 'hanefi',
    categories: ['vefat-edenler', 'ahiret', 'islam-alemi'],
    hanefiTopic: 'cenaze',
    note: 'Cenaze namazının 3. tekbirinden sonra okunur. Bilmeyenler Kunut veya Rabbenâ âtinâ dualarını da okuyabilir.',
  },
  {
    id: 'hanefi-telbiye',
    title: 'Hac ve Umre Telbiye Duası',
    arabicText: 'لَبَّيْكَ اللّٰهُمَّ لَبَّيْكَ، لَبَّيْكَ لَا شَرِيكَ لَكَ لَبَّيْكَ، إِنَّ الْحَمْدَ وَالنِّعْمَةَ لَكَ وَالْمُلْكَ، لَا شَرِيكَ لَكَ',
    transliteration: 'Lebbeyk Allâhümme lebbeyk! Lebbeyk lâ şerîke leke lebbeyk! İnne’l-hamde ve’n-ni‘mete leke ve’l-mülk, lâ şerîke lek.',
    translation: 'Buyur Allah’ım buyur, emrine amadeyim! Senin hiçbir ortağın yoktur, buyur! Şüphesiz hamd Sana mahsustur; nimet de mülk de Senindir. Senin hiçbir ortağın yoktur.',
    source: 'Buhârî, Hac, 26; Müslim, Hac, 19; Diyanet Hac Rehberi',
    sourceKind: 'hanefi',
    categories: ['hac-umre', 'iman', 'sukur'],
    hanefiTopic: 'hac-umre',
    note: 'İhrama girerken niyetle birlikte okunur; hac ve umre boyunca sıkça tekrarlanır.',
  },

  // ================= EL-EZKÂR, RİYÂZÜ'S-SÂLİHÎN, SAHABE & 20 KATEGORİ DUALARI =================
  {
    id: 'rehber-nevevi-1',
    title: 'Dünya ve Ahiret İyiliğini Toplayan Kapsamlı Dua',
    arabicText: 'اَللّٰهُمَّ اغْفِرْ لِي وَارْحَمْنِي وَعَافِنِي وَارْزُقْنِي',
    transliteration: 'Allâhümmağfir lî, verhamnî, ve âfinî, verzuknî.',
    translation: 'Allah’ım! Beni bağışla, bana merhamet et, bana sağlık ve afiyet ver ve beni helal rızıkla rızıklandır.',
    source: 'Müslim, Zikir, 35; İmam Nevevî, Riyâzü’s-Sâlihîn (No: 470) & el-Ezkâr',
    sourceKind: 'hadith',
    categories: ['rizik-zenginlik', 'saglik-sifa', 'tovbe-istigfar', 'ahiret'],
    note: 'Hz. Peygamber (s.a.v.), yeni Müslüman olan bir sahabeye bu dört kelimeyi öğretmiş ve "Bunlar senin dünya ve ahiretini bir araya toplar" buyurmuştur.',
  },
  {
    id: 'rehber-sahabe-ebubekir',
    title: 'Hz. Ebû Bekir’e (r.a.) Öğretilen Bağışlanma Duası',
    arabicText: 'اَللّٰهُمَّ إِنِّي ظَلَمْتُ نَفْسِي ظُلْمًا كَثِيرًا وَلَا يَغْفِرُ الذُّنُوبَ إِلَّا أَنْتَ، فَاغْفِرْ لِي مَغْفِرَةً مِنْ عِنْدِكَ وَارْحَمْنِي إِنَّكَ أَنْتَ الْغَفُورُ الرَّحِيمُ',
    transliteration: 'Allâhümme innî zalemtü nefsî zulmen kesîran ve lâ yağfiru’z-zünûbe illâ ente, fağfir lî mağfiraten min indike verhamnî inneke ente’l-ğafûru’r-rahîm.',
    translation: 'Allah’ım! Şüphesiz ben nefsime çok zulmettim. Günahları bağışlayacak olan ancak Sensin. Öyleyse katından büyük bir mağfiretle beni bağışla ve bana merhamet et. Çünkü çok bağışlayan ve çok merhamet eden yalnız Sensin.',
    source: 'Buhârî, Ezân, 149, Deavât, 17; Müslim, Zikir, 48',
    sourceKind: 'sahaba',
    categories: ['tovbe-istigfar', 'ahiret', 'iman'],
    timeSlots: ['seher', 'gece'],
    note: 'Hz. Ebû Bekir (r.a.) "Ey Allah’ın Resûlü, bana namazımda okuyacağım bir dua öğret" deyince Peygamberimiz (s.a.v.) bu duayı öğretmiştir.',
  },
  {
    id: 'rehber-borc-halal',
    title: 'Borçtan Kurtulma ve Helal Kazanç Duası (Hz. Ali Rivayeti)',
    arabicText: 'اَللّٰهُمَّ اكْفِنِي بِحَلَالِكَ عَنْ حَرَامِكَ، وَأَغْنِنِي بِفَضْلِكَ عَمَّنْ سِوَاكَ',
    transliteration: 'Allâhümme ekfinî bi-halâlike an harâmike ve ağninî bi-fadlike ammen sivâk.',
    translation: 'Allah’ım! Bana helal rızık nasip ederek haramlardan koru; lütfunla beni Senden başkasına muhtaç etme.',
    source: 'Tirmizî, Deavât, 111; İmam Nevevî, el-Ezkâr',
    sourceKind: 'hadith',
    categories: ['borc-maddi', 'rizik-zenginlik', 'is-ticaret'],
    note: 'Hz. Ali (r.a.), borç sıkıntısı çeken bir kişiye Peygamberimizden (s.a.v.) öğrendiği bu duayı tavsiye etmiştir.',
  },
  {
    id: 'rehber-nazar-1',
    title: 'Nazar, Kem Göz ve Kötülüklerden Korunma Duası',
    arabicText: 'أَعُوذُ بِكَلِمَاتِ اللّٰهِ التَّامَّةِ مِنْ كُلِّ شَيْطَانٍ وَهَامَّةٍ وَمِنْ كُلِّ عَيْنٍ لَامَّةٍ',
    transliteration: 'Eûzü bi-kelimâtillâhi’t-tâmmeti min külli şeytânin ve hâmmetin ve min külli aynin lâmmeh.',
    translation: 'Her türlü şeytandan, zararlı canlılardan ve her kem gözden (nazardan) Allah’ın eksiksiz kelimelerine sığınırım.',
    source: 'Buhârî, Enbiyâ, 10; Ebû Dâvûd, Sünnet, 20; Tirmizî, Tıbb, 18',
    sourceKind: 'hadith',
    categories: ['korunma', 'evlatlar', 'aile'],
    note: 'Peygamber Efendimiz (s.a.v.) torunları Hz. Hasan ve Hz. Hüseyin’i korumak için bu duayı okur ve Hz. İbrahim’in de oğullarına bu duayla sığındığını belirtirdi.',
  },
  {
    id: 'rehber-yolculuk-1',
    title: 'Yolculuk (Sefer) Duası',
    arabicText: 'سُبْحَانَ الَّذِي سَخَّرَ لَنَا هٰذَا وَمَا كُنَّا لَهُ مُقْرِنِينَ وَإِنَّا إِلَى رَبِّنَا لَمُنْقَلِبُونَ، اَللّٰهُمَّ هَوِّنْ عَلَيْنَا سَفَرَنَا هٰذَا وَاطْوِ عَنَّا بُعْدَهُ، اَللّٰهُمَّ أَنْتَ الصَّاحِبُ فِي السَّفَرِ وَالْخَلِيفَةُ فِي الْأَهْلِ',
    transliteration: 'Sübhânellezî sehhare lenâ hâzâ ve mâ künnâ lehû mukrinîne ve innâ ilâ Rabbinâ le-münkalibûn. Allâhümme hevvin aleynâ seferenâ hâzâ vatvi annâ bu‘dehû. Allâhümme ente’s-sâhibü fi’s-seferi ve’l-halîfetü fi’l-ehl.',
    translation: 'Bunu bizim hizmetimize veren Allah’ı tenzih ederiz; yoksa bizim buna gücümüz yetmezdi. Şüphesiz biz Rabbimize döneceğiz. Allah’ım! Bu yolculuğumuzu bize kolaylaştır ve uzağını yakın eyle. Allah’ım! Yolculukta yardımcımız, geride kalan ailemizin koruyucusu Sensin.',
    source: 'Müslim, Hac, 425; Ebû Dâvûd, Cihâd, 72; Zuhruf Suresi 13-14',
    sourceKind: 'hadith',
    categories: ['yolculuk', 'korunma', 'aile'],
  },
  {
    id: 'rehber-ezan-1',
    title: 'Ezan Sonrası Okunan Dua',
    arabicText: 'اَللّٰهُمَّ رَبَّ هٰذِهِ الدَّعْوَةِ التَّامَّةِ وَالصَّلَاةِ الْقَائِمَةِ، آتِ مُحَمَّدًا الْوَسِيلَةَ وَالْفَضِيلَةَ، وَابْعَثْهُ مَقَامًا مَحْمُودًا الَّذِي وَعَدْتَهُ',
    transliteration: 'Allâhümme Rabbe hâzihi’d-da‘veti’t-tâmmeti ve’s-salâti’l-kâimeh, âti Muhammedeni’l-vesîlete ve’l-fazîlete veb‘ashü makâmen mahmûdenillezî veadteh.',
    translation: 'Ey bu eksiksiz davetin ve kılınacak namazın Rabbi olan Allah’ım! Hz. Muhammed’e vesileyi ve fazileti ver; O’nu kendisine vadettiğin Makâm-ı Mahmûd’a ulaştır.',
    source: 'Buhârî, Ezân, 8; Ebû Dâvûd, Salât, 37',
    sourceKind: 'hadith',
    categories: ['gunluk-hayat', 'ahiret'],
  },
  {
    id: 'rehber-ev-giris',
    title: 'Eve Girerken Okunan Bereket Duası',
    arabicText: 'بِسْمِ اللّٰهِ وَلَجْنَا، وَبِسْمِ اللّٰهِ خَرَجْنَا، وَعَلَى اللّٰهِ رَبِّنَا تَوَكَّلْنَا',
    transliteration: 'Bismillâhi velecnâ ve bismillâhi harecnâ ve alallâhi Rabbenâ tevekkelnâ.',
    translation: 'Allah’ın adıyla girdik, Allah’ın adıyla çıktık ve yalnızca Rabbimiz olan Allah’a tevekkül ettik.',
    source: 'Ebû Dâvûd, Edeb, 112; İmam Nevevî, el-Ezkâr',
    sourceKind: 'hadith',
    categories: ['gunluk-hayat', 'aile', 'huzur-mutluluk'],
    note: 'Eve girerken bu dua okunur ve ardından ev halkına selam verilir.',
  },
  {
    id: 'rehber-cami-giris',
    title: 'Camiye Girerken ve Çıkarken Okunan Dua',
    arabicText: 'اَللّٰهُمَّ افْتَحْ لِي أَبْوَابَ رَحْمَتِكَ ۝ اَللّٰهُمَّ إِنِّي أَسْأَلُكَ مِنْ فَضْلِكَ',
    transliteration: 'Girerken: Allâhümmeftah lî ebvâbe rahmetik. • Çıkarken: Allâhümme innî es’elüke min fadlik.',
    translation: 'Girerken: "Allah’ım! Bana rahmet kapılarını aç." • Çıkarken: "Allah’ım! Senden lütfunu ve fazlını dilerim."',
    source: 'Müslim, Müsâfirîn, 68; Tirmizî, Salât, 231',
    sourceKind: 'hadith',
    categories: ['gunluk-hayat', 'rizik-zenginlik'],
  },
  {
    id: 'rehber-yagmur-1',
    title: 'Yağmur Yağarken Okunan Bereket Duası',
    arabicText: 'اَللّٰهُمَّ صَيِّبًا نَافِعًا',
    transliteration: 'Allâhümme sayyiben nâfian.',
    translation: 'Allah’ım! Bunu faydalı ve bereketli bir yağmur eyle.',
    source: 'Buhârî, İstiskâ, 23; Nesâî, İstiskâ, 16',
    sourceKind: 'hadith',
    categories: ['gunluk-hayat', 'sukur', 'rizik-zenginlik'],
  },
  {
    id: 'rehber-evlilik-tebrik',
    title: 'Evlilik ve Yeni Yuva İçin Bereket Duası',
    arabicText: 'بَارَكَ اللّٰهُ لَكَ وَبَارَكَ عَلَيْكَ وَجَمَعَ بَيْنَكُمَا فِي خَيْرٍ',
    transliteration: 'Bârekallâhü leke ve bâreke aleyke ve cemea beynekümâ fî hayr.',
    translation: 'Allah bu evliliği senin için mübarek kılsın, bereketini üzerinize daim eylesin ve ikinizi hayır üzere bir arada tutsun.',
    source: 'Ebû Dâvûd, Nikâh, 36; Tirmizî, Nikâh, 7; İbn Mâce, Nikâh, 23',
    sourceKind: 'hadith',
    categories: ['evlilik', 'aile', 'huzur-mutluluk'],
  },
  {
    id: 'rehber-kolaylik-1',
    title: 'Zor İşlerin Kolaylaşması İçin Dua',
    arabicText: 'اَللّٰهُمَّ لَا سَهْلَ إِلَّا مَا جَعَلْتَهُ سَهْلًا، وَأَنْتَ تَجْعَلُ الْحَزْنَ إِذَا شِئْتَ سَهْلًا',
    transliteration: 'Allâhümme lâ sehle illâ mâ cealtehû sehlen, ve ente tec‘alü’l-hazne izâ şi’te sehlen.',
    translation: 'Allah’ım! Senin kolaylaştırdığından başka hiçbir kolaylık yoktur. Sen dilersen en zor ve çetin işi bile kolay kılarsın.',
    source: 'İbn Hibbân, Sahîh, 974; İmam Nevevî, el-Ezkâr',
    sourceKind: 'hadith',
    categories: ['is-ticaret', 'ilim-egitim', 'korku-endise'],
  },
  {
    id: 'rehber-vefat-taziye',
    title: 'Musibet, Vefat ve Taziye Anında Okunan Dua',
    arabicText: 'إِنَّا لِلّٰهِ وَإِنَّا إِلَيْهِ رَاجِعُونَ، اَللّٰهُمَّ أْجُرْنِي فِي مُصِيبَتِي وَأَخْلِفْ لِي خَيْرًا مِنْهَا',
    transliteration: 'İnnâ lillâhi ve innâ ileyhi râciûn. Allâhümme’curnî fî musîbetî ve ahlif lî hayran minhâ.',
    translation: 'Şüphesiz biz Allah’a aidiz ve şüphesiz O’na döneceğiz. Allah’ım! Bu musibetimde bana ecir ver ve bana bundan daha hayırlısını nasip eyle.',
    source: 'Bakara Suresi, 156; Müslim, Cenâiz, 3',
    sourceKind: 'hadith',
    categories: ['vefat-edenler', 'korku-endise', 'ahiret'],
  },
  {
    id: 'rehber-mazlum-1',
    title: 'Mazlumlar ve İslam Âlemi İçin Kurtuluş Duası',
    arabicText: 'اَللّٰهُمَّ أَنْجِ الْمُسْتَضْعَفِينَ مِنَ الْمُؤْمِنِينَ',
    transliteration: 'Allâhümme enci’l-müstadafîne mine’l-mü’minîn.',
    translation: 'Allah’ım! Zayıf bırakılmış, zulme uğrayan mazlum müminleri kurtar; onlara yardım, ferahlık ve selamet ihsan eyle.',
    source: 'Buhârî, Deavât, 58, Tefsîr, 4/8; Müslim, Mesâcid, 294',
    sourceKind: 'hadith',
    categories: ['islam-alemi', 'korunma'],
    timeSlots: ['cuma'],
  },
  {
    id: 'rehber-ticaret-1',
    title: 'Çarşı, İş Yeri ve Ticaret Bereketi Zikri',
    arabicText: 'لَا إِلٰهَ إِلَّا اللّٰهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ يُحْيِي وَيُمِيتُ وَهُوَ حَيٌّ لَا يَمُوتُ بِيَدِهِ الْخَيْرُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ',
    transliteration: 'Lâ ilâhe illallâhü vahdehû lâ şerîke leh, lehü’l-mülkü ve lehü’l-hamdü yuhyî ve yümîtü ve hüve hayyün lâ yemûtü bi-yedihi’l-hayru ve hüve alâ külli şey’in kadîr.',
    translation: 'Tek olan ve ortağı bulunmayan Allah’tan başka ilah yoktur. Mülk O’nundur, hamd O’nadır. Dirilten ve öldüren O’dur; O ölümsüz diridir. Bütün hayır O’nun elindedir ve O her şeye gücü yetendir.',
    source: 'Tirmizî, Deavât, 36; İbn Mâce, Ticârât, 40',
    sourceKind: 'hadith',
    categories: ['is-ticaret', 'rizik-zenginlik', 'gunluk-hayat'],
  },
  {
    id: 'rehber-sukur-kıyafet',
    title: 'Yeni Kıyafet Giyerken ve Nimete Şükür Duası',
    arabicText: 'اَلْحَمْدُ لِلّٰهِ الَّذِي كَسَانِي هٰذَا وَرَزَقَنِيهِ مِنْ غَيْرِ حَوْلٍ مِنِّي وَلَا قُوَّةٍ',
    transliteration: 'Elhamdülillâhillezî kesânî hâzâ ve rezakanîhi min ğayri havlin minnî ve lâ kuvveh.',
    translation: 'Kendimden hiçbir güç ve kuvvet olmaksızın bunu bana giydiren ve bunu bana rızık olarak veren Allah’a hamdolsun.',
    source: 'Ebû Dâvûd, Libâs, 1; Tirmizî, Deavât, 56',
    sourceKind: 'hadith',
    categories: ['sukur', 'gunluk-hayat'],
  },

  // ================= ÇOCUKLAR İÇİN DUALAR (PDF BÖLÜM 11) =================
  {
    id: 'cocuk-yemek-sunnet',
    title: 'Çocuklar İçin Yemek Sonrası Şükür Duası',
    arabicText: 'اَلْحَمْدُ لِلّٰهِ الَّذِي أَطْعَمَنَا وَسَقَانَا وَجَعَلَنَا مِنَ الْمُسْلِمِينَ',
    transliteration: 'Elhamdülillâhillezî at‘amenâ ve sekânâ ve cealenâ mine’l-müslimîn.',
    translation: 'Bizi yediren, içiren ve Müslümanlardan kılan Allah’a hamdolsun.',
    source: 'Ebû Dâvûd, Et‘ime, 52; Tirmizî, Deavât, 56; Diyanet Çocuk',
    sourceKind: 'hadith',
    categories: ['gunluk-hayat', 'sukur', 'evlatlar'],
    isKids: true,
    note: 'Yemeğe "Bismillâh" diyerek başlanır, bitince bu kısa ve güzel şükür duası okunur.',
  },
  {
    id: 'cocuk-ders-kolaylik',
    title: 'Çocuklar İçin Ders ve Sınav Kolaylık Duası',
    arabicText: 'رَبِّ يَسِّرْ وَلَا تُعَسِّرْ، رَبِّ تَمِّمْ بِالْخَيْرِ',
    transliteration: 'Rabbi yessir ve lâ tuassir, Rabbi temmim bi’l-hayr.',
    translation: 'Rabbim! İşimi kolaylaştır, zorlaştırma. Rabbim! Bu işimi hayırla tamamla.',
    source: 'Geleneksel İslami İlim Başlangıç Duası (Diyanet Çocuk Yayınları)',
    sourceKind: 'original',
    categories: ['ilim-egitim', 'evlatlar'],
    isKids: true,
    note: 'Derse, ödeve veya yeni bir işe başlarken çocukların kolayca ezberleyebileceği duadır.',
  },
  {
    id: 'cocuk-ilim-anlayis',
    title: 'İlim, Anlayış ve Güzel Ahlak Duası',
    arabicText: 'رَبِّ زِدْنِي عِلْمًا وَفَهْمًا وَأَلْحِقْنِي بِالصَّالِحِينَ',
    transliteration: 'Rabbi zidnî ilmen ve fehmen ve elhıknî bi’s-sâlihîn.',
    translation: 'Rabbim! İlmimi ve anlayışımı artır, beni iyi ve salih kullarının arasına kat.',
    source: 'Tâhâ 114 ve Şuarâ 83 ayetlerinden esinlenen geleneksel çocuk duası',
    sourceKind: 'original',
    categories: ['ilim-egitim', 'evlatlar'],
    isKids: true,
  },
  {
    id: 'cocuk-sofra-manzum',
    title: 'Çocuklar İçin Kolay Türkçe Sofra Duası',
    arabicText: '',
    transliteration: 'Elhamdülillâh, Elhamdülillâh!',
    translation:
      'Elhamdülillah, Elhamdülillah,\nBu nimetleri veren Allah,\nPeygamberimiz Resûlullah,\nHer yemekte deriz Bismillah.\nArtsın eksilmesin, taşsın dökülmesin,\nAllah’ım bütün çocuklara ve ihtiyaç sahiplerine de nasip eylesin. Âmin.',
    source: 'Geleneksel Türkçe Çocuk Sofra Duası (Özgün Türkçe Dua)',
    sourceKind: 'original',
    categories: ['gunluk-hayat', 'evlatlar', 'sukur'],
    isKids: true,
  },
  {
    id: 'cocuk-anne-baba-gece',
    title: 'Çocuklar İçin Gece ve Aile Duası',
    arabicText: '',
    transliteration: 'Allah’ım, Seni çok seviyorum.',
    translation:
      'Güzel Allah’ım! Beni, annemi, babamı, kardeşlerimi ve bütün sevdiklerimi koru. Bize sağlık, huzur, güzel ahlak ve faydalı ilim ver. Gece boyunca beni güvenle uyut, sabah hayırla uyandır. Âmin.',
    source: 'Özgün Türkçe Çocuk Duası (Gece yatarken "Bismike Allâhümme emûtü ve ahyâ" ile birlikte okunabilir)',
    sourceKind: 'original',
    categories: ['evlatlar', 'aile', 'gunluk-hayat'],
    isKids: true,
  },
];

// PDF Bölüm 07: 9 Adımlı Rehberli Dua Sistemi
export interface GuidedDuaStep {
  stepNumber: number;
  title: string;
  subtitle: string;
  sourceKind: SourceKind;
  source: string;
  arabicText?: string;
  transliteration?: string;
  turkishText: string;
  tip: string;
}

export const GUIDED_DUA_STEPS: GuidedDuaStep[] = [
  {
    stepNumber: 1,
    title: 'Besmele ile Başlama',
    subtitle: 'Her hayırlı işe ve duaya Allah’ın adıyla başlanır.',
    sourceKind: 'quran',
    source: 'Fâtiha Suresi, 1. Ayet',
    arabicText: 'بِسْمِ اللّٰهِ الرَّحْمٰنِ الرَّحِيمِ',
    transliteration: 'Bismillâhirrahmânirrahîm.',
    turkishText: 'Rahmân ve Rahîm olan Allah’ın adıyla.',
    tip: 'Derin bir nefes alıp kalbinizi dünyevi telâştan arındırın; Allah’ın sizi işittiğini hissedin.',
  },
  {
    stepNumber: 2,
    title: 'Allah’a Hamd ve Şükür',
    subtitle: 'İstemeden önce O’nu övmek ve nimetlerine şükretmek dua adabındandır.',
    sourceKind: 'quran',
    source: 'Fâtiha Suresi, 2. Ayet; Tirmizî, Deavât, 64',
    arabicText: 'اَلْحَمْدُ لِلّٰهِ رَبِّ الْعَالَمِينَ',
    transliteration: 'Elhamdülillâhi Rabbi’l-âlemîn.',
    turkishText: 'Hamd, âlemlerin Rabbi olan Allah’a mahsustur. Allah’ım, bize verdiğin sağlık, nefes, iman ve sayısız nimetlerin için Sana sonsuz hamd ve şükürler olsun.',
    tip: 'Peygamber Efendimiz (s.a.v.) duaya önce Allah’a hamd ve senâ ile başlanmasını tavsiye etmiştir.',
  },
  {
    stepNumber: 3,
    title: 'Peygamber Efendimize Salavat',
    subtitle: 'Duayı salavatla süslemek kabulüne vesile olan güzel bir sünnettir.',
    sourceKind: 'hadith',
    source: 'Ebû Dâvûd, Vitir, 23; Tirmizî, Deavât, 64',
    arabicText: 'اَللّٰهُمَّ صَلِّ عَلَى سَيِّدِنَا مُحَمَّدٍ وَعَلَى آلِ سَيِّدِنَا مُحَمَّدٍ',
    transliteration: 'Allâhümme salli alâ Seyyidinâ Muhammedin ve alâ âli Seyyidinâ Muhammed.',
    turkishText: 'Allah’ım! Efendimiz Hz. Muhammed’e ve O’nun ehl-i beytine salat ve selam eyle.',
    tip: 'Duanın başında ve sonunda salavat getirmek sahih rivayetlerde teşvik edilmiştir.',
  },
  {
    stepNumber: 4,
    title: 'Tövbe ve İstiğfar',
    subtitle: 'Kusurlarımızı itiraf edip bağışlanma dileyerek kalbimizi arındırırız.',
    sourceKind: 'quran',
    source: 'A‘râf Suresi, 23. Ayet',
    arabicText: 'رَبَّنَا ظَلَمْنَا أَنْفُسَنَا وَإِنْ لَمْ تَغْفِرْ لَنَا وَتَرْحَمْنَا لَنَكُونَنَّ مِنَ الْخَاسِرِينَ',
    transliteration: 'Rabbenâ zalemnâ enfüsenâ ve in lem tağfir lenâ ve terhamnâ le-nekûnenne mine’l-hâsirîn.',
    turkishText: 'Rabbimiz! Biz kendimize zulmettik. Eğer bizi bağışlamaz ve bize acımazsan mutlaka ziyan edenlerden oluruz. Bilerek veya bilmeyerek işlediğimiz bütün günahlarımızı bağışla Allah’ım.',
    tip: 'İçtenlikle "Estağfirullâh" diyerek geçmiş hatalar için pişmanlık duymak gönlü ferahlatır.',
  },
  {
    stepNumber: 5,
    title: 'Kendi İhtiyaçlarımız İçin Dua',
    subtitle: 'Kalbinizdeki derdi, niyeti ve ihtiyacı kendi samimi cümlelerinizle Rabbinize açın.',
    sourceKind: 'original',
    source: 'Özgün Türkçe Yakarış',
    turkishText:
      'Allah’ım! Kalbimi, zihnimi ve hayatımı en iyi bilen Sensin. Bana beden ve gönül sağlığı, helal ve bereketli rızık, işlerimde kolaylık, kalbime sekinet ve ferahlık nasip eyle. Hakkımda hayırlı olanı bana yaklaştır, hayırsız olandan beni koru.',
    tip: 'Bu adımda içinizden geçen özel dilekleri Türkçe olarak kendi kelimelerinizle rahatça söyleyebilirsiniz.',
  },
  {
    stepNumber: 6,
    title: 'Ailemiz ve Sevdiklerimiz İçin Dua',
    subtitle: 'Anne-baba, eş, evlatlar ve yakınlarımızı duamıza ortak ederiz.',
    sourceKind: 'quran',
    source: 'İbrâhîm Suresi, 41. Ayet',
    arabicText: 'رَبَّنَا اغْفِرْ لِي وَلِوَالِدَيَّ وَلِلْمُؤْمِنِينَ يَوْمَ يَقُومُ الْحِسَابُ',
    transliteration: 'Rabbenağfir lî ve li-vâlideyye ve li’l-mü’minîne yevme yekûmü’l-hisâb.',
    turkishText:
      'Rabbimiz! Hesabın görüleceği gün beni, anne-babamı ve bütün müminleri bağışla. Allah’ım! Aileme huzur, evlatlarımıza güzel ahlak ve hayırlı gelecek, hastalarımıza şifa, vefat etmiş yakınlarımıza rahmet eyle.',
    tip: 'Başkalarının gıyabında edilen dualara meleklerin de "Âmin, bir misli de sana olsun" dediği bildirilmiştir (Müslim, Zikir, 87).',
  },
  {
    stepNumber: 7,
    title: 'Mazlumlar ve Bütün Müslümanlar İçin Dua',
    subtitle: 'Duamızı sadece kendimizle sınırlamayıp ümmeti ve insanlığı kucaklarız.',
    sourceKind: 'hadith',
    source: 'Buhârî, Deavât, 58; Özgün Türkçe Tamamlama',
    arabicText: 'اَللّٰهُمَّ أَنْجِ الْمُسْتَضْعَفِينَ مِنَ الْمُؤْمِنِينَ',
    transliteration: 'Allâhümme enci’l-müstadafîne mine’l-mü’minîn.',
    turkishText:
      'Allah’ım! Dünyanın dört bir yanında zulme uğrayan mazlumlara, darda kalanlara, ihtiyaç sahiplerine yardım eyle. Yeryüzüne adalet, merhamet, barış ve esenlik ihsan eyle.',
    tip: 'Ümmet ve insanlık için dua etmek kalpteki merhameti büyütür.',
  },
  {
    stepNumber: 8,
    title: 'Dünya ve Ahiret Saadeti İçin Dua',
    subtitle: 'Peygamber Efendimizin en çok okuduğu cami (kapsamlı) Kur’an duasıdır.',
    sourceKind: 'quran',
    source: 'Bakara Suresi, 201. Ayet',
    arabicText: 'رَبَّنَا آتِنَا فِي الدُّنْيَا حَسَنَةً وَفِي الْآخِرَةِ حَسَنَةً وَقِنَا عَذَابَ النَّارِ',
    transliteration: 'Rabbenâ âtinâ fi’d-dünyâ haseneten ve fi’l-âhireti haseneten ve kınâ azâbe’n-nâr.',
    turkishText: 'Rabbimiz! Bize dünyada da iyilik ver, ahirette de iyilik ver ve bizi ateş azabından koru.',
    tip: 'Dünyanın ve ahiretin bütün güzelliklerini tek cümlede toplayan en faziletli dualardandır.',
  },
  {
    stepNumber: 9,
    title: 'Salavat ve Âmin ile Tamamlama',
    subtitle: 'Başladığımız gibi hamd, salavat ve "Âmin" diyerek duamızı bitiririz.',
    sourceKind: 'quran',
    source: 'Sâffât Suresi, 180-182. Ayetler',
    arabicText: 'سُبْحَانَ رَبِّكَ رَبِّ الْعِزَّةِ عَمَّا يَصِفُونَ ۝ وَسَلَامٌ عَلَى الْمُرْسَلِينَ ۝ وَالْحَمْدُ لِلّٰهِ رَبِّ الْعَالَمِينَ',
    transliteration: 'Sübhâne Rabbike Rabbi’l-izzeti ammâ yesıfûn. Ve selâmün ale’l-mürselîn. Ve’l-hamdü lillâhi Rabbi’l-âlemîn. Âmin.',
    turkishText: 'Senin kudret ve şeref sahibi Rabbin, onların yakıştırdıkları niteliklerden uzaktır. Bütün peygamberlere selam olsun. Hamd, âlemlerin Rabbi olan Allah’a mahsustur. Âmin.',
    tip: 'Duamızın kabulü için Allah’a hüsnüzan besleyerek, acele etmeden gönül huzuruyla "Âmin" diyelim.',
  },
];

// PDF Bölüm 08: Vakit Duaları Sekmeleri
export const DAILY_TIME_SLOTS: {
  id: TimeSlot;
  timeLabel: string;
  title: string;
  description: string;
  fixedSunnahIds: string[];
}[] = [
  {
    id: 'sabah',
    timeLabel: '06:00',
    title: 'Sabah Duaları',
    description: 'Sünnette sabit sabah zikirleri ve güne bereketle başlama duaları',
    fixedSunnahIds: ['rehber-sabah-1', 'hd-12', 'ks-5', 'rehber-sabah-2', 'rehber-sabah-3', 'rehber-sabah-4', 'rehber-sabah-5', 'ks-11'],
  },
  {
    id: 'ogle',
    timeLabel: 'Öğle',
    title: 'Öğle – Kısa Dua ve Şükür',
    description: 'Gün ortasında kısa nefes, şükür ve bereket yenileme',
    fixedSunnahIds: ['rehber-ogle-1', 'rehber-nevevi-1', 'qd-7', 'rehber-kolaylik-1'],
  },
  {
    id: 'aksam',
    timeLabel: 'Akşam',
    title: 'Akşam Duaları',
    description: 'Sünnette sabit akşam zikirleri, şükür ve korunma duaları',
    fixedSunnahIds: ['rehber-aksam-1', 'ks-8', 'hd-12', 'ks-5', 'rehber-aksam-2', 'rehber-sabah-2', 'rehber-sabah-3'],
  },
  {
    id: 'gece',
    timeLabel: 'Yatmadan Önce',
    title: 'Gece Duaları',
    description: 'Uykuya huzur ve teslimiyetle dalmak için okunan sünnet dualar',
    fixedSunnahIds: ['ks-10', 'ks-9', 'ks-12', 'qd-56', 'qd-57', 'hisn-4'],
  },
  {
    id: 'cuma',
    timeLabel: 'Cuma',
    title: 'Cuma Duası',
    description: 'Mübarek Cuma günü ve icabet saati için bereket, salavat ve hacet duaları',
    fixedSunnahIds: ['rehber-cuma-1', 'hanefi-salli', 'hanefi-barik', 'rehber-mazlum-1', 'qd-7'],
  },
  {
    id: 'ramazan',
    timeLabel: 'Ramazan',
    title: 'Ramazan’a Özel Dualar',
    description: 'İftar, sahur, Kadir Gecesi ve Ramazan ayı yakarışları',
    fixedSunnahIds: ['rehber-ramazan-1', 'rehber-ramazan-2', 'hd-13', 'rehber-seher-1'],
  },
  {
    id: 'seher',
    timeLabel: 'Seher Vakti',
    title: 'Tövbe ve İstiğfar',
    description: 'Gecenin son üçte birinde teheccüd ve kalpten bağışlanma duaları',
    fixedSunnahIds: ['rehber-seher-1', 'ks-15', 'rehber-sahabe-ebubekir', 'qd-23', 'hd-7'],
  },
  {
    id: 'mubarek',
    timeLabel: 'Mübarek Geceler',
    title: 'Kandiller & Mübarek Geceler',
    description: 'Kadir, Berat, Miraç, Regaip, Mevlid ve Arefe gününe uygun dualar',
    fixedSunnahIds: ['hd-13', 'ks-13', 'qd-53', 'qd-10', 'hanefi-salli'],
  },
];

// PDF Bölüm 10: Hanefi Mezhebine Uygun İbadet Rehberi Açıklama Kartları
export interface HanefiGuideSection {
  id: string;
  title: string;
  summary: string;
  details: string[];
  linkedDuaIds: string[];
}

export const HANEFI_GUIDE_SECTIONS: HanefiGuideSection[] = [
  {
    id: 'kunut',
    title: 'Kunut Duaları (Vitir ve Sabah Namazı)',
    summary: 'İslam dünyasında yaygın olarak okunan bütün sahih Kunut duaları bir arada.',
    details: [
      'Vitir namazında ve sabah namazında okunan bütün meşhur sahih Kunut duaları aşağıda eksiksiz yer alır.',
      'Kunut dualarını henüz ezberlememiş olan kişi, öğreninceye kadar "Rabbenâ âtinâ..." ayetini veya 3 defa "Allâhümmağfir lî" duasını okuyabilir.',
      'Kendi fıkhî uygulamanıza göre dilediğiniz sahih Kunut duasını okuyup ezberleyebilirsiniz.',
    ],
    linkedDuaIds: ['hanefi-kunut-1', 'hanefi-kunut-2', 'ibadet-kunut-hidayet', 'qd-7'],
  },
  {
    id: 'namaz-ici',
    title: 'Namaz İçinde Okunan Dualar',
    summary: 'İftitah tekbirinden selam verinceye kadar okunan bütün temel sünnet namaz duaları.',
    details: [
      'İlk rekâtta tekbir sonrası açılış duası olarak Sübhâneke veya Veccehtü duası okunur.',
      'Oturuşlarda (ka‘de) Ettehiyyâtü okunur.',
      'Son oturuşta Salli-Bârik ve ardından Kur’an veya hadisten dualar (Rabbenâ âtinâ, Rabbenâğfir lî) okunur.',
    ],
    linkedDuaIds: ['hanefi-subhaneke', 'ibadet-veccehtu', 'hanefi-ettehiyyatu', 'hanefi-salli', 'hanefi-barik', 'qd-7', 'qd-31'],
  },
  {
    id: 'namaz-sonrasi',
    title: 'Namaz Sonrası Tesbihat ve Dualar',
    summary: 'Farz namazın selamından sonra yapılan sünnet tesbihat sırası.',
    details: [
      '1) Selam sonrası: "Allâhümme ente’s-selâmü ve minke’s-selâm, tebârekte yâ ze’l-celâli ve’l-ikrâm" okunur.',
      '2) Son sünnet varsa kılınır; ardından Âyetel Kürsî okunur.',
      '3) 33 defa "Sübhânallâh", 33 defa "Elhamdülillâh", 33 defa "Allâhu Ekber" çekilir.',
      '4) "Lâ ilâhe illallâhü vahdehû lâ şerîke leh..." tehlili ile 100’e tamamlanır ve eller açılarak dua edilir.',
    ],
    linkedDuaIds: ['hanefi-namaz-selam', 'ks-13', 'rehber-seher-1'],
  },
  {
    id: 'abdest',
    title: 'Abdest Duaları',
    summary: 'Abdeste besmele ile başlamak ve abdest sonrası şehadet ve tövbe duasını okumak sünnettir.',
    details: [
      'Abdeste niyet edilir ve "Eûzü billâhi mine’ş-şeytânirracîm, Bismillâhirrahmânirrahîm" denir.',
      'Abdest bitince kıbleye dönülerek Kelime-i Şehadet ve "Allâhümmec‘alnî mine’t-tevvâbîne..." duası okunur.',
      'Her uzuv yıkanırken bilinen kısa dualar okunabilir; ancak bunları okumamak abdestin sıhhatine engel değildir.',
    ],
    linkedDuaIds: ['hanefi-abdest-sonra'],
  },
  {
    id: 'istihare',
    title: 'İstihare Namazı ve Duası',
    summary: 'Mubah ve hayırlı bir kararda Allah’tan hayır dilemek için yapılan sünnet ibadet.',
    details: [
      'İki rekât nafile namaz kılınır (ilk rekâtta Kâfirûn, ikinci rekâtta İhlâs okunması güzel görülmüştür).',
      'Namazdan sonra sahih İstihare duası okunur ve işin hayırlı ise kolaylaştırılması, değilse uzaklaştırılması istenir.',
      'İstiharede mutlaka rüya görmek şart değildir; asıl olan kalpte oluşan meyil, huzur ve istişare ile hayra yönelmektir.',
    ],
    linkedDuaIds: ['ks-20'],
  },
  {
    id: 'cenaze',
    title: 'Cenaze Namazı ve Duaları',
    summary: 'Cenaze namazı 4 tekbir ile ayakta kılınır; rükû ve secde yoktur.',
    details: [
      '1. Tekbir sonrası: Sübhâneke ("ve celle senâük" ilavesiyle) veya Fâtiha Suresi okunur.',
      '2. Tekbir sonrası: Allahümme Salli ve Allahümme Bârik okunur.',
      '3. Tekbir sonrası: Cenaze duası (Allâhümmağfir li-hayyinâ...) okunur; bilmeyenler Kunut veya Rabbenâ âtinâ okuyabilir.',
      '4. Tekbir sonrası: Sağ ve sol tarafa selam verilerek namaz tamamlanır.',
    ],
    linkedDuaIds: ['hanefi-subhaneke', 'hanefi-salli', 'hanefi-barik', 'hanefi-cenaze', 'rehber-vefat-taziye'],
  },
  {
    id: 'hac-umre',
    title: 'Hac ve Umre Duaları',
    summary: 'İhramda telbiye, tavafta dua ve Arafat vakfesinde tevhit zikri.',
    details: [
      'İhrama girerken niyetle birlikte telbiye getirmek sünnet/şarttır.',
      'Tavaf esnasında Rükn-i Yemânî ile Hacerü’l-Esved arasında "Rabbenâ âtinâ..." okumak sünnettir.',
      'Arefe gününde ve Arafat vakfesinde tehlil, istiğfar ve ümmet için bolca dua edilir.',
    ],
    linkedDuaIds: ['hanefi-telbiye', 'ks-13', 'qd-7'],
  },
  {
    id: 'ramazan-oruc',
    title: 'Ramazan ve Oruç Duaları',
    summary: 'Sahur bereketi, oruç niyeti, iftar anı ve Kadir Gecesi duaları.',
    details: [
      'Oruç için kalben niyet etmek yeterlidir; dil ile "Niyet ettim Allah rızası için yarınki Ramazan orucunu tutmaya" demek güzeldir.',
      'İftar vakti, oruçlunun duasının geri çevrilmediği mübarek anlardandır.',
      'Ramazan’ın son on gecesinde özellikle Hz. Âişe’ye öğretilen af duası ("Allâhümme inneke afüvvün...") çokça okunur.',
    ],
    linkedDuaIds: ['rehber-ramazan-1', 'rehber-ramazan-2', 'hd-13'],
  },
  {
    id: 'dua-adabi',
    title: 'Dua Adabı (Ehl-i Sünnet Esasları)',
    summary: 'İçtenlik, helal lokma, hamd ve salavat ile Rabbe yönelme.',
    details: [
      'Duaya besmele, hamd ve Peygamber Efendimize salavat ile başlayıp yine salavat ve "Âmin" ile bitirmek müstehaptır.',
      'Kıbleye yönelmek, abdestli olmak ve elleri göğüs hizasında semaya açmak sünnettir; ancak her hâl ve durumda kalpten dua edilebilir.',
      'Kabulünde acele etmemek, Allah’ın rahmetine güvenmek ve helal kazanca özen göstermek duanın ruhudur.',
      'Kur’an duaları, sahih hadis duaları, sahabe duaları ve özgün Türkçe yakarışlar birbirinden ayrı bilinmelidir.',
    ],
    linkedDuaIds: ['qd-7', 'rehber-nevevi-1', 'rehber-sahabe-ebubekir'],
  },
];

// PDF Bölüm 06: Kişiye Özel Dua Programı Niyet Seçenekleri
export type PersonalTopicGroup = 'maddi' | 'aile' | 'saglik' | 'manevi';

export interface PersonalTopicOption {
  id: string;
  group: PersonalTopicGroup;
  icon: string;
  label: string;
  subtitle: string;
  categorySlugs: CategorySlug[];
  esmaSuggestions: Array<{ arabic: string; name: string; meaning: string; count: number }>;
  originalPrayerSelf: string;
  originalPrayerAll: string;
}

export interface PersonalProgramPreset {
  id: string;
  emoji: string;
  title: string;
  description: string;
  topicIds: string[];
  duration: 3 | 7 | 15 | 30;
  tone: 'huzur' | 'icten' | 'umut' | 'sukur';
  occasion: 'hervakit' | 'sabah' | 'namaz' | 'seher' | 'cuma';
}

export const PERSONAL_PROGRAM_PRESETS: PersonalProgramPreset[] = [
  {
    id: 'preset-evlilik',
    emoji: '💍',
    title: 'Hayırlı Eş & Huzurlu Yuva',
    description: 'Evlilik niyeti, gönül uyumu, istihâre bilinci ve bereketli yuva',
    topicIds: ['evlilik', 'karar', 'huzur', 'aile'],
    duration: 7,
    tone: 'icten',
    occasion: 'seher',
  },
  {
    id: 'preset-rizik-borc',
    emoji: '💼',
    title: 'Helal Rızık, İş & Borçtan Kurtuluş',
    description: 'Geçim genişliği, borç ödeme kolaylığı ve iş bereketi',
    topicIds: ['zenginlik', 'borc', 'basari', 'is-kapisi'],
    duration: 15,
    tone: 'umut',
    occasion: 'sabah',
  },
  {
    id: 'preset-sifa-nazar',
    emoji: '🩺',
    title: 'Şifa, Afiyet & Nazar Kalkanı',
    description: 'Beden-ruh sağlığı, nazar ve hasetten muhafaza',
    topicIds: ['saglik', 'nazar', 'sabir', 'huzur'],
    duration: 7,
    tone: 'huzur',
    occasion: 'namaz',
  },
  {
    id: 'preset-sinav',
    emoji: '🎓',
    title: 'Sınav, Hafıza & Başarı',
    description: 'Zihin açıklığı, heyecanın yatışması ve hayırlı başarı',
    topicIds: ['sinav', 'basari', 'huzur', 'karar'],
    duration: 7,
    tone: 'umut',
    occasion: 'sabah',
  },
  {
    id: 'preset-aile-evlat',
    emoji: '🏡',
    title: 'Anne-Baba, Evlat & Aile Saadeti',
    description: 'Salih nesil, anne-baba duası ve hane bereketi',
    topicIds: ['aile', 'evlat', 'anne-baba', 'ev-bereket'],
    duration: 15,
    tone: 'icten',
    occasion: 'cuma',
  },
  {
    id: 'preset-insirah',
    emoji: '🌿',
    title: 'Sıkıntıdan Çıkış & Kalp Ferahlığı',
    description: 'Darlık, stres ve hüzünden inşiraha geçiş paketi',
    topicIds: ['sikinti', 'huzur', 'sabir', 'af'],
    duration: 7,
    tone: 'icten',
    occasion: 'seher',
  },
  {
    id: 'preset-gece-tovbe',
    emoji: '🌙',
    title: 'Gece Tevbe, İstiğfar & Arınma',
    description: 'Nasuh tövbesi, iman sebatı, huşû ve hüsn-i hâtime',
    topicIds: ['af', 'iman', 'aliskanlik', 'guzel-ahlak'],
    duration: 15,
    tone: 'icten',
    occasion: 'seher',
  },
  {
    id: 'preset-kapsamli',
    emoji: '🕌',
    title: '30 Dakikalık Büyük Cuma & Hacet Programı',
    description: 'Dünya ve ahiret için tüm ana niyetleri kuşatan tam dua rehberi',
    topicIds: ['saglik', 'zenginlik', 'aile', 'anne-baba', 'af', 'iman', 'vefat', 'mazlumlar'],
    duration: 30,
    tone: 'sukur',
    occasion: 'cuma',
  },
];

export const PERSONAL_DUA_TOPICS: PersonalTopicOption[] = [
  // --- 1. SAĞLIK, KORUNMA & GÖNÜL FERAHLIĞI ---
  {
    id: 'saglik',
    group: 'saglik',
    icon: '🩺',
    label: 'Sağlık, şifa ve beden afiyeti',
    subtitle: 'Maddi-manevi rahatsızlıklardan kurtuluş ve dinç ömür',
    categorySlugs: ['saglik-sifa'],
    esmaSuggestions: [
      { arabic: 'يَا شَافِي', name: 'Yâ Şâfî', meaning: 'Gerçek şifayı veren', count: 33 },
      { arabic: 'يَا سَلَامُ', name: 'Yâ Selâm', meaning: 'Esenlik ve afiyet kaynağı', count: 33 },
    ],
    originalPrayerSelf:
      'Ey gerçek şifanın tek sahibi eş-Şâfî olan Allah’ım! Bedenime, gözüme, kulağıma ve ruhuma tam bir sağlık, güç ve afiyet ihsan eyle; görünür görünmez her türlü dert ve hastalıktan beni muhafaza buyur.',
    originalPrayerAll:
      'Ey dertlere derman yaratan Allah’ım! Bana, aileme, sevdiklerime ve şifa bekleyen bütün hastalara geride hiçbir iz bırakmayacak acil şifalar, beden ve gönül afiyeti nasip eyle.',
  },
  {
    id: 'sikinti',
    group: 'saglik',
    icon: '🌿',
    label: 'Sıkıntı, stres ve darlıktan çıkış',
    subtitle: 'Bunalım, üzüntü ve kaygıların dağılması',
    categorySlugs: ['korku-endise', 'huzur-mutluluk'],
    esmaSuggestions: [
      { arabic: 'يَا لَطِيفُ', name: 'Yâ Latîf', meaning: 'En ince lütuflarla ferahlatan', count: 129 },
      { arabic: 'يَا بَاسِطُ', name: 'Yâ Bâsıt', meaning: 'Daralan kalpleri genişleten', count: 72 },
    ],
    originalPrayerSelf:
      'Ey kederleri dağıtan ve zorlukların ardından kolaylık yaratan Rabbim! Göğsümdeki darlığı genişlet, içimdeki kaygı ve hüznü rahmetinle sil; bana hiç ummadığım kapılardan ferahlık ve çıkış yolu aç.',
    originalPrayerAll:
      'Allah’ım, bizim ve darda kalan bütün kardeşlerimizin sıkıntılarını gider; hüzünlü gönüllere inşirah, çaresiz hisseden kalplere umut ve selamet indir.',
  },
  {
    id: 'huzur',
    group: 'saglik',
    icon: '🕊️',
    label: 'Kalp huzuru, sekinet ve mutluluk',
    subtitle: 'İç dinginliği, tevekkül ve huzurlu uyku',
    categorySlugs: ['huzur-mutluluk', 'korku-endise'],
    esmaSuggestions: [
      { arabic: 'يَا مُؤْمِنُ', name: 'Yâ Mü’min', meaning: 'Kalplere güven ve emniyet veren', count: 33 },
      { arabic: 'يَا نُورُ', name: 'Yâ Nûr', meaning: 'Gönülleri aydınlatan', count: 33 },
    ],
    originalPrayerSelf:
      'Allah’ım, göğsüme genişlik, kalbime derin bir sekinet ve huzur indir; günümü dingin, gecemi korkusuz ve bereketli kıl.',
    originalPrayerAll:
      'Allah’ım, kalplerimize sarsılmaz bir huzur, yuvalarımıza sükûnet ve muhabbet, bütün mümin gönüllere ferahlık ihsan eyle.',
  },
  {
    id: 'nazar',
    group: 'saglik',
    icon: '🛡️',
    label: 'Nazar, haset ve şerlerden korunma',
    subtitle: 'Kem göz, vesvese, kaza ve belalara karşı muhafaza',
    categorySlugs: ['korunma'],
    esmaSuggestions: [
      { arabic: 'يَا حَفِيظُ', name: 'Yâ Hafîz', meaning: 'Her türlü zarardan koruyan', count: 99 },
      { arabic: 'يَا وَكِيلُ', name: 'Yâ Vekîl', meaning: 'Kendisine güvenilen en güçlü sığınak', count: 66 },
    ],
    originalPrayerSelf:
      'Allah’ım, eksiksiz kelimelerinle beni her türlü kem gözden, hasetçinin hasedinden, şeytanın vesvesesinden, ani kaza ve belalardan hıfz u emânında muhafaza eyle.',
    originalPrayerAll:
      'Allah’ım, beni, evlatlarımı, ailemi ve sevdiklerimi nazarın, hasedin, iftiranın ve her türlü görünür-görünmez şerrin zararına karşı koruma kalkanına al.',
  },
  {
    id: 'sabir',
    group: 'saglik',
    icon: '⛰️',
    label: 'Sabır, metanet ve imtihanlarda direnç',
    subtitle: 'Zorluklarda sarsılmamak ve hayırla aşmak',
    categorySlugs: ['iman', 'korku-endise'],
    esmaSuggestions: [
      { arabic: 'يَا صَبُورُ', name: 'Yâ Sabûr', meaning: 'Sabır ve metanet bahşeden', count: 99 },
      { arabic: 'يَا مَتِينُ', name: 'Yâ Metîn', meaning: 'Sarsılmaz güç ve dayanıklılık veren', count: 33 },
    ],
    originalPrayerSelf:
      'Rabbim, üzerime güzel bir sabır ve sarsılmaz bir metanet yağdır; karşılaştığım imtihanları isyana düşmeden, rızanı kazanarak aşmayı nasip eyle.',
    originalPrayerAll:
      'Rabbim, zorlu imtihanlardan geçen bize ve bütün kullarına dayanma gücü, sabr-ı cemîl ve tez zamanda hayırlı kurtuluşlar ihsan eyle.',
  },
  {
    id: 'yolculuk',
    group: 'saglik',
    icon: '✈️',
    label: 'Yolculuk selameti ve gurbet emniyeti',
    subtitle: 'Kazasız belasız sefer ve gurbetteki yakınlarımız',
    categorySlugs: ['yolculuk', 'korunma'],
    esmaSuggestions: [
      { arabic: 'يَا حَافِظُ', name: 'Yâ Hâfız', meaning: 'Yolda ve gurbette koruyan', count: 33 },
      { arabic: 'يَا مُعِيدُ', name: 'Yâ Muîd', meaning: 'Sevdiklerine sağ salim kavuşturan', count: 33 },
    ],
    originalPrayerSelf:
      'Allah’ım, çıktığım ve çıkacağım her yolculuğu bana kolay, güvenli ve bereketli kıl; kazadan beladan koru ve sevdiklerime sağ salim kavuştur.',
    originalPrayerAll:
      'Allah’ım, yolda, seferde ve gurbette olan bütün yakınlarımızı ve yolcuları muhafaza eyle; geride kalan ailelerini de en güzel şekilde koru.',
  },

  // --- 2. MADDİ BEREKET, İŞ & EĞİTİM HAYATI ---
  {
    id: 'zenginlik',
    group: 'maddi',
    icon: '🌾',
    label: 'Helal rızık, bolluk ve bereket',
    subtitle: 'Kimseye muhtaç etmeyen temiz kazanç ve cömertlik',
    categorySlugs: ['rizik-zenginlik'],
    esmaSuggestions: [
      { arabic: 'يَا رَزَّاقُ', name: 'Yâ Rezzâk', meaning: 'Bütün mahlukatı rızıklandıran', count: 100 },
      { arabic: 'يَا غَنِيُّ', name: 'Yâ Ğaniyy', meaning: 'Sınırsız zenginlik sahibi', count: 66 },
    ],
    originalPrayerSelf:
      'Ey hazineleri hiç eksilmeyen Rezzâk Rabbim! Bana helalinden, temizinden bol ve bereketli rızık ihsan eyle; kazancımı bereketli, gönlümü kanaatkâr ve cömert kıl.',
    originalPrayerAll:
      'Rabbim, bizlere, ailemize ve alın teriyle rızık arayan bütün kullarına helalinden bolluk, bereket ve kimseye muhtaç etmeyecek geniş geçim kapıları aç.',
  },
  {
    id: 'borc',
    group: 'maddi',
    icon: '🪙',
    label: 'Borçlardan kolaylıkla kurtulmak',
    subtitle: 'Ödeme kolaylığı ve maddi yüklerin hafiflemesi',
    categorySlugs: ['borc-maddi', 'rizik-zenginlik'],
    esmaSuggestions: [
      { arabic: 'يَا فَتَّاحُ', name: 'Yâ Fettâh', meaning: 'Kapalı kapıları hayırla açan', count: 99 },
      { arabic: 'يَا مُغْنِي', name: 'Yâ Muğnî', meaning: 'Dilediğini muhtaçlıktan kurtaran', count: 66 },
    ],
    originalPrayerSelf:
      'Allah’ım, üzerimdeki borç yükünü lütfunla hafiflet; borçlarımı vaktinde, alnımın akıyla ve helal yollarla ödemeyi nasip eyle, beni senden başkasına el açtırma.',
    originalPrayerAll:
      'Allah’ım, benim ve borç sıkıntısı altında bunalan bütün kardeşlerimizin borçlarını ödeme kolaylığı ver; geçim darlığını genişliğe ve ferahlığa çevir.',
  },
  {
    id: 'basari',
    group: 'maddi',
    icon: '🚀',
    label: 'İş hayatında ve ticarette başarı',
    subtitle: 'Emeklerin bereketi, dürüst kazanç ve doğru adımlar',
    categorySlugs: ['is-ticaret', 'rizik-zenginlik'],
    esmaSuggestions: [
      { arabic: 'يَا حَكِيمُ', name: 'Yâ Hakîm', meaning: 'Her işi hikmetle tamamlayan', count: 33 },
      { arabic: 'يَا نَاصِرُ', name: 'Yâ Nâsır', meaning: 'Yardımıyla başarıya ulaştıran', count: 33 },
    ],
    originalPrayerSelf:
      'Allah’ım, giriştiğim hayırlı işlerimi kolaylaştır, alnımın terini ve emeğimi bereketlendir; beni doğruluktan ayırmadan hayırlı başarılara ulaştır.',
    originalPrayerAll:
      'Allah’ım, benim, ailemin ve helal yolda çalışan herkesin işlerini rast getir; iş yerlerimize doğruluk, güven ve bereket nasip eyle.',
  },
  {
    id: 'is-kapisi',
    group: 'maddi',
    icon: '🔑',
    label: 'Hayırlı iş ve yeni başlangıç kapısı',
    subtitle: 'İş arayanlar, mülakatlar ve yeni projeler için',
    categorySlugs: ['is-ticaret', 'rizik-zenginlik'],
    esmaSuggestions: [
      { arabic: 'يَا فَتَّاحُ', name: 'Yâ Fettâh', meaning: 'Hayırlı kapıları açan', count: 99 },
      { arabic: 'يَا وَهَّابُ', name: 'Yâ Vehhâb', meaning: 'Karşılıksız bolca ihsan eden', count: 33 },
    ],
    originalPrayerSelf:
      'Ey hayır kapılarını açan Fettâh Rabbim! Bana dinime, ahlakıma ve huzuruma uygun, emeğimin karşılığını alacağım hayırlı ve bereketli bir iş kapısı aç.',
    originalPrayerAll:
      'Allah’ım, bana ve iş arayan bütün gençlerimize ve kardeşlerimize helal, huzurlu ve bereketli istihdam kapıları nasip eyle.',
  },
  {
    id: 'sinav',
    group: 'maddi',
    icon: '🎓',
    label: 'Sınav, ilim, hafıza ve zihin açıklığı',
    subtitle: 'Faydalı ilim, güçlü ezber ve sınav kolaylığı',
    categorySlugs: ['ilim-egitim'],
    esmaSuggestions: [
      { arabic: 'يَا عَلِيمُ', name: 'Yâ Alîm', meaning: 'Her şeyi hakkıyla bilen ve öğreten', count: 100 },
      { arabic: 'يَا فَتَّاحُ', name: 'Yâ Fettâh', meaning: 'Zihinleri ve anlayışı açan', count: 33 },
    ],
    originalPrayerSelf:
      'Rabbim! İlmimi, anlayışımı ve hafızamı artır; çalıştıklarımı zihnimde berrak tut, sınav ve mülakat anında heyecanımı yatıştırıp zoru bana kolay eyle.',
    originalPrayerAll:
      'Rabbim! Bana, evlatlarımıza ve ilim yolundaki bütün öğrencilere zihin açıklığı, faydalı ilim ve emeklerinin karşılığı olan hayırlı başarılar ihsan eyle.',
  },
  {
    id: 'ev-bereket',
    group: 'maddi',
    icon: '🏠',
    label: 'Hayırlı ev, mülk ve hane bereketi',
    subtitle: 'Huzurlu bir mesken ve hane içi bolluk',
    categorySlugs: ['rizik-zenginlik', 'aile', 'gunluk-hayat'],
    esmaSuggestions: [
      { arabic: 'يَا مَالِكَ الْمُلْكِ', name: 'Yâ Mâlike’l-Mülk', meaning: 'Mülkün gerçek sahibi', count: 33 },
      { arabic: 'يَا كَرِيمُ', name: 'Yâ Kerîm', meaning: 'İkramı bol ve cömert olan', count: 33 },
    ],
    originalPrayerSelf:
      'Allah’ım, bana içinde huzurla ibadet edeceğim, misafir ağırlayacağım geniş, güvenli ve hayırlı bir yuva ile bereketli helal mülk nasip eyle.',
    originalPrayerAll:
      'Allah’ım, evlerimizi Kur’an nuruyla, bereketle ve huzurla doldur; yuva arayan her kuluna da hayırlı ve güvenli meskenler ihsan eyle.',
  },

  // --- 3. AİLE, EVLİLİK & SEVDİKLERİMİZ ---
  {
    id: 'evlilik',
    group: 'aile',
    icon: '💍',
    label: 'Evlilik, hayırlı eş ve gönül uyumu',
    subtitle: 'Salih/saliha kısmet ve huzurlu evlilik yuvası',
    categorySlugs: ['evlilik', 'aile'],
    esmaSuggestions: [
      { arabic: 'يَا وَدُودُ', name: 'Yâ Vedûd', meaning: 'Gönüllere sevgi ve muhabbet koyan', count: 100 },
      { arabic: 'يَا جَامِعُ', name: 'Yâ Câmi‘', meaning: 'Hayırlı gönülleri bir araya getiren', count: 33 },
    ],
    originalPrayerSelf:
      'Ey kalpleri birbirine ısındıran Vedûd Rabbim! Bana dinimde, dünyamda ve ahiretimde göz aydınlığı olacak, merhametli, vefalı ve güzel ahlaklı hayırlı bir eş nasip eyle; beni de ona huzur veren salih bir eş kıl.',
    originalPrayerAll:
      'Allah’ım, evlilik niyetinde olan bana ve bütün bekar kardeşlerimize gönüllerine ve dinlerine uygun hayırlı eşler, sevgi ve rahmet dolu mübarek yuvalar nasip eyle.',
  },
  {
    id: 'aile',
    group: 'aile',
    icon: '🤍',
    label: 'Aile huzuru ve eşler arası muhabbet',
    subtitle: 'Yuvada sevgi, saygı, anlayış ve dirlik',
    categorySlugs: ['aile', 'evlilik'],
    esmaSuggestions: [
      { arabic: 'يَا وَدُودُ', name: 'Yâ Vedûd', meaning: 'Sevgi ve şefkat kaynağı', count: 66 },
      { arabic: 'يَا حَلِيمُ', name: 'Yâ Halîm', meaning: 'Yumuşaklık ve anlayış veren', count: 33 },
    ],
    originalPrayerSelf:
      'Allah’ım, ailemizin arasına kırgınlık ve soğukluk girmesinden sana sığınırım; yuvamıza karşılıklı anlayış, şefkat, vefa ve sarsılmaz bir huzur ihsan eyle.',
    originalPrayerAll:
      'Allah’ım, ailemizi ve bütün mümin yuvaları sevgi, merhamet ve saygı üzere bir arada tut; evlerimizi cennet bahçelerinden bir bahçe kıl.',
  },
  {
    id: 'evlat',
    group: 'aile',
    icon: '🌱',
    label: 'Çocuklarım ve salih nesil duası',
    subtitle: 'Evlatların sağlığı, ahlakı, başarısı ve korunması',
    categorySlugs: ['evlatlar', 'aile'],
    esmaSuggestions: [
      { arabic: 'يَا هَادِي', name: 'Yâ Hâdî', meaning: 'Doğru yola ve güzel ahlaka ileten', count: 33 },
      { arabic: 'يَا حَفِيظُ', name: 'Yâ Hafîz', meaning: 'Evlatlarımızı kötülüklerden koruyan', count: 33 },
    ],
    originalPrayerSelf:
      'Rabbim! Evlatlarımı sağlık, iman, edep ve güzel ahlak üzere yetiştirmeyi nasip eyle; onları kötü arkadaşlardan ve çağın fitnelerinden koru, gözümüzün nuru kıl.',
    originalPrayerAll:
      'Rabbim! Evlatlarımızı ve bütün çocuklarımızı salih, vicdanlı, ilim ve ahlak sahibi nesiller eyle; evlat hasreti çeken kullarına da hayırlı zürriyetler bağışla.',
  },
  {
    id: 'anne-baba',
    group: 'aile',
    icon: '🤲',
    label: 'Anne ve babam için şifa ve rahmet',
    subtitle: 'Ebeveyn rızası, hayırlı uzun ömür ve merhamet',
    categorySlugs: ['aile', 'vefat-edenler'],
    esmaSuggestions: [
      { arabic: 'يَا رَحْمَٰنُ', name: 'Yâ Rahmân', meaning: 'Sonsuz şefkat sahibi', count: 33 },
      { arabic: 'يَا بَرُّ', name: 'Yâ Berr', meaning: 'İyilik ve lütfu sınırsız olan', count: 33 },
    ],
    originalPrayerSelf:
      'Rabbim! Küçüklüğümde beni şefkatle büyütüp yetiştiren anneme ve babama merhamet eyle; hayatta olanlara sağlık ve huzur, ahirete göçenlere sonsuz rahmet ihsan buyur.',
    originalPrayerAll:
      'Rabbim! Annemize, babamıza ve üzerimizde emeği olan bütün büyüklerimize hayırlı afiyet, rızanı kazandıracak ömür ve iki cihan saadeti lütfeyle.',
  },
  {
    id: 'karar',
    group: 'aile',
    icon: '🧭',
    label: 'Önemli kararlarda hayırlısını seçmek',
    subtitle: 'İstihâre bilinci, basiret ve pişmanlıktan korunma',
    categorySlugs: ['iman', 'is-ticaret', 'evlilik'],
    esmaSuggestions: [
      { arabic: 'يَا رَشِيدُ', name: 'Yâ Reşîd', meaning: 'İşleri en doğru sonuca ulaştıran', count: 33 },
      { arabic: 'يَا خَبِيرُ', name: 'Yâ Habîr', meaning: 'Gizli-açık her şeyin iç yüzünü bilen', count: 33 },
    ],
    originalPrayerSelf:
      'Ey gaybı ve geleceği hakkıyla bilen Allah’ım! Önümdeki kararlarda bana basiret ve hikmet ver; hakkımda hayırlı olanı gönlüme razı, şer olanı benden uzak eyle.',
    originalPrayerAll:
      'Allah’ım, hayatımızın dönüm noktalarında bizi şaşırtma; her işimizde en doğru, en hayırlı ve sonu selamet olan yolu seçmeyi nasip eyle.',
  },
  {
    id: 'vefat',
    group: 'aile',
    icon: '🕊️',
    label: 'Vefat eden yakınlarımız için rahmet',
    subtitle: 'Kabir nuru, mağfiret ve cennette buluşma',
    categorySlugs: ['vefat-edenler', 'ahiret'],
    esmaSuggestions: [
      { arabic: 'يَا غَفُورُ', name: 'Yâ Ğafûr', meaning: 'Günahları fazlasıyla bağışlayan', count: 33 },
      { arabic: 'يَا رَحِيمُ', name: 'Yâ Rahîm', meaning: 'Ahirette müminlere sonsuz merhamet eden', count: 33 },
    ],
    originalPrayerSelf:
      'Allah’ım, ahirete irtihal etmiş anneme, babama ve bütün geçmişlerime rahmet eyle; kabirlerini cennet bahçelerinden bir bahçe kıl ve makamlarını âli eyle.',
    originalPrayerAll:
      'Allah’ım, vefat etmiş yakınlarımızı ve bütün mümin geçmişlerimizi affeyle; kabirlerini nurlandır ve bizi cennetinde Efendimiz’in (s.a.v.) sancağı altında buluştur.',
  },

  // --- 4. MANEVİYAT, TÖVBE, İMAN & ÜMMET ---
  {
    id: 'af',
    group: 'manevi',
    icon: '💧',
    label: 'Günahların affı ve nasuh tövbesi',
    subtitle: 'Samimi istiğfar, arınma ve ilahî mağfiret',
    categorySlugs: ['tovbe-istigfar'],
    esmaSuggestions: [
      { arabic: 'يَا غَفَّارُ', name: 'Yâ Ğaffâr', meaning: 'Kusurları örtüp bağışlayan', count: 100 },
      { arabic: 'يَا تَوَّابُ', name: 'Yâ Tevvâb', meaning: 'Tövbeleri tekrar tekrar kabul eden', count: 66 },
    ],
    originalPrayerSelf:
      'Ey affetmeyi seven Afüvv ve Kerîm Rabbim! Bilerek veya bilmeyerek işlediğim küçük-büyük, gizli-açık bütün günahlarımı bağışla; bana bir daha dönmeyeceğim samimi bir nasuh tövbesi nasip eyle.',
    originalPrayerAll:
      'Allah’ım, beni, annemi-babamı, ailemi ve tövbe ile kapına yönelen bütün müminleri mağfiretinle arındır; kötülüklerimizi rahmetinle iyiliklere tebdil eyle.',
  },
  {
    id: 'iman',
    group: 'manevi',
    icon: '🕋',
    label: 'İman kuvveti ve namazda huşû',
    subtitle: 'Kalp sebatı, ibadet sevgisi ve ihlas',
    categorySlugs: ['iman', 'gunluk-hayat'],
    esmaSuggestions: [
      { arabic: 'يَا هَادِي', name: 'Yâ Hâdî', meaning: 'Hidayet ve istikamet veren', count: 33 },
      { arabic: 'يَا قَيُّومُ', name: 'Yâ Kayyûm', meaning: 'Kalpleri ve kâinatı ayakta tutan', count: 33 },
    ],
    originalPrayerSelf:
      'Ey kalpleri evirip çeviren Allah’ım! Kalbimi dinin ve taatin üzere sabit kıl; namazlarımı üşenmeden, huşû ve gözyaşıyla kılmayı, Kur’an ile hemhâl olmayı bana sevdir.',
    originalPrayerAll:
      'Allah’ım, bize ve nesillerimize sarsılmaz bir iman, riyasız ihlas ve son nefesimize kadar namaz ve ibadet sevgisi ihsan eyle.',
  },
  {
    id: 'sukur',
    group: 'manevi',
    icon: '✨',
    label: 'Nimetlere şükür ve gönül zenginliği',
    subtitle: 'Farkındalık, hamd bilinci ve nimetin artışı',
    categorySlugs: ['sukur', 'iman'],
    esmaSuggestions: [
      { arabic: 'يَا شَكُورُ', name: 'Yâ Şekûr', meaning: 'Az şükre çok karşılık veren', count: 33 },
      { arabic: 'يَا حَمِيدُ', name: 'Yâ Hamîd', meaning: 'Her türlü hamde layık olan', count: 33 },
    ],
    originalPrayerSelf:
      'Allah’ım, bana bahşettiğin iman, sağlık, nefes ve sayısız nimetin kadrini bilmeyi; seni zikretmek, sana şükretmek ve sana güzelce kulluk etmek için yardımını diliyorum.',
    originalPrayerAll:
      'Rabbimiz, üzerimizdeki açık ve gizli bütün nimetlerin için sana sonsuz hamd olsun; bizi bollukta şükreden, darlıkta sabreden kullarından eyle.',
  },
  {
    id: 'aliskanlik',
    group: 'manevi',
    icon: '🔓',
    label: 'Kötü alışkanlıklardan ve nefisten arınma',
    subtitle: 'İrade gücü, bağımlılıklardan ve gafletten kurtuluş',
    categorySlugs: ['tovbe-istigfar', 'korunma', 'iman'],
    esmaSuggestions: [
      { arabic: 'يَا قَوِيُّ', name: 'Yâ Kaviyy', meaning: 'İradeye sarsılmaz kuvvet veren', count: 33 },
      { arabic: 'يَا قُدُّوسُ', name: 'Yâ Kuddûs', meaning: 'Kalbi ve ruhu tertemiz kılan', count: 33 },
    ],
    originalPrayerSelf:
      'Allah’ım, nefsimin şerrinden, tembellikten, erteleme hastalığından ve beni senden uzaklaştıran her türlü kötü alışkanlıktan sana sığınırım; irademi hayırda güçlü kıl.',
    originalPrayerAll:
      'Allah’ım, bizi ve gençlerimizi her türlü zararlı alışkanlıktan, gafletten ve günah tuzaklarından muhafaza eyle; kalplerimizi tertemiz kıl.',
  },
  {
    id: 'guzel-ahlak',
    group: 'manevi',
    icon: '🌙',
    label: 'Güzel ahlak ve hayırlı son (hüsn-i hâtime)',
    subtitle: 'Peygamber ahlakı, kalp yumuşaklığı ve imanla göçmek',
    categorySlugs: ['iman', 'ahiret'],
    esmaSuggestions: [
      { arabic: 'يَا رَؤُوفُ', name: 'Yâ Raûf', meaning: 'Çok şefkatli ve merhametli', count: 33 },
      { arabic: 'يَا نُورُ', name: 'Yâ Nûr', meaning: 'Yüzleri ve ahireti aydınlatan', count: 33 },
    ],
    originalPrayerSelf:
      'Allah’ım, yaratılışımı güzel kıldığın gibi ahlakımı da güzelleştir; öfkemi, kibrimi ve kırıcılığımı gider, ömrümün en hayırlı anını son nefesim ve imanla sana kavuştuğum gün eyle.',
    originalPrayerAll:
      'Allah’ım, bizi Peygamber Efendimiz’in (s.a.v.) güzel ahlakıyla ahlaklandır; son nefesimizde kelime-i şehadetle huzuruna varmayı cümlemize nasip eyle.',
  },
  {
    id: 'mazlumlar',
    group: 'manevi',
    icon: '🌍',
    label: 'İslam âlemi, mazlumlar ve barış',
    subtitle: 'Yeryüzündeki mazlumlara yardım ve hayra vesile olmak',
    categorySlugs: ['islam-alemi'],
    esmaSuggestions: [
      { arabic: 'يَا نَصِيرُ', name: 'Yâ Nasîr', meaning: 'Mazlumların en büyük yardımcısı', count: 33 },
      { arabic: 'يَا عَدْلُ', name: 'Yâ Adl', meaning: 'Mutlak adalet sahibi', count: 33 },
    ],
    originalPrayerSelf:
      'Allah’ım, yeryüzündeki bütün mazlumlara, yetimlere ve çaresizlere imdat eyle; beni de kırık gönüllere merhem olan, hayra anahtar ve şerre kilit olan kullarından kıl.',
    originalPrayerAll:
      'Allah’ım, dünyanın dört bir yanındaki mazlum kardeşlerimize ferahlık ve zafer ver; İslam âlemine birlik, insanlığa merhamet, barış ve adalet ihsan eyle.',
  },
];

// PDF Bölüm 09 & 16: Kesin Kurallarımız ve İlkelerimiz
export const APP_ETHICS_PRINCIPLES = {
  aiRules: [
    'Asla hadis veya ayet uydurmaz; doğrulanmamış rivayetleri sahih kaynak gibi sunmaz.',
    'Kur’an-ı Kerim ayetlerinin Arapça metnini asla değiştirmez.',
    'Kendi hazırladığı özgün Türkçe yakarışları peygamber duası veya ayet gibi göstermez; kaynaklı dualardan açıkça ayırır.',
    'Belirli sayıda dua okuyunca kesin kabul, şifa veya zenginlik garantisi vermez.',
    'Fetva veren bir sistem değildir; fıkhî konularda güvenilir ilmihal ve Diyanet kaynaklarına yönlendirir.',
    'Kişisel dua içeriklerinizi izinsiz sunucuda saklamaz veya üçüncü kişilerle paylaşmaz.',
  ],
  neverDo: [
    'Reklamlarla insanların ibadetini ve manevi huzurunu bölmek.',
    'Kaynağı belirsiz sözleri hadis veya ayet olarak yayınlamak.',
    'Belirli sayıda dua okuyunca kesinlikle zengin olunacağını iddia etmek.',
    'İnsanların manevi hayatına puan vermek veya onları birbiriyle yarıştırmak.',
    'Başka uygulamaların metinlerini veya ses kayıtlarını izinsiz kopyalamak.',
    'İnsanların özel dualarını üçüncü kişilerle paylaşmak.',
  ],
  sources: [
    'Kur’an-ı Kerim (Diyanet İşleri Başkanlığı Meali esas alınarak)',
    'Kütüb-i Sitte: Sahih-i Buhârî, Sahih-i Müslim, Sünen-i Ebû Dâvûd, Sünen-i Tirmizî, Sünen-i Nesâî, Sünen-i İbn Mâce',
    'İmam Nevevî – el-Ezkâr ve Riyâzü’s-Sâlihîn',
    'Sahabelerin kaynağı doğrulanabilen duaları',
    'Hanefi İlmihali ve TDV İslam Ansiklopedisi',
  ],
};
