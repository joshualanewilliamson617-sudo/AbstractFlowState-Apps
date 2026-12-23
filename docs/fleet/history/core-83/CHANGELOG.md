# Change log: Core-83.html

## 2026-12-23 (fleet fix pass)

- **What was broken:** In the idea file, "Remove from file" did nothing inside Claude. It used the browser's own yes/no box, which the Claude frame blocks.
  **What I changed:** Line 3539 now asks with the app's own in-page box (`askYes`), same words. The click handler was already async.

- **What was broken:** Core 83's chat was always told you were on the "You" tab. `whereNow()` counted the missing `#tab-you` page as showing.
  **What I changed:** Line 5134 now needs the page to exist and not be hidden. The chat is now told the layer you are really on.

- **What was broken:** The Play button on the "done" notice could stay on "Stop" in a window with no speech engine (it used bare `speechSynthesis`, which throws there).
  **What I changed:** Line 5825 now uses the app's guarded `synth` (line 4775). With no speech engine the button goes back to "Play".

- **What was broken:** Small pictures saved as `data:` text (when Claude file storage is missing) could not be reused, because `galBlob()` used `fetch()` on them and the page blocks that.
  **What I changed:** Lines 10103-10104: `galBlob()` now decodes a `data:` picture with the app's own `dataURLToBlob` and only fetches other addresses. One line added, so lines after 10103 moved down by one.

No leftover code was removed.

## Left for Lane

- Plan my day panel can never show (`#aToday` missing; lines 8530, 5736): put the panel back, or change the spoken reply.
- Gallery > Research saved findings page cannot be opened (`#tab-refs`; 9820, 3648, 3674): bring it back, or change the toast and link.
- Theous page cannot be opened (9820, 1895-1900): bring it back, or leave it retired.
- Build list cannot be seen (`#ideasPanel` on the hidden Path page; 11796, 9820, 5581, 6065): show it somewhere, or change the two messages.
- Visible text that says "brain" (1572, 1582, 1598, 2504, 2628, run log lines, live view 7687-7688, 7754): wording is Lane's to choose. Not touched.
- The name "Joshua" in prompts and the "Hi Joshua." test voice line (5859): not touched.
- Unused code listed under Leftovers in the report: all left in place.
- After Lane's OK, this file must be re-attached to its Claude artifact in Claude chat.
