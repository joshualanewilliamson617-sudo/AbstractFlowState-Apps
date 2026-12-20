"""Pack OSCAR ocean surface currents for Earth Scope.
usage: python -I currents.py DIR index.html out.bin out.json
DIR holds ERDDAP netCDF-3 files c_*.nc of dataset jplOscar (variables u and v, 1/3 degree, latitudes 80..-80, longitudes 20..379.67):
  https://coastwatch.pfeg.noaa.gov/erddap/griddap/jplOscar.nc?u[a:3:b][0][0:480][0:1079],v[a:3:b][0][0:480][0:1079]
Method: mean of each calendar month, then mean of the 12 months, so uneven sampling does not favour a season; a 1/3 degree cell needs
9 or more months; a 1 degree cell is the mean of its 3x3 native cells and needs 5 or more. No gap is filled.
out.bin: int16 little-endian mm/s, u plane then v plane, 161 rows (80N..80S) x 360 columns (180W..179E), 32767 = no data.
out.json: dates, and for each named current in index.html the mean and strongest 5-day speed measured along its drawn line."""
import calendar, datetime, glob, json, re, struct, sys, warnings
import numpy as np

src, page, outb, outj = sys.argv[1:5]
warnings.simplefilter("ignore", RuntimeWarning)   # all-missing land cells


def nc3(path):
    b = open(path, "rb").read()
    assert b[:3] == b"CDF", path
    ver, p = b[3], 4
    size = {1: 1, 2: 1, 3: 2, 4: 4, 5: 4, 6: 8}
    kind = {1: "b", 3: ">i2", 4: ">i4", 5: ">f4", 6: ">f8"}

    def i4():
        nonlocal p
        p += 4
        return struct.unpack(">i", b[p - 4:p])[0]

    def name():
        nonlocal p
        n = i4()
        s = b[p:p + n].decode()
        p += (n + 3) // 4 * 4
        return s

    def skip_atts():
        nonlocal p
        i4()
        for _ in range(i4()):
            name()
            t, n = i4(), i4()
            p += (n * size[t] + 3) // 4 * 4

    i4(); i4()
    dims = [(name(), i4()) for _ in range(i4())]
    skip_atts()
    i4()
    out = {}
    for _ in range(i4()):
        k = name()
        shape = [dims[i4()][1] for _ in range(i4())]
        skip_atts()
        t = i4(); i4()
        if ver == 2:
            off = struct.unpack(">q", b[p:p + 8])[0]; p += 8
        else:
            off = i4()
        out[k] = np.frombuffer(b, kind[t], int(np.prod(shape)), off).reshape(shape)
    return out


U, V, T = [], [], []
for f in glob.glob(src + "/c_*.nc"):
    o = nc3(f)
    T += [datetime.datetime.fromtimestamp(t, datetime.UTC) for t in o["time"]]
    U.append(o["u"][:, 0].astype("f4")); V.append(o["v"][:, 0].astype("f4"))
    lat, lon = o["latitude"].astype(float), o["longitude"].astype(float)
U, V = np.concatenate(U), np.concatenate(V)
assert len(set(T)) == len(T) and U.shape[1:] == (481, 1080) and abs(lat[0] - 80) < 1e-6 and abs(lon[0] - 20) < 1e-6
order = np.argsort(T)
T, U, V = [T[i] for i in order], U[order], V[order]
mon = np.array([t.month for t in T])
assert set(mon) == set(range(1, 13)), "a month is missing"


def monthly(A):
    m = np.stack([np.nanmean(A[mon == k], 0) for k in range(1, 13)])
    r = np.nanmean(m, 0)
    r[np.isfinite(m).sum(0) < 9] = np.nan
    return r


u, v = monthly(U), monthly(V)


def block(a):   # 1 degree cells centred on whole degrees
    p = np.pad(np.pad(a, ((1, 1), (0, 0)), constant_values=np.nan), ((0, 0), (1, 1)), mode="wrap")
    s = np.stack([np.roll(np.roll(p, i, 0), j, 1)[1:-1, 1:-1][::3, ::3] for i in (-1, 0, 1) for j in (-1, 0, 1)])
    r = np.nanmean(s, 0)
    r[np.isfinite(s).sum(0) < 5] = np.nan
    return np.roll(r, 200, 1)   # first column 20E -> 180W


gu, gv = block(u), block(v)
assert gu.shape == (161, 360)
bad = ~(np.isfinite(gu) & np.isfinite(gv))
enc = [np.where(bad, 32767, np.nan_to_num(np.rint(g * 1000))).astype("<i2") for g in (gu, gv)]
open(outb, "wb").write(enc[0].tobytes() + enc[1].tobytes())

t = open(page, encoding="utf-8").read()
t = t[t.index("const CURRENTS=["):t.index("const CUR={")]
stats = {}
for name, path in re.findall(r'\{name:"([^"]+)".*?path:(\[\[.*?\]\])\}', t, re.S):
    P, cells, same = json.loads(path), {}, []
    for (a, b), (a2, b2) in zip(P, P[1:]):
        db = (b2 - b + 180) % 360 - 180
        for f in np.linspace(0, 1, 13)[:-1]:
            y, x = a + (a2 - a) * f, b + db * f
            i, j = int(round((80 - y) * 3)), int(round(((x - 20) % 360) * 3)) % 1080
            if 0 < i < 480 and np.isfinite(u[i - 1:i + 2, [(j - 1) % 1080, j, (j + 1) % 1080]]).all():   # not touching land
                cells[i, j] = (db * np.cos(np.radians(y)), a2 - a)
    assert len(cells) > 8, name
    I, J = np.array(list(cells)).T
    d = np.array(list(cells.values()))
    sp = np.hypot(u[I, J], v[I, J])
    S = np.hypot(U[:, I, J], V[:, I, J])
    k = np.unravel_index(np.nanargmax(S), S.shape)
    stats[name] = {"mean": round(float(sp.mean()), 2), "top": round(float(S[k]), 2), "day": T[k[0]].strftime("%Y-%m-%d"), "cells": len(cells),
                   "along": round(100 * float(np.mean(u[I, J] * d[:, 0] + v[I, J] * d[:, 1] > 0)))}
json.dump({"source": "OSCAR third-degree ocean surface currents, version 1, Earth & Space Research / NASA PO.DAAC, doi 10.5067/OSCAR-03D01, via NOAA CoastWatch ERDDAP jplOscar",
           "from": T[0].strftime("%Y-%m-%d"), "to": T[-1].strftime("%Y-%m-%d"), "steps": len(T), "retrieved": "2026-12-19",
           "rows": 161, "cols": 360, "named": stats}, open(outj, "w"), separators=(",", ":"))
print(len(T), T[0].date(), T[-1].date(), "cells", int((~bad).sum()), "max m/s", round(float(np.nanmax(np.hypot(gu, gv))), 2), "per month", np.bincount(mon)[1:])
for k, s in stats.items():
    print(k.ljust(38), s)
