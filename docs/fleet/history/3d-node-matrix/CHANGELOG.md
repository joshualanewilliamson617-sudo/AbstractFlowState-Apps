# Change log: 3D-Node-Matrix.html

## 2027-01-01 (first build)

- New page, asked for by Lane. It holds Multiplicative Cube Lattice and Orbital Node Matrix, each whole, in its own frame.
- Added: a load screen where 41 nodes bubble into place, a bubble sound with an echo, a bottom menu of tabs, and an Options tab (sound, volume, echo, node bubble, load screen).
- Nothing was removed from either app.
- Tested at 1300 by 900, 390 by 800 and 844 by 390: 0 script errors. See `3D-Node-Matrix-notes.md`.

## 2027-01-01 (four game tabs)

- Added four tabs: Chain Pop, Link the Nodes, Number Pop, Build the Shape. Lane picked all four kinds.
- The games are their own files in `node-games/`. Nothing else in the page changed.
- Tested at 1300 by 900 and 390 by 800: each tab loads when opened and starts; 0 script errors.

## 2027-01-01 (Prism Pop-Up tab)

- New tab: Prism Pop-Up (`node-games/prism-pop-up.html`), Lane's idea. One line added to APPS in build.py, then rebuilt. Nothing else in the page changed.

## 2027-01-01 (Acute Line Nodes tab)

- New tab: Acute Line Nodes (`node-games/acute-line-nodes.html`), Lane's idea. One line added to APPS in build.py, then rebuilt.
- The Prism Pop-Up tab was rebuilt too: its Help panel now says "HOW IT WORKS" (Lane: it is mathematics, not a game).

## 2027-01-01 (Line Link)

- Lane named the Acute Line Nodes tab: it is now **Line Link**. The file name did not change. Rebuilt.

## 2027-01-01 (Compass Walker tab)

- New tab: Compass Walker (`node-games/compass-walker.html`), Lane's idea. One line added to APPS in build.py, then rebuilt.
- The Line Link tab was rebuilt too: its crossing angle now tops out at 89.9 degrees, so the label can never round up to "90.0".

## 2027-01-01 (Compass Step)

- Lane named the Compass Walker tab: it is now **Compass Step**. The file name did not change. Rebuilt.

## 2027-01-01 (Open Board)

- **New tab: Open Board.** Lane asked for the node systems "stacked" inside 3D Node Matrix in an open framework like the CP3 canvas: movable, viewable, scalable.
- What it is: one work space. Each app is a frame you can move, resize, overlap and zoom. Drag the background to move the view, pinch or scroll to zoom.
- It starts with Compass Step, Line Link and Prism Pop-Up, all running at once. Add puts any other app on it.
- Auto view: the board fits itself to the window until you move the view. A link ending in `#board` opens straight on the board.
- Changed: `build/shell.html` only, then rebuilt. No app file was edited. Nothing was removed: every tab is still there.
- "Open Board" is a working name.

## 2027-01-01 (Wholulood)

- Lane named the Open Board tab: it is now **Wholulood**. Name only. Rebuilt.

## 2027-01-02 (Prism Pop-Up update)

- Rebuilt to take in the new Prism Pop-Up: Roadmap grid, pinch and wheel zoom, smaller nodes, sharper lines. See `node-games/prism-pop-up-notes.md`. No other tab changed.

## 2027-01-02: Prism Pop-Up tab, tap to place
- Rebuilt so the Prism Pop-Up tab has the tap-to-place nodes (7 units out) and the full location readout. No other tab changed.
