## Burn-Out (installable)

- **Path:** `burn-out-pwa/` (entry `burn-out-pwa/index.html`)
- **Status:** minor problems
- **Read:** every line of every text file, with the Read tool: `index.html` 1,364 lines, `sw.js` 78, `manifest.webmanifest` 18, `serve.ps1` 27, `README.md` 33. Total 1,520 lines.
  - Stepped over: the 8 pictures (`apple-touch-icon.png`, `favicon-32.png`, `icon-192.png`, `icon-512.png`, `icon-maskable-512.png`, `screenshot-narrow.png`, `screenshot-wide.png`, and the drawing `icon-source.svg`). Pictures are not read. Only the PNG header bytes were read with python, to get each real size.
  - `serve.ps1` was read only, not run.
- **Script check:** pass. `fleet_check.py burn-out-pwa/index.html`: 1 of 1 script blocks parse clean, 0 tag problems, every linked local file exists. `fleet_check.py --js burn-out-pwa/sw.js`: ok.
- **Controls checked:** 48 on-screen controls (35 buttons in the page, 1 name box, 12 key boxes built by the Controls screen), plus the keys (6 re-mappable actions with 2 keys each, Space to hop, Enter / Space to start, retry and resume, Esc to resume or close a screen or cancel a key change, Delete / Backspace to clear a key box, Enter / Esc to leave the name box), plus touch (swipe in 4 directions on the road, press and hold on the 4 phone buttons). All have real code behind them and none points at a missing function. 4 of the 35 buttons are the desktop D-pad, which is wired but never shown, on purpose (CSS comment at line 81). No tilt or other device sensor is used.

### Installable-app checks

- `manifest.webmanifest` is valid JSON (python `json.load`).
- `start_url` is `./index.html` and `scope` is `./`. Both exist and both are relative, so they work under `/AbstractFlowState-Apps/burn-out-pwa/` on the live site.
- All 3 icons named in the manifest exist with the exact same upper/lower case, and the sizes named match the real pictures: `icon-192.png` 192x192, `icon-512.png` 512x512, `icon-maskable-512.png` 512x512.
- The manifest lists no screenshots. The folder holds `screenshot-narrow.png` (540x960) and `screenshot-wide.png` (1280x720), but nothing names them (see Leftovers).
- `index.html` links the manifest (line 11), the two tab icons (lines 12, 13: 32x32 and 192x192, real sizes match) and the Apple icon (line 14: real size 180x180). All exist.
- `index.html` registers the service worker at `sw.js` (line 1345), a relative path that exists. It is skipped when the file is opened by double-click.
- Every file in the service worker's cache list (`sw.js` lines 13 to 17) exists: `./`, `./index.html`, `./manifest.webmanifest`, `./icon-192.png`, `./icon-512.png`, `./icon-maskable-512.png`, `./apple-touch-icon.png`, `./favicon-32.png`.
- The fetch handler gives an offline answer: the page is tried from the network first and falls back to the saved copy (lines 45 to 59); other files come from the saved copy first (lines 62 to 77). Google fonts are saved the first time they load.
- No path in any file starts with "/" and nothing points at a folder on this laptop.

### Problems

1. **The service worker deletes the other apps' offline copies** (`sw.js` line 31, sure): when this service worker starts for the first time (or after `sw.js` changes), it deletes every saved cache whose name is not `burn-out-v1`. On the live site all the apps share one web address (`joshualanewilliamson617-sudo.github.io`), and saved caches are shared by address, not by folder. So opening Burn-Out wipes the offline copies kept by Oil Wheel (`oil-wheel-v1`), Star Atlas (`star-atlas-v7`) and Core 43 (`core43-…`). Those apps then fail to open with no internet until each is opened online again. Oil Wheel and Star Atlas have the same line and do the same thing to Burn-Out. Traced by reading; not run on the live site. **Fix:** in line 31 only delete this app's own old caches: `keys.filter(k => k.startsWith('burn-out-') && k !== CACHE)`. Nothing else changes. (Core 43's `sw.js` line 14 already does it this way.) The root twin `Burn-Out.html` has no service worker, so this fix is for the installable folder only.

### Leftovers (no effect for the person using the app)

- `index.html` lines 1309 to 1323: `placeFwd`, with `fwd`, `lrPad`, `fx`, `fy`, is never called. It is from an older layout where the forward button followed the car. Same lines are in the root twin.
- `index.html` lines 221 to 227, with CSS lines 76 to 82, 104 and 181, and the key light-up code on lines 822 and 823: the desktop D-pad is kept in the page but line 82 hides it for good. The comment says this is on purpose. Same in the root twin.
- `index.html` line 217: the hint text typed in the page ("TAP = FORWARD · SWIPE TO TURN") is old; the script replaces it at start (lines 653 to 665), so the old words are not seen in normal use. Same in the root twin.
- `index.html` lines 1334 to 1337: the test hook `window.__BO`. The comment says it is for the self-test. The `god` switch can only be set through it. Same in the root twin.
- `index.html` line 920: one `console.warn`, printed at most once, only if two cars ever overlap (a self-check). No `console.log`.
- `screenshot-narrow.png` and `screenshot-wide.png` are in the folder but no file names them (not the manifest, not `sw.js`, not the README, not the page). Unclear from the code whether they were meant to be listed in the manifest.
- `README.md` does not list the two screenshot files in its table.
- No commented-out code blocks, no duplicate functions, no "TODO" or "coming soon".

### Checked and fine

- Loads: one script block and two style blocks, all closed. The only outside file is the Google Fonts stylesheet (lines 15, 16); the game runs without it.
- Script errors: every function called exists. Variables declared lower in the file (`lastHud` line 1283, `last` line 1324, `FONT_DISPLAY` line 1081) are only used by code that runs after the whole script has loaded. All 58 ids the code asks for exist.
- Saving: `burnout-profile`, `burnout-scores` and `burnout-keys` are each written and read back through `load` / `save` (lines 367, 368), which have try/catch and a fallback. `crosstown-best` is read at line 374 and written at line 878, both inside try/catch. The `JSON.parse` at line 710 only copies the built-in default keys.
- Phone: viewport tag present; touch and pointer events on the road and the phone buttons; no fixed width over 92px; the cards shrink under 420px and 380px.
- The word "brain" is not in any visible text.
- Tour: the app has none.

### What differs from the root twin `Burn-Out.html`

`diff` shows 6 small blocks, all install parts. The game code is the same line for line.

- Lines 3 to 14: the install comment, 6 meta tags (theme colour, description, app-capable, Apple title), the manifest link and 3 icon links. (The twin closes `</head>` on line 1; this copy closes it on line 17.)
- Lines 98 to 101: the CSS for the INSTALL AS APP button.
- Line 264: the INSTALL AS APP button itself.
- Lines 1338 to 1360: the service worker sign-up and the install button code.
- So any fix to game code goes in both files. The fix above is in `sw.js` only.

### Checker flags that turned out fine

- Line 231 `<button id="backBtn">` "id never appears in any script": it is wired by its class `.pad-btn` and `data-dir="down"` at lines 805 to 818.
- "serviceWorker: 2": the check and the register call on lines 1344 and 1345; `sw.js` exists.
- `JSON.parse` on lines 367 and 710: line 367 is inside try/catch with a fallback; line 710 parses text the app just made from its own defaults.
- Web links: Google Fonts only.

## After the fix (2026-12-23)

- **Status now:** clean.
- **Fixed:** problem 1. `sw.js` line 31 now deletes only this app's own old caches (`k.startsWith('burn-out-') && k !== CACHE`), so it no longer wipes the other apps' offline copies. Checked by reading first: the old line was `keys.filter(k => k !== CACHE)`, as the report says.
- **Cache name not bumped:** still `burn-out-v1`. The file's note only asks for a bump when icons change. A changed `sw.js` installs as a new service worker by itself (it calls `skipWaiting` and `clients.claim`).
- **Checks:** `fleet_check.py --js burn-out-pwa/sw.js`: ok. `fleet_run.py burn-out-pwa/index.html` at 390 and at 1280: 1 error both times, the tool's temp copy not finding `icon-192.png` (the page was not changed, so it is the same as before the fix). A service worker does not run from a file opened this way, so the fix itself was checked by reading, not by a run on the live site.
- **Note:** an installed copy that already wiped the other apps' caches gets them back the next time each of those apps is opened online.
- Left as they are: every item under Leftovers. None is a fault for the person using the app, and none is clearly unused code that is safe to remove (the hidden D-pad and the `__BO` test hook are there on purpose; `placeFwd` is also in the root twin and was left so the two files stay the same).
- **Original kept:** `docs/fleet/history/burn-out-pwa/original/sw.js`. Change log: `docs/fleet/history/burn-out-pwa/CHANGELOG.md`.
