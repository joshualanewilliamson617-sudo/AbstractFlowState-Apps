// Style kit library and kit editor. A kit = palette (+ optional dark palette), font pairing,
// spacing, corner roundness, button style, shadow depth, image treatment and heading style.
// Editing a kit restyles every project that uses it, live.
import { sanitizeKit } from '../core/sanitize.js';
import { mount, setActive } from '../ui/shell.js';
import { $, $$, bind, refill, toast, confirmDlg, promptDlg, pickFiles, selectField, textField, areaField, dialog } from '../ui/dom.js';
import { icon } from '../ui/icons.js';
import { esc, slugify, download, clone } from '../core/util.js';
import { CATEGORIES, catById } from '../core/models.js';
import { listKits, getKit, saveKit, createKit, deleteKit, resetStarterKit, listProjects, getProject, saveProject } from '../core/repo.js';
import { starterById } from './starter-kits.js';
import { go } from '../core/router.js';
import { kitFontOptions, embeddedFontCss } from './fonts.js';
import { contrastReport, darkFrom, normHex, resolvePalette } from './color.js';
import { dominantColors, suggestPalette, pixelsFromBlob } from './extract.js';
import { kitCard, kitSample } from './style-tab.js';
import { getAsset } from '../core/assets.js';
import { busy } from '../core/store.js';
import { aiAvailable, ask } from '../ai/ai.js';

const COLOR_KEYS = [['primary', 'Primary (buttons, brand)'], ['secondary', 'Secondary (dark areas, footer)'], ['accent', 'Accent (highlights)'], ['bg', 'Background'], ['surface', 'Surface (cards)'], ['text', 'Text'], ['muted', 'Muted text']];

// ---------- Library ----------
export async function kitsView(_p, { dir }) {
  setActive('/kits', 'Style kits');
  const kits = await listKits();
  const projects = await listProjects({ includeArchived: true, includeDeleted: true });
  const uses = id => projects.filter(p => p.kitId === id).length;
  const v = mount(`
    <div class="page-head layer"><div><p class="label slash">Format creation</p><h1>Style kits</h1><p>Colors, fonts, spacing and shape, saved as a kit. Apply one to a project and the whole site restyles.</p></div>
      <div class="actions"><button class="btn" type="button" data-import>${icon('upload')}Import kit</button><button class="btn silver" type="button" data-new>${icon('plus')}New kit</button></div></div>
    <div class="row layer" style="margin-bottom:16px"><label class="sr-only" for="kf">Show kits for</label><select class="select" id="kf" style="max-width:280px"><option value="">All categories</option>${CATEGORIES.map(c => `<option value="${c.id}">${esc(c.label)}</option>`).join('')}<option value="mine">My kits</option></select>
      <span class="label" data-count></span></div>
    <div class="cards layer" data-grid></div>`, { dir });
  const paint = () => {
    const f = $('#kf', v).value;
    const list = kits.filter(k => !f || (f === 'mine' ? !k.builtIn : k.category === f || catById(f).kit === k.id));
    $('[data-count]', v).textContent = `${list.length} kit${list.length === 1 ? '' : 's'}`;
    $('[data-grid]', v).innerHTML = list.map(k => kitCard(k).replace('</button>', `<p class="label" style="margin:8px 0 0">${uses(k.id) ? `Used by ${uses(k.id)} project${uses(k.id) > 1 ? 's' : ''}` : 'Not in use'}</p></button>`)).join('');
  };
  paint();
  $('#kf', v).addEventListener('change', paint);
  v.addEventListener('click', async (e) => {
    const c = e.target.closest('[data-kit]'); if (c) return go(`/kits/${c.dataset.kit}`);
    if (e.target.closest('[data-new]')) {
      const base = await pickBaseKit(kits); if (!base) return;
      const k = await createKit(base, `${base.name} (my kit)`); go(`/kits/${k.id}`);
    }
    if (e.target.closest('[data-import]')) importKitFile();
  });
}

async function pickBaseKit(kits) {
  let pick = null;
  await dialog({ title: 'Start from a kit', wide: true, body: `<p class="dim">Pick the closest kit. You'll get your own copy to change.</p><div class="cards">${kits.map(k => kitCard(k)).join('')}</div>`,
    buttons: [{ label: 'Cancel', value: null }], onOpen: (d, close) => d.addEventListener('click', e => { const c = e.target.closest('[data-kit]'); if (c) { pick = kits.find(k => k.id === c.dataset.kit); close(1); } }) });
  return pick;
}

/** Validate an imported kit object. Throws a plain-language error. */
export function checkKitJson(j) {
  const k = j?.app === 'core43' && j.kind === 'kit' ? j.kit : j;
  if (!k || typeof k !== 'object' || !k.palette || !k.fonts) throw new Error('This is not a Core 43 style kit file.');
  for (const key of ['primary', 'bg', 'text']) if (!normHex(k.palette[key])) throw new Error(`The kit's ${key} color is missing or not a hex color.`);
  return sanitizeKit(k); // only known fonts, weights, colors and options survive
}
async function importKitFile() {
  const [f] = await pickFiles({ accept: '.json,application/json' }); if (!f) return;
  try {
    const k = checkKitJson(JSON.parse(await f.text()));
    const made = await createKit({ ...k, builtIn: false }, k.name || 'Imported kit');
    toast('Kit imported'); go(`/kits/${made.id}`);
  } catch (e) { toast(e instanceof SyntaxError ? 'That file could not be read as JSON.' : e.message); }
}

// ---------- Editor ----------
export async function kitEditorView({ id }, { dir, query = {} }) {
  const k = await getKit(id);
  if (!k || k.id !== id) { toast('That kit was not found.'); return go('/kits', { replace: true }); }
  k.palette.bg ||= '#FFFFFF'; k.palette.surface ||= resolvePalette(k.palette).surface; k.palette.muted ||= resolvePalette(k.palette).muted;
  const fromProject = query.from ? await getProject(query.from) : null;
  setActive('/kits', k.name);
  // Count every project, archived and in the trash too, so a kit still in use can't be deleted.
  const using = (await listProjects({ includeArchived: true, includeDeleted: true })).filter(p => p.kitId === k.id);
  const users = using.length, hiddenUsers = using.filter(p => p.archived || p.deletedAt).length;
  const v = mount(`
    <div class="page-head layer"><div><p class="label slash">${k.builtIn ? 'Starter kit' : 'My kit'}</p><h1 data-kname>${esc(k.name)}</h1>
      <p>${users ? `Used by ${users} project${users > 1 ? 's' : ''}. Changes show up in ${users > 1 ? 'all of them' : 'it'} right away.` : 'Not used by any project yet.'}</p></div>
      <div class="actions">${fromProject ? `<a class="btn" href="#/projects/${fromProject.id}/style">${icon('arrowL')}Back to ${esc(fromProject.business.name || fromProject.name)}</a>` : `<a class="btn" href="#/kits">${icon('arrowL')}All kits</a>`}
        <button class="btn" type="button" data-dup>${icon('copy')}Duplicate</button><button class="btn" type="button" data-export>${icon('download')}Export</button>
        ${k.builtIn ? (starterById(k.id) ? `<button class="btn" type="button" data-reset>${icon('restore')}Reset to original</button>` : '') : `<button class="btn danger" type="button" data-del>Delete</button>`}</div></div>
    ${k.builtIn ? '<p class="note warn layer">This is a starter kit. Changes apply to every project using it. To change it for one client only, use Duplicate (or "Customize for this client" in a project).</p>' : ''}
    <div class="grid layer" style="margin-top:16px">
      <div class="s7 stack" data-form>
        <section class="panel"><span class="br"></span><h2>Name</h2><div class="fields">
          ${textField({ label: 'Kit name', path: 'name', value: k.name })}
          ${selectField({ label: 'Best for', path: 'category', value: k.category, options: CATEGORIES.map(c => [c.id, c.label]) })}
          ${areaField({ label: 'Note', path: 'note', value: k.note || '', rows: 2 })}</div></section>
        <section class="panel"><span class="br"></span><header><h2>Colors</h2><div class="actions"><button class="btn sm" type="button" data-fromimg>${icon('image')}From logo or photo</button>${aiAvailable() ? `<button class="btn sm" type="button" data-aikit>${icon('spark')}Suggest with AI</button>` : ''}</div></header>
          <div class="fields" data-colors>${COLOR_KEYS.map(([key, label]) => colorField(`palette.${key}`, label, k.palette[key])).join('')}</div>
          <div style="margin-top:14px"><label class="switch" for="cdark"><input type="checkbox" role="switch" id="cdark" data-cdark${k.palette.dark ? ' checked' : ''}><span>Set my own dark-mode colors (otherwise made automatically)</span></label></div>
          <div class="fields" data-darkfields style="margin-top:12px"></div></section>
        <section class="panel"><span class="br"></span><h2>Type</h2><div class="fields">
          ${selectField({ label: 'Heading font', path: 'fonts.heading', value: k.fonts.heading, options: kitFontOptions('heading') })}
          ${selectField({ label: 'Body font', path: 'fonts.body', value: k.fonts.body, options: kitFontOptions('body') })}
          ${selectField({ label: 'Heading weight', path: 'headingWeight', value: k.headingWeight || 700, options: [[400, 'Regular'], [600, 'Semibold'], [700, 'Bold'], [800, 'Extra bold'], [900, 'Black']] })}
          ${selectField({ label: 'Heading case', path: 'headingCase', value: k.headingCase || 'none', options: [['none', 'As typed'], ['upper', 'ALL CAPS']] })}</div></section>
        <section class="panel"><span class="br"></span><h2>Shape and space</h2><div class="fields">
          ${selectField({ label: 'Spacing', path: 'spacing', value: k.spacing, options: [['compact', 'Compact'], ['normal', 'Normal'], ['airy', 'Airy']] })}
          <div class="field"><label for="rad">Corner roundness: <span data-radv>${k.radius}px</span></label><input id="rad" type="range" min="0" max="24" step="1" data-path="radius" data-type="number" value="${k.radius}"></div>
          ${selectField({ label: 'Button style', path: 'button', value: k.button, options: [['solid', 'Solid'], ['pill', 'Pill'], ['sharp', 'Sharp corners'], ['outline', 'Outline']] })}
          ${selectField({ label: 'Main button color', path: 'ctaRole', value: k.ctaRole || 'primary', options: [['primary', 'Primary'], ['accent', 'Accent']] })}
          ${selectField({ label: 'Shadow depth', path: 'shadow', value: k.shadow ?? 1, options: [[0, 'None'], [1, 'Soft'], [2, 'Medium'], [3, 'Strong']] })}
          ${selectField({ label: 'Image style', path: 'imageTreatment', value: k.imageTreatment || 'rounded', options: [['rounded', 'Rounded'], ['frame', 'Framed'], ['duotone', 'Black & white'], ['none', 'Plain']] })}</div></section>
      </div>
      <div class="s5 stack" style="align-self:start;position:sticky;top:calc(var(--topbar) + 16px)">
        <section class="panel"><span class="br"></span><h2>Sample</h2><style data-kfonts></style><div data-sample></div><div data-sample-dark></div></section>
        <section class="panel"><span class="br"></span><h2>Contrast check (WCAG AA)</h2><div data-contrast></div></section>
      </div>
    </div>`, { dir, wide: true });

  const form = $('[data-form]', v);
  let fontKey = '';
  const paint = async () => {
    $('[data-sample]', v).innerHTML = kitSample(k);
    $('[data-sample-dark]', v).innerHTML = `<p class="label" style="margin:12px 0 6px">Dark version</p>${kitSample(k, true)}`;
    $('[data-radv]', v).textContent = `${k.radius}px`;
    paintContrast(); // instant; fonts below can take a moment to load
    const fk = k.fonts.heading + '|' + k.fonts.body;
    if (fk !== fontKey) { fontKey = fk; $('[data-kfonts]', v).textContent = await embeddedFontCss([k.fonts.heading, k.fonts.body]).catch(() => ''); }
  };
  const paintContrast = () => {
    const rows = contrastReport(k.palette).map(r => ({ ...r, mode: 'light' }));
    if (k.palette.dark) rows.push(...contrastReport(k.palette.dark).map(r => ({ ...r, mode: 'dark', name: 'Dark: ' + r.name })));
    $('[data-contrast]', v).innerHTML = `<div class="table-wrap"><table class="t"><thead><tr><th scope="col">Pair</th><th scope="col" class="numcell">Ratio</th><th scope="col">Result</th></tr></thead><tbody>
      ${rows.map((r, i) => `<tr><td><span class="cpair" style="background:${r.bg};color:${r.fg}">Aa</span> ${esc(r.name)}</td><td class="numcell">${r.ratio.toFixed(2)}:1</td>
        <td>${r.pass ? `${icon('check')} Pass` : r.fix ? `<button class="btn sm" type="button" data-fix="${i}">Fix → ${r.fix}</button>` : 'Auto-fixed in site'}</td></tr>`).join('')}</tbody></table></div>
      <p class="help dim">Needs 4.5:1 for normal text. "Fix" moves the color just enough to pass and keeps its hue. Pairs marked "auto-fixed" are corrected by the site builder.</p>`;
    $$('[data-fix]', v).forEach(b => b.addEventListener('click', () => {
      const r = rows[+b.dataset.fix]; const target = r.mode === 'dark' ? k.palette.dark : k.palette;
      target[r.key] = r.fix; save(); refill(form, k); syncColorText(); paint(); toast(`${r.key} changed to ${r.fix}`);
    }));
  };
  const darkFields = () => {
    $('[data-darkfields]', v).innerHTML = k.palette.dark ? COLOR_KEYS.map(([key, label]) => colorField(`palette.dark.${key}`, `Dark: ${label}`, k.palette.dark[key])).join('') : '';
  };
  const syncColorText = () => $$('[data-hex]', v).forEach(t => { const c = t.closest('.color-field').querySelector('input[type=color]'); t.value = c.value.toUpperCase(); });
  function save() { saveKit(k); }
  darkFields(); await paint();

  bind(form, k, (path, val, inp) => {
    if (path === 'name') $('[data-kname]', v).textContent = val || 'Untitled kit';
    if (/^palette\./.test(path)) { const t = inp.closest('.color-field')?.querySelector('[data-hex]'); if (t && inp.type === 'color') t.value = val.toUpperCase(); }
    if (path === 'shadow' || path === 'headingWeight') setPathNum(k, path, val);
    save(); paint();
  });
  // Typed hex codes (#abc or #aabbcc) update the color picker next to them.
  form.addEventListener('input', (e) => {
    const t = e.target.closest('[data-hex]'); if (!t) return;
    const hex = normHex(t.value); t.toggleAttribute('aria-invalid', !hex);
    if (!hex) return;
    const c = t.closest('.color-field').querySelector('input[type=color]'); c.value = hex.toLowerCase(); c.dispatchEvent(new Event('input', { bubbles: true }));
  });
  form.addEventListener('change', (e) => {
    if (!e.target.matches('[data-cdark]')) return;
    if (e.target.checked) k.palette.dark = darkFrom(k.palette); else delete k.palette.dark;
    darkFields(); save(); paint();
  });

  v.addEventListener('click', async (e) => {
    if (e.target.closest('[data-dup]')) { const n = await promptDlg('Duplicate kit', 'New kit name', `${k.name} copy`); if (!n) return; const c = await createKit(k, n); go(`/kits/${c.id}`); }
    if (e.target.closest('[data-export]')) download(`${slugify(k.name) || 'kit'}.core43-kit.json`, JSON.stringify({ app: 'core43', kind: 'kit', format: 1, kit: { ...clone(k), builtIn: false } }, null, 2), 'application/json');
    if (e.target.closest('[data-reset]') && await confirmDlg('Reset kit', `Put "${starterById(k.id).name}" back to its original colors and fonts?`, 'Reset')) { await resetStarterKit(k.id); toast('Kit reset'); kitEditorView({ id }, { dir: 'fwd', query }); }
    if (e.target.closest('[data-del]')) {
      if (users) { toast(`Switch the ${users} project${users > 1 ? 's' : ''} using this kit to another kit first${hiddenUsers ? ` (${hiddenUsers} archived or in the trash)` : ''}.`); return; }
      if (await confirmDlg('Delete kit', `Delete "${k.name}"? This can't be undone.`, 'Delete', true)) { await deleteKit(k); toast('Kit deleted'); go('/kits'); }
    }
    if (e.target.closest('[data-fromimg]')) paletteFromImage();
    if (e.target.closest('[data-aikit]')) aiKit(e.target.closest('[data-aikit]'));
  });

  async function applyPalette(pal, label) {
    const before = clone(k.palette);
    Object.assign(k.palette, pal); save(); refill(form, k); syncColorText(); darkFields(); paint();
    toast(label, { action: () => { k.palette = before; save(); refill(form, k); syncColorText(); darkFields(); paint(); } });
  }

  async function paletteFromImage() {
    const logo = fromProject?.logoAssetId ? await getAsset(fromProject.logoAssetId) : null;
    let blob = null;
    if (logo) {
      const use = await dialog({ title: 'Palette from an image', body: `<p>Use ${esc(fromProject.business.name || 'this client')}'s logo, or pick another image?</p>`, buttons: [{ label: 'Pick an image', value: 'pick' }, { label: 'Use their logo', value: 'logo', cls: 'silver' }] });
      if (!use) return; if (use === 'logo') blob = logo.blob;
    }
    if (!blob) { const [f] = await pickFiles({ accept: 'image/*' }); if (!f) return; blob = f; }
    try {
      const colors = dominantColors(await busy(pixelsFromBlob(blob)));
      if (!colors.length) { toast('No colors found. Try an image without transparency.'); return; }
      const pal = suggestPalette(colors);
      const ok = await dialog({ title: 'Colors found', wide: true,
        body: `<p class="dim">Main colors in the image:</p><div class="kit-swatch" style="height:48px">${colors.map(c => `<i style="background:${c.hex}" title="${c.hex} · ${Math.round(c.share * 100)}%"></i>`).join('')}</div>
          <p class="dim" style="margin-top:14px">Suggested kit colors (already adjusted to pass contrast):</p>
          <div class="fields">${COLOR_KEYS.map(([key, label]) => `<div class="row"><span class="cpair" style="background:${pal[key]}"></span><span><b>${esc(label)}</b><br><span class="label">${pal[key]}</span></span></div>`).join('')}</div>`,
        buttons: [{ label: 'Cancel', value: false }, { label: 'Use these colors', value: true, cls: 'silver' }] });
      if (ok) applyPalette(pal, 'Colors applied from the image');
    } catch (err) { toast('That image could not be read: ' + err.message); }
  }

  async function aiKit(btn) {
    btn.disabled = true;
    try {
      const biz = fromProject ? `${fromProject.business.name}, a ${catById(fromProject.category).label} business in Spartanburg SC. ${fromProject.business.tagline}` : `A ${catById(k.category).label} business in Spartanburg SC.`;
      const text = await busy(ask({ system: 'You are a brand designer. Reply with JSON only.', maxTokens: 400,
        prompt: `${biz}\nSuggest a website color palette that suits this business and reads well. Reply only with JSON: {"primary":"#RRGGBB","secondary":"#RRGGBB","accent":"#RRGGBB","bg":"#RRGGBB","surface":"#RRGGBB","text":"#RRGGBB","muted":"#RRGGBB","why":"one sentence"}. Text and muted must pass WCAG AA (4.5:1) on bg and surface.` }));
      const j = JSON.parse(text.slice(text.indexOf('{'), text.lastIndexOf('}') + 1));
      const pal = {}; for (const [key] of COLOR_KEYS) { const h = normHex(j[key]); if (!h) throw new Error('Claude returned an invalid color.'); pal[key] = h; }
      applyPalette(pal, `AI colors applied. ${j.why || ''}`.trim());
    } catch (err) { toast(err.message || 'AI request failed', { ms: 7000 }); }
    finally { btn.disabled = false; }
  }
}

function setPathNum(k, path, val) { const n = Number(val); if (Number.isFinite(n)) k[path] = n; }

function colorField(path, label, value = '#000000') {
  const id = 'c' + path.replace(/\W/g, '');
  const hex = normHex(value) || '#000000';
  return `<div class="field"><label for="${id}">${esc(label)}</label><div class="color-field"><input type="color" id="${id}" data-path="${path}" value="${hex.toLowerCase()}" aria-label="${esc(label)} picker">
    <input class="input" data-hex value="${hex}" maxlength="7" spellcheck="false" aria-label="${esc(label)} hex code" style="font-family:var(--mono)"></div></div>`;
}
