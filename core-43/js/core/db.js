// IndexedDB storage for Core 43. Every record lives on this device first; the backend
// (Phase 6) syncs from here. Schema changes are versioned migrations: add a new entry
// to MIGRATIONS, never edit an old one, so existing data upgrades in place.

export const DB_NAME = 'core43';

/** Ordered migrations. Index i upgrades from version i to i+1. */
const MIGRATIONS = [
  // v1: Phase 1 stores
  (db) => {
    db.createObjectStore('kv', { keyPath: 'key' });                 // profile, settings, meta
    db.createObjectStore('packages', { keyPath: 'id' });
    const p = db.createObjectStore('projects', { keyPath: 'id' });
    p.createIndex('updatedAt', 'updatedAt');
    db.createObjectStore('kits', { keyPath: 'id' });
    const a = db.createObjectStore('assets', { keyPath: 'id' });
    a.createIndex('projectId', 'projectId');
    const s = db.createObjectStore('snapshots', { keyPath: 'id' });
    s.createIndex('at', 'at');
  },
  // v2: Phase 2 leads
  (db) => {
    const l = db.createObjectStore('leads', { keyPath: 'id' });
    l.createIndex('updatedAt', 'updatedAt');
  },
];
export const DB_VERSION = MIGRATIONS.length;
export const STORES = ['kv', 'packages', 'projects', 'kits', 'assets', 'snapshots', 'leads'];

let dbp = null;
let factory = globalThis.indexedDB;

/** Tests inject fake-indexeddb here. */
export function useFactory(f) { factory = f; dbp = null; }

function req(r) { return new Promise((res, rej) => { r.onsuccess = () => res(r.result); r.onerror = () => rej(r.error); }); }

export function open() {
  if (dbp) return dbp;
  dbp = new Promise((resolve, reject) => {
    if (!factory) return reject(new Error('This browser has no IndexedDB, so Core 43 cannot save. Turn off private browsing.'));
    const r = factory.open(DB_NAME, DB_VERSION);
    r.onupgradeneeded = (e) => {
      const db = r.result;
      for (let v = e.oldVersion; v < DB_VERSION; v++) MIGRATIONS[v](db, r.transaction);
    };
    r.onsuccess = () => {
      const db = r.result;
      // Another tab upgraded the schema: close so it can finish, then reload this tab.
      db.onversionchange = () => { db.close(); dbp = null; if (globalThis.location) location.reload(); };
      resolve(db);
    };
    r.onerror = () => reject(r.error);
    r.onblocked = () => reject(new Error('Close other Core 43 tabs so the database can update, then reload.'));
  });
  return dbp;
}

async function store(name, mode = 'readonly') { const db = await open(); return db.transaction(name, mode).objectStore(name); }

export async function get(name, key) { return req((await store(name)).get(key)); }
export async function all(name) { return req((await store(name)).getAll()); }
export async function byIndex(name, index, value) { return req((await store(name)).index(index).getAll(value)); }
export async function count(name) { return req((await store(name)).count()); }

/** Put a record as-is (caller owns timestamps). */
export async function putRaw(name, rec) { await req((await store(name, 'readwrite')).put(rec)); return rec; }

/** Put a record, stamping updatedAt and bumping rev (used by sync later). */
export async function put(name, rec) {
  const t = new Date().toISOString();
  if (!rec.createdAt && name !== 'kv') rec.createdAt = t;
  rec.updatedAt = t;
  rec.rev = (rec.rev || 0) + 1;
  return putRaw(name, rec);
}
export async function del(name, key) { await req((await store(name, 'readwrite')).delete(key)); }
export async function clear(name) { await req((await store(name, 'readwrite')).clear()); }

/** Write many records across stores in one transaction (all or nothing). */
export async function bulk(ops) {
  const db = await open();
  const names = [...new Set(ops.map(o => o.store))];
  const tx = db.transaction(names, 'readwrite');
  for (const o of ops) {
    const s = tx.objectStore(o.store);
    if (o.type === 'delete') s.delete(o.key); else if (o.type === 'clear') s.clear(); else s.put(o.value);
  }
  return new Promise((res, rej) => { tx.oncomplete = () => res(); tx.onerror = () => rej(tx.error); tx.onabort = () => rej(tx.error || new Error('Write cancelled')); });
}

// Key-value helpers for profile/settings/meta
export async function kvGet(key, fallback = null) { const r = await get('kv', key); return r ? r.value : fallback; }
export async function kvSet(key, value) { return putRaw('kv', { key, value, updatedAt: new Date().toISOString() }); }

/** Ask the browser to keep our data even under storage pressure (Android especially). */
export async function persist() {
  try { if (navigator.storage?.persist && !(await navigator.storage.persisted())) return await navigator.storage.persist(); return true; }
  catch { return false; }
}
export async function usage() {
  try { return await navigator.storage.estimate(); } catch { return null; }
}
