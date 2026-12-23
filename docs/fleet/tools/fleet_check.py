#!/usr/bin/env python3
"""Fleet check: read-only mechanical checks for one single-file HTML app.

Usage:  python docs/fleet/tools/fleet_check.py <app.html> [--no-edge]

It never changes the app. It prints a plain report:
  1. tags that do not close, script/style blocks
  2. every outside file the page asks for, and whether local ones exist (exact case)
  3. script syntax: each classic inline script is PARSED (never run) in Edge's
     no-window mode, wrapped in a function that is never called. node is not on
     this laptop, so Edge does the job node --check would do.
  4. ids the code asks for that nothing in the file defines
  5. inline handlers (onclick=...) that call a function nothing defines
  6. buttons with no id, no inline handler and no data- attribute (to check by hand)
  7. localStorage keys written and read
  8. JSON.parse lines, console.log count, TODO / coming soon / lorem lines
  9. viewport tag, touch or pointer events, wide fixed widths
 10. functions declared more than once

Temp files go in the system temp folder and are deleted before it ends.
"""
import sys, os, re, json, subprocess, tempfile, shutil, collections
from html.parser import HTMLParser

EDGE = r"C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe"
VOID = {"area","base","br","col","embed","hr","img","input","link","meta","param","source","track","wbr"}
WATCH = {"script","style","div","section","button","select","table","svg","canvas","main","header",
         "footer","nav","form","label","span","a","ul","ol","textarea","details","dialog","aside","article"}

import time as _t
class EdgeLock:
    """Only one Edge no-window run at a time on this small laptop (shared by fleet_check and fleet_run)."""
    P = os.path.join(tempfile.gettempdir(), "fleet_edge.lock")
    def __enter__(self):
        for _ in range(900):
            try: os.mkdir(self.P); return self
            except FileExistsError:
                try:
                    if _t.time() - os.path.getmtime(self.P) > 300: os.rmdir(self.P); continue
                except OSError: pass
                _t.sleep(1)
        return self
    def __exit__(self, *a):
        try: os.rmdir(self.P)
        except OSError: pass

def line_of(text, pos):
    return text.count("\n", 0, pos) + 1

class Balance(HTMLParser):
    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.stack = []; self.problems = []; self.svg = 0
    def handle_starttag(self, tag, attrs):
        if tag in VOID: return
        if tag in WATCH or self.svg:
            self.stack.append((tag, self.getpos()[0]))
        if tag == "svg": self.svg += 1
    def handle_startendtag(self, tag, attrs):
        pass
    def handle_endtag(self, tag):
        if tag in VOID: return
        if not (tag in WATCH or self.svg): return
        for i in range(len(self.stack) - 1, -1, -1):
            if self.stack[i][0] == tag:
                for t, ln in self.stack[i + 1:]:
                    if t in WATCH:
                        self.problems.append(f"<{t}> opened on line {ln} is not closed before </{tag}> on line {self.getpos()[0]}")
                del self.stack[i:]
                if tag == "svg": self.svg = max(0, self.svg - 1)
                return
        self.problems.append(f"</{tag}> on line {self.getpos()[0]} has no opening tag")

def exists_exact(base, rel):
    rel = rel.split("#")[0].split("?")[0]
    if not rel: return True
    cur = base
    for part in rel.replace("\\", "/").split("/"):
        if part in ("", "."): continue
        if part == "..":
            cur = os.path.dirname(cur); continue
        try:
            names = os.listdir(cur)
        except OSError:
            return False
        if part not in names: return False
        cur = os.path.join(cur, part)
    return True

def edge_parse(scripts):
    """scripts: list of (label, source). Returns dict label -> error text or None; or None if Edge failed."""
    if not os.path.exists(EDGE): return None
    tmp = tempfile.mkdtemp(prefix="fleetcheck_")
    try:
        payload = json.dumps([[l, s] for l, s in scripts]).replace("</", "<\\/").replace("<!--", "<\\!--")
        page = ("<!doctype html><meta charset=utf-8><body><pre id=out></pre><script>\n"
                "var S=" + payload + ";var R={};var cur=null;\n"
                "window.onerror=function(m,src,l,c){R[cur]={m:String(m),l:l,c:c};return true;};\n"
                "for(var i=0;i<S.length;i++){cur=S[i][0];R[cur]=null;var e=document.createElement('script');"
                "e.text='async function __fleet_never_called_'+i+'(){\\n'+S[i][1]+'\\n}';document.body.appendChild(e);e.remove();}\n"
                "document.getElementById('out').textContent='FLEETJSON'+JSON.stringify(R)+'FLEETEND';\n"
                "</script>")
        hp = os.path.join(tmp, "h.html")
        with open(hp, "w", encoding="utf-8") as f: f.write(page)
        prof = os.path.join(tmp, "p")
        try:
            with EdgeLock(): out = subprocess.run([EDGE, "--headless=new", "--disable-gpu", "--no-first-run", "--disable-extensions",
                                  "--user-data-dir=" + prof, "--dump-dom", "file:///" + hp.replace("\\", "/")],
                                 capture_output=True, timeout=180).stdout.decode("utf-8", "replace")
        except Exception as ex:
            return None
        m = re.search(r"FLEETJSON(.*?)FLEETEND", out, re.S)
        if not m: return None
        import html as _h
        return json.loads(_h.unescape(m.group(1)))
    finally:
        shutil.rmtree(tmp, ignore_errors=True)

def demodule(src):
    """Turn an ES module into text a plain parser accepts, keeping every line number.
    Only import/export wording is changed; nothing is run."""
    def blank(m): return "\n" * m.group(0).count("\n")
    src = re.sub(r"(?m)^[ \t]*import\s+(?:[\w$*{},\s]+?\s+from\s+)?[\"'][^\"']+[\"']\s*;?", blank, src)
    src = re.sub(r"(?m)^[ \t]*export\s+\*\s*(?:as\s+[\w$]+\s+)?from\s+[\"'][^\"']+[\"']\s*;?", blank, src)
    src = re.sub(r"(?m)^[ \t]*export\s*\{[^}]*\}\s*(?:from\s+[\"'][^\"']+[\"'])?\s*;?", blank, src)
    src = re.sub(r"(?m)^([ \t]*)export\s+default\s+(?=(?:async\s+)?function\s*\*?\s*[\w$]+|class\s+[\w$]+)", r"\1", src)
    src = re.sub(r"(?m)^([ \t]*)export\s+default\s+", r"\1void ", src)
    src = re.sub(r"(?m)^([ \t]*)export\s+(?=(?:const|let|var|function|class|async)\b)", r"\1", src)
    src = src.replace("import.meta", "__import_meta")
    return src

def is_module(src):
    return bool(re.search(r"(?m)^[ \t]*(?:import\s+(?:[\w$*{]|[\"'])|export\s+(?:default|const|let|var|function|class|async|\{|\*))", src))

def js_mode(paths):
    todo = []
    for p in paths:
        src = open(p, encoding="utf-8", errors="replace").read()
        mod = is_module(src)
        todo.append((p + ("|module" if mod else "|classic"), demodule(src) if mod else src))
    res = edge_parse(todo)
    if res is None:
        print("SYNTAX CHECK DID NOT RUN (Edge gave no answer)."); return
    for label, _ in todo:
        p, kind = label.rsplit("|", 1); r = res.get(label)
        if r: print(f"SYNTAX ERROR {p} ({kind}): {r['m']} at line {r['l'] - 1}, column {r['c']}")
        else: print(f"ok  {p} ({kind})")

def main():
    if "--js" in sys.argv:
        js_mode([a for a in sys.argv[1:] if not a.startswith("--")]); return
    args = [a for a in sys.argv[1:] if not a.startswith("--")]
    use_edge = "--no-edge" not in sys.argv
    path = args[0]
    raw = open(path, "rb").read()
    text = raw.decode("utf-8", "replace")
    base = os.environ.get("FLEET_BASE") or os.path.dirname(os.path.abspath(path))  # FLEET_BASE: folder to test local links against, for a slimmed temp copy
    P = print
    P(f"# fleet_check: {path}")
    P(f"size {len(raw)} bytes, {text.count(chr(10)) + 1} lines, line endings: "
      f"{'CRLF' if b'\r\n' in raw else 'LF'}{' (mixed)' if b'\r\n' in raw and raw.count(b'\n') != raw.count(b'\r\n') else ''}")
    P(f"doctype: {'yes' if re.match(r'\s*<!doctype html', text, re.I) else 'NO'}; "
      f"</html>: {'yes' if re.search(r'</html\s*>', text, re.I) else 'NO'}; "
      f"</body>: {'yes' if re.search(r'</body\s*>', text, re.I) else 'NO'}")

    # 1 balance
    P("\n## 1. Tags")
    for t in ("script", "style"):
        o = len(re.findall(r"<" + t + r"\b", text, re.I)); c = len(re.findall(r"</" + t + r"\s*>", text, re.I))
        P(f"<{t}> opens {o}, closes {c} (raw text count; opens inside script strings also count)")
    b = Balance()
    try:
        b.feed(text); b.close()
        for t, ln in b.stack:
            if t in WATCH: b.problems.append(f"<{t}> opened on line {ln} is never closed")
    except Exception as ex:
        b.problems.append(f"parser stopped: {ex}")
    P(f"tag problems: {len(b.problems)}")
    for p in b.problems[:60]: P("  - " + p)
    if len(b.problems) > 60: P(f"  ... and {len(b.problems) - 60} more")

    # scripts
    scripts = []
    for m in re.finditer(r"<script\b([^>]*)>(.*?)</script\s*>", text, re.S | re.I):
        attrs, body = m.group(1), m.group(2)
        ty = re.search(r"type\s*=\s*[\"']?([^\"'\s>]+)", attrs, re.I)
        src = re.search(r"src\s*=\s*[\"']([^\"']+)", attrs, re.I)
        scripts.append({"type": (ty.group(1).lower() if ty else ""), "src": src.group(1) if src else None,
                        "body": body, "line": line_of(text, m.start(2)), "attrs": attrs.strip()})
    js_all = "\n".join(s["body"] for s in scripts if not s["src"])

    # 2 outside files
    P("\n## 2. Outside files the page asks for")
    refs = []
    for m in re.finditer(r"<(script|link|img|iframe|audio|video|source|a|image|use)\b[^>]*?\b(src|href|xlink:href)\s*=\s*[\"']([^\"']*)[\"']", text, re.I):
        refs.append((m.group(1).lower(), m.group(3), line_of(text, m.start())))
    seen = set()
    for tag, url, ln in refs:
        if (tag, url) in seen: continue
        seen.add((tag, url))
        if url.startswith(("data:", "#", "javascript:", "mailto:", "tel:", "blob:", "sms:")) or url == "":
            if url == "" : P(f"  line {ln}: <{tag}> EMPTY link")
            continue
        if "${" in url or "'+" in url or "+'" in url: continue
        if re.match(r"(https?:)?//", url):
            P(f"  line {ln}: <{tag}> web: {url[:160]}")
        elif re.match(r"(file:|[A-Za-z]:[\\/])", url):
            P(f"  line {ln}: <{tag}> LOCAL LAPTOP PATH: {url}")
        else:
            ok = exists_exact(base, url)
            P(f"  line {ln}: <{tag}> local: {url}  -> {'exists' if ok else 'MISSING (or wrong upper/lower case)'}")
    for m in re.finditer(r"(file:///[^\s\"'<>)]+|[\"'][A-Za-z]:\\\\?[^\"'\n]{3,80}[\"'])", text):
        P(f"  line {line_of(text, m.start())}: laptop path in the text: {m.group(0)[:100]}")
    urls = collections.Counter(re.findall(r"https?://[A-Za-z0-9.-]+", js_all))
    P("  web hosts named inside scripts: " + (", ".join(f"{h} x{n}" for h, n in sorted(urls.items())) or "none"))
    P("  fetch( calls: %d, XMLHttpRequest: %d, WebSocket: %d, import( calls: %d, serviceWorker: %d" % (
        len(re.findall(r"\bfetch\s*\(", js_all)), js_all.count("XMLHttpRequest"), js_all.count("WebSocket("),
        len(re.findall(r"\bimport\s*\(", js_all)), js_all.count("serviceWorker")))

    # 3 syntax
    P("\n## 3. Script blocks and syntax")
    todo = []
    for i, s in enumerate(scripts):
        kind = s["type"] or "classic"
        if s["src"]:
            P(f"  block {i + 1} line {s['line']}: outside script {s['src'][:120]}"); continue
        n = s["body"].count("\n") + 1
        if kind in ("", "classic", "text/javascript", "application/javascript"):
            todo.append((str(i), s["body"]))
            P(f"  block {i + 1} line {s['line']}: classic inline script, {n} lines, {len(s['body'])} chars")
        elif kind == "module":
            todo.append((str(i), demodule(s["body"])))
            P(f"  block {i + 1} line {s['line']}: module inline script, {n} lines, {len(s['body'])} chars (import/export wording blanked for the parse)")
        elif kind in ("importmap", "application/json", "application/ld+json", "text/plain", "x-shader/x-vertex", "x-shader/x-fragment"):
            P(f"  block {i + 1} line {s['line']}: type={kind}, {n} lines: data, not code")
        else:
            P(f"  block {i + 1} line {s['line']}: type={kind}, {n} lines: NOT machine-parsed, read by hand")
    if todo and use_edge:
        res = edge_parse(todo)
        if res is None:
            P("  SYNTAX CHECK DID NOT RUN (Edge gave no answer). Read the scripts by hand.")
        else:
            bad = 0
            for i, s in enumerate(scripts):
                r = res.get(str(i))
                if r:
                    bad += 1
                    P(f"  SYNTAX ERROR in block {i + 1}: {r['m']} at file line {s['line'] + r['l'] - 2}, column {r['c']}")
            P(f"  syntax result: {len(todo) - bad} of {len(todo)} script blocks parse clean")
    elif todo:
        P("  syntax check skipped (--no-edge)")

    # 4 ids
    P("\n## 4. Ids the code asks for")
    defined = set(re.findall(r"\bid\s*=\s*[\"']([^\"'{}$+<>\s]+)[\"']", text))
    defined |= set(re.findall(r"\bid\s*=\s*\\[\"']([^\"'{}$+<>\s\\]+)\\[\"']", text))
    defined |= set(re.findall(r"\.id\s*=\s*[\"'`]([^\"'`{}$+]+)[\"'`]", text))
    defined |= set(re.findall(r"\bid\s*:\s*[\"'`]([^\"'`{}$+\s]+)[\"'`]", text))
    defined |= set(re.findall(r"setAttribute\(\s*[\"']id[\"']\s*,\s*[\"'`]([^\"'`]+)[\"'`]", text))
    asked = collections.OrderedDict()
    for m in re.finditer(r"getElementById\(\s*[\"'`]([^\"'`${}+]+)[\"'`]\s*\)", text):
        asked.setdefault(m.group(1), line_of(text, m.start()))
    for m in re.finditer(r"querySelector(?:All)?\(\s*[\"'`]#([A-Za-z0-9_-]+)[\"'`\s.:\[>,]", text):
        asked.setdefault(m.group(1), line_of(text, m.start()))
    helper = re.search(r"(?:const|let|var|function)\s+(\$\$?|byId|el|gid|ge|id|E|G|\$id|q)\s*(?:=\s*(?:function\s*)?\(?\s*(\w+)\s*\)?\s*(?:=>)?\s*\{?\s*(?:return\s+)?|\(\s*(\w+)\s*\)\s*\{\s*return\s+)document\.getElementById\(", text)
    if helper:
        h = helper.group(1)
        P(f"  id helper found: {h}('...') wraps getElementById")
        for m in re.finditer(r"(?<![\w$.])" + re.escape(h) + r"\(\s*[\"'`]([A-Za-z0-9_-]+)[\"'`]\s*\)", text):
            asked.setdefault(m.group(1), line_of(text, m.start()))
    missing = [(k, v) for k, v in asked.items() if k not in defined]
    P(f"  ids defined (any way): {len(defined)}; ids asked for: {len(asked)}; asked for but not found defined: {len(missing)}")
    for k, v in missing: P(f"  - '{k}' first asked for on line {v} (check: may be built from pieces at run time)")
    dup = [k for k, n in collections.Counter(re.findall(r"<[a-zA-Z][^<>]*?\sid\s*=\s*[\"']([^\"'{}$+<>\s]+)[\"']", re.sub(r"<script\b.*?</script\s*>", "", text, flags=re.S | re.I))).items() if n > 1]
    P(f"  ids used twice in the page's own HTML: {', '.join(dup) if dup else 'none'}")

    # 5 inline handlers
    P("\n## 5. Inline handlers")
    html_only = re.sub(r"<script\b.*?</script\s*>", lambda m: "\n" * m.group(0).count("\n"), text, flags=re.S | re.I)
    handlers = []
    for m in re.finditer(r"\son([a-z]+)\s*=\s*(\"([^\"]*)\"|'([^']*)')", text):
        code = m.group(3) if m.group(3) is not None else m.group(4)
        handlers.append((m.group(1), code, line_of(text, m.start())))
    names = collections.OrderedDict()
    KEY = {"if","for","while","return","function","typeof","switch","catch","new","alert","confirm","prompt","parseInt",
           "parseFloat","Number","String","Boolean","Math","Date","JSON","setTimeout","setInterval","clearTimeout",
           "clearInterval","event","this","window","document","console","location","history","navigator","localStorage",
           "requestAnimationFrame","encodeURIComponent","decodeURIComponent","isNaN","Array","Object","open","close","print","void","else","true","false","null","undefined"}
    for ev, code, ln in handlers:
        for fn in re.findall(r"(?<![\w$.])([A-Za-z_$][\w$]*)\s*\(", code):
            if fn not in KEY: names.setdefault(fn, ln)
    P(f"  inline handlers: {len(handlers)}; different functions they call: {len(names)}")
    for fn, ln in names.items():
        pat = r"(function\s+" + re.escape(fn) + r"\s*\(|(?:const|let|var)\s+" + re.escape(fn) + r"\s*=|(?:window|globalThis|self)\." + re.escape(fn) + r"\s*=|[,{\s]" + re.escape(fn) + r"\s*[:=]\s*(?:async\s+)?(?:function|\()|(?:async\s+)?function\s*\*?\s*" + re.escape(fn) + r"\b|\b" + re.escape(fn) + r"\s*=\s*(?:async\s*)?(?:function|\(|[A-Za-z_$][\w$]*\s*=>))"
        if not re.search(pat, js_all):
            P(f"  - {fn}() used by a handler on line {ln}: NO DEFINITION FOUND in the inline scripts")

    # 6 buttons
    P("\n## 6. Buttons and controls in the page's own HTML")
    cnt = collections.Counter(t.lower() for t in re.findall(r"<(button|input|select|textarea|a|details|summary)\b", html_only, re.I))
    P("  " + ", ".join(f"{k}: {v}" for k, v in sorted(cnt.items())))
    cnt2 = collections.Counter(t.lower() for t in re.findall(r"<(button|input|select|textarea)\b", js_all, re.I))
    P("  built inside scripts (in strings): " + (", ".join(f"{k}: {v}" for k, v in sorted(cnt2.items())) or "none"))
    P(f"  addEventListener calls: {len(re.findall(r'addEventListener\s*\(', js_all))}; .onclick= style: {len(re.findall(r'\.on[a-z]+\s*=', js_all))}")
    evs = collections.Counter(re.findall(r"addEventListener\s*\(\s*[\"']([a-zA-Z]+)[\"']", js_all))
    P("  events listened for: " + ", ".join(f"{k} x{v}" for k, v in sorted(evs.items())))
    bare = []
    for m in re.finditer(r"<button\b([^>]*)>(.*?)</button\s*>", html_only, re.S | re.I):
        a = m.group(1)
        if not re.search(r"\b(id|on[a-z]+|data-[\w-]+|type\s*=\s*[\"']?submit|form|popovertarget|commandfor)\b", a, re.I):
            bare.append((line_of(html_only, m.start()), re.sub(r"\s+", " ", re.sub(r"<[^>]+>", "", m.group(2))).strip()[:50], a.strip()[:80]))
    P(f"  buttons with no id, no inline handler and no data- attribute: {len(bare)} (check by class or parent handler)")
    for ln, label, a in bare[:80]: P(f"  - line {ln}: \"{label}\" [{a}]")
    idbtn = []
    for m in re.finditer(r"<(button|input|select|textarea)\b([^>]*?)\bid\s*=\s*[\"']([^\"']+)[\"']([^>]*)>", html_only, re.I):
        bid = m.group(3); allattr = m.group(2) + m.group(4)
        if re.search(r"\son[a-z]+\s*=", " " + allattr): continue
        uses = len(re.findall(r"(?<![\w-])" + re.escape(bid) + r"(?![\w-])", js_all))
        if uses == 0: idbtn.append((line_of(html_only, m.start()), m.group(1).lower(), bid))
    P(f"  controls whose id never appears in any inline script: {len(idbtn)}")
    for ln, t, bid in idbtn[:80]: P(f"  - line {ln}: <{t} id=\"{bid}\">")
    deadlinks = [(line_of(html_only, m.start()), m.group(0)[:90]) for m in re.finditer(r"<a\b[^>]*\bhref\s*=\s*[\"'](#|javascript:void\(0\);?|javascript:;?|)[\"'][^>]*>", html_only, re.I)]
    P(f"  links that go nowhere by themselves (href='#' or empty): {len(deadlinks)}")
    for ln, t in deadlinks[:40]: P(f"  - line {ln}: {t}")
    keys = sorted(set(re.findall(r"(?:e|ev|evt|event|k)\.(?:key|code)\s*===?\s*[\"']([^\"']+)[\"']", js_all)) | set(re.findall(r"case\s+[\"'](Key[A-Z]|Digit\d|Arrow\w+|Space|Enter|Escape|Tab|Backspace|Delete|Shift\w*|[a-zA-Z0-9 ])[\"']\s*:", js_all)))
    P("  key names tested in code: " + (", ".join(keys) if keys else "none found"))

    # 7 storage
    P("\n## 7. Saving")
    def keyset(fn):
        out = collections.OrderedDict()
        for m in re.finditer(r"(localStorage|sessionStorage)\s*\.\s*" + fn + r"\s*\(\s*([^,)]+)", js_all):
            out.setdefault(m.group(1)[0] + ":" + m.group(2).strip()[:60], line_of(text, text.find(m.group(0))))
        return out
    sets, gets, rems = keyset("setItem"), keyset("getItem"), keyset("removeItem")
    P(f"  written (setItem): {', '.join(f'{k} [line {v}]' for k, v in sets.items()) or 'none'}")
    P(f"  read (getItem): {', '.join(f'{k} [line {v}]' for k, v in gets.items()) or 'none'}")
    P(f"  removed: {', '.join(rems) or 'none'}")
    P(f"  written but never read with the same words: {', '.join(k for k in sets if k not in gets) or 'none'}")
    P(f"  read but never written with the same words: {', '.join(k for k in gets if k not in sets) or 'none'}")
    P(f"  localStorage[...] or dot style uses: {len(re.findall(r'localStorage\s*\[|localStorage\.(?!getItem|setItem|removeItem|clear|key|length)\w', js_all))}; indexedDB: {js_all.count('indexedDB')}; showSaveFilePicker/download links: {js_all.count('showSaveFilePicker') + len(re.findall(r'\.download\s*=', js_all))}")
    jp = [line_of(text, m.start()) for m in re.finditer(r"JSON\.parse\s*\(", text)]
    P(f"  JSON.parse on lines: {jp if jp else 'none'}")

    # 8 leftovers
    P("\n## 8. Leftovers and placeholders")
    P(f"  console.log: {len(re.findall(r'console\.log\s*\(', js_all))}, console.warn: {len(re.findall(r'console\.warn\s*\(', js_all))}, console.error: {len(re.findall(r'console\.error\s*\(', js_all))}, debugger: {len(re.findall(r'(?<![\w.])debugger\s*;', js_all))}, alert(: {len(re.findall(r'(?<![\w.])alert\s*\(', js_all))}")
    for m in re.finditer(r"(?i)\b(TODO|FIXME|XXX|HACK|coming soon|lorem ipsum|not implemented|placeholder page|under construction|WIP\b|stub\b)", text):
        ln = line_of(text, m.start()); s = text.rfind("\n", 0, m.start()) + 1; e = text.find("\n", m.start())
        P(f"  - line {ln}: {text[s:e if e > 0 else None].strip()[:150]}")
    cm = 0
    for m in re.finditer(r"(?m)^(?:[ \t]*//[^\n]*(?:;|\{|\}|\)\s*)\s*\n){4,}", js_all): cm += 1
    P(f"  runs of 4+ commented-out code-looking lines: {cm}")
    fd = collections.Counter(re.findall(r"(?m)^\s*(?:async\s+)?function\s*\*?\s*([A-Za-z_$][\w$]*)\s*\(", js_all))
    dups = {k: v for k, v in fd.items() if v > 1}
    P(f"  function names declared more than once (may be in different scopes): {dups if dups else 'none'}")
    mind = [line_of(text, m.start()) for m in re.finditer(r"(?i)\bbrains?\b", text)]
    P(f"  the word 'brain' appears on lines: {mind[:60] if mind else 'none'}")

    # 9 phone
    P("\n## 9. Phone and desktop")
    vp = re.search(r"<meta[^>]*name\s*=\s*[\"']?viewport[\"']?[^>]*>", text, re.I)
    P(f"  viewport tag: {vp.group(0)[:200] if vp else 'MISSING'}")
    P("  touch events: %d, pointer events: %d, mouse events: %d, click: %d, keydown/keyup: %d, wheel: %d" % (
        len(re.findall(r"[\"']touch(?:start|move|end|cancel)[\"']|ontouch", text)), len(re.findall(r"[\"']pointer(?:down|move|up|cancel)[\"']|onpointer", text)),
        len(re.findall(r"[\"']mouse(?:down|move|up|leave|enter)[\"']|onmouse(?:down|move|up)", text)), len(re.findall(r"[\"']click[\"']|onclick", text)),
        len(re.findall(r"[\"']key(?:down|up|press)[\"']|onkey", text)), len(re.findall(r"[\"']wheel[\"']|onwheel", text))))
    P(f"  @media rules: {len(re.findall(r'@media', text))}; touch-action: {len(re.findall(r'touch-action', text))}; user-scalable=no: {'yes' if vp and 'user-scalable=no' in vp.group(0).replace(' ', '') else 'no'}")
    wide = []
    css = "\n".join(re.findall(r"<style\b[^>]*>(.*?)</style\s*>", text, re.S | re.I))
    for m in re.finditer(r"(?<![\w-])(min-width|width)\s*:\s*(\d{3,5})px", css):
        if int(m.group(2)) >= 480:
            s = css.rfind("{", 0, m.start()); sel = css[css.rfind("}", 0, s) + 1:s].strip()[-70:]
            pre = css[max(0, m.start() - 300):m.start()]
            wide.append(f"{m.group(1)}:{m.group(2)}px in '{sel}'")
    P(f"  fixed widths of 480px or more in the CSS: {len(wide)}")
    for w in wide[:30]: P("  - " + w)

if __name__ == "__main__":
    main()
