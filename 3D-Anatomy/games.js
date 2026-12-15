/* Family Games: a built-in section of 3D Anatomy (Dec 2026). Loads the first time its tab is opened.
   A shared frame (1-4 players taking turns on one device, names and colours, a turn banner, scoreboard, winner screen with confetti,
   Kid / Adult switch, high scores kept on this device, help, sounds made in the app and phone vibration), and the games:
   Put it in order, Zip the tube, and (in a later round) the Surgery Game. Facts come from the research file; game-only numbers are labelled. */
(function(){
'use strict';
const K=window.AnatomyKit,esc=K.esc,PHONE=K.phone,V3=THREE.Vector3,B=(k,t)=>K.badge(k,t);
const $q=(r,s)=>r.querySelector(s),$a=(r,s)=>[...r.querySelectorAll(s)];
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),ease=t=>t<.5?2*t*t:1-Math.pow(-2*t+2,2)/2;
const col=h=>new THREE.Color(h).convertSRGBToLinear();
const kmat=(c,o={})=>new THREE.MeshStandardMaterial(Object.assign({color:col(c),roughness:.5,metalness:0,envMapIntensity:.5},o));
const sh=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]];}return a;};
function seg(id,label,opts,cur){return `<div class="kseg" role="group" aria-label="${esc(label)}" data-seg="${id}">${opts.map(([v,t])=>`<button type="button" data-v="${v}" aria-pressed="${v===cur}" aria-label="${esc(label+': '+t)}">${esc(t)}</button>`).join('')}</div>`;}
function segSet(root,id,v){$a(root,`[data-seg="${id}"] button`).forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.v===v)));}
function onSeg(root,id,f){root.addEventListener('click',e=>{const b=e.target.closest(`[data-seg="${id}"] button`);if(!b)return;segSet(root,id,b.dataset.v);f(b.dataset.v);});}
const buzz=ms=>K.vib(ms);

/* ================= the shared frame ================= */
const PCOL=['#ffd166','#5ec2ff','#ef476f','#7ee07e'];
const GF={players:[{name:'Player 1',c:PCOL[0],score:0}],turn:0,mode:'kid',game:null,round:0,rounds:1,root:null};
const HSKEY='ca-games-hs';
const hsGet=()=>{try{return JSON.parse(localStorage.getItem(HSKEY)||'{}');}catch(e){return {};}};
function hsAdd(game,name,score){const h=hsGet(),k=game+'|'+GF.mode,l=h[k]||[];l.push({name,score,t:Date.now()});l.sort((a,b)=>b.score-a.score);h[k]=l.slice(0,5);try{localStorage.setItem(HSKEY,JSON.stringify(h));}catch(e){}return h[k];}
function hsTable(game){const l=hsGet()[game+'|'+GF.mode]||[];return l.length?`<ol class="gfHs">${l.map(s=>`<li><b>${esc(s.name)}</b> ${s.score}</li>`).join('')}</ol>`:'<p class="note">No high scores yet for this mode.</p>';}
const cur=()=>GF.players[GF.turn];
function banner(){const el=$q(GF.root,`.gView[data-g="${GF.cur}"] .gfBanner`);if(!el)return;const p=cur();el.style.setProperty('--pc',p.c);
  el.innerHTML=`<span class="gfDot" style="background:${p.c}"></span><b>${esc(p.name)}'s turn</b>${GF.players.length>1?` <span class="note">Pass the device to ${esc(p.name)}.</span>`:''}<span class="gfScores">${GF.players.map((q,i)=>`<span class="${i===GF.turn?'on':''}" style="--pc:${q.c}">${esc(q.name)}: ${q.score}</span>`).join('')}</span>`;}
// a player finished a turn with this many points
function endTurn(pts){const p=cur();p.score+=Math.max(0,Math.round(pts));hsAdd(GF.game,p.name,Math.round(pts));K.snd.play(pts>0?'good':'bad');
  const last=GF.turn===GF.players.length-1&&GF.round>=GF.rounds-1;
  if(last){winner();return;}if(GF.turn===GF.players.length-1){GF.turn=0;GF.round++;}else GF.turn++;banner();return true;}
function winner(){const top=Math.max(...GF.players.map(p=>p.score)),W=GF.players.filter(p=>p.score===top),el=$q(GF.root,'.gfWin');
  el.hidden=false;el.innerHTML=`<div class="gfWinBox" role="dialog" aria-label="Results"><h3 tabindex="-1">${W.length>1?'A tie!':esc(W[0].name)+' wins!'}</h3>
   <ol class="gfRes">${GF.players.slice().sort((a,b)=>b.score-a.score).map(p=>`<li style="--pc:${p.c}"><b>${esc(p.name)}</b> ${p.score} points</li>`).join('')}</ol>
   <h4>High scores (${GF.mode==='kid'?'Kid':'Adult'} mode)</h4>${hsTable(GF.game)}<div class="krow"><button type="button" class="btn gfAgain">Play again</button><button type="button" class="btn gfMenu">Choose another game</button></div></div><canvas class="gfConf" aria-hidden="true"></canvas>`;
  $q(el,'h3').focus();K.snd.play('great');buzz([60,40,60]);confetti($q(el,'.gfConf'));}
function confetti(cv){if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;const x=cv.getContext('2d'),W=cv.width=cv.clientWidth||600,H=cv.height=cv.clientHeight||400,P=[...Array(140)].map(()=>({x:Math.random()*W,y:-Math.random()*H,v:1+Math.random()*3,a:Math.random()*6,c:PCOL[Math.random()*4|0],s:4+Math.random()*5}));let t=0;
  const f=()=>{if(!cv.isConnected||t++>260)return;x.clearRect(0,0,W,H);for(const p of P){p.y+=p.v;p.x+=Math.sin(p.a+t*.05);x.fillStyle=p.c;x.save();x.translate(p.x,p.y);x.rotate(p.a+t*.1);x.fillRect(-p.s/2,-p.s/4,p.s,p.s/2);x.restore();}requestAnimationFrame(f);};f();}
function resetScores(){GF.players.forEach(p=>p.score=0);GF.turn=0;GF.round=0;}

/* ================= Put it in order ================= */
// decks: steps from the research file (both clocks where they are dates), and the surgery game's steps
const DECKS=[
 {id:'preg',t:'Pregnancy, from one cell to birth',items:['Fertilization (day 0)','The first divisions (first days)','Blastocyst (about days 4–6)','Implantation (days 7–12)','Gastrulation (days 13–15)','The neural tube closes (days 22–28)','First heartbeat (days 21–23)','Embryo becomes a fetus (end of week 8 after fertilization)','Quickening, first movements felt (16–20 weeks of pregnancy)','Full term (40 weeks of pregnancy)'],
  fix:[[5,6]]},
 {id:'mind',t:'The growing mind',items:['Neural induction (days 16–18)','Neural plate and groove (day 18)','Folds fuse (about day 22)','Neuropores close (days 24–28)','Three primary vesicles (end of week 4)','Five secondary vesicles (week 5)','The cortex starts folding (from about week 20 of pregnancy)','Birth','Puberty','Adulthood']},
 {id:'surg',t:'The steps of an operation',items:['Wash hands','Put on gloves','Check the wristband','Anesthesia: the patient sleeps','Clean the skin','Cut along the guide line','Hold the opening with a retractor','Do the procedure','Close with stitches','The recovery room']},
 {id:'labor',t:'Birth: the cardinal movements',items:['Engagement','Flexion','Descent','Internal rotation','Extension','External rotation','Expulsion']}];
const OR={deck:null,t0:0,left:0,timer:null,streakBest:0};
function orStart(){const el=$q(GF.root,'.gView[data-g="order"]');let D=sh(DECKS)[0];
  // the "first heartbeat" and "neural tube" overlap in time, so that pair is never asked together
  let items=D.items.slice();if(D.fix)items=items.filter((x,i)=>i!==D.fix[0][1]);const n=GF.mode==='kid'?5:Math.min(8,items.length);const pickI=sh(items.map((x,i)=>i)).slice(0,n).sort((a,b)=>a-b),want=pickI.map(i=>items[i]);
  let mix=sh(want);while(mix.every((x,i)=>x===want[i]))mix=sh(want);OR.deck={D,want};OR.t0=performance.now();OR.left=GF.mode==='kid'?0:60;
  el.innerHTML=`<div class="gfBanner" aria-live="polite"></div><h4>${esc(D.t)}</h4><p class="note">Drag the cards into order, earliest at the top. Or tab to a card, press Space, move it with the arrow keys and press Space again.${GF.mode==='adult'?' You have 60 seconds.':''}</p>
   ${GF.mode==='adult'?'<div class="gfTimer" role="timer" aria-live="off"><i></i><span>60 s</span></div>':''}<ul class="tqOrder gOrd">${mix.map(x=>`<li tabindex="0" role="button" aria-grabbed="false">${esc(x)}</li>`).join('')}</ul>
   <div class="krow"><button type="button" class="btn gOrCheck">Check my order</button></div><p class="gOrFb" aria-live="polite"></p>`;
  banner();K.dragOrder($q(el,'.gOrd'),()=>K.snd.play('tap'));$q(el,'.gOrCheck').onclick=orCheck;
  clearInterval(OR.timer);if(OR.left)OR.timer=setInterval(()=>{const s=OR.left-(performance.now()-OR.t0)/1000,b=$q(el,'.gfTimer');if(!b){clearInterval(OR.timer);return;}b.querySelector('i').style.width=clamp(s/OR.left*100,0,100)+'%';b.querySelector('span').textContent=Math.max(0,Math.ceil(s))+' s';if(s<=0){clearInterval(OR.timer);orCheck(true);}},250);}
function orCheck(timeUp){clearInterval(OR.timer);const el=$q(GF.root,'.gView[data-g="order"]'),L=$a(el,'.gOrd li'),got=L.map(li=>li.textContent),want=OR.deck.want;let right=0,streak=0,best=0;
  got.forEach((x,i)=>{const ok=x===want[i];L[i].classList.add(ok?'ok':'no');if(ok){right++;streak++;best=Math.max(best,streak);}else streak=0;});
  const sec=(performance.now()-OR.t0)/1000,timeB=GF.mode==='adult'?Math.max(0,Math.round(60-sec)):0,pts=right*10+best*5+timeB;
  $q(el,'.gOrCheck').disabled=true;$a(el,'.gOrd li').forEach(li=>li.tabIndex=-1);
  $q(el,'.gOrFb').innerHTML=`${timeUp===true?'Time is up. ':''}<b>${right} of ${want.length} in the right place.</b> ${right*10} points, a streak bonus of ${best*5} for ${best} in a row${timeB?`, and a time bonus of ${timeB}`:''}: <b>${pts} points</b>.
   ${right<want.length?`<br>The right order: ${want.map((x,i)=>`${i+1}. ${esc(x)}`).join(' · ')}`:''}<div class="krow"><button type="button" class="btn gOrNext">${GF.turn===GF.players.length-1&&GF.round>=GF.rounds-1?'See who won':'Next turn'}</button></div>`;
  if(right<want.length)buzz(80);$q(el,'.gOrNext').onclick=()=>{if(endTurn(pts))orStart();};$q(el,'.gOrNext').focus();}

/* ================= Zip the tube =================
   The neural plate with its folds raised. Close it from the neck outward, both ways; the head opening (neuropore) closes before the tail one.
   Research file: folds meet about day 22 (Carnegie stage 10, gestational age ~5 weeks 1 day); head neuropore days 24–26, tail days 26–28. */
const NSEG=12,NECK=4;
const ZP={s:null,g:null,geo:null,P:null,segs:[],closed:[],anim:[],hit:[],score:0,mist:0,t0:0,done:false,dragging:false,last:-1};
function zpBuild(){const s=ZP.s,NZ=96,NT=36,r=.17,geo=new THREE.BufferGeometry(),P=new Float32Array(NZ*NT*3),I=[];for(let i=0;i<NZ-1;i++)for(let j=0;j<NT-1;j++){const a=i*NT+j,b=a+NT;I.push(a,b,a+1,b,b+1,a+1);}
  geo.setAttribute('position',new THREE.BufferAttribute(P,3));geo.setIndex(I);ZP.geo=geo;ZP.P=P;ZP.NZ=NZ;ZP.NT=NT;ZP.r=r;const g=new THREE.Group();g.add(new THREE.Mesh(geo,kmat('#f2a7c3',{side:THREE.DoubleSide,roughness:.55})));
  const base=new THREE.Mesh(new THREE.BoxGeometry(1.3,.04,2.5),kmat('#3a4650',{roughness:.9}));base.position.y=-.03;g.add(base);
  ZP.hit=[];for(let k=0;k<NSEG;k++){const z=-1.1+2.2*(k+.5)/NSEG,m=new THREE.Mesh(new THREE.BoxGeometry(.7,.6,2.2/NSEG*.98),new THREE.MeshBasicMaterial({visible:false}));m.position.set(0,.25,z);m.userData.k=k;m.userData.pick={key:'z'+k};g.add(m);ZP.hit.push(m);}
  ZP.marks=[];for(let k=0;k<NSEG;k++){const z=-1.1+2.2*(k+.5)/NSEG,m=new THREE.Mesh(new THREE.SphereGeometry(.025,10,8),new THREE.MeshBasicMaterial({color:col('#ffd166')}));m.position.set(0,.42,z);g.add(m);ZP.marks.push(m);}
  const L=(t,z,c)=>{const l=K.label(t,{size:.075*(ZP.ls||1),color:'#f2f5f3',border:c,fs:30});l.position.set(.55,.35,z);g.add(l);return l;};
  L('Head end',-1.15,'#ffd166');L('Neck: start here',-1.1+2.2*(NECK+.5)/NSEG,'#7ee07e');L('Tail end',1.15,'#ffd166');s.scene.add(g);ZP.g=g;}
function zpShape(){const {P,NZ,NT,r}=ZP;for(let i=0;i<NZ;i++){const z=-1.1+2.2*i/(NZ-1),f=(z+1.1)/2.2*NSEG,k=clamp(Math.floor(f),0,NSEG-1);
    // blend between neighbouring segments so the seam looks like a zip
    const c=ZP.anim[k];const th=(.42+.575*c)*Math.PI;for(let j=0;j<NT;j++){const a=-th+2*th*j/(NT-1),q=(i*NT+j)*3;P[q]=r*Math.sin(a);P[q+1]=r-r*Math.cos(a);P[q+2]=z;}}
  ZP.geo.attributes.position.needsUpdate=true;ZP.geo.computeVertexNormals();ZP.geo.computeBoundingSphere();}
function zpValid(k){if(ZP.closed[k])return false;const closedN=ZP.closed.filter(Boolean).length;if(!closedN)return k===NECK;
  const adj=(k>0&&ZP.closed[k-1])||(k<NSEG-1&&ZP.closed[k+1]);if(!adj)return false;
  // the two ends are the neuropores: they close last, head (0) before tail
  const inner=ZP.closed.slice(1,NSEG-1).every(Boolean);if(k===0)return inner;if(k===NSEG-1)return inner&&ZP.closed[0];return true;}
function zpTry(k){if(ZP.done||k<0||ZP.closed[k])return;const el=$q(GF.root,'.gView[data-g="zip"]'),fb=$q(el,'.zpFb');
  if(zpValid(k)){ZP.closed[k]=true;ZP.score+=10;K.snd.tone(420+k*40,.06,{vol:.05});ZP.marks[k].material.color.copy(col('#7ee07e'));
    const n=ZP.closed.filter(Boolean).length,day=n<NSEG-1?22:n<NSEG?(ZP.closed[0]?25:22):27;
    fb.innerHTML=k===0?'The head opening (neuropore) closes: days 24–26 after fertilization.':k===NSEG-1?'The tail opening closes last: days 26–28 after fertilization.':`Zipping… ${n} of ${NSEG}. Folds meet first near the future neck, about day 22.`;
    $q(el,'.zpClock').innerHTML=K.clkDays(day);if(n===NSEG)zpEnd();}
  else{ZP.mist++;ZP.score=Math.max(0,ZP.score-5);K.snd.play('buzz');buzz(60);ZP.marks[k].material.color.copy(col('#ef476f'));setTimeout(()=>{if(!ZP.closed[k])ZP.marks[k].material.color.copy(col('#ffd166'));},400);
    fb.textContent=!ZP.closed.some(Boolean)?'Start at the neck, where the folds meet first.':k===0||k===NSEG-1?'The openings at the ends close last, the head before the tail.':'Zip next to the part that is already closed.';}}
function zpEnd(){ZP.done=true;const sec=(performance.now()-ZP.t0)/1000,timeB=GF.mode==='adult'?Math.max(0,Math.round(45-sec)*2):0,pts=Math.max(0,NSEG*10-ZP.mist*5)+timeB,el=$q(GF.root,'.gView[data-g="zip"]');
  $q(el,'.zpFb').innerHTML=`<b>The neural tube is closed.</b> ${ZP.closed.length*10} for zipping${ZP.mist?`, minus ${ZP.mist*5} for ${ZP.mist} wrong ${ZP.mist>1?'tries':'try'}`:''}${timeB?`, plus a speed bonus of ${timeB}`:''}: <b>${pts} points</b>. If the head opening fails to close, the result is anencephaly; at the tail, spina bifida.
   <div class="krow"><button type="button" class="btn zpNext">${GF.turn===GF.players.length-1&&GF.round>=GF.rounds-1?'See who won':'Next turn'}</button></div>`;
  $q(el,'.zpNext').onclick=()=>{if(endTurn(pts))zpStart();};$q(el,'.zpNext').focus();}
function zpStart(){ZP.closed=Array(NSEG).fill(false);ZP.anim=Array(NSEG).fill(0);ZP.score=0;ZP.mist=0;ZP.done=false;ZP.t0=performance.now();ZP.last=-1;if(ZP.marks)ZP.marks.forEach(m=>m.material.color.copy(col('#ffd166')));
  const el=$q(GF.root,'.gView[data-g="zip"]');$q(el,'.zpFb').textContent='Swipe along the top of the folds, starting at the neck (green label).';$q(el,'.zpClock').innerHTML=K.clkDays(22);banner();
  $q(el,'.zpKeys').innerHTML=[...Array(NSEG)].map((_,k)=>`<button type="button" class="btn" data-k="${k}" aria-label="${esc('Zip part '+(k+1)+' of '+NSEG+(k===0?', the head end':k===NSEG-1?', the tail end':k===NECK?', the neck':''))}">${k===0?'Head':k===NSEG-1?'Tail':k===NECK?'Neck':k+1}</button>`).join('');}
function zpInit(el){el.innerHTML=`<div class="gfBanner" aria-live="polite"></div><h4>Zip the tube</h4><p class="note">The neural plate has folded up into two ridges. Close it like a zip: start at the neck, swipe outward both ways, and close the head end before the tail end. ${GF.mode==='adult'?'Faster finishes earn a bonus.':''}</p>
   <div class="zpClock"></div><div class="zpHost"></div><p class="zpFb" aria-live="polite"></p>
   <details class="zpKb"><summary>Play with buttons instead</summary><div class="zpKeys krow"></div></details>`;
  const box=document.createElement('div');box.className='kstage';box.innerHTML='<div class="kov"></div><div class="khud"></div><div class="kcap" aria-live="polite"></div>';$q(el,'.zpHost').append(box);
  ZP.ls=box.clientWidth<520?1.9:1;const s=K.stage(box,{bg:0x0c1215,fov:35,minD:1,maxD:8,controls:false,h:w=>Math.round(Math.min(innerHeight*.55,Math.max(240,w*.6)))});ZP.s=s;zpBuild();const nar=box.clientWidth<520;s.fly(nar?new V3(1.2,3.1,1.9):new V3(1.9,1.6,1.4),new V3(0,.1,nar?.05:0),.01);
  s.ticks.add(dt=>{let ch=false;for(let k=0;k<NSEG;k++){const want=ZP.closed[k]?1:0;if(Math.abs(ZP.anim[k]-want)>.002){ZP.anim[k]+=(want-ZP.anim[k])*Math.min(1,dt*6);ch=true;}}if(ch||!ZP.shaped){zpShape();ZP.shaped=true;}});
  const cv=()=>s.r?s.r.domElement:document.querySelector('canvas'),hitAt=e=>{const h=s.pick(e,ZP.hit);return h?h.obj.userData.k:-1;};
  const dn=e=>{if(K.cur!==s)return;ZP.dragging=true;ZP.last=-1;const k=hitAt(e);if(k>=0){ZP.last=k;zpTry(k);}},mv=e=>{if(K.cur!==s||!ZP.dragging)return;const k=hitAt(e);if(k>=0&&k!==ZP.last){ZP.last=k;zpTry(k);}},up=()=>{ZP.dragging=false;};
  // the 3D canvas is shared by every section: listen on it once, act only while this stage is live
  s.show();const C=box.querySelector('canvas');if(C&&!C.__zp){C.__zp=1;C.addEventListener('pointerdown',e=>ZP.dn&&ZP.dn(e));C.addEventListener('pointermove',e=>ZP.mv&&ZP.mv(e));addEventListener('pointerup',()=>ZP.up&&ZP.up());}
  ZP.dn=dn;ZP.mv=mv;ZP.up=up;box.style.touchAction='none';
  $q(el,'.zpKeys').addEventListener('click',e=>{const b=e.target.closest('button[data-k]');if(b)zpTry(+b.dataset.k);});}

/* ================= the game menu, players, help ================= */
const GAMES=[{id:'order',t:'Put it in order',d:'Drag cards (pregnancy, the growing mind, birth, or the steps of an operation) into order. Streaks and speed earn bonuses.'},
 {id:'zip',t:'Zip the tube',d:'Close the neural tube in 3D, from the neck outward, the head end before the tail end.'}];
const HELP=`<h4>How to play</h4><ul>
 <li><b>Players:</b> 1 to 4 people take turns on this device. Type names, then pick a game. The banner shows whose turn it is.</li>
 <li><b>Kid mode:</b> fewer cards, no timer, gentler scoring. <b>Adult mode:</b> more cards, a timer, and speed bonuses.</li>
 <li><b>Put it in order:</b> drag the cards (or use Space and the arrow keys) so the earliest is at the top, then press Check. 10 points for each card in the right place, 5 more for each card in your longest run in a row, plus a time bonus in Adult mode.</li>
 <li><b>Zip the tube:</b> swipe along the top of the folds starting at the neck, then outward both ways. The two ends close last, the head before the tail. 10 points a part, 5 off for each wrong try.</li>
 <li>High scores are kept on this device for each game and mode. Sound and vibration follow the sound button.</li></ul>`;
function menu(){const el=$q(GF.root,'.gView[data-g="menu"]');show('menu');
  el.innerHTML=`<div class="kcard"><h4>Players</h4><div class="gfPl">${GF.players.map((p,i)=>`<label class="gfPlr" style="--pc:${p.c}"><span class="gfDot" style="background:${p.c}"></span><input type="text" maxlength="16" value="${esc(p.name)}" data-i="${i}" aria-label="${esc('Name of player '+(i+1))}"></label>`).join('')}</div>
   <div class="krow"><button type="button" class="btn gfAdd" ${GF.players.length>=4?'disabled':''}>Add a player</button><button type="button" class="btn gfRem" ${GF.players.length<=1?'disabled':''}>Remove a player</button>
   ${seg('gfmode','Difficulty',[['kid','Kid'],['adult','Adult']],GF.mode)}${seg('gfrounds','Turns each',[['1','1'],['2','2'],['3','3']],String(GF.rounds))}</div></div>
   <div class="gfGames">${GAMES.map(g=>`<button type="button" class="gfGame" data-game="${g.id}" aria-label="${esc('Play '+g.t)}"><b>${esc(g.t)}</b><span>${esc(g.d)}</span></button>`).join('')}
    <div class="gfGame soon" aria-label="Surgery Game, still being built"><b>${esc(SURGERY_GAME_NAME)}</b><span>Still being built.</span></div></div>
   <details class="kcard"><summary>High scores</summary>${GAMES.map(g=>`<h5>${esc(g.t)}</h5>${hsTable(g.id)}`).join('')}</details>
   <details class="kcard"><summary>Help: how to play</summary>${HELP}</details>`;}
const SURGERY_GAME_NAME='Surgery Game';
let ROOT=null;
function show(g){GF.cur=g;$a(GF.root,'.gView').forEach(v=>v.hidden=v.dataset.g!==g);$q(GF.root,'.gfTop').hidden=g==='menu';if(g==='zip'&&ZP.s)ZP.s.show();}
async function play(id){GF.game=id;resetScores();$q(GF.root,'.gfWin').hidden=true;show(id);K.mark();
  const el=$q(GF.root,`.gView[data-g="${id}"]`);if(id==='order')orStart();if(id==='zip'){if(!ZP.s)zpInit(el);ZP.s.show();zpStart();}}
window.AnatomyPacks.register({id:'games',name:'Family Games',
 tab:{title:'Family Games',wide:true,
  build(el){ROOT=el;GF.root=el;el.innerHTML=`<div class="ksec"><div class="krow" style="justify-content:space-between"><p class="ksrc" style="margin:0">Games for 1 to 4 players on one device. Facts come from the app's sources; points and timers are game-only.</p>${K.sndBtn()}</div>
    <div class="krow gfTop" hidden><button type="button" class="btn gfBack">Back to the games</button><button type="button" class="btn gfHelp">Help</button></div>
    <section class="gView" data-g="menu" aria-label="Choose a game"></section><section class="gView" data-g="order" hidden aria-label="Put it in order"></section><section class="gView" data-g="zip" hidden aria-label="Zip the tube"></section>
    <div class="gfWin" hidden></div><div class="gfHelpBox kcard" hidden>${HELP}<button type="button" class="btn gfHelpX">Close help</button></div></div>`;
   el.addEventListener('click',e=>{const t=e.target;
    if(t.closest('.gfGame[data-game]'))play(t.closest('.gfGame').dataset.game);
    if(t.closest('.gfAdd')&&GF.players.length<4){GF.players.push({name:'Player '+(GF.players.length+1),c:PCOL[GF.players.length],score:0});menu();}
    if(t.closest('.gfRem')&&GF.players.length>1){GF.players.pop();menu();}
    if(t.closest('.gfBack')||t.closest('.gfMenu')){clearInterval(OR.timer);$q(el,'.gfWin').hidden=true;menu();}
    if(t.closest('.gfAgain')){$q(el,'.gfWin').hidden=true;play(GF.game);}
    if(t.closest('.gfHelp')){const h=$q(el,'.gfHelpBox');h.hidden=false;h.querySelector('button').focus();}
    if(t.closest('.gfHelpX'))$q(el,'.gfHelpBox').hidden=true;});
   el.addEventListener('input',e=>{const i=e.target.dataset.i;if(i!=null)GF.players[+i].name=e.target.value.trim()||('Player '+(+i+1));});
   onSeg(el,'gfmode',v=>{GF.mode=v;menu();});onSeg(el,'gfrounds',v=>{GF.rounds=+v;});
   menu();},
  async onOpen(){if(GF.cur&&GF.cur!=='menu')show(GF.cur);else menu();},
  onClose(){clearInterval(OR.timer);},
  sub:()=>GF.cur,setSub:s=>{if(s==='menu'||!s)menu();else show(s);}}});
})();
