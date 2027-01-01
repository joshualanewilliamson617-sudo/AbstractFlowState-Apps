# Line Link: notes

## What it is

- A node system from Lane's own idea (2027-01-01). Lane named it **Line Link** on 2027-01-01. Claude's working name was "Acute Line Nodes", which is why the file is called `acute-line-nodes.html`. The file name stays so the link keeps working.
- It is not a game. Lane: "they are math matics at its finest a random sequence of observational survlances that can reference any directional path in any direction". Nothing is scored. Do not call it a game.
- File: `node-games/acute-line-nodes.html` (the folder name is old; it is not a game)
- Live link: https://joshualanewilliamson617-sudo.github.io/AbstractFlowState-Apps/node-games/acute-line-nodes.html
- Home page: Science & math. Also a tab in `3D-Node-Matrix.html`. After a change to this file, run `python docs/fleet/history/3d-node-matrix/build/build.py` so that page gets it.

## What Lane asked for, in his words

- "a node system that that produces infinat lines always in an acute so two lines producing a cross section with a random acute angle no smaller than 38 degrees continuing forward not ending"
- "then also during that occurance another node is locating the location of the point of the two lines meeting witch in turn slectes an angle in the y axis within a 38 degree reference to left and right"
- Asked who does the locating, Lane chose: it runs by itself, with a switch that lets him take over.

## How Claude read that (tell Claude if any part is not what you meant)

1. Two emitter nodes pop up. Each sends out a line that never ends.
2. The two lines cross at a random sharp angle: from 38 degrees up to just under 90.
3. The white locator node finds the point where the two lines meet. While it hunts, it sights along both lines.
4. At that point a gold fan opens: 38 degrees to the left and 38 degrees to the right of the reference line. One direction inside the fan is picked at random.
5. The next crossing is further on in that direction (2.4 to 3.6 units away), with two new emitter nodes and a new random angle. It goes on without end.
- "The y axis" is the reference line. It starts straight up. The Reference slider turns it to any direction, 0 to 359 degrees, so the path can head any way.
- The two new lines lean the same amount to each side of the picked direction.
- Each line starts at its emitter node and runs forward for ever. The newest 60 pairs are drawn; older ones fade out.

## Controls

- Pause / Run. Hide / Show (hides the controls and the readout for a bigger view; Pause stays).
- You locate: on / off. When on, you are the locator node: tap where the two lines cross, then tap inside the fan to pick the next direction, or press Random angle. A tap outside the fan is held to 38 degrees.
- Zoom out and in (40% to 250%). Reference slider and "Straight up". Speed 1 to 10.
- The dial at the top right shows the reference line and its fan.
- Readout: the last 30 crossings, newest first: the angle, the point as (across, up) from (0, 0), who found it, and the direction picked. With "You locate" it also says how far off your tap was, and whether it came before or after the lines met.
- Saved on the device (`acute_lines_v1`): reference, speed, You locate, and Hide. The readout is not saved: each run starts from (0, 0). "Longest run" is saved under `node_games_v1`.
- Sound: the same bubble with an echo as 3D Node Matrix. Test hook: `window.__G`.

## Tested (2027-01-01, Edge, no window, at 1300 by 900 and a true 390 by 800 phone frame)

- 6,000 steps checked by separate maths: the two lines really cross at the angle shown, the angle is from 38 to under 90, the crossing is where the readout says, both lines reach it going forward, and the direction is within 38 degrees of the reference. 0 faults.
- A run of about 148 crossings by itself: every record checked the same way, and each step starts from the last crossing in the picked direction. 0 faults. The readout text matched the numbers.
- Reference at 90, 180, 225 and 313 degrees: the path headed that way each time.
- Pause stops everything. Speed, zoom, Hide and Show work.
- You locate: it waits for the tap; the "off by" number was right; picks of 20 right and 10 left were kept; picks far outside the fan were held to 38; Random angle stayed within 38; a drag is not a tap.
- Saved settings come back; 7 kinds of damaged saved data fall back to safe values.
- 0 script errors. No sideways scroll. Every button and slider is at least 44 px tall.
- Found and fixed while testing: the readout could cover the bottom of the view once it filled up.

## Not tested

- A real phone, real fingers, real speakers.
- Whether this is the picture Lane has in mind. It was built from his words and one answer.
- On a phone the view is small (about 360 px tall) while the controls are open. Hide gives the full view.
