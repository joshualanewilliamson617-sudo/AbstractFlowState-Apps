// Sections tab: the sections of the page shown in the preview, top to bottom. Drag the grip (or use
// the arrow keys on it) to reorder, show/hide, pick a layout, add, remove with undo, and open a
// section's settings: its words, photo, links, items, colors and spacing. Words can also be typed
// straight into the preview (Tap to edit); both edit the same place.
import { $, $$, toast, dialog, copyText, announce, bind, textField, areaField, selectField, checkField } from '../ui/dom.js';
import { icon } from '../ui/icons.js';
import { esc, uid } from '../core/util.js';
import { BLOCKS, BLOCK_TYPES, FIELD_TYPES, videoEmbed, featureItems } from '../templates/blocks.js';
import { SECTION_BG } from '../render/site.js';
import { buildSection } from '../render/build.js';
import { imageSlotHtml, wireImageSlots, repeaterHtml, handleRepeater } from '../ui/widgets.js';
import { previewPage, showPage } from '../projects/workspace.js';

const BLK = (s) => (Object.hasOwn(BLOCKS, s.type) ? BLOCKS[s.type] : null);
/** Blocks that need Lane's own words or items before they show: open their settings right after adding. */
const OPEN_AFTER_ADD = new Set(['text', 'imagetext', 'features', 'video', 'coupon', 'events', 'notice', 'html']);
const GROUPS = [
  ['Your own content', ['text', 'imagetext', 'features', 'video', 'coupon', 'events', 'notice', 'pagehead', 'html', 'divider']],
  ['Store, booking and blog', ['store', 'booking', 'blog']],
  ['From the business info', ['hero', 'services', 'menu', 'about', 'team', 'gallery', 'testimonials', 'area', 'faq', 'hours', 'contact', 'social', 'proof', 'band', 'emergency']],
];

export async function sectionsTab(root, ctx) {
  const p = ctx.project;
  let page = previewPage() || p.pages[0];
  const paint = () => {
    page = previewPage() || p.pages[0];
    const list = page.sections;
    root.innerHTML = `
      ${p.pages.length > 1 ? `<div class="field" style="margin-bottom:12px"><label for="sec-page">Page</label><select class="select" id="sec-page" data-page>${p.pages.map(pg => `<option value="${esc(pg.id)}"${pg.id === page.id ? ' selected' : ''}>${esc(pg.name)}</option>`).join('')}</select></div>` : ''}
      <div class="row" style="margin-bottom:12px"><p class="dim" style="margin:0;flex:1;min-width:200px">Drag ${icon('grip')} to reorder. Empty sections hide themselves on the live site. Tap words in the preview to change them.</p>
        <button class="btn sm silver" type="button" data-add>${icon('plus')}Add section</button></div>
      <ol class="sec-list" role="list" data-list>${list.map((s, i) => {
        const B = BLK(s); if (!B) return '';
        const vars = Object.entries(B.variants || {});
        const extra = s.style?.bg || s.style?.pad || s.style?.align || s.style?.hidePhone || s.style?.hideDesktop;
        return `<li class="sec-row${s.hidden ? ' off' : ''}" data-i="${i}" data-id="${esc(s.id)}">
          <div class="sec-main"><button class="grip" type="button" data-grip="${i}" aria-label="Move ${esc(B.label)}. Drag, or press the up and down arrow keys" aria-describedby="grip-help">${icon('grip')}</button><span class="label">${String(i + 1).padStart(2, '0')}</span><b>${esc(B.label)}</b>${B.chrome ? '<span class="pill">Always on</span>' : ''}${s.data?.review ? '<span class="pill warn">Needs your OK</span>' : ''}${s.style?.hidePhone ? '<span class="pill">Hidden on phones</span>' : ''}${s.style?.hideDesktop ? '<span class="pill">Hidden on computers</span>' : ''}${extra && !s.style?.hidePhone && !s.style?.hideDesktop ? '<span class="pill">Styled</span>' : ''}</div>
          <div class="sec-ctl">
            ${vars.length > 1 ? `<label class="sr-only" for="v-${esc(s.id)}">Layout for ${esc(B.label)}</label><select class="select sm" id="v-${esc(s.id)}" data-var="${i}">${vars.map(([k, l]) => `<option value="${k}"${k === s.variant ? ' selected' : ''}>${esc(l)}</option>`).join('')}</select>` : `<span class="label">${esc(vars[0]?.[1] || '')}</span>`}
            <label class="switch" for="h-${esc(s.id)}"><input type="checkbox" role="switch" id="h-${esc(s.id)}" data-vis="${i}"${s.hidden ? '' : ' checked'}><span class="sr-only">Show ${esc(B.label)}</span></label>
            <button class="btn sm" type="button" data-act="edit" data-i="${i}">${icon('edit')}Settings</button>
            <button class="btn sm icon" type="button" data-act="view" data-i="${i}" aria-label="Show ${esc(B.label)} in preview">${icon('eye')}</button>
            <button class="btn sm icon" type="button" data-act="del" data-i="${i}" aria-label="Remove ${esc(B.label)}">${icon('trash')}</button>
          </div></li>`;
      }).join('')}</ol><p class="sr-only" id="grip-help">Up and down arrow keys move the section one place. Home and End move it to the top or bottom.</p>`;
  };
  paint();

  const onPage = () => { if (!root.isConnected) return removeEventListener('core43-page', onPage); if (!root.querySelector('.sec-row.dragging')) paint(); };
  addEventListener('core43-page', onPage);

  root.addEventListener('change', (e) => {
    const pick = e.target.closest('[data-page]'); if (pick) { showPage(pick.value); return; }
    const v = e.target.closest('[data-var]'), h = e.target.closest('[data-vis]');
    if (v) { page.sections[+v.dataset.var].variant = v.value; ctx.change(); }
    if (h) { const s = page.sections[+h.dataset.vis]; s.hidden = !h.checked; h.closest('.sec-row').classList.toggle('off', s.hidden); ctx.change(); }
  });
  root.addEventListener('click', async (e) => {
    if (e.target.closest('[data-add]')) return addSection();
    const b = e.target.closest('[data-act]'); if (!b) return;
    const i = +b.dataset.i, list = page.sections, s = list[i]; if (!s) return;
    switch (b.dataset.act) {
      case 'edit': return editSection(s);
      case 'view': ctx.preview.scrollTo(`[data-sec="${s.id}"]`); $('.ws')?.dataset.show === 'edit' && innerWidth < 1250 && $('[data-show="preview"]')?.click(); break;
      case 'del': { const [gone] = list.splice(i, 1); ctx.change(); paint(); toast(`${BLK(gone)?.label || 'Section'} removed`, { action: () => { list.splice(Math.min(i, list.length), 0, gone); ctx.change(); paint(); } }); break; }
    }
  });

  // ---------- Reorder: keyboard on the grip ----------
  root.addEventListener('keydown', (e) => {
    const g = e.target.closest('[data-grip]'); if (!g) return;
    const i = +g.dataset.grip, list = page.sections;
    const to = { ArrowUp: i - 1, ArrowDown: i + 1, Home: 0, End: list.length - 1 }[e.key];
    if (to == null) return;
    e.preventDefault();
    if (to < 0 || to >= list.length || to === i) return;
    move(i, to); $(`[data-grip="${to}"]`, root)?.focus();
  });
  function move(from, to) {
    const list = page.sections, [s] = list.splice(from, 1); list.splice(to, 0, s);
    ctx.change(); paint();
    const B = BLK(s); announce(`${B?.label || 'Section'} moved to place ${to + 1} of ${list.length}`);
  }

  // ---------- Reorder: drag with finger, pen or mouse ----------
  root.addEventListener('pointerdown', (e) => {
    const g = e.target.closest('[data-grip]'); if (!g || e.button > 0) return;
    const row = g.closest('.sec-row'), listEl = row.parentElement;
    e.preventDefault(); g.setPointerCapture(e.pointerId);
    row.classList.add('dragging'); listEl.classList.add('drag-on');
    const from = +row.dataset.i; let lastY = e.clientY, raf = 0;
    const scroller = () => { const edge = 60, y = lastY; if (y < edge) scrollBy(0, -12); else if (y > innerHeight - edge) scrollBy(0, 12); raf = requestAnimationFrame(scroller); };
    raf = requestAnimationFrame(scroller);
    const moveTo = (y) => {
      const rows = $$('.sec-row', listEl).filter(r => r !== row);
      const before = rows.find(r => { const b = r.getBoundingClientRect(); return y < b.top + b.height / 2; });
      if (before) { if (row.nextElementSibling !== before) listEl.insertBefore(row, before); }
      else if (listEl.lastElementChild !== row) listEl.appendChild(row);
    };
    const onMove = (ev) => { lastY = ev.clientY; moveTo(ev.clientY); };
    const done = (ev) => {
      cancelAnimationFrame(raf);
      g.removeEventListener('pointermove', onMove); g.removeEventListener('pointerup', done); g.removeEventListener('pointercancel', done);
      row.classList.remove('dragging'); listEl.classList.remove('drag-on');
      const to = $$('.sec-row', listEl).indexOf(row);
      if (ev.type === 'pointerup' && to !== from && to >= 0) { move(from, to); $(`[data-grip="${to}"]`, root)?.focus(); }
      else paint();
    };
    g.addEventListener('pointermove', onMove); g.addEventListener('pointerup', done); g.addEventListener('pointercancel', done);
  });

  // ---------- Add ----------
  async function addSection() {
    let type = null;
    const card = t => `<button type="button" class="card" data-pick="${t}"><h3>${esc(BLOCKS[t].label)}</h3><p class="label" style="margin:0">${Object.values(BLOCKS[t].variants).map(esc).join(' · ')}</p></button>`;
    await dialog({ title: 'Add a section', wide: true,
      body: GROUPS.map(([g, ts]) => `<h3 class="label" style="margin:12px 0 8px">${esc(g)}</h3><div class="cards">${ts.filter(t => Object.hasOwn(BLOCKS, t)).map(card).join('')}</div>`).join(''),
      buttons: [{ label: 'Cancel', value: null }],
      onOpen: (d, close) => d.addEventListener('click', e => { const c = e.target.closest('[data-pick]'); if (c) { type = c.dataset.pick; close(1); } }) });
    if (!type || !BLOCK_TYPES.includes(type)) return;
    const list = page.sections;
    const footer = list.findIndex(s => s.type === 'footer');
    const at = footer >= 0 ? footer : list.length; // land above the footer
    const s = { id: uid(), type, variant: Object.keys(BLOCKS[type].variants)[0], hidden: false, data: {}, style: {} };
    list.splice(at, 0, s);
    ctx.change(); paint(); toast(`${BLOCKS[type].label} added`);
    $(`.sec-row[data-i="${at}"]`, root)?.scrollIntoView({ block: 'center', behavior: 'smooth' });
    ctx.preview.scrollTo(`[data-sec="${s.id}"]`);
    if (OPEN_AFTER_ADD.has(type)) editSection(s);
  }

  // ---------- Settings for one section ----------
  async function editSection(s) {
    const B = BLK(s); if (!B) return;
    s.data ||= {}; s.style ||= {};
    const body = document.createElement('div');
    const offs = [];
    const save = () => ctx.change();
    const draw = async () => {
      offs.splice(0).forEach(off => off());
      body.innerHTML = settingsHtml(s, B);
      offs.push(bind(body, s, (path) => { onField(path); save(); }, { parse: { 'data.items': v => v } }));
      await wireImageSlots(body, { projectId: p.id, get: () => s.data.photoAssetId, set: (slot, id, redraw) => { if (id) s.data.photoAssetId = id; else delete s.data.photoAssetId; save(); if (redraw) draw(); } });
    };
    const onField = (path) => {
      if (path === 'data.url') { const ok = !s.data.url || videoEmbed(s.data.url); const h = $('[data-video-msg]', body); if (h) h.textContent = ok ? (s.data.url ? 'Link works.' : '') : 'That doesn\'t look like a YouTube or Vimeo link yet.'; }
      // Blank words go back to automatic.
      const m = /^data\.(\w+)$/.exec(path); if (m && typeof s.data[m[1]] === 'string' && !s.data[m[1]].trim() && (B.texts || []).some(([k]) => k === m[1])) delete s.data[m[1]];
      // A new answer type shows or hides the Choices box.
      if (/^data\.fields\.\d+\.type$/.test(path)) draw();
    };
    body.addEventListener('click', async (e) => {
      if (e.target.closest('[data-approve]')) { delete s.data.review; save(); draw(); paint(); return toast('Custom HTML approved. It shows on the site now.'); }
      if (e.target.closest('[data-copy]')) { const html = await buildSection(p, s.id); return toast(await copyText(html) ? 'Section HTML copied' : 'Copy failed. Your browser blocked the clipboard.'); }
      const act = handleRepeater(e, {
        events: { get: () => (s.data.items = Array.isArray(s.data.items) ? s.data.items : []), make: () => ({ date: '', time: '', title: '', text: '', place: '' }) },
        fields: { get: () => (s.data.fields = Array.isArray(s.data.fields) ? s.data.fields : []), make: () => ({ label: '', type: 'text', options: '', required: false }) },
      }, { onRemoved: undo => toast('Removed', { action: () => { undo(); save(); draw(); } }) });
      if (act) { save(); draw(); }
    });
    const refresh = () => { if (body.isConnected && !body.contains(document.activeElement)) draw(); };
    addEventListener('core43-inline-edit', refresh);
    await draw();
    await dialog({ title: `${B.label} settings`, body, wide: true, buttons: [{ label: 'Copy HTML', value: null, onClick: () => { body.querySelector('[data-copy]')?.click(); return false; } }, { label: 'Done', value: true, cls: 'silver' }] });
    removeEventListener('core43-inline-edit', refresh);
    offs.forEach(off => off());
    paint();
  }
}

/** The settings form for one section. All inputs bind to the section itself (data.* and style.*). */
export function settingsHtml(s, B) {
  const d = s.data, st = s.style, out = [];
  const texts = B.texts || [];
  if (texts.length) {
    out.push(`<h3 class="h3">Words</h3><p class="help">Leave a box blank to use the automatic words from the business info. You can also tap words in the preview to change them.</p><div class="fields">${texts.map(([k, label]) => /text|intro|fine/.test(k)
      ? areaField({ label, path: `data.${k}`, value: d[k] || '', rows: k === 'text' ? 6 : 2, max: 4000 })
      : textField({ label, path: `data.${k}`, value: d[k] || '', max: k === 'title' ? 120 : 160, full: true })).join('')}</div>`);
  }
  const more = [];
  if (s.type === 'imagetext' || s.type === 'about') more.push(imageSlotHtml({ slot: 'photo', label: 'Photo', assetId: d.photoAssetId || '', help: s.type === 'about' ? 'Blank uses the first gallery photo.' : '' }));
  if (s.type === 'imagetext' || s.type === 'notice') more.push(textField({ label: 'Button link (optional)', path: 'data.link', value: d.link || '', full: true, placeholder: '#contact, about.html, tel:8645550100 or https://…', help: 'A section (#contact), another page (about.html), a phone number (tel:) or a web address.' }));
  if (s.type === 'notice') more.push(textField({ label: 'Link words', path: 'data.linkLabel', value: d.linkLabel || '', max: 40, placeholder: 'Learn more' }), textField({ label: 'Hide after this day (optional)', path: 'data.until', value: d.until || '', type: 'date' }));
  if (s.type === 'features') more.push(areaField({ label: 'Highlights, one per line', path: 'data.items', value: Array.isArray(d.items) ? featureItems(d.items).map(x => x.text ? `${x.title} :: ${x.text}` : x.title).join('\n') : (d.items || ''), rows: 6, help: 'Write a short title, then " :: " and a line about it. Example: Same-day service :: Call by noon and we come today.' }));
  if (s.type === 'video') more.push(textField({ label: 'YouTube or Vimeo link', path: 'data.url', value: d.url || '', full: true, inputmode: 'url', placeholder: 'https://www.youtube.com/watch?v=…', help: 'The video plays in privacy mode, without tracking until someone presses play.' }), `<p class="help full" data-video-msg aria-live="polite">${d.url ? (videoEmbed(d.url) ? 'Link works.' : 'That doesn\'t look like a YouTube or Vimeo link yet.') : ''}</p>`);
  if (s.type === 'coupon') more.push(textField({ label: 'Coupon code (optional)', path: 'data.code', value: d.code || '', max: 40, placeholder: 'SPRING20' }), textField({ label: 'Ends on (optional)', path: 'data.expires', value: d.expires || '', type: 'date', help: 'After this day the offer hides by itself.' }));
  if (s.type === 'events') {
    const items = Array.isArray(d.items) ? d.items : [];
    more.push(`<div class="full">${repeaterHtml({ key: 'events', items, itemLabel: (it, i) => it.title || `Event ${i + 1}`, addLabel: 'Add an event', empty: 'No events yet. Past events hide by themselves.',
      fieldsHtml: (it, i) => [textField({ label: 'What', path: `data.items.${i}.title`, value: it.title || '', max: 120, required: true }), textField({ label: 'Date', path: `data.items.${i}.date`, value: it.date || '', type: 'date', required: true }), textField({ label: 'Time (optional)', path: `data.items.${i}.time`, value: it.time || '', type: 'time' }), textField({ label: 'Where (optional)', path: `data.items.${i}.place`, value: it.place || '', max: 120 }), areaField({ label: 'Details (optional)', path: `data.items.${i}.text`, value: it.text || '', rows: 2, max: 600 })].join('') })}</div>`);
  }
  if (s.type === 'contact') {
    const fields = Array.isArray(d.fields) ? d.fields : [];
    more.push(`<div class="full"><p class="help">Name, phone, email and message are always there. Add up to 12 more questions.</p>${repeaterHtml({ key: 'fields', items: fields, itemLabel: (f, i) => f.label || `Question ${i + 1}`, addLabel: 'Add a question', empty: '',
      fieldsHtml: (f, i) => [textField({ label: 'Question', path: `data.fields.${i}.label`, value: f.label || '', max: 80, placeholder: 'e.g. How old is your AC unit?' }), selectField({ label: 'Answer type', path: `data.fields.${i}.type`, value: f.type || 'text', options: Object.entries(FIELD_TYPES) }), f.type === 'select' ? areaField({ label: 'Choices, one per line', path: `data.fields.${i}.options`, value: f.options || '', rows: 3, max: 600 }) : '', checkField({ label: 'Required', path: `data.fields.${i}.required`, checked: !!f.required })].join('') })}</div>`);
  }
  if (s.type === 'html') {
    more.push(d.review ? `<p class="note full">This HTML came from an imported file. Read it before you approve it: it runs on the live site as written. <button class="btn sm" type="button" data-approve>${icon('check')}Approve it</button></p>` : '',
      areaField({ label: 'HTML', path: 'data.code', value: d.code || '', rows: 10, max: 50000, placeholder: '<p>Booking widget, form or embed code</p>', help: 'Paste code from a service you trust, like a booking widget. It goes on the site exactly as written, scripts included.' }));
  }
  if (s.type === 'store' || s.type === 'booking' || s.type === 'blog') more.push(`<p class="help full">${s.type === 'store' ? 'Store items' : s.type === 'booking' ? 'Booking times' : 'Blog posts'} are set in the Store &amp; booking tab. Photos can come from the Library tab.</p>`);
  if (more.length) out.push(`<h3 class="h3" style="margin-top:20px">Content</h3><div class="fields">${more.join('')}</div>`);

  if (B.styleable !== false && !B.chrome) {
    out.push(`<h3 class="h3" style="margin-top:20px">Look</h3><div class="fields">
      ${selectField({ label: 'Background', path: 'style.bg', value: st.bg || '', options: Object.entries(SECTION_BG) })}
      ${selectField({ label: 'Space above and below', path: 'style.pad', value: st.pad || '', options: [['', 'Normal'], ['s', 'Less'], ['l', 'More']] })}
      ${selectField({ label: 'Text alignment', path: 'style.align', value: st.align || '', options: [['', 'Automatic'], ['center', 'Centered']] })}
    </div>`);
  }
  if (!B.chrome) {
    out.push(`<h3 class="h3" style="margin-top:20px">Where it shows</h3><div class="fields">
      ${checkField({ label: 'Hide on phones', path: 'style.hidePhone', checked: !!st.hidePhone })}
      ${checkField({ label: 'Hide on computers', path: 'style.hideDesktop', checked: !!st.hideDesktop })}
      ${B.nav ? checkField({ label: 'Link to it in the top menu', path: 'style.inNav', checked: st.inNav !== false, help: 'On one-page sites.' }) : ''}
      ${B.nav ? textField({ label: 'Menu label', path: 'style.navLabel', value: st.navLabel || '', max: 30, placeholder: B.nav }) : ''}
      ${B.own && !B.anchor && s.type !== 'divider' ? textField({ label: 'Jump-link name (optional)', path: 'style.anchor', value: st.anchor || '', max: 40, placeholder: 'e.g. warranty', help: 'Lets a button link straight here with #warranty.' }) : ''}
    </div>`);
  }
  out.push('<button type="button" hidden data-copy></button>');
  return out.join('');
}
