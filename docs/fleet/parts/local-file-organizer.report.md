## File Organizer

- **Path:** `Local-File-Organizer.html`
- **Status:** minor problems
- **Read:** all 1,193 lines, with the Read tool. Nothing stepped over. No line is over 3,000 characters.
- **Script check:** pass. `fleet_check.py Local-File-Organizer.html`: 1 of 1 script blocks parse clean, 0 tag problems.
- **Controls checked:** 45 kinds (Pick a folder, Rescan, Change folder, Stop, 4 tabs, 4 sort buttons, 3 switches, sub-folder tick boxes, filter box, per-folder tick box / Hide / Show all, per-file tick box, "Include subfolders" button, "List moves in the log", "Move N files", log Clear, Find duplicates, Move extra copies, per-set tick box and keep button, Undo this run, Show moves, 6 controls per category, Add category, Save to this folder, Export, Import, Reset to defaults, the pop-up's Cancel and OK, and the Enter / Space key on Import). All 45 have working code. All 32 `data-act` names in the page are handled, in the click handler (lines 1097 to 1138), the change handler (lines 1143 to 1173) or the input handler (lines 1174 to 1181).

### On the plain GitHub page

- No `window.claude`, no `window.storage`, no outside file. Nothing in it depends on the Claude host.
- The folder chooser needs a secure page that is not inside a frame. The GitHub page is both, so it works there in Chrome or Edge on a computer.
- "Export" uses a plain blob link with `download` (lines 1132 to 1135), so it works there too.

### The file-moving code, traced (this app changes real files)

- Never overwrites: the plan gives a numbered name to anything that clashes (lines 536 to 540, compared without upper / lower case). At move time the name is checked again twice (`freeNameIn` on line 600, `entryExists` on line 350).
- Copy path (lines 362 to 373): the original is removed only after the copy exists and has the same size. If the original cannot be removed, the copy is taken away again and the original stays.
- Direct move path (lines 351 to 360): if it throws, the code looks at what is really on disk before deciding whether the move happened, and falls back to copy only when the original is still there and the destination is still free.
- Empty-folder clean-up (line 627) and undo's folder clean-up (line 664) use a remove that fails on a folder with anything in it, so they cannot delete files.
- Undo reads paths from `.file-organizer.json`; any path with `.` or `..` or a backslash is refused (line 338), and every path is walked from the picked folder, so undo cannot reach outside it.
- A file named like a destination folder is caught and the group is marked "blocked" (lines 519 to 520).
- Duplicates are confirmed by contents, not by name or size alone (lines 732 to 742), and are moved, never deleted.
- All four confirm pop-ups (Move, Undo, Move duplicates, Reset categories) return "no" on Cancel or Escape.

### Problems

1. **A web address ending in `#selftest` skips every confirm box** (lines 817 and 1186 to 1189, sure, needs Lane): this is a test hook left in the file. With `#selftest` on the end of the address, "Move N files", "Undo this run", "Move extra copies" and "Reset to defaults" all act at once with no "are you sure". It also puts the app's insides on `window.__fo`. Nobody reaches it by accident, but a link with that ending would open the page in that state. **Fix:** Lane's choice: keep the hook for testing, or take out line 1187 (`S.autoConfirm = true`) so the test hook stays but the confirm boxes always show.
2. **After "Stop", the page says things that are not true** (lines 925, 959 and 1104 to 1106, sure, small): stopping a read empties the file list and the plan. The list then says "No files to sort here at the top level" and the bottom bar says "Working out the plan…" and stays that way. The log does say "Stopped reading the folder. Press Rescan to try again." **Fix:** after a stop, show that same sentence in the list and the bar (one flag set on line 1105 and tested at the top of `binsHTML` and `barHTML`).
3. **The first click after editing a category can be lost** (line 1160, possible): leaving a category's name box or extensions box after changing it redraws the whole page. If the box is left by clicking a button ("Save to this folder", "Add category", Up, Down, Remove, a tab), the button under the mouse is replaced between the press and the release, and the click may do nothing, so the button has to be clicked twice. Could not be proven here because no browser may be run on this laptop. **Fix:** in that `change` case, put off the redraw until after the click (a short timer, about a quarter of a second, is enough).
4. **A crash in the middle of a run can leave a few moves out of the undo record** (line 609, possible, small): during a run the record is written at most once every 3 seconds, and again at the end. Closing the tab is covered (line 1182 asks first). A browser crash or power cut is not: the moves from the last few seconds are done but not written down, so Undo would not put those files back. No file is lost; they are in their new folders. **Fix:** write the record before each batch of moves rather than after (for example every 25 files as well as every 3 seconds).
5. **Picking a code project as the main folder gets no warning** (line 444, possible, needs Lane): sub-folders that look like code projects are left out "so they keep working", but the test is skipped for the picked folder itself (`if (path)`). If the picked folder is the project, its top-level files are planned into Code, Documents and so on like any others. Dry run is on at start and the move asks first, so nothing happens without two decisions by the person. **Fix:** Lane's choice: leave it, or log one warning line when the picked folder holds a project marker.

### Leftovers (no effect for the person using the app)

- Line 278: `forceCopy` can only be switched on through the test hook.
- Line 1078: the id `panel` is never asked for.
- No `console.log`, no commented-out blocks, no duplicate functions, no "TODO" or "coming soon". The word "brain" does not appear.

### Checked and fine

- Loads: one script and one style, both closed. No outside file at all. No path points at this laptop.
- Script errors: every function called exists. The 8 ids the code asks for (`app`, `bar`, `bins`, `dlg`, `hdr-folder`, `log`, `logcount`, `progress`) all exist, 4 in the page and 4 in markup the code builds before asking.
- Saving: no localStorage. The three `JSON.parse` calls are safe: line 284 copies the page's own start list; line 390 (the undo record) and line 1164 (an imported file) are inside try/catch, and what comes out is checked field by field (`cleanCategories` on lines 377 to 385, the run filter on lines 392 to 396).
- Text from file names, folder names and the record goes through `esc()` everywhere it is put in the page.
- Busy states: Move, Undo, Find duplicates, Move duplicates, Rescan and Change folder are all greyed out or refused while another job runs (`S.busy` tests on lines 570, 635, 716, 753, 795 and the `disabled` marks). The sort buttons, switches and tick boxes stay live during a move; a move works from the list it started with, so changing them does not change a run in progress.
- A newer read or plan cancels an older one cleanly (`scanToken`, `planToken`).
- Phone and desktop: viewport tag present; all controls work by `click` and `change`; the layout drops to one column at 980 px and hides the size and date columns at 640 px; nothing is fixed-width.
- The home page links it as `Local-File-Organizer.html` (repo `index.html` line 123), same upper and lower case.

### Checker flags that turned out fine

- "Leftovers: line 571 `const todo = []`" and the six lines after it: `todo` is the name of the list of files to move, not a to-do note.
- "ids asked for: 0": the app uses `$('#id')` on top of `querySelector`; checked by hand, see above.
- "Buttons and controls in the page's own HTML: none": every control is built by the script and handled by `data-act`.
- "touch events: 0": the app needs only clicks.
- "key names tested: ' ', Enter": the Import button's keyboard support (line 1141).

## After the fix (2026-12-23)

- **Status:** minor problems (only the two "needs Lane" items are left).
- **Fixed:**
  - Problem 2 (after "Stop" the page said untrue things): the list and the bottom bar now say "Stopped reading the folder. Press Rescan to try again." until the next read (lines 269, 437, 925, 960, 1109). Proven with a made-up folder in memory.
  - Problem 3 (first click after editing a category could be lost): when the edit is ended by a press, the redraw waits a quarter of a second (lines 1099, 1100, 1165 to 1168). Keyboard use is unchanged. Proven by reading and by a test that the button is no longer replaced at the press; a real mouse could not be used here, so Lane should try one click on "Add category" straight after typing a name.
  - Problem 4 (crash could leave moves out of the undo record): the record is now also written after every 25 files (line 609). This narrows the gap; it cannot close it fully. On a very large run (tens of thousands of files) the extra writes cost some time.
- **Checked the same before and after:** 60 made-up files in memory were sorted into the same folders with the same names by the original and the fixed file, the record held all 60 moves, and Undo put all 60 back.
- **Left, and why:**
  - Problem 1 (`#selftest` skips every confirm box, now lines 817 and 1194 to 1197): needs Lane.
  - Problem 5 (no warning when the picked folder is a code project, line 444): needs Lane.
  - Leftovers `forceCopy` (line 278, part of the test hook) and the id `panel` (line 1080): left in place; harmless.
  - New note, not changed: "Move extra copies to Duplicates" writes the undo record only at the end of its run, so it has the same crash gap as problem 4 had.
- **Re-test:** `fleet_check.py`: 1 of 1 script blocks parse clean, 0 tag problems. `fleet_run.py` at 390 and at 1280 x 800: 0 errors, the same as the untouched original.
- **Kept original:** `docs/fleet/history/local-file-organizer/original/Local-File-Organizer.html`; change log beside it.
