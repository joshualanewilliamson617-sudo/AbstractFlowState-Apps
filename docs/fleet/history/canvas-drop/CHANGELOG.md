# Change log: canvas-drop.html

## 2026-12-23 (fleet fix pass)

Line numbers are the new ones (one line was added at 478, so lines after it are one higher than in the report).

- **What was broken:** "Back up" did nothing on the plain GitHub page. It packed the backup and then only said "Saving files isn't available in this view", because it only used the claude.ai save helper. "Export PNG" in Studio could only show the picture to press and hold.
  **What I changed:** Line 478 (new line inside `saveFile`): when the claude.ai helper does not exist at all, the file is saved with a plain browser download (a blob link with a `download` name that is clicked by the code), and the message is "Saved" plus the file name. Inside claude.ai nothing changes. The picture sheet and the old message are still there as the last fallback.
- **What was broken:** On a very slow device the storage could open after the app had already given up waiting (4 seconds) and started without saving. From then on the app would read and write the real storage while the screen showed things held in memory.
  **What I changed:** Line 436: if storage opens after the wait has ended, it is closed and not used (`if(done){r.result.close();return}`). Proven by reading only; it could not be made to happen in a test.
- **What was broken:** A hand-typed broken address such as `canvas-drop.html#%` stopped the page with a script error.
  **What I changed:** Line 563: the address is read inside try/catch and falls back to Explore.
- **Leftover removed:** Line 660: `studioBlob` was declared and never used. Removed.

### Tested

- Checker: 1 of 1 script blocks parse clean, 0 tag problems, no id used twice.
- Run in Edge (no window), phone width and 1280 x 800: 0 errors before, 0 errors after. (In this tool the page is still on "Setting up Canvas Drop…" when it looks, both before and after, because the storage start takes longer there than the tool waits.)
- Temp copy with a test script (deleted after): with no claude.ai host, pressing "Back up" on the original made no file and showed "Saving files isn't available in this view"; on the fixed file it made one blob link click named "canvas-drop-backup-2026-12-23.json" and showed "Saved". With a stand-in claude.ai host the host save was used and no blob link was made. With a stand-in host whose save fails, the old message still shows and no blob link is made.
- Broken address test: on the original, changing the address to `#%` gave "URIError: URI malformed" at line 562; on the fixed file there is no error and Explore opens.

### Left for Lane

- The two "Coming later" tiles in Tools, "CP3 3D modeler" and "Paint Time Lapse" (report problem 2): turn them into links to those pages, or leave them.
- The backup does not hold Studio drawings and the page does not say so (report problem 3): add the drawings to the backup, or add a few words by the button.

### Left as it is (not Lane's choice, just not touched)

- Other leftovers, harmless and left because removing them is not surely safe or changes nothing: `pendingFromStudio`, the unused `old` and the `ST.size` swap in the brush preview, the `else` branch of `seed()`, the `data-theme` color rules, the id `pDropTxt`.
