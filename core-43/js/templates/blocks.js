// Section blocks for client sites. Each block renders from the project's own content and returns ''
// when there is nothing real to show (so empty sections never appear on a site).
// Text a section shows can be overridden per section in section.data (used by inline editing).
import { esc, money, formatPhone, telHref, fmtTime, DAYS, safeHref, isEmail, midSentence } from '../core/util.js';
import { catById } from '../core/models.js';

// ---------- Small inline icons for client sites (original, 24px line) ----------
const I = {
  phone: 'M6 3h4l2 5-3 2a12 12 0 0 0 5 5l2-3 5 2v4a2 2 0 0 1-2 2A17 17 0 0 1 4 5a2 2 0 0 1 2-2z',
  mail: 'M3 5h18v14H3zM3 6l9 7 9-7', pin: 'M12 22s7-6.5 7-12a7 7 0 1 0-14 0c0 5.5 7 12 7 12zM12 12.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z',
  clock: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 7v5l3 2', star: 'M12 3l2.8 5.8 6.2.9-4.5 4.4 1 6.2L12 17.4 6.5 20.3l1-6.2L3 9.7l6.2-.9z',
  shield: 'M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z M8.5 12l2.5 2.5 4.5-5', check: 'M4 12l5 5L20 6', award: 'M12 15a6 6 0 1 0 0-12 6 6 0 0 0 0 12zM8.5 14 7 22l5-3 5 3-1.5-8',
  cal: 'M4 5h16v16H4zM4 10h16M9 3v4M15 3v4', quote: 'M9 7H5v6h4v4l-4 0M19 7h-4v6h4v4l-4 0', arrow: 'M5 12h14M13 6l6 6-6 6',
  menu: 'M4 7h16M4 12h16M4 17h16', bag: 'M5 8h14l-1 13H6zM9 8V6a3 3 0 0 1 6 0v2', link: 'M10 14a5 5 0 0 0 7 0l3-3a5 5 0 0 0-7-7l-1 1M14 10a5 5 0 0 0-7 0l-3 3a5 5 0 0 0 7 7l1-1',
};
export const svg = (n) => `<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="${I[n] || I.arrow}"/></svg>`;

const t = (sec, key, fallback) => (sec.data && sec.data[key] != null && sec.data[key] !== '') ? sec.data[key] : fallback;
const editable = (sec, key) => ` data-edit="${esc(sec.id)}:${key}"`;
const hasHours = b => b.open247 || b.byAppointment || b.hours.some(h => !h.closed) || b.hoursNote;
const city = b => [b.address.city, b.address.state].filter(Boolean).join(', ');

/** The main thing a visitor should do on this site, by business needs. */
export function mainAction(ctx) {
  const b = ctx.biz, tel = telHref(b.phone);
  if (b.ctaLabel) return { label: b.ctaLabel, href: b.needs.booking && b.bookingUrl ? safeHref(b.bookingUrl) : '#contact', kind: 'custom' };
  if (b.needs.ordering) return b.orderUrl ? { label: 'Order online', href: safeHref(b.orderUrl), kind: 'order', ext: true } : { label: 'See the menu', href: '#menu', kind: 'menu' };
  if (b.needs.booking) return b.bookingUrl ? { label: 'Book online', href: safeHref(b.bookingUrl), kind: 'book', ext: true } : { label: 'Book an appointment', href: '#contact', kind: 'book' };
  if (b.needs.quotes) return { label: 'Get a free quote', href: '#contact', kind: 'quote' };
  if (tel) return { label: 'Call ' + formatPhone(b.phone), href: 'tel:' + tel, kind: 'call' };
  return { label: 'Contact us', href: '#contact', kind: 'contact' };
}
const callBtn = (b, cls = 'btn-line', label) => telHref(b.phone) ? `<a class="btn ${cls}" href="tel:${telHref(b.phone)}">${svg('phone')}<span>${esc(label || 'Call ' + formatPhone(b.phone))}</span></a>` : '';
const actBtn = (a, cls = 'btn-cta') => `<a class="btn ${cls}" href="${esc(a.href)}"${a.ext ? ' rel="noopener" target="_blank"' : ''}>${esc(a.label)}${a.kind === 'call' ? '' : svg('arrow')}</a>`;

function proofItems(b) {
  const p = b.proof, out = [];
  if (p.ratingValue && p.ratingCount) out.push({ icon: 'star', main: `${esc(p.ratingValue)} stars`, sub: `${esc(p.ratingCount)} ${esc(p.ratingSource || 'Google')} reviews` });
  if (p.years) out.push({ icon: 'award', main: /\D/.test(p.years) ? esc(p.years) : `${esc(p.years)}+ years`, sub: 'in business' });
  if (p.license) out.push({ icon: 'shield', main: 'Licensed', sub: esc(p.license) });
  if (p.insured) out.push({ icon: 'shield', main: 'Insured', sub: 'for your peace of mind' });
  if (p.guarantee) out.push({ icon: 'check', main: esc(p.guarantee), sub: '' });
  return out;
}

// ---------- Blocks ----------
export const BLOCKS = {
  callbar: {
    label: 'Click-to-call bar (phones)', variants: { a: 'Call + main action' }, chrome: true,
    render(ctx) {
      const b = ctx.biz, a = mainAction(ctx), call = callBtn(b, 'btn-primary', 'Call');
      if (!call && a.kind === 'contact') return '';
      return `<nav class="cbar" aria-label="Quick actions">${call}${a.kind !== 'call' ? actBtn(a) : ''}</nav>`;
    },
  },
  emergency: {
    label: 'Emergency call-now banner', variants: { a: 'Full-width bar' },
    render(ctx, sec) {
      const b = ctx.biz; if (!b.needs.emergency || !telHref(b.phone)) return '';
      return `<div class="emer"${editable(sec, 'text')}>${esc(t(sec, 'text', '24/7 emergency service'))} · <a href="tel:${telHref(b.phone)}">Call ${esc(formatPhone(b.phone))}</a></div>`;
    },
  },
  hero: {
    label: 'Hero', variants: { a: 'Split: words + photo', b: 'Full photo background' }, nav: null,
    render(ctx, sec) {
      const b = ctx.biz, cat = catById(ctx.project.category), a = mainAction(ctx);
      const eyebrow = t(sec, 'eyebrow', [cat.label.replace(/\s*\(.*\)/, ''), city(b)].filter(Boolean).join(' · '));
      const title = t(sec, 'title', b.tagline || b.name || 'Your business name');
      const sub = t(sec, 'subtitle', b.tagline && b.name ? defaultSub(ctx) : defaultSub(ctx));
      const second = a.kind !== 'call' ? callBtn(b) : (ctx.project.services.length ? `<a class="btn btn-line" href="#services">See services</a>` : '');
      const proof = proofItems(b).slice(0, 3).map(p => `<span>${svg(p.icon)}${p.main}</span>`).join('');
      const img = ctx.img(ctx.project.heroAssetId, { eager: true, sizes: sec.variant === 'b' ? '100vw' : '(min-width:960px) 50vw, 100vw', alt: '' });
      const words = `<p class="eyebrow"${editable(sec, 'eyebrow')}>${esc(eyebrow)}</p>
        <h1${editable(sec, 'title')}>${esc(title)}</h1>
        ${sub ? `<p class="lead"${editable(sec, 'subtitle')}>${esc(sub)}</p>` : ''}
        <div class="btns">${actBtn(a)}${second}</div>${proof ? `<div class="hero-proof">${proof}</div>` : ''}`;
      if (sec.variant === 'b') return `<section class="hero b${img ? '' : ' noimg'}" id="top">${img ? `<div class="bg">${img}</div>` : ''}<div class="wrap">${words}</div></section>`;
      return `<section class="hero a" id="top"><div class="wrap grid${img ? ' g2' : ''}"><div>${words}</div>${img ? `<div class="hero-img">${img}</div>` : ''}</div></section>`;
    },
  },
  proof: {
    label: 'Trust strip (years, license, rating)', variants: { a: 'Icon strip' },
    render(ctx) {
      const items = proofItems(ctx.biz); if (!items.length) return '';
      return `<section class="proof" aria-label="Why customers choose us"><div class="wrap"><ul>${items.map(p => `<li>${svg(p.icon)}<span>${p.main}${p.sub ? `<small>${p.sub}</small>` : ''}</span></li>`).join('')}</ul></div></section>`;
    },
  },
  services: {
    label: 'Services', variants: { a: 'Cards with "starting at" prices', b: 'Price list' }, nav: 'Services',
    render(ctx, sec) {
      const list = ctx.project.services.filter(s => s.name); if (!list.length) return '';
      const b = ctx.biz;
      const head = `<div class="sec-head"><p class="eyebrow"${editable(sec, 'eyebrow')}>${esc(t(sec, 'eyebrow', 'What we do'))}</p><h2${editable(sec, 'title')}>${esc(t(sec, 'title', ctx.project.category === 'retail' ? 'What you\'ll find' : 'Services'))}</h2>${t(sec, 'intro', '') ? `<p class="lead"${editable(sec, 'intro')}>${esc(sec.data.intro)}</p>` : ''}</div>`;
      const price = s => s.priceText ? esc(s.priceText) : s.priceCents != null && s.priceCents !== '' ? `<small>${s.fromPrice === false ? '' : 'Starting at '}</small>${money(+s.priceCents)}${s.unit ? `<small> / ${esc(s.unit)}</small>` : ''}` : '';
      const note = b.priceNote ? `<p class="note">${esc(b.priceNote)}</p>` : '';
      if (sec.variant === 'b') return `<section id="services" class="alt"><div class="wrap">${head}<ul class="plist">${list.map(s => `<li><span class="nm">${esc(s.name)}</span><span class="pr">${price(s)}</span>${s.description ? `<p class="ds">${esc(s.description)}</p>` : ''}</li>`).join('')}</ul>${note}</div></section>`;
      return `<section id="services" class="alt"><div class="wrap">${head}<div class="grid g3">${list.map(s => `<article class="card${s.featured ? ' feat' : ''}">${s.photoAssetId ? ctx.img(s.photoAssetId, { sizes: '(min-width:960px) 33vw, 100vw', alt: '' }) : ''}${s.featured ? '<span class="tag">Most popular</span>' : ''}<h3>${esc(s.name)}</h3>${s.description ? `<p>${esc(s.description)}</p>` : ''}${price(s) ? `<p class="price">${price(s)}</p>` : ''}</article>`).join('')}</div>${note}</div></section>`;
    },
  },
  menu: {
    label: 'Menu', variants: { a: 'Two-column menu' }, nav: 'Menu',
    render(ctx, sec) {
      const cats = ctx.project.menu.filter(c => c.items?.some(i => i.name)); if (!cats.length) return '';
      const a = mainAction(ctx);
      return `<section id="menu" class="alt"><div class="wrap"><div class="sec-head"><p class="eyebrow"${editable(sec, 'eyebrow')}>${esc(t(sec, 'eyebrow', 'Fresh and made to order'))}</p><h2${editable(sec, 'title')}>${esc(t(sec, 'title', 'Menu'))}</h2></div>
        <div class="menu-cats">${cats.map(c => `<div class="menu-cat"><h3>${esc(c.name || 'Menu')}</h3><ul class="plist">${c.items.filter(i => i.name).map(i => `<li><span class="nm">${esc(i.name)}${(i.tags || []).map(tg => `<span class="diet">${esc(tg)}</span>`).join('')}</span><span class="pr">${i.priceText ? esc(i.priceText) : i.priceCents != null && i.priceCents !== '' ? money(+i.priceCents) : ''}</span>${i.description ? `<p class="ds">${esc(i.description)}</p>` : ''}</li>`).join('')}</ul></div>`).join('')}</div>
        ${ctx.biz.priceNote ? `<p class="note">${esc(ctx.biz.priceNote)}</p>` : ''}${a.kind === 'order' ? `<div class="btns">${actBtn(a)}</div>` : ''}</div></section>`;
    },
  },
  about: {
    label: 'About', variants: { a: 'Story + photo' }, nav: 'About',
    render(ctx, sec) {
      const b = ctx.biz, text = t(sec, 'text', b.about); if (!text) return '';
      const img = ctx.img(sec.data.photoAssetId || ctx.project.gallery[0], { sizes: '(min-width:960px) 50vw, 100vw', alt: '' });
      const paras = String(text).split(/\n{2,}|\n/).filter(Boolean).map(p => `<p>${esc(p)}</p>`).join('');
      return `<section id="about" class="about"><div class="wrap grid${img ? ' g2' : ''}"><div class="body"><p class="eyebrow"${editable(sec, 'eyebrow')}>${esc(t(sec, 'eyebrow', b.yearFounded ? `Since ${b.yearFounded}` : 'About us'))}</p><h2${editable(sec, 'title')}>${esc(t(sec, 'title', b.name ? `About ${b.name}` : 'About us'))}</h2><div${editable(sec, 'text')}>${paras}</div></div>${img ? `<div>${img}</div>` : ''}</div></section>`;
    },
  },
  team: {
    label: 'Team', variants: { a: 'Photo grid' }, nav: 'Team',
    render(ctx, sec) {
      const team = ctx.biz.team.filter(m => m.name); if (!team.length) return '';
      return `<section id="team"><div class="wrap"><div class="sec-head"><h2${editable(sec, 'title')}>${esc(t(sec, 'title', 'Meet the team'))}</h2></div><div class="grid g4 team">${team.map(m => `<div>${m.photoAssetId ? ctx.img(m.photoAssetId, { sizes: '(min-width:960px) 25vw, 50vw', alt: m.name }) : ''}<h3>${esc(m.name)}</h3>${m.role ? `<p class="role">${esc(m.role)}</p>` : ''}${m.bio ? `<p class="muted">${esc(m.bio)}</p>` : ''}</div>`).join('')}</div></div></section>`;
    },
  },
  gallery: {
    label: 'Photo gallery', variants: { a: 'Square grid' }, nav: 'Photos',
    render(ctx, sec) {
      const ids = ctx.project.gallery.filter(id => ctx.hasAsset(id)); if (!ids.length) return '';
      return `<section id="photos"><div class="wrap"><div class="sec-head"><h2${editable(sec, 'title')}>${esc(t(sec, 'title', ctx.catGroup === 'food' ? 'From our kitchen' : 'Our work'))}</h2></div><div class="gal">${ids.map(id => { const a = ctx.asset(id); return `<figure>${ctx.img(id, { sizes: '(min-width:760px) 33vw, 50vw' })}${a?.caption ? `<figcaption>${esc(a.caption)}</figcaption>` : ''}</figure>`; }).join('')}</div></div></section>`;
    },
  },
  testimonials: {
    label: 'Testimonials (approved only)', variants: { a: 'Quote cards' }, nav: 'Reviews',
    render(ctx, sec) {
      // Only testimonials the client gave or approved are ever shown. Nothing is invented.
      const list = ctx.biz.testimonials.filter(x => x.approved && x.text && x.author); if (!list.length) return '';
      return `<section id="reviews" class="alt"><div class="wrap"><div class="sec-head"><h2${editable(sec, 'title')}>${esc(t(sec, 'title', 'What customers say'))}</h2></div><div class="grid g3">${list.map(x => `<figure class="quote">${svg('quote')}<blockquote style="margin:0"><p>${esc(x.text)}</p></blockquote><footer>${esc(x.author)}${x.source ? `<small>${esc(x.source)}</small>` : ''}</footer></figure>`).join('')}</div></div></section>`;
    },
  },
  area: {
    label: 'Service area', variants: { a: 'Town chips' }, nav: 'Service area',
    render(ctx, sec) {
      const towns = ctx.biz.serviceArea.filter(Boolean); if (!towns.length) return '';
      return `<section id="area"><div class="wrap"><div class="sec-head"><h2${editable(sec, 'title')}>${esc(t(sec, 'title', 'Areas we serve'))}</h2><p class="lead"${editable(sec, 'intro')}>${esc(t(sec, 'intro', `Proudly serving ${towns.slice(0, 3).join(', ')}${towns.length > 3 ? ' and nearby' : ''}.`))}</p></div><ul class="towns">${towns.map(x => `<li>${esc(x)}</li>`).join('')}</ul></div></section>`;
    },
  },
  faq: {
    label: 'FAQ accordion', variants: { a: 'Accordion' }, nav: 'FAQ',
    render(ctx, sec) {
      const list = ctx.biz.faqs.filter(f => f.q && f.a); if (!list.length) return '';
      return `<section id="faq" class="alt"><div class="wrap"><div class="sec-head"><h2${editable(sec, 'title')}>${esc(t(sec, 'title', 'Questions, answered'))}</h2></div><div class="faq">${list.map(f => `<details><summary>${esc(f.q)}</summary><div><p>${esc(f.a)}</p></div></details>`).join('')}</div></div></section>`;
    },
  },
  hours: {
    label: 'Hours + location', variants: { a: 'Hours table + map' }, nav: 'Hours',
    render(ctx, sec) {
      const b = ctx.biz, addr = [b.address.street, b.address.city, [b.address.state, b.address.zip].filter(Boolean).join(' ')].filter(Boolean).join(', ');
      const showAddr = b.showAddress && b.address.street;
      if (!hasHours(b) && !showAddr) return '';
      let hoursHtml = '';
      if (b.open247) hoursHtml = '<p class="open-now">Open 24 hours, 7 days a week</p>';
      else if (b.hours.some(h => !h.closed)) hoursHtml = `<p class="open-now" data-open-now hidden></p><table><caption class="sr">Business hours</caption><tbody>${b.hours.map(h => `<tr data-day="${Number(h.day) || 0}"><td>${DAYS[h.day] || ''}</td><td>${h.closed ? 'Closed' : fmtTime(h.open) && fmtTime(h.close) ? `${esc(fmtTime(h.open))} – ${esc(fmtTime(h.close))}` : 'Call for hours'}</td></tr>`).join('')}</tbody></table>`;
      if (b.byAppointment) hoursHtml += '<p>By appointment.</p>';
      if (b.hoursNote) hoursHtml += `<p class="muted">${esc(b.hoursNote)}</p>`;
      const q = encodeURIComponent(addr);
      const map = showAddr ? `<div class="map" data-map="${esc(q)}"><div><address class="addr">${esc(addr)}</address><div class="btns" style="justify-content:center;margin-top:0"><a class="btn btn-primary" href="https://www.google.com/maps/dir/?api=1&amp;destination=${q}" rel="noopener" target="_blank">${svg('pin')}Get directions</a><button class="btn btn-line" type="button" data-load-map>Show map</button></div><p class="muted" style="font-size:.85rem;margin-top:12px">The map loads from Google when you tap Show map.</p></div></div>` : '';
      const hoursJson = esc(JSON.stringify(b.open247 ? "always" : b.hours.map(h => h.closed || !fmtTime(h.open) || !fmtTime(h.close) ? null : [h.open, h.close])));
      return `<section id="hours" class="hours" data-hours="${hoursJson}"><div class="wrap grid${map ? ' g2' : ''}"><div><h2${editable(sec, 'title')}>${esc(t(sec, 'title', showAddr ? 'Hours & location' : 'Hours'))}</h2>${hoursHtml}</div>${map}</div></section>`;
    },
  },
  contact: {
    label: 'Contact / lead form', variants: { quote: 'Quote request', booking: 'Booking request', catering: 'Catering request', contact: 'Simple contact' }, nav: 'Contact',
    render(ctx, sec) {
      const b = ctx.biz, tel = telHref(b.phone), mail = isEmail(b.email) ? b.email.trim() : '';
      const v = sec.variant in this.variants ? sec.variant : 'contact';
      const heads = { quote: ['Free estimate', 'Get your free quote'], booking: ['Book a visit', 'Request an appointment'], catering: ['Catering & events', 'Plan your event'], contact: ['Say hello', 'Get in touch'] };
      const svcOpts = ctx.project.services.filter(s => s.name).map(s => `<option>${esc(s.name)}</option>`).join('');
      const f = (name, label, type = 'text', extra = '', full = false) => `<div class="${full ? 'full' : ''}"><label for="${sec.id}-${name}">${label}</label><input id="${sec.id}-${name}" name="${name}" type="${type}" ${extra}></div>`;
      // A phone number OR an email is needed (the runtime checks), so neither is marked required on its own.
      const need = `aria-describedby="${sec.id}-need"`;
      const fields = [`<p class="full form-need" id="${sec.id}-need">Your name, plus a phone number or email so we can reply.</p>`, f('name', 'Your name', 'text', 'autocomplete="name" required'), f('phone', 'Phone', 'tel', `autocomplete="tel" inputmode="tel" ${need}`), f('email', 'Email', 'email', `autocomplete="email" ${need}`)];
      if (v === 'quote') fields.push(f('address', 'Service address', 'text', 'autocomplete="street-address"'));
      if (v === 'booking') fields.push(f('date', 'Preferred date', 'date'), f('time', 'Preferred time', 'time'));
      if (v === 'catering') fields.push(f('date', 'Event date', 'date'), f('guests', 'Number of guests', 'number', 'min="1" inputmode="numeric"'));
      if ((v === 'quote' || v === 'booking') && svcOpts) fields.push(`<div class="full"><label for="${sec.id}-service">Service</label><select id="${sec.id}-service" name="service"><option value="">Choose one</option>${svcOpts}<option>Something else</option></select></div>`);
      fields.push(`<div class="full"><label for="${sec.id}-msg">${v === 'quote' ? 'What do you need done?' : v === 'catering' ? 'Tell us about your event' : 'Message'}</label><textarea id="${sec.id}-msg" name="message" rows="4"></textarea></div>`);
      const bizName = b.name || 'this business';
      // SMS consent: optional, unchecked, specific (TCPA). Stored with the lead once the backend exists.
      const consent = `<div class="consent full"><input id="${sec.id}-sms" name="sms_consent" type="checkbox" value="yes"><label for="${sec.id}-sms">Text me about my request. I agree to get texts from ${esc(bizName)} at the number above. Message frequency varies. Msg &amp; data rates may apply. Reply STOP to opt out, HELP for help. Consent is not required to buy.</label></div>`;
      const clist = `<ul class="clist">${tel ? `<li><a href="tel:${tel}">${svg('phone')}${esc(formatPhone(b.phone))}</a></li>` : ''}${mail ? `<li><a href="mailto:${esc(mail)}">${svg('mail')}${esc(mail)}</a></li>` : ''}${b.showAddress && b.address.street ? `<li><span>${svg('pin')}${esc([b.address.street, b.address.city, b.address.state].filter(Boolean).join(', '))}</span></li>` : ''}</ul>`;
      const canForm = !!(mail || ctx.project.site.formsEndpoint);
      const form = canForm ? `<form class="form" data-form="${v}" data-to="${esc(mail)}" data-biz="${esc(bizName)}" ${ctx.project.site.formsEndpoint ? `data-endpoint="${esc(ctx.project.site.formsEndpoint)}"` : ''} novalidate>
          <div class="fgrid">${fields.join('')}${tel ? consent : ''}</div>
          <div class="hp" aria-hidden="true"><label for="${sec.id}-web">Leave this empty</label><input id="${sec.id}-web" name="website" tabindex="-1" autocomplete="off"></div>
          <button class="btn btn-cta" type="submit">${esc(t(sec, 'button', { quote: 'Send my quote request', booking: 'Request appointment', catering: 'Send event details', contact: 'Send message' }[v]))}</button>
          <p class="form-msg" role="status" aria-live="polite"></p></form>` : '';
      if (!form && !tel) return '';
      return `<section id="contact" class="contact alt"><div class="wrap grid${form ? ' g2' : ''}"><div><p class="eyebrow"${editable(sec, 'eyebrow')}>${esc(t(sec, 'eyebrow', heads[v][0]))}</p><h2${editable(sec, 'title')}>${esc(t(sec, 'title', heads[v][1]))}</h2><p class="lead"${editable(sec, 'intro')}>${esc(t(sec, 'intro', form ? 'Send the form and we\'ll get back to you fast. Prefer to talk? Call us.' : 'Call us and we\'ll take care of you.'))}</p>${clist}</div>${form}</div></section>`;
    },
  },
  social: {
    label: 'Social links', variants: { a: 'Buttons' },
    render(ctx, sec) {
      const links = socialLinks(ctx.biz); if (!links.length) return '';
      return `<section id="social"><div class="wrap"><h2${editable(sec, 'title')}>${esc(t(sec, 'title', 'Follow along'))}</h2><ul class="social">${links.map(l => `<li><a href="${esc(l.url)}" rel="noopener" target="_blank">${svg('link')}${esc(l.label)}</a></li>`).join('')}</ul></div></section>`;
    },
  },
  band: {
    label: 'Call-to-action band', variants: { a: 'Bold band' },
    render(ctx, sec) {
      const a = mainAction(ctx), b = ctx.biz;
      return `<section class="band"><div class="wrap"><h2${editable(sec, 'title')}>${esc(t(sec, 'title', 'Ready when you are'))}</h2><p${editable(sec, 'text')}>${esc(t(sec, 'text', b.name ? `${b.name} is one tap away.` : 'We\'re one tap away.'))}</p><div class="btns">${actBtn(a)}${a.kind !== 'call' ? callBtn(b) : ''}</div></div></section>`;
    },
  },
  footer: {
    label: 'Footer', variants: { a: 'Three columns' }, chrome: true,
    render(ctx) {
      const b = ctx.biz, tel = telHref(b.phone), mail = isEmail(b.email) ? b.email.trim() : '';
      const links = socialLinks(b), yr = new Date().getFullYear();
      const credit = ctx.project.site.showCredit ? `<span class="credit">Built by ${ctx.creditUrl ? `<a href="${esc(ctx.creditUrl)}" rel="noopener">AbstractFlowState</a>` : 'AbstractFlowState'}</span>` : '';
      const hoursShort = b.open247 ? ['Open 24/7'] : summarizeHours(b.hours);
      return `<footer class="ftr"><div class="wrap"><div class="grid"><div><h2>${esc(b.name || 'Business name')}</h2>${b.tagline ? `<p>${esc(b.tagline)}</p>` : ''}${links.length ? `<ul class="social">${links.map(l => `<li><a href="${esc(l.url)}" rel="noopener" target="_blank">${esc(l.label)}</a></li>`).join('')}</ul>` : ''}</div>
        <div><h3>Contact</h3><ul>${tel ? `<li><a href="tel:${tel}">${esc(formatPhone(b.phone))}</a></li>` : ''}${mail ? `<li><a href="mailto:${esc(mail)}">${esc(mail)}</a></li>` : ''}${b.showAddress && b.address.street ? `<li>${esc(b.address.street)}<br>${esc([b.address.city, b.address.state, b.address.zip].filter(Boolean).join(', '))}</li>` : (city(b) ? `<li>${esc(city(b))}</li>` : '')}</ul></div>
        <div><h3>Hours</h3>${hoursShort ? `<ul>${hoursShort.map(h => `<li>${esc(h)}</li>`).join('')}</ul>` : '<p>Call for hours</p>'}</div></div>
        <div class="legal"><span>© ${yr} ${esc(b.name || '')}</span>${credit}</div></div></footer>`;
    },
  },
};
export const BLOCK_TYPES = Object.keys(BLOCKS);

function defaultSub(ctx) {
  const b = ctx.biz, svc = ctx.project.services.filter(s => s.name).slice(0, 3).map(s => midSentence(s.name));
  const where = b.serviceArea[0] ? `${b.serviceArea.slice(0, 2).join(' & ')}${b.serviceArea.length > 2 ? ' and nearby' : ''}` : city(b);
  if (b.tagline && b.name && b.tagline !== b.name) {
    if (svc.length) return `${b.name} handles ${svc.join(', ')}${where ? ` for ${where}` : ''}.`;
    return where ? `${b.name}, serving ${where}.` : '';
  }
  if (svc.length) return `${svc.join(', ').replace(/^./, c => c.toUpperCase())}${where ? ` in ${where}` : ''}.`;
  return where ? `Serving ${where}.` : '';
}

export function socialLinks(b) {
  const names = { facebook: 'Facebook', instagram: 'Instagram', tiktok: 'TikTok', youtube: 'YouTube', google: 'Google', yelp: 'Yelp', nextdoor: 'Nextdoor' };
  return Object.entries(b.social || {}).filter(([, u]) => u && safeHref(u)).map(([k, u]) => ({ key: k, label: names[k] || k, url: safeHref(u) }));
}

/** "Mon–Fri 8 AM–5 PM", "Sat 9 AM–1 PM", "Sun Closed" */
export function summarizeHours(hours) {
  if (!hours?.some(h => !h.closed)) return null;
  const S = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'], groups = [];
  for (const h of hours) {
    const key = h.closed ? 'Closed' : fmtTime(h.open) && fmtTime(h.close) ? `${fmtTime(h.open)}–${fmtTime(h.close)}` : 'Call for hours';
    const last = groups[groups.length - 1];
    if (last && last.key === key && last.end === h.day - 1) last.end = h.day; else groups.push({ key, start: h.day, end: h.day });
  }
  return groups.map(g => `${S[g.start]}${g.end > g.start ? (g.end - g.start === 1 ? ', ' : '–') + S[g.end] : ''} ${g.key}`);
}
