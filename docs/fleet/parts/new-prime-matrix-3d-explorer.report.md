## Prime Matrix 3D

- **Path:** `meta-ai/prime-matrix-3d-explorer.html`
- **Status:** broken before (a main part, "click to focus" in the 3D view, did not reach its code; no touch zoom; wheel scrolled the page); minor problems after (8 faults fixed; notes wait for Lane)
- **Read:** all of the app's own code (about 23,800 characters at the end of line 19 and lines 20 to 23, read as 248 split lines), plus lines 1 to 11 and 24 to 31. Stepped over: line 7 (packed Tailwind styles), lines 12 to 19 up to the app's start (packed React and React DOM), line 25 (the export's small outside-links script).
- **Script check:** 2 of 2 script blocks parse clean, 0 tag problems. Opens with 0 errors at 390×800 and 1280×800.
- **Controls checked:** number box, Enter, LOCATE IN 3D, 4 cube sizes, layer tabs, layer matrix tiles, 3D tiles, drag, wheel, pinch, RESET VIEW, EXPAND, FOCUS LOWER, FOCUS HIGHER, SHOW IN LAYER, RESET CAMERA. All have working code after the fixes. Proven in a temp copy in Edge (frame timer swapped for a plain timer and made-up pointer events, in the temp copy only): all 4 sizes with every prime, TOTAL, LARGEST and DENSITY matched to python; 13 searches (primes in and beyond the cube, composites, 1, 0, −7, 2.5, text) matched to python; drag turns the cube and does not select; a tap selects by mouse and by touch; two-finger pinch zooms; wheel zooms and is stopped from scrolling; a cancelled touch frees the view; live readouts move; a focused prime is centred while zoomed; EXPAND for a prime that fits and for one that does not; every button listed. Not proven: a real finger or mouse (the no-window browser cannot make one).

### Problems

1. **Click on a 3D tile did not reach its code** (line 19, the pointer handlers; sure by the browser's rule for a captured pointer, not proven with a real mouse; FIXED 2026-12-23): `setPointerCapture` on the view sends the click to the view. **Fix made:** pointer-up with under 6 px of movement finds the tile under the pointer (`data-pi`) and focuses it.
2. **No zoom by touch** (line 19; sure; FIXED): wheel only, and `touch-none` blocks the browser's pinch. **Fix made:** two-pointer pinch.
3. **Wheel zoom also scrolled the page** (line 19; sure; FIXED): React's wheel listener is passive, so `preventDefault` did nothing (measured: not prevented before, prevented after). **Fix made:** a direct, non-passive wheel listener on the view.
4. **Cancelled touch left the view stuck in "dragging"** (line 19; sure; FIXED): no `pointercancel` handler. **Fix made:** added.
5. **ROT / FOCUS / SCALE numbers stood still** (line 19; sure; FIXED): they were read from refs only when React redrew. **Fix made:** the frame loop writes them.
6. **Focused prime off-centre when zoomed** (line 19; sure; FIXED): `translate3d` before `scale`. **Fix made:** order swapped.
7. **EXPAND flew to empty space or left a blank INSPECTOR** (line 19; sure; FIXED): see the change log.
8. **0, 1 and negatives called COMPOSITE** (line 19; sure; FIXED): now "NOT PRIME".
9. **Big numbers freeze the page** (line 19, the prime-index count; sure by reading, not timed, needs Lane): the index of a prime is found by testing every number below it. By the amount of work this takes many seconds from around 50 million up, and a 10-digit number can lock the tab for minutes. The box says "Enter any number...". **Choices:** cap the box (for example at 10 million) with a "too large" message, or count faster and still cap higher up.
10. **"EXPAND TO 11³" and larger cannot be done** (line 19; sure, needs Lane): the biggest cube is 10³, so for any prime past the 1000th the button can only switch to 10³, which still does not hold it. **Choices:** hide the button above 10³, or add bigger cubes (1,331 tiles and up are heavy on a phone).
11. **LOWER can be far from the number** (line 19; sure, needs Lane): for a composite beyond the cube, LOWER shows the cube's last prime (for 1,000,000 in the 8³ cube: 3671), not the nearest lower prime (999,983). HIGHER is right. **Choices:** leave (it is the nearest one inside the cube), relabel, or show the true lower prime as "beyond".
12. **RESET VIEW does not reset rotation or zoom** (line 19; needs Lane, may be as meant): it recentres and clears the pick; RESET CAMERA (shown only after a search or pick) does the rest.
13. **Tab title is "React Artifact"** (line 6; sure, needs Lane): **Choices:** leave, or set it to "Prime Matrix 3D".

Leftovers, no effect: the old wheel function `M` is no longer used; the Y rotation number keeps counting up past 360° as the cube turns; "LIVE • PERSPECTIVE 1200" and "© 2025" are plain text; the `group` class has no style.

### Checker flags that turned out fine

- `<script>` opens 3, closes 2: one "open" is text inside packed React.
- Headless Edge will not go narrower than about 490 px, so the "390" run is really 490 wide; no sideways overflow there (477 of 492).
