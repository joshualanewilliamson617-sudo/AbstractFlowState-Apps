// Renders every starter kit x 3 site layouts x light/dark with every block, then runs the axe
// accessibility engine (the same one Lighthouse uses) in Chromium. Any violation fails the run.
// Usage: node tests/e2e/contrast-all-kits.mjs <path-to-axe.min.js>
import { createRequire } from 'node:module';
const { chromium } = createRequire(import.meta.url)('playwright'); // pre-installed Playwright
import { readFileSync } from 'node:fs';
import { renderSite } from '../../js/render/site.js';
import { newProject } from '../../js/core/models.js';
import { STARTER_KITS } from '../../js/kits/starter-kits.js';
import { BLOCKS } from '../../js/templates/blocks.js';

const axe = readFileSync(process.argv[2] || 'node_modules/axe-core/axe.min.js', 'utf8');
function sample(category) {
  const p = newProject({ name: 'SAMPLE Contrast Test', category });
  Object.assign(p.business, { phone: '8645550100', email: 'sample@example.com', tagline: 'Sample tagline', about: 'Sample about text. '.repeat(6) });
  p.business.address = { street: '1 Test St', city: 'Spartanburg', state: 'SC', zip: '29301' };
  p.business.serviceArea = ['Spartanburg', 'Inman']; p.business.needs.emergency = true;
  p.business.proof = { years: '10', license: 'SAMPLE-1', insured: true, guarantee: 'Sample guarantee', ratingValue: '', ratingCount: '', ratingSource: 'Google' };
  p.business.faqs = [{ q: 'Sample question?', a: 'Sample answer.' }];
  p.business.team = [{ name: 'Sample Person', role: 'Owner', bio: 'Sample bio.' }];
  p.business.testimonials = [{ text: 'Sample approved quote.', author: 'Sample A.', source: 'Sample', approved: true }];
  p.business.social.facebook = 'https://facebook.com/sample-test';
  p.services = [{ name: 'Sample service', priceCents: 4500, fromPrice: true, description: 'Sample description.', featured: true }, { name: 'Second service', priceText: 'Free quote' }];
  p.menu = [{ name: 'Plates', items: [{ name: 'Sample plate', priceCents: 1200, description: 'Sample.', tags: ['Spicy'] }] }];
  p.pages[0].sections = Object.entries(BLOCKS).flatMap(([type, B]) => Object.keys(B.variants).map(v => ({ id: `${type}-${v}`, type, variant: v, hidden: false, data: {}, style: {} })));
  return p;
}
const b = await chromium.launch(); const page = await b.newPage({ viewport: { width: 1280, height: 900 } });
let fails = 0, runs = 0;
for (const kit of STARTER_KITS) for (const cat of ['hvac', 'restaurant', 'salon']) for (const dark of [false, true]) for (const w of [1280, 390]) {
  const p = sample(cat); p.site.darkMode = dark;
  await page.setViewportSize({ width: w, height: 900 });
  await page.setContent(renderSite(p, { kit }), { waitUntil: 'load' });
  await page.addScriptTag({ content: axe });
  const res = await page.evaluate(async () => (await window.axe.run(document, { runOnly: ['wcag2a', 'wcag2aa'] })).violations.map(v => ({ id: v.id, n: v.nodes.slice(0, 2).map(x => x.target.join(' ') + ' :: ' + (x.any[0]?.message || '')) })));
  runs++;
  if (res.length) { fails++; console.log(`FAIL ${kit.id} ${cat} ${dark ? 'dark' : 'light'} ${w}px`, JSON.stringify(res, null, 1)); }
}
await b.close();
console.log(`${runs - fails}/${runs} renders passed axe WCAG A/AA`);
process.exit(fails ? 1 : 0);
