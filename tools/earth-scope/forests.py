"""Pack forest data for Earth Scope.
usage: python -I forests.py srcdir ne_50m_admin_0_countries.geojson outdir retrieved(YYYY-MM-DD)
srcdir holds
  fra25.zip    FAO FRA 2025 bulk download (CC BY 4.0): fra-data.fao.org/api/file/bulk-download?assessmentName=fra&cycleName=2025&countryIso=WO
  iso_loss.csv / iso_ext.csv   Global Forest Watch tables gadm__tcl__iso_change / gadm__tcl__iso_summary v20260424 at >= 30 % canopy (CC BY 4.0)
  ne_mu.json, ne_tiny.json     Natural Earth 1:50m map units and tiny countries (label points of territories)
  til/l_x_y.png  loss tiles z3 (512 px)  umd_tree_cover_loss/v1.13/tcd_30: red = intensity of loss 2001-2025
  til/d_x_y.png  cover tiles z4 (256 px) umd_tree_cover_density_2000/v1.8/tcd_30_intensity: alpha = intensity of cover in 2000
Map: Web Mercator tiles averaged to 2048x1024 equirectangular, 16 steps each; PNG red = cover, green = loss."""
import csv, io, json, math, os, sys, zipfile
import numpy as np
from PIL import Image

src, ne, out, day = sys.argv[1:5]
j = lambda p: [f["properties"] for f in json.load(open(p, encoding="utf-8"))["features"]]
NE = {}
for f in j(ne) + j(src + "/ne_mu.json") + j(src + "/ne_tiny.json"):
    for k in ("ISO_A3_EH", "ISO_A3", "GU_A3", "ADM0_A3"):
        if f.get(k) and f[k] != "-99" and f.get("LABEL_Y") is not None:
            NE.setdefault(f[k], f)
z = zipfile.ZipFile(src + "/fra25.zip")


def fra(var):
    n = [x for x in z.namelist() if "/" + var + "_" in x]
    assert len(n) == 1, (var, n)
    return {r["iso3"]: r for r in csv.DictReader(io.StringIO(z.read(n[0]).decode("utf-8-sig")))}


num = lambda s: None if s in ("", None) else round(float(s), 1)
A, L, P, Q, D = fra("1a_forestArea"), fra("1a_landArea"), fra("1b_primary"), fra("1b_plantedForest"), fra("1d_deforestation")
loss, ext, world = {}, {r["iso"]: round(float(r["ext_ha"])) for r in csv.DictReader(open(src + "/iso_ext.csv"))}, [0.0] * 25
for r in csv.DictReader(open(src + "/iso_loss.csv")):
    k = int(r["umd_tree_cover_loss__year"]) - 2001
    v = float(r["loss_ha"])
    loss.setdefault(r["iso"], [0] * 25)[k] = round(v)
    world[k] += v
assert round(world[24]) == 25528556 and round(world[19]) == 25801113   # published world totals for 2025 and 2020
Y = ["1990", "2000", "2010", "2015", "2020", "2025"]
short = {"CHN": "China", "USA": "United States"}
rows = []
for iso, r in A.items():
    n = NE.get(iso)
    if not n:
        print("no label point:", iso, r["name"])
        continue
    rows.append([short.get(iso, n.get("NAME_EN") or r["name"]), round(n["LABEL_Y"], 2), round(n["LABEL_X"], 2), [num(r[y]) for y in Y], num(L[iso]["2025"]),
                 num(P[iso]["2025"]), num(Q[iso]["2025"]), num(D[iso]["2020-2025"]), int(r["Desk study"] == "Yes"), ext.get(iso), loss.get(iso)])
rows.sort(key=lambda r: -(r[3][5] or 0))
tot = sum(r[3][5] or 0 for r in rows)
assert abs(tot - 4140217) / 4140217 < 0.001, tot      # world total printed in the FRA 2025 report, table 3
json.dump({"retrieved": day, "years": [int(y) for y in Y], "fra": {"published": "2025-10-21", "world": [4343534, 4236587, 4201001, 4181435, 4165241, 4140217]},
           "gfw": {"version": "v1.13", "released": "2026-04-29", "world": [round(v) for v in world]}, "rows": rows},
          open(out + "/forests.json", "w", encoding="utf-8"), ensure_ascii=False, separators=(",", ":"))


def mosaic(pre, n, s, ch):
    m = np.zeros((4096, 4096), np.float32)
    for y in range(n):
        for x in range(n):
            p = "%s/til/%s_%d_%d.png" % (src, pre, x, y)
            if os.path.exists(p):
                m[y * s:y * s + s, x * s:x * s + s] = np.asarray(Image.open(p).convert("RGBA"))[..., ch]
            else:
                assert pre == "l" and y >= 6, p     # the server has no loss tiles south of 66.5 S
    return m


W, H = 2048, 1024
lat = 90 - (np.arange(H * 4) + .5) * 180 / (H * 4)
my = (1 - np.arcsinh(np.tan(np.radians(np.clip(lat, -85.05, 85.05)))) / math.pi) / 2 * 4096
res = []
for m in (mosaic("d", 16, 256, 3), mosaic("l", 8, 512, 0)):
    g = m[np.clip(my.astype(int), 0, 4095)]
    g[np.abs(lat) > 85.05] = 0
    res.append(g.reshape(H, 4, W, 2).mean((1, 3)))
# loss is mostly small numbers, so it is stored as a square root to keep the faint areas
c = np.rint(res[0] / 255 * 15).clip(0, 15) * 17
l = np.rint(np.sqrt(res[1] / 255) * 15).clip(0, 15) * 17
Image.fromarray(np.stack([c, l, c * 0], -1).astype(np.uint8)).save(out + "/forests.png", optimize=True)
print(len(rows), "rows, FRA sum", round(tot), "| world loss 2001-2025 ha", round(sum(world)), "| png", os.path.getsize(out + "/forests.png"), "json", os.path.getsize(out + "/forests.json"),
      "| desk studies", sum(r[8] for r in rows), "| no satellite row", sum(r[10] is None for r in rows))
