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
- The matrix is a 4 by 4 by 4 lattice of dots. Spots are shown as (across, up, deep), each from 0 to 3.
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

- One file, no outside parts. Touch and mouse. Drag turns the matrix.
- Sound: the same bubble with an echo as 3D Node Matrix, and it follows that page's Sound, Volume and Echo settings.
- "Most" (the most prisms in one build) is saved under `node_games_v1`.
- Test hook: `window.__G`.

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
