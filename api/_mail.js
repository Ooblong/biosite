// Sign-ups go to Kit (https://kit.com, API v4: https://developers.kit.com). No key, no sending.
// Kit does the emailing itself:
//  - Download: the visitor is added to the "My Photo Gallery" form (KIT_DOWNLOAD_FORM_ID). In Kit, an
//    automation "When a subscriber joins this form → send the download email" delivers the app.
//  - Newsletter: the visitor gets the newsletter tag (KIT_NEWSLETTER_TAG_ID). Only people with that tag
//    should receive newsletters; download-only people did not ask for them.
const API = () => process.env.KIT_API_BASE || 'https://api.kit.com';
const hits = new Map();

export function configured() {
  const e = process.env;
  return { email: !!e.KIT_API_KEY, download: !!(e.KIT_API_KEY && e.KIT_DOWNLOAD_FORM_ID), newsletter: !!(e.KIT_API_KEY && e.KIT_NEWSLETTER_TAG_ID) };
}

function limited(ip) {
  const now = Date.now(), win = 10 * 60 * 1000, max = Number(process.env.RATE_LIMIT_MAX || 8);
  const list = (hits.get(ip) || []).filter(t => now - t < win);
  list.push(now); hits.set(ip, list);
  return list.length > max;
}

const validEmail = s => typeof s === 'string' && s.length <= 254 && /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(s);
const id = v => encodeURIComponent(String(v).trim());

async function kit(path, body) {
  const r = await fetch(API() + path, {
    method: 'POST',
    headers: { 'X-Kit-Api-Key': process.env.KIT_API_KEY, 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify(body)
  });
  return r.status;      // 201 = added, 200 = was already there
}
const ok = s => s === 200 || s === 201;

// Kit only adds existing subscribers to forms and tags, so create (or find) them first
const createSubscriber = email => kit('/v4/subscribers', { email_address: email });
const addToForm = (form, email) => kit(`/v4/forms/${id(form)}/subscribers`, { email_address: email });
const tag = (t, email) => kit(`/v4/tags/${id(t)}/subscribers`, { email_address: email });

export async function subscribe({ email, kind, newsletter, marketing, website }, ip = 'local') {
  if (website) return [200, { ok: true, sent: false }];           // hidden field, only bots fill it
  if (limited(ip)) return [429, { ok: false, error: 'rate_limited' }];
  email = String(email || '').trim().toLowerCase();
  if (!validEmail(email)) return [400, { ok: false, error: 'invalid_email' }];
  if (!['download', 'newsletter'].includes(kind)) return [400, { ok: false, error: 'invalid_kind' }];

  const c = configured(), e = process.env;
  if (!c[kind]) return [503, { ok: false, error: 'not_configured' }];

  try {
    if (!ok(await createSubscriber(email))) return [502, { ok: false, error: 'provider_error' }];

    if (kind === 'newsletter') {
      if (!ok(await tag(e.KIT_NEWSLETTER_TAG_ID, email))) return [502, { ok: false, error: 'provider_error' }];
      if (marketing === true && e.KIT_MARKETING_TAG_ID) await tag(e.KIT_MARKETING_TAG_ID, email);
      return [200, { ok: true, subscribed: true }];
    }

    const joined = await addToForm(e.KIT_DOWNLOAD_FORM_ID, email);
    if (!ok(joined)) return [502, { ok: false, error: 'provider_error' }];
    let subscribed = false, subscribeFailed = false;
    if (newsletter === true) {
      subscribed = !!e.KIT_NEWSLETTER_TAG_ID && ok(await tag(e.KIT_NEWSLETTER_TAG_ID, email));
      subscribeFailed = !subscribed;
    }
    // 200 = already on the form: Kit's automation only runs once per person, so no new email goes out
    return [200, { ok: true, sent: true, already: joined === 200, subscribed, subscribeFailed }];
  } catch {
    return [502, { ok: false, error: 'provider_error' }];
  }
}
