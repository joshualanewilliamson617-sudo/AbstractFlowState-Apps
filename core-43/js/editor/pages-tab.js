// Pages tab: the site's pages (Home is always first and is index.html), each with its own sections.
// Add a page from a starting layout, rename it, change its web address, hide it from the menu or
// from Google, reorder, delete with undo. Also the header and footer settings and custom CSS.
import { $, toast, dialog, bind, textField, areaField, switchField, checkField } from '../ui/dom.js';
import { icon } from '../ui/icons.js';
import { esc, uid, slugify } from '../core/util.js';
import { fixSlugs, RESERVED_SLUGS } from '../core/models.js';
import { BLOCKS } from '../templates/blocks.js';
import { pageFile } from '../render/site.js';
import { previewPage, showPage } from '../projects/workspace.js';

const sec = (type, data = {}, variant) => ({ id: uid(), type, variant: variant || Object.keys(BLOCKS[type].variants)[0], hidden: false, data, style: {} });

/** Starting layouts for a new page. Every page keeps the call bar and footer so phones can always call. */
export const PAGE_TEMPLATES = {
  services: { name: 'Services', about: 'Your services with prices, why choose you, and a call button.', blocks: ['pagehead', 'services', 'features', 'testimonials', 'band'] },
  about: { name: 'About', about: 'Your story, your team and what customers say.', blocks: ['pagehead', 'about', 'team', 'testimonials', 'band'] },
  contact: { name: 'Contact', about: 'The contact form, hours, map and towns you serve.', blocks: ['pagehead', 'contact', 'hours', 'area'] },
  menu: { name: 'Menu', about: 'Your menu with prices, then hours and location.', blocks: ['pagehead', 'menu', 'hours', 'band'] },
  gallery: { name: 'Photos', about: 'A photo gallery of your work.', blocks: ['pagehead', 'gallery', 'band'] },
  faq: { name: 'FAQ', about: 'Common questions and answers.', blocks: ['pagehead', 'faq', 'band'] },
  offers: { name: 'Specials', about: 'A coupon or special offer and upcoming events. Both hide by themselves when they end.', blocks: ['pagehead', 'coupon', 'events', 'band'] },
  privacy: { name: 'Privacy', about: 'A plain privacy policy to start from. Linked in the footer. Check it before you publish.', blocks: ['pagehead', 'text'], kind: 'privacy' },
  shop: { name: 'Shop', about: 'Your store items with an order cart. Orders come to you by email or text. Online payment can be hooked up later.', blocks: ['pagehead', 'store', 'band'] },
  book: { name: 'Book', about: 'Appointment booking: customers pick a day and a time and send you the request.', blocks: ['pagehead', 'booking', 'hours'] },
  blog: { name: 'Blog', about: 'Your blog posts, newest first.', blocks: ['pagehead', 'blog', 'band'] },
  blank: { name: 'New page', about: 'A page title and a text section. Add any sections you want.', blocks: ['pagehead', 'text'] },
};

/** A plain privacy policy for a small business site with a contact form. A starting point, not legal advice. */
export function privacyText(project) {
  const b = project.business || {}, name = b.name || 'We';
  const contact = [b.email, b.phone].filter(Boolean).join(' or ');
  return [
    `This page explains what information ${name === 'We' ? 'we collect' : `${name} collects`} through this website and what we do with it.`,
    `What you send us: when you use the contact form, we get the details you type in, such as your name, phone number, email and message. We use them only to answer you and to do the work you ask about. We do not sell or rent your information.`,
    `Text messages: if you agree to get texts from us, we text you about your request. Message and data rates may apply. Reply STOP to stop at any time.`,
    `Maps and videos: some pages show a Google map or a video from YouTube or Vimeo. Those companies may set their own cookies when they load. Their privacy policies cover that.`,
    `Cookies: this website does not use advertising or tracking cookies of its own.`,
    `Keeping your information: we keep messages only as long as we need them to serve you, then delete them. You can ask us to see or delete what we have about you.`,
    contact ? `Questions: contact us at ${contact}.` : `Questions: use the contact form on this site.`,
  ].join('\n\n');
}

export function makePage(project, key) {
  const T = PAGE_TEMPLATES[key] || PAGE_TEMPLATES.blank;
  const types = ['callbar', ...T.blocks.filter(t => Object.hasOwn(BLOCKS, t)), 'footer'];
  const pg = { id: uid(), name: T.name, navLabel: '', slug: slugify(T.name), inNav: key !== 'privacy', kind: T.kind || '', noindex: false, seo: { title: '', description: '' },
    sections: types.map(t => t === 'text' && key === 'privacy' ? sec('text', { title: 'Privacy policy', text: privacyText(project), template: true }) : sec(t)) };
  return pg;
}

export async function pagesTab(root, ctx) {
  const p = ctx.project;
  const paint = () => {
    const cur = previewPage()?.id;
    const css = p.site.customCss || '';
    root.innerHTML = `
      <div class="row" style="margin-bottom:12px"><p class="dim" style="margin:0;flex:1;min-width:200px">One page is fine for most small businesses. Add pages when there is a lot to say. Home is always first.</p>
        <button class="btn sm silver" type="button" data-add>${icon('plus')}Add page</button></div>
      <ol class="sec-list pg-list" role="list">${p.pages.map((pg, i) => `<li class="sec-row${pg.id === cur ? ' current' : ''}" data-i="${i}">
          <div class="sec-main"><span class="label">${String(i + 1).padStart(2, '0')}</span><b>${esc(pg.name)}</b><span class="label">${esc(pageFile(pg, p))}</span>${i === 0 ? '<span class="pill">Home</span>' : ''}${pg.inNav === false ? '<span class="pill">Not in menu</span>' : ''}${pg.noindex ? '<span class="pill">Hidden from Google</span>' : ''}${pg.id === cur ? '<span class="pill">In preview</span>' : ''}</div>
          <div class="sec-ctl">
            <button class="btn sm" type="button" data-act="show" data-i="${i}">${icon('eye')}Show</button>
            <button class="btn sm" type="button" data-act="edit" data-i="${i}">${icon('edit')}Settings</button>
            <button class="btn sm" type="button" data-act="sections" data-i="${i}">${icon('layers')}Sections</button>
            <button class="btn sm icon" type="button" data-act="up" data-i="${i}" aria-label="Move ${esc(pg.name)} up"${i < 2 ? ' disabled' : ''}>${icon('up')}</button>
            <button class="btn sm icon" type="button" data-act="down" data-i="${i}" aria-label="Move ${esc(pg.name)} down"${i === 0 || i === p.pages.length - 1 ? ' disabled' : ''}>${icon('down')}</button>
            <button class="btn sm icon" type="button" data-act="dup" data-i="${i}" aria-label="Copy ${esc(pg.name)} to a new page">${icon('copy')}</button>
            <button class="btn sm icon" type="button" data-act="del" data-i="${i}" aria-label="Delete ${esc(pg.name)}"${i === 0 ? ' disabled' : ''}>${icon('trash')}</button>
          </div>${pg.sections.some(s => s.data?.template) ? `<p class="note" style="margin:8px 0 0">This privacy page is a starting template, not legal advice. Read it and change anything that isn't true for the business. <button class="btn sm" type="button" data-act="reviewed" data-i="${i}">${icon('check')}I've checked it</button></p>` : ''}</li>`).join('')}</ol>

      <h2 class="h3" style="margin:24px 0 8px">Top menu and footer</h2>
      <div class="fields" data-site>
        ${switchField({ label: 'Keep the menu bar at the top while scrolling', path: 'header.sticky', checked: p.site.header?.sticky !== false })}
        ${switchField({ label: 'Show a Call button in the menu bar', path: 'header.showCall', checked: p.site.header?.showCall !== false })}
        ${areaField({ label: 'Footer note (optional)', path: 'footerNote', value: p.site.footerNote || '', rows: 2, max: 300, placeholder: 'e.g. Licensed and insured. SC license #12345.', help: 'Shows above the copyright line on every page.' })}
      </div>

      <h2 class="h3" style="margin:24px 0 8px">Custom CSS</h2>
      ${p.site.customCssReview ? `<p class="note">This CSS came from an imported file, so it is off until you look at it. ${css.trim() ? `<button class="btn sm" type="button" data-css-ok>${icon('check')}Turn it on</button>` : ''}</p>` : ''}
      <div class="fields" data-site>${areaField({ label: 'Extra CSS for this site (for advanced changes)', path: 'customCss', value: css, rows: 6, max: 20000, placeholder: '.hero h1 { letter-spacing: -0.02em; }', help: 'Added after the site\'s own styles on every page. Leave blank if you are not sure.' })}</div>`;
  };
  paint();

  bind(root, p.site, () => ctx.change());
  const onPage = () => { if (!root.isConnected) return removeEventListener('core43-page', onPage); paint(); };
  addEventListener('core43-page', onPage);

  root.addEventListener('click', async (e) => {
    if (e.target.closest('[data-add]')) return addPage();
    if (e.target.closest('[data-css-ok]')) { p.site.customCssReview = false; ctx.change(); paint(); return toast('Custom CSS is on'); }
    const b = e.target.closest('[data-act]'); if (!b) return;
    const i = +b.dataset.i, pg = p.pages[i]; if (!pg) return;
    switch (b.dataset.act) {
      case 'show': showPage(pg.id); paint(); $('.ws')?.dataset.show === 'edit' && innerWidth < 1250 && $('[data-show="preview"]')?.click(); break;
      case 'sections': showPage(pg.id); location.hash = `#/projects/${p.id}/sections`; break;
      case 'edit': await pageSettings(pg, i); break;
      case 'up': if (i > 1) { [p.pages[i - 1], p.pages[i]] = [p.pages[i], p.pages[i - 1]]; ctx.change(); paint(); focusAct('up', i - 1); } break;
      case 'down': if (i > 0 && i < p.pages.length - 1) { [p.pages[i + 1], p.pages[i]] = [p.pages[i], p.pages[i + 1]]; ctx.change(); paint(); focusAct('down', i + 1); } break;
      case 'dup': {
        const c = structuredClone(pg); c.id = uid(); c.name = `${pg.name} copy`.slice(0, 60); c.slug = slugify(c.name); c.kind = '';
        c.sections.forEach(s => { s.id = uid(); });
        p.pages.splice(i + 1, 0, c); fixSlugs(p.pages); ctx.change(); paint(); toast(`${c.name} added`); break;
      }
      case 'reviewed': pg.sections.forEach(s => { if (s.data?.template) delete s.data.template; }); ctx.change(); paint(); toast('Marked as checked'); break;
      case 'del': {
        if (i === 0) return;
        const [gone] = p.pages.splice(i, 1);
        if (previewPage()?.id === gone.id || !p.pages.some(x => x.id === previewPage()?.id)) showPage(p.pages[0].id);
        ctx.change(); paint();
        toast(`${gone.name} deleted`, { action: () => { p.pages.splice(i, 0, gone); fixSlugs(p.pages); ctx.change(); paint(); } });
        break;
      }
    }
  });

  function focusAct(act, i) { const a = $(`[data-act="${act}"][data-i="${i}"]`, root); (a && !a.disabled ? a : $(`[data-act="show"][data-i="${i}"]`, root))?.focus(); }

  async function addPage() {
    let key = null;
    await dialog({ title: 'Add a page', wide: true,
      body: `<div class="cards">${Object.entries(PAGE_TEMPLATES).filter(([k]) => k !== 'menu' || p.category === 'restaurant' || (p.menu || []).length).map(([k, T]) => `<button type="button" class="card" data-pick="${k}"><h3>${esc(T.name)}</h3><p class="label" style="margin:0">${esc(T.about)}</p></button>`).join('')}</div>`,
      buttons: [{ label: 'Cancel', value: null }],
      onOpen: (d, close) => d.addEventListener('click', e => { const c = e.target.closest('[data-pick]'); if (c) { key = c.dataset.pick; close(1); } }) });
    if (!key) return;
    if (key === 'privacy' && p.pages.some(x => x.kind === 'privacy')) return toast('This site already has a privacy page.');
    const pg = makePage(p, key);
    p.pages.push(pg); fixSlugs(p.pages); ctx.change(); showPage(pg.id); paint();
    toast(`${pg.name} page added${pg.inNav ? ' to the menu' : ''}`);
  }

  async function pageSettings(pg, i) {
    const before = { name: pg.name, slug: pg.slug };
    const home = i === 0;
    const body = document.createElement('div');
    body.innerHTML = `<div class="fields">
      ${textField({ label: 'Page name', path: 'name', value: pg.name, max: 60, required: true })}
      ${textField({ label: 'Menu label (optional)', path: 'navLabel', value: pg.navLabel || '', max: 30, placeholder: pg.name, help: 'Shorter words for the top menu, if the name is long.' })}
      ${home ? `<p class="help full">Home is always <b>index.html</b>, the address people land on.</p>` : textField({ label: 'Web address', path: 'slug', value: pg.slug, max: 40, help: 'Letters, numbers and dashes. The page saves as this name plus .html.', full: true })}
      ${home ? '' : checkField({ label: 'Show this page in the top menu', path: 'inNav', checked: pg.inNav !== false })}
      ${checkField({ label: 'Hide this page from Google', path: 'noindex', checked: !!pg.noindex, help: 'For thank-you pages or pages not ready yet.' })}
      ${textField({ label: 'Google title (optional)', path: 'seo.title', value: pg.seo?.title || '', max: 70, full: true, help: 'Blank uses the page name and business name. Under 60 letters shows best.' })}
      ${areaField({ label: 'Google description (optional)', path: 'seo.description', value: pg.seo?.description || '', max: 170, rows: 3, help: 'One or two sentences. Blank writes one from the business info.' })}
    </div>`;
    const off = bind(body, pg, (path, v, inp) => {
      if (path === 'slug') {
        const s = slugify(v).slice(0, 40);
        if (RESERVED_SLUGS.includes(s)) inp.setAttribute('aria-invalid', 'true'); else inp.removeAttribute('aria-invalid');
      }
      if (path === 'name' && !pg.name.trim()) return;
      ctx.change();
    });
    await dialog({ title: `${pg.name} page`, body, wide: true, buttons: [{ label: 'Done', value: true, cls: 'silver' }] });
    off();
    pg.name = String(pg.name || '').trim().slice(0, 60) || before.name;
    if (!home) pg.slug = slugify(pg.slug || pg.name).slice(0, 40);
    fixSlugs(p.pages);
    if (!home && pg.slug !== before.slug) toast(`Web address is now ${pageFile(pg, p)}. Menu links update by themselves.`);
    ctx.change(); paint();
  }
}
