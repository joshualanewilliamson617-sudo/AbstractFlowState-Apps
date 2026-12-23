#!/usr/bin/env python3
"""Join the per-app part files (docs/fleet/parts/) into app-descriptions.md and fleet-report.md, in work order."""
import json, os, re, datetime
HERE = os.path.dirname(os.path.abspath(__file__)); F = os.path.join(HERE, "..")
d = json.load(open(os.path.join(HERE, "apps.json"), encoding="utf-8"))
now = datetime.datetime.now().strftime("%Y-%m-%d %H:%M") + " EST"
def part(slug, kind):
    p = os.path.join(F, "parts", f"{slug}.{kind}.md")
    return open(p, encoding="utf-8").read().replace("\r\n", "\n").strip() if os.path.exists(p) else None
desc = ["# What every app is and does", "", f"- **Written:** {now}", "- Each description comes only from reading that app's code. Where the code does not say, it says \"unclear from the code\".", "- Order: money-first, the same order as docs/fleet/fleet-progress.md.", ""]
rep = []; counts = {"clean": 0, "minor problems": 0, "broken": 0}; done = 0; missing = []
table = ["| App | Path | Status when tested | Problems | Status after fixes |", "|---|---|---|---|---|"]
for a in d["apps"]:
    x = part(a["slug"], "desc"); r = part(a["slug"], "report")
    if x: desc += [x, ""]
    if r:
        done += 1; rep += [r, ""]
        m = re.search(r"\*\*Status:\*\*\s*(clean|minor problems|broken)", r)
        st = m.group(1) if m else "?"
        if st in counts: counts[st] += 1
        n = len(re.findall(r"(?m)^\d+\.\s+\*\*", r.split("### Problems")[1].split("### Checker")[0])) if "### Problems" in r else 0
        table.append(f"| {a['name']} | `{a['path']}` | {st} | {n} | {a['fixed'] if a['fixed'] != 'no' else ('nothing to fix' if n == 0 else 'not fixed yet')} |")
    else: missing.append(a["name"])
head = ["# Fleet report: every app tested", "", f"- **Written:** {now}",
        "- **How:** each app's whole code was read, and docs/fleet/tools/fleet_check.py parsed every script in Edge's no-window mode (node is not on this laptop). Nothing was installed. See docs/fleet/tools/APP-CHECK-BRIEF.md for the checks.",
        f"- **Apps tested:** {done} of {len(d['apps'])}", f"- **Clean:** {counts['clean']}. **Minor problems:** {counts['minor problems']}. **Broken:** {counts['broken']}.", ""]
if missing: head += ["Not tested yet: " + ", ".join(missing) + ".", ""]
head += ["## Summary", ""] + table + ["", "## Every app", ""]
open(os.path.join(F, "app-descriptions.md"), "w", encoding="utf-8", newline="\r\n").write("\n".join(desc) + "\n")
open(os.path.join(F, "fleet-report.md"), "w", encoding="utf-8", newline="\r\n").write("\n".join(head + rep) + "\n")
print("described+tested:", done, counts, "missing:", len(missing))
