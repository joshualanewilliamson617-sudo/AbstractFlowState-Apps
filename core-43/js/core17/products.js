// Core 17 (Print Press): the products, their print sizes, and the math behind each print file.
// Moved here from Core 83's Gallery > Merch print, unchanged in what it makes. Nothing in this
// file touches the page, so it can be checked on its own.

// Print areas are typical print-on-demand sizes at their usual resolution. Printers differ, so the
// page says to check their template.
export const PRODUCTS = [
  { id: 'tee',      g: 'Apparel',       name: 'T-shirt front',             w: 12,   h: 16,   dpi: 300, mock: 'tee',     fabric: true },
  { id: 'teechest', g: 'Apparel',       name: 'T-shirt left chest',        w: 4,    h: 4,    dpi: 300, mock: 'chest',   fabric: true },
  { id: 'teeback',  g: 'Apparel',       name: 'T-shirt back',              w: 12,   h: 16,   dpi: 300, mock: 'back',    fabric: true },
  { id: 'hoodie',   g: 'Apparel',       name: 'Hoodie front',              w: 12,   h: 10,   dpi: 300, mock: 'hoodie',  fabric: true },
  { id: 'tote',     g: 'Apparel',       name: 'Tote bag',                  w: 14,   h: 14,   dpi: 300, mock: 'tote',    fabric: true },
  { id: 'hat',      g: 'Apparel',       name: 'Hat front (embroidery)',    w: 4,    h: 1.75, dpi: 300, mock: 'hat',     fabric: true, tip: 'Embroidery works best with bold shapes and a few solid colors. Fine lines and glows won\'t stitch.' },
  { id: 'mug11',    g: 'Drinkware',     name: 'Mug 11 oz, full wrap',      w: 9,    h: 3.5,  dpi: 300, mock: 'mug',     fabric: true, tip: 'The wrap goes all the way around. The middle of the file faces out when the handle is on the right.' },
  { id: 'mug15',    g: 'Drinkware',     name: 'Mug 15 oz, full wrap',      w: 9,    h: 4,    dpi: 300, mock: 'mug',     fabric: true },
  { id: 'tumbler',  g: 'Drinkware',     name: 'Tumbler 20 oz, wrap',       w: 9.25, h: 8.25, dpi: 300, mock: 'tumbler', fabric: true },
  { id: 'sticker3', g: 'Small items',   name: 'Sticker 3 × 3 in',          w: 3,    h: 3,    dpi: 300, mock: 'sticker', sticker: true },
  { id: 'sticker4', g: 'Small items',   name: 'Sticker 4 × 4 in',          w: 4,    h: 4,    dpi: 300, mock: 'sticker', sticker: true },
  { id: 'keychain', g: 'Small items',   name: 'Acrylic keychain 2 × 2 in', w: 2,    h: 2,    dpi: 300, mock: 'keychain' },
  { id: 'button',   g: 'Small items',   name: 'Pin button 1.5 in',         w: 1.85, h: 1.85, dpi: 300, mock: 'button',  margin: 16, tip: 'The outer edge wraps around the back of the button. Keep the design inside the dashed circle.' },
  { id: 'magnet',   g: 'Small items',   name: 'Magnet 3 × 3 in',           w: 3,    h: 3,    dpi: 300, mock: 'paper' },
  { id: 'phone',    g: 'Small items',   name: 'Phone case',                w: 3.2,  h: 6.3,  dpi: 300, mock: 'phone',   fabric: true, tip: 'The camera hole is cut out by the printer. Keep key parts away from the top corner.' },
  { id: 'mousepad', g: 'Small items',   name: 'Mouse pad',                 w: 9.25, h: 7.75, dpi: 300, mock: 'pad',     fabric: true },
  { id: 'bizcard',  g: 'Paper & signs', name: 'Business card',             w: 3.5,  h: 2,    dpi: 300, mock: 'paper',   bleed: .125 },
  { id: 'flyer',    g: 'Paper & signs', name: 'Flyer 8.5 × 11 in',         w: 8.5,  h: 11,   dpi: 300, mock: 'paper',   bleed: .125 },
  { id: 'poster',   g: 'Paper & signs', name: 'Poster 18 × 24 in',         w: 18,   h: 24,   dpi: 200, mock: 'paper' },
  { id: 'banner',   g: 'Paper & signs', name: 'Banner 2 × 6 ft',           w: 72,   h: 24,   dpi: 100, mock: 'banner',  tip: 'Banners are seen from far away, so 100 DPI is normal for them.' },
  { id: 'igpost',   g: 'Online',        name: 'Social post 1080 × 1350',   px: [1080, 1350], mock: 'screen' },
  { id: 'fbcover',  g: 'Online',        name: 'Facebook cover 1640 × 624', px: [1640, 624],  mock: 'screen' },
  { id: 'custom',   g: 'Your own size', name: 'Custom size',               w: 10,   h: 10,   dpi: 300, mock: 'paper' },
];
export const COLORS = [['White', '#f4f4f1'], ['Black', '#151515'], ['Heather gray', '#9b9c9e'], ['Navy', '#1e2a45'], ['Royal blue', '#2a52a6'], ['Red', '#a52222'], ['Forest', '#24492f'], ['Sand', '#d9c8a4'], ['Pink', '#e9a7bb']];
export const PACK_DEFAULT = ['tee', 'teechest', 'mug11', 'sticker3', 'tote', 'hat'];
export const MAX_PX = 42e6;                       // biggest print file made in the browser (pixels)
export const CFG0 = { product: 'tee', bgMode: 'none', tol: 14, edges: true, fileBg: 'transparent', fileColor: '#ffffff', margin: 4, border: true, borderIn: .08, color: '#f4f4f1', biz: '', pack: PACK_DEFAULT, custom: { w: 10, h: 10, dpi: 300 } };

const HEX = /^#[0-9a-f]{6}$/i;
const num = (v, lo, hi, d) => { v = +v; return Number.isFinite(v) ? Math.min(hi, Math.max(lo, v)) : d; };
/** Saved settings, checked field by field so an old or damaged copy can't break the page. */
export function cleanCfg(s) {
  const o = s && typeof s === 'object' ? s : {};
  const c = { ...CFG0, custom: { ...CFG0.custom }, pack: PACK_DEFAULT.slice() };
  if (PRODUCTS.some(p => p.id === o.product)) c.product = o.product;
  if (['none', 'black', 'white', 'pick'].includes(o.bgMode)) c.bgMode = o.bgMode;
  c.tol = num(o.tol, 0, 120, CFG0.tol);
  if (typeof o.edges === 'boolean') c.edges = o.edges;
  if (['transparent', 'white', 'black', 'color'].includes(o.fileBg)) c.fileBg = o.fileBg;
  if (HEX.test(o.fileColor || '')) c.fileColor = o.fileColor;
  c.margin = num(o.margin, 0, 20, CFG0.margin);
  if (typeof o.border === 'boolean') c.border = o.border;
  if (HEX.test(o.color || '')) c.color = o.color;
  if (typeof o.biz === 'string') c.biz = o.biz.slice(0, 60);
  if (Array.isArray(o.pack)) c.pack = o.pack.filter(id => PRODUCTS.some(p => p.id === id && id !== 'custom'));
  if (o.custom && typeof o.custom === 'object') c.custom = { w: num(o.custom.w, .25, 120, 10), h: num(o.custom.h, .25, 120, 10), dpi: num(o.custom.dpi, 72, 600, 300) };
  return c;
}

/** One product with its pixel size worked out. */
export function product(id, cfg) {
  const p = { ...(PRODUCTS.find(x => x.id === id) || PRODUCTS[0]) };
  if (p.id === 'custom') { const c = cfg.custom; p.w = Math.max(.25, +c.w || 10); p.h = Math.max(.25, +c.h || 10); p.dpi = Math.min(600, Math.max(72, +c.dpi || 300)); p.name = `Custom ${p.w} × ${p.h} in`; }
  const b = p.bleed || 0;
  if (p.px) { p.pxW = p.px[0]; p.pxH = p.px[1]; p.dpi = 72; p.digital = true; }
  else { p.pxW = Math.round((p.w + 2 * b) * p.dpi); p.pxH = Math.round((p.h + 2 * b) * p.dpi); }
  p.lowered = false;
  if (p.pxW * p.pxH > MAX_PX) { const k = Math.sqrt(MAX_PX / (p.pxW * p.pxH)); p.pxW = Math.floor(p.pxW * k); p.pxH = Math.floor(p.pxH * k); p.dpi = Math.floor(p.dpi * k); p.lowered = true; }
  p.bleedPx = p.digital ? 0 : Math.round(b * p.dpi);
  p.size = p.digital ? `${p.pxW} × ${p.pxH} px` : `${p.w} × ${p.h} in${b ? ` + ${b} in bleed` : ''} · ${p.pxW} × ${p.pxH} px at ${p.dpi} DPI`;
  return p;
}

/** Where a design of size dw0×dh0 sits on a print canvas W×H. place = {scale, ox, oy, rot}. */
export function layout(P, W, H, design, place, marginPct) {
  const m = (P.margin ?? marginPct) / 100, bl = P.bleedPx * W / P.pxW;
  const sw = (W - 2 * bl) * (1 - 2 * m), sh = (H - 2 * bl) * (1 - 2 * m);
  const rot = ((place.rot % 360) + 360) % 360, side = rot === 90 || rot === 270;
  const dw0 = side ? design.height : design.width, dh0 = side ? design.width : design.height;
  const fit = Math.min(sw / dw0, sh / dh0), s = fit * place.scale;
  return { cx: W / 2 + place.ox * W, cy: H / 2 + place.oy * H, s, rot, dw: design.width * s, dh: design.height * s, bl, sw, sh, fit };
}

/** The scale that makes the design cover the whole safe area (the Fill button). */
export function fillScale(P, design, place, marginPct) {
  const L = layout(P, P.pxW, P.pxH, design, place, marginPct);
  const side = L.rot === 90 || L.rot === 270, dw = side ? design.height : design.width, dh = side ? design.width : design.height;
  return Math.max(L.sw / dw, L.sh / dh) / L.fit;
}

// ---------- Clean-up: lift a background color off the design ----------
/** Color-to-alpha on RGBA pixels: works for black (keeps glows), white, or any picked color. */
export function colorToAlpha(d, key, tol, weight) {
  const lo = tol / 255, span = 1 - lo;
  for (let i = 0, p = 0; i < d.length; i += 4, p++) {
    const w = weight ? weight(p) : 1; if (w <= 0 || d[i + 3] === 0) continue;
    let a = 0;
    for (let c = 0; c < 3; c++) { const v = d[i + c], k = key[c]; const t = v > k ? (v - k) / (255 - k || 1) : v < k ? (k - v) / (k || 1) : 0; if (t > a) a = t; }
    let na = a <= lo ? 0 : (a - lo) / span;
    if (na > 0) { for (let c = 0; c < 3; c++) { const k = key[c], v = d[i + c], u = Math.max(0, Math.min(255, (v - k) / a + k)); d[i + c] = v + (u - v) * w; } }
    na = 1 - w + w * na;                                     // only where the edge mask says background
    d[i + 3] = Math.round(d[i + 3] * na);
  }
}
/** Which pixels of a w×h RGBA image touch the outside edge through background-colored pixels. */
export function edgeFill(d, w, h, key, tol) {
  const n = w * h, seen = new Uint8Array(n), q = new Int32Array(n), lim = Math.max(18, tol * 2.2);
  const near = p => { const i = p * 4; return d[i + 3] < 30 || Math.max(Math.abs(d[i] - key[0]), Math.abs(d[i + 1] - key[1]), Math.abs(d[i + 2] - key[2])) <= lim; };
  let head = 0, tail = 0; const push = p => { if (!seen[p] && near(p)) { seen[p] = 1; q[tail++] = p; } };
  for (let X = 0; X < w; X++) { push(X); push((h - 1) * w + X); } for (let Y = 0; Y < h; Y++) { push(Y * w); push(Y * w + w - 1); }
  while (head < tail) { const p = q[head++], X = p % w, Y = (p / w) | 0; if (X > 0) push(p - 1); if (X < w - 1) push(p + 1); if (Y > 0) push(p - w); if (Y < h - 1) push(p + w); }
  // soften the mask edge by one cell so cut-outs don't look jagged
  const soft = new Float32Array(n);
  for (let Y = 0; Y < h; Y++) for (let X = 0; X < w; X++) { let s = 0, m = 0; for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) { const xx = X + dx, yy = Y + dy; if (xx < 0 || yy < 0 || xx >= w || yy >= h) continue; s += seen[yy * w + xx]; m++; } soft[Y * w + X] = s / m; }
  return { w, h, m: soft };
}
export function maskWeight(mask, W, H) {
  return p => { const X = (p % W) * mask.w / W, Y = ((p / W) | 0) * mask.h / H, x0 = Math.min(mask.w - 1, X | 0), y0 = Math.min(mask.h - 1, Y | 0); return mask.m[y0 * mask.w + x0]; };
}
/** The bounds of what's visible (alpha > 10). Returns null when the image is all clear. */
export function visibleBox(d, w, h) {
  let x0 = w, y0 = h, x1 = -1, y1 = -1; const step = w * h > 4e6 ? 2 : 1;
  for (let Y = 0; Y < h; Y += step) for (let X = 0; X < w; X += step) { if (d[(Y * w + X) * 4 + 3] > 10) { if (X < x0) x0 = X; if (X > x1) x1 = X; if (Y < y0) y0 = Y; if (Y > y1) y1 = Y; } }
  if (x1 < 0) return null;
  return { x0: Math.max(0, x0 - step), y0: Math.max(0, y0 - step), x1: Math.min(w - 1, x1 + step), y1: Math.min(h - 1, y1 + step) };
}
/** Print Prep's black knock-out: black turns see-through, glows stay soft. */
export function knockOut(d, lo) {
  const span = 255 - lo;
  for (let i = 0; i < d.length; i += 4) {
    const r = d[i], g = d[i + 1], b = d[i + 2], m = Math.max(r, g, b);
    if (m <= lo) { d[i + 3] = 0; continue; }
    const k = 255 / m;
    d[i] = Math.min(255, r * k); d[i + 1] = Math.min(255, g * k); d[i + 2] = Math.min(255, b * k);
    d[i + 3] = Math.round(((m - lo) / span) * d[i + 3]);
  }
}

// ---------- Files: a PNG with its DPI written in ----------
const CRC = (() => { const t = new Uint32Array(256); for (let n = 0; n < 256; n++) { let c = n; for (let k = 0; k < 8; k++) c = c & 1 ? 0xEDB88320 ^ (c >>> 1) : c >>> 1; t[n] = c >>> 0; } return t; })();
export function crc(u8, start = 0, end = u8.length) { let c = 0xFFFFFFFF; for (let i = start; i < end; i++) c = CRC[(c ^ u8[i]) & 255] ^ (c >>> 8); return (c ^ 0xFFFFFFFF) >>> 0; }
/** Put a pHYs chunk (pixels per meter) right after the PNG's header chunk. */
export function pngWithDpi(src, dpi) {
  if (!dpi || src.length < 33 || src[12] !== 73 || src[13] !== 72) return src;   // not IHDR first: leave it be
  const ppm = Math.round(dpi / .0254), ch = new Uint8Array(21), dv = new DataView(ch.buffer);
  dv.setUint32(0, 9); ch.set([112, 72, 89, 115], 4); dv.setUint32(8, ppm); dv.setUint32(12, ppm); ch[16] = 1; dv.setUint32(17, crc(ch, 4, 17));
  const out = new Uint8Array(src.length + 21); out.set(src.subarray(0, 33)); out.set(ch, 33); out.set(src.subarray(33), 54);
  return out;
}

// ---------- How sharp the print will be ----------
/** effective DPI → the line shown under the preview. */
export function qualityLine(P, eff) {
  if (P.digital) {
    const st = eff >= P.dpi ? 'Sharp on screens' : eff >= P.dpi * .7 ? 'Fine on screens' : 'Will look soft';
    return { st, cls: eff >= P.dpi * .7 ? 'ok' : 'bad' };
  }
  if (eff >= Math.min(300, P.dpi)) return { st: 'Print-ready', cls: 'ok' };
  if (eff >= Math.min(150, P.dpi * .6)) return { st: `Prints at about ${eff} DPI: fine for most shirts and mugs, soft up close`, cls: 'warn' };
  return { st: `Only about ${eff} DPI: it will print blurry. Use a bigger image, or make the design smaller.`, cls: 'bad' };
}

export const slug = s => (s || '').replace(/[^\w\- ]+/g, '').trim().replace(/\s+/g, '-').slice(0, 40);
/** A file name the ZIP writer accepts: letters, numbers, dot, dash and underscore only. */
export const safeName = s => String(s || 'file').replace(/[^A-Za-z0-9._-]+/g, '_').replace(/^[._]+/, '').slice(0, 120) || 'file';

// ---------- Batch (Print Prep): three products, fitted and checked ----------
export const PRESETS = {
  shirt:  { name: 'shirt',     w: 3600, h: 4800, inW: 12,   inH: 16,   bg: 'transparent', label: '12 × 16 in shirt print area' },
  poster: { name: 'poster',    w: 5400, h: 7200, inW: 18,   inH: 24,   bg: 'black',       label: '18 × 24 in poster' },
  wall:   { name: 'wallpaper', w: 1440, h: 3200, inW: null, inH: null, bg: 'black',       label: 'Phone screen' },
};
export function fitScale(P, it, margin) { const m = margin / 100; return Math.min(P.w * (1 - 2 * m) / it.w, P.h * (1 - 2 * m) / it.h); }
export function statusOf(P, it, margin) {
  if (!it.w) return { key: 'wait', text: 'Reading…', cls: '' };
  const s = fitScale(P, it, margin);
  if (s <= 1.0001) return { key: 'ok', text: 'Print-ready', cls: 'ok' };
  if (s <= 2) return { key: 'up', text: 'Upscale ' + s.toFixed(1) + '× first', cls: 'warn' };
  return { key: 'small', text: 'Too small to print: digital only', cls: 'bad' };
}
export function detail(P, it, margin) {
  if (!it.w) return '';
  const s = fitScale(P, it, margin);
  let t = it.w + ' × ' + it.h + ' px';
  if (P.inW) { const dpi = Math.round(300 / s); t += ', prints at ' + (dpi >= 300 ? '300+' : dpi) + ' DPI'; }
  return t;
}
