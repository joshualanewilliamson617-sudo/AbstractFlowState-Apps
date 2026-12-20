"""Pack monthly snow cover, plant greenness and sea ice for Earth Scope, March 2000 to November 2026.
usage: python -I seasons.py DIR out_dir
DIR holds, for each month YYYYMM (a month missing at the publisher is simply absent and is marked so, never filled in):
  sYYYYMM.png  NASA GIBS WMS 1440x720, MODIS_Terra_L3_Snow_Cover_Monthly_Average_Pct   vYYYYMM.png  same, MODIS_Terra_L3_NDVI_Monthly
  NYYYYMM.tif / SYYYYMM.tif  NSIDC Sea Ice Index v4 (G02135) monthly extent, 25 km polar stereographic
  snow.xml / ndvi.xml        the GIBS colour maps MODIS_NDSI_Snow_Cover and MODIS_L3_NDVI (v1.3): they turn each colour back into its value
Output: seasons-YYYY.png, 8-bit grey, January on top, 1 degree cells (360 x 180*12); 2025 and 2026 have 0.5 degree cells (720 x 360*12). One byte per cell:
  low 3 bits plants: 0 no value, 1 under 0.1, 2 under 0.2, 3 under 0.35, 4 under 0.5, 5 under 0.65, 6 under 0.8, 7 0.8 and more (mean NDVI)
  next 3 bits snow: 0 none or no value, 1 under 10, 2 under 30, 3 under 50, 4 under 80, 5 80 and more (mean % snow cover)
  bit 6 sea ice (at least 15% ice, NSIDC extent)
and seasons.json with the months that have each map. Cells are means of the published map pixels in them that have a value; the sea ice bit needs half of the cell."""
import json, math, os, re, sys
import numpy as np
from PIL import Image

src, dst = sys.argv[1:3]
W, H = 720, 360


def cmap(path, scale):
    t = open(os.path.join(src, path)).read()
    lut = {}
    for rgb, val in re.findall(r'<ColorMapEntry rgb="([\d,]+)"[^>]*? value="\[([-\d.]+)[^"]*"', t):
        r, g, b = map(int, rgb.split(","))
        lut[r << 16 | g << 8 | b] = float(val) * scale
    return lut


SN, VG = cmap("snow.xml", 1), cmap("ndvi.xml", 1)


def decode(f, lut):
    a = np.asarray(Image.open(f).convert("RGBA")).astype(np.int64)
    code = a[..., 0] << 16 | a[..., 1] << 8 | a[..., 2]
    keys = np.array(sorted(lut))
    vals = np.array([lut[k] for k in keys])
    i = np.clip(np.searchsorted(keys, code), 0, len(keys) - 1)
    v = np.where((keys[i] == code) & (a[..., 3] > 0), vals[i], np.nan)
    off = int(((keys[i] != code) & (a[..., 3] > 0)).sum())   # cloud, fill and other classes have no number
    return v, off


def cells(v, k):
    b = v.reshape(H * 2 // k, k, W * 2 // k, k).transpose(0, 2, 1, 3).reshape(H * 2 // k, W * 2 // k, k * k)
    n = np.isfinite(b).sum(-1)
    return np.where(n > 0, np.nansum(b, -1) / np.maximum(n, 1), np.nan)


def ice_index(south):   # NSIDC polar stereographic, Hughes ellipsoid, true at 70 degrees
    a, e, tl = 6378273.0, 0.081816153, math.radians(70)
    w, h, x0, y0, lon0 = (316, 332, -3950000.0, 4350000.0, 0.0) if south else (304, 448, -3850000.0, 5850000.0, -45.0)
    tf = lambda p: np.tan(np.pi / 4 - p / 2) / ((1 - e * np.sin(p)) / (1 + e * np.sin(p))) ** (e / 2)
    mc = math.cos(tl) / math.sqrt(1 - e * e * math.sin(tl) ** 2)
    la = np.radians(np.abs(90 - (np.arange(H) + .5) / 2))[:, None]
    lo = np.radians(-180 + (np.arange(W) + .5) / 2 - lon0)[None]
    rho = a * mc * tf(la) / tf(tl)
    x, y = rho * np.sin(lo), (rho if south else -rho) * np.cos(lo)
    c, r = np.floor((x - x0) / 25000).astype(int), np.floor((y0 - y) / 25000).astype(int)
    ok = (c >= 0) & (c < w) & (r >= 0) & (r < h) & ((np.arange(H) >= 180) == south)[:, None]
    return ok, np.where(ok, r, 0), np.where(ok, c, 0)


IDX = {"N": ice_index(False), "S": ice_index(True)}
have = {"snow": [], "plants": [], "ice": []}
tot = 0
for y in range(2000, 2027):
    k2 = 2 if y >= 2025 else 4   # published 0.25 degree pixels per cell side
    h, w = H * 2 // k2, W * 2 // k2
    sheet = np.zeros((h * 12, w), np.uint8)
    for m in range(1, 13):
        t = "%d%02d" % (y, m)
        P = lambda k, x: os.path.join(src, k + t + x)
        o = np.zeros((h, w), np.uint8)
        if os.path.exists(P("v", ".png")):
            v = cells(decode(P("v", ".png"), VG)[0], k2)
            if np.isfinite(v).mean() > .05:
                o |= np.where(np.isfinite(v), np.digitize(np.nan_to_num(v), [.1, .2, .35, .5, .65, .8]) + 1, 0).astype(np.uint8)
                have["plants"].append(t)
        if os.path.exists(P("s", ".png")):
            v = cells(decode(P("s", ".png"), SN)[0], k2)
            if np.isfinite(v).sum() * k2 * k2 > 8000:
                o |= np.where(np.isfinite(v), np.digitize(np.nan_to_num(v), [10, 30, 50, 80]) + 1, 0).astype(np.uint8) << 3
                have["snow"].append(t)
        if os.path.exists(P("N", ".tif")) and os.path.exists(P("S", ".tif")):
            n, full = 0, np.zeros((H, W))
            for k in "NS":
                g = np.asarray(Image.open(P(k, ".tif")))
                ok, r, c = IDX[k]
                ice = ok & (g[r, c] == 1)
                n += int((g == 1).sum())
                full += ice
            o |= (full.reshape(h, H // h, w, W // w).mean((1, 3)) >= .5).astype(np.uint8) << 6
            if n > 2000:
                have["ice"].append(t)
        sheet[(m - 1) * h:m * h] = o
    f = os.path.join(dst, "seasons-%d.png" % y)
    Image.fromarray(sheet).save(f, optimize=True)
    tot += os.path.getsize(f)
    print(y, os.path.getsize(f), flush=True)
allm = ["%d%02d" % (k // 12, k % 12 + 1) for k in range(2000 * 12 + 2, 2026 * 12 + 11)]
json.dump({"from": allm[0], "to": allm[-1], "missing": {k: [t for t in allm if t not in set(v)] for k, v in have.items()}, "retrieved": "2026-12-19"},
          open(os.path.join(dst, "seasons.json"), "w"), separators=(",", ":"))
print("total", round(tot / 1e6, 2), "MB", {k: len(v) for k, v in have.items()})
