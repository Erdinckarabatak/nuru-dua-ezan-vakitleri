# Nur-u Dua & Ezan Vakitleri — App Store, Google Play & Arkadaşlara Test Dağıtım Rehberi

- **Uygulama Kimliği (Bundle ID / Application ID):** `com.nurudua.ezanvakitleri`
- **Güncel Sürüm:** `v1.2.12` (Yapı #18)
- **GitHub Releases (Tüm Paketler):** https://github.com/Erdinckarabatak/nuru-dua-ezan-vakitleri/releases

---

## 1) Arkadaşlara HEMEN Bugün Test İçin Gönderme (Mağaza Beklemeden)

GitHub Release sayfasından ilgili paketi indirip WhatsApp / Telegram / Google Drive ile doğrudan gönderebilirsiniz:

| Platform | Gönderilecek Paket | Arkadaşınız Nasıl Çalıştırır? |
| --- | --- | --- |
| **🪟 Windows 10 / 11** | `05_Nur-u-Dua-Ezan-Vakitleri_v1.2.12_Windows-Uygulamasi.zip` | ZIP’i klasöre çıkarır → **`Nur-u-Dua-Baslat.bat`** dosyasına çift tıklar (ayrı uygulama penceresinde açılır; 683 çevrimdışı ses dahil). İsterse `Masaustune-Kisayol-Olustur.bat` ile masaüstüne simge ekler. |
| **🍎 Mac (macOS)** | `04_Nur-u-Dua-Ezan-Vakitleri_v1.2.12_Mac-Uygulamasi.zip` | ZIP’i açar → **`Nur-u Dua & Ezan Vakitleri.app`** dosyasına **Sağ Tık → Aç** der (ilk açılışta Gatekeeper onayı için; herhangi bir kurulum gerektirmez, tüm sesler içinde gömülüdür). |
| **🌐 Web / iPhone / Android (Tek Linkle Test)** | `01_Nur-u-Dua-Ezan-Vakitleri_v1.2.12_Web-PWA.zip` | Ücretsiz bir barındırma (Vercel / Netlify / Cloudflare Pages / Render) üzerine koyduğunuzda tek bir internet linki oluşur. Arkadaşlarınız iPhone’da Safari → **Paylaş → Ana Ekrana Ekle**, Android’de Chrome → **Uygulamayı Yükle** diyerek mağaza beklemeden telefonuna kurabilir. |
| **🤖 Android (Doğrudan APK / Play)** | `02_Nur-u-Dua-Ezan-Vakitleri_v1.2.12_Android-Projesi.zip` | Android Studio ile açıp `Build → Build APK(s)` ile tek `.apk` dosyası üretip arkadaşlarınıza doğrudan gönderebilirsiniz. |
| **📱 iPhone (TestFlight / App Store)** | `03_Nur-u-Dua-Ezan-Vakitleri_v1.2.12_iPhone-iOS-Projesi.zip` | Mac’te Xcode ile açıp **TestFlight** üzerinden 10.000 kişiye kadar linkle ücretsiz iPhone testi dağıtabilirsiniz. |

---

## 2) 🍎 Apple App Store (iPhone / iPad) Başvuru Adımları

1. **Apple Developer Hesabı Açın:**
   - https://developer.apple.com/programs/ adresinden Apple Developer Program’a kaydolun (**yıllık \$99**, onay 24–48 saat).
2. **Mac’e Xcode Kurun:**
   - Mac App Store’dan ücretsiz **Xcode**’u indirin ve bir kez açıp bileşenlerin kurulmasını bekleyin.
3. **iOS Projesini Açın:**
   ```bash
   npm run mobile:ios
   ```
   *(veya `ios/App/App.xcodeproj` dosyasını Xcode ile açın)*
4. **İmzalama (Signing) & Uygulama Kimliği:**
   - Xcode sol panelde **App** projesine tıklayın → **Signing & Capabilities** sekmesine geçin.
   - **Team** olarak kendi Apple Developer hesabınızı seçin.
   - **Bundle Identifier:** `com.nurudua.ezanvakitleri`
   - **Version / Build:** `1.2.12` / `18`
5. **Arşivle ve App Store Connect’e Gönder:**
   - Üst hedef cihazı **Any iOS Device (arm64)** seçin.
   - Menüden **Product → Archive** tıklayın.
   - Açılan **Organizer** penceresinde **Distribute App → App Store Connect → Upload** adımlarını tamamlayın.
6. **Önce TestFlight (Arkadaşlara iPhone Testi), Sonra App Store:**
   - https://appstoreconnect.apple.com adresine girin → **Apps → + New App** (`com.nurudua.ezanvakitleri`).
   - **TestFlight** sekmesinden oluşturduğunuz genel linki arkadaşlarınıza atın (iPhone’larına TestFlight ile 1 tıkta kurarlar).
   - **App Store** sekmesinde ekran görüntülerini (iPhone 6.7"), kısa açıklamayı, ücretsiz fiyatlandırmayı ve gizlilik politikası bağlantısını ekleyip **Add for Review → Submit** deyin (inceleme genelde 24–48 saat sürer).

---

## 3) 🤖 Google Play Store (Android) Başvuru Adımları

1. **Google Play Console Hesabı Açın:**
   - https://play.google.com/console adresinden geliştirici hesabı açın (**tek seferlik \$25**, kimlik doğrulaması gerekir).
2. **Android Studio Kurun:**
   - https://developer.android.com/studio adresinden ücretsiz **Android Studio**’yu kurun.
3. **Android Projesini Açın:**
   ```bash
   npm run mobile:android
   ```
   *(veya `android/` klasörünü Android Studio ile açın)*
4. **İmzalı Mağaza Paketi (`.aab`) ve Test `.apk` Üretin:**
   - **Arkadaşlara doğrudan Android testi için:** `Build → Build Bundle(s) / APK(s) → Build APK(s)` → oluşan `app-debug.apk` dosyasını gönderebilirsiniz.
   - **Google Play Store için:** `Build → Generate Signed Bundle / APK → Android App Bundle (.aab)` seçin.
   - İlk seferde **Create new...** ile bir **Keystore (`.jks`)** dosyası oluşturun ve **şifreyle birlikte yedekleyin** (sonraki tüm güncellemelerde aynı anahtar gerekir!).
5. **Google Play Console’da Yayınlayın:**
   - **Create app** → Ad: *Nur-u Dua & Ezan Vakitleri*, Tür: *App*, Ücretsiz.
   - **Store listing** ekran görüntülerini, uygulama ikonunu (512×512) ve açıklamayı yükleyin.
   - **Data safety / Privacy policy** formunu doldurun (kişisel veri toplanmıyor, reklam yok).
   - **Closed testing (Kapalı Test):** Bireysel hesaplarda Google, yayından önce en az **12 testçinin 14 gün boyunca** uygulamayı test etmesini ister — arkadaşlarınızın Gmail adreslerini ekleyip `.aab` yükleyerek bu adımı tamamlayabilirsiniz.
   - 14 gün sonunda **Production → Submit for review** ile Google Play’de herkese açılır.
