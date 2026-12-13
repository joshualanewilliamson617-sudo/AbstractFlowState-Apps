// Project workspace: information on the left, live site on the right (stacked with an
// Edit/Preview switch on tablets and phones). Tabs: Info, Style, Sections, Export.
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

const TABS = [
  { id: 'info', label: 'Info', icon: 'edit', render: intakeTab },
  { id: 'style', label: 'Style', icon: 'palette', render: styleTab },
  { id: 'sections', label: 'Sections', icon: 'layers', render: sectionsTab },
  { id: 'export', label: 'Export', icon: 'download', render: exportTab },
];

let active = null; // { project, preview, offs }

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
        <div class="actions">${project.leadId ? `<a class="btn sm" href="#/leads/${esc(project.leadId)}">${icon('target')}Lead</a>` : ''}<button class="btn sm" type="button" data-rename>${icon('edit')}Rename</button><a class="btn sm" href="#/projects">${icon('arrowL')}All projects</a></div></div>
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
    const preview = createPreview($('[data-preview]', v), () => buildSite(project, { mode: 'preview' }), { device });
    active = { project, preview, offs: [] };
    active.offs.push(on('project', p => { if (p.id === project.id) preview.update(); }));
    active.offs.push(on('kit', k => { if (k.id === project.kitId) preview.update(); }));
  }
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
    rerender: () => workspaceView({ id, tab: t.id }, { dir: 'fwd' }),
  });
}

function teardown() {
  if (!active) return;
  active.preview.destroy(); active.offs.forEach(off => off()); active = null;
}
// Leaving the workspace (any other route) stops the preview.
addEventListener('hashchange', () => { if (!/^#\/projects\/[^/]+/.test(location.hash)) teardown(); });
