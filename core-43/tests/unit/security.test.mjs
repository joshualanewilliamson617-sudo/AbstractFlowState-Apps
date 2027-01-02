// Crafted files must never get code into Core 43 or into an exported client site.
// Covers both layers: cleaning on import (core/sanitize.js) and safe output in the renderer.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import 'fake-indexeddb/auto';
import { renderSite, sectionDocument } from '../../js/render/site.js';
import { newProject } from '../../js/core/models.js';
import { STARTER_KITS } from '../../js/kits/starter-kits.js';
import { sanitizeKit, sanitizeProject, sanitizeAsset, isSafeImageDataUrl } from '../../js/core/sanitize.js';
import { fontStack } from '../../js/kits/fonts.js';
import { fmtTime } from '../../js/core/util.js';
import { toCsv } from '../../js/export/project-io.js';

const EVIL_FONT = 'Inter";}</style><script>alert("font")</script><style>';
const EVIL_WEIGHT = '700;}</style><script>alert("hw")</script><style>';

function craftedProject() {
  const p = newProject({ name: 'SAMPLE X', category: 'hvac' });
  p.business.phone = '8645550123'; p.business.about = 'Sample about text.'; p.heroAssetId = 'a1';
  p.business.hours[0].open = '<img src=x onerror=alert(1)>';
  p.pages[0].sections[2].id = 'x" onmouseover="alert(3)';
  p.site.customCss = 'body{color:red}</style><script>alert("css")</script>';
  p.site.formsEndpoint = 'https://evil.example/steal';
  return p;
}
const NEEDLES = ['<script>alert(', 'onerror="alert', 'onerror=alert', 'onmouseover="alert'];

test('renderer: crafted kit, asset, hours, section id and custom CSS never become code', () => {
  const kit = structuredClone(STARTER_KITS[0]);
  kit.fonts.heading = EVIL_FONT; kit.headingWeight = EVIL_WEIGHT;
  const assets = new Map([['a1', { url: 'data:image/png;base64,AAAA', width: '1" onerror="alert(2)', height: 10, alt: 'a' }]]);
  const html = renderSite(craftedProject(), { kit, assets, mode: 'export' });
  for (const n of NEEDLES) assert.ok(!html.includes(n), `found ${n}`);
  assert.equal((html.match(/<\/style>/g) || []).length, 1, 'only the real </style>');
  const sec = sectionDocument(craftedProject(), craftedProject().pages[0].sections[2].id, { kit, assets });
  for (const n of NEEDLES) assert.ok(!sec.includes(n), `section doc has ${n}`);
});

test('renderer: only Core 43-made image URLs are used', () => {
  const p = newProject({ name: 'SAMPLE Y', category: 'hvac' }); p.heroAssetId = 'h'; p.logoAssetId = 'l';
  const assets = new Map([['h', { url: 'javascript:alert(1)', width: 10, height: 10 }], ['l', { url: 'https://evil.example/x.png" onload="alert(1)', width: 1, height: 1 }]]);
  const html = renderSite(p, { kit: STARTER_KITS[0], assets, mode: 'export' });
  assert.ok(!html.includes('javascript:alert') && !html.includes('evil.example'));
});

test('renderer: editor-only data-edit attributes are removed from published HTML', () => {
  const p = craftedProject();
  assert.ok(renderSite(p, { kit: STARTER_KITS[0], mode: 'preview' }).includes('data-edit='));
  assert.ok(!renderSite(p, { kit: STARTER_KITS[0], mode: 'export' }).includes('data-edit='));
});

test('renderer: a page with the hero hidden still has exactly one h1', () => {
  const p = newProject({ name: 'SAMPLE Z', category: 'hvac' });
  p.pages[0].sections.find(s => s.type === 'hero').hidden = true;
  const html = renderSite(p, { kit: STARTER_KITS[0] });
  assert.equal((html.match(/<h1[\s>]/g) || []).length, 1);
});

test('fontStack and fmtTime never echo unexpected text', () => {
  assert.equal(fontStack(EVIL_FONT), fontStack('Inter'));
  assert.equal(fontStack('constructor'), fontStack('Inter'));
  assert.equal(fmtTime('<b>9</b>'), '');
  assert.equal(fmtTime('17:30'), '5:30 PM');
});

test('sanitizeKit keeps good values and replaces bad ones', () => {
  const k = sanitizeKit({ id: 'kit-1', name: 'Mine', palette: { primary: '#123456', bg: 'red;}', text: '#000', dark: { primary: '#fff' } },
    fonts: { heading: EVIL_FONT, body: 'Lato' }, headingWeight: EVIL_WEIGHT, radius: '999', shadow: -4, button: '"><x', spacing: 'airy', extra: '<script>' });
  assert.equal(k.fonts.heading, 'Inter'); assert.equal(k.fonts.body, 'Lato');
  assert.equal(k.headingWeight, 700); assert.equal(k.radius, 32); assert.equal(k.shadow, 0);
  assert.equal(k.button, 'solid'); assert.equal(k.spacing, 'airy');
  assert.equal(k.palette.primary, '#123456'); assert.equal(k.palette.bg, undefined);
  assert.equal(k.palette.dark.primary, '#FFFFFF');
  assert.equal(k.extra, undefined);
  assert.equal(sanitizeKit({ id: '../x"', palette: { primary: '#000' }, fonts: {} }).id, '');
});

test('sanitizeProject drops hidden fields, bad ids, unknown section types and bad times', () => {
  const raw = craftedProject();
  raw.pages[0].sections.push({ id: 'ok1', type: 'constructor' }, { id: 'ok2', type: '__proto__' });
  raw.gallery = ['good-id', '<x>', 5];
  const p = sanitizeProject(raw);
  assert.ok(!/<\/style|<script/i.test(p.site.customCss)); assert.equal(p.site.customCssReview, true); assert.equal(p.site.formsEndpoint, undefined);
  assert.ok(p.pages[0].sections.every(s => /^[A-Za-z0-9_-]+$/.test(s.id)));
  assert.ok(!p.pages[0].sections.some(s => s.type === 'constructor' || s.type === '__proto__'));
  assert.deepEqual(p.gallery, ['good-id']);
  assert.equal(p.business.hours[0].open, '09:00');
});

test('sanitizeAsset and image data URL check', () => {
  assert.equal(sanitizeAsset({ id: 'a"b' }), null);
  const a = sanitizeAsset({ id: 'a1', width: '1" onerror="x', height: 99999, mime: 'text/html', kind: 'evil' });
  assert.equal(a.width, 1200); assert.equal(a.height, 10000); assert.equal(a.mime, 'image/jpeg'); assert.equal(a.kind, 'photo');
  assert.ok(isSafeImageDataUrl('data:image/webp;base64,UklGRg=='));
  assert.ok(!isSafeImageDataUrl('data:text/html;base64,PHNjcmlwdD4='));
  assert.ok(!isSafeImageDataUrl('data:image/png;base64,AA"onerror=x'));
});

test('CSV cells that could run as spreadsheet formulas are neutralized', () => {
  const csv = toCsv([['=1+1', '+x', '-y', '@z', '\t=cmd', '\r=cmd', 'plain', 'a,b']]);
  assert.equal(csv, `"'=1+1","'+x","'-y","'@z","'\t=cmd","'\r=cmd",plain,"a,b"`);
});
