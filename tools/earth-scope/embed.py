"""Pack Earth Scope's core data, three.js and fonts into Earth-Scope/index.html so the one file works alone and offline.
usage: python tools/earth-scope/embed.py   (from the repo root, after changing any packed file)
The big folders (terrain/, 4k-8k moon/, 8k earth/, the 1440 sea temperature) stay outside as optional sharper detail."""
import base64, json, mimetypes, re
import numpy as np
from PIL import Image

D = "Earth-Scope/"
FILES = ["drift/ice6g.json", "drift/ice6g.png", "drift/plates.png", "drift/rotations.json", "ice/basins.png", "ice/grace.json",
         "ice/magpole.json", "ice/seaice-masks.png", "ice/seaice.json", "ocean-temp/sst-720.png", "ocean-temp/sst.json",
         "ocean-temp/history.json", "reefs/crw.json", "seasons/seasons.json", "currents/oscar.json", "currents/oscar.bin", "volcano/gvp.json", "facts/facts.json", "cables/cables.json", "coal/coal.json", "metals/mrds.json.gz", "forests/forests.json", "forests/forests.png", "towers/fcc.bin.gz",
         "moon/color-2k.jpg", "moon/normal-2k.jpg", "moon/height-1k.png"] + ["seasons/seasons-%d.png" % y for y in range(2000, 2027)]

# 1024x512 Moon heights: 2x2 block means of the LOLA grid, same 16-bit encoding (metres + 11000)
a = np.asarray(Image.open(D + "moon/height.png").convert("RGB")).astype(np.int64)
v = np.rint((a[..., 0] * 256 + a[..., 1]).reshape(512, 2, 1024, 2).mean((1, 3))).astype(np.int64)
Image.fromarray(np.stack([v >> 8, v & 255, v * 0], -1).astype(np.uint8)).save(D + "moon/height-1k.png", optimize=True)


def b64(p):
    return base64.b64encode(open(D + p, "rb").read()).decode()


s = open(D + "index.html", encoding="utf-8", newline="").read()


def put(tag, body):
    global s
    open_, close = "<%s>" % tag, "</%s>" % tag.split()[0]
    assert s.count(open_) == 1 and close not in body, tag
    i = s.index(open_) + len(open_)
    s = s[:i] + body + s[s.index(close, i):]


put('script id="lib3"', open(D + "lib/three-r128.min.js", encoding="utf-8").read().strip())
put('script id="emb"', "const EMB=" + json.dumps(
    {p: "data:%s;base64,%s" % (mimetypes.guess_type(p)[0] or "application/octet-stream", b64(p)) for p in FILES}, separators=(",", ":")) + ";")
put('style id="fonts"', "".join(
    '@font-face{font-family:"%s";font-display:swap;src:url(data:font/woff2;base64,%s) format("woff2")}' % (n, b64("lib/" + f))
    for n, f in (("VT323", "vt323.woff2"), ("Share Tech Mono", "share-tech-mono.woff2"))))
open(D + "index.html", "w", encoding="utf-8", newline="").write(s)
print("index.html", round(len(s.encode()) / 1e6, 2), "MB")
