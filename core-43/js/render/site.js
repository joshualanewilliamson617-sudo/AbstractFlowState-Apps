// Client site renderer, shared by the live preview and every export, so what Lane sees is what ships.
// renderSite() returns one complete, self-contained HTML document.
import { esc, formatPhone, telHref, isEmail, normalizeUrl, midSentence, slugify } from '../core/util.js';
import { catById } from '../core/models.js';
import { BLOCKS, mainAction, socialLinks } from '../templates/blocks.js';
import { siteCss } from './site-css.js';
import { resolvePalette } from '../kits/color.js';
import { RUNTIME_JS } from './runtime.js';
import { cookieBar } from '../templates/blocks-phase4.js';

// ---------- Output guards: whatever is stored, only safe values reach the HTML ----------
const isTime = (t) => typeof t === 'string' && /^([01]\d|2[0-3]):[0-5]\d$/.test(t);
const SAFE_ID = /^[A-Za-z0-9_-]{1,64}$/;
const IMG_URL = /^(?:images\/[A-Za-z0-9_-]{1,64}\.(?:webp|jpg|png|gif)|data:image\/(?:png|jpeg|webp|gif);base64,[A-Za-z0-9+/=]+|blob:[A-Za-z0-9:/._%-]+)$/;
/** An image URL Core 43 made itself (an embedded image), or '' for anything else. */
export const safeImgUrl = (u) => (typeof u === 'string' && IMG_URL.test(u) ? u : '');
const dim = (n, d) => { const v = Math.round(Number(n)); return Number.isFinite(v) && v > 0 && v <= 10000 ? v : d; };
/** Custom CSS can't close the <style> tag or open HTML. */
export const safeCss = (css) => String(css || '').replace(/<\/?(style|script)/gi, '/* blocked */').replace(/<!--|-->/g, '');
/** Editor-only data-edit attributes are removed from published HTML. */
const stripEditorAttrs = (html) => html.replace(/ data-edit="[^"]*"/g, '');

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
export function renderSite(project, { kit, assets = new Map(), fontCss = '', mode = 'export', profile = null, pageId = null, page: pageObj = null } = {}) {
  const page = pageObj || project.pages.find(p => p.id === pageId) || project.pages[0];
  const ctx = makeCtx(project, { kit, assets, mode, profile, page });
  const parts = [];
  const navItems = [];
  const usedIds = new Set();
  let chrome = { callbar: '', footer: '' };
  page.sections.forEach((raw, i) => {
    if (raw.hidden) return;
    // Section ids go into HTML ids and labels; anything unusual is replaced (defense against crafted files).
    const sec = SAFE_ID.test(raw.id) ? raw : { ...raw, id: `s${i}` };
    const blk = Object.hasOwn(BLOCKS, sec.type) ? BLOCKS[sec.type] : null; if (!blk) return;
    let html = '';
    try { html = blk.render.call(blk, ctx, sec) || ''; } catch (e) { console.error('Block failed', sec.type, e); html = ''; }
    if (!html) return;
    html = styleSection(html, sec, blk);
    if (blk.chrome) { chrome[sec.type] = html; return; }
    // Two sections with the same anchor on one page: the second gets its own (#faq, #faq-2).
    const first = /^\s*<[a-z]+\b[^>]*?\sid="([^"]+)"/i.exec(html);
    if (first) { let id = first[1], n = 2; while (usedIds.has(id)) id = `${first[1]}-${n++}`; usedIds.add(id); if (id !== first[1]) html = html.replace(`id="${first[1]}"`, `id="${id}"`); }
    const navLabel = String(sec.style?.navLabel || '').trim().slice(0, 30) || blk.nav;
    if (navLabel && first && sec.style?.inNav !== false && !html.includes(' c43-empty')) { const id = /^\s*<[a-z]+\b[^>]*?\sid="([^"]+)"/i.exec(html)?.[1]; if (id && id !== 'top' && !navItems.some(n => n.href === '#' + id)) navItems.push({ href: '#' + id, label: navLabel }); }
    parts.push(mode === 'preview' ? `<div data-sec="${esc(sec.id)}">${html}</div>` : html);
  });
  // Every page needs exactly one H1 (SEO, screen readers). If the hero is hidden, add a hidden one.
  if (!parts.some(h => h.includes('<h1'))) parts.unshift(`<h1 class="sr">${esc([project.business.name, project.business.tagline].filter(Boolean).join(': ') || 'Welcome')}</h1>`);
  const head = headHtml(project, ctx, page);
  const multi = isMultiPage(project);
  const nav = multi ? pageNav(project, page) : navItems.slice(0, 6);
  const header = headerHtml(ctx, nav, { home: multi && page !== project.pages[0] ? 'index.html' : '#top' });
  const concept = mode === 'concept' ? `<div class="concept" role="note">Concept by Core 43 · a preview of a possible new website, not ${esc(project.business.name || 'this business')}'s live site</div>` : '';
  const css = siteCss(kit, { dark: !!project.site.darkMode, customCss: project.site.customCssReview ? '' : safeCss(project.site.customCss) });
  const out = `<!DOCTYPE html>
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
${cookieBar(project)}${chrome.callbar}
<script>${RUNTIME_JS}</script>
</body>
</html>`;
  const linked = multi ? crossPageLinks(out, project, page, usedIds) : out;
  return mode === 'preview' ? linked : stripEditorAttrs(linked);
}

// ---------- Section styles (Sections tab): background, spacing, alignment, hide on phone/computer ----------
export const SECTION_BG = { '': 'Automatic', base: 'Page color', surface: 'Soft panel', tint: 'Light tint', primary: 'Main color', secondary: 'Dark color' };
function styleSection(html, sec, blk) {
  const st = sec.style || {}, cls = [];
  if (blk.styleable !== false && !blk.chrome && st.bg && Object.hasOwn(SECTION_BG, st.bg)) cls.push('bg-' + st.bg);
  if (st.pad === 's' || st.pad === 'l') cls.push('pad-' + st.pad);
  if (st.align === 'center') cls.push('ta-c');
  if (st.hidePhone) cls.push('hide-sm');
  if (st.hideDesktop) cls.push('hide-lg');
  if (!cls.length) return html;
  return html.replace(/^(\s*<(?:section|div|nav|footer)\b)([^>]*)>/, (m, open, attrs) => {
    attrs = /\sclass="/.test(attrs) ? attrs.replace(/\sclass="([^"]*)"/, (mm, c) => ` class="${c} ${cls.join(' ')}"`) : attrs + ` class="${cls.join(' ')}"`;
    return open + attrs + '>';
  });
}

// ---------- Multi-page sites ----------
export const pageFile = (pg, project) => (pg === project.pages[0] || pg.slug === 'index' ? 'index.html' : `${pg.slug}.html`);
/** A site is multi-page when any page besides home is in the menu or exists at all. */
export const isMultiPage = (project) => project.pages.length > 1;
function pageNav(project, page) {
  return project.pages.filter((pg, i) => i === 0 || pg.inNav !== false).slice(0, 7)
    .map(pg => ({ href: pageFile(pg, project), label: String(pg.navLabel || pg.name || 'Page').slice(0, 30), current: pg === page }));
}
/** Buttons like "Get a quote" point at #contact. When that section lives on another page, send them there. */
function crossPageLinks(html, project, page, here) {
  const where = new Map();
  for (const pg of project.pages) {
    if (pg === page) continue;
    for (const s of pg.sections || []) {
      if (s.hidden) continue; const b = Object.hasOwn(BLOCKS, s.type) ? BLOCKS[s.type] : null;
      if (b?.anchor && !where.has(b.anchor)) where.set(b.anchor, pageFile(pg, project));
      const own = slugify(s.style?.anchor || ''); if (own && !where.has(own)) where.set(own, pageFile(pg, project));
    }
  }
  return html.replace(/href="#([a-z0-9_-]+)"/gi, (m, id) => (here.has(id) || id === 'top' || id === 'main' || !where.has(id) ? m : `href="${where.get(id)}#${id}"`));
}

export function makeCtx(project, { kit, assets = new Map(), mode = 'export', profile = null, page = null }) {
  const cat = catById(project.category);
  const ctx = {
    project, kit, mode, page: page || project.pages[0], biz: project.business, pal: resolvePalette(kit.palette), catGroup: cat.group,
    creditUrl: normalizeUrl(profile?.website || ''),
    asset: (id) => (id ? assets.get(id) : null),
    hasAsset: (id) => !!(id && safeImgUrl(assets.get(id)?.url)),
    /** <img> with real width/height (no layout shift), lazy unless eager. */
    img(id, { eager = false, sizes = '100vw', alt } = {}) {
      const a = id && assets.get(id); const url = safeImgUrl(a?.url); if (!url) return '';
      const altText = alt != null && alt !== '' ? alt : (a.alt || '');
      return `<img src="${url}" width="${dim(a.width, 1200)}" height="${dim(a.height, 800)}" alt="${esc(altText)}" sizes="${esc(sizes)}" decoding="async"${eager ? ' fetchpriority="high"' : ' loading="lazy"'}>`;
    },
  };
  return ctx;
}

function headerHtml(ctx, nav, { home = '#top' } = {}) {
  const b = ctx.biz, tel = telHref(b.phone), a = mainAction(ctx);
  const logo = ctx.project.logoAssetId && ctx.hasAsset(ctx.project.logoAssetId)
    ? ctx.img(ctx.project.logoAssetId, { eager: true, alt: b.name ? `${b.name} logo` : 'Logo', sizes: '160px' }).replace(' fetchpriority="high"', '')
    : '';
 const links = nav.map(n => `<a href="${esc(n.href)}"${n.current ? ' aria-current="page"' : ''}>${esc(n.label)}</a>`).join('');
  const hd = ctx.project.site.header || {};
  const callOrAct = hd.showCall === false ? '' : tel ? `<a class="btn btn-cta hdr-call" href="tel:${tel}">Call ${esc(formatPhone(b.phone))}</a>` : (a.kind !== 'contact' ? `<a class="btn btn-cta hdr-call" href="${esc(a.href)}">${esc(a.label)}</a>` : '');
  return `<header class="hdr${hd.sticky === false ? ' static' : ''}"><div class="wrap"><a class="logo" href="${esc(home)}">${logo}<span${logo ? ' class="sr"' : ''}>${esc(b.name || 'Business name')}</span></a>
  ${links ? `<nav class="nav" aria-label="Main">${links}</nav>` : ''}${callOrAct}
  ${links ? `<button class="menu-btn" type="button" aria-expanded="false" aria-controls="mnav" aria-label="Menu"><svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 7h16M4 12h16M4 17h16"/></svg></button>` : ''}</div>
  ${links ? `<nav class="mnav" id="mnav" aria-label="Mobile"><div class="wrap">${links}</div></nav>` : ''}</header>`;
}

// ---------- SEO ----------
export function seoTitle(project, page) {
  if (page?.seo?.title) return page.seo.title;
  if (page && project.pages && page !== project.pages[0] && page.slug !== 'index' && page.name) return `${page.name} | ${project.business.name || 'Business'}`.slice(0, 70);
  const b = project.business, cat = catById(project.category).label.replace(/\s*\(.*\)/, '').replace(/ \/.*$/, '');
  const where = [b.address.city, b.address.state].filter(Boolean).join(', ');
  return [b.name || 'Business', [cat, where && `in ${where}`].filter(Boolean).join(' ')].filter(Boolean).join(' | ').slice(0, 70);
}
export function seoDescription(project, page) {
  if (page?.seo?.description) return page.seo.description;
  const b = project.business, svc = project.services.filter(s => s.name).slice(0, 3).map(s => midSentence(s.name));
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
    s.openingHoursSpecification = b.hours.filter(h => !h.closed && isTime(h.open) && isTime(h.close) && D[h.day]).map(h => ({ '@type': 'OpeningHoursSpecification', dayOfWeek: D[h.day], opens: h.open, closes: h.close }));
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
  const robots = ctx.mode === 'concept' || page?.noindex ? '<meta name="robots" content="noindex,nofollow">' : '';
  const isHome = !page || page === project.pages[0] || page.slug === 'index';
  const pageUrl = url ? (isHome ? `${url}/` : `${url}/${page.slug}.html`) : '';
  const theme = ctx.pal.primary;
  const favUrl = project.logoAssetId ? safeImgUrl(ctx.asset(project.logoAssetId)?.url) : '';
  const fav = favUrl ? `<link rel="icon" href="${favUrl}">` : '';
  // A share picture only works as a full web address, so it needs the domain and a photo saved as a file.
  const heroUrl = safeImgUrl(ctx.asset(project.heroAssetId || project.gallery?.[0])?.url);
  const ogImage = url && heroUrl.startsWith('images/') ? `${url}/${heroUrl}` : '';
  return `<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
${robots}${pageUrl && !page?.noindex ? `<link rel="canonical" href="${esc(pageUrl)}">` : ''}
<meta name="theme-color" content="${theme}">
<meta property="og:type" content="website">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(desc)}">
${pageUrl ? `<meta property="og:url" content="${esc(pageUrl)}">` : ''}
<meta property="og:site_name" content="${esc(project.business.name || '')}">
${ogImage ? `<meta property="og:image" content="${esc(ogImage)}">\n` : ''}<meta name="twitter:card" content="${ogImage ? 'summary_large_image' : 'summary'}">
${fav}
<script type="application/ld+json">${schema}</script>`;
}

/** One section as a small standalone HTML document (for "Copy section HTML"). */
export function sectionDocument(project, secId, { kit, assets, profile }) {
  const ctx = makeCtx(project, { kit, assets, mode: 'export', profile });
  for (const page of project.pages) {
    const sec = page.sections.find(s => s.id === secId); if (!sec) continue;
    const blk = Object.hasOwn(BLOCKS, sec.type) ? BLOCKS[sec.type] : null;
    const html = stripEditorAttrs(blk?.render.call(blk, ctx, SAFE_ID.test(sec.id) ? sec : { ...sec, id: 'sec' }) || '');
    return `<!-- ${esc(BLOCKS[sec.type]?.label || sec.type)} section from Core 43. Fonts: ${esc(kit.fonts.heading)} + ${esc(kit.fonts.body)} -->
<style>${siteCss(kit, { dark: !!project.site.darkMode })}</style>
${html}
<script>${RUNTIME_JS}</script>`;
  }
  return '';
}
