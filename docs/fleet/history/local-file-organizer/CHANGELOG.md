# Change log: Local-File-Organizer.html

## 2026-12-23 (fleet fix pass)

No fix changes which files are moved, where they go, or what they are named. A test with 60 made-up files in memory gave the same folders and names before and after, and Undo put all 60 back.

- **What was broken:** after pressing "Stop" while a folder was being read, the list said "No files to sort here at the top level" and the bottom bar said "Working out the plan…" for good. Neither was true.
  **What I changed:** a "stopped" flag (line 269) is set when Stop is pressed (line 1109) and cleared when a new read starts (line 437). While it is set, the list (line 925) and the bar (line 960) both say "Stopped reading the folder. Press Rescan to try again.", the same sentence the log already used.
- **What was broken:** on the Categories tab, leaving a name or extensions box by clicking a button redrew the page between the press and the release, so the button under the pointer was replaced and the click could be lost.
  **What I changed:** when the change comes right after a press (within a tenth of a second), the redraw waits a quarter of a second so the click lands first (lines 1099, 1100 and 1165 to 1168). Leaving the box with the keyboard redraws at once, as before. The category itself is still updated straight away.
- **What was broken:** during a move the undo record was written at most once every 3 seconds, so a crash or power cut could leave the last few seconds of moves out of it.
  **What I changed:** the record is now also written after every 25 files (line 609). A test run of 60 files wrote it 3 times where it used to write once. This makes the gap smaller; it cannot close it fully (the move in progress at the moment of a crash can still be missing).

## Left for Lane

- The `#selftest` web-address ending (lines 817 and 1194 to 1197) still skips every "are you sure" box. Keep it for testing, or take out the `S.autoConfirm = true` line.
- Picking a code project as the main folder gives no warning (line 444). Leave it, or log one warning line.
- Not in the report, seen while reading: "Move extra copies to Duplicates" writes the undo record only at the end of its run (line 787), so it has the same crash gap. Not changed, because the report did not list it.
- Leftovers left in place: `forceCopy` (line 278) belongs to the test hook above; the unused id `panel` (line 1080) does no harm.
