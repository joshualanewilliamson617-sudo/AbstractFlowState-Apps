# Compass Step: notes

## What it is

- A node system from Lane's own idea (2027-01-01). Lane named it **Compass Step** on 2027-01-01. Claude's working name was "Compass Walker", which is why the file is called `compass-walker.html`. The file name stays so the link keeps working.
- It is not a game. It is mathematics to observe. Nothing is scored. Do not call it a game.
- File: `node-games/compass-walker.html` (the folder name is old; it is not a game)
- Live link: https://joshualanewilliamson617-sudo.github.io/AbstractFlowState-Apps/node-games/compass-walker.html
- Home page: Science & math, and Merge projects at the bottom ("Now inside 3D Node Matrix"). Also a tab in `3D-Node-Matrix.html`. After a change to this file, run `python docs/fleet/history/3d-node-matrix/build/build.py` so that page gets it.

## What Lane asked for, in his words

- "another line idea so same two line cross sections random size this time and a 3rd axis that the end of the infinant line can stand on a grid at an angle slected at random it would stlit across the grid in a walking motoion that would make the lingth of the lines before they meet the cross section different lingths and the camera would follow on the x axis slightly lower that the center cross section"
- How many pairs: "one pair and it spins like a compass as it moves picking a forward motion not always the quickest path but it chooses its path of a random compass forward moving spinning sistem"
- About the crossing point: "these point are reference to the line also calculate a random line that just hits infinity within the application that scales every time the other two lines get generated it fires for no reason slection a reference of the compas and where its pointed"

## How Claude read that (tell Claude if any part is not what you meant)

- One pair of crossed lines, in 3D, on a flat floor grid. The bottom end of each line is a foot (a node) on the floor. Above the crossing each line goes on without end.
- It walks the way a drawing compass walks: it stands on one foot (gold ring), spins, and swings the other foot round to a new spot. Then it stands on that foot and does it again. The spin draws a gold arc on the floor.
- It always moves forward (along the x axis). Each step it picks a random direction, up to 60 degrees left or right of straight ahead. The spin goes clockwise or the other way at random, so about half the time it takes the long way round.
- Each step makes the pair again, changing smoothly through the swing:
  - a random size: feet 1.3 to 3.0 units apart;
  - a random crossing angle: 38 to 89.9 degrees (the same sharp-angle rule as Line Link);
  - a random lean: up to 24 degrees to either side;
  - the crossing pushed to one side, so the two legs (foot to crossing) are different lengths.
- The feet and the crossing are reference points on the lines. Nothing is hinged.
- The third line (violet): when a foot lands, a line fires from the crossing and runs to infinity. It goes the way the compass is pointed, tipped 5 to 50 degrees up. Its scale (0.6 to 2.6) is new every time: scale sets its thickness and how fast it runs. The newest 8 are drawn.
- The camera follows along the x axis (the bright line on the floor). It sits 0.5 units lower than the crossing and looks level. Drag to look round; "Centre view" puts it back.
- It leans a little toward the x axis when it wanders far to one side, so it stays in view.

## Controls

- Pause / Run. Hide / Show (a bigger view; Pause stays). Zoom (40% to 250%). Centre view. Speed 1 to 10.
- The dial at the top right shows which way the swinging foot points. Up on the dial is straight ahead.
- Readout: the last 30 steps, newest first: crossing angle, both leg lengths, how far apart the feet are, the lean, where the crossing is and how high, where the compass pointed, how far it spun, and the third line's tilt and scale.
- Saved on the device (`compass_walker_v1`): speed and Hide. The readout is not saved. "Longest walk" is saved under `node_games_v1`.
- Sound: the same bubble with an echo as 3D Node Matrix. Test hook: `window.__G`.

## Tested (2027-01-01, Edge, no window, at 1300 by 900 and a true 390 by 800 phone frame)

- 6,000 stances checked by separate maths: the angle at the crossing is exactly the one shown, both leg lengths are right, and the crossing is above the floor. 0 faults.
- A walk of about 700 steps: every recorded step checked. Feet on the floor, angle 38 to under 90, legs different, every step forward, direction within 60 degrees, the standing foot is the one that just landed, the spin ends at the picked direction, and the third line starts at the crossing and goes the way the compass pointed. 0 faults.
- Mid-swing: the angle stays in range and the standing foot does not move.
- The camera is level with a point 0.5 lower than the crossing and follows it along x.
- Pause, speed, zoom, drag, Centre view, Hide and Show work. Saved settings come back; damaged saved data falls back to safe values.
- 0 script errors. No sideways scroll. Every button and slider is at least 44 px tall.
- Claude looked at real pictures of the view (saved from the canvas).
- Found and fixed while testing, both found from the pictures, not the number tests:
  1. One of the two lines was not drawn when it pointed toward the camera.
  2. The crossing jumped sideways each time a foot landed. It now stays put when the feet swap (checked: the jump is 0).

## Not tested

- A real phone, real fingers, real speakers.
- Whether this is the picture Lane has in mind. It was built from his words and two answers.
