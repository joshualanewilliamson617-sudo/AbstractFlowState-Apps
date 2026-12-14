// Live device preview. The site renders inside frame.html (sandboxed, no access to app storage)
// at a real device width, then is scaled down to fit the stage.
import { icon } from '../ui/icons.js';
import { toast } from '../ui/dom.js';
import { debounce } from '../core/util.js';

export const DEVICES = {
  desktop: { label: 'Desktop', w: 1280, h: 800, icon: 'desktop' },
  tablet: { label: 'Tablet', w: 820, h: 1180, icon: 'tablet', rotates: true },
  phone: { label: 'Phone', w: 390, h: 844, icon: 'mobile', rotates: true },
};

/**
 * Mount a preview into `host`. getHtml() returns the full site HTML (async ok).
 * Returns { update(), destroy(), setDevice(name) }.
 */
export function createPreview(host, getHtml, { device = 'desktop', onEdit = null, onLink = null, edit = true } = {}) {
  let dev = device, landscape = false, ready = false, pending = null, destroyed = false, editMode = !!onEdit && edit, focused = false, deferred = false;
  host.innerHTML = `
    <div class="preview-bar">
      <div class="seg" role="group" aria-label="Preview device">${Object.entries(DEVICES).map(([k, d]) => `<button type="button" data-dev="${k}" aria-pressed="${k === dev}">${icon(d.icon)}<span>${d.label}</span></button>`).join('')}</div>
      <button class="btn sm" type="button" data-rotate aria-label="Rotate device">${icon('rotate')}<span>Rotate</span></button>
      ${onEdit ? `<button class="btn sm" type="button" data-editmode aria-pressed="${editMode}" title="Tap text in the preview to change it">${icon('edit')}<span>Tap to edit</span></button>` : ''}
      <span class="label" data-size aria-live="polite"></span>
    </div>
    <div class="stage" data-stage><div data-sizer style="position:relative"><div class="device" data-device>
      <iframe title="Live preview of the client website" sandbox="allow-scripts" src="frame.html" loading="eager"></iframe></div></div></div>`;
  const stage = host.querySelector('[data-stage]'), sizer = host.querySelector('[data-sizer]'), box = host.querySelector('[data-device]');
  const frame = host.querySelector('iframe');

  function layout() {
    const d = DEVICES[dev]; const w = landscape && d.rotates ? d.h : d.w, h = landscape && d.rotates ? d.w : d.h;
    const avail = Math.max(240, stage.clientWidth - 32);
    const maxH = Math.max(420, window.innerHeight - 230);
    const scale = Math.min(1, avail / w, dev === 'desktop' ? 1 : maxH / h);
    const viewH = dev === 'desktop' ? Math.max(h, maxH / scale) : h;
    Object.assign(box.style, { width: w + 'px', height: viewH + 'px', transform: `scale(${scale})`, transformOrigin: 'top left', position: 'absolute', left: '0', top: '0' });
    box.dataset.device = dev;
    Object.assign(sizer.style, { width: w * scale + 'px', height: viewH * scale + 'px' });
    host.querySelector('[data-size]').textContent = `${w}×${h}${scale < 1 ? ` · ${Math.round(scale * 100)}%` : ''}`;
    host.querySelector('[data-rotate]').disabled = !d.rotates;
  }
  host.querySelectorAll('[data-dev]').forEach(b => b.addEventListener('click', () => {
    dev = b.dataset.dev; landscape = false; host.querySelectorAll('[data-dev]').forEach(x => x.setAttribute('aria-pressed', String(x === b))); layout();
  }));
  host.querySelector('[data-rotate]').addEventListener('click', () => { landscape = !landscape; layout(); });
  const editBtn = host.querySelector('[data-editmode]');
  editBtn?.addEventListener('click', () => { editMode = !editMode; editBtn.setAttribute('aria-pressed', String(editMode)); sendMode(); });
  function sendMode() { if (ready) frame.contentWindow?.postMessage({ type: 'editMode', on: editMode }, '*'); }
  const ro = new ResizeObserver(() => layout()); ro.observe(stage);
  addEventListener('resize', layout);

  function onMsg(e) {
    if (e.source !== frame.contentWindow) return;
    if (e.data?.type === 'ready') { ready = true; sendMode(); if (pending) post(pending, false); }
    if (e.data?.type === 'focus') { focused = !!e.data.on; if (!focused && deferred) { deferred = false; update(); } }
    if (e.data?.type === 'edit' && onEdit && typeof e.data.key === 'string' && typeof e.data.text === 'string') onEdit(e.data.key, e.data.text.slice(0, 5000));
    if (e.data?.type === 'link' && typeof e.data.href === 'string' && onLink?.(e.data.href)) return;
    if (e.data?.type === 'link') toast(/^tel:/.test(e.data.href) ? `Call button works on the live site (${e.data.href.slice(4)})` : 'Links open on the live site, not in the preview.', { ms: 2500 });
  }
  addEventListener('message', onMsg);
  let first = true;
  function post(html, keep, top = false) { frame.contentWindow.postMessage({ type: 'render', html, keepScroll: keep && !top }, '*'); }
  let toTop = false;
  async function render() {
    if (destroyed) return;
    // Never redraw under Lane's cursor: wait until the text he's editing loses focus.
    if (focused) { deferred = true; return; }
    host.closest('.ws-main')?.classList.add('rendering');
    const html = await getHtml();
    if (destroyed) return;
    pending = html;
    if (ready) post(html, !first, toTop);
    first = false; toTop = false;
  }
  const update = debounce(render, 250);
  layout(); render();
  return {
    update, renderNow: render,
    /** Show another page of the site, from the top. */
    showPage() { toTop = true; update.cancel?.(); render(); },
    setEdit(on) { editMode = !!on; editBtn?.setAttribute('aria-pressed', String(editMode)); sendMode(); },
    scrollTo(selector) { frame.contentWindow?.postMessage({ type: 'scrollTo', selector }, '*'); },
    destroy() { destroyed = true; ro.disconnect(); removeEventListener('message', onMsg); removeEventListener('resize', layout); update.cancel(); },
  };
}
