// Small shared helpers. Pure functions here are unit-tested (tests/unit/util.test.mjs).

/** Sortable, unique id: 10 chars of time + 16 random chars (ULID-style, Crockford base32). */
const B32 = '0123456789ABCDEFGHJKMNPQRSTVWXYZ';
export function uid() {
  let t = Date.now(), time = '';
  for (let i = 0; i < 10; i++) { time = B32[t % 32] + time; t = Math.floor(t / 32); }
  const r = new Uint8Array(16); crypto.getRandomValues(r);
  let rand = ''; for (const b of r) rand += B32[b % 32];
  return time + rand;
}

export const now = () => new Date().toISOString();

/** Escape text for safe insertion into HTML (text nodes and quoted attributes). */
export function esc(v) {
  return String(v ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}

/** Deep clone plain data (records, kits, projects). Blobs are kept by reference. */
export function clone(v) {
  if (v === null || typeof v !== 'object') return v;
  if (v instanceof Blob || v instanceof Date) return v;
  if (Array.isArray(v)) return v.map(clone);
  const o = {}; for (const k of Object.keys(v)) o[k] = clone(v[k]); return o;
}

export function debounce(fn, ms) {
  let t; const d = (...a) => { clearTimeout(t); t = setTimeout(() => fn(...a), ms); };
  d.flush = (...a) => { clearTimeout(t); fn(...a); }; d.cancel = () => clearTimeout(t);
  return d;
}

/** Lowercase for use mid-sentence, but keep acronyms (HVAC, AC, BBQ) and words like "iPhone" as written. */
export function midSentence(text) {
  return String(text ?? '').split(/(\s+)/).map(w => (/^[A-Z][a-z'’-]*(?:[.,!?:;]*)$/.test(w) ? w.toLowerCase() : w)).join('');
}
/** URL-safe slug: "Joe's BBQ & Grill" -> "joes-bbq-grill" */
export function slugify(s) {
  return String(s || '').toLowerCase().normalize('NFKD').replace(/[̀-ͯ]/g, '')
    .replace(/['’]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 60) || 'page';
}

// ---------- Money: always integer cents ----------
/** Parse "$1,250.50", "1250.5", "1,250" into cents (integer). Returns null when not a number. */
export function toCents(v) {
  if (typeof v === 'number') return Number.isFinite(v) ? Math.round(v * 100) : null;
  const s = String(v ?? '').replace(/[$,\s]/g, '');
  if (!/^-?\d*(\.\d*)?$/.test(s) || s === '' || s === '.' || s === '-') return null;
  const neg = s.startsWith('-'); const [w, f = ''] = s.replace('-', '').split('.');
  const cents = Number(w || 0) * 100 + Number((f + '00').slice(0, 2)) + (Number(f[2] || 0) >= 5 ? 1 : 0);
  return neg ? -cents : cents;
}
/** Format cents as "$1,250" (no cents when whole) or "$1,250.50". */
export function money(cents, { always = false } = {}) {
  if (cents == null || !Number.isFinite(cents)) return '';
  const neg = cents < 0, c = Math.abs(Math.round(cents));
  const whole = Math.floor(c / 100).toLocaleString('en-US'), part = String(c % 100).padStart(2, '0');
  return (neg ? '-' : '') + '$' + whole + (always || part !== '00' ? '.' + part : '');
}
export function moneyRange(min, max) {
  if (min == null && max == null) return '';
  if (min === max || max == null) return money(min);
  if (min == null) return money(max);
  return money(min) + '–' + money(max);
}

// ---------- Phone, email, url ----------
/** Normalize a US phone to "(864) 555-0123"; returns the input trimmed when it isn't 10/11 digits. */
export function formatPhone(p) {
  const d = String(p || '').replace(/\D/g, '');
  const n = d.length === 11 && d[0] === '1' ? d.slice(1) : d;
  return n.length === 10 ? `(${n.slice(0, 3)}) ${n.slice(3, 6)}-${n.slice(6)}` : String(p || '').trim();
}
/** E.164 for tel: links: "+18645550123". Empty string when not a valid US number. */
export function telHref(p) {
  const d = String(p || '').replace(/\D/g, '');
  const n = d.length === 11 && d[0] === '1' ? d.slice(1) : d;
  return n.length === 10 ? '+1' + n : '';
}
export const isEmail = e => /^[^\s@<>()]+@[^\s@<>()]+\.[a-z]{2,}$/i.test(String(e || '').trim());
export function normalizeUrl(u) {
  const s = String(u || '').trim(); if (!s) return '';
  const withProto = /^https?:\/\//i.test(s) ? s : 'https://' + s.replace(/^\/+/, '');
  try { const url = new URL(withProto); return /\./.test(url.hostname) ? url.href.replace(/\/$/, '') : ''; } catch { return ''; }
}
/** Only allow http(s), mailto and tel links into rendered sites. */
export function safeHref(u) {
  const s = String(u || '').trim();
  if (/^(https?:|mailto:|tel:|sms:|#|\/)/i.test(s)) return s;
  return normalizeUrl(s);
}

// ---------- Dates ----------
export const DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
export const DAY_SHORT = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
/** "17:30" -> "5:30 PM"; "09:00" -> "9 AM" */
export function fmtTime(t) {
  const m = /^([01]?\d|2[0-3]):([0-5]\d)$/.exec(String(t || '')); if (!m) return ''; // never echo unexpected text
  let h = +m[1]; const ap = h >= 12 ? 'PM' : 'AM'; h = h % 12 || 12;
  return m[2] === '00' ? `${h} ${ap}` : `${h}:${m[2]} ${ap}`;
}
export function fmtDate(iso, opts = { month: 'short', day: 'numeric', year: 'numeric' }) {
  if (!iso) return ''; const d = new Date(iso); return isNaN(d) ? '' : d.toLocaleDateString('en-US', opts);
}
export function ago(iso) {
  const s = (Date.now() - new Date(iso)) / 1000; if (!isFinite(s)) return '';
  if (s < 45) return 'just now'; if (s < 3600) return Math.round(s / 60) + ' min ago';
  if (s < 86400) return Math.round(s / 3600) + ' h ago'; if (s < 86400 * 7) return Math.round(s / 86400) + ' d ago';
  return fmtDate(iso);
}
export function bytes(n) {
  if (!n && n !== 0) return ''; if (n < 1024) return n + ' B';
  if (n < 1048576) return (n / 1024).toFixed(n < 10240 ? 1 : 0) + ' KB'; return (n / 1048576).toFixed(1) + ' MB';
}

/** Get/set nested values by path "business.address.city" (arrays by index). */
export function getPath(o, path) { return String(path).split('.').reduce((a, k) => (a == null ? a : a[k]), o); }
export function setPath(o, path, v) {
  const ks = String(path).split('.'); let a = o;
  for (let i = 0; i < ks.length - 1; i++) { if (a[ks[i]] == null || typeof a[ks[i]] !== 'object') a[ks[i]] = /^\d+$/.test(ks[i + 1]) ? [] : {}; a = a[ks[i]]; }
  a[ks[ks.length - 1]] = v; return o;
}

/** Trigger a file download from a Blob or string. */
export function download(name, data, type = 'application/octet-stream') {
  const blob = data instanceof Blob ? data : new Blob([data], { type });
  const url = URL.createObjectURL(blob); const a = document.createElement('a');
  a.href = url; a.download = name; document.body.appendChild(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 4000);
}
export async function blobToDataURL(blob) {
  if (typeof FileReader !== 'undefined') return new Promise((res, rej) => { const r = new FileReader(); r.onload = () => res(r.result); r.onerror = () => rej(r.error); r.readAsDataURL(blob); });
  // No FileReader (Node tests): encode the bytes directly.
  const b = new Uint8Array(await blob.arrayBuffer()); let s = '';
  for (let i = 0; i < b.length; i += 0x8000) s += String.fromCharCode(...b.subarray(i, i + 0x8000));
  return `data:${blob.type || 'application/octet-stream'};base64,${btoa(s)}`;
}
/** Decode a data: URL into a Blob without fetch() (the app's CSP blocks fetching data: URLs). */
export async function dataURLToBlob(u) {
  const m = /^data:([^;,]*)((?:;[^;,]*)*?)(;base64)?,(.*)$/s.exec(String(u));
  if (!m) throw new Error('Not a data URL');
  const type = m[1] || 'application/octet-stream';
  if (!m[3]) return new Blob([decodeURIComponent(m[4])], { type });
  const bin = atob(m[4]), out = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
  return new Blob([out], { type });
}
export const sleep = ms => new Promise(r => setTimeout(r, ms));
