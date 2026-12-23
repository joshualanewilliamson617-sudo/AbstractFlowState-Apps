## 72×72 Multiples Matrix

- **Path:** `meta-ai/72x72-multiples-grid-visualizer.html`
- **Status:** broken before (the grid, the main part, was drawn with its cells on top of each other); minor problems after (3 faults fixed; notes wait for Lane)
- **Read:** all of the app's own code (about 18,300 characters at the end of line 19 and lines 20 to 29, read as 187 split lines), plus lines 1 to 11 and 30 to 34. Stepped over: line 7 (packed Tailwind styles), lines 12 to 19 up to the app's start (packed React and React DOM), line 31 (the export's small script that makes outside links open in a new tab).
- **Script check:** 2 of 2 script blocks parse clean, 0 tag problems. Opens with 0 errors at 390×800 and 1280×800.
- **Controls checked:** number box, Enter, ADD / LIGHT UP, 8 colour dots, ✕ per layer, factor chips, CLEAR ALL, RANDOM, 2 switches, cell hover and click, Escape. All have working code. Proven in a temp copy in Edge at both sizes: add 7 numbers, out of range and empty messages, cell click adds a layer and inspects it, factor chip adds, ✕ removes, CLEAR ALL, RANDOM, Show numbers off, grid scrolls both ways with the top and side numbers staying put. Colour dots and Escape checked by reading.

### Problems

1. **Grid cells drawn on top of each other** (line 29, `gridTemplateColumns`; sure; FIXED 2026-12-23): the columns were `minmax(0, 1fr)` inside a shrink-to-fit box, so 72 columns shared the screen width (9 px each on a desktop, 4 px on a phone) while the cells are 28 to 32 px. **Fix made:** `max-content` columns.
2. **Top numbers scrolled away, sideways scroll bar far down the page** (line 29, the `flex-1 overflow-auto` box; sure; FIXED): the box had no height limit so the `sticky top-0` headers had nothing to stick to. **Fix made:** `maxHeight: calc(100vh - 117px)`.
3. **Pointer label left behind after a scroll** (line 29; sure; FIXED): **Fix made:** `onScroll` on the grid box clears it.
4. **Tab title is "React Artifact"** (line 6; sure, needs Lane): the page's own name is "72×72 MULTIPLES MATRIX". **Choices:** leave, or set the tab title to that name.
5. **A picked colour that is already in use is swapped without a word** (line 19, in the add function; needs Lane, may be as meant): "TAP TO PICK" a colour that a layer already has gives the first free colour instead. **Choices:** leave, or let two layers share a colour.
6. **"Hover or click a cell to inspect." never shows** (line 29; needs Lane, harmless): the clicked cell starts as 42 and is never cleared, so INSPECT always has a number.

Leftovers, no effect: the `P` ref on the grid box is never used; the `group` class has no style; the sticky headers sit one padding width below the top of the box, so a thin strip of cells shows above them while scrolling.

### Checker flags that turned out fine

- `<script>` opens 3, closes 2: one "open" is text inside packed React.
- console.error x4: inside packed React.
- Fixed widths 640/768/1024: Tailwind's own screen-size steps.
- Headless Edge will not go narrower than about 490 px, so the "390" run is really 490 wide.
