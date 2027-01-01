# Where Math-Roadmap-Field-Notes.html comes from

- It is built from two apps that stay as they are, in their own files:
  - `math-roadmap.html` (Field Notes)
  - `meta-ai/mathematics-roadmap-v2-improved.html` (Mathematics Roadmap v2). Its untouched original is in `docs/fleet/history/meta-ai-mathematics-roadmap-v2-improved/original/`.
- The build script `build/build.py` reads those two files and never edits them.
- Never edit `Math-Roadmap-Field-Notes.html` by hand. Change `build/shell.html` or the bridges, then run the build script.
- If either app is changed later, run the build script again so the merged page gets the change.
