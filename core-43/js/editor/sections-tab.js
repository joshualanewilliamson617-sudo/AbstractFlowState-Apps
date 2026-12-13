// Sections tab (Phase 1 level): the page's sections in order. Show/hide, pick a layout variation,
// move up/down, add a section, remove with undo, jump the preview to it, and copy its HTML.
// Phase 3 adds drag-to-reorder, inline text editing, undo/redo history and per-section styles.
import { $, $$, toast, dialog, copyText } from '../ui/dom.js';
import { icon } from '../ui/icons.js';
import { esc, uid } from '../core/util.js';
import { BLOCKS, BLOCK_TYPES } from '../templates/blocks.js';
import { buildSection } from '../render/build.js';

export async function sectionsTab(root, ctx) {
  const p = ctx.project;
  const page = p.pages[0];
  const paint = () => {
    const list = page.sections;
    root.innerHTML = `
      <div class="row" style="margin-bottom:12px"><p class="dim" style="margin:0;flex:1;min-width:200px">Sections run top to bottom. Empty sections hide themselves on the live site until you add their info.</p>
        <button class="btn sm silver" type="button" data-add>${icon('plus')}Add section</button></div>
      <ol class="sec-list" role="list">${list.map((s, i) => {
        const B = Object.hasOwn(BLOCKS, s.type) ? BLOCKS[s.type] : null; if (!B) return '';
        const vars = Object.entries(B.variants || {});
        return `<li class="sec-row${s.hidden ? ' off' : ''}" data-i="${i}">
          <div class="sec-main"><span class="label">${String(i + 1).padStart(2, '0')}</span><b>${esc(B.label)}</b>${B.chrome ? '<span class="pill">Always on</span>' : ''}</div>
          <div class="sec-ctl">
            ${vars.length > 1 ? `<label class="sr-only" for="v-${s.id}">Layout for ${esc(B.label)}</label><select class="select sm" id="v-${s.id}" data-var="${i}">${vars.map(([k, l]) => `<option value="${k}"${k === s.variant ? ' selected' : ''}>${esc(l)}</option>`).join('')}</select>` : `<span class="label">${esc(vars[0]?.[1] || '')}</span>`}
            <label class="switch" for="h-${s.id}"><input type="checkbox" role="switch" id="h-${s.id}" data-vis="${i}"${s.hidden ? '' : ' checked'}><span class="sr-only">Show ${esc(B.label)}</span></label>
            <button class="btn sm icon" type="button" data-act="up" data-i="${i}" aria-label="Move ${esc(B.label)} up"${i === 0 ? ' disabled' : ''}>${icon('up')}</button>
            <button class="btn sm icon" type="button" data-act="down" data-i="${i}" aria-label="Move ${esc(B.label)} down"${i === list.length - 1 ? ' disabled' : ''}>${icon('down')}</button>
            <button class="btn sm icon" type="button" data-act="view" data-i="${i}" aria-label="Show ${esc(B.label)} in preview">${icon('eye')}</button>
            <button class="btn sm icon" type="button" data-act="copy" data-i="${i}" aria-label="Copy ${esc(B.label)} HTML">${icon('code')}</button>
            <button class="btn sm icon" type="button" data-act="del" data-i="${i}" aria-label="Remove ${esc(B.label)}">${icon('trash')}</button>
          </div></li>`;
      }).join('')}</ol>`;
  };
  paint();

  root.addEventListener('change', (e) => {
    const v = e.target.closest('[data-var]'), h = e.target.closest('[data-vis]');
    if (v) { page.sections[+v.dataset.var].variant = v.value; ctx.change(); }
    if (h) { const s = page.sections[+h.dataset.vis]; s.hidden = !h.checked; h.closest('.sec-row').classList.toggle('off', s.hidden); ctx.change(); }
  });
  root.addEventListener('click', async (e) => {
    if (e.target.closest('[data-add]')) return addSection();
    const b = e.target.closest('[data-act]'); if (!b) return;
    const i = +b.dataset.i, list = page.sections, s = list[i];
    switch (b.dataset.act) {
      case 'up': if (i > 0) { [list[i - 1], list[i]] = [list[i], list[i - 1]]; ctx.change(); paint(); refocus('up', i - 1); } break;
      case 'down': if (i < list.length - 1) { [list[i + 1], list[i]] = [list[i], list[i + 1]]; ctx.change(); paint(); refocus('down', i + 1); } break;
      case 'view': ctx.preview.scrollTo(`[data-sec="${s.id}"]`); $('.ws')?.dataset.show === 'edit' && innerWidth < 1250 && $('[data-show="preview"]')?.click(); break;
      case 'copy': { const html = await buildSection(p, s.id); toast(await copyText(html) ? 'Section HTML copied' : 'Copy failed. Your browser blocked the clipboard.'); break; }
      case 'del': { const [gone] = list.splice(i, 1); ctx.change(); paint(); toast(`${BLOCKS[gone.type]?.label || 'Section'} removed`, { action: () => { list.splice(i, 0, gone); ctx.change(); paint(); } }); break; }
    }
  });

  // Keep keyboard focus on the moved section's button (or its twin when that one is now disabled).
  function refocus(act, i) {
    const a = $(`[data-act="${act}"][data-i="${i}"]`, root), b = $(`[data-act="${act === 'up' ? 'down' : 'up'}"][data-i="${i}"]`, root);
    (a && !a.disabled ? a : b)?.focus();
  }

  async function addSection() {
    let type = null;
    await dialog({ title: 'Add a section', wide: true,
      body: `<div class="cards">${BLOCK_TYPES.map(t => `<button type="button" class="card" data-pick="${t}"><h3>${esc(BLOCKS[t].label)}</h3><p class="label" style="margin:0">${Object.values(BLOCKS[t].variants).map(esc).join(' · ')}</p></button>`).join('')}</div>`,
      buttons: [{ label: 'Cancel', value: null }],
      onOpen: (d, close) => d.addEventListener('click', e => { const c = e.target.closest('[data-pick]'); if (c) { type = c.dataset.pick; close(1); } }) });
    if (!type) return;
    const list = page.sections;
    // Insert above the footer so it lands where you'd expect.
    const footer = list.findIndex(s => s.type === 'footer');
    const at = footer >= 0 ? footer : list.length;
    list.splice(at, 0, { id: uid(), type, variant: Object.keys(BLOCKS[type].variants)[0], hidden: false, data: {}, style: {} });
    ctx.change(); paint(); toast(`${BLOCKS[type].label} added`);
    $(`.sec-row[data-i="${at}"]`, root)?.scrollIntoView({ block: 'center', behavior: 'smooth' });
  }
}
