// Record shapes and defaults. normalize* functions fill in any missing fields so older saved
// records keep working after new fields are added (never remove a field once shipped).
import { uid, now, clone } from './util.js';

// ---------- Categories ----------
// group decides the default page layout; schema is the schema.org LocalBusiness subtype.
export const CATEGORIES = [
  { id: 'hvac', label: 'HVAC (heating & air)', group: 'service', schema: 'HVACBusiness', kit: 'k-trade-steel' },
  { id: 'plumbing', label: 'Plumbing', group: 'service', schema: 'Plumber', kit: 'k-trade-navy' },
  { id: 'electrical', label: 'Electrical', group: 'service', schema: 'Electrician', kit: 'k-trade-volt' },
  { id: 'lawn', label: 'Lawn care & landscaping', group: 'service', schema: 'HomeAndConstructionBusiness', kit: 'k-lawn' },
  { id: 'cleaning', label: 'Cleaning', group: 'service', schema: 'HomeAndConstructionBusiness', kit: 'k-clean' },
  { id: 'pressure', label: 'Pressure washing', group: 'service', schema: 'HomeAndConstructionBusiness', kit: 'k-pressure' },
  { id: 'restaurant', label: 'Restaurant', group: 'food', schema: 'Restaurant', kit: 'k-resto-warm' },
  { id: 'foodtruck', label: 'Food truck', group: 'food', schema: 'FoodEstablishment', kit: 'k-foodtruck' },
  { id: 'salon', label: 'Salon / barber', group: 'appointment', schema: 'HairSalon', kit: 'k-salon' },
  { id: 'auto', label: 'Auto repair & detailing', group: 'service', schema: 'AutoRepair', kit: 'k-auto' },
  { id: 'church', label: 'Church / nonprofit', group: 'community', schema: 'Church', kit: 'k-church' },
  { id: 'retail', label: 'Retail shop', group: 'retail', schema: 'Store', kit: 'k-retail' },
  { id: 'contractor', label: 'Contractor / remodeling', group: 'service', schema: 'GeneralContractor', kit: 'k-contractor' },
  { id: 'fitness', label: 'Fitness', group: 'appointment', schema: 'HealthClub', kit: 'k-fitness' },
  { id: 'professional', label: 'Professional services', group: 'appointment', schema: 'ProfessionalService', kit: 'k-pro' },
  { id: 'other', label: 'Other local business', group: 'service', schema: 'LocalBusiness', kit: 'k-pro' },
];
export const catById = id => CATEGORIES.find(c => c.id === id) || CATEGORIES[CATEGORIES.length - 1];

/** Map a research CSV category ("Lawn care", "HVAC / plumbing / electrical", "Barber"...) to a category id. */
export function categoryFromText(t) {
  const s = String(t || '').toLowerCase();
  // A leading word wins ("Retail thrift / nonprofit" is a shop), then the first rule that matches.
  const rules = [[/^retail/, 'retail'], [/^(church|ministr)/, 'church'], [/hvac|heating|air cond/, 'hvac'], [/plumb|drain|septic/, 'plumbing'], [/electric/, 'electrical'],
    [/lawn|landscap|tree|mow/, 'lawn'], [/pressure|power wash|soft wash/, 'pressure'], [/clean|maid|janitor/, 'cleaning'],
    [/food truck/, 'foodtruck'], [/restaurant|grill|bbq|cafe|diner|pizza|bakery|food|kitchen|seafood/, 'restaurant'],
    [/barber|salon|\bnails?\b|hair|beauty|\bspas?\b|\blash/, 'salon'], [/auto|detail|body shop|tire|mechanic|car /, 'auto'],
    [/church|ministr|nonprofit|non-profit|charity/, 'church'], [/retail|boutique|thrift|resale|shop|store/, 'retail'],
    [/contract|remodel|roof|construct|handyman|paint/, 'contractor'], [/fitness|gym|yoga|crossfit|trainer/, 'fitness'],
    [/law|account|insur|real estate|consult|tax|dental|clinic/, 'professional']];
  for (const [re, id] of rules) if (re.test(s)) return id;
  return 'other';
}

// ---------- Default section layout per category group ----------
// Each entry is [type, variant]. Sections with no content are hidden automatically by the renderer.
export const LAYOUTS = {
  service: [['callbar', 'a'], ['emergency', 'a'], ['hero', 'a'], ['proof', 'a'], ['services', 'a'], ['about', 'a'], ['gallery', 'a'],
    ['testimonials', 'a'], ['area', 'a'], ['faq', 'a'], ['hours', 'a'], ['contact', 'quote'], ['footer', 'a']],
  food: [['callbar', 'a'], ['hero', 'b'], ['menu', 'a'], ['about', 'a'], ['gallery', 'a'], ['testimonials', 'a'], ['hours', 'a'],
    ['faq', 'a'], ['contact', 'catering'], ['footer', 'a']],
  appointment: [['callbar', 'a'], ['hero', 'b'], ['services', 'b'], ['about', 'a'], ['team', 'a'], ['gallery', 'a'], ['testimonials', 'a'],
    ['faq', 'a'], ['hours', 'a'], ['contact', 'booking'], ['footer', 'a']],
  community: [['hero', 'b'], ['about', 'a'], ['hours', 'a'], ['services', 'b'], ['team', 'a'], ['gallery', 'a'], ['faq', 'a'],
    ['contact', 'contact'], ['footer', 'a']],
  retail: [['callbar', 'a'], ['hero', 'b'], ['services', 'b'], ['about', 'a'], ['gallery', 'a'], ['testimonials', 'a'], ['hours', 'a'],
    ['faq', 'a'], ['contact', 'contact'], ['footer', 'a']],
};
export function defaultSections(categoryId) {
  return (LAYOUTS[catById(categoryId).group] || LAYOUTS.service).map(([type, variant]) => ({ id: uid(), type, variant, hidden: false, data: {}, style: {} }));
}

// ---------- Project ----------
export function emptyBusiness() {
  return {
    name: '', tagline: '', about: '', phone: '', email: '', website: '',
    address: { street: '', city: 'Spartanburg', state: 'SC', zip: '' }, showAddress: true,
    serviceArea: [], hours: [0, 1, 2, 3, 4, 5, 6].map(d => ({ day: d, open: '09:00', close: '17:00', closed: d >= 5 })),
    hoursNote: '', byAppointment: false, open247: false,
    social: { facebook: '', instagram: '', tiktok: '', youtube: '', google: '', yelp: '', nextdoor: '' },
    team: [], faqs: [], testimonials: [],
    proof: { years: '', license: '', insured: false, guarantee: '', ratingValue: '', ratingCount: '', ratingSource: 'Google' },
    needs: { booking: false, ordering: false, quotes: true, store: false, emergency: false },
    bookingUrl: '', orderUrl: '', ctaLabel: '', priceNote: '', yearFounded: '',
  };
}

export function newProject({ name = '', category = 'other', kitId = null, leadId = null } = {}) {
  const cat = catById(category);
  const b = emptyBusiness(); b.name = name;
  if (cat.group === 'food') { b.needs.quotes = false; b.needs.ordering = true; }
  if (cat.group === 'appointment') { b.needs.quotes = false; b.needs.booking = true; }
  if (cat.group === 'community' || cat.group === 'retail') b.needs.quotes = false;
  const t = now();
  return normalizeProject({
    id: uid(), createdAt: t, updatedAt: t, rev: 0, deletedAt: null, archived: false,
    name: name || 'Untitled project', category, kitId: kitId || cat.kit, leadId, clientId: null,
    format: 'single', status: 'draft', business: b,
    services: [], menu: [], gallery: [], logoAssetId: null, heroAssetId: null,
    library: [], products: [], posts: [], bookingRules: defaultBookingRules(),
    pages: [{ id: uid(), name: 'Home', slug: 'index', inNav: true, seo: { title: '', description: '' }, sections: defaultSections(category) }],
    site: { showCredit: true, customCss: '', chat: { mode: 'rules', greeting: '' }, darkMode: false, domain: '' },
    notes: '',
  });
}

/** Fill in missing fields on a loaded project (forward compatible). */
export function normalizeProject(p) {
  const base = emptyBusiness();
  p.business = deepFill(p.business || {}, base);
  p.services ||= []; p.menu ||= []; p.gallery ||= []; p.pages ||= [];
  // Phase 4 (Dec 15): photo Library, store items, blog posts, booking rules.
  p.library = Array.isArray(p.library) ? p.library : []; p.products = Array.isArray(p.products) ? p.products : []; p.posts = Array.isArray(p.posts) ? p.posts : [];
  p.bookingRules = deepFill(p.bookingRules && typeof p.bookingRules === 'object' ? p.bookingRules : {}, defaultBookingRules());
  if (!p.pages.length) p.pages.push({ id: uid(), name: 'Home', slug: 'index', inNav: true, seo: { title: '', description: '' }, sections: defaultSections(p.category) });
  for (const pg of p.pages) { pg.seo ||= { title: '', description: '' }; pg.sections ||= []; pg.inNav ??= true; pg.name ||= 'Page'; for (const s of pg.sections) { s.data ||= {}; s.style ||= {}; s.variant ||= 'a'; } }
  fixSlugs(p.pages);
  p.site = deepFill(p.site || {}, { showCredit: true, customCss: '', chat: { mode: 'rules', greeting: '' }, darkMode: false, domain: '', header: { sticky: true, showCall: true }, footerNote: '',
    cookieNotice: false, store: { orderBy: 'email', payLink: '', note: '' } });
  p.archived ??= false; p.deletedAt ??= null; p.notes ??= ''; p.leadId ??= null; p.leadInfo ??= null;
  return p;
}
/** Booking page rules. Request mode: the visitor suggests a time and the business confirms. Slots mode: open times from these hours. */
export function defaultBookingRules() {
  return { mode: 'request', slotMinutes: 30, leadTimeHours: 12, daysAhead: 30, blackoutDates: '', useHours: true,
    days: [0, 1, 2, 3, 4, 5, 6].map(d => ({ day: d, open: '09:00', close: '17:00', closed: d >= 5 })) };
}
/** A new store item. Prices are whole cents. */
export const newProduct = (o = {}) => ({ id: uid(), name: '', priceCents: '', description: '', options: '', photoAssetId: null, inStock: true, ...o });
/** A new blog or news post. */
export const newPost = (o = {}) => ({ id: uid(), title: '', date: new Date().toISOString().slice(0, 10), body: '', coverAssetId: null, ...o });

/** Home is always index.html; every other page gets a unique, web-safe file name. */
export const RESERVED_SLUGS = ['index', '404', 'sitemap', 'robots'];
export function fixSlugs(pages) {
  const seen = new Set();
  pages.forEach((pg, i) => {
    if (i === 0) { pg.slug = 'index'; seen.add('index'); return; }
    let base = String(pg.slug || '').toLowerCase().replace(/[^a-z0-9-]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 40)
      || String(pg.name || '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 40) || 'page';
    if (RESERVED_SLUGS.includes(base)) base += '-page';
    let slug = base, n = 2; while (seen.has(slug)) slug = `${base}-${n++}`;
    seen.add(slug); pg.slug = slug;
  });
  return pages;
}
function deepFill(target, defaults) {
  for (const k of Object.keys(defaults)) {
    const d = defaults[k];
    if (target[k] === undefined) target[k] = clone(d);
    else if (d && typeof d === 'object' && !Array.isArray(d) && target[k] && typeof target[k] === 'object' && !Array.isArray(target[k])) deepFill(target[k], d);
  }
  return target;
}

/** Deep copy with fresh ids (used by Duplicate). Asset ids are remapped by the caller. */
/** Every image id a project points at (logo, hero, gallery, team, services, section photos). */
export function referencedAssetIds(p) {
  const ids = new Set([p?.logoAssetId, p?.heroAssetId, ...(p?.gallery || [])]);
  for (const m of p?.business?.team || []) ids.add(m?.photoAssetId);
  for (const s of p?.services || []) ids.add(s?.photoAssetId);
  for (const pg of p?.pages || []) for (const sec of pg?.sections || []) ids.add(sec?.data?.photoAssetId);
  for (const it of p?.products || []) ids.add(it?.photoAssetId);
  for (const po of p?.posts || []) ids.add(po?.coverAssetId);
  ids.delete(undefined); ids.delete(null); ids.delete('');
  return ids;
}
/** Every image a project keeps: the ones the site uses plus photos waiting in its Library. */
export function keptAssetIds(p) {
  const ids = referencedAssetIds(p);
  for (const id of p?.library || []) if (id) ids.add(id);
  return ids;
}
/** Point the Phase 4 image fields (Library, store items, blog posts) at new ids. Used by Duplicate and Import. */
export function mapPhase4Assets(p, remap) {
  p.library = (p.library || []).map(remap).filter(Boolean);
  for (const it of p.products || []) if (it.photoAssetId) it.photoAssetId = remap(it.photoAssetId) || null;
  for (const po of p.posts || []) if (po.coverAssetId) po.coverAssetId = remap(po.coverAssetId) || null;
}
export function duplicateProject(p, newName) {
  const c = clone(p); const t = now();
  Object.assign(c, { id: uid(), name: newName || p.name + ' (copy)', createdAt: t, updatedAt: t, rev: 0, deletedAt: null, archived: false, leadId: p.leadId, clientId: null, status: 'draft' });
  for (const pg of c.pages) { pg.id = uid(); for (const s of pg.sections) s.id = uid(); }
  for (const list of [c.services, c.business.team, c.business.faqs, c.business.testimonials, c.menu, c.products, c.posts]) for (const it of list || []) if (it && typeof it === 'object') it.id = uid();
  return c;
}

// ---------- Profile and settings ----------
export function defaultProfile() {
  return {
    name: '', businessName: 'AbstractFlowState', logoAssetId: null, phone: '', email: '', serviceArea: 'Spartanburg, SC and nearby towns', website: '',
    signature: { type: 'typed', text: '', font: 'script1', svg: '', png: '' },
    payment: { payToName: '', mailingAddress: '', stripeNote: 'Pay online with the secure link on your invoice (card or bank).', zelle: '', cashApp: '', checkInstructions: '', termsText: 'Due within 14 days. Monthly service is billed on the same day each month.' },
  };
}
export function defaultSettings() {
  return {
    theme: 'dark', look: 'C', autosave: true, backupFrequency: 'daily', snapshotsKept: 20,
    backendUrl: '', aiRoute: 'device', aiModel: 'claude-opus-5-5', aiEffort: 'medium', deviceAiKey: '',
    creditLinkDefault: true, lastBackupAt: null, lastExportAt: null,
  };
}
