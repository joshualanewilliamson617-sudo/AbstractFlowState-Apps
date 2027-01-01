<script>
/* ---- bridge added by build.py: tells the page that holds 3D Lab Works which bench panel is open.
        It only reads the app's own state. No function of the app is changed. ---- */
(function(){
  if (window.parent === window) return;
  var last = null;
  setInterval(function(){
    var t = '';
    try { if (PN.open) t = document.getElementById('ptitle').textContent || ''; } catch (e) {}
    if (t !== last) { last = t; try { parent.postMessage({ blw: 'lab', panel: t }, '*'); } catch (e) {} }
  }, 400);
})();
</script>
