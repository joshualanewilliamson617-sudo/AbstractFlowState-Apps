# Prism Pop-Up: notes

## What it is

- A node system from Lane's own idea (2027-01-01): "a prism pop up node production".
- It is not a game. Lane (2027-01-01): "they are math matics at its finest a random sequence of observational survlances that can reference any directional path in any direction". Do not call it a game, and do not add scores. On the home page it is under Science & math.
- File: `node-games/prism-pop-up.html`
- Live link: https://joshualanewilliamson617-sudo.github.io/AbstractFlowState-Apps/node-games/prism-pop-up.html
- Also a tab in `3D-Node-Matrix.html`. After a change to this file, run `python docs/fleet/history/3d-node-matrix/build/build.py` so that page gets it.

## What Lane asked for, in his words

- "a prism pop up node production that pops up a prism with an editable 4 locations within the matrix"
- "every one after that is within the already vibrant echoing outline of a equallatteral prism"
- "once the prism is formed if measured the location of the next prism can be slected"
- "it would make three locations then a final then another slection has to occur for the equalatterall prism to form its upside down to the grid when it spawns point up"
- "the next node is a location of a point down center line lining up with cortex of the prism and a read out of all the next 4 points are maped recorded and filed in the system of games"
- Lane said the filing system comes next, after this build.

## How Claude read that (tell Claude if any part is not what you meant)

- "Prism" is the 4-point shape: a triangle and one point. With every side equal it has 6 equal sides.
- The matrix is a 4 by 4 by 4 lattice of dots. Since 2027-01-02 it stands on the grid of Mathematics Roadmap v2, and spots are shown in that grid's numbers as (x across, up, z deep): across and deep from -1.5 to 1.5, up from 0 to 3. Before that they were shown from 0 to 3 each way.
- Steps:
  1. Pick 3 spots. A node pops up at each. They are the triangle.
  2. Pick the final spot. It is the point.
  3. All 4 can be moved: tap a node, then tap a new spot.
  4. A gold centre line runs down from the point through the middle of the triangle. Tap one of the 4 gold rings on it. That is the point-down node.
  5. The prism forms with every side equal, and its outline echoes (rings of the outline spread out and fade).
  6. The point-down node is the point of the next prism. The next prism is upside down and sits inside this one. Its 4 points are mapped in the readout at once.
  7. Press Measure. Each of the 6 sides is lit in turn and its length is shown.
  8. After that, "Next prism" pops the mapped prism up. On every later prism, the rings for the one after it show only once it has been measured.
- Up to 6 prisms, each inside the one before. The view moves in as they get smaller.
- The readout at the bottom lists every prism: which way it points, side, height, its 4 points, and whether it was measured. It can be hidden.
- The build is kept on the device (`prism_pop_v1`) and comes back the next time the page opens. "New" clears it.

## The rules behind the shapes

- The formed prism keeps the middle of the 3 picked triangle spots, takes the average of their 3 distances as its side, and sits flat to the grid. The final spot says which way it points: up if it is above the triangle, down if below.
- So the formed prism is the equal-sided one closest to the 4 picks. Its corners are mostly not on lattice dots. The readout shows where they really are.
- Height of a prism = side times 0.8165 (the square root of 2/3).
- The next prism is the biggest upside-down one that fits with its point on the chosen ring: its 3 other corners touch the 3 sloping faces. With the ring at the triangle it is one third the size. Higher rings make it smaller.
- If the 3 triangle spots are in a line there is no triangle, and the game says so.

## Shared with the other node games

- One file, no outside parts. Touch and mouse. Drag turns the matrix. Zoom and slide: see the 2027-01-02 section.
- Sound: the same bubble with an echo as 3D Node Matrix, and it follows that page's Sound, Volume and Echo settings.
- "Most" (the most prisms in one build) is saved under `node_games_v1`.
- Test hook: `window.__G`.

## Grid, zoom and sharper look (2027-01-02)

Lane's words: "look at prism pop up the nodes need to be smaller and the lines sharper also a pinch zoom well the whole thing as the same scale and all of mathematics roadmap v2 so prism pop up with a layout grid and zoom system of mathmettics"

How Claude read that (tell Claude if any part is not what you meant):

- **Layout grid.** The floor is now the grid of Mathematics Roadmap v2: from -5 to 5 both ways, a line every half, the two centre lines in cyan, whole-number lines brighter than half lines, numbers along both centre lines, and the three short axis lines at the centre. The paper is the Roadmap's plain dark (#0f1015). The far grid fades the way the Roadmap picture's fog does (from 8 to 20 away).
- **Same scale.** One step between matrix dots is one grid unit. The dots sit on the grid's half lines (-1.5, -0.5, 0.5, 1.5) and the bottom layer stands on the grid. The camera is the Roadmap picture's camera: 7.26 from what it looks at, 45 degrees round, 28.8 degrees up, 45 degree lens.
- **Zoom system.** The same moves as the Roadmap 3D picture (three.js OrbitControls): one finger or the mouse turns it, two fingers pinch to zoom and slide, the mouse wheel zooms 5 percent a notch, right-drag or Shift-drag slides, and turning comes to a soft stop (damping 0.08). Added so nobody is stuck: +, - and Fit buttons at the right, and the keys +, - and 0. Zoom runs from 0.2 to 40 times on top of the app's own move-in on each new prism. A new prism, Next prism and New put the zoom and slide back.
- **Smaller nodes.** Lattice dots are about 1 to 2 screen dots, picked nodes 2.5 to 4.5, prism corners 1.75 to 3.5. Tap areas are the same size as before.
- **Sharper lines.** No glow. Outlines are 1 to 1.75 wide (they were 1.5 to 3), the echo rings 1 wide. The canvas now uses up to 3 screen dots per point on a phone (it used 2 at most). Lines that pass behind the camera are cut cleanly.
- Nothing was removed: picks, moving a node, centre line rings, forming, echo, Measure, Next prism, 6 deep, readout, saved builds. Old saved builds open as before.
- The page before this change: `docs/fleet/history/node-games-prism-pop-up/before-2027-01-02.html`.

Tested 2027-01-02 (Edge, no window, at 1300 by 900, a true 390 by 800 phone frame, and sideways):

- Camera numbers match the Roadmap picture. The matrix fits the view. Grid centre line is cyan and the paper is #0f1015, read from the drawn picture.
- Wheel: one notch is exactly 1/0.95. Pinch: fingers twice as far apart gives exactly 2 times, back gives 1, the view slides with the fingers, and a pinch never picks a spot. Limits hold at 0.2 and 40. Every line stays a real number at both ends.
- +, -, Fit and the three keys. All three buttons are 44 by 44, on screen, clear of the top bar and the readout.
- Turning follows the finger and comes to rest. Shift-drag and right-drag slide the view by exactly the dragged distance.
- A full build by taps to prism 6, with a wheel zoom on the way. Measured node size on screen: 3.7 (desktop), 2.5 (phone). Readout shows grid numbers.
- A build saved by the old version came back the same. All 64 dots can be tapped (60 straight, 4 sit right behind a nearer dot).
- 0 script errors. No sideways scroll.
- Not tested: real fingers on a real phone (pinch was tested with made-up touch points), and a laptop touch pad.

## Tested (2027-01-01, Edge, no window, at 1300 by 900 and a true 390 by 800 phone frame)

- The shapes, apart from the screen: about 3,000 random sets of 4 picks, each followed 6 prisms deep. Every prism had 6 equal sides and the right height. Every next prism was flipped, had its point on the chosen ring, was inside the one before, and touched its 3 faces. 0 faults.
- A full build by taps, from the first pick to prism 6, on both sizes. Each popped-up prism was the same as the one mapped in the readout.
- All 64 dots can be picked. Moving a node works. Three spots in a line are refused with a message.
- Measure and Next prism are off until they make sense, and a press while off does nothing.
- The readout text matched the real numbers. Hide and Show work.
- A saved build came back as recorded. 13 kinds of damaged saved data were refused and the page opened clean.
- 0 script errors. No sideways scroll. Every button is at least 44 px tall.

## Not tested

- A real phone, real fingers, real speakers.
- Whether this is the picture Lane has in mind. It was built from his words and two answers.

## Next (Lane's plan)

- A filing system for what the games record. Not built yet.

## Tap to place a node, and the full location readout (2027-01-02)

Lane's words: "next impliment prism pop up to give the full mearuse ment readouts for the prisms location and remove the nodal location system it will be at touch a node is located the node here". Asked where a tapped node lands, he said: "in reference to a tap make it 7 metric units out".

- **The matrix of 64 dots is gone.** Lines above that describe the 4 by 4 by 4 lattice tell how it was before this change.
- **A tap places a node.** It lands on the line of sight through the tap, 7 grid units out from the eye (the camera). This is Claude's reading of "7 metric units out"; it is one number in the source (`OUT`).
- Turn, zoom or slide the view between taps to reach any place.
- Moving a node is the same: tap the node, then tap a new place.
- **Full location readout** for each prism and for the next prism, mapped: centre of its 4 points, how far that is from the grid centre, the centre of its triangle, its turn in degrees, its lowest and highest points, its 4 points, and after Measure all 6 sides.
- Builds saved with the matrix still open: each dot number is turned into the place it stood for. New builds save the places themselves, under the same name `prism_pop_v1`.
- Nothing else was removed: the grid, zoom, echo, Measure, Next prism and the centre line rings are as before.
- Tested 2027-01-02 in a windowless browser at 1276x808 and in a true 390x800 phone frame: a tap lands exactly 7 out and shows under the tap; 3 taps and a point make a prism with 6 equal sides; a drag does not place a node; Measure, Next prism, saving, an old matrix save and damaged saved data all checked; 0 script errors; no sideways scroll. Moving a node was checked at desktop size. Not tried with real fingers.
