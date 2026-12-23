## The Root Field · Ant Colony

- **Path:** `root-field-colony/root-field-colony-latest.html`
- **Status:** minor problems
- **Read:** 2,143 of 2,144 lines, with the Read tool, top to bottom (lines 1 to 338 and 340 to 2144). `README.txt` (55 lines) was read too.
  - Stepped over: line 339 (603,352 characters). It is the three.js r128 library. Checked with python: it is the same text, character for character, as `Earth-Scope/lib/three-r128.min.js` after that file's 5-line licence comment (all 603,352 characters match). Lines 334 to 338 are the licence comment for it.
  - The 13 `-backup.html` files were not tested, as asked. Only their storage key names were listed with one python search (see problem 11).
- **Script check:** pass. `fleet_check.py`: 3 of 3 script blocks parse clean, 0 tag problems, 93 ids asked for and 0 missing, no id used twice.
- **Controls checked:** 46 fixed controls in the page (45 buttons and the save name box) and about 60 kinds of controls built while the app runs (speed, habits, map sizes, session cards, colony cards, battle cards, nest menu, nest view box, challenges, saves, log, crash box), plus the canvas gestures (tap, double tap, drag, Shift or right-button drag, wheel, pinch, two-finger slide) and 2 keys (Enter, Escape). Every one has real code behind it and none points at a missing function. The problems below are about what some of them do in special cases.

### How the video and the log are saved (asked for)

- **Log:** kept in memory (up to 20,000 rows) and written to localStorage key `rootfield-log` once a minute (last 6,000 rows, line 1487). "Copy CSV" uses the clipboard and falls back to a selected text box. "Download CSV" and the video both go through `downloadBlob` (line 1491): a plain link with `download` made from a blob. No `window.claude` and no `window.storage` anywhere in the file (python search of every line but 339).
- **Video:** `canvas.captureStream(30)` and `MediaRecorder` (lines 1493 to 1502), webm (vp9, vp8) or mp4, 6 Mbit/s. Nothing is stored; the file is made when you press Stop.
- **On the plain GitHub page both work** in Chrome, Edge, Firefox and Safari, because a blob download link needs no host feature. The on-screen note "Downloads may be blocked inside the published page; the offline file always saves" is about the Claude preview, not GitHub. Not run here (no browser allowed), traced by reading.
- If the browser has no `MediaRecorder` the button says so and does nothing else (line 1494).

### Problems

1. **"Saved" message shows the wrong colony count** (line 1669, sure): `'<small>'+(snap.cols||[]).length+1+' colonies'` glues the numbers as text. With no AI colonies it says "01 colonies", with 2 it says "21 colonies". **Fix:** put it in brackets, `((snap.cols||[]).length+1)`, as line 1691 already does.
2. **The Smoothness test moves your nest and your food** (lines 1710 to 1722 with `setField` lines 875 to 878, sure): the test switches to every map size, starting with 12 m. `setField` pulls your nest inside the smaller map (to within 5 m of the center) and pushes every food pile inside it. At the end only the map size is put back. So on a bigger map a nest placed away from the center ends up near the center, and all the food sits in a 12 m square. The note says it "puts your map back". **Fix:** remember `NX`, `NZ` and each food pile's `x`, `z` before the test and put them back after (`moveNest(x,z)` for the nest).
3. **Picking a map size in New session and then Cancel does the same** (line 1351 and line 1392, sure): the size buttons in the builder change the live map at once. Cancel puts the size back, but the nest and food have already been pulled in, as in problem 2. **Fix:** same as 2: keep the nest and food positions in `setupOrig` and put them back in `closeSession(true)`.
4. **The Best Nest Wins "Map" buttons resize the game you are playing** (line 1558, sure): tapping a map size on the battle setup tab calls `setField` on the live world, before any battle is started, and nothing puts it back when the panel is closed. **Fix:** remember the size when the tab opens and put it back on Close if no battle was started (the session builder already works this way).
5. **A smaller map leaves the other colonies and predators off the ground** (lines 875 to 878, sure): `setField` moves your nest and the food inside the new size but not the AI nests (`S.cols[i].x`, `.z`) or the predators. After going from 1 km to 12 m, their nests stay hundreds of metres outside the map and their ants pile up on the map edge. **Fix:** in `setField` also clamp each colony with `clampF(c.x,6)`, `clampF(c.z,6)` and each predator with `clampF(p.x,4)`, `clampF(p.z,4)`.
6. **Buttons for a colony that has just died break the screen or act on your own colony** (lines 1450, 1451, 1460 to 1465, 1706, sure, only when a colony is wiped out or removed while its card is on screen): the Controls tab is not redrawn when a colony dies (line 1597 only updates the ant count). On the dead colony's card, Size, Nest, Pace, Side or Remove throws an error (`c` is null), and the crash box "Something broke while running" then covers the whole app with no way to close it but reloading. Hunt, Move nest and Dig a new layout on that card act on YOUR colony instead. The same error can happen with "Move <colony>" in the Map panel (line 1706). **Fix:** at the top of `colSet` and `colAct` add `if(id!=null&&id!=='you'&&!c){renderControls();return}`, and in line 1706 skip when `colById(k)` is null.
7. **Starting a battle or loading a saved map during a timed run loses a colony** (lines 1568 and 1690 with lines 542 and 2004, sure, needs Lane): a run parks the main colony in `rootfield-idle-backup`. Start battle and Load both swap the world without ending the run, so the parked colony stays in storage. Then (a) on the next reload line 542 sees "no run but a parked colony" and replaces the battle or loaded map with the parked colony, and (b) if another run is started first, line 2004 overwrites the parked main colony with the battle world, and the main colony is gone for good. **Fix (pick one):** block Start battle and Load while a run is on, with a message "finish or give up the run first"; or bring the parked colony back first and ask before replacing it.
8. **A run that ends just before the page is closed gets stuck** (lines 2014 to 2017, sure, needs a close or reload inside about 4 seconds): `endRun` marks the run done and brings the main colony back 4.2 seconds later. If the page is closed in that gap, the save still has the finished run. After reopening, nothing ends it (line 2022 skips done runs), "Give up" does nothing (line 2014 returns), and the main colony stays parked until "↺ Restart run" and then "Give up" are pressed. **Fix:** at start, after loading, `if(S.run&&S.run.done)restoreParked()` (once the functions exist, for example next to line 2050).
9. **Timed runs can be won with the Size buttons** (line 1451, sure): during a run the Colonies panel still lets you set your colony to 50,000 or 500,000 ants. Sprint, Scout's honor, Rationed, Gauntlet and Roomba storm then end at once as a win and the time is saved as the best. The eating habit is locked during a run (line 1452) but the size is not. **Fix:** in `colSet`, `if(what==='size'&&you&&curRun()){toast('<b>Locked for this run</b>');return}`.
10. **The last minute of the run log is lost on a reload** (line 1487, sure, small): the log is only written to storage once a minute and not when the page is left, so up to 6 samples are lost although the text says "Kept through reloads". **Fix:** also write it in the `pagehide` handler (line 831).
11. **All 14 files in the folder share one saved colony on the live site** (line 376 and README, sure for the sharing, possible for damage, needs Lane): every backup file uses the same storage keys (`rootfield-antfarm-v2`, `rootfield-records`, `rootfield-idle-backup`, and `rootfield-ui` from v5 on; python search). On the live site all of them are one web address, so opening an old backup page loads and re-saves the newest colony with older code. README.txt says "Each HTML file keeps its own saved colony in your browser", which is only true for separate browsers. Unclear from this file alone what the older code does to a newer save (the backups were not read). **Fix (pick one):** correct the README line; or give each backup file its own key names.
12. **Speed row is cut off on a phone** (CSS line 76 and HTML line 229, possible): the 9 speed buttons sit in one row that cannot wrap and hides what does not fit. By the font sizes it needs about 368 px and a 390 px phone leaves about 338 px, so the 256× button (and part of 183× on narrower phones) is cut off. Could not be measured without a browser. **Fix:** add the class `wrap` to `#speedSet` (the rule `.speedset.wrap` on line 146 already exists).
13. **Side buttons run off a short, wide screen** (CSS line 37, possible): on a phone held sideways (wider than 700 px, about 360 px tall) the phone rules do not apply and the 9 side buttons need about 460 px, so the top ones are off the screen. **Fix:** add `@media(max-height:480px){.controls{gap:3px;top:50%;transform:translateY(-50%)}.icon-btn{width:32px;height:32px;font-size:13px}}`.
14. **Coming back to a hidden tab at a high speed can freeze the page** (line 2064, possible): time in a hidden tab is replayed in 1-second steps times the speed, up to a full day. One hour away at 256× is about 920,000 steps in one frame. The reload catch-up (line 826) caps itself at 40,000 steps; this one does not. **Fix:** use the same cap: `var sd=Math.max(simT>5?1:.1,simT/40000)` as the step size.
15. **Recorded video is black where the page is light** (lines 841, 842 and 1495, possible): the 3D canvas is see-through and the page colour shows behind it. A recording only has the canvas, so in light mode everything outside the ground (and the whole ground when see-through is on) comes out black. Could not be confirmed without a browser. **Fix:** while recording, `renderer.setClearColor(new THREE.Color(css('--bg')),1)` and set it back to `(0,0)` on stop.
16. **"Coming next" line in the Map panel** (line 283, sure, needs Lane): "Coming next on the Map: rocks and water ants walk around, and shaping hills." Nothing in the code builds these. **Fix (pick one):** take the line out, or keep it as a promise.

### Leftovers (no effect for the person using the app)

- Line 540: `applySpawn` at start, for a save that still holds `spawnOnLoad`. `loadState` (line 1971) always removes that field before its final save, so this line is not reached in normal use. If it ever were reached with a rival asked for, it would fail, because `AI_STYLES` (line 555) is not set yet.
- Lines 466 and 502: `oldSpawnRival` and `oldSpawnPred` are never called.
- Line 829: `leaveAndReload` is never called, so `LEAVING` (line 827) is never set.
- Line 1326: `startPlacing` is never called. Because of that the "rival" branch in line 1177 and `moveRival` (line 1324) cannot be reached.
- Line 1282: `syncStyle` is an empty function (still called on line 1976).
- Line 1289: `toastEl` and the `#toast` box (HTML line 314, CSS lines 91 to 94) are not used; messages go to the notice line in the menu.
- Line 857 `WORLD` and line 931 `turnLen` are set and never used. Lines 1898 and 1929: `Pd` is set and never used.
- Lines 1765, 1766, 1768: `predDisc`, `predEdge`, `predTag` are made and then always hidden (line 1913); predators are drawn from the pool on line 1769.
- Lines 516 to 532, 1764, 1776 to 1791, 1899 to 1911: the old single "rival" (one red ring and red dots). It only runs for a very old save or backup that has `rival.on`; line 561 turns such a save into a normal AI colony at start, but a pasted old backup loaded through `loadState` can still use this path.
- Line 1476: `if(!(S.battle&&S.battle.out)||true)` is always true.
- Line 383: a doubled `;;`.
- Line 2135: the test hook `window.__colony` (add a colony, read ant stats, step the colony). Left in on purpose for self-tests.
- No `console.log` in the app's own code (the checker's 5 are inside three.js on line 339). No commented-out blocks, no duplicate function names, no "TODO".

### Checked and fine

- Loads: 3 script blocks and 1 style block, all closed. The only outside file is the Google Fonts stylesheet (line 8). No path points at this laptop.
- Script errors: the catch-up at line 826 runs the colony forward before the 3D code is set up. Every function it can reach was traced (`hazards`, `predStep`, `aiStep`, `aiThink`, `queenMove` for AI colonies, `fightsAndTeams`, `huntUpdate`, `battleRules`, `save`) and each only uses things that already exist at that point (`nestFloodFrac` and `huntUpdate` check first).
- Saving: every key is read inside try/catch with a fallback (lines 322, 378, 448, 542, 853, 1480, 1661, 1724). The main save is only used if it has a number for `pop`. Pasted backups are checked the same way (line 1699).
- Phone and desktop: viewport tag present; touch events (tap, drag, pinch, two-finger slide) and pointer events for mouse and pen; wheel zoom; no fixed width of 480 px or more; sheets scroll.
- The word "brain" is not in the file.
- No price, payment, login or outside AI or API call. The `fetch` and `XMLHttpRequest` calls the checker counted are inside three.js; the app's own code never calls them.

### Checker flags that turned out fine

- "written but never read: 'rootfield-antfarm-v2'" (line 329): it is the same key as `KEY` (line 376), read on line 378. The crash box writes it by name.
- "fetch( calls: 2, XMLHttpRequest: 1" and "web hosts: http://www.w3.org x4": all inside the three.js library on line 339 (loaders the app does not use, and SVG/XML namespace names).
- "console.log 5, console.warn 339, console.error 111": all inside three.js on line 339.
- `JSON.parse` on lines 378, 448, 542, 1480, 1661, 1699, 1724, 2010: each is inside try/catch. Lines 1666 and 1690 parse text the app has just made with `JSON.stringify`.
- "showSaveFilePicker/download links: 1": the plain download link in `downloadBlob` (line 1491).
- "user-scalable=no": on purpose; the canvas has its own pinch zoom.

## After the fix (2026-12-23)

- **Status:** minor problems (was: minor problems). 12 of the 13 problems that did not need Lane are fixed; 1 could not be proven; 3 wait for Lane.
- **Fixed (line numbers in the fixed file):**
  1. "Saved" message colony count (line 1685).
  2. Smoothness test puts the nest, food, colonies and predators back (lines 1728, 1730; helpers `fieldKeep` / `fieldBack` lines 885 to 891).
  3. New session: map size then Cancel puts everything back (lines 1362, 1403).
  4. Best Nest Wins "Map" buttons: the tried size is put back on Close, on a tap outside, or on another tab, when no battle was started (lines 1555 to 1556, 1574, 1582, 1596, 1599, 1600).
  5. `setField` also pulls colonies and predators inside a smaller map (lines 880 to 882). Predators use 2 units from the edge (the edge they already bounce on) and not 4, so no predator of an existing save is moved on load.
  6. Buttons for a colony that is gone only redraw (lines 1462, 1474, 1722).
  8. A run already marked done at start brings the parked colony back (line 2151); the start message timer checks the run is still on (line 2067; without this the fix itself broke the page, found by test).
  9. Size on your own card is locked during a timed run (line 1463).
  10. The run log is also written when the page is left (line 1502).
  12. Speed row may wrap on phones only (line 189). The report's fix (class `wrap`) also moved the 256× button to a second row on desktop, so the rule was put in the phone block instead.
  13. Side buttons fit a short, wide screen (line 195).
  14. Hidden-tab catch-up capped at 40,000 steps (line 2081).
- **Not fixed:** 15 (black video in light mode): could not be proven; the no-window browser did not play the captured stream.
- **Left for Lane:** 7 (battle or load during a timed run), 11 (backups share storage keys), 16 ("Coming next" line). New question: Size on enemy cards is still open during a run.
- **Leftovers:** none removed.
- **Tests (temp copies, deleted after):**
  - Save and load: a world with 2 AI colonies, 1 predator, 1 food pile and a saved map "T1" was made with the ORIGINAL file. Both stored texts (`rootfield-antfarm-v2`, `rootfield-saves`) were put into the FIXED file's storage. At start the nest, map, colonies, predator and food matched the save and no saved field was missing. Loading "T1" from the Map panel gave a world equal to the save in every saved field. The original file gave the very same result on the same test. (The save's time stamp was set to "now" in both runs so the away-time replay did not blur the comparison.)
  - Fix tests in the fixed file: 1 ("3 colonies"), 5 (colony at 3000 pulled to 54, predator to 58), 2/3/4 (positions equal before and after, also after switching tab), 6 (no error, own colony untouched), 9 (locked in a run, free outside), 10 (log stored on pagehide), 14 (one hour at 256× ran 40,000 steps), 8 (original: run stays stuck; fixed: parked colony of 777 ants is back, run gone, parked copy removed).
  - Sizes measured in a frame: 390 x 800 before: speed row ends at 397 px; after: 363 px in two rows. 800 x 360 before: side buttons start at -65 px; after: 42 px to 319 px. 1280 x 800: unchanged.
  - The Smoothness test itself (about 31 seconds) was not run end to end; its restore uses the same helper tested above.
- **Checker:** `fleet_check.py`: 3 of 3 script blocks parse clean, 0 tag problems, 0 missing ids (same as the original).
- **Run:** `fleet_run.py` at 390 x 800 and 1280 x 800: 0 errors, 63 buttons, 1 canvas (same as the original: 0 errors both).
