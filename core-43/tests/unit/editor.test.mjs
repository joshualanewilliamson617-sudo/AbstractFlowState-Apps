// Phase 3 editor logic: undo/redo history, new blocks, section styles, multi-page links, ZIP files.
import test from 'node:test';
import assert from 'node:assert/strict';
import { createHistory } from '../../js/editor/history.js';
import { newProject } from '../../js/core/models.js';

const sleep = ms => new Promise(r => setTimeout(r, ms));

test('history: undo and redo restore the project, typing is grouped', async () => {
  const p = newProject({ name: 'SAMPLE H', category: 'hvac' });
  let applied = 0;
  const h = createHistory(p, { onApply: () => applied++, wait: 10 });
  assert.equal(h.canUndo, false);
  p.business.tagline = 'A'; h.note(); p.business.tagline = 'AB'; h.note();
  await sleep(25);
  p.business.phone = '8645550123'; h.note(); await sleep(25);
  assert.equal(h.undo(), true); assert.equal(p.business.phone, ''); assert.equal(p.business.tagline, 'AB');
  assert.equal(h.undo(), true); assert.equal(p.business.tagline, '');
  assert.equal(h.undo(), false);
  assert.equal(h.redo(), true); assert.equal(p.business.tagline, 'AB');
  assert.equal(h.redo(), true); assert.equal(p.business.phone, '8645550123');
  assert.equal(h.redo(), false); assert.equal(applied, 4);
  // A new change after undo clears redo.
  h.undo(); p.business.name = 'SAMPLE H2'; h.note(); await sleep(25);
  assert.equal(h.canRedo, false);
  h.destroy();
});

test('history: undo while a change is still pending commits it first', async () => {
  const p = newProject({ name: 'SAMPLE P' });
  const h = createHistory(p, { wait: 1000 });
  p.business.tagline = 'pending'; h.note();
  assert.equal(h.canUndo, true);
  h.undo(); assert.equal(p.business.tagline, '');
  h.redo(); assert.equal(p.business.tagline, 'pending');
  h.destroy();
});

import { applyInlineEdit, pageForLink } from '../../js/editor/inline.js';
test('inline edit: only declared text fields of real sections change', () => {
  const p = newProject({ name: 'SAMPLE I', category: 'hvac' });
  const hero = p.pages[0].sections.find(s => s.type === 'hero');
  assert.equal(applyInlineEdit(p, `${hero.id}:title`, '  Cool homes, fast  '), true);
  assert.equal(hero.data.title, 'Cool homes, fast');
  assert.equal(applyInlineEdit(p, `${hero.id}:title`, 'Cool homes, fast'), false);
  assert.equal(applyInlineEdit(p, `${hero.id}:onclick`, 'x'), false);
  assert.equal(applyInlineEdit(p, `${hero.id}:__proto__`, 'x'), false);
  assert.equal(applyInlineEdit(p, `nope:title`, 'x'), false);
  assert.equal(applyInlineEdit(p, `${hero.id}:title`, ''), true);
  assert.equal('title' in hero.data, false);
});
test('page links resolve to pages of the project', () => {
  const p = newProject({ name: 'SAMPLE L' });
  p.pages.push({ id: 'pg2', name: 'About', slug: 'about', inNav: true, seo: {}, sections: [] });
  assert.equal(pageForLink(p, 'about.html').id, 'pg2');
  assert.equal(pageForLink(p, 'index.html#contact'), p.pages[0]);
  assert.equal(pageForLink(p, 'https://x.com/about.html'), null);
  assert.equal(pageForLink(p, 'missing.html'), null);
});

import { makeZip, crc32 } from '../../js/export/zip.js';
import { siteHealth } from '../../js/export/health.js';
import { sitemapXml, robotsTxt, notFoundPage } from '../../js/render/build.js';
import { renderSite } from '../../js/render/site.js';
import { fixSlugs } from '../../js/core/models.js';
import { BLOCKS as B2, siteLink, videoEmbed } from '../../js/templates/blocks.js';
import { writeFileSync, mkdtempSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

test('crc32 matches the standard check value', () => assert.equal(crc32(new TextEncoder().encode('123456789')), 0xcbf43926));
test('zip opens with a real unzip tool and keeps every file', () => {
  const z = makeZip([{ name: 'index.html', data: '<p>hi</p>' }, { name: 'images/a.png', data: new Uint8Array([1, 2, 3, 250]) }]);
  const dir = mkdtempSync(join(tmpdir(), 'c43z-')); const f = join(dir, 's.zip'); writeFileSync(f, z);
  let listing = '';
  try { listing = execFileSync('unzip', ['-t', f]).toString(); } catch (e) { listing = execFileSync('python3', ['-c', `import zipfile,sys;z=zipfile.ZipFile(sys.argv[1]);print(z.testzip() or 'No errors', z.namelist())`, f]).toString(); }
  assert.match(listing, /No errors/);
  assert.throws(() => makeZip([{ name: '../evil', data: 'x' }]));
  assert.throws(() => makeZip([{ name: 'a.html', data: 'x' }, { name: 'a.html', data: 'y' }]));
});
test('sitemap lists indexable pages only; robots points at it', () => {
  const p = newProject({ name: 'SAMPLE S' });
  p.pages.push({ id: 'b', name: 'About', slug: 'about', seo: {}, sections: [] }, { id: 'c', name: 'Thanks', slug: 'thanks', noindex: true, seo: {}, sections: [] });
  const x = sitemapXml(p, 'https://ex.com', '2026-12-14');
  assert.match(x, /<loc>https:\/\/ex.com\/<\/loc>/); assert.match(x, /about\.html/); assert.doesNotMatch(x, /thanks/);
  assert.match(robotsTxt('https://ex.com'), /Sitemap: https:\/\/ex.com\/sitemap.xml/);
});
const KIT = { id: 'k', name: 'K', fonts: { heading: 'Inter', body: 'Inter' }, palette: { primary: '#1d4ed8', secondary: '#0f172a', accent: '#f59e0b', base: '#ffffff', surface: '#f1f5f9', text: '#0f172a' }, radius: 8, shadow: 'soft' };
test('multi-page render: page menu, links to sections on other pages, 404 is noindex', () => {
  const p = newProject({ name: 'SAMPLE M', category: 'hvac' });
  p.business.name = 'SAMPLE M'; p.business.phone = '8645550100';
  const home = p.pages[0];
  const contact = home.sections.find(s => s.type === 'contact');
  home.sections = home.sections.filter(s => s !== contact);
  p.pages.push({ id: 'pc', name: 'Contact', slug: 'contact', inNav: true, seo: {}, sections: [contact] });
  fixSlugs(p.pages);
  let kit; try { kit = KIT; } catch {}
  const html = renderSite(p, { kit, page: home });
  assert.match(html, /href="contact\.html"/);
  assert.match(html, /href="contact\.html#contact"/);
  assert.doesNotMatch(html, /data-edit=/);
  const nf = renderSite(p, { kit, page: notFoundPage(p) });
  assert.match(nf, /noindex/); assert.match(nf, /Page not found/);
});
test('health check finds broken links, unreviewed HTML, bad video and template privacy text', () => {
  const p = newProject({ name: 'SAMPLE H', category: 'hvac' });
  const S = (type, data) => ({ id: 'x' + type, type, variant: 'a', hidden: false, data, style: {} });
  p.pages[0].sections.push(S('imagetext', { title: 'Hi', link: 'nope.html' }), S('html', { code: '<b>x</b>', review: true }), S('video', { url: 'https://example.com/v' }), S('text', { text: 'x', template: true }));
  const h = siteHealth(p, new Map(), '2026-12-14').map(i => i.text).join('\n');
  assert.match(h, /nope\.html/); assert.match(h, /waiting for your OK/); assert.match(h, /not a YouTube or Vimeo/); assert.match(h, /starting template/);
});
test('site links and video embeds only allow safe targets', () => {
  assert.equal(siteLink('javascript:alert(1)'), '');
  assert.equal(siteLink('#contact'), '#contact');
  assert.equal(siteLink('about.html#x'), 'about.html#x');
  assert.equal(videoEmbed('https://youtu.be/dQw4w9WgXcQ'), 'https://www.youtube-nocookie.com/embed/dQw4w9WgXcQ');
  assert.equal(videoEmbed('https://evil.com/?v=dQw4w9WgXcQ'), '');
});
test('every block renders in preview and export with empty data', () => {
  const p = newProject({ name: 'SAMPLE B' });
  p.pages[0].sections = Object.keys(B2).map(t => ({ id: 'b' + t, type: t, variant: 'a', hidden: false, data: {}, style: {} }));
  for (const mode of ['preview', 'export']) assert.match(renderSite(p, { kit: KIT, mode }), /<\/html>/);
});
