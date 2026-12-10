// Nur-u Dua & Ezan Vakitleri — Sıfır Bağımlılıklı Windows Yerel Sunucusu (Node.js 18+)
// Hiçbir npm install gerektirmez; dist/ klasöründeki 683 çevrimdışı ses ve tüm uygulamayı anında sunar.

import http from 'http';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PORT = Number(process.env.PORT || 3005);

// Dağıtım paketinde ./dist, geliştirme klasöründe ../../dist olarak bulunur
const DIST_DIR = fs.existsSync(path.join(__dirname, 'dist'))
  ? path.join(__dirname, 'dist')
  : path.resolve(__dirname, '..', '..', 'dist');

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.mjs': 'application/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.ico': 'image/x-icon',
  '.webp': 'image/webp',
  '.mp3': 'audio/mpeg',
  '.m4a': 'audio/mp4',
  '.wav': 'audio/wav',
  '.woff2': 'font/woff2',
  '.woff': 'font/woff',
  '.txt': 'text/plain; charset=utf-8',
  '.webmanifest': 'application/manifest+json',
};

const BASMALA_PREFIX = 'بِسْمِ ٱللَّهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ';
const QURAN_MEAL_BY_LANG = {
  tr: 'tr.diyanet',
  en: 'en.sahih',
  ar: 'ar.muyassar',
  ku: 'ku.asan',
  de: 'de.bubenheim',
  fr: 'fr.hamidullah',
  es: 'es.cortes',
  id: 'id.indonesian',
  ru: 'ru.kuliev',
  ur: 'ur.jalandhry',
  ms: 'ms.basmeih',
};
const surahCache = new Map();
const pageCache = new Map();

function sendJson(res, status, obj) {
  const body = JSON.stringify(obj);
  res.writeHead(status, {
    'Content-Type': 'application/json; charset=utf-8',
    'Content-Length': Buffer.byteLength(body),
  });
  res.end(body);
}

function serveStaticFile(req, res, filePath) {
  const stat = fs.statSync(filePath);
  const ext = path.extname(filePath).toLowerCase();
  const contentType = MIME_TYPES[ext] || 'application/octet-stream';

  const range = req.headers.range;
  if (range) {
    const parts = range.replace(/bytes=/, '').split('-');
    const start = parseInt(parts[0], 10);
    const end = parts[1] ? parseInt(parts[1], 10) : stat.size - 1;
    if (Number.isNaN(start) || start >= stat.size) {
      res.writeHead(416, { 'Content-Range': `bytes */${stat.size}` });
      return res.end();
    }
    const chunkSize = end - start + 1;
    res.writeHead(206, {
      'Content-Range': `bytes ${start}-${end}/${stat.size}`,
      'Accept-Ranges': 'bytes',
      'Content-Length': chunkSize,
      'Content-Type': contentType,
    });
    fs.createReadStream(filePath, { start, end }).pipe(res);
    return;
  }

  res.writeHead(200, {
    'Content-Type': contentType,
    'Content-Length': stat.size,
    'Accept-Ranges': 'bytes',
  });
  fs.createReadStream(filePath).pipe(res);
}

const server = http.createServer(async (req, res) => {
  try {
    const reqUrl = new URL(req.url || '/', `http://localhost:${PORT}`);
    const pathname = decodeURIComponent(reqUrl.pathname);

    if (pathname === '/api/health') {
      return sendJson(res, 200, { ok: true, app: 'Nur-u Dua & Ezan Vakitleri', platform: 'windows' });
    }

    // Yakındaki Camiler Çoklu Kaynaklı Arama (Nominatim + Photon)
    if (pathname === '/api/mosques/nearby') {
      const lat = Number(reqUrl.searchParams.get('lat'));
      const lng = Number(reqUrl.searchParams.get('lng'));
      const radiusKm = Math.min(50, Math.max(2, Number(reqUrl.searchParams.get('radius')) || 8));
      const cityHint = (reqUrl.searchParams.get('city') || '').trim() || 'Yakın Çevre';
      if (!Number.isFinite(lat) || !Number.isFinite(lng)) {
        return sendJson(res, 400, { error: 'Geçersiz konum.' });
      }
      const toRad = (d) => (d * Math.PI) / 180;
      const distKm = (a1, o1, a2, o2) => {
        const dA = toRad(a2 - a1);
        const dO = toRad(o2 - o1);
        const a = Math.sin(dA / 2) ** 2 + Math.cos(toRad(a1)) * Math.cos(toRad(a2)) * Math.sin(dO / 2) ** 2;
        return 6371 * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
      };
      const nonMuslim = /\b(church|cathedral|chapel|parish|baptist|catholic|orthodox|synagogue|temple|gurdwara|sikh|hindu|buddhist|kilise|havra|sinagog|kirche|église|iglesia)\b/i;
      const mosqueRe = /\b(mosque|masjid|mesjid|cami|camii|camisi|mescid|mescidi|moschee|mosquée|mezquita|islamic center|islamic centre|islamic society|islamic cultural|diyanet|muslim association|muslim society|musalla|musallah|jamia|jami|icna|isna)\b/i;
      const searchOnce = async (rKm) => {
        const latDeg = rKm / 111;
        const lngDeg = rKm / Math.max(20, 111 * Math.cos((lat * Math.PI) / 180));
        const minLon = lng - lngDeg, maxLon = lng + lngDeg, minLat = lat - latDeg, maxLat = lat + latDeg;
        const ua = 'NuruDuaEzanVakitleri/1.2.3';
        const rows = [];
        await Promise.all([
          ...['mosque', 'masjid', 'cami', 'islamic center', 'moschee'].map(async (term) => {
            try {
              const r = await fetch(`https://nominatim.openstreetmap.org/search?format=jsonv2&addressdetails=1&extratags=1&q=${encodeURIComponent(term)}&viewbox=${minLon},${maxLat},${maxLon},${minLat}&bounded=1&limit=25`, { headers: { 'User-Agent': ua }, signal: AbortSignal.timeout(7000) });
              if (!r.ok) return;
              for (const x of (await r.json()) || []) {
                const xLat = Number(x.lat), xLng = Number(x.lon);
                const name = String(x.name || x.display_name?.split(',')[0] || '').trim();
                if (!name || !Number.isFinite(xLat) || !Number.isFinite(xLng)) continue;
                const hay = `${name} ${x.display_name || ''}`;
                if (nonMuslim.test(hay)) continue;
                const rel = String(x.extratags?.religion || '').toLowerCase();
                if (!(rel === 'muslim' || x.type === 'mosque' || mosqueRe.test(name))) continue;
                const d = distKm(lat, lng, xLat, xLng);
                if (d > rKm) continue;
                rows.push({ id: `nom-${x.place_id || xLat}`, name, address: String(x.display_name || '').split(',').slice(1, 4).join(',').trim() || cityHint, lat: xLat, lng: xLng, distanceKm: d });
              }
            } catch {}
          }),
          ...['mosque', 'masjid', 'cami'].map(async (term) => {
            try {
              const r = await fetch(`https://photon.komoot.io/api/?q=${encodeURIComponent(term)}&lat=${lat}&lon=${lng}&osm_tag=amenity:place_of_worship&bbox=${minLon},${minLat},${maxLon},${maxLat}&limit=20`, { headers: { 'User-Agent': ua }, signal: AbortSignal.timeout(6500) });
              if (!r.ok) return;
              const j = await r.json();
              for (const f of j?.features || []) {
                const c = f?.geometry?.coordinates;
                const p = f?.properties || {};
                const name = String(p.name || '').trim();
                if (!name || !Array.isArray(c)) continue;
                const xLng = Number(c[0]), xLat = Number(c[1]);
                if (nonMuslim.test(`${name} ${p.street || ''}`) || !mosqueRe.test(name)) continue;
                const d = distKm(lat, lng, xLat, xLng);
                if (d > rKm) continue;
                rows.push({ id: `pho-${p.osm_id || xLat}`, name, address: [p.street, p.city || p.country].filter(Boolean).join(', ') || cityHint, lat: xLat, lng: xLng, distanceKm: d });
              }
            } catch {}
          }),
        ]);
        rows.sort((a, b) => a.distanceKm - b.distanceKm);
        const uniq = [];
        for (const it of rows) {
          const k = it.name.toLowerCase().replace(/[^a-z0-9çğıöşü]/g, '');
          if (!uniq.find((u) => u.name.toLowerCase().replace(/[^a-z0-9çğıöşü]/g, '') === k || distKm(u.lat, u.lng, it.lat, it.lng) < 0.08)) uniq.push(it);
        }
        return uniq.slice(0, 24);
      };
      let mosques = await searchOnce(radiusKm);
      let usedRadiusKm = radiusKm;
      if (mosques.length === 0 && radiusKm < 25) {
        usedRadiusKm = 25;
        mosques = await searchOnce(usedRadiusKm);
      }
      return sendJson(res, 200, { mosques, requestedRadiusKm: radiusKm, usedRadiusKm, count: mosques.length });
    }

    // 604 Sayfa Mushaf Proxy (11 Dil Desteği)
    const pageMatch = pathname.match(/^\/api\/quran\/page\/(\d+)$/);
    if (pageMatch) {
      const pageNum = parseInt(pageMatch[1], 10);
      if (pageNum < 1 || pageNum > 604) return sendJson(res, 400, { error: 'Geçersiz sayfa.' });
      const langParam = (reqUrl.searchParams.get('lang') || 'tr').toLowerCase();
      const mealEdition = QURAN_MEAL_BY_LANG[langParam] || 'tr.diyanet';
      const cacheKey = `${langParam}:${pageNum}`;
      if (pageCache.has(cacheKey)) return sendJson(res, 200, pageCache.get(cacheKey));

      const [arRes, trRes, transRes] = await Promise.all([
        fetch(`https://api.alquran.cloud/v1/page/${pageNum}/quran-uthmani`),
        fetch(`https://api.alquran.cloud/v1/page/${pageNum}/${mealEdition}`),
        fetch(`https://api.alquran.cloud/v1/page/${pageNum}/tr.transliteration`),
      ]);
      if (!arRes.ok) return sendJson(res, 502, { error: 'Mushaf sayfası alınamadı.' });
      const [arJson, trJson, transJson] = await Promise.all([
        arRes.json(),
        trRes.ok ? trRes.json() : Promise.resolve(null),
        transRes.ok ? transRes.json() : Promise.resolve(null),
      ]);
      const arList = arJson?.data?.ayahs || [];
      const trList = trJson?.data?.ayahs || [];
      const transList = transJson?.data?.ayahs || [];
      const ayahs = arList.map((a, i) => {
        const sNum = Number(a?.surah?.number || 1);
        let arabic = String(a.text || '').replace(/^\uFEFF/, '').trim();
        if (sNum !== 1 && sNum !== 9 && a.numberInSurah === 1 && arabic.startsWith(BASMALA_PREFIX)) {
          arabic = arabic.slice(BASMALA_PREFIX.length).trim();
        }
        return {
          surahNumber: sNum,
          surahNameAr: String(a?.surah?.name || '').trim(),
          numberInSurah: a.numberInSurah,
          arabic,
          translationTr: String(trList[i]?.text || '').trim(),
          transliteration: String(transList[i]?.text || '').trim(),
          juz: Number(a.juz || 1),
          page: pageNum,
        };
      });
      const payload = { page: pageNum, lang: langParam, edition: mealEdition, juz: ayahs[0]?.juz || 1, ayahs };
      pageCache.set(cacheKey, payload);
      return sendJson(res, 200, payload);
    }

    // 114 Sure Proxy (11 Dil Desteği)
    const surahMatch = pathname.match(/^\/api\/quran\/(\d+)$/);
    if (surahMatch) {
      const surahNum = parseInt(surahMatch[1], 10);
      if (surahNum < 1 || surahNum > 114) return sendJson(res, 400, { error: 'Geçersiz sure.' });
      const langParam = (reqUrl.searchParams.get('lang') || 'tr').toLowerCase();
      const mealEdition = QURAN_MEAL_BY_LANG[langParam] || 'tr.diyanet';
      const cacheKey = `${langParam}:${surahNum}`;
      if (surahCache.has(cacheKey)) return sendJson(res, 200, surahCache.get(cacheKey));

      const upstream = await fetch(
        `https://api.alquran.cloud/v1/surah/${surahNum}/editions/quran-uthmani,${mealEdition},tr.transliteration`
      );
      if (!upstream.ok) return sendJson(res, 502, { error: 'Sure verisi alınamadı.' });
      const json = await upstream.json();
      const editions = json?.data || [];
      const arAyahs = editions[0]?.ayahs || [];
      const trAyahs = editions[1]?.ayahs || [];
      const transAyahs = editions[2]?.ayahs || [];
      const ayahs = arAyahs.map((a, i) => {
        let arabic = String(a.text || '').replace(/^\uFEFF/, '').trim();
        if (surahNum !== 1 && surahNum !== 9 && a.numberInSurah === 1 && arabic.startsWith(BASMALA_PREFIX)) {
          arabic = arabic.slice(BASMALA_PREFIX.length).trim();
        }
        return {
          numberInSurah: a.numberInSurah,
          arabic,
          translationTr: String(trAyahs[i]?.text || '').trim(),
          transliteration: String(transAyahs[i]?.text || '').trim(),
          juz: a.juz,
          page: a.page,
        };
      });
      const payload = { surah: surahNum, lang: langParam, edition: mealEdition, ayahs };
      surahCache.set(cacheKey, payload);
      return sendJson(res, 200, payload);
    }

    // Statik dosya sunumu (dist/) + SPA fallback
    const safeRel = path.normalize(pathname).replace(/^(\.\.[/\\])+/, '');
    let targetFile = path.join(DIST_DIR, safeRel === '/' || safeRel === '\\' ? 'index.html' : safeRel);

    if (!fs.existsSync(targetFile) || fs.statSync(targetFile).isDirectory()) {
      targetFile = path.join(DIST_DIR, 'index.html');
    }
    if (!fs.existsSync(targetFile)) {
      res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
      return res.end('dist klasörü bulunamadı.');
    }
    return serveStaticFile(req, res, targetFile);
  } catch (err) {
    console.error('Windows server error:', err?.message || err);
    return sendJson(res, 500, { error: 'Sunucu hatası.' });
  }
});

server.listen(PORT, '127.0.0.1', () => {
  console.log(`Nur-u Dua & Ezan Vakitleri (Windows) çalışıyor: http://localhost:${PORT}`);
});
