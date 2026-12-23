## Paint Lapse

- **Path:** `paint-lapse.html`
- **Status:** minor problems
- **Read:** 3015 lines in the file. Read with the Read tool: lines 1 to 420 and 2176 to 3015 (1260 lines: all of the page, all of the CSS and all 828 lines of the app's own script). Stepped over: lines 421 to 2175 (1755 lines), which are the middle of the embedded mp4-muxer 5.2.2 library (script block 1, lines 278 to 2183). It is not minified, so to be sure it is the plain library and was not changed, the block was compared line by line with the public mp4-muxer 5.2.2 build (fetched once to the temp folder, then deleted): it is identical except for the one-line licence banner added at line 278. No line is longer than 3000 characters (checked first with python).
- **Script check:** pass. `fleet_check.py paint-lapse.html`: 2 of 2 script blocks parse clean, 0 tag problems, 0 ids asked for but missing (29 asked, 39 defined), no id used twice.
- **Controls checked:** 18 fixed ones in the page (3 buttons, 1 download link, 12 inputs: speed number, speed slider, 3 shape choices, 4 piece-length choices, 3 tick boxes; 2 fold-outs) and 6 speed buttons built by script, plus the Enter key in the speed box and the result player's own controls. Every one has working code behind it. "Shape" has no effect at Real time (problem 3).

### Problems

1. **Two recordings started in the same minute overwrite each other** (lines 2275 to 2278, 2457, 2458, 2795; sure): file names are built from the date and the hour and minute only, and the piece counter starts again at 001 for every recording. Record a short test, stop, press "Record another" inside the same clock minute, and the new recording is written over the first file with no warning. **Fix:** add the seconds to `stamp()` (line 2277), so every recording gets its own name.
2. **Choosing "Real time" in the middle of a time-lapse shows words that are not true** (lines 2380 to 2385 and 2400 to 2405, sure, small): the code comment says crossing into real time would need the other recording engine, but line 2384 lets the speed go to 1 anyway. The frame grabber then carries on at 1× with no sound, while the line under the slider says sound is being recorded with the browser's own recorder, and the badge says "Recording at real time". **Fix:** on line 2384 keep the speed at 2 or more when a time-lapse is running (`speed = wasOne ? clampSpeed(Math.max(2, x)) : Math.max(2, speed)`), and show a status line like the one on line 2377: "Real time can only be chosen before you start."
3. **"Shape" does nothing at Real time, and the page does not say so** (lines 2557, 2581 to 2587, 217; sure, small): Square and Vertical 9:16 are only used by the time-lapse engine. At Real time the browser's recorder saves the picture as captured. The other two options are marked "(time-lapse only)"; Shape is not. **Fix:** change the legend on line 217 to "Shape (time-lapse only)".
4. **The steps name buttons that read differently on the page** (lines 244, 251, 254 with 2441, 2447; sure, small): step 5 says "press Stop and make MP4", but the button reads "Stop and save" (line 2447 replaces the first label before it is ever shown). Step 2 says "Press Start recording and choose a folder", but at that point the button reads "Choose a folder". **Fix:** change the two step lines to the labels the buttons really show (or change line 2447 to "Stop and make MP4"). Words only.
5. **A full drive does not end the recording, though the help text says it does** (lines 271, 1475, 2535 to 2545, 2708 to 2731; possible): at Real time a failed write is logged and remembered in `failure`, but nothing looks at `failure` until Stop is pressed, so the recording carries on with nothing being saved. In a time-lapse the library's file writes are not checked at all until the piece is closed. The Session log does show the error at Real time. Marked possible because what the browser does on a full drive could not be tried here. **Fix:** in `checkHealth` (line 2709) add `if (failure) { setStatus('Saving stopped: ' + (failure.message || failure), true); finish(); return; }`. This covers Real time; for time-lapse the same check catches encoder errors, and a drive error still shows when the piece closes.
6. **Pressing Stop at the very moment a new piece starts at Real time can leave an empty last file** (lines 2517 to 2525, 2719, 2870 to 2891; possible): at Real time the change to a new piece is started by the 15-second watchdog and is not waited for. If Stop lands inside that short change, the closing code and the piece change run together; a new empty file can be opened after the stream has stopped, and the result player then shows that empty file. The earlier pieces are fine. Needs exact timing, so marked possible. **Fix:** at the top of `finish`, after setting the state, wait while `rolling` is true (for example a short loop with `await new Promise(r => setTimeout(r, 50))`).
7. **If a browser only has the single-file save picker, every new piece would overwrite the one before** (lines 2244, 2462 to 2464, 2674, 2794, 3004 to 3007; possible): in "file" mode all pieces use the same file, and the piece-length choice is only switched off in "memory" mode. After the first piece length (1 hour by default) the file would be opened again and start from empty. Edge and Chrome on a computer have the folder picker, so today this mode is not reached; no browser is known that has one picker without the other. **Fix:** line 2794: `segmentMs = mode === 'folder' ? getSegment() : 0;` and grey out the piece-length choices when `mode !== 'folder'` (line 3004).

### Leftovers (no effect for the person using the app)

- Line 2912: one `console.error` in the save-failed path. It only fires on a real error.
- Lines 244 and 181: the first labels "Stop and make MP4" and "Download MP4" are replaced by script before they are shown.
- No `console.log`, no commented-out code blocks, no duplicate functions, no unused variables found in the app script, no "TODO", "coming soon" or empty part.

### Checked and fine

- Loads: two script blocks and one style block, all closed; scripts are at the end of the body. Outside files: Google Fonts only. No path points to this laptop ("C:\Videos" in the help text is advice for the person, not a path the page opens).
- No `window.claude` or `window.storage`: nothing here depends on claude.ai. Screen sharing, the folder picker, the video encoder and the browser recorder are plain Edge / Chrome features, and the GitHub page is https, which they need.
- Every function called exists; every element the script asks for exists (the checker's id helper check agrees: 29 asked, none missing).
- Start: first press picks the folder, second press picks the window; cancelling either gives a clear line and leaves the app ready. An unsaved video is protected by a "start a new recording?" question and by the browser's leave-page question.
- Time-lapse path traced: frames are read one at a time; frames that come too early are dropped; short gaps are padded, long ones counted as skipped; still frames are skipped when the box is ticked; a new piece closes the old encoder and file before the next opens; the 3-second hold is added at the end; Stop waits for the reader to finish before closing.
- Real-time path traced: data is written in order through one queue; Pause and Resume reach the recorder; the watchdog ends the recording if sharing stops or the recorder stops by itself.
- Saving: sessionStorage `paint-lapse` is written (line 2291) and read (line 2300) with the same name; the read has try/catch and checks the shape before use; the write is inside try/catch because storage can be off for local files.
- Text put in the page from file and folder names uses `textContent`.
- Phone: viewport tag; one column under 920 px; the page tells phone users it needs a computer, and the main button is greyed out.
- The home page links it as `paint-lapse.html` (repo `index.html` line 112), same letters.
- The word "brain" is not in the file.
- Tour: none.

### Checker flags that turned out fine

- "controls whose id never appears in any inline script: 7" (`shSource`, `shSquare`, `shVertical`, `seg15`, `seg30`, `seg60`, `seg0`): they are read by name, with `input[name="shape"]:checked` (line 2260) and `input[name="seg"]:checked` (line 2261), and greyed out by name on line 3005.
- "links that go nowhere: line 181 `<a id="download" href="#">`": it is inside the hidden result box and gets its real address and file name in `showResult` (lines 2929 to 2931) before it is shown.
- "web hosts named inside scripts: github.com, stackoverflow.com, wiki.multimedia.cx": comments inside the mp4-muxer library; nothing is loaded from them.
- "touch events: 0, pointer events: 0, mouse events: 0": everything is buttons, radio choices, tick boxes and two range/number inputs, all on `click`, `input` and `change`.
- "JSON.parse on line 2300": inside try/catch with a null default.
- "console.error: 1": line 2912, error path only.
- "showSaveFilePicker/download links: 3": the single-file picker (line 2739), and the download link's address and name (lines 2929, 2930).

## After the fix (2026-12-23)

- **Status now:** clean.
- **Fixed (all 7 problems; line numbers are the new ones):**
  1. File names now carry the seconds (line 2277). Tested: stamp reads `2026-12-23-060440`; the original gave `2026-12-23-0604`.
  2. "Real time" cannot be chosen in the middle of a time-lapse: the speed stays at 2× or more and the status says "Real time can only be chosen before you start." (lines 2384, 2385). Tested on a temp copy: speed 2, badge "Recording at 2×"; the original went to 1 with "Recording at real time" and the sound words.
  3. Label reads "Shape (time-lapse only)" (line 217).
  4. Step 2 says "Press Choose a folder and pick a folder…", step 5 says "Come back and press Stop and save." (lines 251, 254).
  5. A noted save error ends the recording at the next 15-second health check (line 2718). Tested on a temp copy: with an error noted the check calls Stop once; without one it does not; the original never did.
  6. Stop waits for a piece change that is under way (line 2882). Proven by reading only; needs a real screen share to try.
  7. Pieces are only used in folder mode (line 2796) and the piece-length choices are greyed out otherwise (line 3007). Tested on a temp copy with the folder picker taken away: all four choices greyed out; in the original they were not.
- **Left, and why:** the `console.error` in the save-failed path and the first HTML button labels (harmless leftovers). Nothing needs Lane.
- **Not tested:** a real recording (the no-window browser cannot share a screen), so fixes 5, 6 and 7 were not seen on a real drive.
- **Checks:** `fleet_check.py`: 2 of 2 script blocks parse clean, 0 tag problems, 0 ids missing (29 asked, 39 defined), no id used twice. `fleet_run.py` at 390 and 1280: 0 errors, same as the original (0 and 0).
