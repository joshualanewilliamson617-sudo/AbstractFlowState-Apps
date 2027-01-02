/* =====================================================================================
   Recording. This part is new: it takes the three times that come back to 0 with each run of a
   ladder and puts them into Rhythm as three lines. Red is the set time, green the play time and
   blue the playback time (Lane's answer, Jan 1, 2027). Everything under it is Analyzer's Rhythm.
   ===================================================================================== */
const RC_PARTS=[
  {key:'set', word:'set', color:'#d81e2c'},
  {key:'play', word:'plays', color:'#16883a'},
  {key:'back', word:'plays back', color:'#1f5fe0'}];
const RC_UNIT=0.1;       /* stand-in: one square is a tenth of a second. The box on the screen changes it. */
const RC_DRAW=4;         /* stand-in: seconds a new reading takes to draw, or less when the next run is shorter */
const RC_KEY='ladderMerge.rhythms.v1';   /* its own save name. Analyzer's own 'uda2-rhythms' is never read or written */
const RC={unit:RC_UNIT,auto:true,raf:0,at3d:0,saveOk:true,grow:new Map()};

const rcSquares=sec=>Math.round(sec/RC.unit+1e-9);
const rcSecs=v=>String(Math.round(v*1000)/1000)+' s';
const rcSteps=l=>l.rec.sec.map(rcSquares);
const rcOpen=l=>!!(l&&l.rec&&!l.rec.stopped&&l.rec.sec.length<l.rec.of);          /* still recording */
const rcLines=g=>RY.lines.filter(l=>l.rec&&l.rec.group===g);
const rcPart=l=>RC_PARTS.findIndex(p=>p.key===l.rec.part);
function rcGroups(){const m=new Map();for(const l of RY.lines)if(l.rec&&!m.has(l.rec.group))m.set(l.rec.group,l);return [...m.entries()]}
function rcShown(){const g=rcGroups().filter(([id])=>rcLines(id).some(l=>l.show));return g.length?g[g.length-1][0]:null}
/* how far a line has been drawn: the last reading is laid down slowly, square by square, by the clock */
function rcCut(l){const g=l&&RC.grow.get(l);if(!g)return Infinity;
  const f=(Date.now()-g.at)/(g.dur*1000);if(f>=1){RC.grow.delete(l);return Infinity}
  return g.from+(g.to-g.from)*Math.max(0,f)}
function rcGrowing(){for(const l of [...RC.grow.keys()])rcCut(l);return RC.grow.size>0}

/* A ladder starts a group. plan holds the times of every run, so the grid can make room for the whole line at once. */
function rcStart(o){
  let id='L'+o.ladder+'-'+Date.now();while(rcLines(id).length)id+='x';
  if(o.front)RY.lines.forEach(l=>{if(l.rec)l.show=false});
  const first=RY.lines.length;
  RC_PARTS.forEach(p=>RY.lines.push({name:'L'+o.ladder+' '+p.word,start:0,mode:'0',steps:[],check:null,show:!!o.front,once:true,color:p.color,
    rec:{group:id,ladder:o.ladder,part:p.key,of:o.plan.length,when:Date.now(),plan:o.plan.reduce((a,r)=>a+r[p.key],0),sec:[]}}));
  if(o.front){
    if((RY.sel>=0||!RY.draft.steps.length)&&!$('#t-rh-edit').contains(document.activeElement))rcSelect(first);
    RC.auto=true;
    const wide=Math.max(...rcLines(id).map(l=>l.rec.plan/RC.unit))+4,opt=[...$('#w3w').options].find(x=>+x.value>=wide);
    $('#w3w').value=opt?opt.value:'10000';$('#w3x0').value=0}
  rhSave();rcPaint();return id}
function rcSelect(i){RY.sel=i;RY.draft={...RY.lines[i],steps:RY.lines[i].steps.slice()};rhFillEditor()}
/* One run has landed at 0: its three times are saved, and each line starts to draw its new piece */
function rcReading(id,r,at,dur){
  for(const l of rcLines(id)){
    const from=l.steps.reduce((a,s)=>a+Math.abs(s),0);
    l.rec.sec.push(r[l.rec.part]);l.steps=rcSteps(l);
    const to=l.steps.reduce((a,s)=>a+Math.abs(s),0);
    if(to>from)RC.grow.set(l,{from,to,at,dur:Math.min(RC_DRAW,dur)});
    if(RY.lines[RY.sel]===l){RY.draft.steps=l.steps.slice();RY.draft.rec=l.rec;$('#rhSteps').value=l.steps.join(', ')}}
  rhSave();
  if(!rcLines(id).some(rcOpen))corrStart();    /* the group is full: now it does its readout */
  rcPaint()}
/* A ladder was stopped or set again. An empty group goes; a part group stays and is marked as stopped. */
function rcEnd(id){
  const mine=rcLines(id);if(!mine.some(rcOpen))return;
  if(mine.some(l=>l.rec.sec.length))mine.forEach(l=>{l.rec.stopped=true});
  else{const sel=RY.lines[RY.sel];RY.lines=RY.lines.filter(l=>!mine.includes(l));RY.sel=sel?RY.lines.indexOf(sel):-1;RY.pair=null;
    if(sel&&RY.sel<0){RY.draft=rcBlank();rhFillEditor()}
    /* the group before it comes back on the grid */
    const last=rcGroups().pop();
    if(last&&!rcShown()){rcLines(last[0]).forEach(l=>{l.show=true});if(RY.sel<0)rcSelect(RY.lines.indexOf(last[1]))}}
  rhSave();corrStart();rcPaint()}
const rcBlank=()=>({name:'',start:0,mode:'0',steps:[],check:null,once:false});

function rcPaint(){
  if(S.tab!=='rhythm')return;
  renderRhythm();if(RC.auto)rhFit();rcWake()}
function rcHave(l){return (l.rec.stopped?'stopped at ':'')+l.rec.sec.length+' of '+l.rec.of}
function rcPanel(){
  const sel=$('#rcGroup'),g=rcGroups(),now=rcShown();
  sel.innerHTML=(now?'':'<option value="">none</option>')+g.slice().reverse().map(([id,l])=>`<option value="${esc(id)}">L${l.rec.ladder}, ${esc(new Date(l.rec.when).toLocaleString([],{month:'short',day:'numeric',hour:'numeric',minute:'2-digit'}))}, ${rcHave(l)}</option>`).join('');
  sel.value=now||'';sel.disabled=!g.length;
  const three=RC_PARTS.map(p=>now&&rcLines(now).find(l=>l.rec.part===p.key)),n=Math.max(0,...three.map(l=>l?l.rec.sec.length:0));
  $('#rcThree').innerHTML=RC_PARTS.map((p,i)=>{const l=three[i],s=l&&l.rec.sec[n-1];return `<div style="--c:${p.color}"><b>${s==null?'-':rcSecs(s)}</b><span>${p.word}${s==null?'':', '+fmtI(rcSquares(s))+' squares'}</span></div>`}).join('');
  $('#rcMore').hidden=!n;
  const cell=(l,i)=>{const s=l&&l.rec.sec[i];return s==null?'-':rcSecs(s)+' <span class="hint">'+fmtI(rcSquares(s))+'</span>'};
  let h='<thead><tr><th>Run</th>'+RC_PARTS.map(p=>`<th style="color:${p.color}">${p.word}</th>`).join('')+'</tr></thead><tbody>';
  for(let i=0;i<n;i++)h+=`<tr><td>${i+1}</td>${three.map(l=>`<td>${cell(l,i)}</td>`).join('')}</tr>`;
  $('#rcTable').innerHTML=h+'</tbody>';
  const zero=three.some(l=>l&&l.rec.sec.some(s=>rcSquares(s)===0));
  msg('#rcMsg',!RC.saveOk?"Not saved: this browser's storage is full or turned off.":zero?'Some times are too short to fill one square. Make the seconds for one square smaller to see them.':'');
  rcStatus()}
function rcStatus(){
  const id=rcShown(),l=id&&rcLines(id)[0],live=window.Compass&&Compass.recording(),mine=live&&live.find(x=>x.group===id);let t;
  if(mine)t=mine.words;
  else if(live&&live.length)t=live[0].words;
  else if(!l)t='Nothing recorded yet. Press Play ladders. Each time a run comes back to 0, its three times are saved here and the lines draw.';
  else if(rcOpen(l))t='L'+l.rec.ladder+': '+rcHave(l)+' recorded.';
  else t='L'+l.rec.ladder+': '+(l.rec.stopped?rcHave(l)+'. The readout below is for those.':'all '+l.rec.of+' recorded. The readout is below.');
  const el=$('#rcNow');if(el.textContent!==t)el.textContent=t}

/* While this part is on screen: keep the words right and draw the lines as they grow */
function rcWake(){if(!RC.raf&&S.tab==='rhythm')RC.raf=requestAnimationFrame(rcTick)}
function rcTick(){
  RC.raf=0;if(S.tab!=='rhythm')return;
  Compass.settle();rcStatus();
  const was=RC.grow.size>0,now=rcGrowing();
  if(was){rh2dDraw();if(RY.view==='3d'&&(!now||Date.now()-RC.at3d>250)){RC.at3d=Date.now();build3D()}}
  if(now||Compass.recording().length)rcWake()}

$('#rcPlay').onclick=()=>{const t=Compass.play();rcPaint();if(t)msg('#rcMsg',t)};
$('#rcReset').onclick=()=>{Compass.reset();rcPaint()};
$('#rcGroup').addEventListener('change',e=>{const id=e.target.value;RY.lines.forEach(l=>{if(l.rec)l.show=l.rec.group===id});
  const i=RY.lines.findIndex(l=>l.rec&&l.rec.group===id);if(i>=0)rcSelect(i);RC.auto=true;rhSave();rcPaint()});
$('#rcUnit').addEventListener('change',e=>{const v=Number(e.target.value.trim().replace(',','.'));
  if(!(v>=0.001&&v<=3600)){e.target.value=RC.unit;msg('#rcMsg','One square must be from 0.001 to 3,600 seconds.');return}
  RC.unit=v;RC.grow.clear();RY.lines.forEach(l=>{if(l.rec)l.steps=rcSteps(l)});
  if(RY.sel>=0)rcSelect(RY.sel);RC.auto=true;rhSave();corrStart();Compass.unitChanged();rcPaint()});

/* ---------- saving ---------- */
function rcState(){return {v:1,unit:RC.unit,lines:RY.lines.map(({name,start,mode,steps,check,show,once,color,rec})=>({name,start,mode,steps,check,show,once:!!once,color,rec}))}}
function rhSave(){try{localStorage.setItem(RC_KEY,JSON.stringify(rcState()));RC.saveOk=true}catch(_){RC.saveOk=false}}
function rcGood(r){return r&&typeof r.group==='string'&&RC_PARTS.some(p=>p.key===r.part)&&Number.isInteger(r.ladder)&&Number.isInteger(r.of)&&r.of>0&&Array.isArray(r.sec)&&r.sec.length<=r.of&&r.sec.every(s=>Number.isFinite(s)&&s>=0)}
function rcLoad(d){
  if(!d||!Array.isArray(d.lines)){try{d=JSON.parse(localStorage.getItem(RC_KEY))}catch(_){d=null}}
  RC.unit=d&&d.unit>=0.001&&d.unit<=3600?Number(d.unit):RC_UNIT;$('#rcUnit').value=RC.unit;
  RY.lines=(d&&Array.isArray(d.lines)?d.lines:[]).filter(l=>l&&Array.isArray(l.steps)&&(!l.rec||rcGood(l.rec))).map(l=>{
    const o={name:String(l.name||''),start:Math.round(+l.start||0),mode:l.mode==='+1'?'+1':'0',steps:l.steps.map(Number).filter(n=>Number.isInteger(n)),
      check:l.check==null||!Number.isFinite(+l.check)?null:Math.round(+l.check),show:l.show!==false,once:!!l.once};
    if(l.rec){const r=l.rec;o.once=true;o.color=RC_PARTS.find(p=>p.key===r.part).color;
      o.rec={group:r.group,ladder:r.ladder,part:r.part,of:r.of,when:+r.when||0,plan:+r.plan||0,sec:r.sec.slice(),stopped:!!r.stopped||r.sec.length<r.of};o.steps=rcSteps(o)}
    return o}).filter(l=>!l.rec||l.rec.sec.length);
}
window.Rhythm={
  unit:()=>RC.unit, state:rcState, startGroup:rcStart, reading:rcReading, endGroup:rcEnd,
  start(d){rcLoad(d);const i=RY.lines.findIndex(l=>l.show);if(i>=0)rcSelect(i);else{RY.sel=-1;RY.draft=rcBlank();rhFillEditor()}corrStart()}};
Shell.watch(part=>{S.tab=part==='rhythm'?'rhythm':'';if(S.tab){Compass.settle();rcPaint()}else if(RC.raf){cancelAnimationFrame(RC.raf);RC.raf=0}});
window.addEventListener('resize',debounce(()=>{if(S.tab!=='rhythm')return;rh2dDraw();if(RC.auto)rhFit();drawCorr();if(RY.view==='3d'){size3D();render3D()}},80));
