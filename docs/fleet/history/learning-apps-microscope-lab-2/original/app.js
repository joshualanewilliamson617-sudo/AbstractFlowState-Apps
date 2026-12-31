/* Microscope Lab 2 - app engine. Plain JavaScript, no build step. */
(function(){
"use strict";
var W=window,D=document;

/* ================= small helpers ================= */
function $(s,r){return (r||D).querySelector(s);}
function $$(s,r){return Array.prototype.slice.call((r||D).querySelectorAll(s));}
function arr(x){return Array.isArray(x)?x:[];}
function obj(x){return x&&typeof x==="object"&&!Array.isArray(x)?x:{};}
function esc(s){return String(s==null?"":s).replace(/[&<>"']/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;","\"":"&quot;","'":"&#39;"}[c];});}
function el(tag,attrs,html){var e=D.createElement(tag);if(attrs){for(var k in attrs){if(attrs[k]==null||attrs[k]===false)continue;if(k==="class")e.className=attrs[k];else if(k==="text")e.textContent=attrs[k];else if(k.slice(0,2)==="on"&&typeof attrs[k]==="function")e.addEventListener(k.slice(2),attrs[k]);else e.setAttribute(k,attrs[k]===true?"":attrs[k]);}}if(html!=null)e.innerHTML=html;return e;}
function btn(label,cls,fn,attrs){var b=el("button",Object.assign({type:"button",class:cls||"btn"},attrs||{}),label);if(fn)b.addEventListener("click",fn);return b;}
function clamp(v,a,b){return Math.max(a,Math.min(b,v));}
function lerp(a,b,t){return a+(b-a)*t;}
function smooth(a,b,x){var t=clamp((x-a)/(b-a),0,1);return t*t*(3-2*t);}
function shuffle(a){a=a.slice();for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1));var t=a[i];a[i]=a[j];a[j]=t;}return a;}
function hash(s){s=String(s);var h=2166136261;for(var i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619);}return h>>>0;}
function fmtNum(n,sig){if(!isFinite(n))return "–";var v=+n.toPrecision(sig||3);return v.toLocaleString("en-US",{maximumFractionDigits:6});}
/* length in micrometres -> readable */
function fmtUm(um,sig){if(!isFinite(um)||um<=0)return "–";sig=sig||3;
 if(um>=1000)return fmtNum(um/1000,sig)+" mm";if(um>=1)return fmtNum(um,sig)+" µm";if(um>=0.001)return fmtNum(um*1000,sig)+" nm";return fmtNum(um*1e6,sig)+" pm";}
function fmtM(m){return fmtUm(m*1e6);}
function niceLen(x){var p=Math.pow(10,Math.floor(Math.log10(x)));var f=x/p;var n=f>=5?5:f>=2?2:1;return n*p;}
var store={get:function(k,d){try{var v=W.localStorage.getItem(k);return v?JSON.parse(v):d;}catch(e){return d;}},
 set:function(k,v){try{W.localStorage.setItem(k,JSON.stringify(v));}catch(e){}}};
var reduceMotion=false;try{reduceMotion=W.matchMedia("(prefers-reduced-motion: reduce)").matches;}catch(e){}
var toastT=0;
function toast(msg,ms){var t=$("#toast");if(!t)return;t.textContent=msg;t.classList.remove("show");void t.offsetWidth;t.classList.add("show");clearTimeout(toastT);toastT=setTimeout(function(){t.classList.remove("show");},ms||3600);}
function imgTag(src,alt,attrs){return '<img src="'+esc(src)+'" alt="'+esc(alt||"")+'" loading="lazy" '+(attrs||"")+' onerror="this.style.display=\'none\'">';}
function safe(fn,where){try{return fn();}catch(e){if(W.console)console.error("Microscope Lab 2: "+where+" failed",e);return null;}}

/* ================= data ================= */
var ORIG=obj(W.ML_ORIG);
var REF=obj(W.ML_REF);
var PHOTOS=obj(ORIG.photos);

/* every scope id the app knows. mode: compound = turret eyepiece, stereo = zoom body eyepiece, screen = electron/probe screen */
var SC={
 stereo:{name:"Stereo microscope",fam:"light",mode:"stereo",resNm:5000},
 macro:{name:"Camera macro lens",fam:"light",mode:"stereo",resNm:8000},
 usb:{name:"USB digital microscope",fam:"light",mode:"stereo",resNm:3000},
 brightfield:{name:"Brightfield",fam:"light",mode:"compound"},
 darkfield:{name:"Darkfield",fam:"light",mode:"compound",dark:true},
 phase:{name:"Phase contrast",fam:"light",mode:"compound"},
 dic:{name:"DIC (Nomarski)",fam:"light",mode:"compound"},
 polarized:{name:"Polarized light",fam:"light",mode:"compound",dark:true},
 fluor:{name:"Fluorescence",fam:"light",mode:"compound",dark:true},
 confocal:{name:"Confocal",fam:"light",mode:"compound",dark:true,resFactor:0.72},
 lightsheet:{name:"Light-sheet",fam:"light",mode:"compound",dark:true},
 sted:{name:"STED",fam:"super",mode:"compound",dark:true,resNm:50},
 palm:{name:"PALM",fam:"super",mode:"compound",dark:true,resNm:20},
 storm:{name:"STORM",fam:"super",mode:"compound",dark:true,resNm:20},
 sem:{name:"Scanning electron (SEM)",fam:"electron",mode:"screen",resNm:1},
 esem:{name:"Environmental SEM",fam:"electron",mode:"screen",resNm:3},
 tem:{name:"Transmission electron (TEM)",fam:"electron",mode:"screen",resNm:0.1},
 cryoem:{name:"Cryo-electron (cryo-EM)",fam:"electron",mode:"screen",resNm:0.2},
 afm:{name:"Atomic force (AFM)",fam:"probe",mode:"screen",resNm:0.5},
 stm:{name:"Scanning tunnelling (STM)",fam:"probe",mode:"screen",resNm:0.1},
 drawing:{name:"Historic drawing",fam:"other",mode:"screen",resNm:2000}
};
var SC_ORDER=["stereo","macro","usb","brightfield","darkfield","phase","dic","polarized","fluor","confocal","lightsheet","sted","palm","storm","sem","esem","tem","cryoem","afm","stm","drawing"];
var FAM={light:"Light microscopes",super:"Super-resolution light",electron:"Electron microscopes",probe:"Scanning probe",other:"Other"};
/* names from the reference file win where present */
arr(REF.types).forEach(function(t){if(t&&t.id&&SC[t.id]&&t.name)SC[t.id].name=String(t.name);});
function scope(id){id=String(id||"").toLowerCase();return SC[id]||{name:id||"Unknown",fam:"other",mode:"screen",resNm:1};}
function normScope(id){id=String(id||"").toLowerCase().replace(/[^a-z]/g,"");
 var map={bright:"brightfield",dark:"darkfield",fluorescence:"fluor",fluorescent:"fluor",phasecontrast:"phase",polarised:"polarized",polarizing:"polarized",cryo:"cryoem",probe:"afm",camera:"macro"};
 return SC[id]?id:(map[id]||id||"brightfield");}

var GROUPS=[["reptiles","Reptile scales and skin"],["amphibians","Amphibian and salamander skin"],["insects","Insects"],["plants","Plants"],["human","Human and animal cells"],["blood","Blood"],["bacteria","Bacteria"],["protists","Protists"],["fungi","Fungi and moulds"],["pond","Pond life"],["crystals","Crystals"],["minerals","Minerals and rocks"],["fabrics","Fabrics and fibres"],["food","Food"],["viruses","Viruses"],["organelles","Inside the cell"],["molecules","Molecules and atoms"],["everyday","Everyday things"]];
var GROUPNAME={};GROUPS.forEach(function(g){GROUPNAME[g[0]]=g[1];});
function groupName(g){return GROUPNAME[g]||(g?String(g).charAt(0).toUpperCase()+String(g).slice(1):"Other");}

function normView(v){if(!v||!v.img||!(+v.fovUm>0))return null;var o=Object.assign({},v);o.scope=normScope(v.scope);o.fovUm=+v.fovUm;o.credit=obj(v.credit);return o;}
var SLIDES=[],SLIDE={};
(function(){
 function add(s){if(!s||!s.id)return;var views=arr(s.views).map(normView).filter(Boolean);
  var cur=SLIDE[s.id];
  if(cur){views.forEach(function(v){if(!cur.views.some(function(w){return w.img===v.img;}))cur.views.push(v);});
   ["name","group","size","sizeUm","blurb"].forEach(function(k){if(cur[k]==null&&s[k]!=null)cur[k]=s[k];});return;}
  var c=Object.assign({},s,{views:views});c.group=String(c.group||"everyday").toLowerCase();c.name=c.name||c.id;SLIDE[s.id]=c;SLIDES.push(c);}
 arr(W.ML_SLIDES_ORIG).forEach(function(s){safe(function(){add(s);},"slide "+(s&&s.id));});
 arr(W.ML_SLIDES_NEW).forEach(function(s){safe(function(){add(s);},"new slide "+(s&&s.id));});
 SLIDES=SLIDES.filter(function(s){return s.views.length;});
 var gi={};GROUPS.forEach(function(g,i){gi[g[0]]=i;});
 SLIDES.forEach(function(s,i){s._i=i;});
 SLIDES.sort(function(a,b){var x=(gi[a.group]!=null?gi[a.group]:99)-(gi[b.group]!=null?gi[b.group]:99);return x||a._i-b._i;});
 SLIDE={};SLIDES.forEach(function(s){SLIDE[s.id]=s;});
})();
function slideScopes(s){var seen={},out=[];s.views.forEach(function(v){if(!seen[v.scope]){seen[v.scope]=1;out.push(v.scope);}});return out;}
function slideThumb(s){var light=s.views.filter(function(v){return scope(v.scope).fam==="light";});return (light[0]||s.views[0]).img;}
function slideForImg(img){for(var i=0;i<SLIDES.length;i++){for(var j=0;j<SLIDES[i].views.length;j++){if(SLIDES[i].views[j].img===img)return SLIDES[i];}}return null;}

function cleanChain(c){if(!c||!arr(c.steps).length)return null;var steps=arr(c.steps).filter(function(s){return s&&s.img&&+s.fovUm>0;}).map(function(s){var o=Object.assign({},s);o.fovUm=+s.fovUm;o.scope=normScope(s.scope);o.x=isFinite(+s.x)?+s.x:0.5;o.y=isFinite(+s.y)?+s.y:0.5;return o;});
 steps.sort(function(a,b){return b.fovUm-a.fovUm;});if(steps.length<1)return null;return {id:c.id||("chain"+hash(c.name)),name:c.name||"Zoom journey",steps:steps};}
var CHAINS=arr(W.ML_CHAINS).concat(arr(W.ML_CHAINS_NEW)).map(function(c){return safe(function(){return cleanChain(c);},"chain");}).filter(Boolean);

/* natural image sizes */
var NAT={},NATQ={};
function loadNat(src,cb){if(NAT[src]){cb&&cb(NAT[src]);return;}if(NATQ[src]){if(cb)NATQ[src].push(cb);return;}NATQ[src]=cb?[cb]:[];
 var im=new Image();im.onload=function(){NAT[src]={w:im.naturalWidth||1,h:im.naturalHeight||1};var q=NATQ[src];delete NATQ[src];q.forEach(function(f){safe(function(){f(NAT[src]);},"image callback");});};
 im.onerror=function(){NAT[src]={w:1,h:1,bad:true};var q=NATQ[src];delete NATQ[src];q.forEach(function(f){safe(function(){f(NAT[src]);},"image callback");});};im.src=src;}

/* ================= field view: round eyepiece or rectangular screen ================= */
/* set({layers:[{view,fx,fy,opacity,blur}], fieldUm, bg, bright, contrast, sat, tint, vig, dark, note, scale}) */
function FieldView(host,shape,opts){
 opts=opts||{};
 var root=el("div",{class:"fv "+(shape||"round"),role:"img","aria-label":opts.label||"Microscope view"});
 var layer=el("div",{class:"fv-layer"}),bg=el("div",{class:"fv-bg"});layer.append(bg);
 var imgs=[];
 var tint=el("div",{class:"fv-tint"}),vig=el("div",{class:"fv-vig"}),dark=el("div",{class:"fv-dark"}),scan=el("div",{class:"fv-scan"});
 var scale=el("div",{class:"fv-scale","aria-hidden":"true"},"<i></i><span></span>"),note=el("div",{class:"fv-note"});
 root.append(layer,tint,vig,dark,scan,scale,note);host.innerHTML="";host.append(root);
 var st={layers:[],fieldUm:100};var raf=0;
 function img(i){while(imgs.length<=i){var m=el("img",{alt:"",draggable:"false"});m.addEventListener("error",function(){this.style.visibility="hidden";});layer.append(m);imgs.push(m);}return imgs[i];}
 function render(){raf=0;var Dw=root.clientWidth,Dh=root.clientHeight;if(!Dw||!Dh)return;
  var F=st.fieldUm,k=Dw/F;bg.style.background=st.bg||"#000";
  var L=st.layers||[];
  for(var i=0;i<Math.max(L.length,imgs.length);i++){var m=img(i),ly=L[i];
   if(!ly||!ly.view){m.style.display="none";continue;}
   var v=ly.view,n=NAT[v.img];
   if(!n){m.style.display="none";loadNat(v.img,function(){schedule();});continue;}
   if(m.getAttribute("src")!==v.img){m.style.visibility="";m.src=v.img;}
   m.alt=ly.alt||"";m.style.display="block";
   var wpx=v.fovUm*k,s=wpx/n.w,hpx=n.h*s;
   var left=Dw/2-(ly.fx==null?0.5:ly.fx)*wpx,top=Dh/2-(ly.fy==null?0.5:ly.fy)*hpx;
   m.style.width=n.w+"px";m.style.height=n.h+"px";
   m.style.transform="translate("+left.toFixed(2)+"px,"+top.toFixed(2)+"px) scale("+s.toPrecision(6)+")";
   var bl=Math.max(0,ly.blur||0)+Math.max(0,ly.blurFrac||0)*Dw;m.style.filter=bl>0.05?"blur("+Math.min(bl/s,400).toFixed(3)+"px)":"none";
   m.style.opacity=ly.opacity==null?1:ly.opacity;}
  layer.style.filter="brightness("+(st.bright==null?1:st.bright).toFixed(3)+") contrast("+(st.contrast==null?1:st.contrast).toFixed(3)+") saturate("+(st.sat==null?1:st.sat).toFixed(3)+")";
  tint.style.background=st.tint||"transparent";
  vig.style.background=st.vig||"none";
  dark.style.opacity=st.dark||0;
  if(st.scale!==false&&F>0){var len=niceLen(F*0.22),px=len*k;scale.style.display="";scale.firstChild.style.width=px.toFixed(1)+"px";scale.lastChild.textContent=fmtUm(len,2);}else scale.style.display="none";
  note.textContent=st.note||"";}
 function schedule(){if(!raf)raf=requestAnimationFrame(render);}
 function set(s){st=s;schedule();}
 /* pointer: pan, pinch, wheel */
 var pts={},last=null,pinch=null;
 root.addEventListener("pointerdown",function(e){if(e.target.closest&&e.target.closest("button"))return;pts[e.pointerId]={x:e.clientX,y:e.clientY};try{root.setPointerCapture(e.pointerId);}catch(_){}root.style.cursor="grabbing";
  var ids=Object.keys(pts);if(ids.length===2){var a=pts[ids[0]],b=pts[ids[1]];pinch=Math.hypot(a.x-b.x,a.y-b.y);}});
 root.addEventListener("pointermove",function(e){var p=pts[e.pointerId];if(!p)return;var ids=Object.keys(pts);
  if(ids.length>=2&&opts.onZoom){p.x=e.clientX;p.y=e.clientY;var a=pts[ids[0]],b=pts[ids[1]],d=Math.hypot(a.x-b.x,a.y-b.y);if(pinch&&d>0){opts.onZoom(d/pinch);}pinch=d;return;}
  var dx=e.clientX-p.x,dy=e.clientY-p.y;p.x=e.clientX;p.y=e.clientY;if(opts.onPan&&root.clientWidth){var k=root.clientWidth/st.fieldUm;opts.onPan(-dx/k,-dy/k);}});
 function up(e){delete pts[e.pointerId];if(Object.keys(pts).length<2)pinch=null;root.style.cursor="";}
 root.addEventListener("pointerup",up);root.addEventListener("pointercancel",up);
 if(opts.onZoom)root.addEventListener("wheel",function(e){e.preventDefault();opts.onZoom(Math.exp(-e.deltaY*0.0015));},{passive:false});
 if(W.ResizeObserver){new ResizeObserver(schedule).observe(root);}else W.addEventListener("resize",schedule);
 function scanAnim(){if(reduceMotion)return;var t0=performance.now(),dur=900;scan.style.opacity=1;layer.style.clipPath="inset(0 0 100% 0)";
  function f(now){var t=clamp((now-t0)/dur,0,1);layer.style.clipPath="inset(0 0 "+((1-t)*100).toFixed(1)+"% 0)";scan.style.top=(t*100).toFixed(1)+"%";if(t<1)requestAnimationFrame(f);else{scan.style.opacity=0;layer.style.clipPath="";}}requestAnimationFrame(f);}
 return {root:root,set:set,render:render,schedule:schedule,scan:scanAnim,state:function(){return st;}};
}
/* fraction of a photo at the field centre, from a µm offset (cx,cy) from the photo centre */
function fracOf(v,cx,cy){var n=NAT[v.img]||{w:1,h:1};var hUm=v.fovUm*n.h/n.w;return {fx:0.5+cx/v.fovUm,fy:0.5+cy/hUm,hUm:hUm};}
function photoH(v){var n=NAT[v.img];return n?v.fovUm*n.h/n.w:v.fovUm*0.75;}

/* ================= routing and navigation ================= */
var VIEWS=[
 {id:"bench",t:"Microscope",d:"The compound microscope",g:"Use"},
 {id:"zoom",t:"Electronic zoom",d:"Millimetres to atoms",g:"Use"},
 {id:"library",t:"Slides",d:"The slide library",g:"Use"},
 {id:"lab",t:"Experiments",d:"Hands-on tests",g:"Use"},
 {id:"prep",t:"Slide prep lab",d:"Make a slide",g:"Use"},
 {id:"learn",t:"Course",d:"Lessons in order",g:"Learn"},
 {id:"exam",t:"Quizzes and exam",d:"Test yourself",g:"Learn"},
 {id:"types",t:"Microscope types",d:"How each one works",g:"Learn"},
 {id:"parts",t:"Parts",d:"Tap the diagram",g:"Learn"},
 {id:"limits",t:"What each can see",d:"Strengths and limits",g:"Learn"},
 {id:"ladder",t:"Zoom ladder",d:"Step by step",g:"Size"},
 {id:"scale",t:"Size ruler",d:"Units and sizes",g:"Size"},
 {id:"history",t:"History",d:"Timeline",g:"More"},
 {id:"glossary",t:"Glossary",d:"Words A to Z",g:"More"},
 {id:"careers",t:"Careers",d:"Jobs with microscopes",g:"More"},
 {id:"credits",t:"Photo credits",d:"Every photo and source",g:"More"}
];
var VIEW={};VIEWS.forEach(function(v){VIEW[v.id]=v;});
var ALIAS={experiments:"lab",microscope:"bench",slides:"library",course:"learn"};
var inited={},onShow={},initFns={};
var curView=null;
function route(){var h=(location.hash||"").replace(/^#/,"");h=ALIAS[h]||h;if(!VIEW[h])h="bench";
 if(h!==curView){curView=h;
  VIEWS.forEach(function(v){var s=$("#v-"+v.id);if(s)s.classList.toggle("on",v.id===h);});
  $$("#tabs a").forEach(function(a){var on=a.dataset.v===h;a.classList.toggle("on",on);if(on){a.setAttribute("aria-current","page");safe(function(){a.scrollIntoView({block:"nearest",inline:"nearest"});},"tab scroll");}else a.removeAttribute("aria-current");});
  var vn=$("#viewName");if(vn)vn.textContent=h==="bench"?"":VIEW[h].t;
  D.title=(h==="bench"?"":VIEW[h].t+" - ")+"Microscope Lab 2";
  if(!inited[h]&&initFns[h]){inited[h]=true;safe(initFns[h],"view "+h);}
  if(onShow[h])safe(onShow[h],"show "+h);
  W.scrollTo(0,0);}
}
function go(id){if(location.hash==="#"+id)route();else location.hash=id;}
function buildNav(){var t=$("#tabs");if(!t)return;t.innerHTML="";VIEWS.forEach(function(v){t.append(el("a",{href:"#"+v.id,"data-v":v.id},esc(v.t)));});}

/* menu sheet with every view and the colour theme */
function applyTheme(){var t=store.get("ml2-theme","auto");if(t==="dark"||t==="light")D.documentElement.setAttribute("data-theme",t);else D.documentElement.removeAttribute("data-theme");}
var openSheetEl=null,lastFocus=null;
function openSheet(title,build,label){closeSheet();lastFocus=D.activeElement;
 var scrim=el("div",{class:"scrim"}),sh=el("div",{class:"sheet",role:"dialog","aria-modal":"true","aria-label":label||title});
 var head=el("div",{class:"sheet-head"},"<h2>"+esc(title)+"</h2>");var c=btn("Close","iconbtn",closeSheet);head.append(c);sh.append(head);
 var body=el("div");sh.append(body);scrim.append(sh);D.body.append(scrim);openSheetEl=scrim;
 scrim.addEventListener("click",function(e){if(e.target===scrim)closeSheet();});
 build(body);setTimeout(function(){c.focus();},30);return body;}
function closeSheet(){if(openSheetEl){openSheetEl.remove();openSheetEl=null;if(lastFocus&&lastFocus.focus)safe(function(){lastFocus.focus();},"focus");}}
D.addEventListener("keydown",function(e){if(e.key==="Escape"&&openSheetEl)closeSheet();
 if(e.key==="Tab"&&openSheetEl){var f=$$("button,a[href],input,select,[tabindex='0']",openSheetEl).filter(function(x){return x.offsetParent!==null;});if(!f.length)return;var a=f[0],z=f[f.length-1];
  if(e.shiftKey&&D.activeElement===a){e.preventDefault();z.focus();}else if(!e.shiftKey&&D.activeElement===z){e.preventDefault();a.focus();}}});
function openMenu(){openSheet("Menu",function(b){var groups={};VIEWS.forEach(function(v){(groups[v.g]=groups[v.g]||[]).push(v);});
 var names={Use:"Use the microscope",Learn:"Learn",Size:"Size and scale",More:"More"};
 Object.keys(groups).forEach(function(g){var sec=el("div",{class:"menu-group"},"<h3>"+names[g]+"</h3>");var grid=el("div",{class:"menu-grid"});
  groups[g].forEach(function(v){var a=el("a",{href:"#"+v.id,class:v.id===curView?"on":""},esc(v.t)+"<small>"+esc(v.d)+"</small>");a.addEventListener("click",function(){closeSheet();});grid.append(a);});sec.append(grid);b.append(sec);});
 var th=el("div",{class:"menu-group"},"<h3>Colour theme</h3>");var seg=el("div",{class:"seg",role:"group","aria-label":"Colour theme"});var cur=store.get("ml2-theme","auto");
 [["auto","Match device"],["dark","Dark"],["light","Light"]].forEach(function(o){var bb=btn(o[1],o[0]===cur?"on":"",function(){store.set("ml2-theme",o[0]);applyTheme();$$("button",seg).forEach(function(x){x.classList.toggle("on",x===bb);});});seg.append(bb);});th.append(seg);b.append(th);
},"Menu: all sections");}

/* ================= the bench: compound microscope ================= */
var OBJ=[
 {m:4,na:0.10,col:"#d23b2f",name:"scanning",dof:50,parf:0,crash:null},
 {m:10,na:0.25,col:"#e8c22a",name:"low power",dof:8,parf:3,crash:null},
 {m:40,na:0.65,col:"#2f6fd6",name:"high dry",dof:1,parf:1.5,crash:220},
 {m:100,na:1.25,col:"#f2f2f2",name:"oil immersion",dof:0.4,parf:-0.6,crash:110}];
var EYEFN={10:20,15:16};
var LAMBDA={none:550,blue:470,green:530,daylight:550};
var TINT={none:"#fff0d8",blue:"#bcd5ff",green:"#cdeec4",daylight:"#f3f7ff"};
var B=Object.assign({slide:null,type:null,obj:0,eye:10,sx:0,sy:0,zc:null,zf:0,lamp:true,dim:60,filt:"none",cond:100,iris:70,fdia:100,oil:false,oil40:false,crashed:false,zv:0,sv:0,sb:100,sct:100,sf:12,panel:"focus",hint:false},obj(store.get("ml2-bench",{})));
var freshBench=!store.get("ml2-bench",null);if(freshBench)B.obj=1;
if(!SLIDE[B.slide])B.slide=(SLIDE["frog-skin-section"]||SLIDES[0]||{}).id||null;
B.obj=clamp(+B.obj||0,0,3);if(!EYEFN[B.eye])B.eye=10;
var benchFV=null,benchRaf=0,saveT=0,lastView=null,lastMode=null;
function save(){clearTimeout(saveT);saveT=setTimeout(function(){store.set("ml2-bench",B);},250);}
function curSlide(){return SLIDE[B.slide]||null;}
function trueFocus(s){return 1800+(hash(s?s.id:"x")%121)-60;}
function zNow(){return B.zc+B.zf;}
function defaultType(s){var sc=slideScopes(s);var pref=["brightfield","phase","darkfield","dic","fluor","confocal","polarized","lightsheet","sted","palm","storm","stereo","macro","usb","sem","esem","tem","cryoem","afm","stm","drawing"];
 for(var i=0;i<pref.length;i++)if(sc.indexOf(pref[i])>=0)return pref[i];return sc[0];}
function viewsOf(s,t){return s?s.views.filter(function(v){return v.scope===t;}):[];}
function modeOf(t){return scope(t).mode;}
function setSlide(id,keepType){var s=SLIDE[id];if(!s)return;B.slide=id;B.sx=0;B.sy=0;B.crashed=false;
 if(!keepType||viewsOf(s,B.type).length===0)B.type=defaultType(s);
 var tfS=trueFocus(s)+((OBJ[B.obj]&&OBJ[B.obj].parf)||0);B.zc=clamp(Math.round(tfS/50)*50,0,4000);B.zf=clamp(Math.round(tfS-B.zc),-100,100);
 B.zv=0;B.sv=0;fitStereo();lastView=null;save();if(inited.bench)benchAll();}
/* stereo: start with the zoom body set so the photo nearly fills the field */
function fitStereo(){var s=curSlide();if(!s||modeOf(B.type)!=="stereo")return;var vs=viewsOf(s,B.type);if(!vs.length)return;
 var w=0;vs.forEach(function(v){if(v.fovUm>w)w=v.fovUm;});var zoom=22000/(w*1.1);B.zv=Math.round(clamp(1000*Math.log(zoom/0.7)/Math.log(4.5/0.7),0,1000));}
if(curSlide()&&!viewsOf(curSlide(),B.type).length)B.type=defaultType(curSlide());
if(B.zc==null){var tf0=trueFocus(curSlide());B.zc=Math.round(tf0/50)*50;B.zf=Math.round(tf0-B.zc+OBJ[B.obj].parf);}

/* choose the photo that covers the field */
function pickView(cands,F){if(!cands.length)return null;var cover=cands.filter(function(v){return v.fovUm>=F;});
 if(cover.length)return cover.reduce(function(a,b){return b.fovUm<a.fovUm?b:a;});return cands.reduce(function(a,b){return b.fovUm>a.fovUm?b:a;});}

/* everything the bench shows, worked out from the state */
function benchCompute(){var s=curSlide();var r={s:s,warn:[]};if(!s)return r;var t=B.type,sc=scope(t),mode=sc.mode;r.mode=mode;r.sc=sc;
 var cands=viewsOf(s,t);
 if(mode==="compound"){var o=OBJ[B.obj],F=EYEFN[B.eye]*1000/o.m;r.F=F;r.o=o;
  var v=pickView(cands,F);
  if(B.obj===0&&v&&v.fovUm<F){var extra=s.views.filter(function(w){return w.scope==="stereo"||w.scope==="macro";});var v2=pickView(extra,F);if(v2&&v2.fovUm>=F)v=v2;}
  r.view=v;var lam=LAMBDA[B.filt]||550,irisF=B.iris/100;
  var oilOK=B.obj!==3||B.oil,na=o.na;if(!oilOK)na=0.6;
  var dnm;if(sc.resNm)dnm=sc.resNm;else dnm=1.22*lam/(na*(1+irisF))*(sc.resFactor||1);
  r.lam=lam;r.na=na;r.dnm=dnm;r.oilOK=oilOK;r.irisF=irisF;
  r.mag=B.eye+"× eyepiece × "+o.m+"× objective = "+(B.eye*o.m).toLocaleString("en-US")+"×";
  r.fov="Field of view: "+fmtNum(F/1000,3)+" mm ("+Math.round(F).toLocaleString("en-US")+" µm) across";
  var base=0.61*lam/(oilOK?o.na:na);
  if(sc.resNm)r.res=sc.name+" beats the light limit: finest detail about "+fmtUm(dnm/1000,2)+".";
  else r.res="Resolution: d = 0.61 × "+lam+" nm ÷ "+(oilOK?o.na:na).toFixed(2)+" = "+Math.round(base)+" nm"+(irisF<0.95?". With the iris at "+B.iris+"% it is about "+Math.round(dnm)+" nm":"")+(B.obj===3?(oilOK?" (oil in place, NA 1.25)":" (no oil: the lens cannot use its full NA 1.25)"):"");
  /* focus */
  var tf=trueFocus(s)+o.parf,dz=zNow()-tf;var dof=o.dof*(1+(1-irisF)*1.2);r.dz=dz;r.dof=dof;
  if(o.crash!=null&&dz>o.crash)B.crashed=true;
  var fb=Math.abs(dz)<=dof*0.5?0:Math.min(30,(Math.abs(dz)/dof-0.5)*2.4);
  /* detail limit */
  var Dw=benchFV?benchFV.root.clientWidth:320;var db=0,empty=false,cover="";
  if(v){var n=NAT[v.img];var pp=n?v.fovUm/n.w:0;var resUm=dnm/1000;db=Math.max(0,resUm-2*pp)/F*Dw*0.5;
   if(n&&(Dw/F)*pp>3.2)empty=true;if(v.fovUm<F*0.98)cover="Photo covers "+fmtUm(v.fovUm,3)+" of the "+fmtUm(F,3)+" field";}
  var extraBlur=0,contrast=0.85+(1-irisF)*0.7,bright=(0.2+1.3*B.dim/100)*(0.35+0.65*B.cond/100)*(0.5+0.5*irisF);
  if(!oilOK){bright*=0.5;extraBlur+=2.5;r.warn.push("No immersion oil: the 100× image is dim and blurry. Add a drop of oil.");}
  if(B.oil40&&B.obj===2){extraBlur+=3.5;contrast*=0.65;r.warn.push("Oil is smeared on the 40× dry lens. Clean the lenses.");}
  r.blur=Math.sqrt(fb*fb+db*db+extraBlur*extraBlur);r.fb=fb;r.bright=bright;r.contrast=contrast;r.empty=empty;r.cover=cover;
  var condA=(1-B.cond/100)*0.75;
  var vg=[];if(B.fdia<100)vg.push("radial-gradient(circle closest-side,transparent "+(B.fdia*0.98).toFixed(1)+"%,#000 "+(B.fdia*0.98+1.2).toFixed(1)+"%)");
  if(condA>0.02)vg.push("radial-gradient(circle at 38% 34%,transparent 18%,rgba(0,0,0,"+condA.toFixed(2)+") 80%)");
  r.vig=vg.join(",")||"none";r.bg=sc.dark?"#000":"#efeee6";r.tint=TINT[B.filt];r.dark=B.lamp?0:1;
  if(!B.lamp)r.warn.push("The lamp is off.");
  if(sc.dark)r.tint=B.filt==="none"?"transparent":TINT[B.filt];
 }else if(mode==="stereo"){var zoom=0.7*Math.pow(4.5/0.7,B.zv/1000);var F2=22000/zoom;r.F=F2;r.zoom=zoom;
  var v3=pickView(cands,F2);r.view=v3;var na2=0.022*zoom,lam2=LAMBDA[B.filt]||550;var d2=Math.max(0.61*lam2/na2,0);r.dnm=d2;
  r.mag="10× eyepiece × "+zoom.toFixed(1)+"× zoom = "+Math.round(10*zoom)+"×";
  r.fov="Field of view: "+fmtNum(F2/1000,3)+" mm across";
  r.res="Finest detail about "+fmtUm(d2/1000,2)+" (stereo lenses gather a narrow cone of light, NA about "+na2.toFixed(2)+")";
  var tf2=trueFocus(s),dz2=zNow()-tf2,dof2=300/zoom;r.dz=dz2;r.dof=dof2;var fb2=Math.abs(dz2)<=dof2*0.5?0:Math.min(30,(Math.abs(dz2)/dof2-0.5)*2.4);
  var Dw2=benchFV?benchFV.root.clientWidth:320,db2=0,empty2=false,cover2="";
  if(v3){var n3=NAT[v3.img],pp3=n3?v3.fovUm/n3.w:0;db2=Math.max(0,d2/1000-2*pp3)/F2*Dw2*0.5;if(n3&&(Dw2/F2)*pp3>3.2)empty2=true;if(v3.fovUm<F2*0.98)cover2="Photo covers "+fmtUm(v3.fovUm,3)+" of the "+fmtUm(F2,3)+" field";}
  r.blur=Math.sqrt(fb2*fb2+db2*db2);r.fb=fb2;r.empty=empty2;r.cover=cover2;r.bright=(0.2+1.3*B.dim/100);r.contrast=1;r.vig="none";r.bg="#202326";r.tint=TINT[B.filt];r.dark=B.lamp?0:1;
  if(!B.lamp)r.warn.push("The lamp is off.");
 }else{var maxF=Math.max.apply(null,cands.map(function(v){return v.fovUm;}).concat([1e-6])),minF=Math.min.apply(null,cands.map(function(v){return v.fovUm;}).concat([maxF]))/8;
  var F3=maxF*Math.pow(minF/maxF,B.sv/1000);r.F=F3;var v4=pickView(cands,F3);r.view=v4;
  r.mag="Magnification about "+fmtNum(127000/F3,2)+"× (on a 12.7 cm wide screen)";
  r.fov="Field width: "+fmtUm(F3,3);
  r.res=sc.name+": finest detail about "+fmtUm((sc.resNm||1)/1000,2)+(sc.fam==="probe"?". The picture is a height map traced by a needle tip.":sc.fam==="electron"?". Electrons carry no colour, so any colour was added afterwards.":"");
  var empty3=false,cover3="";if(v4){var n4=NAT[v4.img];var Dw3=benchFV?benchFV.root.clientWidth:320;if(n4&&(Dw3/F3)*(v4.fovUm/n4.w)>3.2)empty3=true;if(v4.fovUm<F3*0.98)cover3="Photo covers "+fmtUm(v4.fovUm,3)+" of the "+fmtUm(F3,3)+" field";}
  r.empty=empty3;r.cover=cover3;r.blur=sc.fam==="electron"?Math.abs(B.sf)/50*7:0;r.bright=B.sb/100;r.contrast=B.sct/100;r.vig="none";r.bg="#000";r.tint="transparent";r.dark=0;
 }
 return r;}

function benchRender(){benchRaf=0;var r=benchCompute();_lastR=r;if(!r.s||!benchFV)return;syncOil();
 var v=r.view,cx=B.sx,cy=B.sy;
 if(v){/* keep the slide in reach */var hU=photoH(v);var limX=Math.max(0,(v.fovUm-r.F)/2)+Math.min(r.F,v.fovUm)*0.45,limY=Math.max(0,(hU-r.F)/2)+Math.min(r.F,hU)*0.45;B.sx=cx=clamp(cx,-limX,limX);B.sy=cy=clamp(cy,-limY,limY);}
 var fr=v?fracOf(v,cx,cy):{fx:.5,fy:.5};
 var note=B.crashed?"":(r.empty?"Empty magnification: the photo has no finer detail here":r.cover);
 benchFV.set({layers:v?[{view:v,fx:fr.fx,fy:fr.fy,blur:r.blur,alt:r.s.name+", "+scope(v.scope).name}]:[],fieldUm:r.F,bg:r.bg,bright:r.bright,contrast:r.contrast,tint:r.tint,vig:r.vig,dark:r.dark,note:note,scale:B.lamp||r.mode==="screen"});
 benchFV.root.setAttribute("aria-label",(r.mode==="screen"?"Screen":"Eyepiece view")+": "+r.s.name+(v?", "+scope(v.scope).name+" photo":"")+". "+(r.fb>2?"Out of focus.":"In focus."));
 /* readouts */
 $("#rMag").textContent=r.mag||"";$("#rFov").textContent=r.fov||"";$("#rRes").textContent=r.res||"";$("#rWarn").textContent=r.warn.join(" ");
 crashOverlay();
 /* view changed: info and scan */
 var key=(v&&v.img)+"|"+B.type;if(key!==lastView){lastView=key;if(r.mode==="screen"&&inited.bench&&benchFV)benchFV.scan();renderInfo(r);}
 updateFocusText(r);syncStage();}
function benchSchedule(){if(!benchRaf)benchRaf=requestAnimationFrame(function(){safe(benchRender,"bench render");});save();}

function crashOverlay(){var root=benchFV.root,c=$(".fv-crash",root);if(!B.crashed){if(c)c.remove();return;}
 if(c)return;c=el("div",{class:"fv-crash",role:"alert"},'<svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><path d="M50 50 L18 22 M50 50 L80 15 M50 50 L92 58 M50 50 L60 92 M50 50 L12 70 M50 50 L35 8 M34 36 L22 42 M66 32 L74 40 M70 54 L78 70 M42 66 L30 78" stroke="#fff" stroke-width=".6" fill="none" opacity=".85"/></svg><p><b>Crack.</b> The '+OBJ[B.obj].m+'× lens hit the slide. At high power use only the fine knob, and never raise the stage while looking from the side of the eyepiece.</p>');
 c.append(btn("New slide, stage lowered","btn primary",function(){B.crashed=false;B.zc=Math.round((trueFocus(curSlide())-300)/50)*50;B.zf=0;B.obj=0;turretSet&&turretSet(0,true);toast("Fresh slide on the stage. Start again at 4× and focus with the coarse knob.");benchAll();}));root.append(c);}

/* ---------- turret (revolving nosepiece) ---------- */
var turretSet=null,turretAngle=0;
function buildTurret(host){var C=120,R=58;var s='<svg class="turret" viewBox="0 0 240 272" role="group" aria-label="Revolving nosepiece. Tap a lens or swipe to turn it." id="turretSvg"><defs>'+
 '<radialGradient id="tBase" cx="45%" cy="40%" r="70%"><stop offset="0" stop-color="#4a5056"/><stop offset=".75" stop-color="#1d2124"/><stop offset="1" stop-color="#0c0e10"/></radialGradient>'+
 '<linearGradient id="tChrome" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f1f3f5"/><stop offset=".45" stop-color="#a9b1b8"/><stop offset=".55" stop-color="#d7dde1"/><stop offset="1" stop-color="#6c747b"/></linearGradient>'+
 '<radialGradient id="tGlass" cx="40%" cy="35%" r="70%"><stop offset="0" stop-color="#5d7488"/><stop offset=".5" stop-color="#1b2631"/><stop offset="1" stop-color="#04070a"/></radialGradient></defs>'+
 '<g id="tRot" style="transform-origin:120px 120px;transition:transform .55s cubic-bezier(.3,1.45,.55,1)">'+
 '<circle cx="120" cy="120" r="110" fill="url(#tBase)" stroke="#050607" stroke-width="2"/>';
 for(var i=0;i<72;i++){var a=i*5*Math.PI/180;s+='<line x1="'+(C+104*Math.cos(a)).toFixed(1)+'" y1="'+(C+104*Math.sin(a)).toFixed(1)+'" x2="'+(C+110*Math.cos(a)).toFixed(1)+'" y2="'+(C+110*Math.sin(a)).toFixed(1)+'" stroke="#6b737a" stroke-width="1.4"/>';}
 s+='<circle cx="120" cy="120" r="16" fill="url(#tChrome)" stroke="#0007"/>';
 OBJ.forEach(function(o,i){var th=(90+i*90)*Math.PI/180,x=C+R*Math.cos(th),y=C+R*Math.sin(th),lx=C+90*Math.cos(th),ly=C+90*Math.sin(th);
  s+='<g class="lens" data-i="'+i+'" role="button" tabindex="0" aria-label="'+o.m+'× objective, '+o.name+', NA '+o.na.toFixed(2)+'">'+
  '<circle class="ring-focus" cx="'+x.toFixed(1)+'" cy="'+y.toFixed(1)+'" r="33" fill="none" stroke="none"/>'+
  '<circle cx="'+x.toFixed(1)+'" cy="'+y.toFixed(1)+'" r="28" fill="url(#tChrome)" stroke="#111" stroke-width="1.2"/>'+
  '<circle cx="'+x.toFixed(1)+'" cy="'+y.toFixed(1)+'" r="21.5" fill="none" stroke="'+o.col+'" stroke-width="5"/>'+
  (i===3?'<circle cx="'+x.toFixed(1)+'" cy="'+y.toFixed(1)+'" r="17.5" fill="none" stroke="#111" stroke-width="2"/>':'')+
  '<circle cx="'+x.toFixed(1)+'" cy="'+y.toFixed(1)+'" r="'+(15-i*2)+'" fill="url(#tGlass)"/>'+
  '<ellipse cx="'+(x-4).toFixed(1)+'" cy="'+(y-5).toFixed(1)+'" rx="3.2" ry="2" fill="#fff" opacity=".55"/>'+
  '<g class="lab" style="transform-origin:'+lx.toFixed(1)+'px '+ly.toFixed(1)+'px;transition:transform .55s cubic-bezier(.3,1.45,.55,1)"><rect x="'+(lx-17).toFixed(1)+'" y="'+(ly-10).toFixed(1)+'" width="34" height="20" rx="6" fill="#0b0d0f" stroke="'+o.col+'" stroke-width="1.5"/><text x="'+lx.toFixed(1)+'" y="'+(ly+5).toFixed(1)+'" text-anchor="middle" font-family="IBM Plex Mono,monospace" font-size="14" font-weight="500" fill="#fff">'+o.m+'×</text></g></g>';});
 s+='</g><path d="M120 236 l-9 13 h18z" fill="var(--lamp)"/><text x="120" y="267" text-anchor="middle" font-size="13" fill="var(--mute)" font-family="IBM Plex Sans,sans-serif" aria-hidden="true">in the light path</text></svg>';
 host.innerHTML=s;var svg=$("#turretSvg",host),rot=$("#tRot",host);
 function apply(){rot.style.transform="rotate("+turretAngle+"deg)";$$(".lab",host).forEach(function(l){l.style.transform="rotate("+(-turretAngle)+"deg)";});
  $$(".lens",host).forEach(function(l){l.setAttribute("aria-pressed",+l.dataset.i===B.obj?"true":"false");});}
 turretSet=function(i,instant){var target=-i*90,diff=((target-turretAngle)%360+540)%360-180;turretAngle+=diff;
  if(instant){rot.style.transition="none";$$(".lab",host).forEach(function(l){l.style.transition="none";});}apply();
  if(instant){void rot.getBoundingClientRect();rot.style.transition="";$$(".lab",host).forEach(function(l){l.style.transition="";});}};
 turretAngle=-B.obj*90;apply();
 function pick(i){i=(i+4)%4;if(i===B.obj)return;changeObj(i);svg.classList.remove("bump");void svg.getBoundingClientRect();svg.classList.add("bump");}
 $$(".lens",host).forEach(function(l){l.addEventListener("keydown",function(e){if(e.key==="Enter"||e.key===" "){e.preventDefault();pick(+l.dataset.i);}else if(e.key==="ArrowRight"||e.key==="ArrowDown"){e.preventDefault();pick(B.obj+1);focusLens(B.obj);}else if(e.key==="ArrowLeft"||e.key==="ArrowUp"){e.preventDefault();pick(B.obj-1);focusLens(B.obj);}});});
 function focusLens(i){var l=$('.lens[data-i="'+i+'"]',host);if(l)l.focus();}
 var sx=null,sy=null,moved=false;
 svg.addEventListener("pointerdown",function(e){sx=e.clientX;sy=e.clientY;moved=false;});
 svg.addEventListener("pointerup",function(e){if(sx==null)return;var dx=e.clientX-sx,dy=e.clientY-sy;sx=null;
  if(Math.abs(dx)>28&&Math.abs(dx)>Math.abs(dy)){pick(B.obj+(dx<0?1:-1));return;}
  var l=e.target.closest&&e.target.closest(".lens");if(l)pick(+l.dataset.i);});
}
function changeObj(i){var prev=B.obj;if(prev===3&&i===2&&B.oil){B.oil40=true;toast("Careful: you swung the dry 40× lens through the oil. Its front lens is now smeared. Use Clean the lenses, and next time go from 100× back to 10× or 4×.",6000);}
 B.obj=i;if(turretSet)turretSet(i);
 var s=curSlide(),o=OBJ[i];if(o.crash!=null&&s&&zNow()-(trueFocus(s)+o.parf)>o.crash){B.crashed=true;}
 if(i===3&&!B.oil)toast("100× is an oil immersion lens. Open the Oil panel and add a drop of oil.");
 benchSchedule();}

/* ---------- focus knobs ---------- */
var knobs={};
function makeKnob(host,o){var wrap=el("div",{class:"knob"});wrap.append(el("h4",null,esc(o.title)));
 var dial=el("div",{class:"dial",role:"slider",tabindex:"0","aria-label":o.title+" knob. Arrow keys turn it.","aria-valuemin":o.min,"aria-valuemax":o.max});
 var ridges="";var nr=o.big?28:20;for(var i=0;i<nr;i++){var a=i*360/nr;ridges+='<rect x="'+(50-2)+'" y="'+(o.big?4:12)+'" width="4" height="'+(o.big?10:8)+'" rx="1.5" fill="#596168" transform="rotate('+a+' 50 50)"/>';}
 dial.innerHTML='<svg viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="'+(o.big?47:39)+'" fill="#24282c" stroke="#0a0b0c" stroke-width="2"/><g class="rg">'+ridges+'<line x1="50" y1="'+(o.big?18:22)+'" x2="50" y2="'+(o.big?34:34)+'" stroke="'+(o.big?"#f0b44a":"#9fd0ff")+'" stroke-width="4" stroke-linecap="round"/></g><circle cx="50" cy="50" r="'+(o.big?26:20)+'" fill="#3a4046" stroke="#15181a"/><circle cx="50" cy="50" r="6" fill="#15181a"/></svg>';
 wrap.append(dial);
 var row=el("div",{class:"row"});var minus=btn("−","btn",function(){o.step(-1);},{"aria-label":o.title+": lower the stage"});var plus=btn("+","btn",function(){o.step(1);},{"aria-label":o.title+": raise the stage"});
 var out=el("output",{class:"out"});row.append(minus,out,plus);wrap.append(row);
 var lab=el("label",{class:"f",style:"width:100%;max-width:220px"});lab.append(el("span",null,esc(o.sliderLabel)));var rng=el("input",{type:"range",min:o.min,max:o.max,step:o.stepSize});lab.append(rng);wrap.append(lab);
 rng.addEventListener("input",function(){o.setVal(+rng.value);});
 dial.addEventListener("keydown",function(e){if(e.key==="ArrowUp"||e.key==="ArrowRight"){e.preventDefault();o.step(1);}else if(e.key==="ArrowDown"||e.key==="ArrowLeft"){e.preventDefault();o.step(-1);}else if(e.key==="PageUp"){e.preventDefault();o.step(5);}else if(e.key==="PageDown"){e.preventDefault();o.step(-5);}});
 var ang=null,acc=0;
 function angAt(e){var r=dial.getBoundingClientRect();return Math.atan2(e.clientY-(r.top+r.height/2),e.clientX-(r.left+r.width/2))*180/Math.PI;}
 dial.addEventListener("pointerdown",function(e){ang=angAt(e);acc=0;try{dial.setPointerCapture(e.pointerId);}catch(_){}e.preventDefault();});
 dial.addEventListener("pointermove",function(e){if(ang==null)return;var a=angAt(e),d=a-ang;if(d>180)d-=360;if(d<-180)d+=360;ang=a;acc+=d;var per=o.degPerStep;while(acc>=per){acc-=per;o.step(1);}while(acc<=-per){acc+=per;o.step(-1);}});
 function end(){ang=null;}dial.addEventListener("pointerup",end);dial.addEventListener("pointercancel",end);
 host.append(wrap);
 return {update:function(val,txt,rot){rng.value=val;out.textContent=txt;dial.setAttribute("aria-valuenow",val);dial.setAttribute("aria-valuetext",txt);$(".rg",dial).setAttribute("transform","rotate("+rot+" 50 50)");}};}
var coarseWarnT=0;
function coarseStep(d){if(B.crashed)return;var m=modeOf(B.type);
 if(m==="compound"&&B.obj>=2&&d>0&&Date.now()-coarseWarnT>2500){coarseWarnT=Date.now();toast("Use only the fine knob at high power. The coarse knob can crash the lens into the slide.",4500);}
 B.zc=clamp(B.zc+50*d,0,4000);benchSchedule();}
function fineStep(d){if(B.crashed)return;var nz=B.zf+d;if(nz>100||nz<-100){toast("The fine knob is at the end of its travel. Turn it back a little and use the coarse knob.");return;}B.zf=nz;benchSchedule();}
function buildKnobs(){var host=$("#focusKnobs");host.innerHTML="";
 knobs.coarse=makeKnob(host,{title:"Coarse focus",big:true,min:0,max:4000,stepSize:50,degPerStep:24,sliderLabel:"Coarse (50 µm a step)",step:coarseStep,setVal:function(v){if(B.crashed)return;var nv=clamp(Math.round(v/50)*50,0,4000);if(nv>B.zc&&modeOf(B.type)==="compound"&&B.obj>=2&&Date.now()-coarseWarnT>2500){coarseWarnT=Date.now();toast("Use only the fine knob at high power. The coarse knob can crash the lens into the slide.",4500);}B.zc=nv;benchSchedule();}});
 knobs.fine=makeKnob(host,{title:"Fine focus",big:false,min:-100,max:100,stepSize:1,degPerStep:12,sliderLabel:"Fine (1 µm a step)",step:fineStep,setVal:function(v){if(B.crashed)return;B.zf=clamp(Math.round(v),-100,100);benchSchedule();}});}
function updateFocusText(r){if(knobs.coarse){knobs.coarse.update(B.zc,"stage "+B.zc+" µm",B.zc/50*24);knobs.fine.update(B.zf,(B.zf>0?"+":"")+B.zf+" µm",B.zf*12);}
 var h=$("#focusHint");if(!h)return;if(r.mode==="screen"){h.textContent="Electron and probe instruments focus electronically. Use Beam focus in the Light panel; probe images need no focus.";return;}
 var dz=r.dz,dof=r.dof,txt;if(Math.abs(dz)<=dof*0.5)txt="Sharp. ";else if(Math.abs(dz)<=dof*4)txt="Nearly there: use the fine knob. ";else txt="Out of focus: "+(dz<0?"raise":"lower")+" the stage. ";
 h.textContent=txt+"Depth of field at this power is about "+fmtUm(dof,2)+". "+(r.mode==="compound"&&B.obj>=2?"High power: fine knob only.":"Find focus with the coarse knob, then sharpen with the fine knob.");}

/* ---------- stage ---------- */
function syncStage(){var r=lastR();var x=$("#stX"),y=$("#stY");if(!x)return;var v=r&&r.view;var span=v?Math.max(v.fovUm,1e-9):1;
 x.value=Math.round(B.sx/span*1000);y.value=Math.round(B.sy/(v?photoH(v):1)*1000);$("#stXo").textContent=fmtUm(Math.abs(B.sx),2)+(B.sx<0?" left":B.sx>0?" right":"");$("#stYo").textContent=fmtUm(Math.abs(B.sy),2)+(B.sy<0?" back":B.sy>0?" forward":"");}
var _lastR=null;function lastR(){return _lastR;}
function stageMove(dx,dy){var r=benchCompute();_lastR=r;var step=(r.F||100)*0.08;B.sx+=dx*step;B.sy+=dy*step;
 if(!B.hint){B.hint=true;toast("Notice: the image moved the other way to the knob. The lenses turn the picture upside down and back to front.",5000);}benchSchedule();}

/* ---------- light, oil, type, info ---------- */
function syncLight(){var m=modeOf(B.type);$("#lightCtl").classList.toggle("hide",m==="screen");$("#screenCtl").classList.toggle("hide",m!=="screen");$("#lampBtn").parentNode.classList.toggle("hide",m==="screen");
 ["cond","iris","fdia"].forEach(function(id){var i=$("#"+id);i.disabled=m!=="compound";i.closest("label").style.opacity=m==="compound"?1:0.5;});
 $("#dim").value=B.dim;$("#dimO").textContent=B.dim+"%";$("#filt").value=B.filt;$("#cond").value=B.cond;$("#condO").textContent=B.cond>=95?"at the top (correct)":B.cond+"%";
 $("#iris").value=B.iris;$("#irisO").textContent=B.iris+"% open";$("#fdia").value=B.fdia;$("#fdiaO").textContent=B.fdia>=100?"fully open":B.fdia+"%";
 $("#lampBtn").textContent=B.lamp?"Turn the lamp off":"Turn the lamp on";$("#lampBtn").setAttribute("aria-pressed",B.lamp?"true":"false");
 $("#sBright").value=B.sb;$("#sBrightO").textContent=B.sb+"%";$("#sContrast").value=B.sct;$("#sContrastO").textContent=B.sct+"%";$("#sFocus").value=B.sf;$("#sFocusO").textContent=Math.abs(B.sf)<4?"sharp":"soft";
 var sc=scope(B.type);$("#sFocusLab").style.display=sc.fam==="electron"?"":"none";
 var h=$("#lightHint");h.textContent=m==="compound"?"Condenser all the way up gives even light. Closing the iris adds contrast and depth but darkens the view and blurs the finest detail. The field diaphragm only trims the lit circle.":m==="stereo"?"A stereo microscope lights the object from above, so there is no condenser or iris to set.":"This picture is made by a beam or a probe, not by a lamp.";}
function syncOil(){var o=$("#oilState");if(!o)return;var t=[];t.push(B.oil?"There is a drop of oil on the slide.":"No oil on the slide.");if(B.oil40)t.push("The 40× dry lens has oil on it.");
 t.push(B.obj===3?(B.oil?"The 100× lens is dipped in the oil: full resolution.":"You are on 100× without oil: the image is dim and blurry."):"Turn to 100× to use the oil.");o.textContent=t.join(" ");$("#oilBtn").disabled=!!B.oil;}
function buildTypeList(){var s=curSlide(),host=$("#typeList");if(!host||!s)return;host.innerHTML="";var have=slideScopes(s);var byFam={};SC_ORDER.forEach(function(id){var f=SC[id].fam;(byFam[f]=byFam[f]||[]).push(id);});
 Object.keys(FAM).forEach(function(f){if(!byFam[f])return;var box=el("div",{class:"typefam"},"<h4>"+FAM[f]+"</h4>");var row=el("div");
  byFam[f].forEach(function(id){var n=viewsOf(s,id).length;var b=el("button",{type:"button",class:"tbtn"+(id===B.type?" on":""),"aria-disabled":n?null:"true","aria-pressed":id===B.type?"true":"false"},esc(SC[id].name)+"<small>"+(n?n+" photo"+(n>1?"s":"")+" of this sample":"no photo of this sample in this type")+"</small>");
   b.addEventListener("click",function(){if(!n){toast("There is no photo of "+s.name.toLowerCase()+" in "+SC[id].name.toLowerCase()+". Try a type that is not greyed out.");return;}setType(id);});row.append(b);});box.append(row);host.append(box);});
 have.filter(function(id){return !SC[id];}).forEach(function(id){host.append(btn(esc(id),"tbtn",function(){setType(id);}));});}
function setType(t){if(t===B.type){return;}B.type=t;B.sx=0;B.sy=0;B.zv=0;B.sv=0;fitStereo();lastView=null;if(inited.bench)benchAll();else save();}
function renderInfo(r){var s=r.s,host=$("#p-info");if(!host||!s)return;var v=r.view;
 var h='<h3>'+esc(s.name)+'</h3><dl><dt>Real size</dt><dd>'+esc(s.size||"–")+'</dd><dt>Group</dt><dd>'+esc(groupName(s.group))+'</dd>'+(v?'<dt>On screen</dt><dd>'+esc(scope(v.scope).name)+' photo, about '+esc(fmtUm(v.fovUm))+' wide</dd>':'')+'</dl>';
 h+='<p>'+esc(s.blurb||"")+'</p>';if(v&&v.caption&&(s.blurb||"").indexOf(v.caption)<0)h+='<p class="small">'+esc(v.caption)+'</p>';
 h+='<h4 style="margin-top:12px">Photos of this sample</h4><div class="views-list">';
 s.views.forEach(function(w){h+='<button type="button" class="chip'+(v&&w.img===v.img?" on":"")+'" data-scope="'+esc(w.scope)+'" data-img="'+esc(w.img)+'">'+esc(scope(w.scope).name)+' · '+esc(fmtUm(w.fovUm,2))+'</button>';});h+='</div>';
 if(v){var c=v.credit||{};h+='<p class="credit">Photo: '+esc(c.author||"see source page")+'. Licence: '+esc(c.license||"see source page")+'. '+(c.page?'<a href="'+esc(c.page)+'" target="_blank" rel="noopener">Source page'+(c.title?': '+esc(c.title):'')+'</a>':'')+'</p>';}
 host.innerHTML=h;$$("[data-scope]",host).forEach(function(b){b.addEventListener("click",function(){showView(b.dataset.scope,b.dataset.img);});});}
/* jump to one photo of the slide: switch type and set the zoom so that photo fills the field */
function showView(t,img){var s=curSlide();if(!s)return;var w=null;s.views.forEach(function(x){if(x.img===img&&x.scope===t)w=x;});
 if(t!==B.type)setType(t);if(!w)return;var m=modeOf(t),c=viewsOf(s,t);
 if(m==="screen"){var maxF=Math.max.apply(null,c.map(function(v){return v.fovUm;}).concat([1e-6])),minF=Math.min.apply(null,c.map(function(v){return v.fovUm;}).concat([maxF]))/8;
  B.sv=maxF>minF?Math.round(clamp(1000*Math.log(w.fovUm/maxF)/Math.log(minF/maxF),0,1000)):0;}
 else if(m==="stereo"){B.zv=Math.round(clamp(1000*Math.log(22000/(w.fovUm*1.1)/0.7)/Math.log(4.5/0.7),0,1000));}
 lastView=null;if(inited.bench)benchAll();else save();}
function syncSlideBar(){var s=curSlide();if(!s)return;$("#slideName").textContent=s.name;$("#slideSub").textContent=groupName(s.group)+" · "+slideScopes(s).length+" type"+(slideScopes(s).length>1?"s":"")+" · tap to change";var th=$("#slideThumb");th.src=slideThumb(s);th.alt="";}
function syncMode(){var m=modeOf(B.type);var tube=$("#tube");
 if(m!==lastMode||!benchFV){lastMode=m;tube.classList.toggle("rect",m==="screen");
  benchFV=FieldView($("#eyepiece"),m==="screen"?"rect":"round",{label:"Microscope view",onPan:function(dx,dy){if(B.crashed)return;B.sx+=dx;B.sy+=dy;benchSchedule();},onZoom:function(f){if(m==="screen"){B.sv=clamp(B.sv+Math.log(f)*260,0,1000);$("#zbSlider").value=B.sv;benchSchedule();}else if(m==="stereo"){B.zv=clamp(B.zv+Math.log(f)*400,0,1000);$("#zbSlider").value=B.zv;benchSchedule();}}});}
 $("#turretRow").classList.toggle("hide",m!=="compound");$("#zoomBody").classList.toggle("hide",m==="compound");
 $("#zbLab").textContent=m==="stereo"?"Zoom body (turn to zoom in)":"Magnification";$("#zbSlider").value=m==="stereo"?B.zv:B.sv;
 $("#screenBadge").textContent=scope(B.type).name;
 $$("#panelTabs button").forEach(function(b){if(b.dataset.p==="oil")b.classList.toggle("hide",m!=="compound");});
 if(m!=="compound"&&B.panel==="oil")showPanel("focus");}
function showPanel(p){B.panel=p;$$("#panelTabs button").forEach(function(b){var on=b.dataset.p===p;b.classList.toggle("on",on);b.setAttribute("aria-selected",on?"true":"false");});$$(".bench-side .panel").forEach(function(x){x.classList.toggle("on",x.id==="p-"+p);});save();}
function benchAll(){syncMode();syncSlideBar();buildTypeList();syncLight();syncOil();if(turretSet)turretSet(B.obj,true);_lastR=benchCompute();lastView=null;benchSchedule();}

initFns.bench=function(){
 buildTurret($("#turretBox"));buildKnobs();
 $$(".eyepick .seg button").forEach(function(b){b.classList.toggle("on",+b.dataset.eye===B.eye);b.setAttribute("aria-pressed",+b.dataset.eye===B.eye?"true":"false");
  b.addEventListener("click",function(){B.eye=+b.dataset.eye;$$(".eyepick .seg button").forEach(function(x){x.classList.toggle("on",x===b);x.setAttribute("aria-pressed",x===b?"true":"false");});benchSchedule();});});
 $("#zbSlider").addEventListener("input",function(){var v=+this.value;if(modeOf(B.type)==="stereo")B.zv=v;else B.sv=v;benchSchedule();});
 $$("#panelTabs button").forEach(function(b){b.addEventListener("click",function(){showPanel(b.dataset.p);});});
 $$("[data-mv]").forEach(function(b){b.addEventListener("click",function(){var p=b.dataset.mv.split(",");stageMove(+p[0],+p[1]);});});
 $("#stX").addEventListener("input",function(){var r=benchCompute();var v=r.view;if(v)B.sx=+this.value/1000*v.fovUm;benchSchedule();});
 $("#stY").addEventListener("input",function(){var r=benchCompute();var v=r.view;if(v)B.sy=+this.value/1000*photoH(v);benchSchedule();});
 $("#stCenter").addEventListener("click",function(){B.sx=0;B.sy=0;benchSchedule();});
 $("#lampBtn").addEventListener("click",function(){B.lamp=!B.lamp;syncLight();benchSchedule();});
 [["dim","dim"],["cond","cond"],["iris","iris"],["fdia","fdia"],["sBright","sb"],["sContrast","sct"],["sFocus","sf"]].forEach(function(p){$("#"+p[0]).addEventListener("input",function(){B[p[1]]=+this.value;syncLight();benchSchedule();});});
 $("#filt").addEventListener("change",function(){B.filt=this.value;benchSchedule();});
 $("#oilBtn").addEventListener("click",function(){B.oil=true;syncOil();toast(B.obj===3?"A drop of oil now joins the 100× lens to the slide.":"A drop of oil is on the slide. Swing the 100× lens into it.");benchSchedule();});
 $("#cleanBtn").addEventListener("click",function(){B.oil=false;B.oil40=false;syncOil();toast("Lenses and slide wiped clean with lens paper.");benchSchedule();});
 $("#slideBtn").addEventListener("click",function(){openSheet("Choose a slide",function(b){renderLibrary(b,function(id){closeSheet();setSlide(id);});},"Choose a slide");});
 showPanel(B.panel||"focus");
 benchAll();
 /* images: once natural sizes arrive, redraw */
 var s=curSlide();if(s)s.views.forEach(function(v){loadNat(v.img,benchSchedule);});
};
onShow.bench=function(){if(benchFV)benchFV.schedule();var s=curSlide();if(s)s.views.forEach(function(v){loadNat(v.img,benchSchedule);});benchSchedule();};

/* ================= electronic zoom ================= */
var Z={chain:0,s:0,fv:null,zone:null,play:0};
var ZONES=[{min:20,id:"light",name:"Light microscope",enter:"Back to the light microscope"},{min:0.5,id:"sem",name:"Scanning electron microscope",enter:"Past the light limit: switching to SEM"},{min:0.01,id:"tem",name:"Transmission electron microscope",enter:"Finer than an SEM shows well: switching to TEM"},{min:0,id:"probe",name:"Atomic force / tunnelling (AFM, STM)",enter:"Down to atoms: switching to AFM and STM"}];
function zoneOf(Wum){for(var i=0;i<ZONES.length;i++)if(Wum>=ZONES[i].min)return ZONES[i];return ZONES[ZONES.length-1];}
function zRange(c){var a=c.steps[0].fovUm,b=c.steps[c.steps.length-1].fovUm;return {max:Math.min(10000,a),min:Math.max(0.001,Math.min(b/4,a/10))};}
function zW(){var c=CHAINS[Z.chain];if(!c)return 1;var r=zRange(c);return r.max*Math.pow(r.min/r.max,Z.s/1000);}
function zRender(){var c=CHAINS[Z.chain];if(!c||!Z.fv)return;var Wum=zW(),st=c.steps;
 var i=0;for(var k=0;k<st.length;k++){if(st[k].fovUm>=Wum)i=k;}
 var A=st[i],Bn=st[i+1],layers=[],note="";
 if(Wum>A.fovUm){layers.push({view:A,fx:.5,fy:.5});note="Photo covers "+fmtUm(A.fovUm,3)+" of this "+fmtUm(Wum,3)+" field";}
 else if(!Bn){layers.push({view:A,fx:.5,fy:.5});var n=NAT[A.img];if(n&&(Z.fv.root.clientWidth/Wum)*(A.fovUm/n.w)>3.2)note="Empty magnification: the photo has no finer detail here";}
 else{var t=Math.log(A.fovUm/Wum)/Math.log(A.fovUm/Bn.fovUm);t=clamp(t,0,1);var e=t*t*(3-2*t);
  var cxf=lerp(0.5,A.x,e),cyf=lerp(0.5,A.y,e);layers.push({view:A,fx:cxf,fy:cyf});
  var aH=photoH(A),bH=photoH(Bn);var dx=(cxf-A.x)*A.fovUm,dy=(cyf-A.y)*aH;
  layers.push({view:Bn,fx:0.5+dx/Bn.fovUm,fy:0.5+dy/bH,opacity:smooth(0.55,1,t)});}
 Z.fv.set({layers:layers,fieldUm:Wum,bg:"#08090a",note:note});
 var zone=zoneOf(Wum);if(Z.zone&&zone.id!==Z.zone){var bnr=$("#zBanner");bnr.textContent=zone.enter;bnr.classList.add("show");clearTimeout(Z.bt);Z.bt=setTimeout(function(){bnr.classList.remove("show");},1700);}Z.zone=zone.id;
 var shown=layers.length>1&&layers[1].opacity>0.5?layers[1].view:layers[0].view;
 var ssc=scope(shown.scope),zf=zone.id==="light"?"light":zone.id==="probe"?"probe":"electron";$("#zBadge").textContent=zone.name+(ssc.fam&&ssc.fam!==zf?" range; this photo: "+ssc.name:"");
 var mag=120000/Wum;
 $("#zRead").innerHTML='<div><small>Field width</small><b>'+esc(fmtUm(Wum,3))+'</b></div><div><small>Like a magnification of</small><b>'+esc(fmtNum(mag,2))+'×</b></div><div><small>Instrument needed</small><b style="font-family:var(--body);font-size:15px">'+esc(zone.name)+'</b></div>';
 var cr=shown.credit||{};$("#zInfo").innerHTML='<h3>'+esc(c.name)+'</h3><p>'+esc(shown.caption||"")+'</p><p class="small muted">This photo: '+esc(scope(shown.scope).name)+', about '+esc(fmtUm(shown.fovUm))+' wide. Magnification here assumes the picture is shown 12 cm wide.</p><p class="credit">Photo: '+esc(cr.author||"see source page")+'. Licence: '+esc(cr.license||"see source page")+'. '+(cr.page?'<a href="'+esc(cr.page)+'" target="_blank" rel="noopener">Source page</a>':'')+'</p>';
 $("#zSlider").value=Z.s;$("#zSlider").setAttribute("aria-valuetext","Field width "+fmtUm(Wum,3));}
function zMarks(){var c=CHAINS[Z.chain],m=$("#zMarks");if(!c||!m)return;var r=zRange(c);m.innerHTML="";
 [[20,"light limit"],[0.5,"SEM"],[0.01,"TEM"]].forEach(function(p){if(p[0]<r.max&&p[0]>r.min){var pos=Math.log(r.max/p[0])/Math.log(r.max/r.min)*100;m.append(el("span",{style:"left:"+pos.toFixed(1)+"%"},esc(p[1])));}});}
function zSet(c){Z.chain=c;Z.s=0;Z.zone=null;$$("#zChains .chip").forEach(function(b,i){b.classList.toggle("on",i===c);b.setAttribute("aria-pressed",i===c?"true":"false");});CHAINS[c].steps.forEach(function(s){loadNat(s.img,function(){Z.fv&&Z.fv.schedule();zRender();});});zMarks();zRender();}
function zBy(f){var c=CHAINS[Z.chain];if(!c)return;var r=zRange(c);Z.s=clamp(Z.s+Math.log(1/f)/Math.log(r.max/r.min)*1000,0,1000);zRender();}
initFns.zoom=function(){var host=$("#zChains");if(!CHAINS.length){$("#v-zoom").append(el("p",{class:"empty"},"No zoom journeys are available."));return;}
 CHAINS.forEach(function(c,i){host.append(btn(esc(c.name),"chip",function(){zSet(i);},{"aria-pressed":"false"}));});
 Z.fv=FieldView($("#zField"),"rect",{label:"Electronic zoom view",onPan:function(){},onZoom:function(f){zBy(f);}});
 Z.fv.set({layers:[],fieldUm:1});
 $("#zSlider").addEventListener("input",function(){Z.s=+this.value;zRender();});
 $("#zIn").addEventListener("click",function(){zBy(2);});$("#zOut").addEventListener("click",function(){zBy(0.5);});
 $("#zPlay").addEventListener("click",function(){if(Z.play){cancelAnimationFrame(Z.play);Z.play=0;this.textContent="Play the journey";return;}var b=this;b.textContent="Stop";Z.s=0;var t0=performance.now(),dur=reduceMotion?1:14000;
  function f(now){var t=clamp((now-t0)/dur,0,1);Z.s=t*1000;zRender();if(t<1&&Z.play)Z.play=requestAnimationFrame(f);else{Z.play=0;b.textContent="Play the journey";}}Z.play=requestAnimationFrame(f);});
 zSet(0);};
onShow.zoom=function(){if(Z.fv){Z.fv.schedule();zRender();}};

/* ================= slide library ================= */
function renderLibrary(host,onPick){var state={g:"all",q:""};host.innerHTML="";
 var tools=el("div",{class:"libtools"});var lab=el("label",{class:"f"},"Search slides");var q=el("input",{type:"search",class:"field-in",autocomplete:"off",placeholder:"For example: scales, salamander, cell"});lab.append(q);
 var chips=el("div",{class:"chips",role:"group","aria-label":"Slide groups"});var count=el("div",{class:"count","aria-live":"polite"});tools.append(lab,chips,count);
 var grid=el("div",{class:"grid"});host.append(tools,grid);
 var present=GROUPS.filter(function(g){return SLIDES.some(function(s){return s.group===g[0];});});
 SLIDES.forEach(function(s){if(!GROUPNAME[s.group]&&!present.some(function(p){return p[0]===s.group;}))present.push([s.group,groupName(s.group)]);});
 function chip(id,name,n){var b=btn(esc(name)+"<small>"+n+"</small>","chip"+(state.g===id?" on":""),function(){state.g=id;$$(".chip",chips).forEach(function(x){x.classList.toggle("on",x===b);x.setAttribute("aria-pressed",x===b?"true":"false");});draw();},{"aria-pressed":state.g===id?"true":"false"});chips.append(b);}
 chip("all","All",SLIDES.length);present.forEach(function(g){chip(g[0],g[1],SLIDES.filter(function(s){return s.group===g[0];}).length);});
 q.addEventListener("input",function(){state.q=q.value.trim().toLowerCase();draw();});
 function draw(){grid.innerHTML="";var list=SLIDES.filter(function(s){if(state.g!=="all"&&s.group!==state.g)return false;if(!state.q)return true;
   var hay=(s.name+" "+s.blurb+" "+groupName(s.group)+" "+slideScopes(s).map(function(x){return scope(x).name;}).join(" ")).toLowerCase();return state.q.split(/\s+/).every(function(w){return hay.indexOf(w)>=0;});});
  count.textContent=list.length+" of "+SLIDES.length+" slides";
  if(!list.length){grid.append(el("p",{class:"empty",style:"grid-column:1/-1"},"No slides match. Try another word or pick All."));return;}
  var lastG=null;list.forEach(function(s){if(state.g==="all"&&s.group!==lastG){lastG=s.group;grid.append(el("h3",{class:"grouphead"},esc(groupName(s.group))));}
   var types=slideScopes(s).map(function(x){return scope(x).name;});
   var c=el("button",{type:"button",class:"slidecard","aria-label":"Open "+s.name+" on the microscope"},'<span class="ph">'+imgTag(slideThumb(s),"")+'</span><span class="tx"><b>'+esc(s.name)+'</b><small>'+esc(s.size||"")+'</small><small>'+esc(types.join(", "))+'</small></span>');
   c.addEventListener("click",function(){onPick(s.id);});grid.append(c);});}
 draw();}
initFns.library=function(){renderLibrary($("#libHost"),function(id){setSlide(id);go("bench");});};

/* ================= progress ================= */
var P=obj(store.get("ml2-progress",{}));P.done=obj(P.done);P.quiz=obj(P.quiz);P.exam=obj(P.exam);
function saveP(){store.set("ml2-progress",P);}

/* ================= course ================= */
var LESSONS=arr(W.ML_LESSONS).filter(function(l){return l&&l.id!=null&&l.title;}).slice().sort(function(a,b){return ((+a.unit||0)-(+b.unit||0))||String(a.id).localeCompare(String(b.id),undefined,{numeric:true});});
var LESSON={};LESSONS.forEach(function(l){LESSON[l.id]=l;});
function units(){var u=[],m={};LESSONS.forEach(function(l){var k=String(l.unit==null?"":l.unit);if(!m[k]){m[k]={unit:l.unit,name:l.unitName||("Unit "+k),lessons:[]};u.push(m[k]);}m[k].lessons.push(l);});return u;}
function ansIdx(q){if(typeof q.a==="number")return q.a;var c=arr(q.c);var i=c.indexOf(q.a);if(i>=0)return i;if(/^[A-Da-d]$/.test(String(q.a)))return String(q.a).toUpperCase().charCodeAt(0)-65;return +q.a||0;}
var curLesson=null;
function learnHome(){var host=$("#learnHost");curLesson=null;host.innerHTML="";
 if(!LESSONS.length){host.append(el("p",{class:"empty"},"The lessons file has not loaded. The microscope, slides and experiments all still work."));return;}
 var done=LESSONS.filter(function(l){return P.done[l.id];}).length;
 var top=el("div",{class:"card",style:"margin:10px 0 16px"},'<p style="margin:0 0 6px">Overall progress: <b>'+done+' of '+LESSONS.length+'</b> lessons complete</p><div class="bar"><i style="width:'+(done/LESSONS.length*100).toFixed(1)+'%"></i></div>');
 var next=LESSONS.find(function(l){return !P.done[l.id];});if(next){top.append(el("div",{style:"margin-top:10px"}));top.lastChild.append(btn((done?"Continue: ":"Start: ")+esc(next.title),"btn primary",function(){openLesson(next.id);}));}
 host.append(top);
 units().forEach(function(u){var d=u.lessons.filter(function(l){return P.done[l.id];}).length;var sec=el("section",{class:"unit"});
  sec.append(el("div",{class:"unit-head"},'<h3>'+esc(u.name)+'</h3><span class="small muted">'+d+' of '+u.lessons.length+' done</span>'));
  sec.append(el("div",{class:"bar",style:"margin-bottom:8px"},'<i style="width:'+(d/u.lessons.length*100).toFixed(1)+'%"></i>'));
  var list=el("div",{class:"lessons"});u.lessons.forEach(function(l){var lvl=String(l.level||"").toLowerCase();var best=P.quiz[l.id];
   var b=el("button",{type:"button",class:"lessonbtn"+(P.done[l.id]?" done":"")},'<span class="chk" aria-hidden="true">'+(P.done[l.id]?'<svg width="14" height="14" viewBox="0 0 14 14"><path d="M2 7l3 3 7-7" stroke="#fff" stroke-width="2.4" fill="none"/></svg>':'')+'</span><span class="t">'+esc(l.title)+(best!=null?' <span class="small muted">· quiz best '+best.score+'/'+best.of+'</span>':'')+'</span>'+(lvl?'<span class="badge '+esc(lvl)+'">'+esc(lvl)+'</span>':'')+'<span class="sr">'+(P.done[l.id]?"complete":"not complete")+'</span>');
   b.addEventListener("click",function(){openLesson(l.id);});list.append(b);});sec.append(list);host.append(sec);});}
function openLesson(id){var l=LESSON[id];if(!l)return learnHome();if(curView!=="learn"){curLesson=id;go("learn");return;}curLesson=id;var host=$("#learnHost");host.innerHTML="";
 var i=LESSONS.indexOf(l),prev=LESSONS[i-1],next=LESSONS[i+1];
 var nav=el("div",{class:"btnrow",style:"margin:6px 0 12px"});nav.append(btn("All lessons","btn",learnHome));host.append(nav);
 var art=el("article",{class:"lesson"});var lvl=String(l.level||"").toLowerCase();
 var h='<p class="small muted" style="margin:0">'+esc(l.unitName||("Unit "+l.unit))+(lvl?' <span class="badge '+esc(lvl)+'">'+esc(lvl)+'</span>':'')+'</p><h2 style="margin:4px 0 10px">'+esc(l.title)+'</h2>';
 if(l.idea)h+='<section><h3>Key idea</h3><div>'+l.idea+'</div></section>';
 var vis=obj(l.visual);if(vis.svg||vis.img){h+='<section><div class="visual">'+(vis.svg?String(vis.svg):imgTag(vis.img,vis.caption||l.title))+(vis.caption?'<p class="small muted" style="margin:8px 0 0">'+esc(vis.caption)+'</p>':'')+'</div></section>';}
 var glance=[["How it works","how"],["What it shows","sees"],["Limits","limits"],["When to use it","when"],["Resolution","res"]].filter(function(p){return l[p[1]];});
 if(glance.length){h+='<section class="info"><h3>At a glance</h3><dl>'+glance.map(function(p){return '<dt>'+p[0]+'</dt><dd>'+esc(l[p[1]])+'</dd>';}).join("")+'</dl></section>';}
 if(l.example)h+='<section><h3>Real example</h3><div>'+l.example+'</div></section>';
 if(arr(l.mistakes).length)h+='<section><h3>Common misunderstandings</h3><ul>'+arr(l.mistakes).map(function(m){return '<li>'+esc(m)+'</li>';}).join("")+'</ul></section>';
 art.innerHTML=h;
 if(l.scopeId&&SC[normScope(l.scopeId)]){var sid=normScope(l.scopeId);var sl=SLIDES.find(function(s){return viewsOf(s,sid).length;});if(sl){art.append(btn("See it on the microscope: "+esc(sl.name),"btn",function(){setSlide(sl.id);setType(sid);go("bench");}));}}
 var qs=arr(l.quiz).filter(function(q){return q&&q.q&&arr(q.c).length;});
 if(qs.length){var qz=el("section",{class:"quiz"},"<h3>Quick quiz</h3>");var answered=0,right=0;var res=el("p",{class:"note","aria-live":"polite",style:"display:none"});
  qs.forEach(function(q,qi){var box=el("div",{class:"q"},'<p>'+(qi+1)+'. '+esc(q.q)+'</p>');var ch=el("div",{class:"choices"});var why=el("div",{class:"why","aria-live":"polite"});var a=ansIdx(q),done=false;
   arr(q.c).forEach(function(c,ci){var b=btn(esc(c),"choice",function(){if(done)return;done=true;answered++;if(ci===a)right++;
     $$(".choice",ch).forEach(function(x,xi){x.disabled=true;if(xi===a)x.classList.add("right");});if(ci!==a)b.classList.add("wrong");
     why.innerHTML='<b>'+(ci===a?"Right.":"Not quite.")+'</b> '+esc(q.why||"");
     if(answered===qs.length){var prevBest=P.quiz[l.id];if(!prevBest||right>prevBest.score)P.quiz[l.id]={score:right,of:qs.length};saveP();res.style.display="";res.textContent="You scored "+right+" out of "+qs.length+"."+(right===qs.length?" Full marks.":" Read the explanations, then try again any time.");}});ch.append(b);});
   box.append(ch,why);qz.append(box);});qz.append(res);qz.append(btn("Try the quiz again","btn",function(){openLesson(id);}));art.append(qz);}
 var foot=el("div",{class:"btnrow",style:"margin-top:18px"});
 var mk=btn(P.done[id]?"Completed. Mark as not done":"Mark lesson complete",P.done[id]?"btn":"btn primary",function(){if(P.done[id])delete P.done[id];else P.done[id]=true;saveP();openLesson(id);if(P.done[id])toast("Lesson marked complete.");});
 foot.append(mk);if(prev)foot.append(btn("Previous: "+esc(prev.title),"btn",function(){openLesson(prev.id);}));if(next)foot.append(btn("Next: "+esc(next.title),"btn",function(){openLesson(next.id);}));
 art.append(foot);host.append(art);W.scrollTo(0,0);}
initFns.learn=function(){};
onShow.learn=function(){if(curLesson)openLesson(curLesson);else learnHome();};

/* ================= quizzes and final exam ================= */
var EX=null;
function examPool(){var pool=arr(REF.exam).filter(function(q){return q&&q.q&&arr(q.c).length>1;});
 if(!pool.length){LESSONS.forEach(function(l){arr(l.quiz).forEach(function(q){if(q&&q.q&&arr(q.c).length>1)pool.push(Object.assign({topic:l.unitName||"Course",level:l.level},q));});});}return pool;}
function examHome(){var host=$("#examHost");host.innerHTML="";EX=null;var pool=examPool();
 var card=el("div",{class:"card",style:"margin:10px 0 16px"});var ex=P.exam;
 card.innerHTML='<h3>Final exam</h3><p>'+Math.min(40,pool.length)+' questions drawn at random from every topic, one at a time. You see the answer and why after each one.</p>'+(ex.best!=null?'<p class="small">Best score: <b>'+ex.best+'%</b>'+(ex.last!=null?'. Last attempt: '+ex.last+'%':'')+'</p>':'');
 if(pool.length)card.append(btn("Start the final exam","btn primary",examStart));else card.append(el("p",{class:"empty"},"The exam questions have not loaded."));host.append(card);
 host.append(el("h3",{style:"margin-bottom:8px"},"Lesson quizzes"));
 if(!LESSONS.length){host.append(el("p",{class:"empty"},"Lesson quizzes appear here once the lessons load."));return;}
 var list=el("div",{class:"lessons"});LESSONS.forEach(function(l){if(!arr(l.quiz).length)return;var b=P.quiz[l.id];
  var x=el("button",{type:"button",class:"lessonbtn"+(b&&b.score===b.of?" done":"")},'<span class="chk" aria-hidden="true"></span><span class="t">'+esc(l.title)+'</span><span class="small muted">'+(b?"best "+b.score+"/"+b.of:"not tried")+'</span>');
  x.addEventListener("click",function(){openLesson(l.id);});list.append(x);});host.append(list);}
function examStart(){var pool=shuffle(examPool()).slice(0,40);EX={qs:pool,i:0,ans:[]};examQ();}
function examQ(){var host=$("#examHost");host.innerHTML="";var q=EX.qs[EX.i];var a=ansIdx(q);
 var box=el("div",{class:"examq card"});box.append(el("p",{class:"small muted",style:"margin:0"},"Question "+(EX.i+1)+" of "+EX.qs.length+(q.topic?" · "+esc(q.topic):"")));
 box.append(el("div",{class:"bar",style:"margin:8px 0 12px"},'<i style="width:'+(EX.i/EX.qs.length*100).toFixed(1)+'%"></i>'));
 box.append(el("h3",{style:"margin-bottom:10px"},esc(q.q)));var ch=el("div",{class:"choices"});var why=el("div",{class:"why","aria-live":"polite"});var nx=el("div",{style:"margin-top:12px"});
 arr(q.c).forEach(function(c,ci){var b=btn(esc(c),"choice",function(){if(EX.ans[EX.i]!=null)return;EX.ans[EX.i]=ci;$$(".choice",ch).forEach(function(x,xi){x.disabled=true;if(xi===a)x.classList.add("right");});if(ci!==a)b.classList.add("wrong");
   why.innerHTML='<b>'+(ci===a?"Right.":"Not quite.")+'</b> '+esc(q.why||"");var last=EX.i===EX.qs.length-1;var n=btn(last?"See my results":"Next question","btn primary",function(){if(last)examDone();else{EX.i++;examQ();}});nx.append(n);n.focus();});ch.append(b);});
 box.append(ch,why,nx);var quit=btn("Stop the exam","btn",function(){examHome();});quit.style.marginTop="12px";host.append(box,quit);W.scrollTo(0,0);}
function examDone(){var host=$("#examHost");host.innerHTML="";var right=0,topics={};EX.qs.forEach(function(q,i){var ok=EX.ans[i]===ansIdx(q);if(ok)right++;var t=q.topic||"General";topics[t]=topics[t]||{r:0,n:0};topics[t].n++;if(ok)topics[t].r++;});
 var pct=Math.round(right/EX.qs.length*100);P.exam.last=pct;if(P.exam.best==null||pct>P.exam.best)P.exam.best=pct;saveP();
 var c=el("div",{class:"card"},'<h3>Your result: '+right+' of '+EX.qs.length+' ('+pct+'%)</h3><p>'+(pct>=90?"Excellent work.":pct>=70?"A solid pass. Review the ones you missed below.":"Keep going: revisit the lessons for the topics below, then try again.")+'</p>');
 var t='<div class="scrollx"><table><tr><th>Topic</th><th>Score</th></tr>';Object.keys(topics).forEach(function(k){t+='<tr><td>'+esc(k)+'</td><td class="mono">'+topics[k].r+' / '+topics[k].n+'</td></tr>';});t+='</table></div>';c.append(el("div",null,t));host.append(c);
 var wrong=EX.qs.map(function(q,i){return {q:q,i:i};}).filter(function(o){return EX.ans[o.i]!==ansIdx(o.q);});
 if(wrong.length){host.append(el("h3",{style:"margin:16px 0 8px"},"Review the ones you missed"));wrong.forEach(function(o){var q=o.q,c2=arr(q.c);host.append(el("div",{class:"card",style:"margin-bottom:8px"},'<p><b>'+esc(q.q)+'</b></p><p class="small">You chose: '+esc(c2[EX.ans[o.i]]==null?"no answer":c2[EX.ans[o.i]])+'<br>Answer: <b>'+esc(c2[ansIdx(q)])+'</b></p><p class="small">'+esc(q.why||"")+'</p>'));});}
 var r=el("div",{class:"btnrow",style:"margin-top:12px"});r.append(btn("Take a new exam","btn primary",examStart),btn("Back to quizzes","btn",examHome));host.append(r);W.scrollTo(0,0);}
initFns.exam=function(){};onShow.exam=function(){if(!EX)examHome();};

/* ================= microscope types ================= */
function typeList(){var t=arr(REF.types).filter(function(x){return x&&x.name;});if(t.length)return t;
 return arr(ORIG.SCOPES).map(function(s){return {id:(ORIG.SCOPEMAP||{})[s.id]||s.id,name:s.name,how:s.how,sees:s.sample,limits:s.cant,mag:s.range,res:s.limit,family:SC[(ORIG.SCOPEMAP||{})[s.id]]?FAM[SC[(ORIG.SCOPEMAP||{})[s.id]].fam]:""};});}
function variantHtml(v){if(typeof v==="string")return '<li>'+esc(v)+'</li>';v=obj(v);var name=v.name||v.title||v.id||"";var txt=[v.how,v.sees,v.what,v.text,v.res].filter(Boolean).map(esc).join(" ");return '<li><b>'+esc(name)+'</b>'+(txt?": "+txt:"")+'</li>';}
initFns.types=function(){var host=$("#typeCards");host.innerHTML="";
 typeList().forEach(function(t){var c=el("article",{class:"card"});var rows=[["How it works",t.how],["What it shows",t.sees],["Samples",t.sample],["Limits",t.limits],["When to use it",t.when],["Finest detail",t.res||(t.resNm?fmtUm(+t.resNm/1000):"")],["Magnification",t.mag],["First built",t.year],["Nobel Prize",t.nobel]].filter(function(r){return r[1]!=null&&r[1]!=="";});
  var n=t.id?SLIDES.filter(function(s){return viewsOf(s,normScope(t.id)).length;}).length:0;
  var h='<h3>'+esc(t.name)+'</h3>'+(t.family?'<p class="small muted" style="margin:2px 0 8px">'+esc(FAM[t.family]||t.family)+'</p>':'')+'<dl class="info">'+rows.map(function(r){return '<dt>'+r[0]+'</dt><dd>'+esc(r[1])+'</dd>';}).join("")+'</dl>';
  if(arr(t.variants).length)h+='<h4>Variants</h4><ul class="small">'+arr(t.variants).map(variantHtml).join("")+'</ul>';
  c.innerHTML=h;
  if(n){var sid=normScope(t.id);c.append(btn("Look at a "+esc(t.name)+" photo on the bench ("+n+" slide"+(n>1?"s":"")+")","btn",function(){var s=SLIDES.find(function(x){return viewsOf(x,sid).length;});if(s){setSlide(s.id);setType(sid);go("bench");}}));}
  host.append(c);});
 /* same sample in each type */
 var ss=$("#sameSample");var multi=SLIDES.filter(function(s){return slideScopes(s).length>1;});
 if(!multi.length){ss.style.display="none";return;}
 ss.innerHTML='<h3>Same sample, different microscopes</h3><p class="small muted">Pick a sample, then flip between the instruments that photographed it.</p>';
 var chips=el("div",{class:"chips"});var flip=el("div",{class:"btnrow",style:"margin:10px 0"});var two=el("div",{class:"two"});var fr=el("div",{class:"frame"});var im=el("img",{alt:""});fr.append(im);var nt=el("div");two.append(fr,nt);ss.append(chips,flip,two);
 var cur=multi.find(function(s){return s.id==="diatoms";})||multi[0];
 function showS(s,vi){cur=s;$$(".chip",chips).forEach(function(b){b.classList.toggle("on",b.dataset.id===s.id);});flip.innerHTML="";
  s.views.forEach(function(v,i){flip.append(btn(esc(scope(v.scope).name),"btn"+(i===vi?" on":""),function(){showS(s,i);},{"aria-pressed":i===vi?"true":"false"}));});
  var v=s.views[vi];im.style.visibility="";im.src=v.img;im.alt=s.name+", "+scope(v.scope).name;im.onerror=function(){this.style.visibility="hidden";};var c=v.credit||{};
  nt.innerHTML='<h4>'+esc(s.name)+': '+esc(scope(v.scope).name)+'</h4><p class="small">'+esc(v.caption||s.blurb||"")+'</p><p class="small muted">Photo about '+esc(fmtUm(v.fovUm))+' wide.</p><p class="credit">Photo: '+esc(c.author||"see source page")+'. Licence: '+esc(c.license||"see source page")+'. '+(c.page?'<a href="'+esc(c.page)+'" target="_blank" rel="noopener">Source page</a>':'')+'</p>';}
 multi.forEach(function(s){var b=btn(esc(s.name),"chip",function(){showS(s,0);});b.dataset.id=s.id;chips.append(b);});showS(cur,0);};

/* ================= parts ================= */
var PART_FALLBACK=[
 ["eyepiece","Eyepiece (ocular)","The lens you look into. It magnifies the image from the objective again, usually 10×.","Keep both eyes open and relaxed; it is less tiring."],
 ["diopter","Diopter ring","A ring on one eyepiece that corrects for a difference between your two eyes.","Focus with the knobs using the fixed eyepiece first, then turn the ring for the other eye."],
 ["head","Head","The top housing that holds the eyepieces and the prisms that send light to them.","Many heads rotate so you can share the view with someone opposite."],
 ["tube","Eyepiece tube","Carries the image from the head to the eyepiece at a comfortable angle.","An inclined tube lets you sit upright while you work."],
 ["nosepiece","Revolving nosepiece","The turret that holds the objectives. Turn it until the next lens clicks into place.","Turn it by the knurled ring, never by pulling on the lenses."],
 ["obj4","4× scanning objective (red ring)","The lowest power. It shows the widest field, about 5 mm, for finding things.","Always start here when you put a new slide on."],
 ["obj10","10× low power objective (yellow ring)","Shows about 2 mm across. Good for whole cells in a tissue.","Centre what you want before turning to the next lens."],
 ["obj40","40× high dry objective (blue ring)","Shows about 0.5 mm across. Fine detail of cells. It sits very close to the slide.","Use only the fine focus knob at this power."],
 ["obj100","100× oil immersion objective (white ring)","Highest power, about 0.2 mm across. It needs a drop of immersion oil.","Go back to 10× or 4×, not 40×, after using oil, and clean the lens."],
 ["arm","Arm","The curved back that joins the head to the base. Carry the microscope by it.","Carry it with one hand on the arm and one under the base."],
 ["stage","Stage","The flat platform that holds the slide over the hole where light comes up.","Keep it dry and free of oil."],
 ["clips","Stage clips and slide holder","Hold the slide still on the stage.","Slide the glass in gently so it lies flat."],
 ["stageknobs","Stage control knobs","Move the slide left and right, back and forward in small steps.","The image moves the other way to the slide."],
 ["coarse","Coarse focus knob","The big knob. It moves the stage quickly up and down to find focus.","Use it only with the 4× and 10× objectives."],
 ["fine","Fine focus knob","The small knob (on many microscopes it sits in the middle of the coarse knob, on the same axle). It moves the stage a few micrometres at a time to sharpen the image.","At 40× and 100× this is the only knob to use."],
 ["condenser","Condenser","Lenses under the stage that gather the lamp light into a cone on the specimen.","Keep it raised close to the slide for even light."],
 ["iris","Aperture iris diaphragm","A lever on the condenser that opens and closes a ring of blades.","Close it a little for contrast; open it for the finest detail."],
 ["fielddiaphragm","Field diaphragm","An adjustable opening in the base that sets the size of the lit circle.","Close it until you see its edge, centre it, then open it just past the view."],
 ["filter","Filter","Coloured glass in the light path. Blue makes lamp light whiter and slightly sharpens detail.","Green filters help black-and-white photos and the eye."],
 ["light","Light source (lamp)","The lamp in the base. Modern microscopes use an LED.","Turn the dimmer down before switching off."],
 ["dimmer","Dimmer (brightness control)","Sets how bright the lamp is.","Raise brightness when you go to higher power, because less light reaches the eye."],
 ["base","Base","The heavy foot that keeps the microscope steady.","Work on a firm, level table."]];
function partsData(){var m={};PART_FALLBACK.forEach(function(p){m[p[0]]={id:p[0],name:p[1],what:p[2],tip:p[3]};});arr(REF.parts).forEach(function(p){if(p&&p.id)m[p.id]=Object.assign({},m[p.id]||{},p);});return m;}
function partsSvg(){var E="#dfe4e1",ES="#55625b",K="#2b3034",CH="#b9c1c7";
 function P(id,inner){return '<g class="part" id="part-'+id+'" data-part="'+id+'" tabindex="0" role="button">'+inner+'</g>';}
 return '<svg class="partsvg" viewBox="0 0 400 560" aria-label="Side view of a compound microscope. Each part is a button.">'+
 '<rect x="0" y="0" width="400" height="560" fill="none"/>'+
 P("base",'<path d="M68 498 L332 498 Q348 498 348 514 L348 530 Q348 542 336 542 L64 542 Q52 542 52 530 L52 514 Q52 498 68 498 Z" fill="'+E+'" stroke="'+ES+'" stroke-width="2"/>')+
 P("light",'<ellipse cx="185" cy="520" rx="26" ry="10" fill="#ffd27a" stroke="#a07a1c" stroke-width="1.5"/><path d="M171 520 h28" stroke="#fff6" stroke-width="3"/>')+
 P("dimmer",'<circle cx="312" cy="520" r="12" fill="'+K+'" stroke="#000" stroke-width="1.5"/><path d="M312 511v8" stroke="#ddd" stroke-width="2"/>')+
 P("fielddiaphragm",'<rect x="157" y="486" width="56" height="12" rx="3" fill="'+K+'" stroke="#000"/><path d="M162 486v12M170 486v12M178 486v12M186 486v12M194 486v12M202 486v12M210 486v12" stroke="#5c646b" stroke-width="1.5"/>')+
 P("filter",'<rect x="163" y="476" width="44" height="8" rx="2" fill="#6ea0e8" stroke="#2c5a9c"/>')+
 P("arm",'<path d="M250 498 L300 498 L302 330 Q306 250 290 170 L248 162 Q262 250 256 330 Z" fill="'+E+'" stroke="'+ES+'" stroke-width="2"/>')+
 P("coarse",'<circle cx="300" cy="412" r="28" fill="'+K+'" stroke="#000" stroke-width="1.5"/><circle cx="300" cy="412" r="22" fill="none" stroke="#596168" stroke-width="5" stroke-dasharray="3 3"/><circle cx="300" cy="412" r="7" fill="'+CH+'"/>')+
 P("fine",'<circle cx="300" cy="462" r="16" fill="#454c53" stroke="#000" stroke-width="1.5"/><circle cx="300" cy="462" r="11" fill="none" stroke="#6b737a" stroke-width="3" stroke-dasharray="2 2"/><circle cx="300" cy="462" r="4" fill="'+CH+'"/>')+
 P("stage",'<rect x="96" y="330" width="208" height="16" rx="3" fill="'+K+'" stroke="#000"/><rect x="134" y="324" width="104" height="6" rx="1" fill="#cfe6f0" opacity=".9"/>')+
 P("clips",'<rect x="116" y="320" width="34" height="6" rx="2" fill="'+CH+'" stroke="#555"/><rect x="226" y="320" width="34" height="6" rx="2" fill="'+CH+'" stroke="#555"/>')+
 P("stageknobs",'<rect x="242" y="346" width="12" height="36" fill="'+K+'"/><circle cx="248" cy="388" r="10" fill="'+K+'" stroke="#000"/><circle cx="248" cy="402" r="7" fill="#454c53" stroke="#000"/>')+
 P("condenser",'<rect x="165" y="346" width="40" height="40" rx="3" fill="'+K+'" stroke="#000"/><rect x="170" y="346" width="30" height="5" fill="#cfe6f0"/>')+
 P("iris",'<rect x="132" y="370" width="34" height="6" rx="2" fill="'+CH+'" stroke="#555"/><circle cx="132" cy="373" r="6" fill="'+K+'" stroke="#000"/>')+
 P("head",'<rect x="136" y="116" width="160" height="62" rx="14" fill="'+E+'" stroke="'+ES+'" stroke-width="2"/>')+
 P("tube",'<path d="M146 124 L194 116 L138 52 L100 68 Z" fill="'+E+'" stroke="'+ES+'" stroke-width="2"/>')+
 P("diopter",'<path d="M98 72 L140 54 L135 44 L93 62 Z" fill="'+CH+'" stroke="#555"/>')+
 P("eyepiece",'<path d="M93 62 L135 44 L120 12 L80 30 Z" fill="'+K+'" stroke="#000"/><path d="M82 30 L119 14" stroke="#8fb3d6" stroke-width="3"/>')+
 P("nosepiece",'<path d="M146 180 L258 172 L262 194 L148 204 Z" fill="'+CH+'" stroke="#555" stroke-width="1.5"/><path d="M152 186 L256 178" stroke="#fff8"/>')+
 P("obj100",'<g transform="rotate(-26 236 194)"><rect x="228" y="194" width="16" height="92" rx="3" fill="'+CH+'" stroke="#555"/><rect x="228" y="250" width="16" height="5" fill="#fff" stroke="#999"/><rect x="228" y="258" width="16" height="3" fill="#111"/><rect x="231" y="282" width="10" height="5" fill="#334"/></g>')+
 P("obj40",'<g transform="rotate(-12 214 198)"><rect x="206" y="198" width="16" height="88" rx="3" fill="'+CH+'" stroke="#555"/><rect x="206" y="252" width="16" height="5" fill="#2f6fd6"/><rect x="209" y="282" width="10" height="5" fill="#334"/></g>')+
 P("obj4",'<g transform="rotate(14 160 200)"><rect x="152" y="200" width="18" height="58" rx="3" fill="'+CH+'" stroke="#555"/><rect x="152" y="236" width="18" height="5" fill="#d23b2f"/><rect x="155" y="254" width="12" height="5" fill="#334"/></g>')+
 P("obj10",'<rect x="176" y="200" width="18" height="84" rx="3" fill="'+CH+'" stroke="#555"/><rect x="176" y="256" width="18" height="5" fill="#e8c22a"/><rect x="179" y="280" width="12" height="5" fill="#334"/>')+
 '<path d="M185 470 V352 M185 320 V290" stroke="#ffd27a" stroke-width="2" stroke-dasharray="4 4" opacity=".7" pointer-events="none"/>'+
 '</svg>';}
var partSel=null;
initFns.parts=function(){var data=partsData();$("#partSvgHost").innerHTML=partsSvg();
 var ids=PART_FALLBACK.map(function(p){return p[0];});Object.keys(data).forEach(function(k){if(ids.indexOf(k)<0)ids.push(k);});
 function show(id){partSel=id;var p=data[id]||{name:id};$$(".partsvg .part").forEach(function(g){var on=g.dataset.part===id;g.classList.toggle("on",on);g.setAttribute("aria-pressed",on?"true":"false");});
  $$("#partList .chip").forEach(function(b){b.classList.toggle("on",b.dataset.id===id);});
  $("#partInfo").innerHTML='<h3>'+esc(p.name)+'</h3><p style="margin-top:6px">'+esc(p.what||"")+'</p>'+(p.tip?'<p class="note small">Tip: '+esc(p.tip)+'</p>':'');}
 $$(".partsvg .part").forEach(function(g){var p=data[g.dataset.part]||{name:g.dataset.part};g.setAttribute("aria-label",p.name);
  g.addEventListener("click",function(){show(g.dataset.part);});g.addEventListener("keydown",function(e){if(e.key==="Enter"||e.key===" "){e.preventDefault();show(g.dataset.part);}});});
 var list=$("#partList");ids.forEach(function(id){var p=data[id];if(!p)return;var b=btn(esc(p.name),"chip",function(){show(id);$("#partInfo").scrollIntoView({block:"nearest"});});b.dataset.id=id;list.append(b);});
 show(partSel||"nosepiece");};

/* ================= slide prep lab ================= */
var PREP_FALLBACK=[{id:"onion-wet",name:"Onion skin wet mount",mount:"Wet mount",stain:"Iodine",specimen:"Onion bulb skin",safety:"Iodine stains skin and clothes. Handle cover slips by their edges.",
 result:{img:"img/onion.jpg",text:"Brick-shaped cells in rows, each with a cell wall; with iodine the nuclei show as dark dots."},
 steps:[{t:"Put a drop of water in the middle of a clean slide.",why:"The water keeps the thin skin flat and stops it drying."},{t:"Peel a thin, see-through layer of skin from the inside of an onion scale with tweezers.",why:"Light must pass through it, so it has to be one cell thick."},{t:"Lay the skin flat in the drop without folding it.",why:"Folds overlap cells and look like dark lines."},{t:"Add a drop of iodine at the edge.",why:"Iodine stains the nuclei and cell walls so they show up."},{t:"Lower a cover slip at an angle with a needle.",why:"Lowering it slowly pushes air out, so there are no bubbles."},{t:"Blot extra liquid with a paper towel and start at 4×.",why:"Start at low power to find the cells, then go higher."}],
 wrong:["Press the cover slip down hard with your thumb.","Use a thick chunk of onion so there is more to see.","Start looking with the 100× objective."]}];
function prepList(){var p=arr(REF.prep).filter(function(r){return r&&r.name&&arr(r.steps).length;});return p.length?p:PREP_FALLBACK;}
var PR={i:0,step:0,opts:[]};
function prepRender(){var host=$("#prepHost");host.innerHTML="";var list=prepList();var r=list[PR.i];
 var chips=el("div",{class:"chips",role:"group","aria-label":"Recipes"});list.forEach(function(x,i){chips.append(btn(esc(x.name),"chip"+(i===PR.i?" on":""),function(){PR.i=i;PR.step=0;PR.opts=[];prepRender();},{"aria-pressed":i===PR.i?"true":"false"}));});host.append(chips);
 var card=el("div",{class:"card",style:"margin-top:10px"});
 var meta=[["Mount",r.mount],["Stain",r.stain],["Specimen",r.specimen]].filter(function(m){return m[1];});
 card.innerHTML='<h3>'+esc(r.name)+'</h3>'+(meta.length?'<dl class="info">'+meta.map(function(m){return '<dt>'+m[0]+'</dt><dd>'+esc(m[1])+'</dd>';}).join("")+'</dl>':'')+(r.safety?'<p class="note small">Safety: '+esc(r.safety)+'</p>':'');
 var steps=arr(r.steps).map(function(s){return typeof s==="string"?{t:s,why:""}:obj(s);});
 var ol=el("ol",{style:"padding-left:22px"});steps.slice(0,PR.step).forEach(function(s){ol.append(el("li",{style:"margin-bottom:6px"},'<b>'+esc(s.t)+'</b>'+(s.why?'<br><span class="small muted">'+esc(s.why)+'</span>':'')));});card.append(ol);
 var fb=el("div",{class:"why","aria-live":"polite"});
 if(PR.step<steps.length){var right=steps[PR.step];if(!PR.opts.length){var later=shuffle(steps.slice(PR.step+1)).slice(0,1).map(function(s){return {t:s.t,kind:"later"};});var wrong=shuffle(arr(r.wrong)).slice(0,2).map(function(w){var o=typeof w==="string"?{t:w}:obj(w);return {t:o.t||o.text||String(w),why:o.why||"",kind:"wrong"};});PR.opts=shuffle([{t:right.t,kind:"right"}].concat(later,wrong));}
  card.append(el("h4",{style:"margin:10px 0 8px"},"Step "+(PR.step+1)+" of "+steps.length+": what do you do next?"));var ch=el("div",{class:"choices"});
  PR.opts.forEach(function(o){var b=btn(esc(o.t),"choice",function(){if(o.kind==="right"){PR.step++;PR.opts=[];prepRender();toast("Right. "+(right.why||""));return;}b.classList.add("wrong");b.disabled=true;
    fb.innerHTML=o.kind==="later"?"<b>Not yet.</b> That is a real step, but it comes later in the procedure.":"<b>That would spoil the slide.</b> "+esc(o.why||"This is not part of a good procedure for this slide.");});ch.append(b);});card.append(ch,fb);}
 else{var res=obj(r.result);card.append(el("h4",{style:"margin:12px 0 8px"},"Your slide is ready"));
  if(res.img){var f=el("div",{class:"frame"},imgTag(res.img,r.name+" under the microscope"));card.append(f);}
  if(res.text)card.append(el("p",{style:"margin-top:8px"},esc(res.text)));
  var s=res.img?slideForImg(res.img):null;var row=el("div",{class:"btnrow",style:"margin-top:8px"});
  if(s)row.append(btn("View it on the microscope","btn primary",function(){setSlide(s.id);var v=s.views.find(function(x){return x.img===res.img;});if(v)setType(v.scope);go("bench");}));
  row.append(btn("Make it again","btn",function(){PR.step=0;PR.opts=[];prepRender();}));card.append(row);}
 host.append(card);}
initFns.prep=function(){prepRender();var st=arr(REF.stains);var h=$("#stainHost");
 if(!st.length){h.innerHTML='<p class="muted">Stain reference loads with the reference file.</p>';return;}
 h.innerHTML='<table><tr><th>Stain</th><th>Colours</th><th>What it binds</th><th>Used for</th></tr>'+st.map(function(s){s=obj(s);return '<tr><td><b>'+esc(s.name)+'</b></td><td>'+esc(s.colours||s.colors||"")+'</td><td>'+esc(s.binds||"")+'</td><td>'+esc(s.used||"")+'</td></tr>';}).join("")+'</table>';};

/* ================= experiments ================= */
function creditHtml(c){c=obj(c);return 'Photo: '+esc(c.author||"see source page")+'. Licence: '+esc(c.license||"see source page")+'. '+(c.page?'<a href="'+esc(c.page)+'" target="_blank" rel="noopener">Source on Wikimedia Commons</a>':'');}
function ph(k){return PHOTOS[k]||null;}
function phView(k){var p=ph(k);return p?{img:p.img,fovUm:p.fovUm||100,scope:p.scope,credit:p.credit}:null;}
function expCard(host,title,lede){var c=el("div",{class:"card"});c.append(el("h3",null,esc(title)));if(lede)c.append(el("p",{class:"lede",style:"margin:4px 0 0"},lede));host.append(c);return c;}
function wl2rgb(l){var r=0,g=0,b=0;if(l<440){r=-(l-440)/60;b=1;}else if(l<490){g=(l-440)/50;b=1;}else if(l<510){g=1;b=-(l-510)/20;}else if(l<580){r=(l-510)/70;g=1;}else if(l<645){r=1;g=-(l-645)/65;}else{r=1;}
 var f=l<420?0.3+0.7*(l-380)/40:l>700?0.3+0.7*(780-l)/80:1;function c(x){return Math.round(255*Math.pow(clamp(x*f,0,1),0.8));}return "rgb("+c(r)+","+c(g)+","+c(b)+")";}
var LABFV=[];
initFns.lab=function(){var host=$("#labHost");
 /* 1. light modes (original) */
 safe(function(){var LM=arr(ORIG.LM).filter(function(m){return ph(m[0]);});if(!LM.length)return;
  var c=expCard(host,"1. Same sample, three kinds of light","This is one slide of diatomaceous earth (fossil shells of diatoms), photographed on one light microscope three ways. Nothing on the slide changes. Only the path of the light does.");
  var two=el("div",{class:"two"}),fr=el("div",{class:"frame"}),im=el("img",{alt:""});fr.append(im);var side=el("div"),pick=el("div",{class:"btnrow"}),notes=el("div",{style:"margin-top:10px"});side.append(pick,notes);two.append(fr,side);c.append(two);
  function sh(i){$$("button",pick).forEach(function(b,k){b.classList.toggle("on",k===i);b.setAttribute("aria-pressed",k===i?"true":"false");});var p=ph(LM[i][0]);im.src=p.img;im.alt="Diatomaceous earth, "+LM[i][1];notes.innerHTML='<p>'+esc(LM[i][2])+'</p><p class="credit">'+creditHtml(p.credit)+'</p>';}
  LM.forEach(function(m,i){pick.append(btn(esc(m[1]),"btn",function(){sh(i);}));});sh(0);},"exp1");
 /* 2. measuring (original) */
 safe(function(){var MS=arr(ORIG.MS).filter(function(m){return ph(m[0]);});if(!MS.length)return;
  var c=expCard(host,"2. Measure a specimen","Real microscopes are calibrated against something of known size. Step 1: drag along the scale bar printed in the photo and enter its length. Step 2: drag across anything to measure it.");
  var two=el("div",{class:"two"});var box=el("div",{class:"measure"});var im=el("img",{alt:""});var svg=D.createElementNS("http://www.w3.org/2000/svg","svg");box.append(im,svg);
  var side=el("div");side.innerHTML='<label class="f" for="mSpec">Photo<select id="mSpec" class="field-in"></select></label><div class="btnrow" style="margin:10px 0"><button class="btn on" id="mCal" type="button">Step 1: calibrate</button><button class="btn" id="mMea" type="button">Step 2: measure</button></div><div class="ctl"><label class="f" for="mLen">Scale bar length<input id="mLen" class="field-in" type="number" step="any" value="2" inputmode="decimal"></label><label class="f" for="mUnit">Unit<select id="mUnit" class="field-in"><option>mm</option><option selected>µm</option><option>nm</option></select></label></div><p id="mHint" class="small muted" style="margin:10px 0 4px"></p><div class="read" id="mRead" aria-live="polite">Not calibrated yet</div>';
  two.append(box,side);c.append(two);var cr=el("p",{class:"credit",style:"margin-top:8px"});c.append(cr);
  var mode="cal",px=null,line=null,start=null;
  MS.forEach(function(m,i){var o=el("option",{value:i},esc(m[1]));$("#mSpec",side).append(o);});
  function read(){var r=$("#mRead",side);if(!px){r.textContent="Not calibrated yet";return;}if(mode==="mea"&&line){r.textContent=fmtNum(lenPx()/px,3)+" "+$("#mUnit",side).value;}else r.textContent="Calibrated. Now choose Step 2";}
  function setM(k){mode=k;$("#mCal",side).classList.toggle("on",k==="cal");$("#mMea",side).classList.toggle("on",k==="mea");$("#mHint",side).textContent=k==="cal"?"Drag from one end of the scale bar to the other (or between two axis marks, or along the whole frog skin strip).":"Drag across the thing you want to measure.";read();}
  function draw(){svg.innerHTML=line?'<line x1="'+line[0]*100+'%" y1="'+line[1]*100+'%" x2="'+line[2]*100+'%" y2="'+line[3]*100+'%" stroke="'+(mode==="cal"?"#f2b84b":"#6fd3e0")+'" stroke-width="3" stroke-linecap="round"/>':"";}
  function pt(e){var r=box.getBoundingClientRect();return [(e.clientX-r.left)/r.width,(e.clientY-r.top)/r.height];}
  function lenPx(){var r=box.getBoundingClientRect();return Math.hypot((line[2]-line[0])*r.width,(line[3]-line[1])*r.height)/r.width;}
  function load(){var m=MS[$("#mSpec",side).value];if(!m)return;var p=ph(m[0]);im.src=p.img;im.alt=p.n;$("#mLen",side).value=m[2];$("#mUnit",side).value=m[3];px=null;line=null;setM("cal");draw();cr.innerHTML=creditHtml(p.credit);}
  box.addEventListener("pointerdown",function(e){start=pt(e);line=start.concat(start);try{box.setPointerCapture(e.pointerId);}catch(_){}draw();});
  box.addEventListener("pointermove",function(e){if(!start)return;var p=pt(e);line=[start[0],start[1],p[0],p[1]];draw();});
  box.addEventListener("pointerup",function(){if(!start)return;start=null;var L=lenPx(),v=parseFloat($("#mLen",side).value);if(mode==="cal"){if(L>0.01&&v>0){px=L/v;read();}}else if(px){$("#mRead",side).textContent=fmtNum(L/px,3)+" "+$("#mUnit",side).value;}});
  $("#mCal",side).onclick=function(){line=null;draw();setM("cal");};$("#mMea",side).onclick=function(){line=null;draw();setM("mea");};$("#mSpec",side).addEventListener("change",load);load();},"exp2");
 /* 3. magnification math (original) */
 safe(function(){var c=expCard(host,"3. Total magnification and field of view","On a compound microscope, total magnification is eyepiece × objective. The width you can see shrinks as power goes up: field of view = eyepiece field number ÷ objective power.");
  var f=el("div",{class:"ctl",style:"margin:10px 0"},'<label class="f">Eyepiece<select class="field-in" data-k="ep"><option value="10" selected>10×</option><option value="15">15×</option></select></label><label class="f">Objective<select class="field-in" data-k="ob"><option value="4">4× scanning</option><option value="10">10× low power</option><option value="40" selected>40× high dry</option><option value="100">100× oil immersion</option></select></label><label class="f">Field number (printed on the eyepiece)<select class="field-in" data-k="fn"><option value="18" selected>18 mm</option><option value="20">20 mm</option><option value="22">22 mm</option></select></label>');
  var rd=el("div",{class:"read","aria-live":"polite"}),nt=el("p",{style:"margin:6px 0 0"});c.append(f,rd,nt);
  function upd(){var e=+$('[data-k="ep"]',f).value,o=+$('[data-k="ob"]',f).value,fn=+$('[data-k="fn"]',f).value,fov=fn/o,um=fov*1000;rd.textContent=e+" × "+o+" = "+e*o+"× total";
   nt.textContent="Field of view: "+fn+" mm ÷ "+o+" = "+fmtNum(fov,3)+" mm ("+Math.round(um).toLocaleString("en-US")+" µm) across. About "+Math.round(um/7.5).toLocaleString("en-US")+" red blood cells would fit across that circle."+(o===100?" The 100× lens needs a drop of immersion oil between lens and slide.":"");}
  $$("select",f).forEach(function(s){s.addEventListener("change",upd);});upd();},"exp3");
 /* 4. focus challenge (original) */
 safe(function(){var FS=arr(ORIG.FS).filter(function(k){return ph(k);});if(!FS.length)return;
  var c=expCard(host,"4. Focus challenge","The slide starts out of focus. Bring it roughly sharp with the coarse knob, then finish with the fine knob, as you would on a real stand.");
  var two=el("div",{class:"two"}),fr=el("div",{class:"frame"}),im=el("img",{alt:""});fr.append(im);var side=el("div");
  side.innerHTML='<div class="ctl" style="grid-template-columns:minmax(0,1fr)"><label class="f">Coarse focus<input type="range" min="0" max="100" value="50" data-k="c"></label><label class="f">Fine focus<input type="range" min="0" max="100" value="50" data-k="f"></label></div><div class="read" style="margin-top:10px" aria-live="polite"></div>';
  var nb=btn("New slide","btn");nb.style.marginTop="10px";side.append(nb);two.append(fr,side);c.append(two);
  var T=0,K=0;function upd(){var pos=+$('[data-k="c"]',side).value+(+$('[data-k="f"]',side).value-50)/10,d=Math.abs(pos-T);im.style.filter="blur("+Math.min(22,d*0.9).toFixed(2)+"px)";
   $(".read",side).textContent=d<0.35?"Sharp. That is "+ph(FS[K]).n.toLowerCase()+".":d<2?"Close. Use the fine knob.":"Out of focus";}
  function nw(){K=(K+1)%FS.length;var p=ph(FS[K]);im.src=p.img;im.alt=p.n;T=20+Math.random()*60;$('[data-k="c"]',side).value=T>50?8:92;$('[data-k="f"]',side).value=50;upd();}
  $$("input",side).forEach(function(i){i.addEventListener("input",upd);});nb.addEventListener("click",nw);nw();},"exp4");
 /* 5. resolution vs magnification */
 safe(function(){var v=phView("gram");if(!v)return;
  var c=expCard(host,"5. Resolution against magnification","The same 20 µm patch of a Gram-stained bacteria slide, enlarged to the same size three ways. More magnification only helps if the lens can separate finer detail (higher NA).");
  var g=el("div",{class:"minis",style:"margin-top:10px"});c.append(g);
  var cases=[["400×, 40× dry lens (NA 0.65)",0.65,1,1],["1000×, 100× lens with no oil",0.6,0.55,1],["1000×, 100× lens with oil (NA 1.25)",1.25,1,1]];
  cases.forEach(function(k){var fig=el("figure");var h=el("div");fig.append(h);var d=0.61*550/k[1];fig.append(el("figcaption",null,'<b>'+esc(k[0])+'</b><br><span class="mono">d = '+Math.round(d)+' nm</span>'));g.append(fig);
   var fv=FieldView(h,"round",{label:k[0]});LABFV.push(fv);fv.set({layers:[{view:v,fx:0.45,fy:0.5,blurFrac:Math.max(0,d/1000-0.2)/20*0.5+(k[2]<1?0.006:0)}],fieldUm:20,bg:"#efeee6",bright:k[2],contrast:k[2]<1?0.8:1});});
  c.append(el("p",{class:"small",style:"margin-top:10px"},"The dry 100× makes things bigger, but with no oil it cannot collect light at wide angles, so it shows no more detail than the 40×. That is empty magnification. With oil, the cocci separate cleanly."));
  c.append(el("p",{class:"credit"},creditHtml(v.credit)));},"exp5");
 /* 6. iris diaphragm */
 safe(function(){var v=phView("mitosis");if(!v)return;
  var c=expCard(host,"6. The iris diaphragm: contrast against detail","Close the aperture iris and watch the onion root tip cells. Contrast and depth go up; brightness and the finest detail go down.");
  var two=el("div",{class:"two"}),h=el("div",{style:"max-width:360px;width:100%;margin:0 auto"});var side=el("div");two.append(h,side);c.append(two);
  side.innerHTML='<label class="f">Iris opening <output class="out"></output><input type="range" min="5" max="100" value="70"></label><dl class="info"></dl>';
  var fv=FieldView(h,"round",{label:"Onion root tip at 400 times"});LABFV.push(fv);var r=$("input",side);
  function upd(){var f=+r.value/100;$("output",side).textContent=Math.round(f*100)+"% open";var d=1.22*550/(0.65*(1+f));var dof=1*(1+(1-f)*1.2);var con=0.85+(1-f)*0.7,br=0.5+0.5*f;
   fv.set({layers:[{view:v,fx:0.5,fy:0.45,blurFrac:Math.max(0,d/1000-0.27)/40*0.5}],fieldUm:40,bg:"#efeee6",bright:br*1.05,contrast:con});
   $("dl",side).innerHTML='<dt>Finest detail</dt><dd class="mono">'+Math.round(d)+' nm</dd><dt>Contrast</dt><dd class="mono">'+Math.round(con*100)+'%</dd><dt>Brightness</dt><dd class="mono">'+Math.round(br*100)+'%</dd><dt>Depth of field</dt><dd class="mono">'+fmtNum(dof,2)+' µm</dd>';}
  r.addEventListener("input",upd);upd();c.append(el("p",{class:"credit"},creditHtml(v.credit)));},"exp6");
 /* 7. depth of field */
 safe(function(){var v=phView("onion");if(!v)return;
  var c=expCard(host,"7. Depth of field at 4× and 40×","Move the stage a few micrometres away from focus. At 4× the view stays sharp through about 50 µm; at 40× it blurs within 1 µm. Both circles show the same patch of onion skin at the same size, so only the depth of field differs.");
  var g=el("div",{class:"minis",style:"margin-top:10px"});c.append(g);var fvs=[];
  [["4× objective",50],["40× objective",1]].forEach(function(k){var fig=el("figure"),h=el("div");fig.append(h,el("figcaption",null,'<b>'+k[0]+'</b><br><span class="mono">depth of field about '+k[1]+' µm</span>'));g.append(fig);var fv=FieldView(h,"round",{label:k[0]});LABFV.push(fv);fvs.push([fv,k[1]]);});
  var lab=el("label",{class:"f",style:"margin-top:10px"},'Stage distance from focus <output class="out"></output><input type="range" min="-40" max="40" value="0">');c.append(lab);var r=$("input",lab);
  function upd(){var dz=+r.value;$("output",lab).textContent=(dz>0?"+":"")+dz+" µm";fvs.forEach(function(p){var b=Math.abs(dz)<=p[1]*0.5?0:Math.min(20,(Math.abs(dz)/p[1]-0.5)*2.4);p[0].set({layers:[{view:v,fx:0.5,fy:0.5,blur:b}],fieldUm:300,bg:"#efeee6"});});}
  r.addEventListener("input",upd);upd();c.append(el("p",{class:"credit"},creditHtml(v.credit)));},"exp7");
 /* 8. field of view, red blood cells */
 safe(function(){var c=expCard(host,"8. How many red blood cells fit across the field?","A red blood cell is about 7.5 µm wide. With a 10× eyepiece (field number 20 mm), here is how many fit side by side across the circle at each objective.");
  var pick=el("div",{class:"btnrow",style:"margin:10px 0"}),two=el("div",{class:"two"}),fig=el("div",{style:"max-width:340px;width:100%;margin:0 auto"}),nt=el("div");two.append(fig,nt);c.append(pick,two);
  function sh(i){$$("button",pick).forEach(function(b,k){b.classList.toggle("on",k===i);});var o=OBJ[i],F=20000/o.m,n=F/7.5;var shown=Math.min(Math.round(n),160);var r=150,cell=2*r/n;
   var s='<svg viewBox="0 0 300 300" role="img" aria-label="Field of view with '+Math.round(n)+' red cells across"><circle cx="150" cy="150" r="148" fill="#f6efe6" stroke="#222" stroke-width="3"/><clipPath id="rbcClip"><circle cx="150" cy="150" r="147"/></clipPath><g clip-path="url(#rbcClip)">';
   if(n<=160){for(var k=0;k<shown;k++){var x=cell*(k+0.5);s+='<circle cx="'+x.toFixed(2)+'" cy="150" r="'+(cell*0.47).toFixed(2)+'" fill="#d04a4a"/><circle cx="'+x.toFixed(2)+'" cy="150" r="'+(cell*0.2).toFixed(2)+'" fill="#e88"/>';}}
   else{s+='<rect x="0" y="'+(150-Math.max(cell,1)/2).toFixed(2)+'" width="300" height="'+Math.max(cell,1).toFixed(2)+'" fill="#d04a4a"/>';}
   s+='</g></svg>';fig.innerHTML=s;nt.innerHTML='<p class="read">'+Math.round(n).toLocaleString("en-US")+' cells</p><p>Field of view at '+o.m+'×: 20 mm ÷ '+o.m+' = '+fmtUm(F)+'. Dividing by 7.5 µm gives about '+Math.round(n).toLocaleString("en-US")+' red cells across.</p>'+(n>160?'<p class="small muted">Too many to draw one by one at this size: the row of cells shows as a thin red line.</p>':'');}
  OBJ.forEach(function(o,i){pick.append(btn(o.m+"×","btn",function(){sh(i);}));});sh(1);},"exp8");
 /* 9. wavelength and resolution */
 safe(function(){var v=phView("gram");var c=expCard(host,"9. Colour of light and resolution","Shorter wavelengths separate finer detail: d = 0.61 × λ ÷ NA. Blue light (about 450 nm) does better than red (about 650 nm).");
  var two=el("div",{class:"two"}),h=el("div",{style:"max-width:340px;width:100%;margin:0 auto"}),side=el("div");two.append(h,side);c.append(two);
  side.innerHTML='<label class="f">Wavelength λ <output class="out"></output><input type="range" min="400" max="700" value="550" data-k="l"></label><label class="f" style="margin-top:10px">Objective<select class="field-in" data-k="na"><option value="0.25">10×, NA 0.25</option><option value="0.65">40×, NA 0.65</option><option value="1.25" selected>100× oil, NA 1.25</option></select></label><div style="display:flex;align-items:center;gap:10px;margin-top:12px"><span class="sw" style="width:44px;height:44px;border-radius:50%;border:1px solid var(--line)"></span><span class="read" aria-live="polite"></span></div>';
  var fv=v?FieldView(h,"round",{label:"Gram stained bacteria in coloured light"}):null;if(fv)LABFV.push(fv);
  function upd(){var l=+$('[data-k="l"]',side).value,na=+$('[data-k="na"]',side).value,d=0.61*l/na;$("output",side).textContent=l+" nm";$(".sw",side).style.background=wl2rgb(l);$(".read",side).textContent="d = 0.61 × "+l+" ÷ "+na+" = "+Math.round(d)+" nm";
   if(fv)fv.set({layers:[{view:v,fx:0.4,fy:0.55,blurFrac:Math.max(0,d/1000-0.2)/15*0.5}],fieldUm:15,bg:"#f4f4f4",tint:wl2rgb(l),sat:0.4});}
  $$("input,select",side).forEach(function(i){i.addEventListener("input",upd);i.addEventListener("change",upd);});upd();if(v)c.append(el("p",{class:"credit"},creditHtml(v.credit)));},"exp9");
 /* 10. oil immersion */
 safe(function(){var c=expCard(host,"10. Why oil? Refractive index and the cone of light","Light leaves the specimen through glass (refractive index 1.515). In air (1.0) the steep rays bend outwards or reflect back and miss the lens. Immersion oil matches the glass, so the whole cone reaches the lens. NA = n × sin(half the cone angle).");
  var pick=el("div",{class:"btnrow",style:"margin:10px 0"}),two=el("div",{class:"two"}),fig=el("div"),nt=el("div");two.append(fig,nt);c.append(pick,two);
  function sh(oil){$$("button",pick).forEach(function(b,k){b.classList.toggle("on",k===(oil?1:0));});var n2=oil?1.515:1.0;var s='<svg viewBox="0 0 320 260" role="img" aria-label="'+(oil?"With oil, every ray reaches the lens":"In air, steep rays are lost")+'" style="width:100%;max-width:460px;display:block;margin:0 auto">';
   s+='<rect x="0" y="170" width="320" height="60" fill="#bfe0ee" opacity=".55"/><text x="8" y="222" font-size="13" fill="currentColor">cover glass, n = 1.515</text>';
   s+='<rect x="0" y="100" width="320" height="70" fill="'+(oil?"#f2d27a":"none")+'" opacity="'+(oil?0.45:0)+'"/><text x="8" y="160" font-size="13" fill="currentColor">'+(oil?"immersion oil, n = 1.515":"air, n = 1.0")+'</text>';
   s+='<path d="M90 100 Q160 60 230 100 Z" fill="#9ab" stroke="#567"/><rect x="80" y="20" width="160" height="70" rx="8" fill="#c3cbd1" stroke="#556"/><text x="160" y="58" text-anchor="middle" font-size="13" fill="#123">100× objective</text>';
   var src=[160,225],y1=170;var lost=0,kept=0;
   [-66,-55,-44,-33,-22,-11,0,11,22,33,44,55,66].forEach(function(a){var t=a*Math.PI/180;var x1=src[0]+(src[1]-y1)*Math.tan(t);var col="#e0a020";var path="M"+src[0]+" "+src[1]+" L"+x1.toFixed(1)+" "+y1;
    var sin2=1.515*Math.sin(t)/n2;if(Math.abs(sin2)>=1){path+=" L"+(x1+(src[1]-y1)*Math.tan(t)*0.6).toFixed(1)+" "+(y1+(src[1]-y1)*0.6).toFixed(1);col="#d04a4a";lost++;}
    else{var t2=Math.asin(sin2);var x2=x1+(y1-100)*Math.tan(t2);var hit=x2>92&&x2<228;path+=" L"+x2.toFixed(1)+" 100";if(!hit){col="#d04a4a";lost++;}else kept++;}
    s+='<path d="'+path+'" stroke="'+col+'" stroke-width="2" fill="none"/>';});
   s+='<circle cx="160" cy="225" r="4" fill="#123"/><text x="170" y="250" font-size="13" fill="currentColor">specimen</text></svg>';fig.innerHTML=s;
   nt.innerHTML='<p class="read">'+kept+' of '+(kept+lost)+' rays reach the lens</p><p>'+(oil?"Oil has the same refractive index as glass, so rays pass straight on without bending. The lens can gather a cone as wide as its design allows: NA 1.25 here, up to about 1.4.":"Rays steeper than about 41° from the vertical cannot leave glass into air at all (total internal reflection), and others bend outwards past the lens. In air NA can never reach 1.0; in practice about 0.95.")+'</p><p class="small muted">Red rays are lost. Yellow rays reach the objective.</p>';}
  pick.append(btn("Air","btn",function(){sh(false);}),btn("Immersion oil","btn",function(){sh(true);}));sh(false);},"exp10");
};
onShow.lab=function(){LABFV.forEach(function(f){f.schedule();});};

/* ================= zoom ladder (original plus new) ================= */
function ladders(){var all=arr(W.ML_LADDER).concat(arr(W.ML_LADDER_NEW));return all.map(function(l){l=obj(l);var steps=arr(l.steps).map(function(s){
  if(Array.isArray(s)){var p=ph(s[0]);if(!p)return null;return {img:p.img,title:p.n,label:s[1],mag:s[2],text:s[3],w:p.w,z:p.z,credit:p.credit};}
  s=obj(s);var pp=s.key?ph(s.key):null;var img=s.img||(pp&&pp.img);if(!img)return null;return {img:img,title:s.title||s.name||(pp&&pp.n)||"",label:s.label||s.instrument||"",mag:s.mag||"",text:s.text||s.caption||"",w:s.w||s.blurb||(pp&&pp.w)||"",z:s.z||s.size||(pp&&pp.z)||"",credit:s.credit||(pp&&pp.credit)};}).filter(Boolean);return {n:l.n||l.name||"Ladder",steps:steps};}).filter(function(l){return l.steps.length>1;});}
var LADS=[],LI=0,LS=0;
function ladderRender(){var P1=$("#ladPick");P1.innerHTML="";LADS.forEach(function(l,i){P1.append(btn(esc(l.n),"chip"+(i===LI?" on":""),function(){LI=i;LS=0;ladderRender();},{"aria-pressed":i===LI?"true":"false"}));});
 var L=LADS[LI];if(!L)return;var St=$("#ladSteps");St.innerHTML="";L.steps.forEach(function(s,i){St.append(btn("Step "+(i+1)+": "+esc(s.label)+"<small>"+esc(s.mag)+"</small>",i===LS?"on":"",function(){LS=i;ladderRender();},{"aria-pressed":i===LS?"true":"false"}));});
 var s=L.steps[LS];var im=$("#ladImg");im.style.visibility="";im.onerror=function(){this.style.visibility="hidden";};im.src=s.img;im.alt=s.title;
 $("#ladNotes").innerHTML='<h3>'+esc(s.title)+'</h3><p class="small muted" style="margin:4px 0 8px">'+esc(s.label)+(s.mag?", "+esc(s.mag):"")+'</p><p>'+esc(s.text)+'</p>'+(s.w?'<p>'+esc(s.w)+'</p>':'')+(s.z?'<h4>Typical size</h4><p class="mono small">'+esc(s.z)+'</p>':'')+'<p class="credit">'+creditHtml(s.credit)+'</p>';}
initFns.ladder=function(){LADS=ladders();if(!LADS.length){$("#ladNotes").innerHTML='<p class="muted">No ladders available.</p>';return;}ladderRender();};

/* ================= size ruler, hair, converter (original, expanded) ================= */
initFns.scale=function(){var U=$("#unitCards");arr(ORIG.UNITS).forEach(function(u){U.append(el("div",{class:"card"},'<b>'+esc(u[0])+'</b><span>'+esc(u[1])+'</span><p>'+esc(u[2])+'</p>'));});
 var LO=-11,HI=-3;var ax=$("#axis");["10 pm","1 nm","100 nm","10 µm","1 mm"].forEach(function(t){ax.append(el("span",null,esc(t)));});
 var rows=arr(ORIG.RUL).concat(arr(ORIG.RUL_NEW)).slice().sort(function(a,b){return b.m-a.m;});var R=$("#ruler");var first=null;
 rows.forEach(function(o){var pct=Math.max(1.5,(Math.log10(o.m)-LO)/(HI-LO)*100);var b=el("button",{type:"button",class:"rrow"+(o.lim?" lim":"")+(o.add?" add":"")},'<span>'+esc(o.n)+'</span><span><span class="b" style="width:'+pct.toFixed(1)+'%"></span></span><span class="mono">'+esc(fmtM(o.m))+'</span>');
  b.addEventListener("click",function(){$$(".rrow",R).forEach(function(x){x.classList.remove("on");x.setAttribute("aria-pressed","false");});b.classList.add("on");b.setAttribute("aria-pressed","true");hair(o);});R.append(b);if(o.n==="Red blood cell")first=b;});
 function hair(o){var H=7.5e-5,n=H/o.m;$("#hairN").textContent=n>=1?Math.round(n).toLocaleString("en-US"):"less than 1";
  $("#hairWhat").textContent=n>=1?'"'+o.n+'" ('+fmtM(o.m)+') lined up side by side would span one hair.':'"'+o.n+'" ('+fmtM(o.m)+') is wider than a hair. About '+(1/n).toFixed(1)+' hairs fit across it.';
  var st=$("#hairStrip");st.innerHTML="";var k=Math.min(Math.round(n),60);if(n>=1){for(var i=0;i<k;i++){var d=el("i");d.style.left=(i/k*100)+"%";d.style.width=Math.max(0.4,100/k-0.6)+"%";st.append(d);}}else{var d2=el("i");d2.style.left="0";d2.style.width="100%";st.append(d2);}}
 if(first)first.click();
 function conv(){var m=parseFloat($("#cvVal").value)*parseFloat($("#cvUnit").value);var o=$("#cvOut");if(!isFinite(m)||m<=0){o.innerHTML="<dt>Enter a length above zero</dt><dd></dd>";return;}
  o.innerHTML=[["mm",1e-3],["µm",1e-6],["nm",1e-9],["Å",1e-10],["pm",1e-12]].map(function(p){return '<dt>'+p[0]+'</dt><dd class="mono">'+(+(m/p[1]).toPrecision(6)).toLocaleString("en-US",{maximumSignificantDigits:6})+'</dd>';}).join("");}
 $("#cvVal").addEventListener("input",conv);$("#cvUnit").addEventListener("change",conv);conv();};

/* ================= what each can see ================= */
initFns.limits=function(){var LR=arr(ORIG.LR),LT=obj(ORIG.LT),T=$("#limTable");var rows=[];
 arr(ORIG.SCOPES).forEach(function(sc){if(LT[sc.id])rows.push({name:sc.name,cells:LT[sc.id].map(function(c){return [c.charAt(0),c.slice(2)];})});});
 var skip={stereo:1,brightfield:1,darkfield:1,phase:1,fluor:1,sem:1,tem:1};
 arr(REF.types).forEach(function(t){if(!t||!t.id||skip[t.id]||!arr(t.canSee).length)return;var cells=arr(t.canSee).slice(0,6).map(function(c){if(Array.isArray(c))return [String(c[0]||"p").charAt(0).toLowerCase(),String(c[1]||"")];var s=String(c);return [s.charAt(0).toLowerCase(),s.replace(/^[ypn]\|/,"")];});while(cells.length<6)cells.push(["p","No details given."]);rows.push({name:t.name,cells:cells});});
 var h="<thead><tr><th scope=\"col\">Microscope</th>"+LR.map(function(r){return '<th scope="col">'+esc(r)+'</th>';}).join("")+"</tr></thead><tbody>";
 rows.forEach(function(r,ri){h+='<tr><th scope="row">'+esc(r.name)+'</th>'+r.cells.map(function(c,i){var k="ynp".indexOf(c[0])>=0?c[0]:"p";return '<td><button type="button" class="'+k+'" data-r="'+ri+'" data-i="'+i+'">'+(k==="y"?"Yes":k==="p"?"Limited":"No")+'</button></td>';}).join("")+'</tr>';});T.innerHTML=h+"</tbody>";
 function why(b){$$("button",T).forEach(function(x){x.classList.remove("on");x.setAttribute("aria-pressed","false");});b.classList.add("on");b.setAttribute("aria-pressed","true");var r=rows[+b.dataset.r],c=r.cells[+b.dataset.i];
  $("#limWhy").innerHTML='<h3>'+esc(LR[+b.dataset.i])+' under a '+esc(String(r.name).toLowerCase())+'</h3><p style="margin:6px 0 0">'+esc(c[1])+'</p>';}
 T.addEventListener("click",function(e){var b=e.target.closest("button");if(b)why(b);});var f=$('button[data-r="5"][data-i="0"]',T)||$("button",T);if(f)why(f);};

/* ================= history, glossary, careers ================= */
var HIST_FALLBACK=[{year:1665,title:"Hooke names the cell",text:"Robert Hooke publishes Micrographia, with drawings of cork seen through his compound microscope. He calls the little boxes cells."},
 {year:1676,title:"Leeuwenhoek sees living microbes",text:"Antonie van Leeuwenhoek, using tiny single-lens microscopes he made himself, describes swimming 'animalcules' in water."},
 {year:1873,title:"Abbe explains the light limit",text:"Ernst Abbe shows that the finest detail a light microscope can separate depends on the wavelength of light and the lens's numerical aperture."},
 {year:1931,title:"The first electron microscope",text:"Ernst Ruska and Max Knoll build the first electron microscope. Ruska shared the 1986 Nobel Prize in Physics for it."},
 {year:1953,title:"Phase contrast wins a Nobel Prize",text:"Frits Zernike receives the Nobel Prize in Physics for phase contrast, which makes clear living cells visible without stain."},
 {year:1981,title:"The scanning tunnelling microscope",text:"Gerd Binnig and Heinrich Rohrer build the STM and see single atoms. They shared the 1986 Nobel Prize in Physics."},
 {year:2014,title:"Super-resolution light microscopy",text:"Eric Betzig, Stefan Hell and William Moerner receive the Nobel Prize in Chemistry for breaking the light limit with fluorescence."},
 {year:2017,title:"Cryo-electron microscopy",text:"Jacques Dubochet, Joachim Frank and Richard Henderson receive the Nobel Prize in Chemistry for cryo-EM of biomolecules."}];
initFns.history=function(){var host=$("#histHost");var t=arr(REF.timeline).filter(function(x){return x&&x.title;});if(!t.length)t=HIST_FALLBACK;
 t=t.slice().sort(function(a,b){return (parseFloat(a.year)||0)-(parseFloat(b.year)||0);});var box=el("div",{class:"timeline"});
 t.forEach(function(e){var d=el("article",{class:"tl"},'<div class="yr">'+esc(e.year)+'</div><h3>'+esc(e.title)+'</h3>'+(e.who?'<p class="small muted" style="margin:2px 0 6px">'+esc(e.who)+'</p>':'')+'<p>'+esc(e.text||"")+'</p>'+(e.img?imgTag(e.img,e.title):""));box.append(d);});host.append(box);};
var GLOSS_FALLBACK=[{t:"Condenser",d:"Lenses under the stage that focus lamp light onto the specimen."},{t:"Depth of field",d:"How thick a slice of the specimen is sharp at once. It shrinks as magnification rises."},{t:"Field of view",d:"The width of the circle you see. Field number ÷ objective magnification."},{t:"Numerical aperture (NA)",d:"How wide a cone of light a lens can gather. Higher NA means finer detail."},{t:"Parfocal",d:"Objectives built so the image stays nearly in focus when you turn from one to another."},{t:"Resolution",d:"The smallest distance between two points that still look separate."},{t:"Working distance",d:"The gap between the front of the objective and the cover slip."}];
initFns.glossary=function(){var g=arr(REF.glossary).filter(function(x){return x&&x.t;});if(!g.length)g=GLOSS_FALLBACK;g=g.slice().sort(function(a,b){return String(a.t).localeCompare(String(b.t));});
 var host=$("#glHost"),letters=$("#glLetters");
 function draw(q){q=(q||"").toLowerCase();host.innerHTML="";letters.innerHTML="";var by={};g.forEach(function(x){if(q&&(String(x.t)+" "+String(x.d)).toLowerCase().indexOf(q)<0)return;var L=String(x.t).charAt(0).toUpperCase();(by[L]=by[L]||[]).push(x);});
  var keys=Object.keys(by).sort();if(!keys.length){host.append(el("p",{class:"empty"},"No words match. Try a shorter search."));return;}
  keys.forEach(function(L){var a=el("a",{href:"#glossary"},esc(L));a.addEventListener("click",function(e){e.preventDefault();var t=D.getElementById("gl-"+L);if(t)t.scrollIntoView({block:"start"});});letters.append(a);
   var sec=el("section",{id:"gl-"+L,style:"scroll-margin-top:120px"});sec.append(el("h3",{style:"margin:14px 0 6px;color:var(--lamp)"},esc(L)));var dl=el("dl",{class:"gl"});
   by[L].forEach(function(x){dl.append(el("dt",null,esc(x.t)),el("dd",null,esc(x.d)+(x.see?' <span class="small muted">See also: '+esc(Array.isArray(x.see)?x.see.join(", "):x.see)+'</span>':'')));});sec.append(dl);host.append(sec);});}
 $("#glSearch").addEventListener("input",function(){draw(this.value.trim());});draw("");};
initFns.careers=function(){var host=$("#carHost");var c=arr(REF.careers).filter(function(x){return x&&x.title;});
 if(!c.length){host.append(el("p",{class:"empty"},"Careers load with the reference file."));return;}
 c.forEach(function(x){var sc=Array.isArray(x.scopes)?x.scopes.join(", "):(x.scopes||"");host.append(el("article",{class:"card"},'<h3>'+esc(x.title)+'</h3>'+(x.field?'<p class="small muted" style="margin:2px 0 8px">'+esc(x.field)+'</p>':'')+'<p>'+esc(x.what||"")+'</p>'+(sc?'<p class="small"><b>Microscopes used:</b> '+esc(sc)+'</p>':'')+(x.path?'<p class="small"><b>How to get there:</b> '+esc(x.path)+'</p>':'')));});};

/* ================= photo credits ================= */
initFns.credits=function(){$("#creditNote").textContent=(ORIG.NOTE||"")+" Every photo used in Microscope Lab 2 is listed here.";var seen={},list=[];
 function add(img,c,label){if(!img||seen[img])return;c=obj(c);seen[img]=1;list.push({img:img,c:c,label:label});}
 SLIDES.forEach(function(s){s.views.forEach(function(v){add(v.img,v.credit,s.name+" ("+scope(v.scope).name+")");});});
 CHAINS.forEach(function(ch){ch.steps.forEach(function(s){add(s.img,s.credit,ch.name);});});
 Object.keys(PHOTOS).forEach(function(k){add(PHOTOS[k].img,PHOTOS[k].credit,PHOTOS[k].n);});
 ladders().forEach(function(l){l.steps.forEach(function(s){add(s.img,s.credit,s.title);});});
 var host=$("#credHost");host.append(el("p",{class:"small muted"},list.length+" photos"));
 list.forEach(function(x){var c=x.c;host.append(el("div",{class:"card"},imgTag(x.img,"")+'<div><b>'+esc(x.label)+'</b><p class="small" style="margin:4px 0 0">'+(c.title?esc(c.title)+'<br>':'')+'By '+esc(c.author||"see source page")+'. Licence: '+esc(c.license||"see source page")+'.</p>'+(c.page?'<p class="small" style="margin:2px 0 0"><a href="'+esc(c.page)+'" target="_blank" rel="noopener">Source page on Wikimedia Commons</a></p>':'')+'</div>'));});
 var src=arr(REF.sources),sh=$("#srcHost");if(!src.length){sh.innerHTML='<p class="muted">Reference sources load with the reference file.</p>';return;}
 var ul=el("ul");src.forEach(function(s){s=obj(s);var ok=/^https:\/\//.test(String(s.url||""));ul.append(el("li",{style:"margin-bottom:6px"},(ok?'<a href="'+esc(s.url)+'" target="_blank" rel="noopener">'+esc(s.title||s.url)+'</a>':esc(s.title||""))+(s.note?' <span class="small muted">'+esc(s.note)+'</span>':'')));});sh.append(ul);};

/* ================= start ================= */
function boot(){applyTheme();buildNav();var mb=$("#menuBtn");if(mb)mb.addEventListener("click",openMenu);
 W.addEventListener("hashchange",route);if(!location.hash)safe(function(){history.replaceState(null,"","#bench");},"hash");route();}
if(D.readyState==="loading")D.addEventListener("DOMContentLoaded",boot);else boot();
W.ML2={slides:SLIDES,chains:CHAINS,state:B,go:go,setSlide:setSlide,setType:setType};
})();
