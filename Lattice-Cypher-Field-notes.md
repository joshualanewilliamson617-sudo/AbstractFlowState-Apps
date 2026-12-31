# Lattice Cypher Field: notes

Read this first. Update it after every session.

## What it is

One page that holds two of Lane's cipher apps side by side, each behind its own tunnel lock, with three more stages after the locks.

- Left lock field: Lattice Cipher Field Lite (whole app, nothing removed).
- Right lock field: Lattice Cipher Field + Bit Tape (whole app, nothing removed).

File: `Lattice-Cypher-Field.html` (about 1.25 MB, one file, no internet needed).
Made on 2026-12-27 from Lane's description. The two source apps are not changed.

## The four stages

1. **Tunnel locks.** Each field is shut by a tunnel of rings, stacked one behind the other. The front ring has 3 switches on each side. Each switch sends a line straight across the circle to its partner. Red is off, green is on. Two of the three lines are right. Turn both on and the ring opens, and you move forward to the next ring. A wrong line stays red and uses one failure. It is pure trial, with no clue. You get one failure fewer than the number of rings. A wrong line with no failures left starts the tunnel again with new lines. When the last ring opens, the field unlocks. (This replaced the domino keyword locks on 2026-12-27, as Lane asked.)
2. **Field walk.** Opens by itself when both locks are open. A walker steps along the thread. You pick the direction (Forward or Back), or step by hand with the arrows, or tap a square. The chosen field (Left or Right) is laid flat as a grid of squares, one square per node. Two difference calculators, one for each field, show Set A, Set B, the difference and the offset for the walker's node. Under the grid, the floating pixels (the "dust") of both fields are measured: how many, the nearest one to the node, how many within 60 units, and how far they sit from the centre.
3. **Laser lock.** Rings inside rings. Each layer has red laser lines on its inner and outer wall. Turn the ring (drag it, or use the Turn buttons, or the left and right arrow keys). When two lines meet end to end they turn green. Two green connections at once unlock the layer and the fluid moves out to the next layer. Only one position of each ring gives two connections.
4. **Pump lock.** The pump moves the fluid round a loop without end. You choose a path from the pump to the lock by tapping joints. A capped joint is a dead end and the fluid goes back to the pump. Reaching the lock opens it and "Next level" appears.

Levels are chosen, not earned. The − and + buttons in the top bar pick any level from 1 to 20, at any time. "Next level" on the pump lock still steps up by one. Level 1 has 3 rings in each tunnel, 3 red lines per side on the laser lock and 2 layers. Higher levels add tunnel rings (up to 7), red lines (up to 8), layers (up to 5) and pump joints (up to 6).

## Phone

- On an upright phone the page opens turned sideways. Turning the phone works too.
- "Whole screen" on a field shows that one field alone, upright, with "Back to both fields".

## How to change it

Never edit `Lattice-Cypher-Field.html` by hand. It is built.

- Shell page (locks, walk, laser lock, pump lock): `docs/fleet/history/lattice-cypher-field/build/shell.html`
- Link into each cipher app: `docs/fleet/history/lattice-cypher-field/build/bridge.js`
- Build: `python docs/fleet/history/lattice-cypher-field/build/build.py`
- Untouched originals: `docs/fleet/history/lattice-cypher-field/original/`

The build copies each original whole, adds the bridge at the end of its script, and stores both inside the shell. Each runs in its own frame.

## What it saves

One entry in the browser, `latticeCipherLockField.v1`: the level only. No keyword is saved any more (an old saved keyword check is deleted the next time the app opens). Sealed messages are not saved, same as the two source apps.

## Honest notes

- The tunnel locks are a game, not real protection. The key each field is sealed with is made from the lines that opened its tunnel, so it changes every time. The real protection is still the AES-256-GCM seal inside each field, used with your own password in the field itself.
- The right field draws in 3D (WebGL). The left field is the Lite 2D build. Two fields at once is heavier than one.
- `window.__LOCKFIELD` is a small hook used by the test script only.

## Checks done (2026-12-27, headless Edge)

- Script parses clean, 0 tag problems.
- Laptop 1366x700, phone sideways 844x390, phone upright 390x800: no page scroll, both fields load with no crash card.
- Tunnel lock (844x390 sideways phone and 390x800 upright phone): 6 switches and 3 lines on the front ring; tap targets 38 to 40 px; a wrong line stays red and costs one failure once; a right line turns green and can be switched off; two green lines move to the next ring; out of failures restarts the tunnel; both fields unlock with key loaded and a 118-node thread; the walk starts by itself. Level chooser: 1 to 20, saved, capped. 0 script errors, no page scroll.
- Walk: auto steps along the thread, both fields select the same node, both calculators fill, pixels measured (900 left, 1,400 right).
- Laser lock: each ring has exactly one position with two connections, none with more. Layers unlock, fluid fills.
- Pump lock: dead end sends the fluid back, right path opens the lock, Next level saves level 2 with 4 red lines.
- Levels 1 to 14 generate with no fault.

Not done: it has not been tried on a real phone, and not in a visible browser window.

## Lane's choices still open

- The name is settled: Lane named it "Lattice Cypher Field" on 2026-12-27 (it was built under the working name "Lattice Cipher Lock Field"). Note the spelling: Cypher with a y. The older app "Lattice Cipher Field" (with an i) is a different app.
- Whether the walk, the laser lock and the pump lock match what Lane pictured. They were built from one spoken description.

- Whether the tunnel lock now matches what Lane pictured, and whether the number of failures (rings minus 1) is right. It is one line in shell.html: `failsFor`.
- 2026-12-28: all four stage tabs can be opened at any time (Lane found tabs 2 to 4 locked and asked for them to be selectable). The field walk shows a plain grid with no thread until that field's tunnel lock is opened.
- 2026-12-28: Lane reported laser lock levels that could not be finished. Every generated ring does have a solution (checked 1,800 rings, and levels 1 to 20 played through in the test), but it was one exact spot in 120 and the finger had to be lifted exactly there. Now: a layer opens while the finger is still on the ring; a ring left one step away settles onto the spot; holding a Turn button sweeps the ring and stops by itself at two connections. If Lane still finds a level he cannot finish, note the level number and what the screen shows.
- 2026-12-28: auto run added (Lane's request). On tab 1 the top bar has ▶ Start, ■ Stop and Lock. Start: in each open field the rotor goes to the first locked character, tries the shells one setting after another (000, 100, 200 ... up to 64 settings) until they line up, unlocks the character, and moves on without stopping until all are done. Both fields run at the same time. The camera follows the rotor from node to node (the source apps' own rotor camera). While it runs, each field switches to a watch view (the field fills the screen, the tape sits in one row under it) and both screens are locked by a clear cover so a touch or scroll cannot move them. Stop halts both and puts the full app back. Lock can also be switched on and off by hand. Start after a finished run hides the characters again and runs from the beginning. Leaving tab 1 stops the run. A full run of 118 characters takes a little over 3 minutes. Speeds are three numbers at the top of the auto run part of bridge.js: TRY_MS, DWELL_MS, FLY_MS. A field must have its tunnel lock opened before its run can start.
- 2026-12-31: camera views (Lane's request). The View button in the top bar on tab 1 steps through three views for both fields: follow (the camera follows the rotor, as before), free (the rotor does not pull the camera; drag on a field to look around, wheel to zoom; the screen cover lets touches through to the field), and circle (the camera pulls back and pans in a slow circle round the whole lattice, about 23 seconds a lap). The choice is saved. The view can be changed while a run is going. Also: the right field's thread lines are orange (#ff7a1a) and brighter, where they were yellow. The colour is one line in shell.html: ORANGE. It only applies to the 3D drawing; if a device falls back to the flat drawing on the right, the lines stay yellow there. Open: Lane also asked for "everything with transition lines to make everything pop"; not built yet, waiting for him to say what he means.
- 2026-12-31: thread colour pickers and Bit tape on the left (Lane's request). Beside each field's name there is a colour square; tap it to pick the thread colour for that field. Left starts yellow, right starts orange. The choice is saved, and it works in both the 3D drawing and the flat drawing. The left field now has the Bit tape button at the bottom right, the same as the right field. How: both frames now run the Bit Tape app (it is stored once, so the file is smaller, about 1.17 MB). The left frame is told there is no 3D, so it uses the app's own flat drawing, which is exactly what Lite is. Checked first: Lite has no function, no screen part and no text that the Bit Tape app lacks, so nothing was lost from the left field. The Lite original is still kept in `docs/fleet/history/lattice-cypher-field/original/` and the separate Lite app on the home page is not changed. Next, per Lane: how to set the grid up.
- 2026-12-31: zoom while locked (Lane's request). With the lock on, each window can still be zoomed on its own: pinch with two fingers on that window, or use the mouse wheel. Fingers apart zooms in, fingers together zooms out. The range runs from right on a node (distance 9) out to the whole field as about one pixel (distance 15000; the app's own wheel stopped at 420). In follow view the camera keeps the distance you chose as the rotor moves on. Circle view keeps its own distance. In free view with the lock on, one finger turns the camera and two fingers zoom. Nothing else under the cover reacts, so nothing scrolls. In the 3D drawing the fog and the far drawing limit are stretched as you zoom out, so the field does not vanish. The limits are two numbers in bridge.js: ZMIN and ZMAX.
- 2026-12-31: pump lock rebuilt as a hydroelectric plant, with a red alarm clock (steps 1 and 2 of Lane's plan). Tab 4 now shows a reservoir with a moving surface behind a dam on the left, pipes running downhill in the middle, and a turbine and the lock on the right. The puzzle is the same idea: tap joints to choose the pipes; the right path reaches the turbine. Water streaks run through every pipe you open, with foam at the front of the water and spray off the turbine. The pump under the reservoir turns all the time, faster as the path grows, and about ten times faster once the turbine runs. Cleaner look: joints are small until the water is there or you can tap them, and a capped pipe is hidden until you find it (then it keeps its red X). More intricate at high levels: up to 7 joints across and 5 rows. The clock in the side bar counts down MM:SS.mmm in red seven-segment digits. It starts on your first pipe and stops when the lock opens. Time allowed is 12 seconds plus 7 per joint (26 seconds at level 1, 61 at the top). At zero the path drains and the clock resets for your next try; caps you already found stay marked. The clock only runs while tab 4 is showing. No sound.
- 2026-12-31: the cipher fields can grow to 16 shells (step 3 of Lane's plan). The app's own limit was 8 shells, which is 2,057 nodes. The copy inside this page is now built with a limit of 16 shells, which is 14,993 nodes. Why 16: measured on Lane's laptop, the flat drawing (left field) takes about 33 ms a frame at 16 shells, which is about 30 frames a second; at 20 shells it takes 66 ms, about 15 a second, which is too slow. Each field has a − and + beside its name that shows fewer or more shells, with a readout like 5/16. A field never shrinks below the shells its thread uses. Zooming out on a locked screen also grows the field by itself, the same as the app's own mouse wheel does, until you use − or + (after that the size stays where you put it). The field walk grid lays out at most the inner 4,000 nodes, and says so; the thread is always inside them. The auto run works at full size but is slower there, because every try redraws the whole field. This is the one place where the app code inside the page differs from the original file: one number, changed by build.py, which stops if it cannot find the line. The separate source apps are not changed.
- 2026-12-31: more laser lock levels (step 4 of Lane's plan; Lane said "ok add"). Levels 1 to 6 are as before. Levels 7 to 10 add layers: 5, 6, 6, then 7 (the most before was 5). Levels 11 to 15 have linked rings: turning a layer also turns the next layer by half as much. Levels 16 to 20 keep the linked rings and add a drifting ring: the ring you are working on turns one step by itself every 0.42 seconds at level 16, down to 0.26 seconds at level 20, unless you are holding it. Holding means a finger on the ring, a finger on a Turn button, or an arrow key pressed in the last second or so. The drifting ring never opens by itself; you have to hold it on the right spot for about half a second. A second help line under the first one explains the level's rule. With 7 layers the lines are small on a phone held sideways, and the side bar scrolls to reach the colour key.
- 2026-12-31: tunnel locks rebuilt as dots joined in pairs (step 5 of Lane's plan; Lane said the two earlier builds were wrong). Each lock field is shut by a tunnel of layers. The front layer is a circle of rings with red dots scattered on them. The dots have no numbers. You tap one dot, then another, to join them. A right pair draws a green line and both dots turn green. A wrong pair draws a red line, uses one failure, and the red line stays so you can see what you tried. Two green lines unlock the layer and you move forward to the next one. The layers still ahead show behind, smaller, with their own red dots. Every dot has one hidden partner. The dots are scattered a new way every time. Dots per layer: 4 at levels 1 to 4, 6 at levels 5 to 12, 8 from level 13. Layers: 3 at level 1 up to 7 from level 9, as before. Failures allowed in one tunnel: layers times (dots minus 2) times 0.9, rounded up: 6 at level 1, 18 at level 5, 38 from level 13. Out of failures: the next wrong pair starts the tunnel again with new dots. Tapping a picked dot again lets it go. The switches, the numbers on them and the three fixed lines across the circle are replaced by this. The field's seal key is now made from the pairs that opened its tunnel. My own choices that Lane did not spell out: two green lines per layer (from his earlier "the right two connections"), the dot counts, and the failure counts.
