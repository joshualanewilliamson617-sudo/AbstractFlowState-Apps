
/* ---- Lattice Cypher Field bridge (added by build.py; the app code above is unchanged) ---- */
;(function () {
  var SAMPLE = 'The lattice remembers what the rings forget.';
  var base = null;
  function dustArr() {
    if (V.dust2) return V.dust2;
    try { return V.dust.geometry.attributes.position.array; } catch (e) { return null; }
  }
  function dustRot() {
    if (V.dustRot) return V.dustRot;
    try { return { x: V.dust.rotation.x, y: V.dust.rotation.y }; } catch (e) { return { x: 0, y: 0 }; }
  }
  /* ---- auto run: the rotor sifts each character open by trial and error, one node after another ---- */
  var TRY_MS = 30;      /* time for one trial of the shells */
  var DWELL_MS = 260;   /* pause on a character once it is unlocked */
  var FLY_MS = 420;     /* time for the camera to reach the next node */
  var AR = { on: false, timer: 0, order: -1, k: 0, truth: -1, tries: 0 };
  function unread() { for (var i = 0; i < S.path.length; i++) if (!(S.revealed[i] >= 0)) return i; return -1; }
  function readCount() { var n = 0; for (var i = 0; i < S.path.length; i++) if (S.revealed[i] >= 0) n++; return n; }
  function upd() { try { updateRotor(); } catch (e) {} }
  function arStep() {
    if (!AR.on) return;
    try {
      if (AR.order < 0 || S.revealed[AR.order] >= 0) {
        var i = unread();
        if (i < 0) { AR.on = false; AR.order = -1; try { say('Auto run complete. Every character is unlocked.'); } catch (e) {} return; }
        AR.order = i; AR.k = 0;
        if (S.mode !== 'rotor') setMode('rotor');
        selectNode(S.path[i]);                     /* in rotor mode this also flies the camera to the node */
        S.rotor.r = [0, 0, 0];
        AR.truth = offsetFor(S.cells.get(S.path[i]).node, i);
        camApply(); placeRotor(); upd(); tapeTo(i);
        AR.timer = setTimeout(arStep, FLY_MS); return;
      }
      if (S.selected !== S.path[AR.order]) { selectNode(S.path[AR.order]); camApply(); }
      S.rotor.r = shellsFor(AR.k); AR.tries++;
      if (AR.k === AR.truth) {                     /* the shells are aligned: this character is unlocked */
        revealNode(AR.order);
        syncField(); placeRotor(); upd(); paintTape(); paintStage(); tapeTo(AR.order);
        AR.timer = setTimeout(arStep, DWELL_MS); return;
      }
      placeRotor(); upd();
      AR.k = (AR.k + 1) % 64;
      AR.timer = setTimeout(arStep, TRY_MS);
    } catch (e) { AR.on = false; AR.err = (e && e.message) || String(e); }
  }
  /* watch view: while the run is on, the field fills the frame and the tape sits in one row under it.
     It is a class on <body> and one added style block; turning it off puts the whole app back. */
  var WATCH_CSS = 'body.lcf-watch #app{grid-template-columns:1fr!important;grid-template-rows:minmax(0,1fr) 50px!important;grid-template-areas:"stage" "tape"!important}' +
    'body.lcf-watch #rail,body.lcf-watch #inspect,body.lcf-watch #stagetools,body.lcf-watch #hud-br,body.lcf-watch #deck,body.lcf-watch #tapebar .tapehead{display:none!important}' +
    'body.lcf-watch #stage{min-height:0!important}' +
    'body.lcf-watch #tape{padding:6px 10px!important;flex:1 1 auto!important}' +
    'body.lcf-watch #nodecard{left:8px!important;bottom:8px!important;padding:6px 9px!important;min-width:0!important}';
  function ensureCss() {
    if (document.getElementById('lcf-watch-css')) return;
    var st = document.createElement('style'); st.id = 'lcf-watch-css';
    st.textContent = WATCH_CSS + 'body.lcf-free #gl{touch-action:none}';
    document.head.appendChild(st);
  }
  /* ---- camera views: follow the rotor, free (you move it), or circle round the whole lattice ---- */
  var CAM = 'follow', camTimer = 0;
  var FOLLOW_R = 17, ORBIT_R = 0;                 /* camera distance in follow and circle views; pinch zoom changes them */
  var GROW_HOLD = false;                          /* true once the size is set by hand, so zoom stops changing it */
  function sizeNow() { return { freq: S.freq, max: MAX_FREQ, min: minimumFreq(), visible: (V.visible || []).length, hold: GROW_HOLD }; }
  function growTo(f) {
    try {
      GROW_HOLD = true;
      var next = Math.max(minimumFreq(), Math.min(MAX_FREQ, Math.round(f)));
      if (next !== S.freq) { S.freq = next; syncField(); paintStage(); try { updateInspector(); } catch (e) {} }
    } catch (e) {}
    return sizeNow();
  }
  var ZMIN = 9, ZMAX = 15000;                     /* 9 is right on a node; at 15000 the whole field is about one pixel */
  function farFix(r) {
    try {
      if (V.mode2d || !V.camera) return;
      /* the 3D drawing hides things in fog and stops drawing past 900; let both reach as far as the camera is */
      var far = Math.max(900, r * 3);
      if (V.camera.far !== far) { V.camera.far = far; V.camera.updateProjectionMatrix(); }
      if (V.scene && V.scene.fog) V.scene.fog.density = 0.0075 * Math.min(1, 74 / Math.max(74, r));
    } catch (e) {}
  }
  function zoomBy(f) {
    try {
      if (!V.sph || !(f > 0)) return null;
      var base = (V.goal && V.goal.r) || V.sph.r;
      var r = Math.min(ZMAX, Math.max(ZMIN, base * f));
      V.sph.r = r; if (V.goal) V.goal.r = r;
      if (CAM === 'follow') FOLLOW_R = r;
      if (CAM === 'orbit') ORBIT_R = r;
      farFix(r);
      if (!GROW_HOLD) { try { autoShells(); } catch (e) {} }   /* as with the app's own wheel: zooming out grows the field */
      return r;
    } catch (e) { return null; }
  }
  function orbitBy(dx, dy) {
    try {
      if (!V.sph) return;
      V.goal = null;
      V.sph.theta -= dx * 0.005;
      V.sph.phi = Math.min(Math.PI - 0.05, Math.max(0.05, V.sph.phi - dy * 0.005));
    } catch (e) {}
  }
  function camApply() {
    try {
      if (CAM === 'follow') {
        if (S.mode === 'rotor' && S.selected !== null && S.cells.has(S.selected)) flyTo(worldOf(S.cells.get(S.selected).node), FOLLOW_R);
        return;
      }
      V.goal = null;                               /* free and circle: the rotor does not pull the camera */
    } catch (e) {}
  }
  function camTick() {
    if (CAM !== 'orbit' || !V.sph || !V.target) return;
    try {
      var far = ORBIT_R || Math.max(48, 15 * S.freq);
      V.goal = null;
      V.sph.theta += 0.009;                        /* one full circle in about 23 seconds */
      V.sph.r += (far - V.sph.r) * 0.06;
      V.sph.phi += (1.12 - V.sph.phi) * 0.05;
      V.target.x *= 0.9; V.target.y *= 0.9; V.target.z *= 0.9;
    } catch (e) {}
  }
  function setView(v) {
    CAM = (v === 'free' || v === 'orbit') ? v : 'follow';
    clearInterval(camTimer);
    if (CAM === 'orbit') camTimer = setInterval(camTick, 33);
    try { ensureCss(); document.body.classList.toggle('lcf-free', CAM === 'free'); } catch (e) {}
    camApply();
    return CAM;
  }
  function watch(on) {
    try {
      if (on) ensureCss();
      document.body.classList.toggle('lcf-watch', !!on);
      window.dispatchEvent(new Event('resize'));
    } catch (e) {}
  }
  function tapeTo(i) {
    try {
      var t = document.getElementById('tape'), c = t && t.children[i];
      if (c) t.scrollLeft = Math.max(0, c.offsetLeft - t.clientWidth / 2);
    } catch (e) {}
  }
  var auto = {
    watch: watch,
    view: setView,
    zoom: zoomBy,
    grow: growTo,
    size: sizeNow,
    orbitBy: orbitBy,
    start: function () {
      if (!S.ks || !S.path.length) return { ok: false, why: 'locked' };
      var again = false;
      if (unread() < 0) {                          /* all read already: hide them again and run from the start */
        S.guess = S.guess.map(function () { return -1; });
        S.revealed = S.revealed.map(function () { return -1; });
        syncField(); paintTape(); paintStage(); again = true;
      }
      clearTimeout(AR.timer);
      AR.on = true; AR.order = -1; AR.err = '';
      arStep();
      return { ok: true, again: again, total: S.path.length };
    },
    stop: function () { AR.on = false; clearTimeout(AR.timer); },
    status: function () {
      var follow = null;
      try {
        var c = S.selected !== null ? S.cells.get(S.selected) : null;
        if (c && V.target) follow = Math.hypot(V.target.x - c.node.x * UNIT, V.target.y - c.node.y * UNIT, V.target.z - c.node.z * UNIT);
      } catch (e) {}
      return { on: AR.on, read: readCount(), total: S.path.length, done: S.path.length > 0 && unread() < 0,
        order: AR.order, k: AR.k, tries: AR.tries, mode: S.mode, shells: S.rotor.r.slice(), follow: follow,
        camR: V.sph ? V.sph.r : null, view: CAM, theta: V.sph ? V.sph.theta : null, goal: !!V.goal, followR: FOLLOW_R, phi: V.sph ? V.sph.phi : null,
        far: (V.camera && !V.mode2d) ? V.camera.far : null, fog: (V.scene && V.scene.fog && !V.mode2d) ? V.scene.fog.density : null, watch: document.body.classList.contains('lcf-watch'),
        stage: (function () { var e = document.getElementById('stage'); return e ? [e.clientWidth, e.clientHeight] : null; })(), err: AR.err || '' };
    }
  };
  /* Thread patterns. The app lays the message thread by a seeded shuffle ("scatter"). The other patterns
     lay it in a shape. Every reseal uses a fresh seed and a fresh random start, so the thread is
     different every time, whatever the pattern. */
  var PAT = 'scatter', PAT_USED = 'scatter', PHRASE = SAMPLE;
  var PATS = ['scatter', 'spiral', 'shells', 'sweep', 'zigzag'];
  var scatterPath = seededPath;
  function shapedPath(count) {
    var kind = PAT === 'surprise' ? PATS[Math.floor(Math.random() * PATS.length)] : PAT;
    PAT_USED = kind;
    if (kind === 'scatter') return scatterPath(count);
    var usable = S.nodes.filter(function (n) { return n.freq <= S.freq; });
    var ux = Math.random() - 0.5, uy = Math.random() - 0.5, uz = Math.random() - 0.5;
    var dot = function (n) { return n.x * ux + n.y * uy + n.z * uz; };
    var ord;
    if (kind === 'spiral') ord = usable.slice();                                   /* shell by shell, round and round, from the centre out */
    else if (kind === 'shells') ord = usable.slice().sort(function (a, b) { return b.freq - a.freq || dot(a) - dot(b); });   /* outer shell first */
    else ord = usable.slice().sort(function (a, b) { return dot(a) - dot(b); });   /* a flat sheet sweeping through the field */
    if (kind === 'zigzag') { var z = [], lo = 0, hi = ord.length - 1; while (lo <= hi) { z.push(ord[lo++]); if (lo <= hi) z.push(ord[hi--]); } ord = z; }
    var room = Math.max(0, ord.length - count), start = Math.floor(Math.random() * (room + 1));
    var out = ord.slice(start, start + count);
    if (Math.random() < 0.5) out.reverse();
    return out.map(function (n) { return n.id; });
  }
  seededPath = shapedPath;
  async function recipher(o) {
    o = o || {};
    if (!S.password) return { error: 'locked' };
    try { auto.stop(); } catch (e) {}
    if (o.pattern) PAT = o.pattern;
    if (o.phrase) PHRASE = String(o.phrase);
    S.seed = 'AF-' + Math.floor(Math.random() * 1e9).toString(36).toUpperCase();
    var aad = aadOf();
    S.ks = makeKeyScalar(S.password, aad);
    try { var t = await sealMessage(PHRASE, S.password, aad); if (!writeField(t)) return { error: 'The phrase is too long for this field.' }; }
    catch (e) { return { error: (e && e.message) || String(e) }; }
    syncField(); paintTape(); paintStage(); renderInspector();
    try { say('New thread laid: ' + PAT_USED + '.'); } catch (e) {}
    return { thread: S.path.length, pattern: PAT, used: PAT_USED, phrase: PHRASE, seed: S.seed, path: S.path.slice() };
  }
  window.__LCF = {
    ready: true,
    cipher: recipher,
    cipherNow: function () { return { pattern: PAT, used: PAT_USED, phrase: PHRASE, thread: S.path.length, seed: S.seed }; },
    auto: auto,
    unlock: async function (pw) {
      S.password = pw;
      var aad = aadOf();
      S.ks = makeKeyScalar(pw, aad);
      var sealed = false, err = '';
      if (!S.token) {
        try { var t = await sealMessage(SAMPLE, pw, aad); writeField(t); sealed = true; }
        catch (e) { err = (e && e.message) || String(e); }
      }
      syncField(); paintTape(); paintStage(); renderInspector();
      try { say('Key loaded. The thread is lit.'); } catch (e) {}
      return { sealed: sealed, error: err, thread: S.path.length };
    },
    state: function () {
      var cells = [];
      for (var i = 0; i < S.nodes.length; i++) {
        var n = S.nodes[i];
        if (n.freq > S.freq) continue;
        var c = S.cells.get(n.id);
        if (!c) continue;
        var rev = c.order >= 0 ? S.revealed[c.order] : -1;
        cells.push([n.id, n.freq, c.order, ALPHABET[c.stored], rev >= 0 ? ALPHABET[rev] : '']);
      }
      return { freq: S.freq, hasKey: !!S.ks, hasToken: !!S.token, path: S.path.slice(),
        selected: S.selected, cells: cells, webgl: !V.mode2d };
    },
    addr: function (id) {
      var c = S.cells.get(id);
      if (!c) return { none: true };
      var n = c.node;
      var out = { id: id, x: n.x, y: n.y, z: n.z, shell: n.freq, order: c.order };
      if (!S.ks) { out.nokey = true; return out; }
      if (c.order < 0) { out.off = true; return out; }
      var a = address(n, c.order);
      out.a1 = a.a1.toString(); out.a2 = a.a2.toString(); out.A = a.A.toString();
      out.b1 = a.b1.toString(); out.b2 = a.b2.toString(); out.B = a.B.toString();
      out.diff = a.diff.toString(); out.k = a.k;
      return out;
    },
    dust: function (id) {
      var a = dustArr();
      if (!a) return null;
      var n = a.length / 3, i;
      if (!base || base.n !== n) {
        var mn = 1e9, mx = 0, sum = 0;
        for (i = 0; i < a.length; i += 3) {
          var r0 = Math.hypot(a[i], a[i + 1], a[i + 2]);
          if (r0 < mn) mn = r0; if (r0 > mx) mx = r0; sum += r0;
        }
        base = { n: n, mn: mn, mx: mx, mean: sum / n };
      }
      var out = { count: n, minR: base.mn, maxR: base.mx, meanR: base.mean, shown: !!S.show.dust, unit: UNIT, radius: 60 };
      var c = S.cells.get(id);
      if (!c) return out;
      var px = c.node.x * UNIT, py = c.node.y * UNIT, pz = c.node.z * UNIT;
      var rot = dustRot();
      var cy = Math.cos(rot.y), sy = Math.sin(rot.y), cx = Math.cos(rot.x), sx = Math.sin(rot.x);
      var best = 1e9, within = 0;
      for (i = 0; i < a.length; i += 3) {
        var x0 = a[i], y0 = a[i + 1], z0 = a[i + 2];
        var x1 = x0 * cy + z0 * sy, z1 = z0 * cy - x0 * sy;
        var y1 = y0 * cx - z1 * sx, z2 = z1 * cx + y0 * sx;
        var d = Math.hypot(x1 - px, y1 - py, z2 - pz);
        if (d < best) best = d;
        if (d <= 60) within++;
      }
      out.nearest = best; out.within = within;
      return out;
    },
    select: function (id) { try { selectNode(id); } catch (e) {} },
    /* colour of the message thread lines, in the 3D drawing and in the flat drawing */
    tint: function (hex) {
      try {
        var m = /^#?([0-9a-f]{6})$/i.exec(String(hex)); if (!m) return '';
        var n = parseInt(m[1], 16), rgb = (n >> 16) + ',' + ((n >> 8) & 255) + ',' + (n & 255);
        if (V.thread && V.thread.material && V.thread.material.color && !V.mode2d) {
          V.thread.material.color.set('#' + m[1]); V.thread.material.opacity = 0.9; V.thread.material.needsUpdate = true;
          return '#' + V.thread.material.color.getHexString();
        }
        if (V.g2) {
          /* the flat drawing strokes the thread in two gold tones; swap the colour, keep the strength */
          var d = Object.getOwnPropertyDescriptor(CanvasRenderingContext2D.prototype, 'strokeStyle');
          V.g2.__tint = rgb;
          if (!V.g2.__tinted) {
            Object.defineProperty(V.g2, 'strokeStyle', { configurable: true,
              get: function () { return d.get.call(this); },
              set: function (v) {
                if (this.__tint && typeof v === 'string' && v.indexOf('rgba(255,201,92,') === 0) v = 'rgba(' + this.__tint + ',' + v.slice(16);
                d.set.call(this, v);
              } });
            V.g2.__tinted = true;
          }
          return '#' + m[1].toLowerCase();
        }
      } catch (e) {}
      return '';
    }
  };
})();
