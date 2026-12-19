// Niyet & Hacet Rehberi — Kur'an-ı Kerim, Peygamber Efendimiz (s.a.v.), Büyük Sahabeler ve Büyük Âlimlerden
// 10 Temel Konu İçin Doğrulanmış, Kaynaklı Kapsamlı Dua Arşivi:
// (sıkıntı, şifa, borç, rızık, sabah, nazar, aile, tövbe, sınav, yolculuk)

import { CategorySlug, SourceKind } from './rehberDuasData';

export type HacetTopicSlug =
  | 'sıkıntı'
  | 'şifa'
  | 'borç'
  | 'rızık'
  | 'sabah'
  | 'nazar'
  | 'aile'
  | 'tövbe'
  | 'sınav'
  | 'yolculuk';

export interface HacetDuaItem {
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
  hacetTags: HacetTopicSlug[];
}

export const HACET_SYNONYMS: Record<string, string[]> = {
  sikinti: ['sikinti', 'keder', 'uzuntu', 'huzun', 'kerb', 'ferahlik', 'bunalim', 'stres', 'teselli', 'gam'],
  sifa: ['sifa', 'hasta', 'hastalik', 'agri', 'saglik', 'iyiles', 'derman', 'rukye'],
  borc: ['borc', 'deyn', 'magrem', 'fakirlik', 'odeme', 'maddi darlik', 'yoksulluk', 'muhtac'],
  rizik: ['rizik', 'bereket', 'helal kazanc', 'bolluk', 'ticaret', 'gecim', 'kanaat', 'rezzak'],
  sabah: ['sabah', 'asbahna', 'tan yeri', 'kusluk', 'gune basla'],
  nazar: ['nazar', 'haset', 'kem goz', 'goz deg', 'felak', 'nas suresi', 'rukye', 'muavvizeteyn', 'buyu', 'eksiksiz kelimeler'],
  aile: ['aile', 'evlat', 'cocuk', 'anne', 'baba', 'yuva', 'zurriyet', 'evlilik', 'ebeveyn', 'nikah', 'nesil', 'ezvacina'],
  tovbe: ['tovbe', 'tevbe', 'istigfar', 'magfiret', 'bagislanma', 'gunah', 'affet', 'seyyidul', 'nasuh'],
  sinav: ['sinav', 'ilim', 'zihin', 'anlayis', 'basari', 'hafiza', 'hikmet', 'kavrayis'],
  yolculuk: ['yolculuk', 'sefer', 'binek', 'araca bin', 'evden cik', 'ugurla', 'seyahat', 'konakla'],
};

export const HACET_DUAS_CATALOG: HacetDuaItem[] = [
  // ======================== 1. BORÇ & GEÇİM DARLIĞINDAN KURTULUŞ ========================
  {
    id: 'hacet-borc-1',
    title: 'Muâz b. Cebel’e (r.a.) Öğretilen Borçtan Kurtuluş Duası',
    arabicText:
      'قُلِ اللَّهُمَّ مَالِكَ الْمُلْكِ تُؤْتِي الْمُلْكَ مَن تَشَاءُ وَتَنزِعُ الْمُلْكَ مِمَّن تَشَاءُ ۖ رَحْمَٰنَ الدُّنْيَا وَالْآخِرَةِ وَرَحِيمَهُمَا، تُعْطِيهِمَا مَن تَشَاءُ وَتَمْنَعُ مِنْهُمَا مَن تَشَاءُ، ارْحَمْنِي رَحْمَةً تُغْنِينِي بِهَا عَن رَّحْمَةِ مَن سِوَاكَ',
    transliteration:
      'Kulillâhümme Mâlike’l-mülki tü’ti’l-mülke men teşâü ve tenziu’l-mülke mimmen teşâ. Rahmâne’d-dünyâ ve’l-âhireti ve Rahîmehümâ, tu‘tîhimâ men teşâü ve temneu minhümâ men teşâ, irhamnî rahmeten tuğnînî bihâ an rahmeti men sivâk.',
    translation:
      'De ki: Ey mülkün sahibi Allah’ım! Mülkü dilediğine verir, dilediğinden çekip alırsın. Ey dünya ve ahiretin Rahmân’ı ve Rahîm’i! Onları dilediğine verir, dilediğinden alıkoyarsın. Bana öyle bir rahmetle merhamet eyle ki, beni senden başkasının rahmetine ve yardımına muhtaç bırakmasın.',
    source: 'Âl-i İmrân 26 • Taberânî, Mu‘cemü’s-Sağîr (Sahih Hadis)',
    sourceKind: 'hadith',
    note: 'Peygamber Efendimiz (s.a.v.), üzerinde Uhud dağı kadar borç olsa bile samimiyetle bu duaya devam eden kuluna Allah’ın ödeme kolaylığı lütuf buyuracağını müjdelemiştir.',
    repeatSuggestion: 'Sabah ve akşam namazlarından sonra 3 kez',
    categories: ['rizik-zenginlik', 'korku-endise'],
    hacetTags: ['borç', 'rızık', 'sıkıntı'],
  },
  {
    id: 'hacet-borc-2',
    title: 'Gece Yatarken Borçtan ve Fakirlikten Kurtuluş Duası',
    arabicText:
      'اللَّهُمَّ رَبَّ السَّمَاوَاتِ السَّبْعِ وَرَبَّ الْعَرْشِ الْعَظِيمِ، رَبَّنَا وَرَبَّ كُلِّ شَيْءٍ، اقْضِ عَنَّا الدَّيْنَ وَأَغْنِنَا مِنَ الْفَقْرِ',
    transliteration:
      'Allâhümme Rabbe’s-semâvâti’s-seb‘i ve Rabbe’l-arşi’l-azîm, Rabbenâ ve Rabbe külli şey’, ikdı anne’d-deyne ve ağninâ mine’l-fakr.',
    translation:
      'Ey yedi kat göğün Rabbi ve yüce Arş’ın Rabbi olan Allah’ım! Bizim Rabbimiz ve her şeyin Rabbi! Borcumuzu ödemeyi nasip eyle ve bizi fakirlikten kurtarıp zengin kıl.',
    source: 'Müslim, Zikir 61; Tirmizî, Deavât 19',
    sourceKind: 'hadith',
    note: 'Peygamber Efendimiz’in (s.a.v.) yatmadan önce borç yükünden ve geçim darlığından kurtulmak için okuduğu sahih sünnet duasıdır.',
    repeatSuggestion: 'Her gece yatmadan önce',
    categories: ['rizik-zenginlik', 'gunluk-hayat'],
    hacetTags: ['borç', 'rızık'],
  },
  {
    id: 'hacet-borc-3',
    title: 'Namaz Sonunda Borç Altında Ezilmekten Sığınma Duası',
    arabicText:
      'اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنَ الْمَأْثَمِ وَالْمَغْرَمِ',
    transliteration:
      'Allâhümme innî eûzü bike mine’l-me’semi ve’l-mağrem.',
    translation:
      'Allah’ım! Günaha girmekten ve ödeyemeyeceğim borç yükü altında kalmaktan sana sığınırım.',
    source: 'Buhârî, Ezân 149; Müslim, Mesâcid 129',
    sourceKind: 'hadith',
    note: 'Hz. Âişe (r.anhâ) Peygamberimiz’in namazlarında sıkça borçtan sığındığını görünce sebebini sormuş; Efendimiz "Kişi borçlanınca konuşur yalan söyler, söz verir tutamaz" buyurmuştur.',
    repeatSuggestion: 'Namazlarda selamdan önce',
    categories: ['rizik-zenginlik', 'iman'],
    hacetTags: ['borç', 'sıkıntı'],
  },
  {
    id: 'hacet-borc-4',
    title: 'Fakirlikten, Borçtan ve Küfürden Sığınma Duası',
    arabicText:
      'اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنَ الْكُفْرِ وَالْفَقْرِ، اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنْ عَذَابِ الْقَبْرِ، لَا إِلَٰهَ إِلَّا أَنْتَ',
    transliteration:
      'Allâhümme innî eûzü bike mine’l-küfri ve’l-fakr, Allâhümme innî eûzü bike min azâbi’l-kabr, lâ ilâhe illâ ent.',
    translation:
      'Allah’ım! Küfürden ve fakirlikten sana sığınırım. Allah’ım! Kabir azabından sana sığınırım. Senden başka ilah yoktur.',
    source: 'Ebû Dâvûd, Edeb 110; Nesâî, İstiâze 14',
    sourceKind: 'hadith',
    note: 'Sabah ve akşam üçer kez okunması tavsiye edilen, geçim darlığı ve borç sıkıntısından muhafaza niyazıdır.',
    repeatSuggestion: 'Sabah ve akşam 3 kez',
    categories: ['rizik-zenginlik', 'gunluk-hayat'],
    hacetTags: ['borç', 'rızık', 'sabah'],
  },
  {
    id: 'hacet-borc-5',
    title: 'Hz. Ali’nin (r.a.) Borç Ödeme ve Harama Düşmeme Duası',
    arabicText:
      'اللَّهُمَّ اكْفِنِي بِحَلَالِكَ عَنْ حَرَامِكَ، وَأَغْنِنِي بِفَضْلِكَ عَمَّنْ سِوَاكَ، وَاقْضِ عَنِّي دَيْنِي وَأَذْهِبْ هَمِّي',
    transliteration:
      'Allâhümme’kfinî bi-halâlike an harâmik, ve ağninî bi-fadlike ammen sivâk, vakdı annî deynî ve ezhib hemmî.',
    translation:
      'Allah’ım! Helal kıldıklarınla beni haramlarından uzak tut, lütfunla beni senden başkasına muhtaç etme, borcumu ödemeyi nasip eyle ve kederimi gider.',
    source: 'Tirmizî, Deavât 110 (Hz. Ali rivayeti)',
    sourceKind: 'hadith',
    note: 'Borcunu ödemekte zorlanan bir mükâteb köleye Hz. Ali’nin (r.a.) Peygamber Efendimiz’den naklettiği meşhur borç duasıdır.',
    repeatSuggestion: 'Her farz namaz sonrası 3 veya 7 kez',
    categories: ['rizik-zenginlik', 'korku-endise'],
    hacetTags: ['borç', 'rızık', 'sıkıntı'],
  },
  {
    id: 'hacet-borc-6',
    title: 'Hz. Ömer’in (r.a.) Helal Kazanç, Kanaat ve Borçsuz Hayat Duası',
    arabicText:
      'اللَّهُمَّ إِنِّي أَسْأَلُكَ رِزْقًا وَاسِعًا حَلَالًا طَيِّبًا مِنْ غَيْرِ تَعَبٍ وَلَا مَشَقَّةٍ، وَتَوْفِيقًا لِقَضَاءِ الدُّيُونِ',
    transliteration:
      'Allâhümme innî es’elüke rızkan vâsian halâlen tayyiben min ğayri teabin velâ meşakkatin, ve tevfîkan li-kadâi’d-düyûn.',
    translation:
      'Allah’ım! Senden yorgunluk ve haram bulaşmadan geniş, helal ve temiz bir rızık; borçlarımızı vaktinde ve kolaylıkla ödeyebilme gücü niyaz ediyorum.',
    source: 'Hz. Ömer’in (r.a.) Dualarından • Klasik Sahabe Nakilleri',
    sourceKind: 'sahaba',
    note: 'Sahabe-i Kiram’ın borçtan kurtulmak ve kimseye muhtaç olmamak için ettiği samimi niyazlardandır.',
    categories: ['rizik-zenginlik'],
    hacetTags: ['borç', 'rızık'],
  },
  {
    id: 'hacet-borc-7',
    title: 'İmam-ı Âzam Ebû Hanîfe’nin Darlık ve Borçtan Selamet Niyazı',
    arabicText:
      'يَا غَنِيُّ يَا حَمِيدُ، يَا مُبْدِئُ يَا مُعِيدُ، يَا رَحِيمُ يَا وَدُودُ، أَغْنِنِي بِحَلَالِكَ عَنْ حَرَامِكَ، وَبِطَاعَتِكَ عَنْ مَعْصِيَتِكَ، وَبِفَضْلِكَ عَمَّنْ سِوَاكَ',
    transliteration:
      'Yâ Ğaniyyü yâ Hamîd, yâ Mübdiü yâ Muîd, yâ Rahîmü yâ Vedûd! Ağninî bi-halâlike an harâmik, ve bi-tâatike an ma‘sıyetik, ve bi-fadlike ammen sivâk.',
    translation:
      'Ey sınırsız zengin ve her türlü övgüye layık olan! Ey yoktan var eden ve yeniden dirilten! Ey Rahîm ve Vedûd olan Rabbim! Beni helalinle haramından, itaatinle isyanından ve lütfunla senden başkasına muhtaç olmaktan kurtar.',
    source: 'Büyük İslam Âlimleri Dua Geleneği (İmam-ı Âzam & İmam Gazâlî)',
    sourceKind: 'sahaba',
    note: 'Cuma günleri ve geçim darlığı anlarında âlimlerin borç ödeme ve rızık genişliği niyetiyle okuduğu meşhur duadır.',
    repeatSuggestion: 'Cuma günleri ve namaz sonrası',
    categories: ['rizik-zenginlik', 'korku-endise'],
    hacetTags: ['borç', 'rızık'],
  },
  {
    id: 'hacet-borc-8',
    title: 'Abdülkadir Geylânî Hazretlerinin Borç ve Rızık Bereketi Duası',
    arabicText:
      'اللَّهُمَّ يَا بَاسِطَ الرِّزْقِ لِمَنْ تَشَاءُ بِغَيْرِ حِسَابٍ، وَسِّعْ عَلَيْنَا أَبْوَابَ فَضْلِكَ، وَاقْضِ عَنَّا الدُّيُونَ، وَبَارِكْ لَنَا فِيمَا رَزَقْتَنَا',
    transliteration:
      'Allâhümme yâ Bâsita’r-rızkı limen teşâü bi-ğayri hisâb, vessi‘ aleynâ ebvâbe fadlik, vakdı anne’d-düyûn, ve bârik lenâ fîmâ rezaktenâ.',
    translation:
      'Ey dilediğine hesapsız rızık veren Allah’ım! Üzerimize lütuf kapılarını genişlet, borçlarımızı ödemeyi kolaylaştır ve bize verdiğin rızkı bereketli kıl.',
    source: 'Abdülkadir Geylânî (k.s.) • Evrâd ve Dualar',
    sourceKind: 'sahaba',
    note: 'Büyük veli ve âlimlerin helal kazanç, borç ödeme kolaylığı ve hane bereketi için yaptığı yakarışlardandır.',
    categories: ['rizik-zenginlik'],
    hacetTags: ['borç', 'rızık'],
  },

  // ======================== 2. ŞİFA & HASTALIKTAN AFİYET ========================
  {
    id: 'hacet-sifa-1',
    title: 'Ağrıyan Yere El Koyarak 7 Kez Okunan Şifa Duası',
    arabicText:
      'بِسْمِ اللَّهِ (٣) • أَعُوذُ بِاللَّهِ وَقُدْرَتِهِ مِنْ شَرِّ مَا أَجِدُ وَأُحَاذِرُ',
    transliteration:
      'Bismillâh (3 kez) — Eûzü billâhi ve kudretihî min şerri mâ ecidü ve ühâzir.',
    translation:
      'Allah’ın adıyla (3 kez). Hissettiğim ve korktuğum bu ağrı ve hastalığın şerrinden Allah’a ve O’nun kudretine sığınırım.',
    source: 'Müslim, Selâm 67; Ebû Dâvûd, Tıb 19',
    sourceKind: 'hadith',
    note: 'Peygamber Efendimiz (s.a.v.), vücudunda ağrı hisseden Osman b. Ebi’l-Âs’a (r.a.) elini ağrıyan yere koyup 3 kez Bismillâh ve 7 kez bu duayı okumasını öğretmiştir.',
    repeatSuggestion: '3 Besmele ardından 7 kez',
    categories: ['saglik-sifa'],
    hacetTags: ['şifa'],
  },
  {
    id: 'hacet-sifa-2',
    title: 'Hasta Ziyaretinde 7 Kez Okunan Büyük Şifa Duası',
    arabicText:
      'أَسْأَلُ اللَّهَ الْعَظِيمَ رَبَّ الْعَرْشِ الْعَظِيمِ أَنْ يَشْفِيَكَ',
    transliteration:
      'Es’elullâhe’l-azîme Rabbe’l-arşi’l-azîm en yeşfiyek.',
    translation:
      'Yüce Arş’ın Rabbi olan azamet sahibi Allah’tan sana şifa vermesini dilerim.',
    source: 'Tirmizî, Tıb 32; Ebû Dâvûd, Cenâiz 8',
    sourceKind: 'hadith',
    note: 'Peygamber Efendimiz (s.a.v.), eceli gelmemiş bir hastanın yanında bu duayı yedi kez okumanın şifaya vesile olacağını müjdelemiştir.',
    repeatSuggestion: 'Hastanın yanında 7 kez',
    categories: ['saglik-sifa'],
    hacetTags: ['şifa'],
  },
  {
    id: 'hacet-sifa-3',
    title: 'Cebrâil’in (a.s.) Peygamberimize Okuduğu Şifa Duası (Rukye)',
    arabicText:
      'بِسْمِ اللَّهِ أَرْقِيكَ مِنْ كُلِّ شَيْءٍ يُؤْذِيكَ، مِنْ شَرِّ كُلِّ نَفْسٍ أَوْ عَيْنِ حَاسِدٍ، اللَّهُ يَشْفِيكَ، بِسْمِ اللَّهِ أَرْقِيكَ',
    transliteration:
      'Bismillâhi erkîke min külli şey’in yü’zîke, min şerri külli nefsin ev ayni hâsid, Allâhü yeşfîk, bismillâhi erkîk.',
    translation:
      'Allah’ın adıyla sana eziyet veren her şeyden, her nefsin ve hasetçi gözün şerrinden sana şifa niyaz ederim. Allah sana şifa versin; Allah’ın adıyla sana dua ederim.',
    source: 'Müslim, Selâm 40; Tirmizî, Cenâiz 4',
    sourceKind: 'hadith',
    note: 'Cebrâil (a.s.) Peygamber Efendimiz rahatsızlandığında gelip bu şifa ve nazar duasıyla dua etmiştir.',
    categories: ['saglik-sifa', 'korunma'],
    hacetTags: ['şifa', 'nazar'],
  },
  {
    id: 'hacet-sifa-4',
    title: 'Peygamberimizin (s.a.v.) Hastaya Teselli ve Şifa Müjdesi',
    arabicText:
      'لَا بَأْسَ طَهُورٌ إِنْ شَاءَ اللَّهُ',
    transliteration:
      'Lâ be’se tahûrun inşâallâh.',
    translation:
      'Zararı yok, inşallah (bu hastalık günahlarından) temizlenmene vesiledir.',
    source: 'Buhârî, Merdâ 10, 14',
    sourceKind: 'hadith',
    note: 'Efendimiz (s.a.v.) bir hastayı ziyaret ettiğinde ona moral, umut ve şifa duası olarak bu mübarek sözü söylerdi.',
    categories: ['saglik-sifa'],
    hacetTags: ['şifa'],
  },
  {
    id: 'hacet-sifa-5',
    title: 'Hz. İbrahim’in (a.s.) Şifa Tevekkülü (Kur’an Ayeti)',
    arabicText:
      'وَإِذَا مَرِضْتُ فَهُوَ يَشْفِينِ',
    transliteration:
      'Ve izâ maridtü fe-hüve yeşfîn.',
    translation:
      'Hastalandığım zaman da bana şifa veren yalnızca O’dur.',
    source: 'Kur’an-ı Kerim • Şuarâ Suresi, 80. Ayet',
    sourceKind: 'quran',
    note: 'Hz. İbrahim’in (a.s.) şifayı yalnızca Allah’tan bilen edep ve tevekkül dolu ayet duasıdır.',
    categories: ['saglik-sifa'],
    hacetTags: ['şifa'],
  },
  {
    id: 'hacet-sifa-6',
    title: 'Beden, Kulak ve Göz Sağlığı İçin Sabah-Akşam Afiyet Duası',
    arabicText:
      'اللَّهُمَّ عَافِنِي فِي بَدَنِي، اللَّهُمَّ عَافِنِي فِي سَمْعِي، اللَّهُمَّ عَافِنِي فِي بَصَرِي، لَا إِلَٰهَ إِلَّا أَنْتَ',
    transliteration:
      'Allâhümme âfinî fî bedenî, Allâhümme âfinî fî sem‘î, Allâhümme âfinî fî basarî, lâ ilâhe illâ ent.',
    translation:
      'Allah’ım! Bedenime afiyet ve sağlık ver. Allah’ım! Kulağıma afiyet ver. Allah’ım! Gözüme afiyet ver. Senden başka ilah yoktur.',
    source: 'Ebû Dâvûd, Edeb 110; Ahmed b. Hanbel',
    sourceKind: 'hadith',
    note: 'Sağlığın korunması ve şifa niyetiyle sabah ve akşam üçer kez okunması sünnettir.',
    repeatSuggestion: 'Sabah ve akşam 3 kez',
    categories: ['saglik-sifa', 'gunluk-hayat'],
    hacetTags: ['şifa', 'sabah'],
  },
  {
    id: 'hacet-sifa-7',
    title: 'Hz. Ebû Bekir’in (r.a.) Dünya ve Ahirette Afiyet Niyazı',
    arabicText:
      'اللَّهُمَّ إِنِّي أَسْأَلُكَ الْعَفْوَ وَالْعَافِيَةَ وَالْمُعَافَاةَ الدَّائِمَةَ فِي الدِّينِ وَالدُّنْيَا وَالْآخِرَةِ',
    transliteration:
      'Allâhümme innî es’elüke’l-afve ve’l-âfiyete ve’l-muâfâte’d-dâimete fi’d-dîni ve’d-dünyâ ve’l-âhireh.',
    translation:
      'Allah’ım! Senden dinimde, dünyamda ve ahiretimde bağışlanma, kalıcı sağlık ve her türlü hastalıktan afiyet dilerim.',
    source: 'Tirmizî, Deavât 105; İbn Mâce (Hz. Ebû Bekir rivayeti)',
    sourceKind: 'hadith',
    note: 'Hz. Ebû Bekir (r.a.) minberden "İmandan sonra hiçbir kimseye afiyet ve sağlıktan daha hayırlı bir nimet verilmemiştir" diyerek bu duayı tavsiye etmiştir.',
    categories: ['saglik-sifa'],
    hacetTags: ['şifa'],
  },
  {
    id: 'hacet-sifa-8',
    title: 'İmam Gazâlî’nin Kalp ve Beden Şifası Yakarışı',
    arabicText:
      'اللَّهُمَّ يَا شَافِيَ الْقُلُوبِ وَالْأَبْدَانِ، أَذْهِبْ عَنَّا السُّقْمَ وَالْأَحْزَانَ، وَأَلْبِسْنَا ثَوْبَ الصِّحَّةِ وَالْعَافِيَةِ بِرَحْمَتِكَ يَا أَرْحَمَ الرَّاحِمِينَ',
    transliteration:
      'Allâhümme yâ Şâfiye’l-kulûbi ve’l-ebdân, ezhib anne’s-sukme ve’l-ahzân, ve elbisnâ sevbe’s-sıhhati ve’l-âfiyeti bi-rahmetike yâ Erhame’r-râhimîn.',
    translation:
      'Ey kalplere ve bedenlere şifa veren Allah’ım! Bizden hastalıkları ve kederleri gider; rahmetinle üzerimize sağlık ve afiyet elbisesi giydir, ey merhametlilerin en merhametlisi.',
    source: 'İmam Gazâlî (rh.a.) • İhyâü Ulûmi’d-Dîn Dua Geleneği',
    sourceKind: 'sahaba',
    note: 'Hem maddi hastalıklarda hem de gönül yorgunluğunda okunabilecek şifa duasıdır.',
    categories: ['saglik-sifa', 'korku-endise'],
    hacetTags: ['şifa', 'sıkıntı'],
  },

  // ======================== 3. NAZAR, HASET & ŞERLERDEN KORUNMA ========================
  {
    id: 'hacet-nazar-1',
    title: 'Hz. Hasan ve Hz. Hüseyin’e Okunan Nazar ve Korunma Duası',
    arabicText:
      'أُعِيذُكُمَا بِكَلِمَاتِ اللَّهِ التَّامَّةِ مِنْ كُلِّ شَيْطَانٍ وَهَامَّةٍ، وَمِنْ كُلِّ عَيْنٍ لَامَّةٍ',
    transliteration:
      'Uîzükümâ bi-kelimâtillâhi’t-tâmmeti min külli şeytânin ve hâmmetin ve min külli aynin lâmmeh.',
    translation:
      'Her türlü şeytandan, zararlı mahlukattan ve kem/nazar değen gözün şerrinden sizi Allah’ın eksiksiz kelimelerine sığındırırım.',
    source: 'Buhârî, Enbiyâ 10; Ebû Dâvûd, Sünnet 20',
    sourceKind: 'hadith',
    note: 'Peygamber Efendimiz (s.a.v.) torunları Hz. Hasan ve Hz. Hüseyin’i nazar ve zararlardan korumak için bu duayı okur, "Babanız İbrahim de İsmail ve İshak’ı bununla korurdu" buyururdu. Kendimiz için "Eûzü..." şeklinde okunur.',
    repeatSuggestion: 'Sabah-akşam ve çocuklara okurken 3 kez',
    categories: ['korunma', 'aile'],
    hacetTags: ['nazar', 'aile'],
  },
  {
    id: 'hacet-nazar-2',
    title: 'Nazar ve Kem Gözlere Karşı Kur’an Ayeti (Kalem 51–52)',
    arabicText:
      'وَإِن يَكَادُ الَّذِينَ كَفَرُوا لَيُزْلِقُونَكَ بِأَبْصَارِهِمْ لَمَّا سَمِعُوا الذِّكْرَ وَيَقُولُونَ إِنَّهُ لَمَجْنُونٌ • وَمَا هُوَ إِلَّا ذِكْرٌ لِّلْعَالَمِينَ',
    transliteration:
      'Ve in yekâdüllezîne keferû le-yüzlikûneke bi-ebsârihim lemmâ semi‘u’z-zikra ve yekûlûne innehû le-mecnûn. Ve mâ hüve illâ zikrun li’l-âlemîn.',
    translation:
      'O inkâr edenler Zikr’i (Kur’an’ı) işittikleri zaman neredeyse seni gözleriyle devireceklerdi ve "O mutlaka delidir" diyorlardı. Oysa o (Kur’an), âlemler için ancak bir öğüttür.',
    source: 'Kur’an-ı Kerim • Kalem Suresi, 51–52. Ayetler',
    sourceKind: 'quran',
    note: 'İslam âlimlerinin ve tefsirlerin (İbn Kesîr, Kurtubî) nazar ve kem gözden Allah’a sığınma vesilesi olarak naklettiği mübarek ayetlerdir.',
    categories: ['korunma'],
    hacetTags: ['nazar'],
  },
  {
    id: 'hacet-nazar-3',
    title: 'Beğenilen Bir Şey Görünce Nazar Değmemesi İçin Bereket Duası',
    arabicText:
      'مَا شَاءَ اللَّهُ لَا قُوَّةَ إِلَّا بِاللَّهِ • اللَّهُمَّ بَارِكْ فِيهِ',
    transliteration:
      'Mâşâallâhü lâ kuvvete illâ billâh — Allâhümme bârik fîh.',
    translation:
      'Allah’ın dilediği olur, güç ve kuvvet yalnızca Allah’tandır. Allah’ım, buna bereket ihsan eyle.',
    source: 'Kehf Suresi, 39 • İbn Mâce, Tıb 32; Muvatta',
    sourceKind: 'quran',
    note: 'Peygamber Efendimiz (s.a.v.), kendisinde, malında veya kardeşinde hoşuna giden bir güzellik gören kimsenin nazar değmemesi için "Mâşâallah" ve bereket duası etmesini buyurmuştur.',
    categories: ['korunma', 'aile'],
    hacetTags: ['nazar', 'aile'],
  },
  {
    id: 'hacet-nazar-4',
    title: 'Nazar, Büyü ve Yaratılanların Şerrinden Korunma Duası',
    arabicText:
      'أَعُوذُ بِكَلِمَاتِ اللَّهِ التَّامَّاتِ مِنْ شَرِّ مَا خَلَقَ',
    transliteration:
      'Eûzü bi-kelimâtillâhi’t-tâmmâti min şerri mâ halak.',
    translation:
      'Yarattığı bütün varlıkların şerrinden Allah’ın eksiksiz ve kusursuz kelimelerine sığınırım.',
    source: 'Müslim, Zikir 54; Tirmizî, Deavât 40',
    sourceKind: 'hadith',
    note: 'Akşamları, yeni bir yere gidildiğinde ve nazar-şer endişesi duyulduğunda üç kez okunan büyük korunma duasıdır.',
    repeatSuggestion: 'Akşamları ve yeni bir mekana girince 3 kez',
    categories: ['korunma', 'yolculuk'],
    hacetTags: ['nazar', 'yolculuk'],
  },
  {
    id: 'hacet-nazar-5',
    title: 'Yerde ve Gökte Hiçbir Şeyin Zarar Veremeyeceği Korunma Duası',
    arabicText:
      'بِسْمِ اللَّهِ الَّذِي لَا يَضُرُّ مَعَ اسْمِهِ شَيْءٌ فِي الْأَرْضِ وَلَا فِي السَّمَاءِ وَهُوَ السَّمِيعُ الْعَلِيمُ',
    transliteration:
      'Bismillâhillezî lâ yedurru mea’smihî şey’ün fi’l-ardı velâ fi’s-semâi ve hüve’s-Semîu’l-Alîm.',
    translation:
      'Adı anıldığında ne yerde ne gökte hiçbir şeyin zarar veremeyeceği Allah’ın adıyla! O, her şeyi işiten ve her şeyi bilendir.',
    source: 'Ebû Dâvûd, Edeb 110; Tirmizî, Deavât 13 (Hz. Osman rivayeti)',
    sourceKind: 'hadith',
    note: 'Hz. Osman’ın (r.a.) rivayet ettiğine göre sabah üç kez okuyana akşama kadar, akşam üç kez okuyana sabaha kadar ani bir bela, nazar ve şer isabet etmez.',
    repeatSuggestion: 'Sabah 3 kez, akşam 3 kez',
    categories: ['korunma', 'gunluk-hayat'],
    hacetTags: ['nazar', 'sabah'],
  },
  {
    id: 'hacet-nazar-6',
    title: 'İmam Nevevî’nin (el-Ezkâr) Haset ve Nazardan Muhafaza Duası',
    arabicText:
      'تَحَصَّنْتُ بِذِي الْعِزَّةِ وَالْجَبَرُوتِ، وَاعْتَصَمْتُ بِرَبِّ الْمَلَكُوتِ، وَتَوَكَّلْتُ عَلَى الْحَيِّ الَّذِي لَا يَمُوتُ، اللّٰهُمَّ اصْرِفْ عَنَّا كُلَّ عَيْنٍ حَاسِدَةٍ وَنَفْسٍ مُؤْذِيَةٍ',
    transliteration:
      'Tehassantü bi-zi’l-izzeti ve’l-ceberût, va‘tasamtü bi-Rabbi’l-melekût, ve tevekkeltü ale’l-Hayyillezî lâ yemût. Allâhümme’srif annâ külle aynin hâsidetin ve nefsin mü’ziyeh.',
    translation:
      'İzzet ve kudret sahibi Allah’ın kalesine sığındım, melekût âleminin Rabbine sarıldım, asla ölmeyen Diri Allah’a tevekkül ettim. Allah’ım, her hasetçi gözü ve zararlı nefisi bizden uzaklaştır.',
    source: 'İmam Nevevî (rh.a.) • el-Ezkâr Geleneği',
    sourceKind: 'sahaba',
    note: 'Büyük âlimlerin nazar, haset ve manevi darlıklardan korunmak için okuduğu güçlü sığınma duasıdır.',
    categories: ['korunma'],
    hacetTags: ['nazar', 'sıkıntı'],
  },

  // ======================== 4. SINAV, İLİM, HAFIZA & ZİHİN AÇIKLIĞI ========================
  {
    id: 'hacet-sinav-1',
    title: 'Sınav ve Zorlu İşler Öncesi Kolaylık Duası',
    arabicText:
      'اللَّهُمَّ لَا سَهْلَ إِلَّا مَا جَعَلْتَهُ سَهْلًا، وَأَنْتَ تَجْعَلُ الْحَزْنَ إِذَا شِئْتَ سَهْلًا',
    transliteration:
      'Allâhümme lâ sehle illâ mâ cealtehû sehlen, ve ente tec‘alü’l-hazne izâ şi’te sehlâ.',
    translation:
      'Allah’ım! Senin kolaylaştırdığından başka hiçbir kolay yoktur. Sen dilersen zor ve çetin olanı da kolaylaştırırsın.',
    source: 'İbn Hibbân, Sahîh 974; İbn Sünnî 351 (Enes b. Mâlik rivayeti)',
    sourceKind: 'hadith',
    note: 'Sınava girerken, mülakatta veya zor görünen herhangi bir işe başlarken okunacak en meşhur sahih kolaylık duasıdır.',
    repeatSuggestion: 'Sınav ve zorlu görev öncesi 3 kez',
    categories: ['ilim-egitim', 'korku-endise'],
    hacetTags: ['sınav', 'sıkıntı'],
  },
  {
    id: 'hacet-sinav-2',
    title: 'Sınava ve Önemli Göreve Girerken Kur’an Ayeti (İsrâ 80)',
    arabicText:
      'رَّبِّ أَدْخِلْنِي مُدْخَلَ صِدْقٍ وَأَخْرِجْنِي مُخْرَجَ صِدْقٍ وَاجْعَل لِّي مِن لَّدُنكَ سُلْطَانًا نَّصِيرًا',
    transliteration:
      'Rabbi edhılnî müdhale sıdkin ve ahricnî muhrace sıdkin vec‘al lî min ledünke sultânen nasîrâ.',
    translation:
      'Rabbim! Gireceğim yere doğruluk ve esenlikle girmemi sağla, çıkacağım yerden de doğruluk ve başarıyla çıkmamı sağla; bana katından yardımcı bir güç ver.',
    source: 'Kur’an-ı Kerim • İsrâ Suresi, 80. Ayet',
    sourceKind: 'quran',
    note: 'Sınav salonuna, iş görüşmesine veya önemli bir vazifeye adım atarken okunması çok faziletli olan Kur’an ayetidir.',
    categories: ['ilim-egitim', 'rizik-zenginlik'],
    hacetTags: ['sınav', 'rızık'],
  },
  {
    id: 'hacet-sinav-3',
    title: 'İlim ve Zihin Artışı İçin Kur’an Duası (Tâhâ 114)',
    arabicText:
      'رَّبِّ زِدْنِي عِلْمًا',
    transliteration:
      'Rabbi zidnî ilmâ.',
    translation:
      'Rabbim! İlmimi, anlayışımı ve kavrayışımı artır.',
    source: 'Kur’an-ı Kerim • Tâhâ Suresi, 114. Ayet',
    sourceKind: 'quran',
    note: 'Allah Teâlâ’nın bizzat Peygamber Efendimiz’e (s.a.v.) öğrettiği en özlü ilim ve sınav başarısı duasıdır.',
    repeatSuggestion: 'Ders çalışmaya ve sınava başlarken',
    categories: ['ilim-egitim'],
    hacetTags: ['sınav'],
  },
  {
    id: 'hacet-sinav-4',
    title: 'Faydalı İlim, Helal Rızık ve Kabul Edilen Amel Duası',
    arabicText:
      'اللَّهُمَّ إِنِّي أَسْأَلُكَ عِلْمًا نَافِعًا، وَرِزْقًا طَيِّبًا، وَعَمَلًا مُتَقَبَّلًا',
    transliteration:
      'Allâhümme innî es’elüke ilmen nâfian ve rızkan tayyiben ve amelen mütekabbelâ.',
    translation:
      'Allah’ım! Senden faydalı ilim, helal ve temiz rızık ve katında makbul olacak salih amel istiyorum.',
    source: 'İbn Mâce, İkâme 32; Ahmed b. Hanbel (Ümmü Seleme rivayeti)',
    sourceKind: 'hadith',
    note: 'Peygamber Efendimiz’in (s.a.v.) her sabah namazından selam verdikten sonra okuduğu kapsamlı ilim ve rızık duasıdır.',
    repeatSuggestion: 'Her sabah namazı sonrası',
    categories: ['ilim-egitim', 'rizik-zenginlik', 'gunluk-hayat'],
    hacetTags: ['sınav', 'rızık', 'sabah'],
  },
  {
    id: 'hacet-sinav-5',
    title: 'Öğrendiğini Unutmama ve Faydalı İlim Duası',
    arabicText:
      'اللَّهُمَّ انْفَعْنِي بِمَا عَلَّمْتَنِي، وَعَلِّمْنِي مَا يَنْفَعُنِي، وَزِدْنِي عِلْمًا',
    transliteration:
      'Allâhümme’nfa‘nî bimâ allemtenî ve allimnî mâ yenfeunî ve zidnî ilmâ.',
    translation:
      'Allah’ım! Bana öğrettiğin ilimden beni faydalandır, bana fayda verecek olanı öğret ve ilmimi artır.',
    source: 'Tirmizî, Deavât 128; İbn Mâce, Mukaddime 23',
    sourceKind: 'hadith',
    note: 'Çalışılan derslerin akılda kalması, sınavda hatırlanması ve ilmin berekete dönüşmesi için okunan sahih duadır.',
    categories: ['ilim-egitim'],
    hacetTags: ['sınav'],
  },
  {
    id: 'hacet-sinav-6',
    title: 'Peygamberimizin İbn Abbas’a (r.a.) Yaptığı Anlayış ve Hikmet Duası',
    arabicText:
      'اللَّهُمَّ فَقِّهْنِي فِي الدِّينِ وَعَلِّمْنِي التَّأْوِيلَ',
    transliteration:
      'Allâhümme fakkıhnî fi’d-dîni ve allimni’t-te’vîl.',
    translation:
      'Allah’ım! Bana dinde derin kavrayış ver ve hakikatlerin inceliklerini, doğru yorumunu öğret.',
    source: 'Buhârî, Vudû 10; Ahmed b. Hanbel (İbn Abbas rivayeti)',
    sourceKind: 'hadith',
    note: 'Efendimiz’in (s.a.v.) İbn Abbas’ı bağrına basarak yaptığı meşhur kavrayış, zekâ ve ilim duasıdır.',
    categories: ['ilim-egitim'],
    hacetTags: ['sınav'],
  },
  {
    id: 'hacet-sinav-7',
    title: 'İmam-ı Âzam Ebû Hanîfe’nin Zihin Açıklığı ve Başarı Duası',
    arabicText:
      'اللَّهُمَّ أَخْرِجْنِي مِنْ ظُلُمَاتِ الْوَهْمِ، وَأَكْرِمْنِي بِنُورِ الْفَهْمِ، وَافْتَحْ عَلَيَّ أَبْوَابَ عِلْمِكَ وَحِكْمَتِكَ يَا أَرْحَمَ الرَّاحِمِينَ',
    transliteration:
      'Allâhümme ahricnî min zulümâti’l-vehm, ve ekrimnî bi-nûri’l-fehm, veftah aleyye ebvâbe ilmike ve hikmetike yâ Erhame’r-râhimîn.',
    translation:
      'Allah’ım! Beni kuruntu ve zihin bulanıklığı karanlıklarından çıkar, anlayış nuruyla şereflendir; bana ilim ve hikmet kapılarını aç, ey merhametlilerin en merhametlisi.',
    source: 'İslam Âlimleri İlim ve Hafıza Duaları (İmam-ı Âzam & İmam Şâfiî Geleneği)',
    sourceKind: 'sahaba',
    note: 'Asırlardır medrese ve ilim talebelerinin derse ve sınava başlarken okuduğu zihin berraklığı duasıdır.',
    categories: ['ilim-egitim'],
    hacetTags: ['sınav'],
  },

  // ======================== 5. YOLCULUK & SEFER SELAMETİ ========================
  {
    id: 'hacet-yolculuk-1',
    title: 'Araca Binerken ve Yolculuğa Çıkarken Sünnet Duası',
    arabicText:
      'سُبْحَانَ الَّذِي سَخَّرَ لَنَا هَٰذَا وَمَا كُنَّا لَهُ مُقْرِنِينَ وَإِنَّا إِلَىٰ رَبِّنَا لَمُنقَلِبُونَ • اللَّهُمَّ إِنَّا نَسْأَلُكَ فِي سَفَرِنَا هَٰذَا الْبِرَّ وَالتَّقْوَىٰ، وَمِنَ الْعَمَلِ مَا تَرْضَىٰ، اللَّهُمَّ هَوِّنْ عَلَيْنَا سَفَرَنَا هَٰذَا وَاطْوِ عَنَّا بُعْدَهُ',
    transliteration:
      'Sübhânellezî sehhara lenâ hâzâ ve mâ künnâ lehû mukrinîn, ve innâ ilâ Rabbinâ le-münkalibûn. Allâhümme innâ nes’elüke fî seferinâ hâze’l-birra ve’t-takvâ ve mine’l-ameli mâ terdâ. Allâhümme hevvin aleynâ seferanâ hâzâ vatvi annâ bu‘deh.',
    translation:
      'Bunu bizim hizmetimize veren Allah’ı tesbih ederiz; yoksa buna bizim gücümüz yetmezdi. Biz elbette Rabbimize döneceğiz. Allah’ım! Bu yolculuğumuzda senden iyilik, takva ve razı olacağın amel dileriz. Allah’ım! Bu yolculuğumuzu bize kolaylaştır ve uzaklığını kısalt.',
    source: 'Zuhruf 13–14 • Müslim, Hac 425; Ebû Dâvûd 2599',
    sourceKind: 'hadith',
    note: 'Peygamber Efendimiz’in (s.a.v.) yolculuğa çıkarken üç kez tekbir getirip okuduğu en kapsamlı sefer duasıdır.',
    categories: ['yolculuk'],
    hacetTags: ['yolculuk'],
  },
  {
    id: 'hacet-yolculuk-2',
    title: 'Evden Çıkarken Kaza ve Belalardan Koruyan Dua',
    arabicText:
      'بِسْمِ اللَّهِ تَوَكَّلْتُ عَلَى اللَّهِ، لَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللَّهِ',
    transliteration:
      'Bismillâhi tevekkeltü alallâh, lâ havle velâ kuvvete illâ billâh.',
    translation:
      'Allah’ın adıyla! Allah’a tevekkül ettim. Güç ve kuvvet yalnızca Allah’tandır.',
    source: 'Ebû Dâvûd, Edeb 103; Tirmizî, Deavât 34',
    sourceKind: 'hadith',
    note: 'Evden çıkarken bu duayı okuyana "Doğru yola iletildin, sana yetildi ve korundun" denildiği, şeytanın ondan uzaklaştığı müjdelenmiştir.',
    repeatSuggestion: 'Her evden çıkışta ve yola çıkarken',
    categories: ['yolculuk', 'korunma'],
    hacetTags: ['yolculuk', 'nazar'],
  },
  {
    id: 'hacet-yolculuk-3',
    title: 'Yolculukta Aileyi ve Geride Kalanları Allah’a Emanet Etme Duası',
    arabicText:
      'أَسْتَوْدِعُكُمُ اللَّهَ الَّذِي لَا تَضِيعُ وَدَائِعُهُ',
    transliteration:
      'Estevdiukümullâhellezî lâ tedîu vedâiuh.',
    translation:
      'Sizi, kendisine bırakılan emanetleri asla zayi etmeyen Allah’a emanet ediyorum.',
    source: 'İbn Mâce, Cihâd 24; Ahmed b. Hanbel (Ebû Hüreyre rivayeti)',
    sourceKind: 'hadith',
    note: 'Yola çıkarken eşimizi, çocuklarımızı ve evimizi Allah’ın korumasına emanet etmek için okunan sünnet duasıdır.',
    categories: ['yolculuk', 'aile'],
    hacetTags: ['yolculuk', 'aile'],
  },
  {
    id: 'hacet-yolculuk-4',
    title: 'Yolcuyu Uğurlarken Okunan Sünnet Duası',
    arabicText:
      'أَسْتَوْدِعُ اللَّهَ دِينَكَ وَأَمَانَتَكَ وَخَوَاتِيمَ عَمَلِكَ، زَوَّدَكَ اللَّهُ التَّقْوَىٰ وَغَفَرَ ذَنْبَكَ وَيَسَّرَ لَكَ الْخَيْرَ حَيْثُ مَا كُنْتَ',
    transliteration:
      'Estevdiullâhe dîneke ve emâneteke ve havâtîme amelik. Zevvedekallâhü’t-takvâ ve ğafera zenbeke ve yessera leke’l-hayra haysü mâ künt.',
    translation:
      'Dinini, emanetini ve işlerinin hayırlı sonunu Allah’a emanet ediyorum. Allah sana takva azığı versin, günahlarını bağışlasın ve nerede olursan ol hayrı sana kolaylaştırsın.',
    source: 'Tirmizî, Deavât 44; Ebû Dâvûd, Cihâd 74',
    sourceKind: 'hadith',
    note: 'Sevdiklerimizi yolculuğa uğurlarken okuyabileceğimiz en güzel Peygamber duasıdır.',
    categories: ['yolculuk', 'aile'],
    hacetTags: ['yolculuk', 'aile'],
  },
  {
    id: 'hacet-yolculuk-5',
    title: 'Yeni Bir Şehre veya Mola Yerine İnince Kur’an Duası (Mü’minûn 29)',
    arabicText:
      'رَّبِّ أَنزِلْنِي مُنزَلًا مُّبَارَكًا وَأَنتَ خَيْرُ الْمُنزِلِينَ',
    transliteration:
      'Rabbi enzilnî münzelen mübâraken ve ente hayru’l-münzilîn.',
    translation:
      'Rabbim! Beni bereketli ve hayırlı bir yere indir; sen konuklayanların en hayırlısısın.',
    source: 'Kur’an-ı Kerim • Mü’minûn Suresi, 29. Ayet (Hz. Nûh Duası)',
    sourceKind: 'quran',
    note: 'Yolculukta varılan şehre, yeni bir eve veya konaklanacak yere girerken okunan bereket ve selamet ayetidir.',
    categories: ['yolculuk'],
    hacetTags: ['yolculuk'],
  },
  {
    id: 'hacet-yolculuk-6',
    title: 'Yolculuktan Sağ Salim Dönünce Okunan Şükür Duası',
    arabicText:
      'آيِبُونَ تَائِبُونَ عَابِدُونَ لِرَبِّنَا حَامِدُونَ',
    transliteration:
      'Âyibûne, tâibûne, âbidûne, li-Rabbinâ hâmidûn.',
    translation:
      'Sağ salim dönüyoruz, tövbe ediyoruz, Rabbimize kulluk ediyor ve O’na hamd ediyoruz.',
    source: 'Buhârî, Cihâd 133; Müslim, Hac 428',
    sourceKind: 'hadith',
    note: 'Efendimiz (s.a.v.) her yolculuktan dönüşte bu zikir ve şükür cümlesini tekrar ederdi.',
    categories: ['yolculuk', 'sukur'],
    hacetTags: ['yolculuk', 'tövbe'],
  },
  {
    id: 'hacet-yolculuk-7',
    title: 'Hz. Ali’nin (r.a.) Araca Binerken Okuduğu Hamd ve Emniyet Duası',
    arabicText:
      'الْحَمْدُ لِلَّهِ الَّذِي هَدَانَا لِهَٰذَا، سُبْحَانَكَ إِنِّي ظَلَمْتُ نَفْسِي فَاغْفِرْ لِي فَإِنَّهُ لَا يَغْفِرُ الذُّنُوبَ إِلَّا أَنْتَ',
    transliteration:
      'Elhamdülillâhillezî hedânâ li-hâzâ. Sübhâneke innî zalemtü nefsî fağfir lî fe-innehû lâ yağfiru’z-zünûbe illâ ent.',
    translation:
      'Bizi buna kavuşturan Allah’a hamdolsun. Seni tesbih ederim Allah’ım! Ben nefsime zulmettim, beni bağışla; zira günahları ancak sen bağışlarsın.',
    source: 'Ebû Dâvûd, Cihâd 75; Tirmizî, Deavât 46 (Hz. Ali rivayeti)',
    sourceKind: 'hadith',
    note: 'Hz. Ali (r.a.) bineğine binince Besmele, üç Hamd, üç Tekbir ardından bu duayı okur ve bunu Peygamberimiz’den gördüğünü bildirirdi.',
    categories: ['yolculuk', 'tovbe-istigfar'],
    hacetTags: ['yolculuk', 'tövbe'],
  },

  // ======================== 6. SIKINTI, KEDER & FERAHLIK ========================
  {
    id: 'hacet-sikinti-1',
    title: 'Büyük Sıkıntı (Kerb) Anında Peygamberimizin Okuduğu Dua',
    arabicText:
      'لَا إِلَٰهَ إِلَّا اللَّهُ الْعَظِيمُ الْحَلِيمُ، لَا إِلَٰهَ إِلَّا اللَّهُ رَبُّ الْعَرْشِ الْعَظِيمِ، لَا إِلَٰهَ إِلَّا اللَّهُ رَبُّ السَّمَاوَاتِ وَرَبُّ الْأَرْضِ وَرَبُّ الْعَرْشِ الْكَرِيمِ',
    transliteration:
      'Lâ ilâhe illallâhü’l-Azîmü’l-Halîm, lâ ilâhe illallâhü Rabbü’l-arşi’l-azîm, lâ ilâhe illallâhü Rabbü’s-semâvâti ve Rabbü’l-ardı ve Rabbü’l-arşi’l-kerîm.',
    translation:
      'Azamet ve hilim sahibi Allah’tan başka ilah yoktur. Yüce Arş’ın Rabbi Allah’tan başka ilah yoktur. Göklerin Rabbi, yerin Rabbi ve kerîm Arş’ın Rabbi Allah’tan başka ilah yoktur.',
    source: 'Buhârî, Deavât 27; Müslim, Zikir 83 (İbn Abbas rivayeti)',
    sourceKind: 'hadith',
    note: 'Peygamber Efendimiz (s.a.v.) çok ağır bir keder ve bunalım anında bu tevhid ve ferahlık duasını okurdu.',
    categories: ['korku-endise'],
    hacetTags: ['sıkıntı'],
  },
  {
    id: 'hacet-sikinti-2',
    title: 'Gönül Darlığında Tevekkül ve Rahmet Duası',
    arabicText:
      'اللَّهُمَّ رَحْمَتَكَ أَرْجُو فَلَا تَكِلْنِي إِلَىٰ نَفْسِي طَرْفَةَ عَيْنٍ، وَأَصْلِحْ لِي شَأْنِي كُلَّهُ، لَا إِلَٰهَ إِلَّا أَنْتَ',
    transliteration:
      'Allâhümme rahmeteke ercû felâ tekilnî ilâ nefsî tarfete aynin, ve aslıh lî şe’nî küllehû, lâ ilâhe illâ ent.',
    translation:
      'Allah’ım! Yalnızca senin rahmetini umuyorum; göz açıp kapayıncaya kadar bile beni nefsimle baş başa bırakma, bütün işlerimi benim için düzelt. Senden başka ilah yoktur.',
    source: 'Ebû Dâvûd, Edeb 110; Ahmed b. Hanbel (Ebû Bekre rivayeti)',
    sourceKind: 'hadith',
    note: 'Bunalım, çaresizlik ve sıkıntı anında kalbi hafifleten en derin Peygamber dualarındandır.',
    categories: ['korku-endise'],
    hacetTags: ['sıkıntı'],
  },
  {
    id: 'hacet-sikinti-3',
    title: 'Zorluk ve Korku Anında Kur’an’ın Tevekkül Sığınağı (Âl-i İmrân 173)',
    arabicText:
      'حَسْبُنَا اللَّهُ وَنِعْمَ الْوَكِيلُ',
    transliteration:
      'Hasbünallâhü ve ni‘me’l-vekîl.',
    translation:
      'Allah bize yeter; O ne güzel vekildir!',
    source: 'Kur’an-ı Kerim • Âl-i İmrân 173; Buhârî, Tefsîr 3/13',
    sourceKind: 'quran',
    note: 'İbn Abbas (r.a.): "Bu sözü Hz. İbrahim ateşe atıldığında, Peygamberimiz de en çetin sıkıntı gününde söylemiştir."',
    categories: ['korku-endise', 'korunma'],
    hacetTags: ['sıkıntı'],
  },
  {
    id: 'hacet-sikinti-4',
    title: 'Hasan-ı Basrî Hazretlerinin Sıkıntı ve Keder Anında Yakarışı',
    arabicText:
      'يَا فَارِجَ الْهَمِّ وَيَا كَاشِفَ الْغَمِّ، فَرِّجْ هَمِّي وَيَسِّرْ أَمْرِي، وَارْحَمْ ضَعْفِي وَقِلَّةَ حِيلَتِي، وَارْزُقْنِي مِنْ حَيْثُ لَا أَحْتَسِبُ',
    transliteration:
      'Yâ Fârice’l-hemmi ve yâ Kâşife’l-ğamm! Ferric hemmî ve yessir emrî, verham da‘fî ve kıllete hîletî, verzuknî min haysü lâ ahtesib.',
    translation:
      'Ey kederleri açan ve gamları gideren Rabbim! Sıkıntımı gider, işimi kolaylaştır, zayıflığıma ve çaresizliğime merhamet eyle ve beni hiç ummadığım yerden rızıklandır.',
    source: 'Hasan-ı Basrî (rh.a.) • Tâbiîn ve İslam Büyükleri Duaları',
    sourceKind: 'sahaba',
    note: 'Çaresizlik ve maddi-manevi darlık anlarında İslam büyüklerinin dillerinden düşürmediği ferahlık duasıdır.',
    categories: ['korku-endise', 'rizik-zenginlik'],
    hacetTags: ['sıkıntı', 'rızık', 'borç'],
  },

  // ======================== 7. RIZIK & BEREKET ========================
  {
    id: 'hacet-rizik-1',
    title: 'Hz. Mûsâ’nın (a.s.) Hayır ve Rızık Kapısı Açan Duası (Kasas 24)',
    arabicText:
      'رَبِّ إِنِّي لِمَا أَنزَلْتَ إِلَيَّ مِنْ خَيْرٍ فَقِيرٌ',
    transliteration:
      'Rabbi innî limâ enzelte ileyye min hayrin fakîr.',
    translation:
      'Rabbim! Doğrusu bana indireceğin her türlü hayra ve rızka muhtacım.',
    source: 'Kur’an-ı Kerim • Kasas Suresi, 24. Ayet',
    sourceKind: 'quran',
    note: 'Hz. Mûsâ (a.s.) gurbette, işsiz ve kimsesiz kaldığında bu ayetle yakarmış; Allah Teâlâ ona hem hayırlı bir iş, hem helal rızık hem de mutlu bir yuva ihsan etmiştir.',
    categories: ['rizik-zenginlik', 'aile'],
    hacetTags: ['rızık', 'borç', 'aile'],
  },
  {
    id: 'hacet-rizik-2',
    title: 'Umulmadık Yerden Rızık ve Çıkış Yolu Ayeti (Talâk 2–3)',
    arabicText:
      'وَمَن يَتَّقِ اللَّهَ يَجْعَل لَّهُ مَخْرَجًا • وَيَرْزُقْهُ مِنْ حَيْثُ لَا يَحْتَسِبُ ۚ وَمَن يَتَوَكَّلْ عَلَى اللَّهِ فَهُوَ حَسْبُهُ',
    transliteration:
      'Ve men yettekıllâhe yec‘al lehû mahracâ. Ve yerzukhu min haysü lâ yahtesib. Ve men yetevekkel alallâhi fe-hüve hasbüh.',
    translation:
      'Kim Allah’a karşı gelmekten sakınırsa Allah ona bir çıkış yolu açar ve onu hiç ummadığı yerden rızıklandırır. Kim Allah’a tevekkül ederse Allah ona yeter.',
    source: 'Kur’an-ı Kerim • Talâk Suresi, 2–3. Ayetler',
    sourceKind: 'quran',
    note: 'Ebû Zer el-Gıfârî (r.a.), Efendimiz’in bu ayetler için "İnsanlar buna sımsıkı sarılsalardı onlara yeterdi" buyurduğunu nakleder.',
    categories: ['rizik-zenginlik', 'korku-endise'],
    hacetTags: ['rızık', 'borç', 'sıkıntı'],
  },
  {
    id: 'hacet-rizik-3',
    title: 'İbn Mes‘ûd’un (r.a.) Helal Rızık, İffet ve Gönül Zenginliği Duası',
    arabicText:
      'اللَّهُمَّ إِنِّي أَسْأَلُكَ الْهُدَىٰ وَالتُّقَىٰ وَالْعَفَافَ وَالْغِنَىٰ',
    transliteration:
      'Allâhümme innî es’elüke’l-hüdâ ve’t-tükâ ve’l-afâfe ve’l-ğınâ.',
    translation:
      'Allah’ım! Senden hidayet, takva, iffet ve kimseye muhtaç olmayacak gönül ve geçim zenginliği istiyorum.',
    source: 'Müslim, Zikir 72; Tirmizî, Deavât 72 (İbn Mes‘ûd rivayeti)',
    sourceKind: 'hadith',
    note: 'Peygamber Efendimiz’in (s.a.v.) İbn Mes‘ûd tarafından nakledilen, hem rızık hem ahlak bereketini toplayan özlü duasıdır.',
    categories: ['rizik-zenginlik'],
    hacetTags: ['rızık', 'borç'],
  },

  // ======================== 8. SABAH & AKŞAM BEREKETİ ========================
  {
    id: 'hacet-sabah-1',
    title: 'Sabah-Akşam İslam Fıtratı ve İhlas Duası',
    arabicText:
      'أَصْبَحْنَا عَلَىٰ فِطْرَةِ الْإِسْلَامِ وَعَلَىٰ كَلِمَةِ الْإِخْلَاصِ، وَعَلَىٰ دِينِ نَبِيِّنَا مُحَمَّدٍ صَلَّى اللَّهُ عَلَيْهِ وَسَلَّمَ، وَعَلَىٰ مِلَّةِ أَبِينَا إِبْرَاهِيمَ حَنِيفًا مُسْلِمًا وَمَا كَانَ مِنَ الْمُشْرِكِينَ',
    transliteration:
      'Asbahnâ alâ fıtrati’l-İslâmi ve alâ kelimeti’l-ihlâs, ve alâ dîni Nebiyyinâ Muhammedin sallallâhü aleyhi ve sellem, ve alâ milleti ebînâ İbrâhîme hanîfen müslimen ve mâ kâne mine’l-müşrikîn.',
    translation:
      'İslam fıtratı, ihlas kelimesi, Peygamberimiz Hz. Muhammed’in (s.a.v.) dini ve hanîf Müslüman olan atamız Hz. İbrahim’in milleti üzere sabaha ulaştık.',
    source: 'Ahmed b. Hanbel, Müsned; Nesâî, Amelü’l-Yevm',
    sourceKind: 'hadith',
    note: 'Her sabah güne iman tazeleyerek ve bereketle başlamak için okunan sünnet duasıdır.',
    repeatSuggestion: 'Her sabah 1 kez',
    categories: ['gunluk-hayat'],
    hacetTags: ['sabah'],
  },
  {
    id: 'hacet-sabah-2',
    title: 'Sabah-Akşam 7 Kez Okunan Tevekkül Ayeti (Tevbe 129)',
    arabicText:
      'حَسْبِيَ اللَّهُ لَا إِلَٰهَ إِلَّا هُوَ ۖ عَلَيْهِ تَوَكَّلْتُ ۖ وَهُوَ رَبُّ الْعَرْشِ الْعَظِيمِ',
    transliteration:
      'Hasbiyallâhü lâ ilâhe illâ hû, aleyhi tevekkeltü ve hüve Rabbü’l-arşi’l-azîm.',
    translation:
      'Allah bana yeter! O’ndan başka ilah yoktur. Ben yalnız O’na tevekkül ettim; O, yüce Arş’ın Rabbidir.',
    source: 'Tevbe Suresi, 129 • Ebû Dâvûd, Edeb 110 (Ebü’d-Derdâ rivayeti)',
    sourceKind: 'quran',
    note: 'Sabah ve akşam yedi kez okuyanın dünya ve ahirete dair kaygılarında Allah’ın ona kâfi geleceği bildirilmiştir.',
    repeatSuggestion: 'Sabah 7 kez, akşam 7 kez',
    categories: ['gunluk-hayat', 'korku-endise'],
    hacetTags: ['sabah', 'sıkıntı'],
  },
  {
    id: 'hacet-sabah-3',
    title: 'Günün Hayır ve Bereketini İsteme Sabah Duası',
    arabicText:
      'أَصْبَحْنَا وَأَصْبَحَ الْمُلْكُ لِلَّهِ وَالْحَمْدُ لِلَّهِ، رَبِّ أَسْأَلُكَ خَيْرَ مَا فِي هَٰذَا الْيَوْمِ وَخَيْرَ مَا بَعْدَهُ، وَأَعُوذُ بِكَ مِنْ شَرِّ مَا فِي هَٰذَا الْيَوْمِ وَشَرِّ مَا بَعْدَهُ',
    transliteration:
      'Asbahnâ ve asbaha’l-mülkü lillâhi ve’l-hamdü lillâh. Rabbi es’elüke hayra mâ fî hâze’l-yevmi ve hayra mâ ba‘deh, ve eûzü bike min şerri mâ fî hâze’l-yevmi ve şerri mâ ba‘deh.',
    translation:
      'Biz de mülk de Allah’a ait olarak sabaha ulaştık; hamd Allah’adır. Rabbim! Senden bu günün ve sonrasının hayrını dilerim; bu günün ve sonrasının şerrinden sana sığınırım.',
    source: 'Müslim, Zikir 74; Ebû Dâvûd, Edeb 110',
    sourceKind: 'hadith',
    note: 'Sabahları güne huzur, bereket ve muhafaza içinde başlamak için Peygamberimiz’in okuduğu sahih duadır.',
    categories: ['gunluk-hayat', 'korunma'],
    hacetTags: ['sabah', 'nazar'],
  },

  // ======================== 9. AİLE, EŞ, EVLAT & ANNE-BABA ========================
  {
    id: 'hacet-aile-1',
    title: 'Anne ve Baba İçin Kur’an’ın Merhamet Duası (İsrâ 24)',
    arabicText:
      'رَّبِّ ارْحَمْهُمَا كَمَا رَبَّيَانِي صَغِيرًا',
    transliteration:
      'Rabbirhamhümâ kemâ rabbeyânî sağîrâ.',
    translation:
      'Rabbim! Küçüklüğümde onlar beni nasıl şefkatle büyütüp yetiştirdilerse, sen de onlara öyle merhamet eyle.',
    source: 'Kur’an-ı Kerim • İsrâ Suresi, 24. Ayet',
    sourceKind: 'quran',
    note: 'Hayattaki veya ahirete irtihal etmiş anne ve babamız için her gün okunması gereken en mübarek Kur’an duasıdır.',
    categories: ['aile'],
    hacetTags: ['aile'],
  },
  {
    id: 'hacet-aile-2',
    title: 'Hz. Zekeriyyâ’nın (a.s.) Hayırlı Evlat ve Salih Nesil Duası (Âl-i İmrân 38)',
    arabicText:
      'رَبِّ هَبْ لِي مِن لَّدُنكَ ذُرِّيَّةً طَيِّبَةً ۖ إِنَّكَ سَمِيعُ الدُّعَاءِ',
    transliteration:
      'Rabbi heb lî min ledünke zürriyyeten tayyibeh, inneke Semîu’d-duâ.',
    translation:
      'Rabbim! Bana kendi katından tertemiz, hayırlı bir nesil bağışla. Şüphesiz sen duaları hakkıyla işitensin.',
    source: 'Kur’an-ı Kerim • Âl-i İmrân Suresi, 38. Ayet',
    sourceKind: 'quran',
    note: 'Hayırlı evlat isteyenlerin ve evlatlarının salih, ahlaklı yetişmesi için dua eden anne-babaların Kur’an duasıdır.',
    categories: ['aile'],
    hacetTags: ['aile'],
  },
  {
    id: 'hacet-aile-3',
    title: 'Yeni Evlenenlere ve Yuva Huzuru İçin Peygamberimizin Duası',
    arabicText:
      'بَارَكَ اللَّهُ لَكَ وَبَارَكَ عَلَيْكَ وَجَمَعَ بَيْنَكُمَا فِي خَيْرٍ',
    transliteration:
      'Bârekallâhü leke ve bâreke aleyke ve cemea beynekümâ fî hayr.',
    translation:
      'Allah bu yuvanı sana mübarek kılsın, üzerine bereket yağdırsın ve ikinizi her daim hayır ve muhabbet üzere bir arada tutsun.',
    source: 'Ebû Dâvûd, Nikâh 36; Tirmizî, Nikâh 7',
    sourceKind: 'hadith',
    note: 'Aile içinde sevgi, dirlik, bereket ve muhabbetin daim olması için okunan sahih sünnet duasıdır.',
    categories: ['aile'],
    hacetTags: ['aile'],
  },
  {
    id: 'hacet-aile-4',
    title: 'Hz. Ömer’in (r.a.) Ailede Huzur ve Salih Nesil Duası',
    arabicText:
      'اللَّهُمَّ أَصْلِحْ لِي أَهْلِي وَذُرِّيَّتِي، وَأَلِّفْ بَيْنَ قُلُوبِنَا، وَاجْعَلْ بَيْتَنَا بَيْتَ طَاعَةٍ وَسَكِينَةٍ وَبَرَكَةٍ',
    transliteration:
      'Allâhümme aslıh lî ehlî ve zürriyyetî, ve ellif beyne kulûbinâ, vec‘al beytenâ beyte tâatin ve sekînetin ve berekeh.',
    translation:
      'Allah’ım! Ailemi ve neslimi ıslah eyle, kalplerimizi birbirine ısındır; evimizi itaat, huzur ve bereket yuvası kıl.',
    source: 'Sahabe-i Kiram Aile Duaları Geleneği',
    sourceKind: 'sahaba',
    note: 'Eşler ve çocuklar arasında sevgi, anlayış ve hane huzuru için yapılan samimi yakarıştır.',
    categories: ['aile'],
    hacetTags: ['aile'],
  },

  // ======================== 10. TÖVBE, İSTİĞFAR & MAĞFİRET ========================
  {
    id: 'hacet-tovbe-1',
    title: 'Hz. Ebû Bekir’e (r.a.) Öğretilen Namaz İçi Tevbe ve Mağfiret Duası',
    arabicText:
      'اللَّهُمَّ إِنِّي ظَلَمْتُ نَفْسِي ظُلْمًا كَثِيرًا وَلَا يَغْفِرُ الذُّنُوبَ إِلَّا أَنْتَ، فَاغْفِرْ لِي مَغْفِرَةً مِنْ عِنْدِكَ وَارْحَمْنِي إِنَّكَ أَنْتَ الْغَفُورُ الرَّحِيمُ',
    transliteration:
      'Allâhümme innî zalemtü nefsî zulmen kesîrâ, velâ yağfiru’z-zünûbe illâ ent. Fağfir lî mağfiraten min indike verhamnî, inneke ente’l-Ğafûru’r-Rahîm.',
    translation:
      'Allah’ım! Ben nefsime çokça zulmettim. Günahları ise ancak sen bağışlarsın. Beni katından büyük bir mağfiretle bağışla ve bana merhamet eyle; şüphesiz sen çok bağışlayan ve çok merhamet edensin.',
    source: 'Buhârî, Ezân 149; Müslim, Zikir 48 (Hz. Ebû Bekir rivayeti)',
    sourceKind: 'hadith',
    note: 'Hz. Ebû Bekir (r.a.) "Ya Resûlallah, bana namazımda okuyacağım bir dua öğret" deyince Efendimiz (s.a.v.) bu eşsiz tövbe duasını öğretmiştir.',
    categories: ['tovbe-istigfar', 'iman'],
    hacetTags: ['tövbe'],
  },
  {
    id: 'hacet-tovbe-2',
    title: 'Bütün Günahların Affı İçin Kısa ve Güçlü İstiğfar Duası',
    arabicText:
      'أَسْتَغْفِرُ اللَّهَ الْعَظِيمَ الَّذِي لَا إِلَٰهَ إِلَّا هُوَ الْحَيَّ الْقَيُّومَ وَأَتُوبُ إِلَيْهِ',
    transliteration:
      'Estağfirullâhe’l-Azîm ellezî lâ ilâhe illâ hüve’l-Hayye’l-Kayyûme ve etûbü ileyh.',
    translation:
      'Kendisinden başka ilah bulunmayan, Diri ve her şeyi ayakta tutan yüce Allah’tan bağışlanma diler ve O’na tövbe ederim.',
    source: 'Ebû Dâvûd, Vitir 26; Tirmizî, Deavât 118',
    sourceKind: 'hadith',
    note: 'Peygamber Efendimiz (s.a.v.) bu istiğfara gönülden devam eden kulun büyük günahlarının dahi bağışlanacağını müjdelemiştir.',
    repeatSuggestion: 'Günde 3 kez veya sabah-akşam',
    categories: ['tovbe-istigfar'],
    hacetTags: ['tövbe'],
  },
  {
    id: 'hacet-tovbe-3',
    title: 'Hz. Âdem ve Hz. Havvâ’nın Kur’an’daki Tövbe Duası (A‘râf 23)',
    arabicText:
      'رَبَّنَا ظَلَمْنَا أَنفُسَنَا وَإِن لَّمْ تَغْفِرْ لَنَا وَتَرْحَمْنَا لَنَكُونَنَّ مِنَ الْخَاسِرِينَ',
    transliteration:
      'Rabbenâ zalemnâ enfüsenâ ve in lem tağfir lenâ ve terhamnâ le-nekûnenne mine’l-hâsirîn.',
    translation:
      'Rabbimiz! Biz kendimize zulmettik. Eğer bizi bağışlamaz ve bize merhamet etmezsen, şüphesiz ziyana uğrayanlardan oluruz.',
    source: 'Kur’an-ı Kerim • A‘râf Suresi, 23. Ayet',
    sourceKind: 'quran',
    note: 'İnsanlığın ilk tövbesi olan bu mübarek ayet, samimi pişmanlık ve affedilme niyazının temelidir.',
    categories: ['tovbe-istigfar'],
    hacetTags: ['tövbe'],
  },
  {
    id: 'hacet-tovbe-4',
    title: 'Kadir Gecesi ve Her Gece Okunan Af Duası (Hz. Âişe Rivayeti)',
    arabicText:
      'اللَّهُمَّ إِنَّكَ عَفُوٌّ كَرِيمٌ تُحِبُّ الْعَفْوَ فَاعْفُ عَنِّي',
    transliteration:
      'Allâhümme inneke Afüvvün Kerîmün tuhibbu’l-afve fa‘fü annî.',
    translation:
      'Allah’ım! Şüphesiz sen çok affedicisin, ikramı bol olansın, affetmeyi seversin; beni de affeyle.',
    source: 'Tirmizî, Deavât 84; İbn Mâce, Dua 5 (Hz. Âişe rivayeti)',
    sourceKind: 'hadith',
    note: 'Hz. Âişe’nin (r.anhâ) Kadir Gecesi’ne denk gelirsem ne dua edeyim sorusuna Efendimiz’in öğrettiği en sevgili af duasıdır.',
    categories: ['tovbe-istigfar', 'gunluk-hayat'],
    hacetTags: ['tövbe'],
  },
  {
    id: 'hacet-tovbe-5',
    title: 'Süfyân-ı Sevrî ve İslam Büyüklerinin Gece Mağfiret Yakarışı',
    arabicText:
      'اللَّهُمَّ اغْفِرْ لِي ذَنْبِي كُلَّهُ، دِقَّهُ وَجِلَّهُ، وَأَوَّلَهُ وَآخِرَهُ، وَعَلَانِيَتَهُ وَسِرَّهُ، وَتُبْ عَلَيَّ تَوْبَةً نَصُوحًا',
    transliteration:
      'Allâhümmağfir lî zenbî küllehû, dikkahû ve cillehû, ve evvelehû ve âhirahû, ve alâniyyetehû ve sirrahû, ve tüb aleyye tevbeten nasûhâ.',
    translation:
      'Allah’ım! Küçüğünü büyüğünü, öncesini sonrasını, açığını gizlisini bütün günahlarımı bağışla ve bana dönüşü olmayan samimi bir nasuh tövbesi nasip eyle.',
    source: 'Müslim, Salât 216 & İslam Büyüklerinin Gece İstiğfarı',
    sourceKind: 'hadith',
    note: 'Secdelerde ve teheccüd vakitlerinde okunan en kapsamlı mağfiret ve arınma duasıdır.',
    categories: ['tovbe-istigfar', 'gunluk-hayat'],
    hacetTags: ['tövbe'],
  },
];
