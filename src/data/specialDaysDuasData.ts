// İslam'ın Bütün Mübarek Günleri (Cuma, Bayramlar, Kandiller, Ramazan, Arefe, Aşure) ve Sevdiklerim İçin
// Her Gönderimde Farklı Dua Sunan 120 Benzersiz, Tekrarsız Dua Havuzu

export type LovedOccasionGroup = 'special_days' | 'loved_ones';

export interface OccasionPrayerVariant {
  id: string;
  tag: string;
  /** {NAME} yer tutucusu varsa seçilen kişinin adı veya genel hitap ile doldurulur */
  text: string;
}

export interface LovedOccasionCategory {
  id: string;
  group: LovedOccasionGroup;
  emoji: string;
  label: string;
  shortLabel: string;
  defaultGreeting: string;
  refTitle: string;
  refText: string;
  prayers: OccasionPrayerVariant[];
}

export const SPECIAL_DAYS_AND_LOVED_CATEGORIES: LovedOccasionCategory[] = [
  // =========================================================================
  // 1. MÜBAREK GÜNLER: CUMA, BAYRAMLAR, KANDİLLER VE ÖZEL GÜNLER (12 KATEGORİ)
  // =========================================================================
  {
    id: 'cuma',
    group: 'special_days',
    emoji: '🕌',
    label: 'Cuma Mesajı Duası',
    shortLabel: 'Cuma Mesajı',
    defaultGreeting: 'Kıymetli Kardeşim',
    refTitle: 'Müslim, Cum‘a, 18 & Buhârî, Cum‘a, 37',
    refText: '“Üzerine güneş doğan en hayırlı gün Cuma günüdür. O günde öyle bir an vardır ki, mümin kul Allah’tan hayır dilerse Allah ona mutlaka verir.”',
    prayers: [
      {
        id: 'cuma-1',
        tag: 'Rahmet & Bereket',
        text: 'Hayırlı Cumalar {NAME}. Rabbim bu mübarek Cuma gününün hürmetine gönlünüze ferahlık, hanenize huzur ve bereket, ömrünüze sağlık ve afiyet nasip eylesin. Dualarınız kabul, Cumanız mübarek olsun. Âmin.',
      },
      {
        id: 'cuma-2',
        tag: 'İcabet Saati',
        text: 'Selam ve dua ile {NAME}. Cuma’nın duaların geri çevrilmediği o mübarek vaktinde, Rabbim kalbinizden geçen tüm hayırlı niyetleri kabul buyursun; darlıklarınızı genişliğe, üzüntülerinizi sevince çevirsin. Hayırlı Cumalar. Âmin.',
      },
      {
        id: 'cuma-3',
        tag: 'Salavat & Şefaat',
        text: 'Cumanız mübarek olsun {NAME}. Bugün Peygamber Efendimize (s.a.v.) gönderdiğimiz salavatlar hürmetine Allah’ım bizleri şefaatine nail eylesin; yüzümüzü ak, gönlümüzü pak, iki cihanımızı mamur kılsın. Âmin.',
      },
      {
        id: 'cuma-4',
        tag: 'Mağfiret & Arınma',
        text: 'Hayırlı, nurlu Cumalar {NAME}. Rahmeti gazabını aşan Rabbimiz, bu güzel günde bilerek ya da bilmeyerek işlediğimiz bütün günahlarımızı bağışlasın; bizleri sevdiği ve razı olduğu kullarının arasına katsın. Âmin.',
      },
      {
        id: 'cuma-5',
        tag: 'Helal Rızık & Kolaylık',
        text: 'Cumanız hayırlara vesile olsun {NAME}. Allah’ım işlerinize kolaylık, kazancınıza helal ve bereketli rızık, adımlarınıza doğruluk nasip etsin; kapınızdan kederi uzak, huzuru daim eylesin. Âmin.',
      },
      {
        id: 'cuma-6',
        tag: 'Şifa & Afiyet',
        text: 'Hayırlı Cumalar {NAME}. Şâfî olan Rabbimiz, bu mübarek gün hürmetine dertlilerimize deva, hastalarımıza acil şifa, yüreği daralanlara sonsuz inşirah ihsan eylesin. Sevdiklerinizle sağlıklı ve huzurlu nice Cumalara. Âmin.',
      },
      {
        id: 'cuma-7',
        tag: 'Aile & Muhabbet',
        text: 'Mübarek Cuma gününüz kutlu olsun {NAME}. Rabbim yuvanızda sevgiyi, saygıyı ve muhabbeti artırsın; sofranızdan bereketi, dilinizden şükrü, kalbinizden iman nurunu eksik etmesin. Âmin.',
      },
      {
        id: 'cuma-8',
        tag: 'Hayırlı Kapılar',
        text: 'Cumanız mübarek olsun {NAME}. Allah’ım bugün size ummadığınız yerden hayırlı kapılar açsın; sizi iyi insanlarla, güzel haberlerle ve hayırlı vesilelerle karşılaştırsın. Hayırlı Cumalar. Âmin.',
      },
      {
        id: 'cuma-9',
        tag: 'Korunma & Selamet',
        text: 'Hayırlı Cumalar {NAME}. Rabbim sizi ve tüm sevdiklerinizi görünür görünmez kazalardan, belalardan, kem gözlerden ve her türlü şerden muhafaza buyursun; ömrünüzü selametle bereketlendirsin. Âmin.',
      },
      {
        id: 'cuma-10',
        tag: 'İman & Sekinet',
        text: 'Nurlu Cumalar {NAME}. Yüce Mevla kalplerimize Kur’an’ın nurunu, gönüllerimize sarsılmaz bir sekinet ve huzur indirsin; bizleri daima sırat-ı müstakim üzere sabit kılsın. Âmin.',
      },
      {
        id: 'cuma-11',
        tag: 'Şükür & Hamd',
        text: 'Cumanız mübarek olsun {NAME}. Rabbim bize verdiği sayısız nimete hakkıyla şükretmeyi nasip etsin; eksikliğimizi rahmetiyle tamamlasın, bugünümüzü dünümüzden, yarınımızı bugünümüzden hayırlı eylesin. Âmin.',
      },
      {
        id: 'cuma-12',
        tag: 'Ümmet & Kardeşlik',
        text: 'Hayırlı Cumalar {NAME}. Bu mübarek günün feyziyle Rabbim kalplerimizi birleştirsin, mazlumlara ferahlık, İslam âlemine birlik ve esenlik, hanenize de sonsuz saadet nasip eylesin. Âmin.',
      },
    ],
  },
  {
    id: 'ramazan-bayrami',
    group: 'special_days',
    emoji: '🌙',
    label: 'Ramazan Bayramı Duası',
    shortLabel: 'Ramazan Bayramı',
    defaultGreeting: 'Değerli Kardeşim',
    refTitle: 'Buhârî, Savm, 9 & İbn Mâce, Sıyâm, 68',
    refText: 'Bayram günü, rahmet ve mağfiretin tecelli ettiği, kalplerin sevgi ve bağışlanma ile buluştuğu sevinç günüdür.',
    prayers: [
      {
        id: 'rb-1',
        tag: 'Tebrik & Kabul',
        text: 'Ramazan Bayramınız mübarek olsun {NAME}. Rabbim bir ay boyunca tuttuğumuz oruçları, kıldığımız namazları ve yaptığımız tüm hayırları dergâh-ı izzetinde kabul buyursun; sevdiklerinizle sağlık ve huzur dolu nice bayramlara eriştirsin. Âmin.',
      },
      {
        id: 'rb-2',
        tag: 'Huzur & Bereket',
        text: 'Hayırlı bayramlar {NAME}. Ramazan’ın rahmet ve bereketi bayram sabahıyla birlikte hanenize daim olsun; gönlünüzden neşe, sofranızdan bereket, ömrünüzden sağlık hiç eksilmesin. Âmin.',
      },
      {
        id: 'rb-3',
        tag: 'Kardeşlik & Vuslat',
        text: 'Bayramınız kutlu olsun {NAME}. Rabbim bu güzel bayramı dargınlıkların son bulmasına, sevgilerin tazelenmesine ve kalplerin muhabbetle kucaklaşmasına vesile kılsın. İyi bayramlar. Âmin.',
      },
      {
        id: 'rb-4',
        tag: 'Mağfiret Sevinci',
        text: 'Ramazan Bayramınız hayırlara vesile olsun {NAME}. Allah’ım Ramazan ayından bağışlanmış kullar olarak çıkmayı, bayram sevincini hem bu dünyada hem de ahirette doyasıya yaşamayı hepimize nasip eylesin. Âmin.',
      },
      {
        id: 'rb-5',
        tag: 'Aile Saadeti',
        text: 'Sevdiklerinizle bir arada, sağlık ve afiyetle geçecek mübarek bir Ramazan Bayramı dilerim {NAME}. Rabbim yuvanızı her daim bayram neşesiyle aydınlatsın, yüzünüzden tebessümü eksik etmesin. Âmin.',
      },
      {
        id: 'rb-6',
        tag: 'Duaların Kabulü',
        text: 'Hayırlı, bereketli bayramlar {NAME}. Bayram sabahının nuruyla Rabbim bütün hayırlı dualarınızı kabul etsin, beklediğiniz güzel haberleri en kısa zamanda size ulaştırsın. Âmin.',
      },
      {
        id: 'rb-7',
        tag: 'Şifa & Esenlik',
        text: 'Ramazan Bayramınız mübarek olsun {NAME}. Allah’ım bu bayramda tüm hastalarımıza şifa, dertlilerimize deva, evlerimize sükûnet ve İslam âlemine barış ve selamet ihsan eylesin. Âmin.',
      },
      {
        id: 'rb-8',
        tag: 'Nice Bayramlara',
        text: 'Mübarek Ramazan Bayramınızı en kalbi duygularımla tebrik ederim {NAME}. Rabbim ağzımızın tadını, evimizin huzurunu daim kılsın; sevdiklerimizle birlikte nice Ramazanlara ve bayramlara kavuşturmayı nasip etsin. Âmin.',
      },
    ],
  },
  {
    id: 'kurban-bayrami',
    group: 'special_days',
    emoji: '🐑',
    label: 'Kurban Bayramı Duası',
    shortLabel: 'Kurban Bayramı',
    defaultGreeting: 'Kıymetli Kardeşim',
    refTitle: 'Hac Suresi, 37. Ayet',
    refText: '“Onların ne etleri ne de kanları Allah’a ulaşır; fakat O’na sadece sizin takvanız ulaşır.”',
    prayers: [
      {
        id: 'kb-1',
        tag: 'Takva & Kabul',
        text: 'Kurban Bayramınız mübarek olsun {NAME}. Rabbim keseceğimiz kurbanları, yapacağımız duaları ve paylaşacağımız tüm hayırları katında makbul eylesin; bizleri Hz. İbrahim’in teslimiyeti ve Hz. İsmail’in sadakatiyle rızıklandırsın. Âmin.',
      },
      {
        id: 'kb-2',
        tag: 'Paylaşma & Bereket',
        text: 'Hayırlı Kurban Bayramları {NAME}. Kurbanın paylaşma ve kardeşlik ruhu hanenize bereket, gönlünüze ferahlık getirsin; Rabbim sofralarımızı daim, muhabbetimizi kaim eylesin. Âmin.',
      },
      {
        id: 'kb-3',
        tag: 'Allah’a Yakınlık',
        text: 'Kurban Bayramınız kutlu olsun {NAME}. Kurban, Allah’a yakınlaşmak demektir; Rabbim bu mübarek bayramda bizleri rahmetine, rızasına ve sevgisine en yakın kullarından eylesin. Âmin.',
      },
      {
        id: 'kb-4',
        tag: 'Teşrik Tekbirleri',
        text: 'Mübarek Kurban Bayramınız hayırlara vesile olsun {NAME}. Teşrik tekbirlerinin yankılandığı bu kutlu günlerde Allah’ım tüm sıkıntılarınızı gidersin, evinize neşe, ömrünüze sağlık ve huzur versin. Âmin.',
      },
      {
        id: 'kb-5',
        tag: 'Hac & Kâbe Özlemi',
        text: 'Kurban Bayramınız mübarek olsun {NAME}. Rabbim Arafat’ta el açan hacıların duaları hürmetine bizleri de affına mazhar kılsın; cümlemize sağlıkla Kâbe-i Muazzama’yı ziyaret etmeyi nasip eylesin. Âmin.',
      },
      {
        id: 'kb-6',
        tag: 'Birlik & Kardeşlik',
        text: 'Hayırlı bayramlar {NAME}. Bu mübarek Kurban Bayramı’nın ailemize, sevdiklerimize ve tüm İslam âlemine birlik, esenlik, bolluk ve selamet getirmesini Yüce Allah’tan niyaz ederim. Âmin.',
      },
      {
        id: 'kb-7',
        tag: 'Şükür & Afiyet',
        text: 'Kurban Bayramınızı gönülden tebrik ederim {NAME}. Rabbim büyüklerimize hayırlı uzun ömürler, küçüklerimize güzel ahlak, yuvanıza da eksilmeyen bir bayram sevinci nasip etsin. Âmin.',
      },
      {
        id: 'kb-8',
        tag: 'Dualarda Buluşmak',
        text: 'Kurban Bayramınız mübarek olsun {NAME}. Gönlünüzden geçen her hayırlı muradınız kabul olsun; Rabbim sizi ve sevdiklerinizi her türlü beladan koruyup nice bayramlara sağlıkla ulaştırsın. Âmin.',
      },
    ],
  },
  {
    id: 'ramazan-serif',
    group: 'special_days',
    emoji: '✨',
    label: 'Ramazan-ı Şerif Duası',
    shortLabel: 'Ramazan-ı Şerif',
    defaultGreeting: 'Sevgili Kardeşim',
    refTitle: 'Buhârî, Savm, 5 & Bakara Suresi, 185',
    refText: '“Ramazan ayı geldiğinde cennet kapıları açılır, cehennem kapıları kapanır ve şeytanlar zincire vurulur.”',
    prayers: [
      {
        id: 'ram-1',
        tag: 'Hoş Geldin Ramazan',
        text: 'Hayırlı Ramazanlar {NAME}. On bir ayın sultanı Ramazan-ı Şerif hanenize rahmet, kalbinize huzur, sofranıza bereket getirsin. Rabbim bu mübarek ayı sağlıkla ve en güzel ibadetlerle ihya etmeyi nasip eylesin. Âmin.',
      },
      {
        id: 'ram-2',
        tag: 'Oruç & Sabır',
        text: 'Ramazan-ı Şerifiniz mübarek olsun {NAME}. Allah’ım tutacağımız oruçları, okuyacağımız hatimleri ve kılacağımız teravihleri kabul buyursun; bizleri Reyyân kapısından giren bahtiyar kullarından eylesin. Âmin.',
      },
      {
        id: 'ram-3',
        tag: 'İftar & Sahur Bereketi',
        text: 'Mübarek Ramazan ayınız kutlu olsun {NAME}. Sahurlarınız bereketli, iftarlarınız dualı, geceleriniz Kur’an nuruyla aydınlık olsun. Rabbim kalbinizdeki tüm güzel duaları kabul eylesin. Âmin.',
      },
      {
        id: 'ram-4',
        tag: 'Rahmet, Mağfiret, Kurtuluş',
        text: 'Hayırlı Ramazanlar {NAME}. Başı rahmet, ortası mağfiret, sonu cehennem azabından kurtuluş olan bu kutlu ayda Rabbim günahlarımızı bağışlasın, gönüllerimizi sevgi ve şefkatle doldursun. Âmin.',
      },
      {
        id: 'ram-5',
        tag: 'Kur’an Ayı',
        text: 'Ramazan ayınız mübarek olsun {NAME}. Kur’an-ı Kerim’in indirildiği bu şerefli ayda Rabbim kelamını okuyup anlamayı, hayatımıza rehber kılmayı ve şefaatine ermeyi hepimize nasip eylesin. Âmin.',
      },
      {
        id: 'ram-6',
        tag: 'Paylaşma & İnfak',
        text: 'Hayırlı ve bereketli Ramazanlar {NAME}. Rabbim bu ayda gönlümüzü cömert, elimizi açık, soframızı bereketli eylesin; yaptığımız her bir iyiliğin ecrini kat kat artırsın. Âmin.',
      },
      {
        id: 'ram-7',
        tag: 'Gönül Arınması',
        text: 'Hoş geldin ya Şehr-i Ramazan! {NAME}, Rabbim bu mübarek ayda nefsimizi terbiye etmeyi, kırgınlıkları onarmayı ve bayrama tertemiz bir kalple ulaşmayı cümlemize nasip buyursun. Âmin.',
      },
      {
        id: 'ram-8',
        tag: 'Sağlık & Kadir’e Ulaşma',
        text: 'Ramazan-ı Şerifiniz hayırlara vesile olsun {NAME}. Yüce Mevla sizleri ve tüm sevdiklerinizi sağlık ve afiyetle Kadir Gecesi’ne ve Ramazan Bayramı’na eriştirsin. Âmin.',
      },
    ],
  },
  {
    id: 'kadir-gecesi',
    group: 'special_days',
    emoji: '🌟',
    label: 'Kadir Gecesi Duası',
    shortLabel: 'Kadir Gecesi',
    defaultGreeting: 'Değerli Kardeşim',
    refTitle: 'Kadir Suresi, 1–5 & Tirmizî, Deavât, 84',
    refText: '“Kadir Gecesi bin aydan daha hayırlıdır.” — “Allah’ım! Sen çok affedicisin, affı seversin, beni de affet.”',
    prayers: [
      {
        id: 'kdr-1',
        tag: 'Bin Aydan Hayırlı',
        text: 'Kadir Geceniz mübarek olsun {NAME}. Bin aydan daha hayırlı bu kutlu gecede Rabbim ellerimizi boş çevirmesin; “Allah’ım Sen affedicisin, affı seversin, bizleri de affet” niyazıyla tüm günahlarımızı bağışlasın. Âmin.',
      },
      {
        id: 'kdr-2',
        tag: 'Meleklerin İnişi & Selam',
        text: 'Mübarek Kadir Geceniz hayırlara vesile olsun {NAME}. Cebrail (a.s.) ve meleklerin yeryüzüne indiği, tan yeri ağarana dek esenlik olan bu gecede Rabbim hanenize sonsuz selamet ve nur indirsin. Âmin.',
      },
      {
        id: 'kdr-3',
        tag: 'Hayırlı Kader',
        text: 'Kadir Geceniz kutlu olsun {NAME}. Yüce Allah bu mübarek gecenin hürmetine hakkınızda en hayırlı kaderi yazsın; ömrünüze sağlık, evinize huzur, ahiretinize sonsuz kurtuluş ihsan eylesin. Âmin.',
      },
      {
        id: 'kdr-4',
        tag: 'Kur’an’ın Nuru',
        text: 'Hayırlı Kadir Geceleri {NAME}. Kur’an-ı Kerim’in inmeye başladığı bu eşsiz gecede Rabbim kalplerimizi Kur’an’ın nuruyla aydınlatsın, dualarımızı makbul ve kabul olunmuş dualardan eylesin. Âmin.',
      },
      {
        id: 'kdr-5',
        tag: 'Gözyaşı & Tövbe',
        text: 'Kadir Geceniz mübarek olsun {NAME}. Bu gece rahmet kapıları sonuna kadar açıkken Rabbim tövbelerimizi kabul, dertlerimizi dermanlı, hastalarımızı şifalı, gönüllerimizi huzurlu eylesin. Âmin.',
      },
      {
        id: 'kdr-6',
        tag: 'Sekinet & Bereket',
        text: 'Mübarek Kadir Gecesi hürmetine {NAME}, Allah’ım kalbinizde saklı bütün hayırlı dilekleri gerçeğe dönüştürsün; sizi ve sevdiklerinizi daima koruyup esirgesin. Âmin.',
      },
      {
        id: 'kdr-7',
        tag: 'Ömürlük Ecir',
        text: 'Kadir Geceniz hayırlı ve bereketli olsun {NAME}. Rabbim bu tek gecede seksen üç yıllık bir ömre bedel hayır, sevap ve manevi yükseliş kazanmayı cümlemize nasip eylesin. Âmin.',
      },
      {
        id: 'kdr-8',
        tag: 'Bayrama Temiz Kalple',
        text: 'Kadir Geceniz mübarek olsun {NAME}. Yüce Mevla bu gecenin feyziyle tüm borçlulara eda, darda kalanlara genişlik, hanenize bereket ve sevdiklerinizle bayrama tertemiz ulaşmayı nasip etsin. Âmin.',
      },
    ],
  },
  {
    id: 'regaib-kandili',
    group: 'special_days',
    emoji: '🕯️',
    label: 'Regaib Kandili Duası',
    shortLabel: 'Regaib Kandili',
    defaultGreeting: 'Kıymetli Kardeşim',
    refTitle: 'Receb Ayı & Üç Ayların İlk Mübarek Gecesi',
    refText: '“Allah’ım! Receb ve Şaban aylarını bize mübarek kıl ve bizi Ramazan’a ulaştır.” (Taberânî)',
    prayers: [
      {
        id: 'reg-1',
        tag: 'Rahmet & İhsan',
        text: 'Regaib Kandiliniz mübarek olsun {NAME}. Rahmet, bereket ve mağfiret mevsiminin müjdecisi bu güzel gecede Rabbim kalbinize huzur, hanenize bereket, ömrünüze hayırlı kapılar açsın. Âmin.',
      },
      {
        id: 'reg-2',
        tag: 'Ramazan’a Ulaşma',
        text: 'Hayırlı kandiller {NAME}. Allah’ım Receb ve Şaban’ı hakkımızda mübarek kılsın, bizleri sağlık ve afiyetle Ramazan-ı Şerif’e ulaştırsın; bu gece ettiğimiz tüm duaları kabul buyursun. Âmin.',
      },
      {
        id: 'reg-3',
        tag: 'Gönül Ferahlığı',
        text: 'Regaib Kandiliniz hayırlara vesile olsun {NAME}. Regaib, Allah’ın bol ihsanına rağbet etmektir; Rabbim gönlünüzü en güzel nimetleriyle sevindirsin, sıkıntılarınızı giderip ferahlık versin. Âmin.',
      },
      {
        id: 'reg-4',
        tag: 'Mağfiret & Yenilenme',
        text: 'Mübarek Regaib Kandilinizi tebrik ederim {NAME}. Rabbim bu kutlu gecede geçmiş hatalarımızı affetsin, bizlere tertemiz bir sayfa, sağlam bir iman ve güzel bir ahlak nasip eylesin. Âmin.',
      },
      {
        id: 'reg-5',
        tag: 'Aile & Bereket',
        text: 'Regaib Kandiliniz nurlu ve bereketli olsun {NAME}. Allah’ım yuvanızdan sevgi ve huzuru, sofranızdan helal bereketi, yüreğinizden umudu hiçbir zaman eksik etmesin. Âmin.',
      },
      {
        id: 'reg-6',
        tag: 'Şifa & Korunma',
        text: 'Hayırlı Regaib Kandilleri {NAME}. Bu mübarek gecenin hürmetine Rabbim tüm hastalarımıza şifa, dertlilerimize deva, sevdiklerinize de sağlık ve esenlik ihsan eylesin. Âmin.',
      },
      {
        id: 'reg-7',
        tag: 'Kabul Olunmuş Dualar',
        text: 'Regaib Kandiliniz mübarek olsun {NAME}. Ellerinizin semaya, gönlünüzün Mevlâ’ya açıldığı bu gecede Rabbim bütün hayırlı muratlarınızı katında kabul ve makbul eylesin. Âmin.',
      },
    ],
  },
  {
    id: 'mirac-kandili',
    group: 'special_days',
    emoji: '🌌',
    label: 'Miraç Kandili Duası',
    shortLabel: 'Miraç Kandili',
    defaultGreeting: 'Değerli Kardeşim',
    refTitle: 'İsrâ Suresi, 1. Ayet & Bakara Suresi, 285–286',
    refText: 'Miraç gecesi, beş vakit namazın ve Âmenerrasûlü’nün ümmete hediye edildiği yüce yükseliş gecesidir.',
    prayers: [
      {
        id: 'mir-1',
        tag: 'Namaz & Yükseliş',
        text: 'Miraç Kandiliniz mübarek olsun {NAME}. Peygamber Efendimizin (s.a.v.) Rabbimize yükseldiği ve müminin miracı olan namazın hediye edildiği bu kutlu gecede Rabbim gönüllerimizi manevi yükselişle nurlandırsın. Âmin.',
      },
      {
        id: 'mir-2',
        tag: 'Âmenerrasûlü Bereketi',
        text: 'Hayırlı Miraç Kandilleri {NAME}. Bu gece ümmete müjdelenen Âmenerrasûlü’nün bereketiyle Rabbim taşıyamayacağımız yükleri omuzlarımızdan alsın, bizleri affetsin, bağışlasın ve merhametiyle kuşatsın. Âmin.',
      },
      {
        id: 'mir-3',
        tag: 'Mescid-i Aksâ & Esenlik',
        text: 'Miraç Kandiliniz hayırlara vesile olsun {NAME}. Mescid-i Harâm’dan Mescid-i Aksâ’ya uzanan bu kutlu yolculuğun hürmetine Rabbim İslam âlemine huzur, mazlumlara kurtuluş, hanenize bereket ihsan eylesin. Âmin.',
      },
      {
        id: 'mir-4',
        tag: 'Duaların Kabulü',
        text: 'Mübarek Miraç Geceniz kutlu olsun {NAME}. Sema kapılarının açıldığı bu gecede Rabbim kalbinizden geçen tüm samimi duaları kabul etsin; size ve sevdiklerinize iki cihan saadeti versin. Âmin.',
      },
      {
        id: 'mir-5',
        tag: 'İman & Sekinet',
        text: 'Miraç Kandiliniz nurlu olsun {NAME}. Yüce Mevla kalplerimizi şüpheden arındırsın, namazlarımızı huşû ile kılmayı ve ömrümüzü rızasına uygun yaşamayı hepimize nasip eylesin. Âmin.',
      },
      {
        id: 'mir-6',
        tag: 'Şifa & Ferahlık',
        text: 'Hayırlı kandiller {NAME}. Miraç Gecesi’nin rahmeti gönlünüzdeki bütün sıkıntıları dağıtsın; Rabbim hanenize sağlık, bereket, işlerinize kolaylık ve kalbinize inşirah nasip eylesin. Âmin.',
      },
      {
        id: 'mir-7',
        tag: 'Affedilme Müjdesi',
        text: 'Miraç Kandiliniz mübarek olsun {NAME}. Şirk koşmayanların bağışlanacağı müjdesiyle gelen bu mübarek gecede Rabbim bizleri de mağfiretine eren bahtiyar kullarından kılsın. Âmin.',
      },
    ],
  },
  {
    id: 'berat-kandili',
    group: 'special_days',
    emoji: '🕊️',
    label: 'Berat Kandili Duası',
    shortLabel: 'Berat Kandili',
    defaultGreeting: 'Kıymetli Kardeşim',
    refTitle: 'Duhân Suresi, 3–4 & İbn Mâce, İkâmet, 191',
    refText: 'Şaban ayının 15. gecesi, Allah’ın rahmetinin yeryüzüne tecelli ettiği bağışlanma, kurtuluş ve arınma gecesidir.',
    prayers: [
      {
        id: 'ber-1',
        tag: 'Kurtuluş & Bağışlanma',
        text: 'Berat Kandiliniz mübarek olsun {NAME}. Günahlardan arınma ve temize çıkma gecesi olan bu mübarek gecede Rabbim bizlere beratımızı sağ elinden alan, affedilmiş ve sevilen kullarından olmayı nasip eylesin. Âmin.',
      },
      {
        id: 'ber-2',
        tag: 'Hayırlı Rızık & Ömür',
        text: 'Hayırlı Berat Kandilleri {NAME}. Rabbim bu kutlu gecede ömrünüzü hayırlı ve bereketli, rızkınızı bol ve helal, gönlünüzü de her daim huzurlu ve şükürlü yazsın. Âmin.',
      },
      {
        id: 'ber-3',
        tag: 'İlahi Çağrıya İcabet',
        text: 'Berat Kandiliniz hayırlara vesile olsun {NAME}. “Yok mu af dileyen bağışlayayım, yok mu rızık isteyen vereyim?” buyuran Rabbimiz, bu gece bütün samimi niyazlarınızı kabul buyursun. Âmin.',
      },
      {
        id: 'ber-4',
        tag: 'Kırgınlıkları Silmek',
        text: 'Mübarek Berat Geceniz kutlu olsun {NAME}. Allah’ım kalplerimizden kırgınlık ve kederi silsin; gönlümüze sevgi, merhamet ve af duygusunu yerleştirip bizleri Ramazan’a tertemiz ulaştırsın. Âmin.',
      },
      {
        id: 'ber-5',
        tag: 'Şifa & Afiyet',
        text: 'Berat Kandiliniz nurlu olsun {NAME}. Yüce Mevla bu mübarek gecenin yüzü suyu hürmetine tüm hastalarımıza şifa, dertlilerimize deva, sevdiklerinize de sağlık ve afiyet nasip eylesin. Âmin.',
      },
      {
        id: 'ber-6',
        tag: 'Belalardan Korunma',
        text: 'Hayırlı kandiller {NAME}. Rabbim sizi, ailenizi ve tüm sevdiklerinizi kaza, bela, hastalık ve her türlü darlıktan muhafaza buyursun; önünüzü daima hayra ve nura çıkarsın. Âmin.',
      },
      {
        id: 'ber-7',
        tag: 'İki Cihan Saadeti',
        text: 'Berat Kandiliniz mübarek olsun {NAME}. Bu gece açılan rahmet kapıları hiç kapanmasın; Rabbim hem bu dünyada hem de ebedi yurtta yüzümüzü güldürsün, akıbetimizi hayır eylesin. Âmin.',
      },
    ],
  },
  {
    id: 'mevlid-kandili',
    group: 'special_days',
    emoji: '🌹',
    label: 'Mevlid Kandili Duası',
    shortLabel: 'Mevlid Kandili',
    defaultGreeting: 'Değerli Kardeşim',
    refTitle: 'Enbiyâ Suresi, 107. Ayet',
    refText: '“Biz seni ancak âlemlere rahmet olarak gönderdik.”',
    prayers: [
      {
        id: 'mev-1',
        tag: 'Âlemlere Rahmet',
        text: 'Mevlid Kandiliniz mübarek olsun {NAME}. Âlemlere rahmet olarak gönderilen Sevgili Peygamberimiz Hz. Muhammed’in (s.a.v.) dünyayı şereflendirdiği bu kutlu gecede Rabbim bizleri O’nun güzel ahlakıyla ahlaklandırsın ve şefaatine nail eylesin. Âmin.',
      },
      {
        id: 'mev-2',
        tag: 'Salavat & Muhabbet',
        text: 'Hayırlı Mevlid Kandilleri {NAME}. Bugün dilimizden dökülen her bir salavat hürmetine Allah’ım kalbimizi Peygamber sevgisiyle doldursun, hanenize nur, ömrünüze huzur ve bereket nasip eylesin. Âmin.',
      },
      {
        id: 'mev-3',
        tag: 'Sünnet-i Seniyye',
        text: 'Mevlid Kandiliniz hayırlara vesile olsun {NAME}. Rabbim bizlere Efendimizin (s.a.v.) izinden yürümeyi, O’nun merhametini, nezaketini ve doğruluğunu hayatımıza yansıtmayı nasip buyursun. Âmin.',
      },
      {
        id: 'mev-4',
        tag: 'Kevser Havuzu & Vuslat',
        text: 'Mübarek Mevlid Geceniz kutlu olsun {NAME}. Yüce Mevla bizleri dünyada sünnetinden ayırmasın, ahirette ise Livaü’l-Hamd sancağı altında buluşup Kevser Havuzu’ndan içen kullarından eylesin. Âmin.',
      },
      {
        id: 'mev-5',
        tag: 'Huzur & Kardeşlik',
        text: 'Mevlid Kandiliniz nurlu olsun {NAME}. Kutlu doğumun rahmeti tüm insanlığa barış, İslam âlemine birlik, yuvanıza da eksilmeyen bir muhabbet ve esenlik getirsin. Âmin.',
      },
      {
        id: 'mev-6',
        tag: 'Duaların Kabulü',
        text: 'Hayırlı kandiller {NAME}. Habibullah Efendimizin (s.a.v.) hürmetine Rabbim bu mübarek gecede yaptığınız tüm duaları kabul, bütün hayırlı işlerinizi kolay ve bereketli eylesin. Âmin.',
      },
      {
        id: 'mev-7',
        tag: 'Şifa & Ferahlık',
        text: 'Mevlid Kandiliniz mübarek olsun {NAME}. Allah’ım gönüllerimize gül kokulu bir huzur versin; dertlerimizi gidersin, hastalarımıza şifa, sevdiklerimize sağlık ve uzun ömür nasip etsin. Âmin.',
      },
    ],
  },
  {
    id: 'uc-aylar',
    group: 'special_days',
    emoji: '☪️',
    label: 'Üç Aylar Duası',
    shortLabel: 'Üç Aylar',
    defaultGreeting: 'Kıymetli Kardeşim',
    refTitle: 'Ahmed b. Hanbel, Müsned, I, 259',
    refText: '“Allah’ım! Receb ve Şaban’ı bize mübarek kıl ve bizi Ramazan’a ulaştır.”',
    prayers: [
      {
        id: 'uc-1',
        tag: 'Receb • Şaban • Ramazan',
        text: 'Mübarek Üç Aylarınız hayırlı olsun {NAME}. Rahmet, bereket ve mağfiret iklimi olan Receb, Şaban ve Ramazan ayları hanenize huzur, kalbinize nur, ömrünüze hayırlar getirsin. Rabbim bizleri sağlıkla Ramazan’a kavuştursun. Âmin.',
      },
      {
        id: 'uc-2',
        tag: 'Manevi Yenilenme',
        text: 'Hayırlı Üç Aylar {NAME}. Allah’ım bu mübarek ayları gönüllerimizin arınmasına, ibadetlerimizin artmasına ve tüm hayırlı dualarımızın kabulüne vesile eylesin. Âmin.',
      },
      {
        id: 'uc-3',
        tag: 'Bereket Mevsimi',
        text: 'Üç Aylarınız mübarek olsun {NAME}. Rabbim bu kutlu mevsimde kazancınıza bereket, bedeninize sıhhat, yuvanıza muhabbet ve sevdiklerinize afiyet ihsan eylesin. Âmin.',
      },
      {
        id: 'uc-4',
        tag: 'Tövbe & Huzur',
        text: 'Hoş geldiniz mübarek Üç Aylar! {NAME}, Yüce Mevla bu aylarda günahlarımızı bağışlasın, kalplerimizi yumuşatsın ve bizleri rızasına en yakın kullarından eylesin. Âmin.',
      },
      {
        id: 'uc-5',
        tag: 'Kandillere Kavuşmak',
        text: 'Üç Aylarınız hayırlara vesile olsun {NAME}. Rabbim Regaib, Miraç, Berat ve Kadir gecelerini dolu dolu idrak etmeyi ve Ramazan Bayramı’na sevinçle erişmeyi cümlemize nasip etsin. Âmin.',
      },
      {
        id: 'uc-6',
        tag: 'İslam Âlemine Esenlik',
        text: 'Mübarek Üç Aylarınızı tebrik ederim {NAME}. Allah’ım bu rahmet mevsiminde mazlumlara ferahlık, ülkemize ve tüm İslam âlemine birlik, dirlik ve esenlik nasip eylesin. Âmin.',
      },
    ],
  },
  {
    id: 'arefe-gunu',
    group: 'special_days',
    emoji: '🤲',
    label: 'Arefe Günü Duası',
    shortLabel: 'Arefe Günü',
    defaultGreeting: 'Sevgili Kardeşim',
    refTitle: 'Tirmizî, Deavât, 122 & Müslim, Hac, 436',
    refText: '“En hayırlı dua, Arefe günü yapılan duadır.” — “Allah’ın kullarını ateşten en çok azat ettiği gün Arefe günüdür.”',
    prayers: [
      {
        id: 'arf-1',
        tag: 'En Hayırlı Dua Günü',
        text: 'Hayırlı Arefeler {NAME}. Duaların en makbul olduğu bu mübarek Arefe gününde Rabbim bütün hayırlı dileklerinizi kabul buyursun; günahlarımızı affedip bayrama tertemiz bir kalple kavuşmayı nasip eylesin. Âmin.',
      },
      {
        id: 'arf-2',
        tag: 'Arafat Rahmeti',
        text: 'Arefe gününüz mübarek olsun {NAME}. Arafat’ta yükselen dualar hürmetine Yüce Allah hanenize bereket, gönlünüze sükûnet, sevdiklerinize sağlık ve uzun ömür ihsan eylesin. Âmin.',
      },
      {
        id: 'arf-3',
        tag: 'Bağışlanma & Kurtuluş',
        text: 'Mübarek Arefe gününüz hayırlara vesile olsun {NAME}. Rabbim bu aziz günde bizleri bağışlanan, rahmetiyle kuşatılan ve cennetiyle müjdelenen kullarından eylesin. Âmin.',
      },
      {
        id: 'arf-4',
        tag: 'Bayrama Hazırlık',
        text: 'Hayırlı Arefeler {NAME}. Arefe’nin huzuru ve bayramın sevinci evinizi doldursun; Rabbim yüzünüzden gülümsemeyi, sofranızdan bereketi hiç eksik etmesin. Âmin.',
      },
      {
        id: 'arf-5',
        tag: 'Geçmiş & Gelecek Af',
        text: 'Arefe gününüz kutlu olsun {NAME}. Allah’ım bu mübarek günün feyziyle geçmiş hatalarımızı silsin, geleceğimizi hayırlı, aydınlık ve huzurlu kılsın. Âmin.',
      },
      {
        id: 'arf-6',
        tag: 'İhlas & Zikir',
        text: 'Mübarek Arefe gününde {NAME}, dilimizde tekbir ve İhlas-ı Şeriflerle Rabbimize el açıyoruz: Allah’ım sizi ve tüm ailenizi her türlü kederden koruyup bayrama sağlıkla ulaştırsın. Âmin.',
      },
    ],
  },
  {
    id: 'asure-muharrem',
    group: 'special_days',
    emoji: '🥣',
    label: 'Aşure & Hicri Yılbaşı Duası',
    shortLabel: 'Aşure & Muharrem',
    defaultGreeting: 'Değerli Kardeşim',
    refTitle: 'Müslim, Sıyâm, 197 & Muharrem Ayı',
    refText: 'Muharrem ayı Allah’ın haram ve mübarek kıldığı aylardandır; Aşure günü paylaşma, şükür ve bereket günüdür.',
    prayers: [
      {
        id: 'asr-1',
        tag: 'Aşure Bereketi',
        text: 'Aşure gününüz ve Muharrem ayınız mübarek olsun {NAME}. Rabbim Hz. Nuh’un gemisindeki kurtuluş ve bereket gibi hanenize bolluk, sofranıza bereket, gönlünüze paylaşma sevinci ihsan eylesin. Âmin.',
      },
      {
        id: 'asr-2',
        tag: 'Hicri Yeni Yıl',
        text: 'Hicri yılbaşınız ve Muharrem ayınız hayırlı olsun {NAME}. Yeni hicri yılın size, ailenize ve tüm İslam âlemine sağlık, huzur, barış, bereket ve hayırlı başlangıçlar getirmesini Yüce Allah’tan niyaz ederim. Âmin.',
      },
      {
        id: 'asr-3',
        tag: 'Kardeşlik & Birlik',
        text: 'Mübarek Aşure gününüz kutlu olsun {NAME}. Aşurenin farklı tatları bir kapta buluşturması gibi Rabbim de kalplerimizi sevgi, hoşgörü ve kardeşlik içinde birleştirsin. Âmin.',
      },
      {
        id: 'asr-4',
        tag: 'Kerbela Şehitlerine Rahmet',
        text: 'Muharrem ayınız ve Aşure gününüz hayırlara vesile olsun {NAME}. Başta Hz. Hüseyin (r.a.) ve Kerbela şehitlerimiz olmak üzere tüm geçmişlerimize rahmet diler; Rabbimden bizlere hak, adalet ve birlik üzere yaşamayı nasip etmesini niyaz ederim. Âmin.',
      },
      {
        id: 'asr-5',
        tag: 'Bağışlanma & Şükür',
        text: 'Hayırlı Aşure günleri {NAME}. Rabbim bu mübarek günün hürmetine geçmiş senemizin günahlarını affetsin, önümüzdeki günleri hayır, şifa ve bereketle doldursun. Âmin.',
      },
      {
        id: 'asr-6',
        tag: 'Hicret Bilinci',
        text: 'Hicri yeni yılınız mübarek olsun {NAME}. Allah’ım bizlere kötülükten iyiliğe, gafletten uyanışa, darlıktan genişliğe hicret etmeyi ve her günü rızası üzere geçirmeyi nasip eylesin. Âmin.',
      },
    ],
  },

  // =========================================================================
  // 2. AİLEM & SEVDİKLERİM İÇİN (6 YAKINLIK — HER BİRİ 5 FARKLI DUA)
  // =========================================================================
  {
    id: 'anne-baba',
    group: 'loved_ones',
    emoji: '💐',
    label: 'Anne ve Babam İçin',
    shortLabel: 'Anne & Baba',
    defaultGreeting: 'Anne ve babama',
    refTitle: 'İsrâ Suresi, 24. Ayet',
    refText: '“Rabbim! Küçüklüğümde onlar beni nasıl yetiştirip büyüttülerse, Sen de onlara öyle merhamet et.”',
    prayers: [
      {
        id: 'ab-1',
        tag: 'Rahmet & Uzun Ömür',
        text: 'Allah’ım! {NAME} sonsuz rahmetinle muamele eyle. Onlara sağlık, afiyet, huzur ve hayırlı uzun ömürler ver; üzerimdeki haklarını helal etmelerini, iki cihanda da yüzlerinin gülmesini nasip eyle. Âmin.',
      },
      {
        id: 'ab-2',
        tag: 'Şükran & Huzur',
        text: 'Rabbim! Beni sevgi ve emekle büyüten {NAME} katından eksilmeyen bir huzur, bedenlerine dinçlik, gönüllerine ferahlık ihsan et. Onları her türlü dertten, hastalıktan ve kederden koru. Âmin.',
      },
      {
        id: 'ab-3',
        tag: 'İki Cihan Saadeti',
        text: 'Ey Merhametlilerin En Merhametlisi! {NAME} dünyada hayır, bereket ve esenlik; ahirette ise cennetinin en güzel makamlarını nasip eyle. Bizi onların hayır dualarından mahrum bırakma. Âmin.',
      },
      {
        id: 'ab-4',
        tag: 'Gönül Ferahlığı',
        text: 'Allah’ım! {NAME} ömürlerinin her gününü bir öncekinden daha huzurlu, daha sağlıklı ve daha bereketli kıl. Ayaklarına taş değdirme, gözlerinden yaş akıtma, gönüllerini daima hoş eyle. Âmin.',
      },
      {
        id: 'ab-5',
        tag: 'Bağışlanma & Cennet',
        text: 'Rabbimiz! Hesap gününde beni, {NAME} ve bütün müminleri bağışla (İbrâhîm, 41). Onların tüm hayırlarını kabul buyur, bizleri cennetinde de bir arada eyle. Âmin.',
      },
    ],
  },
  {
    id: 'es',
    group: 'loved_ones',
    emoji: '🏡',
    label: 'Eşim ve Yuvamız İçin',
    shortLabel: 'Eş & Yuva',
    defaultGreeting: 'Eşimi',
    refTitle: 'Furkân Suresi, 74. Ayet',
    refText: '“Rabbimiz! Bize gözümüzü aydınlatacak eşler ve nesiller bağışla.”',
    prayers: [
      {
        id: 'es-1',
        tag: 'Sevgi & Sadakat',
        text: 'Allah’ım! {NAME} ve yuvamızı sevgi, saygı, merhamet ve sadakat üzere daim eyle. Aramıza ülfet ve muhabbet ver; evimize huzur, kazancımıza helal bereket nasip et; bizi her türlü kem gözden koru. Âmin.',
      },
      {
        id: 'es-2',
        tag: 'Huzurlu Yuva',
        text: 'Rabbim! {NAME} ile kurduğumuz yuvayı iman, şükür ve neşe ile doldur. Birbirimize daima destek, sığınak ve gönül yoldaşı olmayı; ömür boyu el ele hayırda yarışmayı nasip eyle. Âmin.',
      },
      {
        id: 'es-3',
        tag: 'Bereket & Kolaylık',
        text: 'Allah’ım! {NAME} işlerinde kolaylık, ömründe sağlık ve afiyet ver. Evimizin kapısından kederi, tartışmayı ve darlığı uzak tut; huzurumuzu ve rızkımızı daima bereketlendir. Âmin.',
      },
      {
        id: 'es-4',
        tag: 'Göz Aydınlığı',
        text: 'Ey Kalpleri Birleştiren Allah’ım! {NAME} bana, beni de ona göz aydınlığı kıl. Aramızdaki muhabbeti her geçen gün tazele; dünyada huzurlu, ahirette cennet arkadaşlığı nasip eyle. Âmin.',
      },
      {
        id: 'es-5',
        tag: 'Korunma & Şükür',
        text: 'Rabbim! {NAME} ve bütün ailemizi görünür görünmez her türlü kazadan, beladan, nazardan ve fitneden muhafaza buyur. Soframızı bereketli, gönlümüzü şükürlü eyle. Âmin.',
      },
    ],
  },
  {
    id: 'evlat',
    group: 'loved_ones',
    emoji: '🌱',
    label: 'Evlatlarım İçin',
    shortLabel: 'Evlatlarım',
    defaultGreeting: 'Evlatlarımı',
    refTitle: 'İbrâhîm Suresi, 40. Ayet & Buhârî, Enbiyâ, 10',
    refText: '“Rabbim! Beni ve soyumdan gelecekleri namazı dosdoğru kılanlardan eyle.”',
    prayers: [
      {
        id: 'ev-1',
        tag: 'Emanet & İlim',
        text: 'Allah’ım! {NAME} Sana emanet ediyorum. Onlara zihin açıklığı, faydalı ilim, güzel ahlak, sağlam iman ve hayırlı arkadaşlar nasip eyle. Her türlü kazadan, beladan ve nazardan muhafaza eyle. Âmin.',
      },
      {
        id: 'ev-2',
        tag: 'Hayırlı İstikbal',
        text: 'Rabbim! {NAME} önünü daima açık, bahtını güzel, kalbini merhametli eyle. Onları vatana, millete ve insanlığa faydalı, anne-babasına hayırlı, iki cihanda aziz kullarından eyle. Âmin.',
      },
      {
        id: 'ev-3',
        tag: 'Korunma & Hidayet',
        text: 'Ey Hafîz olan Allah’ım! {NAME} gözümün görmediği, elimin yetişmediği her yerde Sen koru. Onları kötü alışkanlıklardan, yanlış yollardan ve şerli kimselerden uzak tut; dosdoğru yolunda sabit kıl. Âmin.',
      },
      {
        id: 'ev-4',
        tag: 'Sağlık & Başarı',
        text: 'Allah’ım! {NAME} sağlık, neşe, özgüven ve hayırlı başarılar ihsan et. Zorluklarını kolaylaştır, kalplerine iman sevgisini ve namaz aşkını nakşet. Âmin.',
      },
      {
        id: 'ev-5',
        tag: 'Göz Aydınlığı Nesil',
        text: 'Rabbimiz! {NAME} bizim için göz aydınlığı ve sadaka-i cariye kıl. Ömürleri boyunca iyi insanlarla karşılaşmalarını, helal rızıkla ve huzurla yaşamalarını nasip eyle. Âmin.',
      },
    ],
  },
  {
    id: 'hasta',
    group: 'loved_ones',
    emoji: '🌿',
    label: 'Hasta Yakınım İçin',
    shortLabel: 'Hasta Şifası',
    defaultGreeting: 'Hasta yakınımıza',
    refTitle: 'Buhârî, Tıbb, 37',
    refText: '“Ey insanların Rabbi! Hastalığı gider, şifa ver; şifa veren ancak Sensin.”',
    prayers: [
      {
        id: 'hs-1',
        tag: 'Acil Şifa',
        text: 'Ey Şâfî olan Allah’ım! {NAME} katından acil ve tam bir şifa nasip eyle. Bedenindeki ve gönlündeki tüm ağrı ve sıkıntıları gider; ona sabır, güç ve afiyet ver, sevdiklerine sağlıkla bağışla. Âmin.',
      },
      {
        id: 'hs-2',
        tag: 'Eyyûb (a.s.) Sabrı',
        text: 'Rabbim! Hz. Eyyûb’a (a.s.) verdiğin şifa gibi {NAME} de hiç iz bırakmayan eksiksiz bir şifa ihsan et. Tedavisine kolaylık, gönlüne umut ve ferahlık ver. Âmin.',
      },
      {
        id: 'hs-3',
        tag: 'Ağrıların Dinmesi',
        text: 'Allah’ım! {NAME} çektiği her zahmeti günahlarına kefaret, derecesinin yükselmesine vesile kıl. En kısa zamanda sağlığına kavuşup sevdikleriyle huzurla buluşmasını nasip eyle. Âmin.',
      },
      {
        id: 'hs-4',
        tag: 'Rahmet & Afiyet',
        text: 'Ey Her Şeye Gücü Yeten Rabbim! Senin şifandan başka şifa yoktur. {NAME} bedenine kuvvet, ruhuna sekinet, ömrüne hayırlı ve sağlıklı günler bağışla. Âmin.',
      },
      {
        id: 'hs-5',
        tag: 'Hayırlı Haber',
        text: 'Allah’ım! {NAME} için açtığımız bu elleri boş çevirme; doktorların vesilesiyle tam iyileşme nasip et, ailesine sevinçli ve hayırlı şifa haberleri duymayı lütfeyle. Âmin.',
      },
    ],
  },
  {
    id: 'vefat',
    group: 'loved_ones',
    emoji: '🕊️',
    label: 'Vefat Eden Yakınım İçin',
    shortLabel: 'Vefat Eden',
    defaultGreeting: 'Merhum yakınımıza',
    refTitle: 'Haşr Suresi, 10 & Cenaze Duası',
    refText: '“Rabbimiz! Bizi ve bizden önce iman etmiş kardeşlerimizi bağışla.”',
    prayers: [
      {
        id: 'vf-1',
        tag: 'Rahmet & Nur',
        text: 'Allah’ım! Ahirete irtihal etmiş {NAME} sonsuz rahmetinle muamele eyle. Günahlarını bağışla, kabrini nurlandır ve cennet bahçelerinden bir bahçe kıl. Geride kalan bizlere sabır ver, cennetinde buluştur. Âmin.',
      },
      {
        id: 'vf-2',
        tag: 'Mağfiret & Şefaat',
        text: 'Rabbim! {NAME} iyiliklerini kat kat artır, kusurlarını engin affınla ört. Kabir sualini kolaylaştır, Peygamber Efendimizin (s.a.v.) şefaatine nail eyle, mekânını Firdevs cenneti kıl. Âmin.',
      },
      {
        id: 'vf-3',
        tag: 'Huzur & Genişlik',
        text: 'Ey Gafûr ve Rahîm olan Allah’ım! {NAME} kabrini genişlet, orayı rahmetinin nuruyla doldur. Yaptığımız duaları ve okuduğumuz Kur’anları ruhuna hediye olarak ulaştırıp şad eyle. Âmin.',
      },
      {
        id: 'vf-4',
        tag: 'Sabır & Vuslat',
        text: 'Allah’ım! {NAME} rahmetinle kuşat, derecesini âli eyle. Özlemini çeken biz geride kalanlara kalp ferahlığı ve güzel sabır ver; kıyamet günü cennetinde hasret gidermeyi nasip eyle. Âmin.',
      },
      {
        id: 'vf-5',
        tag: 'Ebedi Kurtuluş',
        text: 'Rabbim! {NAME} hesapsız ve azapsız cennetine giren salih kullarının zümresine dahil eyle. Dünyada bıraktığı güzel hatıraları ve hayırları amel defterinde daim kıl. Âmin.',
      },
    ],
  },
  {
    id: 'arkadas',
    group: 'loved_ones',
    emoji: '🤝',
    label: 'Kardeşim / Dostum İçin',
    shortLabel: 'Dost / Kardeş',
    defaultGreeting: 'Kıymetli dostuma',
    refTitle: 'Müslim, Zikir, 87',
    refText: 'Kardeşine gıyabında dua eden mümin için melekler “Âmin, bir misli de sana olsun” der.',
    prayers: [
      {
        id: 'ar-1',
        tag: 'Hayırlı Kapılar',
        text: 'Allah’ım! {NAME} hayırlı kapılar aç, işlerinde kolaylık ve bereket ver. Kalbindeki tüm güzel duaları kabul eyle; ona sağlık, huzur ve iki cihan saadeti ihsan et. Âmin.',
      },
      {
        id: 'ar-2',
        tag: 'Gıyabi Dua Bereketi',
        text: 'Rabbim! {NAME} yüzünü daima güldür, yüreğindeki tüm sıkıntıları ferahlığa çevir. Ömrünü hayırla, kazancını bereketle, dostluğumuzu ise Senin rızan üzere daim eyle. Âmin.',
      },
      {
        id: 'ar-3',
        tag: 'Sağlık & Başarı',
        text: 'Allah’ım! {NAME} attığı her hayırlı adımda muvaffakiyet ver; onu kötü niyetli kimselerden, nazardan ve her türlü dertten koru. Evine neşe, kalbine sekinet nasip eyle. Âmin.',
      },
      {
        id: 'ar-4',
        tag: 'Güzel Haberler',
        text: 'Ey Dualara İcabet Eden Rabbim! {NAME} beklediği en güzel ve en hayırlı haberleri tez zamanda ulaştır. Sevdikleriyle birlikte sağlıklı, bereketli ve huzurlu uzun bir ömür nasip et. Âmin.',
      },
      {
        id: 'ar-5',
        tag: 'Kardeşlik & Şükür',
        text: 'Allah’ım! {NAME} gönlündeki muradı hayırlı eyle, hayırlı olanı da gönlüne razı eyle. İki dünyada da aziz kıl, bizleri daima hayırda ve duada buluştur. Âmin.',
      },
    ],
  },
];

export function formatOccasionPrayer(
  variant: OccasionPrayerVariant,
  category: LovedOccasionCategory,
  personName: string
): string {
  const trimmed = personName.trim();
  const replacement = trimmed || category.defaultGreeting;
  return variant.text.replace(/\{NAME\}/g, replacement);
}
