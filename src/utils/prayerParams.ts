import { CalculationMethod, CalculationParameters, Coordinates, HighLatitudeRule, Madhab } from 'adhan';
import type { CalcMethodId, HighLatRuleId, MadhhabId } from '../data/adhanData';
export type PrayerKey = 'fajr' | 'sunrise' | 'dhuhr' | 'asr' | 'maghrib' | 'isha';
export type PrayerOffsets = Record<PrayerKey, number>;
export const DEFAULT_OFFSETS: PrayerOffsets = { fajr:0,sunrise:0,dhuhr:0,asr:0,maghrib:0,isha:0 };

export function buildAdhanParams(
  method: CalcMethodId,
  madhhab: MadhhabId,
  highLat: HighLatRuleId,
  coords: Coordinates,
  offsets: PrayerOffsets = DEFAULT_OFFSETS
): CalculationParameters {
  let params: CalculationParameters;
  switch (method) {
    case 'Turkey':
      params = CalculationMethod.Turkey();
      break;
    case 'Fazilet':
      // Fazilet Takvimi: 19° İmsak, 17° Yatsı + ihtiyat/temkin payları
      params = CalculationMethod.Other();
      params.fajrAngle = 19;
      params.ishaAngle = 17;
      params.methodAdjustments.fajr = -15;
      params.methodAdjustments.sunrise = -7;
      params.methodAdjustments.dhuhr = 7;
      params.methodAdjustments.asr = 4;
      params.methodAdjustments.maghrib = 5;
      params.methodAdjustments.isha = 2;
      break;
    case 'IGMG':
      // IGMG (Avrupa Millî Görüş): 18° İmsak, 17° Yatsı + Avrupa/yüksek enlem uyumu
      params = CalculationMethod.Turkey();
      params.fajrAngle = 18;
      params.ishaAngle = 17;
      params.methodAdjustments.fajr = -2;
      params.methodAdjustments.dhuhr = 5;
      params.methodAdjustments.asr = 4;
      params.methodAdjustments.maghrib = 5;
      break;
    case 'NorthAmerica':
      params = CalculationMethod.NorthAmerica();
      break;
    case 'MuslimWorldLeague':
      params = CalculationMethod.MuslimWorldLeague();
      break;
    case 'UmmAlQura':
      params = CalculationMethod.UmmAlQura();
      break;
    case 'Egyptian':
      params = CalculationMethod.Egyptian();
      break;
    case 'Karachi':
      params = CalculationMethod.Karachi();
      break;
    case 'MoonsightingCommittee':
      params = CalculationMethod.MoonsightingCommittee();
      break;
    case 'Dubai':
      params = CalculationMethod.Dubai();
      break;
    case 'Kuwait':
      params = CalculationMethod.Kuwait();
      break;
    case 'Qatar':
      params = CalculationMethod.Qatar();
      break;
    case 'Singapore':
      params = CalculationMethod.Singapore();
      break;
    case 'Tehran':
      params = CalculationMethod.Tehran();
      break;
    default:
      params = CalculationMethod.Turkey();
  }

  params.madhab = madhhab === 'Hanafi' ? Madhab.Hanafi : Madhab.Shafi;

  if (highLat === 'Auto') {
    params.highLatitudeRule = HighLatitudeRule.recommended(coords);
  } else if (highLat === 'MiddleOfTheNight') {
    params.highLatitudeRule = HighLatitudeRule.MiddleOfTheNight;
  } else if (highLat === 'SeventhOfTheNight') {
    params.highLatitudeRule = HighLatitudeRule.SeventhOfTheNight;
  } else if (highLat === 'TwilightAngle') {
    params.highLatitudeRule = HighLatitudeRule.TwilightAngle;
  }

  // Kullanıcının vakit bazlı manuel temkin/dakika ayarı (-30..+30 dk)
  params.adjustments.fajr = offsets.fajr || 0;
  params.adjustments.sunrise = offsets.sunrise || 0;
  params.adjustments.dhuhr = offsets.dhuhr || 0;
  params.adjustments.asr = offsets.asr || 0;
  params.adjustments.maghrib = offsets.maghrib || 0;
  params.adjustments.isha = offsets.isha || 0;

  return params;
}

