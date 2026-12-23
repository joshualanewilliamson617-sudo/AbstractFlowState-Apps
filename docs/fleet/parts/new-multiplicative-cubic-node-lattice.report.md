## Multiplicative Cube // Node Lattice

- **Path:** `meta-ai/multiplicative-cubic-node-lattice.html`
- **Status:** broken before (no click in the 3D view did anything, and on a phone the panel covered the view); minor problems after (5 faults fixed; 3 notes wait for Lane)
- **Read:** all of the app's own code: the last 20,644 characters of the packed script (the end of line 3842, the style text on lines 3843 to 3865, and line 3866), pulled out and split into 194 readable lines. Also read in the packed OrbitControls: its state numbers, mouse and touch settings and its pointer-up step. Stepped over: line 7 (Tailwind CSS), lines 12 to 3842 up to the app code (React, React DOM, three.js r171 with its shader text, OrbitControls), line 3868 (the exporter's small script that makes outside links open in a new tab).
- **Script check:** 2 of 2 script blocks parse clean, 0 tag problems. Opens with 0 errors at 390×800 and 1280×800 (11 buttons, 3 inputs, 1 canvas).
- **Controls checked:** 3 mode buttons, 3 sliders, 6 switches, RANDOMIZE NODES, CLEAR ALL, click in the 3D view, orbit, zoom. Before: place, connect and delete were dead (0 nodes after every click in the test). After: all work. Proven in a temp copy in Edge at both sizes: place two nodes (NODES 2), click on a node in PLACE adds nothing, a drag adds nothing, CONNECT pick shows SELECTED, second pick makes LINES 1, the same pair again stays 1, DELETE gives NODES 1 LINES 0, RANDOMIZE with AUTO-CONNECT (12 nodes, lines made), CLEAR ALL gives 0 / 0, GRID RESOLUTION 6 shows 6x6x6 and 216 positions, NODE SIZE 0.11, switches pressed with no error; phone panel 283 px high of 708 with the view free under it. Orbit and zoom by mouse and by touch were checked by reading the orbit control (it cannot be dragged in the no-window test).

### Problems

1. **Clicks in the 3D view did nothing** (line 3842; sure; FIXED 2026-12-23): `if(C0.state!==0)return` ran on every click, because the control's idle state is -1. **Fix made:** `-1`, plus a 6 px move check so a drag is not a click.
2. **Panel covered the 3D view on a phone** (line 3842, style at 3843; sure; FIXED): `max-h-[92dvh]` at full width. **Fix made:** class `lattice-panel` and one media rule, 40dvh under 768 px.
3. **"Right-drag orbit" slid the view** (line 3842; sure; FIXED): `mouseButtons.RIGHT` set to rotate. Left-drag also turns; Lane may want left-drag to do nothing.
4. **Hover size stuck, flicker at NODE SIZE 0.10 to 0.12** (line 3842; sure; FIXED): hovered node now remembered by id.
5. **NODE SIZE applied twice to new nodes** (line 3842; sure; FIXED): base radius fixed at 0.08.
6. **Tab title "React Artifact"** (line 6; needs Lane): pick a title.
7. **RANDOMIZE NODES only adds** (line 3842; needs Lane, may be as meant): **Choices:** leave, or clear first.
8. **Nodes stay put when GRID RESOLUTION changes** (line 3842; sure, needs Lane): old nodes can sit off the new lattice, and two can count as the same point. **Choices:** leave, move them to the nearest new point, or clear on change.

Leftovers, no effect: `d0` is never used; an empty `if` in the draw loop; deleted nodes and lines are taken off the scene but their shapes are not freed; the PULSE number redraws the panel every frame; the 3D view only resizes on a window resize.

### Checker flags that turned out fine

- `<script>` opens 3, closes 2: one "<script>" is text inside React's own code.
- console counts and the commented-looking line 1881: inside three.js and React.
- reactjs.org and w3.org: text inside the libraries, nothing is loaded from them.
- JSON.parse on line 19: inside React.
