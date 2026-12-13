// Leads storage (IndexedDB "leads" store). Views call these; these call db.js.
// One in-memory copy per lead, so the list, the detail page and the dashboard all edit the same object.
import * as db from '../core/db.js';
import { queueSave, emit } from '../core/store.js';
import { now } from '../core/util.js';
import { snapshot } from '../core/backup.js';
import { newLead, normalizeLead, logHistory, FIELD_LABELS } from './lead-model.js';

const cache = new Map();
const keep = (r) => { if (cache.has(r.id)) return cache.get(r.id); const l = normalizeLead(r); cache.set(l.id, l); return l; };

export async function listLeads({ includeDeleted = false } = {}) {
  return (await db.all('leads')).map(keep).filter(l => includeDeleted || !l.deletedAt);
}
export async function getLead(id) {
  if (cache.has(id)) return cache.get(id);
  const r = await db.get('leads', id); return r ? keep(r) : null;
}
/** Queue a save (autosave) and tell open views. */
export function saveLead(l) {
  l.updatedAt = now();
  queueSave('lead:' + l.id, () => db.put('leads', l));
  emit('lead', l); emit('leads');
}
export async function createLead(fields = {}) {
  const l = newLead(fields);
  logHistory(l, { type: 'created', note: 'Added by hand' });
  cache.set(l.id, l); await db.put('leads', l); emit('leads'); return l;
}
export async function deleteLead(l) { l.deletedAt = now(); await db.put('leads', l); emit('leads'); }
export async function restoreLead(l) { l.deletedAt = null; await db.put('leads', l); emit('leads'); }
export async function purgeLead(l) { await db.del('leads', l.id); cache.delete(l.id); emit('leads'); }
/** Deleted leads are kept 30 days (so a re-import can't bring them back by accident), then removed. */
export async function purgeOldLeads(days = 30) {
  const cutoff = Date.now() - days * 86400e3;
  for (const l of await listLeads({ includeDeleted: true })) if (l.deletedAt && new Date(l.deletedAt) < cutoff) await purgeLead(l);
}
/** Forget cached leads (after a backup restore or import replaced them in the database). */
export function clearLeadCache() { cache.clear(); }

/** The research leads that ship with the app (core-43/data/spartanburg-leads.csv). */
export async function researchCsv() {
  const res = await fetch(new URL('../../data/spartanburg-leads.csv', import.meta.url));
  if (!res.ok) throw new Error('Could not load the research leads file.');
  return res.text();
}

/**
 * Apply an import plan from planImport(). A snapshot is taken first so the whole import can be undone
 * from Settings > Backups. Lane's fields (status, notes, follow-ups, history, project link) are never changed.
 * opts.skip: ids of matched leads whose public-field updates Lane unticked.
 * opts.markMissing: flag imported leads that are not in this file as "Not in latest import".
 */
export async function applyLeadImport(plan, { source = 'csv', skip = new Set(), markMissing = true, fileName = '' } = {}) {
  await snapshot('before lead import');
  const t = now(), ops = [], label = fileName ? `Imported from ${fileName}` : 'Imported';
  const counts = { added: 0, updated: 0, flagged: 0 };
  const put = (l) => { l.updatedAt = t; l.rev = (l.rev || 0) + 1; ops.push({ store: 'leads', value: l }); };
  for (const f of plan.add) {
    const l = newLead({ ...f, source, lastImportAt: t, inLatestImport: true });
    logHistory(l, { type: 'import', note: label });
    cache.set(l.id, l); put(l); counts.added++;
  }
  for (const { lead, changes } of plan.update) {
    const l = keep(lead);
    const take = skip.has(l.id) ? [] : changes;
    for (const c of take) l[c.field] = c.to;
    if (take.length) logHistory(l, { type: 'import', note: `${label}: updated ${take.map(c => FIELD_LABELS[c.field] || c.field).join(', ')}` });
    l.inLatestImport = true; l.lastImportAt = t;
    normalizeLead(l); put(l); if (take.length) counts.updated++;
  }
  for (const lead of plan.same) { const l = keep(lead); if (l.inLatestImport === false || !l.lastImportAt) { l.inLatestImport = true; l.lastImportAt = t; put(l); } }
  if (markMissing) for (const lead of plan.missing) {
    const l = keep(lead); if (l.inLatestImport === false) continue;
    l.inLatestImport = false; logHistory(l, { type: 'import', note: `Not in the latest import${fileName ? ` (${fileName})` : ''}` }); put(l); counts.flagged++;
  }
  if (ops.length) await db.bulk(ops);
  emit('leads');
  return counts;
}
