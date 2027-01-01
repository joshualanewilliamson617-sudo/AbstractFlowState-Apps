<script>
/* ---- the Updates menu (added by the "Where are you going?" build, never part of the app's own file) ----
   A lime green button with indigo lettering, beside the app's controls button.
   It lists this app's versions: the base line and every update built on it. Picking one asks the shell to open it.
   window.WAYG = { app, cur, versions:[{id,name,date,note}] } is written by build.py just above this script. */
(function () {
  var W = window.WAYG;
  if (!W || !W.versions || !W.versions.length) return;
  /* where the button goes in each app: inPanel = the button that hides the controls, float = the button that shows them */
  var SPOT = { Whitehole: { inPanel: '#hideBtn', float: '#peek' }, Volume: { inPanel: '#close', float: '#open' } }[W.app] || {};
  var css = document.createElement('style');
  css.textContent =
    '.waygUpd{all:initial;box-sizing:border-box;font:700 12.5px/1 system-ui,sans-serif;background:#a6ff00;color:#3a0ca3;' +
    'border:1px solid #3a0ca3;border-radius:8px;padding:8px 11px;cursor:pointer;white-space:nowrap;z-index:40}' +
    '.waygUpd:focus-visible{outline:2px solid #fff;outline-offset:2px}' +
    '.waygUpd.float{position:fixed}' +
    '#waygMenu{all:initial;box-sizing:border-box;position:fixed;z-index:41;width:270px;max-width:calc(100vw - 16px);max-height:70vh;overflow:auto;' +
    'background:#a6ff00;color:#3a0ca3;border:1px solid #3a0ca3;border-radius:10px;padding:6px;font:13px/1.35 system-ui,sans-serif;display:none}' +
    '#waygMenu.on{display:block}' +
    '#waygMenu button{all:initial;box-sizing:border-box;display:block;width:100%;font:13px/1.35 system-ui,sans-serif;color:#3a0ca3;' +
    'padding:8px 9px;border-radius:7px;cursor:pointer}' +
    '#waygMenu button:hover,#waygMenu button:focus-visible{background:#d2ff7a}' +
    '#waygMenu button[aria-current="true"]{box-shadow:inset 0 0 0 2px #3a0ca3}' +
    '#waygMenu b{font-weight:700;display:block}' +
    '#waygMenu small{font-size:11.5px;display:block;opacity:.9}';
  document.head.appendChild(css);

  var menu = document.createElement('div'); menu.id = 'waygMenu'; menu.setAttribute('role', 'menu');
  W.versions.forEach(function (v) {
    var b = document.createElement('button'), here = v.id === W.cur;
    b.setAttribute('role', 'menuitem'); b.setAttribute('aria-current', here ? 'true' : 'false');
    var t = document.createElement('b'); t.textContent = v.name + (here ? ' (open now)' : '');
    var s = document.createElement('small'); s.textContent = v.date + '. ' + v.note;
    b.appendChild(t); b.appendChild(s);
    b.onclick = function () { menu.classList.remove('on'); if (!here) parent.postMessage({ wayg: 'version', app: W.app, id: v.id }, '*'); };
    menu.appendChild(b);
  });
  document.body.appendChild(menu);

  function make(floating) {
    var b = document.createElement('button');
    b.className = 'waygUpd' + (floating ? ' float' : ''); b.type = 'button';
    b.textContent = 'Updates \u25BE'; b.setAttribute('aria-haspopup', 'menu');
    b.onclick = function (e) {
      e.stopPropagation();
      var on = !menu.classList.contains('on');
      menu.classList.toggle('on', on);
      if (!on) return;
      var r = b.getBoundingClientRect(), w = Math.min(270, innerWidth - 16), h = menu.offsetHeight;
      menu.style.left = Math.max(8, Math.min(innerWidth - w - 8, r.left)) + 'px';
      menu.style.top = (r.bottom + 6 + h <= innerHeight ? r.bottom + 6 : Math.max(8, r.top - 6 - h)) + 'px';
    };
    return b;
  }
  document.addEventListener('click', function (e) { if (!menu.contains(e.target)) menu.classList.remove('on'); });

  var floatBtn = make(true); document.body.appendChild(floatBtn);
  var panelBtn = null, hideEl = SPOT.inPanel && document.querySelector(SPOT.inPanel), showEl = SPOT.float && document.querySelector(SPOT.float);
  if (hideEl) {                       /* beside the button that hides the controls */
    panelBtn = make(false);
    hideEl.parentNode.insertBefore(panelBtn, hideEl);
    if (W.app === 'Whitehole') panelBtn.style.cssText = 'position:absolute;top:14px;right:74px';
    if (W.app === 'Volume') { panelBtn.style.marginLeft = 'auto'; hideEl.style.marginLeft = '8px'; }
  }
  function seen(el) { return !!el && el.getClientRects().length > 0 && getComputedStyle(el).visibility !== 'hidden'; }
  function place() {
    if (!showEl) {                    /* an app with no controls button: top right corner */
      floatBtn.style.top = '10px'; floatBtn.style.right = '10px'; floatBtn.style.display = ''; return;
    }
    var open = !seen(showEl);         /* the controls are open: the button in the panel is used, and the other way round */
    if (panelBtn) panelBtn.style.visibility = open ? '' : 'hidden';
    if (open) { floatBtn.style.display = 'none'; return; }
    floatBtn.style.display = '';
    var r = showEl.getBoundingClientRect(), w = floatBtn.offsetWidth;
    var left = r.right + 8 + w <= innerWidth - 4 ? r.right + 8 : r.left - 8 - w;
    floatBtn.style.left = Math.max(4, left) + 'px';
    floatBtn.style.top = (r.top + (r.height - floatBtn.offsetHeight) / 2) + 'px';
  }
  var due = false;
  function soon() { if (due) return; due = true; requestAnimationFrame(function () { due = false; place(); }); }
  new MutationObserver(soon).observe(document.body, { attributes: true, subtree: true, attributeFilter: ['class', 'style', 'hidden'] });
  addEventListener('resize', soon);
  place(); setTimeout(place, 400);
})();
</script>
