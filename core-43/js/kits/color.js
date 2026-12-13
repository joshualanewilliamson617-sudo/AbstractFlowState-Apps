// Color math for style kits: WCAG contrast, readable text picks, contrast fixes, dark-mode palettes.
// Pure functions; unit-tested in tests/unit/color.test.mjs.

export function normHex(h) {
  let s = String(h || '').trim().replace(/^#/, '');
  if (/^[0-9a-f]{3}$/i.test(s)) s = s.split('').map(c => c + c).join('');
  return /^[0-9a-f]{6}$/i.test(s) ? '#' + s.toUpperCase() : null;
}
export function hexToRgb(h) { const n = parseInt(normHex(h).slice(1), 16); return [(n >> 16) & 255, (n >> 8) & 255, n & 255]; }
export function rgbToHex([r, g, b]) { return '#' + [r, g, b].map(v => Math.max(0, Math.min(255, Math.round(v))).toString(16).padStart(2, '0')).join('').toUpperCase(); }

export function rgbToHsl([r, g, b]) {
  r /= 255; g /= 255; b /= 255;
  const max = Math.max(r, g, b), min = Math.min(r, g, b), l = (max + min) / 2;
  if (max === min) return [0, 0, l * 100];
  const d = max - min, s = l > .5 ? d / (2 - max - min) : d / (max + min);
  const h = max === r ? (g - b) / d + (g < b ? 6 : 0) : max === g ? (b - r) / d + 2 : (r - g) / d + 4;
  return [h * 60, s * 100, l * 100];
}
export function hslToRgb([h, s, l]) {
  h /= 360; s /= 100; l /= 100;
  if (s === 0) return [l * 255, l * 255, l * 255];
  const q = l < .5 ? l * (1 + s) : l + s - l * s, p = 2 * l - q;
  const f = t => { t = (t + 1) % 1; return t < 1 / 6 ? p + (q - p) * 6 * t : t < .5 ? q : t < 2 / 3 ? p + (q - p) * (2 / 3 - t) * 6 : p; };
  return [f(h + 1 / 3) * 255, f(h) * 255, f(h - 1 / 3) * 255];
}
export const hexToHsl = h => rgbToHsl(hexToRgb(h));
export const hslToHex = hsl => rgbToHex(hslToRgb(hsl));

export function luminance(h) {
  return hexToRgb(h).map(v => { v /= 255; return v <= .03928 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4; })
    .reduce((a, v, i) => a + v * [.2126, .7152, .0722][i], 0);
}
export function contrast(a, b) { const x = luminance(a), y = luminance(b); return (Math.max(x, y) + .05) / (Math.min(x, y) + .05); }
export const AA = 4.5, AA_LARGE = 3;

/** Pick whichever of the candidates reads best on `bg` (defaults to white or near-black). */
export function readableOn(bg, candidates = ['#FFFFFF', '#111111']) {
  return candidates.reduce((best, c) => contrast(c, bg) > contrast(best, bg) ? c : best, candidates[0]);
}

/**
 * Nudge `fg` lightness until it reaches `min` contrast on `bg`, keeping its hue.
 * Tries both directions and returns the closest passing color (or the best it can find).
 */
export function fixContrast(fg, bg, min = AA) {
  if (contrast(fg, bg) >= min) return normHex(fg);
  const [h, s, l] = hexToHsl(fg);
  let best = null;
  for (const dir of [-1, 1]) {
    for (let step = 1; step <= 100; step++) {
      const nl = l + dir * step; if (nl < 0 || nl > 100) break;
      const c = hslToHex([h, s, nl]);
      if (contrast(c, bg) >= min) { if (!best || step < best.step) best = { c, step }; break; }
    }
  }
  return best ? best.c : readableOn(bg);
}

export function mix(a, b, t) { const x = hexToRgb(a), y = hexToRgb(b); return rgbToHex(x.map((v, i) => v + (y[i] - v) * t)); }
export const isDark = h => luminance(h) < .18;

/** Build a dark-mode palette from a light one (used when a kit doesn't define its own). */
export function darkFrom(p) {
  const [h] = hexToHsl(p.primary);
  const bg = hslToHex([h, 14, 7]), surface = hslToHex([h, 12, 11]);
  const text = '#F4F5F7', muted = fixContrast('#B8BDC6', surface);
  const primary = fixContrast(p.primary, bg, AA_LARGE);
  return { primary, secondary: fixContrast(p.secondary || p.primary, bg, AA_LARGE), accent: fixContrast(p.accent || p.primary, bg, AA_LARGE), bg, surface, text, muted };
}

/**
 * Turn a kit palette into the exact colors the renderer uses, guaranteeing AA:
 * text and muted text on bg and surface, button text on primary, accent text, footer text.
 */
export function resolvePalette(p) {
  const bg = normHex(p.bg) || '#FFFFFF', surface = normHex(p.surface) || mix(bg, isDark(bg) ? '#FFFFFF' : '#000000', .04);
  const text = fixContrast(normHex(p.text) || readableOn(bg), bg), textOnSurface = fixContrast(text, surface);
  // Muted text gets its own fixed color for each background it sits on (page, card surface, tint strip),
  // so it passes AA everywhere even when a kit's surface is very different from its background.
  const rawMuted = normHex(p.muted) || mix(text, bg, .35);
  const muted = fixContrast(rawMuted, bg), mutedOnSurface = fixContrast(rawMuted, surface);
  const primary = normHex(p.primary) || '#1F3A5F';
  const onPrimary = readableOn(primary, ['#FFFFFF', '#000000', text]);
  const secondary = normHex(p.secondary) || primary;
  const onSecondary = readableOn(secondary, ['#FFFFFF', '#000000']);
  const accent = normHex(p.accent) || primary;
  const onAccent = readableOn(accent, ['#000000', '#FFFFFF']);
  // A version of the primary safe to use as link / heading-accent text on bg and surface.
  const link = fixContrast(primary, bg), linkOnSurface = fixContrast(primary, surface);
  const accentText = fixContrast(accent, bg), accentTextOnSurface = fixContrast(accent, surface);
  const border = mix(bg, text, isDark(bg) ? .22 : .14);
  const tint = mix(bg, primary, isDark(bg) ? .14 : .06);
  const textOnTint = fixContrast(text, tint), mutedOnTint = fixContrast(rawMuted, tint);
  return { bg, surface, tint, text, textOnSurface, textOnTint, muted, mutedOnSurface, mutedOnTint, primary, onPrimary, secondary, onSecondary, accent, onAccent, link, linkOnSurface, accentText, accentTextOnSurface, border };
}

/** Every text/background pair a kit produces, with ratio and pass/fail (for the contrast checker). */
export function contrastReport(p) {
  const r = resolvePalette(p);
  const raw = { text: normHex(p.text) || r.text, muted: normHex(p.muted) || r.muted };
  const pairs = [
    ['Body text on background', raw.text, r.bg, AA, 'text'],
    ['Muted text on background', raw.muted, r.bg, AA, 'muted'],
    ['Muted text on surface', raw.muted, r.surface, AA, 'muted'],
    ['Button text on primary', r.onPrimary, r.primary, AA, null],
    ['Text on secondary', r.onSecondary, r.secondary, AA, null],
    ['Text on accent', r.onAccent, r.accent, AA, null],
    ['Primary as link text', normHex(p.primary), r.bg, AA, 'primary'],
  ];
  return pairs.map(([name, fg, bg, min, key]) => {
    const ratio = contrast(fg, bg);
    return { name, fg, bg, min, ratio, pass: ratio >= min, key, fix: ratio >= min || !key ? null : fixContrast(fg, bg, min) };
  });
}
