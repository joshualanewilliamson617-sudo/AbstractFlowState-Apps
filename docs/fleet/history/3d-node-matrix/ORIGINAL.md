# Where 3D-Node-Matrix.html comes from

- It is built from apps that stay as they are, in their own files:
  - `meta-ai/multiplicative-cubic-node-lattice.html`. Its untouched original is in `docs/fleet/history/meta-ai-multiplicative-cubic-node-lattice/original/`.
  - `meta-ai/orbital-node-matrix.html`. Its untouched original is in `docs/fleet/history/meta-ai-orbital-node-matrix/original/`.
  - The four games in `node-games/` (first versions; git holds their history).
- The build script `build/build.py` reads those files and never edits them.
- Never edit `3D-Node-Matrix.html` by hand. Change `build/shell.html` or `build/bridge.js`, then run the build script.
- If an app is changed later, run the build script again so this page gets the change.
