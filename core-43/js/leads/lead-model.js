// Leads: record shape, CSV mapping, gap detection, re-import matching, filters, sorting and reminders.
// Everything here is pure (no database, no DOM) so it is unit-tested in tests/unit/leads.test.mjs.
// Leads hold PUBLIC business info only. Never add owner or employee personal details.
import { uid, now, slugify, formatPhone, telHref } from '../core/util.js';
import { categoryFromText, catById } from '../core/models.js';
import { parseCsvObjects } from '../core/csv.js';

// ---------- Statuses ----------
export const STATUSES = [
  { id: 'new', label: 'Not contacted' },
  { id: 'contacted', label: 'Contacted' },
  { id: 'demo', label: 'Demo sent' },
  { id: 'meeting', label: 'Meeting' },
  { id: 'proposal', label: 'Proposal sent' },
  { id: 'signed', label: 'Signed' },
  { id: 'client', label: 'Client' },
  { id: 'lost', label: 'Not interested' },
];
export const statusLabel = id => (STATUSES.find(s => s.id === id) || STATUSES[0]).label;
export const isStatus = id => STATUSES.some(s => s.id === id);

// ---------- CSV columns ----------
// The research file's header, in order. Export writes these first so the file round-trips.
export const CSV_FIELDS = [
  ['business_name', 'businessName'], ['category', 'category'], ['area', 'area'], ['public_phone_or_contact', 'publicPhoneOrContact'],
  ['has_website', 'hasWebsite'], ['works_on_phones', 'mobileFriendly'], ['chatbot_or_live_chat', 'hasChat'],
  ['online_booking_or_ordering', 'hasBookingOrdering'], ['contact_or_lead_form', 'hasLeadForm'], ['rating_and_review_count', 'ratingText'],
  ['last_site_update', 'lastSiteUpdate'], ['opportunity_score', 'score'], ['score_reason', 'scoreReason'], ['source_url', 'sourceUrl'],
];
export const PUBLIC_FIELDS = CSV_FIELDS.map(([, f]) => f).concat(['website', 'email']);
// Lane's own columns, added after the research columns on export.
export const LANE_CSV = [['status', 'status'], ['follow_up', 'followUpAt'], ['follow_up_note', 'followUpNote'], ['notes', 'notes'],
  ['website', 'website'], ['public_email', 'email'], ['in_latest_import', 'inLatestImport'], ['project_id', 'projectId']];

// Other spellings people use in their own spreadsheets, so a hand-made CSV still imports.
const ALIASES = {
  businessName: ['business_name', 'business', 'name', 'company', 'business name', 'company name'],
  category: ['category', 'type', 'industry'],
  area: ['area', 'city', 'town', 'location'],
  publicPhoneOrContact: ['public_phone_or_contact', 'phone', 'phone number', 'contact', 'public phone'],
  hasWebsite: ['has_website', 'website status', 'has website'],
  mobileFriendly: ['works_on_phones', 'mobile', 'mobile friendly', 'works on phones'],
  hasChat: ['chatbot_or_live_chat', 'chat', 'chatbot', 'live chat'],
  hasBookingOrdering: ['online_booking_or_ordering', 'booking', 'ordering', 'online booking'],
  hasLeadForm: ['contact_or_lead_form', 'lead form', 'contact form', 'form'],
  ratingText: ['rating_and_review_count', 'rating', 'reviews', 'google rating'],
  lastSiteUpdate: ['last_site_update', 'last update', 'last updated'],
  score: ['opportunity_score', 'score', 'opportunity'],
  scoreReason: ['score_reason', 'reason', 'why'],
  sourceUrl: ['source_url', 'source', 'url', 'link', 'facebook'],
  website: ['website', 'site', 'web'],
  email: ['public_email', 'email', 'e-mail'],
  status: ['status'], followUpAt: ['follow_up', 'follow up', 'followup'], followUpNote: ['follow_up_note'], notes: ['notes', 'note'],
};
const normHead = h => String(h || '').toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
// Columns Core 43 writes on export that are worked out again on import (never copied back in).
const OWN_EXPORT = new Set(['project category', 'in latest import', 'project id', 'last status change'].map(normHead));

/** Work out which CSV column feeds which lead field. Returns { map: {field: header}, unknown: [headers] }. */
export function mapHeaders(headers) {
  const map = {}, used = new Set();
  for (const [field, names] of Object.entries(ALIASES)) {
    const want = names.map(normHead);
    const h = headers.find(x => !used.has(x) && want.includes(normHead(x)));
    if (h) { map[field] = h; used.add(h); }
  }
  return { map, unknown: headers.filter(h => !used.has(h) && !OWN_EXPORT.has(normHead(h)) && h.trim()) };
}

const MAX = { notes: 20000, scoreReason: 600, followUpNote: 300 };
const clip = (v, n = 300) => String(v ?? '').replace(/\u0000/g, '').trim().slice(0, n);
/** Longest text kept for each public field (the same limit on import and on save, so nothing looks "changed" forever). */
export const fieldMax = f => f === 'scoreReason' ? MAX.scoreReason : f === 'sourceUrl' || f === 'website' ? 500 : 300;

/** A new, empty lead. */
export function newLead(fields = {}) {
  const t = now();
  return normalizeLead({ id: uid(), createdAt: t, updatedAt: t, rev: 0, deletedAt: null, source: 'manual', ...fields });
}

/** Fill in missing fields and coerce types (forward compatible, safe on imported data). */
export function normalizeLead(l) {
  for (const f of PUBLIC_FIELDS) if (f !== 'score') l[f] = clip(l[f], fieldMax(f));
  l.score = toScore(l.score);
  l.categoryId = l.categoryId && catById(l.categoryId).id === l.categoryId ? l.categoryId : categoryFromText(l.category);
  l.status = isStatus(l.status) ? l.status : 'new';
  l.notes = clip(l.notes, MAX.notes);
  l.followUpAt = isFollowUp(l.followUpAt) ? l.followUpAt : '';
  l.followUpNote = clip(l.followUpNote, MAX.followUpNote);
  l.outreach = clip(l.outreach, 5000);   // last saved outreach draft
  l.history = Array.isArray(l.history) ? l.history.slice(-200) : [];
  // Imported leads keep the key they were imported with, so fixing a name by hand still matches the next import.
  if (!l.importKey || l.source === 'manual') l.importKey = l.businessName ? leadKey(l.businessName, l.area) : (l.importKey || '');
  l.inLatestImport = l.inLatestImport !== false;
  l.projectId ??= null; l.deletedAt ??= null; l.source ||= 'manual';
  l.projectIds = Array.isArray(l.projectIds) ? l.projectIds.filter(x => typeof x === 'string').slice(-50) : (l.projectId ? [l.projectId] : []);
  l.extra = l.extra && typeof l.extra === 'object' && !Array.isArray(l.extra) ? l.extra : {};
  return l;
}
export function toScore(v) {
  if (v === '' || v == null) return null;
  const n = Math.round(Number(String(v).replace(/[^\d.]/g, '')));
  return Number.isFinite(n) && String(v).match(/\d/) ? Math.max(0, Math.min(10, n)) : null;
}
/** Follow-up is a local date "2026-12-14" or local date and time "2026-12-14T09:30". */
export const isFollowUp = v => typeof v === 'string' && /^\d{4}-\d{2}-\d{2}(T([01]\d|2[0-3]):[0-5]\d)?$/.test(v);

// ---------- Matching on re-import: business name + town ----------
const STOP = /\b(llc|inc|co|company|corp|the|and)\b/g;
export function normName(s) {
  return String(s || '').toLowerCase().normalize('NFKD').replace(/[̀-ͯ]/g, '').replace(/&/g, ' and ').replace(/['’]/g, '')
    .replace(/[^a-z0-9]+/g, ' ').replace(STOP, ' ').replace(/\s+/g, ' ').trim();
}
/** Towns in an area string: "Lyman / Duncan / Spartanburg" -> ["Lyman", "Duncan", "Spartanburg"]. */
export function towns(area) {
  return String(area || '').split(/\s*(?:\/|\+|,|;|\band\b)\s*/i).map(t => t.replace(/\(.*?\)/g, '').replace(/\bcounty\b/i, '').trim()).filter(Boolean)
    .map(t => t.replace(/\s+/g, ' ').replace(/\b\w/g, c => c.toUpperCase()));
}
/** Match key: normalized name + first town, so "Spartanburg" and "Spartanburg (downtown)" still match. */
export const leadKey = (name, area) => normName(name) + '|' + slugify(towns(area)[0] || '');

/** Turn one CSV row object into lead fields using a header map from mapHeaders(). */
export function rowToFields(row, map, unknown = []) {
  const f = {};
  for (const [field, h] of Object.entries(map)) f[field] = row[h] ?? '';
  if (f.status !== undefined) { const s = STATUSES.find(x => x.id === normHead(f.status) || normHead(x.label) === normHead(f.status)); f.status = s ? s.id : undefined; }
  if (f.followUpAt !== undefined && !isFollowUp(f.followUpAt)) delete f.followUpAt;
  f.score = toScore(f.score);
  if (unknown.length) f.extra = Object.fromEntries(unknown.slice(0, 20).map(h => [clip(h, 60), clip(row[h], 500)]).filter(([, v]) => v));
  for (const k of Object.keys(f)) if (f[k] === undefined) delete f[k];
  return f;
}

// ---------- Gaps (what the business is missing) ----------
// The research CSV uses short free text ("Facebook only", "yes (Wix)", "no (walk-ins)"), so gaps are read from it.
const startsNo = v => /^(no\b|none|not found)/i.test(String(v || '').trim());
export function websiteKind(l) {
  const v = String(l.hasWebsite || '').toLowerCase().trim();
  if (!v) return 'unknown';
  if (/^(facebook|instagram|fb)/.test(v)) return 'facebook';
  if (/^(no|none)\b|linktree|booksy page only/.test(v)) return 'none';
  if (/error|dead|no longer loads|down\b/.test(v)) return 'dead';
  if (/^partial/.test(v)) return 'partial';
  if (/dated|placeholder|template text|coming soon/.test(v)) return 'weak';
  if (/^yes/.test(v)) return 'yes';
  return 'unknown';
}
export const GAPS = [
  { id: 'noWebsite', label: 'No website', test: l => ['none', 'dead', 'partial'].includes(websiteKind(l)) },
  { id: 'facebookOnly', label: 'Facebook only', test: l => websiteKind(l) === 'facebook' },
  { id: 'weakSite', label: 'Dated or weak site', test: l => websiteKind(l) === 'weak' || /no\b|old table/i.test(l.mobileFriendly || '') && websiteKind(l) === 'yes' },
  { id: 'noChat', label: 'No chat', test: l => startsNo(l.hasChat) },
  { id: 'noBooking', label: 'No booking or ordering', test: l => { const v = String(l.hasBookingOrdering || '').toLowerCase().trim(); return !!v && !/^(yes|partial)/.test(v); } },
  { id: 'noForm', label: 'No lead form', test: l => startsNo(l.hasLeadForm) },
];
export const gapById = id => GAPS.find(g => g.id === id);
/** Gap ids for a lead, in display order. */
export const gapsOf = l => GAPS.filter(g => g.test(l)).map(g => g.id);

// ---------- Import plan (preview before anything changes) ----------
/**
 * Compare a CSV file against the leads already saved. Nothing is written here.
 * Returns { add: [fields], update: [{lead, changes: [{field, from, to}]}], same: [lead], missing: [lead],
 *           skipped: [{row, reason}], deleted: [lead], headers: {map, unknown} }.
 */
export function planImport(csvText, existing) {
  const { headers, rows } = parseCsvObjects(csvText);
  const hm = mapHeaders(headers);
  if (!hm.map.businessName) throw new Error('This file has no business name column. The first row must be column names, like the research file.');
  const live = existing.filter(l => !l.deletedAt), dead = existing.filter(l => l.deletedAt);
  const byKey = new Map(live.map(l => [l.importKey, l])), deadKeys = new Map(dead.map(l => [l.importKey, l]));
  const plan = { add: [], update: [], same: [], missing: [], skipped: [], deleted: [], headers: hm, total: rows.length };
  const seen = new Set(), matched = new Set(), entries = [];
  // Pass 1: read rows, skip bad ones, and claim exact name + town matches first.
  rows.forEach((row, i) => {
    const f = rowToFields(row, hm.map, hm.unknown);
    const line = i + 2; // spreadsheet row number (header is row 1)
    if (!clip(f.businessName)) return plan.skipped.push({ line, reason: 'No business name' });
    const key = leadKey(f.businessName, f.area);
    if (seen.has(key)) return plan.skipped.push({ line, name: f.businessName, reason: 'Listed twice in this file (first one kept)' });
    seen.add(key);
    const cur = byKey.get(key);
    if (cur && !matched.has(cur.id)) matched.add(cur.id);
    entries.push({ f, key, cur: cur || null });
  });
  // Pass 2: a town spelled differently falls back to the name alone, only when exactly one unclaimed lead has it.
  for (const e of entries) {
    if (e.cur) continue;
    const same = live.filter(l => !matched.has(l.id) && normName(l.businessName) === normName(e.f.businessName));
    if (same.length === 1) { e.cur = same[0]; matched.add(same[0].id); }
  }
  for (const { f, key, cur } of entries) {
    if (!cur && deadKeys.has(key)) { plan.deleted.push(deadKeys.get(key)); continue; }
    if (!cur) { plan.add.push(f); continue; }
    const changes = [];
    for (const field of PUBLIC_FIELDS) {
      if (!(field in f)) continue;
      const to = field === 'score' ? f.score : clip(f[field], fieldMax(field));
      const from = cur[field] ?? (field === 'score' ? null : '');
      // An empty cell never wipes a value that is already saved.
      if ((to === '' || to == null) && from !== '' && from != null) continue;
      if (String(to ?? '') !== String(from ?? '')) changes.push({ field, from, to });
    }
    if (changes.length || cur.inLatestImport === false) plan.update.push({ lead: cur, changes }); else plan.same.push(cur);
  }
  plan.missing = live.filter(l => !matched.has(l.id) && l.source !== 'manual');
  return plan;
}

/** Field labels for the import preview and the edit form. */
export const FIELD_LABELS = {
  businessName: 'Business name', category: 'Category', area: 'Area', publicPhoneOrContact: 'Public phone or contact page', hasWebsite: 'Has a website?',
  mobileFriendly: 'Works on phones?', hasChat: 'Chat on site?', hasBookingOrdering: 'Online booking or ordering?', hasLeadForm: 'Contact or lead form?',
  ratingText: 'Rating and review count (as shown publicly)', lastSiteUpdate: 'Last site update', score: 'Opportunity score (1–10)', scoreReason: 'Why this score',
  sourceUrl: 'Source link (where the info came from)', website: 'Website', email: 'Public business email',
};

// ---------- Filters and sorting ----------
export const defaultFilters = () => ({ q: '', cat: '', town: '', status: '', minScore: 0, maxScore: 10, gaps: [], follow: '', show: 'active', sort: 'score' });

/** Every town mentioned across the leads, most common first. */
export function townOptions(leads) {
  const n = new Map();
  for (const l of leads) for (const t of towns(l.area)) n.set(t, (n.get(t) || 0) + 1);
  return [...n.entries()].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0])).map(([t]) => t);
}

export function filterLeads(leads, f, today = todayStr()) {
  const q = String(f.q || '').toLowerCase().trim(), qDigits = q.replace(/\D/g, '');
  return leads.filter(l => {
    if (f.show === 'deleted' ? !l.deletedAt : l.deletedAt) return false;
    if (f.show === 'missing' && l.inLatestImport !== false) return false;
    if (f.cat && l.categoryId !== f.cat) return false;
    if (f.town && !towns(l.area).some(t => t.toLowerCase() === f.town.toLowerCase())) return false;
    if (f.status && l.status !== f.status) return false;
    const s = l.score ?? 0;
    if (s < (f.minScore ?? 0) || s > (f.maxScore ?? 10)) return false;
    if (f.gaps?.length) { const g = gapsOf(l); if (!f.gaps.every(id => g.includes(id))) return false; }
    if (f.follow) {
      const b = followBucket(l, today);
      if (f.follow === 'due' ? !['overdue', 'today'].includes(b) : f.follow === 'none' ? !!l.followUpAt : b !== f.follow) return false;
    }
    if (q) {
      const hay = [l.businessName, l.category, l.area, l.publicPhoneOrContact, l.notes, l.followUpNote, l.scoreReason, l.email, l.website].join(' ').toLowerCase();
      const digits = String(l.publicPhoneOrContact || '').replace(/\D/g, '');
      if (!hay.includes(q) && !(qDigits.length >= 3 && digits.includes(qDigits))) return false;
    }
    return true;
  });
}

export const SORTS = [['score', 'Score, highest first'], ['name', 'Name A–Z'], ['category', 'Category'], ['area', 'Area'], ['followup', 'Follow-up date'], ['updated', 'Recently changed']];
export function sortLeads(list, by = 'score') {
  const name = (a, b) => a.businessName.localeCompare(b.businessName);
  const cmp = {
    score: (a, b) => (b.score ?? -1) - (a.score ?? -1) || name(a, b),
    name,
    category: (a, b) => catById(a.categoryId).label.localeCompare(catById(b.categoryId).label) || (b.score ?? -1) - (a.score ?? -1) || name(a, b),
    area: (a, b) => (towns(a.area)[0] || '').localeCompare(towns(b.area)[0] || '') || name(a, b),
    // Leads with a follow-up come first (soonest first); the rest after, by score.
    followup: (a, b) => (a.followUpAt ? 0 : 1) - (b.followUpAt ? 0 : 1) || (a.followUpAt || '').localeCompare(b.followUpAt || '') || (b.score ?? -1) - (a.score ?? -1),
    updated: (a, b) => (b.updatedAt || '').localeCompare(a.updatedAt || ''),
  }[by] || name;
  return [...list].sort(cmp);
}

// ---------- Follow-ups and reminders ----------
const pad = n => String(n).padStart(2, '0');
/** Local date as "YYYY-MM-DD". */
export const todayStr = (d = new Date()) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
export function addDays(dateStr, n) { const [y, m, d] = dateStr.split('-').map(Number); return todayStr(new Date(y, m - 1, d + n)); }
const dayOf = v => String(v || '').slice(0, 10);

/** "overdue" | "today" | "week" (next 6 days) | "later" | "" (none). Not-interested leads have no reminders. */
const nowHM = (d = new Date()) => `${pad(d.getHours())}:${pad(d.getMinutes())}`;
export function followBucket(l, today = todayStr(), timeNow = today === todayStr() ? nowHM() : '') {
  if (!l.followUpAt || l.deletedAt || l.status === 'lost') return '';
  const d = dayOf(l.followUpAt), t = l.followUpAt.slice(11);
  if (d < today) return 'overdue';
  if (d === today && t && timeNow && t < timeNow) return 'overdue';  // a set time that has already passed
  if (d === today) return 'today';
  if (d <= addDays(today, 6)) return 'week';
  return 'later';
}
/** Reminder lists for the dashboard and the Leads page. */
export function reminders(leads, today = todayStr(), timeNow = today === todayStr() ? nowHM() : '') {
  const out = { overdue: [], today: [], week: [] };
  for (const l of leads) { const b = followBucket(l, today, timeNow); if (out[b]) out[b].push(l); }
  for (const k of Object.keys(out)) out[k].sort((a, b) => a.followUpAt.localeCompare(b.followUpAt) || (b.score ?? 0) - (a.score ?? 0));
  return out;
}
/** Count for the nav badge: overdue plus due today. */
export const dueCount = (leads, today = todayStr(), timeNow = today === todayStr() ? nowHM() : '') => leads.filter(l => ['overdue', 'today'].includes(followBucket(l, today, timeNow))).length;

/** "Today", "Tomorrow", "Mon, Dec 14", with the time when one is set. */
export function followLabel(v, today = todayStr()) {
  if (!isFollowUp(v)) return '';
  const d = dayOf(v), [y, m, dd] = d.split('-').map(Number), t = v.slice(11);
  let s = d === today ? 'Today' : d === addDays(today, 1) ? 'Tomorrow' : d === addDays(today, -1) ? 'Yesterday'
    : new Date(y, m - 1, dd).toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric', ...(y !== Number(today.slice(0, 4)) ? { year: 'numeric' } : {}) });
  if (t) { const [h, mi] = t.split(':').map(Number); s += ` ${((h + 11) % 12) + 1}:${pad(mi)} ${h < 12 ? 'AM' : 'PM'}`; }
  return s;
}

// ---------- History ----------
/** Add a dated entry to a lead's history. Returns the entry. */
export function logHistory(l, entry) {
  const e = { at: now(), ...entry };
  l.history = [...(l.history || []), e].slice(-200);
  return e;
}
export function setStatus(l, to, note = '') {
  if (!isStatus(to) || l.status === to) return false;
  logHistory(l, { type: 'status', from: l.status, to, note: clip(note, 300) });
  l.status = to; return true;
}

// ---------- Contact helpers ----------
/** A dialable phone from the public contact text, or ''. */
export function leadPhone(l) {
  const m = String(l.publicPhoneOrContact || '').match(/(?:\+?1[\s.-]?)?\(?\d{3}\)?[\s.-]?\d{3}[\s.-]?\d{4}/);
  return m && telHref(m[0]) ? formatPhone(m[0]) : '';
}
/** A link from the contact text when it is a URL (contact page), or ''. */
export function leadContactUrl(l) {
  const m = String(l.publicPhoneOrContact || '').match(/https?:\/\/\S+/i);
  return m ? m[0].replace(/[),.]+$/, '') : '';
}
/** Where the source link points: facebook | instagram | booksy | site. */
export function sourceKind(url) {
  const h = (() => { try { const u = new URL(url); return /^https?:$/.test(u.protocol) ? u.hostname.toLowerCase() : ''; } catch { return ''; } })();
  if (!h) return '';
  if (/(^|\.)facebook\.com$|(^|\.)fb\.com$/.test(h)) return 'facebook';
  if (/(^|\.)instagram\.com$/.test(h)) return 'instagram';
  if (/booksy|vagaro|square\.site|linktr\.ee|yelp|google\.|nextdoor/.test(h)) return 'listing';
  return 'site';
}

// ---------- Lead -> project ----------
/**
 * What a new project starts with when made from a lead. Public info only.
 * Ratings are NOT copied into the site: they are someone else's numbers and need the client's OK first.
 */
export function projectPrefill(l) {
  const ts = towns(l.area);
  const src = l.sourceUrl, kind = sourceKind(src);
  const website = l.website || (kind === 'site' && ['yes', 'weak'].includes(websiteKind(l)) ? src : '');
  return {
    name: l.businessName, category: l.categoryId,
    business: {
      name: l.businessName, phone: leadPhone(l), email: l.email || '', website,
      address: { city: ts.find(t => !/county/i.test(t)) || 'Spartanburg', state: 'SC' },
      serviceArea: ts,
      social: { facebook: kind === 'facebook' ? src : '', instagram: kind === 'instagram' ? src : '' },
    },
    leadInfo: {
      leadId: l.id, sourceUrl: src, gaps: gapsOf(l).map(id => gapById(id).label), score: l.score, scoreReason: l.scoreReason,
      hasWebsite: l.hasWebsite, ratingText: l.ratingText, capturedAt: now(),
    },
  };
}
