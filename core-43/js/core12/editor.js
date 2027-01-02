// Core 12 (Glyphora) glyph editor: the outline window. Laid out like the FontForge picture Lane
// saved: a tool palette and a Layers box (Guide, Back, Fore) down the left, the drawing area with
// the font's measure lines, and the glyph's own controls along the top.
// Tools: select and move points, pen (tap = corner, drag = curve), brush (pen tablet pressure),
// grid squares, erase squares, hand (move the view), guide (measurement columns and rows).
import { icon } from '../ui/icons.js';
import { esc } from '../core/util.js';
import { toast } from '../ui/dom.js';
import { flatten, pointInPoly, strokeToContour, cellsToContours, transformContours, bbox, eachPoint } from './geom.js';
import { contoursPath, glyphPath } from './draw.js';
import { charLabel, cpHex, hasInk } from './store12.js';

const TOOLS = [
  ['select', 'pointer', 'Select and move points (V)'],
  ['pen', 'pen', 'Pen: tap for a corner, drag for a curve (P)'],
  ['brush', 'brush', 'Brush: draw with a pen tablet or finger (B)'],
  ['cells', 'squares', 'Grid squares: fill squares (S)'],
  ['erase', 'eraser', 'Erase squares (E)'],
  ['hand', 'hand', 'Hand: move the view (H)'],
  ['guide', 'ruler', 'Guide: add measurement columns and rows (G)'],
];
const clone = v => (v == null ? v : JSON.parse(JSON.stringify(v)));
let clipboard = null; // copy and paste between glyphs (this visit)

/**
 * host: element to draw into. opts: { font, getKey(), setKey(key), changed(), keys() }.
 * Returns { show(key), resize(), destroy(), finishPen() }.
 */
export function mountEditor(host, opts) {
  const { font } = opts;
  host.innerHTML = `
  <div class="c12-ed">
    <div class="c12-bar">
      <button class="btn sm icon" type="button" data-act="prev" aria-label="Previous character">${icon('arrowL')}</button>
      <span class="c12-glabel" data-glabel aria-live="polite"></span>
      <button class="btn sm icon" type="button" data-act="next" aria-label="Next character">${icon('arrowR')}</button>
      <label class="c12-num">Width <input class="input" type="number" inputmode="numeric" step="1" min="0" max="20000" data-adv aria-label="Advance width in font units"></label>
      <span class="spacer"></span>
      <button class="btn sm icon" type="button" data-act="undo" aria-label="Undo">${icon('undo')}</button>
      <button class="btn sm icon" type="button" data-act="redo" aria-label="Redo">${icon('redo')}</button>
      <button class="btn sm icon" type="button" data-act="zoomout" aria-label="Zoom out">${icon('zoomout')}</button>
      <button class="btn sm icon" type="button" data-act="fit" aria-label="Fit the glyph in view">${icon('fit')}</button>
      <button class="btn sm icon" type="button" data-act="zoomin" aria-label="Zoom in">${icon('zoomin')}</button>
    </div>
    <div class="c12-body">
      <div class="c12-palette" role="toolbar" aria-label="Drawing tools">
        ${TOOLS.map(([id, ic, label]) => `<button class="btn sm icon" type="button" data-tool="${id}" aria-label="${esc(label)}" title="${esc(label)}">${icon(ic)}</button>`).join('')}
        <div class="c12-layers" role="group" aria-label="Layers">
          <span class="k">Layers</span>
          <label class="check"><input type="checkbox" data-layer="guides" checked><span>Guide</span></label>
          <label class="check"><input type="checkbox" data-layer="back" checked><span>Back</span></label>
          <label class="check"><input type="checkbox" data-layer="fore" checked><span>Fore</span></label>
          <label class="check"><input type="checkbox" data-layer="fill"><span>Solid</span></label>
        </div>
      </div>
      <div class="c12-stage" data-stage><canvas data-cv aria-label="Glyph drawing area"></canvas><div class="c12-tip" data-tip></div></div>
    </div>
    <div class="c12-opts" data-opts></div>
  </div>`;
  const $ = s => host.querySelector(s);
  const cv = $('[data-cv]'), stage = $('[data-stage]'), ctx = cv.getContext('2d');
  let g = null, key = '', tool = 'select', W = 0, H = 0, dpr = 1;
  const view = { s: 0.5, ox: 0, oy: 0 };
  const layers = { guides: true, back: true, fore: true, fill: false };
  const brush = { width: 90, pressure: true };
  let guideAxis = 'x', moveBack = false, divideN = 4;
  let sel = new Set();             // "contourIndex:pointIndex"
  let penCi = null;                // contour the pen is drawing
  let op = null;                   // current drag
  const pointers = new Map();
  let pinch = null, lastTap = { t: 0, id: '' };
  const hist = new Map();          // key -> { undo: [], redo: [] }
  const backImg = new Map();       // data URL -> Image

  // ---------- helpers ----------
  const tx = u => view.ox + u * view.s, ty = v => view.oy - v * view.s;
  const ux = X => (X - view.ox) / view.s, uy = Y => (view.oy - Y) / view.s;
  const light = () => document.documentElement.dataset.mode === 'light';
  const col = () => light()
    ? { bg: '#FFFFFF', grid: 'rgba(0,0,0,.06)', grid5: 'rgba(0,0,0,.12)', metric: 'rgba(0,0,0,.45)', guide: '#2B6FD6', fill: 'rgba(0,0,0,.16)', solid: '#000', line: '#000', pt: '#000', ptFill: '#fff', sel: '#D0302A', handle: '#6A6F76', cell: 'rgba(0,0,0,.08)', txt: 'rgba(0,0,0,.6)' }
    : { bg: '#0A0A0A', grid: 'rgba(255,255,255,.06)', grid5: 'rgba(255,255,255,.12)', metric: 'rgba(255,255,255,.5)', guide: '#6FA8FF', fill: 'rgba(255,255,255,.18)', solid: '#fff', line: '#fff', pt: '#fff', ptFill: '#0A0A0A', sel: '#FF6B5E', handle: '#9AA0A8', cell: 'rgba(255,255,255,.08)', txt: 'rgba(255,255,255,.65)' };
  const tol = () => (matchMedia('(pointer:coarse)').matches ? 20 : 11);
  const gridSize = () => Math.max(2, font.grid?.size || 50);
  const cellSize = () => (g?.cells?.list?.length ? g.cells.size : gridSize());
  const H0 = () => hist.get(key) || (hist.set(key, { undo: [], redo: [] }), hist.get(key));
  const snapVal = (v, axis) => {
    if (!font.grid?.snap) return Math.round(v);
    // measure lines and guides pull first (within a few pixels), then the grid
    const lines = axis === 'x' ? [0, g.adv, ...font.guides.filter(q => q.axis === 'x').map(q => q.pos)]
      : [0, font.xHeight, font.capHeight, font.ascent, -font.descent, ...font.guides.filter(q => q.axis === 'y').map(q => q.pos)];
    for (const L of lines) if (Math.abs(L - v) * view.s < 7) return L;
    const gs = gridSize(); return Math.round(v / gs) * gs;
  };
  const snap = p => ({ x: snapVal(p.x, 'x'), y: snapVal(p.y, 'y') });

  function snapshot() { return { contours: clone(g.contours), cells: clone(g.cells), adv: g.adv, back: g.back, backBox: clone(g.backBox), backOpacity: g.backOpacity, guides: clone(font.guides) }; }
  function pushUndo() { const h = H0(); h.undo.push(snapshot()); if (h.undo.length > 100) h.undo.shift(); h.redo.length = 0; paintBar(); }
  function restore(s) { g.contours = s.contours; g.cells = s.cells; g.adv = s.adv; g.back = s.back; g.backBox = s.backBox; g.backOpacity = s.backOpacity; font.guides = s.guides; sel.clear(); penCi = null; }
  function undo() { const h = H0(); if (!h.undo.length) return; finishPen(true); h.redo.push(snapshot()); restore(h.undo.pop()); changed(); }
  function redo() { const h = H0(); if (!h.redo.length) return; h.undo.push(snapshot()); restore(h.redo.pop()); changed(); }
  function changed() { opts.changed(); paintBar(); paintOpts(); draw(); }

  // ---------- size and view ----------
  function resize() {
    const r = stage.getBoundingClientRect();
    dpr = Math.min(3, devicePixelRatio || 1);
    const nw = Math.max(200, Math.round(r.width)), nh = Math.max(240, Math.round(r.height));
    const first = !W;
    if (!first) { view.ox += (nw - W) / 2; view.oy += (nh - H) / 2; }
    W = nw; H = nh; cv.width = W * dpr; cv.height = H * dpr; cv.style.width = W + 'px'; cv.style.height = H + 'px';
    if (first) fit(); else draw();
  }
  function fit() {
    if (!g) return;
    const pts = []; eachPoint(g.contours, p => pts.push(p));
    if (g.cells?.list?.length) for (const s of g.cells.list) { const [c, r] = s.split(',').map(Number); pts.push({ x: c * g.cells.size, y: r * g.cells.size }, { x: (c + 1) * g.cells.size, y: (r + 1) * g.cells.size }); }
    const b = bbox(pts) || { x0: 0, y0: 0, x1: 0, y1: 0 };
    const x0 = Math.min(0, b.x0), x1 = Math.max(g.adv || font.em / 2, b.x1), y0 = Math.min(-font.descent, b.y0), y1 = Math.max(font.ascent, b.y1);
    view.s = Math.min(W / ((x1 - x0) * 1.3), H / ((y1 - y0) * 1.2));
    view.ox = W / 2 - (x0 + x1) / 2 * view.s; view.oy = H / 2 + (y0 + y1) / 2 * view.s;
    draw();
  }
  function zoomAt(f, X = W / 2, Y = H / 2) {
    const ns = Math.max(0.02, Math.min(40, view.s * f)), k = ns / view.s;
    view.ox = X - (X - view.ox) * k; view.oy = Y - (Y - view.oy) * k; view.s = ns; draw();
  }

  // ---------- drawing ----------
  function draw() {
    if (!g || !W) return;
    const c = col();
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.fillStyle = c.bg; ctx.fillRect(0, 0, W, H);
    const u0 = ux(0), u1 = ux(W), v0 = uy(H), v1 = uy(0);
    // back layer: the trace image
    if (layers.back && g.back) {
      const im = backImage(g.back);
      if (im.complete && im.naturalWidth) {
        const b = g.backBox || defaultBackBox(im);
        ctx.globalAlpha = g.backOpacity ?? 0.35; ctx.drawImage(im, tx(b.x), ty(b.y + b.h), b.w * view.s, b.h * view.s); ctx.globalAlpha = 1;
        if (moveBack) { ctx.strokeStyle = c.guide; ctx.setLineDash([6, 4]); ctx.strokeRect(tx(b.x), ty(b.y + b.h), b.w * view.s, b.h * view.s); ctx.setLineDash([]); }
      }
    }
    // grid
    if (layers.guides && font.grid?.show) {
      let st = gridSize(); while (st * view.s < 7) st *= 2;
      ctx.lineWidth = 1;
      for (let x = Math.floor(u0 / st) * st; x <= u1; x += st) { ctx.strokeStyle = Math.round(x / st) % 5 === 0 ? c.grid5 : c.grid; line(tx(x), 0, tx(x), H); }
      for (let y = Math.floor(v0 / st) * st; y <= v1; y += st) { ctx.strokeStyle = Math.round(y / st) % 5 === 0 ? c.grid5 : c.grid; line(0, ty(y), W, ty(y)); }
    }
    // squares
    if (g.cells?.list?.length && layers.fore) {
      ctx.fillStyle = layers.fill ? c.solid : c.cell; const z = g.cells.size;
      for (const s of g.cells.list) { const [cc, rr] = s.split(',').map(Number); ctx.fillRect(tx(cc * z), ty((rr + 1) * z), z * view.s + 0.5, z * view.s + 0.5); }
    }
    // measure lines and guides
    if (layers.guides) {
      ctx.font = '11px "Space Mono", ui-monospace, monospace'; ctx.lineWidth = 1;
      const hl = (y, label, strong) => { ctx.strokeStyle = c.metric; ctx.setLineDash(strong ? [] : [5, 5]); line(0, ty(y), W, ty(y)); ctx.setLineDash([]); ctx.fillStyle = c.txt; ctx.fillText(label, 6, ty(y) - 4); };
      hl(0, 'Baseline 0', true); hl(font.xHeight, `x-height ${font.xHeight}`); hl(font.capHeight, `Cap height ${font.capHeight}`);
      hl(font.ascent, `Ascender ${font.ascent}`); hl(-font.descent, `Descender -${font.descent}`);
      ctx.strokeStyle = c.metric; line(tx(0), 0, tx(0), H);
      ctx.lineWidth = 2; line(tx(g.adv), 0, tx(g.adv), H); ctx.lineWidth = 1;
      ctx.fillStyle = c.txt; ctx.fillText(`Width ${g.adv}`, tx(g.adv) + 5, 14);
      ctx.strokeStyle = c.guide; ctx.fillStyle = c.guide;
      for (const q of font.guides) {
        if (q.axis === 'x') { line(tx(q.pos), 0, tx(q.pos), H); ctx.save(); ctx.translate(tx(q.pos) + 4, H - 8); ctx.rotate(-Math.PI / 2); ctx.fillText(`${q.label || 'Column'} ${q.pos}`, 0, 0); ctx.restore(); }
        else { line(0, ty(q.pos), W, ty(q.pos)); ctx.fillText(`${q.label || 'Row'} ${q.pos}`, W - 8 - ctx.measureText(`${q.label || 'Row'} ${q.pos}`).width, ty(q.pos) - 4); }
      }
    }
    // fore: the outlines
    if (layers.fore) {
      const filled = glyphPath(g, tx, ty);
      ctx.fillStyle = layers.fill ? c.solid : c.fill; ctx.fill(filled, 'nonzero');
      if (!layers.fill) {
        ctx.strokeStyle = c.line; ctx.lineWidth = 1.5; ctx.stroke(contoursPath(g.contours, tx, ty));
        drawPoints(c);
      }
    }
    // live brush stroke and marquee
    if (op?.type === 'brush' && op.samples.length) {
      ctx.strokeStyle = c.sel; ctx.lineCap = ctx.lineJoin = 'round';
      for (let i = 1; i < op.samples.length; i++) { const a = op.samples[i - 1], b = op.samples[i]; ctx.lineWidth = Math.max(1, brush.width * view.s * (op.usePressure ? Math.max(0.2, b.p) : 1)); line(tx(a.x), ty(a.y), tx(b.x), ty(b.y)); }
    }
    if (op?.type === 'marquee') { ctx.strokeStyle = c.sel; ctx.setLineDash([4, 4]); ctx.strokeRect(op.x0, op.y0, op.x1 - op.x0, op.y1 - op.y0); ctx.setLineDash([]); }
  }
  function line(a, b, c2, d) { ctx.beginPath(); ctx.moveTo(Math.round(a) + 0.5, Math.round(b) + 0.5); ctx.lineTo(Math.round(c2) + 0.5, Math.round(d) + 0.5); ctx.stroke(); }
  function drawPoints(c) {
    g.contours.forEach((ct, ci) => {
      ct.pts.forEach((p, pi) => {
        const on = sel.has(ci + ':' + pi);
        if (on || ci === penCi) for (const h of [p.in, p.out]) if (h) {
          ctx.strokeStyle = c.handle; ctx.lineWidth = 1; line(tx(p.x), ty(p.y), tx(h.x), ty(h.y));
          ctx.beginPath(); ctx.arc(tx(h.x), ty(h.y), 4, 0, 7); ctx.fillStyle = c.handle; ctx.fill();
        }
        const X = tx(p.x), Y = ty(p.y), r = pi === 0 ? 5.5 : 4.5;
        ctx.beginPath(); if (p.smooth) ctx.arc(X, Y, r, 0, 7); else ctx.rect(X - r, Y - r, r * 2, r * 2);
        ctx.fillStyle = on ? c.sel : c.ptFill; ctx.fill(); ctx.strokeStyle = on ? c.sel : c.pt; ctx.lineWidth = 1.5; ctx.stroke();
      });
    });
  }
  function backImage(src) {
    let im = backImg.get(src);
    if (!im) { im = new Image(); im.onload = () => draw(); im.src = src; backImg.set(src, im); }
    return im;
  }
  function defaultBackBox(im) {
    const h = font.ascent + font.descent, w = h * im.naturalWidth / im.naturalHeight;
    return { x: Math.round(g.adv / 2 - w / 2), y: -font.descent, w: Math.round(w), h };
  }

  // ---------- hit tests ----------
  function hitPoint(X, Y) {
    const t = tol(); let best = null, bd = t;
    g.contours.forEach((ct, ci) => ct.pts.forEach((p, pi) => { const d = Math.hypot(tx(p.x) - X, ty(p.y) - Y); if (d <= bd) { bd = d; best = { ci, pi }; } }));
    return best;
  }
  function hitHandle(X, Y) {
    const t = tol(); let best = null, bd = t;
    g.contours.forEach((ct, ci) => ct.pts.forEach((p, pi) => {
      if (!sel.has(ci + ':' + pi) && ci !== penCi) return;
      for (const side of ['in', 'out']) { const h = p[side]; if (!h) continue; const d = Math.hypot(tx(h.x) - X, ty(h.y) - Y); if (d <= bd) { bd = d; best = { ci, pi, side }; } }
    }));
    return best;
  }
  function hitContour(u) {
    for (let ci = g.contours.length - 1; ci >= 0; ci--) { const ct = g.contours[ci]; if (ct.closed !== false && ct.pts.length > 2 && pointInPoly(u, flatten(ct, 12))) return ci; }
    return -1;
  }
  function hitGuide(X, Y) {
    const t = tol();
    for (const q of font.guides) if (q.axis === 'x' ? Math.abs(tx(q.pos) - X) < t : Math.abs(ty(q.pos) - Y) < t) return q;
    return null;
  }

  // ---------- pointer input ----------
  const evPos = e => { const r = cv.getBoundingClientRect(); return { X: e.clientX - r.left, Y: e.clientY - r.top }; };
  cv.addEventListener('pointerdown', (e) => {
    if (!g) return;
    cv.setPointerCapture?.(e.pointerId);
    pointers.set(e.pointerId, evPos(e));
    if (pointers.size === 2) { cancelOp(); startPinch(); return; }
    if (pointers.size > 2) return;
    e.preventDefault();
    const { X, Y } = evPos(e), u = { x: ux(X), y: uy(Y) };
    if (tool === 'hand' || e.button === 1) { op = { type: 'pan', X, Y, ox: view.ox, oy: view.oy }; return; }
    if (tool === 'brush') {
      pushUndo(); const isPen = e.pointerType === 'pen';
      op = { type: 'brush', samples: [{ ...u, p: isPen ? Math.max(0.05, e.pressure || 0.5) : 1 }], usePressure: brush.pressure && isPen };
      draw(); return;
    }
    if (tool === 'cells' || tool === 'erase') { pushUndo(); op = { type: 'cells', erase: tool === 'erase', set: new Set(g.cells?.list || []) }; paintCell(u); return; }
    if (tool === 'guide') {
      const hit = hitGuide(X, Y); pushUndo();
      if (hit) { op = { type: 'guide', q: hit }; return; }
      const n = font.guides.filter(q => q.axis === guideAxis).length + 1;
      const q = { id: 'g' + Date.now().toString(36) + n, axis: guideAxis, pos: snapVal(guideAxis === 'x' ? u.x : u.y, guideAxis), label: guideAxis === 'x' ? `Column ${n}` : `Row ${n}` };
      font.guides.push(q); op = { type: 'guide', q }; changed(); return;
    }
    if (tool === 'pen') { penDown(u, X, Y); return; }
    // select tool
    const hh = hitHandle(X, Y);
    if (hh) { pushUndo(); op = { type: 'handle', ...hh }; return; }
    const hp = hitPoint(X, Y);
    if (hp) {
      const id = hp.ci + ':' + hp.pi, now = performance.now();
      if (lastTap.id === id && now - lastTap.t < 350) { lastTap = { t: 0, id: '' }; toggleSmooth([id]); return; }
      lastTap = { t: now, id };
      if (e.shiftKey) { sel.has(id) ? sel.delete(id) : sel.add(id); draw(); paintOpts(); return; }
      if (!sel.has(id)) { sel = new Set([id]); }
      startMove(u, hp); return;
    }
    if (Math.abs(tx(g.adv) - X) < tol()) { pushUndo(); op = { type: 'adv' }; return; }
    if (layers.guides) { const q = hitGuide(X, Y); if (q) { pushUndo(); op = { type: 'guide', q }; return; } }
    if (moveBack && g.back && g.backBox) {
      const b = g.backBox; if (u.x >= b.x && u.x <= b.x + b.w && u.y >= b.y && u.y <= b.y + b.h) { pushUndo(); op = { type: 'back', u, b0: { ...b } }; return; }
    }
    const ci = hitContour(u);
    if (ci >= 0) {
      const ids = g.contours[ci].pts.map((_, pi) => ci + ':' + pi);
      if (e.shiftKey) ids.forEach(i => sel.add(i)); else if (!ids.every(i => sel.has(i))) sel = new Set(ids);
      startMove(u, { ci, pi: 0 }); return;
    }
    if (!e.shiftKey) sel.clear();
    op = { type: 'marquee', x0: X, y0: Y, x1: X, y1: Y, add: e.shiftKey }; draw(); paintOpts();
  });
  cv.addEventListener('pointermove', (e) => {
    if (!pointers.has(e.pointerId)) return;
    pointers.set(e.pointerId, evPos(e));
    if (pinch) { movePinch(); return; }
    if (!op) return;
    const { X, Y } = evPos(e), u = { x: ux(X), y: uy(Y) };
    switch (op.type) {
      case 'pan': view.ox = op.ox + X - op.X; view.oy = op.oy + Y - op.Y; draw(); break;
      case 'brush': {
        const evs = e.getCoalescedEvents ? e.getCoalescedEvents() : [e];
        for (const ev of (evs.length ? evs : [e])) {
          const p = evPos(ev), q = { x: ux(p.X), y: uy(p.Y), p: ev.pointerType === 'pen' ? Math.max(0.05, ev.pressure || 0.5) : 1 };
          const last = op.samples[op.samples.length - 1];
          if (Math.hypot(q.x - last.x, q.y - last.y) * view.s >= 1.5) op.samples.push(q);
        }
        draw(); break;
      }
      case 'cells': paintCell(u); break;
      case 'guide': op.q.pos = snapVal(op.q.axis === 'x' ? u.x : u.y, op.q.axis); op.moved = true; draw(); break;
      case 'adv': g.adv = Math.max(0, font.grid?.snap ? Math.round(u.x / gridSize()) * gridSize() : Math.round(u.x)); op.moved = true; paintBar(); draw(); break;
      case 'back': { const b = g.backBox; b.x = Math.round(op.b0.x + u.x - op.u.x); b.y = Math.round(op.b0.y + u.y - op.u.y); op.moved = true; draw(); break; }
      case 'move': {
        const t = snap({ x: op.p0.x + u.x - op.u.x, y: op.p0.y + u.y - op.u.y });
        const dx = t.x - op.p0.x, dy = t.y - op.p0.y;
        for (const o of op.orig) { const p = g.contours[o.ci].pts[o.pi]; p.x = o.x + dx; p.y = o.y + dy; if (o.in) p.in = { x: o.in.x + dx, y: o.in.y + dy }; if (o.out) p.out = { x: o.out.x + dx, y: o.out.y + dy }; }
        op.moved = op.moved || dx || dy; draw(); break;
      }
      case 'handle': {
        const p = g.contours[op.ci].pts[op.pi], h = { x: Math.round(u.x), y: Math.round(u.y) };
        p[op.side] = h;
        if (p.smooth) { const other = op.side === 'in' ? 'out' : 'in', o = p[other]; const L = o ? Math.hypot(o.x - p.x, o.y - p.y) : Math.hypot(h.x - p.x, h.y - p.y); const a = Math.atan2(p.y - h.y, p.x - h.x); p[other] = { x: Math.round(p.x + Math.cos(a) * L), y: Math.round(p.y + Math.sin(a) * L) }; }
        op.moved = true; draw(); break;
      }
      case 'pendrag': {
        const p = g.contours[penCi]?.pts[op.pi]; if (!p) break;
        if (Math.hypot(X - op.X, Y - op.Y) > 6) {
          const o = { x: Math.round(u.x), y: Math.round(u.y) };
          p.out = o; p.in = { x: 2 * p.x - o.x, y: 2 * p.y - o.y }; p.smooth = true;
        }
        draw(); break;
      }
      case 'marquee': op.x1 = X; op.y1 = Y; draw(); break;
    }
  });
  const up = (e) => {
    if (!pointers.has(e.pointerId)) return;
    pointers.delete(e.pointerId);
    if (pinch) { if (pointers.size < 2) pinch = null; return; }
    if (!op) return;
    const o = op; op = null;
    switch (o.type) {
      case 'brush': {
        if (o.samples.length) {
          const ct = strokeToContour(o.samples, brush.width, o.usePressure);
          if (ct?.pts?.length >= 3) g.contours.push(ct); else H0().undo.pop();
        }
        changed(); break;
      }
      case 'cells': {
        const list = [...o.set];
        if (list.length) g.cells = { size: g.cells?.list?.length ? g.cells.size : gridSize(), list }; else g.cells = null;
        changed(); break;
      }
      case 'marquee': {
        const x0 = Math.min(o.x0, o.x1), x1 = Math.max(o.x0, o.x1), y0 = Math.min(o.y0, o.y1), y1 = Math.max(o.y0, o.y1);
        if (x1 - x0 > 3 || y1 - y0 > 3) g.contours.forEach((ct, ci) => ct.pts.forEach((p, pi) => { const X = tx(p.x), Y = ty(p.y); if (X >= x0 && X <= x1 && Y >= y0 && Y <= y1) sel.add(ci + ':' + pi); }));
        draw(); paintOpts(); break;
      }
      case 'pan': break;
      case 'pendrag': changed(); break;
      default: if (o.moved || o.type === 'guide') changed(); else { H0().undo.pop(); draw(); paintBar(); }
    }
  };
  cv.addEventListener('pointerup', up);
  cv.addEventListener('pointercancel', (e) => { if (op?.type === 'brush') { op = null; H0().undo.pop(); draw(); } up(e); });
  cv.addEventListener('wheel', (e) => {
    e.preventDefault(); const { X, Y } = evPos(e);
    if (e.ctrlKey || e.metaKey || Math.abs(e.deltaY) > Math.abs(e.deltaX) * 2 && !e.shiftKey) zoomAt(Math.exp(-e.deltaY * (e.ctrlKey ? 0.01 : 0.0015)), X, Y);
    else { view.ox -= e.deltaX; view.oy -= e.deltaY; draw(); }
  }, { passive: false });
  // Safari's own pinch gesture would zoom the whole page; the drawing area handles its own.
  ['gesturestart', 'gesturechange'].forEach(t => cv.addEventListener(t, e => e.preventDefault()));

  function cancelOp() {
    if (!op) return;
    if (['brush', 'cells', 'move', 'handle', 'guide', 'adv', 'back'].includes(op.type)) { const h = H0(); const s = h.undo.pop(); if (s) restore(s); }
    if (op.type === 'pendrag') { /* keep the point */ }
    op = null; draw();
  }
  function startPinch() {
    const [a, b] = [...pointers.values()];
    pinch = { d: Math.hypot(a.X - b.X, a.Y - b.Y) || 1, mx: (a.X + b.X) / 2, my: (a.Y + b.Y) / 2, s: view.s, ox: view.ox, oy: view.oy };
  }
  function movePinch() {
    const [a, b] = [...pointers.values()];
    const d = Math.hypot(a.X - b.X, a.Y - b.Y) || 1, mx = (a.X + b.X) / 2, my = (a.Y + b.Y) / 2;
    const ns = Math.max(0.02, Math.min(40, pinch.s * d / pinch.d)), k = ns / pinch.s;
    view.s = ns; view.ox = mx - (pinch.mx - pinch.ox) * k; view.oy = my - (pinch.my - pinch.oy) * k; draw();
  }
  function startMove(u, hp) {
    pushUndo();
    const orig = [...sel].map(id => { const [ci, pi] = id.split(':').map(Number); const p = g.contours[ci]?.pts[pi]; return p && { ci, pi, x: p.x, y: p.y, in: p.in && { ...p.in }, out: p.out && { ...p.out } }; }).filter(Boolean);
    const p0 = g.contours[hp.ci].pts[hp.pi];
    op = { type: 'move', u, p0: { x: p0.x, y: p0.y }, orig };
    draw(); paintOpts();
  }
  function paintCell(u) {
    const z = cellSize(), k = `${Math.floor(u.x / z)},${Math.floor(u.y / z)}`;
    if (op.erase) op.set.delete(k); else op.set.add(k);
    g.cells = { size: z, list: [...op.set] }; draw();
  }
  function penDown(u, X, Y) {
    pushUndo();
    let ct = penCi != null ? g.contours[penCi] : null;
    if (ct && ct.pts.length >= 3) {
      const f = ct.pts[0];
      if (Math.hypot(tx(f.x) - X, ty(f.y) - Y) <= tol()) { ct.closed = true; penCi = null; changed(); setTip(); return; }
    }
    if (!ct) { ct = { kind: 'pen', closed: false, pts: [] }; g.contours.push(ct); penCi = g.contours.length - 1; sel.clear(); }
    const p = snap(u);
    ct.pts.push({ x: p.x, y: p.y, smooth: false, in: null, out: null });
    op = { type: 'pendrag', pi: ct.pts.length - 1, X, Y };
    draw(); setTip();
  }
  /** End the shape the pen is drawing: closed when it has 3 or more points, removed otherwise. */
  function finishPen(silent = false) {
    if (penCi == null) return;
    const ct = g.contours[penCi];
    if (ct) { if (ct.pts.length >= 3) ct.closed = true; else g.contours.splice(penCi, 1); }
    penCi = null; if (!silent) changed(); setTip();
  }
  function toggleSmooth(ids) {
    if (!ids.length) return;
    pushUndo();
    for (const id of ids) {
      const [ci, pi] = id.split(':').map(Number), ct = g.contours[ci], p = ct?.pts[pi]; if (!p) continue;
      if (p.smooth) { p.smooth = false; continue; }
      const n = ct.pts.length, prev = ct.pts[(pi - 1 + n) % n], next = ct.pts[(pi + 1) % n];
      const dx = next.x - prev.x, dy = next.y - prev.y, L = Math.hypot(dx, dy) || 1;
      const li = Math.hypot(p.x - prev.x, p.y - prev.y) / 3, lo = Math.hypot(next.x - p.x, next.y - p.y) / 3;
      p.in = { x: Math.round(p.x - dx / L * li), y: Math.round(p.y - dy / L * li) };
      p.out = { x: Math.round(p.x + dx / L * lo), y: Math.round(p.y + dy / L * lo) };
      p.smooth = true;
    }
    changed();
  }
  function deleteSelected() {
    if (!sel.size) return;
    pushUndo();
    const byC = new Map(); for (const id of sel) { const [ci, pi] = id.split(':').map(Number); (byC.get(ci) || byC.set(ci, []).get(ci)).push(pi); }
    const dropC = [];
    for (const [ci, pis] of byC) {
      const ct = g.contours[ci]; if (!ct) continue;
      pis.sort((a, b) => b - a).forEach(pi => ct.pts.splice(pi, 1));
      if (ct.pts.length < 3) dropC.push(ci);
    }
    dropC.sort((a, b) => b - a).forEach(ci => g.contours.splice(ci, 1));
    sel.clear(); penCi = null; changed();
  }
  function selectedOrAll() {
    if (sel.size) return [...sel].map(id => id.split(':').map(Number));
    const out = []; g.contours.forEach((ct, ci) => ct.pts.forEach((_, pi) => out.push([ci, pi]))); return out;
  }
  function flip(axis) {
    const list = selectedOrAll(); if (!list.length && !g.cells?.list?.length) return;
    pushUndo();
    const pts = list.map(([ci, pi]) => g.contours[ci].pts[pi]);
    const b = bbox(pts) || { x0: 0, x1: g.adv, y0: 0, y1: font.capHeight };
    const cx = sel.size ? (b.x0 + b.x1) / 2 : g.adv / 2, cy = sel.size ? (b.y0 + b.y1) / 2 : font.capHeight / 2;
    const f = (p) => { if (axis === 'h') p.x = Math.round(2 * cx - p.x); else p.y = Math.round(2 * cy - p.y); };
    for (const p of pts) { f(p); if (p.in) f(p.in); if (p.out) f(p.out); }
    if (!sel.size && g.cells?.list?.length) { // flip the squares with the glyph
      const z = g.cells.size;
      g.cells.list = g.cells.list.map(s => { const [c, r] = s.split(',').map(Number); return axis === 'h' ? `${Math.round((2 * cx) / z) - c - 1},${r}` : `${c},${Math.round((2 * cy) / z) - r - 1}`; });
    }
    changed();
  }
  function nudge(dx, dy) {
    if (!sel.size) return; pushUndo();
    for (const id of sel) { const [ci, pi] = id.split(':').map(Number); const p = g.contours[ci]?.pts[pi]; if (!p) continue; p.x += dx; p.y += dy; if (p.in) { p.in.x += dx; p.in.y += dy; } if (p.out) { p.out.x += dx; p.out.y += dy; } }
    changed();
  }

  // ---------- keyboard ----------
  const onKey = (e) => {
    if (!host.isConnected || !g || host.closest('[hidden]')) return;
    if (/^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName) || e.target.isContentEditable) return;
    const mod = e.metaKey || e.ctrlKey, k = e.key;
    if (mod && k.toLowerCase() === 'z') { e.preventDefault(); e.shiftKey ? redo() : undo(); return; }
    if (mod && k.toLowerCase() === 'y') { e.preventDefault(); redo(); return; }
    if (mod && k.toLowerCase() === 'a') { e.preventDefault(); selectAll(); return; }
    if (mod) return;
    if (k === 'Delete' || k === 'Backspace') { if (sel.size) { e.preventDefault(); deleteSelected(); } return; }
    if (k === 'Escape') { if (penCi != null) finishPen(); else { sel.clear(); draw(); paintOpts(); } return; }
    if (k === 'Enter' && penCi != null) { finishPen(); return; }
    const step = e.shiftKey ? gridSize() : 1;
    if (k === 'ArrowLeft') { e.preventDefault(); nudge(-step, 0); } else if (k === 'ArrowRight') { e.preventDefault(); nudge(step, 0); }
    else if (k === 'ArrowUp') { e.preventDefault(); nudge(0, step); } else if (k === 'ArrowDown') { e.preventDefault(); nudge(0, -step); }
    const map = { v: 'select', p: 'pen', b: 'brush', s: 'cells', e: 'erase', h: 'hand', g: 'guide' };
    if (map[k.toLowerCase()]) setTool(map[k.toLowerCase()]);
  };
  addEventListener('keydown', onKey);
  function selectAll() { sel = new Set(); g.contours.forEach((ct, ci) => ct.pts.forEach((_, pi) => sel.add(ci + ':' + pi))); draw(); paintOpts(); }

  // ---------- top bar, palette, options ----------
  host.addEventListener('click', (e) => {
    const t = e.target.closest('[data-tool]'); if (t) { setTool(t.dataset.tool); return; }
    const a = e.target.closest('[data-act]'); if (!a || !g) return;
    const act = a.dataset.act;
    const keys = opts.keys(), i = keys.indexOf(key);
    if (act === 'prev' && keys.length) { finishPen(); opts.setKey(keys[(i - 1 + keys.length) % keys.length]); }
    else if (act === 'next' && keys.length) { finishPen(); opts.setKey(keys[(i + 1) % keys.length]); }
    else if (act === 'undo') undo(); else if (act === 'redo') redo();
    else if (act === 'zoomin') zoomAt(1.25); else if (act === 'zoomout') zoomAt(0.8); else if (act === 'fit') fit();
    else if (act === 'finish') finishPen();
    else if (act === 'del') deleteSelected();
    else if (act === 'smooth') toggleSmooth([...sel]);
    else if (act === 'selall') selectAll();
    else if (act === 'fliph') flip('h'); else if (act === 'flipv') flip('v');
    else if (act === 'copy') { clipboard = { contours: clone(g.contours), cells: clone(g.cells), adv: g.adv }; toast('Glyph copied. Open another character and press Paste.'); paintOpts(); }
    else if (act === 'paste' && clipboard) { pushUndo(); g.contours.push(...clone(clipboard.contours)); if (clipboard.cells?.list?.length) { const z = g.cells?.list?.length ? g.cells.size : clipboard.cells.size; if (z === clipboard.cells.size) g.cells = { size: z, list: [...new Set([...(g.cells?.list || []), ...clipboard.cells.list])] }; else g.contours.push(...cellsToContours(clipboard.cells.list, clipboard.cells.size).map(c => ({ ...c, kind: 'pen' }))); } changed(); }
    else if (act === 'clear') { if (!hasInk(g)) return; pushUndo(); g.contours = []; g.cells = null; sel.clear(); penCi = null; changed(); toast('Glyph cleared.', { action: undo }); }
    else if (act === 'tooutline') { if (!g.cells?.list?.length) return; pushUndo(); g.contours.push(...cellsToContours(g.cells.list, g.cells.size).map(c => ({ ...c, kind: 'pen' }))); g.cells = null; changed(); toast('Squares turned into an outline you can edit with the select tool.'); }
    else if (act === 'clearcells') { if (!g.cells?.list?.length) return; pushUndo(); g.cells = null; changed(); }
    else if (act === 'axis') { guideAxis = a.dataset.v; paintOpts(); }
    else if (act === 'divide') {
      const n = Math.max(2, Math.min(64, Number($('[data-divn]')?.value) || divideN)); divideN = n;
      pushUndo();
      for (let k = 1; k < n; k++) font.guides.push({ id: 'g' + Date.now().toString(36) + k, axis: 'x', pos: Math.round(g.adv * k / n), label: `Column ${k}` });
      changed();
    }
    else if (act === 'movepress') { moveBack = !moveBack; if (moveBack && g.back && !g.backBox) { const im = backImage(g.back); if (im.naturalWidth) g.backBox = defaultBackBox(im); } if (moveBack) setTool('select'); paintOpts(); draw(); }
  });
  host.addEventListener('change', (e) => {
    const L = e.target.closest('[data-layer]'); if (L) { layers[L.dataset.layer] = L.checked; draw(); return; }
    if (e.target.matches('[data-adv]')) { const v = Math.round(Number(e.target.value)); if (Number.isFinite(v) && v >= 0 && v <= 20000 && v !== g.adv) { pushUndo(); g.adv = v; changed(); } else e.target.value = g.adv; }
    if (e.target.matches('[data-bpress]')) { brush.pressure = e.target.checked; }
  });
  host.addEventListener('input', (e) => {
    if (e.target.matches('[data-bw]')) { brush.width = Number(e.target.value); const o = host.querySelector('[data-bwv]'); if (o) o.textContent = brush.width; }
  });

  function setTool(t) {
    if (t !== 'pen') finishPen();
    if (t !== 'select') moveBack = false;
    tool = t;
    host.querySelectorAll('[data-tool]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.tool === t)));
    cv.style.cursor = t === 'hand' ? 'grab' : t === 'select' ? 'default' : 'crosshair';
    cv.style.touchAction = 'none';
    paintOpts(); setTip(); draw();
  }
  function setTip() {
    const tip = {
      select: 'Tap a point to pick it, drag to move. Tap a shape to pick all of it. Tap a point twice to switch curve and corner. Drag the thick line to change the width.',
      pen: penCi != null ? 'Keep adding points. Tap the first point, or press Finish shape, to close it.' : 'Tap for a corner point. Press and drag for a curve.',
      brush: 'Draw. With a pen tablet or Apple Pencil, pressing harder makes the line thicker.',
      cells: `Tap or drag to fill squares (${cellSize()} units each).`,
      erase: 'Tap or drag over squares to clear them.',
      hand: 'Drag to move around. Pinch or use the zoom buttons to zoom.',
      guide: guideAxis === 'x' ? 'Tap to add a measurement column. Drag a guide to move it.' : 'Tap to add a measurement row. Drag a guide to move it.',
    }[tool];
    $('[data-tip]').textContent = tip || '';
  }
  function paintBar() {
    if (!g) return;
    const nm = g.name ? ` · ${g.name}` : '';
    $('[data-glabel]').innerHTML = `<b>${esc(charLabel(g.cp))}</b> <small>U+${cpHex(g.cp)}${esc(nm)}</small>`;
    const adv = $('[data-adv]'); if (document.activeElement !== adv) adv.value = g.adv;
    const h = H0();
    $('[data-act="undo"]').disabled = !h.undo.length; $('[data-act="redo"]').disabled = !h.redo.length;
  }
  function paintOpts() {
    if (!g) return;
    const o = $('[data-opts]');
    const b = (act, ic, label, dis = false, extra = '') => `<button class="btn sm" type="button" data-act="${act}"${dis ? ' disabled' : ''}${extra}>${ic ? icon(ic) : ''}${label}</button>`;
    let html = '';
    if (tool === 'select') html = [b('del', 'trash', 'Delete points', !sel.size), b('smooth', 'pen', 'Curve / corner', !sel.size), b('selall', '', 'Select all'),
      b('fliph', 'fliph', 'Flip across'), b('flipv', 'flipv', 'Flip up-down'), b('copy', 'copy', 'Copy glyph', !hasInk(g)), b('paste', 'paste', 'Paste glyph', !clipboard),
      g.back ? b('movepress', 'hand', moveBack ? 'Done moving trace image' : 'Move trace image', false, ` aria-pressed="${moveBack}"`) : '', b('clear', 'x', 'Clear glyph', !hasInk(g))].join('');
    else if (tool === 'pen') html = b('finish', 'check', 'Finish shape', penCi == null) + `<span class="dim">Enter also finishes. Esc ends the shape.</span>`;
    else if (tool === 'brush') html = `<label class="c12-num">Brush size <input type="range" min="6" max="400" step="2" value="${brush.width}" data-bw aria-label="Brush size in font units"> <span data-bwv>${brush.width}</span></label>
      <label class="switch"><input type="checkbox" role="switch" data-bpress${brush.pressure ? ' checked' : ''}><span>Pen pressure</span></label>`;
    else if (tool === 'cells' || tool === 'erase') html = `<span class="dim">Square size ${cellSize()}${g.cells?.list?.length && g.cells.size !== gridSize() ? ' (this glyph keeps the size it was started with)' : ''}</span>` +
      b('tooutline', 'wand', 'Turn squares into outline', !g.cells?.list?.length) + b('clearcells', 'x', 'Clear squares', !g.cells?.list?.length);
    else if (tool === 'guide') html = `<div class="seg" role="group" aria-label="Guide direction"><button type="button" data-act="axis" data-v="x" aria-pressed="${guideAxis === 'x'}">Column</button><button type="button" data-act="axis" data-v="y" aria-pressed="${guideAxis === 'y'}">Row</button></div>
      <label class="c12-num">Columns <input class="input" type="number" min="2" max="64" value="${divideN}" data-divn aria-label="How many columns"></label>${b('divide', 'ruler', 'Divide width into columns')}`;
    else html = '<span class="dim">Drag to move the view.</span>';
    o.innerHTML = html;
  }

  const ro = new ResizeObserver(() => resize()); ro.observe(stage);

  function show(k) {
    if (penCi != null) finishPen(true);
    key = k; g = font.glyphs[k]; sel.clear(); penCi = null; op = null;
    if (!g) return;
    if (W) fit();
    paintBar(); paintOpts(); setTip();
  }
  setTool('select');
  return {
    show, resize, finishPen: () => finishPen(),
    redraw: () => { paintBar(); paintOpts(); draw(); },
    destroy() { ro.disconnect(); removeEventListener('keydown', onKey); },
  };
}
