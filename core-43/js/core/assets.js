// Images and files stored in IndexedDB (as Blobs). Assets never change after saving, so their
// data URLs are cached in memory for fast preview renders.
import * as db from './db.js';
import { uid, now, blobToDataURL } from './util.js';
import { processImage } from '../intake/images.js';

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
  const list = await projectAssets(project.id);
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
