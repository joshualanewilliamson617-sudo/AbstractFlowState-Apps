// Project tab "Library" (Dec 15, 2026): every photo for this business in one place.
// Photos Lane takes or picks land here first. He taps a photo and picks where it goes on the
// site: top banner, logo, gallery, a store item, a blog post, a service, a team member, or a
// photo + text section on the page in the preview. A photo can sit in more than one place.
import { $, toast, dialog, promptDlg } from '../ui/dom.js';
import { icon } from '../ui/icons.js';
import { esc, uid, bytes } from '../core/util.js';
import { addImage, getAsset, thumbUrl, updateAsset } from '../core/assets.js';
import { busy } from '../core/store.js';
import { referencedAssetIds, newProduct, newPost } from '../core/models.js';
import { BLOCKS } from '../templates/blocks.js';
import { previewPage, showPage } from './workspace.js';
import { makePage } from '../editor/pages-tab.js';

const MAX = 500;
const name = (x, fallback) => (x && String(x).trim()) || fallback;

/** Every photo this project has: the Library first (newest first), then photos already on the site. */
export function libraryIds(p) {
  const out = [...(p.library || [])];
  for (const id of referencedAssetIds(p)) if (id && !out.includes(id)) out.push(id);
  return out;
}

/** Where one photo is used, as short words ("Top banner", "Store: Red mug"). */
export function placesOf(p, id) {
  const out = [];
  if (p.heroAssetId === id) out.push('Top banner');
  if (p.logoAssetId === id) out.push('Logo');
  if ((p.gallery || []).includes(id)) out.push('Gallery');
  (p.products || []).forEach((it, i) => { if (it.photoAssetId === id) out.push(`Store: ${name(it.name, `Item ${i + 1}`)}`); });
  (p.posts || []).forEach((po, i) => { if (po.coverAssetId === id) out.push(`Blog: ${name(po.title, `Post ${i + 1}`)}`); });
  (p.services || []).forEach((s, i) => { if (s.photoAssetId === id) out.push(`Service: ${name(s.name, `Service ${i + 1}`)}`); });
  (p.business.team || []).forEach((m, i) => { if (m.photoAssetId === id) out.push(`Team: ${name(m.name, `Person ${i + 1}`)}`); });
  for (const pg of p.pages || []) for (const s of pg.sections || []) if (s.data?.photoAssetId === id) out.push(`${BLOCKS[s.type]?.label || 'Section'} on ${pg.name}`);
  return out;
}

/** Take one photo out of every place on the site. Returns an undo function. */
export function unplace(p, id) {
  const before = JSON.stringify({ hero: p.heroAssetId, logo: p.logoAssetId, gallery: p.gallery, products: p.products, posts: p.posts, services: p.services, team: p.business.team, pages: p.pages });
  if (p.heroAssetId === id) p.heroAssetId = null;
  if (p.logoAssetId === id) p.logoAssetId = null;
  p.gallery = (p.gallery || []).filter(x => x !== id);
  for (const it of p.products || []) if (it.photoAssetId === id) it.photoAssetId = null;
  for (const po of p.posts || []) if (po.coverAssetId === id) po.coverAssetId = null;
  for (const s of p.services || []) if (s.photoAssetId === id) s.photoAssetId = null;
  for (const m of p.business.team || []) if (m.photoAssetId === id) m.photoAssetId = null;
  for (const pg of p.pages || []) for (const s of pg.sections || []) if (s.data?.photoAssetId === id) delete s.data.photoAssetId;
  return () => {
    const b = JSON.parse(before);
    p.heroAssetId = b.hero; p.logoAssetId = b.logo; p.gallery = b.gallery; p.products = b.products; p.posts = b.posts; p.services = b.services; p.business.team = b.team; p.pages = b.pages;
  };
}

/** Does any page have a section of this type? */
const onSite = (p, type) => (p.pages || []).some(pg => (pg.sections || []).some(s => s.type === type && !s.hidden));

export async function libraryTab(root, ctx) {
  const p = ctx.project;
  p.library = Array.isArray(p.library) ? p.library : [];

  const paint = async () => {
    const ids = libraryIds(p);
    const assets = (await Promise.all(ids.map(id => getAsset(id).catch(() => null)))).filter(Boolean);
    if (!root.isConnected) return;
    const open = assets.filter(a => !placesOf(p, a.id).length).length;
    root.innerHTML = `
      <section class="panel lib"><span class="br"></span><h2>Library</h2>
        <p class="dim">Photos you take or pick land here. Tap a photo to pick where it goes on the site.</p>
        <div class="lib-drop" data-drop>
          <button class="btn silver" type="button" data-camera>${icon('image')}Take a photo</button>
          <button class="btn" type="button" data-pick>${icon('upload')}Pick photos</button>
          <span class="dim small lib-drop-note">or drop photos here</span>
        </div>
        <p class="label" style="margin:16px 0 8px">${assets.length} photo${assets.length === 1 ? '' : 's'}${open ? ` · ${open} not placed yet` : ''}</p>
        ${assets.length ? `<div class="tiles lib-tiles" role="list">${assets.map(a => {
          const where = placesOf(p, a.id);
          return `<div class="tile lib-tile${where.length ? '' : ' open'}" role="listitem">
            <button type="button" class="img" data-place="${esc(a.id)}" aria-label="Pick where this photo goes${a.alt ? `: ${esc(a.alt)}` : ''}"><img src="${thumbUrl(a)}" alt=""></button>
            <div class="meta">${where.length ? esc(where.slice(0, 3).join(' · ')) + (where.length > 3 ? ` · +${where.length - 3}` : '') : '<b>Not placed yet</b>'}</div>
            <div class="acts"><button type="button" data-place="${esc(a.id)}">Place it</button></div></div>`;
        }).join('')}</div>` : '<p class="dim">No photos yet.</p>'}
      </section>`;
  };

  const addFiles = async (files) => {
    files = files.filter(f => /^image\//.test(f.type) || /\.(jpe?g|png|webp|gif|heic|heif)$/i.test(f.name || ''));
    if (!files.length) return;
    let ok = 0, last = null;
    await busy(async () => {
      for (const f of files) {
        if (p.library.length >= MAX) { toast(`The Library holds up to ${MAX} photos.`); break; }
        try { const a = await addImage(f, { projectId: p.id, kind: 'gallery' }); p.library.unshift(a.id); ok++; last = a.id; }
        catch (err) { toast(err.message); }
      }
    });
    if (!ok) return;
    ctx.change();
    await paint();
    toast(ok === 1 ? 'Photo added. Tap it to pick where it goes.' : `${ok} photos added. Tap each one to pick where it goes.`);
    if (ok === 1 && last) placeDialog(last);
  };

  const camera = () => {
    const inp = document.createElement('input');
    inp.type = 'file'; inp.accept = 'image/*'; inp.setAttribute('capture', 'environment'); inp.style.display = 'none';
    document.body.appendChild(inp);
    inp.addEventListener('change', () => { addFiles([...inp.files]); inp.remove(); });
    inp.addEventListener('cancel', () => inp.remove());
    inp.click();
  };
  const pick = () => {
    const inp = document.createElement('input');
    inp.type = 'file'; inp.accept = 'image/*'; inp.multiple = true; inp.style.display = 'none';
    document.body.appendChild(inp);
    inp.addEventListener('change', () => { addFiles([...inp.files]); inp.remove(); });
    inp.addEventListener('cancel', () => inp.remove());
    inp.click();
  };

  // ---------- "Where does this photo go?" ----------
  async function placeDialog(id) {
    const a = await getAsset(id); if (!a) return toast('That photo is gone.');
    const body = document.createElement('div');
    const page = () => previewPage() || p.pages[0];

    const row = (act, label, on, extra = '') => `<button type="button" class="lib-place${on ? ' on' : ''}" data-act="${act}" aria-pressed="${on}"${extra}><span class="lib-dot" aria-hidden="true">${on ? icon('check') : ''}</span><span>${esc(label)}</span></button>`;
    const group = (title, rows, after = '') => `<div class="lib-group"><h3 class="label">${esc(title)}</h3>${rows.join('')}${after}</div>`;

    const draw = () => {
      const pg = page();
      const secs = (pg.sections || []).map((s, i) => ({ s, i })).filter(({ s }) => s.type === 'imagetext' || s.type === 'about');
      const products = p.products || [], posts = p.posts || [], services = p.services || [], team = p.business.team || [];
      body.innerHTML = `
        <div class="lib-dlg">
          <div class="lib-big"><img src="${thumbUrl(a)}" alt=""><p class="help">${a.width}×${a.height} · ${bytes(a.bytes)}</p></div>
          <div class="lib-where">
            <div class="field"><label for="lib-alt">What's in the photo (for screen readers and Google)</label><input class="input" id="lib-alt" maxlength="140" value="${esc(a.alt || '')}" placeholder="e.g. Shelves of handmade candles by the front window"></div>
            ${group('Top of the site', [row('hero', 'Top banner', p.heroAssetId === id), row('logo', 'Logo', p.logoAssetId === id)])}
            ${group('Gallery', [row('gallery', 'Gallery', (p.gallery || []).includes(id))])}
            ${group('Store item', products.map((it, i) => row(`product:${i}`, name(it.name, `Item ${i + 1}`), it.photoAssetId === id)), `<button type="button" class="btn sm" data-act="new-product">${icon('plus')}New store item with this photo</button>${!onSite(p, 'store') ? `<p class="help">The store isn't on the site yet. <button type="button" class="btn sm" data-act="add-shop">${icon('plus')}Add a Shop page</button></p>` : ''}`)}
            ${group('Blog post', posts.map((po, i) => row(`post:${i}`, name(po.title, `Post ${i + 1}`), po.coverAssetId === id)), `<button type="button" class="btn sm" data-act="new-post">${icon('plus')}New blog post with this photo</button>${!onSite(p, 'blog') ? `<p class="help">The blog isn't on the site yet. <button type="button" class="btn sm" data-act="add-blog">${icon('plus')}Add a Blog page</button></p>` : ''}`)}
            ${services.length ? group('Service', services.map((s, i) => row(`service:${i}`, name(s.name, `Service ${i + 1}`), s.photoAssetId === id))) : ''}
            ${team.length ? group('Team member', team.map((m, i) => row(`team:${i}`, name(m.name, `Person ${i + 1}`), m.photoAssetId === id))) : ''}
            ${group(`Photo + text on the ${pg.name} page`, secs.map(({ s, i }) => row(`section:${i}`, `${BLOCKS[s.type].label}${s.data?.title ? `: ${s.data.title}` : ''}`, s.data?.photoAssetId === id)), `<button type="button" class="btn sm" data-act="new-section">${icon('plus')}New photo + text section on ${esc(pg.name)}</button>`)}
            <div class="lib-group"><button type="button" class="btn sm danger" data-act="remove">${icon('trash')}Remove from Library</button></div>
          </div>
        </div>`;
      $('#lib-alt', body).addEventListener('change', async (e) => { await updateAsset(id, { alt: e.target.value.trim() }); a.alt = e.target.value.trim(); ctx.change(); });
    };

    const set = (msg, undo) => { ctx.change(); draw(); if (msg) toast(msg, undo ? { action: () => { undo(); ctx.change(); draw(); paint(); } } : {}); };

    body.addEventListener('click', async (e) => {
      const b = e.target.closest('[data-act]'); if (!b) return;
      const act = b.dataset.act, [kind, n] = act.split(':'), i = +n;
      const pg = page();
      if (act === 'hero') { const was = p.heroAssetId; p.heroAssetId = was === id ? null : id; return set(was === id ? 'Taken off the top banner' : 'Now the top banner', was && was !== id ? () => { p.heroAssetId = was; } : null); }
      if (act === 'logo') { const was = p.logoAssetId; p.logoAssetId = was === id ? null : id; return set(was === id ? 'Taken off the logo' : 'Now the logo', was && was !== id ? () => { p.logoAssetId = was; } : null); }
      if (act === 'gallery') { p.gallery ||= []; if (p.gallery.includes(id)) p.gallery = p.gallery.filter(x => x !== id); else p.gallery.push(id); return set(p.gallery.includes(id) ? 'Added to the gallery' : 'Taken out of the gallery'); }
      const swap = (obj, key, label) => { const was = obj[key]; obj[key] = was === id ? null : id; set(was === id ? `Taken off ${label}` : `Now on ${label}`, was && was !== id ? () => { obj[key] = was; } : null); };
      if (kind === 'product' && p.products[i]) return swap(p.products[i], 'photoAssetId', name(p.products[i].name, `Item ${i + 1}`));
      if (kind === 'post' && p.posts[i]) return swap(p.posts[i], 'coverAssetId', name(p.posts[i].title, `Post ${i + 1}`));
      if (kind === 'service' && p.services[i]) return swap(p.services[i], 'photoAssetId', name(p.services[i].name, `Service ${i + 1}`));
      if (kind === 'team' && p.business.team[i]) return swap(p.business.team[i], 'photoAssetId', name(p.business.team[i].name, `Person ${i + 1}`));
      if (kind === 'section' && pg.sections[i]) {
        const s = pg.sections[i]; s.data ||= {}; const was = s.data.photoAssetId;
        if (was === id) delete s.data.photoAssetId; else s.data.photoAssetId = id;
        return set(was === id ? 'Taken off that section' : 'Now in that section', was && was !== id ? () => { s.data.photoAssetId = was; } : null);
      }
      if (act === 'new-product') {
        const nm = await promptDlg('New store item', 'Item name', a.alt || ''); if (nm == null) return;
        p.products ||= []; p.products.push(newProduct({ name: nm, photoAssetId: id }));
        return set('Store item added. Set its price in the Store & booking tab.');
      }
      if (act === 'new-post') {
        const tt = await promptDlg('New blog post', 'Post title', ''); if (tt == null) return;
        p.posts ||= []; p.posts.unshift(newPost({ title: tt, coverAssetId: id }));
        return set('Blog post added. Write it in the Store & booking tab.');
      }
      if (act === 'add-shop' || act === 'add-blog') {
        const pgNew = makePage(p, act === 'add-shop' ? 'shop' : 'blog'); p.pages.push(pgNew);
        ctx.change(); draw(); showPage(pgNew.id);
        return toast(`${pgNew.name} page added. It's in the menu and in the preview now.`);
      }
      if (act === 'new-section') {
        const list = pg.sections, footer = list.findIndex(s => s.type === 'footer');
        const s = { id: uid(), type: 'imagetext', variant: 'a', hidden: false, data: { photoAssetId: id }, style: {} };
        list.splice(footer >= 0 ? footer : list.length, 0, s);
        return set(`Photo + text section added on ${pg.name}. Tap its words in the preview to write them.`);
      }
      if (act === 'remove') {
        const where = placesOf(p, id).length, li = p.library.indexOf(id);
        const undoPlaces = unplace(p, id);
        if (li >= 0) p.library.splice(li, 1);
        ctx.change(); close?.(); paint();
        toast(where ? `Photo removed from the Library and from ${where} place${where === 1 ? '' : 's'} on the site` : 'Photo removed from the Library', { action: () => { undoPlaces(); if (li >= 0) p.library.splice(li, 0, id); ctx.change(); paint(); } });
      }
    });

    let close = null;
    draw();
    await dialog({ title: 'Where does this photo go?', body, wide: true, buttons: [{ label: 'Done', value: true, cls: 'silver' }], onOpen: (d, c) => { close = c; } });
    if (root.isConnected) paint();
  }

  root.addEventListener('click', (e) => {
    if (e.target.closest('[data-camera]')) return camera();
    if (e.target.closest('[data-pick]')) return pick();
    const t = e.target.closest('[data-place]'); if (t) return placeDialog(t.dataset.place);
  });
  root.addEventListener('dragover', (e) => { if (e.target.closest('[data-drop]')) { e.preventDefault(); e.target.closest('[data-drop]').classList.add('over'); } });
  root.addEventListener('dragleave', (e) => { e.target.closest('[data-drop]')?.classList.remove('over'); });
  root.addEventListener('drop', (e) => { const z = e.target.closest('[data-drop]'); if (!z) return; e.preventDefault(); z.classList.remove('over'); addFiles([...(e.dataTransfer?.files || [])]); });
  await paint();
}
