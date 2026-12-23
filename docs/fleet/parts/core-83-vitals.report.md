## Core 83 Vitals

- **Path:** `Core-83-Vitals.html`
- **Status:** minor problems
- **Read:** all 497 lines, with the Read tool. Nothing stepped over.
- **Script check:** 1 of 1 script blocks parse clean. Tags: 0 problems.
- **Controls checked:** 12 (the slider, the note box, Check in, Mark all seen, and 8 Run buttons built in script). All 12 have real code behind them. 1 does the wrong thing in one case (the slider, problem 1). No key shortcuts.

### Problems

1. **The slider jumps back before Check in is pressed** (line 286, with lines 326 to 333 and line 462; sure): the page redraws every 30 seconds, and also when a program finishes. The redraw puts the slider and the big number back to the last saved level unless the slider itself holds the focus. So: move the slider to a new level, tap into the note box and type, and if a redraw lands while typing, the slider goes back to the old level. "Check in" then saves the old level, not the one Lane picked (line 329 reads the slider). On an iPhone a slider does not keep the focus after a touch, so there it can jump back just by waiting. The body drawing keeps showing the picked level, so the two do not match. **Fix:** in `renderAll` use the picked level while one is waiting: at line 283 keep `yl` as it is for the figure readout, and for lines 284 to 286 use `previewYou ?? yl` (number, boxes, binary string, slider). `previewYou` is already cleared by Check in at line 332.
2. **"Full again in 1h 60m"** (line 249; sure): the minutes are rounded up after the hours are taken off, so with just under a whole hour left to go it prints 60 minutes ("1h 60m", or "60m" where it should say "1h 0m"). **Fix:** work out the whole minutes first: `const tot = Math.ceil(ms/6e4), h = Math.floor(tot/60), m = tot % 60;`.
3. **"Refilled" can show more than was refilled** (lines 293 to 294; possible): the number is only the time since the last check turned into units (up to 999). The core stops filling at 83, so after two days away with a full core it shows 166 when nothing was refilled. **Fix:** needs a choice: either cap what is shown at what the core could really take, or leave it as "units of time passed". Marked possible because the code may mean it as time passed. Needs Lane only if he wants it changed.
4. **A cloud update in the 2.6 seconds a program is running can lose the cost** (lines 317 to 324 with lines 476 and 480; possible, only inside a Claude artifact): Run takes the cost off `state.energy` at once but saves after 2.6 seconds. If the cloud copy arrives in between, `state` is replaced by the cloud copy and the cost is gone, but the run is still logged. Cannot happen on the apps page (no cloud there). **Fix:** take the cost off inside the 2.6-second finish step (settle the energy, subtract, push the run, save) and keep the "Running" look as it is; or subtract again from the fresh state there.

### Notes (not problems)

- Inside a Claude artifact, the first cloud copy replaces the copy on the device (lines 474 to 477). Runs made on a device before it first reached the cloud copy are dropped if a cloud copy already exists. This is how the code is written to work (the cloud is the master).
- The empty-log text says "have Claude log a run here while you work on Core 83". That only works inside a Claude artifact, where Claude can write to the database. On the apps page only the Run buttons add runs.
- The Run buttons only count energy. They do not open the named programs. That is how the page is built, not a broken link.
- `Core-83.html` does not link to this page, and the home page does not list it.

### Checker flags that turned out fine

- "viewport tag: MISSING": false alarm. Line 1 has `<meta name=viewport content="width=device-width,initial-scale=1,viewport-fit=cover">` (the name has no quotes, so the checker missed it).
- "key names tested in code: unavailable": there are no key handlers in the file.
- `<title>`, `<meta>` and `<link>` (lines 2 to 6) come after `<body>` opens on line 1. Browsers still use them: the tab title, fonts and styles work.
- JSON.parse on lines 211, 218, 476, 480: line 211 is inside try/catch and checks `v === 1`; the others copy objects that already exist.
- `previewYou` is used on line 326 one line before it is declared (line 327): fine, the handler only runs later, after the whole script has run.
- Saving: `core83-vitals-v1` is written on line 212 and read on line 211 with the same key, both in try/catch.
- Leftovers: no console output, no commented-out code, no duplicate functions. No placeholder text. The word "brain" is not in the file.

## After the fix (2026-12-23)

- **Status now:** minor problems (one item left, and it waits for Lane).
- **Fixed:**
  - Problem 1, the slider jumping back before Check in: fixed (lines 286 to 289). Proven with a temp-copy test.
  - Problem 2, "1h 60m": fixed (line 252). Proven with a temp-copy test ("2h 0m").
  - Problem 4, a cloud update during a run losing the cost: proven real by a temp-copy test with a made-up cloud copy, then fixed (lines 227 to 234, 319 and 323). The cost now comes off the saved energy when the run finishes; the screen still drops the number the moment Run is pressed.
- **Left:** problem 3, the "Refilled" number (now lines 296 to 297). Needs Lane: cap it at what the core could take, or leave it as time passed. Not changed.
- **Checks:** fleet_check: 1 of 1 script blocks parse clean, 0 tag problems. fleet_run at 390 and at 1280x800: 0 errors, same as the untouched original (0 and 0).
- **Original kept:** `docs/fleet/history/core-83-vitals/original/Core-83-Vitals.html`. Changes logged in `docs/fleet/history/core-83-vitals/CHANGELOG.md`.
