## CP3

- **Path:** `CP3.html`
- **Status:** minor problems
- **Read:** all 3,488 lines read with the Read tool, in order. No lines stepped over. No line is longer than 1,500 characters and there are no packed libraries or picture data inside the file.
- **Script check:** 2 of 2 script blocks parse clean (block 1 starts at line 555, block 2 at line 3473). Tag problems: 0.
- **Controls checked:** Fixed controls in the page: 104 buttons, 20 inputs, 3 selects, plus the CP3 name menu and 2 label buttons (Import image, Scan). Controls built by script: 128 button templates, 56 input templates, 11 select templates, 2 made with createElement (many repeat once per tool, layer, shape or scan). Tools: 21 Paint tools, 15 Modeler tools, 4 app menu items. Key shortcuts: about 50 (listed in the description). Every one was traced to a handler by reading. A python pass checked all 334 ids the script asks for: all exist except `mOpenPx` (leftover, no effect; see problem 6). All controls work in the app itself. On the plain GitHub page 11 save controls cannot finish their job (problem 1) and 1 checkbox does nothing (problem 4).

### Problems

1. **Saving does not work on the plain GitHub page** (lines 1346 and 1365-1372, panel at lines 440-447, sure, needs Lane): every Save and Export goes through `saveFile()`, which asks for `window.claude.use('downloads')`. That only exists inside claude.ai. On https://joshualanewilliamson617-sudo.github.io/AbstractFlowState-Apps/CP3.html each save waits about 1 second, then opens the "Save your file" panel. That panel has a preview, "Try saving again" (only shows "Saving isn't available in this view") and "Share / Save to Files" (shown only when the browser can share that file type; mostly phones). There is no download link, though the text at lines 1372 and 1377 names one. Right-click is blocked on the whole page (line 1001), so the preview cannot be saved that way either. The note at line 1363 says "Open CP3 in Chrome or Safari (from its link) to save files freely", which is not true on the plain page. Controls hit: Save PNG, Save transparent PNG, Save blueprint PNG (line 1382); Try saving again (line 1371); Modeler exports STL, OBJ, GLB, DXF, PNG (lines 2731-2756); Save project file .json (line 2779); Record video (line 3048: it records, then cannot save). STL, OBJ, GLB and DXF are packed in a .zip first (line 1367), and browsers often will not share a .zip, so those may have no way out at all. What still works with no Claude host: drawing, all tools, autosave, My projects, My scans, Import, Open project file, Extrude 3D, the Modeler, Scan from photos and video. **Fix:** in `saveFile` (line 1370), when `getDL()` gives nothing, make an object URL and click a hidden `<a download>` link, then show "Saved". Keep the Claude path and the panel as they are for inside claude.ai. Needs Lane only because it is a choice: (a) plain download when the host is missing (smallest, recommended), or (b) also add a visible "Download" link to the "Save your file" panel so the words at lines 1372 and 1377 become true.

2. **A new 2D shape can come back the wrong size after a reload** (lines 2467, 2478 and 2768, sure by reading): while you drag out a 2D shape, its size is written again and again under the same id. Autosave runs 1.5 seconds after the press. If the drag lasts longer than that, autosave stores the half-way size and marks the id as saved, so the final size is never stored. After closing and opening CP3 the shape has the half-way size. **Fix:** at line 2478 add `M.savedPK.delete(mp.d.pk);` before `mSave()`.

3. **An opened project file can come back with the wrong shapes after a reload** (lines 2763 and 2768, possible): a .json project uses shape ids like `p1`, `p2`. If the app has already saved a shape with the same id (likely with a file from another device, or after browser data was cleared), autosave skips it. The scene looks right until CP3 is closed; on the next open those shapes take the older saved settings. **Fix:** in `unpack` (line 2763), when the file carries its own shape settings (`o.P`), give each object a fresh id with `newPK` after `M.nid` is set, so nothing already saved is reused or overwritten (My projects entries stay safe).

4. **Phone to desktop link cannot work on the plain page** (lines 3246-3259, text at lines 2590-2591, sure, needs Lane): the link uses `window.claude.use('room')` and `window.claude.use('assets')`, which exist only inside claude.ai. On the plain page the Scan panel says "Live link isn't available in this view (open CP3 from its claude.ai link, signed in)" and the "Send my scan photos to my other open devices" checkbox does nothing. The help line still says "same Claude account". Nothing breaks. **Fix (Lane's choice):** (a) leave it, since the message is honest, or (b) hide the heading, checkbox and help line when `window.claude` is missing.

5. **Version text does not match** (line 6 and line 364, sure): the browser tab says "CP3 v0.7". The header and the Scan check box (line 3298) say "v0.9". **Fix:** change the title at line 6 to "CP3 v0.9".

6. **Scan check box asks the user to "Send me a screenshot"** (line 3298, sure, needs Lane): the "Check scan" result ends with "Send me a screenshot of this box." On the public page there is no one to send it to. **Fix (Lane's choice):** (a) drop that sentence, or (b) change it to "Take a screenshot of this box if you need help."

7. **Leftover code** (no effect on the user, sure): line 2677 wires an id `mOpenPx` that does not exist (guarded, does nothing); line 3312 `scanPhoto` is never called; line 2351 `pts` from `rdp()` is thrown away on the next line; line 2252 empty `forEach`; line 2686 `fromU` returns its input unchanged; line 2723 unused `st`; line 2955 `(one||L<1e-6?'':'')` adds nothing; line 3020 unused `sc`; lines 3159-3164 can never run (line 3158 returns first); line 3215 unused `nScan`; line 3335 `reach` and `inSweep` are worked out but never used; line 1167 class `seg` has no style. **Fix:** leave them, or remove them in a tidy-up. No feature depends on them.

### Checker flags that turned out fine

- id `wkEye` not found (line 2673): it is built by `numRow('wkEye', ...)` at line 2613.
- id `kv` (my own id pass, line 1421): it is the IndexedDB store name, not a page id.
- "read but never written: cp3_doc" (line 1440): an old-version drawing is read once and moved into IndexedDB. Inside try/catch.
- JSON.parse at lines 1440, 2167, 2331, 2342, 2507, 2513, 2657, 2780, 2841, 3018, 3019: lines 1440 and 2780 are inside try/catch; the rest parse text the app made itself with JSON.stringify.
- "TODO" hits (lines 681, 687, 690, 796, 954, 1017, 1047, 1085): the function name `toDoc`, not a note.
- Duplicate function names `drawDim`, `setTool`, `swatches`: the Paint versions and the Modeler versions live in separate blocks (the Modeler block opens at line 2001).
- `fetch(` at line 3274: reads a picture the user pasted into the paste box. It does not call any outside service.
- `import(`: the checker matched other text; there is no dynamic import in the file.
- Hosts: `http://www.w3.org` is the SVG namespace (5 times); `https://cdnjs.cloudflare.com` is three.js (line 1448).
- `bImport` never named in script: it is a label for the file input `fileIn`, which is wired.
- No visible text says "brain". No "coming soon" page, no console or alert calls, no dead links, no bare buttons.
- Touch events 0: the app uses pointer events (49), which cover touch, pen and mouse. Viewport tag is present.

## After the fix (2026-12-23)

- **Status:** minor problems (only Lane's choices are left).
- **Fixed:**
  - Problem 1: saving now works on the plain GitHub page. `saveFile` (lines 1370-1371) hands the file over as an ordinary download when there is no Claude host. Proven on temp copies: with no host, a PNG and an STL (as `m-stl.zip`) each clicked a download link and returned saved; with a stand-in host, both went through the host's `save` and no link was clicked; with a host that refuses, the "Save your file" panel opened as before.
  - Problem 2: line 2480, `M.savedPK.delete(mp.d.pk)` added before `mSave()`.
  - Problem 3: proven by reading and by a test on a temp copy (ids `p1,p1,p2` in a file became fresh `p5,p5,p6`; a My projects style scene kept its ids). Line 2765, `unpack` gives fresh shape ids when the file carries its own shape settings.
  - Problem 5: line 6, title is now "CP3 v0.9".
- **Left, and why:**
  - Problem 1, part (b): a visible "Download" link in the "Save your file" panel, and the wording of its notes: Lane's choice.
  - Problem 4 (phone to desktop link on the plain page): needs Lane.
  - Problem 6 ("Send me a screenshot of this box"): needs Lane.
  - Problem 7 (leftover code): left in place; no effect.
- **Checks:** 2 of 2 script blocks parse clean, 0 tag problems. Page run at 390 and 1280 wide: 0 errors, same as the untouched original (0 and 0).
