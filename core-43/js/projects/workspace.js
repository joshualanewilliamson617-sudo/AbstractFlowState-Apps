// Project workspace: information on the left, live site on the right (stacked with an
// Edit/Preview switch on tablets and phones). Tabs: Info, Style, Pages, Sections, Export, # Generate website, Editor tools.
// Undo/redo covers every change made while the project is open (buttons, Ctrl/Cmd+Z, Ctrl/Cmd+Shift+Z).
import { mount, setActive } from '../ui/shell.js';
import { $, $$, toast, promptDlg } from '../ui/dom.js';
import { icon } from '../ui/icons.js';
import { go } from '../core/router.js';
import { esc } from '../core/util.js';
import { catById } from '../core/models.js';
import { getProject, saveProject, getKit } from '../core/repo.js';
import { on } from '../core/store.js';
import { createPreview } from '../editor/preview.js';
import { buildSite } from '../render/build.js';
import { intakeTab } from '../intake/intake.js';
import { styleTab } from '../kits/style-tab.js';
import { sectionsTab } from '../editor/sections-tab.js';
import { exportTab } from '../export/export-tab.js';
import { pagesTab } from '../editor/pages-tab.js';
import { generateTab } from '../generate/generate.js';
import { toolsTab } from './tools-tab.js';
import { libraryTab } from './library-tab.js';
import { shopTab } from './shop-tab.js';
import { createHistory } from '../editor/history.js';
import { applyInlineEdit, pageForLink } from '../editor/inline.js';

const TABS = [
  { id: 'info', label: 'Info', icon: 'edit', render: intakeTab },
  { id: 'style', label: 'Style', icon: 'palette', render: styleTab },
  { id: 'library', label: 'Library', icon: 'image', render: libraryTab }, // photos in, pick where each goes
  { id: 'pages', label: 'Pages', icon: 'file', render: pagesTab },
  { id: 'sections', label: 'Sections', icon: 'layers', render: sectionsTab },
  { id: 'shop', label: 'Store & booking', icon: 'box', render: shopTab }, // store, booking, blog, cookie notice
  { id: 'export', label: 'Export', icon: 'download', render: exportTab },
  { id: 'generate', label: '# Generate website', icon: 'wand', render: generateTab },
  { id: 'tools', label: 'Editor tools', icon: 'pen', render: toolsTab }, // Core 12 and Core 17
];

let active = null; // { project, preview, history, page, offs, tab }

export async function workspaceView({ id, tab = 'info' }, { dir }) {
  const project = await getProject(id);
  if (!project) { toast('That project was not found.'); return go('/projects', { replace: true }); }
  const t = TABS.find(x => x.id === tab) || TABS[0];
  setActive('/projects', project.business.name || project.name);

  // Re-entering the same project on a different tab keeps the preview running.
  const reuse = active && active.project.id === id && document.querySelector('.ws');
  if (!reuse) {
    teardown();
    const v = mount(`
      <div class="page-head layer"><div><p class="label slash">${esc(catById(project.category).label)}</p><h1 data-title>${esc(project.business.name || project.name)}</h1></div>
        <div class="actions"><button class="btn sm icon" type="button" data-undo aria-label="Undo" title="Undo (Ctrl+Z)" disabled>${icon('undo')}</button><button class="btn sm icon" type="button" data-redo aria-label="Redo" title="Redo (Ctrl+Shift+Z)" disabled>${icon('redo')}</button>${project.leadId ? `<a class="btn sm" href="#/leads/${esc(project.leadId)}">${icon('target')}Lead</a>` : ''}<button class="btn sm" type="button" data-rename>${icon('edit')}Rename</button><a class="btn sm" href="#/projects">${icon('arrowL')}All projects</a></div></div>
      <div class="seg ws-toggle layer" role="group" aria-label="Show" style="margin-bottom:14px"><button type="button" data-show="edit" aria-pressed="true">${icon('edit')}Edit</button><button type="button" data-show="preview" aria-pressed="false">${icon('eye')}Preview</button></div>
      <div class="ws layer" data-show="edit">
        <div class="ws-side"><nav class="tabs" aria-label="Project sections">${TABS.map(x => `<a href="#/projects/${id}/${x.id}" data-tab="${x.id}">${icon(x.icon)}${x.label}</a>`).join('')}</nav><div data-tabbody></div></div>
        <div class="ws-main" data-preview></div>
      </div>`, { dir, wide: true });
    const ws = $('.ws', v);
    $$('[data-show]', v).forEach(b => b.addEventListener('click', () => {
      ws.dataset.show = b.dataset.show; $$('[data-show]', v).forEach(x => x.setAttribute('aria-pressed', String(x === b)));
      if (b.dataset.show === 'preview') active?.preview.renderNow();
    }));
    $('[data-rename]', v).addEventListener('click', async () => {
      const n = await promptDlg('Rename project', 'Project name', project.name); if (!n) return;
      project.name = n; if (!project.business.name) project.business.name = n; saveProject(project); $('[data-title]', v).textContent = project.business.name || n;
    });
    // Start on the device closest to the screen Lane is holding.
    const device = innerWidth < 700 ? 'phone' : innerWidth < 1100 ? 'tablet' : 'desktop';
    const state = { project, page: project.pages[0].id, offs: [], tab: t.id };
    const preview = createPreview($('[data-preview]', v), () => state.idea ? state.idea(state.page) : buildSite(project, { mode: 'preview', pageId: state.page }), {
      device,
      // Tap-to-edit: text typed in the preview goes into that section's own words.
      onEdit(key, text) { if (applyInlineEdit(project, key, text)) { saveProject(project); refreshFields(); } },
      // Menu links between pages switch the preview to that page.
      onLink(href) { const pg = pageForLink(project, href); if (!pg) return false; showPage(pg.id); return true; },
    });
    const history = createHistory(project, {
      onApply() { saveProject(project); if (!project.pages.some(pg => pg.id === state.page)) state.page = project.pages[0].id; workspaceView({ id, tab: state.tab }, { dir: 'none' }); },
    });
    Object.assign(state, { preview, history, showPage });
    active = state;
    const undoB = $('[data-undo]', v), redoB = $('[data-redo]', v);
    history.onChange(({ canUndo, canRedo }) => { undoB.disabled = !canUndo; redoB.disabled = !canRedo; });
    undoB.addEventListener('click', () => { if (!history.undo()) toast('Nothing to undo'); });
    redoB.addEventListener('click', () => { if (!history.redo()) toast('Nothing to redo'); });
    active.offs.push(on('project', p => { if (p.id === project.id) { history.note(); preview.update(); } }));
    active.offs.push(on('kit', k => { if (k.id === project.kitId) preview.update(); }));
  }
  // An idea from # Generate website shows in the preview only while that tab is open.
  if (t.id !== 'generate' && active.idea) { active.idea = null; active.preview.update(); }
  active.tab = t.id;
  $$('[data-tab]').forEach(a => { if (a.dataset.tab === t.id) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current'); });
  // A fresh container per tab visit, so event listeners from the last visit never pile up.
  const oldBody = $('[data-tabbody]'), body = document.createElement('div');
  body.dataset.tabbody = ''; body.className = 'layer';
  oldBody.replaceWith(body);
  const kit = await getKit(project.kitId);
  // Lane may have left the project while the kit loaded; then there is nothing to draw into.
  const mine = active;
  if (!mine || mine.project !== project || !body.isConnected) return;
  await t.render(body, {
    project, kit,
    change() { saveProject(project); },              // data changed: save + refresh preview
    preview: mine.preview,
    /** # Generate website: show an idea in the live preview (null puts the real site back). */
    showIdea(fn) { mine.idea = fn || null; mine.preview.update(); },
    rerender: () => workspaceView({ id, tab: t.id }, { dir: 'fwd' }),
  });
}

/** The page shown in the live preview (Pages and Sections tabs follow it). */
export function previewPage() { return active ? active.project.pages.find(p => p.id === active.page) || active.project.pages[0] : null; }
export function showPage(pageId) {
  if (!active) return;
  active.page = pageId; active.preview.showPage();
  dispatchEvent(new CustomEvent('core43-page', { detail: pageId }));
}
/** After a tap-to-edit change, let the open tab show the new words. */
function refreshFields() { dispatchEvent(new Event('core43-inline-edit')); }

function teardown() {
  if (!active) return;
  active.preview.destroy(); active.history.destroy(); active.offs.forEach(off => off()); active = null;
}
// Ctrl/Cmd+Z and Ctrl/Cmd+Shift+Z (or Ctrl+Y). Inside a text box the browser's own undo runs instead.
addEventListener('keydown', (e) => {
  if (!active || !(e.ctrlKey || e.metaKey) || e.altKey) return;
  const k = e.key.toLowerCase(); if (k !== 'z' && k !== 'y') return;
  const t = e.target; if (t && (t.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName)) || document.querySelector('dialog[open]')) return;
  e.preventDefault();
  if (k === 'y' || e.shiftKey) active.history.redo(); else active.history.undo();
});
// Leaving the workspace (any other route) stops the preview.
addEventListener('hashchange', () => { if (!/^#\/projects\/[^/]+/.test(location.hash)) teardown(); });
