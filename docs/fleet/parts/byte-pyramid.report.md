## Byte Pyramid

- **Path:** `Byte-Pyramid.html`
- **Status:** minor problems
- **Read:** all 955 lines, with the Read tool. Nothing stepped over. (Line 203 is the 256-entry EBCDIC table, 1,229 characters; it was read, and also checked by a small python script: 256 entries, space at 40, A at C1, J at D1, S at E2, 0 at F0, all 70 characters the games can ask for are in it exactly once, and it is the same table as `Apex-Prism.html` line 1169.)
- **Script check:** pass. `fleet_check.py`: 1 of 1 script blocks parse clean, 0 tag problems, no outside files, 43 ids asked for and 0 missing, no id used twice.
- **Controls checked:** 15 buttons (6 mode, 2 key, 2 live reading, New game, Clear bits, Reset view, Sound, Start) and the pyramid canvas (tap a square, drag a ring, drag to turn the view). All 15 buttons have real code behind them. The canvas does the wrong thing in two cases (problems 1 and 2). No links, sliders, text boxes or key shortcuts.

### The two Prism Byte problems, checked here (asked for)

Both are in this file too.

1. **Tap It: after a right SLIDE IT, the next TAP IT square is always square 0 of a random ring** (line 330, with lines 664 and 802 to 803; sure). Traced: while a ring slides, `S.anim` is set, so `draw` adds nothing to the list of squares on screen (`hits`, line 664: `if (!S.anim && F0 === F1) hits.push(...)`). When the slide ends, line 802 clears `S.anim` and line 803 calls `commitRotate` at once, before the pyramid is drawn again. `commitRotate` (line 517) calls `tapItSlide`, then `tapHit` (line 354), then `nextCall` (line 346), then `pickVisible` (line 330). `hits` is still empty there, so the pick falls back to `{ k: random ring, i: 0 }`: the START square of a random ring. If the pyramid has been turned (SPIN IT asks for that), the glowing square is round the back and the clock drains while Lane hunts for it. **Fix:** at line 802 draw once before the move is counted: `S.anim = null; S.busy = false; if (W && H) draw(now); commitRotate(k, n);`.
2. **A second finger down during a ring drag leaves the ring stuck part-way and taps stop working** (lines 753 to 757 and 791 to 806; sure, needs two fingers down at the same time). Traced: `pointerdown` (line 756) makes a new `drag` every time and does not look at which finger it is. With a ring drag going (`S.anim` set), a second finger replaces `drag` with a new "pending" one. When the fingers lift, `end` (line 794) sees "pending" (or "orbit", line 795) and returns, so the settle step on lines 796 to 805 never runs and `S.anim` is never cleared. The ring stays drawn part-way round, and because `hits` is only filled when `S.anim` is empty (line 664), no square answers a tap. Dragging a ring again clears it. New game does not (`newGame` and `arcadeReady` never touch `S.anim`). In Bit Echo and Bit Storm, and in any arcade mode before Start, rings cannot be dragged (line 770), so the only way out there is to switch to a mode where a ring can be dragged, or reload. **Fix:** remember which finger started the drag and ignore the others: in `pointerdown` start with `if (drag) return;` and store `id: e.pointerId` in `drag`; in `pointermove` and in `end` return when `drag && e.pointerId !== drag.id`.

### Other problems

3. **Leaving a running Bit Echo for Challenge or Free play does not stop it** (lines 469 to 471, with lines 378 to 382 and 395; sure). Traced: the mode buttons call `newGame` (line 916). For Challenge and Free play `newGame` does not reset the arcade state, so `G.on` stays true and `G.id` stays the same. Bit Echo's timers only check those two (`if (G.id !== id || !G.on) return`), so they still fire: squares flash gold and tones play on the Challenge or Free pyramid, and the message line is replaced by "Watch: N squares." or "Your turn: tap the N squares back in order." The Challenge round message is lost until the next move. (Going from one arcade mode to another is fine; `arcadeReady` resets it.) **Fix:** in `newGame`, after the arcade check on line 470, add `G.id++; G.on = false; G.over = false; G.call = null;`.
4. **Bit Echo plays its sequence while the tab is hidden** (lines 375 to 383; possible, rare): the sequence runs on timers, which keep firing in a hidden tab, while drawing stops. Switching tabs during "WATCH" means the lights are missed, and on coming back it says "Your turn" for a sequence that was never seen. Could not be run here. This is the same weak spot as problem 3 in the Prism Byte report. **Fix:** on `visibilitychange`, when the tab comes back and Echo is on, add 1 to `G.id` and call `playSeq(G.id)` so the same sequence plays again from the start.

### Bit Echo, Byte Rush and Bit Storm (asked for, checked fully)

- **Bit Echo** (lines 368 to 402): Start clears the board, adds one square from those on screen, and shows it. Each square has its own tone. Input is only taken in the "input" phase; a tap during "WATCH" gives a message and does not count. A full right answer sets the score to the length, waits 850 ms, adds one square (not the same square twice in a row, up to 10 tries) and plays again, faster as it grows (520 ms a square down to 260 ms). A wrong tap flashes red, shows the right one in gold, and ends the run. Restart and switching to another arcade mode cancel the old timers. Rings cannot be dragged in this mode; turning the view still works. Works as written, apart from problems 2, 3 and 4.
- **Byte Rush** (lines 404 to 421): Start gives 20 s and a question: a number 1 to 1727 for the bottom ring or one of 70 characters in ASCII or EBCDIC for the middle ring, never one the ring already reads. Tapping a square or sliding a ring checks the ring; a match adds 1 to the score, 6 s or 5 s to the clock (45 s at most), flashes the ring gold and asks the next one. The clock drains 4% faster for each point and the run ends at 0. The reading cards stay on screen in this mode. Works as written.
- **Bit Storm** (lines 423 to 439 and 450 to 453): Start clears the board; 0.7 s later the first square turns black, then one more each interval, the interval shrinking by 3.5% each time from 1.1 s to 0.28 s. Tapping a black square clears it and adds 1 to the score; tapping a white one does nothing. When either ring is all black the run ends. The clock shows the time survived. Works as written. Problem 2 can lock taps here only if the ring was left stuck in another mode first.
- **Tap It** was also traced in full (lines 342 to 366 and 442 to 446): the only fault is problem 1.
- Bests: each mode's best is written on game over only when beaten (line 323) and read at start (line 292).

### Notes (not problems)

- The Challenge clock and the Bit Storm clock are measured from a start time, so time spent with the tab hidden is counted. Tap It and Byte Rush count frame by frame and do not. A Challenge time can only come out longer this way, never shorter.
- Line 419 has a needless `RINGS[G.q.k] &&` (always true).
- The page's first HTML holds sample values ("7A3", "K", "= 1059 in base 10", "TAP IT", lines 148 to 166); the script replaces them before anything is seen.
- No console output, no commented-out code, no duplicate functions, no unused functions or CSS classes (python pass over every name).
- The word "brain" is not in the file.
- No placeholder text. Every mode and card has real content.
- Home page: `index.html` line 65 links "Byte Pyramid" to `Byte-Pyramid.html`, which exists. Prism Byte holds the same game and the same save keys.

### Checked and fine

- Loads: one script block and one style block, both closed; nothing outside the file is asked for.
- Script errors: every function called exists. `hits` (line 609) and `drag` (line 752) are used in functions written above them; those only run after the whole script has loaded. `scrambleRing` (line 261) cannot come up empty: a target ring is never all white or all black (the number is at least 1, no digit is 15, and every one of the 70 characters has a byte other than 00 and FF in both codes).
- Saving: all five keys are read and written inside try/catch, as numbers with 0 as the fallback (lines 248, 292, 323, 541). No JSON.parse anywhere.
- Phone and desktop: viewport tag present; pointer events cover touch and mouse (`touch-action:none` on the canvas); the layout is one column under 1000 px; no fixed widths.

### Checker flags that turned out fine

- 10 buttons "whose id never appears in any script" (lines 114 to 127): all are wired by their `data-mode`, `data-key` and `data-read` attributes on lines 916 to 918.
- `bytePyr_` + mode "written but never read" and "read but never written": false alarm. Line 323 writes `bytePyr_tapit`, `_echo`, `_rush`, `_storm` and line 292 reads the same four names.
- "Leftovers" on lines 253, 407, 488, 840: the checker matched the letters "todo" inside the function name `toDoz` (to base 12). Not a to-do.
- "Fixed widths of 480px or more" (4): all are `min-width` screen-size rules (lines 34, 48, 52, 59), not fixed widths.
- "key names tested in code: none": right, there are no keyboard controls.

## After the fix (2026-12-23)

- **Status:** clean.
- **Fixed (4), all in `Byte-Pyramid.html`:**
  - Problem 1 (Tap It picks square 0 after a slide): draw before and after the move is counted, the same as `Apex-Prism.html` (lines 807 and 809).
  - Problem 2 (second finger leaves a ring stuck): each drag remembers its finger, the same as `Apex-Prism.html` (lines 755, 758, 761, 796).
  - Problem 3 (Bit Echo keeps running in Challenge or Free play): `newGame` now stops the arcade game (line 471).
  - Problem 4 (Bit Echo plays while the tab is hidden; was "possible"): proven with a made-up `visibilitychange` test on the original, then fixed. The sequence plays again on coming back, only when it was shown while hidden (lines 954 to 960).
- **Left:** nothing. The needless `RINGS[G.q.k] &&` in the notes was left (harmless).
- **Note:** the Byte half of `Apex-Prism.html` still has problem 3 (its `newGame` does not stop a running arcade game). It was not in that app's report and that file was not touched here.
- **Checks:** fleet_check: 1 of 1 script blocks parse clean, 0 tag problems, 0 ids missing. fleet_run at 390 and at 1280x800: 0 errors, same as the untouched original (0 and 0). Temp-copy tests with made-up pointer events: see the change log.
- **Original kept:** `docs/fleet/history/byte-pyramid/original/Byte-Pyramid.html`. Changes logged in `docs/fleet/history/byte-pyramid/CHANGELOG.md`.
