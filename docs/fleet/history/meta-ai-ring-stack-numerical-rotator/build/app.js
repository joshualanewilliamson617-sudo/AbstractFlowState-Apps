/* ===== Ring Stack: the app's own code (2026-12-26 build) =====
   Everything the first version did is still here. Added: saved stacks, a random stack maker,
   each ring's own anchor angle, time on every ring (watch, stopwatch, timer, countdown),
   room for many more rings, more colors, and a grid of live readouts under the canvas. */
var h = R.createElement;
var PALETTES = {
  "Neon": ["#FF3B82","#00F5FF","#FFE600","#7CFF67","#9D7AFF","#FF8A3D","#4ADE80"],
  "Spectrum": ["#FF4D4D","#FF8A3D","#FFC53D","#E6F03C","#7CFF67","#2EE6A6","#00F5FF","#3DA5FF","#6C7BFF","#9D7AFF","#D66CFF","#FF5CC8"],
  "Sunset": ["#FFD166","#FFB347","#FF8A3D","#FF6B4A","#FF3B82","#D6336C","#9C36B5","#5F3DC4"],
  "Ocean": ["#E0FBFF","#9AE6F0","#4FD1E0","#00B8D9","#2D9CDB","#2F6FED","#3B4CCA","#1B2A8A"],
  "Forest": ["#F1F8B0","#C5E86C","#7CFF67","#4ADE80","#2FB56A","#1F8A5B","#8C6A3F","#C99A5B"],
  "Pastel": ["#FFB3C7","#FFD6A5","#FDFFB6","#CAFFBF","#9BF6FF","#A0C4FF","#BDB2FF","#FFC6FF"],
  "Mono": ["#FFFFFF","#D9DCE6","#B4B9C9","#8F96AB","#6B7390","#4E5672","#363C55"],
  "Metals": ["#FFD700","#E6BE8A","#C0C0C0","#B87333","#CD7F32","#A8A9AD","#E5E4E2","#8C7853"],
  /* the electronics color code: digit 0 to 9 */
  "Digit code": ["#1A1A1A","#8B4513","#E53935","#FF8A3D","#FFE600","#2FB56A","#3DA5FF","#9D7AFF","#8F96AB","#FFFFFF"]
};
var PALETTE_NAMES = Object.keys(PALETTES);
var MODES = [["spin","Spin"],["clock","Watch"],["stopwatch","Stopwatch"],["timer","Timer"],["countdown","Countdown"]];
var MAX_RINGS = 300;
var KEY_NOW = "ringStack.current.v1", KEY_SAVED = "ringStack.saved.v1";

var DEFAULT_RINGS = [
  {id:"r1",value:1,radius:72,thickness:14,color:"#FF3B82",speed:22},
  {id:"r2",value:8,radius:132,thickness:16,color:"#00F5FF",speed:-34},
  {id:"r3",value:15,radius:194,thickness:14,color:"#FFE600",speed:18},
  {id:"r4",value:24,radius:258,thickness:18,color:"#7CFF67",speed:-52},
  {id:"r5",value:42,radius:322,thickness:20,color:"#9D7AFF",speed:12}
];

function newId(){ return Math.random().toString(36).slice(2, 9); }
function pick(a){ return a[Math.floor(Math.random() * a.length)]; }
function num(v, d){ v = parseFloat(v); return Number.isFinite(v) ? v : d; }
/* every ring carries the same fields, so old saves and new rings behave the same */
function norm(r){
  return {
    id: r.id || newId(),
    value: typeof r.value === "number" ? r.value : NaN,
    radius: num(r.radius, 72), thickness: num(r.thickness, 14),
    color: /^#[0-9a-fA-F]{6}$/.test(r.color || "") ? r.color : "#FF3B82",
    speed: num(r.speed, 0),
    anchor: (r.anchor === null || r.anchor === undefined || !Number.isFinite(+r.anchor)) ? null : ((+r.anchor % 360) + 360) % 360,
    mode: MODES.some(function(m){ return m[0] === r.mode; }) ? r.mode : "spin",
    unit: r.unit === "m" || r.unit === "h" ? r.unit : "s",
    swAcc: num(r.swAcc, 0), swStart: num(r.swStart, 0), laps: Array.isArray(r.laps) ? r.laps.slice(0, 50) : [],
    tDur: Math.max(1, num(r.tDur, 60)), tEnd: num(r.tEnd, 0), tLeft: num(r.tLeft, num(r.tDur, 60) * 1000), tDone: !!r.tDone,
    target: typeof r.target === "string" ? r.target : "", tSet: num(r.tSet, 0)
  };
}
function sorted(rings){ return rings.slice().sort(function(a, b){ return a.radius - b.radius; }); }
function load(key, fallback){ try { var v = JSON.parse(localStorage.getItem(key)); return v === null ? fallback : v; } catch (err) { return fallback; } }
function store(key, v){ try { localStorage.setItem(key, JSON.stringify(v)); return true; } catch (err) { return false; } }

function pad(n, w){ n = String(Math.floor(n)); while (n.length < (w || 2)) n = "0" + n; return n; }
function fmtClock(d){ return pad(d.getHours()) + ":" + pad(d.getMinutes()) + ":" + pad(d.getSeconds()); }
function fmtSW(ms){ ms = Math.max(0, ms); var hrs = Math.floor(ms / 3600000); return (hrs ? hrs + ":" : "") + pad(ms / 60000 % 60) + ":" + pad(ms / 1000 % 60) + "." + pad(ms / 10 % 100); }
function fmtLeft(ms){
  ms = Math.max(0, ms); var s = Math.ceil(ms / 1000), d = Math.floor(s / 86400);
  return (d ? d + "d " : "") + pad(s / 3600 % 24) + ":" + pad(s / 60 % 60) + ":" + pad(s % 60);
}
function swElapsed(r, now){ return r.swAcc + (r.swStart ? now - r.swStart : 0); }
function timerLeft(r, now){ return r.tEnd ? Math.max(0, r.tEnd - now) : r.tLeft; }
function targetMs(r){ var t = r.target ? Date.parse(r.target) : NaN; return Number.isFinite(t) ? t : null; }
/* what a ring shows as time, and how far round its hand is (0 to 1), or null for a plain spinning ring */
function timeOf(r, now){
  if (r.mode === "clock"){
    var d = new Date(now), s = d.getSeconds() + d.getMilliseconds() / 1000, m = d.getMinutes() + s / 60, hr = d.getHours() % 12 + m / 60;
    return { text: fmtClock(d), frac: r.unit === "h" ? hr / 12 : r.unit === "m" ? m / 60 : s / 60, state: r.unit === "h" ? "hour hand" : r.unit === "m" ? "minute hand" : "second hand" };
  }
  if (r.mode === "stopwatch"){ var e = swElapsed(r, now); return { text: fmtSW(e), frac: e / 60000 % 1, state: r.swStart ? "running" : e ? "stopped" : "ready" }; }
  if (r.mode === "timer"){ var left = timerLeft(r, now), total = r.tDur * 1000; return { text: fmtLeft(left), frac: total ? left / total : 0, fill: true, state: r.tDone ? "done" : r.tEnd ? "running" : left < total ? "paused" : "ready" }; }
  if (r.mode === "countdown"){
    var t = targetMs(r); if (t === null) return { text: "set a date", frac: 0, fill: true, state: "not set" };
    var rem = Math.max(0, t - now), span = Math.max(1, t - (r.tSet || t - 1));
    return { text: fmtLeft(rem), frac: Math.min(1, rem / span), fill: true, state: rem ? "counting down" : "reached" };
  }
  return null;
}
/* where the ring's bright arc is right now, in degrees (0 = 3 o'clock, like the first version) */
function ringDeg(r, simT, now){
  var t = timeOf(r, now);
  return t ? -90 + t.frac * 360 : r.speed * simT % 360;
}
function viewScale(rings){
  var ext = 0; for (var i = 0; i < rings.length; i++) ext = Math.max(ext, rings[i].radius + rings[i].thickness / 2);
  return ext > 360 ? 360 / ext : 1;
}
function rgba(hex, a){ var n = hex.replace("#", ""); if (n.length === 3) n = n.split("").map(function(c){ return c + c; }).join(""); var v = parseInt(n, 16); return "rgba(" + (v >> 16 & 255) + "," + (v >> 8 & 255) + "," + (v & 255) + "," + a + ")"; }
function inkOn(hex){ var n = hex.replace("#", ""); if (n.length === 3) n = n.split("").map(function(c){ return c + c; }).join(""); var v = parseInt(n, 16); return (0.299 * (v >> 16 & 255) + 0.587 * (v >> 8 & 255) + 0.114 * (v & 255)) / 255 > 0.6 ? "#0a0a0f" : "#ffffff"; }
function beep(){
  try {
    var AC = window.AudioContext || window.webkitAudioContext; if (!AC) return;
    var ac = beep.ac || (beep.ac = new AC()), t0 = ac.currentTime;
    [0, 0.22, 0.44].forEach(function(dt){
      var o = ac.createOscillator(), g = ac.createGain(); o.frequency.value = 880; o.connect(g); g.connect(ac.destination);
      g.gain.setValueAtTime(0.0001, t0 + dt); g.gain.exponentialRampToValueAtTime(0.25, t0 + dt + 0.02); g.gain.exponentialRampToValueAtTime(0.0001, t0 + dt + 0.18);
      o.start(t0 + dt); o.stop(t0 + dt + 0.2);
    });
  } catch (err) {}
}
/* a whole new stack: how many rings, how they are spaced, how thick, which colors, which way they turn */
function randomStack(){
  var n = 3 + Math.floor(Math.random() * 16), pal = PALETTES[pick(PALETTE_NAMES)], plan = pick(["even", "wide", "tight", "growing", "mixed"]);
  var out = [], edge = 40 + Math.random() * 30;
  for (var i = 0; i < n; i++){
    var th = plan === "mixed" ? 6 + Math.round(Math.random() * 28) : plan === "tight" ? 6 + Math.round(Math.random() * 6) : plan === "growing" ? 6 + Math.round(i * 22 / n) : 10 + Math.round(Math.random() * 10);
    var gap = plan === "wide" ? 22 + Math.random() * 18 : plan === "tight" ? 5 + Math.random() * 4 : plan === "mixed" ? 6 + Math.random() * 26 : 12;
    edge += gap + th / 2;
    out.push(norm({ value: Math.floor(Math.random() * 99) + 1, radius: Math.round(edge), thickness: th, color: pal[i % pal.length], speed: Math.round((Math.random() - 0.5) * 160) * (plan === "even" && i % 2 ? -1 : 1) }));
    edge += th / 2;
  }
  return out;
}

var STYLE = [
"@import url('https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;600&family=Inter:wght@400;500;600&display=swap');",
"*{font-family: Inter, system-ui, sans-serif}",
".mono{font-family: \"JetBrains Mono\", monospace}",
"input[type=range]{-webkit-appearance:none;appearance:none;height:4px;background: rgba(255,255,255,0.12);border-radius: 99px;outline:none;}",
"input[type=range]::-webkit-slider-thumb{-webkit-appearance:none;width:18px;height:18px;border-radius:50%;background:#fff;border:2px solid #0a0a0f;box-shadow:0 0 0 4px rgba(255,255,255,0.12);cursor:pointer;transition: transform .15s;}",
"input[type=range]::-webkit-slider-thumb:active{transform:scale(1.15)}",
"input[type=range]::-moz-range-thumb{width:18px;height:18px;border-radius:50%;background:#fff;border:2px solid #0a0a0f;cursor:pointer}",
".glass{background: rgba(255,255,255,0.04);backdrop-filter: blur(24px) saturate(140%);border: 1px solid rgba(255,255,255,0.08);}",
/* new parts */
".rs-lab{font-family:\"JetBrains Mono\",monospace;font-size:10px;letter-spacing:.08em;color:rgba(255,255,255,.3);text-transform:uppercase}",
".rs-btn{min-height:36px;padding:0 12px;border-radius:99px;font-size:13px;color:#fff;background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.1);cursor:pointer}",
".rs-btn:hover{background:rgba(255,255,255,.12)}",
".rs-btn:disabled{opacity:.35;cursor:default}",
".rs-btn.on{background:#fff;color:#0a0a0f;border-color:#fff}",
".rs-btn.sm{min-height:32px;padding:0 10px;font-size:12px}",
".rs-btn.go{background:#7CFF67;color:#0a0a0f;border-color:#7CFF67;font-weight:600}",
".rs-btn.warn{background:#FFE600;color:#0a0a0f;border-color:#FFE600;font-weight:600}",
".rs-in{min-height:34px;min-width:0;background:rgba(0,0,0,.4);border:1px solid rgba(255,255,255,.1);border-radius:10px;padding:0 10px;font-size:13px;color:#fff;font-family:\"JetBrains Mono\",monospace}",
".rs-in:focus{outline:none;border-color:rgba(255,255,255,.35)}",
"select.rs-in{appearance:auto;color-scheme:dark}",
"input[type=datetime-local].rs-in{color-scheme:dark}",
".rs-row{display:flex;align-items:center;gap:8px;flex-wrap:wrap}",
".rs-sw{width:22px;height:22px;border-radius:50%;border:1px solid rgba(255,255,255,.2);cursor:pointer;padding:0;flex:none}",
".rs-sw.cur{box-shadow:0 0 0 2px #0a0a0f,0 0 0 4px #fff}",
".rs-sub{margin-top:12px;padding-top:12px;border-top:1px solid rgba(255,255,255,.06);display:grid;gap:10px}",
".rs-time{font-family:\"JetBrains Mono\",monospace;font-size:20px;font-weight:600;letter-spacing:-.01em;font-variant-numeric:tabular-nums}",
".rs-badge{pointer-events:auto;cursor:grab;touch-action:none;user-select:none;-webkit-user-select:none}",
".rs-badge:active{cursor:grabbing}",
".rs-flash{animation:rsflash .6s steps(2,jump-none) infinite}",
"@keyframes rsflash{50%{opacity:.25}}",
".rs-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(210px,1fr));gap:10px}",
".rs-cell{border-radius:14px;border:1px solid rgba(255,255,255,.07);background:rgba(255,255,255,.03);padding:12px;min-width:0}",
".rs-cell dl{margin:8px 0 0;display:grid;grid-template-columns:auto 1fr;gap:3px 10px;font-family:\"JetBrains Mono\",monospace;font-size:11px}",
".rs-cell dt{color:rgba(255,255,255,.35)}",
".rs-cell dd{margin:0;text-align:right;color:rgba(255,255,255,.85);font-variant-numeric:tabular-nums;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}",
".rs-tiles{display:grid;grid-template-columns:repeat(auto-fit,minmax(110px,1fr));gap:10px;margin-bottom:12px}",
".rs-tile{border-radius:14px;border:1px solid rgba(255,255,255,.07);background:rgba(255,255,255,.03);padding:10px 12px}",
".rs-tile b{display:block;font-family:\"JetBrains Mono\",monospace;font-size:18px;font-weight:600;font-variant-numeric:tabular-nums}",
".rs-saved{display:grid;gap:6px;max-height:190px;overflow-y:auto}",
".rs-saved>div{display:flex;align-items:center;gap:6px;padding:6px 8px;border-radius:10px;background:rgba(0,0,0,.3);border:1px solid rgba(255,255,255,.06)}",
/* on a phone or a narrow window the canvas comes first; on an upright phone it stays in view while the controls scroll under it */
"@media (max-width:1023px){.rs-main,.rs-wrap{display:contents}.rs-stage{order:1;width:min(calc(100% - 24px),54vh);margin:10px auto 0;z-index:20}.rs-status{order:2;margin:10px 12px 0}.rs-aside{order:3}.rs-rest{order:4;padding:0 12px 16px}}",
"@media (max-width:1023px) and (min-height:560px){.rs-stage{position:sticky;top:8px}html{scroll-padding-top:calc(min(100vw - 24px,54vh) + 20px)}}",
"@media (prefers-reduced-motion:reduce){.rs-flash{animation:none}}"
].join("\n");

/* ---------- the FPS chip: the real number of pictures drawn in the last second ---------- */
function Fps(p){
  var st = R.useState(null), last = R.useRef(performance.now());
  R.useEffect(function(){
    var id = setInterval(function(){
      var now = performance.now(), secs = (now - last.current) / 1000, n = p.countRef.current;
      p.countRef.current = 0; last.current = now;
      if (!document.hidden && secs > 0) st[1](Math.round(n / secs));
    }, 1000);
    return function(){ clearInterval(id); };
  }, []);
  return h("div", { className: "mono text-[10px] px-2 py-1 rounded-full bg-white text-black font-semibold", style: { whiteSpace: "nowrap" }, title: "Pictures drawn in the last second, measured" }, (st[0] === null ? "--" : st[0]) + " FPS");
}

/* ---------- a big stack is shown a page at a time, so the page stays light ---------- */
function Pager(p){
  var pages = Math.ceil(p.total / p.size); if (pages <= 1) return null;
  var from = p.page * p.size + 1, to = Math.min(p.total, from + p.size - 1);
  return h("div", { className: "rs-row", style: { justifyContent: "space-between", padding: "4px 2px" } },
    h("button", { className: "rs-btn sm", disabled: p.page === 0, onClick: function(){ p.go(p.page - 1); }, "aria-label": "Earlier " + p.what }, "‹ Back"),
    h("span", { className: "mono text-[11px] text-white/50" }, p.what + " " + from + " to " + to + " of " + p.total),
    h("button", { className: "rs-btn sm", disabled: p.page >= pages - 1, onClick: function(){ p.go(p.page + 1); }, "aria-label": "Later " + p.what }, "Next ›"));
}

/* ---------- the number badges on the canvas (they can be dragged round their ring) ---------- */
function Badges(p){
  var rings = p.rings, k = viewScale(rings), many = rings.length > 16, lots = rings.length > 40;
  var tick = R.useState(0)[1];
  var timed = rings.some(function(r){ return r.mode !== "spin"; });
  R.useEffect(function(){ if (!timed) return; var id = setInterval(function(){ tick(function(n){ return n + 1; }); }, 200); return function(){ clearInterval(id); }; }, [timed]);
  var now = Date.now();
  function drag(r, ev){
    var box = p.boxRef.current; if (!box) return;
    var b = box.getBoundingClientRect(), a = Math.atan2(ev.clientY - (b.top + b.height / 2), ev.clientX - (b.left + b.width / 2)) * 180 / Math.PI + 90;
    p.update(r.id, { anchor: Math.round((a + 360) % 360) });
  }
  return sorted(rings).map(function(r){
    var a = ((r.anchor === null ? p.anchor : r.anchor) - 90) * Math.PI / 180, x = 400 + Math.cos(a) * r.radius * k, y = 400 + Math.sin(a) * r.radius * k;
    var t = timeOf(r, now);
    return h("div", { key: r.id, className: "absolute -translate-x-1/2 -translate-y-1/2", style: { left: x / 800 * 100 + "%", top: y / 800 * 100 + "%" } },
      h("div", {
        className: "rs-badge mono rounded-full font-bold leading-none tracking-tight border flex items-center gap-1" + (r.tDone ? " rs-flash" : ""),
        title: "Drag to move this ring's number round the ring",
        style: { background: r.color, color: inkOn(r.color), borderColor: "rgba(255,255,255,0.18)", transform: many ? "none" : "translateZ(0)", padding: lots ? "1px 4px" : many ? "2px 6px" : "4px 10px", fontSize: lots ? 8 : many ? 10 : 12, boxShadow: many ? "none" : "0 4px 16px rgba(0,0,0,0.5),0 0 0 1px rgba(255,255,255,0.15) inset", whiteSpace: "nowrap" },
        onPointerDown: function(ev){ ev.currentTarget.setPointerCapture(ev.pointerId); ev.currentTarget.dataset.drag = "1"; },
        onPointerMove: function(ev){ if (ev.currentTarget.dataset.drag === "1") drag(r, ev); },
        onPointerUp: function(ev){ ev.currentTarget.dataset.drag = ""; },
        onPointerCancel: function(ev){ ev.currentTarget.dataset.drag = ""; }
      },
        lots ? null : h("span", { className: "w-1.5 h-1.5 rounded-full", style: { background: "rgba(0,0,0,.2)" } }),
        Number.isFinite(r.value) ? r.value : "—",
        t && !lots ? h("span", { style: { fontWeight: 400, opacity: .85, marginLeft: 4 } }, t.text) : null));
  });
}

/* ---------- the grid of live readouts under the canvas ---------- */
function Readouts(p){
  var rings = sorted(p.rings);
  var tick = R.useState(0)[1], secRef = R.useRef(null), seen = R.useRef(true), slow = rings.length > 40;
  var pg = R.useState(0), SIZE = 24, page = Math.min(pg[0], Math.max(0, Math.ceil(rings.length / SIZE) - 1));
  /* the readouts only refresh while they are on screen, and a big stack refreshes once a second */
  R.useEffect(function(){
    var el = secRef.current; if (!el || !window.IntersectionObserver) return;
    var io = new IntersectionObserver(function(es){ seen.current = es[es.length - 1].isIntersecting; if (seen.current) tick(function(n){ return n + 1; }); });
    io.observe(el); return function(){ io.disconnect(); };
  }, []);
  R.useEffect(function(){ var id = setInterval(function(){ if (seen.current && !document.hidden) tick(function(n){ return n + 1; }); }, slow ? 1000 : 250); return function(){ clearInterval(id); }; }, [slow]);
  var now = Date.now(), simT = p.simRef.current;
  var vals = rings.map(function(r){ return r.value; }).filter(Number.isFinite);
  var sum = vals.reduce(function(a, b){ return a + b; }, 0);
  function tile(label, v){ return h("div", { className: "rs-tile", key: label }, h("span", { className: "rs-lab" }, label), h("b", null, v)); }
  return h("section", { id: "readouts", ref: secRef, className: "mt-6" },
    h("div", { className: "flex items-center justify-between mb-2" },
      h("h2", { className: "text-[17px] font-semibold tracking-tight leading-none" }, "Readouts"),
      h("span", { className: "rs-lab" }, "live, inner to outer")),
    h("div", { className: "rs-tiles" },
      tile("Rings", rings.length), tile("Sum", vals.length ? +sum.toFixed(3) : "—"),
      tile("Average", vals.length ? +(sum / vals.length).toFixed(2) : "—"),
      tile("Lowest", vals.length ? Math.min.apply(null, vals) : "—"), tile("Highest", vals.length ? Math.max.apply(null, vals) : "—"),
      tile("Spin time", fmtSW(simT * 1000)), tile("Now", fmtClock(new Date(now)))),
    rings.length === 0 ? h("div", { className: "py-8 text-center mono text-[12px] text-white/30" }, "No rings to read. Add one to begin.") :
    h("div", null, h(Pager, { page: page, size: SIZE, total: rings.length, what: "Rings", go: pg[1] }), h("div", { className: "rs-grid" }, rings.slice(page * SIZE, page * SIZE + SIZE).map(function(r, i0){
      var i = page * SIZE + i0;
      var t = timeOf(r, now), deg = ((ringDeg(r, simT, now) + 90) % 360 + 360) % 360, a = r.anchor === null ? p.anchor : r.anchor;
      var rows = [
        ["Value", Number.isFinite(r.value) ? r.value : "—"],
        ["Mode", MODES.filter(function(m){ return m[0] === r.mode; })[0][1] + (t ? " · " + t.state : "")],
        ["Time", t ? t.text : "—"],
        ["Arc at", deg.toFixed(1) + "° from top"],
        ["Speed", t ? "set by time" : r.speed.toFixed(0) + "°/s · " + (r.speed / 6).toFixed(1) + " rpm"],
        ["Turns", t ? "—" : (r.speed * simT / 360).toFixed(2)],
        ["Anchor", Math.round(a) + "°" + (r.anchor === null ? " (shared)" : " (own)")],
        ["Radius", Math.round(r.radius) + " · thick " + Math.round(r.thickness)],
        ["Color", r.color.toUpperCase()]
      ];
      if (r.mode === "stopwatch" && r.laps.length) rows.push(["Last lap", fmtSW(r.laps[r.laps.length - 1])]);
      return h("div", { className: "rs-cell", key: r.id },
        h("div", { className: "flex items-center gap-2" },
          h("span", { style: { width: 14, height: 14, borderRadius: "50%", background: r.color, flex: "none", boxShadow: "0 0 10px " + rgba(r.color, .6) } }),
          h("span", { className: "mono text-[12px] font-semibold" }, "Ring " + (i + 1)),
          t ? h("span", { className: "rs-time" + (r.tDone ? " rs-flash" : ""), style: { marginLeft: "auto", fontSize: 15 } }, t.text) : null),
        h("dl", null, rows.map(function(row){ return [h("dt", { key: row[0] + "t" }, row[0]), h("dd", { key: row[0] + "d", title: String(row[1]) }, row[1])]; })));
    }))));
}

/* ---------- one ring's card in the STACK list ---------- */
var RingCard = R.memo(function RingCard(p){
  var r = p.ring, set = function(patch){ p.update(r.id, patch); };
  var hexRef = R.useRef(null);
  var tick = R.useState(0)[1];
  var live = r.mode !== "spin";
  R.useEffect(function(){ if (!live) return; var id = setInterval(function(){ tick(function(n){ return n + 1; }); }, 100); return function(){ clearInterval(id); }; }, [live]);
  var now = Date.now(), t = timeOf(r, now);
  function slider(label, min, max, val, key, tail){
    return h("label", { className: "flex items-center gap-3" },
      h("span", { className: "mono text-[10px] text-white/30 w-[52px]" }, label),
      h("input", { type: "range", min: min, max: max, step: 1, value: val, onChange: function(ev){ var o = {}; o[key] = parseFloat(ev.target.value); set(o); }, className: "flex-1", "aria-label": label }),
      tail);
  }
  var own = r.anchor !== null;
  var timeBox = null;
  if (r.mode === "clock"){
    timeBox = h("div", { className: "rs-row" }, h("span", { className: "rs-time" }, t.text),
      ["s", "m", "h"].map(function(u){ return h("button", { key: u, className: "rs-btn sm" + (r.unit === u ? " on" : ""), onClick: function(){ set({ unit: u }); } }, u === "s" ? "Seconds" : u === "m" ? "Minutes" : "Hours"); }));
  } else if (r.mode === "stopwatch"){
    var running = !!r.swStart;
    timeBox = h("div", { style: { display: "grid", gap: 8 } }, h("span", { className: "rs-time" }, t.text),
      h("div", { className: "rs-row" },
        h("button", { className: "rs-btn sm " + (running ? "warn" : "go"), onClick: function(){ set(running ? { swAcc: swElapsed(r, Date.now()), swStart: 0 } : { swStart: Date.now() }); } }, running ? "Stop" : "Start"),
        h("button", { className: "rs-btn sm", disabled: !running, onClick: function(){ set({ laps: r.laps.concat([swElapsed(r, Date.now())]).slice(-50) }); } }, "Lap"),
        h("button", { className: "rs-btn sm", onClick: function(){ set({ swAcc: 0, swStart: 0, laps: [] }); } }, "Reset")),
      r.laps.length ? h("div", { className: "mono text-[11px] text-white/50", style: { maxHeight: 70, overflowY: "auto" } }, r.laps.map(function(l, i){ return h("div", { key: i }, "Lap " + (i + 1) + "  " + fmtSW(l) + (i ? "  (+" + fmtSW(l - r.laps[i - 1]) + ")" : "")); })) : null);
  } else if (r.mode === "timer"){
    var going = !!r.tEnd, mins = Math.floor(r.tDur / 60), secs = Math.round(r.tDur % 60);
    var setDur = function(m, s){ var d = Math.max(1, Math.min(359999, (num(m, 0) * 60) + num(s, 0))); set({ tDur: d, tLeft: d * 1000, tEnd: 0, tDone: false }); };
    timeBox = h("div", { style: { display: "grid", gap: 8 } }, h("span", { className: "rs-time" + (r.tDone ? " rs-flash" : "") }, r.tDone ? "Time is up" : t.text),
      h("div", { className: "rs-row" },
        h("input", { className: "rs-in", style: { width: 64 }, type: "number", min: 0, max: 5999, value: mins, disabled: going, "aria-label": "Timer minutes", onChange: function(ev){ setDur(ev.target.value, secs); } }), h("span", { className: "rs-lab" }, "min"),
        h("input", { className: "rs-in", style: { width: 58 }, type: "number", min: 0, max: 59, value: secs, disabled: going, "aria-label": "Timer seconds", onChange: function(ev){ setDur(mins, ev.target.value); } }), h("span", { className: "rs-lab" }, "sec")),
      h("div", { className: "rs-row" },
        h("button", { className: "rs-btn sm " + (going ? "warn" : "go"), onClick: function(){ var n2 = Date.now(); if (going) set({ tLeft: timerLeft(r, n2), tEnd: 0 }); else { var left = r.tLeft > 0 ? r.tLeft : r.tDur * 1000; set({ tEnd: n2 + left, tLeft: left, tDone: false }); } } }, going ? "Pause" : "Start"),
        h("button", { className: "rs-btn sm", onClick: function(){ set({ tEnd: 0, tLeft: r.tDur * 1000, tDone: false }); } }, "Reset"),
        [1, 5, 10].map(function(m){ return h("button", { key: m, className: "rs-btn sm", disabled: going, onClick: function(){ setDur(m, 0); } }, m + " min"); })));
  } else if (r.mode === "countdown"){
    timeBox = h("div", { style: { display: "grid", gap: 8 } }, h("span", { className: "rs-time" }, t.state === "reached" ? "Reached" : t.text),
      h("div", { className: "rs-row" },
        h("input", { className: "rs-in", style: { flex: 1 }, type: "datetime-local", value: r.target, "aria-label": "Count down to this date and time", onChange: function(ev){ set({ target: ev.target.value, tSet: Date.now(), tDone: false }); } }),
        h("button", { className: "rs-btn sm", onClick: function(){ set({ target: "", tSet: 0, tDone: false }); } }, "Clear")));
  }
  return h("div", { className: "group rounded-[14px] bg-[#15151f] border border-white/[0.06] p-3 hover:border-white/10 transition" },
    h("div", { className: "flex items-center gap-2.5" },
      h("div", { className: "relative shrink-0" },
        h("input", { type: "color", value: r.color, onChange: function(ev){ set({ color: ev.target.value }); }, "aria-label": "Ring color", className: "w-8 h-8 rounded-full appearance-none overflow-hidden cursor-pointer bg-transparent border-0 p-0 [&::-webkit-color-swatch]:border-0 [&::-webkit-color-swatch-wrapper]:p-0", style: { background: r.color } }),
        h("div", { className: "pointer-events-none absolute inset-0 rounded-full ring-1 ring-white/10" })),
      h("div", { className: "flex-1 min-w-0" }, h("div", { className: "flex items-center gap-1.5" },
        h("span", { className: "mono text-[10px] text-white/30" }, "VALUE"),
        h("input", { type: "number", value: Number.isFinite(r.value) ? r.value : "", onChange: function(ev){ set({ value: parseFloat(ev.target.value) }); }, "aria-label": "Ring value", className: "mono flex-1 bg-black/40 border border-white/10 rounded-full px-3 py-1 text-[13px] font-semibold focus:outline-none focus:border-white/20", style: { minWidth: 0 } }))),
      h("button", { onClick: function(){ p.remove(r.id); }, "aria-label": "Remove this ring", className: "w-7 h-7 rounded-full bg-white/5 hover:bg-white/10 text-white/40 hover:text-white grid place-items-center transition" }, "✕")),
    h("div", { className: "rs-row", style: { marginTop: 10 } },
      p.palette.map(function(c){ return h("button", { key: c, className: "rs-sw" + (c.toLowerCase() === r.color.toLowerCase() ? " cur" : ""), style: { background: c }, title: c, "aria-label": "Use color " + c, onClick: function(){ set({ color: c }); } }); }),
      h("input", { key: r.color, ref: hexRef, className: "rs-in", style: { width: 92, minHeight: 28, fontSize: 12 }, defaultValue: r.color.toUpperCase(), maxLength: 7, "aria-label": "Color code, like #FF3B82", onChange: function(ev){ var v = ev.target.value.trim(); if (/^#?[0-9a-fA-F]{6}$/.test(v)) set({ color: (v[0] === "#" ? v : "#" + v).toLowerCase() }); } })),
    h("div", { className: "mt-3 grid grid-cols-1 gap-3" },
      slider("RADIUS", 36, p.maxRadius, r.radius, "radius", h("span", { className: "mono text-[11px] w-[32px] text-right text-white/60" }, Math.round(r.radius))),
      slider("THICK", 4, 40, r.thickness, "thickness", h("span", { className: "mono text-[11px] w-[32px] text-right text-white/60" }, Math.round(r.thickness))),
      h("label", { className: "flex items-center gap-3", style: { opacity: live ? .35 : 1 } },
        h("span", { className: "mono text-[10px] text-white/30 w-[52px]" }, "SPEED"),
        h("input", { type: "range", min: -180, max: 180, step: 1, value: r.speed, disabled: live, onChange: function(ev){ set({ speed: parseFloat(ev.target.value) }); }, className: "flex-1", "aria-label": "Speed" }),
        h("span", { className: "mono text-[11px] w-[44px] text-right flex items-center justify-end gap-1" },
          h("span", { className: "inline-block w-1 h-1 rounded-full " + (r.speed > 0 ? "bg-emerald-400" : r.speed < 0 ? "bg-red-400" : "bg-white/30") }), Math.round(r.speed), "°"))),
    h("div", { className: "rs-sub" },
      h("div", { className: "rs-row" },
        h("span", { className: "rs-lab", style: { width: 52 } }, "Anchor"),
        h("button", { className: "rs-btn sm" + (own ? " on" : ""), "aria-pressed": own, onClick: function(){ set({ anchor: own ? null : Math.round(p.anchor) }); } }, own ? "Own angle" : "Shared"),
        h("input", { type: "range", min: 0, max: 360, step: 1, value: own ? r.anchor : p.anchor, onChange: function(ev){ set({ anchor: parseFloat(ev.target.value) }); }, style: { flex: 1, minWidth: 80 }, "aria-label": "This ring's own anchor angle" }),
        h("span", { className: "mono text-[11px] text-white/60", style: { width: 34, textAlign: "right" } }, Math.round(own ? r.anchor : p.anchor) + "°")),
      h("div", { className: "rs-row" },
        h("span", { className: "rs-lab", style: { width: 52 } }, "Time"),
        h("select", { className: "rs-in", style: { flex: 1 }, value: r.mode, "aria-label": "What this ring does with time", onChange: function(ev){ set({ mode: ev.target.value }); } },
          MODES.map(function(m){ return h("option", { key: m[0], value: m[0] }, m[1]); }))),
      timeBox));
});

function RingStack(){
  var first = R.useMemo(function(){
    var s = load(KEY_NOW, null);
    if (s && Array.isArray(s.rings)) return { rings: s.rings.slice(0, MAX_RINGS).map(norm), anchor: num(s.anchor, 0), showAnchor: s.showAnchor !== false, showTicks: s.showTicks !== false, palette: PALETTES[s.palette] ? s.palette : "Neon" };
    return { rings: DEFAULT_RINGS.map(norm), anchor: 0, showAnchor: true, showTicks: true, palette: "Neon" };
  }, []);
  var st1 = R.useState(first.rings), rings = st1[0], setRings = st1[1];
  var st2 = R.useState(first.anchor), anchor = st2[0], setAnchor = st2[1];
  var st3 = R.useState(first.showAnchor), showAnchor = st3[0], setShowAnchor = st3[1];
  var st4 = R.useState(first.showTicks), showTicks = st4[0], setShowTicks = st4[1];
  var st5 = R.useState(false), paused = st5[0], setPaused = st5[1];
  var st6 = R.useState(first.palette), palName = st6[0], setPalName = st6[1];
  var st7 = R.useState(function(){ var s = load(KEY_SAVED, []); return Array.isArray(s) ? s : []; }), saved = st7[0], setSaved = st7[1];
  var st8 = R.useState(""), saveName = st8[0], setSaveName = st8[1];
  var st9 = R.useState(""), note = st9[0], setNote = st9[1];
  var pageSt = R.useState(0);
  var canvasRef = R.useRef(null), boxRef = R.useRef(null), rafRef = R.useRef(0), simRef = R.useRef(0), baseRef = R.useRef({}), fpsRef = R.useRef(0);
  var live = R.useRef({}); live.current = { rings: rings, anchor: anchor, showAnchor: showAnchor, showTicks: showTicks, paused: paused, palette: palName };
  var palette = PALETTES[palName];

  /* the working stack is kept, so a reload (or a closed tab) does not lose it or its timers */
  R.useEffect(function(){
    var id = setTimeout(function(){ store(KEY_NOW, { rings: rings, anchor: anchor, showAnchor: showAnchor, showTicks: showTicks, palette: palName }); }, 250);
    return function(){ clearTimeout(id); };
  }, [rings, anchor, showAnchor, showTicks, palName]);
  /* and once more the moment the page is hidden or closed, so the very last change is not lost */
  R.useEffect(function(){
    var keep = function(){ var S = live.current; store(KEY_NOW, { rings: S.rings, anchor: S.anchor, showAnchor: S.showAnchor, showTicks: S.showTicks, palette: S.palette }); };
    var vis = function(){ if (document.hidden) keep(); };
    window.addEventListener("pagehide", keep); document.addEventListener("visibilitychange", vis);
    return function(){ window.removeEventListener("pagehide", keep); document.removeEventListener("visibilitychange", vis); };
  }, []);

  /* a timer that reaches zero: sound, flash, stop */
  R.useEffect(function(){
    var id = setInterval(function(){
      var now = Date.now(), hit = live.current.rings.some(function(r){ return r.mode === "timer" && r.tEnd && now >= r.tEnd; });
      if (!hit) return;
      setRings(function(rs){ return rs.map(function(r){ return r.mode === "timer" && r.tEnd && now >= r.tEnd ? Object.assign({}, r, { tEnd: 0, tLeft: 0, tDone: true }) : r; }); });
      setTimeout(beep, 0); /* the screen changes first; the sound must never hold it up */
    }, 200);
    return function(){ clearInterval(id); };
  }, []);

  var draw = R.useCallback(function(simT){
    var cv = canvasRef.current; if (!cv) return;
    var g = cv.getContext("2d"); if (!g) return;
    var S = live.current, dpr = window.devicePixelRatio || 1, W = 800, px = Math.round(W * dpr);
    if (cv.width !== px){ cv.width = px; cv.height = px; cv.style.width = "100%"; cv.style.height = "100%"; }
    /* the still parts (background, guide circles, each ring's faint track) are drawn once and kept until a ring changes */
    var base = baseRef.current, sig = px + "|" + S.rings.map(function(r){ return r.radius + "," + r.thickness + "," + r.color; }).join(";");
    if (!base.cv || base.sig !== sig){
      var bc = base.cv || (base.cv = document.createElement("canvas")); bc.width = px; bc.height = px; base.sig = sig;
      var b = bc.getContext("2d"), bk = viewScale(S.rings); b.setTransform(dpr, 0, 0, dpr, 0, 0); b.fillStyle = "#111119"; b.fillRect(0, 0, W, W);
      b.strokeStyle = "rgba(255,255,255,0.03)"; b.lineWidth = 1;
      for (var q = 40; q <= 360; q += 40){ b.beginPath(); b.arc(W / 2, W / 2, q, 0, Math.PI * 2); b.stroke(); }
      S.rings.slice().sort(function(a1, b1){ return b1.radius - a1.radius; }).forEach(function(r){ b.beginPath(); b.arc(W / 2, W / 2, r.radius * bk, 0, Math.PI * 2); b.strokeStyle = rgba(r.color, 0.18); b.lineWidth = Math.max(1, r.thickness * bk); b.stroke(); });
    }
    g.setTransform(1, 0, 0, 1, 0, 0); g.drawImage(base.cv, 0, 0); g.setTransform(dpr, 0, 0, dpr, 0, 0);
    var cx = W / 2, cy = W / 2, list = S.rings, k = viewScale(list), now = Date.now(), glow = list.length <= 40, n = list.length;
    if (S.showAnchor){
      var a0 = (S.anchor - 90) * Math.PI / 180;
      g.save(); g.strokeStyle = "rgba(255,255,255,0.18)"; g.setLineDash([6, 10]); g.lineWidth = 1; g.beginPath(); g.moveTo(cx, cy); g.lineTo(cx + Math.cos(a0) * 380, cy + Math.sin(a0) * 380); g.stroke(); g.restore();
      g.fillStyle = "rgba(255,255,255,0.7)"; g.beginPath(); g.arc(cx + Math.cos(a0) * 376, cy + Math.sin(a0) * 376, 3.5, 0, Math.PI * 2); g.fill();
    }
    var order = list.slice().sort(function(a, b){ return b.radius - a.radius; });
    for (var i = 0; i < n; i++){
      var r = order[i], rad = r.radius * k, th = Math.max(1, r.thickness * k), t = timeOf(r, now);
      var v = ringDeg(r, simT, now) * Math.PI / 180, half = Math.min(0.21, 6 / Math.max(rad, 1) + 0.05);
      g.lineCap = "round";
      if (t && t.fill && t.frac > 0){ /* timer and countdown: the part of the ring that is left */
        g.beginPath(); g.arc(cx, cy, rad, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * Math.min(1, t.frac)); g.strokeStyle = rgba(r.color, 0.55); g.lineWidth = Math.max(1, th * 0.6); g.stroke();
      }
      var s0 = t ? v - half : v, s1 = t ? v + half : v + 0.42;
      g.beginPath(); g.arc(cx, cy, rad, s0, s1); g.strokeStyle = r.color; g.lineWidth = th;
      if (glow){ g.shadowBlur = 18; g.shadowColor = r.color; } g.stroke(); g.shadowBlur = 0;
      if (S.showTicks){
        if (!t) for (var j = 1; j <= 2; j++){ var tv = v + j * (Math.PI * 2) / 3; g.beginPath(); g.arc(cx, cy, rad, tv, tv + 0.18); g.strokeStyle = rgba(r.color, 0.45); g.lineWidth = Math.max(1, th * 0.55); g.stroke(); }
        var dv = t ? v : v + 0.21; g.beginPath(); g.arc(cx + Math.cos(dv) * rad, cy + Math.sin(dv) * rad, Math.max(1, Math.min(3, th * 0.3)), 0, Math.PI * 2); g.fillStyle = "#ffffff"; g.fill();
      }
      if (S.showAnchor && r.anchor !== null){ /* a ring with its own anchor gets its own short dashed mark */
        var ra = (r.anchor - 90) * Math.PI / 180, in0 = Math.max(0, rad - th / 2 - 10), out0 = rad + th / 2 + 10;
        g.save(); g.strokeStyle = rgba(r.color, 0.8); g.setLineDash([3, 4]); g.lineWidth = 1; g.beginPath(); g.moveTo(cx + Math.cos(ra) * in0, cy + Math.sin(ra) * in0); g.lineTo(cx + Math.cos(ra) * out0, cy + Math.sin(ra) * out0); g.stroke(); g.restore();
      }
    }
    g.beginPath(); g.arc(cx, cy, 10, 0, Math.PI * 2); g.fillStyle = "#ffffff"; g.shadowBlur = 16; g.shadowColor = "rgba(255,255,255,0.8)"; g.fill(); g.shadowBlur = 0;
    g.beginPath(); g.arc(cx, cy, 3, 0, Math.PI * 2); g.fillStyle = "#0a0a0f"; g.fill();
  }, []);

  R.useEffect(function(){
    var last = performance.now();
    var loop = function(now){
      var dt = (now - last) / 1000; last = now;
      if (!live.current.paused) simRef.current += Math.min(dt, 0.25);
      draw(simRef.current); fpsRef.current++; rafRef.current = requestAnimationFrame(loop);
    };
    rafRef.current = requestAnimationFrame(loop);
    return function(){ cancelAnimationFrame(rafRef.current); };
  }, [draw]);

  var update = R.useCallback(function(id, patch){ setRings(function(rs){ return rs.map(function(r){ return r.id === id ? Object.assign({}, r, patch) : r; }); }); }, []);
  var remove = R.useCallback(function(id){ setRings(function(rs){ return rs.filter(function(r){ return r.id !== id; }); }); }, []);
  function makeRing(outer){ return norm({ value: Math.floor(Math.random() * 99) + 1, radius: outer ? outer + 52 : 72, thickness: 12 + Math.round(Math.random() * 12), color: pick(palette), speed: (Math.random() - 0.5) * 80 }); }
  function addRings(count){
    setRings(function(rs){
      var out = rs.slice();
      for (var i = 0; i < count && out.length < MAX_RINGS; i++){ var outer = out.reduce(function(m, r){ return Math.max(m, r.radius); }, 0); out.push(makeRing(outer)); }
      return sorted(out);
    });
  }
  function randomize(){ setRings(function(rs){ return rs.map(function(r){ return Object.assign({}, r, { speed: (Math.random() - 0.5) * 120, color: pick(palette), value: Math.floor(Math.random() * 120) - 10 }); }); }); }
  function autoLayout(){
    setRings(function(rs){
      var edge = 48, gap = rs.length > 24 ? 8 : 14;
      return sorted(rs).map(function(r){ edge += r.thickness / 2 + gap; var c = edge; edge += r.thickness / 2; return Object.assign({}, r, { radius: Math.round(c) }); });
    });
  }
  function applyPalette(){ setRings(function(rs){ return sorted(rs).map(function(r, i){ return Object.assign({}, r, { color: palette[i % palette.length] }); }); }); }
  function colorByValue(){ var code = PALETTES["Digit code"]; setRings(function(rs){ return rs.map(function(r){ return Number.isFinite(r.value) ? Object.assign({}, r, { color: code[Math.abs(Math.trunc(r.value)) % 10] }) : r; }); }); }
  function saveStack(){
    var name = saveName.trim() || "Stack " + (saved.length + 1), now = Date.now();
    /* a saved stack keeps each ring's settings; running stopwatches and timers are stored stopped */
    var frozen = rings.map(function(r){ return Object.assign({}, r, { swAcc: swElapsed(r, now), swStart: 0, tLeft: timerLeft(r, now), tEnd: 0 }); });
    var entry = { name: name, at: now, rings: frozen, anchor: anchor, showAnchor: showAnchor, showTicks: showTicks, palette: palName };
    var next = saved.filter(function(s){ return s.name !== name; }).concat([entry]);
    if (store(KEY_SAVED, next)){ setSaved(next); setSaveName(""); setNote("Saved \"" + name + "\"."); } else setNote("Could not save: this browser's storage is full or turned off.");
  }
  function loadStack(s){
    setRings((s.rings || []).slice(0, MAX_RINGS).map(norm)); setAnchor(num(s.anchor, 0)); setShowAnchor(s.showAnchor !== false); setShowTicks(s.showTicks !== false);
    if (PALETTES[s.palette]) setPalName(s.palette); setNote("Loaded \"" + s.name + "\".");
  }
  function deleteStack(s){ var next = saved.filter(function(x){ return x.name !== s.name; }); store(KEY_SAVED, next); setSaved(next); setNote("Deleted \"" + s.name + "\"."); }

  var list = sorted(rings), full = rings.length >= MAX_RINGS;
  var LIST = 12, listPage = Math.min(pageSt[0], Math.max(0, Math.ceil(list.length / LIST) - 1));
  var ext = rings.reduce(function(m, r){ return Math.max(m, r.radius + r.thickness / 2); }, 0), maxRadius = Math.max(360, Math.ceil((ext + 120) / 20) * 20);
  var kNow = viewScale(rings);
  var pill = "h-9 rounded-full glass text-[13px] hover:bg-white/10 transition";

  return h("div", { className: "min-h-screen w-full bg-[#0a0a0f] text-white selection:bg-white/20 flex flex-col lg:flex-row" },
    h("style", null, STYLE),
    h("aside", { className: "rs-aside w-full lg:w-[360px] shrink-0 p-3 lg:p-4 lg:h-screen lg:sticky lg:top-0 flex flex-col gap-3 overflow-hidden", style: { overflowY: "auto" } },
      h("div", { className: "glass rounded-[20px] p-5" },
        h("div", { className: "flex items-start justify-between gap-3" },
          h("div", null,
            h("h1", { className: "text-[17px] font-semibold tracking-tight leading-none" }, "Ring Stack"),
            h("p", { className: "mono text-[11px] text-white/40 mt-1 tracking-widest uppercase" }, "Numerical Rotation Lab")),
          h(Fps, { countRef: fpsRef })),
        h("p", { className: "text-[13px] leading-[1.45] text-white/55 mt-4" }, "Rings rotate. Numbers stay ", h("span", { className: "text-white" }, "fixed"), " in space. The tick passes under the badge to prove the ring moves, not the label."),
        h("div", { className: "mt-5 space-y-4" },
          h("div", null,
            h("div", { className: "flex justify-between items-center mb-2" },
              h("span", { className: "text-[11px] uppercase tracking-widest text-white/40 mono" }, "Fixed Anchor Angle"),
              h("span", { className: "mono text-[12px] px-2 py-0.5 rounded bg-white/10" }, Math.round(anchor), "°")),
            h("div", { className: "relative" },
              h("input", { type: "range", min: 0, max: 360, value: anchor, onChange: function(ev){ setAnchor(parseFloat(ev.target.value)); }, className: "w-full", "aria-label": "Fixed anchor angle for all rings that share it" }),
              h("div", { className: "flex justify-between mono text-[9px] text-white/25 mt-1" }, h("span", null, "TOP 0°"), h("span", null, "90°"), h("span", null, "180°"), h("span", null, "270°"))),
            h("div", { className: "rs-row", style: { marginTop: 10 } },
              h("button", { className: "rs-btn sm", onClick: function(){ setRings(function(rs){ return rs.map(function(r){ return Object.assign({}, r, { anchor: null }); }); }); } }, "All share this angle"),
              h("button", { className: "rs-btn sm", onClick: function(){ setRings(function(rs){ var s = sorted(rs), m = {}; s.forEach(function(r, i){ m[r.id] = Math.round((anchor + i * 360 / Math.max(1, s.length)) % 360); }); return rs.map(function(r){ return Object.assign({}, r, { anchor: m[r.id] }); }); }); } }, "Fan out"),
              h("span", { className: "mono text-[10px] text-white/30" }, "or drag a number on the canvas"))),
          h("div", { className: "grid grid-cols-2 gap-2" },
            h("button", { onClick: function(){ addRings(1); }, disabled: full, className: "h-9 rounded-full bg-white text-black text-[13px] font-medium hover:bg-white/90 transition" }, "+ Add Ring"),
            h("button", { onClick: randomize, className: pill }, "Randomize"),
            h("button", { onClick: autoLayout, className: pill }, "Auto-layout"),
            h("button", { onClick: function(){ setRings([]); }, className: "h-9 rounded-full glass text-[13px] text-white/60 hover:text-white transition" }, "Clear"),
            h("button", { onClick: function(){ addRings(10); }, disabled: full, className: pill }, "+ Add 10"),
            h("button", { onClick: function(){ setRings(randomStack()); }, className: pill }, "Random stack")),
          h("div", { className: "flex gap-2" },
            h("button", { onClick: function(){ setPaused(function(v){ return !v; }); }, className: "flex-1 h-10 rounded-full text-[13px] font-medium transition flex items-center justify-center gap-2 " + (paused ? "bg-[#FFE600] text-black" : "bg-white/10 hover:bg-white/15") },
              h("span", { className: "w-2 h-2 rounded-full bg-current animate-pulse" }), " ", paused ? "Resume" : "Pause"),
            h("button", { onClick: function(){ setShowAnchor(function(v){ return !v; }); }, className: "h-10 px-3 rounded-full text-[11px] mono border transition " + (showAnchor ? "bg-white text-black border-white" : "glass text-white/60") }, "ANCHOR ", showAnchor ? "ON" : "OFF"),
            h("button", { onClick: function(){ setShowTicks(function(v){ return !v; }); }, className: "h-10 px-3 rounded-full text-[11px] mono border transition " + (showTicks ? "bg-white text-black border-white" : "glass text-white/60") }, "TICKS ", showTicks ? "ON" : "OFF")),
          h("div", { className: "rounded-xl bg-black/40 border border-white/5 p-3 mono text-[11px] leading-relaxed text-white/50" },
            h("span", { className: "text-white/90" }, "How it works:"), " label pos = center + cos(anchor-90°)·R, sin(anchor-90°)·R. Ring rotation does ", h("em", { className: "not-italic text-white/70" }, "not"), " affect label. Pause holds the spinning rings; watches, stopwatches and timers keep real time."))),

      h("div", { className: "glass rounded-[20px] p-5" },
        h("div", { className: "flex items-center justify-between mb-3" }, h("span", { className: "mono text-[11px] tracking-widest text-white/40" }, "COLORS"), h("span", { className: "mono text-[10px] text-white/20" }, palette.length + " IN THIS SET")),
        h("div", { className: "rs-row" },
          h("select", { className: "rs-in", style: { flex: 1 }, value: palName, "aria-label": "Color set", onChange: function(ev){ setPalName(ev.target.value); } }, PALETTE_NAMES.map(function(nm){ return h("option", { key: nm, value: nm }, nm); })),
          h("button", { className: "rs-btn sm", onClick: applyPalette }, "Apply to rings")),
        h("div", { className: "rs-row", style: { marginTop: 10 } }, palette.map(function(c){ return h("span", { key: c, className: "rs-sw", style: { background: c, cursor: "default" }, title: c }); })),
        h("div", { className: "rs-row", style: { marginTop: 10 } },
          h("button", { className: "rs-btn sm", onClick: colorByValue }, "Color by value"),
          h("span", { className: "mono text-[10px] text-white/30", style: { flex: 1, minWidth: 120 } }, "last digit 0 to 9 picks the color, like the code on a resistor"))),

      h("div", { className: "glass rounded-[20px] p-5" },
        h("div", { className: "flex items-center justify-between mb-3" }, h("span", { className: "mono text-[11px] tracking-widest text-white/40" }, "SAVED STACKS"), h("span", { className: "mono text-[10px] text-white/20" }, saved.length + " SAVED")),
        h("div", { className: "rs-row" },
          h("input", { className: "rs-in", style: { flex: 1 }, value: saveName, placeholder: "Name this stack", maxLength: 40, "aria-label": "Name for this stack", onChange: function(ev){ setSaveName(ev.target.value); }, onKeyDown: function(ev){ if (ev.key === "Enter") saveStack(); } }),
          h("button", { className: "rs-btn sm on", onClick: saveStack }, "Save")),
        note ? h("p", { className: "mono text-[11px] text-white/50", style: { margin: "8px 0 0" }, role: "status" }, note) : null,
        h("div", { className: "rs-saved", style: { marginTop: 10 } },
          saved.length === 0 ? h("div", { className: "mono text-[11px] text-white/30", style: { background: "none", border: 0, padding: 0 } }, "Nothing saved yet. A saved stack keeps every ring, its colors, speeds, anchors and time settings.") :
          saved.slice().sort(function(a, b){ return b.at - a.at; }).map(function(s){
            return h("div", { key: s.name },
              h("span", { style: { flex: 1, minWidth: 0, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap", fontSize: 13 }, title: s.name }, s.name),
              h("span", { className: "mono text-[10px] text-white/30" }, (s.rings || []).length + " rings"),
              h("button", { className: "rs-btn sm", onClick: function(){ loadStack(s); } }, "Load"),
              h("button", { className: "rs-btn sm", "aria-label": "Delete saved stack " + s.name, onClick: function(){ deleteStack(s); } }, "✕"));
          })),
        h("p", { className: "mono text-[10px] text-white/30", style: { margin: "10px 0 0" } }, "The stack you are working on is also kept by itself, so a reload does not lose it.")),

      h("div", { className: "glass rounded-[20px] flex-1 flex flex-col min-h-[320px] overflow-hidden" },
        h("div", { className: "px-5 py-3.5 flex items-center justify-between border-b border-white/5" },
          h("span", { className: "mono text-[11px] tracking-widest text-white/40" }, "STACK • ", rings.length, " RINGS"),
          h("span", { className: "mono text-[10px] text-white/20" }, "INNER → OUTER")),
        h("div", { className: "flex-1 overflow-y-auto px-3 py-3 space-y-3 custom-scroll" },
          rings.length === 0 && h("div", { className: "py-16 text-center mono text-[12px] text-white/30" }, "No rings. Add one to begin."),
          h(Pager, { page: listPage, size: LIST, total: list.length, what: "Rings", go: pageSt[1] }),
          list.slice(listPage * LIST, listPage * LIST + LIST).map(function(r){ return h(RingCard, { key: r.id, ring: r, update: update, remove: remove, anchor: anchor, palette: palette, maxRadius: maxRadius }); }),
          list.length > LIST ? h(Pager, { page: listPage, size: LIST, total: list.length, what: "Rings", go: pageSt[1] }) : null))),

    h("main", { className: "rs-main flex-1 min-w-0 p-3 lg:p-6 flex flex-col items-center lg:items-stretch" },
      h("div", { className: "rs-wrap w-full max-w-[860px] mx-auto" },
        h("div", { ref: boxRef, className: "rs-stage relative w-full aspect-square rounded-[28px] lg:rounded-[36px] overflow-hidden border border-white/10 bg-[#111119] shadow-[0_0_0_1px_rgba(255,255,255,0.04),0_20px_80px_rgba(0,0,0,0.6)]" },
          h("canvas", { ref: canvasRef, className: "absolute inset-0 w-full h-full", role: "img", "aria-label": "Ring stack: " + rings.length + " rings turning round a center" }),
          h("div", { className: "absolute inset-0 pointer-events-none" },
            h(Badges, { rings: rings, anchor: anchor, boxRef: boxRef, update: update }),
            h("div", { className: "absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 mt-[52px] pointer-events-none" },
              h("div", { className: "mono text-[10px] tracking-widest text-white/25 text-center" }, "SUM ", h("span", { className: "text-white/70" }, +rings.reduce(function(s, r){ return s + (Number.isFinite(r.value) ? r.value : 0); }, 0).toFixed(3))))),
          h("div", { className: "pointer-events-none absolute inset-0 rounded-[inherit] shadow-[inset_0_0_0_1px_rgba(255,255,255,0.06),inset_0_0_120px_rgba(0,0,0,0.7)]" })),
        h("div", { className: "rs-status mt-4 flex flex-wrap gap-2 items-center justify-between" },
          h("div", { className: "flex items-center gap-2 mono text-[11px] text-white/30" }, h("span", { className: "w-2 h-2 rounded-full bg-white/50" }), " Canvas 800×800 • RequestAnimationFrame • HTML badge overlay keeps labels fixed while canvas ticks rotate underneath"),
          h("div", { className: "mono text-[10px] px-2.5 py-1 rounded-full bg-white/5 border border-white/10 text-white/40" }, "anchor = top + ", Math.round(anchor), "° • ", paused ? "PAUSED" : "ROTATING", kNow < 1 ? " • view " + Math.round(kNow * 100) + "%" : "")),
        h("div", { className: "rs-rest" }, h(Readouts, { rings: rings, anchor: anchor, simRef: simRef }),
        h("div", { className: "mt-6 grid lg:grid-cols-3 gap-3" },
          h("div", { className: "rounded-2xl border border-white/5 bg-white/[0.03] p-4" },
            h("div", { className: "mono text-[10px] text-white/30 tracking-widest mb-1" }, "01 • FIXED"),
            h("div", { className: "text-[13px] text-white/70 leading-snug" }, "Labels are positioned by polar math, not by ring rotation. The anchor angle is shared, and any ring can take its own.")),
          h("div", { className: "rounded-2xl border border-white/5 bg-white/[0.03] p-4" },
            h("div", { className: "mono text-[10px] text-white/30 tracking-widest mb-1" }, "02 • ROTATION"),
            h("div", { className: "text-[13px] text-white/70 leading-snug" }, "Each ring has independent deg/sec. Bright 24° arc + 2 faint ticks show motion passing under badges. A ring set to a time mode is turned by the clock.")),
          h("div", { className: "rounded-2xl border border-white/5 bg-white/[0.03] p-4" },
            h("div", { className: "mono text-[10px] text-white/30 tracking-widest mb-1" }, "03 • STACK"),
            h("div", { className: "text-[13px] text-white/70 leading-snug" }, "Sorted by radius. Auto-layout prevents overlap using thickness + gap. Thickness changes visual weight, not value. A big stack is drawn smaller so it all fits.")))))));
}
Zc.createRoot(document.getElementById("root")).render(h(Gc.default.StrictMode, null, h(RingStack, null)));
