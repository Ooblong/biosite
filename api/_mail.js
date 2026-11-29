// Sign-ups go to Kit (https://kit.com, API v4: https://developers.kit.com). No key, no sending.
// Kit does the emailing itself:
//  - Download: the visitor is added to the "My Photo Gallery" form in Kit (KIT_DOWNLOAD_FORM_ID). The form's
//    confirmation email (Form → Settings → Confirmation email) has a button that confirms them and opens
//    /library/start/ (set there under "After confirming redirect to → URL"), which then opens the Photo Gallery App.
//  - Newsletter: the visitor gets the "Newsletter" tag. Only people with that tag should receive newsletters;
//    download-only people did not ask for them. The tag is found by its name, so no tag ID is needed
//    (set KIT_NEWSLETTER_TAG to use another name, or KIT_NEWSLETTER_TAG_ID to skip the lookup).
const API = () => process.env.KIT_API_BASE || 'https://api.kit.com';
const hits = new Map();

export function configured() {
  const e = process.env;
  return { email: !!e.KIT_API_KEY, download: !!(e.KIT_API_KEY && e.KIT_DOWNLOAD_FORM_ID), newsletter: !!e.KIT_API_KEY };
}

function limited(ip) {
  const now = Date.now(), win = 10 * 60 * 1000, max = Number(process.env.RATE_LIMIT_MAX || 8);
  const list = (hits.get(ip) || []).filter(t => now - t < win);
  list.push(now); hits.set(ip, list);
  return list.length > max;
}

const validEmail = s => typeof s === 'string' && s.length <= 254 && /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(s);
const id = v => encodeURIComponent(String(v).trim());
const headers = () => ({ 'X-Kit-Api-Key': process.env.KIT_API_KEY, 'Content-Type': 'application/json', Accept: 'application/json' });

async function kit(path, body) {
  const r = await fetch(API() + path, { method: 'POST', headers: headers(), body: JSON.stringify(body) });
  return r.status;      // 201 = added, 200 = was already there
}
const ok = s => s === 200 || s === 201;

// Find a tag's ID by its name (case doesn't matter). Remembered once found.
const tagIds = new Map();
async function tagId(givenId, name) {
  if (givenId) return String(givenId).trim();
  const key = String(name || '').trim().toLowerCase();
  if (!key) return null;
  if (tagIds.has(key)) return tagIds.get(key);
  let after = '';
  for (let page = 0; page < 20; page++) {
    const r = await fetch(`${API()}/v4/tags?per_page=1000${after ? '&after=' + encodeURIComponent(after) : ''}`, { headers: headers() });
    if (!r.ok) return null;
    const d = await r.json().catch(() => ({}));
    const hit = (d.tags || []).find(t => String(t.name || '').trim().toLowerCase() === key);
    if (hit) { tagIds.set(key, String(hit.id)); return String(hit.id); }
    if (!d.pagination || !d.pagination.has_next_page || !d.pagination.end_cursor) return null;
    after = d.pagination.end_cursor;
  }
  return null;
}
const newsletterTag = () => tagId(process.env.KIT_NEWSLETTER_TAG_ID, process.env.KIT_NEWSLETTER_TAG || 'Newsletter');
const marketingTag = () => tagId(process.env.KIT_MARKETING_TAG_ID, process.env.KIT_MARKETING_TAG);

// Kit only adds existing subscribers to forms and tags, so create (or find) them first.
// Download sign-ups start "inactive" (unconfirmed): joining the form then sends the form's confirmation
// email, whose button confirms them and hands over the app. Kit leaves existing subscribers' state as it is.
const createSubscriber = (email, state, firstName) => kit('/v4/subscribers', { email_address: email, ...(firstName ? { first_name: firstName } : {}), ...(state ? { state } : {}) });
// The first name people type, kept short and plain (Kit greets them with it in the email)
const cleanName = v => String(v || '').replace(/[<>"{}\\]/g, '').replace(/\s+/g, ' ').trim().slice(0, 40);
const addToForm = (form, email) => kit(`/v4/forms/${id(form)}/subscribers`, { email_address: email });
const tag = (t, email) => kit(`/v4/tags/${id(t)}/subscribers`, { email_address: email });

export async function subscribe({ email, kind, newsletter, marketing, website, first_name }, ip = 'local') {
  const name = cleanName(first_name);
  if (website) return [200, { ok: true, sent: false }];           // hidden field, only bots fill it
  if (limited(ip)) return [429, { ok: false, error: 'rate_limited' }];
  email = String(email || '').trim().toLowerCase();
  if (!validEmail(email)) return [400, { ok: false, error: 'invalid_email' }];
  if (!['download', 'newsletter'].includes(kind)) return [400, { ok: false, error: 'invalid_kind' }];
  if (kind === 'download' && !name) return [400, { ok: false, error: 'missing_name' }];

  const c = configured(), e = process.env;
  if (!c[kind]) return [503, { ok: false, error: 'not_configured' }];

  try {
    if (kind === 'newsletter') {
      const nt = await newsletterTag();
      if (!nt) return [503, { ok: false, error: 'not_configured' }];   // no "Newsletter" tag in Kit yet
      if (!ok(await createSubscriber(email, undefined, name))) return [502, { ok: false, error: 'provider_error' }];
      if (!ok(await tag(nt, email))) return [502, { ok: false, error: 'provider_error' }];
      if (marketing === true) { const mt = await marketingTag(); if (mt) await tag(mt, email); }
      return [200, { ok: true, subscribed: true }];
    }

    if (!ok(await createSubscriber(email, 'inactive', name))) return [502, { ok: false, error: 'provider_error' }];
    const joined = await addToForm(e.KIT_DOWNLOAD_FORM_ID, email);
    if (!ok(joined)) return [502, { ok: false, error: 'provider_error' }];
    let subscribed = false, subscribeFailed = false;
    if (newsletter === true) {
      const nt = await newsletterTag();
      subscribed = !!nt && ok(await tag(nt, email));
      subscribeFailed = !subscribed;
    }
    // 200 = already on the form: Kit sends the confirmation email only once per person, so no new email goes out
    return [200, { ok: true, sent: true, already: joined === 200, subscribed, subscribeFailed }];
  } catch {
    return [502, { ok: false, error: 'provider_error' }];
  }
}
