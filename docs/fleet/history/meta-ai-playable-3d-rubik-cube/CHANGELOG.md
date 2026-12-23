# Change log: meta-ai/playable-3d-rubik-cube.html

## 2026-12-23 (fleet pass)

The app's own code is at the end of line 1350 (it was line 1347 before 3 style lines were added). The styles are at lines 1208 to 1230. All 18 face buttons were already turning the right face the right way; that was not changed.

- **What was broken:** while a side layer turned (R, L, F, B and the middle slices M and S, by button or by drag), each small cube in the layer spun the opposite way to the layer, so the layer looked like it came apart and then snapped. U, D and E were fine.
  **What I changed:** the small cubes now spin the same way the layer moves (the spin angle for the left-right and front-back axes was the wrong sign).
- **What was broken:** the cube was drawn up and to the left of the middle of its box (about 65 px each way) and swung around an off-centre point when orbited. Its shadow stayed in the middle.
  **What I changed:** the small cubes are placed 65 px right and down inside the cube frame, so the cube sits in the middle and turns around its own centre.
- **What was broken:** some stickers could not be grabbed. The cube's see-through frame and the flat dark squares inside each small cube sat in front of them and took the press. After an orbit, up to 10 stickers were blocked.
  **What I changed:** the frame and the dark squares no longer take presses; only stickers do (3 style lines). A press that lands on a sticker facing away from you (through a gap) orbits the cube, like the background.
- **What was broken:** dragging a sticker on the top face often turned the wrong slice. The code that works out where each cube direction points on the screen had one sign wrong (near things were treated as higher on screen, not lower), and it picked the drag direction by a rough test that fails on a face seen at a slant.
  **What I changed:** the sign is fixed, the drag direction is worked out exactly from the two on-screen directions of the face, and the turn follows the finger along the face (not the depth part of the motion), so edge stickers follow the finger too.
- **What was broken:** a turn made by dragging an outer layer had no name. The move history showed a blank row and the message said "Locked in ."
  **What I changed:** dragged turns get their real name (R, R’, U, F’ and so on).
- **What was broken:** Redo worked once. Any redo wiped the rest of the redo list.
  **What I changed:** Redo puts the move back and keeps the rest of the list.
- **What was broken:** New Scramble and Apply Pattern counted their own automatic turns as the player's: the moves counter started at 14 (or 8, 22, 32), the clock was already running, the scramble sat in the move history, and the SOLVED! card showed that inflated time and count. But Reset ("back to the start of this mode") went to 0 moves and 0:00.
  **What I changed:** automatic turns (scramble, pattern, Undo Scramble, Solve to Solved) are no longer written to the move history and do not start the clock. The scramble is still listed under SCRAMBLE NOTATION. The clock starts on the player's first turn.
- **What was broken:** "Undo Scramble" and "Solve to Solved" only played the scramble or pattern backwards from wherever the cube was. After any turn by the player they left a mixed-up cube, and "Solve to Solved" on a solved cube scrambled it.
  **What I changed:** both first undo the player's own turns, then the scramble or pattern, so the cube ends solved. If the cube does not match (no pattern applied, a different pattern picked, colours edited), they do nothing and say why.
- **What was broken:** "Press twice = double" from the keyboard: a quick second press was thrown away while the first turn was still moving. Ctrl+F, Ctrl+R, Ctrl+L, Ctrl+D (browser shortcuts) also turned a face.
  **What I changed:** a key pressed during a turn waits its turn (at most 2 waiting). Keys with Ctrl, Alt or the Windows/Command key are left to the browser.
- **What was broken:** with a mouse, a slice dragged off the edge of the cube box and let go there stayed half turned until the next click.
  **What I changed:** the sticker keeps hold of the pointer until release.
- **What was broken:** "Restore Standard Colors" left the clock running and the old scramble listed.
  **What I changed:** it also sets the clock to 0:00, stops it, and clears the scramble list.
