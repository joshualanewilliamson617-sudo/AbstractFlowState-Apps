// Hash router (works on GitHub Pages with no server rules). Routes look like
// "#/projects/ID/intake". Moving deeper slides the new view forward; moving up slides back.

const routes = [];
let current = null, lastDepth = 0, guard = null;

/** Register a route pattern like "/projects/:id/:tab?" with a render function. */
export function route(pattern, render) {
  const keys = [];
  const re = new RegExp('^' + pattern.replace(/\/:(\w+)(\?)?/g, (_, k, opt) => { keys.push(k); return opt ? '(?:/([^/]+))?' : '/([^/]+)'; }) + '/?$');
  routes.push({ pattern, re, keys, render });
}

export function go(path, { replace = false } = {}) {
  const h = '#' + path;
  if (replace) { history.replaceState(null, '', h); onChange(); } else if (location.hash === h) onChange(); else location.hash = h;
}
const rawHash = () => (location.hash || '#/').slice(1);
/** Current path without the query part ("/kits/abc"). */
export const path = () => decodeURIComponent(rawHash().split('?')[0]) || '/';
/** Query values after "?" in the hash, e.g. "#/kits/abc?from=P1" -> { from: 'P1' }. */
export const query = () => Object.fromEntries(new URLSearchParams(rawHash().split('?')[1] || ''));
export const currentRoute = () => current;
/** A guard can veto navigation (e.g. unsaved dialog). Return false to stay. */
export function setGuard(fn) { guard = fn; }

async function onChange() {
  const p = path();
  for (const r of routes) {
    const m = r.re.exec(p);
    if (!m) continue;
    const params = {}; r.keys.forEach((k, i) => { if (m[i + 1] !== undefined) params[k] = decodeURIComponent(m[i + 1]); });
    if (guard && (await guard(p)) === false) return;
    const depth = p.split('/').filter(Boolean).length;
    const dir = depth >= lastDepth ? 'fwd' : 'back';
    lastDepth = depth;
    current = { path: p, params, pattern: r.pattern };
    await r.render(params, { dir, path: p, query: query() });
    return;
  }
  go('/', { replace: true });
}

export function start() { addEventListener('hashchange', onChange); return onChange(); }
