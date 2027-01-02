// Core 12 drawing helpers: a glyph as a canvas path, small glyph pictures for the font view,
// and text set in Lane's font drawn straight from the outlines (no font loading needed).
import { glyphContours } from './ttf.js';
import { segments } from './geom.js';
import { cpHex, hasInk } from './store12.js';

/** A Path2D of outlines, in screen space. tx(x) and ty(y) map font units to pixels. */
export function contoursPath(contours, tx, ty) {
  const p = new Path2D();
  for (const ct of contours) {
    if (!ct.pts?.length) continue;
    const s0 = ct.pts[0]; p.moveTo(tx(s0.x), ty(s0.y));
    for (const s of segments(ct)) {
      if (s.c1) p.bezierCurveTo(tx(s.c1.x), ty(s.c1.y), tx(s.c2.x), ty(s.c2.y), tx(s.b.x), ty(s.b.y));
      else p.lineTo(tx(s.b.x), ty(s.b.y));
    }
    if (ct.closed !== false) p.closePath();
  }
  return p;
}

/** Glyph outlines as they will fill in the font file (squares included, directions fixed). */
export const glyphPath = (g, tx, ty) => contoursPath(glyphContours(g), tx, ty);

/** Draw a glyph to fit a box (font view cells, symbol buttons). */
export function drawGlyphFit(ctx, g, font, w, h, { color = '#fff', pad = 0.08 } = {}) {
  ctx.clearRect(0, 0, w, h);
  if (!hasInk(g)) return;
  const top = font.ascent, bot = -font.descent, H = top - bot;
  const s = (h * (1 - pad * 2)) / H;
  const ox = (w - g.adv * s) / 2, oy = h * pad + top * s;
  ctx.fillStyle = color;
  ctx.fill(glyphPath(g, x => ox + x * s, y => oy - y * s), 'nonzero');
}

/** Width in font units of a line of text in this font (missing characters count as a blank half em). */
export function measureText(font, text) {
  let w = 0;
  for (const ch of text) { const g = font.glyphs[cpHex(ch.codePointAt(0))]; w += g ? g.adv : font.em / 2; }
  return w;
}

/**
 * Draw text in Lane's font onto a canvas from the outlines. Lines split on new lines.
 * Returns the drawn box. size = em size in pixels. Characters he hasn't drawn are left blank.
 */
export function drawText(ctx, font, text, { x = 0, y = 0, size = 100, color = '#000', lineGap = 1.2, align = 'left', width = 0 } = {}) {
  const s = size / font.em, lines = String(text).split('\n');
  const lh = (font.ascent + font.descent) * s * lineGap;
  ctx.fillStyle = color;
  let maxW = 0;
  lines.forEach((line, i) => {
    const lw = measureText(font, line) * s; maxW = Math.max(maxW, lw);
    let cx = x + (align === 'center' ? (width - lw) / 2 : align === 'right' ? width - lw : 0);
    const base = y + font.ascent * s + i * lh;
    for (const ch of line) {
      const g = font.glyphs[cpHex(ch.codePointAt(0))];
      if (g && hasInk(g)) { const ox = cx; ctx.fill(glyphPath(g, px => ox + px * s, py => base - py * s), 'nonzero'); }
      cx += (g ? g.adv : font.em / 2) * s;
    }
  });
  return { w: maxW, h: lines.length * lh };
}

/** Text in Lane's font as a transparent PNG blob, sized for print (long side up to `px`). */
export async function textImage(font, text, { color = '#000000', px = 4000 } = {}) {
  const lines = String(text || '').split('\n');
  const wUnits = Math.max(1, ...lines.map(l => measureText(font, l)));
  const hUnits = (font.ascent + font.descent) * (1 + (lines.length - 1) * 1.2);
  const pad = 0.04;
  const scale = px / Math.max(wUnits, hUnits) / (1 + pad * 2);
  const W = Math.max(1, Math.round(wUnits * scale * (1 + pad * 2))), H = Math.max(1, Math.round(hUnits * scale * (1 + pad * 2)));
  const c = document.createElement('canvas'); c.width = W; c.height = H;
  const ctx = c.getContext('2d');
  drawText(ctx, font, text, { x: wUnits * scale * pad, y: hUnits * scale * pad, size: font.em * scale, color, align: 'center', width: wUnits * scale });
  return new Promise(res => c.toBlob(b => res(b), 'image/png'));
}
