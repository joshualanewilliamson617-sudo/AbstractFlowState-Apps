// DOM helpers: element creation, delegated two-way binding, dialogs, toasts, live announcements.
import { esc, getPath, setPath, uid, toCents } from '../core/util.js';
import { icon } from './icons.js';

export const $ = (sel, root = document) => root.querySelector(sel);
export const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];

/** Build a DOM fragment from an HTML string (only ever from our own templates with escaped data). */
export function frag(html) { const t = document.createElement('template'); t.innerHTML = html.trim(); return t.content; }
export function el(html) { return frag(html).firstElementChild; }

/** Screen-reader announcement (polite). */
export function announce(msg) { const r = $('#live'); if (!r) return; r.textContent = ''; setTimeout(() => { r.textContent = msg; }, 30); }

// ---------- Field templates (return HTML strings) ----------
// Every input gets a <label for>. `path` is where the value lives in the bound model.
let n = 0; const fid = () => 'f' + (++n);

export function textField({ label, path, value = '', type = 'text', help = '', placeholder = '', max = 0, full = false, required = false, autocomplete = 'off', inputmode = '' }) {
  const id = fid();
  return `<div class="field${full ? ' full' : ''}"><label for="${id}">${esc(label)}${required ? ' *' : ''}</label>
    <input class="input" id="${id}" type="${type}" data-path="${esc(path)}" value="${esc(value)}" placeholder="${esc(placeholder)}" autocomplete="${autocomplete}"
     ${inputmode ? `inputmode="${inputmode}"` : ''} ${max ? `maxlength="${max}" data-count="${max}"` : ''} ${required ? 'required aria-required="true"' : ''} ${help ? `aria-describedby="${id}h"` : ''}>
    ${max ? `<span class="count" aria-live="polite">${String(value).length}/${max}</span>` : ''}
    ${help ? `<p class="help" id="${id}h">${help}</p>` : ''}</div>`;
}
export function areaField({ label, path, value = '', help = '', placeholder = '', rows = 4, max = 0, full = true }) {
  const id = fid();
  return `<div class="field${full ? ' full' : ''}"><label for="${id}">${esc(label)}</label>
    <textarea class="textarea" id="${id}" rows="${rows}" data-path="${esc(path)}" placeholder="${esc(placeholder)}" ${max ? `maxlength="${max}" data-count="${max}"` : ''} ${help ? `aria-describedby="${id}h"` : ''}>${esc(value)}</textarea>
    ${max ? `<span class="count" aria-live="polite">${String(value).length}/${max}</span>` : ''}
    ${help ? `<p class="help" id="${id}h">${help}</p>` : ''}</div>`;
}
export function selectField({ label, path, value = '', options = [], help = '', full = false }) {
  const id = fid();
  const opts = options.map(o => { const [v, t] = Array.isArray(o) ? o : [o, o]; return `<option value="${esc(v)}"${String(v) === String(value) ? ' selected' : ''}>${esc(t)}</option>`; }).join('');
  return `<div class="field${full ? ' full' : ''}"><label for="${id}">${esc(label)}</label><select class="select" id="${id}" data-path="${esc(path)}" ${help ? `aria-describedby="${id}h"` : ''}>${opts}</select>${help ? `<p class="help" id="${id}h">${help}</p>` : ''}</div>`;
}
export function checkField({ label, path, checked = false, help = '' }) {
  const id = fid();
  return `<label class="check" for="${id}"><input type="checkbox" id="${id}" data-path="${esc(path)}" data-type="bool"${checked ? ' checked' : ''}><span>${label}${help ? `<br><small class="dim">${help}</small>` : ''}</span></label>`;
}
export function switchField({ label, path, checked = false }) {
  const id = fid();
  return `<label class="switch" for="${id}"><input type="checkbox" role="switch" id="${id}" data-path="${esc(path)}" data-type="bool"${checked ? ' checked' : ''}><span>${label}</span></label>`;
}

/**
 * Two-way bind inputs inside `root` with [data-path] to `model`.
 * onChange(path, value) runs after each change (use it to queue a save and refresh preview).
 * data-type="number" | "cents" | "bool" | "list" (one per line) control parsing.
 */
export function bind(root, model, onChange, { parse = {} } = {}) {
  const read = (inp) => {
    const t = inp.dataset.type;
    if (t === 'bool') return inp.checked;
    if (t === 'number') return inp.value === '' ? null : Number(inp.value);
    if (t === 'list') return inp.value.split('\n').map(s => s.trim()).filter(Boolean);
    if (t === 'cents') { const c = toCents(inp.value); if (inp.value.trim() !== '' && c == null) inp.setAttribute('aria-invalid', 'true'); else inp.removeAttribute('aria-invalid'); return inp.value.trim() === '' ? null : c; }
    if (parse[inp.dataset.path]) return parse[inp.dataset.path](inp.value);
    return inp.value;
  };
  const handler = (e) => {
    const inp = e.target.closest('[data-path]'); if (!inp || !root.contains(inp)) return;
    if (e.type === 'input' && (inp.type === 'checkbox' || inp.tagName === 'SELECT')) return; // handled by change
    const v = read(inp);
    setPath(model, inp.dataset.path, v);
    if (inp.dataset.count) { const c = inp.parentElement.querySelector('.count'); if (c) { c.textContent = `${inp.value.length}/${inp.dataset.count}`; } }
    onChange?.(inp.dataset.path, v, inp);
  };
  root.addEventListener('input', handler);
  root.addEventListener('change', handler);
  return () => { root.removeEventListener('input', handler); root.removeEventListener('change', handler); };
}

/** Put model values back into bound inputs (after an external change like paste-sort). */
export function refill(root, model) {
  $$('[data-path]', root).forEach(inp => {
    const v = getPath(model, inp.dataset.path);
    if (inp.dataset.type === 'bool') inp.checked = !!v;
    else if (inp.dataset.type === 'list') inp.value = (v || []).join('\n');
    else if (inp.dataset.type === 'cents') inp.value = v == null ? '' : (v / 100).toFixed(v % 100 ? 2 : 0);
    else if (document.activeElement !== inp) inp.value = v ?? '';
  });
}

// ---------- Toasts ----------
export function toast(msg, { action, actionLabel = 'Undo', ms = 5000 } = {}) {
  const box = $('#toasts'); if (!box) return;
  const t = el(`<div class="toast" role="status"><span class="msg">${esc(msg)}</span>${action ? `<button class="btn sm" type="button">${esc(actionLabel)}</button>` : ''}<button class="btn sm icon ghost" type="button" aria-label="Dismiss">${icon('x')}</button></div>`);
  const close = () => { t.classList.add('out'); setTimeout(() => t.remove(), 260); };
  if (action) t.querySelector('.btn:not(.icon)').addEventListener('click', () => { action(); close(); });
  t.querySelector('.icon').addEventListener('click', close);
  box.appendChild(t); setTimeout(close, ms);
  while (box.children.length > 4) box.firstElementChild.remove();
}

// ---------- Dialogs ----------
/**
 * Open a modal dialog. `body` is an HTML string or a Node. Buttons: [{label, value, cls}].
 * Resolves with the clicked button's value (or null when dismissed).
 * onOpen(dialogEl, close) lets callers wire up content.
 */
export function dialog({ title, body = '', buttons = [{ label: 'Close', value: null }], wide = false, onOpen }) {
  return new Promise((resolve) => {
    const id = 'dlg' + uid().slice(-6);
    const d = el(`<dialog class="dlg${wide ? ' wide' : ''}" aria-labelledby="${id}"><div class="dlg-head"><h2 id="${id}">${esc(title)}</h2>
      <button class="btn sm icon ghost" type="button" data-x aria-label="Close">${icon('x')}</button></div><div class="dlg-body"></div>
      <div class="dlg-foot">${buttons.map((b, i) => `<button class="btn ${b.cls || ''}" type="button" data-i="${i}">${esc(b.label)}</button>`).join('')}</div></dialog>`);
    const bodyEl = d.querySelector('.dlg-body');
    if (typeof body === 'string') bodyEl.innerHTML = body; else bodyEl.appendChild(body);
    let result = null;
    const close = (v = null) => { result = v; d.close(); };
    d.addEventListener('click', (e) => {
      if (e.target === d) return close(null); // click on backdrop
      const b = e.target.closest('[data-i]'); if (b) { const btn = buttons[+b.dataset.i]; if (btn.onClick) { const r = btn.onClick(d, close); if (r === false) return; } close(btn.value); }
      if (e.target.closest('[data-x]')) close(null);
    });
    d.addEventListener('close', () => { d.remove(); resolve(result); });
    document.body.appendChild(d); d.showModal();
    onOpen?.(d, close);
    const first = d.querySelector('.dlg-body input,.dlg-body textarea,.dlg-body select'); (first || d.querySelector('.dlg-foot .btn:last-child'))?.focus();
  });
}
export async function confirmDlg(title, message, okLabel = 'OK', danger = false) {
  return (await dialog({ title, body: `<p>${esc(message)}</p>`, buttons: [{ label: 'Cancel', value: false }, { label: okLabel, value: true, cls: danger ? 'danger' : 'silver' }] })) === true;
}
export async function promptDlg(title, label, value = '') {
  let v = value;
  const r = await dialog({
    title, body: textField({ label, path: 'v', value }),
    buttons: [{ label: 'Cancel', value: null }, { label: 'OK', cls: 'silver', value: true, onClick: (d) => { v = d.querySelector('input').value; } }],
    onOpen: (d, close) => d.querySelector('input').addEventListener('keydown', e => { if (e.key === 'Enter') { v = e.target.value; close(true); } }),
  });
  return r === true ? v.trim() : null;
}

/** Open a file picker and resolve with the chosen File list. */
export function pickFiles({ accept = '', multiple = false } = {}) {
  return new Promise((resolve) => {
    const inp = document.createElement('input'); inp.type = 'file'; inp.accept = accept; inp.multiple = multiple;
    inp.style.display = 'none'; document.body.appendChild(inp);
    inp.addEventListener('change', () => { resolve([...inp.files]); inp.remove(); });
    inp.addEventListener('cancel', () => { resolve([]); inp.remove(); });
    inp.click();
  });
}

export async function copyText(text) {
  try { await navigator.clipboard.writeText(text); return true; }
  catch {
    const ta = el('<textarea style="position:fixed;opacity:0"></textarea>'); ta.value = text; document.body.appendChild(ta); ta.select();
    let ok = false; try { ok = document.execCommand('copy'); } catch { } ta.remove(); return ok;
  }
}
