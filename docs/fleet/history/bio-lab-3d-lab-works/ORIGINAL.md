# Where Bio-Lab-3D-Lab-Works.html comes from

- It is built from two apps that stay as they are, in their own files:
  - `learning-apps/bio-lab.html` (Bio Lab). Its untouched original is in `docs/fleet/history/learning-apps-bio-lab/original/`.
  - `learning-apps/3d-lab-works.html` (3D Lab Works). Its untouched original is in `docs/fleet/history/learning-apps-3d-lab-works/original/`.
- The build script `build/build.py` reads those two files and never edits them.
- Never edit `Bio-Lab-3D-Lab-Works.html` by hand. Change `build/shell.html` or the bridges, then run the build script.
- If either app is changed later, run the build script again so the merged page gets the change.
