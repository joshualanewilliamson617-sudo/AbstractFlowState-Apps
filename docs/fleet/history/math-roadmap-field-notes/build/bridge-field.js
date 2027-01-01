<script>
/* Math Pro bridge for Math Field: tells the page which lesson is open, and opens a lesson when asked. Nothing in Math Field is changed. */
(function () {
  if (window.parent === window) return;
  var last = null;
  function cur() { var m = /^#l-([a-z]\d+)/.exec(location.hash || ''); return m ? m[1] : ''; }
  function tell() { var c = cur(); if (c !== last) { last = c; window.parent.postMessage({ mrf: 'field', topic: c }, '*'); } }
  addEventListener('message', function (e) { var d = e.data; if (d && d.app === 'field' && typeof d.mrfGo === 'string' && /^[a-z]\d+$/.test(d.mrfGo)) location.hash = '#l-' + d.mrfGo; });
  /* Inside Math Pro this page has no address of its own, so a plain "#..." link would load Math Pro again inside this frame. Move the hash by hand instead. */
  document.addEventListener('click', function (e) {
    var a = e.target && e.target.closest ? e.target.closest('a[href^="#"]') : null;
    if (!a || e.defaultPrevented) return;
    e.preventDefault();
    var h = a.getAttribute('href');
    if (location.hash !== h) location.hash = h;
  });
  setInterval(tell, 400); tell();
})();
</script>
