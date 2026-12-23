## Fighter Jet Cockpit

- **Path:** `fighter-jet-cockpit.html`
- **Status:** minor problems
- **Read:** all 1,056 lines, with the Read tool, in three pieces. Nothing stepped over. No line is longer than 3,000 characters (checked first with python). No data blobs: the two long text blocks (lines 859 to 868 and 890 to 910) are shader code for the sky and sea, and were read.
- **Script check:** pass. `fleet_check.py fighter-jet-cockpit.html`: 1 of 1 inline script blocks parse clean, 0 tag problems, 0 ids asked for but missing, no id used twice. Nothing was run in a browser (not allowed on this laptop), so whether the HD sky and sea shaders compile on a real device is unclear from the code.
- **Controls checked:** 15 fixed buttons (pause, ROLL, MSL, GUN, TAP TO ENTER COCKPIT, SETTINGS, 5 on/off switches, RESUME/BACK, QUIT TO MENU, FLY AGAIN, MENU), 8 difficulty buttons built by script (4 on the start card, 4 in settings), 1 slider, the throttle slider, the thumb stick area, and 17 keys (4 arrows, A, D, W, S, Space, M, X, Enter, R, Q, E, P, Esc). All have working code behind them. No game controller code.
- **Goals traced:**
  - A wave can be finished: every enemy can be destroyed (jet 100 health: 8 gun hits or 1 missile; ship 260 health: 29 gun hits, or 2 missiles, or 1 missile and 13 hits), dead ones are removed on line 441, and the empty list starts the next wave 3 seconds later (lines 442 to 445). Jets and ships that drift too far are brought back near the player (lines 480, 534), so none can be lost out of reach.
  - There is no win; the run ends only when the jet is lost. Each ending (shot down, water, island, ramming at 0 hull) goes through `gameOver` (line 551), which saves the best score and shows the end card 0.9 seconds later. FLY AGAIN and MENU both work from there.
  - One way a wave cannot be finished is in problem 2.

### Problems

1. **Engine sound keeps playing when paused, after the run ends, and on the menu** (lines 805, 806, 451, 1051, sure): the engine hum is only turned down inside `audioTick`, and `audioTick` is only called at the end of `update`, which only runs while flying. Pausing, dying (line 382, 421 and 430 leave `update` early) or quitting leaves the hum at its last level until a new flight starts or Sound is switched off. **Fix:** call it from the loop when not flying. Line 1051: `if(state==='play')update(dt);else{if(state==='start')demo(dt);audioTick();}`.
2. **With no ammo left and a ship still afloat, the wave cannot be finished** (lines 389, 347, 445, possible, needs Lane): gun rounds (1,200) and missiles only come back after a wave is cleared. If both run out, nothing can sink a ship, so the wave never ends; the only way on is to crash or get shot down (the end card still works, so the player is not locked in). Late waves have up to 10 jets and 4 ships. **Fix, pick one:** (a) let the repair ring also top up the gun while healing; (b) give back a few rounds a second when the gun is empty; (c) leave it as part of the challenge and show "OUT OF AMMO" so the player knows.
3. **Enter can pause the game instead of only firing a missile** (lines 302, 300, 832, possible): after the pause button is clicked with a mouse and the game is resumed with P or Esc, the pause button still has keyboard focus. Enter then fires a missile and also "presses" the pause button. Space may do the same in some browsers. **Fix:** in the pause click, drop focus first: `$('pause').onclick=()=>{$('pause').blur();if(state==='play')openSettings();};` and add `'Enter'` to the list on line 300.
4. **QUIT TO MENU throws the score away** (line 834 against line 552, possible): the best score is only saved when the jet is lost. Quitting a good run from the pause card saves nothing. **Fix:** move the three best-score lines of `gameOver` into a small function and call it from the quit button too.
5. **The difficulty picked at the moment of death decides which best score is written** (lines 552, 838, possible, needs Lane): difficulty can be changed mid-fight by design. A run flown on ROOKIE and switched to TOP GUN just before the end is saved as a TOP GUN best. **Fix, pick one:** (a) remember the easiest difficulty used in the run and save under that; (b) lock difficulty once a run starts; (c) leave it.
6. **Held keys stay "pressed" after switching away** (lines 299, 305, 308, 826, possible): if a key is down when the tab is hidden or the window loses focus, its key-up never arrives. Back in the game the jet keeps rolling, pitching or changing throttle until that key is tapped again. **Fix:** clear them when pausing and on blur: in `openSettings` add `for(const k in keys)keys[k]=false;` and add `window.addEventListener('blur',()=>{for(const k in keys)keys[k]=false;if(P)P.firing=false;});`.
7. **Resuming in the middle of a barrel roll can, rarely, break the view** (lines 369, 829, 1050, possible): `closeSettings` resets the frame clock by hand, so the first frame after RESUME can have a time step of zero (or slightly below). During a roll line 369 divides by that step; zero gives a not-a-number that spreads to the whole jet position and the screen never recovers. Needs a pause during the 0.85 second roll and an unlucky timer value, so it is rare. **Fix:** line 1051: `if(state==='play'){if(dt>0)update(dt);}` (the hand reset on line 829 is not needed; the loop already keeps the clock fresh while paused).
8. **HD graphics switch reads ON when HD is not available** (lines 132, 846, 870, 1044, possible): with no connection (three.js missing) or no WebGL the game quietly uses the simple drawing, but the switch still says ON and does nothing. **Fix:** after line 1048, if `GL` is null, set the switch text to "N/A" and disable it.
9. **Arrow keys cannot move the sensitivity slider** (line 300, possible): the arrow keys are blocked for the whole page at all times, so the slider only works by mouse or touch. **Fix:** only block them while flying: `if(state==='play'&&[...].includes(e.code))e.preventDefault();`.
10. **Top bar may push the pause button partly off a 320 px wide phone** (lines 14 to 20, possible): at wave 10 and up the three readouts and the button need about 320 px and 304 px is free; none of them can shrink. Worked out from the sizes in the CSS, not measured. **Fix:** let the hull bar give way: add `min-width:0` and `flex-shrink:1` to `.hpw`, or hide the word "left" under 340 px.

### Leftovers (no effect for the person playing)

- Line 924: 48 cloud groups are built for HD, but only 36 clouds exist (line 217), so 12 groups are never shown.
- Line 463: `updJet` takes a third value `f` it never uses. Line 1043: `renderer` is handed back and never used.
- Line 829: `last=performance.now()` is not needed (see problem 7).
- Line 1044: one `console.warn` when HD cannot start; it is a real warning, not debug noise.
- No `console.log`, no commented-out code blocks, no duplicate functions, no "TODO", no "coming soon", no lorem ipsum, no empty tabs or pages.

### Checked and fine

- Loads: doctype, `lang`, charset, viewport tag, title, head and body are all there and closed. One outside file (three.js r128 on cdnjs). No path points to this laptop.
- Without three.js or WebGL: `initGL` returns nothing (line 870, or the catch on line 1044) and every use goes through `useGL()` (line 846), so the simple drawing takes over; islands are then neither drawn nor solid.
- Script order: `resetGame()` (line 1047) runs after everything it needs is declared; `lockG`, `last`, `useGL` and `GL` are only touched inside functions that run later.
- Every function called exists; every id asked for exists (checker and by eye).
- Pause: button, P, Esc and hiding the tab all open the settings card as a pause; RESUME, P and Esc continue. QUIT TO MENU returns to the start screen and resets the flight. While the 0.9 second end delay runs, pause and keys do nothing, which is right.
- Settings opened from the start screen show BACK and no QUIT; opened mid-flight show RESUME and QUIT.
- Space is let through on key-repeat (line 299) so a held gun key keeps firing after a pause.
- Saving: `fjc2_settings` and `fjc2_best_<n>` are written and read with the same names, inside try/catch. A broken settings value falls back to the defaults.
- Phone and desktop: all controls use pointer events with pointer capture, so finger and mouse both work and several fingers work at once; keyboard for desktop; cards scroll (`touch-action:pan-y`, `overflow:auto`); safe-area padding; zoom and long-press menu blocked. No `@media` rules: sizes are worked out from the screen in code.
- Enemy jets that fly into the water or an island are counted as kills for the player (line 519). That reads as intended, so it is only noted here.
- The home page links it as `fighter-jet-cockpit.html` (repo `index.html` line 69), same letters.
- The word "brain" is not in the file. No `window.claude`, no `window.storage`: it runs the same on GitHub as anywhere.

### Checker flags that turned out fine

- "mouse events: 0, touch events: 0": by design, everything is pointer events.
- "@media rules: 0": by design, see above.
- "console.warn: 1": line 1044, a real warning.
- "l:bk" under Saving: `bk` is the name built on line 552 (`'fjc2_best_'` + difficulty number); read and written on the same line.

## After the fix (2026-12-23)

- **Status now:** minor problems (only the two "needs Lane" choices are left).
- **Fixed (8):** problem 1 engine hum when not flying (line 1055); 3 Enter pressing the pause button (lines 300, 835); 4 QUIT TO MENU losing a best score (lines 553, 555, 837); 6 held keys stuck after switching away (lines 308 to 310); 7 zero time step in a barrel roll (lines 1055, 832); 8 HD switch reading ON when HD cannot start, now N/A (line 1052); 9 arrow keys on the sensitivity slider (line 300); 10 pause button past the edge on a 320 px phone (line 17).
- **Proven by test before fixing:** 3, 4, 6, 7, 8 and 10 were each shown in Edge on a temp copy of the original, and shown gone on a temp copy of the fixed file. For 6 the keys are cleared only on window blur and tab hide (not on every pause), so a key held through a normal pause still works.
- **Left, needs Lane:** problem 2 (no ammo left and a ship afloat), problem 5 (difficulty changed mid-fight and the best score).
- **Left, leftovers:** the 12 unused cloud groups, the unused `f` in `updJet` and the unused `renderer` were left alone (no effect, not worth the risk).
- **Checks:** `fleet_check.py`: 1 of 1 script blocks parse clean, 0 tag problems, 0 ids missing. `fleet_run.py` at 390 and at 1280: 0 errors, 23 buttons, 1 input, 2 canvases, same first words; the same as the original. In a test copy: a wave can be cleared and the next one starts, pause and resume work, QUIT TO MENU, FLY AGAIN and MENU all lead back to a new game.
