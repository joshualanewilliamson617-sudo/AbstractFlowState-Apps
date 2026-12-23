## Orbital Node Matrix (meta ai build)

- **Path:** `meta-ai/orbital-node-matrix.html`
- **Status:** broken on a phone and at high node counts before the fix; minor problems after.
- **Read:** 4385 lines. The app's own code is the end of line 4380 (from `var k7=` to the end, about 17,000 characters) and line 4381; all of it was read. Stepped over: line 7 (packed Tailwind CSS), lines 12 to 4380 up to the app code (packed React, React DOM, three.js r171 with its shader text, react-three-fiber, drei: OrbitControls, Html, Line, Grid, Stars). The parts of OrbitControls and Html that the app relies on were read for touch and layering. Line 4382 is the exporter's small link helper (read).
- **Script check:** 2 of 2 script blocks parse clean. fleet_run: 0 errors at 390x800 and 1280x800, before and after.
- **Controls checked:** 7 buttons, 1 number box, node tap, Core Orb tap, empty-space tap, Esc key, orbit/zoom/pan: all have working code. Pressed in a temp copy: Connect Mode, a touch tap on the Core Orb, the number box, AUTO, LOAD BATCH.
- **Orbit and zoom by touch:** yes, by code. The packed OrbitControls listens to pointer events, sets `touch-action: none` on the canvas, and maps one finger to rotate and two fingers to zoom and pan. A real finger drag cannot be made in the no-window test, so this part is by reading; a touch-type tap was tested and works.

### Problems

1. **Scene breaks past about 240 nodes** (sure): FIXED. One light per node overflowed the graphics limit; all balls vanished (proved at 306 nodes). Now per-node lights only up to 32 nodes, or while hovered.
2. **Core Orb hidden under the panel on a phone** (sure): FIXED by moving the 3D view down 235 px on narrow screens.
3. **3D labels drawn over the panels** (sure): FIXED (panels given a higher layer).
4. **LINKS shows 4 when 8 are drawn** (sure): FIXED (each line counted once; ring links stored both ways).
5. **Source tag stuck after Connect Mode is turned off** (sure): FIXED.
6. **Batch box takes numbers over its own top value of 1000** (sure): FIXED.
7. **Possible double ids with AUTO: OFF** (sure by the maths, not seen happen): FIXED.
8. **Panel taller than a short screen** (sure): FIXED (panel scrolls inside itself).
9. **"Scroll to zoom" on a phone** (sure): FIXED to "Pinch to zoom".
10. **Phone layout is still crowded** (sure, needs Lane): on a 390 px phone the panel takes the top 460 px and the legend sits at a fixed 470 px from the top. When Connect Mode is on (extra help text and the SOURCE tag) or the over-250 notice shows, the panel grows and the legend overlaps its foot. The legend also covers part of the 3D view. Choices: (a) leave; (b) hide the legend on phones; (c) make the panel fold away on phones (a new button, so not added here).
11. **CLEAR ALL does not bring back the six ring links** (possible, needs Lane): the page starts with a ring of links, but CLEAR ALL gives 6 nodes with only the 2 core links. Could be meant ("clear"). Choices: leave, or restore the ring.
12. **The number box cannot be emptied** (possible): deleting the number snaps it to 1, so typing 50 after clearing gives 150 unless the 1 is selected first. Works, but awkward. Left alone: fixing it changes how the box behaves.
13. **Tab title is "React Artifact"** (line 6, needs Lane): left as told. The page heading says "ORBITAL MATRIX v2.1".
14. **"Logic supports infinite"** (possible): the notice is a claim, not a control. 1000 nodes at once is heavy on a phone. Left alone.

### Checker flags that turned out fine

- "script opens 3, closes 2": a "<script>" inside the packed React text.
- fetch( x3: inside three.js loaders; the app loads no files.
- docs.pmnd.rs, github.com, reactjs.org, w3.org: text inside the packed libraries, never opened.
- console.log/warn/error counts and "todo - FIX": inside three.js and drei.
- JSON.parse on lines 29 and 68: inside the libraries.
