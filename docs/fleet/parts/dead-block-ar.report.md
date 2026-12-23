## Dead Block AR

- **Path:** `Dead-Block-AR.html`
- **Status:** minor problems
- **Read:** all 1,927 lines, with the Read tool, in six pieces. Nothing stepped over. No line is longer than 3,000 characters (checked first with python). There are no data blobs: every texture, model and sound is made by code, and that code was read.
- **Script check:** pass. `fleet_check.py Dead-Block-AR.html`: 1 of 1 inline script blocks parse clean, 0 tag problems, no id used twice. The app uses its own `$('#id')` helper, which the checker does not follow, so ids were checked with a python pass: every id the script asks for exists in the page.
- **Controls checked:** 41 fixed ones in the page (31 buttons, 5 sliders, 1 tick box, 3 drop-downs, 1 fold-out), 21 built by script (7 weapon buttons, 14 key-binding boxes), 3 touch zones (move stick, aim stick, swipe-look), about 28 keys and mouse inputs (14 bindable actions, 4 arrows, 1 to 7, P, Esc through mouse lock, wheel, mouse look, Esc to cancel a rebind) and 13 controller inputs. All have working code behind them. Two of the four small top-right buttons cannot be reached with the mouse in normal desktop play (problem 1).
- **Goals traced:** every mode can be played to its end. Endless/Hardcore: sector goes up at 12 + 6 × sector kills (line 1352). Timed: the clock reaching zero ends the run as "SURVIVED" and saves the score (line 1504). Waves: a wave ends when its count is spawned and none are alive (line 1503); zombies that wander more than 95 m away are removed, so a lost one cannot hold a wave open (line 1529). Supply: drops are put on a road, within reach in the time given (lines 1285 to 1290). Boss: all five weak spots can be destroyed (the BACK spot is blocked by the body from the front, but shots from the side, melee at close range (line 1371, no line-of-sight test) and car explosions (line 1162) reach it); the wave then clears (lines 1239, 1503). Game over leads to REDEPLOY or MAIN MENU, both work (lines 1892, 1914).

### Problems

1. **Sound and quality buttons cannot be clicked on a desktop** (lines 68, 53, 1795, sure): while playing, the mouse is locked for looking, so it cannot click the four small top-right buttons. Pressing Esc frees the mouse but opens the PAUSED screen at once, and every overlay (`.ov`, z-index 6) sits on top of the buttons (`#tools`, z-index 4). LIGHT has the F key and pause has Esc/P, but SND (sound on/off) and LO/MED/HI (quality) have no key, so a desktop player has no normal way to mute the game or lower the quality. On a phone the buttons work. **Fix:** in the CSS make the buttons sit above the overlays on desktop: `body:not(.touch) #tools{z-index:7}`. They are then clickable on the pause screen. No look or feature changes.
2. **Pressing P while CONTROLS or AIM SETTINGS is open restarts the game behind the screen** (lines 1852, 1792/1793, 1891, 1912, sure): pause, open CONTROLS, press P: `setPause(false)` puts the game back in play while the settings screen still covers it, so zombies attack unseen. Pressing DONE then shows the PAUSED card again although the game is running, and its RESUME button does nothing (state is already "play"). Pressing P again, or Esc when the mouse is locked, recovers. **Fix:** in the key handler at line 1852 only toggle pause when both screens are closed: `if(e.code==='KeyP'&&!bound&&$('#controls').hidden&&$('#settings').hidden)setPause(state==='play');`.
3. **Boss Challenge also levels up by kill count** (line 1352, possible, needs Lane): the kill-count "sector up" is switched off for Horde Waves and Supply Run but not for Boss Challenge. Kills are never reset between waves, so in boss mode a "SECTOR n" banner, +20 vitals, ammo and bonus score fire in the middle of waves (first at the 24th kill, the end of wave 2), and the sector number (zombie strength) jumps ahead of the wave until the next wave resets it. It may be meant as a bonus. **Fix:** Lane's choice: (a) add `&&G.mode!=='boss'` to the test on line 1352 so boss mode behaves like Horde Waves, or (b) leave it.
4. **Objectives box shows "REACH SECTOR n" in every mode** (line 1715, possible): the third line of the OBJECTIVES box always reads "◇ REACH SECTOR <sector+1>" (unless a teleporter is near), also in Horde Waves, Boss, Supply Run and Timed, where the goal is a wave, a boss, a drop or the clock. The first line of the box is right for each mode. **Fix:** on line 1715 pick the words by mode, for example "REACH WAVE n+1" for waves and boss, "REACH DROP n+1" for supply, "SURVIVE THE CLOCK" for timed, and keep the sector words for endless and hardcore.
5. **A teleporter can lose a Supply Run** (lines 1396 to 1401 and 1290, possible, needs Lane): teleporter pads sit in the middle of every third crossroads, the same road lines the drops are on. Stepping on one warps the player 120 m or up to several hundred metres away; the drop stays where it was and its timer keeps running, so the drop is usually missed and the run ends. The game never warns about this. **Fix:** Lane's choice: (a) after a teleport in supply mode call `placeDrop()` so a new drop is marked near the new spot, (b) switch the pads off in supply mode, or (c) leave it as a hazard.
6. **A damaged quality setting stops the game from starting** (line 283, possible): `deadblock.q` is read with `clamp(+s,0,2)`. A value that is not 0, 1 or 2 (for example text, or 1.5) gives no quality row, and `applyQuality` (line 818) then fails, so the page stays on "BUILDING STREETS…". The game itself only ever writes 0, 1 or 2, so this needs outside damage to the saved value. **Fix:** `if(s!==null&&[0,1,2].includes(+s))Q=+s;`.
7. **Timers keep running while paused** (line 1164, possible): a second car set off by an explosion blows up 250 ms later through `setTimeout`, even if the game was paused in between. If that blast kills the player, the game-over screen opens under the PAUSED card and RESUME does nothing (QUIT TO MAIN MENU still works). Needs a pause inside a quarter second; could not be proven by reading alone. **Fix:** in the timer on line 1164 skip when the run changed or is not in play: `setTimeout(()=>{if(state==='play')damageCar(o,90,null)},250)` (or keep a small list and count it down in `updateEnv`).
8. **No doctype and no charset line** (line 1, possible): the file starts straight at the viewport tag, with no `<!DOCTYPE html>`, `<html>`, `<head>`, `<body>` or `<meta charset>`. GitHub sends the page as UTF-8, so it shows right there. Opened from a folder on a computer, a browser may guess the wrong letter set and show the 103 special signs (· … × ∞ ◆ ◇ arrows) as garbage; the page also runs in the browser's old "quirks" layout mode. **Fix:** add `<!DOCTYPE html><meta charset="utf-8">` as the first line. Nothing else changes.
9. **Fire button and move stick overlap on very narrow phones** (lines 76, 92, 136, possible): the fire button's left edge is 230 px from the right side and the move stick ends 132 px from the left, so on screens narrower than about 362 px they overlap (by about 42 px at 320 px wide). A thumb on the overlap fires instead of moving. Fine at 375 px and wider. **Fix:** on small screens pull the button in, for example inside the `@media (max-width:480px)` rule: `#fireBtn{right:calc(max(14px,env(safe-area-inset-right,0px)) + 126px);width:72px;height:72px}`.
10. **"ESC" is listed as Pause but only works through mouse lock** (lines 186, 1795, possible): there is no Escape key handler; Esc pauses only because it ends mouse lock. If the browser refused the lock (for example right after RESUME), Esc does nothing. P always pauses but is not listed. **Fix:** in the key handler add `if(e.code==='Escape'&&state==='play')setPause(true);`, and change the help text to "F · ESC / P".

### Leftovers (no effect for the person playing)

- Line 1108/1110: `best` is read from `deadblock.best` at start and never used (the best score is read again by `saveBest`, line 1777). `input`, also line 1108, is never used.
- Lines 1107, 1738, 1803: `fireLock` is only ever set to false, so the "FIRE LOCK" tag can never show. `aim.fire` (1812, 1839) and `aim.lastTap` (1107, 1803) are set and never read; the CSS for `#aim.fire` (lines 83 to 85) is never used.
- Lines 1828 and 1832: the `'run'` branches of the phone pad can never run; "run" is not one of the pad choices. The page's own button labels JUMP / RUN / SLIDE (lines 148 to 150) are replaced at start by JUMP / SLIDE / DIVE (or the saved choices).
- Line 145 and lines 38, 50, 75: the `#stickHint` element is always hidden (`display:none!important`).
- Lines 39 to 41, 86, 91, 92: the fire button's CSS is written three times over, each rule replacing parts of the one before.
- Line 1362: `u` and `vm` in `muzzleWorld` are unused. Line 1303 `_sv2`, line 1426 `fwdV`, line 144 id `aimLab`: unused. Lines 693 to 695 `a0` (kept quiet with `void a0`), line 1552 `hp` (`void hp`), line 990 `G.caches` (counted, never shown): unused.
- No `console.log`, no commented-out code blocks, no duplicate functions, no "TODO", no "coming soon", no lorem ipsum, no empty tabs.

### Checked and fine

- Loads: one style block and two script tags, all closed. Outside files: three.js r128 from cdnjs and Google Fonts, both real web addresses. No path points to this laptop. If three.js does not load the start button says "3D ENGINE FAILED TO LOAD"; if WebGL is missing it says "WEBGL NOT AVAILABLE" (lines 270, 289).
- Script order: functions near the top use things declared lower down (`G`, `WIRE_MAT`, `vmHemi`, `zoomOn`, `selMode`, `_sv`), but nothing runs until the boot lines at the very end (1922 to 1925), after everything is declared.
- Every function called exists. three.js features used (`lerpColors`, `PMREMGenerator`, `InstancedMesh.setColorAt`, the two shader includes) are all in r128.
- Saving: every key written is read back with the same name. The three `JSON.parse` calls (lines 1099, 1106, 1894) sit in try/catch with defaults; saved pad actions and the saved mode are checked before use.
- Phone and desktop: viewport tag present; pointer events for touch, mouse events for desktop, a controller poll; `touch-action:none` on the play area and the touch buttons; overlays scroll on small screens; safe-area padding.
- Pause on tab switch or window blur (lines 1902, 1903); sound stops on pause and game over.
- The home page links it as `Dead-Block-AR.html` (repo `index.html` line 66), same letters.
- The word "brain" is not in the file.
- No `window.claude`, no `window.storage`: it runs the same on GitHub as anywhere.

### Checker flags that turned out fine

- "doctype: NO; </html>: NO; </body>: NO": true, kept as problem 8 (browsers still build the page).
- 7 buttons with no id (JUMP, RUN, SLIDE, two CONTROLS, two AIM SETTINGS): handled by class. `.pb` through the play-area pointer handler (line 1806), `.ctlOpen` (line 1890), `.setOpen` (line 1911).
- `pad0`, `pad1`, `pad2` "never appear in script": they are reached as `'#pad'+i` (lines 1885, 1887).
- "ids asked for: 0": the checker does not follow `$('#id')`; checked by hand, all exist.
- `deadblock.best` "read but never written": it is written through `bestKey()` (line 1777) in endless mode.
- "fixed width 560px in .binds": it is a `@media (min-width:560px)` rule, not a fixed width.
- "touch events: 0": the game uses pointer events, which cover touch.

## After the fix (2026-12-23)

- **Status:** minor problems (what is left needs Lane or could not be proven).
- **Fixed (5), all in `Dead-Block-AR.html`:**
  - Problem 1: on a desktop the four top-right buttons now sit above the pause and menu screens, so SND and LO/MED/HI can be clicked (line 69).
  - Problem 2: P (and the II button) no longer resume the game while CONTROLS or AIM SETTINGS is open (line 1793, inside `setPause`).
  - Problem 6: a damaged saved quality value no longer stops the start (line 284). Proven by test: the original stayed on "BUILDING STREETS…" with a script error, the fixed file starts.
  - Problem 7: a chained car blast waits while the game is paused (lines 1164 and 1165). Proven by reading (`hurt` and `gameOver` do not test for pause) and by test.
  - Problem 10: Esc pauses while playing even when the mouse is not locked (line 1853). The help text was not reworded.
- **Leftovers removed:** unused `best`, `input`, `_sv2`, `fwdV`, and `u` / `vm` in `muzzleWorld`. The other leftovers were left (they touch several lines or the CSS; harmless).
- **Left:**
  - Problem 3 (boss mode levels up by kills): needs Lane.
  - Problem 5 (teleporter can lose a Supply Run): needs Lane.
  - Problem 4 ("REACH SECTOR n" in every mode): a wording choice, not listed as sure; left for Lane.
  - Problem 8 (no doctype, no charset): not proven. Edge read the file as UTF-8 when opened from a folder; a doctype would switch the layout mode. Left.
  - Problem 9 (fire button over move stick under about 362 px wide): real by the numbers, but the suggested fix still overlaps at 320 px and crowds the aim stick. Needs a layout choice; left.
- **Checks:** fleet_check: 1 of 1 script blocks parse clean, 0 tag problems, no id used twice (same as the original). fleet_run at 390 and at 1280 x 800: 0 errors, same as the untouched original. Temp-copy tests (deleted): all six modes start; pause, resume, quit, game over, REDEPLOY and MAIN MENU work.
- **Original kept:** `docs/fleet/history/dead-block-ar/original/Dead-Block-AR.html`. Changes logged in `docs/fleet/history/dead-block-ar/CHANGELOG.md`.
