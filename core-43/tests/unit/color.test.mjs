// Contrast math, palette resolution, starter kits and palette-from-image.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { contrast, fixContrast, resolvePalette, contrastReport, darkFrom, AA, normHex } from '../../js/kits/color.js';
import { STARTER_KITS } from '../../js/kits/starter-kits.js';
import { dominantColors, suggestPalette } from '../../js/kits/extract.js';
import { FONTS } from '../../js/kits/fonts.js';
import { existsSync } from 'node:fs';
import { fontFiles } from '../../js/kits/fonts.js';

test('contrast matches WCAG reference values', () => {
  assert.equal(contrast('#000000', '#FFFFFF').toFixed(2), '21.00');
  assert.equal(contrast('#777777', '#FFFFFF').toFixed(2), '4.48');
  assert.equal(contrast('#FFFFFF', '#FFFFFF').toFixed(2), '1.00');
  assert.equal(normHex('#abc'), '#AABBCC');
});

test('fixContrast always reaches the target and keeps hue close', () => {
  for (const [fg, bg] of [['#FFFF00', '#FFFFFF'], ['#777777', '#FFFFFF'], ['#222222', '#000000'], ['#38B6FF', '#FBFCFE']]) {
    const f = fixContrast(fg, bg, AA); assert.ok(contrast(f, bg) >= AA, `${fg} on ${bg} -> ${f}`);
  }
});

// Random palettes: the renderer must always produce readable text.
function rnd(seed) { let s = seed; return () => { s = (s * 1103515245 + 12345) % 2147483648; return s / 2147483648; }; }
const hex = r => '#' + Array.from({ length: 3 }, () => Math.floor(r() * 256).toString(16).padStart(2, '0')).join('');
test('resolvePalette guarantees AA for 300 random palettes', () => {
  const r = rnd(42);
  for (let i = 0; i < 300; i++) {
    const p = resolvePalette({ primary: hex(r), secondary: hex(r), accent: hex(r), bg: hex(r), surface: hex(r), text: hex(r), muted: hex(r) });
    assert.ok(contrast(p.text, p.bg) >= AA, 'text/bg'); assert.ok(contrast(p.textOnSurface, p.surface) >= AA, 'text/surface');
    assert.ok(contrast(p.muted, p.bg) >= AA && contrast(p.mutedOnSurface, p.surface) >= AA && contrast(p.mutedOnTint, p.tint) >= AA && contrast(p.textOnTint, p.tint) >= AA, 'muted');
    assert.ok(contrast(p.onPrimary, p.primary) >= 3, 'button text (bold button labels: 3:1 minimum)');
    assert.ok(contrast(p.link, p.bg) >= AA && contrast(p.linkOnSurface, p.surface) >= AA, 'link');
    assert.ok(contrast(p.accentText, p.bg) >= AA && contrast(p.accentTextOnSurface, p.surface) >= AA, 'accent text');
  }
});

test('every starter kit passes its own contrast report, light and dark', () => {
  assert.ok(STARTER_KITS.length >= 16, 'at least 16 starter kits');
  for (const k of STARTER_KITS) {
    for (const r of contrastReport(k.palette)) assert.ok(r.pass, `${k.id}: ${r.name} ${r.ratio.toFixed(2)}`);
    const d = resolvePalette(k.palette.dark || darkFrom(k.palette));
    assert.ok(contrast(d.text, d.bg) >= AA && contrast(d.muted, d.surface) >= AA, `${k.id} dark`);
    assert.ok(FONTS[k.fonts.heading] && FONTS[k.fonts.body], `${k.id} fonts registered`);
  }
  for (const cat of ['hvac', 'plumbing', 'electrical', 'lawn', 'cleaning', 'pressure', 'restaurant', 'foodtruck', 'salon', 'auto', 'church', 'retail', 'contractor', 'fitness', 'professional'])
    assert.ok(STARTER_KITS.some(k => k.category === cat), `kit for ${cat}`);
  assert.ok(STARTER_KITS.some(k => k.id === 'k-afs'), 'AbstractFlowState kit');
});

test('every registered font file exists on disk', () => {
  for (const fam of Object.keys(FONTS)) for (const f of fontFiles(fam)) assert.ok(existsSync(new URL('../../' + f.url, import.meta.url)), f.url);
});

test('palette from image pixels: finds brand colors and passes contrast', () => {
  // Fake "logo": 60% green, 30% yellow, 10% transparent.
  const px = []; for (let i = 0; i < 1000; i++) { const t = i % 10; px.push(...(t < 6 ? [29, 107, 47, 255] : t < 9 ? [242, 194, 48, 255] : [0, 0, 0, 0])); }
  const colors = dominantColors(new Uint8ClampedArray(px));
  assert.equal(colors[0].hex, '#1D6B2F'); assert.equal(colors[1].hex, '#F2C230');
  assert.ok(Math.abs(colors[0].share - 2 / 3) < .01);
  const pal = suggestPalette(colors);
  assert.ok(contrast('#FFFFFF', pal.primary) >= AA || contrast('#000000', pal.primary) >= AA);
  assert.ok(contrast(pal.text, pal.bg) >= AA && contrast(pal.muted, pal.surface) >= AA);
  assert.deepEqual(dominantColors(new Uint8ClampedArray([0, 0, 0, 0])), []);
  assert.ok(suggestPalette([]).primary, 'falls back with no colors');
});
