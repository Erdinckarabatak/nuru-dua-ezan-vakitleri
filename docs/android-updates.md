# Android güncellemeleri

Nur-u Dua'nın Android test dağıtımı GitHub Releases üzerinden yapılır. Güncelleme kartı ana Ayarlar ekranında ve ezan ayarlarında görünür. APK ancak kullanıcı indirme bağlantısına dokunursa indirilir. Kurulum Android tarafından yapılır.

## Yeni test sürümü

1. Android yapı numarasını `android/app/build.gradle`, `src/version.ts` ve `VERSION.json` içindeki Android alanında birlikte yükselt. iOS yapı numarasını kendi arşiviyle eşleştir.
2. `npm run lint`, `npm test` ve `npm run build` komutlarını çalıştır. `npx cap copy android` ile Android web dosyalarını yenile.
3. Android klasöründe `./gradlew -PnurGithubPreview=true :app:assembleDebug` komutuyla mevcut test cihazlarının imzasını koruyan, hata ayıklaması kapalı bir APK oluştur. Test anahtarı yalnızca test dağıtımı için kullanılır. Anahtar dosyalarını ve parolaları depoya koyma.
4. `apksigner verify --print-certs` ile önceki test paketinin imzasıyla eşleştiğini kontrol et. `aapt dump badging` çıktısında doğru paket kimliğini ve yapı numarasını doğrula. Temiz kurulum testi için `python3 scripts/test-android-install.py APK_DOSYASI --build YAPI_NUMARASI` komutunu kullan. Önceki APK'nın üzerinden veri silmeden yükseltmeyi ayrıca dene.
5. GitHub sürüm etiketini `android-v1.3.24-b54`, dosya adını `Nur-u-Dua-v1.3.24-b54.apk` biçiminde oluştur. Numaraları gerçek sürüme göre değiştir. Dosyayı sürüme ekle ve yayımladıktan sonra indirme bağlantısını ve SHA-256 değerini doğrula.
6. Android uygulamasında güncelleme kontrolünü iki ayar ekranından da dene. Uygulama son 20 GitHub sürümünde aynı depoya ait tamamlanmış APK'ları tarar ve en yüksek yapı numarasını karşılaştırır. Taslaklar görünmez. Android 53 ve öncesi için ilk geçiş doğrudan APK bağlantısıyla yapılır.
