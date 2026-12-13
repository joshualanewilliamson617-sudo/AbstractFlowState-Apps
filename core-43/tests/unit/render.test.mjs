// Client site renderer: structure, SEO, schema, safety (escaping, unapproved testimonials), no outside requests.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { renderSite, localBusinessSchema, seoTitle, seoDescription, sectionDocument } from '../../js/render/site.js';
import { newProject } from '../../js/core/models.js';
import { STARTER_KITS } from '../../js/kits/starter-kits.js';
import { BLOCKS } from '../../js/templates/blocks.js';
import { packageWarnings } from '../../js/profile/package-check.js';

function sample(category = 'hvac') {
  const p = newProject({ name: 'SAMPLE Test Heating & Air', category });
  const b = p.business;
  Object.assign(b, { phone: '864-555-0100', email: 'sample@example.com', tagline: 'Sample tagline', about: 'Sample about text for testing only.' });
  b.address = { street: '1 Test St', city: 'Spartanburg', state: 'SC', zip: '29301' };
  b.serviceArea = ['Spartanburg', 'Boiling Springs'];
  b.faqs = [{ id: 'f1', q: 'Sample question?', a: 'Sample answer.' }];
  b.testimonials = [{ id: 't1', text: 'APPROVED sample quote', author: 'Sample A.', approved: true }, { id: 't2', text: 'NOT-APPROVED sample quote', author: 'Sample B.', approved: false }];
  p.services = [{ id: 's1', name: 'AC repair', priceCents: 8900, fromPrice: true, description: 'Sample' }];
  return p;
}
const kit = STARTER_KITS[0];

test('renders a complete, self-contained document', () => {
  const html = renderSite(sample(), { kit });
  assert.match(html, /^<!DOCTYPE html>\n<html lang="en">/);
  assert.match(html, /<meta name="viewport" content="width=device-width, initial-scale=1">/);
  assert.match(html, /<title>SAMPLE Test Heating &amp; Air \| HVAC in Spartanburg, SC<\/title>/);
  assert.match(html, /<meta name="description" content="[^"]{20,}">/);
  assert.equal((html.match(/<h1[\s>]/g) || []).length, 1, 'exactly one h1');
  assert.match(html, /href="tel:\+18645550100"/);
  assert.match(html, /<main id="main">/); assert.match(html, /class="skip" href="#main"/);
  // No requests to other sites: no external scripts, styles, fonts or images.
  assert.doesNotMatch(html, /<script[^>]+src=/); assert.doesNotMatch(html, /<link[^>]+stylesheet/); assert.doesNotMatch(html, /url\(https?:/);
});

test('only approved testimonials appear', () => {
  const html = renderSite(sample(), { kit });
  assert.match(html, /APPROVED sample quote/); assert.doesNotMatch(html, /NOT-APPROVED/);
});

test('user text is escaped everywhere (no script injection)', () => {
  const p = sample(); const evil = '"><script>alert(1)</script><img src=x onerror=alert(2)>';
  p.business.name = evil; p.business.tagline = evil; p.business.about = evil; p.services[0].name = evil; p.business.faqs[0].q = evil;
  p.business.social.facebook = 'javascript:alert(3)'; p.business.bookingUrl = 'javascript:alert(4)';
  const html = renderSite(p, { kit });
  assert.doesNotMatch(html, /<script>alert/); assert.doesNotMatch(html, /<img src=x/); assert.doesNotMatch(html, /javascript:/i);
  const ld = /<script type="application\/ld\+json">([\s\S]*?)<\/script>/.exec(html)[1];
  assert.doesNotMatch(ld, /<\/script/i); assert.equal(JSON.parse(ld).name, evil);
});

test('LocalBusiness schema has real info only, no ratings', () => {
  const p = sample(); p.business.proof.ratingValue = '4.9'; p.business.proof.ratingCount = '50';
  const s = localBusinessSchema(p);
  assert.equal(s['@type'], 'HVACBusiness'); assert.equal(s.telephone, '+18645550100');
  assert.equal(s.address.streetAddress, '1 Test St'); assert.equal(s.areaServed.length, 2);
  assert.equal(s.openingHoursSpecification.length, 5); assert.equal(s.aggregateRating, undefined);
  p.business.showAddress = false; assert.equal(localBusinessSchema(p).address.streetAddress, undefined, 'hidden street address is not published');
});

test('canonical comes from the new site address, never the old website', () => {
  const p = sample(); p.business.website = 'https://old-site.example';
  assert.doesNotMatch(renderSite(p, { kit }), /old-site\.example/);
  p.site.domain = 'https://new-site.example';
  assert.match(renderSite(p, { kit }), /<link rel="canonical" href="https:\/\/new-site\.example\/">/);
});

test('concept mode is marked and not indexed', () => {
  const html = renderSite(sample(), { kit, mode: 'concept' });
  assert.match(html, /noindex/); assert.match(html, /Concept by Core 43/);
});

test('credit link can be turned off per client', () => {
  const p = sample(); assert.match(renderSite(p, { kit }), /Built by/);
  p.site.showCredit = false; assert.doesNotMatch(renderSite(p, { kit }), /Built by/);
});

test('every starter kit and every category renders without errors', () => {
  for (const k of STARTER_KITS) for (const cat of ['hvac', 'restaurant', 'salon', 'church', 'retail']) {
    const html = renderSite(sample(cat), { kit: k }); assert.ok(html.length > 5000, `${k.id}/${cat}`);
  }
});

test('every block type and variant renders', () => {
  const p = sample();
  p.pages[0].sections = Object.entries(BLOCKS).flatMap(([type, B]) => Object.keys(B.variants).map(v => ({ id: `${type}-${v}`, type, variant: v, hidden: false, data: {}, style: {} })));
  const html = renderSite(p, { kit, mode: 'preview' });
  assert.ok(html.includes('data-sec="hero-a"') && html.includes('data-sec="contact-quote"'));
  const one = sectionDocument(p, 'faq-a', { kit, assets: new Map() });
  assert.match(one, /Sample question\?/); assert.match(one, /<style>/);
});

test('SEO text lengths', () => {
  const p = sample(); assert.ok(seoTitle(p).length <= 70); assert.ok(seoDescription(p).length <= 160);
});

test('package price warnings', () => {
  assert.deepEqual(packageWarnings({ name: 'X', setupMinCents: 100, setupMaxCents: 50, setupDefaultCents: null }), ['Setup: the low price is above the high price.']);
  assert.deepEqual(packageWarnings({ name: 'X', monthlyMinCents: 100, monthlyMaxCents: 200, monthlyDefaultCents: 300 }), ['Monthly: the default is above the range.']);
  assert.deepEqual(packageWarnings({ name: '' }), ['The package needs a name.']);
});
