# Change log: core-43/

## 2026-12-23 (fleet fix pass)

- **What was broken:** In Tap to edit, the emergency banner doubled its "Call (864)..." words every time it was tapped, because the whole banner (words and call link) was one editable spot.
  **What I changed:** `js/templates/blocks.js` line 100: the edit mark now sits on a `<span>` around only the banner words; the " · Call ..." link is outside it. (Because the spot is now a span, Enter in the banner saves instead of adding a new line, the same as a headline.)
- **What was broken:** Tapping automatic words in the preview and tapping away without typing saved them as the section's own words, so later changes in the Info tab stopped showing there, and an undo step was added for nothing.
  **What I changed:** `frame.html` lines 45, 60, 64 and 69 to 71: the frame remembers the text when a spot gets focus and sends nothing on focus-out when nothing was typed and the text is the same. Typing still saves as before.
- **What was broken:** In a contact form's settings, changing a question's "Answer type" to "Pick one" did not show the "Choices, one per line" box until the settings were redrawn some other way.
  **What I changed:** `js/editor/sections-tab.js` lines 149 to 150: when an answer type changes, the settings box is redrawn.
- **What was broken:** For a business that is not a food business, the "Menu" fold-out in the Info tab closed after every add, move or remove, hiding the new item.
  **What I changed:** `js/intake/intake.js` line 78: the fold-out is written open whenever the menu has at least one section.

No built bundle: Core 43 has no build step (see `package.json` and `PLAN.md`); the files in `core-43/` are the app itself. Nothing to rebuild.

## Left for Lane

- Nothing in the report needed Lane.
- Not touched (listed as leftovers, no effect for the person using the app): the old "move down" step in `tests/e2e/run.mjs`, the comment in `js/core/csv.js`, the unused `rendering` class, the unused imports and `sampleColors`, the "Phase 2" wording in `PROGRESS.md`, `js/ui/shell.js` and the cache name in `sw.js`.
- The node tests (`core-43/tests/`) were not run: node is not on this laptop.
