// Settings: look and saving, backups (snapshots, export, import), AI assist key, and the outside
// services Core 43 will connect to, each with its monthly cost and the free option first.
import { hostAiReady } from '../core/host.js';
import { mount, setActive, setTheme } from '../ui/shell.js';
import { $, $$, bind, toast, confirmDlg, dialog, pickFiles, selectField, switchField } from '../ui/dom.js';
import { icon } from '../ui/icons.js';
import { esc, fmtDate, ago, bytes, download, now } from '../core/util.js';
import { state, saveNow } from '../core/store.js';
import { saveSettings } from '../core/repo.js';
import * as db from '../core/db.js';
import { snapshot, listSnapshots, restoreSnapshot, exportAll, inspectImport, applyImport } from '../core/backup.js';
import { ask } from '../ai/ai.js';
import { busy } from '../core/store.js';

const TABS = [['app', 'App', 'gear'], ['backups', 'Backups', 'archive'], ['ai', 'AI assist', 'spark'], ['services', 'Services & costs', 'cloud']];

/** Outside services, in the order Core 43 will connect them. Free option always listed first. */
// Step-by-step setup and costs for every service (public file in the repo).
export const SERVICES_DOC = 'https://github.com/joshualanewilliamson617-sudo/AbstractFlowState-Apps/blob/main/core-43/SERVICES.md';
export const SERVICES = [
  { name: 'Hosting for client sites', doc: 'hosting-for-client-sites', phase: 7, free: 'Cloudflare Pages: free (unlimited sites, 500 builds/month). GitHub Pages and Netlify free also work.', paid: 'Only if a client needs more: Netlify Pro $19/mo. Not expected.', secret: 'CLOUDFLARE_API_TOKEN (Pages Edit only) + CLOUDFLARE_ACCOUNT_ID, stored on the Core 43 server' },
  { name: 'Core 43 server (logins, forms, chat, billing)', doc: 'core-43-server-logins-forms-chat-billing', phase: 6, free: 'Cloudflare Workers + D1 database + R2 files: free tier.', paid: 'Workers Paid $5/mo, recommended once paying clients go live.', secret: 'Several server secrets, listed in .env.example. None ever go in the browser.' },
  { name: 'Lead forms to email', doc: 'lead-forms-to-email', phase: 8, free: 'Core 43 server + Resend free: 3,000 emails/month, 100/day. Until then, forms open the visitor\'s email app (no service needed).', paid: 'Resend Pro $20/mo for sending from clients\' own domains.', secret: 'RESEND_API_KEY' },
  { name: 'Text messages (opt-in only)', doc: 'text-messages-opt-in-only', phase: 8, free: 'No free option for business texting in the US.', paid: 'Twilio: about $1.15/mo per number + about $0.0083 per text + carrier fees + one-time A2P registration ($4.50 brand, $15 vetting) and $1.50–$10/mo per campaign, per client.', secret: 'TWILIO_ACCOUNT_SID, TWILIO_AUTH_TOKEN' },
  { name: 'Card payments', doc: 'card-payments', phase: 9, free: 'Stripe has no monthly fee.', paid: '2.9% + 30¢ per card payment; subscriptions add 0.7% (Stripe Billing).', secret: 'STRIPE_SECRET_KEY, STRIPE_WEBHOOK_SECRET' },
  { name: 'AI (Claude)', doc: 'claude-ai', phase: 1, free: 'Everything works with no key: built-in templates.', paid: 'Pay per use. Opus 5.5 (best writing) $4 / $20 per million tokens in/out; Haiku 5.5 (chat widget) $0.10 / $0.50. A tagline or FAQ set costs about 1–3¢ on Opus.', secret: 'Now: your key on this device (AI assist tab). From Phase 6: ANTHROPIC_API_KEY on the server only.' },
  { name: 'Business email for clients', doc: 'business-email-for-clients', phase: 7, free: 'Zoho Mail Forever Free: up to 5 users, 1 domain (web and app only).', paid: 'Google Workspace from about $7 per user per month.', secret: 'None in Core 43. The client owns the mailbox.' },
  { name: 'Domains', doc: 'domains', phase: 7, free: 'No free option for a real .com.', paid: 'About $10–$20 a year (Cloudflare Registrar sells at cost).', secret: 'None.' },
  { name: 'Spam protection on forms', doc: 'spam-protection-on-forms', phase: 6, free: 'Cloudflare Turnstile: free. Plus a hidden honeypot field and rate limits.', paid: '—', secret: 'TURNSTILE_SECRET_KEY' },
  { name: 'Visit tracking', doc: 'visit-tracking', phase: 11, free: 'Cloudflare Web Analytics: free, no cookies.', paid: '—', secret: 'None (a public site token).' },
];

export async function settingsView({ tab = 'app' }, { dir }) {
  const t = TABS.find(x => x[0] === tab) ? tab : 'app';
  setActive('/settings', 'Settings');
  const v = mount(`
    <div class="page-head layer"><div><p class="label slash">Core 43</p><h1>Settings</h1></div></div>
    <nav class="tabs layer" aria-label="Settings sections">${TABS.map(([id, label, ic]) => `<a href="#/settings/${id}"${id === t ? ' aria-current="page"' : ''}>${icon(ic)}${label}</a>`).join('')}</nav>
    <div class="layer" data-body></div>`, { dir });
  await ({ app, backups, ai, services })[t]($('[data-body]', v));
}

// ---------- App ----------
async function app(body) {
  const s = state.settings;
  const est = await db.usage();
  body.innerHTML = `<div class="grid">
    <section class="panel s6"><span class="br"></span><h2>Look</h2>
      <div class="seg" role="group" aria-label="Theme">${[['dark', 'Dark', 'moon'], ['light', 'Light', 'sun'], ['system', 'Match device', 'desktop']].map(([k, l, ic]) => `<button type="button" data-theme="${k}" aria-pressed="${s.theme === k}">${icon(ic)}${l}</button>`).join('')}</div>
      <p class="help dim" style="margin-top:10px">Look: Chrome Blueprint (black, white and brushed silver).</p></section>
    <section class="panel s6"><span class="br"></span><h2>Saving</h2><div class="stack" data-form>
      ${switchField({ label: 'Autosave (saves about half a second after you stop typing)', path: 'autosave', checked: s.autosave })}
      ${switchField({ label: 'Add "Built by AbstractFlowState" credit to new client sites', path: 'creditLinkDefault', checked: s.creditLinkDefault })}
      <p class="help dim">With autosave off, a Save button appears in the top bar.</p></div></section>
    <section class="panel s12"><span class="br"></span><h2>Storage on this device</h2>
      <p>${est ? `Using ${bytes(est.usage || 0)} of about ${bytes(est.quota || 0)} available.` : 'Storage size is not available in this browser.'}</p>
      <p class="help dim" data-persist></p></section></div>`;
  $$('[data-theme]', body).forEach(b => b.addEventListener('click', () => { setTheme(b.dataset.theme); $$('[data-theme]', body).forEach(x => x.setAttribute('aria-pressed', String(x === b))); }));
  bind($('[data-form]', body), s, () => { saveSettings(); if (s.autosave) saveNow(); });
  const persisted = await navigator.storage?.persisted?.().catch(() => false);
  $('[data-persist]', body).textContent = persisted ? 'This browser has agreed to keep Core 43\'s data even when space runs low.' : 'The browser may clear data if the device runs very low on space. Keep regular backups (Backups tab).';
}

// ---------- Backups ----------
async function backups(body) {
  const s = state.settings;
  const paint = async () => {
    const snaps = await listSnapshots();
    body.innerHTML = `<div class="grid">
      <section class="panel s6"><span class="br"></span><h2>Full backup file</h2>
        <p class="dim" style="margin-top:0">Everything (projects, photos, kits, packages, profile, settings) in one file. Your AI key is never included. Keep a copy in Google Drive or email it to yourself.</p>
        <div class="row"><button class="btn silver" type="button" data-export>${icon('download')}Download backup</button><button class="btn" type="button" data-import>${icon('upload')}Restore from file</button></div>
        <p class="help dim">${s.lastExportAt ? `Last downloaded ${ago(s.lastExportAt)}.` : 'No backup downloaded yet.'}</p></section>
      <section class="panel s6"><span class="br"></span><h2>Automatic snapshots</h2><div class="fields" data-form>
        ${selectField({ label: 'Take a snapshot', path: 'backupFrequency', value: s.backupFrequency, options: [['change', 'After changes (every 5 min at most)'], ['hourly', 'Every hour'], ['daily', 'Every day'], ['weekly', 'Every week'], ['off', 'Never']] })}
        ${selectField({ label: 'Keep', path: 'snapshotsKept', value: s.snapshotsKept, options: [[10, '10 snapshots'], [20, '20 snapshots'], [50, '50 snapshots']] })}</div>
        <p class="help dim">Snapshots stay on this device. Photos are shared between snapshots, so they use little space.</p>
        <button class="btn" type="button" data-snap>${icon('archive')}Take a snapshot now</button></section>
      <section class="panel s12"><span class="br"></span><h2>Snapshots (${snaps.length})</h2>
        ${snaps.length ? `<div class="table-wrap"><table class="t"><thead><tr><th scope="col">When</th><th scope="col">Why</th><th scope="col">Contents</th><th scope="col"><span class="sr-only">Actions</span></th></tr></thead><tbody>
        ${snaps.map(x => `<tr><td>${esc(fmtDate(x.at, { month: 'short', day: 'numeric', year: 'numeric', hour: 'numeric', minute: '2-digit' }))}<br><span class="label">${esc(ago(x.at))}</span></td><td>${esc(x.reason)}</td>
          <td>${x.counts.projects} projects · ${x.counts.kits} kits · ${x.counts.packages} packages</td><td><button class="btn sm" type="button" data-restore="${x.id}">${icon('restore')}Restore</button></td></tr>`).join('')}</tbody></table></div>`
        : '<p class="dim">No snapshots yet. The first one is taken a few seconds after the app opens.</p>'}</section></div>`;
    bind($('[data-form]', body), s, (path, val) => { if (path === 'snapshotsKept') s.snapshotsKept = Number(val); saveSettings(); });
  };
  await paint();
  body.addEventListener('click', async (e) => {
    if (e.target.closest('[data-export]')) {
      await saveNow();
      const data = await busy(exportAll());
      download(`core43-backup-${now().slice(0, 10)}.json`, JSON.stringify(data), 'application/json');
      s.lastExportAt = now(); saveSettings(); toast('Backup downloaded'); paint();
    }
    if (e.target.closest('[data-snap]')) { await saveNow(); await busy(snapshot('manual')); toast('Snapshot taken'); paint(); }
    const r = e.target.closest('[data-restore]');
    if (r && await confirmDlg('Restore snapshot', 'Put projects, kits, packages, profile and settings back to this snapshot? A snapshot of how things are right now is taken first, so you can undo this.', 'Restore')) {
      await saveNow(); await busy(restoreSnapshot(r.dataset.restore)); toast('Snapshot restored. Reloading…'); setTimeout(() => location.reload(), 900);
    }
    if (e.target.closest('[data-import]')) importBackup();
  });
}

async function importBackup() {
  const [f] = await pickFiles({ accept: '.json,application/json' }); if (!f) return;
  let json, rep;
  try { json = JSON.parse(await f.text()); rep = await inspectImport(json); }
  catch (e) { toast(e instanceof SyntaxError ? 'That file could not be read as JSON.' : e.message); return; }
  const rows = Object.entries(rep).map(([k, x]) => `<tr><td>${esc(k)}</td><td class="numcell">${x.total}</td><td class="numcell">${x.added}</td><td class="numcell">${x.newer}</td></tr>`).join('');
  const mode = await dialog({ title: 'Restore from backup', wide: true,
    body: `<p>Backup from ${esc(fmtDate(json.exportedAt))}.</p><div class="table-wrap"><table class="t"><thead><tr><th scope="col">Type</th><th scope="col" class="numcell">In file</th><th scope="col" class="numcell">New here</th><th scope="col" class="numcell">Newer in file</th></tr></thead><tbody>${rows}</tbody></table></div>
      <p class="help dim" style="margin-top:12px"><b>Merge</b> adds what's new and updates records that are newer in the file. <b>Replace</b> makes this device match the file exactly. A snapshot is taken first either way.</p>`,
    buttons: [{ label: 'Cancel', value: null }, { label: 'Replace everything', value: 'replace', cls: 'danger' }, { label: 'Merge', value: 'merge', cls: 'silver' }] });
  if (!mode) return;
  if (mode === 'replace' && !(await confirmDlg('Replace everything?', 'Everything on this device will be replaced by the backup. (A snapshot is taken first.)', 'Replace', true))) return;
  await saveNow();
  const n = await busy(applyImport(json, mode));
  toast(`Restored ${n} records. Reloading…`); setTimeout(() => location.reload(), 900);
}

// ---------- AI ----------
async function ai(body) {
  const s = state.settings;
  const host = hostAiReady();
  body.innerHTML = `${host ? `<p class="note" style="margin-bottom:14px">${icon('spark')} You're using Core 43 on claude.ai, so the AI buttons ask Claude directly. No key needed. Your first AI request asks you to allow it. A key saved below is used instead, if you add one.</p>` : ''}<div class="grid">
    <section class="panel s7"><span class="br"></span><h2>Claude API key (this device only)</h2>
      <div class="note warn">Your key is saved only in this browser on this device. It is never put into a client website, a backup file or an export. Anyone who can use this device and browser could use it, so only add it on your own devices. From Phase 6 the key moves to the Core 43 server and this field is no longer needed.</div>
      <div class="field" style="margin-top:14px"><label for="aikey">API key</label>
        <div class="row" style="flex-wrap:nowrap"><input class="input" id="aikey" type="password" autocomplete="off" spellcheck="false" placeholder="${s.deviceAiKey ? 'Key saved (hidden)' : 'Paste your key here'}" style="flex:1;font-family:var(--mono)">
        <button class="btn icon" type="button" data-reveal aria-label="Hold to show the key">${icon('eye')}</button></div>
        <p class="help">Get one at console.anthropic.com → API keys. Set a monthly spend limit there too.</p></div>
      <div class="row"><button class="btn silver" type="button" data-savekey>${icon('key')}Save key</button><button class="btn" type="button" data-test${s.deviceAiKey ? '' : ' disabled'}>${icon('spark')}Test key</button>
        <button class="btn danger" type="button" data-forget${s.deviceAiKey ? '' : ' disabled'}>${icon('trash')}Remove key</button></div>
      <p class="label" data-status style="margin-top:12px">${s.deviceAiKey ? `Key saved · ends in …${esc(s.deviceAiKey.slice(-4))}` : 'No key saved: AI buttons use the built-in templates.'}</p></section>
    <section class="panel s5"><span class="br"></span><h2>Model</h2><div class="stack" data-form>
      ${selectField({ label: 'AI assist', path: 'aiRoute', value: s.aiRoute, options: [['device', host ? 'On (Claude on claude.ai, or your key)' : 'On (uses the key on this device)'], ['off', 'Off (templates only)']] })}
      ${selectField({ label: 'Model', path: 'aiModel', value: s.aiModel, options: [['claude-opus-5-5', 'Claude Opus 5.5 (best writing, default)'], ['claude-sonnet-5-5', 'Claude Sonnet 5.5 (faster, cheaper)'], ['claude-haiku-5-5', 'Claude Haiku 5.5 (cheapest)']] })}
      ${selectField({ label: 'Effort', path: 'aiEffort', value: s.aiEffort, options: [['low', 'Low (fastest)'], ['medium', 'Medium (default)'], ['high', 'High (most careful)']] })}
      <p class="help dim">Every AI result opens in a review box first. Nothing is saved until you accept it.</p></div></section></div>`;
  const key = $('#aikey', body), status = $('[data-status]', body);
  bind($('[data-form]', body), s, () => saveSettings());
  // Hold to reveal: shows the typed (unsaved) key only while pressed.
  const rv = $('[data-reveal]', body);
  const show = on => { key.type = on ? 'text' : 'password'; };
  rv.addEventListener('pointerdown', () => show(true)); ['pointerup', 'pointerleave', 'pointercancel', 'blur'].forEach(ev => rv.addEventListener(ev, () => show(false)));
  rv.addEventListener('keydown', e => { if (e.key === ' ' || e.key === 'Enter') show(true); }); rv.addEventListener('keyup', () => show(false));
  $('[data-savekey]', body).addEventListener('click', async () => {
    const k = key.value.trim();
    if (!k) return toast('Paste a key first.');
    if (!/^sk-ant-[\w-]{20,}$/.test(k)) { if (!(await confirmDlg('Unusual key', 'That doesn\'t look like a Claude API key (they start with "sk-ant-"). Save it anyway?', 'Save anyway'))) return; }
    s.deviceAiKey = k; s.aiLastTest = null; if (s.aiRoute === 'off') s.aiRoute = 'device'; saveSettings(); await saveNow();
    key.value = ''; toast('Key saved on this device'); ai(body);
  });
  $('[data-forget]', body).addEventListener('click', async () => {
    if (!(await confirmDlg('Remove key', 'Remove the API key from this device? AI buttons will use templates.', 'Remove', true))) return;
    s.deviceAiKey = ''; s.aiLastTest = null; saveSettings(); await saveNow(); toast('Key removed'); ai(body);
  });
  $('[data-test]', body).addEventListener('click', async (e) => {
    e.currentTarget.disabled = true; status.textContent = 'Testing…';
    try { const r = await busy(ask({ system: 'Reply with exactly: OK', prompt: 'Say OK.', maxTokens: 300 })); status.textContent = `Key works (${s.aiModel}): ${r.slice(0, 40)}`; s.aiLastTest = { ok: true, at: new Date().toISOString() }; }
    catch (err) { status.textContent = 'Test failed: ' + (err?.status === 401 ? 'the key was not accepted.' : err.message); s.aiLastTest = { ok: false, at: new Date().toISOString() }; }
    finally { $('[data-test]', body).disabled = false; saveSettings(); }
  });
}

// ---------- Services ----------
/** Not set up / Connected / Error, from what this device knows. The server-side services connect from Phase 6 on. */
function serviceStatus(x) {
  const s = state.settings;
  if (x.doc === 'claude-ai') {
    if (!s.deviceAiKey) return hostAiReady() ? { label: 'Connected', cls: ' on', detail: 'Using Claude on claude.ai. No key needed.' } : { label: 'Not set up', cls: '', detail: 'Optional. AI buttons use the built-in templates.' };
    if (s.aiLastTest && s.aiLastTest.ok === false) return { label: 'Error', cls: ' warn', detail: `The last key test failed (${fmtDate(s.aiLastTest.at)}). Open AI assist and test again.` };
    return { label: 'Connected', cls: ' on', detail: s.aiLastTest?.ok ? `Key saved on this device. Last test passed ${fmtDate(s.aiLastTest.at)}.` : 'Key saved on this device. Not tested yet.' };
  }
  return { label: 'Not set up', cls: '', detail: `Connects in Phase ${x.phase}. Nothing to do yet.` };
}
async function services(body) {
  body.innerHTML = `<p class="dim">Core 43 works today with no outside services. These connect in later phases. You'll get step-by-step setup instructions for each, and secret keys always go on the Core 43 server, never in this app or in chat.</p>
    <div class="stack">${SERVICES.map(x => { const st = serviceStatus(x); return `<section class="panel"><span class="br"></span><header><h2>${esc(x.name)}</h2><div class="actions"><span class="pill${st.cls}">${esc(st.label)}</span></div></header>
      <dl class="kv"><dt>Status</dt><dd>${esc(st.detail)}</dd><dt>Free option</dt><dd>${esc(x.free)}</dd><dt>If paid</dt><dd>${esc(x.paid)}</dd><dt>Secret</dt><dd>${esc(x.secret)}</dd></dl>
      <p style="margin:12px 0 0"><a class="btn sm" href="${SERVICES_DOC}#${x.doc}" target="_blank" rel="noopener">${icon('file')}Setup guide and costs</a></p></section>`; }).join('')}</div>
    <p class="help dim" style="margin-top:14px">Prices checked December 2026 from each provider's pricing page (sources in PLAN.md). They can change.</p>`;
}
