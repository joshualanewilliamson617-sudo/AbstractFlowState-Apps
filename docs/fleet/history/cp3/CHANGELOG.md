# Change log: CP3.html

## 2026-12-23 (fleet fix pass)

- **What was broken:** on the plain GitHub page no Save or Export could finish (PNG, STL, OBJ, GLB, DXF, project .json, recorded video). Saving only knew the Claude host, which is not there.
  **What I changed:** in `saveFile` (lines 1370-1371), when there is no Claude host at all, the file is now handed over as an ordinary browser download (a hidden link with a `download` name), then "Saved <name>" shows. Inside Claude nothing changed: the host save is still used, and if the host is there but refuses, the "Save your file" panel still opens as before. Models are still packed in a .zip as before.
- **What was broken:** a new 2D shape in the Modeler could come back at a half-way size after closing and opening CP3, when the drag lasted longer than 1.5 seconds.
  **What I changed:** line 2480: on letting go, the shape's id is taken off the "already saved" list (`M.savedPK.delete(mp.d.pk)`) so its final size is stored.
- **What was broken:** a project opened from a .json file could come back with older shape settings after a reload (or could overwrite the settings of a My projects entry), because its shape ids (`p1`, `p2`...) could match ids already kept in the app.
  **What I changed:** line 2765 (`unpack`): when the file carries its own shape settings, each shape gets a fresh id. Scenes from My projects and the autosave are not touched by this.
- **What was broken:** the browser tab said "CP3 v0.7" while the app says v0.9.
  **What I changed:** line 6: the title is now "CP3 v0.9".

Leftover code (report problem 7) was left as it is: it has no effect, and it sits in the middle of long working lines.

## Left for Lane

- Save panel: whether to also add a visible "Download" link to the "Save your file" panel (its words at the old lines 1372 and 1377 name one). The note "Open CP3 in Chrome or Safari..." was not reworded.
- Phone to desktop link (Scan panel) only works inside claude.ai: leave the honest message, or hide the heading, checkbox and help line on the plain page.
- "Check scan" box ends with "Send me a screenshot of this box.": drop it or reword it.
