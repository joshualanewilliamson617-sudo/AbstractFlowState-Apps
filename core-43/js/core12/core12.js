// Core 12 (Glyphora): Lane's font and symbol maker inside Core 43. Draw his own letters and the
// symbols of his own language system on a measured grid, save a real font file (.ttf), use it on
// the websites Core 43 builds, see it in 3D, and send lettering to Core 17 for merch.
// Screens: #/core12 (font sets) and #/core12/<id> (Font view, Glyph editor, Type test, 3D, Font info).
import { mount, setActive } from '../ui/shell.js';
import { $, $$, dialog, toast, confirmDlg, promptDlg, pickFiles } from '../ui/dom.js';
import { icon } from '../ui/icons.js';
import { esc, ago, debounce } from '../core/util.js';
import { go } from '../core/router.js';
import { queueSave, flush } from '../core/store.js';
import { saveFile, saveFileOrZip } from '../core/host.js';
import { buildTTF, ttfDataUrl } from './ttf.js';
import {
  listFonts, getFont, saveFont, deleteFont, newFont, addGlyph, nextSymbolCp, cpHex, charLabel, hasInk,
  cleanFont, uniqueName, familyName, cleanName, PUA_START, PUA_END,
} from './store12.js';
import { drawGlyphFit, drawText, measureText, textImage } from './draw.js';
import { textMesh, stlBytes, renderSolid } from './solid.js';
import { mountEditor } from './editor.js';
import { sendToPrint } from '../core17/handoff.js';

const fileBase = f => (cleanName(f.name) || 'font').replace(/\s+/g, '-');
const isSym = cp => cp >= PUA_START && cp <= PUA_END;
const dpr = () => Math.min(3, devicePixelRatio || 1);
const ink = () => (document.documentElement.dataset.mode === 'light' ? '#000' : '#fff');

// ---------- #/core12: the list of font sets ----------
export async function core12ListView(_, { dir }) {
  setActive('/core12', 'Core 12 · Glyphora');
  const v = mount(`
    <div class="page-head layer"><div><p class="label slash">Editor tool · Core 12</p><h1>Glyphora</h1>
      <p>Draw your own letters and symbols on a measured grid. Each font set saves as a real font file you can use on the websites you build here.</p></div>
      <div class="actions"><button class="btn" type="button" data-import>${icon('upload')}Open font set file</button><button class="btn silver" type="button" data-new>${icon('plus')}New font set</button></div></div>
    <div class="c12-list" data-list></div>`, { dir, wide: true });
  async function paint() {
    const fonts = await listFonts();
    const box = $('[data-list]', v);
    if (!fonts.length) { box.innerHTML = `<div class="empty panel"><span class="br"></span><p>No font sets yet. Start one and Core 12 sets out A to Z, a to z, 0 to 9 and marks for you to draw.</p><button class="btn silver" type="button" data-new2>${icon('plus')}New font set</button></div>`; return; }
    box.innerHTML = `<div class="cards">${fonts.map(f => {
      const drawn = Object.values(f.glyphs).filter(hasInk).length;
      return `<div class="card c12-card"><button class="c12-sample" type="button" data-open="${esc(f.id)}" aria-label="Open ${esc(f.name)}"><canvas data-sample="${esc(f.id)}" width="600" height="160"></canvas></button>
        <div class="k">${drawn} of ${f.order.length} drawn${f.useInSites ? ' · in style kits' : ''}</div><h3>${esc(f.name)}</h3><p>Edited ${esc(ago(f.updatedAt))}</p>
        <div class="foot"><button class="btn sm silver" type="button" data-open="${esc(f.id)}">${icon('edit')}Open</button>
          <button class="btn sm" type="button" data-ttf="${esc(f.id)}"${drawn ? '' : ' disabled'}>${icon('download')}.ttf</button>
          <button class="btn sm icon" type="button" data-dup="${esc(f.id)}" aria-label="Duplicate ${esc(f.name)}">${icon('copy')}</button>
          <button class="btn sm icon" type="button" data-del="${esc(f.id)}" aria-label="Delete ${esc(f.name)}">${icon('trash')}</button></div></div>`;
    }).join('')}</div>`;
    for (const f of fonts) {
      const c = $(`[data-sample="${CSS.escape(f.id)}"]`, v); if (!c) continue;
      const ctx = c.getContext('2d'); ctx.clearRect(0, 0, c.width, c.height);
      const sample = sampleText(f);
      const wU = Math.max(1, measureText(f, sample)), size = Math.min(120, (c.width - 20) / wU * f.em);
      drawText(ctx, f, sample, { x: 10, y: (c.height - size * (f.ascent + f.descent) / f.em) / 2, size, color: ink() });
    }
  }
  v.addEventListener('click', async (e) => {
    const b = e.target.closest('button'); if (!b) return;
    if (b.matches('[data-new],[data-new2]')) return newFontSet();
    if (b.matches('[data-import]')) return importFontSet();
    if (b.dataset.open) return go('/core12/' + b.dataset.open);
    const id = b.dataset.ttf || b.dataset.dup || b.dataset.del; if (!id) return;
    const f = await getFont(id); if (!f) return;
    if (b.dataset.ttf) return saveTtf(f);
    if (b.dataset.dup) { const c = cleanFont(JSON.parse(JSON.stringify(f))); c.name = await uniqueName(f.name + ' copy'); await saveFont(c); toast(`Made ${c.name}.`); return paint(); }
    if (b.dataset.del && await confirmDlg('Delete font set?', `${f.name} and its ${f.order.length} characters will be deleted from this device. Save a font set file first if you may want it back.`, 'Delete', true)) { await deleteFont(f); toast(`${f.name} deleted.`); paint(); }
  });
  await paint();
}
function sampleText(f) {
  const drawn = f.order.map(k => f.glyphs[k]).filter(g => hasInk(g) && g.cp !== 32);
  if (!drawn.length) return 'Aa';
  return drawn.slice(0, 14).map(g => String.fromCodePoint(g.cp)).join('');
}
async function newFontSet() {
  const name = await promptDlg('New font set', 'Font name (letters, numbers and spaces)', 'My font');
  if (name == null) return;
  const f = newFont(await uniqueName(name));
  await saveFont(f);
  go('/core12/' + f.id);
}
async function importFontSet() {
  const [file] = await pickFiles({ accept: '.json,application/json' }); if (!file) return;
  try {
    if (file.size > 40e6) throw new Error('That file is too large to be a font set.');
    const f = cleanFont(JSON.parse(await file.text()));
    f.name = await uniqueName(f.name);
    await saveFont(f); toast(`Opened ${f.name}.`); go('/core12/' + f.id);
  } catch (e) { toast(e.message?.startsWith('This') || e.message?.startsWith('That') ? e.message : 'That file could not be read as a font set.'); }
}
async function saveTtf(f) {
  try { const bytes = buildTTF(f); await saveFileOrZip(fileBase(f) + '.ttf', new Blob([bytes], { type: 'font/ttf' }), 'font/ttf'); }
  catch (e) { toast('The font file could not be made: ' + e.message); }
}

// ---------- #/core12/<id>: one font set ----------
const TABS = [['font', 'Font view', 'squares'], ['glyph', 'Glyph editor', 'pen'], ['type', 'Type test', 'type'], ['solid', '3D', 'box'], ['info', 'Font info', 'gear']];

export async function core12FontView({ id }, { dir, query }) {
  const font = await getFont(id);
  if (!font) { toast('That font set is not on this device.'); go('/core12', { replace: true }); return; }
  setActive('/core12', font.name);
  let tab = TABS.some(t => t[0] === query?.tab) ? query.tab : 'font';
  let curKey = font.order.find(k => hasInk(font.glyphs[k])) || font.order[0];
  let filter = 'all';
  const v = mount(`
    <div class="page-head layer c12-head"><div><p class="label slash"><a href="#/core12">Glyphora</a> · Core 12</p><h1 data-fname>${esc(font.name)}</h1></div>
      <div class="actions"><button class="btn" type="button" data-savejson>${icon('file')}Save font set file</button><button class="btn silver" type="button" data-savettf>${icon('download')}Save .ttf</button></div></div>
    <div class="tabs" role="tablist" aria-label="Font set">${TABS.map(([k, label, ic]) => `<button type="button" role="tab" data-tab="${k}" aria-selected="${k === tab}">${icon(ic)}${label}</button>`).join('')}</div>
    <div data-pane="font" hidden></div>
    <div data-pane="glyph" hidden><div class="c12-edwrap"><div class="c12-edhost" data-edhost></div><aside class="c12-side" data-side></aside></div></div>
    <div data-pane="type" hidden></div>
    <div data-pane="solid" hidden></div>
    <div data-pane="info" hidden></div>`, { dir, wide: true });

  const save = () => queueSave('core12:' + font.id, () => saveFont(font));
  let editor = null;
  const keys = () => visibleKeys();

  function showTab(t) {
    if (tab === 'glyph' && t !== 'glyph') editor?.finishPen();
    tab = t;
    $$('[data-tab]', v).forEach(b => b.setAttribute('aria-selected', String(b.dataset.tab === t)));
    $$('[data-pane]', v).forEach(p => { p.hidden = p.dataset.pane !== t; });
    if (t === 'font') paintFontView();
    if (t === 'glyph') openEditor();
    if (t === 'type') paintType();
    if (t === 'solid') paintSolid();
    if (t === 'info') paintInfo();
  }

  // ----- Font view: every character in a grid, the way FontForge lays them out -----
  function visibleKeys() {
    return font.order.filter(k => {
      const g = font.glyphs[k]; if (!g) return false;
      if (filter === 'drawn') return hasInk(g); if (filter === 'empty') return !hasInk(g); if (filter === 'symbols') return isSym(g.cp);
      return true;
    });
  }
  function paintFontView() {
    const p = $('[data-pane="font"]', v), ks = visibleKeys(), g = font.glyphs[curKey];
    const drawn = font.order.filter(k => hasInk(font.glyphs[k])).length;
    p.innerHTML = `
      <div class="c12-fvbar">
        <div class="seg" role="group" aria-label="Show">${[['all', 'All'], ['drawn', 'Drawn'], ['empty', 'Empty'], ['symbols', 'Symbols']].map(([k, l]) => `<button type="button" data-filter="${k}" aria-pressed="${filter === k}">${l}</button>`).join('')}</div>
        <span class="dim">${drawn} of ${font.order.length} drawn</span><span class="spacer"></span>
        <button class="btn sm" type="button" data-addchar>${icon('plus')}Add character</button>
        <button class="btn sm silver" type="button" data-addsym>${icon('spark')}Add symbol</button>
      </div>
      <div class="c12-sel" aria-live="polite">${g ? `<b>${esc(charLabel(g.cp))}</b> <span class="dim">U+${cpHex(g.cp)}${g.name ? ' · ' + esc(g.name) : ''} · width ${g.adv} · ${hasInk(g) ? 'drawn' : 'empty'}</span>
        <span class="spacer"></span><button class="btn sm silver" type="button" data-edit>${icon('edit')}Edit</button>
        ${isSym(g.cp) ? `<button class="btn sm" type="button" data-rename>Rename</button>` : ''}<button class="btn sm icon" type="button" data-remove aria-label="Remove this character from the set">${icon('trash')}</button>` : ''}</div>
      <div class="c12-fv" role="listbox" aria-label="Characters">${ks.map(k => { const q = font.glyphs[k]; return `<button type="button" role="option" class="c12-cell${k === curKey ? ' on' : ''}" data-key="${k}" aria-selected="${k === curKey}" aria-label="${esc(charLabel(q.cp))}${q.name ? ' ' + esc(q.name) : ''}${hasInk(q) ? '' : ', empty'}">
        <span class="c12-cl">${isSym(q.cp) ? esc(q.name || 'symbol') : esc(charLabel(q.cp))}</span><canvas data-cell="${k}"></canvas></button>`; }).join('')}
        ${ks.length ? '' : '<p class="dim">Nothing here yet.</p>'}</div>`;
    const c = ink();
    $$('[data-cell]', p).forEach(cv => {
      const r = 64, d = dpr(); cv.width = r * d; cv.height = r * d; cv.style.width = cv.style.height = r + 'px';
      const ctx = cv.getContext('2d'); ctx.setTransform(d, 0, 0, d, 0, 0);
      drawGlyphFit(ctx, font.glyphs[cv.dataset.cell], font, r, r, { color: c });
    });
  }
  v.addEventListener('click', async (e) => {
    const tb = e.target.closest('[data-tab]'); if (tb) return showTab(tb.dataset.tab);
    if (e.target.closest('[data-savettf]')) return saveTtf(font);
    if (e.target.closest('[data-savejson]')) return saveFile(fileBase(font) + '.core12.json', JSON.stringify({ app: 'core12', format: 1, savedAt: new Date().toISOString(), font }, null, 1), 'application/json');
    if (tab !== 'font') return;
    const fb = e.target.closest('[data-filter]'); if (fb) { filter = fb.dataset.filter; return paintFontView(); }
    const cell = e.target.closest('[data-key]');
    if (cell) { if (cell.dataset.key === curKey) { showTab('glyph'); return; } curKey = cell.dataset.key; return paintFontView(); }
    if (e.target.closest('[data-edit]')) return showTab('glyph');
    if (e.target.closest('[data-addchar]')) {
      const s = await promptDlg('Add a character', 'Type the character to add (one letter, number or mark)', '');
      if (!s) return;
      const cp = [...s][0].codePointAt(0);
      if (cp > 0xffff) return toast('That character is outside the range a font file here can hold. Use Add symbol for your own marks.');
      if (cp < 32 || (cp >= 0x7f && cp < 0xa0)) return toast('That isn\'t a character that can be drawn.');
      const had = !!font.glyphs[cpHex(cp)]; addGlyph(font, cp); curKey = cpHex(cp); save();
      toast(had ? 'That character is already in the set. It is picked now.' : `Added ${charLabel(cp)}.`); return paintFontView();
    }
    if (e.target.closest('[data-addsym]')) {
      const cp = nextSymbolCp(font); if (cp == null) return toast('This font set has no room left for symbols.');
      const name = await promptDlg('Add a symbol', 'Name for your symbol (what it means in your language)', '');
      if (name == null) return;
      addGlyph(font, cp, { name: name.replace(/[<>]/g, '').slice(0, 40) }); curKey = cpHex(cp); save(); filter = filter === 'empty' || filter === 'symbols' ? filter : 'all';
      paintFontView(); showTab('glyph'); return;
    }
    if (e.target.closest('[data-rename]')) {
      const g = font.glyphs[curKey]; const name = await promptDlg('Rename symbol', 'Symbol name', g.name || '');
      if (name == null) return; g.name = name.replace(/[<>]/g, '').slice(0, 40); save(); return paintFontView();
    }
    if (e.target.closest('[data-remove]')) {
      const g = font.glyphs[curKey]; if (!g) return;
      if (hasInk(g) && !await confirmDlg('Remove character?', `${charLabel(g.cp)}${g.name ? ' (' + g.name + ')' : ''} and what you drew for it will be removed from this font set.`, 'Remove', true)) return;
      const i = font.order.indexOf(curKey); delete font.glyphs[curKey]; font.order.splice(i, 1);
      curKey = font.order[Math.min(i, font.order.length - 1)]; save(); return paintFontView();
    }
  });

  // ----- Glyph editor + side panels (grid and guides, trace image) -----
  function openEditor() {
    if (!font.order.length) { toast('Add a character first.'); return showTab('font'); }
    if (!font.glyphs[curKey]) curKey = font.order[0];
    if (!editor) {
      editor = mountEditor($('[data-edhost]', v), {
        font, keys, setKey: (k) => { curKey = k; editor.show(k); paintSide(); },
        changed: () => { save(); paintSideGuides(); },
      });
    }
    editor.show(curKey); paintSide();
    requestAnimationFrame(() => editor.resize());
  }
  function paintSide() {
    const g = font.glyphs[curKey]; if (!g) return;
    const s = $('[data-side]', v);
    s.innerHTML = `
      <section class="panel"><span class="br"></span><h2>Grid and guides</h2>
        <div class="c12-fields">
          <label class="c12-num">Grid size <input class="input" type="number" min="2" max="1000" value="${font.grid.size}" data-gs></label>
          <label class="check"><input type="checkbox" data-gshow${font.grid.show ? ' checked' : ''}><span>Show grid</span></label>
          <label class="check"><input type="checkbox" data-gsnap${font.grid.snap ? ' checked' : ''}><span>Snap to grid and guides</span></label>
        </div>
        <div class="row"><button class="btn sm" type="button" data-addguide="x">${icon('plus')}Column</button><button class="btn sm" type="button" data-addguide="y">${icon('plus')}Row</button></div>
        <div data-guides></div>
        <p class="dim small">Guides are shared by every character in this font set. Measure lines: x-height ${font.xHeight}, cap height ${font.capHeight}, ascender ${font.ascent}, descender ${font.descent} (change them in Font info).</p>
      </section>
      <section class="panel"><span class="br"></span><h2>Trace image (Back layer)</h2>
        ${g.back ? `<img class="c12-backthumb" src="${g.back}" alt="Trace image for this character">
          <label class="c12-num">See-through <input type="range" min="5" max="100" value="${Math.round((g.backOpacity ?? 0.35) * 100)}" data-bop aria-label="Trace image strength"></label>
          <label class="c12-num">Size <input type="range" min="10" max="400" value="${g.backBox ? Math.round(g.backBox.h / (font.ascent + font.descent) * 100) : 100}" data-bsize aria-label="Trace image size"></label>
          <div class="row"><button class="btn sm" type="button" data-bload>${icon('image')}Replace</button><button class="btn sm" type="button" data-bdel>${icon('trash')}Remove</button></div>
          <p class="dim small">Use "Move trace image" under the select tool to drag it into place.</p>`
        : `<p class="dim small">Put a sketch or a photo of your hand-drawn letter behind this character and trace over it.</p><button class="btn sm" type="button" data-bload>${icon('image')}Add trace image</button>`}
      </section>`;
    paintSideGuides();
  }
  function paintSideGuides() {
    const box = $('[data-guides]', v); if (!box) return;
    box.innerHTML = font.guides.length ? `<ul class="c12-guides">${font.guides.map(q => `<li><span class="pill">${q.axis === 'x' ? 'Column' : 'Row'}</span>
      <input class="input" type="text" maxlength="30" value="${esc(q.label)}" data-gname="${esc(q.id)}" aria-label="Guide name">
      <input class="input" type="number" value="${q.pos}" data-gpos="${esc(q.id)}" aria-label="Guide position">
      <button class="btn sm icon" type="button" data-gdel="${esc(q.id)}" aria-label="Remove guide">${icon('x')}</button></li>`).join('')}</ul>` : '<p class="dim small">No measurement columns or rows yet.</p>';
  }
  const side = () => $('[data-side]', v);
  v.addEventListener('change', async (e) => {
    if (!side()?.contains(e.target)) return;
    const t = e.target, g = font.glyphs[curKey];
    if (t.matches('[data-gs]')) { const n = Math.round(Number(t.value)); if (n >= 2 && n <= 1000) { font.grid.size = n; save(); editor.redraw(); } else t.value = font.grid.size; }
    else if (t.matches('[data-gshow]')) { font.grid.show = t.checked; save(); editor.redraw(); }
    else if (t.matches('[data-gsnap]')) { font.grid.snap = t.checked; save(); }
    else if (t.dataset.gname) { const q = font.guides.find(x => x.id === t.dataset.gname); if (q) { q.label = t.value.replace(/[<>]/g, '').slice(0, 30); save(); editor.redraw(); } }
    else if (t.dataset.gpos) { const q = font.guides.find(x => x.id === t.dataset.gpos); const n = Math.round(Number(t.value)); if (q && Number.isFinite(n) && Math.abs(n) <= 20000) { q.pos = n; save(); editor.redraw(); } }
    else if (t.matches('[data-bop]') && g) { g.backOpacity = Number(t.value) / 100; save(); editor.redraw(); }
  });
  v.addEventListener('input', (e) => {
    const t = e.target, g = font.glyphs[curKey]; if (!side()?.contains(t) || !g) return;
    if (t.matches('[data-bop]')) { g.backOpacity = Number(t.value) / 100; editor.redraw(); }
    if (t.matches('[data-bsize]') && g.backBox) {
      const b = g.backBox, h = Math.round((font.ascent + font.descent) * Number(t.value) / 100), w = Math.round(b.w * h / b.h);
      b.x = Math.round(b.x + (b.w - w) / 2); b.y = Math.round(b.y + (b.h - h) / 2); b.w = w; b.h = h; editor.redraw(); saveSoon();
    }
  });
  const saveSoon = debounce(save, 300);
  v.addEventListener('click', async (e) => {
    if (!side()?.contains(e.target)) return;
    const g = font.glyphs[curKey]; if (!g) return;
    const ag = e.target.closest('[data-addguide]');
    if (ag) { const axis = ag.dataset.addguide, n = font.guides.filter(q => q.axis === axis).length + 1; font.guides.push({ id: 'g' + Date.now().toString(36) + n, axis, pos: axis === 'x' ? Math.round(g.adv / 2) : Math.round(font.xHeight / 2), label: axis === 'x' ? `Column ${n}` : `Row ${n}` }); save(); paintSideGuides(); editor.redraw(); return; }
    const gd = e.target.closest('[data-gdel]'); if (gd) { font.guides = font.guides.filter(q => q.id !== gd.dataset.gdel); save(); paintSideGuides(); editor.redraw(); return; }
    if (e.target.closest('[data-bdel]')) { g.back = null; g.backBox = null; save(); paintSide(); editor.redraw(); return; }
    if (e.target.closest('[data-bload]')) {
      const [file] = await pickFiles({ accept: 'image/*' }); if (!file) return;
      try {
        const url = await shrinkImage(file, 1200);
        const im = await loadImg(url);
        g.back = url; g.backOpacity = g.backOpacity ?? 0.35;
        const h = font.ascent + font.descent, w = Math.round(h * im.naturalWidth / im.naturalHeight);
        g.backBox = { x: Math.round(g.adv / 2 - w / 2), y: -font.descent, w, h };
        save(); paintSide(); editor.redraw();
      } catch { toast('That picture could not be opened.'); }
    }
  });

  // ----- Type test -----
  let typeText = '';
  function paintType() {
    const p = $('[data-pane="type"]', v);
    const syms = font.order.map(k => font.glyphs[k]).filter(g => isSym(g.cp) && hasInk(g));
    if (!typeText) typeText = defaultTypeText();
    p.innerHTML = `<div class="grid">
      <section class="panel s4"><span class="br"></span><h2>Text</h2>
        <div class="field"><label for="c12tt">Type here</label><textarea class="textarea" id="c12tt" rows="4" data-tt>${esc(typeText)}</textarea></div>
        ${syms.length ? `<div class="field"><span class="lbl">Your symbols</span><div class="c12-symbar">${syms.map(g => `<button class="btn sm c12-symbtn" type="button" data-sym="${g.cp}" title="${esc(g.name || 'symbol')}" aria-label="Insert ${esc(g.name || 'symbol')}"><canvas data-symcv="${cpHex(g.cp)}"></canvas></button>`).join('')}</div></div>` : ''}
        <label class="c12-num">Size <input type="range" min="16" max="240" value="72" data-tsize aria-label="Text size"></label>
        <div class="field"><span class="lbl">Send to Core 17 in</span><div class="seg" role="group" aria-label="Lettering color"><button type="button" data-tcol="#000000" aria-pressed="true">Black</button><button type="button" data-tcol="#FFFFFF" aria-pressed="false">White</button></div></div>
        <div class="row"><button class="btn silver" type="button" data-tsend>${icon('shirt')}Send to Core 17</button><button class="btn" type="button" data-tpng>${icon('image')}Save PNG</button></div>
        <p class="dim small" data-tcheck>Checking the font file in this browser…</p>
      </section>
      <section class="panel s8"><span class="br"></span><h2>Preview</h2><div class="c12-typebox"><canvas data-tcv></canvas></div>
        <p class="dim small">Characters you haven't drawn yet show as blank space.</p></section></div>`;
    $$('[data-symcv]', p).forEach(cv => { const d = dpr(); cv.width = 28 * d; cv.height = 28 * d; cv.style.width = cv.style.height = '28px'; const c = cv.getContext('2d'); c.setTransform(d, 0, 0, d, 0, 0); drawGlyphFit(c, font.glyphs[cv.dataset.symcv], font, 28, 28, { color: ink() }); });
    drawTypePreview(); checkFontFile();
  }
  let tcol = '#000000';
  function drawTypePreview() {
    const p = $('[data-pane="type"]', v), cv = $('[data-tcv]', p); if (!cv) return;
    const size = Number($('[data-tsize]', p).value), d = dpr(), box = cv.parentElement.clientWidth || 600;
    const lines = typeText.split('\n'), wU = Math.max(...lines.map(l => measureText(font, l)), 1);
    const s = size / font.em, lh = (font.ascent + font.descent) * s * 1.2;
    const W = Math.max(box, Math.ceil(wU * s) + 24), H = Math.ceil(lines.length * lh + 24);
    cv.width = W * d; cv.height = H * d; cv.style.width = W + 'px'; cv.style.height = H + 'px';
    const c = cv.getContext('2d'); c.setTransform(d, 0, 0, d, 0, 0); c.clearRect(0, 0, W, H);
    drawText(c, font, typeText, { x: 12, y: 12, size, color: ink() });
  }
  async function checkFontFile() {
    const el = $('[data-tcheck]', v); if (!el) return;
    if (!Object.values(font.glyphs).some(hasInk)) { el.textContent = 'Draw a character and the font file check runs here.'; return; }
    try {
      const ff = new FontFace('core12check' + Date.now(), `url(${ttfDataUrl(buildTTF(font))})`);
      await ff.load();
      el.textContent = 'Font file check: this browser opened your .ttf without a problem.';
    } catch (e) { el.textContent = 'Font file check: this browser could not open the .ttf (' + (e.message || 'unknown reason') + ').'; }
  }
  function defaultTypeText() {
    const drawn = font.order.map(k => font.glyphs[k]).filter(g => hasInk(g) && g.cp !== 32);
    return drawn.length ? drawn.slice(0, 26).map(g => String.fromCodePoint(g.cp)).join('') : font.name;
  }
  v.addEventListener('input', (e) => {
    if (tab !== 'type') return;
    if (e.target.matches('[data-tt]')) { typeText = e.target.value; drawTypePreview(); }
    if (e.target.matches('[data-tsize]')) drawTypePreview();
  });
  v.addEventListener('click', async (e) => {
    if (tab !== 'type') return;
    const sb = e.target.closest('[data-sym]');
    if (sb) { const ta = $('[data-tt]', v), ch = String.fromCodePoint(Number(sb.dataset.sym)), a = ta.selectionStart ?? ta.value.length, b = ta.selectionEnd ?? a; ta.value = ta.value.slice(0, a) + ch + ta.value.slice(b); typeText = ta.value; ta.focus(); ta.selectionStart = ta.selectionEnd = a + ch.length; drawTypePreview(); return; }
    const cb = e.target.closest('[data-tcol]'); if (cb) { tcol = cb.dataset.tcol; $$('[data-tcol]', v).forEach(x => x.setAttribute('aria-pressed', String(x === cb))); return; }
    if (e.target.closest('[data-tsend]') || e.target.closest('[data-tpng]')) {
      if (!typeText.trim()) return toast('Type something first.');
      const blob = await textImage(font, typeText, { color: tcol, px: 4000 });
      if (!blob) return toast('The picture could not be made.');
      if (e.target.closest('[data-tpng]')) return saveFile(`${fileBase(font)}-lettering.png`, blob, 'image/png');
      sendToPrint(blob, `${font.name} lettering`); go('/core17');
    }
  });

  // ----- 3D -----
  let solid = { text: '', depth: 160, rot: { x: -0.35, y: 0.55 }, zoom: 1, mm: 50, mesh: null };
  function paintSolid() {
    const p = $('[data-pane="solid"]', v);
    if (!solid.text) solid.text = defaultTypeText().slice(0, 6);
    p.innerHTML = `<div class="grid">
      <section class="panel s4"><span class="br"></span><h2>3D letters</h2>
        <div class="field"><label for="c12st">Letters</label><input class="input" id="c12st" maxlength="40" value="${esc(solid.text)}" data-st></div>
        <label class="c12-num">Depth <input type="range" min="20" max="800" step="10" value="${solid.depth}" data-sdepth aria-label="How far the letters stick out"> <span data-sdv>${solid.depth}</span></label>
        <label class="c12-num">Zoom <input type="range" min="40" max="300" value="${Math.round(solid.zoom * 100)}" data-szoom aria-label="Zoom"></label>
        <label class="c12-num">Letter size for 3D printing (mm per em) <input class="input" type="number" min="5" max="500" value="${solid.mm}" data-smm></label>
        <div class="row"><button class="btn silver" type="button" data-sstl>${icon('download')}Save STL</button><button class="btn" type="button" data-spng>${icon('image')}Save PNG</button><button class="btn" type="button" data-ssend>${icon('shirt')}Send to Core 17</button></div>
        <p class="dim small" data-sinfo></p>
      </section>
      <section class="panel s8"><span class="br"></span><h2>View</h2><div class="c12-solidbox"><canvas data-scv aria-label="3D view. Drag to turn it."></canvas></div><p class="dim small">Drag to turn. The STL file opens in 3D printing and modelling apps.</p></section></div>`;
    rebuildMesh(); drawSolid();
    const cv = $('[data-scv]', p); let drag = null;
    cv.addEventListener('pointerdown', e => { cv.setPointerCapture?.(e.pointerId); drag = { x: e.clientX, y: e.clientY, r: { ...solid.rot } }; });
    cv.addEventListener('pointermove', e => { if (!drag) return; solid.rot.y = drag.r.y + (e.clientX - drag.x) * 0.01; solid.rot.x = Math.max(-1.55, Math.min(1.55, drag.r.x + (e.clientY - drag.y) * 0.01)); drawSolid(); });
    const end = () => { drag = null; }; cv.addEventListener('pointerup', end); cv.addEventListener('pointercancel', end);
  }
  function rebuildMesh() {
    solid.mesh = textMesh(font, solid.text, solid.depth);
    const i = $('[data-sinfo]', v); if (!i) return;
    i.textContent = solid.mesh.tris.length ? `${solid.mesh.tris.length.toLocaleString()} triangles · about ${Math.round(solid.mesh.box.w * solid.mm / font.em)} × ${Math.round(solid.mesh.box.h * solid.mm / font.em)} × ${Math.round(solid.depth * solid.mm / font.em)} mm` : 'Type letters you have drawn to see them in 3D.';
  }
  function drawSolid(target) {
    const cv = target || $('[data-scv]', v); if (!cv) return;
    if (!target) { const d = dpr(), w = cv.parentElement.clientWidth || 600, h = Math.round(Math.min(560, Math.max(280, w * 0.62))); cv.width = w * d; cv.height = h * d; cv.style.width = w + 'px'; cv.style.height = h + 'px'; const c = cv.getContext('2d'); c.setTransform(d, 0, 0, d, 0, 0); renderSolid(c, w, h, solid.mesh, solid.rot, { zoom: solid.zoom, face: document.documentElement.dataset.mode === 'light' ? [120, 126, 134] : [215, 219, 224] }); return; }
    renderSolid(target.getContext('2d'), target.width, target.height, solid.mesh, solid.rot, { zoom: solid.zoom });
  }
  v.addEventListener('input', (e) => {
    if (tab !== 'solid') return;
    const t = e.target;
    if (t.matches('[data-st]')) { solid.text = t.value; rebuildMesh(); drawSolid(); }
    if (t.matches('[data-sdepth]')) { solid.depth = Number(t.value); $('[data-sdv]', v).textContent = solid.depth; rebuildMesh(); drawSolid(); }
    if (t.matches('[data-szoom]')) { solid.zoom = Number(t.value) / 100; drawSolid(); }
    if (t.matches('[data-smm]')) { const n = Number(t.value); if (n >= 5 && n <= 500) { solid.mm = n; rebuildMesh(); } }
  });
  v.addEventListener('click', async (e) => {
    if (tab !== 'solid') return;
    if (!solid.mesh?.tris.length && e.target.closest('[data-sstl],[data-spng],[data-ssend]')) return toast('Type letters you have drawn first.');
    if (e.target.closest('[data-sstl]')) return saveFileOrZip(`${fileBase(font)}-3d.stl`, new Blob([stlBytes(solid.mesh.tris, solid.mm, font.em)], { type: 'model/stl' }), 'model/stl');
    if (e.target.closest('[data-spng]') || e.target.closest('[data-ssend]')) {
      const c = document.createElement('canvas'); c.width = 3000; c.height = 3000; drawSolid(c);
      const blob = await new Promise(r => c.toBlob(r, 'image/png'));
      if (e.target.closest('[data-spng]')) return saveFile(`${fileBase(font)}-3d.png`, blob, 'image/png');
      sendToPrint(blob, `${font.name} 3D`); go('/core17');
    }
  });

  // ----- Font info -----
  function paintInfo() {
    const p = $('[data-pane="info"]', v);
    const num = (k, label, help = '') => `<div class="field"><label for="c12i${k}">${label}</label><input class="input" id="c12i${k}" type="number" min="0" max="16384" value="${font[k]}" data-inum="${k}">${help ? `<p class="help">${help}</p>` : ''}</div>`;
    const txt = (k, label, max) => `<div class="field"><label for="c12i${k}">${label}</label><input class="input" id="c12i${k}" maxlength="${max}" value="${esc(font[k] ?? '')}" data-itxt="${k}"></div>`;
    p.innerHTML = `<div class="grid">
      <section class="panel s6"><span class="br"></span><h2>Names</h2><div class="fields">
        ${txt('name', 'Font name', 40)}${txt('designer', 'Designer', 80)}
        <div class="field"><label for="c12iver">Version</label><input class="input" id="c12iver" type="number" min="0.001" max="999" step="0.001" value="${font.version}" data-iver></div>
        ${txt('copyright', 'Copyright', 200)}${txt('license', 'License', 300)}</div>
        <p class="dim small">On websites and in Style kits this font shows as "${esc(familyName(font))}".</p></section>
      <section class="panel s6"><span class="br"></span><h2>Measure lines</h2><div class="fields">
        <div class="field"><span class="lbl">Em size</span><p style="margin:10px 0 0">${font.em} units</p></div>
        ${num('ascent', 'Ascender', 'Top of tall letters like b, d, h.')}${num('descent', 'Descender', 'How far letters like g, p, y go below the baseline.')}
        ${num('xHeight', 'x-height', 'Top of small letters like x.')}${num('capHeight', 'Cap height', 'Top of capital letters.')}</div></section>
      <section class="panel s6"><span class="br"></span><h2>Use</h2>
        <label class="switch"><input type="checkbox" role="switch" data-isites${font.useInSites ? ' checked' : ''}><span>Use this font on Core 43 websites (it shows in Style kits under Heading font and Body font)</span></label></section>
      <section class="panel s6"><span class="br"></span><h2>Files</h2><div class="row">
        <button class="btn silver" type="button" data-savettf>${icon('download')}Save .ttf</button>
        <button class="btn" type="button" data-savejson>${icon('file')}Save font set file</button>
        <button class="btn" type="button" data-idup>${icon('copy')}Duplicate as a starting point</button>
        <button class="btn danger" type="button" data-idel>Delete font set</button></div>
        <p class="dim small">The font set file (.core12.json) keeps everything, trace images included, so you can open it on another device. The .ttf is the font itself.</p></section></div>`;
  }
  v.addEventListener('change', async (e) => {
    if (tab !== 'info') return;
    const t = e.target;
    if (t.dataset.itxt) {
      const k = t.dataset.itxt;
      if (k === 'name') { const n = await uniqueName(t.value, font.id); font.name = n; t.value = n; $('[data-fname]', v).textContent = n; setActive('/core12', n); paintInfo(); }
      else font[k] = t.value.replace(/[<>]/g, '').slice(0, Number(t.maxLength) || 200);
      save();
    }
    if (t.dataset.inum) { const n = Math.round(Number(t.value)); if (Number.isFinite(n) && n >= 0 && n <= 16384) { font[t.dataset.inum] = n; save(); } else t.value = font[t.dataset.inum]; }
    if (t.matches('[data-iver]')) { const n = Number(t.value); if (n > 0 && n < 1000) { font.version = n; save(); } else t.value = font.version; }
    if (t.matches('[data-isites]')) { font.useInSites = t.checked; save(); toast(t.checked ? 'This font will show in Style kits.' : 'This font is off for websites. Kits already using it fall back to the next font.'); }
  });
  v.addEventListener('click', async (e) => {
    if (tab !== 'info') return;
    if (e.target.closest('[data-idup]')) { await flush(); const c = cleanFont(JSON.parse(JSON.stringify(font))); c.name = await uniqueName(font.name + ' copy'); await saveFont(c); toast(`Made ${c.name}.`); go('/core12/' + c.id); return; }
    if (e.target.closest('[data-idel]') && await confirmDlg('Delete font set?', `${font.name} and its ${font.order.length} characters will be deleted from this device.`, 'Delete', true)) { editor?.destroy(); await deleteFont(font); toast(`${font.name} deleted.`); go('/core12'); }
  });

  // Leaving this screen: stop listening for keys and finish anything half drawn.
  addEventListener('hashchange', function leave() { if (!v.isConnected || !location.hash.startsWith('#/core12/' + font.id)) { editor?.finishPen(); editor?.destroy(); removeEventListener('hashchange', leave); } });
  showTab(tab);
}

// ---------- pictures ----------
function loadImg(src) { return new Promise((res, rej) => { const im = new Image(); im.onload = () => res(im); im.onerror = rej; im.src = src; }); }
async function shrinkImage(file, max) {
  const url = URL.createObjectURL(file);
  try {
    const im = await loadImg(url);
    const k = Math.min(1, max / Math.max(im.naturalWidth, im.naturalHeight));
    const c = document.createElement('canvas'); c.width = Math.max(1, Math.round(im.naturalWidth * k)); c.height = Math.max(1, Math.round(im.naturalHeight * k));
    const ctx = c.getContext('2d'); ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, c.width, c.height); ctx.drawImage(im, 0, 0, c.width, c.height);
    return c.toDataURL('image/jpeg', 0.85);
  } finally { URL.revokeObjectURL(url); }
}
