# Prime Matrix 3D: notes

- **File:** `meta-ai/prime-matrix-3d-explorer.html` (one file, nothing from the internet).
- **Original from Meta AI:** `docs/fleet/history/meta-ai-prime-matrix-3d-explorer/original/` (untouched).
- **Copy from just before the rebuild:** `docs/fleet/history/meta-ai-prime-matrix-3d-explorer/before-rebuild-2026-12-31.html`.
- **Change log:** `docs/fleet/history/meta-ai-prime-matrix-3d-explorer/CHANGELOG.md`.

## What it is

The primes, in order from 2, laid out as a cube of number tiles that turns in 3D.
Prime number i sits at x = i mod n, y = (i ÷ n) mod n, z = i ÷ n². z is the layer.

## How it is built (since 2026-12-31)

- Plain code written by hand. The Meta AI build was packed React code and could not be changed safely.
- The cube is drawn on one canvas. Tiles with the same look are drawn together in one stroke.
- The numbers are painted once on a hidden sheet and stamped from it. Slanted text drawn fresh each frame was about 15 times slower.
- The numbers stay fixed on their tiles and turn with the cube, as in the original. They do not swivel to face you (Lane's choice).
- Test hook: `window.__PM`. In a no-window browser call `__PM.tick(dt)` and `__PM.draw()` by hand.

## What Lane asked for on 2026-12-31, and where it is

1. Smaller and larger cubes: sizes 1, 2, 3, 4, 5, 6, 8, 10, 12, 14 on a side (1 to 2,744 primes).
2. Several numbers at once: type "3, 5, 7" and tap Add pattern. Each number lights every n-th prime. Up to 12 patterns.
3. On and off on top: each pattern can be steady, "on, off", or "my sequence" (a row of 1 and 0). Flash speed 1 to 12 steps a second. "Take turns" lights one pattern at a time.
4. More patterns in each number: 7 kinds (every n-th, remainder, digit sum, last digit, gap, contains, x+y+z). Each tile is a box inside a box with the number written on it.
5. Drop menu on each number: tap a tile; "Options" drops the menu (centre it, show in layer, place a node, make a pattern from it, copy). Starts shut on a phone.
6. and 7. Lock: with Lock on, one finger turns, two fingers zoom and move the cube, the wheel zooms, and the page stays still. With Lock off the page scrolls and a tap still picks.
8. Layer matrix is under the cube. "Enter any numbers" stays and now also makes patterns.
9. A tile that is not picked and not in a lit pattern is drawn faint ("Dim the rest").
10. Neon colours; each pattern has its own colour picker.
11. Read-outs: the Inspector for one prime, and Analytics for the whole cube and for each pattern by layer.
12. Numbers do not swivel.
13. Boxed corners, and tiles spaced 46 apart (was 38).
14. Nodes: placed on tiles from the drop menu, up to 24. Each links to the next with a line that swings out round the cube and back, sized to the cube. "Close the loop" joins the last to the first.

## Kept from before

Turning by itself, drag to orbit, zoom, tap to focus with the camera glide, Reset view, the live rotation line, the layer matrix, TOTAL / LARGEST / DENSITY, Locate with PRIME IN CUBE / BEYOND THE CUBE + Expand / COMPOSITE with factors and amber nearest primes + Focus lower / higher / NOT PRIME / INVALID, Show in layer, Reset camera, How it works, the colour legend.

## What it saves

Cube size, patterns, nodes and the switches, on this device only (key `primeMatrix3D.v2`).

## Measured draw time (no-window Edge on this laptop, which draws without the graphics chip, so a real browser should be faster)

6³ about 19 ms a frame, 8³ 38 ms, 10³ 53 ms, 12³ 82 ms, 14³ 118 ms. 14³ is the largest offered for that reason.

## Not done yet

- Not tried on a real phone.
- No tour.

## Added later on 2026-12-31

- **Box inside a box, in 3D:** each tile is now a real wire box with a smaller wire box inside it, and the number on a plate in the middle. "Boxes: on / off" on the cube switches back to the flat tiles. Small or far tiles are drawn flat to keep it quick.
- **Play on top:** a shape played over the grid, one step at a time at the flash speed: whole cube, checkerboard, layer by layer, row by row, column by column, diagonal wave, shells from the centre, sparkle. It has its own rhythm and colour. With number patterns on, a pattern tile shows only when the shape passes over it. With none on, it lights tiles in its own colour.
- **Rhythms:** steady; on, off; heartbeat; gallop; one in three; long on, long off; dot, dash; building up. Each number pattern can use one too, or "my sequence".
- **Nodes:** "Line: wraps round / straight" picks the curved line or one straight line between two nodes. A colour picker sets the node and line colour. It starts white with a dark blue glow. The line is one unbroken stroke that fades out and in near each node (my reading of "fading out and in where the nodes meet").

## Endless box (2026-12-31)

- Lane said the box in a box was meant to be a box with an endless run of boxes in its centre, in all directions.
- Each tile is now an outer 3D box with smaller and smaller boxes inside it, running in to the centre. Each box is 0.74 the size of the one outside it.
- The boxes move slowly inward, one taking the place of the next, so the run never ends. On cubes above 1000 tiles they stand still, to keep it quick.
- The "Boxes" button now has three settings: endless (the start setting), box in box (the two-box look from before), off (flat tiles).
- A saved "on" from before opens as endless. A saved "off" stays off.
- The number is still written in the middle of the tile, as before.
- Tested in headless Edge at 1300x900: the three settings, the inward movement, saving, tap to pick, 0 script errors, one picture. Draw time with endless boxes: 8 cubed 46 ms, 10 cubed 72 ms, 14 cubed 125 ms a frame.
- Not checked: the movement itself (pictures are still frames), phone size, a real phone.

## The door and the room (2026-12-31)

- Lane asked: keep everything, and add a door to another room that has an endless expression in all directions.
- Every number has a door. Pick a number, then tap "Door" on the cube, or "Open the door to its room" in the number's menu.
- The room has no walls. Endless boxes stand in every direction, and each has its own run of boxes going in to its centre.
- The white box marked DOOR carries the number. Each step away from the door adds the number once more, so the room holds its multiples without end (my choice of what the boxes say; Lane did not say).
- Drag to look round. Pinch, the wheel, or + and - travel forward and back. With "Turn: on" you drift forward by yourself. "Reset view" takes you back to the door.
- "Back through the door" returns to the cube, with everything as it was. Changing the cube size also leaves the room.
- The room is not saved; the app opens on the cube.
- Built as code: ROOM state, openDoor, closeDoor, roomMove, drawRoom, tickRoom. The room is a 7 x 7 x 7 block of boxes that wraps round as you move, with boxes fading out with distance, so it never runs out.
- Tested in headless Edge at 1300x900: door with no number picked, menu door, 400 moves (394 steps away, boxes still all round), all six directions, drag, wheel, +, drift, reset, back, size change, 0 script errors, two pictures. About 72 ms a frame in the test browser.
- Not checked: movement (still pictures), phone size, a real phone.

## Layer matrix as a stack (2026-12-31)

- Lane asked for the layer matrix to look like layers: stacked rounded tiles, a little off set, so it has the cube's look in a layer format.
- The tiles are now rounded. The layer you are on is in front and can be tapped.
- Every other layer is drawn behind or in front of it, each a little off set: higher layers step up and to the right, lower layers step down and to the left.
- The other layers show their lit pattern tiles, the picked tile, amber tiles and nodes in colour, fainter the further away they are.
- Stepping through the layers moves the front sheet along the stack. The card keeps the same height.
- Built as code: paintStack draws the other layers on one canvas (#lcv) under the tappable grid (#layer), inside #lstack.
- Tested in headless Edge at 1300x900: sizes 1 to 14, stepping layers, tap to pick, 0 script errors, one picture. Drawing the stack took 8 ms at 14 cubed.
- Not checked: phone size, a real phone.

## More patterns, and all of them at "Enter any numbers" (2026-12-31)

- Lane asked for more patterns, and for every pattern to be reachable at "Add pattern" under "Enter any numbers".
- "Enter any numbers" now has a chooser for the kind of pattern, beside "Add pattern". It lists all 15 kinds. Each number typed makes one pattern of that kind.
- 8 new kinds of number pattern (15 in all): gap from the prime before is n; has another prime exactly n away; has n digits; first digit is n; has n ones in binary; sits on every n-th layer; sits on shell n from the centre; x, y or z is a multiple of n.
- 12 new "Play on top" shapes (20 in all, plus "nothing"): moving stripes, three walls sweeping, the cube's frame, rings from the middle, ball growing from the centre, spiral staircase, rain, snake along the primes, crossed blades, side to side, blocks, corners to centre.
- 6 new rhythms (14 in all): three on one off, one in four, swing, stutter, fading out, two on two off.
- The number's drop menu also offers six of the new kinds, made from the picked number.
- Tested in headless Edge at 1300x900: every new shape over 24 steps, every kind added from the box, spot checks on known primes, all cube sizes, 0 script errors. One phone-size picture of the chooser.
- Not checked: how each shape looks while moving, a real phone.

## Only patterns, moving background, more patterns (2026-12-31)

- Layer matrix: new button "Only patterns: on / off". On, it takes every number that is not in a switched-on pattern out of all the layers. The picked tile, amber tiles and node tiles stay. It is saved.
- Look: a moving 3D background behind the whole app. A floor and a ceiling of light lines in perspective, and far points. They slide as the page scrolls. It stays still if the device asks for less movement. The panels are a little see-through so it shows.
- 6 more kinds of number pattern (21 in all): digit sum is exactly n; the number before or after it is a multiple of n; its place in the list ends in n; sits in column n; sits in row n; x minus y is a multiple of n.
- 6 more "Play on top" shapes (26 in all, plus "nothing"): pulse, wave, zigzag, clock hand, diamond growing, tunnel.
- Tested in headless Edge at 1300x900: the button hides exactly the tiles outside the pattern, new shapes and kinds, all cube sizes, 0 script errors, pictures of the stack and the background.
- Not checked: the background sliding (still pictures), phone size, a real phone.
- Asked for in the same message and NOT built yet, waiting for Lane: the 72 by 72 multiples matrix, and the large endless number grid (left and down only, edge number reader, grid menu with Ulam and prime meridian, green Z button, deep dark red cells, analytics with a rhythm section for lines).

## Number grids (2026-12-31)

- Lane asked for a larger endless grid that goes only left and down, with a number reader on the edges, starting in the top right; different numbered grids with several options; the same patterns where they apply; a green Z button; deep dark red cells; analytics with a rhythm section for lines.
- A new "Number grids" section sits under the cube panels, the full width of the page.
- The grid starts in the top right corner and goes on to the left (x) and down (y) without end. It cannot be moved past the corner. The top edge reads x and the right edge reads y.
- "Number grid" menu, ten kinds: times table, sums, counting in rows, multiples of n in rows of 12, Ulam spiral, prime meridian (primes on both edges, prime times prime), the primes in rows, diagonal counting, x squared plus y squared, differences.
- Size menu: endless, 72 by 72, or 144 by 144.
- The axis slider changes meaning with the kind: count by, row width, n, rings, or which prime to start at.
- Cells are deep dark red. Primes are a brighter red (the "Primes" button turns that off).
- The number patterns from the Patterns panel light the cells in their own colours and rhythms. 16 of the 21 kinds apply. On a grid, "every n-th" means the multiples of n. The 5 that need the cube's own layout or the list of primes do not apply (gap to next, gap before, place ends in, layer, shell).
- Green Z button: the grid counts down in cell size to the smallest, then works back up to where it started, with every cell that is in a pattern shown green. With no patterns on, the primes are used. (My reading of Lane's words; to be confirmed.)
- Lock button: on, a drag moves the grid and pinch or wheel changes the cell size, and the page stays still. Off, a finger scrolls the page.
- Tap a cell to read it: number, x, y, prime or factors, digit sum, patterns.
- Analytics for the cells on screen: count, primes, largest, sum, average, share in a pattern, a bar for each pattern.
- Rhythm of each line: the first 12 lines, each as a row of lit and unlit marks read from the right edge, with a count.
- Built as code: GR state, GKINDS, gridValue, gridHit, gridDraw, gridTick, gridPick. Saved under primeMatrix3D.grid.
- Tested in headless Edge at 1300x900: all ten kinds give the right numbers (the Ulam spiral was checked cell by cell), size limits, patterns, tap, moving left and down only, wheel, lock, Z sweep, saving, 0 script errors, one picture. Smallest cells: 9,238 on screen in about 20 ms.
- Not checked: phone size, pinch, a real phone.

## Smoother Z sweep (2026-12-31)

- Lane saw a little lag on the Z button and asked what would smooth it.
- What caused it, measured in headless Edge at 1300x900 with three patterns on: at the smallest cell size one frame took about 101 ms; the cell size was rounded to whole pixels, so near the small end each step was a jump of up to 12.5 percent; and the analytics text was rebuilt on every frame.
- What changed:
  - The cell size is no longer rounded during the sweep, and it changes by the same share each moment, easing in and out.
  - Each cell's number, prime test and pattern hits are worked out once and kept (gridFacts, GR.cache), until the grid kind, axis, size or patterns change.
  - While Z runs: the analytics refresh four times a second, cells are plain squares, numbers are hidden below 26 px, and the smallest size is 9 px.
  - Numbers of the same length share one font setting (this helps all grid drawing).
  - New "Z speed" menu: very slow (20 s), slow (12 s, the start setting), medium (7 s), fast (4 s). It is saved.
- After: smallest size about 28 ms a frame (was 101); other sizes 6 to 10 ms (were 12 to 19). Biggest step at 60 frames a second: 0.65 percent on slow, 1.97 percent on fast.
- Not checked: how it feels on screen (the test browser does not show motion), a real phone.

## Number grid: bigger window, longer Z, more layouts, grid patterns, own axes with Z (2026-12-31)

- Lane's answers: make the grid window twice as tall, make the Z button sweep 10 times as far, and keep what Z does on the left-and-down grid.
- Window: twice as tall (up to 1120 px). On a phone it stops at 92 percent of the screen height, so there is still room to scroll the page with the lock on (my choice).
- Z sweep: goes down to cells 0.9 px wide (it was 9 px). Below 8 px the grid is painted as small blocks, each showing the cell under it (gridFar). So the far view is a sample of the grid, about 36,000 blocks, not every cell. The analytics say "Cells sampled (far view)" then.
- On every layout but "Your own axes", Z does what it did before: every lit cell goes green during the sweep.
- 13 more layouts (23 in all): your own axes, snake rows, corner shells, biggest shared factor, smallest shared multiple, clock times table, Pascal's triangle, powers, square numbers in rows, triangle numbers in rows, Fibonacci in rows, even numbers in rows, odd numbers in rows.
- "Your own axes": choose what x counts and what y counts (counting, odd, even, primes, squares, triangle, Fibonacci, powers of 2, multiples of the slider number) and how they join (times, plus, difference, a squared plus b squared, biggest shared factor, smallest shared multiple, bigger, smaller, remainder).
- Z section (only in "Your own axes"): z is a third number for each cell (x + y, difference, bigger of x and y, shared factor, digit sum, count of prime factors, last digit, number of digits), with its own pattern (multiple of k, equals k, more than k, less than k, prime, even, odd). "Z layer" shows it in green all the time; the Z button sweeps with it lit.
- Grid pattern (for the grid alone, with its own colour), 15 kinds: primes, twin primes, two primes multiplied, even, odd, squares, cubes, triangle numbers, Fibonacci, powers of 2, reads the same backwards, multiples of the slider number, ends in 0 or 5, digit sum a multiple of 3, digit sum 9.
- "Cube patterns: used / left out": used, the grid is part of the cube and takes its number patterns; left out, the grid is on its own. A line under the grid names any cube pattern that is on but cannot run on a grid.
- Tested in headless Edge at 1300x900: every new layout's numbers, own axes, Z section, grid patterns, cube switch, the sweep reaching 0.9 px and returning, earlier grid checks, 0 script errors, one far-view picture. Far view measured 35 to 72 ms a frame with three patterns on (the laptop was busy; it varied).
- Not checked: phone size, pinch, how the sweep feels on screen, a real phone.

## Numbering menu, more patterns, several grid patterns (2026-12-31)

- Lane asked for another cube with the same layout and structure but a different numbering system (regular counting), showing more patterns, and for the grid to show several patterns at once. He said a number change would do if that was easier, so that is how it is built.
- "Numbering" menu in the Cube size card. The cube keeps its layout, sizes, boxes, nodes, door, layer stack and patterns; only the numbers in it change. 11 numberings: primes (the start), counting 1 2 3, counting from 0, odd, even, squares, triangle numbers, cube numbers, numbers that are not prime, multiples of 3, next to multiples of 6. It is saved.
- On a numbering that is not the primes: the inspector says "Number", shows whether it is prime or its factors; the analytics count the primes among them; "Locate" finds the number's place in that list.
- 14 more kinds of number pattern (35 in all): "is one of" primes, twin primes, two primes multiplied, even, odd, squares, cubes, triangle numbers, Fibonacci, powers of 2, reads the same backwards, ends in 0 or 5, digit sum a multiple of 3, digit sum 9. They work on the cube and on the grid. On the counting cube, "is one of: primes" shows where the primes fall.
- Number grid: the grid pattern menu now has an "Add to grid" button. Up to 8 grid patterns can be on at once, each in its own colour, shown as buttons; tap one to remove it. Where two fit a cell, the one added last gives the colour.
- Tested in headless Edge at 1300x900: all 11 numberings, same layout as the prime cube, patterns, add from the box, locate, the door, 14 cubed of cube numbers, three grid patterns at once with the right colours, remove, far view, earlier cube and grid checks, 0 script errors, one picture.
- Not checked: phone size, a real phone.

## Number grid filled everywhere (2026-12-31)

- Lane asked why the endless grid was not full of grid. Cause: several layouts stopped on purpose and left empty cells.
  - The "in rows" layouts stopped at the row width.
  - The Ulam spiral stopped after its rings.
  - Pascal's triangle, powers, Fibonacci and others went empty once a number got too large to hold exactly.
- Now: the "in rows" layouts carry the count on to the left past the row width; the Ulam spiral runs on and fills the grid (the slider now sets where its centre is); a number too large to hold exactly is still drawn, as a rough size such as 1.0e+30 or the infinity sign, and patterns skip it.
- Checked 300 by 300 cells of all 23 layouts: 0 empty cells.
- Still empty by choice: anything past the edge when the size menu is on 72 by 72 or 144 by 144.
- Tested in headless Edge at 1300x900, 0 script errors. Not tried on a real phone.

## Sound: the rhythm of each line, played (2026-12-31)

- Lane asked for research into harmonious tones and melodies from the rhythms and patterns, then for a sound section reached from "Rhythm of each line".
- Research summary: tones sound smooth together when their speeds are in small whole-number ratios (2:1 octave, 3:2 fifth, 4:3 fourth, 5:4 major third); a rhythm sped up becomes a pitch, so a 3 against 2 rhythm is a slow fifth; tunings are named by the largest prime in their ratios; the most even rhythms (Euclidean rhythms) match many traditional rhythms; earlier work turns primes into music by remainders, by prime factors, and by gaps.
- Built: a "Sound" button and a "Play the lines" button in "Rhythm of each line" on the number grid. The Sound button opens a panel.
- How it plays: the top lines of the grid are read from the right edge, one column a step. Every lit cell plays a note. A cell is lit the same way the rhythm rows show it. A white band on the grid and a marker over the rhythm rows show the column being played. It loops.
- "Note from": the cell's number picks the note (number to note); each line has its own note; or the number's prime factors make a chord (each prime is a harmonic, folded into one octave).
- Scales, all built from whole-number ratios on a base of 110 Hz: five sweet notes, pure major, pure minor, the harmonic series 8 to 15, with the 7th harmonic, stacked fifths.
- Also: speed (1 to 14 steps a second), lines played (1 to 12), loop length (8 to 32 columns), tone (sine, triangle, square, saw), volume. Settings are saved. Sound stops when the page is hidden.
- Sound only starts from a tap, because browsers do not allow it otherwise.
- Tested in headless Edge at 1300x900: the right cells make notes, every note is a whole-number ratio of the base, play and stop, the marker, saving, 0 script errors.
- NOT checked: nobody has heard it yet. The test browser has no speakers, so what it sounds like is untested. Not tried on a real phone.
- Ideas not built yet: two patterns as two voices a fifth apart (rhythm to harmony), Euclidean rhythms as a rhythm kind, sound for the cube.

## Sound: "only one line plays" (2026-12-31)

- Lane heard only one line of numbers playing.
- Cause, measured: only lit cells make a note. With no patterns on, the lit cells are the primes. On the times table the primes sit almost only in the first line (6 notes in line 1 of a 16 column loop; 0 or 1 in each other line). So it sounded like one line.
- Added "Cells that play" in the Sound panel: only the lit cells (the start setting), every cell, or every other column.
- While playing, the note under the buttons now says how many of the lines have lit cells, and what to do to hear them all.
- Tested in headless Edge: with "every cell" all 8 lines give 16 notes each; with a grid pattern on, all 8 lines have lit cells. 0 script errors. Still not heard by anyone but Lane.

## 2026-12-31, later: the sound was measured (nothing changed in the app)

- Before this, only the sound's logic had been tested and nobody had heard it.
- What was done: on a test copy, the app's own sound code played one loop of 16 steps into a silent recording (headless Edge), and the recording was measured. Four settings: lit cells, all cells, "each line has its own note", and "prime factors make a chord".
- What it showed:
  - There is real sound on every step that should sound. 0 silent steps in all four settings.
  - It is not too loud to distort: the highest level was 0.27 of full scale. Steps sit at about the same level as each other (0.04 to 0.06).
  - The pitch is right: a 110 note measured 111, a 137.5 note measured 133 (the short measuring window is only good to about 11).
  - Notes run from 110 to about 733.
  - 0 script errors.
- Still not done: a person listening on real speakers, and a real phone (a phone needs a tap on "Play the lines" before it lets sound start).
