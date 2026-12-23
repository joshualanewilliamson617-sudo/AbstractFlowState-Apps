## Photo Bench

- **Path:** `Photo-bench.html`
- **Status:** broken (on the plain GitHub page nothing can be saved out: no photo, no video. Editing itself works.)
- **Read:** 773 of 774 lines read with the Read tool (lines 1 to 196 and 198 to 774). Line 197 was stepped over: it is one statement, `const SEED="data:image/jpeg;base64,...";`, 439,501 characters long. A python check showed it is nothing but base64 picture data from the first quote to the last: a JPEG of 329,596 bytes, 1200 wide by 1600 tall, starting with the JPEG start mark and ending with the JPEG end mark. It is the built-in "Dusk sky" sample photo. It is not a library and holds no code.
- **Script check:** pass. `fleet_check.py Photo-bench.html`: 1 of 1 script blocks parse clean, 0 tag problems, 0 ids asked for but missing, no inline handlers.
- **Controls checked:** 104. That is 64 buttons and 10 inputs in the page, 12 Adjust sliders and 7 look buttons built by script, 3 kinds of built lists (photo strip thumbnails, group chips, merge chips), 4 keys (Esc, Left, Right, Space in Cinema) and 4 gestures (drag or tap on the photo, swipe or tap in Cinema, drop, paste). Every one has real code behind it. On the plain GitHub page 97 work: Download and the two Save video buttons never appear, and the 4 Clip length buttons have nothing to act on (problem 1).

### Host features (claude.ai only)

- The app uses one: `window.claude.use('downloads')` (line 562). It waits up to 3 seconds for it (line 561).
- Inside claude.ai: Download (line 559), Save video in Flicker (line 532) and Save video in Cinema (line 729) appear and save through the host's save prompt.
- On the plain GitHub page: `window.claude` does not exist, so `dl` stays empty, and line 563 keeps all three buttons hidden for good. `saveFile` (line 556) also does nothing without it.
- Everything else works the same on GitHub: adding photos, all seven tabs, Cinema, and keeping work between visits (that part uses the browser's own IndexedDB, not `window.storage`).
- No visible text promises a download, so no promise is broken. The feature is simply missing.

### Problems

1. **Nothing can be saved out on the GitHub page** (lines 556 to 563, sure): Download, Save video (Flicker) and Save video (Cinema) only show when the claude.ai downloads helper is there. On GitHub they stay hidden, so an edited photo, a merge or a video can never leave the page. The Clip length buttons (line 165) still show but only feed the hidden Save video. **Fix:** in the start-up block at line 561 to 563, when `window.claude.use` is not found, set `dl` to a small stand-in with the same `save({filename,data})` shape that makes a blob link with the `download` attribute, clicks it, and answers `{status:'saved'}`. All three buttons then appear and work, and nothing changes inside claude.ai.
2. **Crop frame can be missing, or left on the picture, after a tab change** (lines 620 to 626, sure when the panel height does not change): pressing a tab does not redraw the photo. The redraw only happens because the panel under the photo changes height (line 626). When two panels are the same height (both at the 34% height limit, as on a phone held sideways or a short window), nothing redraws. Then opening Crop shows no frame until the photo is dragged, and leaving Crop leaves the dark frame painted on the photo until the next change. **Fix:** add `draw();` at the end of the tab click code on line 625.
3. **A locked crop shape can be dragged out of shape at the photo edge** (lines 436 to 438 with 418 to 419, sure): with Square, 4:5, 9:16, 16:9 or Original chosen, dragging a corner outward past the edge makes the height hit its limit while the width keeps growing. Traced: Square on a 4:3 photo starts 0.75 wide and full height; drag the corner 0.1 wider and the frame is 0.85 wide and still full height, no longer square. **Fix:** on line 437, when the new height or width would go past the photo edge, shrink both together so the shape is kept, before `clampCrop`.
4. **Undo does not put the crop shape button back** (line 474, sure): `stateOf` records `ar` (the shape), but a photo that never had a shape has no `ar`, and the saved copy drops it. After Square then Undo, the crop goes back but Square stays lit and the next corner drag is still locked square. **Fix:** on line 474 write `ar:p.ar||'free'`.
5. **"Copy edits to all" and "Put on all photos" are not saved until something else changes** (lines 470 and 485, sure): both change the other photos but do not start the save timer. If the page is closed right after, those changes are gone on the next visit. Any later edit saves them. **Fix:** add `saveSoon();` to both lines.
6. **Dragging a thumbnail to reorder may not work by finger** (lines 349 to 361, CSS line 64, possible, needs Lane): the strip scrolls sideways by touch. When a finger drags a thumbnail, the browser is free to take the move as a scroll and send `pointercancel`, which line 361 treats as "drag ended". The strip's label says "press and drag to reorder". With a mouse it works. Could not be proven without a phone. **Fix:** Lane's choice, because both ways change how the strip feels: (a) `touch-action:none` on the thumbnails, so a finger drag always reorders but the strip no longer scrolls by swiping on thumbnails, or (b) a short press-and-hold before a drag starts, so a quick swipe still scrolls.
7. **Turn 90° does not turn the crop with the photo** (line 383 with 289 to 293, possible): the crop is kept as fractions of the picture as it is shown. After a crop, pressing Turn 90° (or moving Straighten) keeps the same fractions on the turned picture, so the frame lands on a different part of the photo. **Fix:** in the Turn 90° code, turn the crop box by the same quarter turn (new x = 1 - y - h, new y = x, swap w and h).
8. **"Use this crop on all" with no crop clears every other photo's crop** (lines 458 and 624, possible): opening the Crop tab gives a photo a full-frame crop (line 624), so the "Set a crop first" message on line 458 can never show. Pressing the button on an uncropped photo replaces every other photo's crop with the full frame and says "Crop used on all photos". **Fix:** on line 458 also treat a full-frame crop (x 0, y 0, w 1, h 1) as "no crop" and show "Set a crop first".
9. **Space right after opening Cinema presses Exit** (lines 667 and 686, possible): opening Cinema puts the keyboard focus on Exit. Space is meant to play or pause, but line 686 skips it when a button has focus, so the browser presses Exit and Cinema closes. After a click on the picture, Space works as meant. **Fix:** on line 667 focus `cPlay` instead of `cExit`.
10. **The file is wrapped in a second page shell** (line 1 and lines 772 to 774, sure, harmless today): line 1 is a full `<!doctype html><html><head>...<body>` from the claude.ai export, and line 2 starts the real page with its own doctype, `<html>`, `<head>` and `<body>`. The end has `</body></html>` twice. Browsers repair this and the page loads, but it is not well-formed HTML. **Fix:** remove the line 1 shell and the last `</body></html>` on line 774. The inner page already has its own charset, viewport, `[hidden]` rule and safe-area padding.

### Leftovers (no effect for the person using the app)

- Lines 16 and 18: the `data-theme` color rules are never used; no code sets `data-theme`. Dark and light still follow the device (line 15).
- Line 38: the empty-bench message has a "clickable" hand cursor but no click code. The file picker inside it does work.
- Line 519: `typeof cineSpeed==='function'` is always true.
- Line 681: `swipe.t` is stored and never read.
- Lines 222 to 224 and 481: `p.nodes`, `p.web`, `p.sym` are an older saved format, still read so old sessions open. Keep.
- No `console.log`, no commented-out code, no duplicate functions, no "TODO" or "coming soon", no empty tabs.

### Checked and fine

- Loads: one script block, two style blocks, all closed. Outside files: only the Google Fonts link (lines 8 and 9). No path points at this laptop. The home page links `Photo-bench.html` with the same upper/lower case (repo `index.html` line 113).
- Script errors: every function called exists. The script is at the end of the page, after every element it uses. Ids built at run time (`s-` + slider name, `o-` + slider name, `p-` + tab name) all exist: the 12 Adjust sliders are built on lines 376 to 382 before anything reads them.
- Saving: no localStorage. IndexedDB `photobench` / `session` / `v1` is written by `saveNow` (line 743) and read by `restore` (line 749). Both are wrapped in try/catch, a missing or damaged record falls back to the sample photo, and a photo that cannot be decoded is skipped.
- The two `JSON.parse` calls (lines 474 and 481) only read text the app has just made with `JSON.stringify`.
- Phone: viewport tag present, pointer events on the photo, the strip and Cinema, `touch-action:none` on the photo while Crop, Nodes or Text is open and on Cinema, 16px text box (no zoom jump), no fixed widths.
- Full screen is asked for only if the browser has it (line 664), so Cinema still opens as a full-page layer on an iPhone.
- HEIC photos that the browser cannot open give the message "could not be opened" (line 576) and the rest still load.
- The word "brain" appears nowhere.

### Checker flags that turned out fine

- "key names tested in code: declined, rate_limited": these are error codes from the save helper (line 558), not keys.
- "fetch( calls: 1": line 597, only used when a picture link from another site is dropped on the page. It is not an API call.
- "JSON.parse on lines 474, 481": see above, safe.
- "written (setItem): none": correct, the app keeps its work in IndexedDB instead.
- "id helper found": the checker followed `$('id')` and found 0 missing; the run-time ids were checked by reading.

## After the fix (2026-12-23)

- **Status now:** minor problems (was broken). Saving out works on the plain GitHub page. One item waits for Lane.
- **Fixed (9 of 10; line numbers are the new ones, one less than above because old line 1 is gone):**
  1. Download and both Save video buttons now work on the GitHub page through a plain blob download when the claude.ai helper is missing (lines 563 to 565). Inside claude.ai the helper is used as before.
  2. A tab press redraws the photo, so the crop frame shows and clears as it should (line 628).
  3. A locked crop shape keeps its shape at the photo edge and at the smallest size (lines 436 to 438).
  4. Undo puts the crop shape button back (line 475).
  5. "Copy edits to all" and "Put on all photos" are saved right away (lines 486 and 471).
  7. Turn 90° turns the crop with the photo (lines 382 to 383). Proven by a test: before, the picture after the turn differed from the same area turned; after, it matches.
  8. "Use this crop on all" with only a full frame and the Free shape now says "Set a crop first" and changes nothing (line 459). Proven by a test.
  9. Cinema opens with the focus on Pause/Play, so Space plays or pauses (line 670). Proven by reading and a focus test.
  10. The second page shell is gone (old line 1 and the doubled ending).
- **Leftover removed:** `swipe.t` (line 684).
- **Left, and why:**
  - Problem 6 (thumbnail reorder by finger): needs Lane.
  - Straighten still does not move the crop (part of problem 7's note; the report's fix covers Turn 90° only).
  - Other leftovers (the `data-theme` rules, the hand cursor on the empty message, the `typeof cineSpeed` check, the old saved-format reading) are harmless and were left.
  - Problem 10 could not be looked at on a phone with a notch. The removed shell added notch padding a second time; the page's own notch padding is kept.
- **Checks:** `fleet_check.py`: 1 of 1 script blocks parse clean, 0 tag problems, 0 missing ids. `fleet_run.py` at phone width and at 1280 x 800: 0 errors on the original, 0 errors on the fixed file. On the fixed file "Download" shows on the plain page.
- **History:** `docs/fleet/history/photo-bench/` (ORIGINAL.md, original/Photo-bench.html, CHANGELOG.md).
