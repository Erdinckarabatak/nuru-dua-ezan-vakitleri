// Kapsamlı İslam İlmihali Veri Seti
// Kaynak: Diyanet İşleri Başkanlığı İslam İlmihali & Ömer Nasuhi Bilmen Büyük İslam İlmihali (Hanefî ağırlıklı, Şâfiî temel fark notlarıyla)

export interface IlmihalQA {
  question: string;
  answer: string;
}

export interface IlmihalLesson {
  id: string;
  title: string;
  summary: string;
  keyRule?: string;
  steps?: string[];
  points: string[];
  shafiNote?: string;
  qa?: IlmihalQA[];
}

export interface IlmihalChapter {
  id: string;
  title: string;
  shortTitle: string;
  subtitle: string;
  emoji: string;
  lessons: IlmihalLesson[];
}

export interface PrayerRakatRow {
  name: string;
  firstSunnah: string;
  fard: string;
  lastSunnah: string;
  wajib: string;
  total: string;
  note: string;
}

export const PRAYER_RAKAT_TABLE: PrayerRakatRow[] = [
  {
    name: 'Sabah Namazı',
    firstSunnah: '2 (Müekked)',
    fard: '2',
    lastSunnah: '—',
    wajib: '—',
    total: '4 Rekât',
    note: 'Sünneti en kuvvetli sünnettir; imsak ile güneş doğuşu arasında kılınır.',
  },
  {
    name: 'Öğle Namazı',
    firstSunnah: '4 (Müekked)',
    fard: '4',
    lastSunnah: '2 (Müekked)',
    wajib: '—',
    total: '10 Rekât',
    note: 'İlk sünnette 2. rekâtta sadece Ettehiyyâtü okunup 3. rekâta kalkılır.',
  },
  {
    name: 'İkindi Namazı',
    firstSunnah: '4 (Gayr-i Müekked)',
    fard: '4',
    lastSunnah: '—',
    wajib: '—',
    total: '8 Rekât',
    note: '4 rekât sünnette 2. rekâtta Ettehiyyâtü + Salli-Bârik okunur; 3. rekâtta Sübhâneke ile başlanır.',
  },
  {
    name: 'Akşam Namazı',
    firstSunnah: '—',
    fard: '3',
    lastSunnah: '2 (Müekked)',
    wajib: '—',
    total: '5 Rekât',
    note: 'Önce 3 rekât farz, hemen ardından 2 rekât son sünnet kılınır.',
  },
  {
    name: 'Yatsı Namazı',
    firstSunnah: '4 (Gayr-i Müekked)',
    fard: '4',
    lastSunnah: '2 (Müekked)',
    wajib: '3 (Vitir)',
    total: '13 Rekât',
    note: 'Vitir namazı 3 rekâttır; 3. rekâtta zamm-ı sureden sonra tekbir alınıp Kunut duaları okunur.',
  },
  {
    name: 'Cuma Namazı',
    firstSunnah: '4 (İlk Sünnet)',
    fard: '2 (Cemaatle)',
    lastSunnah: '4 (Son Sünnet)',
    wajib: '—',
    total: '10 (+6) Rekât',
    note: 'Hutbeden önce 4 ilk sünnet, hutbe sonrası cemaatle 2 farz, ardından 4 son sünnet (isteyenler 4 Zühr-i Âhir + 2 Vaktin Sünneti) kılar.',
  },
  {
    name: 'Teravih Namazı',
    firstSunnah: '—',
    fard: '—',
    lastSunnah: '20 Rekât (Sünnet)',
    wajib: '—',
    total: '20 Rekât',
    note: 'Ramazan gecelerinde yatsı namazından sonra vitirden önce 2’şer veya 4’er rekât hâlinde kılınır.',
  },
  {
    name: 'Bayram Namazı',
    firstSunnah: '—',
    fard: '—',
    lastSunnah: '—',
    wajib: '2 Rekât (Cemaatle)',
    total: '2 Rekât',
    note: '1. rekâtta Sübhâneke’den sonra 3 zâid tekbir; 2. rekâtta rükûdan önce 3 zâid tekbir alınır.',
  },
  {
    name: 'Cenaze Namazı',
    firstSunnah: '—',
    fard: 'Farz-ı Kifâye',
    lastSunnah: '—',
    wajib: '—',
    total: 'Ayakta 4 Tekbir',
    note: 'Rükû ve secde yoktur. 1. tekbirde Sübhâneke (ve celle senâük), 2.de Salli-Bârik, 3.de Cenaze duası okunur, 4. tekbirle selam verilir.',
  },
];

export const THIRTY_TWO_FARDS: { group: string; count: number; items: string[] }[] = [
  {
    group: 'İmanın Şartları (6)',
    count: 6,
    items: [
      'Allah’ın varlığına ve birliğine inanmak',
      'Meleklerine inanmak',
      'Kitaplarına inanmak',
      'Peygamberlerine inanmak',
      'Ahiret gününe inanmak',
      'Kaderin, hayır ve şerrin Allah’tan geldiğine inanmak',
    ],
  },
  {
    group: 'İslam’ın Şartları (5)',
    count: 5,
    items: [
      'Kelime-i Şehadet getirmek',
      'Namaz kılmak',
      'Oruç tutmak',
      'Zekât vermek',
      'Gücü yetenin ömründe bir defa Hacca gitmesi',
    ],
  },
  {
    group: 'Abdestin Farzları (4)',
    count: 4,
    items: [
      'Yüzü yıkamak (saç bitiminden çene altına, kulaktan kulağa)',
      'Elleri dirseklerle beraber yıkamak',
      'Başın en az dörtte birini (1/4) meshetmek',
      'Ayakları topuklarla beraber yıkamak',
    ],
  },
  {
    group: 'Guslün (Boy Abdestinin) Farzları (3)',
    count: 3,
    items: [
      'Ağza bol su verip çalkalamak (Mazmaza)',
      'Burna genze kadar su çekip temizlemek (İstinşak)',
      'Bütün bedeni iğne ucu kadar kuru yer kalmayacak şekilde yıkamak',
    ],
  },
  {
    group: 'Teyemmümün Farzları (2)',
    count: 2,
    items: [
      'Niyet etmek',
      'İki elin içini temiz toprağa vurup yüzü meshetmek, tekrar vurup kolları dirseklerle beraber meshetmek',
    ],
  },
  {
    group: 'Namazın Dışındaki Farzları — Şartları (6)',
    count: 6,
    items: [
      'Hadesten taharet (abdestsizlik ve cünüplükten temizlenmek)',
      'Necasetten taharet (beden, elbise ve namaz kılınacak yerin temiz olması)',
      'Setr-i avret (örtünmesi gereken yerleri örtmek)',
      'İstikbal-i kıble (Kâbe’ye yönelmek)',
      'Vakit (namazın kendi vaktinde kılınması)',
      'Niyet (hangi namazı kılacağını kalben bilip belirlemek)',
    ],
  },
  {
    group: 'Namazın İçindeki Farzları — Rükünleri (6)',
    count: 6,
    items: [
      'İftitah tekbiri (namaza “Allahu Ekber” diyerek başlamak)',
      'Kıyam (ayakta durmak)',
      'Kıraat (Kur’an-ı Kerim’den ayet veya sure okumak)',
      'Rükû (elleri dizlere koyarak eğilmek)',
      'Secde (alın, burun, eller, dizler ve ayak parmaklarıyla yere kapanmak)',
      'Kâde-i ahîre (namazın sonunda Ettehiyyâtü okuyacak kadar oturmak)',
    ],
  },
];

export const FIFTY_FOUR_FARDS: string[] = [
  'Allah’ı bir bilip O’nu hiç unutmamak (Zikir)',
  'Helalinden yemek ve içmek',
  'Abdest almak',
  'Beş vakit namazı vaktinde kılmak',
  'Cünüplükten dolayı gusül (boy abdesti) almak',
  'Rızkın Allah’tan geldiğine kesin inanmak',
  'Helal ve temiz elbise giymek',
  'Allah’a tevekkül etmek (güvenip dayanmak)',
  'Kanaatkâr olmak',
  'Allah’ın nimetlerine şükretmek',
  'Kaza ve kadere razı olmak',
  'Bela ve musibetlere sabretmek',
  'Günahlardan tövbe ve istiğfar etmek',
  'İbadetleri yalnızca Allah rızası için (ihlâsla) yapmak',
  'Şeytanı açık bir düşman bilmek',
  'Kur’an-ı Kerim’in hükmünü delil ve rehber kabul etmek',
  'Ölüme ve ahirete hazırlanmak',
  'Allah’ın sevdiğini sevmek, buğzettiğinden uzak durmak',
  'Anne ve babaya iyilik ve ihsanda bulunmak',
  'Gücü yettiğince iyiliği emredip kötülükten sakındırmak',
  'Akrabayı ziyaret edip gözetmek (Sıla-i rahim)',
  'Emanete riayet etmek, ihanet etmemek',
  'Daima Allah’tan korkarak şaka da olsa haramdan kaçınmak',
  'Allah’a ve Resûlüne (s.a.v.) itaat etmek',
  'Günahlardan kaçınıp ibadete devam etmek',
  'Meşru yönetim ve hukuka riayet etmek',
  'Âleme ibret gözüyle bakıp tefekkür etmek',
  'Allah’ın varlığını ve azametini düşünmek',
  'Dili kötü söz, küfür ve yalandan korumak',
  'Kalbi kin, kibir ve kötü duygulardan temizlemek',
  'Hiç kimseyle alay etmemek',
  'Harama bakmamak',
  'Verdiği sözde durmak',
  'Kulağı haram ve gıybetten korumak',
  'Gerekli dini ilmi (ilmihali) öğrenmek',
  'Ölçü ve tartıyı dosdoğru yapmak',
  'Allah’ın azabından emin olmamak (havf)',
  'Allah’ın rahmetinden asla ümit kesmemek (recâ)',
  'Fakirlere ve muhtaçlara zekât ve sadaka ile yardım etmek',
  'Nefsin haram arzularına uymamak',
  'Aç olanı Allah rızası için doyurmak',
  'İhtiyacı kadar helal rızık için çalışmak',
  'Malının zekâtını ve mahsulünün öşrünü vermek',
  'Eşinin özel hâllerinde (hayız/nifas) haram olan ilişkiden sakınmak',
  'Kalbi her türlü günahtan arındırmaya çalışmak',
  'Kibirlenmekten ve büyüklenmekten sakınmak',
  'Yetim malını korumak ve asla yememek',
  'Gençleri ve çocukları haram ve sapkınlıklardan korumak',
  'Beş vakit namazı terk etmeden devamlı kılmak',
  'Başkasının malını haksız yere yememek (kul hakkı)',
  'Allah’a hiçbir şeyi ortak koşmamak (şirkten sakınmak)',
  'Zinadan ve zinaya götüren yollardan uzak durmak',
  'İçki ve tüm sarhoş edici maddelerden sakınmak',
  'Boş yere ve yalan yere yemin etmemek',
];

export const TWENTY_FIVE_PROPHETS: { name: string; title: string }[] = [
  { name: 'Hz. Âdem (a.s.)', title: 'İlk insan ve ilk peygamber (Safiyyullah)' },
  { name: 'Hz. İdrîs (a.s.)', title: 'Kalemle yazı yazan ilk peygamber' },
  { name: 'Hz. Nûh (a.s.)', title: 'Tufan ve Gemi mucizesi, Ülü’l-Azm peygamber' },
  { name: 'Hz. Hûd (a.s.)', title: 'Âd kavmine gönderilen peygamber' },
  { name: 'Hz. Sâlih (a.s.)', title: 'Semûd kavmine gönderilen peygamber' },
  { name: 'Hz. İbrâhîm (a.s.)', title: 'Halîlullah — Kâbe’yi inşa eden Ülü’l-Azm peygamber' },
  { name: 'Hz. Lût (a.s.)', title: 'Sodom kavmine gönderilen peygamber' },
  { name: 'Hz. İsmâîl (a.s.)', title: 'Zebîhullah — Kâbe’nin inşasında babasına yardım eden peygamber' },
  { name: 'Hz. İshâk (a.s.)', title: 'Hz. İbrahim’in müjdelenen oğlu' },
  { name: 'Hz. Ya‘kûb (a.s.)', title: 'Sabır ve güzel tevekkül örneği (İsrâîl)' },
  { name: 'Hz. Yûsuf (a.s.)', title: 'İffet, sabır ve rüya tabiri ile meşhur peygamber' },
  { name: 'Hz. Eyyûb (a.s.)', title: 'Büyük sabır ve şifa örneği peygamber' },
  { name: 'Hz. Şuayb (a.s.)', title: 'Medyen kavmine gönderilen, ölçü-tartı adaletini öğreten peygamber' },
  { name: 'Hz. Mûsâ (a.s.)', title: 'Kelîmullah — Tevrat verilen Ülü’l-Azm peygamber' },
  { name: 'Hz. Hârûn (a.s.)', title: 'Hz. Mûsâ’nın kardeşi ve yardımcısı' },
  { name: 'Hz. Zülkifl (a.s.)', title: 'Sabır ve salih amelle övülen peygamber' },
  { name: 'Hz. Dâvûd (a.s.)', title: 'Zebûr verilen, adil hükümdar peygamber' },
  { name: 'Hz. Süleymân (a.s.)', title: 'Mülk ve hikmet verilen şükür örneği peygamber' },
  { name: 'Hz. İlyâs (a.s.)', title: 'Tevhid mücadelesiyle bilinen peygamber' },
  { name: 'Hz. Elyesa‘ (a.s.)', title: 'Hz. İlyas’tan sonra İsrailoğullarına gönderilen peygamber' },
  { name: 'Hz. Yûnus (a.s.)', title: 'Balığın karnında tesbih ve tövbe duasıyla bilinen peygamber' },
  { name: 'Hz. Zekeriyyâ (a.s.)', title: 'Yaşlılığında dua ile Hz. Yahya ile müjdelenen peygamber' },
  { name: 'Hz. Yahyâ (a.s.)', title: 'Çocukluğundan itibaren hikmet verilen peygamber' },
  { name: 'Hz. Îsâ (a.s.)', title: 'Rûhullah — İncil verilen Ülü’l-Azm peygamber' },
  { name: 'Hz. Muhammed Mustafa (s.a.v.)', title: 'Hâtemü’l-Enbiyâ — Son Peygamber, Âlemlere Rahmet' },
];

export const ILMIHAL_CHAPTERS: IlmihalChapter[] = [
  {
    id: 'iman',
    title: '1. İman Esasları ve İslam’ın Temelleri',
    shortTitle: 'İman & Akaid',
    subtitle: 'Âmentü, Kelime-i Şehadet, Tevhid ve Mükellefin Görevleri (Ef’âl-i Mükellefîn)',
    emoji: '🌙',
    lessons: [
      {
        id: 'iman-kelime-sehadet',
        title: 'İslam’a Giriş: Kelime-i Şehadet ve Kelime-i Tevhid',
        summary:
          'İslam dininin temeli, kalp ile tasdik ve dil ile ikrar edilen tevhid inancıdır. Müslüman olmanın ilk kapısı Kelime-i Şehadet getirmektir.',
        keyRule:
          'Kelime-i Şehadet: “Eşhedü en lâ ilâhe illallah ve eşhedü enne Muhammeden abdühû ve resûlüh.” — “Ben şahitlik ederim ki Allah’tan başka ilah yoktur ve yine şahitlik ederim ki Hz. Muhammed O’nun kulu ve elçisidir.”',
        points: [
          'Kelime-i Tevhid: “Lâ ilâhe illallah Muhammedün Resûlullah” (Allah’tan başka ilah yoktur, Hz. Muhammed Allah’ın elçisidir).',
          'İman; Peygamber Efendimizin (s.a.v.) Allah’tan getirdiği kesin olarak bilinen bütün hükümleri kalben tasdik edip dil ile söylemektir.',
          'İmanın geçerli olması için son nefes (yeis hâli) gelmeden, kendi hür iradesiyle ve hiçbir hükmü inkâr etmeden inanmak gerekir.',
          'Mümin, hem Allah’ın azabından korkmalı (havf) hem de O’nun sonsuz rahmetinden ümitvar olmalıdır (recâ).',
        ],
      },
      {
        id: 'iman-alti-sart',
        title: 'İmanın 6 Şartı (Âmentü Açıklaması)',
        summary:
          'Kur’an-ı Kerim ve Cibrîl Hadisi’nde bildirilen altı iman esası, Müslümanın inanç haritasını oluşturur.',
        keyRule:
          'Âmentü: “Âmentü billâhi ve melâiketihî ve kütübihî ve rusülihî ve’l-yevmi’l-âhiri ve bi’l-kaderi hayrihî ve şerrihî minellâhi teâlâ ve’l-ba‘sü ba‘de’l-mevti hakkun.”',
        points: [
          '1. Allah’a İman: Allah birdir, eşi ve benzeri yoktur, doğmamış ve doğurmamıştır. Ezelî ve ebedîdir; her şeyi gören, işiten, bilen ve yaratan yalnızca O’dur.',
          '2. Meleklere İman: Nurdan yaratılmış, günah işlemeyen, yemeyen-içmeyen kullardır. Dört büyük melek: Cebrâîl (vahiy), Mîkâîl (tabiat ve rızık), İsrâfîl (Sûr’a üflemek), Azrâîl (can almak). Ayrıca Kirâmen Kâtibîn (amelleri yazanlar) ve Münker-Nekir (kabir sual melekleri) vardır.',
          '3. Kitaplara İman: Dört büyük ilahî kitap: Tevrat (Hz. Mûsâ), Zebûr (Hz. Dâvûd), İncil (Hz. Îsâ) ve kıyamete kadar bozulmadan korunan son kitap Kur’an-ı Kerim (Hz. Muhammed s.a.v.). Ayrıca 100 suhuf indirilmiştir.',
          '4. Peygamberlere İman: İlk peygamber Hz. Âdem (a.s.), son peygamber Hz. Muhammed’dir (s.a.v.). Peygamberlerin 5 sıfatı: Sıdk (doğruluk), Emanet (güvenilirlik), Tebliğ (Allah’ın emrini eksiksiz ulaştırmak), Fetânet (üstün akıl ve zekâ), İsmet (günahtan korunmuşluk).',
          '5. Ahiret Gününe İman: Ölüm sonrası kabir hayatı, kıyamet, yeniden diriliş (ba‘s), mahşer, hesap, amel defteri, mizan (terazi), sırat, cennet ve cehennemin hak olduğuna inanmaktır.',
          '6. Kaza ve Kadere İman: Allah’ın ezelden ebede olacak her şeyi bilmesi ve takdir etmesi (kader), zamanı gelince yaratmasıdır (kaza). Ancak insanın cüz’î iradesi vardır; insan seçimleri ve fiillerinden sorumludur.',
        ],
      },
      {
        id: 'iman-efali-mukellefin',
        title: 'Dinî Hükümler (Ef’âl-i Mükellefîn): Farz, Vacip, Sünnet, Haram Nedir?',
        summary:
          'Akıllı ve ergenlik çağına ulaşmış her Müslüman (mükellef), yaptığı davranışların dinî hükmünü bilmekle sorumludur.',
        points: [
          'Farz: Allah’ın kesin ve açık delille emrettiği görevlerdir (beş vakit namaz, oruç gibi). Yapılması sevap, özürsüz terki büyük günah, inkârı küfürdür. Farz-ı Ayn (herkese tek tek farz: namaz) ve Farz-ı Kifâye (bir kısım Müslüman yapınca diğerlerinden düşen: cenaze namazı) olarak ikiye ayrılır.',
          'Vacip: Farz kadar kesin olmamakla birlikte kuvvetli delille emredilen görevlerdir (Vitir namazı, Bayram namazları, Kurban kesmek, Fitre vermek). Yapılması sevap, terki günahtır.',
          'Sünnet: Peygamber Efendimizin (s.a.v.) farz ve vacip dışında yaptığı ibadet ve güzel davranışlardır. Sünnet-i Müekkede (devamlı yaptığı: sabah/öğle/akşam sünnetleri, cemaat) ve Sünnet-i Gayr-i Müekkede (bazen terk ettiği: ikindi ve yatsı ilk sünnetleri).',
          'Müstehap (Mendup): Yapılması güzel ve sevap olan, yapılmamasında günah bulunmayan işlerdir (kuşluk namazı, nafile sadaka).',
          'Mübah: Yapılıp yapılmaması mükellefin seçimine bırakılan helal işlerdir (helal yemek, uyumak, gezmek).',
          'Mekruh: Hoş görülmeyen, kaçınılması gereken işlerdir. Tahrimen Mekruh (harama yakın), Tenzihen Mekruh (helale yakın).',
          'Haram: Allah’ın kesin delille yasakladığı işlerdir (içki, kumar, faiz, zina, gıybet, kul hakkı, hırsızlık). Terki sevap, işlenmesi büyük günahtır.',
          'Müfsid: Başlanmış bir ibadeti bozan durumlardır (namazda konuşmak, oruçluyken bilerek yemek).',
        ],
      },
    ],
  },
  {
    id: 'temizlik',
    title: '2. Temizlik, Abdest, Gusül ve Teyemmüm',
    shortTitle: 'Abdest & Temizlik',
    subtitle: '“Temizlik imanın yarısıdır.” — Adım adım abdest, boy abdesti, teyemmüm ve mesh hükümleri',
    emoji: '💧',
    lessons: [
      {
        id: 'temizlik-abdest',
        title: 'Abdest Nasıl Alınır? (Farzları, Sünnetleri ve Bozan Haller)',
        summary:
          'Abdest; namaz kılmak, Kâbe’yi tavaf etmek ve Mushaf’a dokunmak için farz olan manevi ve maddi temizliktir.',
        keyRule:
          'Abdestin 4 Farzı (Mâide 6): 1) Yüzü yıkamak, 2) Kolları dirseklerle beraber yıkamak, 3) Başın en az dörtte birini meshetmek, 4) Ayakları topuklarla beraber yıkamak.',
        steps: [
          '1. Eûzü-Besmele çekilip “Niyet ettim Allah rızası için abdest almaya” diye niyet edilir.',
          '2. Eller bileklere kadar parmak araları hilallenerek 3 kez yıkanır.',
          '3. Sağ avuçla ağza 3 kez su verilip çalkalanır (dişler misvak veya parmakla temizlenir).',
          '4. Sağ elle burna 3 kez su çekilip sol elle sümkürülerek temizlenir.',
          '5. Yüz (saç bitiminden çene altına, bir kulak yumuşağından diğerine kadar) 3 kez yıkanır.',
          '6. Önce sağ kol, sonra sol kol dirseklerle beraber 3’er kez yıkanır.',
          '7. Islak sağ el ile başın en az 1/4’ü (sünnet olan tamamı) meshedilir; şahadet parmaklarıyla kulak içi, başparmaklarla kulak arkası ve diğer parmakların dışıyla ense meshedilir.',
          '8. Önce sağ ayak, sonra sol ayak parmak araları hilallenerek topuklarla beraber 3’er kez yıkanır. Abdest sonunda Kelime-i Şehadet okunur.',
        ],
        points: [
          'Abdesti Bozan Başlıca Durumlar: İdrar/dışkı/yel çıkması; vücudun herhangi bir yerinden kan, irin veya sarı su çıkıp etrafa yayılması; ağız dolusu kusmak; yatarak veya bir yere yaslanarak uyumak; bayılmak; namaz içinde sesli gülmek (kahkaha).',
          'Suyu israf etmemek ve konuşmadan, kıbleye yönelerek abdest almak abdestin adabındandır.',
          'Oje veya suyun deriye ulaşmasını engelleyen katı tabakalar abdeste ve gusle mâni olur; abdestten önce çıkarılmalıdır.',
        ],
        shafiNote:
          'İslam âlimlerinin bir kısmına göre niyet etmek ve organları sırayla (tertip) yıkamak da abdestin farzları arasındadır.',
      },
      {
        id: 'temizlik-gusul',
        title: 'Gusül (Boy Abdesti) Nedir ve Nasıl Alınır?',
        summary:
          'Cünüplük, hayız (âdet) ve nifas (lohusalık) hâllerinden sonra bütün bedenin temizlenmesi farzdır. Ayrıca Cuma ve Bayram namazları için gusül almak sünnettir.',
        keyRule:
          'Guslün 3 Farzı: 1) Ağza bol su verip boğaza kadar çalkalamak (oruçluysa yutmadan), 2) Burna genze kadar su çekmek, 3) İğne ucu kadar kuru yer kalmayacak şekilde bütün bedeni yıkamak.',
        steps: [
          '1. Eûzü-Besmele çekilir ve “Niyet ettim Allah rızası için gusül abdesti almaya” diye niyet edilir.',
          '2. Eller yıkanır ve bedende maddi bir kir varsa temizlenir.',
          '3. Önce ağza 3 kez bol su alınıp boğaza kadar çalkalanır, ardından burna 3 kez su çekilip temizlenir.',
          '4. Normal namaz abdesti alınır (ayakların altında su birikiyorsa ayak yıkama en sona bırakılabilir).',
          '5. Önce başa 3 kez, sonra sağ omuza 3 kez, sonra sol omuza 3 kez su dökülerek göbek çukuru, kulak içi, küpe delikleri ve saç dipleri dâhil kuru yer kalmadan bütün vücut yıkanır.',
        ],
        points: [
          'Gusül sırasında diş dolgusu ve kaplama gusle engel değildir; su üzerinden geçince gusül geçerlidir.',
          'Kadınların örgülü saçlarının sadece diplerine suyun ulaşması yeterlidir; örgüyü çözmek şart değildir (saç dipleri mutlaka ıslanmalıdır).',
          'Gusül aldıktan sonra ayrıca namaz abdesti almak şart değildir (gusül abdesti namaz abdestini de kapsar).',
        ],
      },
      {
        id: 'temizlik-teyemmum-mesh',
        title: 'Teyemmüm, Mest ve Sargı Üzerine Mesh',
        summary:
          'Su bulunamadığında veya suyu kullanmak sağlığa ciddi zarar vereceğinde temiz toprak cinsiyle teyemmüm yapılır.',
        keyRule:
          'Teyemmümün 2 Farzı: Niyet etmek ve iki darb (elleri temiz toprağa vurup yüzü meshetmek, ikinci kez vurup kolları dirseklerle beraber meshetmek).',
        points: [
          'Teyemmüm için toprak, kum, taş, kireç, mermer, sıvalı duvar gibi toprak cinsinden temiz yüzeyler kullanılabilir.',
          'Su bulunduğunda veya suyu kullanma engeli kalktığında teyemmüm bozulur.',
          'Mest Üzerine Mesh: Abdestli olarak giyilen ve su geçirmeyen, topukları örten mestler üzerine mukim (yolcu olmayan) için 24 saat, seferi (yolcu) için 72 saat boyunca elin en az 3 parmağıyla mestin üstüne bir kez mesh yapılabilir.',
          'Sargı / Alçı Üzerine Mesh: Yara veya kırık sebebiyle yıkanamayan bölgedeki sargının üstüne ıslak elle bir kez mesh etmek yeterlidir.',
          'Özür Hâli: Bir namaz vakti boyunca kesintisiz devam eden kanama, idrar damlaması gibi özrü bulunan kimse, her namaz vakti girdiğinde bir abdest alır ve o vakit çıkana kadar dilediği kadar namaz kılabilir.',
        ],
      },
    ],
  },
  {
    id: 'namaz',
    title: '3. Namaz İlmihali (Adım Adım Öğrenme)',
    shortTitle: 'Namaz Rehberi',
    subtitle: 'Namazın 12 farzı, adım adım kılınışı, rekat tabloları, sehiv secdesi, seferi ve kaza namazları',
    emoji: '🕌',
    lessons: [
      {
        id: 'namaz-12-farz',
        title: 'Namazın 12 Farzı (6 Şartı + 6 Rükünü)',
        summary:
          'Namaz dinin direğidir; akıllı ve ergenlik çağına gelmiş her Müslümana günde beş vakit farzdır. Namazın geçerli olması için 6 dış ve 6 iç farzın eksiksiz yerine getirilmesi gerekir.',
        keyRule:
          'Dışındaki 6 Farz (Şartlar): Hadesten taharet, Necasetten taharet, Setr-i avret, İstikbal-i kıble, Vakit, Niyet. • İçindeki 6 Farz (Rükünler): İftitah tekbiri, Kıyam, Kıraat, Rükû, Secde, Kâde-i ahîre.',
        points: [
          'Setr-i Avret (Örtünme): Erkeklerde göbekten diz kapağı altına kadar (diz kapağı dâhil); kadınlarda el, yüz ve ayaklar hariç bütün vücudun bol ve iç göstermeyen elbise ile örtülmesidir.',
          'İftitah Tekbiri: Namaza ayakta ve kıbleye dönerek “Allahu Ekber” diyerek başlamaktır.',
          'Kıraat: Farz namazların ilk 2 rekâtında, sünnet ve vitir namazlarının ise her rekâtında Fâtiha ve en az 3 kısa ayet veya 1 uzun ayet (zamm-ı sure) okunur.',
          'Tâdil-i Erkân: Rükû, kavme (rükûdan doğrulma), secde ve celse (iki secde arası oturma) sırasında acele etmeden en az bir “Sübhânellah” diyecek kadar dingin durmaktır.',
        ],
      },
      {
        id: 'namaz-adim-adim',
        title: 'Adım Adım Namaz Nasıl Kılınır? (Örnek: 2 Rekât Sabah Namazı)',
        summary:
          'Namaz kılmaya yeni başlayanlar için en temel rehber: her hareketin ve okunan duanın tam sırası.',
        steps: [
          '1. Niyet: Kıbleye dönülür, “Niyet ettim Allah rızası için bugünkü sabah namazının sünnetini (veya farzını) kılmaya” denir.',
          '2. İftitah Tekbiri: “Allahu Ekber” diyerek eller kaldırılır (Erkekler başparmakları kulak yumuşağına değecek şekilde kaldırıp göbek altında bağlar; kadınlar omuz hizasına kaldırıp göğüs üzerinde bağlar).',
          '3. Kıyam & Kıraat (1. Rekât): Sırasıyla Sübhâneke → Eûzü-Besmele → Fâtiha Suresi → Zamm-ı Sure (ör. Kevser veya İhlâs) okunur.',
          '4. Rükû: “Allahu Ekber” diyerek eğilinir, eller dizlere konur ve 3 defa “Sübhâne Rabbiye’l-azîm” denir. Doğrulurken “Semiallâhü limen hamideh”, tam dikilince “Rabbenâ leke’l-hamd” denir.',
          '5. Secde (2 kez): “Allahu Ekber” diyerek önce dizler, sonra eller, sonra burun ve alın yere konur. 3 defa “Sübhâne Rabbiye’l-a‘lâ” denir. “Allahu Ekber” diyerek oturulur, kısa bir duraksamadan sonra tekrar “Allahu Ekber” ile 2. secdeye gidilir ve 3 defa “Sübhâne Rabbiye’l-a‘lâ” denir.',
          '6. 2. Rekât: “Allahu Ekber” diyerek ayağa kalkılır. Besmele → Fâtiha → Zamm-ı Sure okunur; aynı şekilde rükû ve iki secde yapılır.',
          '7. Oturuş (Kâde-i Ahîre): 2. secdeden sonra oturulur; sırasıyla Ettehiyyâtü → Allâhümme Salli → Allâhümme Bârik → Rabbenâ Âtinâ ve Rabbenâğfirlî duaları okunur.',
          '8. Selam: Önce sağ omuza bakarak “Es-selâmü aleyküm ve rahmetullâh”, sonra sol omuza bakarak “Es-selâmü aleyküm ve rahmetullâh” denilerek namaz tamamlanır.',
        ],
        points: [
          '3 ve 4 Rekâtlı Farz Namazlarda: 2. rekât oturuşunda sadece Ettehiyyâtü okunup 3. rekâta kalkılır. 3. ve 4. rekâtlarda sadece Besmele + Fâtiha okunur (zamm-ı sure okunmaz).',
          'Kadınlar rükûda erkeklere göre daha az eğilir, secdede kollarını ve vücudunu toplu tutar, oturuşta ayaklarını sağ tarafa çıkararak (teverrük) otururlar.',
          'Namazdan sonra “Allâhümme entesselâmü ve minkesselâm...” denir, Âyetel Kürsî okunur ve 33 Sübhânellah, 33 Elhamdülillah, 33 Allahu Ekber tesbihatı yapılıp dua edilir.',
        ],
      },
      {
        id: 'namaz-bozan-sehiv',
        title: 'Namazı Bozan Haller, Sehiv Secdesi, Seferi ve Kaza Namazı',
        summary:
          'Namazda yanılma olduğunda ne yapılır, yolculukta namaz nasıl kısalır ve geçmiş namazlar nasıl kaza edilir?',
        keyRule:
          'Sehiv Secdesi: Namazın bir vacibi unutularak terk edilir veya bir farzı/vacibi geciktirilirse, son oturuşta Ettehiyyâtü okunduktan sonra sadece sağa selam verilip iki kez secde yapılır, tekrar oturulup Ettehiyyâtü + Salli-Bârik + Rabbenâ okunup iki tarafa selam verilir.',
        points: [
          'Namazı Bozan Başlıca Haller: Konuşmak (yanlışlıkla bile olsa), yemek-içmek, namazla ilgisi olmayan bir işi peş peşe yapmak (amel-i kesîr), kıbleden göğsü çevirmek, abdestin bozulması, kendisinin ve yanındakinin duyacağı kadar gülmek, avret yerinin bir rükün süresi açık kalması.',
          'Seferi (Yolculuk) Namazı: En az 90 km uzaklığa 15 günden az kalmak niyetiyle giden yolcu; 4 rekâtlı farzları (öğle, ikindi, yatsı) 2 rekât olarak kılar. Sabah (2), akşam (3) ve vitir (3) kısalmaz.',
          'Kaza Namazı: Vaktinde kılınamayan farz namazlar ve vitir namazı mutlaka kaza edilmelidir. Sünnet namazların kazası olmaz (yalnızca sabah namazı o gün öğle vaktinden önce kaza edilirse sünnetiyle birlikte kılınır).',
          'Kerahat Vakitleri: Güneş doğarken (~45 dk), güneş tam tepedeyken (öğleden ~45 dk önce) ve güneş batarken (~45 dk önce) nafile ve kaza namazı kılınmaz (sadece o günün ikindi farzı güneş batmadan yetiştirilebilir).',
          'Tilavet Secdesi: Kur’an’daki 14 secde ayetinden birini okuyan veya dinleyen kimse kıbleye dönüp ellerini kaldırmadan “Allahu Ekber” diyerek tek bir secde yapar, 3 kez “Sübhâne Rabbiye’l-a‘lâ” der ve kalkarken “Gufrâneke Rabbenâ ve ileyke’l-masîr” okur.',
        ],
        qa: [
          {
            question: 'Namazda kaçıncı rekâtta olduğumu karıştırırsam ne yapmalıyım?',
            answer:
              'İlk defa oluyorsa namazı yeniden kılmak evlâdır. Sık oluyorsa kalbinin ağır bastığı rekâta göre hareket eder; tereddüt sürerse az olanı (ör. 3 mü 4 mü diye karıştırdıysa 3’ü) esas alır, 3. rekâtta oturup 4. rekâtı tamamlar ve sonunda sehiv secdesi yapar.',
          },
          {
            question: 'İmama sonradan yetişen (mesbuk) kişi namazını nasıl tamamlar?',
            answer:
              'İmam rükûdayken yetişirse o rekâta yetişmiş sayılır. İmam selam verdiğinde selam vermeden “Allahu Ekber” diyerek kalkar ve kaçırdığı rekâtları kıraat sırasıyla tamamlayıp selam verir.',
          },
        ],
      },
    ],
  },
  {
    id: 'oruc',
    title: '4. Oruç ve Ramazan İlmihali',
    shortTitle: 'Oruç & Ramazan',
    subtitle: 'Orucun farzları, niyet, orucu bozan ve bozmayan durumlar, kaza-kefaret, fidye ve fitre',
    emoji: '🌒',
    lessons: [
      {
        id: 'oruc-esaslar',
        title: 'Orucun Farzları, Niyet ve Sahur-İftar Adabı',
        summary:
          'Ramazan orucu, akıllı, ergenlik çağına ulaşmış ve sağlıklı her Müslümana farzdır. İmsak vaktinden güneş batıncaya (akşam ezanına) kadar yemeden, içmeden ve cinsel ilişkiden uzak durmaktır.',
        keyRule:
          'Orucun 3 Temel Şartı/Rüknü: 1) Niyet etmek, 2) İmsak ile iftar arasındaki vakti bilmek, 3) Orucu bozan şeylerden sakınmak.',
        points: [
          'Niyet Vakti: Ramazan orucuna akşam ezanından ertesi gün kuşluk vaktine (dahve-i kübrâ — öğleden yaklaşık 1 saat öncesine) kadar (bir şey yiyip içmemiş olmak şartıyla) niyet edilebilir. Sahura kalkmak zaten fiilî niyettir.',
          'Kaza, adak ve kefaret oruçlarına ise mutlaka imsaktan önce (geceden) niyet edilmelidir.',
          'Sahura kalkmak büyük sünnet ve berekettir; iftarı vakit girince geciktirmeden hurma veya su ile açıp iftar duası okumak sünnettir.',
          'Nafile Oruçlar: Pazartesi-Perşembe günleri, her hicrî ayın 13-14-15. günleri (Eyyâm-ı Bîz), Şevval ayında 6 gün, Zilhicce’nin 9. günü (Arefe) ve Muharrem’in 9-10 veya 10-11. günleri (Aşure) oruç tutmak çok faziletlidir. Ramazan Bayramının 1. günü ile Kurban Bayramının 4 günü oruç tutmak tahrimen mekruhtur.',
        ],
      },
      {
        id: 'oruc-bozan-bozmayan',
        title: 'Orucu Bozan ve Bozmayan Durumlar (Diyanet Fetvalarıyla)',
        summary:
          'Günlük hayatta en çok merak edilen “Oruç bozulur mu?” sorularının net ve sahih cevapları.',
        points: [
          'Orucu Bozmayan Durumlar: Unutarak yemek veya içmek (hatırlayınca hemen ağzı temizleyip oruca devam edilir), diş fırçalamak (su/macun yutmadan), kan aldırmak veya kan vermek, göz damlası, astım spreyi, besleyici olmayan iğne/aşı, yıkanmak/duş almak (su yutmadan), koku sürünmek, kendi isteği dışında az miktarda kusmak.',
          'Yalnızca Kaza Gerektiren (Güne Gün) Haller: Abdest alırken boğaza yanlışlıkla su kaçması, besleyici serum/iğne yaptırmak, imsak vakti girdiği hâlde henüz girmedi sanarak yemek, güneş batmadan battı sanarak iftar etmek, kendi isteğiyle ağız dolusu kusmak.',
          'Hem Kaza Hem Kefaret (60+1 Gün) Gerektiren Haller: Ramazan orucunu hiçbir geçerli mazeret yokken bilerek ve kasten yemek, içmek veya cinsel ilişkide bulunmak.',
          'Fidye: İyileşme ümidi olmayan kronik yaşlılar veya ağır hastalar tutamadıkları her gün için bir fakiri sabah-akşam doyuracak kadar (fitre miktarı) fidye verirler. Geçici hasta ve yolcular ise iyileşince/dönünce gününe gün kaza ederler.',
          'Fitre (Fıtır Sadakası): Ramazan bayramına ulaşan ve temel ihtiyaçları dışında nisap miktarı mala sahip her Müslümanın kendisi ve bakmakla yükümlü olduğu küçük çocukları adına vermesi vacip olan sadakadır.',
        ],
      },
    ],
  },
  {
    id: 'zekat',
    title: '5. Zekât, Sadaka ve İnfak İlmihali',
    shortTitle: 'Zekât & Sadaka',
    subtitle: 'Zekât kimlere farzdır, nisap miktarı (80,18 gr altın), %2,5 hesabı ve zekât verilecek 8 sınıf',
    emoji: '🤝',
    lessons: [
      {
        id: 'zekat-sartlari',
        title: 'Zekâtın Farz Olma Şartları ve Nisap Miktarı',
        summary:
          'Zekât, İslam’ın beş şartından biri olan malî ibadettir; malı temizler, bereketlendirir ve toplumsal dayanışmayı sağlar.',
        keyRule:
          'Zekât Oranı: Temel ihtiyaçlar ve borçlar çıkarıldıktan sonra elinde en az 80,18 gram altın (veya bu değerde para / ticaret malı) bulunan ve bunun üzerinden 1 kamerî yıl (354 gün) geçen Müslüman, malının kırkta birini (%2,5) zekât olarak verir.',
        points: [
          'Zekâta Tabi Mallar: Altın, gümüş, nakit para, banka mevduatı, döviz, ticaret malları, hisse senetlerinin ticaret kısmı, kira getirisi biriken paralar ve belli nisaba ulaşan tarım ürünleri (öşür) ile sürü hayvanları.',
          'Zekâta Tabi Olmayan Temel İhtiyaçlar: Oturulan ev, ev eşyaları, binek araç, meslek aletleri ve giysiler zekâta tabi değildir.',
          'Borçlar: Vadesi gelmiş veya ödenecek borçlar, zekâta tabi varlıklardan düşülür; kalan kısım nisap miktarına ulaşıyorsa %2,5 zekât verilir.',
          'Zekât Verilecek 8 Sınıf (Tevbe 60): Fakirler, miskinler (hiçbir şeyi olmayanlar), zekât memurları, kalpleri İslam’a ısındırılacaklar, kölelikten kurtulacaklar, borçlular, Allah yolunda olanlar (ilim talebeleri/hizmet ehli) ve yolda kalmışlar.',
          'Zekât Verilemeyecek Kimseler: Anne, baba, dede, nine (usûl); çocuk, torun (fürû); eş (karı-koca birbirine); dinen zengin (nisap sahibi) kimseler. Ancak ihtiyaç sahibi kardeş, amca, hala, dayı, teyze ve yeğenlere zekât vermek çok daha faziletlidir!',
        ],
      },
    ],
  },
  {
    id: 'hac-kurban',
    title: '6. Hac, Umre ve Kurban İlmihali',
    shortTitle: 'Hac & Kurban',
    subtitle: 'Haccın farz ve vacipleri, Umre yapılışı, Kurban kesim şartları, Akika ve Adak',
    emoji: '🕋',
    lessons: [
      {
        id: 'hac-umre-esaslar',
        title: 'Hac ve Umre Rehberi',
        summary:
          'Hac, akıllı, ergen, sağlıklı, yol güvenliği olan ve temel ihtiyaçları dışında hacca gidip dönmeye yetecek maddi imkânı bulunan her Müslümana ömründe bir kez farzdır.',
        keyRule:
          'Haccın 3 Farzı: 1) İhrama girmek (niyet + telbiye), 2) Arafat’ta vakfe yapmak (Arefe günü öğleden bayram sabahına kadar), 3) Ziyaret (İfâda) Tavafı yapmak.',
        points: [
          'Haccın Vacipleri: Safâ ile Merve arasında 7 şavt Sa‘y yapmak, Müzdelife vakfesi, Mina’da şeytan taşlamak, saç tıraşı olup ihramdan çıkmak ve Mekke dışından gelenler için Veda Tavafı yapmak.',
          'Haccın 3 Çeşidi: İfrad Haccı (sadece hac), Temettu Haccı (önce umre yapıp ihramdan çıkılır, sonra yeniden hacca ihrama girilir — Türkiye’den gidenlerin çoğu bunu yapar), Kıran Haccı (tek ihramla hem umre hem hac).',
          'Umre (Sünnet-i Müekkede): İhrama girmek (farz) → Kâbe’yi 7 şavt tavaf etmek (farz) → Safâ ile Merve arasında Sa‘y yapmak (vacip) → Tıraş olup ihramdan çıkmak (vacip).',
          'İhram Yasakları: Güzel koku sürünmek, tıraş olmak, tırnak kesmek, erkekler için dikişli elbise giymek ve başı örtmek, avlanmak, kavga ve kötü söz söylemek, cinsel ilişki.',
        ],
      },
      {
        id: 'kurban-adak',
        title: 'Kurban, Akika ve Adak Hükümleri',
        summary:
          'Kurban, Allah’a yakınlaşmak ve şükür niyetiyle Kurban Bayramı günlerinde usulüne uygun hayvan kesmektir.',
        keyRule:
          'Kurban; nisap miktarı (80,18 gr altın değerinde) malı olan akıllı, ergen ve mukim Müslümanların yerine getirdiği vacip / kuvvetli sünnet olan önemli bir mali ibadettir.',
        points: [
          'Kurbanlık Hayvanlar ve Yaş Şartı: Koyun ve keçi 1 yaşını doldurmuş (koyun 6 aylık olup 1 yaşındaymış gibi gösterişliyse caizdir, 1 kişi adına); sığır/manda 2 yaşını, deve 5 yaşını doldurmuş olmalıdır (en fazla 7 kişi ortak olabilir).',
          'Kesim Vakti: Bayramın 1. günü bayram namazından sonra başlar, 3. günü akşam ezanından önce sona erer.',
          'Kurban Eti Paylaşımı: Sünnet olan üçe bölmektir: 1/3 fakirlere, 1/3 komşu ve akrabaya, 1/3 ev halkına ayrılır. Etin ve derinin satılması caiz değildir.',
          'Adak Kurbanı: Allah rızası için adanan kurbanın etinden adak sahibi, eşi, anne-babası, dede-ninesi ve çocuk-torunları yiyemez; tamamı fakirlere dağıtılır.',
          'Akika Kurbanı: Yeni doğan çocuk için Allah’a şükür niyetiyle kesilen müstehap kurbandır (etinden herkes yiyebilir).',
        ],
      },
    ],
  },
  {
    id: 'farzlar-32-54',
    title: '7. 32 Farz ve 54 Farz (Ezber & Kontrol Listesi)',
    shortTitle: '32 & 54 Farz',
    subtitle: 'Her Müslümanın bilmesi ve yaşaması gereken 32 Farz ile 54 Farzın tamamı',
    emoji: '📜',
    lessons: [
      {
        id: 'farzlar-ozet',
        title: '32 Farz ve 54 Farz Neden Önemlidir?',
        summary:
          'İslam âlimleri, dinin inanç ve ibadet esaslarını kolayca ezberlemek için “32 Farz”ı; günlük hayat, kalp temizliği ve ahlâkî sorumlulukları unutmamak için de “54 Farz”ı bir araya getirmişlerdir.',
        points: [
          '32 Farz = İmanın 6 şartı + İslam’ın 5 şartı + Abdestin 4 farzı + Guslün 3 farzı + Teyemmümün 2 farzı + Namazın 12 farzı (6 dış + 6 iç) = Toplam 32 Farz.',
          '54 Farz = Tevhid, helal rızık, kul hakkından sakınma, anne-baba hakkı, dili ve kalbi koruma gibi hayatın tamamını kuşatan 54 temel sorumluluk.',
          'Aşağıdaki tam listeyi okuyarak bilmediklerinizi işaretleyip kolayca ezberleyebilirsiniz.',
        ],
      },
    ],
  },
  {
    id: 'ahlak-hayat',
    title: '8. İslam Ahlakı, Aile, Helal-Haram ve Günlük Edep',
    shortTitle: 'Ahlak & Hayat',
    subtitle: 'Kul hakkı, anne-baba hakkı, ticaret ahlakı, büyük günahlardan sakınma ve günlük adap',
    emoji: '🌿',
    lessons: [
      {
        id: 'ahlak-haklar',
        title: 'Kul Hakkı, Anne-Baba, Aile ve Komşu Hakları',
        summary:
          'İslam yalnızca ibadetlerden ibaret değildir; Peygamber Efendimiz (s.a.v.) “Ben ancak güzel ahlakı tamamlamak için gönderildim” buyurmuştur.',
        keyRule:
          'Kul Hakkı: Allah, kendi hakkıyla ilgili günahları tövbe ile dilerse affeder; ancak kul hakkını hak sahibi helal etmedikçe affetmez. Maddi haklar ödenmeli, manevi haklarda helallik alınmalıdır.',
        points: [
          'Anne-Baba Hakkı: Kur’an’da Allah’a kulluktan hemen sonra anne-babaya iyilik emredilir; onlara “öf” bile dememek, şefkatle davranmak ve hayır dualarını almak en büyük faziletlerdendir.',
          'Aile ve Eş Hakları: Evlilik sevgi, merhamet ve güven (meveddet ve rahmet) üzerinedir. Eşlerin birbirine güzel sözlü, sabırlı, adil ve sadık olması; çocuklara iman, namaz ve güzel ahlak eğitimi vermesi temel görevdir.',
          'Komşu ve Akraba Hakkı: “Komşusu açken tok yatan bizden değildir.” Akraba bağlarını gözetmek (sıla-i rahim) ömrü ve rızkı bereketlendirir.',
          'Ticaret ve Kazanç Ahlakı: Ölçü ve tartıda hile yapmamak, malın kusurunu gizlememek, faizden, rüşvetten, kumardan ve yalan yeminden kesinlikle uzak durmak farzdır.',
        ],
      },
      {
        id: 'ahlak-buyuk-gunahlar',
        title: 'Sakınılması Gereken Büyük Günahlar ve Tövbe Adabı',
        summary:
          'Mümin, kalbini ve amelini koruyan kimsedir; hata ettiğinde ise asla ümitsizliğe kapılmadan samimi tövbe ile Rabbine döner.',
        points: [
          'Başlıca Büyük Günahlar: Allah’a şirk koşmak, haksız yere cana kıymak, anne-babaya isyan etmek, faiz yemek, yetim malı yemek, zina, içki ve kumar, yalan şahitlik, iftira, gıybet (arkadan çekiştirme), kibir ve haset.',
          'Samimi Tövbe (Tevbe-i Nasûh) 3 Şartı: 1) İşlenen günahtan kalben pişmanlık duymak, 2) O günahı derhâl terk etmek, 3) Bir daha dönmemeye kesin karar vermek (kul hakkı varsa helalleşmek).',
          'Günlük Sünnet Edepleri: Her hayırlı işe Besmele ile başlamak, sağ elle yemek-içmek ve sonunda elhamdülillah demek, karşılaştığında “Es-selâmü aleyküm” diye selam vermek, aksırınca “Elhamdülillah” demek, temizliğe ve güler yüze özen göstermek.',
        ],
      },
    ],
  },
  {
    id: 'siyer-peygamberler',
    title: '9. Peygamberimiz Hz. Muhammed (s.a.v.) ve 25 Peygamber',
    shortTitle: 'Siyer & Nebiler',
    subtitle: 'Âlemlere rahmet Hz. Muhammed’in (s.a.v.) hayat kronolojisi ve Kur’an’da adı geçen 25 Peygamber',
    emoji: '✨',
    lessons: [
      {
        id: 'siyer-ozet',
        title: 'Peygamber Efendimizin (s.a.v.) Hayatı (Kısa Siyer Kronolojisi)',
        summary:
          'Sevgili Peygamberimiz Hz. Muhammed Mustafa’yı (s.a.v.) tanımak, O’nu sevmek ve güzel sünnetini hayatımıza taşımak her Müslümanın en tatlı vazifesidir.',
        keyRule:
          'Doğumu: 571 yılında Mekke’de (Rebîülevvel ayının 12. gecesi). Babası: Abdullah, Annesi: Âmine, Dedesi: Abdülmuttalib, Amcası: Ebû Tâlib, Sütannesi: Halîme Hatun.',
        points: [
          'Gençliği (Muhammedü’l-Emîn): Çocukluğundan itibaren hiç yalan söylemediği, emanete riayet ettiği ve dürüstlüğüyle tanındığı için Mekkeliler ona “El-Emîn” (Güvenilir Muhammed) dediler.',
          'Evliliği (595): 25 yaşındayken Hz. Hatice (r.a.) validemizle evlendi. Çocukları: Kâsım, Zeyneb, Rukıyye, Ümmü Külsûm, Fâtıma, Abdullah ve Mâriye validemizden İbrâhîm.',
          'İlk Vahiy (610): 40 yaşındayken Ramazan ayında Hira Mağarası’nda Cebrâîl (a.s.) aracılığıyla Alak Suresinin ilk 5 ayeti (“Oku!”) indirildi.',
          'İsrâ ve Mi‘râc (621): Bir gecede Mescid-i Harâm’dan Mescid-i Aksâ’ya, oradan yüce makamlara yükseltildi; 5 vakit namaz ve Bakara Suresinin son 2 ayeti (Âmenerrasûlü) hediye edildi.',
          'Hicret (622): Mekke’den Medine’ye hicret edildi; İslam tarihinin Hicrî Takvim başlangıcı oldu ve Mescid-i Nebevî inşa edildi.',
          'Mekke’nin Fethi (630) & Veda Hutbesi (632): 630’da Mekke kansız fethedildi, Kâbe putlardan temizlendi. 632’de 100 binden fazla sahabiye insan hakları, eşitlik, emanet ve Kur’an-Sünnet vurgulu Veda Hutbesini irad etti.',
          'Vefatı (8 Haziran 632): 63 yaşındayken Medine’de Rabbine kavuştu; kabr-i şerifi Mescid-i Nebevî’deki Ravza-i Mutahhara’dadır.',
        ],
      },
    ],
  },
];
