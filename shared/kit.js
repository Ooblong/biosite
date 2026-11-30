/* Shared behaviour for all the sites: content binding, forms, product preview,
   dialogs. Each site brings its own design; this file holds the parts that must
   work the same everywhere. */
(function () {
  const S = window.SITE;
  const script = document.currentScript;
  const ROOT = script ? script.src.replace(/shared\/kit\.js.*$/, '') : '/';
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const get = p => p.split('.').reduce((o, k) => (o == null ? o : o[k]), S);
  const asset = p => (/^(https?:|data:|\/)/.test(p) ? p : ROOT + p);

  /* ── icons ─────────────────────────────────────────── */
  const ICONS = {
    instagram: '<rect x="3.5" y="3.5" width="17" height="17" rx="5" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="17" cy="7" r="1.3" fill="currentColor"/>',
    tiktok: '<path d="M14 3v11.5a3.5 3.5 0 1 1-3.5-3.5" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/><path d="M14 3c.4 3 2.4 5 5.5 5.3" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/>',
    youtube: '<rect x="2.5" y="5.5" width="19" height="13" rx="4" fill="none" stroke="currentColor" stroke-width="2"/><path d="M10 9l5 3-5 3z" fill="currentColor"/>',
    facebook: '<path d="M13.5 21v-7.6h2.6l.4-3h-3V8.6c0-.9.3-1.5 1.5-1.5h1.6V4.4c-.3 0-1.2-.1-2.3-.1-2.3 0-3.8 1.4-3.8 3.9v2.2H8v3h2.5V21z" fill="currentColor"/>',
    email: '<rect x="3" y="5.5" width="18" height="13" rx="3" fill="none" stroke="currentColor" stroke-width="2"/><path d="m4 7.5 8 5.5 8-5.5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>',
    linkedin: '<circle cx="6.1" cy="6.4" r="1.75" fill="currentColor"/><rect x="4.7" y="9.3" width="2.8" height="9.9" rx=".4" fill="currentColor"/><path d="M10.2 9.3h2.7v1.4c.5-.9 1.7-1.7 3.3-1.7 3 0 3.7 1.9 3.7 4.5v5.7h-2.8v-5.1c0-1.3-.3-2.4-1.7-2.4s-2.1 1-2.1 2.5v5h-2.8Z" fill="currentColor"/>',
    threads: '<path d="M17 8.6C16.1 6.4 14.3 5 12 5c-3.9 0-6.5 2.9-6.5 7s2.6 7 6.5 7c3 0 5.2-1.6 5.8-4 .7-2.9-1.4-5-4.9-5-2.5 0-4 1.2-4 2.9 0 1.5 1.3 2.6 3.1 2.6 2.6 0 4-2 3.7-5.6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>',
    x: '<path d="M4.2 4h4.3l11.3 16h-4.3Z" fill="currentColor"/><path d="M19.2 4.3l-6 6.7M10.8 13.2 4.8 19.7" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>',
    pinterest: '<path transform="translate(2.6 2.6) scale(.783)" d="M12.017 0C5.396 0 .029 5.367.029 11.987c0 5.079 3.158 9.417 7.618 11.162-.105-.949-.199-2.403.041-3.439.219-.937 1.406-5.957 1.406-5.957s-.359-.72-.359-1.781c0-1.663.967-2.911 2.168-2.911 1.024 0 1.518.769 1.518 1.688 0 1.029-.653 2.567-.992 3.992-.285 1.193.6 2.165 1.775 2.165 2.128 0 3.768-2.245 3.768-5.487 0-2.861-2.063-4.869-5.008-4.869-3.41 0-5.409 2.562-5.409 5.199 0 1.033.394 2.143.889 2.741.099.12.112.225.085.345-.09.375-.293 1.199-.334 1.363-.053.225-.172.271-.401.165-1.495-.69-2.433-2.878-2.433-4.646 0-3.776 2.748-7.252 7.92-7.252 4.158 0 7.392 2.967 7.392 6.923 0 4.135-2.607 7.462-6.233 7.462-1.214 0-2.354-.629-2.758-1.379l-.749 2.848c-.269 1.045-1.004 2.352-1.498 3.146 1.123.345 2.306.535 3.55.535 6.607 0 11.985-5.365 11.985-11.987C23.97 5.39 18.592.026 11.985.026L12.017 0z" fill="currentColor"/>' // Pinterest logo mark (Simple Icons, CC0), scaled to sit like the other icons
  };
  const icon = (id, size = 22) => `<svg width="${size}" height="${size}" viewBox="0 0 24 24" aria-hidden="true">${ICONS[id] || ''}</svg>`;

  /* ── procedural sample pictures, used only in illustrative previews ── */
  const PAL = [
    ['#ffb36b', '#ff6f6f', '#ffe9b0', '#a14a6b', '#5b2a55', '#3a7ca5'],
    ['#9fd8ff', '#e8f6ff', '#fff6c9', '#7d9fb6', '#46627c', '#6aa8c9'],
    ['#2a2f6e', '#c75c8a', '#ffd9a0', '#3d2b63', '#1c1838', '#4a4f96'],
    ['#b8e8c6', '#fdf3bf', '#fffbe0', '#5fa374', '#2f6b52', '#7cc2b1'],
    ['#ffd1dc', '#fff0e0', '#ffffff', '#c98aa5', '#7b5a86', '#a6c6e0'],
    ['#f7a34b', '#ffdb70', '#fff4c4', '#c9702e', '#74391f', '#d9a050'],
    ['#123a5a', '#2e7ea1', '#e8f4f8', '#1b5772', '#0b2638', '#3fa6b8'],
    ['#dfe7ee', '#f7f9fb', '#ffffff', '#a4b6c6', '#6c8296', '#c7d5e0'],
    ['#ff8f5a', '#7a3f9a', '#ffe08a', '#47306f', '#1f1a3f', '#b0568c']
  ];
  function art(i, w = 320, h = 320) {
    const p = PAL[i % PAL.length]; let s = (i + 1) * 9301;
    const r = () => (s = (s * 9301 + 49297) % 233280) / 233280;
    const ridge = (base, amp) => {
      let d = `M0 ${h}`; const n = 7;
      for (let k = 0; k <= n; k++) d += ` L${(k / n * w).toFixed(0)} ${(base + (r() - .5) * amp).toFixed(0)}`;
      return d + ` L${w} ${h}Z`;
    };
    const id = `g${i}x${Math.floor(Math.random() * 1e6)}`;
    const sun = `<circle cx="${w * (.25 + r() * .5)}" cy="${h * (.22 + r() * .2)}" r="${h * (.09 + r() * .07)}" fill="${p[2]}"/>`;
    const water = i % 3 === 0 ? `<rect y="${h * .76}" width="${w}" height="${h * .24}" fill="${p[5]}"/><rect y="${h * .8}" x="${w * .2}" width="${w * .4}" height="2" fill="${p[2]}" opacity=".6"/>` : '';
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs><linearGradient id="${id}" x2="0" y2="1"><stop stop-color="${p[0]}"/><stop offset="1" stop-color="${p[1]}"/></linearGradient></defs><rect width="${w}" height="${h}" fill="url(#${id})"/>${sun}<path d="${ridge(h * .58, h * .3)}" fill="${p[3]}"/><path d="${ridge(h * .74, h * .22)}" fill="${p[4]}"/>${water}</svg>`;
  }
  const artUri = (i, w, h) => 'data:image/svg+xml,' + encodeURIComponent(art(i, w, h));

  /* ── avatar ────────────────────────────────────────── */
  function avatar(el) {
    const p = S.person;
    if (p.avatar) el.innerHTML = `<img src="${esc(asset(p.avatar))}" alt="${esc(p.name)}">`;
    else { el.textContent = p.initials; el.setAttribute('role', 'img'); el.setAttribute('aria-label', `${p.name}, profile picture placeholder`); }
  }

  /* ── links ─────────────────────────────────────────── */
  function link(l, inner, cls = '') {
    const c = esc(cls);
    if (l.action === 'get') return `<button type="button" class="${c}" data-get>${inner}</button>`;
    if (l.url) return `<a class="${c}" href="${esc(l.url)}" target="_blank" rel="noopener">${inner}</a>`;
    return `<span class="${c} is-soon" aria-disabled="true">${inner}</span>`;
  }
  function socials(el) {
    const labelled = el.dataset.soc === 'label';
    // data-soc="mailpill": email leaves the icon row and shows as a pill with the address, on its own line below
    const pill = el.dataset.soc === 'mailpill' && S.socials.find(s => /^mailto:/.test(s.url));
    const list = pill ? S.socials.filter(s => s !== pill) : S.socials;
    const addr = pill ? pill.url.replace(/^mailto:/, '').split('?')[0] : '';
    el.innerHTML = list.map(s => {
      const inner = `${icon(s.id)}<span class="${labelled ? '' : 'k-vh'}">${esc(s.label)}</span>`;
      return s.url
        ? `<a class="k-soc" href="${esc(s.url)}"${/^mailto:/.test(s.url) ? '' : ' target="_blank" rel="noopener"'}>${inner}</a>` // email opens the mail app, not a new tab
        : `<button type="button" class="k-soc" data-unset="${esc(s.label)} link">${inner}</button>`;
    }).join('') + (pill
      ? `<div class="k-mailrow"><button type="button" class="k-mailpill" data-copy="${esc(addr)}" aria-label="Copy email address ${esc(addr)}">${icon(pill.id)}<span aria-live="polite">${esc(addr)}</span></button></div>`
      : '');
    if (!pill) return;
    el.style.setProperty('--soc-n', list.length); // how many icon columns the pill should span
    // tapping the pill copies the address (it doesn't open a mail app), then says so for a moment
    const btn = el.querySelector('.k-mailpill'), txt = btn.querySelector('span');
    let timer;
    btn.addEventListener('click', async () => {
      let ok = false;
      try { await navigator.clipboard.writeText(addr); ok = true; } catch (_) {
        const t = document.createElement('textarea'); // fallback for older browsers
        t.value = addr; t.setAttribute('readonly', ''); t.style.cssText = 'position:fixed;opacity:0';
        document.body.appendChild(t); t.select();
        try { ok = document.execCommand('copy'); } catch (_) {}
        t.remove();
      }
      txt.textContent = ok ? 'Email copied ✓' : addr;
      btn.classList.toggle('is-copied', ok);
      clearTimeout(timer);
      timer = setTimeout(() => { txt.textContent = addr; btn.classList.remove('is-copied'); }, 1800);
    });
  }
  function buildingLink(el) {
    if (S.building.url) { el.href = S.building.url; el.target = '_blank'; el.rel = 'noopener'; }
    else el.hidden = true;
  }

  /* ── toast ─────────────────────────────────────────── */
  let toastT;
  function toast(msg) {
    let t = $('.k-toast');
    if (!t) { t = document.createElement('div'); t.className = 'k-toast'; t.setAttribute('role', 'status'); (openDlg() || document.body).append(t); }
    else (openDlg() || document.body).append(t);
    t.textContent = msg; t.classList.add('on');
    clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove('on'), 2800);
  }
  const openDlg = () => $('dialog.k-dlg[open]');

  /* ── forms: real POST, honest outcomes ─────────────── */
  let n = 0;
  const FAIL = {
    not_configured: 'Not connected yet. Email delivery still needs setting up, so nothing was sent.',
    missing_name: 'Add your first name so I know who to celebrate.',
    invalid_email: 'That email address doesn\'t look right. Check it and try again.',
    rate_limited: 'Too many tries. Wait a few minutes and try again.',
    provider_error: 'The email service didn\'t accept that. Nothing was sent. Try again in a moment.',
    offline: 'Couldn\'t reach the server, so nothing was sent. Check your connection and try again.'
  };
  function form(el, opts = {}) {
    const kind = opts.kind || el.dataset.form;
    const id = `k${++n}`;
    const dl = kind === 'download';
    const btn = opts.button || el.dataset.btn || (dl ? (S.download.button || 'Email me the app') : 'Subscribe');
    const ph = opts.placeholder || el.dataset.ph || 'you@email.com';
    const opt = dl ? S.download.optIn : S.newsletter.consent;
    el.innerHTML = `<form class="k-form" novalidate>
      <div class="k-row">${dl ? `
        <label class="k-vh" for="${id}n">First name</label>
        <input class="k-in k-name" id="${id}n" type="text" name="first_name" required autocomplete="given-name" autocapitalize="words" maxlength="40" placeholder="Your first name">` : ''}
        <label class="k-vh" for="${id}">Email address</label>
        <input class="k-in" id="${id}" type="email" name="email" required autocomplete="email" inputmode="email" autocapitalize="off" spellcheck="false" placeholder="${esc(ph)}">
        <button class="k-btn" type="submit">${esc(btn)}</button>
      </div>
      <label class="k-chk"><input type="checkbox" name="opt"><span>${esc(opt)}</span></label>
      <input class="k-hp" type="text" name="website" tabindex="-1" autocomplete="off" aria-hidden="true">
      <p class="k-msg" role="status" aria-live="polite"></p>
    </form>`;
    const f = $('form', el), msg = $('.k-msg', f), sub = $('.k-btn', f);
    const say = (t, state) => { msg.textContent = t; msg.dataset.state = state; };
    f.addEventListener('submit', async e => {
      e.preventDefault();
      const email = f.email.value.trim();
      if (dl && !cleanName(f.first_name.value)) { say(FAIL.missing_name, 'err'); f.first_name.focus(); return; }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) { say(FAIL.invalid_email, 'err'); f.email.focus(); return; }
      sub.disabled = true; sub.dataset.label = sub.textContent; sub.textContent = 'Sending…'; say('', '');
      try {
        const body = { email, kind, website: f.website.value };
        const name = dl ? cleanName(f.first_name.value) : '';
        if (name) body.first_name = name;
        if (dl) body.newsletter = f.opt.checked; else { body.newsletter = true; body.marketing = f.opt.checked; }
        const r = await fetch(ROOT + 'api/subscribe', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) });
        const d = await r.json().catch(() => ({}));
        if (r.ok && d.ok && (d.sent || d.subscribed)) {
          if (dl) celebrate(el, { name, email, already: d.already, subscribeFailed: d.subscribeFailed });
          else if (!thanks(el)) say(`Subscribed ${email}.`, 'ok');
          f.reset(); f.dispatchEvent(new CustomEvent('bio:success', { bubbles: true, detail: { kind, email } }));
        } else say(FAIL[d.error] || (r.status === 404 ? FAIL.not_configured : FAIL.provider_error), 'err');
      } catch { say(FAIL.offline, 'err'); }
      sub.disabled = false; sub.textContent = sub.dataset.label;
    });
  }

  /* ── newsletter success: the card turns into a quiet thank-you, in place ── */
  // The form fades and settles away, then a drawn check mark in a thin circle, two champagne sparkles
  // and the message fade in. The card keeps its height, so nothing below it moves.
  function thanks(el) {
    const T = S.newsletter && S.newsletter.thanks;
    if (!T) return false;
    const card = el.closest('.news, [data-news]') || el.parentElement;
    const SP = '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M10 0c.7 5.6 3.4 9.3 10 10-6.6.7-9.3 4.4-10 10-.7-5.6-3.4-9.3-10-10 6.6-.7 9.3-4.4 10-10Z"/></svg>';
    card.style.minHeight = card.offsetHeight + 'px';
    card.classList.add('k-thx-out');
    const box = document.createElement('div');
    box.className = 'k-thanks';
    box.setAttribute('role', 'status');
    box.innerHTML = `<div class="kt-mark" aria-hidden="true">
        <svg viewBox="0 0 48 48"><circle class="kt-ring" cx="24" cy="24" r="22"/><path class="kt-tick" d="M15.5 24.5l6 6 11-12.5"/></svg>
        <i class="kt-sp a">${SP}</i><i class="kt-sp b">${SP}</i></div>
      <h2>${esc(T.title)}</h2>
      <p>${esc(T.text)}</p>
      <p class="kt-sign">${esc(T.sign).replace('♡', '♡︎')}</p>`;    // ♡ stays a fine outline heart, not an emoji
    setTimeout(() => { card.classList.add('k-thanked'); card.append(box); }, reduced ? 0 : 280);
    return true;
  }

  /* ── download success: "A little gift for you." ─────────────────────────
     An ivory envelope opens, a Polaroid rises out, gold sparkles twinkle and champagne confetti falls. */
  // "sarah  o'neil" → "Sarah O'neil"; kept short and plain
  function cleanName(v) {
    const s = String(v || '').replace(/[<>"{}\\]/g, '').replace(/\s+/g, ' ').trim().slice(0, 40);
    return s ? s.charAt(0).toLocaleUpperCase() + s.slice(1) : '';
  }
  const ICON_MAIL = '<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><rect x="3" y="5.5" width="18" height="13" rx="2.5" fill="none" stroke="currentColor" stroke-width="1.5"/><path d="m3.8 7 8.2 6 8.2-6" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/></svg>';
  const ICON_SCREEN = '<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><rect x="3" y="4.5" width="18" height="12" rx="1.8" fill="none" stroke="currentColor" stroke-width="1.5"/><path d="M8.5 20h7M12 16.5V20" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>';
  // An editorial ivory envelope, built like a studio photograph: a heavy ivory pocket with fine grain,
  // faint side folds, an embossed wordmark and a visible paper edge, a square-shouldered flap, and a
  // photograph inside. Seen at a slight angle. The flap opens smoothly and the photo slides gently up.
  function envelope() {
    const pic = PHOTOS[2] || PHOTOS[0];
    // glitter: tiny gold specks in the open space around the envelope: never on the envelope, never over the
    // card below it. Each area gets a set number of specks, spaced out with a little randomness.
    // (Coordinates are inside the 240-wide gift box; the envelope spans x 30–210, the card starts at y 126.)
    const R = (a, b) => a + Math.random() * (b - a);
    const zones = [                                  // [count, x from, x to, y from, y to, spread along y?]
      [8, -28, 18, 0, 112, true],                    // left of the envelope
      [8, 222, 268, 0, 112, true],                   // right of the envelope
      [5, 46, 194, -18, -2, false]                   // above the open flap
    ];
    const sparks = zones.flatMap(([n, x0, x1, y0, y1, alongY]) => Array.from({ length: n }, (_, i) => {
      const slot = (alongY ? (y1 - y0) : (x1 - x0)) / n;                // even slots, jittered inside
      const x = alongY ? R(x0, x1) : x0 + slot * (i + R(.15, .85));
      const y = alongY ? y0 + slot * (i + R(.15, .85)) : R(y0, y1);
      const s = R(1.8, 4.4).toFixed(1);
      return `<i class="glt" style="left:${x.toFixed(0)}px;top:${y.toFixed(0)}px;--s:${s}px;--d:${R(1.7, 4.3).toFixed(2)}s;--t:${R(1.3, 2.8).toFixed(2)}s"></i>`;
    })).join('');
    return `<div class="gift" aria-hidden="true"><div class="gift-float">
        <div class="env-shadow"></div>
        <div class="env-in"><div class="env">
          <div class="env-cast"></div>
          <div class="env-back"></div>
          <div class="env-flap"><div class="flap-face in"></div><div class="flap-face out"></div></div>
          <figure class="env-photo"><img src="https://images.unsplash.com/photo-${pic[0]}?w=320&q=78&auto=format&fit=crop" alt="" decoding="async"></figure>
          <div class="env-front"><span class="emb"><small>Photo</small><b>Gallery</b><small>App</small></span></div>
        </div></div>
        ${sparks}
      </div></div>`;
  }
  function celebrate(el, { name, email, already, subscribeFailed }) {
    const host = el.closest('.k-dlg') || el;           // in the pop-up: the whole pop-up turns over
    const app = esc(S.product && S.product.name || 'the app');
    const C = (S.download && S.download.success) || {};
    const who = name ? esc(name) : '';
    const subtitle = esc(C.subtitle || 'Your app is on its way, {name}!')
      .replace(who ? '{name}' : /,?\s*\{name\}/, () => who);    // a function, so a "$" in a name stays as typed
    const steps = (C.steps || []).map(([t, d], i) => `<li><span class="gs-ic">${i ? ICON_SCREEN : ICON_MAIL}</span><span><b>${esc(t)}</b>${esc(d).split('\n').join('<br>')}</span></li>`).join('');   // \n in the text = a line break
    const box = document.createElement('div');
    box.className = 'k-yay' + (already ? ' is-back' : '');
    box.setAttribute('role', 'status');
    box.innerHTML = `${envelope()}
      <h2>${already ? `Welcome back${who ? ', ' + who : ''}.` : esc(C.title || 'A little gift for you.')}</h2>
      <p class="gs-sub">${already ? `You already have the ${app}. Look for the email “Your ${app} is ready”.` : subtitle}</p>
      <p class="gs-mail">${esc(email)}</p>
      ${already ? '' : `<ul class="gs-steps">${steps}</ul>`}
      <p class="gs-help">${esc(C.helper || 'Can’t find the email? Check your spam or junk folder.')}</p>
      ${subscribeFailed ? '<p class="gs-help">The newsletter sign-up didn’t go through, but your app is on its way.</p>' : ''}
      ${already || reduced ? '' : `<button type="button" class="k-yay-party" data-yay-party>🎉 ${esc(C.celebrate || 'Click to celebrate!')}</button>`}
      <button type="button" class="k-btn k-wide" data-yay-done>${esc(C.done || 'Done')}</button>`;
    host.classList.add('k-done');
    host.append(box);
    host.scrollTop = 0;
    const reset = () => { box.remove(); host.classList.remove('k-done'); };
    $('[data-yay-done]', box).onclick = () => { host.tagName === 'DIALOG' ? host.close() : reset(); };
    const party = $('[data-yay-party]', box);
    if (party) party.onclick = () => confetti();          // as many times as they like
    if (host.tagName === 'DIALOG') host.addEventListener('close', reset, { once: true });   // fresh form next time
    if (!already) setTimeout(confetti, 1500);             // as the photo slides out
  }

  // Champagne confetti: small paper pieces in champagne, gold and ivory that flutter as they fall from
  // both sides. Shown in a popover so it sits above the open pop-up (both live in the top layer).
  function confetti() {
    if (reduced || document.querySelectorAll('.k-confetti').length >= 3) return;   // a few bursts at once is plenty
    const COLOURS = ['#efe2c6', '#e2cc9c', '#d4b47a', '#c29a55', '#f7efe0', '#b98d48', '#e8d6ae'];
    const layer = document.createElement('div');
    layer.className = 'k-confetti';
    layer.setAttribute('aria-hidden', 'true');
    const pop = typeof layer.showPopover === 'function';
    if (pop) layer.popover = 'manual';
    (pop ? document.body : (openDlg() || document.body)).append(layer);
    if (pop) layer.showPopover();
    const W = innerWidth, H = innerHeight, small = W < 600, bits = [];
    const burst = (count, delay) => {
      for (let i = 0; i < count; i++) {
        const left = i % 2 === 0, s = document.createElement('span'), round = Math.random() < 0.28;
        const w = round ? 5 + Math.random() * 3 : 5 + Math.random() * 4, h = round ? w : w * (1.5 + Math.random() * 0.8);
        s.style.cssText = `width:${w}px;height:${h}px;background:${COLOURS[(Math.random() * COLOURS.length) | 0]};border-radius:${round ? '50%' : '1px'}`;
        layer.append(s);
        const speed = (small ? 0.92 : 1) * (14 + Math.random() * 9);        // fast enough to reach the top of the screen
        const angle = (-58 - Math.random() * 24) * Math.PI / 180;          // steeply up and inward, from each side
        bits.push({ s, delay, x: left ? -12 : W + 12, y: H * (0.72 + Math.random() * 0.2),
          vx: Math.cos(angle) * speed * (left ? 1 : -1), vy: Math.sin(angle) * speed,
          r: Math.random() * 360, vr: (Math.random() - .5) * 9, f: Math.random() * 6, vf: 0.12 + Math.random() * 0.12,
          life: 3800 + Math.random() * 1000 });
      }
    };
    burst(small ? 80 : 120, 0);
    burst(small ? 44 : 64, 220);
    burst(small ? 26 : 40, 480);
    let t0 = 0, last = 0;
    const tick = now => {
      if (!t0) t0 = last = now;
      const k = Math.min(3, (now - last) / 16.67); last = now;              // same speed on 60 Hz and 120 Hz screens
      let alive = 0;
      for (const b of bits) {
        const t = now - t0 - b.delay;
        if (t < 0) { alive++; continue; }
        if (t > b.life) { b.s.style.opacity = 0; continue; }
        alive++;
        const air = Math.pow(0.985, k);
        b.vy += 0.2 * k; b.vx *= air; b.vy *= air;                         // light paper: gentle gravity, more air
        if (b.vy > 2.6) b.vy = 2.6;                                         // drifts down rather than drops
        b.f += b.vf * k;
        b.x += (b.vx + Math.sin(b.f) * 0.6) * k; b.y += b.vy * k; b.r += b.vr * k;
        b.s.style.transform = `translate3d(${b.x}px,${b.y}px,0) rotate(${b.r}deg) scaleY(${Math.cos(b.f).toFixed(3)})`;   // flutter
        b.s.style.opacity = t > b.life - 700 ? (b.life - t) / 700 : 1;
      }
      if (alive) requestAnimationFrame(tick);
      else { if (pop) layer.hidePopover(); layer.remove(); }
    };
    requestAnimationFrame(tick);
  }

  /* ── product preview ───────────────────────────────── */
  const ITEMS = [
    ['beach-sunset.jpg', 'photo', 'Trips'], ['mountain-hike.mp4', 'video', 'Trips'], ['city-night.jpg', 'photo', 'Trips'],
    ['garden-morning.jpg', 'photo', 'Home'], ['birthday-cake.jpg', 'photo', 'Home'], ['desert-road.mp4', 'video', 'Trips'],
    ['lake-house.jpg', 'photo', 'Home'], ['snow-day.mp4', 'video', 'Home'], ['festival-lights.jpg', 'photo', 'Trips']
  ];
  /* sample photos from Unsplash (free Unsplash License), used when a site sets data-demo="photos".
     Picked in soft ivory and beige tones. [photo id, photographer, file name, type, folder] */
  const PHOTOS = [
    ['1622707402142-17e743e6c489', 'Annie Spratt', 'meadow-walk.jpg', 'photo', 'Trips'],
    ['1538534658409-30f2502cb010', 'Orkhan Musayev', 'white-museum.mp4', 'video', 'Trips'],
    ['1570451488142-71d08e1511e3', 'Patrick Langwallner', 'pampas-grass.jpg', 'photo', 'Home'],
    ['1704358826048-04d97dde2f96', 'Georgia de Lotz', 'birthday-cake.jpg', 'photo', 'Home'],
    ['1617030524834-4a20aca6cd91', 'Priscilla Du Preez', 'sand-ripples.mp4', 'video', 'Trips'],
    ['1661264083807-5e6a54fb12da', 'Parrish Freeman', 'cream-building.jpg', 'photo', 'Trips']
  ];
  const photo = (i, w) => `<img src="https://images.unsplash.com/photo-${PHOTOS[i][0]}?w=${w}&q=70&auto=format&fit=crop" alt="" loading="lazy" decoding="async">`;
  // drawn icons (text symbols like ▶ ☆ turn into emoji on iPhones)
  const PLAY = '<svg viewBox="0 0 10 10" aria-hidden="true"><path d="M3.2 1.9 8.2 5 3.2 8.1Z" fill="currentColor" stroke="currentColor" stroke-width=".9" stroke-linejoin="round"/></svg>';
  const STAR = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.8l2.75 5.6 6.17.9-4.46 4.35 1.05 6.14L12 16.9l-5.51 2.9 1.05-6.14L3.08 9.3l6.17-.9Z" stroke-width="1.6" stroke-linejoin="round"/></svg>';
  function demo(el) {
    const shot = S.product.screenshot;
    el.classList.add('pg');
    if (shot) { el.innerHTML = `<img class="pg-shot" src="${esc(asset(shot))}" alt="${esc(S.product.name)} screenshot">`; return; }
    // data-demo="photos": real sample photos instead of drawn scenes; data-max: how many files to show
    const real = el.dataset.demo === 'photos';
    const SRC = real ? PHOTOS.map(p => [p[2], p[3], p[4]]) : ITEMS;
    const all = SRC.slice(0, Math.min(+el.dataset.max || SRC.length, SRC.length));
    const pic = (i, w, h) => real ? photo(i, w) : art(i, w, h);
    const stars = new Set([0, 6].filter(i => i < all.length));
    if (real) stars.add(3);
    const st = { q: '', type: 'all', open: -1 };
    const uid = ++n;
    el.innerHTML = `<div class="pg-top"><span class="pg-dots" aria-hidden="true"><i></i><i></i><i></i></span><span class="pg-title">${esc(S.product.name)}</span><span class="pg-tag">Illustrative preview</span></div>
      <div class="pg-tools"><label class="k-vh" for="pgq${uid}">Search sample files</label><input class="pg-search" id="pgq${uid}" type="search" placeholder="Search, try “beach”" autocomplete="off">
      <div class="pg-chips" role="group" aria-label="Filter sample files">${[['all', 'All'], ['photo', 'Photos'], ['video', 'Videos'], ['star', 'Starred']].map(([v, t]) => `<button type="button" data-f="${v}" aria-pressed="${v === 'all'}">${t}</button>`).join('')}</div></div>
      <div class="pg-grid"></div><p class="pg-count" role="status"></p>
      <div class="pg-view" hidden></div>`;
    const grid = $('.pg-grid', el), count = $('.pg-count', el), view = $('.pg-view', el);
    function list() {
      return all.map((x, i) => ({ i, name: x[0], type: x[1], folder: x[2] })).filter(x =>
        (st.type === 'all' || (st.type === 'star' ? stars.has(x.i) : x.type === st.type)) &&
        (!st.q || (x.name + ' ' + x.folder).toLowerCase().includes(st.q)));
    }
    function draw() {
      const L = list();
      grid.innerHTML = L.map(x => `<div class="pg-cell"><button type="button" class="pg-tile" data-i="${x.i}" aria-label="Open ${esc(x.name)}">${pic(x.i, 240)}${x.type === 'video' ? `<span class="pg-play" aria-hidden="true">${PLAY}</span>` : ''}</button><button type="button" class="pg-star" data-s="${x.i}" aria-pressed="${stars.has(x.i)}" aria-label="Star ${esc(x.name)}">${STAR}</button></div>`).join('') || `<p class="pg-empty">No sample files match. Try “trips”.</p>`;
      count.textContent = `${L.length} of ${all.length} sample files`;
    }
    function show(i) {
      const x = all[i]; st.open = i;
      view.hidden = false;
      view.innerHTML = `<div class="pg-art">${pic(i, 720, 420)}</div><div class="pg-meta"><strong>${esc(x[0])}</strong><span>${esc(x[2])} · ${x[1]}${real ? ` · Photo: ${esc(PHOTOS[i][1])} on Unsplash` : ''}</span></div><button type="button" class="pg-close">Back to grid</button>`;
      $('.pg-close', view).focus();
    }
    el.addEventListener('input', e => { if (e.target.matches('.pg-search')) { st.q = e.target.value.trim().toLowerCase(); draw(); } });
    el.addEventListener('click', e => {
      const t = e.target.closest('button'); if (!t) return;
      e.stopPropagation();
      if (t.dataset.f) { st.type = t.dataset.f; $$('[data-f]', el).forEach(b => b.setAttribute('aria-pressed', b === t)); draw(); }
      else if (t.dataset.s) { const i = +t.dataset.s; stars.has(i) ? stars.delete(i) : stars.add(i); draw(); }
      else if (t.dataset.i) show(+t.dataset.i);
      else if (t.matches('.pg-close')) { view.hidden = true; st.open = -1; }
    });
    draw();
  }

  /* ── dialogs ───────────────────────────────────────── */
  function dlg(cls, html) {
    const d = document.createElement('dialog');
    d.className = 'k-dlg ' + cls;
    d.innerHTML = `<button type="button" class="k-x" aria-label="Close"><svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg></button>${html}`;
    document.body.append(d);
    // Opening focuses the pop-up itself, not the × button (which made phones draw a box around it).
    // Keyboard users still reach the × with Tab and see a ring there.
    d.tabIndex = -1;
    const show = d.showModal.bind(d), shut = d.close.bind(d);
    // Opening: the pop-up glides up and its contents rise in one after another (--i sets each one's turn)
    d.showModal = () => {
      [...d.children].forEach((c, i) => c.style.setProperty('--i', i));
      d.classList.remove('k-closing');
      show(); d.focus({ preventScroll: true });
    };
    // Closing: it eases away first, then closes (×, tapping outside, Esc and "Done" all come through here)
    let closing = 0;
    d.close = () => {
      if (!d.open) return;
      if (reduced) return shut();
      if (closing) return;
      d.classList.add('k-closing');
      closing = setTimeout(() => { closing = 0; d.classList.remove('k-closing'); shut(); }, 230);
    };
    d.addEventListener('cancel', e => { e.preventDefault(); d.close(); });
    $('.k-x', d).onclick = () => d.close();
    d.addEventListener('click', e => { if (e.target === d) d.close(); });
    return d;
  }
  // Orbiting photos: sample photos float round a gently tilted circle. Front ones are larger and
  // brighter, back ones smaller and softer, each with a slow bob. Runs only while the pop-up is open.
  function orbit(el, dialog) {
    const TILT = [-5, 4, -3, 6, -6, 3];
    el.innerHTML = `<div class="og">${PHOTOS.map((p, i) => `<figure class="og-card" style="--t:${TILT[i % TILT.length]}deg"><img src="https://images.unsplash.com/photo-${p[0]}?w=240&q=72&auto=format&fit=crop" alt="" decoding="async"></figure>`).join('')}</div>`;
    const cards = $$('.og-card', el), n = cards.length, TAU = Math.PI * 2;
    let a = -Math.PI / 2, last = 0, raf = 0;
    const place = now => {
      const w = el.clientWidth || 300, rx = Math.min(128, w * 0.36), ry = Math.min(30, w * 0.08);
      cards.forEach((c, i) => {
        const t = a + i * TAU / n, depth = (Math.sin(t) + 1) / 2;        // 0 = back, 1 = front
        const bob = reduced ? 0 : Math.sin(now / 1500 + i * 1.7) * 3;
        const x = Math.cos(t) * rx, y = Math.sin(t) * ry + bob, s = 0.68 + depth * 0.32;
        c.style.transform = `translate(-50%,-50%) translate(${x.toFixed(1)}px,${y.toFixed(1)}px) scale(${s.toFixed(3)}) rotate(var(--t))`;
        c.style.zIndex = String(10 + Math.round(depth * 20));
        c.style.filter = `brightness(${(0.82 + depth * 0.18).toFixed(3)}) saturate(${(0.85 + depth * 0.15).toFixed(3)})`;
        c.style.setProperty('--d', depth.toFixed(3));                    // deeper shadow at the front
      });
    };
    const tick = now => {
      if (!dialog.open) { raf = 0; return; }
      a += Math.min(50, now - (last || now)) * TAU / 38000;              // one slow lap every ~38 s
      last = now; place(now);
      raf = requestAnimationFrame(tick);
    };
    place(0);
    el._play = () => { if (reduced || raf) return; last = 0; raf = requestAnimationFrame(tick); };
  }

  // One word of a heading in shiny gold (set in shared/content.js → download → shine)
  function shine(text, word) {
    const t = esc(text);
    if (!word) return t;
    const w = esc(word), i = t.toLowerCase().indexOf(w.toLowerCase());
    return i < 0 ? t : `${t.slice(0, i)}<span class="k-shine">${t.slice(i, i + w.length)}</span>${t.slice(i + w.length)}`;
  }
  let getD, prevD;
  function openGet() {
    const p = S.product;
    if (!getD) {
      // A mini landing page: badge, orbiting photos, headline, form, privacy line, details to expand
      const D = S.download;
      const MONITOR = '<svg viewBox="0 0 24 24" width="15" height="15" aria-hidden="true"><rect x="3" y="4.5" width="18" height="12" rx="1.6" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M8.5 20h7M12 16.5V20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>';
      const LOCK = '<svg viewBox="0 0 24 24" width="14" height="14" aria-hidden="true"><rect x="5" y="10.5" width="14" height="10" rx="2" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M8.5 10.5V8a3.5 3.5 0 0 1 7 0v2.5" fill="none" stroke="currentColor" stroke-width="1.8"/></svg>';
      getD = dlg('k-get', `<p class="kg-badge">${shine(D.badge || p.price, D.shine)}</p>
        <div class="kg-orbit" aria-hidden="true"></div>
        <h2 class="kg-title">${esc(D.title || p.name)}</h2>
        <p class="kg-desc">${esc(D.intro)}</p>
        ${D.requirement ? `<p class="kg-req">${MONITOR}<span>${esc(D.requirement)}</span></p>` : ''}
        <div data-form="download"></div>
        <p class="kg-privacy">${LOCK}<span>${esc(D.privacy || '')} <a href="${ROOT}privacy.html">Privacy policy</a></span></p>
        ${(D.details || []).length ? `<details class="kg-more"><summary>${esc(D.detailsLabel || 'Details')}</summary><ul>${D.details.map(t => `<li>${esc(t)}</li>`).join('')}</ul></details>` : ''}`);
      form($('[data-form]', getD));
      orbit($('.kg-orbit', getD), getD);
    }
    getD.showModal();
    const og = $('.kg-orbit', getD);
    if (og && og._play) og._play();
  }
  function openPreview() {
    if (!prevD) { prevD = dlg('k-prev', `<div class="k-demo"></div><button type="button" class="k-btn k-wide" data-get>Get it free</button>`); demo($('.k-demo', prevD)); }
    prevD.showModal();
  }

  /* ── binding ───────────────────────────────────────── */
  function hydrate(root = document) {
    $$('[data-t]', root).forEach(el => { el.textContent = get(el.dataset.t) ?? ''; });
    $$('[data-av]', root).forEach(avatar);
    $$('[data-soc]', root).forEach(socials);
    $$('[data-build-link]', root).forEach(buildingLink);
    $$('[data-form]', root).forEach(el => { if (!el.firstChild) form(el); });
    $$('[data-demo]', root).forEach(el => { if (!el.firstChild) demo(el); });
    $$('[data-privacy]', root).forEach(a => { a.href = ROOT + 'privacy.html'; });
    $$('[data-credits]', root).forEach(a => { a.href = ROOT + 'privacy.html#credits'; });
    $$('[data-terms]', root).forEach(a => { a.href = ROOT + 'privacy.html#terms'; });
    $$('[data-contact]', root).forEach(a => {
      if (S.footer.email) a.href = 'mailto:' + S.footer.email;
      else { a.href = '#'; a.dataset.unset = 'Contact email'; }
    });
    $$('[data-details]', root).forEach(el => {
      el.hidden = !S.product.details.length;
      el.innerHTML = S.product.details.map(d => `<li>${esc(d)}</li>`).join('');
    });
    $$('[data-links]', root).forEach(el => {
      el.innerHTML = S.links.map(l => link(l, `<span class="k-l">${esc(l.label)}</span><span class="k-n">${esc(l.note)}</span>`, 'k-link' + (l.featured ? ' is-featured' : ''))).join('');
    });
  }

  document.addEventListener('click', e => {
    const t = e.target.closest('[data-get],[data-preview],[data-unset]');
    if (!t) return;
    if (t.dataset.unset) { e.preventDefault(); toast(`${t.dataset.unset} not added yet`); return; }
    if ('get' in t.dataset) { e.preventDefault(); if (prevD && prevD.open) prevD.close(); openGet(); }
    if ('preview' in t.dataset) { e.preventDefault(); openPreview(); }
  });

  window.BIO = { $, $$, esc, art, artUri, icon, link, form, demo, avatar, hydrate, toast, openGet, openPreview, reduced, ROOT, S };
  hydrate();
})();
