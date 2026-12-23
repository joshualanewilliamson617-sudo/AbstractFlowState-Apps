#!/usr/bin/env python3
"""Save point keeper. State lives in docs/fleet/tools/apps.json; fleet-progress.md is written from it.
  python docs/fleet/tools/progress.py init                 (first time only)
  python docs/fleet/tools/progress.py set <slug> key=value ...   keys: described tested fixed pushed notes
  python docs/fleet/tools/progress.py head part="..." last="..." next="..."
  python docs/fleet/tools/progress.py render
"""
import sys, json, os, re, subprocess, datetime
HERE = os.path.dirname(os.path.abspath(__file__)); J = os.path.join(HERE, "apps.json")
MD = os.path.join(HERE, "..", "fleet-progress.md")
def load(): return json.load(open(J, encoding="utf-8"))
def save(d): json.dump(d, open(J, "w", encoding="utf-8", newline="\n"), indent=1, ensure_ascii=False)
def slug(p): return re.sub(r"[^a-z0-9]+", "-", p.lower().replace(".html", "").strip("/")).strip("-")
def render(d):
    h = d["head"]; L = ["# Fleet progress (save point)", "",
      f"- **Current part:** {h['part']}", f"- **Last finished app or step:** {h['last']}", f"- **Next app or step:** {h['next']}",
      f"- **Updated:** {datetime.datetime.now().strftime('%Y-%m-%d %H:%M')} EST", "",
      "## How to pick up after a crash", "",
      "1. Read this file first, then CLAUDE.md and CLAUDE-SYNC.md.",
      "2. Read docs/fleet/tools/APP-CHECK-BRIEF.md (how one app is checked) and use docs/fleet/tools/fleet_check.py.",
      "3. Find the first row below that is not done for the current part, and carry on from there.",
      "4. Each finished app has two part files in docs/fleet/parts/ (kept on the laptop, not in git). docs/fleet/tools/assemble.py joins them into app-descriptions.md and fleet-report.md.",
      "5. Update this file with docs/fleet/tools/progress.py after every app and every step.", "",
      "## Every app, money-first order", "",
      "Tested shows the result of Part 4: clean, minor problems or broken. Fixed and Pushed are for Part 6 and Part 7.", "",
      "| Name | Described | Tested | Fixed | Pushed | Notes |", "|---|---|---|---|---|---|"]
    for a in d["apps"]:
        L.append(f"| {a['name']} | {a['described']} | {a['tested']} | {a['fixed']} | {a['pushed']} | {a['group']}; `{a['path']}`{'; ' + a['notes'] if a['notes'] else ''} |")
    open(MD, "w", encoding="utf-8", newline="\r\n").write("\n".join(L) + "\n")
def main():
    c = sys.argv[1]
    if c == "init":
        old = subprocess.run(["git", "show", "origin/main:docs/fleet/fleet-progress.md"], capture_output=True, text=True, encoding="utf-8").stdout
        apps = []
        for l in old.split("\n"):
            m = re.match(r"\| (.+?) \| no \| no \| no \| (.+?); `([^`]+)`(?:; (.*))? \|$", l)
            if m: apps.append({"name": m.group(1), "path": m.group(3), "slug": slug(m.group(3)), "group": m.group(2),
                               "described": "no", "tested": "no", "fixed": "no", "pushed": "no", "notes": m.group(4) or ""})
        apps.append({"name": "Earth Scope map data scripts", "path": "tools/earth-scope/", "slug": "tools-earth-scope", "group": "everything else", "described": "no", "tested": "no", "fixed": "no", "pushed": "no", "notes": "8 Python scripts"})
        apps.append({"name": "Windows desktop setup script", "path": "windows-startup/desktop-setup.ps1", "slug": "windows-startup-desktop-setup", "group": "everything else", "described": "no", "tested": "no", "fixed": "no", "pushed": "no", "notes": "PowerShell"})
        d = {"head": {"part": "Part 3 and Part 4 (describe and test every app), on branch fleet/full-pass-setup", "last": "Part 2 (inventory)", "next": apps[0]["name"]}, "apps": apps}
        save(d); render(d); print(len(apps), "rows"); return
    d = load()
    if c == "set":
        a = next(x for x in d["apps"] if x["slug"] == sys.argv[2])
        for kv in sys.argv[3:]:
            k, v = kv.split("=", 1); assert k in a; a[k] = v
    elif c == "head":
        for kv in sys.argv[2:]:
            k, v = kv.split("=", 1); d["head"][k] = v
    save(d); render(d)
if __name__ == "__main__": main()
