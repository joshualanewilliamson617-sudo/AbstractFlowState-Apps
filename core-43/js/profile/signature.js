// Signatures: drawn with a finger, stylus or mouse (pointer events, smooth on touch), or typed in a
// handwriting font. Both are saved as a PNG data URL (for documents and PDFs) plus SVG.
import { fontFiles } from '../kits/fonts.js';
import { esc } from '../core/util.js';

export const SIG_FONTS = { script1: 'Dancing Script', script2: 'Caveat', script3: 'Great Vibes' };

/** Drawing pad on a <canvas>. Returns { clear, isEmpty, toPng, toSvg, undo, destroy }. */
export function createSigPad(canvas, { ink = '#111111', onChange } = {}) {
  const ctx = canvas.getContext('2d');
  let strokes = [], cur = null, dpr = 1;
  function size() {
    dpr = Math.max(1, Math.min(3, devicePixelRatio || 1));
    const r = canvas.getBoundingClientRect();
    canvas.width = Math.round(r.width * dpr); canvas.height = Math.round(r.height * dpr);
    redraw();
  }
  function line(st) {
    if (st.length < 2) { const [x, y] = st[0]; ctx.beginPath(); ctx.arc(x * dpr, y * dpr, 1.4 * dpr, 0, 7); ctx.fill(); return; }
    ctx.beginPath(); ctx.moveTo(st[0][0] * dpr, st[0][1] * dpr);
    for (let i = 1; i < st.length - 1; i++) { const mx = (st[i][0] + st[i + 1][0]) / 2, my = (st[i][1] + st[i + 1][1]) / 2; ctx.quadraticCurveTo(st[i][0] * dpr, st[i][1] * dpr, mx * dpr, my * dpr); }
    const l = st[st.length - 1]; ctx.lineTo(l[0] * dpr, l[1] * dpr); ctx.stroke();
  }
  function redraw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.lineWidth = 2.4 * dpr; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.strokeStyle = ink; ctx.fillStyle = ink;
    strokes.forEach(line);
  }
  const pt = e => { const r = canvas.getBoundingClientRect(); return [Math.round((e.clientX - r.left) * 10) / 10, Math.round((e.clientY - r.top) * 10) / 10]; };
  const down = e => { e.preventDefault(); canvas.setPointerCapture(e.pointerId); cur = [pt(e)]; strokes.push(cur); redraw(); };
  const move = e => { if (!cur) return; e.preventDefault(); const evs = e.getCoalescedEvents?.() || [e]; for (const ev of evs) cur.push(pt(ev)); redraw(); };
  const up = () => { if (cur) { cur = null; onChange?.(); } };
  canvas.addEventListener('pointerdown', down); canvas.addEventListener('pointermove', move);
  canvas.addEventListener('pointerup', up); canvas.addEventListener('pointercancel', up);
  const ro = new ResizeObserver(size); ro.observe(canvas);
  size();
  return {
    clear() { strokes = []; redraw(); onChange?.(); },
    undo() { strokes.pop(); redraw(); onChange?.(); },
    isEmpty: () => !strokes.some(s => s.length > 1),
    toPng() { return trimmedPng(canvas); },
    toSvg() {
      const r = canvas.getBoundingClientRect();
      const d = strokes.map(s => 'M' + s.map(p => p.join(' ')).join(' L')).join(' ');
      return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${Math.round(r.width)} ${Math.round(r.height)}"><path d="${d}" fill="none" stroke="${ink}" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
    },
    destroy() { ro.disconnect(); },
  };
}

/** Crop transparent edges and return a PNG data URL. */
function trimmedPng(src) {
  const g = src.getContext('2d'); const { width: w, height: h } = src; const d = g.getImageData(0, 0, w, h).data;
  let x0 = w, y0 = h, x1 = 0, y1 = 0;
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) if (d[(y * w + x) * 4 + 3] > 8) { if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y; }
  if (x1 < x0) return '';
  const pad = 8, c = document.createElement('canvas'); c.width = x1 - x0 + pad * 2; c.height = y1 - y0 + pad * 2;
  c.getContext('2d').drawImage(src, x0 - pad, y0 - pad, c.width, c.height, 0, 0, c.width, c.height);
  return c.toDataURL('image/png');
}

/** Load a handwriting font into the page (once) so canvas can draw with it. */
const loaded = new Map();
export function loadSigFont(family) {
  if (!loaded.has(family)) {
    const f = fontFiles(family)[0];
    const face = new FontFace(family, `url(${new URL(f.url, location.href).href})`, { weight: f.weight });
    loaded.set(family, face.load().then(ff => { document.fonts.add(ff); return ff; }));
  }
  return loaded.get(family);
}

/** Typed signature → { png, svg }. */
export async function typedSignature(text, fontKey = 'script1', ink = '#111111') {
  const family = SIG_FONTS[fontKey] || SIG_FONTS.script1;
  await loadSigFont(family);
  const size = 64, c = document.createElement('canvas'), g = c.getContext('2d');
  g.font = `600 ${size}px "${family}"`; const w = Math.ceil(g.measureText(text).width) + 40;
  c.width = Math.max(80, w); c.height = Math.round(size * 1.6);
  g.font = `600 ${size}px "${family}"`; g.fillStyle = ink; g.textBaseline = 'middle'; g.fillText(text, 20, c.height / 2);
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${c.width} ${c.height}"><text x="20" y="${c.height / 2}" dominant-baseline="middle" font-family="${esc(family)}, cursive" font-weight="600" font-size="${size}" fill="${ink}">${esc(text)}</text></svg>`;
  return { png: trimmedPng(c), svg };
}
