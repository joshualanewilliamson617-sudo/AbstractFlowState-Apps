## Lapse 369

- **Path:** `lapse-369.html`
- **Status:** broken (on the plain GitHub page the preview is covered and the video cannot be saved; see problems 1 and 2. Both are small fixes.)
- **Read:** all 679 lines, with the Read tool, in three pieces. Nothing stepped over. No line is longer than 3000 characters (checked first with python).
- **Script check:** pass. `fleet_check.py lapse-369.html`: 1 of 1 script blocks parse clean, 0 tag problems, no id used twice. The app finds elements with its own `$('#id')` helper, which the checker does not follow ("ids asked for: 0"), so every id was checked by hand while reading: all ids the script asks for exist in the page (the four crop sliders `cr0` to `cr3` are built by script and found by `data-cr`).
- **Controls checked:** 42 fixed ones in the page (29 buttons, 4 study links, 7 inputs of which 3 are hidden file pickers, the timeline strip, the tap on the preview) and 9 kinds built by script (3 pattern chips plus the "Custom" status chip, 10 stepper buttons, per-moment jump / −5 / +5 / ✕, 4 shape chips, 2 fit chips, 2 size chips, 4 crop sliders), plus 3 key shortcuts (Space, Left, Right). Every one has working code behind it. On the GitHub page 3 of them are blocked by the cover of problem 1 (the two start-screen buttons and the tap on the preview) and 1 cannot do its job (Save video, problem 2).

### Problems

1. **Things meant to be hidden are not hidden, so a dark "Working…" cover sits on the preview all the time** (lines 27, 31, 33, 65 with 135, 136, 179, 262, 265; sure, by reading; not run in a browser): the page hides things with the `hidden` attribute, but its own CSS gives those same things a `display` value (`#busy`, `#empty` and `#bigplay` are `display:grid`, every `.btn` is `display:inline-flex`). A page's own `display` rule beats the browser's built-in rule for `hidden`, and the only rule the page adds is for `.panel[hidden]` (line 59). What the person gets on the GitHub page:
   - The busy cover (`#busy`, 78% dark, "Working…" and later the last busy words such as "Looking through the recording…") is over the preview from the start and never leaves. The preview can only be seen dimly through it.
   - It lies on top of the start screen, so "Load drawing video" and "Try the demo drawing" there cannot be tapped (the same buttons in the Source tab still work), and tapping the preview to play does nothing.
   - The "Bring in a drawing" words and the big round Play button stay on the picture after a recording is loaded.
   - "Remove" (finished picture), "Cancel" (export) and "Save video" show all the time, even when there is nothing to remove, cancel or save. Pressing them then does nothing.
   - Things that do hide correctly: the tab panels, the pop-up line, the snapshot box, the progress bar and the result player.
   Unclear from the code: whether the claude.ai host adds a rule of its own that hid these when Lane used it there. **Fix:** one CSS line in the style block: `[hidden]{display:none!important}`. Nothing else changes.
2. **"Save video" cannot save on the GitHub page, and the words point the wrong way** (lines 608, 611, 613, 614; sure): saving goes through `window.claude.use('downloads')`, which only exists inside claude.ai. On the GitHub page it is missing, so after an export the page says "Saving files is not available in this view. Open this page in Claude on the web or in the Claude app to save it." and the button only repeats that. The finished video does play in the page; on a desktop the player's own menu may offer a download, on a phone there is no sure way to get the file. **Fix:** when the helper is missing (`dl===null`), let "Save video" do a plain browser download: an `<a>` with `download="lapse369-<stamp>.<ext>"` and `href=outURL`, clicked by script; and drop the "open in Claude" line in that case. The claude.ai path stays as it is.
3. **The settings stay live while a video is being exported** (lines 573, 599 to 610, possible): each frame of the export reads the plan, the look settings and the loaded recording as they are at that moment. If the person changes a number, adds or removes a moment, presses "Find slow moments", changes the crop or loads another recording while the export runs (it can take minutes), the rest of the video is built from the new settings and the file comes out mixed or with the wrong length. Just switching tabs is safe. Marked possible because it needs the person to change something mid-export. **Fix:** at the start of `doExport` set `inert` on the four other panels and the Source buttons, and take it off in the `finally` on line 610.
4. **After loading, the big Play button does not come up and the small one can show the wrong icon** (line 442, sure, small; seen only once problem 1 is fixed): `setSource` sets `playing=false` by hand and never calls `setPlaying(false)`, which is the only place that shows the big Play button and resets the Play/Pause icon. So after a load the big button stays away until the first pause, and if a load happens while the old one was playing the small button keeps showing "pause" although nothing plays. One tap puts it right. **Fix:** in `setSource`, replace `playing=false` with a call to `setPlaying(false)` after `S.src=s`.
5. **"Export video" does nothing and says nothing when no recording is loaded** (line 600, sure, small): the other buttons say "Load a recording first." **Fix:** in the `#go` handler, show the same line when `S.src` is empty.
6. **Colours need a newer browser** (line 12, possible): every colour is set with the CSS `light-dark()` function, which older browsers do not know (roughly: Chrome and Edge before 123, iPhone Safari before 17.5). There the page falls back to plain default colours: no card or page background, default text colour, flat buttons. It still works. Could not be proven here without such a browser. **Fix:** add an `@supports not (color:light-dark(#000,#fff))` block that sets the same variables to the light values, with a `prefers-color-scheme:dark` block for the dark ones.
7. **Saved settings are not shape-checked** (line 299, possible, very unlikely): the saved text is parsed inside try/catch, but if the stored `look.crop` were ever not a list, line 299 would throw and the whole page would stop. The app itself always writes a list, so this needs damaged storage. **Fix:** use the saved crop only when `Array.isArray(...)` and its length is 4.

### Leftovers (no effect for the person using the app)

- Line 384: the helper `once` is defined and never used.
- Line 674: `window.__lapse` is a test hook left in the page.
- Line 13: the `data-theme` rules are never used; no code sets `data-theme`.
- Lines 106 and 107: CSS for `details` and `summary`, and `select` in line 16, but the page has none of these.
- Line 345: `cropRect(src,img)` never uses its second input.
- Lines 387, 395: the temporary addresses made for loaded videos and pictures are never released; they go when the page is closed.
- No `console.log`, no commented-out code, no duplicate functions, no "TODO", "coming soon" or empty tab.

### Checked and fine

- Loads: one script block and one style block, both closed; the script is at the end of the body, after every element. Outside files: Google Fonts only. No path points to this laptop.
- The four study links (lines 199 to 202) were opened once from here: the Stanford PDF (Fei-Fei and others, 2007), the arXiv page (an eye-tracking study of people looking at paintings, 2016) and the PMC article (Carbon, 2017, with the 17 s and 25 s figures) all answer and match what the page says. The University of Arizona page refused an automatic visit (error 403), so it could not be confirmed here; it may still open in a normal browser.
- Every function called exists. Names are all declared before they are used at run time.
- The plan maths was traced: moments that overlap are pushed back to follow each other, short gaps play at the slow-moment speed instead of a fast run, and each fast run's top speed is set so the run takes exactly the "Fast run" time.
- The MP4 writer (lines 542 to 571) was read box by box (ftyp, moov, mvhd, trak, tkhd, mdia, mdhd, hdlr, minf, vmhd, dinf, stbl, stsd with avc1 and avcC, stts, stss, stsc, stsz, stco, mdat): sizes, order and the offset to the video data are right; width and height are always even. If the encoder gives no setup data or frames come out of order, it falls back to canvas recording.
- Cancel works in both export paths. A second export cannot start while one runs.
- Saving: `lapse369.v1` is written (line 300) and read (line 298) with the same name; the read has try/catch and defaults; missing fields fall back to the built-in values. The second `JSON.parse` (line 656) reads undo text the page made itself.
- Text from file names goes through `esc()` before it is put in the page; the corner text is only drawn on the canvas.
- Phone: viewport tag; the strip uses pointer events with `touch-action:none`; all buttons are at least 44 px; cards fall to one column.
- Inside claude.ai versus GitHub: the only host feature is the downloads helper (line 611). Loading, planning, preview and export are plain browser code.
- The home page links it as `lapse-369.html` (repo `index.html` line 111), same letters.
- The word "brain" is not in the file.
- Tour: none.

### Checker flags that turned out fine

- "ids asked for: 0": the checker does not follow `$('#id')`; ids were checked by hand.
- "Saving: written `l:KEY`, read `l:KEY`": the checker saw the variable name. The real key is `lapse369.v1` (line 296).
- "touch events: 0, mouse events: 0": the strip uses pointer events; everything else is `onclick`, which covers touch and mouse.
- "addEventListener calls: 4; .onclick= style: 43": handlers are set with `.onclick`, `.onchange`, `.oninput` and `.onpointer…`; all were traced.
- "JSON.parse on lines 298, 656": 298 has try/catch and a default (but see problem 7 for the shape); 656 parses the page's own undo text.
- "@media rules: 1": the layout uses auto-fit grids and `min()` sizes instead of media rules; nothing has a fixed width.

## After the fix (2026-12-23)

- **Status now:** clean.
- **Fixed (all 7 problems; line numbers are the new ones):**
  1. Hidden things are hidden again: `[hidden]{display:none!important}` (line 60). Tested: with no source, `#busy`, `#bigplay`, "Remove", "Cancel" and "Save video" all have `display:none`; before the fix they were `grid` / `flex`.
  2. "Save video" works on the plain page: when the Claude helper is not there at all, it clicks a plain blob link with a `download` name and says "Download started." (lines 614, 617, 619). Tested on a temp copy with no host: one link click, address starts `blob:`, name `lapse369-20261223-0600.mp4`, no error, link removed afterwards. The untouched original in the same test made no click and showed the "open in Claude" line. Inside Claude the helper path is unchanged (if the helper is there but refuses, the old message still shows).
  3. The Source, Rhythm, Slow moments and Look panels are locked (`inert`) during an export and unlocked after (lines 608, 616). Tested: locked right after the export starts, unlocked after a cancelled export.
  4. `setSource` calls `setPlaying(false)` (line 450). Tested: the big Play button shows after loading the demo.
  5. "Export video" with nothing loaded says "Load a recording first." (line 675). Tested.
  6. Fallback colours for browsers without `light-dark()` (lines 118 to 123). Proven by reading only; no old browser here to try it on. Newer browsers skip the block.
  7. A damaged saved crop no longer stops the page (line 306). Tested: with a bad saved crop the original threw "is not iterable" at line 299 and the page stopped; the fixed page loads with 0 errors.
- **Leftover removed:** the unused helper `once`.
- **Left, and why:** the `window.__lapse` test hook, the unused `data-theme` / `details` / `summary` / `select` style rules, the unused second input of `cropRect`, and the unreleased temporary addresses: harmless, and not sure enough to remove. Nothing needs Lane.
- **Not tested:** a real export to the end and a real file landing in Downloads (the no-window browser cannot do that), and the save inside Claude (code path unchanged).
- **Checks:** `fleet_check.py`: 1 of 1 script blocks parse clean, 0 tag problems, no id used twice. `fleet_run.py` at 390 and 1280: 0 errors, same as the original (0 and 0). The original's first words on screen included "Working…"; the fixed page's do not.
