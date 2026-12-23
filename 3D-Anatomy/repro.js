/* Reproduction & Pregnancy: a built-in section of 3D Anatomy (Dec 2026). Loads the first time its tab is opened.
   Views: Pregnancy (a week slider from fertilization to birth, with an "On the body" view of the mother), Size match,
   Heartbeat (a learning monitor). Later rounds add How male and female develop, Differences (DSD), Birth, Birth to old age.
   Numbers come from docs/research/development-research.md or, where it is not there, from OpenStax, StatPearls/NCBI,
   MedlinePlus or Merck, marked "From outside the research file". Every prenatal date shows both clocks.
   The embryo and fetus models are built by the app (no licensed embryo or fetus meshes fit the app's licences). */
(function(){
'use strict';
const K=window.AnatomyKit,C=K.core,esc=K.esc,cap1=K.cap1,PHONE=K.phone,V3=THREE.Vector3,B=(k,t)=>K.badge(k,t);
const $q=(r,s)=>r.querySelector(s),$a=(r,s)=>[...r.querySelectorAll(s)];
const setLive=(el,h,p)=>{if(el.__v!==h){el.__v=h;el[p||'innerHTML']=h;}};   // write a live line only when its text changes
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),ease=t=>t<.5?2*t*t:1-Math.pow(-2*t+2,2)/2;
const sstep=(a,b,x)=>{const t=clamp((x-a)/(b-a),0,1);return t*t*(3-2*t);};
const lin=(P,x)=>{if(x<=P[0][0])return P[0][1];for(let i=1;i<P.length;i++)if(x<=P[i][0])return P[i-1][1]+(P[i][1]-P[i-1][1])*(x-P[i-1][0])/(P[i][0]-P[i-1][0]);return P[P.length-1][1];};
const col=h=>new THREE.Color(h).convertSRGBToLinear();
const kmat=(c,o={})=>new THREE.MeshStandardMaterial(Object.assign({color:col(c),roughness:.5,metalness:0,envMapIntensity:.5},o));
const VV=a=>a.isVector3?a.clone():new V3(a[0],a[1],a[2]);
function rnd(seed){let x=seed||1;return()=>{x=(x*16807)%2147483647;return (x-1)/2147483646;};}
function seg(id,label,opts,cur){return `<div class="kseg" role="group" aria-label="${esc(label)}" data-seg="${id}">${opts.map(([v,t])=>`<button type="button" data-v="${v}" aria-pressed="${v===cur}" aria-label="${esc(label+': '+t)}">${esc(t)}</button>`).join('')}</div>`;}
function segSet(root,id,v){$a(root,`[data-seg="${id}"] button`).forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.v===v)));}
function onSeg(root,id,f){root.addEventListener('click',e=>{const b=e.target.closest(`[data-seg="${id}"] button`);if(!b)return;segSet(root,id,b.dataset.v);f(b.dataset.v);});}
function stageBox(parent,o={}){const box=document.createElement('div');box.className='kstage';box.innerHTML='<div class="kov"></div><div class="khud"></div><div class="kcap" aria-live="polite"></div>';parent.append(box);
  const s=K.stage(box,o);s.box=box;s.hud=$q(box,'.khud');s.cap=$q(box,'.kcap');s.ov=$q(box,'.kov');s.say=t=>{if(s.cap.textContent!==t)s.cap.textContent=t||'';};return s;}
function tubeGeo(pts,r0,r1,rad){const cur=new THREE.CatmullRomCurve3(pts.map(VV),false,'centripetal'),len=cur.getLength(),R=rad||8,segs=Math.max(6,Math.min(120,Math.round(len/(Math.max(r0,.0006)*3+.002))));
  const g=new THREE.TubeGeometry(cur,segs,1,R,false),pa=g.attributes.position,no=g.attributes.normal,P=new V3();
  for(let i=0;i<=segs;i++){cur.getPointAt(i/segs,P);const r=r0+((r1==null?r0:r1)-r0)*i/segs;for(let j=0;j<=R;j++){const k=i*(R+1)+j;pa.setXYZ(k,P.x+no.getX(k)*r,P.y+no.getY(k)*r,P.z+no.getZ(k)*r);}}
  pa.needsUpdate=true;g.computeBoundingSphere();g.userData.curve=cur;return g;}
function declutter(s,lbls){if(!s||!lbls.length)return;const W=s.host.clientWidth||1,H=s.host.clientHeight||1,cam=s.cam,th=Math.tan(cam.fov*Math.PI/360),v=new V3(),wp=new V3();
  const L=lbls.filter(l=>l.userData.want).map(l=>{l.getWorldPosition(wp);v.copy(wp).project(cam);const d=cam.position.distanceTo(wp),k=H/(2*d*th),sc=l.getWorldScale(new V3());return {l,x:(v.x+1)/2*W,y:(1-v.y)/2*H,w:sc.x*k/2+3,h:sc.y*k/2+2,d,z:v.z};}).sort((a,b)=>a.d-b.d);
  lbls.forEach(l=>{if(!l.userData.want)l.visible=false;});const kept=[];for(const r of L){const hit=r.z>1||kept.some(q=>Math.abs(q.x-r.x)<q.w+r.w&&Math.abs(q.y-r.y)<q.h+r.h);r.l.visible=!hit;if(!hit)kept.push(r);}}
const ga=d=>(d+14)/7;                                   // days after fertilization -> gestational weeks
const fmtCm=cm=>cm<1?`${Math.round(cm*10)} mm (${(cm/2.54).toFixed(2)} in)`:`${cm<10?cm.toFixed(1):Math.round(cm)} cm (${(cm/2.54).toFixed(cm<10?1:0)} in)`;
const fmtG=g=>g<1000?`${g<10?g.toFixed(0):Math.round(g)} g (${(g/28.35).toFixed(g<100?2:1)} oz)`:`${(g/1000).toFixed(1)} kg (${(g/453.6).toFixed(1)} lb)`;

/* ---------------- sources from outside the research file */
const OUT={
 mp:'MedlinePlus: Fetal development (week by week, counted as gestational age).',
 mk:'Merck Manual Consumer Version: Stages of Fetal Development (the "Pregnancy: week by week" table, weeks of pregnancy).',
 os:'OpenStax Anatomy and Physiology 2e, 28.2 Embryonic Development and 28.3 Fetal Development (weeks after fertilization).',
 fh:'Merck Manual Professional: Evaluation of the Obstetric Patient (fundus at the pubic bone at 12 weeks, halfway at 16, at the navel at 20; after 20 weeks the height in cm roughly matches the weeks).',
 hr:'NCBI PMC3279166 (fetal heart in the first trimester): about 110 bpm at week 5, 170 at week 9, 150 at week 13 (gestational age). StatPearls (NCBI): Physiology, Fetal Circulation: normal 110–160 bpm.',
 mhr:'Merck Manual Professional: Physiology of Pregnancy (the heart rate rises from the normal 70 to as high as 90 beats a minute).',
 w:'Weights: OpenStax (about 8 g at the end of the embryonic period; 2.5–4 kg at birth); NCBI PMC8454882 (WHO fetal chart, middle value: about 665 g at 24 weeks and 1,189 g at 28 weeks); MedlinePlus (about 2.5 kg at weeks 35–37).',
 crl:'NCBI PMC7065984 (first-trimester ultrasound): the embryo is 1–2 mm when first seen at 6 weeks.'};
const RES='Research file: OpenStax 28.2; OpenStax 19.5; StatPearls Heart Tube; UNSW Carnegie stage table.';

K.addTerms('t-repro',[
 {k:'zygote',p:'ZY-goat',r:'Greek zygotos "joined"',d:'The single cell formed when a sperm and an egg join. Half its DNA comes from the egg and half from the sperm.',c:['karyotype','morula']},
 {k:'karyotype',p:'KAIR-ee-oh-type',r:'Greek karyon "kernel" + typos "type"',d:'The full set of chromosomes, written as a count and the sex chromosomes: 46,XX or 46,XY. The egg always carries an X; the sperm carries an X or a Y.',c:['zygote']},
 {k:'morula',p:'MOR-yoo-luh',r:'Latin "little mulberry"',d:'A solid ball of cells made by the first divisions of the zygote as it travels down the uterine tube.',c:['blastocyst']},
 {k:'blastocyst',p:'BLAS-toh-sist',r:'Greek blastos "sprout" + kystis "bladder"',d:'A hollow ball of cells. Its inner cell mass becomes the embryo; its outer shell (trophoblast) helps form the placenta.',c:['implantation','inner cell mass']},
 {k:'inner cell mass',p:'',r:'',d:'The group of cells inside the blastocyst that becomes the embryo.',c:['blastocyst']},
 {k:'implantation',p:'',r:'',d:'The blastocyst burrowing into the lining of the uterus. It starts at the end of week 1 after fertilization and is complete by the middle of week 2 (Carnegie stage 5, days 7–12).',c:['blastocyst','endometrium']},
 {k:'gastrulation',p:'gas-troo-LAY-shun',r:'Greek gaster "belly"',d:'Cells moving in through the primitive streak to form three layers: ectoderm, mesoderm and endoderm. The streak appears at Carnegie stage 6, days 13–15.',c:['primitive streak']},
 {k:'primitive streak',p:'',r:'',d:'A groove that appears along the embryonic disc in week 3 after fertilization; cells move in through it during gastrulation.',c:['gastrulation']},
 {k:'embryo',p:'EM-bree-oh',r:'Greek embryon "that which grows"',d:'The developing human up to the end of week 8 after fertilization (gestational week 10).',c:['fetus']},
 {k:'fetus',p:'FEE-tus',r:'Latin "offspring"',d:'The developing human from week 9 after fertilization (gestational week 11) until birth.',c:['embryo']},
 {k:'crown-rump length',p:'',r:'',d:'The length from the top of the head to the bottom, used because the legs are curled up. After birth babies are measured head to toe.',c:['fetus'],b:'out',bt:OUT.os},
 {k:'amniotic sac',p:'am-nee-OT-ik',r:'Greek amnion "membrane"',d:'The fluid-filled sac around the embryo and fetus, protecting it from bumps and temperature changes.',c:['placenta']},
 {k:'placenta',p:'pluh-SEN-tuh',r:'Latin "flat cake"',d:'The organ that passes oxygen and food from the mother\'s blood to the baby\'s, and waste back, without the two bloods mixing.',c:['umbilical cord'],b:'out',bt:OUT.mk},
 {k:'umbilical cord',p:'um-BIL-ih-kul',r:'Latin umbilicus "navel"',d:'The cord joining the baby to the placenta, carrying its blood vessels.',c:['placenta']},
 {k:'fundus',p:'FUN-dus',r:'Latin "bottom, base"',d:'The top of the uterus. Its height above the pubic bone is measured in pregnancy as a rough guide to growth.',c:[],b:'out',bt:OUT.fh},
 {k:'quickening',p:'',r:'',d:'The first fetal movements the mother can feel, usually between 16 and 20 weeks of pregnancy.',c:[],b:'out',bt:OUT.mk},
 {k:'lanugo',p:'luh-NOO-go',r:'Latin lana "wool"',d:'Fine soft hair covering the fetus in mid-pregnancy; most is gone by birth.',c:['vernix'],b:'out',bt:OUT.mp},
 {k:'vernix',p:'VER-niks',r:'Latin "varnish"',d:'A white, cheese-like coating on the fetal skin, starting at about 19–21 weeks of pregnancy.',c:['lanugo'],b:'out',bt:OUT.mk},
 {k:'trimester',p:'TRY-mes-ter',r:'Latin "three months"',d:'A third of pregnancy: weeks 0–13 (first), 14–27 (second) and 28 to birth (third), counted as gestational age.',c:['gestational age'],b:'out',bt:OUT.mk}]);

/* ================= the procedural models ================= */
// a fetus, crown-rump length 1, curled in the "fetal position"; proportions follow the gestational week g
function babyGroup(g,o={}){const G=new THREE.Group(),skin=kmat(o.c||'#f0b4a4',{roughness:.6,transparent:!!o.ghost,opacity:o.ghost?.5:1}),dark=kmat('#3a2a2e');
  const rh=g<=11?.4:lin([[11,.4],[14,.34],[24,.27],[40,.22]],g),limb=lin([[5.5,0],[6.5,.25],[8,.5],[10,.85],[12,1]],g),fat=sstep(28,40,g);
  const neck=new V3(0,.62,.04),head=new V3(0,.62+rh*.8,.1+rh*.35);
  const trunk=tubeGeo([[0,.02,-.02],[0,.2,-.1],[0,.4,-.1],neck],.13+.04*fat,.1+.02*fat,14);G.add(new THREE.Mesh(trunk,skin));
  const bum=new THREE.Mesh(new THREE.SphereGeometry(.13+.04*fat,18,14),skin);bum.position.set(0,.02,-.02);G.add(bum);
  const hd=new THREE.Mesh(new THREE.SphereGeometry(rh,28,20),skin);hd.position.copy(head);hd.scale.set(1,1,1.08);G.add(hd);
  if(g<=9.5){const t=new THREE.Mesh(tubeGeo([[0,.02,-.1],[0,-.08,-.04],[0,-.1,.04]],.05,.01,8),skin);G.add(t);}   // the tail, visible to about the end of week 7 after fertilization (OpenStax figure)
  if(g>=7)for(const sd of [1,-1]){const e=new THREE.Mesh(new THREE.SphereGeometry(rh*.1,10,8),dark);e.position.copy(head).add(new V3(sd*rh*.4,rh*.15,rh*.85));G.add(e);}
  if(g>=10)for(const sd of [1,-1]){const ear=new THREE.Mesh(new THREE.TorusGeometry(rh*.13,rh*.04,6,14),skin);ear.position.copy(head).add(new V3(sd*rh*.97,0,-rh*.1));ear.rotation.y=Math.PI/2;G.add(ear);}
  if(limb>0){const lr=.05+.02*fat;for(const sd of [1,-1]){
    const sh=new V3(sd*.11,.5,.02),el=sh.clone().lerp(new V3(sd*.15,.32,.2),limb),ha=el.clone().lerp(new V3(sd*.05,.45,.3),limb);G.add(new THREE.Mesh(tubeGeo(limb<.4?[sh,el]:[sh,el,ha],lr,lr*.8,8),skin));
    const hip=new V3(sd*.08,.06,.06),kn=hip.clone().lerp(new V3(sd*.12,.32,.3),limb),ft=kn.clone().lerp(new V3(sd*.06,.08,.42),limb);G.add(new THREE.Mesh(tubeGeo(limb<.4?[hip,kn]:[hip,kn,ft],lr*1.1,lr*.85,8),skin));
    if(limb>=.5){for(const [p,big] of [[ha,0],[ft,1]]){const pad=new THREE.Mesh(new THREE.SphereGeometry(lr*1.3,12,8),skin);pad.position.copy(p);pad.scale.set(1,.5,1.2);G.add(pad);
      if(g>=10)for(let f=0;f<5;f++){const a=(f-2)*.35,d=new V3(Math.sin(a)*sd*.4,big?-.2:.3,Math.cos(a)).normalize();G.add(new THREE.Mesh(tubeGeo([p,p.clone().addScaledVector(d,lr*2.2)],lr*.28,lr*.22,5),skin));}}}}}
  // scale so that crown to rump is exactly 1, with the rump at y = 0
  const bottom=.02-(.13+.04*fat),crl=head.y+rh-bottom,O=new THREE.Group();G.scale.setScalar(1/crl);G.position.y=-bottom/crl;O.add(G);O.userData.rh=rh/crl;return O;}
// the amniotic sac, the placenta and the cord around a baby group (in the same units)
function wombBits(G){const W=new THREE.Group(),sac=new THREE.Mesh(new THREE.SphereGeometry(.85,32,24),kmat('#a9d8ff',{transparent:true,opacity:.14,depthWrite:false,side:THREE.DoubleSide}));sac.position.set(0,.5,.05);W.add(sac);sac.userData.pick={key:'sac',name:'Amniotic sac'};
  const pl=new THREE.Mesh(new THREE.CylinderGeometry(.3,.34,.07,32),kmat('#8e3a4c',{roughness:.8}));pl.rotation.x=Math.PI/2;pl.position.set(0,.55,-.78);W.add(pl);pl.userData.pick={key:'pl',name:'Placenta'};
  const cord=new THREE.Mesh(tubeGeo([[0,.3,.16],[.3,.15,.35],[.48,.42,.12],[.25,.58,-.5],[0,.55,-.72]],.025,.025,8),kmat('#c9d9e6'));cord.userData.pick={key:'cord',name:'Umbilical cord'};W.add(cord);W.userData={sac,pl};return W;}
/* ================= Pregnancy: the week slider ================= */
const PR={s:null,i:0,sc:{},cur:null,t:0,xy:'X',body:false,lbls:[]};
const clkD=(d,o)=>K.clkDays(d,o);
const PSTOPS=[
 {id:'fert',t:'Fertilization',d:0,sc:'fert',clk:()=>K.clk('day 0','2 weeks 0 days'),src:'res',
  txt:'One sperm joins the egg, making a single cell, the zygote. The egg always carries an X chromosome; the sperm carries an X or a Y, and that sets the karyotype: 46,XX or 46,XY.',
  extra:()=>seg('prxy','The sperm carries',[['X','An X chromosome'],['Y','A Y chromosome'],['R','Pick at random']],PR.xyPick||'X')+'<div class="prKary" aria-live="polite"></div>'},
 {id:'cleave',t:'The first divisions',d:2,sc:'cleave',clk:()=>K.clk('the first days (it reaches the uterus within 3–5 days)','about 2.5–3 weeks'),src:'mk',
  txt:'The zygote divides again and again (2 cells, 4, 8…) as tiny hairs lining the uterine tube sweep it toward the uterus, making a solid ball of cells called a morula.'},
 {id:'blast',t:'Blastocyst',d:5,sc:'blast',clk:()=>K.clk('about days 4–6','about 2.5–3 weeks'),src:'mk',
  txt:'In the uterus the ball becomes hollow: a blastocyst. Its inner cell mass becomes the embryo, and its outer shell (the trophoblast) helps build the placenta.'},
 {id:'implant',t:'Implantation',d:9,sc:'implant',clk:()=>K.clk('end of week 1 to the middle of week 2 (days 7–12, Carnegie stage 5)','about 3–3.5 weeks'),src:'res',
  badge:['differ','Merck says the blastocyst attaches about 6 days after fertilization and is in by day 9 or 10.'],
  txt:'The blastocyst burrows into the lining of the uterus. The often-quoted "50–75% never implant" is a textbook estimate.',badge2:['est','The 50–75% figure is a textbook estimate.']},
 {id:'gastru',t:'Gastrulation',d:14,sc:'gastru',clk:()=>K.clk('days 13–15 (Carnegie stage 6), week 3','about 4 weeks'),src:'res',
  badge:['differ','OpenStax\'s own Figure 28.9 caption says the layers form in "the first 2 weeks", so textbooks blur this point.'],
  txt:'A groove, the primitive streak, appears along the flat embryonic disc. Cells move in through it to make three layers: ectoderm (skin and nervous system), mesoderm (muscle, bone, blood) and endoderm (gut and lungs).'},
 {id:'tube',t:'The neural tube',d:22,sc:'tube',clk:()=>K.clk('folds meet about day 22; the ends close about days 24–28','about 5–6 weeks'),src:'res',
  txt:'The neural plate folds into a tube that will become the mind and spinal cord. This is the same model as stop 3 of Growing mind in the Mind & Nervous System section.'},
 {id:'heart',t:'First heartbeat',d:22,sc:'heart',clk:()=>K.clk('around days 21–23','about 5 weeks 1–2 days'),src:'res',
  badge:['differ','When it starts moving blood: one OpenStax chapter says a week later, another says from day 21–22, and StatPearls says day 23.'],
  txt:'The heart, still a simple bent tube, starts to beat. It will fold into four chambers over the next weeks.'},
 {id:'g6',t:'Week 6 of pregnancy',d:28,g:6,sc:'baby',src:'mp',txt:'Arm and leg buds start to grow. The mind forms 5 areas, and the eyes and ears begin to form. The heart beats at a regular rhythm and can be seen by vaginal ultrasound.'},
 {id:'g8',t:'Week 8',d:42,g:8,sc:'baby',src:'mp',txt:'The arms and legs grow longer, and the hands and feet look like little paddles. The lungs start to form.'},
 {id:'g10',t:'Week 10: embryo becomes fetus',d:56,g:10,sc:'baby',src:'os',txt:'Eyelids and outer ears take shape and the intestines rotate. At the end of week 8 after fertilization (week 10 of pregnancy) the embryo becomes a fetus: about 3 cm from crown to rump and about 8 g.'},
 {id:'g12',t:'Week 12',d:70,g:12,sc:'baby',src:'mp',txt:'Nails appear on the fingers and toes, and the genitals appear. The head is very large, about half the baby\'s size. The baby can make a fist, and tooth buds appear. By 12 weeks the fetus fills the whole uterine cavity (Merck).'},
 {id:'g14',t:'Week 14',d:84,g:14,sc:'baby',src:'os',txt:'About 9 cm from crown to rump. The sex can usually be seen on ultrasound by about 14 weeks (Merck), and soft hair (lanugo) begins to cover the head and body.'},
 {id:'g18',t:'Weeks 16–18',d:112,g:18,sc:'baby',src:'mk',txt:'The fetus moves more strongly, and the mother may start to feel it (quickening, usually between 16 and 20 weeks). The eyes can move but the eyelids stay closed. The skin is almost see-through, and the fetus makes sucking motions.'},
 {id:'g20',t:'Week 20',d:126,g:20,sc:'baby',src:'mp',txt:'The fetus can hear and swallow. The top of the uterus has reached the navel.'},
 {id:'g22',t:'Week 22',d:140,g:22,sc:'baby',src:'mp',txt:'Lanugo covers the whole body; eyebrows and lashes appear. The baby\'s heartbeat can be heard with a stethoscope.'},
 {id:'g24',t:'Week 24',d:154,g:24,sc:'baby',src:'mp',txt:'The bone marrow makes blood cells, the lower airways develop, and the baby begins to store fat. Weight about 665 g (NCBI growth chart).'},
 {id:'g26',t:'Week 26',d:168,g:26,sc:'baby',src:'mp',txt:'All parts of the eyes are developed; footprints and fingerprints are forming; the baby may startle at loud noises. Air sacs form in the lungs.'},
 {id:'g28',t:'Week 28',d:182,g:28,sc:'baby',src:'mk',txt:'The eyelids open and the fetus can blink. Weight about 1.2 kg (NCBI growth chart).'},
 {id:'g32',t:'Week 32',d:210,g:32,sc:'baby',src:'os',txt:'About 28 cm from crown to rump, with roughly newborn proportions but much leaner. The baby gains fat quickly and practises breathing movements.'},
 {id:'g36',t:'Week 36',d:238,g:36,sc:'baby',src:'mp',txt:'About 2.5 kg. The baby keeps gaining weight but will not get much longer, and the head usually settles into position for birth (Merck).'},
 {id:'g40',t:'Week 40: full term',d:266,g:40,sc:'baby',src:'os',txt:'Just before birth the baby is 35.5–40.5 cm from crown to rump and weighs about 2.5–4 kg; at birth, about 51 cm long head to toe. Most lanugo is gone. A normal pregnancy lasts 37 to 42 weeks (MedlinePlus).'}];
const SRC={res:RES,mp:OUT.mp,mk:OUT.mk,os:OUT.os};
// matching lessons in the Biology and DNA app (lessons 3.1-3.9), opened in a new tab
const BIO={fert:'3.1',cleave:'3.2',blast:'3.2',implant:'3.3',gastru:'3.4',tube:'3.5',g6:'3.7',g10:'3.6',g18:'3.8',g40:'3.7'},BIOT={'3.1':'Fertilization','3.2':'Cleavage and blastocyst','3.3':'Implantation','3.4':'Gastrulation and the germ layers','3.5':'Neurulation','3.6':'Embryonic vs. fetal period','3.7':'Timeline (gestational weeks)','3.8':'Placenta','3.9':'Birth basics'};
const bioLink=n=>n?`<p><a class="btn bioLink" href="../biology-and-dna.html#l-${n.replace('.','-')}" target="_blank" rel="noopener">Open the matching lesson: ${esc(n+' '+BIOT[n])} (Biology and DNA, new tab)</a></p>`:'';
function prLbl(sc,t,p,c,size=.07){const l=K.label(t,{size,color:'#f2f5f3',border:c,fs:30});l.position.copy(VV(p));l.userData={want:false};sc.g.add(l);sc.lbls.push(l);return l;}
const PSC={};
PSC.fert=()=>{const sc={g:new THREE.Group(),lbls:[],cam:[[0,.4,3.8],[0,0,0]],loop:7};const egg=new THREE.Mesh(new THREE.SphereGeometry(.55,40,28),kmat('#f6e7c8',{roughness:.7}));sc.g.add(egg);
  const zona=new THREE.Mesh(new THREE.SphereGeometry(.68,40,28),kmat('#cfe8ff',{transparent:true,opacity:.18,depthWrite:false}));sc.g.add(zona);
  const N=PHONE?30:50,cor=new THREE.InstancedMesh(new THREE.SphereGeometry(.045,10,8),kmat('#f4c9a8'),N),M=new THREE.Matrix4(),R=rnd(4);for(let i=0;i<N;i++){const v=new V3(R()-.5,R()-.5,R()-.5).normalize().multiplyScalar(.8+R()*.15);if(v.x<-.3&&Math.abs(v.y)<.3)v.multiplyScalar(1.3);M.makeTranslation(v.x,v.y,v.z);cor.setMatrixAt(i,M);}sc.g.add(cor);
  const sp=new THREE.Group(),hd=new THREE.Mesh(new THREE.SphereGeometry(.06,16,12),kmat('#e9e2f5'));hd.scale.set(1.5,1,1);sp.add(hd);const chip=new THREE.Mesh(new THREE.SphereGeometry(.032,12,8),kmat('#b38cf0',{emissive:col('#b38cf0'),emissiveIntensity:.6}));chip.position.x=.02;sp.add(chip);
  const tailPts=()=>[...Array(10)].map((_,i)=>new V3(-.08-i*.06,0,0));let tail=new THREE.Mesh(tubeGeo(tailPts(),.012,.004,5),kmat('#e9e2f5'));sp.add(tail);sc.g.add(sp);
  const kary=()=>{const el=PR.root&&$q(PR.root,'.prKary');return el;};
  sc.tick=(dt,t)=>{const k=clamp(t/3.5,0,1),x=-2.2+(2.2-.55)*ease(k);sp.position.set(x,0,0);sp.visible=t<4.2;
    chip.material.color.copy(col(PR.xy==='Y'?'#18dcff':'#b38cf0'));chip.material.emissive.copy(chip.material.color);
    const w=t*14;tail.geometry.dispose();tail.geometry=tubeGeo(tailPts().map((p,i)=>p.setY(Math.sin(w-i*.9)*.025*i/9)),.012,.004,5);
    egg.material.emissive.copy(col('#fff3b0'));egg.material.emissiveIntensity=t>3.6&&t<5?.5*(1-Math.abs(t-4.3)/.7):0;
    const el=kary();if(el){const done=t>4.2;setLive(el,done?`<span class="prK on">46,X${PR.xy}</span> <span>${PR.xy==='Y'?'An X from the egg and a Y from the sperm.':'An X from the egg and an X from the sperm.'}</span>`:'<span class="prK">46,X?</span> <span>Waiting for the sperm…</span>');}};
  prLbl(sc,'Egg (always carries X)',[0,.75,.4],'#f6e7c8');prLbl(sc,'Zona pellucida',[.55,-.6,.3],'#cfe8ff',.06);prLbl(sc,'Corona cells',[-.6,-.75,.2],'#f4c9a8',.06);prLbl(sc,'Sperm with its X or Y',[-1.4,.3,0],'#b38cf0',.06);return sc;};
PSC.cleave=()=>{const sc={g:new THREE.Group(),lbls:[],cam:[[0,.4,2.6],[0,0,0]],loop:8};sc.g.add(new THREE.Mesh(new THREE.SphereGeometry(.62,32,24),kmat('#cfe8ff',{transparent:true,opacity:.15,depthWrite:false})));
  const im=new THREE.InstancedMesh(new THREE.SphereGeometry(1,20,16),kmat('#f6e7c8'),16),M=new THREE.Matrix4(),R=rnd(8),dirs=[...Array(16)].map(()=>new V3(R()-.5,R()-.5,R()-.5).normalize());sc.g.add(im);
  const LS=[2,4,8,16].map(n=>{const l=prLbl(sc,n===16?'Morula (16 or more cells)':n+' cells',[0,.8,0],'#f6e7c8');l.userData.n=n;return l;});
  sc.tick=(dt,t)=>{const n=t<1.5?2:t<3?4:t<4.5?8:16,r=n===2?.28:n===4?.24:n===8?.19:.15;for(let i=0;i<16;i++){if(i>=n){M.makeScale(0,0,0);im.setMatrixAt(i,M);continue;}
      const d=n===2?new V3(i?1:-1,0,0):n===4?new V3(i%2?1:-1,i<2?1:-1,0).normalize():dirs[i];const p=d.clone().multiplyScalar(n===2?.27:n===4?.27:n===8?.3:.36);M.makeScale(r,r,r).setPosition(p.x,p.y,p.z);im.setMatrixAt(i,M);}
    im.instanceMatrix.needsUpdate=true;LS.forEach(l=>l.userData.want=sc.g.visible&&l.userData.n===n);};
  return sc;};
PSC.blast=()=>{const sc={g:new THREE.Group(),lbls:[],cam:[[.4,.3,2.4],[0,0,0]],loop:6};const N=120,im=new THREE.InstancedMesh(new THREE.SphereGeometry(.07,10,8),kmat('#f4c9a8'),N),M=new THREE.Matrix4();
  for(let i=0;i<N;i++){const y=1-2*(i+.5)/N,r=Math.sqrt(1-y*y),a=i*2.399;const v=new V3(Math.cos(a)*r,y,Math.sin(a)*r).multiplyScalar(.6);if(v.z>.2){M.makeScale(0,0,0);}else M.makeTranslation(v.x,v.y,v.z);im.setMatrixAt(i,M);}sc.g.add(im);
  const icm=new THREE.Mesh(new THREE.SphereGeometry(.24,20,14),kmat('#e98fa8'));icm.position.set(0,.3,-.25);icm.scale.set(1.2,.8,1);sc.g.add(icm);
  const cav=new THREE.Mesh(new THREE.SphereGeometry(.52,28,20),kmat('#a9d8ff',{transparent:true,opacity:.25,depthWrite:false}));sc.g.add(cav);
  sc.tick=(dt,t)=>{sc.g.rotation.y=Math.sin(t*.5)*.4;};prLbl(sc,'Inner cell mass: becomes the embryo',[0,.75,-.2],'#e98fa8',.06);prLbl(sc,'Trophoblast: helps build the placenta',[.7,-.45,0],'#f4c9a8',.06);prLbl(sc,'Cavity (cut open to see inside)',[-.2,-.1,.4],'#a9d8ff',.06);return sc;};
PSC.implant=()=>{const sc={g:new THREE.Group(),lbls:[],cam:[[0,.9,2.6],[0,-.1,0]],loop:7};const geo=new THREE.PlaneGeometry(3,2,60,40);geo.rotateX(-Math.PI/2);const pa=geo.attributes.position;for(let i=0;i<pa.count;i++)pa.setY(i,.03*Math.sin(pa.getX(i)*9)*Math.cos(pa.getZ(i)*7));geo.computeVertexNormals();
  const wall=new THREE.Mesh(geo,kmat('#c9707f',{roughness:.8,transparent:true,opacity:.85,side:THREE.DoubleSide}));sc.g.add(wall);const b=new THREE.Mesh(new THREE.SphereGeometry(.28,24,18),kmat('#f4c9a8'));sc.g.add(b);
  const icm=new THREE.Mesh(new THREE.SphereGeometry(.1,12,10),kmat('#e98fa8'));sc.g.add(icm);
  sc.tick=(dt,t)=>{const k=ease(clamp(t/5,0,1));b.position.set(0,.6-.75*k,0);icm.position.copy(b.position).add(new V3(0,-.12,0));};
  prLbl(sc,'Lining of the uterus (endometrium)',[-.9,.25,.6],'#c9707f',.06);prLbl(sc,'Blastocyst burrowing in',[.6,.65,0],'#f4c9a8',.06);return sc;};
PSC.gastru=()=>{const sc={g:new THREE.Group(),lbls:[],cam:[[1.2,1.6,1.8],[0,0,0]],loop:7};const disc=new THREE.Mesh(new THREE.CylinderGeometry(1,1,.06,64),kmat('#9fd3a8'));disc.scale.set(.75,1,1.1);sc.g.add(disc);
  const lower=new THREE.Mesh(new THREE.CylinderGeometry(1,1,.06,64),kmat('#f0c27a'));lower.scale.set(.75,1,1.1);lower.position.y=-.08;sc.g.add(lower);
  const streak=new THREE.Mesh(new THREE.BoxGeometry(.06,.07,1),kmat('#e86f8a'));sc.g.add(streak);const N=60,im=new THREE.InstancedMesh(new THREE.SphereGeometry(.025,8,6),kmat('#ff9fb3'),N),M=new THREE.Matrix4(),R=rnd(13),seed=[...Array(N)].map(()=>[R()*2-1,R(),R()<.5?1:-1]);sc.g.add(im);
  sc.tick=(dt,t)=>{const k=sstep(.3,2.5,t);streak.scale.z=k;streak.position.set(0,.02,-1.1+.55*k);
    seed.forEach(([z,ph,sd],i)=>{const u=((t*.4+ph)%1);const zz=-1.1+.55*k+z*.5*k;const x=sd*(.6-.6*u);M.makeTranslation(x,u<.8?.06:.06-(u-.8)*.6,zz);im.setMatrixAt(i,M);});im.instanceMatrix.needsUpdate=true;};
  prLbl(sc,'Primitive streak',[0,.25,-.75],'#e86f8a',.06);prLbl(sc,'Cells move in to make a new middle layer',[.7,.3,.2],'#ff9fb3',.06);prLbl(sc,'Ectoderm (top layer)',[-.7,.2,.6],'#9fd3a8',.06);prLbl(sc,'Endoderm (bottom layer)',[-.7,-.2,.6],'#f0c27a',.06);return sc;};
// the neural tube: the same model as Growing mind (stop 3)
PSC.tube=()=>{const sc={g:new THREE.Group(),lbls:[],cam:[[1.4,.9,1.2],[0,.15,0]],loop:8};const NZ=90,NT=40,r=.17,geo=new THREE.BufferGeometry(),P=new Float32Array(NZ*NT*3),I=[];
  for(let i=0;i<NZ-1;i++)for(let j=0;j<NT-1;j++){const a=i*NT+j,b=a+NT;I.push(a,b,a+1,b,b+1,a+1);}geo.setAttribute('position',new THREE.BufferAttribute(P,3));geo.setIndex(I);sc.g.add(new THREE.Mesh(geo,kmat('#f2a7c3',{side:THREE.DoubleSide,roughness:.55})));
  sc.tick=(dt,t)=>{const f=t*.32;for(let i=0;i<NZ;i++){const z=-1.1+2.2*i/(NZ-1),c=clamp((f-Math.abs(z-.25))/.12,0,1),th=(.42+.575*c)*Math.PI;for(let j=0;j<NT;j++){const a=-th+2*th*j/(NT-1),k=(i*NT+j)*3;P[k]=r*Math.sin(a);P[k+1]=r-r*Math.cos(a);P[k+2]=z;}}geo.attributes.position.needsUpdate=true;geo.computeVertexNormals();geo.computeBoundingSphere();};
  prLbl(sc,'Folds meet first near the future neck',[.35,.5,.25],'#f2a7c3');return sc;};
PSC.heart=()=>{const sc={g:new THREE.Group(),lbls:[],cam:[[.3,.2,2.2],[0,0,0]],loop:6};const h=new THREE.Mesh(tubeGeo([[0,-.6,0],[.15,-.3,.1],[-.15,0,.15],[.15,.3,.05],[0,.6,0]],.13,.09,16),kmat('#d9485f',{roughness:.45}));sc.g.add(h);let last=-1;
  sc.tick=(dt,t)=>{const bps=110/60,ph=(t*bps)%1,b=Math.exp(-((ph-.1)**2)/.004);h.scale.set(1+.12*b,1-.04*b,1+.12*b);const n=Math.floor(t*bps);if(n!==last&&PR.cur===sc&&PR.s&&!PR.root.hidden){last=n;K.snd.tone(80,.09,{vol:.05});}};
  prLbl(sc,'The heart tube',[.45,.45,0],'#d9485f');prLbl(sc,'Blood comes in here…',[-.5,-.55,0],'#9fb0bb',.06);prLbl(sc,'…and leaves here',[-.45,.6,0],'#9fb0bb',.06);return sc;};
PSC.baby=g=>{const sc={g:new THREE.Group(),lbls:[],cam:[[2.3,.8,1.6],[0,.5,0]],loop:6};const b=babyGroup(g);sc.g.add(b);const w=wombBits(b);sc.g.add(w);
  sc.tick=(dt,t)=>{b.rotation.y=Math.sin(t*.6)*.08;b.position.y=Math.sin(t*1.1)*.015;};
  prLbl(sc,'Amniotic sac',[.55,1.2,.4],'#a9d8ff',.06);prLbl(sc,'Placenta',[.45,.9,-.75],'#a8455a',.06);prLbl(sc,'Umbilical cord',[.62,.25,.3],'#c9d9e6',.06);return sc;};

/* ---- "On the body": the female body, see-through, with the uterus, placenta and baby growing inside.
   The fundus height follows Merck: at the pubic bone at 12 weeks, halfway to the navel at 16, at the navel at 20,
   then about 1 cm per week above the pubic bone. The belly of the skin is pushed out to fit. */
const MOM={ready:false,busy:false,g:null,skin:null,base:null,cand:null,sym:null,navel:null,ut:null,baby:null,lbls:[]};
let MOMP=null;   // one shared load: a second caller waits for the first instead of going on with no body
function momLoad(s){return MOM.ready?Promise.resolve():(MOMP||(MOMP=momLoad1(s)));}
async function momLoad1(s){MOM.busy=true;s.say('Loading the female body…');
  const [integ,skel,repro,man]=await Promise.all([C.ensure('integ','female').catch(()=>[]),C.ensure('skel','female').catch(()=>[]),C.ensure('repro','female').catch(()=>[]),C.manifest('female').catch(()=>null)]);
  const g=new THREE.Group();MOM.g=g;
  const sk=integ.find(p=>/skin of body/i.test(p.name))||integ[0];
  if(sk){const src=sk.mesh.geometry,sp=src.attributes.position,M=sk.mesh.userData.base||new THREE.Matrix4(),f=new Float32Array(sp.count*3),v=new V3();for(let i=0;i<sp.count;i++){v.fromBufferAttribute(sp,i).applyMatrix4(M);f[i*3]=v.x;f[i*3+1]=v.y;f[i*3+2]=v.z;}
    const geo=new THREE.BufferGeometry();geo.setAttribute('position',new THREE.BufferAttribute(f,3));if(src.index)geo.setIndex(src.index);geo.computeVertexNormals();const m=new THREE.Mesh(geo,kmat('#e8b9a0',{transparent:true,opacity:.26,depthWrite:false,side:THREE.DoubleSide}));m.renderOrder=5;g.add(m);MOM.skin=m;MOM.base=geo.attributes.position.array.slice();}
  const bm=kmat('#e6d8bb',{transparent:true,opacity:.28,depthWrite:false});for(const p of skel){const c=new THREE.Box3().setFromBufferAttribute(p.mesh.geometry.attributes.position).applyMatrix4(p.mesh.userData.base).getCenter(new V3());if(c.y<.65||c.y>1.25)continue;const m=new THREE.Mesh(p.mesh.geometry,bm);m.matrixAutoUpdate=false;m.matrix.copy(p.mesh.userData.base);g.add(m);}
  const row=re=>man&&man.parts.find(r=>re.test(r[0]));const blad=row(/^fundus of urinary bladder/i),cerv=row(/^uterine cervix/i);
  const cv=cerv?new V3(...cerv[10]):new V3(-.011,.815,-.074);MOM.cerv=cv;MOM.sym=blad?new V3(blad[10][0],blad[10][1]+.01,blad[10][2]+.06):new V3(cv.x,.82,0);MOM.navel=MOM.sym.clone().add(new V3(0,.2,.03));
  const nav=new THREE.Mesh(new THREE.TorusGeometry(.012,.003,6,20),kmat('#ffd166',{emissive:col('#ffd166'),emissiveIntensity:.5}));nav.position.copy(MOM.navel).add(new V3(0,0,.1));g.add(nav);MOM.nav=nav;
  const sym=new THREE.Mesh(new THREE.BoxGeometry(.03,.006,.006),kmat('#ffd166',{emissive:col('#ffd166'),emissiveIntensity:.5}));sym.position.copy(MOM.sym);g.add(sym);MOM.symM=sym;
  const ut=new THREE.Mesh(new THREE.SphereGeometry(1,40,30),kmat('#c9707f',{transparent:true,opacity:.35,depthWrite:false,side:THREE.DoubleSide}));g.add(ut);MOM.ut=ut;
  if(MOM.skin){const a=MOM.base,cand=[];for(let i=0;i<a.length;i+=3){const x=a[i],y=a[i+1],z=a[i+2];if(z>cv.z&&y>cv.y-.02&&y<cv.y+.45&&Math.abs(x-cv.x)<.2)cand.push(i);}MOM.cand=cand;}
  const mk=(t,c)=>{const l=K.label(t,{size:.018,color:'#f2f5f3',border:c,fs:30});l.userData={want:true};g.add(l);MOM.lbls.push(l);return l;};MOM.lF=mk('Top of the uterus (fundus)','#c9707f');MOM.lN=mk('Navel','#ffd166');MOM.lS=mk('Pubic bone','#ffd166');
  s.scene.add(g);g.visible=false;MOM.ready=true;MOM.busy=false;}
function fundalCm(gw){return gw<12?lin([[4,-6],[12,0]],gw):gw<20?lin([[12,0],[16,10],[20,20]],gw):gw;}   // cm above the pubic bone (negative: still inside the pelvis)
const crlCm=gw=>lin([[6,.15],[9,1],[10,3],[14,9],[32,28],[40,38]],gw);
function momSet(gw){if(!MOM.ready)return;const cv=MOM.cerv,sym=MOM.sym,top=sym.y+fundalCm(gw)/100,h=Math.max(.05,top-cv.y),w=clamp(h*.55,.035,.17),d=clamp(h*.5,.03,.16);
  const c=new V3(cv.x,cv.y+h/2,cv.z+d*.75);MOM.ut.scale.set(w,h/2,d);MOM.ut.position.copy(c);MOM.last={c,h,w,d,top};MOM.ut.visible=true;if(MOM.skin)MOM.skin.visible=true;MOM.lF.userData.want=true;MOM.lN.userData.want=true;
  if(MOM.baby){MOM.g.remove(MOM.baby);MOM.baby.traverse(m=>{if(m.geometry)m.geometry.dispose();});}
  if(gw>=6){const b=babyGroup(gw);const crl=crlCm(gw)/100,s=Math.min(crl,h*.8);b.scale.setScalar(s);const flip=gw>=32;b.rotation.order='YXZ';b.rotation.y=Math.PI/2;b.rotation.x=flip?Math.PI:0;b.position.copy(c).add(new V3(0,flip?s*.5:-s*.5,0));MOM.g.add(b);MOM.baby=b;}else MOM.baby=null;
  if(MOM.skin&&MOM.cand){const pa=MOM.skin.geometry.attributes.position,a=pa.array,o=MOM.base;for(const i of MOM.cand){let x=o[i],y=o[i+1],z=o[i+2];const dx=(x-c.x)/(w+.015),dy=(y-c.y)/(h/2+.015);const r=dx*dx+dy*dy;
      if(r<1){const want=c.z+(d+.015)*Math.sqrt(1-r);if(want>z)z=z+(want-z)*1;}a[i]=x;a[i+1]=y;a[i+2]=z;}pa.needsUpdate=true;MOM.skin.geometry.computeVertexNormals();}
  MOM.lF.position.set(c.x+.12,top+.01,c.z+d);MOM.lN.position.copy(MOM.navel).add(new V3(-.12,0,.12));MOM.lS.position.copy(sym).add(new V3(-.12,-.02,.1));
  const el=PR.root&&$q(PR.root,'.prMom');if(el)el.innerHTML=`<b>Top of the uterus:</b> ${gw<12?'still inside the pelvis, below the pubic bone':gw<20?(gw<16?'just above the pubic bone':'about halfway to the navel'):gw===20?'at the navel':`about ${Math.round(gw)} cm above the pubic bone`} ${B('out',OUT.fh)}`;}

function prScene(S){const key=S.sc==='baby'?'baby'+S.g:S.sc;if(!PR.sc[key]){const sc=S.sc==='baby'?PSC.baby(S.g):PSC[S.sc]();sc.g.visible=false;PR.s.scene.add(sc.g);PR.sc[key]=sc;}return PR.sc[key];}
const hrAt=gw=>gw<5.2?0:lin([[5.2,110],[9,170],[13,150],[20,145],[40,140]],gw);
async function prGo(i,quiet){PR.i=clamp(i,0,PSTOPS.length-1);const S=PSTOPS[PR.i],root=PR.root,s=PR.s,gw=ga(S.d);
  for(const k in PR.sc){PR.sc[k].g.visible=false;PR.sc[k].lbls.forEach(l=>l.userData.want=false);}
  if(PR.body){await momLoad(s);s.scene.add(MOM.g);MOM.g.visible=true;momSet(Math.max(gw,4));PR.cur=null;const c=MOM.cerv.clone().add(new V3(0,.17,0));s.fly(c.clone().add(new V3(1.15,.2,1.05)),c,quiet?.01:.8);s.say('The female body, see-through. The uterus grows with the baby; the belly is pushed out to fit.');}
  else{if(MOM.g)MOM.g.visible=false;const sc=prScene(S);PR.cur=sc;sc.g.visible=true;sc.lbls.forEach(l=>l.userData.want=true);PR.t=0;s.fly(VV(sc.cam[0]),VV(sc.cam[1]),quiet?.01:.8);sc.tick(0,0);s.say(S.g?'A model built by the app: proportions change week by week. Not to scale with the other stops; see Size match for real sizes.':'');}
  $q(root,'.prRange').value=PR.i;$q(root,'.prRange').setAttribute('aria-valuetext',S.t);
  const hr=hrAt(gw),sz=S.g?crlCm(gw):null;
  $q(root,'.prInfo').innerHTML=`<span class="ktag">Stop ${PR.i+1} of ${PSTOPS.length}</span><h4>${esc(S.t)}</h4>${S.clk?S.clk():clkD(S.d)}
    <p>${esc(S.txt)} ${S.badge?B(S.badge[0],S.badge[1]):''} ${S.badge2?B(S.badge2[0],S.badge2[1]):''}</p>${S.extra?S.extra():''}
    ${S.g?`<p class="prNew"><b>About this size:</b> ${esc(fmtCm(sz))} from crown to rump${S.g===40?' (about 51 cm head to toe at birth)':''}. ${B(S.g===6||S.g===10||S.g===14||S.g===32||S.g===40?'out':'est',S.g===6||S.g===10||S.g===14||S.g===32||S.g===40?OUT.os+' '+OUT.crl:'Drawn between the measured weeks (OpenStax and NCBI); not a measurement for this exact week.')}</p>`:''}
    ${hr?`<p class="prNew"><b>Baby's heart rate:</b> about ${Math.round(hr)} beats a minute ${B('out',OUT.hr)}</p>`:''}<p class="prMom"></p>${bioLink(BIO[S.id])}
    <p class="ksrc">${esc(SRC[S.src]||'')}${S.src!=='res'?' '+B('out','This stop\'s facts come from outside the research file.'):''}</p>`;
  $q(root,'.prPrev').disabled=PR.i===0;$q(root,'.prNext').disabled=PR.i===PSTOPS.length-1;if(PR.body)momSet(Math.max(gw,4));if(!quiet)K.snd.play('tap');}
const VIEWS=[];
VIEWS.push({id:'preg',t:'Pregnancy',
 build(el){PR.root=el;el.innerHTML=`<p class="kintro">From one cell to a newborn, in ${PSTOPS.length} stops. Every date shows both clocks: time since fertilization, and gestational age (counted from the last period, about 2 weeks more), which doctors use.</p>
   <div class="gwSlide"><label class="gwLab" for="prRange">Week</label><input type="range" id="prRange" class="gwRange prRange" min="0" max="${PSTOPS.length-1}" step="1" value="0" aria-label="Pregnancy: pick a stop"></div>
   <div class="krow"><button type="button" class="btn prPrev">Previous stop</button><button type="button" class="btn prNext">Next stop</button>${seg('prview','View',[['baby','The baby'],['body','On the body']],'baby')}</div>
   <div class="prHost"></div><div class="kcard prInfo" aria-live="polite"></div>${K.learn()}`;
  const s=stageBox($q(el,'.prHost'),{bg:0x0c1215,fov:35,minD:.1,maxD:9});PR.s=s;let dc=0;hookTap(s,()=>PR.cur&&!PR.body?PR.cur.g:null);
  s.ticks.add(dt=>{const sc=PR.cur;if(sc&&sc.g.visible){PR.t+=dt;const L=sc.loop||6;sc.tick(dt,PR.t%(L+2)>L?L:PR.t%(L+2));}dc+=dt;if(dc>.15){dc=0;declutter(s,PR.body?MOM.lbls:(sc?sc.lbls:[]));}});
  const r=$q(el,'.prRange');r.addEventListener('input',()=>prGo(+r.value));
  el.addEventListener('click',e=>{if(e.target.closest('.prPrev'))prGo(PR.i-1);if(e.target.closest('.prNext'))prGo(PR.i+1);});
  onSeg(el,'prview',v=>{PR.body=v==='body';prGo(PR.i);K.mark();});
  onSeg(el,'prxy',v=>{PR.xyPick=v;PR.xy=v==='R'?(Math.random()<.5?'X':'Y'):v;PR.t=0;K.snd.play('tap');});},
 async show(){PR.s.show();await prGo(PR.i,true);},hide(){}});

/* ================= Size match: the real size of the baby beside an everyday object, with a ruler ================= */
// lengths: crown to rump, except at birth (head to toe). Objects: typical sizes, a rough comparison.
const SZ=[
 {g:6,cm:.15,gr:null,o:'A poppy seed',oc:'#3a3a4a',od:[.1,.1,.1],src:OUT.crl,note:'1–2 mm when first seen on ultrasound'},
 {g:9,cm:1,gr:null,o:'A blueberry',oc:'#4b5fae',od:[1.2,1.1,1.2],src:OUT.os,note:'about 10 mm at the end of week 7 after fertilization'},
 {g:10,cm:3,gr:8,o:'A strawberry',oc:'#d9404f',od:[2.6,3.2,2.6],cone:true,src:OUT.os},
 {g:14,cm:9,gr:null,o:'A lemon',oc:'#f2d14b',od:[5.5,8,5.5],src:OUT.os},
 {g:24,cm:20,gr:665,o:'A papaya',oc:'#f0a34b',od:[10,18,10],src:OUT.w,est:true},
 {g:28,cm:23,gr:1189,o:'A small cantaloupe melon',oc:'#e6c27a',od:[14,15,14],src:OUT.w,est:true},
 {g:32,cm:28,gr:1850,o:'A pineapple',oc:'#e0b24a',od:[12,22,12],top:true,src:OUT.os,estW:true},
 {g:36,cm:32,gr:2500,o:'A honeydew melon',oc:'#cfe3a0',od:[16,18,16],src:OUT.mp,estL:true},
 {g:40,cm:51,gr:3250,o:'A small watermelon',oc:'#3f8f4a',od:[20,26,20],birth:true,src:OUT.os,range:'2.5–4 kg'}];
const SM={s:null,i:3,g:null};
function smBuild(){const s=SM.s,Z=SZ[SM.i];if(SM.g){s.scene.remove(SM.g);SM.g.traverse(m=>{if(m.geometry)m.geometry.dispose();if(m.material&&m.material.map)m.material.map.dispose();});}
  const g=new THREE.Group(),u=.01;SM.g=g;            // 1 cm = 0.01 units
  const L=Z.cm*u;let b;if(Z.birth){b=babyGroup(40);b.scale.setScalar(.38);}else{b=babyGroup(Math.max(Z.g,6));b.scale.setScalar(L);}b.position.set(-Math.max(L,Z.od[0]*u)*.75,0,0);g.add(b);
  const ob=new THREE.Mesh(Z.cone?new THREE.ConeGeometry(.5,1,20):new THREE.SphereGeometry(.5,28,20),kmat(Z.oc,{roughness:.55}));ob.scale.set(Z.od[0]*u,Z.od[1]*u,Z.od[2]*u);if(Z.cone)ob.rotation.x=Math.PI;ob.position.set(Math.max(L,Z.od[0]*u)*.75,Z.od[1]*u/2,0);g.add(ob);
  if(Z.top){const t=new THREE.Mesh(new THREE.ConeGeometry(.3,1,8),kmat('#4f9a4a'));t.scale.set(Z.od[0]*u*.6,Z.od[1]*u*.5,Z.od[0]*u*.6);t.position.copy(ob.position).add(new V3(0,Z.od[1]*u*.7,0));g.add(t);}
  // the ruler: centimetre ticks under both
  const W=Math.max(L,Z.od[0]*u)*3,step=W>.3?.05:W>.08?.01:W>.02?.005:.001,n=Math.ceil(W/step),rl=new THREE.Mesh(new THREE.BoxGeometry(n*step,Math.max(.0006,step*.15),Math.max(.002,step*.8)),kmat('#e9e2c8'));rl.position.set(0,-Math.max(.0006,step*.15)/2-.0005,0);g.add(rl);
  for(let i=0;i<=n;i++){const x=-n*step/2+i*step,big=i%5===0;const m=new THREE.Mesh(new THREE.BoxGeometry(step*.06,.0001,step*(big?.8:.4)),kmat('#333'));m.position.set(x,.0001,0);g.add(m);}
  const lab=K.label(step>=.05?'Ruler: each mark is 5 cm':step>=.01?'Ruler: each mark is 1 cm':step>=.005?'Ruler: each mark is 5 mm':'Ruler: each mark is 1 mm',{size:W*.06,color:'#f2f5f3',border:'#e9e2c8',fs:30});lab.position.set(0,-W*.07,step);g.add(lab);
  b.position.y=0;s.scene.add(g);const box=new THREE.Box3().setFromObject(g);s.frame(box,new V3(.25,.35,1),1);
  const el=$q(SM.root,'.smInfo'),gr=Z.gr;el.innerHTML=`<span class="ktag">${K.clkDays(Z.g*7-14,{inline:true})}</span><h4>${esc(Z.o)}</h4>
    <p><b>Length:</b> ${esc(fmtCm(Z.cm))} ${Z.birth?'head to toe (at birth)':'from crown to rump'}${Z.note?' ('+esc(Z.note)+')':''}${Z.est||Z.estL?' '+B('est','Drawn between the measured weeks (OpenStax gives 9 cm at week 14, 28 cm at week 32 and 35.5–40.5 cm just before birth); not a measurement for this exact week.'):''}</p>
    <p><b>Weight:</b> ${gr?esc(Z.range?'about '+Z.range+' (drawn at '+fmtG(gr)+')':fmtG(gr)):'not given by our sources for this week'}${Z.estW?' '+B('est','Drawn between the measured weeks (about 1.2 kg at 28 weeks and 2.5 kg at 36 weeks).'):''}</p>
    <p class="ksrc">${esc(Z.src)} ${B('out','From outside the research file.')} Everyday objects are typical sizes, a rough comparison. ${B('est','Fruit sizes vary a lot; these are typical examples.')}</p>`;
  $a(SM.root,'.smPick button').forEach((b,i)=>b.setAttribute('aria-pressed',String(i===SM.i)));K.snd.play('tap');}
VIEWS.push({id:'size',t:'Size match',
 build(el){SM.root=el;el.innerHTML=`<p class="kintro">The real size of the baby beside an everyday object, with a ruler underneath. Zoom in for the tiny early weeks.</p>
   <div class="kchips smPick" role="group" aria-label="Pick a week">${SZ.map((z,i)=>`<button type="button" data-i="${i}" aria-pressed="false" aria-label="${esc('Week '+z.g+' of pregnancy: '+z.o.toLowerCase())}">Week ${z.g}</button>`).join('')}</div>
   <div class="smHost"></div><div class="kcard smInfo" aria-live="polite"></div>${K.learn()}`;
  SM.s=stageBox($q(el,'.smHost'),{bg:0x0c1215,fov:35,minD:.002,maxD:5});
  $q(el,'.smPick').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;SM.i=+b.dataset.i;smBuild();});},
 async show(){SM.s.show();smBuild();SM.s.say('Drag to turn, pinch or scroll to zoom.');},hide(){}});

/* ================= Heartbeat: a learning monitor ================= */
const HB={i:9,t:0,lastB:-1,lastM:-1,run:null};
const momHr=gw=>lin([[0,70],[40,88]],gw);
VIEWS.push({id:'heart',t:'Heartbeat',
 build(el){HB.root=el;el.innerHTML=`<p class="kintro">The baby's heart rate week by week, beside the mother's. <b>A learning model, not a medical tool.</b></p>
   <div class="gwSlide"><label class="gwLab" for="hbRange">Week of pregnancy</label><input type="range" id="hbRange" class="gwRange hbRange" min="4" max="40" step="1" value="9" aria-label="Week of pregnancy"></div>
   <div class="hbMon" role="img" aria-label="Heart monitor"><canvas class="hbCv" width="720" height="220"></canvas>
    <div class="hbNums"><div class="hbBaby"><span>Baby</span><b class="hbB">–</b><i>beats a minute</i></div><div class="hbMom"><span>Mother</span><b class="hbM">–</b><i>beats a minute</i></div></div></div>
   <p class="hbTxt" aria-live="polite"></p>
   <div class="kchart hbChart"></div>
   <p class="ksrc">Baby: ${esc(OUT.hr)} ${B('out','From outside the research file.')} After week 13 the line is drawn inside the normal 110–160 range ${B('model','Between the measured weeks, and after week 13, the line is drawn for illustration.')}. Mother: ${esc(OUT.mhr)} ${B('out','From outside the research file.')} ${B('model','The shape of the mother\'s rise is drawn for illustration.')}</p>${K.learn()}`;
  const r=$q(el,'.hbRange');r.addEventListener('input',()=>{HB.i=+r.value;hbSet();});
  K.chart($q(el,'.hbChart'),{title:'Heart rate through pregnancy',x:{min:4,max:40,label:'Week of pregnancy (gestational age)'},y:{min:0,max:190,label:'Beats a minute'},rpad:110,
    series:[{name:'Baby',slot:1,pts:[...Array(73)].map((_,i)=>{const w=4+i/2;return [w,hrAt(w)];}).filter(p=>p[1]>0),band:[...Array(55)].map((_,i)=>{const w=13+i/2;return [w,110,160];})},{name:'Mother',slot:2,pts:[...Array(73)].map((_,i)=>{const w=4+i/2;return [w,momHr(w)];})}],
    marks:[{x:5.2,label:'first beats'},{x:9,label:'peak ~170',row:1}],note:'The shaded band is the normal range for the baby, 110–160.'});},
 async show(){hbSet();if(!HB.run){let last=performance.now();const loop=now=>{const dt=Math.min(.1,(now-last)/1000);last=now;if(!HB.root.isConnected||HB.root.hidden){HB.run=null;return;}HB.t+=dt;hbDraw();HB.run=requestAnimationFrame(loop);};HB.run=requestAnimationFrame(loop);}},
 hide(){if(HB.run){cancelAnimationFrame(HB.run);HB.run=null;}}});
function hbSet(){const w=HB.i,b=hrAt(w),m=momHr(w);$q(HB.root,'.hbB').textContent=b?Math.round(b):'–';$q(HB.root,'.hbM').textContent=Math.round(m);
  $q(HB.root,'.hbTxt').textContent=b?`Week ${w} of pregnancy (${w-2} weeks after fertilization): the baby's heart beats about ${Math.round(b)} times a minute, the mother's about ${Math.round(m)}.`:`Week ${w}: no heartbeat yet. The heart first beats around days 21–23 after fertilization (about week 5 of pregnancy).`;}
function hbDraw(){const cv=$q(HB.root,'.hbCv');if(!cv)return;const x=cv.getContext('2d'),W=cv.width,H=cv.height,w=HB.i,b=hrAt(w),m=momHr(w),t=HB.t;x.fillStyle='#071012';x.fillRect(0,0,W,H);
  x.strokeStyle='rgba(126,224,126,.12)';x.lineWidth=1;for(let i=0;i<W;i+=24){x.beginPath();x.moveTo(i,0);x.lineTo(i,H);x.stroke();}for(let j=0;j<H;j+=24){x.beginPath();x.moveTo(0,j);x.lineTo(W,j);x.stroke();}
  const trace=(bpm,y0,c,amp)=>{x.strokeStyle=c;x.lineWidth=2.5;x.beginPath();for(let i=0;i<W;i++){const tt=t-(W-i)/W*3,ph=bpm?((tt*bpm/60)%1+1)%1:.5;let y=0;if(bpm){y=ph<.04?-amp*ph/.04:ph<.08?amp*1.6*(ph-.04)/.04-amp:ph<.12?amp*.6*(1-(ph-.08)/.04):ph>.3&&ph<.42?-amp*.18*Math.sin((ph-.3)/.12*Math.PI):0;}x.lineTo(i,y0+y);}x.stroke();};
  trace(b,H*.33,'#7ee07e',38);trace(m,H*.8,'#5ec2ff',22);x.fillStyle='#9fb0bb';x.font='14px sans-serif';x.fillText('Baby',8,18);x.fillText('Mother',8,H*.62);
  if(b){const n=Math.floor(t*b/60);if(n!==HB.lastB){HB.lastB=n;K.snd.tone(150,.07,{vol:.05});}}}

/* ================= How male and female develop (Round F) =================
   All timings from the research file (StatPearls NBK557601 and NBK557435, Endotext NBK279001, PMC2970567,
   UNSW and Human Reproduction Update 2025). Schematic models built by the app: clinical, not to scale. */
const SDR={gen:'StatPearls (NCBI) NBK557601, Embryology, Sexual Development; Physiological Reviews 2023.',
 sry:'Endotext (NCBI) NBK279001: SRY "commences between days 41 and 44 post-fertilization"; Endotext PDF, Table 1; StatPearls NBK557601.',
 ov:'StatPearls (NCBI) NBK557435: WNT4 and RSPO1 stabilize β-catenin, which suppresses SOX9; FOXL2 keeps the ovary an ovary.',
 des:'PMC2970567 (testis descent; 2–4% of newborn boys have an undescended testis).',
 egg:'UNSW Ovary Development (classic figures); Human Reproduction Update 2025 (the lower counts).'};
K.addTerms('t-sexdev',[
 {k:'bipotential gonad',p:'',r:'',d:'The early gonad, the same in every embryo, that can become either a testis or an ovary.',c:['SRY']},
 {k:'Wolffian duct',p:'WOOL-fee-un',r:'after Caspar Friedrich Wolff',d:'One of two duct pairs every embryo has. With testosterone it becomes the epididymis, vas deferens, seminal vesicles and ejaculatory duct; without it, it fades. Shown in blue.',c:['Müllerian duct']},
 {k:'Müllerian duct',p:'mew-LAIR-ee-un',r:'after Johannes Müller',d:'The other duct pair. It becomes the uterine tubes, uterus, cervix and upper vagina, unless AMH from a testis removes it. Shown in red.',c:['Wolffian duct','AMH']},
 {k:'SRY',p:'',r:'Sex-determining Region of the Y',d:'A gene on the Y chromosome. Switching on at days 41–44 after fertilization, it starts the testis program through SOX9.',c:['SOX9']},
 {k:'SOX9',p:'SOCKS-nine',r:'',d:'A gene that turns supporting cells into Sertoli cells and switches on AMH. In XX gonads β-catenin keeps it off.',c:['SRY','β-catenin']},
 {k:'β-catenin',p:'BAY-tuh KAT-uh-nin',r:'',d:'A protein stabilized by WNT4 and RSPO1 in XX gonads. It suppresses SOX9, part of the active ovary program.',c:['FOXL2']},
 {k:'FOXL2',p:'FOCKS-L-two',r:'',d:'A gene that keeps the ovary an ovary.',c:['β-catenin']},
 {k:'AMH',p:'',r:'Anti-Müllerian hormone',d:'A hormone from Sertoli cells that dissolves the Müllerian ducts in XY embryos.',c:['Müllerian duct']},
 {k:'DHT',p:'',r:'dihydrotestosterone',d:'A stronger form of testosterone, made by the enzyme 5α-reductase type 2, that shapes the outer male genitalia.',c:[]},
 {k:'gubernaculum',p:'goo-ber-NACK-yoo-lum',r:'Latin "rudder"',d:'A cord that guides the testis down toward the scrotum.',c:['INSL3']},
 {k:'INSL3',p:'',r:'insulin-like peptide 3',d:'A hormone from the testis that makes the gubernaculum pull the testis down in the first phase of descent.',c:['gubernaculum']},
 {k:'primordial germ cells',p:'',r:'',d:'The cells that will become eggs or sperm. They travel from the yolk-sac wall to the genital ridges in days ~22–36.',c:[]},
 {k:'primordial follicle',p:'',r:'',d:'A single immature egg wrapped by one layer of flat granulosa cells. They form in weeks 15–18 after fertilization.',c:[]}]);

const SDC={wolf:'#3a86ff',mul:'#ef476f',gon:'#b9b2a6',tes:'#8fb8de',ova:'#f4a6c1',sin:'#ffd166',tub:'#f6bd60',fold:'#f28482',swell:'#b388eb',pros:'#90be6d'};
function sdL(me,t,p,c,s){const l=K.label(t,{size:(s||.055)*(me.big||1),color:'#f2f5f3',border:c,fs:30});l.position.copy(VV(p));l.userData={want:true};me.G.add(l);me.lbls.push(l);return l;}
// the inner kit: gonads, Wolffian (blue) and Müllerian (red) ducts, urogenital sinus. State is a function of sex and day after fertilization.
function sdInner(sex){const G=new THREE.Group(),me={G,sex,lbls:[],dyn:[],big:1.35},m=c=>kmat(c,{roughness:.5});
  me.gon=[1,-1].map(sd=>{const g=new THREE.Mesh(new THREE.SphereGeometry(1,26,18),m(SDC.gon));g.position.set(sd*.38,.55,0);g.scale.set(.11,.22,.1);g.userData.pick={key:'gon',name:'Gonad'};G.add(g);return g;});
  me.cords=[1,-1].map((sd,k)=>{const g=new THREE.Group();for(let i=0;i<5;i++)g.add(new THREE.Mesh(tubeGeo([[-.05,.14-i*.07,.08],[0,.15-i*.07,.11],[.05,.14-i*.07,.08]],.012,.012,5),kmat('#4a6fa5')));g.position.copy(me.gon[k].position);G.add(g);return g;});
  me.sin=new THREE.Mesh(new THREE.SphereGeometry(.1,20,14),m(SDC.sin));me.sin.position.set(0,-.68,0);me.sin.userData.pick={key:'sin',name:'Urogenital sinus'};me.sin.scale.set(1.4,.8,1);G.add(me.sin);
  me.pros=new THREE.Group();for(let i=0;i<6;i++){const a=i/6*Math.PI*2,b=new THREE.Mesh(new THREE.SphereGeometry(.045,10,8),m(SDC.pros));b.position.set(Math.cos(a)*.17,-.68+Math.sin(a)*.09,.1);b.userData.pick={key:'pros',name:'Prostate bud'};me.pros.add(b);}G.add(me.pros);
  me.ut=new THREE.Mesh(new THREE.SphereGeometry(1,24,18),m(SDC.mul));me.ut.position.set(0,-.4,0);me.ut.userData.pick={key:'ut',name:'Uterus, cervix and upper vagina (forming)'};G.add(me.ut);
  me.wPts=sd=>[[sd*.33,.38,0],[sd*.3,.1,.02],[sd*.2,-.3,.03],[sd*.08,-.62,.02]];
  me.mCurve=[1,-1].map(sd=>new THREE.CatmullRomCurve3([[sd*.56,.78,-.02],[sd*.52,.45,-.03],[sd*.42,.05,-.03],[sd*.22,-.3,-.03],[sd*.06,-.6,-.02]].map(VV)));
  me.lG=sdL(me,'Gonad (the same in both)',[.0,.95,.1],SDC.gon);me.lG.userData.t='Gonad (the same in both)';
  me.lW=sdL(me,'Wolffian duct (blue)',[-.62,-.05,.12],SDC.wolf);me.lM=sdL(me,'Müllerian duct (red)',[.72,.2,.05],SDC.mul);me.lS=sdL(me,'Urogenital sinus',[0,-.9,.1],SDC.sin);
  me.lP=sdL(me,'Prostate buds',[-.45,-.8,.1],SDC.pros);me.lU=sdL(me,'Uterus, cervix, upper vagina',[-.55,-.42,.1],SDC.mul);
  me.hd=sdL(me,sex==='XY'?'46,XY':'46,XX',[0,1.4,0],sex==='XY'?SDC.tes:SDC.ova,.085);return me;}
function sdInnerSet(me,d){const XY=me.sex==='XY';me.dyn.forEach(o=>{me.G.remove(o);o.geometry.dispose();});me.dyn=[];
  const testis=XY?sstep(41,56,d):0,ovary=XY?0:sstep(63,80,d);
  me.gon.forEach(g=>{g.material.color.copy(col(SDC.gon)).lerp(col(SDC.tes),testis).lerp(col(SDC.ova),ovary);g.scale.set(.11+.02*testis,.22-.03*testis-.04*ovary,.1+.02*testis);});
  me.cords.forEach(c=>{c.visible=testis>.05;c.scale.setScalar(Math.max(.01,testis));});
  // Wolffian: kept and thickened by testosterone (weeks 8–9) in XY; fades in XX once the ovary forms
  const wr=.028*(1+.5*(XY?sstep(56,70,d):0)),wo=XY?1:1-sstep(70,100,d);
  if(wo>.02)for(const sd of [1,-1]){const t=new THREE.Mesh(tubeGeo(me.wPts(sd),wr,wr,8),kmat(SDC.wolf,{transparent:wo<1,opacity:wo}));t.userData.pick={key:'wolf',name:'Wolffian duct'};me.G.add(t);me.dyn.push(t);}
  // Müllerian: forms in week 6 (shown from day 36); XY: AMH erases it from the top down (weeks 8–10); XX: the lower ends zip together from day 56
  const form=sstep(36,44,d),erase=XY?sstep(56,70,d):0,zip=XY?0:sstep(56,72,d);
  if(form>.02&&erase<.98)me.mCurve.forEach(cu=>{const pts=[];for(let i=0;i<=24;i++){const u=erase+(1-erase)*i/24,p=cu.getPointAt(u),z=clamp((u-(1-.5*zip))/.12,0,1);p.x*=1-z;pts.push(p);}
    const t=new THREE.Mesh(tubeGeo(pts,.024*form,.024*form,8),kmat(SDC.mul));t.userData.pick={key:'mul',name:'Müllerian duct'};me.G.add(t);me.dyn.push(t);});
  me.ut.visible=zip>.05;me.ut.scale.set(.06+.06*zip,.04+.15*zip,.07);me.ut.position.y=-.5+.08*zip;
  me.pros.visible=XY&&d>=66;me.pros.scale.setScalar(XY?Math.max(.01,sstep(66,80,d)):.01);
  me.lW.userData.want=wo>.3;me.lM.userData.want=form>.5&&erase<.6;me.lP.userData.want=me.pros.visible;me.lU.userData.want=zip>.5;
  const gl=XY?(testis>.5?'Testis (cords forming)':'Gonad (the same in both)'):(ovary>.5?'Ovary':'Gonad (the same in both)');
  if(me.lG.userData.t!==gl){const p=me.lG.position.clone();me.G.remove(me.lG);me.lbls.splice(me.lbls.indexOf(me.lG),1);me.lG=sdL(me,gl,p,XY&&testis>.5?SDC.tes:!XY&&ovary>.5?SDC.ova:SDC.gon);me.lG.userData.t=gl;}}
// the outer genitalia: the same three parts in both, with matching colours (homology)
function sdOuter(sex){const G=new THREE.Group(),me={G,sex,lbls:[],dyn:[]};
  const base=new THREE.Mesh(new THREE.CircleGeometry(.75,40),kmat('#e3b9a6',{roughness:.8}));base.position.z=-.06;G.add(base);
  me.tub=new THREE.Mesh(new THREE.SphereGeometry(1,20,16),kmat(SDC.tub));G.add(me.tub);
  me.sw=[1,-1].map(()=>{const s=new THREE.Mesh(new THREE.SphereGeometry(1,22,16),kmat(SDC.swell));G.add(s);return s;});
  sdL(me,sex==='XY'?'Tubercle → glans':'Tubercle → clitoris',[.5,.55,.1],SDC.tub,.05);sdL(me,sex==='XY'?'Folds → underside of the shaft':'Folds → labia minora',[-.55,.15,.1],SDC.fold,.05);sdL(me,sex==='XY'?'Swellings → scrotum':'Swellings → labia majora',[.5,-.62,.1],SDC.swell,.05);
  sdL(me,sex==='XY'?'46,XY':'46,XX',[0,.98,0],sex==='XY'?SDC.tes:SDC.ova,.08);return me;}
function sdOuterSet(me,m){const XY=me.sex==='XY';me.dyn.forEach(o=>{me.G.remove(o);o.geometry.dispose();});me.dyn=[];
  const len=XY?.12+.3*m:.12-.03*m,r=XY?.075+.02*m:.075-.025*m;me.tub.scale.set(r,len,r*1.1);me.tub.position.set(0,.3-(XY?.12*m:0),.08+(XY?.22*m:0));me.tub.rotation.x=XY?-.9*m:0;
  for(const sd of [1,-1]){const fx=XY?.1*(1-m)+.004:.1+.02*m,pts=[[sd*fx,.18,.06],[sd*(fx+.02),0,.07],[sd*fx,-.28,.05]];const t=new THREE.Mesh(tubeGeo(pts,.04,.03,8),kmat(SDC.fold));me.G.add(t);me.dyn.push(t);}
  if(XY&&m>.6){const rp=new THREE.Mesh(tubeGeo([[0,.1,.11],[0,-.3,.13],[0,-.62,.2]],.006,.006,5),kmat('#7a4b3a'));me.G.add(rp);me.dyn.push(rp);}
  me.sw.forEach((s,i)=>{const sd=i?-1:1;if(XY){s.position.set(sd*(.32-.2*m),-.05-.45*m,.02+.06*m);s.scale.set(.16,.17+.03*m,.12+.04*m);}else{s.position.set(sd*(.32-.08*m),-.08-.08*m,.02);s.scale.set(.11-.02*m,.25+.12*m,.09);}});}
// testis descent on a rail (side view)
function sdDescent(){const G=new THREE.Group(),me={G,lbls:[]};
  G.add(new THREE.Mesh(tubeGeo([[0,1.1,-.05],[0,.6,0],[0,0,.05],[0,-.5,.05]],.45,.38,24),kmat('#e3b9a6',{transparent:true,opacity:.12,depthWrite:false})));
  const kid=new THREE.Mesh(new THREE.SphereGeometry(1,20,14),kmat('#a14a4a'));kid.position.set(0,.75,-.28);kid.scale.set(.09,.16,.07);G.add(kid);
  me.rail=new THREE.CatmullRomCurve3([[0,.6,-.2],[0,.2,-.05],[0,-.32,.3],[0,-.55,.45],[0,-.82,.5]].map(VV));
  G.add(new THREE.Mesh(tubeGeo(me.rail.getPoints(40),.01,.01,6),kmat('#4a5560',{transparent:true,opacity:.6})));
  G.add(new THREE.Mesh(tubeGeo([[0,.9,.42],[0,.2,.45],[0,-.35,.38]],.012,.012,6),kmat('#9fb0bb')));
  const scr=new THREE.Mesh(new THREE.SphereGeometry(.15,20,14),kmat(SDC.swell,{transparent:true,opacity:.45,depthWrite:false}));scr.position.set(0,-.8,.5);G.add(scr);
  me.tes=new THREE.Mesh(new THREE.SphereGeometry(1,20,14),kmat(SDC.tes));me.tes.scale.set(.06,.09,.06);G.add(me.tes);me.gub=null;
  sdL(me,'Kidney',[0,.98,-.3],'#a14a4a');sdL(me,'Belly wall',[0,.8,.6],'#9fb0bb');sdL(me,'Inguinal ring',[0,-.22,.62],'#9fb0bb');sdL(me,'Scrotum',[0,-1.03,.55],SDC.swell);me.lT=sdL(me,'Testis',[0,0,0],SDC.tes);me.lGb=sdL(me,'Gubernaculum',[0,0,0],'#c9a227',.045);return me;}
function sdDescentSet(me,wk){const u=wk<10?0:wk<=23?.55*sstep(10,23,wk):wk<24?.55:.55+.45*sstep(24,34,wk),p=me.rail.getPointAt(u);me.tes.position.copy(p);me.lT.position.copy(p).add(new V3(0,.06,-.28));
  if(me.gub){me.G.remove(me.gub);me.gub.geometry.dispose();}const pts=[];for(let i=0;i<=12;i++)pts.push(me.rail.getPointAt(Math.min(1,u+(1-u)*i/12)));
  if(u<.97){me.gub=new THREE.Mesh(tubeGeo(pts,.02*(1-u)+.004,.006,6),kmat('#c9a227'));me.G.add(me.gub);}else me.gub=null;
  me.lGb.position.copy(me.rail.getPointAt(Math.min(1,u+(1-u)*.5))).add(new V3(0,0,.28));me.lGb.userData.want=u<.9;}
// germ cells travel: yolk sac → hindgut → dorsal mesentery → genital ridges
function sdGerm(){const G=new THREE.Group(),me={G,lbls:[]};
  const ys=new THREE.Mesh(new THREE.SphereGeometry(.28,24,18),kmat('#f6d365',{transparent:true,opacity:.5,depthWrite:false}));ys.position.set(0,-.75,.35);G.add(ys);
  G.add(new THREE.Mesh(tubeGeo([[0,.8,.1],[0,.2,.12],[0,-.35,.1],[0,-.55,.05]],.07,.07,12),kmat('#e9a1a1',{transparent:true,opacity:.35,depthWrite:false})));
  for(const sd of [1,-1]){const r=new THREE.Mesh(new THREE.SphereGeometry(1,20,14),kmat(SDC.gon));r.position.set(sd*.3,.25,-.25);r.scale.set(.06,.28,.06);G.add(r);}
  me.paths=[1,-1].map(sd=>new THREE.CatmullRomCurve3([[0,-.6,.25],[0,-.45,.12],[0,-.25,.08],[sd*.05,-.05,-.1],[sd*.2,.15,-.22],[sd*.3,.3,-.25]].map(VV)));
  const N=PHONE?24:40;me.im=new THREE.InstancedMesh(new THREE.SphereGeometry(.022,10,8),new THREE.MeshBasicMaterial({color:col('#fff3b0')}),N);me.ph=[...Array(N)].map((_,i)=>[i%2,(i*.6180339)%1]);G.add(me.im);
  sdL(me,'Yolk-sac wall',[.45,-.9,.4],'#f6d365');sdL(me,'Hindgut',[-.4,-.25,.15],'#e9a1a1');sdL(me,'Genital ridges (future gonads)',[.6,.55,-.25],SDC.gon);sdL(me,'Germ cells (glowing)',[-.55,.2,0],'#fff3b0');return me;}
function sdGermSet(me,k){const M=new THREE.Matrix4();me.ph.forEach(([s,o],i)=>{const u=clamp(k*1.4-o*.4,0,1),p=me.paths[s].getPointAt(u);M.makeTranslation(p.x,p.y,p.z);me.im.setMatrixAt(i,M);});me.im.instanceMatrix.needsUpdate=true;}
// follicles in the ovary cortex
function sdFoll(){const G=new THREE.Group(),me={G,lbls:[]};const ov=new THREE.Mesh(new THREE.SphereGeometry(1,40,28,0,Math.PI*1.5),kmat(SDC.ova,{side:THREE.DoubleSide,roughness:.7}));ov.scale.set(.9,.55,.55);ov.rotation.y=Math.PI;G.add(ov);
  const N=PHONE?50:110,R=rnd(21),oo=new THREE.InstancedMesh(new THREE.SphereGeometry(.035,12,10),kmat('#fff7e6'),N),gc=new THREE.InstancedMesh(new THREE.SphereGeometry(.018,8,6),kmat('#e5989b'),N*8),M=new THREE.Matrix4(),Q=new THREE.Quaternion(),S=new V3(1,.35,1);
  let k=0;for(let i=0;i<N;i++){let v,a;do{v=new V3(R()*2-1,R()*2-1,R()*2-1);a=Math.atan2(-v.z,v.x);}while(v.length()>1||v.length()<.2||a<0&&a>-Math.PI/2);v.normalize().multiplyScalar(.82+R()*.1);v.set(v.x*.9,v.y*.55,v.z*.55);
    M.makeTranslation(v.x,v.y,v.z);oo.setMatrixAt(i,M);for(let j=0;j<8;j++){const b=j/8*Math.PI*2,o=new V3(Math.cos(b)*.045,Math.sin(b)*.045,0);Q.setFromUnitVectors(new V3(0,1,0),o.clone().normalize());M.compose(v.clone().add(o),Q,S);gc.setMatrixAt(k++,M);}}
  G.add(oo,gc);sdL(me,'Ovary (cut open)',[-.6,.72,0],SDC.ova,.05);sdL(me,'Primordial follicles: one egg cell…',[.8,.5,.4],'#fff7e6',.045);sdL(me,'…wrapped by flat granulosa cells',[.8,.36,.4],'#e5989b',.045);return me;}

const SD={s:null,i:0,view:'both',sc:{},cur:null,t:0,m:null,wk:null,sry:false};
const SDSTOPS=[
 {id:'germ',t:'Germ cells travel',d:[22,36],clk:()=>K.clk('days ~22–36','~5–7 weeks'),sc:'germ',src:'gen',
  txt:'The cells that will become eggs or sperm start outside the embryo, in the wall of the yolk sac. They travel through the hindgut and its hanging membrane (the dorsal mesentery) to the genital ridges, where the gonads form. This happens the same way in XX and XY.'},
 {id:'kit',t:'The shared kit',d:[34,40],clk:()=>K.clk('weeks 5–6','weeks 7–8'),sc:'inner',src:'gen',
  txt:'Chromosomal sex is set at fertilization, but "until approximately the sixth week post-fertilization, no sexual difference is observable". Every embryo builds the same kit: a gonad that can become either, two pairs of ducts (Wolffian in blue, Müllerian in red) and the same outer folds.'},
 {id:'sry',t:'SRY switches on (XY)',d:[41,54],clk:()=>K.clk('days 41–44','~8 weeks'),sc:'inner',src:'sry',casc:true,
  txt:'In XY embryos the SRY gene on the Y switches on. It turns on SOX9, which makes Sertoli cells, which build testis cords. XX gonads have no SRY; their own program comes a little later.'},
 {id:'fuse',t:'Müllerian fusion (XX)',d:[54,72],clk:()=>K.clk('day 56','~10 weeks'),sc:'inner',src:'gen',
  txt:'In XX embryos the lower ends of the two red ducts zip together into the uterus, cervix and upper vagina; their free upper ends become the uterine tubes.'},
 {id:'horm',t:'Testis hormones (XY)',d:[54,66],clk:()=>K.clk('weeks 8–9','weeks 10–11'),sc:'inner',src:'sry',badge:['differ','StatPearls puts Leydig-cell testosterone "by eight weeks" in one place and in weeks 9–10 in another, so the app shows weeks 8–9.'],
  txt:'Sertoli cells make AMH, which dissolves the red Müllerian ducts from the top down. Leydig cells make testosterone, which keeps and thickens the blue Wolffian ducts. They become the epididymis, vas deferens, seminal vesicles and ejaculatory duct (standard textbook content; the fetched sources confirmed only that testosterone keeps the ducts and that seminal vesicles appear by week 12).'},
 {id:'gone',t:'Müllerian ducts gone; prostate buds (XY)',d:[64,80],clk:()=>K.clk('week 10','week 12'),sc:'inner',src:'sry',
  txt:'By week 10 after fertilization the Müllerian ducts are gone in XY embryos, and prostate buds sprout from the urogenital sinus.'},
 {id:'ovary',t:'The ovary program (XX)',d:[66,100],clk:()=>K.clk('~week 10','~week 12'),sc:'inner',src:'ov',gauge:true,
  txt:'The ovary becomes visible. It is an active program, not just a "default": WNT4 and RSPO1 stabilize β-catenin, which suppresses SOX9 (the testis switch), and FOXL2 keeps the ovary an ovary. Egg precursors start meiosis, and the Wolffian ducts fade.'},
 {id:'outer',t:'Outer genitalia',d:[63,140],clk:()=>K.clk('weeks 9–14 (male); 11–20 (female)','weeks 11–16 (male); 13–22 (female)'),sc:'outer',src:'gen',morph:true,
  txt:'The same three parts shape both. DHT (made from testosterone by the enzyme 5α-reductase type 2) lengthens the tubercle and fuses the folds and swellings; without androgens the folds stay mostly open. Male genitalia are recognizable by about week 12 and "typically complete by 14 weeks"; female genitalia develop from week 11 to 20. Matching colours show which parts match.'},
 {id:'foll',t:'Follicles form (XX)',d:[105,126],clk:()=>K.clk('weeks 15–18','weeks 17–20'),sc:'foll',src:'gen',
  txt:'Single egg cells are wrapped by flat granulosa cells, making primordial follicles. Pinch or scroll to zoom into the ovary\'s outer layer (the cortex).'},
 {id:'desc',t:'Testis descent (XY)',d:[70,238],clk:()=>K.clk('phase 1 ~weeks 10–23; phase 2 ~weeks 24–34','phase 1 ~weeks 12–25; phase 2 ~weeks 26–36'),sc:'desc',src:'des',wk:true,badge:['differ','The clock varies by source: other sources end descent at weeks 25–35 or 27–30 after conception, partly because they use different clocks.'],
  txt:'The testes start high, near the kidneys. In phase 1, INSL3 makes the gubernaculum pull each testis down to the inguinal ring; in phase 2, androgens finish the move into the scrotum. 2–4% of newborn boys have an undescended testis.'},
 {id:'eggs',t:'How many eggs?',d:[140,140],clk:()=>K.clk('from ~20 weeks to puberty','from ~22 weeks'),sc:'foll',src:'egg',chart:true,badge:['debated','The classic figures trace back to Baker\'s 1963 counts of two ovary pairs per time point. Independent studies often find about 10× fewer.'],
  txt:'The classic teaching: about 6–7 million germ cells at about 20 weeks, 1–2 million at birth and 300,000–400,000 at puberty. A 2025 review found these come from Baker\'s 1963 counts of just two ovary pairs per time point. Independent studies often find about 10× fewer, and models suggest only about 1% of newborns have a million or more.'}];
function sdScene(key){if(SD.sc[key])return SD.sc[key];let sc;
  if(key==='inner'||key==='outer'){const mk=key==='inner'?sdInner:sdOuter,A=mk('XX'),Bm=mk('XY'),g=new THREE.Group();g.add(A.G,Bm.G);sc={g,parts:[A,Bm],lb:()=>[...A.lbls,...Bm.lbls]};}
  else{const D=key==='desc'?sdDescent():key==='germ'?sdGerm():sdFoll();sc={g:D.G,D,lb:()=>D.lbls};}
  sc.g.visible=false;SD.s.scene.add(sc.g);SD.sc[key]=sc;return sc;}
function sdApplyView(sc){if(!sc.parts)return;const [A,Bm]=sc.parts,both=SD.view==='both';A.G.visible=SD.view!=='XY';Bm.G.visible=SD.view!=='XX';A.G.position.x=both?-1.05:0;Bm.G.position.x=both?1.05:0;}
function sdCam(S,q){const both=SD.view==='both',C={inner:both?[[0,.2,5.6],[0,.2,0]]:[[0,.2,3.6],[0,.2,0]],outer:both?[[0,.1,4.2],[0,.1,0]]:[[0,.1,2.6],[0,.1,0]],desc:[[4.6,.2,.3],[0,.08,.15]],germ:[[2.6,.4,3.2],[0,0,0]],foll:[[2,.7,1.7],[.15,0,.1]]}[S.sc];SD.s.fly(VV(C[0]),VV(C[1]),q?.01:.8);}
function sdGo(i,quiet){SD.freeze=false;SD.i=clamp(i,0,SDSTOPS.length-1);const S=SDSTOPS[SD.i],root=SD.root;for(const k in SD.sc)SD.sc[k].g.visible=false;
  const sc=sdScene(S.sc);SD.cur=sc;sc.g.visible=true;sdApplyView(sc);SD.t=0;SD.m=null;SD.wk=null;sdCam(S,quiet);
  $q(root,'.sdRange').value=SD.i;$q(root,'.sdRange').setAttribute('aria-valuetext',S.t);$q(root,'.sdViewRow').hidden=!sc.parts;
  const casc=S.casc?`<div class="sdCasc" aria-label="Gene cascade: SRY, then SOX9, then Sertoli cells, then testis cords"><span>SRY</span>→<span>SOX9</span>→<span>Sertoli cells</span>→<span>Testis cords</span></div>`:'';
  const gauge=S.gauge?`<div class="sdGauge" role="img" aria-label="Tug of war between beta-catenin and SOX9"><div class="sdGL">β-catenin (ovary)</div><div class="sdGBar"><i class="sdNeedle"></i></div><div class="sdGR">SOX9 (testis)</div></div>
    ${seg('sdsry','What if SRY were',[['off','Absent (typical XX)'],['on','Present (typical XY)']],SD.sry?'on':'off')}<p class="sdGT" aria-live="polite"></p>`:'';
  const morph=S.morph?`<div class="gwSlide"><label class="gwLab" for="sdMorph">Shape</label><input type="range" id="sdMorph" class="gwRange sdMorph" min="0" max="100" value="0" aria-label="Shape: from the shared start to the typical end shape"></div>
    <div class="sdLeg"><span style="--c:${SDC.tub}">Tubercle → glans / clitoris</span><span style="--c:${SDC.fold}">Folds → underside of the shaft / labia minora</span><span style="--c:${SDC.swell}">Swellings → scrotum / labia majora</span></div>`:'';
  const wk=S.wk?`<div class="gwSlide"><label class="gwLab" for="sdWk">Week</label><input type="range" id="sdWk" class="gwRange sdWk" min="8" max="38" value="8" aria-label="Week after fertilization"></div><p class="sdWkV" aria-live="polite"></p>`:'';
  $q(root,'.sdInfo').innerHTML=`<span class="ktag">Stop ${SD.i+1} of ${SDSTOPS.length}</span><h4>${esc(S.t)}</h4>${S.clk()}<p>${esc(S.txt)} ${S.badge?B(S.badge[0],S.badge[1]):''}</p>${casc}${gauge}${morph}${wk}${S.chart?'<div class="sdChart"></div>':''}<p class="ksrc">${esc(SDR[S.src])}</p>`;
  if(S.chart)K.chart($q(root,'.sdChart'),{title:'Egg cells in both ovaries (millions)',h:260,x:{min:0,max:2,ticks:[0,1,2],fmt:v=>['~20 weeks','Birth','Puberty'][Math.round(v)]||'',label:'Age'},y:{min:0,max:7,label:'Millions'},rpad:120,tableX:[0,1,2],
    series:[{name:'Classic textbook',slot:1,pts:[[0,6.5],[1,1.5],[2,.35]],dots:[[0,6.5],[1,1.5],[2,.35]]},{name:'About 10× fewer',slot:2,dash:true,pts:[[0,.65],[1,.15],[2,.035]],dots:[[0,.65],[1,.15],[2,.035]]}],
    note:'The middle of each classic range. The dashed line is the classic line divided by 10, to show the size of the gap; it is not a fitted curve.'});
  if(S.gauge)sdGauge();$q(root,'.sdPrev').disabled=SD.i===0;$q(root,'.sdNext').disabled=SD.i===SDSTOPS.length-1;sdFrame(0);if(!quiet)K.snd.play('tap');}
function sdGauge(){const n=$q(SD.root,'.sdNeedle'),t=$q(SD.root,'.sdGT');if(!n)return;n.style.left=SD.sry?'84%':'16%';t.textContent=SD.sry?'With SRY, SOX9 wins and the gonad becomes a testis.':'Without SRY, β-catenin keeps SOX9 off and FOXL2 holds the ovary program: the gonad becomes an ovary. An active program, not just a "default".';}
// the animation for the current stop: k runs 0→1, holds, then repeats
function sdFrame(dt){const S=SDSTOPS[SD.i],sc=SD.cur;if(!sc)return;SD.t+=dt;const L=6,k=SD.freeze?1:ease(clamp((SD.t%(L+2))/L,0,1));
  if(S.sc==='inner'){const d=S.d[0]+(S.d[1]-S.d[0])*k;sc.parts.forEach(p=>sdInnerSet(p,d));SD.s.say(`Day ${Math.round(d)} after fertilization (gestational age about ${Math.floor(ga(d))} weeks). Schematic, not to scale.`);}
  else if(S.sc==='outer'){const mm=SD.m!=null?SD.m:k;sc.parts.forEach(p=>sdOuterSet(p,mm));const r=$q(SD.root,'.sdMorph');if(r&&SD.m==null)r.value=Math.round(mm*100);SD.s.say(SD.m!=null?'Moved by hand. Press Replay to watch it again.':'Both shapes grow from the same start. Schematic, not to scale.');}
  else if(S.sc==='desc'){const w=SD.wk!=null?SD.wk:8+30*k;sdDescentSet(sc.D,w);const r=$q(SD.root,'.sdWk'),v=$q(SD.root,'.sdWkV');if(r&&SD.wk==null)r.value=Math.round(w);
    if(v)setLive(v,`Week ${Math.round(w)} after fertilization: ${w<10?'starting high, near the kidney':w<=23?'phase 1 (INSL3 and the gubernaculum)':w<24?'at the inguinal ring':w<=34?'phase 2 (androgens)':'in the scrotum'}`,'textContent');SD.s.say('Side view. Schematic, not to scale.');}
  else if(S.sc==='germ'){sdGermSet(sc.D,k);SD.s.say(`Day ${Math.round(22+14*k)} after fertilization.`);}
  else{sc.g.rotation.y=Math.sin(SD.t*.3)*.25;SD.s.say('Pinch or scroll to zoom into the outer layer.');}}
VIEWS.push({id:'sexdev',t:'How male and female develop',
 build(el){SD.root=el;el.innerHTML=`<p class="kintro">XX and XY embryos start with the same kit. ${SDSTOPS.length} stops show how each path unfolds, with both clocks. Schematic models built by the app: clinical, not to scale.</p>
   <div class="gwSlide"><label class="gwLab" for="sdRange">Stop</label><input type="range" id="sdRange" class="gwRange sdRange" min="0" max="${SDSTOPS.length-1}" step="1" value="0" aria-label="Sex development: pick a stop"></div>
   <div class="krow"><button type="button" class="btn sdPrev">Previous stop</button><button type="button" class="btn sdNext">Next stop</button><button type="button" class="btn sdReplay">Replay</button><span class="sdViewRow">${seg('sdview','Show',[['both','Side by side'],['XX','46,XX'],['XY','46,XY']],'both')}</span></div>
   <div class="sdHost"></div><div class="kcard sdInfo" aria-live="polite"></div>${K.learn()}`;
  const s=stageBox($q(el,'.sdHost'),{bg:0x0c1215,fov:35,minD:.2,maxD:9});SD.s=s;let dc=0;hookTap(s,()=>SD.cur&&SD.cur.parts?SD.cur.g:null);
  s.ticks.add(dt=>{sdFrame(dt);dc+=dt;if(dc>.15&&SD.cur){dc=0;const lb=SD.cur.lb().filter(l=>{let o=l;while(o){if(!o.visible)return false;o=o.parent;}return true;});declutter(s,lb);}});
  const r=$q(el,'.sdRange');r.addEventListener('input',()=>sdGo(+r.value));
  el.addEventListener('click',e=>{if(e.target.closest('.sdPrev'))sdGo(SD.i-1);if(e.target.closest('.sdNext'))sdGo(SD.i+1);if(e.target.closest('.sdReplay')){SD.t=0;SD.m=null;SD.wk=null;K.snd.play('tap');}});
  el.addEventListener('input',e=>{if(e.target.classList.contains('sdMorph'))SD.m=+e.target.value/100;if(e.target.classList.contains('sdWk'))SD.wk=+e.target.value;});
  onSeg(el,'sdview',v=>{SD.view=v;if(SD.cur){sdApplyView(SD.cur);sdCam(SDSTOPS[SD.i]);}K.mark();});
  onSeg(el,'sdsry',v=>{SD.sry=v==='on';sdGauge();K.snd.play('tap');});},
 async show(){SD.s.show();sdGo(SD.i,true);},hide(){}});

/* ================= Differences of sex development (Round G) =================
   Each condition is shown at the step of the pathway where it acts. Facts and numbers from the research file only.
   Plain biology, condition names, no value words. */
const DSDSRC={sp:'StatPearls (NCBI) NBK557435',cah:'MedlinePlus Genetics: 21-hydroxylase deficiency',ais:'MedlinePlus Genetics: androgen insensitivity syndrome',ard:'StatPearls (NCBI) NBK539904: 5-alpha-reductase deficiency',tur:'StatPearls (NCBI) NBK554621: Turner syndrome',kli:'NICHD: Klinefelter syndrome'};
K.addTerms('t-sexdev',[
 {k:'DSD',p:'',r:'differences of sex development',d:'Conditions in which chromosomal, gonadal and anatomical sex are not typical or do not match. Grouped as sex-chromosome DSD, 46,XY DSD and 46,XX DSD.',c:['karyotype']},
 {k:'androgen receptor',p:'AN-dro-jen',r:'',d:'The protein inside cells that testosterone and DHT bind to. It is made from the AR gene on the X chromosome.',c:['DHT']},
 {k:'5α-reductase type 2',p:'five-AL-fuh re-DUCK-tays',r:'',d:'The enzyme that converts testosterone to the stronger DHT, which shapes the outer male genitalia.',c:['DHT']},
 {k:'21-hydroxylase',p:'twenty-one high-DROCK-sil-ays',r:'',d:'An adrenal enzyme needed to make cortisol. When it does not work, the adrenal makes extra androgens.',c:[]}]);
const DSDC=[
 {id:'turner',t:'Turner syndrome (45,X)',step:0,grp:'Sex-chromosome DSD',kar:'X',freq:'About 1 in 2,000–2,500 female births.',src:'tur',
  txt:'One X chromosome instead of two. The difference is in the karyotype itself, at fertilization or in the first cell divisions.',ctr:true},
 {id:'kline',t:'Klinefelter syndrome (47,XXY)',step:0,grp:'Sex-chromosome DSD',kar:'XXY',freq:'About 1 in 500–1,000 male births; often underdiagnosed.',src:'kli',
  txt:'An extra X chromosome alongside X and Y. The difference is in the karyotype itself.',ctr:true},
 {id:'cah',t:'Congenital adrenal hyperplasia (21-hydroxylase deficiency)',step:2,grp:'46,XX DSD (the most common cause of atypical genitalia)',kar:'XX',freq:'Classic form: about 1 in 15,000 newborns.',src:'cah',
  txt:'The adrenal gland cannot make enough cortisol and makes extra androgens instead. In 46,XX fetuses these androgens virilize the outer genitalia, while the internal organs (ovaries, uterus) stay female-typical.'},
 {id:'ard',t:'5α-reductase type 2 deficiency',step:3,grp:'46,XY DSD',kar:'XY',freq:'Rare; no reliable prevalence figure was found.',src:'ard',
  txt:'Testosterone is made but is not converted to DHT at the genital tubercle. Genitalia at birth range from female-appearing to mildly atypical, and puberty can bring marked virilization.'},
 {id:'ais',t:'Complete androgen insensitivity (AR gene)',step:4,grp:'46,XY DSD',kar:'XY',freq:'About 2–5 per 100,000.',src:'ais',
  txt:'Testes form and make testosterone, but the androgen receptor does not respond: a lock that ignores the key. The outer anatomy is female-typical, the testes stay inside the body, and there is no uterus (AMH still removed the Müllerian ducts).'}];
const DSDSTEP=[['Chromosomes','karyotype'],['Gonad','testis or ovary'],['Hormones','testis, adrenal'],['Converter','T → DHT'],['Receptor','androgen receptor'],['Body','outer genitalia']];
function dsdPath(c){const W=640,H=150,n=DSDSTEP.length,bw=98,gap=(W-20-n*bw)/(n-1);let g=`<svg viewBox="0 0 ${W} ${H}" class="dsdSvg" role="img" aria-label="${esc('The pathway, with '+c.t+' acting at: '+DSDSTEP[c.step][0])}"><defs><marker id="dsdA" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0 0L8 4L0 8z" fill="#5d6b75"/></marker></defs>`;
  DSDSTEP.forEach(([a,b],i)=>{const x=10+i*(bw+gap),on=i===c.step;if(i)g+=`<line x1="${x-gap+2}" y1="60" x2="${x-4}" y2="60" stroke="#5d6b75" stroke-width="2" marker-end="url(#dsdA)"/>`;
    g+=`<g class="dsdN${on?' on':''}"><rect x="${x}" y="30" width="${bw}" height="60" rx="10"/><text x="${x+bw/2}" y="56" text-anchor="middle" class="t1">${esc(a)}</text><text x="${x+bw/2}" y="74" text-anchor="middle" class="t2">${esc(b)}</text></g>`;
    if(on)g+=`<text x="${x+bw/2}" y="${H-22}" text-anchor="middle" class="dsdHere">▲ acts here</text>`;});
  return g+'</svg>';}
function dsdKary(k){const sz=[100,96,82,78,74,70,66,60,58,56,56,54,46,44,42,38,36,34,28,28,22,22],W=640,H=150;let g=`<svg viewBox="0 0 ${W} ${H}" class="dsdSvg" role="img" aria-label="${esc('Karyotype, schematic: 22 pairs plus '+k)}">`;
  sz.forEach((h,i)=>{const x=12+i*25.5,y=70-h*.5;g+=`<rect x="${x}" y="${y}" width="7" height="${h*.9}" rx="3.5" class="dsdC"/><rect x="${x+9}" y="${y}" width="7" height="${h*.9}" rx="3.5" class="dsdC"/>`;});
  const sx=[...k].map((c,j)=>{const x=580+j*14,h=c==='X'?76:26,y=70-38;return `<rect x="${x}" y="${y}" width="9" height="${h*.9}" rx="4.5" class="dsdC ${c}"/><text x="${x+4.5}" y="${y+h*.9+14}" text-anchor="middle" class="t2">${c}</text>`;}).join('');
  return g+sx+`<text x="12" y="${H-8}" class="t2">Pairs 1–22 (schematic sizes)</text><text x="636" y="${H-8}" text-anchor="end" class="t2">Sex chromosomes</text></svg>`;}
function dsdArt(c){const S=`<svg viewBox="0 0 320 150" class="dsdSvg dsdArt" role="img" aria-label="`;
  if(c.id==='ais')return S+`A key (testosterone or DHT) and a lock (the androgen receptor) that does not respond"><g class="dsdKey"><circle cx="70" cy="75" r="22"/><rect x="88" y="70" width="70" height="10" rx="3"/><rect x="140" y="80" width="8" height="12"/><rect x="128" y="80" width="6" height="9"/></g><text x="70" y="125" text-anchor="middle" class="t2">Testosterone / DHT</text><g class="dsdLock"><rect x="200" y="60" width="70" height="60" rx="8"/><path d="M214 60v-16a21 21 0 0 1 42 0v16" fill="none"/><circle cx="235" cy="88" r="7" class="hole"/></g><text x="235" y="140" text-anchor="middle" class="t2">Receptor: no response</text></svg>`;
  if(c.id==='ard')return S+`Testosterone reaching a converter that is blocked, so little DHT is made"><circle cx="50" cy="75" r="20" class="dsdMol"/><text x="50" y="80" text-anchor="middle" class="t1">T</text><text x="50" y="112" text-anchor="middle" class="t2">Testosterone</text><line x1="74" y1="75" x2="120" y2="75" class="dsdArr"/><rect x="125" y="50" width="80" height="50" rx="10" class="dsdBlock"/><text x="165" y="72" text-anchor="middle" class="t1">5α-reductase</text><text x="165" y="88" text-anchor="middle" class="t2">type 2</text><line x1="130" y1="98" x2="200" y2="52" class="dsdX"/><line x1="210" y1="75" x2="250" y2="75" class="dsdArr faint"/><circle cx="275" cy="75" r="20" class="dsdMol faint"/><text x="275" y="80" text-anchor="middle" class="t1">DHT</text><text x="165" y="132" text-anchor="middle" class="t2">Little DHT reaches the genital tubercle</text></svg>`;
  if(c.id==='cah')return S+`An adrenal gland sending out extra androgens because one enzyme step to cortisol is blocked"><path d="M40 110 Q80 30 130 60 Q170 80 140 115 Z" class="dsdAdr"/><text x="90" y="135" text-anchor="middle" class="t2">Adrenal gland</text><text x="180" y="45" class="t1">Cortisol</text><line x1="150" y1="60" x2="175" y2="45" class="dsdArr faint"/><line x1="158" y1="62" x2="170" y2="44" class="dsdX"/><g class="dsdFlow"><circle cx="175" cy="95" r="6"/><circle cx="205" cy="100" r="6"/><circle cx="235" cy="92" r="6"/><circle cx="265" cy="98" r="6"/></g><text x="230" y="128" text-anchor="middle" class="t1">Extra androgens</text></svg>`;
  return S+`The karyotype"></svg>`;}
const DSDS={i:0};
function dsdShow(i){DSDS.i=i;const c=DSDC[i],r=DSDS.root;$a(r,'.dsdPick button').forEach((b,j)=>b.setAttribute('aria-pressed',String(j===i)));
  $q(r,'.dsdBody').innerHTML=`<div class="kcard"><span class="ktag">${esc(c.grp)}</span><h4>${esc(c.t)}</h4><p>${esc(c.txt)}</p><p><b>How common:</b> ${esc(c.freq)}</p>
    ${c.ctr?`<p>Whether this counts as a DSD "remains controversial". ${B('debated','StatPearls NBK557435: whether Turner syndrome, Klinefelter syndrome and simple hypospadias count as DSD remains controversial.')}</p>`:''}
    <div class="dsdFig">${dsdPath(c)}</div><div class="dsdFig">${c.step===0?dsdKary(c.kar):dsdArt(c)}</div>
    <p class="ksrc">${esc(DSDSRC[c.src])}; ${esc(DSDSRC.sp)}. People with DSD have varied identities and outcomes.</p></div>`;}
VIEWS.push({id:'dsd',t:'Differences (DSD)',
 build(el){DSDS.root=el;el.innerHTML=`<p class="kintro">Differences of sex development (DSD) are conditions in which chromosomal, gonadal and anatomical sex are not typical or do not match. They are grouped as sex-chromosome DSD, 46,XY DSD and 46,XX DSD. Atypical genitalia occur in about 1 in 1,000–4,500 births, and congenital adrenal hyperplasia is the most common cause. Each condition below is shown at the step of the pathway where it acts. People with DSD have varied identities and outcomes.</p>
   <div class="kchips dsdPick" role="group" aria-label="Pick a condition">${DSDC.map((c,i)=>`<button type="button" data-i="${i}" aria-pressed="false" aria-label="${esc(c.t)}">${esc(c.t.replace(/ \(.*\)$/,''))}</button>`).join('')}</div>
   <div class="dsdBody" aria-live="polite"></div><p class="ksrc">${esc(DSDSRC.sp)}.</p>${K.learn()}`;
  $q(el,'.dsdPick').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;dsdShow(+b.dataset.i);K.snd.play('tap');});},
 async show(){dsdShow(DSDS.i);},hide(){}});

/* ================= Birth (Round H) =================
   Clinical, non-graphic: the see-through mother view from Pregnancy, at week 40. Stage 2 shows the pelvis bones only.
   Facts: StatPearls (NCBI) NBK544290, Normal Labor: Physiology, Evaluation, and Management (outside the research file). */
const BSRC='StatPearls (NCBI) NBK544290: Normal Labor: Physiology, Evaluation, and Management (2025).';
K.addTerms('t-repro',[
 {k:'dilation',p:'dy-LAY-shun',r:'Latin dilatare "to spread out"',d:'The opening of the cervix during labor, from closed to 10 cm.',c:['effacement'],b:'out',bt:BSRC},
 {k:'effacement',p:'ee-FACE-ment',r:'French "wiping out"',d:'The thinning and shortening of the cervix during labor.',c:['dilation'],b:'out',bt:BSRC},
 {k:'cardinal movements',p:'',r:'',d:'The turns the baby makes to pass through the pelvis: engagement, flexion, descent, internal rotation, extension, external rotation (restitution) and expulsion.',c:[],b:'out',bt:BSRC}]);
const BMOV=[['Engagement','The head settles into the top opening of the pelvis.'],['Flexion','The chin tucks to the chest, so the smallest part of the head leads.'],['Descent','The head moves down through the pelvis.'],
 ['Internal rotation','The head turns to line up with the widest part of the lower pelvis.'],['Extension','The head tips back as it passes under the pubic bone.'],['External rotation','The head turns back to line up with the shoulders (restitution).'],['Expulsion','The shoulders and body follow.']];
const BST=[
 {t:'Stage 1: the cervix opens',txt:'Regular contractions make the cervix thin (efface) and open (dilate), from closed to 10 cm. The latent phase is slow, from 0 to about 6 cm; it can last up to 20 hours in a first birth on Friedman\'s classic curve. In the active phase, from about 6 cm, about 95% open 1–2 cm an hour.'},
 {t:'Stage 2: the baby is born',txt:'From full dilation (10 cm) to birth. The baby turns as it passes through the pelvis, lining up its widest parts with the widest parts of the pelvis: the cardinal movements. On average this stage lasts 0.6 hours in a first birth without an epidural, and 0.1–0.2 hours after an earlier vaginal birth (Zhang\'s data). Shown with the pelvis bones only.'},
 {t:'Stage 3: the placenta',txt:'After the birth the placenta separates from the wall of the uterus and is delivered, usually within 5 to 30 minutes. Three signs show it has separated: a gush of blood, the cord getting longer, and the top of the uterus becoming rounder. The uterus contracts and shrinks.'}];
const BI={s:null,st:0,k:0,play:true,g:null,head:null,baby:null,pl:null,ring:null,ut:null,lbls:[]};
function biBuild(){if(BI.g)return;const g=new THREE.Group();BI.g=g;const L=MOM.last,cv=MOM.cerv;
  BI.ut=new THREE.Mesh(new THREE.SphereGeometry(1,40,30),kmat('#c9707f',{transparent:true,opacity:.3,depthWrite:false,side:THREE.DoubleSide}));g.add(BI.ut);
  BI.ring=new THREE.Mesh(new THREE.TorusGeometry(1,.25,10,40),kmat('#ffd166',{emissive:col('#ffd166'),emissiveIntensity:.35}));BI.ring.rotation.x=Math.PI/2;BI.ring.position.copy(cv);g.add(BI.ring);
  BI.head=new THREE.Group();g.add(BI.head);const s=Math.min(.38,L.h*.8),b=babyGroup(40);b.scale.setScalar(s);b.rotation.x=Math.PI;b.position.y=s;BI.inner=new THREE.Group();BI.inner.add(b);BI.head.add(BI.inner);BI.bs=s;
  BI.pl=new THREE.Mesh(new THREE.CylinderGeometry(.06,.07,.018,28),kmat('#8e3a4c',{roughness:.8}));g.add(BI.pl);
  const sym=MOM.sym,z0=cv.z;BI.path=new THREE.CatmullRomCurve3([[cv.x,L.c.y-s*.5,L.c.z],[cv.x,sym.y+.03,z0+.01],[cv.x,sym.y-.04,z0+.0],[cv.x,sym.y-.09,z0+.05],[cv.x,sym.y-.17,z0+.13],[cv.x,sym.y-.32,z0+.22]].map(VV));
  const mk=(t,c)=>{const l=K.label(t,{size:.018,color:'#f2f5f3',border:c,fs:30});l.userData={want:false};g.add(l);BI.lbls.push(l);return l;};BI.lC=mk('Cervix','#ffd166');BI.lP=mk('Placenta','#8e3a4c');BI.lU=mk('Uterus','#c9707f');
  BI.s.scene.add(g);}
function biSet(){const L=MOM.last,cv=MOM.cerv,k=BI.k,st=BI.st;const s=BI.bs;
  // uterus: same as week 40, shrinking in stage 3
  const shrink=st===2?sstep(.5,1,k):0,uh=L.h*(1-.45*shrink),uw=L.w*(1-.35*shrink),ud=L.d*(1-.35*shrink);BI.ut.scale.set(uw,uh/2,ud);BI.ut.position.set(L.c.x,cv.y+uh/2,L.c.z);
  const pulse=st===0&&BI.play?.03*Math.max(0,Math.sin(BI.t*1.2))**8:0;BI.ut.scale.multiplyScalar(1-pulse);
  // cervix: thins and opens 0 to 10 cm in stage 1, stays open in stage 2, closes in stage 3
  const cm=st===0?(k<.65?6*k/.65:6+4*(k-.65)/.35):st===1?10:10*(1-sstep(.6,1,k));BI.cm=cm;const R=Math.max(.004,cm/200)+.006,th=.0025+.006*(1-Math.min(cm,10)/10);BI.ring.scale.setScalar(R);if(Math.abs((BI.ring.userData.th||0)-th/R)>.01){BI.ring.userData.th=th/R;BI.ring.geometry.dispose();BI.ring.geometry=new THREE.TorusGeometry(1,th/R,10,40);}
  // the baby
  BI.head.visible=st<2;BI.inner.visible=st<2;
  if(st<2){let u=0,rx=0,ry=0;if(st===0)u=.1*k;else{const m=k*7,seg=Math.floor(Math.min(6.999,m)),f=m-seg;BI.mv=seg;
      const U=[0,.22,.22,.45,.45,.66,.66,1];u=U[seg]+(U[seg+1]-U[seg])*(seg===0||seg===2||seg===4||seg===6?ease(f):0);if(seg===4)u=.45+.21*ease(f);
      rx=seg<1?0:seg===1?.45*ease(f):seg<4?.45:seg===4?.45-1.05*ease(f):-.6;ry=seg<3?0:seg===3?Math.PI/2*ease(f):seg<5?Math.PI/2:seg===5?Math.PI/2-Math.PI/4*ease(f):Math.PI/4;
      u=Math.max(u,0);}
    const p=BI.path.getPointAt(clamp(u*.8+(st===1&&BI.mv===6?.2*ease(k*7-6):0),0,1));BI.head.position.copy(p);BI.head.rotation.set(rx,ry,0,'YXZ');}
  // the placenta: on the fundus wall, then separates and comes out in stage 3
  const top=new V3(L.c.x,cv.y+uh*.96,L.c.z-ud*.2);let pp=top.clone(),sep=0;if(st===2){sep=sstep(.1,.45,k);const out=sstep(.45,.9,k);pp=top.clone().lerp(new V3(cv.x,cv.y,cv.z),out).lerp(new V3(cv.x,MOM.sym.y-.2,cv.z+.15),sstep(.75,1,k));pp.y-=.015*sep*(1-out);}
  BI.pl.position.copy(pp);BI.pl.visible=true;
  BI.lC.position.copy(cv).add(new V3(.09,-.01,.05));BI.lC.userData.want=st!==1;BI.lP.position.copy(pp).add(new V3(.1,.02,0));BI.lP.userData.want=st===2;BI.lU.position.set(L.c.x+.13,cv.y+uh*.8,L.c.z);BI.lU.userData.want=st!==1;
  if(MOM.skin)MOM.skin.visible=st!==1;
  const el=$q(BI.root,'.biNow');if(el){if(st===0)setLive(el,`<b>Cervix: ${cm.toFixed(1)} cm open</b> · ${cm<6?'latent phase (slow)':cm<10?'active phase (1–2 cm an hour for about 95%)':'fully open: stage 2 begins'}<div class="biBar"><i style="width:${cm*10}%"></i></div>`);
    else if(st===1){$a(BI.root,'.biMv li').forEach((li,i)=>li.classList.toggle('on',i===BI.mv));const m=BMOV[BI.mv||0];setLive(el,`<b>${esc(m[0])}:</b> ${esc(m[1])}`);}
    else setLive(el,`<b>${k<.1?'The baby is born':k<.45?'The placenta separates':k<.9?'The placenta is delivered':'The uterus contracts and shrinks'}</b> · usually 5–30 minutes after the birth`);}
  const r2=$q(BI.root,'.biRange');if(r2&&BI.play)r2.value=Math.round(k*100);}
function biStage(st){BI.st=st;BI.k=0;BI.t=0;BI.play=true;const S=BST[st];segSet(BI.root,'bist',String(st));
  $q(BI.root,'.biInfo').innerHTML=`<h4>${esc(S.t)}</h4><p>${esc(S.txt)} ${B('out',BSRC)}</p>${st===1?`<ol class="biMv">${BMOV.map(m=>`<li>${esc(m[0])}</li>`).join('')}</ol>`:''}<p class="biNow" aria-live="polite"></p>${bioLink('3.9')}<p class="ksrc">${esc(BSRC)}</p>`;
  $q(BI.root,'.biPlay').textContent='Pause';const cv=MOM.cerv,t=cv.clone().add(new V3(0,[.07,.0,.13][st],[.02,.06,.02][st]));BI.s.fly(t.clone().add([new V3(.5,.08,.42),new V3(.7,.1,.55),new V3(.62,.12,.55)][st]),t,.8);biSet();}
VIEWS.push({id:'birth',t:'Birth',
 build(el){BI.root=el;el.innerHTML=`<p class="kintro">The three stages of labor, in the see-through body from the Pregnancy view at week 40. Clinical and schematic: the baby, uterus and placenta are built by the app.</p>
   <div class="krow">${seg('bist','Stage',[['0','Stage 1: cervix'],['1','Stage 2: birth'],['2','Stage 3: placenta']],'0')}</div>
   <div class="gwSlide"><label class="gwLab" for="biRange">Progress</label><input type="range" id="biRange" class="gwRange biRange" min="0" max="100" value="0" aria-label="Progress through this stage"></div>
   <div class="krow"><button type="button" class="btn biPlay">Pause</button><button type="button" class="btn biReplay">Replay</button></div>
   <div class="biHost"></div><div class="kcard biInfo" aria-live="polite"></div>${K.learn()}`;
  const s=stageBox($q(el,'.biHost'),{bg:0x0c1215,fov:35,minD:.1,maxD:6});BI.s=s;let dc=0;BI.t=0;
  s.ticks.add(dt=>{if(!BI.g||!BI.ready)return;BI.t+=dt;if(BI.play){BI.k=Math.min(1,BI.k+dt/(BI.st===1?14:9));if(BI.k>=1)BI.play=false,$q(el,'.biPlay').textContent='Play';}biSet();dc+=dt;if(dc>.15){dc=0;declutter(s,[...MOM.lbls,...BI.lbls]);}});
  onSeg(el,'bist',v=>{biStage(+v);K.snd.play('tap');});
  $q(el,'.biRange').addEventListener('input',e=>{BI.play=false;$q(el,'.biPlay').textContent='Play';BI.k=+e.target.value/100;biSet();});
  el.addEventListener('click',e=>{if(e.target.closest('.biPlay')){BI.play=!BI.play;if(BI.play&&BI.k>=1)BI.k=0;e.target.closest('.biPlay').textContent=BI.play?'Pause':'Play';}if(e.target.closest('.biReplay')){BI.k=0;BI.play=true;$q(el,'.biPlay').textContent='Pause';}});},
 async show(){const s=BI.s;s.show();s.say('Loading the female body…');await momLoad(s);s.scene.add(MOM.g);momSet(40);MOM.g.visible=true;if(MOM.baby)MOM.baby.visible=false;MOM.ut.visible=false;MOM.lF.userData.want=false;MOM.lN.userData.want=false;
   biBuild();BI.ready=true;s.say('The female body, see-through, at week 40. Schematic, not graphic.');biStage(BI.st);},
 hide(){if(MOM.skin)MOM.skin.visible=true;}});

/* ================= Birth to old age (Round I) =================
   All numbers from the research file. Where a curve's shape between sourced points is drawn by the app, it carries a "model" badge. */
const LSRC={mini:'Endocrine Reviews 2024 (PMC11244267); Endotext NBK279024; AAFP 2017 (adrenarche); Handelsman, Endocrine Reviews 2018.',
 pub:'UTHSC / Pediatrics in Review (US ages); AMBOSS (peak height velocity); GFMER (spermarche); StatPearls NBK551691 (testis volume by stage); StatPearls NBK470280 (Tanner stages).',
 men:'StatPearls NBK470216 (menarche); JAMA Network Open 2024 (US cohort of 71,341).',
 voice:'NCVS: Voice changes throughout life; PMC8594207.',
 gyn:'Endotext NBK279024 (about 50%); StatPearls NBK470280 ("some males", between genital stages 3 and 4).',
 adult:'Handelsman 2018 (testosterone); Janssen 2000 (muscle); PMC8980481 (heart); J Physiol 2024 (hemoglobin); LibreTexts (pelvis); Communications Biology 2024 (fetal pelvis); Nature Communications 2022 (UK Biobank fat).',
 age:'StatPearls NBK507826 (menopause); EAU Guidelines 2026 (late-onset hypogonadism); Janssen 2000 (muscle).'};
K.addTerms('t-repro',[
 {k:'mini-puberty',p:'',r:'',d:'A short burst of sex-hormone activity in the first months after birth. In boys it peaks at about 1–3 months and fades by about 6 months; in girls FSH can stay high until age 2–4.',c:['adrenarche']},
 {k:'adrenarche',p:'ad-ren-AR-kee',r:'Latin ad renes "near the kidneys" + Greek arche "beginning"',d:'The rise of adrenal androgens at about 6–8 years, in both sexes, separate from true puberty.',c:['mini-puberty']},
 {k:'Tanner stages',p:'',r:'after James Tanner',d:'Five stages (1 to 5) of breast (B), genital (G) and pubic-hair development used to describe puberty.',c:[]},
 {k:'menarche',p:'MEN-ar-kee',r:'Greek men "month" + arche "beginning"',d:'The first menstrual period.',c:[]},
 {k:'spermarche',p:'SPERM-ar-kee',r:'',d:'The first ejaculation containing sperm, at about 14 years on average.',c:[]},
 {k:'menopause',p:'',r:'Greek men "month" + pausis "stop"',d:'12 months with no period. Natural menopause comes at 45–56, with a US median of 51.',c:['late-onset hypogonadism']},
 {k:'late-onset hypogonadism',p:'',r:'',d:'Low testosterone with symptoms in older men, affecting about 2–6% of men aged 40–79, driven more by obesity and illness than by age. This is the clinical term for it.',c:['menopause']}]);
const LF={mode:'kids',age:12,ov:false,lar:'adult'};
function lfKids(){const ev=[['Hours','Boys: testosterone spikes within hours of birth.','b'],['Week 2','Boys: LH starts to rise.','b'],['About 1–3 months','Boys: mini-puberty peaks (sources differ: about 1 month vs about 3 months).','b'],['About 6 months','Boys: mini-puberty fades.','b'],['Age 2–4','Girls: FSH can stay high until now.','g'],['Age 6–8','Both: adrenarche, rising adrenal androgens, separate from true puberty.','x']];
  return `<p>After birth the hormone axis flares, rests, then restarts. Mini-puberty follows the loss of the placenta's hormones. Childhood is hormonally quiet, and before puberty sex differences in sports performance are minimal.</p>
   <ol class="lfTL">${ev.map(([a,t,c])=>`<li class="${c}"><b>${esc(a)}</b><span>${esc(t)}</span></li>`).join('')}</ol>
   <p class="ksrc">${esc(LSRC.mini)} ${B('differ','Sources differ on the exact male peak, about 1 month vs about 3 months, so the app says "about 1–3 months".')}</p>`;}
function lfPub(){const a=LF.age,g=[[10.2,'Breast budding (B2), mean 10.2 years (US)'],[11.2,'Pubic and underarm hair, about 1–1.5 years after B2'],[11.5,'Peak height growth, about 11–12 (between B2 and B3)'],[12.6,'First period (menarche), mean 12.6 (US)']],
    b=[[11.5,'Testes reach 4 mL (G2), mean 11.5 years (US)'],[13.5,'Peak height growth, about 13–14, at about 9.5 cm a year'],[14,'Adult genital stage, about 14'],[14.01,'Spermarche, about 14']];
  const col=(ttl,L,stg)=>`<div class="lfCol"><h5>${ttl}</h5><p class="lfStage">${stg}</p><ul class="lfMs">${L.map(([x,t])=>`<li class="${a>=x?'on':''}"><i aria-hidden="true">${a>=x?'●':'○'}</i>${esc(t)}</li>`).join('')}</ul></div>`;
  const gs=a<10.2?'Tanner B1: before breast budding':'Tanner B2 or later',bs=a<11.5?'Tanner G1: testes under 4 mL':a<14?'Tanner G2–G4: testes 4–20 mL':'Tanner G5: adult (testes over 20 mL)';
  const tv=[['G1','under 4 mL'],['G2','4–8 mL'],['G3','9–12 mL'],['G4','15–20 mL'],['G5','over 20 mL']],cur=a<11.5?0:a<14?-1:4;
  return `<div class="gwSlide"><label class="gwLab" for="lfAge">Age</label><input type="range" id="lfAge" class="gwRange lfAge" min="8" max="18" step=".1" value="${a}" aria-label="Age in years" aria-valuetext="${a.toFixed(1)} years"><span class="lfAgeV">${a.toFixed(1)} years</span></div>
   <p>Puberty starts about 1.5 years earlier in girls. These are average ages from US data; the normal range is wide. ${B('est','Average ages; any one child can be years earlier or later.')}</p>
   <div class="lfPair">${col('Girls',g,gs)}${col('Boys',b,bs)}</div>
   <div class="kchart lfGv"></div>
   <details class="lfMore"><summary>Testis volume by stage (StatPearls)</summary><table class="ktable"><tbody>${tv.map((r,i)=>`<tr class="${i===cur?'on':''}"><td>${r[0]}</td><td>${r[1]}</td></tr>`).join('')}</tbody></table><p class="ksrc">StatPearls NBK551691. This differs slightly from the Howard 2021 values in an earlier report, so each set is labelled with its source.</p></details>
   <div class="kcard"><h5>The voice box</h5>${seg('lflar','Show',[['birth','At birth'],['adult','Adult']],LF.lar)}<div class="lfLar">${lfLarynx()}</div>
    <p>The male voice drops about an octave, the female voice 3–4 semitones.</p><p class="ksrc">${esc(LSRC.voice)}</p></div>
   <p><b>First period:</b> 12.6 years in the US data above; the textbook mean is 12.4. In a US study of 71,341 people the average fell from 12.5 years (born 1950–69) to 11.9 (born 2000–05), and periods before age 11 rose from 8.6% to 15.5%. ${B('newer','JAMA Network Open 2024.')}</p>
   <p><b>Temporary breast tissue in boys:</b> about half of boys ${B('differ','Endotext gives about 50%; StatPearls says only "some males", between genital stages 3 and 4.')}</p>
   <p class="ksrc">${esc(LSRC.pub)} ${esc(LSRC.men)} ${esc(LSRC.gyn)}</p>`;}
function lfLarynx(){const birth=LF.lar==='birth',m=birth?2:16,f=birth?2:10,S=9;const fold=(cx,mm,c,lab)=>{const L=mm*S;return `<g><line x1="${cx-6}" y1="30" x2="${cx-6-L*.18}" y2="${30+L}" stroke="${c}" stroke-width="6" stroke-linecap="round"/><line x1="${cx+6}" y1="30" x2="${cx+6+L*.18}" y2="${30+L}" stroke="${c}" stroke-width="6" stroke-linecap="round"/><text x="${cx}" y="${50+16*S}" text-anchor="middle" class="t1">${esc(lab)}: ~${mm} mm</text></g>`;};
  return `<svg viewBox="0 0 320 ${80+16*S}" class="dsdSvg" role="img" aria-label="${esc(`Vocal folds ${birth?'at birth: about 2 mm':'in adults: about 16 mm in men, about 10 mm in women'}`)}">${fold(90,f,'#f4a6c1','Women')}${fold(230,m,'#8fb8de','Men')}<text x="160" y="16" text-anchor="middle" class="t2">Vocal folds seen from above (drawn to scale with each other)</text></svg>`;}
function lfGvChart(){const el=$q(LF.root,'.lfGv');if(!el)return;const curve=(pk,top,w)=>[...Array(51)].map((_,i)=>{const x=8+i*.2;return [x,2+(top-2)*Math.exp(-((x-pk)**2)/(2*w*w))-(x>pk?2*sstep(pk,pk+3,x):0)];});
  K.chart(el,{title:'Growth speed through puberty (shape is illustrative)',h:220,x:{min:8,max:18,label:'Age (years)'},y:{min:0,max:11,label:'cm a year'},rpad:70,
   series:[{name:'Girls',slot:2,pts:curve(11.5,7.5,1.1)},{name:'Boys',slot:1,pts:curve(13.5,9.5,1.1)}],marks:[{x:LF.age,label:'age '+LF.age.toFixed(1)}],
   note:`Peaks at about 11–12 (girls) and 13–14 (boys, about 9.5 cm a year) are from AMBOSS. The girls' peak height on this chart and the curve shapes are drawn by the app. ${B('model','Only the peak ages and the boys\' peak speed are sourced.')}`});}
function lfDist(m1,m2,s1,s2,lab,unit){const lo=Math.max(0,Math.min(m1-3*s1,m2-3*s2)),hi=Math.max(m1+3*s1,m2+3*s2),pts=(m,s)=>[...Array(61)].map((_,i)=>{const x=lo+(hi-lo)*i/60;return [x,Math.exp(-((x-m)**2)/(2*s*s))];});
  return {title:lab,h:170,x:{min:lo,max:hi,label:unit},y:{min:0,max:1.1,ticks:[],label:''},rpad:60,series:[{name:'Women',slot:2,pts:pts(m2,s2),fill:true},{name:'Men',slot:1,pts:pts(m1,s1),fill:true}],marks:[{x:m2,label:'avg '+m2},{x:m1,label:'avg '+m1,row:1}]};}
const LFAD=[
 {t:'Testosterone',v:'7.7–29.4 nmol/L in men vs 0.06–1.68 in women (reference ranges).',n:null},
 {t:'Skeletal muscle',v:'33.0 kg in men vs 21.0 kg in women on average (whole-body MRI); the gap is about 40% in the upper body and 33% in the lower body.',n:[33,21,5,4,'Skeletal muscle','kg']},
 {t:'Heart',v:'The female heart is about 26% lighter, but heart mass per kg of lean body mass is the same.',n:null},
 {t:'Hemoglobin',v:'About 12–15% higher in men.',n:null},
 {t:'Pelvis',v:'The pubic arch is about 90–100° in women vs about 70° in men. Differences are already visible in fetuses from 9 weeks, but some women have "android" (male-typical) pelvis shapes.',n:null,arch:true},
 {t:'Fat inside the belly (visceral)',v:'5.0 L in men vs 2.6 L in women on average (UK Biobank MRI).',n:[5,2.6,1.8,1.2,'Visceral fat','litres']},
 {t:'Fat on hips and thighs (gluteofemoral)',v:'11.3 L in women vs 9.3 L in men on average.',n:[9.3,11.3,2.5,2.8,'Gluteofemoral fat','litres']}];
function lfArch(){const arc=(cx,deg,c,lab)=>{const r=60,a=deg/2*Math.PI/180,x1=cx-Math.sin(a)*r,x2=cx+Math.sin(a)*r,y=40+Math.cos(a)*r;return `<path d="M${x1} ${y} L${cx} 40 L${x2} ${y}" fill="none" stroke="${c}" stroke-width="6" stroke-linejoin="round"/><text x="${cx}" y="125" text-anchor="middle" class="t1">${esc(lab)}</text>`;};
  return `<svg viewBox="0 0 320 135" class="dsdSvg dsdArt" role="img" aria-label="Pubic arch angles: about 95 degrees in women, about 70 degrees in men">${arc(90,95,'#f4a6c1','Women: ~90–100°')}${arc(230,70,'#8fb8de','Men: ~70°')}</svg>`;}
function lfAdult(){return `<p>Adult differences are averages with overlapping ranges. ${seg('lfov','Show',[['avg','Averages'],['ov','Overlap']],LF.ov?'ov':'avg')}</p>
  <div class="lfCards">${LFAD.map((c,i)=>`<div class="kcard"><h5>${esc(c.t)}</h5><p>${esc(c.v)}</p>${c.arch?lfArch():''}${c.n&&LF.ov?`<div class="lfOv" data-i="${i}"></div>`:''}</div>`).join('')}</div>
  ${LF.ov?`<p class="ksrc">The averages are sourced; the widths of the curves are drawn by the app to show that ranges overlap. ${B('model','The sources give averages, not the spread used for these curves.')}</p>`:''}<p class="ksrc">${esc(LSRC.adult)}</p>`;}
function lfAging(){return `<p>Aging diverges sharply in women and gently in men. Natural menopause (12 months with no period) comes at 45–56, with a US median of 51. Men have no abrupt equivalent: total testosterone falls about 0.4% a year and free testosterone about 1.3% a year. The clinical term is <b>late-onset hypogonadism</b>, which affects about 2–6% of men aged 40–79 and is driven more by obesity and illness than by age.</p>
  <div class="kchart lfAgeC"></div><p>Muscle falls about 1.9 kg per decade in men and 1.1 kg in women in later life.</p><p class="ksrc">${esc(LSRC.age)}</p>`;}
function lfAgeChart(){const el=$q(LF.root,'.lfAgeC');if(!el)return;const X=[...Array(61)].map((_,i)=>20+i);
  K.chart(el,{title:'Estradiol (women) and testosterone, T (men), from 20 to 80, as a percent of the level at 30',h:250,x:{min:20,max:80,label:'Age (years)'},y:{min:0,max:140,label:'% of level at 30'},rpad:130,
   series:[{name:'Estradiol',slot:2,pts:X.map(a=>[a,a<44?100:100-88*sstep(45,56,a)])},
    {name:'Total T (men)',slot:1,pts:X.map(a=>[a,a<30?100:100*Math.pow(.996,a-30)]),band:X.map(a=>{const v=a<30?100:100*Math.pow(.996,a-30);return [a,v*.75,v*1.25];})},
    {name:'Free T (men)',slot:3,dash:true,pts:X.map(a=>[a,a<30?100:100*Math.pow(.987,a-30)])}],
   marks:[{x:51,label:'median menopause 51'}],
   note:`Testosterone lines use the sourced yearly falls (0.4% and 1.3%), started at 30 by the app. The estradiol line's drop between 45 and 56 and the shaded band are drawn by the app. ${B('model','The start age of the decline, the estradiol curve shape and the band width are illustrative.')}`});}
function lfRender(){const el=$q(LF.root,'.lfBody');el.innerHTML=LF.mode==='kids'?lfKids():LF.mode==='pub'?lfPub():LF.mode==='adult'?lfAdult():lfAging();
  if(LF.mode==='pub')lfGvChart();if(LF.mode==='aging')lfAgeChart();if(LF.mode==='adult'&&LF.ov)$a(el,'.lfOv').forEach(d=>{const n=LFAD[+d.dataset.i].n;K.chart(d,lfDist(...n));});}
VIEWS.push({id:'life',t:'Birth to old age',
 build(el){LF.root=el;el.innerHTML=`<p class="kintro">After birth the hormone axis flares, rests, restarts at puberty, then slopes down with age. Every number is an average; real people vary.</p>
   <div class="krow">${seg('lfmode','Show',[['kids','Babies and children'],['pub','Puberty'],['adult','Adults compared'],['aging','Aging']],LF.mode)}</div><div class="lfBody"></div>${K.learn()}`;
  onSeg(el,'lfmode',v=>{LF.mode=v;lfRender();K.mark();K.snd.play('tap');});
  onSeg(el,'lfov',v=>{LF.ov=v==='ov';lfRender();});
  onSeg(el,'lflar',v=>{LF.lar=v;const d=$q(el,'.lfLar');if(d)d.innerHTML=lfLarynx();});
  el.addEventListener('input',e=>{if(!e.target.classList.contains('lfAge'))return;LF.age=+e.target.value;e.target.setAttribute('aria-valuetext',LF.age.toFixed(1)+' years');const tmp=document.createElement('div');tmp.innerHTML=lfPub();
    ['.lfPair','.lfMore tbody','.lfAgeV'].forEach(q=>{const a=$q(el,q),b=$q(tmp,q);if(a&&b)a.innerHTML=b.innerHTML;});lfGvChart();});},
 async show(){lfRender();},hide(){}});

/* ================= Tests (plan Part 3): built from this section's own data ================= */
const TX=h=>{const d=document.createElement('div');d.innerHTML=h;return d.textContent.replace(/\s+/g,' ').trim();};
const first=s=>{s=String(s);const m=/\.\s/.exec(s);return m?s.slice(0,m.index+1):s;};
const pickN=(arr,n,not)=>{const a=arr.filter(x=>x!==not);for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]];}return a.slice(0,n);};
const mcQ=(q,right,pool,why)=>{const w=pickN([...new Set(pool)],3,right);return w.length<3?null:{q,opts:[right,...w],a:0,why};};
function reproMC(){const Q=[];
  const PC=PSTOPS.map(S=>({t:S.t,c:TX(S.clk?S.clk():K.clkDays(S.d))}));for(const s of PC)Q.push(mcQ('When is this: '+s.t+'?',s.c,PC.map(x=>x.c),'Both clocks: after fertilization, and gestational age.'));
  const SC=SDSTOPS.map(S=>({t:S.t,c:TX(S.clk())}));for(const s of SC)Q.push(mcQ('When does this happen: '+s.t+'?',s.c,SC.map(x=>x.c)));
  for(const c of DSDC){Q.push(mcQ('Where on the pathway does '+c.t+' act?',DSDSTEP[c.step][0],DSDSTEP.map(x=>x[0]),c.txt));Q.push(mcQ('How common is '+c.t+'?',c.freq,DSDC.map(x=>x.freq)));}
  for(const m of BMOV)Q.push(mcQ('Which cardinal movement of labor: '+m[1],m[0],BMOV.map(x=>x[0])));
  for(const z of SZ)Q.push(mcQ('About how long is the baby at week '+z.g+' of pregnancy?',fmtCm(z.cm),SZ.map(x=>fmtCm(x.cm)),z.birth?'Head to toe at birth.':'From crown to rump.'));
  for(const tp of ['t-repro','t-sexdev']){const L=K.terms.get(tp)||[];for(const t of L)Q.push(mcQ('What does "'+t.k+'" mean?',first(t.d),L.map(x=>first(x.d))));}
  Q.push(mcQ('Which colour does the app use for the Müllerian ducts?','Red',['Red','Blue','Yellow','Green'],'Wolffian ducts are blue, Müllerian ducts red.'));
  return Q.filter(Boolean);}
function reproOrder(){return [{t:'Put these pregnancy stops in order',items:PSTOPS.filter((S,i)=>i!==6).map(S=>S.t)},
  {t:'Put the cardinal movements of labor in order',items:BMOV.map(m=>m[0])},
  {t:'Put the steps of the sex-development pathway in order',items:DSDSTEP.map(x=>x[0])}];}
async function tqGo(id){await show(id);await new Promise(r=>setTimeout(r,300));}
function reproPick(){const Q=[],sdAt=(id,view)=>async()=>{await tqGo('sexdev');const i=SDSTOPS.findIndex(s=>s.id===id);if(SD.i!==i||SD.view!==view){SD.view=view;segSet(SD.root,'sdview',view);sdGo(i,true);}SD.freeze=true;sdFrame(0);};
  const sd=(q,key,stop,view,ans,why)=>({q,ans,why,go:sdAt(stop,view),ok:x=>x.key===key});
  Q.push(sd('Tap a Müllerian duct (it becomes the uterus and tubes)','mul','kit','both','Müllerian duct (red)','Without AMH it becomes the uterine tubes, uterus, cervix and upper vagina.'));
  Q.push(sd('Tap a Wolffian duct','wolf','kit','both','Wolffian duct (blue)','With testosterone it becomes the epididymis, vas deferens, seminal vesicles and ejaculatory duct.'));
  Q.push(sd('Tap a gonad','gon','kit','both','Gonad','The same in both at first; it can become a testis or an ovary.'));
  Q.push(sd('Tap the urogenital sinus','sin','kit','both','Urogenital sinus',''));
  Q.push(sd('Tap the prostate buds','pros','gone','XY','Prostate buds','They sprout by week 10 after fertilization in XY embryos.'));
  Q.push(sd('Tap the forming uterus','ut','fuse','XX','Uterus, cervix and upper vagina','The lower ends of the Müllerian ducts zip together from day 56.'));
  const pr=(q,key,ans,why)=>({q,ans,why,go:async()=>{await tqGo('preg');if(PR.body){PR.body=false;segSet(PR.root,'prview','baby');}await prGo(PSTOPS.findIndex(S=>S.id==='g20'),true);},ok:x=>x.key===key});
  Q.push(pr('Tap the placenta','pl','Placenta','It passes oxygen and food from the mother\'s blood to the baby\'s without the two bloods mixing.'));
  Q.push(pr('Tap the umbilical cord','cord','Umbilical cord','It carries the baby\'s blood vessels to and from the placenta.'));
  Q.push(pr('Tap the amniotic sac','sac','Amniotic sac','The fluid-filled sac that cushions the baby.'));
  return Q;}
// tap on a 3D part: answers a touch-to-pick question, or names the part
function tapNamed(s,root){const L=[];root.traverse(o=>{if(o.isMesh&&o.userData.pick&&o.userData.pick.key){let v=true,p=o;while(p){if(!p.visible){v=false;break;}p=p.parent;}if(v)L.push(o);}});return L;}
function hookTap(s,getRoot){s.onTap(e=>{const r=getRoot();if(!r)return;const L=tapNamed(s,r),solid=L.filter(m=>!m.material.transparent||m.material.opacity>.5),h=s.pick(e,solid)||s.pick(e,L),o=h&&h.obj.userData.pick;if(K.tapHook){K.tapHook(o||null);return;}if(o){K.toast(o.name);K.snd.play('tap');}});}
VIEWS.push(K.testView({sec:'repro',name:'reproduction, sex development and pregnancy',mc:reproMC,order:reproOrder,pick:reproPick,backToTests:()=>show('tests')}));

/* ================= the shell ================= */
const ORDER=['preg','size','heart','sexdev','dsd','birth','life','tests'];VIEWS.sort((a,b)=>ORDER.indexOf(a.id)-ORDER.indexOf(b.id));
let CUR=null,ROOT=null;const built=new Set();
async function show(id){const v=VIEWS.find(x=>x.id===id)||VIEWS[0];if(!ROOT)return;
  if(CUR&&CUR!==v.id){const o=VIEWS.find(x=>x.id===CUR);try{o&&o.hide&&o.hide();}catch(e){console.error(e);}}
  CUR=v.id;$a(ROOT,'.ktabs button').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.v===v.id)));
  $a(ROOT,'.kview').forEach(d=>d.hidden=d.dataset.v!==v.id);const host=$q(ROOT,`.kview[data-v="${v.id}"]`);
  if(!built.has(v.id)){built.add(v.id);try{v.build(host);}catch(e){console.error(e);host.textContent='This view could not load.';}}
  try{await v.show();}catch(e){console.error(e);}}
window.AnatomyPacks.register({id:'repro',name:'Reproduction, sex development and pregnancy',
 tab:{title:'Reproduction & Pregnancy',wide:true,
  build(el){ROOT=el;el.innerHTML=`<div class="ksec"><div class="krow" style="justify-content:space-between"><p class="ksrc" style="margin:0">Clinical, schematic models built by the app. Every date before birth shows both clocks.</p>${K.sndBtn()}</div>
    <nav class="ktabs" aria-label="Reproduction and pregnancy views">${VIEWS.map(v=>`<button type="button" data-v="${v.id}" aria-pressed="false" aria-label="${esc('Show '+v.t)}">${esc(v.t)}</button>`).join('')}</nav>
    ${VIEWS.map(v=>`<section class="kview" data-v="${v.id}" hidden aria-label="${esc(v.t)}"></section>`).join('')}</div>`;
   $q(el,'.ktabs').addEventListener('click',async e=>{const b=e.target.closest('button');if(!b)return;await show(b.dataset.v);K.mark();});},
  async onOpen(){await show(CUR||VIEWS[0].id);},
  onClose(){const o=VIEWS.find(x=>x.id===CUR);try{o&&o.hide&&o.hide();}catch(e){}},
  sub:()=>CUR,setSub:s=>show(s)}});
})();
