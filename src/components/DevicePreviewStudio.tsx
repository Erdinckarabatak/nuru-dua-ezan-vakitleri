import React, { useState } from 'react';
import { Laptop, Monitor, ShieldCheck, Smartphone, TabletSmartphone } from 'lucide-react';

export const DevicePreviewStudio: React.FC = () => {
  const [device, setDevice] = useState<'iphone' | 'android' | 'mac' | 'windows'>('iphone');
  const appUrl =
    typeof window !== 'undefined' ? `${window.location.origin}/?embedded=1` : 'http://localhost:3005/?embedded=1';

  return (
    <div className="max-w-6xl mx-auto space-y-6 pb-20 animate-fadeIn">
      {/* Başlık */}
      <div className="t-hero rounded-3xl p-6 border border-white/10 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <span className="text-[11px] font-bold uppercase tracking-widest opacity-80">
              Çoklu Platform Canlı Önizleme Stüdyosu
            </span>
            <h2 className="text-2xl font-extrabold mt-0.5">
              iPhone • Android • Mac • Windows Uygulama Önizlemesi
            </h2>
            <p className="text-xs opacity-85 mt-1">
              Nur-u Dua &amp; Ezan Vakitleri uygulamasının iPhone, Android, Mac ve Windows bilgisayarlarda
              gerçek boyutlarında nasıl göründüğünü canlı test edin.
            </p>
          </div>
        </div>

        {/* Cihaz Seçici */}
        <div className="flex flex-wrap gap-2 pt-1">
          {(
            [
              { id: 'iphone', label: 'iPhone 16 Pro (iOS)', icon: Smartphone },
              { id: 'android', label: 'Android Telefon (Pixel / Samsung)', icon: TabletSmartphone },
              { id: 'mac', label: 'Mac Masaüstü (macOS App)', icon: Laptop },
              { id: 'windows', label: 'Windows 11 PC (Masaüstü App)', icon: Monitor },
            ] as const
          ).map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setDevice(item.id)}
                className={`px-4 py-2.5 rounded-2xl text-xs font-bold flex items-center space-x-2 transition-all cursor-pointer ${
                  device === item.id
                    ? 'bg-white text-slate-950 shadow'
                    : 'bg-white/10 hover:bg-white/20 text-white'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{item.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* CANLI CİHAZ ÇERÇEVESİ */}
      <div className="flex justify-center py-2">
        {device === 'iphone' && (
          <div className="relative w-[390px] h-[780px] rounded-[54px] bg-[#141416] p-3 shadow-2xl border-[5px] border-[#33363b] flex flex-col">
            {/* Dynamic Island & iOS Status Bar */}
            <div className="relative h-9 px-6 flex items-center justify-between text-[11px] font-bold text-white shrink-0">
              <span>09:41</span>
              <div className="w-28 h-6 bg-black rounded-full border border-white/10 flex items-center justify-end pr-2">
                <div className="w-2.5 h-2.5 rounded-full bg-[#1a2b4c]" />
              </div>
              <span>5G • 100%</span>
            </div>

            <div className="flex-1 rounded-[38px] overflow-hidden bg-white">
              <iframe
                src={appUrl}
                title="iPhone Canlı Önizleme"
                className="w-full h-full border-0"
              />
            </div>

            {/* iOS Home Bar */}
            <div className="h-5 flex items-center justify-center shrink-0">
              <div className="w-32 h-1 rounded-full bg-white/50" />
            </div>
          </div>
        )}

        {device === 'android' && (
          <div className="relative w-[392px] h-[780px] rounded-[42px] bg-[#18191c] p-2.5 shadow-2xl border-[4px] border-[#3c4043] flex flex-col">
            {/* Android Punch-hole Status Bar */}
            <div className="h-8 px-5 flex items-center justify-between text-[11px] font-semibold text-white shrink-0">
              <span>12:30</span>
              <div className="w-3.5 h-3.5 rounded-full bg-black border border-white/15" />
              <span>Wi-Fi • 98%</span>
            </div>

            <div className="flex-1 rounded-[30px] overflow-hidden bg-white">
              <iframe
                src={appUrl}
                title="Android Canlı Önizleme"
                className="w-full h-full border-0"
              />
            </div>

            {/* Android Gesture Bar */}
            <div className="h-5 flex items-center justify-center shrink-0">
              <div className="w-24 h-1 rounded-full bg-white/40" />
            </div>
          </div>
        )}

        {device === 'mac' && (
          <div className="w-full max-w-5xl h-[680px] rounded-2xl bg-[#1c1d20] border border-[#3a3d42] shadow-2xl overflow-hidden flex flex-col">
            {/* macOS Titlebar */}
            <div className="h-10 px-4 bg-[#25272b] border-b border-white/10 flex items-center justify-between text-xs text-white/80 shrink-0">
              <div className="flex items-center space-x-2">
                <span className="w-3 h-3 rounded-full bg-[#ff5f56]" />
                <span className="w-3 h-3 rounded-full bg-[#ffbd2e]" />
                <span className="w-3 h-3 rounded-full bg-[#27c93f]" />
              </div>
              <div className="font-semibold">Nur-u Dua &amp; Ezan Vakitleri — macOS Uygulaması</div>
              <div className="w-12" />
            </div>

            <div className="flex-1 bg-white">
              <iframe
                src={appUrl}
                title="Mac Canlı Önizleme"
                className="w-full h-full border-0"
              />
            </div>
          </div>
        )}
        {device === 'windows' && (
          <div className="w-full max-w-5xl h-[680px] rounded-xl bg-[#191b1f] border border-[#3a3f47] shadow-2xl overflow-hidden flex flex-col">
            {/* Windows 11 Titlebar */}
            <div className="h-10 px-4 bg-[#20232a] border-b border-white/10 flex items-center justify-between text-xs text-white/90 shrink-0">
              <div className="flex items-center space-x-2 font-semibold">
                <span>🕌</span>
                <span>Nur-u Dua &amp; Ezan Vakitleri — Windows Masaüstü Uygulaması</span>
              </div>
              <div className="flex items-center space-x-3">
                <span className="opacity-60 px-1.5">—</span>
                <span className="opacity-60 px-1.5">▢</span>
                <span className="opacity-70 px-1.5">✕</span>
              </div>
            </div>

            <div className="flex-1 bg-white">
              <iframe
                src={appUrl}
                title="Windows Canlı Önizleme"
                className="w-full h-full border-0"
              />
            </div>
          </div>
        )}
      </div>

      {/* Paketleme ve Kurulum Özeti */}
      <div className="t-card rounded-3xl p-5 border grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 text-xs">
        <div className="space-y-1">
          <div className="font-bold text-sm flex items-center space-x-1.5">
            <ShieldCheck className="w-4 h-4 text-emerald-500" />
            <span>Android Paketi (Capacitor)</span>
          </div>
          <p className="t-muted">
            <code>android/</code> klasörü oluşturuldu; arka plan ezan servisi, kesin alarm
            (<code>SCHEDULE_EXACT_ALARM</code>), bildirim ve GPS konum izinleri tanımlandı. Android Studio
            ile doğrudan APK / AAB üretilebilir.
          </p>
        </div>

        <div className="space-y-1">
          <div className="font-bold text-sm flex items-center space-x-1.5">
            <ShieldCheck className="w-4 h-4 text-emerald-500" />
            <span>iPhone / iOS Paketi (Capacitor)</span>
          </div>
          <p className="t-muted">
            <code>ios/</code> klasörü oluşturuldu; <code>UIBackgroundModes</code> (arka plan ses &amp; bildirim)
            ve konum izinleri eklendi. Xcode ile doğrudan iPhone simülatöründe çalıştırılıp App Store’a yüklenebilir.
          </p>
        </div>

        <div className="space-y-1">
          <div className="font-bold text-sm flex items-center space-x-1.5">
            <ShieldCheck className="w-4 h-4 text-emerald-500" />
            <span>Mac Uygulaması (.app &amp; PWA)</span>
          </div>
          <p className="t-muted">
            Proje içinde çift tıklanabilir <code>mac-app/Nur-u Dua &amp; Ezan Vakitleri.app</code> masaüstü
            uygulaması oluşturuldu; ayrıca Safari/Chrome’dan “Dock’a / Ana Ekrana Ekle” ile doğrudan kurulabilir.
          </p>
        </div>

        <div className="space-y-1">
          <div className="font-bold text-sm flex items-center space-x-1.5">
            <ShieldCheck className="w-4 h-4 text-emerald-500" />
            <span>Windows 10/11 Uygulaması (.bat)</span>
          </div>
          <p className="t-muted">
            <code>windows-app/</code> paketi kurulumsuz çalışır: zipten çıkarıp{' '}
            <code>Nur-u-Dua-Baslat.bat</code> dosyasına çift tıklamak yeterli; ayrı pencere ve tek tıkla
            masaüstü kısayolu dahildir.
          </p>
        </div>
      </div>
    </div>
  );
};
