# Change log: node-games/prism-pop-up.html

## 2027-01-01 (first build)

- New game from Lane's own idea. See `node-games/prism-pop-up-notes.md` for his words, how they were read, the rules and the tests.
- This is the first version, so git holds the original.

## 2027-01-01 (not a game)

- Lane said this is mathematics, not a game. The Help panel title is now "HOW IT WORKS" and its button says "Carry on". On the home page it moved from Games to Science & math.
- Nothing else changed. The version before this is in git (commit 00d88bd).

## 2027-01-02 (Roadmap grid, zoom, smaller nodes, sharper lines)

- Lane asked for smaller nodes, sharper lines, a pinch zoom, and the layout grid, scale and zoom system of Mathematics Roadmap v2. His words and how they were read are in the notes file.
- The floor is now the Roadmap grid (-5 to 5, a line every half). The matrix stands on it at the same scale, and the readout uses grid numbers.
- Zoom: pinch, mouse wheel, + - Fit buttons, + - 0 keys. Slide: two fingers, right-drag or Shift-drag. Turning has the Roadmap's soft stop.
- Nodes are smaller and have no glow. Lines are thinner and crisp. The canvas uses up to 3 screen dots per point.
- Nothing was removed. Old saved builds still open.
- The page before this change is `before-2027-01-02.html` in this folder.
- 3D Node Matrix was rebuilt so its Prism Pop-Up tab has the same change.

## 2027-01-02: tap to place a node, full location readout
- Lane asked to remove the nodal location system (the matrix of 64 dots), to place a node where he touches, 7 units out, and to give the full measurement readouts for the prism's location.
- A tap now places a node on the line of sight through the tap, 7 grid units from the eye. The readout gives each prism's centre, distance from the grid centre, turn, lowest and highest points, 4 points and sides.
- Builds saved with the matrix still open.
- The page before this change is `before-2027-01-02-tap-nodes.html`.
