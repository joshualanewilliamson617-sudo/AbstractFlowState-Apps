/* =====================================================================================
   Recording. This part is new: it takes the three times that come back to 0 with each run of a
   ladder and puts them into Rhythm as three lines. Red is the set time, green the play time and
   blue the playback time (Lane's answer, Jan 1, 2027). Everything under it is Analyzer's Rhythm.
   ===================================================================================== */
const RC_PARTS=[
  {key:'set', word:'set', color:'#d81e2c'},
  {key:'play', word:'plays', color:'#16883a'},
  {key:'back', word:'plays back', color:'#1f5fe0'}];
/* The filing system (Lane, Jan 2, 2027). A run to file records three readouts for every step: the time to the
   absolute number, the time back to absolute 0, and the length. Each readout is its own file and its own line.
   Lane picks which readout is red, green or blue. The steps go up, down, up, down, up: five to a path. */
const FILE_PARTS=[
  {key:'out', word:'time to the number', unit:'seconds'},
  {key:'home', word:'time back to 0', unit:'seconds'},
  {key:'len', word:'length', unit:'counts'}];
const TINTS=[['red','#d81e2c'],['green','#16883a'],['blue','#1f5fe0']];
const UPDOWN=[1,-1,1,-1,1];
const MOST_SQ=10000;     /* the longest one step of a length line is drawn, in squares */
const rcPartsOf=r=>r&&r.file?FILE_PARTS:RC_PARTS;
const RC_UNIT=0.1;       /* stand-in: one square is a tenth of a second. The box on the screen changes it. */
const RC_DRAW=4;         /* stand-in: seconds a new reading takes to draw, or less when the next run is shorter */
const RC_KEY='ladderMerge.rhythms.v1';   /* its own save name. Analyzer's own 'uda2-rhythms' is never read or written */
const RC={unit:RC_UNIT,lenUnit:1,tint:{out:'red',home:'blue',len:'green'},auto:true,raf:0,at3d:0,saveOk:true,grow:new Map()};

const rcSquares=sec=>Math.round(sec/RC.unit+1e-9);
const rcSecs=v=>String(Math.round(v*1000)/1000)+' s';
const rcSq=(l,v)=>l.rec.part==='len'?Math.min(MOST_SQ,Math.round(v/RC.lenUnit)):rcSquares(v);
const rcSteps=l=>l.rec.file?l.rec.sec.map((v,i)=>UPDOWN[i%5]*Math.max(1,rcSq(l,v))):l.rec.sec.map(rcSquares);
const rcTint=k=>TINTS.find(t=>t[0]===RC.tint[k])[1];
const rcCount=d=>d.length>15?d.length+' digit number':fmtI(Number(d));
const rcSay=(l,v)=>l.rec.part==='len'?rcCount(l.rec.digits)+' counts':rcSecs(v);
const rcOpen=l=>!!(l&&l.rec&&!l.rec.stopped&&l.rec.sec.length<l.rec.of);          /* still recording */
const rcLines=g=>RY.lines.filter(l=>l.rec&&l.rec.group===g);
const rcPart=l=>rcPartsOf(l.rec).findIndex(p=>p.key===l.rec.part);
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
  const F=o.file,sum=k=>o.plan.reduce((a,r)=>a+r[k],0);
  const plan=k=>!F?sum(k):k==='out'?sum('play'):k==='home'?sum('back'):o.plan.length*Math.max(1,Math.min(MOST_SQ,Math.round(F.len/RC.lenUnit)))*RC.unit;
  rcPartsOf(F&&{file:true}).forEach(p=>RY.lines.push({name:'L'+o.ladder+' '+p.word,start:0,mode:'0',steps:[],check:null,show:!!o.front,once:true,color:F?rcTint(p.key):p.color,
    rec:Object.assign({group:id,ladder:o.ladder,part:p.key,of:o.plan.length,when:Date.now(),plan:plan(p.key),sec:[]},F?{file:true,minutes:F.minutes,digits:F.digits,dirs:[]}:{})}));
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
    l.rec.sec.push(r[l.rec.part]);if(l.rec.file)l.rec.dirs.push(r.dir);l.steps=rcSteps(l);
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
  sel.innerHTML=(now?'':'<option value="">none</option>')+g.slice().reverse().map(([id,l])=>`<option value="${esc(id)}">L${l.rec.ladder}, ${esc(rcWhen(l))}, ${rcHave(l)}${l.rec.file?', run to file':''}</option>`).join('');
  sel.value=now||'';sel.disabled=!g.length;
  const P=rcPartsOf(now&&rcLines(now)[0].rec),file=P===FILE_PARTS;
  const three=P.map(p=>now&&rcLines(now).find(l=>l.rec.part===p.key)),n=Math.max(0,...three.map(l=>l?l.rec.sec.length:0));
  $('#rcThree').innerHTML=P.map((p,i)=>{const l=three[i],s=l&&l.rec.sec[n-1];return `<div style="--c:${l?l.color:p.color}"><b>${s==null?'-':rcSay(l,s)}</b><span>${p.word}${s==null?'':', '+fmtI(rcSq(l,s))+' squares'}</span></div>`}).join('');
  $('#rcMore').hidden=!n;
  const cell=(l,i)=>{const s=l&&l.rec.sec[i];return s==null?'-':rcSay(l,s)+' <span class="hint">'+fmtI(rcSq(l,s))+'</span>'};
  let h='<thead><tr><th>'+(file?'Step</th><th>Way':'Run')+'</th>'+P.map((p,i)=>`<th style="color:${three[i]?three[i].color:p.color}">${p.word}</th>`).join('')+'</tr></thead><tbody>';
  for(let i=0;i<n;i++)h+=`<tr><td>${i+1}</td>${file?'<td>'+(UPDOWN[i%5]>0?'up':'down')+'</td>':''}${three.map(l=>`<td>${cell(l,i)}</td>`).join('')}</tr>`;
  $('#rcTable').innerHTML=h+'</tbody>';
  const zero=three.some(l=>l&&l.rec.sec.some(s=>rcSq(l,s)===0));
  msg('#rcMsg',!RC.saveOk?"Not saved: this browser's storage is full or turned off.":zero?(file?'Some numbers are too small to fill one square, so they are drawn as one square.':'Some times are too short to fill one square. Make the seconds for one square smaller to see them.'):'');
  fsPaint();rcStatus()}
const rcWhen=l=>new Date(l.rec.when).toLocaleString([],{month:'short',day:'numeric',hour:'numeric',minute:'2-digit'});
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

/* ---------- the filing system: every run to file, with a file for each of its three readouts ---------- */
function fsMinutes(){const v=Number($('#fsMin').value.trim().replace(',','.'));return v>=0.1&&v<=120?v:0}
function fsGroups(){return rcGroups().filter(([,l])=>l.rec.file).reverse()}
function fsWord(l){return FILE_PARTS.find(p=>p.key===l.rec.part).word}
function fsName(l){return 'L'+l.rec.ladder+' '+fsWord(l)+', '+rcWhen(l)}
/* The paths the app made in the cube grid: one turn and tilt for every step, picked at random, five steps to a path */
function fsPaths(){return rcGroups().filter(([,l])=>l.rec.file&&(l.show||rcOpen(l))).map(([id,l])=>({group:id,dirs:l.rec.dirs,len:Number(l.rec.digits),live:rcOpen(l)}))}
function fsCsv(l){
  const r=l.rec,p=FILE_PARTS.find(x=>x.key===r.part),q=v=>'"'+String(v).replace(/"/g,'""')+'"';
  const rows=[['file',fsName(l)],['ladder','L'+r.ladder],['started',new Date(r.when).toISOString()],['run to file, minutes',r.minutes],['readout',p.word],['unit',p.unit],
    ['length of the ladder, counts',r.digits],['steps recorded',r.sec.length+' of '+r.of+(r.stopped?' (stopped early)':'')],[],
    ['step','path','step in path','way',p.word+', '+p.unit,'turn in the cube grid','tilt in the cube grid']];
  r.sec.forEach((v,i)=>{const d=r.dirs[i]||['',''];rows.push([i+1,Math.floor(i/5)+1,i%5+1,UPDOWN[i%5]>0?'up':'down',r.part==='len'?r.digits:Math.round(v*1000)/1000,d[0],d[1]])});
  return rows.map(a=>a.map(q).join(',')).join('\r\n')+'\r\n'}
function fsDownload(l){
  const a=document.createElement('a'),u=URL.createObjectURL(new Blob([fsCsv(l)],{type:'text/csv'}));
  a.href=u;a.download=fsName(l).replace(/[^A-Za-z0-9]+/g,'-').replace(/^-|-$/g,'')+'.csv';document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),4000)}
function fsPaint(){
  const g=fsGroups();
  $('#fsNone').hidden=g.length>0;
  $('#fsList').innerHTML=g.map(([id,l])=>{const ls=rcLines(id),open=ls.some(rcOpen),gid=esc(id);
    return `<li><div class="fsHead"><b>L${l.rec.ladder}, ${esc(rcWhen(l))}</b><span>${l.rec.minutes} minute run, ${rcHave(l)} steps${open?', recording now':''}</span></div>
      <ul>${ls.map(x=>`<li><span class="swatch" style="background:${x.color}"></span><span class="fsWord">${fsWord(x)}: ${x.rec.sec.length} number${x.rec.sec.length===1?'':'s'}</span><button class="btn small" type="button" data-fs="get" data-g="${gid}" data-p="${x.rec.part}"${x.rec.sec.length?'':' disabled'}>Download file</button></li>`).join('')}</ul>
      <div class="row"><button class="btn small" type="button" data-fs="show" data-g="${gid}">Show in Rhythm</button><button class="btn small" type="button" data-fs="del" data-g="${gid}"${open?' disabled':''}>Delete these 3 files</button></div></li>`}).join('');
  FILE_PARTS.forEach(p=>{$('#fsTint-'+p.key).value=RC.tint[p.key]})}
function fsShow(id){RY.lines.forEach(l=>{if(l.rec)l.show=l.rec.group===id});
  const i=RY.lines.findIndex(l=>l.rec&&l.rec.group===id);if(i>=0)rcSelect(i);RC.auto=true;rhSave();rcPaint()}
function fsDrop(id){
  const mine=rcLines(id),sel=RY.lines[RY.sel];
  RY.lines=RY.lines.filter(l=>!mine.includes(l));RY.sel=sel?RY.lines.indexOf(sel):-1;RY.pair=null;
  if(sel&&RY.sel<0){RY.draft=rcBlank();rhFillEditor()}
  const last=rcGroups().pop();
  if(last&&!rcShown()){rcLines(last[0]).forEach(l=>{l.show=true});if(RY.sel<0)rcSelect(RY.lines.indexOf(last[1]))}
  rhSave();corrStart();rcPaint()}
$('#fsList').addEventListener('click',e=>{
  const b=e.target.closest('button[data-fs]');if(!b)return;
  const id=b.dataset.g,ls=rcLines(id);if(!ls.length)return;
  if(b.dataset.fs==='get'){const l=ls.find(x=>x.rec.part===b.dataset.p);if(l)fsDownload(l)}
  else if(b.dataset.fs==='show'){fsShow(id);msg('#fsMsg','The three lines of that run are on the grid below.')}
  else if(confirm('Delete the three files of this run? This can not be undone.')){fsDrop(id);msg('#fsMsg','Deleted.')}});
$('#fsStart').onclick=()=>{
  const m=fsMinutes();if(!m){msg('#fsMsg','The run to file must be from 0.1 to 120 minutes.');return}
  const t=Compass.playFile(m);rcPaint();
  msg('#fsMsg',t||'Recording for '+m+' minute'+(m===1?'':'s')+'. Every step that comes back to 0 is filed here. Reset stops it early.')};
$('#fsLenUnit').addEventListener('change',e=>{const v=Number(e.target.value.trim().replace(/,/g,''));
  if(!(v>=1&&v<=1e300)){e.target.value=RC.lenUnit;msg('#fsMsg','One square of length must be 1 count or more.');return}
  RC.lenUnit=v;RC.grow.clear();RY.lines.forEach(l=>{if(l.rec)l.steps=rcSteps(l)});
  if(RY.sel>=0)rcSelect(RY.sel);RC.auto=true;rhSave();corrStart();rcPaint()});
FILE_PARTS.forEach(p=>$('#fsTint-'+p.key).addEventListener('change',e=>{
  const want=e.target.value,had=RC.tint[p.key],other=FILE_PARTS.find(x=>x.key!==p.key&&RC.tint[x.key]===want);
  if(other)RC.tint[other.key]=had;                 /* the two readouts trade colors, so each color is used once */
  RC.tint[p.key]=want;
  RY.lines.forEach(l=>{if(l.rec&&l.rec.file)l.color=rcTint(l.rec.part)});
  if(RY.sel>=0&&RY.lines[RY.sel].rec)RY.draft.color=RY.lines[RY.sel].color;
  rhSave();rcPaint();if(RY.view==='3d')build3D();Compass.redraw()}));

/* ---------- saving ---------- */
function rcState(){return {v:1,unit:RC.unit,lenUnit:RC.lenUnit,tint:RC.tint,lines:RY.lines.map(({name,start,mode,steps,check,show,once,color,rec})=>({name,start,mode,steps,check,show,once:!!once,color,rec}))}}
function rhSave(){try{localStorage.setItem(RC_KEY,JSON.stringify(rcState()));RC.saveOk=true}catch(_){RC.saveOk=false}}
function rcGood(r){return r&&typeof r.group==='string'&&rcPartsOf(r).some(p=>p.key===r.part)&&Number.isInteger(r.ladder)&&Number.isInteger(r.of)&&r.of>0&&Array.isArray(r.sec)&&r.sec.length<=r.of&&r.sec.every(s=>Number.isFinite(s)&&s>=0)}
function rcLoad(d){
  if(!d||!Array.isArray(d.lines)){try{d=JSON.parse(localStorage.getItem(RC_KEY))}catch(_){d=null}}
  RC.unit=d&&d.unit>=0.001&&d.unit<=3600?Number(d.unit):RC_UNIT;$('#rcUnit').value=RC.unit;
  RC.lenUnit=d&&d.lenUnit>=1&&d.lenUnit<=1e300?Number(d.lenUnit):1;$('#fsLenUnit').value=RC.lenUnit;
  const t=d&&d.tint;RC.tint=t&&FILE_PARTS.map(p=>t[p.key]).sort().join()==='blue,green,red'?{out:t.out,home:t.home,len:t.len}:{out:'red',home:'blue',len:'green'};
  RY.lines=(d&&Array.isArray(d.lines)?d.lines:[]).filter(l=>l&&Array.isArray(l.steps)&&(!l.rec||rcGood(l.rec))).map(l=>{
    const o={name:String(l.name||''),start:Math.round(+l.start||0),mode:l.mode==='+1'?'+1':'0',steps:l.steps.map(Number).filter(n=>Number.isInteger(n)),
      check:l.check==null||!Number.isFinite(+l.check)?null:Math.round(+l.check),show:l.show!==false,once:!!l.once};
    if(l.rec){const r=l.rec;o.once=true;o.color=r.file?rcTint(r.part):RC_PARTS.find(p=>p.key===r.part).color;
      o.rec={group:r.group,ladder:r.ladder,part:r.part,of:r.of,when:+r.when||0,plan:+r.plan||0,sec:r.sec.slice(),stopped:!!r.stopped||r.sec.length<r.of};
      if(r.file){const ok=d=>Array.isArray(d)&&d.length===2&&d.every(Number.isFinite);Object.assign(o.rec,{file:true,minutes:+r.minutes>0?+r.minutes:10,digits:/^\d{1,300}$/.test(r.digits)?r.digits:'0',dirs:r.sec.map((_,i)=>Array.isArray(r.dirs)&&ok(r.dirs[i])?r.dirs[i]:[0,0])})}
      o.steps=rcSteps(o)}
    return o}).filter(l=>!l.rec||l.rec.sec.length);
}
window.Rhythm={
  unit:()=>RC.unit, minutes:fsMinutes, paths:fsPaths, state:rcState, startGroup:rcStart, reading:rcReading, endGroup:rcEnd,
  start(d){rcLoad(d);const i=RY.lines.findIndex(l=>l.show);if(i>=0)rcSelect(i);else{RY.sel=-1;RY.draft=rcBlank();rhFillEditor()}corrStart()}};
Shell.watch(part=>{S.tab=part==='rhythm'?'rhythm':'';if(S.tab){Compass.settle();rcPaint()}else if(RC.raf){cancelAnimationFrame(RC.raf);RC.raf=0}});
window.addEventListener('resize',debounce(()=>{if(S.tab!=='rhythm')return;rh2dDraw();if(RC.auto)rhFit();drawCorr();if(RY.view==='3d'){size3D();render3D()}},80));
