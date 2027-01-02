// Host bridge. Core 43 runs two ways:
//  1. As its own web app (GitHub Pages / any host): files download with <a download>, AI uses Lane's own key.
//  2. As a claude.ai artifact: the page can't download directly or call other sites, so files go through
//     the platform's "downloads" capability and AI goes through its "sample" capability (Claude, no key).
// Everything here degrades quietly: when a capability is missing, the normal web path is used.
import { toast } from '../ui/dom.js';

const inArtifact = () => typeof window !== 'undefined' && !!window.claude && typeof window.claude.use === 'function';
let downloadsP = null, sampleP = null, sampleFn = null;

/** Start looking for host capabilities. Never blocks the app; features light up when ready. */
export function initHost() {
  if (!inArtifact()) return;
  downloadsP = window.claude.use('downloads').catch(() => null);
  sampleP = window.claude.use('sample').then(s => { sampleFn = s || null; if (s) dispatchEvent(new Event('core43-host')); return s; }).catch(() => null);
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

/** Save a file. Uses the host's download prompt inside claude.ai, a normal download elsewhere. */
export async function saveFile(name, data, type = 'application/octet-stream') {
  const dl = downloadsP ? await downloadsP : null;
  if (dl) {
    try {
      const blob = data instanceof Blob ? data : new Blob([data], { type });
      await dl.save({ filename: name, data: blob });
      toast(`Saved ${name}`);
      return true;
    } catch (e) {
      const code = e?.code || 'unavailable';
      if (MSG[code]) { toast(MSG[code]); return false; }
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
