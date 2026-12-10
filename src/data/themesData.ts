// 12 Ücretsiz Renk Teması + 6 Türkçe Yazı Tipi + 4 Arapça Hat Seçeneği
// Tüm temalar ve yazı tipleri tamamen ücretsizdir.

export type AppThemeId =
  | 'serene'
  | 'dark'
  | 'rose'
  | 'lavender'
  | 'medine'
  | 'kabe'
  | 'cini'
  | 'endulus'
  | 'fecr'
  | 'zeytin'
  | 'kudus'
  | 'saf';

export type UiFontId =
  | 'standard'
  | 'jakarta'
  | 'lora'
  | 'nunito'
  | 'outfit'
  | 'serif';

export type ArabicFontId = 'amiri' | 'scheherazade' | 'noto-naskh' | 'noto-sans';

export interface ThemeDefinition {
  id: AppThemeId;
  name: string;
  subtitle: string;
  isDark: boolean;
  swatches: [string, string, string]; // [sidebar/primary, background, accent]
  vars: {
    '--bg-app': string;
    '--bg-card': string;
    '--bg-subtle': string;
    '--bg-sidebar': string;
    '--bg-sidebar-deep': string;
    '--bg-header': string;
    '--border-main': string;
    '--border-sidebar': string;
    '--text-main': string;
    '--text-muted': string;
    '--text-sidebar': string;
    '--accent': string;
    '--accent-text': string;
    '--accent-soft': string;
    '--arabic-bg': string;
    '--arabic-border': string;
    '--arabic-text': string;
    '--hero-bg': string;
    '--hero-text': string;
  };
}

export const APP_THEMES: ThemeDefinition[] = [
  {
    id: 'serene',
    name: 'Huzurlu Yeşil & Altın',
    subtitle: 'Zümrüt yeşili, altın vurgu, kırık beyaz',
    isDark: false,
    swatches: ['#12372A', '#DAD4C5', '#D8B467'],
    vars: {
      '--bg-app': '#DAD4C5',
      '--bg-card': '#E8E1D2',
      '--bg-subtle': '#CEC7B7',
      '--bg-sidebar': '#12372A',
      '--bg-sidebar-deep': '#0E2C22',
      '--bg-header': '#DCD5C6',
      '--border-main': '#C5BDAC',
      '--border-sidebar': '#1E4D3C',
      '--text-main': '#162D24',
      '--text-muted': '#51665C',
      '--text-sidebar': '#E6ECE8',
      '--accent': '#12372A',
      '--accent-text': '#FCFBF7',
      '--accent-soft': '#D9E4D7',
      '--arabic-bg': '#DDE6D9',
      '--arabic-border': '#D3E3D8',
      '--arabic-text': '#12372A',
      '--hero-bg': '#12372A',
      '--hero-text': '#FCFBF7',
    },
  },
  {
    id: 'dark',
    name: 'Modern Gece',
    subtitle: 'Koyu antrasit, dingin mavi vurgular',
    isDark: true,
    swatches: ['#1e1f20', '#131314', '#8ab4f8'],
    vars: {
      '--bg-app': '#131314',
      '--bg-card': '#1e1f20',
      '--bg-subtle': '#282a2c',
      '--bg-sidebar': '#1e1f20',
      '--bg-sidebar-deep': '#171819',
      '--bg-header': '#1e1f20',
      '--border-main': '#333538',
      '--border-sidebar': '#333538',
      '--text-main': '#E8EAED',
      '--text-muted': '#B5BABE',
      '--text-sidebar': '#D6D9DC',
      '--accent': '#8ab4f8',
      '--accent-text': '#0B1220',
      '--accent-soft': 'rgba(138, 180, 248, 0.14)',
      '--arabic-bg': '#131314',
      '--arabic-border': '#333538',
      '--arabic-text': '#8ab4f8',
      '--hero-bg': '#1B222C',
      '--hero-text': '#E7E4DB',
    },
  },
  {
    id: 'rose',
    name: 'Gül Bahçesi',
    subtitle: 'Yumuşak pudra, gül kurusu ve inci krem',
    isDark: false,
    swatches: ['#7D3C52', '#E2D1D5', '#D994A6'],
    vars: {
      '--bg-app': '#E2D1D5',
      '--bg-card': '#EDE0E2',
      '--bg-subtle': '#D7C4CA',
      '--bg-sidebar': '#7D3C52',
      '--bg-sidebar-deep': '#652D40',
      '--bg-header': '#E3D0D5',
      '--border-main': '#CDB7BF',
      '--border-sidebar': '#944D64',
      '--text-main': '#3A1D27',
      '--text-muted': '#74535E',
      '--text-sidebar': '#FCEEF2',
      '--accent': '#8E415B',
      '--accent-text': '#FFFFFF',
      '--accent-soft': '#E6D1D8',
      '--arabic-bg': '#EAD9DE',
      '--arabic-border': '#EBD2D9',
      '--arabic-text': '#6E2B42',
      '--hero-bg': '#7D3C52',
      '--hero-text': '#FFF9FA',
    },
  },
  {
    id: 'lavender',
    name: 'Lavanta Esintisi',
    subtitle: 'Yumuşak lila, menekşe ve inci beyazı',
    isDark: false,
    swatches: ['#5B4678', '#DDD7E6', '#B69CE0'],
    vars: {
      '--bg-app': '#DDD7E6',
      '--bg-card': '#E8E1ED',
      '--bg-subtle': '#D2C9DE',
      '--bg-sidebar': '#5B4678',
      '--bg-sidebar-deep': '#493763',
      '--bg-header': '#DED6E6',
      '--border-main': '#C8BED7',
      '--border-sidebar': '#715A91',
      '--text-main': '#291E3B',
      '--text-muted': '#615378',
      '--text-sidebar': '#F3EFFA',
      '--accent': '#684E8C',
      '--accent-text': '#FFFFFF',
      '--accent-soft': '#E0D4E9',
      '--arabic-bg': '#E3DAEB',
      '--arabic-border': '#DED3EE',
      '--arabic-text': '#4D376E',
      '--hero-bg': '#5B4678',
      '--hero-text': '#FCF9FF',
    },
  },
  {
    id: 'medine',
    name: 'Mescid-i Nebevî',
    subtitle: 'Yeşil kubbe, fildişi ve pirinç altın',
    isDark: false,
    swatches: ['#0B4F3A', '#D4DFD5', '#C8A24A'],
    vars: {
      '--bg-app': '#D4DFD5',
      '--bg-card': '#E1E9DF',
      '--bg-subtle': '#CAD7CC',
      '--bg-sidebar': '#0B4F3A',
      '--bg-sidebar-deep': '#073D2C',
      '--bg-header': '#D6E1D7',
      '--border-main': '#BBCBBE',
      '--border-sidebar': '#16664D',
      '--text-main': '#102B22',
      '--text-muted': '#4A685D',
      '--text-sidebar': '#E8F5EF',
      '--accent': '#0B4F3A',
      '--accent-text': '#FFFFFF',
      '--accent-soft': '#D1E2D3',
      '--arabic-bg': '#DCE8DC',
      '--arabic-border': '#C6E2D5',
      '--arabic-text': '#0B4F3A',
      '--hero-bg': '#0B4F3A',
      '--hero-text': '#E7E4DB',
    },
  },
  {
    id: 'kabe',
    name: 'Kâbe Gecesi',
    subtitle: 'Siyah kisve ve saf altın zarafeti',
    isDark: true,
    swatches: ['#141414', '#0B0B0C', '#D4AF37'],
    vars: {
      '--bg-app': '#0B0B0C',
      '--bg-card': '#151517',
      '--bg-subtle': '#212124',
      '--bg-sidebar': '#111113',
      '--bg-sidebar-deep': '#09090A',
      '--bg-header': '#141416',
      '--border-main': '#2B2A25',
      '--border-sidebar': '#2A2820',
      '--text-main': '#F4EFE4',
      '--text-muted': '#B8B09E',
      '--text-sidebar': '#E8E1D1',
      '--accent': '#D4AF37',
      '--accent-text': '#12100A',
      '--accent-soft': 'rgba(212, 175, 55, 0.16)',
      '--arabic-bg': '#0E0E10',
      '--arabic-border': '#3A3422',
      '--arabic-text': '#E5C662',
      '--hero-bg': '#191712',
      '--hero-text': '#FAF5E8',
    },
  },
  {
    id: 'cini',
    name: 'Osmanlı Çini',
    subtitle: 'İznik laciverti, turkuaz ve porselen',
    isDark: false,
    swatches: ['#12355B', '#D3DEE6', '#1B9AAA'],
    vars: {
      '--bg-app': '#D3DEE6',
      '--bg-card': '#E1E8EE',
      '--bg-subtle': '#C7D5E1',
      '--bg-sidebar': '#12355B',
      '--bg-sidebar-deep': '#0C2644',
      '--bg-header': '#D5E0E9',
      '--border-main': '#B7C8D7',
      '--border-sidebar': '#1D4978',
      '--text-main': '#10263D',
      '--text-muted': '#4D657E',
      '--text-sidebar': '#E6F0FA',
      '--accent': '#12355B',
      '--accent-text': '#FFFFFF',
      '--accent-soft': '#D3E2E9',
      '--arabic-bg': '#DBE6ED',
      '--arabic-border': '#C8DFEE',
      '--arabic-text': '#12355B',
      '--hero-bg': '#12355B',
      '--hero-text': '#E7E4DB',
    },
  },
  {
    id: 'endulus',
    name: 'Endülüs Kehribarı',
    subtitle: 'Sıcak bordo, kehribar ve parşömen',
    isDark: false,
    swatches: ['#6B2737', '#E0D0BE', '#C98A3A'],
    vars: {
      '--bg-app': '#E0D0BE',
      '--bg-card': '#EDE0D0',
      '--bg-subtle': '#D4C4B1',
      '--bg-sidebar': '#6B2737',
      '--bg-sidebar-deep': '#521B28',
      '--bg-header': '#E2D2BF',
      '--border-main': '#C7B49E',
      '--border-sidebar': '#823446',
      '--text-main': '#331A1F',
      '--text-muted': '#6F5459',
      '--text-sidebar': '#FAEEF0',
      '--accent': '#7C2D3F',
      '--accent-text': '#FFFFFF',
      '--accent-soft': '#E4D1C7',
      '--arabic-bg': '#E8D9C7',
      '--arabic-border': '#E1CEB8',
      '--arabic-text': '#6B2737',
      '--hero-bg': '#6B2737',
      '--hero-text': '#FFFBF7',
    },
  },
  {
    id: 'fecr',
    name: 'Fecr-i Sâdık',
    subtitle: 'Derin şafak mavisi ve altın sarısı',
    isDark: true,
    swatches: ['#10213A', '#10213A', '#E4C477'],
    vars: {
      '--bg-app': '#10213A',
      '--bg-card': '#192E4B',
      '--bg-subtle': '#1B2D4B',
      '--bg-sidebar': '#1C3454',
      '--bg-sidebar-deep': '#0A1322',
      '--bg-header': '#192E4B',
      '--border-main': '#243A5E',
      '--border-sidebar': '#1F3457',
      '--text-main': '#EBF3FF',
      '--text-muted': '#A6BDD9',
      '--text-sidebar': '#DCE9FA',
      '--accent': '#E4C477',
      '--accent-text': '#081220',
      '--accent-soft': '#294362',
      '--arabic-bg': '#0C172A',
      '--arabic-border': '#253D63',
      '--arabic-text': '#E4C477',
      '--hero-bg': '#1C3454',
      '--hero-text': '#E7E4DB',
    },
  },
  {
    id: 'zeytin',
    name: 'Zeytin Dalı',
    subtitle: 'Yumuşak adaçayı ve doğal keten tonları',
    isDark: false,
    swatches: ['#3F5A45', '#D7DBD0', '#8AA67E'],
    vars: {
      '--bg-app': '#D7DBD0',
      '--bg-card': '#E4E7DD',
      '--bg-subtle': '#CBD2C4',
      '--bg-sidebar': '#3F5A45',
      '--bg-sidebar-deep': '#314736',
      '--bg-header': '#D8DCCF',
      '--border-main': '#BCC7B5',
      '--border-sidebar': '#517058',
      '--text-main': '#223125',
      '--text-muted': '#57695A',
      '--text-sidebar': '#EEF2EC',
      '--accent': '#3F5A45',
      '--accent-text': '#FFFFFF',
      '--accent-soft': '#D6E0D1',
      '--arabic-bg': '#DBE4D6',
      '--arabic-border': '#CFDACA',
      '--arabic-text': '#2F4834',
      '--hero-bg': '#3F5A45',
      '--hero-text': '#E7E4DB',
    },
  },
  {
    id: 'kudus',
    name: 'Kudüs Taşı',
    subtitle: 'Sıcak kum taşı, kahve yazı ve altın',
    isDark: false,
    swatches: ['#5E4735', '#DDD0BA', '#B6894C'],
    vars: {
      '--bg-app': '#DDD0BA',
      '--bg-card': '#E9DDC8',
      '--bg-subtle': '#CFC2AC',
      '--bg-sidebar': '#5E4735',
      '--bg-sidebar-deep': '#4A3628',
      '--bg-header': '#DDD0BA',
      '--border-main': '#C4B49A',
      '--border-sidebar': '#735843',
      '--text-main': '#2F2218',
      '--text-muted': '#6A5646',
      '--text-sidebar': '#F6EFE6',
      '--accent': '#6E4E34',
      '--accent-text': '#FFFFFF',
      '--accent-soft': '#E1D2B9',
      '--arabic-bg': '#E5D8C1',
      '--arabic-border': '#DCCBB3',
      '--arabic-text': '#543A26',
      '--hero-bg': '#5E4735',
      '--hero-text': '#FDFBF7',
    },
  },
  {
    id: 'saf',
    name: 'Mat Beyaz (Yüksek Kontrast)',
    subtitle: 'Yumuşak açık gri, net ve mat okuma yüzeyi',
    isDark: false,
    swatches: ['#111827', '#D7DCE0', '#047857'],
    vars: {
      '--bg-app': '#D7DCE0',
      '--bg-card': '#E5E8EA',
      '--bg-subtle': '#CBD1D6',
      '--bg-sidebar': '#111827',
      '--bg-sidebar-deep': '#0B111C',
      '--bg-header': '#D9DEE2',
      '--border-main': '#BAC4CC',
      '--border-sidebar': '#1F2937',
      '--text-main': '#0F172A',
      '--text-muted': '#475569',
      '--text-sidebar': '#F1F5F9',
      '--accent': '#047857',
      '--accent-text': '#FFFFFF',
      '--accent-soft': '#D6E6DF',
      '--arabic-bg': '#DFE5E8',
      '--arabic-border': '#CBD5E1',
      '--arabic-text': '#0F172A',
      '--hero-bg': '#0F172A',
      '--hero-text': '#E7E4DB',
    },
  },
];

export const UI_FONTS: { id: UiFontId; name: string; preview: string; stack: string }[] = [
  {
    id: 'standard',
    name: 'Standart (Mevcut Sistem)',
    preview: 'Rahmân ve Rahîm olan Allah’ın adıyla.',
    stack: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
  },
  {
    id: 'jakarta',
    name: 'Modern Yumuşak (Plus Jakarta)',
    preview: 'Rahmân ve Rahîm olan Allah’ın adıyla.',
    stack: '"Plus Jakarta Sans", -apple-system, BlinkMacSystemFont, sans-serif',
  },
  {
    id: 'lora',
    name: 'Zarif Kitap (Lora)',
    preview: 'Rahmân ve Rahîm olan Allah’ın adıyla.',
    stack: '"Lora", Georgia, "Times New Roman", serif',
  },
  {
    id: 'nunito',
    name: 'Yuvarlak & Okunaklı (Nunito)',
    preview: 'Rahmân ve Rahîm olan Allah’ın adıyla.',
    stack: '"Nunito", -apple-system, BlinkMacSystemFont, sans-serif',
  },
  {
    id: 'outfit',
    name: 'Ferah & Çağdaş (Outfit)',
    preview: 'Rahmân ve Rahîm olan Allah’ın adıyla.',
    stack: '"Outfit", -apple-system, BlinkMacSystemFont, sans-serif',
  },
  {
    id: 'serif',
    name: 'Klasik Edebi (Merriweather)',
    preview: 'Rahmân ve Rahîm olan Allah’ın adıyla.',
    stack: '"Merriweather", Georgia, serif',
  },
];

export const ARABIC_FONTS: { id: ArabicFontId; name: string; stack: string }[] = [
  {
    id: 'amiri',
    name: 'Klasik Nesih (Amiri)',
    stack: '"Amiri", "Geeza Pro", "Traditional Arabic", serif',
  },
  {
    id: 'scheherazade',
    name: 'Mushaf Hattı (Scheherazade)',
    stack: '"Scheherazade New", "Amiri", serif',
  },
  {
    id: 'noto-naskh',
    name: 'Modern Nesih (Noto Naskh)',
    stack: '"Noto Naskh Arabic", "Geeza Pro", serif',
  },
  {
    id: 'noto-sans',
    name: 'Sade Arapça (Noto Sans)',
    stack: '"Noto Sans Arabic", sans-serif',
  },
];

export function getThemeDef(id: string): ThemeDefinition {
  return APP_THEMES.find((t) => t.id === id) || APP_THEMES[0];
}
