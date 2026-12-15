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
function wombBits(G){const W=new THREE.Group(),sac=new THREE.Mesh(new THREE.SphereGeometry(.85,32,24),kmat('#a9d8ff',{transparent:true,opacity:.14,depthWrite:false,side:THREE.DoubleSide}));sac.position.set(0,.5,.05);W.add(sac);
  const pl=new THREE.Mesh(new THREE.CylinderGeometry(.3,.34,.07,32),kmat('#8e3a4c',{roughness:.8}));pl.rotation.x=Math.PI/2;pl.position.set(0,.55,-.78);W.add(pl);
  W.add(new THREE.Mesh(tubeGeo([[0,.3,.16],[.3,.15,.35],[.48,.42,.12],[.25,.58,-.5],[0,.55,-.72]],.025,.025,8),kmat('#c9d9e6')));W.userData={sac,pl};return W;}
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
    const el=kary();if(el){const done=t>4.2;el.innerHTML=done?`<span class="prK on">46,X${PR.xy}</span> <span>${PR.xy==='Y'?'An X from the egg and a Y from the sperm.':'An X from the egg and an X from the sperm.'}</span>`:'<span class="prK">46,X?</span> <span>Waiting for the sperm…</span>';}};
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
  sc.tick=(dt,t)=>{const bps=110/60,ph=(t*bps)%1,b=Math.exp(-((ph-.1)**2)/.004);h.scale.set(1+.12*b,1-.04*b,1+.12*b);const n=Math.floor(t*bps);if(n!==last&&PR.cur===sc&&PR.s&&!PR.root.hidden){last=n;K.snd.play('heart');}};
  prLbl(sc,'The heart tube',[.45,.45,0],'#d9485f');prLbl(sc,'Blood comes in here…',[-.5,-.55,0],'#9fb0bb',.06);prLbl(sc,'…and leaves here',[-.45,.6,0],'#9fb0bb',.06);return sc;};
PSC.baby=g=>{const sc={g:new THREE.Group(),lbls:[],cam:[[2.3,.8,1.6],[0,.5,0]],loop:6};const b=babyGroup(g);sc.g.add(b);const w=wombBits(b);sc.g.add(w);
  sc.tick=(dt,t)=>{b.rotation.y=Math.sin(t*.6)*.08;b.position.y=Math.sin(t*1.1)*.015;};
  prLbl(sc,'Amniotic sac',[.55,1.2,.4],'#a9d8ff',.06);prLbl(sc,'Placenta',[.45,.9,-.75],'#a8455a',.06);prLbl(sc,'Umbilical cord',[.62,.25,.3],'#c9d9e6',.06);return sc;};

/* ---- "On the body": the female body, see-through, with the uterus, placenta and baby growing inside.
   The fundus height follows Merck: at the pubic bone at 12 weeks, halfway to the navel at 16, at the navel at 20,
   then about 1 cm per week above the pubic bone. The belly of the skin is pushed out to fit. */
const MOM={ready:false,busy:false,g:null,skin:null,base:null,cand:null,sym:null,navel:null,ut:null,baby:null,lbls:[]};
async function momLoad(s){if(MOM.ready||MOM.busy)return;MOM.busy=true;s.say('Loading the female body…');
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
  const c=new V3(cv.x,cv.y+h/2,cv.z+d*.75);MOM.ut.scale.set(w,h/2,d);MOM.ut.position.copy(c);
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
  if(PR.body){await momLoad(s);MOM.g.visible=true;momSet(Math.max(gw,4));PR.cur=null;const c=MOM.cerv.clone().add(new V3(0,.17,0));s.fly(c.clone().add(new V3(1.15,.2,1.05)),c,quiet?.01:.8);s.say('The female body, see-through. The uterus grows with the baby; the belly is pushed out to fit.');}
  else{if(MOM.g)MOM.g.visible=false;const sc=prScene(S);PR.cur=sc;sc.g.visible=true;sc.lbls.forEach(l=>l.userData.want=true);PR.t=0;s.fly(VV(sc.cam[0]),VV(sc.cam[1]),quiet?.01:.8);sc.tick(0,0);s.say(S.g?'A model built by the app: proportions change week by week. Not to scale with the other stops; see Size match for real sizes.':'');}
  $q(root,'.prRange').value=PR.i;$q(root,'.prRange').setAttribute('aria-valuetext',S.t);
  const hr=hrAt(gw),sz=S.g?crlCm(gw):null;
  $q(root,'.prInfo').innerHTML=`<span class="ktag">Stop ${PR.i+1} of ${PSTOPS.length}</span><h4>${esc(S.t)}</h4>${S.clk?S.clk():clkD(S.d)}
    <p>${esc(S.txt)} ${S.badge?B(S.badge[0],S.badge[1]):''} ${S.badge2?B(S.badge2[0],S.badge2[1]):''}</p>${S.extra?S.extra():''}
    ${S.g?`<p class="prNew"><b>About this size:</b> ${esc(fmtCm(sz))} from crown to rump${S.g===40?' (about 51 cm head to toe at birth)':''}. ${B(S.g===6||S.g===10||S.g===14||S.g===32||S.g===40?'out':'est',S.g===6||S.g===10||S.g===14||S.g===32||S.g===40?OUT.os+' '+OUT.crl:'Drawn between the measured weeks (OpenStax and NCBI); not a measurement for this exact week.')}</p>`:''}
    ${hr?`<p class="prNew"><b>Baby's heart rate:</b> about ${Math.round(hr)} beats a minute ${B('out',OUT.hr)}</p>`:''}<p class="prMom"></p>
    <p class="ksrc">${esc(SRC[S.src]||'')}${S.src!=='res'?' '+B('out','This stop\'s facts come from outside the research file.'):''}</p>`;
  $q(root,'.prPrev').disabled=PR.i===0;$q(root,'.prNext').disabled=PR.i===PSTOPS.length-1;if(PR.body)momSet(Math.max(gw,4));if(!quiet)K.snd.play('tap');}
const VIEWS=[];
VIEWS.push({id:'preg',t:'Pregnancy',
 build(el){PR.root=el;el.innerHTML=`<p class="kintro">From one cell to a newborn, in ${PSTOPS.length} stops. Every date shows both clocks: time since fertilization, and gestational age (counted from the last period, about 2 weeks more), which doctors use.</p>
   <div class="gwSlide"><label class="gwLab" for="prRange">Week</label><input type="range" id="prRange" class="gwRange prRange" min="0" max="${PSTOPS.length-1}" step="1" value="0" aria-label="Pregnancy: pick a stop"></div>
   <div class="krow"><button type="button" class="btn prPrev">Previous stop</button><button type="button" class="btn prNext">Next stop</button>${seg('prview','View',[['baby','The baby'],['body','On the body']],'baby')}</div>
   <div class="prHost"></div><div class="kcard prInfo" aria-live="polite"></div>${K.learn()}`;
  const s=stageBox($q(el,'.prHost'),{bg:0x0c1215,fov:35,minD:.1,maxD:9});PR.s=s;let dc=0;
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

/* ================= the shell ================= */
const ORDER=['preg','size','heart','sexdev','dsd','birth','life'];VIEWS.sort((a,b)=>ORDER.indexOf(a.id)-ORDER.indexOf(b.id));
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
