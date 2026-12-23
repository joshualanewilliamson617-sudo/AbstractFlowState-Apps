## Burn-Out

- **Path:** `Burn-Out.html`
- **Status:** clean
- **Read:** 1,323 lines in the file. `diff Burn-Out.html burn-out-pwa/index.html` was run first. 1,322 lines are the same, character for character, as lines of the installable twin, which was already read in full (see `burn-out-pwa.report.md`); as told, those were not read a second time. The one line that differs is line 1, and it was read: it is the same as the twin's line 1 with `</head><body>` added at the end. No line exists only in this file. The twin has 41 extra lines this file does not have (all install parts).
  - Line map, made with python (`difflib`), twin line to this file's line: 2 to 2; 15 and 16 to 3 and 4; 18 to 97 become 5 to 84; 102 to 263 become 85 to 246; 265 to 1338 become 247 to 1320; 1362 to 1364 become 1321 to 1323.
  - Nothing stepped over. No line is longer than 530 characters.
- **Script check:** pass. `fleet_check.py Burn-Out.html`: 1 of 1 script blocks parse clean, 0 tag problems, 57 ids asked for and 0 missing, no id used twice.
- **Controls checked:** 47 on-screen controls (34 buttons in the page, 1 name box, 12 key boxes built by the Controls screen), plus the keys (6 re-mappable actions with 2 keys each, Space to hop, Enter / Space to start, retry and resume, Esc to resume or close a screen or cancel a key change, Delete / Backspace to clear a key box, Enter / Esc to leave the name box), plus touch (swipe in 4 directions on the road, press and hold on the 4 phone buttons). This is the twin's count less its INSTALL AS APP button, which this file does not have. All carried over from the twin's check of the same lines: every one has real code behind it. 4 of the 34 buttons are the desktop D-pad, which is wired but never shown, on purpose (CSS comment at line 68).

### Problems

None found.

- The twin's one problem (its service worker deletes the other apps' offline copies) is in `burn-out-pwa/sw.js`. This file has no service worker, so it does not apply here.
- Any fix made to game code in one copy has to be made in the other, because the game lines are the same.

### Leftovers (no effect for the person using the app)

Carried over from the twin, with this file's line numbers:

- Lines 1291 to 1305: `placeFwd`, with `fwd`, `lrPad`, `fx`, `fy`, is never called. It is from an older layout where the forward button followed the car.
- Lines 204 to 210, with CSS lines 63 to 69, 87 and 164, and the key light-up code on lines 804 and 805: the desktop D-pad is kept in the page but line 69 hides it for good. The comment on line 68 says this is on purpose.
- Line 200: the hint text typed in the page ("TAP = FORWARD · SWIPE TO TURN") is old; the script replaces it at start (lines 635 to 647), so the old words are not seen in normal use.
- Lines 1316 to 1319: the test hook `window.__BO`. The comment on line 1315 says it is for the self-test. The `god` switch can only be set through it.
- Line 902: one `console.warn`, printed at most once, only if two cars ever overlap (a self-check). No `console.log`.
- No commented-out code blocks, no duplicate functions, no "TODO" or "coming soon".

### Only in this file

- Line 1 ends with `</head><body>`, so the title (line 2), the two Google Fonts links (lines 3 and 4) and the main style block (line 5 on) sit inside the body, not the head. Browsers still use all of them, so the tab title, fonts and look are the same. The twin closes the head on its line 17, after them. Not a problem; noted because it is the only difference in this file's own text.
- No `theme-color`, description or Apple meta tags, no manifest, no icons. On purpose: those are the install parts.

### Checked and fine

- Loads: one script block and two style blocks, all closed. The only outside file is the Google Fonts stylesheet (lines 3 and 4); the game runs without it. No path points at this laptop and no local file is linked.
- Script errors (from the twin, same lines): every function called exists. Variables declared lower in the file (`lastHud` line 1265, `last` line 1306, `FONT_DISPLAY` line 1063) are only used by code that runs after the whole script has loaded.
- Saving: `burnout-profile` (line 351), `burnout-scores` (lines 357, 868) and `burnout-keys` (lines 615, 620) are each written and read back through `load` / `save` (lines 349, 350), which have try/catch and a fallback. `crosstown-best` is read at line 356 and written at line 860, both inside try/catch. The `JSON.parse` at line 692 only copies the built-in default keys.
- Phone: viewport tag present; touch and pointer events on the road and the phone buttons; no fixed width of 480 px or more; 16 screen-size rules.
- The word "brain" is not in the file (python and Grep search of this file).
- Tour: the app has none.

### Checker flags that turned out fine

- Line 214 `<button id="backBtn">` "id never appears in any script": it is wired by its class `.pad-btn` and `data-dir="down"` at lines 787 to 800.
- `JSON.parse` on lines 349 and 692: line 349 is inside try/catch with a fallback; line 692 parses text the app just made from its own defaults.
- Web links: Google Fonts only.
