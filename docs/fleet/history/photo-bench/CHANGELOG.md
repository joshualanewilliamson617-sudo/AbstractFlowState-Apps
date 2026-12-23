# Change log: Photo-bench.html

## 2026-12-23 (fleet fix pass)

Line numbers are the new ones. The file is one line shorter at the top than before, because the extra page shell on old line 1 was removed.

- **What was broken:** On the plain GitHub page nothing could be saved out. Download and both Save video buttons stayed hidden, because they only used the claude.ai save helper.
  **What I changed:** Lines 563 to 565: when the claude.ai helper is not there, the app now uses a plain browser download (a blob link with a `download` name that is clicked by the code). Inside claude.ai nothing changes: the helper is still used first. The buttons show after the same 3 second wait as before.
- **What was broken:** The crop frame could be missing after opening Crop, or stay painted on the photo after leaving Crop, when the panel height did not change.
  **What I changed:** Line 628: a tab press now redraws the photo (`draw();` added at the end).
- **What was broken:** A locked crop shape (Square, 4:5, 9:16, 16:9, Original) could be dragged out of shape at the photo edge, and at the smallest size.
  **What I changed:** Lines 436 to 438: the width is now held to what fits (edge and smallest size) before the height is worked out from it, so the shape is kept.
- **What was broken:** Undo put the crop back but left the shape button (for example Square) lit and locked.
  **What I changed:** Line 475: the saved state now always records the shape (`ar:p.ar||'free'`), so Undo puts it back.
- **What was broken:** "Copy edits to all" and "Put on all photos" were not saved until something else changed.
  **What I changed:** Lines 486 and 471: both now start the save timer (`saveSoon();`).
- **What was broken:** Turn 90° left the crop frame on the same spot of the screen, so it landed on a different part of the photo.
  **What I changed:** Lines 382 to 383: the crop box now turns with the photo by the same quarter turn. Undo still puts both back.
- **What was broken:** "Use this crop on all" on a photo with no real crop wiped every other photo's crop and said "Crop used on all photos". The "Set a crop first" message could never show.
  **What I changed:** Line 459: a full-frame crop with the Free shape now counts as "no crop" and shows "Set a crop first". A full frame with a locked shape chosen is still copied as before.
- **What was broken:** Pressing Space right after opening Cinema pressed Exit and closed it.
  **What I changed:** Line 670: Cinema now puts the keyboard focus on Pause/Play, not on Exit, so Space plays or pauses.
- **What was broken:** The file was wrapped in a second page shell from the claude.ai export (an extra doctype, head and body on line 1, and `</body></html>` twice at the end).
  **What I changed:** Removed old line 1 and the second `</body></html>` at the end. The page now starts at its own `<!doctype html>` (line 1) and ends once (line 771). The removed shell also added phone notch padding on top of the page's own notch padding; the page's own padding (lines 27, 66, 78, 82) is kept.
- **Leftover removed:** Line 684: `swipe.t` was stored and never read. Removed.

### Tested

- Checker: 1 of 1 script blocks parse clean, 0 tag problems, 0 missing ids.
- Run in Edge (no window), phone width and 1280 x 800: 0 errors before, 0 errors after. "Download" now shows on the plain page.
- Temp copy with a test script (deleted after): with no claude.ai host, Download made a blob link click named "Dusk sky-edited.jpg" and a video save made one named "flicker.webm", both with the "Saved" message. With a stand-in claude.ai host, the host save was used and no blob link was made. The same test on the untouched original showed each fault above; on the fixed file each one passed.

### Left for Lane

- Dragging a thumbnail to reorder may not work by finger (report problem 6). Lane's choice between (a) a finger drag always reorders but the strip no longer scrolls by swiping on thumbnails, or (b) press and hold before a drag starts.

### Left as it is (not Lane's choice, just not touched)

- Leftovers that are harmless and not surely unused: the `data-theme` color rules, the hand cursor on the empty-bench message, the always-true `typeof cineSpeed` check, and the older saved-format reading (needed for old sessions).
