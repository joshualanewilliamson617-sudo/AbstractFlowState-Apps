## Prism Byte

- **Path:** `Apex-Prism.html`
- **Status:** minor problems
- **Read:** all 1,936 lines, with the Read tool. Nothing stepped over. (Line 1169 is the 256-entry EBCDIC table; it was read, and also checked by a small script: 256 entries, space at 40, A–I at C1–C9, J–R at D1–D9, S–Z at E2–E9, 0–9 at F0–F9, and all 70 characters the games can ask for are in it exactly once.)
- **Script check:** 3 of 3 script blocks parse clean. Tags: 0 problems. No outside files.
- **Controls checked:** 36 buttons (20 in Apex Prism, 16 in Byte Pyramid) and the 2 pyramids (each takes a tap, a ring drag and a turn-the-view drag). All have real code behind them. 1 does the wrong thing in one case (the Tap It call after a slide, problem 1). No links, sliders, text boxes or key shortcuts.

### Problems

1. **Tap It: after a right SLIDE IT, the next TAP IT square is not picked from the squares you can see** (line 1296, with lines 1762 to 1769 and line 1630; sure): the list of squares on screen is empty while a ring is sliding, and the next call is picked the moment the slide ends, before the pyramid is drawn again. So the pick falls back to square 0 (the START square) of a random ring every time. If the pyramid has been turned (SPIN IT asks for that), the glowing square is round the back and the clock drains while Lane hunts for it. **Fix:** at line 1768 draw once before the move is counted: `S.anim = null; S.busy = false; if (W && H) draw(now); commitRotate(k, n);`.
2. **Two fingers on a pyramid at once can leave a ring stuck out of place** (Apex: lines 884 to 897 and 929 to 941; Byte: lines 1719 to 1723 and 1757 to 1772; sure, needs two fingers down at the same time): a second finger starts a new drag over the first one, and the half-slid ring is never put back. In Apex Prism the ring stays drawn part-way round and stones stop answering taps until the ring is grabbed again or New game is pressed. In Byte Pyramid squares stop answering taps until a ring is dragged again, and New game does not clear it; in Bit Echo and Bit Storm rings cannot be dragged, so there the only way out is to switch mode and drag a ring. (In Apex, pressing New game with one finger while another is sliding a ring also throws an error on line 927, with no lasting harm.) **Fix:** remember which finger started the drag and ignore the others: in both `pointerdown` handlers start with `if (drag) return;` and store `id: e.pointerId` in `drag`; in both `pointermove` handlers and both `end` functions return when `drag && e.pointerId !== drag.id`.
3. **Bit Echo plays its sequence while the Byte Pyramid section is closed** (lines 1341 to 1349, with line 1898; sure, rare): the sequence runs on timers that do not look at whether the section is open. Pressing "◀ Apex Prism" while it is showing means the lights and tones are missed, and on coming back it says "Your turn" for a sequence that was never seen. **Fix:** in the closed branch of `frame` (line 1898) note when Echo is in its "show" phase; on the first frame after coming back, add 1 to `G.id` and call `playSeq(G.id)` so the same sequence plays again from the start.
4. **Clocks count the time spent in the other section** (lines 1136 to 1150, 1417 and 1906; possible, needs Lane): Apex Prism's game loop keeps running while Byte Pyramid is open, so Beat the clock can run out and Memory Flash can hide its pattern while Lane is not looking at it. Byte Pyramid's Challenge clock and Bit Storm clock jump forward by the time away when Lane comes back, so a Challenge time (and the saved best) comes out longer. The change log says a closed section "rests the way a background browser tab does", and a background tab also loses this time, so this may be meant. **Fix, if Lane wants the clocks to stop:** shift `S.t0` (both games), `S.showUntil` (Memory Flash) and `G.t0` / `G.nextSpawn` (Bit Storm) by the time the section was closed. The other choice is to leave it. Not changed without Lane's word.

### Notes (not problems)

- Apex Prism's "Sound on / off" button is only on the Calm card. Flip also plays the tap tone, and there is no sound button on the Flip card. That is how the solo game was built too.
- Leftovers, no effect for the player: unused CSS (`.pz-check`, `#pzPct`, the three-column `.pz-ctl` and `.pz-call` rules, `--pz-body`, `--pz-red`, `--pz-mono`); unused function inputs (`flipTap` x and y, `fadeTo` x); a needless `RINGS[G.q.k] &&` on line 1385; the CSS comment on line 96 says "Byte-Pyramid.bp-html" (a slip from the rename; it is only a comment). No console output, no commented-out code.
- The word "brain" is not in the file.
- No placeholder text. Every mode and card has real content.

### Checker flags that turned out fine

- "viewport tag: MISSING": false alarm. Line 1 has the viewport tag (written without quotes, so the checker missed it).
- 22 buttons "whose id never appears in any script": all are wired by their `data-` attributes (`data-mode`, `data-key`, `data-diff`, `data-call`, `data-bp-mode`, `data-bp-key`, `data-bp-read`) on lines 1098 to 1101 and 1882 to 1884.
- `bytePyr_` + mode "written but never read": false alarm. Line 1289 writes `bytePyr_tapit`, `_echo`, `_rush`, `_storm` and line 1258 reads the same four names.
- "Leftovers" on lines 1219, 1373, 1454, 1806: the checker matched the letters "todo" inside the function name `toDoz` (to base 12). Not a to-do.
- 19 function names declared twice: each game's script is inside its own closed function, so the names do not clash.
- "Fixed widths of 480px or more": all six are `min-width` screen-size rules, not fixed widths.
- `<title>` and `<meta>` on lines 2 and 3 come after `<body>` opens on line 1; browsers still use them.
- `drag` (line 883) and `hits` (line 1575) are used in functions written above them; those functions only run later, so nothing is used too early.
- Saving: all six keys are read and written inside try/catch, and read as numbers with 0 as the fallback. No JSON.parse anywhere.
- Home page: `index.html` line 63 links "Prism Byte" to `Apex-Prism.html`, which exists.

## After the fix (2026-12-23)

- **Status now:** minor problems (only items that wait for Lane are left).
- **Fixed:**
  - Problem 1, Tap It square 0 after a slide: fixed (lines 1775 to 1777). Proven with a temp-copy test.
  - Problem 2, two fingers leaving a ring stuck: fixed in both halves (Apex: lines 885, 894, 897, 900, 933; Byte: lines 1723, 1726, 1729, 1764). Proven with a temp-copy test that sends made-up pointer events. One small difference from the fix written above: the second finger is turned away with `if (drag && !e.isPrimary) return;`, not `if (drag) return;`, so a drag whose lift was never seen cannot lock the pyramid for good.
  - Problem 3, Bit Echo playing while its section is closed: fixed (lines 1904 to 1907). Proven with a temp-copy test.
- **Left:**
  - Problem 4, clocks counting the other section's time: needs Lane. Not changed.
  - The script error when New game is pressed while another finger slides a ring (now line 929): real, no lasting harm, no fix was written for it, left.
  - The unused CSS and unused function inputs in the notes: left.
- **Checks:** fleet_check: 3 of 3 script blocks parse clean, 0 tag problems. fleet_run at 390 and at 1280x800: 0 errors, same as the untouched original (0 and 0).
- **Both copies:** `apex-prism/index.html` was made identical to the fixed `Apex-Prism.html` again (`cmp`: no difference, 114,938 bytes).
- **Original kept:** `docs/fleet/history/apex-prism/original/` holds the untouched file under both paths. Changes logged in `docs/fleet/history/apex-prism/CHANGELOG.md`. The locked backups in `apex-prism/originals/` were not touched.
