#!/usr/bin/env python3
"""Open ONE self-contained page in Edge's no-window mode for a few seconds and report script errors.
Usage: python docs/fleet/tools/fleet_run.py <page.html> [width height]
It loads a temp copy with a small error catcher added (the real file is never changed), prints the
errors, how many buttons and canvases appeared, and the first words on screen, then deletes the copy.
One page at a time: it is light, but the laptop has little memory."""
import sys, os, re, json, subprocess, tempfile, shutil, html
EDGE = r"C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe"
CATCH = ("<script>window.__E=[];addEventListener('error',function(e){__E.push('ERROR '+(e.message||('could not load '+((e.target&&(e.target.src||e.target.href))||'?')))+(e.lineno?' @line '+(e.lineno-__OFF)+':'+e.colno:''))},true);"
         "addEventListener('unhandledrejection',function(e){__E.push('PROMISE '+((e.reason&&e.reason.message)||e.reason))});"
         "(function(){var c=console.error;console.error=function(){__E.push('CONSOLE '+[].slice.call(arguments).join(' ').slice(0,400));c.apply(console,arguments)}})();"
         "addEventListener('load',function(){setTimeout(function(){var d=document.createElement('pre');d.id='__fleet';var r=document.getElementById('root');"
         "d.textContent='FLEET'+'RUN'+JSON.stringify({errors:__E,buttons:document.querySelectorAll('button').length,inputs:document.querySelectorAll('input,select,textarea').length,"
         "canvases:document.querySelectorAll('canvas').length,rootChildren:r?r.children.length:null,text:(document.body.innerText||'').replace(/\\s+/g,' ').slice(0,700)})+'FLEET'+'END';"
         "document.body.appendChild(d)},3000)});var __OFF=0;</script>")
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

def main():
    try: sys.stdout.reconfigure(encoding="utf-8", errors="replace")
    except Exception: pass
    path = sys.argv[1]; w = sys.argv[2] if len(sys.argv) > 2 else "390"; h = sys.argv[3] if len(sys.argv) > 3 else "800"
    t = open(path, encoding="utf-8", errors="replace").read()
    m = re.search(r"<head[^>]*>", t, re.I) or re.search(r"<!doctype[^>]*>", t, re.I)
    pos = m.end() if m else 0
    t2 = t[:pos] + CATCH + t[pos:]
    tmp = tempfile.mkdtemp(prefix="fleetrun_")
    try:
        hp = os.path.join(tmp, "p.html"); open(hp, "w", encoding="utf-8").write(t2)
        with EdgeLock(): out = subprocess.run([EDGE, "--headless=new", "--no-first-run", "--disable-extensions", "--mute-audio", "--window-size=%s,%s" % (w, h),
                              "--user-data-dir=" + os.path.join(tmp, "prof"), "--virtual-time-budget=9000", "--dump-dom",
                              "file:///" + hp.replace("\\", "/")], capture_output=True, timeout=120).stdout.decode("utf-8", "replace")
        m = re.search(r"FLEETRUN(.*?)FLEETEND", out, re.S)
        if not m: print("RUN GAVE NO ANSWER (page may have hung or Edge failed); dom bytes:", len(out)); return
        r = json.loads(html.unescape(m.group(1)))
        print(f"# fleet_run: {path} at {w}x{h}")
        print(f"errors: {len(r['errors'])}")
        for e in r["errors"][:25]: print("  -", e[:400])
        print(f"buttons {r['buttons']}, inputs {r['inputs']}, canvases {r['canvases']}, #root children {r['rootChildren']}")
        print("first words on screen:", r["text"][:700])
    finally:
        shutil.rmtree(tmp, ignore_errors=True)
if __name__ == "__main__": main()
