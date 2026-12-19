// Ortak Ezan Vakti, Hesaplama Ölçüsü ve İş Yeri / Sessiz / Kerahet Uyarı Ayarları
import { CalcMethodId, HighLatRuleId, MadhhabId } from '../data/adhanData';

export type EzanSoundMode = 'adhan' | 'chime' | 'silent';

export type WorkAlarmToneId =
  | 'soft-chime'
  | 'crystal-bell'
  | 'ney-hum'
  | 'water-drop'
  | 'double-tap'
  | 'mosque-gong';

export interface WorkAlarmToneOption {
  id: WorkAlarmToneId;
  name: string;
  desc: string;
}

export const WORK_ALARM_TONES: WorkAlarmToneOption[] = [
  {
    id: 'soft-chime',
    name: '🔔 Nazik Ofis Çanı',
    desc: 'Kısa ve kibar 2 notalı klasik ofis uyarısı',
  },
  {
    id: 'crystal-bell',
    name: '✨ Kristal Zil',
    desc: 'Berrak ve zarif 3 notalı hafif yankılı zil',
  },
  {
    id: 'ney-hum',
    name: '🎵 Ney Esintisi',
    desc: 'Yumuşak ve sakin manevi üfleme tonu',
  },
  {
    id: 'water-drop',
    name: '💧 Su Damlası',
    desc: 'Ferah, dikkat çekici ama rahatsız etmeyen damla sesi',
  },
  {
    id: 'double-tap',
    name: '📳 Çift Nazik Uyarı',
    desc: 'Toplantı ve sessiz ofisler için 2 kısa yumuşak vuruş',
  },
  {
    id: 'mosque-gong',
    name: '🕌 Derin Huzur Tonu',
    desc: 'Kerahet ve vakit farkındalığı için sıcak derin akor',
  },
];

export const EZAN_SETTINGS_EVENT = 'nur-ezan-settings-changed';

export interface EzanSharedSettings {
  method: CalcMethodId;
  madhhab: MadhhabId;
  highLat: HighLatRuleId;
  preAlertMin: number;
  soundMode: EzanSoundMode;
  workAlarmTone: WorkAlarmToneId;
  kerahetAlarmTone: WorkAlarmToneId;
  kerahetAlert: boolean;
  bgNotificationsEnabled: boolean;
  autoFollowLocation: boolean;
  prayerQuietModeMin: number;
}

const VALID_ALARM_TONES = new Set<string>(WORK_ALARM_TONES.map((t) => t.id));

export function loadEzanSharedSettings(fallbackMethod: CalcMethodId = 'Turkey'): EzanSharedSettings {
  let method: CalcMethodId = fallbackMethod;
  let madhhab: MadhhabId = 'Shafi';
  let highLat: HighLatRuleId = 'Auto';
  let preAlertMin = 15;
  let soundMode: EzanSoundMode = 'adhan';
  let workAlarmTone: WorkAlarmToneId = 'soft-chime';
  let kerahetAlarmTone: WorkAlarmToneId = 'mosque-gong';
  let kerahetAlert = true;
  let bgNotificationsEnabled = true;
  let autoFollowLocation = false;
  let prayerQuietModeMin = 0;

  try {
    const m = localStorage.getItem('nur_ezan_method') as CalcMethodId | null;
    if (m) method = m;
    const md = localStorage.getItem('nur_ezan_madhhab') as MadhhabId | null;
    if (md === 'Hanafi' || md === 'Shafi') madhhab = md;
    const hl = localStorage.getItem('nur_ezan_highlat') as HighLatRuleId | null;
    if (hl) highLat = hl;
    const pa = localStorage.getItem('nur_ezan_pre_alert_min');
    if (pa !== null) preAlertMin = Number(pa) || 0;
    const sm = localStorage.getItem('nur_ezan_sound_mode') as EzanSoundMode | null;
    if (sm === 'adhan' || sm === 'chime' || sm === 'silent') {
      soundMode = sm;
    } else {
      const legacyAuto = localStorage.getItem('nur_ezan_autoplay');
      if (legacyAuto === 'false') soundMode = 'silent';
    }
    const wt = localStorage.getItem('nur_ezan_work_alarm_tone');
    if (wt && VALID_ALARM_TONES.has(wt)) workAlarmTone = wt as WorkAlarmToneId;
    const kt = localStorage.getItem('nur_ezan_kerahet_alarm_tone');
    if (kt && VALID_ALARM_TONES.has(kt)) kerahetAlarmTone = kt as WorkAlarmToneId;
    const ka = localStorage.getItem('nur_ezan_kerahet_alert');
    if (ka !== null) kerahetAlert = ka === 'true';
    const bg = localStorage.getItem('nur_ezan_bg_notifications');
    if (bg !== null) bgNotificationsEnabled = bg !== 'false';
    const af = localStorage.getItem('nur_ezan_auto_follow_loc');
    if (af !== null) autoFollowLocation = af === 'true';
    const pq = localStorage.getItem('nur_ezan_quiet_mode_min');
    if (pq !== null) prayerQuietModeMin = Math.max(0, Number(pq) || 0);
  } catch {}

  return {
    method,
    madhhab,
    highLat,
    preAlertMin,
    soundMode,
    workAlarmTone,
    kerahetAlarmTone,
    kerahetAlert,
    bgNotificationsEnabled,
    autoFollowLocation,
    prayerQuietModeMin,
  };
}

export function saveEzanSharedSettings(partial: Partial<EzanSharedSettings>) {
  try {
    if (partial.method !== undefined) localStorage.setItem('nur_ezan_method', partial.method);
    if (partial.madhhab !== undefined) localStorage.setItem('nur_ezan_madhhab', partial.madhhab);
    if (partial.highLat !== undefined) localStorage.setItem('nur_ezan_highlat', partial.highLat);
    if (partial.preAlertMin !== undefined)
      localStorage.setItem('nur_ezan_pre_alert_min', String(partial.preAlertMin));
    if (partial.soundMode !== undefined) {
      localStorage.setItem('nur_ezan_sound_mode', partial.soundMode);
      localStorage.setItem('nur_ezan_autoplay', String(partial.soundMode === 'adhan'));
    }
    if (partial.workAlarmTone !== undefined)
      localStorage.setItem('nur_ezan_work_alarm_tone', partial.workAlarmTone);
    if (partial.kerahetAlarmTone !== undefined)
      localStorage.setItem('nur_ezan_kerahet_alarm_tone', partial.kerahetAlarmTone);
    if (partial.kerahetAlert !== undefined)
      localStorage.setItem('nur_ezan_kerahet_alert', String(partial.kerahetAlert));
    if (partial.bgNotificationsEnabled !== undefined)
      localStorage.setItem('nur_ezan_bg_notifications', String(partial.bgNotificationsEnabled));
    if (partial.autoFollowLocation !== undefined)
      localStorage.setItem('nur_ezan_auto_follow_loc', String(partial.autoFollowLocation));
    if (partial.prayerQuietModeMin !== undefined)
      localStorage.setItem('nur_ezan_quiet_mode_min', String(partial.prayerQuietModeMin));
    if (typeof window !== 'undefined') {
      window.dispatchEvent(new Event(EZAN_SETTINGS_EVENT));
    }
  } catch {}
}

export function haversineDistanceKm(lat1: number, lng1: number, lat2: number, lng2: number): number {
  const toRad = (deg: number) => (deg * Math.PI) / 180;
  const R = 6371;
  const dLat = toRad(lat2 - lat1);
  const dLng = toRad(lng2 - lng1);
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLng / 2) * Math.sin(dLng / 2);
  return 2 * R * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

// İş yeri / ofis ve kerahet vakti için seçilebilir 6 farklı zarif alarm sesi (tamamen çevrimdışı Web Audio)
export function playGentleWorkChime(toneId?: WorkAlarmToneId) {
  try {
    const activeTone = toneId || loadEzanSharedSettings().workAlarmTone || 'soft-chime';
    if (typeof navigator !== 'undefined' && 'vibrate' in navigator) {
      navigator.vibrate([100, 70, 100]);
    }
    const Ctx = window.AudioContext || (window as any).webkitAudioContext;
    if (!Ctx) return;
    const ctx = new Ctx();

    type NoteSpec = {
      freq: number;
      endFreq?: number;
      start: number;
      dur: number;
      type?: OscillatorType;
      gain?: number;
    };

    const patterns: Record<WorkAlarmToneId, NoteSpec[]> = {
      'soft-chime': [
        { freq: 523.25, start: 0, dur: 0.24, type: 'sine', gain: 0.12 },
        { freq: 659.25, start: 0.22, dur: 0.42, type: 'sine', gain: 0.12 },
      ],
      'crystal-bell': [
        { freq: 783.99, start: 0, dur: 0.28, type: 'sine', gain: 0.1 },
        { freq: 987.77, start: 0.18, dur: 0.3, type: 'sine', gain: 0.1 },
        { freq: 1174.66, start: 0.36, dur: 0.55, type: 'sine', gain: 0.11 },
      ],
      'ney-hum': [
        { freq: 392.0, start: 0, dur: 0.45, type: 'triangle', gain: 0.09 },
        { freq: 440.0, start: 0.38, dur: 0.65, type: 'sine', gain: 0.1 },
      ],
      'water-drop': [
        { freq: 480, endFreq: 960, start: 0, dur: 0.18, type: 'sine', gain: 0.12 },
        { freq: 580, endFreq: 1160, start: 0.24, dur: 0.22, type: 'sine', gain: 0.11 },
      ],
      'double-tap': [
        { freq: 660, start: 0, dur: 0.12, type: 'triangle', gain: 0.13 },
        { freq: 660, start: 0.18, dur: 0.14, type: 'triangle', gain: 0.13 },
      ],
      'mosque-gong': [
        { freq: 293.66, start: 0, dur: 0.85, type: 'sine', gain: 0.12 },
        { freq: 440.0, start: 0.04, dur: 0.78, type: 'triangle', gain: 0.07 },
        { freq: 587.33, start: 0.08, dur: 0.72, type: 'sine', gain: 0.06 },
      ],
    };

    const notes = patterns[activeTone] || patterns['soft-chime'];
    let maxEnd = 0.8;
    for (const n of notes) {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = n.type || 'sine';
      osc.frequency.setValueAtTime(n.freq, ctx.currentTime + n.start);
      if (n.endFreq) {
        osc.frequency.exponentialRampToValueAtTime(n.endFreq, ctx.currentTime + n.start + n.dur);
      }
      const peak = n.gain ?? 0.11;
      gain.gain.setValueAtTime(0.001, ctx.currentTime + n.start);
      gain.gain.exponentialRampToValueAtTime(peak, ctx.currentTime + n.start + Math.min(0.035, n.dur * 0.3));
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + n.start + n.dur);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(ctx.currentTime + n.start);
      osc.stop(ctx.currentTime + n.start + n.dur + 0.03);
      maxEnd = Math.max(maxEnd, n.start + n.dur + 0.15);
    }
    setTimeout(() => {
      try {
        ctx.close();
      } catch {}
    }, Math.ceil(maxEnd * 1000) + 100);
  } catch {}
}
