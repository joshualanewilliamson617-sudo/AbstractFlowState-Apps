<script>
/* ---- bridge added by build.py: opens a topic when the page that holds this app asks ---- */
addEventListener('message', function(e){ var d = e.data; if (d && d.mrfGo && d.app === 'road' && window.__MR) window.__MR.set(d.mrfGo); });
</script>
