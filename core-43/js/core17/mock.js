// Core 17 (Print Press): the product pictures. They are drawn, not photos, so any product color
// works. Moved from Core 83's Merch print without changes to the shapes.

export const MOCK = {
  tee:      { area: [.5, .235, .36, .5],    shape: 'tee' },
  chest:    { area: [.605, .255, .085, .085], shape: 'tee' },
  back:     { area: [.5, .2, .36, .5],      shape: 'teeback' },
  hoodie:   { area: [.5, .3, .33, .28],     shape: 'hoodie' },
  tote:     { area: [.5, .4, .44, .44],     shape: 'tote' },
  hat:      { area: [.5, .37, .25, .12],    shape: 'hat' },
  mug:      { area: [.455, .33, .42, .5],   shape: 'mug', crop: .5 },
  tumbler:  { area: [.5, .24, .3, .6],      shape: 'tumbler', crop: .5 },
  sticker:  { area: [.5, .16, .62, .62],    shape: 'sticker' },
  keychain: { area: [.5, .28, .44, .44],    shape: 'keychain' },
  button:   { area: [.5, .2, .6, .6],       shape: 'button' },
  phone:    { area: [.5, .08, .34, .84],    shape: 'phone' },
  pad:      { area: [.5, .18, .8, .64],     shape: 'pad' },
  paper:    { area: [.5, .1, .8, .8],       shape: 'paper' },
  banner:   { area: [.5, .3, .88, .4],      shape: 'banner' },
  screen:   { area: [.5, .08, .84, .84],    shape: 'screen' },
};
/** Pin button: the visible face radius, as a share of the print width. */
export const FACE = 1.5 / 1.85 / 2;
export const isDark = hex => { const n = parseInt((hex || '#ffffff').slice(1), 16); return ((n >> 16) * 299 + (n >> 8 & 255) * 587 + (n & 255) * 114) / 1000 < 110; };

export function shade(hex, f) { const n = parseInt(hex.slice(1), 16), r = n >> 16, g = n >> 8 & 255, b = n & 255, s = v => Math.max(0, Math.min(255, Math.round(f < 0 ? v * (1 + f) : v + (255 - v) * f))); return `rgb(${s(r)},${s(g)},${s(b)})`; }
export function pathPts(x, pts, S) { x.beginPath(); pts.forEach((p, i) => { if (p.length === 2) (i ? x.lineTo : x.moveTo).call(x, p[0] * S, p[1] * S); else x.quadraticCurveTo(p[0] * S, p[1] * S, p[2] * S, p[3] * S); }); x.closePath(); }
export function roundRect(x, a, b, w, h, r) { x.beginPath(); x.moveTo(a + r, b); x.arcTo(a + w, b, a + w, b + h, r); x.arcTo(a + w, b + h, a, b + h, r); x.arcTo(a, b + h, a, b, r); x.arcTo(a, b, a + w, b, r); x.closePath(); }

/** Where the print sits on a picture S×S for product P. */
export function mockArea(P, S) {
  const M = MOCK[P.mock] || MOCK.paper, [cx, top, mw, mh] = M.area, crop = M.crop || 1;
  const ar = (P.pxW * crop) / P.pxH; let w = mw * S, h = w / ar; if (h > mh * S) { h = mh * S; w = h * ar; }
  let y = top * S; if (P.mock === 'mug' || P.mock === 'tumbler') { const body = P.mock === 'mug' ? [.27, .87] : [.16, .92]; y = ((body[0] + body[1]) / 2) * S - h / 2; }
  if (['sticker', 'keychain', 'button', 'paper', 'banner', 'screen', 'pad'].includes(P.mock)) { y = (top + mh / 2) * S - h / 2; }
  return { x: cx * S - w / 2, y, w, h, crop, shape: M.shape };
}

export function drawProduct(x, shape, S, col) {
  const fill = (path) => { const g = x.createLinearGradient(0, 0, S, S); g.addColorStop(0, shade(col, .1)); g.addColorStop(1, shade(col, -.12)); x.fillStyle = g; path(); x.fill(); x.lineWidth = Math.max(1, S / 400); x.strokeStyle = shade(col, -.35); x.stroke(); };
  const tee = back => fill(() => pathPts(x, [[.4, .1], [.27, .135], [.09, .26], [.16, .405], [.265, .35], [.275, .93], [.725, .93], [.735, .35], [.84, .405], [.91, .26], [.73, .135], [.6, .1], [.5, back ? .125 : .175, .4, .1]], S));
  x.save();
  if (shape === 'tee' || shape === 'teeback') { tee(shape === 'teeback'); x.strokeStyle = shade(col, -.3); x.lineWidth = S / 250; x.beginPath(); x.moveTo(.4 * S, .1 * S); x.quadraticCurveTo(.5 * S, (shape === 'teeback' ? .125 : .175) * S, .6 * S, .1 * S); x.stroke(); }
  else if (shape === 'hoodie') {
    fill(() => pathPts(x, [[.38, .12], [.26, .15], [.08, .42], [.15, .6], [.25, .36], [.26, .93], [.74, .93], [.75, .36], [.85, .6], [.92, .42], [.74, .15], [.62, .12], [.62, .04, .5, .03], [.38, .04, .38, .12]], S));
    x.strokeStyle = shade(col, -.3); x.lineWidth = S / 300; x.beginPath(); x.moveTo(.4 * S, .13 * S); x.quadraticCurveTo(.5 * S, .24 * S, .6 * S, .13 * S); x.stroke();
    roundRect(x, .33 * S, .64 * S, .34 * S, .17 * S, S * .03); x.stroke();
  }
  else if (shape === 'tote') {
    x.lineWidth = S / 55; x.strokeStyle = shade(col, -.15); x.beginPath(); x.moveTo(.33 * S, .33 * S); x.bezierCurveTo(.33 * S, .05 * S, .47 * S, .05 * S, .47 * S, .33 * S); x.moveTo(.53 * S, .33 * S); x.bezierCurveTo(.53 * S, .05 * S, .67 * S, .05 * S, .67 * S, .33 * S); x.stroke();
    fill(() => pathPts(x, [[.2, .32], [.8, .32], [.82, .94], [.18, .94]], S));
  }
  else if (shape === 'hat') {
    fill(() => { x.beginPath(); x.moveTo(.18 * S, .6 * S); x.bezierCurveTo(.18 * S, .12 * S, .82 * S, .12 * S, .82 * S, .6 * S); x.closePath(); });
    fill(() => { x.beginPath(); x.moveTo(.16 * S, .6 * S); x.quadraticCurveTo(.5 * S, .66 * S, .84 * S, .6 * S); x.quadraticCurveTo(.98 * S, .66 * S, .9 * S, .74 * S); x.quadraticCurveTo(.5 * S, .84 * S, .1 * S, .74 * S); x.quadraticCurveTo(.02 * S, .66 * S, .16 * S, .6 * S); x.closePath(); });
    x.fillStyle = shade(col, -.3); x.beginPath(); x.arc(.5 * S, .245 * S, S * .012, 0, Math.PI * 2); x.fill();
  }
  else if (shape === 'mug') {
    x.lineWidth = S / 22; x.strokeStyle = shade(col, -.12); x.beginPath(); x.ellipse(.71 * S, .57 * S, .1 * S, .15 * S, 0, -Math.PI / 2, Math.PI / 2); x.stroke();
    fill(() => roundRect(x, .22 * S, .27 * S, .48 * S, .6 * S, S * .03));
    x.fillStyle = 'rgba(0,0,0,.18)'; x.beginPath(); x.ellipse(.46 * S, .275 * S, .24 * S, .025 * S, 0, 0, Math.PI * 2); x.fill();
  }
  else if (shape === 'tumbler') {
    fill(() => pathPts(x, [[.33, .16], [.67, .16], [.64, .92], [.36, .92]], S));
    x.fillStyle = shade('#c8c8c8', -.2); roundRect(x, .31 * S, .09 * S, .38 * S, .075 * S, S * .02); x.fill();
  }
  else if (shape === 'phone') { fill(() => roundRect(x, .315 * S, .06 * S, .37 * S, .88 * S, S * .06)); }
  else if (shape === 'pad') { fill(() => roundRect(x, .08 * S, .16 * S, .84 * S, .68 * S, S * .04)); }
  x.restore();
}

/** After the print is drawn: things that sit on top (camera, shine, hole, grommets). */
export function drawTop(x, shape, S, a) {
  x.save();
  if (shape === 'phone') { x.fillStyle = 'rgba(20,20,20,.92)'; roundRect(x, .34 * S, .085 * S, .12 * S, .12 * S, S * .03); x.fill(); x.fillStyle = '#333'; [[.37, .115], [.43, .115], [.37, .175]].forEach(([u, v]) => { x.beginPath(); x.arc(u * S, v * S, S * .017, 0, Math.PI * 2); x.fill(); }); }
  if (shape === 'mug' || shape === 'tumbler') { const g = x.createLinearGradient(a.x, 0, a.x + a.w, 0); g.addColorStop(0, 'rgba(0,0,0,.22)'); g.addColorStop(.25, 'rgba(255,255,255,.12)'); g.addColorStop(.6, 'rgba(255,255,255,0)'); g.addColorStop(1, 'rgba(0,0,0,.25)'); x.fillStyle = g; x.fillRect(a.x, a.y, a.w, a.h); }
  if (shape === 'button') { const cx = a.x + a.w / 2, cy = a.y + a.h / 2, r = a.w * FACE; const g = x.createRadialGradient(cx - r * .35, cy - r * .4, r * .05, cx, cy, r); g.addColorStop(0, 'rgba(255,255,255,.38)'); g.addColorStop(.55, 'rgba(255,255,255,0)'); g.addColorStop(1, 'rgba(0,0,0,.28)'); x.fillStyle = g; x.beginPath(); x.arc(cx, cy, r, 0, Math.PI * 2); x.fill(); }
  if (shape === 'banner') {
    const r = a.h * .03, e = a.h * .07; x.fillStyle = '#c8c8c8'; x.strokeStyle = '#666'; x.lineWidth = Math.max(1, S / 500);
    [a.x + e, a.x + a.w / 2, a.x + a.w - e].forEach(u => [a.y + e, a.y + a.h - e].forEach(v => { x.beginPath(); x.arc(u, v, r, 0, Math.PI * 2); x.fill(); x.stroke(); }));
  }
  if (shape === 'keychain') { x.strokeStyle = '#b9b9b9'; x.lineWidth = S / 70; x.beginPath(); x.arc(a.x + a.w / 2, a.y - S * .075, S * .06, 0, Math.PI * 2); x.stroke(); }
  x.restore();
}

/**
 * Paint the product picture on canvas cv at S×S pixels. renderPrint(pw, ph) returns a canvas of
 * the print file at that size. Returns where the print area sits.
 */
export function paintMock(cv, S, P, { color, transparentFile, renderPrint }) {
  cv.width = S; cv.height = S; const x = cv.getContext('2d');
  x.clearRect(0, 0, S, S);
  const a = mockArea(P, S), col = P.fabric ? color : '#ffffff';
  if (P.fabric) drawProduct(x, a.shape, S, col);
  const pw = Math.max(2, Math.round(a.w / a.crop)), ph = Math.max(2, Math.round(a.h));
  const pc = renderPrint(pw, ph);
  const solid = transparentFile ? '#ffffff' : null;
  x.save();
  if (a.shape === 'sticker') { x.shadowColor = 'rgba(0,0,0,.35)'; x.shadowBlur = S / 40; x.shadowOffsetY = S / 120; }
  else if (a.shape === 'keychain') {
    x.save(); x.shadowColor = 'rgba(0,0,0,.3)'; x.shadowBlur = S / 40; x.shadowOffsetY = S / 120;
    x.fillStyle = 'rgba(232,238,244,.6)'; roundRect(x, a.x - S * .03, a.y - S * .03, a.w + S * .06, a.h + S * .06, S * .05); x.fill(); x.restore();
    x.fillStyle = '#e9e9e9'; x.beginPath(); x.arc(a.x + a.w / 2, a.y - S * .012, S * .017, 0, Math.PI * 2); x.fill();
  }
  else if (a.shape === 'paper' || a.shape === 'banner' || a.shape === 'screen') {
    x.save(); x.shadowColor = 'rgba(0,0,0,.35)'; x.shadowBlur = S / 40; x.shadowOffsetY = S / 120;
    x.fillStyle = a.shape === 'screen' ? '#000' : (solid || '#ffffff'); const e = a.shape === 'screen' ? S * .012 : 0;
    x.fillRect(a.x - e, a.y - e, a.w + 2 * e, a.h + 2 * e); x.restore();
  }
  else if (a.shape === 'button') {
    const r = a.w * FACE;
    x.save(); x.shadowColor = 'rgba(0,0,0,.35)'; x.shadowBlur = S / 40; x.shadowOffsetY = S / 120; x.fillStyle = solid || '#ffffff';
    x.beginPath(); x.arc(a.x + a.w / 2, a.y + a.h / 2, r, 0, Math.PI * 2); x.fill(); x.restore();
    x.beginPath(); x.arc(a.x + a.w / 2, a.y + a.h / 2, r, 0, Math.PI * 2); x.clip();
  }
  else if (a.shape === 'phone') { roundRect(x, .315 * S, .06 * S, .37 * S, .88 * S, S * .06); x.clip(); }
  else if (a.shape === 'pad') { roundRect(x, .08 * S, .16 * S, .84 * S, .68 * S, S * .04); x.clip(); }
  else if (a.shape === 'mug') { roundRect(x, .22 * S, .27 * S, .48 * S, .6 * S, S * .03); x.clip(); }
  else if (a.shape === 'tumbler') { pathPts(x, [[.33, .16], [.67, .16], [.64, .92], [.36, .92]], S); x.clip(); }
  const sx = (pw - pw * a.crop) / 2;
  x.drawImage(pc, sx, 0, pw * a.crop, ph, a.x, a.y, a.w, a.h);
  x.restore();
  drawTop(x, a.shape, S, a);
  pc.width = pc.height = 0;
  return { a, col };
}
