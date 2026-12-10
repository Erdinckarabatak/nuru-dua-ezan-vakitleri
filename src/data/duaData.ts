export interface DuaItem {
  id: string;
  category: 'quran' | 'prophet' | 'life' | 'miracle' | 'friday';
  subCategory?: string;
  title: Record<string, string>;
  arabicText: string;
  transliteration: Record<string, string>;
  translation: Record<string, string>;
  reflection: Record<string, string>;
  source: string;
  tags: string[];
}

export const initialDuas: DuaItem[] = [
  {
    id: 'quran-1',
    category: 'quran',
    title: {
      tr: 'Rabbena Atina (Dünya ve Ahiret İyiliği)',
      en: 'Rabbena Atina (Good in this world and hereafter)',
      ar: 'رَبَّنَا آتِنَا فِي الدُّنْيَا حَسَنَةً',
      de: 'Rabbena Atina (Gutes im Diesseits und Jenseits)',
      fr: 'Rabbena Atina (Le bien ici-bas et dans l\'au-delà)',
      es: 'Rabbena Atina (El bien en este mundo y en el más allá)',
      id: 'Rabbena Atina (Kebaikan di Dunia dan Akhirat)',
      ru: 'Раббена атина (Благо в этом мире и в ахирате)',
      ur: 'ربنا آتنا (دنیا اور آخرت کی بھلاّئی)',
      ms: 'Rabbena Atina (Kebaikan di Dunia dan Akhirat)'
    },
    arabicText: 'رَبَّنَا آتِنَا فِي الدُّنْيَا حَسَنَةً وَفِي الْآخِرَةِ حَسَنَةً وَقِنَا عَذَابَ النَّارِ',
    transliteration: {
      tr: 'Rabbena atina fid-dunya haseneten ve fil-ahireti haseneten ve gina azaben-nar.',
      en: 'Rabbena atina fid-dunya hasanatan wa fil-akhirati hasanatan wa qina \'azaban-nar.',
      ar: 'رَبَّنَا آتِنَا فِي الدُّنْيَا حَسَنَةً وَفِي الْآخِرَةِ حَسَنَةً وَقِنَا عَذَابَ النَّارِ',
      de: 'Rabbena atina fid-dunya hasaneten wa fil-akhirati hasaneten wa qina azaban-nar.',
      fr: 'Rabbena atina fid-dunya hasanatan wa fil-akhirati hasanatan wa qina azaban-nar.',
      es: 'Rabbena atina fid-dunya hasanatan wa fil-akhirati hasanatan wa qina azaban-nar.',
      id: 'Rabbena atina fid-dunya hasanah wa fil-akhirati hasanah wa qina azaban-nar.',
      ru: 'Раббена атина фид-дунья хасанатах ва филь-ахирати хасанатах ва кина азабан-нар.',
      ur: 'ربنا آتنا فی الدنیا حسنة وفی الآخرة حسنة وقنا عذاب النار',
      ms: 'Rabbena atina fid-dunya hasanah wa fil-akhirati hasanah wa qina azaban-nar.'
    },
    translation: {
      tr: 'Ey Rabbimiz! Bize dünyada da iyilik ver, ahirette de iyilik ver ve bizi cehennem azabından koru.',
      en: 'Our Lord, give us in this world [that which is] good and in the Hereafter [that which is] good and protect us from the punishment of the Fire.',
      ar: 'رَبَّنَا آتِنَا فِي الدُّنْيَا حَسَنَةً وَفِي الْآخِرَةِ حَسَنَةً وَقِنَا عَذَابَ النَّارِ',
      de: 'Unser Herr, gib uns im Diesseits Gutes und im Jenseits Gutes und bewahre uns vor der Strafe des Höllenfeuers.',
      fr: 'Seigneur ! Donne-nous belle part ici-bas, et belle part aussi dans l\'au-delà ; et protège-nous du châtiment du Feu.',
      es: '¡Señor nuestro! Danos el bien en este mundo y el bien en la otra vida, y protégenos del castigo del Fuego.',
      id: 'Ya Tuhan kami, berilah kami kebaikan di dunia dan kebaikan di akhirat dan peliharalah kami dari siksa neraka.',
      ru: 'Господь наш! Даруй нам добра в этом мире и добра в Последней жизни и защити нас от мучений в Огне.',
      ur: 'اے ہمارے رب! ہمیں دنیا میں بھی بھلائی عطا فرما اور آخرت میں بھی بھلائی عطا فرما اور ہمیں آگ کے عذاب سے بچا۔',
      ms: 'Ya Tuhan kami, berilah kami kebaikan di dunia dan kebaikan di akhirat serta peliharalah kami dari azab neraka.'
    },
    reflection: {
      tr: 'Kur\'an\'da en çok yapılan bu dua, hem maddi/manevi dünya mutluluğunu hem de ebedi kurtuluşu kapsayan en kapsamlı yakarıştır.',
      en: 'One of the most comprehensive supplications in the Quran, encompassing both worldly well-being and eternal salvation.',
      ar: 'من أجمع الأدعية في القرآن، جامع لخير الدنيا والآخرة.',
      de: 'Eine der umfassendsten Bitten im Koran für weltliches und ewiges Wohlbefinden.',
      fr: 'L\'une des invocations les plus complètes du Coran, englobant le bonheur terrestre et le salut éternel.',
      es: 'Una de las súplicas más completas del Corán, que abarca el bienestar terrenal y la salvación eterna.',
      id: 'Salah satu doa paling komprehensif dalam Al-Quran yang mencakup kebahagiaan dunia dan keselamatan abadi.',
      ru: 'Одно из самых всеобъемлющих молений в Коране, охватывающее земное благополучие и вечное спасение.',
      ur: 'قرآن پاک کی جامع ترین دعا جو دنیا اور آخرت کی بھلائی کا احاطہ کرتی ہے۔',
      ms: 'Salah satu doa paling menyeluruh di dalam Al-Quran.'
    },
    source: 'Bakara Suresi, 201',
    tags: ['rabbena', 'dünya', 'ahiret', 'genel', 'kuran']
  },
  {
    id: 'quran-2',
    category: 'quran',
    title: {
      tr: 'Hz. Yunus\'un Sıkıntı Duası (La ilahe illa ente)',
      en: 'Prophet Yunus Dua in Distress (La ilaha illa anta)',
      ar: 'دعاء ذي النون (لا إله إلا أنت سبحانك)',
      de: 'Dua von Prophet Yunus in Not',
      fr: 'Invocation de Prophet Yunus dans la détresse',
      es: 'Súplica del Profeta Yunus en la angustia',
      id: 'Doa Nabi Yunus saat Kesulitan',
      ru: 'Моление пророка Юнуса в беде',
      ur: 'حضرت یونس علیہ السلام کی دعا',
      ms: 'Doa Nabi Yunus dalam Kesulitan'
    },
    arabicText: 'لَا إِلَهَ إِلَّا أَنْتَ سُبْحَانَكَ إِنِّي كُنْتُ مِنَ الظَّالِمِينَ',
    transliteration: {
      tr: 'La ilahe illa ente subhaneke inni kuntu minez-zalimin.',
      en: 'La ilaha illa anta subhanaka inni kuntu minaz-zalimin.',
      ar: 'لَا إِلَهَ إِلَّا أَنْتَ سُبْحَانَكَ إِنِّي كُنْتُ مِنَ الظَّالِمِينَ',
      de: 'La ilaha illa anta subhanaka inni kuntu minaz-zalimin.',
      fr: 'La ilaha illa anta subhanaka inni kuntu minaz-zalimin.',
      es: 'La ilaha illa anta subhanaka inni kuntu minaz-zalimin.',
      id: 'La ilaha illa anta subhanaka inni kuntu minaz-zalimin.',
      ru: 'Ла илаха илла анта субханака инни канту миназ-залимин.',
      ur: 'لا الہ الا انت سبحانک انی کنت من الظالمین',
      ms: 'La ilaha illa anta subhanaka inni kuntu minaz-zalimin.'
    },
    translation: {
      tr: 'Senden başka hiçbir ilah yoktur. Seni tenzih ederim; şüphesiz ben zalimlerden oldum.',
      en: 'There is no deity except You; exalted are You. Indeed, I have been of the wrongdoers.',
      ar: 'لَا إِلَهَ إِلَّا أَنْتَ سُبْحَانَكَ إِنِّي كُنْتُ مِنَ الظَّالِمِينَ',
      de: 'Es gibt keinen Gott außer Dir, gepriesen seist Du! Ich war gewiss ungerecht.',
      fr: 'Point de divinité à part Toi ! Gloire à Toi ! J\'ai été du nombre des injustes.',
      es: 'No hay más divinidad que Tú, ¡gloria a Ti! Ciertamente, he sido de los opresores.',
      id: 'Tidak ada tuhan selain Engkau, Maha Suci Engkau, sesungguhnya aku adalah termasuk orang-orang yang zalim.',
      ru: 'Нет божества, кроме Тебя! Пречист Ты! Воистину, я был одним из несправедливых.',
      ur: 'ترجمہ: تیرے سوا کوئی معبود نہیں، تو پاک ہے، بے شک میں ہی ظالموں میں سے ہوا۔',
      ms: 'Tiada tuhan melainkan Engkau, Maha Suci Engkau, sesungguhnya aku adalah dari orang-orang yang zalim.'
    },
    reflection: {
      tr: 'Balığın karnındayken Hz. Yunus\'un okuduğu bu dua, her türlü zorluk, darlık ve sıkıntıdan kurtuluş için en tesirli yakarıştır.',
      en: 'Recited by Prophet Yunus inside the whale, this is the ultimate supplication for relief from distress and hardship.',
      ar: 'دعاء ذي النون في بطن الحوت، فرج الله به همه، وهو مستجاب لكل مكروب.',
      de: 'Das machtvolle Bittgebet in Momenten tiefster Bedrängnis und Sorge.',
      fr: 'L\'invocation invoquée par Jonas dans le ventre de la baleine, soulagement contre toute détresse.',
      es: 'Invocación poderosa para aliviar la angustia y salir de situaciones difíciles.',
      id: 'Doa yang dibaca Nabi Yunus di dalam perut ikan paus sebagai perantara dibebaskan dari kesulitan besar.',
      ru: 'Моление пророка Юнуса в чреве кита — великое средство избавления от любых невзгод.',
      ur: 'مچھلی کے پیٹ میں حضرت یونس کی یہ دعا ہر قسم کی پریشانی سے نجات کا ذریعہ ہے۔',
      ms: 'Doa mujarab untuk melonggarkan segala kesusahan hidup.'
    },
    source: 'Enbiya Suresi, 87',
    tags: ['sıkıntı', 'huzur', 'kurtuluş', 'yunus', 'kuran']
  },
  {
    id: 'prophet-1',
    category: 'prophet',
    title: {
      tr: 'Borçtan ve Hüzünden Kurtulma Duası',
      en: 'Supplication for Relief from Debt and Anxiety',
      ar: 'دعاء الهم والحزن وقضاء الدين',
      de: 'Dua gegen Sorgen, Kummer und Schulden',
      fr: 'Invocation contre l\'anxiété et les dettes',
      es: 'Súplica contra la ansiedad y las deudas',
      id: 'Doa Terbebas dari Utang dan Kecemasan',
      ru: 'Мольба от долгов и тревоги',
      ur: 'قرض اور پریشانی سے نجات کی دعا',
      ms: 'Doa Terlepas dari Hutang dan Kebimbangan'
    },
    arabicText: 'اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنَ الْهَمِّ وَالْحَزَنِ، وَأَعُوذُ بِكَ مِنَ الْعَجْزِ وَالْكَسَلِ، وَأَعُوذُ بِكَ مِنَ الْبُخْلِ وَالْجُبْنِ، وَأَعُوذُ بِكَ مِنْ غَلَبَةِ الدَّيْنِ وَقَهْرِ الرِّجَالِ',
    transliteration: {
      tr: 'Allâhümme innî eûzü bike mine’l-hemmi ve’l-hazen, ve eûzü bike mine’l-aczi ve’l-kesel, ve eûzü bike mine’l-buhli ve’l-cübn, ve eûzü bike min ğalebeti’d-deyni ve kahri’r-ricâl.',
      en: 'Allahumma inni a\'udhu bika minal-hammi wal-hazan, wa a\'udhu bika minal-\'ajzi wal-kasal, wa a\'udhu bika minal-buhli wal-jubn, wa a\'udhu bika min ghalabatid-dayni wa qahrir-rijal.',
      ar: 'اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنَ الْهَمِّ وَالْحَزَنِ...',
      de: 'O Allah, ich suche Zuflucht bei Dir vor Kummer und Sorge...',
      fr: 'Ô Allah, je cherche refuge auprès de Toi contre l\'anxiété et la tristesse...',
      es: 'Oh Alá, busco refugio en Ti contra la ansiedad y la tristeza...',
      id: 'Ya Allah, sesungguhnya aku berlindung kepada-Mu dari kecemasan dan kesedihan...',
      ru: 'О Аллах, поистине, я прибегаю к Тебе от тревоги и печали...',
      ur: 'اے اللہ! میں غم اور پریشانی سے تیری پناہ مانگता हूं...',
      ms: 'Ya Allah, sesungguhnya aku berlindung kepada-Mu dari kebimbangan dan kesedihan...'
    },
    translation: {
    tr: 'Allah\'ım! Kederden ve hüzünden, acizlikten ve tembellikten, korkaklıktan ve cimrilikten, borç altına girmekten ve insanların zulmünden Sana sığınırım.',
    en: 'O Allah, I seek refuge in You from anxiety and grief, helplessness and laziness, cowardice and miserliness, and the burden of debt and the oppression of men.',
    ar: 'اللهم إني أعوذ بك من الهم والحزن والعجز والكسل والبخل والجبن وغلبة الدين وقهر الرجال',
    de: 'O Allah, ich suche Zuflucht bei Dir vor Kummer und Traurigkeit, vor Schwäche und Faulheit, vor Feigheit und Geiz, vor der Last der Schulden und der Unterdrückung durch Menschen.',
    fr: 'Ô Allah, je cherche refuge auprès de Toi contre l\'anxiété et la tristesse, l\'impuissance et la paresse, la avarice et la lcheté, le poids des dettes et la domination des hommes.',
    es: 'Oh Alá, busco refugio en Ti contra la ansiedad y la tristeza, la incapacidad y la pereza, la cobardía y la tacañería, el peso de las deudas y la opresión de los hombres.',
    id: 'Ya Allah, aku berlindung kepada-Mu dari rasa sedih dan gelisah, rasa lemah dan malas, sifat pengecut dan kikir, serta lilitan utang dan penindasan orang lain.',
    ru: 'О Аллах, поистине, я прибегаю к Тебе от тревоги и печали, от слабости и лени, от скупости и малодушия, от бремени долга и притеснения людей.',
    ur: 'اے اللہ! میں غم اور فکر سے، عجز اور سستی سے، بزدلی اور بخل سے، اور قرض کے غلبے اور لوگوں کے غلبے سے تیری پناہ مانگता ہوں۔',
    ms: 'Ya Allah, aku berlindung kepada-Mu dari kedukaan dan kesedihan, kelemahan dan kemalasan, sifat pengecut dan kedekut, beban hutang dan penindasan.'
    },
    reflection: {
      tr: 'Peygamber Efendimizin (SAV) borç ve ruhsal bunalımlar anında sıklıkla okuduğu mübarek duadır.',
      en: 'The blessed supplication frequently recited by the Prophet (PBUH) during times of financial debt and psychological distress.',
      ar: 'كان النبي صلى الله عليه وسلم يكثر من هذا الدعاء لتفريج الهموم وقضاء الديون.',
      de: 'Ein gesegnetes Bittgebet des Propheten zur Befreiung von Schulden und Sorgen.',
      fr: 'L\'invocation bénie du Prophète (PSL) pour effacer les dettes et l\'anxiété.',
      es: 'La bendita súplica del Profeta para aliviar deudas y ansiedades.',
      id: 'Doa penuh berkah dari Nabi SAW untuk melunasi utang dan menenangkan hati.',
      ru: 'Благословенная мольба Пророка (мир ему) для избавления от долгов и душевной тяжести.',
      ur: 'نبی کریم صلی اللہ علیہ وسلم قرض اور پریشانی کے وقت یہ دعا کثرت سے فرماتے تھے۔',
      ms: 'Doa yang sering diamalkan oleh Baginda Nabi SAW.'
    },
    source: 'Buhari, Da\'avat 36',
    tags: ['borç', 'rızık', 'hüzün', 'peygamber', 'sünnet']
  },
  {
    id: 'life-1',
    category: 'life',
    title: {
      tr: 'Şifa ve Sağlık Duası (Hastalıklar İçin)',
      en: 'Healing & Health Supplication',
      ar: 'دعاء الشفاء للمريض',
      de: 'Heilungsgebet bei Krankheit',
      fr: 'Invocation pour la guérison et la santé',
      es: 'Súplica de curación y salud',
      id: 'Doa Kesembuhan dan Kesehatan',
      ru: 'Мольба об исцелении',
      ur: 'صحت اور شفا کی دعا',
      ms: 'Doa Kesembuhan dan Kesihatan'
    },
    arabicText: 'اللَّهُمَّ رَبَّ النَّاسِ، أَذْهِبِ الْبَاسَ، اشْفِ أَنْتَ الشَّافِي، لَا شِفَاءَ إِلَّا شِفَاؤُكَ، شِفَاءً لَا يُغَادِرُ سَقَمًا',
    transliteration: {
      tr: 'Allâhümme Rabbe’n-nâs, ezhibi’l-be’se, işfi ente’ş-Şâfî, lâ şifâe illâ şifâük, şifâen lâ yüğâdiru sekamâ.',
      en: 'Allahumma rabban-nas, adhibil-ba\'s, ishfi antash-shafi, la shifa\'a illa shifa\'uk, shifa\'an la yughadiru saqama.',
      ar: 'اللهم رب الناس أذهب البأس اشف أنت الشافي لا شفاء إلا شفاؤك شفاء لا يغادر سقما',
      de: 'O Allah, Herr der Menschen, nimm das Leiden fort und heile...',
      fr: 'Ô Allah, Seigneur des hommes, éloigne le mal et guéris...',
      es: 'Oh Alá, Señor de los hombres, aparta el mal y cura...',
      id: 'Ya Allah, Tuhan seluruh manusia, hilangkanlah penyakit ini, sembuhkanlah...',
      ru: 'О Аллах, Господь людей, унеси эту болезнь и исцели...',
      ur: 'اے اللہ! لوگوں کے رب! تکلیف دور فرما اور شفا عطا فرما...',
      ms: 'Ya Allah, Tuhan sekalian manusia, hilangkanlah kesakitan ini...'
    },
    translation: {
      tr: 'Ey insanların Rabbi olan Allah\'ım! Bu sıkıntıyı gider, şifa ver. Sen şifa verensin. Senin vereceğin şifadan başka şifa yoktur. Öyle bir şifa ver ki hiç hastalık izi bırakmasın.',
      en: 'O Allah, Lord of mankind, remove the affliction and heal, for You are the Healer. There is no healing except Your healing, a healing that leaves no disease behind.',
      ar: 'اللهم رب الناس أذهب البأس اشف أنت الشافي لا شفاء إلا شفاؤك شفاء لا يغادر سقماً',
      de: 'O Allah, Herr der Menschen, nimm das Leiden weg und heile, Du bist der Heiler. Es gibt keine Heilung außer Deiner Heilung, eine Heilung, die keine Krankheit zurücklässt.',
      fr: 'Ô Allah, Seigneur des hommes, éloigne le mal et guéris, Tu es le Guérisseur. Il n\'y a de guérison que Ta guérison, une guérison qui ne laisse aucun mal.',
      es: '¡Oh Alá, Señor de los hombres! Aparta el mal y cura, pues Tú eres el Curador. No hay más curación que Tu curación, una curación que no deja ninguna enfermedad.',
      id: 'Ya Allah, Tuhan manusia, lenyapkanlah penyakit ini, sembuhkanlah, Engkau Maha Penyembuh. Tidak ada kesembuhan selain kesembuhan-Mu, kesembuhan yang tidak meninggalkan sedikit pun penyakit.',
      ru: 'О Аллах, Господь людей, избавь от боли и исцели, ибо Ты — Целитель, и нет исцеления, кроме Твоего исцеления, которое не оставляет болезни!',
      ur: 'اے اللہ! لوگوں کے پروردگار! تکلیف دور فرما اور شفا دے، تو ہی شفا دینے والا ہے، تیرੀ شفا کے سوا کوئی شفا نہیں، ایسی شفا عطا فرما جو ذرا بھی بیماری نہ چھوڑے۔',
      ms: 'Ya Allah, Tuhan sekalian manusia, hilangkanlah penderitaan dan sembuhkanlah, Engkau Maha Penyembuh.'
    },
    reflection: {
      tr: 'Hz. Peygamber\'in hastaları ziyaret ettiğinde veya kendi rahatsızlığında okuduğu mübarek şifa duası.',
      en: 'The prophetic healing supplication recited by the Prophet when visiting the sick or seeking recovery.',
      ar: 'الرقية النبوية الشريفة لطلب الشفاء والعافية للمريض.',
      de: 'Das prophetische Bittgebet um Genesung und Gesundheit.',
      fr: 'L\'invocation prophétique pour demander la guérison et la santé.',
      es: 'La súplica profética para pedir salud y curación.',
      id: 'Doa mustajab dari Nabi SAW untuk memohon kesembuhan orang sakit.',
      ru: 'Пророческая мольба об исцелении и здравии.',
      ur: 'بیمار کی عیادت اور شفا کے حصول کے لیے حضور اکرم کی بتائی ہوئی دعا۔',
      ms: 'Doa syafak dan kesihatan yang diajar oleh Rasulullah SAW.'
    },
    source: 'Buhari, Tıbb 37; Müslim, Selam 47',
    tags: ['şifa', 'sağlık', 'hastalık', 'hayat', 'sünnet']
  },
  {
    id: 'life-2',
    category: 'life',
    title: {
      tr: 'Zihin Açıklığı ve İlim Artırma Duası (Sınavlar ve Öğrenme)',
      en: 'Supplication for Clarity of Mind & Knowledge',
      ar: 'دعاء زيادة العلم وزحمة الفهم',
      de: 'Dua für geistige Klarheit und Wissen',
      fr: 'Invocation pour l\'intelligence et la science',
      es: 'Súplica por la claridad mental y el conocimiento',
      id: 'Doa Kecererdasan dan Kemudahan Belajar',
      ru: 'Мольба о ясности ума и знаниях',
      ur: 'علم میں اضافے اور زہن کی کشادگی کی دعا',
      ms: 'Doa Penerangan Hati dan Ilmu'
    },
    arabicText: 'رَبِّ اشْرَحْ لِي صَدْرِي وَيَسِّرْ لِي أَمْرِي وَاحْلُلْ عُقْدَةً مِنْ لِسَانِي يَفْقَهُوا قَوْلِي',
    transliteration: {
      tr: 'Rabbişrah li sadri ve yessirli emri vahlul ukdeten min lisani yefkahu kavli.',
      en: 'Rabbi ishrah li sadri wa yassirli amri wahlul uqdatan min lisani yefqahu qawli.',
      ar: 'رَبِّ اشْرَحْ لِي صَدْرِي وَيَسِّرْ لِي أَمْرِي وَاحْلُلْ عُقْدَةً مِنْ لِسَانِي يَفْقَهُوا قَوْلِي',
      de: 'Mein Herr, öffne mir meine Brust und erleichtere mir meine Angelegenheit...',
      fr: 'Seigneur ! Élargis ma poitrine, facilite ma tâche, et dénoue un nœud en ma langue...',
      es: '¡Señor mío! Abre mi pecho, facilita mi tarea y desata el nudo de mi lengua para que entiendan mi discurso.',
      id: 'Ya Allah, lapangkanlah dadaku, mudahkanlah urusanku, dan lepaskanlah kekakuan dari lidahku, agar mereka mengerti perkataanku.',
      ru: 'Господи! Раскрой мне грудь мою, облегчи мне мою задачу и развяжи узел на моем языке, чтобы они поняли мою речь!',
      ur: 'اے میرے رب! میرا سینہ کھول دے اور میرے لیے میرا کام آسان کر دے اور میری زبان کی گرہ کھول دے تاکہ وہ میری بات سمجھ سکیں۔',
      ms: 'Ya Tuhan, lapangkanlah dadaku, mudahkanlah urusanku, dan lepaskanlah simpulan dari lidahku.'
    },
    translation: {
      tr: 'Rabbim! Göğsümü genişlet, işimi kolaylaştır, dilimdeki düğümü çöz ki sözümü iyi anlasınlar.',
      en: 'My Lord, expand for me my chest [with assurance] and ease for me my task and untie the knot from my tongue that they may understand my speech.',
      ar: 'رَبِّ اشْرَحْ لِي صَدْرِي وَيَسِّرْ لِي أَمْرِي وَاحْلُلْ عُقْدَةً مِنْ لِسَانِي يَفْقَهُوا قَوْلِي',
      de: 'Mein Herr, eröffne mir meine Brust und erleichtere mir meine Angelegenheit und löse den Knoten von meiner Zunge, damit sie meine Rede verstehen.',
      fr: 'Seigneur, élargis ma poitrine, facilite ma mission et dénoue le nœud de ma langue afin qu\'ils comprennent mes paroles.',
      es: '¡Señor mío! Abre mi pecho, facilita mi tarea y desata el nudo de mi lengua para que comprendan mi palabra.',
      id: 'Ya Tuhanku, lapangkanlah dadaku, mudahkanlah urusanku, dan lancarkanlah lidahku agar mereka memahami ucapanku.',
      ru: 'Господи! Сделай широким мое сердце, сделай легким мое дело и развяжи узел на моем языке, чтобы они поняли меня.',
      ur: 'اے میرے رب! میرا سینہ میرے لیے کھول دے، اور میرے کام کو مجھ پر آسان کر دے، اور میری زبان کی گرہ کھول دے تاکہ وہ میری بات سمجھ لیں۔',
      ms: 'Ya Tuhanku, lapangkanlah dadaku, mudahkanlah urusanku, dan lancarkanlah lidahku.'
    },
    reflection: {
      tr: 'Hz. Musa\'nın Firavun\'un karşısına çıkarken ettiği, öğrencilerin, sınavlara girenlerin ve işinde başarılı olmak isteyenlerin vazgeçilmez duası.',
      en: 'The powerful prayer of Prophet Musa, ideal for students, exams, presentations, and clarity of thought.',
      ar: 'دعاء سيدنا موسى عليه السلام لطلب الفصاحة وتيسير المهام الكبرى.',
      de: 'Das Bittgebet von Prophet Musa für Klarheit, Prüfungen und wichtige Aufgaben.',
      fr: 'L\'invocation de Moïse pour la clarté d\'esprit, les examens et la persuasion.',
      es: 'La súplica del Profeta Musa para exámenes, claridad mental y elocuencia.',
      id: 'Doa Nabi Musa AS yang sangat baik dibaca saat menghadapi ujian, presentasi, atau kesulitan komunikasi.',
      ru: 'Мольба пророка Мусы для обретения уверенности, красноречия и успешной сдачи экзаменов.',
      ur: 'حضرت موسی علیہ السلام کی یہ دعا امتحان، درس و تدریس اور اہم تقریر سے پہلے پڑھنے کے لیے بہترین ہے۔',
      ms: 'Doa Nabi Musa AS untuk ketenangan minda, peperiksaan dan kelancaran berbicara.'
    },
    source: 'Taha Suresi, 25-28',
    tags: ['zihin', 'ilim', 'sınav', 'başarı', 'kuran']
  },
  {
    id: 'miracle-1',
    category: 'miracle',
    title: {
      tr: 'İsmi Azam Duası (Duaların Kabul Olduğu İsim)',
      en: 'Ism-ul Azam (The Supreme Name Supplication)',
      ar: 'دعاء الاسم الأعظم المستجاب',
      de: 'Dua mit dem größten Namen Allahs (Ism-ul Azam)',
      fr: 'Invocation du Nom Suprême (Ism-ul Azam)',
      es: 'Súplica del Nombre Supremo (Ism-ul Azam)',
      id: 'Doa Ism-ul Azam (Nama Agung Allah)',
      ru: 'Мольба с Величайшим именем Аллаха (Исм уль-Азам)',
      ur: 'اسم اعظم کی دعا',
      ms: 'Doa Ism-ul Azam (Nama Agung Allah)'
    },
    arabicText: 'اللَّهُمَّ إِنِّي أَسْأَلُكَ بِأَنِّي أَشْهَدُ أَنَّكَ أَنْتَ اللّٰهُ لَا إِلٰهَ إِلَّا أَنْتَ، الْأَحَدُ الصَّمَدُ، الَّذِي لَمْ يَلِدْ وَلَمْ يُولَدْ، وَلَمْ يَكُنْ لَهُ كُفُوًا أَحَدٌ',
    transliteration: {
      tr: 'Allâhümme innî es’elüke bi-ennî eşhedü enneke entallâhu lâ ilâhe illâ ente’l-Ehadü’s-Samed, ellezî lem yelid ve lem yûled ve lem yekün lehû küfüven ehad.',
      en: 'Allahumma inni as\'aluka bi-anni ashhadu annaka antallah, la ilaha illa antal-ahadus-samed, alladhi lam yalid wa lam yulad, wa lam yakun lahu kufuwan ahad.',
      ar: 'اللهم إني أسألك بأني أشهد أنك أنت الله لا إله إلا أنت الأحد الصمد...',
      de: 'O Allah, ich bitte Dich, da ich bezeuge, dass Du Allah bist...',
      fr: 'Ô Allah, je Te demande en témoignant que Tu es Allah...',
      es: 'Oh Alá, te pido atestiguando que Tú eres Alá...',
      id: 'Ya Allah, sesungguhnya aku memohon kepada-Mu dengan bersaksi bahwa Engkau adalah Allah...',
      ru: 'О Аллах, поистине, я прошу Тебя, свидетельствуя, что Ты — Аллах...',
      ur: 'اے اللہ! میں تجھ سے سوال کرتا ہوں اس بات کی گواہی دیتے ہوئے کہ تو ہی اللہ ہے...',
      ms: 'Ya Allah, sesungguhnya aku memohon kepada-Mu dengan bersaksi bahawa Engkau Allah...'
    },
    translation: {
      tr: 'Allah\'ım! Senden istiyorum; çünkü şehadet ederim ki Sen Allah\'sın, Senden başka ilah yoktur. Sen birsin, Samed\'sin (her şey Sana muhtaçtır, Sen kimseye muhtaç değilsin). Doğurmadın ve doğrulmadın. Hiçbir şey Senin dengin ve benzerin değildir.',
      en: 'O Allah, I ask You by virtue of my bearing witness that You are Allah, there is no deity except You, the One, the Eternal Refuge, who neither begets nor is born, nor is there to Him any equivalent.',
      ar: 'اللهم إني أسألك بأنك أنت الله لا إله إلا أنت الأحد الصمد الذي لم يلد ولم يولد ولم يكن له كفواً أحد',
      de: 'O Allah, ich bitte Dich, da ich bezeuge, dass Du Allah bist, es gibt keinen Gott außer Dir, dem Einen, dem Ewigen Zufluchtsort...',
      fr: 'Ô Allah, je Te demande en attestant que Tu es Allah, point de divinité à part Toi, l\'Unique, le Seul à être imploré...',
      es: '¡Oh Alá! Te pido atestiguando que Tú eres Alá, no hay divinidad excepto Tú, el Único, el Refugio Eterno...',
      id: 'Ya Allah, aku memohon kepada-Mu dengan persaksian bahwa Engkau adalah Allah, tidak ada tuhan selain Engkau, Yang Maha Esa, tempat bergantung, yang tidak beranak dan tidak pula diperanakkan, serta tidak ada seorang pun yang setara dengan-Dia.',
      ru: 'О Аллах, я прошу Тебя, так как свидетельствую, что Ты — Аллах, нет божества, кроме Тебя, Единого, Самодостаточного, Который не рождал и не был рожден, и нет никого равного Ему.',
      ur: 'اے اللہ! میں تجھ سے اس واسطے سے سوال کرتا ہوں کہ میں گواہی دیتا ہوں کہ تو ہی اللہ ہے، تیرے سوا کوئی معبود نہیں، اکیلا ہے، بے نیاز ہے، نہ کسی کو جنا اور نہ کسی سے جنا گیا، اور کوئی اس کا ہمسر نہیں۔',
      ms: 'Ya Allah, aku memohon kepada-Mu dengan bersaksi bahawa Engkau Allah, tiada tuhan melainkan Engkau yang Maha Esa.'
    },
    reflection: {
      tr: 'Peygamberimizin "Azim olan ismiyle dua ettin; onunla istenirse verir, dua edilirse kabul eder" buyurduğu mübarek İsmi Azam yakarışı.',
      en: 'The supreme supplication containing the Greatest Name of Allah, through which prayers are answered.',
      ar: 'من أعظم الأدعية التي تُقبل بها الدعوات وتفرج بها الكربات.',
      de: 'Ein machtvolles Bittgebet, das den größten Namen Allahs enthält.',
      fr: 'Une invocation suprême contenant le plus grand Nom d\'Allah.',
      es: 'Una súplica suprema que contiene el Nombre más grande de Alá.',
      id: 'Doa agung yang mengandung Asmaul Husna dan Ism-ul Azam untuk kemustajaban doa.',
      ru: 'Величайшая мольба, содержащая Имя Аллаха, посредством которого исполняются любые просьбы.',
      ur: 'اسم اعظم پر مشتمل وہ مبارک دعا جس کے ذریعے مانگنے پر اللہ تعالیٰ عطا فرماتا ہے۔',
      ms: 'Doa agung yang mengandungi Nama Agung Allah untuk kemustajaban.'
    },
    source: 'Ebu Davud, Vitir 23; Tirmizi, Da\'avat 64',
    tags: ['ismi azam', 'kabul', 'mucizevi', 'faziletli', 'sünnet']
  },
  {
    id: 'friday-1',
    category: 'friday',
    title: {
      tr: 'Hayırlı Cumalar ve Huzur Mesajı',
      en: 'Blessed Friday & Peace Wishes',
      ar: 'رسائل مباركة جمعة مباركة',
      de: 'Gesegneter Freitagsgruß',
      fr: 'Vœux de Vendredi Béni',
      es: 'Mensajes de Viernes Bendito',
      id: 'Pesan Jumat Mubarak & Ketenangan',
      ru: 'Поздравление с благословенной пятницей',
      ur: 'جمعہ مبارک اور پرامن پیغام',
      ms: 'Mesej Jumaat Mubarak & Ketenangan'
    },
    arabicText: 'جُمُعَةٌ مُبَارَكَةٌ، عَطَّرَ اللهُ قُلُوبَكُمْ بِرَيْحَانِ الْجَنَّةِ، وَوَسَعَ لَكُمْ فِي الرِّزْقِ، وَكَفَاكُمْ شُرَّ خَلْقِهِ',
    transliteration: {
      tr: 'Cumuatun mübareketün, attarallahu kulubekum bi-reyhanil-cenneti, ve vasaa lekum fir-rizgi, ve kefakum şürra halkih.',
      en: 'Jumu\'ah mubarakah, attarallahu qulubakum bi-rayhanil-jannah, wa wasa\'a lakum fir-rizq, wa kafakum shurra khalqih.',
      ar: 'جمعة مباركة، عطر الله قلوبكم بريحان الجنة...',
      de: 'Ein gesegneter Freitag! Möge Allah eure Herzen parfümieren...',
      fr: 'Vendredi béni ! Qu\'Allah parfume vos cœurs des parfums du Paradis...',
      es: '¡Viernes bendito! Que Alá perfume vuestros corazones...',
      id: 'Jumat Mubarak! Semoga Allah mengharumkan hati Anda dengan kedamaian surga...',
      ru: 'Благословенная пятница! Пусть Аллах наполнит ваши сердца миром...',
      ur: 'جمعہ مبارک! اللہ تعالیٰ آپ کے دلوں کو جنت کی خوشبوؤں سے معطر فرمائے...',
      ms: 'Jumaat Mubarak! Semoga Allah memberkati hari Jumaat anda...'
    },
    translation: {
      tr: 'Hayırlı ve mübarek Cumalar! Allah kalplerinizi cennet rayihasıyla kokulandırsın, rızkınızı genişletsin ve sizi her türlü kötülükten muhafaza eylesin. Dualarınız kabul olsun.',
      en: 'Blessed Friday! May Allah perfume your hearts with the fragrance of Paradise, expand your provision, and protect you from all harm. May your supplications be accepted.',
      ar: 'جمعة مباركة! عطر الله قلوبكم بريحان الجنة، ووسع لكم في الرزق، وتقبل طاعاتكم.',
      de: 'Ein gesegneter Freitag! Möge Allah eure Herzen mit dem Duft des Paradieses parfümieren und eure Versorgung erweitern.',
      fr: 'Vendredi béni ! Qu\'Allah parfume vos cœurs, élargisse votre subsistance et exauce vos prières.',
      es: '¡Viernes bendito! Que Alá perfume vuestros corazones con la fragancia del Paraíso y amplíe vuestro sustento.',
      id: 'Jumat Mubarak! Semoga Allah memberkahi hari mulia ini dengan limpahan rahmat, ampunan, dan rezeki yang barokah untuk Anda dan keluarga.',
      ru: 'Благословенной пятницы! Пусть Аллах дарует вам Свою милость, облегчит дела и примет ваши молитвы.',
      ur: 'جمعہ مبارک! اللہ تعالیٰ آپ کے رزق میں وسعت اور تمام دعاؤں کی قبولیت عطا فرمائے۔',
      ms: 'Jumaat Mubarak! Semoga Allah melimpahkan rahmat dan keberkatan di hari Jumaat yang mulia ini.'
    },
    reflection: {
      tr: 'Sevdiklerinizle paylaşabileceğiniz en güzel Cuma temennisi ve manevi tebrik mesajı.',
      en: 'A heartfelt spiritual greeting to share with family and friends on blessed Fridays.',
      ar: 'رسالة طيبة مباركة لمشاركتها مع الأحبة في يوم الجمعة الفضيل.',
      de: 'Eine wunderschöne spirituelle Botschaft für den gesegneten Freitag.',
      fr: 'Un message spirituel chaleureux à partager le vendredi.',
      es: 'Un hermoso mensaje espiritual para compartir en viernes.',
      id: 'Pesan indah untuk dibagikan kepada keluarga dan kerabat di hari Jumat.',
      ru: 'Прекрасное душевное поздравление для близких в святой день пятницы.',
      ur: 'اپنے پیغامات اور دوستوں کے ساتھ شیئر کرنے کے لیے خوبصورت جمعہ مبارک کا پیغام۔',
      ms: 'Mesej rohani yang indah untuk dikongsi bersama keluarga pada hari Jumaat.'
    },
    source: 'Cuma Günü Özel Paylaşımı',
    tags: ['cuma', 'mesaj', 'paylaşım', 'hayırlı', 'bayram']
  }
];
