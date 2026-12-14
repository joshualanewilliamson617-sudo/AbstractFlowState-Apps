// Tap-to-edit: the preview frame sends {key: "sectionId:field", text}. Only text fields a block
// declares can change, and only in this project's own sections. Empty text goes back to automatic.
import { BLOCKS } from '../templates/blocks.js';

export function findSection(project, secId) {
  for (const page of project.pages) { const sec = page.sections.find(s => s.id === secId); if (sec) return { page, sec }; }
  return null;
}

/** Returns true when the project changed. */
export function applyInlineEdit(project, key, text) {
  const m = /^([A-Za-z0-9_-]{1,64}):([a-zA-Z]{1,20})$/.exec(String(key || '')); if (!m) return false;
  const hit = findSection(project, m[1]); if (!hit) return false;
  const blk = Object.hasOwn(BLOCKS, hit.sec.type) ? BLOCKS[hit.sec.type] : null;
  if (!blk || !(blk.texts || []).some(([k]) => k === m[2])) return false;
  const v = String(text ?? '').replace(/\r/g, '').replace(/[ \t]+\n/g, '\n').trim().slice(0, 5000);
  const data = hit.sec.data ||= {};
  if (!v) { if (!(m[2] in data)) return false; delete data[m[2]]; return true; }
  if (data[m[2]] === v) return false;
  data[m[2]] = v; return true;
}

/** "about.html" or "index.html#contact" -> that page of the project, or null. */
export function pageForLink(project, href) {
  const m = /^([a-z0-9-]+)\.html(?:#[\w-]*)?$/i.exec(String(href || '')); if (!m) return null;
  const slug = m[1].toLowerCase();
  return slug === 'index' ? project.pages[0] : project.pages.find(p => p.slug === slug) || null;
}
