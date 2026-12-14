// Leads UI pieces shared by the Leads page, the lead page and the dashboard:
// row and reminder markup, the add/edit form, the import preview, calendar files and "start project from lead".
import { dialog, toast, textField, areaField, selectField, checkField } from '../ui/dom.js';
import { icon } from '../ui/icons.js';
import { esc, download, safeHref, telHref } from '../core/util.js';
import { CATEGORIES, catById } from '../core/models.js';
import { createProject, saveProject } from '../core/repo.js';
import { flush } from '../core/store.js';
import { go } from '../core/router.js';
import {
  statusLabel, gapsOf, gapById, followLabel, followBucket, leadPhone, leadContactUrl, FIELD_LABELS, PUBLIC_FIELDS, normalizeLead,
  projectPrefill, logHistory, setStatus, todayStr,
} from './lead-model.js';
import { icsFile, googleCalendarUrl } from './calendar.js';
import { saveLead, createLead, applyLeadImport } from './leads-repo.js';

/** Absolute link back to a lead inside Core 43 (used in calendar events). */
export const leadAppUrl = l => new URL(`#/leads/${l.id}`, location.href.split('#')[0]).href;

export const scoreBox = l => `<span class="score" title="Opportunity score">${l.score == null ? '–' : l.score}<small>/10</small></span>`;
export const statusPill = l => `<span class="pill st-${esc(l.status)}">${esc(statusLabel(l.status))}</span>`;
export const gapPills = (l, max = 6) => gapsOf(l).slice(0, max).map(id => `<span class="pill gap">${esc(gapById(id).label)}</span>`).join('');

/** Phone link when the contact is a phone number, a site link when it is a contact page, plain text otherwise. */
export function contactHtml(l) {
  const ph = leadPhone(l);
  if (ph) return `<a href="tel:${esc(telHref(ph))}">${icon('phone')}${esc(ph)}</a>`;
  const u = safeHref(leadContactUrl(l));
  if (u) return `<a href="${esc(u)}" target="_blank" rel="noopener noreferrer">${icon('external')}Contact page</a>`;
  return l.publicPhoneOrContact ? esc(l.publicPhoneOrContact) : '<span class="dim">No public phone recorded</span>';
}

/** One lead in the list. Whole row is a link; the phone stays its own link for one-tap calling. */
export function leadRowHtml(l, today = todayStr()) {
  const b = followBucket(l, today), cat = catById(l.categoryId);
  return `<li class="lead-row${l.deletedAt ? ' off' : ''}" data-lid="${esc(l.id)}">
    ${scoreBox(l)}
    <div class="lead-main"><a class="lead-name" href="#/leads/${esc(l.id)}">${esc(l.businessName)}</a>
      <p class="lead-sub">${esc(l.category || cat.label)} · ${esc(l.area || 'Area not set')}</p>
      <div class="chips">${gapPills(l, 4)}${l.inLatestImport === false ? '<span class="pill warn">Not in latest import</span>' : ''}${l.projectId ? `<span class="pill">${icon('folder')}Project</span>` : ''}</div></div>
    <div class="lead-side">${statusPill(l)}${l.followUpAt ? `<span class="fu ${b}">${icon('clock')}${esc(followLabel(l.followUpAt, today))}</span>` : ''}
      <span class="lead-contact">${contactHtml(l)}</span></div></li>`;
}

/** Reminder lists (overdue, today, next 7 days). Empty string when nothing is due. */
export function remindersHtml(r, { compact = false, today = todayStr() } = {}) {
  const groups = [['overdue', 'Overdue'], ['today', 'Today'], ['week', 'This week']];
  if (!groups.some(([k]) => r[k].length)) return '';
  const item = l => `<li><a href="#/leads/${esc(l.id)}"><b>${esc(l.businessName)}</b><span class="fu ${followBucket(l, today)}">${esc(followLabel(l.followUpAt, today))}</span>${l.followUpNote ? `<small>${esc(l.followUpNote)}</small>` : ''}</a></li>`;
  return `<div class="reminders${compact ? ' compact' : ''}">${groups.map(([k, label]) => `<div class="rem-col rem-${k}"><h3>${label} <span class="badge">${r[k].length}</span></h3>
    ${r[k].length ? `<ul>${r[k].slice(0, compact ? 5 : 50).map(item).join('')}</ul>${compact && r[k].length > 5 ? `<p class="dim"><a href="#/leads?follow=${k}">${r[k].length - 5} more</a></p>` : ''}` : '<p class="dim">Nothing here.</p>'}</div>`).join('')}</div>`;
}

/** Download one .ics file with every given lead's follow-up. */
export function downloadIcs(leads, name = 'core43-follow-ups.ics') {
  const withDate = leads.filter(l => l.followUpAt);
  if (!withDate.length) { toast('No follow-up dates to add.'); return; }
  download(name, icsFile(withDate, { appUrlFor: leadAppUrl }), 'text/calendar;charset=utf-8');
  toast(`Calendar file with ${withDate.length} follow-up${withDate.length === 1 ? '' : 's'} downloaded. Open it to add to your calendar.`);
}
export const googleUrl = l => googleCalendarUrl(l, leadAppUrl(l));

// ---------- Add / edit a lead ----------
const EDIT_ORDER = ['businessName', 'category', 'area', 'publicPhoneOrContact', 'website', 'email', 'sourceUrl', 'hasWebsite', 'mobileFriendly', 'hasChat',
  'hasBookingOrdering', 'hasLeadForm', 'ratingText', 'lastSiteUpdate', 'score', 'scoreReason'];
const HELP = {
  hasWebsite: 'Use the research wording: "yes", "no", "Facebook only", "yes (dated)".', hasChat: '"yes" or "no".',
  hasBookingOrdering: '"yes", "no", or e.g. "third-party only (DoorDash)".', hasLeadForm: '"yes", "no" or "not sure".',
  ratingText: 'Only as shown publicly, with its source, e.g. "Facebook: 96% recommend (46 reviews)". Never estimate.',
  email: 'A public business email only (from their site or page). No personal emails.',
};

/** Add a lead (lead = null) or edit one. Resolves with the lead, or null when cancelled. */
export async function editLeadDialog(lead = null) {
  const v = lead ? { ...lead } : { businessName: '', categoryId: 'hvac', area: 'Spartanburg', score: '' };
  const field = f => f === 'scoreReason' ? areaField({ label: FIELD_LABELS[f], path: f, value: v[f] || '', rows: 2 })
    : textField({ label: FIELD_LABELS[f], path: f, value: v[f] ?? '', required: f === 'businessName', help: HELP[f] || '', type: f === 'score' ? 'number' : f === 'email' ? 'email' : f.endsWith('Url') || f === 'website' ? 'url' : 'text', inputmode: f === 'score' ? 'numeric' : '' });
  const body = `<div class="fields">${EDIT_ORDER.slice(0, 1).map(field).join('')}
    ${selectField({ label: 'Project category (picks the starter layout and kit)', path: 'categoryId', value: v.categoryId, options: CATEGORIES.map(c => [c.id, c.label]) })}
    ${EDIT_ORDER.slice(1).map(field).join('')}</div>
    <p class="help dim" style="margin-top:12px">Public business information only. Don't add owners' or employees' personal details.</p>`;
  let out = null;
  const ok = await dialog({
    title: lead ? 'Edit lead' : 'Add a lead', body, wide: true,
    buttons: [{ label: 'Cancel', value: false }, {
      label: lead ? 'Save' : 'Add lead', value: true, cls: 'silver', onClick: d => {
        const vals = {};
        d.querySelectorAll('[data-path]').forEach(i => { vals[i.dataset.path] = i.value.trim(); });
        const nm = d.querySelector('[data-path=businessName]');
        if (!vals.businessName) { nm.setAttribute('aria-invalid', 'true'); nm.focus(); return false; }
        out = vals;
      },
    }],
  });
  if (!ok || !out) return null;
  if (!lead) return createLead({ ...out, source: 'manual' });
  const changed = PUBLIC_FIELDS.filter(f => f in out && String(lead[f] ?? '') !== String(out[f] ?? '')).concat(lead.categoryId !== out.categoryId ? ['categoryId'] : []);
  Object.assign(lead, out);
  normalizeLead(lead);
  if (changed.length) logHistory(lead, { type: 'edit', note: 'Edited ' + changed.map(f => FIELD_LABELS[f] || 'project category').join(', ') });
  saveLead(lead);
  return lead;
}

// ---------- Import preview ----------
const show = v => v == null || v === '' ? '(empty)' : String(v);
/** Show what an import would change; apply only on confirm. Resolves with counts, or null. */
export async function importPreviewDialog(plan, { fileName = '', source = 'csv' } = {}) {
  const n = { add: plan.add.length, update: plan.update.filter(u => u.changes.length).length, same: plan.same.length + plan.update.filter(u => !u.changes.length).length, missing: plan.missing.length, skipped: plan.skipped.length, deleted: plan.deleted.length };
  const stat = (k, label) => `<div class="card"><div class="k">${label}</div><div class="v num">${n[k]}</div></div>`;
  const updates = plan.update.filter(u => u.changes.length);
  const body = `<p>${esc(fileName || 'File')}: ${plan.total} row${plan.total === 1 ? '' : 's'}. Nothing changes until you tap Import.</p>
    <div class="cards stats" style="margin:12px 0">${stat('add', 'New')}${stat('update', 'Updated')}${stat('same', 'Unchanged')}${stat('missing', 'Not in this file')}${stat('skipped', 'Skipped')}</div>
    <p class="note">Your status, notes, follow-ups, history and project links are always kept.</p>
    ${updates.length ? `<h3>Updates to public info</h3><p class="help dim">Untick any you don't want (for example, if you fixed the info by hand).</p><ul class="imp-list">${updates.map(u => `<li>
      <label class="check"><input type="checkbox" data-upd="${esc(u.lead.id)}" checked><span><b>${esc(u.lead.businessName)}</b>
      ${u.changes.map(c => `<br><small>${esc(FIELD_LABELS[c.field] || c.field)}: <s>${esc(show(c.from))}</s> → ${esc(show(c.to))}</small>`).join('')}</span></label></li>`).join('')}</ul>` : ''}
    ${n.add ? `<h3>New leads</h3><p class="dim">${plan.add.slice(0, 40).map(f => esc(f.businessName)).join(' · ')}${n.add > 40 ? ` · and ${n.add - 40} more` : ''}</p>` : ''}
    ${n.missing ? `<h3>Not in this file</h3><p class="dim">${plan.missing.slice(0, 30).map(l => esc(l.businessName)).join(' · ')}${n.missing > 30 ? ` · and ${n.missing - 30} more` : ''}</p>
      ${checkField({ label: 'Mark these "Not in latest import"', path: 'markMissing', checked: source === 'research' && plan.missing.every(l => l.source === 'research'), help: 'Tick this when the file is a full, newer list. They are kept, never deleted, and you can filter for them.' })}` : ''}
    ${n.skipped ? `<h3>Skipped rows</h3><ul class="imp-list">${plan.skipped.map(s => `<li><small>Row ${s.line}${s.name ? ` (${esc(s.name)})` : ''}: ${esc(s.reason)}</small></li>`).join('')}</ul>` : ''}
    ${n.deleted ? `<p class="help dim">${n.deleted} row${n.deleted === 1 ? ' matches a lead' : 's match leads'} you deleted, so ${n.deleted === 1 ? 'it was' : 'they were'} not added back. Restore from Leads › Deleted if you want ${n.deleted === 1 ? 'it' : 'them'}.</p>` : ''}
    ${plan.headers.unknown.length ? `<p class="help dim">Extra columns kept with each lead: ${plan.headers.unknown.map(esc).join(', ')}.</p>` : ''}
    <p class="help dim">A backup snapshot is taken first, so you can undo the whole import from Settings › Backups.</p>`;
  let opts = null;
  const anything = n.add || n.update || n.missing || plan.update.some(u => u.lead.inLatestImport === false);
  const ok = await dialog({
    title: 'Import leads', body, wide: true,
    buttons: anything ? [{ label: 'Cancel', value: false }, {
      label: 'Import', value: true, cls: 'silver', onClick: d => {
        const skip = new Set([...d.querySelectorAll('[data-upd]')].filter(c => !c.checked).map(c => c.dataset.upd));
        opts = { skip, markMissing: d.querySelector('[data-path=markMissing]')?.checked ?? false };
      },
    }] : [{ label: 'Close', value: false }],
  });
  if (!ok || !opts) { if (!anything) toast('Everything in that file is already up to date.'); return null; }
  const counts = await applyLeadImport(plan, { ...opts, fileName, source });
  toast(`Import done: ${counts.added} new, ${counts.updated} updated${counts.flagged ? `, ${counts.flagged} marked not in latest import` : ''}.`, { ms: 7000 });
  return counts;
}

// ---------- Start a project from a lead ----------
export async function startProjectDialog(lead) {
  const body = `<div class="fields">${textField({ label: 'Project name', path: 'name', value: lead.businessName, required: true })}
    ${selectField({ label: 'Category (picks the starter layout and style kit)', path: 'category', value: lead.categoryId, options: CATEGORIES.map(c => [c.id, c.label]) })}</div>
    <p class="help dim" style="margin:12px 0">The project starts with the public info from this lead: name, phone, area, links and its gaps (for your pitch). Ratings are not copied into the site.</p>
    ${lead.status === 'new' || lead.status === 'contacted' ? checkField({ label: 'Also mark this lead "Demo sent"', path: 'demo', checked: false, help: 'Leave it off until you actually send the demo.' }) : ''}`;
  let vals = null;
  const ok = await dialog({
    title: 'Start a project from this lead', body,
    buttons: [{ label: 'Cancel', value: false }, {
      label: 'Create project', value: true, cls: 'silver', onClick: d => {
        const name = d.querySelector('[data-path=name]').value.trim();
        if (!name) { d.querySelector('[data-path=name]').setAttribute('aria-invalid', 'true'); return false; }
        vals = { name, category: d.querySelector('[data-path=category]').value, demo: !!d.querySelector('[data-path=demo]')?.checked };
      },
    }],
  });
  if (!ok || !vals) return null;
  const pre = projectPrefill({ ...lead, categoryId: vals.category });
  const p = await createProject({ name: vals.name, category: vals.category, leadId: lead.id });
  const b = p.business;
  Object.assign(b, { name: vals.name, phone: pre.business.phone, email: pre.business.email, website: pre.business.website, serviceArea: pre.business.serviceArea });
  Object.assign(b.address, pre.business.address);
  Object.assign(b.social, Object.fromEntries(Object.entries(pre.business.social).filter(([, v]) => v)));
  p.leadInfo = pre.leadInfo;
  p.notes = [`Started from lead: ${lead.businessName} (${lead.area || 'area not set'}).`, pre.leadInfo.gaps.length && `Gaps: ${pre.leadInfo.gaps.join(', ')}.`,
    lead.scoreReason && `Why: ${lead.scoreReason}`, lead.sourceUrl && `Source: ${lead.sourceUrl}`].filter(Boolean).join('\n');
  saveProject(p);
  lead.projectIds = [...new Set([...(lead.projectIds || []), ...(lead.projectId ? [lead.projectId] : []), p.id])];
  lead.projectId = p.id;   // the newest one; projectIds keeps them all
  logHistory(lead, { type: 'project', note: `Project started: ${vals.name}` });
  if (vals.demo) setStatus(lead, 'demo', 'Set when the project was started');
  saveLead(lead);
  await flush();
  toast('Project created from the lead.');
  go(`/projects/${p.id}/info`);
  return p;
}
