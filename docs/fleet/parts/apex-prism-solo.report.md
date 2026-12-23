## Apex Prism (solo copy)

- **Path:** `Apex-Prism-solo.html`
- **Status:** minor problems
- **Read:** 976 lines. A line-by-line compare (a small script, plus `diff`) shows 975 of them are word for word the same as lines already read with the Read tool in `Apex-Prism.html`: solo lines 1 and 3 to 94 are its lines 1 and 3 to 94; solo 95 to 128 are its 180 to 213; solo 129 to 199 are its 215 to 285; solo 200 to 972 (the whole script) are its 387 to 1159; solo 973 to 976 are its 1933 to 1936. The one line that differs is line 2, the title ("Apex Prism" here, "Prism Byte" there). Those 975 lines were not read a second time in this file; line 2 and the join points (lines 93 to 132 and 966 to 976) were read here to confirm. Nothing stepped over. `cmp` also shows this file is the same, byte for byte, as `apex-prism/originals/Apex-Prism-original-2026-12-17.html`.
- **Script check:** 1 of 1 script blocks parse clean. Tags: 0 problems. No outside files.
- **Controls checked:** 19 buttons (5 modes, 2 patterns, 3 difficulties, New game, Reset view, Auto-spin, ◀ Slide, Slide ▶, Restart this puzzle, Sound, Call black, Call white) and the pyramid (tap, ring drag, turn-the-view drag). All have real code behind them and all work. No links, sliders, text boxes or key shortcuts.

### Problems

1. **Two fingers on the pyramid at once can leave a ring stuck out of place** (lines 697 to 710 and 742 to 754; sure, needs two fingers down at the same time): a second finger starts a new drag over the first one, and the half-slid ring is never put back. The ring stays drawn part-way round and stones stop answering taps until the ring is grabbed again, a Slide button is pressed, or New game is pressed. (Pressing New game with one finger while another is sliding a ring also throws an error on line 740, with no lasting harm.) **Fix:** in the `pointerdown` handler start with `if (drag) return;` and store `id: e.pointerId` in `drag`; in the `pointermove` handler and in `end` return when `drag && e.pointerId !== drag.id`. This is problem 2 of `Apex-Prism.html` (there at lines 884 to 897 and 929 to 941).

The other three problems of `Apex-Prism.html` are in the Byte Pyramid part or in the switch between the two sections, which this file does not have.

### Notes (not problems)

- This copy is meant to stay "exactly as it was before the merge" (change log). A fix here would make it differ from the locked original, which is fine (the original in `apex-prism/originals/` stays untouched), but Lane may want the solo copy and `Apex-Prism.html` fixed together.
- The "Sound on / off" button is only on the Calm card. Flip also plays the tap tone, and there is no sound button on the Flip card.
- It has no home page button (on purpose, per the change log). It is reached only by its file name.
- Leftovers, no effect for the player: unused CSS (`.pz-check`, `#pzPct`, the three-column `.pz-ctl` and `.pz-call` rules, `--pz-body`, `--pz-red`, `--pz-mono`); unused function inputs (`flipTap` x and y, `fadeTo` x). No console output, no commented-out code.
- The word "brain" is not in the file. No placeholder text.

### Checker flags that turned out fine

- "viewport tag: MISSING": false alarm. Line 1 has the viewport tag (written without quotes).
- 12 buttons "whose id never appears in any script": all are wired by `data-mode`, `data-key`, `data-diff` and `data-call` on lines 911 to 914.
- "Fixed widths of 480px or more": both are `min-width` screen-size rules.
- `<title>` and `<meta>` on lines 2 and 3 come after `<body>` opens on line 1; browsers still use them.
- `drag` (line 696) is used in `draw` above it; `draw` only runs later.
- Saving: `apexMemBest` is read on line 239 and written on line 373, both in try/catch, read as a number with 0 as the fallback.

## After the fix (2026-12-23)

- **Status now:** clean.
- **Fixed:** problem 1, two fingers leaving a ring stuck (lines 698, 707, 710, 713, 746). The same change as in `Apex-Prism.html`. Proven with a temp-copy test that sends made-up pointer events (original: ring stuck, 0 stones answering; fixed: ring settled, 28 answering).
- **Was it right to edit this file:** yes. `apex-prism/CHANGELOG.md` says this solo copy is the editable one and the files in `apex-prism/originals/` are the locked backups. The locked backup was not touched; this file now differs from it by these 5 lines.
- **Left:** the script error when New game is pressed while another finger slides a ring (now line 742): real, no lasting harm, no fix was written for it, left.
- **Checks:** fleet_check: 1 of 1 script blocks parse clean, 0 tag problems. fleet_run at 390 and at 1280x800: 0 errors, same as the untouched original (0 and 0).
- **Original kept:** `docs/fleet/history/apex-prism-solo/original/Apex-Prism-solo.html`. Changes logged in `docs/fleet/history/apex-prism-solo/CHANGELOG.md`.
