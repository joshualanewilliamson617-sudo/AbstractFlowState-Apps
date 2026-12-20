"""Pack precious-metal mines from the USGS Mineral Resources Data System (MRDS) for Earth Scope.
usage: python -I metals.py mrds-csv.zip out.json.gz retrieved(YYYY-MM-DD)
Input: https://mrdata.usgs.gov/mrds/mrds-csv.zip (public domain, edition 2016-03-15; USGS stopped systematic updates in 2011).
Kept: records with gold, silver or a platinum-group metal in commod1-3 and dev_stat Producer or Past Producer. Prospects, occurrences,
plants (dev_stat or oper_type) and unknown status are counted but not packed. prod_size is dropped: the metadata says its meaning was lost.
Output columns: names joined by newline; lat/lon in 0.001 degrees, delta coded; combo and place table indexes; metal bits 1 gold, 2 silver,
4 platinum group; status 1 = Producer. combos: [main, also]; places: [country, state, county]."""
import collections, csv, gzip, io, json, re, sys, zipfile

src, dst, day = sys.argv[1:4]
PG = {"Platinum", "PGE", "Palladium", "Iridium", "Osmium", "Rhodium", "Ruthenium"}
z = zipfile.ZipFile(src)
meta = z.read("mrds.met").decode("utf-8", "replace")
assert "Edition: 20160315" in meta
left, rows, seen, dup = collections.Counter(), [], set(), 0
combos, places = {}, {}
split = lambda s: [q.strip() for q in (s or "").split(",") if q.strip()]
for r in csv.DictReader(io.TextIOWrapper(z.open("mrds.csv"), encoding="utf-8")):
    c = [split(r["commod%d" % i]) for i in (1, 2, 3)]
    al = set(sum(c, []))
    bits = ("Gold" in al) | ("Silver" in al) << 1 | bool(al & PG) << 2
    if not bits:
        continue
    if r["dev_stat"] not in ("Producer", "Past Producer"):
        left[r["dev_stat"]] += 1
        continue
    if r["oper_type"] == "Processing Plant":
        left["Plant"] += 1
        continue
    la, lo = round(float(r["latitude"]) * 1000), round(float(r["longitude"]) * 1000)
    assert abs(la) <= 90000 and abs(lo) <= 180000
    name = re.sub(r"\s+", " ", r["site_name"]).strip()
    k = (name.lower(), r["latitude"], r["longitude"])
    if k in seen:
        dup += 1
        continue
    seen.add(k)
    main = ", ".join(c[0])
    also = ", ".join(dict.fromkeys(x for x in c[1] + c[2] if x not in c[0]))
    rows.append((la, lo, name, combos.setdefault((main, also), len(combos)), places.setdefault((r["country"], r["state"], r["county"]), len(places)),
                 bits, int(r["dev_stat"] == "Producer")))
rows.sort(key=lambda r: (r[0] // 2000, r[1]))      # neighbours together: small deltas
d = lambda c: [c[0]] + [b - a for a, b in zip(c, c[1:])]
pl = list(places)
us = sum(pl[r[4]][0] == "United States" for r in rows)
out = {"retrieved": day, "edition": "2016-03-15", "n": len(rows), "us": us, "countries": len({p[0] for p in pl}), "left": dict(left),
       "combos": list(combos), "places": pl, "name": "\n".join(r[2] for r in rows), "lat": d([r[0] for r in rows]), "lon": d([r[1] for r in rows]),
       "c": [r[3] for r in rows], "p": [r[4] for r in rows], "m": "".join(str(r[5]) for r in rows), "s": "".join(str(r[6]) for r in rows)}
with open(dst, "wb") as f:
    f.write(gzip.compress(json.dumps(out, ensure_ascii=False, separators=(",", ":")).encode(), 9, mtime=0))
print(len(rows), "mines, duplicates", dup, "US", us, "countries", out["countries"], "left out", dict(left), "combos", len(combos), "places", len(pl),
      "gold/silver/pgm", [sum(r[5] >> b & 1 for r in rows) for b in range(3)], "producer", sum(r[6] for r in rows))
