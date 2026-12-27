## Ring Stack (Numerical Rotation Lab)

- **Path:** `meta-ai/ring-stack-numerical-rotator.html`
- **Status:** minor problems before (ring list cut off on a short desktop window; VALUE box could not be emptied); minor problems after (both fixed; notes wait for Lane)
- **Read:** all of the app's own code (about 15,400 characters at the end of line 19 and lines 20 to 47, read as 166 split lines), plus lines 1 to 11 and 48 to 52. Stepped over: line 7 (packed Tailwind styles), lines 12 to 19 up to the app's start (packed React and React DOM), line 49 (the export's small outside-links script).
- **Script check:** 2 of 2 script blocks parse clean, 0 tag problems. Opens with 0 errors at 390×800 and 1280×800.
- **Controls checked:** anchor slider, + Add Ring, Randomize, Auto-layout, Clear, Pause/Resume, ANCHOR, TICKS, and per ring: colour, VALUE, ✕, RADIUS, THICK, SPEED. All have working code. Proven in a temp copy in Edge (with the frame timer swapped for a plain timer in the temp copy only): canvas draws and changes over time, Pause holds it still, Add Ring twice (7 rings), Auto-layout restacks without overlap, Randomize, empty VALUE shows "—" and drops out of SUM, typing −5, ANCHOR and TICKS switch, anchor 90° moves the badges, ✕, Clear, Add after Clear. Colour picker and the RADIUS, THICK and SPEED sliders checked by reading.

### Problems

1. **Ring list cut off on a short desktop window** (line 47, the `aside`; sure; FIXED 2026-12-23): `lg:h-screen` with `overflow-hidden`. **Fix made:** `overflowY: auto`.
2. **VALUE box snapped back to 0** (line 47; sure; FIXED): `parseFloat(...) || 0`. **Fix made:** keep "no number" and show a blank box for it; the badge "—" and the SUM guard that were already there now work.
3. **On a phone the canvas is far below the controls** (line 47; sure, needs Lane): about 1,370 px of controls and ring list come first, so the rings cannot be seen while a slider is moved. **Choices:** leave, or put the canvas first on a phone, or give the ring list a fixed height there.
4. **Tab title is "React Artifact"** (line 6; sure, needs Lane): **Choices:** leave, or set it to "Ring Stack".
5. **New rings pile up at radius 340** (line 19; needs Lane, may be as meant): once the largest ring is at 340, every new ring lands on the same circle with its badge behind the others, until Auto-layout is pressed; Auto-layout also runs out of room past about 9 rings. **Choices:** leave, or run Auto-layout after each add.
6. **"60 FPS" chip is plain text** (line 47; needs Lane, harmless): it is not measured.

Leftovers, no effect: the first ring after Clear starts at radius 52 (the `|| 72` after it can never be reached); `group` and `custom-scroll` classes have no style; a wrapper ref (`v`) is never used; the canvas is resized on every frame.

### Checker flags that turned out fine

- `<script>` opens 3, closes 2: one "open" is text inside packed React.
- Headless Edge will not go narrower than about 490 px, so the "390" run is really 490 wide; no sideways overflow there (477 of 492).

### 2026-12-26: new features build

- Lane asked for saved stacks, a random layout, each ring's own anchor, time on each ring, many more rings, more colors and a readout grid. All built; see the change log.
- Problem 5 above (new rings pile up at radius 340, Auto-layout runs out of room) is gone: rings go on outward and the view shrinks to fit.
- Problems 3, 4 and 6 still wait for Lane.
- Checks: 0 tag problems, script blocks parse clean, 0 errors on opening; full run-through passed at 1366x768, 390x700 and 844x390.
- Later the same day: problems 3, 4 and 6 fixed on Lane's word (canvas first and pinned on a phone, tab title "Ring Stack", measured FPS). Nothing is left waiting on this app except a real phone test.
