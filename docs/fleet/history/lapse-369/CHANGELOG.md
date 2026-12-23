# Change log: lapse-369.html

## 2026-12-23 (fleet fix pass)

- **What was broken:** On the plain GitHub page a dark "Working…" cover sat on the preview all the time, the two start-screen buttons could not be tapped, and "Remove", "Cancel" and "Save video" showed when they should be hidden. The page's own layout rules were beating the `hidden` attribute.
  **What I changed:** Added one style rule, `[hidden]{display:none!important}` (line 60). Nothing else in the look changed.
- **What was broken:** "Save video" could not save on the GitHub page. Saving went only through the Claude download helper, which is not there on a plain page, so the page only said "open this in Claude".
  **What I changed:** When the Claude helper is not there at all, "Save video" now makes a plain download link (`lapse369-<date>-<time>.mp4` or `.webm`) and clicks it, then says "Download started." The "open this page in Claude" line is no longer shown in that case (lines 614, 617, 619). Inside Claude the helper path is used exactly as before, including its messages.
- **What was broken:** While a video was being exported, the other tabs stayed live. Changing a number, a moment, the crop or the recording mid-export gave a mixed-up video.
  **What I changed:** The Source, Rhythm, Slow moments and Look panels are locked (`inert`) while an export runs and unlocked when it ends or is cancelled (lines 608, 616). The tabs can still be looked at; Cancel still works.
- **What was broken:** After loading a recording the big round Play button did not come up, and the small Play button could keep showing "pause".
  **What I changed:** `setSource` now calls `setPlaying(false)` after the plan is rebuilt (line 450).
- **What was broken:** "Export video" did nothing and said nothing when no recording was loaded.
  **What I changed:** It now shows "Load a recording first.", the same line the other buttons use (line 675).
- **What was broken:** On older browsers (before Chrome/Edge 123, iPhone Safari 17.5) the colours fell back to plain defaults, because every colour used the newer `light-dark()` function.
  **What I changed:** Added a fallback block that only older browsers use, with the same light colours and, for dark mode, the same dark colours (lines 118 to 123). Newer browsers skip it. Not tested on an old browser (none here).
- **What was broken:** If the saved settings were ever damaged so the saved crop was not a list of 4 numbers, the whole page stopped at load.
  **What I changed:** The saved crop is used only when it is a list of 4; otherwise the built-in crop is used (line 306).
- **Leftover removed:** the helper `once` (old line 384), which nothing used.

## Left for Lane

- Nothing in this app needed a choice from Lane.
- Left in place on purpose (harmless, not sure enough to remove): the `window.__lapse` test hook, the unused `data-theme` / `details` / `summary` / `select` style rules, the unused second input of `cropRect`, and the temporary addresses for loaded files that are only released when the page closes.
