// Cleans data that comes from outside the app (imported kits, projects and backups) so a crafted
// file can never inject code into Core 43 or into an exported client site. The renderer also
// guards its own output (defense in depth); this module makes stored data well-formed.
import { FONTS, CUSTOM_FONT_RE } from '../kits/fonts.js';
import { normHex } from '../kits/color.js';
import { normalizeProject, fixSlugs } from './models.js';
import { BLOCKS } from '../templates/blocks.js';
import { normalizeLead, isStatus, PUBLIC_FIELDS } from '../leads/lead-model.js';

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
// Lane's own Core 12 font names are kept too, even before that font has loaded on this device.
export const safeFont = (f, fallback = 'Inter') => (typeof f === 'string' && (Object.hasOwn(FONTS, f) || CUSTOM_FONT_RE.test(f)) ? f : fallback);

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
    pg.name = str(pg.name, 60) || 'Page'; pg.navLabel = str(pg.navLabel, 30); pg.inNav = pg.inNav !== false;
    pg.kind = pick(pg.kind, ['', 'privacy'], ''); pg.noindex = !!pg.noindex;
    pg.sections = (Array.isArray(pg.sections) ? pg.sections : []).filter(s => s && typeof s.type === 'string' && Object.hasOwn(BLOCKS, s.type)).map(s => cleanSection({ ...s, id: safeId(s.id, '') || `s${Math.random().toString(36).slice(2, 10)}`, variant: str(s.variant, 20), hidden: !!s.hidden }));
  }
  fixSlugs(out.pages);
  // Custom CSS from a file is kept but defanged, and switched off until Lane looks at it (Pages tab).
  const css = str(out.site.customCss, 20000).replace(/<\/?(style|script)/gi, '/* blocked */').replace(/<!--|-->/g, '');
  out.site.customCss = css; out.site.customCssReview = !!css.trim();
  out.site.footerNote = str(out.site.footerNote, 300);
  out.site.header = { sticky: out.site.header?.sticky !== false, showCall: out.site.header?.showCall !== false };
  delete out.site.formsEndpoint;
  // Phase 4: Library, store items, blog posts, booking rules, store settings, cookie notice.
  out.library = [...new Set((out.library || []).filter(g => safeId(g)))].slice(0, 500);
  out.products = (out.products || []).filter(x => x && typeof x === 'object').slice(0, 200).map(x => ({ id: safeId(x.id, '') || `pr${Math.random().toString(36).slice(2, 10)}`, name: str(x.name, 120), priceCents: x.priceCents === '' || x.priceCents == null ? '' : int(x.priceCents, 0, 1e9, 0),
    description: str(x.description, 1000), options: str(x.options, 600), photoAssetId: safeId(x.photoAssetId, '') || null, inStock: x.inStock !== false }));
  out.posts = (out.posts || []).filter(x => x && typeof x === 'object').slice(0, 200).map(x => ({ id: safeId(x.id, '') || `po${Math.random().toString(36).slice(2, 10)}`, title: str(x.title, 160),
    date: /^\d{4}-\d{2}-\d{2}$/.test(x.date) ? x.date : '', body: str(x.body, 20000), coverAssetId: safeId(x.coverAssetId, '') || null }));
  const br = out.bookingRules;
  out.bookingRules = { mode: pick(br.mode, ['request', 'slots'], 'request'), slotMinutes: pick(int(br.slotMinutes, 5, 480, 30), [15, 20, 30, 45, 60, 90, 120], 30), leadTimeHours: int(br.leadTimeHours, 0, 720, 12),
    daysAhead: int(br.daysAhead, 1, 365, 30), blackoutDates: str(br.blackoutDates, 2000).replace(/[^0-9,\s-]/g, ''), useHours: br.useHours !== false,
    days: [0, 1, 2, 3, 4, 5, 6].map(d => { const h = (Array.isArray(br.days) ? br.days : []).find(x => x && int(x.day, 0, 6, -1) === d) || {}; return { day: d, open: cleanTime(h.open, '09:00'), close: cleanTime(h.close, '17:00'), closed: h.closed === undefined ? d >= 5 : !!h.closed }; }) };
  out.site.cookieNotice = !!out.site.cookieNotice;
  out.site.store = { orderBy: pick(out.site.store?.orderBy, ['email', 'text'], 'email'), payLink: /^https:\/\/[^\s<>"]{3,300}$/i.test(out.site.store?.payLink || '') ? out.site.store.payLink : '', note: str(out.site.store?.note, 300) };
  out.leadId = safeId(out.leadId, '') || null;
  out.leadInfo = cleanLeadInfo(out.leadInfo);
  return out;
}

/** Section settings from a file: plain strings and known values only. Custom HTML waits for Lane's OK. */
function cleanSection(s) {
  const st = s.style && typeof s.style === 'object' ? s.style : {};
  s.style = { bg: pick(st.bg, ['', 'base', 'surface', 'tint', 'primary', 'secondary'], ''), pad: pick(st.pad, ['', 's', 'l'], ''), align: pick(st.align, ['', 'center'], ''),
    hidePhone: !!st.hidePhone, hideDesktop: !!st.hideDesktop, navLabel: str(st.navLabel, 30), inNav: st.inNav !== false, anchor: str(st.anchor, 40) };
  const d = s.data && typeof s.data === 'object' && !Array.isArray(s.data) ? s.data : {}, out = {};
  for (const [k, v] of Object.entries(d)) {
    if (k === 'items' && Array.isArray(v)) out.items = v.slice(0, 40).map(x => typeof x === 'string' ? str(x, 300) : { title: str(x?.title, 120), text: str(x?.text, 600), date: str(x?.date, 10), time: str(x?.time, 5), place: str(x?.place, 120) });
    else if (k === 'fields' && Array.isArray(v)) out.fields = v.slice(0, 12).map(f => ({ label: str(f?.label, 80), type: str(f?.type, 12), options: str(f?.options, 600), required: !!f?.required }));
    else if (k === 'photoAssetId') out.photoAssetId = safeId(v, '') || null;
    else if (k === 'code') { out.code = str(v, 50000); if (out.code.trim()) out.review = true; }
    else if (typeof v === 'string' && /^[a-zA-Z]{1,20}$/.test(k)) out[k] = str(v, 4000);
    else if (typeof v === 'boolean' && /^[a-zA-Z]{1,20}$/.test(k) && k !== 'review') out[k] = v;
  }
  s.data = out;
  return s;
}

/** The lead summary a project keeps (gaps, source) for decks and proposals. Strings only. */
export function cleanLeadInfo(li) {
  if (!li || typeof li !== 'object') return null;
  return { leadId: safeId(li.leadId, '') || null, sourceUrl: str(li.sourceUrl, 500), gaps: (Array.isArray(li.gaps) ? li.gaps : []).slice(0, 12).map(g => str(g, 60)).filter(Boolean),
    score: li.score == null ? null : int(li.score, 0, 10, 0), scoreReason: str(li.scoreReason, 600), hasWebsite: str(li.hasWebsite, 300), ratingText: str(li.ratingText, 300), capturedAt: str(li.capturedAt, 40) };
}

const ISO_RE = /^\d{4}-\d{2}-\d{2}T[\d:.]+Z?$/;
const iso = (v) => (typeof v === 'string' && ISO_RE.test(v) ? v : null);
/** Clean an imported lead (backup file). Text stays text; ids, dates and statuses must be valid. */
export function sanitizeLead(l) {
  if (!l || typeof l !== 'object' || !safeId(l.id)) return null;
  const out = normalizeLead(JSON.parse(JSON.stringify(l)));
  out.projectId = safeId(out.projectId, '') || null;
  out.projectIds = out.projectIds.map(x => safeId(x, '')).filter(Boolean);
  out.createdAt = iso(out.createdAt) || new Date().toISOString(); out.updatedAt = iso(out.updatedAt) || out.createdAt;
  out.deletedAt = out.deletedAt ? iso(out.deletedAt) || new Date().toISOString() : null;
  out.rev = int(out.rev, 0, 1e9, 0); out.source = str(out.source, 60) || 'manual';
  out.history = out.history.filter(h => h && typeof h === 'object').map(h => ({ at: iso(h.at) || out.updatedAt, type: str(h.type, 20) || 'note',
    from: isStatus(h.from) ? h.from : undefined, to: isStatus(h.to) ? h.to : undefined, note: str(h.note, 300) }));
  out.extra = Object.fromEntries(Object.entries(out.extra).slice(0, 20).map(([k, v]) => [str(k, 60), str(v, 500)]));
  const allowed = new Set(['id', 'createdAt', 'updatedAt', 'rev', 'deletedAt', 'source', ...PUBLIC_FIELDS, 'categoryId', 'status', 'notes', 'followUpAt', 'followUpNote',
    'outreach', 'history', 'importKey', 'inLatestImport', 'projectId', 'projectIds', 'extra', 'lastImportAt']);
  for (const k of Object.keys(out)) if (!allowed.has(k)) delete out[k];
  if (out.lastImportAt) out.lastImportAt = iso(out.lastImportAt);
  return out;
}

const TIME_RE = /^([01]\d|2[0-3]):[0-5]\d$/;
const cleanTime = (t, d) => (typeof t === 'string' && TIME_RE.test(t) ? t : d);
export const isTime = (t) => typeof t === 'string' && TIME_RE.test(t);
