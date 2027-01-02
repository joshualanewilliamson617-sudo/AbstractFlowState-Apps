// Phase 4 blocks (Dec 15, 2026): online store with a cart, appointment booking with open times,
// and a blog. They render from the project's own store items, posts and booking rules, and hide
// on the live site when there is nothing real to show. Orders and bookings go out the same way as
// the contact form: to the backend when it is set up (formsEndpoint), otherwise the visitor's own
// email or text app opens with everything filled in. No card data ever touches the site.
import { esc, money, formatPhone, telHref, isEmail } from '../core/util.js';

const t = (sec, key, fallback) => (sec.data && sec.data[key] != null && sec.data[key] !== '') ? sec.data[key] : fallback;
const editable = (sec, key) => ` data-edit="${esc(sec.id)}:${key}"`;
const isTime = (x) => typeof x === 'string' && /^([01]\d|2[0-3]):[0-5]\d$/.test(x);
const isDate = (d) => typeof d === 'string' && /^\d{4}-(0[1-9]|1[0-2])-(0[1-9]|[12]\d|3[01])$/.test(d);
const fmtIsoDate = (d) => { const [y, m, dd] = d.split('-').map(Number); return new Date(y, m - 1, dd).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' }); };
const cents = (v) => (v === '' || v == null || !Number.isFinite(+v) ? null : Math.max(0, Math.round(+v)));
const paras = (text) => String(text || '').split(/\n{2,}/).map(p => p.trim()).filter(Boolean).map(p => `<p>${esc(p).replace(/\n/g, '<br>')}</p>`).join('');
const ph = (ctx, html) => (ctx.mode === 'preview' ? html : '');

/** "Size: S, M, L" lines into option lists. */
export function productOptions(text) {
  return String(text || '').split('\n').map(l => l.trim()).filter(Boolean).slice(0, 4).map((l, i) => {
    const at = l.indexOf(':'), name = (at > 0 ? l.slice(0, at) : `Option ${i + 1}`).trim().slice(0, 40);
    const choices = (at > 0 ? l.slice(at + 1) : l).split(',').map(c => c.trim().slice(0, 40)).filter(Boolean).slice(0, 20);
    return { name, choices };
  }).filter(o => o.choices.length);
}

/** Open hours per weekday (Mon=0) for booking: [open, close] or null. */
export function bookingHours(project) {
  const b = project.business, r = project.bookingRules;
  if (r.useHours !== false) {
    if (b.open247) return [0, 1, 2, 3, 4, 5, 6].map(() => ['00:00', '23:59']);
    if (b.hours.some(h => !h.closed)) return [0, 1, 2, 3, 4, 5, 6].map(d => { const h = b.hours.find(x => +x.day === d); return h && !h.closed && isTime(h.open) && isTime(h.close) ? [h.open, h.close] : null; });
  }
  return [0, 1, 2, 3, 4, 5, 6].map(d => { const h = (r.days || []).find(x => +x.day === d); return h && !h.closed && isTime(h.open) && isTime(h.close) ? [h.open, h.close] : null; });
}
/** The rules the site's booking form runs on (no personal data). */
export function bookingRulesJson(project) {
  const r = project.bookingRules, hours = bookingHours(project);
  const slots = r.mode === 'slots' && hours.some(Boolean);
  return { mode: slots ? 'slots' : 'request', step: [15, 20, 30, 45, 60, 90, 120].includes(+r.slotMinutes) ? +r.slotMinutes : 30,
    lead: Math.max(0, Math.min(720, Math.round(+r.leadTimeHours || 0))), ahead: Math.max(1, Math.min(365, Math.round(+r.daysAhead || 30))),
    off: String(r.blackoutDates || '').split(/[\s,]+/).filter(isDate).slice(0, 200), hours };
}

function contactList(b) {
  const tel = telHref(b.phone), mail = isEmail(b.email) ? b.email.trim() : '';
  return `<ul class="clist">${tel ? `<li><a href="tel:${tel}">${esc(formatPhone(b.phone))}</a></li>` : ''}${mail ? `<li><a href="mailto:${esc(mail)}">${esc(mail)}</a></li>` : ''}</ul>`;
}
const f = (sec, name, label, type = 'text', extra = '', full = false) => `<div class="${full ? 'full' : ''}"><label for="${sec.id}-${name}">${label}</label><input id="${sec.id}-${name}" name="${name}" type="${type}" ${extra}></div>`;
const honeypot = (sec) => `<div class="hp" aria-hidden="true"><label for="${sec.id}-web">Leave this empty</label><input id="${sec.id}-web" name="website" tabindex="-1" autocomplete="off"></div>`;
const who = (sec) => [`<p class="full form-need" id="${sec.id}-need">Your name, plus a phone number or email so we can reply.</p>`, f(sec, 'name', 'Your name', 'text', 'autocomplete="name" required'),
  f(sec, 'phone', 'Phone', 'tel', `autocomplete="tel" inputmode="tel" aria-describedby="${sec.id}-need"`), f(sec, 'email', 'Email', 'email', `autocomplete="email" aria-describedby="${sec.id}-need"`)];

export const PHASE4_BLOCKS = {
  store: {
    label: 'Online store (cart)', variants: { a: 'Product cards + order box' }, nav: 'Shop', anchor: 'shop',
    texts: [['eyebrow', 'Small label above'], ['title', 'Heading'], ['intro', 'Intro line'], ['button', 'Send order button words']],
    render(ctx, sec) {
      const list = (ctx.project.products || []).filter(p => p && p.name);
      const head = `<div class="sec-head"><p class="eyebrow"${editable(sec, 'eyebrow')}>${esc(t(sec, 'eyebrow', 'Shop'))}</p><h2${editable(sec, 'title')}>${esc(t(sec, 'title', 'Shop online'))}</h2>${t(sec, 'intro', '') ? `<p class="lead"${editable(sec, 'intro')}>${esc(sec.data.intro)}</p>` : ''}</div>`;
      if (!list.length) return ph(ctx, `<section id="shop" class="shop c43-empty"><div class="wrap">${head}<p class="c43-ph">Add store items in the Store &amp; booking tab, or send photos there from the Library.</p></div></section>`);
      const b = ctx.biz, st = ctx.project.site.store || {}, tel = telHref(b.phone), mail = isEmail(b.email) ? b.email.trim() : '';
      const endpoint = ctx.project.site.formsEndpoint || '';
      const byText = st.orderBy === 'text' && tel;
      const canOrder = !!(endpoint || byText || mail);
      const cards = list.map(p => {
        const c = cents(p.priceCents), opts = productOptions(p.options);
        const optHtml = opts.map((o, i) => `<label class="opt"><span>${esc(o.name)}</span><select data-opt="${esc(o.name)}" aria-label="${esc(o.name)} for ${esc(p.name)}">${o.choices.map(ch => `<option>${esc(ch)}</option>`).join('')}</select></label>`).join('');
        const buy = p.inStock === false ? '<p class="soldout">Sold out</p>' : canOrder ? `<button class="btn btn-cta" type="button" data-add-cart>Add to order</button><p class="added" data-added role="status" aria-live="polite"></p>` : '';
        return `<article class="card prod" data-prod="${esc(p.id)}" data-name="${esc(p.name)}" data-price="${c ?? 0}">${p.photoAssetId ? ctx.img(p.photoAssetId, { sizes: '(min-width:960px) 33vw, 100vw', alt: p.name }) : ''}<h3>${esc(p.name)}</h3>${p.description ? `<p>${esc(p.description)}</p>` : ''}${c != null ? `<p class="price">${money(c)}</p>` : ''}${optHtml}${buy}</article>`;
      }).join('');
      const fields = [...who(sec), `<div class="full"><label for="${sec.id}-msg">Pickup or delivery notes</label><textarea id="${sec.id}-msg" name="message" rows="3"></textarea></div>`];
      const pay = /^https:\/\/[^\s<>"]+$/i.test(st.payLink || '') ? `<p class="paylink"><a class="btn btn-line" href="${esc(st.payLink)}" rel="noopener" target="_blank">Pay online</a></p>` : '';
      const how = endpoint ? 'We get your order right away and reply to confirm.' : byText ? 'Your text app opens with your order filled in. Press send to finish.' : 'Your email app opens with your order filled in. Press send to finish.';
      const form = canOrder ? `<form class="form" data-form="order" data-to="${esc(mail)}"${byText ? ` data-sms="${esc(tel)}"` : ''} data-biz="${esc(b.name || 'this business')}"${endpoint ? ` data-endpoint="${esc(endpoint)}"` : ''} novalidate>
          <div class="fgrid">${fields.join('')}</div><input type="hidden" name="order" data-order><input type="hidden" name="total" data-order-total>${honeypot(sec)}
          <button class="btn btn-cta" type="submit" disabled>${esc(t(sec, 'button', 'Send my order'))}</button><p class="muted how">${esc(how)}</p><p class="form-msg" role="status" aria-live="polite"></p></form>` : '';
      const box = canOrder ? `<aside class="cart card" data-cart aria-label="Your order"><h3>Your order</h3><p class="muted" data-cart-empty>Nothing yet. Tap Add to order on an item.</p><ul class="cart-list" data-cart-list hidden></ul><p class="cart-total">Total <b data-cart-total>$0.00</b></p>${form}${pay}${st.note ? `<p class="muted">${esc(st.note)}</p>` : ''}</aside>`
        : (tel ? `<div class="btns"><a class="btn btn-cta" href="tel:${tel}">Call to order</a></div>` : '');
      return `<section id="shop" class="shop"><div class="wrap">${head}<div class="shop-grid"><div class="grid g3 prods">${cards}</div>${box}</div></div></section>`;
    },
  },
  booking: {
    label: 'Appointment booking', variants: { a: 'Pick a day and time' }, nav: 'Book', anchor: 'book',
    texts: [['eyebrow', 'Small label above'], ['title', 'Heading'], ['intro', 'Intro line'], ['button', 'Send button words']],
    render(ctx, sec) {
      const b = ctx.biz, tel = telHref(b.phone), mail = isEmail(b.email) ? b.email.trim() : '', endpoint = ctx.project.site.formsEndpoint || '';
      const R = bookingRulesJson(ctx.project), slots = R.mode === 'slots';
      const head = `<p class="eyebrow"${editable(sec, 'eyebrow')}>${esc(t(sec, 'eyebrow', 'Book online'))}</p><h2${editable(sec, 'title')}>${esc(t(sec, 'title', 'Book an appointment'))}</h2><p class="lead"${editable(sec, 'intro')}>${esc(t(sec, 'intro', slots ? 'Pick a day, then an open time. We confirm every booking.' : 'Tell us the day and time you would like. We confirm every booking.'))}</p>`;
      if (!mail && !endpoint) {
        if (!tel) return ph(ctx, `<section id="book" class="booking c43-empty"><div class="wrap">${head}<p class="c43-ph">Add the business email or phone in Info so visitors can book.</p></div></section>`);
        return `<section id="book" class="booking alt"><div class="wrap">${head}<div class="btns"><a class="btn btn-cta" href="tel:${tel}">Call to book ${esc(formatPhone(b.phone))}</a></div></div></section>`;
      }
      const svc = ctx.project.services.filter(s => s.name).map(s => `<option>${esc(s.name)}</option>`).join('');
      const fields = [...who(sec)];
      if (svc) fields.push(`<div class="full"><label for="${sec.id}-service">Service</label><select id="${sec.id}-service" name="service"><option value="">Choose one</option>${svc}<option>Something else</option></select></div>`);
      fields.push(f(sec, 'date', 'Day *', 'date', 'data-req', !slots));
      if (slots) fields.push(`<div class="full"><span class="lbl" id="${sec.id}-tl">Open times *</span><div class="slots" data-slots role="group" aria-labelledby="${sec.id}-tl"></div><input type="hidden" name="time" data-slot-val data-req></div>`);
      else fields.push(f(sec, 'time', 'Time you would like', 'time'));
      fields.push(`<div class="full"><label for="${sec.id}-msg">Anything we should know?</label><textarea id="${sec.id}-msg" name="message" rows="3"></textarea></div>`);
      const consent = tel ? `<div class="consent full"><input id="${sec.id}-sms" name="sms_consent" type="checkbox" value="yes"><label for="${sec.id}-sms">Text me about my booking. I agree to get texts from ${esc(b.name || 'this business')} at the number above. Message frequency varies. Msg &amp; data rates may apply. Reply STOP to opt out, HELP for help. Consent is not required to buy.</label></div>` : '';
      const form = `<form class="form" data-form="booking" data-booking="${esc(JSON.stringify(R))}" data-to="${esc(mail)}" data-biz="${esc(b.name || 'this business')}"${endpoint ? ` data-endpoint="${esc(endpoint)}"` : ''} novalidate>
          <div class="fgrid">${fields.join('')}${consent}</div>${honeypot(sec)}
          <button class="btn btn-cta" type="submit">${esc(t(sec, 'button', 'Request this time'))}</button><p class="form-msg" role="status" aria-live="polite"></p></form>`;
      return `<section id="book" class="booking alt"><div class="wrap grid g2"><div>${head}${contactList(b)}</div>${form}</div></section>`;
    },
  },
  blog: {
    label: 'Blog / news', variants: { a: 'Post cards', b: 'Plain list' }, nav: 'Blog', anchor: 'blog',
    texts: [['eyebrow', 'Small label above'], ['title', 'Heading'], ['intro', 'Intro line']],
    render(ctx, sec) {
      const posts = (ctx.project.posts || []).filter(p => p && p.title).slice().sort((a, b) => String(b.date || '').localeCompare(String(a.date || '')));
      const head = `<div class="sec-head"><p class="eyebrow"${editable(sec, 'eyebrow')}>${esc(t(sec, 'eyebrow', 'News'))}</p><h2${editable(sec, 'title')}>${esc(t(sec, 'title', 'Latest news'))}</h2>${t(sec, 'intro', '') ? `<p class="lead"${editable(sec, 'intro')}>${esc(sec.data.intro)}</p>` : ''}</div>`;
      if (!posts.length) return ph(ctx, `<section id="blog" class="blog c43-empty"><div class="wrap">${head}<p class="c43-ph">Write posts in the Store &amp; booking tab, or send a photo there from the Library.</p></div></section>`);
      const card = (p) => {
        const body = String(p.body || '').trim(), short = body.replace(/\s+/g, ' ');
        const excerpt = short.length > 200 ? short.slice(0, 190).replace(/\s+\S*$/, '') + '…' : '';
        const date = isDate(p.date) ? `<time datetime="${p.date}" class="muted">${esc(fmtIsoDate(p.date))}</time>` : '';
        const img = sec.variant === 'b' ? '' : (p.coverAssetId ? ctx.img(p.coverAssetId, { sizes: '(min-width:960px) 33vw, 100vw', alt: '' }) : '');
        const text = excerpt ? `<p>${esc(excerpt)}</p><details><summary>Read the whole post</summary><div class="prose">${paras(body)}</div></details>` : (body ? `<div class="prose">${paras(body)}</div>` : '');
        return `<article class="${sec.variant === 'b' ? 'post-row' : 'card post'}" id="post-${esc(p.id)}">${img}${date}<h3>${esc(p.title)}</h3>${text}</article>`;
      };
      return `<section id="blog" class="blog"><div class="wrap">${head}<div class="${sec.variant === 'b' ? 'posts-list' : 'grid g3 posts'}">${posts.map(card).join('')}</div></div></section>`;
    },
  },
};

/** The cookie notice (Store & booking tab). Shown once; OK is remembered on the visitor's device. */
export function cookieBar(project) {
  if (!project.site?.cookieNotice) return '';
  const priv = (project.pages || []).find(p => p.kind === 'privacy' && p !== project.pages[0]);
  return `<div class="ckb" data-cookie hidden role="region" aria-label="Cookie notice"><div class="wrap"><p>This site only uses what it needs to work, like remembering your order. Maps and videos load from Google, YouTube or Vimeo only when you tap them.${priv ? ` <a href="${esc(priv.slug)}.html">${esc(priv.name || 'Privacy')}</a>` : ''}</p><button class="btn btn-primary" type="button" data-cookie-ok>OK</button></div></div>`;
}
