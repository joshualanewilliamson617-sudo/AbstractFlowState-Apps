"""Builds meta-ai/ring-stack-numerical-rotator.html.
Takes the page as it was before 26 December 2026 (before-2026-12-26.html), keeps its packed React
and its packed styles untouched, and swaps only the app's own code for build/app.js.
Run:  python docs/fleet/history/meta-ai-ring-stack-numerical-rotator/build/build.py
"""
import os, re
HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.abspath(os.path.join(HERE, "..", "..", "..", "..", ".."))
src = open(os.path.join(HERE, "..", "before-2026-12-26.html"), encoding="utf-8", newline="").read().replace("\r\n", "\n")
app = open(os.path.join(HERE, "app.js"), encoding="utf-8", newline="").read().replace("\r\n", "\n")
extra = open(os.path.join(HERE, "extra.css"), encoding="utf-8", newline="").read().replace("\r\n", "\n").strip()
assert "</script" not in app
start = src.index('var Ol=["#FF3B82"')
tail = "Zc.createRoot(document.getElementById(\"root\")).render(L(Gc.default.StrictMode,{children:L(ui,{})}));"
end = src.index(tail) + len(tail)
assert src.count(tail) == 1
# the app runs in its own scope, so its names cannot clash with the short names inside packed React
out = src[:start] + "(function(R, Zc, Gc){\n" + app.strip() + "\n})(R, Zc, Gc);\n" + src[end:]
# the few layout classes the new parts use that the packed styles did not carry
hook = "</style>\n</head>"
assert out.count(hook) == 1
out = out.replace(hook, extra + "</style>\n</head>")
assert out.count("<title>React Artifact</title>") == 1
out = out.replace("<title>React Artifact</title>", "<title>Ring Stack</title>")
out = out.replace("\n", "\r\n")  # this clone checks the page out with Windows line ends
dst = os.path.join(ROOT, "meta-ai", "ring-stack-numerical-rotator.html")
open(dst, "w", encoding="utf-8", newline="").write(out)
print("wrote", dst, len(out.encode("utf-8")), "bytes")
