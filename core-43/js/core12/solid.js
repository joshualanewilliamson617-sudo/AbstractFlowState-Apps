// Core 12 3D: Lane's letters pushed out into solid shapes (extruded), shown in a turnable view,
// saved as a picture or as an STL file for 3D printing. Units: font units (1000 = one em).
import { glyphContours } from './ttf.js';
import { flatten, groupShapes, triangulate } from './geom.js';
import { cpHex, hasInk } from './store12.js';

/**
 * Build triangles for a line of text. Returns { tris: [[p,q,r], ...] with p = [x,y,z], box }.
 * depth = how far the letters are pushed out (font units). Lines are stacked downwards.
 */
export function textMesh(font, text, depth = 200) {
  const tris = [];
  const lines = String(text || '').split('\n');
  const lh = (font.ascent + font.descent) * 1.2;
  lines.forEach((line, li) => {
    let cx = 0; const oy = -li * lh;
    for (const ch of line) {
      const g = font.glyphs[cpHex(ch.codePointAt(0))];
      if (g && hasInk(g)) glyphMesh(g, cx, oy, depth, tris);
      cx += g ? g.adv : font.em / 2;
    }
  });
  // centre the solid on 0,0,0 so it turns around its middle
  let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity;
  for (const t of tris) for (const p of t) { x0 = Math.min(x0, p[0]); x1 = Math.max(x1, p[0]); y0 = Math.min(y0, p[1]); y1 = Math.max(y1, p[1]); }
  if (!tris.length) return { tris, box: null };
  const mx = (x0 + x1) / 2, my = (y0 + y1) / 2;
  for (const t of tris) for (const p of t) { p[0] -= mx; p[1] -= my; p[2] -= depth / 2; }
  return { tris, box: { w: x1 - x0, h: y1 - y0, d: depth } };
}

function glyphMesh(g, ox, oy, depth, out) {
  const polys = glyphContours(g).map(c => flatten(c, 10).map(p => ({ x: p.x + ox, y: p.y + oy })));
  for (const sh of groupShapes(polys)) {
    const { pts, tris } = triangulate(sh.outer, sh.holes);
    for (const [a, b, c] of tris) {
      const A = pts[a], B = pts[b], C = pts[c];
      out.push([[A.x, A.y, depth], [B.x, B.y, depth], [C.x, C.y, depth]]); // front faces +z (counter-clockwise seen from front)
      out.push([[A.x, A.y, 0], [C.x, C.y, 0], [B.x, B.y, 0]]);             // back
    }
    // sides: walk each ring with the outside on the right
    const rings = [ccw(sh.outer), ...sh.holes.map(cw)];
    for (const r of rings) for (let i = 0; i < r.length; i++) {
      const p = r[i], q = r[(i + 1) % r.length];
      if (p.x === q.x && p.y === q.y) continue;
      out.push([[p.x, p.y, 0], [q.x, q.y, 0], [q.x, q.y, depth]]);
      out.push([[p.x, p.y, 0], [q.x, q.y, depth], [p.x, p.y, depth]]);
    }
  }
}
const sArea = p => { let a = 0; for (let i = 0; i < p.length; i++) { const u = p[i], v = p[(i + 1) % p.length]; a += u.x * v.y - v.x * u.y; } return a / 2; };
const ccw = p => (sArea(p) < 0 ? p.slice().reverse() : p);
const cw = p => (sArea(p) > 0 ? p.slice().reverse() : p);

/** Binary STL. mm = size of one em in millimetres (so 1000 units -> mm). */
export function stlBytes(tris, mm = 50, em = 1000) {
  const k = mm / em;
  const buf = new ArrayBuffer(84 + tris.length * 50), dv = new DataView(buf);
  const head = 'Core 12 Glyphora 3D letters'; for (let i = 0; i < head.length; i++) dv.setUint8(i, head.charCodeAt(i));
  dv.setUint32(80, tris.length, true);
  let o = 84;
  for (const [a, b, c] of tris) {
    const n = normal(a, b, c);
    for (const v of [n, a, b, c]) { dv.setFloat32(o, v === n ? v[0] : v[0] * k, true); dv.setFloat32(o + 4, v === n ? v[1] : v[1] * k, true); dv.setFloat32(o + 8, v === n ? v[2] : v[2] * k, true); o += 12; }
    dv.setUint16(o, 0, true); o += 2;
  }
  return new Uint8Array(buf);
}
function normal(a, b, c) {
  const ux = b[0] - a[0], uy = b[1] - a[1], uz = b[2] - a[2], vx = c[0] - a[0], vy = c[1] - a[1], vz = c[2] - a[2];
  const x = uy * vz - uz * vy, y = uz * vx - ux * vz, z = ux * vy - uy * vx, L = Math.hypot(x, y, z) || 1;
  return [x / L, y / L, z / L];
}

/**
 * Draw the solid: rot = { x, y } in radians, flat shading, far faces first.
 * colors: { face: [r,g,b], bg: css or null }.
 */
export function renderSolid(ctx, w, h, mesh, rot, { face = [215, 219, 224], bg = null, zoom = 1 } = {}) {
  ctx.clearRect(0, 0, w, h);
  if (bg) { ctx.fillStyle = bg; ctx.fillRect(0, 0, w, h); }
  if (!mesh?.tris?.length) return;
  const { w: bw, h: bh, d } = mesh.box;
  const s = Math.min(w, h) * 0.8 / Math.max(bw, bh, d) * zoom;
  const cx = Math.cos(rot.x), sx = Math.sin(rot.x), cy = Math.cos(rot.y), sy = Math.sin(rot.y);
  const tf = p => { // turn around y, then x
    const x1 = p[0] * cy + p[2] * sy, z1 = -p[0] * sy + p[2] * cy;
    const y2 = p[1] * cx - z1 * sx, z2 = p[1] * sx + z1 * cx;
    return [x1, y2, z2];
  };
  const light = norm([-0.4, 0.5, 0.75]);
  const faces = [];
  for (const t of mesh.tris) {
    const a = tf(t[0]), b = tf(t[1]), c = tf(t[2]);
    const n = normal(a, b, c);
    if (n[2] <= 0) continue; // facing away
    const lum = 0.35 + 0.65 * Math.max(0, n[0] * light[0] + n[1] * light[1] + n[2] * light[2]);
    faces.push({ a, b, c, z: (a[2] + b[2] + c[2]) / 3, lum });
  }
  faces.sort((u, v) => u.z - v.z);
  const X = p => w / 2 + p[0] * s, Y = p => h / 2 - p[1] * s;
  for (const f of faces) {
    const col = `rgb(${face.map(v => Math.round(v * f.lum)).join(',')})`;
    ctx.beginPath(); ctx.moveTo(X(f.a), Y(f.a)); ctx.lineTo(X(f.b), Y(f.b)); ctx.lineTo(X(f.c), Y(f.c)); ctx.closePath();
    ctx.fillStyle = col; ctx.strokeStyle = col; ctx.lineWidth = 0.6; ctx.fill(); ctx.stroke();
  }
}
const norm = v => { const L = Math.hypot(...v); return v.map(x => x / L); };
