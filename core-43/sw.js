// Core 43 offline support. The app shell is cached on install; everything else from this folder
// (modules, fonts, the AI library) is cached the first time it loads. Pages are served from the
// cache instantly and refreshed in the background, so Core 43 opens offline and stays current.
const VERSION = 'core43-v4-2027-01-02';
const SHELL = ['./', './index.html', './frame.html', './manifest.webmanifest', './assets/emblem.svg', './assets/icons/icon-192.png',
  './css/tokens.css', './css/base.css', './css/components.css', './css/leads.css', './css/motion.css', './css/tools.css', './data/spartanburg-leads.csv', './js/theme-boot.js', './js/app.js',
  './assets/fonts/unbounded-latin-wght-normal.woff2', './assets/fonts/manrope-latin-wght-normal.woff2',
  './assets/fonts/space-mono-latin-400-normal.woff2', './assets/fonts/space-mono-latin-700-normal.woff2'];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(SHELL)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k.startsWith('core43-') && k !== VERSION).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  // Only this app's own files. Never cache API calls or other sites.
  if (url.origin !== location.origin || !url.pathname.startsWith(new URL('./', self.registration.scope).pathname)) return;
  e.respondWith((async () => {
    const cache = await caches.open(VERSION);
    const hit = await cache.match(req, { ignoreSearch: true });
    const fresh = fetch(req).then(res => { if (res.ok && res.type === 'basic') cache.put(req, res.clone()); return res; }).catch(() => null);
    if (hit) { e.waitUntil(fresh); return hit; }
    const res = await fresh;
    return res || (req.mode === 'navigate' ? cache.match('./index.html') : Response.error());
  })());
});
