## Prism Byte (the copy Core 83 opens)

- **Path:** `apex-prism/index.html`
- **Status:** minor problems (the same file as `Apex-Prism.html`, so the same status)
- **Read:** not read a second time. `cmp Apex-Prism.html apex-prism/index.html` reports no difference: the two files are the same, byte for byte (114,089 bytes, 1,936 lines). All 1,936 lines were read in `Apex-Prism.html`. Also read for this copy: `Core-83.html` lines 1436 to 1448 and 11719 to 11737 (how Core 83 opens it), and a search of this file for `parent`, `top`, `postMessage`, `location`, `opener`, `frameElement` and key handlers (none found in code; the only hits are CSS words).
- **Script check:** same file as `Apex-Prism.html`: 3 of 3 script blocks parse clean, 0 tag problems, no outside files.
- **Controls checked:** the same 36 buttons and 2 pyramids. All have real code behind them; 1 does the wrong thing in one case (problem 1). No key shortcuts.

### Problems

The same four as `Apex-Prism.html`, at the same line numbers. Each fix must go into both files so they stay identical.

1. **Tap It: after a right SLIDE IT, the next TAP IT square is not picked from the squares you can see** (line 1296, with lines 1762 to 1769 and line 1630; sure): the next call is picked before the pyramid is drawn again, so it always falls back to square 0 (the START square) of a random ring, which can be round the back. **Fix:** at line 1768: `S.anim = null; S.busy = false; if (W && H) draw(now); commitRotate(k, n);`.
2. **Two fingers on a pyramid at once can leave a ring stuck out of place** (Apex: lines 884 to 897 and 929 to 941; Byte: lines 1719 to 1723 and 1757 to 1772; sure, needs two fingers down at the same time): a second finger starts a new drag over the first, and the half-slid ring is never put back. Taps on stones or squares stop working until a ring is dragged again (Apex: or New game). **Fix:** in both `pointerdown` handlers start with `if (drag) return;` and store `id: e.pointerId` in `drag`; in both `pointermove` handlers and both `end` functions return when `drag && e.pointerId !== drag.id`.
3. **Bit Echo plays its sequence while the Byte Pyramid section is closed** (lines 1341 to 1349, with line 1898; sure, rare): leaving the section during the "watch" part means the sequence is missed and "Your turn" is waiting on return. **Fix:** in the closed branch of `frame` (line 1898) note when Echo is in its "show" phase; on the first frame after coming back, add 1 to `G.id` and call `playSeq(G.id)`.
4. **Clocks count the time spent in the other section** (lines 1136 to 1150, 1417 and 1906; possible, needs Lane): Beat the clock can run out and Memory Flash can hide its pattern while Byte Pyramid is open; Byte Pyramid's Challenge and Bit Storm clocks jump forward by the time away. May be meant (the change log says a closed section rests like a background tab). **Fix, if Lane wants the clocks to stop:** shift `S.t0`, `S.showUntil`, `G.t0` and `G.nextSpawn` by the time the section was closed. Not changed without Lane's word.

### Inside Core 83's frame (checked by reading)

- Core 83 only loads the file and focuses the frame. Nothing in the game talks to the parent page, so nothing breaks or changes in the frame.
- Unclear from the code: after "Open Core 83 →" the frame is hidden (`display:none`), not stopped. Whether the game's loop keeps running in a hidden frame is up to the browser, so it cannot be told by reading. If a Byte Pyramid arcade game (Tap It, Bit Storm) is running at that moment and the browser keeps the loop going, its tones could play for a few more seconds until that game ends by itself. This is in `Core-83.html` (lines 11723 to 11728), not in this file. Possible only; not seen.
- Core 83's bar and the frame's title say "APEX PRISM" while the game now calls itself Prism Byte. That text is in `Core-83.html` line 1447 and 1448. The change log already notes it. Lane's call whether to rename it.
- If a fix here changes this file, `Apex-Prism.html` must get the same change, and Core 83's Claude artifact does not hold this file (it is loaded from the folder beside `Core-83.html`).

### Checker flags that turned out fine

- The same as `Apex-Prism.html`: viewport "MISSING" (it is on line 1, unquoted); 22 buttons wired by `data-` attributes; `bytePyr_` + mode read on line 1258 and written on line 1289; "todo" matched inside the name `toDoz`; 19 function names twice in two closed scripts; six `min-width` rules; `<title>` after `<body>`.
- The word "brain" is not in the file.

## After the fix (2026-12-23)

- **Status now:** minor problems (the same file as `Apex-Prism.html`, so the same status).
- Problems 1, 2 and 3 are fixed. The fixes were made and tested in `Apex-Prism.html`, then that file was copied over this one. `cmp Apex-Prism.html apex-prism/index.html`: no difference (114,938 bytes).
- **Left:** problem 4 (the clocks), needs Lane. Nothing in `Core-83.html` was touched.
- **Checks on this copy:** fleet_check: 3 of 3 script blocks parse clean, 0 tag problems. fleet_run at 390 and at 1280x800: 0 errors, same as the original.
- Details and the kept original: `docs/fleet/parts/apex-prism.report.md` and `docs/fleet/history/apex-prism/`.
