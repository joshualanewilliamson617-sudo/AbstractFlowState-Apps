# Change log: meta-ai/prime-matrix-3d-explorer.html

## 2026-12-23 (fleet pass)

All changes are in the app's own code on line 19.

- **What was broken:** "click to focus" on a cube in the 3D view. The view grabs the pointer for dragging, and the browser then sends the click to the view, not to the small cube, so the cube's own click code is not reached. (This is the browser's rule for a grabbed pointer; it could not be shown with a real mouse in the no-window browser.) A drag that ended on a cube could also count as a click.
  **What I changed:** when the pointer is lifted after moving less than 6 px, the page looks up which cube is under it and focuses that one. A drag never focuses. Works the same for mouse and touch.
- **What was broken:** no zoom by touch. Zoom was wheel only, and the 3D view blocks the browser's own pinch.
  **What I changed:** two fingers on the 3D view now pinch to zoom (same limits as the wheel, 0.45× to 2.4×). One finger still orbits.
- **What was broken:** the wheel zoomed the cube and scrolled the page at the same time (the page's "do not scroll" call was ignored, because the wheel was listened to in a way that cannot stop scrolling).
  **What I changed:** the wheel is now listened to directly on the 3D view, so the page stays still while zooming.
- **What was broken:** if a touch was cancelled by the phone (a system gesture, a call), the view stayed in "dragging": auto orbit never came back.
  **What I changed:** a cancelled touch now ends the drag.
- **What was broken:** the numbers "ROT X … • Y …", "FOCUS" and "SCALE" stood still while the cube turned; they only changed when something else on the page changed.
  **What I changed:** the frame loop now writes these four lines itself, so they follow the cube.
- **What was broken:** when zoomed in or out, a focused prime was not brought to the middle (the zoom was applied before the move, so the move was the wrong size).
  **What I changed:** swapped the order of zoom and move in the cube's transform. A focused prime is now centred at any zoom.
- **What was broken:** the "EXPAND TO n³" button. For a prime that no cube size can hold (index 1000 and up) it flew the camera to an empty place outside the cube. For a prime that does fit, the cube grew but the INSPECTOR went blank and the layer matrix stayed on layer 0.
  **What I changed:** if the prime fits the new cube, it is selected, its layer is shown and the INSPECTOR shows it as "PRIME • IN CUBE"; if it does not fit, the camera stays on the centre.
- **What was broken:** 0, 1 and negative numbers were labelled "COMPOSITE". They are not prime, but they are not composite either.
  **What I changed:** the label reads "NOT PRIME" for numbers below 2.

Checked with python: every prime in all four cubes (64, 216, 512, 1000), TOTAL, LARGEST (311, 1321, 3671, 7919) and DENSITY (20.58, 16.35, 13.95, 12.63 %) are right, and so are the prime indexes, coordinates, factors and "needs size" for the numbers tried.

## 2026-12-31: rebuilt as plain code, with Lane's changes

- The whole app was written again as plain code in the same file. The copy from before is `before-rebuild-2026-12-31.html` in this folder.
- Every feature from before is kept (list in the notes file).
- New: cube sizes 1 to 14 on a side; several number patterns with colours and flashing; a drop menu on each number; a Lock so the page does not scroll, with two-finger zoom and move; layer matrix under the cube; faint tiles when not picked; neon colours; box-in-box tiles with boxed corners, spaced wider; nodes that link round the cube; a fuller Inspector and Analytics.
- It now saves its settings on the device. Before, it saved nothing.
- Notes file added: `meta-ai/prime-matrix-3d-explorer-notes.md`.

## 2026-12-31: boxes, a pattern on top, node lines

- Tiles are 3D boxes inside boxes, with a switch back to flat.
- "Play on top": 8 shapes and 8 rhythms over the grid; number patterns can use the rhythms too.
- Node lines can be straight or wrapped, have a colour picker, start white with a dark blue glow, and fade out and in near the nodes.
- Nothing removed.

## 2026-12-31: endless box

- Tiles: the box now holds an endless run of smaller boxes going in to the centre from every side, moving slowly inward.
- The "Boxes" button steps through endless, box in box, and off. Nothing was removed.

## 2026-12-31: the door and the room

- Added a door on every number, to a room of endless boxes in all directions. The boxes carry the number's multiples.
- Added the "Door" button on the cube and "Open the door to its room" in the number's menu. Nothing was removed.

## 2026-12-31: layer matrix as a stack

- The layer matrix now shows every layer as stacked rounded tiles, a little off set, with the layer you are on in front. Nothing was removed.

## 2026-12-31: more patterns

- Added 8 kinds of number pattern, 12 "Play on top" shapes and 6 rhythms.
- Added a kind-of-pattern chooser beside "Add pattern" under "Enter any numbers", listing every kind. Nothing was removed.

## 2026-12-31: only patterns, moving background, more patterns

- Layer matrix: added the "Only patterns" on/off button.
- Added a moving 3D background that slides with the page.
- Added 6 kinds of number pattern and 6 "Play on top" shapes. Nothing was removed.

## 2026-12-31: number grids

- Added the "Number grids" section: an endless grid from the top right corner, ten kinds of grid, a size menu (endless, 72 by 72, 144 by 144), an axis slider, edge number readers, patterns, the green Z button, analytics, and the rhythm of each line. Nothing was removed.

## 2026-12-31: smoother Z sweep

- Number grid: the Z sweep glides (no rounding, eased), cell facts are kept between frames, and the read-outs refresh four times a second while it runs.
- Added the "Z speed" menu. Nothing was removed.

## 2026-12-31: number grid, second round

- Grid window twice as tall. Z sweeps ten times as far, with a sampled far view.
- Added 13 layouts, a grid pattern menu (15 kinds), "Your own axes" with its own Z section, and the "Cube patterns: used / left out" button. Nothing was removed.

## 2026-12-31: numbering menu, several grid patterns

- Added the "Numbering" menu: the same cube can hold 11 different lists of numbers. The primes are still the start.
- Added 14 "is one of" kinds of number pattern, for the cube and the grid.
- Number grid: up to 8 grid patterns at once, with "Add to grid". Nothing was removed.

## 2026-12-31: number grid filled everywhere

- Every grid layout now fills the whole endless grid. Very large numbers are shown as rough sizes. Nothing was removed.

## 2026-12-31: sound

- Number grid: added the Sound panel in "Rhythm of each line". It plays the grid's lines as notes from whole-number-ratio scales. Nothing was removed.

## 2026-12-31: sound, lines

- Sound panel: added "Cells that play" and a message saying how many lines have lit cells. Nothing was removed.
