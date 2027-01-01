
/* ---- bridge added by build.py: tells the page that holds this app which topic is open, and opens a topic when asked ---- */
(function(){
  if (window.parent === window) return;
  var tell = function(){ try { parent.postMessage({ mrf: 'notes', topic: cur.id }, '*'); } catch (e) {} };
  var old = select;
  select = function(id){ old(id); tell(); };
  addEventListener('message', function(e){ var d = e.data; if (d && d.mrfGo && d.app === 'notes') select(d.mrfGo); });
  tell();
})();
