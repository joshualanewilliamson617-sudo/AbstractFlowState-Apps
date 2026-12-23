## Canvas Drop

- **Path:** `canvas-drop.html`
- **Status:** minor problems
- **Read:** all 1057 lines, with the Read tool, in seven pieces. Nothing stepped over. No line is longer than 3000 characters (checked first with python; the script lines are dense, 94,508 characters in 676 lines, and were all read).
- **Script check:** pass. `fleet_check.py canvas-drop.html`: 1 of 1 script blocks parse clean, 0 tag problems, no id used twice. The app finds elements with its own `$("#id")` helper, which the checker does not follow, so ids were checked with a python pass: 128 ids asked for; the 9 not found as plain text are all built at run time (`bS`, `bO`, `lyO` and their value labels by `sliderRow`, `lL0..2` / `lU0..2` by a counter, `v-` plus the view name) and exist.
- **Controls checked:** 56 fixed ones in the page (9 links, 27 buttons, 14 inputs, 2 drop-downs, 1 text box, 2 labels that act as buttons, the drawing canvas) and about 40 kinds built by script (category chips, feed pieces, artist rows, hearts, detail sheet buttons, report reasons, artist preview, edit piece, portfolio, edit page, review lists, confirm sheet, brush / shape / fill / symmetry / color / layers / drawing-menu / saved-drawings sheets), plus 17 key shortcuts (Escape, Up, Down, Enter, Space on a piece, Ctrl+Z, Ctrl+Shift+Z, Ctrl+Y, Ctrl+S, hold Space, B, E, G, I, U, [, ], 0), the mouse wheel, middle/right drag and the two-finger pinch. Every one has working code behind it. One of them ("Back up") cannot do its job on the GitHub page (problem 1), and two tiles are placeholders (problem 2).

### Problems

1. **"Back up" does nothing on the GitHub page** (lines 475 to 479 and 757 to 759, sure): files are saved through `window.claude.use("downloads")`, a helper that only exists when the page is opened inside claude.ai. On the plain GitHub page it is missing, so "Back up" packs the backup and then only shows "Saving files isn't available in this view". No file is made, so "Restore backup" has nothing to restore from. "Export PNG" in Studio (line 1035) falls back to showing the picture with "Press and hold the image, then choose to save or download it", which works on a phone; on a desktop it needs a right-click, which the words do not say. **Fix:** in `saveFile` (line 478/479), when the helper is missing, make a plain browser download: create an `<a>` with `download=name` and `href=URL.createObjectURL(data)`, click it, then revoke the URL. Keep the claude.ai path as it is and keep the picture sheet as the last fallback. This makes both buttons work everywhere and changes no look.
2. **Two "Coming later" tiles in Tools** (lines 348 and 349, sure, needs Lane): "CP3 3D modeler" and "Paint Time Lapse" are greyed tiles that cannot be tapped. Both apps already exist in this repo (`CP3.html`, `paint-lapse.html`, also `lapse-369.html`). **Fix:** Lane's choice: (a) turn the two tiles into links to those pages, or (b) leave them as they are until the tools are joined to Canvas Drop for real. Nothing else depends on them.
3. **The backup does not hold Studio drawings** (line 757/758, possible, needs Lane): the backup takes settings, artists, posts and their pictures. The saved drawings (`drafts` store) are left out, and the page does not say so; the line above the button reads "Everything is saved on this device". Someone who backs up, clears the browser and restores loses every Studio drawing that was not posted. Also the `settings` in the file are written but never read back on restore (line 760 to 765). Marked possible because it may be meant. **Fix:** Lane's choice: (a) add the drawings to the backup and restore (bigger file), or (b) add a few words by the button, for example "Posts and pages only. Studio drawings are not in the backup."
4. **Slow storage start can split the data in two** (line 436, possible): `idbOpen` gives up after 4 seconds and the app starts in memory mode, but if the database then opens late, line 436 still sets `DB.db`. From then on reads and writes go to the real database while the posts on screen point at pictures held in memory, so pictures go blank and new posts mix with the old data. Only on a very slow or busy device; could not be proven by reading alone. **Fix:** in `r.onsuccess` only keep the database when the wait has not already ended: `r.onsuccess=()=>{if(done){r.result.close();return}DB.db=r.result;fin(true)}`.
5. **A hand-typed broken address stops the page** (line 562, possible): `decodeURIComponent(location.hash…)` throws on an address such as `canvas-drop.html#%`. At start the setup screen is already gone by then, so the page shows the bars and an empty middle. No button in the app makes such an address. **Fix:** wrap the decode in try/catch and fall back to "explore".

### Leftovers (no effect for the person using the app)

- Line 659: `studioBlob` is declared and never used; `pendingFromStudio` is set (664, 665, 952) and never read.
- Line 967: `old` is made and never used; the `ST.size=12 … ST.size=save` swap on 969/975 changes nothing the loop reads.
- Line 549: the `else` branch of `seed()` can never run; `seed` is only called as `seed(true)` (line 1049).
- Lines 14 to 16: the `data-theme` colour rules are never used; no code sets `data-theme`. Light and dark still follow the device setting.
- Line 307: the id `pDropTxt` is never used.
- No `console.log`, no commented-out code blocks, no duplicate functions, no "TODO", no lorem ipsum.

### Checked and fine

- Loads: one script block and one style block, both closed. The script sits at the end of the body, after every element. Outside files: Google Fonts only. No path points to this laptop.
- Script order: `route()` reads `ST` (line 566, 662) which is declared later (line 768), and `pushU` reads `lyrRefresh` (declared line 1011). Both only run after the whole script has run (`init()` is the last line), so nothing is read too early.
- Every function called exists. Confirm sheets (`ask`) replace the open sheet and settle their promise once, whichever way they close.
- Saving: `cd-studio` is written (line 922) and read (line 923) with the same name, inside try/catch, and every value is checked for type before use. Database reads at start sit in try/catch (line 1047/1048); settings are checked field by field. The restore reads the file inside try/catch and checks its shape (line 760); restored artists, links and post status are cleaned before use.
- Safety of text: everything typed by a person goes through `esc()` before it is put in the page; links must be `https:` (`safeUrl`); the blur picture must be a real image data address (`safeData`).
- Phone: viewport tag present; the canvas uses pointer events (touch, pen and mouse) with `touch-action:none`; the color square and hue strip use pointer events; buttons are 44 px; safe-area padding; a sideways-phone layout.
- Honest wording: the Review note (line 341) and the share box (line 700) say plainly that this is one device only and that a web link comes later. These are not empty placeholders.
- The home page links it as `canvas-drop.html` (repo `index.html` line 109), same letters.
- The word "brain" is not in the file.
- Tour: none.
- Inside claude.ai versus GitHub: the only host feature used is the downloads helper (line 475). Everything else (feed, posting, portfolio, review, studio, saving in the browser) is plain browser code and works the same on GitHub.

### Checker flags that turned out fine

- "ids asked for: 1": the checker does not follow `$("#id")`; ids were checked by hand as written above.
- Lines 838, 860, 873 and 879 listed under "Leftovers and placeholders": these are the function `toDoc` and its calls; the checker matched the letters "toDo" as a to-do note. They are real code.
- "fixed widths of 480px or more: 4": all four are `min-width` media rules that change the layout on wide screens; none forces a width on a phone.
- "touch events: 0, mouse events: 0": the app uses pointer events (12) and clicks, which cover touch, pen and mouse.
- "JSON.parse on lines 760, 923": both are inside try/catch with a fallback.
- "web hosts named inside scripts: https://www.youtube.com": the owner's sample profile link (line 523), shown as a link pill; nothing is loaded from it.
- "showSaveFilePicker/download links: 0": true, and that is problem 1.

## After the fix (2026-12-23)

- **Status now:** minor problems (same as before; what is left are the two choices for Lane).
- **Fixed (3 of 5; line numbers are the new ones):**
  1. "Back up" and "Export PNG" now save a real file on the plain GitHub page through a plain blob download when the claude.ai helper does not exist (line 478). Inside claude.ai the helper path is unchanged, and the picture sheet and the old message stay as the last fallback. Proven by a test.
  4. Storage that opens after the 4 second wait has ended is now closed and not used (line 436). Proven by reading only.
  5. A broken address such as `#%` no longer stops the page; it opens Explore (line 563). Proven by a test.
- **Leftover removed:** `studioBlob` (line 660).
- **Left, and why:**
  - Problem 2 (two "Coming later" tiles): needs Lane.
  - Problem 3 (backup does not hold Studio drawings): needs Lane.
  - Other leftovers (`pendingFromStudio`, the unused `old` and `ST.size` swap, the `else` branch of `seed()`, the `data-theme` rules, the id `pDropTxt`) are harmless and were left.
- **Checks:** `fleet_check.py`: 1 of 1 script blocks parse clean, 0 tag problems. `fleet_run.py` at phone width and at 1280 x 800: 0 errors on the original, 0 errors on the fixed file.
- **History:** `docs/fleet/history/canvas-drop/` (ORIGINAL.md, original/canvas-drop.html, CHANGELOG.md).
