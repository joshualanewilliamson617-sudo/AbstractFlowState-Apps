// Core 12 (Glyphora) geometry: outlines, grid squares, pen-tablet strokes, curve conversion and
// triangles for the 3D view. Coordinates are font units with y going UP (like every font file).
// A contour is { kind: 'pen' | 'brush' | 'cells', closed: true, pts: [{ x, y, smooth, in, out }] }
// where `in` / `out` are absolute handle positions (null = straight line on that side).

export const r2 = v => Math.round(v);

// ---------- Basic measures ----------
export function bbox(points) {
  let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity;
  for (const p of points) { if (p.x < x0) x0 = p.x; if (p.y < y0) y0 = p.y; if (p.x > x1) x1 = p.x; if (p.y > y1) y1 = p.y; }
  return x0 === Infinity ? null : { x0, y0, x1, y1 };
}
/** Signed area of a polygon (y up): positive = counter-clockwise. */
export function area(poly) {
  let a = 0;
  for (let i = 0, n = poly.length; i < n; i++) { const p = poly[i], q = poly[(i + 1) % n]; a += p.x * q.y - q.x * p.y; }
  return a / 2;
}
export function pointInPoly(pt, poly) {
  let inside = false;
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    const a = poly[i], b = poly[j];
    if ((a.y > pt.y) !== (b.y > pt.y) && pt.x < (b.x - a.x) * (pt.y - a.y) / (b.y - a.y) + a.x) inside = !inside;
  }
  return inside;
}

// ---------- Segments of a contour ----------
/** Each segment: { a, b, c1, c2 } (c1/c2 null for a straight line). */
export function segments(ct) {
  const pts = ct.pts, n = pts.length, out = [];
  if (n < 2) return out;
  const last = ct.closed === false ? n - 1 : n;
  for (let i = 0; i < last; i++) {
    const a = pts[i], b = pts[(i + 1) % n];
    const c1 = a.out || null, c2 = b.in || null;
    out.push({ a, b, c1: c1 || (c2 ? a : null), c2: c2 || (c1 ? b : null) });
  }
  return out;
}
const lerp = (a, b, t) => ({ x: a.x + (b.x - a.x) * t, y: a.y + (b.y - a.y) * t });
export function cubicAt(a, c1, c2, b, t) {
  const u = 1 - t;
  return { x: u * u * u * a.x + 3 * u * u * t * c1.x + 3 * u * t * t * c2.x + t * t * t * b.x, y: u * u * u * a.y + 3 * u * u * t * c1.y + 3 * u * t * t * c2.y + t * t * t * b.y };
}
/** A contour as a plain polygon (curves sampled), for hit tests, fills and 3D. */
export function flatten(ct, step = 8) {
  const out = [];
  for (const s of segments(ct)) {
    out.push({ x: s.a.x, y: s.a.y });
    if (s.c1) {
      const len = Math.hypot(s.c1.x - s.a.x, s.c1.y - s.a.y) + Math.hypot(s.c2.x - s.c1.x, s.c2.y - s.c1.y) + Math.hypot(s.b.x - s.c2.x, s.b.y - s.c2.y);
      const n = Math.max(2, Math.min(48, Math.ceil(len / step)));
      for (let i = 1; i < n; i++) out.push(cubicAt(s.a, s.c1, s.c2, s.b, i / n));
    }
  }
  if (ct.closed === false && ct.pts.length) { const l = ct.pts[ct.pts.length - 1]; out.push({ x: l.x, y: l.y }); }
  return out;
}

// ---------- Direction ----------
export function reverseContour(ct) {
  ct.pts.reverse();
  for (const p of ct.pts) { const t = p.in; p.in = p.out; p.out = t; }
  return ct;
}
/**
 * Make outlines fill the way they look: outer shapes clockwise, holes counter-clockwise (the
 * TrueType rule). Pen outlines are judged by how deep they sit inside other pen outlines.
 * Brush strokes always fill (clockwise). Grid squares are already traced the right way round.
 */
export function fixDirections(contours) {
  const pen = contours.filter(c => c.kind === 'pen' && c.closed !== false && c.pts.length > 2);
  const polys = pen.map(c => flatten(c, 16));
  pen.forEach((c, i) => {
    const poly = polys[i]; if (poly.length < 3) return;
    const probe = innerPoint(poly);
    let depth = 0; polys.forEach((q, j) => { if (j !== i && q.length > 2 && pointInPoly(probe, q)) depth++; });
    const cw = area(poly) < 0, wantCw = depth % 2 === 0;
    if (cw !== wantCw) reverseContour(c);
  });
  for (const c of contours) if (c.kind === 'brush' && c.pts.length > 2 && area(flatten(c, 16)) > 0) reverseContour(c);
  return contours;
}
/** A point just inside a polygon, next to its first edge. */
function innerPoint(poly) {
  const a = poly[0], b = poly[1 % poly.length];
  const mx = (a.x + b.x) / 2, my = (a.y + b.y) / 2, dx = b.x - a.x, dy = b.y - a.y, L = Math.hypot(dx, dy) || 1;
  const nx = -dy / L, ny = dx / L, e = 0.5;
  const p1 = { x: mx + nx * e, y: my + ny * e };
  return pointInPoly(p1, poly) ? p1 : { x: mx - nx * e, y: my - ny * e };
}

// ---------- Grid squares to outlines ----------
/**
 * cells: array of "col,row" strings, each a square of `size` units with its lower-left corner at
 * (col*size, row*size). Returns traced contours (outer clockwise, holes counter-clockwise),
 * one clean outline per connected shape instead of a pile of squares.
 */
export function cellsToContours(cells, size) {
  const on = new Set(cells);
  const has = (c, r) => on.has(c + ',' + r);
  // Directed edges with the filled square on the RIGHT (gives clockwise outers in y-up).
  const edges = new Map(); // start "x,y" -> list of end [x,y]
  const add = (x0, y0, x1, y1) => { const k = x0 + ',' + y0; if (!edges.has(k)) edges.set(k, []); edges.get(k).push([x1, y1]); };
  for (const key of on) {
    const [c, r] = key.split(',').map(Number);
    if (!has(c, r - 1)) add(c + 1, r, c, r);         // bottom edge, walking left
    if (!has(c - 1, r)) add(c, r, c, r + 1);         // left edge, walking up
    if (!has(c, r + 1)) add(c, r + 1, c + 1, r + 1); // top edge, walking right
    if (!has(c + 1, r)) add(c + 1, r + 1, c + 1, r); // right edge, walking down
  }
  const out = [];
  const take = (k, from) => {
    const list = edges.get(k); if (!list?.length) return null;
    let idx = 0;
    if (list.length > 1 && from) {
      // At a corner where two shapes touch, turn right first so touching squares stay separate shapes.
      const [fx, fy] = from, [kx, ky] = k.split(',').map(Number), din = [kx - fx, ky - fy];
      let best = -Infinity;
      list.forEach(([x, y], i) => { const d = [x - kx, y - ky]; const cross = din[0] * d[1] - din[1] * d[0]; const score = -cross; if (score > best) { best = score; idx = i; } });
    }
    const [e] = list.splice(idx, 1); if (!list.length) edges.delete(k); return e;
  };
  while (edges.size) {
    const startKey = edges.keys().next().value;
    const loop = []; let k = startKey, prev = null, guard = 0;
    do {
      const [x, y] = k.split(',').map(Number); loop.push([x, y]);
      const e = take(k, prev); if (!e) break;
      prev = [x, y]; k = e[0] + ',' + e[1];
    } while (k !== startKey && ++guard < 100000);
    // Drop points in the middle of straight runs.
    const pts = loop.filter((p, i) => { const a = loop[(i - 1 + loop.length) % loop.length], b = loop[(i + 1) % loop.length]; return (p[0] - a[0]) * (b[1] - p[1]) - (p[1] - a[1]) * (b[0] - p[0]) !== 0; });
    if (pts.length >= 3) out.push({ kind: 'cells', closed: true, pts: pts.map(([x, y]) => ({ x: x * size, y: y * size, smooth: false, in: null, out: null })) });
  }
  return out;
}

// ---------- Pen-tablet strokes ----------
/** Ramer-Douglas-Peucker: fewer points along the same line. */
export function simplify(pts, tol) {
  if (pts.length < 3) return pts.slice();
  const keep = new Uint8Array(pts.length); keep[0] = keep[pts.length - 1] = 1;
  const stack = [[0, pts.length - 1]];
  while (stack.length) {
    const [i, j] = stack.pop(); let best = -1, at = -1;
    const a = pts[i], b = pts[j], dx = b.x - a.x, dy = b.y - a.y, L = Math.hypot(dx, dy) || 1;
    for (let k = i + 1; k < j; k++) { const d = Math.abs((pts[k].x - a.x) * dy - (pts[k].y - a.y) * dx) / L; if (d > best) { best = d; at = k; } }
    if (best > tol && at > 0) { keep[at] = 1; stack.push([i, at], [at, j]); }
  }
  return pts.filter((_, i) => keep[i]);
}
/** Smooth handles through polygon points (Catmull-Rom), so a hand-drawn shape stays a curve. */
export function smoothPoints(poly, tension = 1 / 6) {
  const n = poly.length;
  return poly.map((p, i) => {
    const a = poly[(i - 1 + n) % n], b = poly[(i + 1) % n];
    const tx = (b.x - a.x) * tension, ty = (b.y - a.y) * tension;
    // keep sharp corners sharp
    const v1x = p.x - a.x, v1y = p.y - a.y, v2x = b.x - p.x, v2y = b.y - p.y;
    const cos = (v1x * v2x + v1y * v2y) / ((Math.hypot(v1x, v1y) * Math.hypot(v2x, v2y)) || 1);
    if (cos < 0.2) return { x: r2(p.x), y: r2(p.y), smooth: false, in: null, out: null };
    return { x: r2(p.x), y: r2(p.y), smooth: true, in: { x: r2(p.x - tx), y: r2(p.y - ty) }, out: { x: r2(p.x + tx), y: r2(p.y + ty) } };
  });
}
/**
 * Turn a drawn stroke into a filled outline. samples: [{x, y, p}] with p = pen pressure 0..1.
 * width = the full nib width in font units. With pressure on, light pressure draws thinner.
 */
export function strokeOutline(samples, width, usePressure = true, minShare = 0.2) {
  // even out the samples so speed doesn't change the thickness
  const pts = [];
  for (const s of samples) { const l = pts[pts.length - 1]; if (!l || Math.hypot(s.x - l.x, s.y - l.y) >= width * 0.06) pts.push(s); }
  const rad = s => (width / 2) * (usePressure ? (minShare + (1 - minShare) * Math.max(0, Math.min(1, s.p ?? 0.5))) : 1);
  if (pts.length < 2) { // a dot
    const s = pts[0] || samples[0]; if (!s) return null; const r = rad(s); const ring = [];
    for (let i = 0; i < 16; i++) { const a = -i / 16 * Math.PI * 2; ring.push({ x: s.x + Math.cos(a) * r, y: s.y + Math.sin(a) * r }); }
    return ring;
  }
  // smooth the pressure a little so it doesn't wobble
  const r = pts.map((s, i) => { let t = 0, w = 0; for (let k = -2; k <= 2; k++) { const q = pts[i + k]; if (q) { t += rad(q); w++; } } return t / w; });
  const left = [], right = [];
  for (let i = 0; i < pts.length; i++) {
    const a = pts[Math.max(0, i - 1)], b = pts[Math.min(pts.length - 1, i + 1)];
    let dx = b.x - a.x, dy = b.y - a.y; const L = Math.hypot(dx, dy) || 1; dx /= L; dy /= L;
    left.push({ x: pts[i].x - dy * r[i], y: pts[i].y + dx * r[i] });
    right.push({ x: pts[i].x + dy * r[i], y: pts[i].y - dx * r[i] });
  }
  const cap = (c, rr, ang0) => { const o = []; for (let i = 1; i < 8; i++) { const a = ang0 + i / 8 * Math.PI; o.push({ x: c.x + Math.cos(a) * rr, y: c.y + Math.sin(a) * rr }); } return o; };
  const e = pts[pts.length - 1], e2 = pts[pts.length - 2], s0 = pts[0], s1 = pts[1];
  const endAng = Math.atan2(e.y - e2.y, e.x - e2.x) + Math.PI / 2;
  const startAng = Math.atan2(s0.y - s1.y, s0.x - s1.x) + Math.PI / 2;
  return [...left, ...cap(e, r[r.length - 1], endAng), ...right.reverse(), ...cap(s0, r[0], startAng)];
}
/** A drawn stroke as an editable outline: simplified, then smoothed into curves. */
export function strokeToContour(samples, width, usePressure, tol = 3) {
  const ring = strokeOutline(samples, width, usePressure);
  if (!ring || ring.length < 3) return null;
  let poly = simplify([...ring, ring[0]], tol); poly.pop();
  if (poly.length < 3) poly = ring;
  const ct = { kind: 'brush', closed: true, pts: smoothPoints(poly) };
  if (area(flatten(ct, 16)) > 0) reverseContour(ct);
  return ct;
}

// ---------- Cubic curves to the quadratic curves TrueType uses ----------
function quadError(a, c1, c2, b, q) {
  let e = 0;
  for (let i = 1; i < 4; i++) {
    const t = i / 4, p = cubicAt(a, c1, c2, b, t), u = 1 - t;
    const qx = u * u * a.x + 2 * u * t * q.x + t * t * b.x, qy = u * u * a.y + 2 * u * t * q.y + t * t * b.y;
    e = Math.max(e, Math.hypot(p.x - qx, p.y - qy));
  }
  return e;
}
function splitCubic(a, c1, c2, b, t) {
  const ab = lerp(a, c1, t), bc = lerp(c1, c2, t), cd = lerp(c2, b, t), abc = lerp(ab, bc, t), bcd = lerp(bc, cd, t), m = lerp(abc, bcd, t);
  return [[a, ab, abc, m], [m, bcd, cd, b]];
}
/** Returns quadratic pieces [{ q, b }] that follow the cubic within `tol` units. */
export function cubicToQuads(a, c1, c2, b, tol = 1, depth = 0) {
  const q = { x: (3 * (c1.x + c2.x) - a.x - b.x) / 4, y: (3 * (c1.y + c2.y) - a.y - b.y) / 4 };
  if (depth >= 6 || quadError(a, c1, c2, b, q) <= tol) return [{ q, b }];
  const [l, r] = splitCubic(a, c1, c2, b, 0.5);
  return [...cubicToQuads(...l, tol, depth + 1), ...cubicToQuads(...r, tol, depth + 1)];
}
/**
 * A closed contour as TrueType points: [{x, y, on}] (integers), starting on an on-curve point.
 * Straight lines give on-curve points; curves give one off-curve control per piece.
 */
export function toTrueTypePoints(ct) {
  const out = [];
  for (const s of segments(ct)) {
    if (!s.c1) { out.push({ x: r2(s.b.x), y: r2(s.b.y), on: true }); continue; }
    for (const piece of cubicToQuads(s.a, s.c1, s.c2, s.b, 1)) {
      out.push({ x: r2(piece.q.x), y: r2(piece.q.y), on: false }, { x: r2(piece.b.x), y: r2(piece.b.y), on: true });
    }
  }
  // Rotate so the contour starts at an on-curve point; drop repeats.
  const clean = out.filter((p, i) => { const q = out[(i - 1 + out.length) % out.length]; return !(p.on && q.on && p.x === q.x && p.y === q.y); });
  return clean;
}

// ---------- Moving and shaping a whole glyph ----------
export function eachPoint(contours, fn) {
  for (const c of contours) for (const p of c.pts) { fn(p); if (p.in) fn(p.in); if (p.out) fn(p.out); }
}
export function transformContours(contours, m) { // m = [a, b, c, d, e, f]: x' = a x + c y + e, y' = b x + d y + f
  eachPoint(contours, p => { const x = p.x, y = p.y; p.x = r2(m[0] * x + m[2] * y + m[4]); p.y = r2(m[1] * x + m[3] * y + m[5]); });
  if (m[0] * m[3] - m[1] * m[2] < 0) contours.forEach(reverseContour); // a mirror flips direction
  return contours;
}

// ---------- Triangles for the 3D view (ear clipping with holes) ----------
/** Group polygons into shapes: each outer with the holes inside it. Input y-up polygons. */
export function groupShapes(polys) {
  const items = polys.filter(p => p.length >= 3).map(p => ({ p, a: Math.abs(area(p)) })).sort((u, v) => v.a - u.a);
  const shapes = [];
  for (const it of items) {
    const probe = it.p[0];
    const parents = items.filter(o => o !== it && o.a > it.a && pointInPoly(probe, o.p));
    if (parents.length % 2 === 0) shapes.push({ outer: it.p, holes: [], depth: parents.length, it });
    else {
      const host = shapes.filter(s => s.depth === parents.length - 1 && pointInPoly(probe, s.outer)).sort((u, v) => area(u.outer) - area(v.outer))[0];
      if (host) host.holes.push(it.p); else shapes.push({ outer: it.p, holes: [], depth: 0, it });
    }
  }
  return shapes;
}
/** Triangulate one shape. Returns { pts, tris } where tris index into pts. */
export function triangulate(outer, holes = []) {
  const ccw = p => (area(p) < 0 ? p.slice().reverse() : p.slice());
  const cw = p => (area(p) > 0 ? p.slice().reverse() : p.slice());
  let ring = dedupe(ccw(outer));
  // Join each hole to the outline with a two-way bridge, rightmost hole first.
  const hs = holes.map(h => dedupe(cw(h))).filter(h => h.length >= 3).sort((a, b) => Math.max(...b.map(p => p.x)) - Math.max(...a.map(p => p.x)));
  for (const h of hs) ring = bridge(ring, h);
  return earClip(ring);
}
function dedupe(p) { return p.filter((q, i) => { const r = p[(i + 1) % p.length]; return Math.abs(q.x - r.x) > 1e-6 || Math.abs(q.y - r.y) > 1e-6; }); }
function bridge(ring, hole) {
  let hi = 0; hole.forEach((p, i) => { if (p.x > hole[hi].x) hi = i; });
  const h = hole[hi];
  // nearest ring vertex to the right that the hole point can see
  let best = -1, bestD = Infinity;
  for (let i = 0; i < ring.length; i++) {
    const v = ring[i]; if (v.x < h.x) continue;
    const d = Math.hypot(v.x - h.x, v.y - h.y); if (d >= bestD) continue;
    if (!segHitsAny(h, v, ring, i) && !segHitsAny(h, v, hole, -1, hi)) { best = i; bestD = d; }
  }
  if (best < 0) { // fall back to the nearest vertex overall
    ring.forEach((v, i) => { const d = Math.hypot(v.x - h.x, v.y - h.y); if (d < bestD) { bestD = d; best = i; } });
  }
  const holeLoop = [...hole.slice(hi), ...hole.slice(0, hi), { ...h }];
  return [...ring.slice(0, best + 1), ...holeLoop, { ...ring[best] }, ...ring.slice(best + 1)];
}
function segHitsAny(a, b, poly, skipVertex, skipVertex2 = -1) {
  for (let i = 0; i < poly.length; i++) {
    const j = (i + 1) % poly.length;
    if (i === skipVertex || j === skipVertex || i === skipVertex2 || j === skipVertex2) continue;
    if (segCross(a, b, poly[i], poly[j])) return true;
  }
  return false;
}
function segCross(p1, p2, p3, p4) {
  const d = (a, b, c) => (b.x - a.x) * (c.y - a.y) - (b.y - a.y) * (c.x - a.x);
  const d1 = d(p3, p4, p1), d2 = d(p3, p4, p2), d3 = d(p1, p2, p3), d4 = d(p1, p2, p4);
  return ((d1 > 0 && d2 < 0) || (d1 < 0 && d2 > 0)) && ((d3 > 0 && d4 < 0) || (d3 < 0 && d4 > 0));
}
function earClip(pts) {
  const n = pts.length, idx = [...Array(n).keys()], tris = [];
  const cross = (a, b, c) => (b.x - a.x) * (c.y - a.y) - (b.y - a.y) * (c.x - a.x);
  const inTri = (p, a, b, c) => cross(a, b, p) >= 0 && cross(b, c, p) >= 0 && cross(c, a, p) >= 0;
  let guard = 0;
  while (idx.length > 3 && guard++ < n * n + 10) {
    let cut = false;
    for (let k = 0; k < idx.length; k++) {
      const i0 = idx[(k - 1 + idx.length) % idx.length], i1 = idx[k], i2 = idx[(k + 1) % idx.length];
      const a = pts[i0], b = pts[i1], c = pts[i2];
      if (cross(a, b, c) <= 0) continue; // reflex or flat
      let ok = true;
      for (const j of idx) {
        if (j === i0 || j === i1 || j === i2) continue;
        const p = pts[j];
        if ((p.x === a.x && p.y === a.y) || (p.x === b.x && p.y === b.y) || (p.x === c.x && p.y === c.y)) continue;
        if (inTri(p, a, b, c)) { ok = false; break; }
      }
      if (!ok) continue;
      tris.push([i0, i1, i2]); idx.splice(k, 1); cut = true; break;
    }
    if (!cut) { // stuck on a messy outline: drop a flat point and keep going
      let k = idx.findIndex((_, m) => cross(pts[idx[(m - 1 + idx.length) % idx.length]], pts[idx[m]], pts[idx[(m + 1) % idx.length]]) <= 0);
      if (k < 0) k = 0; const i0 = idx[(k - 1 + idx.length) % idx.length], i1 = idx[k], i2 = idx[(k + 1) % idx.length];
      if (cross(pts[i0], pts[i1], pts[i2]) > 0) tris.push([i0, i1, i2]);
      idx.splice(k, 1);
    }
  }
  if (idx.length === 3 && cross(pts[idx[0]], pts[idx[1]], pts[idx[2]]) > 0) tris.push([...idx]);
  return { pts, tris };
}
