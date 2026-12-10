export interface SacredDay {
  id: string;
  name: Record<string, string>;
  date: string;
  hijriDate: string;
  category: 'month' | 'night' | 'bayram' | 'day';
  description: Record<string, string>;
  recommendedDua: Record<string, string>;
}

export const sacredDays: SacredDay[] = [
  {
    id: 'uc-aylar-2026',
    name: { tr: 'Üç Aylar Başlangıcı (Recep 1448)', en: 'Beginning of Three Sacred Months (Rajab 1448)', ar: 'بداية الأشهر الحرم ١٤٤٨' },
    date: '2026-12-10',
    hijriDate: '1 Recep 1448',
    category: 'month',
    description: {
      tr: 'Manevi iklimin, huzur ve bereket mevsimi olan Üç Ayların (Recep, Şaban, Ramazan) başlangıcı.',
      en: 'The beginning of the blessed Three Months (Rajab, Sha\'ban, Ramadan).'
    },
    recommendedDua: {
      tr: 'Allah\'ım! Recep ve Şaban\'ı bize mübarek kıl ve bizi Ramazan\'a ulaştır.',
      en: 'O Allah, bless us in Rajab and Sha\'ban and let us reach Ramadan.'
    }
  },
  {
    id: 'regaip-2026',
    name: { tr: 'Regaip Kandili (2026)', en: 'Regaib Kandili (2026)', ar: 'ليلة الرغائب' },
    date: '2026-12-10',
    hijriDate: 'Recep Ayının İlk Perşembe Gecesi (1448)',
    category: 'night',
    description: {
      tr: 'Rahmet ve mağfiret kapılarının aralandığı, manevi iklimin müjdecisi mübarek gece.',
      en: 'The blessed night marking the beginning of spiritual aspirations.'
    },
    recommendedDua: {
      tr: 'Allah\'ım! Dualarımızı kabul eyle, bizi rahmetinden mahrum bırakma.',
      en: 'O Allah, accept our supplications and envelop us in Your mercy.'
    }
  },
  {
    id: 'uc-aylar',
    name: { tr: 'Üç Aylar Başlangıcı (Recep)', en: 'Beginning of Three Sacred Months (Rajab)', ar: 'بداية الأشهر الحرم' },
    date: '2027-01-07',
    hijriDate: '1 Recep 1448',
    category: 'month',
    description: {
      tr: 'Manevi iklimin, huzur ve bereket mevsimi olan Üç Ayların (Recep, Şaban, Ramazan) başlangıcı.',
      en: 'The beginning of the blessed Three Months (Rajab, Sha\'ban, Ramadan).'
    },
    recommendedDua: {
      tr: 'Allah\'ım! Recep ve Şaban\'ı bize mübarek kıl ve bizi Ramazan\'a ulaştır.',
      en: 'O Allah, bless us in Rajab and Sha\'ban and let us reach Ramadan.'
    }
  },
  {
    id: 'regaip',
    name: { tr: 'Regaip Kandili', en: 'Regaib Kandili (Night of Wishes)', ar: 'ليلة الرغائب' },
    date: '2027-01-07',
    hijriDate: 'Recep Ayının İlk Perşembe Gecesi',
    category: 'night',
    description: {
      tr: 'Rahmet ve mağfiret kapılarının aralandığı, manevi iklimin müjdecisi mübarek gece.',
      en: 'The blessed night marking the beginning of spiritual aspirations.'
    },
    recommendedDua: {
      tr: 'Allah\'ım! Dualarımızı kabul eyle, bizi rahmetinden mahrum bırakma.',
      en: 'O Allah, accept our supplications and envelop us in Your mercy.'
    }
  },
  {
    id: 'mirac',
    name: { tr: 'Miraç Kandili', en: 'Miraj Kandili (Night of Ascension)', ar: 'ليلة الإسراء والمعراج' },
    date: '2027-02-17',
    hijriDate: '27 Recep 1448',
    category: 'night',
    description: {
      tr: 'Peygamber Efendimizin Yüce Makama yükseldiği, namazın müminlere armağan edildiği gece.',
      en: 'The night of the Prophet\'s ascension to the heavens and the gift of daily prayer.'
    },
    recommendedDua: {
      tr: 'Rabbimiz! Bize dünyada ve ahirette iyilik ver, namazı hayatımızın merkez kıl.',
      en: 'Our Lord, grant us goodness in this world and the hereafter.'
    }
  },
  {
    id: 'berat',
    name: { tr: 'Berat Kandili', en: 'Barat Kandili (Night of Emancipation)', ar: 'ليلة البراءة' },
    date: '2027-03-07',
    hijriDate: '15 Şaban 1448',
    category: 'night',
    description: {
      tr: 'Kulların af ve bağışlanma beratını aldığı, yıllık kaderlerin takdir edildiği müstesna gece.',
      en: 'The night of forgiveness, emancipation, and divine decrees.'
    },
    recommendedDua: {
      tr: 'Allah\'ım! Azabından affına, gazabından rızana sığınırım.',
      en: 'O Allah, I seek refuge in Your forgiveness from Your punishment.'
    }
  },
  {
    id: 'ramazan-start',
    name: { tr: 'Ramazan-ı Şerif Başlangıcı', en: 'First Day of Ramadan', ar: 'بداية شهر رمضان' },
    date: '2027-03-10',
    hijriDate: '1 Ramazan 1448',
    category: 'month',
    description: {
      tr: 'On bir ayın sultanı, Kur\'an ayı ve Oruç ibadetinin farz kılındığı mübarek ay.',
      en: 'The holy month of fasting, patience, and revelation of the Quran.'
    },
    recommendedDua: {
      tr: 'Allah\'ım! Bu ayı üzerimize huzur, imanın muhafazası ve sıhhatle tamamlamayı nasip eyle.',
      en: 'O Allah, let us complete this month with peace, faith, and good health.'
    }
  },
  {
    id: 'kadir',
    name: { tr: 'Kadir Gecesi', en: 'Laylat al-Qadr (Night of Power)', ar: 'ليلة القدر' },
    date: '2027-04-05',
    hijriDate: '27 Ramazan 1448',
    category: 'night',
    description: {
      tr: 'Bin aydan daha hayırlı olan, Kur\'an-ı Kerim\'in inzal buyurulduğu muazzam gece.',
      en: 'The night better than a thousand months.'
    },
    recommendedDua: {
      tr: 'Allah\'ım! Sen affedicisin, affetmeyi seversin, beni de affet.',
      en: 'O Allah, You are forgiving and love forgiveness, so forgive me.'
    }
  },
  {
    id: 'arife-ramazan',
    name: { tr: 'Ramazan Bayramı Arefe Günü', en: 'Ramadan Eid Eve (Arafah of Eid)', ar: 'وقفة عيد الفطر' },
    date: '2027-04-08',
    hijriDate: '29 Ramazan 1448',
    category: 'day',
    description: {
      tr: 'Ramazan ayının son günü, bayramın müjdecisi ve duaların makbul olduğu arife günü.',
      en: 'The final day of Ramadan and eve of celebration.'
    },
    recommendedDua: {
      tr: 'Rabbimiz! Tuttuğumuz oruçları ve ibadetleri katında kabul buyur.',
      en: 'Our Lord, accept our fasting and prayers in Your divine presence.'
    }
  },
  {
    id: 'bayram-ramazan',
    name: { tr: 'Ramazan Bayramı (1. Gün)', en: 'Eid al-Fitr (Day 1)', ar: 'عيد الفطر المبارك' },
    date: '2027-04-09',
    hijriDate: '1 Şevval 1448',
    category: 'bayram',
    description: {
      tr: 'Müminlerin kardeşlik, neşe ve şükürle idrak ettiği Ramazan Bayramı.',
      en: 'The festival of breaking the fast, marked by joy and gratitude.'
    },
    recommendedDua: {
      tr: 'Allah\'ım! Bu bayramı İslam âleminin birlik ve huzuruna vesile eyle.',
      en: 'O Allah, make this Eid a means of unity and peace for the Islamic world.'
    }
  },
  {
    id: 'kurban-arife',
    name: { tr: 'Kurban Bayramı Arefe Günü', en: 'Day of Arafah / Eid al-Adha Eve', ar: 'يوم عرفة' },
    date: '2027-06-15',
    hijriDate: '9 Zilhicce 1448',
    category: 'day',
    description: {
      tr: 'Hacılar Vakfe durduğu, duaların en çok kabul olduğu mübarek Arefe günü.',
      en: 'The blessed Day of Arafah when pilgrims gather at Mount Arafat.'
    },
    recommendedDua: {
      tr: 'Allah\'ım! Bu mübarek günde günahlarımızı bağışla ve dualarımızı geri çevirme.',
      en: 'O Allah, forgive our sins on this blessed day and answer our prayers.'
    }
  },
  {
    id: 'bayram-kurban',
    name: { tr: 'Kurban Bayramı (1. Gün)', en: 'Eid al-Adha (Day 1)', ar: 'عيد الأضحى المبارك' },
    date: '2027-06-16',
    hijriDate: '10 Zilhicce 1448',
    category: 'bayram',
    description: {
      tr: 'Hz. İbrahim\'in sadakatinin hatırası, kurban ibadeti ve bayram coşkusu.',
      en: 'The Feast of Sacrifice commemorating Prophet Ibrahim\'s devotion.'
    },
    recommendedDua: {
      tr: 'Allah\'ım! Kestiğimiz kurbanları ve yaptığımız ibadetleri katında kabul eyle.',
      en: 'O Allah, accept our sacrifices and acts of worship.'
    }
  },
  {
    id: 'hicri-yilbasi',
    name: { tr: 'Hicri Yılbaşı', en: 'Islamic New Year (Muharram)', ar: 'رأس السنة الهجرية' },
    date: '2027-07-07',
    hijriDate: '1 Muharrem 1449',
    category: 'day',
    description: {
      tr: 'Hicretin hatırasıyla idrak edilen yeni Hicri yılın başlangıcı.',
      en: 'The beginning of the new Hijri calendar year.'
    },
    recommendedDua: {
      tr: 'Allah\'ım! Bu yeni yılımızı İslam ve inananlar için hayırlı ve bereketli eyle.',
      en: 'O Allah, make this new year auspicious and blessed for Islam and believers.'
    }
  },
  {
    id: 'asure',
    name: { tr: 'Aşure Günü', en: 'Day of Ashura', ar: 'يوم عاشوراء' },
    date: '2027-07-16',
    hijriDate: '10 Muharrem 1449',
    category: 'day',
    description: {
      tr: 'Pek çok tarihi mucizenin gerçekleştiği, bereket ve paylaşma günü olan Aşure.',
      en: 'The 10th of Muharram, a day of historic divine miracles and charity.'
    },
    recommendedDua: {
      tr: 'Allah\'ım! Bize bu günün bereketinden, ikramından ve rızasından nasip eyle.',
      en: 'O Allah, grant us the blessings and divine grace of this day.'
    }
  },
  {
    id: 'mevlid',
    name: { tr: 'Mevlid Kandili', en: 'Mawlid al-Nabi (Prophet\'s Birthday)', ar: 'المولد النبوي الشريف' },
    date: '2027-09-15',
    hijriDate: '12 Rebiülevvel 1449',
    category: 'night',
    description: {
      tr: 'Âlemlere rahmet olarak gönderilen Peygamber Efendimiz Hz. Muhammed\'in (s.a.v.) dünyaya teşrif ettiği mübarek gece.',
      en: 'The blessed birth anniversary of Prophet Muhammad (peace be upon him).'
    },
    recommendedDua: {
      tr: 'Allah\'ım! Efendimize olan sevgimizi artır ve bizi onun sünnetinden ayırma.',
      en: 'O Allah, increase our love for the Prophet and keep us steadfast upon his Sunnah.'
    }
  },
  {
    id: 'ramazan-start-2028',
    name: { tr: 'Ramazan-ı Şerif Başlangıcı (2028)', en: 'First Day of Ramadan (2028)', ar: 'بداية شهر رمضان ١٤٤٩' },
    date: '2028-01-28',
    hijriDate: '1 Ramazan 1449',
    category: 'month',
    description: {
      tr: 'On bir ayın sultanı, Kur\'an ayı ve oruç ibadetinin farz kılındığı mübarek ay.',
      en: 'The holy month of fasting, patience, and revelation of the Quran.'
    },
    recommendedDua: {
      tr: 'Allah\'ım! Bu ayı üzerimize huzur, imanın muhafazası ve sıhhatle tamamlamayı nasip eyle.',
      en: 'O Allah, let us complete this month with peace, faith, and good health.'
    }
  },
  {
    id: 'kadir-2028',
    name: { tr: 'Kadir Gecesi (2028)', en: 'Laylat al-Qadr (2028)', ar: 'ليلة القدر ١٤٤٩' },
    date: '2028-02-23',
    hijriDate: '27 Ramazan 1449',
    category: 'night',
    description: {
      tr: 'Bin aydan daha hayırlı olan, Kur\'an-ı Kerim\'in inzal buyurulduğu muazzam gece.',
      en: 'The night better than a thousand months.'
    },
    recommendedDua: {
      tr: 'Allah\'ım! Sen affedicisin, affetmeyi seversin, beni de affet.',
      en: 'O Allah, You are forgiving and love forgiveness, so forgive me.'
    }
  },
  {
    id: 'bayram-ramazan-2028',
    name: { tr: 'Ramazan Bayramı (2028 — 1. Gün)', en: 'Eid al-Fitr (2028 — Day 1)', ar: 'عيد الفطر المبارك ١٤٤٩' },
    date: '2028-02-27',
    hijriDate: '1 Şevval 1449',
    category: 'bayram',
    description: {
      tr: 'Müminlerin kardeşlik, neşe ve şükürle idrak ettiği Ramazan Bayramı.',
      en: 'The festival of breaking the fast, marked by joy and gratitude.'
    },
    recommendedDua: {
      tr: 'Allah\'ım! Bu bayramı İslam âleminin birlik ve huzuruna vesile eyle.',
      en: 'O Allah, make this Eid a means of unity and peace for the Islamic world.'
    }
  },
  {
    id: 'bayram-kurban-2028',
    name: { tr: 'Kurban Bayramı (2028 — 1. Gün)', en: 'Eid al-Adha (2028 — Day 1)', ar: 'عيد الأضحى المبارك ١٤٤٩' },
    date: '2028-05-05',
    hijriDate: '10 Zilhicce 1449',
    category: 'bayram',
    description: {
      tr: 'Hz. İbrahim\'in sadakatinin hatırası, kurban ibadeti ve bayram coşkusu.',
      en: 'The Feast of Sacrifice commemorating Prophet Ibrahim\'s devotion.'
    },
    recommendedDua: {
      tr: 'Allah\'ım! Kestiğimiz kurbanları ve yaptığımız ibadetleri katında kabul eyle.',
      en: 'O Allah, accept our sacrifices and acts of worship.'
    }
  },
  {
    id: 'hicri-yilbasi-2028',
    name: { tr: 'Hicri Yılbaşı (1450)', en: 'Islamic New Year (1450 AH)', ar: 'رأس السنة الهجرية ١٤٥٠' },
    date: '2028-05-25',
    hijriDate: '1 Muharrem 1450',
    category: 'day',
    description: {
      tr: 'Hicretin hatırasıyla idrak edilen 1450 Hicri yılının başlangıcı.',
      en: 'The beginning of the 1450 Hijri calendar year.'
    },
    recommendedDua: {
      tr: 'Allah\'ım! Bu yeni yılımızı İslam ve inananlar için hayırlı ve bereketli eyle.',
      en: 'O Allah, make this new year auspicious and blessed for Islam and believers.'
    }
  },
  {
    id: 'mevlid-2028',
    name: { tr: 'Mevlid Kandili (2028)', en: 'Mawlid al-Nabi (2028)', ar: 'المولد النبوي الشريف ١٤٥٠' },
    date: '2028-08-03',
    hijriDate: '12 Rebiülevvel 1450',
    category: 'night',
    description: {
      tr: 'Âlemlere rahmet olarak gönderilen Peygamber Efendimiz Hz. Muhammed\'in (s.a.v.) dünyaya teşrif ettiği mübarek gece.',
      en: 'The blessed birth anniversary of Prophet Muhammad (peace be upon him).'
    },
    recommendedDua: {
      tr: 'Allah\'ım! Efendimize olan sevgimizi artır ve bizi onun sünnetinden ayırma.',
      en: 'O Allah, increase our love for the Prophet and keep us steadfast upon his Sunnah.'
    }
  }
];
