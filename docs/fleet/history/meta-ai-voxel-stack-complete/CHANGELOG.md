# Change log: meta-ai/voxel-stack-complete.html

## 2026-12-23 (fleet pass)

- **What was broken:** On a phone the page did not fit. The top bar was one long row, so + LAYER, EXPORT, IMPORT, DISPLAY and CLEAR were off the right edge and could not be reached. The editor panel was a fixed 440 px wide, so the 3D view got almost no room (52 px wide in the test).
  **What I changed:** One `@media (max-width:760px)` block in the style (line 71): the top bar wraps onto more rows, the 3D view sits on top and the editor under it, each with half the height, and the big clock text in DISPLAY is smaller. Nothing changes on a desktop.

- **What was broken:** The help line says "Click cell → selects column/layer/voxel", but clicking a cell never selected anything. Only a click on a cube in the 3D view did.
  **What I changed:** A click on a cell now selects it (line 397), marks the selected cells in the editor (new small `markSelected`, line 365) and shows the selection box. Typing in the cell still works, the box keeps its place.

- **What was broken:** Once anything was selected the other cubes stayed dimmed for good. The ✕ on the selection box only hid the box; it came back on the next key press and the cubes stayed dim.
  **What I changed:** The ✕ now clears the selection (line 539), so the cubes go back to full brightness.

- **What was broken:** Dragging to rotate the 3D view also counted as a click, so letting go over a cube selected it and dimmed the rest.
  **What I changed:** A click is ignored if the pointer moved more than 6 px since it went down (lines 519 to 522).

- **What was broken:** Binary Clock stopped with an error whenever the hour, minute or second was 16 or more (nearly always): it wrote bits 5 and 6 into rows that do not exist. The layers were left empty and LIVE threw an error every second.
  **What I changed:** Bits 1 to 4 still go up column 1; bits 5 and 6 carry on up column 2 (lines 471 to 473).

- **What was broken:** The clock styles need a grid of at least 4 × 4 (the code had the note "make grid big enough" with nothing under it). With a smaller grid Digital put cubes outside the grid and Binary stopped with an error.
  **What I changed:** New small `timeGrid` (line 439): Digital and Binary grow the grid to at least 4 × 4 and start from clean layers of that size.

- **What was broken:** The GRID boxes took any number. A negative number broke + LAYER and CLEAR with an error; a huge one made a huge grid.
  **What I changed:** The number is held to the boxes' own limits, 2 to 10 (lines 550, 551).

- **What was broken:** Every redraw made new cubes and label pictures and never freed the old ones. With LIVE on that is a full new set every second, so graphics memory filled up until the page slowed or lost its 3D view.
  **What I changed:** The old cubes, materials and label pictures are freed before each redraw (line 301).

- **What was broken:** A `"` typed into a cell or a layer name vanished from the box on the next redraw (the text was dropped into the page's HTML as it was).
  **What I changed:** The text is escaped before it goes into the page (small `esc`, line 364; used for cell text, layer name and the selection box).

Left for Lane (not changed):
- TIME and DISPLAY both replace the layers with the clock. Anything built in EDIT is wiped, with no warning and no way back (Digital also cuts the stack to 3 layers, Scroll to 1).
- In DISPLAY the big clock only ticks if LIVE was turned on first; LIVE cannot be reached from inside DISPLAY.
