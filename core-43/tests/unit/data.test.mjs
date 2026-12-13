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
