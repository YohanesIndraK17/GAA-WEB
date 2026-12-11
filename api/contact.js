/**
 * Vercel Serverless Function: /api/contact
 * Menerima form "Send us a message" dan mengirimkannya ke sales@gilangarthajaya.co.id.
 *
 * Konfigurasi (Environment Variables di Vercel):
 * - RESEND_API_KEY   -> kirim lewat Resend (https://resend.com) [disarankan]
 * - SENDGRID_API_KEY -> alternatif lewat SendGrid
 * - CONTACT_TO_EMAIL   (opsional, default sales@gilangarthajaya.co.id)
 * - CONTACT_FROM_EMAIL (opsional, alamat pengirim yang terverifikasi)
 *
 * Jika tidak ada API key, endpoint mengembalikan mode "fallback" dan
 * website otomatis membuka Gmail compose yang sudah terisi.
 */

const TO_EMAIL = process.env.CONTACT_TO_EMAIL || 'sales@gilangarthajaya.co.id';
const FROM_EMAIL = process.env.CONTACT_FROM_EMAIL || 'GAA Website <onboarding@resend.dev>';

function sanitize(value, max = 2000) {
  return String(value || '').trim().slice(0, max);
}

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

async function sendWithResend(apiKey, payload) {
  const res = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${apiKey}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(payload),
  });
  if (!res.ok) throw new Error(`Resend error ${res.status}: ${await res.text()}`);
}

async function sendWithSendGrid(apiKey, payload) {
  const res = await fetch('https://api.sendgrid.com/v3/mail/send', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${apiKey}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      personalizations: [{ to: [{ email: payload.to }] }],
      from: { email: (payload.from.match(/<(.+)>/) || [])[1] || payload.from, name: 'GAA Website' },
      reply_to: { email: payload.replyTo },
      subject: payload.subject,
      content: [
        { type: 'text/plain', value: payload.text },
        { type: 'text/html', value: payload.html },
      ],
    }),
  });
  if (!res.ok) throw new Error(`SendGrid error ${res.status}: ${await res.text()}`);
}

module.exports = async (req, res) => {
  if (req.method !== 'POST') {
    return res.status(405).json({ ok: false, error: 'Method not allowed' });
  }

  try {
    const raw = typeof req.body === 'string' ? JSON.parse(req.body || '{}') : (req.body || {});
    const name = sanitize(raw.name, 120);
    const email = sanitize(raw.email, 160);
    const subject = sanitize(raw.subject, 160);
    const message = sanitize(raw.message, 4000);

    if (!name || !email || !subject || !message) {
      return res.status(400).json({ ok: false, mode: 'invalid', error: 'Semua field wajib diisi.' });
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return res.status(400).json({ ok: false, mode: 'invalid', error: 'Email tidak valid.' });
    }

    const mailSubject = `[Website Inquiry] ${subject}`;
    const text = [
      'Pesan baru dari form website gilangarthajaya.co.id',
      '',
      `Full Name: ${name}`,
      `Email Address: ${email}`,
      `Subject: ${subject}`,
      '',
      'Message:',
      message,
    ].join('\n');

    const html = `
      <div style="font-family:Arial,sans-serif;line-height:1.6;color:#222">
        <h2 style="margin:0 0 12px">Pesan baru dari form website</h2>
        <p style="margin:0 0 4px"><strong>Full Name:</strong> ${escapeHtml(name)}</p>
        <p style="margin:0 0 4px"><strong>Email Address:</strong> ${escapeHtml(email)}</p>
        <p style="margin:0 0 12px"><strong>Subject:</strong> ${escapeHtml(subject)}</p>
        <p style="margin:0 0 4px"><strong>Message:</strong></p>
        <p style="white-space:pre-wrap;margin:0">${escapeHtml(message)}</p>
        <hr style="margin:16px 0;border:none;border-top:1px solid #ddd" />
        <p style="color:#888;margin:0">Dikirim dari form kontak gilangarthajaya.co.id</p>
      </div>`;

    const payload = {
      from: FROM_EMAIL,
      to: TO_EMAIL,
      replyTo: email,
      subject: mailSubject,
      text,
      html,
    };

    if (process.env.RESEND_API_KEY) {
      await sendWithResend(process.env.RESEND_API_KEY, {
        from: payload.from,
        to: payload.to,
        reply_to: payload.replyTo,
        subject: payload.subject,
        text: payload.text,
        html: payload.html,
      });
      return res.status(200).json({ ok: true, mode: 'sent', provider: 'resend' });
    }

    if (process.env.SENDGRID_API_KEY) {
      await sendWithSendGrid(process.env.SENDGRID_API_KEY, payload);
      return res.status(200).json({ ok: true, mode: 'sent', provider: 'sendgrid' });
    }

    // Belum ada API key -> client membuka Gmail compose yang sudah terisi
    return res.status(200).json({ ok: true, mode: 'fallback' });
  } catch (error) {
    console.error('Contact API error:', error);
    return res.status(200).json({ ok: true, mode: 'fallback' });
  }
};
