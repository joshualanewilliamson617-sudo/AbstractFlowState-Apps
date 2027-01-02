// Core 12 (Glyphora) data: font sets saved on this device (one record per font set in Core 43's
// database), the starting character set, cleaning of imported files, and the link that puts
// Lane's own fonts into Core 43's style kits so websites can use them.
import * as db from '../core/db.js';
import { uid, now } from '../core/util.js';
import { emit } from '../core/store.js';
import { buildTTF, ttfDataUrl } from './ttf.js';
import { registerCustomFont, unregisterCustomFont, CUSTOM_FONT_RE } from '../kits/fonts.js';

export const KEY_PREFIX = 'core12:';
const NAME_RE = /[^A-Za-z0-9 -]/g;

// ---------- The starting set of characters ----------
const range = (a, b) => Array.from({ length: b - a + 1 }, (_, i) => a + i);
export const SETS = {
  upper: { label: 'A to Z', cps: range(65, 90) },
  lower: { label: 'a to z', cps: range(97, 122) },
  digits: { label: '0 to 9', cps: range(48, 57) },
  punct: { label: 'Marks', cps: [32, ...range(33, 47), ...range(58, 64), ...range(91, 96), ...range(123, 126)] },
};
export const PUA_START = 0xe000, PUA_END = 0xf8ff; // private codes for Lane's own symbols

/** What a character is called on its cell. */
export function charLabel(cp) {
  if (cp === 32) return 'space';
  if (cp >= PUA_START && cp <= PUA_END) return 'symbol';
  return String.fromCodePoint(cp);
}
export const cpHex = cp => cp.toString(16).toUpperCase().padStart(4, '0');

export function blankGlyph(cp, font, extra = {}) {
  const em = font?.em || 1000;
  const adv = cp === 32 ? Math.round(em * 0.28) : Math.round(em * 0.6);
  return { cp, name: extra.name || '', adv, contours: [], cells: null, back: null, backOpacity: 0.35, backBox: null, ...extra };
}

export function newFont(name = 'My font') {
  const f = {
    id: uid(), name: cleanName(name) || 'My font', designer: '', version: 1, copyright: '', license: '',
    em: 1000, ascent: 800, descent: 200, xHeight: 500, capHeight: 700,
    grid: { size: 50, show: true, snap: true }, guides: [], glyphs: {}, order: [],
    useInSites: true, createdAt: now(), updatedAt: now(),
  };
  for (const s of ['upper', 'lower', 'digits', 'punct']) for (const cp of SETS[s].cps) addGlyph(f, cp);
  return f;
}
export function addGlyph(font, cp, extra = {}) {
  const k = cpHex(cp);
  if (!font.glyphs[k]) { font.glyphs[k] = blankGlyph(cp, font, extra); font.order.push(k); }
  return font.glyphs[k];
}
/** The next free private code, for a new symbol of Lane's own language. */
export function nextSymbolCp(font) {
  for (let cp = PUA_START; cp <= PUA_END; cp++) if (!font.glyphs[cpHex(cp)]) return cp;
  return null;
}
export const cleanName = s => String(s || '').replace(NAME_RE, '').replace(/\s+/g, ' ').trim().slice(0, 40);
export const familyName = f => `${cleanName(f.name) || 'My font'} (Core 12)`;
export const hasInk = g => !!(g && (g.contours?.length || g.cells?.list?.length));

// ---------- Saving ----------
export async function listFonts() {
  const rows = (await db.all('kv')).filter(r => typeof r.key === 'string' && r.key.startsWith(KEY_PREFIX) && r.value);
  return rows.map(r => r.value).sort((a, b) => String(b.updatedAt).localeCompare(String(a.updatedAt)));
}
export async function getFont(id) { return db.kvGet(KEY_PREFIX + id); }
export async function saveFont(f) {
  f.updatedAt = now();
  await db.kvSet(KEY_PREFIX + f.id, f);
  emit('core12', f);
  scheduleRegister(f);
}
export async function deleteFont(f) {
  await db.del('kv', KEY_PREFIX + f.id);
  unregisterCustomFont(familyName(f));
  emit('core12', null);
}
/** A unique font name among the saved fonts. */
export async function uniqueName(name, exceptId = '') {
  const base = cleanName(name) || 'My font';
  const taken = new Set((await listFonts()).filter(f => f.id !== exceptId).map(f => cleanName(f.name).toLowerCase()));
  if (!taken.has(base.toLowerCase())) return base;
  for (let i = 2; i < 999; i++) { const n = `${base.slice(0, 36)} ${i}`; if (!taken.has(n.toLowerCase())) return n; }
  return base + ' ' + uid().slice(-4);
}

// ---------- Websites: Core 12 fonts in the style kits ----------
const regTimers = new Map();
const registered = new Map(); // font id -> family name
function scheduleRegister(f) {
  clearTimeout(regTimers.get(f.id));
  regTimers.set(f.id, setTimeout(() => registerFont(f), 400));
}
export function registerFont(f) {
  const old = registered.get(f.id);
  if (old && old !== familyName(f)) unregisterCustomFont(old);
  if (!f.useInSites || !Object.values(f.glyphs || {}).some(hasInk)) { if (old) unregisterCustomFont(old); registered.delete(f.id); return; }
  try {
    const fam = familyName(f);
    registerCustomFont(fam, { dataUrl: ttfDataUrl(buildTTF(f)), core12Id: f.id });
    registered.set(f.id, fam);
  } catch (e) { console.warn('Core 12 font could not be built:', e); }
}
/** At start-up: every saved Core 12 font that's switched on for websites joins the style kit lists. */
export async function registerAllFonts() {
  try { for (const f of await listFonts()) registerFont(f); } catch (e) { console.warn('Core 12 fonts:', e); }
}

// ---------- Cleaning fonts that come in from a file ----------
const num = (v, lo, hi, d) => { const n = Number(v); return Number.isFinite(n) ? Math.max(lo, Math.min(hi, Math.round(n))) : d; };
const pt = (p) => (p && typeof p === 'object' ? { x: num(p.x, -20000, 20000, 0), y: num(p.y, -20000, 20000, 0) } : null);
function cleanContour(c) {
  if (!c || !Array.isArray(c.pts)) return null;
  const kind = ['pen', 'brush', 'cells'].includes(c.kind) ? c.kind : 'pen';
  const pts = c.pts.slice(0, 4000).map(p => ({ ...pt(p), smooth: p?.smooth === true, in: pt(p?.in), out: pt(p?.out) }));
  return pts.length ? { kind, closed: c.closed !== false, pts } : null;
}
const isSafeImg = s => typeof s === 'string' && s.length < 4e6 && /^data:image\/(png|jpeg|webp);base64,[A-Za-z0-9+/=]+$/.test(s);
function cleanGlyph(g) {
  const cp = num(g?.cp, 1, 0xffff, 0); if (!cp) return null;
  const out = blankGlyph(cp, null);
  out.name = String(g.name || '').replace(/[<>]/g, '').slice(0, 40);
  out.adv = num(g.adv, 0, 20000, out.adv);
  out.contours = (Array.isArray(g.contours) ? g.contours.slice(0, 400) : []).map(cleanContour).filter(Boolean);
  if (g.cells && Array.isArray(g.cells.list)) out.cells = { size: num(g.cells.size, 2, 1000, 50), list: g.cells.list.slice(0, 20000).filter(s => typeof s === 'string' && /^-?\d{1,5},-?\d{1,5}$/.test(s)) };
  if (isSafeImg(g.back)) { out.back = g.back; out.backOpacity = Math.max(0.05, Math.min(1, Number(g.backOpacity) || 0.35)); if (g.backBox) out.backBox = { x: num(g.backBox.x, -20000, 20000, 0), y: num(g.backBox.y, -20000, 20000, 0), w: num(g.backBox.w, 1, 40000, 1000), h: num(g.backBox.h, 1, 40000, 1000) }; }
  return out;
}
/** Make a clean font record from an imported .core12.json file. Throws a plain-language error. */
export function cleanFont(j) {
  const f0 = j?.app === 'core12' ? j.font : j;
  if (!f0 || typeof f0 !== 'object' || !f0.glyphs || typeof f0.glyphs !== 'object') throw new Error('This is not a Core 12 font set file.');
  const f = newFont(f0.name); f.glyphs = {}; f.order = [];
  Object.assign(f, {
    designer: String(f0.designer || '').slice(0, 80), version: Math.max(0.001, Math.min(999, Number(f0.version) || 1)),
    copyright: String(f0.copyright || '').slice(0, 200), license: String(f0.license || '').slice(0, 300),
    em: num(f0.em, 16, 16384, 1000), ascent: num(f0.ascent, 0, 16384, 800), descent: num(f0.descent, 0, 16384, 200),
    xHeight: num(f0.xHeight, 0, 16384, 500), capHeight: num(f0.capHeight, 0, 16384, 700),
    grid: { size: num(f0.grid?.size, 2, 1000, 50), show: f0.grid?.show !== false, snap: f0.grid?.snap !== false },
    guides: (Array.isArray(f0.guides) ? f0.guides.slice(0, 200) : []).map(g => ({ id: uid(), axis: g?.axis === 'y' ? 'y' : 'x', pos: num(g?.pos, -20000, 20000, 0), label: String(g?.label || '').replace(/[<>]/g, '').slice(0, 30) })),
    useInSites: f0.useInSites !== false,
  });
  for (const k of Object.keys(f0.glyphs).slice(0, 6000)) { const g = cleanGlyph(f0.glyphs[k]); if (g) { const key = cpHex(g.cp); if (!f.glyphs[key]) { f.glyphs[key] = g; f.order.push(key); } } }
  if (!f.order.length) throw new Error('That font set file has no characters in it.');
  return f;
}
export { CUSTOM_FONT_RE };
