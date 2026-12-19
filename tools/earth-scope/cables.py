"""Pack OpenStreetMap undersea telecom cables for Earth Scope.
usage: python cables.py overpass.json out.json
Input: Overpass API "out tags geom" for ways tagged communication=line/cable + submarine=yes or location=underwater,
telecom=line + submarine/underwater, or seamark:type=cable_submarine with a telephone / telecom / fibre_optic category.
Output rows: [name, medium, disused, operator, mapped km, [[lat0,lon0,dlat,dlon,...] in 0.001 degrees, ...]]"""
import json, math, sys

src, dst = sys.argv[1:3]
d = json.load(open(src, encoding="utf-8"))


def km(g):
    s = 0
    for (a, b), (c, e) in zip(g, g[1:]):
        p, q, l = math.radians(a), math.radians(c), math.radians(e - b)
        h = math.sin((q - p) / 2) ** 2 + math.cos(p) * math.cos(q) * math.sin(l / 2) ** 2
        s += 12742 * math.asin(min(1, math.sqrt(h)))
    return s


def simplify(g, tol):  # Douglas-Peucker in degrees, longitudes scaled by cos(latitude)
    keep, st = {0, len(g) - 1}, [(0, len(g) - 1)]
    while st:
        i, j = st.pop()
        (y0, x0), (y1, x1) = g[i], g[j]
        c = math.cos(math.radians(y0))
        dx, dy = (x1 - x0) * c, y1 - y0
        q, best, bk = dx * dx + dy * dy, tol, -1
        for k in range(i + 1, j):
            px, py = (g[k][1] - x0) * c, g[k][0] - y0
            t = max(0, min(1, (px * dx + py * dy) / q)) if q else 0
            r = math.hypot(px - t * dx, py - t * dy)
            if r > best:
                best, bk = r, k
        if bk > 0:
            keep.add(bk)
            st += [(i, bk), (bk, j)]
    return [g[k] for k in sorted(keep)]


rows, drop = {}, 0
for w in d["elements"]:
    t = w["tags"]
    cat = t.get("seamark:cable_submarine:category", "")
    optic = "optic" in cat or "optical" in cat or "fib" in t.get("telecom:medium", "")
    if cat == "power" or (t.get("power") and not (t.get("communication") or optic)):
        drop += 1
        continue
    name = t.get("name:en") or t.get("name") or t.get("seamark:cable_submarine:name") or t.get("seamark:name") or ""
    med = "fiber" if optic else "telephone" if cat == "telephone" else ""
    off = int(t.get("disused") == "yes" or any(k.startswith(("disused:", "abandoned")) for k in t)
              or t.get("seamark:cable_submarine:status") in ("not_in_use", "disused"))
    g = [(p["lat"], p["lon"]) for p in w["geometry"]]
    r = rows.setdefault((name, off) if name else w["id"], [name, med, off, t.get("operator", ""), 0, []])
    r[1] = "fiber" if "fiber" in (r[1], med) else (med or r[1])
    r[3] = r[3] or t.get("operator", "")
    r[4] += km(g)
    q = [(round(a * 1000), round(b * 1000)) for a, b in simplify(g, 0.01)]
    out = list(q[0])
    for a, b in zip(q, q[1:]):
        out += [b[0] - a[0], b[1] - a[1]]
    r[5].append(out)
R = sorted(rows.values(), key=lambda r: -r[4])
total = sum(r[4] for r in R)
for r in R:
    r[4] = round(r[4])
json.dump({"source": "OpenStreetMap contributors", "licence": "ODbL 1.0", "retrieved": d["osm3s"]["timestamp_osm_base"][:10],
           "km": round(total), "rows": R}, open(dst, "w", encoding="utf-8"), ensure_ascii=False, separators=(",", ":"))
print(len(R), "rows,", sum(bool(r[0]) for r in R), "named,", sum(r[1] == "fiber" for r in R), "fiber,", sum(r[2] for r in R),
      "disused,", round(total), "km,", drop, "power dropped,", sum(len(l) // 2 for r in R for l in r[5]), "points")
