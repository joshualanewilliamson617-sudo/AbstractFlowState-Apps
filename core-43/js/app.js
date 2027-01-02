// Core 43 boot: open the database, load settings/profile, draw the shell, start the router.
import * as db from './core/db.js';
import { route, start } from './core/router.js';
import { loadSettings, loadProfile, purgeOldTrash } from './core/repo.js';
import { gcAssets } from './core/assets.js';
import { maybeAutoSnapshot } from './core/backup.js';
import { state, on, flush } from './core/store.js';
import { renderShell, setTheme, setNavBadge } from './ui/shell.js';
import { toast } from './ui/dom.js';
import { debounce } from './core/util.js';
import { emblem } from './ui/emblem.js';
import { setFontBase } from './kits/fonts.js';
import { dashboardView, projectsView } from './projects/projects.js';
import { workspaceView } from './projects/workspace.js';
import { kitsView, kitEditorView } from './kits/kits.js';
import { profileView } from './profile/profile.js';
import { settingsView } from './profile/settings.js';
import { leadsView, leadView, leadBadgeCount } from './leads/leads.js';
import { purgeOldLeads } from './leads/leads-repo.js';
import { initHost, isArtifact } from './core/host.js';
import { generateStartView } from './generate/generate.js';
import { core12ListView, core12FontView } from './core12/core12.js';
import { registerAllFonts } from './core12/store12.js';
import { core17View } from './core17/core17.js';

async function boot() {
  initHost(); // claude.ai page: downloads + Claude light up when the host answers
  const bootEl = document.getElementById('boot');
  bootEl.insertAdjacentHTML('afterbegin', emblem({ cls: 'loading' }));
  setFontBase(new URL('./', location.href).href);
  try {
    await db.open();
  } catch (e) {
    bootEl.innerHTML = `<div class="empty"><p><b>Core 43 can't save on this browser.</b></p><p>${e.message}</p></div>`;
    return;
  }
  await loadSettings(); await loadProfile();
  // Apply the saved theme (theme-boot.js already set it from localStorage before paint)
  try { localStorage.setItem('core43-theme', state.settings.theme); } catch { }
  renderShell();
  setTheme(state.settings.theme);
  db.persist();

  route('/', dashboardView);
  route('/leads', leadsView);
  route('/leads/:id', leadView);
  route('/projects', projectsView);
  route('/projects/:id/:tab?', workspaceView);
  route('/kits', kitsView);
  route('/kits/:id', kitEditorView);
  route('/profile/:tab?', profileView);
  route('/settings/:tab?', settingsView);
  route('/generate', generateStartView); // # Generate website from Core 83's chat: makes the project, then the ideas
  // Editor tools (they open from Home and from a project's Editor tools tab, not the main menu)
  route('/core12', core12ListView);       // Core 12 · Glyphora: fonts and symbols
  route('/core12/:id', core12FontView);
  route('/core17', core17View);           // Core 17 · Print Press: print-ready merch
  await registerAllFonts();               // Lane's Core 12 fonts join the style kit font lists
  await start();

  // Follow-ups due (overdue + today) show as a count on the Leads nav item.
  const badge = debounce(async () => { try { setNavBadge('leads', await leadBadgeCount()); } catch { } }, 250);
  on('leads', badge); badge();
  addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible') badge(); }); // the day may have changed
  setInterval(badge, 15 * 60e3);

  on('save-error', (e) => toast('Could not save: ' + (e?.message || 'storage error') + '. Export a backup from Settings.', { ms: 9000 }));
  // Background housekeeping: automatic snapshot and 30-day trash cleanup.
  setTimeout(async () => {
    try { await maybeAutoSnapshot(state.settings.backupFrequency); await purgeOldTrash(); await purgeOldLeads(); await gcAssets(); } catch (e) { console.warn('Housekeeping:', e); }
  }, 3000);
  setInterval(() => maybeAutoSnapshot(state.settings.backupFrequency).catch(() => { }), 10 * 60e3);
  on('saved', () => { if (state.settings.backupFrequency === 'change') maybeAutoSnapshot('change').catch(() => { }); });

  // Offline support. Registered after first render so it never slows startup.
  const secure = location.protocol === 'https:' || ['localhost', '127.0.0.1'].includes(location.hostname);
  // Inside a claude.ai page the host handles loading, so no service worker is registered there.
  try {
    if (!isArtifact() && 'serviceWorker' in navigator && secure) navigator.serviceWorker.register('sw.js').catch(e => console.warn('Offline mode unavailable:', e.message));
  } catch (e) { console.warn('Offline mode unavailable:', e.message); }
  // Leaving the page finishes any autosave in progress. With autosave off, nothing is written
  // without the Save button (the browser's "leave site?" warning covers unsaved changes).
  addEventListener('pagehide', () => { if (state.settings.autosave !== false) flush(); });
}
boot();
