// Data access for app records: projects, kits, packages, profile, settings.
// Views call these; these call db.js. Writes go through the save queue (autosave).
import * as db from './db.js';
import { state, queueSave, emit, on } from './store.js';
import { newProject, normalizeProject, duplicateProject, mapPhase4Assets, defaultProfile, defaultSettings } from './models.js';
import { STARTER_KITS } from '../kits/starter-kits.js';
import { PACKAGE_DEFAULTS } from '../profile/package-defaults.js';
import { copyAssets, gcAssets } from './assets.js';
import { uid, now, clone } from './util.js';

// ---------- Settings and profile ----------
export async function loadSettings() {
  const s = { ...defaultSettings(), ...(await db.kvGet('settings', {})) };
  state.settings = s; return s;
}
export function saveSettings() { const s = state.settings; queueSave('settings', () => db.kvSet('settings', s)); emit('settings', s); }
export async function loadProfile() {
  const saved = await db.kvGet('profile', null), base = defaultProfile();
  const p = saved ? { ...base, ...saved, signature: { ...base.signature, ...saved.signature }, payment: { ...base.payment, ...saved.payment } } : base;
  state.profile = p; return p;
}
export function saveProfile() { const p = state.profile; queueSave('profile', () => db.kvSet('profile', p)); }

// ---------- Projects ----------
const cache = new Map();
export async function listProjects({ includeArchived = false, includeDeleted = false } = {}) {
  // Hand back the cached object when there is one, so a change made here (archive, trash) and an
  // edit made in an open project always land on the same copy and can't overwrite each other.
  const all = (await db.all('projects')).map(r => { if (cache.has(r.id)) return cache.get(r.id); const p = normalizeProject(r); cache.set(p.id, p); return p; });
  return all.filter(p => (includeDeleted || !p.deletedAt) && (includeArchived || !p.archived || p.deletedAt)).sort((a, b) => (b.updatedAt || '').localeCompare(a.updatedAt || ''));
}
/** Load a project. The same object is returned on every call so all views edit one copy. */
export async function getProject(id) {
  if (cache.has(id)) return cache.get(id);
  const p = await db.get('projects', id); if (!p) return null;
  normalizeProject(p); cache.set(id, p); return p;
}
export function saveProject(p) {
  p.updatedAt = now();
  queueSave('project:' + p.id, () => db.put('projects', p));
  emit('project', p);
}
export async function createProject(opts) {
  const p = newProject(opts);
  if (state.settings) p.site.showCredit = state.settings.creditLinkDefault !== false; // Settings > App default
  cache.set(p.id, p); await db.put('projects', p); emit('projects'); return p;
}
export async function duplicate(p, name) {
  const c = duplicateProject(p, name);
  const map = await copyAssets(p.id, c.id);
  // Point every asset reference at the copies.
  const remap = id => map.get(id) || id;
  c.logoAssetId = remap(c.logoAssetId); c.heroAssetId = remap(c.heroAssetId); c.gallery = c.gallery.map(remap);
  c.services.forEach(s => { s.photoAssetId = remap(s.photoAssetId); }); c.business.team.forEach(m => { m.photoAssetId = remap(m.photoAssetId); });
  for (const pg of c.pages) for (const s of pg.sections) if (s.data?.photoAssetId) s.data.photoAssetId = remap(s.data.photoAssetId);
  mapPhase4Assets(c, remap);
  cache.set(c.id, c); await db.put('projects', c); emit('projects'); return c;
}
export async function setArchived(p, archived) { p.archived = archived; await db.put('projects', p); emit('projects'); }
/** Soft delete: kept in Trash for 30 days, then removed. */
export async function trashProject(p) { p.deletedAt = now(); await db.put('projects', p); emit('projects'); }
export async function restoreProject(p) { p.deletedAt = null; await db.put('projects', p); emit('projects'); }
/** Forget cached projects (after a restore or import replaced them in the database). */
export function clearProjectCache() { cache.clear(); }
on('data-replaced', clearProjectCache);
export async function purgeProject(p) {
  await db.del('projects', p.id); cache.delete(p.id); emit('projects');
  await gcAssets(); // its images go too, unless a snapshot still needs them
}
export async function purgeOldTrash(days = 30) {
  const cutoff = Date.now() - days * 86400e3;
  for (const p of await listProjects({ includeArchived: true, includeDeleted: true })) if (p.deletedAt && new Date(p.deletedAt) < cutoff) await purgeProject(p);
}

// ---------- Kits ----------
export async function listKits() {
  const custom = (await db.all('kits')).filter(k => !k.deletedAt);
  // A saved copy of a starter kit (same id) replaces the built-in one.
  const byId = new Map(STARTER_KITS.map(k => [k.id, clone(k)]));
  for (const k of custom) byId.set(k.id, k);
  return [...byId.values()];
}
export async function getKit(id) {
  const k = await db.get('kits', id);
  if (k && !k.deletedAt) return k;
  return clone(STARTER_KITS.find(s => s.id === id) || STARTER_KITS[0]);
}
export function saveKit(k) { k.updatedAt = now(); queueSave('kit:' + k.id, () => db.put('kits', k)); emit('kit', k); }
export async function createKit(from, name) {
  const k = clone(from); Object.assign(k, { id: 'kit-' + uid(), name: name || (from.name + ' (my copy)'), builtIn: false, createdAt: now(), rev: 0, deletedAt: null });
  await db.put('kits', k); emit('kits'); return k;
}
export async function deleteKit(k) { if (k.builtIn) return; k.deletedAt = now(); await db.put('kits', k); emit('kits'); }
/** Reset a starter kit to its original values. */
export async function resetStarterKit(id) { await db.del('kits', id); emit('kits'); }

// ---------- Packages ----------
export async function listPackages({ includeArchived = false } = {}) {
  let list = await db.all('packages');
  if (!list.length && !(await db.kvGet('packagesSeeded'))) {
    list = PACKAGE_DEFAULTS.map((p, i) => ({ ...clone(p), order: i, archived: false, createdAt: now(), updatedAt: now(), rev: 1 }));
    await db.bulk(list.map(v => ({ store: 'packages', value: v })));
    await db.kvSet('packagesSeeded', true);
  }
  return list.filter(p => includeArchived || !p.archived).sort((a, b) => (a.order ?? 0) - (b.order ?? 0));
}
export function savePackage(p) { queueSave('pkg:' + p.id, () => db.put('packages', p)); }
export async function createPackage() {
  const all = await db.all('packages');
  const p = { id: 'pkg-' + uid(), name: 'New package', slug: '', source: 'lane', categories: [], setupMinCents: null, setupMaxCents: null, setupDefaultCents: 0, monthlyMinCents: null, monthlyMaxCents: null, monthlyDefaultCents: 0, termMonths: 12, included: [], notIncluded: [], addOns: [], why: '', order: all.length, archived: false };
  await db.put('packages', p); return p;
}
export async function restoreDefaultPackages() {
  for (const d of PACKAGE_DEFAULTS) { const cur = await db.get('packages', d.id); await db.put('packages', { ...clone(d), order: cur?.order ?? 0, archived: false, rev: cur?.rev || 0, createdAt: cur?.createdAt }); }
}
