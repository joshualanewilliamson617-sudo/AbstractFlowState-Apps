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
const SURGERY_GAME_NAME='Surgery Game';  // rename the game here

/* ---- words for Learn: Surgery and medicine (topic t-surg) ---- */
K.addTerms('t-surg',[
 {k:'scalpel',p:'SKAL-pul',r:'Latin scalpellum "small knife"',d:'A blade on a handle, used for the first cut and for cutting tissue. Surgeons often name it by its blade number.',c:['incision']},
 {k:'forceps',p:'FOR-seps',r:'Latin forceps "tongs, pincers"',d:'A grasping tool that does not lock, also called pick-ups. The tips can be toothed or smooth.',c:['hemostat']},
 {k:'hemostat',p:'HEE-moh-stat',r:'Greek haima "blood" + statos "standing still"',d:'A locking clamp with a ratchet. It grasps vessels that will be tied off.',c:['hemostasis','forceps']},
 {k:'hemostasis',p:'hee-moh-STAY-sis',r:'Greek haima "blood" + stasis "standing still"',d:'Stopping bleeding. Clamps are one way surgeons get it.',c:['hemostat']},
 {k:'retractor',p:'rih-TRAK-ter',r:'Latin retrahere "to draw back"',d:'A tool that holds a cut open or holds tissue back, to keep a clear view.',c:['incision']},
 {k:'suture',p:'SOO-cher',r:'Latin sutura "a seam"',d:'The thread used to stitch tissue, and the stitch itself. A curved needle carries it; a needle holder grips the needle.',c:['incision']},
 {k:'incision',p:'in-SIZH-un',r:'Latin incidere "to cut into"',d:'A cut made on purpose during an operation.',c:['scalpel','suture']},
 {k:'anesthesia',p:'an-us-THEE-zhuh',r:'Greek an- "without" + aisthesis "feeling"',d:'Medicine-made loss of feeling. General anesthesia puts the patient fully to sleep for an operation.',c:['sterile']},
 {k:'sterile',p:'STAIR-ul',r:'Latin sterilis "barren"',d:'Free of living germs. Sterile gloves go on only after the hand scrub is finished.',c:['antiseptic']},
 {k:'antiseptic',p:'an-tih-SEP-tik',r:'Greek anti "against" + septikos "rotting"',d:'A liquid that kills germs on the skin. It is painted on in circles growing outward from the site and left to dry.',c:['sterile']},
 {k:'intramuscular',p:'in-truh-MUS-kyuh-ler',r:'Latin intra "within" + musculus "muscle" (literally "little mouse")',d:'Into a muscle (IM). An IM shot goes in at a 90° angle, into the thigh or the upper arm.',c:['subcutaneous','intravenous']},
 {k:'subcutaneous',p:'sub-kyoo-TAY-nee-us',r:'Latin sub "under" + cutis "skin"',d:'Under the skin, into the fatty layer (SQ). An SQ shot goes in at 45° to 90°.',c:['intramuscular']},
 {k:'intravenous',p:'in-truh-VEE-nus',r:'Latin intra "within" + vena "vein"',d:'Into a vein (IV). A needle or catheter goes into a vein at a shallow angle, about 10° to 30°.',c:['catheter','saline']},
 {k:'catheter',p:'KATH-uh-ter',r:'Greek kathienai "to send down"',d:'A thin tube put into the body. An IV catheter is loaded over a needle; the needle comes out and the tube stays in the vein.',c:['intravenous']},
 {k:'tourniquet',p:'TUR-nih-ket',r:'French tourner "to turn"',d:'A band put on above the site so the veins fill and are easier to find.',c:['intravenous']},
 {k:'saline',p:'SAY-leen',r:'Latin sal "salt"',d:'Salt water. Normal saline is 0.9% sodium chloride, used to replace lost fluid and to flush IV lines.',c:['intravenous']}]);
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

/* ================= Surgery Game (plan 4.1), first part: the room, the tools, a full operation, an injection, an IV =================
   Our own design. The patient is the app's real 3D anatomy lying on the table. Medicine names are made up and amounts are game units.
   Monitor numbers, scrub and drip times are game-only. Facts are from outside sources, named on every card. */
const SG_SRC={
 scrub:['StatPearls: Hand Hygiene in Clinical Practice','https://www.ncbi.nlm.nih.gov/books/NBK470254/'],
 safe:['StatPearls: Prevention of Surgical Errors','https://www.ncbi.nlm.nih.gov/books/NBK592394'],
 tools:['American College of Surgeons: Commonly Used Surgical Instruments','https://www.facs.org/media/wgcmalet/common_surgical_instruments_module.pdf'],
 im:['StatPearls: Intramuscular Injection','https://www.ncbi.nlm.nih.gov/books/NBK556121'],
 imMP:['MedlinePlus: Giving an IM injection','https://medlineplus.gov/ency/patientinstructions/000935.htm'],
 sq:['MedlinePlus: Subcutaneous (SQ) injections','https://medlineplus.gov/ency/patientinstructions/000430.htm'],
 sqOS:['OpenStax Clinical Nursing Skills 12.5','https://openstax.org/books/clinical-nursing-skills/pages/12-5-administering-subcutaneous-injections'],
 iv:['Merck Manual Professional: Peripheral IV catheter','https://www.merckmanuals.com/professional/critical-care-medicine/how-to-do-peripheral-vascular-procedures/how-to-insert-a-peripheral-intravenous-catheter'],
 ivSP:['StatPearls: Peripheral Line Placement','https://www.ncbi.nlm.nih.gov/books/NBK539795'],
 saline:['StatPearls: Normal Saline','https://www.ncbi.nlm.nih.gov/books/NBK545210/']};
const sgSrc=k=>`<a href="${SG_SRC[k][1]}" target="_blank" rel="noopener">${esc(SG_SRC[k][0])}</a>`;
const sgFact=(txt,ks)=>`${ks?B('out','From outside the research file'):B('unv','No outside source was fetched for this card')} ${txt}${ks?`<span class="sgSrc">Source: ${[].concat(ks).map(sgSrc).join(' · ')}</span>`:''}`;
const GAMEONLY=()=>B('game');
const TOOLS=[
 {id:'scalpel',t:'Scalpel',d:'Makes the first cut and cuts tissue: a blade on a handle. Surgeons often name it by its blade number: a #10 blade for large skin cuts, a #15 for finer ones.',k:'tools'},
 {id:'forceps',t:'Forceps',d:'Also called pick-ups. They grasp tissue or objects and do not lock. The tips can be toothed or smooth.',k:'tools'},
 {id:'hemostat',t:'Hemostat clamp',d:'A locking clamp with a ratchet. The small Crile hemostat grasps vessels that will be tied off; the Kelly clamp is a larger version.',k:'tools'},
 {id:'retractor',t:'Retractor',d:'Holds a cut open, or holds tissue back, to keep a clear view. Some are held by hand; some hold themselves open.',k:'tools'},
 {id:'scissors',t:'Scissors',d:'Cut tissue or suture, or separate tissue. Mayo scissors are heavy; Metzenbaum scissors are lighter, for delicate tissue.',k:'tools'},
 {id:'needle',t:'Suture and needle holder',d:'A curved needle pulls the suture (the thread) through tissue, and the needle holder grips the needle. Cutting needles are for tougher tissue such as skin.',k:'tools'},
 {id:'syringe',t:'Syringe',d:'Pushes medicine through a needle. Into a muscle the needle goes in at 90°; under the skin at 45° to 90°.',k:['im','sqOS']},
 {id:'ivcath',t:'IV catheter',d:'A thin plastic tube loaded over a needle. The needle comes out and the tube stays in the vein for fluids and medicines. A clear flash chamber shows blood when the tip is in the vein.',k:'ivSP'},
 {id:'steth',t:'Stethoscope',d:'Listens to sounds inside the body, such as the heart and the lungs.',k:null}];
const TOOL=id=>TOOLS.find(t=>t.id===id);
const MEDS=['Zentrocil','Bloomaxin','Calvorin','Tumbrelle','Quorvex'];  // made-up names, never real medicines
const NAMES=['Sam Rivera','Alex Chen','Jordan Patel','Riley Okafor','Casey Novak','Morgan Ito'];
const SG={s:null,world:null,pat:null,patKey:'',sex:'male',layer:'skin',userLayer:'skin',mode:null,steps:[],i:0,pts:0,mist:0,t0:0,hr:76,hrT:76,spo2:98,bp:[118,76],mon:false,asleep:false,shake:0,steady:[],tools:new Map(),drip:0,drops:[],marker:null,box:null,cd:null,cm:null,cu:null,timers:[]};
const KID=()=>GF.mode==='kid';
const SGM=n=>n*(KID()?1:1);
function sgP(x,y,z){const h=SG.box?SG.box.max.y:1.72,k=h/1.72;return new V3(x*k,y*k,z*k);}
function sgWorld(p){if(!SG.pat)return p.clone();SG.pat.updateMatrixWorld(true);return SG.pat.localToWorld(p.clone());}
// sites on the patient (standing body coordinates in metres; the patient's right side is -x)
const SITES={cut:()=>sgP(-.07,.98,.11),deltoid:()=>sgP(-.19,1.4,.03),thigh:()=>sgP(-.13,.62,.07),belly:()=>sgP(.08,1.0,.11),armback:()=>sgP(-.21,1.22,-.05),elbow:()=>sgP(-.25,1.04,.05),forearm:()=>sgP(-.27,.96,.06)};
// snap a site to the real skin: sample the skin's points near the site's height and side, and take the front surface
const SNAP={cut:{x:[-.11,-.03]},belly:{x:[.04,.12]},deltoid:{x:[-1,-.13],lat:1},armback:{x:[-1,-.15],lat:1,back:1},elbow:{x:[-1,-.19],lat:1},forearm:{x:[-1,-.2],lat:1},thigh:{x:[-.22,-.05]}};
function sgSite(site){const p=SITES[site](),o=SNAP[site],S=SG.skinPts;if(!o||!S||!S.length)return p;const k=SG.box.max.y/1.72;let L=S.filter(q=>Math.abs(q.y-p.y)<.03*k&&q.x>=o.x[0]*k&&q.x<=o.x[1]*k);if(!L.length)return p;
  if(o.lat){const mx=Math.min(...L.map(q=>q.x));L=L.filter(q=>q.x<mx+.07*k);}const cx=L.reduce((a,q)=>a+q.x,0)/L.length,band=L.filter(q=>Math.abs(q.x-(o.lat?cx:p.x))<.03*k);const B2=band.length?band:L;
  const z=o.back?Math.min(...B2.map(q=>q.z)):Math.max(...B2.map(q=>q.z));return new V3(o.lat?cx:p.x,p.y,z);}
// camera moves for the Surgery Game: a new move cancels one still running
function sgFly(pos,target,dur){const s=SG.s;if(SG.flyF){s.untick(SG.flyF);SG.flyF=null;}const p0=s.cam.position.clone(),t0=s.ctl.target.clone();let k=0;dur=dur||1;
  SG.flyF=s.tick(dt=>{k=Math.min(1,k+dt/dur);const e=ease(k);s.cam.position.lerpVectors(p0,pos,e);s.ctl.target.lerpVectors(t0,target,e);if(k>=1){s.untick(SG.flyF);SG.flyF=null;}});}
function sgFrame(box,dir,pad){const s=SG.s,c=box.getCenter(new V3()),R=box.getSize(new V3()).length()/2*(pad||1.25),fov=s.cam.fov*Math.PI/180,d=R/Math.sin(Math.min(fov,fov*s.cam.aspect)/2);sgFly(c.clone().addScaledVector(dir.clone().normalize(),d),c,.9);}
function sgLook(site,d){const t=sgWorld(sgSite(site));sgFly(t.clone().add(new V3(.25*(d||1),.42*(d||1),.18*(d||1))),t,1.1);sgMark(t);}
function sgMark(t){if(!SG.marker){SG.marker=new THREE.Mesh(new THREE.TorusGeometry(.035,.005,8,32),new THREE.MeshBasicMaterial({color:col('#ffd166')}));SG.marker.rotation.x=Math.PI/2;SG.world.add(SG.marker);}SG.marker.visible=!!t;if(t)SG.marker.position.copy(t).add(new V3(0,.02,0));}
/* ---- the room ---- */
function sgTex(f,w,h){const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'),w,h);const t=new THREE.CanvasTexture(c);t.encoding=THREE.sRGBEncoding;return t;}
function sgRoom(){const s=SG.s,W=new THREE.Group();SG.world=W;s.scene.add(W);const M=(c,o)=>kmat(c,o),box=(w,h,d,c,x,y,z,o)=>{const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),M(c,o));m.position.set(x,y,z);W.add(m);return m;},cyl=(r,h,c,x,y,z,o)=>{const m=new THREE.Mesh(new THREE.CylinderGeometry(r,r,h,20),M(c,o));m.position.set(x,y,z);W.add(m);return m;};
  const tile=sgTex((x,w,h)=>{x.fillStyle='#c9d3d1';x.fillRect(0,0,w,h);x.strokeStyle='#aab6b3';x.lineWidth=3;for(let i=0;i<=8;i++){x.beginPath();x.moveTo(i*w/8,0);x.lineTo(i*w/8,h);x.stroke();x.beginPath();x.moveTo(0,i*h/8);x.lineTo(w,i*h/8);x.stroke();}},256,256);tile.wrapS=tile.wrapT=THREE.RepeatWrapping;tile.repeat.set(4,4);
  const fl=new THREE.Mesh(new THREE.PlaneGeometry(8,8),new THREE.MeshStandardMaterial({map:tile,roughness:.75}));fl.rotation.x=-Math.PI/2;W.add(fl);
  box(8,3.2,.05,'#9fbfbc',0,1.6,-3);box(.05,3.2,8,'#a9c7c3',-3.2,1.6,0);box(.05,3.2,8,'#a9c7c3',3.2,1.6,0);
  // the operating table: a column, a top and a drape
  cyl(.1,.8,'#7d8a90',0,.4,0,{metalness:.5,roughness:.35});box(.5,.06,.6,'#5f6b70',0,.06,0,{metalness:.4});box(.62,.07,2.05,'#3d4a50',0,.86,0);
  SG.drape=new THREE.Mesh(new THREE.CylinderGeometry(.3,.3,.75,24,1,true,-Math.PI/2,Math.PI),M('#2f7f7a',{roughness:.85,side:THREE.DoubleSide}));SG.drape.rotation.x=Math.PI/2;SG.drape.scale.set(1,1,.62);SG.drape.position.set(0,.9,.6);W.add(SG.drape);
  // the surgical light: an arm from the ceiling and two lamp heads
  cyl(.03,1.05,'#d9dee0',0,2.7,0,{metalness:.4});box(1.1,.05,.05,'#d9dee0',0,2.18,0,{metalness:.4});
  SG.lamps=[];for(const x of [-.5,.5]){const g=new THREE.Group();SG.lamps.push(g);g.position.set(x,2.0,0);const sh=new THREE.Mesh(new THREE.CylinderGeometry(.24,.3,.12,32),M('#eef2f3',{metalness:.3}));g.add(sh);
    const lens=new THREE.Mesh(new THREE.CircleGeometry(.24,32),new THREE.MeshBasicMaterial({color:0xfff6e0}));lens.rotation.x=Math.PI/2;lens.position.y=-.065;g.add(lens);W.add(g);}
  const sp=new THREE.SpotLight(0xfff4e0,1.2,6,.5,.6,1.2);sp.position.set(0,2.0,.1);sp.target.position.set(0,.95,0);W.add(sp,sp.target);
  // the IV pole, its bag, drip chamber and tubing to the patient's right arm
  cyl(.012,1.9,'#c8ced1',-.55,.95,-.1,{metalness:.6});cyl(.2,.02,'#7d8a90',-.55,.02,-.1);
  SG.bag=box(.12,.2,.04,'#e8f4ff',-.55,1.78,-.1,{transparent:true,opacity:.75,roughness:.2});SG.bag.visible=false;
  SG.chamber=cyl(.016,.07,'#ffffff',-.55,1.6,-.1,{transparent:true,opacity:.35});SG.chamber.visible=false;
  SG.tube=new THREE.Mesh(tubeLine([[-.55,1.56,-.1],[-.5,1.2,-.05],[-.42,1.02,.05],[-.3,.97,.07]],.004),M('#dfe8ec',{transparent:true,opacity:.8}));SG.tube.visible=false;W.add(SG.tube);
  // the anaesthesia cart and the monitor at the head end
  box(.5,.9,.45,'#6f8f9a',.55,.45,-1.35);for(let i=0;i<3;i++)box(.44,.02,.01,'#4d666e',.55,.25+i*.25,-1.12);
  cyl(.015,1.0,'#c8ced1',-.6,1.3,-1.3);SG.monTex=sgTex(()=>{},256,160);const mon=new THREE.Mesh(new THREE.PlaneGeometry(.48,.3),new THREE.MeshBasicMaterial({map:SG.monTex}));mon.position.set(-.6,1.75,-1.28);mon.rotation.y=.5;W.add(mon);
  box(.52,.34,.04,'#2b3236',-.61,1.75,-1.3).rotation.y=.5;
  // the tool tray (a stand beside the table) and the tools on it
  cyl(.015,1.0,'#c8ced1',.75,.5,.3,{metalness:.6});box(.42,.02,.62,'#b9c2c6',.75,1.0,.3,{metalness:.5,roughness:.3});
  TOOLS.forEach((t,i)=>{const g=sgToolMesh(t.id);g.position.set(.62+(i%3)*.13,1.02,.08+Math.floor(i/3)*.2);g.traverse(o=>{if(o.isMesh)o.userData.pick={key:'tool',id:t.id,name:t.t};});W.add(g);SG.tools.set(t.id,g);});}
function tubeLine(pts,r){return new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts.map(p=>new V3(...p))),40,r,6,false);}
function sgToolMesh(id){const g=new THREE.Group(),st=kmat('#cfd6da',{metalness:.85,roughness:.25}),M=(geo,m,x,y,z,ry)=>{const o=new THREE.Mesh(geo,m||st);o.position.set(x||0,y||0,z||0);if(ry)o.rotation.y=ry;g.add(o);return o;},Bx=(w,h,d)=>new THREE.BoxGeometry(w,h,d),ring=()=>new THREE.TorusGeometry(.011,.003,6,16);
  if(id==='scalpel'){M(Bx(.01,.006,.09),null,0,0,.02);M(new THREE.ConeGeometry(.007,.03,3),kmat('#e8eef0',{metalness:.9,roughness:.15}),0,0,-.04).rotation.x=-Math.PI/2;}
  if(id==='forceps'){M(Bx(.005,.004,.1),null,-.006,0,0,.06);M(Bx(.005,.004,.1),null,.006,0,0,-.06);}
  if(id==='hemostat'||id==='needle'){M(Bx(.005,.004,.1),null,0,0,0,.18);M(Bx(.005,.004,.1),null,0,0,0,-.18);const r1=M(ring(),null,-.012,0,.055);r1.rotation.x=Math.PI/2;const r2=M(ring(),null,.012,0,.055);r2.rotation.x=Math.PI/2;
    if(id==='needle'){const n=M(new THREE.TorusGeometry(.012,.0012,6,16,Math.PI),kmat('#b8c4c8',{metalness:.9}),.0,.003,-.06);n.rotation.x=Math.PI/2;}}
  if(id==='retractor'){M(Bx(.016,.003,.1));M(Bx(.016,.02,.004),null,0,-.009,-.05);}
  if(id==='scissors'){M(Bx(.004,.004,.08),null,0,0,-.01,.12);M(Bx(.004,.004,.08),null,0,0,-.01,-.12);const r1=M(ring(),null,-.012,0,.045);r1.rotation.x=Math.PI/2;const r2=M(ring(),null,.012,0,.045);r2.rotation.x=Math.PI/2;}
  if(id==='syringe'){const b=M(new THREE.CylinderGeometry(.008,.008,.07,14),kmat('#eef6ff',{transparent:true,opacity:.6}));b.rotation.x=Math.PI/2;const n=M(new THREE.CylinderGeometry(.0012,.0012,.04,6),null,0,0,-.055);n.rotation.x=Math.PI/2;const p=M(new THREE.CylinderGeometry(.003,.003,.03,8),kmat('#7d8a90'),0,0,.045);p.rotation.x=Math.PI/2;}
  if(id==='ivcath'){const h=M(new THREE.CylinderGeometry(.006,.006,.02,12),kmat('#f4c542'));h.rotation.x=Math.PI/2;const n=M(new THREE.CylinderGeometry(.0015,.0015,.05,6),null,0,0,-.035);n.rotation.x=Math.PI/2;}
  if(id==='steth'){const t=M(new THREE.TorusGeometry(.035,.003,6,24,Math.PI*1.4),kmat('#2b3236',{roughness:.6}));t.rotation.x=Math.PI/2;M(new THREE.CylinderGeometry(.014,.014,.006,20),null,.03,0,.03);}
  return g;}
/* ---- the patient: the app's real body systems, lying face up ---- */
const LAYERS=[['skin','Skin only'],['skel','Skeleton'],['organs','Organs'],['nerv','Nervous system'],['card','Blood vessels'],['musc','Muscles'],['all','All']];
const LAYSYS={skin:[],skel:['skel'],organs:['dig','resp','uri'],nerv:['nerv'],card:['card'],musc:['musc'],all:['skel','dig','resp','uri','card','nerv']};
async function sgPatient(){const key=SG.sex+'|'+SG.layer;if(SG.patKey===key&&SG.pat)return;SG.patKey=key;const s=SG.s;s.say('Bringing the patient in…');
  const ids=LAYSYS[SG.layer],C=K.core,load=id=>C.ensure(id,SG.sex).catch(()=>[]);const [integ,...rest]=await Promise.all(['integ',...ids].map(load));if(SG.patKey!==key)return;
  if(SG.pat){SG.world.remove(SG.pat);SG.pat.traverse(o=>{if(o.material)o.material.dispose();});}
  const P=new THREE.Group(),bb=new THREE.Box3(),add=(p,c,o)=>{const m=new THREE.Mesh(p.mesh.geometry,kmat(c,Object.assign({side:THREE.DoubleSide},o||{})));m.userData.shared=true;m.matrixAutoUpdate=false;m.matrix.copy(p.mesh.userData.base);m.userData.b0=p.mesh.userData.base.clone();
    m.userData.pick={key:'part',name:cap1Name(p.name),raw:p.name};P.add(m);const g=p.mesh.geometry;if(!g.boundingBox)g.computeBoundingBox();bb.union(g.boundingBox.clone().applyMatrix4(p.mesh.userData.base));return m;};
  const SC={skel:'#e8dcc2',dig:'#d98a6a',resp:'#e9a0a8',uri:'#d8b44a',card:'#d0434f',nerv:'#f0c84b',musc:'#c9473f'};
  ids.forEach((id,i)=>{for(const p of rest[i]){if(SG.layer==='organs2'&&id==='card'&&!HEART.test(p.name))continue;add(p,id==='card'&&SG.layer==='organs2'?'#c0404c':SC[id]);}});
  const skin=integ.filter(p=>/^(skin|skin of body)$/i.test(p.name));for(const p of (skin.length?skin:integ))add(p,'#d9a882',SG.layer==='skin'?{roughness:.7}:{transparent:true,opacity:LV[SG.mode]?.08:.18,depthWrite:false});
  SG.skinPts=[];const sv=new V3();for(const p of (skin.length?skin:integ)){const pa=p.mesh.geometry.attributes.position,st=Math.max(1,Math.floor(pa.count/6000));for(let i=0;i<pa.count;i+=st)SG.skinPts.push(sv.fromBufferAttribute(pa,i).applyMatrix4(p.mesh.userData.base).clone());}
  SG.box=bb;P.rotation.x=-Math.PI/2;P.position.set(0,.895+(-bb.min.z)+.005,bb.max.y/2);SG.world.add(P);SG.pat=P;sgMark(null);const fa=sgWorld(sgSite('forearm'));SG.tube.geometry.dispose();SG.tube.geometry=tubeLine([[-.55,1.56,-.1],[-.5,1.25,-.05],[(fa.x-.55)/2,fa.y+.15,(fa.z-.1)/2],[fa.x,fa.y+.01,fa.z]],.004);
  const ln=(LAYERS.find(l=>l[0]===SG.layer)||[0,'organs'])[1].toLowerCase();s.say(SG.layer==='skin'||LV[SG.mode]?'':'Showing the patient\'s '+ln+' under see-through skin. Tap a part to name it.');}
const cap1Name=n=>{n=String(n).replace(/\s*\(drawn\)/,'');return n.charAt(0).toUpperCase()+n.slice(1);};
/* ---- the vital-signs monitor (game-only numbers) ---- */
function sgMonDraw(t){const c=SG.monTex.image,x=c.getContext('2d'),w=c.width,h=c.height;x.fillStyle='#071012';x.fillRect(0,0,w,h);
  if(!SG.mon){x.fillStyle='#2b3a3e';x.font='18px sans-serif';x.fillText('Monitor off',70,85);SG.monTex.needsUpdate=true;return;}
  const hr=Math.round(SG.hr),warn=hr>100;x.strokeStyle=warn?'#ff6b6b':'#5ef08a';x.lineWidth=2;x.beginPath();const per=60/hr;for(let i=0;i<=160;i++){const tt=t-(160-i)*.012,ph=(tt%per)/per;let y=55;if(ph<.04)y=55-30*Math.sin(ph/.04*Math.PI);else if(ph>.3&&ph<.42)y=55-6*Math.sin((ph-.3)/.12*Math.PI);x.lineTo(i*1.0+6,y);}x.stroke();
  x.fillStyle=warn?'#ff6b6b':'#5ef08a';x.font='bold 30px sans-serif';x.fillText(hr,190,50);x.font='12px sans-serif';x.fillText('HR',190,18);
  x.fillStyle='#6fd3ff';x.font='bold 24px sans-serif';x.fillText(SG.spo2+'%',10,120);x.font='12px sans-serif';x.fillText('SpO2',10,95);
  x.fillStyle='#f2f5f3';x.font='bold 22px sans-serif';x.fillText(SG.bp[0]+'/'+SG.bp[1],120,120);x.font='12px sans-serif';x.fillText('BP',120,95);x.fillStyle='#8a9a9e';x.fillText('game monitor',150,150);SG.monTex.needsUpdate=true;}
function sgMonDom(){const el=$q(GF.root,'.sgMon');if(el)el.innerHTML=SG.mon?`<b>Monitor</b> ${GAMEONLY()} Heart rate <b class="${SG.hr>100?'warn':''}">${Math.round(SG.hr)}</b> · Oxygen <b>${SG.spo2}%</b> · Blood pressure <b>${SG.bp[0]}/${SG.bp[1]}</b>`:'<b>Monitor</b> off';}
/* ---- feedback ---- */
function sgBad(msg){SG.mist++;SG.pts=Math.max(0,SG.pts-(KID()?5:10));K.snd.play(KID()?'bad':'buzz');buzz(120);SG.shake=.35;SG.hrT=Math.min(130,SG.hrT+18);if(SG.mon)K.snd.tone(880,.12,{vol:.04});
  const p=$q(GF.root,'.sgPanel');p.classList.remove('sgFlash');void p.offsetWidth;p.classList.add('sgFlash');const ov=SG.s&&SG.s.box&&$q(SG.s.box,'.kov');if(ov){ov.classList.remove('sgRed');void ov.offsetWidth;ov.classList.add('sgRed');}
  sgFb(`<span class="sgNo">${esc(msg)}</span>`);sgHud();setTimeout(()=>{SG.hrT=SG.asleep?64:76;},3000);}
function sgFb(h){const f=$q(GF.root,'.sgFb');if(f)f.innerHTML=h;}
function sgHud(){const h=$q(GF.root,'.sgHud');if(!h)return;const sec=Math.round((performance.now()-SG.t0)/1000),st=SG.steady.length?Math.round(SG.steady.reduce((a,b)=>a+b,0)/SG.steady.length):null;
  h.innerHTML=`<span><b>${SG.pts}</b> points</span><span>${SG.mist} ${SG.mist===1?'mistake':'mistakes'}</span>${KID()?'':`<span class="sgTime">${sec} s</span>`}${st==null?'':`<span>Steady hand <i class="sgMeter"><i style="width:${st}%"></i></i> ${st}%</span>`}`;}
/* ---- the step engine ---- */
function sgSteps(){const ol=$q(GF.root,'.sgSteps');ol.innerHTML=SG.steps.map((st,i)=>`<li class="${i<SG.i?'done':i===SG.i?'on':''}" ${i===SG.i?'aria-current="step"':''}>${esc(st.t)}</li>`).join('');}
function sgGo(i){SG.i=i;SG.cd=SG.cm=SG.cu=null;const st=SG.steps[i];sgSteps();$q(GF.root,'.sgT').textContent=`Step ${i+1} of ${SG.steps.length}: ${st.t}`;$q(GF.root,'.sgI').innerHTML=st.i||'';sgFb('');$q(GF.root,'.sgFact').innerHTML='';$q(GF.root,'.sgNextRow').hidden=true;
  const play=$q(GF.root,'.sgPlay');play.innerHTML='';st.run(play);sgHud();}
function sgPass(pts,fact,short){SG.pts+=pts;K.snd.play('good');buzz(30);sgHud();sgFb(`<span class="sgOk">Done: +${pts} points.</span>`);if(fact)$q(GF.root,'.sgFact').innerHTML=fact;if(short)K.toast(short);
  const nr=$q(GF.root,'.sgNextRow');nr.hidden=false;const b=$q(nr,'button');b.textContent=SG.i<SG.steps.length-1?'Next step':'See the score';b.focus();}
function sgNext(){if(SG.i<SG.steps.length-1)sgGo(SG.i+1);else sgDone();}
function sgDone(){const sec=(performance.now()-SG.t0)/1000,goal=({op:240,inj:90,iv:110}[SG.mode])||LV[SG.mode].goal,timeB=KID()?0:Math.max(0,Math.round(goal-sec)),st=SG.steady.length?Math.round(SG.steady.reduce((a,b)=>a+b,0)/SG.steady.length):0,stB=Math.round(st/5),pts=SG.pts+timeB+stB;
  $q(GF.root,'.sgT').textContent='Case finished';$q(GF.root,'.sgI').innerHTML='';$q(GF.root,'.sgNextRow').hidden=true;$q(GF.root,'.sgFact').innerHTML='';
  $q(GF.root,'.sgPlay').innerHTML=`<div class="kcard"><p><b>${esc(cur().name)}</b>: ${SG.pts} points from the steps${timeB?`, a time bonus of ${timeB}`:''}${stB?`, a steady-hand bonus of ${stB}`:''}. <b>${pts} points</b>, with ${SG.mist} ${SG.mist===1?'mistake':'mistakes'}.</p>
    <div class="krow"><button type="button" class="btn sgEnd">${GF.turn===GF.players.length-1&&GF.round>=GF.rounds-1?'See who won':'Next turn'}</button></div></div>`;K.snd.play('great');
  $q(GF.root,'.sgEnd').onclick=()=>{if(endTurn(pts))sgStart(SG.mode);};$q(GF.root,'.sgEnd').focus();}
/* ---- a 2D close-up canvas for the hands-on parts ---- */
function sgCanvas(play,h){const wrap=document.createElement('div');wrap.className='sgCvWrap';play.append(wrap);const c=document.createElement('canvas');c.className='sgCv';c.setAttribute('aria-hidden','true');wrap.append(c);
  const W=Math.max(260,Math.min(wrap.clientWidth||play.clientWidth||320,560)),dpr=Math.min(2,devicePixelRatio||1);c.width=W*dpr;c.height=h*dpr;c.style.width=W+'px';c.style.height=h+'px';const x=c.getContext('2d');x.scale(dpr,dpr);
  const pos=e=>{const r=c.getBoundingClientRect();return [e.clientX-r.left,e.clientY-r.top];};let down=false;
  c.addEventListener('pointerdown',e=>{down=true;try{c.setPointerCapture(e.pointerId);}catch(_){}if(SG.cd)SG.cd(...pos(e));});c.addEventListener('pointermove',e=>{if(down&&SG.cm)SG.cm(...pos(e));});
  c.addEventListener('pointerup',e=>{if(!down)return;down=false;if(SG.cu)SG.cu(...pos(e));});c.addEventListener('pointercancel',()=>{down=false;if(SG.cu)SG.cu(-1,-1);});return {c,x,W,H:h};}
function sgSkin(x,W,H){const g=x.createLinearGradient(0,0,0,H);g.addColorStop(0,'#e2b493');g.addColorStop(1,'#d39f7d');x.fillStyle=g;x.fillRect(0,0,W,H);x.fillStyle='#2f7f7a';x.fillRect(0,0,W,16);x.fillRect(0,H-16,W,16);}
const btn=(cls,t,extra)=>`<button type="button" class="btn ${cls}" ${extra||''}>${esc(t)}</button>`;
function sgChoice(play,opts,ok,onOk,badMsg){const sh_=sh(opts);play.insertAdjacentHTML('beforeend',`<div class="sgOpts">${sh_.map(o=>`<button type="button" class="btn" data-o="${esc(o)}">${esc(o)}</button>`).join('')}</div>`);
  $q(play,'.sgOpts').addEventListener('click',e=>{const b=e.target.closest('button[data-o]');if(!b||b.disabled)return;if(ok(b.dataset.o)){$a(play,'.sgOpts button').forEach(x=>x.disabled=true);b.classList.add('ok');onOk(b.dataset.o);}else{b.classList.add('no');b.disabled=true;sgBad(typeof badMsg==='function'?badMsg(b.dataset.o):badMsg);}});}
function sgHold(play,label,secs,onDone,o={}){play.insertAdjacentHTML('beforeend',`<div class="sgHoldRow"><button type="button" class="btn sgHoldB">${esc(label)}</button><span class="sgBar"><i></i></span></div>`);
  const b=$q(play,'.sgHoldB'),bar=$q(play,'.sgBar i');let t=0,on=false,last=0,done=false;const step=now=>{if(!on||done)return;t+=(now-last)/1000;last=now;bar.style.width=clamp(t/secs*100,0,100)+'%';if(o.tick)o.tick(t);if(t>=secs){done=true;on=false;b.disabled=true;onDone();return;}requestAnimationFrame(step);};
  const go=()=>{if(done||on)return;on=true;last=performance.now();if(o.start)o.start();requestAnimationFrame(step);},stop=()=>{if(!on)return;on=false;if(o.stop)o.stop(t);};
  b.addEventListener('pointerdown',e=>{e.preventDefault();go();});b.addEventListener('pointerup',stop);b.addEventListener('pointerleave',stop);b.addEventListener('pointercancel',stop);
  b.addEventListener('keydown',e=>{if(e.key===' '||e.key==='Enter'){e.preventDefault();go();}});b.addEventListener('keyup',e=>{if(e.key===' '||e.key==='Enter')stop();});b.addEventListener('contextmenu',e=>e.preventDefault());return {get t(){return t;},set t(v){t=v;}};}
/* ---- the full operation ---- */
function sgCase(){const name=sh(NAMES)[0],dob=`${1+Math.random()*27|0} ${['Jan','Mar','May','Jul','Sep','Nov'][Math.random()*6|0]} ${1950+Math.random()*55|0}`;return {name,dob,what:'Practice operation: lower right belly'};}
function sgOp(){const C_=sgCase();SG.case=C_;return [
 {t:'Wash hands',i:'Hold the button to scrub your hands and forearms. Keep scrubbing until the bar is full.',run(p){sgHold(p,'Hold to scrub',KID()?4:7,()=>sgPass(50,sgFact('A surgical scrub with antimicrobial soap takes about 2 to 6 minutes; scrubbing 10 minutes or more adds nothing and irritates the skin. Keep the hands higher than the elbows. (The game scrub is shorter.)','scrub'),'Hands above the elbows!'));}},
 {t:'Gloves',i:'Which gloves go on now?',run(p){sgChoice(p,['Sterile gloves','Garden gloves','Winter mittens'],o=>o==='Sterile gloves',()=>sgPass(30,sgFact('Sterile gloves go on only after the scrub is finished.','scrub')),'Those are not sterile. Only sterile gloves can touch the operating area.');}},
 {t:'Wristband check',i:'',run(p){p.innerHTML=`<div class="sgBand" aria-label="Patient wristband">Wristband: <b>${esc(C_.name)}</b> · born <b>${esc(C_.dob)}</b></div><p>Which chart belongs to this patient? Check two things: the name <i>and</i> the birth date.</p>`;
   const other=sh(NAMES.filter(n=>n!==C_.name))[0],ok=`${C_.name}, born ${C_.dob}: ${C_.what}`,o1=`${C_.name}, born ${C_.dob.replace(/\d{4}$/,y=>+y+3)}: ${C_.what}`,o2=`${other}, born ${C_.dob}: ${C_.what}`;
   sgChoice(p,[ok,o1,o2],o=>o===ok,()=>{sgPass(40,sgFact('Use at least two patient identifiers to confirm who the patient is, then mark the site. Before the first cut the team takes a time-out to agree on the patient, the site and the procedure.','safe'),'Two identifiers checked');},o=>o===o1?'The name matches but the birth date does not. Wrong chart.':'The birth date matches but the name does not. Wrong chart.');}},
 {t:'Anesthesia',i:'Put the mask on and start the monitor. The patient goes to sleep.',run(p){p.innerHTML=btn('sgAn','Put on the mask and start the monitor');$q(p,'.sgAn').onclick=e=>{e.target.disabled=true;SG.mon=true;SG.asleep=true;SG.hrT=64;sgMonDom();sgLook('cut',1.4);
   sgPass(30,sgFact('The safety checklist has three pauses: sign-in when the patient comes into the room, before anesthesia; a time-out before the first cut; and sign-out after the procedure, before the patient leaves the room.','safe')+`<span class="sgSrc">${GAMEONLY()} The monitor in this game shows made-up heart rate, oxygen and blood pressure numbers.</span>`,'The patient is asleep');};}},
 {t:'Clean the skin',i:'Paint the antiseptic over the whole circle. Start in the middle and work outward.',run(p){const {c,x,W,H}=sgCanvas(p,220),cx=W/2,cy=H/2,R=Math.min(W,H)*.34,cells=[],N=18;let first=null,painted=0,done=false;
   for(let i=0;i<N;i++)for(let j=0;j<N;j++){const px=cx-R+(i+.5)*2*R/N,py=cy-R+(j+.5)*2*R/N;if(Math.hypot(px-cx,py-cy)<=R)cells.push({px,py,on:false});}
   const draw=()=>{sgSkin(x,W,H);x.fillStyle='rgba(160,92,40,.55)';for(const q of cells)if(q.on){x.beginPath();x.arc(q.px,q.py,R/N*1.25,0,7);x.fill();}x.setLineDash([6,6]);x.strokeStyle='#6b3d22';x.lineWidth=2;x.beginPath();x.arc(cx,cy,R,0,7);x.stroke();x.setLineDash([]);
     x.fillStyle='#4a2a14';x.beginPath();x.arc(cx,cy,3,0,7);x.fill();x.font='13px sans-serif';x.fillText(Math.round(painted/cells.length*100)+'% painted',8,34);};
   const paint=(X,Y)=>{if(done)return;if(!first)first=[X,Y];const r=R/N*2.2;for(const q of cells)if(!q.on&&Math.hypot(q.px-X,q.py-Y)<r){q.on=true;painted++;}draw();
     if(painted/cells.length>=(KID()?.75:.88)){done=true;const mid=Math.hypot(first[0]-cx,first[1]-cy)<R*.4;sgPass(mid?60:40,sgFact('Clean the skin with antiseptic in circles that grow outward from the site, then let it dry completely.','iv')+(mid?'':' <i>Tip: start at the middle next time for 20 more points.</i>'),'Skin is clean');}};
   SG.cd=paint;SG.cm=paint;draw();let ring=0;p.insertAdjacentHTML('beforeend',btn('sgRing','Paint the next ring (buttons)'));$q(p,'.sgRing').onclick=()=>{ring++;const rr=R*ring/4;for(let a=0;a<6.3;a+=.2)paint(cx+Math.cos(a)*rr*.9,cy+Math.sin(a)*rr*.9);if(ring===1)paint(cx,cy);};}},
 {t:'Time-out and the first cut',i:'First the time-out: tap each check. Then draw the scalpel along the dotted line in one smooth stroke, from the green dot.',run(p){
   p.innerHTML=`<div class="sgChecks">${['The right patient','The right site','The right procedure'].map(t=>`<label class="sgChk"><input type="checkbox"> ${esc(t)}</label>`).join('')}</div>`;
   const go=()=>{if($a(p,'.sgChecks input').some(i=>!i.checked))return;$q(p,'.sgChecks').remove();sgCut(p);};$a(p,'.sgChecks input').forEach(i=>i.addEventListener('change',go));}},
 {t:'Retractor',i:'Open the retractor until the cut is held open in the green band. Too wide stretches the tissue.',run(p){const {x,W,H}=sgCanvas(p,180),lo=KID()?40:55,hi=KID()?85:75;
   p.insertAdjacentHTML('beforeend',`<label class="sgRange">Open the retractor <input type="range" min="0" max="100" value="0" class="sgRet" aria-label="How wide the retractor is open"></label>${btn('sgRetOk','Hold it here')}`);const r=$q(p,'.sgRet');
   const draw=()=>{const v=+r.value,o=v/100*36;sgSkin(x,W,H);x.fillStyle='#8a3b3b';x.beginPath();x.ellipse(W/2,H/2,W*.3,Math.max(1.5,o),0,0,7);x.fill();x.fillStyle='#cfd6da';x.fillRect(W/2-26,H/2-o-14,52,8);x.fillRect(W/2-26,H/2+o+6,52,8);
     x.fillStyle=v>=lo&&v<=hi?'#5ef08a':'#ffd166';x.font='13px sans-serif';x.fillText(`Open ${v}% (aim for ${lo}–${hi}%)`,8,34);};r.addEventListener('input',draw);draw();
   $q(p,'.sgRetOk').onclick=()=>{const v=+r.value;if(v>=lo&&v<=hi){$q(p,'.sgRetOk').disabled=true;r.disabled=true;sgPass(40,sgFact(TOOL('retractor').d,'tools'),'Clear view');}else sgBad(v>hi?'Too wide: that stretches the tissue.':'Not open enough to see.');};}},
 {t:'The procedure',i:'The surgeon asks for tools. Pick the right one (or tap it on the tray).',run(p){const tasks=sh([['Grasp a small vessel that will be tied off','hemostat'],['Cut the suture','scissors'],['Gently hold the tissue (it should not lock)','forceps'],['Hold the opening wider','retractor']]).slice(0,KID()?3:4);let k=0;
   const ask=()=>{const [q,want]=tasks[k];p.innerHTML=`<p class="sgAsk">“${esc(q)}”</p>`;const opts=['hemostat','scissors','forceps','retractor','scalpel','needle'].map(id=>TOOL(id).t);
     SG.toolTap=id=>{const b=$a(p,'.sgOpts button').find(x=>x.dataset.o===TOOL(id).t);if(b)b.click();};
     sgChoice(p,opts,o=>o===TOOL(want).t,()=>{SG.pts+=20;K.snd.play('good');sgHud();$q(GF.root,'.sgFact').innerHTML=sgFact('<b>'+esc(TOOL(want).t)+':</b> '+TOOL(want).d,TOOL(want).k);k++;if(k<tasks.length)setTimeout(ask,900);else{SG.toolTap=null;sgPass(20,null,'All the right tools');}},o=>`Not the ${o.toLowerCase()}. Read what the surgeon needs.`);};ask();}},
 {t:'Stitches',i:'Close the cut: tap the stitch points in order, 1 first, with the needle holder.',run(p){const n=KID()?5:7,{x,W,H}=sgCanvas(p,180),pts=[...Array(n)].map((_,i)=>[W*.2+W*.6*i/(n-1),H/2+Math.sin(i/(n-1)*Math.PI)*-8]);let k=0;
   const draw=()=>{sgSkin(x,W,H);x.strokeStyle='#8a3b3b';x.lineWidth=3;x.beginPath();x.moveTo(W*.18,H/2);x.quadraticCurveTo(W/2,H/2-16,W*.82,H/2);x.stroke();
     pts.forEach(([a,b],i)=>{if(i<k){x.strokeStyle='#2b6fb0';x.lineWidth=2.5;x.beginPath();x.moveTo(a-5,b-12);x.lineTo(a+5,b+12);x.stroke();}else{x.fillStyle=i===k?'#ffd166':'#f2f5f3';x.beginPath();x.arc(a,b-22,11,0,7);x.fill();x.fillStyle='#1b262c';x.font='bold 12px sans-serif';x.textAlign='center';x.fillText(i+1,a,b-18);x.textAlign='left';}});};
   const tap=i=>{if(i===k){k++;K.snd.tone(520+k*30,.05,{vol:.04});draw();if(k===n){$a(p,'.sgStB').forEach(b=>b.disabled=true);sgPass(60,sgFact(TOOL('needle').d,'tools'),'Closed neatly');}}else sgBad('Stitch them in order, starting at '+(k+1)+'.');};
   SG.cd=(X,Y)=>{const i=pts.findIndex(([a,b])=>Math.hypot(a-X,b-22-Y)<18);if(i>=0)tap(i);};draw();
   p.insertAdjacentHTML('beforeend',`<div class="krow sgStRow">${pts.map((_,i)=>`<button type="button" class="btn sgStB" data-i="${i}" aria-label="Stitch point ${i+1}">${i+1}</button>`).join('')}</div>`);$q(p,'.sgStRow').addEventListener('click',e=>{const b=e.target.closest('.sgStB');if(b)tap(+b.dataset.i);});}},
 {t:'Recovery room',i:'The operation is over. Wake the patient and take them to the recovery room.',run(p){p.innerHTML=btn('sgWake','Wake the patient');$q(p,'.sgWake').onclick=e=>{e.target.disabled=true;SG.asleep=false;SG.hrT=78;sgFly(new V3(1.9,2.0,1.4),new V3(0,1.0,0),1.2);sgMark(null);
   sgPass(40,sgFact('Sign-out happens after the procedure and before the patient leaves the operating room.','safe'),'Off to recovery');};}}];}
function sgCut(p){const {x,W,H}=sgCanvas(p,200),tol=KID()?22:12,A=[W*.18,H*.55],Bp=[W*.82,H*.45],ctrl=[W*.5,H*.38],N=60,line=[...Array(N+1)].map((_,i)=>{const t=i/N,u=1-t;return [u*u*A[0]+2*u*t*ctrl[0]+t*t*Bp[0],u*u*A[1]+2*u*t*ctrl[1]+t*t*Bp[1]];});
  let path=[],cutting=false,done=false;const near=(X,Y)=>{let bd=1e9,bi=0;line.forEach(([a,b],i)=>{const d=Math.hypot(a-X,b-Y);if(d<bd){bd=d;bi=i;}});return [bd,bi];};
  const draw=()=>{sgSkin(x,W,H);x.setLineDash([5,6]);x.strokeStyle='#5a2a6e';x.lineWidth=2;x.beginPath();line.forEach(([a,b],i)=>i?x.lineTo(a,b):x.moveTo(a,b));x.stroke();x.setLineDash([]);
    x.fillStyle='#2e9b5f';x.beginPath();x.arc(A[0],A[1],7,0,7);x.fill();if(path.length){x.strokeStyle='#8a2f2f';x.lineWidth=3;x.beginPath();path.forEach(([a,b],i)=>i?x.lineTo(a,b):x.moveTo(a,b));x.stroke();}};
  const finish=(score,steady)=>{done=true;SG.steady.push(steady);sgHud();$a(p,'.sgCutB').forEach(b=>b.disabled=true);sgPass(score,sgFact(TOOL('scalpel').d,'tools'),score>=80?'Clean cut!':'Cut made');};
  SG.cd=(X,Y)=>{if(done)return;if(Math.hypot(X-A[0],Y-A[1])>tol*1.6){sgFb('Start the cut on the green dot.');return;}cutting=true;path=[[X,Y]];draw();};
  SG.cm=(X,Y)=>{if(!cutting||done)return;path.push([X,Y]);const [d]=near(X,Y);if(d>tol*2){cutting=false;path=[];draw();sgBad('The scalpel left the guide line. Try again from the green dot.');return;}draw();};
  SG.cu=()=>{if(!cutting||done)return;cutting=false;const [,bi]=near(...path[path.length-1]);if(bi<N*.92){sgFb('Keep going all the way to the end of the line.');path=[];draw();return;}
    const ds=path.map(q=>near(...q)[0]),mean=ds.reduce((a,b)=>a+b,0)/ds.length;let jit=0;for(let i=2;i<ds.length;i++)jit+=Math.abs(ds[i]-2*ds[i-1]+ds[i-2]);jit/=Math.max(1,ds.length-2);
    finish(Math.round(clamp(100-mean/tol*70,30,100)),Math.round(clamp(100-jit*12,0,100)));};
  draw();p.insertAdjacentHTML('beforeend',btn('sgCutB','Cut with buttons instead (steady, fewer points)'));let k=0;$q(p,'.sgCutB').onclick=()=>{k++;path=line.slice(0,Math.round(N*k/5)+1);draw();if(k>=5)finish(60,70);};}
/* ---- the injection case ---- */
const ROUTES={im:{t:'Into a muscle',ab:'IM',sites:[['deltoid','Upper arm muscle (deltoid)'],['thigh','Outer middle of the thigh']],bad:[['belly','Belly fat, 5 cm from the navel']],
   ang:a=>Math.abs(a-90)<=(KID()?12:5),angT:'90°',fact:'A shot into a muscle goes in at a 90° angle, straight in, with a quick movement. Medicine is pushed slowly, about 10 seconds for each millilitre.',k:['im','imMP']},
 sq:{t:'Under the skin',ab:'SQ',sites:[['belly','Belly fat, 5 cm from the navel'],['armback','Back of the upper arm']],bad:[['thigh','Deep in the thigh muscle']],
   ang:a=>a>=(KID()?40:45)&&a<=90,angT:'45° to 90°',fact:'A shot under the skin goes into the fatty layer at 45° to 90°: 90° when there is enough fat, 45° when there is little. Pinch the skin first.',k:['sq','sqOS']},
 iv:{t:'Into a vein',ab:'IV',sites:[['elbow','Vein at the bend of the elbow']],bad:[['deltoid','Upper arm muscle (deltoid)']],
   ang:a=>a>=(KID()?8:10)&&a<=(KID()?35:30),angT:'10° to 30°',fact:'A needle or catheter goes into a vein at a shallow angle, about 10° to 30°.',k:'iv'}};
function sgInj(){const route=sh(Object.keys(ROUTES))[0],R=ROUTES[route],med=sh(MEDS)[0],u=1+Math.random()*3|0;SG.order={route,med,u};SG.mon=true;SG.asleep=false;SG.hrT=78;
  return [
 {t:'Read the order',i:`<div class="sgOrder">Order: <b>${esc(med)}</b>, ${u} game ${u>1?'units':'unit'} ${GAMEONLY()}, given <b>${KID()?esc(R.t.toLowerCase()):R.ab}</b>.</div>${KID()?'':'<p>What does the order\'s abbreviation mean?</p>'}${KID()?'<p>How is this medicine given?</p>':''}`,run(p){sgChoice(p,Object.values(ROUTES).map(r=>r.t),o=>o===R.t,()=>sgPass(30,`<p>${R.ab} = ${esc(R.t.toLowerCase())}. ${esc(med)} is a made-up medicine name for this game.</p>`),'That is not how this order says to give it.');}},
 {t:'Pick the syringe',i:'Three syringes are ready. Pick the one with the right medicine.',run(p){const others=sh(MEDS.filter(m=>m!==med)).slice(0,2);sgChoice(p,[med,...others].map(m=>`Syringe labelled ${m}`),o=>o===`Syringe labelled ${med}`,()=>sgPass(30,sgFact('Before giving a shot, check you have the right medicine and the right amount.',['imMP'])),'Wrong medicine! Always read the label.');}},
 {t:'Pick the site',i:'Where does this shot go?',run(p){const opts=[...R.sites,...R.bad];sgChoice(p,opts.map(o=>o[1]),o=>R.sites.some(s=>s[1]===o),o=>{const s=opts.find(q=>q[1]===o)[0];sgLook(s,.8);sgPass(30,route==='im'?sgFact('For a shot into a muscle, use the thigh (the middle third) or the upper arm. A shot in the wrong place could hit a nerve or a blood vessel.','imMP'):route==='sq'?sgFact('Under-the-skin sites include the back of the upper arm and the belly, at least 5 cm from the navel.','sqOS'):sgFact('Common sites for a needle into a vein include the forearm and the bend of the elbow.','ivSP'));},'That site is not right for this kind of shot.');}},
 {t:'Set the needle angle',i:'Turn the dial to the angle for this shot, then press Insert.',run(p){sgAngle(p,R.ang,()=>sgPass(50,sgFact(R.fact,R.k),'Right angle: '+R.angT),route);}},
 {t:'Give the medicine',i:'Hold the plunger button and push slowly until the bar is full.',run(p){sgHold(p,'Hold to push the plunger',KID()?2.5:4,()=>sgPass(40,sgFact('Pull the needle straight out, press a cotton ball on the spot, and put the needle in a sharps container, never back in its cap.','imMP'),'Medicine given'));}}];}
function sgAngle(p,ok,onOk,route){const {x,W,H}=sgCanvas(p,170);p.insertAdjacentHTML('beforeend',`<label class="sgRange">Needle angle <input type="range" min="0" max="90" value="45" class="sgAng" aria-label="Needle angle in degrees"></label><output class="sgAngV">45°</output>${btn('sgIns','Insert')}`);
  const r=$q(p,'.sgAng'),draw=()=>{const a=+r.value*Math.PI/180;x.fillStyle='#e2b493';x.fillRect(0,0,W,H);x.fillStyle='#f0d08a';x.fillRect(0,40,W,40);x.fillStyle='#b5524a';x.fillRect(0,80,W,H-80);if(route==='iv'){x.fillStyle='#4b5fa8';x.beginPath();x.ellipse(W/2+30,58,40,9,0,0,7);x.fill();}
    x.fillStyle='#1b262c';x.font='12px sans-serif';x.fillText('skin',6,34);x.fillText('fat',6,62);x.fillText('muscle',6,100);const L=110,ox=W/2,oy=36;x.strokeStyle='#cfd6da';x.lineWidth=3;x.beginPath();x.moveTo(ox-Math.cos(a)*L,oy-Math.sin(a)*L);x.lineTo(ox,oy);x.stroke();
    x.strokeStyle='#eef6ff';x.lineWidth=12;x.beginPath();x.moveTo(ox-Math.cos(a)*L,oy-Math.sin(a)*L);x.lineTo(ox-Math.cos(a)*(L-60),oy-Math.sin(a)*(L-60));x.stroke();$q(p,'.sgAngV').textContent=r.value+'°';};r.addEventListener('input',draw);draw();
  $q(p,'.sgIns').onclick=()=>{if(ok(+r.value)){$q(p,'.sgIns').disabled=true;r.disabled=true;onOk();}else sgBad(`${r.value}° is not right for this shot.`);};}
/* ---- the IV saline case ---- */
const VEINS=[{id:'ceph',t:'Straight part of the vein on the thumb side',ok:true,pts:[[.2,.3],[.55,.28]]},{id:'bas',t:'Straight part of the vein on the little-finger side',ok:true,pts:[[.2,.72],[.55,.75]]},
 {id:'fork',t:'Where two veins join',ok:false,why:'Valves often sit near branch points. Pick a straight, unbranched part.',pts:[[.66,.45],[.74,.52]]},{id:'art',t:'The vessel that pulses',ok:false,why:'A pulse means an artery, not a vein.',pts:[[.3,.52],[.6,.52]],art:true}];
function sgIV(){SG.mon=true;SG.asleep=false;SG.hrT=80;const rate=KID()?40:20+Math.random()*50|0;SG.rate=rate;return [
 {t:'Tourniquet',i:'Put the tourniquet on the upper arm so the veins fill up.',run(p){p.innerHTML=btn('sgTq','Put on the tourniquet');$q(p,'.sgTq').onclick=e=>{e.target.disabled=true;sgLook('forearm',.8);sgPass(20,sgFact('A tourniquet put on above the site fills the veins so they are easier to find.','ivSP'),'Veins filling');};}},
 {t:'Find a good vein',i:'Tap “Look” to make the veins glow, then pick a good place for the IV.',run(p){const {x,W,H}=sgCanvas(p,190);let look=false,t0=performance.now();p.insertAdjacentHTML('beforeend',btn('sgLookB','Look')+`<div class="sgOpts">${VEINS.map(v=>`<button type="button" class="btn" data-v="${v.id}">${esc(v.t)}</button>`).join('')}</div>`);
   const draw=()=>{if(!x.canvas.isConnected)return;x.fillStyle='#14191c';x.fillRect(0,0,W,H);x.fillStyle='#d9a882';x.beginPath();x.ellipse(W/2,H/2,W*.46,H*.42,0,0,7);x.fill();const ph=(performance.now()-t0)/1000;
     for(const v of VEINS){const [a,b]=v.pts;x.strokeStyle=v.art?`rgba(200,60,60,${look?.5+.4*Math.abs(Math.sin(ph*6)):.15})`:look?'rgba(80,120,230,.95)':'rgba(80,110,170,.35)';x.lineWidth=look?7:5;x.beginPath();x.moveTo(a[0]*W,a[1]*H);x.lineTo(b[0]*W,b[1]*H);x.stroke();}
     if(look){x.strokeStyle='rgba(80,120,230,.95)';x.lineWidth=6;x.beginPath();x.moveTo(.55*W,.28*H);x.quadraticCurveTo(.66*W,.4*H,.74*W,.52*H);x.moveTo(.55*W,.75*H);x.quadraticCurveTo(.66*W,.6*H,.74*W,.52*H);x.lineTo(.9*W,.5*H);x.stroke();}
     x.fillStyle='#f2f5f3';x.font='12px sans-serif';x.fillText('wrist',8,H/2);x.fillText('elbow',W-44,H/2-12);requestAnimationFrame(draw);};draw();
   $q(p,'.sgLookB').onclick=()=>{look=!look;};SG.cd=(X,Y)=>{let best=null,bd=22;for(const v of VEINS){const [a,b]=v.pts,ax=a[0]*W,ay=a[1]*H,bx=b[0]*W,by=b[1]*H,t=clamp(((X-ax)*(bx-ax)+(Y-ay)*(by-ay))/((bx-ax)**2+(by-ay)**2),0,1),d=Math.hypot(ax+t*(bx-ax)-X,ay+t*(by-ay)-Y);if(d<bd){bd=d;best=v;}}if(best)$q(p,`[data-v="${best.id}"]`).click();};
   $q(p,'.sgOpts').addEventListener('click',e=>{const b=e.target.closest('button[data-v]');if(!b||b.disabled)return;const v=VEINS.find(q=>q.id===b.dataset.v);if(v.ok){$a(p,'.sgOpts button').forEach(q=>q.disabled=true);b.classList.add('ok');sgPass(look?40:30,sgFact('Good veins are straight and unbranched, and feel spongy without a pulse. A pulse means an artery.','ivSP'),'Good vein');}else{b.classList.add('no');b.disabled=true;sgBad(v.why);}});}},
 {t:'Insert the catheter',i:'Set a low angle, then press Insert.',run(p){sgAngle(p,ROUTES.iv.ang,()=>sgPass(40,sgFact(ROUTES.iv.fact,'iv'),'Low and slow'),'iv');}},
 {t:'Watch for the flash',i:'Hold the button to slide the needle in. Let go as soon as blood shows in the flash chamber.',run(p){let flashAt=1.2+Math.random()*1.3,seen=false;p.insertAdjacentHTML('beforeend','<div class="sgFlashCh" aria-live="polite">Flash chamber: empty</div>');const fc=$q(p,'.sgFlashCh');
   const h=sgHold(p,'Hold to advance the needle',99,()=>{},{tick:t=>{if(!seen&&t>=flashAt){seen=true;fc.textContent='Flash chamber: BLOOD! Let go now.';fc.classList.add('on');K.snd.tone(660,.08,{vol:.05});}if(seen&&t>flashAt+(KID()?1.2:.7)){h.t=0;seen=false;flashAt=1.2+Math.random()*1.3;fc.textContent='Flash chamber: empty';fc.classList.remove('on');sgBad('Too far: the needle went through the vein. Pull back and try again.');}},
     stop:t=>{if(seen){$q(p,'.sgHoldB').disabled=true;fc.textContent='Flash chamber: blood. The tip is in the vein.';sgPass(50,sgFact('When the needle tip enters the vein, dark red blood appears in the flash chamber, and you stop advancing.','iv'),'In the vein!');}else if(t>.15){h.t=0;sgFb('No flash yet: the tip is not in the vein. Hold again.');}}});}},
 {t:'Hang the saline',i:'Take the tourniquet off, then hang the right bag.',run(p){sgChoice(p,['0.9% saline (normal saline)','Plain water','A bag of '+sh(MEDS)[0]],o=>/^0\.9%/.test(o),()=>{SG.bag.visible=SG.chamber.visible=SG.tube.visible=true;sgPass(30,sgFact('Normal saline is 0.9% sodium chloride. It replaces lost fluid, and it is used to flush IV lines.','saline'),'Bag hung');},'That is not the bag for an IV drip.');}},
 {t:'Set the drip rate',i:`The order is <b>${rate}</b> game drops a minute ${GAMEONLY()}. Set the roller clamp, then press Check.`,run(p){p.insertAdjacentHTML('beforeend',`<label class="sgRange">Drip rate <input type="range" min="0" max="120" value="0" class="sgDrip" aria-label="Drip rate in game drops a minute"></label><output class="sgDripV">0 a minute</output>${btn('sgDripOk','Check')}`);
   const r=$q(p,'.sgDrip');r.addEventListener('input',()=>{SG.drip=+r.value;$q(p,'.sgDripV').textContent=r.value+' a minute';});sgLook('forearm',1.6);
   $q(p,'.sgDripOk').onclick=()=>{const v=+r.value,tol=KID()?12:5;if(Math.abs(v-rate)<=tol){r.disabled=true;$q(p,'.sgDripOk').disabled=true;sgPass(50,`<p>Drops fall in the drip chamber and the saline runs down the tube into the vein. ${GAMEONLY()} Real drip rates are set by the care team.</p>`,'Dripping nicely');}else sgBad(v<rate?'Too slow for the order.':'Too fast for the order.');};}}];}
/* ---- Surgery Game levels (plan round K): bones and organs (lift out along a tunnel, then put back), nerves (trace), vessels (clamp, cut, tie) ---- */
const HEART=/^(wall|cavity) of .*(ventricle|atrium)|^heart (left|right) ventricle$|cardiac atrium$/i;
const FKID=/^(kidney capsule|outer cortex of kidney|hilum of kidney|renal (column|pyramid|papilla|pelvis)|(major|minor) calyx)$/i;   // her kidney parts carry no left or right in their names: split by side
const LV={
 bones:{layer:'skel',t:'Bones',goal:200,items:[[/^right patella$/i,'Kneecap (patella)'],[/^right clavicle$/i,'Collarbone (clavicle)'],[/^right radius$/i,'Radius (forearm, thumb side)'],[/^right ulna$/i,'Ulna (forearm, little-finger side)'],[/^hyoid bone$/i,'Hyoid bone (in the neck)'],[/^body of sternum$/i,'Breastbone (body of the sternum)'],[/^right fibula$/i,'Fibula (thin lower-leg bone)'],[/^right humerus$/i,'Humerus (upper arm bone)']]},
 organs:{layer:'organs2',t:'Organs',goal:200,items:[[/^stomach$/i,'Stomach'],[/liver/i,'Liver',/ligament|duct/i],[HEART,'Heart'],[/^right kidney$/i,'Right kidney'],[/^left kidney$/i,'Left kidney'],[FKID,'Right kidney',null,-1],[FKID,'Left kidney',null,1],[/^urinary bladder$|^fundus of urinary bladder$/i,'Urinary bladder'],[/^gallbladder$/i,'Gallbladder'],[/^(pancreas|parenchyma of pancreas|(head|neck|body|tail|uncinate process) of pancreas)$/i,'Pancreas'],[/^(vermiform )?appendix$/i,'Appendix']]},
 nerves:{layer:'nerv',t:'Nerves',goal:120,items:[[/^right sciatic nerve/i,'Sciatic nerve'],[/^right median nerve/i,'Median nerve'],[/^right ulnar nerve/i,'Ulnar nerve'],[/^right radial nerve/i,'Radial nerve'],[/^right femoral nerve/i,'Femoral nerve'],[/^right tibial nerve/i,'Tibial nerve']]},
 vessels:{layer:'card',t:'Blood vessels',goal:150,items:[[/^right femoral artery$/i,'Femoral artery (thigh)'],[/^right brachial artery$/i,'Brachial artery (upper arm)'],[/^right radial artery$/i,'Radial artery (forearm)'],[/^right popliteal artery$/i,'Popliteal artery (behind the knee)']]}};
LAYSYS.organs2=['dig','uri','card'];
const TRAY=new V3(.75,1.07,.3);
function sgMeshes(re,ex){const L=[];if(SG.pat)SG.pat.traverse(m=>{const r=m.userData.pick&&m.userData.pick.raw;if(m.isMesh&&r&&re.test(r)&&!(ex&&ex.test(r)))L.push(m);});return L;}
function sgLocalBox(ms){const b=new THREE.Box3();for(const m of ms){const g=m.geometry;if(!g.boundingBox)g.computeBoundingBox();b.union(g.boundingBox.clone().applyMatrix4(m.userData.b0));}return b;}
function sgSetOff(it,d){it.off.copy(d);for(const m of it.ms)m.matrix.makeTranslation(d.x,d.y,d.z).multiply(m.userData.b0);}
function sgCenterW(it){return sgWorld(it.c0.clone().add(it.off));}
function sgReset(){if(SG.pat)SG.pat.traverse(m=>{if(m.isMesh&&m.userData.b0){m.matrix.copy(m.userData.b0);m.visible=true;if(m.material.emissive)m.material.emissive.setRGB(0,0,0);}});if(SG.lv){SG.world.remove(SG.lv);SG.lv.traverse(o=>{if(o.geometry)o.geometry.dispose();if(o.material&&o.material.dispose)o.material.dispose();});}
  SG.lv=new THREE.Group();SG.world.add(SG.lv);SG.hl=null;SG.drag=null;SG.lift=null;SG.trace=null;SG.vx=null;}
// the neighbours of a part: other visible parts whose centres are close
function sgNeigh(it){const c=sgWorld(it.c0),L=[];SG.pat.traverse(m=>{if(!m.isMesh||!m.userData.b0||it.ms.includes(m)||m.material.transparent)return;const g=m.geometry;if(!g.boundingBox)g.computeBoundingBox();const mc=sgWorld(g.boundingBox.getCenter(new V3()).applyMatrix4(m.userData.b0));if(mc.distanceTo(c)<.16)L.push({m,c:mc,name:m.userData.pick.name});});return L;}
function sgFlashMesh(m,c){if(!m||!m.material.emissive)return;m.userData.fl=performance.now()+450;m.material.emissive.set(c||'#ff3040');setTimeout(()=>{if(m.material.emissive)m.material.emissive.setRGB(0,0,0);},450);}
function sgPolyDist(pts,p){let best=1e9,bs=0,acc=0,tot=0;const seg=[];for(let i=1;i<pts.length;i++){const l=pts[i].distanceTo(pts[i-1]);seg.push(l);tot+=l;}
  for(let i=1;i<pts.length;i++){const a=pts[i-1],b=pts[i],ab=b.clone().sub(a),t=clamp(p.clone().sub(a).dot(ab)/ab.lengthSq(),0,1),q=a.clone().add(ab.multiplyScalar(t)),d=q.distanceTo(p);if(d<best){best=d;bs=(acc+t*seg[i-1])/tot;}acc+=seg[i-1];}return [best,bs];}
function sgItems(lv){const L=[];for(const [re,label,ex,sd] of LV[lv].items){let ms=sgMeshes(re,ex);if(sd)ms=ms.filter(m=>sgLocalBox([m]).getCenter(new V3()).x*sd>0);if(!ms.length)continue;const b=sgLocalBox(ms);L.push({re,label,ms,c0:b.getCenter(new V3()),off:new V3(),size:b.getSize(new V3()).length()});}return L;}
/* lift a part out along the tunnel */
function sgLiftStep(it,slot){return {t:'Lift out: '+it.label,i:`Drag the glowing <b>${esc(it.label.toLowerCase())}</b> straight up out of the body along the green tunnel; then it goes on the tray. Do not touch the parts around it.`,run(p){
  const c=sgWorld(it.c0),up=c.clone().add(new V3(0,.33,0)),end=TRAY.clone().add(new V3(-.1+(slot%3)*.1,.05,-.18+Math.floor(slot/3)*.16)),path=[c,up],R=(KID()?.065:SG.mode==='organs'?.032:.04)*Math.max(1,it.size/.25);
  const tun=new THREE.Mesh(new THREE.TubeGeometry(new THREE.LineCurve3(c,up),8,R,12,false),new THREE.MeshBasicMaterial({color:col('#5ef08a'),transparent:true,opacity:.16,depthWrite:false}));SG.lv.add(tun);
  const neigh=sgNeigh(it);SG.hl=it.ms;sgFrame(new THREE.Box3().setFromPoints([c,up]).expandByScalar(.15),new V3(1,.35,.3),.9);let out=false,devs=[],done=false;
  SG.lift={it,path,R,move(w){if(done)return;const [d,s]=sgPolyDist(path,w);devs.push(d/R);if(d>R){if(!out){out=true;let nb=null,bd=1e9;for(const n of neigh){const q=n.c.distanceTo(w);if(q<bd){bd=q;nb=n;}}sgFlashMesh(nb&&nb.m);tun.material.color.set('#ff3040');setTimeout(()=>tun.material.color.set('#5ef08a'),400);sgBad(nb?`You touched the ${nb.name.toLowerCase()}.`:'You left the tunnel.');}}else out=false;
    if(s>.96&&d<R){done=true;finish();}}};
  const finish=(btns)=>{SG.lift=null;SG.drag=null;SG.hl=null;SG.lv.remove(tun);sgSetOff(it,SG.pat.worldToLocal(end.clone()).sub(SG.pat.worldToLocal(c.clone())));const l=K.label(it.label,{size:.035,color:'#f2f5f3',border:'#ffd166',fs:26});l.position.copy(end).add(new V3(0,.07,0));SG.lv.add(l);it.lbl=l;
    const st=btns?60:Math.round(clamp(100-devs.reduce((a,b)=>a+b,0)/Math.max(1,devs.length)*60,0,100));SG.steady.push(st);sgHud();sgPass(btns?25:40,`<p><b>${esc(it.label)}</b> is out and on the tray.</p>`,'Lifted out cleanly');};
  p.innerHTML=btn('sgLiftB','Lift with buttons instead (fewer points)');let k=0;$q(p,'.sgLiftB').onclick=()=>{if(done)return;k++;const pt=c.clone().lerp(up,k/10);sgSetOff(it,SG.pat.worldToLocal(pt.clone()).sub(SG.pat.worldToLocal(c.clone())));if(k>=10){done=true;finish(true);}};}};}
/* put them all back: drag each from the tray to its outline; it snaps when close */
function sgBackStep(items){return {t:'Put them back',i:'Rebuild: drag each part from the tray back to its glowing outline. It snaps into place when it is close.',run(p){let left=items.length;const snapR=KID()?.07:.035;
  const ghosts=items.map(it=>{const g=new THREE.Group();for(const m of it.ms){const q=new THREE.Mesh(m.geometry,new THREE.MeshBasicMaterial({color:col('#ffe08a'),transparent:true,opacity:.4,depthWrite:false}));q.matrixAutoUpdate=false;q.matrix.copy(m.userData.b0);g.add(q);}g.rotation.copy(SG.pat.rotation);g.position.copy(SG.pat.position);SG.lv.add(g);return g;});
  sgFrame(new THREE.Box3().setFromPoints([...items.map(it=>sgWorld(it.c0)),TRAY.clone().add(new V3(0,.08,0))]).expandByScalar(.08),new V3(.15,1,.4),1.05);SG.hl=items.flatMap(it=>it.ms);
  const place=(it,i)=>{sgSetOff(it,new V3());it.back=true;SG.lv.remove(ghosts[i]);if(it.lbl)SG.lv.remove(it.lbl);K.snd.tone(600,.07,{vol:.05});SG.pts+=30;sgHud();left--;const b=$q(p,`[data-b="${i}"]`);if(b)b.disabled=true;SG.hl=items.filter(q=>!q.back).flatMap(q=>q.ms);
    if(!left){SG.back=null;SG.hl=null;sgPass(20,`<p>Every part is back in its place.</p>`,'Rebuilt!');}};
  SG.back={items,check(it){const i=items.indexOf(it);if(it.back)return;const a=sgCenterW(it),b=sgWorld(it.c0);if(Math.hypot(a.x-b.x,a.z-b.z)<snapR)place(it,i);}};
  p.innerHTML=`<div class="krow">${items.map((it,i)=>`<button type="button" class="btn" data-b="${i}">Put back: ${esc(it.label)}</button>`).join('')}</div>`;$q(p,'.krow').addEventListener('click',e=>{const b=e.target.closest('[data-b]');if(b&&!b.disabled){SG.pts-=10;place(items[+b.dataset.b],+b.dataset.b);}});}};}
/* nerves: trace along the drawn nerve */
function sgLine(ms,n){const pts=[];for(const m of ms){const pa=m.geometry.attributes.position,st=Math.max(1,Math.floor(pa.count/3000)),v=new V3();for(let i=0;i<pa.count;i+=st)pts.push(v.fromBufferAttribute(pa,i).applyMatrix4(m.userData.b0).clone());}
  const b=new THREE.Box3().setFromPoints(pts),sz=b.getSize(new V3()),ax=sz.x>sz.y&&sz.x>sz.z?'x':sz.y>sz.z?'y':'z',lo=b.min[ax],hi=b.max[ax],bins=[...Array(n)].map(()=>[new V3(),0]);
  for(const q of pts){const i=clamp(Math.floor((q[ax]-lo)/(hi-lo+1e-9)*n),0,n-1);bins[i][0].add(q);bins[i][1]++;}return bins.filter(b=>b[1]).map(b=>sgWorld(b[0].divideScalar(b[1])));}
function sgNerveStep(it){return {t:'Trace: '+it.label,i:`Start on the green dot and trace the <b>${esc(it.label.toLowerCase())}</b> along its real path. Pull too far off it and it snaps.`,run(p){
  const line=sgLine(it.ms,40);if(ax(line))line.reverse();const N=line.length,tension=KID()?42:24;const dot=new THREE.Mesh(new THREE.SphereGeometry(.012,12,10),new THREE.MeshBasicMaterial({color:col('#2e9b5f')}));dot.position.copy(line[0]);SG.lv.add(dot);
  sgFrame(new THREE.Box3().setFromPoints(line).expandByScalar(.05),new V3(.25,1,.35),.85);SG.hl=it.ms;let k=0,on=false,tube=null,devs=[],done=false;
  const scr=v=>{const q=v.clone().project(SG.s.cam),r=SG.s.box.querySelector('canvas').getBoundingClientRect();return [r.left+(q.x+1)/2*r.width,r.top+(1-q.y)/2*r.height];};
  const draw=()=>{if(tube){SG.lv.remove(tube);tube.geometry.dispose();}if(k<1){tube=null;return;}tube=new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(line.slice(0,k+1)),Math.max(2,k*3),.006,8,false),new THREE.MeshBasicMaterial({color:col('#5ef08a')}));SG.lv.add(tube);};
  const meter=v=>{const m=$q(p,'.sgTens i');if(m){m.style.width=clamp(v*100,0,100)+'%';m.style.background=v>.75?'#ef476f':v>.45?'#ffd166':'#7ee07e';}};
  const finish=btns=>{done=true;SG.trace=null;SG.hl=null;const st=btns?60:Math.round(clamp(100-devs.reduce((a,b)=>a+b,0)/Math.max(1,devs.length)*90,0,100));SG.steady.push(st);sgHud();sgPass(btns?25:50,`<p>The whole <b>${esc(it.label.toLowerCase())}</b> is traced.</p>`,'Traced without a snap');};
  SG.trace={down(x,y){if(done)return false;const [a,b]=scr(line[k]);if(Math.hypot(a-x,b-y)>tension*1.4){sgFb(k?'Carry on from the end of the green line.':'Start on the green dot.');return false;}on=true;return true;},
   move(x,y){if(!on||done)return;let bd=1e9,bj=k;for(let j=Math.max(0,k-2);j<Math.min(N,k+6);j++){const [a,b]=scr(line[j]),d=Math.hypot(a-x,b-y);if(d<bd){bd=d;bj=j;}}meter(bd/tension);devs.push(bd/tension);
     if(bd>tension){on=false;k=0;draw();meter(0);K.snd.tone(160,.15,{vol:.05});sgBad('Too far off the nerve: it snapped. Trace it again from the start.');return;}if(bj>k){k=bj;draw();}if(k>=N-2)finish();},up(){on=false;}};
  p.innerHTML=`<p class="sgTensRow">Tension <span class="sgBar sgTens"><i></i></span></p>${btn('sgTrB','Trace with buttons instead (fewer points)')}`;$q(p,'.sgTrB').onclick=()=>{if(done)return;k=Math.min(N-1,k+Math.ceil(N/8));draw();if(k>=N-2)finish(true);};}};
  function ax(l){return l[0].y<l[l.length-1].y;}}   // trace from the top end down
/* vessels: clamp, clamp, cut between, tie both ends */
const VXSEQ=[['c1','hemostat','Clamp point 1'],['c2','hemostat','Clamp point 2'],['cut','scissors','Cut between the clamps'],['t1','needle','Tie end 1'],['t2','needle','Tie end 2']];
function sgVesselStep(it){return {t:'Clamp, cut, tie: '+it.label,i:`Pick a tool, then tap the marked spots on the <b>${esc(it.label.toLowerCase())}</b>: clamp both points, cut between the clamps, then tie both ends.`,run(p){
  const line=sgLine(it.ms,30),N=line.length,at=f=>line[Math.round(f*(N-1))],spots={c1:at(.3),c2:at(.7),cut:at(.5),t1:at(.44),t2:at(.56)};let k=0,tool=null;
  sgFrame(new THREE.Box3().setFromPoints(line).expandByScalar(.05),new V3(.3,1,.35),.85);SG.hl=it.ms;
  const mk={};for(const [id] of VXSEQ){if(id==='t1'||id==='t2')continue;const m=new THREE.Mesh(new THREE.SphereGeometry(.014,14,10),new THREE.MeshBasicMaterial({color:col(id==='cut'?'#5ec2ff':'#ffd166')}));m.position.copy(spots[id]);m.userData.pick={key:'vx',id};SG.lv.add(m);mk[id]=m;}
  const bar=`<div class="sgOpts sgTools" role="group" aria-label="Tools">${['forceps','hemostat','scissors','needle'].map(id=>`<button type="button" class="btn" data-tool="${id}" aria-pressed="false">${esc(TOOL(id).t)}</button>`).join('')}</div>`;
  p.innerHTML=bar+`<div class="krow sgVxRow">${VXSEQ.map(([id,,t])=>`<button type="button" class="btn" data-vx="${id}">${esc(t)}</button>`).join('')}</div>`;
  $q(p,'.sgTools').addEventListener('click',e=>{const b=e.target.closest('[data-tool]');if(!b)return;tool=b.dataset.tool;$a(p,'[data-tool]').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));K.snd.play('tap');});
  const red=()=>{for(const m of it.ms)sgFlashMesh(m,'#ff2030');};
  const act=id=>{const want=VXSEQ[k];if(!tool){sgFb('Pick a tool first.');return;}
    if(id==='cut'&&k<2){red();sgBad('Never cut before both clamps are on: the vessel would bleed. The monitor shows the warning.');return;}
    if(id!==want[0]){red();sgBad(`Not yet: next is “${want[2].toLowerCase()}”.`);return;}if(tool!==want[1]){sgBad(`Use the ${TOOL(want[1]).t.toLowerCase()} for this.`);return;}
    K.snd.tone(500+k*60,.07,{vol:.05});SG.pts+=15;sgHud();const b=$q(p,`[data-vx="${id}"]`);if(b)b.disabled=true;
    if(id==='c1'||id==='c2'){const g=sgToolMesh('hemostat');g.position.copy(spots[id]).add(new V3(0,.02,0));g.scale.setScalar(.8);SG.lv.add(g);SG.lv.remove(mk[id]);}
    if(id==='cut'){SG.lv.remove(mk.cut);for(const m of it.ms)m.visible=false;for(const seg of [line.slice(0,Math.round(N*.46)),line.slice(Math.round(N*.54))]){if(seg.length<2)continue;const t=new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(seg),seg.length*3,.005,8,false),kmat('#c43a44'));SG.lv.add(t);}}
    if(id==='t1'||id==='t2'){const r=new THREE.Mesh(new THREE.TorusGeometry(.008,.002,6,16),kmat('#2b6fb0'));r.position.copy(spots[id]);SG.lv.add(r);}
    k++;if(k===VXSEQ.length){SG.vx=null;SG.hl=null;sgPass(30,sgFact('Clamps such as the hemostat hold vessels that will be tied off, and stop bleeding (hemostasis). That is why both clamps go on before the cut, and the ends are tied before the clamps come off.','tools'),'Clamped, cut and tied');}};
  SG.vx=act;$q(p,'.sgVxRow').addEventListener('click',e=>{const b=e.target.closest('[data-vx]');if(b&&!b.disabled)act(b.dataset.vx);});}};}
function sgLevel(lv){const all=sgItems(lv),n={bones:KID()?3:5,organs:KID()?3:5,nerves:KID()?2:3,vessels:KID()?1:2}[lv],items=sh(all).slice(0,n);if(!items.length)return [{t:'Nothing to show',i:'These parts did not load. Check your connection and try again.',run(){}}];
  if(lv==='bones'||lv==='organs')return [...items.map((it,i)=>sgLiftStep(it,i)),sgBackStep(items)];if(lv==='nerves')return items.map(sgNerveStep);return items.map(sgVesselStep);}
// one pointer listener on the shared 3D canvas, active only in a Surgery Game level
function sgPointer(){const cv=SG.s.box.querySelector('canvas');if(!cv||cv.__sg)return;cv.__sg=1;const rc=new THREE.Raycaster(),ndc=e=>{const r=cv.getBoundingClientRect();return new THREE.Vector2((e.clientX-r.left)/r.width*2-1,-(e.clientY-r.top)/r.height*2+1);};
  const ray=e=>{rc.setFromCamera(ndc(e),SG.s.cam);return rc;},live=()=>K.cur===SG.s&&GF.cur==='surg';
  cv.addEventListener('pointerdown',e=>{if(!live())return;if(SG.trace&&SG.trace.down(e.clientX,e.clientY)){SG.s.ctl.enabled=false;SG.drag={trace:true};return;}
    const items=SG.lift?[SG.lift.it]:SG.back?SG.back.items.filter(q=>!q.back):[];if(!items.length)return;const h=ray(e).intersectObjects(items.flatMap(q=>q.ms),false)[0];if(!h)return;
    const it=items.find(q=>q.ms.includes(h.object));
    if(SG.lift){const n=SG.s.cam.getWorldDirection(new V3()).setY(0).normalize().negate();SG.drag={it,plane:new THREE.Plane().setFromNormalAndCoplanarPoint(n,h.point),start:SG.pat.worldToLocal(h.point.clone()),off0:it.off.clone()};}
    else{const y=sgWorld(it.c0).y+.08,pl=new THREE.Plane(new V3(0,1,0),-y),q0=new V3();if(!ray(e).ray.intersectPlane(pl,q0))return;const cw=sgCenterW(it);SG.drag={it,flat:true,plane:pl,grab:new V3(cw.x-q0.x,0,cw.z-q0.z),y};}
    SG.s.ctl.enabled=false;},true);
  cv.addEventListener('pointermove',e=>{if(!live()||!SG.drag)return;if(SG.drag.trace){SG.trace&&SG.trace.move(e.clientX,e.clientY);return;}const q=new V3();if(!ray(e).ray.intersectPlane(SG.drag.plane,q))return;const it=SG.drag.it;
    if(SG.drag.flat){const w=new V3(q.x+SG.drag.grab.x,SG.drag.y,q.z+SG.drag.grab.z);sgSetOff(it,SG.pat.worldToLocal(w).sub(it.c0));}else sgSetOff(it,SG.drag.off0.clone().add(SG.pat.worldToLocal(q).sub(SG.drag.start)));if(SG.lift)SG.lift.move(sgCenterW(it));if(SG.back)SG.back.check(it);});
  const up=()=>{if(!SG.drag)return;if(SG.drag.trace&&SG.trace)SG.trace.up();SG.drag=null;SG.s.ctl.enabled=true;};addEventListener('pointerup',up);addEventListener('pointercancel',up);}
/* ---- start a case ---- */
async function sgStart(mode){SG.mode=mode;SG.pts=0;SG.mist=0;SG.steady=[];SG.t0=performance.now();SG.drip=0;SG.hr=76;SG.hrT=76;SG.mon=false;SG.asleep=false;SG.toolTap=null;
  if(SG.bag){SG.bag.visible=SG.chamber.visible=SG.tube.visible=false;}banner();$q(GF.root,'.sgSetup').hidden=true;$q(GF.root,'.sgRun').hidden=false;SG.s.show();
  SG.layer=LV[mode]?LV[mode].layer:SG.userLayer;SG.patKey=SG.patKey+(LV[mode]||SG.lastLv?'!':'');SG.lastLv=!!LV[mode];await sgPatient();sgReset();sgPointer();SG.back=null;if(!LV[mode])sgFly(new V3(1.9,2.0,1.4),new V3(0,1.0,0),.8);
  if(LV[mode]){SG.mon=true;SG.asleep=true;SG.hrT=64;}SG.steps=mode==='op'?sgOp():mode==='inj'?sgInj():mode==='iv'?sgIV():sgLevel(mode);sgMonDom();sgGo(0);}
function sgInit(el){el.innerHTML=`<div class="gfBanner" aria-live="polite"></div><h4>${esc(SURGERY_GAME_NAME)}</h4>
  <div class="sgSetup kcard"><p>Choose a case, the patient's body and what you can see under the skin.</p>
   <div class="sgCases">${[['op','Full operation','Ten real steps, from the scrub to the recovery room.'],['inj','Medicine injection','The right medicine, site and needle angle.'],['iv','IV saline','Find a vein, place the IV, hang the bag, set the drip.']].map(([v,t,d])=>`<button type="button" class="gfGame" data-case="${v}" aria-label="${esc('Start the case: '+t)}"><b>${esc(t)}</b><span>${esc(d)}</span></button>`).join('')}
${[['bones','Bones','Lift bones out along a tunnel without touching their neighbours, then rebuild.'],['organs','Organs','Guide organs out through a tight tunnel, then put each back in its place.'],['nerves','Nerves','Trace a nerve along its real path without snapping it.'],['vessels','Blood vessels','Clamp, cut between the clamps, then tie both ends.']].map(([v,t,d])=>`<button type="button" class="gfGame" data-case="${v}" aria-label="${esc('Start the level: '+t)}"><b>${esc(t)}</b><span>${esc(d)}</span></button>`).join('')}</div>
   <div class="krow">${seg('sgsex','Patient body',[['male','Male body'],['female','Female body']],SG.sex)}</div><div class="krow">${seg('sglayer','Show under the skin',LAYERS,SG.layer)}</div></div>
  <div class="sgRun" hidden><div class="sgWrap"><div class="sgStageCol"><div class="sgHost"></div><div class="sgMon"></div><div class="sgHud" aria-live="off"></div></div>
   <div class="sgPanel"><ol class="sgSteps" aria-label="Steps"></ol><h5 class="sgT"></h5><div class="sgI"></div><div class="sgPlay"></div><p class="sgFb" aria-live="polite"></p><div class="sgFact"></div><div class="krow sgNextRow" hidden><button type="button" class="btn sgNx">Next step</button></div></div></div>
   <details class="kcard sgTray"><summary>The tools on the tray</summary>${TOOLS.map(t=>`<p><b>${esc(t.t)}:</b> ${t.d} ${t.k?B('out','From outside the research file'):B('unv','No outside source was fetched')}</p>`).join('')}<p class="sgSrc">Sources: ${sgSrc('tools')} · ${sgSrc('im')} · ${sgSrc('ivSP')}</p></details></div>`;
  const box=document.createElement('div');box.className='kstage';box.innerHTML='<div class="kov"></div><div class="khud"></div><div class="kcap" aria-live="polite"></div>';$q(el,'.sgHost').append(box);
  const s=K.stage(box,{bg:0x1a2226,fov:40,minD:.25,maxD:6,target:[0,1,0],cam:[1.9,2,1.4],maxPolar:Math.PI*.49,h:w=>Math.round(Math.min(innerHeight*.6,Math.max(260,w*.7)))});s.box=box;s.say=t=>{const c=$q(box,'.kcap');if(c.textContent!==t)c.textContent=t||'';};SG.s=s;sgRoom();
  let mt=0;s.ticks.add(dt=>{SG.hr+=(SG.hrT-SG.hr)*Math.min(1,dt*1.5);mt+=dt;if(mt>.08){mt=0;sgMonDraw(performance.now()/1000);}
    if(SG.shake>0){SG.shake-=dt;SG.world.position.set((Math.random()-.5)*.02,0,(Math.random()-.5)*.02);if(SG.shake<=0)SG.world.position.set(0,0,0);}
    if(SG.lamps){const hide=SG.s.cam.position.y>1.8;for(const g of SG.lamps)g.visible=!hide;}
    if(SG.hl!==SG.hlPrev){if(SG.hlPrev)for(const m of SG.hlPrev)if(m.material.emissive)m.material.emissive.setRGB(0,0,0);SG.hlPrev=SG.hl;}
    if(SG.hl){const now=performance.now(),k=.5+.5*Math.sin(now/180);for(const m of SG.hl)if(m.material.emissive&&!(m.userData.fl>now))m.material.emissive.setRGB(.32*k,.24*k,0);}
    if(SG.marker&&SG.marker.visible){const k=1+.15*Math.sin(performance.now()/200);SG.marker.scale.set(k,k,k);}
    if(SG.drip>0&&SG.chamber.visible){SG.dt=(SG.dt||0)+dt;if(SG.dt>60/SG.drip/4){SG.dt=0;const d=new THREE.Mesh(new THREE.SphereGeometry(.005,8,6),new THREE.MeshBasicMaterial({color:0xcfe8ff}));d.position.set(-.55,1.63,-.1);SG.world.add(d);SG.drops.push(d);}}
    for(let i=SG.drops.length-1;i>=0;i--){const d=SG.drops[i];d.position.y-=dt*.12;if(d.position.y<1.575){SG.world.remove(d);d.geometry.dispose();d.material.dispose();SG.drops.splice(i,1);}}});
  s.onTap(e=>{const L=[];SG.world.traverse(o=>{if(o.isMesh&&o.userData.pick&&o.visible&&!(o.material.transparent&&o.material.opacity<.3))L.push(o);});const first=k=>s.pick(e,L.filter(o=>o.userData.pick.key===k));
    const h=(SG.vx&&first('vx'))||first('tool')||s.pick(e,L);if(!h)return;const o=h.obj.userData.pick;
    if(o.key==='vx'){if(SG.vx)SG.vx(o.id);return;}
    if(o.key==='tool'){if(SG.toolTap){SG.toolTap(o.id);return;}const T=TOOL(o.id);K.snd.play('tap');$q(GF.root,'.sgFact').innerHTML=sgFact('<b>'+esc(T.t)+':</b> '+T.d,T.k);}else{K.toast(o.name);K.snd.play('tap');}});
  el.addEventListener('click',e=>{const c=e.target.closest('[data-case]');if(c)sgStart(c.dataset.case);if(e.target.closest('.sgNx'))sgNext();});
  onSeg(el,'sgsex',v=>{SG.sex=v;});onSeg(el,'sglayer',v=>{SG.userLayer=v;});
  setInterval(()=>{if(GF.cur==='surg'&&SG.mon)sgMonDom();},1000);}

/* ================= the game menu, players, help ================= */
const GAMES=[{id:'surg',t:SURGERY_GAME_NAME,d:'A 3D operating room with the app\'s real anatomy: a full operation, an injection, or an IV saline drip.'},{id:'order',t:'Put it in order',d:'Drag cards (pregnancy, the growing mind, birth, or the steps of an operation) into order. Streaks and speed earn bonuses.'},
 {id:'zip',t:'Zip the tube',d:'Close the neural tube in 3D, from the neck outward, the head end before the tail end.'}];
const HELP=`<h4>How to play</h4><ul>
 <li><b>Players:</b> 1 to 4 people take turns on this device. Type names, then pick a game. The banner shows whose turn it is.</li>
 <li><b>Kid mode:</b> fewer cards, no timer, gentler scoring. <b>Adult mode:</b> more cards, a timer, and speed bonuses.</li>
 <li><b>Put it in order:</b> drag the cards (or use Space and the arrow keys) so the earliest is at the top, then press Check. 10 points for each card in the right place, 5 more for each card in your longest run in a row, plus a time bonus in Adult mode.</li>
 <li><b>Zip the tube:</b> swipe along the top of the folds starting at the neck, then outward both ways. The two ends close last, the head before the tail. 10 points a part, 5 off for each wrong try.</li>
 <li><b>${esc(SURGERY_GAME_NAME)}:</b> pick a case, then follow the steps on the right. Drag on the close-up pictures, or use the buttons under them. Mistakes cost points and make the monitor beep; a steady hand and (in Adult mode) a quick finish earn bonuses. Medicine names are made up and amounts are game units.</li>
 <li>High scores are kept on this device for each game and mode. Sound and vibration follow the sound button.</li></ul>`;
function menu(){const el=$q(GF.root,'.gView[data-g="menu"]');show('menu');
  el.innerHTML=`<div class="kcard"><h4>Players</h4><div class="gfPl">${GF.players.map((p,i)=>`<label class="gfPlr" style="--pc:${p.c}"><span class="gfDot" style="background:${p.c}"></span><input type="text" maxlength="16" value="${esc(p.name)}" data-i="${i}" aria-label="${esc('Name of player '+(i+1))}"></label>`).join('')}</div>
   <div class="krow"><button type="button" class="btn gfAdd" ${GF.players.length>=4?'disabled':''}>Add a player</button><button type="button" class="btn gfRem" ${GF.players.length<=1?'disabled':''}>Remove a player</button>
   ${seg('gfmode','Difficulty',[['kid','Kid'],['adult','Adult']],GF.mode)}${seg('gfrounds','Turns each',[['1','1'],['2','2'],['3','3']],String(GF.rounds))}</div></div>
   <div class="gfGames">${GAMES.map(g=>`<button type="button" class="gfGame" data-game="${g.id}" aria-label="${esc('Play '+g.t)}"><b>${esc(g.t)}</b><span>${esc(g.d)}</span></button>`).join('')}
</div>
   <details class="kcard"><summary>High scores</summary>${GAMES.map(g=>`<h5>${esc(g.t)}</h5>${hsTable(g.id)}`).join('')}</details>
   <details class="kcard"><summary>Help: how to play</summary>${HELP}</details>`;}
let ROOT=null;
function show(g){GF.cur=g;$a(GF.root,'.gView').forEach(v=>v.hidden=v.dataset.g!==g);$q(GF.root,'.gfTop').hidden=g==='menu';if(g==='zip'&&ZP.s)ZP.s.show();if(g==='surg'&&SG.s&&!$q(GF.root,'.sgRun').hidden)SG.s.show();}
async function play(id){GF.game=id;resetScores();$q(GF.root,'.gfWin').hidden=true;show(id);K.mark();
  const el=$q(GF.root,`.gView[data-g="${id}"]`);if(id==='order')orStart();if(id==='zip'){if(!ZP.s)zpInit(el);ZP.s.show();zpStart();}
  if(id==='surg'){if(!SG.s)sgInit(el);$q(el,'.sgSetup').hidden=false;$q(el,'.sgRun').hidden=true;banner();}}
window.AnatomyPacks.register({id:'games',name:'Family Games',
 tab:{title:'Family Games',wide:true,
  build(el){ROOT=el;GF.root=el;el.innerHTML=`<div class="ksec"><div class="krow" style="justify-content:space-between"><p class="ksrc" style="margin:0">Games for 1 to 4 players on one device. Facts come from the app's sources; points and timers are game-only.</p>${K.sndBtn()}</div>
    <div class="krow gfTop" hidden><button type="button" class="btn gfBack">Back to the games</button><button type="button" class="btn gfHelp">Help</button></div>
    <section class="gView" data-g="menu" aria-label="Choose a game"></section><section class="gView" data-g="order" hidden aria-label="Put it in order"></section><section class="gView" data-g="zip" hidden aria-label="Zip the tube"></section><section class="gView" data-g="surg" hidden aria-label="${esc(SURGERY_GAME_NAME)}"></section>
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
