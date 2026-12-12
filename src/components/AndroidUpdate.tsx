import { useState } from 'react';
import { Capacitor, CapacitorHttp } from '@capacitor/core';
import { Download, RefreshCw } from 'lucide-react';
import type { LanguageCode } from '../data/translations';
import { APP_BUILD_NUMBER, APP_VERSION } from '../version';
import { androidUpdate, RELEASES_API, RELEASES_PAGE, type AndroidRelease } from '../utils/androidUpdate';

const labels = {
  tr: ['Uygulama güncellemesi', 'Güncellemeleri kontrol et', 'Kontrol ediliyor…', 'Uygulaman güncel.', 'Yeni sürüm', 'GitHub’dan APK indir', 'Güncelleme kontrol edilemedi.', 'GitHub sürümlerini aç'],
  en: ['App update', 'Check for updates', 'Checking…', 'You are up to date.', 'New version', 'Download APK from GitHub', 'Could not check for updates.', 'Open GitHub releases'],
  ar: ['تحديث التطبيق', 'التحقق من التحديثات', 'جارٍ التحقق…', 'لديك أحدث إصدار.', 'إصدار جديد', 'تنزيل APK من GitHub', 'تعذّر التحقق من التحديثات.', 'عرض إصدارات GitHub'],
  de: ['App-Update', 'Nach Updates suchen', 'Suche läuft…', 'Die App ist aktuell.', 'Neue Version', 'APK von GitHub laden', 'Updates konnten nicht geprüft werden.', 'GitHub-Versionen öffnen'],
  fr: ['Mise à jour', 'Vérifier les mises à jour', 'Vérification…', 'L’application est à jour.', 'Nouvelle version', 'Télécharger l’APK sur GitHub', 'Vérification impossible.', 'Voir les versions sur GitHub'],
  es: ['Actualización', 'Buscar actualizaciones', 'Buscando…', 'La aplicación está al día.', 'Nueva versión', 'Descargar APK de GitHub', 'No se pudo comprobar la actualización.', 'Ver versiones en GitHub'],
  ru: ['Обновление приложения', 'Проверить обновления', 'Проверка…', 'Установлена последняя версия.', 'Новая версия', 'Скачать APK с GitHub', 'Не удалось проверить обновления.', 'Открыть выпуски на GitHub'],
  ur: ['ایپ کی تازہ کاری', 'اپ ڈیٹ چیک کریں', 'جانچ جاری ہے…', 'ایپ تازہ ترین ہے۔', 'نیا ورژن', 'GitHub سے APK ڈاؤن لوڈ کریں', 'اپ ڈیٹ چیک نہیں ہو سکی۔', 'GitHub پر ورژن دیکھیں'],
};

export function AndroidUpdate({lang = 'tr'}: {lang?: LanguageCode}) {
  const [result, setResult] = useState<'idle' | 'checking' | 'current' | 'error' | AndroidRelease>('idle');
  if (Capacitor.getPlatform() !== 'android') return null;
  const t = labels[lang as keyof typeof labels] ?? labels.en;
  const busy = result === 'checking';
  async function check() {
    if (busy) return;
    setResult('checking');
    try {
      const response = await CapacitorHttp.get({
        url: RELEASES_API, headers: {Accept: 'application/vnd.github+json', 'Cache-Control': 'no-cache'},
        connectTimeout: 8000, readTimeout: 12000, responseType: 'json',
      });
      if (response.status !== 200) throw new Error('GitHub request failed');
      const payload = typeof response.data === 'string' ? JSON.parse(response.data) : response.data;
      setResult(androidUpdate(payload, APP_BUILD_NUMBER) ?? 'current');
    } catch {
      setResult('error');
    }
  }
  return (
    <section data-android-update className="t-subtle rounded-2xl border p-3 text-xs">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h4 className="text-sm font-bold">{t[0]}</h4>
        <bdi dir="ltr" className="font-semibold">v{APP_VERSION} (#{APP_BUILD_NUMBER})</bdi>
      </div>
      <button type="button" disabled={busy} onClick={check}
        className="t-accent-btn mt-2 flex w-full items-center justify-center gap-2 rounded-xl px-3 py-2.5 font-bold disabled:opacity-70">
        <RefreshCw aria-hidden="true" className={'h-4 w-4 shrink-0 ' + (busy ? 'animate-spin' : '')} />
        {busy ? t[2] : t[1]}
      </button>
      <div role="status" aria-live="polite">
        {result === 'current' && <p className="mt-2">{t[3]}</p>}
        {result === 'error' && <p className="mt-2">{t[6]} <a className="font-semibold underline" href={RELEASES_PAGE} rel="noreferrer">{t[7]}</a></p>}
        {typeof result === 'object' && <>
          <p className="mt-2">{t[4]} <bdi dir="ltr">v{result.version} (#{result.build})</bdi></p>
          <a className="mt-2 flex items-center justify-center gap-2 rounded-xl border px-3 py-2.5 font-bold underline"
            href={result.url} rel="noreferrer"><Download aria-hidden="true" className="h-4 w-4" />{t[5]}</a>
        </>}
      </div>
    </section>
  );
}
