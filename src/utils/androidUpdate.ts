export const ANDROID_REPO = 'Erdinckarabatak/nuru-dua-ezan-vakitleri';
export const RELEASES_PAGE = 'https://github.com/' + ANDROID_REPO + '/releases';
export const RELEASES_API = 'https://api.github.com/repos/' + ANDROID_REPO + '/releases?per_page=20';

export type AndroidRelease = { version: string; build: number; url: string };

// Only accept a published APK from this repository. Never open an arbitrary
// link from a release description, redirect field or another repository.
export function latestAndroidRelease(data: unknown): AndroidRelease | null {
  if (!Array.isArray(data)) throw new Error('Invalid release response');
  let best: AndroidRelease | null = null;
  for (const release of data) {
    if (release?.draft !== false || !Array.isArray(release.assets)) continue;
    const tag = release.tag_name;
    if (typeof tag !== 'string') continue;
    const match = /^android-v(\d+\.\d+\.\d+)-b([1-9]\d*)$/.exec(tag);
    if (!match) continue;
    const version = match[1], build = Number(match[2]);
    if (!Number.isSafeInteger(build) || build <= (best?.build ?? 0)) continue;
    const name = 'Nur-u-Dua-v' + version + '-b' + build + '.apk';
    const url = RELEASES_PAGE + '/download/' + tag + '/' + name;
    if (release.assets.some((item: any) => item?.name === name && item.state === 'uploaded'
        && item.size > 0 && item.browser_download_url === url)) {
      best = { version, build, url };
    }
  }
  return best;
}

export function androidUpdate(data: unknown, installed: number) {
  const latest = latestAndroidRelease(data);
  if (!latest) throw new Error('No published Android APK');
  return latest.build > installed ? latest : null;
}
