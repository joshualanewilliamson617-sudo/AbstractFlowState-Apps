## Voxel Stack Lab (React build)

- **Path:** `meta-ai/voxel-stack-lab.html`
- **Status:** minor problems before; minor problems after (6 faults fixed; 3 notes wait for Lane)
- **Read:** all of the app's own code: the last 40,763 characters of the packed script (the end of line 3842 after the icon list, and lines 3843 to 3863), pulled out and split into 266 readable lines. Stepped over: line 7 (Tailwind CSS), lines 12 to 3842 up to the icon list (React, React DOM, three.js 0.160 with its shader text, OrbitControls, lucide icons), line 3865 (the exporter's small script that makes outside links open in a new tab).
- **Script check:** 2 of 2 script blocks parse clean, 0 tag problems. Opens with 0 errors at 390×800 and 1280×800 (34 buttons, 61 inputs, 1 canvas).
- **Controls checked:** all 34 buttons, 2 sliders + OPAC, 4 switches, 48 cells, 3 name and 3 colour boxes, and the TIME MODE panel (2 selects, 3 number boxes, the code box, 12 more buttons). All have working code. Proven in a temp copy in Edge, before and after: emptying a cell (24 cubes stayed 24 before, 23 after), DISPLAY VIEW clock (stood still before, ticks after), cube click after leaving DISPLAY VIEW (dead before, selects after), TIME MODE with Digital, Binary, Scroll, Custom, back to EDIT MODE with the build still there, EXPORT. The rest by reading.

### Problems

1. **Cube click dead after DISPLAY VIEW** (line 3859; sure; FIXED 2026-12-23): the click effect only re-ran when the cubes changed, not when the 3D view was rebuilt. **Fix made:** `[q0]` to `[q0,H,Z]`.
2. **Rotate drag changed the selection** (line 3859; sure; FIXED): 6 px move check.
3. **AUTO stopped after a mode switch** (line 3859; sure; FIXED): `[V,H,X]` to `[V,H,X,Z]`.
4. **Highlight, OPAC and ISOLATE lost on every redraw** (line 3859; sure; FIXED): `q0,z,Q` added to the highlight effect.
5. **DISPLAY VIEW clock stood still from EDIT MODE** (line 3859; sure; FIXED): the tick also runs while the display is open.
6. **A cube could not be removed by emptying its text** (line 3859; sure; FIXED): empty text now stores "no cube".
7. **Tab title "React Artifact"** (line 6; needs Lane): pick a title.
8. **LIVE ON with a hand-set time** (line 3859; sure, needs Lane): the clock stays on the set time. **Choices:** leave (RESUME LIVE does it); or make LIVE ON clear the set time; or make the set time tick on from where it was put.
9. **Blank cube from the cell edge** (line 3859; needs Lane, may be as meant): a click on the 2 px edge of an empty cell makes a cube with no text. **Choices:** leave or take out.

Possible, not proven: on a narrow phone the hint line "DRAG ROTATE • SCROLL ZOOM…" sits at a fixed 68 px and can lie over the wrapped 3D bar (it does not block taps). COPY TO CLIPBOARD gives no sign that it worked.
Leftovers, no effect: every redraw puts the view's centre back, so a moved (panned) view jumps back on the next edit or clock tick; SET takes numbers past 23 and 59; IMPORT of a grid smaller than 3 or bigger than 10 keeps the old grid size.

### Checker flags that turned out fine

- `<script>` opens 3, closes 2: one "<script>" is text inside React's own code.
- console.log/warn/error counts and the commented-looking line 1881: inside three.js and React.
- reactjs.org and w3.org: text inside the libraries, nothing is loaded from them.
- `alert(` x1: the "Import failed" message, on purpose.
- JSON.parse: IMPORT and the `#` loader, both inside try/catch.
