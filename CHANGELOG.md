# Değişiklik Günlüğü (CHANGELOG) — Nur-u Dua & Ezan Vakitleri

Tüm sürümler [Semantic Versioning](https://semver.org/) standardına (`vMAJOR.MINOR.PATCH`) göre numaralandırılır.

---

## [v1.3.6] — 2026-12-06 (Yapı #25 — Dua Ezberleme Öne Alındı, Ayarlar Altında Canlı Sürüm & Paket Listesi, Tüm Platformlar Güncellendi)

### İyileştirmeler
- **Dua Ezberleme Öne Alındı:** *Dua Ezberleme Atölyesi & Kişisel Dua Defterim* bölümünde **Dua Ezberleme** ilk sıraya (sola ve varsayılan açılışa), **Dua Defterim** sağa yerleştirildi.
- **Ayarlar En Altta Otomatik Sürüm & Platform Paketleri:** **⚙️ Ayarlar** penceresinin en altına güncel sürüm (`v1.3.6 • Yapı #25`) ve tüm platform paket isimleri + GitHub Release bağlantısı eklendi (her yeni sürümde otomatik güncellenir).
- **Kur’an-ı Kerim Okuyucu Doğrulandı:** 604 sayfa Mushaf kitabı, 114 sure, Diyanet meali, Türkçe okunuş ve 4 hafız ses akışının tamamı HTTP 200 olarak doğrulandı.

---

## [v1.3.5] — 2026-12-06 (Yapı #24 — Türkçe Yazım Düzeltmesi)

### Düzeltmeler
- *“Sabahlanınca Okunan Sünnet Duası”* ve *“Akşamlanınca Okunan Sünnet Duası”* başlıkları **“Sabah Olunca Okunan Sünnet Duası”** ve **“Akşam Olunca Okunan Sünnet Duası”** olarak düzeltildi.

---

## [v1.3.4] — 2026-12-06 (Yapı #23 — Tüm Zikirler Korunarak “Zikir Çek / Sayaç” Bölümleri Kaldırıldı)

### İyileştirmeler
- **Sade Zikir & Tesbihat Rehberi:** Uygulamadaki tüm zikir metinleri, 99 Esmâü’l-Hüsnâ, 100 Esma Reçetesi, Namaz Sonrası 33–33–33 Tesbihat ve günlük salavatlar eksiksiz korundu; *Zikir Çek / Dokun-Say / Zikirmatik sayacı* bileşenleri uygulamanın tamamından (Esmaül Hüsna, Esma Reçeteleri, Kişisel Duam ve İbadet Araçları) kaldırıldı.

---

## [v1.3.3] — 2026-12-06 (Yapı #22 — İnteraktif Esma Reçeteleri, “Vaktin Çıkmasına” Sayacı & Ayarlarda Arka Plan Bildirim Anahtarı)

### İyileştirmeler
- **Esma Reçeteleri Tamamen Yenilendi (100 Reçete — Tıklanabilir & İnteraktif):**
  - Artık her reçete kartı 3 Esmâü’l-Hüsnâ ismini doğrudan gösterir; üzerine tıklandığında **Arapça hat ve anlamları**, **canlı zikir sayacı (`+1`, `+10`, ilerleme çubuğu)**, **Arapça/Türkçe insan sesiyle dinleme**, **özel niyet duası** ve **o duruma uygun Kur’an & Hadis kaynaklı tam `DuaCard` duaları** açılır.
- **Arka Plan Bildirimleri Sadeleştirildi:**
  - Ön yüzdeki ve önizlemedeki gereksiz *Arka Plan Bildirimi* rozetleri kaldırıldı.
  - Ezanların zamanında çalışması için **varsayılan olarak açık** bırakıldı; kapatmak isteyenler için **⚙️ Ayarlar** ve **⚙️ Vakit & İş Yeri Ayarları** içine (telefon bildirim ayarlarıyla uyumlu) tek tıkla aç/kapat anahtarı eklendi.
- **Sayaç İfadesi:** Canlı geri sayım altındaki ifade **“Vaktin çıkmasına”** olarak güncellendi.

---

## [v1.3.2] — 2026-12-06 (Yapı #21 — Tek Ekranda 6 Namaz Vakti, “Sıradaki Vakte Kalan” Sayacı & Ayarlarda Müezzin Seçimi)

### İyileştirmeler
- **Kaydırmadan Tek Ekranda 6 Vakit:** İmsak, Güneş, Öğle, İkindi, Akşam ve Yatsı kartları telefonda **2×3**, masaüstünde **6’lı tek satır** kompakt düzene alındı; telefon açıldığında kaydırmaya gerek kalmadan tüm vakitler tek bakışta görünür.
- **Sade Geri Sayım & Küçük Ezan Dinle Düğmesi:** Geri sayımın hemen altına *“Sıradaki vakte kalan”* etiketi yerleştirildi; *Seçili Ezan* yazısı ana ekrandan kaldırılıp **Ezan Dinle** düğmesi küçültüldü.
- **Ayarlar’da Ezan Hocası / Müezzin Seçimi:** **⚙️ Vakit & İş Yeri Ayarları** sekmesine 8 müezzin arasından seçim ve anında dinleme kartı eklendi.

---

## [v1.3.1] — 2026-12-06 (Yapı #20 — Üst Vakit Kartında “Yerel Saat & Seher” Kutusu Kaldırıldı)

### İyileştirmeler
- Üstteki canlı geri sayım alanından **Yerel Saat & Seher** kutusu kaldırılarak geri sayım kartı tam genişlikte, daha sade ve ferah hale getirildi.

---

## [v1.3.0] — 2026-12-06 (Yapı #19 — Yeni Kur’an Kıssaları Bölümü [24 Kıssa], Genişletilmiş 311 Dua & A’dan Z’ye Link/Yayın Denetimi)

### Yenilikler
- **📖 Yeni Bölüm — Kur’an-ı Kerim’de Geçen Kıssalar (24 Seçkin Kıssa):**
  - 16 Peygamber Kıssası (Hz. Âdem, Nûh, Hûd, Sâlih, İbrâhim, İsmâil, Lût, Yûsuf, Eyyûb, Şuayb, Mûsâ & Firavun, Mûsâ & Hızır, Dâvûd & Tâlût–Câlût, Süleymân & Belkıs, Yûnus, Zekeriyyâ–Meryem–Îsâ), 4 Salih Kullar & Topluluklar Kıssası (Ashâb-ı Kehf, Zülkarneyn, Hz. Lokmân, Ashâb-ı Uhdûd) ve 4 İbretlik Kıssa (Hâbil–Kâbil, İki Bahçe Sahibi, Kârûn, Ashâb-ı Fîl).
  - Her kıssa için: Sure/ayet kaynağı, akıcı anlatım, kilit ayet (Arapça + Okunuş + Meal), alınacak ibretler, kıssanın duası, **Kur’an’da Oku** kısayolu ve **Doğal İnsan Sesiyle Dinle** özelliği.
- **🤲 Tüm 20 Dua Kategorisi Zenginleştirildi (311 Benzersiz Dua):**
  - Özellikle *Hac & Umre* (`4 → 18`), *Vefat Edenler* (`20 → 27`), *Yolculuk* (`20 → 24`), *Evlatlar* (`24 → 26`), *Sağlık & Şifa* (`25 → 31`), *Aile* (`29 → 36`), *İslam Âlemi* (`28 → 38`) ve *Borç / Huzur / İlim* kategorilerine 50’ye yakın doğrulanmış, kaynaklı yeni dua eklendi (0 tekrar).
- **🔍 A’dan Z’ye Denetim & Kırık Yayın Düzeltmesi:**
  - Canlı Kur’an Radyosu’ndaki 404 dönen `abdulrahman_alsudais` bağlantısı kaldırılıp çalışan **Suud eş-Şüreym** ve **Muhammed Sıddîk el-Minşâvî** canlı radyoları eklendi (**9/9 canlı video ve radyo akışı HTTP 200 doğrulandı**).

---

## [v1.2.12] — 2026-12-06 (Yapı #18 — Tam Taşınabilir Mac & Windows Test Paketleri + App Store & Google Play Başvuru Rehberi)

### İyileştirmeler
- **100% Taşınabilir Mac Uygulaması (`04_Mac-Uygulamasi.zip`):** Tüm uygulama dosyaları ve 683 çevrimdışı ses `.app` paketinin içine (`Contents/Resources/app/`) gömüldü; başka herhangi bir Mac’te Node.js olmasa bile dahili `python3` yedeğiyle tek tıkla çalışır hale getirildi.
- **Windows 10/11 Test Paketi (`05_Windows-Uygulamasi.zip`):** Tüm güncel `v1.2.12` arayüzü ve 683 çevrimdışı sesle yeniden paketlendi.
- **Mağaza Başvuru & Dağıtım Rehberi (`MAGAZA-BASVURU-VE-DAGITIM-REHBERI.md`):** Apple App Store (iPhone/TestFlight), Google Play Store (Android `.aab`/`.apk`) ve arkadaşlara test gönderim adımları eklendi.

---

## [v1.2.11] — 2026-12-06 (Yapı #17 — Ferah Namaz Vakitleri Ekranı, Mini Hoparlör Ezan Aç/Kapat & Düzenlenen Sekme Sırası)

### İyileştirmeler
- **Sade & Odaklı Üst Vakit Ekranı:** Üstte yer kaplayan *Kerahet Vakti*, *Ramazan Sayacı*, *Vakitleri Paylaş*, *Şehir Değiştir* ve *Konum (GPS)* bölümleri **⚙️ Vakit & İş Yeri Ayarları** sekmesine taşındı.
- **Namaz Vakitleri En Üstte + Mini Hoparlör Düğmesi:** 6 namaz vakti kartı doğrudan geri sayımın hemen altına alındı; vakit kartlarının hemen altında sağda tek dokunuşla **Ezan Açık / Ezan Kapalı** geçişi yapan ufak hoparlör simgesi (`Volume2` / `VolumeX`) eklendi.
- **Yeni Sekme Düzeni:** *Bugün, Vakit & İş Yeri Ayarları, 8 Ezan • Vakte Özel Müezzin, Yakındaki Camiler, 30 Günlük İmsakiye, Kıble Pusulası ve Ezan Duası* sekmeleri namaz vakti kartlarının hemen altına ve *Ölçü, Alarm, Temkin* çubuğunun üstüne yerleştirildi.

---

## [v1.2.10] — 2026-12-06 (Yapı #16 — “Gönülden Bir Not” Kartı Ayarlar En Altına Taşındı)

### İyileştirmeler
- **Daha Ferah Ana Ekran:** *“Gönülden Bir Not — Tek Gayemiz Allah’ın Rızası”* kartı ana ekranın üstünden kaldırılarak **⚙️ Ayarlar** penceresinin en altına (11 dilde + *Sevdiklerinle Paylaş* ve *Güzel Yorum Yap* düğmeleriyle birlikte) yerleştirildi.

---

## [v1.2.9] — 2026-12-06 (Yapı #15 — Sadeleştirilmiş Üst Bilgilendirme Kartı)

### İyileştirmeler
- Üst kısımdaki **Gönülden Bir Not** kartının en üstündeki *“%100 Ücretsiz • Reklamsız • Allah Rızası İçin”* rozet etiketi (11 dildeki karşılıklarıyla birlikte) kaldırılarak daha sade bir görünüm sağlandı. Kartın başlığı, metni ve **Sevdiklerinle Paylaş**, **Güzel Yorum Yap**, **Küçült** düğmeleri korundu.

---

## [v1.2.8] — 2026-12-05 (Yapı #14 — Kişiye Özel Kapsamlı Dua Stüdyosu: 24 Konu, 8 Hazır Paket, İsim/Hacet, Esmâ & 5 Bölümlü Rehber)

### Yenilikler
- **Kişisel Duam (Program) Bölümü Baştan Sona Yenilendi:**
  - **8 Tek Tık Hazır Dua Paketi:** *Hayırlı Eş & Yuva*, *Helal Rızık & Borçtan Kurtuluş*, *Şifa & Nazar Kalkanı*, *Sınav & Başarı*, *Anne-Baba & Evlat*, *Sıkıntıdan Çıkış & Kalp Ferahlığı*, *Gece Tevbe & Arınma*, *30 Dakikalık Büyük Cuma & Hacet Programı*.
  - **4 Grup Altında 24 Zengin Niyet Başlığı:** Sağlık/Korunma/Ferahlık, Rızık/İş/Borç/Sınav, Evlilik/Aile/Evlat/Anne-Baba ve Tövbe/İman/Güzel Ahlak/Ümmet.
  - **Derin Kişiselleştirme:** *İsmen Dua Edilecek Kişiler* (ör. *Annem Fatma, oğlum Yusuf*), *Kalbindeki Özel Hacet Cümlesi*, *Program Genişliği (3 / 7 / 15 / 30 dk — 24 kaynaklı duaya kadar)*, *Kimin İçin (6 seçenek)*, *Dua Üslubu (4 ton)* ve *Okuma Vakti (5 vakit)*.
  - **5 Bölümlü Zengin Çıktı & Kayıtlı Programlarım:**
    1. Sana özel çok paragraflı Türkçe yakarış (**İnsan Sesiyle Dinle**, Kopyala, Deftere Kaydet, Paylaş),
    2. Konularına uygun **Esmâü’l-Hüsnâ & Tıklanabilir Canlı Zikir Halkası**,
    3. **Kur’an-ı Kerim Ayet Duaları**,
    4. **Peygamber Efendimiz’in (s.a.v.) Sahih Hadis Duaları**,
    5. **Büyük Sahabeler ve İslam Âlimlerinin Duaları** + **Farklı Kaynaklı Dualarla Yenile** ve **`📌 Programlarım’a Kaydet`**.

---

## [v1.2.7] — 2026-12-05 (Yapı #13 — Genişletilmiş Niyet & Hacet Rehberi [300+ Dua] + Yenilenen AI Dua Asistanı)

### Yenilikler
- **Niyet & Hacet Rehberi Büyük Güncellemesi (`src/data/hacetDuasData.ts`):**
  - `#sıkıntı`, `#şifa`, `#borç`, `#rızık`, `#sabah`, `#nazar`, `#aile`, `#tövbe`, `#sınav`, `#yolculuk` başlıklarına **Kur’an-ı Kerim, Peygamber Efendimiz (s.a.v.), büyük sahabeler (Hz. Ebû Bekir, Hz. Ömer, Hz. Osman, Hz. Ali, Muâz b. Cebel, İbn Abbas, İbn Mes‘ûd) ve büyük âlimlerden (İmam-ı Âzam, İmam Gazâlî, İmam Nevevî, Hasan-ı Basrî, Abdülkadir Geylânî)** 50+ yeni doğrulanmış dua eklendi (toplam tekrarsız birleşik katalog **300+** duayı aştı).
  - Akıllı eş anlamlı arama motoru ve **Kaynak Filtresi** (*Tümü / Kur’an-ı Kerim / Peygamber Efendimiz / Sahabe & Büyük Âlimler*) eklendi; her konu etiketinde canlı dua sayısı gösterilir.
- **AI Dua Asistanı (Duamı Hazırla) Yenilendi:**
  - Sunucu modeli aktif **Gemini 3 Flash** (`gemini-3-flash-preview` / `gemini-3.5-flash-lite`) modeline yükseltildi ve çevrimdışı durumlar için dahi her niyete (*"Evlenmek istiyorum"*, *"Borcum var"*, *"Sınavım var"* vb.) özel besmele-hamd-salavat adabıyla içten Türkçe yakarış + kaynaklı ayet/hadis üreten akıllı motor eklendi.
  - Ekranın en üstüne doğrudan büyük **“Niyetini Yaz — Özel Duamı Oluştur”** kutusu eklendi.

---

## [v1.2.6] — 2026-12-05 (Yapı #12 — Faziletli Sureler 5’ten 30’a Çıkarıldı + Arama, Örnek Ayet & Dinle/Oku)

### Yenilikler
- **Faziletli Sureler 6 Kat Genişletildi (5 → 30 Mübarek Sure & Özel Ayet Grubu):**
  - Fâtiha, Bakara, Âyetü’l-Kürsî, Âmenerresûlü, Âl-i İmrân, Kehf, Secde, Yâsîn, Duhân, Fetih, Rahmân, Vâkıa, Haşr Son 3 Ayet, Cuma, Mülk, Nebe, A‘lâ, Duhâ, İnşirah, Kadir, Zilzâl, Tekâsür, Asr, Kureyş, Kevser, Kâfirûn, Nasr, İhlâs, Felak ve Nâs sureleri sahih kaynaklarıyla eklendi.
  - Her sure kartına **Sure Numarası**, **Sahih Kaynak**, **Önerilen Okuma Vakti**, **Örnek Arapça Ayet & Meali**, **Arapça Dinle / Faziletini Dinle** (Doğal İnsan Sesi) ve tek tıkla **`Kur’an’da Oku`** bağlantısı eklendi.
  - Bölüm içi canlı **Sure / Fazilet Arama Çubuğu** (ör. *rızık, şifa, kabir, cuma, ferahlık*) eklendi.

---

## [v1.2.5] — 2026-12-05 (Yapı #11 — 11 Dilde Gönülden Açıklama Notu, Paylaş & Yorum Desteği)

### Yenilikler
- **11 Dilde Gönülden Açıklama Kartı (`src/data/missionNote.ts`):**
  - Ana ekranın üstüne, uygulamanın **%100 ücretsiz ve reklamsız** olduğunu, tek gayenin **Allah’ın rızasını kazanmak** olduğunu sıcak ve zarif bir dille anlatan, **Sevdiklerinle Paylaş** ve **Güzel Yorum Yap** düğmeli kart eklendi.
  - Okuma sırasında yer açmak isteyenler için tek tıkla ince bir üst şeride küçültülebilir (`Küçült` / `Notu Aç`).
  - Türkçe, İngilizce, Arapça (`RTL`), Kürtçe, Almanca, Fransızca, İspanyolca, Endonezce, Rusça, Urduca (`RTL`) ve Malayca olmak üzere **11 dilin tamamında** otomatik çevrilir.

---

## [v1.2.4] — 2026-12-05 (Yapı #10 — Gemini 2.5 Doğal İnsan Sesi Motoru: Türkçe & Arapça)

### Yenilikler
- **Gerçek İnsan Sıcaklığında Türkçe & Arapça Dua Sesleri (Makine Sesi Kaldırıldı):**
  - Eski perde bozmalı (`-5Hz / -12%`) mekanik seslendirme yerine birincil motor olarak **Gemini 2.5 Flash Doğal İnsan Sesi (`gemini-2.5-flash-preview-tts`)** kuruldu.
  - **3 Doğal Türkçe Erkek İnsan Sesi:** *Vakur & Sıcak*, *Huzurlu & Yumuşak*, *Berrak & Akıcı*.
  - **2 Doğal Arapça Erkek Hatip Sesi:** *Huşulu & Vakur*, *Yumuşak & Huzurlu* (Kur’an ayet dualarında gerçek hafızlar Afâsî / Muaykilî / Husarî / Abdülbâsit ile birlikte).
  - **Kalıcı Disk & Oturum Önbelleği (`public/audio/human/`):** Üretilen her doğal insan sesi `.m4a` formatında diske kaydedilir; sonraki dinlemelerde **0 ms** anında başlar.
  - **⚙️ Ayarlar’da Tek Tıkla Canlı Ses Testi:** *Türkçe İnsan Sesini Test Et* ve *Arapça İnsan Sesini Test Et* düğmeleri eklendi; Ezan Duası ve temel dualar şimdiden insan sesiyle hazırlandı.

---

## [v1.2.3] — 2026-12-05 (Yapı #9 — Çoklu Kaynaklı Hızlı Yakındaki Camiler Motoru)

### İyileştirmeler & Hata Düzeltmeleri
- **Yakındaki Camiler Bulucu Yenilendi:**
  - Zaman aşımına düşen tekil Overpass API yerine **Nominatim + Photon** paralel çoklu kaynaklı yeni `/api/mosques/nearby` servisi (Web, Mac ve Windows sunucusunda önbellekli + iPhone/Android için doğrudan istemci yedeği) eklendi.
  - Yalnızca gerçek cami/mescitleri süzen akıllı filtre, tekrar temizleme, **`5 / 8 / 15 / 25 km`** çap seçenekleri ve dar çapta kayıt bulunmazsa otomatik **`25 km`** genişletme eklendi.
  - Şehir değiştirildiğinde Yakındaki Camiler listesinin otomatik olarak yeni şehre göre yenilenmesi sağlandı.

---

## [v1.2.2] — 2026-12-05 (Yapı #8 — Vakit Ayarları Üst Ayarlar’da + İş Yeri Alarmı, Sessiz Mod & Kerahet Uyarısı)

### Yenilikler
- **Vakit Ölçüsü & Hesaplama Ayarları Artık Hemen Göz Önünde:**
  - 14 hesaplama kurumu (**Diyanet, Fazilet Takvimi, IGMG, ISNA** vb.), **Asr-ı Evvel / Asr-ı Sânî** ikindi ölçüsü, vakit öncesi hatırlatma ve yüksek enlem kuralı artık hem sağ üstteki genel **⚙️ Ayarlar** penceresinin **en üstünde**, hem de Ezan bölümündeki özel **`⚙️ Vakit & İş Yeri Ayarları`** sekmesinde yer alır.
  - Her iki yerden yapılan değişiklikler anında birbirine senkronize olur.
- **3 Modlu Akıllı Ezan / İş Yeri Alarmı / Sessiz Mod:**
  - **`🕌 Tam Ezan Oku`:** Vakit girdiğinde seçili gerçek müezzinin ezanını okur.
  - **`🔔 İş Yeri Alarmı`:** Ofiste veya kalabalık ortamlarda yüksek ezan yerine sadece kısa, nazik 2 notalık bir uyarı zili çalar ve sessiz bildirim gösterir (anında denemek için **Test Et** butonu dahil).
  - **`🔇 Tamamen Sessiz / Titreşim`:** Hiç ses çıkarmadan sadece sessiz bildirim ve hafif titreşimle vakti haber verir.
  - Ezan üst kartına tek dokunuşla geçiş sağlayan **`🕌 Ezan | 🔔 İş Yeri | 🔇 Sessiz`** hızlı geçiş çubuğu eklendi.
- **⚠️ Kerahet Vakti Girince Hatırlat:**
  - Güneş doğuşu (+45 dk), Öğle öncesi (-45 dk) ve Akşam öncesi (-45 dk) kerahet vakti girdiğinde seçilen ses/sessiz moduna uygun hatırlatma yapan aç/kapa seçeneği eklendi.

---

## [v1.2.1] — 2026-12-05 (Yapı #7 — Tüm Platformlarda Tek İkon #2 + Özel 11 Dil Menüsü)

### Yenilikler
- **Tüm Platformlarda Tek Birleşik İkon (#2 — Gece Laciverti & Altın Kâbe):**
  - **iPhone & iPad:** `1024×1024` evrensel Apple App Store ikonu (`AppIcon-512@2x.png`).
  - **Android:** Tüm yoğunluklar (`mdpi`, `hdpi`, `xhdpi`, `xxhdpi`, `xxxhdpi` — normal, yuvarlak ve adaptif ön/arka plan `#0A1633`).
  - **Mac:** Çoklu çözünürlüklü yerel `.icns` (`AppIcon.icns`) + `Info.plist` bağlantısı.
  - **Windows 10/11:** Çoklu çözünürlüklü `.ico` (`app-icon.ico`) + Masaüstü ve Başlat Menüsü kısayol ikonu.
  - **Web / PWA / Tarayıcı:** `favicon.ico`, `icon-192.png`, `icon-512.png`, `icon-1024.png`, `apple-touch-icon.png` ve uygulama üst başlık logosu.
- **Özel 11 Dil Açılır Menüsü & Geliştirilmiş Dil Geçişi:**
  - Tarayıcı uyumluluğu için standart `<select>` yerine her cihazda tek tıkla açılan özel **11 Dil Menüsü** eklendi.
  - Ezan tarihleri, Hicrî ay adları, 30 günlük imsakiye başlıkları, Hadisler, İlmihal ve Sevdiklerime Dua başlık/butonları 11 dile bağlandı.

---

## [v1.2.0] — 2026-12-05 (Yapı #6 — 11 Dilde Tam Çoklu Dil Sistemi & Çok Dilli Kur’an Meali)

### Yenilikler
- **11 Dilde Canlı Arayüz & RTL Desteği (Apple App Store Hazırlığı):**
  - **Desteklenen 11 Dil:** Türkçe, İngilizce, Arapça (otomatik sağdan sola `RTL`), Kürtçe (`Kurdî`), Almanca, Fransızca, İspanyolca, Endonezce, Rusça, Urduca (otomatik `RTL`) ve Malayca.
  - Üst çubuğa tek dokunuşlu **Hızlı Dil Seçici** eklendi; dil tercihi cihazda kalıcı olarak saklanır (`nur_app_lang`).
  - Yan menü, üst çubuk, **Ezan Vakitleri & Kıble**, **604 Sayfa Kur’an-ı Kerim**, **Canlı Kâbe** ve **Zikirmatik / Kaza / Dini Günler** seçilen dile anında çevrilir.
- **11 Dilde Otomatik Kur’an-ı Kerim Meali / Tefsiri:**
  - Dil değiştirildiğinde Kur’an okuyucu otomatik olarak o dilin güvenilir mealini getirir: *Diyanet (TR), Saheeh International (EN), Tefsîrü’l-Müyesser (AR), Tefsîra Asan (KU), Bubenheim & Elyas (DE), Hamidullah (FR), Julio Cortés (ES), Kemenag (ID), Kuliev (RU), Jalandhry (UR), Basmeih (MS)*.

---

## [v1.1.0] — 2026-12-05 (Yapı #5 — Gelişmiş Ezan Özellikleri, Zikirmatik/Kaza/Takvim & Windows PC Uygulaması)

### Yenilikler
- **Windows 10/11 Masaüstü Uygulaması (`05_..._Windows-Uygulamasi.zip`):**
  - Sıfır bağımlılıklı yerel sunucu (`win-server.mjs`), tek tıkla ayrı masaüstü penceresinde başlatma (`Nur-u-Dua-Baslat.bat`), sessiz arka plan çalıştırma (`.vbs`), tek tıkla Masaüstü & Başlat Menüsü kısayolu (`Masaustune-Kisayol-Olustur.bat`) ve 683 çevrimdışı ses dahili!
- **Gelişmiş Ezan Vakitleri Ölçüleri & İnce Ayarlar:**
  - **14 Hesaplama Kurumu:** **Fazilet Takvimi (Temkinli)** ve **IGMG (Avrupa Millî Görüş)** eklendi; Diyanet resmî **Asr-ı Evvel** ve geç ikindi **Asr-ı Sânî** netleştirildi.
  - **Vakit Bazlı Manuel Dakika / Temkin Ayarı (`-30..+30 dk`):** Her vakit için 1’er dakikalık ince ayar.
  - **Her Vakte Ayrı Müezzin / Makam:** Sabah, Öğle, İkindi, Akşam ve Yatsı vakitlerinin her birine farklı ezan kaydı atanabilir.
  - **Vakit Öncesi Hatırlatma (`5/10/15/30/45 dk önce`), Canlı Kerahet Vakti Rozeti** ve **🌙 Ramazan / Oruç Modu (Canlı İftar & Sahur Sayacı)**.
  - **Yakındaki Camiler Bulucu:** Konuma göre yakındaki camileri mesafeyle listeler ve tek tıkla yol tarifi açar.
- **Yeni Zikirmatik, Kaza Takibi & Dini Günler Takvimi Paneli:**
  - **Dijital Zikirmatik & 33–33–33 Namaz Tesbihatı:** Otomatik aşama geçişi, hazır zikirler, kişisel hedef ekleme, titreşim/tık sesi ve günlük/toplam sayaç.
  - **Kaza Namazı & Kaza Orucu Takipçisi:** Yıl/gün bazlı toplu borç hesaplama, tek tıkla (`-1 Kıldım`) düşme ve yüzde ilerleme çubuğu.
  - **Geri Sayımlı Dini Günler & Kandiller Takvimi (2026–2027):** Sıradaki mübarek güne canlı geri sayım ve her günden tek tıkla **Sevdiklerime Dua** özel gün mesajına geçiş.

---

## [v1.0.3] — 2026-12-05 (Yapı #4 — Cuma, Bayram & Tüm Mübarek Gün Duaları + Kur’an Cüz/Sure Notu)

### Yenilikler
- **Sevdiklerime Dua — Cuma, Bayram & İslam’ın Bütün Mübarek Günleri (120 Benzersiz Dua):**
  - **12 Özel Gün & Gece (90 farklı dua):** Cuma Mesajı Duası (12), Ramazan Bayramı (8), Kurban Bayramı (8), Ramazan-ı Şerif (8), Kadir Gecesi (8), Regaib Kandili (7), Miraç Kandili (7), Berat Kandili (7), Mevlid Kandili (7), Üç Aylar (6), Arefe Günü (6) ve Aşure / Hicri Yılbaşı (6).
  - **Ailem & Sevdiklerim (6 yakınlık × 5 farklı dua = 30 dua):** Anne-Baba, Eş & Yuva, Evlatlarım, Hasta Yakınım, Vefat Eden Yakınım ve Kardeşim/Dostum.
  - **Her Gönderimde Farklı Dua Sistemi:** Gönderilen veya kopyalanan her dua cihaz hafızasında takip edilir; WhatsApp’tan gönderdikten ya da kopyaladıktan hemen sonra bir sonraki sefer için daha önce yollanmamış yepyeni bir dua otomatik hazırlanır. Ayrıca tek tıkla “Farklı Bir Dua Getir” ile alternatifler arasında gezilebilir.
- **Kur’an-ı Kerim Cüz & Türkçe Sure Konum Notları:**
  - Mushaf sayfa başlığında cüzün hemen yanında Türkçe sure adı ve ayet aralığı (`1. Cüz • Bakara (89–93. Ayet)` gibi) her ekran boyutunda açıkça gösterilir.
  - Ayet Ayet görünümünde `2:90` yanında doğrudan **`Bakara Suresi • 90. Ayet`** ve **`1. Cüz`** bilgisi yer alır.
  - 30 Cüz fihristinde her cüzün kapsadığı Türkçe sure aralığı (`Fâtiha – Bakara (141)`, `Bakara (142–252)`, …) açıkça listelenir.
- **Büyük İslam İlmihali Sadeleştirme:** İlmihal bölümündeki “ders / dersi” ifadeleri tamamen kaldırılıp “Konu” olarak düzenlendi.

---

## [v1.0.2] — 2026-12-05 (Yapı #3 — Sayfa Sayfa Kur’an-ı Kerim Kitabı / 604 Sayfa Mushaf)

### Yenilikler
- **Gerçek Kur’an-ı Kerim Kitabı (604 Sayfa Mushaf-ı Şerif Arayüzü):**
  - Kur’an-ı Kerim okuyucusu artık varsayılan olarak gerçek bir Mushaf kitabı gibi **sayfa sayfa (1–604)**, tezhip çerçeveli Mushaf kremi (veya Tema / Gece) kâğıt görünümünde açılır.
  - Ayetler kutulara bölünmeden **art arda, sağdan sola kesintisiz akışla** ve süslü ayet duraklarıyla (`﴿1﴾`, `﴿2﴾`, ...) okunur; aynı sayfada başlayan birden fazla sure (ör. 604. sayfada İhlâs, Felak, Nâs) gerçek Mushaf düzeninde bir arada gösterilir.
  - **Sayfa Çevirme:** Önceki/Sonraki Sayfa düğmeleri, doğrudan `1–604` sayfa numarasıyla gitme, telefonda parmakla sağa/sola kaydırma ve klavye ok tuşları desteği + bir sonraki sayfanın arka planda anında önbelleğe alınması.
  - **Tüm Özellikler Kitap İçinde Eksiksiz Korundu:** Herhangi bir ayete dokunarak **Bu Ayetten Dinle** (sayfa bitince otomatik sonraki sayfaya geçen 4 erkek kâri tilaveti), **Burada Kaldım** (sayfa + sure + ayet kaydı ve sayfa üzerinde `📍` işareti), **Ayraç**, **Sayfa Altı Diyanet Meali**, **Harf Boyutu / Satır Aralığı / 4 Hat Stili** ve tek tıkla **Ayet Ayet & Meal** görünümüne geçiş.

---

## [v1.0.1] — 2026-12-05 (Yapı #2 — Hafız Muhsin Kara Ezan Güncellemesi)

### Yenilikler
- **Hafız Muhsin Kara — 2 Farklı Gerçek Ezan Kaydı (Türkiye Ezanları):**
  - **Hafız Muhsin Kara — Segâh Makamı** (`tr-0-muhsin-kara.mp3`): Tertemiz kesilmiş, giriş/çıkış konuşmasız Segâh makamı Türk ezanı.
  - **Hafız Muhsin Kara — Dünya 1.liği Ezanı** (`tr-0b-muhsin-kara-dunya.mp3`): Dünya Ezan Okuma Birincisi Hafız Muhsin Kara’nın cami içi canlı okuduğu, müziksiz ve saf 5 dakikalık Hicaz makamı Türk ezanı eklendi.
- **Türkiye Ezanları 4 Kayda Çıktı:** Hafız Muhsin Kara (2 farklı makam), Fatih Özer ve M. Özcan Güneşdoğdu yan yana seçilebilir ve tüm namaz vakitlerinde otomatik ezan olarak atanabilir.
- **Toplam Çevrimdışı Ses Arşivi:** 675 dua/hadis MP3 + 8 gerçek ezan MP3 = **683 yerel ses dosyası**.

---

## [v1.0.0] — 2026-12-05 (Yapı #1 — İlk Deneme Sürümü)

### Öne Çıkan Özellikler
- **Dünya Geneli Ezan Programı & Kıble:** Türkiye, Kanada ve dünya genelindeki tüm şehirler için otomatik saat dilimi/GPS/şehir arama ile namaz vakitleri, 12 hesaplama metodu, yüksek enlem ayarları, 30 günlük imsakiye, canlı geri sayım, Kıble pusulası ve Ezan Duası.
- **7 Gerçek Müezzin Ezan Kaydı (Çevrimdışı):**
  - Türkiye: **Hafız Muhsin Kara** (Segâh Makamı — 1 numaralı varsayılan), Fatih Özer, M. Özcan Güneşdoğdu
  - Suudi Arabistan: Mescid-i Harâm (Mekke) ve Mescid-i Nebevî (Medine)
  - Mısır: Şeyh Abdünnâsır Harak ve Kahire Klasik Müezzini
- **Kur’an-ı Kerim Okuyucu (114 Sure & 30 Cüz):** Kaldığı yerden otomatik devam etme, yer imleri/ayraçlar, hatim takibi, hassas Arapça (18–52 px) ve Türkçe (12–24 px) harf büyüklüğü, harekeler için satır aralığı ayarı, 4 Arapça hat stili, Sade Mushaf modu, Diyanet Meali, Türkçe okunuş ve 4 gerçek erkek kâri ile ayet ayet sesli takip.
- **Canlı Kâbe-i Muazzama & Mescid-i Nebevî (24/7):** YouTube, reklam ve dış bağlantı içermeyen saf canlı HLS video yayını + arka planda kesintisiz çalan 6 farklı 24 saat canlı Kur’an-ı Kerim yayını.
- **Büyük İslam İlmihali:** 9 kapsamlı bölüm (İman, Abdest/Gusül/Teyemmüm, Adım Adım Namaz & Rekât Tablosu, Oruç & Ramazan, Zekât & %2,5 Hesaplayıcı, Hac & Kurban, 32 Farz & 54 Farz, Ahlak & Günlük Hayat, Siyer & 25 Peygamber), ilerleme takibi ve anlık arama.
- **Sahih Hadisler (Her Gün Bir Hadis & Hadis Ara):** Kütüb-i Sitte, Riyâzü’s-Sâlihîn, Kırk Hadis, Muvatta ve Müsned kaynaklı, râvili ve tam kaynak numaralı 60 sahih hadis + Arapça/Türkçe çevrimdışı sesli okuma.
- **Genişletilmiş Sıfır-Tekrar Dua Kütüphanesi (252 Benzersiz Dua):**
  - Sure Duaları (42), Peygamber Duaları (48 — 16 peygamber), Hadisler (34), Kütüb-i Sitte (40), Büyük İmamlar & Sahabe (30 — Dört Mezhep İmamı dahil), Hısnü’l-Müslim (16), el-Ezkâr & İbadet Duaları (42).
- **Kapsayıcı İbadet & Namaz Duaları Rehberi:** Tüm sahih Kunut ve namaza başlama duaları birleştirici bir yapıda bir arada.
- **675 Yerel Doğal Erkek Sesli MP3 + 7 Ezan MP3 (Toplam 682 Ses):** Sıfır robot sesi, sıfır kadın sesi, %100 çevrimdışı çalışma.
- **12 Ücretsiz Renk Teması & Çoklu Yazı Tipi:** 6 Türkçe yazı tipi + 4 Arapça hat stili, tamamı ücretsiz ve reklamsız.
- **Arka Planda Çalışma & Çoklu Platform:** Service Worker / PWA, MediaSession kilit ekranı kontrolü, Android (Capacitor), iPhone/iOS (Capacitor) ve Mac (`.app`) paketleri.
