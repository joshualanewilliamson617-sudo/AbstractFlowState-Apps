// Leads page (list, filters, reminders, import/export) and the single-lead page
// (status, notes, follow-ups with calendar, outreach draft, start project, history).
import { mount, setActive } from '../ui/shell.js';
import { $, $$, toast, confirmDlg, pickFiles, copyText, announce } from '../ui/dom.js';
import { icon } from '../ui/icons.js';
import { emblem } from '../ui/emblem.js';
import { go, query } from '../core/router.js';
import { esc, debounce, download, fmtDate, safeHref, ago } from '../core/util.js';
import { CATEGORIES, catById } from '../core/models.js';
import { state, busy } from '../core/store.js';
import { getProject } from '../core/repo.js';
import { toCsv } from '../core/csv.js';
import { aiAvailable, ask } from '../ai/ai.js';
import {
  STATUSES, GAPS, SORTS, defaultFilters, filterLeads, sortLeads, townOptions, reminders, planImport, statusLabel, gapsOf, gapById,
  followLabel, followBucket, setStatus, logHistory, todayStr, addDays, isFollowUp, CSV_FIELDS, LANE_CSV, dueCount,
} from './lead-model.js';
import { listLeads, getLead, saveLead, deleteLead, restoreLead, purgeLead, researchCsv, dueNow } from './leads-repo.js';
import {
  leadRowHtml, remindersHtml, editLeadDialog, importPreviewDialog, startProjectDialog, downloadIcs, googleUrl, scoreBox, contactHtml,
} from './lead-ui.js';
import { outreachTemplate, outreachPrompt, OUTREACH_SYSTEM } from './outreach.js';
import { reviewText } from '../ui/widgets.js';

const PAGE = 50;
// Filters survive moving between the list and a lead (and a reload, for this tab).
let ui = (() => { try { return { ...defaultFilters(), ...JSON.parse(sessionStorage.getItem('core43-lead-filters') || '{}') }; } catch { return defaultFilters(); } })();
const remember = () => { try { sessionStorage.setItem('core43-lead-filters', JSON.stringify(ui)); } catch { } };
const activeFilters = () => ['cat', 'town', 'status', 'follow'].filter(k => ui[k]).length + (ui.gaps.length ? 1 : 0) + (ui.minScore > 0 || ui.maxScore < 10 ? 1 : 0) + (ui.q ? 1 : 0);

// ---------- Leads page ----------
export async function leadsView(_, { dir, query: q = {} }) {
  setActive('/leads', 'Leads');
  if (q.follow) { ui = { ...defaultFilters(), follow: q.follow, sort: 'followup' }; remember(); history.replaceState(null, '', '#/leads'); }
  const all = await listLeads({ includeDeleted: true });
  const live = all.filter(l => !l.deletedAt);
  const towns = townOptions(live);
  if (ui.town && !towns.includes(ui.town)) ui.town = '';
  const r = reminders(live);
  const v = mount(`
    <div class="page-head layer"><div><p class="label slash">Find clients</p><h1>Leads</h1>
      <p>Businesses from your research and your own list. Public business info only.</p></div>
      <div class="actions">
        <button class="btn" type="button" data-research>${icon('download')}${live.length ? 'Update from research' : 'Load research leads'}</button>
        <button class="btn" type="button" data-import>${icon('upload')}Import CSV</button>
        <button class="btn silver" type="button" data-add>${icon('plus')}Add lead</button></div></div>
    ${remindersHtml(r) ? `<section class="panel layer" aria-labelledby="remh"><span class="br"></span><header><h2 id="remh">Follow-ups</h2>
      <div class="actions"><button class="btn sm" type="button" data-ics-all>${icon('calendar')}Add all to calendar</button></div></header>${remindersHtml(r)}</section>` : ''}
    ${all.length ? `<section class="panel layer"><span class="br"></span>
      <div class="pipeline chips" role="group" aria-label="Filter by status">${STATUSES.map(s => { const n = live.filter(l => l.status === s.id).length; return `<button type="button" class="pill${ui.status === s.id ? ' on' : ''}" data-st="${s.id}" aria-pressed="${ui.status === s.id}">${esc(s.label)} <b class="num">${n}</b></button>`; }).join('')}</div>
      <details class="filters" ${innerWidth >= 760 || activeFilters() ? 'open' : ''}><summary>${icon('filter')}Filters <span class="badge" data-fcount ${activeFilters() ? '' : 'hidden'}>${activeFilters()}</span></summary>
      <div class="fields filter-grid">
        <div class="field full"><label for="lq">Search</label><input class="input" id="lq" type="search" value="${esc(ui.q)}" placeholder="Name, phone or notes" autocomplete="off"></div>
        <div class="field"><label for="lcat">Category</label><select class="select" id="lcat" data-f="cat"><option value="">All categories</option>${CATEGORIES.filter(c => live.some(l => l.categoryId === c.id)).map(c => `<option value="${c.id}"${ui.cat === c.id ? ' selected' : ''}>${esc(c.label)} (${live.filter(l => l.categoryId === c.id).length})</option>`).join('')}</select></div>
        <div class="field"><label for="ltown">Area</label><select class="select" id="ltown" data-f="town"><option value="">All areas</option>${towns.map(t => `<option${ui.town === t ? ' selected' : ''}>${esc(t)}</option>`).join('')}</select></div>
        <div class="field"><label for="lst">Status</label><select class="select" id="lst" data-f="status"><option value="">Any status</option>${STATUSES.map(s => `<option value="${s.id}"${ui.status === s.id ? ' selected' : ''}>${esc(s.label)}</option>`).join('')}</select></div>
        <div class="field"><label for="lfu">Follow-up</label><select class="select" id="lfu" data-f="follow">${[['', 'Any'], ['due', 'Due now (overdue or today)'], ['overdue', 'Overdue'], ['today', 'Today'], ['week', 'This week'], ['later', 'Later'], ['none', 'No follow-up set']].map(([k, t]) => `<option value="${k}"${ui.follow === k ? ' selected' : ''}>${t}</option>`).join('')}</select></div>
        <div class="field"><label for="lmin">Score from</label><select class="select" id="lmin" data-f="minScore" data-num>${[...Array(11).keys()].map(n => `<option${ui.minScore === n ? ' selected' : ''}>${n}</option>`).join('')}</select></div>
        <div class="field"><label for="lmax">Score to</label><select class="select" id="lmax" data-f="maxScore" data-num>${[...Array(11).keys()].map(n => `<option${ui.maxScore === n ? ' selected' : ''}>${n}</option>`).join('')}</select></div>
        <div class="field"><label for="lsort">Sort</label><select class="select" id="lsort" data-f="sort">${SORTS.map(([k, t]) => `<option value="${k}"${ui.sort === k ? ' selected' : ''}>${t}</option>`).join('')}</select></div>
        <div class="field full"><span class="lbl" id="gapl">Missing (shows leads missing all you pick)</span><div class="chips" role="group" aria-labelledby="gapl">${GAPS.map(g => `<button type="button" class="pill${ui.gaps.includes(g.id) ? ' on' : ''}" data-gap="${g.id}" aria-pressed="${ui.gaps.includes(g.id)}">${esc(g.label)}</button>`).join('')}</div></div>
      </div>
      <div class="row" style="margin-top:12px"><div class="seg" role="group" aria-label="Show">${[['active', 'Active'], ['missing', 'Not in latest import'], ['deleted', 'Deleted']].map(([k, t]) => `<button type="button" data-show="${k}" aria-pressed="${ui.show === k}">${t}</button>`).join('')}</div>
        <span class="spacer"></span><button class="btn sm" type="button" data-clear>${icon('x')}Clear filters</button></div></details>
      <div class="row list-head"><p class="count" role="status" aria-live="polite" data-count></p><span class="spacer"></span>
        <button class="btn sm" type="button" data-export>${icon('download')}Export CSV</button></div>
      <ul class="lead-list" data-list></ul><div class="row" style="justify-content:center"><button class="btn" type="button" data-more hidden>Show more</button></div>
    </section>` : `<section class="panel layer"><span class="br"></span><div class="empty">${emblem()}<p>No leads yet. Load the 90 Spartanburg-area businesses from your research, import your own CSV, or add one by hand.</p>
      <div class="row" style="justify-content:center"><button class="btn silver" type="button" data-research2>${icon('download')}Load research leads</button><button class="btn" type="button" data-add2>${icon('plus')}Add lead</button></div></div></section>`}`, { dir });

  // Import, research, add
  const loadResearch = async () => {
    try { const text = await busy(researchCsv()); const plan = planImport(text, all); if (await importPreviewDialog(plan, { fileName: 'spartanburg-leads.csv (research)', source: 'research' })) leadsView({}, { dir: 'fwd' }); }
    catch (e) { toast(e.message); }
  };
  $$('[data-research],[data-research2]', v).forEach(b => b.addEventListener('click', loadResearch));
  $('[data-import]', v).addEventListener('click', async () => {
    const [f] = await pickFiles({ accept: '.csv,text/csv' }); if (!f) return;
    if (f.size > 5e6) return toast('That file is over 5 MB. Split it into smaller files.');
    try { const plan = planImport(await f.text(), all); if (await importPreviewDialog(plan, { fileName: f.name, source: 'csv' })) leadsView({}, { dir: 'fwd' }); }
    catch (e) { toast(e.message); }
  });
  $$('[data-add],[data-add2]', v).forEach(b => b.addEventListener('click', async () => { const l = await editLeadDialog(); if (l) go(`/leads/${l.id}`); }));
  $('[data-ics-all]', v)?.addEventListener('click', () => downloadIcs([...r.overdue, ...r.today, ...r.week], 'core43-follow-ups-this-week.ics'));
  const list = $('[data-list]', v);
  if (!list) return;

  // Filters
  let shown = PAGE;
  const paint = () => {
    remember();
    const res = sortLeads(filterLeads(all, ui), ui.sort);
    const today = todayStr();
    list.innerHTML = res.slice(0, shown).map(l => leadRowHtml(l, today)).join('') || `<li class="dim" style="padding:16px">No leads match these filters.</li>`;
    const more = $('[data-more]', v); more.hidden = res.length <= shown; more.textContent = `Show more (${res.length - shown} left)`;
    const totalLive = ui.show === 'deleted' ? all.filter(l => l.deletedAt).length : live.length;
    $('[data-count]', v).textContent = `Showing ${Math.min(shown, res.length)} of ${res.length}${res.length !== totalLive ? ` (${totalLive} total)` : ''}`;
    const n = activeFilters(), fc = $('[data-fcount]', v); fc.textContent = n; fc.hidden = !n;
    $$('[data-st]', v).forEach(b => { const on = ui.status === b.dataset.st; b.classList.toggle('on', on); b.setAttribute('aria-pressed', on); });
    $('#lst', v).value = ui.status;
    $$('[data-gap]', v).forEach(b => { const on = ui.gaps.includes(b.dataset.gap); b.classList.toggle('on', on); b.setAttribute('aria-pressed', on); });
    $$('[data-show]', v).forEach(b => b.setAttribute('aria-pressed', String(ui.show === b.dataset.show)));
    $('[data-export]', v).textContent = '';
    $('[data-export]', v).insertAdjacentHTML('beforeend', `${icon('download')}Export CSV (${res.length})`);
    v._res = res;
    if (ui.show === 'deleted') list.querySelectorAll('.lead-row').forEach(row => row.querySelector('.lead-side').insertAdjacentHTML('beforeend',
      `<span class="row" style="gap:6px"><button class="btn sm" type="button" data-restore="${row.dataset.lid}">${icon('restore')}Restore</button><button class="btn sm danger" type="button" data-purge="${row.dataset.lid}">Delete forever</button></span>`));
  };
  const reset = () => { shown = PAGE; paint(); };
  $('#lq', v).addEventListener('input', debounce(e => { ui.q = e.target.value; reset(); }, 150));
  $$('[data-f]', v).forEach(s => s.addEventListener('change', () => {
    ui[s.dataset.f] = s.hasAttribute('data-num') ? Number(s.value) : s.value;
    if (ui.minScore > ui.maxScore) { if (s.dataset.f === 'minScore') ui.maxScore = ui.minScore; else ui.minScore = ui.maxScore; $('#lmin', v).value = ui.minScore; $('#lmax', v).value = ui.maxScore; }
    reset();
  }));
  $$('[data-st]', v).forEach(b => b.addEventListener('click', () => { ui.status = ui.status === b.dataset.st ? '' : b.dataset.st; reset(); }));
  $$('[data-gap]', v).forEach(b => b.addEventListener('click', () => { const g = b.dataset.gap; ui.gaps = ui.gaps.includes(g) ? ui.gaps.filter(x => x !== g) : [...ui.gaps, g]; reset(); }));
  $$('[data-show]', v).forEach(b => b.addEventListener('click', () => { ui.show = b.dataset.show; reset(); }));
  $('[data-clear]', v).addEventListener('click', () => { ui = { ...defaultFilters(), sort: ui.sort }; remember(); leadsView({}, { dir: 'fwd' }); announce('Filters cleared'); });
  $('[data-more]', v).addEventListener('click', () => { shown += PAGE; paint(); });
  $('[data-export]', v).addEventListener('click', () => exportLeads(v._res || []));
  list.addEventListener('click', async (e) => {
    const rb = e.target.closest('[data-restore]'), pb = e.target.closest('[data-purge]');
    const l = (rb || pb) && all.find(x => x.id === (rb || pb).dataset[rb ? 'restore' : 'purge']); if (!l) return;
    // Redraw the whole page after either, so the status counts and follow-ups stay right.
    if (rb) { await restoreLead(l); toast(`"${l.businessName}" restored`); leadsView({}, { dir: 'fwd' }); }
    if (pb && await confirmDlg('Delete forever?', `"${l.businessName}" and its notes and history will be removed from this device. A future import could add it back as a new lead.`, 'Delete forever', true)) {
      await purgeLead(l); leadsView({}, { dir: 'fwd' });
    }
  });
  paint();
}

/** CSV with the research columns first, then Lane's own columns. */
export function leadsCsv(leads) {
  // Extra columns from your own CSVs go back out too, so nothing you imported is lost.
  const extras = [...new Set(leads.flatMap(l => Object.keys(l.extra || {})))];
  const head = [...CSV_FIELDS.map(([h]) => h), 'project_category', ...LANE_CSV.map(([h]) => h), 'last_status_change', ...extras];
  const rows = leads.map(l => {
    const last = [...l.history].reverse().find(h => h.type === 'status');
    return [...CSV_FIELDS.map(([, f]) => l[f] ?? ''), catById(l.categoryId).label,
      ...LANE_CSV.map(([, f]) => f === 'status' ? statusLabel(l.status) : f === 'inLatestImport' ? (l.inLatestImport === false ? 'no' : 'yes') : l[f] ?? ''), last ? last.at : '',
      ...extras.map(k => l.extra?.[k] ?? '')];
  });
  return toCsv([head, ...rows]);
}
function exportLeads(leads) {
  if (!leads.length) return toast('No leads to export with these filters.');
  download(`core43-leads-${todayStr()}.csv`, '﻿' + leadsCsv(leads), 'text/csv;charset=utf-8');
  toast(`Exported ${leads.length} lead${leads.length === 1 ? '' : 's'}.`);
}

/** A web link when the address is safe (http/https), plain text otherwise. */
function linkOrText(url, text, ext = false) {
  const h = /^https?:\/\//i.test(String(url).trim()) || !/^[a-z][a-z0-9+.-]*:/i.test(String(url).trim()) ? safeHref(url) : '';
  return h ? `<a href="${esc(h)}" target="_blank" rel="noopener noreferrer">${ext ? icon('external') : ''}${esc(text)}</a>` : esc(url);
}
// Typing saves after a short pause. When the phone switches apps, pending saves run right away.
let typing = [];
addEventListener('visibilitychange', () => { if (document.visibilityState === 'hidden') { typing.forEach(d => d.flush()); typing = typing.filter(d => d.el?.isConnected); } });
addEventListener('pagehide', () => typing.forEach(d => d.flush()));
function typed(el, save) {
  const d = debounce(() => save(el.value), 300); d.el = el;
  el.addEventListener('input', () => d());
  el.addEventListener('change', () => d.flush());   // leaving the field saves at once
  typing = typing.filter(x => x.el?.isConnected); typing.push(d);
}

// ---------- One lead ----------
export async function leadView({ id }, { dir }) {
  const l = await getLead(id);
  if (!l) { toast('That lead was not found.'); return go('/leads', { replace: true }); }
  setActive('/leads', l.businessName);
  const projects = (await Promise.all([...new Set([...(l.projectIds || []), ...(l.projectId ? [l.projectId] : [])])].map(getProject))).filter(p => p && !p.deletedAt);
  const project = projects[projects.length - 1] || null;
  const cat = catById(l.categoryId);
  const [fDate, fTime = ''] = (l.followUpAt || '').split('T');
  const v = mount(`
    <div class="page-head layer"><div><p class="label slash">${esc(l.category || cat.label)} · ${esc(l.area || 'Area not set')}</p>
      <h1 class="lead-title">${scoreBox(l)}<span data-name>${esc(l.businessName)}</span></h1>
      <div class="chips" data-gaps>${gapsOf(l).map(g => `<span class="pill gap">${esc(gapById(g).label)}</span>`).join('') || '<span class="pill">No gaps recorded</span>'}</div></div>
      <div class="actions"><a class="btn sm" href="#/leads">${icon('arrowL')}All leads</a><button class="btn sm" type="button" data-edit>${icon('edit')}Edit info</button>
        <button class="btn sm icon" type="button" data-del aria-label="Delete ${esc(l.businessName)}">${icon('trash')}</button></div></div>
    ${l.deletedAt ? `<p class="note warn layer">This lead is deleted. <button class="btn sm" type="button" data-undel>${icon('restore')}Restore</button></p>` : ''}
    ${l.inLatestImport === false ? `<p class="note layer">This business was not in your latest import. It's kept here with everything you wrote about it.</p>` : ''}
    <div class="grid lead-grid">
      <section class="panel s8 layer" aria-labelledby="sth"><span class="br"></span><h2 id="sth">Status and follow-up</h2>
        <div class="fields">
          <div class="field"><label for="ls">Status</label><select class="select" id="ls">${STATUSES.map(s => `<option value="${s.id}"${l.status === s.id ? ' selected' : ''}>${esc(s.label)}</option>`).join('')}</select></div>
          <div class="field"><label for="fd">Follow-up date</label><input class="input" type="date" id="fd" value="${esc(fDate || '')}"></div>
          <div class="field"><label for="ft">Time (optional)</label><input class="input" type="time" id="ft" value="${esc(fTime)}" aria-describedby="fth"></div>
          <div class="field"><label for="fn">What to do</label><input class="input" id="fn" value="${esc(l.followUpNote)}" maxlength="300" placeholder="e.g. Call about the demo"></div>
        </div>
        <div class="row" style="margin-top:10px"><span class="lbl">Quick set:</span>${[[0, 'Today'], [1, 'Tomorrow'], [3, 'In 3 days'], [7, 'In a week'], [14, 'In 2 weeks']].map(([n, t]) => `<button class="btn sm" type="button" data-in="${n}">${t}</button>`).join('')}</div>
        <p class="help dim" id="fth">No time set? Calendar reminders use 9:00 AM. If you move or finish a follow-up you already added to your calendar, delete the old event there.</p>
        <div class="row" data-fu-acts style="margin-top:6px"></div></section>
      <section class="panel s4 layer" aria-labelledby="cth"><span class="br"></span><h2 id="cth">Contact (public)</h2>
        <dl class="kv">
          <dt>Phone</dt><dd>${contactHtml(l)}</dd>
          ${l.website ? `<dt>Website</dt><dd>${linkOrText(l.website, l.website.replace(/^https?:\/\//, ''))}</dd>` : ''}
          ${l.email ? `<dt>Email</dt><dd><a href="mailto:${esc(l.email)}">${esc(l.email)}</a></dd>` : ''}
          ${l.sourceUrl ? `<dt>Source</dt><dd>${linkOrText(l.sourceUrl, l.sourceUrl.replace(/^https?:\/\/(www\.)?/, '').slice(0, 48), true)}</dd>` : ''}
          <dt>Website?</dt><dd>${esc(l.hasWebsite || 'not recorded')}</dd>
          <dt>Phones?</dt><dd>${esc(l.mobileFriendly || 'not recorded')}</dd>
          <dt>Chat</dt><dd>${esc(l.hasChat || 'not recorded')}</dd>
          <dt>Booking</dt><dd>${esc(l.hasBookingOrdering || 'not recorded')}</dd>
          <dt>Form</dt><dd>${esc(l.hasLeadForm || 'not recorded')}</dd>
          <dt>Rating</dt><dd>${esc(l.ratingText || 'not found')}</dd>
          <dt>Updated</dt><dd>${esc(l.lastSiteUpdate || 'not found')}</dd>
          ${Object.entries(l.extra || {}).map(([k, val]) => `<dt>${esc(k)}</dt><dd>${esc(val)}</dd>`).join('')}
        </dl>
        ${l.scoreReason ? `<p class="note" style="margin-top:12px"><b>Why ${l.score ?? '–'}/10:</b> ${esc(l.scoreReason)}</p>` : ''}</section>
      <section class="panel s8 layer" aria-labelledby="nth"><span class="br"></span><h2 id="nth">Notes</h2>
        <div class="field"><label for="ln" class="sr-only">Notes</label><textarea class="textarea" id="ln" rows="6" maxlength="20000" placeholder="What you learned, who you spoke with (their role only), what they need.">${esc(l.notes)}</textarea></div>
        <p class="help dim">Saves as you type.</p></section>
      <section class="panel s4 layer" aria-labelledby="pjh"><span class="br"></span><h2 id="pjh">Project</h2>
        ${project ? `${projects.length > 1 ? `<ul class="checklist" style="margin-bottom:10px">${projects.slice(0, -1).map(pr => `<li><a href="#/projects/${esc(pr.id)}">${esc(pr.business.name || pr.name)}</a> <small class="dim">edited ${esc(ago(pr.updatedAt))}</small></li>`).join('')}</ul>` : ''}
          <p>${esc(project.business.name || project.name)} · edited ${esc(ago(project.updatedAt))}</p><div class="row"><a class="btn silver" href="#/projects/${esc(project.id)}">${icon('folder')}Open project</a><button class="btn sm" type="button" data-start>Start another</button></div>`
        : `<p class="dim">Build a concept site for ${esc(l.businessName)} with its public info and the ${esc(cat.label)} starter layout and style kit.</p><button class="btn silver" type="button" data-start>${icon('plus')}Start project from lead</button>`}</section>
      <section class="panel s8 layer" aria-labelledby="oth"><span class="br"></span><header><h2 id="oth">Outreach draft</h2></header>
        <p class="help dim">A first message built from this lead's gaps. Copy it and send it yourself, one at a time. Don't use auto-texting tools for cold messages.</p>
        <div class="field"><label for="od" class="sr-only">Draft</label><textarea class="textarea" id="od" rows="10" placeholder="Tap Write draft to start.">${esc(l.outreach)}</textarea></div>
        <div class="row" style="margin-top:10px"><button class="btn" type="button" data-draft>${icon('edit')}Write draft</button>
          ${aiAvailable() ? `<button class="btn" type="button" data-draft-ai>${icon('spark')}Write with AI</button>` : ''}
          <button class="btn" type="button" data-copy>${icon('copy')}Copy</button></div></section>
      <section class="panel s4 layer" aria-labelledby="hih"><span class="br"></span><h2 id="hih">History</h2><ol class="history" data-hist></ol></section>
    </div>`, { dir });

  // Status
  $('#ls', v).addEventListener('change', e => {
    const from = l.status;
    if (setStatus(l, e.target.value)) { saveLead(l); paintHist(); toast(`Status: ${statusLabel(from)} → ${statusLabel(l.status)}`); }
  });
  // Follow-up
  const fd = $('#fd', v), ft = $('#ft', v), fn = $('#fn', v);
  const setFollow = (date, time = ft.value, { log = true } = {}) => {
    const next = date ? (time ? `${date}T${time}` : date) : '';
    if (next && !isFollowUp(next)) return;
    const before = l.followUpAt;
    l.followUpAt = next;
    if (log && before !== next) logHistory(l, { type: 'followup', note: next ? `Follow-up set: ${followLabel(next)}` : 'Follow-up cleared' });
    saveLead(l); paintFollow(); paintHist();
  };
  fd.addEventListener('change', () => setFollow(fd.value));
  ft.addEventListener('change', () => { if (fd.value) setFollow(fd.value); });
  typed(fn, v => { if (l.followUpNote !== v.trim()) { l.followUpNote = v.trim(); saveLead(l); } });
  $$('[data-in]', v).forEach(b => b.addEventListener('click', () => { fd.value = addDays(todayStr(), +b.dataset.in); setFollow(fd.value); }));
  function paintFollow() {
    const box = $('[data-fu-acts]', v);
    if (!l.followUpAt) { box.innerHTML = '<p class="dim" style="margin:0">No follow-up set.</p>'; return; }
    const b = followBucket(l);
    box.innerHTML = `<span class="fu ${b}">${icon('clock')}${esc(followLabel(l.followUpAt))}${b === 'overdue' ? ' · overdue' : ''}</span><span class="spacer"></span>
      <a class="btn sm" href="${esc(googleUrl(l))}" target="_blank" rel="noopener noreferrer">${icon('calendar')}Google Calendar</a>
      <button class="btn sm" type="button" data-ics>${icon('download')}Calendar file (.ics)</button>
      <button class="btn sm silver" type="button" data-done>${icon('check')}Done</button>`;
    $('[data-ics]', box).addEventListener('click', () => downloadIcs([l], `follow-up-${l.businessName.toLowerCase().replace(/[^a-z0-9]+/g, '-').slice(0, 40)}.ics`));
    $('[data-done]', box).addEventListener('click', () => {
      logHistory(l, { type: 'followup', note: `Follow-up done${l.followUpNote ? `: ${l.followUpNote}` : ''}` });
      l.followUpAt = ''; l.followUpNote = ''; fd.value = ''; ft.value = ''; fn.value = '';
      saveLead(l); paintFollow(); paintHist(); toast('Follow-up done. Set the next one when you know it.');
    });
  }
  // Notes
  typed($('#ln', v), val => { if (l.notes !== val) { l.notes = val; saveLead(l); } });
  // Outreach
  const od = $('#od', v);
  typed(od, val => { if (l.outreach !== val) { l.outreach = val; saveLead(l); } });
  // Every new draft opens in a review box first (edit, then Use this or Discard), so nothing is overwritten silently.
  const putDraft = async (text, src) => {
    const kept = await reviewText({ title: 'Outreach draft', text, source: src, rows: 14,
      help: od.value.trim() ? 'Using this replaces the draft you have now.' : 'Copy it and send it yourself, one at a time.' });
    if (kept == null) return;
    if (od.value.trim() && od.value !== kept) logHistory(l, { type: 'draft', note: 'Draft replaced' });
    od.value = kept; l.outreach = kept; saveLead(l); paintHist();
  };
  $('[data-draft]', v).addEventListener('click', () => putDraft(outreachTemplate(l, state.profile), 'template'));
  $('[data-draft-ai]', v)?.addEventListener('click', async (e) => {
    const b = e.currentTarget; b.disabled = true;
    try { await putDraft(await busy(ask({ system: OUTREACH_SYSTEM, prompt: outreachPrompt(l, state.profile), maxTokens: 1200 })), 'ai'); }
    catch (err) { toast(err.message + ' The template version still works.'); }
    finally { b.disabled = false; }
  });
  $('[data-copy]', v).addEventListener('click', async () => { if (!od.value.trim()) return toast('Write a draft first.'); toast(await copyText(od.value) ? 'Copied' : 'Could not copy. Select the text and copy it.'); });
  // Edit, delete, start project
  $('[data-edit]', v).addEventListener('click', async () => { if (await editLeadDialog(l)) leadView({ id }, { dir: 'fwd' }); });
  $('[data-del]', v).addEventListener('click', async () => {
    await deleteLead(l); go('/leads');
    toast(`"${l.businessName}" deleted`, { action: async () => { await restoreLead(l); go(`/leads/${l.id}`); }, ms: 10000 });
  });
  $('[data-undel]', v)?.addEventListener('click', async () => { await restoreLead(l); leadView({ id }, { dir: 'fwd' }); });
  $$('[data-start]', v).forEach(b => b.addEventListener('click', () => startProjectDialog(l)));
  // History, newest first
  function paintHist() {
    $('[data-hist]', v).innerHTML = l.history.length ? [...l.history].reverse().map(h => `<li><time datetime="${esc(h.at)}">${esc(fmtDate(h.at, { month: 'short', day: 'numeric', year: 'numeric', hour: 'numeric', minute: '2-digit' }))}</time>
      <span>${h.type === 'status' ? `Status: ${esc(statusLabel(h.from))} → <b>${esc(statusLabel(h.to))}</b>` : esc(h.note || h.type)}${h.type === 'status' && h.note ? ` <small class="dim">(${esc(h.note)})</small>` : ''}</span></li>`).join('')
      : '<li class="dim">Nothing yet. Status changes and follow-ups are logged here with the date and time.</li>';
  }
  paintFollow(); paintHist();
}

/** Keep the nav badge in step: overdue + due today. */
export async function leadBadgeCount() { return dueNow(); }
