// Site health check: what would hurt the site (fix) or make it better (tip), page by page.
// Pure: give it the project and its asset map; nothing here touches the screen or storage.
import { telHref } from '../core/util.js';
import { BLOCKS, videoEmbed, todayIso, featureItems } from '../templates/blocks.js';
import { seoTitle, seoDescription, pageFile } from '../render/site.js';

export function siteHealth(p, assets = new Map(), today = todayIso()) {
  const b = p.business, out = [];
  const fix = (text, page) => out.push({ level: 'fix', text, page: page?.name || '' });
  const tip = (text, page) => out.push({ level: 'tip', text, page: page?.name || '' });
  const multi = p.pages.length > 1;

  // Business basics
  if (!b.name) fix('No business name.');
  if (!telHref(b.phone)) fix('No valid phone number, so there is no Call button.');
  if (!b.open247 && !b.byAppointment && !b.hours?.some(h => !h.closed)) tip('No opening hours.');
  if (!p.services?.some(s => s.name) && !p.menu?.some(c => c.items?.length)) tip('No services or menu items.');
  const used = [p.heroAssetId, ...(p.gallery || [])].filter(Boolean);
  const noAlt = used.filter(id => assets.get(id) && !assets.get(id).alt).length;
  if (noAlt) tip(`${noAlt} photo${noAlt > 1 ? 's have' : ' has'} no alt text (needed for screen readers and Google).`);

  // Where each page and jump link lives, for checking links.
  const files = new Set(p.pages.map(pg => pageFile(pg, p)));
  const anchors = new Set(['top', 'main']);
  let hasForm = false;
  for (const pg of p.pages) for (const s of pg.sections) {
    if (s.hidden) continue;
    const B = Object.hasOwn(BLOCKS, s.type) ? BLOCKS[s.type] : null;
    if (B?.anchor) anchors.add(B.anchor);
    if (s.style?.anchor) anchors.add(String(s.style.anchor).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, ''));
    if (s.type === 'contact') hasForm = true;
  }
  if (hasForm && !b.email) fix('The contact form has no email to send to, so it opens the visitor\'s email app with no address.');
  const linked = new Set();
  const checkLink = (raw, pg, what) => {
    const v = String(raw || '').trim(); if (!v) return;
    const m = /^(?:([a-z0-9-]+\.html))?(?:#([\w-]*))?$/i.exec(v);
    if (!m || /^(https?:|tel:|mailto:)/i.test(v)) return;
    if (m[1]) { if (!files.has(m[1].toLowerCase())) fix(`${what} links to ${m[1]}, but there is no page with that address.`, pg); else linked.add(m[1].toLowerCase()); }
    if (m[2] && !anchors.has(m[2].toLowerCase())) fix(`${what} links to #${m[2]}, but no section has that name.`, pg);
  };

  const titles = new Map();
  p.pages.forEach((pg, i) => {
    const visible = pg.sections.filter(s => !s.hidden && Object.hasOwn(BLOCKS, s.type));
    const content = visible.filter(s => !BLOCKS[s.type].chrome && s.type !== 'divider');
    if (!content.length) fix('This page has no sections to show.', pg);
    if (multi && i > 0 && !visible.some(s => s.type === 'footer')) tip('This page has no footer, so it has no contact details at the bottom.', pg);
    const t = seoTitle(p, pg), d = seoDescription(p, pg);
    if (t.length > 65) tip(`The Google title is ${t.length} letters; Google cuts it off after about 60.`, pg);
    if (d.length > 170) tip(`The Google description is ${d.length} letters; Google cuts it off after about 155.`, pg);
    if (!pg.noindex) { if (titles.has(t)) fix(`Same Google title as the ${titles.get(t)} page. Give each page its own.`, pg); else titles.set(t, pg.name); }
    if (i > 0 && pg.inNav === false && !pg.noindex && pg.kind !== 'privacy') linked.has(pageFile(pg, p)) || out.push({ level: 'tip', text: 'This page is not in the menu. Make sure a button links to it, or visitors can\'t find it.', page: pg.name, late: pageFile(pg, p) });

    for (const s of visible) {
      const B = BLOCKS[s.type], d = s.data || {};
      if (s.type === 'html' && d.review) fix('A Custom HTML section from an imported file is waiting for your OK. It stays hidden until you approve it.', pg);
      if (s.type === 'html' && !d.review && /<script\b[^>]*\bsrc=["']?http:/i.test(d.code || '')) fix('Custom HTML loads a script over http, which browsers block. Use the https address.', pg);
      if (s.type === 'video' && d.url && !videoEmbed(d.url)) fix('The video link is not a YouTube or Vimeo link, so the video does not show.', pg);
      if (s.type === 'video' && !d.url) tip('The video section has no link yet, so it is hidden.', pg);
      if (s.type === 'imagetext' && !d.photoAssetId) tip('A Photo + text section has no photo.', pg);
      if (s.type === 'imagetext' && d.photoAssetId && assets.get(d.photoAssetId) && !assets.get(d.photoAssetId).alt) tip('A Photo + text photo has no alt text.', pg);
      if (s.type === 'features' && !featureItems(d.items).length) tip('The highlights section has no items, so it is hidden.', pg);
      if (s.type === 'coupon' && d.expires && d.expires < today) tip('The special offer has ended, so it is hidden. Change the date or remove it.', pg);
      if (s.type === 'coupon' && !d.title) tip('The special offer has no headline, so it is hidden.', pg);
      if (s.type === 'events') { const ev = (Array.isArray(d.items) ? d.items : []).filter(e => e?.title && e?.date); if (!ev.length) tip('The events section has no events, so it is hidden.', pg); else if (ev.every(e => e.date < today)) tip('Every event has passed. Visitors see "No upcoming events".', pg); }
      if (s.type === 'notice' && d.until && d.until < today) tip('The announcement bar\'s end date has passed, so it is hidden.', pg);
      if (s.type === 'text' && d.template) fix('The privacy policy is still the starting template. Read it and change anything that isn\'t true, then press "I\'ve checked it" on the Pages tab.', pg);
      if (s.type === 'imagetext' || s.type === 'notice') checkLink(d.link, pg, B.label);
    }
  });
  // Pages only reachable from a button: now that every link is known, drop the ones that are linked.
  for (let i = out.length - 1; i >= 0; i--) if (out[i].late) { if (linked.has(out[i].late)) out.splice(i, 1); else delete out[i].late; }
  if (hasForm && !p.pages.some(pg => pg.kind === 'privacy')) tip('The site has a contact form but no privacy page. Add one from the Pages tab.');
  if (p.site.customCssReview && String(p.site.customCss || '').trim()) tip('Custom CSS from an imported file is off until you turn it on (Pages tab).');
  if (multi && !p.site.domain) tip('Add the site\'s web address below so Google gets a sitemap and the right address for each page.');
  return out;
}
