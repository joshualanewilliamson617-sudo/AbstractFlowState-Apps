# Change log: Analyzer.html

## 2026-12-23 (fleet fix pass)

- **What was broken:** On the plain web page the two Download buttons did not save a file. They only copied the text and asked the person to make the file by hand.
  **What I changed:** When the Claude host is missing, the buttons now save a real .csv file through a plain download link. Inside Claude the path is exactly as before, and the copy fallback is still there if saving fails. (lines 1610-1611)
- **What was broken:** After Open CSV file, Replace table, New empty table, Send landings to Table, an example button or the tutorial, Undo said "Nothing to undo" and the old table was lost, though two messages promised Undo would bring it back.
  **What I changed:** `loadTable` now keeps the old table (with its file name) as the one Undo step, so one Undo brings it back. The four `snap()` calls just before it were dropped because they were wiped anyway. (lines 1596, 1531, 1601, 1603, 1607, 1974)
- **What was broken:** "Start the tutorial" swapped the person's table for the Video stats example without a word.
  **What I changed:** It now shows "Loaded the Video stats example. Undo brings your table back." and Undo really does. The 20 tour steps are untouched. (line 2211)
- **What was broken:** A changed cutoff, keep-rows mode or main column was not saved until the table itself was edited.
  **What I changed:** These now save when changed. (lines 1556, 1560)
- **What was broken:** The rhythm command for Python failed when the first step was negative (`--rhythm "-2,3"`).
  **What I changed:** The command is now written `--rhythm="-2,3"`, which Python accepts. (lines 2160, 2162)
- **What was broken:** The Groups and Over time Python command came out broken when the main column's name had a space.
  **What I changed:** The swap now takes the whole quoted name. (lines 1414-1415)
- **What was broken:** "Update line N" stayed on screen after "New rhythm" and did nothing.
  **What I changed:** The button is now hidden or shown before the early exit in `renderEditor`. (lines 1816-1817)
- **What was broken:** Insert row added a row that could not be seen while a search or row filter was on.
  **What I changed:** Insert row now clears the search and the show-rows list, like the "+ row" buttons, and keeps the new row selected. (line 1518)
- **What was broken:** The "compare lines" Python command left out the start, so Python could give different counts than the app.
  **What I changed:** When the lines share one start and start mode the command adds `--start` and `--start-mode`. When they differ, a note line above the command says the script uses one start for all lines. (lines 2161-2163)
- **What was broken:** A pick in "Make a new column" snapped back on any redraw (window resize, phone turned) before Add was pressed.
  **What I changed:** The two lists now store the pick when it is changed. (line 1585)
- **What was broken:** A very large table (about 125,000 rows and up) failed to open with no message, and the histogram failed the same way. Proven with a 300,000-row test.
  **What I changed:** Four "biggest of all rows at once" calls became plain loops. (lines 1054, 1203, 1498, 1605)
- **What was broken:** On the Python tab, when the browser blocks copying, the text went into the paste box on the hidden Table tab and wiped what was in that box.
  **What I changed:** On the Python tab the command or the script is now selected in place, with a message saying so. The paste box is left alone. (lines 1612, 1622-1623)
- **Leftovers removed:** `f.r>0?'When':'When'` is now just `When` (line 1342); a line that set an empty name to empty was removed (line 1827).

## Left for Lane

- Nothing in the report needed Lane.
- Not changed, for the record: Undo brings back the old table and its file name, but not the old cutoff and keep-rows mode.
- Not changed: two more "all at once" calls on the Over time chart (lines 1244 and 1381) could fail the same way with more than about 125,000 dates. The report did not list them.
- Not changed: the other harmless leftovers the report lists (data-theme hooks, the viewport meta tag, the unused `#rhLandMsg` line, a half comment, tour flags that are never read).
