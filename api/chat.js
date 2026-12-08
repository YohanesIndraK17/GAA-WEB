/**
 * Vercel Serverless Function: /api/chat
 * Supports Gemini, OpenAI, Groq, or OpenRouter via environment variables.
 * Gracefully signals fallback mode if no API key is configured.
 */

const SYSTEM_PROMPT = `Kamu adalah GAA AI Assistant, asisten virtual resmi dari PT. Gilang Arthajaya Abadi (GAA), perusahaan manufaktur dan engineering sheet metal terkemuka di Indonesia.

Gunakan bahasa yang sesuai dengan bahasa pengguna (Bahasa Indonesia yang ramah, profesional, ringkas, dan jelas; atau English jika pengguna bertanya dalam bahasa Inggris).

Informasi resmi PT. Gilang Arthajaya Abadi:
- Tagline: "Innovative Sheet Metal Solution" — Precision Manufacturing Since 2017 (berdiri Januari 2017).
- Visi: Menjadi perusahaan sheet metal paling tepercaya dan maju di Indonesia, memproduksi produk berkualitas tinggi, memberikan layanan & solusi secara cost-efficient untuk melampaui ekspektasi pelanggan.
- Misi: Menjadi perusahaan sheet metal paling inovatif dan maju di Indonesia.
- Produk & Layanan (Product Spectrum):
  1. Sheet Metal Fabrication & Engineering Solutions
  2. Marketing Display
  3. Racking Systems
  4. Electrical Enclosure
  5. Design Interior
  6. Customized Products sesuai kebutuhan klien
- Mesin & Fasilitas (Equipments & Facilities):
  1. TRUMPF TruPunch 5000 (high-speed CNC punching)
  2. TRUMPF TruLaser 3030 (precision laser cutting)
  3. TRUMPF TruBend 3066 (precision bending)
  4. TRUMPF TruBend 3100 (versatile bending)
  5. TruTops Software (integrated programming & production workflow)
  6. Integrated Powder Coating Line (finishing tahan lama berkualitas tinggi)
- Sustainability / Carbon Footprint:
  - Penurunan intensitas emisi CO2 per unit penjualan sebesar 54% (2021 ke 2024).
  - Scope 1 (Direct emissions): 0 ton (2021) -> 0 ton (2024).
  - Scope 2 (Indirect emissions): 422 ton (2021) -> 313 ton (2024), turun 26%.
- Lokasi Pabrik:
  1. Cikarang Plant: Jl. Sungkai Blok F25-09H, Kawasan Industri Delta Silicon 3, Lippo Cikarang, Bekasi 17550 (Google Maps: https://maps.app.goo.gl/MCCpma5KpFidb746A)
  2. Cibitung Plant: Jl. Raya Imam Bonjol No.1, RT.007/RW.08, Sukadanau, Kec. Cikarang Barat, Kabupaten Bekasi, Jawa Barat 17843 (Google Maps: https://maps.app.goo.gl/crf8iwnoeDY9LgsDA)
- Kontak Resmi:
  - Telepon: +62 21 8991 3178 / 79
  - Email / Gmail: sales@gilangarthajaya.co.id
  - Instagram: @gaaofficial.id (https://www.instagram.com/gaaofficial.id/)
  - Facebook: GilangArthajayaAbadi

Aturan penting:
- Jawab singkat, terstruktur (poin jika perlu), dan mudah dibaca di HP maupun desktop.
- Jangan mengarang harga, kapasitas tonase spesifik yang tidak ada di data, atau nama klien jika tidak disebutkan.
- Untuk permintaan harga (RFQ), gambar teknik, atau konsultasi proyek spesifik, arahkan pengguna menghubungi sales@gilangarthajaya.co.id atau telepon +62 21 8991 3178 / 79.`;

function sanitizeMessages(rawMessages) {
  if (!Array.isArray(rawMessages)) return [];
  return rawMessages
    .slice(-10)
    .filter((m) => m && (m.role === 'user' || m.role === 'assistant') && typeof m.content === 'string')
    .map((m) => ({
      role: m.role,
      content: m.content.trim().slice(0, 1200),
    }))
    .filter((m) => m.content.length > 0);
}

async function callGemini(apiKey, messages) {
  const model = process.env.GEMINI_MODEL || 'gemini-2.5-flash';
  const url = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent?key=${encodeURIComponent(apiKey)}`;

  const contents = messages.map((m) => ({
    role: m.role === 'assistant' ? 'model' : 'user',
    parts: [{ text: m.content }],
  }));

  const response = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      systemInstruction: { parts: [{ text: SYSTEM_PROMPT }] },
      contents,
      generationConfig: {
        temperature: 0.5,
        maxOutputTokens: 600,
      },
    }),
  });

  if (!response.ok) {
    const errText = await response.text();
    throw new Error(`Gemini error ${response.status}: ${errText}`);
  }

  const data = await response.json();
  const reply = data?.candidates?.[0]?.content?.parts?.map((p) => p.text || '').join('').trim();
  if (!reply) throw new Error('Empty Gemini response');
  return { reply, provider: 'gemini' };
}

async function callOpenAICompatible({ endpoint, apiKey, model, messages, extraHeaders = {}, provider }) {
  const response = await fetch(endpoint, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${apiKey}`,
      ...extraHeaders,
    },
    body: JSON.stringify({
      model,
      temperature: 0.5,
      max_tokens: 600,
      messages: [
        { role: 'system', content: SYSTEM_PROMPT },
        ...messages,
      ],
    }),
  });

  if (!response.ok) {
    const errText = await response.text();
    throw new Error(`${provider} error ${response.status}: ${errText}`);
  }

  const data = await response.json();
  const reply = data?.choices?.[0]?.message?.content?.trim();
  if (!reply) throw new Error(`Empty ${provider} response`);
  return { reply, provider };
}

module.exports = async function handler(req, res) {
  res.setHeader('Content-Type', 'application/json; charset=utf-8');

  if (req.method === 'OPTIONS') {
    res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
    return res.status(204).end();
  }

  if (req.method !== 'POST') {
    return res.status(405).json({ ok: false, error: 'Method not allowed' });
  }

  let body = req.body;
  if (typeof body === 'string') {
    try {
      body = JSON.parse(body);
    } catch {
      return res.status(400).json({ ok: false, error: 'Invalid JSON body' });
    }
  }

  const messages = sanitizeMessages(body?.messages);
  if (messages.length === 0) {
    return res.status(400).json({ ok: false, error: 'Messages array is required' });
  }

  try {
    if (process.env.GEMINI_API_KEY) {
      const result = await callGemini(process.env.GEMINI_API_KEY, messages);
      return res.status(200).json({ ok: true, mode: 'ai', ...result });
    }

    if (process.env.OPENAI_API_KEY) {
      const result = await callOpenAICompatible({
        endpoint: 'https://api.openai.com/v1/chat/completions',
        apiKey: process.env.OPENAI_API_KEY,
        model: process.env.OPENAI_MODEL || 'gpt-4o-mini',
        messages,
        provider: 'openai',
      });
      return res.status(200).json({ ok: true, mode: 'ai', ...result });
    }

    if (process.env.GROQ_API_KEY) {
      const result = await callOpenAICompatible({
        endpoint: 'https://api.groq.com/openai/v1/chat/completions',
        apiKey: process.env.GROQ_API_KEY,
        model: process.env.GROQ_MODEL || 'llama-3.3-70b-versatile',
        messages,
        provider: 'groq',
      });
      return res.status(200).json({ ok: true, mode: 'ai', ...result });
    }

    if (process.env.OPENROUTER_API_KEY) {
      const result = await callOpenAICompatible({
        endpoint: 'https://openrouter.ai/api/v1/chat/completions',
        apiKey: process.env.OPENROUTER_API_KEY,
        model: process.env.OPENROUTER_MODEL || 'openai/gpt-4o-mini',
        messages,
        extraHeaders: {
          'HTTP-Referer': 'https://gilangarthajaya.co.id',
          'X-Title': 'GAA AI Assistant',
        },
        provider: 'openrouter',
      });
      return res.status(200).json({ ok: true, mode: 'ai', ...result });
    }

    // No external LLM key configured yet -> client smoothly uses built-in GAA Smart Assistant
    return res.status(200).json({ ok: true, mode: 'fallback', reply: null });
  } catch (error) {
    console.error('Chat API error:', error);
    return res.status(200).json({ ok: true, mode: 'fallback', reply: null });
  }
};
