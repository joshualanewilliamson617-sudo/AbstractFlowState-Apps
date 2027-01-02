# 3D Node Matrix: notes

## What it is

- One page that holds Multiplicative Cube Lattice, Orbital Node Matrix and four node games (Chain Pop, Link the Nodes, Number Pop, Build the Shape) and three node systems that are mathematics, not games (Prism Pop-Up, Line Link, Compass Step).
- Lane asked for it on 2027-01-01 and gave it the name "3D Node Matrix".
- Live link: https://joshualanewilliamson617-sudo.github.io/AbstractFlowState-Apps/3D-Node-Matrix.html
- File: `3D-Node-Matrix.html` (about 1.9 MB). It is built, never edited by hand.

## What Lane asked for

- Merge the two apps.
- A load screen where nodes spawn to make the app, with a bubble noise and an echo in that noise.
- A bottom menu with tabs, made so more can be added.
- Test every button and anything that can be clicked, and check that what the screen says matches the real data.
- Then more node-spawning bubble games.

## How it was merged, and why

- Each app runs whole, in its own frame, inside one page, the same way as Math Pro and Bio Lab + 3D Lab Works. Nothing was removed from either app.
- Both apps are packed React and three.js builds. Joining them into one 3D scene would mean writing both again.
- Both apps are still on the home page on their own.
- An app is not loaded until its tab is first opened. A hidden app does not draw. An app keeps its nodes while you are on another tab.

## The load screen

- 41 nodes bubble into place, from the centre out: a 3 by 3 by 3 cube (for Cube Lattice) inside a ring of 14 (for Orbital Matrix).
- Each node plays one bubble. The pitch rises as the nodes spread out. A low bubble closes it.
- The nodes spawn after a tap on START. A browser will not play sound before a tap.
- Skip, or the Esc key, closes it early.
- It can be turned off, and played again, in the Options tab.
- With "reduce motion" set on the device, the nodes appear quickly and the picture does not turn.

## The sound

- A bubble is a short sine tone that slides up in pitch.
- The echo is a delay of 0.27 seconds that feeds back through a soft filter, so each repeat is quieter and duller.
- Bubbles also play on a menu tab, and when a node is added in Cube Lattice or Orbital Matrix (at most 6 bubbles for one press).
- Options: Sound on or off, Volume, Echo, "Bubble when a node is added".

## The bottom menu

- Tabs: Cube Lattice, Orbital Matrix, Chain Pop, Link the Nodes, Number Pop, Build the Shape, Options.
- The four games and the three node systems live in `node-games/`. Each has its own notes file there. Each also opens on its own from the home page.
- A game follows this page's Sound, Volume and Echo settings. It also has its own Sound button.
- It scrolls sideways when there are more tabs than fit.
- To add a tab: add one line to `APPS` in `docs/fleet/history/3d-node-matrix/build/build.py` and run it.

## Wholulood, the open board (added 2027-01-01)

- Lane's idea: the node systems "stacked" inside 3D Node Matrix, in an open framework like the canvas in CP3: "a move able view able scalable mode of a view", for "a platform to come". Claude read it back and Lane said "sounds good".
- Lane named the tab **Wholulood** on 2027-01-01 (spelled as he typed it). Claude's working name was "Open Board", and the code still calls it the board.
- It is a tab in the bottom menu, before Options. It is one open work space:
  - Drag the dotted background to move the view. Pinch or scroll on the background to zoom (12% to 300%).
  - Each app on the board is a frame. Drag its title bar to move it. Drag its corner to resize it. The arrow keys move a frame when its title bar has the focus.
  - Frames can overlap (stack). A tap brings a frame to the front.
  - Each title bar has four buttons: Smaller, Bigger, Open as a full tab, Take off the board.
- The bar at the top: Fit all, one chip for each frame (zooms to that frame), zoom out and in, Move view, Add, Reset board.
  - **Move view: on** puts a cover over the frames, so a drag or a pinch anywhere moves the view. This is for phones, where the frames leave little background. Turn it off to use the apps again.
  - **Add** puts any of the nine apps on the board. Each app can be on the board once.
- It starts with Compass Step, Line Link and Prism Pop-Up, side by side on a wide screen and one above the other on a tall one. All run at the same time.
- **Auto view:** until you move the view yourself, the board fits every frame to the window, and fits again when the window changes size. "Fit all" turns this back on.
- **Direct link:** the page address with `#board` on the end opens straight on the board with no load screen. This is for putting the board inside another page later.
- A board frame is its own copy of the app, made from the same stored source as the tab. It is loaded only when it is on the board. It shares the app's saved settings with the tab.
- Taking a frame off the board does not delete anything. The app is still in its tab.
- Saved with the page's other settings (`node_matrix_v1`, under `board`): which apps are on the board, where, how big, and the view. Damaged saved data is dropped and the board starts fresh.
- The code is all in `build/shell.html`. No app file was edited.
- Tested 2027-01-01 in Edge with no window, at 1300x900 and a true 390x800: fit, drag to move the view, scroll zoom (the point under the cursor stays put), zoom limits, moving and resizing a frame with its limits, size buttons, chips, Move view with a two-finger pinch, Add, Take off, Open as a full tab, Reset, the empty board, the direct link, saved data and 7 kinds of damaged saved data. Compass Step and Line Link both kept running side by side. 0 script errors, no sideways scroll.
- Not tested: real fingers on a real phone, and how smooth three or more frames run on a low-memory phone or laptop. Cube Lattice and Orbital Matrix are heavy; adding both to the board at once may be slow.

## What is saved

- Key `node_matrix_v1` on the device: the open tab, sound on or off, volume, echo, the node bubble switch, and the load screen switch.
- Damaged saved settings go back to the defaults.
- The nodes in the two apps are not saved. Neither app saved them before.

## How to rebuild

- `python docs/fleet/history/3d-node-matrix/build/build.py`
- Run it again after any change to either app, so this page gets the change.

## Tested (2027-01-01, Edge, no window)

- Sizes: 1300 by 900, a true 390 by 800 phone frame, and 844 by 390 (a phone on its side).
- Load screen: START, the count text, closing by itself, Skip, Esc, play again, off at start.
- Every tab, every option, arrow keys on the menu, both apps inside the page (add nodes, tap the 3D view, clear).
- Saved settings: four cases, three of them damaged.
- Sound: one bubble recorded silently through the page's own sound code. Pitch rises (about 200 to 670 Hz for the test note). Echo repeats every 0.27 s, each quieter: 0.23, 0.22, 0.08, 0.03, 0.01. Echo at 0 gives no repeat. Nothing clips.
- The four game tabs: each loads only when opened, starts, and follows the Sound switch in Options. On a phone the menu scrolls sideways and the page does not.
- 0 script errors in every run. No sideways scroll.

## Not tested

- A real phone, real fingers, real speakers. Nobody has heard the sound yet.
- Dragging to turn the 3D view (it cannot be dragged in the no-window test).

## Left for Lane

- Cube Lattice: nodes stay where they are when GRID RESOLUTION changes, so they can sit off the new lattice points (16 of 20 in the test).
- Orbital Matrix: with AUTO: OFF, RADIUS shows the new radius while the older nodes stay on the old one until RECALIBRATE.
- Orbital Matrix: CLEAR ALL does not bring back the six ring links.
- On a phone held sideways the 3D view is short (about 200 px), because each app's own panel and the menu take room.
