/* Mind & Nervous System: a built-in section of 3D Anatomy (Dec 2026). Loads the first time its tab is opened.
   Views: the mind in 3D (real parts of this body, peel, split, lobes, cortex areas, ventricle cast and CSF flow),
   the whole nervous system, a neuron close-up, ride the signal, the growing mind (one age slider) and honest labels.
   Every number comes from docs/research/development-research.md or, where it is not there, from OpenStax,
   StatPearls/NCBI, MedlinePlus or Merck, marked "From outside the research file" and cited in 3d-anatomy-notes.md.
   Words: "the mind" for the organ inside the skull; official names (brainstem, cerebral cortex, hypothalamus) stay. */
(function(){
'use strict';
const K=window.AnatomyKit,C=K.core,esc=K.esc,toast=K.toast,cap1=K.cap1,PHONE=K.phone,V3=THREE.Vector3,B=(k,t)=>K.badge(k,t);
const $q=(r,s)=>r.querySelector(s),$a=(r,s)=>[...r.querySelectorAll(s)];
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),lerp=(a,b,t)=>a+(b-a)*t,ease=t=>t<.5?2*t*t:1-Math.pow(-2*t+2,2)/2;
const col=h=>new THREE.Color(h).convertSRGBToLinear();   // colours are written as on screen; the renderer works in linear light
const setC=(m,h)=>{m.color.set(h).convertSRGBToLinear();};
// a part's display name: no "(drawn)", side moved to the end ("Left thalamus" stays readable), first letter capital
const nice=n=>cap1(String(n).replace(/\s*\(drawn\)/,'').replace(/\bof HTH\b/,'of the hypothalamus').replace(/\bFuGt\b/,'fusiform gyrus').replace(/Heschls/,'Heschl\'s'));
const sideOf=p=>{const n=p.name.toLowerCase();return /^left\b|\(left\)|\bof left\b/.test(n)?1:/^right\b|\(right\)|\bof right\b/.test(n)?-1:0;};
// one button row of choices, named "Setting: choice" by the app's naming system
function seg(id,label,opts,cur){return `<div class="kseg" role="group" aria-label="${esc(label)}" data-seg="${id}">${opts.map(([v,t])=>`<button type="button" data-v="${v}" aria-pressed="${v===cur}" aria-label="${esc(label+': '+t)}">${esc(t)}</button>`).join('')}</div>`;}
function segSet(root,id,v){$a(root,`[data-seg="${id}"] button`).forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.v===v)));}
function onSeg(root,id,f){root.addEventListener('click',e=>{const b=e.target.closest(`[data-seg="${id}"] button`);if(!b)return;segSet(root,id,b.dataset.v);f(b.dataset.v);});}
// a 3D stage block: canvas, a top row (khud), a caption (kcap) and an overlay (kov) for cards
function stageBox(parent,o={}){const box=document.createElement('div');box.className='kstage';box.innerHTML='<div class="kov"></div><div class="khud"></div><div class="kcap" aria-live="polite"></div>';parent.append(box);
  const s=K.stage(box,o);s.box=box;s.hud=$q(box,'.khud');s.cap=$q(box,'.kcap');s.ov=$q(box,'.kov');s.say=t=>{if(s.cap.textContent!==t)s.cap.textContent=t||'';};return s;}
const SEX=()=>C.st.sex;

/* ---------------- words for the Study lab (topics t-mind and t-grow). From the research file unless marked. */
K.addTerms('t-mind',[
 {k:'cerebral cortex',p:'suh-REE-brul KOR-teks',r:'Latin cerebrum "brain" + cortex "bark, rind"',d:'The folded outer layer of the cerebrum, a few millimetres thick, where most thinking, sensing and planned movement is worked out.',c:['frontal lobe','gyrus','sulcus']},
 {k:'frontal lobe',p:'FRUN-tul lobe',r:'Latin frons "forehead"',d:'The front lobe: planning, deciding, holding things in mind, speech (Broca\'s area) and the commands for movement (primary motor cortex).',c:['prefrontal cortex','precentral gyrus']},
 {k:'parietal lobe',p:'puh-RY-uh-tul lobe',r:'Latin paries "wall": it lies under the parietal bones, the walls of the skull',d:'Touch, body position and where things are around you; the primary somatosensory cortex runs along its front edge.',c:['postcentral gyrus']},
 {k:'temporal lobe',p:'TEM-puh-rul lobe',r:'Latin tempora "the temples"',d:'Hearing, understanding speech, memory (with the hippocampus inside it) and recognising faces and objects.',c:['hippocampus','Wernicke\'s area']},
 {k:'occipital lobe',p:'ok-SIP-ih-tul lobe',r:'Latin occiput "back of the head"',d:'Vision: the primary visual cortex lines the calcarine groove at the very back.',c:['primary visual cortex']},
 {k:'insula',p:'IN-syuh-luh',r:'Latin insula "island"',d:'A hidden lobe of cortex deep in the groove on the side of the mind: taste, the feeling of your own body (heartbeat, gut) and emotion.',c:['lateral sulcus']},
 {k:'limbic lobe',p:'LIM-bik lobe',r:'Latin limbus "border": it rings the inner edge of each hemisphere',d:'The cingulate and parahippocampal gyri and the parts inside them (hippocampus, amygdala): memory, emotion and motivation.',c:['cingulate gyrus','hippocampus','amygdala']},
 {k:'gyrus',p:'JY-rus',r:'Greek gyros "circle, ring"',d:'A ridge of the folded cortex. The plural is gyri.',c:['sulcus']},
 {k:'sulcus',p:'SUL-kus',r:'Latin sulcus "furrow"',d:'A groove between two gyri. The deepest grooves are called fissures.',c:['gyrus','fissure']},
 {k:'primary motor cortex',p:'',r:'',d:'The strip of cortex in the precentral gyrus that sends the commands for voluntary movement. Each part of the body has its own patch, feet at the top and face low on the side.',c:['precentral gyrus','corticospinal tract']},
 {k:'primary somatosensory cortex',p:'SO-muh-toe-SEN-suh-ree',r:'Greek soma "body"',d:'The strip of cortex in the postcentral gyrus that receives touch, temperature, pain and body position, mapped body part by body part.',c:['postcentral gyrus','thalamus']},
 {k:'primary visual cortex',p:'',r:'',d:'The first cortical area for vision, lining the calcarine groove of the occipital lobe. It keeps a map of the world.',c:['occipital lobe','optic radiation']},
 {k:'primary auditory cortex',p:'AW-dih-tor-ee',r:'Latin audire "to hear"',d:'The first cortical area for hearing, on the transverse temporal (Heschl\'s) gyrus inside the lateral groove.',c:['temporal lobe','cochlea']},
 {k:'Broca\'s area',p:'BRO-kuhz AIR-ee-uh',r:'after Paul Broca, a French doctor (1861)',d:'Part of the inferior frontal gyrus, usually on the left, used for producing speech and grammar.',c:['frontal lobe','Wernicke\'s area']},
 {k:'Wernicke\'s area',p:'VAIR-nih-keez AIR-ee-uh',r:'after Carl Wernicke, a German doctor (1874)',d:'An area at the back of the superior temporal gyrus, usually on the left, used for understanding speech. Its borders are disputed.',c:['temporal lobe','Broca\'s area'],b:'unv',bt:'The research file says its borders (Brodmann areas 22/39/40) are disputed and still need a fetched source.'},
 {k:'prefrontal cortex',p:'pree-FRUN-tul',r:'Latin prae "in front of" + frons "forehead"',d:'The front part of the frontal lobe: planning, self-control, weighing choices and holding information in mind. It matures over many years.',c:['frontal lobe']},
 {k:'cerebellum',p:'sair-uh-BEL-um',r:'Latin cerebellum "little brain"',d:'Under the back of the cerebrum: balance, posture, timing and smooth, practised movement.',c:['brainstem','pons']},
 {k:'brainstem',p:'BRAIN-stem',r:'official name',d:'The stalk joining the cerebrum to the spinal cord: midbrain, pons and medulla oblongata. It runs breathing, heart rate, swallowing and alertness, and 10 of the 12 cranial nerves attach to it.',c:['midbrain','pons','medulla oblongata']},
 {k:'midbrain',p:'MID-brain',r:'official name (mesencephalon)',d:'The top of the brainstem: eye movements, reflexes to sights and sounds (the colliculi) and the substantia nigra.',c:['brainstem','superior colliculus']},
 {k:'pons',p:'PONZ',r:'Latin pons "bridge": it bridges to the cerebellum',d:'The bulge in the middle of the brainstem: relays between the cerebrum and cerebellum, and helps set breathing rhythm and sleep.',c:['brainstem','cerebellum']},
 {k:'medulla oblongata',p:'meh-DUL-uh ob-long-GAH-tuh',r:'Latin medulla "marrow" + oblongata "elongated"',d:'The lowest part of the brainstem: heartbeat, blood pressure, breathing, swallowing, coughing and vomiting reflexes.',c:['brainstem','spinal cord']},
 {k:'thalamus',p:'THAL-uh-mus',r:'Greek thalamos "inner room"',d:'Two egg-shaped relay centres in the middle: every sense except smell passes through here on its way to the cortex.',c:['hypothalamus','cerebral cortex']},
 {k:'hypothalamus',p:'hy-po-THAL-uh-mus',r:'Greek hypo "under" + thalamus',d:'A small area under the thalamus that keeps the body steady: temperature, hunger, thirst, sleep and the hormones of the pituitary.',c:['pituitary gland','thalamus']},
 {k:'pituitary gland',p:'pih-TOO-ih-tair-ee',r:'Latin pituita "mucus" (an old, wrong idea of its job)',d:'A pea-sized gland hanging under the hypothalamus that sends hormones controlling growth, the thyroid, the adrenals and the ovaries or testes.',c:['hypothalamus']},
 {k:'hippocampus',p:'hip-oh-KAM-pus',r:'Greek "sea horse", from its curled shape',d:'A curled strip inside the temporal lobe that turns new experiences into lasting memories and maps places.',c:['amygdala','limbic lobe']},
 {k:'amygdala',p:'uh-MIG-duh-luh',r:'Greek amygdale "almond"',d:'An almond-shaped cluster in front of the hippocampus that tags things as important or threatening and drives fear and emotional memory.',c:['hippocampus','hypothalamus']},
 {k:'cingulate gyrus',p:'SING-gyuh-lut JY-rus',r:'Latin cingulum "belt": it belts the corpus callosum',d:'The gyrus wrapped round the corpus callosum: attention, emotion, pain and noticing mistakes.',c:['corpus callosum','limbic lobe']},
 {k:'corpus callosum',p:'KOR-pus kuh-LO-sum',r:'Latin "tough body"',d:'The thick bridge of nerve fibres joining the left and right hemispheres, the largest such bridge in the mind.',c:['cingulate gyrus']},
 {k:'basal ganglia',p:'BAY-sul GANG-glee-uh',r:'Latin basalis "at the base" + Greek ganglion "knot"',d:'Deep clusters (caudate, putamen, globus pallidus, with the substantia nigra and subthalamic nucleus) that start and smooth movement and build habits.',c:['caudate nucleus','putamen','globus pallidus']},
 {k:'caudate nucleus',p:'KAW-dayt',r:'Latin cauda "tail"',d:'A C-shaped part of the basal ganglia curving along the lateral ventricle: movement, learning and habits.',c:['basal ganglia']},
 {k:'putamen',p:'pyoo-TAY-men',r:'Latin putamen "shell"',d:'The outer part of the basal ganglia: movement and learned skills.',c:['basal ganglia']},
 {k:'globus pallidus',p:'GLO-bus PAL-ih-dus',r:'Latin "pale globe"',d:'The pale inner part of the basal ganglia that holds back or lets through movement signals.',c:['basal ganglia']},
 {k:'ventricles',p:'VEN-trih-kulz',r:'Latin ventriculus "little belly"',d:'Four linked spaces inside the mind filled with cerebrospinal fluid: two lateral ventricles, the third and the fourth.',c:['cerebrospinal fluid','choroid plexus']},
 {k:'cerebrospinal fluid',p:'suh-REE-bro-SPY-nul',r:'cerebrum + spine',d:'Clear fluid that cushions the mind and spinal cord. About 500 mL is made a day (sources give 400–600 mL), 125–150 mL is present at any time, renewed about every 7.5 hours (sources: about 3–5 times a day).',c:['ventricles','choroid plexus'],b:'differ',bt:'Sources give 400–600 mL a day, renewed about 3–5 times a day (research file: StatPearls CSF Physiology; Britannica).'},
 {k:'choroid plexus',p:'KOR-oyd PLEK-sus',r:'Greek chorion "membrane" + Latin plexus "braid"',d:'Tufts of blood vessels lining the ventricles that make cerebrospinal fluid.',c:['ventricles','cerebrospinal fluid']},
 {k:'meninges',p:'meh-NIN-jeez',r:'Greek meninx "membrane"',d:'The three wrappings of the mind and cord: tough dura mater outside, web-like arachnoid in the middle with fluid under it, and thin pia mater on the surface.',c:['dura mater','arachnoid mater','pia mater']},
 {k:'arachnoid mater',p:'uh-RAK-noyd MAY-ter',r:'Greek arachne "spider": its web-like threads',d:'The middle wrapping. Cerebrospinal fluid flows in the space under it.',c:['meninges']},
 {k:'grey matter',p:'',r:'',d:'Tissue made mostly of nerve cell bodies and their connections: the cortex and the deep nuclei.',c:['white matter']},
 {k:'white matter',p:'',r:'',d:'Tissue made mostly of nerve fibres wrapped in fatty myelin, which makes it look white. It carries signals between areas.',c:['myelin','grey matter']},
 {k:'neuron',p:'NOOR-on',r:'Greek neuron "sinew, cord"',d:'A nerve cell: it receives signals on its dendrites and sends them along its axon. The mind has about 86 billion (a 2009 count, about ±10%; a 2024 analysis argues for about 61–99 billion).',c:['axon','dendrite','synapse'],b:'differ',bt:'About 86 billion (Azevedo 2009); a 2024 analysis argues 61–99 billion; replies defend about 86 billion.'},
 {k:'glia',p:'GLEE-uh',r:'Greek glia "glue"',d:'The support cells of the nervous system: astrocytes, oligodendrocytes, microglia and more. Non-neuron cells and neurons are about equal in number (roughly 1:1); the old "10 glia per neuron" is not supported.',c:['astrocyte','oligodendrocyte','microglia']},
 {k:'axon',p:'AK-son',r:'Greek axon "axle"',d:'The long fibre that carries a nerve cell\'s signal away from the cell body.',c:['myelin','synapse']},
 {k:'dendrite',p:'DEN-dryt',r:'Greek dendron "tree"',d:'The branching fibres that receive signals from other nerve cells.',c:['neuron','synapse']},
 {k:'myelin',p:'MY-uh-lin',r:'Greek myelos "marrow"',d:'A fatty wrapping around many axons, made by oligodendrocytes in the mind and cord and by Schwann cells in nerves. It makes signals jump and travel much faster.',c:['node of Ranvier','oligodendrocyte']},
 {k:'node of Ranvier',p:'RAHN-vee-ay',r:'after Louis-Antoine Ranvier (1878)',d:'A short bare gap between two myelin wrappings, where the signal is renewed as it jumps along.',c:['myelin','axon']},
 {k:'synapse',p:'SIN-aps',r:'Greek synapsis "joining together"',d:'The tiny gap where one nerve cell passes its signal to the next, usually with chemical messengers (neurotransmitters).',c:['neurotransmitter','axon terminal']},
 {k:'neurotransmitter',p:'NOOR-oh-trans-MIT-er',r:'',d:'A chemical messenger released at a synapse, such as glutamate, GABA, dopamine or acetylcholine.',c:['synapse']},
 {k:'astrocyte',p:'AS-tro-syte',r:'Greek astron "star" + kytos "cell"',d:'A star-shaped glial cell that feeds neurons, controls blood flow and tidies up chemical messengers.',c:['glia']},
 {k:'oligodendrocyte',p:'OL-ih-go-DEN-dro-syte',r:'Greek "few branches cell"',d:'The glial cell that wraps myelin around axons in the mind and spinal cord; one cell wraps several axons.',c:['myelin','glia']},
 {k:'microglia',p:'my-kro-GLEE-uh',r:'Greek mikros "small" + glia',d:'The small immune cells of the mind: they clear damage and prune connections.',c:['glia']},
 {k:'spinal cord',p:'',r:'Latin spina "thorn, backbone"',d:'The cable of nerve tissue inside the spine, with 31 segments: 8 cervical, 12 thoracic, 5 lumbar, 5 sacral and 1 coccygeal. Each sends out a pair of spinal nerves.',c:['spinal nerve','dorsal root','ventral root']},
 {k:'dorsal root',p:'DOR-sul',r:'Latin dorsum "back"',d:'The back root of a spinal nerve, carrying sensations into the cord; its swelling (the dorsal root ganglion) holds the sensory cell bodies.',c:['ventral root','spinal nerve']},
 {k:'ventral root',p:'VEN-trul',r:'Latin venter "belly"',d:'The front root of a spinal nerve, carrying commands out of the cord to muscles and glands.',c:['dorsal root']},
 {k:'cranial nerves',p:'KRAY-nee-ul',r:'Greek kranion "skull"',d:'The 12 pairs of nerves that leave the mind and brainstem directly, numbered I to XII from front to back.',c:['olfactory nerve','vagus nerve']},
 {k:'autonomic nervous system',p:'aw-tuh-NOM-ik',r:'Greek autos "self" + nomos "law": self-governing',d:'The part of the nervous system that runs the organs without you thinking about it, in two sides: sympathetic and parasympathetic.',c:['sympathetic','parasympathetic']},
 {k:'sympathetic nervous system',p:'sim-puh-THET-ik',r:'Greek sympatheia "feeling together"',d:'The "fight or flight" side: it leaves the cord from T1 to L2, speeds the heart, widens the pupils and airways, and slows digestion.',c:['sympathetic trunk','autonomic nervous system']},
 {k:'parasympathetic nervous system',p:'PAIR-uh-sim-puh-THET-ik',r:'Greek para "beside" + sympathetic',d:'The "rest and digest" side: it leaves through cranial nerves III, VII, IX and X and the sacral cord (S2–S4), slowing the heart and speeding digestion.',c:['vagus nerve','autonomic nervous system']},
 {k:'reflex arc',p:'',r:'Latin reflexus "bent back"',d:'The shortest nerve loop: a sensor, a nerve into the spinal cord, a connection there, and a nerve out to a muscle. The muscle moves before the signal reaches the cortex.',c:['spinal cord','interneuron']},
 {k:'interneuron',p:'IN-ter-NOOR-on',r:'Latin inter "between"',d:'A nerve cell that connects other nerve cells, for example inside the spinal cord in a reflex.',c:['reflex arc']},
 {k:'corticospinal tract',p:'KOR-tih-ko-SPY-nul',r:'cortex + spine',d:'The main movement pathway, from the motor cortex down through the brainstem (where most fibres cross) into the spinal cord.',c:['primary motor cortex','spinal cord']},
 {k:'saltatory conduction',p:'SAL-tuh-tor-ee',r:'Latin saltare "to jump"',d:'The way a signal jumps from node to node along a myelinated axon, which is much faster than creeping along a bare one.',c:['myelin','node of Ranvier']}]);
K.addTerms('t-grow',[
 {k:'neural induction',p:'NOOR-ul in-DUK-shun',r:'Latin inducere "to lead in"',d:'The first step of the nervous system, about days 16–18 after fertilization (GA ~4.5 weeks): signals from the node block BMP, and the protected ectoderm becomes neural tissue. Worked out mainly in frogs, chicks and mice: a conserved vertebrate mechanism with limited direct human evidence.',c:['neural plate','BMP']},
 {k:'BMP',p:'',r:'bone morphogenetic protein',d:'A family of signalling proteins. Blocking BMP (by noggin, chordin and follistatin from the node) lets ectoderm become neural plate.',c:['neural induction']},
 {k:'neural plate',p:'',r:'',d:'A thickened strip of ectoderm on the embryo\'s back, at about day 18 after fertilization (Carnegie stage 8, GA 4 wk 4 d). Its edges rise as neural folds.',c:['neural fold','neural groove']},
 {k:'neural fold',p:'',r:'',d:'The raised edges of the neural plate, which meet and fuse to make the neural tube, starting at about day 22 (CS10, GA ~5 wk 1 d) near the future neck.',c:['neural tube']},
 {k:'neural tube',p:'',r:'',d:'The tube that becomes the mind and spinal cord. It closes like a zip from the neck both ways; its hollow becomes the ventricles and the central canal.',c:['neuropore','neural fold']},
 {k:'neural crest',p:'',r:'',d:'Cells that leave the tops of the neural folds and migrate (about days 21–28) to build nerve ganglia, pigment cells and much of the face.',c:['neural fold']},
 {k:'neuropore',p:'NOOR-oh-por',r:'Greek poros "opening"',d:'The open ends of the neural tube. The head neuropore closes about days 24–26 and the tail one about days 26–28 (sources differ by 1–3 days). Failure at the head end leads to anencephaly, at the tail end to spina bifida.',c:['neural tube','spina bifida'],b:'differ',bt:'StatPearls: days 25 and 28; Stiles & Jernigan: 25 and 27; Copp & Greene: 26 and 28.'},
 {k:'spina bifida',p:'SPY-nuh BIF-ih-duh',r:'Latin "split spine"',d:'A condition in which the tail end of the neural tube did not close fully.',c:['neuropore']},
 {k:'prosencephalon',p:'pros-en-SEF-uh-lon',r:'Greek "forward brain"',d:'The front of the three primary vesicles (end of week 4, GA week 6). It splits into the telencephalon and diencephalon.',c:['telencephalon','diencephalon']},
 {k:'mesencephalon',p:'mez-en-SEF-uh-lon',r:'Greek "middle brain"',d:'The middle vesicle. It stays one piece and becomes the midbrain, its hollow the cerebral aqueduct.',c:['midbrain']},
 {k:'rhombencephalon',p:'rom-ben-SEF-uh-lon',r:'Greek "rhomboid brain"',d:'The back vesicle. It splits into the metencephalon and myelencephalon.',c:['metencephalon','myelencephalon']},
 {k:'telencephalon',p:'tel-en-SEF-uh-lon',r:'Greek "end brain"',d:'Becomes the cerebral hemispheres; its hollows become the lateral ventricles.',c:['cerebral cortex']},
 {k:'diencephalon',p:'dy-en-SEF-uh-lon',r:'Greek "between brain"',d:'Becomes the thalamus, hypothalamus and retina; its hollow becomes the third ventricle.',c:['thalamus','hypothalamus']},
 {k:'metencephalon',p:'met-en-SEF-uh-lon',r:'Greek "after brain"',d:'Becomes the pons and cerebellum; shares the fourth ventricle with the myelencephalon.',c:['pons','cerebellum']},
 {k:'myelencephalon',p:'MY-el-en-SEF-uh-lon',r:'Greek "marrow brain"',d:'Becomes the medulla oblongata.',c:['medulla oblongata']},
 {k:'radial glia',p:'',r:'',d:'Stem cells lining the ventricles. They divide to make neurons, and their long fibres are the "cables" new neurons climb to the surface.',c:['outer radial glia','ventricular zone']},
 {k:'outer radial glia',p:'',r:'',d:'Radial glia in the outer subventricular zone, which appears at about PCW 12 (GA 14). They no longer touch the ventricle and are a key reason the human cortex is so large.',c:['radial glia']},
 {k:'cortical plate',p:'',r:'',d:'The dense layer that becomes the cortex, formed at 8–9 PCW (GA 10–11). Neurons stack inside-out: the first become layer 6 and later ones pass them.',c:['subplate']},
 {k:'subplate',p:'',r:'',d:'A temporary layer under the cortical plate, from about weeks 11–12. At GA 24–27 weeks it is the thickest layer and the main place synapses form; thalamic fibres wait there before entering the cortex.',c:['cortical plate','thalamus']},
 {k:'PCW',p:'',r:'post-conception weeks',d:'Weeks since fertilization. Fetal-MRI papers use gestational weeks instead, about 2 weeks more: 24 PCW = 26 GA weeks.',c:['gestational age']},
 {k:'gestational age',p:'jes-TAY-shun-ul',r:'Latin gestare "to carry"',d:'The pregnancy clock doctors use, counted from the first day of the last menstrual period, so it runs about 2 weeks ahead of time since fertilization.',c:['PCW']},
 {k:'myelination',p:'MY-uh-lih-NAY-shun',r:'',d:'Wrapping axons in myelin. It starts at about 20 weeks in brainstem tracts and spreads in order: sensory before motor, back before front, into the 20s and beyond.',c:['myelin']},
 {k:'synaptic pruning',p:'',r:'',d:'Trimming extra synapses after an early overshoot. Visual cortex peaks at 140–150% of adult density at 4–12 months; prefrontal spines decline from puberty into the third decade.',c:['synapse']},
 {k:'neurogenesis',p:'NOOR-oh-JEN-uh-sis',r:'Greek genesis "origin"',d:'Making new neurons. Most of your neurons were made before birth. Some evidence suggests a small number of new neurons keep forming in the hippocampus; scientists still disagree.',c:['hippocampus'],b:'debated',bt:'A 2025 Science study found 354 dividing progenitors among about 300,000 nuclei; 5 of 14 adults had none it could detect; an eLetter argues adult levels may be negligible.'},
 {k:'delta brush',p:'',r:'',d:'A burst pattern in the EEG of very preterm babies, seen once thalamic fibres reach the cortex.',c:['subplate']},
 {k:'BrainCharts',p:'',r:'official name of the project',d:'Growth charts of the mind from more than 120,000 scans (Bethlehem et al., Nature 2022): grey matter peaks at about 5.9 years, subcortical grey at 14.4 and white matter at 28.7.',c:['grey matter','white matter']}]);

/* ---------------- the views of this section register here; the shell (end of file) builds the tab strip */
const VIEWS=[];
/* ================= The mind in 3D: the real mind parts of the body you have chosen, in a stage of their own.
   Layers (the peel slider): scalp and hair › skull › dura mater › arachnoid and CSF › cerebral cortex › white matter › deep parts.
   Colour by lobe, by main cortex area, or natural. Split the halves open like a book. The ventricles as a blue cast with
   cerebrospinal fluid flowing through them. Tap any part for its name, job and a plain description. */
const LAYERS=['Scalp and hair','Skull','Dura mater','Arachnoid mater and CSF','Cerebral cortex','White matter','Deep parts'];
// groups: t title, c colour, L layer (4 cortex, 5 white, 6 deep), job, d description
const GRP={
 frontal:{t:'Frontal lobe',c:'#4f8fe8',L:4,job:'Planning, deciding, self-control, speech and the commands for movement.',d:'The largest lobe, behind the forehead. Its back strip (the precentral gyrus) is the primary motor cortex; its front is the prefrontal cortex, which matures over many years. Broca\'s area, for producing speech, is low on its side, usually on the left.'},
 parietal:{t:'Parietal lobe',c:'#e8c14f',L:4,job:'Touch, body position, and where things are around you.',d:'Under the crown of the head. Its front strip (the postcentral gyrus) is the primary somatosensory cortex, which maps the whole body. Further back it combines touch, sight and sound so you can reach for things and find your way.'},
 temporal:{t:'Temporal lobe',c:'#5fc98a',L:4,job:'Hearing, understanding speech, memory and recognising faces.',d:'Behind the temples. The primary auditory cortex sits on its upper surface inside the deep side groove, and Wernicke\'s area, for understanding speech, is at the back, usually on the left. The hippocampus lies curled inside it.'},
 occipital:{t:'Occipital lobe',c:'#e86f8a',L:4,job:'Vision.',d:'At the very back. The primary visual cortex lines the calcarine groove on its inner surface and keeps a map of the world; the areas around it work out shape, colour and motion.'},
 insula:{t:'Insula',c:'#b38cf0',L:4,job:'Taste, the feeling of your own body, and emotion.',d:'A lobe of cortex hidden deep in the lateral groove, covered by the frontal, parietal and temporal lobes. It senses the body from inside: heartbeat, breathing, a full stomach.'},
 limbic:{t:'Limbic lobe (cingulate and parahippocampal gyri)',c:'#f0965a',L:4,job:'Emotion, motivation and memory.',d:'The ring of cortex on the inner edge of each half, round the corpus callosum. The cingulate gyrus notices pain, mistakes and conflict; the parahippocampal gyrus is the doorway to the hippocampus for memories of places.'},
 olfactory:{t:'Olfactory bulb and tract',c:'#c7e36b',L:4,job:'Smell: cranial nerve I ends here.',d:'Under the frontal lobes, above the nose. Smell is the one sense that does not pass through the thalamus first.'},
 cerebellum:{t:'Cerebellum',c:'#d9a37a',L:5,job:'Balance, posture, timing and smooth, practised movement.',d:'The "little brain" (its Latin name) under the back of the cerebrum. It compares what you meant to do with what your body is doing and corrects it, many times a second.'},
 white:{t:'White matter',c:'#eee8dc',L:5,job:'Carries signals between areas.',d:'Bundles of nerve fibres wrapped in fatty myelin, which makes them look white. They join each area of cortex to the others and to the deep parts and spinal cord.'},
 cc:{t:'Corpus callosum',c:'#f6f1e3',L:6,job:'Joins the left and right halves.',d:'The thick bridge of nerve fibres between the two hemispheres, the largest such bridge in the mind. Split the halves to see its cut face.'},
 tracts:{t:'Commissures and tracts',c:'#efe3c6',L:6,job:'Smaller bridges and cables.',d:'Bundles of fibres such as the anterior and posterior commissures, which cross the midline, and the internal capsule, the main cable between the cortex and the brainstem.'},
 fornix:{t:'Fornix',c:'#ffe7a3',L:6,job:'Carries memory signals out of the hippocampus.',d:'An arch of fibres curving from each hippocampus over the thalamus to the mammillary bodies of the hypothalamus.'},
 septum:{t:'Septum and basal forebrain',c:'#ffd0e0',L:6,job:'Links memory and emotion areas.',d:'The thin wall between the two lateral ventricles and the cluster of nerve cells below it, which send acetylcholine across the cortex for attention.'},
 thalamus:{t:'Thalamus',c:'#6fd0ff',L:6,job:'The relay station for every sense except smell.',d:'Two egg-shaped centres in the middle of the mind. Signals from the eyes, ears, skin and body pass through its nuclei on their way to the cortex, and it helps set how awake and alert you are.'},
 hypothalamus:{t:'Hypothalamus',c:'#ffb86b',L:6,job:'Keeps the body steady: temperature, hunger, thirst, sleep and hormones.',d:'A small area under the thalamus, round the third ventricle. It runs the pituitary gland below it and much of the autonomic nervous system.'},
 pituitary:{t:'Pituitary gland',c:'#ff8f7a',L:6,job:'Sends hormones that control growth, the thyroid, the adrenals and reproduction.',d:'A pea-sized gland hanging on a stalk under the hypothalamus, sitting in a pocket of the skull (the sella turcica).'},
 pineal:{t:'Pineal body',c:'#ffe08a',L:6,job:'Makes melatonin, mostly at night.',d:'A small gland at the back of the third ventricle that helps time the day and night rhythm.'},
 hippocampus:{t:'Hippocampus',c:'#ffd166',L:6,job:'Turns new experiences into lasting memories and maps places.',d:'A curled strip inside the temporal lobe, named after the sea horse. Most of your neurons were made before birth. Some evidence suggests a small number of new neurons keep forming in the hippocampus; scientists still disagree.'},
 amygdala:{t:'Amygdala',c:'#ff7a59',L:6,job:'Tags things as important or threatening; fear and emotional memory.',d:'An almond-shaped cluster of nuclei in front of the hippocampus. It links what you sense to the hypothalamus and brainstem, which make the body\'s fear response.'},
 basal:{t:'Basal ganglia',c:'#7fe0c4',L:6,job:'Starting and smoothing movement, habits and reward.',d:'Deep clusters of nerve cells: the caudate nucleus, putamen and globus pallidus, with the nucleus accumbens, subthalamic nucleus and substantia nigra. They work in loops with the cortex and thalamus.'},
 midbrain:{t:'Midbrain',c:'#c98fbf',L:6,job:'Eye movements and quick reflexes to sights and sounds.',d:'The top of the brainstem. The superior colliculi turn your eyes toward something you see, the inferior colliculi relay hearing, and the cerebral peduncles carry the movement cables down.'},
 pons:{t:'Pons',c:'#b67fd6',L:6,job:'Relays between the cerebrum and the cerebellum; helps set breathing and sleep.',d:'The rounded bulge in the middle of the brainstem ("bridge" in Latin). Cranial nerves V to VIII attach around it.'},
 medulla:{t:'Medulla oblongata',c:'#a46fc4',L:6,job:'Heartbeat, blood pressure, breathing, swallowing, coughing.',d:'The lowest part of the brainstem, joining the spinal cord. Most of the movement fibres cross sides here, in the pyramids, so the left half of the mind moves the right side of the body.'},
 vent:{t:'Ventricles',c:'#4aa8ff',L:6,job:'Hold and circulate cerebrospinal fluid.',d:'Four linked spaces: the two lateral ventricles, the third ventricle and the fourth, joined by small openings and the cerebral aqueduct. Turn on the ventricle cast to see the fluid flow.'},
 choroid:{t:'Choroid plexus',c:'#ff9fb0',L:6,job:'Makes cerebrospinal fluid.',d:'Tufts of tiny blood vessels inside the ventricles that filter fluid out of the blood: about 500 mL of cerebrospinal fluid a day (sources give 400–600 mL).'},
 visual:{t:'Visual pathway',c:'#9fe870',L:6,job:'Carries signals from the eyes to the visual cortex.',d:'The optic nerves meet at the optic chiasm, where fibres from the inner half of each retina cross, then run as the optic tracts to the thalamus and on as the optic radiation to the occipital lobe.'},
 dura:{t:'Dura mater',c:'#cdb9a3',L:2,job:'The tough outer wrapping.',d:'The thickest of the three wrappings (meninges), lining the inside of the skull. Its folds, such as the tentorium, hold the halves of the mind and the cerebellum in place.'},
 skull:{t:'Skull',c:'#e6d8bb',L:1,job:'Protects the mind.',d:'The cranium: 8 bones locked together around the mind, with 14 more forming the face.'},
 scalp:{t:'Scalp and hair',c:'#d8a98c',L:0,job:'The outer layer.',d:'Skin, hair and the tissue over the skull.'},
 arach:{t:'Arachnoid mater and CSF',c:'#7fb6ff',L:3,job:'The middle wrapping, with cerebrospinal fluid under it.',d:'A thin, web-like layer (from the Greek for spider). Cerebrospinal fluid fills the space under it and cushions the mind, so it floats.'}};
// which group a mind part belongs to, from its name (both bodies' naming styles)
const GRE=[
 [/olfactory|piriform|gyrus ambiens/i,'olfactory'],
 [/insul/i,'insula'],
 [/cingulate|parahippocampal|subcallosal|perirhinal/i,'limbic'],
 [/precentral|frontal|orbital gyrus|gyrus rectus|frontomarginal|rostral gyrus|paracentral lobule|^anterior segment of paracentral|paracingulate|opercular part|triangular part/i,'frontal'],
 [/postcentral|parietal|supramarginal|angular gyrus|precuneus/i,'parietal'],
 [/temporal|planum|heschl|fusiform gyrus temporal|^left fusiform|^right fusiform/i,'temporal'],
 [/occipital|cuneus|lingual/i,'occipital'],
 [/cerebell|vermis/i,'cerebellum'],
 [/white matter of (left|right) cerebral|white matter of forebrain/i,'white'],
 [/white matter of hindbrain|medulla|inferior olive/i,'medulla'],
 [/corpus callosum/i,'cc'],
 [/commissure|internal capsule|mammillothalamic|stria medullaris/i,'tracts'],
 [/fornix/i,'fornix'],
 [/septum|septal|basal forebrain/i,'septum'],
 [/hypothal|HTH|mammill|tuber cinereum|lamina terminalis/i,'hypothalamus'],
 [/pituitar/i,'pituitary'],[/pineal/i,'pineal'],
 [/thalam|geniculate|pulvinar|habenul|centromedian|parafascicular|mediodorsal|ventral (anterior|lateral|posterior)|midline nuclear/i,'thalamus'],
 [/hippocamp/i,'hippocampus'],
 [/amygd|stria terminalis|central nuclear group|^(lateral|medial) nucleus \(|basolateral|basomedial|cortical nucleus/i,'amygdala'],
 [/caudate|putamen|pallid|accumbens|claustrum|subthalamic|substantia nigra|zona incerta/i,'basal'],
 [/midbrain|peduncle of midbrain|cerebral peduncle|colliculus|pretectal|red nucleus|interpeduncular/i,'midbrain'],
 [/pons|pontine/i,'pons'],
 [/choroid plexus/i,'choroid'],
 [/ventric|aqueduct|interventricular|central canal|horn of lateral/i,'vent'],
 [/optic (chiasm|tract|radiation)|chiasma/i,'visual'],
 [/dura mater|tentorium/i,'dura']];
// parts of the nervous system that are not the mind (eyes, eye nerves, ear, spinal cord) stay out of this view
const NOT_MIND=/eyeball|eye\b|eyelid|cornea|sclera|iris|lens|retina|choroid$|ciliar|vitreous|aqueous|conjunctiva|lacrimal|tendinous ring|optic nerve|optic disc|fovea|macula|ora serrata|scleral|pupil|trabecular|oculomotor|trochlear|ophthalmic|nasociliary|ethmoidal|frontal nerve|supra-?orbital|supratrochlear|infratrochlear|external ear|spinal cord|segment|drawn|cochlea|vestibul|semicircular|malleus|incus|stapes|eardrum|tympanic|corona ciliaris|anterior chamber|corneoscleral|suspensory ligament of (left|right) lens|tarsal plate/i;
const grpOf=n=>{for(const [re,g] of GRE)if(re.test(n))return g;return null;};
// main cortex areas (Colour: Areas). A part counts whole, or only where its points pass a test (for the male model,
// whose lobes are not split into these areas). x>0 is the body's left.
const AREAS=[
 {id:'motor',t:'Primary motor cortex',c:'#ff6b6b',parts:/precentral gyrus/i,job:'Sends the commands for voluntary movement.',d:'The strip of cortex in the precentral gyrus, just in front of the central groove. Each body part has its own patch: feet and legs at the top and on the inner surface, hands in the middle, face and tongue low on the side. Big patches go to the hands and mouth, which make the finest movements.'},
 {id:'sens',t:'Primary somatosensory cortex',c:'#ffb347',parts:/postcentral gyrus/i,job:'Receives touch, temperature, pain and body position.',d:'The strip in the postcentral gyrus, just behind the central groove, mapped body part by body part like the motor strip in front of it. Signals reach it through the thalamus.'},
 {id:'vis',t:'Primary visual cortex',c:'#a78bfa',parts:/^(cuneus cortex|lingual gyrus)$|occipital lobe/i,f:(p,v,c,b)=>/occipital lobe/i.test(p.name)?(Math.abs(v.x)<.016||v.z<b.min.z+.012):true,job:'The first cortical stop for vision.',d:'It lines the calcarine groove on the inner surface of the occipital lobe, at the very back. Each point in it matches a point in your view, and the centre of your gaze gets the most room.'},
 {id:'aud',t:'Primary auditory cortex',c:'#4fd1ff',parts:/transverse temporal|superior temporal gyrus/i,f:(p,v,c)=>/transverse temporal/i.test(p.name)?true:(/female/.test(SEX())?false:(v.y>c.y+.003&&Math.abs(v.x)<Math.abs(c.x)+.002&&Math.abs(v.z-c.z)<.018)),job:'The first cortical stop for hearing.',d:'On the transverse temporal (Heschl\'s) gyrus, on the upper surface of the temporal lobe inside the lateral groove. Low and high pitches are mapped in order along it, as along the cochlea.'},
 {id:'broca',t:'Broca\'s area',c:'#ff7ad9',parts:/opercular part of inferior frontal|triangular part of inferior frontal|left inferior frontal gyrus/i,left:true,f:(p,v,c)=>/opercular|triangular/i.test(p.name)?true:v.z<c.z+.004,job:'Producing speech and grammar.',d:'In the inferior frontal gyrus, usually on the left: in most people, the left half handles language. Damage here makes speaking slow and effortful while understanding is kept.'},
 {id:'wern',t:'Wernicke\'s area',c:'#5eead4',parts:/planum temporale|posterior part of left superior temporal|^superior temporal gyrus$/i,left:true,f:(p,v,c)=>/planum|posterior part/i.test(p.name)?true:v.z<c.z-.006,badge:['unv','The research file says its borders (Brodmann areas 22/39/40) are disputed and still need a fetched source.'],job:'Understanding speech.',d:'At the back of the superior temporal gyrus, usually on the left. Its borders are disputed: different maps draw it bigger or smaller.'},
 {id:'pfc',t:'Prefrontal cortex',c:'#4fd1c5',parts:/frontal|orbital gyrus|gyrus rectus|frontomarginal|rostral gyrus|paracingulate|opercular part|triangular part/i,f:(p,v,c,b,z)=>v.z>z+.03,job:'Planning, self-control, weighing choices and holding things in mind.',d:'The front of the frontal lobe, ahead of the movement strips. It is one of the last areas to finish maturing (see the Growing mind and Honest labels views).'}];
// a few parts have a clearer name for a beginner
const TITLE=p=>{const n=nice(p.name);return n;};

const M3={sex:null,s:null,objs:[],grp:new Map(),peel:4,split:0,splitT:0,colour:'lobes',csf:false,lbl:true,sel:null,box:null,ctr:null,z0:0,lbls:[],flow:null,busy:false,area:null};
async function m3Load(){const sex=SEX();if(M3.sex===sex&&M3.objs.length)return;M3.busy=true;m3Clear();const s=M3.s;s.say('Loading the mind parts of the '+sex+' body…');
  const [nerv,skel,integ,endo]=await Promise.all(['nerv','skel','integ','endo'].map(id=>C.ensure(id,sex).catch(()=>[])));
  if(SEX()!==sex){M3.busy=false;return m3Load();}
  const mind=nerv.filter(p=>!p.drawn&&!NOT_MIND.test(p.name)&&grpOf(p.name)).concat(endo.filter(p=>/pituitar|pineal/i.test(p.name)));
  const bb=new THREE.Box3();for(const p of mind){const g=p.mesh.geometry;if(!g.boundingBox)g.computeBoundingBox();bb.union(g.boundingBox.clone().applyMatrix4(p.mesh.userData.base));}
  M3.box=bb;M3.ctr=bb.getCenter(new V3());const top=bb.max.y,neck=bb.min.y-.02;
  const mk=(p,g,L,extra)=>{const geo=p.mesh.geometry;if(!geo.boundingBox)geo.computeBoundingBox();const mat=new THREE.MeshStandardMaterial({color:col(GRP[g].c),roughness:.62,metalness:0,envMapIntensity:.55,side:THREE.DoubleSide});
    const m=new THREE.Mesh(geo,mat);m.userData.shared=true;m.matrixAutoUpdate=false;m.matrix.copy(p.mesh.userData.base);m.userData.base=p.mesh.userData.base.clone();
    const c=geo.boundingBox.getCenter(new V3()).applyMatrix4(p.mesh.userData.base);const sd=sideOf(p)||(Math.abs(c.x)>.004?Math.sign(c.x):0);
    const o=Object.assign({p,m,g,L,c,side:sd,name:TITLE(p),op:1},extra||{});m.userData.pick=o;s.scene.add(m);M3.objs.push(o);
    if(!M3.grp.has(g))M3.grp.set(g,[]);M3.grp.get(g).push(o);return o;};
  for(const p of mind){const g=/pituitar/i.test(p.name)?'pituitary':/pineal/i.test(p.name)?'pineal':grpOf(p.name);mk(p,g,GRP[g].L);}
  // the skull: head bones above the jaw line (vertebrae, teeth and the voice box stay out)
  for(const p of skel){const g=p.mesh.geometry;if(!g.boundingBox)g.computeBoundingBox();const c=g.boundingBox.getCenter(new V3()).applyMatrix4(p.mesh.userData.base);
    if(c.y<neck+.03||/vertebra|axis|atlas|disk|tooth|teeth|gingiva|cartilage|ligament|membrane|hyoid|mandible/i.test(p.name))continue;if(Math.abs(c.z-M3.ctr.z)>.16)continue;mk(p,'skull',1);}
  // the scalp: the skin and hair, cut off below the base of the skull so only the head shows
  const cut=new THREE.Plane(new V3(0,1,0),-(neck+.035));
  for(const p of integ){if(!/^(skin|skin of body|hair of head|eyebrow)$/i.test(p.name))continue;const o=mk(p,'scalp',0);o.m.material.clippingPlanes=[cut];setC(o.m.material,/hair/i.test(p.name)?'#4a3426':GRP.scalp.c);o.m.material.roughness=.8;}
  // the two thin wrappings drawn from the cortex itself, a little larger (the female body has its own dura mater)
  const cortex=M3.objs.filter(o=>o.L===4||o.g==='cerebellum'||o.g==='white');const hasDura=M3.grp.has('dura')&&M3.grp.get('dura').some(o=>/dura mater/i.test(o.p.name));
  const shell=(g,k,op)=>{for(const o of cortex){if(o.g==='white')continue;const mat=new THREE.MeshStandardMaterial({color:col(GRP[g].c),roughness:.5,transparent:true,opacity:op,depthWrite:false,side:THREE.DoubleSide});
    const m=new THREE.Mesh(o.m.geometry,mat);m.userData.shared=true;m.matrixAutoUpdate=false;const S=new THREE.Matrix4().makeTranslation(M3.ctr.x,M3.ctr.y,M3.ctr.z).multiply(new THREE.Matrix4().makeScale(k,k,k)).multiply(new THREE.Matrix4().makeTranslation(-M3.ctr.x,-M3.ctr.y,-M3.ctr.z));
    m.userData.base=S.multiply(o.m.userData.base);m.matrix.copy(m.userData.base);const ob={p:o.p,m,g,L:GRP[g].L,c:o.c,side:o.side,name:GRP[g].t,op,shell:true};m.userData.pick=ob;s.scene.add(m);M3.objs.push(ob);
    if(!M3.grp.has(g))M3.grp.set(g,[]);M3.grp.get(g).push(ob);}};
  if(!hasDura)shell('dura',1.045,.92);shell('arach',1.022,.42);
  M3.z0=(()=>{const L=(M3.grp.get('frontal')||[]).filter(o=>/precentral/i.test(o.p.name));return L.length?L.reduce((a,o)=>a+o.c.z,0)/L.length:M3.ctr.z;})();
  m3Labels();m3Colour();m3Peel(M3.peel,true);m3Split(M3.split,true);
  s.frame(bb,new V3(.55,.25,1),.82);M3.sex=sex;M3.busy=false;m3Say();}
function m3Clear(){const s=M3.s;for(const o of M3.objs){s.scene.remove(o.m);o.m.material.dispose();if(o.paint)o.paint.dispose();}for(const l of M3.lbls){s.scene.remove(l);l.material.map.dispose();l.material.dispose();}
  M3.objs=[];M3.grp.clear();M3.lbls=[];M3.sel=null;m3Flow(false);}
// colours: by lobe and structure, by main cortex area (painted point by point where an area is only part of a gyrus), or natural
function m3Colour(){const mode=M3.colour,b=M3.box;for(const o of M3.objs){const m=o.m.material;m.vertexColors=false;if(o.paint&&o.m.geometry===o.paint){o.m.geometry=o.p.mesh.geometry;}
  if(o.g==='scalp'||o.shell||o.g==='skull'||o.g==='dura'){m.needsUpdate=true;continue;}
  if(mode==='natural'){const nat={white:'#efe9df',cc:'#f4efe4',tracts:'#efe6d2',vent:'#9cc8ff',choroid:'#d98b9a',pituitary:'#d9a38f',pineal:'#d9b98f'}[o.g]||(o.L===4||o.g==='cerebellum'?'#d9a5a0':'#cfa59a');setC(m,nat);}
  else if(mode==='areas'){setC(m,o.L===4?'#7f8a8f':o.g==='cerebellum'?'#6f777b':GRP[o.g].c);if(o.L===4)m3PaintArea(o);}
  else setC(m,GRP[o.g].c);
  m.needsUpdate=true;}
  M3.s.say(mode==='areas'?'Main cortex areas: tap a colour in the list below the view, or tap the body of the mind.':'');m3Legend();}
function m3PaintArea(o){const hits=AREAS.filter(a=>a.parts.test(o.p.name)&&!(a.left&&o.side<0&&!/^left|\(left\)/i.test(o.p.name)&&o.c.x<0));if(!hits.length)return;
  const g0=o.p.mesh.geometry,pa=g0.attributes.position,n=pa.count,cols=new Float32Array(n*3),v=new V3(),base=col('#7f8a8f'),M=o.m.userData.base;let any=false;
  const cc=hits.map(a=>col(a.c));
  for(let i=0;i<n;i++){v.fromBufferAttribute(pa,i).applyMatrix4(M);let c=base;for(let k=0;k<hits.length;k++){const a=hits[k];if(a.left&&v.x<0)continue;if(!a.f||a.f(o.p,v,o.c,M3.box,M3.z0)){c=cc[k];any=true;break;}}cols[i*3]=c.r;cols[i*3+1]=c.g;cols[i*3+2]=c.b;}
  if(!any)return;if(!o.paint){o.paint=new THREE.BufferGeometry();for(const k in g0.attributes)o.paint.setAttribute(k,g0.attributes[k]);if(g0.index)o.paint.setIndex(g0.index);o.paint.boundingBox=g0.boundingBox;o.paint.boundingSphere=g0.boundingSphere;}
  o.paint.setAttribute('color',new THREE.BufferAttribute(cols,3));o.m.geometry=o.paint;o.m.material.vertexColors=true;o.m.material.color.setRGB(1,1,1);}
// peel: layers above the slider's value fade out; layer L is solid at v<=L and gone at v>=L+1
function m3Peel(v,now){M3.peel=v;for(const o of M3.objs){let op=o.L>=6?1:clamp(o.L+1-v,0,1);if(o.shell)op*=o.op;
    if(M3.csf){op=o.g==='vent'?.92:o.g==='choroid'?1:o.L<=3?0:Math.min(op,.12);}
    if(M3.split>.02&&o.L<=3)op=0;if(M3.split>.5&&o.side===0&&o.g!=='vent'&&o.g!=='choroid'&&o.g!=='pituitary')op*=clamp((1-M3.split)*2,0,1);
    const m=o.m.material,tr=op<.999;o.m.visible=op>.01;if(m.transparent!==tr){m.transparent=tr;m.needsUpdate=true;}m.opacity=o.shell&&op>0?op:op;m.depthWrite=!tr;o.m.renderOrder=tr?(10-o.L):0;}
  const top=M3.csf?6:Math.min(6,Math.floor(v+.5));
  for(const l of M3.lbls){const g=l.userData.g,L=GRP[g].L,os=M3.grp.get(g)||[];const want=(g==='limbic'&&M3.split<=.5)?false:M3.csf?g==='vent':M3.split>.5?L>=5:(L===top||(top<=4&&(g==='cerebellum'))||(top===5&&g==='cerebellum')||(top>=6&&L>=5&&g!=='white'));
    l.userData.want=M3.lbl&&want&&os.some(o=>o.m.visible&&o.m.material.opacity>.5&&!o.shell);l.visible=l.userData.want;}
  m3Declutter(true);
  const el=M3.root&&$q(M3.root,'#m3PeelTxt');if(el)el.textContent=LAYERS[Math.min(6,Math.round(v))];}
// split: each half swings open on a hinge at the back, like a book, so the inner surfaces face you
function m3Split(k,now){M3.split=k;const b=M3.box,piv=new V3(0,M3.ctr.y,b.min.z),T=new THREE.Matrix4(),R=new THREE.Matrix4(),P=new THREE.Matrix4(),Pi=new THREE.Matrix4();
  P.makeTranslation(piv.x,piv.y,piv.z);Pi.makeTranslation(-piv.x,-piv.y,-piv.z);const e=ease(k),ang=e*1.15,gap=e*.045;
  for(const o of M3.objs){if(!o.side){o.m.matrix.copy(o.m.userData.base);continue;}R.makeRotationY(o.side*ang);T.makeTranslation(o.side*gap,0,0);o.m.matrix.copy(T).multiply(P).multiply(R).multiply(Pi).multiply(o.m.userData.base);}
  for(const l of M3.lbls){const c=l.userData.c,side=l.userData.side;if(!side){l.position.copy(l.userData.p);continue;}const v=c.clone().sub(piv).applyAxisAngle(new V3(0,1,0),side*ang).add(piv);v.x+=side*gap;
    const out=l.userData.p.clone().sub(c);l.position.copy(v).add(out.applyAxisAngle(new V3(0,1,0),side*ang));}
  m3Peel(M3.peel,true);}
// one name label per group (per side for the paired ones), pushed out from the centre so it sits outside the part
// labels that would cover each other on screen: the one nearer the camera stays, the other hides until the view turns (checked a few times a second)
let m3DcT=0;const m3Dv=new V3();
function m3Declutter(now){const s=M3.s;if(!s||!M3.lbls.length)return;const W=s.host.clientWidth||1,H=s.host.clientHeight||1,cam=s.cam,th=Math.tan(cam.fov*Math.PI/360);
  const L=M3.lbls.filter(l=>l.userData.want!==false&&(l.userData.want||l.visible)).map(l=>{m3Dv.copy(l.position).project(cam);const d=cam.position.distanceTo(l.position),k=H/(2*d*th);
    return {l,x:(m3Dv.x+1)/2*W,y:(1-m3Dv.y)/2*H,w:l.scale.x*k/2+3,h:l.scale.y*k/2+2,d,z:m3Dv.z};}).sort((a,b)=>a.d-b.d);
  const kept=[];for(const r of L){const hit=r.z>1||kept.some(q=>Math.abs(q.x-r.x)<q.w+r.w&&Math.abs(q.y-r.y)<q.h+r.h);r.l.visible=!hit;if(!hit)kept.push(r);}}
function m3Labels(){const s=M3.s;for(const [g,os] of M3.grp){if(['scalp','skull','dura','arach','tracts','septum','choroid'].includes(g))continue;
  const sides=new Set(os.filter(o=>!o.shell).map(o=>o.side));const both=sides.has(1)&&sides.has(-1);
  for(const sd of (both?[1]:[ [...sides][0]||0 ])){const L=os.filter(o=>!o.shell&&(!both||o.side===sd));if(!L.length)continue;const c=new V3();L.forEach(o=>c.add(o.c));c.multiplyScalar(1/L.length);
    const dir=c.clone().sub(M3.ctr);dir.y*=.6;if(dir.length()<.005)dir.set(0,1,0);const p=c.clone().add(dir.normalize().multiplyScalar(g==='white'||g==='cc'?.01:.022));
    const l=K.label(GRP[g].t.replace(/ \(.*\)$/,''),{size:PHONE?.011:.0085,color:'#f2f5f3',border:GRP[g].c,fs:30});l.position.copy(p);l.userData={g,c,p:p.clone(),side:sd};s.scene.add(l);M3.lbls.push(l);}}}
function m3Legend(){const el=M3.root&&$q(M3.root,'#m3Leg');if(!el)return;
  if(M3.colour==='areas'){el.innerHTML='<div class="kchips">'+AREAS.map(a=>`<button type="button" data-area="${a.id}" aria-pressed="${M3.area===a.id}" aria-label="${esc('Show '+a.t)}"><i style="background:${a.c}"></i>${esc(a.t)}</button>`).join('')+'</div>'+(M3.area?m3AreaCard(AREAS.find(a=>a.id===M3.area)):'<p class="ksrc">Language areas are usually on the left half, which is drawn on your right when the mind faces you. Brodmann numbered areas up to 52 in 1909; several of those numbers are not used on the human map. '+B('unv','The research file lists this as background knowledge that still needs a fetched source.')+'</p>');return;}
  const gs=[...M3.grp.keys()].filter(g=>!['scalp','skull','arach'].includes(g));
  el.innerHTML='<div class="kchips">'+gs.map(g=>`<button type="button" data-g="${g}" aria-label="${esc('Show the '+GRP[g].t.toLowerCase())}"><i style="background:${M3.colour==='natural'?'#d9a5a0':GRP[g].c}"></i>${esc(GRP[g].t)}</button>`).join('')+'</div>';}
function m3AreaCard(a){return `<div class="kcard"><span class="ktag">Main cortex area</span><h4>${esc(a.t)}</h4><p><b>Job:</b> ${esc(a.job)}</p><p>${esc(a.d)}</p>${a.badge?B(a.badge[0],a.badge[1]):''}</div>`;}
// the picked part: it glows; its card has its name, group, job and description, and its pronunciation if the app has one
function m3Pick(o){if(M3.sel){M3.sel.m.material.emissive.setRGB(0,0,0);}M3.sel=o;const card=$q(M3.root,'#m3Card');if(!o){card.hidden=true;return;}
  o.m.material.emissive.set('#3a3a10');const G=GRP[o.g],v=C.vocFor(o.p.name),area=M3.colour==='areas'?AREAS.find(a=>a.parts.test(o.p.name)):null;
  card.innerHTML=`<div class="kph"><span class="ktag">${esc(G.t)}</span><button type="button" class="kx" data-x aria-label="Close the part card">×</button></div><h4>${esc(o.shell?G.t:o.name)}</h4>${v&&v.p?`<p class="ksrc">Say it: ${esc(v.p)}</p>`:''}
    <p><b>Job:</b> ${esc(G.job)}</p><p>${esc(G.d)}</p>${area?`<p><b>Cortex area:</b> ${esc(area.t)}: ${esc(area.job)}</p>`:''}${o.shell?'<p class="ksrc">Drawn for this view: a thin layer just outside the cortex.</p>':''}
    ${!o.shell&&o.g!=='scalp'?'<div class="krow"><button type="button" class="btn" data-body>Show it on the whole body</button></div>':''}`;card.hidden=false;}
// the ventricle cast and the cerebrospinal fluid: made in the choroid plexus, through the lateral ventricles, the small
// openings into the third ventricle, down the aqueduct to the fourth, out into the space around the mind and cord, and
// back into the blood at the top of the head
function m3Flow(on){const s=M3.s;if(M3.flow){s.untick(M3.flow.tick);s.scene.remove(M3.flow.g);M3.flow.g.traverse(m=>{if(m.geometry)m.geometry.dispose();if(m.material)m.material.dispose();});M3.flow=null;}
  if(!on||!M3.box)return;const b=M3.box,ctr=M3.ctr,find=re=>{const L=M3.objs.filter(o=>!o.shell&&re.test(o.p.name));if(!L.length)return null;const c=new V3();L.forEach(o=>c.add(o.c));return c.multiplyScalar(1/L.length);};
  const side=(re,sd)=>{const L=M3.objs.filter(o=>!o.shell&&re.test(o.p.name)&&o.c.x*sd>0);if(!L.length)return null;const c=new V3();L.forEach(o=>c.add(o.c));return c.multiplyScalar(1/L.length);};
  const v3=find(/third ventricle/i)||ctr.clone(),aq=find(/aqueduct/i)||v3.clone().add(new V3(0,-.02,-.02)),v4=find(/fourth ventricle/i)||aq.clone().add(new V3(0,-.02,-.015));
  const ivf=find(/interventricular foramen/i)||v3.clone().add(new V3(0,.008,.012));
  const lat=sd=>side(/lateral ventricle|^body of lateral/i,sd)||ctr.clone().add(new V3(sd*.018,.012,0));
  const ex=v4.clone().add(new V3(0,-.012,-.01)),back=new V3(0,v4.y-.004,b.min.z-.004),up=new V3(0,ctr.y+.01,b.min.z-.006),topP=new V3(0,b.max.y+.004,ctr.z-.01);
  const paths=[1,-1].map(sd=>new THREE.CatmullRomCurve3([lat(sd).add(new V3(0,0,-.01)),lat(sd),ivf,v3,aq,v4,ex,back,up,topP],false,'centripetal'));
  const names=[[0,'Made in the choroid plexus of the lateral ventricles'],[.14,'Lateral ventricle'],[.24,'Through the interventricular foramen'],[.33,'Third ventricle'],[.45,'Down the cerebral aqueduct'],[.55,'Fourth ventricle'],[.63,'Out into the space under the arachnoid'],[.8,'Round the mind and down the spinal cord'],[.95,'Back into the blood at the top of the head']];
  const N=PHONE?50:80,geo=new THREE.SphereGeometry(.0011,8,6),mat=new THREE.MeshBasicMaterial({color:'#bfe6ff',transparent:true,opacity:.95,depthTest:false}),im=new THREE.InstancedMesh(geo,mat,N),g=new THREE.Group();im.renderOrder=40;g.add(im);
  const ph=Array.from({length:N},(_,i)=>({u:i/N,pth:i%2,j:new V3((Math.random()-.5)*.003,(Math.random()-.5)*.003,(Math.random()-.5)*.003)}));
  s.scene.add(g);const Mx=new THREE.Matrix4(),P=new V3();let lead=0;
  const tick=(dt,t)=>{lead=(lead+dt*.055)%1;ph.forEach((q,i)=>{const u=(q.u+t*.055)%1;paths[q.pth].getPointAt(u,P);P.add(q.j);Mx.makeTranslation(P.x,P.y,P.z);im.setMatrixAt(i,Mx);});im.instanceMatrix.needsUpdate=true;
    let nm=names[0][1];for(const [u,n] of names)if(lead>=u)nm=n;s.say('Cerebrospinal fluid: '+nm);};
  s.tick(tick);M3.flow={g,tick};}
function m3Say(){const s=M3.s;if(M3.csf)return;if(M3.colour==='areas')return;s.say(M3.split>.5?'The halves are open like a book: you are looking at their inner surfaces. Parts that cross the middle are hidden.':`Showing: ${LAYERS[Math.min(6,Math.round(M3.peel))]} and below. Drag to turn, pinch or scroll to zoom, tap any part.`);}
VIEWS.push({id:'mind3d',t:'The mind in 3D',
 build(el){M3.root=el;el.innerHTML=`<p class="kintro">The real mind parts of the <b id="m3Sex"></b> body, scanned anatomy from the app's body models. Peel it from the scalp down to the deep parts, open the two halves, colour it by lobe or by main cortex area, and watch the cerebrospinal fluid flow through the ventricles.</p>
   <div class="krow">${seg('m3sex','Body',[['male','Male body'],['female','Female body']],SEX())}${seg('m3col','Colour',[['lobes','Lobes and parts'],['areas','Cortex areas'],['natural','Natural']],M3.colour)}</div>
   <div id="m3Host"></div>
   <div class="kslider"><label for="m3Peel"><span>Peel: from the scalp down to the deep parts</span><b id="m3PeelTxt"></b></label><input type="range" id="m3Peel" min="0" max="6" step="0.01" value="${M3.peel}" aria-label="Peel the layers: 0 scalp, 6 deep parts"></div>
   <div class="kslider"><label for="m3Split"><span>Split the left and right halves</span><b id="m3SplitTxt">Closed</b></label><input type="range" id="m3Split" min="0" max="1" step="0.01" value="0" aria-label="Split the two halves open"></div>
   <div class="krow"><button type="button" class="btn" id="m3Csf" aria-pressed="false">Show the ventricle cast and CSF flow</button><button type="button" class="btn" id="m3Lbl" aria-pressed="true">Hide the name labels</button><button type="button" class="btn" id="m3Reset">Reset the view</button></div>
   <div id="m3Card" class="kcard" hidden role="region" aria-label="Part card" aria-live="polite"></div>
   <div id="m3CsfTxt" class="kcard" hidden><span class="ktag">Cerebrospinal fluid</span><p>Clear fluid made by the choroid plexus inside the ventricles. It cushions the mind, which floats in it, and carries away waste.</p>
     <p><b>About 500 mL is made a day</b> ${B('differ','Sources give 400–600 mL a day, renewed about 3–5 times a day (research file: StatPearls CSF Physiology; Britannica).')} and <b>125–150 mL</b> is in and around the mind and spinal cord at any time, so it is <b>replaced about every 7.5 hours</b> (sources: about 3–5 times a day).</p></div>
   <div id="m3Leg"></div>${K.learn()}`;
  const host=$q(el,'#m3Host'),s=stageBox(host,{bg:0x0c1215,fov:32,minD:.03,maxD:1.6});M3.s=s;s.ticks.add(dt=>{m3DcT+=dt;if(m3DcT>.15){m3DcT=0;m3Declutter();}});
  s.onTap(e=>{const h=s.pick(e,M3.objs.filter(o=>o.m.visible&&o.m.material.opacity>.3).map(o=>o.m));m3Pick(h?h.obj.userData.pick||h.obj:null);if(h)K.snd.play('tap');});
  onSeg(el,'m3sex',v=>{if(v!==SEX()){C.setSex(v);M3.sex=null;setTimeout(()=>this.show(),50);}});
  onSeg(el,'m3col',v=>{M3.colour=v;M3.area=null;m3Colour();m3Say();});
  $q(el,'#m3Peel').addEventListener('input',e=>{m3Peel(+e.target.value);m3Say();});
  $q(el,'#m3Split').addEventListener('input',e=>{const k=+e.target.value;m3Split(k);$q(el,'#m3SplitTxt').textContent=k<.02?'Closed':k>.98?'Open':'Opening';m3Say();});
  $q(el,'#m3Csf').onclick=e=>{M3.csf=!M3.csf;const b=e.currentTarget;b.setAttribute('aria-pressed',String(M3.csf));b.textContent=M3.csf?'Hide the ventricle cast':'Show the ventricle cast and CSF flow';
    $q(el,'#m3CsfTxt').hidden=!M3.csf;m3Flow(M3.csf);m3Peel(M3.peel);if(!M3.csf)m3Say();if(M3.csf){const v=M3.grp.get('vent');if(v){const bb=new THREE.Box3();v.forEach(o=>bb.union(o.m.geometry.boundingBox.clone().applyMatrix4(o.m.matrix)));s.frame(bb,new V3(.7,.3,1),1.9);}}K.snd.play('whoosh');};
  $q(el,'#m3Lbl').onclick=e=>{M3.lbl=!M3.lbl;e.currentTarget.textContent=M3.lbl?'Hide the name labels':'Show the name labels';e.currentTarget.setAttribute('aria-pressed',String(M3.lbl));m3Peel(M3.peel);};
  $q(el,'#m3Reset').onclick=()=>{$q(el,'#m3Split').value=0;m3Split(0);s.frame(M3.box,new V3(.55,.25,1),.82);};
  el.addEventListener('click',e=>{const a=e.target.closest('[data-area]');if(a){M3.area=M3.area===a.dataset.area?null:a.dataset.area;m3Legend();return;}
    const g=e.target.closest('[data-g]');if(g){const os=(M3.grp.get(g.dataset.g)||[]).filter(o=>!o.shell);if(os.length){if(GRP[g.dataset.g].L<6&&GRP[g.dataset.g].L+1<=M3.peel){}m3Pick(os[0]);const bb=new THREE.Box3();os.forEach(o=>bb.union(o.m.geometry.boundingBox.clone().applyMatrix4(o.m.matrix)));s.frame(bb,new V3(.6,.3,1),2.2);}return;}
    if(e.target.closest('#m3Card [data-x]')){m3Pick(null);return;}
    if(e.target.closest('#m3Card [data-body]')&&M3.sel){const o=M3.sel;C.showSys(o.g==='pituitary'||o.g==='pineal'?'endo':'nerv').then(ok=>{if(!ok)return;const p=C.bodyParts.find(q=>q.name===o.p.name&&q.mesh.visible)||o.p;C.selectSet([p],{title:o.name,tag:GRP[o.g].t,desc:GRP[o.g].job+' '+GRP[o.g].d,src:''});C.fit([p]);C.mark();});}});},
 async show(){M3.s.show();const t=$q(M3.root,'#m3Sex');if(t)t.textContent=SEX();segSet(M3.root,'m3sex',SEX());await m3Load();m3Peel(M3.peel);},
 hide(){}});

/* ================= Honest labels: claims you will hear about the mind, next to what the research file says, in its own
   wording, with its trust badges. Sex differences are drawn as overlapping curves, never as a "male mind" or "female mind". */
const L_=(u,t)=>`<a href="${u}" target="_blank" rel="noopener">${esc(t)}</a>`;
const HONEST=[
 {h:'"The mind is fully developed at 25"',b:[['one','Mousley et al., Nature Communications 2025: one cross-sectional study of 3,802 people aged 0–90, with thin late-life data. Its turning points are its own definition.']],
  say:'Different parts of the mind mature at different times, and change continues past 25. The age 25 comes from studies whose data stopped around age 20. One 2025 study puts a major wiring turning point near age 32.',
  more:'That 2025 study found wiring turning points at about 9, 32, 66 and 83 years, the strongest at 32. That is one study\'s definition, not proof that people are "teenagers until 32".',
  src:[L_('https://theconversation.com/no-your-brain-doesnt-suddenly-fully-develop-at-25-heres-what-the-neuroscience-actually-shows-271826','The Conversation 2025'),L_('https://www.nature.com/articles/s41467-025-65974-8','Mousley et al., Nat Commun 2025')]},
 {h:'"Teens take risks because the reward system matures before the prefrontal cortex"',b:[['model','The dual-systems model. Its own supporters admit it has "sometimes oversimplified the evidence" (Strang, Chein & Steinberg 2013).']],
  say:'This is the dual-systems model: the prefrontal cortex finishes last while reward areas mature earlier, an imbalance linked to risk-taking. It is a popular simplification, and its own supporters admit it has "sometimes oversimplified the evidence".',
  more:'Newer data tie teen remodeling to puberty more than to age, and only 6–22% of 9–13-year-olds follow the textbook back-to-front thinning pattern.',
  src:[L_('https://www.frontiersin.org/journals/human-neuroscience/articles/10.3389/fnhum.2013.00223/full','Strang, Chein & Steinberg 2013'),L_('https://www.jneurosci.org/content/45/37/e1002242025','J Neurosci 2025')]},
 {h:'"Adults never make new neurons" or "adults grow new neurons all the time"',b:[['debated','Even after the 2025 Science study, an eLetter argues the adult signal may be negligible.']],
  say:'Most of your neurons were made before birth. Some evidence suggests a small number of new neurons keep forming in the hippocampus; scientists still disagree.',
  more:'A July 2025 Science study found 354 dividing progenitor cells among about 300,000 hippocampal nuclei. Five of the 14 adults had none it could detect. The authors call their method qualitative. A published eLetter argues that adult levels may be negligible.',
  src:[L_('https://www.science.org/doi/10.1126/science.adu9575','Dumitru et al., Science 2025')]},
 {h:'"A fetus can feel pain and is conscious after about 24 weeks"',b:[['contested','Claims about fetal pain and consciousness after about 24 weeks are contested and opinion-level (Lagercrantz 2025).']],
  say:'Claims about fetal pain and consciousness after about 24 weeks are contested and opinion-level. What is measured: thalamic fibres enter the cortical plate at 24–26 PCW (GA 26–28 weeks), when the cortex first gives measurable responses to touch, light and sound.',
  more:'Hearing shows the "reflex versus cortex" split: fetuses first respond to a 500 Hz tone at GA 19 weeks, likely a brainstem response, and to 3000 Hz only by 35 weeks.',
  src:[L_('https://obgyn.onlinelibrary.wiley.com/doi/full/10.1111/apa.70031','Lagercrantz 2025'),L_('https://academic.oup.com/jnen/article/80/5/393/6212242','Kostović 2021'),L_('https://pmc.ncbi.nlm.nih.gov/articles/PMC1061088','Hepper & Shahidullah 1994')]},
 {h:'"The mind has 100 billion neurons, and glia outnumber them 10 to 1"',b:[['differ','About 86 billion (Azevedo 2009, four adult male brains, about ±10%); a 2024 analysis argues 61–99 billion; replies defend about 86 billion.']],
  say:'About 86 billion neurons (a 2009 count of four adult male brains, about ±10%). A 2024 analysis argues the data support a range of about 61–99 billion, and replies defend about 86 billion. Non-neuron cells and neurons are about equal in number (roughly 1:1). The old "10 glia per neuron" figure is not supported.',
  src:[L_('https://onlinelibrary.wiley.com/doi/full/10.1002/cne.21974','Azevedo 2009'),L_('https://pmc.ncbi.nlm.nih.gov/articles/PMC11884752','Goriely, Brain 2024'),L_('https://academic.oup.com/brain/article/148/5/e37/8003626','Brain 2025 reply'),L_('https://www.pnas.org/doi/10.1073/pnas.1201895109','Herculano-Houzel, PNAS 2012')]},
 {h:'"A fetus makes 250,000 neurons a minute"',b:[['est','Not a measurement: an average over all of pregnancy (National Academies), an estimated peak (Purves), and almost exactly the old "100 billion" spread over 270 days.']],
  say:'The famous "250,000 neurons per minute" is not a measurement. Show it as "hundreds of thousands per minute (rough estimate)".',
  src:[L_('https://www.ncbi.nlm.nih.gov/books/NBK234146','NCBI NBK234146'),L_('http://www.ncbi.nlm.nih.gov/books/NBK11144','NCBI NBK11144 (Purves)')]},
 {h:'"The window for learning languages slams shut"',b:[],
  say:'Language windows narrow gradually; they do not slam shut. Babies of 6–8 months tell apart sounds from any language, but by 10–12 months they mostly lose non-native contrasts. Live social exposure keeps those contrasts, and video does not.',
  src:[L_('https://pmc.ncbi.nlm.nih.gov/articles/PMC3953347','PMC3953347')]},
 {h:'"Pruning removes about half of all synapses"',b:[['unv','The research file lists "pruning removes up to about 50% of synapses" as still lacking a fetched source.']],
  say:'You may hear this, but the figure is unverified. What is sourced: visual cortex synapses peak at 140–150% of adult density at 4–12 months, and prefrontal spines peak later and decline from puberty through the third decade. Human synapse data come from few post-mortem samples and often measure density rather than number.',
  src:[L_('https://pmc.ncbi.nlm.nih.gov/articles/PMC3055433','PMC3055433'),L_('https://www.pnas.org/doi/10.1073/pnas.1105108108','Petanjek, PNAS 2011'),L_('https://www.ncbi.nlm.nih.gov/books/NBK225562','NCBI NBK225562')]},
 {h:'"White matter peaks in your 40s"',b:[['newer','A May 2026 white-matter chart puts the volume peak at about 34 (Nature 2026).']],
  say:'Grey matter volume peaks at about 5.9 years, subcortical grey matter at 14.4 and white matter at 28.7 (Bethlehem 2022). A May 2026 white-matter chart puts the volume peak later, at about 34, with diffusion measures reaching their best values between 24 and 46. So "peaks in the 40s" fits diffusion measures, not volume.',
  src:[L_('https://www.nature.com/articles/s41586-022-04554-y','Bethlehem et al., Nature 2022'),L_('https://www.nature.com/articles/s41586-026-10454-2','Nature 2026')]},
 {h:'"Brodmann mapped 52 areas" and "Ten cranial nerves start in the brainstem"',b:[['unv','The research file lists these as background knowledge that still needs a fetched source.']],
  say:'Brodmann\'s numbers (1909) run to 52, but several are missing from the human map. Ten of the 12 cranial nerves attach to the brainstem is the standard teaching, but the spinal root of XI comes from the upper cervical cord.',src:[]}];
function honestHTML(){return HONEST.map((c,i)=>`<article class="kcard khon"><h4>${esc(c.h)}</h4><div>${c.b.map(b=>B(b[0],b[1])).join('')}</div><p><b>What the evidence says:</b> ${esc(c.say)}</p>${c.more?`<p>${esc(c.more)}</p>`:''}${c.src.length?`<p class="ksrc">Sources: ${c.src.join(' · ')}</p>`:''}</article>`).join('');}
// sex differences: total volume (the research gives the average difference, about 11%, and "heavy overlap"; the curve widths
// are drawn for illustration and say so) and 3D mental rotation (drawn exactly from d ≈ 0.6)
function sexDiff(el,corr){const box=$q(el,'#hsVol');
  if(!corr){K.chart(box,{title:'Total volume of the mind',h:250,x:{min:70,max:140,label:'Volume, % of the women\'s average',fmt:v=>Math.round(v)+'%'},y:{min:0,max:1.1,label:'How common',ticks:[0],fmt:()=>''},
    series:[{name:'Women',slot:1,pts:K.gauss(100,9,70,140),fill:true},{name:'Men',slot:2,pts:K.gauss(111,9,70,140),fill:true}],tableX:[80,90,100,111,120,130],
    note:'Men\'s average total volume is about 11% larger: a large effect with heavy overlap, which tracks head and body size (Eliot et al. 2021). The averages come from the research file; the widths of the curves are drawn for illustration only. '+B('unv','The research file gives the 11% average difference and "heavy overlap", but no spread, so the curve widths are illustrative.')});}
  else{K.chart(box,{title:'Total volume, corrected for head size',h:250,x:{min:70,max:140,label:'Volume for head size, % of the women\'s average',fmt:v=>Math.round(v)+'%'},y:{min:0,max:1.1,label:'How common',ticks:[0],fmt:()=>''},
    series:[{name:'Women',slot:1,pts:K.gauss(100,9,70,140),fill:true},{name:'Men',slot:2,pts:K.gauss(101,9,70,140),fill:true}],tableX:[80,90,100,110,120,130],
    note:'Corrected for head size, most of the gap goes. Whether differences that remain mean anything is debated: large analyses find small but reproducible regional differences (DeCasien 2022). '+B('debated','Whether size-corrected differences mean anything is debated (research file).')+' '+B('unv','The research file gives no single number after correction; this picture is illustrative.')});}}
VIEWS.push({id:'honest',t:'Honest labels',
 build(el){el.innerHTML=`<p class="kintro">Claims you will hear about the mind, and what the evidence says, worded as in the research file. Tap any badge to see what it means.</p>
   <div class="kchips" aria-label="What the badges mean">${['differ','debated','contested','model','est','newer','one','unv','out'].map(k=>B(k)).join('')}</div>
   ${honestHTML()}
   <h3 class="kh">Sex differences in the mind</h3>
   <p>Averages hide how much people overlap. This app never labels anything a "male mind" or a "female mind": individual minds are mosaics of features, even though computer classifiers can predict sex from scans quite well (PNAS 2016) ${B('debated','What the classifier result means is debated (research file).')}.</p>
   <div class="krow">${seg('hscorr','Correct for head size',[['off','Not corrected'],['on','Correct for head size']],'off')}</div>
   <div id="hsVol"></div><div id="hsRot"></div>${K.learn()}`;
  sexDiff(el,false);onSeg(el,'hscorr',v=>{sexDiff(el,v==='on');K.snd.play('tap');});
  K.chart($q(el,'#hsRot'),{title:'3D mental rotation scores',h:230,x:{min:-3,max:3.6,label:'Score, in standard deviations from the women\'s average',fmt:v=>(v>0?'+':'')+v.toFixed(1)},y:{min:0,max:1.1,label:'How common',ticks:[0],fmt:()=>''},
    series:[{name:'Women',slot:1,pts:K.gauss(0,1,-3,3.6),fill:true},{name:'Men',slot:2,pts:K.gauss(.6,1,-3,3.6),fill:true}],tableX:[-2,-1,0,.6,1,2,3],
    note:'The one robust cognitive gap: d ≈ 0.6, so the averages sit 0.6 standard deviations apart and most people overlap. It shrinks with practice (QJEP 2026). Curves drawn exactly from d ≈ 0.6.'});},
 show(){},hide(){}});

/* ================= the section's frame: a strip of views; where you are joins the Back history */
const ORDER=['mind3d','nerves','neuron','ride','grow','honest','tests'];VIEWS.sort((a,b)=>ORDER.indexOf(a.id)-ORDER.indexOf(b.id));
let CUR=null,ROOT=null;const built=new Set();
async function show(id){const v=VIEWS.find(x=>x.id===id)||VIEWS[0];if(!ROOT)return;
  if(CUR&&CUR!==v.id){const o=VIEWS.find(x=>x.id===CUR);try{o&&o.hide&&o.hide();}catch(e){console.error(e);}}
  CUR=v.id;$a(ROOT,'.ktabs button').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.v===v.id)));
  $a(ROOT,'.kview').forEach(d=>d.hidden=d.dataset.v!==v.id);const host=$q(ROOT,`.kview[data-v="${v.id}"]`);
  if(!built.has(v.id)){built.add(v.id);try{v.build(host);}catch(e){console.error(e);host.textContent='This view could not load.';}}
  try{await v.show();}catch(e){console.error(e);}}
window.AnatomyPacks.register({id:'mind',name:'Mind and nervous system',
 tab:{title:'Mind & Nervous System',wide:true,
  build(el){ROOT=el;el.innerHTML=`<div class="ksec"><div class="krow" style="justify-content:space-between"><p class="ksrc" style="margin:0">In this app "the mind" means the organ inside the skull. Official names (brainstem, cerebral cortex, hypothalamus) stay as they are.</p>${K.sndBtn()}</div>
    <nav class="ktabs" aria-label="Mind and nervous system views">${VIEWS.map(v=>`<button type="button" data-v="${v.id}" aria-pressed="false" aria-label="${esc('Show '+v.t)}">${esc(v.t)}</button>`).join('')}</nav>
    ${VIEWS.map(v=>`<section class="kview" data-v="${v.id}" hidden aria-label="${esc(v.t)}"></section>`).join('')}</div>`;
   $q(el,'.ktabs').addEventListener('click',async e=>{const b=e.target.closest('button');if(!b)return;await show(b.dataset.v);K.mark();});},
  async onOpen(){await show(CUR||VIEWS[0].id);},
  onClose(){const o=VIEWS.find(x=>x.id===CUR);try{o&&o.hide&&o.hide();}catch(e){}},
  sub:()=>CUR,setSub:s=>show(s)}});
})();
