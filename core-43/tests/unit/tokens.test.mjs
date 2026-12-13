// The app's own colors (css/tokens.css), dark and light: every text color passes WCAG AA (4.5:1)
// on every surface it can sit on, and black text passes on every stop of the brushed-silver gradient.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { contrast } from '../../js/kits/color.js';

const css = readFileSync(new URL('../../css/tokens.css', import.meta.url), 'utf8');
function block(selectorStart) {
  const i = css.indexOf(selectorStart); assert.ok(i >= 0, `${selectorStart} block exists`);
  return css.slice(i, css.indexOf('}', i));
}
const vars = (b) => Object.fromEntries([...b.matchAll(/--([\w-]+):\s*(#[0-9A-Fa-f]{6})\b/g)].map(m => [m[1], m[2]]));
const dark = vars(block(':root{'));
const light = { ...dark, ...vars(block('[data-mode="light"]')) };

for (const [name, t] of [['dark', dark], ['light', light]]) {
  test(`${name} mode: text colors pass AA on every surface`, () => {
    for (const fg of ['text', 'text-dim', 'silver-text']) for (const bg of ['bg', 'surface', 'surface-2', 'surface-3']) {
      const r = contrast(t[fg], t[bg]);
      assert.ok(r >= 4.5, `${name} ${fg} on ${bg} = ${r.toFixed(2)}:1`);
    }
  });
}
test('black text passes AA on every stop of the brushed-silver gradient', () => {
  const stops = [...block(':root{').match(/--silver:([^;]+);/)[1].matchAll(/#[0-9A-Fa-f]{6}/g)].map(m => m[0]);
  assert.ok(stops.length >= 4);
  for (const s of stops) assert.ok(contrast('#000000', s) >= 4.5, `black on ${s} = ${contrast('#000000', s).toFixed(2)}:1`);
});
