import { execSync } from 'child_process';
import crypto from 'crypto';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');

const pkg = JSON.parse(fs.readFileSync(path.join(ROOT, 'package.json'), 'utf-8'));
const version = pkg.version || '1.0.0';
const tag = `v${version}`;
const releaseDir = path.join(ROOT, 'releases', tag);

console.log(`\n📦 Nur-u Dua & Ezan Vakitleri ${tag} — Numaralı Sürüm Paketleyici\n`);

// 1. Önce Web + Android + iOS tam senkronize derleme
console.log('1/5) Web, Android ve iPhone (iOS) derleniyor ve senkronize ediliyor...');
execSync('npm run lint && npm run mobile:sync', { cwd: ROOT, stdio: 'inherit' });

fs.rmSync(releaseDir, { recursive: true, force: true });
fs.mkdirSync(releaseDir, { recursive: true });

const prefix = `Nur-u-Dua-Ezan-Vakitleri_${tag}`;
const f01 = `01_${prefix}_Web-PWA.zip`;
const f02 = `02_${prefix}_Android-Projesi.zip`;
const f03 = `03_${prefix}_iPhone-iOS-Projesi.zip`;
const f04 = `04_${prefix}_Mac-Uygulamasi.zip`;
const f05 = `05_${prefix}_Windows-Uygulamasi.zip`;
const f06 = `06_${prefix}_Kurulum-ve-Surum-Notlari.md`;
const f07 = `07_${prefix}_SHA256-Kontrol.txt`;

// 2. 01 — Web / PWA Paketi (dist + server.js + package.json + manifest)
console.log(`2/6) ${f01} oluşturuluyor...`);
execSync(
  `zip -rq "${path.join(releaseDir, f01)}" dist server.js package.json capacitor.config.ts VERSION.json CHANGELOG.md README.md -x "*.DS_Store"`,
  { cwd: ROOT, stdio: 'inherit' }
);

// 3. 02 — Android Projesi (683 yerel MP3 ve arka plan izinleri dahil)
console.log(`3/6) ${f02} oluşturuluyor...`);
execSync(
  `zip -rq "${path.join(releaseDir, f02)}" android capacitor.config.ts VERSION.json -x "android/build/*" "android/.gradle/*" "android/app/build/*" "*.DS_Store"`,
  { cwd: ROOT, stdio: 'inherit' }
);

// 4. 03 — iPhone / iOS Projesi (683 yerel MP3 ve arka plan ses/bildirim izinleri dahil)
console.log(`4/6) ${f03} oluşturuluyor...`);
execSync(
  `zip -rq "${path.join(releaseDir, f03)}" ios capacitor.config.ts VERSION.json -x "ios/App/DerivedData/*" "*.DS_Store"`,
  { cwd: ROOT, stdio: 'inherit' }
);

// 5. 04 — Mac Taşınabilir Masaüstü Uygulaması (.app — dist + 683 MP3 + win-server.mjs gömülü, her Mac'te bağımsız çalışır)
console.log(`5/6) ${f04} oluşturuluyor...`);
const macStageRoot = path.join(releaseDir, '_mac_stage');
const macAppBundle = path.join(macStageRoot, 'Nur-u Dua & Ezan Vakitleri.app');
const macAppPayload = path.join(macAppBundle, 'Contents', 'Resources', 'app');
fs.rmSync(macStageRoot, { recursive: true, force: true });
fs.cpSync(path.join(ROOT, 'mac-app', 'Nur-u Dua & Ezan Vakitleri.app'), macAppBundle, { recursive: true });
fs.mkdirSync(macAppPayload, { recursive: true });
fs.cpSync(path.join(ROOT, 'dist'), path.join(macAppPayload, 'dist'), { recursive: true });
fs.copyFileSync(
  path.join(ROOT, 'windows-app', 'Nur-u Dua & Ezan Vakitleri', 'win-server.mjs'),
  path.join(macAppPayload, 'win-server.mjs')
);
fs.copyFileSync(path.join(ROOT, 'VERSION.json'), path.join(macAppPayload, 'VERSION.json'));
fs.chmodSync(path.join(macAppBundle, 'Contents', 'MacOS', 'launch'), 0o755);
execSync(
  `zip -rq "${path.join(releaseDir, f04)}" "Nur-u Dua & Ezan Vakitleri.app" -x "*.DS_Store"`,
  { cwd: macStageRoot, stdio: 'inherit' }
);
fs.rmSync(macStageRoot, { recursive: true, force: true });

// 6. 05 — Windows 10/11 Sıfır Kurulumlu Masaüstü Uygulaması (dist + 683 MP3 + win-server.mjs + .bat/.vbs)
console.log(`6/6) ${f05} oluşturuluyor...`);
const winStageRoot = path.join(releaseDir, '_win_stage');
const winAppStage = path.join(winStageRoot, 'Nur-u Dua & Ezan Vakitleri');
fs.rmSync(winStageRoot, { recursive: true, force: true });
fs.cpSync(path.join(ROOT, 'windows-app', 'Nur-u Dua & Ezan Vakitleri'), winAppStage, { recursive: true });
fs.cpSync(path.join(ROOT, 'dist'), path.join(winAppStage, 'dist'), { recursive: true });
fs.copyFileSync(path.join(ROOT, 'VERSION.json'), path.join(winAppStage, 'VERSION.json'));
execSync(
  `zip -rq "${path.join(releaseDir, f05)}" "Nur-u Dua & Ezan Vakitleri" -x "*.DS_Store"`,
  { cwd: winStageRoot, stdio: 'inherit' }
);
fs.rmSync(winStageRoot, { recursive: true, force: true });

// 7. 06 — Kurulum ve Deneme Sürümü Rehberi (Arkadaşlar İçin)
const guide = `# Nur-u Dua & Ezan Vakitleri — ${tag} Deneme Sürümü Kurulum Rehberi

- **Sürüm:** \`${tag}\`
- **Tarih:** ${new Date().toISOString().slice(0, 10)}
- **Ücret / Reklam:** %100 Ücretsiz ve Reklamsız
- **GitHub Deposu:** https://github.com/Erdinckarabatak/nuru-dua-ezan-vakitleri

---

## Numaralı Dağıtım Dosyaları (${tag})

| No | Dosya Adı | İçerik ve Kullanım |
| --- | --- | --- |
| **01** | \`${f01}\` | **Web / PWA Paketi:** Sunucuya yüklemek veya bilgisayarda çalıştırmak için (\`NODE_ENV=production PORT=3005 node server.js\`). Telefondan tarayıcıda açıp "Ana Ekrana Ekle" diyerek uygulama gibi kurulabilir. |
| **02** | \`${f02}\` | **Android Projesi:** Android Studio ile açıp tek tıkla telefona yükleme veya imzalı APK / AAB üretme paketi (683 çevrimdışı ses ve arka plan ezan izinleri dahil). |
| **03** | \`${f03}\` | **iPhone (iOS) Projesi:** Mac’te Xcode ile açıp iPhone’a veya TestFlight’a yükleme paketi (683 çevrimdışı ses ve arka plan ses/bildirim izinleri dahil). |
| **04** | \`${f04}\` | **Mac Masaüstü Uygulaması:** Zipten çıkarıp \`Nur-u Dua & Ezan Vakitleri.app\` dosyasına çift tıklayarak Mac’te masaüstü uygulaması olarak çalıştırma paketi. |
| **05** | \`${f05}\` | **Windows 10/11 Masaüstü Uygulaması:** Zipten çıkarıp \`Nur-u-Dua-Baslat.bat\` dosyasına çift tıklayarak kurulumsuz (npm gerektirmez, 683 çevrimdışı ses dahil) ayrı masaüstü penceresinde çalıştırma + tek tıkla Masaüstü kısayolu. |
| **06** | \`${f06}\` | Bu kurulum ve sürüm notları rehberi. |
| **07** | \`${f07}\` | Tüm dosyaların boyut ve SHA-256 doğrulama kodları. |

---

## Yeni Güncelleme Nasıl Çıkarılır?

1. \`package.json\`, \`src/version.ts\` ve \`VERSION.json\` içindeki sürüm numarasını artırın.
2. Değişiklikleri \`CHANGELOG.md\` dosyasına ekleyin.
3. Aşağıdaki tek komutu çalıştırın:
   \`\`\`bash
   npm run release:pack
   \`\`\`
4. GitHub’a gönderip sürüm etiketi açın:
   \`\`\`bash
   git add -A && git commit -m "release: ${tag}"
   git tag -a ${tag} -m "Nur-u Dua & Ezan Vakitleri ${tag}"
   git push origin main --tags
   \`\`\`
`;
fs.writeFileSync(path.join(releaseDir, f06), guide, 'utf-8');

// 8. 07 — SHA-256 Kontrol Dosyası ve Boyut Özeti
const filesToHash = [f01, f02, f03, f04, f05, f06];
const checksumLines = [
  `# Nur-u Dua & Ezan Vakitleri — ${tag} SHA-256 Doğrulama Listesi`,
  `# Oluşturulma Tarihi: ${new Date().toISOString()}`,
  '',
];

for (const fname of filesToHash) {
  const full = path.join(releaseDir, fname);
  const buf = fs.readFileSync(full);
  const hash = crypto.createHash('sha256').update(buf).digest('hex');
  const mb = (buf.length / (1024 * 1024)).toFixed(2);
  checksumLines.push(`${hash}  ${fname}  (${mb} MB)`);
}
fs.writeFileSync(path.join(releaseDir, f07), checksumLines.join('\n') + '\n', 'utf-8');

console.log(`\n✅ ${tag} tüm numaralı paketler başarıyla oluşturuldu: ${releaseDir}\n`);
for (const line of checksumLines.slice(3)) {
  console.log('  ' + line);
}
