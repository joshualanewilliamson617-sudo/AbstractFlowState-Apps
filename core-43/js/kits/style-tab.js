// Project Style tab: pick a style kit (restyles the whole site instantly), make a custom copy for
// this client, switch the site's dark mode, and see the contrast check for the kit in use.
import { $, $$, toast } from '../ui/dom.js';
import { icon } from '../ui/icons.js';
import { esc } from '../core/util.js';
import { catById } from '../core/models.js';
import { listKits, getKit, createKit } from '../core/repo.js';
import { go } from '../core/router.js';
import { resolvePalette, contrastReport, darkFrom } from './color.js';
import { fontStack } from './fonts.js';

/** Small visual of a kit: color strip + heading/body font names. Used here and in the library. */
export function kitCard(k, { active = false, suggested = false } = {}) {
  const p = resolvePalette(k.palette);
  return `<button type="button" class="card kit-card${active ? ' on' : ''}" data-kit="${esc(k.id)}" aria-pressed="${active}">
    <div class="kit-swatch" aria-hidden="true">${['primary', 'secondary', 'accent', 'surface', 'bg'].map(c => `<i style="background:${p[c]}"></i>`).join('')}</div>
    <h3>${esc(k.name)}</h3><p class="label" style="margin:0">${esc(k.fonts.heading)} + ${esc(k.fonts.body)}</p>
    ${k.note ? `<p class="dim" style="font-size:13px;margin:6px 0 0">${esc(k.note)}</p>` : ''}
    <div class="row" style="margin-top:8px">${active ? '<span class="pill on">In use</span>' : ''}${suggested ? '<span class="pill">Suggested</span>' : ''}${k.builtIn ? '' : '<span class="pill">Mine</span>'}</div></button>`;
}

export async function styleTab(root, ctx) {
  const p = ctx.project;
  const paint = async () => {
    const kits = await listKits();
    const cur = await getKit(p.kitId);
    const cat = catById(p.category);
    const suggested = k => k.category === p.category || k.id === cat.kit;
    const sorted = [...kits].sort((a, b) => (b.id === cur.id) - (a.id === cur.id) || suggested(b) - suggested(a) || a.name.localeCompare(b.name));
    const report = contrastReport(p.site.darkMode ? (cur.palette.dark || darkFrom(cur.palette)) : cur.palette);
    const fails = report.filter(r => !r.pass);
    root.innerHTML = `
      <section class="panel flat" style="padding:16px;margin-bottom:14px"><header><h2>In use: ${esc(cur.name)}</h2>
        <div class="actions"><button class="btn sm" type="button" data-custom>${icon('copy')}Customize for this client</button><a class="btn sm" href="#/kits/${esc(cur.id)}">${icon('edit')}Edit kit</a></div></header>
        ${kitSample(cur, p.site.darkMode)}
        <div class="row" style="margin-top:12px"><label class="switch" for="dm"><input type="checkbox" role="switch" id="dm" data-dark${p.site.darkMode ? ' checked' : ''}><span>Dark version of this site</span></label></div>
        <p class="${fails.length ? 'note warn' : 'note'}" style="margin-top:12px">${fails.length
          ? `${fails.length} color pair${fails.length > 1 ? 's' : ''} in this kit are below the readable level. The site fixes them automatically when it's built, but you can fix the kit itself in Edit kit.`
          : 'All text in this kit passes the WCAG AA readability check.'}</p>
        ${cur.builtIn ? '<p class="help dim">Starter kits are shared by every project. "Customize for this client" makes a private copy you can change freely.</p>' : ''}
      </section>
      <h2 class="label slash">All style kits (${kits.length})</h2>
      <p class="dim" style="margin-top:0">Tap a kit to restyle the whole site. You can undo.</p>
      <div class="cards">${sorted.map(k => kitCard(k, { active: k.id === cur.id, suggested: suggested(k) })).join('')}</div>`;
  };
  await paint();

  root.addEventListener('click', async (e) => {
    const card = e.target.closest('[data-kit]');
    if (card && card.dataset.kit !== p.kitId) {
      const prev = p.kitId; p.kitId = card.dataset.kit; ctx.change(); await paint();
      const k = await getKit(p.kitId);
      toast(`Style: ${k.name}`, { action: async () => { p.kitId = prev; ctx.change(); await paint(); } });
      $('.panel', root)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    if (e.target.closest('[data-custom]')) {
      const cur = await getKit(p.kitId);
      const k = await createKit(cur, `${p.business.name || p.name} kit`);
      p.kitId = k.id; ctx.change(); toast('Private copy made. Edit it any way you like.'); go(`/kits/${k.id}?from=${p.id}`);
    }
  });
  root.addEventListener('change', async (e) => {
    if (e.target.matches('[data-dark]')) { p.site.darkMode = e.target.checked; ctx.change(); await paint(); }
  });
}

/** A mini mockup of the kit (heading, text, buttons) using its real colors and fonts. */
export function kitSample(k, dark = false) {
  const p = resolvePalette(dark ? (k.palette.dark || darkFrom(k.palette)) : k.palette);
  // Every value is whitelisted or numeric, so even a hand-edited kit can't break out of style="".
  const radius = Math.max(0, Math.min(32, Number(k.radius) || 0));
  const r = k.button === 'pill' ? 999 : k.button === 'sharp' ? 0 : radius;
  const ff = f => esc(fontStack(f)).replace(/&quot;/g, "'");
  const hw = [400, 500, 600, 700, 800, 900].includes(Number(k.headingWeight)) ? Number(k.headingWeight) : 700;
  return `<div class="kit-sample" style="background:${p.bg};color:${p.text};font-family:${ff(k.fonts?.body)}">
    <div style="font:${hw} 22px/1.15 ${ff(k.fonts?.heading)};${k.headingCase === 'upper' ? 'text-transform:uppercase;' : ''}">Fast, friendly service</div>
    <p style="margin:6px 0 12px;color:${p.muted};font-size:14px">Body text and <span style="color:${p.link};text-decoration:underline">a link</span> on the page background.</p>
    <div style="display:flex;gap:8px;flex-wrap:wrap"><span style="background:${p.primary};color:${p.onPrimary};padding:9px 14px;border-radius:${r}px;font-weight:700;font-size:14px">Get a quote</span>
      <span style="background:${p.accent};color:${p.onAccent};padding:9px 14px;border-radius:${r}px;font-weight:700;font-size:14px">Call now</span>
      <span style="background:${p.surface};color:${p.textOnSurface};padding:9px 14px;border-radius:${r}px;font-size:14px;border:1px solid ${p.border}">Card surface</span></div></div>`;
}
