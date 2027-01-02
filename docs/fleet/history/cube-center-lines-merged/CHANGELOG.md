# Change log: tools/cube-center-lines-merged.html

**How it started:** `original/` holds untouched copies of the four apps it is made from, taken from main on January 1, 2027. `original/SHA256.txt` has their fingerprints.

**Steps on the way:** `steps/1-first-version.html` and `steps/2-rhythm-readout.html`, made in Claude Duet and not on the home page.

**What it is now:** `tools/cube-center-lines-merged.html`.

## 2027-01-01, first version
- Ladder count as the first screen, a round dial compass with many timed ladders in the Cube center lines grid, and Ring Stack.

## 2027-01-01, second version
- Each ladder runs a set number of times and records each run. Rhythm from Analyzer is the readout, with red, green and blue lines that draw slowly.

## 2027-01-01, third version
- Everything moved inside Cube center lines, which is now the first screen. Its Ladder count button opens the ladders; a Ring Stack button was added beside it.
- Fixed: the Rhythm part could not scroll in the second version.

## 2027-01-02, filed in the repo
- It saves under its own names, so it can't change what the original Cube center lines and Ring Stack saved on the same address. It starts from their saves the first time.

## 2027-01-02, filing system
- Lane asked for a filing system in Rhythm: a run to file that records three readouts for every step (time to the number, time back to 0, length), as red, green and blue lines he can assign, stepping up, down, up, down, up, with a random five step path in the cube grid, over a 10 minute run, with a file for each readout.
- Changed in `build/`: `rhythm.js`, `rhythm.html`, `rhythm.css`, `ladders.js`, `ladders.html`. `build.py` and the four original apps are not changed.
- The page before this change is `steps/3-before-filing-system.html`.
- Nothing was removed. Play ladders records set, play and playback as before.

## 2027-01-02, Ring Stack number button travels
- Lane asked that a timer or countdown in Ring Stack shows as the number button going round the ring at a slow, controlled speed, in the Ring Stack inside this app.
- Changed: `build/build.py` (four listed changes to Ring Stack's code). The Ring Stack app on its own and the copy in `original/` are not changed.
- The page before this change is `steps/4-before-ring-stack-travel.html`.
