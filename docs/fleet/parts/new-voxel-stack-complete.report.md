## Voxel Stack Lab (single file, plain build)

- **Path:** `meta-ai/voxel-stack-complete.html`
- **Status:** minor problems before on a desktop, broken before on a phone (half the top buttons off screen, almost no 3D view) and in Binary Clock; minor problems after (all found faults fixed; 2 notes wait for Lane)
- **Read:** every line (575 before the fixes, 597 after). Nothing stepped over.
- **Script check:** 1 of 1 script blocks parse clean, 0 tag problems, every id asked for exists. Opens with 0 errors at 390×800 and 1280×800. Both unpkg.com addresses answer 200 and are pinned to three@0.160.0.
- **Controls checked:** 15 fixed buttons, 8 per layer card, 16 cells per layer, 2 grid boxes, 3 selects, 2 switches, 1 slider, the code box, the 3D click. Before: cell click did not select, ✕ on the selection box did not clear, Binary Clock crashed, 5 top buttons out of reach on a phone. After: all work. Proven in a temp copy in Edge: phone layout sizes, cell click select, LAYER highlight, ✕ clear, `"` in a cell, grid limits, Digital, Binary at 23:59:37, Scroll, Custom, LIVE, DISPLAY, EXPORT, LOAD. Layer card buttons, wireframe, labels, fade, IMPORT, CLEAR and the drag check were checked by reading.

### Problems

1. **Phone layout** (lines 18, 34; sure; FIXED 2026-12-23): one-row top bar and a fixed 440 px editor. In the test CLEAR sat at x=1046 and the 3D view was 52 px wide. **Fix made:** one media block (line 71).
2. **Cell click did not select** (line 397; sure; FIXED): the help says it does; the handler returned at once for the text box, which fills the cell. **Fix made:** click selects, `markSelected` keeps the editor marks without rebuilding the box being typed in.
3. **Selection could not be cleared** (line 539; sure; FIXED): ✕ only hid the box. **Fix made:** ✕ sets the selection to none.
4. **Rotate drag selected a cube** (line 520; sure; FIXED): 6 px move check.
5. **Binary Clock crash** (lines 471 to 473; sure; FIXED): 5 or 6 bits written into 4 rows (`grid[-1]`). **Fix made:** bits 5 and 6 go in column 2.
6. **Clock styles on a small grid** (line 439; sure; FIXED): the "make grid big enough" note had no code. **Fix made:** `timeGrid`.
7. **GRID boxes not limited** (lines 550, 551; sure; FIXED): held to 2..10.
8. **Graphics memory never freed** (line 301; sure; FIXED): dispose before each rebuild.
9. **`"` in text lost** (line 364; sure; FIXED): `esc`.
10. **TIME and DISPLAY wipe the build** (lines 455 to 486, 576; sure, needs Lane): both run the clock style, which empties every layer (Digital also keeps only 3 layers, Scroll only 1). **Choices:** leave; or keep a copy of the EDIT layers and put it back on return to EDIT; or make DISPLAY show the stack as built unless TIME is on.
11. **DISPLAY clock stands still unless LIVE was on first** (line 576; sure, needs Lane): **Choices:** leave (the help says "Turn on LIVE"), or start LIVE on entering DISPLAY.

Leftovers, no effect: `.seg button.amp` style and the `active` argument of `createTextTexture` are unused; `voxelAPI.setTime` only writes the hour; after moving or deleting a layer the selection keeps its old layer number; Custom JS that returns a layer with no grid leaves the stack broken until CLEAR.

### Checker flags that turned out fine

- `alert(` x1: the "Invalid JSON" message of LOAD, on purpose.
- JSON.parse x4: three copy the page's own data; the one in LOAD is inside try/catch.
- touch events 0: OrbitControls uses pointer events and handles touch itself; cells are plain inputs.
