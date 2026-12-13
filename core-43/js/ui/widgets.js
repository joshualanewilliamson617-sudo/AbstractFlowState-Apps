// Reusable editor widgets: list repeaters, image pickers, AI review box.
import { esc, bytes } from '../core/util.js';
import { icon } from './icons.js';
import { dialog, pickFiles, toast } from './dom.js';
import { addImage, getAsset, thumbUrl, updateAsset } from '../core/assets.js';
import { busy } from '../core/store.js';

/**
 * Repeater HTML. Each item renders fieldsHtml(item, i, prefix) where prefix is the data-path
 * prefix ("services.2"). Buttons carry data-rep-act and data-rep for the click handler.
 */
export function repeaterHtml({ key, items, itemLabel, addLabel, fieldsHtml, empty = '' }) {
  return `<div class="repeater" data-rep-list="${key}">${items.length ? items.map((it, i) => { const nm = esc(itemLabel(it, i)); return `<div class="rep-item">
      <div class="rep-head"><span class="label">${esc(itemLabel(it, i))}</span>
        <button class="btn sm icon" type="button" data-rep="${key}" data-rep-act="up" data-i="${i}" aria-label="Move ${nm} up"${i === 0 ? ' disabled' : ''}>${icon('up')}</button>
        <button class="btn sm icon" type="button" data-rep="${key}" data-rep-act="down" data-i="${i}" aria-label="Move ${nm} down"${i === items.length - 1 ? ' disabled' : ''}>${icon('down')}</button>
        <button class="btn sm icon" type="button" data-rep="${key}" data-rep-act="del" data-i="${i}" aria-label="Remove ${nm}">${icon('trash')}</button></div>
      <div class="fields">${fieldsHtml(it, i, `${key}.${i}`)}</div></div>`; }).join('') : (empty ? `<p class="dim">${empty}</p>` : '')}
    <button class="btn" type="button" data-rep="${key}" data-rep-act="add">${icon('plus')}${esc(addLabel)}</button></div>`;
}

/**
 * Handle repeater clicks inside root. lists: { key: { get: () => array, make: () => newItem } }.
 * Returns true when something changed (caller saves + re-renders). onRemoved gets undo info.
 */
export function handleRepeater(e, lists, { onRemoved } = {}) {
  const b = e.target.closest('[data-rep-act]'); if (!b) return false;
  const L = lists[b.dataset.rep]; if (!L) return false;
  const arr = L.get(), i = +b.dataset.i, act = b.dataset.repAct;
  if (act === 'add') arr.push(L.make());
  if (act === 'up' && i > 0) [arr[i - 1], arr[i]] = [arr[i], arr[i - 1]];
  if (act === 'down' && i < arr.length - 1) [arr[i + 1], arr[i]] = [arr[i], arr[i + 1]];
  if (act === 'del') { const [gone] = arr.splice(i, 1); onRemoved?.(() => { arr.splice(i, 0, gone); }); }
  return act;
}

/** Image slot: shows the current image, lets Lane upload/replace/remove and set alt text. */
export function imageSlotHtml({ slot, label, assetId, help = '' }) {
  return `<div class="field full" data-img-slot="${slot}"><span class="lbl">${esc(label)}</span>
    <div class="row" style="align-items:flex-start">
      <div class="tile" style="width:180px"><div class="img" data-img-thumb>${assetId ? '' : `<div style="display:grid;place-items:center;height:100%;color:var(--text-dim)">${icon('image')}</div>`}</div>
        <div class="acts"><button type="button" data-img-act="pick" aria-label="${assetId ? 'Replace' : 'Upload'} ${esc(label)}">${assetId ? 'Replace' : 'Upload'}</button>${assetId ? `<button type="button" data-img-act="remove" aria-label="Remove ${esc(label)}">Remove</button>` : ''}</div></div>
      <div class="stack" style="flex:1;min-width:200px">${assetId ? `<div class="field"><label for="alt-${slot}">Alt text (describes the image for screen readers and Google)</label><input class="input" id="alt-${slot}" data-img-alt maxlength="140" placeholder="e.g. Technician repairing an outdoor AC unit"></div><p class="help" data-img-meta></p>` : ''}${help ? `<p class="help">${help}</p>` : ''}</div>
    </div></div>`;
}

/** Wire every image slot in root. get(slot) -> assetId, set(slot, id|null). */
export async function wireImageSlots(root, { projectId, get, set, kindOf = () => 'photo' }) {
  for (const el of root.querySelectorAll('[data-img-slot]')) {
    const slot = el.dataset.imgSlot, id = get(slot);
    if (id) {
      const a = await getAsset(id);
      if (a) {
        el.querySelector('[data-img-thumb]').innerHTML = `<img src="${thumbUrl(a)}" alt="">`;
        const alt = el.querySelector('[data-img-alt]'); if (alt) { alt.value = a.alt || ''; alt.addEventListener('change', () => updateAsset(id, { alt: alt.value.trim() }).then(() => set(slot, id))); }
        const meta = el.querySelector('[data-img-meta]'); if (meta) meta.textContent = `${a.width}×${a.height} · ${bytes(a.bytes)}${a.originalBytes > a.bytes ? ` (was ${bytes(a.originalBytes)})` : ''}`;
      }
    }
    el.addEventListener('click', async (e) => {
      const b = e.target.closest('[data-img-act]'); if (!b) return;
      if (b.dataset.imgAct === 'remove') return set(slot, null, true);
      const [file] = await pickFiles({ accept: 'image/*' }); if (!file) return;
      try { const a = await busy(addImage(file, { projectId, kind: kindOf(slot) })); toast(`Image saved: ${bytes(a.originalBytes)} → ${bytes(a.bytes)}`); set(slot, a.id, true); }
      catch (err) { toast(err.message); }
    });
  }
}

/** Review box for generated text: edit, then Accept or Discard. Never overwrites silently. */
export async function reviewText({ title, text, source, rows = 8, help = '' }) {
  let out = text;
  const tag = source === 'ai' ? 'Written by Claude. Check every fact before using it.' : 'Template (no AI key needed). Edit it to fit the business.';
  const ok = await dialog({
    title, wide: true,
    body: `<p class="note">${esc(tag)}</p>${help ? `<p class="help dim">${help}</p>` : ''}<div class="field" style="margin-top:12px"><label for="rvw">Text</label><textarea class="textarea" id="rvw" rows="${rows}">${esc(text)}</textarea></div>`,
    buttons: [{ label: 'Discard', value: false }, { label: 'Use this', value: true, cls: 'silver', onClick: d => { out = d.querySelector('#rvw').value; } }],
  });
  return ok ? out.trim() : null;
}
