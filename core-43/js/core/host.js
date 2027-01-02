// Host bridge. Core 43 runs two ways:
//  1. As its own web app (GitHub Pages / any host): files download with <a download>, AI uses Lane's own key.
//  2. As a claude.ai artifact: the page can't download directly or call other sites, so files go through
//     the platform's "downloads" capability and AI goes through its "sample" capability (Claude, no key).
// Everything here degrades quietly: when a capability is missing, the normal web path is used.
import { toast } from '../ui/dom.js';

//  3. Inside Core 83: Core 83 opens this page in a frame of its own claude.ai page, so the capabilities come
//     from Core 83's window (same site). Files saved that way are built with that window's Blob.
const usable = w => { try { return !!w && !!w.claude && typeof w.claude.use === 'function'; } catch (e) { return false; } };
function hostWindow() {
  if (typeof window === 'undefined') return null;
  try { if (window.parent && window.parent !== window && usable(window.parent)) return window.parent; } catch (e) { }
  return usable(window) ? window : null;
}
const inArtifact = () => !!hostWindow();
let downloadsP = null, sampleP = null, sampleFn = null, hostWin = null;

/** Start looking for host capabilities. Never blocks the app; features light up when ready. */
export function initHost() {
  hostWin = hostWindow();
  if (!hostWin) return;
  const c = hostWin.claude;
  downloadsP = Promise.resolve().then(() => c.use('downloads')).catch(() => null);
  sampleP = Promise.resolve().then(() => c.use('sample')).then(s => { sampleFn = s || null; if (s) dispatchEvent(new Event('core43-host')); return s; }).catch(() => null);
}
export const isArtifact = inArtifact;
/** True once Claude (via the claude.ai page) can be asked for writing help without a key. */
export const hostAiReady = () => !!sampleFn;

const MSG = {
  declined: 'Download cancelled.',
  rate_limited: 'Another download is waiting for your OK. Try again in a moment.',
  too_large: 'That file is too large to save here.',
  host_unavailable: 'This app can\'t save files here. Open Core 43 in a browser or on a computer to save it.',
  rejected_extension: 'That file type can\'t be saved here.',
  extension_not_enabled: 'That file type can\'t be saved here.',
};

/** Why the last saveFile() didn't save, e.g. 'rejected_extension' ('' after a save that worked). */
export let lastSaveCode = '';
/** Save a file. Uses the host's download prompt inside claude.ai, a normal download elsewhere. */
export async function saveFile(name, data, type = 'application/octet-stream', { quietExt = false } = {}) {
  lastSaveCode = '';
  const dl = downloadsP ? await downloadsP : null;
  if (dl) {
    try {
      const B = (hostWin && hostWin.Blob) || Blob;
      let blob = data instanceof Blob ? data : new B([data], { type });
      if (B !== Blob && blob instanceof Blob) blob = new B([await blob.arrayBuffer()], { type: blob.type || type });
      await dl.save({ filename: name, data: blob });
      toast(`Saved ${name}`);
      return true;
    } catch (e) {
      const code = e?.code || 'unavailable';
      if (MSG[code]) { lastSaveCode = code; if (!(quietExt && /extension/.test(code))) toast(MSG[code]); return false; }
      // Unknown or lifecycle errors: fall through to the browser's own download.
    }
  }
  const blob = data instanceof Blob ? data : new Blob([data], { type });
  const url = URL.createObjectURL(blob); const a = document.createElement('a');
  a.href = url; a.download = name; document.body.appendChild(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 4000);
  toast(`Downloaded ${name}`);
  return true;
}

/**
 * Save a file; when this page won't take that kind of file (a .ttf or .stl inside claude.ai, for
 * example), save it inside a .zip of the same name instead, so the file still reaches Lane.
 */
export async function saveFileOrZip(name, data, type = 'application/octet-stream') {
  if (await saveFile(name, data, type, { quietExt: true })) return true;
  if (!/extension/.test(lastSaveCode)) return false;
  const { zipBlob } = await import('../export/zip.js');
  const zip = await zipBlob([{ name: name.replace(/[^A-Za-z0-9._-]/g, '-'), data: data instanceof Blob ? data : (typeof data === 'string' ? data : new Uint8Array(data)) }]);
  return saveFile(name.replace(/\.[A-Za-z0-9]+$/, '') + '.zip', zip, 'application/zip');
}

/** Ask Claude through the claude.ai page. Returns text. Throws a friendly Error. */
export async function hostAsk({ system, prompt }) {
  const s = sampleFn || (sampleP ? await sampleP : null);
  if (!s) throw new Error('Claude is not available here. Use the no-key version.');
  try {
    const r = await s(`${system}\n\n${prompt}`, { modelTier: 'default' });
    const text = String(r?.text || '').trim();
    if (!text) throw { code: 'empty' };
    return text;
  } catch (e) {
    if (e?.code === 'not_granted') { sampleFn = null; throw new Error('Claude wasn\'t allowed on this page. The no-key templates still work.'); }
    if (e?.code === 'rate_limited') throw new Error('Claude is busy. Wait a minute and try again.');
    if (e?.code === 'empty') throw new Error('Claude returned no text. Try again.');
    throw new Error(e?.message || 'Claude could not answer just now. Try again or use the no-key version.');
  }
}
