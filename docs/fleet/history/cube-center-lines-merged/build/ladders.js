  // =====================================================================================
  // The compass and its ladders. This part is new. It runs inside the Cube center lines code,
  // so the ladders use the grid's own turning, aiming, zoom and notch and can never drift from it.
  // The counting itself (makeRun, countAt, timeOf) is Ladder count's own code, in LadderCore.
  // =====================================================================================

  // ----- STAND-INS: Lane has not answered these yet. Each one is a single place to change. -----
  var NOTCHES_PER_COUNT = 1;          // stand-in: one count on a ladder is as long as one notch on the grid
  var COUNTS_PER_RUNG = 1;            // stand-in: every rung counts as 1, as Ladder count does now (1 or 5)
  var RUNS = 10;                      // Lane: "a group of 10 different numbers". Each ladder can be given another count.
  var MOST_RUNS = 200;
  var MOST_FILE = 5000;               // the most steps one run to file holds
  // stand-in: what "the cube's location and directional path" belongs to. Here: the end of the ladder just set.
  function cubeRecord(ld){
    var d = aim(ld.turn, ld.tilt), N = Number(ld.digits) * NOTCHES_PER_COUNT;
    return {
      location: [d[0]*N, d[1]*N, d[2]*N],        // from absolute 0, in notches: toward L, up, toward Q
      path: {turn: ld.turn, tilt: ld.tilt, dir: ld.dir}
    };
  }
  // The three numbers are Lane's answer, Jan 1, 2027: set time (red), play time (green), playback time (blue).
  function readoutNumbers(r, timer){
    return [[secs(r.set), 'set'], [timer ? secs(r.play) : '-', 'plays'], [timer ? secs(r.back) : '-', 'plays back']];
  }
  // The three times of one run, counted from 0. Run 1 uses the ladder's own times. stand-in: each run after it is one
  // Rhythm square longer, so that a group holds different numbers. Any time typed for a run is used instead.
  function planned(ld, i){
    var own = ld.times[i] || {}, more = i * Rhythm.unit();
    return {set: own.set != null ? own.set : ld.set + more, play: own.play != null ? own.play : ld.play + more, back: own.back != null ? own.back : ld.back + more};
  }
  // The compass is a round dial (drawCompass, below). That is Lane's answer, Jan 1, 2027.

  var C = window.LadderCore;
  var KEY_NOW = 'ladderMerge.current.v1', KEY_SAVED = 'ladderMerge.saved.v1';
  var INK = 'rgb(51,20,122)', YELLOW = 'rgb(255,214,10)';
  var FADE = 0.55;                    // seconds a yellow flash takes to die down, as in Ladder count
  var REST = 6;                       // counts in view each way from 0 before anything counts
  var CAM = 0.6;                      // seconds the camera takes to move to the count
  var NATURAL_SET = 1;

  var LD = {
    on: false, shown: false, grid: true, compass: true, chain: 'next',
    list: [], next: 1, sel: null, records: [], read: null,
    follow: true, camAt: 0, camFrom: 0, raf: 0, grab: null, listAt: 0
  };
  var saved = [];

  // ----- One ladder -----
  function ladder(o){
    o = o || {};
    function n(v, lo, hi, d){ v = Number(v); return isFinite(v) && v >= lo && v <= hi ? v : d; }
    var digits = String(o.digits == null ? '' : o.digits);
    if (!/^\d{1,300}$/.test(digits)) digits = '20';
    digits = digits.replace(/^0+(?=\d)/, '');
    var ld = {
      id: n(o.id, 1, 1e9, 0), digits: digits,
      turn: n(o.turn, 0, 360, 0), tilt: n(o.tilt, -90, 90, 0),
      dir: o.dir === 'both' || o.dir === 'down' ? o.dir : 'up',
      timer: o.timer !== false, set: n(o.set, 0, 86400, NATURAL_SET), play: n(o.play, 0.1, 86400, 3), back: 0,
      runs: Math.round(n(o.runs, 1, MOST_RUNS, RUNS)), times: [], placed: !!o.placed, at: 0, run: null
    };
    if (Array.isArray(o.times)) o.times.slice(0, MOST_RUNS).forEach(function(x, i){
      if (!i || !x || typeof x !== 'object') return;
      var own = {};
      [['set', 0], ['play', 0.1], ['back', 0.001]].forEach(function(k){ if (typeof x[k[0]] === 'number' && x[k[0]] >= k[1] && x[k[0]] <= 86400) own[k[0]] = x[k[0]]; });
      if (Object.keys(own).length) ld.times[i] = own;
    });
    ld.back = n(o.back, 0.01, 86400, ld.play / 4);
    if (!(ld.back < ld.play)) ld.back = ld.play / 4;
    return ld;
  }
  function plain(ld){
    return {id:ld.id, digits:ld.digits, turn:ld.turn, tilt:ld.tilt, dir:ld.dir, timer:ld.timer, set:ld.set, play:ld.play, back:ld.back, runs:ld.runs, times:ld.times, placed:ld.placed};
  }
  function addLadder(o){
    var ld = ladder(o);
    if (!ld.id || LD.list.some(function(x){ return x.id === ld.id; })) ld.id = LD.next;
    LD.next = Math.max(LD.next, ld.id + 1);
    LD.list.push(ld);
    return ld;
  }
  function chosen(){ return LD.list.filter(function(x){ return x.id === LD.sel; })[0] || null; }
  function tidy(v){ return String(Math.round(v * 1000) / 1000); }
  function secs(v){ return tidy(v) + ' s'; }
  function figures(digits){ return C.words(digits); }
  // A place on the grid can be far past what fits on a line, so big numbers are shortened the way Ladder count does it
  function notches(v){
    var a = Math.abs(v), s = v < 0 ? '−' : '';
    if (a < 0.05) return '0';
    if (a < 1e12) return s + (Math.round(a * 10) / 10).toLocaleString('en-US');
    var e = a.toExponential(3).split('e');
    return s + C.words(e[0].replace('.', '') + '0'.repeat(Math.max(0, Number(e[1]) - 3)));
  }
  var DIRWORD = {both:'up and down', up:'up', down:'down'};

  // ----- Where a ladder is in its run. Everything comes from the clock, never from counting pictures, -----
  // ----- so the times stay right after the page was in the background.                                 -----
  function phase(ld, now){
    if (!ld.placed) return {name:'none', f:0, n:0};
    var r = ld.run;
    if (!r) return {name:'rest', f:1, n:0};
    var t = (now - r.at) / 1000;
    if (t < 0) return {name:'waiting', f:0, n:0, left:-t};
    // Which of its runs it is in: a new one starts the moment the one before is back at 0
    var i = 0, all = r.list, whole = r.count;
    while (r.timer && i < all.length - 1 && t >= all[i + 1].from) i++;
    t -= all[i].from;
    var ping = i ? t : null, st = runPhase(all[i], whole, r.timer, t);
    st.run = i; st.ping = ping;
    return st;
  }
  function runPhase(r, whole, timer, t){
    if (t < r.set){ var x = t / r.set; return {name:'set', f: x*x*(3 - 2*x), n:0, left: r.set - t}; }
    t -= r.set;
    var E = C.endTime(whole), P = timer ? r.play : E;
    if (t < P){ var v = P > 0 ? t * E / P : E; return {name:'play', f:1, v:v, n:C.countAt(whole, v), slow: E > 0 ? P / E : 1, left: P - t}; }
    if (!timer) return {name:'ended', f:1, v:E, n:whole.N, slow:1, after:t - P};
    var b = t - P;
    if (b < r.back){ var w = E * (1 - b / r.back); return {name:'back', f:1, v:w, n:C.countAt(whole, w), slow: E > 0 ? r.back / E : 1, out: P / (E || 1), since:b, left: r.back - b}; }
    return {name:'done', f:1, v:0, n:0, slow: E > 0 ? r.back / E : 1, after: b - r.back};
  }
  // How yellow a ladder is at count c
  function shine(ld, st, c){
    if (st.name === 'rest' || st.name === 'set' || st.name === 'waiting') return 0;
    var r = ld.run.count;
    if (c > r.N) return 0;
    var g = 0, tc = C.timeOf(r, c);
    if (st.name === 'play' || st.name === 'ended'){
      if (c > st.n) return 0;
      g = Math.exp(-(Math.max(0, st.v - tc) * st.slow + (st.after || 0)) / FADE);
    } else {
      // On the way back the flash runs inward and dies down behind itself
      if (c >= st.n) g = Math.exp(-(Math.max(0, tc - st.v) * st.slow + (st.after || 0)) / FADE);
      if (st.name === 'back') g = Math.max(g, Math.exp(-((C.endTime(r) - tc) * st.out + st.since) / FADE));
    }
    return g;
  }
  function counted(st){ return st.name === 'back' || st.name === 'done' || st.name === 'ended'; }
  function busy(st){ return st.name === 'waiting' || st.name === 'set' || st.name === 'play' || st.name === 'back' || (st.after != null && st.after < FADE * 5); }

  // ----- Setting and playing -----
  // fileMin: a run to file (Lane, Jan 2, 2027). The ladder keeps stepping out and back for that many minutes, and
  // every step is filed. Any other play runs the ladder's own count of runs, as before.
  function begin(ld, at, fileMin){
    stopRun(ld);
    ld.placed = true;
    var list = [], from = 0, file = !!(fileMin && ld.timer), most = file ? MOST_FILE : (ld.timer ? ld.runs : 1);
    for (var i = 0; i < most; i++){
      var q = planned(ld, i), whole = q.set + q.play + q.back;
      if (file && i && from + whole > fileMin * 60) break;
      q.from = from; from += whole;
      list.push(q);
    }
    // landed: how many of its runs have come back to 0 and been recorded
    ld.run = {at:at, timer:ld.timer, list:list, landed:0, count:C.makeRun(ld.digits, ld.dir), file:file, digits:ld.digits,
      group: ld.timer ? Rhythm.startGroup({ladder:ld.id, plan:list, front:ld.id === LD.sel, file: file ? {minutes:fileMin, digits:ld.digits, len:Number(ld.digits)} : null}) : null};
  }
  function stopRun(ld){
    if (ld.run && ld.run.group) Rhythm.endGroup(ld.run.group);
    ld.run = null;
  }
  // The receiver at 0. Every run that has come back since the last look is saved, by the clock, so nothing is lost while
  // the page is in the background or another part is on screen.
  var bell = 0;
  function settle(){
    var now = Date.now(), any = false, next = Infinity;
    LD.list.forEach(function(ld){
      var r = ld.run;
      if (!r || !r.group) return;
      for (; r.landed < r.list.length; r.landed++){
        var q = r.list[r.landed], after = r.list[r.landed + 1], back = r.at + (q.from + q.set + q.play + q.back) * 1000;
        if (now < back){ next = Math.min(next, back); break; }
        var filed = r.file ? fileReading(r, q) : null;
        LD.read = {name: 'L' + ld.id + (r.file ? ', step ' : ', run ') + (r.landed + 1) + ' of ' + r.list.length, read: filed ? filed.words : readoutNumbers(q, true)};
        Rhythm.reading(r.group, filed ? filed.numbers : {set:q.set, play:q.play, back:q.back}, back, after ? after.set + after.play + after.back : 4);
        any = true;
      }
    });
    if (any){ paintRead(); keep(); }
    clearTimeout(bell);
    if (next < Infinity) bell = setTimeout(settle, Math.min(next - now + 5, 2e9));
  }
  // One step of a run to file. The three numbers are Lane's, Jan 2, 2027: the time to the absolute number, the time to
  // move back to absolute 0, and the length. The way the step goes in the cube grid is picked at random, by the app.
  function fileReading(r, q){
    var dir = [Math.round(Math.random() * 3600) / 10, Math.round((Math.random() * 180 - 90) * 10) / 10];
    var len = r.digits.length > 15 ? figures(r.digits) : Number(r.digits).toLocaleString('en-US');
    return {numbers: {out:q.play, home:q.back, len:Number(r.digits), dir:dir},
      words: [[secs(q.play), 'to the number'], [secs(q.back), 'back to 0'], [len, 'length']]};
  }
  // What is being recorded now, in words, for the Rhythm part
  function recording(){
    var now = Date.now(), out = [];
    LD.list.forEach(function(ld){
      if (!ld.run || !ld.run.group) return;
      var st = phase(ld, now);
      if (st.name !== 'done') out.push({group: ld.run.group, words: 'L' + ld.id + ': ' + stateWords(ld, st)});
    });
    return out;
  }
  // stand-in: what setting one ladder triggers. 'next': the moment a ladder is in position its own timer starts and the
  // next ladder starts going into position. 'own': only its own timer starts.
  function chainFrom(i, now, all, fileMin){
    var at = now;
    for (var j = i; j < LD.list.length; j++){
      var ld = LD.list[j];
      if (j > i && !all && !ld.placed) continue;     // a ladder that was never set is not pulled in
      begin(ld, at, fileMin);
      if (LD.chain === 'next') at += ld.set * 1000;
      else if (!all) break;
    }
  }
  function camera(){ LD.follow = true; LD.camAt = Date.now(); LD.camFrom = Math.log(zoom); LD.offFrom = [offX, offY]; }
  function setLadder(){
    var ld = chosen();
    if (!ld || !readForm(true)) return;
    var now = Date.now(), stuck = LD.list.map(badRun).filter(Boolean)[0];
    if (stuck){ note(stuck); return; }
    settle(); chainFrom(LD.list.indexOf(ld), now, false); settle();
    var rec = {name:'L' + ld.id, when: now, digits: ld.digits, cube: cubeRecord(ld), read: readoutNumbers(ld, ld.timer)};
    LD.records.push(rec);
    if (LD.records.length > 500) LD.records.shift();
    LD.read = {name: rec.name, read: rec.read};
    camera(); keep(); paintList(); paintRecords(); paintRead(); wake();
  }
  function playAll(fileMin){
    fileMin = typeof fileMin === 'number' ? fileMin : 0;
    // Says why in words when it can't play, for the Rhythm part's own Play button
    if (!LD.list.length){ note('Add a ladder first.'); return 'Add a ladder under Ladders in the grid first.'; }
    if (!readForm(true)) return $('ldMsg').textContent;
    var stuck = LD.list.map(badRun).filter(Boolean)[0];
    if (stuck){ note(stuck); return stuck; }
    if (fileMin && !LD.list.some(function(x){ return x.timer; })){ stuck = 'A run to file needs a ladder with a timer. Tick "This ladder has a timer" on a ladder.'; note(stuck); return stuck; }
    settle(); chainFrom(0, Date.now(), true, fileMin); settle();
    camera(); keep(); paintList(); wake();
    return '';
  }
  // A run has to come back faster than it plays, whichever of its times were typed
  function badRun(ld){
    if (ld.timer) for (var i = 0; i < ld.runs; i++){
      var q = planned(ld, i);
      if (!(q.back < q.play)) return 'L' + ld.id + ', run ' + (i + 1) + ' has to play back faster than it plays. Open "Times for each run" to change it.';
    }
    return '';
  }
  function resetAll(){
    settle();
    LD.list.forEach(stopRun);
    camera(); paintList(); wake();
  }

  // ----- The camera: keeps absolute 0 in the middle and pulls back with the farthest count -----
  function cameraZoom(states){
    var far = 0;
    states.forEach(function(s){ if (s.n > far) far = s.n; });
    far = Math.max(far, pathReach());
    var half = Math.hypot(REST, far * 1.2) * NOTCHES_PER_COUNT;
    return Math.min(400, 1 / (0.54 * NOTCH * half));
  }
  function moveCamera(states, now){
    if (!LD.follow) return false;
    var goal = cameraZoom(states), x = Math.min(1, (now - LD.camAt) / 1000 / CAM);
    if (x >= 1){ zoom = goal; offX = 0; offY = 0; return false; }
    var w = x*x*(3 - 2*x);
    zoom = Math.exp(LD.camFrom + (Math.log(goal) - LD.camFrom) * w);
    offX = LD.offFrom[0] * (1 - w); offY = LD.offFrom[1] * (1 - w);
    return true;
  }

  // ----- The picture loop: runs only while something moves and this part is on screen -----
  function wake(){ if (LD.on && !LD.raf) LD.raf = requestAnimationFrame(tick); }
  function tick(){
    LD.raf = 0;
    if (!LD.on) return;
    settle();
    var now = Date.now(), states = LD.list.map(function(ld){ return phase(ld, now); });
    var moving = moveCamera(states, now) || states.some(busy);
    draw();
    if (now - LD.listAt > 100 || !moving){ LD.listAt = now; paintStates(states); }
    if (moving) wake();
  }

  // ----- Drawing -----
  function flat(d){ var t = turned(d); return [t[0], -t[1]]; }
  function drawLadders(){
    if (!LD.on) return;
    var k = scaleNow(), now = Date.now(), O = [W/2 + offX, H/2 + offY];
    if (LD.compass) drawCompass(O);
    drawPaths(k, O);
    var states = LD.list.map(function(ld){ return phase(ld, now); });
    var shown = LD.list.filter(function(ld, i){ return states[i].name !== 'none' && states[i].name !== 'waiting'; }).length;
    var heads = [];
    LD.list.forEach(function(ld, i){ drawLadder(ld, states[i], k, O, shown, heads); });
    drawZero(O, states);
    ctx.font = '700 15px ui-monospace,Menlo,Consolas,monospace';
    ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
    heads.forEach(function(h){ badge(h.text, h.x, h.y); });
  }
  // The paths of a run to file: from absolute 0, five steps to a path, each step as long as the ladder and aimed the
  // way the app picked. The path being made is dark; the ones before it are faint.
  function pathPoints(g, s, per){
    var p = [0, 0], pts = [p];
    for (var j = s; j < Math.min(g.dirs.length, s + 5); j++){
      var d = flat(aim(g.dirs[j][0], g.dirs[j][1]));
      p = [p[0] + d[0] * per * g.len, p[1] + d[1] * per * g.len]; pts.push(p);
    }
    return pts;
  }
  function drawPaths(k, O){
    var per = k * NOTCH * NOTCHES_PER_COUNT;
    Rhythm.paths().forEach(function(g){
      var n = g.dirs.length, first = Math.max(0, (Math.ceil(n / 5) - 8) * 5);
      for (var s = first; s < n; s += 5){
        var last = s + 5 >= n, pts = pathPoints(g, s, per);
        if (!pts.every(function(p){ return isFinite(p[0]) && isFinite(p[1]); })) continue;
        ctx.save();
        ctx.globalAlpha = last ? 1 : 0.22; ctx.strokeStyle = INK; ctx.fillStyle = INK; ctx.lineWidth = last ? 2.5 : 1.5; ctx.lineJoin = 'round'; ctx.setLineDash([]);
        ctx.beginPath();
        pts.forEach(function(p, i){ if (i) ctx.lineTo(O[0] + p[0], O[1] + p[1]); else ctx.moveTo(O[0] + p[0], O[1] + p[1]); });
        ctx.stroke();
        if (last){
          ctx.font = '700 13px ui-monospace,Menlo,Consolas,monospace'; ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
          pts.slice(1).forEach(function(p, i){
            ctx.beginPath(); ctx.arc(O[0] + p[0], O[1] + p[1], 4, 0, 7); ctx.fill();
            ctx.fillText(String(i + 1), O[0] + p[0] + 8, O[1] + p[1] - 8);
          });
        }
        ctx.restore();
      }
    });
  }
  // How far from absolute 0 the path being made reaches, in counts, so the camera can keep it in view
  function pathReach(){
    var far = 0;
    Rhythm.paths().forEach(function(g){
      if (!g.live || !g.dirs.length || !isFinite(g.len)) return;
      var p = [0, 0, 0];
      for (var j = Math.floor((g.dirs.length - 1) / 5) * 5; j < g.dirs.length; j++){
        var d = aim(g.dirs[j][0], g.dirs[j][1]);
        p = [p[0] + d[0] * g.len, p[1] + d[1] * g.len, p[2] + d[2] * g.len];
        far = Math.max(far, Math.hypot(p[0], p[1], p[2]));
      }
    });
    return far;
  }
  function badge(text, x, y){
    var w = ctx.measureText(text).width + 14;
    x = Math.max(4, Math.min(W - w - 4, x)); y = Math.max(16, Math.min(H - 16, y));
    ctx.fillStyle = YELLOW; ctx.strokeStyle = INK; ctx.lineWidth = 1.5;
    ctx.beginPath(); ctx.rect(x, y - 13, w, 26); ctx.fill(); ctx.stroke();
    ctx.fillStyle = INK; ctx.fillText(text, x + 7, y + 1);
  }
  // Absolute 0, which is also where the receiver sits
  function drawZero(O, states){
    var lit = states.some(counted), pulse = 0;
    states.forEach(function(s){ var ago = s.name === 'done' ? s.after : s.ping; if (ago != null) pulse = Math.max(pulse, Math.exp(-ago / FADE)); });
    if (pulse > 0.05){
      ctx.strokeStyle = YELLOW; ctx.lineWidth = 2 + 6 * pulse;
      ctx.beginPath(); ctx.arc(O[0], O[1], 16 + 22 * (1 - pulse), 0, Math.PI*2); ctx.stroke();
    }
    ctx.beginPath(); ctx.arc(O[0], O[1], 12, 0, Math.PI*2);
    ctx.fillStyle = lit ? YELLOW : '#fff'; ctx.fill();
    ctx.strokeStyle = INK; ctx.lineWidth = 2; ctx.stroke();
    ctx.fillStyle = INK; ctx.font = '700 15px ui-monospace,Menlo,Consolas,monospace';
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('0', O[0], O[1] + 1);
  }

  function drawLadder(ld, st, k, O, shown, heads){
    if (st.name === 'none' || st.name === 'waiting') return;
    // Going into position: it swings out from the compass's own 0 to its aim while it grows from absolute 0
    var d = flat(aim(ld.turn * st.f, ld.tilt * st.f)), fore = Math.hypot(d[0], d[1]);
    if (fore < 0.02) return;                       // pointing straight at you: there is nothing to see but its end
    var u = [d[0]/fore, d[1]/fore];
    var perCount = k * NOTCH * NOTCHES_PER_COUNT;  // pixels per count, seen side on
    var c = perCount * fore;                       // pixels per count as it is aimed now
    var N = Number(ld.digits), big = Math.hypot(W, H) + Math.hypot(offX, offY) + 60;
    var full = Math.min(N * c, big) * st.f;
    var cap = Math.max(26, Math.min(64, Math.min(W, H) * 0.11)) * (shown > 8 ? 0.65 : 1);
    var wide = Math.max(Math.min(5 * perCount, cap), 12), heavy = Math.max(2.2, Math.min(5, wide / 11));
    var signs = ld.dir === 'both' ? [1, -1] : [ld.dir === 'up' ? 1 : -1];
    var naming = shown <= 4 || ld.id === LD.sel;
    signs.forEach(function(sign){
      var ax = [u[0]*sign, u[1]*sign], px = [-ax[1], ax[0]];
      if (px[0] < 0){ px = [-px[0], -px[1]]; }      // numbers always sit on the right side of the ladder
      var span = visibleSpan(O, ax, 40);
      if (!span) return;
      var v0 = Math.max(0, span[0]), v1 = Math.min(full, span[1]);
      if (v1 <= v0 && full > 0) return;
      function at(l, w){ return [O[0] + ax[0]*l + px[0]*w, O[1] + ax[1]*l + px[1]*w]; }
      ctx.save();
      ctx.transform(ax[0], ax[1], px[0], px[1], O[0], O[1]);   // along the ladder is x, across it is y
      var h = wide / 2, seg = 4;
      ctx.fillStyle = INK;
      ctx.fillRect(v0, -h - heavy/2, v1 - v0, heavy); ctx.fillRect(v0, h - heavy/2, v1 - v0, heavy);
      var live = st.name === 'play' || st.name === 'back' || (st.after != null && st.after < FADE * 5);
      if (live) for (var x = v0; x < v1; x += seg){
        var g = shine(ld, st, (x + seg/2) / c);
        if (g <= 0.05) continue;
        var fat = heavy + 4 * g, core = Math.max(1, (fat - 2) * g);
        ctx.fillStyle = INK; ctx.fillRect(x, -h - fat/2, seg + 0.5, fat); ctx.fillRect(x, h - fat/2, seg + 0.5, fat);
        ctx.fillStyle = YELLOW; ctx.fillRect(x, -h - core/2, seg + 0.5, core); ctx.fillRect(x, h - core/2, seg + 0.5, core);
      }
      // Rungs, each split into 5 sections
      var i = Math.max(0, 2 * Math.floor(Math.log10(9 / c)) - 2);
      while (C.step(i) * c < 9 || C.step(i) < COUNTS_PER_RUNG) i++;
      var S = C.step(i), up = Math.round(C.step(i + 1) / S), li = i;
      while (C.step(li) * c < 30) li++;
      var every = Math.round(C.step(li) / S), thin = Math.max(1.4, Math.min(heavy * 0.8, S * c * 0.3)), names = [];
      function rung(l, g, alpha, thick){
        ctx.globalAlpha = alpha;
        if (g > 0.05) thick += Math.min(5, Math.max(1.5, S * c * 0.25)) * g;
        ctx.fillStyle = INK; ctx.fillRect(l - thick/2, -h, thick, wide);
        if (g > 0.05){ var co = Math.max(1, (thick - 1.5) * g); ctx.fillStyle = YELLOW; ctx.fillRect(l - co/2, -h + heavy/2, co, wide - heavy); }
        ctx.fillStyle = INK;
        var tall = Math.min(thick * 2.6, S * c * 0.7), w = Math.max(1.1, thick * 0.28);
        for (var s = 1; s < 5; s++) ctx.fillRect(l - tall/2, -h + wide * s / 5 - w/2, tall, w);
        ctx.globalAlpha = 1;
      }
      var r0 = Math.max(1, Math.ceil(v0 / c / S)), r1 = Math.floor((v1 + 0.5) / c / S);
      for (var q = r0; q <= r1; q++){
        var l = q * S * c, alpha = q % up === 0 ? 1 : Math.max(0, Math.min(1, (S * c - 9) / 9));
        rung(l, live ? shine(ld, st, q * S) : 0, alpha, thin);
        if (naming && q % every === 0) names.push([l, q * C.stepM(i) + '0'.repeat(C.stepE(i))]);
      }
      // The end of the ladder, the running count, and the highlights when a count has ended
      var endIn = N * c * st.f <= v1 + 1 && N > 0 && st.f === 1, hot = [];
      if (endIn) rung(N * c, counted(st) ? 1 : 0, 1, heavy);
      if (counted(st) && N > 0) hot.push([N * c, ld.digits]);
      if ((st.name === 'play' || st.name === 'back') && st.n >= 1){
        var fig = st.n >= N ? ld.digits : st.n < 1e15 ? String(Math.floor(st.n + 1e-9)) : BigInt(Math.floor(st.n)).toString();
        rung(Number(fig) * c, 1, 1, Math.max(3, thin));
        if (!(counted(st) && fig === ld.digits)) hot.push([Number(fig) * c, fig]);
      }
      ctx.restore();
      ctx.font = '600 13px ui-monospace,Menlo,Consolas,monospace'; ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
      ctx.fillStyle = INK;
      var gone = h + heavy + 5;
      names.forEach(function(nm){
        if (nm[0] < 26 || hot.some(function(y){ return Math.abs(y[0] - nm[0]) < 24; })) return;
        var p = at(nm[0], gone), text = C.signed(figures(nm[1]), sign), tw = ctx.measureText(text).width;
        ctx.fillStyle = 'rgba(255,255,255,.8)'; ctx.fillRect(p[0] - 2, p[1] - 8, tw + 4, 16);
        ctx.fillStyle = INK; ctx.fillText(text, p[0], p[1]);
      });
      if (!endIn && st.f === 1 && !hot.length && v1 < span[1] - 1) return;
      hot.forEach(function(y){
        if (y[0] < span[0] || y[0] > span[1]) return;
        var p = at(y[0], gone);
        heads.push({text: C.signed(figures(y[1]), sign), x: p[0], y: p[1]});
      });
      // Its name, just past its end, or near the edge of the picture when its end is out of view
      var nl = Math.min(full + 20, span[1] - 62);
      if (nl > 30){
        var np = at(nl, 0);
        ctx.font = '700 14px system-ui,sans-serif'; ctx.textAlign = 'center';
        var nw = ctx.measureText('L' + ld.id).width + 10;
        ctx.fillStyle = ld.id === LD.sel ? INK : '#fff'; ctx.strokeStyle = INK; ctx.lineWidth = 1.5;
        ctx.beginPath(); ctx.rect(np[0] - nw/2, np[1] - 10, nw, 20); ctx.fill(); ctx.stroke();
        ctx.fillStyle = ld.id === LD.sel ? '#fff' : INK; ctx.fillText('L' + ld.id, np[0], np[1] + 1);
      }
    });
  }

  // ----- The compass: a round dial lying level around absolute 0, in the ladder's color -----
  function dialSize(){ return Math.min(W, H) * 0.38; }
  function onDial(O, turn, r){ var p = flat(aim(turn, 0)); return [O[0] + p[0]*r, O[1] + p[1]*r]; }
  function drawCompass(O){
    var r = dialSize(), a, p, q;
    function ring(size){
      ctx.beginPath();
      for (a = 0; a <= 360; a += 4){ p = onDial(O, a, size); if (a) ctx.lineTo(p[0], p[1]); else ctx.moveTo(p[0], p[1]); }
    }
    ring(r); ring0(r * 0.86);
    function ring0(size){ for (a = 360; a >= 0; a -= 4){ p = onDial(O, a, size); if (a === 360) ctx.moveTo(p[0], p[1]); else ctx.lineTo(p[0], p[1]); } }
    ctx.fillStyle = 'rgba(51,20,122,.10)'; ctx.fill('evenodd');
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2.4; ring(r); ctx.stroke();
    ctx.lineWidth = 1.2; ring(r * 0.86); ctx.stroke();
    for (a = 0; a < 360; a += 5){
      var deep = a % 90 === 0 ? 0.80 : a % 30 === 0 ? 0.86 : a % 10 === 0 ? 0.91 : 0.95;
      p = onDial(O, a, r); q = onDial(O, a, r * deep);
      ctx.lineWidth = a % 30 === 0 ? 2.2 : 1;
      ctx.beginPath(); ctx.moveTo(p[0], p[1]); ctx.lineTo(q[0], q[1]); ctx.stroke();
    }
    ctx.fillStyle = INK; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    for (a = 0; a < 360; a += 30){
      p = onDial(O, a, r * 1.1);
      if (a % 90 === 0){ ctx.font = '700 20px system-ui,sans-serif'; ctx.fillText(QNAMES[a / 90], p[0], p[1]); }
      else { ctx.font = '600 12px system-ui,sans-serif'; ctx.fillText(a + '°', p[0], p[1]); }
    }
    // One pointer for each ladder, at the way it is aimed. The chosen one is yellow and can be dragged round the dial.
    LD.list.slice().sort(function(x, y){ return (x.id === LD.sel) - (y.id === LD.sel); }).forEach(function(ld){
      var me = ld.id === LD.sel, tip = onDial(O, ld.turn, r * 0.72), l = onDial(O, ld.turn - 5, r * 0.97), m = onDial(O, ld.turn + 5, r * 0.97);
      ctx.beginPath(); ctx.moveTo(tip[0], tip[1]); ctx.lineTo(l[0], l[1]); ctx.lineTo(m[0], m[1]); ctx.closePath();
      ctx.fillStyle = me ? YELLOW : INK; ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 1.6; ctx.stroke();
      if (me){
        var e = flat(aim(ld.turn, ld.tilt));
        ctx.save(); ctx.setLineDash([5, 5]); ctx.lineWidth = 1.6; ctx.beginPath(); ctx.moveTo(O[0], O[1]); ctx.lineTo(O[0] + e[0]*r*0.72, O[1] + e[1]*r*0.72); ctx.stroke(); ctx.restore();
      }
    });
  }
  // Which way on the dial a point on screen is, or null when it is not on the dial
  function dialAt(x, y, reach){
    var O = [W/2 + offX, H/2 + offY], r = dialSize() * 0.92, best = null;
    for (var a = 0; a < 360; a++){
      var p = onDial(O, a, r), d = Math.hypot(p[0] - x, p[1] - y);
      if (!best || d < best.d - 0.01) best = {d:d, a:a};
    }
    return best.d <= reach ? best.a : null;
  }
  function dialDown(e){
    if (!LD.on || !LD.compass || !chosen() || count2()) return false;
    var p = local(e), a = dialAt(p[0], p[1], e.pointerType === 'touch' ? 24 : 16);
    if (a === null || nodeAt(p[0], p[1])) return false;
    LD.grab = e.pointerId;
    try { canvas.setPointerCapture(e.pointerId); } catch (err) {}
    turnTo(a);
    return true;
  }
  function count2(){ return Object.keys(pts).length > 0; }
  function dialMove(e){
    if (LD.grab !== e.pointerId) return false;
    var p = local(e), a = dialAt(p[0], p[1], Infinity);
    turnTo(a);
    return true;
  }
  function dialUp(e){ if (LD.grab !== e.pointerId) return false; LD.grab = null; keep(); return true; }
  function turnTo(a){ var ld = chosen(); if (!ld) return; ld.turn = a; $('ldTurn').value = String(a); note(''); paintList(); draw(); }

  // ----- The panel -----
  function note(t){ $('ldMsg').textContent = t || ''; }
  function fillForm(){
    var ld = chosen();
    $('ldForm').hidden = !ld;
    if (!ld) return;
    $('ldTitle').textContent = 'Ladder L' + ld.id;
    $('ldSet').textContent = 'Set L' + ld.id; $('ldRemove').textContent = 'Remove L' + ld.id;
    $('ldLen').value = ld.digits; $('ldDir').value = ld.dir; $('ldTurn').value = tidy(ld.turn); $('ldTilt').value = tidy(ld.tilt);
    $('ldTimer').checked = ld.timer; $('ldSetS').value = tidy(ld.set); $('ldPlayS').value = tidy(ld.play); $('ldBackS').value = tidy(ld.back); $('ldRatio').value = tidy(ld.play / ld.back); $('ldRuns').value = ld.runs;
    note(''); collapse();
  }
  // Each second shrinks by the ratio of the timer to its playback
  function collapse(){
    var ld = chosen();
    if (!ld) return;
    document.querySelectorAll('.timed').forEach(function(x){ x.hidden = !ld.timer; });
    $('ldSecond').textContent = ld.timer ? 'On the way back, each second collapses to ' + tidy(ld.back / ld.play) + ' of a second.' : 'With no timer it counts the way Ladder count does. It does not come back, so nothing is recorded.';
    paintRuns();
  }
  // The times of every run. Empty a box to put its own time back.
  var PART = [['set', 'time to set', 0], ['play', 'time it plays', 0.1], ['back', 'time it plays back', 0.001]];
  function paintRuns(){
    var ld = chosen(), body = $('ldRunRows'), total = 0, i;
    if (!ld) return;
    for (i = 0; i < ld.runs; i++){ var q = planned(ld, i); total += q.set + q.play + q.back; }
    $('ldRunsNote').textContent = 'Run 1 uses the times above. Each run after it is one Rhythm square longer (' + secs(Rhythm.unit()) + '), so the numbers are different. Type over any of them. All ' + ld.runs + ' take ' + (total < 120 ? secs(Math.round(total * 10) / 10) : (Math.round(total / 6) / 10) + ' minutes') + '.';
    if (!$('ldRunsBox').open) return;
    while (body.rows.length > ld.runs) body.deleteRow(-1);
    while (body.rows.length < ld.runs){
      var tr = body.insertRow(), n = body.rows.length, th = document.createElement('th');
      th.scope = 'row'; th.textContent = n; tr.append(th);
      PART.forEach(function(p){
        var x = document.createElement('input');
        x.id = 'ldRun' + n + p[0]; x.inputMode = 'decimal'; x.dataset.run = n - 1; x.dataset.part = p[0]; x.setAttribute('aria-label', 'Run ' + n + ', ' + p[1] + ', seconds');
        tr.insertCell().append(x);
      });
    }
    for (i = 0; i < ld.runs; i++){
      var r = planned(ld, i), own = ld.times[i] || {};
      PART.forEach(function(p, k){ var x = body.rows[i].cells[k + 1].firstChild; x.value = tidy(r[p[0]]); x.className = own[p[0]] != null ? 'mine' : ''; });
    }
  }
  function runTyped(e){
    var x = e.target, ld = chosen();
    if (!ld || !x.dataset.part) return;
    var i = Number(x.dataset.run), k = x.dataset.part, s = x.value.trim().replace(',', '.'), v = Number(s), p = PART.filter(function(y){ return y[0] === k; })[0];
    if (!i){                                       // run 1 is the ladder's own boxes
      var box = {set:'ldSetS', play:'ldPlayS', back:'ldBackS'}[k];
      if (s === ''){ paintRuns(); return; }
      $(box).value = s; readForm(false, box); keep(); return;
    }
    if (s !== '' && (!isFinite(v) || v < p[2] || v > 86400)){ note('Run ' + (i + 1) + ', ' + p[1] + ' must be from ' + p[2] + ' to 86,400.'); return; }
    var own = Object.assign({}, ld.times[i]);
    if (s === '') delete own[k]; else own[k] = v;
    ld.times[i] = Object.keys(own).length ? own : null;
    keep(); paintRuns(); note(badRun(ld));
  }
  function figure(id, name, lo, hi){
    var s = $(id).value.trim().replace(/[−–]/g, '-').replace(',', '.'), v = Number(s);
    if (s === '' || !isFinite(v) || v < lo || v > hi) return {error: name + ' must be from ' + lo + ' to ' + hi.toLocaleString('en-US') + '.'};
    return {v: v};
  }
  // Reads the boxes into the chosen ladder. Says what is wrong in plain words and stops when something can't work.
  function readForm(strict, from){
    var ld = chosen();
    if (!ld) return true;
    var err = '';
    function bad(t){ if (!err) err = t; }
    var s = $('ldLen').value.replace(/[,\s]/g, ''), minus = /^[-−]/.test(s);
    s = s.replace(/^[-+−]/, '');
    if (!/^\d+$/.test(s)) bad('Type the length as a whole number, like 100.');
    else {
      s = s.replace(/^0+(?=\d)/, '');
      if (s.length > 300) bad('That length is over 300 digits long.');
      else { ld.digits = s; if (minus){ $('ldDir').value = 'down'; $('ldLen').value = s; } }
    }
    ld.dir = $('ldDir').value;
    ld.timer = $('ldTimer').checked;
    var a = figure('ldTurn', 'Turn', 0, 360), b = figure('ldTilt', 'Tilt', -90, 90), c = figure('ldSetS', 'Time to set', 0, 86400);
    if (a.error) bad(a.error); else ld.turn = a.v;
    if (b.error) bad(b.error); else ld.tilt = b.v;
    if (c.error) bad(c.error); else ld.set = c.v;
    if (ld.timer){
      var p = figure('ldPlayS', 'Time it plays', 0.1, 86400);
      if (p.error) bad(p.error);
      else if (from === 'ldRatio'){
        var q = figure('ldRatio', 'Ratio', 0, 1e6);
        if (q.error || q.v <= 1) bad('The ratio must be more than 1, so it comes back faster than the timer.');
        else { ld.play = p.v; ld.back = p.v / q.v; $('ldBackS').value = tidy(ld.back); }
      } else {
        var k = figure('ldBackS', 'Time it plays back', 0.001, 86400);
        if (k.error) bad(k.error);
        else if (k.v >= p.v) bad('It has to play back faster than its timer. Enter less than ' + tidy(p.v) + ' seconds.');
        else {
          // A typed ratio shows rounded in the playback box, so keep the exact one unless the box was changed
          ld.play = p.v;
          if (tidy(ld.back) !== tidy(k.v)) ld.back = k.v;
          if (from !== 'check') $('ldRatio').value = tidy(ld.play / ld.back);
        }
      }
      var m = figure('ldRuns', 'Times it runs', 1, MOST_RUNS);
      if (m.error) bad(m.error); else { ld.runs = Math.round(m.v); $('ldRuns').value = ld.runs; }
    }
    note(err); collapse();
    return !err || !strict;
  }
  function stateWords(ld, st){
    var left = st.left == null ? '' : ' ' + st.left.toFixed(1) + ' s';
    var many = ld.run && ld.run.timer, run = many && st.run != null ? 'run ' + (st.run + 1) + ' of ' + ld.run.list.length + ', ' : '';
    if (st.name === 'done') return 'back at 0, all ' + ld.run.list.length + ' recorded';
    return (st.name === 'set' || st.name === 'play' || st.name === 'back' ? run : '') + {none:'not set yet', rest:'in position', waiting:'starts in' + left, set:'going into position' + left, play:(ld.run && ld.run.timer ? 'playing' + left : 'counting'), back:'playing back' + left, ended:'counted'}[st.name];
  }
  function paintList(){
    var ul = $('ldList'); ul.textContent = '';
    LD.list.forEach(function(ld){
      var li = document.createElement('li'), b = document.createElement('button');
      b.type = 'button'; b.dataset.id = ld.id; b.setAttribute('aria-pressed', String(ld.id === LD.sel));
      var n = document.createElement('b'), x = document.createElement('span'), y = document.createElement('span');
      n.textContent = 'L' + ld.id;
      x.textContent = figures(ld.digits) + ' ' + DIRWORD[ld.dir] + ', turn ' + tidy(ld.turn) + ', tilt ' + tidy(ld.tilt);
      y.className = 'st';
      b.append(n, x, y); li.append(b); ul.append(li);
      b.addEventListener('click', function(){ readForm(false, 'check'); LD.sel = ld.id; paintList(); fillForm(); draw(); });
    });
    var now = Date.now();
    paintStates(LD.list.map(function(ld){ return phase(ld, now); }));
    $('ldPlay').disabled = !LD.list.length;
  }
  function paintStates(states){
    var spots = $('ldList').querySelectorAll('.st');
    LD.list.forEach(function(ld, i){ if (spots[i]){ var w = stateWords(ld, states[i]); if (spots[i].textContent !== w) spots[i].textContent = w; } });
  }
  function paintRead(){
    var box = $('ldRead'); box.textContent = '';
    if (!LD.read) return;
    var d = document.createElement('div'), s = document.createElement('strong'), m = document.createElement('small');
    LD.read.read.forEach(function(r){ var x = document.createElement('span'); x.textContent = r[0]; s.append(x); });
    m.textContent = LD.read.name + ': ' + LD.read.read.map(function(r){ return r[1]; }).join(', ');
    d.append(s, m); box.append(d);
  }
  function when(ms){ return new Date(ms).toLocaleString([], {month:'short', day:'numeric', hour:'numeric', minute:'2-digit'}); }
  function paintRecords(){
    var ul = $('ldRecs'); ul.textContent = '';
    $('ldNoRec').hidden = LD.records.length > 0;
    LD.records.slice(-30).reverse().forEach(function(r){
      var li = document.createElement('li'), l = r.cube.location, p = r.cube.path;
      li.textContent = r.name + ', length ' + figures(r.digits) + ', ' + when(r.when) + '. Location: toward L ' + notches(l[0]) + ', up ' + notches(l[1]) + ', toward Q ' + notches(l[2]) +
        ' notches. Path: turn ' + tidy(p.turn) + ', tilt ' + tidy(p.tilt) + ', ' + DIRWORD[p.dir] + '. Readout: ' + r.read.map(function(x){ return x[0]; }).join(', ') + '.';
      ul.append(li);
    });
  }

  // ----- Saving -----
  function snapshot(){
    return {v:1, ladders: LD.list.map(plain), next: LD.next, sel: LD.sel, chain: LD.chain, records: LD.records, read: LD.read};
  }
  function goodRead(r){ return Array.isArray(r) && r.length === 3 && r.every(function(x){ return Array.isArray(x) && x.length === 2; }); }
  function goodRecord(r){
    return r && typeof r.name === 'string' && /^\d{1,300}$/.test(r.digits) && r.cube && Array.isArray(r.cube.location) && r.cube.location.length === 3 && r.cube.location.every(Number.isFinite) &&
      r.cube.path && DIRWORD[r.cube.path.dir] && isFinite(r.cube.path.turn) && isFinite(r.cube.path.tilt) && isFinite(r.when) && goodRead(r.read);
  }
  function restore(d){
    LD.list = []; LD.next = 1;
    d.ladders.forEach(function(o){ if (o && typeof o === 'object') addLadder(o); });
    LD.next = Math.max(LD.next, Number(d.next) || 1);
    LD.sel = LD.list.some(function(x){ return x.id === d.sel; }) ? d.sel : (LD.list[0] ? LD.list[0].id : null);
    LD.chain = d.chain === 'own' ? 'own' : 'next';
    LD.records = Array.isArray(d.records) ? d.records.filter(goodRecord) : [];
    LD.read = d.read && goodRead(d.read.read) ? {name:String(d.read.name), read:d.read.read} : null;
    $('ldChain').value = LD.chain;
  }
  // Puts other ladders in. What the ones before had recorded stays in Rhythm.
  function swapIn(d){ settle(); LD.list.forEach(stopRun); restore(d); }
  function store(key, v){ try { localStorage.setItem(key, JSON.stringify(v)); return true; } catch (err) { return false; } }
  function fetchKey(key){ try { return JSON.parse(localStorage.getItem(key)); } catch (err) { return null; } }
  function keep(){ store(KEY_NOW, snapshot()); }
  function paintAll(){ paintList(); fillForm(); paintRecords(); paintRead(); camera(); wake(); }
  function saveMsg(t){ $('ldSaveMsg').textContent = t || ''; }
  function saveProjection(){
    if (!LD.list.length){ saveMsg('Add a ladder first.'); return; }
    if (!readForm(true)) return;
    var name = $('ldName').value.trim() || 'Projection ' + (saved.length + 1);
    var next = saved.filter(function(s){ return s.name !== name; }).concat([{name:name, at:Date.now(), state:snapshot()}]);
    if (!store(KEY_SAVED, next)){ saveMsg("Not saved: this browser's storage is full or turned off."); return; }
    saved = next; $('ldName').value = ''; saveMsg('Saved "' + name + '".'); keep(); paintSaved();
  }
  function paintSaved(){
    var ul = $('ldSaved'); ul.textContent = '';
    saved.slice().sort(function(a, b){ return b.at - a.at; }).forEach(function(s){
      var li = document.createElement('li'), t = document.createElement('div'), acts = document.createElement('div');
      t.textContent = s.name + ', ' + s.state.ladders.length + (s.state.ladders.length === 1 ? ' ladder, ' : ' ladders, ') + when(s.at);
      acts.className = 'acts';
      [['Play', function(){ swapIn(s.state); paintAll(); playAll(); saveMsg('Playing "' + s.name + '".'); }],
       ['Load', function(){ swapIn(s.state); keep(); paintAll(); saveMsg('Loaded "' + s.name + '".'); }],
       ['Delete', function(){ var next = saved.filter(function(x){ return x !== s; }); store(KEY_SAVED, next); saved = next; paintSaved(); saveMsg('Deleted "' + s.name + '".'); }]
      ].forEach(function(x){ var b = document.createElement('button'); b.type = 'button'; b.textContent = x[0]; b.setAttribute('aria-label', x[0] + ' ' + s.name); b.addEventListener('click', x[1]); acts.append(b); });
      li.append(t, acts); ul.append(li);
    });
  }

  // ----- Buttons and boxes -----
  $('ldForm').addEventListener('submit', function(e){ e.preventDefault(); if (document.activeElement && document.activeElement.blur && document.activeElement.tagName === 'INPUT') document.activeElement.blur(); setLadder(); });
  ['ldLen','ldTurn','ldTilt','ldSetS','ldPlayS','ldBackS','ldRatio','ldRuns','ldTimer','ldDir'].forEach(function(id){
    $(id).addEventListener('change', function(){ readForm(false, id); keep(); paintList(); draw(); });
    $(id).addEventListener('input', function(){ note(''); });
  });
  $('ldRunRows').addEventListener('change', runTyped);
  $('ldRunsBox').addEventListener('toggle', paintRuns);
  $('ldAdd').addEventListener('click', function(){
    readForm(false, 'check');
    var last = LD.list[LD.list.length - 1];
    var ld = addLadder({digits:'20', turn: last ? (last.turn + 45) % 360 : 0, tilt: last ? last.tilt : 0, set: last ? last.set : NATURAL_SET, play: last ? last.play : 3, back: last ? last.back : 0.8, runs: last ? last.runs : RUNS, timer: last ? last.timer : true, dir:'up'});
    LD.sel = ld.id; keep(); paintList(); fillForm(); draw();
  });
  $('ldRemove').addEventListener('click', function(){
    var i = LD.list.indexOf(chosen());
    if (i < 0) return;
    settle(); stopRun(LD.list[i]);
    LD.list.splice(i, 1);
    LD.sel = LD.list.length ? LD.list[Math.min(i, LD.list.length - 1)].id : null;
    keep(); paintList(); fillForm(); camera(); wake();
  });
  $('ldPlay').addEventListener('click', function(){ playAll(0); });
  $('ldFile').addEventListener('click', function(){
    var m = Rhythm.minutes();
    if (!m){ note('Open Rhythm and set the minutes for the run to file, from 0.1 to 120.'); return; }
    if (!playAll(m)) note('Recording to file for ' + m + (m === 1 ? ' minute.' : ' minutes.') + ' The files are in Rhythm, under Filing system.');
  });
  $('ldReset').addEventListener('click', resetAll);
  $('ldChain').addEventListener('change', function(){ LD.chain = $('ldChain').value === 'own' ? 'own' : 'next'; keep(); });
  $('ldSave').addEventListener('click', saveProjection);
  $('ldName').addEventListener('keydown', function(e){ if (e.key === 'Enter'){ e.preventDefault(); saveProjection(); } });
  function controls(show){
    $('ldPanel').hidden = !show || !LD.on; $('ldStrip').hidden = !show; $('ldShow').hidden = show;
    if (!show){ LD.barWas = !$('panel').hidden; $('panel').hidden = true; } else if (LD.barWas) $('panel').hidden = false;
    Shell.chrome(show); resize();
    $(show ? 'ldHide' : 'ldShow').focus();
  }
  $('ldHide').addEventListener('click', function(){ controls(false); });
  $('ldShow').addEventListener('click', function(){ controls(true); });
  $('ldCompass').addEventListener('click', function(){ LD.compass = !LD.compass; $('ldCompass').textContent = LD.compass ? 'Hide compass' : 'Show compass'; draw(); });
  $('ldGrid').addEventListener('click', function(){ LD.grid = !LD.grid; $('ldGrid').textContent = LD.grid ? 'Hide grid' : 'Show grid'; draw(); });
  $('ldFollow').addEventListener('click', function(){ camera(); wake(); });

  // Cube center lines and its ladders share one grid. Each keeps its own view of it, so opening the ladders does not
  // move what was being looked at. The ladders' view starts a little higher, so the compass lies open to the eye.
  var LADDER_VIEW = {R: mul(rotX(0.8), rotY(-0.6)), zoom: 1, offX: 0, offY: 0}, cubeView = null;
  function viewNow(){ return {R: R, zoom: zoom, offX: offX, offY: offY}; }
  function viewBack(v){ R = v.R; zoom = v.zoom; offX = v.offX; offY = v.offY; }
  Shell.watch(function(part){
    var on = part === 'compass';
    if ($('ldStrip').hidden) controls(true);
    if (on && !LD.on){ cubeView = viewNow(); viewBack(LADDER_VIEW); camera(); }
    if (!on && LD.on){ LADDER_VIEW = viewNow(); viewBack(cubeView); LD.grab = null; }
    LD.on = on; LD.shown = on || part === 'cube-center-lines';
    $('partCompass').classList.toggle('ladders', on);
    $('ldPanel').hidden = !on;
    if (!on && LD.raf){ cancelAnimationFrame(LD.raf); LD.raf = 0; }
    if (LD.shown){ resize(); wake(); }
  });
  $('ladderOpen').addEventListener('click', function(){ Shell.go('compass'); $('goCompass').focus(); });
  $('ringOpen').addEventListener('click', function(){ Shell.go('ring-stack'); $('goCube').focus(); });

  // What the page's own start code calls
  window.Compass = {
    play: function(){ return playAll(0); }, playFile: function(minutes){ return playAll(minutes); }, redraw: function(){ if (LD.on) draw(); }, reset: resetAll, settle: settle, recording: recording, unitChanged: paintRuns,
    state: snapshot, cubeState: function(){ return exportState(); },
    start: function(cube, mine){
      start(cube || {});
      var list = fetchKey(KEY_SAVED);
      saved = Array.isArray(list) ? list.filter(function(s){ return s && typeof s.name === 'string' && isFinite(s.at) && s.state && Array.isArray(s.state.ladders); }) : [];
      var d = mine && Array.isArray(mine.ladders) ? mine : fetchKey(KEY_NOW);
      if (!d || !Array.isArray(d.ladders)){
        // First time here: three ladders to start from. They are only examples and can be changed or removed.
        d = {ladders:[
          {id:1, digits:'20', turn:45, tilt:20, dir:'up', set:1, play:3, back:0.8, placed:true},
          {id:2, digits:'50', turn:165, tilt:35, dir:'up', set:1, play:3, back:0.8, placed:true},
          {id:3, digits:'100', turn:285, tilt:10, dir:'up', set:1, play:3, back:0.8, placed:true}], sel:1};
      }
      restore(d); paintAll(); paintSaved();
    }
  };

