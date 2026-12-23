## Star Atlas (installable)

- **Path:** `star-atlas-pwa/` (entry `star-atlas-pwa/index.html`)
- **Status:** minor problems
- **Read:** every line of every text file: `index.html` 2,684 lines, `sw.js` 82, `manifest.webmanifest` 17, `README.md` 147, `HOW-TO-USE.md` 193. Total 3,123 lines.
  - Stepped over in `index.html`, after identifying each with python (name, kind, start, end, and that it parses as one closed value):
    - line 301, `const STARBLOB="…";` 360,110 characters: the star list, 10,109 rows of 7 fields (HIP number, RA, Dec, magnitude, colour index, name, Bayer letter), rows split by `~`. Starts `19,0.0533,38.304,6.53,0.95,,` and ends `0,268.4396,-34.7861,6.38,0.0,,`.
    - line 302, `const CULTURES=[…];` 130,421 characters: 20 sky cultures with 1,378 figures (name, lines as lists of HIP numbers, native name). Starts with "Modern (IAU)", ends with Boorong "The maned snake".
    - line 303, `const EARTH_RINGS=[…];` 18,385 characters: 81 coastline rings of longitude, latitude pairs.
    - line 305, `const MW=[…];` 102,815 characters: 5 Milky Way brightness levels, each a list of outline rings.
  - Lines 304 (125 places), 306 (140 deep-sky objects), 307 (13 meteor showers) and 308 (magnetic model numbers) are also data lines, but short enough: they were read in full.
  - The 5 pictures are not read. Only their PNG header bytes were read with python, for the real sizes.
- **Script check:** pass. `fleet_check.py star-atlas-pwa/index.html`: 1 of 1 script blocks parse clean, 0 tag problems, every linked local file exists, 0 ids asked for but missing. `fleet_check.py --js star-atlas-pwa/sw.js`: ok.
- **Controls checked:** 107, and all 107 have real code behind them. 3 of them give a wrong result (problems 2, 3 and 6).
  - 18 buttons in the page (3 views, target, padlock, 3 on the card, the hint button, 5 tabs, tour Skip and Next, 2 on the welcome screen) and the dark backdrop that closes a panel.
  - Sky tab 38 (2 buttons, 11 place chips, 5 input boxes, Now, 6 time-flow chips, the walkthrough button, 3 steadiness chips, 2 switches, Align, Clear alignment, 5 shower Go buttons). Cultures tab 23 (2 switches, the era button, 20 cultures). Layers tab 11 (the slider and 10 switches). Gallery 4 kinds (Publish, Delete, the name box, Add to my sky). The alignment name chips (1 kind).
  - 4 keys (`+`, `=`, `-`, `Esc`). 4 gestures on the sky (drag, pinch, tap, mouse wheel). 3 sensors (motion, compass, GPS). Vibration is used for small taps. No camera.

### Installable-app checks

- `manifest.webmanifest` is valid JSON (python `json.load`).
- `start_url` is `./index.html` and `scope` is `./`. Both exist and both are relative, so they work under `/AbstractFlowState-Apps/star-atlas-pwa/`.
- All 3 icons named in the manifest exist with the exact same upper/lower case, and the named sizes match the real pictures: `icon-192.png` 192x192, `icon-512.png` 512x512, `icon-maskable-512.png` 512x512. No screenshots are listed.
- `index.html` links the manifest (line 12) and the Apple icon (line 13, `icon-192.png`). Both exist.
- `index.html` registers the service worker at `sw.js` (line 298), a relative path that exists.
- Every file in the service worker's cache list (`sw.js` lines 13 and 14) exists: `./`, `./index.html`, `./manifest.webmanifest`, `./icon-192.png`, `./icon-512.png`, `./icon-maskable-512.png`, `./apple-touch-icon.png` (real size 180x180).
- The fetch handler gives an offline answer: the page is tried from the network first and falls back to the saved copy (lines 47 to 63); other files come from the saved copy first, and the Google fonts are kept once fetched (lines 66 to 81).
- No path in any file starts with "/". The two "/" strings in `sw.js` (lines 41 and 45) are tests on an address, not paths. Nothing points at a folder on this laptop.
- The home page links it as `star-atlas-pwa/` (`index.html` of the repo, line 54), which exists.

### Problems

1. **The service worker deletes the other apps' offline copies** (`sw.js` line 29, sure): when this service worker starts (first visit, or after `sw.js` changes) it deletes every saved cache whose name is not `star-atlas-v7`. All the apps share one web address, and caches are shared by address, not by folder. So opening Star Atlas wipes the offline copies of Burn-Out (`burn-out-v1`), Oil Wheel (`oil-wheel-v1`) and Core 43 (`core43-…`). Those apps then fail to open with no internet until each is opened online again. Traced by reading; not run on the live site. **Fix:** in line 29 delete only this app's own old caches: `keys.filter(k => k.startsWith('star-atlas-') && k !== CACHE)`. Nothing else changes.
2. **A meteor shower's "Go" aims at the wrong part of the sky** (`index.html` lines 2214 to 2217, sure): the button changes the date to the peak night at 02:30, then works out where the radiant is. But the sky clock (`lstDeg`, set in `recomputeFrame`, line 451) is only updated at the next drawing, so the aim is worked out for the old date and time. The view turns to where the radiant was before the jump, and the radiant can be off the screen while the message says "radiant marked". **Fix:** add `recomputeFrame();` right after the `setDateParts(...)` call on line 2214.
3. **Clearing the Time box breaks the sky** (`index.html` lines 2191 to 2194, sure): if the time box is emptied (the Clear or Reset button of a phone's time picker, or Backspace on a desktop), `h` and `mi` are not numbers and the date becomes invalid. With "Sun, Moon and planets" on (the default), the next drawing then stops with an error at the Sun's glow (line 1139, `createRadialGradient` does not take a not-a-number), and because the drawing loop only asks for its next turn after a drawing ends (lines 1337 and 1338), the loop stops for good: the sky freezes and no longer answers drags or taps until the page is reloaded. With that layer off, the sky goes blank instead and the top strip shows "undefined NaN", and the Date and Year boxes stop working because they build on the broken date; then only "Now" or "Live" brings it back. Traced by reading, not run. **Fix:** on line 2193 leave early when the value is empty: `if (isNaN(h) || isNaN(mi)) return;`.
4. **A tap can pick something that is no longer there** (`index.html` lines 1096 to 1099 and 1131 to 1133, sure): the screen spot of a deep-sky object or a planet is stored when it is drawn, and never cleared when it is not drawn. After changing view, place, date or the faintest-star slider, a tap on an empty spot can open the card for an object that was there before, and a ring is drawn around nothing (lines 1015, 1016, 1398 to 1407). For planets it lasts up to a minute; for deep-sky objects until they are drawn again. **Fix:** clear the spot first inside each loop: `d.px = null;` as the first line of the loop on line 1096, and `b.px = null;` as the first line of the loop on line 1131.
5. **Wrong Moon phase words** (`index.html` line 1545, sure): the word is picked from how much of the Moon is lit, with these limits: under 24% "crescent", 24 to 28% "quarter", everything from 28 to 98% "gibbous". So a Moon that is 35% lit reads "waxing gibbous" (it is a crescent) and a half Moon reads "gibbous" (it is a quarter). **Fix:** change the limits only: `k<0.02?'new':k<0.45?'crescent':k<0.55?'quarter':k<0.98?'gibbous':'full'`.
6. **The Date box is empty for years 1 to 999** (`index.html` line 1677, sure): a date box only takes a 4-digit year. After "Set the sky to AD 150" (or AD 100, 600, 800, 900, 964) the code writes "150-07-15", the browser throws it away, and the Date box shows nothing. The sky itself is right. **Fix:** pad the year: `String(d.getFullYear()).padStart(4,'0')` in place of `d.getFullYear()` on line 1677.
7. **One deep-sky object is in the wrong place** (`index.html` line 306, sure): the row `"M 4"` has RA 83.82 (the same number as the "M 42" row next to it in the source list). The real M4 is the other row, `"M4"` at RA -114.1, same Dec. So a globular cluster named "M 4" is drawn where there is none, in the southern winter sky below Orion. **Fix:** delete that one row (`[83.82,-26.533,5.4,"globular cluster","M 4","","M 4","26.3"],`). The correct M4 stays.
8. **Nine deep-sky objects are in the list twice** (`index.html` line 306, possible, needs Lane): M45, M44, M7, M31, M42, M6, M8, M33 and M16 each have a second row written with a space ("M 45" and so on) at almost the same spot. Each is drawn twice with two names on top of each other, the card offers both, and the Layers tab counts 140 objects where 130 are different. Whether to drop the nine extra rows is Lane's call: it changes the number shown and which name appears. **Fix (if wanted):** delete the nine rows whose name has the space.
9. **Quiet meteor showers are not dimmed** (`index.html` line 1730, sure): the list uses the colour `var(--parch-dim)`, which is not defined anywhere (the dim colour is `--dim`, line 27). The browser drops it, so showers that are not active show in the plain text colour instead of the dim one. **Fix:** write `var(--dim)` on line 1730.
10. **The "My constellations" switch is not remembered** (`index.html` lines 1269 to 1271, possible): every other switch is in the saved list `PREF_KEYS`; `showMine` is not. Turned off, it is back on at the next open. It may be on purpose, so that your own figures never stay hidden. **Fix (if it is a slip):** add `'showMine'` to the list on line 1271.
11. **No tab icon** (`index.html` lines 12 and 13, possible): `favicon-32.png` is in the folder but no line in the page links it, so a desktop browser tab shows no icon. The sister app Oil Wheel links its copy. **Fix:** add `<link rel="icon" type="image/png" sizes="32x32" href="favicon-32.png">` after line 13.

### Could not be proven by reading

- The culture list (lines 1745 to 1747): the style sheet has a rule for a wrapper `.cult .ct` (line 159) that the page never makes, so the count, the name and the short description sit side by side in one row. Whether the description was meant to sit under the name cannot be told from the code. Changing it would change the look, so it is left for Lane.
- Compass and tilt signs on real phones (lines 1871 to 1885 and 1934 to 1981) cannot be checked without a phone. The maths was read and each step is consistent with the comments.
- "Align on a bright object" (lines 2169 to 2174) still shows the crosshair if motion access is refused. Aligning then saves an offset taken from a hand-dragged view. "Clear manual alignment" undoes it.
- After the Date, Time or Year box is changed, the "Live" chip stays lit until the panel is opened again (the chips are only re-marked on a chip tap, line 2209). The sky itself is right.
- The tour says picking a culture "will offer to wind the date back" (line 1998). The offer exists for 12 of the 20 cultures (line 1665); Navajo and Maori, both named in that sentence, have none.
- 17 of the 11,157 star numbers used by the culture figures are not in the star list. The code skips them (lines 955 and 968), so a few figures miss a line. Which ones matter cannot be told without the source data.

### Leftovers (no effect for the person using the app)

- Line 320: `'use strict';` comes after other code, so it does nothing.
- Line 1306: `MODE_NAME` is never used.
- Line 426 and 1725: `S.compassAcc` is never set, so the "compass ±" text never shows. Line 427, 1840, 1884: `S.headSeen` is set and never read.
- Line 1202: `sh.px`, `sh.py`, `sh.act` are stored and never read. Line 1195: the `jd` argument is not used.
- Line 716: `-12.7+0.026*0`. Line 1545: the same word "gibbous" twice in a row (see problem 5).
- Line 1270: `fov` is saved and loaded but nothing ever changes it.
- Line 1519: the minutes of a declination can round to 60 (for example `+12° 60'`).
- `apple-touch-icon.png` is kept by the service worker but the page uses `icon-192.png` as its Apple icon (line 13). Both work.
- README line 147 asks for a credits screen; the app has none (the Layers tab names the HYG catalogue in one sentence).
- No `console.log`, no commented-out code blocks, no duplicate functions, no "TODO" or "coming soon".

### Checked and fine

- Loads: one script block and one style block, both closed. The only outside files are the Google fonts, loaded without blocking, with a `noscript` fallback.
- Script errors: every function called exists. All 53 ids the code asks for exist. Everything the start-up code needs is defined before it runs (the start-up is the last block, lines 2658 to 2681).
- Saving: all 6 kinds of key are written and read back with the same names (`atlas:mine` 1282/1273, `atlas:prefs` 1287/1275, `atlas:author` 2246/2660, `atlas:seen` 2295/2662, `atlas:tour` 2018/2676, `gal:…` 2099/2074 and 2078). Every `JSON.parse` sits inside try/catch with a fallback. No other app in the repo uses these key names.
- Phone: viewport tag present; the sky uses pointer events (touch and mouse); `touch-action:none` on the sky; panels are full width; no fixed width wider than a phone.
- The Supabase calls (lines 2068 and 2093) only run when both settings on line 313 are filled. They are blank.
- Names typed by a person (constellation name, author) are escaped before they go into the page (lines 2114, 2120, 2128, 2129).
- The word "brain" is not in any visible text, in the data lines, or in the two notes files.
- Tour: 7 steps (lines 1988 to 2003), spotlight plus text box, Skip and Next/Done, replay from the Sky tab. Every step's target exists.
- README numbers match the data: 10,109 stars, 1,378 figures, 20 cultures.

### Checker flags that turned out fine

- "inline handlers: 1; different functions they call: 0": the `onload` on the font link (line 21) only switches the style sheet on. No function is needed.
- "fetch( calls: 2": both are the optional Supabase gallery, off while the settings are blank.
- "serviceWorker: 2": the check and the register call on lines 296 and 298; `sw.js` exists.
- "JSON.parse on lines 1273, 1276, 2072, 2079": all four are inside try/catch.
- "touch events: 0, mouse events: 0": the sky uses pointer events, which cover both.
- "fixed widths of 480px or more: 2": both are `@media (min-width:720px)` rules, not widths.
- "user-scalable=no": on purpose; the app does its own pinch zoom.
- "written/read l:k": the storage goes through one small helper (lines 1246 to 1265); the real key names are listed above.

## After the fix (2026-12-23)

- **Status:** minor problems (only the items left for Lane remain; no known fault that stops anything working).
- **Fixed (10):** problem 1 (`sw.js` line 29, deletes only its own `star-atlas-` caches), 2 (`recomputeFrame();` line 2219), 3 (empty Time box guard, line 2196), 4 (`px` cleared, lines 1098 and 1134), 5 (Moon phase limits, line 1548), 6 (year padded, line 1680), 7 (bad "M 4" row deleted, line 307; the Layers count now reads 139), 9 (`var(--dim)`, line 1733), 10 (`showMine` saved, line 1274), 11 (tab icon link, line 14).
- **Checked against:** Moon words against the lit fraction (1 - cos(angle))/2 in python; M4 against its known place (RA 16h 23m 35s = 245.9 degrees, Dec -26.5) and M42 (RA 83.82 degrees).
- **Service worker:** cache name left at `star-atlas-v7`. The page is network first (README lines 98 to 105), so installed copies get the new page when next opened online.
- **Left:** problem 8 (nine duplicate deep-sky rows) needs Lane. Everything under "Could not be proven by reading" is unchanged. The leftovers list is unchanged (none removed: all harmless, and the "gibbous twice" one went away with problem 5).
- **Tests:** `fleet_check.py`: 1 of 1 script blocks parse clean, 0 tag problems, `favicon-32.png` exists; `--js sw.js` ok. `fleet_run.py` at 390 and at 1280x800: 0 errors, same as the untouched original (0 and 0). The fixes were checked by reading and by python, not by tapping in a browser.
- **History:** `docs/fleet/history/star-atlas-pwa/` (ORIGINAL.md, original/index.html, original/sw.js, CHANGELOG.md).
