<script>
/* ---- bridge added by build.py: tells the page that holds Bio Lab which grade is open, and opens a grade when asked.
        It only reads the app's own state. No function of the app is changed. ---- */
(function(){
  if (window.parent === window) return;
  var last = '';
  setInterval(function(){
    var g = N.scr === 'home' ? 0 : N.grade, now = N.scr + ':' + g;
    if (now !== last) { last = now; try { parent.postMessage({ blw: 'bio', grade: g }, '*'); } catch (e) {} }
  }, 300);
  addEventListener('message', function(e){
    var d = e.data; if (!d || d.app !== 'bio') return;
    if (d.blwGo && TOPIC[d.blwGo]) go('grade', d.blwGo);
    /* leaving the Bio Lab tab while a lesson is being read aloud: open the same screen again, which stops the voice cleanly */
    if (d.blwLeave) { try { if (self.speechSynthesis && speechSynthesis.speaking) go(N.scr, N.grade, N.sample); } catch (err) {} }
  });
})();
</script>
