// Core 17 (Print Press): Lane's print-ready design system for merch, inside Core 43.
// Three parts, one screen (#/core17):
//   One design   - Core 83's Merch print, moved here: one image sized for every product (shirts,
//                  mugs, hats, stickers, keychains, paper, banners, screens), with mockups and a
//                  pitch pack for a business.
//   Batch        - Print Prep: many designs at once, placed on a print canvas and checked for
//                  sharpness, saved one by one or as a ZIP.
//   Defect Bloom - Lane's linework flower maker, as a design source for the merch.
// Designs come from an upload, the open project's pictures, Core 83's Gallery (when Core 43 is
// open inside Core 83) and Core 12 (lettering and 3D pictures sent with "Send to Core 17").
import { mount, setActive } from '../ui/shell.js';
import { $, $$, toast, pickFiles, copyText } from '../ui/dom.js';
import { icon } from '../ui/icons.js';
import { esc } from '../core/util.js';
import { kvGet, kvSet } from '../core/db.js';
import { saveFile } from '../core/host.js';
import { getProject } from '../core/repo.js';
import { projectAssets, thumbUrl } from '../core/assets.js';
import { safeId } from '../core/sanitize.js';
import { zipBlob } from '../export/zip.js';
import { takeDesign } from './handoff.js';
import * as PR from './products.js';
import { paintMock, FACE, isDark } from './mock.js';
import { buildBloom, cleanBloom, ACCENTS, RESOLVE_NAMES } from './bloom.js';

const CFG_KEY = 'core17Cfg', BLOOM_KEY = 'core17Bloom';
const IMG_ACCEPT = 'image/png,image/jpeg,image/webp,image/gif';

// Core 83 shares a few of its own things with Core 43 when Core 43 is open inside it.
function bridge() {
  try { const b = window.parent !== window ? window.parent.c83Bridge : null; return b && typeof b.listImages === 'function' ? b : null; }
  catch { return null; }
}

// ---------- One design: state kept while the app is open ----------
const S = { cfg: null, ready: null, src: null, srcName: '', galId: '', prev: null, full: null, fullKey: '', bgMask: null, maskKey: '', view: 'mock', busy: false, place: {}, drag: null, keyColor: null, raf: 0, areaPx: null };
let V = null;              // the view on screen
let viewAbort = null;      // ends the listeners of the last view
let tab = 'one';

function ready() {
  if (!S.ready) S.ready = (async () => {
    let s = null, b = null;
    try { s = await kvGet(CFG_KEY, null); } catch { /* first visit */ }
    // first time here: carry over the settings Lane used in Core 83's old Merch print tab
    if (!s) { try { s = await bridge()?.oldSettings?.(); } catch { s = null; } }
    try { b = await kvGet(BLOOM_KEY, null); } catch { /* first visit */ }
    S.cfg = PR.cleanCfg(s); BL.state = cleanBloom(b);
  })();
  return S.ready;
}
let cfgT; function saveCfg() { clearTimeout(cfgT); cfgT = setTimeout(() => kvSet(CFG_KEY, S.cfg).catch(() => {}), 400); }
const product = id => PR.product(id || S.cfg.product, S.cfg);
const place = id => S.place[id || S.cfg.product] || (S.place[id || S.cfg.product] = { scale: 1, ox: 0, oy: 0, rot: 0 });
const q = sel => (V ? $(sel, V) : null);
const canvas = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; };

// ---------- Clean-up ----------
function keyColor() { const m = S.cfg.bgMode; return m === 'black' ? [0, 0, 0] : m === 'white' ? [255, 255, 255] : m === 'pick' ? (S.keyColor || [255, 255, 255]) : null; }
function edgeMask(img, key, tol) {
  const k = Math.min(1, 900 / Math.max(img.width, img.height)), w = Math.max(1, Math.round(img.width * k)), h = Math.max(1, Math.round(img.height * k));
  const c = canvas(w, h), x = c.getContext('2d', { willReadFrequently: true }); x.drawImage(img, 0, 0, w, h);
  const m = PR.edgeFill(x.getImageData(0, 0, w, h).data, w, h, key, tol); c.width = c.height = 0; return m;
}
// draw the source at a size, lift the background, trim the empty edges; returns a canvas
function processDesign(maxSide) {
  const img = S.src, k = Math.min(1, maxSide / Math.max(img.width, img.height));
  const w = Math.max(1, Math.round(img.width * k)), h = Math.max(1, Math.round(img.height * k));
  const c = canvas(w, h), x = c.getContext('2d', { willReadFrequently: true });
  x.imageSmoothingQuality = 'high'; x.drawImage(img, 0, 0, w, h);
  const key = keyColor();
  if (key) {
    const id = x.getImageData(0, 0, w, h);
    let weight = null;
    if (S.cfg.edges) { const mk = `${key}|${S.cfg.tol}`; if (S.maskKey !== mk) { S.bgMask = edgeMask(img, key, S.cfg.tol); S.maskKey = mk; } weight = PR.maskWeight(S.bgMask, w, h); }
    PR.colorToAlpha(id.data, key, S.cfg.tol, weight); x.putImageData(id, 0, 0);
  }
  // trim to what's visible, so "fit" means the design and not its empty margin
  const b = PR.visibleBox(x.getImageData(0, 0, w, h).data, w, h);
  if (!b || (b.x0 === 0 && b.y0 === 0 && b.x1 === w - 1 && b.y1 === h - 1)) return c;
  const t = canvas(b.x1 - b.x0 + 1, b.y1 - b.y0 + 1); t.getContext('2d').drawImage(c, b.x0, b.y0, t.width, t.height, 0, 0, t.width, t.height);
  c.width = c.height = 0; return t;
}
const cfgKey = () => `${S.srcName}|${S.galId}|${S.cfg.bgMode}|${S.cfg.tol}|${S.cfg.edges}|${S.keyColor}`;
function refreshPrev() { if (!S.src) return; if (S.prev) S.prev.width = S.prev.height = 0; S.prev = processDesign(1400); S.full = null; S.fullKey = ''; }
const bigScreen = () => matchMedia('(min-width:760px)').matches;
async function fullDesign() {
  const k = cfgKey(); if (S.full && S.fullKey === k) return S.full;
  await new Promise(r => setTimeout(r, 30));
  S.full = processDesign(bigScreen() ? 6000 : 4200); S.fullKey = k; return S.full;
}

// ---------- The print file ----------
function drawDesign(x, P, W, H, design, opts) {
  const L = PR.layout(P, W, H, design, place(P.id), S.cfg.margin);
  if (P.sticker && S.cfg.border) {
    // die-cut white border: the design's outline, spread out and filled white
    const r = S.cfg.borderIn * P.dpi * (W / P.pxW), pad = Math.ceil(r) + 2;
    const t = canvas(Math.ceil(Math.hypot(L.dw, L.dh)) + pad * 2, 1); t.height = t.width;
    const tx = t.getContext('2d'); tx.translate(t.width / 2, t.height / 2); tx.rotate(L.rot * Math.PI / 180); tx.drawImage(design, -L.dw / 2, -L.dh / 2, L.dw, L.dh);
    tx.setTransform(1, 0, 0, 1, 0, 0); tx.globalCompositeOperation = 'source-in'; tx.fillStyle = '#ffffff'; tx.fillRect(0, 0, t.width, t.height);
    const n = opts?.full ? 36 : 18;
    for (let i = 0; i < n; i++) { const a = i / n * Math.PI * 2; x.drawImage(t, L.cx - t.width / 2 + Math.cos(a) * r, L.cy - t.height / 2 + Math.sin(a) * r); }
    x.drawImage(t, L.cx - t.width / 2, L.cy - t.height / 2);
    t.width = t.height = 0;
  }
  x.save(); x.translate(L.cx, L.cy); x.rotate(L.rot * Math.PI / 180); x.imageSmoothingEnabled = true; x.imageSmoothingQuality = 'high'; x.drawImage(design, -L.dw / 2, -L.dh / 2, L.dw, L.dh); x.restore();
  return L;
}
function renderPrint(P, design, W, H, opts) {
  const c = canvas(W, H), x = c.getContext('2d');
  if (!x) throw new Error('canvas');
  const bg = S.cfg.fileBg;
  if (bg !== 'transparent') { x.fillStyle = bg === 'black' ? '#000' : bg === 'white' ? '#fff' : S.cfg.fileColor; x.fillRect(0, 0, W, H); }
  if (design) drawDesign(x, P, W, H, design, opts);
  return c;
}
const paintProduct = (cv, size, P) => paintMock(cv, size, P, { color: S.cfg.color, transparentFile: S.cfg.fileBg === 'transparent', renderPrint: (pw, ph) => renderPrint(P, S.prev, pw, ph, {}) });

// ---------- Drawing the preview ----------
function draw() {
  const cv = q('[data-cv]'); if (!cv) return; const box = q('[data-stage]');
  const P = product(), cssW = Math.max(220, Math.min(760, (box.clientWidth || 600) - 2)), dpr = Math.min(2, devicePixelRatio || 1);
  S.areaPx = null;
  if (S.view === 'mock') {
    const Z = Math.round(cssW * dpr); cv.style.width = cssW + 'px'; cv.style.height = cssW + 'px';
    const { a, col } = paintProduct(cv, Z, P), x = cv.getContext('2d');
    if (!S.src) { x.fillStyle = isDark(col) ? '#d8d8d8' : '#3a3a3a'; x.font = `${Math.round(Z / 32)}px system-ui,sans-serif`; x.textAlign = 'center'; x.fillText('Pick an image to see it here', Z / 2, a.y + a.h / 2); }
    S.areaPx = { w: a.w / dpr / a.crop, h: a.h / dpr };
  } else {
    const ar = P.pxW / P.pxH, maxH = Math.min(innerHeight * .66, 760);
    let w = cssW, h = w / ar; if (h > maxH) { h = maxH; w = h * ar; }
    cv.width = Math.round(w * dpr); cv.height = Math.round(h * dpr); cv.style.width = Math.round(w) + 'px'; cv.style.height = Math.round(h) + 'px';
    const x = cv.getContext('2d'), pc = renderPrint(P, S.prev, cv.width, cv.height, {});
    x.clearRect(0, 0, cv.width, cv.height); x.drawImage(pc, 0, 0); pc.width = pc.height = 0;
    // guides: the trim line (when there's bleed) and the safe area
    const m = (P.margin ?? S.cfg.margin) / 100, bl = P.bleedPx * cv.width / P.pxW, iw = cv.width - 2 * bl, ih = cv.height - 2 * bl;
    x.save(); x.setLineDash([6 * dpr, 5 * dpr]); x.lineWidth = dpr; x.strokeStyle = 'rgba(128,128,128,.9)';
    if (P.mock === 'button') { x.beginPath(); x.arc(cv.width / 2, cv.height / 2, cv.width * FACE, 0, Math.PI * 2); x.stroke(); }
    else x.strokeRect(bl + iw * m, bl + ih * m, iw * (1 - 2 * m), ih * (1 - 2 * m));
    if (bl) { x.setLineDash([]); x.strokeStyle = 'rgba(210,60,60,.9)'; x.strokeRect(bl, bl, iw, ih); }
    x.restore();
    S.areaPx = { w: cv.width / dpr, h: cv.height / dpr };
  }
  quality();
}
const redraw = () => { cancelAnimationFrame(S.raf); S.raf = requestAnimationFrame(draw); };
function quality() {
  const el = q('[data-q]'); if (!el) return; const P = product();
  const tip = [P.tip, P.lowered ? `This product is large, so the file is made at ${P.dpi} DPI to stay within what a phone or browser can build.` : ''].filter(Boolean).join(' ');
  el.classList.remove('warn');
  if (!S.src || !S.prev) { el.innerHTML = `<b>${esc(P.name)}</b> · ${esc(P.size)}${tip ? `<br><span>${esc(tip)}</span>` : ''}`; return; }
  // pixels of the design that land on the print, against what the print needs
  const big = Math.max(S.src.width, S.src.height), cap = bigScreen() ? 6000 : 4200;
  const srcW = S.prev.width * Math.min(1, cap / big) / Math.min(1, 1400 / big);   // design width in the full-size file
  const L = PR.layout(P, P.pxW, P.pxH, S.prev, place(P.id), S.cfg.margin);
  const eff = Math.round(P.dpi * srcW / Math.max(1, L.dw));
  const inches = P.digital ? '' : ` · design prints ${(L.dw / P.dpi).toFixed(1)} × ${(L.dh / P.dpi).toFixed(1)} in`;
  const { st, cls } = PR.qualityLine(P, eff);
  el.classList.toggle('warn', cls !== 'ok');
  el.innerHTML = `<b>${esc(P.name)}</b> · ${esc(P.size)}${inches}<br><span class="c17-st ${cls}">${esc(st)}</span>${tip ? `<br><span>${esc(tip)}</span>` : ''}`;
}

// ---------- Files ----------
async function pngBlob(c, dpi) {
  const blob = await new Promise(res => c.toBlob(res, 'image/png'));
  if (!blob) throw new Error('too_big');
  if (!dpi) return blob;
  return new Blob([PR.pngWithDpi(new Uint8Array(await blob.arrayBuffer()), dpi)], { type: 'image/png' });
}
const base = () => PR.safeName([PR.slug(S.cfg.biz), PR.slug(S.srcName) || 'design'].filter(Boolean).join('_'));
async function printFile(P) {
  const design = await fullDesign();
  let W = P.pxW, H = P.pxH, dpi = P.dpi, c;
  try { c = renderPrint(P, design, W, H, { full: true }); return { blob: await pngBlob(c, P.digital ? 72 : dpi), W, H, dpi }; }
  catch {
    // the device ran out of room for a canvas this big: try half the resolution once
    if (c) { c.width = c.height = 0; } W = Math.round(W / 2); H = Math.round(H / 2); dpi = Math.round(dpi / 2);
    c = renderPrint(P, design, W, H, { full: true }); return { blob: await pngBlob(c, dpi), W, H, dpi, halved: true };
  } finally { if (c) { c.width = c.height = 0; } }
}
async function mockBlob(P) {
  const cv = document.createElement('canvas'); paintProduct(cv, 1600, P);
  const blob = await new Promise(res => cv.toBlob(res, 'image/png')); cv.width = cv.height = 0;
  if (!blob) throw new Error('mock'); return blob;
}
function busy(on, msg) { S.busy = on; const m = q('[data-msg]'); if (m) m.textContent = msg || ''; if (V) $$('[data-act]', V).forEach(b => { b.disabled = on; }); }
async function savePrint() {
  if (!S.src) { toast('Pick an image first.'); return; } if (S.busy) return;
  const P = product(); busy(true, `Building the ${P.name} file at ${P.pxW} × ${P.pxH} px…`);
  try {
    const r = await printFile(P);
    if (!await saveFile(`${base()}_${P.id}_${r.W}x${r.H}.png`, r.blob, 'image/png')) { busy(false, ''); return; }
    busy(false, r.halved ? `Saved at ${r.dpi} DPI, half size: this device couldn't build the full ${P.pxW} × ${P.pxH} file. A computer can.` : `Saved: ${r.W} × ${r.H} px at ${r.dpi} DPI.`);
  } catch { busy(false, 'This device couldn\'t build a file that big. Try it on a computer, or pick a smaller product.'); }
}
async function saveMock(toGallery) {
  if (!S.src) { toast('Pick an image first.'); return; } if (S.busy) return;
  const P = product(); busy(true, 'Making the product picture…');
  try {
    const blob = await mockBlob(P);
    if (!toGallery) { await saveFile(`${base()}_${P.id}_mockup.png`, blob, 'image/png'); busy(false, ''); return; }
    const b = bridge(); if (!b) { busy(false, 'The Gallery is in Core 83. Open Core 43 from Core 83 to save there.'); return; }
    const title = `${S.cfg.biz ? S.cfg.biz + ' · ' : ''}${P.name} · ${S.srcName || 'design'}`;
    const r = await b.saveToGallery(blob, title, `Merch mockup: ${P.name}`);
    busy(false, r?.ok ? 'Saved to the Gallery, in the Merch folder.' : (r?.msg || 'Couldn\'t save it to the Gallery.'));
    if (r?.ok) toast('Mockup saved to the Gallery.');
  } catch { busy(false, 'Couldn\'t make the product picture.'); }
}
async function savePack() {
  if (!S.src) { toast('Pick an image first.'); return; } if (S.busy) return;
  const ids = S.cfg.pack.filter(id => PR.PRODUCTS.some(p => p.id === id)); if (!ids.length) { toast('Tick at least one product for the pack.'); return; }
  const files = [], notes = [`Merch pack${S.cfg.biz ? ' for ' + S.cfg.biz : ''}`, `Design: ${S.srcName || 'design'}`, `Made ${new Date().toLocaleString()}`, '', 'Print files (PNG, transparent unless a background was chosen):'];
  try {
    for (let i = 0; i < ids.length; i++) {
      const P = product(ids[i]); busy(true, `Building ${i + 1} of ${ids.length}: ${P.name}…`); await new Promise(r => setTimeout(r, 20));
      const r = await printFile(P); files.push({ name: `print/${base()}_${P.id}_${r.W}x${r.H}.png`, data: r.blob });
      notes.push(`- ${P.name}: ${r.W} × ${r.H} px at ${r.dpi} DPI (${P.digital ? 'screen size' : `${P.w} × ${P.h} in${P.bleed ? `, includes ${P.bleed} in bleed on each side` : ''}`})${r.halved ? ' — half size, this device couldn\'t build the full file' : ''}`);
      files.push({ name: `mockups/${base()}_${P.id}_mockup.png`, data: await mockBlob(P) });
    }
    notes.push('', 'Mockups show the design on a plain product, for showing the idea to a customer.', 'Sizes are typical print-on-demand print areas. Check your printer\'s template before you order.');
    files.push({ name: 'README.txt', data: notes.join('\r\n') });
    busy(true, 'Packing the ZIP…');
    const zip = await zipBlob(files);
    if (!await saveFile(`${base()}_merch-pack.zip`, zip, 'application/zip')) { busy(false, ''); return; }
    busy(false, `Pack saved: ${ids.length} products, print files and mockups.`);
  } catch { busy(false, 'Couldn\'t finish the pack on this device. Try fewer products, or use a computer.'); }
}

// ---------- Picking the design ----------
async function loadBlob(blob, name, galId) {
  if (!blob) { toast('Couldn\'t open that image.'); return false; }
  const url = URL.createObjectURL(blob);
  const img = await new Promise(res => { const im = new Image(); im.onload = () => res(im); im.onerror = () => res(null); im.src = url; });
  URL.revokeObjectURL(url);
  if (!img || !img.naturalWidth) { toast('Couldn\'t open that image.'); return false; }
  // keep a full-size copy of the original so nothing gets shrunk twice
  if (S.src) S.src.width = S.src.height = 0;
  const c = canvas(img.naturalWidth, img.naturalHeight); c.getContext('2d').drawImage(img, 0, 0);
  S.src = c; S.srcName = String(name || 'design').replace(/\.[a-z0-9]+$/i, '').slice(0, 60); S.galId = galId || ''; S.maskKey = ''; S.keyColor = null; S.place = {};
  refreshPrev(); renderSide(); draw(); thumb(); return true;
}
function thumb() {
  const t = q('[data-thumb]'); if (!t) return;
  if (!S.src) { t.hidden = true; q('[data-srcinfo]').textContent = ''; return; } t.hidden = false;
  const k = Math.min(1, 220 / Math.max(S.src.width, S.src.height)); t.width = Math.round(S.src.width * k); t.height = Math.round(S.src.height * k);
  t.getContext('2d').drawImage(S.src, 0, 0, t.width, t.height);
  q('[data-srcinfo]').textContent = `${S.srcName} · ${S.src.width} × ${S.src.height} px`;
}
async function openGallery(id, title) {
  const b = bridge(); if (!b) return;
  busy(true, 'Opening the image…');
  try { const blob = await b.imageBlob(id); const ok = await loadBlob(blob ? new Blob([await blob.arrayBuffer()], { type: blob.type || 'image/png' }) : null, title || 'design', 'g:' + id); busy(false, ok ? '' : 'Couldn\'t open that image.'); }
  catch { busy(false, 'Couldn\'t open that image.'); }
}

// ---------- The side panel ----------
function renderSide() {
  if (!V) return; const c = S.cfg, P = product();
  const sel = q('[data-product]');
  if (sel && !sel.dataset.ready) { const gs = [...new Set(PR.PRODUCTS.map(p => p.g))]; sel.innerHTML = gs.map(g => `<optgroup label="${esc(g)}">${PR.PRODUCTS.filter(p => p.g === g).map(p => `<option value="${p.id}">${esc(p.name)}</option>`).join('')}</optgroup>`).join(''); sel.dataset.ready = '1'; }
  if (sel) sel.value = c.product;
  q('[data-custom]').hidden = c.product !== 'custom'; q('[data-cw]').value = c.custom.w; q('[data-ch]').value = c.custom.h; q('[data-cd]').value = c.custom.dpi;
  $$('[data-bg]', V).forEach(b => b.setAttribute('aria-pressed', String(b.dataset.bg === c.bgMode)));
  q('[data-tolrow]').hidden = c.bgMode === 'none'; q('[data-tol]').value = c.tol; q('[data-tolv]').textContent = c.tol; q('[data-edges]').checked = c.edges;
  q('[data-pickhint]').hidden = c.bgMode !== 'pick';
  const key = q('[data-key]'); key.style.background = S.keyColor ? `rgb(${S.keyColor})` : 'transparent'; key.hidden = !(c.bgMode === 'pick' && S.keyColor);
  $$('[data-file]', V).forEach(b => b.setAttribute('aria-pressed', String(b.dataset.file === c.fileBg)));
  q('[data-filecolor]').value = c.fileColor; q('[data-filecolor]').hidden = c.fileBg !== 'color';
  const pl = place(); q('[data-scale]').value = Math.round(pl.scale * 100); q('[data-scalev]').textContent = Math.round(pl.scale * 100) + '%';
  q('[data-margin]').value = c.margin; q('[data-marginv]').textContent = c.margin + '%'; q('[data-marginrow]').hidden = P.margin != null;
  q('[data-borderrow]').hidden = !P.sticker; q('[data-border]').checked = c.border;
  const cols = q('[data-colors]');
  cols.hidden = !P.fabric || S.view !== 'mock';
  cols.innerHTML = `<span class="small dim">Product color</span><div class="c17-swatches">${PR.COLORS.map(([n, h]) => `<button type="button" data-col="${h}" style="background:${h}" aria-label="${esc(n)}" aria-pressed="${c.color === h}" title="${esc(n)}"></button>`).join('')}<input type="color" data-colany value="${/^#[0-9a-f]{6}$/i.test(c.color) ? c.color : '#ffffff'}" aria-label="Any product color"></div>`;
  $$('[data-view]', V).forEach(b => b.setAttribute('aria-pressed', String(b.dataset.view === S.view)));
  const biz = q('[data-biz]'); if (document.activeElement !== biz) biz.value = c.biz;
  q('[data-pack]').innerHTML = PR.PRODUCTS.filter(p => p.id !== 'custom').map(p => `<label class="check"><input type="checkbox" data-packid="${p.id}"${c.pack.includes(p.id) ? ' checked' : ''}><span>${esc(p.name)}</span></label>`).join('');
}
async function renderSources(project) {
  const box = q('[data-sources]'); if (!box) return;
  const parts = [];
  if (project) {
    const list = (await projectAssets(project.id).catch(() => [])).filter(a => a.blob && /^image\//.test(a.mime || a.blob.type || '')).slice(0, 40);
    parts.push(`<p class="small dim" style="margin:0 0 6px">${esc(project.business?.name || project.name || 'This project')}'s pictures</p>` + (list.length
      ? `<div class="c17-thumbs">${list.map(a => `<button type="button" data-asset="${esc(a.id)}" aria-pressed="${S.galId === 'a:' + a.id}" aria-label="Use ${esc(a.name || a.alt || 'picture')}"><img src="${esc(thumbUrl(a))}" alt="" loading="lazy"></button>`).join('')}</div>`
      : '<p class="small dim">No pictures in this project yet.</p>'));
  }
  const b = bridge();
  if (b) {
    let list = []; try { list = (await b.listImages()) || []; } catch { list = []; }
    parts.push('<p class="small dim" style="margin:8px 0 6px">Core 83 Gallery</p>' + (list.length
      ? `<div class="c17-thumbs">${list.slice(0, 30).map(g => `<button type="button" data-gal="${esc(g.id)}" aria-pressed="${S.galId === 'g:' + g.id}" aria-label="Use ${esc(g.title || 'image')}"><img src="${esc(g.src)}" alt="" loading="lazy"></button>`).join('')}</div>`
      : '<p class="small dim">No Gallery images yet. Make one in Core 83\'s Gallery, or upload a file here.</p>'));
  }
  box.innerHTML = parts.join('');
}

// ---------- Batch (Print Prep) ----------
const B = { preset: 'shirt', bg: 'transparent', knock: false, cut: 14, margin: 4, filter: 'all', items: [], uid: 0, busy: false };
const bP = () => PR.PRESETS[B.preset];
function drawSpec() {
  const P = bP(), svg = q('[data-spec]'); if (!svg) return;
  const maxH = 150, maxW = 200; const r = Math.min(maxW / P.w, maxH / P.h);
  const w = P.w * r, h = P.h * r, x = (300 - w) / 2 + 10, y = 14;
  const m = B.margin / 100;
  const label = P.inW ? (P.inW + ' × ' + P.inH + ' in') : 'phone';
  svg.innerHTML =
    `<rect class="sheet" x="${x}" y="${y}" width="${w}" height="${h}"/>` +
    `<rect class="safe" x="${x + w * m}" y="${y + h * m}" width="${w * (1 - 2 * m)}" height="${h * (1 - 2 * m)}"/>` +
    `<line class="dimln" x1="${x}" y1="${y + h + 14}" x2="${x + w}" y2="${y + h + 14}"/>` +
    `<line class="dimln" x1="${x}" y1="${y + h + 9}" x2="${x}" y2="${y + h + 19}"/><line class="dimln" x1="${x + w}" y1="${y + h + 9}" x2="${x + w}" y2="${y + h + 19}"/>` +
    `<text x="${x + w / 2}" y="${y + h + 31}" text-anchor="middle">${P.w} px</text>` +
    `<line class="dimln" x1="${x - 14}" y1="${y}" x2="${x - 14}" y2="${y + h}"/>` +
    `<line class="dimln" x1="${x - 19}" y1="${y}" x2="${x - 9}" y2="${y}"/><line class="dimln" x1="${x - 19}" y1="${y + h}" x2="${x - 9}" y2="${y + h}"/>` +
    `<text x="${x - 22}" y="${y + h / 2}" text-anchor="end" dominant-baseline="middle">${P.h} px</text>` +
    `<text x="${x + w + 10}" y="${y + 12}">${label}</text>` +
    `<text x="${x + w + 10}" y="${y + 28}" class="soft">dashed = safe area</text>`;
  svg.setAttribute('viewBox', `0 0 330 ${y + h + 40}`);
}
const bShown = () => B.items.filter(it => B.filter === 'all' || PR.statusOf(bP(), it, B.margin).key === B.filter);
function bCard(it) {
  const P = bP(), st = PR.statusOf(P, it, B.margin);
  return `<div class="pv c17-frame bg-${B.bg}${B.knock ? ' knock' : ''}" style="aspect-ratio:${P.w}/${P.h};padding:${B.margin}%">${it.thumb ? `<img src="${it.thumb}" alt="">` : '<span class="small dim">Loading</span>'}</div>
    <div class="meta"><b>${esc(it.name)}</b><br>${PR.detail(P, it, B.margin)}</div>
    <div class="c17-st ${st.cls}">${st.text}</div>
    <div class="row"><button class="btn sm" type="button" data-bact="save" data-bid="${it.id}">${icon('download')}Save PNG</button>
      <button class="btn sm ghost" type="button" data-bact="remove" data-bid="${it.id}" aria-label="Remove ${esc(it.name)}">Remove</button></div>`;
}
function bRender() {
  const grid = q('[data-bgrid]'); if (!grid) return;
  const list = bShown();
  grid.innerHTML = list.map(it => `<article class="c17-bcard" data-bcard="${it.id}">${bCard(it)}</article>`).join('');
  const empty = q('[data-bempty]');
  empty.hidden = !!list.length;
  empty.textContent = B.items.length ? 'Nothing matches this filter.' : 'No designs yet. Add a batch above. Folders with hundreds of images work fine.';
  const counts = { all: B.items.length, ok: 0, up: 0, small: 0 };
  for (const it of B.items) { const k = PR.statusOf(bP(), it, B.margin).key; if (k in counts) counts[k]++; }
  q('[data-bfilters]').innerHTML = [['all', 'All'], ['ok', 'Print-ready'], ['up', 'Needs upscale'], ['small', 'Digital only']].map(([k, l]) => `<button type="button" data-bf="${k}" aria-pressed="${B.filter === k}">${l} <b>${counts[k]}</b></button>`).join('');
  const n = list.length, ex = q('[data-bexport]');
  ex.disabled = !n || B.busy; ex.innerHTML = `${icon('archive')}${n ? `Save ${n} as ZIP` : 'Save shown as ZIP'}`;
  q('[data-bnote]').textContent = n > 25 ? 'Large batches make very large ZIP files. Around 25 at a time works best. Use the filters to narrow down.' : '';
  $$('[data-bpreset]', V).forEach(b => b.setAttribute('aria-pressed', String(b.dataset.bpreset === B.preset)));
  $$('[data-bbg]', V).forEach(b => b.setAttribute('aria-pressed', String(b.dataset.bbg === B.bg)));
  q('[data-bknock]').checked = B.knock; q('[data-bcutwrap]').hidden = !B.knock; q('[data-bcut]').value = B.cut; q('[data-bcutv]').textContent = B.cut;
  q('[data-bmargin]').value = B.margin; q('[data-bmarginv]').textContent = B.margin + '%';
}
function bUpdate(it) { const el = V && V.querySelector(`[data-bcard="${it.id}"]`); if (el) el.innerHTML = bCard(it); }
async function bAdd(fileList) {
  const fresh = [];
  for (const f of fileList) { if (!f.type || !f.type.startsWith('image/')) continue; const it = { id: ++B.uid, file: f, name: f.name, w: 0, h: 0, thumb: null }; B.items.push(it); fresh.push(it); }
  if (!fresh.length) { toast('No images found in that selection'); return; }
  bRender(); toast('Adding ' + fresh.length + ' image' + (fresh.length > 1 ? 's' : ''));
  for (const it of fresh) {
    try {
      const bmp = await createImageBitmap(it.file);
      it.w = bmp.width; it.h = bmp.height;
      const r = Math.min(360 / bmp.width, 360 / bmp.height, 1);
      const c = canvas(Math.max(1, Math.round(bmp.width * r)), Math.max(1, Math.round(bmp.height * r)));
      const x = c.getContext('2d'); x.imageSmoothingQuality = 'high'; x.drawImage(bmp, 0, 0, c.width, c.height); bmp.close();
      it.thumb = await new Promise(res => c.toBlob(b => res(b ? URL.createObjectURL(b) : null), 'image/png'));
    } catch { it.name += ' (could not read)'; it.w = 1; it.h = 1; }
    bUpdate(it);
  }
  bRender();
}
async function bFull(it) {
  const P = bP();
  const bmp = await createImageBitmap(it.file);
  const c = canvas(P.w, P.h), ctx = c.getContext('2d');
  if (B.bg !== 'transparent') { ctx.fillStyle = B.bg === 'black' ? '#000' : '#fff'; ctx.fillRect(0, 0, P.w, P.h); }
  const s = PR.fitScale(P, it, B.margin);
  const dw = Math.round(bmp.width * s), dh = Math.round(bmp.height * s);
  const dx = Math.round((P.w - dw) / 2), dy = Math.round((P.h - dh) / 2);
  if (B.knock) {
    const t = canvas(dw, dh), tx = t.getContext('2d'); tx.imageSmoothingEnabled = true; tx.imageSmoothingQuality = 'high';
    tx.drawImage(bmp, 0, 0, dw, dh);
    const id = tx.getImageData(0, 0, dw, dh); PR.knockOut(id.data, B.cut); tx.putImageData(id, 0, 0);
    ctx.drawImage(t, dx, dy); t.width = t.height = 0;
  } else { ctx.imageSmoothingEnabled = true; ctx.imageSmoothingQuality = 'high'; ctx.drawImage(bmp, dx, dy, dw, dh); }
  bmp.close();
  const blob = await new Promise(res => c.toBlob(res, 'image/png'));
  c.width = c.height = 0;
  if (!blob) throw new Error('too_big');
  return blob;
}
const bOutName = it => PR.safeName(it.name.replace(/\.[^.]+$/, '')) + `_${bP().name}_${bP().w}x${bP().h}.png`;
function bProg(f) { const p = q('[data-bprog]'); if (!p) return; p.hidden = f === null; p.value = f || 0; }
async function bExport() {
  const list = bShown().filter(it => it.w > 1); if (!list.length || B.busy) return;
  B.busy = true; bRender(); bProg(0);
  try {
    const files = [], seen = new Set();
    for (let i = 0; i < list.length; i++) {
      q('[data-bnote]').textContent = `Preparing ${i + 1} of ${list.length}: ${list[i].name}`;
      let name = bOutName(list[i]), n = 2; while (seen.has(name)) name = bOutName(list[i]).replace(/\.png$/, `_${n++}.png`); seen.add(name);
      files.push({ name, data: await bFull(list[i]) });
      bProg((i + 1) / list.length);
      await new Promise(r => setTimeout(r, 0));
    }
    q('[data-bnote]').textContent = 'Packing ZIP…';
    await saveFile(`abstractflowstate_${bP().name}_${list.length}-designs.zip`, await zipBlob(files), 'application/zip');
  } catch (e) { toast('Something went wrong while preparing files: ' + (e.message || e)); }
  B.busy = false; bProg(null); bRender();
}

// ---------- Defect Bloom ----------
const BL = { state: null };
let bloomT; function saveBloom() { clearTimeout(bloomT); bloomT = setTimeout(() => kvSet(BLOOM_KEY, BL.state).catch(() => {}), 400); }
function bloomRender() {
  const st = q('[data-bloomstage]'); if (!st) return;
  try { st.innerHTML = buildBloom(BL.state); }
  catch (err) { st.innerHTML = `<p class="small dim">Couldn't draw: ${esc(err?.message || String(err))}</p>`; }
  const s = BL.state;
  q('[data-bl="sym"]').value = s.sym; q('[data-blv="sym"]').textContent = s.sym;
  q('[data-bl="defect"]').value = Math.round(s.defect * 100); q('[data-blv="defect"]').textContent = Math.round(s.defect * 100);
  q('[data-bl="resolve"]').value = s.resolve; q('[data-blv="resolve"]').textContent = RESOLVE_NAMES[s.resolve];
  q('[data-bl="weight"]').value = s.weight; q('[data-blv="weight"]').textContent = s.weight.toFixed(1);
  $$('[data-accent]', V).forEach(b => b.setAttribute('aria-pressed', String(b.dataset.accent === s.accent)));
  $$('[data-bltheme]', V).forEach(b => b.setAttribute('aria-pressed', String(b.dataset.bltheme === s.theme)));
  q('[data-blguides]').checked = s.guides; q('[data-blecho]').checked = s.echo;
  const seed = q('[data-blseed]'); if (document.activeElement !== seed) seed.value = s.seed;
}
const svgString = () => '<?xml version="1.0" encoding="UTF-8"?>\n' + buildBloom(BL.state);
/** The bloom as a square PNG, size px on a side. */
async function bloomPng(size) {
  const svg = buildBloom(BL.state).replace('<svg ', `<svg width="${size}" height="${size}" `);
  const url = URL.createObjectURL(new Blob([svg], { type: 'image/svg+xml' }));
  try {
    const img = await new Promise((res, rej) => { const im = new Image(); im.onload = () => res(im); im.onerror = rej; im.src = url; });
    const c = canvas(size, size); c.getContext('2d').drawImage(img, 0, 0, size, size);
    const blob = await new Promise(res => c.toBlob(res, 'image/png')); c.width = c.height = 0;
    if (!blob) throw new Error('png'); return blob;
  } finally { URL.revokeObjectURL(url); }
}

// ---------- The screen ----------
export async function core17View(_, { dir, query } = {}) {
  viewAbort?.abort(); viewAbort = new AbortController(); const sig = viewAbort.signal;
  setActive('/core17', 'Core 17 · Print Press');
  await ready();
  const projectId = safeId(query?.project || '');
  const project = projectId ? await getProject(projectId).catch(() => null) : null;
  if (project && !S.cfg.biz) { S.cfg.biz = String(project.business?.name || project.name || '').slice(0, 60); saveCfg(); }
  if (['one', 'batch', 'bloom'].includes(query?.tab)) tab = query.tab;
  const br = bridge();
  V = mount(`
    <div class="page-head layer"><div><p class="label slash">${project ? `<a href="#/projects/${esc(project.id)}">${esc(project.name || 'Project')}</a> · ` : ''}Editor tool · Core 17</p><h1>Print Press</h1>
      <p>Turn any image into print files for shirts, mugs, hats, stickers, keychains and more. One design, sized for every product, with mockups to show a business owner.</p></div></div>
    <div class="tabs" role="tablist" aria-label="Print Press">
      <button type="button" role="tab" data-tab="one" aria-selected="${tab === 'one'}">${icon('shirt')}One design</button>
      <button type="button" role="tab" data-tab="batch" aria-selected="${tab === 'batch'}">${icon('layers')}Batch</button>
      <button type="button" role="tab" data-tab="bloom" aria-selected="${tab === 'bloom'}">${icon('swirl')}Defect Bloom</button>
    </div>

    <div data-pane="one"${tab === 'one' ? '' : ' hidden'}><div class="c17-wrap">
      <div class="c17-side">
        <section class="panel"><span class="br"></span><h2>1 · Design</h2>
          <div data-sources></div>
          <div class="row" style="margin-top:8px"><button class="btn sm" type="button" data-up>${icon('upload')}Upload full size</button></div>
          <canvas class="c17-thumb" data-thumb hidden aria-label="Your design. With Pick a color on, tap the background color here."></canvas>
          <p class="small dim" data-srcinfo></p>
        </section>
        <section class="panel"><span class="br"></span><h2>2 · Product</h2>
          <div class="field"><label for="c17product">Product</label><select class="select" id="c17product" data-product></select></div>
          <div class="c17-custom" data-custom hidden>
            <div class="field"><label>Width (in)</label><input class="input" type="number" data-cw min="0.25" max="120" step="0.25"></div>
            <div class="field"><label>Height (in)</label><input class="input" type="number" data-ch min="0.25" max="120" step="0.25"></div>
            <div class="field"><label>DPI</label><input class="input" type="number" data-cd min="72" max="600" step="1"></div>
          </div>
        </section>
        <section class="panel"><span class="br"></span><h2>3 · Clean up</h2>
          <p class="small dim" style="margin:0 0 6px">Take the background off</p>
          <div class="seg" role="group" aria-label="Background to take off"><button type="button" data-bg="none">Keep it</button><button type="button" data-bg="black">Black</button><button type="button" data-bg="white">White</button><button type="button" data-bg="pick">Pick a color</button></div>
          <p class="small dim" data-pickhint hidden>Tap the background in the small picture above. <i class="c17-key" data-key hidden></i></p>
          <div data-tolrow hidden>
            <div class="c17-range"><label>Strength <b data-tolv></b></label><input type="range" data-tol min="0" max="120" step="1" aria-label="Strength"></div>
            <label class="check"><input type="checkbox" data-edges><span>Only from the outside edges (keeps that color inside the design)</span></label>
          </div>
        </section>
        <section class="panel"><span class="br"></span><h2>4 · Place</h2>
          <div class="c17-range"><label>Size <b data-scalev></b></label><input type="range" data-scale min="10" max="300" step="1" aria-label="Size"></div>
          <div class="row"><button class="btn sm" type="button" data-fit>Fit</button><button class="btn sm" type="button" data-fill>Fill</button><button class="btn sm" type="button" data-center>Center</button><button class="btn sm" type="button" data-rot>${icon('rotate')}Rotate 90°</button></div>
          <div class="c17-range" data-marginrow><label>Edge space <b data-marginv></b></label><input type="range" data-margin min="0" max="20" step="1" aria-label="Edge space"></div>
          <p class="small dim" style="margin:4px 0 0">Drag the design on the picture to move it. Each product keeps its own size and spot.</p>
        </section>
        <section class="panel"><span class="br"></span><h2>5 · File</h2>
          <p class="small dim" style="margin:0 0 6px">Print file background</p>
          <div class="seg" role="group" aria-label="Print file background"><button type="button" data-file="transparent">Clear</button><button type="button" data-file="white">White</button><button type="button" data-file="black">Black</button><button type="button" data-file="color">Color</button></div>
          <input type="color" data-filecolor aria-label="Print file background color" hidden style="margin-top:8px">
          <label class="check" data-borderrow hidden><input type="checkbox" data-border><span>White die-cut border around the sticker</span></label>
        </section>
      </div>
      <div class="c17-main">
        <section class="panel"><span class="br"></span>
          <div class="seg" role="group" aria-label="View"><button type="button" data-view="mock">On the product</button><button type="button" data-view="print">Print file</button></div>
          <div class="c17-colors" data-colors></div>
          <div class="c17-stage" data-stage><canvas data-cv tabindex="0" aria-label="Preview. Drag or use the arrow keys to move the design."></canvas></div>
          <p class="c17-quality" data-q></p>
          <div class="row"><button class="btn silver" type="button" data-act data-saveprint>${icon('download')}Save print file</button><button class="btn" type="button" data-act data-savemock>${icon('image')}Save mockup</button>${br ? `<button class="btn" type="button" data-act data-mockgal>${icon('folder')}Mockup to Gallery</button>` : ''}</div>
          <p class="small" data-msg role="status"></p>
          <p class="small dim">Sizes are typical print-on-demand print areas. Check your printer's template before you order.</p>
        </section>
        <section class="panel"><span class="br"></span><h2>Pitch pack for a business</h2>
          <div class="field"><label for="c17biz">Business name</label><input class="input" type="text" id="c17biz" data-biz maxlength="60" placeholder="e.g. Main Street Coffee"></div>
          <div class="c17-chk" data-pack></div>
          <div class="row" style="margin-top:10px"><button class="btn silver" type="button" data-act data-savepack>${icon('archive')}Save pack (ZIP)</button>${br ? `<button class="btn" type="button" data-ideas>${icon('spark')}Ask Core 83 for merch ideas</button>` : ''}</div>
          <p class="small dim">The pack holds a print file and a mockup for each product you tick, plus a short readme with the sizes.</p>
        </section>
      </div>
    </div></div>

    <div data-pane="batch"${tab === 'batch' ? '' : ' hidden'}><div class="c17-wrap">
      <div class="c17-side">
        <section class="panel"><span class="br"></span><h2>Output</h2>
          <p class="small dim" style="margin:0 0 6px">Product</p>
          <div class="seg" role="group" aria-label="Product"><button type="button" data-bpreset="shirt">T-shirt</button><button type="button" data-bpreset="poster">Poster</button><button type="button" data-bpreset="wall">Wallpaper</button></div>
          <svg class="c17-spec" data-spec viewBox="0 0 300 200" role="img" aria-label="Print canvas size"></svg>
          <p class="small dim" style="margin:0 0 6px">Background</p>
          <div class="seg" role="group" aria-label="Background"><button type="button" data-bbg="transparent">Transparent</button><button type="button" data-bbg="black">Black</button><button type="button" data-bbg="white">White</button></div>
          <p class="small dim">Use transparent for shirts. Use black for posters and wallpapers.</p>
          <label class="check"><input type="checkbox" data-bknock><span><b>Remove black background</b><br><small class="dim">Turns the black behind your design see-through and keeps glows soft. Best for glowing designs on black.</small></span></label>
          <div data-bcutwrap hidden>
            <div class="c17-range"><label>Strength <b data-bcutv></b></label><input type="range" data-bcut min="0" max="80" aria-label="Strength"></div>
            <p class="small dim">Raise it if a dark haze remains around the design. Preview is approximate; the saved file uses this setting exactly.</p>
          </div>
          <div class="c17-range"><label>Edge margin <b data-bmarginv></b></label><input type="range" data-bmargin min="0" max="15" aria-label="Edge margin"></div>
          <p class="small dim">Empty space kept around the design so nothing gets trimmed.</p>
        </section>
      </div>
      <div class="c17-main">
        <section class="panel c17-drop" data-drop><span class="br"></span>
          <p><b>Drag images here</b>, or choose them from your device.</p>
          <div class="row"><button class="btn silver" type="button" data-bpick>${icon('upload')}Choose images</button><button class="btn" type="button" data-bfolder>${icon('folder')}Choose a folder</button></div>
          <input type="file" data-bfolderin webkitdirectory multiple hidden>
        </section>
        <div class="row c17-btool"><div class="seg" role="group" aria-label="Filter by status" data-bfilters></div>
          <div class="row"><button class="btn" type="button" data-bclear>Clear all</button><button class="btn silver" type="button" data-bexport>Save shown as ZIP</button></div></div>
        <progress class="c17-prog" data-bprog max="1" value="0" hidden></progress>
        <p class="small dim" data-bnote></p>
        <div class="c17-batch" data-bgrid></div>
        <p class="empty" data-bempty>No designs yet. Add a batch above. Folders with hundreds of images work fine.</p>
      </div>
    </div></div>

    <div data-pane="bloom"${tab === 'bloom' ? '' : ' hidden'}><div class="c17-wrap c17-bloomwrap">
      <div class="c17-main"><div class="c17-bloom" data-bloomstage></div></div>
      <div class="c17-side">
        <section class="panel"><span class="br"></span><h2>Defect Bloom</h2>
          <p class="small dim" style="margin-top:0">A broken core, resolved into symmetry.</p>
          <div class="c17-range"><label>Bloom symmetry <b data-blv="sym"></b></label><input type="range" data-bl="sym" min="8" max="30" step="1" aria-label="Bloom symmetry"></div>
          <div class="c17-range"><label>Core defect <b data-blv="defect"></b></label><input type="range" data-bl="defect" min="0" max="100" step="1" aria-label="Core defect"></div>
          <div class="c17-range"><label>Resolve width <b data-blv="resolve"></b></label><input type="range" data-bl="resolve" min="0" max="2" step="1" aria-label="Resolve width"></div>
          <div class="c17-range"><label>Line weight <b data-blv="weight"></b></label><input type="range" data-bl="weight" min="0.6" max="2.4" step="0.1" aria-label="Line weight"></div>
          <p class="small dim" style="margin:8px 0 6px">Resolve-ring accent</p>
          <div class="c17-swatches">${ACCENTS.map(a => a === 'none' ? `<button type="button" data-accent="none" aria-label="Ink" title="Ink" class="c17-ink">ink</button>` : `<button type="button" data-accent="${a}" style="background:${a}" aria-label="Accent ${a}"></button>`).join('')}</div>
          <p class="small dim" style="margin:10px 0 6px">Paper and ink</p>
          <div class="seg" role="group" aria-label="Paper and ink"><button type="button" data-bltheme="light">${icon('sun')}Light</button><button type="button" data-bltheme="dark">${icon('moon')}Dark</button></div>
          <label class="check"><input type="checkbox" data-blguides><span>Construction lines</span></label>
          <label class="check" style="padding-top:0"><input type="checkbox" data-blecho><span>Defect echo in petals</span></label>
          <div class="field"><label for="c17seed">Seed</label><div class="row"><input class="input" id="c17seed" data-blseed inputmode="numeric" style="flex:1;min-width:0"><button class="btn" type="button" data-blshuffle>Shuffle</button></div></div>
          <div class="row" style="margin-top:12px"><button class="btn silver" type="button" data-bluse>${icon('shirt')}Use in One design</button><button class="btn" type="button" data-blsvg>${icon('download')}Download SVG</button><button class="btn" type="button" data-blcopy>${icon('copy')}Copy SVG</button></div>
          <p class="small dim c17-legend"><b>Core</b>: jittered seed-spiral, thin, broken: the original defect.<br><b>Resolve</b>: accent ring where petals steady and the spiral tightens.<br><b>Bloom</b>: perfect symmetry; each petal still carries a faint echo of the core's skew, the defect mastered and tiled.</p>
        </section>
      </div>
    </div></div>`, { dir, wide: true });

  const v = V;
  // ----- tabs -----
  const showTab = t => {
    tab = t;
    $$('[data-tab]', v).forEach(b => b.setAttribute('aria-selected', String(b.dataset.tab === t)));
    $$('[data-pane]', v).forEach(p => { p.hidden = p.dataset.pane !== t; });
    if (t === 'one') { renderSide(); thumb(); redraw(); }
    if (t === 'batch') { drawSpec(); bRender(); }
    if (t === 'bloom') bloomRender();
  };

  // ----- one design -----
  const c = () => S.cfg;
  const reprocess = (() => { let t; return () => { clearTimeout(t); t = setTimeout(() => { if (S.src) { refreshPrev(); draw(); } }, 160); }; })();
  v.addEventListener('click', async (e) => {
    const b = e.target.closest('button'); if (!b || !v.contains(b)) return;
    if (b.dataset.tab) return showTab(b.dataset.tab);
    // design sources
    if (b.matches('[data-up]')) {
      const [f] = await pickFiles({ accept: IMG_ACCEPT }); if (!f) return;
      busy(true, 'Opening the image…'); const ok = await loadBlob(f, f.name, ''); busy(false, ok ? 'Full-size file loaded.' : '');
      return renderSources(project);
    }
    if (b.dataset.asset && project) {
      const a = (await projectAssets(project.id)).find(x => x.id === b.dataset.asset); if (!a) return;
      busy(true, 'Opening the image…'); const ok = await loadBlob(a.blob, a.name || a.alt || 'picture', 'a:' + a.id); busy(false, ok ? '' : 'Couldn\'t open that image.');
      return renderSources(project);
    }
    if (b.dataset.gal) { const im = b.querySelector('img'); await openGallery(b.dataset.gal, b.getAttribute('aria-label')?.replace(/^Use /, '') || (im && im.alt) || 'design'); return renderSources(project); }
    // clean up
    if (b.dataset.bg) { c().bgMode = b.dataset.bg; if (c().bgMode !== 'none' && c().fileBg !== 'transparent') c().fileBg = 'transparent'; saveCfg(); renderSide(); return reprocess(); }
    if (b.dataset.file) { c().fileBg = b.dataset.file; saveCfg(); renderSide(); return draw(); }
    if (b.dataset.col) { c().color = b.dataset.col; saveCfg(); renderSide(); return draw(); }
    if (b.dataset.view) { S.view = b.dataset.view; renderSide(); return draw(); }
    // place
    if (b.matches('[data-fit]')) { Object.assign(place(), { scale: 1, ox: 0, oy: 0 }); renderSide(); return draw(); }
    if (b.matches('[data-fill]')) { if (!S.prev) return; const P = product(); Object.assign(place(), { scale: PR.fillScale(P, S.prev, place(P.id), c().margin), ox: 0, oy: 0 }); renderSide(); return draw(); }
    if (b.matches('[data-center]')) { Object.assign(place(), { ox: 0, oy: 0 }); return draw(); }
    if (b.matches('[data-rot]')) { place().rot = (place().rot + 90) % 360; return draw(); }
    // files
    if (b.matches('[data-saveprint]')) return savePrint();
    if (b.matches('[data-savemock]')) return saveMock(false);
    if (b.matches('[data-mockgal]')) return saveMock(true);
    if (b.matches('[data-savepack]')) return savePack();
    if (b.matches('[data-ideas]')) {
      const biz = c().biz.trim(), br2 = bridge(); if (!br2) return;
      br2.askIdeas(biz ? `Give me 5 merch ideas for ${biz}: which products fit them, what the design should say or show, and a price range a small business would pay.` : 'Give me 5 merch ideas I can pitch to small businesses near me: which products, what designs, and a price range.');
      return;
    }
    // batch
    if (b.dataset.bpreset) { B.preset = b.dataset.bpreset; B.bg = bP().bg; drawSpec(); return bRender(); }
    if (b.dataset.bbg) { B.bg = b.dataset.bbg; return bRender(); }
    if (b.dataset.bf) { B.filter = b.dataset.bf; return bRender(); }
    if (b.matches('[data-bpick]')) { const files = await pickFiles({ accept: 'image/*', multiple: true }); if (files.length) bAdd(files); return; }
    if (b.matches('[data-bfolder]')) return q('[data-bfolderin]').click();
    if (b.matches('[data-bclear]')) { for (const it of B.items) if (it.thumb) URL.revokeObjectURL(it.thumb); B.items = []; B.filter = 'all'; return bRender(); }
    if (b.matches('[data-bexport]')) return bExport();
    if (b.dataset.bact) {
      const it = B.items.find(x => x.id === +b.dataset.bid); if (!it) return;
      if (b.dataset.bact === 'remove') { if (it.thumb) URL.revokeObjectURL(it.thumb); B.items = B.items.filter(x => x !== it); return bRender(); }
      if (B.busy) return; B.busy = true; const label = b.innerHTML; b.textContent = 'Preparing…';
      try { await saveFile(bOutName(it), await bFull(it), 'image/png'); } catch { toast('Could not prepare that image'); }
      B.busy = false; b.innerHTML = label; return;
    }
    // defect bloom
    if (b.dataset.accent) { BL.state.accent = b.dataset.accent; saveBloom(); return bloomRender(); }
    if (b.dataset.bltheme) { BL.state.theme = b.dataset.bltheme; saveBloom(); return bloomRender(); }
    if (b.matches('[data-blshuffle]')) { BL.state.seed = Math.floor(Math.random() * 9999); saveBloom(); return bloomRender(); }
    if (b.matches('[data-blsvg]')) return saveFile(`defect-bloom-${BL.state.seed}.svg`, new Blob([svgString()], { type: 'image/svg+xml' }), 'image/svg+xml');
    if (b.matches('[data-blcopy]')) { toast(await copyText(svgString()) ? 'Copied the SVG.' : 'Copying isn\'t allowed here. Use Download SVG.'); return; }
    if (b.matches('[data-bluse]')) {
      b.disabled = true;
      try { const blob = await bloomPng(4800); showTab('one'); busy(true, 'Opening the bloom…'); const ok = await loadBlob(blob, `defect-bloom-${BL.state.seed}`, ''); busy(false, ok ? 'Defect Bloom is the design. Pick a product.' : ''); renderSources(project); }
      catch { toast('This device couldn\'t draw the bloom that large.'); }
      b.disabled = false;
    }
  }, { signal: sig });

  v.addEventListener('input', (e) => {
    const t = e.target;
    if (t.matches('[data-tol]')) { c().tol = +t.value; q('[data-tolv]').textContent = c().tol; saveCfg(); return reprocess(); }
    if (t.matches('[data-scale]')) { place().scale = Math.max(.05, +t.value / 100); q('[data-scalev]').textContent = t.value + '%'; return redraw(); }
    if (t.matches('[data-margin]')) { c().margin = +t.value; q('[data-marginv]').textContent = c().margin + '%'; saveCfg(); return redraw(); }
    if (t.matches('[data-filecolor]')) { c().fileColor = t.value; saveCfg(); return redraw(); }
    if (t.matches('[data-colany]')) { c().color = t.value; saveCfg(); return redraw(); }
    if (t.matches('[data-biz]')) { c().biz = t.value.slice(0, 60); return saveCfg(); }
    if (t.matches('[data-bcut]')) { B.cut = +t.value; q('[data-bcutv]').textContent = B.cut; return; }
    if (t.matches('[data-bmargin]')) { B.margin = +t.value; q('[data-bmarginv]').textContent = B.margin + '%'; drawSpec(); return bRender(); }
    if (t.dataset.bl) { const k = t.dataset.bl, val = parseFloat(t.value); BL.state[k] = k === 'defect' ? val / 100 : val; saveBloom(); return bloomRender(); }
    if (t.matches('[data-blseed]')) { const n = parseInt(t.value, 10); if (!isNaN(n)) { BL.state.seed = n; saveBloom(); bloomRender(); } }
  }, { signal: sig });

  v.addEventListener('change', (e) => {
    const t = e.target;
    if (t.matches('[data-product]')) { c().product = t.value; saveCfg(); renderSide(); return draw(); }
    if (t.matches('[data-cw],[data-ch],[data-cd]')) { c().custom = PR.cleanCfg({ custom: { w: q('[data-cw]').value, h: q('[data-ch]').value, dpi: q('[data-cd]').value } }).custom; saveCfg(); renderSide(); return draw(); }
    if (t.matches('[data-edges]')) { c().edges = t.checked; saveCfg(); return reprocess(); }
    if (t.matches('[data-border]')) { c().border = t.checked; saveCfg(); return draw(); }
    if (t.matches('[data-packid]')) { c().pack = $$('[data-packid]:checked', v).map(x => x.dataset.packid); return saveCfg(); }
    if (t.matches('[data-bknock]')) { B.knock = t.checked; if (B.knock && B.bg !== 'transparent') B.bg = 'transparent'; return bRender(); }
    if (t.matches('[data-bfolderin]')) { const files = [...t.files]; t.value = ''; if (files.length) bAdd(files); return; }
    if (t.matches('[data-blguides]')) { BL.state.guides = t.checked; saveBloom(); return bloomRender(); }
    if (t.matches('[data-blecho]')) { BL.state.echo = t.checked; saveBloom(); return bloomRender(); }
  }, { signal: sig });

  // pick the background color off the small picture
  q('[data-thumb]').addEventListener('click', (e) => {
    if (S.cfg.bgMode !== 'pick' || !S.src) return; const t = e.currentTarget, r = t.getBoundingClientRect();
    const px = Math.floor((e.clientX - r.left) / r.width * t.width), py = Math.floor((e.clientY - r.top) / r.height * t.height);
    const d = t.getContext('2d').getImageData(Math.max(0, Math.min(t.width - 1, px)), Math.max(0, Math.min(t.height - 1, py)), 1, 1).data;
    S.keyColor = [d[0], d[1], d[2]]; S.maskKey = ''; renderSide(); reprocess();
  }, { signal: sig });

  // drag the design on the preview; arrow keys nudge it
  const cv = q('[data-cv]');
  cv.addEventListener('pointerdown', e => { if (!S.src || !S.areaPx) return; cv.setPointerCapture(e.pointerId); const pl = place(); S.drag = { x: e.clientX, y: e.clientY, ox: pl.ox, oy: pl.oy }; }, { signal: sig });
  cv.addEventListener('pointermove', e => { if (!S.drag) return; const a = S.areaPx, pl = place(); pl.ox = Math.max(-.6, Math.min(.6, S.drag.ox + (e.clientX - S.drag.x) / a.w)); pl.oy = Math.max(-.6, Math.min(.6, S.drag.oy + (e.clientY - S.drag.y) / a.h)); redraw(); }, { signal: sig });
  const end = () => { S.drag = null; }; cv.addEventListener('pointerup', end, { signal: sig }); cv.addEventListener('pointercancel', end, { signal: sig });
  cv.addEventListener('keydown', e => { const pl = place(), s = e.shiftKey ? .05 : .01; const m = { ArrowLeft: [-s, 0], ArrowRight: [s, 0], ArrowUp: [0, -s], ArrowDown: [0, s] }[e.key]; if (!m) return; e.preventDefault(); pl.ox += m[0]; pl.oy += m[1]; draw(); }, { signal: sig });
  addEventListener('resize', () => { if (tab === 'one' && V === v) redraw(); }, { signal: sig });

  // batch: drag and drop
  const drop = q('[data-drop]');
  ['dragenter', 'dragover'].forEach(t => drop.addEventListener(t, e => { e.preventDefault(); drop.classList.add('over'); }, { signal: sig }));
  ['dragleave', 'drop'].forEach(t => drop.addEventListener(t, e => { e.preventDefault(); drop.classList.remove('over'); }, { signal: sig }));
  drop.addEventListener('drop', e => bAdd([...(e.dataTransfer?.files || [])]), { signal: sig });

  // leaving Print Press ends this view's listeners
  addEventListener('hashchange', () => { if (!location.hash.startsWith('#/core17')) { viewAbort?.abort(); if (V === v) V = null; } }, { signal: sig });

  showTab(tab);
  renderSources(project);
  // a design waiting from Core 12, or one sent from Core 83's Gallery
  const waiting = takeDesign();
  if (waiting) { showTab('one'); busy(true, 'Opening the design…'); const ok = await loadBlob(waiting.blob, waiting.name, ''); busy(false, ok ? `${waiting.name} from Core 12 is the design. Pick a product.` : ''); }
  else if (query?.gal && br) { const id = String(query.gal).slice(0, 80); showTab('one'); await openGallery(id, 'Gallery image'); renderSources(project); }
  else if (!S.src && br?.takePending) { const p = br.takePending(); if (p?.id) { showTab('one'); await openGallery(p.id, p.title || 'Gallery image'); renderSources(project); } }
}
