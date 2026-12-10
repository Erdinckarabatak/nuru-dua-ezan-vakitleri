// Hısnü'l-Müslim — Günlük Hayatın Her Anı İçin 16 Benzersiz Sünnet Zikri ve Duası
// (Diğer sekmelerle %0 benzerlik — tamamı sahih hadis kaynaklı)

export interface HisnDuaItem {
  id: string;
  category: string;
  title: Record<string, string>;
  arabicText: string;
  transliteration: string;
  translation: Record<string, string>;
  occasion: Record<string, string>;
}

export const hisnDuasCatalog: HisnDuaItem[] = [
  {
    id: 'hisn-2',
    category: 'Ev & Yolculuk',
    title: { tr: 'Evden Çıkarken Okunan Tevekkül Duası', en: 'Supplication When Leaving Home' },
    arabicText: 'بِسْمِ اللَّهِ، تَوَكَّلْتُ عَلَى اللَّهِ، وَلَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللَّهِ',
    transliteration: 'Bismillâhi tevekkeltü alallâhi ve lâ havle ve lâ kuvvete illâ billâh.',
    translation: {
      tr: 'Allah’ın adıyla (çıkıyorum), Allah’a tevekkül ettim. Güç ve kuvvet ancak Allah’tandır.',
      en: 'In the name of Allah, I place my trust in Allah, and there is no might nor power except with Allah.',
    },
    occasion: {
      tr: 'Evden dışarı adım atarken okunduğunda melekler tarafından korunduğu ve şeytanın uzaklaştığı bildirilir (Ebû Dâvûd, Tirmizî).',
      en: 'Recited when stepping out of the house for divine protection and guidance.',
    },
  },
  {
    id: 'hisn-3',
    category: 'Yemek & Nimet',
    title: { tr: 'Yemek Sonrası Şükür Duası', en: 'Supplication After Eating' },
    arabicText: 'الْحَمْدُ لِلَّهِ الَّذِي أَطْعَمَنِي هَذَا وَرَزَقَنِيهِ مِنْ غَيْرِ حَوْلٍ مِنِّي وَلَا قُوَّةٍ',
    transliteration: 'Elhamdü lillâhillezî at‘amenî hâzâ ve rezekanîhi min ğayri havlin minnî ve lâ kuvveh.',
    translation: {
      tr: 'Beni bu yemekle doyuran, benden hiçbir güç ve kuvvet olmaksızın bunu bana rızık olarak veren Allah’a hamd olsun.',
      en: 'Praise be to Allah who has fed me this and provided it for me without any power or might on my part.',
    },
    occasion: {
      tr: 'Yemekten sonra okuyanın geçmiş günahlarının bağışlanacağı müjdelenen sünnet duası (Ebû Dâvûd, Tirmizî).',
      en: 'Recited after meals to express gratitude for sustenance and seek forgiveness.',
    },
  },
  {
    id: 'hisn-4',
    category: 'Sıkıntı & Korku',
    title: { tr: 'Korku, Ürperme ve Kâbus Anında Okunan Dua', en: 'Prayer During Distress or Night Terror' },
    arabicText: 'أَعُوذُ بِكَلِمَاتِ اللَّهِ التَّامَّاتِ مِنْ غَضَبِهِ وَعِقَابِهِ، وَشَرِّ عِبَادِهِ، وَمِنْ هَمَزَاتِ الشَّيَاطِينِ',
    transliteration: 'Eûzü bi-kelimâtillâhi’t-tâmmâti min ğadabihî ve ikâbihî ve şerri ibâdihî ve min hemezâti’ş-şeyâtîn.',
    translation: {
      tr: 'Allah’ın gazabından, cezasından, kullarının şerrinden ve şeytanların vesveselerinden Allah’ın eksiksiz kelimelerine sığınırım.',
      en: 'I seek refuge in the perfect words of Allah from His anger, punishment, and the whispers of devils.',
    },
    occasion: {
      tr: 'Korku, ürperme, kâbus veya vesvese anında okunan çok tesirli sığınma duası (Ebû Dâvûd, Tirmizî).',
      en: 'Recited to ward off anxiety, nightmares, or evil whispers.',
    },
  },
  {
    id: 'hisn-5',
    category: 'Günlük Hayat',
    title: { tr: 'Aksırınca ve Aksırana Okunan Sünnet Duası', en: 'Supplication Upon Sneezing' },
    arabicText: 'الْحَمْدُ لِلّٰهِ، يَرْحَمُكَ اللّٰهُ، يَهْدِيكُمُ اللّٰهُ وَيُصْلِحُ بَالَكُمْ',
    transliteration: 'Elhamdü lillâh • Yerhamükellâh • Yehdîkümüllâhü ve yuslihu bâleküm.',
    translation: {
      tr: 'Allah’a hamdolsun (aksıran) — Allah sana merhamet etsin (duyan) — Allah size hidayet versin ve hâlinizi ıslah etsin (aksıranın cevabı).',
      en: 'Praise be to Allah — May Allah have mercy on you — May Allah guide you and rectify your condition.',
    },
    occasion: {
      tr: 'Müslümanların birbirine dua ve muhabbet vesilesi olan günlük aksırma sünneti (Buhârî, Edeb, 126).',
      en: 'Daily Sunnah exchange of blessings upon sneezing.',
    },
  },
  {
    id: 'hisn-6',
    category: 'Toplum & Meclis',
    title: { tr: 'Meclis ve Sohbet Kefareti Duası', en: 'Expiation at the End of a Gathering' },
    arabicText: 'سُبْحَانَكَ اللّٰهُمَّ وَبِحَمْدِكَ، أَشْهَدُ أَنْ لَا إِلٰهَ إِلَّا أَنْتَ، أَسْتَغْفِرُكَ وَأَتُوبُ إِلَيْكَ',
    transliteration: 'Sübhânekellâhümme ve bi-hamdik, eşhedü en lâ ilâhe illâ ent, estağfiruke ve etûbü ileyk.',
    translation: {
      tr: 'Allah’ım! Seni hamdinle tenzih ederim. Senden başka ilah olmadığına şahitlik ederim. Senden bağışlanma diler ve Sana tövbe ederim.',
      en: 'Glory and praise be to You, O Allah. I bear witness that there is no deity except You. I seek Your forgiveness and repent to You.',
    },
    occasion: {
      tr: 'Bir toplantı veya sohbetten kalkarken okunduğunda o mecliste işlenen kusurlara kefaret olur (Tirmizî, Ebû Dâvûd).',
      en: 'Recited upon leaving a gathering to expiate any lapses spoken therein.',
    },
  },
  {
    id: 'hisn-7',
    category: 'Cami & İbadet',
    title: { tr: 'Camiden Çıkarken Okunan Lütuf Duası', en: 'Supplication Upon Leaving the Mosque' },
    arabicText: 'اَللّٰهُمَّ إِنِّي أَسْأَلُكَ مِنْ فَضْلِكَ، اَللّٰهُمَّ اعْصِمْنِي مِنَ الشَّيْطَانِ الرَّجِيمِ',
    transliteration: 'Allâhümme innî es’elüke min fadlik, Allâhümme’sımni mine’ş-şeytâni’r-racîm.',
    translation: {
      tr: 'Allah’ım! Senden fazl ve lütfunu isterim. Allah’ım, beni kovulmuş şeytanın şerrinden koru.',
      en: 'O Allah, I ask You from Your bounty. O Allah, protect me from the accursed Satan.',
    },
    occasion: {
      tr: 'Camiden sol ayakla çıkarken okunan bereket ve korunma sünneti (Müslim, İbn Mâce).',
      en: 'Recited when stepping out of the mosque.',
    },
  },
  {
    id: 'hisn-8',
    category: 'Doğa & Bereket',
    title: { tr: 'Gök Gürültüsü Duyunca Okunan Tesbih', en: 'Supplication Upon Hearing Thunder' },
    arabicText: 'سُبْحَانَ الَّذِي يُسَبِّحُ الرَّعْدُ بِحَمْدِهِ وَالْمَلَائِكَةُ مِنْ خِيفَتِهِ',
    transliteration: 'Sübhânellezî yüsebbihu’r-ra‘dü bi-hamdihî ve’l-melâiketü min hîfetih.',
    translation: {
      tr: 'Gök gürültüsünün hamd ile, meleklerin de heybetinden dolayı tesbih ettiği Allah’ı bütün noksanlardan tenzih ederim.',
      en: 'Glory be to Him whom the thunder praises and the angels glorify in awe of Him.',
    },
    occasion: {
      tr: 'Şiddetli gök gürültüsü işitildiğinde Hz. Abdullah b. Zübeyr’in (r.a.) okuduğu sünnet zikri (Muvatta).',
      en: 'Recited when hearing thunder.',
    },
  },
  {
    id: 'hisn-9',
    category: 'Doğa & Bereket',
    title: { tr: 'Şiddetli Rüzgâr Eserken Okunan Dua', en: 'Supplication During Strong Wind' },
    arabicText: 'اَللّٰهُمَّ إِنِّي أَسْأَلُكَ خَيْرَهَا، وَأَعُوذُ بِكَ مِنْ شَرِّهَا',
    transliteration: 'Allâhümme innî es’elüke hayrahâ ve eûzü bike min şerrihâ.',
    translation: {
      tr: 'Allah’ım! Bu rüzgârın hayrını Senden ister, şerrinden ise Sana sığınırım.',
      en: 'O Allah, I ask You for its good and seek refuge in You from its evil.',
    },
    occasion: {
      tr: 'Fırtına veya sert rüzgâr estiğinde Peygamber Efendimizin (s.a.v.) okuduğu dua (Ebû Dâvûd, İbn Mâce).',
      en: 'Recited during strong winds and storms.',
    },
  },
  {
    id: 'hisn-10',
    category: 'Vakit & Takvim',
    title: { tr: 'Yeni Ay (Hilâl) Görünce Okunan Dua', en: 'Supplication Upon Sighting the Crescent Moon' },
    arabicText: 'اَللّٰهُمَّ أَهِلَّهُ عَلَيْنَا بِالْيُمْنِ وَالْإِيمَانِ، وَالسَّلَامَةِ وَالْإِسْلَامِ، رَبِّي وَرَبُّكَ اللّٰهُ',
    transliteration: 'Allâhümme ehillehû aleynâ bi’l-yümni ve’l-îmân, ve’s-selâmeti ve’l-islâm; Rabbî ve Rabbükellâh.',
    translation: {
      tr: 'Allah’ım! Bu hilâli bize bereket, iman, selamet ve İslam ile doğdur. (Ey hilâl!) Benim de senin de Rabbin Allah’tır.',
      en: 'O Allah, let this new moon appear over us with blessing, faith, safety, and Islam. My Lord and your Lord is Allah.',
    },
    occasion: {
      tr: 'Her hicrî ayın (özellikle Ramazan ve Şevval’in) başında hilâli görünce okunan sünnet duası (Tirmizî).',
      en: 'Recited at the sighting of the new crescent moon.',
    },
  },
  {
    id: 'hisn-11',
    category: 'Yemek & Nimet',
    title: { tr: 'İkram ve Misafirlikte Ev Sahibine Dua', en: 'Prayer for a Host Who Feeds You' },
    arabicText: 'اَللّٰهُمَّ بَارِكْ لَهُمْ فِيمَا رَزَقْتَهُمْ، وَاغْفِرْ لَهُمْ وَارْحَمْهُمْ',
    transliteration: 'Allâhümme bârik lehüm fîmâ rezaktehüm, vağfir lehüm verhamhüm.',
    translation: {
      tr: 'Allah’ım! Onlara verdiğin rızıkları bereketli kıl, onları bağışla ve onlara merhamet eyle.',
      en: 'O Allah, bless them in what You have provided for them, forgive them, and have mercy upon them.',
    },
    occasion: {
      tr: 'Bir evde yemek ikram edildiğinde ev sahibi için okunan bereket duası (Müslim).',
      en: 'Recited for one’s host after sharing a meal.',
    },
  },
  {
    id: 'hisn-12',
    category: 'Günlük Hayat',
    title: { tr: 'Aynaya Bakarken Okunan Güzel Ahlak Duası', en: 'Supplication When Looking in the Mirror' },
    arabicText: 'اَللّٰهُمَّ أَنْتَ حَسَّنْتَ خَلْقِي فَحَسِّنْ خُلُقِي',
    transliteration: 'Allâhümme ente hassente halkî fe-hassin hulukî.',
    translation: {
      tr: 'Allah’ım! Yaratılışımı güzel kıldığın gibi ahlakımı da güzelleştir.',
      en: 'O Allah, just as You have made my outward form beautiful, make my character beautiful.',
    },
    occasion: {
      tr: 'Aynaya bakarken yaratılış nimetine şükredip güzel ahlak istemek için okunur (Ahmed b. Hanbel).',
      en: 'Recited when looking into a mirror.',
    },
  },
  {
    id: 'hisn-13',
    category: 'Günlük Hayat',
    title: { tr: 'Öfke Anında Sakinleşme Zikri', en: 'Supplication When Feeling Angry' },
    arabicText: 'أَعُوذُ بِاللّٰهِ مِنَ الشَّيْطَانِ الرَّجِيمِ',
    transliteration: 'Eûzü billâhi mine’ş-şeytâni’r-racîm.',
    translation: {
      tr: 'Kovulmuş şeytanın şerrinden Allah’a sığınırım.',
      en: 'I seek refuge in Allah from the accursed Satan.',
    },
    occasion: {
      tr: 'Peygamber Efendimizin (s.a.v.) “Öfkelenen kimse bunu söylerse öfkesi diner” buyurduğu sünnet (Buhârî, Müslim).',
      en: 'The Prophetic remedy to immediately calm anger.',
    },
  },
  {
    id: 'hisn-14',
    category: 'Günlük Hayat',
    title: { tr: 'Sana İyilik Yapana Teşekkür Duası', en: 'Prayer for Someone Who Does You a Favor' },
    arabicText: 'جَزَاكَ اللّٰهُ خَيْرًا',
    transliteration: 'Cezâkellâhü hayrâ.',
    translation: {
      tr: 'Allah seni en hayırlı mükâfatla ödüllendirsin.',
      en: 'May Allah reward you with goodness.',
    },
    occasion: {
      tr: '“Kendisine iyilik yapılan kimse ‘Cezâkellâhü hayran’ derse teşekkürü en güzel şekilde yerine getirmiş olur” (Tirmizî).',
      en: 'The finest Islamic expression of gratitude.',
    },
  },
  {
    id: 'hisn-15',
    category: 'Ev & Yolculuk',
    title: { tr: 'Yolcuyu Uğurlarken Okunan Emanet Duası', en: 'Prayer for Bidding Farewell to a Traveler' },
    arabicText: 'أَسْتَوْدِعُ اللّٰهَ دِينَكَ وَأَمَانَتَكَ وَخَوَاتِيمَ عَمَلِكَ',
    transliteration: 'Estevdiullâhe dîneke ve emâneteke ve havâtîme amelik.',
    translation: {
      tr: 'Dinini, emanetini (aileni/malını) ve amellerinin sonunu Allah’a emanet ediyorum.',
      en: 'I entrust your religion, your trust, and the final outcomes of your deeds to Allah.',
    },
    occasion: {
      tr: 'Yola çıkan sevdiğimizi Allah’ın korumasına emanet ederek uğurlama sünneti (Tirmizî, Ebû Dâvûd).',
      en: 'Recited when bidding farewell to a traveler.',
    },
  },
  {
    id: 'hisn-16',
    category: 'Sıkıntı & Korku',
    title: { tr: 'Kötü Bir Haber veya İstenmeyen Durumda Okunan Dua', en: 'Supplication Upon Hearing Unpleasant News' },
    arabicText: 'قَدَّرَ اللّٰهُ وَمَا شَاءَ فَعَلَ',
    transliteration: 'Kadderallâhü ve mâ şâe feal.',
    translation: {
      tr: 'Allah böyle takdir etti ve O ne dilerse onu yapar.',
      en: 'Allah has decreed, and whatever He wills, He does.',
    },
    occasion: {
      tr: '“Keşke şöyle yapsaydım” diyerek şeytana kapı açmak yerine kadere teslimiyet için okunur (Müslim).',
      en: 'Recited when facing an undesired outcome instead of saying “if only”.',
    },
  },
  {
    id: 'hisn-17',
    category: 'Günlük Hayat',
    title: { tr: 'Hasta Ziyaretinde Okunan Teselli ve Şifa Duası', en: 'Supplication When Visiting the Sick' },
    arabicText: 'لَا بَأْسَ طَهُورٌ إِنْ شَاءَ اللّٰهُ',
    transliteration: 'Lâ be’se tahûrun inşâallâh.',
    translation: {
      tr: 'Endişe etme, inşaallah bu hastalık günahlardan arınmaya vesiledir.',
      en: 'No harm; it will be a purification (from sins), if Allah wills.',
    },
    occasion: {
      tr: 'Peygamber Efendimizin (s.a.v.) hasta ziyaretine gittiğinde moral ve şifa niyetiyle söylediği sünnet (Buhârî).',
      en: 'Words of comfort and purification spoken by the Prophet when visiting the sick.',
    },
  },
];
