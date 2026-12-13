// Lighthouse check for exported client sites. Every exported sample must score 90+ in
// Performance, Accessibility, Best Practices and SEO, on both mobile and desktop.
// Run `npm run e2e` first: it exports the SAMPLE sites to tests/out/*.html.
// Usage: npm run lighthouse            (uses Playwright's Chromium; set CHROME_PATH to use another)
import { createRequire } from 'node:module';
import { createServer } from 'node:http';
import { readFileSync, readdirSync, writeFileSync, existsSync } from 'node:fs';
import lighthouse from 'lighthouse';
import * as chromeLauncher from 'chrome-launcher';

const require = createRequire(import.meta.url);
const OUT = new URL('../out/', import.meta.url).pathname;
const MIN = 90;
const sites = existsSync(OUT) ? readdirSync(OUT).filter(f => /^[a-z0-9-]+\.html$/.test(f)) : [];
if (!sites.length) { console.log('No exported sites in tests/out/. Run `npm run e2e` first.'); process.exit(1); }

// Serve tests/out like a real static host (correct type, gzip is not needed for the check).
const srv = createServer((req, res) => {
  const name = decodeURIComponent(new URL(req.url, 'http://x').pathname.slice(1)) || 'index.html';
  if (!/^[a-z0-9.-]+$/.test(name) || !existsSync(OUT + name)) { res.writeHead(404, { 'content-type': 'text/html' }); return res.end('<!doctype html><title>Not found</title>'); }
  res.writeHead(200, { 'content-type': name.endsWith('.html') ? 'text/html; charset=utf-8' : 'text/plain', 'cache-control': 'max-age=3600' });
  res.end(readFileSync(OUT + name));
}).listen(0, '127.0.0.1');
await new Promise(r => srv.once('listening', r));
const base = `http://127.0.0.1:${srv.address().port}/`;

const chromePath = process.env.CHROME_PATH || require('playwright').chromium.executablePath();
const chrome = await chromeLauncher.launch({ chromePath, chromeFlags: ['--headless=new', '--no-sandbox', '--disable-gpu'] });
const CATS = ['performance', 'accessibility', 'best-practices', 'seo'];
let failed = 0; const rows = [];
try {
  for (const site of sites) {
    for (const formFactor of ['mobile', 'desktop']) {
      const flags = { port: chrome.port, output: 'json', logLevel: 'error', onlyCategories: CATS };
      const config = formFactor === 'desktop'
        ? { extends: 'lighthouse:default', settings: { formFactor: 'desktop', screenEmulation: { mobile: false, width: 1350, height: 940, deviceScaleFactor: 1, disabled: false }, throttling: { rttMs: 40, throughputKbps: 10240, cpuSlowdownMultiplier: 1 } } }
        : undefined;
      const r = await lighthouse(base + site, flags, config);
      const scores = Object.fromEntries(CATS.map(c => [c, Math.round((r.lhr.categories[c].score || 0) * 100)]));
      const low = CATS.filter(c => scores[c] < MIN);
      if (low.length) {
        failed++;
        // Name the audits that cost points so the fix is obvious.
        for (const c of low) for (const ref of r.lhr.categories[c].auditRefs) {
          const a = r.lhr.audits[ref.id]; if (ref.weight > 0 && a.score !== null && a.score < 1) console.log(`   ${site} ${formFactor} ${c}: ${a.id} (${a.title})`);
        }
      }
      rows.push({ site, formFactor, ...scores });
      console.log(`${low.length ? 'FAIL' : 'ok  '} ${site.padEnd(20)} ${formFactor.padEnd(8)} ${CATS.map(c => `${c.replace('best-practices', 'best')}=${scores[c]}`).join(' ')}`);
    }
  }
} finally { await chrome.kill(); srv.close(); }
writeFileSync(OUT + 'lighthouse-scores.json', JSON.stringify(rows, null, 2));
console.log(failed ? `${failed} run(s) below ${MIN}` : `ALL PASSED (every score ${MIN}+)`);
process.exit(failed ? 1 : 0);
