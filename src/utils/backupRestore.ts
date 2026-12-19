// Nur-u Dua & Ezan Programı — Tek Tıkla Veri Yedekleme & Geri Yükleme (JSON)

export interface BackupPayload {
  app: string;
  schemaVersion: number;
  exportedAt: string;
  data: Record<string, string>;
}

const ALLOWED_KEY_PREFIXES = ['nur_', 'nuru_'];

export function isAllowedBackupKey(key: string): boolean {
  return ALLOWED_KEY_PREFIXES.some((prefix) => key.startsWith(prefix));
}

export function buildBackupPayload(storage: Pick<Storage, 'length' | 'key' | 'getItem'>): BackupPayload {
  const data: Record<string, string> = {};
  for (let i = 0; i < storage.length; i++) {
    const k = storage.key(i);
    if (!k || !isAllowedBackupKey(k)) continue;
    const v = storage.getItem(k);
    if (typeof v === 'string') {
      data[k] = v;
    }
  }
  return {
    app: 'Nur-u Dua & Ezan Programı',
    schemaVersion: 1,
    exportedAt: new Date().toISOString(),
    data,
  };
}

export function parseBackupPayload(rawJson: string): Record<string, string> {
  const parsed = JSON.parse(rawJson);
  if (!parsed || typeof parsed !== 'object' || !parsed.data || typeof parsed.data !== 'object') {
    throw new Error('Geçersiz yedek dosyası biçimi.');
  }
  const clean: Record<string, string> = {};
  for (const [k, v] of Object.entries(parsed.data)) {
    if (isAllowedBackupKey(k) && typeof v === 'string') {
      clean[k] = v;
    }
  }
  if (Object.keys(clean).length === 0) {
    throw new Error('Yedek dosyasında geri yüklenecek geçerli veri bulunamadı.');
  }
  return clean;
}

export function downloadUserBackupFile(): number {
  const payload = buildBackupPayload(window.localStorage);
  const json = JSON.stringify(payload, null, 2);
  const blob = new Blob([json], { type: 'application/json;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const dateTag = new Date().toISOString().slice(0, 10);
  const a = document.createElement('a');
  a.href = url;
  a.download = `nuru-dua-yedek-${dateTag}.json`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  setTimeout(() => URL.revokeObjectURL(url), 1000);
  return Object.keys(payload.data).length;
}

export function restoreUserBackupFromJson(rawJson: string): number {
  const entries = parseBackupPayload(rawJson);
  for (const [k, v] of Object.entries(entries)) {
    window.localStorage.setItem(k, v);
  }
  return Object.keys(entries).length;
}
