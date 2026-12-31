# Lattice Cypher Field: change log

## 2026-12-27, first build

Asked for by Lane: merge Lattice Cipher Field Lite and Lattice Cipher Field + Bit Tape, two fields side by side, each in its own lock field, a domino effect that unlocks with the keyword, sideways on a phone, a walk through the two difference calculators and a field turned into a grid, the floating pixels measured, then a laser lock with red lines that turn green, layered rings, a liquid lock, and an endless pump with a path to choose.

What was made:

- New file `Lattice-Cypher-Field.html`. The two source apps are copied whole into it and run in two frames. Nothing was removed from either one. The source files themselves are not changed.
- Stage 1, keyword locks with the domino chain.
- Stage 2, field walk: grid of the chosen field, two difference calculators, measured floating pixels.
- Stage 3, laser ring lock with fluid.
- Stage 4, pump path lock, then the next level.
- Phone: opens sideways on an upright phone. "Whole screen" for one field.

Choices made while building (Lane can change any of them):

- The first keyword you type for a lock becomes its keyword.
- On unlock the field's own sample message is sealed with the keyword, so there is a thread to walk.
- Two connections at once unlock a laser layer. Red lines per side: 3 at level 1, one more each level, 8 at most (more than 8 cannot be made with only one right position).
- A reset link for a forgotten keyword.

Found and fixed while testing:

- Grid squares were 12 px on a phone. Now 26 px, and the grid scrolls inside its own box.
- The walk used to scroll the whole middle column and hide the buttons. Now only the grid box scrolls.
- The pump puzzle was too easy (wrong joints ended at once). Wrong paths now run on before they end.

Left for Lane:

- Try it on a real phone.
- Say whether the walk, laser lock and pump lock are what you pictured.
- Pick the final name.

## 2026-12-27: renamed

- Lane asked for the name "Lattice Cypher Field". The working name was "Lattice Cipher Lock Field".
- Renamed: the app file (now `Lattice-Cypher-Field.html`), the notes file, this history folder, the tab title, the home page button and the inventory row.
- Nothing inside the app changed except the tab title. Saved keywords and level are kept (the saved-data key was left as it was).
- The old link `Lattice-Cipher-Lock-Field.html` no longer opens.

## 2026-12-27: tunnel locks in place of the domino keyword locks; levels can be chosen

Lane said the intro was wrong and described what he wants. He confirmed: it goes in place of the domino keyword locks, a wrong switch just stays red, there are a number of failures to use, and it is pure trial.

- Removed (at Lane's request): the keyword box, the nine dominoes, the saved keyword check, and "Forgot it? Reset this lock".
- Added: a tunnel lock on each lock field. Rings stacked in a tunnel; 3 on/off switches on each side of the front ring; each switch sends a red line across the circle to its partner; the two right lines turn green; two green lines open the ring and the view moves forward; a wrong line stays red and uses one failure; no failures left restarts the tunnel with new lines.
- Added (Lane, same day): levels are selectable, not unlockable. − and + buttons in the top bar choose any level from 1 to 20. "Start again from level 1" and "Next level" use the same chooser.
- The key each field is sealed with is now made from the lines that opened its tunnel (there is no typed keyword any more).
- Stage 1 tab renamed "1 Tunnel locks". Stages 2, 3 and 4 are not changed.
- Still not tried on a real phone.

## 2026-12-28: stage tabs unlocked

- Lane could not open the other game modes from the top bar. Tabs 2, 3 and 4 were greyed out until the stage before was finished.
- Now every tab opens at any time. Nothing else changed.
- If a field is still locked, the field walk shows its grid with a note to open the tunnel lock on tab 1.

## 2026-12-28: laser lock made reachable

Lane said the laser lock has levels that cannot be completed. No level without a solution was found: 1,800 generated rings each had exactly one spot with two connections, and levels 1 to 20 were played to the end in the test. The trouble was landing on that spot: 1 position in 120 (3 degrees each), and the layer only opened after the finger was lifted exactly there.

- A layer now opens when two connections hold for half a second, even with a finger still on the ring.
- Aim help: if the ring is left one step to either side of the right spot, it settles onto it.
- Holding a Turn button sweeps the ring round (a little slower than before) and stops by itself when two lines connect.
- One help line added under the laser lock. Nothing removed.

## 2026-12-28: auto run of both rotors, screen lock, camera follow

Lane asked for: an auto run on both rotors that unlocks each character by sifting through the shell with trial and error until complete, in one continuous run, with a start and a stop button; a lock on the two screens so the scroll does not engage while watching the field; and the camera following the rotor through the field.

- Top bar on tab 1: ▶ Start, ■ Stop, and Lock: on/off. The app title in the bar is hidden on narrow screens to make room.
- bridge.js: an auto run inside each cipher app. It uses the app's own rotor (three shells, 64 settings), tries each setting in turn, and when the shells line up it reads the character with the app's own revealNode. The app code itself is still unchanged.
- Camera: the run puts the app in its own Rotor mode, where selecting a node flies the camera to it, so the camera follows the rotor.
- Watch view: while the run is on, the field fills the frame and the tape is one row under it. Found by screenshot: without this the field was a thin strip on a phone and could not be watched. Stop puts the full app back.
- Screen lock: a clear cover over each field while the run is on (or when Lock is switched on by hand). Touch, drag and wheel do nothing under it.
- Status beside each field name counts the characters, for example "37 of 118 characters".
- Home page line for this app corrected (it still said keyword locks).
- Nothing removed.

## 2026-12-31: camera views; orange thread in the right field

- Lane asked for camera views besides following the rotor: a free view, and a pan in a circle round the lattice. Added a View button (follow, free, circle) in the top bar on tab 1. It works on both fields, during a run or not, and the choice is saved.
- Free view: the screen cover lets touches through so the field can be dragged, and the field canvas is told not to scroll the page.
- Circle view: camera target eases to the centre, distance eases out to show the whole lattice, and the angle turns steadily.
- Lane asked for the lines in the right field to be orange instead of yellow. The message thread there is now #ff7a1a at 0.9 strength (it was #ffc95c at 0.5). Set through the bridge; the app code is unchanged.
- Not done yet: "transition lines to make everything pop". Asked Lane what he means.
- Nothing removed.

## 2026-12-31: thread colour pickers; Bit tape in the left field

- Lane: the orange was just a thought; he wants a colour select for the thread on both fields. Added a colour square beside each field's name. Saved per field. bridge.js `tint` now also works for the flat drawing (it swaps the thread's gold for the chosen colour as the app strokes it, and leaves every other line alone).
- Lane: the small Bit tape button at the bottom right should be in the left field too. The left frame now runs the Bit Tape app in its own flat drawing in place of the Lite file. Compared first: 73 functions in Lite, all 73 are in the Bit Tape app; no ids and no texts are only in Lite. So the left field keeps everything it had and gains the Bit tape deck.
- build.py stores the Bit Tape app once and no longer reads the Lite file. The Lite original stays in original/ as the record.
- Left field label is now "Lattice Cipher Field Lite + Bit tape".
- Nothing removed.

## 2026-12-31: pinch zoom on the locked screens

- Lane: in the lock position he wants access to both windows to pinch zoom, watching a solve of the field up close or off in the distance at a pixel.
- The clear cover over each field now reads two-finger pinches and the wheel and zooms that field's camera. Each window zooms on its own.
- Zoom range widened to 9 to 15000 (it was 9 to 420). bridge.js stretches the 3D fog and far limit to match.
- Follow and circle views remember the chosen distance. Free view with the lock on: one finger turns, two fingers zoom (the cover no longer lets touches fall through to the app).
- Tag in the corner now says "locked · pinch to zoom".
- Nothing removed.

## 2026-12-31: hydroelectric pump lock and red alarm clock

Lane approved the plan. Steps 1 and 2.

- Pump lock (tab 4) redrawn: reservoir, dam, downhill pipes, turbine, tailrace, and a pump that lifts the water back to the reservoir without end. Lots of moving water on the pipes you open; unopened pipes are dry and dark.
- End action: when the water reaches the turbine, the turbine and the pump spin up fast, spray comes off the turbine, a power line lights to the lock and the lock opens.
- Clean-up: fewer marks on the board. Joints are small unless in use. Capped pipes are no longer shown in advance (before, every cap was marked, which gave the answer away); a cap shows once you have hit it.
- More intricate: up to 7 columns (was 6) and 5 rows (was 4) at high levels.
- Clock: red seven-segment countdown with milliseconds, in the side bar by "Clear my path". Starts on the first pipe, stops on the win, drains the path at zero.
- The old pump loop drawing is replaced by the plant. The buttons, the dead-end rule, "Next level" and the level steps all still work.

## 2026-12-31: fields grow to 16 shells

Step 3 of Lane's plan ("grow the field to as large as possible").

- Field ceiling raised from 8 shells (2,057 nodes) to 16 shells (14,993 nodes). build.py changes the one line `const MAX_FREQ = 8;` in the copy of the app it embeds. The original file is untouched.
- Measured before choosing: 8 shells 14 ms a frame, 12 shells 23 ms, 16 shells 33 ms, 20 shells 66 ms (flat drawing, this laptop, headless Edge). 16 is the largest that stays near 30 frames a second.
- New − and + beside each field's name, with a readout of shells shown.
- Zooming out on a locked screen now grows the field, as the app's own wheel zoom does.
- Field walk grid capped at the inner 4,000 nodes so it stays usable.
- Nothing removed.

## 2026-12-31: more laser lock levels

Step 4 of Lane's plan. Lane approved the list.

- Levels 7 to 10: up to 7 layers (was 5).
- Levels 11 to 15: linked rings. Turning a layer turns the next one by half as much.
- Levels 16 to 20: a drifting ring, faster at each level. It stops while held.
- Every change of a ring's place now goes through one function (setRot), so drag, buttons, keys and the settle step all move the linked ring the same way.
- Levels 1 to 6 are unchanged. Nothing removed.

## 2026-12-31: tunnel locks are dots joined in pairs

Step 5 of Lane's plan. Lane's words: "a layering system that unlocks the shell the nodes are scattered on the rings connecting the right pairs unlocks the layer it was red dots and green lines once its the correct choice and i guess a red line in there too".

- Red dots with no numbers, scattered on two or three rings of each layer, new every time.
- Tap two dots to join them. Right pair: green line. Wrong pair: red line that stays, and one failure used.
- Two green lines unlock the layer. Layers ahead show smaller behind.
- 4, 6 or 8 dots by level. Failure budget grows with layers and dots.
- Replaces the 3 switches on each side with fixed lines across the circle. The tunnel, moving forward, failures, restart, and the field opening at the end all still work.

## 2026-12-31: per-game levels, Cipher drop-down, letter sifting

- Levels: one level for each game (tunnel locks, laser lock, pump lock) in place of one for the whole app. "Next level" stays in its game. New "Next level" button on the laser lock. Old saved level is carried over to all three.
- Cipher drop-down on each field: six thread patterns, random phrases, "Lay it again". New bridge functions `cipher` and `cipherNow`; the app's `seededPath` is wrapped so the shaped patterns can lay the thread. Fresh seed on every reseal.
- Field walk: letters sift through the 64 characters at an adjustable rate. On by default.
- Small fixes: the failure count on the tunnel locks no longer has spread-out letters at high levels.
- Nothing removed.

## 2026-12-31: field walk mode menu

- Drop menu beside the Right field button: Walk, Sift, Race, Reverse, Jump, Manual sift, Read out.
- Walk is the first field walk, unchanged, and is the default again.
- The Sift on/off button is replaced by the menu. The rate slider stays, for the sifting modes.
- New line under the grid for the race score and the read-out text.
- Nothing removed.

## 2026-12-31: pump lock beat the clock

- Clock starts with the level, and is already running at the start of the next round.
- Less time at each higher level: 45 seconds at level 1 down to 16.5 at level 20 (was 26 up to 61).
- After time runs out the clock restarts by itself.
- Nothing removed.

## 2026-12-31: Multi sift

- New field walk mode: 5 sifting tools at once, first come first served down the thread.
- Green outline on the squares being worked on; a line per tool under the grid.
- Nothing removed.

## 2026-12-31: four more locks

- New tabs 5 Pin lock, 6 Wire lock, 7 Dial lock, 8 Echo lock, each with its own saved level.
- Home page description updated.
- Nothing removed.
