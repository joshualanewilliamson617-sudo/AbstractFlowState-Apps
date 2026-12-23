# Change log: meta-ai/voxel-stack-lab.html

All changes are in the app's own code at the end of the packed script (lines 3857 to 3859). The packed libraries were not touched.

## 2026-12-23 (fleet pass)

- **What was broken:** After DISPLAY VIEW was opened and closed, clicking a cube in the 3D view no longer selected it (until some cell was edited). The click was still wired to the old 3D picture, which had been thrown away.
  **What I changed:** The click wiring is redone whenever the 3D view is rebuilt (its list of things to watch went from `[q0]` to `[q0,H,Z]`).

- **What was broken:** Dragging to rotate the 3D view also counted as a click, so letting go over a cube changed the selection.
  **What I changed:** A click is ignored if the pointer moved more than 6 px since it went down (same place).

- **What was broken:** With AUTO ticked, switching between EDIT MODE and TIME MODE stopped the turning while the box stayed ticked.
  **What I changed:** The auto-rotate setting is put back after a mode switch (`[V,H,X]` to `[V,H,X,Z]`).

- **What was broken:** The highlight of the selected cubes, the OPAC slider and ISOLATE were lost every time the cubes were redrawn: after any typing in EDIT MODE, and every second in TIME MODE with LIVE on. They only came back when the mouse moved over another cell.
  **What I changed:** The highlight step now also runs after every redraw (`q0,z,Q` added to its list).

- **What was broken:** DISPLAY VIEW opened from EDIT MODE showed a big clock that stood still at the time the page was opened.
  **What I changed:** The one-second tick also runs while DISPLAY VIEW is open (LIVE still has to be on, as before).

- **What was broken:** Emptying a cell's text left a blank cube behind. One cube could not be removed; only CLEAR for the whole layer did it.
  **What I changed:** An emptied text box sets the cell back to empty, so its cube goes (the same as in voxel-stack-complete.html).

Left for Lane (not changed):
- The tab title is "React Artifact".
- LIVE ON after SET/APPLY: the button says LIVE ON but the clock stays on the set time until RESUME LIVE is pressed.
- A click on the thin edge of an empty cell makes a blank cube (on purpose in the code, hard to find).
