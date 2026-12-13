// Palette from a logo or photo. Pure color math on raw RGBA pixels (testable without a browser),
// plus a small browser helper that reads pixels from an image Blob.
import { rgbToHex, hexToHsl, hslToHex, contrast, mix, fixContrast, readableOn, AA } from './color.js';

/**
 * Find the main colors in RGBA pixel data. Pixels are grouped into buckets (4 bits per channel),
 * transparent pixels are skipped, and near-duplicate colors are merged.
 * Returns [{hex, share, sat, light}] sorted by how much of the image they cover.
 */
export function dominantColors(data, { max = 8 } = {}) {
  const buckets = new Map(); let total = 0;
  for (let i = 0; i < data.length; i += 4) {
    if (data[i + 3] < 128) continue;
    const key = (data[i] >> 4) << 8 | (data[i + 1] >> 4) << 4 | (data[i + 2] >> 4);
    let b = buckets.get(key); if (!b) buckets.set(key, b = { n: 0, r: 0, g: 0, b: 0 });
    b.n++; b.r += data[i]; b.g += data[i + 1]; b.b += data[i + 2]; total++;
  }
  if (!total) return [];
  const list = [...buckets.values()].sort((a, b) => b.n - a.n).map(b => {
    const hex = rgbToHex([b.r / b.n, b.g / b.n, b.b / b.n]); const [h, s, l] = hexToHsl(hex);
    return { hex, n: b.n, h, sat: s, light: l };
  });
  const out = [];
  for (const c of list) {
    const twin = out.find(o => dist(o.hex, c.hex) < 38);
    if (twin) { twin.n += c.n; continue; }
    out.push({ ...c });
    if (out.length >= max * 2) break;
  }
  return out.sort((a, b) => b.n - a.n).slice(0, max).map(c => ({ hex: c.hex, share: c.n / total, sat: c.sat, light: c.light, h: c.h }));
}
function dist(a, b) {
  const x = parseInt(a.slice(1), 16), y = parseInt(b.slice(1), 16);
  const dr = (x >> 16) - (y >> 16), dg = ((x >> 8) & 255) - ((y >> 8) & 255), db = (x & 255) - (y & 255);
  return Math.sqrt(dr * dr * .3 + dg * dg * .59 + db * db * .11) * 1.7;
}

/**
 * Suggest a full kit palette from dominant colors. The brand color becomes primary (darkened
 * until white text on it passes AA), a second distinct hue becomes the accent, and text,
 * background and surface are built to pass contrast.
 */
export function suggestPalette(colors) {
  const colorful = colors.filter(c => c.sat >= 22 && c.light > 8 && c.light < 92);
  const neutralsDark = colors.filter(c => c.light < 22);
  const brand = colorful[0]?.hex || neutralsDark[0]?.hex || '#1F3A5F';
  const second = colorful.find(c => Math.min(Math.abs(c.h - hexToHsl(brand)[0]), 360 - Math.abs(c.h - hexToHsl(brand)[0])) > 25)?.hex;
  const [h, s] = hexToHsl(brand);
  // Primary must carry white (or black) button text at AA.
  let primary = brand;
  if (contrast(readableOn(primary, ['#FFFFFF', '#000000']), primary) < AA) primary = fixContrast(brand, '#FFFFFF', AA);
  const secondary = neutralsDark[0] && neutralsDark[0].hex !== brand ? darkenTo(neutralsDark[0].hex, 18) : hslToHex([h, Math.min(s, 40), 13]);
  const accent = second || hslToHex([(h + 32) % 360, Math.max(55, s), 58]);
  const bg = '#FFFFFF';
  const surface = mix(bg, primary, .06);
  const text = hslToHex([h, Math.min(s, 30), 11]);
  const muted = fixContrast(hslToHex([h, Math.min(s, 18), 36]), surface);
  return { primary, secondary, accent, bg, surface, text, muted };
}
function darkenTo(hex, l) { const [h, s, cur] = hexToHsl(hex); return cur <= l ? hex : hslToHex([h, s, l]); }

/** Browser: read pixels from an image Blob (scaled down to 64px for speed). */
export async function pixelsFromBlob(blob) {
  const bmp = await createImageBitmap(blob);
  const k = Math.min(1, 64 / Math.max(bmp.width, bmp.height));
  const w = Math.max(1, Math.round(bmp.width * k)), hgt = Math.max(1, Math.round(bmp.height * k));
  const c = document.createElement('canvas'); c.width = w; c.height = hgt;
  const g = c.getContext('2d', { willReadFrequently: true }); g.drawImage(bmp, 0, 0, w, hgt); bmp.close?.();
  return g.getImageData(0, 0, w, hgt).data;
}
