# Change log: paint-lapse.html

## 2026-12-23 (fleet fix pass)

- **What was broken:** Two recordings started in the same clock minute got the same file name, so the second one wrote over the first with no warning.
  **What I changed:** The file name stamp now has the seconds too, for example `paint-lapse-2026-12-23-060440-001.mp4` (line 2277).
- **What was broken:** Choosing "Real time" in the middle of a time-lapse set the speed to 1× with no sound, while the page said sound was being recorded and the badge said "Recording at real time".
  **What I changed:** During a running time-lapse the speed now stays at 2× or more, and the status line says "Real time can only be chosen before you start." (lines 2384, 2385).
- **What was broken:** "Shape" does nothing at Real time, and the page did not say so.
  **What I changed:** The label now reads "Shape (time-lapse only)", like the other two time-lapse-only options (line 217).
- **What was broken:** Two steps named buttons by words the buttons never show ("Start recording" when it reads "Choose a folder", and "Stop and make MP4" when it reads "Stop and save").
  **What I changed:** Step 2 now says "Press Choose a folder and pick a folder for the video…" and step 5 says "Come back and press Stop and save." (lines 251, 254). Words only.
- **What was broken:** At Real time, if writing to the drive failed (for example a full drive), the recording carried on with nothing being saved until Stop was pressed. The help text says a full drive ends the recording.
  **What I changed:** The 15-second health check now ends the recording when a save error has been noted (line 2718). The usual "Couldn't close the video cleanly…" line then shows the error.
- **What was broken:** Pressing Stop at the very moment a new piece was starting at Real time could run the closing code and the piece change together and leave an empty last file.
  **What I changed:** Stop now waits for a piece change that is under way before it closes the video (line 2882). Proven by reading only; it could not be tried here because it needs a real screen share.
- **What was broken:** In a browser that only has the single-file save picker, every new piece would have been written over the one before.
  **What I changed:** Pieces are only used when saving into a folder (line 2796), and the piece-length choices are greyed out in the other modes (line 3007). Edge and Chrome on a computer use the folder mode, so nothing changes there.

## Left for Lane

- Nothing in this app needed a choice from Lane.
- Left in place: the one `console.error` in the save-failed path (it only fires on a real error), and the first button labels in the HTML that the script replaces before they are shown.
