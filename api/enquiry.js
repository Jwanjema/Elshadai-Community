const MAX_BODY_BYTES = 16 * 1024;

function sendJson(res, status, payload) {
  res.status(status).setHeader('Content-Type', 'application/json; charset=utf-8');
  res.setHeader('Cache-Control', 'no-store');
  return res.end(JSON.stringify(payload));
}

function clean(value, maxLength) {
  return typeof value === 'string'
    ? value.replace(/[\u0000-\u001f\u007f]/g, ' ').trim().slice(0, maxLength)
    : '';
}

function escapeHtml(value) {
  return value.replace(/[&<>"']/g, character => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  })[character]);
}

function validEmail(value) {
  return value.length <= 254 && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

function validDate(value) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const parsed = new Date(`${value}T00:00:00.000Z`);
  return !Number.isNaN(parsed.getTime()) && parsed.toISOString().slice(0, 10) === value;
}

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return sendJson(res, 405, { message: 'Use POST to send an enquiry.' });
  }

  const contentType = String(req.headers['content-type'] || '');
  if (!contentType.toLowerCase().startsWith('application/json')) {
    return sendJson(res, 415, { message: 'The enquiry could not be read. Please try again.' });
  }

  const declaredLength = Number(req.headers['content-length'] || 0);
  if (declaredLength > MAX_BODY_BYTES) {
    return sendJson(res, 413, { message: 'The enquiry is too large. Please shorten your message and try again.' });
  }

  const host = req.headers.host;
  const origin = req.headers.origin;
  if (host && origin) {
    try {
      if (new URL(origin).host !== host) return sendJson(res, 403, { message: 'This enquiry could not be accepted.' });
    } catch {
      return sendJson(res, 403, { message: 'This enquiry could not be accepted.' });
    }
  }

  let body = req.body;
  if (typeof body === 'string') {
    if (Buffer.byteLength(body, 'utf8') > MAX_BODY_BYTES) {
      return sendJson(res, 413, { message: 'The enquiry is too large. Please shorten your message and try again.' });
    }
    try {
      body = JSON.parse(body);
    } catch {
      return sendJson(res, 400, { message: 'Please check the enquiry details and try again.' });
    }
  }
  if (!body || typeof body !== 'object' || Array.isArray(body)) {
    return sendJson(res, 400, { message: 'Please check the enquiry details and try again.' });
  }

  if (clean(body.website, 200)) return sendJson(res, 200, { ok: true });
  if (Buffer.byteLength(JSON.stringify(body), 'utf8') > MAX_BODY_BYTES) {
    return sendJson(res, 413, { message: 'The enquiry is too large. Please shorten your message and try again.' });
  }

  const experience = clean(body.experience, 160);
  const name = clean(body.name, 100);
  const email = clean(body.email, 254);
  const date = clean(body.date, 10);
  const guestsText = clean(String(body.guests ?? ''), 4);
  const notes = clean(body.notes, 1000);
  const interests = Array.isArray(body.interests)
    ? [...new Set(body.interests.slice(0, 12).map(item => clean(item, 100)).filter(Boolean))]
    : [];

  if (!experience || !name || !validEmail(email)) {
    return sendJson(res, 400, { message: 'Please enter your experience, name and a valid email address.' });
  }
  if (date && !validDate(date)) {
    return sendJson(res, 400, { message: 'Please check your preferred date and try again.' });
  }
  if (guestsText && (!/^\d{1,4}$/.test(guestsText) || Number(guestsText) < 1 || Number(guestsText) > 1000)) {
    return sendJson(res, 400, { message: 'Please enter a group size between 1 and 1,000.' });
  }

  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.RESEND_FROM_EMAIL;
  const to = process.env.ENQUIRY_TO_EMAIL;
  const templateId = process.env.RESEND_TEMPLATE_ID;
  if (!apiKey || !from || !to || !templateId) {
    return sendJson(res, 503, { message: 'Email enquiries are not set up yet. Please use WhatsApp or call our team.' });
  }

  const variables = {
    EXPERIENCE: escapeHtml(experience),
    DATE: escapeHtml(date || 'Not decided'),
    GUESTS: escapeHtml(guestsText || 'Not decided'),
    INTERESTS: escapeHtml(interests.join(', ') || 'None listed'),
    NAME: escapeHtml(name),
    VISITOR_EMAIL: escapeHtml(email),
    NOTES: escapeHtml(notes || 'No additional message')
  };

  try {
    const response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
        'User-Agent': 'elshadai-community-tourism/1.0'
      },
      body: JSON.stringify({
        from,
        to: [to],
        reply_to: [email],
        subject: `New website enquiry: ${experience}`,
        template: { id: templateId, variables }
      }),
      signal: AbortSignal.timeout(10000)
    });
    if (!response.ok) return sendJson(res, 502, { message: 'We could not send your enquiry right now. Please try again or use WhatsApp.' });
    return sendJson(res, 200, { ok: true });
  } catch {
    return sendJson(res, 502, { message: 'We could not send your enquiry right now. Please try again or use WhatsApp.' });
  }
}
