// Backups: automatic local snapshots and full JSON export/import.
// Secrets (the device AI key) are never written into a backup file.
import * as db from './db.js';
import { uid, now, blobToDataURL, dataURLToBlob } from './util.js';
import { gcAssets } from './assets.js';
import { emit } from './store.js';
import { cleanFont, KEY_PREFIX as CORE12_PREFIX } from '../core12/store12.js';
import { sanitizeProject, sanitizeKit, sanitizeAsset, isSafeImageDataUrl, safeId, sanitizeLead } from './sanitize.js';

export const FORMAT = 1;
const DATA_STORES = ['kv', 'packages', 'projects', 'kits', 'leads'];   // small records, kept in snapshots
const SECRET_KV = new Set(['secrets']);                         // kv keys never exported

function scrubKv(rows) {
  return rows.filter(r => !SECRET_KV.has(r.key)).map(r => r.key === 'settings' ? { ...r, value: { ...r.value, deviceAiKey: '' } } : r);
}

/** Take a snapshot of all records. Images are referenced, not copied; gcAssets() keeps every image a snapshot still needs. */
export async function snapshot(reason = 'auto') {
  const data = {};
  for (const s of DATA_STORES) data[s] = await db.all(s);
  data.kv = scrubKv(data.kv);
  const snap = { id: uid(), at: now(), reason, counts: Object.fromEntries(DATA_STORES.map(s => [s, data[s].length])), data };
  await db.putRaw('snapshots', snap);
  await prune();
  return snap;
}
async function prune() {
  const keep = (await db.kvGet('settings'))?.snapshotsKept || 20;
  const all = (await db.all('snapshots')).sort((a, b) => b.at.localeCompare(a.at));
  const old = all.slice(keep);
  for (const s of old) await db.del('snapshots', s.id);
  if (old.length) await gcAssets(); // photos only the dropped snapshots needed can go now
}
export async function listSnapshots() {
  return (await db.all('snapshots')).sort((a, b) => b.at.localeCompare(a.at)).map(({ id, at, reason, counts }) => ({ id, at, reason, counts }));
}
/** Restore a snapshot. A fresh snapshot of the current state is taken first so restore can be undone. */
export async function restoreSnapshot(id) {
  const snap = await db.get('snapshots', id); if (!snap) throw new Error('Snapshot not found');
  await snapshot('before restore');
  const secrets = await db.get('kv', 'secrets');
  const curSettings = await db.kvGet('settings');
  const ops = [];
  // Stores the snapshot doesn't have (it is older than that feature) are left as they are.
  for (const s of DATA_STORES) { if (!Array.isArray(snap.data[s])) continue; ops.push({ store: s, type: 'clear' }); for (const r of snap.data[s]) ops.push({ store: s, value: r }); }
  await db.bulk(ops);
  // Keep this device's AI key across restores.
  if (secrets) await db.putRaw('kv', secrets);
  if (curSettings?.deviceAiKey) { const st = await db.kvGet('settings'); if (st) await db.kvSet('settings', { ...st, deviceAiKey: curSettings.deviceAiKey }); }
  emit('data-replaced');
}

/** Should an automatic snapshot run now, given the chosen frequency? */
export async function maybeAutoSnapshot(frequency = 'daily') {
  const last = (await listSnapshots()).find(s => s.reason === 'auto');
  const age = last ? Date.now() - new Date(last.at) : Infinity;
  const need = { change: 5 * 60e3, hourly: 3600e3, daily: 86400e3, weekly: 7 * 86400e3, off: Infinity }[frequency] ?? 86400e3;
  if (age >= need) return snapshot('auto');
  return null;
}

// ---------- Full export / import ----------
export async function exportAll() {
  const out = { app: 'core43', format: FORMAT, exportedAt: now(), stores: {} };
  for (const s of DATA_STORES) out.stores[s] = await db.all(s);
  out.stores.kv = scrubKv(out.stores.kv);
  const assets = await db.all('assets');
  out.stores.assets = await Promise.all(assets.map(async a => ({ ...a, blob: undefined, dataUrl: a.blob ? await blobToDataURL(a.blob) : null })));
  return out;
}

/** Check an import file and describe what it would change. Throws a plain-language error when invalid. */
export async function inspectImport(json) {
  if (!json || json.app !== 'core43' || typeof json.stores !== 'object') throw new Error('This is not a Core 43 backup file.');
  if (json.format > FORMAT) throw new Error('This backup was made by a newer Core 43. Update the app first.');
  const report = {};
  for (const s of [...DATA_STORES, 'assets']) {
    const rows = Array.isArray(json.stores[s]) ? json.stores[s] : [];
    const keyName = s === 'kv' ? 'key' : 'id';
    const cur = new Map((await db.all(s)).map(r => [r[keyName], r]));
    let added = 0, newer = 0, older = 0, same = 0;
    for (const r of rows) {
      if (!r || r[keyName] == null) throw new Error(`A ${s} record has no ${keyName}. The file may be damaged.`);
      const c = cur.get(r[keyName]);
      if (!c) added++; else if ((r.updatedAt || '') > (c.updatedAt || '')) newer++; else if ((r.updatedAt || '') < (c.updatedAt || '')) older++; else same++;
    }
    report[s] = { total: rows.length, added, newer, older, same };
  }
  return report;
}

/**
 * Apply an import. mode "merge": add new records and take the file's copy only when it is newer.
 * mode "replace": wipe these stores and load the file exactly. A snapshot is taken first either way.
 */
export async function applyImport(json, mode = 'merge') {
  await inspectImport(json);
  await snapshot('before import');
  const ops = [];
  const settingsNow = await db.kvGet('settings');
  for (const s of [...DATA_STORES, 'assets']) {
    const keyName = s === 'kv' ? 'key' : 'id';
    // Every record is cleaned before it is stored, so a crafted backup can't plant code (core/sanitize.js).
    const rows = await cleanRows(s, Array.isArray(json.stores[s]) ? json.stores[s] : []);
    // Replace only the kinds of records the file has: a backup made before leads existed must not wipe your leads.
    if (mode === 'replace') { if (!Array.isArray(json.stores[s])) continue; ops.push({ store: s, type: 'clear' }); rows.forEach(r => ops.push({ store: s, value: r })); continue; }
    const cur = new Map((await db.all(s)).map(r => [r[keyName], r]));
    for (const r of rows) { const c = cur.get(r[keyName]); if (!c || (r.updatedAt || '') > (c.updatedAt || '')) ops.push({ store: s, value: r }); }
  }
  await db.bulk(ops);
  // Never let an import wipe this device's AI key.
  const st = await db.kvGet('settings');
  if (st && settingsNow?.deviceAiKey && !st.deviceAiKey) await db.kvSet('settings', { ...st, deviceAiKey: settingsNow.deviceAiKey });
  emit('data-replaced');   // in-memory copies are now stale
  return ops.length;
}

const KV_KEYS = new Set(['settings', 'profile', 'packagesSeeded', 'lastExportAt']);
async function cleanRows(store, rows) {
  if (store === 'projects') return rows.map(r => { try { const p = sanitizeProject(r); return p.id ? p : null; } catch { return null; } }).filter(Boolean);
  if (store === 'kits') return rows.map(r => { try { const k = sanitizeKit(r); if (!k.id) return null; if (r.builtIn === true) k.builtIn = true; if (r.deletedAt) k.deletedAt = String(r.deletedAt).slice(0, 40); return k; } catch { return null; } }).filter(Boolean);
  if (store === 'assets') {
    const out = [];
    for (const r of rows) { const a = sanitizeAsset(r); if (a && isSafeImageDataUrl(r?.dataUrl)) { const blob = await dataURLToBlob(r.dataUrl); out.push({ ...a, mime: blob.type, blob }); } }
    return out;
  }
  if (store === 'kv') {
    const out = rows.filter(r => r && KV_KEYS.has(r.key) && !SECRET_KV.has(r.key));
    // Core 12 font sets ride along in backups; each one is rebuilt clean, under its own key.
    for (const r of rows) {
      if (!r || typeof r.key !== 'string' || !r.key.startsWith(CORE12_PREFIX)) continue;
      try { const f = cleanFont(r.value); const id = safeId(r.key.slice(CORE12_PREFIX.length)); if (!id) continue; f.id = id; f.createdAt = String(r.value?.createdAt || f.createdAt).slice(0, 40); f.updatedAt = String(r.value?.updatedAt || f.updatedAt).slice(0, 40); out.push({ key: CORE12_PREFIX + id, value: f, updatedAt: String(r.updatedAt || f.updatedAt).slice(0, 40) }); } catch { }
    }
    return out;
  }
  if (store === 'leads') return rows.map(r => { try { return sanitizeLead(r); } catch { return null; } }).filter(Boolean);
  if (store === 'packages') return rows.filter(r => r && safeId(r.id)).map(r => JSON.parse(JSON.stringify(r)));
  return rows;
}
