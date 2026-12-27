
/* ---- Lattice Cipher Lock Field bridge (added by build.py; the app code above is unchanged) ---- */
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
  window.__LCF = {
    ready: true,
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
    select: function (id) { try { selectNode(id); } catch (e) {} }
  };
})();
