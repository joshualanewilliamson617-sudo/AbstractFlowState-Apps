## Playable 3D Rubik's Cube

- **Path:** `meta-ai/playable-3d-rubik-cube.html`
- **What it is:** a 3×3 Rubik's cube built from page elements with CSS 3D (no canvas, no three.js) that can be turned, scrambled, timed and solved.
- **What it does:**
  - Top bar: status chip (READY / LOCKED — TURNING / SNAPPING BACK), clock, move count; tabs Solved / Pattern / Scramble; Fix Colors; Reset View; Auto-Rotate; Undo; Redo; Reset (back to the start of the current mode).
  - The cube: drag the background to orbit (also right-drag, Shift-drag, arrow keys). Drag a sticker to turn its slice, middle slices too; let go under 35° and it snaps back, past 35° it locks into the turn.
  - Face buttons: 18 buttons, U D L R F B each as a clockwise turn, ’ counter-clockwise, and 2 for a half turn.
  - Solved tab: "Back to Solved". Pattern tab: pick 1 of 5 patterns (Checkerboard, Cross / Flower, Stripes, Cube in a Cube, Superflip), "Apply Pattern", "Solve to Solved". Scramble tab: Easy 8 / Moderate 14 / Hard 22 / Expert 32 moves, "New Scramble", "Undo Scramble"; the scramble is listed in notation.
  - Move history: every turn by the player; tap a row to jump back to it.
  - Solved check: when all six faces are one colour after at least one turn by the player, the clock stops and a "SOLVED!" card shows the time and moves, with confetti. A green SOLVED box also shows whenever the cube is solved.
  - Fix Colors: swap two stickers, or swap two colours everywhere; "Restore Standard Colors" puts back a solved cube. Turns are off while Fix Colors is on.
- **On a phone:** one column: cube first, then the start-mode panel, then the face buttons. Touch drag orbits and turns slices.
- **On a desktop:** three columns. Keys U D L R F B turn a face, Shift+key the other way, arrows orbit.
- **What it saves:** nothing.
- **Needs from the internet:** nothing. React, the icons and the styles are packed in the file. No price, payment, login or AI/API call.
- **Notes file:** none.
- **Tour:** no (hint lines under the cube).
