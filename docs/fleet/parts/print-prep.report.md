## Print Prep

- **Path:** `Print-Prep.html`
- **Status:** minor problems
- **Read:** all 433 lines, with the Read tool. Nothing stepped over. No line is over 3,000 characters.
- **Script check:** pass. `fleet_check.py Print-Prep.html`: 1 of 1 inline script blocks parse clean, 0 tag problems. The other script tag is the outside JSZip library.
- **Controls checked:** 20 (3 product buttons, 3 background buttons, the "Remove black background" tick box, the Strength slider, the Edge margin slider, "Choose images", "Choose a folder", the drop box, 4 filter chips, "Clear all", "Save as ZIP", and "Save PNG" and "Remove" on each card). All 20 have working code. No key shortcuts.

### On the plain GitHub page

- The app asks for one Claude host feature, `window.claude.use('downloads')` (line 212), and only if it is there.
- Without it, `saveFile` uses a plain blob link with `download` (lines 219 to 222). So "Save PNG" and "Save as ZIP" both work on the GitHub page. Nothing else depends on the host.
- It is not linked from the home page (`index.html` has no `Print-Prep` line). It is reached only by its own address.

### Problems

1. **Two designs with the same cleaned-up name: one is lost from the ZIP** (lines 367 to 370 and 381, sure): the saved name is the file name with every run of characters other than A to Z, a to z, 0 to 9, `_` and `-` turned into `_`. Two files that end up with the same name (the same file name in two sub-folders of a picked folder, or names written only in other alphabets, which all become `_`) go into the ZIP under one name, and the second replaces the first. The button says "Save 12 as ZIP", the ZIP is named "…_12-designs.zip", and it holds fewer. **Fix:** in `exportZip`, keep a list of names already used and add `_2`, `_3` to a repeat.
2. **A picture the browser cannot open is shown as "1 × 1 px, Too small to print"** (line 326, then 231 to 244, sure, small): when reading fails (for example a TIFF, a PSD, or HEIC in Chrome), the code sets the size to 1 by 1. The card then shows "1 × 1 px, prints at 0 DPI" and the red "Too small to print: digital only", and it is counted under "Digital only". The name does get " (could not read)" added. "Save as ZIP" counts it in "Save N as ZIP" but leaves it out of the ZIP (line 374). **Fix:** give unreadable items their own status text ("Could not read this file") in `statusOf` and `detail`, and leave them out of the count on line 298.
3. **The ZIP button can stay greyed out after a single "Save PNG"** (lines 299 and 414 to 416, sure, small): while one PNG is being made, `busy` is true. If the page redraws in that time (a slider is moved, a filter is tapped, pictures finish loading), the ZIP button is drawn greyed out, and nothing redraws it when the PNG is done. It stays grey until the next setting is touched. **Fix:** call `render()` after `busy = false` on line 416.
4. **Settings can be changed while a ZIP is being made** (lines 344, 349 and 376 to 388, sure, small): each picture reads the Product, Background, margin and Strength at the moment it is made. Changing Product halfway gives a ZIP with two sizes in it, and the ZIP's own name uses whichever product is chosen at the end. **Fix:** copy the settings once at the top of `exportZip` and pass them to `renderFull` and `outName`, or grey out the settings panel while `busy`.
5. **A drop outside the dashed box replaces the app with the picture** (lines 424 to 427, sure, small): only the drop box stops the browser's own handling. A picture dropped anywhere else on the page is opened by the browser in the same tab, and the batch is gone. **Fix:** add `dragover` and `drop` listeners on `window` that only call `preventDefault()`.
6. **Shirt and poster saves may fail on a phone** (lines 346 and 363, possible): the shirt canvas is 17.3 million pixels and the poster is 38.9 million. Some phone browsers cap a canvas below that; the picture then comes back empty. For one PNG the person sees "Could not prepare that image" (line 415). In a ZIP, the empty result is handed to JSZip (line 381) and what happens next could not be told by reading. Could not be tested here. **Fix:** after `toBlob` on line 363, if the result is empty, throw "This device can't make a canvas this large", so both paths show a clear message.

### Leftovers (no effect for the person using the app)

- Lines 21 and 27 to 31: `data-theme` colours are for the Claude host; nothing in the page sets `data-theme`. Dark and light follow the device.
- Lines 318 to 328: if "Clear all" or "Remove" is pressed while pictures are still being read, the small previews made afterwards are never released from memory. They are freed on reload.
- No `console.log`, no commented-out blocks, no duplicate functions, no "TODO" or "coming soon". The word "brain" does not appear.

### Checked and fine

- Loads: both script tags and the style tag close. Outside files: Google Fonts and JSZip 3.10.1 on cdnjs. The JSZip address was fetched on 2026-12-22 (answer 200, 97,630 bytes, and the file starts with "JSZip v3.10.1"). It has no lock hash, which is allowed. No path points at this laptop.
- If JSZip is missing, `exportZip` says so and stops (line 375). Nothing else uses it.
- Script errors: every function called exists. The checker cannot follow `$('#id')`; by hand, the 22 ids the code asks for are all in the page.
- The size and status math: scale = the smaller of (canvas width less margins ÷ picture width) and the same for height (line 229). 300 ÷ scale is the DPI on a 300 DPI canvas (line 242). The three canvases match their inch sizes at 300 DPI (3600 ÷ 12 and 5400 ÷ 18 are both 300).
- "Remove black background" (lines 333 to 342): brightness at or under the Strength value becomes fully clear; above it the colour is brightened back and the see-through amount scales with brightness. Colours are capped at 255.
- Full-size canvases are emptied after use (lines 357 and 364) so memory is given back.
- File names are escaped before they are put in the page (line 287).
- Saving: the app keeps nothing, so there is nothing to read back.
- Phone and desktop: viewport tag present; one column under 860 px; cards wrap from 200 px; nothing is fixed-width; all controls work by `click`, `change` and `input`.

### Checker flags that turned out fine

- "key names tested in code: declined": it is an error code from the Claude download helper (line 216), not a key.
- "ids asked for: 0": the app uses `$('#id')`; checked by hand, see above.
- "touch events: 0": the app needs only taps; drag and drop is a computer action and the two Choose buttons do the same job.

## After the fix (2026-12-23)

- **Status:** clean.
- **Fixed:** 1 (same-name files in the ZIP get `_2`, `_3`; lines 379, 384 to 387), 2 (unreadable file has its own status and is not counted; lines 232, 240, 299, 327), 3 (ZIP button redrawn after a single PNG; line 423), 4 (settings copied once per save; lines 227, 344 to 357, 369, 379, 393, 421), 5 (drop outside the box ignored; line 435), 6 (empty canvas result gives a clear message; line 366).
- **Proven on temp copies** with stand-in pictures and a stand-in ZIP tool, before and after: the original put two files in the ZIP under one name, showed "1 × 1 px", said "Save 4 as ZIP" for 3, left the ZIP button grey, and said "Saved" for a ZIP of empty pictures. The fixed copy does none of these. With no host both saves click a blob link with the file name; with a stand-in host the host's `save` gets both and no link is made.
- **Left:** nothing that needs Lane. Problem 6 was not tried on a real phone. The preview leftover (lines 318 to 328 of the original) is unchanged.
- **Checks:** `fleet_check.py`: 1 of 1 inline script parses clean, 0 tag problems. `fleet_run.py` at 390 and 1280: 0 errors, 14 buttons, same as the original.
