// Kur'an-ı Kerim Surelerinde Geçen 42 Benzersiz Dua (Peygamber Duaları ile %0 tekrar)

export interface QuranDuaItem {
  id: string;
  surahAyah: string;
  prophetOrContext: string;
  title: Record<string, string>;
  arabicText: string;
  transliteration: string;
  translation: Record<string, string>;
  reflection: Record<string, string>;
}

export const quranDuasCatalog: QuranDuaItem[] = [
  {
    "id": "qd-1",
    "surahAyah": "Fâtiha Suresi, 1-7",
    "prophetOrContext": "Genel / Kur'an Duası",
    "title": {
      "tr": "Doğru yola ulaşma duası (Fâtiha)",
      "en": "Asking for the straight path (al-Fatihah)",
      "ar": "سؤال الهداية إلى الصراط المستقيم (الفاتحة)",
      "de": "Bitte um den geraden Weg (al-Fatiha)",
      "fr": "La demande du droit chemin (al-Fatiha)",
      "es": "Pedir el camino recto (al-Fátiha)",
      "ru": "Мольба о прямом пути («Аль-Фатиха»)",
      "ur": "سیدھی راہ کی دعا (سورۂ فاتحہ)"
    },
    "arabicText": "بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ • الْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ • الرَّحْمَٰنِ الرَّحِيمِ • مَالِكِ يَوْمِ الدِّينِ • إِيَّاكَ نَعْبُدُ وَإِيَّاكَ نَسْتَعِينُ • اهْدِنَا الصِّرَاطَ الْمُسْتَقِيمَ • صِرَاطَ الَّذِينَ أَنْعَمْتَ عَلَيْهِمْ غَيْرِ الْمَغْضُوبِ عَلَيْهِمْ وَلَا الضَّالِّينَ",
    "transliteration": "Bismillâhirrahmânirrahîm. Elhamdü lillâhi Rabbi’l-âlemîn. Er-Rahmânirrahîm. Mâliki yevmi’d-dîn. İyyâke na‘büdü ve iyyâke nesteîn. İhdinâ’s-sırâta’l-müstakîm. Sırâtallezîne en‘amte aleyhim ğayri’l-mağdûbi aleyhim ve le’d-dâllîn.",
    "translation": {
      "tr": "Rahmân ve Rahîm olan Allah’ın adıyla. Hamd, âlemlerin Rabbi Allah’a mahsustur. O, Rahmân ve Rahîm’dir. Din (hesap) gününün sahibidir. Yalnız Sana kulluk eder, yalnız Senden yardım isteriz. Bizi dosdoğru yola; gazaba uğramışların ve sapkınların yoluna değil, nimet verdiğin kimselerin yoluna ilet.",
      "en": "In the name of Allah, the Most Compassionate, the Most Merciful. All praise belongs to Allah, Lord of the worlds, the Most Compassionate, the Most Merciful, Master of the Day of Judgement. You alone we worship and You alone we ask for help. Guide us on the straight path, the path of those You have blessed, not of those who have incurred wrath or those who have gone astray.",
      "ar": "نبدأ باسم الله الرحمن الرحيم. الحمد كله لله ربّ العالمين، الرحمن الرحيم، مالك يوم الحساب. نخصّك وحدك بالعبادة وطلب العون. دلّنا وثبّتنا على الطريق المستقيم، طريق من أنعمت عليهم، وجنّبنا طريق المغضوب عليهم والضالّين.",
      "de": "Im Namen Allahs, des Allerbarmers, des Barmherzigen. Alles Lob gebührt Allah, dem Herrn der Welten, dem Allerbarmer, dem Barmherzigen, dem Herrscher am Tag des Gerichts. Dir allein dienen wir und Dich allein bitten wir um Hilfe. Führe uns auf den geraden Weg, den Weg derer, denen Du Gnade erwiesen hast, nicht den Weg derer, die Zorn auf sich gezogen haben, und nicht den der Irregehenden.",
      "fr": "Au nom d’Allah, le Tout Miséricordieux, le Très Miséricordieux. Toute louange appartient à Allah, Seigneur des mondes, le Tout Miséricordieux, le Très Miséricordieux, Maître du Jour du jugement. C’est Toi seul que nous adorons et de Toi seul que nous implorons l’aide. Guide-nous sur le droit chemin, celui des êtres que Tu as comblés, non celui de ceux qui ont encouru la colère, ni celui des égarés.",
      "es": "En el nombre de Alá, el Compasivo, el Misericordioso. Toda alabanza pertenece a Alá, Señor de los mundos, el Compasivo, el Misericordioso, Dueño del Día del Juicio. Solo a Ti adoramos y solo a Ti pedimos ayuda. Guíanos por el camino recto, el de quienes has favorecido, no el de quienes han incurrido en la ira ni el de los extraviados.",
      "ru": "С именем Аллаха, Милостивого, Милующего. Вся хвала Аллаху, Господу миров, Милостивому, Милующему, Владыке Дня воздаяния. Тебе одному мы поклоняемся и Тебя одного просим о помощи. Веди нас прямым путём, путём тех, кого Ты облагодетельствовал, не тех, кто навлёк гнев, и не заблудших.",
      "ur": "اللہ کے نام سے جو بہت مہربان، نہایت رحم والا ہے۔ سب تعریف اللہ کے لیے ہے جو تمام جہانوں کا رب ہے، بہت مہربان، نہایت رحم والا، روزِ جزا کا مالک ہے۔ ہم تیری ہی عبادت کرتے ہیں اور تجھ ہی سے مدد مانگتے ہیں۔ ہمیں سیدھا راستہ دکھا، ان لوگوں کا راستہ جن پر تو نے انعام فرمایا، نہ ان کا جن پر غضب ہوا اور نہ گمراہوں کا۔"
    },
    "reflection": {
      "tr": "Namazlarımızın ve her anımızın baş tacı, Allah'tan hidayet istemenin en temel duası.",
      "en": "At the heart of every prayer and of daily life, al-Fatihah teaches us to ask Allah for guidance.",
      "ar": "في صميم صلاتنا وسائر أوقاتنا، تعلّمنا الفاتحة أن نسأل الله الهداية.",
      "de": "Die Fatiha steht im Herzen unseres Gebets und unseres Alltags. Mit ihr bitten wir Allah um Rechtleitung.",
      "fr": "Au cœur de nos prières et de notre vie, la Fatiha nous apprend avant tout à demander à Allah de nous guider.",
      "es": "En el centro de nuestras oraciones y de nuestra vida, al-Fátiha nos enseña a pedir a Alá que nos guíe.",
      "ru": "«Аль-Фатиха» занимает особое место в каждой молитве и в повседневной жизни, уча нас просить Аллаха о верном пути.",
      "ur": "سورۂ فاتحہ ہماری نماز اور زندگی کا مرکز ہے اور ہمیں اللہ سے ہدایت مانگنے کی بنیادی دعا سکھاتی ہے۔"
    }
  },
  {
    "id": "qd-7",
    "surahAyah": "Bakara Suresi, 201",
    "prophetOrContext": "Genel / Kur'an Duası",
    "title": {
      "tr": "Dünya ve ahiret güzellikleri (Rabbena Atina)",
      "en": "Good in this life and the Hereafter (Rabbana atina)",
      "ar": "حسنة الدنيا والآخرة (ربنا آتنا)",
      "de": "Gutes im Diesseits und Jenseits (Rabbana atina)",
      "fr": "Le bien ici-bas et dans l’au-delà (Rabbana atina)",
      "es": "Bien en esta vida y en la otra (Rabbana atina)",
      "ru": "Благо в этом мире и в будущей жизни («Раббана атина»)",
      "ur": "دنیا اور آخرت کی بھلائی (ربنا آتنا)"
    },
    "arabicText": "رَبَّنَا آتِنَا فِي الدُّنْيَا حَسَنَةً وَفِي الْآخِرَةِ حَسَنَةً وَقِنَا عَذَابَ النَّارِ",
    "transliteration": "Rabbena atina fid-dunya haseneten ve fil-ahireti haseneten ve gina azaben-nar.",
    "translation": {
      "tr": "Ey Rabbimiz! Bize dünyada da iyilik ver, ahirette de iyilik ver ve bizi cehennem azabından koru.",
      "en": "Our Lord, grant us good in this world and good in the Hereafter, and protect us from the punishment of the Fire.",
      "ar": "يا ربنا، أعطنا الخير في دنيانا والخير في آخرتنا، واحفظنا من عذاب النار.",
      "de": "Unser Herr, gewähre uns Gutes im Diesseits und Gutes im Jenseits und bewahre uns vor der Strafe des Feuers.",
      "fr": "Notre Seigneur, accorde-nous le bien dans cette vie et le bien dans l’au-delà, et préserve-nous du châtiment du Feu.",
      "es": "Señor nuestro, concédenos el bien en este mundo y el bien en la otra vida, y protégenos del castigo del Fuego.",
      "ru": "Господь наш! Даруй нам благо в этом мире и благо в будущей жизни и защити нас от наказания Огня.",
      "ur": "اے ہمارے رب! ہمیں دنیا میں بھلائی دے اور آخرت میں بھی بھلائی دے، اور ہمیں آگ کے عذاب سے بچا۔"
    },
    "reflection": {
      "tr": "Dünya saadetini ve ebedi kurtuluşu tek cümlede toplayan en kapsamlı Rabbena duası.",
      "en": "In a single sentence this comprehensive supplication asks for happiness in this life and salvation in the next.",
      "ar": "يجمع هذا الدعاء الجامع في عبارة واحدة بين سعادة الدنيا والنجاة في الآخرة.",
      "de": "Dieses umfassende Bittgebet vereint in einem Satz das Glück im Diesseits und die Rettung im Jenseits.",
      "fr": "En une phrase, cette invocation réunit la demande du bonheur ici-bas et du salut éternel.",
      "es": "Esta súplica reúne en una frase la felicidad en esta vida y la salvación eterna.",
      "ru": "В одной фразе эта всеобъемлющая мольба соединяет просьбу о земном счастье и вечном спасении.",
      "ur": "یہ جامع دعا ایک ہی جملے میں دنیا کی سعادت اور آخرت کی نجات کی درخواست سمیٹ لیتی ہے۔"
    }
  },
  {
    "id": "qd-8",
    "surahAyah": "Bakara Suresi, 250",
    "prophetOrContext": "Hz. Talut ve Askerleri",
    "title": {
      "tr": "Sabır, güç ve başarı duası",
      "en": "Patience, firmness and help",
      "ar": "دعاء الصبر والثبات والنصر",
      "de": "Gebet um Geduld, Standhaftigkeit und Beistand",
      "fr": "Patience, fermeté et secours",
      "es": "Paciencia, firmeza y auxilio",
      "ru": "Мольба о терпении, стойкости и помощи",
      "ur": "صبر، ثابت قدمی اور مدد کی دعا"
    },
    "arabicText": "رَبَّنَا أَفْرِغْ عَلَيْنَا صَبْرًا وَثَبِّتْ أَقْدَامَنَا وَانصُرْنَا عَلَى الْقَوْمِ الْكَافِرِينَ",
    "transliteration": "Rabbenâ efriğ aleynâ sabran ve sebbit ekdâmenâ vensurnâ ale’l-kavmi’l-kâfirîn.",
    "translation": {
      "tr": "Ey Rabbimiz! Üzerimize sabır yağdır, ayaklarımızı sağlam bas ve kâfir topluluğa karşı bize yardım et.",
      "en": "Our Lord, pour patience upon us, make our feet firm and help us prevail against the disbelieving people.",
      "ar": "يا ربنا، أفض علينا صبرًا وثبّت أقدامنا وانصرنا على القوم الكافرين.",
      "de": "Unser Herr, gieße Geduld über uns aus, festige unsere Schritte und hilf uns gegen die Leute, die den Glauben verwerfen.",
      "fr": "Notre Seigneur, déverse sur nous la patience, affermis nos pas et donne-nous la victoire sur les gens qui refusent la foi.",
      "es": "Señor nuestro, derrama paciencia sobre nosotros, afianza nuestros pasos y auxílianos contra el pueblo que rechaza la fe.",
      "ru": "Господь наш! Излей на нас терпение, укрепи наши стопы и помоги нам одолеть людей неверующих.",
      "ur": "اے ہمارے رب! ہم پر صبر انڈیل دے، ہمارے قدم جما دے اور کافر قوم کے مقابلے میں ہماری مدد فرما۔"
    },
    "reflection": {
      "tr": "Zorluklar, imtihanlar ve büyük mücadeleler anında kalbe sebat ve cesaret veren dua.",
      "en": "A supplication for steadfastness and courage in hardship, trials and great struggles.",
      "ar": "دعاء يبعث في القلب الثبات والشجاعة عند الشدائد والابتلاء والمواجهات العظيمة.",
      "de": "Ein Bittgebet, das bei Schwierigkeiten, Prüfungen und großen Auseinandersetzungen Standhaftigkeit und Mut gibt.",
      "fr": "Une invocation qui donne au cœur fermeté et courage dans les difficultés, les épreuves et les grandes luttes.",
      "es": "Una súplica que da firmeza y valor al corazón ante dificultades, pruebas y grandes luchas.",
      "ru": "Эта мольба придаёт сердцу стойкость и мужество в трудностях, испытаниях и тяжёлой борьбе.",
      "ur": "مشکلات، آزمائشوں اور بڑی جدوجہد میں دل کو ثابت قدمی اور حوصلہ دینے والی دعا۔"
    }
  },
  {
    "id": "qd-9",
    "surahAyah": "Bakara Suresi, 285",
    "prophetOrContext": "Müminler",
    "title": {
      "tr": "Bağışlanma ve teslimiyet",
      "en": "Forgiveness and submission",
      "ar": "الاستغفار والتسليم",
      "de": "Vergebung und Ergebung",
      "fr": "Pardon et soumission",
      "es": "Perdón y sumisión",
      "ru": "Прощение и покорность",
      "ur": "مغفرت اور فرماں برداری"
    },
    "arabicText": "سَمِعْنَا وَأَطَعْنَا ۖ غُفْرَانَكَ رَبَّنَا وَإِلَيْكَ الْمَصِيرُ",
    "transliteration": "Semi'na ve eta'na gufraneke rabbena ve ileykel-masir.",
    "translation": {
      "tr": "İşittik ve itaat ettik. Rabbimiz! Bağışlamanı dileriz. Dönüş yalnız sanadır.",
      "en": "We have heard and we obey. Our Lord, we ask Your forgiveness. To You is the final return.",
      "ar": "سمعنا أمرك وأطعناه، نسألك يا ربنا أن تغفر لنا، وإليك وحدك المرجع.",
      "de": "Wir haben gehört und gehorchen. Unser Herr, wir bitten um Deine Vergebung. Zu Dir kehren wir zurück.",
      "fr": "Nous avons entendu et nous obéissons. Notre Seigneur, nous implorons Ton pardon. Vers Toi est le retour.",
      "es": "Hemos oído y obedecemos. Señor nuestro, pedimos Tu perdón. A Ti hemos de volver.",
      "ru": "Мы услышали и повинуемся. Господь наш, просим у Тебя прощения. К Тебе наше возвращение.",
      "ur": "ہم نے سنا اور اطاعت کی۔ اے ہمارے رب! ہم تیری مغفرت چاہتے ہیں، اور تیری ہی طرف لوٹنا ہے۔"
    },
    "reflection": {
      "tr": "İman ehlinin Allah'ın emirleri karşısındaki mutlak teslimiyet duruşu.",
      "en": "The believers express wholehearted submission to Allah’s commands.",
      "ar": "يعبّر المؤمنون عن تمام انقيادهم لأوامر الله.",
      "de": "Die Gläubigen bringen ihre vorbehaltlose Ergebung in Allahs Gebote zum Ausdruck.",
      "fr": "Les croyants expriment leur entière soumission aux commandements d’Allah.",
      "es": "Los creyentes expresan su plena sumisión a los mandatos de Alá.",
      "ru": "Верующие выражают полную покорность велениям Аллаха.",
      "ur": "یہ اللہ کے احکام کے سامنے اہلِ ایمان کی مکمل فرماں برداری کا اظہار ہے۔"
    }
  },
  {
    "id": "qd-10",
    "surahAyah": "Bakara Suresi, 286",
    "prophetOrContext": "Müminler",
    "title": {
      "tr": "Zorlukların hafiflemesi ve bağışlanma",
      "en": "Relief from burdens and forgiveness",
      "ar": "التخفيف من الأعباء وطلب المغفرة",
      "de": "Erleichterung und Vergebung",
      "fr": "Allègement des fardeaux et pardon",
      "es": "Alivio de las cargas y perdón",
      "ru": "Облегчение бремени и прощение",
      "ur": "بوجھ میں آسانی اور مغفرت کی دعا"
    },
    "arabicText": "رَبَّنَا لَا تُؤَاخِذْنَا إِن نَّسِينَا أَوْ أَخْطَأْنَا ۚ رَبَّنَا وَلَا تَحْمِلْ عَلَيْنَا إِصْرًا كَمَا حَمَلْتَهُ عَلَى الَّذِينَ مِن قَبْلِنَا ۚ رَبَّنَا وَلَا تُحَمِّلْنَا مَا لَا طَاقَةَ لَنَا بِهِ ۖ وَاعْفُ عَنَّا وَاغْفِرْ لَنَا وَارْحَمْنَا ۚ أَنتَ مَوْلَانَا فَانصُرْنَا عَلَى الْقَوْمِ الْكَافِرِينَ",
    "transliteration": "Rabbenâ lâ tüâhiznâ in nesînâ ev ahta’nâ. Rabbenâ ve lâ tahmil aleynâ ısran kemâ hameltehû alellezîne min kablinâ. Rabbenâ ve lâ tühammilnâ mâ lâ tâkate lenâ bih. Va‘fü annâ vağfir lenâ verhamnâ; ente Mevlânâ fensurnâ ale’l-kavmi’l-kâfirîn.",
    "translation": {
      "tr": "Ey Rabbimiz! Unutursak veya hataya düşersek bizi sorumlu tutma. Ey Rabbimiz! Bizden öncekilere yüklediğin gibi bize de ağır bir yük yükleme. Ey Rabbimiz! Bize gücümüzün yetmeyeceği işler yükleme. Bizi affet, bizi bağışla, bize merhamet et. Sen bizim Mevlâmızsın; inkârcı topluluğa karşı bize yardım et.",
      "en": "Our Lord, do not hold us to account if we forget or make a mistake. Our Lord, do not lay upon us a burden like the one You laid upon those before us. Our Lord, do not burden us with what we cannot bear. Pardon us, forgive us and have mercy on us. You are our Protector, so help us against the people who reject faith.",
      "ar": "يا ربنا، لا تحاسبنا إن نسينا أو أخطأنا. ولا تفرض علينا عبئًا ثقيلًا كما فرضته على من سبقونا. ولا تكلّفنا ما لا نستطيع حمله. تجاوز عنّا واغفر لنا وارحمنا. أنت وليّنا فانصرنا على القوم الكافرين.",
      "de": "Unser Herr, ziehe uns nicht zur Rechenschaft, wenn wir vergessen oder irren. Unser Herr, lege uns keine schwere Last auf, wie Du sie denen vor uns auferlegt hast. Unser Herr, bürde uns nichts auf, was wir nicht tragen können. Verzeihe uns, vergib uns und erbarme Dich unser. Du bist unser Schutzherr, so hilf uns gegen die Menschen, die den Glauben verwerfen.",
      "fr": "Notre Seigneur, ne nous tiens pas rigueur de nos oublis ou de nos erreurs. Notre Seigneur, ne nous impose pas un lourd fardeau comme Tu l’as imposé à ceux qui nous ont précédés. Notre Seigneur, ne nous charge pas de ce que nous ne pouvons supporter. Efface nos fautes, pardonne-nous et fais-nous miséricorde. Tu es notre Protecteur, secours-nous contre les gens qui refusent la foi.",
      "es": "Señor nuestro, no nos pidas cuentas si olvidamos o nos equivocamos. Señor nuestro, no nos impongas una carga pesada como la que impusiste a quienes nos precedieron. Señor nuestro, no nos cargues con lo que no podemos soportar. Dispénsanos, perdónanos y ten misericordia de nosotros. Tú eres nuestro Protector, auxílianos contra la gente que rechaza la fe.",
      "ru": "Господь наш! Не взыщи с нас, если мы забудем или ошибёмся. Господь наш! Не возлагай на нас тяжкое бремя, какое Ты возложил на живших до нас. Господь наш! Не возлагай на нас того, что нам не под силу. Извини нас, прости нас и помилуй. Ты наш Покровитель, так помоги нам против людей, отвергающих веру.",
      "ur": "اے ہمارے رب! اگر ہم بھول جائیں یا غلطی کر بیٹھیں تو ہماری گرفت نہ فرما۔ اے ہمارے رب! ہم پر ایسا بھاری بوجھ نہ رکھ جیسا تو نے ہم سے پہلے لوگوں پر رکھا تھا۔ اے ہمارے رب! ہم پر وہ بوجھ نہ ڈال جسے اٹھانے کی ہم میں طاقت نہیں۔ ہم سے درگزر فرما، ہمیں بخش دے اور ہم پر رحم فرما۔ تو ہمارا کارساز ہے، سو کافر قوم کے مقابلے میں ہماری مدد فرما۔"
    },
    "reflection": {
      "tr": "Hata ve kusurların affı için Allah'ın öğrettiği en samimi istiğfar ve sığınma duası.",
      "en": "Allah teaches us this heartfelt way of seeking refuge and forgiveness for our errors and shortcomings.",
      "ar": "دعاء علّمنا الله إياه لنلوذ به ونستغفره بصدق من الخطأ والتقصير.",
      "de": "Allah lehrt uns, mit diesen aufrichtigen Worten bei Ihm Zuflucht und Vergebung für Fehler und Versäumnisse zu suchen.",
      "fr": "Allah nous enseigne ces paroles pour chercher sincèrement refuge auprès de Lui et demander pardon de nos erreurs et de nos manquements.",
      "es": "Alá nos enseña esta súplica sincera para buscar refugio en Él y pedir perdón por errores y faltas.",
      "ru": "Этими искренними словами Аллах учит искать у Него защиты и просить прощения за ошибки и упущения.",
      "ur": "اللہ کی سکھائی ہوئی یہ دعا اپنی غلطیوں اور کوتاہیوں کی سچی معافی مانگنے اور اس کی پناہ لینے کا طریقہ ہے۔"
    }
  },
  {
    "id": "qd-12",
    "surahAyah": "Âl-i İmrân Suresi, 8",
    "prophetOrContext": "Râsih İlim Sahipleri",
    "title": {
      "tr": "İmanın korunması",
      "en": "Steadfastness in faith",
      "ar": "الثبات على الإيمان",
      "de": "Bewahrung des Glaubens",
      "fr": "Préserver la foi",
      "es": "Perseverar en la fe",
      "ru": "Сохранение веры",
      "ur": "ایمان کی حفاظت"
    },
    "arabicText": "رَبَّنَا لَا تُزِغْ قُلُوبَنَا بَعْدَ إِذْ هَدَيْتَنَا وَهَبْ لَنَا مِنْ لَدُنْكَ رَحْمَةً ۚ إِنَّكَ أَنتَ الْوَهَّابُ",
    "transliteration": "Rabbenâ lâ tüziğ kulûbenâ ba‘de iz hedeytenâ ve heb lenâ min ledünke rahmeh, inneke ente’l-Vehhâb.",
    "translation": {
      "tr": "Ey Rabbimiz! Bizi doğru yola ilettikten sonra kalplerimizi saptırma. Bize kendi katından rahmet bağışla. Şüphesiz Sen çok bağışlayansın.",
      "en": "Our Lord, do not let our hearts turn away after You have guided us. Grant us mercy from Yourself. You are indeed the Bestower.",
      "ar": "يا ربنا، لا تُمل قلوبنا عن الحق بعدما هديتنا إليه، وامنحنا رحمة من عندك، فأنت كثير العطاء.",
      "de": "Unser Herr, lass unsere Herzen nicht abirren, nachdem Du uns rechtgeleitet hast. Schenke uns Barmherzigkeit von Dir. Du bist wahrlich der reichlich Schenkende.",
      "fr": "Notre Seigneur, ne laisse pas nos cœurs dévier après nous avoir guidés. Accorde-nous une miséricorde venant de Toi. C’est Toi, certes, le Grand Donateur.",
      "es": "Señor nuestro, no dejes que nuestros corazones se desvíen después de habernos guiado. Concédenos misericordia procedente de Ti. Tú eres quien da con generosidad.",
      "ru": "Господь наш! Не дай нашим сердцам уклониться после того, как Ты наставил нас. Даруй нам милость от Себя. Поистине, Ты — Дарующий.",
      "ur": "اے ہمارے رب! ہمیں ہدایت دینے کے بعد ہمارے دلوں کو ٹیڑھا نہ ہونے دے اور ہمیں اپنے پاس سے رحمت عطا فرما۔ بے شک تو بہت عطا کرنے والا ہے۔"
    },
    "reflection": {
      "tr": "Hidayet üzere sabit kalmak için en büyük kalbi sigorta duası.",
      "en": "A prayer from the heart for protection and constancy on the path of guidance.",
      "ar": "دعاء يسأل به العبد أن يحفظ الله قلبه ثابتًا على الهدى.",
      "de": "Ein Bittgebet um Schutz für das Herz und Beständigkeit auf dem rechten Weg.",
      "fr": "Une prière du cœur pour demeurer fermement sur le chemin de la guidée.",
      "es": "Una súplica de corazón para mantenerse firme y protegido en el camino recto.",
      "ru": "Мольба о защите сердца и стойкости на прямом пути.",
      "ur": "دل کی حفاظت اور ہدایت پر مضبوطی سے قائم رہنے کی دعا۔"
    }
  },
  {
    "id": "qd-13",
    "surahAyah": "Âl-i İmrân Suresi, 16",
    "prophetOrContext": "Muttakiler",
    "title": {
      "tr": "Günahların bağışlanması",
      "en": "Forgiveness of sins",
      "ar": "مغفرة الذنوب",
      "de": "Vergebung der Sünden",
      "fr": "Le pardon des péchés",
      "es": "El perdón de los pecados",
      "ru": "Прощение грехов",
      "ur": "گناہوں کی معافی"
    },
    "arabicText": "رَبَّنَا إِنَّنَا آمَنَّا فَاغْفِرْ لَنَا ذُنُوبَنَا وَقِنَا عَذَابَ النَّارِ",
    "transliteration": "Rabbena innen-amena fagfir lena zunubena ve gina azaben-nar.",
    "translation": {
      "tr": "Ey Rabbimiz! Biz iman ettik; bizim günahlarımızı bağışla ve bizi cehennem azabından koru.",
      "en": "Our Lord, we have believed. Forgive our sins and protect us from the punishment of the Fire.",
      "ar": "يا ربنا، صدّقنا وآمنّا، فاغفر لنا ذنوبنا واحفظنا من عذاب النار.",
      "de": "Unser Herr, wir glauben. Vergib uns unsere Sünden und bewahre uns vor der Strafe des Feuers.",
      "fr": "Notre Seigneur, nous avons cru. Pardonne-nous nos péchés et préserve-nous du châtiment du Feu.",
      "es": "Señor nuestro, hemos creído. Perdona nuestros pecados y protégenos del castigo del Fuego.",
      "ru": "Господь наш! Мы уверовали. Прости наши грехи и защити нас от наказания Огня.",
      "ur": "اے ہمارے رب! ہم ایمان لائے ہیں، پس ہمارے گناہ معاف فرما اور ہمیں آگ کے عذاب سے بچا۔"
    },
    "reflection": {
      "tr": "İmanın getirdiği bilinçle günahların affı ve ebedi kurtuluş niyazı.",
      "en": "Faith moves the believer to ask for forgiveness of sins and eternal salvation.",
      "ar": "يسأل المؤمن، مستشعرًا إيمانه، مغفرة ذنوبه والنجاة في الآخرة.",
      "de": "Aus dem Bewusstsein des Glaubens erwächst die Bitte um Vergebung und ewiges Heil.",
      "fr": "La foi porte le croyant à demander pardon pour ses péchés et à espérer le salut éternel.",
      "es": "La conciencia de la fe lleva a pedir perdón por los pecados y la salvación eterna.",
      "ru": "Осознанная вера побуждает просить о прощении грехов и вечном спасении.",
      "ur": "ایمان کے شعور کے ساتھ گناہوں کی معافی اور ابدی نجات مانگنے کی دعا۔"
    }
  },
  {
    "id": "qd-15",
    "surahAyah": "Âl-i İmrân Suresi, 35",
    "prophetOrContext": "Hz. Meryem'in Annesi",
    "title": {
      "tr": "Allah'a adanan evlat",
      "en": "Consecrated Child to Allah",
      "ar": "نذر الولد لله",
      "de": "Ein Kind dem Dienst Allahs weihen",
      "fr": "Consacrer son enfant au service d’Allah",
      "es": "Consagrar un hijo al servicio de Alá",
      "ru": "Посвящение ребёнка служению Аллаху",
      "ur": "اولاد کو اللہ کی خدمت کے لیے وقف کرنے کی دعا"
    },
    "arabicText": "رَبِّ إِنِّي نَذَرْتُ لَكَ مَا فِي بَطْنِي مُحَرَّرًا فَتَقَبَّلْ مِنِّي ۖ إِنَّكَ أَنتَ السَّمِيعُ الْعَلِيمُ",
    "transliteration": "Rabbi innî nezertü leke mâ fî batnî muharraran fe-tekabbel minnî; inneke ente’s-Semîu’l-Alîm.",
    "translation": {
      "tr": "Rabbim! Karnımdaki çocuğu yalnız sana hizmet etmek üzere adadım. Benden kabul et. Şüphesiz her şeyi işiten ve bilen sensin.",
      "en": "My Lord, I have vowed to dedicate the child in my womb entirely to Your service. Accept this from me. You are the All-Hearing, the All-Knowing.",
      "ar": "يا رب، نذرت لك ما في بطني خالصًا لخدمتك، فتقبّل مني، فأنت تسمع كل شيء وتعلمه.",
      "de": "Mein Herr, ich habe Dir gelobt, das Kind in meinem Leib ganz Deinem Dienst zu weihen. Nimm es von mir an. Du hörst und weißt alles.",
      "fr": "Mon Seigneur, je T’ai voué l’enfant que je porte pour qu’il soit tout entier à Ton service. Accepte mon offrande. Tu entends tout et Tu sais tout.",
      "es": "Señor mío, he prometido consagrar a Tu servicio a la criatura que llevo en mi vientre. Acéptalo de mí. Tú todo lo oyes y todo lo sabes.",
      "ru": "Господи, я дала обет посвятить Тебе дитя, которое ношу, целиком отдав его служению Тебе. Прими это от меня. Ты всё слышишь и всё знаешь.",
      "ur": "اے میرے رب! جو بچہ میرے پیٹ میں ہے اسے میں نے خالص تیری خدمت کے لیے نذر کیا ہے۔ میری طرف سے قبول فرما۔ بے شک تو سب کچھ سنتا اور جانتا ہے۔"
    },
    "reflection": {
      "tr": "Evlatların hayırlı ve dine hizmet edecek şekilde yetişmesi için ebeveyn duası.",
      "en": "A parent's sacred prayer dedicating their offspring to righteousness.",
      "ar": "تسأل أم مريم ربها أن يتقبّل نذرها. وفي دعائها رجاء الوالدين أن ينشأ أولادهما على الخير.",
      "de": "Die Mutter Maryams bittet Allah, ihr Gelübde anzunehmen. In ihren Worten klingt die Hoffnung der Eltern auf ein rechtschaffenes Kind an.",
      "fr": "La mère de Marie demande à Allah d’accepter son vœu. Ses paroles expriment l’espoir des parents de voir leur enfant grandir dans le bien.",
      "es": "La madre de María pide que Alá acepte su promesa. Sus palabras expresan la esperanza de que un hijo crezca haciendo el bien.",
      "ru": "Мать Марьям просит принять её обет. В этой мольбе звучит надежда родителей на то, что их ребёнок вырастет праведным.",
      "ur": "حضرت مریم کی والدہ اپنی نذر کی قبولیت مانگتی ہیں۔ ان کی دعا میں اولاد کی نیک پرورش کی آرزو جھلکتی ہے۔"
    }
  },
  {
    "id": "qd-16",
    "surahAyah": "Âl-i İmrân Suresi, 36",
    "prophetOrContext": "Hz. Meryem'in Annesi",
    "title": {
      "tr": "Evlatların şeytandan korunması",
      "en": "Protection of Children from Satan",
      "ar": "الاستعاذة بالله للأولاد من الشيطان",
      "de": "Schutz für die Kinder vor dem Satan",
      "fr": "Demander protection pour ses enfants contre Satan",
      "es": "Protección para los hijos frente a Satanás",
      "ru": "Защита детей от шайтана",
      "ur": "اولاد کے لیے شیطان سے پناہ"
    },
    "arabicText": "وَإِنِّي أُعِيذُهَا بِكَ وَذُرِّيَّتَهَا مِنَ الشَّيْطَانِ الرَّجِيمِ",
    "transliteration": "Ve inni uizuha bike ve zurriyyeteha mineş-şeytanir-racim.",
    "translation": {
      "tr": "Onu ve onun soyunu kovulmuş şeytandan koruman için sana sığındırıyorum.",
      "en": "And I seek refuge for her in You and [for] her descendants from Satan, the expelled.",
      "ar": "أستجير بك لتحفظها وتحفظ ذريتها من الشيطان المطرود من رحمتك.",
      "de": "Ich vertraue sie und ihre Nachkommen Deinem Schutz vor dem verstoßenen Satan an.",
      "fr": "Je la place, elle et sa descendance, sous Ta protection contre Satan le banni.",
      "es": "Pongo a esta niña y a su descendencia bajo Tu protección frente a Satanás, el expulsado.",
      "ru": "Я прошу Тебя защитить её и её потомство от изгнанного шайтана.",
      "ur": "میں اسے اور اس کی اولاد کو شیطان مردود سے تیری پناہ میں دیتی ہوں۔"
    },
    "reflection": {
      "tr": "Her annenin evlatları için okuyabileceği en güçlü ilahi muhafaza duası.",
      "en": "The ultimate maternal prayer for shielding children from evil influences.",
      "ar": "دعت أم مريم لابنتها ولمن يأتي من نسلها. ويمكن للوالدين أن يسألا الله الحفظ لأولادهما.",
      "de": "Maryams Mutter bittet um Schutz für ihre Tochter und deren Nachkommen. Eltern können dieses Anliegen in ihr eigenes Gebet aufnehmen.",
      "fr": "La mère de Marie prie pour sa fille et pour les générations qui suivront. Les parents peuvent à leur tour demander cette protection.",
      "es": "La madre de María pide amparo para su hija y sus descendientes. Los padres pueden pedir esa protección para sus propios hijos.",
      "ru": "Мать Марьям просит защиты для дочери и её будущих потомков. С такой просьбой родители могут обращаться и за своих детей.",
      "ur": "حضرت مریم کی والدہ نے اپنی بیٹی اور اس کی نسل کے لیے پناہ مانگی۔ والدین بھی اپنی اولاد کی حفاظت کے لیے یہ دعا کر سکتے ہیں۔"
    }
  },
  {
    "id": "qd-18",
    "surahAyah": "Âl-i İmrân Suresi, 53",
    "prophetOrContext": "Hz. İsa'nın Havarileri",
    "title": {
      "tr": "İman edenlerle birlikte olmak",
      "en": "To Be With the Believers",
      "ar": "أن نُكتب مع الشاهدين",
      "de": "Mit den Zeugen der Wahrheit",
      "fr": "Être comptés parmi les témoins",
      "es": "Ser contados entre los testigos",
      "ru": "Быть среди свидетелей истины",
      "ur": "حق کی گواہی دینے والوں میں شمولیت"
    },
    "arabicText": "رَبَّنَا آمَنَّا بِمَا أَنزَلْتَ وَاتَّبَعْنَا الرَّسُولَ فَاكْتُبْنَا مَعَ الشَّاهِدِينَ",
    "transliteration": "Rabbena amenna bima enzelte vetteba'ner-resule fektubna ma'aş-şahidin.",
    "translation": {
      "tr": "Rabbimiz! İndirdiğine iman ettik ve peygambere uyduk. Bizi hakka şahitlik edenlerle birlikte yaz.",
      "en": "Our Lord, we have believed in what You revealed and have followed the messenger, so register us among the witnesses [to truth].",
      "ar": "ربنا، صدّقنا بما أنزلت واتّبعنا رسولك، فاكتبنا في جملة من يشهدون بالحق.",
      "de": "Unser Herr, wir glauben an das, was Du offenbart hast, und folgen dem Gesandten. Zähle uns zu denen, die Zeugnis ablegen.",
      "fr": "Notre Seigneur, nous croyons à ce que Tu as révélé et nous suivons le messager. Inscris-nous parmi les témoins.",
      "es": "Señor nuestro, creemos en lo que has revelado y seguimos al mensajero. Cuéntanos entre quienes dan testimonio.",
      "ru": "Господь наш, мы уверовали в то, что Ты ниспослал, и последовали за посланником. Запиши же нас среди свидетелей.",
      "ur": "اے ہمارے رب! جو تو نے نازل کیا ہم اس پر ایمان لائے اور رسول کی پیروی کی۔ ہمیں گواہی دینے والوں میں لکھ لے۔"
    },
    "reflection": {
      "tr": "Hakikat yolunda sadık müminlerle omuz omuza olma arzusu.",
      "en": "A heartfelt prayer to remain firmly aligned with truthful believers.",
      "ar": "يجمع الحواريون بين الإيمان بما أنزل الله واتباع الرسول، ويرجون صحبة أهل الصدق.",
      "de": "Die Jünger verbinden ihren Glauben mit der Nachfolge des Gesandten und bitten darum, mit den Aufrichtigen die Wahrheit zu bezeugen.",
      "fr": "Les disciples joignent la foi à l’engagement de suivre le messager. Ils souhaitent témoigner de la vérité aux côtés des croyants sincères.",
      "es": "Los discípulos unen la fe con la decisión de seguir al mensajero y piden dar testimonio de la verdad junto a los sinceros.",
      "ru": "Ученики соединяют веру с готовностью следовать за посланником и просят быть рядом с искренними свидетелями истины.",
      "ur": "حواریوں نے ایمان کے ساتھ رسول کی پیروی کا اقرار کیا اور چاہا کہ وہ سچے اہل ایمان کے ساتھ حق کی گواہی دیں۔"
    }
  },
  {
    "id": "qd-19",
    "surahAyah": "Âl-i İmrân Suresi, 147",
    "prophetOrContext": "Müminler",
    "title": {
      "tr": "Hataların affedilmesi ve zafer",
      "en": "Forgiveness of Errors and Victory",
      "ar": "المغفرة والثبات والنصر",
      "de": "Vergebung, Standhaftigkeit und Beistand",
      "fr": "Pardon, fermeté et secours",
      "es": "Perdón, firmeza y auxilio",
      "ru": "Прощение, стойкость и помощь",
      "ur": "مغفرت، ثابت قدمی اور مدد"
    },
    "arabicText": "رَبَّنَا اغْفِرْ لنا ذُنُوبَنَا وَإِسْرَافَنَا فِي أَمْرِنَا وَثَبِّتْ أَقْدَامَنَا وَانصُرْنَا عَلَى الْقَوْمِ الْكَافِرِينَ",
    "transliteration": "Rabbenağfir lenâ zünûbenâ ve isrâfenâ fî emrinâ ve sebbit ekdâmenâ vensurnâ ale’l-kavmi’l-kâfirîn.",
    "translation": {
      "tr": "Rabbimiz! Günahlarımızı ve işlerimizdeki aşırılıklarımızı bağışla. Ayaklarımızı sağlamlaştır ve inkârcı topluluğa karşı bize yardım et.",
      "en": "Our Lord, forgive us our sins and the excess in our affairs and plant our feet firmly and give us victory over the disbelieving people.",
      "ar": "ربنا، اغفر لنا ذنوبنا وما تجاوزنا فيه الحدّ من أعمالنا، وثبّت أقدامنا وانصرنا على القوم الكافرين.",
      "de": "Unser Herr, vergib uns unsere Sünden und wo wir in unserem Handeln das Maß überschritten haben. Lass uns fest stehen und hilf uns gegen das ungläubige Volk.",
      "fr": "Notre Seigneur, pardonne nos péchés et nos excès dans nos actes. Affermis nos pas et secours-nous contre le peuple qui refuse de croire.",
      "es": "Señor nuestro, perdona nuestros pecados y los excesos que hemos cometido. Afirma nuestros pasos y ayúdanos frente al pueblo que rechaza la fe.",
      "ru": "Господь наш, прости наши грехи и то, в чём мы преступили меру. Укрепи наши стопы и помоги нам против людей, отвергающих веру.",
      "ur": "اے ہمارے رب! ہمارے گناہ اور ہمارے کاموں میں ہونے والی زیادتیاں معاف فرما، ہمارے قدم جما دے اور منکر قوم کے مقابلے میں ہماری مدد فرما۔"
    },
    "reflection": {
      "tr": "Kusurların bağışlanması ve zorluklara karşı sebat isteme duası.",
      "en": "A prayer for divine pardon, moderation, and steadfast perseverance.",
      "ar": "يجمع الداعي بين الاعتراف بالتقصير وسؤال الله الثبات عند الشدائد.",
      "de": "Wer so betet, erkennt eigene Verfehlungen an und bittet um Standhaftigkeit in schweren Zeiten.",
      "fr": "Cette prière associe la reconnaissance de ses fautes à la demande de tenir ferme dans l’épreuve.",
      "es": "Quien reza reconoce sus faltas y pide firmeza para afrontar las dificultades.",
      "ru": "В этой мольбе признание своих ошибок соединяется с просьбой о стойкости в испытании.",
      "ur": "اس دعا میں اپنی کوتاہی کا اقرار بھی ہے اور مشکل گھڑی میں ثابت قدمی کی درخواست بھی۔"
    }
  },
  {
    "id": "qd-20",
    "surahAyah": "Âl-i İmrân Suresi, 191-193",
    "prophetOrContext": "Ulü’l-Elbâb (Akıl Sahipleri)",
    "title": {
      "tr": "Ahiret kurtuluşu ve güzel ölüm",
      "en": "Salvation in the Hereafter and Good Death",
      "ar": "النجاة من النار والوفاة مع الأبرار",
      "de": "Bewahrung vor dem Feuer und ein gutes Ende",
      "fr": "Être préservés du Feu et mourir parmi les justes",
      "es": "Protección del Fuego y un buen final",
      "ru": "Спасение от Огня и кончина среди праведных",
      "ur": "آگ سے نجات اور نیک لوگوں کے ساتھ خاتمہ"
    },
    "arabicText": "رَبَّنَا مَا خَلَقْتَ هَٰذَا بَاطِلًا سُبْحَانَكَ فَقِنَا عَذَابَ النَّارِ ۝ رَبَّنَا فَاغْفِرْ لَنَا ذُنُوبَنَا وَكَفِّرْ عَنَّا سَيِّئَاتِنَا وَتَوَفَّنَا مَعَ الْأَبْرَارِ",
    "transliteration": "Rabbenâ mâ halakte hâzâ bâtılan sübhâneke fe-kınâ azâbe’n-nâr. Rabbenâ fağfir lenâ zünûbenâ ve keffir annâ seyyiâtinâ ve teveffenâ mea’l-ebrâr.",
    "translation": {
      "tr": "Rabbimiz! Sen bunu boş yere yaratmadın. Seni tenzih ederiz; bizi ateşin azabından koru. Rabbimiz! Günahlarımızı bağışla, kötülüklerimizi ört ve canımızı iyilerle (ebrâr) birlikte al.",
      "en": "Our Lord, You did not create this in vain. Glory be to You! Protect us from the punishment of the Fire. Our Lord, forgive our sins, wipe away our misdeeds, and let us die among the righteous.",
      "ar": "ربنا، لم تخلق هذا عبثًا، تنزّهت عن ذلك، فاحفظنا من عذاب النار. ربنا، اغفر ذنوبنا وامحُ سيئاتنا وتوفّنا مع أهل البر.",
      "de": "Unser Herr, Du hast dies nicht vergeblich erschaffen. Gepriesen bist Du! Bewahre uns vor der Strafe des Feuers. Unser Herr, vergib unsere Sünden, tilge unsere Verfehlungen und lass uns mit den Rechtschaffenen sterben.",
      "fr": "Notre Seigneur, Tu n’as pas créé tout cela en vain. Gloire à Toi ! Préserve-nous du châtiment du Feu. Notre Seigneur, pardonne nos péchés, efface nos fautes et fais-nous mourir parmi les justes.",
      "es": "Señor nuestro, no has creado esto en vano. ¡Gloria a Ti! Líbranos del castigo del Fuego. Señor nuestro, perdona nuestros pecados, borra nuestras faltas y haz que muramos entre los justos.",
      "ru": "Господь наш, Ты не создал этого напрасно. Пречист Ты! Убереги нас от мучений Огня. Господь наш, прости наши грехи, изгладь дурные поступки и упокой нас среди праведных.",
      "ur": "اے ہمارے رب! تو نے یہ سب بے مقصد پیدا نہیں کیا۔ تو پاک ہے، ہمیں آگ کے عذاب سے بچا۔ اے ہمارے رب! ہمارے گناہ بخش دے، ہماری برائیاں مٹا دے اور ہمیں نیک لوگوں کے ساتھ وفات دے۔"
    },
    "reflection": {
      "tr": "Kainatın tefekkürü ile başlayan ve imanla güzel bir ölümle biten muazzam dua.",
      "en": "A transcendent prayer born from contemplating creation, leading to a righteous end.",
      "ar": "يبدأ الدعاء بالتفكّر في الخلق وينتهي برجاء المغفرة وحسن الخاتمة مع الأبرار.",
      "de": "Aus dem Nachdenken über die Schöpfung erwächst die Bitte um Vergebung und um ein Lebensende in Gemeinschaft mit den Rechtschaffenen.",
      "fr": "La contemplation de la création conduit à demander le pardon et une fin de vie en compagnie des justes.",
      "es": "La reflexión sobre la creación lleva a pedir perdón y a desear que la vida termine en compañía de los justos.",
      "ru": "Размышление о сотворённом переходит в просьбу о прощении и благом завершении жизни среди праведников.",
      "ur": "تخلیق پر غور سے شروع ہونے والی یہ دعا مغفرت اور نیک لوگوں کے ساتھ اچھے خاتمے کی آرزو پر ختم ہوتی ہے۔"
    }
  },
  {
    "id": "qd-21",
    "surahAyah": "Nisâ Suresi, 75",
    "prophetOrContext": "Mazlumlar",
    "title": {
      "tr": "Zulümden kurtulma duası",
      "en": "Rescue from Oppression",
      "ar": "النجاة من الظلم",
      "de": "Befreiung aus der Unterdrückung",
      "fr": "Être délivrés de l’oppression",
      "es": "Liberación de la opresión",
      "ru": "Избавление от притеснения",
      "ur": "ظلم سے نجات"
    },
    "arabicText": "رَبَّنَا أَخْرِجْنَا مِنْ هَٰذِهِ الْقَرْيَةِ الظَّالِمِ أَهْلُهَا وَاجْعَلْ لَنَا مِنْ لَدُنْكَ وَلِيًّا وَاجْعَلْ لَنَا مِنْ لَدُنْكَ نَصِيرًا",
    "transliteration": "Rabbenâ ahricnâ min hâzihi’l-karyeti’z-zâlimi ehlühâ vec‘al lenâ min ledünke veliyyen vec‘al lenâ min ledünke nasîrâ.",
    "translation": {
      "tr": "Rabbimiz! Bizi halkı zalim olan bu şehirden çıkar. Bize kendi katından bir koruyucu ver, bize bir yardımcı gönder.",
      "en": "Our Lord, take us out of this city of oppressive people and appoint for us from Yourself a protector and a helper.",
      "ar": "ربنا، أخرجنا من هذه البلدة التي يظلم أهلها، واجعل لنا من عندك من يتولّى أمرنا ومن ينصرنا.",
      "de": "Unser Herr, führe uns aus dieser Stadt hinaus, deren Bewohner Unrecht tun. Gib uns von Dir einen Beschützer und jemanden, der uns beisteht.",
      "fr": "Notre Seigneur, fais-nous sortir de cette ville dont les habitants commettent l’injustice. Accorde-nous de Ta part un protecteur et un secours.",
      "es": "Señor nuestro, sácanos de esta ciudad cuyos habitantes cometen injusticias. Concédenos de Tu parte quien nos proteja y quien nos auxilie.",
      "ru": "Господь наш, выведи нас из этого города, жители которого творят несправедливость. Пошли нам от Тебя защитника и помощника.",
      "ur": "اے ہمارے رب! ہمیں اس بستی سے نکال جس کے باشندے ظالم ہیں۔ اپنی طرف سے ہمارے لیے کوئی سرپرست اور کوئی مددگار مقرر فرما۔"
    },
    "reflection": {
      "tr": "Zulüm ve baskı altında kalanların ilahi kurtuluş ve koruma istemesi.",
      "en": "The fervent plea of those suffering under injustice for divine rescue.",
      "ar": "يسأل المستضعفون الله مخرجًا من القهر ومن يحميهم ويعينهم.",
      "de": "Menschen unter Zwang bitten Allah um einen Ausweg, um Schutz und um Hilfe.",
      "fr": "Les opprimés demandent à Allah une issue, une protection et une aide face à la violence qu’ils subissent.",
      "es": "Quienes sufren opresión piden a Alá una salida y a alguien que los proteja y los ayude.",
      "ru": "Притесняемые просят Аллаха открыть им выход и послать тех, кто их защитит и поддержит.",
      "ur": "مظلوم اللہ سے جبر سے نکلنے کا راستہ، حفاظت اور مدد مانگتے ہیں۔"
    }
  },
  {
    "id": "qd-22",
    "surahAyah": "Mâide Suresi, 83",
    "prophetOrContext": "Hakikati Dinleyenler",
    "title": {
      "tr": "Hakikate şahit olmak",
      "en": "Witnessing the Truth",
      "ar": "الشهادة بالحق",
      "de": "Die Wahrheit bezeugen",
      "fr": "Témoigner de la vérité",
      "es": "Dar testimonio de la verdad",
      "ru": "Свидетельство об истине",
      "ur": "حق کی گواہی"
    },
    "arabicText": "رَبَّنَا آمَنَّا فَاكْتُبْنَا مَعَ الشَّاهِدِينَ",
    "transliteration": "Rabbena amenna fektubna ma'aş-şahidin.",
    "translation": {
      "tr": "Rabbimiz! İman ettik. Bizi hakka şahitlik edenlerle birlikte yaz.",
      "en": "Our Lord, we have believed, so register us among the witnesses.",
      "ar": "ربنا، آمنّا فاكتبنا مع الذين يشهدون بالحق.",
      "de": "Unser Herr, wir glauben. Zähle uns zu den Zeugen der Wahrheit.",
      "fr": "Notre Seigneur, nous croyons. Inscris-nous parmi ceux qui témoignent.",
      "es": "Señor nuestro, hemos creído. Cuéntanos entre los testigos.",
      "ru": "Господь наш, мы уверовали. Запиши нас среди свидетелей.",
      "ur": "اے ہمارے رب! ہم ایمان لے آئے، ہمیں گواہی دینے والوں میں لکھ لے۔"
    },
    "reflection": {
      "tr": "Hakikate teslim olanların samimi iman ve şahitlik niyazı.",
      "en": "A sincere pledge of faith and desire to stand among truth-bearers.",
      "ar": "عندما يعرف المؤمن الحق يستجيب له بالإيمان ويرجو أن يكون من شهوده.",
      "de": "Wer die Wahrheit erkennt, bekennt seinen Glauben und bittet darum, für sie Zeugnis ablegen zu dürfen.",
      "fr": "En reconnaissant la vérité, les croyants professent leur foi et demandent à figurer parmi ses témoins.",
      "es": "Quien reconoce la verdad declara su fe y pide estar entre quienes dan testimonio de ella.",
      "ru": "Признав истину, верующие исповедуют свою веру и просят причислить их к тем, кто о ней свидетельствует.",
      "ur": "حق کو پہچان کر اہل ایمان اپنے یقین کا اقرار کرتے اور اس کے گواہوں میں شامل ہونے کی دعا مانگتے ہیں۔"
    }
  },
  {
    "id": "qd-24",
    "surahAyah": "A'râf Suresi, 47",
    "prophetOrContext": "A'râf Ehli",
    "title": {
      "tr": "Zalimlerle beraber olmamak",
      "en": "Not Being With Oppressors",
      "ar": "ألا نكون مع الظالمين",
      "de": "Nicht zu den Unrecht Tuenden gehören",
      "fr": "Être préservés du sort des injustes",
      "es": "No estar entre los injustos",
      "ru": "Не оказаться среди несправедливых",
      "ur": "ظالموں میں شامل ہونے سے پناہ"
    },
    "arabicText": "رَبَّنَا لَا تَجْعَلْنَا مَعَ الْقَوْمِ الظَّالِمِينَ",
    "transliteration": "Rabbenâ lâ tec‘alnâ mea’l-kavmi’z-zâlimîn.",
    "translation": {
      "tr": "Rabbimiz! Bizi zalimler topluluğuyla birlikte bulundurma.",
      "en": "Our Lord, do not place us with the wrongdoing people.",
      "ar": "ربنا، لا تجعلنا في جملة القوم الذين ظلموا.",
      "de": "Unser Herr, geselle uns nicht zu den Menschen, die Unrecht tun.",
      "fr": "Notre Seigneur, ne nous place pas parmi les gens qui commettent l’injustice.",
      "es": "Señor nuestro, no nos pongas junto a quienes cometen injusticias.",
      "ru": "Господь наш, не причисляй нас к людям, творящим несправедливость.",
      "ur": "اے ہمارے رب! ہمیں ظالم لوگوں کے ساتھ نہ رکھ۔"
    },
    "reflection": {
      "tr": "Zalimlerin akıbetine ortak olmaktan ve zulme rıza göstermekten sığınma.",
      "en": "Seeking protection from association with injustice and tyranny.",
      "ar": "نسأل الله أن يجنّبنا الرضا بالظلم وأن يصوننا من مصير الظالمين.",
      "de": "Wir bitten darum, Unrecht niemals gutzuheißen und vor dem Schicksal der Unterdrücker bewahrt zu werden.",
      "fr": "Nous demandons de ne jamais approuver l’injustice et d’être préservés du sort de ceux qui la commettent.",
      "es": "Pedimos que Alá nos libre de consentir la injusticia y de compartir el destino de los opresores.",
      "ru": "Мы просим уберечь нас от согласия на несправедливость и от участи притеснителей.",
      "ur": "ہم اللہ سے پناہ مانگتے ہیں کہ ظلم کو قبول کریں یا ظالموں کے انجام میں شریک ہوں۔"
    }
  },
  {
    "id": "qd-27",
    "surahAyah": "Yûnus Suresi, 85-86",
    "prophetOrContext": "Hz. Musa'ya İman Edenler",
    "title": {
      "tr": "Haksızlıktan ve baskıdan kurtulmak",
      "en": "Escape from Injustice and Pressure",
      "ar": "النجاة من الفتنة والاضطهاد",
      "de": "Rettung aus Bedrängnis",
      "fr": "Être délivrés de l’épreuve et de l’oppression",
      "es": "Salvación ante la prueba y la opresión",
      "ru": "Избавление от испытания и гнёта",
      "ur": "آزمائش اور ظلم سے نجات"
    },
    "arabicText": "رَبَّنَا لَا تَجْعَلْنَا فِتْنَةً لِّلْقَوْمِ الظَّالِمِينَ • وَنَجِّنَا بِرَحْمَتِكَ مِنَ الْقَوْمِ الْكَافِرِينَ",
    "transliteration": "Rabbenâ lâ tec‘alnâ fitneten li’l-kavmi’z-zâlimîn. Ve neccinâ bi-rahmetike mine’l-kavmi’l-kâfirîn.",
    "translation": {
      "tr": "Rabbimiz! Bizi zalim topluluğun baskı ve sınavına uğratma. Rahmetinle bizi inkârcı topluluktan kurtar.",
      "en": "Our Lord, do not make us a trial for those who do wrong. In Your mercy, save us from the people who reject faith.",
      "ar": "ربنا، لا تجعلنا فتنة للقوم الظالمين، وأنقذنا برحمتك من القوم الكافرين.",
      "de": "Unser Herr, lass uns nicht zur Prüfung für die werden, die Unrecht tun. Rette uns durch Deine Barmherzigkeit vor dem ungläubigen Volk.",
      "fr": "Notre Seigneur, ne fais pas de nous une épreuve pour les injustes. Par Ta miséricorde, délivre-nous du peuple qui refuse de croire.",
      "es": "Señor nuestro, no hagas de nosotros una prueba para los injustos. Por Tu misericordia, líbranos del pueblo que niega la fe.",
      "ru": "Господь наш, не делай нас испытанием для несправедливых людей и по Своей милости спаси нас от людей, отвергающих веру.",
      "ur": "اے ہمارے رب! ہمیں ظالم لوگوں کے لیے آزمائش نہ بنا اور اپنی رحمت سے ہمیں منکر قوم سے نجات دے۔"
    },
    "reflection": {
      "tr": "Baskı ve zulüm dönemlerinde hidayet ve selamette sabit kalma duası.",
      "en": "A plea for divine deliverance from oppressive authorities.",
      "ar": "عند اشتداد القهر يتوجّه المؤمن إلى الله، طالبًا الثبات والسلامة برحمته.",
      "de": "In Zeiten der Unterdrückung bitten Gläubige Allah um Standhaftigkeit und um Rettung durch Sein Erbarmen.",
      "fr": "Face à l’oppression, les croyants demandent à Allah de les affermir et de les mettre en sûreté par Sa miséricorde.",
      "es": "En tiempos de opresión, los creyentes piden firmeza y confían su seguridad a la misericordia de Alá.",
      "ru": "Во времена притеснений верующие просят Аллаха даровать им стойкость и спасти их по Своей милости.",
      "ur": "ظلم کے وقت اہل ایمان اللہ سے ثابت قدمی مانگتے اور اس کی رحمت سے سلامتی کی امید رکھتے ہیں۔"
    }
  },
  {
    "id": "qd-32",
    "surahAyah": "İsrâ Suresi, 24",
    "prophetOrContext": "Genel / Kur'an Emri",
    "title": {
      "tr": "Anne ve baba için dua",
      "en": "Prayer for Parents",
      "ar": "الدعاء للوالدين بالرحمة",
      "de": "Erbarmen für die Eltern",
      "fr": "Demander miséricorde pour ses parents",
      "es": "Misericordia para los padres",
      "ru": "Мольба о милости к родителям",
      "ur": "والدین کے لیے رحمت کی دعا"
    },
    "arabicText": "رَّبِّ ارْحَمْهُما كَما رَبَّيانِي صَغِيرًا",
    "transliteration": "Rabbi-rhamhuma kama rabbeyani sagira.",
    "translation": {
      "tr": "Rabbim! Onlar beni küçükken nasıl merhametle yetiştirdilerse sen de onlara öyle merhamet et.",
      "en": "My Lord, have mercy upon them as they brought me up [when I was] small.",
      "ar": "يا رب، ارحم والديّ كما ربّياني في صغري.",
      "de": "Mein Herr, erbarme Dich meiner Eltern, wie sie mich aufgezogen haben, als ich klein war.",
      "fr": "Mon Seigneur, fais miséricorde à mes parents, comme ils m’ont élevé quand j’étais petit.",
      "es": "Señor mío, ten misericordia de mis padres, igual que ellos me criaron cuando era pequeño.",
      "ru": "Господи, помилуй моих родителей, как они растили меня в детстве.",
      "ur": "اے میرے رب! میرے ماں باپ پر رحم فرما جیسے انہوں نے بچپن میں میری پرورش کی۔"
    },
    "reflection": {
      "tr": "Anne babaya vefa borcunu ödemenin ve ilahi merhamet dilemenin en güzel yolu.",
      "en": "The sacred Quranic invocation honoring and invoking mercy upon parents.",
      "ar": "يستحضر الابن عناية والديه به صغيرًا، ويسأل لهما رحمة الله وفاءً وإحسانًا.",
      "de": "Die Erinnerung an ihre Fürsorge in der Kindheit wird zum dankbaren Gebet für die Eltern.",
      "fr": "Se souvenir de leurs soins pendant notre enfance nous invite à demander avec gratitude la miséricorde d’Allah pour eux.",
      "es": "Al recordar los cuidados que recibimos en la infancia, pedimos con gratitud la misericordia de Alá para nuestros padres.",
      "ru": "Вспоминая родительскую заботу в детстве, мы с благодарностью просим для родителей милости Аллаха.",
      "ur": "بچپن میں والدین کی شفقت کو یاد کرتے ہوئے ہم شکر گزاری کے ساتھ ان کے لیے اللہ سے رحمت مانگتے ہیں۔"
    }
  },
  {
    "id": "qd-34",
    "surahAyah": "Kehf Suresi, 10",
    "prophetOrContext": "Ashâb-ı Kehf",
    "title": {
      "tr": "Zor durumlardan çıkış yolu istemek",
      "en": "Seeking Exit from Difficult Situations",
      "ar": "طلب الرشد في الشدّة",
      "de": "Ein guter Ausweg in der Not",
      "fr": "Trouver une voie juste dans la difficulté",
      "es": "Pedir orientación en la dificultad",
      "ru": "Верный путь в трудной ситуации",
      "ur": "مشکل میں صحیح راستے کی دعا"
    },
    "arabicText": "رَبَّنَا آتِنَا مِنْ لَدُنْكَ رَحْمَةً وَهَيِّئْ لَنَا مِنْ أَمْرِنَا رَشَدًا",
    "transliteration": "Rabbena atina min ledunke rahmeten ve heyyi' lena min emrina reşeda.",
    "translation": {
      "tr": "Rabbimiz! Bize kendi katından rahmet ver ve içinde bulunduğumuz durumda bize doğru bir çıkış yolu hazırla.",
      "en": "Our Lord, grant us from Yourself mercy and prepare for us from our affair right guidance.",
      "ar": "ربنا، هب لنا رحمة من عندك ويسّر لنا في أمرنا سبيل الرشد.",
      "de": "Unser Herr, schenke uns Barmherzigkeit von Dir und ebne uns in unserer Lage einen Weg, auf dem wir richtig handeln.",
      "fr": "Notre Seigneur, accorde-nous une miséricorde venant de Toi et prépare-nous, dans notre situation, une voie de droiture.",
      "es": "Señor nuestro, concédenos misericordia de Tu parte y prepáranos un camino acertado en esta situación.",
      "ru": "Господь наш, одари нас милостью от Тебя и устрой наше дело так, чтобы мы поступили верно.",
      "ur": "اے ہمارے رب! ہمیں اپنے پاس سے رحمت عطا فرما اور ہمارے معاملے میں ہمارے لیے بھلائی کی راہ ہموار کر دے۔"
    },
    "reflection": {
      "tr": "Çıkmaz sokaklarda kalanların imdadına yetişen ilahi kolaylık duası.",
      "en": "The refuge of the youth of the cave when facing extreme hardship.",
      "ar": "حين تضيق السبل، تذكّرنا دعوة أصحاب الكهف أن نسأل الله الرحمة وحسن التصرّف.",
      "de": "Wenn kein Ausweg erkennbar ist, erinnert das Gebet der Gefährten der Höhle daran, um Erbarmen und gute Führung zu bitten.",
      "fr": "Quand toute issue semble fermée, la prière des gens de la Caverne nous invite à demander miséricorde et discernement.",
      "es": "Cuando parece que no hay salida, la oración de los jóvenes de la cueva nos recuerda que podemos pedir misericordia y buen juicio.",
      "ru": "Когда не видно выхода, мольба юношей пещеры напоминает просить о милости и верном решении.",
      "ur": "جب کوئی راستہ دکھائی نہ دے تو اصحاب کہف کی دعا ہمیں رحمت اور درست رہنمائی مانگنا سکھاتی ہے۔"
    }
  },
  {
    "id": "qd-43",
    "surahAyah": "Müminûn Suresi, 109",
    "prophetOrContext": "Müminler",
    "title": {
      "tr": "İman, bağışlanma ve merhamet",
      "en": "Faith, Forgiveness and Mercy",
      "ar": "الإيمان والمغفرة والرحمة",
      "de": "Glaube, Vergebung und Erbarmen",
      "fr": "Foi, pardon et miséricorde",
      "es": "Fe, perdón y misericordia",
      "ru": "Вера, прощение и милость",
      "ur": "ایمان، بخشش اور رحمت"
    },
    "arabicText": "رَبَّنَا آمَنَّا فَاغْفِرْ لَنَا وَارْحَمْنَا وَأَنتَ خَيْرُ الرَّاحِمِينَ",
    "transliteration": "Rabbena amenna fagfir lena verhamna ve ente hayrur-rahimin.",
    "translation": {
      "tr": "Rabbimiz! Biz iman ettik. Bizi bağışla ve bize merhamet et. Sen merhamet edenlerin en hayırlısısın.",
      "en": "Our Lord, we have believed, so forgive us and have mercy upon us, and You are the best of the merciful.",
      "ar": "ربنا، آمنّا بك فاغفر لنا وارحمنا، فأنت خير من يرحم.",
      "de": "Unser Herr, wir glauben. Vergib uns und erbarme Dich unser. Du bist der Beste der Barmherzigen.",
      "fr": "Notre Seigneur, nous croyons. Pardonne-nous et fais-nous miséricorde. Tu es le meilleur de ceux qui font miséricorde.",
      "es": "Señor nuestro, hemos creído. Perdónanos y ten misericordia de nosotros. Tú eres el mejor de quienes se compadecen.",
      "ru": "Господь наш, мы уверовали. Прости и помилуй нас. Ты лучший из милующих.",
      "ur": "اے ہمارے رب! ہم ایمان لائے، ہمیں بخش دے اور ہم پر رحم فرما۔ تو سب رحم کرنے والوں سے بہتر ہے۔"
    },
    "reflection": {
      "tr": "İmanın getirdiği huzurla ilahi merhamete sığınma.",
      "en": "A concise yet comprehensive plea for divine mercy rooted in faith.",
      "ar": "يقرّ المؤمن بإيمانه ويلجأ إلى رحمة الله، جامعًا بين طلب العفو والرجاء.",
      "de": "Das Gebet verbindet das Bekenntnis zum Glauben mit der Hoffnung auf Allahs Vergebung und Erbarmen.",
      "fr": "La profession de foi se prolonge ici par un appel confiant au pardon et à la miséricorde d’Allah.",
      "es": "La profesión de fe va acompañada de la esperanza en el perdón y la misericordia de Alá.",
      "ru": "Исповедуя веру, человек обращается к Аллаху с надеждой на Его прощение и милость.",
      "ur": "اپنے ایمان کا اقرار کرتے ہوئے بندہ اللہ کی مغفرت اور رحمت کی امید لے کر اس کی طرف رجوع کرتا ہے۔"
    }
  },
  {
    "id": "qd-44",
    "surahAyah": "Furkân Suresi, 65-66",
    "prophetOrContext": "Rahmân'ın Kullarları",
    "title": {
      "tr": "Cehennem azabından korunmak",
      "en": "Protection from Hellfire",
      "ar": "الوقاية من عذاب جهنّم",
      "de": "Schutz vor der Strafe der Hölle",
      "fr": "Être préservés du châtiment de l’Enfer",
      "es": "Protección del castigo del Infierno",
      "ru": "Защита от мучений Ада",
      "ur": "جہنم کے عذاب سے حفاظت"
    },
    "arabicText": "رَبَّنَا اصْرِفْ عَنَّا عَذَابَ جَهَنَّمَ ۖ إِنَّ عَذَابَهَا كَانَ غَرَامًا • إِنَّهَا سَاءَت مُسْتَقَرًّا وَمُقَامًا",
    "transliteration": "Rabban-srif anna azabe cehennem, inne azabeha kane garama. Inneha saet mustegarran ve mugama.",
    "translation": {
      "tr": "Ey Rabbimiz! Cehennem azabını bizden uzaklaştır. Çünkü onun azabı sürekli ve ağırdır. Orası gerçekten ne kötü bir duraktır.",
      "en": "Our Lord, avert from us the punishment of Hell. Indeed, its punishment is ever adhering. Indeed, it is evil as a settlement and residence.",
      "ar": "ربنا، أبعد عنّا عذاب جهنّم، فإن عذابها ملازم، وبئست مكانًا للاستقرار والإقامة.",
      "de": "Unser Herr, wende die Strafe der Hölle von uns ab. Ihre Strafe lässt nicht los. Was für ein schlimmer Ort, um sich niederzulassen und zu bleiben!",
      "fr": "Notre Seigneur, écarte de nous le châtiment de l’Enfer, car son tourment s’attache à celui qu’il atteint. Quel terrible lieu de séjour et de demeure !",
      "es": "Señor nuestro, aparta de nosotros el castigo del Infierno, pues su tormento no da tregua. ¡Qué terrible lugar para instalarse y permanecer!",
      "ru": "Господь наш, отврати от нас мучения Ада, ведь его наказание неотступно. Как же скверен он как место пребывания и обитель!",
      "ur": "اے ہمارے رب! جہنم کا عذاب ہم سے پھیر دے۔ اس کا عذاب چمٹ کر رہنے والا ہے۔ وہ ٹھہرنے اور رہنے کی بہت ہی بری جگہ ہے۔"
    },
    "reflection": {
      "tr": "Ebedi kurtuluş ve cehennemden muhafaza için Rahman'ın kullarının duası.",
      "en": "The earnest supplication of the true servants of the Most Merciful for salvation.",
      "ar": "من دعاء عباد الرحمن أن يقيهم الله النار ويرزقهم النجاة في الآخرة.",
      "de": "Die Diener des Allerbarmers bitten darum, vor dem Feuer bewahrt zu werden und im Jenseits Rettung zu finden.",
      "fr": "Les serviteurs du Tout Miséricordieux demandent à Allah de les préserver du Feu et de leur accorder le salut dans l’au-delà.",
      "es": "Los siervos del Misericordioso piden a Alá que los preserve del Fuego y les conceda la salvación en la otra vida.",
      "ru": "Рабы Милостивого просят Аллаха уберечь их от Огня и даровать спасение в будущей жизни.",
      "ur": "رحمٰن کے بندے اللہ سے دعا کرتے ہیں کہ وہ انہیں آگ کے عذاب سے محفوظ رکھے اور آخرت میں نجات دے۔"
    }
  },
  {
    "id": "qd-45",
    "surahAyah": "Furkân Suresi, 74",
    "prophetOrContext": "İbadurrahman",
    "title": {
      "tr": "Aile huzuru ve hayırlı evlatlar",
      "en": "Family Harmony and Righteous Children",
      "ar": "صلاح الأسرة وقرّة العين",
      "de": "Freude an der Familie und ein gutes Vorbild",
      "fr": "Joie en famille et exemple pour les pieux",
      "es": "Alegría en la familia y buen ejemplo",
      "ru": "Семейная радость и добрый пример",
      "ur": "گھر کا سکون اور نیک اولاد"
    },
    "arabicText": "رَبَّنَا هَبْ لَنَا مِنْ أَزْوَاجِنَا وَذُرِّيَّاتِنَا قُرَّةَ أَعْيُنٍ وَاجْعَلْنَا لِلْمُتَّقِينَ إِمَامًا",
    "transliteration": "Rabbena heb lena min ezvacina ve zurriyyatina kurrete a'yunin vec-alna lil-muttakine imama.",
    "translation": {
      "tr": "Ey Rabbimiz! Bize göz aydınlığı olacak eşler ve zürriyetler bağışla ve bizi takva sahiplerine önder kıl.",
      "en": "Our Lord, grant us from among our wives and offspring comfort to our eyes and make us an example for the righteous.",
      "ar": "ربنا، هب لنا من أزواجنا وذريتنا ما تقرّ به أعيننا، واجعلنا قدوة لأهل التقوى.",
      "de": "Unser Herr, schenke uns an unseren Ehepartnern und Nachkommen Freude und mache uns den Gottesfürchtigen zum Vorbild.",
      "fr": "Notre Seigneur, fais que nos conjoints et nos descendants soient la joie de nos yeux, et fais de nous un exemple pour ceux qui Te craignent.",
      "es": "Señor nuestro, haz que nuestros cónyuges y descendientes sean la alegría de nuestros ojos y haz de nosotros un ejemplo para los piadosos.",
      "ru": "Господь наш, даруй нам отраду для глаз в наших супругах и потомках и сделай нас примером для богобоязненных.",
      "ur": "اے ہمارے رب! ہمارے شریکِ حیات اور ہماری اولاد کو ہماری آنکھوں کی ٹھنڈک بنا اور ہمیں پرہیزگاروں کے لیے نمونہ بنا۔"
    },
    "reflection": {
      "tr": "Huzurlu bir yuva ve ahlaklı nesiller yetiştirme ideali taşıyanların duası.",
      "en": "The definitive prayer for domestic bliss and righteous progeny.",
      "ar": "نسأل لبيوتنا السكينة ولأولادنا الصلاح، وأن نكون نحن أنفسنا قدوة في الخير.",
      "de": "Wer um eine Familie in Frieden und um rechtschaffene Kinder bittet, bittet zugleich darum, selbst ein gutes Vorbild zu sein.",
      "fr": "On demande la paix du foyer et la droiture des enfants tout en souhaitant montrer soi-même l’exemple.",
      "es": "Pedimos paz en el hogar y rectitud para los hijos, junto con la capacidad de dar buen ejemplo.",
      "ru": "Прося о мире в доме и о праведных детях, мы просим и о том, чтобы самим подавать добрый пример.",
      "ur": "اس دعا میں گھر کے سکون اور اولاد کی نیکی کے ساتھ خود اچھا نمونہ بننے کی خواہش بھی ہے۔"
    }
  },
  {
    "id": "qd-49",
    "surahAyah": "Mü'min Suresi, 7",
    "prophetOrContext": "Arş'ı Taşıyan Melekler",
    "title": {
      "tr": "Meleklerin müminler için ettiği dua",
      "en": "Angels' Prayer for Believers",
      "ar": "استغفار الملائكة للمؤمنين",
      "de": "Das Gebet der Engel für die Gläubigen",
      "fr": "La prière des anges pour les croyants",
      "es": "La oración de los ángeles por los creyentes",
      "ru": "Мольба ангелов за верующих",
      "ur": "اہل ایمان کے لیے فرشتوں کی دعا"
    },
    "arabicText": "رَبَّنَا وَسِعْتَ كُلَّ شَيْءٍ رَّحْمَةً وَعِلْمًا فَاغْفِرْ لِلَّذِينَ تَابُوا وَاتَّبَعُوا سَبِيلَكَ وَقِهِمْ عَذَابَ الْجَحِيمِ",
    "transliteration": "Rabbenâ vesi‘te külle şey’in rahmeten ve ilmen fağfir lillezîne tâbû vettebeû sebîleke ve kıhim azâbe’l-cahîm.",
    "translation": {
      "tr": "Rabbimiz! Sen rahmetin ve ilminle her şeyi kuşattın. Tövbe edenleri ve senin yoluna uyanları bağışla. Onları cehennem azabından koru.",
      "en": "Our Lord, You have encompassed all things in mercy and knowledge, so forgive those who have repented and followed Your way and protect them from the punishment of Hellfire.",
      "ar": "ربنا، شملت رحمتك وعلمك كل شيء، فاغفر لمن تاب واتّبع طريقك واحفظهم من عذاب الجحيم.",
      "de": "Unser Herr, Dein Erbarmen und Dein Wissen umfassen alles. Vergib denen, die umkehren und Deinem Weg folgen, und bewahre sie vor der Strafe des Höllenfeuers.",
      "fr": "Notre Seigneur, Ta miséricorde et Ta science embrassent toute chose. Pardonne à ceux qui se repentent et suivent Ta voie, et préserve-les du châtiment de la Fournaise.",
      "es": "Señor nuestro, Tu misericordia y Tu conocimiento lo abarcan todo. Perdona a quienes se arrepienten y siguen Tu camino y protégelos del castigo del fuego infernal.",
      "ru": "Господь наш, Твоя милость и Твоё знание объемлют всё. Прости тех, кто раскаялся и последовал Твоим путём, и защити их от мучений Ада.",
      "ur": "اے ہمارے رب! تیری رحمت اور تیرا علم ہر چیز کو گھیرے ہوئے ہیں۔ جنہوں نے توبہ کی اور تیری راہ اختیار کی انہیں بخش دے اور دوزخ کے عذاب سے بچا۔"
    },
    "reflection": {
      "tr": "Meleklerin müminler için her an yaptığı muazzam istiğfar ve rahmet duası.",
      "en": "The breathtaking intercession and prayer of the angels for all believers.",
      "ar": "تسأل الملائكة المغفرة والرحمة لمن رجعوا إلى الله وسلكوا سبيله.",
      "de": "Die Engel bitten um Vergebung und Barmherzigkeit für Menschen, die zu Allah umkehren und Seinem Weg folgen.",
      "fr": "Les anges implorent pardon et miséricorde pour ceux qui reviennent à Allah et suivent Son chemin.",
      "es": "Los ángeles piden perdón y misericordia para quienes se vuelven a Alá y siguen Su senda.",
      "ru": "Ангелы просят милости и прощения для тех, кто возвращается к Аллаху и следует Его путём.",
      "ur": "فرشتے ان لوگوں کے لیے مغفرت اور رحمت مانگتے ہیں جو اللہ کی طرف لوٹتے اور اس کی راہ پر چلتے ہیں۔"
    }
  },
  {
    "id": "qd-50",
    "surahAyah": "Ahkâf Suresi, 15",
    "prophetOrContext": "Olgunluk Çağı İnsanı",
    "title": {
      "tr": "Kırk yaş duası, aile, şükür ve hayırlı gelecek",
      "en": "Forty Years Prayer of Gratitude and Family",
      "ar": "دعاء الأربعين للشكر وصلاح الذرية",
      "de": "Mit vierzig Jahren um Dankbarkeit und eine gute Nachkommenschaft bitten",
      "fr": "À quarante ans, remercier et prier pour sa descendance",
      "es": "A los cuarenta años, dar gracias y rezar por la descendencia",
      "ru": "Мольба в сорок лет о благодарности и праведном потомстве",
      "ur": "چالیس برس کی عمر میں شکر اور اولاد کی بھلائی کی دعا"
    },
    "arabicText": "رَبِّ أَوْزِعْنِي أَنْ أَشْكُرَ نِعْمَتَكَ الَّتي أَنْعَمْتَ عَلَيَّ وَعَلَى وَالِدَيَّ وَأَنْ أَعْمَلَ صَالِحًا تَرْضَاهُ وَأَصْلِحْ لِي فِي ذُرِّيَّتِي ۖ إِنِّي تُبْتُ إِلَيْكَ وَإِنِّي مِنَ الْمُسْلِمِينَ",
    "transliteration": "Rabbi evzi‘nî en eşküra ni‘metekelletî en‘amte aleyye ve alâ vâlideyye ve en a‘mele sâlihan terdâhü ve aslıh lî fî zürriyyetî; innî tübtü ileyke ve innî mine’l-müslimîn.",
    "translation": {
      "tr": "Rabbim! Bana ve anne-babama verdiğin nimetlere şükretmemi ve razı olacağın salih ameller işlememi nasip et. Soyumu benim için hayırlı kıl. Şüphesiz ben Sana tövbe ettim ve şüphesiz ben Müslümanlardanım.",
      "en": "My Lord, help me to give thanks for the favour You have shown me and my parents, and to do good that pleases You. Grant righteousness to my descendants. I turn to You in repentance and I am among those who submit to You.",
      "ar": "يا رب، وفّقني لشكر نعمتك عليّ وعلى والديّ، ولعمل صالح ترضاه، وأصلح لي ذريتي. إنّي تبت إليك وأنا من المسلمين.",
      "de": "Mein Herr, hilf mir, für die Gnade zu danken, die Du mir und meinen Eltern erwiesen hast. Lass mich Gutes tun, das Dir gefällt, und schenke meinen Nachkommen Rechtschaffenheit. Ich wende mich reumütig Dir zu und gehöre zu denen, die sich Dir ergeben.",
      "fr": "Mon Seigneur, inspire-moi de la gratitude pour les bienfaits dont Tu nous as comblés, mes parents et moi. Donne-moi d’accomplir des œuvres qui Te plaisent et accorde la droiture à ma descendance. Je reviens à Toi repentant et je suis de ceux qui se soumettent à Toi.",
      "es": "Señor mío, ayúdame a agradecer el favor que nos has concedido a mis padres y a mí. Permíteme hacer el bien que Te complace y haz recta a mi descendencia. Me vuelvo a Ti arrepentido y soy de quienes se someten a Ti.",
      "ru": "Господи, помоги мне благодарить Тебя за милость, оказанную мне и моим родителям, и творить добро, которым Ты будешь доволен. Даруй праведность моим потомкам. Я обращаюсь к Тебе с покаянием и принадлежу к числу покорившихся Тебе.",
      "ur": "اے میرے رب! مجھے توفیق دے کہ تیری اس نعمت کا شکر ادا کروں جو تو نے مجھے اور میرے والدین کو دی، اور ایسے نیک عمل کروں جو تجھے پسند ہوں۔ میری اولاد میں میرے لیے نیکی پیدا فرما۔ میں تیری طرف توبہ کرتا ہوں اور میں فرمانبرداروں میں سے ہوں۔"
    },
    "reflection": {
      "tr": "Olgunluk çağına (40 yaş) erenlerin şükür, nesil ıslahı ve tövbe duası.",
      "en": "The classic mid-life prayer of maturity, gratitude, and righteous progeny.",
      "ar": "يجمع دعاء بلوغ الأربعين بين شكر النعم وبرّ الوالدين والاهتمام بالذرية وتجديد التوبة.",
      "de": "Das Gebet zum vierzigsten Lebensjahr verbindet Dankbarkeit für die Eltern und die empfangenen Gaben mit der Sorge um die nächste Generation und der Umkehr zu Allah.",
      "fr": "À l’âge de quarante ans, cette prière réunit la gratitude, le souvenir des parents, le souci des générations futures et le repentir.",
      "es": "Al llegar a los cuarenta años, esta oración reúne gratitud, recuerdo de los padres, cuidado de las nuevas generaciones y arrepentimiento.",
      "ru": "Мольба человека, достигшего сорока лет, соединяет благодарность, память о родителях, заботу о потомках и покаяние.",
      "ur": "چالیس برس کی عمر کی اس دعا میں نعمتوں کا شکر، والدین کی یاد، آنے والی نسلوں کی بھلائی اور توبہ جمع ہیں۔"
    }
  },
  {
    "id": "qd-51",
    "surahAyah": "Haşr Suresi, 10",
    "prophetOrContext": "Önceki Mümin Kardeşler",
    "title": {
      "tr": "Kalpten kin ve düşmanlığın giderilmesi",
      "en": "Removal of Enmity and Grudges from the Heart",
      "ar": "طهارة القلب من الغلّ",
      "de": "Ein Herz ohne Groll",
      "fr": "Un cœur libéré de la rancune",
      "es": "Un corazón libre de rencor",
      "ru": "Сердце без обиды и злобы",
      "ur": "دل سے کینہ دور کرنے کی دعا"
    },
    "arabicText": "رَبَّنَا اغْفِرْ لَنَا وَلِإِخْوَانِنَا الَّذِينَ سَبَقُونَا بِالْإِيمَانِ وَلَا تَجْعَلْ فِي قُلُوبِنَا غِلًّا لِّلَّذِينَ آمَنُوا رَبَّنَا إِنَّكَ رَؤُوفٌ رَّحِيمٌ",
    "transliteration": "Rabbenağfir lenâ ve li-ihvâninellezîne sebekûnâ bi’l-îmâni ve lâ tec‘al fî kulûbinâ ğillen lillezîne âmenû; Rabbenâ inneke Raûfün Rahîm.",
    "translation": {
      "tr": "Rabbimiz! Bizi ve bizden önce iman etmiş kardeşlerimizi bağışla. Kalplerimizde iman edenlere karşı hiçbir kin bırakma. Şüphesiz sen çok şefkatli, çok merhametlisin.",
      "en": "Our Lord, forgive us and our brothers and sisters who preceded us in faith. Leave no resentment in our hearts toward those who believe. Our Lord, You are full of kindness and mercy.",
      "ar": "ربنا، اغفر لنا ولإخواننا الذين سبقونا بالإيمان، ولا تُبقِ في قلوبنا حقدًا على الذين آمنوا. ربنا، إنك رؤوف رحيم.",
      "de": "Unser Herr, vergib uns und unseren Geschwistern, die uns im Glauben vorausgegangen sind. Lass in unseren Herzen keinen Groll gegen die Gläubigen. Unser Herr, Du bist voller Güte und Erbarmen.",
      "fr": "Notre Seigneur, pardonne-nous ainsi qu’à nos frères qui nous ont précédés dans la foi. Ne laisse dans nos cœurs aucune rancune envers les croyants. Notre Seigneur, Tu es plein de bonté et de miséricorde.",
      "es": "Señor nuestro, perdónanos a nosotros y a nuestros hermanos que nos precedieron en la fe. No dejes en nuestros corazones rencor hacia los creyentes. Señor nuestro, Tú eres compasivo y misericordioso.",
      "ru": "Господь наш, прости нас и наших братьев, опередивших нас в вере. Не оставляй в наших сердцах злобы к уверовавшим. Господь наш, Ты сострадателен и милостив.",
      "ur": "اے ہمارے رب! ہمیں اور ہمارے ان بھائیوں کو بخش دے جو ایمان میں ہم سے پہلے گزرے، اور ہمارے دلوں میں ایمان والوں کے لیے کوئی کینہ نہ رہنے دے۔ اے ہمارے رب! بے شک تو بڑا شفیق، نہایت رحم والا ہے۔"
    },
    "reflection": {
      "tr": "Müslümanlar arasında kalbi kin, haset ve düşmanlıktan arındıran kardeşlik duası.",
      "en": "A sublime prayer cleansing the heart of all jealousy and hatred toward fellow believers.",
      "ar": "ندعو لمن سبقونا ونطلب قلوبًا صافية من الحسد والعداوة للمؤمنين.",
      "de": "Wir beten für frühere Generationen und bitten darum, unseren Glaubensgeschwistern ohne Neid und Feindschaft zu begegnen.",
      "fr": "Nous prions pour les générations précédentes et demandons un cœur libre de jalousie et d’hostilité envers les croyants.",
      "es": "Rezamos por las generaciones anteriores y pedimos un corazón libre de envidia y enemistad hacia los creyentes.",
      "ru": "Мы молимся за прежние поколения и просим очистить наши сердца от зависти и вражды к верующим.",
      "ur": "ہم پہلے گزرنے والوں کے لیے دعا کرتے اور اہل ایمان کے لیے حسد اور دشمنی سے پاک دل مانگتے ہیں۔"
    }
  },
  {
    "id": "qd-53",
    "surahAyah": "Tahrîm Suresi, 8",
    "prophetOrContext": "Müminler",
    "title": {
      "tr": "Nurun tamamlanması ve bağışlanma",
      "en": "Completion of Light and Forgiveness",
      "ar": "تمام النور والمغفرة",
      "de": "Vollendung des Lichts und Vergebung",
      "fr": "Une lumière portée à sa plénitude et le pardon",
      "es": "Luz plena y perdón",
      "ru": "Полнота света и прощение",
      "ur": "نور کی تکمیل اور مغفرت"
    },
    "arabicText": "رَبَّنَا أَتْمِمْ لَنَا نُورَنَا وَاغْفِرْ لَنَا ۖ إِنَّكَ عَلَىٰ كُلِّ شَيْءٍ قَدِيرٌ",
    "transliteration": "Rabbenâ etmim lenâ nûranâ vağfir lenâ, inneke alâ külli şey’in kadîr.",
    "translation": {
      "tr": "Rabbimiz! Nurumuzu tamamla ve bizi bağışla. Şüphesiz senin her şeye gücün yeter.",
      "en": "Our Lord, perfect for us our light and forgive us. Indeed, You are over all things competent.",
      "ar": "ربنا، أكمل لنا نورنا واغفر لنا، فأنت قادر على كل شيء.",
      "de": "Unser Herr, vollende für uns unser Licht und vergib uns. Du hast Macht über alle Dinge.",
      "fr": "Notre Seigneur, rends notre lumière complète et pardonne-nous. Tu as pouvoir sur toute chose.",
      "es": "Señor nuestro, completa nuestra luz y perdónanos. Tú tienes poder sobre todas las cosas.",
      "ru": "Господь наш, доведи наш свет до полноты и прости нас. Поистине, Ты властен над всем.",
      "ur": "اے ہمارے رب! ہمارا نور ہمارے لیے مکمل فرما اور ہمیں بخش دے۔ بے شک تو ہر چیز پر قدرت رکھتا ہے۔"
    },
    "reflection": {
      "tr": "Ahiret yolculuğunda iman nurunun sönmemesi ve mağfiret duası.",
      "en": "A prayer for the perpetuation of divine light and guidance on Judgment Day.",
      "ar": "يتطلع المؤمن إلى تمام نور الإيمان في الآخرة، ويرجو مغفرة الله.",
      "de": "Für den Weg ins Jenseits bitten Gläubige Allah, ihr Licht zu vollenden und ihnen zu vergeben.",
      "fr": "Dans la perspective de l’au-delà, les croyants demandent à Allah de parfaire leur lumière et de leur pardonner.",
      "es": "Con la mirada en la otra vida, los creyentes piden que Alá lleve a plenitud su luz y los perdone.",
      "ru": "Думая о будущей жизни, верующие просят Аллаха даровать им полноту света и прощение.",
      "ur": "اہل ایمان آخرت کے سفر کے لیے اپنے نور کی تکمیل اور اللہ کی مغفرت کی دعا مانگتے ہیں۔"
    }
  },
  {
    "id": "qd-54",
    "surahAyah": "Tahrîm Suresi, 11",
    "prophetOrContext": "Asiye Validemiz (Firavun'un Eşi)",
    "title": {
      "tr": "Cennet ve zulümden kurtulmak",
      "en": "Salvation from Tyranny and Paradise",
      "ar": "بيت في الجنّة والنجاة من الظلم",
      "de": "Ein Haus im Paradies und Rettung vor Unrecht",
      "fr": "Une maison au Paradis et la délivrance de l’injustice",
      "es": "Una casa en el Paraíso y la liberación de la injusticia",
      "ru": "Дом в Раю и избавление от гнёта",
      "ur": "جنت میں گھر اور ظلم سے نجات"
    },
    "arabicText": "رَبِّ ابْنِ لِي عِندَكَ بَيْتًا فِي الْجَنَّةِ وَنَجِّنِي مِن فِرْعَوْنَ وَعَمَلِهِ وَنَجِّنِي مِنَ الْقَوْمِ الظَّالِمِينَ",
    "transliteration": "Rabbi’bni lî indeke beyten fi’l-cenneti ve neccinî min Fir‘avne ve amelihî ve neccinî mine’l-kavmi’z-zâlimîn.",
    "translation": {
      "tr": "Rabbim! Bana kendi katında, cennette bir ev yap. Beni Firavun'dan ve onun yaptıklarından kurtar. Beni zalimler topluluğundan kurtar.",
      "en": "My Lord, build for me near You a house in Paradise and save me from Pharaoh and his work and save me from the wrongdoing people.",
      "ar": "يا رب، ابنِ لي عندك بيتًا في الجنّة، ونجّني من فرعون وعمله، وأنقذني من القوم الظالمين.",
      "de": "Mein Herr, baue mir bei Dir ein Haus im Paradies. Rette mich vor Pharao und seinem Tun und rette mich vor dem Volk, das Unrecht übt.",
      "fr": "Mon Seigneur, bâtis-moi auprès de Toi une maison au Paradis. Délivre-moi de Pharaon et de ses actes, et délivre-moi du peuple injuste.",
      "es": "Señor mío, constrúyeme junto a Ti una casa en el Paraíso. Líbrame del Faraón y de sus obras, y líbrame del pueblo injusto.",
      "ru": "Господи, возведи для меня у Тебя дом в Раю. Спаси меня от фараона и его дел и спаси от людей, творящих несправедливость.",
      "ur": "اے میرے رب! اپنے پاس جنت میں میرے لیے ایک گھر بنا دے، مجھے فرعون اور اس کے کام سے نجات دے اور ظالم قوم سے بچا۔"
    },
    "reflection": {
      "tr": "Zalim bir eş ve ortamda bile imanı koruyup cenneti istemenin asil örneği.",
      "en": "The courageous prayer of Asiya, maintaining unwavering faith amidst tyranny.",
      "ar": "ضربت امرأة فرعون مثلًا في الثبات على الإيمان وسط الظلم، إذ سألت الله القرب منه والجنّة.",
      "de": "Die Frau Pharaos bewahrt inmitten der Unterdrückung ihren Glauben und bittet um Allahs Nähe im Paradies.",
      "fr": "Au milieu de l’oppression, la femme de Pharaon reste fidèle à sa foi et demande la proximité d’Allah au Paradis.",
      "es": "En medio de la opresión, la esposa del Faraón se mantiene firme en la fe y pide estar cerca de Alá en el Paraíso.",
      "ru": "Жена фараона сохраняет веру среди притеснений и просит о близости к Аллаху в Раю.",
      "ur": "فرعون کی بیوی نے ظلم کے ماحول میں اپنا ایمان قائم رکھا اور جنت میں اللہ کا قرب مانگا۔"
    }
  },
  {
    "id": "qd-56",
    "surahAyah": "Felak Suresi, 1-5",
    "prophetOrContext": "Hz. Muhammed (S.A.V.)",
    "title": {
      "tr": "Hasetten, büyüden ve kötülüklerden korunmak",
      "en": "Protection from Envy, Magic and Evil",
      "ar": "الاستعاذة من الحسد والسحر وسائر الشرور",
      "de": "Schutz vor Neid, Zauberei und anderem Übel",
      "fr": "Protection contre l’envie, la sorcellerie et le mal",
      "es": "Protección frente a la envidia, la hechicería y el mal",
      "ru": "Защита от зависти, колдовства и зла",
      "ur": "حسد، جادو اور شر سے پناہ"
    },
    "arabicText": "قُلْ أَعُوذُ بِرَبِّ الْفَلَقِ • مِن شَرِّ مَا خَلَقَ • وَمِن شَرِّ غَاسِقٍ إِذَا وَقَبَ • وَمِن شَرِّ النَّفَّاثَاتِ فِي الْعُقَدِ • وَمِن شَرِّ حَاسِدٍ إِذَا حَسَدَ",
    "transliteration": "Kul eûzü bi-Rabbi’l-felak. Min şerri mâ halak. Ve min şerri ğâsikın izâ vekab. Ve min şerri’n-neffâsâti fi’l-ukad. Ve min şerri hâsidin izâ hased.",
    "translation": {
      "tr": "De ki: Yarattığı şeylerin kötülüğünden, karanlığı çöktüğünde gecenin kötülüğünden, düğümlere üfleyenlerin kötülüğünden ve kıskandığı zaman kıskanç kişinin kötülüğünden sabahın Rabbine sığınırım.",
      "en": "Say: I seek refuge in the Lord of daybreak from the evil of what He created, from the evil of the night as darkness falls, from the evil of those who blow on knots, and from the evil of an envious person when they envy.",
      "ar": "قل: ألتجئ إلى ربّ الصبح من شرّ ما خلق، ومن شرّ الليل حين يشتدّ ظلامه، ومن شرّ النافثات في العُقَد، ومن شرّ الحاسد إذا حسد.",
      "de": "Sprich: Ich suche Zuflucht beim Herrn des Tagesanbruchs vor dem Übel dessen, was Er erschaffen hat, vor dem Übel der Nacht, wenn sie sich verdunkelt, vor dem Übel derer, die auf Knoten blasen, und vor dem Übel eines Neiders, wenn er neidet.",
      "fr": "Dis : Je cherche refuge auprès du Seigneur de l’aube contre le mal de ce qu’Il a créé, contre le mal de la nuit quand elle s’assombrit, contre le mal de celles qui soufflent sur les nœuds et contre le mal de l’envieux quand il envie.",
      "es": "Di: Me refugio en el Señor del alba frente al mal de lo que ha creado, al mal de la noche cuando se oscurece, al mal de quienes soplan sobre los nudos y al mal del envidioso cuando envidia.",
      "ru": "Скажи: прибегаю к защите Господа рассвета от зла того, что Он сотворил, от зла мрака, когда он наступает, от зла тех, кто дует на узлы, и от зла завистника, когда он завидует.",
      "ur": "کہو: میں صبح کے رب کی پناہ مانگتا ہوں اس کی پیدا کی ہوئی چیزوں کے شر سے، اندھیری رات کے شر سے جب وہ چھا جائے، گرہوں میں پھونکنے والیوں کے شر سے، اور حسد کرنے والے کے شر سے جب وہ حسد کرے۔"
    },
    "reflection": {
      "tr": "Göz, haset, büyü ve gizli şerlerden korunmak için en büyük ilahi sığınak.",
      "en": "The supreme divine amulet against envy, witchcraft, and unseen harms.",
      "ar": "في سورة الفلق نلجأ إلى الله من الأذى الظاهر والخفيّ، ومن السحر والحسد.",
      "de": "Mit der Sure al-Falaq suchen wir Schutz bei Allah vor sichtbarem und verborgenem Schaden, vor Zauberei und vor Neid.",
      "fr": "Dans la sourate Al-Falaq, on cherche refuge auprès d’Allah contre les maux visibles et cachés, la sorcellerie et l’envie.",
      "es": "Con la sura Al-Fálaq buscamos amparo en Alá frente al daño visible u oculto, la hechicería y la envidia.",
      "ru": "Читая суру «Аль-Фаляк», мы ищем у Аллаха защиты от явного и скрытого вреда, колдовства и зависти.",
      "ur": "سورۂ فلق میں ہم اللہ کی پناہ مانگتے ہیں، ظاہر اور پوشیدہ نقصان سے بھی اور جادو اور حسد سے بھی۔"
    }
  },
  {
    "id": "qd-57",
    "surahAyah": "Nâs Suresi, 1-6",
    "prophetOrContext": "Hz. Muhammed (S.A.V.)",
    "title": {
      "tr": "Şeytandan ve vesveselerden korunmak",
      "en": "Protection from Satan and Whispers",
      "ar": "الاستعاذة من الوسوسة",
      "de": "Schutz vor heimlichen Einflüsterungen",
      "fr": "Protection contre les suggestions insidieuses",
      "es": "Protección frente a los susurros insidiosos",
      "ru": "Защита от наущений",
      "ur": "وسوسوں سے پناہ"
    },
    "arabicText": "قُلْ أَعُوذُ بِرَبِّ النَّاسِ • مَلِكِ النَّاسِ • إِلَٰهِ النَّاسِ • مِن شَرِّ الْوَسْوَاسِ الْخَنَّاسِ • الَّذِي يُوَسْوِسُ فِي صُدُورِ النَّاسِ • مِنَ الْجِنَّةِ وَالنَّاسِ",
    "transliteration": "Kul eûzü bi-Rabbi’n-nâs. Meliki’n-nâs. İlâhi’n-nâs. Min şerri’l-vesvâsi’l-hannâs. Ellezî yüvesvisü fî sudûri’n-nâs. Mine’l-cinneti ve’n-nâs.",
    "translation": {
      "tr": "De ki: İnsanların kalplerine vesvese veren, cinlerden ve insanlardan olan sinsi vesvesecinin kötülüğünden insanların Rabbine, hükümdarına ve ilahına sığınırım.",
      "en": "Say: I seek refuge in the Lord of humankind, the King of humankind, the God of humankind, from the evil of the whisperer who withdraws, who whispers into people’s hearts, whether from among jinn or humankind.",
      "ar": "قل: ألتجئ إلى ربّ الناس وملكهم وإلههم من شرّ الموسوس الذي يتوارى، الذي يلقي الوساوس في صدور الناس، من الجنّ والإنس.",
      "de": "Sprich: Ich suche Zuflucht beim Herrn der Menschen, dem König der Menschen, dem Gott der Menschen, vor dem Übel des Einflüsterers, der sich zurückzieht und den Menschen in die Brust flüstert, ob er zu den Dschinn oder den Menschen gehört.",
      "fr": "Dis : Je cherche refuge auprès du Seigneur des hommes, du Roi des hommes, du Dieu des hommes, contre le mal du tentateur qui se dérobe et qui chuchote dans les poitrines des hommes, qu’il soit parmi les djinns ou les humains.",
      "es": "Di: Me refugio en el Señor de los seres humanos, Rey de los seres humanos, Dios de los seres humanos, frente al mal del que susurra y se retira, que susurra en el pecho de las personas, ya sea de los genios o de los humanos.",
      "ru": "Скажи: прибегаю к Господу людей, Царю людей, Богу людей, от зла наущающего, который отступает и нашёптывает в груди людей, будь он из джиннов или из людей.",
      "ur": "کہو: میں لوگوں کے رب، لوگوں کے بادشاہ، لوگوں کے معبود کی پناہ مانگتا ہوں، اس وسوسہ ڈالنے والے کے شر سے جو پیچھے ہٹ جاتا ہے، جو لوگوں کے سینوں میں وسوسے ڈالتا ہے، خواہ وہ جنوں میں سے ہو یا انسانوں میں سے۔"
    },
    "reflection": {
      "tr": "İçsel vesveselere ve sinsi fısıltılara karşı kalbin en sağlam zırhı.",
      "en": "The ultimate spiritual shield against anxiety, doubt, and satanic whispering.",
      "ar": "تعلّمنا سورة الناس أن نلجأ إلى الله حين تعرض للقلب الوساوس الخفيّة.",
      "de": "Die Sure an-Nas lehrt uns, bei heimlichen Einflüsterungen im Herzen Zuflucht bei Allah zu suchen.",
      "fr": "La sourate An-Nas nous apprend à chercher refuge auprès d’Allah lorsque des suggestions insidieuses troublent le cœur.",
      "es": "La sura An-Nas nos enseña a refugiarnos en Alá cuando los susurros ocultos perturban el corazón.",
      "ru": "Сура «Ан-Нас» учит искать у Аллаха защиты от тайных наущений, тревожащих сердце.",
      "ur": "سورۂ ناس ہمیں سکھاتی ہے کہ جب چھپے ہوئے وسوسے دل کو پریشان کریں تو اللہ کی پناہ مانگیں۔"
    }
  },
  {
    "id": "qd-58",
    "surahAyah": "Âl-i İmrân Suresi, 173",
    "prophetOrContext": "Sahabe-i Kiram ve Müminler",
    "title": {
      "tr": "Allah Bize Yeter (Hasbünallâh Tevekkül Duası)",
      "en": "Allah Is Sufficient For Us",
      "ar": "حسبنا الله ونعم الوكيل",
      "de": "Allah genügt uns",
      "fr": "Allah nous suffit",
      "es": "Alá nos basta",
      "ru": "Нам достаточно Аллаха",
      "ur": "ہمارے لیے اللہ کافی ہے"
    },
    "arabicText": "حَسْبُنَا اللّٰهُ وَنِعْمَ الْوَكِيلُ",
    "transliteration": "Hasbünallâhü ve ni‘me’l-vekîl.",
    "translation": {
      "tr": "Allah bize yeter; O ne güzel vekildir!",
      "en": "Sufficient for us is Allah, and He is the best Disposer of affairs.",
      "ar": "الله يكفينا، ونِعم من نفوّض إليه أمرنا.",
      "de": "Allah genügt uns. Wie gut ist Er als der, dem wir unsere Sache anvertrauen!",
      "fr": "Allah nous suffit. Quel excellent garant que Celui à qui nous confions nos affaires !",
      "es": "Alá nos basta. ¡Qué excelente protector para confiarle nuestros asuntos!",
      "ru": "Достаточно нам Аллаха. Как же прекрасен Он как Попечитель!",
      "ur": "ہمارے لیے اللہ کافی ہے اور وہ بہترین کارساز ہے۔"
    },
    "reflection": {
      "tr": "Korku, tehdit ve büyük zorluk anlarında iman edenlerin kalbine sarsılmaz güven veren ayet.",
      "en": "Recited by believers when facing fear and great hardship.",
      "ar": "هذه الكلمات تعبّر عن ثقة المؤمنين بالله حين يواجهون الخوف والتهديد.",
      "de": "Diese Worte drücken das Vertrauen der Gläubigen aus, wenn sie Angst und Bedrohung erleben.",
      "fr": "Ces mots expriment la confiance des croyants en Allah face à la peur et aux menaces.",
      "es": "Estas palabras expresan la confianza de los creyentes en Alá ante el miedo y las amenazas.",
      "ru": "Эти слова выражают доверие верующих к Аллаху перед лицом страха и угроз.",
      "ur": "خوف اور دھمکی کے وقت یہ الفاظ اللہ پر اہل ایمان کے بھروسے کا اظہار کرتے ہیں۔"
    }
  },
  {
    "id": "qd-59",
    "surahAyah": "Âl-i İmrân Suresi, 194",
    "prophetOrContext": "Akıl Sahipleri (Ulü’l-Elbâb)",
    "title": {
      "tr": "Kıyamet Günü Mahcup Olmamak İçin Dua",
      "en": "Prayer Against Disgrace on Judgment Day",
      "ar": "النجاة من الخزي يوم القيامة",
      "de": "Bewahrung vor Schande am Tag der Auferstehung",
      "fr": "Être préservés de l’humiliation au Jour de la résurrection",
      "es": "Amparo frente a la humillación el Día de la Resurrección",
      "ru": "Защита от позора в День воскресения",
      "ur": "قیامت کے دن رسوائی سے پناہ"
    },
    "arabicText": "رَبَّنَا وَآتِنَا مَا وَعَدْتَنَا عَلَى رُسُلِكَ وَلَا تُخْزِنَا يَوْمَ الْقِيَامَةِ إِنَّكَ لَا تُخْلِفُ الْمِيعَادَ",
    "transliteration": "Rabbenâ ve âtinâ mâ veadtenâ alâ rusülike ve lâ tuhzinâ yevme’l-kıyâmeh, inneke lâ tuhlifü’l-mîâd.",
    "translation": {
      "tr": "Rabbimiz! Peygamberlerin aracılığıyla bize vadettiğin nimetleri ihsan et ve kıyamet gününde bizi mahcup eyleme. Şüphesiz Sen vaadinden asla dönmezsin.",
      "en": "Our Lord, grant us what You promised us through Your messengers and do not disgrace us on the Day of Resurrection. You never break Your promise.",
      "ar": "ربنا، أعطنا ما وعدتنا به على ألسنة رسلك، ولا تُخزِنا يوم القيامة، فإنك لا تخلف وعدك.",
      "de": "Unser Herr, gib uns, was Du uns durch Deine Gesandten versprochen hast. Lass uns am Tag der Auferstehung nicht zuschanden werden. Du brichst Dein Versprechen nicht.",
      "fr": "Notre Seigneur, accorde-nous ce que Tu nous as promis par Tes messagers. Ne nous couvre pas de honte au Jour de la résurrection. Tu ne manques jamais à Ta promesse.",
      "es": "Señor nuestro, concédenos lo que nos prometiste por medio de Tus mensajeros y no nos humilles el Día de la Resurrección. Tú nunca faltas a Tu promesa.",
      "ru": "Господь наш, даруй нам обещанное Тобой через Твоих посланников и не посрами нас в День воскресения. Поистине, Ты не нарушаешь обещания.",
      "ur": "اے ہمارے رب! جو وعدہ تو نے اپنے رسولوں کے ذریعے ہم سے کیا ہے وہ ہمیں عطا فرما اور قیامت کے دن ہمیں رسوا نہ کر۔ بے شک تو وعدہ خلافی نہیں کرتا۔"
    },
    "reflection": {
      "tr": "Âl-i İmrân suresinin sonunda müminlerin cennet vaadine sığınış duası.",
      "en": "Concluding prayer of Surah Ali Imran for eternal honor.",
      "ar": "يتوجّه المؤمن إلى الله موقنًا بوعده، ويسأله الكرامة والنجاة يوم القيامة.",
      "de": "Im Vertrauen auf Allahs Zusage bitten die Gläubigen um Rettung und Würde am Tag der Auferstehung.",
      "fr": "Les croyants se fient à la promesse d’Allah et Lui demandent le salut et la dignité au Jour de la résurrection.",
      "es": "Confiando en la promesa de Alá, los creyentes le piden salvación y dignidad el Día de la Resurrección.",
      "ru": "Полагаясь на обещание Аллаха, верующие просят спасения и достойного исхода в День воскресения.",
      "ur": "اللہ کے وعدے پر بھروسا کرتے ہوئے اہل ایمان قیامت کے دن عزت اور نجات کی دعا کرتے ہیں۔"
    }
  },
  {
    "id": "qd-60",
    "surahAyah": "A‘râf Suresi, 126",
    "prophetOrContext": "Firavun Karşısında İman Edenler",
    "title": {
      "tr": "Büyük Sabır ve Müslüman Olarak Vefat Duası",
      "en": "Prayer for Steadfast Patience & Muslim Death",
      "ar": "الصبر والوفاة على الإسلام",
      "de": "Geduld und ein Lebensende in Hingabe an Allah",
      "fr": "Patience et fidélité à l’islam jusqu’à la mort",
      "es": "Paciencia y fidelidad al islam hasta la muerte",
      "ru": "Терпение и кончина в покорности Аллаху",
      "ur": "صبر اور اسلام پر خاتمہ"
    },
    "arabicText": "رَبَّنَا أَفْرِغْ عَلَيْنَا صَبْرًا وَتَوَفَّنَا مُسْلِمِينَ",
    "transliteration": "Rabbenâ efriğ aleynâ sabren ve teveffenâ müslimîn.",
    "translation": {
      "tr": "Ey Rabbimiz! Üzerimize bol sabır yağdır ve canımızı Müslüman olarak al.",
      "en": "Our Lord, pour upon us patience and let us die as Muslims.",
      "ar": "ربنا، أفض علينا صبرًا وتوفّنا ونحن مسلمون لك.",
      "de": "Unser Herr, gieße Geduld über uns aus und lass uns als Muslime sterben.",
      "fr": "Notre Seigneur, répands sur nous la patience et fais-nous mourir en musulmans, soumis à Toi.",
      "es": "Señor nuestro, derrama paciencia sobre nosotros y haz que muramos como musulmanes, entregados a Ti.",
      "ru": "Господь наш, излей на нас терпение и дай нам умереть мусульманами, покорными Тебе.",
      "ur": "اے ہمارے رب! ہم پر صبر انڈیل دے اور ہمیں اسلام کی حالت میں وفات دے۔"
    },
    "reflection": {
      "tr": "Zulüm ve tehdit karşısında imanından dönmeyen müminlerin sabır ve sebat duası.",
      "en": "A prayer of unyielding faith in the face of persecution.",
      "ar": "عند مواجهة الظلم والتهديد يسأل المؤمنون ثباتًا يصحبهم إلى آخر حياتهم.",
      "de": "Unter Drohungen und Unrecht bitten die Gläubigen um die Kraft, ihrem Glauben bis zum Lebensende treu zu bleiben.",
      "fr": "Face aux menaces et à l’injustice, les croyants demandent de demeurer fidèles à leur foi jusqu’à la fin de leur vie.",
      "es": "Frente a las amenazas y la injusticia, los creyentes piden mantenerse firmes en la fe hasta el fin de sus vidas.",
      "ru": "Сталкиваясь с угрозами и несправедливостью, верующие просят стойкости, чтобы сохранить веру до конца жизни.",
      "ur": "ظلم اور دھمکی کا سامنا کرتے ہوئے اہل ایمان دعا کرتے ہیں کہ زندگی کے آخری لمحے تک اپنے ایمان پر قائم رہیں۔"
    }
  },
  {
    "id": "qd-61",
    "surahAyah": "Tevbe Suresi, 129",
    "prophetOrContext": "Kur’an-ı Kerim (Tevbe Son Ayet)",
    "title": {
      "tr": "Büyük Arşın Rabbine Tevekkül Ayeti (Hasbiyallâh)",
      "en": "Reliance on the Lord of the Mighty Throne",
      "ar": "التوكّل على ربّ العرش العظيم",
      "de": "Vertrauen auf den Herrn des gewaltigen Thrones",
      "fr": "S’en remettre au Seigneur du Trône immense",
      "es": "Confiar en el Señor del Trono inmenso",
      "ru": "Упование на Господа великого Трона",
      "ur": "عرش عظیم کے رب پر بھروسا"
    },
    "arabicText": "حَسْبِيَ اللّٰهُ لَا إِلٰهَ إِلَّا هُوَ عَلَيْهِ تَوَكَّلْتُ وَهُوَ رَبُّ الْعَرْشِ الْعَظِيمِ",
    "transliteration": "Hasbiyallâhü lâ ilâhe illâ hû, aleyhi tevekkeltü ve hüve Rabbü’l-arşi’l-azîm.",
    "translation": {
      "tr": "Allah bana yeter; O’ndan başka hiçbir ilah yoktur. Ben yalnız O’na tevekkül ettim ve O, büyük Arş’ın Rabbidir.",
      "en": "Sufficient for me is Allah; there is no deity except Him. On Him I have relied, and He is the Lord of the Great Throne.",
      "ar": "الله وحده يكفيني، لا معبود بحقّ سواه. عليه اعتمدت، وهو ربّ العرش العظيم.",
      "de": "Allah genügt mir. Es gibt keinen Gott außer Ihm. Auf Ihn vertraue ich, und Er ist der Herr des gewaltigen Thrones.",
      "fr": "Allah me suffit. Il n’y a de dieu que Lui. En Lui je place ma confiance, et Il est le Seigneur du Trône immense.",
      "es": "Alá me basta. No hay más dios que Él. En Él confío, y Él es el Señor del Trono inmenso.",
      "ru": "Достаточно мне Аллаха. Нет божества, кроме Него. На Него я уповаю, и Он — Господь великого Трона.",
      "ur": "مجھے اللہ کافی ہے، اس کے سوا کوئی معبود نہیں۔ میں نے اسی پر بھروسا کیا اور وہ عرش عظیم کا رب ہے۔"
    },
    "reflection": {
      "tr": "Sabah ve akşam yedişer kez okuyanın dünya ve ahiret kederlerine Allah’ın kâfi geleceği müjdelenir (Ebû Dâvûd).",
      "en": "Recited 7 times morning and evening for complete divine sufficiency.",
      "ar": "حين يثقل الهمّ، يذكّر هذا الذكر المؤمن بمن يفوّض إليه أمره.",
      "de": "Wenn Sorgen schwer auf uns lasten, erinnern uns diese Worte daran, wem wir unsere Angelegenheiten anvertrauen.",
      "fr": "Dans le souci, ces paroles rappellent au croyant à qui il peut confier ses affaires.",
      "es": "Cuando las preocupaciones pesan, estas palabras recuerdan al creyente a quién puede confiar sus asuntos.",
      "ru": "Когда тревоги тяготят сердце, эти слова напоминают верующему, кому он вверяет свои дела.",
      "ur": "جب فکریں دل پر بوجھ بن جائیں تو یہ ذکر یاد دلاتا ہے کہ بندہ اپنے معاملات کس کے سپرد کرتا ہے۔"
    }
  },
  {
    "id": "qd-62",
    "surahAyah": "İbrâhîm Suresi, 38",
    "prophetOrContext": "Sure İçi Samimi Yakarış",
    "title": {
      "tr": "Gizli ve Açık Her Şeyi Bilen Rabbe Yöneliş",
      "en": "Turning to the Knower of Hidden & Open",
      "ar": "ربّنا يعلم السرّ والعلن",
      "de": "Unser Herr kennt das Verborgene und das Offene",
      "fr": "Notre Seigneur connaît le secret et l’apparent",
      "es": "Nuestro Señor conoce lo oculto y lo manifiesto",
      "ru": "Господь знает тайное и явное",
      "ur": "ہمارا رب ظاہر اور پوشیدہ سب جانتا ہے"
    },
    "arabicText": "رَبَّنَا إِنَّكَ تَعْلَمُ مَا نُخْفِي وَمَا نُعْلِنُ وَمَا يَخْفَى عَلَى اللّٰهِ مِنْ شَيْءٍ فِي الْأَرْضِ وَلَا فِي السَّمَاءِ",
    "transliteration": "Rabbenâ inneke ta‘lemü mâ nuhfî ve mâ nu‘lin, ve mâ yahfâ alallâhi min şey’in fi’l-ardı ve lâ fi’s-semâ.",
    "translation": {
      "tr": "Rabbimiz! Şüphesiz Sen bizim gizlediğimizi de açığa vurduğumuzu da bilirsin. Yerde ve gökte hiçbir şey Allah’a gizli kalmaz.",
      "en": "Our Lord, You know what we conceal and what we make known. Nothing on earth or in heaven is hidden from Allah.",
      "ar": "ربنا، تعلم ما نكتمه وما نظهره، ولا يغيب عن الله شيء في الأرض ولا في السماء.",
      "de": "Unser Herr, Du weißt, was wir verbergen und was wir offen sagen. Nichts auf der Erde und nichts im Himmel ist Allah verborgen.",
      "fr": "Notre Seigneur, Tu sais ce que nous cachons et ce que nous déclarons. Rien sur terre ni au ciel n’échappe à Allah.",
      "es": "Señor nuestro, Tú sabes lo que ocultamos y lo que hacemos público. Nada en la tierra ni en el cielo se oculta a Alá.",
      "ru": "Господь наш, Ты знаешь и то, что мы скрываем, и то, что открываем. Ни на земле, ни на небе ничто не скрыто от Аллаха.",
      "ur": "اے ہمارے رب! جو ہم چھپاتے اور جو ہم ظاہر کرتے ہیں تو اسے جانتا ہے۔ زمین اور آسمان کی کوئی چیز اللہ سے پوشیدہ نہیں۔"
    },
    "reflection": {
      "tr": "İçimizde kimseye anlatamadığımız dertleri Rabbimizin bildiğini hatırlatan derin teselli ayeti.",
      "en": "A comforting reminder that Allah knows every unspoken sorrow.",
      "ar": "في علم الله بما يخفى طمأنينة لمن يحمل همًّا لا يستطيع البوح به.",
      "de": "Auch Sorgen, die wir niemandem anvertrauen können, sind Allah bekannt. Darin liegt Trost.",
      "fr": "Savoir qu’Allah connaît même les peines que nous ne pouvons confier à personne est une consolation.",
      "es": "Consuela saber que Alá conoce incluso las penas que no logramos contarle a nadie.",
      "ru": "В том, что Аллах знает даже о горестях, которыми мы не можем ни с кем поделиться, есть утешение.",
      "ur": "یہ جان کر تسلی ملتی ہے کہ جو دکھ ہم کسی سے بیان نہیں کر پاتے وہ بھی اللہ جانتا ہے۔"
    }
  },
  {
    "id": "qd-63",
    "surahAyah": "İsrâ Suresi, 111",
    "prophetOrContext": "İsrâ Suresi İzzet Hamdi",
    "title": {
      "tr": "Tevhid, Hamd ve İzzet Ayeti",
      "en": "Verse of Praise and Pure Monotheism",
      "ar": "حمد الله وتعظيمه وتوحيده",
      "de": "Lobpreis, Einheit und Größe Allahs",
      "fr": "Louange, unicité et grandeur d’Allah",
      "es": "Alabanza, unicidad y grandeza de Alá",
      "ru": "Хвала, единство и величие Аллаха",
      "ur": "اللہ کی حمد، توحید اور عظمت"
    },
    "arabicText": "الْحَمْدُ لِلّٰهِ الَّذِي لَمْ يَتَّخِذْ وَلَدًا وَلَمْ يَكُنْ لَهُ شَرِيكٌ فِي الْمُلْكِ وَلَمْ يَكُنْ لَهُ وَلِيٌّ مِنَ الذُّلِّ وَكَبِّرْهُ تَكْبِيرًا",
    "transliteration": "Elhamdü lillâhillezî lem yettehiz veleden ve lem yekün lehû şerîkün fi’l-mülki ve lem yekün lehû veliyyün mine’z-zülli ve kebbirhü tekbîrâ.",
    "translation": {
      "tr": "Çocuk edinmeyen, mülkte ortağı bulunmayan ve aciz kalıp yardımcıya ihtiyaç duymayan Allah’a hamdolsun! O’nu yücelttikçe yücelt.",
      "en": "Praise belongs to Allah, who has taken no child, has no partner in His dominion, and needs no protector out of weakness. Proclaim His greatness.",
      "ar": "الحمد لله الذي لم يتّخذ ولدًا، ولا شريك له في ملكه، ولا يحتاج إلى وليّ يدفع عنه ذلًّا. وعظّمه غاية التعظيم.",
      "de": "Alles Lob gebührt Allah, der sich kein Kind genommen hat, der keinen Teilhaber an der Herrschaft hat und keinen Beschützer aus Schwäche braucht. Verherrliche Ihn von ganzem Herzen in Seiner Größe.",
      "fr": "Louange à Allah, qui ne S’est donné aucun enfant, qui n’a aucun associé dans Sa royauté et qui, dans Sa puissance, n’a nul besoin d’un protecteur. Proclame pleinement Sa grandeur.",
      "es": "Alabado sea Alá, que no ha tomado ningún hijo, no tiene asociado en Su soberanía ni necesita protector por debilidad. Proclama Su inmensa grandeza.",
      "ru": "Хвала Аллаху, который не взял Себе ребёнка, не имеет сотоварища во власти и не нуждается в защитнике из-за слабости. Возвеличивай Его во всей Его славе.",
      "ur": "تمام تعریف اللہ کی ہے جس نے کوئی اولاد نہیں بنائی، جس کی بادشاہی میں کوئی شریک نہیں اور جسے کمزوری کے باعث کسی مددگار کی ضرورت نہیں۔ اس کی عظمت خوب بیان کرو۔"
    },
    "reflection": {
      "tr": "İslam geleneğinde “İzzet Ayeti” olarak bilinen, kalbe güç ve tevhid bilinci veren sure sonu hamdi.",
      "en": "Known as the Verse of Dignity and pure Tawhid.",
      "ar": "تُختتم سورة الإسراء بحمد الله والإقرار بوحدانيته وتعظيمه.",
      "de": "Die Sure al-Isra endet mit Lobpreis, dem Bekenntnis zu Allahs Einheit und der Verkündigung Seiner Größe.",
      "fr": "La sourate Al-Isra se termine par la louange d’Allah, l’affirmation de Son unicité et la proclamation de Sa grandeur.",
      "es": "La sura Al-Isra termina con la alabanza de Alá, el reconocimiento de Su unicidad y la proclamación de Su grandeza.",
      "ru": "Сура «Аль-Исра» завершается хвалой Аллаху, признанием Его единства и прославлением Его величия.",
      "ur": "سورۂ اسراء کا اختتام اللہ کی حمد، اس کی وحدانیت کے اقرار اور اس کی بڑائی کے بیان پر ہوتا ہے۔"
    }
  },
  {
    "id": "qd-64",
    "surahAyah": "Kehf Suresi, 24",
    "prophetOrContext": "Kur’an-ı Kerim (Kehf Suresi)",
    "title": {
      "tr": "En Doğru ve Hayırlı Yola Erişme Duası",
      "en": "Guidance to What Is Nearest to Truth",
      "ar": "طلب الهداية إلى ما هو أرشد",
      "de": "Bitte um den besseren Weg",
      "fr": "Demander une voie plus juste",
      "es": "Pedir el camino más acertado",
      "ru": "Просьба о более верном пути",
      "ur": "زیادہ درست راستے کی دعا"
    },
    "arabicText": "عَسَى أَنْ يَهْدِيَنِ رَبِّي لِأَقْرَبَ مِنْ هٰذَا رَشَدًا",
    "transliteration": "Asâ en yehdiyeni Rabbî li-akrebe min hâzâ raşedâ.",
    "translation": {
      "tr": "Umarım Rabbim beni doğruya bundan daha yakın bir yola iletir.",
      "en": "Perhaps my Lord will guide me to what is nearer than this to right conduct.",
      "ar": "أرجو أن يدلّني ربي على ما هو أقرب إلى الصواب من هذا.",
      "de": "Ich hoffe, dass mein Herr mich zu einem Weg führt, der dem rechten Handeln noch näher kommt als dieser.",
      "fr": "J’espère que mon Seigneur me guidera vers une voie plus proche encore de la droiture que celle-ci.",
      "es": "Espero que mi Señor me guíe hacia algo más cercano que esto al buen camino.",
      "ru": "Надеюсь, мой Господь направит меня к тому, что ещё ближе к верному пути, чем это.",
      "ur": "امید ہے کہ میرا رب مجھے اس سے بھی زیادہ درست راستے کی ہدایت دے گا۔"
    },
    "reflection": {
      "tr": "Karar anlarında, unuttuğumuzda veya daha hayırlı bir yol ararken okunan ayet.",
      "en": "Recited when seeking a better and wiser path.",
      "ar": "عند النسيان أو التردّد في قرار، نسأل الله أن يهدينا إلى ما هو أصوب.",
      "de": "Wenn wir etwas vergessen haben oder vor einer Entscheidung stehen, können wir Allah um einen besseren Weg bitten.",
      "fr": "En cas d’oubli ou d’hésitation devant un choix, on demande à Allah de nous guider vers ce qui est plus juste.",
      "es": "Ante un olvido o una decisión difícil, podemos pedir a Alá que nos guíe hacia una opción mejor.",
      "ru": "Когда мы что-то забыли или колеблемся перед выбором, можно попросить Аллаха направить нас к более верному решению.",
      "ur": "کچھ بھول جانے یا فیصلہ کرتے وقت الجھن ہونے پر بندہ اللہ سے بہتر راستے کی ہدایت مانگ سکتا ہے۔"
    }
  },
  {
    "id": "qd-65",
    "surahAyah": "En‘âm Suresi, 162-163",
    "prophetOrContext": "Kur’an-ı Kerim (En‘âm Suresi)",
    "title": {
      "tr": "Hayatı ve İbadeti Yalnız Allah’a Adama Duası",
      "en": "Dedicating Life & Worship Solely to Allah",
      "ar": "إخلاص العبادة والحياة لله",
      "de": "Gebet und Leben allein Allah widmen",
      "fr": "Consacrer sa prière et sa vie à Allah seul",
      "es": "Dedicar la oración y la vida solo a Alá",
      "ru": "Посвящение молитвы и жизни одному Аллаху",
      "ur": "عبادت اور زندگی صرف اللہ کے لیے"
    },
    "arabicText": "إِنَّ صَلَاتِي وَنُسُكِي وَمَحْيَايَ وَمَمَاتِي لِلّٰهِ رَبِّ الْعَالَمِينَ، لَا شَرِيكَ لَهُ",
    "transliteration": "İnne salâtî ve nüsükî ve mahyâye ve memâtî lillâhi Rabbi’l-âlemîn, lâ şerîke leh.",
    "translation": {
      "tr": "Şüphesiz benim namazım, bütün ibadetlerim, hayatım ve ölümüm âlemlerin Rabbi olan Allah içindir; O’nun hiçbir ortağı yoktur.",
      "en": "My prayer, my sacrificial rites, my life and my death are for Allah, the Lord of the worlds. He has no partner.",
      "ar": "إن صلاتي ونسكي وحياتي وموتي لله ربّ العالمين وحده، لا شريك له.",
      "de": "Mein Gebet, meine Opferriten, mein Leben und mein Sterben gehören Allah, dem Herrn der Welten. Er hat keinen Teilhaber.",
      "fr": "Ma prière, mes rites de sacrifice, ma vie et ma mort appartiennent à Allah, Seigneur des mondes. Il n’a aucun associé.",
      "es": "Mi oración, mis ritos de sacrificio, mi vida y mi muerte pertenecen a Alá, Señor de los mundos. Él no tiene asociado.",
      "ru": "Моя молитва, мои обряды жертвоприношения, моя жизнь и моя смерть принадлежат Аллаху, Господу миров. Нет у Него сотоварища.",
      "ur": "بے شک میری نماز، میری قربانی، میری زندگی اور میری موت اللہ رب العالمین کے لیے ہے۔ اس کا کوئی شریک نہیں۔"
    },
    "reflection": {
      "tr": "Kurban keserken ve her işimizi Allah rızasına adarken okunan yüce ihlas ayeti.",
      "en": "The supreme declaration of pure devotion in life and worship.",
      "ar": "تستحضر هذه الكلمات الإخلاص لله عند النسك وفي سائر شؤون الحياة.",
      "de": "Beim Opfer und im übrigen Leben erinnern diese Worte daran, sein Handeln aufrichtig Allah zu widmen.",
      "fr": "Ces paroles rappellent la sincérité de l’intention lors du sacrifice comme dans les autres actes de la vie.",
      "es": "Tanto en el sacrificio como en la vida cotidiana, estas palabras recuerdan la importancia de obrar con una intención sincera por Alá.",
      "ru": "При совершении жертвоприношения и в повседневных делах эти слова напоминают об искренности намерения перед Аллахом.",
      "ur": "قربانی کے وقت اور روزمرہ کے کاموں میں یہ الفاظ اللہ کے لیے نیت خالص رکھنے کی یاد دلاتے ہیں۔"
    }
  },
  {
    "id": "qd-66",
    "surahAyah": "Mü’min (Gâfir) Suresi, 9",
    "prophetOrContext": "Arş’ı Taşıyan Meleklerin Duası",
    "title": {
      "tr": "Kötülüklerden Korunma ve Büyük Kurtuluş Duası",
      "en": "Angels’ Prayer for Protection from Evil",
      "ar": "الوقاية من تبعات السيئات والفوز العظيم",
      "de": "Schutz vor den Folgen schlechter Taten",
      "fr": "Être préservés des conséquences du mal",
      "es": "Protección frente a las consecuencias del mal",
      "ru": "Защита от последствий дурных дел",
      "ur": "برائیوں کے انجام سے حفاظت اور بڑی کامیابی"
    },
    "arabicText": "وَقِهِمُ السَّيِّئَاتِ وَمَنْ تَقِ السَّيِّئَاتِ يَوْمَئِذٍ فَقَدْ رَحِمْتَهُ وَذٰلِكَ هُوَ الْفَوْزُ الْعَظِيمُ",
    "transliteration": "Ve kıhimü’s-seyyiât, ve men tekı’s-seyyiâti yevmeizin fekad rahimteh, ve zâlike hüve’l-fevzü’l-azîm.",
    "translation": {
      "tr": "Onları kötülüklerden (günahların cezasından) koru! O gün kimi kötülüklerden korursan, gerçekten ona merhamet etmiş olursun. İşte en büyük kurtuluş budur.",
      "en": "Protect them from the evil consequences of their deeds. Whoever You protect from those consequences on that Day has received Your mercy. That is the great triumph.",
      "ar": "واحفظهم من عواقب السيئات، فإن من تحفظه منها يومئذ تكون قد رحمته، وذلك هو الفوز العظيم.",
      "de": "Bewahre sie vor den Folgen ihrer schlechten Taten. Wen Du an jenem Tag davor bewahrst, dessen hast Du Dich erbarmt. Das ist der große Erfolg.",
      "fr": "Préserve-les des conséquences de leurs mauvaises actions. Celui que Tu en préserves ce jour-là, Tu lui auras fait miséricorde. Voilà la grande réussite.",
      "es": "Protégelos de las consecuencias de sus malas obras. A quien libres de ellas ese Día le habrás mostrado misericordia. Ese es el gran triunfo.",
      "ru": "Убереги их от последствий дурных поступков. Кого Ты в тот День убережёшь от них, того Ты помиловал. Это и есть великий успех.",
      "ur": "انہیں برائیوں کے وبال سے بچا۔ جسے تو اس دن برائیوں کے وبال سے بچا لے اس پر تو نے یقیناً رحم فرمایا، اور یہی بڑی کامیابی ہے۔"
    },
    "reflection": {
      "tr": "Meleklerin tövbe eden müminler için Allah’a niyaz ettiği eşsiz merhamet ayeti.",
      "en": "The angels’ compassionate supplication on behalf of believers.",
      "ar": "تسأل الملائكة الله أن يرحم التائبين ويقيهم عواقب أعمالهم السيئة.",
      "de": "Die Engel bitten um Erbarmen für die Reumütigen und um Schutz vor den Folgen ihrer Verfehlungen.",
      "fr": "Les anges demandent qu’Allah fasse miséricorde à ceux qui se repentent et les préserve des suites de leurs fautes.",
      "es": "Los ángeles piden que Alá tenga misericordia de quienes se arrepienten y los guarde de las consecuencias de sus faltas.",
      "ru": "Ангелы просят Аллаха помиловать покаявшихся и избавить их от последствий дурных дел.",
      "ur": "فرشتے توبہ کرنے والوں کے لیے رحمت مانگتے اور دعا کرتے ہیں کہ اللہ انہیں برے اعمال کے انجام سے بچائے۔"
    }
  },
  {
    "id": "qd-67",
    "surahAyah": "Bakara Suresi, 255 (Âyetel Kürsî)",
    "prophetOrContext": "Kur’an’ın En Büyük Korunma Ayeti",
    "title": {
      "tr": "Âyetel Kürsî (Korunma, Huzur ve Azamet Ayeti)",
      "en": "Ayat al-Kursi (Verse of the Throne)",
      "ar": "آية الكرسي وعظمة الله وحفظه",
      "de": "Der Thronvers: Allahs Größe und Schutz",
      "fr": "Le verset du Trône : grandeur et protection d’Allah",
      "es": "La aleya del Trono: grandeza y protección de Alá",
      "ru": "Аят аль-Курси: величие и защита Аллаха",
      "ur": "آیت الکرسی، اللہ کی عظمت اور حفاظت"
    },
    "arabicText": "اَللّٰهُ لَا إِلٰهَ إِلَّا هُوَ الْحَيُّ الْقَيُّومُ، لَا تَأْخُذُهُ سِنَةٌ وَلَا نَوْمٌ، لَهُ مَا فِي السَّمَاوَاتِ وَمَا فِي الْأَرْضِ، مَنْ ذَا الَّذِي يَشْفَعُ عِنْدَهُ إِلَّا بِإِذْنِهِ، يَعْلَمُ مَا بَيْنَ أَيْدِيهِمْ وَمَا خَلْفَهُمْ، وَلَا يُحِيطُونَ بِشَيْءٍ مِنْ عِلْمِهِ إِلَّا بِمَا شَاءَ، وَسِعَ كُرْسِيُّهُ السَّمَاوَاتِ وَالْأَرْضَ، وَلَا يَؤُودُهُ حِفْظُهُمَا وَهُوَ الْعَلِيُّ الْعَظِيمُ",
    "transliteration": "Allâhü lâ ilâhe illâ hüve’l-Hayyü’l-Kayyûm. Lâ te’huzühû sinetün ve lâ nevm. Lehû mâ fi’s-semâvâti ve mâ fi’l-ard. Men zellezî yeşfeu indehû illâ bi-iznih. Ya‘lemü mâ beyne eydîhim ve mâ halfehüm. Ve lâ yuhîtûne bi-şey’in min ilmihî illâ bimâ şâe. Vesia kürsiyyühü’s-semâvâti ve’l-ard. Ve lâ yeûdühû hıfzuhümâ ve hüve’l-Aliyyü’l-Azîm.",
    "translation": {
      "tr": "Allah’tan başka hiçbir ilah yoktur. O daima diridir (Hayy), bütün varlığın idaresini yürütendir (Kayyûm). O’nu ne uyuklama tutar ne de uyku. Göklerde ve yerde ne varsa O’nundur. İzni olmadan katında kim şefaat edebilir? O, kullarının önlerindekini de arkalarındakini de bilir. O’nun dilediğinden başka ilminden hiçbir şeyi kavrayamazlar. O’nun kürsüsü gökleri ve yeri kuşatmıştır; bunları korumak O’na hiç ağır gelmez. O, çok yücedir, çok büyüktür.",
      "en": "Allah: there is no god but Him, the Ever-Living, the Sustainer of all. Neither drowsiness nor sleep overtakes Him. Everything in the heavens and on earth belongs to Him. Who can intercede with Him except by His permission? He knows what lies before them and what lies behind them. They grasp nothing of His knowledge except what He wills. His Kursi extends over the heavens and the earth, and preserving them does not weary Him. He is the Most High, the Magnificent.",
      "ar": "الله وحده المستحقّ للعبادة، الحيّ الذي يقوم به كل موجود. لا يصيبه نعاس ولا نوم. له كل ما في السماوات والأرض. ولا يشفع عنده أحد إلا بإذنه. يعلم ما بين أيدي خلقه وما خلفهم، ولا يدركون من علمه إلا ما شاء. كرسيّه محيط بالسماوات والأرض، ولا يشقّ عليه حفظهما، وهو العليّ العظيم.",
      "de": "Allah – es gibt keinen Gott außer Ihm, dem Ewiglebenden, der alles erhält. Weder Schlummer noch Schlaf ergreifen Ihn. Ihm gehört, was in den Himmeln und auf der Erde ist. Wer kann bei Ihm Fürsprache einlegen, außer mit Seiner Erlaubnis? Er weiß, was vor ihnen liegt und was hinter ihnen liegt. Sie erfassen von Seinem Wissen nur, was Er will. Sein Thronschemel umfasst die Himmel und die Erde. Sie beide zu bewahren ermüdet Ihn nicht. Er ist der Erhabene, der Gewaltige.",
      "fr": "Allah, il n’y a de dieu que Lui, le Vivant, Celui qui fait subsister toute chose. Ni somnolence ni sommeil ne Le saisissent. À Lui appartient tout ce qui est dans les cieux et sur la terre. Qui pourrait intercéder auprès de Lui sans Sa permission ? Il sait ce qui est devant eux et derrière eux. Ils ne saisissent de Sa science que ce qu’Il veut. Son Kursī embrasse les cieux et la terre, et leur garde ne Lui pèse pas. Il est le Très-Haut, l’Immense.",
      "es": "Alá, no hay más dios que Él, el Viviente, quien sostiene todo cuanto existe. No lo vence la somnolencia ni el sueño. Suyo es cuanto hay en los cielos y en la tierra. ¿Quién puede interceder ante Él sin Su permiso? Sabe lo que hay delante de ellos y lo que hay detrás. De Su conocimiento solo abarcan lo que Él quiere. Su Kursí se extiende sobre los cielos y la tierra, y conservarlos no le pesa. Él es el Altísimo, el Inmenso.",
      "ru": "Аллах — нет божества, кроме Него, Живого, Вседержителя. Им не овладевают ни дремота, ни сон. Ему принадлежит всё, что на небесах и на земле. Кто заступится перед Ним без Его разрешения? Он знает, что перед ними и что позади них. Из Его знания они постигают лишь то, что Он пожелает. Его Курси объемлет небеса и землю, и хранить их Ему не в тягость. Он — Всевышний, Великий.",
      "ur": "اللہ، اس کے سوا کوئی معبود نہیں۔ وہ ہمیشہ زندہ اور سب کو قائم رکھنے والا ہے۔ نہ اسے اونگھ آتی ہے نہ نیند۔ آسمانوں اور زمین کی ہر چیز اسی کی ہے۔ کون ہے جو اس کی اجازت کے بغیر اس کے حضور سفارش کر سکے؟ جو کچھ ان کے سامنے ہے اور جو ان کے پیچھے ہے وہ سب جانتا ہے۔ وہ اس کے علم میں سے اتنا ہی جان سکتے ہیں جتنا وہ چاہے۔ اس کی کرسی آسمانوں اور زمین پر حاوی ہے اور ان دونوں کی نگہبانی اسے نہیں تھکاتی۔ وہی بلند و برتر، عظمت والا ہے۔"
    },
    "reflection": {
      "tr": "Her farz namazdan sonra ve yatmadan önce okunduğunda kulun sabaha kadar Allah’ın himayesinde olacağı bildirilir (Buhârî, Nesâî).",
      "en": "The greatest verse in the Quran for constant divine protection.",
      "ar": "تذكّرنا آية الكرسي بعلم الله وقدرته وحفظه. ومن مواضع قراءتها بعد الصلاة المكتوبة وعند النوم.",
      "de": "Der Thronvers erinnert an Allahs Wissen, Macht und Schutz. Er wird unter anderem nach den Pflichtgebeten und vor dem Schlafengehen gelesen.",
      "fr": "Ce verset rappelle la science, la puissance et la protection d’Allah. On le récite notamment après les prières obligatoires et au coucher.",
      "es": "Esta aleya recuerda el conocimiento, el poder y la protección de Alá. Se recita, entre otros momentos, después de las oraciones obligatorias y antes de dormir.",
      "ru": "Этот аят напоминает о знании, могуществе и защите Аллаха. Его читают, в частности, после обязательных молитв и перед сном.",
      "ur": "آیت الکرسی اللہ کے علم، قدرت اور حفاظت کی یاد دلاتی ہے۔ اسے فرض نمازوں کے بعد اور سونے سے پہلے بھی پڑھا جاتا ہے۔"
    }
  },
  {
    "id": "qd-68",
    "surahAyah": "Yûsuf Suresi, 64",
    "prophetOrContext": "Kur’an-ı Kerim (Koruma Ayeti)",
    "title": {
      "tr": "Allah En Hayırlı Koruyucudur Duası",
      "en": "Allah Is the Best Guardian",
      "ar": "الله خير حافظًا",
      "de": "Allah ist der beste Beschützer",
      "fr": "Allah est le meilleur gardien",
      "es": "Alá es el mejor guardián",
      "ru": "Аллах — лучший хранитель",
      "ur": "اللہ سب سے بہتر حفاظت کرنے والا ہے"
    },
    "arabicText": "فَاللّٰهُ خَيْرٌ حَافِظًا وَهُوَ أَرْحَمُ الرَّاحِمِينَ",
    "transliteration": "Fallâhü hayrun hâfizan ve hüve erhamü’r-râhimîn.",
    "translation": {
      "tr": "Allah en hayırlı koruyucudur ve O merhametlilerin en merhametlisidir.",
      "en": "But Allah is the best guardian, and He is the most merciful of the merciful.",
      "ar": "الله خير من يحفظ وهو أرحم من يرحم.",
      "de": "Allah ist der beste Beschützer, und Er ist der Barmherzigste der Barmherzigen.",
      "fr": "Allah est le meilleur des gardiens et le plus miséricordieux de ceux qui font miséricorde.",
      "es": "Alá es el mejor guardián y el más misericordioso de quienes muestran misericordia.",
      "ru": "Аллах — лучший хранитель и самый милостивый из милующих.",
      "ur": "اللہ سب سے بہتر نگہبان ہے اور وہ سب رحم کرنے والوں سے بڑھ کر رحم کرنے والا ہے۔"
    },
    "reflection": {
      "tr": "Evlatlarımızı, sevdiklerimizi ve mallarımızı yola çıkarken veya gece uyurken Allah’a emanet etme ayeti.",
      "en": "Entrusting loved ones entirely to Allah’s supreme protection.",
      "ar": "عند السفر أو النوم نستودع الله من نحبّ وما نخشى عليه، ثقةً بحفظه.",
      "de": "Auf Reisen oder vor dem Schlafengehen können wir unsere Lieben und das, was uns anvertraut ist, in Allahs Schutz geben.",
      "fr": "Au départ d’un voyage ou au coucher, on peut confier à la protection d’Allah ceux que l’on aime et ce que l’on craint de perdre.",
      "es": "Al emprender un viaje o al acostarnos, podemos confiar a Alá a nuestros seres queridos y aquello que deseamos proteger.",
      "ru": "Отправляясь в дорогу или ложась спать, мы можем вверить Аллаху своих близких и то, что нам дорого.",
      "ur": "سفر پر نکلتے یا سوتے وقت ہم اپنے پیاروں اور عزیز چیزوں کو اللہ کی حفاظت میں دے سکتے ہیں۔"
    }
  },
  {
    "id": "qd-69",
    "surahAyah": "Âl-i İmrân Suresi, 9",
    "prophetOrContext": "İlimde Derinleşen Müminler",
    "title": {
      "tr": "Ahiret Gününde Rahmet ve Vaade Güven Duası",
      "en": "Trust in Allah’s Promise on the Last Day",
      "ar": "الثقة بوعد الله يوم القيامة",
      "de": "Vertrauen auf Allahs Versprechen für den Jüngsten Tag",
      "fr": "Se fier à la promesse d’Allah pour le Jour dernier",
      "es": "Confianza en la promesa de Alá sobre el Último Día",
      "ru": "Доверие обещанию Аллаха о Последнем дне",
      "ur": "قیامت کے بارے میں اللہ کے وعدے پر یقین"
    },
    "arabicText": "رَبَّنَا إِنَّكَ جَامِعُ النَّاسِ لِيَوْمٍ لَا رَيْبَ فِيهِ إِنَّ اللّٰهَ لَا يُخْلِفُ الْمِيعَادَ",
    "transliteration": "Rabbenâ inneke câmiu’n-nâsi li-yevmin lâ raybe fîh, innallâhe lâ tuhlifü’l-mîâd.",
    "translation": {
      "tr": "Rabbimiz! Şüphesiz Sen, geleceğinde hiç şüphe bulunmayan bir günde (kıyamette) bütün insanları toplayacaksın. Muhakkak ki Allah sözünden dönmez.",
      "en": "Our Lord, You will gather all people for a Day about which there is no doubt. Allah never breaks His promise.",
      "ar": "ربنا، ستجمع الناس ليوم لا شكّ في مجيئه، والله لا يخلف وعده.",
      "de": "Unser Herr, Du wirst die Menschen zu einem Tag versammeln, an dem es keinen Zweifel gibt. Allah bricht Sein Versprechen nicht.",
      "fr": "Notre Seigneur, Tu rassembleras les hommes pour un Jour dont la venue ne fait aucun doute. Allah ne manque pas à Sa promesse.",
      "es": "Señor nuestro, reunirás a la humanidad para un Día sobre el que no cabe duda. Alá no falta a Su promesa.",
      "ru": "Господь наш, Ты соберёшь людей в День, в котором нет сомнения. Аллах не нарушает Своего обещания.",
      "ur": "اے ہمارے رب! بے شک تو سب لوگوں کو ایک ایسے دن کے لیے جمع کرے گا جس کے آنے میں کوئی شک نہیں۔ یقیناً اللہ وعدہ خلافی نہیں کرتا۔"
    },
    "reflection": {
      "tr": "Ahiret bilincini diri tutan ve adalet gününe imanı pekiştiren sure duası.",
      "en": "Strengthening consciousness of the Day of Gathering.",
      "ar": "تجدّد هذه الكلمات اليقين بالبعث وبالعدل يوم الحساب.",
      "de": "Diese Worte halten das Bewusstsein für die Auferstehung und den Glauben an die Gerechtigkeit am Tag der Abrechnung wach.",
      "fr": "Ces paroles ravivent la conscience de la résurrection et la foi en la justice au Jour du jugement.",
      "es": "Estas palabras avivan la conciencia de la resurrección y la fe en la justicia del Día del Juicio.",
      "ru": "Эти слова помогают помнить о воскресении и укрепляют веру в справедливость в День расчёта.",
      "ur": "یہ الفاظ دوبارہ اٹھائے جانے کا شعور تازہ کرتے اور روز حساب کے انصاف پر ایمان مضبوط کرتے ہیں۔"
    }
  },
  {
    "id": "qd-70",
    "surahAyah": "İhlâs Suresi, 1-4",
    "prophetOrContext": "Kur’an-ı Kerim (Tevhid Suresi)",
    "title": {
      "tr": "İhlâs Suresi (Katıksız Tevhid ve Kur’an’ın Üçte Biri)",
      "en": "Surah al-Ikhlas (Pure Monotheism)",
      "ar": "سورة الإخلاص: التوحيد وفضل السورة",
      "de": "Die Sure al-Ichlas: Allahs Einheit",
      "fr": "La sourate Al-Ikhlas : l’unicité d’Allah",
      "es": "La sura Al-Ijlás: la unicidad de Alá",
      "ru": "Сура «Аль-Ихляс»: единственность Аллаха",
      "ur": "سورۂ اخلاص اور خالص توحید"
    },
    "arabicText": "قُلْ هُوَ اللّٰهُ أَحَدٌ • اَللّٰهُ الصَّمَدُ • لَمْ يَلِدْ وَلَمْ يُولَدْ • وَلَمْ يَكُنْ لَهُ كُفُوًا أَحَدٌ",
    "transliteration": "Kul hüvallâhü ehad. Allâhü’s-Samed. Lem yelid ve lem yûled. Ve lem yekün lehû küfüven ehad.",
    "translation": {
      "tr": "De ki: O Allah birdir. Allah Samed’dir (her şey O’na muhtaçtır, O hiçbir şeye muhtaç değildir). O doğurmamış ve doğurulmamıştır. Hiçbir şey O’nun dengi değildir.",
      "en": "Say, He is Allah, Who is One. Allah, the Eternal Refuge. He neither begets nor is born, nor is there to Him any equivalent.",
      "ar": "قل: هو الله الواحد، المقصود في الحوائج، الغنيّ عن كل شيء. لم يلد ولم يولد، ولا يماثله أحد.",
      "de": "Sprich: Er ist Allah, der Eine. Allah ist der, auf den alle angewiesen sind, der selbst keines anderen bedarf. Er zeugt nicht und wurde nicht gezeugt, und niemand ist Ihm gleich.",
      "fr": "Dis : Il est Allah, l’Unique. Allah est Celui dont tout dépend et qui ne dépend de rien. Il n’engendre pas et n’a pas été engendré. Nul ne Lui est égal.",
      "es": "Di: Él es Alá, el Único. Alá es Aquel de quien todo depende y que no depende de nada. No ha engendrado ni ha sido engendrado, y nadie es igual a Él.",
      "ru": "Скажи: Он — Аллах Единый. Аллах Самодостаточен, к Нему обращаются со всеми нуждами. Он не родил и не был рождён, и нет никого, равного Ему.",
      "ur": "کہو: وہ اللہ ایک ہے۔ اللہ بے نیاز ہے، سب اس کے محتاج ہیں۔ نہ اس کی کوئی اولاد ہے اور نہ وہ کسی سے پیدا ہوا، اور کوئی اس کے برابر نہیں۔"
    },
    "reflection": {
      "tr": "Peygamber Efendimizin sevabının Kur’an’ın üçte birine denk olduğunu müjdelediği tevhid suresi (Buhârî).",
      "en": "Equivalent in reward to one-third of the entire Quran.",
      "ar": "تجمع السورة أصول توحيد الله. وجاء في الحديث أنها تعدل ثلث القرآن.",
      "de": "Diese Sure bekennt Allahs vollkommene Einheit. In einem Hadith wird ihr Wert dem eines Drittels des Korans gleichgesetzt.",
      "fr": "Cette sourate proclame l’unicité absolue d’Allah. Un hadith la dit équivalente au tiers du Coran.",
      "es": "Esta sura proclama la absoluta unicidad de Alá. Un hadiz la considera equivalente a un tercio del Corán.",
      "ru": "Сура утверждает единственность Аллаха. В хадисе говорится, что она равноценна трети Корана.",
      "ur": "یہ سورت اللہ کی خالص توحید بیان کرتی ہے۔ حدیث میں اسے قرآن کے ایک تہائی کے برابر قرار دیا گیا ہے۔"
    }
  },
  {
    "id": "qd-71",
    "surahAyah": "İsrâ Suresi, 82",
    "prophetOrContext": "Kur’an-ı Kerim (Şifa Ayeti)",
    "title": {
      "tr": "Kur’an’ın Müminlere Şifa ve Rahmet Oluşu",
      "en": "The Quran as Healing and Mercy",
      "ar": "القرآن شفاء ورحمة للمؤمنين",
      "de": "Der Koran als Heilung und Barmherzigkeit",
      "fr": "Le Coran, guérison et miséricorde pour les croyants",
      "es": "El Corán como curación y misericordia",
      "ru": "Коран как исцеление и милость",
      "ur": "قرآن اہل ایمان کے لیے شفا اور رحمت ہے"
    },
    "arabicText": "وَنُنَزِّلُ مِنَ الْقُرْآنِ مَا هُوَ شِفَاءٌ وَرَحْمَةٌ لِلْمُؤْمِنِينَ",
    "transliteration": "Ve nünezzilü mine’l-Kur’âni mâ hüve şifâün ve rahmetün li’l-mü’minîn.",
    "translation": {
      "tr": "Biz Kur’an’dan, müminler için şifa ve rahmet olan ayetler indiriyoruz.",
      "en": "And We send down of the Quran that which is healing and mercy for the believers.",
      "ar": "ننزل من القرآن ما فيه شفاء ورحمة للذين يؤمنون.",
      "de": "Wir senden vom Koran herab, was für die Gläubigen Heilung und Barmherzigkeit ist.",
      "fr": "Nous faisons descendre du Coran ce qui est guérison et miséricorde pour les croyants.",
      "es": "Hacemos descender del Corán lo que es curación y misericordia para los creyentes.",
      "ru": "Мы ниспосылаем в Коране то, что служит исцелением и милостью для верующих.",
      "ur": "ہم قرآن میں سے وہ نازل کرتے ہیں جو اہل ایمان کے لیے شفا اور رحمت ہے۔"
    },
    "reflection": {
      "tr": "Ruhsal ve bedensel şifa niyetiyle Kur’an okurken kalbe huzur veren şifa ayetlerinden biri.",
      "en": "One of the six celebrated verses of healing in the Quran.",
      "ar": "يجد المؤمن في تلاوة القرآن سكينة، ويرجو من الله الشفاء والرحمة.",
      "de": "Beim Lesen des Korans suchen Gläubige Ruhe für ihr Herz und bitten Allah um Heilung und Erbarmen.",
      "fr": "Dans la récitation, les croyants cherchent l’apaisement du cœur et demandent à Allah guérison et miséricorde.",
      "es": "Al recitar el Corán, los creyentes buscan sosiego para el corazón y piden a Alá curación y misericordia.",
      "ru": "В чтении Корана верующие ищут покоя для сердца и просят Аллаха об исцелении и милости.",
      "ur": "قرآن پڑھتے ہوئے اہل ایمان دل کا سکون چاہتے اور اللہ سے شفا اور رحمت مانگتے ہیں۔"
    }
  }
];
