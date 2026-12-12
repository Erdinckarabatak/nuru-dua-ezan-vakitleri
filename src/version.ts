// Merkezi Sürüm Yönetimi — Her güncellemede bu dosya ve package.json birlikte artırılır
import { Capacitor } from '@capacitor/core';

export const APP_NAME = 'Nur-u Dua & Ezan Programı';
export const APP_VERSION = '1.3.24';
export const ANDROID_BUILD_NUMBER = 56;
export const IOS_BUILD_NUMBER = 55;
export const APP_BUILD_NUMBER = Capacitor.getPlatform() === 'android' ? ANDROID_BUILD_NUMBER : Capacitor.getPlatform() === 'ios' ? IOS_BUILD_NUMBER : 53;
export const APP_RELEASE_DATE = '2026-12-12';
export const APP_CHANNEL = 'Ön izleme';
