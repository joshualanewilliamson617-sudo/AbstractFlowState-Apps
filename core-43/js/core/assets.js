// Images and files stored in IndexedDB (as Blobs). Assets never change after saving, so their
// data URLs are cached in memory for fast preview renders.
import * as db from './db.js';
import { uid, now, blobToDataURL } from './util.js';
import { processImage } from '../intake/images.js';
import { referencedAssetIds, keptAssetIds } from './models.js';

const urlCache = new Map();

/** Process and store an uploaded image. Returns the asset record. */
export async function addImage(file, { projectId = null, kind = 'photo', alt = '' } = {}) {
  const img = await processImage(file, { kind });
  const rec = { id: uid(), projectId, kind, alt, caption: '', mime: img.mime, width: img.width, height: img.height, bytes: img.bytes, originalBytes: img.originalBytes, name: file.name || '', blob: img.blob, createdAt: now() };
  await db.putRaw('assets', rec);
  return rec;
}
export async function getAsset(id) { return id ? db.get('assets', id) : null; }
export async function updateAsset(id, patch) { const a = await db.get('assets', id); if (!a) return null; Object.assign(a, patch, { updatedAt: now() }); await db.putRaw('assets', a); return a; }
export async function deleteAsset(id) { urlCache.delete(id); await db.del('assets', id); }
export async function projectAssets(projectId) { return db.byIndex('assets', 'projectId', projectId); }

export async function dataUrl(asset) {
  if (!asset?.blob) return '';
  if (!urlCache.has(asset.id)) urlCache.set(asset.id, blobToDataURL(asset.blob));
  return urlCache.get(asset.id);
}

/** Map of id -> {url, width, height, alt, caption} for every asset a project uses (for rendering). */
export async function assetMap(project, extraIds = []) {
  // Only images the project actually uses (removed ones are skipped, so previews stay fast).
  const used = referencedAssetIds(project);
  const list = (await projectAssets(project.id)).filter(a => used.has(a.id));
  const ids = new Set(extraIds);
  const map = new Map();
  for (const a of list) map.set(a.id, a);
  for (const id of ids) if (!map.has(id)) { const a = await getAsset(id); if (a) map.set(id, a); }
  const out = new Map();
  await Promise.all([...map.values()].map(async a => out.set(a.id, { url: await dataUrl(a), width: a.width, height: a.height, alt: a.alt, caption: a.caption, kind: a.kind })));
  return out;
}

/** Object URL for showing a thumbnail inside the app (cheaper than data URLs). */
const objUrls = new Map();
export function thumbUrl(asset) {
  if (!asset?.blob) return '';
  if (!objUrls.has(asset.id)) objUrls.set(asset.id, URL.createObjectURL(asset.blob));
  return objUrls.get(asset.id);
}

/** Copy a project's assets to a new project id (used by Duplicate). Returns old->new id map. */
export async function copyAssets(fromProjectId, toProjectId) {
  const map = new Map();
  for (const a of await projectAssets(fromProjectId)) {
    const c = { ...a, id: uid(), projectId: toProjectId, createdAt: now() };
    await db.putRaw('assets', c); map.set(a.id, c.id);
  }
  return map;
}

/**
 * Delete images nothing needs any more: not used by a live project, the profile, or any project
 * saved in a snapshot (so restoring a snapshot always brings its photos back). New uploads get a
 * 1-day grace period, because an image is saved a moment before the project points at it.
 */
export async function gcAssets({ graceMs = 86400e3 } = {}) {
  const keep = new Set();
  for (const p of await db.all('projects')) keptAssetIds(p).forEach(id => keep.add(id));
  for (const snap of await db.all('snapshots')) for (const p of snap.data?.projects || []) keptAssetIds(p).forEach(id => keep.add(id));
  const profile = await db.kvGet('profile');
  for (const id of [profile?.logoAssetId, profile?.signature?.assetId]) if (id) keep.add(id);
  let removed = 0;
  for (const a of await db.all('assets')) {
    if (keep.has(a.id) || !a.projectId) continue; // profile images (no project) are never collected here
    if (Date.now() - new Date(a.createdAt || 0) < graceMs) continue;
    urlCache.delete(a.id); await db.del('assets', a.id); removed++;
  }
  return removed;
}
