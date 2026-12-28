# Lattice Cypher Field: notes

Read this first. Update it after every session.

## What it is

One page that holds two of Lane's cipher apps side by side, each behind its own keyword lock, with three more stages after the locks.

- Left lock field: Lattice Cipher Field Lite (whole app, nothing removed).
- Right lock field: Lattice Cipher Field + Bit Tape (whole app, nothing removed).

File: `Lattice-Cypher-Field.html` (about 1.25 MB, one file, no internet needed).
Made on 2026-12-27 from Lane's description. The two source apps are not changed.

## The four stages

1. **Keyword locks.** Each field has its own lock. The first time, you choose a keyword. After that you must type the same one. The right keyword tips the first domino and the nine dominoes fall in turn, then the lock lifts. A wrong keyword makes the first domino wobble and stand back up. The keyword is also loaded into that field as its key, and the field's sample message is sealed with it, so the thread is lit.
2. **Field walk.** Opens by itself when both locks are open. A walker steps along the thread. You pick the direction (Forward or Back), or step by hand with the arrows, or tap a square. The chosen field (Left or Right) is laid flat as a grid of squares, one square per node. Two difference calculators, one for each field, show Set A, Set B, the difference and the offset for the walker's node. Under the grid, the floating pixels (the "dust") of both fields are measured: how many, the nearest one to the node, how many within 60 units, and how far they sit from the centre.
3. **Laser lock.** Rings inside rings. Each layer has red laser lines on its inner and outer wall. Turn the ring (drag it, or use the Turn buttons, or the left and right arrow keys). When two lines meet end to end they turn green. Two green connections at once unlock the layer and the fluid moves out to the next layer. Only one position of each ring gives two connections.
4. **Pump lock.** The pump moves the fluid round a loop without end. You choose a path from the pump to the lock by tapping joints. A capped joint is a dead end and the fluid goes back to the pump. Reaching the lock opens it and "Next level" appears.

Levels go on without end. Level 1 has 3 red lines per side and 2 layers. Each level adds a red line, up to 8. Layers grow to 5. The pump path grows to 6 joints.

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

One entry in the browser, `latticeCipherLockField.v1`: the level, and for each lock a scrambled check of the keyword (SHA-256 with a salt). The keyword itself is not saved. Sealed messages are not saved, same as the two source apps.

## Honest notes

- The keyword locks are a learning toy, not real protection. "Forgot it? Reset this lock" clears a keyword, and anyone can clear the browser's saved data. The real protection is still the AES-256-GCM seal inside each field.
- The right field draws in 3D (WebGL). The left field is the Lite 2D build. Two fields at once is heavier than one.
- `window.__LOCKFIELD` is a small hook used by the test script only.

## Checks done (2026-12-27, headless Edge)

- Script parses clean, 0 tag problems.
- Laptop 1366x700, phone sideways 844x390, phone upright 390x800: no page scroll, both fields load with no crash card.
- Wrong keyword is refused. Right keyword: 9 dominoes fall, lock lifts, key loaded, 118-node thread in both fields.
- Walk: auto steps along the thread, both fields select the same node, both calculators fill, pixels measured (900 left, 1,400 right).
- Laser lock: each ring has exactly one position with two connections, none with more. Layers unlock, fluid fills.
- Pump lock: dead end sends the fluid back, right path opens the lock, Next level saves level 2 with 4 red lines.
- Levels 1 to 14 generate with no fault.

Not done: it has not been tried on a real phone, and not in a visible browser window.

## Lane's choices still open

- The name is settled: Lane named it "Lattice Cypher Field" on 2026-12-27 (it was built under the working name "Lattice Cipher Lock Field"). Note the spelling: Cypher with a y. The older app "Lattice Cipher Field" (with an i) is a different app.
- Whether the walk, the laser lock and the pump lock match what Lane pictured. They were built from one spoken description.
