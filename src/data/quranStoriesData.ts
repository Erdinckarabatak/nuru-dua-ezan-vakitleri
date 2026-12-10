// Kur'an-ı Kerim'de Geçen Kıssalar — 24 Seçkin, Kaynaklı ve İbretlik Kıssa
// Her kıssa: Sure/Ayet kaynağı, hikâye anlatımı, kilit ayet (Arapça + Okunuş + Meal),
// alınacak ibretler ve o kıssayla bağlantılı Kur'an duası içerir.

export type StoryCategory = 'peygamberler' | 'salihler' | 'ibretler';

export interface QuranStory {
  id: string;
  title: string;
  subtitle: string;
  category: StoryCategory;
  surahRef: string;
  surahNumber: number;
  summary: string;
  narrative: string[];
  keyVerseArabic: string;
  keyVerseTranslit: string;
  keyVerseTranslation: string;
  keyVerseRef: string;
  lessons: string[];
  storyDua?: {
    title: string;
    arabicText: string;
    transliteration: string;
    translation: string;
    source: string;
  };
}

export const STORY_CATEGORY_LABELS: Record<'all' | StoryCategory, string> = {
  all: 'Tümü (24)',
  peygamberler: 'Peygamber Kıssaları',
  salihler: 'Salih Kullar & Topluluklar',
  ibretler: 'İbretlik Kıssalar',
};

export const QURAN_STORIES: QuranStory[] = [
  // ==================== PEYGAMBER KISSALARI (16) ====================
  {
    id: 'kissa-adem',
    title: 'Hz. Âdem (a.s.) — Yaratılış, İmtihan ve İlk Tövbe',
    subtitle: 'İnsanlığın başlangıcı, kibirle tevazuun ayrımı ve tövbe kapısı',
    category: 'peygamberler',
    surahRef: 'Bakara 30–39 • A‘râf 11–25',
    surahNumber: 7,
    summary:
      'Allah Teâlâ Hz. Âdem’i yeryüzünde halife olarak yarattı; melekler secde ederken İblis kibirlendi. Yasak meyve imtihanının ardından Hz. Âdem ve Hz. Havvâ samimi tövbeleriyle bağışlandı.',
    narrative: [
      'Yüce Allah meleklere “Ben yeryüzünde bir halife yaratacağım” buyurduğunda, melekler hikmetini anlamak için “Orada bozgunculuk çıkaracak ve kan dökecek birini mi yaratacaksın? Oysa biz Seni hamdinle tesbih ediyor ve takdis ediyoruz” dediler. Rabbimiz ise “Şüphesiz ben sizin bilmediklerinizi bilirim” buyurarak insanın yaratılışındaki büyük ilahi sırra işaret etti.',
      'Allah Teâlâ Hz. Âdem’i (a.s.) topraktan yaratıp ona kendi ruhundan üfledi ve bütün eşyanın isimlerini, yani ilim ve kavrayış kabiliyetini öğretti. Ardından eşyayı meleklere gösterip isimlerini sordu; melekler “Seni tenzih ederiz, Senin bize öğrettiğinden başka hiçbir bilgimiz yoktur” diyerek acziyetlerini ikrar ettiler. Hz. Âdem isimleri tek tek haber verince insanın ilim ve sorumlulukla taşıdığı üstünlük ortaya çıktı.',
      'Bunun üzerine Allah Teâlâ meleklere Hz. Âdem’e saygı secdesi etmelerini emretti. Meleklerin tamamı hemen secdeye kapandı; yalnızca cinlerden olan İblis kibirlenip “Beni ateşten, onu ise çamurdan yarattın; ben ondan daha üstünüm” diyerek ilahi emre isyan etti. Bu kibir yüzünden rahmetten kovuldu ve kıyamete kadar insanı saptırmak için mühlet istedi. Rabbimiz ise “İhlaslı kullarım üzerinde senin hiçbir gücün olmayacaktır” buyurdu.',
      'Hz. Âdem ile eşi Hz. Havvâ nimetlerle dolu cennete yerleştirildi; diledikleri her şeyden yemelerine izin verildi, yalnızca tek bir ağaca yaklaşmamaları emredildi. Ancak şeytan kendisini samimi bir öğütçü gibi gösterip “Rabbiniz size bu ağacı ancak melek olmanız veya burada ebedî kalmanız için yasakladı” diyerek yeminle vesvese verdi. İnsanın unutkanlık ve zaaf anından yararlanan bu aldatma sonucu yasak meyveden tattılar ve hemen hatalarının farkına vararak derin bir utanç ve pişmanlık duydular.',
      'İşte burada peygamber ahlakı ile şeytanın tavrı arasındaki en keskin fark ortaya çıktı: İblis hatasını savunup kibirlenirken, Hz. Âdem ve Hz. Havvâ hiçbir bahaneye sığınmadan Allah’ın kendilerine ilham ettiği şu kelimelerle tövbe ettiler: “Rabbimiz! Biz kendimize zulmettik. Eğer bizi bağışlamaz ve bize merhamet etmezsen, elbette ziyana uğrayanlardan oluruz.” Allah Teâlâ bu içten tövbeyi kabul etti, onları bağışladı ve yeryüzündeki imtihan yolculuğunun başlangıcında tüm insanlığa kıyamete kadar açık kalacak tövbe kapısını gösterdi.',
    ],
    keyVerseArabic: 'قَالَا رَبَّنَا ظَلَمْنَا أَنْفُسَنَا وَإِنْ لَمْ تَغْفِرْ لَنَا وَتَرْحَمْنَا لَنَكُونَنَّ مِنَ الْخَاسِرِينَ',
    keyVerseTranslit: 'Kâlâ Rabbenâ zalemnâ enfüsenâ ve in lem tağfir lenâ ve terhamnâ le-nekûnenne minel-hâsirîn.',
    keyVerseTranslation:
      'Dediler ki: Rabbimiz! Biz kendimize zulmettik. Eğer bizi bağışlamaz ve bize merhamet etmezsen, elbette ziyana uğrayanlardan oluruz.',
    keyVerseRef: 'A‘râf Suresi, 7/23',
    lessons: [
      'Kibir, şeytanın en büyük tuzağıdır; tevazu ve hatayı kabullenmek ise peygamber ahlakıdır.',
      'İnsan hata edebilir; önemli olan ümitsizliğe kapılmadan derhal tövbe kapısına yönelmektir.',
      'İlim ve sorumluluk insanı meleklerin dahi gıpta ettiği bir şerefe ulaştırır.',
    ],
    storyDua: {
      title: 'Hz. Âdem ve Hz. Havvâ’nın Tövbe Duası',
      arabicText: 'رَبَّنَا ظَلَمْنَا أَنْفُسَنَا وَإِنْ لَمْ تَغْفِرْ لَنَا وَتَرْحَمْنَا لَنَكُونَنَّ مِنَ الْخَاسِرِينَ',
      transliteration: 'Rabbenâ zalemnâ enfüsenâ ve in lem tağfir lenâ ve terhamnâ le-nekûnenne minel-hâsirîn.',
      translation: 'Rabbimiz! Biz nefislerimize zulmettik; bizi bağışlamaz ve merhamet etmezsen hüsrana uğrayanlardan oluruz.',
      source: 'A‘râf Suresi, 7/23',
    },
  },
  {
    id: 'kissa-nuh',
    title: 'Hz. Nûh (a.s.) — 950 Yıllık Sabır, Gemi ve Tûfan',
    subtitle: 'Yılmadan hakka davet, ilahi emre teslimiyet ve kurtuluş gemisi',
    category: 'peygamberler',
    surahRef: 'Hûd 25–49 • Nûh 1–28',
    surahNumber: 11,
    summary:
      'Hz. Nûh tam 950 yıl gece gündüz kavmini tevhide çağırdı. Alaylara rağmen Allah’ın emriyle gemiyi inşa etti; tûfan koptuğunda inananlar gemide kurtuluşa erdi.',
    narrative: [
      'Hz. Âdem’den (a.s.) asırlar sonra insanlar tevhid inancından uzaklaşarak Vedd, Suvâ, Yeğûs, Yeûk ve Nesr adını verdikleri putlara tapmaya başladılar. Allah Teâlâ, kavmini yeniden yalnızca tek olan Allah’a kulluğa çağırması için ilk büyük resullerden (Ulü’l-Azm) Hz. Nûh’u (a.s.) peygamber olarak gönderdi.',
      'Hz. Nûh, Kur’an-ı Kerim’de Ankebût Suresi’nde bildirildiği üzere kavminin arasında tam 950 yıl kaldı. Onları gece gündüz, bazen gizlice birebir, bazen açıktan topluluklar önünde büyük bir şefkat ve merhametle hakka davet etti. İstiğfar ederlerse gökten bol yağmur yağacağını, mallarının ve evlatlarının bereketleneceğini müjdeledi. Fakat kavminin kibirli ileri gelenleri parmaklarını kulaklarına tıkadılar, elbiselerine bürünüp yüz çevirdiler ve Hz. Nûh’a inanan fakir ve gariban insanları küçümseyerek “Sana ancak bizim en sıradan insanlarımız uyuyor” dediler.',
      'Yüzyıllar süren bu sabırlı mücadelenin ardından Allah Teâlâ Hz. Nûh’a “Kavminden daha önce iman etmiş olanlardan başkası artık asla iman etmeyecek; yaptıklarından dolayı üzülme ve nezaretimiz altında, vahyimize göre gemiyi yap” diye vahyetti. Hz. Nûh, denizden uzak kuru bir toprakta ağaçları yontarak devasa bir gemi inşa etmeye başladı. Yanından geçen inkârcılar onunla alay edip “Nûh, peygamberlikten sonra marangozluğa mı başladın, çölde gemi mi yüzdüreceksin?” diye gülüyorlardı. Hz. Nûh ise tam bir vakârla “Şimdi siz bizimle alay ediyorsunuz ama yakında kimin rezil edici azaba uğrayacağını göreceksiniz” diyerek işine devam etti.',
      'Nihayet ilahi emir gelip tandırdan (yerden) sular kaynamaya ve göğün kapıları bardaktan boşanırcasına açılmaya başladığında, Allah Teâlâ Hz. Nûh’a her canlı türünden birer çifti, ailesinden inananları ve az sayıdaki mü’mini gemiye bindirmesini emretti. Gemiye binerken “Bismillâhi mecrâhâ ve mürsâhâ” (Onun akıp gitmesi de durması da Allah’ın adıyladır) diyerek yola çıktılar. Dağlar gibi yükselen dalgalar arasında Hz. Nûh, iman etmeyen oğluna baba şefkatiyle “Yavrucuğum, bizimle beraber gemiye bin, kâfirlerle beraber olma!” diye seslendi; ancak oğlu “Beni sudan koruyacak bir dağa sığınacağım” dedi ve dev bir dalga aralarına girerek onu boğulanlardan kıldı.',
      'Hz. Nûh oğlunun acısıyla Rabbine niyaz ettiğinde, Allah Teâlâ kurtuluşun kan bağında değil iman ve salih amel bağında olduğunu hatırlattı. Nihayet “Ey yer suyunu yut! Ey gök sen de yağmurunu tut!” ilahi emriyle sular çekildi ve gemi Cûdî Dağı’nın üzerine emniyetle oturdu. Hz. Nûh ve beraberindeki mü’minler selamet ve bereketle gemiden indiler; böylece insanlık tevhid ve şükür üzerine yeniden yeryüzünde hayat buldu.',
    ],
    keyVerseArabic: 'وَقَالَ ارْكَبُوا فِيهَا بِسْمِ اللَّهِ مَجْرَاهَا وَمُرْسَاهَا إِنَّ رَبِّي لَغَفُورٌ رَحِيمٌ',
    keyVerseTranslit: 'Ve kâlerkebû fîhâ bismillâhi mecrâhâ ve mürsâhâ, inne Rabbî le-ğafûrün rahîm.',
    keyVerseTranslation:
      'Nûh dedi ki: Gemiye binin! Onun akıp gitmesi de durması da Allah’ın adıyladır. Şüphesiz Rabbim çok bağışlayan, çok merhamet edendir.',
    keyVerseRef: 'Hûd Suresi, 11/41',
    lessons: [
      'Hakkı anlatırken sonuç hemen gelmese de sabır ve sebatla çalışmaya devam etmek gerekir.',
      'Allah’ın emrine teslim olanlar, çevresindekiler alay etse bile sonunda kurtuluşa ulaşır.',
      'Kurtuluş soy bağında değil, iman ve salih amel bağındadır.',
    ],
    storyDua: {
      title: 'Hz. Nûh’un (a.s.) Mağfiret ve Kurtuluş Duası',
      arabicText: 'رَبِّ اغْفِرْ لِي وَلِوَالِدَيَّ وَلِمَنْ دَخَلَ بَيْتِيَ مُؤْمِنًا وَلِلْمُؤْمِنِينَ وَالْمُؤْمِنَاتِ',
      transliteration: 'Rabbiğfir lî ve li-vâlideyye ve li-men dehale beytiye mü’minen ve lil-mü’minîne vel-mü’minât.',
      translation: 'Rabbim! Beni, anne-babamı, evime iman etmiş olarak girenleri ve bütün mü’min erkek ve kadınları bağışla!',
      source: 'Nûh Suresi, 71/28',
    },
  },
  {
    id: 'kissa-hud',
    title: 'Hz. Hûd (a.s.) ve Âd Kavmi — Güçle Şımarmamak',
    subtitle: 'İrem’in görkemli sütunlarından geriye kalan ibret',
    category: 'peygamberler',
    surahRef: 'A‘râf 65–72 • Hûd 50–60 • Fecr 6–8',
    surahNumber: 11,
    summary:
      'İri yapılı ve görkemli binalar kuran Âd kavmi “Bizden daha güçlü kim var?” diyerek kibirlendi. Hz. Hûd’un çağrısını reddedince yedi gece sekiz gün esen kasırga ile helak oldular.',
    narrative: [
      'Âd kavmi, Ahkâf bölgesinde yaşayan, olağanüstü fiziki güce ve yüksek sütunlu saraylara sahip bir topluluktu. Ancak nimetlere şükretmek yerine putlara yöneldiler ve “Bizden daha kuvvetli kim vardır?” diyerek yeryüzünde zorbalık yapmaya başladılar.',
      'Allah Teâlâ içlerinden kardeşleri Hz. Hûd’u (a.s.) peygamber olarak gönderdi. Hz. Hûd onlara güçlerini verenin Allah olduğunu hatırlattı, tövbe ederlerse gökten bol rahmet yağacağını ve güçlerine güç katılacağını müjdeledi.',
      'İnkârda ısrar edip azabı alayla istediklerinde, önce yağmur bulutu sandıkları kavurucu bir kasırga üzerlerine geldi. Yedi gece sekiz gün süren fırtına sonunda yalnızca Hz. Hûd ve ona inananlar rahmetle kurtuldu.',
    ],
    keyVerseArabic: 'وَيَا قَوْمِ اسْتَغْفِرُوا رَبَّكُمْ ثُمَّ تُوبُوا إِلَيْهِ يُرْسِلِ السَّمَاءَ عَلَيْكُمْ مِدْرَارًا وَيَزِدْكُمْ قُوَّةً إِلَى قُوَّتِكُمْ',
    keyVerseTranslit: 'Ve yâ kavmistağfirû Rabbeküm sümme tûbû ileyhi yürsilis-semâe aleyküm midrâran ve yezidküm kuvveten ilâ kuvvetiküm.',
    keyVerseTranslation:
      'Ey kavmim! Rabbinizden bağışlanma dileyin, sonra O’na tövbe edin ki üzerinize gökten bol yağmur göndersin ve gücünüze güç katsın.',
    keyVerseRef: 'Hûd Suresi, 11/52',
    lessons: [
      'Maddi güç, teknoloji ve servet geçicidir; gerçek kudret yalnızca Allah’a aittir.',
      'İstiğfar ve tövbe hem manevi arınma hem de maddi bereketin kapısıdır.',
      'Zorbalık ve kibir toplumları içeriden çökertir.',
    ],
    storyDua: {
      title: 'Hz. Hûd’un (a.s.) Tevekkül Duası',
      arabicText: 'إِنِّي تَوَكَّلْتُ عَلَى اللَّهِ رَبِّي وَرَبِّكُمْ مَا مِنْ دَابَّةٍ إِلَّا هُوَ آخِذٌ بِنَاصِيَتِهَا إِنَّ رَبِّي عَلَى صِرَاطٍ مُسْتَقِيمٍ',
      transliteration: 'İnnî tevekkeltü alallâhi Rabbî ve Rabbiküm mâ min dâbbetin illâ hüve âhızün bi-nâsıyetihâ inne Rabbî alâ sırâtın müstakîm.',
      translation: 'Ben, benim de sizin de Rabbiniz olan Allah’a tevekkül ettim. Yeryüzünde hiçbir canlı yoktur ki O’nun kudret kontrolünde olmasın. Şüphesiz Rabbim dosdoğru yol üzeredir.',
      source: 'Hûd Suresi, 11/56',
    },
  },
  {
    id: 'kissa-salih',
    title: 'Hz. Sâlih (a.s.) ve Semûd Kavmi — Mucize Deve',
    subtitle: 'Kayalardan oyulmuş saraylar ve imtihan sınırını aşmanın bedeli',
    category: 'peygamberler',
    surahRef: 'A‘râf 73–79 • Şems 11–15',
    surahNumber: 7,
    summary:
      'Dağları oyarak sağlam evler yapan Semûd kavmi Hz. Sâlih’ten mucize istedi. Allah’ın ayeti olarak gönderilen deveyi keserek sınırı aştılar ve korkunç bir sayha ile helak oldular.',
    narrative: [
      'Semûd kavmi, verimli bahçeler ve dağların içine oydukları görkemli konaklarla nimetlendirilmişti. Hz. Sâlih (a.s.) onları tevhide çağırınca, peygamberliğini kanıtlamak için kayadan mucizevi bir deve çıkmasını istediler.',
      'Allah Teâlâ onlara apaçık bir mucize olarak o deveyi ihsan etti ve “Bu Allah’ın devesidir; ona dokunmayın, su içme sırasına riayet edin” buyurdu. Ancak kavmin azgınları bu ilahi sınırı çiğneyip deveyi kestiler.',
      'Hz. Sâlih onlara üç gün mühlet verildiğini bildirdi. Tövbe etmediklerinde korkunç bir ses (sayha) onları yakaladı; yalnızca Hz. Sâlih ve iman edenler kurtuldu.',
    ],
    keyVerseArabic: 'فَاسْتَغْفِرُوهُ ثُمَّ تُوبُوا إِلَيْهِ إِنَّ رَبِّي قَرِيبٌ مُجِيبٌ',
    keyVerseTranslit: 'Festağfirûhü sümme tûbû ileyh, inne Rabbî karîbün mücîb.',
    keyVerseTranslation:
      'O’ndan bağışlanma dileyin, sonra O’na tövbe edin. Şüphesiz benim Rabbim çok yakındır, dualara icabet edendir.',
    keyVerseRef: 'Hûd Suresi, 11/61',
    lessons: [
      'Allah’ın koyduğu emanet ve sınırlara saygı göstermek imanın gereğidir.',
      'Bir toplulukta azgınların zulmüne sessiz kalmak umumi belaya davetiye çıkarır.',
      'Rabbimiz bize çok yakındır ve samimi tövbeleri her zaman işitir.',
    ],
  },
  {
    id: 'kissa-ibrahim-ates',
    title: 'Hz. İbrâhim (a.s.) — Ateşin Serinlik ve Selamet Olması',
    subtitle: 'Aklın tevhide yolculuğu ve Nemrud’un ateşinde tevekkül',
    category: 'peygamberler',
    surahRef: 'En‘âm 74–79 • Enbiyâ 51–71',
    surahNumber: 21,
    summary:
      'Hz. İbrâhim yıldız, ay ve güneşin battığını göstererek tek yaratıcıya imanı anlattı. Nemrud tarafından ateşe atıldığında “Hasbünallâh” dedi; ateş Allah’ın emriyle gül bahçesine döndü.',
    narrative: [
      'Hz. İbrâhim (a.s.), putperestliğin ve yıldızlara tapınmanın hâkim olduğu Babil topraklarında dünyaya geldi. Kendi babası Âzer dahi put yontup satıyordu. Genç yaşından itibaren hakikati derin bir tefekkürle arayan Hz. İbrâhim, gökyüzüne bakıp yıldızların, ayın ve güneşin doğup battığını kavmine göstererek “Ben batanları, kaybolup gidenleri ilah edinmem! Ben yüzümü hanif olarak gökleri ve yeri yaratan Allah’a çevirdim” diyerek aklı ve vicdanı harekete geçirdi.',
      'Kavminin bayram için şehirden ayrıldığı bir gün tapınağa girerek küçük putları kırdı ve baltayı en büyük putun boynuna astı. Geri dönüp “Bunu ilahlarımıza kim yaptı?” diye sorduklarında Hz. İbrâhim “Belki şu büyükleri yapmıştır; konuşabiliyorlarsa ona sorun!” diyerek onların kendi elleriyle yonttukları taşların ne kadar aciz olduğunu yüzlerine vurdu. Vicdanları hakikati kabul etse de kibirleri ağır bastı ve onu zalim hükümdar Nemrud’un huzuruna çıkardılar.',
      'Nemrud “Ben de diriltir ve öldürürüm” diyerek böbürlenince Hz. İbrâhim “Şüphesiz Allah güneşi doğudan getiriyor, haydi sen de batıdan getir!” dedi ve inkârcı hükümdar şaşırıp sustu. Delil karşısında yenilen zorbalar tek çare olarak dev bir ateş çukuru kazıp günlerce odun yaktılar ve alevlerin sıcaklığından yaklaşamadıkları için Hz. İbrâhim’i mancınıkla ateşin tam ortasına fırlattılar.',
      'Hz. İbrâhim havada ateşe doğru ilerlerken kalbinde en ufak bir korku taşımadan “Hasbünallâhü ve ni‘mel-vekîl (Allah bana yeter, O ne güzel vekildir)” diyerek tam bir teslimiyetle Rabbine sığındı. O anda bütün kainatın sahibi olan Allah Teâlâ ateşe şu emri verdi: “Ey ateş! İbrâhim’e karşı serin ve esenlik (selamet) ol!”',
      'İlahi emirle ateşin yakıcılığı bir anda yok oldu; yalnızca Hz. İbrâhim’i bağlayan ipler yandı, kendisi ise serin bir bahçede oturur gibi tek bir kılına zarar gelmeden ateşten sağ salim çıktı. Bu büyük mucize, Allah’a hakiki tevekkülle sarılan kulun karşısında hiçbir zulmün ve hiçbir ateşin hükmü olmadığını bütün asırlara ilan etti.',
    ],
    keyVerseArabic: 'قُلْنَا يَا نَارُ كُونِي بَرْدًا وَسَلَامًا عَلَى إِبْرَاهِيمَ',
    keyVerseTranslit: 'Kulnâ yâ nâru kûnî berden ve selâmen alâ İbrâhîm.',
    keyVerseTranslation:
      'Biz de şöyle buyurduk: Ey ateş! İbrâhim’e karşı serin ve esenlik ol!',
    keyVerseRef: 'Enbiyâ Suresi, 21/69',
    lessons: [
      'Allah’a tam tevekkül eden kulu, dünyanın bütün ateşleri birleşse yakamaz.',
      'İman körü körüne taklit değil, akıl ve kalp ile hakikati aramaktır.',
      'Zorbalık karşısında hakikati savunanlar daima ilahi yardım görür.',
    ],
    storyDua: {
      title: 'Hz. İbrâhim’in (a.s.) Hikmet ve Salihlerle Olma Duası',
      arabicText: 'رَبِّ هَبْ لِي حُكْمًا وَأَلْحِقْنِي بِالصَّالِحِينَ، وَاجْعَلْ لِي لِسَانَ صِدْقٍ فِي الْآخِرِينَ',
      transliteration: 'Rabbi heb lî hükmen ve elhıknî bis-sâlihîn, vec‘al lî lisâne sıdkın fil-âhirîn.',
      translation: 'Rabbim! Bana hikmet bağışla, beni salihlerin arasına kat ve sonra gelecek nesiller içinde beni güzel bir adla anılanlardan eyle!',
      source: 'Şuarâ Suresi, 26/83–84',
    },
  },
  {
    id: 'kissa-ibrahim-ismail-kabe',
    title: 'Hz. İbrâhim ve Hz. İsmâil (a.s.) — Teslimiyet ve Kâbe’nin İnşası',
    subtitle: 'Zemzem mucizesi, Kurban imtihanı ve yeryüzünün ilk mabedi',
    category: 'peygamberler',
    surahRef: 'Bakara 125–129 • Sâffât 99–111',
    surahNumber: 37,
    summary:
      'Hz. İbrâhim ve oğlu Hz. İsmâil, büyük teslimiyet imtihanını başarıyla verdikten sonra Kâbe’nin temellerini yükselttiler ve kıyamete dek sürecek dualar ettiler.',
    narrative: [
      'Hz. İbrâhim (a.s.), Allah’ın emriyle eşi Hz. Hâcer’i ve bebek yaştaki oğlu Hz. İsmâil’i o gün susuz bir vadi olan Mekke’ye bıraktı. Hz. Hâcer’in Safâ ile Merve arasındaki telaşlı arayışının ardından Allah Teâlâ bebek İsmâil’in ayakları dibinden Zemzem suyunu fışkırttı.',
      'Hz. İsmâil büyüyüp babasının yanında koşacak çağa geldiğinde, Hz. İbrâhim rüyasında oğlunu kurban ettiğini gördü. Durumu oğluna açtığında Hz. İsmâil “Babacığım, emrolunduğun şeyi yap; inşallah beni sabredenlerden bulacaksın” diyerek tarihin en büyük teslimiyetini gösterdi. Allah Teâlâ onların sadakatini kabul etti ve gökten bir kurbanlık koç ihsan etti.',
      'Ardından baba ve oğul omuz omuza vererek Kâbe-i Muazzama’nın temellerini yükselttiler ve “Rabbimiz, bizden kabul buyur!” diye dua ederek tüm insanlığın kıblesini inşa ettiler.',
    ],
    keyVerseArabic: 'وَإِذْ يَرْفَعُ إِبْرَاهِيمُ الْقَوَاعِدَ مِنَ الْبَيْتِ وَإِسْمَاعِيلُ رَبَّنَا تَقَبَّلْ مِنَّا إِنَّكَ أَنْتَ السَّمِيعُ الْعَلِيمُ',
    keyVerseTranslit: 'Ve iz yerfe‘u İbrâhîmül-kavâ‘ide minel-beyti ve İsmâ‘îlü Rabbenâ tekabbel minnâ inneke entes-semî‘ul-alîm.',
    keyVerseTranslation:
      'Hani İbrâhim, İsmâil ile birlikte Beyt’in (Kâbe’nin) temellerini yükseltirken şöyle dua ediyorlardı: Rabbimiz! Bizden kabul buyur; şüphesiz Sen hakkıyla işitensin, bilensin.',
    keyVerseRef: 'Bakara Suresi, 2/127',
    lessons: [
      'Gerçek teslimiyet, en sevdiğini dahi Allah’ın rızasının önüne geçirmemektir.',
      'Gayret (Safâ-Merve sa’yi) kuldan, bereket ve mucize (Zemzem) Allah’tandır.',
      'Yapılan her hayırlı işin ardından “Rabbimiz, bizden kabul eyle” diye tevazuyla dua edilmelidir.',
    ],
  },
  {
    id: 'kissa-lut',
    title: 'Hz. Lût (a.s.) — Ahlak ve Temiz Toplum Mücadelesi',
    subtitle: 'Fıtratı koruma çağrısı ve ilahi adaletin tecellisi',
    category: 'peygamberler',
    surahRef: 'Hûd 77–83 • Şuarâ 160–175',
    surahNumber: 11,
    summary:
      'Hz. Lût, ahlaki çöküntüye sürüklenen kavmini tertemiz bir hayata çağırdı. İlahi uyarıları dinlemeyen kavim helak olurken, Hz. Lût ve inananlar seher vaktinde kurtarıldı.',
    narrative: [
      'Hz. Lût (a.s.), amcası Hz. İbrâhim ile aynı dönemde Sodom bölgesine peygamber olarak gönderildi. Kavmi daha önce hiçbir toplumun yapmadığı ağır ahlaksızlıkları ve yol kesiciliği sıradanlaştırmıştı.',
      'Hz. Lût onları yıllarca sabırla uyararak Allah’tan sakınmaya ve temiz fıtrata dönmeye çağırdı; ancak onlar “Eğer vazgeçmezsen seni şehrimizden kovarız” diye tehdit ettiler.',
      'Nihayet Allah’ın gönderdiği melekler Hz. Lût’a gelerek ailesiyle birlikte gece yarısı şehirden ayrılmasını bildirdiler. Seher vakti ilahi azap gerçekleştiğinde Hz. Lût ve ona inananlar emniyet içinde kurtuldu.',
    ],
    keyVerseArabic: 'رَبِّ نَجِّنِي وَأَهْلِي مِمَّا يَعْمَلُونَ',
    keyVerseTranslit: 'Rabbi neccinî ve ehlî mimmâ ya‘melûn.',
    keyVerseTranslation:
      'Rabbim! Beni ve ailemi onların yaptıkları kötülüklerden kurtar!',
    keyVerseRef: 'Şuarâ Suresi, 26/169',
    lessons: [
      'Aile ve toplumun manevi temizliğini korumak her mü’minin temel sorumluluğudur.',
      'Çoğunluğun yanlışa sapması, yanlışı asla doğru kılmaz.',
      'Zor zamanlarda ailemiz için “Rabbim beni ve ailemi kötülüklerden koru” duasına sarılmalıyız.',
    ],
  },
  {
    id: 'kissa-yusuf',
    title: 'Hz. Yûsuf (a.s.) — Kıssaların En Güzeli (Ahsenü’l-Kasas)',
    subtitle: 'Kuyudan zindana, zindandan Mısır’ın yönetimine uzanan sabır ve iffet destanı',
    category: 'peygamberler',
    surahRef: 'Yûsuf Suresi, 12/1–111',
    surahNumber: 12,
    summary:
      'Kardeşlerinin kıskançlığıyla kuyuya atılan, köle olarak satılan, iffeti yüzünden yıllarca zindanda kalan Hz. Yûsuf; sabrı, affediciliği ve tevekkülüyle Mısır’a sultan olup babası Hz. Ya‘kûb’a kavuştu.',
    narrative: [
      'Kur’an-ı Kerim’de “Ahsenü’l-Kasas” (Kıssaların En Güzeli) diye nitelendirilen Hz. Yûsuf’un (a.s.) hayatı, çocukluğunda gördüğü bir rüya ile başlar. Babası Hz. Ya‘kûb’a “Babacığım, rüyamda on bir yıldızın, güneşin ve ayın bana secde ettiklerini gördüm” dediğinde, Hz. Ya‘kûb bu büyük müjdeyi kardeşlerine anlatmamasını tembihledi. Ancak kardeşleri babalarının Yûsuf’a duyduğu özel sevgiyi kıskanarak onu kırlara götürüp derin ve karanlık bir kuyuya attılar, babalarına da “Onu kurt yedi” diyerek kan sürülmüş gömleğini getirdiler. Hz. Ya‘kûb ise “Bana düşen artık güzel bir sabırdır (Sabr-ı Cemîl)” diyerek Rabbine sığındı.',
      'Kuyunun başından geçen bir kervan su çekmek için kovasını sarkıttığında Hz. Yûsuf’u buldu ve onu Mısır’da az bir bedelle Mısır Azîzi’nin (vezirinin) konağına sattı. Allah Teâlâ orada Hz. Yûsuf’a hikmet, ilim ve rüyaların yorumunu öğretti. Gençlik çağına ulaştığında konağın hanımı tarafından büyük bir günaha ve iffet imtihanına davet edildiğinde Hz. Yûsuf “Allah’a sığınırım! Zindan, beni çağırdıkları günahtan bana daha sevimlidir” diyerek tertemiz kalmayı seçti ve suçsuz olduğu açıkça bilinmesine rağmen yıllarca zindana atıldı.',
      'Hz. Yûsuf zindanda dahi umutsuzluğa kapılmadı; güzel ahlakıyla herkesin güvenini kazandı ve kendisine rüyalarını soran iki zindan arkadaşına önce tevhid inancını anlattı, ardından rüyalarını birebir doğru şekilde yorumladı. Yıllar sonra Mısır Kralı yedi semiz ineği yiyen yedi cılız inek ile yedi yeşil ve yedi kuru başak rüyasını görüp kimse yorumlayamayınca zindandaki Hz. Yûsuf hatırlandı. Hz. Yûsuf, yedi yıl bolluk ardından yedi yıl şiddetli kıtlık geleceğini ve başakların sapında saklanarak ülkenin kurtulacağını bildirdi.',
      'Zindandan çıkmadan önce yıllar önceki iftiradan tamamen aklanmasını isteyen Hz. Yûsuf’un masumiyeti bütün Mısır önünde tescillendi ve Kral onu ülkenin hazine ve gıda yönetiminin başına getirdi. Kıtlık yılları gelip çevre beldelerden insanlar erzak almak için Mısır’a akın ettiğinde, Hz. Yûsuf’un kendi kardeşleri de yardım istemek için huzuruna geldiler. Hz. Yûsuf onları hemen tanıdı ama onlar kendisini tanıyamadılar.',
      'Nihayet hakikat ortaya çıkıp kardeşleri mahcubiyetle başlarını eğdiklerinde, Hz. Yûsuf intikam almak yerine tarihin en yüce affediciliğini gösterdi: “Bugün size hiçbir kınama yoktur; Allah sizi bağışlasın, O merhametlilerin en merhametlisidir.” Ardından gömleğini babasına gönderdi; yıllardır Yûsuf’un hasretiyle ağlamaktan gözleri kapanan Hz. Ya‘kûb’un gözleri o gömlek yüzüne sürülür sürülmez açıldı. Bütün aile Mısır’da buluştuğunda anne-babası ve on bir kardeşi ona saygıyla eğildiler ve çocukluk rüyası böylece eksiksiz gerçekleşti.',
    ],
    keyVerseArabic: 'إِنَّهُ مَنْ يَتَّقِ وَيَصْبِرْ فَإِنَّ اللَّهَ لَا يُضِيعُ أَجْرَ الْمُحْسِنِينَ',
    keyVerseTranslit: 'İnnehû men yettekı ve yasbir fe-innallâhe lâ yudî‘u ecral-muhsinîn.',
    keyVerseTranslation:
      'Kim Allah’tan sakınır (takvalı olur) ve sabrederse, şüphesiz Allah iyilik yapanların mükâfatını asla zayi etmez.',
    keyVerseRef: 'Yûsuf Suresi, 12/90',
    lessons: [
      'Karanlık bir kuyunun veya haksız bir zindanın ardında Allah’ın büyük bir hikmeti ve yükselişi olabilir.',
      'İffet, dürüstlük ve takva insanı dünyada da ahirette de aziz kılar.',
      'Güç eline geçtiğinde affedebilmek, olgunluğun ve peygamber ahlakının zirvesidir.',
    ],
    storyDua: {
      title: 'Hz. Yûsuf’un (a.s.) Şükür ve İmanla Son Nefes Duası',
      arabicText: 'فَاطِرَ السَّمَاوَاتِ وَالْأَرْضِ أَنْتَ وَلِيِّي فِي الدُّنْيَا وَالْآخِرَةِ تَوَفَّنِي مُسْلِمًا وَأَلْحِقْنِي بِالصَّالِحِينَ',
      transliteration: 'Fâtıras-semâvâti vel-ard, ente veliyyî fid-dünyâ vel-âhirah, teveffenî müslimen ve elhıknî bis-sâlihîn.',
      translation: 'Ey gökleri ve yeri yoktan var eden! Dünyada da ahirette de benim dostum ve yardımcım Sensin. Canımı Müslüman olarak al ve beni salihlerin arasına kat!',
      source: 'Yûsuf Suresi, 12/101',
    },
  },
  {
    id: 'kissa-eyyub',
    title: 'Hz. Eyyûb (a.s.) — Sabır ve Şifa Abidesi',
    subtitle: 'Malını, sağlığını ve yakınlarını kaybettiğinde dahi şikâyet etmeyen kul',
    category: 'peygamberler',
    surahRef: 'Enbiyâ 83–84 • Sâd 41–44',
    surahNumber: 21,
    summary:
      'Ağır hastalık ve kayıplarla imtihan edilen Hz. Eyyûb, Rabbine edeple yakardı. Allah Teâlâ ayağını yere vurmasıyla çıkan şifalı suyla ona sağlığını ve kaybettiklerinin iki katını ihsan etti.',
    narrative: [
      'Hz. Eyyûb (a.s.) geniş mal varlığı, kalabalık ailesi ve sıhhatiyle şükreden bir peygamberdi. Allah Teâlâ onu ağır bir hastalık ve büyük kayıplarla imtihan etti. Uzun yıllar süren bu sıkıntı boyunca dilinden ne bir isyan ne de bir şikâyet döküldü; vefalı eşi dışında neredeyse kimse yanında kalmadı.',
      'Nihayet ibadetlerini yapmakta zorlanacak hale gelince büyük bir edep içinde Rabbine şöyle yakardı: “Rabbim, bana zarar dokundu; Sen ise merhametlilerin en merhametlisisin.”',
      'Allah Teâlâ bu içten duaya anında karşılık verdi: “Ayağını yere vur! İşte yıkanacak ve içilecek serin bir su!” Hz. Eyyûb o suyla yıkandığında bütün yaraları ve hastalıkları tamamen iyileşti, Allah ona hem ailesini hem de nimetlerini iki katıyla geri lütfetti.',
    ],
    keyVerseArabic: 'وَأَيُّوبَ إِذْ نَادَى رَبَّهُ أَنِّي مَسَّنِيَ الضُّرُّ وَأَنْتَ أَرْحَمُ الرَّاحِمِينَ',
    keyVerseTranslit: 'Ve Eyyûbe iz nâdâ Rabbehû ennî messeniyed-durru ve ente erhamür-râhimîn.',
    keyVerseTranslation:
      'Eyyûb’u da an! Hani o Rabbine şöyle niyaz etmişti: Bana gerçekten zarar (hastalık) dokundu; Sen ise merhametlilerin en merhametlisisin.',
    keyVerseRef: 'Enbiyâ Suresi, 21/83',
    lessons: [
      'Dua ederken isyan etmeden, halini edeple Allah’a arz etmek en güzel kulluk tavrıdır.',
      'Hastalık ve darlık dönemleri sabırla karşılandığında büyük bir arınmaya ve mükâfata dönüşür.',
      'Allah dilediğinde tek bir anda hem şifa hem de kat kat bereket verir.',
    ],
  },
  {
    id: 'kissa-suayb',
    title: 'Hz. Şuayb (a.s.) ve Medyen — Ticarette Dürüstlük',
    subtitle: 'Ölçü ve tartıda adaletin peygamberi',
    category: 'peygamberler',
    surahRef: 'Hûd 84–95 • A‘râf 85–93',
    surahNumber: 11,
    summary:
      'Medyen halkı ticarette ölçü ve tartıyı eksik tutarak haksız kazanç sağlıyordu. Hz. Şuayb onları helal kazanca ve adalete çağırdı; dinlemeyenler sarsıntı ile helak oldu.',
    narrative: [
      'Medyen halkı, önemli bir ticaret yolu üzerinde yaşadığı için zenginleşmişti; ancak alışverişte ölçüyü ve tartıyı eksik tutarak insanların hakkını yiyorlardı. Hz. Şuayb (a.s.) onlara “Allah’a kulluk edin, ölçüyü ve tartıyı tam yapın, insanların mallarını eksiltmeyin” diyerek hem iman hem de ticaret ahlakını hatırlattı.',
      'Kavmi ise “Ey Şuayb! Namazın mı sana mallarımızda dilediğimiz gibi davranmamızı bırakmamızı emrediyor?” diyerek alay ettiler. Hz. Şuayb onlara “Eğer iman etmişseniz Allah’ın bıraktığı helal kazanç sizin için çok daha hayırlıdır” dedi.',
      'Hakikati reddeden Medyen ve Eyke halkı ilahi azapla karşılaştığında, yalnızca Hz. Şuayb ve dürüst mü’minler kurtuldu.',
    ],
    keyVerseArabic: 'بَقِيَّتُ اللَّهِ خَيْرٌ لَكُمْ إِنْ كُنْتُمْ مُؤْمِنِينَ',
    keyVerseTranslit: 'Bakıyyetullâhi hayrün leküm in küntüm mü’minîn.',
    keyVerseTranslation:
      'Eğer mü’min kimseler iseniz, Allah’ın (helalden) bıraktığı kazanç sizin için çok daha hayırlıdır.',
    keyVerseRef: 'Hûd Suresi, 11/86',
    lessons: [
      'İbadet ile iş ve ticaret ahlakı birbirinden ayrılamaz; namaz insanı dürüstlüğe yöneltir.',
      'Az ama helal olan kazanç, çok ama haram olandan hem dünyada hem ahirette bereketlidir.',
      'Kul hakkına ve ölçü-tartı adaletine riayet etmek toplumun bereketini korur.',
    ],
  },
  {
    id: 'kissa-musa-firavun',
    title: 'Hz. Mûsâ (a.s.) ve Firavun — Kızıldeniz’in Yarılması',
    subtitle: 'Zulme karşı hakikat asası ve “Rabbim benimledir” tevekkülü',
    category: 'peygamberler',
    surahRef: 'Tâhâ 9–79 • Şuarâ 10–68',
    surahNumber: 20,
    summary:
      'Firavun’un sarayında büyüyen Hz. Mûsâ, peygamberlik göreviyle zalim Firavun’un karşısına çıktı. Kızıldeniz kıyısında sıkıştıklarında deniz ikiye yarıldı; inananlar kurtuldu, Firavun boğuldu.',
    narrative: [
      'Mısır’da ilahlık iddiasında bulunan zalim Firavun, İsrâiloğulları’nı köleleştirmiş ve doğan bütün erkek bebeklerin öldürülmesini emretmişti. İşte o korku dolu günlerde doğan Hz. Mûsâ’nın (a.s.) annesine Allah Teâlâ “Onu emzir, korktuğun zaman bir sandığa koyup Nil nehrine bırak; korkma ve üzülme, biz onu sana geri vereceğiz ve peygamberlerden kılacağız” diye ilham etti. İlahi kudretle o sandık doğrudan Firavun’un sarayının kıyısına vurdu; Firavun’un saliha eşi Hz. Âsiye bebeği görünce çok sevdi ve bebek Mûsâ bizzat zalim Firavun’un sarayında, kendi öz annesinin kucağında süt emerek büyüdü.',
      'Gençliğinde bir mazlumu korumaya çalışırken istemeden yaşanan bir olay üzerine Medyen şehrine hicret eden Hz. Mûsâ, orada Hz. Şuayb’ın (a.s.) yanında sekiz-on yıl çobanlık yaparak olgunlaştı ve ailesini kurdu. Mısır’a dönüş yolunda soğuk bir gecede Tûr Dağı eteklerinde uzaktan bir ateş görüp ailesine ısınacak bir kor getirmek için yaklaştığında, mübarek Tuvâ vadisinde Yüce Allah’ın hitabına mazhar oldu ve peygamberlikle görevlendirildi. Rabbimiz ona asasının yılana dönüşmesi ve elinin bembeyaz parlaması mucizelerini verdi, kardeşi Hz. Hârûn’u da ona yardımcı kıldı.',
      'İki kardeş Allah’ın “Firavun’a yumuşak söz söyleyin, belki öğüt alır veya korkar” emriyle saraya gidip onu tevhide ve İsrâiloğulları’na özgürlük vermeye davet ettiler. Kibirlenen Firavun ülkenin en usta sihirbazlarını büyük bir meydanda topladı. Sihirbazlar iplerini ve değneklerini atınca göz boyayan yılanlar gibi göründü; ancak Hz. Mûsâ asasını bıraktığında bütün hileleri yuttu. Hakikati gözleriyle gören sihirbazlar Firavun’un ölüm tehditlerine rağmen o anda secdeye kapanıp “Mûsâ ve Hârûn’un Rabbine iman ettik!” dediler.',
      'Firavun’un zulmü dayanılmaz hale gelince Allah Teâlâ Hz. Mûsâ’ya mü’minlerle birlikte gece vakti Mısır’dan çıkmasını emretti. Bunu haber alan Firavun devasa ordusuyla peşlerine düştü. Sabahın ilk ışıklarıyla iki topluluk birbirini gördüğünde, önlerinde uçsuz bucaksız Kızıldeniz, arkalarında ise kılıçlı Firavun ordusu vardı. İsrâiloğulları paniğe kapılıp “Eyvah, kesinlikle yakalandık!” diye feryat ettiler.',
      'Hz. Mûsâ o an tarihin en güçlü tevekkül sözünü haykırdı: “Asla! Şüphesiz Rabbim benimledir; bana mutlaka bir çıkış yolu gösterecektir!” Allah’ın emriyle asasını denize vurduğunda sular koca dağlar gibi ikiye yarıldı ve ortasında kuru bir yol açıldı. Hz. Mûsâ ve inananlar güven içinde karşı kıyıya geçtiler; peşlerinden hırsla denize giren Firavun ve ordusu ise suların yeniden kapanmasıyla boğulup gitti. Firavun’un cesedi ise bütün insanlara ibret olsun diye kıyıya vurdu.',
    ],
    keyVerseArabic: 'قَالَ كَلَّا إِنَّ مَعِيَ رَبِّي سَيَهْدِينِ',
    keyVerseTranslit: 'Kâle kellâ inne me‘ıye Rabbî seyehdîn.',
    keyVerseTranslation:
      'Mûsâ dedi ki: Hayır (asla yakalanmayacağız)! Şüphesiz Rabbim benimledir; bana mutlaka bir çıkış yolu gösterecektir!',
    keyVerseRef: 'Şuarâ Suresi, 26/62',
    lessons: [
      'Bütün kapılar kapandığında dahi “Rabbim benimledir” diyen kul için denizler yarılır.',
      'Zalimlerin gücü ne kadar büyük görünürse görünsün, sonları mutlaka hüsrandır.',
      'Tebliğde ve insanlarla konuşurken sertlik değil, yumuşak söz (kavl-i leyyin) esastır.',
    ],
    storyDua: {
      title: 'Hz. Mûsâ’nın (a.s.) Gönül Ferahlığı ve İş Kolaylığı Duası',
      arabicText: 'رَبِّ اشْرَحْ لِي صَدْرِي وَيَسِّرْ لِي أَمْرِي وَاحْلُلْ عُقْدَةً مِنْ لِسَانِي يَفْقَهُوا قَوْلِي',
      transliteration: 'Rabbişrah lî sadrî ve yessir lî emrî vahlül ukdeten min lisânî yefkahû kavlî.',
      translation: 'Rabbim! Göğsüme ferahlık ver, işimi bana kolaylaştır, dilimdeki düğümü çöz ki sözümü iyi anlasınlar.',
      source: 'Tâhâ Suresi, 20/25–28',
    },
  },
  {
    id: 'kissa-musa-hizir',
    title: 'Hz. Mûsâ (a.s.) ve Hızır (a.s.) — İlim ve Hikmet Yolculuğu',
    subtitle: 'Görünüşte zor gelen olayların ardındaki ilahi rahmet',
    category: 'peygamberler',
    surahRef: 'Kehf Suresi, 18/60–82',
    surahNumber: 18,
    summary:
      'Hz. Mûsâ ilim öğrenmek için uzun bir yolculuğa çıkıp salih kul Hızır (a.s.) ile buluştu. Gemiyi delme, çocuğu ve yetimlerin duvarını onarma olaylarının ardındaki derin ilahi hikmeti gördü.',
    narrative: [
      'Hz. Mûsâ (a.s.), Allah’ın katından özel bir ilim (ledün ilmi) verilmiş salih kul Hızır (a.s.) ile buluşmak için “İki denizin birleştiği yere varıncaya kadar durmayacağım” diyerek uzun bir yolculuğa çıktı. Buluştuklarında Hızır (a.s.), yapacağı işlerin iç yüzünü açıklamadan önce sabretmesi şartıyla onu yanına aldı.',
      'Yolculuk boyunca Hızır (a.s.) önce yoksulların bindiği gemiyi deldi, ardından görünüşte anlaşılmayan bir hadise yaşandı ve son olarak kendilerini misafir etmeyen bir köyde yıkılmak üzere olan bir duvarı karşılıksız onardı. Hz. Mûsâ her seferinde dayanamayıp sebebini sordu.',
      'Ayrılırken Hızır (a.s.) sırları açıkladı: Gemiyi delmişti çünkü ileride sağlam gemilere zorla el koyan zalim bir kral vardı; duvarı onarmıştı çünkü altında iki yetim çocuğa ait hazine saklıydı ve babaları salih bir kimseydi. Böylece şer gibi görünen pek çok olayın ardında büyük bir ilahi rahmet olduğu anlaşıldı.',
    ],
    keyVerseArabic: 'فَوَجَدَا عَبْدًا مِنْ عِبَادِنَا آتَيْنَاهُ رَحْمَةً مِنْ عِنْدِنَا وَعَلَّمْنَاهُ مِنْ لَدُنَّا عِلْمًا',
    keyVerseTranslit: 'Fe-vecedâ abden min ibâdinâ âteynâhü rahmeten min indinâ ve allemnâhü min ledünnâ ilmâ.',
    keyVerseTranslation:
      'Orada, kendisine katımızdan bir rahmet verdiğimiz ve kendi ilmimizden bir ilim öğrettiğimiz kullarımızdan bir kul buldular.',
    keyVerseRef: 'Kehf Suresi, 18/65',
    lessons: [
      'İnsanın ilmi ne kadar büyük olursa olsun, her bilenin üstünde daha iyi bilen (Allah) vardır.',
      'Başımıza gelen ve ilk anda “neden?” dediğimiz bazı sıkıntılar, bizi daha büyük bir zarardan korumak için olabilir.',
      'Anne-babanın salih ve dürüst yaşaması, vefatlarından sonra bile yetim evlatlarının korunmasına vesile olur.',
    ],
  },
  {
    id: 'kissa-davud-talut',
    title: 'Hz. Dâvûd (a.s.) ve Tâlût–Câlût — İmanla Gelen Zafer',
    subtitle: 'Nice az topluluklar Allah’ın izniyle çok topluluklara galip gelmiştir',
    category: 'peygamberler',
    surahRef: 'Bakara 246–251 • Sâd 17–26',
    surahNumber: 2,
    summary:
      'Tâlût komutasındaki az sayıdaki sabırlı mü’min ordu, zorba Câlût’un dev ordusu karşısında dua ve sebatla durdu. Genç Dâvûd (a.s.) Câlût’u yendi ve Allah ona hikmet ile hükümdarlık verdi.',
    narrative: [
      'Yurtlarından çıkarılan İsrâiloğulları’na komutan olarak ilim ve beden gücü üstün olan Tâlût tayin edildi. Tâlût ordusunu bir nehirle imtihan etti; yalnızca sabırlı ve disiplinli küçük bir grup bu imtihanı geçti.',
      'Câlût’un devasa ordusuyla karşılaştıklarında inananlar “Nice az topluluklar Allah’ın izniyle çok topluluklara galip gelmiştir. Allah sabredenlerle beraberdir!” diyerek “Rabbimiz, üzerimize sabır yağdır ve ayaklarımızı sabit kıl” diye dua ettiler.',
      'Bu ordunun içinde bulunan genç Hz. Dâvûd (a.s.) Allah’ın izniyle Câlût’u mağlup etti. Allah Teâlâ Hz. Dâvûd’a hem peygamberlik, hem Zebûr, hem hikmet hem de demiri elinde yumuşatan bir sanat ve adil bir hükümdarlık ihsan etti.',
    ],
    keyVerseArabic: 'كَمْ مِنْ فِئَةٍ قَلِيلَةٍ غَلَبَتْ فِئَةً كَثِيرَةً بِإِذْنِ اللَّهِ وَاللَّهُ مَعَ الصَّابِرِينَ',
    keyVerseTranslit: 'Kem min fi’etin kalîletin ğalebet fi’eten kesîraten bi-iznillâh, vallâhü me‘as-sâbirîn.',
    keyVerseTranslation:
      'Nice az topluluklar vardır ki, Allah’ın izniyle çok kalabalık topluluklara galip gelmiştir! Allah sabredenlerle beraberdir.',
    keyVerseRef: 'Bakara Suresi, 2/249',
    lessons: [
      'Gerçek üstünlük sayı çokluğunda değil, iman, disiplin, dua ve sabırdadır.',
      'İnsan nefis imtihanını (nehir imtihanını) geçmeden dış dünyadaki büyük zorlukları aşamaz.',
      'Adaletle hükmetmek ve el emeğiyle çalışmak peygamber sünnetidir.',
    ],
  },
  {
    id: 'kissa-suleyman',
    title: 'Hz. Süleymân (a.s.) — Karınca Vadisi ve Belkıs',
    subtitle: 'Eşsiz bir mülkün başında dahi “Bu Rabbimin lütfudur” diyebilmek',
    category: 'peygamberler',
    surahRef: 'Neml 15–44 • Sâd 30–40',
    surahNumber: 27,
    summary:
      'Rüzgârın, kuşların ve cinlerin emrine verildiği Hz. Süleymân, bir karıncanın sesini duyup ordusunu korudu; Sebe Melikesi Belkıs’ı hikmet ve nezaketle tevhide davet etti.',
    narrative: [
      'Hz. Süleymân’a (a.s.) kuşların dili öğretilmiş, rüzgâr ve muazzam bir saltanat emrine verilmişti. Ordusuyla Karınca Vadisi’nden geçerken bir karıncanın “Ey karıncalar, yuvalarınıza girin ki Süleymân ve ordusu farkında olmadan sizi ezmesin” dediğini işitti. Buna tebessüm etti ve şükrederek Rabbine niyazda bulundu.',
      'Hüdhüd kuşu aracılığıyla güneşe tapan Sebe Melikesi Belkıs’tan haberdar olunca ona “Bismillâhirrahmânirrahîm” ile başlayan hikmetli bir davet mektubu gönderdi. Belkıs’ın gönderdiği kıymetli hediyelere tenezzül etmeyip “Allah’ın bana verdiği nimetler sizin verdiklerinizden daha hayırlıdır” dedi.',
      'Belkıs saraya geldiğinde kendi tahtının göz açıp kapayıncaya kadar oraya getirildiğini görünce, Hz. Süleymân’ın kibirlenmek yerine “Bu, şükür mü edeceğim yoksa nankörlük mü edeceğim diye beni sınayan Rabbimin lütfudur” sözündeki hikmeti gördü ve “Âlemlerin Rabbi olan Allah’a teslim oldum” diyerek iman etti.',
    ],
    keyVerseArabic: 'هَذَا مِنْ فَضْلِ رَبِّي لِيَبْلُوَنِي أَأَشْكُرُ أَمْ أَكْفُرُ',
    keyVerseTranslit: 'Hâzâ min fadli Rabbî li-yeblüvenî e-eşküru em ekfür.',
    keyVerseTranslation:
      'Bu, şükür mü edeceğim yoksa nankörlük mü edeceğim diye beni imtihan etmek üzere Rabbimin bana olan lütfudur.',
    keyVerseRef: 'Neml Suresi, 27/40',
    lessons: [
      'Büyük nimetlere ve makamlara kavuşunca “Ben başardım” değil, “Bu Rabbimin lütfudur” demek gerekir.',
      'Gerçek güç, en küçük bir canlıyı (karıncayı) dahi incitmemeye özen göstermektir.',
      'Şükür, nimetin devamının ve bereketinin anahtarıdır.',
    ],
    storyDua: {
      title: 'Hz. Süleymân’ın (a.s.) Şükür ve Salih Amel Duası',
      arabicText: 'رَبِّ أَوْزِعْنِي أَنْ أَشْكُرَ نِعْمَتَكَ الَّتِي أَنْعَمْتَ عَلَيَّ وَعَلَى وَالِدَيَّ وَأَنْ أَعْمَلَ صَالِحًا تَرْضَاهُ وَأَدْخِلْنِي بِرَحْمَتِكَ فِي عِبَادِكَ الصَّالِحِينَ',
      transliteration: 'Rabbi evzi‘nî en eşküra ni‘metekelletî en‘amte aleyye ve alâ vâlideyye ve en a‘mele sâlihan terdâhü ve edhılnî bi-rahmetike fî ibâdikes-sâlihîn.',
      translation: 'Rabbim! Bana ve anne-babama verdiğin nimetlere şükretmemi ve razı olacağın salih ameller işlememi bana ilham et; rahmetinle beni salih kullarının arasına kat!',
      source: 'Neml Suresi, 27/19',
    },
  },
  {
    id: 'kissa-yunus',
    title: 'Hz. Yûnus (a.s.) — Balığın Karnında Karanlıktan Kurtuluş',
    subtitle: 'Üç kat karanlıkta yapılan tesbih ve tüm mü’minlere kurtuluş müjdesi',
    category: 'peygamberler',
    surahRef: 'Enbiyâ 87–88 • Sâffât 139–148',
    surahNumber: 21,
    summary:
      'Kavmine öfkelenip izinsiz ayrılan Hz. Yûnus denizde büyük bir balığın karnına düştü. Orada yaptığı samimi tesbih ve tövbe ile kurtuldu; kavmi de tövbe ederek azaptan kurtulan tek kavim oldu.',
    narrative: [
      'Hz. Yûnus (a.s.), Ninova halkını uzun süre hakka davet etti. İnanmamaları üzerine ilahi emri beklemeden öfkeyle şehri terk edip bir gemiye bindi. Denizde fırtına kopup kur’a çekilince ismi çıkan Hz. Yûnus denize atıldı ve Allah’ın emriyle büyük bir balık onu incitmeden yuttu.',
      'Gecenin karanlığı, denizin karanlığı ve balığın karnının karanlığı içinde tam bir çaresizlikle Rabbine yöneldi: “Senden başka ilah yoktur, Seni bütün noksanlıklardan tenzih ederim; şüphesiz ben zalimlerden oldum!”',
      'Kur’an-ı Kerim, eğer o Allah’ı tesbih edenlerden olmasaydı kıyamete kadar balığın karnında kalacağını bildirir. Allah Teâlâ onun duasına icabet edip onu sağ salim sahile çıkardı ve “İşte biz mü’minleri böyle kurtarırız!” buyurarak bu duanın kıyamete kadar tüm inananlar için bir kurtuluş vesilesi olduğunu müjdeledi.',
    ],
    keyVerseArabic: 'فَنَادَى فِي الظُّلُمَاتِ أَنْ لَا إِلَهَ إِلَّا أَنْتَ سُبْحَانَكَ إِنِّي كُنْتُ مِنَ الظَّالِمِينَ',
    keyVerseTranslit: 'Fe-nâdâ fiz-zulümâti en lâ ilâhe illâ ente sübhâneke innî küntü minez-zâlimîn.',
    keyVerseTranslation:
      'Karanlıklar içinde şöyle niyaz etti: Senden başka hiçbir ilah yoktur! Seni tenzih ederim; gerçekten ben kendine zulmedenlerden oldum!',
    keyVerseRef: 'Enbiyâ Suresi, 21/87',
    lessons: [
      'En koyu çaresizlik ve darlık anında dahi Allah’ın rahmet kapısı ardına kadar açıktır.',
      'İnsanın kendi hatasını itiraf ederek Allah’ı tesbih etmesi, duanın kabulünün en güçlü anahtarıdır.',
      '“İşte biz mü’minleri böyle kurtarırız” ayeti, bu duayı okuyan her mü’mine ilahi bir umut müjdesidir.',
    ],
    storyDua: {
      title: 'Hz. Yûnus’un (a.s.) Sıkıntıdan Kurtuluş Duası',
      arabicText: 'لَا إِلَهَ إِلَّا أَنْتَ سُبْحَانَكَ إِنِّي كُنْتُ مِنَ الظَّالِمِينَ',
      transliteration: 'Lâ ilâhe illâ ente sübhâneke innî küntü minez-zâlimîn.',
      translation: 'Senden başka ilah yoktur, Seni bütün noksanlıklardan tenzih ederim; şüphesiz ben nefsime zulmedenlerden oldum.',
      source: 'Enbiyâ Suresi, 21/87',
    },
  },
  {
    id: 'kissa-meryem-isa',
    title: 'Hz. Zekeriyyâ, Hz. Meryem ve Hz. Îsâ (a.s.) — Dua ve Mucize',
    subtitle: 'İmkânsız görünende Allah’ın kudreti, iffet ve şefkat',
    category: 'peygamberler',
    surahRef: 'Meryem 1–36 • Âl-i İmrân 35–49',
    surahNumber: 19,
    summary:
      'İlerlemiş yaşına rağmen dua eden Hz. Zekeriyyâ’ya Hz. Yahyâ müjdelendi. İffet abidesi Hz. Meryem’e ise babasız olarak Hz. Îsâ (a.s.) ihsan edildi ve beşikte konuşarak annesini temize çıkardı.',
    narrative: [
      'Hz. Meryem, annesinin adağı üzerine Beytü’l-Makdis’te ibadete adanarak yetişti. Onun bakımını üstlenen Hz. Zekeriyyâ (a.s.), mihraba her girdiğinde Hz. Meryem’in yanında mevsimsiz rızıklar gördü ve bunun Allah katından olduğunu işitince ellerini açıp ilerlemiş yaşına rağmen salih bir evlat diledi; Allah ona Hz. Yahyâ’yı (a.s.) müjdeledi.',
      'Hz. Meryem bir gün ibadet için çekildiği yerde Cebrâil (a.s.) ona tertemiz bir erkek evlat (Hz. Îsâ) müjdeledi. Doğum sancısı geldiğinde hurma ağacının altında gözyaşlarıyla dua ederken, Allah ona altından bir su kaynağı akıttı ve hurma dalını silkelemesiyle taze hurmalar lütfetti.',
      'Kavmi ona iftira etmeye kalkıştığında Hz. Meryem yalnızca beşikteki bebeği işaret etti. Allah’ın mucizesiyle beşikte konuşan Hz. Îsâ (a.s.): “Şüphesiz ben Allah’ın kuluyum; O bana Kitab’ı verdi ve beni peygamber kıldı” diyerek annesinin iffetini cümle âleme ilan etti.',
    ],
    keyVerseArabic: 'قَالَ إِنِّي عَبْدُ اللَّهِ آتَانِيَ الْكِتَابَ وَجَعَلَنِي نَبِيًّا',
    keyVerseTranslit: 'Kâle innî abdullâhi âtâniyel-kitâbe ve ce‘alenî nebiyyâ.',
    keyVerseTranslation:
      'Beşikteki çocuk (Hz. Îsâ) şöyle dedi: Şüphesiz ben Allah’ın kuluyum; O bana Kitab’ı verdi ve beni bir peygamber kıldı.',
    keyVerseRef: 'Meryem Suresi, 19/30',
    lessons: [
      'Allah’ın kudreti için “imkânsız” diye bir şey yoktur; sebepler tükense de dua kapısı açıktır.',
      'Hurma dalını silkeleme emri, mucize anında bile kulun elinden gelen gayreti göstermesi gerektiğini öğretir.',
      'İffet ve sadakatle Allah’a sığınan kulu, Rabbimiz bizzat savunur ve temize çıkarır.',
    ],
  },

  // ==================== SALİH KULLAR & TOPLULUKLAR (4) ====================
  {
    id: 'kissa-ashabi-kehf',
    title: 'Ashâb-ı Kehf (Mağara Arkadaşları) — İman İçin Hicret',
    subtitle: 'Zalim düzene boyun eğmeyen yiğit gençler ve 309 yıllık uyku mucizesi',
    category: 'salihler',
    surahRef: 'Kehf Suresi, 18/9–26',
    surahNumber: 18,
    summary:
      'İmanlarını korumak için putperest şehri terk edip bir mağaraya sığınan gençler, Allah’ın rahmetiyle 309 yıl boyunca korundular ve uyandıklarında yeniden dirilişin canlı bir delili oldular.',
    narrative: [
      'Zalim bir kralın halkı putlara tapmaya zorladığı bir şehirde, kalpleri imanla dolu bir grup yiğit genç ayağa kalkarak “Bizim Rabbimiz göklerin ve yerin Rabbidir; O’ndan başkasına asla kulluk etmeyiz” dediler.',
      'Canlarını ve imanlarını korumak için köpekleri Kıtmîr ile birlikte bir mağaraya sığındılar ve “Rabbimiz, bize katından rahmet ver ve işimizde bize doğru yolu kolaylaştır” diye dua ettiler.',
      'Allah Teâlâ onların kulaklarını dış dünyaya kapattı, güneşin ışığını mağaraya zarar vermeyecek şekilde yönlendirdi ve onları tam 309 yıl boyunca uyutarak muhafaza etti. Uyandıklarında yalnızca bir gün ya da daha az uyuduklarını sandılar; böylece Allah’ın öldükten sonra diriltme vaadinin hak olduğu bütün insanlara gösterildi.',
    ],
    keyVerseArabic: 'رَبَّنَا آتِنَا مِنْ لَدُنْكَ رَحْمَةً وَهَيِّئْ لَنَا مِنْ أَمْرِنَا رَشَدًا',
    keyVerseTranslit: 'Rabbenâ âtinâ min ledünke rahmeten ve heyyi’ lenâ min emrinâ raşedâ.',
    keyVerseTranslation:
      'Rabbimiz! Bize kendi katından bir rahmet ver ve içinde bulunduğumuz şu durumda bize doğru yolu (kurtuluşu) kolaylaştır!',
    keyVerseRef: 'Kehf Suresi, 18/10',
    lessons: [
      'İmanını ve değerlerini korumak için fedakârlık yapan gençlere Allah bizzat rahmetiyle sahip çıkar.',
      'İyi ve salih arkadaş çevresi, insanın dinini ve ahlakını korumasında en büyük kalkandır.',
      'Gelecek için konuşurken daima “İnşallah (Allah dilerse)” demek Kur’an edebidir (Kehf 23–24).',
    ],
    storyDua: {
      title: 'Ashâb-ı Kehf’in Rahmet ve Çıkış Yolu Duası',
      arabicText: 'رَبَّنَا آتِنَا مِنْ لَدُنْكَ رَحْمَةً وَهَيِّئْ لَنَا مِنْ أَمْرِنَا رَشَدًا',
      transliteration: 'Rabbenâ âtinâ min ledünke rahmeten ve heyyi’ lenâ min emrinâ raşedâ.',
      translation: 'Rabbimiz! Bize katından rahmet ver ve işimizde bize doğruyu ve kurtuluşu kolaylaştır!',
      source: 'Kehf Suresi, 18/10',
    },
  },
  {
    id: 'kissa-zulkarneyn',
    title: 'Zülkarneyn (a.s.) — Adaletli Yönetim ve İyilik Seddi',
    subtitle: 'Yeryüzünde imkân ve güç sahibi olunca zulüm değil adalet dağıtmak',
    category: 'salihler',
    surahRef: 'Kehf Suresi, 18/83–98',
    surahNumber: 18,
    summary:
      'Allah’ın kendisine yeryüzünde büyük imkânlar verdiği Zülkarneyn, batıdan doğuya adaletle hükmetti; mazlum bir halkı Ye’cûc ve Me’cûc’ün bozgunculuğundan korumak için demir ve bakırdan sağlam bir sed inşa etti.',
    narrative: [
      'Allah Teâlâ salih bir hükümdar olan Zülkarneyn’e yeryüzünde büyük güç ve sebepler lütfetti. O, bu kudreti kibirlenmek için değil; zulmü engellemek ve iyileri korumak için kullandı. Gittiği her yerde “Kim zulmederse cezasını görür; kim de iman edip salih amel işlerse ona en güzel karşılık vardır” ilkesiyle hükmetti.',
      'İki dağ arasındaki bir geçide vardığında, Ye’cûc ve Me’cûc’ün bozgunculuğundan şikâyet eden çaresiz bir toplulukla karşılaştı. Halk sed yapması için ona vergi teklif ettiğinde Zülkarneyn “Rabbimin bana verdiği imkân daha hayırlıdır; siz bana sadece beden gücünüzle yardım edin” diyerek karşılık beklemeden harekete geçti.',
      'Demir blokları eritilmiş bakırla kaynaştırarak aşılmaz bir sed inşa etti. Eseri tamamlandığında “Bu Rabbimin bir rahmetidir; Rabbimin vaadi gelince onu yerle bir eder” diyerek bütün başarıyı Allah’a nispet etti.',
    ],
    keyVerseArabic: 'قَالَ هَذَا رَحْمَةٌ مِنْ رَبِّي فَإِذَا جَاءَ وَعْدُ رَبِّي جَعَلَهُ دَكَّاءَ',
    keyVerseTranslit: 'Kâle hâzâ rahmetün min Rabbî fe-izâ câe va‘dü Rabbî ce‘alehû dekkâ’.',
    keyVerseTranslation:
      'Zülkarneyn dedi ki: Bu, Rabbimin bir rahmetidir. Rabbimin vaadi (kıyamet vakti) gelince O, bunu yerle bir eder.',
    keyVerseRef: 'Kehf Suresi, 18/98',
    lessons: [
      'Güç ve makam sahibi olanlar bunu mazlumları korumak ve adaleti yaymak için kullanmalıdır.',
      'Büyük bir eser ortaya koyunca bile kibirlenmeyip “Bu Rabbimin rahmetidir” diyebilmek gerçek olgunluktur.',
      'Sebeplere sımsıkı sarılmak (demir, ateş, ekip çalışması) tevekküle aykırı değil, onun gereğidir.',
    ],
  },
  {
    id: 'kissa-lokman',
    title: 'Hz. Lokmân (a.s.) ve Oğluna Altın Öğütleri',
    subtitle: 'Her anne-babanın evladına öğreteceği ebedi hayat rehberi',
    category: 'salihler',
    surahRef: 'Lokmân Suresi, 31/12–19',
    surahNumber: 31,
    summary:
      'Hikmet verilen salih kul Hz. Lokmân, oğluna şefkatle seslenerek tevhidi, anne-babaya iyiliği, namazı, sabrı, tevazuyu ve güzel konuşmayı öğütledi.',
    narrative: [
      'Allah Teâlâ Hz. Lokmân’a derin bir hikmet vermiş ve “Allah’a şükret” buyurmuştur. Hz. Lokmân, oğlunu karşısına alıp “Yavrucuğum!” diye şefkatle hitap ederek ona bütün bir ömre ışık tutacak prensipleri miras bıraktı.',
      'İlk olarak Allah’a hiçbir şeyi ortak koşmamasını, bir hardal tanesi kadar bile olsa yapılan her iyiliğin ve kötülüğün Allah’ın ilminde olduğunu hatırlattı. Ardından namazı dosdoğru kılmasını, iyiliği emredip kötülükten sakındırmasını ve başına gelen zorluklara sabretmesini öğütledi.',
      'Son olarak insanlara kibirle yüz çevirmemesini, yeryüzünde böbürlenerek yürümemesini, yürüyüşünde ölçülü olmasını ve sesini alçaltarak nezaketle konuşmasını tavsiye etti.',
    ],
    keyVerseArabic: 'يَا بُنَيَّ أَقِمِ الصَّلَاةَ وَأْمُرْ بِالْمَعْرُوفِ وَانْهَ عَنِ الْمُنْكَرِ وَاصْبِرْ عَلَى مَا أَصَابَكَ إِنَّ ذَلِكَ مِنْ عَزْمِ الْأُمُورِ',
    keyVerseTranslit: 'Yâ büneyye ekımis-salâte ve’mur bil-ma‘rûfi venhe anil-münkeri vasbir alâ mâ esâbeke inne zâlike min azmil-ümûr.',
    keyVerseTranslation:
      'Yavrucuğum! Namazı dosdoğru kıl, iyiliği emret, kötülükten sakındır ve başına gelenlere sabret! Şüphesiz bunlar kararlılık gerektiren büyük işlerdendir.',
    keyVerseRef: 'Lokmân Suresi, 31/17',
    lessons: [
      'Evlat terbiyesinde sertlik değil, “Yavrucuğum!” diyen sevgi ve hikmet dili kalbe işler.',
      'Namaz, sabır, tevazu ve nezaket bir mü’minin hem Rabbine hem insanlara karşı kimliğidir.',
      'Kibirli yürümek ve yüksek sesle bağırmak yerine ölçülü ve zarif olmak Kur’an ahlakıdır.',
    ],
  },
  {
    id: 'kissa-uhdud',
    title: 'Ashâb-ı Uhdûd — Ateş Hendeklerinde Sarsılmaz İman',
    subtitle: 'Zulme boyun eğmeyen mü’minlerin ebedi kurtuluşu',
    category: 'salihler',
    surahRef: 'Burûc Suresi, 85/1–11',
    surahNumber: 85,
    summary:
      'Zalim bir kral, yalnızca “Azîz ve Hamîd olan Allah’a iman ettikleri” için mü’minleri ateş dolu hendeklere attı. İmanından dönmeyenler ebedi cennetle müjdelendi.',
    narrative: [
      'Geçmiş ümmetlerden birinde zalim bir hükümdar, halkının tek olan Allah’a iman etmesine tahammül edemedi. Büyük hendekler kazdırıp içlerini tutuşturdu ve imanından dönmeyen herkesi bu ateşlere atmakla tehdit etti.',
      'İman eden kadınlar, erkekler ve çocuklar, geçici dünya hayatı uğruna imanlarından vazgeçmediler. Kur’an-ı Kerim onların tek suçunun “mutlak güç ve övgü sahibi olan Allah’a inanmaları” olduğunu bildirir.',
      'Zalimlerin kendilerini galip sandığı o an, aslında zulmün ebedi yenilgisiydi. Kur’an, iman edip salih amel işleyen o mazlumlar için altlarından ırmaklar akan cennetlerin ve “büyük kurtuluşun” hazırlandığını müjdeledi.',
    ],
    keyVerseArabic: 'وَمَا نَقَمُوا مِنْهُمْ إِلَّا أَنْ يُؤْمِنُوا بِاللَّهِ الْعَزِيزِ الْحَمِيدِ',
    keyVerseTranslit: 'Ve mâ nekamû minhüm illâ en yü’minû billâhil-azîzil-hamîd.',
    keyVerseTranslation:
      'Onlardan (mü’minlerden) intikam almalarının tek sebebi, onların mutlak güç sahibi ve övgüye layık olan Allah’a iman etmeleriydi.',
    keyVerseRef: 'Burûc Suresi, 85/8',
    lessons: [
      'Gerçek başarı dünyadaki geçici üstünlük değil, imanla ve şerefle Allah’ın huzuruna çıkabilmektir.',
      'Allah Teâlâ her zulme şahittir ve mazlumların hakkını asla bırakmaz.',
      'İman, insanı her türlü baskı ve korku karşısında dimdik ayakta tutan en büyük güçtür.',
    ],
  },

  // ==================== İBRETLİK KISSALAR (4) ====================
  {
    id: 'kissa-habil-kabil',
    title: 'Hâbil ve Kâbil — İhlas, Haset ve İnsan Hayatının Kutsallığı',
    subtitle: 'Allah ancak takva sahiplerinden kabul eder',
    category: 'ibretler',
    surahRef: 'Mâide Suresi, 5/27–32',
    surahNumber: 5,
    summary:
      'Hz. Âdem’in iki oğlu Allah’a kurban sundu; samimi olan Hâbil’inki kabul edilince Kâbil hasede kapıldı. Bu kıssa hasedin tehlikesini ve bir insanı yaşatmanın tüm insanlığı yaşatmak gibi olduğunu öğretir.',
    narrative: [
      'Hz. Âdem’in iki oğlu Hâbil ve Kâbil, Allah’a birer kurban (adak) takdim ettiler. Samimiyet ve takva ile en güzelini sunan Hâbil’in adağı kabul edildi; isteksizce sunan Kâbil’inki ise kabul edilmedi. Kâbil kendi hatasını düzeltmek yerine kıskançlığa kapılıp kardeşini tehdit etti.',
      'Hâbil ona büyük bir olgunlukla şöyle karşılık verdi: “Allah ancak takva sahiplerinden kabul eder. Sen beni öldürmek için elini uzatsan bile ben seni öldürmek için sana elimi uzatmam; çünkü ben âlemlerin Rabbi olan Allah’tan korkarım.”',
      'Nefsine yenilen Kâbil kardeşini öldürdü ve ardından büyük bir pişmanlığa düştü. Kur’an bu olayın hemen ardından bütün insanlığa şu ebedi ilkeyi ilan etti: “Kim haksız yere bir cana kıyarsa bütün insanlığı öldürmüş gibidir; kim de bir canı yaşatırsa bütün insanlığı yaşatmış gibidir.”',
    ],
    keyVerseArabic: 'مَنْ قَتَلَ نَفْسًا بِغَيْرِ نَفْسٍ أَوْ فَسَادٍ فِي الْأَرْضِ فَكَأَنَّمَا قَتَلَ النَّاسَ جَمِيعًا وَمَنْ أَحْيَاهَا فَكَأَنَّمَا أَحْيَا النَّاسَ جَمِيعًا',
    keyVerseTranslit: 'Men katele nefsen bi-ğayri nefsin ev fesâdin fil-ardı fe-ke’ennemâ katelen-nâse cemî‘â, ve men ahyâhâ fe-ke’ennemâ ahyen-nâse cemî‘â.',
    keyVerseTranslation:
      'Kim haksız yere bir cana kıyarsa bütün insanları öldürmüş gibi olur. Kim de bir canı kurtarıp yaşatırsa bütün insanları yaşatmış gibi olur.',
    keyVerseRef: 'Mâide Suresi, 5/32',
    lessons: [
      'İbadette ve hayırda kabulün ölçüsü gösteriş değil, kalpteki ihlas ve takvadır.',
      'Haset (kıskançlık), kontrol edilmezse insanı en ağır günahlara sürükleyebilir.',
      'İnsan hayatı kutsaldır; bir insana fayda vermek ve onu yaşatmak bütün insanlığa hizmet gibidir.',
    ],
  },
  {
    id: 'kissa-iki-bahce',
    title: 'İki Bahçe Sahibi — Şükür, Kibir ve “Mâşâallah” Edebi',
    subtitle: 'Malıyla gururlanan adamın bir gecede sönen bahçesi',
    category: 'ibretler',
    surahRef: 'Kehf Suresi, 18/32–44',
    surahNumber: 18,
    summary:
      'Üzüm ve hurmalarla dolu iki bereketli bahçenin sahibi, nimetle şımarıp fakir arkadaşına karşı böbürlendi. “Mâşâallah” demeyi unutan kibirli adamın bahçeleri bir gecede harap oldu.',
    narrative: [
      'Kur’an-ı Kerim, biri çok zengin diğeri mütevazı iki arkadaşı örnek verir. Zengin olanın aralarından ırmaklar akan, üzüm ve hurmalarla dolu muhteşem iki bahçesi vardı. Bir gün malının çokluğuyla gururlanarak arkadaşına “Ben malca senden daha zengin, çevre bakımından daha güçlüyüm; bu bahçenin hiç yok olacağını sanmıyorum” dedi.',
      'Mü’min arkadaşı onu şefkatle uyardı: “Seni topraktan yaratan Rabbini mi inkâr ediyorsun? Bahçene girdiğinde ‘Mâşâallah, lâ kuvvete illâ billâh (Allah’ın dilediği olur, güç ancak Allah’tandır)’ demen gerekmez miydi?”',
      'Gururundan dönmeyen adamın bütün mahsulü bir gecede gelen afetle yerle bir oldu. Sabah çardakları çökmüş bahçesinin başında ellerini ovuşturarak “Keşke Rabbime hiçbir şeyi ortak koşmasaydım!” diye pişmanlıkla haykırdı.',
    ],
    keyVerseArabic: 'وَلَوْلَا إِذْ دَخَلْتَ جَنَّتَكَ قُلْتَ مَا شَاءَ اللَّهُ لَا قُوَّةَ إِلَّا بِاللَّهِ',
    keyVerseTranslit: 'Ve levlâ iz dehalte cenneteke kulte mâ şâallâhü lâ kuvvete illâ billâh.',
    keyVerseTranslation:
      'Bahçene girdiğinde “Mâşâallah! Güç ve kuvvet ancak Allah’ındır” demen gerekmez miydi?',
    keyVerseRef: 'Kehf Suresi, 18/39',
    lessons: [
      'Evinize, işinize veya sevdiğiniz bir nimete baktığınızda “Mâşâallah, lâ kuvvete illâ billâh” demek hem şükür hem bereket vesilesidir.',
      'Dünya malı geçicidir; insanı üstün kılan zenginliği değil, şükrü ve tevazusudur.',
      'Nimet elden gitmeden önce kıymetini bilip paylaşmak gerekir.',
    ],
  },
  {
    id: 'kissa-karun',
    title: 'Kârûn Kıssası — Servetle Şımarmanın İbretli Sonu',
    subtitle: '“Bu bana kendi bilgimle verildi” diyenin yerin dibine batışı',
    category: 'ibretler',
    surahRef: 'Kasas Suresi, 28/76–82',
    surahNumber: 28,
    summary:
      'Hazinelerinin anahtarlarını bile güçlü bir topluluğun zor taşıdığı Kârûn, bütün servetini kendi zekâsına bağlayıp kibirlendi. İlahi adaletle sarayı ve hazineleriyle birlikte yerin dibine geçirildi.',
    narrative: [
      'Kârûn, Hz. Mûsâ’nın kavminden olup olağanüstü bir servete kavuşmuştu; öyle ki hazinelerinin yalnızca anahtarlarını taşımak bile güçlü bir gruba ağır geliyordu. Bilge kimseler ona “Şımarma! Allah’ın sana verdiği bu servetle ahiret yurdunu ara, dünyadan da nasibini unutma; Allah’ın sana iyilik ettiği gibi sen de insanlara iyilik et” diye öğüt verdiler.',
      'Kârûn ise bütün bu nasihatleri küçümseyerek “Bu servet bana yalnızca kendi bilgim ve becerim sayesinde verildi!” dedi. Bir gün bütün süsü ve ihtişamıyla halkın karşısına çıktığında dünya malına özenenler “Keşke Kârûn’a verilen bize de verilseydi” dediler.',
      'Çok geçmeden Allah Teâlâ onu da sarayını da yerin dibine geçirdi. Dün ona gıpta edenler ertesi gün “Demek ki Allah rızkı dilediğine genişletir, dilediğine daraltır; Allah bize lütfetmeseydi bizi de batırırdı” diyerek ibret aldılar.',
    ],
    keyVerseArabic: 'وَابْتَغِ فِيمَا آتَاكَ اللَّهُ الدَّارَ الْآخِرَةَ وَلَا تَنْسَ نَصِيبَكَ مِنَ الدُّنْيَا وَأَحْسِنْ كَمَا أَحْسَنَ اللَّهُ إِلَيْكَ',
    keyVerseTranslit: 'Vebteğı fîmâ âtâkallâhüd-dâral-âhirate ve lâ tense nasîbeke mined-dünyâ ve ahsin kemâ ahsenallâhü ileyk.',
    keyVerseTranslation:
      'Allah’ın sana verdiği şeylerde ahiret yurdunu ara; dünyadan da nasibini unutma. Allah’ın sana iyilik ettiği gibi sen de iyilik et!',
    keyVerseRef: 'Kasas Suresi, 28/77',
    lessons: [
      'İslam zenginliği değil; zenginlikle şımarıp paylaşmamayı ve her şeyi kendinden bilmeyi yerer.',
      'Dünya ve ahiret dengesi: Helalden çalışıp yaşamak ama asıl yatırımı hayır ve ahirete yapmak.',
      'Başkalarının geçici ihtişamına aldanıp imrenmek yerine helal ve huzurlu rızka şükretmelidir.',
    ],
  },
  {
    id: 'kissa-ashabi-fil',
    title: 'Ashâb-ı Fîl (Fil Vakası) — Kâbe’yi Koruyan İlahi Kudret',
    subtitle: 'Ebrehe’nin fillerine karşı Ebâbil kuşları',
    category: 'ibretler',
    surahRef: 'Fîl Suresi, 105/1–5',
    surahNumber: 105,
    summary:
      'Kâbe’yi yıkmak için dev fillerle Mekke’ye yürüyen Ebrehe’nin ordusunu, Allah Teâlâ gönderdiği Ebâbil kuşlarıyla bozguna uğrattı. Bu hadise Peygamber Efendimiz’in (s.a.v.) doğduğu yılda gerçekleşti.',
    narrative: [
      'Yemen valisi Ebrehe, insanların Kâbe’ye olan sevgisini kıskanarak San‘â’da büyük bir kilise yaptırdı; ancak kimse Kâbe’yi bırakıp oraya yönelmeyince Kâbe’yi yıkmak üzere dev fillerle donatılmış büyük bir orduyla Mekke’ye yürüdü.',
      'Mekke’nin lideri Abdülmuttalib, Ebrehe’nin el koyduğu develerini geri istedi. Ebrehe şaşırıp “Ben Kâbe’yi yıkmaya geldim, sen develerini mi istiyorsun?” deyince Abdülmuttalib tarihe geçen şu cevabı verdi: “Ben develerin sahibiyim; Kâbe’nin ise onu mutlaka koruyacak bir Rabbi vardır!”',
      'Ordu Mekke’ye yöneldiğinde filler Kâbe’ye doğru adım atmadı. Ardından Allah Teâlâ üzerlerine gagalarında ve pençelerinde pişmiş taşlar taşıyan sürü sürü Ebâbil kuşlarını gönderdi; yenilmez sanılan ordu bir anda yenilmiş ekin yaprağı gibi dağılıp helak oldu.',
    ],
    keyVerseArabic: 'وَأَرْسَلَ عَلَيْهِمْ طَيْرًا أَبَابِيلَ، تَرْمِيهِمْ بِحِجَارَةٍ مِنْ سِجِّيلٍ',
    keyVerseTranslit: 'Ve ersele aleyhim tayran ebâbîl, termîhim bi-hicâratin min siccîl.',
    keyVerseTranslation:
      'Ve onların üzerine sürü sürü kuşlar gönderdi; onlara pişmiş çamurdan taşlar atıyorlardı.',
    keyVerseRef: 'Fîl Suresi, 105/3–4',
    lessons: [
      'Mukaddes değerlerin gerçek koruyucusu Yüce Allah’tır.',
      'En büyük ordular bile Allah’ın küçücük bir yaratığı (Ebâbil kuşu) karşısında çaresiz kalır.',
      'Bu mucize, aynı yıl dünyayı teşrif eden Hz. Muhammed’in (s.a.v.) peygamberliğinin müjdecisi oldu.',
    ],
  },
];
