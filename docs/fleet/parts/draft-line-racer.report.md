## Draft Line Racer

- **Path:** `Draft-Line-Racer.html`
- **Status:** minor problems
- **Read:** all 2,192 lines, with the Read tool, in six pieces. Nothing stepped over. No line is longer than 3,000 characters (checked first with python). No data blobs: tracks, sprites, cars and sounds are all made by code, and that code was read.
- **Script check:** pass. `fleet_check.py Draft-Line-Racer.html`: 1 of 1 script blocks parse clean, 0 tag problems, no id used twice. The app uses its own `$('#id')` helper; a python pass confirmed every id the script asks for exists.
- **Controls checked:** 16 fixed buttons (2 rides, 4 difficulties, 2 gearboxes, RACE, pause, mute, RESUME, RESTART, GARAGE, RACE AGAIN, GARAGE), 6 track cards built by script, 6 touch controls (▲, ▼, BRK, DRIFT, GAS, the steer area), about 20 keys (Up/W, Down/S/Space, Left/Right/A/D, E/X, Q/Z, Shift, P/Esc, M, R, Enter) and 9 controller inputs. All have working code behind them and match the Controls list in the garage (Space as brake and Start as pause work but are not listed).
- **Goals traced:** every mode can be finished. Traffic Run / Rush Hour: checkpoints every quarter lap add time (line 1611 to 1614), the run ends on time up (line 1631) or wreck. Time Attack: the lap ends at the fourth split (line 1617). Race: ends when the player completes 2 laps (line 1624); rivals keep running and are ranked by finish time (lines 1588, 1596 to 1601). Survival: ends on a wreck (line 1233). Each ending opens the results card (line 1649), and RACE AGAIN / GARAGE / R / Enter all lead to a new race. Saving the result has a real fault in Race and Time Attack (problem 1).

### Problems

1. **A wreck spoils the saved best on the Race and Time Attack tracks** (lines 2153 to 2159, sure): all results for one track + ride + difficulty share one saved record. A wreck is saved as a score record, and the test `P.score > (prev.score || 0)` is true against any saved lap time or race place (they have no score), so:
   - Time Attack (Hairpin Pass, Rainforest Rally): one wreck replaces the best lap time and its splits with "1,234 pts · 0.52 km" and the card says "New personal best!". The next finished lap, even a slow one, becomes the new best.
   - Race (Canyon Grand Prix): after any wreck the saved record has no place in it, and the race test on line 2154 (`pos < prev.pos`) can then never be true, so finishing the race, even in first place, is never saved again for that ride and difficulty. The garage keeps showing the wreck score.
   **Fix:** in the last branch (line 2157/2158) only save a score for the two score modes: `better = (m === 'run' || m === 'surv') && (!prev || P.score > (prev.score || 0));` and on line 2154 treat a record without a place as empty: `better = !prev || prev.pos === undefined || pos < prev.pos || (pos === prev.pos && P.finT < prev.time);`. Line 2151 already copes with a record that has no time. Old spoiled records then heal on the next finish.
2. **A damaged save stops the page** (line 975, possible): `pickBest()` guards against broken text, but if the saved value is the word `null` it returns nothing, and `pickBest()[...]` in `refreshMenu` (line 2105) then fails during start-up, so the garage never appears. The game never writes that itself. **Fix:** `const b = JSON.parse(localStorage.getItem('dlr-best') || '{}'); return b && typeof b === 'object' ? b : {};`.
3. **A quick tap on pause or mute can be swallowed on a phone** (line 1165, possible): to block double-tap zoom, any finger lifted within 350 ms of another lifted finger has its tap cancelled. While racing, fingers lift all the time (GAS re-tap to shift, BRK), so a tap on II or ♪ right after can do nothing and needs a second tap. The same can happen to the first tap on a garage button right after a scroll. The pedals themselves are not affected (they use pointer events). **Fix:** do not cancel taps on buttons: `if (now - lastTouchEnd < 350 && !e.target.closest('button')) e.preventDefault();`. Zoom stays blocked by `touch-action:none` and the viewport tag.
4. **The countdown keeps running when the window loses focus** (lines 1091, 1092, possible): the auto-pause on blur or a hidden tab only works once the race has started (`state === 'race'`). Switching away during 3-2-1 lets the race start unseen. **Fix:** use `(state === 'race' || state === 'count')` in both lines; `togglePause` already remembers which state to go back to (line 2134).

### Leftovers (no effect for the person playing)

- Lines 86, 102, 122: CSS for `.tb.steer` buttons that do not exist; line 1098 reads `touch.left` / `touch.right`, which nothing ever sets (steering on a phone is the slide area).
- Line 340: `fmtS` is never used. Line 1011: `overT` and `revFree` are set and never read; line 1435 `over: 0` likewise. Line 1703: `const pct = 0` is unused. Line 1482: both sides of the `? :` are the same.
- Line 9: `<meta name="claude:viewport-fit-sides">` only means something inside claude.ai; harmless elsewhere.
- Line 2190 and 1278: `window.DLR` and `window.__bot` are a test hook (lets a test drive the car and step time). Kept on purpose for testing; it does nothing unless something calls it.
- No `console.log`, no commented-out code blocks, no duplicate functions, no "TODO", no "coming soon", no lorem ipsum, no empty tabs.

### Checked and fine

- Loads: doctype, `lang`, charset and viewport tag are present; one style block and one script block, both closed; the script is after every element it uses. Outside files: Google Fonts only. No path points to this laptop.
- Script order: `resize()` uses `nightMask` and `skyGrad`, the key handler uses `menuEl`, `resEl` and `sfx`, `newRace` uses `carCache`, all declared lower down; none of them run before the whole script has been read (first calls are on lines 2183 to 2186).
- Every function called exists. Gate sprites get their width per track in `buildSprites` (line 686) before anything draws them.
- Enter in the garage: `startGame` first takes focus off the clicked button (line 2123), so Enter does not also "click" a track card.
- Saving: `dlr-best` is written (line 976) and read (line 975) with the same name, inside try/catch.
- Phone and desktop: pointer events for pedals and steering with pointer capture; keyboard and controller for desktop; touch controls show and hide by what is used; pinch and double-tap zoom blocked; the garage and the cards scroll; safe-area padding; layouts for short and narrow screens.
- Sound starts only after a tap or click and is silent while paused or in the garage.
- "6 tracks" in the garage matches the six tracks in the code.
- The home page links it as `Draft-Line-Racer.html` (repo `index.html` line 68), same letters.
- The word "brain" is not in the file. No `window.claude`, no `window.storage`: it runs the same on GitHub as anywhere.

### Checker flags that turned out fine

- "</html>: NO; </body>: NO": the closing tags are left out, which HTML allows; the doctype and `<html lang>` are there.
- "ids asked for: 3": the checker does not follow `$('#id')`; checked by hand, all exist. `boxSeg` and `diffSeg` are reached as `#diffSeg button` / `#boxSeg button` (lines 2102, 2103, 2110, 2111).
- "key names tested in code: none found": keys are compared through `e.key.toLowerCase()` (lines 1076 to 1088), which the checker does not see.
- "mouse events: 0": there is no mouse driving by design; desktop uses the keyboard, and buttons use click.

## After the fix (2026-12-23)

- **Status:** clean.
- **Fixed (4), all in `Draft-Line-Racer.html`:**
  - Problem 1: a wreck no longer replaces a saved lap time or race place (line 2157), and a Race record already spoiled by a wreck is replaced by the next finish (line 2154).
  - Problem 2: a saved value of `null` no longer stops the page (line 975). Proven by test: the original stopped with a script error, the fixed file shows the garage.
  - Problem 3: taps on buttons are no longer cancelled within 350 ms of another finger lifting (line 1165). Proven by reading and by test; the pedals and steer area keep their protection.
  - Problem 4: the game also pauses when focus is lost during the countdown (lines 1091 and 1092). Proven by test.
- **Save test (temp copies, original against fixed, 34 cases):**
  - Time Attack, both tracks: wreck against a saved lap: original replaced it with "1,234 pts", fixed keeps the lap. Slower lap: kept. Faster lap: replaced. Wreck with nothing saved: nothing is saved. Lap over an old spoiled record: replaced by the lap.
  - Race: wreck against a saved 2nd place: original replaced it, fixed keeps it. Worse place, or same place and slower: kept. Same place and faster, or better place: replaced. Finish over an old spoiled record: original never saved it, fixed saves it.
  - Traffic Run, Rush Hour, Survival: lower score kept, higher score replaces, first result is saved; the same in the original and the fixed file.
  - Old saved records of all three kinds still show in the garage ("Your best here: ...").
- **Left:** nothing that needs Lane. The leftovers were not removed (harmless; the test hook is kept on purpose).
- **Checks:** fleet_check: 1 of 1 script blocks parse clean, 0 tag problems, no id used twice (same as the original). fleet_run at 390 and at 1280 x 800: 0 errors, same as the untouched original. Played by the game's own bot in a temp copy: both Time Attack laps and the 2-lap race finish; time up and wreck endings work; pause, restart, RACE AGAIN and GARAGE lead to a new race.
- **Original kept:** `docs/fleet/history/draft-line-racer/original/Draft-Line-Racer.html`. Changes logged in `docs/fleet/history/draft-line-racer/CHANGELOG.md`.
