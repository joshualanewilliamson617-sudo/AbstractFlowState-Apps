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
 cc:{t:'Corpus callosum',c:'#f6f1e3',L:6,job:'Joins the left and right halves.',d:'The thick bridge of nerve fibres between the two hemispheres, the largest such bridge in the mind. Open the halves halfway to see it between them.'},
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
  else if(mode==='origin'){const v=ORIGIN[o.g];setC(m,v?VESC[v]:o.g==='vent'?'#9cc8ff':'#7f8a8f');}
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
  if(M3.colour==='origin'){el.innerHTML='<div class="klegend">'+VES.map(v=>`<span><i style="background:${v[2]}"></i>${esc(v[1])}: ${esc(v[3])}</span>`).join('')+'<span><i style="background:#7f8a8f"></i>Not covered here</span></div><p class="ksrc">Each colour is one of the five vesicles of the embryo (see Growing mind, stop 6). The hollows of the vesicles become the ventricles. Research file: Neupsy Key; Stiles &amp; Jernigan.</p>';return;}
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
   <div class="krow">${seg('m3sex','Body',[['male','Male body'],['female','Female body']],SEX())}${seg('m3col','Colour',[['lobes','Lobes and parts'],['areas','Cortex areas'],['origin','Where it came from'],['natural','Natural']],M3.colour)}</div>
   <div id="m3Host"></div>
   <div class="kslider"><label for="m3Peel"><span>Peel: from the scalp down to the deep parts</span><b id="m3PeelTxt"></b></label><input type="range" id="m3Peel" min="0" max="6" step="0.01" value="${M3.peel}" aria-label="Peel the layers: 0 scalp, 6 deep parts"></div>
   <div class="kslider"><label for="m3Split"><span>Split the left and right halves</span><b id="m3SplitTxt">Closed</b></label><input type="range" id="m3Split" min="0" max="1" step="0.01" value="0" aria-label="Split the two halves open"></div>
   <div class="krow"><button type="button" class="btn" id="m3Csf" aria-pressed="false">Show the ventricle cast and CSF flow</button><button type="button" class="btn" id="m3Lbl" aria-pressed="true">Hide the name labels</button><button type="button" class="btn" id="m3Reset">Reset the view</button></div>
   <div id="m3Card" class="kcard" hidden role="region" aria-label="Part card" aria-live="polite"></div>
   <div id="m3CsfTxt" class="kcard" hidden><span class="ktag">Cerebrospinal fluid</span><p>Clear fluid made by the choroid plexus inside the ventricles. It cushions the mind, which floats in it, and carries away waste.</p>
     <p><b>About 500 mL is made a day</b> ${B('differ','Sources give 400–600 mL a day, renewed about 3–5 times a day (research file: StatPearls CSF Physiology; Britannica).')} and <b>125–150 mL</b> is in and around the mind and spinal cord at any time, so it is <b>replaced about every 7.5 hours</b> (sources: about 3–5 times a day).</p></div>
   <div id="m3Leg"></div>${K.learn()}`;
  const host=$q(el,'#m3Host'),s=stageBox(host,{bg:0x0c1215,fov:32,minD:.03,maxD:1.6});M3.s=s;s.ticks.add(dt=>{m3DcT+=dt;if(m3DcT>.15){m3DcT=0;m3Declutter();}});
  s.onTap(e=>{const h=s.pick(e,M3.objs.filter(o=>o.m.visible&&o.m.material.opacity>.3).map(o=>o.m)),o=h?h.obj.userData.pick||h.obj:null;if(K.tapHook&&o&&K.tapHook({name:o.name,g:o.g}))return;m3Pick(o);if(h)K.snd.play('tap');});
  onSeg(el,'m3sex',v=>{if(v!==SEX()){C.setSex(v);M3.sex=null;setTimeout(()=>this.show(),50);}});
  onSeg(el,'m3col',v=>{M3.colour=v;M3.area=null;m3Colour();m3Say();});
  $q(el,'#m3Peel').addEventListener('input',e=>{m3Peel(+e.target.value);m3Say();});
  $q(el,'#m3Split').addEventListener('input',e=>{const k=+e.target.value;m3Split(k);$q(el,'#m3SplitTxt').textContent=k<.02?'Closed':k>.98?'Open':'Opening';m3Say();});
  $q(el,'#m3Csf').onclick=e=>{M3.csf=!M3.csf;const b=e.currentTarget;b.setAttribute('aria-pressed',String(M3.csf));b.textContent=M3.csf?'Hide the ventricle cast':'Show the ventricle cast and CSF flow';
    $q(el,'#m3CsfTxt').hidden=!M3.csf;m3Flow(M3.csf);m3Peel(M3.peel);if(!M3.csf)m3Say();if(M3.csf){const v=M3.grp.get('vent');if(v){const bb=new THREE.Box3();v.forEach(o=>bb.union(o.m.geometry.boundingBox.clone().applyMatrix4(o.m.matrix)));s.frame(bb,new V3(.7,.3,1),1.9);}}K.snd.play('whoosh');};
  $q(el,'#m3Lbl').onclick=e=>{M3.lbl=!M3.lbl;e.currentTarget.textContent=M3.lbl?'Hide the name labels':'Show the name labels';e.currentTarget.setAttribute('aria-pressed',String(M3.lbl));m3Peel(M3.peel);};
  $q(el,'#m3Reset').onclick=()=>{$q(el,'#m3Split').value=0;m3Split(0);$q(el,'#m3SplitTxt').textContent='Closed';m3Say();s.frame(M3.box,new V3(.55,.25,1),.82);};
  el.addEventListener('click',e=>{const a=e.target.closest('[data-area]');if(a){M3.area=M3.area===a.dataset.area?null:a.dataset.area;m3Legend();return;}
    const g=e.target.closest('[data-g]');if(g){const os=(M3.grp.get(g.dataset.g)||[]).filter(o=>!o.shell);if(os.length){if(GRP[g.dataset.g].L<6&&GRP[g.dataset.g].L+1<=M3.peel){}m3Pick(os[0]);const bb=new THREE.Box3();os.forEach(o=>bb.union(o.m.geometry.boundingBox.clone().applyMatrix4(o.m.matrix)));s.frame(bb,new V3(.6,.3,1),2.2);}return;}
    if(e.target.closest('#m3Card [data-x]')){m3Pick(null);return;}
    if(e.target.closest('#m3Card [data-body]')&&M3.sel){const o=M3.sel;C.showSys(o.g==='pituitary'||o.g==='pineal'?'endo':'nerv').then(ok=>{if(!ok)return;const p=C.bodyParts.find(q=>q.name===o.p.name&&q.mesh.visible)||o.p;C.selectSet([p],{title:o.name,tag:GRP[o.g].t,desc:GRP[o.g].job+' '+GRP[o.g].d,src:''});C.fit([p]);C.mark();});}});},
 async show(){M3.s.show();const t=$q(M3.root,'#m3Sex');if(t)t.textContent=SEX();segSet(M3.root,'m3sex',SEX());await m3Load();m3Peel(M3.peel);},
 hide(){}});

K.addTerms('t-mind',[
 {k:'cranial nerve',p:'KRAY-nee-ul',r:'Greek kranion "skull"',d:'One of 12 pairs of nerves that leave the mind and brainstem directly: I olfactory, II optic, III oculomotor, IV trochlear, V trigeminal, VI abducens, VII facial, VIII vestibulocochlear, IX glossopharyngeal, X vagus, XI accessory, XII hypoglossal. Three are sensory, five motor and four both.',c:['cranial nerves','vagus nerve'],b:'out',bt:'OpenStax Anatomy and Physiology 2e, 13.4, Table 13.3.'},
 {k:'vagus nerve',p:'VAY-gus',r:'Latin vagus "wandering"',d:'Cranial nerve X. It runs from the medulla down through the neck and chest into the belly: the main parasympathetic nerve to the heart, lungs and gut.',c:['parasympathetic nervous system','cranial nerves'],b:'out',bt:'OpenStax Anatomy and Physiology 2e, 13.4 and 15.1.'},
 {k:'trigeminal nerve',p:'try-JEM-ih-nul',r:'Latin trigeminus "born as triplets": its three branches',d:'Cranial nerve V: feeling from the face and the muscles for chewing.',c:['cranial nerves']},
 {k:'facial nerve',p:'',r:'',d:'Cranial nerve VII: the muscles of facial expression, taste from the front of the tongue, tears and saliva.',c:['cranial nerves']},
 {k:'spinal nerve',p:'',r:'',d:'One of 31 pairs of nerves leaving the spinal cord, each formed where a dorsal and a ventral root join: 8 cervical, 12 thoracic, 5 lumbar, 5 sacral and 1 coccygeal.',c:['dorsal root','ventral root','plexus'],b:'out',bt:'OpenStax Anatomy and Physiology 2e, 13.4.'},
 {k:'plexus',p:'PLEK-sus',r:'Latin plexus "braid"',d:'A network where spinal nerves mix their fibres before sharing out into named nerves. There are four: cervical (C1–C5), brachial (C4–T1), lumbar (L1–L5) and sacral (L4–S4).',c:['brachial plexus','sciatic nerve'],b:'out',bt:'OpenStax Anatomy and Physiology 2e, 13.4.'},
 {k:'brachial plexus',p:'BRAY-kee-ul',r:'Latin brachium "arm"',d:'The plexus from C4 to T1 that gives the nerves of the arm: the radial, axillary, median and ulnar nerves.',c:['plexus','median nerve']},
 {k:'sciatic nerve',p:'sy-AT-ik',r:'Greek ischion "hip"',d:'The biggest nerve, from the sacral plexus: a tibial and a fibular nerve bound together, running down the back of the thigh.',c:['plexus']},
 {k:'femoral nerve',p:'FEM-uh-rul',r:'Latin femur "thigh"',d:'The biggest nerve of the lumbar plexus, to the front of the thigh (the quadriceps). Its branch, the saphenous nerve, runs down the inner leg.',c:['plexus']},
 {k:'cauda equina',p:'KAW-duh eh-KWY-nuh',r:'Latin "horse\'s tail"',d:'The bundle of lower nerve roots running down inside the spine below the end of the cord.',c:['spinal cord','spinal nerve']},
 {k:'sympathetic trunk',p:'',r:'',d:'A chain of ganglia on each side of the spine. Sympathetic fibres leave the thoracic and upper lumbar cord and switch here on their way to the organs.',c:['sympathetic nervous system','ganglion']},
 {k:'ganglion',p:'GANG-glee-on',r:'Greek ganglion "knot, swelling"',d:'A cluster of nerve cell bodies outside the mind and cord, such as a dorsal root ganglion or a ganglion of the sympathetic trunk. The plural is ganglia.',c:['dorsal root','sympathetic trunk']},
 {k:'A-delta fibre',p:'',r:'',d:'A thin, lightly myelinated nerve fibre that carries sharp "first" pain and cold: about 4–36 m/s.',c:['C fibre','myelin'],b:'out',bt:'StatPearls: Small Fiber Neuropathy, Table 1.'},
 {k:'C fibre',p:'',r:'',d:'The thinnest nerve fibre, with no myelin: slow, burning "second" pain, warmth and itch, at about 0.4–2.8 m/s.',c:['A-delta fibre'],b:'out',bt:'StatPearls: Small Fiber Neuropathy, Table 1; Unmyelinated Nerve Fibers.'}]);

/* ================= Round C: shared 3D helpers for the whole nervous system, the neuron close-up and the rides */
const VV=a=>a.isVector3?a.clone():new V3(a[0],a[1],a[2]);
const OUT_OS='OpenStax Anatomy and Physiology 2e, 13.4 The Peripheral Nervous System (cranial nerve table, spinal nerves and plexuses).';
const OUT_AUTO='OpenStax Anatomy and Physiology 2e, 15.1 Divisions of the Autonomic Nervous System; OpenStax Biology 2e, 35.4 (Figure 35.27).';
const OUT_SPEED='StatPearls (NCBI): Small Fiber Neuropathy, Table 1 (A-alpha 72–120, A-beta 36–72, A-delta 4–36, C 0.4–2.8 m/s); Neuroanatomy, Unmyelinated Nerve Fibers (first pain about 15 m/s, C fibres about 1 m/s).';
const kmat=(c,o={})=>new THREE.MeshStandardMaterial(Object.assign({color:col(c),roughness:.5,metalness:0,envMapIntensity:.5},o));
// a tube along points, thicker at the start (r0) than the end (r1); its curve is kept for rides and pulses
function tubeGeo(pts,r0,r1,rad){const cur=new THREE.CatmullRomCurve3(pts.map(VV),false,'centripetal'),len=cur.getLength(),R=rad||6,segs=Math.max(6,Math.min(140,Math.round(len/(Math.max(r0,.0006)*3+.002))));
  const g=new THREE.TubeGeometry(cur,segs,1,R,false),pa=g.attributes.position,no=g.attributes.normal,P=new V3();
  for(let i=0;i<=segs;i++){cur.getPointAt(i/segs,P);const r=r0+((r1==null?r0:r1)-r0)*i/segs;for(let j=0;j<=R;j++){const k=i*(R+1)+j;pa.setXYZ(k,P.x+no.getX(k)*r,P.y+no.getY(k)*r,P.z+no.getZ(k)*r);}}
  pa.needsUpdate=true;g.computeBoundingSphere();g.computeBoundingBox();g.userData.curve=cur;return g;}
function ballGeo(c,r,w=10,h=8){const g=new THREE.SphereGeometry(r,w,h);g.translate(c.x,c.y,c.z);return g;}
// many small pieces drawn as one (one draw call): positions, normals and indices joined
function mergeG(list){let n=0,ni=0;for(const g of list){n+=g.attributes.position.count;ni+=g.index.count;}
  const P=new Float32Array(n*3),N=new Float32Array(n*3),I=n>65535?new Uint32Array(ni):new Uint16Array(ni);let o=0,oi=0;
  for(const g of list){P.set(g.attributes.position.array,o*3);N.set(g.attributes.normal.array,o*3);const ix=g.index.array;for(let i=0;i<ix.length;i++)I[oi+i]=ix[i]+o;oi+=ix.length;o+=g.attributes.position.count;g.dispose();}
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(P,3));g.setAttribute('normal',new THREE.BufferAttribute(N,3));g.setIndex(new THREE.BufferAttribute(I,1));g.computeBoundingSphere();g.computeBoundingBox();return g;}
function ctrOf(p){const g=p.mesh.geometry;if(!g.boundingBox)g.computeBoundingBox();return g.boundingBox.getCenter(new V3()).applyMatrix4(p.mesh.userData.base||new THREE.Matrix4());}
// the centre line of a part that runs up and down: the average point of its vertices in each height band
function midLine(p,n,ya,yb){const g=p.mesh.geometry,pa=g.attributes.position,M=p.mesh.userData.base||new THREE.Matrix4(),v=new V3();if(!g.boundingBox)g.computeBoundingBox();
  const bb=g.boundingBox.clone().applyMatrix4(M),y0=ya==null?bb.max.y:ya,y1=yb==null?bb.min.y:yb,acc=Array.from({length:n},()=>[0,0,0,0]);
  for(let i=0;i<pa.count;i++){v.fromBufferAttribute(pa,i).applyMatrix4(M);const t=(y0-v.y)/(y0-y1);if(t<0||t>1)continue;const a=acc[Math.min(n-1,Math.floor(t*n))];a[0]+=v.x;a[1]+=v.y;a[2]+=v.z;a[3]++;}
  return acc.filter(a=>a[3]).map(a=>new V3(a[0]/a[3],a[1]/a[3],a[2]/a[3]));}
// labels that would cover each other on screen: the nearer one stays (the same rule as the mind view)
function declutter(s,lbls){if(!s||!lbls.length)return;const W=s.host.clientWidth||1,H=s.host.clientHeight||1,cam=s.cam,th=Math.tan(cam.fov*Math.PI/360),v=new V3();
  const L=lbls.filter(l=>l.userData.want).map(l=>{v.copy(l.position).project(cam);const d=cam.position.distanceTo(l.position),k=H/(2*d*th);
    return {l,x:(v.x+1)/2*W,y:(1-v.y)/2*H,w:l.scale.x*k/2+3,h:l.scale.y*k/2+2,d,z:v.z,pri:l.userData.pri||0};}).sort((a,b)=>b.pri-a.pri||a.d-b.d);
  lbls.forEach(l=>{if(!l.userData.want)l.visible=false;});
  const kept=[];for(const r of L){const hit=r.z>1||kept.some(q=>Math.abs(q.x-r.x)<q.w+r.w&&Math.abs(q.y-r.y)<q.h+r.h);r.l.visible=!hit;if(!hit)kept.push(r);}}
const ROMAN=['I','II','III','IV','V','VI','VII','VIII','IX','X','XI','XII'];

/* ---- the 31 spinal cord segments. The female model has them as real parts; the male model has no spinal cord, so the
   app's drawn cord is divided by typical proportions (illustrative). */
const SEGN=[...Array(8)].map((_,i)=>'C'+(i+1)).concat([...Array(12)].map((_,i)=>'T'+(i+1)),[...Array(5)].map((_,i)=>'L'+(i+1)),[...Array(5)].map((_,i)=>'S'+(i+1)),['Co']);
const REG={C:{t:'Cervical',c:'#5aa9ff',n:8,f0:0,f:.22},T:{t:'Thoracic',c:'#7ee07e',n:12,f0:.22,f:.56},L:{t:'Lumbar',c:'#ffc857',n:5,f0:.78,f:.13},S:{t:'Sacral',c:'#ff7f6b',n:5,f0:.91,f:.07},Co:{t:'Coccygeal',c:'#c58bff',n:1,f0:.98,f:.02}};
const regOf=k=>k==='Co'?'Co':k[0],numOf=k=>k==='Co'?1:+k.slice(1);
const ORDW={first:1,second:2,third:3,fourth:4,fifth:5,sixth:6,seventh:7,eighth:8,ninth:9,tenth:10,eleventh:11,twelfth:12};
const ORDN=['','first','second','third','fourth','fifth','sixth','seventh','eighth','ninth','tenth','eleventh','twelfth'];
function segKey(n){let m=/^C(\d) segment/i.exec(n);if(m)return 'C'+m[1];m=/^(\w+) (thoracic|lumbar|sacral) spinal cord segment/i.exec(n);
  if(m&&ORDW[m[1].toLowerCase()])return {thoracic:'T',lumbar:'L',sacral:'S'}[m[2].toLowerCase()]+ORDW[m[1].toLowerCase()];return /coccygeal/i.test(n)&&/segment/i.test(n)?'Co':null;}
const segLong=k=>k==='Co'?'Coccygeal segment':`${k}: the ${ORDN[numOf(k)]} ${REG[regOf(k)].t.toLowerCase()} segment`;
const REGINFO={
 C:'8 pairs of spinal nerves. C1–C5 form the cervical plexus: the back of the head, the neck, and the phrenic nerve to the diaphragm. C4–T1 form the brachial plexus, which gives the nerves of the arm (radial, axillary, median and ulnar).',
 T:'12 pairs. T2–T11 run between the ribs as the intercostal nerves. The sympathetic ("fight or flight") outflow leaves the cord from the thoracic and upper lumbar segments.',
 L:'5 pairs. The lumbar plexus (all the lumbar nerves) supplies the pelvis and the front of the leg; its biggest nerve is the femoral nerve. L4 and L5 also join the sacral plexus.',
 S:'5 pairs, leaving through the holes in the sacrum. The sacral plexus (L4, L5 and S1–S4) makes the sciatic nerve, a tibial and a fibular nerve bound together. The parasympathetic ("rest and digest") outflow to the bladder and lower bowel leaves from the sacral cord.',
 Co:'1 pair, the smallest, near the tailbone.'};
function segJobs(k){const r=regOf(k),n=numOf(k),j=[];
  if(r==='C'&&n<=5)j.push('cervical plexus: neck, back of the head, the phrenic nerve to the diaphragm');
  if((r==='C'&&n>=4)||k==='T1')j.push('brachial plexus: the nerves of the arm');
  if(r==='T'&&n>=2&&n<=11)j.push(`intercostal nerve ${n}: the muscles and skin between the ribs`);
  if(r==='T'||(r==='L'&&n<=2))j.push('sympathetic outflow (thoracic and upper lumbar; T1–L2 in most textbooks)');
  if(r==='L')j.push('lumbar plexus: the pelvis and the front of the leg (femoral nerve)');
  if((r==='L'&&n>=4)||(r==='S'&&n<=4))j.push('sacral plexus: the back of the leg (sciatic nerve)');
  if(r==='S'&&n>=2&&n<=4)j.push('parasympathetic outflow to the bladder and lower bowel');
  return j;}

/* ---- the 12 cranial nerves (OpenStax 13.4, Table 13.3). type: S sensory, M motor, B both */
const CN=[
 {t:'Olfactory',ty:'S',c:'#9be15d',job:'Smell.',at:'The olfactory bulb under the front of the mind.',re:/olfactory (bulb|tract|nerve)|anterior olfactory nucleus/i},
 {t:'Optic',ty:'S',c:'#ffd84d',job:'Vision, from the retina.',at:'The optic chiasm, then the thalamus and midbrain.',re:/optic nerve/i},
 {t:'Oculomotor',ty:'M',c:'#ff9f43',job:'Four of the six eye muscles, lifting the eyelid, and (through the ciliary ganglion) narrowing the pupil.',at:'The midbrain.',re:/oculomotor|short ciliary|ciliary ganglion/i},
 {t:'Trochlear',ty:'M',c:'#ff6b6b',job:'One eye muscle, the superior oblique.',at:'The back of the midbrain, the only cranial nerve that leaves from the back.',re:/trochlear nerve/i},
 {t:'Trigeminal',ty:'B',c:'#f78fb3',job:'Feeling from the face, and the chewing muscles.',at:'The pons.',re:/trigeminal|ophthalmic nerve|frontal nerve|lacrimal nerve|nasociliary|supra-?orbital|supratrochlear|infratrochlear|ethmoidal nerve|long ciliary/i},
 {t:'Abducens',ty:'M',c:'#c56cf0',job:'One eye muscle, the lateral rectus, which turns the eye outward.',at:'Between the pons and the medulla.',re:/abducen/i},
 {t:'Facial',ty:'B',c:'#7d5fff',job:'The muscles of facial expression, taste from the front of the tongue, tears and saliva.',at:'Between the pons and the medulla.',re:/facial nerve/i},
 {t:'Vestibulocochlear',ty:'S',c:'#4bcffa',job:'Hearing and balance, from the inner ear.',at:'Between the pons and the medulla.',re:/vestibulocochlear|cochlear nerve|vestibular nerve/i},
 {t:'Glossopharyngeal',ty:'B',c:'#18dcff',job:'Swallowing muscles of the throat, taste and feeling from the back of the tongue, and saliva.',at:'The medulla.',re:/glossopharyngeal/i},
 {t:'Vagus',ty:'B',c:'#3ae374',job:'The heart, lungs and gut (the main parasympathetic nerve), plus the throat and voice box.',at:'The medulla. Its name means "wandering": it runs all the way down into the belly.',re:/vagus/i},
 {t:'Accessory',ty:'M',c:'#ffb8b8',job:'Two neck and shoulder muscles (sternocleidomastoid and trapezius).',at:'Its spinal root comes from the upper cervical cord and rises into the skull before leaving again.',re:/accessory nerve/i},
 {t:'Hypoglossal',ty:'M',c:'#fff200',job:'Moving the tongue.',at:'The medulla.',re:/hypoglossal/i}];
const TYW={S:'Sensory',M:'Motor',B:'Both sensory and motor'};

/* ---- the autonomic system: what each side does to an organ (OpenStax 15.1; Biology 2e 35.4) */
const ORG=[
 {id:'eye',t:'Eyes (pupils)',re:/eyeball/i,sys:['nerv','integ'],per:true,sym:'Pupils widen.',par:'Pupils narrow (oculomotor nerve, III).',pv:'III',lv:'T1'},
 {id:'tear',t:'Tear glands',re:/lacrimal gland/i,sys:['nerv'],per:true,par:'Tears flow (facial nerve, VII).',pv:'VII',lv:'T1'},
 {id:'saliva',t:'Salivary glands',re:/parotid|submandibular gland|sublingual gland/i,sys:['dig'],per:false,sym:'Less saliva.',par:'Saliva flows (facial and glossopharyngeal nerves, VII and IX).',pv:'IX',lv:'T1'},
 {id:'heart',t:'Heart',re:/wall of (left|right) (atrium|ventricle)|heart left ventricle|myocard|^heart$/i,sys:['card'],sym:'Beats faster.',par:'Beats slower (vagus nerve, X).',pv:'X',lv:'T2'},
 {id:'lung',t:'Airways',re:/bronch|lung/i,sys:['resp'],sym:'Airways widen.',par:'Airways narrow (vagus nerve, X).',pv:'X',lv:'T3'},
 {id:'stomach',t:'Stomach',re:/stomach/i,sys:['dig'],sym:'Digestion slows.',par:'Digestion speeds up (vagus nerve, X).',pv:'X',lv:'T6'},
 {id:'liver',t:'Liver',re:/liver/i,sys:['dig'],sym:'Breaks down stored glycogen, releasing sugar.',par:'Bile flows (vagus nerve, X).',pv:'X',lv:'T8'},
 {id:'adrenal',t:'Adrenal glands',re:/adrenal gland|suprarenal gland/i,sys:['endo'],sym:'Release adrenaline (epinephrine) and noradrenaline into the blood.',lv:'T10'},
 {id:'gut',t:'Small intestine',re:/jejunum|ileum|duodenum|small intestine/i,sys:['dig'],sym:'Digestion slows.',par:'Digestion speeds up (vagus nerve, X).',pv:'X',lv:'T11'},
 {id:'bladder',t:'Bladder',re:/urinary bladder/i,sys:['uri'],sym:'Holds urine (the wall stays relaxed).',par:'Squeezes to empty (sacral nerves).',pv:'S',lv:'L1'}];

/* ---- loading the nervous system into a stage of its own: the mind, the cord and its segments, the real and drawn nerves,
   a faint skeleton for bearings, the cranial nerves and the organ markers. Used by the Nervous system view and the rides. */
async function nsLoad(N){const sex=SEX(),s=N.s;if(N.sex===sex&&N.objs.length)return;N.busy=true;nsClear(N);s.say('Loading the nervous system of the '+sex+' body…');
  const [nerv,skel,man]=await Promise.all([C.ensure('nerv',sex).catch(()=>[]),C.ensure('skel',sex).catch(()=>[]),C.manifest(sex).catch(()=>null)]);
  if(SEX()!==sex){N.busy=false;return nsLoad(N);}
  const add=(m,kind,extra)=>{m.matrixAutoUpdate=false;s.scene.add(m);const o=Object.assign({m,kind},extra||{});m.userData.pick=o;N.objs.push(o);return o;};
  const fromPart=(p,c,kind,extra)=>{const m=new THREE.Mesh(p.mesh.geometry,kmat(c,{side:THREE.DoubleSide}));m.userData.shared=true;m.matrix.copy(p.mesh.userData.base||new THREE.Matrix4());return add(m,kind,Object.assign({p,name:nice(p.name),c0:c},extra||{}));};
  const own=(g,c,kind,extra)=>add(new THREE.Mesh(g,kmat(c,extra&&extra.mo||{})),kind,Object.assign({c0:c},extra||{}));
  // the mind (one soft colour), its box and its brainstem landmarks
  const mind=nerv.filter(p=>!p.drawn&&!NOT_MIND.test(p.name)&&grpOf(p.name));const bb=new THREE.Box3();
  const gc=g=>{const L=mind.filter(p=>grpOf(p.name)===g);if(!L.length)return null;const v=new V3();L.forEach(p=>v.add(ctrOf(p)));return v.multiplyScalar(1/L.length);};
  for(const p of mind){const g=p.mesh.geometry;if(!g.boundingBox)g.computeBoundingBox();bb.union(g.boundingBox.clone().applyMatrix4(p.mesh.userData.base));
    if(grpOf(p.name)==='olfactory')continue;fromPart(p,'#d6a7c4','mind',{grp:grpOf(p.name)});}
  N.mbox=bb;const mc=bb.getCenter(new V3()),hh=bb.max.y-bb.min.y;
  const mb=gc('midbrain')||mc.clone().add(new V3(0,-.25*hh,-.01)),po=gc('pons')||mb.clone().add(new V3(0,-.018,.004)),md=gc('medulla')||po.clone().add(new V3(0,-.02,-.004));
  N.land={mc,mb,po,md,hh};
  // the spinal cord: real segments (female) or the drawn cord divided by typical proportions (male)
  N.segs=new Map();N.segPos=new Map();
  for(const p of nerv){const k=segKey(p.name);if(k){const o=fromPart(p,'#f2d16b','seg',{k,real:true});N.segs.set(k,o);N.segPos.set(k,ctrOf(p));}}
  const cordP=nerv.find(p=>/^spinal cord \(drawn\)/i.test(p.name)),cauda=nerv.find(p=>/^cauda equina \(drawn\)/i.test(p.name));
  if(N.segPos.size>=20){const have=SEGN.filter(k=>N.segPos.has(k)),a=N.segPos.get(have[have.length-2]),b=N.segPos.get(have[have.length-1]),d=b.clone().sub(a),li=SEGN.indexOf(have[have.length-1]);
    for(let i=li+1;i<SEGN.length;i++)N.segPos.set(SEGN[i],b.clone().addScaledVector(d,i-li));
    N.cordLine=SEGN.map(k=>N.segPos.get(k)).filter(Boolean);N.segIllus=false;}
  else if(cordP){const line=midLine(cordP,32);N.cordLine=line;const cur=new THREE.CatmullRomCurve3(line,false,'centripetal');N.segIllus=true;
    for(const k of SEGN){const R=REG[regOf(k)],i=numOf(k)-1,fa=R.f0+R.f*i/R.n,fb=R.f0+R.f*(i+1)/R.n;N.segPos.set(k,cur.getPointAt((fa+fb)/2));
      const pts=[0,.25,.5,.75,1].map(t=>cur.getPointAt(Math.min(.999,fa+(fb-fa)*t)));const o=own(tubeGeo(pts,.0057,.0057,8),'#f2d16b','seg',{k,real:false,name:segLong(k)});o.m.visible=false;N.segs.set(k,o);}
    fromPart(cordP,'#f2d16b','cord',{name:'Spinal cord'});}
  if(cauda)fromPart(cauda,'#f2d16b','cord',{name:'Cauda equina'});
  if(!N.cordLine){const t=md.clone().add(new V3(0,-.03,-.01));N.cordLine=[t,t.clone().add(new V3(0,-.4,-.03))];}
  // roots: for each segment, a dorsal root with its ganglion and a ventral root on each side, joining into a spinal nerve
  for(const k of SEGN){const c=N.segPos.get(k);if(!c)continue;const r=regOf(k),n=numOf(k),G=[];
    const drop=r==='C'?.002:r==='T'?.004+.0012*n:r==='L'?.02+.018*(n-1):r==='S'?.1+.01*(n-1):.15;
    for(const sd of [1,-1]){const P=(x,y,z)=>c.clone().add(new V3(sd*x,y,z));let dor,ven,join,dg;
      if(drop<.03){dg=P(.012,-drop*.7,-.005);join=P(.016,-drop,-.001);dor=[P(.0035,0,-.003),P(.008,-drop*.35,-.006),dg,join];ven=[P(.0035,0,.003),P(.009,-drop*.35,.002),join];}
      else{dg=P(.01,-drop*.92,-.003);join=P(.014,-drop,0);dor=[P(.004,0,-.003),P(.006,-drop*.8,-.003),dg,join];ven=[P(.004,0,.003),P(.006,-drop*.8,.003),join];}
      G.push(tubeGeo(dor,.0008,.0008,4),tubeGeo(ven,.0008,.0008,4),ballGeo(dg,.0019,8,6),tubeGeo([join,P(.03,-drop-.008,.004)],.0011,.0009,5));}
    const o=own(mergeG(G),REG[r].c,'root',{k,name:segLong(k)+' roots'});o.m.visible=false;}
  // the nerves the app draws (plexuses, limbs, intercostals, sympathetic trunk, vagus, facial, trigeminal) and the real eye nerves
  N.cn=CN.map(()=>[]);
  for(const p of nerv){if(segKey(p.name)||p===cordP||p===cauda)continue;const cn=CN.findIndex(x=>x.re.test(p.name));
    if(p.drawn&&(!/\(drawn\)/.test(p.name)||/cochlea|vestibul|semicircular|malleus|incus|stapes|ossicle|ear\b/i.test(p.name)))continue;   // inner ear pieces stay in the mind view
    if(cn<0&&!p.drawn)continue;
    const o=fromPart(p,cn>=0?CN[cn].c:'#f2d16b',cn>=0?'cn':/sympathetic trunk/i.test(p.name)?'symp':'nerve',{cn});if(cn>=0)N.cn[cn].push(o);
    if(/^(left|right) sympathetic trunk/i.test(p.name))(N.trunk||(N.trunk={}))[/^left/i.test(p.name)?1:-1]=midLine(p,24);}
  // the cranial nerves neither model has: drawn short and schematic from the brainstem landmarks
  const eyeC=sd=>{const L=nerv.filter(p=>/eyeball|^(left|right) eye$/i.test(p.name)).map(ctrOf).filter(v=>v.x*sd>0);if(L.length){const v=new V3();L.forEach(q=>v.add(q));return v.multiplyScalar(1/L.length);}return new V3(sd*.032,mc.y-.14*hh,bb.max.z-.005);};
  const draw=(i,pts,r0,r1)=>{const o=own(tubeGeo(pts,r0||.0012,r1||.0008,6),CN[i].c,'cn',{cn:i,name:'Cranial nerve '+ROMAN[i]+', '+CN[i].t.toLowerCase()+' (drawn for this view)',drawn:true});N.cn[i].push(o);};
  for(const sd of [1,-1]){const X=(v,x,y,z)=>new V3(v.x+sd*x,v.y+y,v.z+z),E=eyeC(sd),Ex=new V3(E.x,E.y,E.z);
    if(!N.cn[0].length&&!mind.some(p=>grpOf(p.name)==='olfactory')){const bulb=new V3(sd*.006,E.y+.006,E.z-.006);draw(0,[new V3(sd*.012,E.y+.003,mb.z+.03),new V3(sd*.008,E.y+.005,E.z-.025),bulb],.0016,.0022);
      for(const dx of [-.002,0,.002])draw(0,[bulb,bulb.clone().add(new V3(sd*dx,-.008,.002))],.0004,.0003);}
    if(mind.some(p=>grpOf(p.name)==='olfactory'))for(const p of mind.filter(q=>grpOf(q.name)==='olfactory'&&ctrOf(q).x*sd>=0)){const o=fromPart(p,CN[0].c,'cn',{cn:0});N.cn[0].push(o);}
    if(!N.cn[2].some(o=>(o.p?ctrOf(o.p).x:0)*sd>0))draw(2,[X(mb,.004,-.004,.008),X(mb,.012,-.002,.02),new V3(E.x*.8,E.y,E.z-.015)]);
    if(!N.cn[3].some(o=>(o.p?ctrOf(o.p).x:0)*sd>0))draw(3,[X(mb,.004,.004,-.01),X(mb,.012,0,0),X(mb,.016,-.002,.02),new V3(E.x*.7,E.y+.008,E.z-.012)],.0007,.0006);
    draw(5,[X(new V3(0,(po.y+md.y)/2,po.z),.004,0,.01),X(po,.012,.004,.028),new V3(E.x*1.15,E.y,E.z-.01)],.0009,.0007);
    const coch=new V3(sd*Math.max(.035,Math.abs(mc.x)+.034),po.y-.004,po.z-.004);draw(7,[X(po,.007,-.004,0),X(po,.02,-.004,-.002),coch],.0016,.0012);
    draw(8,[X(md,.008,.004,.002),X(md,.022,-.01,.004),X(md,.018,-.04,.03),X(md,.012,-.03,.05)],.0011,.0007);
    draw(10,[X(md,.003,-.05,-.012),X(md,.008,-.006,-.01),X(md,.03,-.01,-.012),X(md,.06,-.08,-.02),X(md,.09,-.12,-.04)],.0012,.0008);
    draw(11,[X(md,.004,-.002,.006),X(md,.02,-.03,.02),X(md,.018,-.045,.045),X(md,.008,-.04,.065)],.0013,.0009);}
  // a faint skeleton for bearings (on a phone, only the skull, spine, ribs and hips)
  const sk=kmat('#e6d8bb',{transparent:true,opacity:.11,depthWrite:false});N.skMat=sk;
  for(const p of skel){if(/tooth|teeth|gingiva|cartilage|ligament|membrane|disk|disc/i.test(p.name))continue;if(!/vertebra|atlas|axis|sacrum|coccyx|rib\b|costa|sternum|hip bone|ilium|ischium|pubis|skull|cranium|frontal bone|parietal|occipital bone|temporal bone|sphenoid|mandible|maxilla/i.test(p.name)&&(PHONE||!/humerus|radius|ulna|femur|tibia|fibula|clavicle|scapula|patella/i.test(p.name)))continue;
    const m=new THREE.Mesh(p.mesh.geometry,sk);m.userData.shared=true;m.matrixAutoUpdate=false;m.matrix.copy(p.mesh.userData.base);m.renderOrder=-1;s.scene.add(m);N.skel.push(m);}
  // organ markers for the autonomic view, from the model's own part list
  N.org=[];if(man){const rows=man.parts;for(const O of ORG){const L=rows.filter(r=>O.re.test(r[0])&&O.sys.includes(r[2])&&!/lateral ventricle/i.test(r[0]));
      const sides=O.per?[1,-1]:[0];for(const sd of sides){const M=L.filter(r=>!sd||r[10][0]*sd>0);let c=null,rad=.02;
        if(M.length){c=new V3();M.forEach(r=>c.add(new V3(...r[10])));c.multiplyScalar(1/M.length);rad=clamp(Math.max(...M.map(r=>r[11]||0))*.5,.008,.035);}
        else if(O.id==='tear'){const e=eyeC(sd);c=e.clone().add(new V3(sd*.012,.012,.002));rad=.006;}
        else if(O.id==='saliva'){c=new V3(0,md.y-.05,md.z+.045);rad=.012;}
        else if(O.id==='stomach'){const lr=rows.filter(r=>/liver/i.test(r[0])&&r[2]==='dig');if(lr.length){const lc=new V3();lr.forEach(r=>lc.add(new V3(...r[10])));lc.multiplyScalar(1/lr.length);c=new V3(-lc.x*.9+.02,lc.y-.01,lc.z+.01);rad=.035;}}
        else if(O.id==='adrenal'){const k=rows.filter(r=>/kidney/i.test(r[0])&&r[2]==='uri');if(k.length){c=new V3();k.forEach(r=>c.add(new V3(...r[10])));c.multiplyScalar(1/k.length);c.y+=.06;rad=.012;}}
        if(!c)continue;const o=own(ballGeo(c,rad,16,12),'#9fb0bb','organ',{org:O,c,name:O.t,mo:{transparent:true,opacity:.55,depthWrite:false}});o.m.visible=false;N.org.push(Object.assign({id:O.id,c,o},{O}));}}}
  nsLabels(N);N.sex=sex;N.busy=false;}
function nsClear(N){const s=N.s;for(const o of N.objs){s.scene.remove(o.m);if(!o.m.userData.shared)o.m.geometry.dispose();o.m.material.dispose();}for(const m of N.skel||[])s.scene.remove(m);if(N.skMat)N.skMat.dispose();
  for(const l of N.lbls||[]){s.scene.remove(l);l.material.map.dispose();l.material.dispose();}nsPulse(N,null);
  N.objs=[];N.skel=[];N.lbls=[];N.org=[];N.cn=[];N.trunk=null;N.sel=null;}
// name labels: the cord regions, the cranial nerves (on the body's left side), the organs and a few big nerves
function nsLabels(N){const s=N.s,mk=(t,p,c,kind,pri,extra)=>{const l=K.label(t,{size:(kind==='cn'?.6:1)*(PHONE?.016:.012),color:'#f2f5f3',border:c,fs:30});l.position.copy(p);l.userData=Object.assign({kind,want:false,pri},extra||{});s.scene.add(l);N.lbls.push(l);return l;};
  for(const r of ['C','T','L','S']){const ks=SEGN.filter(k=>regOf(k)===r),mid=N.segPos.get(ks[Math.floor(ks.length/2)]);if(mid)mk(REG[r].t+' '+ks[0]+'–'+ks[ks.length-1],mid.clone().add(new V3(.05,0,0)),REG[r].c,'reg',2);}
  N.cn.forEach((os,i)=>{const L=os.filter(o=>{const b=new THREE.Box3().setFromBufferAttribute(o.m.geometry.attributes.position).applyMatrix4(o.m.matrix);return b.getCenter(new V3()).x>=-.001;});if(!L.length)return;
    const b=new THREE.Box3();L.forEach(o=>b.union(new THREE.Box3().setFromBufferAttribute(o.m.geometry.attributes.position).applyMatrix4(o.m.matrix)));
    const c=b.getCenter(new V3());if(i===9||i===10)c.copy(N.land.md).add(new V3(.02,-.03-.012*(i-9),.0));const out=c.clone().sub(N.land.mc);out.x=Math.abs(out.x)+.02;const p=c.clone().addScaledVector(out.normalize(),.028);mk(ROMAN[i]+' '+CN[i].t,p,CN[i].c,'cn',3,{cn:i});});
  for(const q of N.org)if(!q.O.per||q.c.x>0)mk(q.O.t,q.c.clone().add(new V3(.045,.01,.02)),'#9fb0bb','org',1,{org:q.id});
  mk('Mind',N.land.mc.clone().add(new V3(.06,.05,0)),'#d6a7c4','all',2);const c0=N.cordLine[Math.floor(N.cordLine.length*.4)];if(c0)mk('Spinal cord',c0.clone().add(new V3(.04,0,0)),'#f2d16b','all',2);}
/* the view modes: Whole system, Spinal cord, Cranial nerves, Autonomic (with a Sympathetic / Parasympathetic switch) */
function nsApply(N){const mode=N.mode,au=N.auto;const fade=(o,op)=>{const m=o.m.material,tr=op<.999;if(m.transparent!==tr){m.transparent=tr;m.needsUpdate=true;}m.opacity=op;m.depthWrite=!tr;o.m.visible=op>.01;};
  for(const o of N.objs){const m=o.m.material;m.emissive.setRGB(0,0,0);let c=o.c0,op=1;
    if(o.kind==='organ'){o.m.visible=mode==='auto';if(mode==='auto'){const on=au==='sym'?!!o.org.sym:!!o.org.par;setC(m,on?(au==='sym'?'#ff7a59':'#5ec2ff'):'#7f8a8f');m.opacity=on?.7:.25;}continue;}
    if(o.kind==='seg'){if(o.real||mode==='cord'){o.m.visible=true;}else{o.m.visible=false;continue;}c=mode==='cord'?REG[regOf(o.k)].c:'#f2d16b';}
    if(o.kind==='cord'&&mode==='cord'&&N.segIllus&&/^Spinal cord/.test(o.name)){o.m.visible=false;continue;}
    if(o.kind==='root'){o.m.visible=mode==='cord';if(!o.m.visible)continue;}
    if(mode==='cord'){if(o.kind==='nerve'||o.kind==='cn'||o.kind==='symp')op=.18;if(o.kind==='mind')op=.35;}
    else if(mode==='cranial'){if(o.kind==='cn')op=1;else if(o.kind==='mind')op=.4;else op=o.kind==='cord'||o.kind==='seg'?.5:.12;}
    else if(mode==='auto'){if(o.kind==='symp'){op=1;c=au==='sym'?'#ff7a59':'#f2d16b';if(au!=='sym')op=.25;}else if(o.kind==='cn'&&o.cn===9){op=au==='par'?1:.2;c=au==='par'?'#5ec2ff':CN[9].c;}
      else if(o.kind==='mind')op=.5;else if(o.kind==='seg'||o.kind==='cord')op=.6;else op=.12;}
    else{if(o.kind==='cn')c='#f2d16b';}
    setC(m,c);fade(o,op);}
  for(const l of N.lbls){const k=l.userData.kind;l.userData.want=N.lbl&&(mode==='all'?k==='all'||k==='reg':mode==='cord'?k==='reg':mode==='cranial'?k==='cn':k==='org'&&ORG.find(o=>o.id===l.userData.org)&&!!ORG.find(o=>o.id===l.userData.org)[au==='sym'?'sym':'par']);}
  if(N.sel)nsSel(N,N.sel);declutter(N.s,N.lbls);nsPulse(N,mode==='auto'?au:null);}
// the autonomic lines: sympathetic from the thoracic and upper lumbar cord through the sympathetic trunk to each organ;
// parasympathetic from the brainstem (cranial nerves III, VII, IX and X) and the sacral cord. Little pulses run along them.
function nsPulse(N,which){const s=N.s;if(which&&N.pl&&N.plKey===which)return;N.plKey=which;if(N.pl){s.untick(N.pl.tick);s.scene.remove(N.pl.g);N.pl.g.traverse(m=>{if(m.geometry)m.geometry.dispose();if(m.material)m.material.dispose();});N.pl=null;}
  if(!which||!N.org||!N.org.length)return;const g=new THREE.Group(),curves=[],L=N.land,colr=which==='sym'?'#ff7a59':'#5ec2ff',mat=kmat(colr,{emissive:col(colr),emissiveIntensity:.5,transparent:true,opacity:.85});
  const trunkAt=(sd,y)=>{const t=N.trunk&&N.trunk[sd];if(!t||!t.length){const c=N.segPos.get('T6')||L.md;return new V3(sd*.025,y,c.z+.012);}let best=t[0];for(const p of t)if(Math.abs(p.y-y)<Math.abs(best.y-y))best=p;return new V3(best.x,y,best.z);};
  const line=pts=>{const geo=tubeGeo(pts,.0009,.0009,4);g.add(new THREE.Mesh(geo,mat));curves.push(geo.userData.curve);};
  const gang=new THREE.InstancedMesh(new THREE.SphereGeometry(.0026,8,6),kmat(colr,{emissive:col(colr),emissiveIntensity:.6}),40);let gi=0;const Mx=new THREE.Matrix4();
  for(const q of N.org){const O=q.O,end=q.c;if(which==='sym'&&O.sym){const sd=end.x>=0?1:-1,seg=N.segPos.get(O.lv)||N.segPos.get('T6');if(!seg)continue;const tr=trunkAt(sd,seg.y);
      if(gi<40){Mx.makeTranslation(tr.x,tr.y,tr.z);gang.setMatrixAt(gi++,Mx);}const top=O.id==='eye'||O.id==='tear'||O.id==='saliva'?trunkAt(sd,L.md.y-.05):null;
      line(top?[seg,tr,top,end]:[seg,tr,tr.clone().lerp(end,.5).add(new V3(0,0,.02)),end]);}
    if(which==='par'&&O.par){let st;if(O.pv==='S'){st=N.segPos.get('S3');if(!st)continue;line([st,st.clone().add(new V3(0,-.02,.03)),st.clone().lerp(end,.6).add(new V3(0,-.01,.02)),end]);continue;}
      st=O.pv==='III'?L.mb:O.pv==='X'?L.md:L.po;const sd=end.x>=0?1:-1;
      if(O.pv==='X'){const v=[st,st.clone().add(new V3(sd*.02,-.06,.01)),st.clone().add(new V3(sd*.025,-.15,.02)),end];line(v);}
      else line([st,st.clone().add(new V3(sd*.015,-.01,.02)),end]);}}
  if(which==='sym')for(const k of SEGN.filter(k=>/^T|^L[12]$/.test(k))){const p=N.segPos.get(k);if(!p)continue;for(const sd of [1,-1]){const tr=trunkAt(sd,p.y);if(gi<40){Mx.makeTranslation(tr.x,tr.y,tr.z);gang.setMatrixAt(gi++,Mx);}}}
  if(which==='par'){for(const k of ['S2','S3','S4']){const p=N.segPos.get(k);if(p&&gi<40){Mx.makeTranslation(p.x,p.y,p.z);gang.setMatrixAt(gi++,Mx);}}}
  gang.count=gi;g.add(gang);
  const NP=PHONE?40:70,im=new THREE.InstancedMesh(new THREE.SphereGeometry(.0024,8,6),new THREE.MeshBasicMaterial({color:'#ffffff'}),NP);im.renderOrder=40;g.add(im);
  const ph=Array.from({length:NP},(_,i)=>({c:i%Math.max(1,curves.length),u:Math.random()}));const P=new V3();
  const tick=(dt)=>{if(!curves.length)return;ph.forEach((q,i)=>{q.u=(q.u+dt*.22)%1;curves[q.c].getPointAt(q.u,P);Mx.makeTranslation(P.x,P.y,P.z);im.setMatrixAt(i,Mx);});im.instanceMatrix.needsUpdate=true;};
  s.scene.add(g);s.tick(tick);N.pl={g,tick};}
// a picked piece glows and gets a card
function nsSel(N,o){N.sel=o;if(!o)return;const L=o.kind==='seg'||o.kind==='root'?N.objs.filter(q=>q.k===o.k):o.kind==='cn'?N.cn[o.cn]:[o];L.forEach(q=>{if(q.m.material.emissive)q.m.material.emissive.set('#5a4a10');});}
function nsCard(N,o){const card=$q(N.root,'.nsCard');if(!o){card.hidden=true;return;}let h='';
  if(o.kind==='seg'||o.kind==='root'){const r=regOf(o.k);h=`<span class="ktag">Spinal cord · ${esc(REG[r].t)}</span><h4>${esc(segLong(o.k))}</h4><p>${esc(REGINFO[r])} ${B('out',OUT_OS)}</p>
    <p><b>This segment's nerves join:</b> ${esc(segJobs(o.k).join('; ')||'the coccygeal nerve')}.</p><p class="ksrc">Each segment sends out a pair of spinal nerves. On each side a dorsal root (with its ganglion, the swelling that holds the sensory cell bodies) brings feelings in, and a ventral root carries commands out.</p>
    ${N.segIllus?`<p class="ksrc">The male model has no spinal cord, so the app draws one along the spine and spaces the 31 segments by typical proportions. ${B('est','The segment spacing on the drawn male cord is illustrative.')}</p>`:''}`;}
  else if(o.kind==='cn'){const c=CN[o.cn];h=`<span class="ktag">Cranial nerve ${ROMAN[o.cn]} · ${esc(TYW[c.ty])}</span><h4>${ROMAN[o.cn]}. ${esc(c.t)} nerve</h4><p><b>Job:</b> ${esc(c.job)}</p><p><b>Joins the mind at:</b> ${esc(c.at)}</p>
    <p class="ksrc">${o.drawn?'Drawn for this view: neither body model includes this nerve, so a short, simplified path shows where it runs. ':''}Functions from OpenStax ${B('out',OUT_OS)}</p>`;}
  else if(o.kind==='organ'){const O=o.org;h=`<span class="ktag">Autonomic system</span><h4>${esc(O.t)}</h4><p><b>Sympathetic (fight or flight):</b> ${esc(O.sym||'No direct effect shown here.')}</p><p><b>Parasympathetic (rest and digest):</b> ${esc(O.par||'No direct effect shown here.')}</p><p class="ksrc">${B('out',OUT_AUTO)}</p>`;}
  else{h=`<span class="ktag">${esc(o.kind==='mind'?'The mind':o.kind==='symp'?'Sympathetic trunk':'Nerve')}</span><h4>${esc(o.name||'')}</h4>${o.kind==='symp'?'<p>A chain of ganglia beside the spine. Sympathetic fibres leave the thoracic and upper lumbar cord, switch here, and run on to the organs.</p>':''}${o.p&&o.p.drawn?'<p class="ksrc">Drawn along this body\'s skeleton: the source models do not include it.</p>':''}`;}
  card.innerHTML=`<div class="kph" style="justify-content:flex-end"><button type="button" class="kx" data-x aria-label="Close the nerve card">×</button></div>${h}`;card.hidden=false;}

const NS={s:null,objs:[],skel:[],lbls:[],org:[],cn:[],mode:'all',auto:'sym',lbl:true,sex:null,busy:false};
function nsFrame(N){const s=N.s,L=N.land;if(!L)return;
  if(N.mode==='cranial'){const b=N.mbox.clone();b.expandByVector(new V3(.01,.01,.01));b.min.y-=.04;s.frame(b,new V3(.85,.1,1),.82);return;}
  if(N.mode==='cord'){const b=new THREE.Box3().setFromPoints(N.cordLine);b.expandByVector(new V3(.06,.02,.04));s.frame(b,new V3(.9,.15,-.6),.9);return;}
  const b=new THREE.Box3();b.union(N.mbox);N.cordLine.forEach(p=>b.expandByPoint(p));if(N.mode==='auto')N.org.forEach(q=>b.expandByPoint(q.c));else b.min.y=Math.min(b.min.y,.05);b.expandByVector(new V3(.08,.02,.04));
  s.frame(b,new V3(.55,.12,1),N.mode==='auto'?1.05:1);}
function nsSay(N){const t={all:'The whole nervous system: the mind and spinal cord (central), and the nerves (peripheral). Drag to turn, pinch or scroll to zoom, tap any nerve.',
  cord:'The spinal cord, coloured by region. Each segment sends out a pair of spinal nerves. Tap a segment.',cranial:'The 12 cranial nerves, numbered I to XII from front to back. Tap one, or pick it in the list.',
  auto:N.auto==='sym'?'Sympathetic: from the thoracic and upper lumbar cord, through the chain of ganglia beside the spine, out to the organs.':'Parasympathetic: from the brainstem (cranial nerves III, VII, IX and X) and the sacral cord, to ganglia near or inside each organ.'}[N.mode];N.s.say(t);}
VIEWS.push({id:'nerves',t:'Nervous system',
 build(el){NS.root=el;el.innerHTML=`<p class="kintro">The whole nervous system of the <b class="nsSex"></b> body: the central part (the mind and spinal cord) and the peripheral nerves. Look at the 31 spinal cord segments and their roots, the 12 cranial nerves, and the two sides of the autonomic system.</p>
   <div class="krow">${seg('nsmode','Show',[['all','Whole system'],['cord','Spinal cord'],['cranial','Cranial nerves'],['auto','Autonomic']],NS.mode)}</div>
   <div class="krow nsAutoRow" hidden>${seg('nsauto','Autonomic side',[['sym','Sympathetic: fight or flight'],['par','Parasympathetic: rest and digest']],NS.auto)}</div>
   <div class="nsHost"></div>
   <div class="krow"><button type="button" class="btn nsLbl" aria-pressed="true">Hide the name labels</button><button type="button" class="btn nsReset">Reset the view</button></div>
   <div class="kcard nsCard" hidden role="region" aria-label="Nerve card" aria-live="polite"></div>
   <div class="nsList"></div>${K.learn()}`;
  const s=stageBox($q(el,'.nsHost'),{bg:0x0c1215,fov:30,minD:.03,maxD:4});NS.s=s;let dc=0;s.ticks.add(dt=>{dc+=dt;if(dc>.15){dc=0;declutter(s,NS.lbls);}});
  s.onTap(e=>{const h=s.pick(e,NS.objs.filter(o=>o.m.visible&&o.m.material.opacity>.3).map(o=>o.m));const o=h?h.obj.userData.pick:null;if(K.tapHook&&o&&K.tapHook({name:o.name||(o.kind==='cn'?'Cranial nerve '+ROMAN[o.cn]:o.kind==='seg'?o.k:o.kind),kind:o.kind,cn:o.cn,k:o.k}))return;NS.sel=null;nsApply(NS);nsSel(NS,o);nsCard(NS,o);if(o)K.snd.play('tap');});
  onSeg(el,'nsmode',v=>{NS.mode=v;$q(el,'.nsAutoRow').hidden=v!=='auto';NS.sel=null;nsCard(NS,null);nsApply(NS);nsFrame(NS);nsSay(NS);nsList(NS);K.snd.play('whoosh');K.mark();});
  onSeg(el,'nsauto',v=>{NS.auto=v;nsApply(NS);nsSay(NS);nsList(NS);K.snd.play('tap');});
  $q(el,'.nsLbl').onclick=e=>{NS.lbl=!NS.lbl;e.currentTarget.textContent=NS.lbl?'Hide the name labels':'Show the name labels';e.currentTarget.setAttribute('aria-pressed',String(NS.lbl));nsApply(NS);};
  $q(el,'.nsReset').onclick=()=>nsFrame(NS);
  el.addEventListener('click',e=>{if(e.target.closest('.nsCard [data-x]')){NS.sel=null;nsApply(NS);nsCard(NS,null);return;}
    const b=e.target.closest('[data-pick]');if(!b)return;const [k,v]=b.dataset.pick.split(':');let o=null;
    if(k==='cn')o=(NS.cn[+v]||[])[0];else if(k==='seg')o=NS.objs.find(q=>q.kind==='seg'&&q.k===v);else if(k==='org')o=(NS.org.find(q=>q.id===v)||{}).o;
    if(!o)return;NS.sel=null;nsApply(NS);nsSel(NS,o);nsCard(NS,o);K.snd.play('tap');
    const bx=new THREE.Box3();(k==='cn'?NS.cn[+v]:[o]).forEach(q=>bx.union(new THREE.Box3().setFromBufferAttribute(q.m.geometry.attributes.position).applyMatrix4(q.m.matrix)));bx.expandByScalar(k==='seg'?.03:.02);NS.s.frame(bx,new V3(.7,.15,1),1.4);});},
 async show(){NS.s.show();$a(NS.root,'.nsSex').forEach(e=>e.textContent=SEX());await nsLoad(NS);nsApply(NS);nsFrame(NS);nsSay(NS);nsList(NS);},
 hide(){nsPulse(NS,null);}});
function nsList(N){const el=$q(N.root,'.nsList');if(!el)return;
  if(N.mode==='cranial')el.innerHTML=`<h4 class="kh">The 12 cranial nerves</h4><div class="kchips">${CN.map((c,i)=>`<button type="button" data-pick="cn:${i}" aria-label="${esc('Show cranial nerve '+ROMAN[i]+', '+c.t)}"><i style="background:${c.c}"></i>${ROMAN[i]} ${esc(c.t)}</button>`).join('')}</div>
    <p class="ksrc">Three are sensory, five are motor and four are both (OpenStax) ${B('out',OUT_OS)}. Ten of the twelve are usually taught as attaching to the brainstem, but the spinal root of XI comes from the upper cervical cord. ${B('unv','The research file lists this as background knowledge that still needs a fetched source.')}</p>`;
  else if(N.mode==='cord')el.innerHTML=`<h4 class="kh">31 segments, 31 pairs of spinal nerves</h4><div class="kchips">${SEGN.map(k=>`<button type="button" data-pick="seg:${k}" aria-label="${esc('Show the '+segLong(k))}"><i style="background:${REG[regOf(k)].c}"></i>${k}</button>`).join('')}</div>
    <p class="ksrc">8 cervical, 12 thoracic, 5 lumbar, 5 sacral and 1 coccygeal (OpenStax) ${B('out',OUT_OS)}. The cord is shorter than the spine, so the lower roots run down inside it as the cauda equina ("horse's tail"). ${B('unv','Standard anatomy; no source for the cord\'s exact end was fetched for this build.')}</p>`;
  else if(N.mode==='auto')el.innerHTML=`<h4 class="kh">${N.auto==='sym'?'Sympathetic: fight or flight':'Parasympathetic: rest and digest'}</h4><div class="kgrid">${ORG.map(O=>`<button type="button" class="kcard" style="text-align:left;cursor:pointer;font:inherit;color:inherit" data-pick="org:${O.id}" aria-label="${esc('Show the '+O.t.toLowerCase())}"><b>${esc(O.t)}</b><br><span style="color:var(--mute)">${esc((N.auto==='sym'?O.sym:O.par)||'No direct effect shown here.')}</span></button>`).join('')}</div>
    <p class="ksrc">The two sides usually reach the same organs and push them opposite ways. ${B('out',OUT_AUTO)}</p>`;
  else el.innerHTML=`<p class="ksrc">Yellow: the spinal cord and the nerves. Most limb and trunk nerves here are drawn along the skeleton, because neither source model includes them. 31 pairs of spinal nerves leave the cord and 12 pairs of cranial nerves leave the mind and brainstem (OpenStax) ${B('out',OUT_OS)}.</p>`;}

/* ================= Neuron close-up: a dive from a patch of cortex into the tissue, to one neuron with its glia, and into
   one synapse. All procedural (built in the app), not scanned. The signal jumps node to node along the myelin. */
const NR={s:null,lv:'neuron',G:{},lbls:[],busy:false,myelin:true,run:null};
const NRT={soma:'neuron',dend:'dendrite',axon:'axon',myelin:'myelin',node:'node of Ranvier',term:'synapse',astro:'astrocyte',oligo:'oligodendrocyte',micro:'microglia',vesicle:'neurotransmitter',cap:null,grey:'grey matter',white:'white matter'};
function rnd(seed){let x=seed||1;return()=>{x=(x*16807)%2147483647;return (x-1)/2147483646;};}
function nrBuild(){const s=NR.s,R=rnd(7),G=NR.G,pk=(m,k)=>{m.userData.pick={k};return m;};
  // cortex patch: a folded grey sheet over white matter
  {const g=new THREE.Group();const geo=new THREE.PlaneGeometry(2,2,90,90);geo.rotateX(-Math.PI/2);const pa=geo.attributes.position;
    for(let i=0;i<pa.count;i++){const x=pa.getX(i),z=pa.getZ(i);pa.setY(i,.18*Math.sin(x*4.2+.6*Math.sin(z*2.5))+.05*Math.sin(z*7));}geo.computeVertexNormals();
    const grey=new THREE.Mesh(geo,kmat('#c98f93',{side:THREE.DoubleSide,roughness:.7}));pk(grey,'grey');const w=geo.clone();w.translate(0,-.16,0);const white=new THREE.Mesh(w,kmat('#efe8dc',{side:THREE.DoubleSide,roughness:.7}));pk(white,'white');
    g.add(grey,white);const box=new THREE.Mesh(new THREE.BoxGeometry(.22,.22,.22),new THREE.MeshBasicMaterial({color:'#ffd166',wireframe:true}));box.position.set(0,.18*Math.sin(.6*Math.sin(0))+.02,0);g.add(box);G.cortex=g;}
  // tissue: many small neurons, their wires and two capillaries
  {const g=new THREE.Group(),n=PHONE?50:90,im=new THREE.InstancedMesh(new THREE.SphereGeometry(.03,10,8),kmat('#e9a6c9'),n),Mx=new THREE.Matrix4(),pts=[];
    for(let i=0;i<n;i++){const p=new V3((R()-.5)*2,(R()-.5)*1.4,(R()-.5)*2);Mx.makeTranslation(p.x,p.y,p.z);im.setMatrixAt(i,Mx);for(let k=0;k<5;k++){const d=new V3(R()-.5,R()-.5,R()-.5).normalize().multiplyScalar(.1+R()*.25);pts.push(p,p.clone().add(d));}}
    im.userData.pick={k:'soma'};const lg=new THREE.BufferGeometry().setFromPoints(pts),lines=new THREE.LineSegments(lg,new THREE.LineBasicMaterial({color:'#d9b3c9',transparent:true,opacity:.55}));
    g.add(im,lines);for(const z of [-.5,.6]){const c=new THREE.Mesh(tubeGeo([[-1.1,-.3,z],[0,-.1,z+.2],[1.1,-.35,z]],.045,.045,10),kmat('#c5484a'));pk(c,'cap');g.add(c);}G.tissue=g;}
  // one neuron with its glia
  {const g=new THREE.Group(),nodes=[],dend=[],term=[];
    const sg=new THREE.IcosahedronGeometry(.13,3),sp=sg.attributes.position,v=new V3();for(let i=0;i<sp.count;i++){v.fromBufferAttribute(sp,i);v.multiplyScalar(1+.12*Math.sin(v.x*20)*Math.cos(v.y*17));sp.setXYZ(i,v.x,v.y,v.z);}sg.computeVertexNormals();
    const soma=new THREE.Mesh(sg,kmat('#e9a6c9',{roughness:.55}));pk(soma,'soma');g.add(soma);
    const grow=(p,dir,len,r,depth)=>{const pts=[p.clone()];let q=p.clone();for(let k=1;k<=4;k++){dir=dir.clone().add(new V3(R()-.5,R()-.5,R()-.5).multiplyScalar(.5)).normalize();q=q.clone().addScaledVector(dir,len/4);pts.push(q);}
      const gg=tubeGeo(pts,r,r*.6,6);dend.push(gg);if(depth<2)for(let b=0;b<2;b++)grow(q,dir.clone().add(new V3(R()-.5,R()-.5,R()-.5)).normalize(),len*.7,r*.6,depth+1);else for(let k=0;k<6;k++){const t=R(),pp=gg.userData.curve.getPointAt(t);dend.push(ballGeo(pp.add(new V3(R()-.5,R()-.5,R()-.5).multiplyScalar(.03)),.009,6,4));}};
    for(let i=0;i<6;i++){const a=i/6*Math.PI*2;grow(new V3(-.05,0,0),new V3(-.6-R()*.4,Math.cos(a),Math.sin(a)).normalize(),.42,.028,0);}
    const dm=new THREE.Mesh(mergeG(dend),kmat('#e3a0c3',{roughness:.6}));pk(dm,'dend');g.add(dm);
    const hill=new THREE.Mesh(new THREE.ConeGeometry(.05,.12,12),kmat('#e9a6c9'));hill.rotation.z=-Math.PI/2;hill.position.set(.17,0,0);pk(hill,'axon');g.add(hill);
    const ax=x=>new V3(x,.04*Math.sin(x*2.2),.03*Math.sin(x*1.3));const axon=new THREE.Mesh(tubeGeo([0,.3,.7,1.1,1.5,1.9,2.1].map(x=>ax(x+.2)),.016,.014,8),kmat('#b98bd6'));pk(axon,'axon');g.add(axon);
    const my=[];for(let x=.42;x<2.05;x+=.185){const a=ax(x),b=ax(x+.16);my.push(tubeGeo([a,a.clone().lerp(b,.5),b],.045,.045,12));nodes.push(ax(x+.1725));}
    const mm=new THREE.Mesh(mergeG(my),kmat('#f3efe6',{roughness:.35}));pk(mm,'myelin');g.add(mm);
    const nodeR=new THREE.InstancedMesh(new THREE.TorusGeometry(.022,.006,6,16),kmat('#ffd166',{emissive:col('#ffd166'),emissiveIntensity:.2}),nodes.length);
    nodes.forEach((p,i)=>{const M=new THREE.Matrix4().makeRotationY(Math.PI/2).setPosition(p);nodeR.setMatrixAt(i,M);});nodeR.userData.pick={k:'node'};g.add(nodeR);
    const end=ax(2.3),tg=[];for(let i=0;i<4;i++){const d=new V3(.6,(i-1.5)*.35,(R()-.5)*.4).normalize(),q=end.clone().addScaledVector(d,.22);tg.push(tubeGeo([end,end.clone().addScaledVector(d,.1).add(new V3(0,.02,0)),q],.012,.008,6),ballGeo(q,.035,12,8));term.push(q);}
    const tm=new THREE.Mesh(mergeG(tg),kmat('#c99be0'));pk(tm,'term');g.add(tm);
    // glia: an astrocyte touching a capillary, an oligodendrocyte wrapping this axon and two others, a microglia
    const cap=new THREE.Mesh(tubeGeo([[-1.2,-.85,-.6],[-.4,-.8,-.3],[.4,-.9,.1],[1.4,-.85,.4]],.06,.06,12),kmat('#c5484a'));pk(cap,'cap');g.add(cap);
    const astro=[ballGeo(new V3(-.25,-.5,.05),.06,12,8)],ac=new V3(-.25,-.5,.05);for(let i=0;i<10;i++){const d=new V3(R()-.5,R()-.5,R()-.5).normalize(),q=i<3?new V3(-.5+i*.25,-.8,-.3+i*.12):ac.clone().addScaledVector(d,.18+R()*.12);astro.push(tubeGeo([ac,ac.clone().lerp(q,.5).add(d.clone().multiplyScalar(.03)),q],.014,.006,5));if(i<3)astro.push(ballGeo(q,.022,8,6));}
    const am=new THREE.Mesh(mergeG(astro),kmat('#7fd8c4'));pk(am,'astro');g.add(am);
    const oc=new V3(1.05,.42,-.05),ol=[ballGeo(oc,.055,12,8)],other=[];for(const [y,z] of [[.75,-.25],[.62,.3]]){const pts=[-.2,.4,1,1.6,2.2].map(x=>new V3(x,y,z));other.push(tubeGeo(pts,.012,.012,6));other.push(tubeGeo([new V3(.95,y,z),new V3(1.03,y,z),new V3(1.11,y,z)],.036,.036,10));ol.push(tubeGeo([oc,oc.clone().lerp(new V3(1.03,y,z),.5).add(new V3(0,.04,0)),new V3(1.03,y,z)],.01,.008,5));}
    const mid=ax(1.15);ol.push(tubeGeo([oc,oc.clone().lerp(mid,.5).add(new V3(.03,0,.03)),mid.clone().add(new V3(0,.04,0))],.01,.008,5));
    const om=new THREE.Mesh(mergeG(ol),kmat('#ffb86b'));pk(om,'oligo');g.add(om);const otm=new THREE.Mesh(mergeG(other),kmat('#d8c6e8',{transparent:true,opacity:.75}));pk(otm,'axon');g.add(otm);
    const mc0=new V3(.45,-.55,-.4),mi=[ballGeo(mc0,.04,10,6)];for(let i=0;i<9;i++){const d=new V3(R()-.5,R()-.5,R()-.5).normalize();const a=mc0.clone().addScaledVector(d,.09),b=a.clone().addScaledVector(d.add(new V3(R()-.5,R()-.5,R()-.5).multiplyScalar(.8)).normalize(),.06);mi.push(tubeGeo([mc0,a,b],.008,.003,4));}
    const mim=new THREE.Mesh(mergeG(mi),kmat('#a3a8ff'));pk(mim,'micro');g.add(mim);
    const pulse=new THREE.Mesh(new THREE.SphereGeometry(.05,16,12),new THREE.MeshBasicMaterial({color:'#fff3b0',transparent:true,opacity:.95,depthTest:false}));pulse.renderOrder=50;pulse.visible=false;g.add(pulse);
    G.neuron=g;NR.nodes=nodes;NR.nodeR=nodeR;NR.pulse=pulse;NR.ax=ax;NR.term=term;NR.soma=soma;NR.dm=dm;NR.tm=tm;}
  // one synapse, large: the bouton with its vesicles, the cleft, and the receiving membrane with receptors
  {const g=new THREE.Group(),bout=new THREE.Mesh(new THREE.SphereGeometry(.6,32,20,0,Math.PI*2,0,Math.PI/2),kmat('#c99be0',{side:THREE.DoubleSide,transparent:true,opacity:.55,depthWrite:false}));bout.position.y=0;pk(bout,'term');g.add(bout);
    const ves=[];for(let i=0;i<34;i++){const a=R()*Math.PI*2,r=R()*.45,y=.42-R()*.32;const m=new THREE.Mesh(new THREE.SphereGeometry(.045,12,8),kmat('#ffd166',{emissive:col('#ffd166'),emissiveIntensity:.2}));m.position.set(Math.cos(a)*r,y,Math.sin(a)*r);m.userData.home=m.position.clone();pk(m,'vesicle');g.add(m);ves.push(m);}
    const post=new THREE.Mesh(new THREE.CylinderGeometry(.75,.75,.08,40),kmat('#e9a6c9'));post.position.y=-.2;pk(post,'dend');g.add(post);
    const rec=new THREE.InstancedMesh(new THREE.CylinderGeometry(.025,.025,.08,8),kmat('#5ec2ff',{emissive:col('#5ec2ff'),emissiveIntensity:.1}),24);for(let i=0;i<24;i++){const a=i/24*Math.PI*2*3.7,r=.12+(i%6)*.07;rec.setMatrixAt(i,new THREE.Matrix4().makeTranslation(Math.cos(a)*r,-.13,Math.sin(a)*r));}rec.userData.pick={k:'term'};g.add(rec);
    const NT=PHONE?60:110,nt=new THREE.InstancedMesh(new THREE.SphereGeometry(.014,6,4),new THREE.MeshBasicMaterial({color:'#fff3b0'}),NT);nt.count=0;g.add(nt);G.syn=g;NR.ves=ves;NR.rec=rec;NR.nt=nt;}
  for(const k in G){G[k].visible=false;s.scene.add(G[k]);}
  // labels for each level
  const L=(lv,t,p,c)=>{const l=K.label(t,{size:lv==='syn'?.075:.085,color:'#f2f5f3',border:c,fs:30});l.position.copy(p);l.userData={lv,want:false,pri:1};s.scene.add(l);NR.lbls.push(l);};
  L('cortex','Grey matter: the cortex, packed with nerve cell bodies',new V3(.2,.45,.3),'#c98f93');L('cortex','White matter: the wiring, wrapped in myelin',new V3(-.4,-.25,.6),'#efe8dc');L('cortex','Zooming into this block',new V3(0,.34,0),'#ffd166');
  L('tissue','Nerve cell bodies',new V3(.3,.75,.2),'#e9a6c9');L('tissue','Capillary',new V3(-.6,-.45,.85),'#c5484a');
  L('neuron','Cell body',new V3(0,.24,.05),'#e9a6c9');L('neuron','Dendrites',new V3(-.75,.45,0),'#e3a0c3');L('neuron','Myelin',new V3(.65,.18,0),'#f3efe6');L('neuron','Node of Ranvier',new V3(.85,-.14,.08),'#ffd166');
  L('neuron','Axon terminals',new V3(2.7,.3,0),'#c99be0');L('neuron','Astrocyte',new V3(-.25,-.33,.1),'#7fd8c4');L('neuron','Oligodendrocyte',new V3(1.1,.58,0),'#ffb86b');L('neuron','Microglia',new V3(.48,-.4,-.4),'#a3a8ff');L('neuron','Capillary',new V3(-.9,-.95,-.5),'#c5484a');
  L('syn','Vesicles of neurotransmitter',new V3(.55,.55,0),'#ffd166');L('syn','The cleft',new V3(.85,.0,0),'#9fb0bb');L('syn','Receptors',new V3(.7,-.3,.3),'#5ec2ff');}
const NRLV=['cortex','tissue','neuron','syn'],NRCAM={cortex:[[1.6,1.4,2.2],[0,0,0]],tissue:[[1.4,.9,1.8],[0,0,0]],neuron:[[1.1,.9,2.6],[1,0,0]],syn:[[1.7,1.0,2.1],[0,.1,0]]};
const NRSAY={cortex:'A patch of cortex: the grey matter on top, the white matter of wiring below. Pick the next level to dive in.',tissue:'Inside the grey matter: nerve cell bodies, a tangle of fibres and the capillaries that feed them.',
  neuron:'One neuron with its helpers. Tap any part, or send a signal.',syn:'One synapse, very enlarged. Send a signal to watch the vesicles release their neurotransmitter across the cleft.'};
function nrShow(lv,instant){const s=NR.s,old=NR.lv;const swap=()=>{for(const k of NRLV)NR.G[k].visible=k===lv;NR.lbls.forEach(l=>l.userData.want=l.userData.lv===lv);const [p,t]=NRCAM[lv];
    const back=NRLV.indexOf(lv)>NRLV.indexOf(old)?1.8:.55;s.cam.position.set(p[0]*back,p[1]*back,p[2]*back);if(s.ctl)s.ctl.target.set(...t);s.cam.lookAt(...t);s.fly(new V3(...p),new V3(...t),instant?.01:.9);NR.lv=lv;s.say(NRSAY[lv]);nrStop();};
  if(instant||old===lv){NR.lv=old;swap();return;}const tg=s.ctl?s.ctl.target.clone():new V3(),dir=s.cam.position.clone().sub(tg);
  if(NRLV.indexOf(lv)>NRLV.indexOf(old)){s.fly(tg.clone().addScaledVector(dir,.25),tg,.45);setTimeout(swap,450);}else{s.fly(tg.clone().addScaledVector(dir,2.2),tg,.45);setTimeout(swap,450);}K.snd.play('whoosh');}
function nrStop(){if(NR.run){NR.s.untick(NR.run);NR.run=null;}NR.pulse&&(NR.pulse.visible=false);if(NR.nt)NR.nt.count=0;(NR.ves||[]).forEach(m=>{m.position.copy(m.userData.home);m.scale.setScalar(1);});
  if(NR.rec)NR.rec.material.emissiveIntensity=.1;if(NR.nodeR)NR.nodeR.material.emissiveIntensity=.2;[NR.soma,NR.dm,NR.tm].forEach(m=>m&&m.material.emissive.setRGB(0,0,0));}
// the signal: dendrites → cell body → axon hillock → node to node (saltatory) → terminals. Without myelin it creeps along.
function nrSignal(){nrStop();const s=NR.s;if(NR.lv==='syn')return nrRelease();if(NR.lv!=='neuron'){nrShow('neuron',true);segSet(NR.root,'nrlv','neuron');}
  const P=NR.pulse,nodes=NR.nodes,ax=NR.ax;let t=0,phase=0,i=0,acc=0;P.visible=true;P.position.set(-.6,.2,0);const my=NR.myelin;
  NR.run=s.tick(dt=>{t+=dt;if(phase===0){NR.dm.material.emissive.set('#5a3a50');P.position.lerpVectors(new V3(-.6,.2,0),new V3(0,0,0),Math.min(1,t/.6));if(t>.6){phase=1;t=0;NR.soma.material.emissive.set('#6a4a20');K.snd.play('pop');s.say('The cell body adds up the incoming signals. Enough of them, and the axon hillock fires.');}}
    else if(phase===1){if(t>.5){phase=2;t=0;s.say(my?'Saltatory conduction: the signal jumps from node to node, renewed at each bare gap in the myelin.':'Without myelin the signal must renew itself all along the membrane, so it creeps.');}}
    else if(phase===2){if(my){acc+=dt;if(acc>.16){acc=0;if(i<nodes.length){P.position.copy(nodes[i]);i++;K.snd.tone(700+i*40,.05,{vol:.05,type:'triangle'});NR.nodeR.material.emissiveIntensity=.2+.6*(i%2);}else{phase=3;t=0;}}}
      else{const x=.2+Math.min(1,t/6)*2.1;P.position.copy(ax(x));if(t>6){phase=3;t=0;}}}
    else if(phase===3){NR.tm.material.emissive.set('#5a3a70');P.position.lerp(NR.term[1],.2);if(t>.6){P.visible=false;s.say('The signal reached the axon terminals. At each synapse it is passed on by chemical messengers. Pick "One synapse" to watch it.');K.snd.play('good');s.untick(NR.run);NR.run=null;}}});}
function nrRelease(){const s=NR.s;let t=0;const ves=NR.ves.slice(0,12),nt=NR.nt,Mx=new THREE.Matrix4(),ps=[];s.say('A signal arrives: vesicles move to the membrane, fuse with it and empty their neurotransmitter into the cleft.');
  NR.run=s.tick(dt=>{t+=dt;ves.forEach((m,i)=>{const k=clamp((t-i*.06)/.7,0,1);m.position.lerpVectors(m.userData.home,new V3(m.userData.home.x*.6,.02,m.userData.home.z*.6),ease(k));if(k>=1){m.scale.setScalar(Math.max(.01,1-(t-i*.06-.7)*3));if(!m.userData.out){m.userData.out=1;for(let j=0;j<8;j++)ps.push({p:m.position.clone(),v:new V3((Math.random()-.5)*.25,-.35-Math.random()*.2,(Math.random()-.5)*.25)});K.snd.play('pop');}}});
    ps.forEach(q=>{q.p.addScaledVector(q.v,dt);if(q.p.y<-.12){q.p.y=-.12;q.v.set(0,0,0);}});nt.count=Math.min(ps.length,nt.instanceMatrix.count);for(let i=0;i<nt.count;i++){Mx.makeTranslation(ps[i].p.x,ps[i].p.y,ps[i].p.z);nt.setMatrixAt(i,Mx);}nt.instanceMatrix.needsUpdate=true;
    if(t>1.6){NR.rec.material.emissiveIntensity=.9;if(!NR.said){NR.said=1;s.say('The messengers lock onto receptors on the next cell, which opens its channels: the signal crosses to the next neuron.');K.snd.play('good');}}
    if(t>5){ves.forEach(m=>m.userData.out=0);NR.said=0;nrStop();}});}
VIEWS.push({id:'neuron',t:'Neuron close-up',
 build(el){NR.root=el;el.innerHTML=`<p class="kintro">Dive from a patch of cortex into the tissue, to one neuron with its helper cells (glia), and into one synapse. These models are built by the app to show the parts clearly; real neurons are far smaller and more tangled.</p>
   <div class="krow">${seg('nrlv','Zoom',[['cortex','Cortex patch'],['tissue','Tissue'],['neuron','One neuron'],['syn','One synapse']],NR.lv)}</div>
   <div class="nrHost"></div>
   <div class="krow"><button type="button" class="btn nrGo">Send a signal</button>${seg('nrmy','Axon',[['on','With myelin'],['off','Without myelin']],'on')}</div>
   <div class="kcard nrCard" hidden role="region" aria-label="Part card" aria-live="polite"></div>
   <div class="kstat"><div><b>~86 billion</b><span>neurons in the adult mind ${B('differ','About 86 billion (Azevedo 2009, four adult male brains, about ±10%); a 2024 analysis argues 61–99 billion; replies defend about 86 billion.')}</span></div>
     <div><b>about 1 : 1</b><span>non-neuron cells to neurons; the old "10 glia per neuron" is not supported</span></div>
     <div><b>72–120 m/s</b><span>the fastest myelinated fibres ${B('out',OUT_SPEED)}</span></div><div><b>0.4–2.8 m/s</b><span>unmyelinated C fibres ${B('out',OUT_SPEED)}</span></div></div>
   <p class="ksrc">Myelin lets a signal travel about 10 times faster than along a bare fibre of the same width (StatPearls) ${B('out',OUT_SPEED)}.</p>${K.learn()}`;
  const s=stageBox($q(el,'.nrHost'),{bg:0x0b1013,fov:35,minD:.3,maxD:9});NR.s=s;nrBuild();let dc=0;s.ticks.add(dt=>{dc+=dt;if(dc>.15){dc=0;declutter(s,NR.lbls);}});
  s.onTap(e=>{const vis=NR.G[NR.lv];const h=s.pick(e,[vis]);const k=h&&h.obj.userData.pick&&h.obj.userData.pick.k;nrCard(k);if(k)K.snd.play('tap');});
  onSeg(el,'nrlv',v=>{nrShow(v);K.mark();});onSeg(el,'nrmy',v=>{NR.myelin=v==='on';nrSignal();});
  $q(el,'.nrGo').onclick=()=>nrSignal();el.addEventListener('click',e=>{if(e.target.closest('.nrCard [data-x]'))nrCard(null);});},
 async show(){NR.s.show();nrShow(NR.lv,true);segSet(NR.root,'nrlv',NR.lv);},hide(){nrStop();}});
function nrCard(k){const card=$q(NR.root,'.nrCard');if(!k){card.hidden=true;return;}const key=NRT[k];
  const t=key?(K.terms.get('t-mind')||[]).find(x=>x.k===key)||(K.terms.get('t-grow')||[]).find(x=>x.k===key):null;
  const title=k==='cap'?'Capillary':t?cap1(t.k):k;const d=k==='cap'?'The smallest blood vessel. Astrocytes wrap their end-feet around capillaries and help control blood flow to busy areas.':t?t.d:'';
  card.innerHTML=`<div class="kph"><span class="ktag">Neuron close-up</span><button type="button" class="kx" data-x aria-label="Close the part card">×</button></div><h4>${esc(title)}</h4>${t&&t.p?`<p class="ksrc">Say it: ${esc(t.p)}</p>`:''}<p>${esc(d)}</p>${t&&t.b?B(t.b,t.bt):''}`;card.hidden=false;}

/* ================= Ride the signal: a camera rides one signal along this body's own nerves, naming each stop.
   Ride 1, touch something hot: fingertip → median nerve → dorsal root → spinal cord, then the reflex branch out to the
   arm muscles and the feeling branch up to the cortex. Ride 2, decide to move: motor cortex → brainstem → down the cord
   → L4 → femoral nerve → the thigh. Speeds from StatPearls, marked as from outside the research file. */
const RD={s:null,objs:[],skel:[],lbls:[],org:[],cn:[],mode:'all',auto:'sym',lbl:false,sex:null,busy:false,ride:null,which:'hot',autoStop:true};
function rdPaths(){const P=C.PATHS[SEX()]||{},up=(P.nerveUp||[]).map(a=>({v:new V3(a[0],a[1],a[2]),n:a[3]})),dn=(P.nerveDown||[]).map(a=>({v:new V3(a[0],a[1],a[2]),n:a[3]}));
  const L=RD.land;if(!up.length||!L)return null;const ci=up.findIndex(p=>/spinal cord/i.test(p.n||''));
  // ride 1
  const hand=up.slice(0,ci+1).map(p=>({...p}));hand[0].n='Fingertip: heat receptors fire';hand[hand.length-2].n='Up the arm to the spine';hand[hand.length-1].n='Dorsal root: into the spinal cord';
  const cord=hand[hand.length-1].v,di=dn.findIndex(p=>/spinal cord/i.test(p.n||'')),mi=dn.findIndex(p=>/motor nerve/i.test(p.n||''));
  const reflex=[{v:cord.clone(),n:''},{v:cord.clone().add(new V3(-.004,-.003,.004)),n:'Interneuron: a short link inside the cord'},{v:cord.clone().add(new V3(-.007,-.004,.008)),n:'Motor neuron fires'}]
    .concat(dn.slice(di+1,mi+2).map((p,i,a)=>({v:p.v,n:i===a.length-1?'Biceps: the arm pulls back':p.n?'Out along the motor nerve':''})));
  const feel=up.slice(ci).map(p=>({...p}));feel[0].n='';feel.forEach(p=>{if(/brainstem/i.test(p.n||''))p.n='Brainstem: the pathway crosses to the other side';if(/thalamus/i.test(p.n||''))p.n='Thalamus: the relay';if(/sensory cortex/i.test(p.n||''))p.n='Somatosensory cortex: you feel the heat';});
  // ride 2 (the right leg, run from the left motor cortex)
  const m0=dn[0]?dn[0].v.clone():L.mc.clone();const top=new V3(.012,Math.max(m0.y,RD.mbox.max.y-.012),m0.z);
  const cl=RD.cordLine,l4=RD.segPos.get('L4')||cl[cl.length-1];const down=cl.filter(p=>p.y>l4.y+.002&&p.y<L.md.y-.01).map(v=>({v,n:''}));
  const fem=RD.parts&&RD.parts.find(p=>/^right femoral nerve \(drawn\)/i.test(p.name));let leg=[];
  if(fem){const g=fem.mesh.geometry;if(!g.boundingBox)g.computeBoundingBox();const y0=g.boundingBox.max.y,y1=g.boundingBox.min.y,tr=midLine(fem,10,y0,y0-(y0-y1)*.5),lo=midLine(fem,4,y0-(y0-y1)*.55,y1);
    leg=[{v:l4.clone().add(new V3(-.004,-.03,0)),n:'Down the cauda equina'}].concat(tr.map((v,i)=>({v,n:i===1?'Femoral nerve':''})),[{v:lo[1]||lo[0],n:'Quadriceps: the thigh muscle contracts'}]);}
  const move=[{v:top,n:'Motor cortex: the leg area, near the top'},{v:new V3(.014,L.mc.y-.01,L.mc.z),n:'Internal capsule: the fibres funnel down'},{v:L.mb.clone(),n:'Midbrain'},{v:L.md.clone(),n:'Lower brainstem: most fibres cross to the other side'}]
    .concat(down,[{v:l4.clone(),n:'L4 segment of the spinal cord'}],leg);
  return {hot:[{legs:[{pts:hand,speed:15,fib:'A-delta fibres carry the first, sharp pain: about 15 m/s (4–36 m/s)'},{pts:reflex,speed:96,fib:'Large motor fibres (A-alpha): 72–120 m/s'}],tag:'reflex'},{legs:[{pts:feel,speed:15,fib:'Up the cord to the thalamus and cortex: shown at the same speed as the nerve, for comparison'}],tag:'feel'}],
    move:[{legs:[{pts:move,speed:96,fib:'Large motor fibres (A-alpha): 72–120 m/s; speeds inside the mind and cord vary'}],tag:'move'}]};}
function rdLen(pts){let L=0;for(let i=1;i<pts.length;i++)L+=pts[i].v.distanceTo(pts[i-1].v);return L;}
function rdStart(which){rdStop();const s=RD.s,R=rdPaths();if(!R){s.say('This body has no nerve path for the ride yet.');return;}RD.which=which;const parts=R[which];
  // flatten: each part is ridden in order; the camera returns to the cord for the feeling branch
  const legs=[];parts.forEach(pp=>pp.legs.forEach(l=>legs.push(Object.assign({tag:pp.tag},l))));
  const g=new THREE.Group(),trail=kmat('#ffd166',{emissive:col('#ffd166'),emissiveIntensity:.6});
  legs.forEach(l=>{l.curve=new THREE.CatmullRomCurve3(l.pts.map(p=>p.v),false,'centripetal');l.len=l.curve.getLength();l.real=l.len/l.speed;const geo=tubeGeo(l.pts.map(p=>p.v),.0016,.0016,6);g.add(new THREE.Mesh(geo,trail.clone()));
    l.stops=l.pts.map((p,i)=>({n:p.n,u:i/(l.pts.length-1)})).filter(q=>q.n);});
  const bead=new THREE.Mesh(new THREE.SphereGeometry(.0035,16,12),new THREE.MeshBasicMaterial({color:'#fff3b0',depthTest:false}));bead.renderOrder=60;g.add(bead);s.scene.add(g);
  const RIDE_S=PHONE?9:11,total=legs.reduce((a,l)=>a+l.len,0);let li=0,u=0,paused=false,stopAt=-1;const P=new V3(),T=new V3();
  const ui=$q(RD.root,'.rdNow'),spd=$q(RD.root,'.rdSpeed'),setUI=()=>{const l=legs[li];if(!l)return;const slow=Math.round((RIDE_S*l.len/total)/l.real);
    spd.innerHTML=`<b>${esc(l.fib)}</b> ${B('out',OUT_SPEED)}<br>This stretch: ${(l.len*100).toFixed(0)} cm, about ${Math.max(1,Math.round(l.real*1000))} ms in real life. The ride is slowed down about ${slow.toLocaleString()} times.`;};
  setUI();const f0=legs[0].stops[0];if(f0){ui.textContent=f0.n;s.say(f0.n);}RD.ride={g,legs,tick:null,pause:v=>{paused=v;},next:()=>{paused=false;},get paused(){return paused;}};
  const times=[];let acc=0;legs.forEach(l=>{acc+=l.real;times.push(acc);});
  const tick=dt=>{const l=legs[li];if(!l)return;if(!paused){const du=dt/(RIDE_S*l.len/total);const nu=Math.min(1,u+du);
      const hit=l.stops.find(q=>q.u>u+1e-6&&q.u<=nu+1e-6);u=nu;if(hit){ui.textContent=hit.n;s.say(hit.n);K.snd.play('tap');if(RD.autoStop){paused=true;$q(RD.root,'.rdPause').textContent='Carry on';}}
      if(u>=1){if(l.tag==='reflex'&&legs[li+1]&&legs[li+1].tag==='feel'){const tr=legs[0].real+legs[1].real,tf=legs[0].real+legs[2].real;s.say(`The arm is already moving after about ${Math.round(tr*1000)} ms. Now follow the feeling branch up: it reaches the cortex at about ${Math.round(tf*1000)} ms, so the hand moves before you feel the heat.`);K.snd.play('good');paused=RD.autoStop;if(paused)$q(RD.root,'.rdPause').textContent='Carry on';}
        li++;u=0;if(!legs[li]){K.snd.play('great');ui.textContent='Ride complete';rdRideEnd(which,legs,times);return;}setUI();}}
    l.curve.getPointAt(Math.min(.999,u),P);bead.position.copy(P);l.curve.getPointAt(Math.max(0,u-.02),T);
    const back=P.clone().sub(T);if(back.lengthSq()<1e-10)back.set(0,0,1);back.normalize();const side=new V3(0,1,0).cross(back).normalize();
    const want=P.clone().addScaledVector(back,-.09).addScaledVector(side,.05).add(new V3(0,.03,0)).add(new V3(0,0,.06));s.cam.position.lerp(want,Math.min(1,dt*2.5));if(s.ctl){s.ctl.target.lerp(P,Math.min(1,dt*4));}};
  RD.ride.tick=s.tick(tick);if(s.ctl)s.ctl.enabled=false;$q(RD.root,'.rdPause').textContent='Pause';$q(RD.root,'.rdRun').hidden=false;K.snd.play('whoosh');K.mark();}
function rdRideEnd(which,legs,times){const s=RD.s;if(s.ctl)s.ctl.enabled=true;const el=$q(RD.root,'.rdNow');
  el.textContent=which==='hot'?`Done. The reflex reached the arm at about ${Math.round((legs[0].real+legs[1].real)*1000)} ms; the feeling reached the cortex at about ${Math.round((legs[0].real+legs[2].real)*1000)} ms (estimates from the lengths of this body's paths and the fibre speeds).`:
    `Done. From the motor cortex to the thigh muscle: about ${Math.round(times[times.length-1]*1000)} ms (an estimate from the path length and the fibre speed).`;}
function rdStop(){const s=RD.s;if(RD.ride){s.untick(RD.ride.tick);s.scene.remove(RD.ride.g);RD.ride.g.traverse(m=>{if(m.geometry)m.geometry.dispose();if(m.material)m.material.dispose();});RD.ride=null;}if(s&&s.ctl)s.ctl.enabled=true;
  const r=RD.root&&$q(RD.root,'.rdRun');if(r)r.hidden=true;}
VIEWS.push({id:'ride',t:'Ride the signal',
 build(el){RD.root=el;el.innerHTML=`<p class="kintro">Ride along with one signal through the nerves of the <b class="rdSex"></b> body. The ride is slowed down a great deal; the real speed and the real time are shown as you go.</p>
   <div class="krow"><button type="button" class="btn rdGo" data-r="hot">Start ride 1: touch something hot</button><button type="button" class="btn rdGo" data-r="move">Start ride 2: decide to move</button></div>
   <div class="rdHost"></div>
   <div class="krow rdRun" hidden><button type="button" class="btn rdPause">Pause</button><button type="button" class="btn rdNext">Next stop</button><button type="button" class="btn rdEnd">End the ride</button>
     <label class="krow" style="gap:6px;min-height:44px"><input type="checkbox" class="rdAuto" ${RD.autoStop?'checked':''} style="width:22px;height:22px"> Stop at each stop</label></div>
   <p class="kcard rdNow" aria-live="polite">Pick a ride.</p><p class="ksrc rdSpeed"></p>
   <p class="ksrc">Why the hand moves first: in a reflex the loop closes inside the spinal cord, so the muscle gets its command before the signal has climbed to the cortex. ${B('out',OUT_SPEED)}</p>${K.learn()}`;
  const s=stageBox($q(el,'.rdHost'),{bg:0x0c1215,fov:40,minD:.02,maxD:4});RD.s=s;
  el.addEventListener('click',e=>{const g=e.target.closest('.rdGo');if(g){rdStart(g.dataset.r);return;}
    if(e.target.closest('.rdPause')&&RD.ride){const p=!RD.ride.paused;RD.ride.pause(p);e.target.closest('.rdPause').textContent=p?'Carry on':'Pause';}
    if(e.target.closest('.rdNext')&&RD.ride){RD.ride.next();$q(el,'.rdPause').textContent='Pause';}
    if(e.target.closest('.rdEnd')){rdStop();$q(el,'.rdNow').textContent='Pick a ride.';nsFrame(RD);}});
  $q(el,'.rdAuto').addEventListener('change',e=>{RD.autoStop=e.target.checked;});},
 async show(){RD.s.show();$a(RD.root,'.rdSex').forEach(e=>e.textContent=SEX());const sx=RD.sex;await nsLoad(RD);
   if(sx!==RD.sex||!RD.parts)RD.parts=await C.ensure('nerv',SEX()).catch(()=>[]);RD.mode='all';RD.lbl=false;nsApply(RD);if(!RD.ride)nsFrame(RD);RD.s.say('Pick a ride.');},
 hide(){rdStop();}});

/* ================= Growing mind: one age slider from about day 16 after fertilization to age 90. Every stop has its own
   small animated scene (built by the app, simplified) or a chart. All numbers from the research file, with both clocks
   before birth. */
const VES=[['tel','Telencephalon','#4f8fe8','the cerebral hemispheres'],['di','Diencephalon','#b38cf0','the thalamus, hypothalamus and retina'],['mes','Mesencephalon','#5fc98a','the midbrain'],['met','Metencephalon','#e8c14f','the pons and cerebellum'],['myel','Myelencephalon','#e86f8a','the medulla']];
const VESC=Object.fromEntries(VES.map(v=>[v[0],v[2]]));
// for The mind in 3D "Where it came from": only the derivatives the research file names
const ORIGIN={frontal:'tel',parietal:'tel',temporal:'tel',occipital:'tel',insula:'tel',limbic:'tel',olfactory:'tel',white:'tel',cc:'tel',tracts:'tel',fornix:'tel',septum:'tel',hippocampus:'tel',amygdala:'tel',basal:'tel',thalamus:'di',hypothalamus:'di',midbrain:'mes',pons:'met',cerebellum:'met',medulla:'myel'};
const GWS={src:{
 early:'Research file: DSJUOG 2008; UNSW Embryology; StatPearls NBK557414; Stiles & Jernigan 2010; De Robertis review; StatPearls Neural Crest.',
 fetal:'Research file: Neuron 2019; Hansen et al., Nature 2010; NCBI NBK234146 and NBK11144; Kostović 2010 and 2021; Stiles & Jernigan (citing Chi 1977); PMC9139849.',
 sense:'Research file: Einspieler 2021; Kostović 2021; Hepper & Shahidullah 1994; PMC7808399; Lagercrantz 2025.',
 child:'Research file: NCBI NBK525261; Bethlehem et al., Nature 2022; Comms Biology 2026; PMC3055433; Petanjek, PNAS 2011; NCBI NBK225562; PMC5987539; PMC3953347; PMC7236655.',
 teen:'Research file: ABCD study 2026 (PMC13722561); J Neurosci 2025; HBM 2025; Bethlehem 2022; Nature 2026; Mousley et al., Nat Commun 2025.'}};
const ELL=[.62,.52,.85];
function ell(d,s=1){const v=VV(d).normalize(),k=1/Math.sqrt((v.x/ELL[0])**2+(v.y/ELL[1])**2+(v.z/ELL[2])**2);return v.multiplyScalar(k*s);}
function mindGeo(seg=64){const g=new THREE.SphereGeometry(1,seg,Math.round(seg*.75));g.scale(...ELL);return g;}
const sstep=(a,b,x)=>{const t=clamp((x-a)/(b-a),0,1);return t*t*(3-2*t);};
// interpolate a list of [x,y] points (straight lines between the measured points)
const lin=(P,x)=>{if(x<=P[0][0])return P[0][1];for(let i=1;i<P.length;i++)if(x<=P[i][0])return P[i-1][1]+(P[i][1]-P[i-1][1])*(x-P[i-1][0])/(P[i][0]-P[i-1][0]);return P[P.length-1][1];};
const ageTxt=y=>y<1?Math.round(y*12)+' months':y<2?'1 year '+Math.round((y-1)*12)+' months':(y<10?y.toFixed(1):Math.round(y))+' years';

const GW={s:null,i:0,sc:{},cur:null,run:null,t:0,opt:{fold:'hist',tone:'500'}};
/* ---- the scenes. Each returns {g, lbls, cam:[pos,target], tick(dt,t), loop} */
const SC={};
function lblAt(sc,t,p,c,size=.075){const l=K.label(t,{size,color:'#f2f5f3',border:c,fs:30});l.position.copy(VV(p));l.userData={want:false,pri:1};sc.g.add(l);sc.lbls.push(l);return l;}
SC.induct=()=>{const sc={g:new THREE.Group(),lbls:[],cam:[[1.6,2,2.2],[0,0,0]],loop:8};
  const geo=new THREE.CircleGeometry(1,80);geo.rotateX(-Math.PI/2);geo.scale(.8,1,1.1);const n=geo.attributes.position.count,cols=new Float32Array(n*3);geo.setAttribute('color',new THREE.BufferAttribute(cols,3));
  sc.g.add(new THREE.Mesh(geo,new THREE.MeshStandardMaterial({vertexColors:true,roughness:.7,side:THREE.DoubleSide})));
  const inK=(x,z,k)=>z>-.75&&z<.85&&Math.abs(x)<(.08+.22*clamp((z+.3),0,1))*k;
  const NF=PHONE?260:480,fp=new Float32Array(NF*3),R=rnd(3);for(let i=0;i<NF;i++){fp[i*3]=(R()-.5)*1.5;fp[i*3+1]=.04+R()*.3;fp[i*3+2]=(R()-.5)*2;}const f0=fp.slice();
  const fg=new THREE.BufferGeometry();fg.setAttribute('position',new THREE.BufferAttribute(fp,3));sc.g.add(new THREE.Points(fg,new THREE.PointsMaterial({color:'#5aa9ff',size:.045,transparent:true,opacity:.55,depthWrite:false})));
  const node=new THREE.Mesh(new THREE.SphereGeometry(.05,16,12),kmat('#ffd166',{emissive:col('#ffd166'),emissiveIntensity:.8}));node.position.set(0,.04,-.75);sc.g.add(node);
  const NS2=40,sp=new Float32Array(NS2*3),sg=new THREE.BufferGeometry();sg.setAttribute('position',new THREE.BufferAttribute(sp,3));sc.g.add(new THREE.Points(sg,new THREE.PointsMaterial({color:'#ffd166',size:.035})));
  const ect=col('#6fa8d6'),pl=col('#f2a7c3'),pa=geo.attributes.position;
  sc.tick=(dt,t)=>{const k=sstep(.5,5,t);for(let i=0;i<n;i++){const c=inK(pa.getX(i),pa.getZ(i),k)?pl:ect;cols[i*3]=c.r;cols[i*3+1]=c.g;cols[i*3+2]=c.b;}geo.attributes.color.needsUpdate=true;
    if(t<.05)fp.set(f0);for(let i=0;i<NF;i++){const x=fp[i*3],z=fp[i*3+2];if(inK(x,z,k*1.15))fp[i*3]+=Math.sign(x||1)*dt*.5;}fg.attributes.position.needsUpdate=true;
    for(let i=0;i<NS2;i++){const u=((t*.25+i/NS2)%1);sp[i*3]=Math.sin(i*7.1)*.12*u;sp[i*3+1]=.05;sp[i*3+2]=-.75+u*1.5*k;}sg.attributes.position.needsUpdate=true;};
  lblAt(sc,'BMP signals (the blue fog)',[.55,.45,.5],'#5aa9ff');lblAt(sc,'The node: sends out noggin, chordin and follistatin',[0,.2,-.95],'#ffd166');lblAt(sc,'Neural plate, protected from BMP',[0,.12,.55],'#f2a7c3');return sc;};
SC.plate=()=>{const sc={g:new THREE.Group(),lbls:[],cam:[[1.5,1.1,1.5],[0,0,0]],loop:6};const geo=new THREE.PlaneGeometry(1.6,2.2,64,88);geo.rotateX(-Math.PI/2);const pa=geo.attributes.position,o=pa.array.slice(),n=pa.count;
  const cols=new Float32Array(n*3),ect=col('#6fa8d6'),pl=col('#f2a7c3');for(let i=0;i<n;i++){const c=Math.abs(o[i*3])<.36?pl:ect;cols.set([c.r,c.g,c.b],i*3);}geo.setAttribute('color',new THREE.BufferAttribute(cols,3));
  sc.g.add(new THREE.Mesh(geo,new THREE.MeshStandardMaterial({vertexColors:true,roughness:.6,side:THREE.DoubleSide})));
  sc.tick=(dt,t)=>{const k=sstep(.3,3.5,t);for(let i=0;i<n;i++){const x=o[i*3],z=o[i*3+2],d=Math.abs(x),taper=sstep(1.1,.8,Math.abs(z));pa.setY(i,(Math.exp(-(((d-.3)/.09)**2))*.28-Math.exp(-((x/.08)**2))*.07)*k*taper);}pa.needsUpdate=true;geo.computeVertexNormals();};
  lblAt(sc,'Neural folds',[.45,.4,.3],'#f2a7c3');lblAt(sc,'Neural groove',[0,.2,-.7],'#f2a7c3');lblAt(sc,'Ectoderm (future skin)',[-.75,.1,.8],'#6fa8d6');return sc;};
// a neural tube whose closure c(z) runs from 0 (open groove) to 1 (closed tube)
function tubeScene(cfn,extra){const sc={g:new THREE.Group(),lbls:[],cam:[[1.4,.9,1.2],[0,.15,0]],loop:8};const NZ=90,NT=40,r=.17,geo=new THREE.BufferGeometry(),P=new Float32Array(NZ*NT*3),I=[];
  for(let i=0;i<NZ-1;i++)for(let j=0;j<NT-1;j++){const a=i*NT+j,b=a+NT;I.push(a,b,a+1,b,b+1,a+1);}geo.setAttribute('position',new THREE.BufferAttribute(P,3));geo.setIndex(I);
  sc.g.add(new THREE.Mesh(geo,kmat('#f2a7c3',{side:THREE.DoubleSide,roughness:.55})));
  sc.build=t=>{for(let i=0;i<NZ;i++){const z=-1.1+2.2*i/(NZ-1),c=cfn(z,t),th=(.42+.575*c)*Math.PI;for(let j=0;j<NT;j++){const a=-th+2*th*j/(NT-1),k=(i*NT+j)*3;P[k]=r*Math.sin(a);P[k+1]=r-r*Math.cos(a);P[k+2]=z;}}geo.attributes.position.needsUpdate=true;geo.computeVertexNormals();geo.computeBoundingSphere();};
  sc.tick=(dt,t)=>{sc.build(t);extra&&extra(dt,t);};return sc;}
SC.fuse=()=>{let sc;const N=PHONE?50:90,im=new THREE.InstancedMesh(new THREE.SphereGeometry(.018,6,4),kmat('#ffe27a',{emissive:col('#ffe27a'),emissiveIntensity:.6}),N),Mx=new THREE.Matrix4(),R=rnd(5),seed=Array.from({length:N},()=>[R()*2-1,R(),R()<.5?1:-1]);
  const front=t=>t*.32,cf=(z,t)=>clamp((front(t)-Math.abs(z-.25))/.12,0,1);
  sc=tubeScene(cf,(dt,t)=>{seed.forEach(([zz,ph,sd],i)=>{const f=front(t),z=.25+zz*Math.max(0,f-.1);const u=((t*.5+ph)%1);const on=f>.15;const a=sd*(Math.PI*.95-u*1.2);Mx.makeTranslation(on?.17*Math.sin(a)*(1+u*1.6):0,on?.17-.17*Math.cos(a)+.03:-9,z);im.setMatrixAt(i,Mx);});im.instanceMatrix.needsUpdate=true;});
  sc.g.add(im);lblAt(sc,'Folds meet first near the future neck',[.35,.5,.25],'#f2a7c3');lblAt(sc,'Neural crest cells stream out',[-.45,.35,-.2],'#ffe27a');lblAt(sc,'Head end',[0,.35,1.15],'#9fb0bb',.06);lblAt(sc,'Tail end',[0,.35,-1.15],'#9fb0bb',.06);return sc;};
SC.pores=()=>{const hp=t=>sstep(1,3,t),tp=t=>sstep(4,6,t);const cf=(z,t)=>z>.8?((z-.8)/.3<=hp(t)?1:.45):z<-.8?((-.8-z)/.3<=tp(t)?1:.45):1;
  const ring=z=>{const m=new THREE.Mesh(new THREE.TorusGeometry(.16,.018,8,32),kmat('#ff5d5d',{emissive:col('#ff5d5d'),emissiveIntensity:.8}));m.position.set(0,.17,z);return m;};const rh=ring(1.1),rt=ring(-1.1);
  const sc=tubeScene(cf,(dt,t)=>{const b=.5+.5*Math.sin(t*8);rh.material.emissiveIntensity=hp(t)>=1?0:b;rh.visible=hp(t)<1;rt.material.emissiveIntensity=tp(t)>=1?0:b;rt.visible=tp(t)<1;});
  sc.g.add(rh,rt);sc.cam=[[1.6,.9,.2],[0,.15,0]];lblAt(sc,'Head neuropore (closes first)',[0,.55,1.1],'#ff5d5d');lblAt(sc,'Tail neuropore',[0,.55,-1.1],'#ff5d5d');return sc;};
function vesScene(five){const sc={g:new THREE.Group(),lbls:[],cam:[[2,.6,.6],[0,.05,0]],loop:7};
  const mk=(c,s)=>{const m=new THREE.Mesh(new THREE.SphereGeometry(1,32,24),kmat(c,{roughness:.45}));m.scale.set(...s);sc.g.add(m);return m;};
  const cord=new THREE.Mesh(tubeGeo([[0,-.12,-.5],[0,-.4,-.75],[0,-.85,-.8]],.1,.08,12),kmat('#f2a7c3'));sc.g.add(cord);
  const B={};
  if(!five){B.pros=mk(VESC.tel,[.27,.27,.32]);B.mes=mk(VESC.mes,[.2,.2,.2]);B.rho=mk('#f0a050',[.22,.22,.34]);
    sc.tick=(dt,t)=>{const k=sstep(.5,3.5,t);B.pros.position.set(0,.12-.3*k,.5-.05*k);B.mes.position.set(0,.22+.1*k,.05);B.rho.position.set(0,0,-.42);};
    lblAt(sc,'Prosencephalon (forebrain)',[0,-.35,.8],VESC.tel);lblAt(sc,'Mesencephalon (midbrain)',[0,.62,.05],VESC.mes);lblAt(sc,'Rhombencephalon (hindbrain)',[0,.35,-.55],'#f0a050');lblAt(sc,'Head and neck bends (flexures)',[0,-.65,-.2],'#9fb0bb',.06);}
  else{B.tel=mk(VESC.tel,[.28,.26,.28]);B.di=mk(VESC.di,[.17,.17,.17]);B.mes=mk(VESC.mes,[.2,.2,.2]);B.met=mk(VESC.met,[.2,.2,.2]);B.myel=mk(VESC.myel,[.18,.18,.22]);
    const from={tel:[0,-.18,.45],di:[0,-.18,.45],mes:[0,.32,.05],met:[0,0,-.42],myel:[0,0,-.42]},to={tel:[0,-.1,.76],di:[0,.02,.3],mes:[0,.32,.05],met:[0,.1,-.3],myel:[0,-.12,-.55]},orig={tel:VESC.tel,di:VESC.tel,mes:VESC.mes,met:'#f0a050',myel:'#f0a050'};
    sc.tick=(dt,t)=>{const k=sstep(.6,3.5,t);for(const id in B){const a=from[id],b=to[id];B[id].position.set(0,a[1]+(b[1]-a[1])*k,a[2]+(b[2]-a[2])*k);B[id].material.color.copy(col(orig[id])).lerp(col(VESC[id]),k);}};
    VES.forEach(([id,t,c],i)=>lblAt(sc,t,[.3,[-.48,-.3,.6,.42,-.45][i],[.78,.28,.05,-.32,-.68][i]],c,.065));sc.cam=[[2.2,.5,.2],[0,.05,0]];}
  return sc;}
SC.ves3=()=>vesScene(false);SC.ves5=()=>vesScene(true);
// ventricle wall: radial glia fibres, nuclei bobbing and dividing, new neurons climbing; stacking waves; layers
function wallBase(sc,{osvz}={}){const fibX=[...Array(14)].map((_,i)=>-1.2+i*2.4/13);const fg=[];fibX.forEach(x=>fg.push(tubeGeo([[x,0,0],[x+.02,1,0],[x,2,0]],.008,.006,4)));sc.g.add(new THREE.Mesh(mergeG(fg),kmat('#7fd8c4')));
  const v=new THREE.Mesh(new THREE.BoxGeometry(2.8,.04,.8),kmat('#5aa9ff',{transparent:true,opacity:.6}));v.position.y=-.02;sc.g.add(v);const p=new THREE.Mesh(new THREE.BoxGeometry(2.8,.03,.8),kmat('#d6a7c4',{transparent:true,opacity:.6}));p.position.y=2.02;sc.g.add(p);
  if(osvz){const b=new THREE.Mesh(new THREE.BoxGeometry(2.8,.25,.8),kmat('#ffb86b',{transparent:true,opacity:.15,depthWrite:false}));b.position.y=.85;sc.g.add(b);}
  lblAt(sc,'Ventricle (the hollow inside)',[0,-.18,.45],'#5aa9ff');lblAt(sc,'Outer surface',[0,2.18,.45],'#d6a7c4');return fibX;}
SC.factory=()=>{const sc={g:new THREE.Group(),lbls:[],cam:[[0,1,3.2],[0,1,0]],loop:6};const fx=wallBase(sc,{osvz:true}),Mx=new THREE.Matrix4();
  const nu=new THREE.InstancedMesh(new THREE.SphereGeometry(.045,10,8),kmat('#e9a6c9'),fx.length),ne=new THREE.InstancedMesh(new THREE.SphereGeometry(.035,8,6),kmat('#ffd166',{emissive:col('#ffd166'),emissiveIntensity:.3}),fx.length*2),og=new THREE.InstancedMesh(new THREE.SphereGeometry(.04,8,6),kmat('#ffb86b'),7);
  sc.g.add(nu,ne,og);for(let i=0;i<7;i++){Mx.makeTranslation(-1.05+i*.35,.85+.05*Math.sin(i*3),.05);og.setMatrixAt(i,Mx);}
  sc.tick=(dt,t)=>{fx.forEach((x,i)=>{const ph=t*1.3+i*.7,y=.08+.45*(.5+.5*Math.sin(ph)),sc2=Math.cos(ph)<-.97?1.35:1;Mx.makeScale(sc2,sc2,sc2).setPosition(x+.03,y,0);nu.setMatrixAt(i,Mx);
      for(let k=0;k<2;k++){const u=((t*.18+i*.13+k*.5)%1);Mx.makeTranslation(x+.03,.55+u*1.4,0);ne.setMatrixAt(i*2+k,Mx);}});nu.instanceMatrix.needsUpdate=true;ne.instanceMatrix.needsUpdate=true;};
  lblAt(sc,'Radial glia: stem cells with long fibres',[-.85,1.55,.1],'#7fd8c4');lblAt(sc,'Nuclei bob up and down as they divide',[.55,.25,.35],'#e9a6c9');lblAt(sc,'New neurons climb the fibres',[.6,1.6,.1],'#ffd166');lblAt(sc,'Outer subventricular zone (from PCW 12)',[-.4,.92,.5],'#ffb86b',.06);return sc;};
SC.stack=()=>{const sc={g:new THREE.Group(),lbls:[],cam:[[0,1,3.2],[0,1,0]],loop:11};const fx=wallBase(sc),W=['#5aa9ff','#7ee07e','#ffc857','#ff7f6b','#c58bff'],Mx=new THREE.Matrix4(),ims=W.map(c=>{const m=new THREE.InstancedMesh(new THREE.SphereGeometry(.045,10,8),kmat(c),fx.length);sc.g.add(m);return m;});
  sc.tick=(dt,t)=>{ims.forEach((m,k)=>{const u=clamp((t-k*1.6)/2.2,0,1),top=1.1+(4-k)*.17;fx.forEach((x,i)=>{const y=u<=0?-9:.1+(1.0+k*.17)*ease(u);Mx.makeTranslation(x+.035,y,0);m.setMatrixAt(i,Mx);});m.instanceMatrix.needsUpdate=true;});};
  lblAt(sc,'First wave settles deepest (layer 6)',[1.65,1.12,0],'#5aa9ff',.06);lblAt(sc,'Later waves climb past them to the top',[1.65,1.82,0],'#c58bff',.06);return sc;};
SC.subplate=()=>{const sc={g:new THREE.Group(),lbls:[],cam:[[.6,1,3],[0,.9,0]],loop:4};const L=[['Ventricular zone',0,.25,'#7fa0e0',1],['Subventricular zones',.25,.55,'#ffb86b',.8],['Intermediate zone (future white matter)',.55,.8,'#efe8dc',.7],['Subplate',.8,1.55,'#c9b3ff',.22],['Cortical plate',1.55,1.8,'#e9a6c9',1]];
  for(const [t,a,b,c,o] of L){const m=new THREE.Mesh(new THREE.BoxGeometry(2.4,b-a,.8),kmat(c,{transparent:o<1,opacity:o,depthWrite:o>=1}));m.position.y=(a+b)/2;sc.g.add(m);lblAt(sc,t,[1.55,(a+b)/2,.2],c,.065);}
  const NP=200,pp=new Float32Array(NP*3),R=rnd(9);for(let i=0;i<NP;i++){pp[i*3]=(R()-.5)*2.3;pp[i*3+1]=.82+R()*.7;pp[i*3+2]=(R()-.5)*.75;}const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(pp,3));const pts=new THREE.Points(g,new THREE.PointsMaterial({color:'#fff3b0',size:.03,transparent:true,opacity:.7}));sc.g.add(pts);
  sc.tick=(dt,t)=>{pts.material.opacity=.45+.3*Math.sin(t*2);};return sc;};
// folding: grooves draw themselves on a growing mind, by histology or by fetal MRI dates
const GROOVES=[{t:'Longitudinal fissure',h:8,m:null,mid:true,d:[[0,.3,1],[0,1,.6],[0,1,0],[0,1,-.6],[0,.3,-1]]},
 {t:'Sylvian (lateral) fissure',h:14,m:16,d:[[1,-.35,.6],[1,-.05,.2],[1,.2,-.25]]},{t:'Parieto-occipital sulcus',h:14,m:null,d:[[.12,1,-.55],[.55,.65,-.8]]},{t:'Calcarine sulcus',h:14,m:null,d:[[.35,0,-1],[.7,-.12,-.8]]},
 {t:'Central sulcus',h:20,m:25,d:[[.1,1,.02],[.6,.75,.1],[1,.25,.18]]},{t:'Frontal sulci',h:25,m:null,d:[[.3,.85,.25],[.35,.6,.85]]},{t:'Frontal sulci',h:25,m:null,d:[[.7,.42,.3],[.75,.22,.8]]},{t:'Parietal sulcus',h:25,m:null,d:[[.55,.75,-.15],[.62,.5,-.6]]},{t:'Superior temporal sulcus',h:25,m:null,d:[[1,-.4,.4],[1,-.25,-.45]]}];
SC.fold=()=>{const sc={g:new THREE.Group(),lbls:[],cam:[[1.9,.7,1.2],[0,0,0]],loop:12};const surf=new THREE.Mesh(mindGeo(),kmat('#e3b0b4',{roughness:.65}));sc.g.add(surf);
  const R=rnd(11),all=[];for(const sd of [1,-1])for(const G of GROOVES){if(G.mid&&sd<0)continue;all.push(Object.assign({},G,{pts:G.d.map(v=>ell([v[0]*sd||0,v[1],v[2]],1.005))}));}
  for(const sd of [1,-1]){for(let i=0;i<10;i++){const a=VV([sd*(.3+R()*.7),R()*1.6-.6,R()*2-1]),b=a.clone().add(VV([0,(R()-.5)*.4,(R()-.5)*.5]));all.push({t:'Secondary sulci',h:30,m:null,pts:[ell(a,1.005),ell(a.clone().lerp(b,.5),1.005),ell(b,1.005)]});}
    for(let i=0;i<18;i++){const a=VV([sd*(.2+R()*.8),R()*1.6-.6,R()*2-1]),b=a.clone().add(VV([0,(R()-.5)*.2,(R()-.5)*.25]));all.push({t:'Tertiary sulci',h:36,m:null,pts:[ell(a,1.005),ell(b,1.005)]});}}
  const mat=kmat('#6b2d3a',{roughness:.8});all.forEach(G=>{G.mesh=new THREE.Mesh(tubeGeo(G.pts,G.h<20?.016:G.h<30?.012:.008,null,5),mat);G.n=G.mesh.geometry.index.count;G.mesh.geometry.setDrawRange(0,0);sc.g.add(G.mesh);});
  sc.tick=(dt,t)=>{const gw=8+Math.min(32,t*3.2),mri=GW.opt.fold==='mri';surf.scale.setScalar(.6+.4*sstep(8,40,gw));all.forEach(G=>{G.mesh.scale.copy(surf.scale);const at=mri?G.m:G.h;const k=at==null?0:clamp((gw-at)/2.5,0,1);G.mesh.geometry.setDrawRange(0,Math.floor(G.n*k/3)*3);});
    sc.lbls.forEach((l,i)=>{const at=[[8,null],[14,16],[20,25]][i][mri?1:0];l.userData.want=GW.lbl!==false&&at!=null&&gw>=at;});
    const el=GW.root&&$q(GW.root,'.gwLive');if(el)el.textContent=`Gestational week ${Math.floor(gw)} (about ${Math.max(6,Math.floor(gw)-2)} weeks after fertilization)`+(mri?' · fetal MRI view':' · tissue (histology) view');};
  lblAt(sc,'Longitudinal fissure (GW 8)',[0,.7,.1],'#6b2d3a',.06);lblAt(sc,'Sylvian fissure (GW 14–16; MRI 16)',[.85,-.1,.45],'#6b2d3a',.06);lblAt(sc,'Central sulcus (GW 20–24; MRI 25)',[.6,.68,.1],'#6b2d3a',.06);return sc;};
// thalamic threads wait in the subplate, then dive into the cortical plate; an EEG trace changes
SC.thal=()=>{const sc=SC.subplate();sc.loop=8;const N=14,th=[];for(let i=0;i<N;i++){const x=-1+i*2/(N-1),m=new THREE.Mesh(tubeGeo([[x,-.4,.43],[x+.05,.6,.43],[x,1.45,.43],[x,1.72,.43]],.012,.009,5),kmat('#5ec2ff',{emissive:col('#5ec2ff'),emissiveIntensity:.4}));m.userData.n=m.geometry.index.count;sc.g.add(m);th.push(m);}
  const base=sc.tick;sc.tick=(dt,t)=>{base(dt,t);const f=t<3?.87*sstep(0,3,t):t<4.2?.87:.87+.13*sstep(4.2,5.5,t);th.forEach(m=>m.geometry.setDrawRange(0,Math.floor(m.userData.n*f/3)*3));gwEEG(t);};
  lblAt(sc,'Thalamic fibres wait here (13–15 PCW)…',[-1.55,1.2,.2],'#5ec2ff',.06);lblAt(sc,'…then enter the cortex (24–26 PCW)',[-1.55,1.9,.2],'#5ec2ff',.06);sc.cam=[[.2,.9,3.3],[0,.75,0]];return sc;};
function gwEEG(t){const cv=GW.root&&$q(GW.root,'.gwEEG');if(!cv)return;const x=cv.getContext('2d'),W=cv.width,H=cv.height,on=t>4.2;x.clearRect(0,0,W,H);x.strokeStyle='#5ec2ff';x.lineWidth=2;x.beginPath();
  for(let i=0;i<W;i++){const s=i/W*4+t;let y=Math.sin(s*37)*1.5;if(on){const slow=Math.sin(s*2*Math.PI*.8),burst=Math.max(0,slow);y=slow*16+Math.sin(s*2*Math.PI*14)*9*burst;}x.lineTo(i,H/2-y);}x.stroke();
  x.fillStyle='#9fb0bb';x.font='13px sans-serif';x.fillText(on?'Delta brushes: slow waves with fast bursts on top':'Nearly flat',8,16);}
SC.sense=()=>{const sc={g:new THREE.Group(),lbls:[],cam:[[0,.3,2.6],[-.3,0,0]],loop:3};const head=new THREE.Mesh(mindGeo(),kmat('#e3b0b4',{transparent:true,opacity:.25,depthWrite:false}));sc.g.add(head);
  const stem=new THREE.Mesh(new THREE.CylinderGeometry(.08,.06,.6,16),kmat('#efe8dc',{emissive:col('#ffffff'),emissiveIntensity:0}));stem.position.set(0,-.45,-.15);sc.g.add(stem);
  const cx=new THREE.Mesh(mindGeo(32),kmat('#d6a7c4',{transparent:true,opacity:.0,depthWrite:false,emissive:col('#ffd166'),emissiveIntensity:0}));cx.scale.setScalar(.96);sc.g.add(cx);
  const spk=new THREE.Mesh(new THREE.ConeGeometry(.15,.3,20,1,true),kmat('#9fb0bb',{side:THREE.DoubleSide}));spk.rotation.z=-Math.PI/2;spk.position.set(-1.6,0,0);sc.g.add(spk);
  const rings=[0,1,2].map(()=>{const m=new THREE.Mesh(new THREE.TorusGeometry(.2,.012,6,40),kmat('#ffd166',{emissive:col('#ffd166'),emissiveIntensity:.6,transparent:true}));m.rotation.y=Math.PI/2;sc.g.add(m);return m;});
  sc.tick=(dt,t)=>{const tone=GW.opt.tone;rings.forEach((m,i)=>{const u=((t/3)+i/3)%1;m.position.x=-1.45+u*1.3;m.scale.setScalar(1+u*2.2);m.material.opacity=1-u;});
    const hit=Math.exp(-(((t%1)-.95)**2)/.004),resp=tone==='500'?1:tone==='3000late'?1:0;stem.material.emissiveIntensity=resp*hit*.9;cx.material.opacity=tone==='3000late'?hit*.25:0;cx.material.emissiveIntensity=tone==='3000late'?hit*.6:0;};
  lblAt(sc,'Brainstem',[.35,-.65,-.15],'#efe8dc',.06);lblAt(sc,'A tone played outside',[-1.6,.35,0],'#ffd166',.06);return sc;};
SC.myel1=()=>{const sc={g:new THREE.Group(),lbls:[],cam:[[1.8,.4,1.3],[0,-.2,0]],loop:3};const head=new THREE.Mesh(mindGeo(),kmat('#e3b0b4',{transparent:true,opacity:.22,depthWrite:false}));sc.g.add(head);
  const stem=new THREE.Mesh(new THREE.CylinderGeometry(.09,.07,.7,16),kmat('#ffffff',{emissive:col('#ffffff'),emissiveIntensity:.3}));stem.position.set(0,-.5,-.15);sc.g.add(stem);sc.tick=(dt,t)=>{stem.material.emissiveIntensity=.3+.5*(.5+.5*Math.sin(t*2.5));};
  lblAt(sc,'First myelin: brainstem tracts',[.45,-.55,-.15],'#ffffff',.06);return sc;};
SC.pain=()=>{const sc={g:new THREE.Group(),lbls:[],cam:[[1.8,.4,1.3],[0,0,0]],loop:4};sc.g.add(new THREE.Mesh(mindGeo(),kmat('#7f8a8f',{transparent:true,opacity:.35,depthWrite:false})));sc.tick=()=>{};return sc;};
SC.growth=()=>{const sc={g:new THREE.Group(),lbls:[],cam:[[1.6,.6,2.2],[0,0,0]],loop:11};const ghost=new THREE.Mesh(mindGeo(24),new THREE.MeshBasicMaterial({color:'#9fb0bb',wireframe:true,transparent:true,opacity:.25}));sc.g.add(ghost);
  const m=new THREE.Mesh(mindGeo(),kmat('#e3b0b4'));sc.g.add(m);const P=[[0,25],[2,77],[6,95]];
  sc.tick=(dt,t)=>{const age=Math.min(6,t*.7),f=lin(P,age);m.scale.setScalar(Math.cbrt(f/100));m.position.y=-(1-Math.cbrt(f/100))*ELL[1];const el=$q(GW.root,'.gwLive');if(el)el.textContent=`Age ${ageTxt(age)}: about ${Math.round(f)}% of adult weight`;};
  lblAt(sc,'Adult size (outline)',[0,.62,0],'#9fb0bb',.06);return sc;};
SC.forest=()=>{const sc={g:new THREE.Group(),lbls:[],cam:[[0,1.6,2.6],[0,0,0]],loop:13};const Mx=new THREE.Matrix4(),N=150;
  const mkF=(x,c)=>{const g=new THREE.Mesh(new THREE.CylinderGeometry(.75,.75,.04,40),kmat('#2a3a33'));g.position.set(x,-.02,0);sc.g.add(g);const im=new THREE.InstancedMesh(new THREE.ConeGeometry(.04,.22,6),kmat(c),N);const R=rnd(x>0?13:17),pos=[];for(let i=0;i<N;i++){const a=R()*Math.PI*2,r=Math.sqrt(R())*.7;pos.push([x+Math.cos(a)*r,Math.sin(a)*r]);}sc.g.add(im);return {im,pos};};
  const vis=mkF(-.85,'#7ee07e'),pfc=mkF(.85,'#5aa9ff');const VIS=[[0,60],[.67,145],[10,100],[90,100]],PFC=[[0,50],[3,125],[12,125],[30,100],[90,100]];
  sc.tick=(dt,t)=>{const age=Math.pow(Math.min(1,t/11),2.2)*30;for(const [F,C] of [[vis,VIS],[pfc,PFC]]){const n=Math.round(lin(C,age));F.pos.forEach((p,i)=>{const on=i<n;Mx.makeScale(on?1:0,on?1:0,on?1:0).setPosition(p[0],.11,p[1]);F.im.setMatrixAt(i,Mx);});F.im.instanceMatrix.needsUpdate=true;}
    const el=$q(GW.root,'.gwLive');if(el)el.textContent=`Age ${ageTxt(age)} · visual cortex ${Math.round(lin(VIS,age))}% · prefrontal ${Math.round(lin(PFC,age))}% of adult synapse density`;};
  lblAt(sc,'Visual cortex',[-.85,.55,.5],'#7ee07e',.07);lblAt(sc,'Prefrontal cortex',[.85,.55,.5],'#5aa9ff',.07);return sc;};
SC.sweep=()=>{const sc={g:new THREE.Group(),lbls:[],cam:[[2,.5,.4],[0,0,0]],loop:12};const geo=mindGeo(),pa=geo.attributes.position,n=pa.count,cols=new Float32Array(n*3),ord=new Float32Array(n);geo.setAttribute('color',new THREE.BufferAttribute(cols,3));
  for(let i=0;i<n;i++){const z=pa.getZ(i)/ELL[2],y=pa.getY(i)/ELL[1];ord[i]=clamp(.65*(z+1)/2+.35*(1-(y+1)/2),0,1);}sc.g.add(new THREE.Mesh(geo,new THREE.MeshStandardMaterial({vertexColors:true,roughness:.6})));
  const stem=new THREE.Mesh(new THREE.CylinderGeometry(.09,.07,.6,16),kmat('#ffffff',{emissive:col('#ffffff'),emissiveIntensity:.4}));stem.position.set(0,-.55,-.2);sc.g.add(stem);const pk=col('#e3b0b4'),wh=col('#fffaf0'),c=new THREE.Color();
  sc.tick=(dt,t)=>{const age=Math.min(30,t*3),p=Math.sqrt(age/30)*1.05;for(let i=0;i<n;i++){c.copy(pk).lerp(wh,sstep(p,p-.12,ord[i]));cols.set([c.r,c.g,c.b],i*3);}geo.attributes.color.needsUpdate=true;const el=$q(GW.root,'.gwLive');if(el)el.textContent='Age '+ageTxt(Math.max(.01,age));};
  lblAt(sc,'Back of the head first',[0,.2,-1],'#fffaf0',.06);lblAt(sc,'Prefrontal cortex last',[0,.35,1],'#e3b0b4',.06);return sc;};
SC.lang=()=>{const sc={g:new THREE.Group(),lbls:[],cam:[[0,.3,2.8],[0,0,0]],loop:10};const dl=new THREE.Mesh(new THREE.BoxGeometry(.3,1.2,.3),kmat('#7f8a8f')),dr=dl.clone();sc.g.add(dl,dr);
  const N=PHONE?50:90,cs=['#ffd166','#5aa9ff','#7ee07e','#ff7f6b','#c58bff','#18dcff'],ims=cs.map(c=>{const m=new THREE.InstancedMesh(new THREE.SphereGeometry(.035,8,6),kmat(c,{emissive:col(c),emissiveIntensity:.3}),N);sc.g.add(m);return m;}),R=rnd(21),seed=cs.map(()=>Array.from({length:N},()=>[R(),R()-.5,R()])),Mx=new THREE.Matrix4();
  sc.tick=(dt,t)=>{const mo=6+Math.min(6,t*.75),open=1-sstep(6,12,mo)*.75,gap=.12+.4*open;dl.position.set(0,(gap/2+.6),0);dr.position.set(0,-(gap/2+.6),0);
    ims.forEach((m,k)=>{const pass=k===0?1:open;seed[k].forEach(([u0,dy,r],i)=>{const u=(u0+t*.12)%1,x=-1.6+u*3.2,y=dy*.8;let yy=y;const blocked=r>pass&&x>-.05;
      if(blocked){m.setMatrixAt(i,Mx.makeScale(0,0,0));return;}if(Math.abs(x)<.2)yy=y*gap/0.8;Mx.makeTranslation(x,yy,0);m.setMatrixAt(i,Mx);});m.instanceMatrix.needsUpdate=true;});
    const el=$q(GW.root,'.gwLive');if(el)el.textContent=`Age ${Math.floor(mo)} months: ${mo<8?'telling apart sounds from any language':'mostly the sounds of the language heard at home'}`;};
  lblAt(sc,'Speech sounds of all languages',[-1.2,.55,0],'#9fb0bb',.06);lblAt(sc,'The home language (gold) keeps passing',[1.2,.55,0],'#ffd166',.06);return sc;};
SC.puberty=()=>{const sc={g:new THREE.Group(),lbls:[],cam:[[0,1.8,2.2],[0,0,0]],loop:12};const R=rnd(31),P=[],geo=new THREE.BoxGeometry(.22,1,.22);
  for(let i=0;i<8;i++)for(let j=0;j<5;j++){const m=new THREE.Mesh(geo,kmat('#5aa9ff'));m.position.set(-.9+i*.26,0,-.5+j*.26);sc.g.add(m);P.push({m,on:11+R()*7.5});}
  const a=col('#5aa9ff'),b=col('#ff9f43');sc.tick=(dt,t)=>{const age=9+Math.min(13,t*1.2);P.forEach(p=>{const k=sstep(p.on,p.on+4,age),h=.35-.15*k;p.m.scale.y=h;p.m.position.y=h/2;p.m.material.color.copy(a).lerp(b,k);});
    const el=$q(GW.root,'.gwLive');if(el)el.textContent=`Age ${Math.floor(age)}: each patch of cortex starts thinning at its own time`;};
  lblAt(sc,'Patches of cortex (thinner = orange)',[0,.7,-.6],'#ff9f43',.06);return sc;};

/* ---- the 21 stops */
const STOPS=[
 {id:'induct',t:'Neural induction',sc:'induct',src:'early',clk:()=>K.clk('days 16–18','about 4.5 weeks'),badge:['model','A conserved vertebrate mechanism, worked out mainly in frogs, chicks and mice; there is limited direct human evidence.'],
  txt:'The very first step. A small knot of cells called the node sends out signals (noggin, chordin and follistatin) that block a protein called BMP. The skin layer they protect from BMP becomes the neural plate, the start of the whole nervous system.'},
 {id:'plate',t:'Neural plate and groove',sc:'plate',src:'early',clk:()=>K.clk('day 18 (Carnegie stage 8)','4 weeks 4 days'),txt:'The neural plate thickens, and its edges rise as two folds with a groove between them, like two waves rising side by side.'},
 {id:'fuse',t:'The folds fuse',sc:'fuse',src:'early',clk:()=>K.clk('about day 22 (Carnegie stage 10)','about 5 weeks 1 day',{note:'Neural crest cells migrate about days 21–28.'}),txt:'The folds meet first near the future neck and zip shut in both directions, making the neural tube. Cells at the tips of the folds (the neural crest) break away and travel through the body to build nerve ganglia, pigment cells and much of the face.'},
 {id:'pores',t:'The neuropores close',sc:'pores',src:'early',clk:()=>K.clk('head about days 24–26 · tail about days 26–28','about 5.5–6 weeks'),badge:['differ','StatPearls gives days 25 and 28; Stiles and Jernigan give days 25 and 27; Copp and Greene give days 26 and 28.'],
  txt:'The two open ends of the tube close, the head end first. If the tail end does not close fully, the result is spina bifida.'},
 {id:'ves3',t:'Three vesicles',sc:'ves3',src:'early',clk:()=>K.clk('end of week 4','week 6'),txt:'The head end of the tube swells into three balloons: the forebrain, midbrain and hindbrain vesicles. The tube bends at the head and the neck.'},
 {id:'ves5',t:'Five vesicles',sc:'ves5',src:'early',clk:()=>K.clk('week 5 (some sources: by day 49)','weeks 7–9'),badge:['differ','Week 5 in Sadler-based texts and UNSW, a 6-week embryo in Duke\'s figures, and "by E49" in Stiles. What each vesicle becomes is not in doubt.'],
  txt:'The front and back balloons split, giving five. Each becomes a part of the adult mind: '+VES.map(v=>v[1]+' → '+v[3]).join('; ')+'. Their hollows become the ventricles. The same five colours are used in The mind in 3D under "Where it came from".'},
 {id:'factory',t:'Neuron factories',sc:'factory',src:'fetal',clk:()=>K.clk('from week 6 (PCW 6) to mid-pregnancy; outer zone from PCW 12','from week 8; outer zone from week 14'),badge:['est','The famous "250,000 neurons per minute" is not a measurement: it is an average or an estimated peak. Shown here as "hundreds of thousands per minute (rough estimate)".'],
  txt:'Stem cells lining the ventricles (radial glia) divide again and again to make neurons: hundreds of thousands per minute at the busiest times (a rough estimate). In humans an extra layer, the outer subventricular zone, fills with outer radial glia, a key reason the human cortex is so large.'},
 {id:'stack',t:'Inside-out stacking',sc:'stack',src:'fetal',clk:()=>K.clk('weeks 8–9 (PCW)','weeks 10–11'),txt:'New neurons climb the glial fibres like a lift. The cortical plate forms, and it fills inside-out: the first arrivals become the deepest layer (layer 6), and each later wave climbs past them to settle on top.'},
 {id:'subplate',t:'The subplate',sc:'subplate',src:'fetal',clk:()=>K.clk('as reported: appears about weeks 11–12','largest layer at 24–27 weeks',{note:'The first date is given without naming its clock.'}),txt:'A temporary layer appears under the cortical plate. By 24–27 gestational weeks it is the thickest layer of the wall and the main place where synapses form. It later fades away.'},
 {id:'fold',t:'Folding',sc:'fold',src:'fetal',clk:()=>K.clk('about weeks 6 to 34+','GW 8 to 36+',{note:'Folding dates are given in gestational weeks (GW).'}),
  txt:'The surface folds in a fixed order. In tissue studies: the longitudinal fissure at about GW 8; the Sylvian, cingulate, parieto-occipital and calcarine grooves at GW 14–16; the central sulcus at GW 20–24; frontal and parietal grooves at GW 25–26; secondary grooves at GW 30–35; tertiary grooves from GW 36 into infancy. Fetal MRI sees each groove a few weeks later (the Sylvian fissure at 16 weeks, the central sulcus at 25). Folding starts slightly earlier on the right.',
  extra:()=>seg('gwfold','Timing',[['hist','Tissue studies (histology)'],['mri','Fetal MRI']],GW.opt.fold)+'<p class="ksrc">In the MRI view only the two grooves with MRI dates in the research file are drawn.</p><p class="gwLive" aria-live="off"></p>'},
 {id:'thal',t:'Thalamic wiring',sc:'thal',src:'sense',clk:()=>K.clk('reach the subplate 13–15 PCW · enter the cortex 24–26 PCW','enter the cortex 26–28 weeks'),txt:'Fibres from the thalamus (the relay for the senses) reach the subplate and wait there for weeks. Then they enter the cortex, and the cortex first gives measurable responses to touch, light and sound. In very preterm babies the EEG changes from nearly flat to bursts called delta brushes.',
  extra:()=>'<canvas class="gwEEG" width="600" height="90" style="width:100%;max-width:600px;height:90px;background:#0b1013;border-radius:10px" aria-label="An EEG trace: nearly flat at first, then delta brushes"></canvas>'},
 {id:'sense',t:'First responses',sc:'sense',src:'sense',clk:()=>K.clk('first movements about 7.5 weeks (clock as reported)','500 Hz tone: 19 weeks · 3000 Hz: by 35 weeks',{note:'Hiccups and breathing movements follow 2–3 weeks after the first movements.'}),badge:['clock','The source of the 7.5-week movement date did not say which clock it uses.'],
  txt:'The embryo starts moving at about 7.5 weeks, driven by the spinal cord and brainstem. A fetus first responds to a low 500 Hz tone at 19 gestational weeks, probably a brainstem reflex; it responds to a high 3000 Hz tone only by 35 weeks.',
  extra:()=>seg('gwtone','Play',[['500','A 500 Hz tone at 19 weeks'],['3000','A 3000 Hz tone at 19 weeks'],['3000late','A 3000 Hz tone at 35 weeks']],GW.opt.tone)+'<p class="gwLive" aria-live="polite"></p>'},
 {id:'myel1',t:'First myelin',sc:'myel1',src:'sense',clk:()=>K.clk('as reported: about 20 weeks','as reported: about 20 weeks',{note:'The source gives one number without naming its clock.'}),txt:'Myelin, the fatty coat that speeds up signals, first appears in the tracts of the brainstem.'},
 {id:'pain',t:'Fetal pain and awareness',sc:'pain',src:'sense',clk:()=>K.clk('as reported: after about 24 weeks','as reported: after about 24 weeks',{note:'The debate uses one number without naming its clock.'}),badge:['contested','Claims about fetal pain and consciousness after about 24 weeks are contested and opinion-level (Lagercrantz 2025).'],
  txt:'Whether, and from when, a fetus can feel pain or be aware is contested. The wiring needed for the cortex to respond is in place only late in pregnancy, but what that means for experience is a matter of opinion, not settled science. This app does not take a side.'},
 {id:'growth',t:'Growing to about 95% by age 6',sc:'growth',src:'child',age:'Birth to 6 years',badge:['check','A 2026 review claims about 64% of adult volume within three months, higher than other estimates.'],
  txt:'At birth the mind is about 25% of its adult weight (the body is about 6%). It reaches about 77% by age 2 and about 95% by age 6. The largest chart, from more than 120,000 scans, puts it at about 80% of its maximum size at age 3. Between the measured ages the line is drawn straight.',extra:()=>'<p class="gwLive" aria-live="off"></p>'},
 {id:'forest',t:'Two synapse forests',sc:'forest',src:'child',age:'Birth to 30 years',badge:['model','Only the visual-cortex peak (140–150% of adult at 4–12 months) and the prefrontal timing (a later peak, declining from puberty into the third decade) come from the research; the shapes between are drawn for illustration. Human data come from few post-mortem samples.'],
  txt:'Synapses overshoot, then get trimmed, area by area. In the visual cortex they peak at 140–150% of the adult density at 4–12 months. In the prefrontal cortex they peak later and are trimmed from puberty into the third decade.',extra:()=>'<p class="gwLive" aria-live="off"></p>'},
 {id:'sweep',t:'The myelin sweep',sc:'sweep',src:'child',age:'Birth to about 30 years',txt:'Myelin spreads in a set order: sensory before motor, and the back of the head before the front. The prefrontal cortex is among the last areas, into the 20s and beyond.',extra:()=>'<p class="gwLive" aria-live="off"></p>'},
 {id:'lang',t:'The language window',sc:'lang',src:'child',age:'6 to 12 months',txt:'Babies of 6–8 months tell apart speech sounds from any language. By 10–12 months they mostly hear the contrasts of the language around them. The window narrows gradually; it does not slam shut. Live social exposure keeps other contrasts; video does not. Babbling starts at about 6 months and first words at about 12; after about 50 words, children learn 1–2 new words a day.',extra:()=>'<p class="gwLive" aria-live="off"></p>'},
 {id:'puberty',t:'Puberty remodelling',sc:'puberty',src:'teen',age:'About 9 to 22 years',badge:['newer','The 2026 ABCD study: widespread shrinking of cortical surface area only in children who had reached menarche or voice change.'],
  txt:'Teenage remodelling is tied to puberty, not just age. Only 6–22% of 9–13-year-olds follow the textbook back-to-front thinning pattern, and the age of fastest thinning varies by up to 7.5 years between people.',extra:()=>'<p class="gwLive" aria-live="off"></p>'},
 {id:'peaks',t:'Peak curves',chart:'peaks',src:'teen',age:'Birth to 90 years',badge:['newer','A May 2026 white-matter chart puts the volume peak at about 34; diffusion measures reach their best values between 24 and 46.'],
  txt:'Different parts peak at different ages: grey matter at about 5.9 years, subcortical grey matter at about 14.4 and white matter at about 28.7 (Bethlehem 2022), with faster decline after 50. A 2026 chart puts the white-matter volume peak later, at about 34.'},
 {id:'turn',t:'Wiring turning points',chart:'turn',src:'teen',age:'Birth to 90 years',badge:['one','One 2025 study of 3,802 people aged 0–90 (Mousley et al.). It compared different people at different ages (cross-sectional), and its late-life data are thin.'],
  txt:'One study found turning points in the mind\'s wiring at about 9, 32, 66 and 83 years, the strongest at 32. That is one study\'s definition, not proof that people are "teenagers until 32".'}];
function gwChart(el,id){
  if(id==='peaks'){const cv=(P,s)=>Array.from({length:181},(_,i)=>{const a=i/2;return [a,a<P?100*Math.exp(-((Math.log((a+.8)/(P+.8)))**2)/(2*s*s)):100-.15*(a-P)-.4*Math.max(0,a-50)];});
    K.chart(el,{title:'Each measure as a percentage of its own peak',rpad:10,x:{min:0,max:90,label:'Age (years)'},y:{min:0,max:105,label:'% of peak'},
      series:[{name:'Grey matter (peak 5.9)',label:false,slot:1,pts:cv(5.9,1.25)},{name:'Subcortical grey (peak 14.4)',label:false,slot:2,pts:cv(14.4,1.0)},{name:'White matter (peak 28.7)',label:false,slot:3,pts:cv(28.7,.75)},{name:'White matter, 2026 chart (peak 34)',label:false,slot:4,dash:true,pts:cv(34,.7)}],
      marks:[{x:5.9,label:'5.9'},{x:14.4,label:'14.4',row:1},{x:28.7,label:'28.7',row:2},{x:34,label:'34',row:3}],note:'Peak ages from the research file, with faster decline after 50. The shapes of the curves are drawn for illustration. '+B('model','Only the peak ages come from the studies; the curve shapes are illustrative.')});return;}
  el.innerHTML=`<div class="gwLine" role="img" aria-label="A lifeline from birth to 90 with turning points at 9, 32, 66 and 83"><div class="gwBar"></div>${[[9,'9'],[32,'32 (strongest)'],[66,'66'],[83,'83']].map(([a,t])=>`<span class="gwMk${a===32?' big':''}" style="left:${a/90*100}%"><b>${esc(t)}</b></span>`).join('')}<span class="gwEnd" style="left:0">0</span><span class="gwEnd" style="left:100%">90</span></div>`;}
function gwScene(id){if(!SC[id])return null;if(!GW.sc[id]){const sc=SC[id]();sc.g.visible=false;GW.s.scene.add(sc.g);GW.sc[id]=sc;}return GW.sc[id];}
function gwGo(i,quiet){GW.i=clamp(i,0,STOPS.length-1);const S=STOPS[GW.i],root=GW.root,s=GW.s;
  for(const k in GW.sc){GW.sc[k].g.visible=false;GW.sc[k].lbls.forEach(l=>l.userData.want=false);}
  const host=$q(root,'.gwHost'),cw=$q(root,'.gwChart');host.hidden=!!S.chart;cw.hidden=!S.chart;
  if(S.chart)gwChart(cw,S.chart);else{const sc=gwScene(S.sc);GW.cur=sc;sc.g.visible=true;sc.lbls.forEach(l=>l.userData.want=GW.lbl!==false);GW.t=0;s.resize&&s.resize();s.fly(VV(sc.cam[0]),VV(sc.cam[1]),quiet?.01:.8);sc.tick(0,0);}
  $q(root,'.gwRange').value=GW.i;$q(root,'.gwRange').setAttribute('aria-valuetext',S.t);
  $q(root,'.gwInfo').innerHTML=`<span class="ktag">Stop ${GW.i+1} of ${STOPS.length}</span><h4>${esc(S.t)}</h4>${S.clk?S.clk():`<p class="gwAge">${esc(S.age)}</p>`}<p>${esc(S.txt)} ${S.badge?B(S.badge[0],S.badge[1]):''}</p>${S.extra?S.extra():''}<p class="ksrc">${esc(GWS.src[S.src])}</p>`;
  $q(root,'.gwPrev').disabled=GW.i===0;$q(root,'.gwNext').disabled=GW.i===STOPS.length-1;
  $a(root,'.gwTick').forEach(b=>b.setAttribute('aria-current',String(+b.dataset.i===GW.i)));if(!quiet)K.snd.play('tap');}
VIEWS.push({id:'grow',t:'Growing mind',
 build(el){GW.root=el;el.innerHTML=`<p class="kintro">Watch the nervous system build itself, from a flat disc of cells about 16 days after fertilization to the changes of old age. Drag the age slider or step through the 21 stops. Before birth, every date shows both clocks.</p>
   <div class="gwSlide"><label class="gwLab" for="gwRange">Age</label><input type="range" id="gwRange" class="gwRange" min="0" max="${STOPS.length-1}" step="1" value="0" aria-label="Age: pick a stop">
   <div class="gwTicks">${[[0,'Day 16'],[7,'Fetus'],[14,'Birth'],[18,'Teens'],[20,'Age 90']].map(([i,t])=>`<button type="button" class="gwTick" data-i="${i}" aria-label="${esc('Go to '+t)}">${esc(t)}</button>`).join('')}</div></div>
   <div class="krow"><button type="button" class="btn gwPrev">Previous stop</button><button type="button" class="btn gwNext">Next stop</button><button type="button" class="btn gwReplay">Replay</button></div>
   <div class="gwHost"></div><div class="gwChart" hidden></div>
   <div class="kcard gwInfo" aria-live="polite"></div>${K.learn()}`;
  const s=stageBox($q(el,'.gwHost'),{bg:0x0c1215,fov:35,minD:.4,maxD:8});GW.s=s;let dc=0;
  s.ticks.add(dt=>{const sc=GW.cur;if(!sc||!sc.g.visible)return;GW.t+=dt;const L=sc.loop||8;sc.tick(dt,GW.t%(L+2)>L?L:GW.t%(L+2));dc+=dt;if(dc>.15){dc=0;declutter(s,sc.lbls);}});
  const r=$q(el,'.gwRange');r.addEventListener('input',()=>gwGo(+r.value));
  el.addEventListener('click',e=>{const t=e.target.closest('.gwTick');if(t){gwGo(+t.dataset.i);return;}if(e.target.closest('.gwPrev'))gwGo(GW.i-1);if(e.target.closest('.gwNext'))gwGo(GW.i+1);if(e.target.closest('.gwReplay')){GW.t=0;K.snd.play('whoosh');}});
  onSeg(el,'gwfold',v=>{GW.opt.fold=v;GW.t=0;});onSeg(el,'gwtone',v=>{GW.opt.tone=v;GW.t=0;const l=$q(el,'.gwInfo .gwLive');if(l)l.textContent=v==='3000'?'No response yet: at 19 weeks only the low tone gets a response.':v==='500'?'A response, probably from the brainstem.':'By 35 weeks the high tone gets a response too.';});},
 async show(){GW.s.show();gwGo(GW.i,true);},hide(){}});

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
  say:'The famous "250,000 neurons per minute" is not a measurement. A fairer way to say it: "hundreds of thousands per minute", as a rough estimate.',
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
   <p>Averages hide how much people overlap. This app never sorts minds into two kinds by sex: individual minds are mosaics of features, even though computer classifiers can predict sex from scans quite well (PNAS 2016) ${B('debated','What the classifier result means is debated (research file).')}.</p>
   <div class="krow">${seg('hscorr','Correct for head size',[['off','Not corrected'],['on','Correct for head size']],'off')}</div>
   <div id="hsVol"></div><div id="hsRot"></div>${K.learn()}`;
  sexDiff(el,false);onSeg(el,'hscorr',v=>{sexDiff(el,v==='on');K.snd.play('tap');});
  K.chart($q(el,'#hsRot'),{title:'3D mental rotation scores',h:230,x:{min:-3,max:3.6,label:'Score, in standard deviations from the women\'s average',fmt:v=>(v>0?'+':'')+v.toFixed(1)},y:{min:0,max:1.1,label:'How common',ticks:[0],fmt:()=>''},
    series:[{name:'Women',slot:1,pts:K.gauss(0,1,-3,3.6),fill:true},{name:'Men',slot:2,pts:K.gauss(.6,1,-3,3.6),fill:true}],tableX:[-2,-1,0,.6,1,2,3],
    note:'The one robust cognitive gap: d ≈ 0.6, so the averages sit 0.6 standard deviations apart and most people overlap. It shrinks with practice (QJEP 2026). Curves drawn exactly from d ≈ 0.6.'});},
 show(){},hide(){}});

/* ================= the section's frame: a strip of views; where you are joins the Back history */
/* ================= Tests (plan Part 3): built from this section's own data ================= */
const TX=h=>{const d=document.createElement('div');d.innerHTML=h;return d.textContent.replace(/\s+/g,' ').trim();};
const first=s=>{s=String(s);const m=/\.\s/.exec(s);return m?s.slice(0,m.index+1):s;};
const pickN=(arr,n,not)=>{const a=arr.filter(x=>x!==not);for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]];}return a.slice(0,n);};
const mcQ=(q,right,pool,why)=>{const w=pickN([...new Set(pool)],3,right);return w.length<3?null:{q,opts:[right,...w],a:0,why};};
function mindMC(){const Q=[],G=Object.values(GRP);
  for(const g of G)Q.push(mcQ('Which part does this: '+g.job,g.t,G.map(x=>x.t)));
  CN.forEach((c,i)=>{Q.push(mcQ('Cranial nerve '+ROMAN[i]+' is called the…',c.t+' nerve',CN.map(x=>x.t+' nerve'),'Its job: '+c.job));Q.push(mcQ('Which cranial nerve: '+c.job,ROMAN[i]+' ('+c.t+')',CN.map((x,j)=>ROMAN[j]+' ('+x.t+')')));});
  for(const k in REG){const r=REG[k];Q.push(mcQ('How many '+r.t.toLowerCase()+' segments does the spinal cord have?',String(r.n),['1','5','8','12','3','7'],'Cervical 8, thoracic 12, lumbar 5, sacral 5, coccygeal 1: 31 pairs of spinal nerves.'));}
  const SC=STOPS.filter(s=>typeof s.clk==='function').map(s=>({t:s.t,c:TX(s.clk())}));for(const s of SC)Q.push(mcQ('When does this happen: '+s.t+'?',s.c,SC.map(x=>x.c),'Both clocks: after fertilization, and gestational age.'));
  for(const h of HONEST)Q.push(mcQ('What does the app say about '+TX(h.h)+'?',first(h.say),HONEST.map(x=>first(x.say))));
  for(const t of K.terms.get('t-mind')||[])Q.push(mcQ('What does "'+t.k+'" mean?',first(t.d),(K.terms.get('t-mind')||[]).map(x=>first(x.d))));
  return Q.filter(Boolean);}
function mindOrder(){return [{t:'Put these steps of the growing mind in order',items:STOPS.map(s=>s.t)},
  {t:'Put the regions of the spinal cord in order, from the neck down',items:Object.values(REG).map(r=>r.t)},
  {t:'Put these cranial nerves in order, from I to XII',items:CN.map((c,i)=>ROMAN[i]+' '+c.t)}];}
async function tqGo(id){await show(id);await new Promise(r=>setTimeout(r,300));}
function mindPick(){const Q=[],outer=['frontal','parietal','temporal','occipital','cerebellum'],deep=['hippocampus','thalamus','hypothalamus','midbrain','pons','basal','cc'];
  const m3q=(g,peel)=>({q:'Tap the '+GRP[g].t.replace(/ \(.*\)$/,'').toLowerCase(),ans:GRP[g].t,why:GRP[g].job,
    go:async()=>{await tqGo('mind3d');if(M3.objs.length){m3Pick(null);const sp=peel>4?(g==='cc'?.5:1):0;m3Split(sp,true);m3Peel(peel,true);const r=$q(M3.root,'#m3Peel'),q=$q(M3.root,'#m3Split');if(r)r.value=peel;if(q){q.value=sp;$q(M3.root,'#m3SplitTxt').textContent=sp>.98?'Open':sp?'Opening':'Closed';}}},ok:i=>i.g===g,show:()=>{const o=M3.objs.find(x=>x.g===g);if(o)m3Pick(o);}});
  outer.forEach(g=>Q.push(m3q(g,4)));deep.forEach(g=>Q.push(m3q(g,6)));
  const nsGo=mode=>async()=>{await tqGo('nerves');const b=$q(ROOT,`[data-seg="nsmode"] [data-v="${mode}"]`);if(b&&b.getAttribute('aria-pressed')!=='true')b.click();await new Promise(r=>setTimeout(r,300));};
  [6,2,4,9,10,1].forEach(i=>Q.push({q:'Tap cranial nerve '+ROMAN[i]+' ('+CN[i].t.toLowerCase()+')',ans:'Cranial nerve '+ROMAN[i]+', '+CN[i].t,why:CN[i].job,go:nsGo('cranial'),ok:x=>x.kind==='cn'&&x.cn===i,
    avail:()=>!NS.cn.length||(NS.cn[i]&&NS.cn[i].length),show:()=>{const o=NS.cn[i]&&NS.cn[i][0];if(o){nsSel(NS,o);nsCard(NS,o);}}}));
  ['C5','T6','L3','S2'].forEach(k=>Q.push({q:'Tap the '+k+' segment of the spinal cord',ans:k+' ('+segLong(k)+')',why:'Segments are named for the vertebrae near them: C (neck), T (chest), L (lower back), S (base).',go:nsGo('cord'),ok:x=>x.kind==='seg'&&x.k===k,
    show:()=>{const o=NS.objs.find(q=>q.kind==='seg'&&q.k===k);if(o){nsSel(NS,o);nsCard(NS,o);}}}));
  return Q.filter(q=>!q.avail||q.avail());}
VIEWS.push(K.testView({sec:'mind',name:'the mind and nervous system',mc:mindMC,order:mindOrder,pick:mindPick,backToTests:()=>show('tests')}));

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
