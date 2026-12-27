#!/usr/bin/env python3
"""Puts biology-and-dna-2.html together from the three untouched originals.

Run from the repo's main folder:   python docs/fleet/history/biology-and-dna-2/build/build.py

  original/biology-and-dna.html        the base page (header, styles, lessons, code)
  original/dna-rna-explorer.html       the model's code is lifted from here, word for word
  original/human-genetics-course.html  held whole, byte for byte, as a data block
  build/model.html                     the model's markup and styles (sealed in a shadow root)
  build/shell.css, build/shell.js      the opening-screen parts and the course frame
  build/theme.css                      the new palette and look for Biology and DNA
  build/course-theme.css               the new palette for the course, added to its frame when it opens
  build/facts.json                     the approved fact updates (old sentence, new sentence, source)
  build/innovation.json, innovation.js the Innovation and Breakthroughs page and its entries

Every change to the originals' text is an exact find-and-replace that must match the stated
number of times, so the build stops instead of guessing if a source ever differs.
"""
import os, json, sys

HERE = os.path.dirname(os.path.abspath(__file__))
HIST = os.path.dirname(HERE)
REPO = os.path.abspath(os.path.join(HIST, "..", "..", "..", ".."))
ORIG = os.path.join(HIST, "original")
OUT = os.path.join(REPO, "biology-and-dna-2.html")

def read(p):
    with open(p, encoding="utf-8", newline="") as f:
        return f.read()

def swap(text, old, new, count=1, what=""):
    n = text.count(old)
    if n != count:
        sys.exit("BUILD STOPPED: expected %d match(es), found %d, for: %s" % (count, n, what or old[:70]))
    return text.replace(old, new)

A = read(os.path.join(ORIG, "dna-rna-explorer.html"))
B = read(os.path.join(ORIG, "human-genetics-course.html"))
C = read(os.path.join(ORIG, "biology-and-dna.html"))
for name, t in (("A", A), ("B", B), ("C", C)):
    if "\r" in t:
        sys.exit("BUILD STOPPED: original %s has Windows line endings; it must be the copy as stored in Git" % name)
model_html = read(os.path.join(HERE, "model.html")).replace("\r\n", "\n").strip()
shell_css = read(os.path.join(HERE, "shell.css")).replace("\r\n", "\n").strip()
shell_js = read(os.path.join(HERE, "shell.js")).replace("\r\n", "\n").strip()
theme_css = read(os.path.join(HERE, "theme.css")).replace("\r\n", "\n").strip()
course_css = read(os.path.join(HERE, "course-theme.css")).replace("\r\n", "\n").strip()
assert "<" not in course_css
news = json.loads(read(os.path.join(HERE, "innovation.json")))
news_data = json.dumps(news, ensure_ascii=False).replace("<", "\\u003c")
news_js = read(os.path.join(HERE, "innovation.js")).replace("\r\n", "\n").strip()
# the info check of 26 December 2026: each approved change is an exact old sentence -> new sentence
facts = json.loads(read(os.path.join(HERE, "facts.json")))
def apply_facts(text, app):
    for f in facts:
        if f["app"] != app:
            continue
        old = f.get("raw_old") or json.dumps(f["old"], ensure_ascii=False)[1:-1]
        new = f.get("raw_new") or json.dumps(f["new"], ensure_ascii=False)[1:-1]
        text = swap(text, old, new, f.get("count", 1), "fact, lesson %s: %s" % (f["lesson"], f["old"][:50]))
    return text
MONTHS = "January February March April May June July August September October November December".split()
news_stamp = MONTHS[int(news["updated"][5:7]) - 1] + " " + news["updated"][:4]

# ---------- A: lift the model's code (base data through the controls), word for word ----------
BAR = "/* ============================================================\n   "
a0 = A.index(BAR + "BASE DATA")
a1 = A.index(BAR + "LOOP")
m = A[a0:a1]
# the canvas and stage come from the shadow root, found by the shell
m = swap(m, "var canvas = document.getElementById('c');\nvar stage  = document.getElementById('stage');\n", "", 1, "canvas and stage lookups")
m = swap(m, "document.getElementById(", "sr.getElementById(", 10, "the model's id lookups")
# ask for a drawing whenever something changes (the old loop drew 60 times a second, always)
m = swap(m, "    view.pitch = Math.max(-1.35, Math.min(1.35, view.pitch - dy * 0.0060));\n  }\n});",
            "    view.pitch = Math.max(-1.35, Math.min(1.35, view.pitch - dy * 0.0060));\n  }\n  kick();\n});", 1, "pointermove")
m = swap(m, "  if (moved < 6) pick(e);\n  panning = false;\n});",
            "  if (moved < 6) pick(e);\n  panning = false;\n  kick();\n});\n"
            "window.addEventListener('pointercancel', function(){\n  if (!dragging) return;\n"
            "  dragging = false; panning = false; stage.classList.remove('dragging');\n  kick();\n});", 1, "pointerup")
m = swap(m, "  e.preventDefault();\n  view.dist = Math.max(28, Math.min(520, view.dist * (1 + (e.deltaY > 0 ? 0.11 : -0.11))));\n}",
            "  var nd = Math.max(28, Math.min(520, view.dist * (1 + (e.deltaY > 0 ? 0.11 : -0.11))));\n"
            "  if (nd === view.dist) return;   /* zoomed all the way: let the page scroll */\n"
            "  e.preventDefault();\n  view.dist = nd;\n  kick();\n}", 1, "wheel")
m = swap(m, "    dragging = false;\n    pinchDist = Math.hypot(", "    dragging = false;\n    kick();\n    pinchDist = Math.hypot(", 1, "pinch start")
m = swap(m, "    pinchDist = d;\n  }", "    pinchDist = d;\n    kick();\n  }", 1, "pinch move")
m = swap(m, "function select(mesh){\n", "function select(mesh){\n  kick();\n", 1, "select")
m = swap(m, "function setSpin(on){ autoSpin = on; bSpin.setAttribute('aria-pressed', on ? 'true':'false'); }",
            "function setSpin(on){ autoSpin = on; bSpin.setAttribute('aria-pressed', on ? 'true':'false'); kick(); }", 1, "setSpin")
m = swap(m, "  build();\n  resetTranscription();\n}", "  build();\n  resetTranscription();\n  kick();\n}", 1, "rebuild")
m = swap(m, "  if (!transcribing) resetTranscription(); else bubble = -5;\n});",
            "  if (!transcribing) resetTranscription(); else bubble = -5;\n  kick();\n});", 1, "transcribe button")
m = swap(m, "  view.panX = HOME.panX; view.panY = HOME.panY;\n});",
            "  view.panX = HOME.panX; view.panY = HOME.panY;\n  kick();\n});", 1, "reset view button")
# sharper picture: draw at 2 to 3 times the screen's own dots (the old cap was 2, and 1 on a plain screen)
m = swap(m, "renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));", "renderer.setPixelRatio(Math.min(Math.max(window.devicePixelRatio || 1, 2), 3));", 1, "pixel ratio")
m = swap(m, "  cv.width = 256; cv.height = 96;\n  var ctx = cv.getContext('2d');\n  ctx.fillStyle = color || '#cfe0ff';\n  ctx.font = '600 56px \"Space Grotesk\", sans-serif';\n  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';\n  ctx.fillText(text, 128, 50);\n",
            "  var ctx = cv.getContext('2d');\n  var FONT = '600 112px \"Space Grotesk\", sans-serif';\n  ctx.font = FONT;\n  cv.width = Math.max(512, Math.ceil(ctx.measureText(text).width) + 64); cv.height = 192;\n  ctx.fillStyle = color || '#cfe0ff';\n  ctx.font = FONT;\n  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';\n  ctx.fillText(text, cv.width / 2, 100);\n", 1, "label picture")
m = swap(m, "  sp.scale.set(14, 5.25, 1);\n", "  sp.scale.set(14 * cv.width / 512, 5.25, 1);\n", 1, "label size")
shell_js = swap(shell_js, "/*MODEL_CODE*/", m.rstrip("\n"), 1, "model code slot")
shell_js = swap(shell_js, "'/*COURSE_CSS*/'", json.dumps(course_css), 1, "course palette slot")

# ---------- B: the whole course as one JSON string; every "<" is written as \u003c ----------
B2 = apply_facts(B, "B")
# course bug 1: "Change a base" went dead after the repair tab (its click handler was overwritten)
B2 = swap(B2, "$('#mt').onclick=e=>{const t=e.target,b=t.closest('.bs[data-i]');if(b){sel=+b.dataset.i;draw();return}",
              "$('#mt').addEventListener('click',e=>{if(tab)return;const t=e.target,b=t.closest('.bs[data-i]');if(b){sel=+b.dataset.i;draw();return}", 1, "course: change a base")
B2 = swap(B2, "else if(t.dataset.pre){seq=HBB;hist=[];pre[t.dataset.pre]();draw()}};", "else if(t.dataset.pre){seq=HBB;hist=[];pre[t.dataset.pre]();draw()}});", 1, "course: change a base, end")
# course bug 2: chromosome Y could never be opened (X and Y shared one click target)
B2 = swap(B2, '<g>${ideo(pr[0],h,col)}</g><g transform="translate(19,0)">${ideo(pr[1],h,col)}</g>',
              '<g data-i="${CH.indexOf(pr[0])}">${ideo(pr[0],h,col)}</g><g data-i="${CH.indexOf(pr[1])}" transform="translate(19,0)">${ideo(pr[1],h,col)}</g>', 1, "course: chromosome Y")
# course bug 3: a change after an early stop codon was called "Silent" (the ribosome never reads that far)
B2 = swap(B2, "let type,why;\n    if(kind!='sub'){",
              "let type,why;\n    if(pa==pb&&pa.includes('*')&&Math.floor(i/3)>=pa.length){type='After the stop codon: not read';why='This base comes after an early stop codon. The ribosome stops before it gets here, so this change is never read and the protein stays the same.'}\n    else if(kind!='sub'){", 1, "course: change after a stop codon")
# the "How it looks" notes describe a picture to imagine, not a screen in the app: say so above each one
B2 = swap(B2, '<div class="note">${l.look}</div>',
              '<div class="note"><p><b>Picture this in your mind.</b> It is a description to imagine, not a screen in this app. Where this course has a drawing for it, the button is above.</p>${l.look}</div>', 1, "course: how it looks note")
# Lane's wording rule, three course lines
B2 = swap(B2, "(for example limb, brain, gut)", "(for example limb, nervous system, gut)", 1, "course wording 4.3")
B2 = swap(B2, "prevents the brain damage the condition would otherwise cause", "prevents the damage to the developing nervous system that the condition would otherwise cause", 1, "course wording 7.4")
B2 = swap(B2, '"Skin, bone, blood, brain"', '"Skin, bone, blood, nerves"', 1, "course wording 10.3 quiz")
course_data = json.dumps(B2, ensure_ascii=False).replace("<", "\\u003c")
assert "<" not in course_data
assert json.loads(course_data) == B2

# ---------- C: the base page ----------
out = apply_facts(C, "C")
out = swap(out, "<title>Biology and DNA: From Jungles to Molecules</title>", "<title>Biology and DNA 2</title>", 1, "title")
FONTS_C = '<link href="https://fonts.googleapis.com/css2?family=Literata:opsz,wght@7..72,500;7..72,650&family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet">\n'
out = swap(out, FONTS_C, FONTS_C + '<link href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;500;700&display=swap" rel="stylesheet">\n', 1, "fonts")
out = swap(out, "</style>\n</head>", "</style>\n<style>\n" + shell_css + "\n</style>\n<style>\n" + theme_css + "\n</style>\n</head>", 1, "end of styles")
out = swap(out, ' <main id="main" tabindex="-1"><p style="padding:24px">Loading the curriculum…</p></main>\n',
    ' <main id="bd2Main" tabindex="-1">\n'
    '  <div id="bd2Top" hidden>\n'
    '   <div id="bd2Model"></div>\n'
    '   <div class="bd2-go"><button type="button" class="bd2-coursebtn" id="bd2CourseBtn">Human Genetics Course</button>'
    '<a class="bd2-newsbtn" id="bd2NewsBtn" href="#innovation">Innovation and Breakthroughs <small>Updated ' + news_stamp + '</small></a></div>\n'
    '  </div>\n'
    '  <div id="main"><p style="padding:24px">Loading the curriculum…</p></div>\n'
    ' </main>\n', 1, "main")
ADD = (
    '<div class="bd2-course" id="bd2Course" role="dialog" aria-label="Human Genetics Course" hidden>\n'
    ' <div class="bd2-coursebar"><button type="button" class="bd2-back" id="bd2CourseBack">← Back to opening screen</button></div>\n'
    ' <div class="bd2-frame" id="bd2CourseFrame"></div>\n'
    '</div>\n'
    + model_html + '\n'
    '<script id="bd2CourseData" type="application/json">' + course_data + '</script>\n'
    '<script id="bd2News" type="application/json">' + news_data + '</script>\n'
    '<script>\n' + shell_js + '\n</script>\n'
)
out = swap(out, "<script>\n{\nconst D = JSON.parse(document.getElementById('data').textContent);",
           ADD + "<script>\n{\nconst D = JSON.parse(document.getElementById('data').textContent);", 1, "before the lessons code")
out = swap(out, "  $('#main').innerHTML = h;\n  document.title = (title ? title + ' · ' : '') + 'Biology and DNA: From Jungles to Molecules';",
           "  BD2.home(title === null);\n  $('#main').innerHTML = h;\n  document.title = (title ? title + ' · ' : '') + 'Biology and DNA 2';", 1, "setMain")
out = swap(out, "  h += '</article>';\n  $('#main').innerHTML = h;\n}", "  h += '</article>';\n  BD2.home(false);\n  $('#main').innerHTML = h;\n}", 1, "searchView")

out = swap(out, "function route() {\n", news_js + "\nfunction route() {\n", 1, "innovation page")
out = swap(out, "  else if (h === 'review') reviewView();\n", "  else if (h === 'review') reviewView();\n  else if (h === 'innovation') innovationView();\n", 1, "innovation route")
out = swap(out, """<a href="#glossary">Glossary (' + stats.terms + ' terms)</a></div>';""",
           """<a href="#glossary">Glossary (' + stats.terms + ' terms)</a><a href="#innovation">Innovation and Breakthroughs</a></div>';""", 1, "side menu link")

# ---- bug fixes in the lessons code ----
out = swap(out, "  art.addEventListener('click', e => {\n",
    "  art.addEventListener('click', e => {\n    if (e.target.closest('a[href=\"#quiz\"]')) { e.preventDefault(); const qz = $('#quiz'); if (qz) qz.scrollIntoView(); return; }\n", 1, "go to quiz")
out = swap(out, "  const hl = s => esc(s).replace(re, '<mark>$1</mark>');",
    "  const hl = s => String(s).split(re).map((p, i) => i % 2 ? '<mark>' + esc(p) + '</mark>' : esc(p)).join('');", 1, "search highlight")
out = swap(out, "  if (c) { filter = c.dataset.f; renderSide(); return; }",
    "  if (c) { filter = c.dataset.f; renderSide(); const nb = $('#side .chip[data-f=\"' + filter + '\"]'); if (nb) nb.focus(); return; }", 1, "filter chip focus")
out = swap(out, "window.addEventListener('hashchange', () => { $('#q').value = ''; route(); });\nroute();",
    "window.addEventListener('hashchange', () => { clearTimeout(st); $('#q').value = ''; route(); });\n"
    "document.addEventListener('click', e => { const a = e.target.closest('a[href^=\"#\"]'); if (a && $('#q').value && a.getAttribute('href') === location.hash) { clearTimeout(st); $('#q').value = ''; route(); } });\n"
    "route();", 1, "search: stale results")
out = swap(out, "save(K.notes, notes); $('#ebs').textContent = 'Saved'; }, 400);", "save(K.notes, notes); const sv = $('#ebs'); if (sv) sv.textContent = 'Saved'; }, 400);", 1, "notes timer")
out = swap(out, '<span class="d" aria-label="done">', '<span class="d" role="img" aria-label="done">', 1, "done mark")
out = swap(out, "  BD2.home(false);\n  $('#main').innerHTML = h;\n}", "  BD2.home(false);\n  $('#main').innerHTML = h;\n  window.scrollTo(0, 0);\n}", 1, "search view to top")
# Back returns to where you were on the page, not to the top
out = swap(out, "'Biology and DNA 2';\n  window.scrollTo(0, 0);\n}", "'Biology and DNA 2';\n  window.scrollTo(0, BD2.backY());\n}", 1, "back keeps your place")

with open(OUT, "w", encoding="utf-8", newline="\n") as f:
    f.write(out)
print("wrote", OUT, len(out.encode("utf-8")), "bytes,", out.count("\n") + 1, "lines")
