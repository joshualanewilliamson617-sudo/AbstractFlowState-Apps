// Project tab "Store & booking" (Dec 15, 2026): store items, how orders reach the business,
// appointment booking rules, blog posts and the cookie notice for the sites Core 43 makes.
// The site's side works as a demo now: orders and booking requests go to the business by email
// or text. Real payments and saved bookings need a back end later; the "Back end address" box is
// where that hooks in. No payment is taken on the site.
import { $, toast, bind, textField, areaField, selectField, checkField, switchField } from '../ui/dom.js';
import { icon } from '../ui/icons.js';
import { esc, isEmail, uid } from '../core/util.js';
import { newProduct, newPost, defaultBookingRules } from '../core/models.js';
import { repeaterHtml, handleRepeater, imageSlotHtml, wireImageSlots } from '../ui/widgets.js';
import { BLOCKS } from '../templates/blocks.js';
import { previewPage, showPage } from './workspace.js';
import { makePage } from '../editor/pages-tab.js';

const DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
const PARTS = [
  ['store', 'Store', 'shop', 'Shop'],
  ['booking', 'Booking', 'book', 'Book'],
  ['blog', 'Blog', 'blog', 'Blog'],
];

const pagesWith = (p, type) => (p.pages || []).filter(pg => (pg.sections || []).some(s => s.type === type && !s.hidden));

export async function shopTab(root, ctx) {
  const p = ctx.project;
  p.products = Array.isArray(p.products) ? p.products : [];
  p.posts = Array.isArray(p.posts) ? p.posts : [];
  p.bookingRules = { ...defaultBookingRules(), ...(p.bookingRules || {}) };
  p.site.store = { orderBy: 'email', payLink: '', note: '', ...(p.site.store || {}) };
  let offs = [];

  const paint = async () => {
    offs.forEach(off => off()); offs = [];
    const b = p.business, r = p.bookingRules, st = p.site.store, cur = previewPage() || p.pages[0];
    const noEmail = !isEmail(b.email || ''), noPhone = !String(b.phone || '').replace(/\D/g, '');
    root.innerHTML = `
      <section class="panel"><span class="br"></span><h2>On the site</h2>
        <div class="shop-on">${PARTS.map(([type, label, key, pageName]) => {
          const on = pagesWith(p, type);
          return `<div class="shop-on-row"><div><b>${label}</b><span class="dim small"> ${on.length ? `on ${esc(on.map(pg => pg.name).join(', '))}` : 'not on the site yet'}</span></div>
            <div class="row"><button class="btn sm" type="button" data-put="${type}">${icon('plus')}Add to ${esc(cur.name)}</button>${on.length ? '' : `<button class="btn sm silver" type="button" data-page="${key}">${icon('file')}Add a ${pageName} page</button>`}</div></div>`;
        }).join('')}</div>
      </section>

      <section class="panel"><span class="br"></span><h2>Store items</h2>
        <p class="dim">Photos can also come straight from the Library tab.</p>
        ${repeaterHtml({ key: 'products', items: p.products, itemLabel: (it, i) => (it.name || `Item ${i + 1}`) + (it.inStock === false ? ' · sold out' : ''), addLabel: 'Add a store item', empty: 'No store items yet.',
          fieldsHtml: (it, i, pre) => [
            textField({ label: 'Name', path: `${pre}.name`, value: it.name || '', max: 120, required: true }),
            textField({ label: 'Price', path: `${pre}.priceCents`, value: it.priceCents === '' || it.priceCents == null ? '' : (it.priceCents / 100).toFixed(it.priceCents % 100 ? 2 : 0), inputmode: 'decimal', placeholder: '12.00' }).replace('data-path=', 'data-type="cents" data-path='),
            areaField({ label: 'Description (optional)', path: `${pre}.description`, value: it.description || '', rows: 2, max: 1000 }),
            areaField({ label: 'Choices (optional)', path: `${pre}.options`, value: it.options || '', rows: 2, max: 600, help: 'One per line, like Size: S, M, L or Color: Red, Blue. Up to 4 lines.' }),
            checkField({ label: 'In stock', path: `${pre}.inStock`, checked: it.inStock !== false }),
            imageSlotHtml({ slot: `product.${i}`, label: 'Photo', assetId: it.photoAssetId }),
          ].join('') })}
      </section>

      <section class="panel"><span class="br"></span><h2>How orders reach you</h2>
        <div class="fields">
          ${selectField({ label: 'Orders come to you by', path: 'site.store.orderBy', value: st.orderBy, options: [['email', 'Email'], ['text', 'Text message']] })}
          ${textField({ label: 'Pay online link (optional)', path: 'site.store.payLink', value: st.payLink || '', full: true, inputmode: 'url', placeholder: 'https://…', help: 'Leave blank for now. When a payment page is set up later, put its link here and a Pay online button shows by the order.' })}
          ${areaField({ label: 'Note by the order button (optional)', path: 'site.store.note', value: st.note || '', rows: 2, max: 300, placeholder: 'e.g. Pick up in the store, or we deliver in town.' })}
        </div>
        ${st.orderBy === 'text' && noPhone ? '<p class="note">Add a phone number in the Info tab so orders can be texted.</p>' : ''}
        ${st.orderBy === 'email' && noEmail ? '<p class="note">Add an email in the Info tab so orders can be emailed.</p>' : ''}
      </section>

      <section class="panel"><span class="br"></span><h2>Booking</h2>
        <div class="fields">
          ${selectField({ label: 'How customers book', path: 'bookingRules.mode', value: r.mode, options: [['request', 'They ask for a day and time, you confirm'], ['slots', 'They pick from open times']] })}
          ${selectField({ label: 'Appointment length', path: 'bookingRules.slotMinutes', value: r.slotMinutes, options: [15, 20, 30, 45, 60, 90, 120].map(m => [m, m < 60 ? `${m} minutes` : m === 60 ? '1 hour' : `${m / 60} hours`]) }).replace('data-path=', 'data-type="number" data-path=')}
          ${textField({ label: 'Hours of notice needed', path: 'bookingRules.leadTimeHours', value: r.leadTimeHours, type: 'number', inputmode: 'numeric' }).replace('data-path=', 'data-type="number" data-path=')}
          ${textField({ label: 'How many days ahead', path: 'bookingRules.daysAhead', value: r.daysAhead, type: 'number', inputmode: 'numeric' }).replace('data-path=', 'data-type="number" data-path=')}
          ${textField({ label: 'Days off (optional)', path: 'bookingRules.blackoutDates', value: r.blackoutDates || '', full: true, placeholder: '2026-12-24, 2026-12-25', help: 'Dates nobody can book, as year-month-day, with commas between.' })}
          ${checkField({ label: 'Use the business hours from the Info tab', path: 'bookingRules.useHours', checked: r.useHours !== false })}
        </div>
        ${r.useHours === false ? `<div class="shop-days">${DAYS.map((d, i) => { const h = r.days.find(x => +x.day === i) || { open: '09:00', close: '17:00', closed: true }; const k = r.days.indexOf(h);
          return k < 0 ? '' : `<div class="shop-day"><b>${d}</b>${checkField({ label: 'Closed', path: `bookingRules.days.${k}.closed`, checked: !!h.closed })}${h.closed ? '' : `${textField({ label: 'Opens', path: `bookingRules.days.${k}.open`, value: h.open, type: 'time' })}${textField({ label: 'Closes', path: `bookingRules.days.${k}.close`, value: h.close, type: 'time' })}`}</div>`; }).join('')}</div>` : ''}
        ${!isEmail(b.email || '') && !p.site.formsEndpoint ? '<p class="note">Add an email in the Info tab so booking requests can reach you. Until then the booking section shows a call button.</p>' : ''}
      </section>

      <section class="panel"><span class="br"></span><h2>Blog posts</h2>
        ${repeaterHtml({ key: 'posts', items: p.posts, itemLabel: (po, i) => po.title || `Post ${i + 1}`, addLabel: 'Add a blog post', empty: 'No blog posts yet.',
          fieldsHtml: (po, i, pre) => [
            textField({ label: 'Title', path: `${pre}.title`, value: po.title || '', max: 160, required: true, full: true }),
            textField({ label: 'Date', path: `${pre}.date`, value: po.date || '', type: 'date' }),
            areaField({ label: 'Post', path: `${pre}.body`, value: po.body || '', rows: 8, max: 20000, help: 'A blank line starts a new paragraph.' }),
            imageSlotHtml({ slot: `post.${i}`, label: 'Cover photo', assetId: po.coverAssetId }),
          ].join('') })}
      </section>

      <section class="panel"><span class="br"></span><h2>Cookie notice</h2>
        ${switchField({ label: 'Show a cookie notice at the bottom of the site', path: 'site.cookieNotice', checked: !!p.site.cookieNotice })}
        <p class="help">It stays until the visitor taps OK, and links to the Privacy page when the site has one.</p>
      </section>

      <section class="panel"><span class="br"></span><h2>Back end (later)</h2>
        ${textField({ label: 'Back end address', path: 'site.formsEndpoint', value: p.site.formsEndpoint || '', full: true, inputmode: 'url', placeholder: 'https://…', help: 'Leave blank for now. Orders, booking requests and contact messages go to the business by email or text. When a back end is set up to save them, put its web address here and they are sent there instead.' })}
        <p class="help" data-endpoint-msg aria-live="polite"></p>
      </section>`;

    offs.push(bind(root, p, (path) => onField(path)));
    await wireImageSlots(root, {
      projectId: p.id, kindOf: () => 'gallery',
      get: slot => { const [k, i] = slot.split('.'); return k === 'product' ? p.products[+i]?.photoAssetId : p.posts[+i]?.coverAssetId; },
      set: (slot, id, redraw) => {
        const [k, i] = slot.split('.'); const it = k === 'product' ? p.products[+i] : p.posts[+i]; if (!it) return;
        if (k === 'product') it.photoAssetId = id || null; else it.coverAssetId = id || null;
        if (id) { p.library ||= []; if (!p.library.includes(id)) p.library.unshift(id); }
        ctx.change(); if (redraw) paint();
      },
    });
  };

  const onField = (path) => {
    if (path === 'site.formsEndpoint') {
      const v = String(p.site.formsEndpoint || '').trim(), ok = !v || /^https:\/\/[^\s"'<>]+$/i.test(v);
      const m = $('[data-endpoint-msg]', root); if (m) m.textContent = ok ? '' : 'That needs to be a web address starting with https://';
      if (!v || !ok) delete p.site.formsEndpoint; else p.site.formsEndpoint = v;
    }
    if (path === 'site.store.payLink') p.site.store.payLink = String(p.site.store.payLink || '').trim(); // the site uses it only when it starts with https://
    ctx.change();
    if (path === 'bookingRules.useHours' || path === 'site.store.orderBy' || /^bookingRules\.days\.\d+\.closed$/.test(path)) paint();
  };

  root.addEventListener('click', (e) => {
    const put = e.target.closest('[data-put]');
    if (put) {
      const type = put.dataset.put, pg = previewPage() || p.pages[0], list = pg.sections;
      const footer = list.findIndex(s => s.type === 'footer');
      list.splice(footer >= 0 ? footer : list.length, 0, { id: uid(), type, variant: Object.keys(BLOCKS[type].variants)[0], hidden: false, data: {}, style: {} });
      ctx.change(); paint();
      return toast(`${BLOCKS[type].label} added to ${pg.name}`);
    }
    const pgBtn = e.target.closest('[data-page]');
    if (pgBtn) {
      const pg = makePage(p, pgBtn.dataset.page); p.pages.push(pg);
      ctx.change(); showPage(pg.id); paint();
      return toast(`${pg.name} page added. It's in the menu and in the preview now.`);
    }
    const act = handleRepeater(e, {
      products: { get: () => p.products, make: () => newProduct() },
      posts: { get: () => p.posts, make: () => newPost() },
    }, { onRemoved: undo => toast('Removed', { action: () => { undo(); ctx.change(); paint(); } }) });
    if (act) { ctx.change(); paint(); }
  });
  addEventListener('core43-page', function again() { if (!root.isConnected) return removeEventListener('core43-page', again); paint(); });
  await paint();
}
