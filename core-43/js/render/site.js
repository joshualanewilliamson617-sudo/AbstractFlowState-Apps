// Client site renderer, shared by the live preview and every export, so what Lane sees is what ships.
// renderSite() returns one complete, self-contained HTML document.
import { esc, formatPhone, telHref, isEmail, normalizeUrl } from '../core/util.js';
import { catById } from '../core/models.js';
import { BLOCKS, mainAction, socialLinks } from '../templates/blocks.js';
import { siteCss } from './site-css.js';
import { resolvePalette } from '../kits/color.js';
import { RUNTIME_JS } from './runtime.js';

/**
 * @param {object} project
 * @param {object} o
 * @param {object} o.kit          style kit
 * @param {Map}    o.assets       id -> {url, width, height, alt, caption}
 * @param {string} o.fontCss      @font-face CSS (embedded fonts)
 * @param {'preview'|'export'|'concept'} [o.mode]
 * @param {object} [o.profile]    Lane's profile (for the credit link)
 * @param {string} [o.pageId]
 */
export function renderSite(project, { kit, assets = new Map(), fontCss = '', mode = 'export', profile = null, pageId = null } = {}) {
  const ctx = makeCtx(project, { kit, assets, mode, profile });
  const page = project.pages.find(p => p.id === pageId) || project.pages[0];
  const parts = [];
  const navItems = [];
  let chrome = { callbar: '', footer: '' };
  for (const sec of page.sections) {
    if (sec.hidden) continue;
    const blk = BLOCKS[sec.type]; if (!blk) continue;
    let html = '';
    try { html = blk.render.call(blk, ctx, sec) || ''; } catch (e) { console.error('Block failed', sec.type, e); html = ''; }
    if (!html) continue;
    if (blk.chrome) { chrome[sec.type] = html; continue; }
    if (blk.nav) { const id = /id="([^"]+)"/.exec(html)?.[1]; if (id && !navItems.some(n => n.id === id)) navItems.push({ id, label: blk.nav }); }
    parts.push(mode === 'preview' ? `<div data-sec="${esc(sec.id)}">${html}</div>` : html);
  }
  const head = headHtml(project, ctx, page);
  const header = headerHtml(ctx, navItems.slice(0, 5));
  const concept = mode === 'concept' ? `<div class="concept" role="note">Concept by Core 43 · a preview of a possible new website, not ${esc(project.business.name || 'this business')}'s live site</div>` : '';
  const css = siteCss(kit, { dark: !!project.site.darkMode, customCss: project.site.customCss });
  return `<!DOCTYPE html>
<html lang="en">
<head>
${head}
<style>${fontCss}
${css}</style>
</head>
<body>
<a class="skip" href="#main">Skip to content</a>
${concept}${header}
<main id="main">
${parts.join('\n')}
</main>
${chrome.footer}
${chrome.callbar}
<script>${RUNTIME_JS}</script>
</body>
</html>`;
}

export function makeCtx(project, { kit, assets = new Map(), mode = 'export', profile = null }) {
  const cat = catById(project.category);
  const ctx = {
    project, kit, mode, biz: project.business, pal: resolvePalette(kit.palette), catGroup: cat.group,
    creditUrl: normalizeUrl(profile?.website || ''),
    asset: (id) => (id ? assets.get(id) : null),
    hasAsset: (id) => !!(id && assets.get(id)?.url),
    /** <img> with real width/height (no layout shift), lazy unless eager. */
    img(id, { eager = false, sizes = '100vw', alt } = {}) {
      const a = id && assets.get(id); if (!a?.url) return '';
      const altText = alt != null && alt !== '' ? alt : (a.alt || '');
      return `<img src="${a.url}" width="${a.width || 1200}" height="${a.height || 800}" alt="${esc(altText)}" sizes="${sizes}" decoding="async"${eager ? ' fetchpriority="high"' : ' loading="lazy"'}>`;
    },
  };
  return ctx;
}

function headerHtml(ctx, nav) {
  const b = ctx.biz, tel = telHref(b.phone), a = mainAction(ctx);
  const logo = ctx.project.logoAssetId && ctx.hasAsset(ctx.project.logoAssetId)
    ? ctx.img(ctx.project.logoAssetId, { eager: true, alt: b.name ? `${b.name} logo` : 'Logo', sizes: '160px' }).replace(' fetchpriority="high"', '')
    : '';
  const links = nav.map(n => `<a href="#${esc(n.id)}">${esc(n.label)}</a>`).join('');
  const callOrAct = tel ? `<a class="btn btn-cta hdr-call" href="tel:${tel}">Call ${esc(formatPhone(b.phone))}</a>` : (a.kind !== 'contact' ? `<a class="btn btn-cta hdr-call" href="${esc(a.href)}">${esc(a.label)}</a>` : '');
  return `<header class="hdr"><div class="wrap"><a class="logo" href="#top">${logo}<span${logo ? ' class="sr"' : ''}>${esc(b.name || 'Business name')}</span></a>
  ${links ? `<nav class="nav" aria-label="Main">${links}</nav>` : ''}${callOrAct}
  ${links ? `<button class="menu-btn" type="button" aria-expanded="false" aria-controls="mnav" aria-label="Menu"><svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 7h16M4 12h16M4 17h16"/></svg></button>` : ''}</div>
  ${links ? `<nav class="mnav" id="mnav" aria-label="Mobile"><div class="wrap">${links}</div></nav>` : ''}</header>`;
}

// ---------- SEO ----------
export function seoTitle(project, page) {
  if (page?.seo?.title) return page.seo.title;
  const b = project.business, cat = catById(project.category).label.replace(/\s*\(.*\)/, '').replace(/ \/.*$/, '');
  const where = [b.address.city, b.address.state].filter(Boolean).join(', ');
  return [b.name || 'Business', [cat, where && `in ${where}`].filter(Boolean).join(' ')].filter(Boolean).join(' | ').slice(0, 70);
}
export function seoDescription(project, page) {
  if (page?.seo?.description) return page.seo.description;
  const b = project.business, svc = project.services.filter(s => s.name).slice(0, 3).map(s => s.name.toLowerCase());
  const where = b.serviceArea.length ? b.serviceArea.slice(0, 3).join(', ') : [b.address.city, b.address.state].filter(Boolean).join(', ');
  let d = [b.tagline, svc.length ? `${b.name || 'We'} offer${b.name ? 's' : ''} ${svc.join(', ')}` : '', where ? `Serving ${where}` : '', b.phone ? `Call ${formatPhone(b.phone)}` : ''].filter(Boolean).join('. ');
  if (d.length > 158) d = d.slice(0, 155).replace(/\s+\S*$/, '') + '…';
  return d + (d && !/[.…]$/.test(d) ? '.' : '');
}

/** schema.org LocalBusiness JSON-LD from real business info only. No ratings are marked up. */
export function localBusinessSchema(project, { url = '', imageUrl = '' } = {}) {
  const b = project.business, cat = catById(project.category);
  const s = { '@context': 'https://schema.org', '@type': cat.schema, name: b.name || undefined, description: b.tagline || b.about?.slice(0, 300) || undefined };
  if (url) s.url = url;
  if (b.phone) s.telephone = telHref(b.phone) || b.phone;
  if (isEmail(b.email)) s.email = b.email.trim();
  if (imageUrl) s.image = imageUrl;
  if (b.address.city) {
    s.address = { '@type': 'PostalAddress', addressLocality: b.address.city, addressRegion: b.address.state || undefined, postalCode: b.address.zip || undefined, addressCountry: 'US' };
    if (b.showAddress && b.address.street) s.address.streetAddress = b.address.street;
  }
  if (b.serviceArea.length) s.areaServed = b.serviceArea.map(n => ({ '@type': 'City', name: n }));
  if (b.open247) s.openingHoursSpecification = [{ '@type': 'OpeningHoursSpecification', dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'], opens: '00:00', closes: '23:59' }];
  else if (b.hours.some(h => !h.closed)) {
    const D = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
    s.openingHoursSpecification = b.hours.filter(h => !h.closed && h.open && h.close).map(h => ({ '@type': 'OpeningHoursSpecification', dayOfWeek: D[h.day], opens: h.open, closes: h.close }));
  }
  const same = socialLinks(b).map(l => l.url); if (same.length) s.sameAs = same;
  const svcs = project.services.filter(x => x.name);
  if (svcs.length) s.hasOfferCatalog = { '@type': 'OfferCatalog', name: 'Services', itemListElement: svcs.map(x => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name: x.name, description: x.description || undefined } })) };
  return JSON.parse(JSON.stringify(s)); // drops undefined
}

function headHtml(project, ctx, page) {
  const title = seoTitle(project, page), desc = seoDescription(project, page);
  // The address the NEW site will live at (Export tab). The business's old website is never used here.
  const url = normalizeUrl(project.site.domain || '');
  const schema = JSON.stringify(localBusinessSchema(project, { url })).replace(/</g, '\\u003c');
  const robots = ctx.mode === 'concept' ? '<meta name="robots" content="noindex,nofollow">' : '';
  const theme = ctx.pal.primary;
  const fav = project.logoAssetId && ctx.asset(project.logoAssetId)?.url ? `<link rel="icon" href="${ctx.asset(project.logoAssetId).url}">` : '';
  return `<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
${robots}${url ? `<link rel="canonical" href="${esc(url)}/">` : ''}
<meta name="theme-color" content="${theme}">
<meta property="og:type" content="website">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(desc)}">
${url ? `<meta property="og:url" content="${esc(url)}/">` : ''}
<meta name="twitter:card" content="summary">
${fav}
<script type="application/ld+json">${schema}</script>`;
}

/** One section as a small standalone HTML document (for "Copy section HTML"). */
export function sectionDocument(project, secId, { kit, assets, profile }) {
  const ctx = makeCtx(project, { kit, assets, mode: 'export', profile });
  for (const page of project.pages) {
    const sec = page.sections.find(s => s.id === secId); if (!sec) continue;
    const html = BLOCKS[sec.type]?.render.call(BLOCKS[sec.type], ctx, sec) || '';
    return `<!-- ${esc(BLOCKS[sec.type]?.label || sec.type)} section from Core 43. Fonts: ${esc(kit.fonts.heading)} + ${esc(kit.fonts.body)} -->
<style>${siteCss(kit, { dark: !!project.site.darkMode })}</style>
${html}
<script>${RUNTIME_JS}</script>`;
  }
  return '';
}
