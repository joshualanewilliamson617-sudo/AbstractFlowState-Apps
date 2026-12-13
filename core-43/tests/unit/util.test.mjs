// Money, phone, URL and text helpers. Money is always integer cents.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { toCents, money, moneyRange, formatPhone, telHref, slugify, safeHref, normalizeUrl, esc, isEmail, uid, getPath, setPath } from '../../js/core/util.js';

test('toCents parses money text without float errors', () => {
  assert.equal(toCents('$1,250.50'), 125050);
  assert.equal(toCents('1250.5'), 125050);
  assert.equal(toCents('0.1'), 10);
  assert.equal(toCents('19.99'), 1999);
  assert.equal(toCents('19.995'), 2000); // third decimal rounds
  assert.equal(toCents(' 45 '), 4500);
  assert.equal(toCents(0.29), 29);
  assert.equal(toCents('-5'), -500);
  for (const bad of ['', 'abc', '.', '-', '1.2.3', '$', '12a']) assert.equal(toCents(bad), null, bad);
});

test('money formats cents', () => {
  assert.equal(money(125000), '$1,250');
  assert.equal(money(125050), '$1,250.50');
  assert.equal(money(5), '$0.05');
  assert.equal(money(4500, { always: true }), '$45.00');
  assert.equal(money(-1999), '-$19.99');
  assert.equal(money(null), '');
  assert.equal(moneyRange(75000, 150000), '$750–$1,500');
  assert.equal(moneyRange(12900, 12900), '$129');
  assert.equal(moneyRange(null, null), '');
});

test('sum of many cent values stays exact', () => {
  const items = Array.from({ length: 1000 }, () => toCents('0.10'));
  assert.equal(items.reduce((a, b) => a + b, 0), 10000);
});

test('phone helpers', () => {
  assert.equal(formatPhone('8645550100'), '(864) 555-0100');
  assert.equal(formatPhone('+1 864.555.0100'), '(864) 555-0100');
  assert.equal(telHref('(864) 555-0100'), '+18645550100');
  assert.equal(telHref('555-0100'), '');
});

test('URL safety: javascript: and data: links are refused', () => {
  assert.equal(safeHref('javascript:alert(1)'), '');
  assert.equal(safeHref(' JaVaScRiPt:alert(1)'), '');
  assert.equal(safeHref('data:text/html,<script>'), '');
  assert.equal(safeHref('example.com'), 'https://example.com');
  assert.equal(safeHref('tel:+18645550100'), 'tel:+18645550100');
  assert.equal(normalizeUrl('www.example.com/x'), 'https://www.example.com/x');
});

test('escaping and misc', () => {
  assert.equal(esc(`<img src=x onerror="a">'&`), '&lt;img src=x onerror=&quot;a&quot;&gt;&#39;&amp;');
  assert.equal(slugify("Joe's BBQ & Grill"), 'joes-bbq-grill');
  assert.ok(isEmail('a@b.co')); assert.ok(!isEmail('a@b'));
  const ids = new Set(Array.from({ length: 500 }, uid)); assert.equal(ids.size, 500);
  const o = {}; setPath(o, 'a.b.0.c', 1); assert.equal(getPath(o, 'a.b.0.c'), 1); assert.ok(Array.isArray(o.a.b));
});

test('dataURLToBlob decodes base64 and plain data URLs without fetch', async () => {
  const { dataURLToBlob, blobToDataURL } = await import('../../js/core/util.js');
  const b = await dataURLToBlob('data:image/png;base64,iVBORw0KGgo=');
  assert.equal(b.type, 'image/png'); assert.equal(b.size, 8);
  const t = await dataURLToBlob('data:text/plain,hello%20there');
  assert.equal(await t.text(), 'hello there');
  const round = await dataURLToBlob(await blobToDataURL(new Blob([new Uint8Array([1, 2, 250])], { type: 'application/x-test' })));
  assert.deepEqual([...new Uint8Array(await round.arrayBuffer())], [1, 2, 250]);
});
