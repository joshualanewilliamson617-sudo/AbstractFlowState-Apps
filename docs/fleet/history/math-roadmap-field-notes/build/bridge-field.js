<script>
/* Math Pro bridge for Math Field: tells the page which lesson is open, and opens a lesson when asked. Nothing in Math Field is changed. */
(function () {
  if (window.parent === window) return;
  var last = null;
  function cur() { var m = /^#l-([a-z]\d+)/.exec(location.hash || ''); return m ? m[1] : ''; }
  function tell() { var c = cur(); if (c !== last) { last = c; window.parent.postMessage({ mrf: 'field', topic: c }, '*'); } }
  addEventListener('message', function (e) { var d = e.data; if (d && d.app === 'field' && typeof d.mrfGo === 'string' && /^[a-z]\d+$/.test(d.mrfGo)) location.hash = '#l-' + d.mrfGo; });
  setInterval(tell, 400); tell();
})();
</script>
