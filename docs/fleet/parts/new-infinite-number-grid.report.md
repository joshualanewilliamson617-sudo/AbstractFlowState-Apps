## Infinite Grid

- **Path:** `meta-ai/infinite-number-grid.html`
- **Status:** broken before (the endless scroll, the main part, never ran, and GO did not show the number); minor problems after (4 faults fixed; notes wait for Lane)
- **Read:** all of the app's own code (about 13,100 characters at the end of line 19 and lines 20 to 47, read as 189 split lines), plus lines 1 to 11 and 48 to 52. Stepped over: line 7 (packed Tailwind styles), lines 12 to 19 up to the app's start (packed React and React DOM), line 49 (the export's small outside-links script).
- **Script check:** 2 of 2 script blocks parse clean, 0 tag problems. Opens with 0 errors at 390×800 and 1280×800.
- **Controls checked:** jump box, Enter, GO, 5 column buttons, the cell buttons, 4 arrow keys, scroll to add. All have working code. Proven in a temp copy in Edge at both sizes: scroll adds cells (1,000 to 14,000, with the same number staying in view across each drop of 2,000), GO to 1,000,000 brings it into view in the right column, a wrong entry shakes, prime answers checked against python, Down and Left keys, all 5 column choices.

### Problems

1. **Endless scroll never ran; GO did not show the number** (line 47, the `flex-1 overflow-auto` box; sure; FIXED 2026-12-23): the box had no height limit (the page is `min-h-screen`), so it never scrolled and its scroll listener never fired. **Fix made:** `maxHeight: calc(100vh - 140px)`.
2. **View jumped back at each drop of 2,000 cells** (line 19, in the add-more function; sure; FIXED): the scroll place was taken off after the browser had already moved it. **Fix made:** `overflowAnchor: none` and the new place worked out from the place noted before the drop.
3. **Numbers in the wrong column after a jump** (line 19, GO and arrow-key code; sure; FIXED): the grid started at "number − 300", not at the start of a row. **Fix made:** start pulled back to a multiple of 100, plus 1.
4. **Prime test wrong above 3.4 trillion** (line 19; sure; FIXED): six test numbers are only exact to 3,474,749,660,383. **Fix made:** added 17.
5. **Tab title is "React Artifact"** (line 6; sure, needs Lane): the page's own name is "INFINITE GRID". **Choices:** leave, or set the tab title to that name.
6. **No way to scroll back up past a drop** (line 19; needs Lane, may be as meant): after the first 2,000 cells are dropped, scrolling up stops at the new first number; only GO or the Up key gets back. **Choices:** leave, or add cells at the top when scrolling up.
7. **Prime dots stop at 1,000,000** (line 19; needs Lane, may be as meant): cells above one million get no amber dot, though the SELECTED panel still tests them. **Choices:** leave, or dot primes higher up (slower).
8. **50 and 100 columns are too narrow to read** (line 47; needs Lane): the cells shrink to fit, so the numbers run over each other, on a phone and on a desktop. **Choices:** leave, or let the grid scroll sideways at those sizes.

Leftovers, no effect: an empty effect on the column count; an Enter check in the window key handler that can never be reached (the jump box handles Enter itself).

### Checker flags that turned out fine

- `<script>` opens 3, closes 2: one "open" is text inside packed React.
- Headless Edge will not go narrower than about 490 px, so the "390" run is really 490 wide.
