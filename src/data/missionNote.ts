import { LanguageCode } from './translations';

export interface MissionNoteCopy {
  badge: string;
  title: string;
  body: string;
  compactText: string;
  shareBtn: string;
  reviewBtn: string;
  collapseBtn: string;
  expandBtn: string;
  reviewThanks: string;
}

export const MISSION_NOTES: Record<LanguageCode, MissionNoteCopy> = {
  tr: {
    badge: '%100 Ücretsiz • Reklamsız • Allah Rızası İçin',
    title: 'Gönülden Bir Not — Tek Gayemiz Allah’ın Rızası',
    body: 'Bu program tamamıyla ücretsizdir ve hiçbir reklam içermez. Tek amacımız, ibadetlerinize ve dualarınıza vesile olarak Allah’ın rızasını kazanmak ve hayır dualarınızda yer almaktır. Beğendiyseniz lütfen güzel bir yorum bırakın ve sevdiklerinizle paylaşarak bu hayra ortak olun.',
    compactText: '%100 Ücretsiz & Reklamsız • Tek gayemiz Allah’ın rızası. Lütfen güzel yorum yapın ve paylaşın.',
    shareBtn: 'Sevdiklerinle Paylaş',
    reviewBtn: 'Güzel Yorum Yap',
    collapseBtn: 'Küçült',
    expandBtn: 'Notu Aç',
    reviewThanks:
      'Gönülden teşekkürler, Allah razı olsun 🤲 Sevdiklerinizle paylaşarak daha fazla kardeşimize ulaşmasına vesile olabilirsiniz.',
  },
  en: {
    badge: '100% Free • Ad-Free • For the Sake of Allah',
    title: 'A Note from the Heart — Seeking Only the Pleasure of Allah',
    body: 'This application is completely free and 100% ad-free. Our sole purpose is to seek the pleasure of Allah by serving your daily worship and to be remembered in your sincere prayers. If it brings you peace and benefit, please leave a kind review and share it with your loved ones.',
    compactText: '100% Free & Ad-Free • Built solely for the sake of Allah. Please leave a kind review & share.',
    shareBtn: 'Share with Loved Ones',
    reviewBtn: 'Leave a Kind Review',
    collapseBtn: 'Minimize',
    expandBtn: 'Read Note',
    reviewThanks:
      'May Allah reward you abundantly 🤲 Sharing this app with family and friends helps spread the khayr (goodness) even further.',
  },
  ar: {
    badge: 'مجاني ١٠٠٪ • بلا إعلانات • لوجه الله تعالى',
    title: 'رسالة من القلب — غايتنا الوحيدة مرضاة الله تعالى',
    body: 'هذا البرنامج مجاني بالكامل وخالٍ تماماً من أي إعلانات. هدفنا الوحيد هو ابتغاء مرضاة الله تعالى وأن يكون عوناً لكم في عبادتكم وصدقةً جاريةً نرجو بها صالح دعائكم. إن نال إعجابكم، فضلاً اتركوا تعليقاً جميلاً وشاركوه مع أحبّتكم ليعمّ الأجر والخير.',
    compactText: 'مجاني ١٠٠٪ وبلا إعلانات • لوجه الله تعالى. فضلاً اتركوا تعليقاً جميلاً وشاركوه.',
    shareBtn: 'شارك مع أحبّتك',
    reviewBtn: 'اترك تعليقاً جميلاً',
    collapseBtn: 'تصغير',
    expandBtn: 'قراءة الرسالة',
    reviewThanks:
      'جزاكم الله خيراً وبارك فيكم 🤲 بمشاركتكم للبرنامج مع الأهل والأحبة تساهمون في نشر الخير والأجر.',
  },
  ku: {
    badge: '%100 Belaş • Bê Reklam • Ji Bo Rizayê Xwedê',
    title: 'Gotinek ji Dil — Armanca Me Tenê Rizayê Xwedê ye',
    body: 'Ev bername bi temamî belaş e û tu reklam tê de tune ye. Armanca me ya tenê ew e ku bi alîkariya îbadet û duayên we rizayê Xwedê qezenc bikin û di duayên we yên xêrê de cih bigirin. Heke we jê hez kir, ji kerema xwe şîroveyeke xweş binivîsin û bi hezkiriyên xwe re parve bikin.',
    compactText: '%100 Belaş & Bê Reklam • Tenê ji bo rizayê Xwedê. Ji kerema xwe şîrove bikin û parve bikin.',
    shareBtn: 'Bi Hezkiriyan re Parve Bike',
    reviewBtn: 'Şîroveyeke Xweş Binivîse',
    collapseBtn: 'Biçûk Bike',
    expandBtn: 'Veke',
    reviewThanks:
      'Xwedê ji we razî be 🤲 Bi parvekirina vê bernameyê hûn jî dibin şirîkê vê xêrê.',
  },
  de: {
    badge: '100 % Kostenlos • Werbefrei • Für Allahs Wohlgefallen',
    title: 'Eine Nachricht von Herzen — Unser einziges Ziel ist Allahs Wohlgefallen',
    body: 'Dieses Programm ist vollkommen kostenlos und komplett werbefrei. Unser einziges Ziel ist es, das Wohlgefallen Allahs zu erlangen und in Ihren aufrichtigen Gebeten erwähnt zu werden. Wenn Ihnen die App gefällt, hinterlassen Sie bitte eine freundliche Bewertung und teilen Sie sie mit Ihren Liebsten.',
    compactText: '100 % Kostenlos & Werbefrei • Allein für Allahs Wohlgefallen. Bitte bewerten & teilen.',
    shareBtn: 'Mit Liebsten teilen',
    reviewBtn: 'Freundlich bewerten',
    collapseBtn: 'Verkleinern',
    expandBtn: 'Öffnen',
    reviewThanks:
      'Möge Allah Sie reichlich belohnen 🤲 Durch das Teilen mit Familie und Freunden verbreiten Sie dieses Gute weiter.',
  },
  fr: {
    badge: '100 % Gratuit • Sans Publicité • Pour la Satisfaction d’Allah',
    title: 'Un mot du cœur — Notre seul but est la satisfaction d’Allah',
    body: 'Cette application est entièrement gratuite et totalement sans publicité. Notre unique intention est de rechercher l’agrément d’Allah en facilitant votre adoration et d’être mentionnés dans vos douas sincères. Si elle vous est utile, merci de laisser un beau commentaire et de la partager avec vos proches.',
    compactText: '100 % Gratuit & Sans Pub • Uniquement pour l’agrément d’Allah. Merci de commenter et partager.',
    shareBtn: 'Partager avec vos proches',
    reviewBtn: 'Laisser un bel avis',
    collapseBtn: 'Réduire',
    expandBtn: 'Lire le mot',
    reviewThanks:
      'Qu’Allah vous récompense grandement 🤲 En partageant cette application, vous participez à la diffusion du bien.',
  },
  es: {
    badge: '100 % Gratis • Sin Anuncios • Por la Complacencia de Allah',
    title: 'Una nota del corazón — Nuestro único fin es la complacencia de Allah',
    body: 'Esta aplicación es completamente gratuita y 100 % libre de anuncios. Nuestro único propósito es buscar la complacencia de Allah ayudando en su adoración diaria y ser recordados en sus súplicas. Si le resulta útil, por favor deje un buen comentario y compártala con sus seres queridos.',
    compactText: '100 % Gratis y Sin Anuncios • Solo por la complacencia de Allah. Por favor comente y comparta.',
    shareBtn: 'Compartir con seres queridos',
    reviewBtn: 'Dejar un buen comentario',
    collapseBtn: 'Minimizar',
    expandBtn: 'Ver nota',
    reviewThanks:
      'Que Allah le recompense abundantemente 🤲 Al compartir esta aplicación ayuda a multiplicar el bien.',
  },
  id: {
    badge: '100% Gratis • Tanpa Iklan • Semata-mata Mencari Rida Allah',
    title: 'Pesan dari Hati — Tujuan Kami Hanya Rida Allah',
    body: 'Aplikasi ini sepenuhnya gratis dan 100% tanpa iklan. Tujuan kami semata-mata untuk meraih rida Allah dengan membantu ibadah harian Anda serta berharap menjadi bagian dari doa kebaikan Anda. Jika bermanfaat, mohon berikan ulasan yang baik dan bagikan kepada keluarga serta sahabat tercinta.',
    compactText: '100% Gratis & Tanpa Iklan • Semata mencari rida Allah. Mohon beri ulasan baik & bagikan.',
    shareBtn: 'Bagikan ke Orang Tercinta',
    reviewBtn: 'Beri Ulasan Baik',
    collapseBtn: 'Kecilkan',
    expandBtn: 'Buka Pesan',
    reviewThanks:
      'Jazakumullahu khairan 🤲 Dengan membagikan aplikasi ini, Anda ikut menjadi jalan tersebarnya kebaikan.',
  },
  ru: {
    badge: '100% Бесплатно • Без рекламы • Ради довольства Аллаха',
    title: 'Слово от сердца — Наша единственная цель — довольство Аллаха',
    body: 'Эта программа полностью бесплатна и совершенно без рекламы. Наша единственная цель — заслужить довольство Аллаха, помогая вам в поклонении, и заслужить ваши искренние дуа. Если приложение вам понравилось, пожалуйста, оставьте добрый отзыв и поделитесь им с близкими.',
    compactText: '100% Бесплатно и без рекламы • Ради довольства Аллаха. Оставьте добрый отзыв и поделитесь.',
    shareBtn: 'Поделиться с близкими',
    reviewBtn: 'Оставить добрый отзыв',
    collapseBtn: 'Свернуть',
    expandBtn: 'Открыть',
    reviewThanks:
      'Да воздаст вам Аллах благом 🤲 Делясь приложением с родными и друзьями, вы умножаете это благое дело.',
  },
  ur: {
    badge: '۱۰۰٪ مفت • اشتہارات سے پاک • صرف اللہ کی رضا کے لیے',
    title: 'دل کی بات — ہمارا واحد مقصد اللہ کی رضا ہے',
    body: 'یہ پروگرام مکمل طور پر مفت ہے اور اس میں کوئی اشتہار نہیں۔ ہمارا واحد مقصد آپ کی عبادات اور دعاؤں میں مددگار بن کر اللہ تعالیٰ کی رضا حاصل کرنا اور آپ کی نیک دعاؤں میں شامل ہونا ہے۔ اگر یہ ایپ پسند آئے تو براہِ کرم اچھا تبصرہ کریں اور اپنے پیاروں کے ساتھ شیئر کریں۔',
    compactText: '۱۰۰٪ مفت اور اشتہارات سے پاک • صرف اللہ کی رضا کے لیے۔ براہِ کرم اچھا تبصرہ کریں اور شیئر کریں۔',
    shareBtn: 'پیاروں کے ساتھ شیئر کریں',
    reviewBtn: 'اچھا تبصرہ کریں',
    collapseBtn: 'مختصر کریں',
    expandBtn: 'پیغام پڑھیں',
    reviewThanks:
      'جزاکم اللہ خیراً 🤲 اس ایپ کو اپنے اہلِ خانہ اور دوستوں کے ساتھ شیئر کر کے اس نیکی میں شریک ہوں۔',
  },
  ms: {
    badge: '100% Percuma • Tanpa Iklan • Kerana Allah Taala',
    title: 'Coretan dari Hati — Tujuan Kami Hanyalah Reda Allah',
    body: 'Aplikasi ini adalah percuma sepenuhnya dan bebas daripada sebarang iklan. Niat kami hanyalah untuk meraih reda Allah SWT dengan memudahkan ibadah harian anda serta mengharapkan doa kebaikan anda. Jika aplikasi ini bermanfaat, sila tinggalkan ulasan yang baik dan kongsikan bersama insan tersayang.',
    compactText: '100% Percuma & Tanpa Iklan • Hanyalah mencari reda Allah. Sila beri ulasan baik & kongsikan.',
    shareBtn: 'Kongsi Bersama Tersayang',
    reviewBtn: 'Tulis Ulasan Baik',
    collapseBtn: 'Kecilkan',
    expandBtn: 'Buka Mesej',
    reviewThanks:
      'Jazakumullahu khairan 🤲 Dengan berkongsi aplikasi ini bersama keluarga dan rakan, anda turut menyebarkan kebaikan.',
  },
};

export function getMissionNote(lang: LanguageCode): MissionNoteCopy {
  return MISSION_NOTES[lang] || MISSION_NOTES.tr;
}
