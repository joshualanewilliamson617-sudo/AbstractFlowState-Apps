"""Pack US antenna structures from the FCC Antenna Structure Registration (ASR) for Earth Scope.
usage: python -I towers.py r_tower.zip out.bin.gz retrieved(YYYY-MM-DD)
Input: https://data.fcc.gov/download/pub/uls/complete/r_tower.zip (US government work, rebuilt weekly).
Columns used: RA 4 system id, 3 registration, 8 status, 12 date built, 24 city, 25 state, 30 height above ground (m), 32 type; CO 6-9 lat, 11-14 lon;
EN 5 O = owner, 6 entity type, 9 name. Kept: status C (constructed). Type codes: FCC Form 854 item 39 and the ASR Advanced Registration Search list.
Owners that are individuals (entity type I, or no entity name) are packed as index 0 so no private person is named.
Output: uint32 little-endian header length, JSON header, then one byte plane after another for each column in header "cols"
([name, bytes, kind]); kind d = zigzag delta, u = plain unsigned. lat/lon in 0.0001 degrees, height in 0.1 m (0 = blank), year 0 = blank."""
import collections, datetime, gzip, io, json, re, struct, sys, zipfile

src, dst, day = sys.argv[1:4]
z = zipfile.ZipFile(src)
rows = lambda n: (l.rstrip("\r\n").split("|") for l in io.TextIOWrapper(z.open(n), encoding="latin1"))
made = re.search(r"File Creation Date: (.+)", z.read("counts").decode()).group(1).split()
made = datetime.datetime.strptime(" ".join([made[1], made[2], made[-1]]), "%b %d %Y").date().isoformat()
TYPES = {"": "Type not given", "TOWER": "Tower (free standing or held by wires)", "LTOWER": "Lattice tower", "GTOWER": "Tower held up by wires (guyed)", "MTOWER": "Single pole tower (monopole)",
         "UTOWER": "Free standing tower", "POLE": "Pole", "MAST": "Mast", "B": "Building", "BANT": "Building with antenna on top", "BTWR": "Building with tower", "BMAST": "Building with mast",
         "BPOLE": "Building with pole", "BPIPE": "Building with pipe", "TANK": "Tank (water, gas or other)", "UPOLE": "Utility pole or tower", "TREE": "Tree used to hold an antenna",
         "SILO": "Silo", "STACK": "Smoke stack", "PIPE": "Pipe", "RIG": "Oil or other rig", "SIGN": "Sign or billboard", "BRIDG": "Bridge"}
ARR = {"": "Tower", "G": "Guyed tower", "L": "Lattice tower", "M": "Single pole tower"}


def kind(c):
    m = re.fullmatch(r"(\d+)([GLM]?)TA(\d+)", c)
    if m and int(m[1]):
        return f"{ARR[m[2]]} {m[3]} of {m[1]} in a group"
    if c in TYPES:
        return TYPES[c]
    m = re.fullmatch(r"(\d+)([A-Z]+)", c)
    if m and m[2] in TYPES:
        return f"Group of {m[1]}: {TYPES[m[2]].lower()}"
    if c in ("NNTANN", "NTOWER"):
        return "Group of towers"
    return f"Type not known (FCC code {c})"


left, R = collections.Counter(), {}
for f in rows("RA.dat"):
    if len(f) != 49:
        left["bad line"] += 1
    elif f[8] != "C":
        left[f[8] or "blank"] += 1
    else:
        R[f[4]] = f
O = {}
for f in rows("EN.dat"):
    if len(f) > 9 and f[4] in R and f[5] == "O":
        O[f[4]] = "" if f[6] == "I" or not f[9].strip() else re.sub(r"\s+", " ", f[9]).strip()
P = {}
for f in rows("CO.dat"):
    if f[4] in R and f[5] == "T" and f[6] and f[11]:
        la = (int(f[6]) + int(f[7] or 0) / 60 + float(f[8] or 0) / 3600) * (-1 if f[9] == "S" else 1)
        lo = (int(f[11]) + int(f[12] or 0) / 60 + float(f[13] or 0) / 3600) * (-1 if f[14] == "W" else 1)
        P[f[4]] = (round(la * 1e4), round(lo * 1e4))
owners = collections.Counter(v for v in O.values() if v)
oi = {"": 0, **{k: i + 1 for i, (k, _) in enumerate(owners.most_common())}}
types, places, out, odd = {}, {}, [], collections.Counter()
for k, f in R.items():
    if k not in P or P[k] == (0, 0):
        odd["no position"] += 1
        continue
    h = round(float(f[30] or 0) * 10)
    if h <= 0:
        odd["no height"] += 1
        h = 0
    y = f[12][-4:]
    y = int(y) if y.isdigit() and 1850 <= int(y) <= int(day[:4]) else 0
    odd["no year"] += not y
    pl = (re.sub(r"\s+", " ", f[24]).strip().upper(), f[25])
    out.append((*P[k], h, y, types.setdefault(kind(f[32]), len(types)), oi[O.get(k, "")], int(f[3]), places.setdefault(pl, len(places))))
out.sort(key=lambda r: (r[0] // 5000, r[1]))
order = {}
for r in out:
    order.setdefault(r[7], len(order))      # number the places in map order: small deltas
pk = list(places)
pl = [None] * len(order)
for a, b in order.items():
    pl[b] = pk[a]
out = [(*r[:7], order[r[7]]) for r in out]
ha = sorted(r[2] for r in out if r[2])
cols = [["lat", 3, "d"], ["lon", 3, "d"], ["h", 2, "u"], ["y", 2, "u"], ["t", 1, "u"], ["o", 2, "u"], ["r", 3, "u"], ["p", 3, "d"]]
body = b""
for j, (n, b, d) in enumerate(cols):
    v = [r[j] for r in out]
    if d == "d":
        v = [(x << 1) ^ (x >> 63) for x in [v[0]] + [q - p for p, q in zip(v, v[1:])]]
    assert 0 <= min(v) and max(v) < 1 << 8 * b, n
    body += b"".join(bytes(x >> 8 * s & 255 for x in v) for s in range(b))
head = json.dumps({"retrieved": day, "made": made, "n": len(out), "under200ft": sum(h < 609 for h in ha), "left": dict(left), "cols": cols, "types": list(types),
                   "owners": "\n".join(oi), "places": "\n".join(f"{a}|{b}" for a, b in pl)}, separators=(",", ":"), ensure_ascii=False).encode()
raw = struct.pack("<I", len(head)) + head + body
with open(dst, "wb") as f:
    f.write(gzip.compress(raw, 9, mtime=0))
la = [r[0] / 1e4 for r in out]
lo = [r[1] / 1e4 for r in out]
print(made, len(out), "odd", dict(odd), "left", dict(left), "owners", len(owners), "private", sum(r[5] == 0 for r in out), "types", len(types), "places", len(pl),
      "lat", min(la), max(la), "lon", min(lo), max(lo), "top", ha[-3:], "unknown types", [t for t in types if "not known" in t], len(raw))
