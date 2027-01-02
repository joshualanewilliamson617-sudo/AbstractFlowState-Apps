"""Puts the animal photo pins into Earth-Scope/index.html.
Run from the repo root:  python docs/fleet/history/earth-scope/animal-photos/build.py
It can be run again and again: it replaces what it put in last time.
Reads animals.json and photos/NN.jpg from this folder. Changes nothing else in the app."""
import base64, json, os, re, sys
HERE = os.path.dirname(os.path.abspath(__file__))
APP = os.path.join(HERE, '..', '..', '..', '..', '..', 'Earth-Scope', 'index.html')
animals = json.load(open(os.path.join(HERE, 'animals.json'), encoding='utf-8'))
for a in animals:
    raw = open(os.path.join(HERE, 'photos', a['file']), 'rb').read()
    a['img'] = 'data:image/jpeg;base64,' + base64.b64encode(raw).decode()
data = json.dumps([{k: a[k] for k in ('g', 'n', 's', 'lat', 'lon', 'w', 'img', 'by', 'lic', 'licurl', 'page')} for a in animals],
                  ensure_ascii=False, separators=(',', ':')).replace('</', '<\\/')

CSS = r'''
/* APH-CSS-START animal photo pins, added 2027-01-02 by docs/fleet/history/earth-scope/animal-photos/build.py */
.lbl.aph{pointer-events:auto;cursor:pointer;width:48px;height:48px;border-radius:50%;overflow:hidden;border:2px solid var(--gold);background:var(--panel);box-shadow:0 0 6px var(--black);text-shadow:none;z-index:1}
.lbl.aph img{display:block;width:100%;height:100%;object-fit:cover;pointer-events:none}
.lbl.aph:hover,.lbl.aph:focus-visible,.lbl.aph.sel{border-color:var(--teal-glow);z-index:2;outline:none}
@media (min-width:721px) and (min-height:501px){.lbl.aph{width:56px;height:56px}}
.aphbig{display:block;width:100%;height:auto;border-radius:8px;margin:0 0 8px}
.aphrow{margin:0 0 12px}.aphrow .mseg{margin-top:6px;display:flex;flex-wrap:wrap;gap:6px}.aphrow .mseg button,.aphrow .mseg button:first-child,.aphrow .mseg button:last-child,.aphrow .mseg button:not(:first-child){flex:1 1 30%;min-width:0;white-space:nowrap;border-radius:8px}
/* APH-CSS-END */
'''
SHEET = r'''<!--APH-SHEET-START--><p class="sect">Animal photos</p><div class="aphrow"><div class="layers"><button data-aph="1" aria-pressed="${APH.on}">Animal photo pins</button></div>
  <div class="seg mseg" role="group" aria-label="Animal group shown">${APH.groups.map((t,i)=>`<button data-aphg="${i}" aria-pressed="${i===APH.g}">${t}</button>`).join("")}</div></div><!--APH-SHEET-END-->'''
WIRE = r'''/*APH-WIRE-START*/$("ly-body").querySelectorAll("[data-aph]").forEach(b=>b.onclick=()=>aphSet(!APH.on,APH.g));$("ly-body").querySelectorAll("[data-aphg]").forEach(b=>{b.style.borderLeft=getComputedStyle(b).borderTop;b.onclick=()=>aphSet(true,+b.dataset.aphg);});/*APH-WIRE-END*/
  '''
JS = r'''
/* APH-JS-START animal photo pins (added 2027-01-02, Lane's request): animals as round photos where they live.
   Mammals, amphibians, fish and reptiles. One group shows at a time. The switch and the group buttons are in Layers.
   Photos are from Wikimedia Commons; each card names the photographer and the licence. Built in by animal-photos/build.py. */
const APH={on:recall("aph")!=="0",g:Math.max(0,Math.min(5,+(recall("aphG")||0)||0)),made:false,list:null,groups:["Mammals","Amphibians","Fish","Reptiles","Ocean","Birds"]};
function aphData(){return APH.list||(APH.list=JSON.parse($("aphData").textContent));}
function aphMake(){if(APH.made)return;APH.made=true;
  aphData().forEach((a,i)=>{const L=mkLabel("","aph",a.lat,a.lon,0,99,()=>aphOpen(i)),e=L.e;a.L=L;
    e.innerHTML=`<img alt="" draggable="false" src="${a.img}">`;e.title=a.n;e.tabIndex=0;e.setAttribute("role","button");e.setAttribute("aria-label",a.n+", photo. Opens its card.");
    e.addEventListener("keydown",k=>{if(k.key==="Enter"||k.key===" "){k.preventDefault();k.stopPropagation();aphOpen(i);}});
    L.vis2=v=>{if(!APH.on||a.g!==APH.g||state.body!=="earth"||drift.on||anSpotsOn())return false;surfPoint(a.lat,a.lon,.003,v);return facing(v);};});}
function aphOpen(i){const a=aphData()[i];topicHint="life";selTarget={ll:{lat:a.lat,lon:a.lon},label:a.L};
  showCard(`${esc(a.n)}<small>${esc(APH.groups[a.g])} · ${esc(a.s)}</small>`,
    `<img class="aphbig" alt="${esc(a.n)}" src="${a.img}"><p><b>Where it lives:</b> ${esc(a.w)}.</p>
     <p class="src">Photo: ${esc(a.by||"see the photo's page")}. Licence: ${a.licurl?`<a href="${esc(a.licurl)}" target="_blank" rel="noopener">${esc(a.lic)}</a>`:esc(a.lic)}. <a href="${esc(a.page)}" target="_blank" rel="noopener">The photo on Wikimedia Commons</a>. Made smaller to fit here.</p>`);}
function aphSet(on,g){APH.on=on;APH.g=g;store("aph",on?"1":"0");store("aphG",String(g));if(on)aphMake();renderLayers(false);}
if(APH.on)aphMake();
/* APH-JS-END */
'''
SRC = '''  ["Animal photo pins","Wikimedia Commons photographers, each named on the animal's card","Public domain, CC BY or CC BY-SA, named on each card","Jan 2, 2027","https://commons.wikimedia.org/"],/*APH-SRC*/
'''
DATA = '<script type="application/json" id="aphData">' + data + '</script><!--APH-DATA-END-->\n'

s = open(APP, encoding='utf-8', newline='').read()
# take out what an earlier run put in
s = re.sub(r'\n/\* APH-CSS-START.*?/\* APH-CSS-END \*/\n', '\n', s, flags=re.S)
s = re.sub(r'<!--APH-SHEET-START-->.*?<!--APH-SHEET-END-->', '', s, flags=re.S)
s = re.sub(r'/\*APH-WIRE-START\*/.*?/\*APH-WIRE-END\*/\n  ', '', s, flags=re.S)
s = re.sub(r'\n/\* APH-JS-START.*?/\* APH-JS-END \*/\n', '\n', s, flags=re.S)
s = re.sub(r'  \["Animal photo pins".*?/\*APH-SRC\*/\n', '', s, flags=re.S)
s = re.sub(r'<script type="application/json" id="aphData">.*?</script><!--APH-DATA-END-->\n', '', s, flags=re.S)
def once(a, b):
    global s
    assert s.count(a) == 1, (s.count(a), a[:70])
    s = s.replace(a, b)
once('#anicard{left:12px;top:12px;', CSS.strip('\n') + '\n#anicard{left:12px;top:12px;')
once('<p class="sect">Layers</p><div class="layers">${b}</div>', '<p class="sect">Layers</p><div class="layers">${b}</div>' + SHEET)
once('$("ly-body").querySelectorAll("[data-k]").forEach(btn=>btn.onclick=()=>toggle(btn.dataset.k));', WIRE + '$("ly-body").querySelectorAll("[data-k]").forEach(btn=>btn.onclick=()=>toggle(btn.dataset.k));')
once('// each frame: step aside for a detail card, and close when the globe goes to the Moon or back in time', JS.strip('\n') + '\n// each frame: step aside for a detail card, and close when the globe goes to the Moon or back in time')
once('  ["Animals: named species, Base list COL26"', SRC + '  ["Animals: named species, Base list COL26"')
i = s.index('<script'); s = s[:i] + DATA + s[i:]
open(APP, 'w', encoding='utf-8', newline='').write(s)
print('built', os.path.normpath(APP), len(s.encode('utf-8')), 'bytes,', len(animals), 'animals')
