## Playable 3D Rubik's Cube

- **Path:** `meta-ai/playable-3d-rubik-cube.html`
- **Status:** minor problems before (the buttons and the solved check worked, but turns were drawn wrong, drags and several buttons misbehaved); clean after the fixes, with 3 notes for Lane
- **Read:** all of the app's own code: about 27,800 characters at the end of line 1350 (from `var Ea=["U","D","F","B","L","R"]` to the end of the script), the page's own styles (lines 1152 to 1285), line 1352 (makes outside links open in a new tab; the page has none) and line 1353 (an empty media list). Stepped over: lines 7 to 1151 and 1286 to 1340 (packed Tailwind styles) and lines 1343 to 1350 up to the app code (packed React, React DOM and the icon drawings).
- **Script check:** 2 of 2 script blocks parse clean, 0 tag problems. Opens with 0 errors at 390×800 and 1280×800, 31 buttons.
- **Controls checked:** 31 buttons at start plus the ones that show later (pattern list, Apply Pattern, Solve to Solved, 4 difficulty buttons, New Scramble, Undo Scramble, 6 colour swatches, history rows), sticker drags, background drag, and keys U D L R F B, Shift, arrows. All work after the fixes. Proven in a temp copy in Edge:
  - all 18 face buttons: each clockwise turn moves the right colours to the right place, X then X’ is solved, X2 equals X X, four turns come back; (R U R’ U’) × 6 is solved;
  - sticker drags on the top, front and left faces give the right slice, direction and name (M, R’, F, R, E, E’, L); a short drag snaps back;
  - scramble starts at 0 moves and 0:00; solving an Easy scramble by hand shows "SOLVED! • time • 8 moves" and stops the clock;
  - Undo ×3 then Redo ×3; history jump; Reset; Undo Scramble after own moves; Solve to Solved with and without a pattern; Fix Colors both ways; Restore; Auto-Rotate; Reset View; keys.
  - Right-drag and Shift-drag orbit and touch on a real phone were checked by reading only.

### Problems

1. **Side layers came apart while turning** (line 1350, cubie transform; sure; FIXED 2026-12-23): spin sign wrong for the x and z axes.
2. **Cube drawn off-centre** (line 1350, cubie style; sure; FIXED): cubies had no left/top inside the 186 px frame.
3. **Some stickers could not be grabbed** (styles `.cube-3d`, `.cubie`, `.sticker`; sure; FIXED): the frame and inner squares took the press.
4. **Top-face drags turned the wrong slice** (line 1350, screen projection and drag direction; sure; FIXED).
5. **Dragged turns had a blank name** (line 1350, move naming; sure; FIXED).
6. **Redo worked only once** (line 1350; sure; FIXED).
7. **Scramble and pattern turns counted as the player's moves and time** (line 1350; sure; FIXED): see the change log; Lane can ask for the old way back.
8. **Undo Scramble / Solve to Solved left a mixed cube after own moves** (line 1350; sure; FIXED).
9. **Fast double key press lost; Ctrl shortcuts turned faces** (line 1350; sure; FIXED).
10. **Slice stuck half turned when the mouse was let go outside the box** (line 1350; sure by reading; FIXED, not proven with a real mouse).
11. **Restore Standard Colors left the clock running** (line 1350; sure; FIXED).
12. **The chip says "TOP • FRONT • RIGHT" but the start view shows top, front and LEFT** (line 1350; sure, needs Lane): the green left face is the one in view. **Choices:** change the words to "TOP • FRONT • LEFT", or turn the start view (and Reset View) the other way so the blue right face shows.
13. **The chip does not change when the cube is orbited** (same chip; needs Lane, may be as meant): it always shows the same three words.
14. **Tab title is "React Artifact"** (line 6; sure, needs Lane).

Also seen, no effect: the keyboard code works out a "pressed twice" flag and never uses it (two presses are just two quarter turns); the scramble maker has one empty `if`; a `floaty` animation is defined and unused. Through the thin gaps between stickers the back sides of far stickers can be seen; that is how the cube was built and was left alone.

### Checker flags that turned out fine

- "script opens 4, closes 3": one "<script" is inside React's packed code.
- `console.error` x4 and the event name "test": inside React.
- 2 fixed widths (640px, 1024px): Tailwind media rules.
