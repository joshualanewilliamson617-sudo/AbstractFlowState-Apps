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

## 2027-01-02 (the newer build from Claude goes up, for Lane)

Lane asked for the newer Core 83, built in Claude on Dec 14 and 15, 2026, to be on GitHub.
The page as it was before this is kept untouched in `before-2027-01-02.html`.

**What's new since the copy that was here:**

- Cortana is now **Core 109** everywhere. Old saved records that say Cortana are read under the new name.
- The team is Ben, Autonomous and Core 109.
- **Business model** tab: three empty slots for your own business models, and "Make a business", four questions with Core 109.
- **My apps** on the Road Map, then your week, the month, the weekly schedule, where you can do better, and **What was missed**.
- The opening screen starts with quote of the day, vocabulary words and work for today.
- The governor's verdict shows on every Autonomous readout. Every cell is marked filed or not filed. Predictions catches what slips through.
- Triangle, square and circle buttons on Core 109: Autonomous, Filing, and Notepad and Gallery.
- A clock with military time under the layers on a computer.
- Merch print moved out of Gallery. It is now **Core 17 (Print Press)** inside Core 43. **Core 12 (Glyphora)** is in Core 43 too.
- **Fresh start:** Core 83 opens empty. What was saved in the older GitHub copy stays in the browser but does not show in this one (new records start with `f1_`, or `c83f1:` in the browser).

**All 4 fixes from 2026-12-23 are kept:** the idea-file delete box, the tab the chat is told about, the Play button with no speech engine, and small pictures saved as text.

**This public copy is not the same file as Lane's Claude page, on purpose:**

- The profile ships empty. Fill it in on the Profile page and it saves in that browser.
- My apps lists only apps that are already in this public repo.
- Notes inside the code that quoted private talks were shortened.
- So do **not** put this file over the Claude page. Bring changes across one by one.

**Checked:** in a stand-in browser at 1440 and 390 wide, every tab opened and 272 buttons pressed at each size, 0 script errors from the app. Nothing that needs Claude was tested: the AI answers only work inside Claude.

## Left for Lane

- Plan my day panel can never show (`#aToday` missing; lines 8530, 5736): put the panel back, or change the spoken reply.
- Gallery > Research saved findings page cannot be opened (`#tab-refs`; 9820, 3648, 3674): bring it back, or change the toast and link.
- Theous page cannot be opened (9820, 1895-1900): bring it back, or leave it retired.
- Build list cannot be seen (`#ideasPanel` on the hidden Path page; 11796, 9820, 5581, 6065): show it somewhere, or change the two messages.
- Visible text that says "brain" (1572, 1582, 1598, 2504, 2628, run log lines, live view 7687-7688, 7754): wording is Lane's to choose. Not touched.
- The name "Joshua" in prompts and the "Hi Joshua." test voice line (5859): not touched.
- Unused code listed under Leftovers in the report: all left in place.
- After Lane's OK, this file must be re-attached to its Claude artifact in Claude chat.
