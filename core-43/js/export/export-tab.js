// Export tab: download the finished site as one self-contained .html file, copy its HTML,
// copy any section's HTML, and take the project's data out as JSON or CSV.
import { $, toast, copyText, bind } from '../ui/dom.js';
import { icon } from '../ui/icons.js';
import { esc, slugify, download, bytes, telHref } from '../core/util.js';
import { BLOCKS } from '../templates/blocks.js';
import { buildSite, buildSection } from '../render/build.js';
import { seoTitle, seoDescription } from '../render/site.js';
import { exportProjectJson, projectCsvRows, toCsv } from './project-io.js';
import { busy } from '../core/store.js';
import { assetMap } from '../core/assets.js';

/** Quick pre-export check. The full site health check arrives in Phase 4. */
export async function quickCheck(p) {
  const b = p.business, issues = [];
  if (!b.name) issues.push('No business name.');
  if (!telHref(b.phone)) issues.push('No valid phone number, so there is no Call button.');
  if (!b.open247 && !b.byAppointment && !b.hours.some(h => !h.closed)) issues.push('No opening hours.');
  if (!p.services.some(s => s.name) && !p.menu.some(c => c.items?.length)) issues.push('No services or menu items.');
  if (!b.email) issues.push('No email, so forms open the visitor\'s email app with no address.');
  const assets = await assetMap(p);
  const used = [p.heroAssetId, p.logoAssetId, ...p.gallery].filter(Boolean);
  const noAlt = used.filter(id => assets.get(id) && !assets.get(id).alt && id !== p.logoAssetId).length;
  if (noAlt) issues.push(`${noAlt} photo${noAlt > 1 ? 's have' : ' has'} no alt text (needed for screen readers and Google).`);
  return issues;
}

export async function exportTab(root, ctx) {
  const p = ctx.project;
  const issues = await quickCheck(p);
  const page = p.pages[0];
  const file = (slugify(p.business.name || p.name) || 'site');
  root.innerHTML = `
    <section class="panel flat" style="padding:16px;margin-bottom:14px"><h2>Before you export</h2>
      ${issues.length ? `<ul class="checklist">${issues.map(i => `<li>${icon('x')}<span>${esc(i)}</span></li>`).join('')}</ul><p class="help dim">You can still export. These just make the site work better.</p>` : `<p class="note">${icon('check')} Looks ready: name, phone, hours, services, email and alt text are all in.</p>`}
    </section>
    <section class="panel flat" style="padding:16px;margin-bottom:14px"><h2>Site settings</h2><div class="fields" data-siteform>
      <div class="field full"><label for="sdomain">Web address of the new site (if known)</label><input class="input" id="sdomain" type="url" data-path="site.domain" value="${esc(p.site.domain)}" placeholder="https://example.com" autocomplete="off">
        <p class="help">Tells Google which address is the real one. Leave blank until the domain is set up.</p></div>
      <div class="full"><label class="switch" for="scredit"><input type="checkbox" role="switch" id="scredit" data-path="site.showCredit" data-type="bool"${p.site.showCredit ? ' checked' : ''}><span>Show "Built by AbstractFlowState" in the footer</span></label></div></div></section>
    <section class="panel flat" style="padding:16px;margin-bottom:14px"><h2>Search result (Google)</h2>
      <p class="dim" style="margin-top:0">How this page shows up in Google and when the link is shared. Leave a box empty to use the automatic text shown in grey.</p>
      <div class="fields" data-seoform>
        <div class="field full"><label for="seot">Page title</label><input class="input" id="seot" data-path="pages.0.seo.title" maxlength="120" value="${esc(page.seo.title)}" placeholder="${esc(seoTitle(p, { seo: {} }))}" aria-describedby="seotc"><p class="help" id="seotc" data-count="t" aria-live="polite"></p></div>
        <div class="field full"><label for="seod">Description</label><textarea class="textarea" id="seod" rows="3" data-path="pages.0.seo.description" maxlength="320" placeholder="${esc(seoDescription(p, { seo: {} }))}" aria-describedby="seodc">${esc(page.seo.description)}</textarea><p class="help" id="seodc" data-count="d" aria-live="polite"></p></div>
      </div>
      <div class="serp" aria-label="Preview of the Google result"><span class="serp-url" data-serp-url></span><span class="serp-title" data-serp-t></span><span class="serp-desc" data-serp-d></span></div>
    </section>
    <section class="panel flat" style="padding:16px;margin-bottom:14px"><h2>Website</h2>
      <p class="dim" style="margin-top:0">One file with everything inside (text, styles, fonts, photos). Upload it to any web host as <b>index.html</b>, or open it on any device. It works without Core 43.</p>
      <div class="row"><button class="btn silver wrap" type="button" data-html>${icon('download')}Download ${esc(file)}.html</button><button class="btn" type="button" data-copyall>${icon('copy')}Copy full HTML</button></div>
      <p class="help dim" data-size></p>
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

  bind($('[data-siteform]', root), p, () => { ctx.change(); paintSerp(); });
  bind($('[data-seoform]', root), p, () => { ctx.change(); paintSerp(); });
  // Length meters: Google shows about 60 characters of a title and about 155 of a description.
  function meter(n, lo, hi) { return n === 0 ? 'Using the automatic text.' : n < lo ? `${n} characters. A little short; aim for ${lo}–${hi}.` : n > hi ? `${n} characters. Google will cut it off after about ${hi}.` : `${n} characters. Good length.`; }
  function paintSerp() {
    const t = page.seo.title.trim(), d = page.seo.description.trim();
    $('[data-count="t"]', root).textContent = meter(t.length, 30, 60);
    $('[data-count="d"]', root).textContent = meter(d.length, 70, 155);
    const title = seoTitle(p, page), desc = seoDescription(p, page);
    $('[data-serp-url]', root).textContent = (p.site.domain || 'your-new-site.com').replace(/^https?:\/\//, '').replace(/\/$/, '');
    $('[data-serp-t]', root).textContent = title.length > 60 ? title.slice(0, 58) + '…' : title;
    $('[data-serp-d]', root).textContent = desc.length > 158 ? desc.slice(0, 155) + '…' : desc;
  }
  paintSerp();
  root.addEventListener('click', async (e) => {
    if (e.target.closest('[data-html]')) {
      const html = await busy(buildSite(p, { mode: 'export' }));
      download(`${file}.html`, html, 'text/html'); $('[data-size]', root).textContent = `File size: ${bytes(new Blob([html]).size)}.`;
      toast('Website downloaded');
    }
    if (e.target.closest('[data-copyall]')) { const html = await busy(buildSite(p, { mode: 'export' })); toast(await copyText(html) ? 'Full HTML copied' : 'Copy failed. Use Download instead.'); }
    if (e.target.closest('[data-copysec]')) { const html = await buildSection(p, $('#secpick', root).value); toast(await copyText(html) ? 'Section HTML copied' : 'Copy failed. Your browser blocked the clipboard.'); }
    if (e.target.closest('[data-json]')) { const j = await busy(exportProjectJson(p)); download(`${file}-core43-project.json`, JSON.stringify(j), 'application/json'); toast('Project file downloaded'); }
    if (e.target.closest('[data-csv]')) { download(`${file}-data.csv`, '﻿' + toCsv(projectCsvRows(p)), 'text/csv'); toast('CSV downloaded'); }
  });
}
