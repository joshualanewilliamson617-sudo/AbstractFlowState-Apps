// Core 12 (Glyphora): writes a real TrueType font file (.ttf) from Lane's drawn glyphs.
// No libraries. Tables: cmap, glyf, head, hhea, hmtx, loca, maxp, name, OS/2, post.
// Every glyph's outlines are turned into TrueType's quadratic curves (geom.js).
import { fixDirections, toTrueTypePoints, cellsToContours } from './geom.js';

const clone = v => JSON.parse(JSON.stringify(v));

/** All outlines of a glyph, squares included, facing the right way. */
export function glyphContours(g) {
  const cts = clone(g.contours || []).filter(c => c.closed !== false && c.pts?.length >= 3);
  if (g.cells?.list?.length) cts.push(...cellsToContours(g.cells.list, g.cells.size || 50));
  return fixDirections(cts);
}

/** PostScript name: letters, digits and hyphens only. */
export const psName = s => (String(s || 'Core12Font').replace(/[^A-Za-z0-9-]/g, '') || 'Core12Font').slice(0, 60);

class Buf {
  constructor() { this.a = []; }
  u8(v) { this.a.push(v & 255); return this; }
  u16(v) { v &= 0xffff; this.a.push(v >> 8, v & 255); return this; }
  i16(v) { return this.u16(v < 0 ? v + 0x10000 : v); }
  u32(v) { v >>>= 0; this.a.push(v >>> 24, (v >>> 16) & 255, (v >>> 8) & 255, v & 255); return this; }
  i32(v) { return this.u32(v | 0); }
  tag(s) { for (let i = 0; i < 4; i++) this.a.push(s.charCodeAt(i) || 32); return this; }
  bytes(b) { for (const x of b) this.a.push(x); return this; }
  pad4() { while (this.a.length % 4) this.a.push(0); return this; }
  get length() { return this.a.length; }
  out() { return Uint8Array.from(this.a); }
}
const checksum = (bytes) => { let s = 0; const n = Math.ceil(bytes.length / 4) * 4; for (let i = 0; i < n; i += 4) s = (s + (((bytes[i] || 0) << 24) | ((bytes[i + 1] || 0) << 16) | ((bytes[i + 2] || 0) << 8) | (bytes[i + 3] || 0))) >>> 0; return s; };
// seconds since 1904-01-01 (the font file clock), as two 32-bit halves
const longDate = (d = new Date()) => { const s = Math.floor(d.getTime() / 1000) + 2082844800; return [Math.floor(s / 4294967296), s >>> 0]; };

/** Encode one glyph's outlines. Returns { bytes, box, points, contours }. */
function encodeGlyph(contours) {
  const cts = contours.map(toTrueTypePoints).filter(c => c.length >= 2);
  if (!cts.length) return { bytes: new Uint8Array(0), box: null, points: 0, contours: 0 };
  const all = cts.flat();
  const box = { x0: Math.min(...all.map(p => p.x)), y0: Math.min(...all.map(p => p.y)), x1: Math.max(...all.map(p => p.x)), y1: Math.max(...all.map(p => p.y)) };
  const b = new Buf();
  b.i16(cts.length).i16(box.x0).i16(box.y0).i16(box.x1).i16(box.y1);
  let end = -1; for (const c of cts) { end += c.length; b.u16(end); }
  b.u16(0); // no hinting instructions
  for (const p of all) b.u8(p.on ? 1 : 0); // every coordinate stored as a full 16-bit step
  let px = 0; for (const p of all) { b.i16(p.x - px); px = p.x; }
  let py = 0; for (const p of all) { b.i16(p.y - py); py = p.y; }
  return { bytes: b.out(), box, points: all.length, contours: cts.length };
}

function nameTable(font) {
  const fam = String(font.name || 'Core 12 Font').slice(0, 60), ver = `Version ${Number(font.version || 1).toFixed(3)}`;
  const recs = [
    [0, font.copyright || `Made with Core 12 (Glyphora) by ${font.designer || 'AbstractFlowState'}`],
    [1, fam], [2, 'Regular'], [3, `${psName(fam)}-Regular;${ver}`], [4, `${fam} Regular`], [5, ver], [6, `${psName(fam)}-Regular`],
    [9, font.designer || ''], [11, ''], [13, font.license || ''],
  ].filter(([, s]) => s);
  const utf16 = s => { const o = []; for (const ch of String(s)) { const c = ch.codePointAt(0); if (c > 0xffff) { const v = c - 0x10000; o.push(0xd800 + (v >> 10), 0xdc00 + (v & 1023)); } else o.push(c); } return o; };
  const mac = s => [...String(s)].map(ch => { const c = ch.charCodeAt(0); return c < 128 ? c : 63; });
  const entries = [];
  for (const [id, s] of recs) entries.push({ p: 1, e: 0, l: 0, id, data: mac(s), wide: false });
  for (const [id, s] of recs) entries.push({ p: 3, e: 1, l: 0x409, id, data: utf16(s), wide: true });
  const str = new Buf(); const head = new Buf();
  head.u16(0).u16(entries.length).u16(6 + entries.length * 12);
  for (const en of entries) {
    const off = str.length; for (const c of en.data) en.wide ? str.u16(c) : str.u8(c);
    head.u16(en.p).u16(en.e).u16(en.l).u16(en.id).u16(str.length - off).u16(off);
  }
  return new Buf().bytes(head.out()).bytes(str.out()).out();
}

function cmapTable(pairs) { // pairs: [cp, glyphIndex] sorted, BMP only
  const segs = [];
  for (const [cp, gid] of pairs) {
    const s = segs[segs.length - 1];
    if (s && cp === s.end + 1 && gid === s.gid + (cp - s.start)) s.end = cp; else segs.push({ start: cp, end: cp, gid });
  }
  segs.push({ start: 0xffff, end: 0xffff, gid: 0, last: true });
  const n = segs.length, sub = new Buf();
  const pow = 2 ** Math.floor(Math.log2(n));
  sub.u16(4).u16(16 + n * 8).u16(0).u16(n * 2).u16(pow * 2).u16(Math.log2(pow)).u16(2 * n - pow * 2);
  segs.forEach(s => sub.u16(s.end)); sub.u16(0);
  segs.forEach(s => sub.u16(s.start));
  segs.forEach(s => sub.u16(s.last ? 1 : (s.gid - s.start) & 0xffff));
  segs.forEach(() => sub.u16(0));
  const t = new Buf(); t.u16(0).u16(2).u16(0).u16(3).u32(20).u16(3).u16(1).u32(20).bytes(sub.out());
  return t.out();
}

/**
 * Build the font. font = Core 12 font record. Returns Uint8Array (a .ttf file).
 * Only characters that are in the font's set are included; empty ones keep their width (space).
 */
export function buildTTF(font) {
  const em = font.em || 1000, asc = font.ascent ?? 800, desc = Math.abs(font.descent ?? 200);
  const keys = (font.order || Object.keys(font.glyphs || {})).filter(k => font.glyphs?.[k]);
  const list = keys.map(k => font.glyphs[k]).filter(g => Number.isInteger(g.cp) && g.cp > 0 && g.cp <= 0xffff)
    .filter(g => (g.contours?.length || g.cells?.list?.length || g.cp === 32 || g.cp === 0xa0));
  list.sort((a, b) => a.cp - b.cp);
  // glyph 0 is .notdef: a hollow box, so a missing character is visible
  const w0 = Math.round(em * 0.5), m = Math.round(em * 0.05), t = Math.round(em * 0.05);
  const box = (x0, y0, x1, y1, cw) => ({ kind: 'pen', closed: true, pts: (cw ? [[x0, y0], [x0, y1], [x1, y1], [x1, y0]] : [[x0, y0], [x1, y0], [x1, y1], [x0, y1]]).map(([x, y]) => ({ x, y, in: null, out: null })) });
  const notdef = [box(m, 0, w0 - m, Math.round(asc * 0.9), true), box(m + t, t, w0 - m - t, Math.round(asc * 0.9) - t, false)];
  const glyphs = [{ name: '.notdef', adv: w0, enc: encodeGlyph(notdef) }];
  for (const g of list) glyphs.push({ cp: g.cp, adv: Math.max(0, Math.round(g.adv ?? em * 0.6)), enc: encodeGlyph(glyphContours(g)) });

  // glyf + loca (long offsets)
  const glyf = new Buf(), loca = new Buf();
  for (const g of glyphs) { loca.u32(glyf.length); glyf.bytes(g.enc.bytes); glyf.pad4(); }
  loca.u32(glyf.length);
  const boxes = glyphs.map(g => g.enc.box).filter(Boolean);
  const fb = boxes.length ? { x0: Math.min(...boxes.map(b => b.x0)), y0: Math.min(...boxes.map(b => b.y0)), x1: Math.max(...boxes.map(b => b.x1)), y1: Math.max(...boxes.map(b => b.y1)) } : { x0: 0, y0: 0, x1: 0, y1: 0 };
  const advMax = Math.max(...glyphs.map(g => g.adv));
  const lsbs = glyphs.map(g => g.enc.box ? g.enc.box.x0 : 0), rsbs = glyphs.map(g => g.enc.box ? g.adv - g.enc.box.x1 : 0);
  const withBox = glyphs.filter(g => g.enc.box);

  const head = new Buf(); const [ch, cl] = longDate(font.createdAt ? new Date(font.createdAt) : new Date()), [mh, ml] = longDate();
  head.u32(0x00010000).u32(Math.round(Number(font.version || 1) * 65536)).u32(0).u32(0x5f0f3cf5).u16(0x000b).u16(em)
    .u32(ch).u32(cl).u32(mh).u32(ml).i16(fb.x0).i16(fb.y0).i16(fb.x1).i16(fb.y1).u16(0).u16(8).i16(2).i16(1).i16(0);

  const hhea = new Buf();
  hhea.u32(0x00010000).i16(asc).i16(-desc).i16(0).u16(advMax)
    .i16(withBox.length ? Math.min(...glyphs.filter(g => g.enc.box).map(g => g.enc.box.x0)) : 0)
    .i16(withBox.length ? Math.min(...glyphs.filter(g => g.enc.box).map(g => g.adv - g.enc.box.x1)) : 0)
    .i16(withBox.length ? Math.max(...glyphs.filter(g => g.enc.box).map(g => g.enc.box.x1)) : 0)
    .i16(1).i16(0).i16(0).i16(0).i16(0).i16(0).i16(0).i16(0).u16(glyphs.length);

  const hmtx = new Buf(); glyphs.forEach((g, i) => hmtx.u16(g.adv).i16(lsbs[i]));
  void rsbs;

  const maxp = new Buf();
  maxp.u32(0x00010000).u16(glyphs.length).u16(Math.max(0, ...glyphs.map(g => g.enc.points))).u16(Math.max(0, ...glyphs.map(g => g.enc.contours)))
    .u16(0).u16(0).u16(2).u16(0).u16(0).u16(0).u16(0).u16(0).u16(0).u16(0).u16(0);

  const cps = glyphs.slice(1).map((g, i) => [g.cp, i + 1]);
  const xh = font.xHeight ?? Math.round(em * 0.5), capH = font.capHeight ?? Math.round(em * 0.7);
  const avg = Math.round(glyphs.filter(g => g.adv).reduce((s, g) => s + g.adv, 0) / Math.max(1, glyphs.filter(g => g.adv).length));
  const os2 = new Buf();
  os2.u16(4).i16(avg).u16(400).u16(5).u16(0) // fsType 0: installable, free to embed in websites
    .i16(Math.round(em * .65)).i16(Math.round(em * .6)).i16(0).i16(Math.round(em * .075))
    .i16(Math.round(em * .65)).i16(Math.round(em * .6)).i16(0).i16(Math.round(em * .35))
    .i16(Math.round(em * .05)).i16(Math.round(em * .26)).i16(0);
  for (let i = 0; i < 10; i++) os2.u8(0); // panose
  const hasPua = cps.some(([c]) => c >= 0xe000 && c <= 0xf8ff), hasLatin1 = cps.some(([c]) => c >= 0xa0 && c <= 0xff);
  os2.u32(1 | (hasLatin1 ? 2 : 0)).u32(hasPua ? 1 << 28 : 0).u32(0).u32(0).tag('AFS ');
  os2.u16(0x40 | 0x80) // regular, use the typo metrics
    .u16(cps.length ? cps[0][0] : 0x20).u16(cps.length ? Math.min(0xffff, cps[cps.length - 1][0]) : 0x20)
    .i16(asc).i16(-desc).i16(0).u16(Math.max(asc, fb.y1, 0)).u16(Math.max(desc, -fb.y0, 0)).u32(1).u32(0)
    .i16(xh).i16(capH).u16(0).u16(32).u16(0);

  const post = new Buf(); post.u32(0x00030000).u32(0).i16(-Math.round(em * .1)).i16(Math.round(em * .05)).u32(0).u32(0).u32(0).u32(0).u32(0);

  const tables = { cmap: cmapTable(cps), glyf: glyf.out(), head: head.out(), hhea: hhea.out(), hmtx: hmtx.out(), loca: loca.out(), maxp: maxp.out(), name: nameTable(font), 'OS/2': os2.out(), post: post.out() };
  const tags = Object.keys(tables).sort();
  const n = tags.length, pow = 2 ** Math.floor(Math.log2(n));
  const out = new Buf();
  out.u32(0x00010000).u16(n).u16(pow * 16).u16(Math.log2(pow)).u16(n * 16 - pow * 16);
  let off = 12 + n * 16; const body = new Buf(); let headAt = 0;
  for (const tg of tags) {
    const d = tables[tg]; if (tg === 'head') headAt = off;
    out.tag(tg).u32(checksum(d)).u32(off).u32(d.length);
    body.bytes(d).pad4(); off = 12 + n * 16 + body.length;
  }
  const file = new Uint8Array(out.length + body.length); file.set(out.out(), 0); file.set(body.out(), out.length);
  const adj = (0xb1b0afba - checksum(file)) >>> 0;
  new DataView(file.buffer).setUint32(headAt + 8, adj);
  return file;
}

/** A data: URL of the font, for @font-face in previews and exported sites. */
export function ttfDataUrl(bytes) {
  let s = ''; for (let i = 0; i < bytes.length; i += 0x8000) s += String.fromCharCode.apply(null, bytes.subarray(i, i + 0x8000));
  return 'data:font/ttf;base64,' + btoa(s);
}
