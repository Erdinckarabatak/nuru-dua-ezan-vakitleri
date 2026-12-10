// Ready-to-deploy Netlify Function (Free Tier: 125.000 istek/ay, $0/ay)
// Yayınlamak istediğinde: Netlify ortam değişkenlerine GROQ_API_KEY (ücretsiz, kredi kartsız)
// ve/veya GEMINI_FREE_API_KEY (faturalandırmasız Google AI Studio ücretsiz anahtarı) eklemen yeterli.
// Zero-dependency Netlify Function v2 (Web Standard Request / Response)

const CORS_HEADERS: Record<string, string> = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type',
  'Content-Type': 'application/json; charset=utf-8',
};

function buildPrompt(topic: string, targetLang: string, mood: string, targetPerson: string, salt: string, previousTitle?: string): string {
  return `Sen Ehl-i Sünnet edebiyle konuşan, şefkatli, edebi dili çok güçlü, kalbe dokunan bir İslami dua rehberisin.

GÖREVİN:
Kullanıcı kendi günlük cümleleriyle derdini, hastalığını, şükür hâlini veya isteğini yazıyor. Onun yerine Rabbine arz edebileceği çok samimi, akıcı, derin ve gönülden bir dua yaz.

KESİN KURALLAR:
1. Doğrudan kullanıcının ağzından Allah’a yönelen ("Allah’ım...", "Rabbim...") samimi bir dua yaz.
2. Kullanıcının yazdığı ÖZEL DETAYI duanın kalbine doğal biçimde işle.
3. Duaya niyete en uygun güzel bir Esmâü’l-Hüsnâ ile başla (ör. eş-Şâfî, er-Rezzâk, el-Fettâh, es-Selâm, el-Hafîz, er-Rahîm).
4. Duayı 3–4 akıcı paragraf halinde yaz (paragraflar arasında "\\n\\n" bırak) ve sonunu "Amin." ile bitir.
5. Her çağrıda farklı ve özgün cümleler kur (çeşitlilik anahtarı: ${salt}${previousTitle ? `, önceki başlığı tekrarlama: ${previousTitle}` : ''}).
6. ASLA ayet veya hadis uydurma! Yalnızca %100 kesin bildiğin sahih bir Kur'an ayeti veya sahih hadis duasını ayrı alanlara koy.
7. Asla kesin şifa/kabul garantisi verme, fetva verme, "yarat/yaratmak" fiilini insan için kullanma.
8. Yanıtın tamamını ${targetLang} dilinde yaz.

Kullanıcı İsteği:
- Hâl / niyet: ${topic || 'Huzur, sağlık ve hayırlı bir gece'}
- Ruh hâli: ${mood || 'Samimi, huzurlu ve kalpten'}
- Kimin için: ${targetPerson || 'Kendim ve sevdiklerim için'}

Yanıtı YALNIZCA şu alanlara sahip geçerli bir JSON nesnesi olarak döndür:
title, originalTurkishPrayer, warmClosing, sourceType, verifiedSource, arabicText, transliteration, translation, reflection`;
}

export default async (req: Request) => {
  if (req.method === 'OPTIONS') {
    return new Response(null, { status: 204, headers: CORS_HEADERS });
  }
  if (req.method !== 'POST') {
    return new Response(JSON.stringify({ error: 'Method not allowed' }), { status: 405, headers: CORS_HEADERS });
  }

  try {
    const body = (await req.json().catch(() => ({}))) as Record<string, string>;
    const topic = String(body.topic || '').slice(0, 600);
    const targetLang = String(body.language || 'Turkish').slice(0, 40);
    const mood = String(body.mood || 'Samimi, huzurlu ve kalpten').slice(0, 80);
    const targetPerson = String(body.targetPerson || 'Kendim ve sevdiklerim için').slice(0, 80);
    const salt = String(body.variationSeed || `${Date.now()}-${Math.floor(Math.random() * 10000)}`);
    const previousTitle = body.previousTitle ? String(body.previousTitle).slice(0, 120) : undefined;

    const prompt = buildPrompt(topic, targetLang, mood, targetPerson, salt, previousTitle);
    let text = '';

    // 1) Groq %100 Ücretsiz Katman (kredi kartsız)
    const groqKey = process.env.GROQ_API_KEY?.trim();
    if (!text && groqKey) {
      for (const model of ['llama-3.3-70b-versatile', 'llama-3.1-8b-instant']) {
        const resp = await fetch('https://api.groq.com/openai/v1/chat/completions', {
          method: 'POST',
          headers: { Authorization: `Bearer ${groqKey}`, 'Content-Type': 'application/json' },
          body: JSON.stringify({
            model,
            temperature: 0.9,
            response_format: { type: 'json_object' },
            messages: [
              { role: 'system', content: 'Sadece geçerli JSON nesnesi döndür.' },
              { role: 'user', content: prompt },
            ],
          }),
        });
        if (resp.ok) {
          const j: any = await resp.json();
          const c = j?.choices?.[0]?.message?.content;
          if (c) {
            text = String(c);
            break;
          }
        }
      }
    }

    // 2) OpenRouter :free Ücretsiz Modeller (kredi kartsız)
    const orKey = process.env.OPENROUTER_API_KEY?.trim();
    if (!text && orKey) {
      for (const model of ['meta-llama/llama-3.3-70b-instruct:free', 'google/gemma-3-27b-it:free']) {
        const resp = await fetch('https://openrouter.ai/api/v1/chat/completions', {
          method: 'POST',
          headers: {
            Authorization: `Bearer ${orKey}`,
            'Content-Type': 'application/json',
            'HTTP-Referer': 'https://nurudua.app',
            'X-Title': 'Nur-u Dua AI Dua Asistani',
          },
          body: JSON.stringify({
            model,
            temperature: 0.9,
            messages: [
              { role: 'system', content: 'Sadece geçerli JSON nesnesi döndür.' },
              { role: 'user', content: prompt },
            ],
          }),
        });
        if (resp.ok) {
          const j: any = await resp.json();
          const c = j?.choices?.[0]?.message?.content;
          if (c) {
            text = String(c);
            break;
          }
        }
      }
    }

    // 3) Google AI Studio Faturalandırmasız Ücretsiz Anahtar (gemini-2.5-flash-lite öncelikli)
    const geminiKey = process.env.GEMINI_FREE_API_KEY?.trim();
    if (!text && geminiKey) {
      for (const model of ['gemini-2.5-flash-lite', 'gemini-2.5-flash']) {
        const resp = await fetch(
          `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${encodeURIComponent(geminiKey)}`,
          {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              contents: [{ parts: [{ text: prompt }] }],
              generationConfig: { responseMimeType: 'application/json', temperature: 0.92 },
            }),
          }
        );
        if (resp.ok) {
          const j: any = await resp.json();
          const c = j?.candidates?.[0]?.content?.parts?.[0]?.text;
          if (c) {
            text = String(c);
            break;
          }
        }
      }
    }

    if (!text) {
      return new Response(JSON.stringify({ error: 'Ücretsiz AI kotası geçici olarak dolu.' }), {
        status: 503,
        headers: CORS_HEADERS,
      });
    }

    const cleaned = text.replace(/^```json\s*/i, '').replace(/```\s*$/i, '').trim();
    const parsed = JSON.parse(cleaned);
    return new Response(JSON.stringify(parsed), { status: 200, headers: CORS_HEADERS });
  } catch (err: any) {
    return new Response(JSON.stringify({ error: err?.message || 'Sunucu hatası' }), {
      status: 503,
      headers: CORS_HEADERS,
    });
  }
};

export const config = {
  path: '/api/generate-dua',
};
