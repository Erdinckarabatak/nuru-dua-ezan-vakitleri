// Günlük Namaz & Oruç Takibi, Hanımlar İçin Mazeret (Özel Gün) Modu ve 30 Cüz Hatim Takibi

export type DailyPrayerKey = 'sabah' | 'ogle' | 'ikindi' | 'aksam' | 'yatsi';

export const DAILY_PRAYER_LIST: { key: DailyPrayerKey; label: string }[] = [
  { key: 'sabah', label: 'Sabah' },
  { key: 'ogle', label: 'Öğle' },
  { key: 'ikindi', label: 'İkindi' },
  { key: 'aksam', label: 'Akşam' },
  { key: 'yatsi', label: 'Yatsı' },
];

export interface DailyLogEntry {
  prayers: Record<DailyPrayerKey, boolean>;
  fasted: boolean;
  excused?: boolean;
}

export interface IbadetTrackerState {
  logs: Record<string, DailyLogEntry>;
  excusedMode: boolean;
  pauseAlertsInExcused: boolean;
  hatimCompletedJuz: number[];
  totalHatims: number;
}

export const IBADET_TRACKER_STORAGE_KEY = 'nur_ibadet_tracker_v1';
export const IBADET_TRACKER_EVENT = 'nur-ibadet-tracker-changed';

export function emptyDailyLog(excused = false): DailyLogEntry {
  return {
    prayers: { sabah: false, ogle: false, ikindi: false, aksam: false, yatsi: false },
    fasted: false,
    excused,
  };
}

export function getLocalDateISO(date: Date = new Date()): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function getRecentDateISOs(todayISO: string, count = 7): string[] {
  const [y, m, d] = todayISO.split('-').map(Number);
  const base = new Date(y, (m || 1) - 1, d || 1);
  const result: string[] = [];
  for (let i = count - 1; i >= 0; i--) {
    const dt = new Date(base);
    dt.setDate(base.getDate() - i);
    result.push(getLocalDateISO(dt));
  }
  return result;
}

export function countCompletedPrayers(entry?: DailyLogEntry): number {
  if (!entry) return 0;
  return DAILY_PRAYER_LIST.reduce((acc, p) => acc + (entry.prayers?.[p.key] ? 1 : 0), 0);
}

// 5 vakit tamamlanan veya mazeretli (muaf) işaretlenen kesintisiz gün serisini hesaplar
export function calculatePrayerStreak(logs: Record<string, DailyLogEntry>, todayISO: string): number {
  const [y, m, d] = todayISO.split('-').map(Number);
  const cursor = new Date(y, (m || 1) - 1, d || 1);
  let streak = 0;

  for (let i = 0; i < 365; i++) {
    const iso = getLocalDateISO(cursor);
    const entry = logs[iso];
    const doneAll = countCompletedPrayers(entry) === 5;
    const isExcused = Boolean(entry?.excused);

    if (doneAll || isExcused) {
      streak++;
      cursor.setDate(cursor.getDate() - 1);
    } else if (i === 0) {
      // Bugün henüz bitmediyse dünden devam eden seriyi göster
      cursor.setDate(cursor.getDate() - 1);
    } else {
      break;
    }
  }
  return streak;
}

export function loadIbadetTracker(): IbadetTrackerState {
  const fallback: IbadetTrackerState = {
    logs: {},
    excusedMode: false,
    pauseAlertsInExcused: true,
    hatimCompletedJuz: [],
    totalHatims: 0,
  };
  try {
    const raw = localStorage.getItem(IBADET_TRACKER_STORAGE_KEY);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw);
    return {
      logs: parsed?.logs && typeof parsed.logs === 'object' ? parsed.logs : {},
      excusedMode: Boolean(parsed?.excusedMode),
      pauseAlertsInExcused: parsed?.pauseAlertsInExcused !== false,
      hatimCompletedJuz: Array.isArray(parsed?.hatimCompletedJuz)
        ? parsed.hatimCompletedJuz.filter((n: any) => Number.isInteger(n) && n >= 1 && n <= 30)
        : [],
      totalHatims: Math.max(0, Number(parsed?.totalHatims) || 0),
    };
  } catch {
    return fallback;
  }
}

export function saveIbadetTracker(state: IbadetTrackerState): void {
  try {
    localStorage.setItem(IBADET_TRACKER_STORAGE_KEY, JSON.stringify(state));
    if (typeof window !== 'undefined') {
      window.dispatchEvent(new Event(IBADET_TRACKER_EVENT));
    }
  } catch {}
}
