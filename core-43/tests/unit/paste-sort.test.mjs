// Paste sorter: raw notes and Facebook "About" text into intake fields. All data is SAMPLE text.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { sortText, parseHours, parseClock } from '../../js/intake/paste-sort.js';

const pick = (out, path) => out.find(o => o.path === path)?.value;

test('clock parsing', () => {
  assert.equal(parseClock('8am'), '08:00'); assert.equal(parseClock('8:30 PM'), '20:30'); assert.equal(parseClock('12am'), '00:00');
  assert.equal(parseClock('noon'), '12:00'); assert.equal(parseClock('5', true), '17:00'); assert.equal(parseClock('25:00'), null);
});

test('hours: ranges, commas, closed days, 24 hours', () => {
  const h = parseHours('Mon-Fri 8am-6pm, Sat 9am-1pm\nSunday closed');
  assert.deepEqual(h.map(x => x.closed ? 'x' : `${x.open}-${x.close}`), ['08:00-18:00', '08:00-18:00', '08:00-18:00', '08:00-18:00', '08:00-18:00', '09:00-13:00', 'x']);
  const t = parseHours('Tue thru Thu: 11-9');
  assert.equal(t[1].open, '11:00'); assert.equal(t[1].close, '21:00'); assert.ok(t[0].closed);
  const a = parseHours('Open every day 24 hours'); assert.ok(a.every(x => !x.closed && x.open === '00:00'));
  assert.equal(parseHours('no hours here'), null);
});

test('labeled notes are sorted and contact lines stay out of About', () => {
  const out = sortText(`SAMPLE Test Lawn Co
Phone: (864) 555-0100
Email: sample@example.com
Website: www.example.com
Hours: Mon-Fri 8am-6pm, Sat 9am-1pm
Services:
- Mowing $45+
- Leaf cleanup $120
- Hedge trimming
Serving Spartanburg, Boiling Springs and Inman
We are a small family crew that has mowed lawns around town for years and we show up when we say we will.`);
  assert.equal(pick(out, 'business.name'), 'SAMPLE Test Lawn Co');
  assert.equal(pick(out, 'business.phone'), '(864) 555-0100');
  assert.equal(pick(out, 'business.email'), 'sample@example.com');
  assert.equal(pick(out, 'business.website'), 'https://www.example.com');
  assert.deepEqual(pick(out, 'business.serviceArea'), ['Spartanburg', 'Boiling Springs', 'Inman']);
  const svc = pick(out, 'services');
  assert.deepEqual(svc.map(s => [s.name, s.priceCents ?? null, !!s.fromPrice]), [['Mowing', 4500, true], ['Leaf cleanup', 12000, false], ['Hedge trimming', null, false]]);
  assert.equal(pick(out, 'business.hours')[5].open, '09:00');
  assert.match(pick(out, 'business.about'), /^We are a small family crew/);
});

test('Facebook-style About text', () => {
  const out = sortText(`SAMPLE Upstate Plumbing
Page · Plumbing Service
123 Main St, Spartanburg, SC 29301
(864) 555-0177
facebook.com/sample.plumbing.test
Licensed #M12345 and fully insured. 24/7 emergency service. Family owned since 2009.
Do you charge for estimates?
No, estimates are free.`);
  assert.equal(pick(out, 'category'), 'plumbing');
  assert.equal(pick(out, 'business.address.street'), '123 Main St');
  assert.equal(pick(out, 'business.address.city'), 'Spartanburg');
  assert.equal(pick(out, 'business.address.zip'), '29301');
  assert.equal(pick(out, 'business.social.facebook'), 'https://facebook.com/sample.plumbing.test');
  assert.equal(pick(out, 'business.yearFounded'), '2009');
  assert.equal(pick(out, 'business.proof.insured'), true);
  assert.equal(pick(out, 'business.needs.emergency'), true);
  assert.equal(pick(out, 'business.proof.license'), 'M12345');
  assert.deepEqual(pick(out, 'business.faqs'), [{ q: 'Do you charge for estimates?', a: 'No, estimates are free.' }]);
  assert.equal(pick(out, 'business.name'), 'SAMPLE Upstate Plumbing');
});

test('empty and junk input', () => {
  assert.deepEqual(sortText(''), []);
  assert.deepEqual(sortText('   \n\n  '), []);
});

test('a bulleted services list ends at the first line without a bullet; 24/7 emergency is not "open 24/7"', () => {
  const r = sortText('Services:\n- AC repair $89+\n- Furnace tune-up $79\n- New system install\n24/7 emergency service. Licensed and insured.\nWe are a sample local company used only for testing, and we answer every call.');
  const get = (p) => r.find(o => o.path === p)?.value;
  assert.deepEqual(get('services').map(s => s.name), ['AC repair', 'Furnace tune-up', 'New system install']);
  assert.equal(get('business.open247'), undefined);
  assert.equal(get('business.needs.emergency'), true);
  assert.match(get('business.about'), /^24\/7 emergency service/);
});

test('"Open 24 hours" and numbered lists still work', () => {
  const r = sortText('We are open 24 hours.\nServices:\n1. Towing\n2. Jump starts\n3) Lockouts');
  assert.equal(r.find(o => o.path === 'business.open247')?.value, true);
  assert.deepEqual(r.find(o => o.path === 'services').value.map(s => s.name), ['Towing', 'Jump starts', 'Lockouts']);
});

test('midSentence keeps acronyms', async () => {
  const { midSentence } = await import('../../js/core/util.js');
  assert.equal(midSentence('AC repair'), 'AC repair');
  assert.equal(midSentence('HVAC'), 'HVAC');
  assert.equal(midSentence('Lawn care & landscaping'), 'lawn care & landscaping');
});
