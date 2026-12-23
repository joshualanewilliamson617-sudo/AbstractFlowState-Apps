// Guided intake: everything about a business, in short steps, saved as Lane types.
// Includes the paste sorter, file import and AI/no-key writing helpers.
import { $, $$, bind, refill, textField, areaField, selectField, checkField, switchField, toast, dialog, pickFiles } from '../ui/dom.js';
import { repeaterHtml, handleRepeater, imageSlotHtml, wireImageSlots, reviewText } from '../ui/widgets.js';
import { icon } from '../ui/icons.js';
import { esc, uid, DAYS, setPath, getPath, bytes, safeHref } from '../core/util.js';
import { CATEGORIES, catById } from '../core/models.js';
import { busy } from '../core/store.js';
import { addImage, getAsset, thumbUrl, updateAsset } from '../core/assets.js';
import { sortText } from './paste-sort.js';
import { runTask, aiAvailable, parseFaqs } from '../ai/ai.js';
import { importFileToProject } from './file-import.js';

const lastStep = new Map(); // project id -> step index, so returning keeps your place

const priceVal = c => c == null || c === '' ? '' : (c / 100).toFixed(c % 100 ? 2 : 0);
const centsField = (label, path, cents, help = '') => {
  const id = 'c' + uid().slice(-6);
  return `<div class="field"><label for="${id}">${esc(label)}</label><input class="input" id="${id}" inputmode="decimal" data-type="cents" data-path="${path}" value="${priceVal(cents)}" placeholder="0">${help ? `<p class="help">${help}</p>` : ''}</div>`;
};
const aiBtn = (task, label) => `<button class="btn sm" type="button" data-ai="${task}">${icon('spark')}${label}${aiAvailable() ? '' : ' (no key)'}</button>`;

export const STEPS = [
  {
    id: 'basics', label: 'Basics', done: p => !!(p.business.name && p.business.phone),
    html: p => `<div class="fields">
      ${textField({ label: 'Business name', path: 'business.name', value: p.business.name, required: true, full: true })}
      ${selectField({ label: 'Category', path: 'category', value: p.category, options: CATEGORIES.map(c => [c.id, c.label]) })}
      ${textField({ label: 'Phone', path: 'business.phone', value: p.business.phone, type: 'tel', inputmode: 'tel', autocomplete: 'off', help: 'Public business phone. Powers every Call button.' })}
      ${textField({ label: 'Email', path: 'business.email', value: p.business.email, type: 'email', help: 'Forms send here.' })}
      ${textField({ label: 'Current website (if any)', path: 'business.website', value: p.business.website, type: 'url', placeholder: 'example.com' })}
      <div class="field full"><div class="row" style="justify-content:space-between"><label class="lbl" for="tagline" style="margin:0">Tagline</label>${aiBtn('tagline', 'Suggest')}</div>
        <input class="input" id="tagline" data-path="business.tagline" maxlength="90" data-count="90" value="${esc(p.business.tagline)}" placeholder="Short promise, under 10 words"><span class="count">${p.business.tagline.length}/90</span>
        <p class="help">Shown big at the top of the site.</p></div>
      ${imageSlotHtml({ slot: 'logo', label: 'Logo', assetId: p.logoAssetId, help: 'PNG with a transparent background works best. Resized to 512px.' })}
      ${imageSlotHtml({ slot: 'hero', label: 'Main photo (top of the site)', assetId: p.heroAssetId, help: 'A real photo of their work, truck, team or food. Resized to 1920px and compressed.' })}
    </div>`,
  },
  {
    id: 'location', label: 'Location', done: p => !!p.business.address.city,
    html: p => `<div class="fields">
      ${textField({ label: 'Street address', path: 'business.address.street', value: p.business.address.street, full: true })}
      ${textField({ label: 'City', path: 'business.address.city', value: p.business.address.city })}
      ${textField({ label: 'State', path: 'business.address.state', value: p.business.address.state, max: 2 })}
      ${textField({ label: 'ZIP', path: 'business.address.zip', value: p.business.address.zip, inputmode: 'numeric', max: 10 })}
      <div class="full">${checkField({ label: 'Show the street address on the site', path: 'business.showAddress', checked: p.business.showAddress, help: 'Turn off for home-based businesses that go to the customer.' })}</div>
      <div class="field full"><label for="towns">Service area (one town per line)</label><textarea class="textarea" id="towns" data-type="list" data-path="business.serviceArea" rows="5" placeholder="Spartanburg&#10;Boiling Springs&#10;Inman">${esc(p.business.serviceArea.join('\n'))}</textarea>
        <div class="chips" style="margin-top:6px">${['Spartanburg', 'Boiling Springs', 'Duncan', 'Lyman', 'Inman', 'Moore', 'Roebuck', 'Pauline', 'Greer', 'Wellford', 'Cowpens', 'Chesnee'].map(t => `<button type="button" class="pill${p.business.serviceArea.includes(t) ? ' on' : ''}" data-town="${t}" aria-pressed="${p.business.serviceArea.includes(t)}">${t}</button>`).join('')}</div>
        <p class="help">Tap a town to add or remove it. Each town helps local search.</p></div>
    </div>`,
  },
  {
    id: 'services', label: 'Services & prices', done: p => p.services.some(s => s.name) || p.menu.some(c => c.items?.length),
    html: p => {
      const food = catById(p.category).group === 'food';
      const svc = repeaterHtml({
        key: 'services', items: p.services, itemLabel: (s, i) => s.name || `Service ${i + 1}`, addLabel: 'Add a service', empty: 'No services yet.',
        fieldsHtml: (s, i, pre) => `${textField({ label: 'Name', path: `${pre}.name`, value: s.name })}
          ${centsField('Price ($)', `${pre}.priceCents`, s.priceCents, 'Leave blank to hide.')}
          ${textField({ label: 'Or price text', path: `${pre}.priceText`, value: s.priceText || '', placeholder: 'Free quote' })}
          ${textField({ label: 'Per (unit)', path: `${pre}.unit`, value: s.unit || '', placeholder: 'visit, hour, yard' })}
          ${areaField({ label: 'Short description', path: `${pre}.description`, value: s.description || '', rows: 2 })}
          <div class="row full">${checkField({ label: 'Show as "Starting at"', path: `${pre}.fromPrice`, checked: s.fromPrice !== false })}${checkField({ label: 'Most popular', path: `${pre}.featured`, checked: !!s.featured })}</div>`,
      });
      const menu = repeaterHtml({
        key: 'menu', items: p.menu, itemLabel: (c, i) => c.name || `Menu section ${i + 1}`, addLabel: 'Add a menu section', empty: 'No menu sections yet.',
        fieldsHtml: (c, ci, pre) => `${textField({ label: 'Section name', path: `${pre}.name`, value: c.name, placeholder: 'Plates, Sides, Drinks', full: true })}
          <div class="full">${repeaterHtml({
            key: `${pre}.items`, items: c.items || [], itemLabel: (it, i) => it.name || `Item ${i + 1}`, addLabel: 'Add an item',
            fieldsHtml: (it, i, ip) => `${textField({ label: 'Item', path: `${ip}.name`, value: it.name })}${centsField('Price ($)', `${ip}.priceCents`, it.priceCents)}
              ${textField({ label: 'Tags', path: `${ip}.tagsText`, value: (it.tags || []).join(', '), placeholder: 'Spicy, GF, V' })}
              ${areaField({ label: 'Description', path: `${ip}.description`, value: it.description || '', rows: 2 })}`,
          })}</div>`,
      });
      return `<div class="stack">
        ${food ? `<h3 class="label slash">Menu</h3>${menu}<hr>` : ''}
        <div class="row" style="justify-content:space-between"><h3 class="label slash" style="margin:0">${food ? 'Catering & services' : 'Services'}</h3>${p.services.length ? aiBtn('services', 'Write descriptions') : ''}</div>${svc}
        ${!food ? `<details${p.menu.length ? ' open' : ''}><summary class="label" style="cursor:pointer;padding:10px 0">Menu (for businesses that sell food)</summary>${menu}</details>` : ''}
        <div class="fields">${textField({ label: 'Price note', path: 'business.priceNote', value: p.business.priceNote, full: true, placeholder: 'Prices may vary by job size. Free estimates.' })}</div></div>`;
    },
  },
  {
    id: 'hours', label: 'Hours', done: p => p.business.open247 || p.business.byAppointment || p.business.hours.some(h => !h.closed),
    html: p => `<div class="stack">
      <div class="row">${switchField({ label: 'Open 24/7', path: 'business.open247', checked: p.business.open247 })}${switchField({ label: 'By appointment', path: 'business.byAppointment', checked: p.business.byAppointment })}</div>
      <div class="table-wrap"><table class="t"><thead><tr><th scope="col">Day</th><th scope="col">Closed</th><th scope="col">Opens</th><th scope="col">Closes</th></tr></thead><tbody>
      ${p.business.hours.map((h, i) => `<tr><th scope="row">${DAYS[h.day]}</th>
        <td><label class="check" style="min-height:0;padding:0"><input type="checkbox" data-type="bool" data-path="business.hours.${i}.closed" ${h.closed ? 'checked' : ''} aria-label="${DAYS[h.day]} closed"></label></td>
        <td><input class="input" type="time" data-path="business.hours.${i}.open" value="${esc(h.open)}" aria-label="${DAYS[h.day]} opens"></td>
        <td><input class="input" type="time" data-path="business.hours.${i}.close" value="${esc(h.close)}" aria-label="${DAYS[h.day]} closes"></td></tr>`).join('')}
      </tbody></table></div>
      <div class="row"><button class="btn sm" type="button" data-copy-mon>${icon('copy')}Copy Monday to Tue–Fri</button></div>
      <div class="fields">${textField({ label: 'Hours note', path: 'business.hoursNote', value: p.business.hoursNote, full: true, placeholder: 'Emergency calls answered after hours' })}</div></div>`,
  },
  {
    id: 'about', label: 'About & team', done: p => !!p.business.about,
    html: p => `<div class="fields">
      <div class="field full"><div class="row" style="justify-content:space-between"><label class="lbl" for="about" style="margin:0">About the business</label>${aiBtn('about', p.business.about ? 'Rewrite' : 'Draft')}</div>
        <textarea class="textarea" id="about" data-path="business.about" rows="6" placeholder="Who they are, how long they've done this, what makes them different. Facts only.">${esc(p.business.about)}</textarea></div>
      ${textField({ label: 'Year founded', path: 'business.yearFounded', value: p.business.yearFounded, inputmode: 'numeric', max: 4 })}
      ${textField({ label: 'Years in business', path: 'business.proof.years', value: p.business.proof.years, inputmode: 'numeric' })}
      ${textField({ label: 'License number', path: 'business.proof.license', value: p.business.proof.license })}
      ${textField({ label: 'Guarantee', path: 'business.proof.guarantee', value: p.business.proof.guarantee, placeholder: 'Satisfaction guaranteed' })}
      <div class="full">${checkField({ label: 'Insured', path: 'business.proof.insured', checked: p.business.proof.insured })}</div>
      <div class="full note">Only enter a rating the business really has. Copy it from their Google or Facebook page and say where it came from.</div>
      ${textField({ label: 'Rating (e.g. 4.8)', path: 'business.proof.ratingValue', value: p.business.proof.ratingValue, inputmode: 'decimal' })}
      ${textField({ label: 'Number of reviews', path: 'business.proof.ratingCount', value: p.business.proof.ratingCount, inputmode: 'numeric' })}
      ${selectField({ label: 'Rating source', path: 'business.proof.ratingSource', value: p.business.proof.ratingSource, options: ['Google', 'Facebook', 'Yelp', 'Nextdoor', 'Angi', 'Booksy'] })}
      <div class="full"><h3 class="label slash">Team</h3>${repeaterHtml({
        key: 'business.team', items: p.business.team, itemLabel: (m, i) => m.name || `Person ${i + 1}`, addLabel: 'Add a team member', empty: 'Optional. Add people only with their OK.',
        fieldsHtml: (m, i, pre) => `${textField({ label: 'Name', path: `${pre}.name`, value: m.name })}${textField({ label: 'Role', path: `${pre}.role`, value: m.role || '' })}
          ${areaField({ label: 'Short bio', path: `${pre}.bio`, value: m.bio || '', rows: 2 })}${imageSlotHtml({ slot: `team.${i}`, label: 'Photo', assetId: m.photoAssetId })}`,
      })}</div></div>`,
  },
  {
    id: 'faqs', label: 'FAQs', done: p => p.business.faqs.length > 0,
    html: p => `<div class="stack"><div class="row" style="justify-content:space-between"><p class="dim" style="margin:0">Questions customers ask. These also train the chat helper later.</p>${aiBtn('faqs', 'Suggest FAQs')}</div>
      ${repeaterHtml({ key: 'business.faqs', items: p.business.faqs, itemLabel: (f, i) => f.q || `Question ${i + 1}`, addLabel: 'Add a question',
        fieldsHtml: (f, i, pre) => `${textField({ label: 'Question', path: `${pre}.q`, value: f.q, full: true })}${areaField({ label: 'Answer', path: `${pre}.a`, value: f.a, rows: 3 })}` })}</div>`,
  },
  {
    id: 'reviews', label: 'Testimonials', done: p => p.business.testimonials.some(t => t.approved),
    html: p => `<div class="stack"><p class="note warn">Only real testimonials the business gave you. Never write or edit one to sound better. A testimonial shows on the site only after you tick "approved".</p>
      ${repeaterHtml({ key: 'business.testimonials', items: p.business.testimonials, itemLabel: (t, i) => (t.author || `Testimonial ${i + 1}`) + (t.approved ? ' · approved' : ' · hidden'), addLabel: 'Add a testimonial',
        fieldsHtml: (t, i, pre) => `${areaField({ label: 'Exact words', path: `${pre}.text`, value: t.text, rows: 3 })}${textField({ label: 'Who said it', path: `${pre}.author`, value: t.author, placeholder: 'First name + last initial' })}
          ${textField({ label: 'Where it came from', path: `${pre}.source`, value: t.source || '', placeholder: 'Google review, March 2026' })}
          <div class="full">${checkField({ label: 'The business gave me this and approved it for the website', path: `${pre}.approved`, checked: !!t.approved })}</div>` })}</div>`,
  },
  {
    id: 'social', label: 'Social', done: p => Object.values(p.business.social).some(Boolean),
    html: p => `<div class="fields">${['facebook', 'instagram', 'tiktok', 'youtube', 'google', 'yelp', 'nextdoor'].map(k => textField({ label: k === 'google' ? 'Google Business Profile link' : k[0].toUpperCase() + k.slice(1), path: `business.social.${k}`, value: p.business.social[k], type: 'url', placeholder: k === 'google' ? 'g.page/...' : `${k}.com/...` })).join('')}</div>`,
  },
  {
    id: 'needs', label: 'What they need', done: () => true,
    html: p => `<div class="stack"><p class="dim">These decide the main button on the site and which form appears.</p>
      ${switchField({ label: 'Quote requests (free estimates)', path: 'business.needs.quotes', checked: p.business.needs.quotes })}
      ${switchField({ label: 'Booking / appointments', path: 'business.needs.booking', checked: p.business.needs.booking })}
      ${switchField({ label: 'Online ordering', path: 'business.needs.ordering', checked: p.business.needs.ordering })}
      ${switchField({ label: 'Emergency / 24-hour calls (shows a call-now banner)', path: 'business.needs.emergency', checked: p.business.needs.emergency })}
      <div class="fields">${textField({ label: 'Booking link (Square, Booksy, Jobber...)', path: 'business.bookingUrl', value: p.business.bookingUrl, type: 'url' })}
      ${textField({ label: 'Ordering link (Square Online, Toast...)', path: 'business.orderUrl', value: p.business.orderUrl, type: 'url' })}
      ${textField({ label: 'Main button wording (optional)', path: 'business.ctaLabel', value: p.business.ctaLabel, placeholder: 'Schedule service' })}</div></div>`,
  },
  {
    id: 'photos', label: 'Photos', done: p => p.gallery.length > 0,
    html: p => `<div class="stack"><div class="drop" data-drop tabindex="0" role="button" aria-label="Add photos">${icon('upload')}<b>Add photos</b><span>Tap to choose, or drop files here. Each is resized and compressed on this device.</span></div>
      <div class="tiles" data-gallery>${p.gallery.map((id, i) => `<div class="tile" data-gid="${id}"><div class="img"></div><div class="meta"><label class="sr-only" for="alt-${id}">Alt text</label><input class="input" id="alt-${id}" data-galt="${id}" placeholder="Describe the photo" style="min-height:36px;font-size:13px;padding:6px 8px"></div>
        <div class="acts"><button type="button" data-gact="left" data-i="${i}" aria-label="Move earlier"${i === 0 ? ' disabled' : ''}>◀</button><button type="button" data-gact="hero" data-i="${i}">Main</button><button type="button" data-gact="del" data-i="${i}">Remove</button></div></div>`).join('')}</div>
      ${p.gallery.length ? '<p class="help dim">"Main" makes a photo the big top image. Alt text is required before publishing.</p>' : ''}</div>`,
  },
];

/** What the project was started from (a lead): its gaps, source and score reason, for the pitch. Read-only. */
function leadInfoHtml(p) {
  const li = p.leadInfo; if (!li) return '';
  const src = li.sourceUrl ? safeHref(li.sourceUrl) : '';
  return `<details class="panel flat lead-info" style="padding:12px 16px;margin-bottom:12px"><summary><span class="label">From lead</span> ${li.gaps.length ? esc(li.gaps.join(' · ')) : 'No gaps recorded'}</summary>
    <dl class="kv" style="margin-top:10px">${li.score != null ? `<dt>Score</dt><dd>${esc(li.score)}/10${li.scoreReason ? ` · ${esc(li.scoreReason)}` : ''}</dd>` : ''}
      ${li.hasWebsite ? `<dt>Website?</dt><dd>${esc(li.hasWebsite)}</dd>` : ''}
      ${li.sourceUrl ? `<dt>Source</dt><dd>${src ? `<a href="${esc(src)}" target="_blank" rel="noopener noreferrer">${esc(li.sourceUrl.replace(/^https?:\/\/(www\.)?/, '').slice(0, 60))}</a>` : esc(li.sourceUrl)}</dd>` : ''}
      ${li.ratingText ? `<dt>Public rating</dt><dd>${esc(li.ratingText)} <small class="dim">(not shown on the site unless the business approves it)</small></dd>` : ''}</dl>
    ${li.leadId ? `<p style="margin:10px 0 0"><a class="btn sm" href="#/leads/${esc(li.leadId)}">Open the lead</a></p>` : ''}</details>`;
}

export async function intakeTab(root, ctx) {
  const p = ctx.project;
  let idx = lastStep.get(p.id) ?? 0;
  root.innerHTML = `
    <div class="row" style="margin-bottom:12px">
      <button class="btn sm" type="button" data-paste>${icon('paste')}Paste notes</button>
      <button class="btn sm" type="button" data-import>${icon('file')}Import file</button>
      <span class="spacer"></span><span class="label">${aiAvailable() ? 'AI: on' : 'AI: off (templates)'}</span>
    </div>
    ${leadInfoHtml(p)}
    <div class="progress" aria-hidden="true"><i></i></div>
    <nav class="stepper-nav" aria-label="Intake steps"><ol class="stepper" data-stepper></ol></nav>
    <section class="panel flat" style="padding:16px"><h2 data-step-title style="font:400 12px/1.3 var(--mono);letter-spacing:.14em;text-transform:uppercase;color:var(--text-dim)"></h2><div data-step></div></section>
    <div class="row" style="margin-top:14px"><button class="btn" type="button" data-back>${icon('arrowL')}Back</button><span class="spacer"></span><button class="btn silver" type="button" data-next>Next${icon('arrowR')}</button></div>`;
  const stepEl = $('[data-step]', root);

  function paintStepper() {
    const doneCount = STEPS.filter(s => s.done(p)).length;
    $('.progress i', root).style.width = Math.round(doneCount / STEPS.length * 100) + '%';
    $('[data-stepper]', root).innerHTML = STEPS.map((s, i) => `<li><button type="button" data-go="${i}" class="${s.done(p) ? 'done' : ''}"${i === idx ? ' aria-current="step"' : ''}><b>${String(i + 1).padStart(2, '0')}</b>${esc(s.label)}${s.done(p) ? '<span class="sr-only"> (filled in)</span>' : ''}</button></li>`).join('');
  }
  async function show(i, focus = false) {
    idx = Math.max(0, Math.min(STEPS.length - 1, i)); lastStep.set(p.id, idx);
    const s = STEPS[idx];
    $('[data-step-title]', root).textContent = `${String(idx + 1).padStart(2, '0')} ${s.label}`;
    stepEl.innerHTML = s.html(p);
    stepEl.style.animation = 'none'; void stepEl.offsetWidth; stepEl.style.animation = 'fwdin .45s var(--ease-out) both';
    $('[data-back]', root).disabled = idx === 0;
    $('[data-next]', root).innerHTML = idx === STEPS.length - 1 ? `Done${icon('check')}` : `Next${icon('arrowR')}`;
    paintStepper();
    await wire(s);
    if (focus) stepEl.querySelector('input,textarea,select')?.focus({ preventScroll: true });
  }

  // Binding: every input writes into the project and saves.
  bind(stepEl, p, (path, v) => {
    if (path === 'category') { ctx.change(); paintStepper(); return; }
    if (/\.tagsText$/.test(path)) { const base = path.replace(/\.tagsText$/, ''); const it = getPath(p, base); delete it.tagsText; it.tags = String(v).split(',').map(t => t.trim()).filter(Boolean); }
    if (path === 'business.name') document.querySelector('[data-title]') && (document.querySelector('[data-title]').textContent = v || p.name);
    ctx.change(); paintStepper();
    if (path === 'business.serviceArea') $$('[data-town]', stepEl).forEach(b => { const on = p.business.serviceArea.includes(b.dataset.town); b.classList.toggle('on', on); b.setAttribute('aria-pressed', on); });
  });

  // Gallery alt text lives on the asset, not the project.
  stepEl.addEventListener('change', e => { const i = e.target.closest('[data-galt]'); if (i) updateAsset(i.dataset.galt, { alt: i.value.trim() }).then(() => ctx.change()); });

  async function wire(s) {
    await wireImageSlots(stepEl, {
      projectId: p.id,
      get: slot => slot === 'logo' ? p.logoAssetId : slot === 'hero' ? p.heroAssetId : getPath(p, `business.${slot}.photoAssetId`),
      set: (slot, id, rerender) => {
        if (slot === 'logo') p.logoAssetId = id; else if (slot === 'hero') p.heroAssetId = id; else setPath(p, `business.${slot}.photoAssetId`, id);
        ctx.change(); if (rerender) show(idx);
      },
      kindOf: slot => slot === 'logo' ? 'logo' : slot === 'hero' ? 'hero' : slot.startsWith('team') ? 'team' : 'photo',
    });
    if (s.id === 'photos') await wireGallery();
  }

  async function wireGallery() {
    for (const el of $$('[data-gid]', stepEl)) {
      const a = await getAsset(el.dataset.gid);
      if (a) { el.querySelector('.img').innerHTML = `<img src="${thumbUrl(a)}" alt="">`; el.querySelector('[data-galt]').value = a.alt || ''; }
    }
    const drop = $('[data-drop]', stepEl);
    const addFiles = async (files) => {
      const imgs = [...files].filter(f => /^image\//.test(f.type)); if (!imgs.length) return;
      let saved = 0, before = 0, after = 0;
      await busy(async () => { for (const f of imgs) { try { const a = await addImage(f, { projectId: p.id, kind: 'gallery' }); p.gallery.push(a.id); saved++; before += a.originalBytes; after += a.bytes; } catch (e) { toast(`${f.name}: ${e.message}`); } } });
      if (saved) { ctx.change(); toast(`${saved} photo${saved > 1 ? 's' : ''} added (${bytes(before)} → ${bytes(after)})`); show(idx); }
    };
    drop.addEventListener('click', async () => addFiles(await pickFiles({ accept: 'image/*', multiple: true })));
    drop.addEventListener('keydown', async e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); addFiles(await pickFiles({ accept: 'image/*', multiple: true })); } });
    drop.addEventListener('dragover', e => { e.preventDefault(); drop.classList.add('over'); });
    drop.addEventListener('dragleave', () => drop.classList.remove('over'));
    drop.addEventListener('drop', e => { e.preventDefault(); drop.classList.remove('over'); addFiles(e.dataTransfer.files); });
  }

  // Clicks: stepper, repeaters, towns, copy hours, AI, gallery actions
  root.addEventListener('click', async (e) => {
    const go = e.target.closest('[data-go]'); if (go) return show(+go.dataset.go, true);
    if (e.target.closest('[data-back]')) return show(idx - 1, true);
    if (e.target.closest('[data-next]')) { if (idx === STEPS.length - 1) { toast('Intake complete. Check the preview, then pick a style.'); return; } return show(idx + 1, true); }
    if (e.target.closest('[data-paste]')) return pasteDialog(p, ctx, () => show(idx));
    if (e.target.closest('[data-import]')) { const [f] = await pickFiles({ accept: '.txt,.md,.json,text/plain,text/markdown,application/json' }); if (f) { await importFileToProject(f, p, ctx, () => show(idx)); } return; }
    const town = e.target.closest('[data-town]');
    if (town) { const t = town.dataset.town, a = p.business.serviceArea, i = a.indexOf(t); if (i >= 0) a.splice(i, 1); else a.push(t); ctx.change(); refill(stepEl, p); town.classList.toggle('on', i < 0); town.setAttribute('aria-pressed', String(i < 0)); return; }
    if (e.target.closest('[data-copy-mon]')) { const m = p.business.hours[0]; for (let d = 1; d <= 4; d++) Object.assign(p.business.hours[d], { open: m.open, close: m.close, closed: m.closed }); ctx.change(); return show(idx); }
    const ai = e.target.closest('[data-ai]'); if (ai) return aiAction(ai.dataset.ai, ai);
    const g = e.target.closest('[data-gact]');
    if (g) {
      const i = +g.dataset.i, id = p.gallery[i];
      if (g.dataset.gact === 'left' && i > 0) [p.gallery[i - 1], p.gallery[i]] = [p.gallery[i], p.gallery[i - 1]];
      if (g.dataset.gact === 'hero') { p.heroAssetId = id; toast('Set as the main photo'); }
      if (g.dataset.gact === 'del') { p.gallery.splice(i, 1); toast('Photo removed', { action: () => { p.gallery.splice(i, 0, id); ctx.change(); show(idx); } }); }
      ctx.change(); return show(idx);
    }
    const lists = {};
    const key = e.target.closest('[data-rep]')?.dataset.rep;
    if (key) {
      const make = { services: () => ({ id: uid(), name: '', description: '', priceCents: null, fromPrice: true }), menu: () => ({ id: uid(), name: '', items: [] }), 'business.team': () => ({ id: uid(), name: '', role: '', bio: '' }), 'business.faqs': () => ({ id: uid(), q: '', a: '' }), 'business.testimonials': () => ({ id: uid(), text: '', author: '', source: '', approved: false }) }[key] || (() => ({ id: uid(), name: '', priceCents: null, description: '', tags: [] }));
      lists[key] = { get: () => { let a = getPath(p, key); if (!a) { setPath(p, key, []); a = getPath(p, key); } return a; }, make };
      const act = handleRepeater(e, lists, { onRemoved: (undo) => toast('Removed', { action: () => { undo(); ctx.change(); show(idx); } }) });
      if (act) { ctx.change(); await show(idx); if (act === 'add') { const items = $$(`[data-rep-list="${key}"] > .rep-item`, stepEl); items[items.length - 1]?.querySelector('input,textarea')?.focus(); } }
    }
  });

  async function aiAction(task, btn) {
    btn.disabled = true;
    try {
      const { text, source } = await busy(runTask(task, p));
      if (task === 'tagline') {
        const opts = text.split('\n').map(s => s.replace(/^[-*\d.)\s"]+|"$/g, '').trim()).filter(Boolean).slice(0, 6);
        let chosen = null;
        await dialog({ title: 'Pick a tagline', body: `<p class="note">${source === 'ai' ? 'Written by Claude.' : 'Templates (no AI key).'} Pick one, then edit it if you like.</p><div class="stack" style="margin-top:12px">${opts.map((o, i) => `<label class="check"><input type="radio" name="tl" value="${i}"${i === 0 ? ' checked' : ''}><span>${esc(o)}</span></label>`).join('')}</div>`,
          buttons: [{ label: 'Cancel', value: null }, { label: 'Use it', cls: 'silver', value: 1, onClick: d => { const r = d.querySelector('input[name=tl]:checked'); chosen = r ? opts[+r.value] : null; } }] });
        if (chosen) { p.business.tagline = chosen; ctx.change(); refill(stepEl, p); }
      }
      if (task === 'about') { const t = await reviewText({ title: 'About text', text, source }); if (t) { p.business.about = t; ctx.change(); refill(stepEl, p); } }
      if (task === 'services') {
        const t = await reviewText({ title: 'Service descriptions', text, source, help: 'One per line as "Service :: description".' });
        if (t) { for (const line of t.split('\n')) { const [n, d] = line.split('::').map(x => x?.trim()); const s = p.services.find(x => x.name.trim().toLowerCase() === (n || '').toLowerCase()); if (s && d) s.description = d; } ctx.change(); show(idx); }
      }
      if (task === 'faqs') {
        const t = await reviewText({ title: 'Suggested FAQs', text, source, rows: 14, help: 'Keep "Q:" and "A:" at the start of lines. Only keep answers that are true for this business.' });
        if (t) { const add = parseFaqs(t).filter(f => !p.business.faqs.some(x => x.q.toLowerCase() === f.q.toLowerCase())); p.business.faqs.push(...add.map(f => ({ id: uid(), ...f }))); ctx.change(); toast(`${add.length} FAQ${add.length === 1 ? '' : 's'} added`); show(idx); }
      }
    } catch (err) { toast(err.message || 'AI request failed', { ms: 7000 }); }
    finally { btn.disabled = false; }
  }

  await show(idx);
}

/** Paste notes → review every proposed field → apply the ones Lane keeps. */
export async function pasteDialog(p, ctx, after) {
  const text = await new Promise(res => {
    let v = '';
    dialog({ title: 'Paste notes', wide: true,
      body: `<p class="dim">Paste anything: your notes, a Facebook "About" section, a flyer's text. Core 43 sorts it into fields and shows you every change before saving.</p><div class="field"><label for="pastebox">Text</label><textarea class="textarea" id="pastebox" rows="12" placeholder="Business name, phone, hours, services and prices..."></textarea></div>`,
      buttons: [{ label: 'Cancel', value: null }, { label: 'Sort it', cls: 'silver', value: 1, onClick: d => { v = d.querySelector('#pastebox').value; } }] }).then(r => res(r ? v : null));
  });
  if (!text?.trim()) return;
  await reviewProposals(p, ctx, sortText(text), after);
}

export async function reviewProposals(p, ctx, props, after) {
  if (!props.length) { toast('Nothing recognizable was found. Try labels like "Phone:" or "Hours:".'); return; }
  const cur = (path) => { const v = getPath(p, path); return Array.isArray(v) ? (v.length ? `${v.length} item(s)` : '') : v === true ? 'Yes' : v === false ? '' : v || ''; };
  const rows = props.map((r, i) => {
    const old = r.path === 'business.hours' ? (p.business.hours.some(h => !h.closed) ? 'current hours' : '') : cur(r.path);
    const isList = ['services', 'business.faqs'].includes(r.path);
    return `<div class="review-row"><input type="checkbox" id="rv${i}" data-rv="${i}" ${!old || isList ? 'checked' : ''} aria-label="Use ${esc(r.label)}">
      <label for="rv${i}" class="label">${esc(r.label)}${isList ? ' (added)' : ''}</label><div class="vals">${old && !isList ? `<div class="old">${esc(String(old))}</div>` : ''}<div class="new">${esc(r.display)}</div></div></div>`;
  }).join('');
  const chosen = [];
  const ok = await dialog({ title: `Found ${props.length} field${props.length === 1 ? '' : 's'}`, wide: true,
    body: `<p class="dim">Ticked fields will be saved. Fields that already have a value start unticked so nothing is overwritten by accident.</p>${rows}`,
    buttons: [{ label: 'Cancel', value: false }, { label: 'Save ticked fields', cls: 'silver', value: true, onClick: d => { d.querySelectorAll('[data-rv]:checked').forEach(c => chosen.push(props[+c.dataset.rv])); } }] });
  if (!ok || !chosen.length) return;
  for (const r of chosen) {
    if (r.path === 'services') { for (const s of r.value) if (!p.services.some(x => x.name.toLowerCase() === s.name.toLowerCase())) p.services.push({ id: uid(), ...s }); }
    else if (r.path === 'business.faqs') { for (const f of r.value) if (!p.business.faqs.some(x => x.q.toLowerCase() === f.q.toLowerCase())) p.business.faqs.push({ id: uid(), ...f }); }
    else if (r.path === 'business.serviceArea') { for (const t of r.value) if (!p.business.serviceArea.includes(t)) p.business.serviceArea.push(t); }
    else setPath(p, r.path, r.value);
  }
  ctx.change(); toast(`${chosen.length} field${chosen.length === 1 ? '' : 's'} saved`); after?.();
}
