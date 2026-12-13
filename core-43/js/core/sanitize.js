// Cleans data that comes from outside the app (imported kits, projects and backups) so a crafted
// file can never inject code into Core 43 or into an exported client site. The renderer also
// guards its own output (defense in depth); this module makes stored data well-formed.
import { FONTS } from '../kits/fonts.js';
import { normHex } from '../kits/color.js';
import { normalizeProject } from './models.js';
import { BLOCKS } from '../templates/blocks.js';

const str = (v, max = 2000) => (typeof v === 'string' ? v : v == null ? '' : String(v)).slice(0, max);
const pick = (v, allowed, dflt) => (allowed.includes(v) ? v : dflt);
const int = (v, min, max, dflt) => { const n = Math.round(Number(v)); return Number.isFinite(n) ? Math.max(min, Math.min(max, n)) : dflt; };
export const ID_RE = /^[A-Za-z0-9_-]{1,64}$/;
export const safeId = (v, fallback = '') => (typeof v === 'string' && ID_RE.test(v) ? v : fallback);

export const HEADING_WEIGHTS = [400, 500, 600, 700, 800, 900];
export const KIT_ENUMS = {
  button: ['solid', 'pill', 'sharp', 'outline'],
  spacing: ['compact', 'normal', 'airy'],
  headingCase: ['none', 'upper'],
  imageTreatment: ['rounded', 'frame', 'duotone', 'none'],
  ctaRole: ['primary', 'accent'],
};
const KIT_DEFAULTS = { button: 'solid', spacing: 'normal', headingCase: 'none', imageTreatment: 'rounded', ctaRole: 'primary' };
const PALETTE_KEYS = ['primary', 'secondary', 'accent', 'bg', 'surface', 'text', 'muted'];

/** A font family Core 43 actually ships, or the fallback. */
export const safeFont = (f, fallback = 'Inter') => (typeof f === 'string' && Object.hasOwn(FONTS, f) ? f : fallback);

function cleanPalette(p = {}) {
  const out = {};
  for (const k of PALETTE_KEYS) { const h = normHex(p?.[k]); if (h) out[k] = h; }
  if (!out.primary) out.primary = '#0B4F8A';
  return out;
}

/** Returns a clean copy of a style kit. Unknown fields are dropped. */
export function sanitizeKit(k) {
  if (!k || typeof k !== 'object') throw new Error('That kit file has no kit in it.');
  const out = {
    id: safeId(k.id, ''), name: str(k.name, 80).trim() || 'Imported kit', category: str(k.category, 40).replace(/[^a-z0-9-]/gi, ''),
    note: str(k.note, 300), palette: cleanPalette(k.palette),
    fonts: { heading: safeFont(k.fonts?.heading), body: safeFont(k.fonts?.body) },
    headingWeight: pick(Number(k.headingWeight), HEADING_WEIGHTS, 700),
    radius: int(k.radius, 0, 32, 8), shadow: int(k.shadow, 0, 3, 1),
  };
  for (const [key, allowed] of Object.entries(KIT_DEFAULTS)) out[key] = pick(k[key], KIT_ENUMS[key], allowed);
  if (k.palette?.dark && typeof k.palette.dark === 'object') out.palette.dark = cleanPalette(k.palette.dark);
  if (k.silver === true) out.silver = true;
  if (k.createdAt) out.createdAt = str(k.createdAt, 40);
  if (k.updatedAt) out.updatedAt = str(k.updatedAt, 40);
  if (k.fromKit) out.fromKit = safeId(k.fromKit, '');
  return out;
}

const IMG_DATA_RE = /^data:image\/(?:png|jpeg|webp|gif);base64,[A-Za-z0-9+/=]+$/;
/** True for an image data URL Core 43 can safely embed. */
export const isSafeImageDataUrl = (u) => typeof u === 'string' && IMG_DATA_RE.test(u);

const MIMES = ['image/png', 'image/jpeg', 'image/webp', 'image/gif'];
/** Clean an imported image record's fields (from a project export or backup). Returns null if unusable. */
export function sanitizeAsset(a) {
  if (!a || typeof a !== 'object' || !safeId(a.id)) return null;
  return {
    id: a.id, projectId: safeId(a.projectId, '') || null,
    kind: pick(a.kind, ['logo', 'hero', 'photo', 'gallery', 'team', 'signature', 'image'], 'photo'),
    name: str(a.name, 120), alt: str(a.alt, 300), caption: str(a.caption, 300), mime: pick(a.mime, MIMES, 'image/jpeg'),
    width: int(a.width, 1, 10000, 1200), height: int(a.height, 1, 10000, 800), bytes: int(a.bytes, 0, 50e6, 0),
    originalBytes: int(a.originalBytes, 0, 500e6, 0), createdAt: str(a.createdAt, 40),
  };
}

/**
 * Clean an imported project: fill the normal shape, keep only safe ids, and drop fields that have
 * no screen in the app yet (custom CSS, a forms endpoint), so nothing hidden rides along.
 */
export function sanitizeProject(p) {
  if (!p || typeof p !== 'object') throw new Error('That file has no project in it.');
  const out = normalizeProject(JSON.parse(JSON.stringify(p)));
  out.id = safeId(out.id, '');
  out.kitId = safeId(out.kitId, '') || null;
  out.logoAssetId = safeId(out.logoAssetId, '') || null;
  out.heroAssetId = safeId(out.heroAssetId, '') || null;
  out.category = str(out.category, 40).replace(/[^a-z0-9-]/gi, '') || 'other';
  out.gallery = (Array.isArray(out.gallery) ? out.gallery : []).filter(g => safeId(g));
  for (const m of out.business.team || []) if (m && m.photoAssetId) m.photoAssetId = safeId(m.photoAssetId, '') || null;
  if (Array.isArray(out.business?.hours)) out.business.hours = out.business.hours.filter(Boolean).map((h, i) => ({ day: int(h.day, 0, 6, i % 7), open: cleanTime(h.open, '09:00'), close: cleanTime(h.close, '17:00'), closed: !!h.closed }));
  for (const pg of out.pages || []) {
    pg.id = safeId(pg.id, '') || `pg${Math.random().toString(36).slice(2, 10)}`;
    pg.sections = (Array.isArray(pg.sections) ? pg.sections : []).filter(s => s && typeof s.type === 'string' && Object.hasOwn(BLOCKS, s.type)).map(s => ({ ...s, id: safeId(s.id, '') || `s${Math.random().toString(36).slice(2, 10)}`, variant: str(s.variant, 20), hidden: !!s.hidden }));
  }
  out.site.customCss = '';
  delete out.site.formsEndpoint;
  return out;
}

const TIME_RE = /^([01]\d|2[0-3]):[0-5]\d$/;
const cleanTime = (t, d) => (typeof t === 'string' && TIME_RE.test(t) ? t : d);
export const isTime = (t) => typeof t === 'string' && TIME_RE.test(t);
