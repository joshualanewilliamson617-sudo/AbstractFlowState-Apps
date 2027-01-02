// Dashboard and project manager: create, search, filter, duplicate, archive, delete (with undo + 30-day trash).
import { mount, setActive } from '../ui/shell.js';
import { $, $$, dialog, toast, textField, selectField, confirmDlg, promptDlg, pickFiles } from '../ui/dom.js';
import { checkProjectJson, importProjectJson } from '../export/project-io.js';
import { icon } from '../ui/icons.js';
import { emblem } from '../ui/emblem.js';
import { go } from '../core/router.js';
import { esc, ago } from '../core/util.js';
import { CATEGORIES, catById } from '../core/models.js';
import { listProjects, createProject, duplicate, setArchived, trashProject, restoreProject, purgeProject, listKits, listPackages } from '../core/repo.js';
import { state } from '../core/store.js';
import { getAsset, thumbUrl } from '../core/assets.js';
import { listLeads } from '../leads/leads-repo.js';
import { reminders } from '../leads/lead-model.js';
import { remindersHtml, downloadIcs } from '../leads/lead-ui.js';

// ---------- Dashboard ----------
export async function dashboardView(_, { dir }) {
  setActive('/', 'Home');
  const [projects, kits, pkgs, leads] = await Promise.all([listProjects(), listKits(), listPackages(), listLeads()]);
  const rem = reminders(leads), remHtml = remindersHtml(rem, { compact: true });
  const open = leads.filter(l => !['client', 'lost'].includes(l.status));
  const recent = projects.slice(0, 4);
  const name = state.profile?.name?.split(' ')[0];
  const profileDone = !!(state.profile?.name && state.profile?.phone && state.profile?.email);
  const v = mount(`
    <div class="page-head layer"><div><p class="label slash">Core 43 · AbstractFlowState</p><h1>${name ? `Welcome back, ${esc(name)}` : 'Welcome to Core 43'}</h1>
      <p>Put a business's information in, pick a style, and Core 43 lays out a finished website.</p></div>
      <div class="actions"><button class="btn" type="button" data-gen>${icon('wand')}# Generate website</button><button class="btn silver" type="button" data-new>${icon('plus')}New project</button></div></div>
    <div class="grid">
      <section class="panel s12 layer" aria-labelledby="dfu"><span class="br"></span><header><h2 id="dfu">Follow-ups</h2><div class="actions">
        ${remHtml ? `<button class="btn sm" type="button" data-ics-all>Add all to calendar</button>` : ''}<a class="btn sm" href="#/leads">All leads</a></div></header>
        ${remHtml || (leads.length ? '<p class="dim">Nothing due this week. Set a follow-up date on a lead and it shows here.</p>'
          : `<div class="row"><p style="margin:0;flex:1;min-width:220px">Load the 90 businesses from your Spartanburg research to start finding clients.</p><a class="btn" href="#/leads">${icon('target')}Open leads</a></div>`)}</section>
      <section class="panel s8 layer"><span class="br"></span><header><h2>Recent projects</h2><div class="actions"><a class="btn sm" href="#/projects">All projects</a></div></header>
        ${recent.length ? `<div class="cards">${recent.map(cardHtml).join('')}</div>` : emptyHtml()}</section>
      <section class="panel s4 layer"><span class="br"></span><h2>At a glance</h2>
        <div class="stack">
          <div class="card"><div class="k">Open leads</div><div class="v num">${open.length}</div><div class="rule"></div><p>${leads.filter(l => l.status === 'new').length} not contacted · ${leads.filter(l => ['demo', 'meeting', 'proposal'].includes(l.status)).length} in talks</p></div>
          <div class="card"><div class="k">Projects</div><div class="v num">${projects.length}</div><div class="rule"></div><p>${projects.filter(p => p.status === 'live').length} live · ${projects.filter(p => p.status !== 'live').length} in progress</p></div>
          <div class="card"><div class="k">Style kits</div><div class="v num">${kits.length}</div><div class="rule"></div><p>${kits.filter(k => !k.builtIn).length} of your own</p></div>
          <div class="card"><div class="k">Packages</div><div class="v num">${pkgs.length}</div><div class="rule"></div><p>From your research pricing. <a href="#/profile/packages">Edit</a></p></div>
        </div></section>
      <section class="panel s12 layer" aria-labelledby="dtools"><span class="br"></span><h2 id="dtools">Editor tools</h2>
        <div class="tool-cards">
          <a class="card tool-card" href="#/core12"><div class="k">Core 12</div><div class="v">Glyphora</div><div class="rule"></div><p>Draw your own fonts and the symbols of your own language on a measured grid. Use them on the websites you build, see them in 3D, put them on merch.</p></a>
          <a class="card tool-card" href="#/core17"><div class="k">Core 17</div><div class="v">Print Press</div><div class="rule"></div><p>Print-ready design files for shirts, mugs, keychains, stickers and more, with mockups, batch prep and a tie-dye maker.</p></a>
        </div></section>
      ${!profileDone ? `<section class="panel s12 layer"><span class="br"></span><h2>Finish setting up</h2><div class="row"><p style="margin:0;flex:1;min-width:220px">Add your name, phone and email so they appear on proposals, invoices and decks.</p><a class="btn" href="#/profile">${icon('user')}Open my profile</a></div></section>` : ''}
    </div>`, { dir });
  v.querySelector('[data-new]').addEventListener('click', () => newProjectDialog());
  v.querySelector('[data-gen]').addEventListener('click', () => newProjectDialog({}, { to: 'generate' }));
  v.querySelector('[data-ics-all]')?.addEventListener('click', () => downloadIcs([...rem.overdue, ...rem.today, ...rem.week], 'core43-follow-ups-this-week.ics'));
  v.querySelector('[data-empty-new]')?.addEventListener('click', newProjectDialog);
  paintThumbs(v, recent);
}

function emptyHtml() {
  return `<div class="empty">${emblem()}<p>No projects yet. Start one for a business you want to pitch. Sample data is never added for you.</p><button class="btn silver" type="button" data-empty-new>${icon('plus')}New project</button></div>`;
}
function cardHtml(p) {
  const cat = catById(p.category);
  return `<a class="card" href="#/projects/${p.id}" data-pid="${p.id}"><div class="thumb" data-thumb="${p.heroAssetId || p.logoAssetId || ''}" aria-hidden="true"></div>
    <div class="k">${esc(cat.label)}</div><h3>${esc(p.business.name || p.name)}</h3><p>${p.business.address.city ? esc(p.business.address.city) + ' · ' : ''}Edited ${esc(ago(p.updatedAt))}</p>
    <div class="foot">${p.archived ? '<span class="pill">Archived</span>' : ''}${p.deletedAt ? '<span class="pill warn">In trash</span>' : ''}<span class="pill">${esc(p.status)}</span></div></a>`;
}
async function paintThumbs(root, projects) {
  for (const el of $$('[data-thumb]', root)) {
    const id = el.dataset.thumb;
    if (!id) { el.innerHTML = `<div style="display:grid;place-items:center;height:100%;color:var(--text-dim)">${emblem()}</div>`; el.querySelector('svg').style.width = '48px'; continue; }
    const a = await getAsset(id); if (a) el.innerHTML = `<img src="${thumbUrl(a)}" alt="">`;
  }
}

// ---------- New project ----------
export async function newProjectDialog(prefill = {}, { to = 'info' } = {}) {
  const body = `<div class="fields">${textField({ label: 'Business name', path: 'name', value: prefill.name || '', required: true, placeholder: 'e.g. Smith Lawn Care' })}
    ${selectField({ label: 'Category', path: 'category', value: prefill.category || 'hvac', options: CATEGORIES.map(c => [c.id, c.label]) })}</div>
    <p class="help dim" style="margin-top:12px">The category picks a starting layout and style kit. You can change both later.</p>`;
  let vals = null;
  const ok = await dialog({
    title: 'New project', body,
    buttons: [{ label: 'Cancel', value: false }, {
      label: 'Create project', value: true, cls: 'silver', onClick: (d) => {
        const name = d.querySelector('[data-path=name]').value.trim();
        if (!name) { const i = d.querySelector('[data-path=name]'); i.setAttribute('aria-invalid', 'true'); i.focus(); return false; }
        vals = { name, category: d.querySelector('[data-path=category]').value };
      },
    }],
    onOpen: (d, close) => d.querySelector('[data-path=name]').addEventListener('keydown', e => { if (e.key === 'Enter') d.querySelector('.dlg-foot .silver').click(); }),
  });
  if (!ok || !vals) return null;
  const p = await createProject(vals);
  go(to === 'generate' ? `/projects/${p.id}/generate?auto=1` : `/projects/${p.id}/info`);
  return p;
}

// ---------- Project list ----------
export async function projectsView(_, { dir }) {
  setActive('/projects', 'Projects');
  const ui = { q: '', cat: '', show: 'active', sort: 'updated' };
  const v = mount(`
    <div class="page-head layer"><div><p class="label slash">Client work</p><h1>Projects</h1><p>Every business you're building for. Duplicate one to start the next faster.</p></div>
      <div class="actions"><button class="btn" type="button" data-import>${icon('upload')}Import project</button><button class="btn" type="button" data-gen>${icon('wand')}# Generate website</button><button class="btn silver" type="button" data-new>${icon('plus')}New project</button></div></div>
    <div class="panel layer"><span class="br"></span>
      <div class="row" style="margin-bottom:16px">
        <div class="field" style="flex:2;min-width:200px"><label for="pq">Search</label><input class="input" id="pq" type="search" placeholder="Name, city, phone" autocomplete="off"></div>
        <div class="field" style="flex:1;min-width:160px"><label for="pc">Category</label><select class="select" id="pc"><option value="">All categories</option>${CATEGORIES.map(c => `<option value="${c.id}">${esc(c.label)}</option>`).join('')}</select></div>
        <div class="field" style="flex:1;min-width:150px"><label for="ps">Sort</label><select class="select" id="ps"><option value="updated">Last edited</option><option value="name">Name A–Z</option><option value="created">Newest</option></select></div>
      </div>
      <div class="seg" role="group" aria-label="Show" style="margin-bottom:16px">
        <button type="button" data-show="active" aria-pressed="true">Active</button><button type="button" data-show="archived" aria-pressed="false">Archived</button><button type="button" data-show="trash" aria-pressed="false">Trash</button></div>
      <div id="plist"></div></div>`, { dir });
  v.querySelector('[data-new]').addEventListener('click', () => newProjectDialog());
  v.querySelector('[data-gen]').addEventListener('click', () => newProjectDialog({}, { to: 'generate' }));
  v.querySelector('[data-import]').addEventListener('click', importProjectFile);
  $('#pq', v).addEventListener('input', e => { ui.q = e.target.value.toLowerCase(); paint(); });
  $('#pc', v).addEventListener('change', e => { ui.cat = e.target.value; paint(); });
  $('#ps', v).addEventListener('change', e => { ui.sort = e.target.value; paint(); });
  $$('[data-show]', v).forEach(b => b.addEventListener('click', () => { ui.show = b.dataset.show; $$('[data-show]', v).forEach(x => x.setAttribute('aria-pressed', String(x === b))); paint(); }));

  async function paint() {
    let list = await listProjects({ includeArchived: true, includeDeleted: true });
    list = list.filter(p => ui.show === 'trash' ? p.deletedAt : !p.deletedAt && (ui.show === 'archived' ? p.archived : !p.archived));
    if (ui.cat) list = list.filter(p => p.category === ui.cat);
    if (ui.q) list = list.filter(p => [p.name, p.business.name, p.business.address.city, p.business.phone, p.business.email].join(' ').toLowerCase().includes(ui.q));
    if (ui.sort === 'name') list.sort((a, b) => (a.business.name || a.name).localeCompare(b.business.name || b.name));
    if (ui.sort === 'created') list.sort((a, b) => (b.createdAt || '').localeCompare(a.createdAt || ''));
    const box = $('#plist', v);
    if (!list.length) { box.innerHTML = ui.show === 'active' && !ui.q && !ui.cat ? emptyHtml() : `<p class="dim">Nothing here${ui.q || ui.cat ? ' for this search' : ''}.</p>`; box.querySelector('[data-empty-new]')?.addEventListener('click', () => newProjectDialog()); return; }
    box.innerHTML = `<div class="cards">${list.map(p => `<div class="stack" style="gap:0">${cardHtml(p)}<div class="row" style="border:1px solid var(--line);border-top:0;padding:6px;gap:4px;background:var(--surface-2)">
      ${p.deletedAt ? `<button class="btn sm" data-act="restore" data-id="${p.id}">${icon('restore')}Restore</button><button class="btn sm danger" data-act="purge" data-id="${p.id}">Delete forever</button>`
        : `<button class="btn sm" data-act="dup" data-id="${p.id}" aria-label="Duplicate ${esc(p.business.name || p.name)}">${icon('copy')}Duplicate</button>
           <button class="btn sm" data-act="arch" data-id="${p.id}">${icon('archive')}${p.archived ? 'Unarchive' : 'Archive'}</button>
           <button class="btn sm icon" data-act="del" data-id="${p.id}" aria-label="Delete ${esc(p.business.name || p.name)}">${icon('trash')}</button>`}</div></div>`).join('')}</div>
      ${ui.show === 'trash' ? '<p class="help dim" style="margin-top:12px">Projects in the trash are deleted for good after 30 days.</p>' : ''}`;
    paintThumbs(box, list);
  }
  $('#plist', v).addEventListener('click', async (e) => {
    const b = e.target.closest('[data-act]'); if (!b) return;
    const all = await listProjects({ includeArchived: true, includeDeleted: true }), p = all.find(x => x.id === b.dataset.id); if (!p) return;
    const nm = p.business.name || p.name;
    if (b.dataset.act === 'dup') { const n = await promptDlg('Duplicate project', 'Name for the copy', nm + ' (copy)'); if (n) { const c = await duplicate(p, n); toast(`Duplicated as "${n}"`); paint(); void c; } }
    if (b.dataset.act === 'arch') { await setArchived(p, !p.archived); toast(p.archived ? 'Archived' : 'Moved back to active'); paint(); }
    if (b.dataset.act === 'del') { await trashProject(p); paint(); toast(`"${nm}" moved to trash`, { action: async () => { await restoreProject(p); paint(); }, ms: 10000 }); }
    if (b.dataset.act === 'restore') { await restoreProject(p); toast('Restored'); paint(); }
    if (b.dataset.act === 'purge' && await confirmDlg('Delete forever?', `"${nm}" and its images will be removed from this device. This can't be undone.`, 'Delete forever', true)) { await purgeProject(p); paint(); }
  });
  paint();
}

/** Import a project .json (from Export > Project .json) as a new project. */
async function importProjectFile() {
  const [f] = await pickFiles({ accept: '.json,application/json' }); if (!f) return;
  let json, info;
  try { json = JSON.parse(await f.text()); info = checkProjectJson(json); }
  catch (e) { toast(e instanceof SyntaxError ? 'That file could not be read as JSON.' : e.message); return; }
  const ok = await confirmDlg('Import project', `Add "${info.name || 'Untitled'}" as a new project with ${info.images} image${info.images === 1 ? '' : 's'}${info.customKit ? ' and its custom style kit' : ''}? Nothing existing is changed.`, 'Import');
  if (!ok) return;
  const p = await importProjectJson(json);
  toast('Project imported'); go(`/projects/${p.id}`);
}
