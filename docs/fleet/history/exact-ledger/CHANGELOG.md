# Change log: Exact-Ledger.html

## 2026-12-23 (fleet fix pass)

- **What was broken:** On the plain GitHub page the four Download buttons (digits, .txt, .md, folder) made no file. They copied the text and showed "Copied".
  **What I changed:** In `save()` (line 812): when there is no Claude host at all, the text is now saved as a real file through a plain blob link with the file's name. Inside Claude nothing changed: the host's own download is still used, and if the host has no download helper the text is still copied as before. If the plain link fails, it also falls back to the copy.
- **What was broken:** An answer that never repeats (a root or π) made much bigger, such as `π×10^30`, kept fewer digits after the point than the page said. The tag said "correct to 50 digits" and the digit finder gave 0 for places that were never worked out.
  **What I changed:** Line 741: for an answer that is not exact, the number of known digits is now worked out from the stored fraction and the size of the whole part, and is never more than before. The tag, the note, the download text and the finder's limit all use it. `π×10^30` at 50 digits now says 26 and the finder stops at 26 (checked in python against the true digits of π). Ordinary answers (`√2`, `π`, `π÷π`, `1000000+√2`) still say 50. The digits shown on screen did not change. Also run alone, before and after: `π×10^70`, `π-π` and `√2×1000` finish at once with the same answer; only `π×10^70` changes its label, from 50 to 0, because none of its digits after the point were ever worked out.
- **What was broken:** "+ Folder" let you make a second folder with the same name as the one that was open.
  **What I changed:** Line 868: a new folder with a name that already exists is always refused. Rename works as before.
- **What was broken:** The last 0.7 seconds of typing in a note could be lost if the page was closed right away.
  **What I changed:** Line 947: when the page is hidden or closed and saving is in this browser, anything not yet saved is written at once.
- **What was broken:** "Saved in this browser" was shown even when the browser's storage was full and nothing was saved.
  **What I changed:** Lines 935, 939 and 941: `lsSet` now reports if the write worked, and `persistLocal` fails when it did not, so the "Couldn't save" line that was already there shows. The names and shape of the saved data did not change.
- **What was broken:** `2^π` or `2^√2` gave an error message ending in a fraction hundreds of digits long.
  **What I changed:** Lines 455 and 471: numbers over 20 digits in that message are shortened (first 10, last 6, and the count). The message was 656 characters and is now about 230.
- **Leftover removed:** `decText()` (old lines 684 to 694), which nothing called.

## Left for Lane

- Problem 3 (a very long calculation cannot be stopped): not fixed. It could not be timed on this laptop, and a time limit would also stop honest long sums on a slow phone. How long to wait is Lane's choice.
- Other leftovers in the report (two lines in `addHistory` that do nothing, unused arguments, test exports, Claude host tags) were left alone: they are harmless and some touch saved data.
- Inside Claude, when the host has no download helper, the "Downloads aren't available here" message is still replaced by "Copied" a moment later. Left as it was so the Claude path is unchanged.

## 2027-01-01: also carried inside Number Field

- Lane asked for Exact Ledger to be joined to the Board cursor in Number Field. A copy of this page is now carried inside `number-field.html` and opened by a button there. This page itself is not changed.
- **If this page changes, the copy inside Number Field must be put in again** (see `number-field-notes.md`).
