## Exact Ledger

- **Path:** `Exact-Ledger.html`
- **Status:** minor problems
- **Read:** all 1,001 lines, with the Read tool. Nothing stepped over. No line is over 3,000 characters.
- **Script check:** pass. `fleet_check.py Exact-Ledger.html`: 2 of 2 script blocks parse clean, 0 tag problems, 54 ids asked for and 0 missing.
- **Controls checked:** 75 (29 keypad keys, the expression box, 2 order buttons, the Digits list, 2 tabs, 4 phone bar buttons, "Open history", "Clear history" with Clear / Keep, 4 buttons on each history item, 21 in Notes, 4 in the digit ledger, 3 key shortcuts). All 75 do something. 4 of them (the Download buttons) do not do what their label says on the GitHub page (problem 1).

### On the plain GitHub page (no Claude host)

- The app asks for three Claude host features on lines 968 to 971: `claude.use("downloads")`, `claude.use("db")` and `claude.use("user")`.
- With no `window.claude`, line 968 goes straight to `loadLocal()`. Notes, folders and history are then kept in localStorage. This works, and the line under the notes says "Saved in this browser".
- `downloads` stays empty, so every file save falls into the copy path on line 822.

### Problems

1. **The four Download buttons do not download** (lines 816, 821 to 824, 869, 916 and 917, sure): "Download digits", "Download .txt", "Download .md" and "Download folder" all call `save()`. On the GitHub page there is no `downloads` helper, so the text is copied to the clipboard and no file is made. The message that explains this ("Downloads aren't available here, so the text was copied instead") is replaced a moment later by the plain "Copied" from `copyText`, so the person presses Download, sees "Copied", and has no file. **Fix:** in `save()`, when `downloads` is empty, make a plain blob link with `download=filename` and click it. Keep the copy path only for when that fails.
2. **An irrational answer made much bigger loses digits, and the page still says they are known** (lines 479 to 484, 645, 761 and 798, sure, rare): a root or π is kept to the Digits setting plus 12 spare digits. Multiplying it by more than 10^12 (or moving the point right more than 12 places) uses up the spare digits and more. Traced with numbers for `π×10^30` at 50 digits: the answer shows 32 digits and stops with no "…", the tag says "irrational · correct to 50 digits", and the finder gives 0 for position 40 where the true digit is 4. The 32 digits shown are right; the claim about 50 and the finder answer for places 33 to 50 are wrong. **Fix:** for an answer that is not exact, take the number of known digits from the stored fraction (the length of its bottom number, less the 12 spare digits) instead of from the Digits setting, and use that number in the tag, the note and the finder's limit on line 645.
3. **A long calculation cannot be stopped** (lines 664 to 669, 451 and 601 to 602, possible): there is no time limit and no cancel. A heavy sum keeps the worker busy, the result box stays on "Working…", and every later calculation and digit search waits behind it until the page is reloaded. Two ways to reach it by reading: a power with three decimal places at a high Digits setting (for example `2^0.001` at 20,000 digits builds a number of about 20 million digits on line 451), and an exact fraction whose bottom number has thousands of digits (the repeat-length search on line 602 runs up to 3,000,000 rounds on it). Could not be timed here, because the code cannot be run on this laptop. **Fix:** in `call()`, start a timer with each request; if it runs out, `worker.terminate()`, make a new worker, and answer with "That took too long. Try fewer digits."
4. **A folder can be made twice with the same name** (line 875, sure, small): the check lets a name through when it is the same as the folder that is open, and that is meant for Rename. With "+ Folder" it means typing the open folder's name (for example "General" while General is open) adds a second folder with that name. Both buttons show the same notes. **Fix:** on line 875 refuse an existing name whenever `kind==="new"`.
5. **The last half second of typing in a note can be lost** (lines 945 to 947, sure, small): notes are written 0.7 seconds after the last key. Nothing writes them when the page is closed, so closing the tab right after typing drops the last words. **Fix:** on `pagehide`, call `persistLocal()` when saving is local.
6. **"Saved in this browser" is shown even when the save failed** (lines 942, 945 and 946, possible): `lsSet` swallows a full-storage error and `persistLocal` always reports success. History items keep the whole exact fraction; an irrational answer at 20,000 digits is about 40,000 characters, and 150 of those pass the browser's limit of about 5 million. From then on notes and history stop saving, with no warning. It needs heavy use at the highest Digits settings. **Fix:** have `lsSet` return true or false and make `persistLocal` fail when it is false, so the "Couldn't save" line that is already there on line 945 shows.
7. **A power with a root or π in it gives an error message hundreds of digits long** (line 470, sure, small): `2^π` or `2^√2` is refused, which is by design, but the message ends with the whole fraction ("This one reduces to …/…"), about 260 digits each at the start setting and 20,000 each at the top one. The first sentence is clear; the rest is a wall of digits. **Fix:** shorten the two numbers in the message when they are over about 20 digits.

### Leftovers (no effect for the person using the app)

- Lines 685 to 694: `decText()` is never called.
- Lines 828 and 829: the first line empties `n` and `d` when they are long, the second puts them straight back. The two lines together do nothing.
- Line 441: `rationalRoot` has two arguments, `steps` and `label`, that are never used.
- Line 627: `short` and `R` are handed out of the engine and never used outside it. Line 630: `module.exports` is for test runs outside a browser.
- Line 661: `store.uid` and `store.db` are set and never read.
- Line 3: `<meta name="claude:viewport-fit-sides">` and lines 20 to 23 (`data-theme="dark"`) are for the Claude host. On the GitHub page dark and light follow the device.
- No `console.log`, no commented-out blocks, no duplicate functions, no "TODO" or "coming soon". The word "brain" does not appear.

### Checked and fine

- Loads: line 1 is the Claude artifact wrapper, so the title, the font link and the main style sit inside `<body>`. Browsers accept this; the tab title and the styles work. Both script tags and both style tags close. The only outside file is Google Fonts. No path points at this laptop.
- The worker is built from the page's own first script (line 665). If a browser refuses it, `call()` runs the same code on the page (lines 670 to 675).
- Math read line by line: fractions are always reduced (line 295); the two order tables on lines 373 and 374 give the orders the page describes (traced `2^3+1` = 16 and `1+2^3` = 27 in "Your order"); whole-number roots are Newton steps that stop at the floor; π is Machin's formula with 17 spare digits; the digit finder is 10^(k−1) mod the bottom number, then one more digit; the repeat length is the order of 10 after 2s and 5s are taken out. Whole-number powers over 2,000,000 digits are refused with a message (line 463).
- Saving: all five keys are read back at start (lines 965 and 992 to 995). `lsGet` has a try/catch, a missing key gives the start values, and the Digits and view values are checked against the allowed lists.
- Text typed by the person (expressions, note titles, folder names) is put in the page with `textContent`, or through `esc()` in the two confirm lines.
- Phone and desktop: viewport tag present; every control is a real button with a `click`; the keypad is 5 columns that shrink with the screen; nothing is fixed-width.
- The home page links it as `Exact-Ledger.html` (repo `index.html` line 122), same upper and lower case.

### Checker flags that turned out fine

- "fixed widths of 480px or more: min-width:861px in '.last-strip'": it is the `@media (min-width:861px)` rule on line 165, not a fixed width.
- "key names tested in code: … declined": `declined` is an error code from the Claude download helper (line 823), not a key.
- "showSaveFilePicker/download links: 0": true, and that is problem 1.
- "JSON.parse on line 941": inside a try/catch that gives back nothing on bad data.

## After the fix (2026-12-23)

- **Status:** minor problems (one possible problem left, number 3).
- **Fixed:** 1 (Download buttons now make a real file on the GitHub page; line 812), 2 (known digits for a made-bigger root or π; line 741), 4 (same-name folder; line 868), 5 (note saved when the page closes; line 947), 6 ("Couldn't save" shows when storage is full; lines 935, 939, 941), 7 (long error message shortened; lines 455, 471). Leftover `decText()` removed.
- **Proven on temp copies:** with no host, all four downloads click a blob link with the right file name and text, and nothing is copied; with a stand-in host, the host's `save` gets all four and no link is made; with a host that has no download helper, the text is copied as before. The original copied all four. Problems 2, 4, 5, 6 and 7 were each run before and after.
- **Left:** 3 (no way to stop a very long calculation): not proven here, and the time limit is Lane's choice. The small leftovers on lines 441, 627, 630, 661 and in `addHistory` were left alone.
- **Checks:** `fleet_check.py`: 2 of 2 scripts parse clean, 0 tag problems. `fleet_run.py` at 390 and 1280: 0 errors, 46 buttons, same as the original.
- **Extra check of fix 2 (same day):** `π×10^70`, `π-π` and `√2×1000` at 50 digits were each run alone on the original and the fixed file. All six finished at once (under 60 ms) with the same answer text. Only the label for `π×10^70` differs: the original said "correct to 50 digits" for a whole number whose last 8 digits are filler zeros; the fixed file says 0 and the finder refuses. The other two still say 50.
