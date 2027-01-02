"""Builds cube-center-lines-merged.html: Cube center lines, with Ladder count, its compass and many ladders, the Rhythm part of Analyzer and Ring Stack inside it.

It reads the four untouched apps in ../original/ and never writes to them. Run from anywhere:  python build.py [where to write the page]
Every change to an app's code is listed below and has to match exactly once, or the build stops.
"""
import json, os, re, sys
HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(HERE)

def read(*p):
    with open(os.path.join(*p), encoding='utf-8', newline='') as f: return f.read().replace('\r\n', '\n')
def swap(text, pairs, name):
    for old, new in pairs:
        if text.count(old) != 1: sys.exit('STOP: expected exactly one "%s" in %s, found %d' % (old[:70], name, text.count(old)))
        text = text.replace(old, new)
    return text
def between(text, a, b, name):
    if text.count(a) != 1: sys.exit('STOP: no single "%s" in %s' % (a[:60], name))
    i = text.index(a) + len(a); return text[i:text.index(b, i)]

# ---------- Ladder count ----------
src = read(ROOT, 'original', 'ladder-count.html')
html = '<canvas' + between(src, '<canvas', '<script>', 'Ladder count')
html = re.sub(r'\b(id|for|aria-describedby)="(\w+)"', r'\1="lc-\2"', html)
js = between(src, '<script>', '</script>', 'Ladder count')
js = swap(js, [
    ("const $ = id => document.getElementById(id);", "const $ = id => document.getElementById('lc-' + id);"),
    ("$('controls').hidden = off; $('show').hidden = !off;", "$('controls').hidden = off; $('show').hidden = !off; Shell.chrome(!off);"),
    ("const hot = window.claude?.hot;\nhot?.snapshot?.(() => ({num: $('num').value, dir: $('dir').value}));\n", ""),
    ("if (hot?.ready) hot.ready(start); else start(hot?.data);\n",
     "window.LadderClassic = {start, state: () => ({num: $('num').value, dir: $('dir').value})};\n"
     "// The counting is shared with the compass's ladders, so both always count the same way\n"
     "window.LadderCore = {makeRun, endTime, countAt, timeOf, words, signed, step, stepM, stepE};\n"
     "// Coming back to this part always shows its controls again\n"
     "Shell.watch(part => { if (part === 'ladder-count' && $('controls').hidden){ $('controls').hidden = false; $('show').hidden = true; } });\n"),
], 'Ladder count')

# ---------- Cube center lines ----------
cube = read(ROOT, 'original', 'cube-center-lines.html')
panel = '<div class="work">' + between(cube, '<div class="work">', '<div id="ladderLayer"', 'Cube center lines').rstrip()
panel = swap(panel, [
    ('  </main>\n</div>', '    <output id="ldRead" aria-live="polite"></output>\n    <button id="ldShow" type="button" hidden>Show controls</button>\n  </main>\n' + read(HERE, 'ladders.html') + '</div>'),
], 'Cube center lines page')
# its own title strip, with its own words and buttons. Ring Stack gets a button beside Ladder count, and the
# buttons for the ladders show only while the ladders are open.
strip = '<header class="strip">\n  <h1>Cube center lines</h1>' + between(cube, '<header class="strip">\n  <h1>Cube center lines</h1>', '</header>', 'Cube center lines') + '</header>\n'
strip = swap(strip, [
    ('<header class="strip">', '<header class="strip" id="ldStrip">'),
    ('<div class="tools"><button id="tbToggle"', '<div class="tools"><span class="forLadders"><button id="ldCompass" type="button">Hide compass</button><button id="ldGrid" type="button">Hide grid</button><button id="ldFollow" type="button">Center on 0</button></span><button id="tbToggle"'),
    ('<button id="ladderOpen" type="button">Ladder count</button>', '<button id="ladderOpen" type="button">Ladder count</button><button id="ringOpen" type="button">Ring Stack</button>'),
], 'Cube center lines strip')
i = cube.rindex('<script>') + len('<script>')
cjs = cube[i:cube.index('</script>', i)]
ladder_part = '  // Ladder count: the whole app opens over this one' + between(cjs, '  // Ladder count: the whole app opens over this one', '  // Start: bring back saved nodes', 'Cube center lines')
cjs = swap(cjs, [
    # its own save names. The first time, it starts from what the original app saved, and never writes to that.
    ("var KEY = 'cube-center-lines.nodes.v1';", "var KEY = 'cubeMerged.nodes.v1';"),
    ("var BARKEY = 'cube-center-lines.toolbar.v1';", "var BARKEY = 'cubeMerged.toolbar.v1';"),
    ("JSON.parse(localStorage.getItem(KEY) || 'null')", "JSON.parse(localStorage.getItem(KEY) || localStorage.getItem('cube-center-lines.nodes.v1') || 'null')"),
    ("barSaved = localStorage.getItem(BARKEY);", "barSaved = localStorage.getItem(BARKEY) || localStorage.getItem('cube-center-lines.toolbar.v1');"),
    # its copy of Ladder count gives way to the merged one
    (ladder_part, ''),
    # starting and hot updates are done once for the whole page
    ("  var hot = window.claude && window.claude.hot;\n", ""),
    ("  if (hot && hot.snapshot) hot.snapshot(function(){ return exportState(); });\n", ""),
    ("  if (hot && hot.ready) hot.ready(start); else start((hot && hot.data) || {});\n", ""),
    # with the ladders open, the grid can be zoomed out as far as a 300 digit ladder reaches
    ("    var nz = Math.max(1e-7, Math.min(400, zoom * factor));", "    LD.follow = false;\n    var nz = Math.max(LD.on ? 1e-305 : 1e-7, Math.min(400, zoom * factor));"),
    ("  function goTo(nd){\n", "  function goTo(nd){\n    LD.follow = false;\n"),
    ("      var end = project(v, k);\n      var d = [end[0]-c0[0], end[1]-c0[1]];", "      var tv = turned(v), d = [tv[0]*k, -tv[1]*k];"),
    ("      if (len < 1e-12) return;", "      if (len < 1e-9 * k) return;"),
    ("    for (var a = 0; a < 2; a++){\n      if (Math.abs(d[a]) < 1e-12){", "    var tiny = 1e-9 * Math.max(Math.abs(d[0]), Math.abs(d[1]));\n    for (var a = 0; a < 2; a++){\n      if (Math.abs(d[a]) <= tiny){"),
    ("    while (s * pxPerCount < minPx || s < floor){ s *= (i % 2 === 0 ? 2 : 5); i++; if (i > 80) break; }", "    while (s * pxPerCount < minPx || s < floor){ s *= (i % 2 === 0 ? 2 : 5); i++; if (i > 700) break; }"),
    ("    while (s * pxPerCount < minPx || s < start){ s *= (i % 2 === 0 ? 2 : 5); i++; if (i > 80) break; }", "    while (s * pxPerCount < minPx || s < start){ s *= (i % 2 === 0 ? 2 : 5); i++; if (i > 700) break; }"),
    ("count.toLocaleString('en-US')]", "notches(count)]"),
    ("(dc/70).toLocaleString('en-US')", "notches(dc/70)"),
    # the grid can be hidden, and nothing is drawn while another part is on screen
    ("  function draw(){\n", "  function draw(){\n    if (!LD.shown) return;\n"),
    ("    if (ppcMax > 1e-12){", "    var gridOff = LD.on && !LD.grid;\n    if (gridOff){ arms = []; major = []; minor = []; tiny = []; labels = []; dashes = []; dashLabels = []; }\n    if (ppcMax > 0 && !gridOff){"),
    ("      if (dl < 1e-9) return;\n", "      if (dl < 1e-9 || (LD.on && LD.compass) || gridOff) return;   // the compass carries the same four names\n"),
    ("      ctx.fillText(name, c0[0] + dx/dl*r, c0[1] + dy/dl*r);\n    });\n  }\n", "      ctx.fillText(name, c0[0] + dx/dl*r, c0[1] + dy/dl*r);\n    });\n    drawLadders();\n  }\n"),
    # the compass pointer can be dragged
    ("  canvas.addEventListener('pointerdown', function(e){\n", "  canvas.addEventListener('pointerdown', function(e){\n    if (dialDown(e)) return;\n"),
    ("  canvas.addEventListener('pointermove', function(e){\n", "  canvas.addEventListener('pointermove', function(e){\n    if (dialMove(e)) return;\n"),
    ("  function stop(e){\n", "  function stop(e){\n    if (dialUp(e)) return;\n"),
    ("  // ----- Playing the motion -----\n", read(HERE, 'ladders.js') + "  // ----- Playing the motion -----\n"),
], 'Cube center lines')
# the first draw happens before the ladders part is set up, so that part has to stand first
cjs = swap(cjs, [("  // Start: bring back saved nodes, then draw\n", "  // Start: bring back saved nodes, then draw. The page's own start code calls this.\n")], 'Cube center lines')

# ---------- Ring Stack: whole, in its own frame. One added line holds its picture still while it is not on screen, and it has
# its own save names: the first time it starts from what the original Ring Stack saved, and never writes to that ----------
ring = read(ROOT, 'original', 'ring-stack-numerical-rotator.html')
gate = ("<script>(function(){var raf=window.requestAnimationFrame.bind(window),held=[],on=true;"
        "window.requestAnimationFrame=function(f){if(on)return raf(f);held.push(f);return 0;};"
        "window.__ringRun=function(v){on=v;if(v){var h=held;held=[];h.forEach(function(f){raf(f);});}};})();</script>")
ring = swap(ring, [
    ('<head>\n', '<head>\n' + gate + '\n'),
    ('var KEY_NOW = "ringStack.current.v1", KEY_SAVED = "ringStack.saved.v1";', 'var KEY_NOW = "cubeMerged.ringStack.current.v1", KEY_SAVED = "cubeMerged.ringStack.saved.v1";'),
    ("var v = JSON.parse(localStorage.getItem(key));", "var s = localStorage.getItem(key), v = JSON.parse(s === null ? localStorage.getItem(key.replace('cubeMerged.', '')) : s);"),
    # Lane, Jan 2, 2027: while a timer or a countdown runs down, the number button goes once round its ring, at one steady
    # speed set by the clock. It starts at the anchor and is back there when the time is up. Spin, Watch and Stopwatch are as before.
    ('  var now = Date.now();\n  function drag(r, ev){',
     '  var now = Date.now();\n  function travel(r){ if (r.mode !== "timer" && r.mode !== "countdown") return 0; var t = timeOf(r, now); return t ? ((1 - t.frac) * 360) % 360 : 0; }\n  function drag(r, ev){'),
    ('p.update(r.id, { anchor: Math.round((a + 360) % 360) });', 'p.update(r.id, { anchor: Math.round(((a - travel(r)) % 360 + 360) % 360) % 360 });'),
    ('var a = ((r.anchor === null ? p.anchor : r.anchor) - 90) * Math.PI / 180, x = 400 + Math.cos(a) * r.radius * k',
     'var a = ((r.anchor === null ? p.anchor : r.anchor) + travel(r) - 90) * Math.PI / 180, x = 400 + Math.cos(a) * r.radius * k'),
    ('style: { left: x / 800 * 100 + "%", top: y / 800 * 100 + "%" } },', 'style: { left: x / 800 * 100 + "%", top: y / 800 * 100 + "%", transition: travel(r) ? "left .2s linear, top .2s linear" : "none" } },'),
], 'Ring Stack')
ring_json = json.dumps(ring, ensure_ascii=False).replace('</', '<\\/').replace('<!--', '\\u003c!--').replace('<script', '\\u003cscript')

# ---------- Rhythm: the Rhythm tab of Analyzer, with the recording part on top ----------
an = read(ROOT, 'original', 'Analyzer.html')
rh = between(an, '<div class="stack" data-panel="rhythm" hidden>', '  <!-- PYTHON -->', 'Analyzer').rstrip()
rh = rh[:rh.rindex('</div>')]
def section(text, sid):
    i = text.index('<section class="panel" id="%s">' % sid); return text[i:text.index('</section>', i) + len('</section>')]
rh = swap(rh, [
    # two things that belong to Analyzer's other tabs
    ('<button class="btn small" type="button" id="rhToTable">Send landings to Table</button>', ''),
    ('      <details class="py"><summary>Python for rhythms</summary><pre class="term" id="pyR"></pre></details>\n', ''),
    # no example line and no example check number: the lines here come from the ladders
    ('id="rhSteps" value="3, 5, -2"', 'id="rhSteps" value=""'),
    ('id="rhCheck" step="1" value="26"', 'id="rhCheck" step="1" placeholder="none"'),
    ('<div class="field wide"><label class="label" for="rhSteps">Steps (repeat in order)</label>',
     '<div class="field"><label class="label" for="rhEnd">After the last step</label><select id="rhEnd"><option value="repeat">repeat in order</option><option value="once">stop</option></select></div>\n'
     '        <div class="field wide"><label class="label" for="rhSteps">Steps</label>'),
    ('>Fit to check</button>', '>Fit</button>'),
], 'Rhythm page')
lines_land = '<div class="cols2">\n      ' + section(rh, 't-rh-lines') + '\n      ' + section(rh, 't-rh-land') + '\n    </div>'
rhythm_html = '<div class="wrap">\n' + read(HERE, 'rhythm.html') + '\n    '.join([''] + [section(rh, 't-rh-grid'), section(rh, 't-rh-read'), lines_land, section(rh, 't-rh-edit')]) + '\n</div>'

ajs = '/* ================= rhythm math ================= */' + between(an, '/* ================= rhythm math ================= */', 'function initRhythm(){', 'Analyzer')
cut = between(ajs, "$('#rhToTable').onclick=", '/* ---------- readout ---------- */', 'Rhythm')
ajs = swap(ajs, [("$('#rhToTable').onclick=" + cut, '')], 'Rhythm')
cut = between(ajs, '/* ---------- python + render ---------- */', 'function renderRhythm(){', 'Rhythm')
ajs = swap(ajs, [
    (cut, '\n'), ("$('#pyR').innerHTML=pyRhythm();", 'rcPanel();'),
    ("rhSave();rh2dDraw();schedule3D();rhLegend();renderAllShared();return}", "rhSave();rh2dDraw();schedule3D();rhLegend();renderAllShared();renderLineCards();rcPanel();return}"),
    # a recorded line stops after its last number instead of repeating
    ("const M={steps,L,v0,p,a,b,S,A,B,minP,maxP};", "const M={steps,L,v0,p,a,b,S,A,B,minP,maxP,once:!!line.once};"),
    ("  else if(S===0){M.finite=", "  else if(M.once){M.finite=new Set(p.map(x=>v0+x))}\n  else if(S===0){M.finite="),
    ("  let best=-1;\n", "  if(M.once) return M.p.indexOf(T-M.v0);\n  let best=-1;\n"),
    ("  let mLo,mHi;const d=T-M.v0;\n", "  if(M.once){for(let k=1;k<=M.L;k++){const u=M.v0+M.p[k-1],v=M.v0+M.p[k];if((u<T&&T<v)||(v<T&&T<u)) return k}return -1}\n  let mLo,mHi;const d=T-M.v0;\n"),
    ("out.proof={type:'loop',", "out.proof={type:M.once?'once':'loop',"),
    ("mEnd=Math.floor(x1/M.A)+1;\n  for(let m=mStart;m<=mEnd;m++)for(let k=0;k<M.L;k++){const n=m*M.L+k,l=RM.at(M,n);",
     "mEnd=M.once?1:Math.floor(x1/M.A)+1;\n  for(let m=mStart;m<=mEnd;m++)for(let k=0;k<M.L;k++){const n=m*M.L+k;if(M.once&&n>M.L)return out;const l=RM.at(M,n);"),
    # red, green and blue are kept for the recorded lines
    ("const RY={lines:[],sel:-1,draft:{name:'Steady climb',start:0,mode:'0',steps:[3,5,-2],check:26},", "const RY={lines:[],sel:-1,draft:{name:'',start:0,mode:'0',steps:[],check:null,once:false},"),
    ("const PAL=['#111111','#d2452f','#2f6fd2','#1a9a5b','#a54fd6',", "const PAL=['#111111','#a54fd6',"),
    ("const lineColor=i=>i<PAL.length?", "const lineColor=i=>RY.lines[i]&&RY.lines[i].color?RY.lines[i].color:i<PAL.length?"),
    ("const fmtStep=s=>(s>0?'+':'−')+", "const fmtStep=s=>(s>0?'+':s<0?'−':'')+"),
    ("const k=l.start+'|'+l.mode+'|'+l.steps.join(',');", "const k=l.start+'|'+l.mode+'|'+(l.once?'once|':'')+l.steps.join(',');"),
    # a line can have no check number
    ("function getV(M,T){const k=M.v0+'|'+M.steps.join(',')+'|'+T;", "const NO_CHECK={T:null,kind:'none',hit:-1,pass:-1,end:-1,proof:{type:'none'}};\nfunction getV(M,T){if(T==null)return NO_CHECK;const k=M.v0+'|'+(M.once?'once|':'')+M.steps.join(',')+'|'+T;"),
    ("d.check=Number.isFinite(c)?Math.round(c):0;d.steps=parseSteps($('#rhSteps').value)}", "d.check=Number.isFinite(c)?Math.round(c):null;if(d.rec)return;d.once=$('#rhEnd').value==='once';d.steps=parseSteps($('#rhSteps').value)}"),
    ("$('#rhCheck').value=d.check;$('#rhSteps').value=d.steps.join(', ')}", "$('#rhCheck').value=d.check==null?'':d.check;$('#rhSteps').value=d.steps.join(', ');$('#rhEnd').value=d.once?'once':'repeat';['#rhStart','#rhMode','#rhSteps','#rhEnd'].forEach(id=>{$(id).disabled=!!d.rec})}"),
    ("['#rhName','#rhStart','#rhMode','#rhSteps'].forEach(", "['#rhName','#rhStart','#rhMode','#rhSteps','#rhEnd'].forEach("),
    # its own save, in rhythm.js
    (between(ajs, "if(VC.size>5000)VC.clear();VC.set(k,v)}return v}\n", "const lineName=", 'Rhythm'), ''),
    ("M:getM(src),check:src.check,active:i===RY.sel})});", "M:getM(src),check:src.check,active:i===RY.sel,rec:l.rec,cut:rcCut(l)})});"),
    ("check:RY.draft.check,active:true,draft:true})}", "check:RY.draft.check,active:true,draft:true,cut:Infinity})}"),
    # words for a line that stops
    ("  return `Each pass of the rhythm moves", "  if(M.once) return `The ${M.L===1?'step adds':M.L+' steps add'} up to <b>${fmtSigned(M.S)}</b>. The line is <b>${fmtI(M.A)}</b> squares long and ${dir}.`;\n  return `Each pass of the rhythm moves"),
    ("  if(M.finite){const v=[...M.finite].sort((a,b)=>a-b);return `loops", "  if(M.once){const v=[...M.finite];return `${v.length} number${v.length>1?'s':''}: ${v.slice(0,40).map(fmtI).join(', ')}${v.length>40?' …':''}`}\n  if(M.finite){const v=[...M.finite].sort((a,b)=>a-b);return `loops"),
    ("  if(pr.type==='loop'){why=", "  if(pr.type==='none'){h='No check number set. Type one to see whether this line lands on it.'}\n  else if(pr.type==='once'){why=pr.values.includes(T)?'':' The line stops, so those are all the numbers it lands on.';\n    math=`The steps are ${M.steps.slice(0,60).map(fmtStep).join(' ')}${M.L>60?' …':''}. Adding them one at a time from ${fmtI(M.v0)} gives every number it lands on.`}\n  else if(pr.type==='loop'){why="),
    ("<span class=\"hint\">then repeat</span>`:", "<span class=\"hint\">${d.rec?'recorded from ladder L'+d.rec.ladder+', so only its name and check number can be changed':d.once?'then it stops':'then repeat'}</span>`:d.rec?'<span class=\"hint\">Waiting for the first reading.</span>':"),
    ("$('#rhVerdict').textContent='Add at least one step to draw a rhythm.'", "$('#rhVerdict').textContent=d.rec?'Nothing has come back to 0 yet.':'Add at least one step to draw a rhythm.'"),
    ("RY.lines.push({...RY.draft,steps:RY.draft.steps.slice(),show:true});", "RY.lines.push({...RY.draft,steps:RY.draft.steps.filter(s=>s!==0),show:true,rec:undefined,color:undefined});RY.draft={...RY.lines[RY.lines.length-1],steps:RY.lines[RY.lines.length-1].steps.slice()};"),
    ("rhSave();corrStart();renderRhythm();msg('#rhMsg',`Saved as line", "rhFillEditor();rhSave();corrStart();renderRhythm();msg('#rhMsg',`Saved as line"),
    ("RY.draft={name:'',start:0,mode:'0',steps:[],check:RY.draft.check};", "RY.draft=rcBlank();"),
    ("document.body.classList.toggle('math-on',e.target.checked);$('#mathToggle').checked=e.target.checked;S.flags.math=e.target.checked});\n$('#mathToggle').addEventListener('change',e=>{$('#mathToggle2').checked=e.target.checked});", "$('#partRhythm').classList.toggle('math-on',e.target.checked)});"),
    ("No saved lines yet. Build a rhythm above and tap \"Save line\". Each", "No saved lines yet. Play a ladder, or type a rhythm below and tap \"Save line\". Each"),
    ("· check ${fmtI(l.check)} <span class=\"pill ${k} sm\">${k==='hit'?'hit':k==='never'?'never':'passes'}</span></div></div>", "${l.rec?'· '+rcHave(l)+' ':''}${l.check==null?'':`· check ${fmtI(l.check)} <span class=\"pill ${k} sm\">${k==='hit'?'hit':k==='never'?'never':'passes'}</span>`}</div></div>"),
    ("$('#t-rh-edit').scrollIntoView({block:'start',behavior:'smooth'})}});", "if(act==='edit')$('#t-rh-edit').scrollIntoView({block:'start',behavior:'smooth'})}});"),
    # the grid: three recorded lines that run over the same squares share them, and a line can be part drawn
    ("  for(const ln of L) draw2dLine(x,ln,{x0,x1,yTop,yBot,cell,SX,SY});", "  for(const ln of L) (ln.rec?drawRecLine:draw2dLine)(x,ln,{x0,x1,yTop,yBot,cell,SX,SY,L});"),
    ("function draw2dLine(x,ln,V){\n", read(HERE, 'rhythm-draw.js') + "function draw2dLine(x,ln,V){\n"),
    ("  for(const ln of L){const v=getV(ln.M,ln.check);const e=", "  for(const ln of L){if(ln.M.once)xe=Math.max(xe,ln.M.A+2,ln.rec&&rcOpen(RY.lines[ln.i])?Math.ceil(ln.rec.plan/RC.unit)+2:0);const v=getV(ln.M,ln.check);const e="),
    ("  for(const ln of L){const M=ln.M,mE=Math.ceil(xe/M.A)+1,", "  for(const ln of L){const M=ln.M;if(M.once){ymin=Math.min(ymin,...M.b);ymax=Math.max(ymax,...M.b,ln.rec&&rcOpen(RY.lines[ln.i])?ln.rec.of:0);continue}const mE=Math.ceil(xe/M.A)+1,"),
    ("const a=activeLine();if(!a)return;const v=getV(a.M,a.check),e=v.kind==='hit'?v.at:v.kind==='pass-then-hit'?v.hitAt:v.kind==='pass'?v.at:null;\n  S.flags.rhJump=true;tourCheck();if(!e){msg('#rhMsg','This line never reaches the check number, so there is nothing to jump to.');return}",
     "const a=activeLine();if(!a)return;const v=getV(a.M,a.check),e=v.kind==='hit'?v.at:v.kind==='pass-then-hit'?v.hitAt:v.kind==='pass'?v.at:null;\n  if(!e){$('#rhHover').textContent=v.kind==='none'?'This line has no check number. Type one under Rhythm, at the bottom.':'This line never reaches the check number, so there is nothing to jump to.';return}RC.auto=false;"),
    ("$('#rhZoomIn').onclick=()=>rhZoomAt(", "$('#rhZoomIn').onclick=()=>{RC.auto=false;rhZoomAt("),
    (",1.6);\n", ",1.6)};\n"),
    ("$('#rhZoomOut').onclick=()=>rhZoomAt(", "$('#rhZoomOut').onclick=()=>{RC.auto=false;rhZoomAt("),
    (",1/1.6);\n", ",1/1.6)};\n"),
    ("$('#rhFit').onclick=rhFit;", "$('#rhFit').onclick=()=>{RC.auto=true;rhFit()};"),
    ("$('#rhHome').onclick=()=>{RY.v=", "$('#rhHome').onclick=()=>{RC.auto=false;RY.v="),
    ("moved+=Math.abs(dx)+Math.abs(dy);RY.v.x0-=", "moved+=Math.abs(dx)+Math.abs(dy);RC.auto=false;RY.v.x0-="),
    ("moved+=10;rhZoomAt(", "moved+=10;RC.auto=false;rhZoomAt("),
    ("e.preventDefault();const p=pos(e);rhZoomAt(", "e.preventDefault();RC.auto=false;const p=pos(e);rhZoomAt("),
    # landings
    ("const v=getV(a.M,a.check);if(RY.listEnd!=null)return RY.listEnd;", "const v=getV(a.M,a.check);if(a.M.once)return RY.listEnd!=null?Math.min(RY.listEnd,a.M.L):a.M.L;if(RY.listEnd!=null)return RY.listEnd;"),
    ("${fmtI(total)} landings · ${v.end>=0", "${a.rec?esc(a.name)+': ':''}${fmtI(total)} landings${a.M.once?'':' · '}${a.M.once?'':v.end>=0"),
    ("isHit?'✓ hit':isPass?", "T==null?'—':isHit?'✓ hit':isPass?"),
    # the readout waits until the group is full
    ("p=verdictParts(M,l.check),cnt=CORR.countLine[i];\n", "p=verdictParts(M,l.check),cnt=CORR.countLine[i];\n    if(l.rec&&!l.show&&l.rec.group!==rcShown())continue;\n    if(rcOpen(l)){out.push(`<div class=\"rh-card\"><div class=\"row\" style=\"gap:8px\"><span class=\"swatch\" style=\"background:${lineColor(i)}\"></span><b>Line ${i+1} · ${esc(lineName(l,i))}</b></div><p>${rcHave(l)} recorded. The readout comes when all ${l.rec.of} are in.</p></div>`);continue}\n"),
    ("      <p>${p.html}</p><p class=\"hint\">${lineSummary(M)}", "      ${l.rec?`<p>${rcHave(l)}${l.rec.stopped?'':' recorded'}, <b>${new Set(l.steps).size}</b> different: ${l.rec.sec.slice(0,40).map(rcSecs).join(', ')}${l.rec.sec.length>40?' …':''}.</p>`:''}${l.check==null&&l.rec?'':`<p>${p.html}</p>`}<p class=\"hint\">${lineSummary(M)}"),
    ("start ${fmtI(l.start)} (${l.mode}) · ${l.steps.map(fmtStep).join(' ')}", "start ${fmtI(l.start)} (${l.mode}) · ${l.steps.slice(0,60).map(fmtStep).join(' ')}"),
    ("`<b>Proven:</b> they can never land on the same number at any size. Their remainder patterns can't line up.`", "(A.once||B.once?'They have no number in common anywhere.':`<b>Proven:</b> they can never land on the same number at any size. Their remainder patterns can't line up.`)"),
    (".filter(o=>o.l.show&&o.l.steps.length)", ".filter(o=>o.l.show&&o.l.steps.length&&!rcOpen(o.l))"),
    # 3D: a part drawn line is part built
    ("sq+=Math.min(l.x,x1)-Math.max(l.x-s+1,x0)+1}", "sq+=Math.max(0,Math.min(l.x,x1,ln.cut)-Math.max(l.x-s+1,x0)+1)}"),
    ("c<=Math.min(l.x,x1);c++)", "c<=Math.min(l.x,x1,ln.cut);c++)"),
    ("if(l.x<x0||l.x>x1)continue;", "if(l.x<x0||l.x>x1||l.x>ln.cut)continue;"),
    ("s.onerror=()=>rej(new Error('load'))", "s.onerror=()=>{s.remove();rej(new Error('load'))}"),
], 'Rhythm')
helpers = ''.join(line + '\n' for line in an.split('\n') if line.startswith(('const $=s=>', 'const esc=', 'function readTokens()', 'let TK=', 'function msg(', 'function fa(')))
helpers += 'function fmt(n){' + between(an, 'function fmt(n){', 'const fmtP=', 'Analyzer')
if helpers.count('\n') < 8: sys.exit('STOP: a helper of Analyzer is missing')
helpers = swap(helpers, [("getComputedStyle(document.documentElement)", "getComputedStyle($('#partRhythm'))")], 'Rhythm helpers')
debounce = [line for line in an.split('\n') if re.match(r'(const debounce|function debounce)', line)]
if len(debounce) != 1: sys.exit('STOP: debounce of Analyzer')
rhythm_js = ("(function(){\n/* From Analyzer: small helpers */\n" + helpers + debounce[0] + "\nconst S={tab:'',flags:{}};\nfunction tourCheck(){}\n\n" + ajs.rstrip()
             + "\n\n" + read(HERE, 'rhythm.js').rstrip() + "\n})();")

# Analyzer's own light colors and styles, kept to its own part
css = between(an, '<style>\n/* Layout:', '</style>', 'Analyzer')
light = between(css, ':root{\n', '\n}', 'Analyzer styles')
keep = css[css.index('h1,h2,h3{'):css.index('/* tour */')]
for a, b in [('.tabs{position', '.panel{'), ('.filter{', '.cols2{'), ('/* sheet */', '/* results */')]: keep = keep[:keep.index(a)] + keep[keep.index(b):]
keep = re.sub(r'/\*.*?\*/', '', keep, flags=re.S)
def prefix(block):
    out, i = [], 0
    while True:
        j = block.find('{', i)
        if j < 0: return ''.join(out)
        depth, k = 1, j + 1
        while depth: depth += {'{': 1, '}': -1}.get(block[k], 0); k += 1
        sel, body = block[i:j].strip(), block[j + 1:k - 1]
        if sel.startswith('@'): out.append(sel + '{\n' + prefix(body) + '}\n')
        else: out.append(','.join('#partRhythm' + ('.math-on .math' if s.strip() == 'body.math-on .math' else ' ' + s.strip()) for s in sel.split(',')) + '{' + body + '}\n')
        i = k
rhythm_css = '/* ---- Rhythm: Analyzer\'s own light colors and styles, kept to its own part ---- */\n#partRhythm{\n' + light + '\n}\n' + prefix(keep) + read(HERE, 'rhythm.css').rstrip()

page = read(HERE, 'shell.html')
for mark, text in [('__CSS__', read(HERE, 'style.css').rstrip() + '\n\n' + rhythm_css), ('__RHYTHM_HTML__', rhythm_html), ('__RHYTHM_JS__', rhythm_js), ('__CLASSIC_HTML__', html.rstrip()), ('__CUBE_HTML__', strip + panel),
                   ('__CLASSIC_JS__', js.strip()), ('__CUBE_JS__', cjs.strip()), ('__RING_PAGE__', ring_json)]:
    page = swap(page, [(mark, text)], 'shell.html')
out = sys.argv[1] if len(sys.argv) > 1 else os.path.join(ROOT, 'cube-center-lines-merged.html')
with open(out, 'w', encoding='utf-8', newline='\n') as f: f.write(page)
print('built', out, len(page.encode('utf-8')), 'bytes')
