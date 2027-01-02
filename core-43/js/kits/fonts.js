// Curated font list for client style kits. All are Google Fonts under the SIL Open Font License,
// self-hosted from assets/fonts (latin subset) so previews work offline and exported sites make
// no third-party font requests. "range" = variable font weight range; otherwise fixed weights.

export const FONTS = {
  'Archivo': { file: 'archivo', range: [100, 900], kind: 'sans', fallback: 'system-ui, sans-serif' },
  'Oswald': { file: 'oswald', range: [200, 700], kind: 'condensed', fallback: '"Arial Narrow", sans-serif' },
  'Bebas Neue': { file: 'bebas-neue', weights: [400], kind: 'display', fallback: 'Impact, "Arial Narrow", sans-serif' },
  'Anton': { file: 'anton', weights: [400], kind: 'display', fallback: 'Impact, "Arial Narrow", sans-serif' },
  'Barlow Condensed': { file: 'barlow-condensed', weights: [400, 700], kind: 'condensed', fallback: '"Arial Narrow", sans-serif' },
  'Montserrat': { file: 'montserrat', range: [100, 900], kind: 'sans', fallback: 'system-ui, sans-serif' },
  'Poppins': { file: 'poppins', weights: [400, 700], kind: 'sans', fallback: 'system-ui, sans-serif' },
  'Space Grotesk': { file: 'space-grotesk', range: [300, 700], kind: 'sans', fallback: 'system-ui, sans-serif' },
  'Sora': { file: 'sora', range: [100, 800], kind: 'sans', fallback: 'system-ui, sans-serif' },
  'Outfit': { file: 'outfit', range: [100, 900], kind: 'sans', fallback: 'system-ui, sans-serif' },
  'Unbounded': { file: 'unbounded', range: [200, 900], kind: 'wide', fallback: 'system-ui, sans-serif' },
  'Josefin Sans': { file: 'josefin-sans', range: [100, 700], kind: 'sans', fallback: 'system-ui, sans-serif' },
  'Rubik': { file: 'rubik', range: [300, 900], kind: 'sans', fallback: 'system-ui, sans-serif' },
  'Work Sans': { file: 'work-sans', range: [100, 900], kind: 'sans', fallback: 'system-ui, sans-serif' },
  'Playfair Display': { file: 'playfair-display', range: [400, 900], kind: 'serif', fallback: 'Georgia, serif' },
  'Fraunces': { file: 'fraunces', range: [100, 900], kind: 'serif', fallback: 'Georgia, serif' },
  'DM Serif Display': { file: 'dm-serif-display', weights: [400], kind: 'serif', fallback: 'Georgia, serif' },
  'Lora': { file: 'lora', range: [400, 700], kind: 'serif', fallback: 'Georgia, serif' },
  'Roboto Slab': { file: 'roboto-slab', range: [100, 900], kind: 'slab', fallback: 'Rockwell, Georgia, serif' },
  'Bitter': { file: 'bitter', range: [100, 900], kind: 'slab', fallback: 'Rockwell, Georgia, serif' },
  'Inter': { file: 'inter', range: [100, 900], kind: 'sans', fallback: 'system-ui, -apple-system, "Segoe UI", Roboto, sans-serif' },
  'Source Sans 3': { file: 'source-sans-3', range: [200, 900], kind: 'sans', fallback: 'system-ui, sans-serif' },
  'Nunito Sans': { file: 'nunito-sans', range: [200, 1000], kind: 'sans', fallback: 'system-ui, sans-serif' },
  'DM Sans': { file: 'dm-sans', range: [100, 1000], kind: 'sans', fallback: 'system-ui, sans-serif' },
  'Manrope': { file: 'manrope', range: [200, 800], kind: 'sans', fallback: 'system-ui, sans-serif' },
  'Open Sans': { file: 'open-sans', range: [300, 800], kind: 'sans', fallback: 'system-ui, sans-serif' },
  'Lato': { file: 'lato', weights: [400, 700], kind: 'sans', fallback: 'system-ui, sans-serif' },
  'Karla': { file: 'karla', range: [200, 800], kind: 'sans', fallback: 'system-ui, sans-serif' },
  'Public Sans': { file: 'public-sans', range: [100, 900], kind: 'sans', fallback: 'system-ui, sans-serif' },
  'Dancing Script': { file: 'dancing-script', range: [400, 700], kind: 'script', fallback: 'cursive' },
  'Caveat': { file: 'caveat', range: [400, 700], kind: 'script', fallback: 'cursive' },
  'Great Vibes': { file: 'great-vibes', weights: [400], kind: 'script', fallback: 'cursive' },
  'Space Mono': { file: 'space-mono', weights: [400, 700], kind: 'mono', fallback: 'ui-monospace, monospace' },
};
export const HEADING_FONTS = Object.keys(FONTS).filter(f => FONTS[f].kind !== 'mono');
export const BODY_FONTS = ['Inter', 'Source Sans 3', 'Nunito Sans', 'DM Sans', 'Manrope', 'Open Sans', 'Lato', 'Karla', 'Public Sans', 'Work Sans', 'Rubik', 'Lora', 'Outfit', 'Poppins'];

// ---------- Lane's own fonts from Core 12 (Glyphora) ----------
// Core 12 registers each font set he switches on for websites. They are kept apart from the
// shipped lists so the idea generator never picks them by chance; the style kit menus show them.
export const CUSTOM_FONT_RE = /^[A-Za-z0-9 -]{1,40} \(Core 12\)$/;
const customOrder = [];
export function registerCustomFont(name, { dataUrl, core12Id }) {
  if (!CUSTOM_FONT_RE.test(name) || typeof dataUrl !== 'string' || !dataUrl.startsWith('data:font/ttf;base64,')) return;
  FONTS[name] = { custom: true, core12Id, dataUrl, kind: 'custom', fallback: 'system-ui, sans-serif' };
  if (!customOrder.includes(name)) customOrder.push(name);
  try { // live pages (style kit previews in this window) pick up the change right away
    const old = [...(document.fonts || [])].filter(ff => ff.family === name || ff.family === `"${name}"`);
    old.forEach(ff => document.fonts.delete(ff));
    const ff = new FontFace(name, `url(${dataUrl})`); document.fonts.add(ff); ff.load().catch(() => { });
  } catch { }
}
export function unregisterCustomFont(name) {
  if (FONTS[name]?.custom) delete FONTS[name];
  const i = customOrder.indexOf(name); if (i >= 0) customOrder.splice(i, 1);
  try { [...(document.fonts || [])].filter(ff => ff.family === name || ff.family === `"${name}"`).forEach(ff => document.fonts.delete(ff)); } catch { }
}
export const customFonts = () => customOrder.slice();
/** Font menu choices for a style kit: the shipped list, then Lane's own Core 12 fonts. */
export const kitFontOptions = (which) => [...(which === 'body' ? BODY_FONTS : HEADING_FONTS), ...customOrder];
const isCustomName = f => typeof f === 'string' && CUSTOM_FONT_RE.test(f);

/** Font file URLs for a family (relative to the core-43 folder). */
export function fontFiles(family) {
  const f = Object.hasOwn(FONTS, family) ? FONTS[family] : null; if (!f) return [];
  if (f.custom) return [{ url: f.dataUrl, weight: '100 900', format: 'truetype' }];
  if (f.range) return [{ url: `assets/fonts/${f.file}-latin-wght-normal.woff2`, weight: `${f.range[0]} ${f.range[1]}` }];
  return f.weights.map(w => ({ url: `assets/fonts/${f.file}-latin-${w}-normal.woff2`, weight: String(w) }));
}
/** CSS font-family value. Only fonts Core 43 ships, or Lane's Core 12 fonts, are allowed (anything else becomes Inter). */
export const fontStack = (family) => {
  if (isCustomName(family)) return `"${family}", system-ui, sans-serif`;
  const f = Object.hasOwn(FONTS, family) ? family : 'Inter'; return `"${f}", ${FONTS[f].fallback}`;
};

// ---------- Base64 cache for embedding fonts into previews and single-file exports ----------
const cache = new Map();
let base = '';
/** Set the URL base where assets/fonts lives (the app's own folder). */
export function setFontBase(u) { base = u; }
async function toDataURL(url) {
  if (url.startsWith('data:')) return url;
  if (cache.has(url)) return cache.get(url);
  const p = fetch(new URL(url, base || location.href)).then(r => { if (!r.ok) throw new Error('Font missing: ' + url); return r.blob(); })
    .then(b => new Promise((res, rej) => { const fr = new FileReader(); fr.onload = () => res(fr.result); fr.onerror = rej; fr.readAsDataURL(b); }));
  cache.set(url, p); p.catch(() => cache.delete(url));
  return p;
}
/** @font-face CSS for the given families with fonts embedded as data URIs. */
export async function embeddedFontCss(families) {
  const out = [];
  for (const fam of [...new Set(families)].filter(f => Object.hasOwn(FONTS, f))) {
    for (const f of fontFiles(fam)) {
      try { out.push(`@font-face{font-family:"${fam}";src:url(${await toDataURL(f.url)}) format("${f.format || 'woff2'}");font-weight:${f.weight};font-style:normal;font-display:swap}`); }
      catch (e) { console.warn(e.message); }
    }
  }
  return out.join('\n');
}
