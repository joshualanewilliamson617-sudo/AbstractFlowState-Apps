// App-wide state: event bus, save queue (autosave), and the "busy" signal that lights the grid.

const listeners = new Map();
export function on(evt, fn) { if (!listeners.has(evt)) listeners.set(evt, new Set()); listeners.get(evt).add(fn); return () => listeners.get(evt)?.delete(fn); }
export function emit(evt, data) { listeners.get(evt)?.forEach(fn => { try { fn(data); } catch (e) { console.error(e); } }); }

/** Shared in-memory state (settings and profile are loaded at boot). */
export const state = { settings: null, profile: null };

// ---------- Busy: any long task lights up the grid ----------
let busyCount = 0;
export async function busy(promiseOrFn) {
  busyCount++; globalThis.document?.documentElement.classList.add('busy');
  try { return await (typeof promiseOrFn === 'function' ? promiseOrFn() : promiseOrFn); }
  finally { if (--busyCount <= 0) { busyCount = 0; globalThis.document?.documentElement.classList.remove('busy'); } }
}

// ---------- Save queue ----------
// Each pending write is keyed (e.g. "project:ID") so rapid edits collapse into one write.
const pending = new Map();
let timer = null, saving = false;
const DELAY = 600;

export function saveState() { return saving ? 'saving' : pending.size ? 'dirty' : 'saved'; }
function announce() { emit('savestate', saveState()); }

/** Queue a write. With autosave on it runs shortly; with it off it waits for saveNow(). */
export function queueSave(key, fn) {
  pending.set(key, fn); announce();
  if (state.settings?.autosave !== false) { clearTimeout(timer); timer = setTimeout(flush, DELAY); }
}

/** Run every queued write now. Resolves when all are written. */
export async function flush() {
  clearTimeout(timer);
  if (saving) { await new Promise(r => setTimeout(r, 50)); return flush(); }
  if (!pending.size) { announce(); return; }
  saving = true; announce();
  const jobs = [...pending.values()]; pending.clear();
  try {
    await busy(Promise.all(jobs.map(j => j())));
    emit('saved');
  } catch (e) {
    console.error(e); emit('save-error', e);
  } finally { saving = false; announce(); }
  if (pending.size && state.settings?.autosave !== false) timer = setTimeout(flush, DELAY);
}
export const saveNow = flush;
export const hasPending = () => pending.size > 0 || saving;

// Write before the tab closes or the phone switches apps.
if (typeof window !== 'undefined') {
  addEventListener('visibilitychange', () => { if (document.visibilityState === 'hidden' && state.settings?.autosave !== false) flush(); });
  addEventListener('beforeunload', (e) => {
    if (pending.size && state.settings?.autosave === false) { e.preventDefault(); e.returnValue = ''; }
    else if (pending.size) flush();
  });
}
