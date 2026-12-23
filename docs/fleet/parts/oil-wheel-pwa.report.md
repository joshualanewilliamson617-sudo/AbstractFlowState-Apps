## Oil Wheel (installable)

- **Path:** `oil-wheel-pwa/` (entry `oil-wheel-pwa/index.html`)
- **Status:** minor problems
- **Read:** every line of every text file, with the Read tool: `index.html` 674 lines, `sw.js` 67, `manifest.webmanifest` 18, `serve.ps1` 28, `README.md` 20. Total 807 lines.
  - Stepped over: the 5 pictures (`apple-touch-icon.png`, `favicon-32.png`, `icon-192.png`, `icon-512.png`, `icon-maskable-512.png`). Pictures are not read. Only the PNG header bytes were read with python, to get each real size.
  - `serve.ps1` was read only, not run.
- **Script check:** pass. `fleet_check.py oil-wheel-pwa/index.html`: 1 of 1 script blocks parse clean, 0 tag problems, every linked local file exists. `fleet_check.py --js oil-wheel-pwa/sw.js`: ok.
- **Controls checked:** 10 on-screen controls (9 buttons and the TILT status chip, which is tapped), 5 keys (Space, F, Up arrow, Down arrow to flip; R to reset) and 2 device sensors (motion and orientation, used for tilt). All 17 have real code behind them and none points at a missing function. There are no sliders, inputs, tabs, links or touch gestures.

### Installable-app checks

- `manifest.webmanifest` is valid JSON (python `json.load`).
- `start_url` is `./index.html` and `scope` is `./`. Both exist and both are relative, so they work under `/AbstractFlowState-Apps/oil-wheel-pwa/` on the live site.
- All 3 icons named in the manifest exist with the exact same upper/lower case, and the sizes named match the real pictures: `icon-192.png` 192x192, `icon-512.png` 512x512, `icon-maskable-512.png` 512x512.
- The manifest lists no screenshots and the folder holds none.
- `index.html` links the manifest (line 9), the two tab icons (lines 10, 11: 32x32 and 192x192, real sizes match) and the Apple icon (line 12: real size 180x180). All exist.
- `index.html` registers the service worker at `sw.js` (line 586), a relative path that exists. It is skipped when the file is opened by double-click.
- Every file in the service worker's cache list (`sw.js` lines 13 to 17) exists: `./`, `./index.html`, `./manifest.webmanifest`, `./icon-192.png`, `./icon-512.png`, `./icon-maskable-512.png`, `./apple-touch-icon.png`, `./favicon-32.png`.
- The fetch handler gives an offline answer: the page is tried from the network first and falls back to the saved copy (lines 44 to 59); other files come from the saved copy first (lines 61 to 66).
- No path in any file starts with "/" and nothing points at a folder on this laptop.
- `serve.ps1` uses port 8766 and Burn-Out's uses 8765, so the two do not clash when both run on this computer.

### Problems

1. **The service worker deletes the other apps' offline copies** (`sw.js` line 31, sure): when this service worker starts for the first time (or after `sw.js` changes), it deletes every saved cache whose name is not `oil-wheel-v1`. On the live site all the apps share one web address (`joshualanewilliamson617-sudo.github.io`), and saved caches are shared by address, not by folder. So opening Oil Wheel wipes the offline copies kept by Burn-Out (`burn-out-v1`), Star Atlas (`star-atlas-v7`) and Core 43 (`core43-…`). Those apps then fail to open with no internet until each is opened online again. Burn-Out and Star Atlas have the same line and do the same thing to Oil Wheel. Traced by reading; not run on the live site. **Fix:** in line 31 only delete this app's own old caches: `keys.filter(k => k.startsWith('oil-wheel-') && k !== CACHE)`. Nothing else changes. (Core 43's `sw.js` line 14 already does it this way.) The root twin `oil-wheel.html` has no service worker, so this fix is for the installable folder only.

### Could not be proven by reading

- Tilt direction when a phone browser turns the page sideways (`index.html` lines 533 to 537): the code turns the sensor reading by the screen angle. Whether the sign is right on every phone cannot be told from the code. It does not matter once installed, because the manifest keeps the app upright. Same code is in the root twin.
- On a narrow phone the 6 top readouts wrap onto two rows (line 23 allows the wrap). Whether the second row sits over the top edge of Tank A depends on the phone's font and screen size, and cannot be told from the code. Same in the root twin.
- The "Install app" button lives inside the start card (line 85). If the browser only says "installable" after "Got it" was tapped, the button is not seen until the page is opened again (the start card shows on every open). The browser's own menu still offers the install.

### Leftovers (no effect for the person using the app)

- `index.html` lines 134 and 135: the same comment written twice, in slightly different words. Same in the root twin.
- `index.html` line 599: the comment says the keys work "only when there's no real tilt sensor". That is true for the flip keys; R resets either way (the README says so too).
- `index.html` line 603: the F key flips even with Ctrl held, so Ctrl+F (find on page) flips the tank instead. Only on a laptop with no tilt sensor.
- `serve.ps1` line 4: the comment calls the button "INSTALL AS APP"; in this app it is named "Install app".
- `index.html` line 66: the HEAT readout's id is `surge`, an older name. It works.
- No `console.log`, no commented-out code blocks, no duplicate functions, no "TODO" or "coming soon".

### Checked and fine

- Loads: one script block and one style block, both closed. No outside file of any kind; fonts are the device's own.
- Script errors: every function called exists. `$('flip').onclick` and `$('reset').onclick` are set (lines 598, 606) before any key press can call them (line 600). All 33 ids the code asks for exist.
- Saving: `oilwheel.scores.v1` is written at line 479 and read at line 478, both inside try/catch, with an empty list as the fallback. The root twin writes the same key with the same fields, so shared scores read back correctly in both.
- Phone: viewport tag present (zoom is switched off on purpose for a tilt game); cards are `min(84vw,320px)` wide; the bottom row wraps; no fixed width wider than a phone.
- Sensors: both listeners ignore empty readings (lines 543, 550, 551); iPhone permission is asked from a tap (lines 577, 581); the Flip button comes back when the sensor goes quiet (line 572).
- The word "brain" is not in any visible text.
- Tour: the app has none.

### What differs from the root twin `oil-wheel.html`

`diff` shows the game, the drawing, the physics and the scoreboard are the same line for line. This copy has these extras:

- Lines 7 to 15: the install comment, the manifest link, 3 icon links and 3 meta tags.
- Line 85: the "Install app" button. Lines 582 to 591: the service worker sign-up and the install button code.
- Line 114: the help card says "GitHub Pages or Netlify Drop" (the twin says only "Netlify Drop").
- Lines 538 to 556, tilt: this copy uses the accelerometer first and the angle sensor as a backup; the twin does it the other way round. This copy also skips all-zero readings, checks `a.y`, and lets a shake push the oil up to 1.6 times gravity (the twin caps it at 1).
- Lines 557 to 559 and 581: the portrait lock.
- Lines 599 to 605: the laptop keys (Space, F, Up, Down, R). The twin has no keys.
- So a fix to the game, drawing or scoreboard code goes in both files. The fix above is in `sw.js` only.

### Checker flags that turned out fine

- "serviceWorker: 2": the check and the register call on lines 585 and 586; `sw.js` exists.
- "key names tested in code: none found": the keys are tested by `e.key.toLowerCase()` at lines 602 to 604.
- "touch events: 0, pointer events: 0": the app is steered by tilt and by buttons that use click, which works for touch and mouse.
- "user-scalable=no": on purpose, so a tilt game does not zoom by accident.
- `JSON.parse` on line 478: inside try/catch with a fallback.

## After the fix (2026-12-23)

- **Status now:** clean.
- **Fixed:** problem 1. `sw.js` line 31 now deletes only this app's own old caches (`k.startsWith('oil-wheel-') && k !== CACHE`), so it no longer wipes the other apps' offline copies. Checked by reading first: the old line was `keys.filter(k => k !== CACHE)`, as the report says.
- **Cache name not bumped:** still `oil-wheel-v1`. The file's note only asks for a bump when icons change. A changed `sw.js` installs as a new service worker by itself (it calls `skipWaiting` and `clients.claim`).
- **Checks:** `fleet_check.py --js oil-wheel-pwa/sw.js`: ok. `fleet_run.py oil-wheel-pwa/index.html` at 390 and at 1280: 0 errors both times (the page was not changed). A service worker does not run from a file opened this way, so the fix itself was checked by reading, not by a run on the live site.
- **Note:** an installed copy that already wiped the other apps' caches gets them back the next time each of those apps is opened online.
- Left as they are: every item under Leftovers (comment wording, the `surge` id name, Ctrl+F also flipping on a laptop). The report lists them as leftovers with no effect, not as problems, and none is unused code.
- Not changed, could not be proven by reading (see above): tilt direction when a phone browser turns the page sideways; whether the top readouts' second row covers Tank A on a narrow phone; the Install button being inside the start card. The report lists these as unproven, not as sure problems, so they were left alone.
- **Original kept:** `docs/fleet/history/oil-wheel-pwa/original/sw.js`. Change log: `docs/fleet/history/oil-wheel-pwa/CHANGELOG.md`.
