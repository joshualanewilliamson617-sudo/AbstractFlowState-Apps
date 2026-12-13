// Core 43 end-to-end test in a real browser (Chromium via Playwright). All data is clearly SAMPLE data.
// Checks: the full Phase 1 workflow, every screen at desktop/tablet/phone sizes, zero console errors,
// no sideways scrolling, and exports sample client sites to tests/out/ for Lighthouse.
// Usage: npm run e2e   (screenshots go to tests/out/shots/)
import { createRequire } from 'node:module';
import { mkdirSync, writeFileSync } from 'node:fs';
import { serve } from './serve.mjs';
const { chromium } = createRequire(import.meta.url)('playwright');

const OUT = new URL('../out/', import.meta.url).pathname; mkdirSync(OUT + 'shots', { recursive: true });
const srv = await serve(); const base = srv.url + '/core-43/';
const b = await chromium.launch();
let failures = 0; const errs = [];
const check = async (name, fn) => { try { await fn(); console.log('ok  ', name); } catch (e) { failures++; console.log('FAIL', name, '-', e.message.split('\n').slice(0, 6).join(' | ')); } };
const watch = (p) => { p.on('console', m => { if (['error', 'warning'].includes(m.type())) errs.push(`${m.type()}: ${m.text()}`); }); p.on('pageerror', e => errs.push('pageerror: ' + e.message)); };

// Fixture images drawn in the browser (no files needed).
async function fixtures(p) {
  return p.evaluate(async () => {
    const make = async (w, h, draw, type) => { const c = new OffscreenCanvas(w, h); const g = c.getContext('2d'); draw(g, w, h); const bl = await c.convertToBlob({ type, quality: .95 }); return [...new Uint8Array(await bl.arrayBuffer())]; };
    return {
      logo: await make(400, 400, (g) => { g.fillStyle = '#1d6b2f'; g.beginPath(); g.arc(200, 200, 180, 0, 7); g.fill(); g.fillStyle = '#f2c230'; g.fillRect(110, 150, 180, 100); }, 'image/png'),
      photo: await make(2400, 1600, (g, w, h) => { const gr = g.createLinearGradient(0, 0, w, h); gr.addColorStop(0, '#3a7d44'); gr.addColorStop(.5, '#9ccc65'); gr.addColorStop(1, '#5d4037'); g.fillStyle = gr; g.fillRect(0, 0, w, h); }, 'image/jpeg'),
    };
  });
}
const file = (name, bytes, mimeType) => ({ name, mimeType, buffer: Buffer.from(bytes) });
async function upload(p, clickSel, files) { const [fc] = await Promise.all([p.waitForEvent('filechooser'), p.click(clickSel)]); await fc.setFiles(files); }

// ---------- 1. Workflow at desktop size ----------
const ctx = await b.newContext({ viewport: { width: 1440, height: 900 }, acceptDownloads: true });
const p = await ctx.newPage(); watch(p);
await p.goto(base + '#/'); await p.waitForSelector('h1');
const fx = await fixtures(p);
const SAMPLES = [
  { name: 'SAMPLE Upstate Heating & Air', cat: 'hvac', notes: 'SAMPLE Upstate Heating & Air\nPhone: (864) 555-0101\nHours: Mon-Fri 7am-6pm, Sat 8am-noon\nServices:\n- AC repair $89+\n- Furnace tune-up $79\n- New system install\nServing Spartanburg, Boiling Springs, Duncan and Lyman\n24/7 emergency service. Licensed and insured.\nWe are a sample local heating and air company used only to test Core 43 and we answer the phone every time.' },
  { name: 'SAMPLE Fresh Cut Lawn', cat: 'lawn', notes: 'SAMPLE Fresh Cut Lawn\nPhone: (864) 555-0102\nHours: Mon-Sat 8am-6pm\nServices:\n- Weekly mowing $45+\n- Leaf cleanup $120\n- Pressure washing $150+\nServing Spartanburg, Inman and Boiling Springs\nA sample lawn crew used only for testing. We show up on time and leave every yard cleaner than we found it.' },
  { name: 'SAMPLE Smokehouse Kitchen', cat: 'restaurant', notes: 'SAMPLE Smokehouse Kitchen\nPhone: (864) 555-0103\nHours: Tue-Sat 11am-9pm, Sun 11am-3pm\nA sample barbecue restaurant used only to test Core 43, with slow smoked plates and family sides every day.' },
];
for (const s of SAMPLES) {
  await check(`create + intake: ${s.name}`, async () => {
    await p.goto(base + '#/projects'); await p.click('[data-new]');
    await p.fill('dialog [data-path=name]', s.name); await p.selectOption('dialog [data-path=category]', s.cat); await p.click('dialog .silver');
    await p.waitForURL(/\/info$/); await p.waitForSelector('[data-path="business.phone"]');
    await p.fill('[data-path="business.email"]', 'sample@example.com');
    await p.click('[data-paste]'); await p.fill('#pastebox', s.notes); await p.click('dialog .silver');
    await p.waitForSelector('dialog .review-row'); await p.click('dialog .silver'); await p.waitForTimeout(300);
    if (!(await p.inputValue('[data-path="business.phone"]')).includes('555-01')) throw new Error('paste did not fill phone');
    await upload(p, '[data-img-slot="logo"] [data-img-act="pick"]', file('logo.png', fx.logo, 'image/png')); await p.waitForSelector('[data-img-slot="logo"] img');
    await upload(p, '[data-img-slot="hero"] [data-img-act="pick"]', file('photo.jpg', fx.photo, 'image/jpeg')); await p.waitForSelector('[data-img-slot="hero"] [data-img-alt]');
    await p.fill('[data-img-slot="hero"] [data-img-alt]', `Sample photo for ${s.name}`); await p.press('[data-img-slot="hero"] [data-img-alt]', 'Tab');
    await p.click('[data-ai="tagline"]'); await p.waitForSelector('dialog input[name=tl]'); await p.click('dialog .silver'); await p.waitForTimeout(200);
    if (!(await p.inputValue('[data-path="business.tagline"]'))) throw new Error('tagline not set');
    await p.click('[data-go="5"]'); await p.click('[data-ai="faqs"]'); await p.waitForSelector('dialog #rvw'); await p.click('dialog .silver'); await p.waitForTimeout(200);
    await p.click('[data-go="9"]'); await upload(p, '[data-drop]', file('gallery.jpg', fx.photo, 'image/jpeg')); await p.waitForSelector('[data-gid] img');
    await p.fill('[data-galt]', 'Sample gallery photo'); await p.press('[data-galt]', 'Tab');
  });
  await check(`style, sections, export: ${s.name}`, async () => {
    await p.click('[data-tab="style"]'); await p.waitForSelector('.kit-card.on');
    await p.click('[data-tab="sections"]'); await p.waitForSelector('.sec-row');
    await p.click('[data-tab="export"]'); await p.waitForSelector('[data-html]'); await p.waitForTimeout(800);
    const [d] = await Promise.all([p.waitForEvent('download'), p.click('[data-html]')]); await d.saveAs(OUT + `${s.cat}.html`);
    const [j] = await Promise.all([p.waitForEvent('download'), p.click('[data-json]')]); await j.saveAs(OUT + `${s.cat}.project.json`);
  });
}
await check('preview frame renders the site', async () => {
  const f = p.frameLocator('.device iframe'); await f.locator('h1').first().waitFor({ timeout: 5000 });
});
await check('apply kit + undo', async () => {
  await p.click('[data-tab="style"]'); await p.waitForSelector('[data-kit="k-afs"]'); await p.click('[data-kit="k-afs"]');
  await p.waitForSelector('.kit-card.on[data-kit="k-afs"]'); await p.click('.toast .btn:not(.icon)'); await p.waitForTimeout(300);
  if (await p.$('.kit-card.on[data-kit="k-afs"]')) throw new Error('undo did not restore the kit');
});
await check('sections: hide, move, add, remove + undo', async () => {
  await p.click('[data-tab="sections"]'); await p.waitForSelector('.sec-row');
  const n0 = await p.$$eval('.sec-row', x => x.length);
  await p.click('[data-act="down"][data-i="1"]'); await p.uncheck('.sec-row[data-i="3"] [data-vis]');
  await p.click('[data-add]'); await p.click('dialog [data-pick="band"]'); await p.waitForTimeout(200);
  if (await p.$$eval('.sec-row', x => x.length) !== n0 + 1) throw new Error('add failed');
  await p.click('[data-act="del"][data-i="0"]'); await p.click('.toast:last-child .btn:not(.icon)'); await p.waitForTimeout(200);
  if (await p.$$eval('.sec-row', x => x.length) !== n0 + 1) throw new Error('undo remove failed');
});
await check('project import creates a copy', async () => {
  await p.goto(base + '#/projects'); await p.waitForSelector('[data-import]');
  await upload(p, '[data-import]', OUT + 'hvac.project.json'); await p.click('dialog .silver'); await p.waitForURL(/\/projects\/[^/]+$/);
});
await check('project manager: search, duplicate, archive, delete + undo, trash restore', async () => {
  await p.goto(base + '#/projects'); await p.waitForSelector('[data-act="dup"]');
  const count = () => p.$$eval('#plist .card[data-pid]', x => x.length);
  await p.fill('#pq', 'smokehouse'); await p.waitForTimeout(200);
  if (await count() !== 1) throw new Error('search should find exactly the restaurant sample');
  await p.fill('#pq', ''); await p.waitForTimeout(200); const n0 = await count();
  await p.click('[data-act="dup"]'); await p.fill('dialog input', 'SAMPLE Copy Test'); await p.click('dialog .silver');
  await p.waitForSelector('.toast:has-text("Duplicated")'); await p.waitForTimeout(200);
  if (await count() !== n0 + 1) throw new Error('duplicate did not add a project');
  await p.fill('#pq', 'copy test'); await p.waitForTimeout(200);
  await p.click('[data-act="arch"]'); await p.waitForTimeout(300);
  if (await count() !== 0) throw new Error('archived project still in Active');
  await p.click('[data-show="archived"]'); await p.waitForTimeout(200);
  if (await count() !== 1) throw new Error('archived project missing from Archived');
  await p.click('[data-act="arch"]'); await p.click('[data-show="active"]'); await p.waitForTimeout(200);
  await p.click('[data-act="del"]'); await p.waitForSelector('.toast:has-text("moved to trash")');
  if (await count() !== 0) throw new Error('deleted project still listed');
  await p.click('.toast:has-text("moved to trash") .btn:not(.icon)'); await p.waitForTimeout(300);
  if (await count() !== 1) throw new Error('undo delete did not bring it back');
  await p.click('[data-act="del"]'); await p.waitForTimeout(200); await p.click('[data-show="trash"]'); await p.waitForTimeout(200);
  await p.click('[data-act="restore"]'); await p.waitForTimeout(200); await p.click('[data-show="active"]'); await p.waitForTimeout(200);
  if (await count() !== 1) throw new Error('restore from trash failed');
  await p.click('[data-act="del"]'); await p.waitForTimeout(200); await p.click('[data-show="trash"]'); await p.waitForTimeout(200);
  await p.click('[data-act="purge"]'); await p.click('dialog .danger, dialog .silver'); await p.waitForTimeout(300);
  if (await count() !== 0) throw new Error('delete forever failed');
  await p.fill('#pq', ''); await p.click('[data-show="active"]');
});
await check('kit editor: palette from logo, fix contrast', async () => {
  await p.goto(base + '#/kits'); await p.click('[data-new]'); await p.click('dialog [data-kit="k-lawn"]'); await p.waitForURL(/#\/kits\/kit-/);
  await upload(p, '[data-fromimg]', file('logo.png', fx.logo, 'image/png')); await p.waitForSelector('dialog .kit-swatch'); await p.click('dialog .silver');
  await p.waitForSelector('.toast:has-text("Colors applied")');
  // White background + light grey muted text fails AA, so a Fix button must appear and repair it.
  await p.fill('.color-field:has([data-path="palette.bg"]) [data-hex]', '#FFFFFF');
  await p.fill('.color-field:has([data-path="palette.muted"]) [data-hex]', '#BBBBBB'); await p.waitForTimeout(300);
  await p.waitForSelector('[data-fix]'); await p.click('[data-fix]'); await p.waitForTimeout(300);
  const muted = await p.inputValue('.color-field:has([data-path="palette.muted"]) [data-hex]');
  if (muted === '#BBBBBB') throw new Error('Fix did not change the muted color');
});
await check('profile: details, typed + drawn signature, packages', async () => {
  await p.goto(base + '#/profile'); await p.fill('[data-path="name"]', 'SAMPLE Owner');
  await p.goto(base + '#/profile/signature'); await p.waitForSelector('[data-savetyped]'); await p.click('[data-savetyped]'); await p.waitForSelector('[data-saved] img');
  await p.click('[data-st="drawn"]'); const box = await (await p.$('canvas.sigpad')).boundingBox();
  await p.mouse.move(box.x + 20, box.y + 90); await p.mouse.down(); for (let i = 0; i < 25; i++) await p.mouse.move(box.x + 20 + i * 12, box.y + 90 + Math.sin(i / 2) * 30); await p.mouse.up();
  await p.click('[data-savedraw]'); await p.waitForTimeout(200);
  await p.goto(base + '#/profile/packages'); await p.waitForSelector('[data-pk]');
  if ((await p.$$('[data-pk]')).length < 4) throw new Error('research packages missing');
});
await check('review fixes: package reorder, 3 signature styles, Google preview, service status', async () => {
  await p.goto(base + '#/profile/packages'); await p.waitForSelector('[data-pk]');
  const names = () => p.$$eval('[data-pk] h2', x => x.map(h => h.textContent));
  const before = await names(); await p.click('[data-move="down"][data-i="0"]'); await p.waitForTimeout(300);
  const after = await names(); if (after[0] !== before[1] || after[1] !== before[0]) throw new Error('package did not move down');
  await p.reload(); await p.waitForSelector('[data-pk]'); if ((await names())[0] !== before[1]) throw new Error('package order not saved');
  await p.click('[data-move="up"][data-i="1"]'); await p.waitForTimeout(300);
  await p.goto(base + '#/profile/signature'); await p.click('[data-st="typed"]'); await p.waitForSelector('[data-path="font"]');
  if ((await p.$$('[data-path="font"] option')).length !== 3) throw new Error('expected 3 typed signature styles');
  await p.goto(base + '#/projects'); await p.click('.card[data-pid]'); await p.waitForSelector('[data-tab="export"]'); await p.click('[data-tab="export"]'); await p.waitForSelector('#seot');
  if (!(await p.textContent('[data-serp-t]')).trim()) throw new Error('Google preview title empty');
  await p.fill('#seot', 'SAMPLE short'); await p.waitForTimeout(200);
  if (!/short/.test(await p.textContent('[data-count="t"]'))) throw new Error('title meter did not react');
  if ((await p.textContent('[data-serp-t]')) !== 'SAMPLE short') throw new Error('preview did not update');
  await p.fill('#seot', ''); await p.waitForTimeout(200);
  await p.goto(base + '#/settings/services'); await p.waitForSelector('.panel .pill');
  if (!(await p.textContent('main')).includes('Not set up')) throw new Error('service status missing');
  if (!(await p.$('a[href*="SERVICES.md#claude-ai"]'))) throw new Error('setup guide link missing');
});
await check('settings: backup download, snapshot, AI key stays out of backups', async () => {
  await p.goto(base + '#/settings/ai'); await p.fill('#aikey', 'sk-ant-SAMPLE-not-a-real-key-0000000000000'); await p.click('[data-savekey]'); await p.waitForTimeout(300);
  await p.goto(base + '#/settings/backups'); await p.waitForSelector('[data-export]');
  const [d] = await Promise.all([p.waitForEvent('download'), p.click('[data-export]')]); const path = OUT + 'backup.json'; await d.saveAs(path);
  const txt = (await import('node:fs')).readFileSync(path, 'utf8'); if (txt.includes('sk-ant-SAMPLE')) throw new Error('AI key leaked into backup');
  await p.click('[data-snap]'); await p.waitForSelector('[data-restore]');
});
await check('reload keeps data (IndexedDB)', async () => {
  await p.goto(base + '#/projects'); await p.reload(); await p.waitForSelector('.card');
  if ((await p.$$('.card[data-pid]')).length < 4) throw new Error('projects missing after reload');
});

// ---------- 2. Every screen at every size ----------
const pid = await p.$eval('.card[data-pid]', a => a.dataset.pid);
const SCREENS = { home: '#/', projects: '#/projects', info: `#/projects/${pid}/info`, style: `#/projects/${pid}/style`, sections: `#/projects/${pid}/sections`, export: `#/projects/${pid}/export`, kits: '#/kits', kit: '#/kits/k-clean', profile: '#/profile/packages', settings: '#/settings/services' };
const SIZES = [['desktop-1440', 1440, 900], ['tablet-1024-portrait', 1024, 1366], ['tablet-1024-landscape', 1366, 1024], ['tablet-768-portrait', 768, 1024], ['tablet-768-landscape', 1024, 768], ['phone-390', 390, 844]];
for (const [label, w, h] of SIZES) {
  await p.setViewportSize({ width: w, height: h });
  for (const mode of ['dark', 'light']) {
    await p.evaluate(m => { localStorage.setItem('core43-theme', m); document.documentElement.dataset.mode = m; }, mode);
    for (const [name, r] of Object.entries(SCREENS)) {
      if (mode === 'light' && !['home', 'info', 'kit'].includes(name)) continue;
      await check(`${label} ${mode} ${name}`, async () => {
        await p.goto(base + r); await p.waitForSelector('h1'); await p.waitForTimeout(700);
        const ov = await p.evaluate(() => document.documentElement.scrollWidth - innerWidth);
        if (ov > 0) throw new Error(`page scrolls sideways by ${ov}px`);
        const small = await p.evaluate(() => [...document.querySelectorAll('button:not([disabled]), a.btn, .tabs a, .seg button')].filter(e => { const r = e.getBoundingClientRect(); return r.width && r.height && (r.height < 32 || r.width < 32); }).length);
        if (small) throw new Error(`${small} tap targets smaller than 32px`);
        await p.screenshot({ path: `${OUT}shots/${label}-${mode}-${name}.png` });
      });
    }
  }
}
await p.evaluate(() => localStorage.setItem('core43-theme', 'dark'));

console.log(errs.length ? `CONSOLE ERRORS:\n${errs.join('\n')}` : 'Console: 0 errors, 0 warnings');
await b.close(); srv.close();
if (errs.length) failures++;
console.log(failures ? `${failures} FAILED` : 'ALL PASSED');
process.exit(failures ? 1 : 0);
