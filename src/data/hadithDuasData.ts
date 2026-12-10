// Sahih Hadislerde Geçen 34 Benzersiz Nebevî Dua
// (Önceki Ansiklopedi bölümündeki 2 hadis duası enc-11 ve enc-12 de buraya entegre edilmiştir)

export interface HadithDuaItem {
  id: string;
  sourceHadith: string;
  title: Record<string, string>;
  arabicText: string;
  transliteration: string;
  translation: Record<string, string>;
  virtueOrOccasion: Record<string, string>;
}

export const hadithDuasCatalog: HadithDuaItem[] = [
  {
    id: 'hd-1',
    sourceHadith: 'Buhârî, Deavât, 36; Müslim, Zikir, 73',
    title: { tr: 'Borçtan, Acizlikten ve Tembellikten Sığınma Duası', en: 'Seeking Refuge from Debt & Laziness' },
    arabicText: 'اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنَ الْهَمِّ وَالْحَزَنِ، وَأَعُوذُ بِكَ مِنَ الْعَجْزِ وَالْكَسَلِ، وَأَعُوذُ بِكَ مِنَ الْبُخْلِ وَالْجُبْنِ، وَأَعُوذُ بِكَ مِنْ غَلَبَةِ الدَّيْنِ وَقَهْرِ الرِّجَالِ',
    transliteration: 'Allâhümme innî eûzü bike mine’l-hemmi ve’l-hazen, ve eûzü bike mine’l-aczi ve’l-kesel, ve eûzü bike mine’l-buhli ve’l-cübn, ve eûzü bike min ğalebeti’d-deyni ve kahri’r-ricâl.',
    translation: {
      tr: 'Allah’ım! Kederden ve hüzünden, acizlikten ve tembellikten, korkaklıktan ve cimrilikten, borç altında kalmaktan ve insanların zulmünden Sana sığınırım.',
      en: 'O Allah, I seek refuge in You from anxiety and grief, helplessness and laziness, cowardice and miserliness, and the burden of debt and the oppression of men.',
    },
    virtueOrOccasion: {
      tr: 'Peygamber Efendimizin borçtan ve ruhsal sıkıntılardan kurtulmak için sıklıkla okuduğu mübarek dua.',
      en: 'The blessed prayer frequently recited by the Prophet to relieve debts and anxiety.',
    },
  },
  {
    id: 'hd-2',
    sourceHadith: 'Buhârî, Deavât, 28; Müslim, Zikir, 53',
    title: { tr: 'İmtihanların Şerrinden ve Kötü Kaderden Sığınma', en: 'Protection from Severe Trials & Bad Fate' },
    arabicText: 'اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنْ جَهْدِ الْبَلَاءِ، وَدَرَكِ الشَّقَاءِ، وَسُوءِ الْقَضَاءِ، وَشَمَاتَةِ الْأَعْدَاءِ',
    transliteration: 'Allâhümme innî eûzü bike min cehdi’l-belâ, ve dereki’ş-şekâ, ve sûi’l-kadâ, ve şemâteti’l-a‘dâ.',
    translation: {
      tr: 'Allah’ım! Belanın şiddetinden, bedbahtlığa düşmekten, kötü kaderden ve düşmanların sevinmesinden Sana sığınırım.',
      en: 'O Allah, I seek refuge in You from severe trials, wretchedness, bad decree, and the gloating of enemies.',
    },
    virtueOrOccasion: {
      tr: 'Her türlü ağır musibet ve sıkıntıya karşı Peygamberimizin sığındığı kapsamlı istiaze.',
      en: 'A comprehensive supplication seeking divine protection against all forms of distress.',
    },
  },
  {
    id: 'hd-3',
    sourceHadith: 'Müslim, Zikir, 72; Tirmizî, Deavât, 72',
    title: { tr: 'Hidayet, Takva, İffet ve Gönül Zenginliği Duası', en: 'Prayer for Guidance, Piety & Sufficiency' },
    arabicText: 'اللَّهُمَّ إِنِّي أَسْأَلُكَ الْهُدَى وَالتُّقَى وَالْعَفَافَ وَالْغِنَى',
    transliteration: 'Allâhümme innî es’elüke’l-hüdâ ve’t-tükâ ve’l-afâfe ve’l-ğınâ.',
    translation: {
      tr: 'Allah’ım! Senden hidayet, takva, iffet ve gönül zenginliği (göz tokluğu) istiyorum.',
      en: 'O Allah, I ask You for guidance, piety, chastity, and self-sufficiency.',
    },
    virtueOrOccasion: {
      tr: 'Manevi zenginlik, iffet ve dosdoğru hayat için yapılan en özlü sünnet dua.',
      en: 'One of the most concise and powerful Prophetic prayers for spiritual richness.',
    },
  },
  {
    id: 'hd-4',
    sourceHadith: 'Buhârî, Tıbb, 37; Müslim, Selâm, 47',
    title: { tr: 'Hastalıklar İçin Şifa ve Afiyet Duası', en: 'Healing and Health Supplication' },
    arabicText: 'اللَّهُمَّ رَبَّ النَّاسِ، أَذْهِبِ الْبَاسَ، اشْفِ أَنْتَ الشَّافِي، لَا شِفَاءَ إِلَّا شِفَاؤُكَ، شِفَاءً لَا يُغَادِرُ سَقَمًا',
    transliteration: 'Allâhümme Rabbe’n-nâs, ezhibi’l-be’se, işfi ente’ş-Şâfî, lâ şifâe illâ şifâük, şifâen lâ yüğâdiru sekamâ.',
    translation: {
      tr: 'Ey insanların Rabbi olan Allah’ım! Bu sıkıntıyı gider, şifa ver. Sen şifa verensin. Senin vereceğin şifadan başka şifa yoktur. Öyle bir şifa ver ki hiç hastalık izi bırakmasın.',
      en: 'O Allah, Lord of mankind, remove the affliction and heal, for You are the Healer.',
    },
    virtueOrOccasion: {
      tr: 'Peygamberimizin hastaları ziyaret ettiğinde okuduğu şifa kaynağı mübarek dua.',
      en: 'The Prophetic healing invocation recited by the Prophet for the sick.',
    },
  },
  {
    id: 'hd-5',
    sourceHadith: 'Ebû Dâvûd, Vitir, 32; Nesâî, İstiâze, 36',
    title: { tr: 'Ağır ve Kalıcı Hastalıklardan Sığınma Duası', en: 'Protection from Severe Diseases' },
    arabicText: 'اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنَ الْبَرَصِ، وَالْجُنُونِ، وَالْجُذَامِ، وَسَيِّئِ الْأَسْقَامِ',
    transliteration: 'Allâhümme innî eûzü bike mine’l-berasi ve’l-cünûni ve’l-cüzâmi ve seyyii’l-eskâm.',
    translation: {
      tr: 'Allah’ım! Alaca hastalığından, akıl hastalığından, cüzzamdan ve her türlü kötü hastalıktan Sana sığınırım.',
      en: 'O Allah, I seek refuge in You from leprosy, madness, elephantiasis, and all evil diseases.',
    },
    virtueOrOccasion: {
      tr: 'Ağır ve kalıcı hastalıklardan muhafaza olmak için Peygamberimizin öğrettiği dua.',
      en: 'A Prophetic supplication for protection against chronic and severe illnesses.',
    },
  },
  {
    id: 'hd-6',
    sourceHadith: 'Tirmizî, Kader, 7; İbn Mâce, Dua, 2',
    title: { tr: 'Kalbin Din Üzere Sabit Kalması Duası', en: 'Steadfastness of the Heart Upon Faith' },
    arabicText: 'يَا مُقَلِّبَ الْقُلُوبِ ثَبِّتْ قَلْبِي عَلَى دِينِكَ',
    transliteration: 'Yâ mukallibe’l-kulûb, sebbit kalbî alâ dînik.',
    translation: {
      tr: 'Ey kalpleri evirip çeviren Allah’ım! Kalbimi Senin dinin üzerinde sabit kıl.',
      en: 'O Turner of hearts, make my heart firm upon Your religion.',
    },
    virtueOrOccasion: {
      tr: 'Peygamber Efendimizin (s.a.v.) en çok tekrarladığı, imanda sebat duası.',
      en: 'The most frequently recited prayer of the Prophet to maintain faith until the end.',
    },
  },
  {
    id: 'hd-7',
    sourceHadith: 'Müslim, Salât, 216',
    title: { tr: 'Secdede Okunan Kapsamlı Günah Bağışlanma Duası', en: 'Comprehensive Forgiveness in Prostration' },
    arabicText: 'اللَّهُمَّ اغْفِرْ لِي ذَنْبِي كُلَّهُ، دِقَّهُ وَجِلَّهُ، وَأَوَّلَهُ وَآخِرَهُ، وَعَلَانِيَتَهُ وَسِرَّهُ',
    transliteration: 'Allâhümmağfir lî zenbî küllehû, dikkahû ve cillehû, ve evvelehû ve âhirehû, ve alâniyetehû ve sirrahû.',
    translation: {
      tr: 'Allah’ım! Küçüğünü ve büyüğünü, ilkini ve sonunu, açıkta işlenmişini ve gizlisini bütün günahlarımı bağışla.',
      en: 'O Allah, forgive all my sins, small and great, first and last, open and secret.',
    },
    virtueOrOccasion: {
      tr: 'Secde hâlindeyken Peygamberimizin okuduğu en kapsamlı istiğfar duası.',
      en: 'The comprehensive supplication of forgiveness recited during prostration.',
    },
  },
  {
    id: 'hd-8',
    sourceHadith: 'Ahmed b. Hanbel, Müsned, 4/181; İbn Hibbân, 949',
    title: { tr: 'Hayırlı İşler ve Akıbet Güzelliği Duası', en: 'Prayer for Good Outcomes in All Affairs' },
    arabicText: 'اللَّهُمَّ أَحْسِنْ عَاقِبَتَنَا فِي الْأُمُورِ كُلِّهَا، وَأَجِرْنَا مِنْ خِزْيِ الدُّنْيَا وَعَذَابِ الْآخِرَةِ',
    transliteration: 'Allâhümme ahsin âkıbetenâ fi’l-umûri küllihâ, ve ecirnâ min hizyi’d-dünyâ ve azâbi’l-âhirah.',
    translation: {
      tr: 'Allah’ım! Bütün işlerimizin akıbetini güzel eyle, bizi dünya rezilliğinden ve ahiret azabından koru.',
      en: 'O Allah, make the outcome of all our affairs good, and protect us from worldly disgrace and Hereafter punishment.',
    },
    virtueOrOccasion: {
      tr: 'Hayatın her alanında selamet ve hayırlı sonuçlar elde etmek için okunan nebevî dua.',
      en: 'A profound Prophetic prayer for successful and graceful outcomes in life.',
    },
  },
  {
    id: 'hd-9',
    sourceHadith: 'Müslim, Zikir, 96',
    title: { tr: 'Nimetin Zevalinden ve Ani Musibetten Sığınma', en: 'Protection from Loss of Blessings' },
    arabicText: 'اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنْ زَوَالِ نِعْمَتِكَ، وَتَحَوُّلِ عَافِيَتِكَ، وَفُجَاءَةِ نِقْمَتِكَ، وَجَمِيعِ سَخَطِكَ',
    transliteration: 'Allâhümme innî eûzü bike min zevâli ni‘metike ve tehavvüli âfiyetike ve fücâeti nikmetike ve cemîi sehatik.',
    translation: {
      tr: 'Allah’ım! Nimetinin elden gitmesinden, afiyetinin değişmesinden, azabının aniden gelmesinden ve her türlü gazabından Sana sığınırım.',
      en: 'O Allah, I seek refuge in You from the withdrawal of Your blessing and the sudden onset of Your punishment.',
    },
    virtueOrOccasion: {
      tr: 'Mevcut huzur, sağlık ve rızık nimetlerinin daim olması için Peygamberimizin öğrettiği dua.',
      en: 'A powerful prayer to safeguard current blessings, health, and peace.',
    },
  },
  {
    id: 'hd-10',
    sourceHadith: 'İbn Mâce, İkâmetü’s-Salât, 32; Nesâî, Amelü’l-Yevm, 102',
    title: { tr: 'Faydalı İlim, Helal Rızık ve Kabul Edilen Amel Duası', en: 'Knowledge, Halal Sustenance & Accepted Deeds' },
    arabicText: 'اللَّهُمَّ إِنِّي أَسْأَلُكَ عِلْمًا نَافِعًا، وَرِزْقًا طَيِّبًا، وَعَمَلًا مُتَقَبَّلًا',
    transliteration: 'Allâhümme innî es’elüke ilmen nâfian ve rızkan tayyiben ve amelen mütekabbelen.',
    translation: {
      tr: 'Allah’ım! Senden faydalı ilim, tertemiz helal rızık ve katında kabul olunacak amel istiyorum.',
      en: 'O Allah, I ask You for beneficial knowledge, pure lawful sustenance, and accepted deeds.',
    },
    virtueOrOccasion: {
      tr: 'Her sabah namazından selam verdikten hemen sonra okunması tavsiye edilen mübarek sünnet.',
      en: 'The recommended morning prayer after Fajr.',
    },
  },
  {
    id: 'hd-11',
    sourceHadith: 'Müslim, Salâtü’l-Müsâfirîn, 201',
    title: { tr: 'Güzel Ahlaka Ulaşma ve Kötü Huylardan Kurtulma', en: 'Beautifying Character and Manners' },
    arabicText: 'اللَّهُمَّ اهْدِنِي لِأَحْسَنِ الْأَخْلَاقِ لَا يَهْدِي لِأَحْسَنِهَا إِلَّا أَنْتَ، وَاصْرِفْ عَنِّي سَيِّئَهَا لَا يَصْرِفُ عَنِّي سَيِّئَهَا إِلَّا أَنْتَ',
    transliteration: 'Allâhümmehdinî li-ahseni’l-ahlâk, lâ yehdî li-ahsenihâ illâ ente; vasrif annî seyyiehâ, lâ yasrifu annî seyyiehâ illâ ente.',
    translation: {
      tr: 'Allah’ım! Beni ahlakın en güzeline ilet; ona ancak Sen iletebilirsin. Kötü ahlakı benden uzaklaştır; onu ancak Sen uzaklaştırabilirsin.',
      en: 'O Allah, guide me to the best of manners and turn away from me bad manners.',
    },
    virtueOrOccasion: {
      tr: 'Güzel geçim, olgunluk ve nebevî ahlak kazanmak için Peygamberimizin namazda okuduğu dua.',
      en: 'A sublime Prophetic supplication for noble character.',
    },
  },
  {
    id: 'hd-12',
    sourceHadith: 'Ebû Dâvûd, Edeb, 101; Tirmizî, Deavât, 13',
    title: { tr: 'Sabah ve Akşam Ani Belalardan Korunma Duası', en: 'Morning and Evening Protection' },
    arabicText: 'بِسْمِ اللّٰهِ الَّذِي لَا يَضُرُّ مَعَ اسْمِهِ شَيْءٌ فِي الْأَرْضِ وَلَا فِي السَّمَاءِ وَهُوَ السَّمِيعُ الْعَلِيمُ',
    transliteration: 'Bismillâhillezî lâ yedurru mea’smihî şey’ün fi’l-ardı ve lâ fi’s-semâi ve hüve’s-Semîu’l-Alîm.',
    translation: {
      tr: 'İsmi anıldığında yerde ve gökte hiçbir şeyin zarar veremeyeceği Allah’ın adıyla. O, her şeyi işiten ve bilendir.',
      en: 'In the name of Allah, with whose name nothing on earth or in heaven can cause harm.',
    },
    virtueOrOccasion: {
      tr: 'Sabah-akşam 3’er defa okuyanın ani belalardan korunacağı müjdelenen sünnet zikri.',
      en: 'Recited 3 times morning and evening for total protection.',
    },
  },
  {
    id: 'hd-13',
    sourceHadith: 'Tirmizî, Deavât, 84; İbn Mâce, Dua, 5',
    title: { tr: 'Kadir Gecesi Af ve Mağfiret Duası', en: 'Laylat al-Qadr Forgiveness Prayer' },
    arabicText: 'اللَّهُمَّ إِنَّكَ عَفُوٌّ تُحِبُّ الْعَفْوَ فَاعْفُ عَنِّي',
    transliteration: 'Allâhümme inneke afüvvün tuhibbü’l-afve fa‘fü annî.',
    translation: {
      tr: 'Allah’ım! Şüphesiz Sen çok affedicisin, affetmeyi seversin, beni de affet.',
      en: 'O Allah, You are Forgiving and love forgiveness, so forgive me.',
    },
    virtueOrOccasion: {
      tr: 'Kadir Gecesi’nde Hz. Âişe validemize Peygamber Efendimizin öğrettiği en faziletli af duası.',
      en: 'The supreme prayer of forgiveness taught for Laylat al-Qadr.',
    },
  },
  // Önceki Ansiklopedi bölümünden entegre edilen 2 sahih hadis duası:
  {
    id: 'enc-11',
    sourceHadith: 'Ebû Dâvûd, Vitir, 26; Nesâî, Sehiv, 60',
    title: { tr: 'Zikir, Şükür ve Güzel İbadet İçin Yardım Duası', en: 'Prayer for Remembrance, Gratitude & Worship' },
    arabicText: 'اللَّهُمَّ أَعِنِّي عَلَى ذِكْرِكَ، وَشُكْرِكَ، وَحُسْنِ عِبَادَتِكَ',
    transliteration: 'Allâhümme einnî alâ zikrike ve şükrike ve hüsni ibâdetik.',
    translation: {
      tr: 'Allah’ım! Seni zikretmek, Sana şükretmek ve Sana en güzel şekilde ibadet etmek hususunda bana yardım eyle.',
      en: 'O Allah, help me to remember You, to thank You, and to worship You in the best manner.',
    },
    virtueOrOccasion: {
      tr: 'Peygamber Efendimizin Hz. Muâz b. Cebel’in elini tutup “Her namazın sonunda bu duayı sakın terk etme” diye vasiyet ettiği dua.',
      en: 'The cherished Prophetic advice given directly to Muadh ibn Jabal.',
    },
  },
  {
    id: 'enc-12',
    sourceHadith: 'Buhârî, Deavât, 47; Müslim, Fedâilü’s-Sahâbe, 141',
    title: { tr: 'Mal, Evlat ve Nimet Bereketi Duası (Hz. Enes Rivayeti)', en: 'Prayer for Wealth, Children & Blessings' },
    arabicText: 'اللَّهُمَّ أَكْثِرْ مَالِي وَوَلَدِي، وَبَارِكْ لِي فِيمَا أَعْطَيْتَنِي',
    transliteration: 'Allâhümme eksir mâlî ve veledî, ve bârik lî fîmâ a‘taytenî.',
    translation: {
      tr: 'Allah’ım! Malımı ve evladımı çoğalt, bana verdiğin nimetleri benim için bereketli kıl.',
      en: 'O Allah, increase my wealth and children, and bless for me whatever You have given me.',
    },
    virtueOrOccasion: {
      tr: 'Peygamber Efendimizin Hz. Enes b. Mâlik’e ettiği ve büyük berekete vesile olan meşhur dua.',
      en: 'The Prophetic prayer for abundance in family, wealth, and divine blessing.',
    },
  },
  // YENİ GENİŞLETİLEN 19 SAHİH HADİS DUASI
  {
    id: 'hd-14',
    sourceHadith: 'Müslim, Kader, 17',
    title: { tr: 'Kalpleri Allah’a İtaate Yönlendirme Duası', en: 'Turning Hearts Toward Obedience' },
    arabicText: 'اَللّٰهُمَّ مُصَرِّفَ الْقُلُوبِ صَرِّفْ قُلُوبَنَا عَلَى طَاعَتِكَ',
    transliteration: 'Allâhümme musarrife’l-kulûb, sarrif kulûbenâ alâ tâatik.',
    translation: {
      tr: 'Ey kalpleri dilediği yöne çeviren Allah’ım! Kalplerimizi Sana itaat üzere çevir.',
      en: 'O Director of hearts, direct our hearts toward Your obedience.',
    },
    virtueOrOccasion: {
      tr: 'İbadet şevki, kalp istikameti ve Allah’a itaatten ayrılmamak için okunan nebevî dua.',
      en: 'A Prophetic prayer for continuous devotion and steadfastness in obedience.',
    },
  },
  {
    id: 'hd-15',
    sourceHadith: 'Tirmizî, Deavât, 73',
    title: { tr: 'İlahî Muhabbet ve Allah’ın Sevgisini Kazanma Duası', en: 'Prayer for the Love of Allah' },
    arabicText: 'اَللّٰهُمَّ إِنِّي أَسْأَلُكَ حُبَّكَ وَحُبَّ مَنْ يُحِبُّكَ، وَالْعَمَلَ الَّذِي يُبَلِّغُنِي حُبَّكَ',
    transliteration: 'Allâhümme innî es’elüke hubbeke ve hubbe men yuhibbük, ve’l-amellezî yübelligunî hubbek.',
    translation: {
      tr: 'Allah’ım! Senden Senin sevgini, Seni sevenlerin sevgisini ve beni Senin sevgine ulaştıracak salih ameli istiyorum.',
      en: 'O Allah, I ask You for Your love, the love of those who love You, and the deeds that bring me to Your love.',
    },
    virtueOrOccasion: {
      tr: 'Peygamber Efendimizin Hz. Dâvûd’un (a.s.) dualarından olarak övdüğü eşsiz muhabbet duası.',
      en: 'A deeply cherished Prophetic prayer for attaining Allah’s love.',
    },
  },
  {
    id: 'hd-16',
    sourceHadith: 'İbn Mâce, Dua, 4; Ahmed b. Hanbel, Müsned, 6/133',
    title: { tr: 'Tüm Hayırları İsteme ve Tüm Şerlerden Sığınma (Câmiu’d-Duâ)', en: 'Comprehensive Prayer for All Good' },
    arabicText: 'اَللّٰهُمَّ إِنِّي أَسْأَلُكَ مِنَ الْخَيْرِ كُلِّهِ عَاجِلِهِ وَآجِلِهِ مَا عَلِمْتُ مِنْهُ وَمَا لَمْ أَعْلَمْ، وَأَعُوذُ بِكَ مِنَ الشَّرِّ كُلِّهِ عَاجِلِهِ وَآجِلِهِ مَا عَلِمْتُ مِنْهُ وَمَا لَمْ أَعْلَمْ',
    transliteration: 'Allâhümme innî es’elüke mine’l-hayri küllihî âcilihî ve âcilih, mâ alimtü minhü ve mâ lem a‘lem; ve eûzü bike mine’ş-şerri küllihî âcilihî ve âcilih, mâ alimtü minhü ve mâ lem a‘lem.',
    translation: {
      tr: 'Allah’ım! Bildiğim ve bilmediğim, peşin (dünyevî) ve gelecek (uhrevî) bütün hayırları Senden istiyorum; bildiğim ve bilmediğim, peşin ve gelecek bütün şerlerden de Sana sığınırım.',
      en: 'O Allah, I ask You for all good, immediate and future, what I know and what I do not know, and I seek refuge in You from all evil.',
    },
    virtueOrOccasion: {
      tr: 'Peygamber Efendimizin Hz. Âişe validemize bütün hayırları tek seferde toplayan dua olarak öğrettiği sahih hadis.',
      en: 'Taught by the Prophet to Aisha as a prayer encompassing every possible good.',
    },
  },
  {
    id: 'hd-17',
    sourceHadith: 'Müslim, Zikir, 73; Tirmizî, Deavât, 68',
    title: { tr: 'Faydasız İlim, Huşusuz Kalp ve Doymayan Nefisten Sığınma', en: 'Refuge from Useless Knowledge & Unhumble Heart' },
    arabicText: 'اَللّٰهُمَّ إِنِّي أَعُوذُ بِكَ مِنْ عِلْمٍ لَا يَنْفَعُ، وَمِنْ قَلْبٍ لَا يَخْشَعُ، وَمِنْ نَفْسٍ لَا تَشْبَعُ، وَمِنْ دَعْوَةٍ لَا يُسْتَجَابُ لَهَا',
    transliteration: 'Allâhümme innî eûzü bike min ilmin lâ yenfa‘, ve min kalbin lâ yahşa‘, ve min nefsin lâ teşba‘, ve min da‘vetin lâ yüstecâbü lehâ.',
    translation: {
      tr: 'Allah’ım! Fayda vermeyen ilimden, huşu duymayan kalpten, doymak bilmeyen nefisten ve kabul olunmayan duadan Sana sığınırım.',
      en: 'O Allah, I seek refuge in You from knowledge that does not benefit, a heart that is not humble, a soul that is never satisfied, and a prayer that is not answered.',
    },
    virtueOrOccasion: {
      tr: 'Dört büyük manevi tehlikeden korunmak için Peygamberimizin her gün okuduğu sığınma duası.',
      en: 'Seeking protection from four major spiritual pitfalls.',
    },
  },
  {
    id: 'hd-18',
    sourceHadith: 'Tirmizî, Deavât, 108; Hâkim, Müstedrek, 1/709',
    title: { tr: 'Kulak, Göz, Kalp, Eş ve Evlat Bereketi Duası', en: 'Blessings in Senses, Heart, Spouse & Children' },
    arabicText: 'اَللّٰهُمَّ بَارِكْ لَنَا فِي أَسْمَاعِنَا وَأَبْصَارِنَا وَقُلُوبِنَا وَأَزْوَاجِنَا وَذُرِّيَّاتِنَا وَتُبْ عَلَيْنَا إِنَّكَ أَنْتَ التَّوَّابُ الرَّحِيمُ',
    transliteration: 'Allâhümme bârik lenâ fî esmâinâ ve ebsârinâ ve kulûbinâ ve ezvâcinâ ve zürriyyâtinâ, ve tüb aleynâ inneke ente’t-Tevvâbü’r-Rahîm.',
    translation: {
      tr: 'Allah’ım! Kulaklarımıza, gözlerimize, kalplerimize, eşlerimize ve nesillerimize bereket ihsan eyle; tövbemizi kabul et. Şüphesiz Sen tövbeleri çokça kabul eden ve çok merhametli olansın.',
      en: 'O Allah, bless us in our hearing, our sight, our hearts, our spouses, and our offspring, and accept our repentance.',
    },
    virtueOrOccasion: {
      tr: 'Hem beden sağlığı hem de aile ve evlat bereketini bir arada isteyen kapsamlı nebevî dua.',
      en: 'A holistic Prophetic prayer uniting health, heart, and family blessings.',
    },
  },
  {
    id: 'hd-19',
    sourceHadith: 'Tirmizî, Deavât, 79; Nesâî, Amelü’l-Yevm, 80',
    title: { tr: 'Evin Huzuru, Günahların Affı ve Rızık Bereketi Duası', en: 'Prayer for Spacious Home & Blessed Provision' },
    arabicText: 'اَللّٰهُمَّ اغْفِرْ لِي ذَنْبِي، وَوَسِّعْ لِي فِي دَارِي، وَبَارِكْ لِي فِي رِزْقِي',
    transliteration: 'Allâhümmağfir lî zenbî, ve vessi‘ lî fî dârî, ve bârik lî fî rızkî.',
    translation: {
      tr: 'Allah’ım! Günahımı bağışla, evime huzur ve genişlik ver, rızkımı bereketli kıl.',
      en: 'O Allah, forgive my sin, grant me spaciousness in my home, and bless me in my provision.',
    },
    virtueOrOccasion: {
      tr: 'Abdest alırken veya evin bereketi için okunması tavsiye edilen çok sevimli bir nebevî dua.',
      en: 'A beloved Prophetic supplication for domestic peace and livelihood blessings.',
    },
  },
  {
    id: 'hd-20',
    sourceHadith: 'Hâkim, Müstedrek, 1/690; Taberânî',
    title: { tr: 'Kanaat, Bereket ve Hayırlı Karşılık Duası', en: 'Prayer for Contentment & Blessing' },
    arabicText: 'اَللّٰهُمَّ قَنِّعْنِي بِمَا رَزَقْتَنِي، وَبَارِكْ لِي فِيهِ، وَاخْلُفْ عَلَيَّ كُلَّ غَائِبَةٍ لِي بِخَيْرٍ',
    transliteration: 'Allâhümme kanni‘nî bimâ rezaktenî, ve bârik lî fîh, vahluf aleyye külle ğâibetin lî bi-hayr.',
    translation: {
      tr: 'Allah’ım! Bana verdiğin rızıkla gönlümü kanaatkâr kıl, onu benim için bereketli eyle ve elimden çıkan her şeyin yerine daha hayırlısını nasip et.',
      en: 'O Allah, make me content with what You have provided me, bless it for me, and replace every loss with something better.',
    },
    virtueOrOccasion: {
      tr: 'Kanaat zenginliği ve kaybettiklerinin yerine daha hayırlısını bulmak için okunur.',
      en: 'Recited for inner contentment and divine compensation for losses.',
    },
  },
  {
    id: 'hd-21',
    sourceHadith: 'Ebû Dâvûd, Edeb, 101; İbn Hibbân, 970',
    title: { tr: 'Allah’ın Rahmetini Umma ve Bütün İşlerin Islahı Duası', en: 'Hoping in Allah’s Mercy' },
    arabicText: 'اَللّٰهُمَّ رَحْمَتَكَ أَرْجُو فَلَا تَكِلْنِي إِلَى نَفْسِي طَرْفَةَ عَيْنٍ، وَأَصْلِحْ لِي شَأْنِي كُلَّهُ، لَا إِلٰهَ إِلَّا أَنْتَ',
    transliteration: 'Allâhümme rahmeteke ercû felâ tekilnî ilâ nefsî tarfete ayn, ve aslıh lî şe’nî küllehû, lâ ilâhe illâ ent.',
    translation: {
      tr: 'Allah’ım! Yalnızca Senin rahmetini umuyorum; göz açıp kapayıncaya kadar bile beni nefsimle baş başa bırakma, bütün işlerimi düzelt. Senden başka ilah yoktur.',
      en: 'O Allah, it is Your mercy that I hope for; do not leave me to myself even for a blink of an eye, and rectify all my affairs.',
    },
    virtueOrOccasion: {
      tr: 'Sıkıntı, darlık ve çaresizlik anlarında Peygamber Efendimizin tavsiye ettiği “Darda Kalanın Duası”.',
      en: 'Recommended by the Prophet as the prayer of one in deep distress.',
    },
  },
  {
    id: 'hd-22',
    sourceHadith: 'Ebû Dâvûd, Edeb, 101; İbn Mâce, Dua, 14',
    title: { tr: 'Ayıpların Örtülmesi ve Her Yönden Korunma Duası', en: 'Covering Faults & Protection From Every Side' },
    arabicText: 'اَللّٰهُمَّ اسْتُرْ عَوْرَاتِي وَآمِنْ رَوْعَاتِي، اَللّٰهُمَّ احْفَظْنِي مِنْ بَيْنِ يَدَيَّ وَمِنْ خَلْفِي وَعَنْ يَمِينِي وَعَنْ شِمَالِي وَمِنْ فَوْقِي',
    transliteration: 'Allâhümmestür avrâtî ve âmin rav‘âtî; Allâhümmehfeznî min beyni yedeyye ve min halfî ve an yemînî ve an şimâlî ve min fevkî.',
    translation: {
      tr: 'Allah’ım! Kusurlarımı ört ve korkularımı güvene çevir. Allah’ım! Beni önümden, arkamdan, sağımdan, solumdan ve üstümden gelecek her türlü tehlikeden koru.',
      en: 'O Allah, conceal my faults and calm my fears. Protect me from before me, behind me, my right, my left, and above me.',
    },
    virtueOrOccasion: {
      tr: 'Peygamber Efendimizin sabah ve akşam hiç aksatmadan okuduğu altı yönlü korunma duası.',
      en: 'A morning and evening invocation never abandoned by the Prophet.',
    },
  },
  {
    id: 'hd-23',
    sourceHadith: 'Buhârî, el-Edebü’l-Müfred, 699; Ahmed, 3/424',
    title: { tr: 'İmanı Sevdirme ve Küfürden Koruma Duası', en: 'Making Faith Beloved to the Heart' },
    arabicText: 'اَللّٰهُمَّ حَبِّبْ إِلَيْنَا الْإِيمَانَ وَزَيِّنْهُ فِي قُلُوبِنَا، وَكَرِّهْ إِلَيْنَا الْكُفْرَ وَالْفُسُوقَ وَالْعِصْيَانَ، وَاجْعَلْنَا مِنَ الرَّاشِدِينَ',
    transliteration: 'Allâhümme habbib ileyne’l-îmâne ve zeyyinhü fî kulûbinâ, ve kerrih ileyne’l-küfra ve’l-füsûka ve’l-ısyân, vec‘alnâ mine’r-râşidîn.',
    translation: {
      tr: 'Allah’ım! Bize imanı sevdir ve onu kalplerimizde süsle; küfrü, fıskı ve isyanı bize çirkin göster ve bizi doğru yolu bulanlardan eyle.',
      en: 'O Allah, endear faith to us and beautify it in our hearts; make disbelief, wickedness, and disobedience hateful to us.',
    },
    virtueOrOccasion: {
      tr: 'Uhud sonrası Peygamber Efendimizin (s.a.v.) ashabıyla birlikte okuduğu iman ve hidayet duası.',
      en: 'A powerful Prophetic prayer for deepening love of faith.',
    },
  },
  {
    id: 'hd-24',
    sourceHadith: 'Tirmizî, Deavât, 103; Ebû Dâvûd, Vitir, 25',
    title: { tr: 'Yardım, Zafer, Hidayet ve Şükür Duası', en: 'Prayer for Support, Victory & Gratitude' },
    arabicText: 'رَبِّ أَعِنِّي وَلَا تُعِنْ عَلَيَّ، وَانْصُرْنِي وَلَا تَنْصُرْ عَلَيَّ، وَامْكُرْ لِي وَلَا تَمْكُرْ عَلَيَّ، وَاهْدِنِي وَيَسِّرِ الْهُدَى لِي',
    transliteration: 'Rabbi einnî ve lâ tüin aleyye, vensurnî ve lâ tensur aleyye, vemkür lî ve lâ temkür aleyye, vehdinî ve yessiri’l-hüdâ lî.',
    translation: {
      tr: 'Rabbim! Bana yardım et, aleyhime yardım etme; bana zafer ver, aleyhime zafer verme; lehime tedbir kıl, aleyhime kılma; beni hidayete erdir ve hidayeti bana kolaylaştır.',
      en: 'My Lord, aid me and do not aid against me; grant me victory; plan for me; guide me and make guidance easy for me.',
    },
    virtueOrOccasion: {
      tr: 'Zorlu işlerde, haksızlığa karşı mücadelede ve hidayeti kolaylaştırmak için okunur.',
      en: 'Recited when seeking divine aid, ease in guidance, and triumph over injustice.',
    },
  },
  {
    id: 'hd-25',
    sourceHadith: 'Tirmizî, Deavât, 126',
    title: { tr: 'Kötü Ahlak, Kötü Amel ve Nefsânî Arzulardan Sığınma', en: 'Refuge from Evil Manners & Desires' },
    arabicText: 'اَللّٰهُمَّ إِنِّي أَعُوذُ بِكَ مِنْ مُنْكَرَاتِ الْأَخْلَاقِ وَالْأَعْمَالِ وَالْأَهْوَاءِ',
    transliteration: 'Allâhümme innî eûzü bike min münkerâti’l-ahlâkı ve’l-a‘mâli ve’l-ehvâ.',
    translation: {
      tr: 'Allah’ım! Ahlakın, amellerin ve nefsânî arzuların çirkin ve kötü olanlarından Sana sığınırım.',
      en: 'O Allah, I seek refuge in You from disapproved manners, evil deeds, and corrupt desires.',
    },
    virtueOrOccasion: {
      tr: 'Nefsin kötü eğilimlerinden ve çirkin davranışlardan korunmak için okunan sünnet duası.',
      en: 'A concise prayer for moral purity and self-control.',
    },
  },
  {
    id: 'hd-26',
    sourceHadith: 'Ebû Dâvûd, Vitir, 32; Nesâî, İstiâze, 19',
    title: { tr: 'Açlıktan ve İhanetten Sığınma Duası', en: 'Seeking Refuge from Hunger & Betrayal' },
    arabicText: 'اَللّٰهُمَّ إِنِّي أَعُوذُ بِكَ مِنَ الْجُوعِ فَإِنَّهُ بِئْسَ الضَّجِيعُ، وَأَعُوذُ بِكَ مِنَ الْخِيَانَةِ فَإِنَّهَا بِئْسَتِ الْبِطَانَةُ',
    transliteration: 'Allâhümme innî eûzü bike mine’l-cûi feinnehû bi’se’d-dacî‘, ve eûzü bike mine’l-hıyâneti feinnehâ bi’seti’l-bitâneh.',
    translation: {
      tr: 'Allah’ım! Açlıktan Sana sığınırım; çünkü o ne kötü yatak arkadaşıdır. İhanetten de Sana sığınırım; çünkü o ne kötü bir iç dosttur.',
      en: 'O Allah, I seek refuge in You from hunger, for it is a wretched companion, and from treachery, for it is an evil inner trait.',
    },
    virtueOrOccasion: {
      tr: 'Hem maddi darlıktan hem de emanete ihanet etmekten Allah’a sığınma duası.',
      en: 'Protection against both severe deprivation and betrayal of trust.',
    },
  },
  {
    id: 'hd-27',
    sourceHadith: 'Ebû Dâvûd, Edeb, 101; Nesâî, İstiâze, 29',
    title: { tr: 'Küfürden, Fakirlikten ve Kabir Azabından Sığınma', en: 'Refuge from Disbelief, Poverty & Grave Punishment' },
    arabicText: 'اَللّٰهُمَّ إِنِّي أَعُوذُ بِكَ مِنَ الْكُفْرِ وَالْفَقْرِ، اَللّٰهُمَّ إِنِّي أَعُوذُ بِكَ مِنْ عَذَابِ الْقَبْرِ، لَا إِلٰهَ إِلَّا أَنْتَ',
    transliteration: 'Allâhümme innî eûzü bike mine’l-küfri ve’l-fakr; Allâhümme innî eûzü bike min azâbi’l-kabr, lâ ilâhe illâ ent.',
    translation: {
      tr: 'Allah’ım! Küfürden ve fakirlikten Sana sığınırım. Allah’ım! Kabir azabından Sana sığınırım. Senden başka ilah yoktur.',
      en: 'O Allah, I seek refuge in You from disbelief and poverty, and from the punishment of the grave.',
    },
    virtueOrOccasion: {
      tr: 'Sabah-akşam 3’er kez okunan, iman, geçim ve kabir selameti duası.',
      en: 'Recited 3 times morning and evening for faith and protection.',
    },
  },
  {
    id: 'hd-28',
    sourceHadith: 'Tirmizî, Cenâiz, 8; İbn Mâce, Cenâiz, 64',
    title: { tr: 'Ölüm Anında Kolaylık ve İman Selameti Duası', en: 'Ease During the Agonies of Death' },
    arabicText: 'اَللّٰهُمَّ أَعِنِّي عَلَى غَمَرَاتِ الْمَوْتِ وَسَكَرَاتِ الْمَوْتِ',
    transliteration: 'Allâhümme einnî alâ ğamerâti’l-mevti ve sekerâti’l-mevt.',
    translation: {
      tr: 'Allah’ım! Ölümün şiddetine ve ölüm sekeratına karşı bana yardım eyle.',
      en: 'O Allah, assist me through the pangs and agonies of death.',
    },
    virtueOrOccasion: {
      tr: 'Peygamber Efendimizin (s.a.v.) vefat hastalığında elini suya batırıp yüzüne sürerken okuduğu dua.',
      en: 'Recited by the Prophet (PBUH) during his final illness.',
    },
  },
  {
    id: 'hd-29',
    sourceHadith: 'İbn Mâce, Dua, 4; Ahmed b. Hanbel, 6/134',
    title: { tr: 'Cenneti İsteme ve Cehennemden Sığınma Duası', en: 'Asking for Paradise & Seeking Refuge from Fire' },
    arabicText: 'اَللّٰهُمَّ إِنِّي أَسْأَلُكَ الْجَنَّةَ وَمَا قَرَّبَ إِلَيْهَا مِنْ قَوْلٍ أَوْ عَمَلٍ، وَأَعُوذُ بِكَ مِنَ النَّارِ وَمَا قَرَّبَ إِلَيْهَا مِنْ قَوْلٍ أَوْ عَمَلٍ',
    transliteration: 'Allâhümme innî es’elüke’l-cennete ve mâ karrebe ileyhâ min kavlin ev amel, ve eûzü bike mine’n-nâri ve mâ karrebe ileyhâ min kavlin ev amel.',
    translation: {
      tr: 'Allah’ım! Senden cenneti ve ona yaklaştıran her söz ve ameli istiyorum; cehennemden ve ona yaklaştıran her söz ve amelden de Sana sığınırım.',
      en: 'O Allah, I ask You for Paradise and every word or deed that brings near to it, and I seek refuge in You from the Fire and whatever brings near to it.',
    },
    virtueOrOccasion: {
      tr: 'Ahiret saadetini ve doğru amelleri tek cümlede isteyen kapsamlı nebevî dua.',
      en: 'A comprehensive supplication for eternal salvation.',
    },
  },
  {
    id: 'hd-30',
    sourceHadith: 'Ahmed b. Hanbel, Müsned, 1/391; İbn Hibbân, 972',
    title: { tr: 'Kur’an’ı Kalbin Baharı ve Hüznün Gidericisi Kılma Duası', en: 'Making the Quran the Spring of the Heart' },
    arabicText: 'اَللّٰهُمَّ اجْعَلِ الْقُرْآنَ رَبِيعَ قَلْبِي، وَنُورَ صَدْرِي، وَجَلَاءَ حُزْنِي، وَذَهَابَ هَمِّي',
    transliteration: 'Allâhümmec‘ali’l-Kur’âne rebîa kalbî, ve nûra sadrî, ve celâe huznî, ve zehâbe hemmî.',
    translation: {
      tr: 'Allah’ım! Kur’an-ı Kerim’i kalbimin baharı, göğsümün nuru, hüznümün cilası ve kederimin gidericisi eyle.',
      en: 'O Allah, make the Quran the spring of my heart, the light of my chest, the remover of my sorrow, and the reliever of my distress.',
    },
    virtueOrOccasion: {
      tr: 'Peygamber Efendimizin “Kim keder ve üzüntü anında bunu okursa Allah hüznünü sevince çevirir” buyurduğu mübarek dua.',
      en: 'Promised to turn deep sorrow into relief and joy.',
    },
  },
  {
    id: 'hd-31',
    sourceHadith: 'Buhârî, Merdâ, 19; Müslim, Zikir, 10',
    title: { tr: 'Hayatı Hayır Vesilesi, Ölümü Rahat Kılma Duası', en: 'Asking for Life Only While It Is Good' },
    arabicText: 'اَللّٰهُمَّ أَحْيِنِي مَا كَانَتِ الْحَيَاةُ خَيْرًا لِي، وَتَوَفَّنِي إِذَا كَانَتِ الْوَفَاةُ خَيْرًا لِي',
    transliteration: 'Allâhümme ahyinî mâ kâneti’l-hayâtü hayran lî, ve teveffenî izâ kâneti’l-vefâtü hayran lî.',
    translation: {
      tr: 'Allah’ım! Yaşamak benim için hayırlı olduğu sürece beni yaşat; ölüm benim için daha hayırlı olduğunda ise canımı al.',
      en: 'O Allah, keep me alive as long as life is better for me, and take my soul when death is better for me.',
    },
    virtueOrOccasion: {
      tr: 'Ağır hastalık veya sıkıntı anında ölümü temenni etmek yerine Allah’ın hayırlı takdirine sığınma sünneti.',
      en: 'The Prophetic etiquette during severe illness or trials.',
    },
  },
  {
    id: 'hd-32',
    sourceHadith: 'Buhârî, Ezân, 89; Müslim, Mesâcid, 147',
    title: { tr: 'Günahlardan Kar ve Dolu Suyuyla Arınma Duası', en: 'Purification from Sins Like Snow & White Garment' },
    arabicText: 'اَللّٰهُمَّ بَاعِدْ بَيْنِي وَبَيْنَ خَطَايَايَ كَمَا بَاعَدْتَ بَيْنَ الْمَشْرِقِ وَالْمَغْرِبِ، اَللّٰهُمَّ نَقِّنِي مِنْ خَطَايَايَ كَمَا يُنَقَّى الثَّوْبُ الْأَبْيَضُ مِنَ الدَّنَسِ',
    transliteration: 'Allâhümme bâid beynî ve beyne hatâyâye kemâ bâadte beyne’l-meşrıkı ve’l-mağrib; Allâhümme nekkınî min hatâyâye kemâ yünekkâ’s-sevbü’l-ebyadu mine’d-denes.',
    translation: {
      tr: 'Allah’ım! Doğu ile batının arasını uzaklaştırdığın gibi benimle günahlarımın arasını da uzaklaştır. Allah’ım! Beyaz elbisenin kirden temizlendiği gibi beni günahlarımdan arındır.',
      en: 'O Allah, distance me from my sins as You have distanced the East from the West, and cleanse me as a white garment is cleansed of stain.',
    },
    virtueOrOccasion: {
      tr: 'Peygamber Efendimizin namaza başlarken ve tövbe anında okuduğu en meşhur arınma duası.',
      en: 'A renowned opening prayer of purification from Sahih Bukhari and Muslim.',
    },
  },
];
