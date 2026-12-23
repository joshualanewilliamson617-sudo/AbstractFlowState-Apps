## Analyzer

- **Path:** `Analyzer.html`
- **Status:** minor problems
- **Read:** all 2,227 lines, with the Read tool. Nothing stepped over. Lines 528 to 1006 are not code the page runs: they are the Python script `data_analyzer.py` kept as text for the Python tab. They were read too, and the text was copied to a temp folder and run with Python 3.12 to check it (it parses, the sample run works, the rhythm run works); the temp files were deleted.
- **Script check:** pass. `fleet_check.py Analyzer.html`: 1 of 1 script blocks parse clean (the second block is `type=text/plain`, data), 0 tag problems, no inline handlers, no duplicate ids.
- **Controls checked:** 134. In the page: 7 tab links, 49 buttons, 26 inputs, 17 drop-down lists, 1 text area, 5 fold-out boxes. Built by script: 10 kinds (sheet cells, the dashed add row and column, column headings, row headings, outlier chips, group table headings, saved-line tick box, Edit and Delete, ranked pair rows). 3 touch and mouse surfaces (2D grid, correlation grid, 3D view). 16 key actions (4 arrows, Tab, Enter, F2, Delete/Backspace, Ctrl+Z, type-to-edit, 4 editor keys, Esc for the tutorial, paste). Every one has real code behind it. 2 do not do what their label says on the plain GitHub page (problem 1), and Undo cannot do what three messages promise (problem 2).

### Host features (claude.ai only)

- The app uses one: `window.claude.use('downloads')` (line 1609). It does not use `window.storage`; saving is plain localStorage.
- Inside claude.ai: "Download table .csv" and "Download kept rows .csv" save a file through the host's save prompt.
- On the plain GitHub page: `window.claude` does not exist, so both buttons copy the CSV text to the clipboard and say "Downloads are not available here, so the CSV was copied instead. Paste it into a text file named …" (line 1613). No file is saved.
- Everything else works the same on GitHub. Line 4 (`claude:viewport-fit-sides`) and the `data-theme` hooks (lines 20, 25, 1645) are host leftovers with no effect.

### Problems

1. **The two Download buttons do not download on the GitHub page** (lines 1609 to 1618, sure): the buttons say "Download table .csv" and "Download kept rows .csv". The Python tab (line 493) and the tutorial (lines 2182 and 2195) tell the person to save the table with them. On GitHub they only copy the text and ask the person to make the file by hand, which is hard on a phone. **Fix:** at line 1609, when `window.claude.use` is not there, use a small stand-in with the same `save({filename,data})` shape that makes a blob link with the `download` attribute and clicks it. Nothing changes inside claude.ai, and the copy fallback stays for when that fails.
2. **"Undo brings the old one back" is not true, and a replaced table is lost** (line 1595, with 1600, 1602, 1606 and 1972 to 1973, sure): Open CSV file, Replace table, New empty table and Send landings to Table all take a snapshot for Undo and then call `loadTable`, which empties the undo list (`UNDO.length=0`). Undo then says "Nothing to undo." Two messages promise the opposite: "Started a new empty table. Undo brings the old one back." (line 1606) and "Undo brings your old table back." (line 1973). The four example buttons replace the table the same way. The old table is also overwritten in the saved copy about 0.7 seconds later. **Fix:** in `loadTable`, empty the undo list first and then put one snapshot of the old table on it (and drop the `snap()` calls just before the four `loadTable` calls). One Undo then brings the old table back after any replace.
3. **"Start the tutorial" replaces the person's own table without asking** (line 2208, sure): if the table has no column named "views", the tutorial loads the Video stats example over it. Because of problem 2 it cannot be undone, and the saved copy is overwritten. **Fix:** the fix for problem 2 makes it undoable; also show the line "Loaded the Video stats example. Undo brings your table back." in `#ioMsg` when this happens.
4. **Cutoff, keep-rows mode and main column are not saved when changed** (lines 1556, 1558 to 1561, 1632, sure): these are part of what `uda2` stores, but `save()` only runs after a table change (line 1555) or a column rename (line 1525). Change the cutoff, close the page, come back: the old cutoff is there. **Fix:** call `save()` at the end of `setFilter` (line 1556) and in the slider code on line 1560.
5. **The rhythm command fails in Python when the first step is negative** (line 2158 and 2159, sure, tested): the command is written as `--rhythm "-2,3"`. Python's argument reader takes a value that starts with a minus as a new flag and stops with "argument --rhythm: expected one argument". Run in Python 3.12 to confirm. `--rhythm="-2,3"` works. **Fix:** write `--rhythm="…"` (with the equals sign) on lines 2158 and 2159.
6. **The Groups and Over time command comes out broken when the main column's name has a space** (lines 1414 and 1415, sure): the code swaps the column in the command with a pattern that stops at the first space. With a main column called `total views` and a different Measure picked, `--column "total views"` becomes `--column likes views"`, which will not run. **Fix:** use the pattern `/--column (?:"[^"]*"|\S+)/` on both lines.
7. **"Update line" can show when no line is being edited** (lines 1814 and 1818 to 1819, sure): after editing a saved line, pressing "New rhythm" empties the steps, and `renderEditor` returns on line 1814 before it hides the Update button. The button stays, still reading "Update line N", and does nothing when pressed, until a step is typed. **Fix:** move lines 1818 and 1819 above the early return on line 1814.
8. **Insert row adds a row that cannot be seen while a search or row filter is on** (line 1518, sure): the "+ row" buttons clear the search box and the show-rows list first (line 1506), but Insert row does not. A new blank row never matches a search and is hidden by "Only kept rows" and "Only dropped rows", so nothing seems to happen. **Fix:** clear the search and the show-rows list in Insert row the same way line 1506 does.
9. **The "compare lines" command uses one start for every line** (line 2159, sure for lines with different starts): the app compares saved lines each with its own Start and Start mode, but the command has no `--start` or `--start-mode`, so Python treats all of them as start 0, mode 0. If any of the first three saved lines starts elsewhere, Python prints different shared counts than the app. It also uses only the first three saved lines without saying so. **Fix:** when the lines share one start and mode, add `--start` and `--start-mode` to the command; when they differ, add a comment line above the command saying the script uses one start for all lines.
10. **Choices in "Make a new column" can snap back before Add is pressed** (lines 1540 and 1586, possible): the two column lists have no change code; their choice is only read when Add column is pressed. Any redraw in between (window resize, phone turned, light/dark switch) refills both lists from the stored choice and the person's pick is lost. **Fix:** add change code that stores the pick in `S.nc.a` and `S.nc.b`, as the other lists do.
11. **A very large file may fail to open with no message** (lines 1054, 1203, 1498 and 1604, possible): `Math.max(...rows.map(…))` and `Math.min(...all)` hand every row to one function call. Browsers have a limit on that (roughly 100,000 and up); past it the call throws, and nothing in the file-open code catches it, so the page just does nothing. Could not be proven without a browser run. **Fix:** replace those four spread calls with a plain loop.
12. **When the clipboard is blocked on the Python tab, the fallback text goes to a box on another tab** (lines 1610, 1620 and 1621, possible): the fallback puts the text in the paste box and says "the text is selected in the paste box. Copy it from there." That box is on the Table tab, which is hidden while the Python tab is open, and anything the person had in the box is overwritten. Only happens where the browser refuses clipboard writes. **Fix:** on failure from the Python tab, select the text in the `#pyCmd` or `#pySrc` block instead.

### Leftovers (no effect for the person using the app)

- Lines 20, 25 to 29 and 1645: `data-theme` colors and watcher; no code or control sets `data-theme`. Dark and light still follow the device.
- Line 4: the `claude:viewport-fit-sides` meta tag does nothing outside claude.ai.
- Line 1342: `f.r>0?'When':'When'` gives the same word both ways.
- Line 1825: `if(!RY.draft.name){RY.lines[RY.sel].name='';}` changes nothing.
- Line 1949: a half-finished comment.
- Line 464: the `#rhLandMsg` status line is never written to.
- Tutorial flags that are set and never read: `main`, `mode`, `cmpcol`, `paste`, `rename`, `file`, `sample_…`, `dl`, `rhEdit`, `rhSave`, `rh3dOpen`.
- No `console.log`, no commented-out code blocks, no duplicate functions, no "TODO" or "coming soon", no empty tabs.

### Checked and fine

- Loads: one page, one head, one body, all tags closed. Outside files: Google Fonts (lines 5 to 7) and three.js r128 from cdnjs (line 2068, a real address, loaded only when 3D is opened, with a clear message and a retry if it fails). No path points at this laptop. The home page links `Analyzer.html` with the same upper/lower case (repo `index.html` line 117).
- Script errors: every function called exists; the script is at the end of the page; `timeBodyHTML` is set (line 2215) before the Over time tab can need it; a python pass over the script found 185 ids asked for with `$('#id')` or by name (the 6 chart canvases included) and every one is in the page.
- Saving: `uda2` is written on line 1633 and read on line 2218 inside try/catch, with checks that the columns and rows are lists; a missing or damaged value falls back to the Video stats example. `uda2-rhythms` is written on line 1771 and read on line 1772 inside try/catch, each line is cleaned, and a missing or damaged value falls back to the four example lines.
- Text typed by the person (cell values, column names, line names) is escaped with `esc()` or set with `textContent` everywhere it is shown.
- The Python text matches the app: same percentile rule, same population standard deviation, same outlier fences, same rhythm rules. The default rhythm gives "hit on step 11 at X 38, Y 5" in Python.
- The tutorial: all 20 steps point at parts that exist; all 14 task checks use flags that the matching control really sets; the sample it loads has every column the tasks name.
- Phone: viewport tag, pointer events with pinch on all three drawing surfaces, `touch-action:none` on them, layouts stack under 720, 860 and 520 px.
- The word "brain" appears nowhere.

### Checker flags that turned out fine

- "fixed widths of 480px or more: min-width:640px in .vrow": the landings rows sit inside `.vlist`, which scrolls sideways in its own box (line 163), so the page itself does not get wider.
- "ids asked for: 0": the app looks things up with `$('#id')` (querySelector), which the checker does not follow. Checked with a small python pass instead: 185 ids asked for, 0 missing.
- "block 1 line 528: type=text/plain": the Python script shown on the Python tab; data, not page code.
- "JSON.parse on lines 1772, 2218": both inside try/catch with a `'null'` fallback.
- "web hosts named inside scripts: cdnjs.cloudflare.com": the three.js loader, see above.
- "built inside scripts: button 3, input 1": the saved-line Edit and Delete buttons, the outlier chips and the show tick box; all handled by click code on their parent lists (lines 1581 and 1846).

## After the fix (2026-12-23)

- **Status:** clean.
- **Fixed, all 12 problems** (line numbers are in the fixed file; the original copy is in `docs/fleet/history/analyzer/original/`):
  1. Download buttons save a real .csv on the plain page through a blob link (lines 1610-1611). The inside-Claude path is unchanged.
  2. Undo brings the old table back after any replace (`loadTable` line 1596, `undo` line 1531).
  3. The tutorial says when it loads the example, and Undo brings the person's table back (line 2211). Tour steps untouched.
  4. Cutoff, keep-rows mode and main column are saved when changed (lines 1556, 1560).
  5. Rhythm command written as `--rhythm="…"` (lines 2160, 2162).
  6. Column names with a space no longer break the Groups and Over time command (lines 1414-1415).
  7. "Update line" hides after "New rhythm" (lines 1816-1817).
  8. Insert row clears the search and row filter so the new row shows (line 1518).
  9. The compare-lines command carries the shared start, or a note when starts differ (lines 2161-2163).
  10. "Make a new column" picks are stored (line 1585).
  11. Four spread calls replaced with loops (lines 1054, 1203, 1498, 1605).
  12. Blocked copy on the Python tab selects the text in place (lines 1612, 1622-1623).
- **Leftovers removed:** the `'When':'When'` choice (line 1342) and the no-effect name line (line 1827).
- **Proven by test** (temp copies with a test script, run with `fleet_run.py`, then deleted; the same tests failed on the original): paste a small table, edit a cell, Undo twice (cell back, then old table and file name back); download with no host gives a link named `my_data.csv` holding `a,b / 1,2 / 3,4`; tutorial message and Undo; Insert row with a search on; mode and cutoff saved; spaced column name; Update button; rhythm commands (also run in Python 3.12: `--rhythm "-2,3"` fails, `--rhythm="-2,3"` works); a 300,000-row table (original: "Maximum call stack size exceeded"); blocked copy on the Python tab; new-column pick kept after a redraw.
- **Checks:** `fleet_check.py`: 1 of 1 script blocks parse clean, 0 tag problems. `fleet_run.py` at 390 and at 1280x800: 0 errors, same as the original (0 and 0). The embedded Python text and the 20 tour steps are byte-for-byte the same as the original.
- **Left, and why:**
  - Undo after a replace does not bring back the old cutoff and keep-rows mode (only the table and its file name). Not in the report; left alone.
  - Lines 1244 and 1381 (Over time chart) use the same "all at once" calls and could fail past about 125,000 dates. Not in the report; left alone.
  - The other leftovers in the list above (data-theme hooks, viewport meta tag, `#rhLandMsg`, the half comment, unread tour flags) do no harm and were left.
