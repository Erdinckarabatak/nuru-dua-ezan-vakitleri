# Nur-u Dua & Ezan Vakitleri (`v1.3.23`)

Tamamen **ücretsiz**, **reklamsız**, **çevrimdışı ses destekli** kapsamlı İslami dua, namaz vakitleri, 114 sure Kur’an-ı Kerim, Büyük İslam İlmihali, Sahih Hadisler ve 24 saat canlı Kâbe uygulaması.

## Özellik Özeti
- **Ezan Vakitleri, İş Yeri Alarmı & Kıble:** Dünya geneli otomatik konum, 14 hesaplama ölçüsü (**Diyanet, Fazilet Takvimi, IGMG, ISNA** vb.), **İş Yeri Alarmı (kısa nazik zil)**, **Tamamen Sessiz / Titreşim modu**, **Kerahet Vakti Girince Hatırlat**, vakit bazlı manuel temkin, vakit öncesi uyarı, Ramazan iftar/sahur sayacı, 8 gerçek ezan (**Hafız Muhsin Kara** 2 makam dahil + her vakte ayrı müezzin) ve Yakındaki Camiler bulucu.
- **Zikirmatik (33-33-33 Tesbihat), Kaza Takibi & Dini Günler Takvimi (2026–2028 Geri Sayımlı).**
- **Kur’an-ı Kerim (604 Sayfa Mushaf Kitabı • 114 Sure • 30 Cüz):** Gerçek Kur’an kitabı gibi sayfa sayfa art arda akıcı okuma, kaldığı sayfa/ayetten devam etme, Arapça/Türkçe harf boyutu ve satır aralığı ayarı, Diyanet Meali, 4 erkek kâri otomatik sayfa çevirmeli tilavet.
- **Canlı Kâbe & Medine (24/7):** Reklamsız ve bağlantısız saf canlı video + 6 canlı Kur’an radyosu.
- **Büyük İslam İlmihali:** 9 bölüm, 32 & 54 Farz, namaz rekât tablosu, Zekât hesaplayıcı.
- **Sahih Hadisler:** Her Gün Bir Hadis + Hadis Ara (Kütüb-i Sitte & Riyâzü’s-Sâlihîn, 60 kaynaklı sahih hadis).
- **252 Benzersiz Dua + 683 Yerel Doğal Ses (MP3):** Sıfır tekrar, sıfır robot sesi, %100 çevrimdışı.
- **Sevdiklerime Dua (Cuma, Bayram & Tüm Özel Günler):** 12 mübarek gün + 6 yakınlık kategorisinde 120 benzersiz dua; her gönderimde otomatik farklı dua sunan takip sistemi.
- **11 Dil & Otomatik RTL Desteği:** Türkçe, İngilizce, Arapça (`RTL`), Kürtçe, Almanca, Fransızca, İspanyolca, Endonezce, Rusça, Urduca (`RTL`), Malayca — 11 dilde canlı arayüz + 11 dilde otomatik Kur’an-ı Kerim meali.
- **12 Ücretsiz Tema & Çoklu Yazı Tipi.**

## Geliştirme ve Yeni Sürüm Paketleme

```bash
# Kurulum
npm install --legacy-peer-deps

# Geliştirme sunucusu
PORT=3005 npm run dev

# Web + Android + iPhone (iOS) derleme ve senkronizasyon
npm run mobile:sync

# Numaralı sürüm dosyalarını (01..06) releases/vX.Y.Z/ altına üret
npm run release:pack
```

## Platform Paketleri (`releases/v1.3.23/`)
1. `01_Nur-u-Dua-Ezan-Vakitleri_v1.3.23_Web-PWA.zip` — Web / PWA dağıtım paketi
2. `02_Nur-u-Dua-Ezan-Vakitleri_v1.3.23_Android-Projesi.zip` — Android Studio Capacitor projesi
3. `03_Nur-u-Dua-Ezan-Vakitleri_v1.3.23_iPhone-iOS-Projesi.zip` — Xcode SwiftPM Capacitor projesi
4. `04_Nur-u-Dua-Ezan-Vakitleri_v1.3.23_Mac-Uygulamasi.zip` — macOS masaüstü başlatıcı (`.app`)
5. `05_Nur-u-Dua-Ezan-Vakitleri_v1.3.23_Windows-Uygulamasi.zip` — Windows 10/11 sıfır kurulumlu masaüstü uygulaması (`.bat`/`.vbs` + 683 ses dahil)
6. `06_Nur-u-Dua-Ezan-Vakitleri_v1.3.23_Kurulum-ve-Surum-Notlari.md` — Arkadaşlar için kurulum rehberi
7. `07_Nur-u-Dua-Ezan-Vakitleri_v1.3.23_SHA256-Kontrol.txt` — Dosya doğrulama kodları
