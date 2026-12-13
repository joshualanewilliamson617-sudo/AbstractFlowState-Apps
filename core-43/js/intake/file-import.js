// File import into a project. Text-like files go through the same paste sorter + review step,
// so nothing is saved without Lane seeing it. A Core 43 project .json is restored as-is.
// (.csv, .html and .docx are added in Phase 5, the file-import phase.)
import { toast } from '../ui/dom.js';
import { sortText } from './paste-sort.js';
import { reviewProposals } from './intake.js';

const MAX = 2 * 1024 * 1024; // 2 MB of text is far more than any business info file

/** Turn a markdown file into plain labeled text the sorter understands. */
export function markdownToText(md) {
  return String(md)
    .replace(/```[\s\S]*?```/g, '')
    .replace(/^#{1,6}\s*/gm, '')
    .replace(/\*\*(.+?)\*\*|__(.+?)__/g, '$1$2')
    .replace(/\[([^\]]+)\]\(([^)]+)\)/g, '$1 $2')
    .replace(/^\s*>\s?/gm, '');
}

/** Flatten a generic JSON object into "Key: value" lines. */
export function jsonToText(obj, prefix = '') {
  const out = [];
  const walk = (v, k) => {
    if (v == null || v === '') return;
    if (Array.isArray(v)) { if (v.every(x => typeof x !== 'object')) out.push(`${k}: ${v.join(', ')}`); else v.forEach(x => walk(x, k)); return; }
    if (typeof v === 'object') { for (const [kk, vv] of Object.entries(v)) walk(vv, kk); return; }
    out.push(`${k}: ${v}`);
  };
  walk(obj, prefix);
  return out.join('\n');
}

export async function importFileToProject(file, project, ctx, after) {
  if (file.size > MAX) { toast('That file is too big to be business notes (limit 2 MB).'); return; }
  const name = file.name.toLowerCase();
  let text = await file.text();
  if (name.endsWith('.json')) {
    let data; try { data = JSON.parse(text); } catch { toast('That .json file could not be read.'); return; }
    // Core 43's own files go through their own import screens, never into the notes sorter.
    if (data?.app === 'core43' || (data?.business && data?.pages)) {
      const where = data.kind === 'kit' || (data.palette && data.fonts) ? '"Import kit" on the Style kits screen'
        : data.stores ? 'Settings > Backups > Restore' : '"Import project" on the Projects screen';
      toast(`This is a Core 43 ${data.kind === 'kit' ? 'style kit' : data.stores ? 'backup' : 'project'} file. Use ${where} instead.`); return;
    }
    text = jsonToText(data);
  } else if (name.endsWith('.md') || name.endsWith('.markdown')) text = markdownToText(text);
  else if (!name.endsWith('.txt') && !/^text\//.test(file.type)) { toast('Use a .txt, .md or .json file here.'); return; }
  await reviewProposals(project, ctx, sortText(text), after);
}
