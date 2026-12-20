"""Pack world coal reserves for Earth Scope.
usage: python -I coal.py bgr.xlsx ne_50m_admin_0_countries.geojson mines_dir out.json retrieved(YYYY-MM-DD)
bgr.xlsx: BGR Energiedaten 2026 (sheets "s. A-23" hard coal, "s. A-30" lignite, million tonnes, 2025).
ne_50m: Natural Earth (public domain), only for each country's label point and English name.
mines_dir: pages m_*.json from api.globalenergymonitor.org/assets?asset_type=coal-mine&include_type_fields=true
           (Global Coal Mine Tracker, August 2026, CC BY 4.0). Only mines with a published reserve figure are kept.
BGR cells: "-" (none listed) -> -1, "k. A." (not given) -> null, "< 0,05" kept as text."""
import collections, glob, html, json, re, sys, zipfile

xlsx, ne, mdir, dst, day = sys.argv[1:6]
z = zipfile.ZipFile(xlsx)
T = lambda p: z.read(p).decode("utf-8")
ss = [html.unescape("".join(re.findall(r"<t[^>]*>(.*?)</t>", m, re.S))) for m in re.findall(r"<si>(.*?)</si>", T("xl/sharedStrings.xml"), re.S)]
att = lambda tag, k: re.search(r'(?<![\w:])%s="([^"]+)"' % k, tag)[1]
rel = {att(m, "Id"): att(m, "Target") for m in re.findall(r"<Relationship [^>]+>", T("xl/_rels/workbook.xml.rels"))}


def sheet(prefix):
    m = [t for t in re.findall(r"<sheet [^>]+>", T("xl/workbook.xml")) if html.unescape(att(t, "name")).startswith(prefix)]
    assert len(m) == 1, prefix
    out = []
    for row in re.findall(r"<row [^>]*?(?<!/)>(.*?)</row>", T("xl/" + rel[att(m[0], "r:id")].lstrip("/").replace("xl/", "")), re.S):
        c = []
        for a, v in re.findall(r"<c ([^>]*?)(?:/>|>(.*?)</c>)", row, re.S):
            q = re.search(r"<v>(.*?)</v>", v or "")
            c.append((ss[int(q[1])] if 't="s"' in a else html.unescape(q[1])) if q else "")
        out.append(c)
    return out


def val(s):
    s = s.strip()
    if s in ("–", "-", "—"):
        return -1
    if s == "k. A.":
        return None
    if s.startswith("<"):
        return s.replace(",", ".")
    v = round(float(s), 1)
    return int(v) if v == int(v) else v


ISO = {"Botsuana": "BWA", "China": "CHN", "Kongo, Demokratische Republik": "COD", "Korea, Demokratische Volksrepublik": "PRK", "Korea, Republik": "KOR",
       "Russische Föderation": "RUS", "Taiwan": "TWN", "Bosnien & Herzegowina": "BIH", "Dominikanische Rep.": "DOM", "Mazedonien": "MKD"}
P = [f["properties"] for f in json.load(open(ne, encoding="utf-8"))["features"]]
by_de, by_iso = {p["NAME_DE"]: p for p in P}, {p["ADM0_A3"]: p for p in P}
short = {"CHN": "China", "USA": "United States"}
C, world, skip = {}, [], []
for k, sh in enumerate(("s. A-23", "s. A-30")):
    rows = sheet(sh)
    assert rows[1][:5] == ["Land/Region", "Förderung", "Reserven", "Ressourcen", "Verbleibendes Potenzial"], rows[1]
    for r in rows[2:]:
        if r[0] == "Welt":
            world.append([val(x) for x in r[1:4]])
            break
        p = by_iso[ISO[r[0]]] if r[0] in ISO else by_de[r[0]]
        c = C.setdefault(r[0], [short.get(p["ADM0_A3"], p["NAME_EN"]), round(p["LABEL_Y"], 2), round(p["LABEL_X"], 2), [], []])
        c[3 + k] = [val(x) for x in r[1:4]]      # mined, reserves, resources
num = lambda v: v if isinstance(v, (int, float)) and v > 0 else 0
for k in (0, 1):   # the country rows must add up to BGR's own world line (their rounding allows a few Mt)
    s = sum(num(c[3 + k][1]) for c in C.values() if c[3 + k])
    print("reserves sum", ("hard", "lignite")[k], s, "BGR world", world[k][1])
    assert abs(s - world[k][1]) < 30
countries = sorted((c for c in C.values()), key=lambda c: -sum(num(x[1]) for x in c[3:5] if x))

yr = lambda s: int(float(s)) if s and re.fullmatch(r"(1[89]|20)\d\d(\.0)?", str(s)) else None
R, cn, seen = [], [], collections.Counter()
A = {}
for f in glob.glob(mdir + "/m_*.json"):
    for a in json.load(open(f, encoding="utf-8"))["results"]:
        A[a["asset_id"]] = a
ST = ["operating", "proposed", "mothballed", "shelved", "cancelled", "abandoned", "unspecified", "rehabilitation", "demolished", "renewable_energy_site",
      "reclamation", "other", "repurpose", "historic_landmark"]
CT = ["", "Bituminous", "Subbituminous", "Anthracite", "Lignite"]
for a in A.values():
    t = a["type_fields"]
    v = t["total_reserves_proven_and_probable_mt"]
    if v in (None, "") or a["latitude"] is None:
        seen["no figure"] += 1
        continue
    try:
        v = float(v)
    except ValueError:
        seen["not a number: " + v] += 1
        continue
    if a["country"] not in cn:
        cn.append(a["country"])
    ct = (t["coal_type"] or "").strip()
    if ct not in CT:
        CT.append(ct)
    R.append([a["asset_name"], cn.index(a["country"]), a["state_province"] or "", t["coalfield"] or "", round(v, 2), yr(t["year_of_total_reserves_recorded"]),
              CT.index(ct), ST.index(a["operating_sub_status"]), yr(t["opening_year"]), round(a["latitude"], 3), round(a["longitude"], 3), int(t["location_accuracy"] == "Exact")])
assert all(-90 <= r[9] <= 90 and -180 <= r[10] <= 180 for r in R)
R.sort(key=lambda r: -r[4])
json.dump({"retrieved": day, "bgr": {"edition": "BGR Energiedaten 2026", "published": "2026-12-14", "year": 2025, "world": world},
           "gem": {"edition": "Global Coal Mine Tracker, August 2026", "tracked": len(A)}, "countries": countries,
           "cn": cn, "status": ST, "types": CT, "mines": R}, open(dst, "w", encoding="utf-8"), ensure_ascii=False, separators=(",", ":"))
print(len(countries), "countries", len(R), "mines in", len(cn), "countries;", dict(seen), "year missing", sum(r[5] is None for r in R))
