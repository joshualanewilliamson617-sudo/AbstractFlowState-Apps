// Saving, snapshots, full backup export/import and project files, on a fake IndexedDB.
import { test, beforeEach } from 'node:test';
import assert from 'node:assert/strict';
import { IDBFactory } from 'fake-indexeddb';
import * as db from '../../js/core/db.js';
import { state, flush } from '../../js/core/store.js';
import { loadSettings, loadProfile, createProject, getProject, saveProject, duplicate, listPackages, listKits, getKit, createKit, saveKit, trashProject, listProjects } from '../../js/core/repo.js';
import { snapshot, listSnapshots, restoreSnapshot, exportAll, inspectImport, applyImport } from '../../js/core/backup.js';
import { exportProjectJson, importProjectJson, projectCsvRows, toCsv } from '../../js/export/project-io.js';
import { PACKAGE_DEFAULTS } from '../../js/profile/package-defaults.js';

beforeEach(async () => { db.useFactory(new IDBFactory()); await db.open(); await loadSettings(); await loadProfile(); });

test('projects save, reload and keep every field', async () => {
  const p = await createProject({ name: 'SAMPLE A', category: 'lawn' });
  p.business.phone = '8645550100'; p.services.push({ id: 's', name: 'Mowing', priceCents: 4500 });
  saveProject(p); await flush();
  const raw = await db.get('projects', p.id);
  assert.equal(raw.business.phone, '8645550100'); assert.equal(raw.services[0].priceCents, 4500); assert.ok(raw.rev >= 2);
  assert.equal((await getProject(p.id)).id, p.id);
});

test('packages are seeded once from the research and stay editable', async () => {
  const list = await listPackages();
  assert.deepEqual(list.map(x => x.id), PACKAGE_DEFAULTS.map(x => x.id));
  assert.equal(list.find(x => x.id === 'pkg-never-miss').setupMinCents, 75000);
  await db.del('packages', 'pkg-get-quote');
  assert.equal((await listPackages()).length, PACKAGE_DEFAULTS.length - 1, 'a deleted default is not re-seeded');
});

test('kits: starter kits listed, custom copies saved, starter edits override', async () => {
  const kits = await listKits(); assert.ok(kits.length >= 21);
  const mine = await createKit(await getKit('k-lawn'), 'SAMPLE kit'); assert.equal(mine.builtIn, false);
  const s = await getKit('k-clean'); s.palette.primary = '#123456'; saveKit(s); await flush();
  assert.equal((await getKit('k-clean')).palette.primary, '#123456');
});

test('snapshot and restore bring old data back, and restoring can be undone', async () => {
  const p = await createProject({ name: 'SAMPLE B' });
  const snap = await snapshot('test');
  p.business.name = 'CHANGED'; saveProject(p); await flush();
  await restoreSnapshot(snap.id);
  assert.equal((await db.get('projects', p.id)).business.name, 'SAMPLE B');
  const reasons = (await listSnapshots()).map(s => s.reason); assert.ok(reasons.includes('before restore'));
});

test('AI key never leaves the device in backups or snapshots', async () => {
  state.settings.deviceAiKey = 'sk-ant-SAMPLE-not-a-real-key-000000000000'; await db.kvSet('settings', state.settings);
  const out = await exportAll();
  assert.doesNotMatch(JSON.stringify(out), /sk-ant-SAMPLE/);
  const snap = await snapshot('t'); assert.doesNotMatch(JSON.stringify(await db.get('snapshots', snap.id)), /sk-ant-SAMPLE/);
});

test('full backup round trip (merge and replace) keeps images and this device key', async () => {
  const p = await createProject({ name: 'SAMPLE C' });
  await db.putRaw('assets', { id: 'img1', projectId: p.id, kind: 'photo', blob: new Blob([new Uint8Array([1, 2, 3])], { type: 'image/png' }), width: 1, height: 1 });
  const file = JSON.parse(JSON.stringify(await exportAll()));
  // New device
  db.useFactory(new IDBFactory()); await db.open(); await loadSettings();
  state.settings.deviceAiKey = 'sk-ant-SAMPLE-device-key-00000000000000'; await db.kvSet('settings', state.settings);
  const rep = await inspectImport(file); assert.equal(rep.projects.added, 1); assert.equal(rep.assets.added, 1);
  await applyImport(file, 'merge');
  assert.equal((await db.get('projects', p.id)).business.name, 'SAMPLE C');
  const img = await db.get('assets', 'img1'); assert.deepEqual([...new Uint8Array(await img.blob.arrayBuffer())], [1, 2, 3]);
  assert.equal((await db.kvGet('settings')).deviceAiKey, 'sk-ant-SAMPLE-device-key-00000000000000');
  await applyImport(file, 'replace'); assert.equal((await db.all('projects')).length, 1);
  await assert.rejects(inspectImport({ app: 'other' }), /not a Core 43 backup/);
  await assert.rejects(inspectImport({ app: 'core43', format: 99, stores: {} }), /newer Core 43/);
});

test('duplicate copies images with new ids; trash hides a project', async () => {
  const p = await createProject({ name: 'SAMPLE D' });
  await db.putRaw('assets', { id: 'imgD', projectId: p.id, kind: 'hero', blob: new Blob(['x']) }); p.heroAssetId = 'imgD'; saveProject(p); await flush();
  const c = await duplicate(p, 'SAMPLE D copy');
  assert.notEqual(c.id, p.id); assert.ok(c.heroAssetId && c.heroAssetId !== 'imgD');
  assert.equal((await db.get('assets', c.heroAssetId)).projectId, c.id);
  await trashProject(p); assert.ok(!(await listProjects()).some(x => x.id === p.id));
});

test('project file export/import makes an independent new project', async () => {
  const p = await createProject({ name: 'SAMPLE E', category: 'restaurant' });
  await db.putRaw('assets', { id: 'logoE', projectId: p.id, kind: 'logo', blob: new Blob(['logo'], { type: 'image/png' }) }); p.logoAssetId = 'logoE';
  p.kitId = (await createKit(await getKit('k-resto-warm'), 'SAMPLE E kit')).id; saveProject(p); await flush();
  const json = JSON.parse(JSON.stringify(await exportProjectJson(p)));
  assert.ok(json.kit, 'custom kit travels with the project');
  const q = await importProjectJson(json);
  assert.notEqual(q.id, p.id); assert.ok(q.logoAssetId && q.logoAssetId !== 'logoE');
  assert.equal(await (await db.get('assets', q.logoAssetId)).blob.text(), 'logo');
  assert.equal(q.kitId, p.kitId);
});

test('CSV export is spreadsheet-safe', () => {
  assert.equal(toCsv([['a', 'b,c', 'say "hi"', '=SUM(A1)']]), 'a,"b,c","say ""hi""","\'=SUM(A1)"');
  const rows = projectCsvRows({ category: 'hvac', business: { name: 'S', address: {}, proof: {}, hours: [], serviceArea: [], faqs: [], testimonials: [], team: [], social: {}, needs: {} }, services: [], menu: [] });
  assert.deepEqual(rows[1], ['Business name', 'S']);
});

test('archiving from the list then editing the open project keeps it archived (one shared copy)', async () => {
  const { setArchived } = await import('../../js/core/repo.js');
  const made = await createProject({ name: 'SAMPLE Archive', category: 'lawn' });
  const fromList = (await listProjects({ includeArchived: true })).find(p => p.id === made.id);
  await setArchived(fromList, true);
  const open = await getProject(made.id);
  assert.equal(open, fromList, 'list and editor share one object');
  open.business.phone = '8645550199'; saveProject(open); await flush();
  assert.equal((await db.get('projects', made.id)).archived, true);
});

test('purging a project keeps photos a snapshot still needs, and cleans them up later', async () => {
  const { purgeProject } = await import('../../js/core/repo.js');
  const { gcAssets } = await import('../../js/core/assets.js');
  const old = new Date(Date.now() - 3 * 86400e3).toISOString();
  const p = await createProject({ name: 'SAMPLE Photos', category: 'lawn' });
  await db.putRaw('assets', { id: 'img-used', projectId: p.id, blob: null, createdAt: old });
  await db.putRaw('assets', { id: 'img-removed', projectId: p.id, blob: null, createdAt: old });
  p.heroAssetId = 'img-used'; saveProject(p); await flush();
  assert.equal(await gcAssets(), 1, 'an image no longer used is removed');
  assert.ok(await db.get('assets', 'img-used'));
  const snap = await snapshot('test');
  await purgeProject(p);
  assert.ok(await db.get('assets', 'img-used'), 'kept for the snapshot');
  await restoreSnapshot(snap.id);
  assert.ok(await db.get('projects', p.id)); assert.ok(await db.get('assets', 'img-used'), 'restore brings the project back with its photo');
});

test('backup import cleans every record (no code can ride along)', async () => {
  const evil = { app: 'core43', format: 1, exportedAt: new Date().toISOString(), stores: {
    kv: [{ key: 'secrets', value: 'x' }, { key: 'weird', value: 1 }],
    kits: [{ id: 'kit-evil', name: 'E', palette: { primary: '#000', bg: '#fff', text: '#000' }, fonts: { heading: 'x";}</style><script>', body: 'Inter' }, headingWeight: '1;}' }],
    projects: [{ id: 'p-evil', name: 'SAMPLE E', business: { name: 'SAMPLE E' }, site: { customCss: '</style><script>', formsEndpoint: 'https://evil.example' }, pages: [] }],
    assets: [{ id: 'a-evil', dataUrl: 'data:text/html;base64,PHNjcmlwdD4=' }],
    packages: [], snapshots: [] } };
  await applyImport(evil, 'merge');
  const k = await db.get('kits', 'kit-evil'); assert.equal(k.fonts.heading, 'Inter'); assert.equal(k.headingWeight, 700);
  const p = await db.get('projects', 'p-evil'); assert.ok(!/<\/style|<script/i.test(p.site.customCss)); assert.equal(p.site.customCssReview, true); assert.equal(p.site.formsEndpoint, undefined);
  assert.equal(await db.get('assets', 'a-evil'), undefined);
  assert.ok(!(await db.kvGet('weird'))); assert.ok(!(await db.kvGet('secrets')));
});

// ---------- Phase 2: leads storage ----------
import { readFileSync as _rf } from 'node:fs';
import { listLeads, getLead, saveLead, applyLeadImport, createLead, deleteLead, clearLeadCache } from '../../js/leads/leads-repo.js';
import { planImport, setStatus } from '../../js/leads/lead-model.js';
const LEADS_CSV = _rf(new URL('../../data/spartanburg-leads.csv', import.meta.url), 'utf8');

test('lead import saves 90 leads; re-import keeps status, notes and follow-ups', async () => {
  clearLeadCache();
  const c = await applyLeadImport(planImport(LEADS_CSV, []), { source: 'research', fileName: 'research' });
  assert.equal(c.added, 90);
  let leads = await listLeads(); assert.equal(leads.length, 90);
  const l = leads.find(x => x.businessName === 'E.M. Auto');
  setStatus(l, 'meeting'); l.notes = 'SAMPLE note'; l.followUpAt = '2026-12-20'; saveLead(l); await flush();
  clearLeadCache();
  const changed = LEADS_CSV.replace('(864) 384-4188', '(864) 555-0142');
  const c2 = await applyLeadImport(planImport(changed, await listLeads()), { source: 'research' });
  assert.equal(c2.added, 0); assert.equal(c2.updated, 1);
  const again = await getLead(l.id);
  assert.equal(again.publicPhoneOrContact, '(864) 555-0142');
  assert.equal(again.status, 'meeting'); assert.equal(again.notes, 'SAMPLE note'); assert.equal(again.followUpAt, '2026-12-20');
  assert.ok(again.history.some(h => h.type === 'import' && /Public phone/.test(h.note)));
  assert.ok((await listSnapshots()).some(s => s.reason === 'before lead import'), 'snapshot taken before import');
});

test('leads are in backups, cleaned on import, and an older backup without leads does not wipe them', async () => {
  clearLeadCache();
  const l = await createLead({ businessName: 'SAMPLE Backup Lead', area: 'Inman' });
  const dump = await exportAll();
  assert.equal(dump.stores.leads.length, 1);
  // Crafted values are cleaned: bad status, script in a field, bad id on project link.
  dump.stores.leads[0].status = 'hacked'; dump.stores.leads[0].projectId = '"><script>'; dump.stores.leads[0].evil = 'x';
  dump.stores.leads[0].updatedAt = '2099-01-01T00:00:00.000Z';
  await applyImport(dump, 'merge'); clearLeadCache();
  const back = await getLead(l.id);
  assert.equal(back.status, 'new'); assert.equal(back.projectId, null); assert.ok(!('evil' in back));
  const old = await exportAll(); delete old.stores.leads;
  await applyImport(old, 'replace'); clearLeadCache();
  assert.equal((await listLeads()).length, 1, 'replace with a pre-leads backup keeps leads');
  await deleteLead(await getLead(l.id)); assert.equal((await listLeads()).length, 0); assert.equal((await listLeads({ includeDeleted: true })).length, 1);
});
