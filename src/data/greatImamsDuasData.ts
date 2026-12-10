// Büyük İmamlar, Dört Mezhep İmamı, Sahabe-i Kiram ve İslam Âlimlerinin Duaları
// (Önceki Ansiklopedi bölümündeki tüm sahabe, mezhep imamı ve âlim duaları buraya entegre edilip 28 benzersiz duaya genişletilmiştir)

export interface GreatImamDuaItem {
  id: string;
  group: 'mezhep' | 'alim' | 'sahabe';
  authorOrSource: string;
  title: Record<string, string>;
  arabicText: string;
  transliteration: string;
  translation: Record<string, string>;
  context: Record<string, string>;
}

export const greatImamsDuasCatalog: GreatImamDuaItem[] = [
  // =========================================================================
  // DÖRT MEZHEP İMAMI (EBÛ HANÎFE, ŞÂFİÎ, MÂLİK, AHMED B. HANBEL)
  // =========================================================================
  {
    id: 'enc-5',
    group: 'mezhep',
    authorOrSource: 'İmâm-ı Âzam Ebû Hanîfe (rh.a.)',
    title: { tr: 'İmâm-ı Âzam’ın Maksat, İhtiyaç ve Tevekkül Duası', en: 'Imam Abu Hanifa’s Prayer of Reliance' },
    arabicText: 'إِلٰهِي قَصْدِي إِلَيْكَ، وَحَاجَتِي لَدَيْكَ، وَتَوَكُّلِي عَلَيْكَ',
    transliteration: 'İlâhî kasdî ileyk, ve hâcetî ledeyk, ve tevekkülî aleyk.',
    translation: {
      tr: 'İlâhî! Maksadım Sensin, ihtiyacım Senin katındadır, tevekkülüm yalnız Sanadır.',
      en: 'My Lord! My goal is You, my need is with You, and my reliance is upon You.',
    },
    context: {
      tr: 'Hanefî mezhebinin kurucusu İmâm-ı Âzam Ebû Hanîfe’nin her işe başlarken okuduğu özlü tevekkül duası.',
      en: 'The concise supplication of Imam Abu Hanifa upon beginning any endeavor.',
    },
  },
  {
    id: 'imam-hanife-2',
    group: 'mezhep',
    authorOrSource: 'İmâm-ı Âzam Ebû Hanîfe (rh.a.)',
    title: { tr: 'İmâm-ı Âzam’ın İlim, Hikmet ve Hakikat Duası', en: 'Imam Abu Hanifa’s Prayer for Wisdom & Truth' },
    arabicText: 'اَللّٰهُمَّ أَرِنَا الْحَقَّ حَقًّا وَارْزُقْنَا اتِّبَاعَهُ، وَأَرِنَا الْبَاطِلَ بَاطِلًا وَارْزُقْنَا اجْتِنَابَهُ',
    transliteration: 'Allâhümme erina’l-hakka hakkan verzukne’ttibâah, ve erina’l-bâtıle bâtılan verzukne’ctinâbeh.',
    translation: {
      tr: 'Allah’ım! Bize hakkı hak olarak göster ve ona uymayı nasip et; bâtılı da bâtıl olarak göster ve ondan sakınmayı nasip et.',
      en: 'O Allah, show us truth as truth and grant us to follow it, and show us falsehood as falsehood and grant us to avoid it.',
    },
    context: {
      tr: 'İmâm-ı Âzam Ebû Hanîfe ve fıkıh âlimlerinin içtihat ve karar anlarında en sık okuduğu basiret duası.',
      en: 'The famed juristic prayer for clarity between truth and falsehood.',
    },
  },
  {
    id: 'enc-6',
    group: 'mezhep',
    authorOrSource: 'İmâm Şâfiî (rh.a.)',
    title: { tr: 'İmâm Şâfiî’nin Kader ve Gönül Huzuru Münacatı', en: 'Imam Shafi’i’s Prayer of Acceptance' },
    arabicText: 'دَعِ الْأَيَّامَ تَفْعَلُ مَا تَشَاءُ وَطِبْ نَفْسًا إِذَا حَكَمَ الْقَضَاءُ',
    transliteration: 'Dei’l-eyyâme tef‘alü mâ teşâü ve tıb nefsen izâ hakeme’l-kadâü.',
    translation: {
      tr: 'Bırak günler dilediğini yapsın; ilahi kader hükmettiğinde gönlün huzurlu ve razı olsun.',
      en: 'Leave the days to do as they will, and keep your soul at peace when divine decree is executed.',
    },
    context: {
      tr: 'Şâfiî mezhebinin kurucusu İmâm Şâfiî’nin zorluklar karşısında teslimiyet ve rıza öğreten meşhur sözü.',
      en: 'Imam Shafi’i’s celebrated expression of serene acceptance of Allah’s decree.',
    },
  },
  {
    id: 'imam-safii-2',
    group: 'mezhep',
    authorOrSource: 'İmâm Şâfiî (rh.a.)',
    title: { tr: 'İmâm Şâfiî’nin Rahmet ve Bağışlanma Münacatı', en: 'Imam Shafi’i’s Munajat for Mercy' },
    arabicText: 'إِلٰهِي لَسْتُ لِلْفِرْدَوْسِ أَهْلًا، وَلَا أَقْوَى عَلَى نَارِ الْجَحِيمِ، فَهَبْ لِي تَوْبَةً وَاغْفِرْ ذُنُوبِي، فَإِنَّكَ غَافِرُ الذَّنْبِ الْعَظِيمِ',
    transliteration: 'İlâhî lestü li’l-firdevsi ehlen, ve lâ akvâ alâ nâri’l-cahîm; feheb lî tevbeten vağfir zünûbî, feinneke ğâfiru’z-zenbi’l-azîm.',
    translation: {
      tr: 'İlâhî! Firdevs cennetine lâyık değilim, fakat cehennem ateşine de dayanamam. Bana tövbe nasip et ve günahlarımı bağışla; zira büyük günahları bağışlayan ancak Sensin.',
      en: 'My Lord, I am not worthy of Paradise, nor can I endure the Fire. Grant me repentance and forgive my sins, for You are the Forgiver of great sins.',
    },
    context: {
      tr: 'İmâm Şâfiî’ye nispet edilen, kulun acziyetini ve Allah’ın sonsuz affına sığınışını anlatan meşhur münacat.',
      en: 'A deeply humble invocation expressing reliance solely upon Allah’s boundless forgiveness.',
    },
  },
  {
    id: 'imam-malik-1',
    group: 'mezhep',
    authorOrSource: 'İmâm Mâlik b. Enes (rh.a.)',
    title: { tr: 'İmâm Mâlik’in İlim, Sünnet ve Afiyet Duası', en: 'Imam Malik’s Prayer for Sunnah & Guidance' },
    arabicText: 'اَللّٰهُمَّ بَارِكْ لَنَا فِي عِلْمِنَا وَعَمَلِنَا، وَثَبِّتْنَا عَلَى سُنَّةِ نَبِيِّكَ مُحَمَّدٍ صَلَّى اللّٰهُ عَلَيْهِ وَسَلَّمَ',
    transliteration: 'Allâhümme bârik lenâ fî ilminâ ve amelinâ, ve sebbitnâ alâ sünneti nebiyyike Muhammedin sallallâhü aleyhi ve sellem.',
    translation: {
      tr: 'Allah’ım! İlmimizi ve amelimizi bereketli kıl; bizi Peygamberin Hz. Muhammed’in (s.a.v.) sünneti üzere sabit eyle.',
      en: 'O Allah, bless our knowledge and deeds, and keep us firm upon the Sunnah of Your Prophet Muhammad.',
    },
    context: {
      tr: 'Mâlikî mezhebinin kurucusu, Medine’nin büyük imamı Mâlik b. Enes’in sünnete bağlılık ve ilim bereketi niyazı.',
      en: 'The prayer of Imam Malik of Madinah for blessed knowledge and steadfastness on the Sunnah.',
    },
  },
  {
    id: 'imam-hanbel-1',
    group: 'mezhep',
    authorOrSource: 'İmâm Ahmed b. Hanbel (rh.a.)',
    title: { tr: 'İmâm Ahmed b. Hanbel’in İman ve Sebat Duası', en: 'Imam Ahmad ibn Hanbal’s Prayer of Steadfastness' },
    arabicText: 'اَللّٰهُمَّ كَمَا صُنْتَ وَجْهِي عَنِ السُّجُودِ لِغَيْرِكَ، فَصُنْ وَجْهِي عَنِ الْمَسْأَلَةِ لِغَيْرِكَ',
    transliteration: 'Allâhümme kemâ sunte vechî ani’s-sücûdi li-ğayrike, fesun vechî ani’l-mes’eleti li-ğayrik.',
    translation: {
      tr: 'Allah’ım! Yüzümü Senden başkasına secde etmekten koruduğun gibi, Senden başkasına el açıp muhtaç olmaktan da koru.',
      en: 'O Allah, just as You protected my face from prostrating to other than You, protect my face from begging anyone other than You.',
    },
    context: {
      tr: 'Hanbelî mezhebinin kurucusu İmâm Ahmed b. Hanbel’in izzet, istiğna ve yalnızca Allah’a kul olma duası.',
      en: 'Imam Ahmad’s noble prayer for dignity and complete dependence upon Allah alone.',
    },
  },

  // =========================================================================
  // BÜYÜK İSLAM İMAMLARI VE ÂLİMLERİ
  // =========================================================================
  {
    id: 'imam-gazali-1',
    group: 'alim',
    authorOrSource: 'İmâm Gazâlî (rh.a.) — İhyâü Ulûmi’d-Dîn',
    title: { tr: 'İmâm Gazâlî’nin Kalp Temizliği ve İhlâs Duası', en: 'Imam al-Ghazali’s Prayer for Pure Heart' },
    arabicText: 'اَللّٰهُمَّ طَهِّرْ قَلْبِي مِنَ النِّفَاقِ، وَعَمَلِي مِنَ الرِّيَاءِ، وَلِسَانِي مِنَ الْكَذِبِ، وَعَيْنِي مِنَ الْخِيَانَةِ',
    transliteration: 'Allâhümme tahhir kalbî mine’n-nifâk, ve amelî mine’r-riyâ’, ve lisânî mine’l-kezib, ve aynî mine’l-hıyâneh.',
    translation: {
      tr: 'Allah’ım! Kalbimi münafıklıktan, amelimi gösterişten (riyadan), dilimi yalandan ve gözümü harama bakıp hainlik etmekten temizle.',
      en: 'O Allah, purify my heart from hypocrisy, my deeds from showing off, my tongue from lies, and my eyes from betrayal.',
    },
    context: {
      tr: 'Hüccetü’l-İslam İmâm Gazâlî’nin İhyâ’da naklettiği, iç temizliği ve samimiyet kazandıran mübarek dua.',
      en: 'A transformative prayer for spiritual sincerity highlighted by Imam al-Ghazali.',
    },
  },
  {
    id: 'imam-nevevi-1',
    group: 'alim',
    authorOrSource: 'İmâm Nevevî (rh.a.) — el-Ezkâr',
    title: { tr: 'İmâm Nevevî’nin İlim, Bereket ve Güzel Son Duası', en: 'Imam al-Nawawi’s Prayer for Blessed End' },
    arabicText: 'اَللّٰهُمَّ انْفَعْنَا بِمَا عَلَّمْتَنَا، وَعَلِّمْنَا مَا يَنْفَعُنَا، وَزِدْنَا عِلْمًا وَعَمَلًا صَالِحًا',
    transliteration: 'Allâhümme’nfa‘nâ bimâ allemtenâ, ve allimnâ mâ yenfeunâ, ve zidnâ ilmen ve amelen sâlihâ.',
    translation: {
      tr: 'Allah’ım! Bize öğrettiklerinden bizi faydalandır, bize fayda verecek ilmi öğret; ilmimizi ve salih amelimizi artır.',
      en: 'O Allah, benefit us with what You have taught us, teach us what will benefit us, and increase us in knowledge and righteous deeds.',
    },
    context: {
      tr: 'Riyâzü’s-Sâlihîn ve el-Ezkâr müellifi İmâm Nevevî’nin ilim talebelerine öğrettiği bereket duası.',
      en: 'Imam al-Nawawi’s treasured supplication for beneficial knowledge and action.',
    },
  },
  {
    id: 'imam-maturidi-1',
    group: 'alim',
    authorOrSource: 'İmâm Ebû Mansûr el-Mâtürîdî (rh.a.)',
    title: { tr: 'İmâm Mâtürîdî’nin Sağlam İtikad ve Hidayet Duası', en: 'Imam al-Maturidi’s Prayer for Sound Creed' },
    arabicText: 'اَللّٰهُمَّ ثَبِّتْنَا عَلَى الْإِيمَانِ وَالْإِسْلَامِ، وَاحْفَظْنَا مِنَ الشُّبُهَاتِ وَالضَّلَالِ',
    transliteration: 'Allâhümme sebbitnâ ale’l-îmâni ve’l-islâm, vahfaznâ mine’ş-şübühâti ve’d-dalâl.',
    translation: {
      tr: 'Allah’ım! Bizi iman ve İslam üzere sabit kıl; kalbimizi ve aklımızı her türlü şüphe ve sapkınlıktan muhafaza eyle.',
      en: 'O Allah, keep us firm upon faith and Islam, and safeguard us from doubts and misguidance.',
    },
    context: {
      tr: 'Ehl-i Sünnet kelâm imamı Mâtürîdî’nin itikad selameti ve akıl-vahiy dengesi için öğrettiği niyaz.',
      en: 'A prayer reflecting Imam al-Maturidi’s emphasis on sound faith and protection from doubt.',
    },
  },
  {
    id: 'imam-zeynel-1',
    group: 'alim',
    authorOrSource: 'İmâm Zeynelâbidîn Ali b. Hüseyin (rh.a.)',
    title: { tr: 'İmâm Zeynelâbidîn’in Tövbe ve Acziyet Münacatı', en: 'Imam Zayn al-Abidin’s Munajat of Repentance' },
    arabicText: 'إِلٰهِي أَلْبَسَتْنِي الْخَطَايَا ثَوْبَ مَذَلَّتِي، فَتُبْ عَلَيَّ يَا تَوَّابُ، وَارْحَمْ ضَعْفِي يَا أَرْحَمَ الرَّاحِمِينَ',
    transliteration: 'İlâhî elbesetni’l-hatâyâ sevbe mezelletî, fetüb aleyye yâ Tevvâb, verham da‘fî yâ Erhame’r-râhimîn.',
    translation: {
      tr: 'İlâhî! Hatalarım bana mahcubiyet elbisesi giydirdi; ey tövbeleri çokça kabul eden Rabbim, tövbemi kabul et ve zayıflığıma merhamet eyle, ey merhametlilerin en merhametlisi!',
      en: 'My Lord, my sins have clothed me in humiliation; accept my repentance, O Accepter of Repentance, and have mercy on my weakness.',
    },
    context: {
      tr: 'İbadet ve münacatlarıyla meşhur Ehl-i Beyt imamı Zeynelâbidîn Hazretlerinin gönülleri titreten yakarışı.',
      en: 'A moving supplication of humility and repentance from Imam Zayn al-Abidin.',
    },
  },
  {
    id: 'imam-cafer-1',
    group: 'alim',
    authorOrSource: 'İmâm Ca‘fer-i Sâdık (rh.a.)',
    title: { tr: 'İmâm Ca‘fer-i Sâdık’ın Nimet ve Afiyet Duası', en: 'Imam Ja’far al-Sadiq’s Prayer for Well-Being' },
    arabicText: 'اَللّٰهُمَّ إِنِّي أَسْأَلُكَ تَمَامَ النِّعْمَةِ، وَدَوَامَ الْعَافِيَةِ، وَحُسْنَ الْخَاتِمَةِ',
    transliteration: 'Allâhümme innî es’elüke temâme’n-ni‘meh, ve devâme’l-âfiyeh, ve hüsne’l-hâtimeh.',
    translation: {
      tr: 'Allah’ım! Senden nimetinin tamamlanmasını, afiyetinin devamlı olmasını ve ömrümün güzel bir sonla (imanla) bitmesini diliyorum.',
      en: 'O Allah, I ask You for the completion of blessings, continuity of well-being, and a blessed conclusion to life.',
    },
    context: {
      tr: 'İmâm-ı Âzam ve İmâm Mâlik’in hocası İmâm Ca‘fer-i Sâdık’ın üç büyük saadeti toplayan duası.',
      en: 'A concise prayer of Imam Ja’far al-Sadiq encompassing complete blessing, health, and good end.',
    },
  },
  {
    id: 'enc-7',
    group: 'alim',
    authorOrSource: 'Hasan-ı Basrî (rh.a.)',
    title: { tr: 'Hasan-ı Basrî’nin Gizli Yakarış ve Mağfiret Duası', en: 'Hasan al-Basri’s Prayer for Pardon' },
    arabicText: 'اللَّهُمَّ يَا شَاهِدَ كُلِّ نَجْوَى، وَيَا مُنْتَهَى كُلِّ شَكْوَى، اغْفِرْ لَنَا وَارْحَمْنَا',
    transliteration: 'Allâhümme yâ şâhide külli necvâ, ve yâ müntehâ külli şekvâ, iğfir lenâ verhamnâ.',
    translation: {
      tr: 'Allah’ım! Her gizli fısıltının şahidi, her şikâyetin mercii! Bizi bağışla ve bize merhamet et.',
      en: 'O Allah, Witness of every secret whisper and the ultimate destination of every complaint, forgive and have mercy upon us.',
    },
    context: {
      tr: 'Tâbiînin büyük imamı Hasan-ı Basrî’nin gözyaşlarıyla okuduğu samimi münacat.',
      en: 'A deeply moving supplication by the renowned early scholar Hasan al-Basri.',
    },
  },
  {
    id: 'enc-8',
    group: 'alim',
    authorOrSource: 'Abdülkâdir Geylânî (k.s.)',
    title: { tr: 'Abdülkâdir Geylânî’nin Musibetlerden Korunma Duası', en: 'Abdulqadir Geylani’s Prayer for Relief' },
    arabicText: 'يَا كَافِي الْمُهِمَّاتِ، يَا دَافِعَ الْبَلِيَّاتِ، اكْفِنَا مَا أَهَمَّنَا مِنْ أَمْرِ الدُّنْيَا وَالْآخِرَةِ',
    transliteration: 'Yâ kâfiye’l-mühimmât, yâ dâfia’l-beliyyât, ikfinâ mâ ehemmenâ min emri’d-dünyâ ve’l-âhirah.',
    translation: {
      tr: 'Ey önemli işlerde kâfi gelen, ey bela ve musibetleri def eden Allah’ım! Dünya ve ahirete dair bizi üzen her şeyde bize kâfi gel.',
      en: 'O Sufficer of important matters, O Repeller of calamities, suffice us against all our worldly and otherworldly worries.',
    },
    context: {
      tr: 'Abdülkâdir Geylânî Hazretlerinin darda kalanlar için tavsiye ettiği hacet ve selamet duası.',
      en: 'The blessed invocation recommended by Shaykh Abdulqadir Geylani for relief from hardships.',
    },
  },
  {
    id: 'enc-10',
    group: 'alim',
    authorOrSource: 'İmâm-ı Rabbânî Ahmed Fârûkî (k.s.)',
    title: { tr: 'İmâm-ı Rabbânî’nin İhlâs ve Sünnet Üzere Sebat Duası', en: 'Imam Rabbani’s Prayer for Sincerity & Sunnah' },
    arabicText: 'اَللّٰهُمَّ ارْزُقْنَا الْإِخْلَاصَ فِي الْقَوْلِ وَالْعَمَلِ، وَثَبِّتْ أَقْدَامَنَا عَلَى الصِّرَاطِ الْمُسْتَقِيمِ',
    transliteration: 'Allâhümme’rzukne’l-ihlâsa fi’l-kavli ve’l-amel, ve sebbit akdâmenâ ale’s-sırâti’l-müstakîm.',
    translation: {
      tr: 'Allah’ım! Sözde ve amelde bize halis ihlâs nasip et; ayaklarımızı dosdoğru yolun (Sırât-ı Müstakîm) üzerinde sabit kıl.',
      en: 'O Allah, grant us sincerity in speech and action, and make our feet firm upon the Straight Path.',
    },
    context: {
      tr: 'Müceddid-i Elf-i Sânî İmâm-ı Rabbânî’nin Mektûbât’ta sıkça vurguladığı ihlâs ve istikamet duası.',
      en: 'Imam Rabbani’s prayer for pure sincerity and steadfastness on the Straight Path.',
    },
  },
  {
    id: 'imam-veysel-1',
    group: 'alim',
    authorOrSource: 'Veysel Karânî (Üveys el-Karanî rh.a.)',
    title: { tr: 'Veysel Karânî’nin Ümmet ve Rahmet Duası', en: 'Uways al-Qarani’s Prayer for the Ummah' },
    arabicText: 'اَللّٰهُمَّ اغْفِرْ لِلْمُؤْمِنِينَ وَالْمُؤْمِنَاتِ، وَأَلِّفْ بَيْنَ قُلُوبِهِمْ، وَأَصْلِحْ ذَاتَ بَيْنِهِمْ',
    transliteration: 'Allâhümmağfir li’l-mü’minîne ve’l-mü’minât, ve ellif beyne kulûbihim, ve aslıh zâte beynihim.',
    translation: {
      tr: 'Allah’ım! Bütün mümin erkekleri ve mümin kadınları bağışla; kalplerini birbirine ısındır ve aralarını ıslah eyle.',
      en: 'O Allah, forgive all believing men and women, unite their hearts, and reconcile their affairs.',
    },
    context: {
      tr: 'Peygamber Efendimizin (s.a.v.) “Tâbiînin en hayırlısı” diye övdüğü Veysel Karânî’nin ümmet duası.',
      en: 'The compassionate prayer for unity and forgiveness among all believers.',
    },
  },
  {
    id: 'imam-cuneyd-1',
    group: 'alim',
    authorOrSource: 'Cüneyd-i Bağdâdî (k.s.)',
    title: { tr: 'Cüneyd-i Bağdâdî’nin Tevhid ve Kalp Huzuru Duası', en: 'Junayd al-Baghdadi’s Prayer of Tawhid' },
    arabicText: 'اَللّٰهُمَّ اجْعَلْ غِنَايَ فِي نَفْسِي، وَالْيَقِينَ فِي قَلْبِي، وَالْإِخْلَاصَ فِي عَمَلِي، وَالنُّورَ فِي بَصَرِي',
    transliteration: 'Allâhümmec‘al ğınâye fî nefsî, ve’l-yakîne fî kalbî, ve’l-ihlâsa fî amelî, ve’n-nûra fî basarî.',
    translation: {
      tr: 'Allah’ım! Zenginliği gönlüme, yakîn (kesin iman) duygusunu kalbime, ihlâsı amelime ve nuru gözüme yerleştir.',
      en: 'O Allah, place richness in my soul, certainty in my heart, sincerity in my deeds, and light in my sight.',
    },
    context: {
      tr: 'Seyyidü’t-Tâife Cüneyd-i Bağdâdî’nin gönül zenginliği ve sağlam iman duası.',
      en: 'Junayd al-Baghdadi’s prayer for inner sufficiency, certainty, and light.',
    },
  },
  {
    id: 'imam-naksibend-1',
    group: 'alim',
    authorOrSource: 'Şâh-ı Nakşibend Bahâüddîn Buhârî (k.s.)',
    title: { tr: 'Şâh-ı Nakşibend’in İlahî Rıza ve Huzur Duası', en: 'Shah Naqshband’s Prayer for Divine Pleasure' },
    arabicText: 'إِلٰهِي أَنْتَ مَقْصُودِي وَرِضَاكَ مَطْلُوبِي، أَعْطِنِي مَحَبَّتَكَ وَمَعْرِفَتَكَ',
    transliteration: 'İlâhî ente maksûdî ve rıdâke matlûbî, a‘tınî mahabbeteke ve ma‘rifetek.',
    translation: {
      tr: 'İlâhî! Maksadım yalnızca Sensin, aradığım yalnızca Senin rızandır; bana Senin sevgini ve marifetini (Seni hakkıyla tanımayı) ihsan eyle.',
      en: 'My Lord, You are my sole aim and Your pleasure is my quest; grant me Your love and true knowledge of You.',
    },
    context: {
      tr: 'Bahâüddîn Nakşibend Hazretlerinin her zikir meclisinde okunan en meşhur ihlas ve muhabbet niyazı.',
      en: 'The iconic invocation of complete devotion to Allah’s pleasure and love.',
    },
  },
  {
    id: 'imam-edhem-1',
    group: 'alim',
    authorOrSource: 'İbrâhîm b. Edhem (rh.a.)',
    title: { tr: 'İbrâhîm b. Edhem’in Şükür ve Kanaat Duası', en: 'Ibrahim ibn Adham’s Prayer of Gratitude' },
    arabicText: 'اَللّٰهُمَّ انْقُلْنِي مِنْ ذُلِّ الْمَعْصِيَةِ إِلَى عِزِّ الطَّاعَةِ، وَاغْنِنِي بِحَلَالِكَ وَفَضْلِكَ',
    transliteration: 'Allâhümme’nkulnî min zülli’l-ma‘siyeti ilâ izzi’t-tâah, vağninî bi-halâlike ve fadlik.',
    translation: {
      tr: 'Allah’ım! Beni günahın zilletinden itaatin izzetine çıkar; beni helalin ve lütfunla zengin eyle.',
      en: 'O Allah, move me from the humiliation of sin to the honor of obedience, and enrich me with Your lawful bounty.',
    },
    context: {
      tr: 'Zühd ve takva önderi İbrâhîm b. Edhem’in günahtan arınıp izzetli kulluğa yükselme duası.',
      en: 'A heartfelt supplication to rise from sin into the dignity of obedience.',
    },
  },
  {
    id: 'imam-ataullah-1',
    group: 'alim',
    authorOrSource: 'İbn Atâullah el-İskenderî (rh.a.) — Hikem-i Atâiyye',
    title: { tr: 'İbn Atâullah’ın Rahmet ve Lütuf Münacatı', en: 'Ibn Ata Allah’s Munajat of Grace' },
    arabicText: 'إِلٰهِي كَيْفَ أَخِيبُ وَأَنْتَ أَمَلِي، أَمْ كَيْفَ أُهَانُ وَعَلَيْكَ مُتَّكَلِي',
    transliteration: 'İlâhî keyfe ehîbü ve ente emelî, em keyfe ühânü ve aleyke müttekelî.',
    translation: {
      tr: 'İlâhî! Ümidim Sen iken nasıl mahrum kalırım; dayanağım Sen iken nasıl zelil olurum!',
      en: 'My Lord, how could I ever be disappointed when You are my hope, or how could I be humiliated when You are my reliance!',
    },
    context: {
      tr: 'Hikem-i Atâiyye eserinin meşhur münacatlarından; darlık anında kalbe sonsuz ümit veren yakarış.',
      en: 'A luminous prayer of unshakable hope in Allah from al-Hikam.',
    },
  },
  {
    id: 'imam-birgivi-1',
    group: 'alim',
    authorOrSource: 'İmâm Birgivî Mehmed Efendi (rh.a.)',
    title: { tr: 'İmâm Birgivî’nin İman, İlim ve Takva Duası', en: 'Imam Birgivi’s Prayer for Faith & Piety' },
    arabicText: 'اَللّٰهُمَّ أَحْيِنَا مُسْلِمِينَ، وَتَوَفَّنَا مُؤْمِنِينَ، وَأَلْحِقْنَا بِعِبَادِكَ الصَّالِحِينَ غَيْرَ خَزَايَا وَلَا مَفْتُونِينَ',
    transliteration: 'Allâhümme ahyinâ müslimîn, ve teveffenâ mü’minîn, ve elhıknâ bi-ibâdike’s-sâlihîne ğayra hazâyâ ve lâ meftûnîn.',
    translation: {
      tr: 'Allah’ım! Bizi Müslüman olarak yaşat, mümin olarak canımızı al; mahcup olmadan ve fitneye düşmeden bizi salih kullarının arasına kat.',
      en: 'O Allah, keep us alive as Muslims, cause us to die as believers, and join us with Your righteous servants without disgrace or trial.',
    },
    context: {
      tr: 'Vasiyetnâme ve Tarîkat-ı Muhammediyye müellifi büyük Osmanlı âlimi İmâm Birgivî’nin duası.',
      en: 'A blessed supplication of the great Ottoman scholar Imam Birgivi.',
    },
  },
  {
    id: 'imam-mevlana-1',
    group: 'alim',
    authorOrSource: 'Mevlânâ Celâleddîn-i Rûmî (k.s.)',
    title: { tr: 'Mevlânâ’nın Merhamet, Sabır ve Gönül Genişliği Duası', en: 'Mawlana Rumi’s Prayer for Mercy & Peace' },
    arabicText: 'يَا رَبِّ وَسِّعْ صُدُورَنَا بِالْإِيمَانِ، وَنَوِّرْ قُلُوبَنَا بِالْقُرْآنِ، وَاجْعَلْنَا مِنَ الشَّاكِرِينَ الصَّابِرِينَ',
    transliteration: 'Yâ Rabbi vessi‘ sudûranâ bi’l-îmân, ve nevvir kulûbenâ bi’l-Kur’ân, vec‘alnâ mine’ş-şâkirîne’s-sâbirîn.',
    translation: {
      tr: 'Ya Rabbi! Göğüslerimizi imanla genişlet, kalplerimizi Kur’an ile nurlandır; bizi şükreden ve sabreden kullarından eyle.',
      en: 'O Lord, expand our chests with faith, illuminate our hearts with the Quran, and make us among the grateful and patient.',
    },
    context: {
      tr: 'Gönül sultanı Hz. Mevlânâ’nın dua geleneğinden iman, Kur’an nuru ve şükür yakarışı.',
      en: 'A serene invocation for illumination of the heart, gratitude, and patience.',
    },
  },
  {
    id: 'enc-9',
    group: 'alim',
    authorOrSource: 'Râbiatü’l-Adeviyye (rh.a.)',
    title: { tr: 'Râbia el-Adeviyye’nin Saf Kulluk ve İhlas Münacatı', en: 'Rabia al-Adawiyya’s Prayer of Pure Devotion' },
    arabicText: 'إِلٰهِي إِنْ كُنْتُ أَعْبُدُكَ خَوْفًا مِنْ نَارِكَ فَاحْرِقْنِي بِهَا، وَإِنْ كُنْتُ أَعْبُدُكَ طَمَعًا فِي جَنَّتِكَ فَاحْرِمْنِيهَا، وَإِنْ كُنْتُ أَعْبُدُكَ مِنْ أَجْلِكَ فَلَا تَحْرِمْنِي جَمَالَكَ الْبَاقِيَ',
    transliteration: 'İlâhî in küntü a‘büdüke havfen min nârike fahriknî bihâ, ve in küntü a‘büdüke tamaan fî cennetike fahrimnîhâ, ve in küntü a‘büdüke min eclike fe-lâ tahrimnî cemâleke’l-bâkî.',
    translation: {
      tr: 'İlâhî! Eğer Sana cehennem korkusuyla ibadet ediyorsam beni ateşinde yak; eğer cennet umuduyla ibadet ediyorsam beni cennetinden mahrum et. Fakat yalnızca Senin rızan için ibadet ediyorsam beni bâki cemalinden mahrum bırakma!',
      en: 'My Lord! If I worship You out of fear of Your Fire, burn me in it; if out of hope for Paradise, forbid it to me; but if solely for Your sake, do not deprive me of Your Eternal Beauty!',
    },
    context: {
      tr: 'Karşılıksız sevgi ve ihlaslı kulluğun simgesi Râbia el-Adeviyye’nin meşhur münacatı.',
      en: 'The legendary prayer of selfless devotion to Allah.',
    },
  },

  // =========================================================================
  // SAHABE-İ KİRAM DUALARI (R.ANHÜM)
  // =========================================================================
  {
    id: 'enc-1',
    group: 'sahabe',
    authorOrSource: 'Hz. Ebû Bekir es-Sıddîk (r.a.)',
    title: { tr: 'Hz. Ebû Bekir’in Güzel Ömür ve Hüsn-ü Hatime Duası', en: 'Hz. Abu Bakr’s Prayer for a Blessed End' },
    arabicText: 'اللَّهُمَّ اجْعَلْ خَيْرَ عُمْرِي آخِرَهُ، وَخَيْرَ عَمَلِي خَوَاتِمَهُ، وَخَيْرَ أَيَّامِي يَوْمَ أَلْقَاكَ',
    transliteration: 'Allâhümmec‘al hayra umrî âhirahû, ve hayra amelî havâtimehû, ve hayra eyyâmî yevme elkâk.',
    translation: {
      tr: 'Allah’ım! Ömrümün en hayırlı anını son anı, amellerimin en hayırlısını son amellerim ve en hayırlı günümü de Sana kavuştuğum gün eyle.',
      en: 'O Allah, make the best of my life its end, the best of my deeds its conclusion, and the best of my days the day I meet You.',
    },
    context: {
      tr: 'İlk halife Hz. Ebû Bekir’in (r.a.) güzel bir sonla Rabbine kavuşmak için ettiği en meşhur dua.',
      en: 'The renowned supplication of the First Caliph for a blessed conclusion in faith.',
    },
  },
  {
    id: 'enc-2',
    group: 'sahabe',
    authorOrSource: 'Hz. Ömer b. Hattâb (r.a.)',
    title: { tr: 'Hz. Ömer’in Hata ve Aşırılıktan Bağışlanma Duası', en: 'Hz. Umar’s Prayer for Forgiveness' },
    arabicText: 'اللَّهُمَّ اغْفِرْ لِي خَطِيئَتِي وَجَهْلِي، وَإِسْرَافِي فِي أَمْرِي، وَمَا أَنْتَ أَعْلَمُ بِهِ مِنِّي',
    transliteration: 'Allâhümmağfir lî hatîetî ve cehlî, ve isrâfî fî emrî, ve mâ ente a‘lemü bihî minnî.',
    translation: {
      tr: 'Allah’ım! Hatalarımı, cehaletimi, işimdeki aşırılıklarımı ve benden daha iyi bildiğin kusurlarımı bağışla.',
      en: 'O Allah, forgive my sins, my ignorance, my extravagance in my affairs, and what You know better than I do.',
    },
    context: {
      tr: 'Adalet timsali Hz. Ömer’in (r.a.) tevazu ve nefis muhasebesiyle okuduğu istiğfar duası.',
      en: 'The humble supplication of Umar ibn al-Khattab for divine pardon.',
    },
  },
  {
    id: 'imam-osman-1',
    group: 'sahabe',
    authorOrSource: 'Hz. Osmân b. Affân (r.a.)',
    title: { tr: 'Hz. Osmân’ın Hayâ, Tevazu ve Mağfiret Duası', en: 'Hz. Uthman’s Prayer for Modesty & Mercy' },
    arabicText: 'اَللّٰهُمَّ ارْزُقْنِي حُبَّ الْقُرْآنِ وَتِلَاوَتَهُ آنَاءَ اللَّيْلِ وَأَطْرَافَ النَّهَارِ، وَاغْفِرْ لِي وَلِلْمُسْلِمِينَ',
    transliteration: 'Allâhümme’rzuknî hubbe’l-Kur’âni ve tilâvetehû ânâe’l-leyli ve atrâfe’n-nehâr, vağfir lî ve li’l-müslimîn.',
    translation: {
      tr: 'Allah’ım! Bana Kur’an sevgisini, gece saatlerinde ve gündüzün taraflarında onu okumayı nasip et; beni ve bütün Müslümanları bağışla.',
      en: 'O Allah, grant me love of the Quran and its recitation day and night, and forgive me and all Muslims.',
    },
    context: {
      tr: 'Mushaf-ı Şerif’i çoğaltan ve Kur’an okuyarak şehit olan Hz. Osmân (r.a.) geleneğinden Kur’an sevgisi duası.',
      en: 'A prayer for love of the Quran inspired by Uthman ibn Affan.',
    },
  },
  {
    id: 'enc-3',
    group: 'sahabe',
    authorOrSource: 'Hz. Ali b. Ebî Tâlib (r.a.)',
    title: { tr: 'Hz. Ali’nin İzzet ve Kulluk Münacatı', en: 'Hz. Ali’s Prayer of Servitude & Honor' },
    arabicText: 'إِلٰهِي كَفَى بِي عِزًّا أَنْ أَكُونَ لَكَ عَبْدًا، وَكَفَى بِي فَخْرًا أَنْ تَكُونَ لِي رَبًّا، أَنْتَ كَمَا أُحِبُّ فَاجْعَلْنِي كَمَا تُحِبُّ',
    transliteration: 'İlâhî kefâ bî izzen en ekûne leke abden, ve kefâ bî fahran en tekûne lî rabben; ente kemâ uhibbü fec‘alnî kemâ tuhibbü.',
    translation: {
      tr: 'İlâhî! Sana kul olmam bana izzet olarak yeter; Senin benim Rabbim olman da bana övünç olarak yeter. Sen benim sevdiğim gibisin; beni de Senin sevdiğin gibi kıl.',
      en: 'My Lord! It is enough honor for me that I am Your servant, and enough pride that You are my Lord. Make me as You love.',
    },
    context: {
      tr: 'İlim şehrinin kapısı Hz. Ali’nin (r.a.) kulluk şerefini özetleyen eşsiz münacatı.',
      en: 'A profound expression of servitude and divine love by Ali ibn Abi Talib.',
    },
  },
  {
    id: 'enc-4',
    group: 'sahabe',
    authorOrSource: 'Hz. Bilâl-i Habeşî (r.a.)',
    title: { tr: 'Hz. Bilâl’in Sıkıntı ve Zulme Karşı Tevekkül Duası', en: 'Hz. Bilal’s Prayer of Reliance' },
    arabicText: 'اللَّهُمَّ اكْفِنِيهِمْ بِمَا شِئْتَ، وَأَيْنَ شِئْتَ، كَيْفَ شِئْتَ',
    transliteration: 'Allâhümmekfinîhim bimâ şi’te ve eyne şi’te ve keyfe şi’te.',
    translation: {
      tr: 'Allah’ım! Onların şerrinden beni dilediğin şeyle, dilediğin yerde ve dilediğin şekilde koruyup kâfi gel.',
      en: 'O Allah, suffice me against them with whatever You will, wherever You will, and however You will.',
    },
    context: {
      tr: 'Zorluk ve baskılar karşısında yalnızca Allah’a güvenip dayanma duası.',
      en: 'A prayer of absolute trust in Allah during severe hardship.',
    },
  },
  {
    id: 'imam-ibnmesud-1',
    group: 'sahabe',
    authorOrSource: 'Hz. Abdullah b. Mes‘ûd (r.a.)',
    title: { tr: 'İbn Mes‘ûd’un Sarsılmaz İman ve Tükenmez Nimet Duası', en: 'Ibn Mas’ud’s Prayer for Unshakable Faith' },
    arabicText: 'اَللّٰهُمَّ إِنِّي أَسْأَلُكَ إِيمَانًا لَا يَرْتَدُّ، وَنَعِيمًا لَا يَنْفَدُ، وَمُرَافَقَةَ نَبِيِّنَا مُحَمَّدٍ فِي أَعْلَى جَنَّةِ الْخُلْدِ',
    transliteration: 'Allâhümme innî es’elüke îmânen lâ yerted, ve naîmen lâ yenfed, ve murâfakate nebiyyinâ Muhammedin fî a‘lâ cenneti’l-huld.',
    translation: {
      tr: 'Allah’ım! Senden geri dönmeyen (sarsılmaz) bir iman, tükenmeyen bir nimet ve ebedî cennetin en yüce makamında Peygamberimiz Hz. Muhammed’e (s.a.v.) komşuluk istiyorum.',
      en: 'O Allah, I ask You for faith that does not waver, blessing that never ends, and companionship of Prophet Muhammad in the highest Paradise.',
    },
    context: {
      tr: 'Peygamber Efendimizin (s.a.v.) dinleyip “İste, sana verilecektir!” buyurduğu Hz. İbn Mes‘ûd’un meşhur duası (İbn Hibbân, Ahmed).',
      en: 'The famed supplication of Ibn Mas’ud praised directly by the Prophet (PBUH).',
    },
  },
  {
    id: 'imam-ibnabbas-1',
    group: 'sahabe',
    authorOrSource: 'Hz. Abdullah b. Abbâs (r.a.)',
    title: { tr: 'İbn Abbâs’ın Dinde Derin Anlayış ve Hikmet Duası', en: 'Ibn Abbas’s Prayer for Understanding' },
    arabicText: 'اَللّٰهُمَّ فَقِّهْنِي فِي الدِّينِ وَعَلِّمْنِي التَّأْوِيلَ',
    transliteration: 'Allâhümme fekkıhnî fi’d-dîni ve allimni’t-te’vîl.',
    translation: {
      tr: 'Allah’ım! Bana dinde derin anlayış (fıkıh) ver ve Kur’an’ın manalarını (te’vili) öğret.',
      en: 'O Allah, grant me deep understanding of the religion and teach me the interpretation of the Quran.',
    },
    context: {
      tr: 'Peygamber Efendimizin (s.a.v.) Hz. İbn Abbâs’a yaptığı ve Kur’an ilimlerinde derinleşmesini sağlayan bereketli dua (Buhârî, Ahmed).',
      en: 'The Prophetic prayer for Ibn Abbas that blessed him with unmatched Quranic insight.',
    },
  },
  {
    id: 'imam-fatima-1',
    group: 'sahabe',
    authorOrSource: 'Hz. Fâtımatü’z-Zehrâ (r.anhâ)',
    title: { tr: 'Hz. Fâtıma’nın Zikir, Hamd ve Tesbih Duası', en: 'Hz. Fatimah’s Prayer of Glorification' },
    arabicText: 'سُبْحَانَ اللّٰهِ وَبِحَمْدِهِ عَدَدَ خَلْقِهِ، وَرِضَا نَفْسِهِ، وَزِنَةَ عَرْشِهِ، وَمِدَادَ كَلِمَاتِهِ',
    transliteration: 'Sübhânallâhi ve bi-hamdihî adede halkıhî, ve rıdâ nefsihî, ve zinete arşihî, ve midâde kelimâtih.',
    translation: {
      tr: 'Yarattıklarının sayısınca, kendi rızasınca, Arş’ının ağırlığınca ve kelimelerinin mürekkebince Allah’ı hamd ile bütün noksanlardan tenzih ederim.',
      en: 'Glory and praise be to Allah by the number of His creation, by His pleasure, by the weight of His Throne, and by the ink of His words.',
    },
    context: {
      tr: 'Ehl-i Beyt geleneğinde ve Sahih-i Müslim’de (Zikir, 79) sabah 3 defa okunması tavsiye edilen çok faziletli tesbih.',
      en: 'A deeply rewarding morning glorification from Sahih Muslim.',
    },
  },
];
