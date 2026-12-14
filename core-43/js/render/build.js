// Gathers everything a render needs (kit, images, fonts, profile) and produces site HTML.
import { renderSite, sectionDocument, pageFile } from './site.js';
import { normalizeUrl } from '../core/util.js';
import { getKit } from '../core/repo.js';
import { assetMap } from '../core/assets.js';
import { embeddedFontCss } from '../kits/fonts.js';
import { state } from '../core/store.js';

export async function buildSite(project, { mode = 'export', kit = null, pageId = null } = {}) {
  const k = kit || await getKit(project.kitId);
  const [assets, fontCss] = await Promise.all([assetMap(project), embeddedFontCss([k.fonts.heading, k.fonts.body])]);
  return renderSite(project, { kit: k, assets, fontCss, mode, profile: state.profile, pageId });
}

export async function buildSection(project, secId) {
  const kit = await getKit(project.kitId);
  return sectionDocument(project, secId, { kit, assets: await assetMap(project), profile: state.profile });
}

// ---------- Whole site as files (ZIP export) ----------
const EXT = { 'image/webp': 'webp', 'image/jpeg': 'jpg', 'image/png': 'png', 'image/gif': 'gif' };

/** The 404 page: same header and footer, a short message and a way home. Never indexed. */
export function notFoundPage(project) {
  const id = () => 'nf' + Math.random().toString(36).slice(2, 9);
  return { id: '404', name: 'Page not found', slug: '404', inNav: false, noindex: true, kind: '', seo: { title: `Page not found | ${project.business?.name || 'Website'}`, description: 'This page could not be found.' },
    sections: [
      { id: id(), type: 'callbar', variant: 'a', hidden: false, data: {}, style: {} },
      { id: id(), type: 'pagehead', variant: 'a', hidden: false, data: { eyebrow: '404', title: 'Page not found', intro: 'That page moved or never existed. The links above still work.' }, style: {} },
      { id: id(), type: 'band', variant: 'b', hidden: false, data: {}, style: {} },
      { id: id(), type: 'footer', variant: 'a', hidden: false, data: {}, style: {} },
    ] };
}

/** sitemap.xml for pages Google may show. Needs the site's web address. */
export function sitemapXml(project, url, today = new Date().toISOString().slice(0, 10)) {
  const locs = project.pages.filter(pg => !pg.noindex).map((pg, i) => (i === 0 ? `${url}/` : `${url}/${pg.slug}.html`));
  const x = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${locs.map(l => `  <url><loc>${x(l)}</loc><lastmod>${today}</lastmod></url>`).join('\n')}\n</urlset>\n`;
}
export function robotsTxt(url) { return `User-agent: *\nAllow: /\n${url ? `\nSitemap: ${url}/sitemap.xml\n` : ''}`; }

/**
 * Every file of the finished site: one .html per page, 404.html, images/ (saved once, shared by
 * all pages), robots.txt and, when the web address is known, sitemap.xml.
 */
export async function buildSiteFiles(project) {
  const kit = await getKit(project.kitId);
  const [assets, fontCss] = await Promise.all([assetMap(project), embeddedFontCss([kit.fonts.heading, kit.fonts.body])]);
  const files = [], linked = new Map();
  for (const [id, a] of assets) {
    const m = /^data:(image\/(?:png|jpeg|webp|gif));base64,(.+)$/.exec(a.url || '');
    if (!m || !/^[A-Za-z0-9_-]{1,64}$/.test(id)) { linked.set(id, a); continue; }
    const name = `images/${id}.${EXT[m[1]]}`;
    files.push({ name, data: base64Bytes(m[2]) });
    linked.set(id, { ...a, url: name });
  }
  const opts = { kit, assets: linked, fontCss, mode: 'export', profile: state.profile };
  for (const pg of project.pages) files.unshift({ name: pageFile(pg, project), data: renderSite(project, { ...opts, page: pg }) });
  const url = normalizeUrl(project.site.domain || '');
  let nf = renderSite(project, { ...opts, page: notFoundPage(project) });
  // A 404 page is shown at any address, so its links and images need the site root.
  if (url) nf = nf.replace('<head>\n', `<head>\n<base href="${url}/">\n`);
  files.push({ name: '404.html', data: nf }, { name: 'robots.txt', data: robotsTxt(url) });
  if (url) files.push({ name: 'sitemap.xml', data: sitemapXml(project, url) });
  files.sort((a, b) => (a.name === 'index.html' ? -1 : b.name === 'index.html' ? 1 : 0));
  return files;
}
function base64Bytes(b64) {
  const bin = atob(b64), out = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
  return out;
}
