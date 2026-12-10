// Tüm 20 Dua Kategorisini Zenginleştiren Doğrulanmış, Kaynaklı Yeni Dua Arşivi
// Özellikle Hac & Umre, Vefat Edenler, Yolculuk, Evlatlar, Sağlık/Şifa, İslam Âlemi,
// Aile, Borç/Maddi, Korku/Endişe, İlim/Eğitim ve Ahiret kategorileri için benzersiz dualar.

import { CategorySlug, SourceKind } from './rehberDuasData';

export interface ExpandedCategoryDua {
  id: string;
  title: string;
  arabicText: string;
  transliteration: string;
  translation: string;
  source: string;
  sourceKind: SourceKind;
  note: string;
  repeatSuggestion?: string;
  categories: CategorySlug[];
}

export const EXPANDED_CATEGORY_DUAS: ExpandedCategoryDua[] = [
  // ======================== 1. HAC & UMRE (16 Yeni Benzersiz Dua) ========================
  {
    id: 'exp-hac-telbiye',
    title: 'Telbiye Duası (İhrama Girerken ve Yol Boyunca)',
    arabicText:
      'لَبَّيْكَ اللَّهُمَّ لَبَّيْكَ، لَبَّيْكَ لَا شَرِيكَ لَكَ لَبَّيْكَ، إِنَّ الْحَمْدَ وَالنِّعْمَةَ لَكَ وَالْمُلْكَ، لَا شَرِيكَ لَكَ',
    transliteration:
      'Lebbeyk Allâhümme lebbeyk, lebbeyke lâ şerîke leke lebbeyk, innel-hamde ven-ni‘mete leke vel-mülk, lâ şerîke lek.',
    translation:
      'Buyur Allah’ım buyur! Emrine âmâdeyim, Senin hiçbir ortağın yoktur, buyur! Şüphesiz hamd Sana mahsustur, nimet Senindir, mülk Senindir; Senin hiçbir ortağın yoktur.',
    source: 'Buhârî, Hac, 26; Müslim, Hac, 19',
    sourceKind: 'hadith',
    note: 'İhramlı iken yükseltilere çıkarken, inişlerde ve namazların ardından sıkça okunur.',
    repeatSuggestion: '3 defa veya yol boyunca tekrar',
    categories: ['hac-umre', 'iman', 'sukur'],
  },
  {
    id: 'exp-hac-umre-niyeti',
    title: 'Mîkât Sınırında Umre Niyeti ve Teslimiyet Duası',
    arabicText:
      'اللَّهُمَّ إِنِّي أُرِيدُ الْعُمْرَةَ فَيَسِّرْهَا لِي وَتَقَبَّلْهَا مِنِّي',
    transliteration:
      'Allâhümme innî ürîdül-umrete feyessirhâ lî ve tekabbelhâ minnî.',
    translation:
      'Allah’ım! Senin rızan için umre yapmak istiyorum; onu bana kolaylaştır ve benden kabul eyle.',
    source: 'İbn Ebî Şeybe; Hac ve Umre Menâsiki',
    sourceKind: 'sahaba',
    note: 'İhram namazından sonra mîkât sınırında umreye niyet ederken okunur.',
    categories: ['hac-umre', 'iman'],
  },
  {
    id: 'exp-hac-kabe-ilk-gorus',
    title: 'Kâbe-i Muazzama’yı İlk Gördüğünde Okunan Dua',
    arabicText:
      'اللَّهُمَّ زِدْ هَذَا الْبَيْتَ تَشْرِيفًا وَتَعْظِيمًا وَتَكْرِيمًا وَمَهَابَةً، وَزِدْ مَنْ شَرَّفَهُ وَكَرَّمَهُ مِمَّنْ حَجَّهُ أَوِ اعْتَمَرَهُ تَشْرِيفًا وَتَكْرِيمًا وَتَعْظِيمًا وَبِرًّا',
    transliteration:
      'Allâhümme zid hâzel-beyte teşrîfen ve ta‘zîmen ve tekrîmen ve mehâbeten, ve zid men şerrefehû ve kerremehû mimmen haccehû evi‘temerahû teşrîfen ve tekrîmen ve ta‘zîmen ve birrâ.',
    translation:
      'Allah’ım! Bu Beyt’in (Kâbe’nin) şerefini, azametini, keremini ve heybetini artır. Onu hac ve umre ile ziyaret edip yüceltenlerin de şerefini, ikramını, yüceliğini ve iyiliğini artır.',
    source: 'Şâfiî, el-Ümm; Beyhakî, es-Sünenü’l-Kübrâ, 5/73',
    sourceKind: 'sahaba',
    note: 'Kâbe’yi ilk gördüğünde eller kaldırılarak yapılan duaların müstecâb olduğu rivayet edilir.',
    categories: ['hac-umre', 'iman', 'islam-alemi'],
  },
  {
    id: 'exp-hac-hacerul-esved',
    title: 'Hacer-i Esved Hizasında Tavafa Başlama Tekbiri',
    arabicText:
      'بِسْمِ اللَّهِ وَاللَّهُ أَكْبَرُ، اللَّهُمَّ إِيمَانًا بِكَ وَتَصْدِيقًا بِكِتَابِكَ وَوَفَاءً بِعَهْدِكَ وَاتِّبَاعًا لِسُنَّةِ نَبِيِّكَ مُحَمَّدٍ صَلَّى اللَّهُ عَلَيْهِ وَسَلَّمَ',
    transliteration:
      'Bismillâhi vallâhü ekber, Allâhümme îmânen bike ve tasdîkan bi-kitâbike ve vefâen bi-ahdike vettibâ‘an li-sünneti nebiyyike Muhammedin sallallâhü aleyhi ve sellem.',
    translation:
      'Allah’ın adıyla, Allah en büyüktür! Allah’ım, Sana iman ederek, Kitabını tasdik ederek, ahdinize vefa göstererek ve Peygamberin Hz. Muhammed’in (s.a.v.) sünnetine uyarak tavafa başlıyorum.',
    source: 'Beyhakî, es-Sünenü’l-Kübrâ, 5/79 (Hz. Ali rivayeti)',
    sourceKind: 'sahaba',
    note: 'Her şavtın başında Hacer-i Esved’i selamlarken okunur.',
    categories: ['hac-umre', 'iman'],
  },
  {
    id: 'exp-hac-zemzem',
    title: 'Zemzem Suyu İçerken Okunan Dua (İlim, Rızık ve Şifa)',
    arabicText:
      'اللَّهُمَّ إِنِّي أَسْأَلُكَ عِلْمًا نَافِعًا، وَرِزْقًا وَاسِعًا، وَشِفَاءً مِنْ كُلِّ دَاءٍ',
    transliteration:
      'Allâhümme innî es’elüke ilmen nâfi‘an ve rizkan vâsi‘an ve şifâen min külli dâ’.',
    translation:
      'Allah’ım! Senden faydalı ilim, geniş ve helal rızık ve her türlü dertten şifa niyaz ediyorum.',
    source: 'Dârekutnî, Sünen, 2/288; Hâkim, el-Müstedrek (İbn Abbâs r.a.)',
    sourceKind: 'sahaba',
    note: 'Peygamber Efendimiz (s.a.v.) “Zemzem hangi niyetle içilirse ona şifa ve vesile olur” buyurmuştur (İbn Mâce).',
    categories: ['hac-umre', 'saglik-sifa', 'ilim-egitim', 'rizik-zenginlik'],
  },
  {
    id: 'exp-hac-safa-merve-giris',
    title: 'Safâ Tepesine Çıkarken Okunan Ayet ve Dua',
    arabicText:
      'إِنَّ الصَّفَا وَالْمَرْوَةَ مِنْ شَعَائِرِ اللَّهِ، أَبْدَأُ بِمَا بَدَأَ اللَّهُ بِهِ',
    transliteration:
      'İnnes-safâ vel-mervete min şe‘âirillâh, ebdeü bimâ bedeellâhü bih.',
    translation:
      'Şüphesiz Safâ ile Merve Allah’ın nişanelerindendir. Allah’ın başladığı yerden (Safâ’dan) sa’ye başlıyorum.',
    source: 'Bakara Suresi, 2/158; Müslim, Hac, 147',
    sourceKind: 'quran',
    note: 'Sa’y ibadetine başlarken Safâ tepesine yaklaşırken okunur.',
    categories: ['hac-umre', 'iman'],
  },
  {
    id: 'exp-hac-safa-zikir',
    title: 'Safâ ve Merve Tepelerinde Kâbe’ye Dönerek Okunan Zikir',
    arabicText:
      'لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ، لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ، أَنْجَزَ وَعْدَهُ، وَنَصَرَ عَبْدَهُ، وَهَزَمَ الْأَحْزَابَ وَحْدَهُ',
    transliteration:
      'Lâ ilâhe illallâhü vahdehû lâ şerîke leh, lehül-mülkü ve lehül-hamdü ve hüve alâ külli şey’in kadîr. Lâ ilâhe illallâhü vahdeh, encezê va‘deh, ve nesara abdeh, ve hezemel-ahzâbe vahdeh.',
    translation:
      'Allah’tan başka ilah yoktur, O tektir, ortağı yoktur. Mülk O’nundur, hamd O’nadır ve O her şeye kadirdir. Tek olan Allah’tan başka ilah yoktur; O vaadini yerine getirdi, kuluna yardım etti ve düşman topluluklarını tek başına bozguna uğrattı.',
    source: 'Müslim, Hac, 147',
    sourceKind: 'hadith',
    note: 'Safâ ve Merve tepelerinde Kâbe’ye dönülerek 3 kez okunur ve aralarında gönülden dua edilir.',
    repeatSuggestion: '3 defa',
    categories: ['hac-umre', 'iman', 'islam-alemi'],
  },
  {
    id: 'exp-hac-say-yesil-direk',
    title: 'Sa’y Esnasında Yeşil Işıklar Arasında Okunan Dua',
    arabicText:
      'رَبِّ اغْفِرْ وَارْحَمْ، وَاعْفُ وَتَكَرَّمْ، وَتَجَاوَزْ عَمَّا تَعْلَمُ، إِنَّكَ تَعْلَمُ مَا لَا نَعْلَمُ، إِنَّكَ أَنْتَ اللَّهُ الْأَعَزُّ الْأَكْرَمُ',
    transliteration:
      'Rabbiğfir verham va‘fü ve tekerrem ve tecâvez ammâ ta‘lem, inneke ta‘lemü mâ lâ na‘lem, inneke entellâhül-e‘azzül-ekram.',
    translation:
      'Rabbim! Bağışla, merhamet et, affet, ikramda bulun ve bildiğin kusurlarımızdan geç! Şüphesiz Sen bizim bilmediklerimizi bilirsin; Sen en yüce ve en kerem sahibi olan Allah’sın.',
    source: 'İbn Ebî Şeybe, Musannef (İbn Mes‘ûd ve İbn Ömer r.a.)',
    sourceKind: 'sahaba',
    note: 'Safâ ile Merve arasındaki hervele (yeşil ışıklı) bölgesinde okunması müstehaptır.',
    categories: ['hac-umre', 'tovbe-istigfar'],
  },
  {
    id: 'exp-hac-arafat-duasi',
    title: 'Arafat Günü Vakfede Okunan En Faziletli Dua',
    arabicText:
      'لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ يُحْيِي وَيُمِيتُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ، اللَّهُمَّ اجْعَلْ فِي قَلْبِي نُورًا وَفِي سَمْعِي نُورًا وَفِي بَصَرِي نُورًا',
    transliteration:
      'Lâ ilâhe illallâhü vahdehû lâ şerîke leh, lehül-mülkü ve lehül-hamdü yuhyî ve yümîtü ve hüve alâ külli şey’in kadîr. Allâhümmec‘al fî kalbî nûran ve fî sem‘î nûran ve fî basarî nûrâ.',
    translation:
      'Tek olan ve ortağı bulunmayan Allah’tan başka ilah yoktur. Mülk O’nundur, hamd O’nadır; diriltir ve öldürür, O her şeye kadirdir. Allah’ım, kalbime nur, kulağıma nur ve gözüme nur ver!',
    source: 'Tirmizî, Deavât, 122; Beyhakî, Şuabü’l-Îmân',
    sourceKind: 'hadith',
    note: 'Peygamber Efendimiz (s.a.v.) “Duanın en hayırlısı Arafat günü yapılan duadır” buyurmuştur.',
    categories: ['hac-umre', 'iman', 'huzur-mutluluk'],
  },
  {
    id: 'exp-hac-ibrahim-kabe',
    title: 'Hz. İbrâhim ve Hz. İsmâil’in Kâbe’yi İnşa Ederken Ettiği Dua',
    arabicText:
      'رَبَّنَا تَقَبَّلْ مِنَّا إِنَّكَ أَنْتَ السَّمِيعُ الْعَلِيمُ، رَبَّنَا وَاجْعَلْنَا مُسْلِمَيْنِ لَكَ وَمِنْ ذُرِّيَّتِنَا أُمَّةً مُسْلِمَةً لَكَ وَأَرِنَا مَنَاسِكَنَا وَتُبْ عَلَيْنَا إِنَّكَ أَنْتَ التَّوَّابُ الرَّحِيمُ',
    transliteration:
      'Rabbenâ tekabbel minnâ inneke entes-semî‘ul-alîm. Rabbenâ vec‘alnâ müslimeyni leke ve min zürriyyetinâ ümmeten müslimeten leke ve erinâ menâsikenâ ve tüb aleynâ inneke entet-tevvâbür-rahîm.',
    translation:
      'Rabbimiz! Bizden kabul buyur; şüphesiz Sen hakkıyla işiten ve bilensin. Rabbimiz! Bizi Sana teslim olmuş kimseler kıl, soyumuzdan da Sana teslim olan bir ümmet çıkar. Bize ibadet yerlerimizi (menâsikimizi) göster ve tevbemizi kabul et; çünkü Sen tevbeleri çok kabul eden, çok merhametlisin.',
    source: 'Bakara Suresi, 2/127–128',
    sourceKind: 'quran',
    note: 'Makâm-ı İbrâhim’de ve ibadetlerin kabulü niyetiyle okunan mübarek Kur’an duasıdır.',
    categories: ['hac-umre', 'evlatlar', 'tovbe-istigfar', 'aile'],
  },
  {
    id: 'exp-hac-mekke-emniyet',
    title: 'Mekke ve İslam Beldelerine Emniyet ve Bereket Duası',
    arabicText:
      'رَبِّ اجْعَلْ هَذَا بَلَدًا آمِنًا وَارْزُقْ أَهْلَهُ مِنَ الثَّمَرَاتِ مَنْ آمَنَ مِنْهُمْ بِاللَّهِ وَالْيَوْمِ الْآخِرِ',
    transliteration:
      'Rabbic‘al hâzâ beleden âminen verzuk ehlehû mines-semerâti men âmene minhüm billâhi vel-yevmil-âhir.',
    translation:
      'Rabbim! Burayı güvenli bir belde kıl; halkından Allah’a ve ahiret gününe inananları çeşitli ürünlerle rızıklandır.',
    source: 'Bakara Suresi, 2/126',
    sourceKind: 'quran',
    note: 'Vatanımızın, Mekke-Medine’nin ve tüm İslam beldelerinin emniyeti ve bereketi için okunur.',
    categories: ['hac-umre', 'islam-alemi', 'rizik-zenginlik'],
  },
  {
    id: 'exp-hac-muzdalife',
    title: 'Meş‘ar-i Harâm ve Müzdelife’de Zikir ve Bağışlanma Duası',
    arabicText:
      'اللَّهُمَّ كَمَا وَقَفْتَنَا فِيهِ وَأَرَيْتَنَا إِيَّاهُ فَوَفِّقْنَا لِذِكْرِكَ كَمَا هَدَيْتَنَا، وَاغْفِرْ لَنَا وَارْحَمْنَا كَمَا وَعَدْتَنَا',
    transliteration:
      'Allâhümme kemâ vakaftenâ fîhi ve eraytenâ iyyâhü feveffiknâ li-zikrike kemâ hedeytenâ, vağfir lenâ verhamnâ kemâ ve‘adtenâ.',
    translation:
      'Allah’ım! Bizi bu mübarek mekânda durdurup burayı görmeyi nasip ettiğin gibi, bize hidayet verdiğin üzere Seni çokça zikretmeye muvaffak kıl; bize vaadettiğin gibi günahlarımızı bağışla ve merhamet eyle.',
    source: 'Bakara Suresi, 2/198 tefsiri; Hac Menâsiki',
    sourceKind: 'sahaba',
    note: 'Müzdelife vakfesinde sabah namazından sonra kıbleye dönülerek okunur.',
    categories: ['hac-umre', 'tovbe-istigfar'],
  },
  {
    id: 'exp-hac-seytan-taslama',
    title: 'Mina’da Cemre (Şeytan Taşlama) Tekbiri ve Duası',
    arabicText:
      'بِسْمِ اللَّهِ وَاللَّهُ أَكْبَرُ، رَغْمًا لِلشَّيْطَانِ وَرِضًا لِلرَّحْمَنِ، اللَّهُمَّ اجْعَلْهُ حَجًّا مَبْرُورًا وَذَنْبًا مَغْفُورًا وَسَعْيًا مَشْكُورًا',
    transliteration:
      'Bismillâhi vallâhü ekber, rağmen liş-şeytâni ve rıdan lir-rahmân. Allâhümmec‘alhü haccen mebrûran ve zenben mağfûran ve sa‘yen meşkûrâ.',
    translation:
      'Allah’ın adıyla, Allah en büyüktür! Şeytanın rağmına, Rahmân’ın rızası için! Allah’ım, bu haccı makbul (mebrûr) bir hac, günahı bağışlanmış ve gayreti övülmüş bir ibadet eyle.',
    source: 'Buhârî, Hac, 134; İbn Ömer (r.a.) rivayeti',
    sourceKind: 'sahaba',
    note: 'Her bir taş atılırken okunur; nefse ve şeytana karşı direnişin simgesidir.',
    categories: ['hac-umre', 'korunma', 'tovbe-istigfar'],
  },
  {
    id: 'exp-hac-ravza-selam',
    title: 'Medine-i Münevvere ve Ravza-i Mutahhara Selam Duası',
    arabicText:
      'السَّلَامُ عَلَيْكَ يَا رَسُولَ اللَّهِ، السَّلَامُ عَلَيْكَ يَا نَبِيَّ اللَّهِ، السَّلَامُ عَلَيْكَ يَا خِيَرَةَ اللَّهِ مِنْ خَلْقِهِ، أَشْهَدُ أَنَّكَ قَدْ بَلَّغْتَ الرِّسَالَةَ وَأَدَّيْتَ الْأَمَانَةَ وَنَصَحْتَ الْأُمَّةَ',
    transliteration:
      'Es-selâmü aleyke yâ Rasûlallâh, es-selâmü aleyke yâ Nebiyyallâh, es-selâmü aleyke yâ hıyeretallâhi min halkıh. Eşhedü enneke kad bellağter-risâlete ve eddeytel-emânete ve nasahtel-ümmeh.',
    translation:
      'Selam Sana olsun ey Allah’ın Resûlü! Selam Sana olsun ey Allah’ın Nebisi! Selam Sana olsun ey Allah’ın yarattıkları içinde en seçkini! Şahitlik ederim ki Sen risaleti eksiksiz tebliğ ettin, emaneti yerine getirdin ve ümmete en güzel şekilde nasihat ettin.',
    source: 'İbn Ömer (r.a.) Medine ziyareti rivayeti; Beyhakî',
    sourceKind: 'sahaba',
    note: 'Mescid-i Nebevî ziyaretinde veya uzaktan Peygamber Efendimiz’e (s.a.v.) muhabbetle selam gönderirken okunur.',
    categories: ['hac-umre', 'iman'],
  },
  {
    id: 'exp-hac-veda-tavafi',
    title: 'Veda Tavafı ve Kâbe’den Ayrılış Duası',
    arabicText:
      'اللَّهُمَّ لَا تَجْعَلْ هَذَا آخِرَ الْعَهْدِ بِبَيْتِكَ الْحَرَامِ، وَارْزُقْنِي الْعَوْدَ إِلَيْهِ مَرَّاتٍ بَعْدَ مَرَّاتٍ فِي عَافِيَةٍ وَسَلَامَةٍ',
    transliteration:
      'Allâhümme lâ tec‘al hâzâ âhiral-ahdi bi-beytikel-harâm, verzuknil-avde ileyhi merrâtin ba‘de merrâtin fî âfiyetin ve selâmeh.',
    translation:
      'Allah’ım! Bu ziyareti Beyt-i Harâm’ınla son buluşmam kılma; bana sağlık, afiyet ve selamet içinde buraya defalarca yeniden gelmeyi nasip eyle.',
    source: 'İmam Nevevî, el-Ezkâr (Veda Tavafı Duaları)',
    sourceKind: 'sahaba',
    note: 'Mekke’den ayrılırken veda tavafının ardından Kâbe’ye bakarak okunur.',
    categories: ['hac-umre', 'yolculuk'],
  },
  {
    id: 'exp-hac-donus-sukur',
    title: 'Hac ve Umreden Dönerken Okunan Peygamber Duası',
    arabicText:
      'آيِبُونَ تَائِبُونَ عَابِدُونَ سَاجِدُونَ لِرَبِّنَا حَامِدُونَ، صَدَقَ اللَّهُ وَعْدَهُ، وَنَصَرَ عَبْدَهُ، وَهَزَمَ الْأَحْزَابَ وَحْدَهُ',
    transliteration:
      'Âyibûne tâibûne âbidûne sâcidûne li-Rabbinâ hâmidûn. Sadakallâhü va‘deh, ve nesara abdeh, ve hezemel-ahzâbe vahdeh.',
    translation:
      'Tövbe ederek, kulluk ederek, secde ederek ve Rabbimize hamd ederek dönüyoruz. Allah vaadinde doğru çıktı, kuluna yardım etti ve düşman gruplarını tek başına bozguna uğrattı.',
    source: 'Buhârî, Hac, 157; Müslim, Hac, 428',
    sourceKind: 'hadith',
    note: 'Hac, umre veya hayırlı bir yolculuktan memlekete dönerken okunur.',
    categories: ['hac-umre', 'yolculuk', 'sukur'],
  },

  // ======================== 2. VEFAT EDENLER & KABİR (7 Yeni Benzersiz Dua) ========================
  {
    id: 'exp-vefat-cenaze-genel',
    title: 'Cenaze Namazında Okunan Kapsamlı Mağfiret Duası',
    arabicText:
      'اللَّهُمَّ اغْفِرْ لِحَيِّنَا وَمَيِّتِنَا، وَشَاهِدِنَا وَغَائِبِنَا، وَصَغِيرِنَا وَكَبِيرِنَا، وَذَكَرِنَا وَأُنْثَانَا، اللَّهُمَّ مَنْ أَحْيَيْتَهُ مِنَّا فَأَحْيِهِ عَلَى الْإِسْلَامِ، وَمَنْ تَوَفَّيْتَهُ مِنَّا فَتَوَفَّهُ عَلَى الْإِيمَانِ',
    transliteration:
      'Allâhümmağfir li-hayyinâ ve meyyitinâ ve şâhidinâ ve gâibinâ ve sağîrinâ ve kebîrinâ ve zekerinâ ve ünsânâ. Allâhümme men ahyeytehû minnâ fe-ahyihî alel-İslâm, ve men teveffeytehû minnâ fe-teveffehû alel-îmân.',
    translation:
      'Allah’ım! Dirimizi, ölümüzü, burada olanımızı, olmayanımızı, küçüğümüzü, büyüğümüzü, erkeğimizi ve kadınımızı bağışla! Allah’ım, bizden yaşattığını İslam üzere yaşat, vefat ettirdiğini de iman üzere vefat ettir!',
    source: 'Ebû Dâvûd, Cenâiz, 56; Tirmizî, Cenâiz, 38',
    sourceKind: 'hadith',
    note: 'Cenaze namazının üçüncü tekbirinden sonra ve geçmişlerimiz için okunur.',
    categories: ['vefat-edenler', 'ahiret', 'islam-alemi'],
  },
  {
    id: 'exp-vefat-kabir-ziyareti',
    title: 'Kabristan ve Kabir Ziyaretinde Okunan Selam ve Dua',
    arabicText:
      'السَّلَامُ عَلَيْكُمْ أَهْلَ الدِّيَارِ مِنَ الْمُؤْمِنِينَ وَالْمُسْلِمِينَ، وَإِنَّا إِنْ شَاءَ اللَّهُ بِكُمْ لَاحِقُونَ، نَسْأَلُ اللَّهَ لَنَا وَلَكُمُ الْعَافِيَةَ',
    transliteration:
      'Es-selâmü aleyküm ehled-diyâri minel-mü’minîne vel-müslimîn, ve innâ inşâallâhü biküm lâhikûn, nes’elüllâhe lenâ ve lekümül-âfiyeh.',
    translation:
      'Ey bu diyarın mü’min ve müslüman sakinleri, selam üzerinize olsun! İnşallah biz de sizlere kavuşacağız. Allah’tan hem kendimiz hem de sizler için afiyet ve rahmet dileriz.',
    source: 'Müslim, Cenâiz, 104',
    sourceKind: 'hadith',
    note: 'Kabristana girerken veya vefat eden yakınlarımızın kabrini ziyaret ederken okunur.',
    categories: ['vefat-edenler', 'ahiret'],
  },
  {
    id: 'exp-vefat-hasr-10',
    title: 'Bizden Önce İmanla Göçen Tüm Kardeşlerimiz İçin Kur’an Duası',
    arabicText:
      'رَبَّنَا اغْفِرْ لَنَا وَلِإِخْوَانِنَا الَّذِينَ سَبَقُونَا بِالْإِيمَانِ وَلَا تَجْعَلْ فِي قُلُوبِنَا غِلًّا لِلَّذِينَ آمَنُوا رَبَّنَا إِنَّكَ رَءُوفٌ رَحِيمٌ',
    transliteration:
      'Rabbenağfir lenâ ve li-ihvâninellezîne sebekûnâ bil-îmâni ve lâ tec‘al fî kulûbinâ ğillen lillezîne âmenû, Rabbenâ inneke raûfün rahîm.',
    translation:
      'Rabbimiz! Bizi ve bizden önce iman etmiş kardeşlerimizi bağışla; kalplerimizde iman edenlere karşı hiçbir kin ve haset bırakma! Rabbimiz, şüphesiz Sen çok şefkatli, çok merhametlisin.',
    source: 'Haşr Suresi, 59/10',
    sourceKind: 'quran',
    note: 'Vefat etmiş tüm mü’minlere rahmet ve kalbin kinden arınması için okunur.',
    categories: ['vefat-edenler', 'islam-alemi', 'tovbe-istigfar', 'huzur-mutluluk'],
  },
  {
    id: 'exp-vefat-kabir-genislik',
    title: 'Vefat Eden Yakınımızın Kabrinin Nur ve Cennet Bahçesi Olması İçin',
    arabicText:
      'اللَّهُمَّ اغْفِرْ لَهُ وَارْحَمْهُ، وَعَافِهِ وَاعْفُ عَنْهُ، وَأَكْرِمْ نُزُلَهُ، وَوَسِّعْ مُدْخَلَهُ، وَاغْسِلْهُ بِالْمَاءِ وَالثَّلْجِ وَالْبَرَدِ، وَنَقِّهِ مِنَ الْخَطَايَا كَمَا نَقَّيْتَ الثَّوْبَ الْأَبْيَضَ مِنَ الدَّنَسِ',
    transliteration:
      'Allâhümmağfir lehû verhamhü ve âfihî va‘fü anhü ve ekrim nüzülehû ve vessi‘ müdhalehû vağsilhü bil-mâi ves-selci vel-beradi ve nekkıhî minel-hatâyâ kemâ nekkaytes-sevbel-ebyada mined-denes.',
    translation:
      'Allah’ım! Onu bağışla, ona merhamet et, ona afiyet ver ve kusurlarını affet! Misafirliğini ikramlı kıl, kabrini genişlet; onu su, kar ve dolu ile yıka; beyaz elbisenin kirden arındırıldığı gibi onu günahlardan tertemiz eyle!',
    source: 'Müslim, Cenâiz, 85',
    sourceKind: 'hadith',
    note: 'Peygamber Efendimiz’in (s.a.v.) bir cenaze için okuduğu ve sahabenin “keşke o ölü ben olsaydım” diye gıpta ettiği eşsiz duadır.',
    categories: ['vefat-edenler', 'ahiret'],
  },
  {
    id: 'exp-vefat-taziye',
    title: 'Taziye ve Yakınını Kaybedene Sabır Duası',
    arabicText:
      'إِنَّ لِلَّهِ مَا أَخَذَ وَلَهُ مَا أَعْطَى وَكُلُّ شَيْءٍ عِنْدَهُ بِأَجَلٍ مُسَمًّى، فَلْتَصْبِرْ وَلْتَحْتَسِبْ',
    transliteration:
      'İnne lillâhi mâ ehaze ve lehû mâ a‘tâ ve küllü şey’in indehû bi-ecelin müsemmâ, fel-tasbir vel-tahtesib.',
    translation:
      'Aldığı da Allah’ındır, verdiği de O’nundur. O’nun katında her şeyin belirlenmiş bir süresi vardır. Sabret ve ecrini Allah’tan bekle!',
    source: 'Buhârî, Cenâiz, 33; Müslim, Cenâiz, 11',
    sourceKind: 'hadith',
    note: 'Yakınını kaybeden bir kardeşimize taziye verirken ve sabır dilerken okunur.',
    categories: ['vefat-edenler', 'huzur-mutluluk', 'aile'],
  },
  {
    id: 'exp-vefat-anne-baba-ibrahim',
    title: 'Anne, Baba ve Tüm Mü’minler İçin Hesap Günü Mağfiret Duası',
    arabicText:
      'رَبَّنَا اغْفِرْ لِي وَلِوَالِدَيَّ وَلِلْمُؤْمِنِينَ يَوْمَ يَقُومُ الْحِسَابُ',
    transliteration:
      'Rabbenağfir lî ve li-vâlideyye ve lil-mü’minîne yevme yekûmül-hisâb.',
    translation:
      'Rabbimiz! Hesapların görüleceği kıyamet gününde beni, anne-babamı ve bütün mü’minleri bağışla!',
    source: 'İbrâhim Suresi, 14/41',
    sourceKind: 'quran',
    note: 'Hayattaki veya vefat etmiş anne-babamız için her namazın sonunda okunması çok faziletlidir.',
    categories: ['vefat-edenler', 'aile', 'ahiret', 'tovbe-istigfar'],
  },
  {
    id: 'exp-vefat-husni-hatime',
    title: 'Hüsn-i Hâtime (İmanla Son Nefes) Duası — Hz. Yûsuf (a.s.)',
    arabicText:
      'فَاطِرَ السَّمَاوَاتِ وَالْأَرْضِ أَنْتَ وَلِيِّي فِي الدُّنْيَا وَالْآخِرَةِ تَوَفَّنِي مُسْلِمًا وَأَلْحِقْنِي بِالصَّالِحِينَ',
    transliteration:
      'Fâtıras-semâvâti vel-ard, ente veliyyî fid-dünyâ vel-âhirah, teveffenî müslimen ve elhıknî bis-sâlihîn.',
    translation:
      'Ey gökleri ve yeri yoktan var eden! Dünyada da ahirette de benim velîm (dostum ve yardımcım) Sensin. Benim canımı Müslüman olarak al ve beni salih kullarının arasına kat!',
    source: 'Yûsuf Suresi, 12/101',
    sourceKind: 'quran',
    note: 'İmanla son nefes ve salihlerle haşrolmak için sıkça okunan Kur’an duasıdır.',
    categories: ['vefat-edenler', 'ahiret', 'iman'],
  },

  // ======================== 3. YOLCULUK (6 Yeni Benzersiz Dua) ========================
  {
    id: 'exp-yolculuk-vasita',
    title: 'Araca, Uçağa veya Vasıtaya Binerken Okunan Kur’an Duası',
    arabicText:
      'سُبْحَانَ الَّذِي سَخَّرَ لَنَا هَذَا وَمَا كُنَّا لَهُ مُقْرِنِينَ، وَإِنَّا إِلَى رَبِّنَا لَمُنْقَلِبُونَ',
    transliteration:
      'Sübhânellezî sehhara lenâ hâzâ ve mâ künnâ lehû mukrinîn, ve innâ ilâ Rabbinâ le-münkalibûn.',
    translation:
      'Bunu bizim hizmetimize veren Allah’ı tesbih ederiz; yoksa bizim buna gücümüz yetmezdi. Şüphesiz biz sonunda Rabbimize döneceğiz.',
    source: 'Zuhruf Suresi, 43/13–14; Müslim, Hac, 425',
    sourceKind: 'quran',
    note: 'Araba, tren, uçak veya gemiye binerken 3 kez tekbir ve bu ayet okunur.',
    categories: ['yolculuk', 'korunma', 'sukur'],
  },
  {
    id: 'exp-yolculuk-gemi-ucak',
    title: 'Deniz ve Hava Yolculuğunda Emniyet Duası (Hz. Nûh a.s.)',
    arabicText:
      'بِسْمِ اللَّهِ مَجْرَاهَا وَمُرْسَاهَا إِنَّ رَبِّي لَغَفُورٌ رَحِيمٌ',
    transliteration:
      'Bismillâhi mecrâhâ ve mürsâhâ, inne Rabbî le-ğafûrün rahîm.',
    translation:
      'Onun akıp gitmesi de durması da Allah’ın adıyladır. Şüphesiz benim Rabbim çok bağışlayan, çok merhamet edendir.',
    source: 'Hûd Suresi, 11/41',
    sourceKind: 'quran',
    note: 'Gemiye, uçağa veya uzun bir yolculuğa çıkarken emniyet ve kazasız varış için okunur.',
    categories: ['yolculuk', 'korunma'],
  },
  {
    id: 'exp-yolculuk-yeni-sehir',
    title: 'Yeni Bir Şehre veya Beldeye Girerken Okunan Dua',
    arabicText:
      'اللَّهُمَّ رَبَّ السَّمَاوَاتِ السَّبْعِ وَمَا أَظْلَلْنَ، وَرَبَّ الْأَرَضِينَ السَّبْعِ وَمَا أَقْلَلْنَ، أَسْأَلُكَ خَيْرَ هَذِهِ الْقَرْيَةِ وَخَيْرَ أَهْلِهَا، وَأَعُوذُ بِكَ مِنْ شَرِّهَا وَشَرِّ أَهْلِهَا',
    transliteration:
      'Allâhümme Rabbes-semâvâtis-seb‘i ve mâ azlelne ve Rabbel-eradînes-seb‘i ve mâ aklelne, es’elüke hayra hâzihil-karyeti ve hayra ehlihâ, ve e‘ûzü bike min şerrihâ ve şerri ehlihâ.',
    translation:
      'Ey yedi kat göğün ve gölgelendirdiklerinin Rabbi, ey yedi kat yerin ve taşıdıklarının Rabbi olan Allah’ım! Senden bu şehrin hayrını ve halkının hayrını diler; onun şerrinden ve içindekilerin şerrinden Sana sığınırım.',
    source: 'Nesâî, es-Sünenü’l-Kübrâ, 8827; Hâkim, 2/100',
    sourceKind: 'hadith',
    note: 'Yeni bir şehre taşınırken, iş seyahatine veya tatile giderken şehre girildiğinde okunur.',
    categories: ['yolculuk', 'korunma', 'is-ticaret'],
  },
  {
    id: 'exp-yolculuk-ugurlama',
    title: 'Yolcuyu Uğurlarken Okunan Emanet Duası',
    arabicText:
      'أَسْتَوْدِعُ اللَّهَ دِينَكَ وَأَمَانَتَكَ وَخَوَاتِيمَ عَمَلِكَ، زَوَّدَكَ اللَّهُ التَّقْوَى وَغَفَرَ ذَنْبَكَ وَيَسَّرَ لَكَ الْخَيْرَ حَيْثُ مَا كُنْتَ',
    transliteration:
      'Estevdi‘ullâhe dîneke ve emâneteke ve havâtîme amelik. Zevvedekallâhüt-takvâ ve ğafera zenbeke ve yessera lekel-hayra haysü mâ künt.',
    translation:
      'Dinini, emanetini ve işlerinin sonunu Allah’a emanet ediyorum. Allah sana takva azığı versin, günahını bağışlasın ve nerede olursan ol hayrı sana kolaylaştırsın.',
    source: 'Ebû Dâvûd, Cihâd, 73; Tirmizî, Deavât, 44',
    sourceKind: 'hadith',
    note: 'Yola çıkan eşimizi, evladımızı veya dostumuzu uğurlarken okunur.',
    categories: ['yolculuk', 'aile', 'korunma'],
  },
  {
    id: 'exp-yolculuk-geceleme',
    title: 'Yolculukta Konaklanan Yerde Şerlerden Korunma Duası',
    arabicText:
      'أَعُوذُ بِكَلِمَاتِ اللَّهِ التَّامَّاتِ مِنْ شَرِّ مَا خَلَقَ',
    transliteration:
      'E‘ûzü bi-kelimâtillâhit-tâmmâti min şerri mâ halak.',
    translation:
      'Yarattığı her şeyin şerrinden Allah’ın eksiksiz ve kusursuz kelimelerine sığınırım.',
    source: 'Müslim, Zikir, 54',
    sourceKind: 'hadith',
    note: 'Peygamber Efendimiz (s.a.v.) “Bir yerde konaklayıp bunu okuyan kişiye oradan ayrılıncaya kadar hiçbir şey zarar veremez” buyurmuştur.',
    repeatSuggestion: '3 defa',
    categories: ['yolculuk', 'korunma', 'korku-endise'],
  },
  {
    id: 'exp-yolculuk-hayirli-giris',
    title: 'Hayırlı Giriş ve Hayırlı Çıkış Kur’an Duası',
    arabicText:
      'رَبِّ أَدْخِلْنِي مُدْخَلَ صِدْقٍ وَأَخْرِجْنِي مُخْرَجَ صِدْقٍ وَاجْعَلْ لِي مِنْ لَدُنْكَ سُلْطَانًا نَصِيرًا',
    transliteration:
      'Rabbi edhılnî müdhale sıdkın ve ahricnî muhrace sıdkın vec‘al lî min ledünke sultânen nasîrâ.',
    translation:
      'Rabbim! Gireceğim yere doğruluk ve esenlikle girmemi, çıkacağım yerden doğruluk ve esenlikle çıkmamı sağla; katından bana yardımcı bir güç ver!',
    source: 'İsrâ Suresi, 17/80',
    sourceKind: 'quran',
    note: 'Yolculuğa çıkarken, yeni bir işe, eve veya şehre girerken okunur.',
    categories: ['yolculuk', 'is-ticaret', 'korunma'],
  },

  // ======================== 4. EVLATLAR & AİLE (8 Yeni Benzersiz Dua) ========================
  {
    id: 'exp-evlat-namaz-nesil',
    title: 'Namazı Dosdoğru Kılan Salih Nesil Duası (Hz. İbrâhim a.s.)',
    arabicText:
      'رَبِّ اجْعَلْنِي مُقِيمَ الصَّلَاةِ وَمِنْ ذُرِّيَّتِي رَبَّنَا وَتَقَبَّلْ دُعَاءِ',
    transliteration:
      'Rabbic‘alnî mukîmes-salâti ve min zürriyyetî, Rabbenâ ve tekabbel du‘â’.',
    translation:
      'Rabbim! Beni ve soyumdan gelecek olanları namazı dosdoğru kılanlardan eyle! Rabbimiz, duamı kabul buyur!',
    source: 'İbrâhim Suresi, 14/40',
    sourceKind: 'quran',
    note: 'Çocuklarımızın ve torunlarımızın namazlı, imanlı yetişmesi için her gün okunur.',
    categories: ['evlatlar', 'aile', 'iman'],
  },
  {
    id: 'exp-evlat-zekeriyya',
    title: 'Temiz ve Hayırlı Nesil İsteme Duası (Hz. Zekeriyyâ a.s.)',
    arabicText:
      'رَبِّ هَبْ لِي مِنْ لَدُنْكَ ذُرِّيَّةً طَيِّبَةً إِنَّكَ سَمِيعُ الدُّعَاءِ',
    transliteration:
      'Rabbi heb lî min ledünke zürriyyeten tayyibeten inneke semî‘ud-du‘â’.',
    translation:
      'Rabbim! Bana kendi katından tertemiz ve hayırlı bir nesil bağışla! Şüphesiz Sen duayı hakkıyla işitensin.',
    source: 'Âl-i İmrân Suresi, 3/38',
    sourceKind: 'quran',
    note: 'Evlat sahibi olmak isteyenler ve evlatlarının hayırlı olması için dua edenler okur.',
    categories: ['evlatlar', 'aile', 'evlilik'],
  },
  {
    id: 'exp-evlat-hasan-huseyin-nazar',
    title: 'Çocukları Nazar, Kem Göz ve Her Şerden Koruma Duası',
    arabicText:
      'أُعِيذُكُمَا بِكَلِمَاتِ اللَّهِ التَّامَّةِ مِنْ كُلِّ شَيْطَانٍ وَهَامَّةٍ وَمِنْ كُلِّ عَيْنٍ لَامَّةٍ',
    transliteration:
      'U‘îzükümâ bi-kelimâtillâhit-tâmmeti min külli şeytânin ve hâmmetin ve min külli aynin lâmmeh.',
    translation:
      'Her türlü şeytandan, zehirli haşerattan ve bütün kem gözlerden (nazardan) sizleri Allah’ın tam ve kusursuz kelimelerine sığındırırım.',
    source: 'Buhârî, Enbiyâ, 10',
    sourceKind: 'hadith',
    note: 'Peygamber Efendimiz’in (s.a.v.) torunları Hz. Hasan ve Hz. Hüseyin’e okuduğu nazar koruma duasıdır.',
    repeatSuggestion: 'Sabah ve akşam 3 defa',
    categories: ['evlatlar', 'korunma', 'aile'],
  },
  {
    id: 'exp-evlat-goz-aydinligi',
    title: 'Göz Aydınlığı Eş ve Evlat Duası (Furkân 74)',
    arabicText:
      'رَبَّنَا هَبْ لَنَا مِنْ أَزْوَاجِنَا وَذُرِّيَّاتِنَا قُرَّةَ أَعْيُنٍ وَاجْعَلْنَا لِلْمُتَّقِينَ إِمَامًا',
    transliteration:
      'Rabbenâ heb lenâ min ezvâcinâ ve zürriyyâtinâ kurrate a‘yünin vec‘alnâ lil-müttekîne imâmâ.',
    translation:
      'Rabbimiz! Bize eşlerimizden ve nesillerimizden göz aydınlığı (gönül ferahlığı) olacak kimseler lütfet ve bizi takva sahiplerine önder kıl!',
    source: 'Furkân Suresi, 25/74',
    sourceKind: 'quran',
    note: 'Aile saadeti, hayırlı eş ve hayırlı evlatlar için Kur’an’ın en meşhur aile duasıdır.',
    categories: ['evlatlar', 'aile', 'evlilik', 'huzur-mutluluk'],
  },
  {
    id: 'exp-evlat-ahqaf-15',
    title: 'Ailece Şükür, Anne-Babaya İyilik ve Islah-ı Nesil Duası',
    arabicText:
      'رَبِّ أَوْزِعْنِي أَنْ أَشْكُرَ نِعْمَتَكَ الَّتِي أَنْعَمْتَ عَلَيَّ وَعَلَى وَالِدَيَّ وَأَنْ أَعْمَلَ صَالِحًا تَرْضَاهُ وَأَصْلِحْ لِي فِي ذُرِّيَّتِي إِنِّي تُبْتُ إِلَيْكَ وَإِنِّي مِنَ الْمُسْلِمِينَ',
    transliteration:
      'Rabbi evzi‘nî en eşküra ni‘metekelletî en‘amte aleyye ve alâ vâlideyye ve en a‘mele sâlihan terdâhü ve aslıh lî fî zürriyyetî, innî tübtü ileyke ve innî minel-müslimîn.',
    translation:
      'Rabbim! Bana ve anne-babama verdiğin nimetlere şükretmemi, razı olacağın salih ameller işlememi bana ilham et; neslimi de benim için ıslah eyle! Şüphesiz ben Sana tövbe ettim ve ben Sana teslim olanlardanım.',
    source: 'Ahkâf Suresi, 46/15',
    sourceKind: 'quran',
    note: 'Özellikle kırk yaşından sonra ve çocuklarımızın ahlaken güzelleşmesi için okunur.',
    categories: ['evlatlar', 'aile', 'sukur', 'tovbe-istigfar'],
  },
  {
    id: 'exp-aile-anne-baba-merhamet',
    title: 'Anne ve Babaya Merhamet Duası (İsrâ 24)',
    arabicText:
      'رَبِّ ارْحَمْهُمَا كَمَا رَبَّيَانِي صَغِيرًا',
    transliteration:
      'Rabbirhamhümâ kemâ rabbeyânî sağîrâ.',
    translation:
      'Rabbim! Küçüklüğümde onlar beni nasıl şefkatle büyütüp yetiştirdilerse, Sen de onlara öylece merhamet eyle!',
    source: 'İsrâ Suresi, 17/24',
    sourceKind: 'quran',
    note: 'Kur’an-ı Kerim’de bizzat anne-babamıza yapmamız emredilen en güzel vefa duasıdır.',
    categories: ['aile', 'vefat-edenler'],
  },
  {
    id: 'exp-aile-eve-bereket',
    title: 'Eve Girerken Huzur, Bereket ve Selamet Duası',
    arabicText:
      'اللَّهُمَّ إِنِّي أَسْأَلُكَ خَيْرَ الْمَوْلَجِ وَخَيْرَ الْمَخْرَجِ، بِسْمِ اللَّهِ وَلَجْنَا وَبِسْمِ اللَّهِ خَرَجْنَا وَعَلَى اللَّهِ رَبِّنَا تَوَكَّلْنَا',
    transliteration:
      'Allâhümme innî es’elüke hayral-mevleci ve hayral-mahrac, bismillâhi velecnâ ve bismillâhi haracnâ ve alallâhi Rabbinâ tevekkelnâ.',
    translation:
      'Allah’ım! Senden hayırlı giriş ve hayırlı çıkış dilerim. Allah’ın adıyla eve girdik, Allah’ın adıyla çıktık ve Rabbimiz olan Allah’a tevekkül ettik.',
    source: 'Ebû Dâvûd, Edeb, 112',
    sourceKind: 'hadith',
    note: 'Eve girerken okunup aile fertlerine selam verilir; evin bereket ve huzuruna vesile olur.',
    categories: ['aile', 'gunluk-hayat', 'huzur-mutluluk', 'korunma'],
  },
  {
    id: 'exp-aile-meveddet',
    title: 'Eşler Arasında Sevgi, Rahmet ve Geçim Duası',
    arabicText:
      'اللَّهُمَّ أَلِّفْ بَيْنَ قُلُوبِنَا، وَأَصْلِحْ ذَاتَ بَيْنِنَا، وَاهْدِنَا سُبُلَ السَّلَامِ، وَنَجِّنَا مِنَ الظُّلُمَاتِ إِلَى النُّورِ',
    transliteration:
      'Allâhümme ellif beyne kulûbinâ ve aslıh zâte beyninâ vehdinâ sübüles-selâmi ve neccinâ minez-zulümâti ilen-nûr.',
    translation:
      'Allah’ım! Kalplerimizi birbirine ısındırıp birleştir, aramızı ıslah eyle, bizi esenlik yollarına ilet ve karanlıklardan aydınlığa çıkar!',
    source: 'Ebû Dâvûd, Salât, 178; Hâkim, el-Müstedrek',
    sourceKind: 'hadith',
    note: 'Aile içinde kırgınlıkları gidermek, muhabbeti ve barışı güçlendirmek için okunur.',
    categories: ['aile', 'evlilik', 'huzur-mutluluk'],
  },

  // ======================== 5. SAĞLIK & ŞİFA (6 Yeni Benzersiz Dua) ========================
  {
    id: 'exp-sifa-eyyub',
    title: 'Hz. Eyyûb’un (a.s.) Hastalık ve Dertten Şifa Duası',
    arabicText:
      'أَنِّي مَسَّنِيَ الضُّرُّ وَأَنْتَ أَرْحَمُ الرَّاحِمِينَ',
    transliteration:
      'Ennî messeniyed-durru ve ente erhamür-râhimîn.',
    translation:
      'Rabbim! Şüphesiz bana zarar (hastalık ve sıkıntı) dokundu; Sen ise merhamet edenlerin en merhametlisisin!',
    source: 'Enbiyâ Suresi, 21/83',
    sourceKind: 'quran',
    note: 'Ağır hastalık, uzun süren dert ve çaresizlik anlarında sabırla okunur.',
    categories: ['saglik-sifa', 'korku-endise'],
  },
  {
    id: 'exp-sifa-agriyan-yer',
    title: 'Ağrıyan Yere El Koyarak 7 Defa Okunan Şifa Duası',
    arabicText:
      'أَعُوذُ بِاللَّهِ وَقُدْرَتِهِ مِنْ شَرِّ مَا أَجِدُ وَأُحَاذِرُ',
    transliteration:
      'E‘ûzü billâhi ve kudratihî min şerri mâ ecidü ve uhâzir.',
    translation:
      'Hissettiğim ve sakındığım bu ağrının ve hastalığın şerrinden Allah’a ve O’nun kudretine sığınırım.',
    source: 'Müslim, Selâm, 67',
    sourceKind: 'hadith',
    note: 'Ağrıyan yere sağ el konulur, 3 defa “Bismillâh” denir ve bu dua 7 defa okunur.',
    repeatSuggestion: '3 Bismillâh + 7 defa bu dua',
    categories: ['saglik-sifa', 'korunma'],
  },
  {
    id: 'exp-sifa-ezhibil-bese',
    title: '“Ey İnsanların Rabbi, Şifayı Ver!” — Nebevî Şifa Duası',
    arabicText:
      'اللَّهُمَّ رَبَّ النَّاسِ أَذْهِبِ الْبَأْسَ، اشْفِ أَنْتَ الشَّافِي، لَا شِفَاءَ إِلَّا شِفَاؤُكَ، شِفَاءً لَا يُغَادِرُ سَقَمًا',
    transliteration:
      'Allâhümme Rabben-nâs ezhibil-be’s, işfi enteş-şâfî, lâ şifâe illâ şifâük, şifâen lâ yüğâdiru sekamâ.',
    translation:
      'Ey insanların Rabbi olan Allah’ım! Bu hastalığı ve acıyı gider, şifa ver; gerçek şifa veren ancak Sensin. Senin şifandan başka şifa yoktur; geride hiçbir hastalık bırakmayan tam bir şifa ver!',
    source: 'Buhârî, Tıb, 38; Müslim, Selâm, 46',
    sourceKind: 'hadith',
    note: 'Peygamber Efendimiz’in (s.a.v.) hastaları ziyaret ederken en çok okuduğu şifa duasıdır.',
    categories: ['saglik-sifa', 'aile'],
  },
  {
    id: 'exp-sifa-hasta-ziyaret-7',
    title: 'Hasta Ziyaretinde 7 Defa Okunan Arş-ı Azîm Şifa Duası',
    arabicText:
      'أَسْأَلُ اللَّهَ الْعَظِيمَ رَبَّ الْعَرْشِ الْعَظِيمِ أَنْ يَشْفِيَكَ',
    transliteration:
      'Es’elüllâhel-azîme Rabbel-arşil-azîmi en yeşfiyek.',
    translation:
      'Büyük Arş’ın Rabbi olan yüce Allah’tan sana şifa vermesini niyaz ediyorum.',
    source: 'Ebû Dâvûd, Cenâiz, 12; Tirmizî, Tıb, 32',
    sourceKind: 'hadith',
    note: 'Hadis-i şerifte eceli gelmemiş bir hastanın yanında 7 defa okunduğunda Allah’ın ona şifa vereceği müjdelenmiştir.',
    repeatSuggestion: '7 defa',
    categories: ['saglik-sifa'],
  },
  {
    id: 'exp-sifa-suara-80',
    title: 'Şifayı Yalnız Allah’tan Bekleme Teslimiyeti (Hz. İbrâhim a.s.)',
    arabicText:
      'وَإِذَا مَرِضْتُ فَهُوَ يَشْفِينِ',
    transliteration:
      'Ve izâ maridtü fe-hüve yeşfîn.',
    translation:
      'Hastalandığım zaman bana şifa veren ancak O’dur (Allah’tır).',
    source: 'Şuarâ Suresi, 26/80',
    sourceKind: 'quran',
    note: 'Tedavi olurken ve ilaç içerken şifayı bizzat Allah’tan bekleyerek okunur.',
    categories: ['saglik-sifa', 'iman'],
  },
  {
    id: 'exp-sifa-afiyet-beden',
    title: 'Beden, Kulak ve Göz Sağlığı İçin Sabah-Akşam Afiyet Duası',
    arabicText:
      'اللَّهُمَّ عَافِنِي فِي بَدَنِي، اللَّهُمَّ عَافِنِي فِي سَمْعِي، اللَّهُمَّ عَافِنِي فِي بَصَرِي، لَا إِلَهَ إِلَّا أَنْتَ',
    transliteration:
      'Allâhümme âfinî fî bedenî, Allâhümme âfinî fî sem‘î, Allâhümme âfinî fî basarî, lâ ilâhe illâ ent.',
    translation:
      'Allah’ım, bedenime afiyet ver! Allah’ım, kulağıma afiyet ver! Allah’ım, gözüme afiyet ver! Senden başka ilah yoktur.',
    source: 'Ebû Dâvûd, Edeb, 101',
    sourceKind: 'hadith',
    note: 'Sabah ve akşam 3’er defa okunması tavsiye edilen nebevî sağlık ve afiyet duasıdır.',
    repeatSuggestion: 'Sabah ve akşam 3 defa',
    categories: ['saglik-sifa', 'gunluk-hayat'],
  },

  // ======================== 6. İSLAM ÂLEMİ, MAZLUMLAR & ÜMMET (5 Yeni Benzersiz Dua) ========================
  {
    id: 'exp-ummet-mazlumlar',
    title: 'Mazlumlar ve Zulüm Altındaki Kardeşlerimiz İçin Kur’an Duası',
    arabicText:
      'رَبَّنَا أَخْرِجْنَا مِنْ هَذِهِ الْقَرْيَةِ الظَّالِمِ أَهْلُهَا وَاجْعَلْ لَنَا مِنْ لَدُنْكَ وَلِيًّا وَاجْعَلْ لَنَا مِنْ لَدُنْكَ نَصِيرًا',
    transliteration:
      'Rabbenâ ahricnâ min hâzihil-karyetiz-zâlimi ehlühâ vec‘al lenâ min ledünke veliyyen vec‘al lenâ min ledünke nasîrâ.',
    translation:
      'Rabbimiz! Bizi halkı zalim olan bu sıkıntıdan kurtar; katından bize bir dost (koruyucu) gönder ve katından bize bir yardımcı ver!',
    source: 'Nisâ Suresi, 4/75',
    sourceKind: 'quran',
    note: 'Dünyanın dört bir yanındaki mazlum Müslümanların kurtuluşu ve selameti için okunur.',
    categories: ['islam-alemi', 'korunma'],
  },
  {
    id: 'exp-ummet-zafer-sebat',
    title: 'Zorluk ve İmtihan Karşısında Sabır, Sebat ve Yardım Duası',
    arabicText:
      'رَبَّنَا أَفْرِغْ عَلَيْنَا صَبْرًا وَثَبِّتْ أَقْدَامَنَا وَانْصُرْنَا عَلَى الْقَوْمِ الْكَافِرِينَ',
    transliteration:
      'Rabbenâ efriğ aleynâ sabran ve sebbit akdâmenâ vensurnâ alel-kavmil-kâfirîn.',
    translation:
      'Rabbimiz! Üzerimize bol sabır yağdır, ayaklarımızı sabit kıl ve hakka düşman olan topluluklara karşı bize yardım eyle!',
    source: 'Bakara Suresi, 2/250',
    sourceKind: 'quran',
    note: 'Tâlût’un mü’min ordusunun Câlût karşısında okuduğu ve zafere ulaştığı mübarek duadır.',
    categories: ['islam-alemi', 'korku-endise', 'iman'],
  },
  {
    id: 'exp-ummet-birlik',
    title: 'Ümmetin Birliği, Kardeşliği ve Huzuru İçin Dua',
    arabicText:
      'اللَّهُمَّ أَصْلِحْ أُمَّةَ مُحَمَّدٍ، اللَّهُمَّ فَرِّجْ عَنْ أُمَّةِ مُحَمَّدٍ، اللَّهُمَّ ارْحَمْ أُمَّةَ مُحَمَّدٍ صَلَّى اللَّهُ عَلَيْهِ وَسَلَّمَ',
    transliteration:
      'Allâhümme aslıh ümmete Muhammed, Allâhümme ferric an ümmeti Muhammed, Allâhümmerham ümmete Muhammedin sallallâhü aleyhi ve sellem.',
    translation:
      'Allah’ım! Ümmet-i Muhammed’i ıslah eyle! Allah’ım! Ümmet-i Muhammed’in sıkıntılarını giderip ferahlık ver! Allah’ım! Ümmet-i Muhammed’e merhamet eyle!',
    source: 'İslam Âlimleri ve Selef-i Sâlihîn Duası',
    sourceKind: 'sahaba',
    note: 'Her gün sabah-akşam tüm İslam âlemi ve mazlumlar niyetiyle okunur.',
    categories: ['islam-alemi', 'huzur-mutluluk'],
  },
  {
    id: 'exp-ummet-kudus-aksa',
    title: 'Mescid-i Aksâ, Kudüs ve Mukaddes Beldelerin Muhafazası İçin Dua',
    arabicText:
      'اللَّهُمَّ احْفَظِ الْمَسْجِدَ الْأَقْصَى وَبَارِكْ فِيهِ وَحَوْلَهُ، وَفُكَّ أَسْرَهُ، وَارْزُقْنَا فِيهِ صَلَاةً قَبْلَ الْمَمَاتِ',
    transliteration:
      'Allâhümmehfazil-Mescidel-Aksâ ve bârik fîhi ve havleh, ve fükke esrah, verzuknâ fîhi salâten kablel-memât.',
    translation:
      'Allah’ım! Mescid-i Aksâ’yı muhafaza eyle, içini ve çevresini mübarek kıl, onu esaretten kurtar ve vefat etmeden önce orada huzurla namaz kılmayı bizlere nasip eyle!',
    source: 'İsrâ Suresi, 17/1 ışığında İslam Âlimlerinin Duası',
    sourceKind: 'sahaba',
    note: 'İlk kıblemiz Mescid-i Aksâ ve tüm mazlum beldeler için okunur.',
    categories: ['islam-alemi', 'hac-umre'],
  },
  {
    id: 'exp-ummet-zalim-fitne',
    title: 'Zalimlerin ve Fitnenin Şerrinden Korunma Duası (Hz. Mûsâ a.s. Kavmi)',
    arabicText:
      'عَلَى اللَّهِ تَوَكَّلْنَا رَبَّنَا لَا تَجْعَلْنَا فِتْنَةً لِلْقَوْمِ الظَّالِمِينَ، وَنَجِّنَا بِرَحْمَتِكَ مِنَ الْقَوْمِ الْكَافِرِينَ',
    transliteration:
      'Alallâhi tevekkelnâ, Rabbenâ lâ tec‘alnâ fitneten lil-kavmiz-zâlimîn, ve neccinâ bi-rahmetike minel-kavmil-kâfirîn.',
    translation:
      'Biz yalnız Allah’a tevekkül ettik! Rabbimiz, bizi zalimler topluluğunun baskı ve fitnesine uğratma; rahmetinle bizi inkârcı topluluğun şerrinden kurtar!',
    source: 'Yûnus Suresi, 10/85–86',
    sourceKind: 'quran',
    note: 'Zulüm, haksızlık ve toplumsal fitnelerden korunmak için okunur.',
    categories: ['islam-alemi', 'korunma', 'korku-endise'],
  },

  // ======================== 7. BORÇ, RIZIK, İLİM & KALP FERAHLIĞI (6 Yeni Sahabe & Âlim Duası) ========================
  {
    id: 'exp-borc-ali-kifayet',
    title: 'Hz. Ali’nin (r.a.) Öğrettiği Dağlar Kadar Borcu Ödeten Dua',
    arabicText:
      'اللَّهُمَّ اكْفِنِي بِحَلَالِكَ عَنْ حَرَامِكَ وَأَغْنِنِي بِفَضْلِكَ عَمَّنْ سِوَاكَ',
    transliteration:
      'Allâhümmekfinî bi-halâlike an harâmike ve ağninî bi-fadlike ammen sivâk.',
    translation:
      'Allah’ım! Helalinle beni haramından koruyup yetindir ve lütfunla beni Senden başkasına muhtaç etme!',
    source: 'Tirmizî, Deavât, 110 (Hz. Ali r.a. rivayeti)',
    sourceKind: 'hadith',
    note: 'Hz. Ali (r.a.), “Üzerinde Sebîr dağı kadar borç olsa bile bunu okursan Allah ödemeni kolaylaştırır” buyurmuştur.',
    repeatSuggestion: 'Her namazdan sonra 3 veya 7 defa',
    categories: ['borc-maddi', 'rizik-zenginlik', 'is-ticaret'],
  },
  {
    id: 'exp-borc-mülk-26',
    title: 'Mülkün Gerçek Sahibinden Borçtan Kurtuluş ve Genişlik Duası',
    arabicText:
      'قُلِ اللَّهُمَّ مَالِكَ الْمُلْكِ تُؤْتِي الْمُلْكَ مَنْ تَشَاءُ وَتَنْزِعُ الْمُلْكَ مِمَّنْ تَشَاءُ وَتُعِزُّ مَنْ تَشَاءُ وَتُذِلُّ مَنْ تَشَاءُ بِيَدِكَ الْخَيْرُ إِنَّكَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ',
    transliteration:
      'Kulillâhümme mâlikel-mülki tü’til-mülke men teşâü ve tenzi‘ul-mülke mimmen teşâü ve tü‘ızzü men teşâü ve tüzillü men teşâü bi-yedikel-hayru inneke alâ külli şey’in kadîr.',
    translation:
      'De ki: Ey mülkün gerçek sahibi olan Allah’ım! Sen mülkü dilediğine verir, dilediğinden alırsın; dilediğini aziz kılar, dilediğini alçaltırsın. Bütün hayır Senin elindedir. Şüphesiz Sen her şeye kadirsin.',
    source: 'Âl-i İmrân Suresi, 3/26; Taberânî (Muâz b. Cebel r.a.)',
    sourceKind: 'quran',
    note: 'Peygamber Efendimiz’in (s.a.v.) borç sıkıntısı çeken Muâz b. Cebel’e (r.a.) okumasını öğrettiği ayettir.',
    categories: ['borc-maddi', 'rizik-zenginlik', 'is-ticaret'],
  },
  {
    id: 'exp-ilim-taha-114',
    title: 'İlmi, Anlayışı ve Başarıyı Artıran Kur’an Duası (Tâhâ 114)',
    arabicText:
      'رَبِّ زِدْنِي عِلْمًا وَفَهْمًا وَأَلْحِقْنِي بِالصَّالِحِينَ',
    transliteration:
      'Rabbi zidnî ilmen ve fehmen ve elhıknî bis-sâlihîn.',
    translation:
      'Rabbim! İlmimi ve anlayışımı artır ve beni salih kullarının arasına kat!',
    source: 'Tâhâ Suresi, 20/114; Şuarâ, 26/83',
    sourceKind: 'quran',
    note: 'Ders çalışırken, sınava girerken ve ilim öğrenirken okunur.',
    categories: ['ilim-egitim', 'evlatlar'],
  },
  {
    id: 'exp-korku-omer-kalp',
    title: 'Hz. Ömer’in (r.a.) Sırat-ı Müstakîm ve Kalp Sebatı Duası',
    arabicText:
      'اللَّهُمَّ اجْعَلْ عَمَلِي كُلَّهُ صَالِحًا، وَاجْعَلْهُ لِوَجْهِكَ خَالِصًا، وَلَا تَجْعَلْ لِأَحَدٍ فِيهِ شَيْئًا',
    transliteration:
      'Allâhümmec‘al amelî küllehû sâlihan vec‘alhü li-vechike hâlisan ve lâ tec‘al li-ehadin fîhi şey’â.',
    translation:
      'Allah’ım! Bütün amellerimi salih eyle, hepsini yalnızca Senin rızan için halis kıl ve içinde Senden başka hiç kimseye (riya ve gösterişe) pay bırakma!',
    source: 'Hz. Ömer b. Hattâb (r.a.) — İbn Ebî Şeybe, Musannef',
    sourceKind: 'sahaba',
    note: 'İhlas, samimiyet ve işlerin Allah rızasına uygun bereketlenmesi için okunur.',
    categories: ['iman', 'tovbe-istigfar', 'is-ticaret'],
  },
  {
    id: 'exp-korku-ebubekir-magfiret',
    title: 'Hz. Ebû Bekir’in (r.a.) Namazda Okuduğu Eşsiz Mağfiret Duası',
    arabicText:
      'اللَّهُمَّ إِنِّي ظَلَمْتُ نَفْسِي ظُلْمًا كَثِيرًا وَلَا يَغْفِرُ الذُّنُوبَ إِلَّا أَنْتَ، فَاغْفِرْ لِي مَغْفِرَةً مِنْ عِنْدِكَ وَارْحَمْنِي إِنَّكَ أَنْتَ الْغَفُورُ الرَّحِيمُ',
    transliteration:
      'Allâhümme innî zalemtü nefsî zulmen kesîran ve lâ yağfiruz-zünûbe illâ ent, fağfir lî mağfiraten min indike verhamnî inneke entel-ğafûrur-rahîm.',
    translation:
      'Allah’ım! Ben nefsime çok zulmettim; günahları Senden başka bağışlayacak yoktur. Kendi katından büyük bir mağfiretle beni bağışla ve bana merhamet et; çünkü Sen çok bağışlayan, çok merhamet edensin!',
    source: 'Buhârî, Ezân, 149; Müslim, Zikir, 48',
    sourceKind: 'hadith',
    note: 'Peygamber Efendimiz’in (s.a.v.) Hz. Ebû Bekir’e (r.a.) namazda selamdan önce okuması için öğrettiği duadır.',
    categories: ['tovbe-istigfar', 'korku-endise', 'ahiret'],
  },
  {
    id: 'exp-huzur-gazali-tevekkul',
    title: 'İmam Gazâlî’nin Gönül Ferahlığı ve Tevekkül Duası',
    arabicText:
      'اللَّهُمَّ إِنِّي أَسْأَلُكَ نَفْسًا بِكَ مُطْمَئِنَّةً، تُؤْمِنُ بِلِقَائِكَ، وَتَرْضَى بِقَضَائِكَ، وَتَقْنَعُ بِعَطَائِكَ',
    transliteration:
      'Allâhümme innî es’elüke nefsen bike mutme’inneh, tü’minü bi-likâike ve terdâ bi-kadâike ve takna‘u bi-atâik.',
    translation:
      'Allah’ım! Senden Seninle huzur bulmuş (mutmain) bir gönül isterim ki; Sana kavuşmaya iman etsin, kazana ve kaderine razı olsun, verdiğin nimete kanaat etsin.',
    source: 'Taberânî, el-Mu‘cemü’l-Kebîr; İmam Gazâlî, İhyâ',
    sourceKind: 'sahaba',
    note: 'İç huzursuzluk, gelecek kaygısı ve daralma anlarında kalbi sükûnete kavuşturur.',
    categories: ['huzur-mutluluk', 'korku-endise', 'sukur', 'iman'],
  },
];
