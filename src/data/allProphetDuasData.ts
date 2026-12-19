// Kur'an-ı Kerim'de Geçen Bütün Peygamber Duaları (48 Benzersiz Peygamber Duası — 16 Peygamber)

export interface ProphetDuaCatalogItem {
  id: string;
  prophetName: string;
  surahAyah: string;
  title: Record<string, string>;
  arabicText: string;
  transliteration: string;
  translation: Record<string, string>;
  lesson: Record<string, string>;
}

export const allProphetDuasCatalog: ProphetDuaCatalogItem[] = [
  {
    "id": "qd-2",
    "prophetName": "Hz. Musa",
    "surahAyah": "Bakara Suresi, 67",
    "title": {
      "tr": "Cahillikten korunma duası",
      "en": "Protection from Ignorance",
      "ar": "الاستعاذة من الجهل",
      "de": "Schutz vor Unwissenheit",
      "fr": "Se préserver de l’ignorance",
      "es": "Refugio ante la ignorancia",
      "ru": "Защита от невежества",
      "ur": "جہالت سے پناہ"
    },
    "arabicText": "أَعُوذُ بِاللَّهِ أَنْ أَكُونَ مِنَ الْجاهِلِينَ",
    "transliteration": "Euzu billahi en ekune minel-cahilin.",
    "translation": {
      "tr": "Cahillerden olmaktan Allah'a sığınırım.",
      "en": "I seek refuge in Allah from being among the ignorant.",
      "ar": "أستجير بالله من أن أتصرّف كأهل الجهل.",
      "de": "Ich suche bei Allah Zuflucht davor, zu den Unwissenden zu gehören.",
      "fr": "Je cherche refuge auprès d’Allah contre le fait d’être du nombre des ignorants.",
      "es": "Me refugio en Alá para no ser de los ignorantes.",
      "ru": "Прибегаю к защите Аллаха, чтобы не оказаться среди невежд.",
      "ur": "میں جاہلوں میں شامل ہونے سے اللہ کی پناہ مانگتا ہوں۔"
    },
    "lesson": {
      "tr": "Bilgisizlikten, ön yargıdan ve fevri davranışlardan Allah'a sığınma duası.",
      "en": "Seeking divine refuge from ignorance and impulsive behavior.",
      "ar": "الابتعاد عن التسرّع وسوء الحكم.",
      "de": "Erst nachdenken, dann urteilen.",
      "fr": "Éviter les jugements hâtifs.",
      "es": "Evitar juicios precipitados.",
      "ru": "Не стоит торопиться с выводами.",
      "ur": "جلد بازی میں فیصلہ کرنے سے بچیں۔"
    }
  },
  {
    "id": "qd-3",
    "prophetName": "Hz. İbrahim",
    "surahAyah": "Bakara Suresi, 126",
    "title": {
      "tr": "Güvenlik, bolluk ve rızık duası",
      "en": "Security, Abundance and Sustenance",
      "ar": "أمن البلد ورزق أهله",
      "de": "Sicherheit und Versorgung für die Stadt",
      "fr": "Sécurité et subsistance pour la cité",
      "es": "Seguridad y sustento para la ciudad",
      "ru": "Безопасность города и пропитание жителей",
      "ur": "شہر کا امن اور باشندوں کا رزق"
    },
    "arabicText": "رَبِّ اجْعَلْ هَٰذَا بَلَدًا آمِنًا وَارْزُقْ أَهْلَهُ مِنَ الثَّمَرَاتِ مَنْ آمَنَ مِنْهُم بِاللَّهِ وَالْيَوْمِ الْآخِرِ",
    "transliteration": "Rabbic‘al hâzâ beleden âminen verzuk ehlehû mine’s-semerâti men âmene minhüm billâhi ve’l-yevmi’l-âhir.",
    "translation": {
      "tr": "Rabbim! Burayı güvenli bir şehir kıl. Halkından Allah'a ve ahiret gününe iman edenleri çeşitli ürünlerle rızıklandır.",
      "en": "My Lord, make this a safe city and provide its people with fruits - those of them who believe in Allah and the Last Day.",
      "ar": "ربّ، اجعل هذا المكان بلدًا آمنًا وارزق من آمن من أهله بالله واليوم الآخر من الثمار.",
      "de": "Mein Herr, mache diesen Ort zu einer sicheren Stadt und versorge diejenigen ihrer Bewohner, die an Allah und den Jüngsten Tag glauben, mit Früchten.",
      "fr": "Seigneur, fais de ce lieu une cité sûre et accorde des fruits à ceux de ses habitants qui croient en Allah et au Jour dernier.",
      "es": "Señor mío, haz de este lugar una ciudad segura y provee de frutos a quienes de sus habitantes crean en Alá y en el Último Día.",
      "ru": "Господь мой, сделай это место безопасным городом и надели плодами тех его жителей, которые уверовали в Аллаха и в Последний день.",
      "ur": "میرے رب! اس جگہ کو امن والا شہر بنا اور اس کے رہنے والوں میں سے جو اللہ اور آخرت کے دن پر ایمان لائیں انہیں پھلوں کا رزق عطا فرما۔"
    },
    "lesson": {
      "tr": "Yaşadığımız şehirlerin emniyeti ve helal rızık bolluğu için Hz. İbrahim'in duası.",
      "en": "Hz. Ibrahim's prayer for urban peace, security, and provisions.",
      "ar": "دعا إبراهيم بالأمن والرزق لأهل البلد.",
      "de": "Abraham bat um Sicherheit und Nahrung für die Menschen der Stadt.",
      "fr": "Abraham demande sécurité et subsistance pour les habitants.",
      "es": "Abraham pide seguridad y sustento para la población.",
      "ru": "Ибрахим просит о безопасности и пропитании жителей.",
      "ur": "حضرت ابراہیمؑ نے شہر کے لوگوں کے لیے امن اور رزق مانگا۔"
    }
  },
  {
    "id": "qd-4",
    "prophetName": "Hz. İbrahim ve Hz. İsmail",
    "surahAyah": "Bakara Suresi, 127",
    "title": {
      "tr": "Yapılan işlerin kabul olması",
      "en": "Acceptance of Deeds",
      "ar": "قبول العمل",
      "de": "Annahme guter Taten",
      "fr": "Pour que nos œuvres soient acceptées",
      "es": "Aceptación de las obras",
      "ru": "Принятие добрых дел",
      "ur": "عمل کی قبولیت"
    },
    "arabicText": "رَبَّنَا تَقَبَّلْ مِنَّا ۖ إِنَّكَ أَنتَ السَّمِيعُ الْعَلِيمُ",
    "transliteration": "Rabbena tekabbel minna, inneke entes-semiul-alim.",
    "translation": {
      "tr": "Rabbimiz! Bizden kabul et. Şüphesiz her şeyi işiten ve bilen sensin.",
      "en": "Our Lord, accept [this] from us. Indeed, You are the Hearing, the Knowing.",
      "ar": "ربّنا، اقبل عملنا، فأنت تسمع كل شيء وتعلم كل شيء.",
      "de": "Unser Herr, nimm es von uns an. Du bist der Allhörende, der Allwissende.",
      "fr": "Seigneur, accepte cela de notre part. Tu es Celui qui entend tout et qui sait tout.",
      "es": "Señor nuestro, acepta esto de nuestra parte. Tú todo lo oyes y todo lo sabes.",
      "ru": "Господь наш, прими от нас. Поистине, Ты — Слышащий, Знающий.",
      "ur": "اے ہمارے رب! ہم سے قبول فرما۔ بے شک تو ہی سب کچھ سننے والا، سب کچھ جاننے والا ہے۔"
    },
    "lesson": {
      "tr": "Yapılan ibadetlerin ve hayırlı amellerin Allah katında kabul görmesi için ihlaslı yakarış.",
      "en": "A sincere plea for divine acceptance of righteous deeds.",
      "ar": "نسأل الله القبول بعد العمل الصالح.",
      "de": "Nach einer guten Tat um ihre Annahme bitten.",
      "fr": "Après une bonne action, en demander l’acceptation.",
      "es": "Pedir que Alá acepte las buenas obras.",
      "ru": "После доброго дела просим Аллаха принять его.",
      "ur": "نیک عمل کے بعد اس کی قبولیت مانگیں۔"
    }
  },
  {
    "id": "qd-5",
    "prophetName": "Hz. İbrahim ve Hz. İsmail",
    "surahAyah": "Bakara Suresi, 128",
    "title": {
      "tr": "Hayırlı nesiller ve tövbe duası",
      "en": "Righteous Offspring and Repentance",
      "ar": "التسليم لله وصلاح الذرية والتوبة",
      "de": "Hingabe, Nachkommen und Umkehr",
      "fr": "Soumission à Allah, descendance et repentir",
      "es": "Entrega a Alá, descendencia y arrepentimiento",
      "ru": "Покорность Аллаху, потомство и покаяние",
      "ur": "فرماں برداری، نیک نسل اور توبہ"
    },
    "arabicText": "رَبَّنَا وَاجْعَلْنَا مُسْلِمَيْنِ لَكَ وَمِن ذُرِّيَّتِنَا أُمَّةً مُّسْلِمَةً لَّكَ وَأَرِنَا مَناسِكَنَا وَتُبْ عَلَيْنَا ۖ إِنَّكَ أَنتَ التَّوَّابُ الرَّحِيمُ",
    "transliteration": "Rabbena vec-alna müslimey-ni leke ve min zurriyyatina ummeten müslimeten lek ve erina menasikena ve tub aleyna, inneke entet-tevvabur-rahim.",
    "translation": {
      "tr": "Rabbimiz! Bizi sana teslim olanlardan eyle. Soyumuzdan da sana teslim olan bir ümmet meydana getir. Bize ibadet yollarımızı göster ve tövbemizi kabul et. Şüphesiz tövbeleri çokça kabul eden, merhameti bol olan sensin.",
      "en": "Our Lord, make us both submissive to You, and raise from our descendants a community that submits to You. Show us our rites and accept our repentance. You are the One who accepts repentance, the Merciful.",
      "ar": "ربّنا، اجعلنا نحن الاثنين منقادين لك، واجعل من نسلنا أمّة منقادة لك، وبيّن لنا كيف نؤدّي مناسكنا واقبل توبتنا. فأنت كثير القبول للتوبة، رحيم بعبادك.",
      "de": "Unser Herr, lass uns beide Dir ergeben sein und aus unseren Nachkommen eine Dir ergebene Gemeinschaft hervorgehen. Zeige uns unsere Riten und nimm unsere Umkehr an. Du nimmst die Reue an und bist barmherzig.",
      "fr": "Seigneur, fais que nous Te soyons soumis tous deux et que de notre descendance naisse une communauté qui Te soit soumise. Montre-nous nos rites et accepte notre repentir. Tu es Celui qui accueille le repentir, le Miséricordieux.",
      "es": "Señor nuestro, haz que ambos nos sometamos a ti y que de nuestra descendencia surja una comunidad sometida a ti. Muéstranos nuestros ritos y acepta nuestro arrepentimiento. Tú eres quien acepta el arrepentimiento, el Misericordioso.",
      "ru": "Господь наш, сделай нас обоих покорными Тебе, а из нашего потомства создай общину, покорную Тебе. Покажи нам наши обряды и прими наше покаяние. Ты — Принимающий покаяние, Милосердный.",
      "ur": "اے ہمارے رب! ہم دونوں کو اپنا فرماں بردار بنا اور ہماری اولاد میں سے بھی اپنی فرماں بردار امت پیدا فرما۔ ہمیں ہماری عبادت کے طریقے دکھا اور ہماری توبہ قبول فرما۔ بے شک تو بہت توبہ قبول کرنے والا، نہایت مہربان ہے۔"
    },
    "lesson": {
      "tr": "Evlatlarımızın inançlı, ahlaklı ve ibadete bağlı nesiller olması için en güzel peygamberî dua.",
      "en": "A sublime prophetic prayer for the faith and righteousness of future generations.",
      "ar": "دعاء للنفس والذرية بحسن العبادة.",
      "de": "Eine Bitte um Hingabe für uns und unsere Nachkommen.",
      "fr": "Pour que nous et nos descendants adorions Allah avec dévouement.",
      "es": "Por la devoción de nuestra familia y de quienes vengan después.",
      "ru": "Просьба о преданности Аллаху для себя и потомков.",
      "ur": "اپنے لیے اور اپنی اولاد کے لیے حسنِ عبادت کی دعا۔"
    }
  },
  {
    "id": "qd-6",
    "prophetName": "Hz. İbrahim ve Hz. İsmail",
    "surahAyah": "Bakara Suresi, 129",
    "title": {
      "tr": "Hayırlı bir peygamber gönderilmesi",
      "en": "Supplication for a Righteous Messenger",
      "ar": "سؤال الله رسولًا يعلّم ويزكّي",
      "de": "Bitte um einen Gesandten",
      "fr": "Demander l’envoi d’un messager",
      "es": "Petición de un mensajero",
      "ru": "Просьба о посланнике",
      "ur": "رسول بھیجنے کی دعا"
    },
    "arabicText": "رَبَّنَا وَابْعَثْ فِيهِمْ رَسُولًا مِّنْهُمْ يَتْلُو عَلَيْهِمْ آيَاتِكَ وَيُعَلِّمُهُمُ الْكِتَابَ وَالْحِكْمَةَ وَيُزَكِّيهِمْ ۚ إِنَّكَ أَنتَ الْعَزِيزُ الْحَكِيمُ",
    "transliteration": "Rabbenâ veb‘as fîhim resûlen minhüm yetlû aleyhim âyâtike ve yüallimühümü’l-kitâbe ve’l-hikmete ve yüzekkîhim; inneke ente’l-Azîzü’l-Hakîm.",
    "translation": {
      "tr": "Rabbimiz! Onlara kendi içlerinden, Senin ayetlerini okuyacak, kitabı ve hikmeti öğretecek, onları arındıracak bir peygamber gönder. Şüphesiz Sen mutlak güç ve hikmet sahibisin.",
      "en": "Our Lord, send them a messenger from among themselves to recite Your verses to them, teach them the Book and wisdom, and purify them. You are the Almighty, the Wise.",
      "ar": "ربّنا، أرسل فيهم رسولًا من قومهم يقرأ عليهم آياتك، ويعلّمهم الكتاب والحكمة ويطهّر نفوسهم. إنك القويّ الغالب الحكيم.",
      "de": "Unser Herr, sende ihnen einen Gesandten aus ihrer Mitte, der ihnen Deine Verse vorträgt, sie das Buch und die Weisheit lehrt und sie läutert. Du bist der Allmächtige, der Allweise.",
      "fr": "Seigneur, envoie parmi eux un messager issu des leurs qui leur récite Tes versets, leur enseigne le Livre et la sagesse et les purifie. Tu es le Tout-Puissant, le Sage.",
      "es": "Señor nuestro, envíales un mensajero de entre ellos que les recite tus aleyas, les enseñe el Libro y la sabiduría y los purifique. Tú eres el Poderoso, el Sabio.",
      "ru": "Господь наш, пошли к ним посланника из их числа, который будет читать им Твои аяты, учить их Писанию и мудрости и очищать их. Ты — Могущественный, Мудрый.",
      "ur": "اے ہمارے رب! ان میں انہی میں سے ایک رسول بھیج جو انہیں تیری آیات پڑھ کر سنائے، انہیں کتاب اور حکمت سکھائے اور انہیں پاک کرے۔ بے شک تو ہی غالب، حکمت والا ہے۔"
    },
    "lesson": {
      "tr": "Toplumların ilim, hikmet ve ahlakla aydınlanması için peygamberî talep.",
      "en": "A profound prayer for the moral and spiritual elevation of society.",
      "ar": "العلم والحكمة وتزكية النفس من مهام الرسول.",
      "de": "Lehre, Weisheit und Läuterung gehören zusammen.",
      "fr": "La transmission du savoir va de pair avec la purification de l’âme.",
      "es": "La enseñanza va unida a la purificación del alma.",
      "ru": "Обучение связано с очищением души.",
      "ur": "علم اور حکمت کے ساتھ تزکیۂ نفس بھی ضروری ہے۔"
    }
  },
  {
    "id": "qd-11",
    "prophetName": "Hz. İbrahim",
    "surahAyah": "Bakara Suresi, 260",
    "title": {
      "tr": "Kalbin huzura kavuşması için istek",
      "en": "Desire for Heartfelt Tranquility",
      "ar": "طلب طمأنينة القلب",
      "de": "Gewissheit für das Herz",
      "fr": "Pour apaiser le cœur",
      "es": "Serenidad para el corazón",
      "ru": "Спокойствие сердца",
      "ur": "دل کا اطمینان"
    },
    "arabicText": "رَبِّ أَرِنِي كَيْفَ تُحْييِ الْمَوْتَى",
    "transliteration": "Rabbi erinî keyfe tuhyi’l-mevtâ.",
    "translation": {
      "tr": "Rabbim! Ölüleri nasıl dirilttiğini bana göster.",
      "en": "My Lord, show me how You give life to the dead.",
      "ar": "ربّ، أرني كيف تعيد الموتى إلى الحياة.",
      "de": "Mein Herr, zeige mir, wie Du die Toten zum Leben erweckst.",
      "fr": "Seigneur, montre-moi comment Tu rends la vie aux morts.",
      "es": "Señor mío, muéstrame cómo das vida a los muertos.",
      "ru": "Господь мой, покажи мне, как Ты оживляешь мёртвых.",
      "ur": "میرے رب! مجھے دکھا کہ تو مردوں کو کیسے زندہ کرتا ہے۔"
    },
    "lesson": {
      "tr": "İmanda yakin derecesine ulaşmak ve kalbin sükûnet bulması arzusu.",
      "en": "Seeking absolute certainty and spiritual reassurance in faith.",
      "ar": "طلب إبراهيم أن يطمئنّ قلبه.",
      "de": "Abraham bat um Gewissheit für sein Herz.",
      "fr": "Abraham cherchait à rassurer son cœur.",
      "es": "Abraham buscaba tranquilidad para su corazón.",
      "ru": "Ибрахим хотел, чтобы его сердце успокоилось.",
      "ur": "حضرت ابراہیمؑ اپنے دل کا اطمینان چاہتے تھے۔"
    }
  },
  {
    "id": "qd-14",
    "prophetName": "Hz. Muhammed (S.A.V.)",
    "surahAyah": "Âl-i İmrân Suresi, 26",
    "title": {
      "tr": "Mülk, kudret ve rızık",
      "en": "Sovereignty, Power and Provision",
      "ar": "الله مالك الملك",
      "de": "Allah ist der Herr aller Herrschaft",
      "fr": "Allah, Maître de toute souveraineté",
      "es": "Alá, dueño de todo poder",
      "ru": "Аллах — Владыка всякой власти",
      "ur": "اللہ ہی بادشاہی کا مالک ہے"
    },
    "arabicText": "قُلِ اللَّهُمَّ مَالِكَ الْمُلْكِ تُؤْتِي الْمُلْكَ مَن تَشَاءُ وَتَنزِعُ الْمُلْكَ مِمَّن تَشَاءُ وَتُعِزُّ مَن تَشَاءُ وَتُذِلُّ مَن تَشَاءُ ۖ بِيَدِكَ الْخَيْرُ ۖ إِنَّكَ عَلَىٰ كُلِّ شَيْءٍ قَدِيرٌ",
    "transliteration": "Kulillâhümme mâlike’l-mülki tü’ti’l-mülke men teşâü ve tenziu’l-mülke mimmen teşâü ve tüizzü men teşâü ve tüzillü men teşâü; bi-yedike’l-hayr, inneke alâ külli şey’in kadîr.",
    "translation": {
      "tr": "De ki: Ey mülkün sahibi Allah’ım! Sen mülkü dilediğine verir, dilediğinden çekip alırsın; dilediğini aziz kılar, dilediğini zelil edersin. Bütün hayır Senin elindedir. Şüphesiz Sen her şeye gücü yetensin.",
      "en": "Say, “O Allah, Lord of all dominion, You grant authority to whom You will and take it away from whom You will. You honour whom You will and humble whom You will. All good is in Your hand. You have power over all things.”",
      "ar": "قل يا الله، يا مالك السلطان، تمنح الملك لمن تريد وتسلبه ممّن تريد، وتعزّ من تشاء وتذلّ من تشاء. بيدك الخير وأنت قادر على كل شيء.",
      "de": "Sprich: O Allah, Herr aller Herrschaft, Du gibst die Herrschaft, wem Du willst, und entziehst sie, wem Du willst. Du verleihst Ehre, wem Du willst, und erniedrigst, wen Du willst. In Deiner Hand liegt das Gute. Du hast Macht über alles.",
      "fr": "Dis « Ô Allah, Maître de toute souveraineté, Tu donnes le pouvoir à qui Tu veux et le retires à qui Tu veux. Tu honores qui Tu veux et abaisses qui Tu veux. Le bien est entre Tes mains. Tu as pouvoir sur toute chose. »",
      "es": "Di «Oh, Alá, dueño de toda soberanía, das el poder a quien quieres y se lo quitas a quien quieres. Honras a quien quieres y humillas a quien quieres. El bien está en tu mano. Tienes poder sobre todas las cosas».",
      "ru": "Скажи: «О Аллах, Владыка царства! Ты даруешь власть, кому пожелаешь, и отнимаешь её у кого пожелаешь. Ты возвеличиваешь, кого пожелаешь, и унижаешь, кого пожелаешь. В Твоей руке благо. Ты властен над всем».",
      "ur": "کہہ دیجیے، اے اللہ، بادشاہی کے مالک! تو جسے چاہے بادشاہی دے اور جس سے چاہے چھین لے۔ جسے چاہے عزت دے اور جسے چاہے ذلت دے۔ بھلائی تیرے ہاتھ میں ہے۔ بے شک تو ہر چیز پر قادر ہے۔"
    },
    "lesson": {
      "tr": "Her şeyin mutlak sahibinin Allah olduğunu idrak etme ve rızık genişliği duası.",
      "en": "Recognizing Allah as the ultimate controller of all power and wealth.",
      "ar": "السلطان والعزّة بيد الله.",
      "de": "Macht und Ehre liegen bei Allah.",
      "fr": "Pouvoir et honneur appartiennent à Allah.",
      "es": "El poder y el honor dependen de Alá.",
      "ru": "Власть и величие в руках Аллаха.",
      "ur": "اقتدار اور عزت اللہ کے ہاتھ میں ہیں۔"
    }
  },
  {
    "id": "qd-17",
    "prophetName": "Hz. Zekeriyya",
    "surahAyah": "Âl-i İmrân Suresi, 38",
    "title": {
      "tr": "Hayırlı evlat istemek",
      "en": "Supplication for Righteous Offspring",
      "ar": "طلب الذرية الطيّبة",
      "de": "Bitte um gute Nachkommen",
      "fr": "Demander une descendance vertueuse",
      "es": "Pedir una descendencia virtuosa",
      "ru": "Просьба о благом потомстве",
      "ur": "نیک اولاد کی دعا"
    },
    "arabicText": "رَبِّ هَبْ لِي مِنْ لَدُنْكَ ذُرِّيَّةً طَيِّبَةً ۖ إِنَّكَ سَمِيعُ الدُّعَاءِ",
    "transliteration": "Rabbi heb li min ledunke zurriyyeten tayyibeten, inneke semiud-dua.",
    "translation": {
      "tr": "Rabbim! Bana kendi katından temiz ve hayırlı bir nesil bağışla. Şüphesiz sen duaları işitensin.",
      "en": "My Lord, grant me from Yourself a good offspring. Indeed, You are the Hearer of supplication.",
      "ar": "ربّ، تفضّل عليّ من عندك بنسل صالح، فإنك تسمع الدعاء.",
      "de": "Mein Herr, schenke mir von Dir aus rechtschaffene Nachkommen. Du hörst die Bittgebete.",
      "fr": "Seigneur, accorde-moi de Ta part une descendance vertueuse. Tu entends les invocations.",
      "es": "Señor mío, concédeme de tu parte una descendencia buena. Tú escuchas las súplicas.",
      "ru": "Господь мой, даруй мне от Себя благое потомство. Поистине, Ты слышишь мольбу.",
      "ur": "میرے رب! مجھے اپنے پاس سے پاکیزہ اولاد عطا فرما۔ بے شک تو دعا سننے والا ہے۔"
    },
    "lesson": {
      "tr": "Çocuk sahibi olmak isteyenlerin dillerinden düşürmemesi gereken saf dua.",
      "en": "The touching supplication for pure and blessed children.",
      "ar": "رجاء الولد الصالح.",
      "de": "Hoffnung auf gute Kinder.",
      "fr": "L’espoir d’avoir des enfants vertueux.",
      "es": "La esperanza de tener hijos virtuosos.",
      "ru": "Надежда на праведных детей.",
      "ur": "نیک اولاد کی امید۔"
    }
  },
  {
    "id": "qd-23",
    "prophetName": "Hz. Âdem ve Hz. Havva",
    "surahAyah": "A'râf Suresi, 23",
    "title": {
      "tr": "Hz. Âdem ve Hz. Havva'nın tövbesi",
      "en": "Repentance of Adam and Eve",
      "ar": "توبة آدم وحوّاء",
      "de": "Die Reue von Adam und Eva",
      "fr": "Le repentir d’Adam et Ève",
      "es": "El arrepentimiento de Adán y Eva",
      "ru": "Покаяние Адама и Хаввы",
      "ur": "آدمؑ اور حواؑ کی توبہ"
    },
    "arabicText": "رَبَّنَا ظَلَمْنَا أَنفُسَنَا وَإِن لَّمْ تَغْفِرْ لَنَا وَتَرْحَمْنَا لَنَكُونَنَّ مِنَ الْخَاسِرِينَ",
    "transliteration": "Rabbena zalamna enfusena ve in lem tagfir lena ve terhamna lenekunenne minel-hasirin.",
    "translation": {
      "tr": "Ey Rabbimiz! Kendimize zulmettik. Eğer bizi bağışlamaz ve bize merhamet etmezsen, mutlaka hüsrana uğrayanlardan oluruz.",
      "en": "Our Lord, we have wronged ourselves, and if You do not forgive us and have mercy upon us, we will surely be among the losers.",
      "ar": "ربّنا، أسأنا إلى أنفسنا، وإن لم تغفر لنا وترحمنا فسنكون من الخاسرين.",
      "de": "Unser Herr, wir haben uns selbst Unrecht getan. Wenn Du uns nicht vergibst und Dich unser erbarmst, gehören wir gewiss zu den Verlierern.",
      "fr": "Seigneur, nous avons été injustes envers nous-mêmes. Si Tu ne nous pardonnes pas et ne nous fais pas miséricorde, nous serons assurément parmi les perdants.",
      "es": "Señor nuestro, hemos sido injustos con nosotros mismos. Si no nos perdonas y no tienes misericordia de nosotros, estaremos entre los perdedores.",
      "ru": "Господь наш, мы поступили несправедливо к самим себе. Если Ты не простишь и не помилуешь нас, мы непременно окажемся среди потерпевших убыток.",
      "ur": "اے ہمارے رب! ہم نے اپنی جانوں پر ظلم کیا۔ اگر تو نے ہمیں نہ بخشا اور ہم پر رحم نہ فرمایا تو ہم ضرور نقصان اٹھانے والوں میں ہوں گے۔"
    },
    "lesson": {
      "tr": "İnsanlık tarihinin ilk tövbesi; hatayı itiraf edip rahmete sığınmanın en asil örneği.",
      "en": "The foundational repentance of humanity, teaching humility and confession.",
      "ar": "التوبة تبدأ بالاعتراف بالخطأ.",
      "de": "Umkehr beginnt mit dem Eingeständnis des Fehlers.",
      "fr": "Le repentir commence par l’aveu de la faute.",
      "es": "Arrepentirse empieza por reconocer la falta.",
      "ru": "Покаяние начинается с признания своей ошибки.",
      "ur": "توبہ کی ابتدا اپنی غلطی تسلیم کرنے سے ہوتی ہے۔"
    }
  },
  {
    "id": "qd-25",
    "prophetName": "Hz. Musa ve Hz. Harun",
    "surahAyah": "A'râf Suresi, 151",
    "title": {
      "tr": "Kardeşler için bağışlanma",
      "en": "Forgiveness for Brethren",
      "ar": "المغفرة لي ولأخي",
      "de": "Vergebung für mich und meinen Bruder",
      "fr": "Pardon pour mon frère et moi",
      "es": "Perdón para mi hermano y para mí",
      "ru": "Прощение для меня и моего брата",
      "ur": "اپنے اور بھائی کے لیے مغفرت"
    },
    "arabicText": "رَبِّ اغْفِرْ لِي وَلِأَخِي وَأَدْخِلْنَا فِي رَحْمَتِكَ ۖ وَأَنتَ أَرْحَمُ الرَّاحِمِينَ",
    "transliteration": "Rabbi-gfir li ve li-ahi ve edhilna fi rahmetike ve ente erhamur-rahimin.",
    "translation": {
      "tr": "Rabbim! Beni ve kardeşimi bağışla. Bizi rahmetinin içine al. Sen merhamet edenlerin en merhametlisisin.",
      "en": "My Lord, forgive me and my brother and admit us into Your mercy, and You are the most merciful of the merciful.",
      "ar": "ربّ، اغفر لي ولأخي واشملنا برحمتك، فأنت أرحم من يرحم.",
      "de": "Mein Herr, vergib mir und meinem Bruder und schließe uns in Deine Barmherzigkeit ein. Du bist der Barmherzigste der Barmherzigen.",
      "fr": "Seigneur, accorde Ton pardon à mon frère et à moi, et enveloppe-nous de Ta miséricorde. Tu es le plus miséricordieux de ceux qui font miséricorde.",
      "es": "Señor mío, perdónanos a mí y a mi hermano y acógenos en tu misericordia. Tú eres el más misericordioso de los misericordiosos.",
      "ru": "Господь мой, прости меня и моего брата и осени нас Своей милостью. Ты — Милосерднейший из милосердных.",
      "ur": "میرے رب! مجھے اور میرے بھائی کو بخش دے اور ہمیں اپنی رحمت میں داخل فرما۔ تو سب سے بڑھ کر رحم فرمانے والا ہے۔"
    },
    "lesson": {
      "tr": "Kardeşlik bağı ve akrabalar için rahmet ve mağfiret dileme.",
      "en": "A compassionate prayer for the forgiveness and mercy of siblings.",
      "ar": "الدعاء للنفس وللأخ معًا.",
      "de": "Für sich und den Bruder um Vergebung bitten.",
      "fr": "Associer son frère à sa demande de pardon.",
      "es": "Pedir perdón también por el hermano.",
      "ru": "Просить прощения и для себя, и для брата.",
      "ur": "اپنی دعا میں بھائی کو بھی یاد رکھنا۔"
    }
  },
  {
    "id": "qd-26",
    "prophetName": "Hz. Musa",
    "surahAyah": "A'râf Suresi, 155-156",
    "title": {
      "tr": "Dünya ve ahirette iyilik",
      "en": "Goodness in This World and Hereafter",
      "ar": "حسنة الدنيا والآخرة",
      "de": "Gutes in beiden Welten",
      "fr": "Le bien ici-bas et dans l’au-delà",
      "es": "El bien en ambas vidas",
      "ru": "Благо в обоих мирах",
      "ur": "دنیا اور آخرت کی بھلائی"
    },
    "arabicText": "أَنتَ وَلِيُّنَا فَاغْفِرْ لَنَا وَارْحَمْنَا ۖ وَأَنتَ خَيْرُ الْغَافِرِينَ • وَاكْتُبْ لَنَا فِي هَٰذِهِ الدُّنْيَا حَسَنَةً وَفِي الْآخِرَةِ",
    "transliteration": "Ente veliyyüna fagfir lena verhamna ve ente hayrul-gafirin. Vektub lena fi hazihid-dunya haseneten ve fil-ahireh.",
    "translation": {
      "tr": "Sen bizim koruyucumuzsun. Bizi bağışla ve bize merhamet et. Sen bağışlayanların en hayırlısısın. Bize bu dünyada da ahirette de iyilik yaz.",
      "en": "You are our protector, so forgive us and have mercy upon us; and You are the best of forgivers. And decree for us in this world [that which is] good and in the Hereafter.",
      "ar": "أنت ناصرنا، فاغفر لنا وارحمنا وأنت خير من يغفر. واكتب لنا خيرًا في الدنيا وفي الآخرة.",
      "de": "Du bist unser Beschützer. Vergib uns und erbarme Dich unser. Du bist der Beste der Vergebenden. Bestimme für uns Gutes in dieser Welt und im Jenseits.",
      "fr": "Tu es notre Protecteur. Pardonne-nous et fais-nous miséricorde. Tu es le meilleur de ceux qui pardonnent. Destine-nous le bien en ce monde et dans l’au-delà.",
      "es": "Tú eres nuestro Protector. Perdónanos y ten misericordia de nosotros. Eres el mejor de quienes perdonan. Decrétanos el bien en esta vida y en la otra.",
      "ru": "Ты наш Покровитель. Прости и помилуй нас. Ты лучше всех прощаешь. Предопредели нам благо в этом мире и в будущей жизни.",
      "ur": "تو ہمارا کارساز ہے۔ ہمیں بخش دے اور ہم پر رحم فرما۔ تو سب سے بہتر بخشنے والا ہے۔ ہمارے لیے اس دنیا میں بھی بھلائی لکھ دے اور آخرت میں بھی۔"
    },
    "lesson": {
      "tr": "İlahi koruma altında iki cihan saadeti isteme.",
      "en": "A comprehensive supplication for divine guardianship and eternal success.",
      "ar": "طلب الخير في الدارين مع المغفرة.",
      "de": "Vergebung und Gutes in beiden Welten erbitten.",
      "fr": "Demander le pardon et le bien dans les deux vies.",
      "es": "Pedir perdón y bienestar en ambas vidas.",
      "ru": "Просьба о прощении и благе в обоих мирах.",
      "ur": "مغفرت کے ساتھ دونوں جہانوں کی بھلائی مانگنا۔"
    }
  },
  {
    "id": "qd-28",
    "prophetName": "Hz. Nuh",
    "surahAyah": "Hûd Suresi, 47",
    "title": {
      "tr": "Bilmediğimiz şeyleri istemekten korunmak",
      "en": "Protection from Asking Without Knowledge",
      "ar": "الاستعاذة من السؤال بغير علم",
      "de": "Nichts ohne Wissen erbitten",
      "fr": "Ne pas demander sans savoir",
      "es": "No pedir sin conocimiento",
      "ru": "Защита от просьб без знания",
      "ur": "بے علمی میں سوال کرنے سے پناہ"
    },
    "arabicText": "رَبِّ إِنِّي أَعُوذُ بِكَ أَنْ أَسْأَلَكَ مَا لَيْسَ لِي بِهِ عِلْمٌ ۖ وَإِلَّا تَغْفِرْ لِي وَتَرْحَمْنِي أَكُن مِّنَ الْخَاسِرِينَ",
    "transliteration": "Rabbi inni euzu bike en es’aleke ma leyse li bihi ilm. Ve illa tagfir li ve terhamni ekün minel-hasirin.",
    "translation": {
      "tr": "Rabbim! Hakkında bilgim olmayan bir şeyi senden istemekten sana sığınırım. Eğer beni bağışlamaz ve bana merhamet etmezsen kaybedenlerden olurum.",
      "en": "My Lord, I seek refuge in You from asking that of which I have no knowledge. And unless You forgive me and have mercy upon me, I will be among the losers.",
      "ar": "ربّ، أستجير بك من أن أطلب منك ما لا علم لي به. وإن لم تغفر لي وترحمني أكن من الخاسرين.",
      "de": "Mein Herr, bei Dir suche ich Zuflucht davor, Dich um etwas zu bitten, wovon ich nichts weiß. Wenn Du mir nicht vergibst und Dich meiner erbarmst, gehöre ich zu den Verlierern.",
      "fr": "Seigneur, je cherche refuge auprès de Toi pour ne pas Te demander ce dont je n’ai aucune connaissance. Si Tu ne me pardonnes pas et ne me fais pas miséricorde, je serai parmi les perdants.",
      "es": "Señor mío, me refugio en ti para no pedirte aquello que desconozco. Si no me perdonas y no tienes misericordia de mí, estaré entre los perdedores.",
      "ru": "Господь мой, прибегаю к Твоей защите, чтобы не просить Тебя о том, чего я не знаю. Если Ты не простишь и не помилуешь меня, я окажусь среди потерпевших убыток.",
      "ur": "میرے رب! میں اس بات سے تیری پناہ مانگتا ہوں کہ تجھ سے وہ چیز مانگوں جس کا مجھے علم نہیں۔ اگر تو نے مجھے نہ بخشا اور مجھ پر رحم نہ فرمایا تو میں نقصان اٹھانے والوں میں ہوں گا۔"
    },
    "lesson": {
      "tr": "Gaybı ve kaderi sorgulamaktan kaçınarak tam teslimiyet gösterme.",
      "en": "An expression of profound humility and submission to divine wisdom.",
      "ar": "معرفة حدود العلم عند الدعاء.",
      "de": "Beim Bitten die Grenzen des eigenen Wissens erkennen.",
      "fr": "Reconnaître les limites de son savoir en priant.",
      "es": "Reconocer los límites de lo que sabemos al suplicar.",
      "ru": "В мольбе важно сознавать границы своего знания.",
      "ur": "دعا کرتے وقت اپنے علم کی حد کو پہچاننا۔"
    }
  },
  {
    "id": "qd-29",
    "prophetName": "Hz. Yusuf",
    "surahAyah": "Yûsuf Suresi, 33",
    "title": {
      "tr": "Günahlardan korunmak",
      "en": "Protection from Sins",
      "ar": "الثبات أمام الفتنة",
      "de": "Der Versuchung widerstehen",
      "fr": "Résister à la tentation",
      "es": "Resistir la tentación",
      "ru": "Стойкость перед искушением",
      "ur": "آزمائش میں ثابت قدمی"
    },
    "arabicText": "رَبِّ السِّجْنُ أَحَبُّ إِلَيَّ مِمَّا يَدْعُونَنِي إِلَيْهِ",
    "transliteration": "Rabbi’s-sicnü ehabbü ileyye mimmâ yed‘ûnenî ileyh.",
    "translation": {
      "tr": "Rabbim! Zindan, onların beni çağırdıkları şeyden bana daha sevimlidir.",
      "en": "My Lord, prison is more to my liking than that to which they invite me.",
      "ar": "ربّ، السجن أحبّ إليّ من فعل ما يدعونني إليه.",
      "de": "Mein Herr, das Gefängnis ist mir lieber als das, wozu sie mich auffordern.",
      "fr": "Seigneur, la prison m’est préférable à ce qu’elles me proposent.",
      "es": "Señor mío, prefiero la cárcel a lo que ellas me invitan a hacer.",
      "ru": "Господь мой, тюрьма мне милее того, к чему они меня зовут.",
      "ur": "میرے رب! جس کام کی طرف یہ عورتیں مجھے بلاتی ہیں اس سے قید خانہ مجھے زیادہ پسند ہے۔"
    },
    "lesson": {
      "tr": "Haramlar ve iffetsizlik karşısında zindanı bile tercih eden irade.",
      "en": "Choosing hardship over moral compromise and sin.",
      "ar": "فضّل يوسف السجن على المعصية.",
      "de": "Josef zog das Gefängnis der Sünde vor.",
      "fr": "Joseph a préféré la prison au péché.",
      "es": "José prefirió la prisión al pecado.",
      "ru": "Юсуф предпочёл темницу греху.",
      "ur": "حضرت یوسفؑ نے گناہ پر قید کو ترجیح دی۔"
    }
  },
  {
    "id": "qd-30",
    "prophetName": "Hz. Yusuf",
    "surahAyah": "Yûsuf Suresi, 101",
    "title": {
      "tr": "Nimetlere şükretmek ve imanla ölmek",
      "en": "Gratitude for Blessings and Dying in Faith",
      "ar": "الوفاة على الإسلام واللحاق بالصالحين",
      "de": "Im Glauben sterben und zu den Rechtschaffenen gehören",
      "fr": "Mourir dans la foi et rejoindre les justes",
      "es": "Morir en la fe y reunirse con los justos",
      "ru": "Умереть в вере и присоединиться к праведникам",
      "ur": "اسلام پر وفات اور نیک لوگوں کا ساتھ"
    },
    "arabicText": "فَاطِرَ السَّمَاوَاتِ وَالْأَرْضِ أَنتَ وَلِيِّي فِي الدُّنْيَا وَالْآخِرَةِ ۖ تَوَفَّنِي مُسْلِمًا وَأَلْحِقْنِي بِالصَّالِحِينَ",
    "transliteration": "Fâtıra’s-semâvâti ve’l-ardı ente veliyyî fi’d-dünyâ ve’l-âhireti teveffenî müslimen ve elhıknî bi’s-sâlihîn.",
    "translation": {
      "tr": "Ey göklerin ve yerin yaratıcısı! Dünyada da ahirette de benim koruyucum Sensin. Canımı Müslüman olarak al ve beni salih kulların arasına kat.",
      "en": "Creator of the heavens and earth, You are my protector in this world and the Hereafter. Cause me to die a Muslim and join me with the righteous.",
      "ar": "يا خالق السماوات والأرض، أنت ناصري في الدنيا والآخرة. اقبض روحي وأنا مسلم واجمعني بالصالحين.",
      "de": "Schöpfer der Himmel und der Erde, Du bist mein Beschützer in dieser Welt und im Jenseits. Lass mich als Muslim sterben und vereine mich mit den Rechtschaffenen.",
      "fr": "Créateur des cieux et de la terre, Tu es mon Protecteur ici-bas et dans l’au-delà. Fais-moi mourir en musulman et joins-moi aux justes.",
      "es": "Creador de los cielos y de la tierra, tú eres mi Protector en esta vida y en la otra. Haz que muera como musulmán y reúneme con los justos.",
      "ru": "Творец небес и земли, Ты мой Покровитель в этом мире и в будущей жизни. Упокой меня мусульманином и присоедини меня к праведникам.",
      "ur": "اے آسمانوں اور زمین کے پیدا کرنے والے! دنیا اور آخرت میں تو ہی میرا کارساز ہے۔ مجھے اسلام کی حالت میں وفات دے اور نیک بندوں میں شامل فرما۔"
    },
    "lesson": {
      "tr": "Hayatın sonunda imanla gitmeyi ve salihlere katılmayı dileyen en asil dua.",
      "en": "The ultimate aspiration for a faithful conclusion and union with the righteous.",
      "ar": "رجاء حسن الخاتمة ورفقة الصالحين.",
      "de": "Hoffnung auf ein gutes Ende und rechtschaffene Gefährten.",
      "fr": "Espérer une bonne fin et la compagnie des justes.",
      "es": "Esperanza de un buen final junto a los justos.",
      "ru": "Надежда на благой конец и общество праведников.",
      "ur": "اچھے خاتمے اور صالحین کی رفاقت کی امید۔"
    }
  },
  {
    "id": "qd-31",
    "prophetName": "Hz. İbrahim",
    "surahAyah": "İbrâhim Suresi, 40-41",
    "title": {
      "tr": "Namaz, aile ve bağışlanma",
      "en": "Prayer, Family and Forgiveness",
      "ar": "إقامة الصلاة والمغفرة للوالدين والمؤمنين",
      "de": "Gebet und Vergebung für die Familie und die Gläubigen",
      "fr": "Prière et pardon pour la famille et les croyants",
      "es": "Oración y perdón para la familia y los creyentes",
      "ru": "Намаз и прощение для семьи и верующих",
      "ur": "نماز کی پابندی اور والدین و اہلِ ایمان کی مغفرت"
    },
    "arabicText": "رَبِّ اجْعَلْنِي مُقِيمَ الصَّلَاةِ وَمِن ذُرِّيَّتِي ۚ رَبَّنَا وَتَقَبَّلْ دُعَاءِ • رَبَّنَا اغْفِرْ لِي وَلِوَالِدَيَّ وَلِلْمُؤْمِنِينَ يَوْمَ يَقُومُ الْحِسَابُ",
    "transliteration": "Rabbic‘alnî mukîme’s-salâti ve min zürriyyetî, Rabbenâ ve tekabbel duâ. Rabbenağfir lî ve li-vâlideyye ve li’l-mü’minîne yevme yekûmü’l-hisâb.",
    "translation": {
      "tr": "Rabbim! Beni ve soyumdan gelecek kimseleri namazı dosdoğru kılanlardan eyle. Rabbimiz! Duamı kabul et. Rabbimiz! Hesap günü beni, anne babamı ve müminleri bağışla.",
      "en": "My Lord, make me one who keeps up prayer, and let there be those among my descendants who do so. Our Lord, accept my prayer. Our Lord, forgive me, my parents and the believers on the Day of Reckoning.",
      "ar": "ربّ، وفّقني لإقامة الصلاة واجعل من ذرّيتي من يقيمها. ربّنا اقبل دعائي. ربّنا اغفر لي ولوالديّ وللمؤمنين يوم الحساب.",
      "de": "Mein Herr, lass mich und Menschen aus meiner Nachkommenschaft das Gebet verrichten. Unser Herr, nimm mein Bittgebet an. Unser Herr, vergib mir, meinen Eltern und den Gläubigen am Tag der Abrechnung.",
      "fr": "Seigneur, fais que j’accomplisse la prière, ainsi que certains de mes descendants. Notre Seigneur, accueille ma demande. Notre Seigneur, pardonne-moi, à mes parents et aux croyants le jour des comptes.",
      "es": "Señor mío, haz que cumpla con la oración y que también la cumplan algunos de mis descendientes. Señor nuestro, acepta mi súplica. Señor nuestro, perdóname a mí, a mis padres y a los creyentes el Día de las Cuentas.",
      "ru": "Господь мой, сделай меня и часть моих потомков совершающими намаз. Господь наш, прими мою мольбу. Господь наш, прости меня, моих родителей и верующих в День расчёта.",
      "ur": "میرے رب! مجھے نماز قائم کرنے والا بنا اور میری اولاد میں سے بھی۔ اے ہمارے رب! میری دعا قبول فرما۔ اے ہمارے رب! حساب کے دن مجھے، میرے والدین کو اور ایمان والوں کو بخش دے۔"
    },
    "lesson": {
      "tr": "Neslin namaza bağlılığı ve aile boyu mağfiret duası.",
      "en": "A profound prayer ensuring prayer continuity in family lineage.",
      "ar": "دعاء للأجيال القادمة وللوالدين وللمؤمنين.",
      "de": "Das Gebet verbindet Eltern, Nachkommen und Gläubige.",
      "fr": "Cette prière réunit parents, descendants et croyants.",
      "es": "La súplica incluye a padres, descendientes y creyentes.",
      "ru": "Мольба объединяет родителей, потомков и верующих.",
      "ur": "اولاد، والدین اور اہلِ ایمان کو دعا میں شامل کرنا۔"
    }
  },
  {
    "id": "qd-33",
    "prophetName": "Hz. Muhammed (S.A.V.)",
    "surahAyah": "İsrâ Suresi, 80",
    "title": {
      "tr": "Yeni işlere hayırla başlamak ve yardım",
      "en": "Starting New Endeavors with Truth",
      "ar": "صدق المدخل والمخرج وطلب العون",
      "de": "Aufrichtigkeit und Beistand bei jedem Schritt",
      "fr": "Sincérité et soutien à chaque étape",
      "es": "Rectitud y apoyo en cada etapa",
      "ru": "Искренность и поддержка на каждом шагу",
      "ur": "سچائی کے ساتھ داخل ہونا اور نکلنا"
    },
    "arabicText": "رَّبِّ أَدْخِلْنِي مُدْخَلَ صِدْقٍ وَأَخْرِجْنِي مُخْرَجَ صِدْقٍ وَاجْعَلْ لِي مِنْ لَدُنْكَ سُلْطَانًا نَّصِيرًا",
    "transliteration": "Rabbi edhılnî müdhale sıdkın ve ahricnî muhrace sıdkın vec‘al lî min ledünke sultânen nasîrâ.",
    "translation": {
      "tr": "Rabbim! Beni doğrulukla girdir ve doğrulukla çıkar. Bana kendi katından yardımcı bir güç ver.",
      "en": "My Lord, let me enter in truth and leave in truth, and grant me from Yourself authority that will help me.",
      "ar": "ربّ، اجعل دخولي وخروجي على الصدق، وامنحني من عندك قوّة تنصرني.",
      "de": "Mein Herr, lass mich in Aufrichtigkeit eintreten und in Aufrichtigkeit hinausgehen. Schenke mir von Dir aus eine Macht, die mir beisteht.",
      "fr": "Seigneur, fais-moi entrer et sortir en toute sincérité. Accorde-moi de Ta part une autorité qui me soutienne.",
      "es": "Señor mío, hazme entrar con rectitud y salir con rectitud y concédeme de tu parte un poder que me respalde.",
      "ru": "Господь мой, пусть мой вход будет правдивым и мой выход правдивым. Даруй мне от Себя силу, которая поддержит меня.",
      "ur": "میرے رب! مجھے سچائی کے ساتھ داخل فرما اور سچائی کے ساتھ نکال اور اپنی طرف سے مجھے مدد دینے والی قوت عطا فرما۔"
    },
    "lesson": {
      "tr": "Yeni bir işe, yolculuğa veya makama başlarken dürüstlük ve başarı duası.",
      "en": "A prophetic prayer for integrity and success in new transitions.",
      "ar": "طلب الصدق والعون عند تغيّر الأحوال.",
      "de": "Um Aufrichtigkeit bei Veränderungen bitten.",
      "fr": "Demander droiture et soutien dans les transitions.",
      "es": "Pedir integridad y apoyo ante los cambios.",
      "ru": "Просьба о честности и поддержке во время перемен.",
      "ur": "بدلتے حالات میں سچائی اور مدد کی دعا۔"
    }
  },
  {
    "id": "qd-35",
    "prophetName": "Hz. Zekeriyya",
    "surahAyah": "Meryem Suresi, 4-5",
    "title": {
      "tr": "İmkânsız görünen bir dileğin gerçekleşmesi",
      "en": "Fulfillment of Seemingly Impossible Wishes",
      "ar": "رجاء الوارث عند الكبر",
      "de": "Hoffnung auf einen Erben im Alter",
      "fr": "Espérer un héritier dans la vieillesse",
      "es": "Esperar un heredero en la vejez",
      "ru": "Надежда на наследника в старости",
      "ur": "بڑھاپے میں وارث کی امید"
    },
    "arabicText": "رَبِّ إِنِّي وَهَنَ الْعَظْمُ مِنِّي وَاشْتَعَلَ الرَّأْسُ شَيْبًا وَلَمْ أَكُن بِدُعَائِكَ رَبِّ شَقِيًّا • فَهَبْ لِي مِنْ لَدُنْكَ وَلِيًّا",
    "transliteration": "Rabbi innî vehene’l-azmu minnî veşteale’r-ra’sü şeyben ve lem ekün bi-duâike Rabbi şakiyyâ. Fe-heb lî min ledünke veliyyâ.",
    "translation": {
      "tr": "Rabbim! Kemiklerim zayıfladı, saçlarım ağardı. Sana dua etmekle hiçbir zaman mahrum kalmadım. Bana kendi katından bir varis (evlat) bağışla.",
      "en": "My Lord, my bones have grown weak and my hair has turned white. I have never been disappointed in calling on You, my Lord. Grant me an heir from Yourself.",
      "ar": "ربّ، ضعفت عظامي وعمّ الشيب رأسي، ولم أُحرم قطّ خير دعائي لك يا ربّ. فامنحني من عندك وارثًا.",
      "de": "Mein Herr, meine Knochen sind schwach geworden und mein Haar ist ganz weiß. Noch nie, mein Herr, war ich unglücklich, wenn ich Dich anrief. Schenke mir von Dir aus einen Erben.",
      "fr": "Seigneur, mes os ont faibli et mes cheveux ont blanchi. Jamais, Seigneur, je n’ai été déçu en T’invoquant. Accorde-moi donc de Ta part un héritier.",
      "es": "Señor mío, mis huesos se han debilitado y mi cabeza se ha cubierto de canas. Nunca, Señor mío, me he sentido defraudado al invocarte. Concédeme de tu parte un heredero.",
      "ru": "Господь мой, кости мои ослабели, и голова покрылась сединой. Господь мой, я никогда не был разочарован, взывая к Тебе. Даруй же мне от Себя наследника.",
      "ur": "میرے رب! میری ہڈیاں کمزور ہو گئیں اور سر کے بال سفید ہو گئے۔ میرے رب! تجھ سے دعا کرکے میں کبھی محروم نہیں رہا۔ مجھے اپنے پاس سے ایک وارث عطا فرما۔"
    },
    "lesson": {
      "tr": "Yaşlılık veya imkansızlıklar içinde bile Allah'ın rahmetinden asla ümit kesmeme.",
      "en": "Unwavering trust and hope in Allah against all odds.",
      "ar": "من دعاء زكريا الذي لم ييأس مع تقدّم السنّ.",
      "de": "Zacharias blieb auch im Alter voller Hoffnung.",
      "fr": "Zacharie a gardé espoir malgré son grand âge.",
      "es": "Zacarías conservó la esperanza en la vejez.",
      "ru": "Закария не терял надежды даже в старости.",
      "ur": "حضرت زکریاؑ نے بڑھاپے میں بھی امید قائم رکھی۔"
    }
  },
  {
    "id": "qd-36",
    "prophetName": "Hz. Musa",
    "surahAyah": "Tâhâ Suresi, 25-28",
    "title": {
      "tr": "İşlerin kolaylaşması ve fesahat",
      "en": "Ease of Affairs and Eloquence",
      "ar": "تيسير الأمر ووضوح الكلام",
      "de": "Erleichterung und verständliche Worte",
      "fr": "Facilité dans la tâche et clarté de parole",
      "es": "Facilidad en la tarea y claridad al hablar",
      "ru": "Облегчение дела и ясность речи",
      "ur": "کام میں آسانی اور صاف گفتگو"
    },
    "arabicText": "رَبِّ اشْرَحْ لِي صَدْرِي • وَيَسِّرْ لِي أَمْرِي • وَاحْلُلْ عُقْدَةً مِنْ لِسَانِي • يَفْقَهُوا قَوْلِي",
    "transliteration": "Rabbişrah lî sadrî. Ve yessir lî emrî. Vahlül ukdeten min lisânî. Yefkahû kavlî.",
    "translation": {
      "tr": "Rabbim! Göğsümü aç, genişlet. İşimi bana kolaylaştır. Dilimdeki düğümü çöz ki sözümü iyi anlasınlar.",
      "en": "My Lord, open my heart, make my task easy for me and untie the knot in my tongue so that they may understand what I say.",
      "ar": "ربّ، وسّع صدري، وسهّل مهمّتي، وأزل ما يعوق لساني ليفهموا كلامي.",
      "de": "Mein Herr, weite mir die Brust, erleichtere mir meine Aufgabe und löse den Knoten meiner Zunge, damit sie meine Worte verstehen.",
      "fr": "Seigneur, ouvre-moi la poitrine, facilite-moi ma tâche et dénoue ma langue pour qu’ils comprennent mes paroles.",
      "es": "Señor mío, ensancha mi pecho, facilita mi tarea y desata el nudo de mi lengua para que entiendan mis palabras.",
      "ru": "Господь мой, раскрой мою грудь, облегчи моё дело и развяжи узел на моём языке, чтобы они поняли мою речь.",
      "ur": "میرے رب! میرا سینہ کھول دے، میرا کام آسان فرما اور میری زبان کی گرہ کھول دے تاکہ وہ میری بات سمجھ سکیں۔"
    },
    "lesson": {
      "tr": "Sunum, mülakat, sınav ve zor konuşmalar öncesi heyecanı gideren dua.",
      "en": "The classic prayer for calm nerves, confidence, and eloquent expression.",
      "ar": "طلب موسى أن يفهم الناس كلامه.",
      "de": "Mose bat darum, verstanden zu werden.",
      "fr": "Moïse demande à être compris.",
      "es": "Moisés pidió que comprendieran sus palabras.",
      "ru": "Муса просил, чтобы люди поняли его слова.",
      "ur": "حضرت موسیٰؑ نے دعا کی کہ لوگ ان کی بات سمجھیں۔"
    }
  },
  {
    "id": "qd-37",
    "prophetName": "Hz. Muhammed (S.A.V.)",
    "surahAyah": "Tâhâ Suresi, 114",
    "title": {
      "tr": "İlim ve bilgi duası",
      "en": "Prayer for Knowledge",
      "ar": "طلب المزيد من العلم",
      "de": "Bitte um mehr Wissen",
      "fr": "Demander davantage de savoir",
      "es": "Pedir más conocimiento",
      "ru": "Просьба о приумножении знаний",
      "ur": "علم میں اضافے کی دعا"
    },
    "arabicText": "رَّبِّ زِدْنِي عِلْمًا",
    "transliteration": "Rabbi zidni ilma.",
    "translation": {
      "tr": "Rabbim! İlmimi artır.",
      "en": "My Lord, increase me in knowledge.",
      "ar": "ربّ، امنحني علمًا أكثر.",
      "de": "Mein Herr, mehre mein Wissen.",
      "fr": "Seigneur, augmente mon savoir.",
      "es": "Señor mío, aumenta mi conocimiento.",
      "ru": "Господь мой, приумножь мои знания.",
      "ur": "میرے رب! میرے علم میں اضافہ فرما۔"
    },
    "lesson": {
      "tr": "Kur'an'da doğrudan emredilen, ömür boyu öğrenme şiarı.",
      "en": "The eternal divine command to continuously seek and expand knowledge.",
      "ar": "التعلّم لا ينتهي.",
      "de": "Das Lernen hört nie auf.",
      "fr": "On peut toujours apprendre.",
      "es": "Siempre podemos aprender.",
      "ru": "Учиться можно всю жизнь.",
      "ur": "سیکھنے کا سفر جاری رہتا ہے۔"
    }
  },
  {
    "id": "qd-38",
    "prophetName": "Hz. Eyyüb",
    "surahAyah": "Enbiyâ Suresi, 83",
    "title": {
      "tr": "Sağlık ve şifa duası",
      "en": "Health and Healing Prayer",
      "ar": "مناجاة أيوب عند الضرّ",
      "de": "Hiobs Bitte im Leid",
      "fr": "La prière de Job dans la souffrance",
      "es": "La súplica de Job en el sufrimiento",
      "ru": "Мольба Айюба в страдании",
      "ur": "تکلیف میں حضرت ایوبؑ کی دعا"
    },
    "arabicText": "أَنِّي مَسَّنِيَ الضُّرُّ وَأَنتَ أَرْحَمُ الرَّاحِمِينَ",
    "transliteration": "Ennî messeniye’d-durru ve ente erhamü’r-râhimîn.",
    "translation": {
      "tr": "Rabbim! Bana gerçekten sıkıntı dokundu. Sen merhamet edenlerin en merhametlisisin.",
      "en": "Indeed, adversity has touched me, and You are the most merciful of the merciful.",
      "ar": "أصابني البلاء وأنت أرحم من يرحم.",
      "de": "Mich hat Leid getroffen, und Du bist der Barmherzigste der Barmherzigen.",
      "fr": "Le mal m’a touché, et Tu es le plus miséricordieux de ceux qui font miséricorde.",
      "es": "La aflicción me ha alcanzado y tú eres el más misericordioso de los misericordiosos.",
      "ru": "Меня постигла беда, а Ты — Милосерднейший из милосердных.",
      "ur": "مجھے تکلیف پہنچی ہے اور تو سب سے بڑھ کر رحم فرمانے والا ہے۔"
    },
    "lesson": {
      "tr": "Hastalıklar ve ağır imtihanlar anında Hz. Eyyüb'ün sabır ve şifa duası.",
      "en": "The poignant invocation of patience and healing by Prophet Job.",
      "ar": "عرض أيوب ألمه على الله راجيًا رحمته.",
      "de": "Hiob vertraute Allah seinen Schmerz an.",
      "fr": "Job confie sa douleur à Allah.",
      "es": "Job confía su dolor a Alá.",
      "ru": "Айюб поведал Аллаху о своей боли.",
      "ur": "حضرت ایوبؑ نے اللہ کے حضور اپنا درد بیان کیا۔"
    }
  },
  {
    "id": "qd-39",
    "prophetName": "Hz. Yunus",
    "surahAyah": "Enbiyâ Suresi, 87",
    "title": {
      "tr": "Büyük sıkıntılardan kurtulmak (Yunus Aleyhisselam'ın Zikri)",
      "en": "Salvation from Great Distress",
      "ar": "دعاء يونس في الكرب",
      "de": "Jonas Gebet in der Not",
      "fr": "La prière de Jonas dans la détresse",
      "es": "La súplica de Jonás en la angustia",
      "ru": "Мольба Юнуса в беде",
      "ur": "پریشانی میں حضرت یونسؑ کی دعا"
    },
    "arabicText": "لَّا إِلَهَ إِلَّا أَنتَ سُبْحَانَكَ إِنِّي كُنتُ مِنَ الظَّالِمِينَ",
    "transliteration": "La ilahe illa ente subhaneke inni kuntu minez-zalimin.",
    "translation": {
      "tr": "Senden başka hiçbir ilah yoktur. Seni bütün eksikliklerden uzak tutarım. Şüphesiz ben kendime zulmedenlerden oldum.",
      "en": "There is no deity except You; exalted are You. Indeed, I have been of the wrongdoers.",
      "ar": "لا معبود بحقّ سواك، أنت منزّه عن كل نقص. إنّي كنت من الظالمين.",
      "de": "Es gibt keinen Gott außer Dir. Gepriesen seist Du! Ich gehörte wahrlich zu denen, die Unrecht taten.",
      "fr": "Il n’y a de divinité que Toi. Gloire à Toi ! J’ai vraiment été du nombre des injustes.",
      "es": "No hay más dios que tú. ¡Gloria a ti! En verdad, he sido de los injustos.",
      "ru": "Нет божества, кроме Тебя. Пречист Ты! Поистине, я был среди поступавших несправедливо.",
      "ur": "تیرے سوا کوئی معبود نہیں۔ تو پاک ہے۔ بے شک میں ظالموں میں سے تھا۔"
    },
    "lesson": {
      "tr": "Balığın karnında karanlıklar içinden selametle çıkan tesbih ve istiğfar.",
      "en": "The supreme invocation of deliverance recited from the depths of darkness.",
      "ar": "جمع يونس بين التوحيد والاعتراف بالذنب.",
      "de": "Jona bekannte Allahs Einzigkeit und gestand sein Unrecht ein.",
      "fr": "Jonas affirme l’unicité d’Allah et reconnaît sa faute.",
      "es": "Jonás afirma la unicidad de Alá y reconoce su falta.",
      "ru": "Юнус признал свою вину и засвидетельствовал единство Аллаха.",
      "ur": "حضرت یونسؑ نے توحید کے اقرار کے ساتھ اپنی خطا تسلیم کی۔"
    }
  },
  {
    "id": "qd-40",
    "prophetName": "Hz. Zekeriyya",
    "surahAyah": "Enbiyâ Suresi, 89",
    "title": {
      "tr": "Yalnız kalmamak ve evlat sahibi olmak",
      "en": "Not Being Left Alone and Righteous Heir",
      "ar": "دعاء زكريا بالذرية",
      "de": "Zacharias bittet um Nachkommen",
      "fr": "Zacharie demande une descendance",
      "es": "Zacarías pide descendencia",
      "ru": "Просьба Закарии о потомстве",
      "ur": "حضرت زکریاؑ کی اولاد کے لیے دعا"
    },
    "arabicText": "رَبِّ لَا تَذَرْنِي فَرْدًا وَأَنتَ خَيْرُ الْوَارِثِينَ",
    "transliteration": "Rabbi la tezerni ferden ve ente hayrul-varisin.",
    "translation": {
      "tr": "Rabbim! Beni yalnız bırakma. Sen varislerin en hayırlısısın.",
      "en": "My Lord, do not leave me alone [with no heir], while You are the best of inheritors.",
      "ar": "ربّ، لا تتركني وحدي بلا وارث، وأنت خير الوارثين.",
      "de": "Mein Herr, lass mich nicht allein, denn Du bist der Beste der Erben.",
      "fr": "Seigneur, ne me laisse pas seul. Tu es le meilleur des héritiers.",
      "es": "Señor mío, no me dejes solo. Tú eres el mejor de los herederos.",
      "ru": "Господь мой, не оставляй меня одиноким, ведь Ты — Лучший из наследников.",
      "ur": "میرے رب! مجھے اکیلا نہ چھوڑ اور تو سب سے بہتر وارث ہے۔"
    },
    "lesson": {
      "tr": "Evlat özlemi çekenlerin sabırla ettiği asil yakarış.",
      "en": "A touching supplication for family continuity and heirs.",
      "ar": "رجاء الذرية مع تفويض الأمر لله.",
      "de": "Um Nachkommen bitten und auf Allah vertrauen.",
      "fr": "Demander une descendance en s’en remettant à Allah.",
      "es": "Pedir descendencia con confianza en Alá.",
      "ru": "Просьба о потомстве с упованием на Аллаха.",
      "ur": "اولاد کی دعا کے ساتھ اللہ پر بھروسا۔"
    }
  },
  {
    "id": "qd-41",
    "prophetName": "Hz. Nuh",
    "surahAyah": "Müminûn Suresi, 29",
    "title": {
      "tr": "Kurtuluş, hayırlı ve bereketli bir yere ulaşmak",
      "en": "Reaching a Blessed Abode",
      "ar": "طلب منزل مبارك",
      "de": "Ankunft an einem gesegneten Ort",
      "fr": "Arriver en un lieu béni",
      "es": "Llegar a un lugar bendecido",
      "ru": "Прибытие в благословенное место",
      "ur": "بابرکت جگہ اترنے کی دعا"
    },
    "arabicText": "رَّبِّ أَنزِلْنِي مُنزَلًا مُّبَارَكًا وَأَنتَ خَيْرُ الْمُنزِلِينَ",
    "transliteration": "Rabbi enzilni munzelen mubareken ve ente hayrul-munzilin.",
    "translation": {
      "tr": "Rabbim! Beni bereketli bir yere indir. Sen konuk edenlerin en hayırlısısın.",
      "en": "My Lord, bring me down to a blessed landing place, and You are the best to accommodate us.",
      "ar": "ربّ، أنزلني في موضع تملؤه البركة وأنت خير من يُنزل ويُؤوي.",
      "de": "Mein Herr, lass mich an einem gesegneten Ort ankommen. Du bist der Beste, der Unterkunft gewährt.",
      "fr": "Seigneur, fais-moi descendre en un lieu béni. Tu es le meilleur de ceux qui offrent un refuge.",
      "es": "Señor mío, hazme desembarcar en un lugar bendecido. Tú eres quien mejor da acogida.",
      "ru": "Господь мой, дай мне высадиться в благословенном месте. Ты лучше всех даёшь пристанище.",
      "ur": "میرے رب! مجھے برکت والی جگہ اتار اور تو سب سے بہتر اتارنے والا ہے۔"
    },
    "lesson": {
      "tr": "Yeni bir eve taşınırken veya seyahat sonrasında okunacak bereket duası.",
      "en": "The ideal prayer for blessing a new home, office, or destination.",
      "ar": "طلب البركة عند النزول بمكان.",
      "de": "Bei der Ankunft um Segen bitten.",
      "fr": "Demander la bénédiction à l’arrivée.",
      "es": "Pedir bendición al llegar.",
      "ru": "Просьба о благословении по прибытии.",
      "ur": "کسی مقام پر اترتے وقت برکت مانگنا۔"
    }
  },
  {
    "id": "qd-42",
    "prophetName": "Hz. Muhammed (S.A.V.)",
    "surahAyah": "Müminûn Suresi, 97-98",
    "title": {
      "tr": "Şeytanın vesveselerinden korunmak",
      "en": "Protection from Whispers of Satan",
      "ar": "الاستعاذة من وساوس الشياطين",
      "de": "Zuflucht vor den Einflüsterungen der Satane",
      "fr": "Protection contre les incitations des démons",
      "es": "Refugio ante las incitaciones de los demonios",
      "ru": "Защита от наущений шайтанов",
      "ur": "شیطانوں کے وسوسوں سے پناہ"
    },
    "arabicText": "رَبِّ أَعُوذُ بِكَ مِنْ هَمَزَاتِ الشَّيَاطِينِ • وَأَعُوذُ بِكَ رَبِّ أَن يَحْضُرُونِ",
    "transliteration": "Rabbi euzu bike min hemezatiş-şeyatin. Ve euzu bike rabbi en yahdurun.",
    "translation": {
      "tr": "Rabbim! Şeytanların dürtülerinden ve vesveselerinden sana sığınırım. Rabbim! Onların yanımda bulunmalarından da sana sığınırım.",
      "en": "My Lord, I seek refuge in You from the incitements of the devils, and I seek refuge in You, my Lord, lest they be present with me.",
      "ar": "ربّ، أستجير بك من إغواء الشياطين، وأستجير بك يا ربّ من أن يقتربوا منّي.",
      "de": "Mein Herr, bei Dir suche ich Zuflucht vor den Anstiftungen der Satane. Und bei Dir, mein Herr, suche ich Zuflucht davor, dass sie mir nahekommen.",
      "fr": "Seigneur, je cherche refuge auprès de Toi contre les incitations des démons et je cherche refuge auprès de Toi, Seigneur, contre leur présence auprès de moi.",
      "es": "Señor mío, me refugio en ti de las incitaciones de los demonios y me refugio en ti, Señor mío, de que se acerquen a mí.",
      "ru": "Господь мой, прибегаю к Твоей защите от наущений шайтанов. И прибегаю к Твоей защите, Господь мой, от того, чтобы они приближались ко мне.",
      "ur": "میرے رب! میں شیطانوں کے وسوسوں سے تیری پناہ مانگتا ہوں۔ میرے رب! میں اس سے بھی تیری پناہ مانگتا ہوں کہ وہ میرے پاس آئیں۔"
    },
    "lesson": {
      "tr": "Zihinsel vesvese, korku ve vesvesecilerden korunmak için sünnet dua.",
      "en": "A powerful Prophetic shield against anxiety and satanic whispers.",
      "ar": "طلب الحماية من وسوستهم وحضورهم.",
      "de": "Schutz vor ihren Einflüsterungen und ihrer Nähe.",
      "fr": "Demander à être protégé de leurs suggestions et de leur présence.",
      "es": "Pedir protección frente a sus insinuaciones y su presencia.",
      "ru": "Просьба о защите от их наущений и присутствия.",
      "ur": "شیطانوں کے بہکانے اور قریب آنے سے حفاظت کی دعا۔"
    }
  },
  {
    "id": "qd-46",
    "prophetName": "Hz. İbrahim",
    "surahAyah": "Şuarâ Suresi, 83-85",
    "title": {
      "tr": "Hikmet, itibar ve cennet kurtuluşu",
      "en": "Wisdom, Honor and Hereafter Salvation",
      "ar": "الحكمة والذكر الحسن والجنة",
      "de": "Weisheit, gutes Andenken und Paradies",
      "fr": "Sagesse, bon souvenir et paradis",
      "es": "Sabiduría, buen recuerdo y paraíso",
      "ru": "Мудрость, добрая память и Рай",
      "ur": "حکمت، نیک نامی اور جنت"
    },
    "arabicText": "رَبِّ هَبْ لِي حُكْمًا وَأَلْحِقْنِي بِالصَّالِحِينَ • وَاجْعَلْ لِي لِسَانَ صِدْقٍ فِي الْآخِرِينَ • وَاجْعَلْنِي مِن وَرَثَةِ جَنَّةِ النَّعِيمِ",
    "transliteration": "Rabbi heb lî hükmen ve elhıknî bi’s-sâlihîn. Vec‘al lî lisâne sıdkın fi’l-âhirîn. Vec‘alnî min vereseti cenneti’n-naîm.",
    "translation": {
      "tr": "Rabbim! Bana hikmet ver ve beni salihler zümresine kat. Sonra gelecekler arasında beni hayırla anılanlardan eyle. Beni Naîm cennetinin varislerinden kıl.",
      "en": "My Lord, grant me sound judgement and join me with the righteous. Grant me an honourable mention among later generations and make me one of the heirs of the Garden of Bliss.",
      "ar": "ربّ، هب لي حسن الحكم وألحقني بالصالحين، واجعل من يأتي بعدي يذكرني بالخير، واجعلني ممن يرثون جنة النعيم.",
      "de": "Mein Herr, schenke mir Urteilsvermögen und reihe mich unter die Rechtschaffenen ein. Lass spätere Generationen sich im Guten an mich erinnern und mich zu den Erben des Gartens der Wonne gehören.",
      "fr": "Seigneur, accorde-moi le discernement et joins-moi aux justes. Fais que les générations futures gardent de moi un bon souvenir et compte-moi parmi les héritiers du Jardin des délices.",
      "es": "Señor mío, concédeme buen juicio y reúneme con los justos. Haz que las generaciones futuras me recuerden con bien y que esté entre los herederos del Jardín de las Delicias.",
      "ru": "Господь мой, даруй мне мудрость и причисли меня к праведникам. Оставь обо мне добрую память среди потомков и сделай меня одним из наследников Сада блаженства.",
      "ur": "میرے رب! مجھے حکمت عطا فرما اور نیک لوگوں میں شامل فرما۔ بعد میں آنے والوں میں میرا ذکر خیر قائم رکھ اور مجھے نعمتوں بھری جنت کے وارثوں میں شامل فرما۔"
    },
    "lesson": {
      "tr": "Hikmet, salihlerle beraberlik, hayırla anılmak ve cennet dilenir.",
      "en": "A prayer for wisdom, the company of the righteous, a good name and Paradise.",
      "ar": "يجمع الدعاء بين الحكمة وصحبة الصالحين وحسن المآل.",
      "de": "Das Gebet verbindet Weisheit und gute Gesellschaft mit der Hoffnung auf das Paradies.",
      "fr": "On demande la sagesse, la compagnie des justes et le paradis.",
      "es": "Se pide sabiduría, la compañía de los justos y el paraíso.",
      "ru": "Мольба о мудрости, обществе праведников и Рае.",
      "ur": "اس دعا میں حکمت، نیک لوگوں کا ساتھ اور جنت مانگی گئی ہے۔"
    }
  },
  {
    "id": "qd-47",
    "prophetName": "Hz. Süleyman",
    "surahAyah": "Neml Suresi, 19",
    "title": {
      "tr": "Nimetlere şükür ve hayırlı işler yapmak",
      "en": "Gratitude for Blessings and Good Deeds",
      "ar": "شكر النعمة والعمل الصالح",
      "de": "Dankbarkeit und gute Taten",
      "fr": "Reconnaissance et bonnes œuvres",
      "es": "Gratitud y buenas obras",
      "ru": "Благодарность и добрые дела",
      "ur": "شکر اور نیک عمل"
    },
    "arabicText": "رَبِّ أَوْزِعْنِي أَنْ أَشْكُرَ نِعْمَتَكَ الَّتي أَنْعَمْتَ عَلَيَّ وَعَلَى وَالِدَيَّ وَأَنْ أَعْمَلَ صَالِحًا تَرْضَاهُ",
    "transliteration": "Rabbi evzi'ni en eşkure ni'metekel-leti en'amte aleyye ve ala valideyye ve en a'mele salihan terdah.",
    "translation": {
      "tr": "Rabbim! Bana ve anne-babama verdiğin nimetlere şükretmeye ve razı olacağın salih ameller işlemeye beni muvaffak kıl.",
      "en": "My Lord, enable me to be grateful for Your favor which You have bestowed upon me and upon my parents and to do righteousness of which You approve.",
      "ar": "ربّ، وفّقني لشكر نعمتك عليّ وعلى والديّ، ولعمل صالح ترضاه.",
      "de": "Mein Herr, hilf mir, Dir für die Gnade zu danken, die Du mir und meinen Eltern erwiesen hast, und Gutes zu tun, das Dir gefällt.",
      "fr": "Seigneur, aide-moi à Te remercier pour le bienfait dont Tu nous as comblés, mes parents et moi, et à faire le bien que Tu agrées.",
      "es": "Señor mío, ayúdame a agradecerte el favor que nos has concedido a mis padres y a mí y a hacer el bien que Te agrada.",
      "ru": "Господь мой, помоги мне благодарить Тебя за милость, которой Ты одарил меня и моих родителей, и совершать угодные Тебе добрые дела.",
      "ur": "میرے رب! مجھے توفیق دے کہ میں تیری اس نعمت کا شکر ادا کروں جو تو نے مجھے اور میرے والدین کو عطا کی اور ایسا نیک عمل کروں جس سے تو راضی ہو۔"
    },
    "lesson": {
      "tr": "Nimetin kadrini bilip şükürle karşılama ve salih ameller işleme niyazı.",
      "en": "A sublime prayer of profound gratitude and piety.",
      "ar": "من الشكر أن نعمل ما يرضي الله.",
      "de": "Dankbarkeit zeigt sich auch in guten Taten.",
      "fr": "La reconnaissance se traduit aussi en actes.",
      "es": "La gratitud también se expresa con obras.",
      "ru": "Благодарность проявляется и в поступках.",
      "ur": "شکر کا اظہار عمل سے بھی ہوتا ہے۔"
    }
  },
  {
    "id": "qd-48",
    "prophetName": "Hz. Musa",
    "surahAyah": "Kasas Suresi, 24",
    "title": {
      "tr": "Rızık, iş ve her türlü hayır istemek (Fakir / Muhtaç Duası)",
      "en": "Desperate Need of Sustenance and Good",
      "ar": "الافتقار إلى كل خير",
      "de": "Auf jede gute Gabe angewiesen",
      "fr": "Besoin de tout bien venant de Dieu",
      "es": "Necesidad de todo bien que viene de Dios",
      "ru": "Нужда в любом благе от Аллаха",
      "ur": "ہر بھلائی کا محتاج ہونا"
    },
    "arabicText": "رَبِّ إِنِّي لِمَا أَنزَلْتَ إِلَيَّ مِنْ خَيْرٍ فَقِيرٌ",
    "transliteration": "Rabbi inni lima enzelte ileyye min hayrin fakir.",
    "translation": {
      "tr": "Rabbim! Bana indireceğin her türlü hayra (ve lütfuna) son derece muhtacım.",
      "en": "My Lord, indeed I am, for whatever good You would send down to me, in need.",
      "ar": "ربّ، إني محتاج إلى كل خير تمنحني إياه.",
      "de": "Mein Herr, ich bin auf alles Gute angewiesen, das Du mir herabsendest.",
      "fr": "Seigneur, j’ai besoin de tout bien que Tu voudras bien faire descendre sur moi.",
      "es": "Señor mío, necesito todo bien que me envíes.",
      "ru": "Господь мой, я нуждаюсь в любом благе, которое Ты мне ниспошлёшь.",
      "ur": "میرے رب! جو بھی بھلائی تو میری طرف نازل فرمائے، میں اس کا محتاج ہوں۔"
    },
    "lesson": {
      "tr": "Rızık, iş, evlilik veya darlık anında Allah'ın rahmetine sığınmanın en asil ifadesi.",
      "en": "The ultimate prayer of utter reliance and humility before Allah's boundless grace.",
      "ar": "اعتراف بالحاجة إلى فضل الله.",
      "de": "In der Not darf man seine Bedürftigkeit vor Allah aussprechen.",
      "fr": "On reconnaît combien on a besoin de la grâce de Dieu.",
      "es": "En la necesidad reconocemos cuánto dependemos de la gracia de Dios.",
      "ru": "Признание своей нужды в милости Аллаха.",
      "ur": "یہ دعا اللہ کے فضل کی محتاجی کا اظہار ہے۔"
    }
  },
  {
    "id": "qd-52",
    "prophetName": "Hz. İbrahim",
    "surahAyah": "Mümtehine Suresi, 4-5",
    "title": {
      "tr": "Allah'a güvenmek ve kötülüklerden korunmak",
      "en": "Trust in Allah and Protection from Adversity",
      "ar": "التوكل والإنابة وطلب المغفرة",
      "de": "Vertrauen, Umkehr und Vergebung",
      "fr": "Confiance, retour à Dieu et pardon",
      "es": "Confianza, retorno a Dios y perdón",
      "ru": "Упование, обращение к Аллаху и прощение",
      "ur": "توکل، رجوع اور مغفرت"
    },
    "arabicText": "رَّبَّنَا عَلَيْكَ تَوَكَّلْنَا وَإِلَيْكَ أَنَبْنَا وَإِلَيْكَ الْمَصِيرُ • رَبَّنَا لَا تَجْعَلْنَا فِتْنَةً لِّلَّذِينَ كَفَرُوا وَاغْفِرْ لَنَا رَبَّنَا ۖ إِنَّكَ أَنتَ الْعَزِيزُ الْحَكِيمُ",
    "transliteration": "Rabbenâ aleyke tevekkelnâ ve ileyke enebnâ ve ileyke’l-masîr. Rabbenâ lâ tec‘alnâ fitneten lillezîne keferû vağfir lenâ Rabbenâ; inneke ente’l-Azîzü’l-Hakîm.",
    "translation": {
      "tr": "Rabbimiz! Yalnız Sana güvenip dayandık, yalnız Sana yöneldik; dönüş yalnız Sanadır. Rabbimiz! Bizi inkâr edenler için bir sınama konusu yapma ve bizi bağışla Rabbimiz; şüphesiz Sen mutlak güç ve hikmet sahibisin.",
      "en": "Our Lord, we have put our trust in You, we turn to You and to You we shall return. Our Lord, do not make us a trial for those who disbelieve. Forgive us, our Lord. You are the Almighty, the Wise.",
      "ar": "ربنا، اعتمدنا عليك ورجعنا إليك، وإليك مرجعنا. ربنا، لا تجعلنا فتنة للذين كفروا واغفر لنا، ربنا، فأنت العزيز الحكيم.",
      "de": "Unser Herr, auf Dich vertrauen wir, zu Dir kehren wir um und zu Dir führt unser Weg zurück. Unser Herr, mach uns nicht zu einer Prüfung für die Ungläubigen. Vergib uns, unser Herr. Du bist der Allmächtige, der Weise.",
      "fr": "Seigneur, nous nous en remettons à Toi, nous revenons vers Toi et c’est vers Toi que nous retournerons. Seigneur, ne fais pas de nous une épreuve pour ceux qui ne croient pas. Pardonne-nous, Seigneur. Tu es le Tout-Puissant, le Sage.",
      "es": "Señor nuestro, en Ti confiamos, a Ti nos volvemos y a Ti regresaremos. Señor nuestro, no hagas de nosotros una prueba para quienes no creen. Perdónanos, Señor nuestro. Tú eres el Poderoso, el Sabio.",
      "ru": "Господь наш, на Тебя мы уповаем, к Тебе обращаемся и к Тебе вернёмся. Господь наш, не делай нас испытанием для неверующих. Прости нас, Господь наш. Ты — Могущественный, Мудрый.",
      "ur": "ہمارے رب! ہم نے تجھ پر بھروسا کیا، تیری طرف رجوع کیا اور تیری ہی طرف لوٹنا ہے۔ ہمارے رب! ہمیں ان لوگوں کے لیے آزمائش نہ بنا جنہوں نے کفر کیا۔ ہمارے رب! ہمیں بخش دے۔ بے شک تو ہی غالب، حکمت والا ہے۔"
    },
    "lesson": {
      "tr": "Yalnızca Allah'a tevekkül edip O'nun koruma kalkanına sığınma.",
      "en": "Absolute reliance on Allah and prayer for exemption from oppression.",
      "ar": "مع التوكل نطلب الحفظ والمغفرة.",
      "de": "Im Vertrauen auf Allah bitten wir um Schutz und Vergebung.",
      "fr": "La confiance en Dieu accompagne la demande de protection et de pardon.",
      "es": "Confiamos en Dios y le pedimos protección y perdón.",
      "ru": "Уповая на Аллаха, мы просим защиты и прощения.",
      "ur": "اللہ پر بھروسا کرتے ہوئے حفاظت اور مغفرت مانگی گئی ہے۔"
    }
  },
  {
    "id": "qd-55",
    "prophetName": "Hz. Nuh",
    "surahAyah": "Nûh Suresi, 28",
    "title": {
      "tr": "Anne, baba, aile ve bütün müminler için dua",
      "en": "Prayer for Parents, Family and All Believers",
      "ar": "المغفرة للوالدين والمؤمنين",
      "de": "Vergebung für Eltern und Gläubige",
      "fr": "Pardon pour les parents et les croyants",
      "es": "Perdón para los padres y los creyentes",
      "ru": "Прощение для родителей и верующих",
      "ur": "والدین اور اہل ایمان کی مغفرت"
    },
    "arabicText": "رَبِّ اغْفِرْ لِي وَلِوَالِدَيَّ وَلِمَن دَخَلَ بَيْتِيَ مُؤْمِنًا وَلِلْمُؤْمِنِينَ وَالْمُؤْمِنَاتِ",
    "transliteration": "Rabbi-gfir li ve li-valideyye ve li-men dehale beytiye muminen ve lil-muminine vel-muminat.",
    "translation": {
      "tr": "Rabbim! Beni, anne babamı, evime iman etmiş olarak girenleri, iman eden erkekleri ve iman eden kadınları bağışla.",
      "en": "My Lord, forgive me and my parents and whoever enters my house a believer and the believing men and believing women.",
      "ar": "ربّ، اغفر لي ولوالديّ ولكل من دخل بيتي مؤمنًا ولجميع المؤمنين والمؤمنات.",
      "de": "Mein Herr, vergib mir, meinen Eltern, allen, die als Gläubige mein Haus betreten, und allen gläubigen Männern und Frauen.",
      "fr": "Seigneur, pardonne-moi, ainsi qu’à mes parents, à quiconque entre chez moi avec la foi et à tous les croyants et toutes les croyantes.",
      "es": "Señor mío, perdóname a mí, a mis padres, a quien entre en mi casa con fe y a todos los creyentes y las creyentes.",
      "ru": "Господь мой, прости меня, моих родителей, каждого, кто войдёт в мой дом с верой, и всех верующих мужчин и женщин.",
      "ur": "میرے رب! مجھے، میرے والدین کو، ہر اس شخص کو جو ایمان کے ساتھ میرے گھر میں داخل ہو اور تمام مومن مردوں اور عورتوں کو بخش دے۔"
    },
    "lesson": {
      "tr": "Evimize, soyumuza ve tüm ümmete şamil geniş kapsamlı bağışlanma duası.",
      "en": "A sweeping prayer encompassing family, guests, and the entire community of believers.",
      "ar": "يشمل الدعاء الأهل والضيوف وسائر المؤمنين.",
      "de": "Diese Bitte schließt Familie, Gäste und alle Gläubigen ein.",
      "fr": "La prière s’étend à la famille, aux visiteurs et à tous les croyants.",
      "es": "La súplica abarca a la familia, a las visitas y a todos los creyentes.",
      "ru": "Мольба охватывает семью, гостей и всех верующих.",
      "ur": "دعا میں گھر والے، مہمان اور سب اہل ایمان شامل ہیں۔"
    }
  },
  {
    "id": "pd-3",
    "prophetName": "Hz. İbrahim (A.S.)",
    "surahAyah": "İbrâhîm Suresi, 35",
    "title": {
      "tr": "Şehrin Güvenliği ve Putperestlikten Korunma Duası",
      "en": "Safety for the City and Protection from Idolatry",
      "ar": "أمن البلد واجتناب عبادة الأصنام",
      "de": "Sicherheit der Stadt und Schutz vor Götzendienst",
      "fr": "Sécurité de la ville et protection contre l’idolâtrie",
      "es": "Seguridad de la ciudad y protección contra la idolatría",
      "ru": "Безопасность города и защита от идолопоклонства",
      "ur": "شہر کا امن اور بت پرستی سے حفاظت"
    },
    "arabicText": "رَبِّ اجْعَلْ هَذَا الْبَلَدَ آمِنًا وَاجْنُبْنِي وَبَنِيَّ أَن نَّعْبُدَ الْأَصْنَامَ",
    "transliteration": "Rabbic‘al hâze’l-belede âminen vecnübnî ve beniyye en na‘büde’l-asnâm.",
    "translation": {
      "tr": "Rabbim! Bu şehri (Mekke'yi) güvenli kıl, beni ve oğullarımı putlara tapmaktan uzak tut.",
      "en": "My Lord, make this city [Makkah] secure and keep me and my sons away from worshipping idols.",
      "ar": "ربّ، اجعل هذا البلد آمنًا وأبعدني وأبنائي عن عبادة الأصنام.",
      "de": "Mein Herr, mache diese Stadt sicher und bewahre mich und meine Söhne davor, Götzen anzubeten.",
      "fr": "Seigneur, fais de cette ville un lieu sûr et préserve mes fils et moi de l’adoration des idoles.",
      "es": "Señor mío, haz que esta ciudad sea segura y aparta a mis hijos y a mí de la adoración de los ídolos.",
      "ru": "Господь мой, сделай этот город безопасным и убереги меня и моих сыновей от поклонения идолам.",
      "ur": "میرے رب! اس شہر کو امن والا بنا اور مجھے اور میرے بیٹوں کو بتوں کی عبادت سے دور رکھ۔"
    },
    "lesson": {
      "tr": "Şehrin güvenliği ve ailenin putperestlikten korunması istenir.",
      "en": "A prayer for the safety of the city and the protection of the family from idolatry.",
      "ar": "دعاء بأمن البلد وسلامة العقيدة.",
      "de": "Eine Bitte um Frieden für die Stadt und Schutz für den Glauben der Familie.",
      "fr": "On demande la sécurité de la ville et la préservation de la foi familiale.",
      "es": "Se pide seguridad para la ciudad y protección para la fe de la familia.",
      "ru": "Просьба о безопасности города и сохранении веры в семье.",
      "ur": "شہر کے امن اور گھر والوں کے ایمان کی سلامتی کی دعا ہے۔"
    }
  },
  {
    "id": "pd-4",
    "prophetName": "Hz. Lût (A.S.)",
    "surahAyah": "Ankebût Suresi, 30",
    "title": {
      "tr": "Müfsid Topluluklara Karşı Yardım Duası",
      "en": "Prayer for Help Against Corrupt People",
      "ar": "طلب النصر على المفسدين",
      "de": "Hilfe gegen Unheilstifter",
      "fr": "Secours contre ceux qui sèment le mal",
      "es": "Ayuda frente a quienes siembran el mal",
      "ru": "Помощь против сеющих нечестие",
      "ur": "فساد پھیلانے والوں کے مقابلے میں مدد"
    },
    "arabicText": "رَبِّ انصُرْنِي عَلَى الْقَوْمِ الْمُفْسِدِينَ",
    "transliteration": "Rabbi’nsurnî ale’l-kavmi’l-müfsidîn.",
    "translation": {
      "tr": "Rabbim! Müfsid (bozgunculuk yapan) topluluğa karşı bana yardım et.",
      "en": "My Lord, support me against the corrupting people.",
      "ar": "ربّ، أعنّي على القوم الذين ينشرون الفساد.",
      "de": "Mein Herr, hilf mir gegen die Menschen, die Unheil stiften.",
      "fr": "Seigneur, secours-moi contre ces gens qui sèment le mal.",
      "es": "Señor mío, ayúdame contra la gente que siembra la corrupción.",
      "ru": "Господь мой, помоги мне одолеть тех, кто сеет нечестие.",
      "ur": "میرے رب! فساد پھیلانے والے لوگوں کے مقابلے میں میری مدد فرما۔"
    },
    "lesson": {
      "tr": "Ahlaki yozlaşma ve fesat karşısında hakikat üzere sebat edip ilahi nusret istemek.",
      "en": "Standing firm against moral decay and seeking divine triumph for righteousness.",
      "ar": "استعانة بالله عند مواجهة الفساد.",
      "de": "Wenn Unrecht um sich greift, bitten wir Allah um Hilfe.",
      "fr": "On demande l’aide de Dieu face à la corruption.",
      "es": "Se busca la ayuda de Dios ante el mal.",
      "ru": "Просьба о помощи Аллаха в противостоянии злу.",
      "ur": "فساد کے سامنے اللہ سے مدد مانگی گئی ہے۔"
    }
  },
  {
    "id": "pd-6",
    "prophetName": "Hz. Şuayb (A.S.)",
    "surahAyah": "A'râf Suresi, 89",
    "title": {
      "tr": "Hakikat Üzere Fetih ve Adalet Duası",
      "en": "Prayer for Truth and Justice",
      "ar": "الحكم بالحق بيننا وبين قومنا",
      "de": "Gerechtes Urteil im Streit mit dem eigenen Volk",
      "fr": "Un jugement juste entre notre peuple et nous",
      "es": "Un juicio justo entre nosotros y nuestro pueblo",
      "ru": "Справедливый суд между нами и нашим народом",
      "ur": "اپنی قوم کے ساتھ اختلاف میں حق کا فیصلہ"
    },
    "arabicText": "رَبَّنَا افْتَحْ بَيْنَنَا وَبَيْنَ قَوْمِنَا بِالْحَقِّ وَأَنتَ خَيْرُ الْفَاتِحِينَ",
    "transliteration": "Rabbenâ’ftah beynenâ ve beyne kavminâ bi’l-hakkı ve ente hayru’l-fâtihîn.",
    "translation": {
      "tr": "Ey Rabbimiz! Bizimle kavmimiz arasında adaletle hükmet. Sen hükmedenlerin en hayırlısısın.",
      "en": "Our Lord, decide between us and our people in truth, and You are the best of those who give decision.",
      "ar": "ربنا، اقضِ بيننا وبين قومنا بالعدل، فأنت خير الحاكمين.",
      "de": "Unser Herr, entscheide in Wahrheit zwischen uns und unserem Volk. Du bist der beste Richter.",
      "fr": "Seigneur, tranche en toute justice entre nous et notre peuple. Tu es le meilleur des juges.",
      "es": "Señor nuestro, juzga con justicia entre nosotros y nuestro pueblo. Tú eres el mejor de los jueces.",
      "ru": "Господь наш, рассуди по справедливости между нами и нашим народом. Ты — лучший из судей.",
      "ur": "ہمارے رب! ہمارے اور ہماری قوم کے درمیان حق کے ساتھ فیصلہ فرما۔ تو سب سے بہتر فیصلہ فرمانے والا ہے۔"
    },
    "lesson": {
      "tr": "Hak ile batılın mücadelesinde nihai hükmü ve adaleti Allah'tan istemek.",
      "en": "Entrusting justice and resolution to Allah during societal disputes.",
      "ar": "نلجأ إلى عدل الله عند الخلاف.",
      "de": "Bei Uneinigkeit bitten wir Allah um Gerechtigkeit.",
      "fr": "En cas de désaccord, on s’en remet à la justice de Dieu.",
      "es": "Ante un desacuerdo acudimos a la justicia de Dios.",
      "ru": "В споре мы вверяем решение Аллаху.",
      "ur": "اختلاف میں اللہ سے انصاف مانگا گیا ہے۔"
    }
  },
  {
    "id": "pd-11",
    "prophetName": "Hz. Îsâ (A.S.)",
    "surahAyah": "Mâide Suresi, 114",
    "title": {
      "tr": "Semadan Bereket ve Rızık İsteme Duası",
      "en": "Prayer for Heavenly Sustenance",
      "ar": "طلب مائدة من السماء",
      "de": "Ein gedeckter Tisch vom Himmel",
      "fr": "Une table servie venue du ciel",
      "es": "Una mesa servida del cielo",
      "ru": "Трапеза с небес",
      "ur": "آسمان سے دسترخوان کی دعا"
    },
    "arabicText": "رَبَّنَا أَنزِلْ عَلَيْنَا مَائِدَةً مِّنَ السَّمَاءِ تَكُونُ لَنَا عِيدًا لِّأَوَّلِنَا وَآخِرِنَا وَآيَةً مِّنكَ",
    "transliteration": "Rabbena enzil aleyna maideten mines-semai tekunu lena ıydan li-evvelina ve ahirina ve ayeten minke.",
    "translation": {
      "tr": "Ey Rabbimiz! Bize gökten bir sofra indir ki, bizim için (önümüzdekiler ve sonrakiler için) bayram ve Senden bir mucize olsun.",
      "en": "Our Lord, send down to us a table [spread with food] from the heaven to be for us a festival for the first of us and the last of us and a sign from You.",
      "ar": "ربنا، أنزل علينا من السماء مائدة تكون عيدًا لأولنا وآخرنا وعلامة منك.",
      "de": "Unser Herr, sende uns vom Himmel einen gedeckten Tisch herab, der für uns alle, die Ersten und die Letzten, ein Fest und ein Zeichen von Dir sei.",
      "fr": "Seigneur, fais descendre du ciel une table servie qui soit pour nous tous, du premier au dernier, une fête et un signe venant de Toi.",
      "es": "Señor nuestro, haz descender del cielo una mesa servida que sea una fiesta para todos nosotros, del primero al último, y una señal tuya.",
      "ru": "Господь наш, ниспошли нам с неба накрытый стол, чтобы это стало праздником для всех нас, от первого до последнего, и знамением от Тебя.",
      "ur": "ہمارے رب! ہم پر آسمان سے کھانے کا دسترخوان اتار جو ہمارے اگلوں اور پچھلوں کے لیے عید اور تیری طرف سے ایک نشانی ہو۔"
    },
    "lesson": {
      "tr": "Maddi ve manevi rızıkların Allah'ın ikramı olduğunu bilip O'ndan katıksız bereket dilemek.",
      "en": "Recognizing all provision as divine blessing and seeking heavenly grace.",
      "ar": "في الرزق ما يذكّرنا بآيات الله.",
      "de": "Eine Gabe kann zugleich ein Zeichen Allahs sein.",
      "fr": "Un don peut aussi être un signe de Dieu.",
      "es": "El sustento puede ser también un signo de Dios.",
      "ru": "Дар Аллаха может быть и Его знамением.",
      "ur": "رزق اللہ کی نشانی بھی ہو سکتا ہے۔"
    }
  },
  {
    "id": "pd-13",
    "prophetName": "Hz. Nûh (a.s.)",
    "surahAyah": "Mü’minûn Suresi, 26",
    "title": {
      "tr": "Yalanlanmaya Karşı İlahî Yardım Duası",
      "en": "Prayer for Help Against Denial",
      "ar": "طلب العون عند التكذيب",
      "de": "Hilfe, wenn man der Lüge bezichtigt wird",
      "fr": "Secours face aux accusations de mensonge",
      "es": "Ayuda ante la acusación de mentir",
      "ru": "Помощь, когда обвиняют во лжи",
      "ur": "جھٹلائے جانے پر مدد کی دعا"
    },
    "arabicText": "رَبِّ انْصُرْنِي بِمَا كَذَّبُونِ",
    "transliteration": "Rabbi’nsurnî bimâ kezzebûn.",
    "translation": {
      "tr": "Rabbim! Beni yalanlamalarına karşı bana yardım et!",
      "en": "My Lord, support me because they have denied me.",
      "ar": "ربّ، انصرني لأنهم كذّبوني.",
      "de": "Mein Herr, hilf mir, denn sie haben mich der Lüge bezichtigt.",
      "fr": "Seigneur, viens à mon secours, car ils m’ont traité de menteur.",
      "es": "Señor mío, ayúdame, pues me han tachado de mentiroso.",
      "ru": "Господь мой, помоги мне, ведь они сочли меня лжецом.",
      "ur": "میرے رب! میری مدد فرما کہ انہوں نے مجھے جھٹلایا ہے۔"
    },
    "lesson": {
      "tr": "Hakikat anlatılırken haksızca yalanlanmaya karşı Allah’ın yardımına sığınma duası.",
      "en": "Seeking Allah’s help when truth is unjustly rejected.",
      "ar": "مَن كذّبه قومه يسأل الله العون.",
      "de": "Wer zu Unrecht beschuldigt wird, kann Allah um Beistand bitten.",
      "fr": "On cherche appui auprès de Dieu quand sa parole est rejetée.",
      "es": "Cuando rechazan nuestra palabra, podemos pedir ayuda a Dios.",
      "ru": "Когда наши слова отвергают, мы просим помощи у Аллаха.",
      "ur": "بات جھٹلائے جانے پر اللہ سے مدد مانگی گئی ہے۔"
    }
  },
  {
    "id": "pd-14",
    "prophetName": "Hz. Nûh (a.s.)",
    "surahAyah": "Kamer Suresi, 10",
    "title": {
      "tr": "Tükenmişlik ve Çaresizlik Anında İmdat Duası",
      "en": "Cry for Help When Overpowered",
      "ar": "الاستغاثة عند العجز",
      "de": "Hilferuf in der Ohnmacht",
      "fr": "Appel au secours dans l’impuissance",
      "es": "Petición de socorro en la impotencia",
      "ru": "Зов о помощи в бессилии",
      "ur": "بے بسی میں فریاد"
    },
    "arabicText": "أَنِّي مَغْلُوبٌ فَانْتَصِرْ",
    "transliteration": "Ennî mağlûbün fentesır.",
    "translation": {
      "tr": "Rabbim! Ben yenik düştüm (gücüm tükendi), artık Sen yardım et!",
      "en": "Indeed, I am overpowered, so help me!",
      "ar": "لقد غلبوني، فانصرني.",
      "de": "Ich bin überwältigt, so komm mir zu Hilfe!",
      "fr": "Je suis vaincu, viens donc à mon secours !",
      "es": "Me han vencido, ¡ven en mi ayuda!",
      "ru": "Я побеждён, помоги же мне!",
      "ur": "میں مغلوب ہو گیا ہوں، پس تو میری مدد فرما!"
    },
    "lesson": {
      "tr": "Hz. Nûh gücünün tükendiğini dile getirip Allah’tan yardım ister.",
      "en": "Noah acknowledges his helplessness and asks Allah for help.",
      "ar": "يعبّر نوح عن ضعفه ويطلب عون الله.",
      "de": "Noah gesteht seine Schwäche ein und ruft Allah um Hilfe.",
      "fr": "Noé reconnaît sa faiblesse et appelle Dieu à l’aide.",
      "es": "Noé reconoce su debilidad y pide ayuda a Dios.",
      "ru": "Нух признаёт своё бессилие и зовёт Аллаха на помощь.",
      "ur": "حضرت نوح اپنی بے بسی بیان کر کے اللہ سے مدد مانگتے ہیں۔"
    }
  },
  {
    "id": "pd-15",
    "prophetName": "Hz. Hûd (a.s.)",
    "surahAyah": "Hûd Suresi, 56",
    "title": {
      "tr": "Hz. Hûd’un Sarsılmaz Tevekkül Duası",
      "en": "Prophet Hud’s Prayer of Complete Trust",
      "ar": "توكل هود على الله",
      "de": "Huds festes Vertrauen auf Allah",
      "fr": "La confiance de Houd en Dieu",
      "es": "La confianza de Hud en Dios",
      "ru": "Твёрдое упование Худа на Аллаха",
      "ur": "حضرت ہود کا اللہ پر بھروسا"
    },
    "arabicText": "إِنِّي تَوَكَّلْتُ عَلَى اللّٰهِ رَبِّي وَرَبِّكُمْ مَا مِنْ دَابَّةٍ إِلَّا هُوَ آخِذٌ بِنَاصِيَتِهَا إِنَّ رَبِّي عَلَى صِرَاطٍ مُسْتَقِيمٍ",
    "transliteration": "İnnî tevekkeltü alallâhi Rabbî ve Rabbiküm; mâ min dâbbetin illâ hüve âhizün bi-nâsıyetihâ; inne Rabbî alâ sırâtın müstakîm.",
    "translation": {
      "tr": "Ben, benim de Rabbim sizin de Rabbiniz olan Allah’a tevekkül ettim. Yeryüzünde hiçbir canlı yoktur ki Allah onun dizginini kudret elinde tutmasın. Şüphesiz benim Rabbim dosdoğru bir yol (adalet) üzeredir.",
      "en": "I have put my trust in Allah, my Lord and your Lord. There is no creature whose forelock He does not hold. My Lord is on a straight path.",
      "ar": "اعتمدت على الله ربي وربكم، وكل دابة تحت سلطانه، وإن ربي على طريق مستقيم.",
      "de": "Ich vertraue auf Allah, meinen Herrn und euren Herrn. Es gibt kein Geschöpf, das Er nicht am Schopf hält. Mein Herr ist auf einem geraden Weg.",
      "fr": "Je m’en remets à Dieu, mon Seigneur et le vôtre. Il n’est pas de créature qu’Il ne tienne par le toupet. Mon Seigneur est sur une voie droite.",
      "es": "Confío en Dios, mi Señor y el vuestro. No hay criatura a la que Él no sujete por el mechón de la frente. Mi Señor está en un camino recto.",
      "ru": "Я уповаю на Аллаха, моего Господа и вашего Господа. Нет ни одного живого существа, которое Он не держал бы за хохол. Поистине, мой Господь — на прямом пути.",
      "ur": "میں نے اللہ پر بھروسا کیا جو میرا بھی رب ہے اور تمہارا بھی۔ کوئی جاندار ایسا نہیں جس کی پیشانی کے بال اس کی گرفت میں نہ ہوں۔ بے شک میرا رب سیدھی راہ پر ہے۔"
    },
    "lesson": {
      "tr": "Zalimlerin ve kalabalıkların baskısı karşısında yalnızca Allah’a güvenenlerin cesaret duası.",
      "en": "Courageous reliance on Allah’s absolute sovereignty.",
      "ar": "يتوكل هود على الله أمام قومه.",
      "de": "Hud bekennt vor seinem Volk sein Vertrauen auf Allah.",
      "fr": "Houd affirme sa confiance en Dieu devant son peuple.",
      "es": "Hud expresa ante su pueblo su confianza en Dios.",
      "ru": "Худ говорит своему народу о доверии к Аллаху.",
      "ur": "حضرت ہود اپنی قوم کے سامنے اللہ پر توکل کا اظہار کرتے ہیں۔"
    }
  },
  {
    "id": "pd-16",
    "prophetName": "Hz. İbrâhîm (a.s.)",
    "surahAyah": "Sâffât Suresi, 100",
    "title": {
      "tr": "Hz. İbrâhim’in Salih Evlat Duası",
      "en": "Abraham’s Prayer for a Righteous Child",
      "ar": "طلب ولد صالح",
      "de": "Bitte um ein rechtschaffenes Kind",
      "fr": "Demande d’un enfant vertueux",
      "es": "Petición de un hijo recto",
      "ru": "Просьба о праведном ребёнке",
      "ur": "حضرت ابراہیم کی صالح اولاد کے لیے دعا"
    },
    "arabicText": "رَبِّ هَبْ لِي مِنَ الصَّالِحِينَ",
    "transliteration": "Rabbi heb lî mine’s-sâlihîn.",
    "translation": {
      "tr": "Rabbim! Bana salihlerden (hayırlı bir evlat) bağışla.",
      "en": "My Lord, grant me a child from among the righteous.",
      "ar": "ربّ، ارزقني ولدًا من الصالحين.",
      "de": "Mein Herr, schenke mir ein Kind, das zu den Rechtschaffenen gehört.",
      "fr": "Seigneur, accorde-moi un enfant parmi les justes.",
      "es": "Señor mío, concédeme un hijo que esté entre los justos.",
      "ru": "Господь мой, даруй мне праведного ребёнка.",
      "ur": "میرے رب! مجھے نیک لوگوں میں سے ایک اولاد عطا فرما۔"
    },
    "lesson": {
      "tr": "Hz. İbrâhim hayırlı bir evlat diler.",
      "en": "Abraham asks for a righteous child.",
      "ar": "يهتم إبراهيم بصلاح ذريته.",
      "de": "Abraham bittet um ein Kind mit gutem Charakter.",
      "fr": "Abraham souhaite que son enfant soit vertueux.",
      "es": "Abraham pide que su hijo sea una persona de bien.",
      "ru": "Ибрахим просит о праведности своего потомства.",
      "ur": "حضرت ابراہیم اولاد کی نیکی کے لیے دعا کرتے ہیں۔"
    }
  },
  {
    "id": "pd-17",
    "prophetName": "Hz. İbrâhîm (a.s.)",
    "surahAyah": "İbrâhîm Suresi, 37",
    "title": {
      "tr": "Ailesini Allah’a Emanet Etme ve Bereket Duası",
      "en": "Entrusting Family & Seeking Provision",
      "ar": "الصلاة والرزق للأسرة",
      "de": "Gebet und Versorgung der Familie",
      "fr": "Prière et subsistance pour la famille",
      "es": "Oración y sustento para la familia",
      "ru": "Молитва и пропитание для семьи",
      "ur": "اہل خانہ کے لیے نماز اور رزق کی دعا"
    },
    "arabicText": "رَبَّنَا لِيُقِيمُوا الصَّلَاةَ فَاجْعَلْ أَفْئِدَةً مِنَ النَّاسِ تَهْوِي إِلَيْهِمْ وَارْزُقْهُمْ مِنَ الثَّمَرَاتِ لَعَلَّهُمْ يَشْكُرُونَ",
    "transliteration": "Rabbenâ li-yukîmu’s-salâte fec‘al ef’ideten mine’n-nâsi tehvî ileyhim verzukhüm mine’s-semerâti leallehüm yeşkürûn.",
    "translation": {
      "tr": "Rabbimiz! Namazı dosdoğru kılsınlar diye (ailemi Kâbe yanına yerleştirdim). İnsanlardan bir kısmının gönüllerini onlara meylettir ve şükretsinler diye onları çeşitli ürünlerle rızıklandır.",
      "en": "Our Lord, [I settled them here] so they may keep up prayer. Make the hearts of some people incline towards them and provide them with fruits so they may be grateful.",
      "ar": "ربنا، [أسكنتُهم هنا] ليقيموا الصلاة، فاجعل قلوب بعض الناس تميل إليهم وارزقهم من الثمار لعلهم يشكرون.",
      "de": "Unser Herr, [ich habe sie hier angesiedelt,] damit sie das Gebet verrichten. Wende ihnen die Herzen einiger Menschen zu und versorge sie mit Früchten, damit sie dankbar sind.",
      "fr": "Seigneur, [je les ai établis ici] pour qu’ils accomplissent la prière. Incline vers eux le cœur de certaines personnes et nourris-les de fruits afin qu’ils soient reconnaissants.",
      "es": "Señor nuestro, [los he establecido aquí] para que cumplan con la oración. Inclina hacia ellos los corazones de algunas personas y provéelos de frutos para que sean agradecidos.",
      "ru": "Господь наш, [я поселил их здесь,] чтобы они совершали намаз. Склони к ним сердца некоторых людей и надели их плодами, чтобы они были благодарны.",
      "ur": "ہمارے رب! [میں نے انہیں یہاں بسایا] تاکہ وہ نماز قائم کریں۔ سو کچھ لوگوں کے دل ان کی طرف مائل فرما اور انہیں پھلوں کا رزق دے تاکہ وہ شکر کریں۔"
    },
    "lesson": {
      "tr": "Ailesini ve çocuklarını namaz üzere büyütmek ve helal rızıkla rızıklandırmak isteyenlerin duası.",
      "en": "A parent’s heartfelt prayer for faith, love, and provision for family.",
      "ar": "دعا إبراهيم لأهله بالصلاة والمودة والرزق والشكر.",
      "de": "Abraham bittet für seine Familie um Gebet, Zuneigung, Versorgung und Dankbarkeit.",
      "fr": "Abraham demande pour sa famille la prière, l’affection, la subsistance et la gratitude.",
      "es": "Abraham pide para su familia oración, afecto, sustento y gratitud.",
      "ru": "Ибрахим просит для семьи любви людей и пропитания, желая ей молитвы и благодарности.",
      "ur": "حضرت ابراہیم اپنے گھر والوں کے لیے نماز، محبت، رزق اور شکر کی دعا کرتے ہیں۔"
    }
  },
  {
    "id": "pd-18",
    "prophetName": "Hz. Lût (a.s.)",
    "surahAyah": "Şuarâ Suresi, 169",
    "title": {
      "tr": "Ailesini Kötülüklerden Koruma Duası",
      "en": "Protecting Family from Corruption",
      "ar": "نجاة الأهل من السوء",
      "de": "Schutz der Familie vor dem Bösen",
      "fr": "Protection de la famille contre le mal",
      "es": "Protección de la familia frente al mal",
      "ru": "Защита семьи от зла",
      "ur": "برائی سے گھر والوں کی حفاظت"
    },
    "arabicText": "رَبِّ نَجِّنِي وَأَهْلِي مِمَّا يَعْمَلُونَ",
    "transliteration": "Rabbi neccinî ve ehlî mimmâ ya‘melûn.",
    "translation": {
      "tr": "Rabbim! Beni ve ailemi onların yaptığı kötülüklerden kurtar ve koru.",
      "en": "My Lord, save me and my family from what they do.",
      "ar": "ربّ، أنقذني وأهلي من أعمالهم السيئة.",
      "de": "Mein Herr, rette mich und meine Familie vor dem, was sie tun.",
      "fr": "Seigneur, sauve-moi ainsi que ma famille de ce qu’ils font.",
      "es": "Señor mío, sálvanos a mi familia y a mí de lo que hacen.",
      "ru": "Господь мой, спаси меня и мою семью от того, что они делают.",
      "ur": "میرے رب! مجھے اور میرے گھر والوں کو ان لوگوں کے اعمال سے بچا لے۔"
    },
    "lesson": {
      "tr": "Kötü çevre ve ahlaki yozlaşmadan kendini ve yuvasını muhafaza etmek için okunan dua.",
      "en": "Guarding oneself and one’s household from moral harm.",
      "ar": "يدعو لوط بالنجاة لنفسه وأهله.",
      "de": "Lot bittet um Rettung für sich und seine Familie.",
      "fr": "Loth demande le salut pour lui-même et sa famille.",
      "es": "Lot pide protección para sí y para su familia.",
      "ru": "Лут просит о спасении для себя и своих близких.",
      "ur": "حضرت لوط اپنے اور اپنے گھر والوں کے لیے نجات مانگتے ہیں۔"
    }
  },
  {
    "id": "pd-19",
    "prophetName": "Hz. Ya‘kûb (a.s.)",
    "surahAyah": "Yûsuf Suresi, 86",
    "title": {
      "tr": "Kederi ve Hüznü Yalnız Allah’a Arz Etme Duası",
      "en": "Complaining of Grief Only to Allah",
      "ar": "بث الحزن إلى الله",
      "de": "Die Trauer Allah anvertrauen",
      "fr": "Confier son chagrin à Dieu",
      "es": "Confiar la tristeza a Dios",
      "ru": "Поверить свою печаль Аллаху",
      "ur": "اللہ کے سامنے غم کا اظہار"
    },
    "arabicText": "إِنَّمَا أَشْكُو بَثِّي وَحُزْنِي إِلَى اللّٰهِ وَأَعْلَمُ مِنَ اللّٰهِ مَا لَا تَعْلَمُونَ",
    "transliteration": "İnnemâ eşkû bessî ve huznî ilallâhi ve a‘lemü minallâhi mâ lâ ta‘lemûn.",
    "translation": {
      "tr": "Ben kederimi ve hüznümü yalnızca Allah’a arz ederim; ve Allah’tan sizin bilmediğiniz şeyleri (rahmet ve ümidi) bilirim.",
      "en": "I only complain of my suffering and my grief to Allah, and I know from Allah that which you do not know.",
      "ar": "لا أشكو شدة همّي وحزني إلا إلى الله، وأعلم من الله ما لا تعلمون.",
      "de": "Nur Allah klage ich meine Not und meine Trauer. Und von Allah weiß ich, was ihr nicht wisst.",
      "fr": "C’est à Dieu seul que je confie ma détresse et ma tristesse. Et je sais de Dieu ce que vous ne savez pas.",
      "es": "Solo a Dios expongo mi angustia y mi tristeza, y sé de Dios lo que vosotros no sabéis.",
      "ru": "Только Аллаху я жалуюсь на свою скорбь и печаль. От Аллаха я знаю то, чего вы не знаете.",
      "ur": "میں اپنی پریشانی اور غم کی فریاد صرف اللہ سے کرتا ہوں اور اللہ کی طرف سے وہ جانتا ہوں جو تم نہیں جانتے۔"
    },
    "lesson": {
      "tr": "Evlat hasreti ve derin acı içinde kullara değil yalnızca Rabbine dert yanmanın yüce adabı.",
      "en": "The noble example of pouring one’s deepest sorrow exclusively to Allah.",
      "ar": "يعقوب يعبّر عن حزنه ولا يفقد الأمل.",
      "de": "Jakob spricht seine Trauer aus und behält Hoffnung.",
      "fr": "Jacob exprime son chagrin sans perdre espoir.",
      "es": "Jacob expresa su dolor sin perder la esperanza.",
      "ru": "Якуб говорит о своей печали, сохраняя надежду.",
      "ur": "حضرت یعقوب غم کا اظہار کرتے ہیں اور امید قائم رکھتے ہیں۔"
    }
  },
  {
    "id": "pd-20",
    "prophetName": "Hz. Mûsâ (a.s.)",
    "surahAyah": "Kasas Suresi, 16",
    "title": {
      "tr": "Pişmanlık ve Acil Mağfiret Duası",
      "en": "Immediate Repentance After a Mistake",
      "ar": "الاعتراف بالخطأ وطلب المغفرة",
      "de": "Einen Fehler eingestehen und um Vergebung bitten",
      "fr": "Reconnaître sa faute et demander pardon",
      "es": "Reconocer la falta y pedir perdón",
      "ru": "Признание ошибки и просьба о прощении",
      "ur": "خطا کا اعتراف اور مغفرت"
    },
    "arabicText": "رَبِّ إِنِّي ظَلَمْتُ نَفْسِي فَاغْفِرْ لِي",
    "transliteration": "Rabbi innî zalemtü nefsî fağfir lî.",
    "translation": {
      "tr": "Rabbim! Doğrusu kendime zulmettim (hata ettim), beni bağışla!",
      "en": "My Lord, indeed I have wronged myself, so forgive me.",
      "ar": "ربّ، أسأت إلى نفسي فاغفر لي.",
      "de": "Mein Herr, ich habe mir selbst Unrecht getan. Vergib mir.",
      "fr": "Seigneur, je me suis fait du tort. Pardonne-moi.",
      "es": "Señor mío, he sido injusto conmigo mismo. Perdóname.",
      "ru": "Господь мой, я поступил несправедливо к самому себе. Прости меня.",
      "ur": "میرے رب! میں نے اپنی جان پر ظلم کیا، سو مجھے بخش دے۔"
    },
    "lesson": {
      "tr": "Hata yapıldığında bahane üretmeden hemen pişman olup Allah’tan af dilemenin örneği.",
      "en": "Immediate, honest repentance brings immediate mercy.",
      "ar": "يعترف موسى بخطئه ويسأل الله المغفرة.",
      "de": "Mose gesteht seinen Fehler ein und bittet Allah um Vergebung.",
      "fr": "Moïse reconnaît sa faute et demande pardon à Dieu.",
      "es": "Moisés reconoce su falta y pide perdón a Dios.",
      "ru": "Муса признаёт свою ошибку и просит у Аллаха прощения.",
      "ur": "حضرت موسیٰ اپنی غلطی تسلیم کر کے اللہ سے معافی مانگتے ہیں۔"
    }
  },
  {
    "id": "pd-21",
    "prophetName": "Hz. Mûsâ (a.s.)",
    "surahAyah": "Kasas Suresi, 21",
    "title": {
      "tr": "Zalimlerden Kurtuluş Duası",
      "en": "Deliverance from Oppressive People",
      "ar": "النجاة من الظالمين",
      "de": "Rettung vor Unterdrückern",
      "fr": "Être délivré des oppresseurs",
      "es": "Salvación frente a los opresores",
      "ru": "Спасение от притеснителей",
      "ur": "ظالموں سے نجات"
    },
    "arabicText": "رَبِّ نَجِّنِي مِنَ الْقَوْمِ الظَّالِمِينَ",
    "transliteration": "Rabbi neccinî mine’l-kavmi’z-zâlimîn.",
    "translation": {
      "tr": "Rabbim! Beni zalimler topluluğundan kurtar.",
      "en": "My Lord, save me from the wrongdoing people.",
      "ar": "ربّ، خلّصني من القوم الذين يظلمون.",
      "de": "Mein Herr, rette mich vor dem Volk, das Unrecht tut.",
      "fr": "Seigneur, délivre-moi de ces gens injustes.",
      "es": "Señor mío, líbrame de la gente injusta.",
      "ru": "Господь мой, спаси меня от несправедливых людей.",
      "ur": "میرے رب! مجھے ظالم لوگوں سے نجات دے۔"
    },
    "lesson": {
      "tr": "Haksızlığa, baskıya ve zulme maruz kalındığında kurtuluş için okunan peygamber duası.",
      "en": "A concise prayer for rescue from tyranny and injustice.",
      "ar": "دعاء عند التعرض للظلم.",
      "de": "Eine Bitte um Rettung bei Unterdrückung.",
      "fr": "On demande secours face à l’injustice.",
      "es": "Se pide ayuda ante la opresión.",
      "ru": "Просьба о спасении от гнёта.",
      "ur": "ظلم کا سامنا کرتے وقت نجات کی دعا ہے۔"
    }
  },
  {
    "id": "pd-22",
    "prophetName": "Hz. Mûsâ (a.s.)",
    "surahAyah": "Kasas Suresi, 22",
    "title": {
      "tr": "Yolunu Arayanın Hidayet ve Doğru Yön Duası",
      "en": "Prayer for Guidance on an Unfamiliar Path",
      "ar": "رجاء الهداية إلى الطريق الصحيح",
      "de": "Hoffnung auf den rechten Weg",
      "fr": "Espérer trouver le bon chemin",
      "es": "Esperanza de encontrar el buen camino",
      "ru": "Надежда найти верный путь",
      "ur": "سیدھے راستے کی امید"
    },
    "arabicText": "عَسَى رَبِّي أَنْ يَهْدِيَنِي سَوَاءَ السَّبِيلِ",
    "transliteration": "Asâ Rabbî en yehdiyenî sevâe’s-sebîl.",
    "translation": {
      "tr": "Umarım Rabbim beni dosdoğru yola (en isabetli yöne) iletir.",
      "en": "Perhaps my Lord will guide me to the sound way.",
      "ar": "أرجو أن يدلّني ربي على الطريق القويم.",
      "de": "Möge mein Herr mich auf den rechten Weg führen.",
      "fr": "J’espère que mon Seigneur me guidera sur le bon chemin.",
      "es": "Espero que mi Señor me guíe por el camino recto.",
      "ru": "Надеюсь, мой Господь укажет мне верный путь.",
      "ur": "امید ہے میرا رب مجھے سیدھا راستہ دکھائے گا۔"
    },
    "lesson": {
      "tr": "Yeni bir şehre, işe veya bilinmeyen bir yolculuğa çıkarken doğru yolu bulmak için okunur.",
      "en": "Recited when stepping into a new chapter or unfamiliar journey.",
      "ar": "في بداية رحلة يرجو موسى هداية الله.",
      "de": "Mose hofft zu Beginn seiner Reise auf Allahs Führung.",
      "fr": "Au début de son voyage, Moïse espère que Dieu le guidera.",
      "es": "Al emprender su viaje, Moisés confía en la guía de Dios.",
      "ru": "Отправляясь в дорогу, Муса надеется на руководство Аллаха.",
      "ur": "حضرت موسیٰ سفر کے آغاز پر اللہ سے رہنمائی کی امید رکھتے ہیں۔"
    }
  },
  {
    "id": "pd-23",
    "prophetName": "Hz. Mûsâ (a.s.)",
    "surahAyah": "Kasas Suresi, 17",
    "title": {
      "tr": "Nimete Şükür ve Kötülere Destek Olmama Ahdi",
      "en": "Gratitude & Refusing to Aid Wrongdoers",
      "ar": "الشكر والامتناع عن نصرة المجرمين",
      "de": "Aus Dankbarkeit kein Unrecht unterstützen",
      "fr": "Par gratitude, refuser de soutenir le mal",
      "es": "Gratitud y rechazo a colaborar con el mal",
      "ru": "Благодарность и отказ пособничать злу",
      "ur": "شکر اور مجرموں کی مدد نہ کرنے کا عہد"
    },
    "arabicText": "رَبِّ بِمَا أَنْعَمْتَ عَلَيَّ فَلَنْ أَكُونَ ظَهِيرًا لِلْمُجْرِمِينَ",
    "transliteration": "Rabbi bimâ en‘amte aleyye felen ekûne zahîren li’l-mücrimîn.",
    "translation": {
      "tr": "Rabbim! Bana lütfettiğin nimetler hakkı için, bundan sonra asla günahkârlara ve suçlulara arka çıkmayacağım.",
      "en": "My Lord, for the favor You bestowed upon me, I will never be an assistant to the criminals.",
      "ar": "ربّ، بما أنعمت به عليّ لن أكون أبدًا عونًا للمجرمين.",
      "de": "Mein Herr, für die Gnade, die Du mir erwiesen hast, werde ich niemals den Übeltätern beistehen.",
      "fr": "Seigneur, en reconnaissance de Ta faveur envers moi, je ne prêterai jamais main-forte aux criminels.",
      "es": "Señor mío, por el favor que me has concedido, jamás apoyaré a los malhechores.",
      "ru": "Господь мой, за милость, которую Ты мне оказал, я никогда не стану помогать преступникам.",
      "ur": "میرے رب! تو نے مجھ پر جو احسان فرمایا ہے اس کے شکر میں اب میں کبھی مجرموں کا مددگار نہیں بنوں گا۔"
    },
    "lesson": {
      "tr": "Allah’ın nimetlerine şükrün en güzel yolunun doğruluktan yana durmak olduğunu hatırlatır.",
      "en": "True gratitude means never supporting injustice.",
      "ar": "من شكر النعمة ألا نعين على الظلم.",
      "de": "Dankbarkeit zeigt sich darin, dass man Unrecht nicht unterstützt.",
      "fr": "La gratitude se manifeste par le refus de soutenir l’injustice.",
      "es": "La gratitud se expresa al negarse a colaborar en la injusticia.",
      "ru": "Благодарность проявляется в отказе поддерживать несправедливость.",
      "ur": "ظلم میں ساتھ نہ دینا بھی شکر کا اظہار ہے۔"
    }
  },
  {
    "id": "pd-24",
    "prophetName": "Hz. Süleymân (a.s.)",
    "surahAyah": "Sâd Suresi, 35",
    "title": {
      "tr": "Bağışlanma ve Eşsiz Lütuf İsteme Duası",
      "en": "Prayer for Forgiveness & Unmatched Blessing",
      "ar": "المغفرة وطلب ملك فريد",
      "de": "Vergebung und ein einzigartiges Reich",
      "fr": "Le pardon et un royaume sans pareil",
      "es": "Perdón y un reino sin igual",
      "ru": "Прощение и небывалая власть",
      "ur": "مغفرت اور بے مثال بادشاہی"
    },
    "arabicText": "رَبِّ اغْفِرْ لِي وَهَبْ لِي مُلْكًا لَا يَنْبَغِي لِأَحَدٍ مِنْ بَعْدِي إِنَّكَ أَنْتَ الْوَهَّابُ",
    "transliteration": "Rabbiğfir lî ve heb lî mülken lâ yenbağî li-ehadin min ba‘dî, inneke ente’l-Vehhâb.",
    "translation": {
      "tr": "Rabbim! Beni bağışla ve bana benden sonra kimseye nasip olmayacak bir mülk (lütuf ve imkân) ver. Şüphesiz Sen karşılıksız çokça bağışlayansın (Vehhâb).",
      "en": "My Lord, forgive me and grant me a kingdom such as will not belong to anyone after me. Indeed, You are the Bestower.",
      "ar": "ربّ، اغفر لي وامنحني ملكًا لا يكون لأحد من بعدي، فأنت كثير العطاء.",
      "de": "Mein Herr, vergib mir und schenke mir ein Reich, wie es nach mir niemandem zustehen wird. Du bist der freigebige Geber.",
      "fr": "Seigneur, pardonne-moi et accorde-moi un royaume que nul après moi ne pourra posséder. C’est Toi le Grand Donateur.",
      "es": "Señor mío, perdóname y concédeme un reino que nadie después de mí pueda poseer. Tú eres el gran Dador.",
      "ru": "Господь мой, прости меня и даруй мне власть, какой не будет ни у кого после меня. Ты — Щедро Дарующий.",
      "ur": "میرے رب! مجھے بخش دے اور مجھے ایسی بادشاہی عطا فرما جو میرے بعد کسی کو میسر نہ ہو۔ بے شک تو ہی بہت عطا فرمانے والا ہے۔"
    },
    "lesson": {
      "tr": "Hz. Süleymân’ın önce mağfiret dileyip ardından Vehhâb ismiyle büyük lütuf istemesi.",
      "en": "Seeking forgiveness first and then asking Allah with utmost generosity.",
      "ar": "يبدأ سليمان بطلب المغفرة قبل أن يسأل الله الملك.",
      "de": "Salomo bittet zuerst um Vergebung, dann um ein Reich.",
      "fr": "Salomon demande d’abord le pardon, puis un royaume.",
      "es": "Salomón pide primero perdón y después un reino.",
      "ru": "Сулейман сначала просит прощения, а затем власти.",
      "ur": "حضرت سلیمان بادشاہی سے پہلے مغفرت مانگتے ہیں۔"
    }
  },
  {
    "id": "pd-25",
    "prophetName": "Hz. Îsâ (a.s.)",
    "surahAyah": "Mâide Suresi, 118",
    "title": {
      "tr": "Hz. Îsâ’nın Ümmeti İçin Şefkat ve Bağışlanma Niyazı",
      "en": "Prophet Isa’s Compassionate Intercession",
      "ar": "تفويض عيسى أمر قومه إلى الله",
      "de": "Jesus überlässt Allah das Urteil",
      "fr": "Jésus s’en remet au jugement de Dieu",
      "es": "Jesús deja el juicio en manos de Dios",
      "ru": "Иса вверяет суд Аллаху",
      "ur": "حضرت عیسیٰ کا فیصلہ اللہ کے سپرد کرنا"
    },
    "arabicText": "إِنْ تُعَذِّبْهُمْ فَإِنَّهُمْ عِبَادُكَ وَإِنْ تَغْفِرْ لَهُمْ فَإِنَّكَ أَنْتَ الْعَزِيزُ الْحَكِيمُ",
    "transliteration": "İn tüazzibhüm feinnehüm ibâdük, ve in tağfir lehüm feinneke ente’l-Azîzü’l-Hakîm.",
    "translation": {
      "tr": "Eğer onlara azap edersen, şüphesiz onlar Senin kullarındır; eğer onları bağışlarsan, şüphesiz Sen mutlak güç sahibi (Azîz) ve hikmet sahibisin (Hakîm).",
      "en": "If You should punish them, indeed they are Your servants; but if You forgive them, indeed it is You who is the Exalted in Might, the Wise.",
      "ar": "إن عاقبتهم فهم عبادك، وإن غفرت لهم فأنت العزيز الحكيم.",
      "de": "Wenn Du sie bestrafst, so sind sie Deine Diener. Wenn Du ihnen vergibst, so bist Du der Allmächtige, der Weise.",
      "fr": "Si Tu les châties, ils sont Tes serviteurs. Et si Tu leur pardonnes, Tu es le Tout-Puissant, le Sage.",
      "es": "Si los castigas, son Tus siervos. Y si los perdonas, Tú eres el Poderoso, el Sabio.",
      "ru": "Если Ты накажешь их, то ведь они — Твои рабы. Если же Ты простишь их, то Ты — Могущественный, Мудрый.",
      "ur": "اگر تو انہیں عذاب دے تو وہ تیرے بندے ہیں اور اگر تو انہیں بخش دے تو بے شک تو ہی غالب، حکمت والا ہے۔"
    },
    "lesson": {
      "tr": "Hz. Îsâ, hükmü Allah’a bırakır ve O’nun kudretini ve hikmetini anar.",
      "en": "Jesus leaves judgement to Allah and acknowledges His power and wisdom.",
      "ar": "يفوّض عيسى الحكم إلى الله ويذكر عزته وحكمته.",
      "de": "Jesus vertraut auf Allahs Urteil und erkennt Seine Macht und Weisheit an.",
      "fr": "Jésus laisse le jugement à Dieu et reconnaît Sa puissance et Sa sagesse.",
      "es": "Jesús deja el juicio en manos de Dios y reconoce Su poder y sabiduría.",
      "ru": "Иса оставляет решение за Аллахом и признаёт Его могущество и мудрость.",
      "ur": "حضرت عیسیٰ فیصلہ اللہ کے سپرد کرتے ہیں اور اس کی قدرت اور حکمت کا ذکر کرتے ہیں۔"
    }
  },
  {
    "id": "pd-26",
    "prophetName": "Hz. Muhammed (s.a.v.)",
    "surahAyah": "Mü’minûn Suresi, 118",
    "title": {
      "tr": "Merhametlilerin En Hayırlısından Af ve Rahmet Duası",
      "en": "Asking the Best of the Merciful for Pardon",
      "ar": "المغفرة والرحمة من خير الراحمين",
      "de": "Vergebung und Erbarmen vom Barmherzigsten",
      "fr": "Pardon et compassion du plus Miséricordieux",
      "es": "Perdón y compasión del más Misericordioso",
      "ru": "Прощение и милость от Милосерднейшего",
      "ur": "سب سے بڑھ کر رحم فرمانے والے سے دعا"
    },
    "arabicText": "رَبِّ اغْفِرْ وَارْحَمْ وَأَنْتَ خَيْرُ الرَّاحِمِينَ",
    "transliteration": "Rabbiğfir verham ve ente hayru’r-râhimîn.",
    "translation": {
      "tr": "Rabbim! Bağışla ve merhamet et; şüphesiz Sen merhamet edenlerin en hayırlısısın.",
      "en": "My Lord, forgive and have mercy, and You are the best of the merciful.",
      "ar": "ربّ، اغفر وارحم، فأنت خير من يرحم.",
      "de": "Mein Herr, vergib und erbarme Dich. Du bist der Beste unter den Barmherzigen.",
      "fr": "Seigneur, pardonne et fais miséricorde. Tu es le meilleur de ceux qui font miséricorde.",
      "es": "Señor mío, perdona y ten misericordia. Tú eres el mejor de los misericordiosos.",
      "ru": "Господь мой, прости и помилуй. Ты — лучший из милующих.",
      "ur": "میرے رب! بخش دے اور رحم فرما، تو سب سے بہتر رحم فرمانے والا ہے۔"
    },
    "lesson": {
      "tr": "Mü’minûn suresinin son ayeti; her vakit dile getirilebilecek en özlü rahmet yakarışı.",
      "en": "The closing verse of Surah al-Mu’minun, concise and full of mercy.",
      "ar": "دعاء قصير يجمع بين المغفرة والرحمة.",
      "de": "Eine kurze Bitte um Vergebung und Erbarmen.",
      "fr": "Une brève demande de pardon et de miséricorde.",
      "es": "Una breve súplica de perdón y misericordia.",
      "ru": "Краткая просьба о прощении и милости.",
      "ur": "اس مختصر دعا میں مغفرت اور رحمت مانگی گئی ہے۔"
    }
  },
  {
    "id": "pd-27",
    "prophetName": "Hz. Muhammed (s.a.v.)",
    "surahAyah": "Enbiyâ Suresi, 112",
    "title": {
      "tr": "Hak ile Hüküm ve Rahmân’dan Yardım Duası",
      "en": "Seeking True Judgment & Help from the Most Merciful",
      "ar": "الحكم بالحق والاستعانة بالرحمن",
      "de": "Wahres Urteil und Hilfe des Allerbarmers",
      "fr": "Jugement en vérité et secours du Tout Miséricordieux",
      "es": "Juicio justo y ayuda del Misericordioso",
      "ru": "Справедливый суд и помощь Милостивого",
      "ur": "حق کا فیصلہ اور رحمٰن سے مدد"
    },
    "arabicText": "رَبِّ احْكُمْ بِالْحَقِّ وَرَبُّنَا الرَّحْمٰنُ الْمُسْتَعَانُ عَلَى مَا تَصِفُونَ",
    "transliteration": "Rabbi’hküm bi’l-hakk, ve Rabbüne’r-Rahmânü’l-müsteânü alâ mâ tesıfûn.",
    "translation": {
      "tr": "Rabbim! Hak ile hükmet. Bizim Rabbimiz, sizin yakıştırdığınız (iftiralara) karşı kendisinden yardım istenen Rahmân’dır.",
      "en": "My Lord, judge in truth. And our Lord is the Most Merciful, the one whose help is sought against what you describe.",
      "ar": "ربّ، اقضِ بالحق، وربنا الرحمن هو الذي نطلب منه العون على ما تصفون.",
      "de": "Mein Herr, urteile nach der Wahrheit. Unser Herr ist der Allerbarmer, den wir um Hilfe gegen eure Behauptungen bitten.",
      "fr": "Seigneur, juge en toute vérité. Notre Seigneur est le Tout Miséricordieux, dont nous implorons l’aide face à vos affirmations.",
      "es": "Señor mío, juzga con verdad. Nuestro Señor es el Misericordioso, a quien pedimos ayuda frente a lo que afirmáis.",
      "ru": "Господь мой, рассуди по истине. Наш Господь — Милостивый, у Которого мы просим помощи против того, что вы приписываете.",
      "ur": "میرے رب! حق کے ساتھ فیصلہ فرما۔ ہمارا رب رحمٰن ہے، اسی سے ان باتوں کے مقابلے میں مدد مانگی جاتی ہے جو تم بیان کرتے ہو۔"
    },
    "lesson": {
      "tr": "İftira, dedikodu ve haksız ithamlar karşısında hükmü Rahmân’a havale etme duası.",
      "en": "Entrusting truth and defense against slander solely to the Most Merciful.",
      "ar": "عند الافتراء نطلب من الله العدل والعون.",
      "de": "Bei falschen Anschuldigungen bitten wir Allah um Gerechtigkeit und Hilfe.",
      "fr": "Face à la calomnie, on demande à Dieu justice et secours.",
      "es": "Ante la calumnia pedimos a Dios justicia y ayuda.",
      "ru": "При клевете мы просим Аллаха о справедливости и помощи.",
      "ur": "تہمت کا سامنا ہو تو اللہ سے انصاف اور مدد مانگی جاتی ہے۔"
    }
  }
];
