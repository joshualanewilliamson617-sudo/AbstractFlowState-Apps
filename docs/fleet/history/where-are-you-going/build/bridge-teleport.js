<script>
/* Bridge for "Where are you going?": tells the page about each jump, and starts a jump when asked. Nothing in Teleport as Reprojection is changed. */
(function () {
  if (window.parent === window) return;
  var was = 'rest', a = null, b = null;
  function pack(i) { var t = tiles[i]; return { x: t.cx, z: t.cy, K: t.K.slice(), fat: t.fat, c0: t.v[0].slice() }; }
  function send(kind) {
    window.parent.postMessage({ wayg: 'teleport', kind: kind, A: a, B: b, slice: sliceAngle, latticeY: LATTICE_Y, dur: DUR, side: SIDE,
      cubes: cubes.map(function (c) { return { x: c.x, y: c.y, z: c.z }; }), tiles: tiles.length }, '*');
  }
  setInterval(function () {
    if (phase === was) return;
    if (phase === 'jump') { a = pack(home); b = pack(dest); send('start'); }
    else if (a) send('land');
    was = phase;
  }, 50);
  addEventListener('message', function (e) { if (e.data && e.data.wayg === 'go') teleport(); });
  window.parent.postMessage({ wayg: 'teleport', kind: 'ready' }, '*');
})();
</script>
