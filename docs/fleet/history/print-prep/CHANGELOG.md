# Change log: Print-Prep.html

## 2026-12-23 (fleet fix pass)

- **What was broken:** Two designs whose cleaned-up names came out the same went into the ZIP under one name, so one was lost.
  **What I changed:** In `exportZip` (lines 379 and 384 to 387): names already used are remembered, and a repeat gets `_2`, `_3` before `.png`. Upper and lower case count as the same name.
- **What was broken:** A file the browser could not open was shown as "1 × 1 px, Too small to print: digital only", counted under "Digital only", and counted in "Save N as ZIP" though it was left out of the ZIP.
  **What I changed:** Lines 232, 240, 299 and 327: such a file is marked, shows "Could not read this file" with no size line, is not counted under "Digital only", and is not counted on the ZIP button.
- **What was broken:** The ZIP button could stay greyed out after a single "Save PNG" if the page redrew while the PNG was being made.
  **What I changed:** Line 423: the page is redrawn when the PNG is done.
- **What was broken:** Changing Product, Background, margin or Strength while a ZIP was being made gave a ZIP with mixed sizes and a wrong name.
  **What I changed:** Lines 227, 344 to 357, 369, 379, 393 and 421: the settings are copied once when a save starts, and every picture and the file names in that save use the copy.
- **What was broken:** A picture dropped outside the dashed box was opened by the browser in place of the app, and the batch was gone.
  **What I changed:** Line 435: a drop anywhere else on the page is now ignored by the browser. Drops on the box work as before.
- **What was broken:** When the device could not make a canvas as big as the shirt or poster, the empty result was put in the ZIP and the app said "Saved".
  **What I changed:** Line 366: an empty result now stops the save with "This device can't make a canvas this large". A single "Save PNG" shows "Could not prepare that image" as before.

## Left for Lane

- Nothing in the report needed Lane.
- Not changed: small previews made after "Clear all" or "Remove" during loading are still freed only on reload (a leftover, harmless). The app is still not linked from the home page.
- Problem 6 was proven with a stand-in empty canvas result on this laptop, not on a real phone.
