// My profile: Lane's own details and AbstractFlowState branding (used on proposals, contracts,
// invoices, reports and pitch decks), signature, payment details, and default packages + prices.
import { mount, setActive } from '../ui/shell.js';
import { $, $$, bind, refill, toast, confirmDlg, textField, areaField, selectField, checkField } from '../ui/dom.js';
import { imageSlotHtml, wireImageSlots, repeaterHtml, handleRepeater } from '../ui/widgets.js';
import { icon } from '../ui/icons.js';
import { esc, money, moneyRange, uid } from '../core/util.js';
import { state } from '../core/store.js';
import { saveProfile, listPackages, savePackage, createPackage, restoreDefaultPackages } from '../core/repo.js';
import { CATEGORIES } from '../core/models.js';
import { go } from '../core/router.js';
import { createSigPad, typedSignature, SIG_FONTS, loadSigFont } from './signature.js';
import { RESEARCH_SOURCE } from './package-defaults.js';
import { packageWarnings } from './package-check.js';

const TABS = [['details', 'Details', 'user'], ['signature', 'Signature', 'sign'], ['payment', 'Payment details', 'key'], ['packages', 'Packages & prices', 'box']];
let pad = null;

export async function profileView({ tab = 'details' }, { dir }) {
  const t = TABS.find(x => x[0] === tab) ? tab : 'details';
  setActive('/profile', 'My profile');
  pad?.destroy(); pad = null;
  const v = mount(`
    <div class="page-head layer"><div><p class="label slash">AbstractFlowState</p><h1>My profile</h1><p>Your details appear on proposals, contracts, invoices, reports and pitch decks. Client websites use the client's own style.</p></div></div>
    <nav class="tabs layer" aria-label="Profile sections">${TABS.map(([id, label, ic]) => `<a href="#/profile/${id}"${id === t ? ' aria-current="page"' : ''}>${icon(ic)}${label}</a>`).join('')}</nav>
    <div class="layer" data-body></div>`, { dir });
  const body = $('[data-body]', v);
  await ({ details, signature, payment, packages })[t](body);
}

// ---------- Details ----------
async function details(body) {
  const p = state.profile;
  body.innerHTML = `<section class="panel"><span class="br"></span><h2>About me</h2><div class="fields" data-form>
    ${textField({ label: 'My name', path: 'name', value: p.name, autocomplete: 'name' })}
    ${textField({ label: 'Business name', path: 'businessName', value: p.businessName })}
    ${textField({ label: 'Phone', path: 'phone', value: p.phone, type: 'tel', inputmode: 'tel', autocomplete: 'tel' })}
    ${textField({ label: 'Email', path: 'email', value: p.email, type: 'email', autocomplete: 'email' })}
    ${textField({ label: 'Website', path: 'website', value: p.website, type: 'url', placeholder: 'abstractflowstate.com' })}
    ${textField({ label: 'Service area', path: 'serviceArea', value: p.serviceArea })}
    ${imageSlotHtml({ slot: 'logo', label: 'My logo (AbstractFlowState)', assetId: p.logoAssetId, help: 'Used on proposals, invoices and pitch decks. Until you add one, the Core 43 grid-and-arc emblem is used.' })}
    </div><p class="help dim" style="margin-top:12px">Saved on this device only. It goes on documents you choose to send.</p></section>`;
  const form = $('[data-form]', body);
  bind(form, p, () => saveProfile());
  await wireImageSlots(form, { projectId: null, get: () => p.logoAssetId, set: (s, id, re) => { p.logoAssetId = id; saveProfile(); if (re) details(body); }, kindOf: () => 'logo' });
}

// ---------- Signature ----------
async function signature(body) {
  const s = state.profile.signature;
  body.innerHTML = `<section class="panel"><span class="br"></span><h2>My signature</h2>
    <p class="dim" style="margin-top:0">Used when you counter-sign contracts. Draw it with your finger or stylus, or type it.</p>
    <div class="seg" role="group" aria-label="Signature type" style="margin-bottom:14px"><button type="button" data-st="drawn" aria-pressed="${s.type === 'drawn'}">${icon('edit')}Draw</button><button type="button" data-st="typed" aria-pressed="${s.type !== 'drawn'}">${icon('sign')}Type</button></div>
    <div data-sigbody></div>
    <div data-saved style="margin-top:16px"></div></section>`;
  const paintSaved = () => { $('[data-saved]', body).innerHTML = s.png ? `<p class="label">Saved signature</p><div style="background:#fff;border:1px solid var(--line);padding:10px;display:inline-block"><img src="${s.png}" alt="Your saved signature" style="max-height:80px"></div>` : '<p class="dim">No signature saved yet.</p>'; };
  const paint = async () => {
    pad?.destroy(); pad = null;
    const box = $('[data-sigbody]', body);
    if (s.type === 'drawn') {
      box.innerHTML = `<canvas class="sigpad" aria-label="Signature drawing area. Draw your signature with a finger, stylus or mouse." role="img"></canvas>
        <div class="row" style="margin-top:10px"><button class="btn" type="button" data-undo>${icon('undo')}Undo stroke</button><button class="btn" type="button" data-clear>${icon('x')}Clear</button><span class="spacer"></span><button class="btn silver" type="button" data-savedraw>${icon('check')}Save signature</button></div>`;
      pad = createSigPad($('canvas', box));
      $('[data-undo]', box).onclick = () => pad.undo();
      $('[data-clear]', box).onclick = () => pad.clear();
      $('[data-savedraw]', box).onclick = () => {
        if (pad.isEmpty()) return toast('Draw your signature first.');
        Object.assign(s, { type: 'drawn', png: pad.toPng(), svg: pad.toSvg() }); saveProfile(); paintSaved(); toast('Signature saved');
      };
    } else {
      await Promise.all(Object.values(SIG_FONTS).map(f => loadSigFont(f).catch(() => null)));
      box.innerHTML = `<div class="fields">${textField({ label: 'Type your full name', path: 'text', value: s.text || state.profile.name, autocomplete: 'name' })}
        ${selectField({ label: 'Style', path: 'font', value: s.font, options: Object.entries(SIG_FONTS).map(([k, f]) => [k, f]) })}</div>
        <div class="sig-typed" data-typed aria-hidden="true" style="margin-top:12px"></div>
        <div class="row end" style="margin-top:10px"><button class="btn silver" type="button" data-savetyped>${icon('check')}Save signature</button></div>`;
      const draft = { text: s.text || state.profile.name || '', font: s.font || 'script1' };
      const show = () => { const t = $('[data-typed]', box); t.textContent = draft.text || ' '; t.style.fontFamily = `"${SIG_FONTS[draft.font]}", cursive`; };
      bind(box, draft, show); show();
      $('[data-savetyped]', box).onclick = async () => {
        if (!draft.text.trim()) return toast('Type your name first.');
        const out = await typedSignature(draft.text.trim(), draft.font);
        Object.assign(s, { type: 'typed', text: draft.text.trim(), font: draft.font, ...out }); saveProfile(); paintSaved(); toast('Signature saved');
      };
    }
  };
  $$('[data-st]', body).forEach(b => b.addEventListener('click', () => {
    $$('[data-st]', body).forEach(x => x.setAttribute('aria-pressed', String(x === b)));
    s.type = b.dataset.st === 'drawn' ? 'drawn' : 'typed'; paint();
  }));
  paintSaved(); await paint();
}

// ---------- Payment details ----------
async function payment(body) {
  const pay = state.profile.payment;
  body.innerHTML = `<section class="panel"><span class="br"></span><h2>How clients pay me</h2>
    <p class="note warn">Never type card numbers or bank passwords here. Online card payments go through Stripe payment links (set up in the billing phase); Core 43 never stores card numbers.</p>
    <div class="fields" data-form style="margin-top:14px">
      ${textField({ label: 'Make payable to', path: 'payToName', value: pay.payToName })}
      ${areaField({ label: 'Mailing address for checks', path: 'mailingAddress', value: pay.mailingAddress, rows: 3 })}
      ${areaField({ label: 'Online payment note', path: 'stripeNote', value: pay.stripeNote, rows: 2 })}
      ${textField({ label: 'Zelle (email or phone you share publicly)', path: 'zelle', value: pay.zelle })}
      ${textField({ label: 'Cash App $cashtag', path: 'cashApp', value: pay.cashApp, placeholder: '$YourTag' })}
      ${areaField({ label: 'Check instructions', path: 'checkInstructions', value: pay.checkInstructions, rows: 2 })}
      ${areaField({ label: 'Payment terms (printed on invoices)', path: 'termsText', value: pay.termsText, rows: 3 })}
    </div></section>`;
  bind($('[data-form]', body), pay, () => saveProfile());
}

// ---------- Packages ----------
async function packages(body) {
  const list = await listPackages({ includeArchived: true });
  const cents = (label, path, val) => `<div class="field"><label for="${path.replace(/\W/g, '')}">${label}</label><input class="input" id="${path.replace(/\W/g, '')}" data-path="${path}" data-type="cents" inputmode="decimal" value="${val == null ? '' : (val / 100).toFixed(val % 100 ? 2 : 0)}"></div>`;
  const paint = () => {
    body.innerHTML = `<div class="row" style="margin-bottom:14px"><p class="dim" style="margin:0;flex:1;min-width:220px">These feed pitch decks, proposals, contracts and invoices. Starting values come from your research (${esc(RESEARCH_SOURCE)}).</p>
      <button class="btn" type="button" data-restore>${icon('restore')}Restore research defaults</button><button class="btn silver" type="button" data-add>${icon('plus')}New package</button></div>
      <div class="stack">${list.map((k, i) => {
        const w = packageWarnings(k);
        return `<section class="panel${k.archived ? ' off' : ''}" data-pk="${i}"><span class="br"></span>
        <header><h2>${esc(k.name || 'Untitled')}${k.archived ? ' (archived)' : ''}</h2><div class="actions"><span class="label">${moneyRange(k.setupMinCents, k.setupMaxCents)} setup · ${moneyRange(k.monthlyMinCents, k.monthlyMaxCents)}/mo</span>
          <button class="btn sm icon" type="button" data-move="up" data-i="${i}" aria-label="Move ${esc(k.name || 'package')} up"${i === 0 ? ' disabled' : ''}>${icon('up')}</button>
          <button class="btn sm icon" type="button" data-move="down" data-i="${i}" aria-label="Move ${esc(k.name || 'package')} down"${i === list.length - 1 ? ' disabled' : ''}>${icon('down')}</button>
          <button class="btn sm" type="button" data-arch="${i}">${k.archived ? 'Unarchive' : 'Archive'}</button></div></header>
        ${w.length ? `<div class="note warn" style="margin-bottom:12px">${w.map(esc).join('<br>')}</div>` : ''}
        <details${i === 0 ? ' open' : ''}><summary class="label" style="cursor:pointer;padding:6px 0">Edit</summary><div class="fields" style="margin-top:10px">
          ${textField({ label: 'Package name', path: 'name', value: k.name })}
          ${textField({ label: 'Term (months)', path: 'termMonths', value: k.termMonths ?? '', inputmode: 'numeric' })}
          ${cents('Setup low ($)', 'setupMinCents', k.setupMinCents)}${cents('Setup high ($)', 'setupMaxCents', k.setupMaxCents)}${cents('Setup default ($)', 'setupDefaultCents', k.setupDefaultCents)}
          ${cents('Monthly low ($)', 'monthlyMinCents', k.monthlyMinCents)}${cents('Monthly high ($)', 'monthlyMaxCents', k.monthlyMaxCents)}${cents('Monthly default ($)', 'monthlyDefaultCents', k.monthlyDefaultCents)}
          <div class="field full"><span class="lbl">Best for</span><div class="chips">${CATEGORIES.map(c => `<button type="button" class="pill${k.categories?.includes(c.id) ? ' on' : ''}" data-cat="${c.id}" aria-pressed="${!!k.categories?.includes(c.id)}">${esc(c.label)}</button>`).join('')}</div></div>
          <div class="field full"><label for="inc${i}">What's included (one per line)</label><textarea class="textarea" id="inc${i}" rows="6" data-type="list" data-path="included">${esc((k.included || []).join('\n'))}</textarea></div>
          <div class="field full"><label for="ninc${i}">Not included (one per line)</label><textarea class="textarea" id="ninc${i}" rows="3" data-type="list" data-path="notIncluded">${esc((k.notIncluded || []).join('\n'))}</textarea></div>
          ${areaField({ label: 'Why it pays for itself (used in pitches)', path: 'why', value: k.why || '', rows: 2 })}
          <div class="full"><p class="lbl">Add-ons</p>${repeaterHtml({ key: 'addOns', items: k.addOns || [], itemLabel: (a, j) => a.name || `Add-on ${j + 1}`, addLabel: 'Add an add-on',
            fieldsHtml: (a, j, pre) => `${textField({ label: 'Name', path: `${pre}.name`, value: a.name })}${cents('Setup ($)', `${pre}.setupCents`, a.setupCents)}${cents('Monthly ($)', `${pre}.monthlyCents`, a.monthlyCents)}` })}</div>
        </div></details></section>`;
      }).join('')}</div>`;
    $$('[data-pk]', body).forEach(sec => {
      const k = list[+sec.dataset.pk];
      bind(sec, k, (path, val) => {
        if (path === 'termMonths') k.termMonths = val === '' ? null : Math.max(0, parseInt(val, 10) || 0);
        k.addOns ||= []; savePackage(k);
        const w = packageWarnings(k); const h = sec.querySelector('header .label'); if (h) h.textContent = `${moneyRange(k.setupMinCents, k.setupMaxCents)} setup · ${moneyRange(k.monthlyMinCents, k.monthlyMaxCents)}/mo`;
        let box = sec.querySelector('.note.warn'); if (w.length) { if (!box) { box = document.createElement('div'); box.className = 'note warn'; box.style.marginBottom = '12px'; sec.querySelector('details').before(box); } box.innerHTML = w.map(esc).join('<br>'); } else box?.remove();
      });
    });
  };
  paint();
  body.addEventListener('click', async (e) => {
    const sec = e.target.closest('[data-pk]'); const k = sec ? list[+sec.dataset.pk] : null;
    const cat = e.target.closest('[data-cat]');
    if (cat && k) { k.categories ||= []; const i = k.categories.indexOf(cat.dataset.cat); if (i >= 0) k.categories.splice(i, 1); else k.categories.push(cat.dataset.cat); cat.classList.toggle('on', i < 0); cat.setAttribute('aria-pressed', String(i < 0)); savePackage(k); return; }
    // Reorder: pitch decks, proposals and the package picker list packages in this order.
    const mv = e.target.closest('[data-move]');
    if (mv) {
      const i = +mv.dataset.i, j = mv.dataset.move === 'up' ? i - 1 : i + 1; if (j < 0 || j >= list.length) return;
      [list[i], list[j]] = [list[j], list[i]];
      list.forEach((x, n) => { if (x.order !== n) { x.order = n; savePackage(x); } });
      paint();
      const again = $(`[data-move="${mv.dataset.move}"][data-i="${j}"]`, body);
      (again && !again.disabled ? again : $(`[data-move="${mv.dataset.move === 'up' ? 'down' : 'up'}"][data-i="${j}"]`, body))?.focus();
      return;
    }
    const arch = e.target.closest('[data-arch]'); if (arch) { const x = list[+arch.dataset.arch]; x.archived = !x.archived; savePackage(x); paint(); return; }
    if (k && e.target.closest('[data-rep]')) {
      k.addOns ||= [];
      const act = handleRepeater(e, { addOns: { get: () => k.addOns, make: () => ({ id: uid(), name: '', setupCents: null, monthlyCents: null }) } },
        { onRemoved: undo => toast('Add-on removed', { action: () => { undo(); savePackage(k); paint(); } }) });
      if (act) { savePackage(k); paint(); }
      return;
    }
    if (e.target.closest('[data-add]')) { const n = await createPackage(); list.push(n); paint(); toast('Package added'); return; }
    if (e.target.closest('[data-restore]') && await confirmDlg('Restore research defaults', 'Put the 4 research packages back to their original names, prices and wording? Packages you added stay as they are.', 'Restore')) {
      await restoreDefaultPackages(); toast('Research defaults restored'); go('/profile/packages', { replace: true });
    }
  });
}
