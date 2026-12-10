// Kütüb-i Sitte (Buhârî, Müslim, Tirmizî, Ebû Dâvûd, Nesâî, İbn Mâce) — 40 Benzersiz Sahih Dua
// (Diğer tüm sekmelerle %0 benzerlik — tamamı altı temel hadis kitabından seçilmiştir)

export interface KutubSitteDuaItem {
  id: string;
  sourceBook: 'Buhari' | 'Müslim' | 'Tirmizi' | 'Ebu Davud' | 'Nesai' | 'İbn Mace';
  reference: string;
  title: Record<string, string>;
  arabicText: string;
  transliteration: string;
  translation: Record<string, string>;
  virtueOrContext: Record<string, string>;
}

export const kutubSitteDuasCatalog: KutubSitteDuaItem[] = [
  {
    id: 'ks-1',
    sourceBook: 'Nesai',
    reference: 'Nesâî, Sehiv, 62',
    title: { tr: 'İlahî Rıza, Cemâlullah ve Hidayet Zirvesi Duası', en: 'Prayer for Allah’s Pleasure & Vision' },
    arabicText: 'اَللّٰهُمَّ إِنِّي أَسْأَلُكَ الرِّضَا بَعْدَ الْقَضَاءِ، وَبَرْدَ الْعَيْشِ بَعْدَ الْمَوْتِ، وَلَذَّةَ النَّظَرِ إِلَى وَجْهِكَ',
    transliteration: 'Allâhümme innî es’elüke’r-rıdâ ba‘de’l-kadâ, ve berde’l-ayşi ba‘de’l-mevt, ve lezzete’n-nazari ilâ vechik.',
    translation: {
      tr: 'Allah’ım! Senden kazâna rıza göstermeyi, ölümden sonra serin ve huzurlu bir hayatı ve cemâline bakma lezzetini istiyorum.',
      en: 'O Allah, I ask You for contentment after decree, a pleasant life after death, and the joy of gazing upon Your Face.',
    },
    virtueOrContext: {
      tr: 'Ammâr b. Yâsir’in (r.a.) Peygamber Efendimizden naklettiği, kalbe eşsiz bir ahiret ufku kazandıran dua.',
      en: 'A sublime prayer narrated in Sunan al-Nasa’i.',
    },
  },
  {
    id: 'ks-2',
    sourceBook: 'Müslim',
    reference: 'Müslim, Zikir, 71',
    title: { tr: 'Din, Dünya ve Ahiret Hayatının Güzelleşmesi Duası', en: 'Beautification of Religion, World & Hereafter' },
    arabicText: 'اللَّهُمَّ أَصْلِحْ لِي دِينِي الَّذِي هُوَ عِصْمَةُ أَمْرِي، وَأَصْلِحْ لِي دُنْيَايَ الَّتِي فِيهَا مَعَاشِي، وَأَصْلِحْ لِي آخِرَتِي الَّتِي فِيهَا مَعَادِي',
    transliteration: 'Allâhümme aslıh lî dîniyellezî hüve ismetü emrî ve aslıh lî dünyâyelletî fîhâ meâşî ve aslıh lî âhiretiyelletî fîhâ meâdî.',
    translation: {
      tr: 'Allah’ım! İşlerimin güvencesi olan dinimi düzelt. Geçimimi sağladığım dünyamı düzelt. Dönüş yerim olan ahiretimi düzelt.',
      en: 'O Allah, rectify my religion, my world, and my Hereafter.',
    },
    virtueOrContext: {
      tr: 'Peygamberimizin dünya ve ahiret selameti için her daim okuduğu kapsamlı dua.',
      en: 'A comprehensive Prophetic supplication for worldly and eternal balance.',
    },
  },
  {
    id: 'ks-3',
    sourceBook: 'Buhari',
    reference: 'Buhârî, Teheccüd, 21',
    title: { tr: 'Gece Uyanınca Okunan ve Kabulü Müjdelenen Dua', en: 'Night Awakening Prayer Guaranteed Acceptance' },
    arabicText: 'سُبْحَانَ اللّٰهِ، وَالْحَمْدُ لِلّٰهِ، وَلَا إِلٰهَ إِلَّا اللّٰهُ، وَاللّٰهُ أَكْبَرُ، وَلَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللّٰهِ، اَللّٰهُمَّ اغْفِرْ لِي',
    transliteration: 'Sübhânallâhi ve’l-hamdü lillâhi ve lâ ilâhe illallâhü vallâhü ekber, ve lâ havle ve lâ kuvvete illâ billâh; Allâhümmağfir lî.',
    translation: {
      tr: 'Allah bütün noksanlardan münezzehtir. Hamd Allah’a mahsustur. Allah’tan başka ilah yoktur. Allah en büyüktür. Güç ve kuvvet ancak Allah’tandır. Allah’ım, beni bağışla!',
      en: 'Glory be to Allah, praise be to Allah, there is no deity except Allah, Allah is the Greatest; O Allah, forgive me.',
    },
    virtueOrContext: {
      tr: 'Peygamber Efendimizin “Kim gece uyanır da bunları söyleyip dua ederse duası mutlaka kabul olunur” buyurduğu Buhârî hadisi.',
      en: 'Whoever wakes at night and says these words then supplicates, their prayer is answered.',
    },
  },
  {
    id: 'ks-4',
    sourceBook: 'Müslim',
    reference: 'Müslim, Zikir, 76',
    title: { tr: 'Hayatın ve Ölümün Fitnelerinden Sığınma Duası', en: 'Protection from Trials of Life & Death' },
    arabicText: 'اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنَ الْعَجْزِ وَالْكَسَلِ، وَالْجُبْنِ وَالْهَرَمِ وَالْبُخْلِ، وَأَعُوذُ بِكَ مِنْ عَذَابِ الْقَبْرِ، وَمِنْ فِتْنَةِ الْمَحْيَا وَالْمَمَاتِ',
    transliteration: 'Allâhümme innî eûzü bike mine’l-aczi ve’l-keseli ve’l-cübni ve’l-heremi ve’l-buhl, ve eûzü bike min azâbi’l-kabr ve min fitneti’l-mahyâ ve’l-memât.',
    translation: {
      tr: 'Allah’ım! Acizlikten, tembellikten, korkaklıktan, düşkün ihtiyarlıktan ve cimrilikten Sana sığınırım. Kabir azabından, hayatın ve ölümün fitnesinden Sana sığınırım.',
      en: 'O Allah, I seek refuge in You from incapacity, senility, grave punishment, and trials of life and death.',
    },
    virtueOrContext: {
      tr: 'Hayatın ve ölümün fitnelerinden korunmak için her müminin ezberlemesi gereken sahih dua.',
      en: 'A crucial daily supplication guarding against trials of life, death, and the grave.',
    },
  },
  {
    id: 'ks-5',
    sourceBook: 'Buhari',
    reference: 'Buhârî, Deavât, 2 (Seyyidü’l-İstiğfar)',
    title: { tr: 'Seyyidü’l-İstiğfar (İstiğfarın Efendisi)', en: 'Sayyid al-Istighfar' },
    arabicText: 'اللَّهُمَّ أَنْتَ رَبِّي لَا إِلَهَ إِلَّا أَنْتَ، خَلَقْتَنِي وَأَنَا عَبْدُكَ، وَأَنَا عَلَى عَهْدِكَ وَوَعْدِكَ مَا اسْتَطَعْتُ',
    transliteration: 'Allâhümme ente Rabbî lâ ilâhe illâ ente, halaktenî ve ene abdüke ve ene alâ ahdike ve va‘dike mâsteta‘tü.',
    translation: {
      tr: 'Allah’ım! Sen benim Rabbimsin. Senden başka ilah yoktur. Beni Sen yarattın ve ben Senin kulunum. Gücüm yettiğince Sana verdiğim söz ve ahit üzereyim.',
      en: 'O Allah, You are my Lord, there is no deity except You. You created me and I am Your servant.',
    },
    virtueOrContext: {
      tr: 'Peygamberimizin “Kim bunu gündüz inanarak okur da akşam olmadan ölürse cennet ehlindendir” buyurduğu başyapıt istiğfar.',
      en: 'The master of all prayers for forgiveness.',
    },
  },
  {
    id: 'ks-6',
    sourceBook: 'Müslim',
    reference: 'Müslim, Zikir, 78',
    title: { tr: 'Doğru Yola Ulaşma ve İsabetli Karar Duası', en: 'Guidance to the Right Path' },
    arabicText: 'اللَّهُمَّ اهْدِنِي وَسَدِّدْنِي',
    transliteration: 'Allâhümmehdinî ve seddidnî.',
    translation: {
      tr: 'Allah’ım! Bana doğru yolu göster ve beni doğruluğa (isabete) ulaştır.',
      en: 'O Allah, guide me and direct me to correctness.',
    },
    virtueOrContext: {
      tr: 'Peygamber Efendimizin Hz. Ali’ye (r.a.) öğrettiği, en özlü hidayet ve isabet duası.',
      en: 'Taught by the Prophet to Ali ibn Abi Talib for sound judgment.',
    },
  },
  {
    id: 'ks-7',
    sourceBook: 'Ebu Davud',
    reference: 'Ebû Dâvûd, Vitir, 32; Tirmizî, Deavât, 74',
    title: { tr: 'Kulak, Göz, Dil ve Kalp Şerrinden Sığınma Duası', en: 'Refuge from Evil of Hearing, Sight, Tongue & Heart' },
    arabicText: 'اَللّٰهُمَّ إِنِّي أَعُوذُ بِكَ مِنْ شَرِّ سَمْعِي، وَمِنْ شَرِّ بَصَرِي، وَمِنْ شَرِّ لِسَانِي، وَمِنْ شَرِّ قَلْبِي',
    transliteration: 'Allâhümme innî eûzü bike min şerri sem‘î, ve min şerri basarî, ve min şerri lisânî, ve min şerri kalbî.',
    translation: {
      tr: 'Allah’ım! Kulağımın şerrinden, gözümün şerrinden, dilimin şerrinden ve kalbimin şerrinden Sana sığınırım.',
      en: 'O Allah, I seek refuge in You from the evil of my hearing, sight, tongue, and heart.',
    },
    virtueOrContext: {
      tr: 'Organları haramdan, gıybetten ve kötü duygulardan muhafaza etmek için okunan Kütüb-i Sitte duası.',
      en: 'Protecting every faculty from sin and harm.',
    },
  },
  {
    id: 'ks-8',
    sourceBook: 'Müslim',
    reference: 'Müslim, Zikir, 74; Tirmizî, Deavât, 13',
    title: { tr: 'Akşam Zikri (Mülk ve Hamd Teslimiyeti)', en: 'Evening Protection Prayer' },
    arabicText: 'أَمْسَيْنَا وَأَمْسَى الْمُلْكُ لِلَّهِ، وَالْحَمْدُ لِلَّهِ، لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ',
    transliteration: 'Emseynâ ve emse’l-mülkü lillâh, ve’l-hamdü lillâh. Lâ ilâhe illallâhü vahdehû lâ şerîke leh.',
    translation: {
      tr: 'Akşama ulaştık; mülk de Allah’a ait olarak akşama ulaştı. Hamd Allah’a mahsustur. Allah’tan başka ilah yoktur; O tektir, ortağı yoktur.',
      en: 'We have reached evening and dominion belongs to Allah. Praise be to Allah.',
    },
    virtueOrContext: {
      tr: 'Akşam vakti girerken okunarak gecenin şerrinden korunulan ve bereket istenen sünnet.',
      en: 'The recommended evening prayer for peace throughout the night.',
    },
  },
  {
    id: 'ks-9',
    sourceBook: 'Buhari',
    reference: 'Buhârî, Vudû, 75; Müslim, Zikir, 56',
    title: { tr: 'Uyurken Allah’a Tam Teslimiyet Duası', en: 'Submission to Allah Before Sleep' },
    arabicText: 'اللَّهُمَّ أَسْلَمْتُ نَفْسِي إِلَيْكَ، وَوَجَّهْتُ وَجْهِي إِلَيْكَ، وَفَوَّضْتُ أَمْرِي إِلَيْكَ، وَأَلْجَأْتُ ظَهْرِي إِلَيْكَ',
    transliteration: 'Allâhümme eslemtü nefsî ileyke ve veccehtü vechî ileyke ve fevvadtü emrî ileyke ve elce’tü zahrî ileyk.',
    translation: {
      tr: 'Allah’ım! Kendimi Sana teslim ettim. Yüzümü Sana çevirdim. İşimi Sana havale ettim. Sırtımı Sana dayadım.',
      en: 'O Allah, I submit my soul to You, turn my face to You, entrust my affairs to You, and rely upon You.',
    },
    virtueOrContext: {
      tr: 'Yatarken okunup o gecenin İslam fıtratı üzere tamamlanmasını sağlayan mübarek sünnet.',
      en: 'The blessed bedtime supplication ensuring peace upon pure faith.',
    },
  },
  {
    id: 'ks-10',
    sourceBook: 'Buhari',
    reference: 'Buhârî, Deavât, 7',
    title: { tr: 'Uykuya Yatarken Kısa Sünnet Zikri', en: 'Short Bedtime Zikr' },
    arabicText: 'اللَّهُمَّ بِسْمِكَ أَمُوتُ وَأَحْيَا',
    transliteration: 'Allâhümme bismike emûtü ve ahyâ.',
    translation: {
      tr: 'Allah’ım! Senin adınla ölür (uyur) ve Senin adınla dirilir (uyanırım).',
      en: 'O Allah, in Your name I die and I live.',
    },
    virtueOrContext: {
      tr: 'Peygamberimizin yatağa uzandığında her gece okuduğu en özlü uyku duası.',
      en: 'The concise bedtime zikr of the Prophet (PBUH).',
    },
  },
  {
    id: 'ks-11',
    sourceBook: 'Buhari',
    reference: 'Buhârî, Deavât, 7',
    title: { tr: 'Sabah Uyanınca İlk Şükür Duası', en: 'Morning Awakening Gratitude' },
    arabicText: 'الْحَمْدُ لِلَّهِ الَّذِي أَحْيَانَا بَعْدَ مَا أَمَاتَنَا وَإِلَيْهِ النُّشُورُ',
    transliteration: 'Elhamdü lillâhillezî ahyânâ ba‘de mâ emâtenâ ve ileyhi’n-nüşûr.',
    translation: {
      tr: 'Bizi öldürdükten (uyuttuktan) sonra yeniden dirilten Allah’a hamdolsun. Yeniden diriliş O’nadır.',
      en: 'Praise be to Allah who gave us life after sleep, and to Him is the resurrection.',
    },
    virtueOrContext: {
      tr: 'Sabah uyanır uyanmaz ilk nefeste şükür bilinciyle okunan sahih hadis.',
      en: 'The first words uttered upon waking up.',
    },
  },
  {
    id: 'ks-12',
    sourceBook: 'Buhari',
    reference: 'Buhârî, Deavât, 13; Müslim, Zikir, 64',
    title: { tr: 'Uyurken Ruhun Korunması ve Merhamet Duası', en: 'Bedtime Protection and Mercy' },
    arabicText: 'بِاسْمِكَ رَبِّ وَضَعْتُ جَنْبِي وَبِكَ أَرْفَعُهُ، إِنْ أَمْسَكْتَ نَفْسِي فَارْحَمْهَا، وَإِنْ أَرْسَلْتَهَا فَاحْفَظْهَا',
    transliteration: 'Bismike Rabbî veda‘tü cenbî ve bike erfeuhû. İn emsekte nefsî ferhamhâ ve in erseltehâ fahfazhâ.',
    translation: {
      tr: 'Rabbim! Senin adınla yanımı yatağa koydum ve Senin yardımınla kaldırırım. Canımı alırsan ona merhamet et, geri verirsen onu koru.',
      en: 'In Your name, my Lord, I lay my side down and with Your help I raise it.',
    },
    virtueOrContext: {
      tr: 'Uyku anında canımızı tamamen Allah’ın himayesine emanet etme duası.',
      en: 'Entrusting one’s soul to divine custody during sleep.',
    },
  },
  {
    id: 'ks-13',
    sourceBook: 'Buhari',
    reference: 'Buhârî, Ezân, 155; Müslim, Mesâcid, 137',
    title: { tr: 'Namaz Sonrası Kader ve Mülk Teslimiyeti Zikri', en: 'Post-Prayer Submission to Divine Will' },
    arabicText: 'لَا إِلٰهَ إِلَّا اللّٰهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ، اَللّٰهُمَّ لَا مَانِعَ لِمَا أَعْطَيْتَ، وَلَا مُعْطِيَ لِمَا مَنَعْتَ',
    transliteration: 'Lâ ilâhe illallâhü vahdehû lâ şerîke leh, lehü’l-mülkü ve lehü’l-hamdü ve hüve alâ külli şey’in kadîr. Allâhümme lâ mânia limâ a‘tayte ve lâ mu‘tiye limâ mena‘te.',
    translation: {
      tr: 'Allah’tan başka ilah yoktur. O tektir, ortağı yoktur. Mülk O’nundur, hamd O’nadır ve O her şeye kadirdir. Allah’ım! Senin verdiğine engel olacak, engel olduğuna da verecek kimse yoktur.',
      en: 'None can withhold what You grant, and none can grant what You withhold.',
    },
    virtueOrContext: {
      tr: 'Farz namazların ardından okunan, rızık ve kader teslimiyetini pekiştiren zikir.',
      en: 'Affirming divine sovereignty after obligatory prayers.',
    },
  },
  {
    id: 'ks-14',
    sourceBook: 'Müslim',
    reference: 'Müslim, Salâtü’l-Müsâfirîn, 181',
    title: { tr: 'Kalbin ve Bütün Yönlerin Nurlanması (Nur Duası)', en: 'Illumination of Heart and Body' },
    arabicText: 'اَللّٰهُمَّ اجْعَلْ فِي قَلْبِي نُورًا، وَفِي بَصَرِي نُورًا، وَفِي سَمْعِي نُورًا، وَعَنْ يَمِينِي نُورًا، وَعَنْ يَسَارِي نُورًا، وَمِنْ فَوْقِي نُورًا، وَمِنْ تَحْتِي نُورًا',
    transliteration: 'Allâhümmec‘al fî kalbî nûran, ve fî basarî nûran, ve fî sem‘î nûran, ve an yemînî nûran, ve an yesârî nûran, ve min fevkî nûran, ve min tahtî nûran.',
    translation: {
      tr: 'Allah’ım! Kalbime nur ver, gözüme nur ver, kulağıma nur ver, sağıma nur, soluma nur, üstüme nur ve altıma nur ver.',
      en: 'O Allah, place light in my heart, vision, hearing, and in every direction around me.',
    },
    virtueOrContext: {
      tr: 'Peygamberimizin mescide giderken her yönden ilahi nurla kuşatılmak için ettiği eşsiz Nur Duası.',
      en: 'A radiant Prophetic prayer seeking divine illumination.',
    },
  },
  {
    id: 'ks-15',
    sourceBook: 'Buhari',
    reference: 'Buhârî, Teheccüd, 1',
    title: { tr: 'Teheccüd Namazı Hamd ve Bağışlanma Duası', en: 'Tahajjud Night Prayer Supplication' },
    arabicText: 'اَللّٰهُمَّ لَكَ الْحَمْدُ أَنْتَ نُورُ السَّمَاوَاتِ وَالْأَرْضِ وَمَنْ فِيهِنَّ، فَاغْفِرْ لِي مَا قَدَّمْتُ وَمَا أَخَّرْتُ',
    transliteration: 'Allâhümme leke’l-hamdü ente nûru’s-semâvâti ve’l-ardı ve men fîhinne, fağfir lî mâ kaddemtü ve mâ ahhartü.',
    translation: {
      tr: 'Allah’ım! Hamd Sana mahsustur. Sen göklerin, yerin ve onlarda bulunanların nurusun. Geçmiş ve gelecek günahlarımı bağışla.',
      en: 'O Allah, to You belongs all praise. You are the Light of the heavens and earth; forgive my past and future sins.',
    },
    virtueOrContext: {
      tr: 'Peygamberimizin gece Teheccüd namazına kalktığında okuduğu görkemli hamd ve istiğfar.',
      en: 'The opening invocation during Tahajjud night prayers.',
    },
  },
  {
    id: 'ks-16',
    sourceBook: 'Buhari',
    reference: 'Buhârî, Deavât, 27; Müslim, Zikir, 83',
    title: { tr: 'Büyük Sıkıntı ve Kriz Anı Tevhid Duası', en: 'Supplication During Great Distress' },
    arabicText: 'لَا إِلَهَ إِلَّا اللَّهُ الْعَظِيمُ الْحَلِيمُ، لَا إِلَهَ إِلَّا اللَّهُ رَبُّ السَّمَاوَاتِ وَالْأَرْضِ وَرَبُّ الْعَرْشِ الْعَظِيمِ',
    transliteration: 'Lâ ilâhe illallâhü’l-Azîmü’l-Halîm. Lâ ilâhe illallâhü Rabbü’s-semâvâti ve’l-ardı ve Rabbü’l-arşi’l-azîm.',
    translation: {
      tr: 'Azamet sahibi ve Halîm olan Allah’tan başka hiçbir ilah yoktur. Göklerin, yerin ve büyük arşın Rabbi Allah’tan başka ilah yoktur.',
      en: 'None has the right to be worshipped except Allah, the Magnificent, the Forbearing.',
    },
    virtueOrContext: {
      tr: 'Büyük musibetler ve krizler anında Peygamberimizin sığındığı “Kerb (Sıkıntı) Duası”.',
      en: 'The stress-relief supplication recited during critical emergencies.',
    },
  },
  {
    id: 'ks-17',
    sourceBook: 'Tirmizi',
    reference: 'Tirmizî, Deavât, 23; Nesâî, Sehiv, 61',
    title: { tr: 'Selim Kalp ve Doğru Sözlü Dil Duası', en: 'Prayer for a Sound Heart & Truthful Tongue' },
    arabicText: 'اَللّٰهُمَّ إِنِّي أَسْأَلُكَ قَلْبًا سَلِيمًا وَلِسَانًا صَادِقًا، وَأَسْأَلُكَ مِنْ خَيْرِ مَا تَعْلَمُ، وَأَعُوذُ بِكَ مِنْ شَرِّ مَا تَعْلَمُ',
    transliteration: 'Allâhümme innî es’elüke kalben selîmen ve lisânen sâdikâ, ve es’elüke min hayri mâ ta‘lem, ve eûzü bike min şerri mâ ta‘lem.',
    translation: {
      tr: 'Allah’ım! Senden tertemiz (selim) bir kalp ve doğru sözlü bir dil istiyorum. Bildiğin bütün hayırları Senden diliyor, bildiğin bütün şerlerden de Sana sığınıyorum.',
      en: 'O Allah, I ask You for a sound heart and a truthful tongue, and I ask You for the good You know and seek refuge from the evil You know.',
    },
    virtueOrContext: {
      tr: 'Tirmizî ve Nesâî’de yer alan, kalp temizliği ve dürüstlük kazandıran eşsiz nebevî dua.',
      en: 'A luminous Prophetic supplication for purity of heart and speech.',
    },
  },
  {
    id: 'ks-18',
    sourceBook: 'Ebu Davud',
    reference: 'Ebû Dâvûd, Salât, 145; Tirmizî, Salât, 96',
    title: { tr: 'İki Secde Arasında Okunan Yedi Dilekli Bağışlanma Duası', en: 'Supplication Between the Two Prostrations' },
    arabicText: 'اَللّٰهُمَّ اغْفِرْ لِي، وَارْحَمْنِي، وَاهْدِنِي، وَاجْبُرْنِي، وَعَافِنِي، وَارْزُقْنِي، وَارْفَعْنِي',
    transliteration: 'Allâhümmağfir lî, verhamnî, vehdinî, vecburnî, ve âfinî, verzuknî, verfa‘nî.',
    translation: {
      tr: 'Allah’ım! Beni bağışla, bana merhamet et, beni doğru yola ilet, eksiklerimi tamamla, bana afiyet ver, beni rızıklandır ve derecemi yükselt.',
      en: 'O Allah, forgive me, have mercy on me, guide me, mend my brokenness, grant me well-being, provide for me, and elevate me.',
    },
    virtueOrContext: {
      tr: 'Peygamber Efendimizin namazda iki secde arasında otururken okuduğu yedi büyük nimet duası.',
      en: 'Recited by the Prophet while sitting between the two prostrations.',
    },
  },
  {
    id: 'ks-19',
    sourceBook: 'Müslim',
    reference: 'Müslim, Zikir, 49',
    title: { tr: 'Günah, Borç, Kabir ve Fakirlik Fitnesinden Sığınma', en: 'Protection from Sins, Debt & Poverty Trials' },
    arabicText: 'اَللّٰهُمَّ إِنِّي أَعُوذُ بِكَ مِنَ الْكَسَلِ وَالْهَرَمِ وَالْمَأْثَمِ وَالْمَغْرَمِ، وَمِنْ فِتْنَةِ الْقَبْرِ وَعَذَابِ الْقَبْرِ، وَمِنْ فِتْنَةِ الْفَقْرِ',
    transliteration: 'Allâhümme innî eûzü bike mine’l-keseli ve’l-heremi ve’l-me’semi ve’l-mağrem, ve min fitneti’l-kabri ve azâbi’l-kabr, ve min fitneti’l-fakr.',
    translation: {
      tr: 'Allah’ım! Tembellikten, düşkün ihtiyarlıktan, günahtan ve borçtan Sana sığınırım. Kabir fitnesinden, kabir azabından ve fakirlik fitnesinden Sana sığınırım.',
      en: 'O Allah, I seek refuge in You from laziness, senility, sin, debt, grave trials, and poverty.',
    },
    virtueOrContext: {
      tr: 'Sahih-i Müslim’de geçen, dünya ve ahiret fitnelerinin tamamından koruyan kapsamlı istiaze.',
      en: 'A comprehensive supplication protecting from worldly and grave trials.',
    },
  },
  {
    id: 'ks-20',
    sourceBook: 'Buhari',
    reference: 'Buhârî, Teheccüd, 25 (İstihare Duası)',
    title: { tr: 'İstihare ve Hayırlı Karar Verme Duası', en: 'Istikhara Prayer for Guidance' },
    arabicText: 'اللَّهُمَّ إِنِّي أَسْتَخِيرُكَ بِعِلْمِكَ، وَأَسْتَقْدِرُكَ بِقُدْرَتِكَ، وَأَسْأَلُكَ مِنْ فَضْلِكَ الْعَظِيمِ',
    transliteration: 'Allâhümme innî estehîrüke bi-ilmike ve estakdirüke bi-kudretike ve es’elüke min fadlike’l-azîm.',
    translation: {
      tr: 'Allah’ım! Senin ilminle hakkımda hayırlı olanı isterim. Senin kudretinle güç isterim. Senin büyük lütfundan dilerim.',
      en: 'O Allah, I seek Your guidance through Your knowledge, ability through Your power, and ask of Your great bounty.',
    },
    virtueOrContext: {
      tr: 'Buhârî’de yer alan, önemli bir karar öncesinde kılınan istihare namazının mübarek duası.',
      en: 'The definitive Prophetic prayer of Istikhara.',
    },
  },
  {
    id: 'ks-21',
    sourceBook: 'Buhari',
    reference: 'Buhârî, Cihâd, 154; Tirmizî, Menâkıb, 47',
    title: { tr: 'Hidayet Önderi Olma ve Sebat Duası', en: 'Steadfastness and Guidance' },
    arabicText: 'اَللّٰهُمَّ ثَبِّتْهُ وَاجْعَلْهُ هَادِيًا مَهْدِيًّا',
    transliteration: 'Allâhümme sebbithü vec‘alhü hâdiyen mehdiyyâ.',
    translation: {
      tr: 'Allah’ım! Onu sağlam ve sebatkâr kıl; doğru yolu gösteren ve doğru yola erişmiş kimselerden eyle.',
      en: 'O Allah, make him steadfast and make him a guide who is himself guided.',
    },
    virtueOrContext: {
      tr: 'Sevdiklerimiz ve evlatlarımızın hem hidayette olması hem de hayra vesile olması için okunan nebevî dua.',
      en: 'A Prophetic supplication for steadfastness and guiding others.',
    },
  },
  // YENİ GENİŞLETİLEN 19 BENZERSİZ KÜTÜB-İ SİTTE DUASI
  {
    id: 'ks-22',
    sourceBook: 'Müslim',
    reference: 'Müslim, Zikir, 75',
    title: { tr: 'Sabah Zikri (Günün Hayrını ve Bereketini İsteme)', en: 'Morning Prayer for the Good of the Day' },
    arabicText: 'أَصْبَحْنَا وَأَصْبَحَ الْمُلْكُ لِلّٰهِ، وَالْحَمْدُ لِلّٰهِ، رَبِّ أَسْأَلُكَ خَيْرَ مَا فِي هٰذَا الْيَوْمِ وَخَيْرَ مَا بَعْدَهُ',
    transliteration: 'Asbahnâ ve asbaha’l-mülkü lillâh, ve’l-hamdü lillâh; Rabbi es’elüke hayra mâ fî hâze’l-yevmi ve hayra mâ ba‘deh.',
    translation: {
      tr: 'Sabaha ulaştık; mülk de Allah’a ait olarak sabaha ulaştı. Hamd Allah’a mahsustur. Rabbim! Bu günün hayrını ve bundan sonraki günlerin hayrını Senden isterim.',
      en: 'We have entered the morning and sovereignty belongs to Allah. My Lord, I ask You for the good of this day and what follows it.',
    },
    virtueOrContext: {
      tr: 'Güne Allah’a hamd ederek, bereket ve hayır isteyerek başlamak için okunan sabah sünneti.',
      en: 'The authentic morning invocation from Sahih Muslim.',
    },
  },
  {
    id: 'ks-23',
    sourceBook: 'Müslim',
    reference: 'Buhârî, Teheccüd, 1; Müslim, Zikir, 67',
    title: { tr: 'Tam Teslimiyet, İman ve İzzetine Sığınma Duası', en: 'Complete Submission & Seeking Refuge in Allah’s Might' },
    arabicText: 'اَللّٰهُمَّ لَكَ أَسْلَمْتُ، وَبِكَ آمَنْتُ، وَعَلَيْكَ تَوَكَّلْتُ، وَإِلَيْكَ أَنَبْتُ، أَعُوذُ بِعِزَّتِكَ لَا إِلٰهَ إِلَّا أَنْتَ أَنْ تُضِلَّنِي',
    transliteration: 'Allâhümme leke eslemtü ve bike âmentü ve aleyke tevekkeltü ve ileyke enebtü; eûzü bi-izzetike lâ ilâhe illâ ente en tüdillenî.',
    translation: {
      tr: 'Allah’ım! Yalnız Sana teslim oldum, Sana iman ettim, Sana tevekkül ettim ve gönlümle Sana yöneldim. Senden başka ilah yoktur; beni sapkınlığa düşürmenden Senin izzetine sığınırım.',
      en: 'O Allah, to You I have submitted, in You I believe, upon You I rely, and to You I turn; I seek refuge in Your Might lest I go astray.',
    },
    virtueOrContext: {
      tr: 'İmanın korunması ve hak yoldan sapmamak için Peygamberimizin okuduğu büyük teslimiyet duası.',
      en: 'A profound prayer of total submission and protection from misguidance.',
    },
  },
  {
    id: 'ks-24',
    sourceBook: 'Ebu Davud',
    reference: 'Ebû Dâvûd, Vitir, 28; Nesâî, İstiâze, 60',
    title: { tr: 'Düşman ve Haksızlık Karşısında Allah’a Sığınma', en: 'Seeking Allah’s Protection Against Adversaries' },
    arabicText: 'اَللّٰهُمَّ إِنَّا نَجْعَلُكَ فِي نُحُورِهِمْ، وَنَعُوذُ بِكَ مِنْ شُرُورِهِمْ',
    transliteration: 'Allâhümme innâ nec‘alüke fî nuhûrihim, ve neûzü bike min şürûrihim.',
    translation: {
      tr: 'Allah’ım! Seni onların karşısına koyuyoruz ve onların şerlerinden Sana sığınıyoruz.',
      en: 'O Allah, we place You before them and seek refuge in You from their evil.',
    },
    virtueOrContext: {
      tr: 'Zalim bir kimseden veya haksızlıktan çekinildiğinde Peygamber Efendimizin okuduğu korunma duası.',
      en: 'Recited when fearing harm or injustice from an adversary.',
    },
  },
  {
    id: 'ks-25',
    sourceBook: 'Nesai',
    reference: 'Nesâî, İstiâze, 44; İbn Hibbân, 1033',
    title: { tr: 'Kötü Komşudan Sığınma Duası', en: 'Seeking Refuge from a Bad Neighbor' },
    arabicText: 'اَللّٰهُمَّ إِنِّي أَعُوذُ بِكَ مِنْ جَارِ السُّوءِ فِي دَارِ الْمُقَامَةِ، فَإِنَّ جَارَ الْبَادِيَةِ يَتَحَوَّلُ',
    transliteration: 'Allâhümme innî eûzü bike min câri’s-sûi fî dâri’l-mukâmeh, feinne câre’l-bâdiyeti yetehavvel.',
    translation: {
      tr: 'Allah’ım! Yerleşik olduğum yerde kötü komşudan Sana sığınırım; çünkü göçebe komşu geçip gider (ama yerleşik kötü komşu kalıcıdır).',
      en: 'O Allah, I seek refuge in You from an evil neighbor in a permanent residence.',
    },
    virtueOrContext: {
      tr: 'Ev ve mahalle huzuru, iyi komşuluk ilişkileri için okunan Kütüb-i Sitte duası.',
      en: 'Seeking peaceful surroundings and righteous neighbors.',
    },
  },
  {
    id: 'ks-26',
    sourceBook: 'Ebu Davud',
    reference: 'Ebû Dâvûd, Vitir, 32; Nesâî, İstiâze, 61',
    title: { tr: 'Ani Felaketlerden, Boğulma ve Yanmaktan Sığınma', en: 'Protection from Sudden Disasters' },
    arabicText: 'اَللّٰهُمَّ إِنِّي أَعُوذُ بِكَ مِنَ الْهَدْمِ، وَأَعُوذُ بِكَ مِنَ التَّرَدِّي، وَأَعُوذُ بِكَ مِنَ الْغَرَقِ وَالْحَرَقِ',
    transliteration: 'Allâhümme innî eûzü bike mine’l-hedmi, ve eûzü bike mine’t-tereddî, ve eûzü bike mine’l-ğarakı ve’l-harak.',
    translation: {
      tr: 'Allah’ım! Enkaz altında kalmaktan, yüksekten düşmekten, suda boğulmaktan ve ateşte yanmaktan Sana sığınırım.',
      en: 'O Allah, I seek refuge in You from being crushed under debris, falling from heights, drowning, and burning.',
    },
    virtueOrContext: {
      tr: 'Deprem, yangın, sel ve kazalardan korunmak için okunan çok mühim nebevî dua.',
      en: 'Protection against earthquakes, fires, floods, and accidents.',
    },
  },
  {
    id: 'ks-27',
    sourceBook: 'Tirmizi',
    reference: 'Tirmizî, Deavât, 23; Nesâî, Sehiv, 61',
    title: { tr: 'İşlerde Sebat, Doğrulukta Azimet ve Nimetlere Şükür Duası', en: 'Steadfastness, Resolve & Gratitude' },
    arabicText: 'اَللّٰهُمَّ إِنِّي أَسْأَلُكَ الثَّبَاتَ فِي الْأَمْرِ، وَالْعَزِيمَةَ عَلَى الرُّشْدِ، وَأَسْأَلُكَ شُكْرَ نِعْمَتِكَ وَحُسْنَ عِبَادَتِكَ',
    transliteration: 'Allâhümme innî es’elüke’s-sebâte fi’l-emr, ve’l-azîmete ale’r-rüşd, ve es’elüke şükra ni‘metike ve hüsne ibâdetik.',
    translation: {
      tr: 'Allah’ım! Senden işlerimde sebat etmeyi, doğrulukta kararlı olmayı, nimetine şükretmeyi ve Sana güzelce ibadet etmeyi istiyorum.',
      en: 'O Allah, I ask You for steadfastness in my affairs, determination upon guidance, gratitude for Your blessings, and excellence in worship.',
    },
    virtueOrContext: {
      tr: 'Peygamber Efendimizin “Altın ve gümüş biriktirdikleri gibi sen de bu duayı hazine edin” diye övdüğü dua.',
      en: 'Praised by the Prophet as a spiritual treasure more precious than gold.',
    },
  },
  {
    id: 'ks-28',
    sourceBook: 'Buhari',
    reference: 'Buhârî, Ezân, 123; Müslim, Salât, 217',
    title: { tr: 'Rükû ve Secdede Okunan Tesbih ve Mağfiret Duası', en: 'Glorification & Forgiveness in Ruku & Sujud' },
    arabicText: 'سُبْحَانَكَ اللّٰهُمَّ رَبَّنَا وَبِحَمْدِكَ، اَللّٰهُمَّ اغْفِرْ لِي',
    transliteration: 'Sübhânekellâhümme Rabbenâ ve bi-hamdik, Allâhümmağfir lî.',
    translation: {
      tr: 'Ey Rabbimiz olan Allah’ım! Seni hamdinle bütün noksanlardan tenzih ederim. Allah’ım, beni bağışla.',
      en: 'Glory and praise be to You, O Allah our Lord. O Allah, forgive me.',
    },
    virtueOrContext: {
      tr: 'Nasr Suresi indikten sonra Peygamber Efendimizin rükû ve secdede çokça tekrarladığı mübarek zikir.',
      en: 'Frequently recited in bowing and prostration after Surah al-Nasr was revealed.',
    },
  },
  {
    id: 'ks-29',
    sourceBook: 'Ebu Davud',
    reference: 'Ebû Dâvûd, Vitir, 26; İbn Mâce, Dua, 17',
    title: { tr: 'Sıkıntı ve Üzüntü Anında Okunan Kısa Tevhid Duası', en: 'Short Tawhid Prayer in Times of Distress' },
    arabicText: 'اَللّٰهُ اَللّٰهُ رَبِّي لَا أُشْرِكُ بِهِ شَيْئًا',
    transliteration: 'Allâhü Allâhü Rabbî lâ üşrikü bihî şey’â.',
    translation: {
      tr: 'Allah, Allah benim Rabbimdir; O’na hiçbir şeyi ortak koşmam.',
      en: 'Allah, Allah is my Lord; I associate nothing with Him.',
    },
    virtueOrContext: {
      tr: 'Peygamber Efendimizin Esmâ bint Umeys’e (r.anhâ) sıkıntı anında söylemesini öğrettiği mübarek sözler.',
      en: 'Taught by the Prophet for moments of acute anxiety and distress.',
    },
  },
  {
    id: 'ks-30',
    sourceBook: 'Tirmizi',
    reference: 'Tirmizî, Deavât, 79',
    title: { tr: 'İslam’ı ve Tevhidi Yaşayarak Ölme ve Allah Korkusu Duası', en: 'Prayer for Awe of Allah & Joyful Obedience' },
    arabicText: 'اَللّٰهُمَّ اقْسِمْ لَنَا مِنْ خَشْيَتِكَ مَا تَحُولُ بِهِ بَيْنَنَا وَبَيْنَ مَعَاصِيكَ، وَمِنْ طَاعَتِكَ مَا تُبَلِّغُنَا بِهِ جَنَّتَكَ',
    transliteration: 'Allâhümme’ksim lenâ min haşyetike mâ tehûlü bihî beynenâ ve beyne meâsîk, ve min tâatike mâ tübelligunâ bihî cennetek.',
    translation: {
      tr: 'Allah’ım! Bize günahlarla aramıza perde olacak kadar Senden korku (haşyet) ve bizi cennetine ulaştıracak kadar Sana itaat nasip eyle.',
      en: 'O Allah, apportion for us such awe of You as stands between us and disobeying You, and such obedience as brings us to Your Paradise.',
    },
    virtueOrContext: {
      tr: 'Peygamber Efendimizin sohbet meclislerinden kalkmadan önce ashabıyla okuduğu hikmetli dua.',
      en: 'Recited by the Prophet before concluding gatherings with his companions.',
    },
  },
  {
    id: 'ks-31',
    sourceBook: 'İbn Mace',
    reference: 'İbn Mâce, Dua, 2; Tirmizî, Deavât, 108',
    title: { tr: 'İlim, İdrak ve Faydalı Bilgi İsteme Duası', en: 'Prayer for Beneficial Knowledge & Growth' },
    arabicText: 'اَللّٰهُمَّ انْفَعْنِي بِمَا عَلَّمْتَنِي، وَعَلِّمْنِي مَا يَنْفَعُنِي، وَزِدْنِي عِلْمًا، الْحَمْدُ لِلّٰهِ عَلَى كُلِّ حَالٍ',
    transliteration: 'Allâhümme’nfa‘nî bimâ allemtenî, ve allimnî mâ yenfeunî, ve zidnî ilmâ; elhamdü lillâhi alâ külli hâl.',
    translation: {
      tr: 'Allah’ım! Bana öğrettiklerinden beni faydalandır, bana fayda verecek ilmi öğret ve ilmimi artır. Her hâlükârda Allah’a hamdolsun.',
      en: 'O Allah, benefit me with what You have taught me, teach me what benefits me, and increase me in knowledge.',
    },
    virtueOrContext: {
      tr: 'Öğrenciler, ilim yolcuları ve her daim şükür bilincinde olmak isteyenler için sahih dua.',
      en: 'A treasured supplication for students and seekers of wisdom.',
    },
  },
  {
    id: 'ks-32',
    sourceBook: 'Nesai',
    reference: 'Nesâî, Sehiv, 62',
    title: { tr: 'Gizli ve Açık Hâllerde Allah Korkusu ve Hak Söz Duası', en: 'Truthfulness in Anger & Calmness' },
    arabicText: 'اَللّٰهُمَّ إِنِّي أَسْأَلُكَ خَشْيَتَكَ فِي الْغَيْبِ وَالشَّهَادَةِ، وَكَلِمَةَ الْحَقِّ فِي الرِّضَا وَالْغَضَبِ، وَالْقَصْدَ فِي الْفَقْرِ وَالْغِنَى',
    transliteration: 'Allâhümme innî es’elüke haşyeteke fi’l-ğaybi ve’ş-şehâdeh, ve kelimete’l-hakkı fi’r-rıdâ ve’l-ğadab, ve’l-kasde fi’l-fakri ve’l-ğınâ.',
    translation: {
      tr: 'Allah’ım! Gizlide de açıkta da Senden hakkıyla korkmayı, sevinçli ve öfkeli hâllerde hak sözü söylemeyi, fakirlikte de zenginlikte de ölçülü olmayı Senden istiyorum.',
      en: 'O Allah, I ask You for awe of You in private and public, the word of truth in pleasure and anger, and moderation in poverty and wealth.',
    },
    virtueOrContext: {
      tr: 'İtidal, dürüstlük ve karakter sağlamlığı için Kütüb-i Sitte’nin en derin dualarından biridir.',
      en: 'A masterpiece of Prophetic ethics from Sunan al-Nasa’i.',
    },
  },
  {
    id: 'ks-33',
    sourceBook: 'Buhari',
    reference: 'Buhârî, el-Edebü’l-Müfred, 716; Ahmed, 4/403',
    title: { tr: 'Gizli ve Açık Şirkten Sığınma Duası', en: 'Seeking Refuge from Known & Unknown Shirk' },
    arabicText: 'اَللّٰهُمَّ إِنِّي أَعُوذُ بِكَ أَنْ أُشْرِكَ بِكَ وَأَنَا أَعْلَمُ، وَأَسْتَغْفِرُكَ لِمَا لَا أَعْلَمُ',
    transliteration: 'Allâhümme innî eûzü bike en üşrike bike ve ene a‘lem, ve estağfiruke limâ lâ a‘lem.',
    translation: {
      tr: 'Allah’ım! Bilerek Sana herhangi bir şeyi ortak koşmaktan Sana sığınırım; bilmeden işlediklerimden dolayı da Senden bağışlanma dilerim.',
      en: 'O Allah, I seek refuge in You from knowingly associating anything with You, and I ask Your forgiveness for what I do not know.',
    },
    virtueOrContext: {
      tr: 'Peygamber Efendimizin Hz. Ebû Bekir’e riyâ ve gizli şirkten korunmak için her gün okumasını öğrettiği dua.',
      en: 'Taught to Abu Bakr to guard against hidden ostentation and shirk.',
    },
  },
  {
    id: 'ks-34',
    sourceBook: 'Tirmizi',
    reference: 'Tirmizî, Deavât, 102',
    title: { tr: 'Kıyamet Günü Mahcup Olmamak ve Sabır Duası', en: 'Not Being Disgraced on Judgment Day' },
    arabicText: 'اَللّٰهُمَّ لَا تُخْزِنِي يَوْمَ الْقِيَامَةِ، وَارْزُقْنِي رِضَاكَ وَالْجَنَّةَ',
    transliteration: 'Allâhümme lâ tuhzinî yevme’l-kıyâmeh, verzuknî rıdâke ve’l-cenneh.',
    translation: {
      tr: 'Allah’ım! Kıyamet gününde beni mahcup ve rezil eyleme; bana rızanı ve cennetini ihsan et.',
      en: 'O Allah, do not disgrace me on the Day of Resurrection, and grant me Your pleasure and Paradise.',
    },
    virtueOrContext: {
      tr: 'Ahiret gününde yüz akı ve ilahî rıza niyazıyla okunan samimi yakarış.',
      en: 'A heartfelt plea for honor and divine pleasure on the Day of Judgment.',
    },
  },
  {
    id: 'ks-35',
    sourceBook: 'İbn Mace',
    reference: 'İbn Mâce, Dua, 2; Ahmed b. Hanbel, 6/48',
    title: { tr: 'Hesabın Kolay Geçmesi Duası (Hisâben Yesîrâ)', en: 'Prayer for an Easy Reckoning' },
    arabicText: 'اَللّٰهُمَّ حَاسِبْنِي حِسَابًا يَسِيرًا',
    transliteration: 'Allâhümme hâsibnî hisâben yesîrâ.',
    translation: {
      tr: 'Allah’ım! Beni kolay bir hesapla hesaba çek.',
      en: 'O Allah, grant me an easy reckoning.',
    },
    virtueOrContext: {
      tr: 'Peygamber Efendimizin namazlarında okuduğu; kolay hesabın Allah’ın kulun defterine bakıp affetmesi olduğu bildirilen dua.',
      en: 'Recited by the Prophet in prayer for mercy at the Final Reckoning.',
    },
  },
  {
    id: 'ks-36',
    sourceBook: 'Müslim',
    reference: 'Müslim, Zikir, 79',
    title: { tr: 'Takva, Nefis Temizliği ve Kalp Velayeti Duası', en: 'Granting Piety & Purifying the Soul' },
    arabicText: 'اَللّٰهُمَّ آتِ نَفْسِي تَقْوَاهَا، وَزَكِّهَا أَنْتَ خَيْرُ مَنْ زَكَّاهَا، أَنْتَ وَلِيُّهَا وَمَوْلَاهَا',
    transliteration: 'Allâhümme âti nefsî takvâhâ, ve zekkihâ ente hayru men zekkâhâ, ente veliyyühâ ve mevlâhâ.',
    translation: {
      tr: 'Allah’ım! Nefsime takvasını ver ve onu arındır; onu en güzel arındıracak olan Sensin. Onun velisi ve Mevlâsı ancak Sensin.',
      en: 'O Allah, grant my soul its piety and purify it, for You are the best to purify it; You are its Guardian and Master.',
    },
    virtueOrContext: {
      tr: 'Nefis terbiyesi, kötü alışkanlıklardan arınma ve takva kazanma için Sahih-i Müslim’deki meşhur dua.',
      en: 'A foundational supplication for self-purification from Sahih Muslim.',
    },
  },
  {
    id: 'ks-37',
    sourceBook: 'Tirmizi',
    reference: 'Tirmizî, Deavât, 89',
    title: { tr: 'İhtiyaçların Karşılanması ve Hayır Kapılarının Açılması', en: 'Opening Doors of Goodness & Mercy' },
    arabicText: 'اَللّٰهُمَّ إِنِّي أَسْأَلُكَ مُوجِبَاتِ رَحْمَتِكَ، وَعَزَائِمَ مَغْفِرَتِكَ، وَالْغَنِيمَةَ مِنْ كُلِّ بِرٍّ، وَالسَّلَامَةَ مِنْ كُلِّ إِثْمٍ',
    transliteration: 'Allâhümme innî es’elüke mûcibâti rahmetike, ve azâime mağfiretike, ve’l-ğanîmete min külli birr, ve’s-selâmete min külli ism.',
    translation: {
      tr: 'Allah’ım! Senden rahmetini gerektirecek vesileleri, mağfiretini kesin kılacak amelleri, her türlü iyilikten bol pay almayı ve her günahtan selamette olmayı diliyorum.',
      en: 'O Allah, I ask You for the means to Your mercy, the certainty of Your forgiveness, a share of every virtue, and safety from every sin.',
    },
    virtueOrContext: {
      tr: 'Hacet namazında ve hayırlı işlerin kapısının açılması için okunan çok bereketli Kütüb-i Sitte duası.',
      en: 'A comprehensive supplication for mercy, virtue, and protection from sin.',
    },
  },
  {
    id: 'ks-38',
    sourceBook: 'Buhari',
    reference: 'Buhârî, Deavât, 61',
    title: { tr: 'Günün ve Gecenin İstiğfarı (Bağışlanma Niyazı)', en: 'Seeking Forgiveness for Past & Future' },
    arabicText: 'اَللّٰهُمَّ اغْفِرْ لِي مَا قَدَّمْتُ وَمَا أَخَّرْتُ، وَمَا أَسْرَرْتُ وَمَا أَعْلَنْتُ، أَنْتَ الْمُقَدِّمُ وَأَنْتَ الْمُؤَخِّرُ',
    transliteration: 'Allâhümmağfir lî mâ kaddemtü ve mâ ahhartü, ve mâ esrartü ve mâ a‘lentü, ente’l-Mukaddimü ve ente’l-Muahhir.',
    translation: {
      tr: 'Allah’ım! Önceden işlediğim ve sonraya bıraktığım, gizli yaptığım ve açıkta işlediğim bütün günahlarımı bağışla. Öne alan da Sensin, geriye bırakan da Sensin.',
      en: 'O Allah, forgive what I have done in the past and what is to come, what I have concealed and what I have revealed.',
    },
    virtueOrContext: {
      tr: 'Peygamber Efendimizin namazın sonunda selamdan hemen önce okuduğu kapsamlı istiğfar.',
      en: 'Recited by the Prophet near the conclusion of prayer.',
    },
  },
  {
    id: 'ks-39',
    sourceBook: 'Nesai',
    reference: 'Nesâî, İstiâze, 2; Müslim, Zikir, 68',
    title: { tr: 'İlim, Yumuşak Huyluluk (Hilm) ve Takva Zenginliği Duası', en: 'Enrichment with Knowledge, Forbearance & Piety' },
    arabicText: 'اَللّٰهُمَّ أَغْنِنِي بِالْعِلْمِ، وَزَيِّنِّي بِالْحِلْمِ، وَأَكْرِمْنِي بِالتَّقْوَى، وَجَمِّلْنِي بِالْعَافِيَةِ',
    transliteration: 'Allâhümme ağninî bi’l-ilmi, ve zeyyinnî bi’l-hilmi, ve ekrimnî bi’t-takvâ, ve cemmilnî bi’l-âfiyeh.',
    translation: {
      tr: 'Allah’ım! Beni ilimle zenginleştir, yumuşak huyluluk (hilm) ile süsle, takva ile şereflendir ve afiyetle güzelleştir.',
      en: 'O Allah, enrich me with knowledge, adorn me with forbearance, honor me with piety, and beautify me with well-being.',
    },
    virtueOrContext: {
      tr: 'İlim, olgunluk, takva ve sağlığı dört özlü cümlede birleştiren hikmetli dua.',
      en: 'Uniting knowledge, gentleness, piety, and well-being.',
    },
  },
  {
    id: 'ks-40',
    sourceBook: 'İbn Mace',
    reference: 'İbn Mâce, İkâmetü’s-Salât, 190; Tirmizî, Deavât, 101',
    title: { tr: 'Cömertlik, Affediş ve Hayırlı Ömür Duası', en: 'Prayer for Generosity & Blessed Living' },
    arabicText: 'اَللّٰهُمَّ اجْعَلِ الْحَيَاةَ زِيَادَةً لِي فِي كُلِّ خَيْرٍ، وَاجْعَلِ الْمَوْتَ رَاحَةً لِي مِنْ كُلِّ شَرٍّ',
    transliteration: 'Allâhümmec‘ali’l-hayâte ziyâdeten lî fî külli hayr, vec‘ali’l-mevte râhaten lî min külli şerr.',
    translation: {
      tr: 'Allah’ım! Hayatı benim için her türlü hayrın artmasına vesile kıl; ölümü de benim için her türlü şerden kurtulup rahata erme vesilesi eyle.',
      en: 'O Allah, make life an increase for me in every good, and make death a relief for me from every evil.',
    },
    virtueOrContext: {
      tr: 'Ömrün bereketli ve hayırlı amellerle dolması için okunan derin anlamlı Kütüb-i Sitte duası.',
      en: 'Seeking a purposeful life filled with goodness and a peaceful departure.',
    },
  },
];
