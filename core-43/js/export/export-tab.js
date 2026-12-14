// Export tab: health check, Google results per page, then download the finished site: a ZIP with
// every page, images, 404 page, robots.txt and sitemap.xml, or one self-contained .html file.
// Also copy HTML (page or one section) and take the project's data out as JSON or CSV.
import { $, toast, copyText, bind } from '../ui/dom.js';
import { icon } from '../ui/icons.js';
import { esc, slugify, download, bytes } from '../core/util.js';
import { BLOCKS } from '../templates/blocks.js';
import { buildSite, buildSection, buildSiteFiles } from '../render/build.js';
import { seoTitle, seoDescription, pageFile } from '../render/site.js';
import { siteHealth } from './health.js';
import { zipBlob } from './zip.js';
import { previewPage, showPage } from '../projects/workspace.js';
import { exportProjectJson, projectCsvRows, toCsv } from './project-io.js';
import { busy } from '../core/store.js';
import { assetMap } from '../core/assets.js';

export async function exportTab(root, ctx) {
  const p = ctx.project;
  const file = (slugify(p.business.name || p.name) || 'site');
  const assets = await assetMap(p);
  const paint = () => {
    const page = previewPage() || p.pages[0];
    const multi = p.pages.length > 1;
    const issues = siteHealth(p, assets);
    const fixes = issues.filter(i => i.level === 'fix'), tips = issues.filter(i => i.level === 'tip');
    const li = (i, ic) => `<li>${icon(ic)}<span>${i.page ? `<b>${esc(i.page)}:</b> ` : ''}${esc(i.text)}</span></li>`;
    root.innerHTML = `
    <section class="panel flat" style="padding:16px;margin-bottom:14px"><h2>Site health check</h2>
      ${fixes.length ? `<p class="label" style="margin:0 0 6px">Fix before publishing (${fixes.length})</p><ul class="checklist">${fixes.map(i => li(i, 'x')).join('')}</ul>` : ''}
      ${tips.length ? `<p class="label" style="margin:${fixes.length ? '12px' : '0'} 0 6px">Would make it better (${tips.length})</p><ul class="checklist">${tips.map(i => li(i, 'dots')).join('')}</ul>` : ''}
      ${!issues.length ? `<p class="note">${icon('check')} Looks ready: every page, link, photo and setting checks out.</p>` : `<p class="help dim">You can still export. ${fixes.length ? 'The first list is what visitors or Google would notice.' : 'Nothing here breaks the site.'}</p>`}
    </section>
    <section class="panel flat" style="padding:16px;margin-bottom:14px"><h2>Site settings</h2><div class="fields" data-siteform>
      <div class="field full"><label for="sdomain">Web address of the new site (if known)</label><input class="input" id="sdomain" type="url" data-path="site.domain" value="${esc(p.site.domain)}" placeholder="https://example.com" autocomplete="off" inputmode="url">
        <p class="help">Tells Google which address is the real one, and adds a sitemap to the ZIP. Leave blank until the domain is set up.</p></div>
      <div class="full"><label class="switch" for="scredit"><input type="checkbox" role="switch" id="scredit" data-path="site.showCredit" data-type="bool"${p.site.showCredit ? ' checked' : ''}><span>Show "Built by AbstractFlowState" in the footer</span></label></div></div></section>
    <section class="panel flat" style="padding:16px;margin-bottom:14px"><h2>Search result (Google)</h2>
      <p class="dim" style="margin-top:0">How ${multi ? 'this page' : 'the site'} shows up in Google and when the link is shared. Leave a box empty to use the automatic text shown in grey.</p>
      ${multi ? `<div class="field" style="margin-bottom:12px"><label for="seopage">Page</label><select class="select" id="seopage" data-seopage>${p.pages.map(pg => `<option value="${esc(pg.id)}"${pg.id === page.id ? ' selected' : ''}>${esc(pg.name)} (${esc(pageFile(pg, p))})</option>`).join('')}</select></div>` : ''}
      <div class="fields" data-seoform>
        <div class="field full"><label for="seot">Page title</label><input class="input" id="seot" data-path="seo.title" maxlength="120" value="${esc(page.seo.title)}" placeholder="${esc(seoTitle(p, { ...page, seo: {} }))}" aria-describedby="seotc"><p class="help" id="seotc" data-count="t" aria-live="polite"></p></div>
        <div class="field full"><label for="seod">Description</label><textarea class="textarea" id="seod" rows="3" data-path="seo.description" maxlength="320" placeholder="${esc(seoDescription(p, { ...page, seo: {} }))}" aria-describedby="seodc">${esc(page.seo.description)}</textarea><p class="help" id="seodc" data-count="d" aria-live="polite"></p></div>
      </div>
      <div class="serp" aria-label="Preview of the Google result"><span class="serp-url" data-serp-url></span><span class="serp-title" data-serp-t></span><span class="serp-desc" data-serp-d></span></div>
    </section>
    <section class="panel flat" style="padding:16px;margin-bottom:14px"><h2>Website</h2>
      ${multi
        ? `<p class="dim" style="margin-top:0">A ZIP with all ${p.pages.length} pages, the photos in an images folder, a 404 page, robots.txt${p.site.domain ? ' and sitemap.xml' : ''}. Unzip it and upload everything to any web host (Netlify Drop, GitHub Pages, cPanel). It works without Core 43.</p>
           <div class="row"><button class="btn silver wrap" type="button" data-zip>${icon('download')}Download ${esc(file)}.zip</button></div>
           <p class="help dim" style="margin-top:12px">Just this page as one file (photos inside). Links to other pages only work once all pages are uploaded.</p>
           <div class="row"><button class="btn" type="button" data-html>${icon('download')}${esc(pageFile(page, p))}</button><button class="btn" type="button" data-copyall>${icon('copy')}Copy this page's HTML</button></div>`
        : `<p class="dim" style="margin-top:0">One file with everything inside (text, styles, fonts, photos). Upload it to any web host as <b>index.html</b>, or open it on any device. It works without Core 43.</p>
           <div class="row"><button class="btn silver wrap" type="button" data-html>${icon('download')}Download ${esc(file)}.html</button><button class="btn" type="button" data-copyall>${icon('copy')}Copy full HTML</button></div>
           <p class="help dim" style="margin-top:12px">Or a ZIP ready for a web host: index.html, photos as separate files, a 404 page, robots.txt${p.site.domain ? ' and sitemap.xml' : ''}.</p>
           <div class="row"><button class="btn" type="button" data-zip>${icon('download')}Download ${esc(file)}.zip</button></div>`}
      <p class="help dim" data-size aria-live="polite"></p>
    </section>
    <section class="panel flat" style="padding:16px;margin-bottom:14px"><h2>Copy one section</h2>
      <p class="dim" style="margin-top:0">Copies a section's HTML with its styles, ready to paste into another site.</p>
      <div class="row"><label class="sr-only" for="secpick">Section</label><select class="select" id="secpick" style="max-width:320px">${page.sections.filter(s => Object.hasOwn(BLOCKS, s.type)).map(s => `<option value="${esc(s.id)}">${esc(BLOCKS[s.type].label)}${s.hidden ? ' (hidden)' : ''}</option>`).join('')}</select>
        <button class="btn" type="button" data-copysec>${icon('code')}Copy section HTML</button></div>
    </section>
    <section class="panel flat" style="padding:16px"><h2>Project data</h2>
      <p class="dim" style="margin-top:0">JSON keeps everything (with photos and a custom style kit) and can be imported back on any device. CSV opens in Sheets or Excel.</p>
      <div class="row"><button class="btn" type="button" data-json>${icon('download')}Project .json</button><button class="btn" type="button" data-csv>${icon('download')}Project .csv</button></div>
    </section>`;
    bind($('[data-siteform]', root), p, () => { ctx.change(); paintSerp(page); });
    bind($('[data-seoform]', root), page, () => { ctx.change(); paintSerp(page); });
    paintSerp(page);
  };
  // Length meters: Google shows about 60 characters of a title and about 155 of a description.
  function meter(n, lo, hi) { return n === 0 ? 'Using the automatic text.' : n < lo ? `${n} characters. A little short; aim for ${lo}–${hi}.` : n > hi ? `${n} characters. Google will cut it off after about ${hi}.` : `${n} characters. Good length.`; }
  function paintSerp(page) {
    const t = page.seo.title.trim(), d = page.seo.description.trim();
    $('[data-count="t"]', root).textContent = meter(t.length, 30, 60);
    $('[data-count="d"]', root).textContent = meter(d.length, 70, 155);
    const title = seoTitle(p, page), desc = seoDescription(p, page);
    const host = (p.site.domain || 'your-new-site.com').replace(/^https?:\/\//, '').replace(/\/$/, '');
    $('[data-serp-url]', root).textContent = page === p.pages[0] ? host : `${host} › ${page.slug}`;
    $('[data-serp-t]', root).textContent = title.length > 60 ? title.slice(0, 58) + '…' : title;
    $('[data-serp-d]', root).textContent = desc.length > 158 ? desc.slice(0, 155) + '…' : desc;
  }
  paint();
  const onPage = () => { if (!root.isConnected) return removeEventListener('core43-page', onPage); if (!root.contains(document.activeElement)) paint(); };
  addEventListener('core43-page', onPage);

  root.addEventListener('change', (e) => { const sp = e.target.closest('[data-seopage]'); if (sp) { showPage(sp.value); paint(); $('[data-seopage]', root)?.focus(); } });
  root.addEventListener('click', async (e) => {
    const page = previewPage() || p.pages[0];
    const single = p.pages.length === 1;
    if (e.target.closest('[data-html]')) {
      const html = await busy(buildSite(p, { mode: 'export', pageId: page.id }));
      const name = single ? `${file}.html` : pageFile(page, p);
      await download(name, html, 'text/html'); $('[data-size]', root).textContent = `${name}: ${bytes(new Blob([html]).size)}.`;
    }
    if (e.target.closest('[data-zip]')) {
      try {
        const files = await busy(buildSiteFiles(p));
        const blob = await busy(zipBlob(files));
        await download(`${file}.zip`, blob, 'application/zip');
        $('[data-size]', root).textContent = `${file}.zip: ${files.length} files, ${bytes(blob.size)}.`;
      } catch (err) { console.error(err); toast(`Could not build the ZIP: ${err.message}`); }
    }
    if (e.target.closest('[data-copyall]')) { const html = await busy(buildSite(p, { mode: 'export', pageId: page.id })); toast(await copyText(html) ? 'HTML copied' : 'Copy failed. Use Download instead.'); }
    if (e.target.closest('[data-copysec]')) { const html = await buildSection(p, $('#secpick', root).value); toast(await copyText(html) ? 'Section HTML copied' : 'Copy failed. Your browser blocked the clipboard.'); }
    if (e.target.closest('[data-json]')) { const j = await busy(exportProjectJson(p)); await download(`${file}-core43-project.json`, JSON.stringify(j), 'application/json'); }
    if (e.target.closest('[data-csv]')) await download(`${file}-data.csv`, '﻿' + toCsv(projectCsvRows(p)), 'text/csv');
  });
}
