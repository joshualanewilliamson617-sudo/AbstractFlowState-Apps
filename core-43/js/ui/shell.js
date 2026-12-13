// App chrome: top bar (brand, breadcrumb, save state, theme), side rail (tablet/desktop), tab bar (phone).
import { $, $$ } from './dom.js';
import { icon } from './icons.js';
import { emblem } from './emblem.js';
import { on, state, saveNow, saveState } from '../core/store.js';
import { saveSettings } from '../core/repo.js';
import { esc } from '../core/util.js';

export const NAV = [
  { href: '#/', match: /^\/$/, label: 'Home', icon: 'home' },
  { href: '#/leads', match: /^\/leads/, label: 'Leads', icon: 'target', badge: 'leads' },
  { href: '#/projects', match: /^\/projects/, label: 'Projects', icon: 'folder' },
  { href: '#/kits', match: /^\/kits/, label: 'Style kits', short: 'Kits', icon: 'kits' },
  { href: '#/profile', match: /^\/profile/, label: 'My profile', short: 'Profile', icon: 'user' },
  { href: '#/settings', match: /^\/settings/, label: 'Settings', icon: 'gear' },
];

export function renderShell() {
  $('#topbar').innerHTML = `
    <a class="brand" href="#/" aria-label="Core 43 home">${emblem()}<span><b>CORE 43</b><small>AbstractFlowState</small></span></a>
    <span class="crumb" id="crumb"></span>
    <div class="tools">
      <span class="savestate" id="savestate" data-state="saved" role="status"><span class="dot" aria-hidden="true"></span><span class="txt">Saved</span></span>
      <button class="btn sm" id="saveBtn" type="button" hidden>${icon('check')}Save</button>
      <button class="btn sm icon" id="themeBtn" type="button" aria-label="Switch to light mode">${icon('sun')}</button>
    </div>`;
  const badge = n => n.badge ? `<span class="badge" data-badge="${n.badge}" aria-hidden="true" hidden></span><span class="sr-only" data-badge-sr="${n.badge}"></span>` : '';
  $('#rail').innerHTML = NAV.map(n => `<a href="${n.href}">${icon(n.icon)}<span>${n.label}</span>${badge(n)}</a>`).join('') +
    `<div class="foot">Core 43 · Phase 2<br>Data saves on this device.</div>`;
  $('#tabbar').innerHTML = NAV.map(n => `<a href="${n.href}">${icon(n.icon)}<span>${n.short || n.label}</span>${badge(n)}</a>`).join('');

  $('#themeBtn').addEventListener('click', () => setTheme(document.documentElement.dataset.mode === 'light' ? 'dark' : 'light'));
  $('#saveBtn').addEventListener('click', () => saveNow());
  on('savestate', paintSave); on('settings', () => paintSave(saveState()));
  paintTheme();
}

function paintSave(st) {
  const el = $('#savestate'); if (!el) return;
  el.dataset.state = st;
  el.querySelector('.txt').textContent = st === 'saving' ? 'Saving' : st === 'dirty' ? (state.settings?.autosave === false ? 'Unsaved' : 'Saving soon') : 'Saved';
  $('#saveBtn').hidden = state.settings?.autosave !== false;
}

export function setTheme(t) {
  state.settings.theme = t; saveSettings();
  try { localStorage.setItem('core43-theme', t); } catch { }
  const mode = t === 'system' ? (matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark') : t;
  document.documentElement.dataset.mode = mode;
  paintTheme();
}
// "System" follows the device live: switching the phone to light or dark updates the app right away.
const systemLight = globalThis.matchMedia?.('(prefers-color-scheme: light)');
systemLight?.addEventListener?.('change', (e) => {
  if (state.settings?.theme !== 'system') return;
  document.documentElement.dataset.mode = e.matches ? 'light' : 'dark';
  paintTheme();
});
function paintTheme() {
  const light = document.documentElement.dataset.mode === 'light';
  const b = $('#themeBtn'); if (!b) return;
  b.innerHTML = icon(light ? 'moon' : 'sun'); b.setAttribute('aria-label', light ? 'Switch to dark mode' : 'Switch to light mode');
  document.querySelector('meta[name=theme-color]').content = light ? '#FFFFFF' : '#050505';
}

/** Show a count on a nav item (e.g. follow-ups due on Leads). 0 hides it. */
export function setNavBadge(key, count) {
  $$(`[data-badge="${key}"]`).forEach(b => { b.textContent = count > 99 ? '99+' : String(count); b.hidden = !count; });
  $$(`[data-badge-sr="${key}"]`).forEach(s => { s.textContent = count ? ` (${count} follow-up${count === 1 ? '' : 's'} due)` : ''; });
}

/** Mark the active nav item and set the breadcrumb. */
export function setActive(path, crumb = '') {
  $$('#rail a, #tabbar a').forEach(a => {
    const n = NAV.find(x => x.href === a.getAttribute('href'));
    if (n && n.match.test(path)) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current');
  });
  $('#crumb').innerHTML = crumb ? `// ${esc(crumb)}` : '';
  document.title = (crumb ? crumb + ' · ' : '') + 'Core 43';
}

/** Swap the main view with the forward/back layer motion. Returns the new view element. */
export function mount(html, { dir = 'fwd', wide = false } = {}) {
  const main = $('#main');
  const v = document.createElement('div');
  v.className = 'view' + (wide ? ' wide' : ''); v.dataset.dir = dir; v.innerHTML = html;
  main.replaceChildren(v);
  window.scrollTo({ top: 0, behavior: 'instant' });
  return v;
}
