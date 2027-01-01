# Power and Signal: notes

- **File:** `tools/power-and-signal.html` (197975 bytes, 1811 lines)
- **Original:** `docs/fleet/history/learning-apps-power-and-signal/original/` (untouched), change log beside it.
- **Built:** in Claude chat. First filed in the repo 2026-12-24 (the 2026-12-22 version). Replaced 2026-12-31 with Lane's newest version from Claude chat, which has all six lessons.
- **Live link:** https://joshualanewilliamson617-sudo.github.io/AbstractFlowState-Apps/tools/power-and-signal.html
- **Home page:** Tools (moved from Learning apps 2026-12-31)

## What it is

A visual lesson app about how America's electricity and cell phone systems work, shown as moving line drawings you can tap, drag and step through.
All six lessons are built (32 scenes). It has no quizzes, price, payment step, login or outside AI call.

## Sections

- **Home ("the learning curve"):** heading "How America's electricity and cell phone systems work", a rising curve with six stops, a list of six lessons with their scene counts, a progress bar, and "Start over" with a confirm step. All six lessons open.
- **Lesson 1, Making electricity (12 scenes):**
  1. The generator: spin a magnet by dragging or with a slider. Three zoom levels (generator, magnet and coil, electrons in the wire).
  2. Coal or natural gas steam plant: fuel choice and fire slider.
  3. Nuclear fission plant: control rod slider.
  4. Hydroelectric dam: water level slider.
  5. Wind turbine: wind speed slider, with too little and too strong cut-offs.
  6. Geothermal: Western or Eastern US, depth slider, drilling cost meter.
  7. The Yellowstone heat idea: three obstacles to tap.
  8. Solar: drag the sun, clear or cloudy; second level shows inside a solar cell with a sunlight slider.
  9. Map of where each source sits: 7 source toggles, zoom in and out, drag to pan, and a bar list of US electricity by source for 2025.
  10. Fission versus fusion: step-through slider.
  11. Helium on the periodic table: all 118 elements, with hydrogen, helium, uranium and the noble gases marked.
  12. Radioactive decay: 200 atoms, 4 materials, time slider in half-lives.
- **Lesson 2, The grid (6 scenes):**
  1. From the power plant to your outlet: follow a pulse through six stops, close up or whole path; second level shows inside a transformer with a turns slider.
  2. The three big US grids: Western, Eastern, Texas, and the ties between them.
  3. Supply and demand balance: two sliders, a frequency needle, two action buttons.
  4. How grid operators manage a day: time of day slider and three weather choices.
  5. A blackout cascade in 10 frames, with a card on rolling blackouts.
  6. How the grid grew, 1882 to today: five eras, with year sliders for farm power (1930 to 1955) and for towns linking up (1900 to 1970).
- **Lesson 3, How cell phones and cell towers work (4 scenes):** how one call or text travels; the honeycomb of cells and the handoff; how the towers, the core and the internet connect; from the first call to 5G.
- **Lesson 4, How satellites fit in (4 scenes):** a satellite is a very tall tower in the sky; low Earth orbit versus geostationary orbit; how GPS satellites tell a phone where it is; satellites alongside towers.
- **Lesson 5, How networks and databases sit behind everything (4 scenes):** how data travels in packets; inside a data center; what a database holds; no grid, no towers, no data centers.
- **Lesson 6, The history of both systems, up to today (2 scenes):** two systems, one timeline; today, both systems running at once.
- **In every scene:** tap any part of the picture for a card that names and explains it; "Simplified" and "Uncertain" notes that open; Pause/Play, Speed (normal, fast, slow), Replay; Back, Next and numbered scene dots.

## What it loads from the internet

- Line 8: preconnect to `https://fonts.googleapis.com`.
- Line 9: `https://fonts.googleapis.com/css2?family=Atkinson+Hyperlegible:wght@400;700&family=Chakra+Petch:wght@500;600&display=swap` (two Google fonts; the font files themselves then come from Google's font server).
  With no connection the page still works. It falls back to Trebuchet MS / Verdana / sans-serif (line 15).
- Nothing else. No scripts, pictures, data or APIs. (`http://www.w3.org/2000/svg` on line 161 is only the SVG name, not a download.)

## What it saves

- localStorage key `power-signal-progress-v1` (line 1714): a JSON list of the ids of scenes you have opened. It drives the progress bar, the curve fill, the "scenes seen" text and the dot rings. "Start over" clears it.
- It is read inside try/catch (line 1716), so a missing or damaged value just starts empty.
- Nothing else is saved. Slider positions are not kept.

## Check of the 2026-12-31 version (before the push)

- Byte for byte the page Lane has in Claude chat (SHA-256 0304c47093df45626c47185f6d83975ae398ea18c2865b80405f0d329e987bbd). Nothing inside the app was changed.
- Still loads only the Google Fonts stylesheet from the internet, with the same fallbacks. Still saves only `power-signal-progress-v1`. No `window.claude`, `window.storage`, `postMessage` or fetch.
- The "four lessons not built" problem below is gone: lessons 3 to 6 are built.
- The other problems below were found in the 2026-12-22 version and were not checked again line by line. Their line numbers point at the old file.

## Code check (2026-12-24, of the 2026-12-22 version, read only, nothing fixed)

- **Status:** minor problems
- **Read:** all 1140 lines. Nothing stepped over. No line is over 3000 characters. The map outline, plant positions and element symbols (lines 596 to 607, 682, 823, 954 to 956) are data and were read.
- **Loads:** yes. Doctype, head, body and closing tags are there. 1 script tag and 4 style tags all close. The only outside file is the Google Fonts stylesheet, with fallbacks. Nothing points to a path on a laptop.
- **Script check:** 1 of 1 inline script blocks parse clean (checker). By reading: no undefined names. All 31 ids asked for exist. Every part you can tap in every scene has a matching card text (checked scene by scene).
- **Controls checked:** 61 controls and control groups. 57 have working code. 4 are the greyed-out lesson buttons for lessons 3 to 6 (lines 72 to 75), which are switched off on purpose.
- **Phone and desktop:** Viewport tag is there and zoom is allowed. Everything uses pointer events and click, so touch and mouse both work. Buttons are at least 40 to 44 px tall. Two-finger pinch and double-tap change the zoom level or the map zoom. Desktop has Left and Right arrows for scenes, Escape to close a card, and Tab plus Enter or Space to open a part. Labels inside the pictures are drawn 8 units tall in a 400-unit-wide picture, so on a narrow phone they come out about 7 px tall.
- **Placeholder pages:** Lessons 3, 4, 5 and 6 (cell phones and towers, satellites, networks and databases, history of both systems) are listed on the home screen as "Not built yet" (lines 72 to 75). The whole "Signal" half of the app is not there yet.
- **Only works inside Claude:** none. No `window.claude`, `window.storage`, `window.fs`, `postMessage` or fetch. Line 7 is a `claude:search` meta tag that does nothing on a plain page.

### Problems

1. **Four of six lessons are not built** (lines 72 to 75, sure, needs Lane): the home screen promises "Six lessons", but lessons 3 to 6 are greyed-out buttons that say "Not built yet". The progress bar and curve can only ever fill to one third. **Smallest fix:** none in code; either build the lessons or change the home text (line 63) to say two lessons are ready.
2. **Tapping a part may not open its card on pictures you can drag** (lines 319, 563, 629, 812 with line 1130, possible): on the generator (near the magnet), the solar sky, the zoomed-in map and the whole plant-to-outlet path, pressing down hands the pointer to the whole picture (`setPointerCapture`). In browsers that send the click to the element holding the pointer, the click lands on the picture, not the part, so no card opens (line 1130 looks for the part under `e.target`). Could not be proven by reading; it depends on the browser. Tab plus Enter still opens the card. **Smallest fix:** in the click handler on line 1130 find the part with `document.elementFromPoint(e.clientX, e.clientY)` in place of `e.target`.
3. **Pause carries over to the next scene** (lines 666, 944, 1077, sure, needs Lane): moving the "Step through" slider (fission and fusion) or the "Step" slider (blackout) pauses the animation. Going to another scene does not start it again, so the next scene stands still until Play is pressed. **Smallest fix:** call `setPlaying(true)` in `show()` when the scene number changes, if Lane wants each scene to start moving.
4. **Dragging the sun while paused does not move the picture** (line 562, sure): with the animation paused, dragging on the solar sky changes the time slider but the sun and power meter do not redraw until Play is pressed or the slider is touched. **Smallest fix:** add `redraw();` at the end of `setFromX`.
5. **A finger on the picture cannot scroll the page on some screens that do not drag** (line 1081, sure): touch scrolling is turned off for a whole scene when it is marked draggable, including its zoom levels with nothing to drag (electrons in the wire, inside a solar cell, inside a transformer) and the map before it is zoomed. On a phone you must start the scroll outside the picture. **Smallest fix:** set `touchAction` to `none` only on the levels that have a drag handler.

### Small leftovers (not problems for the person using it)

- Line 1049: `window.setPlaying=setPlaying` puts the function on the window; nothing uses it from there.
- The header colour key shows "signal" (dashed blue), which is used only once, for the smart grid signals in the last history scene.

### Checker flags that turned out fine

- "4 buttons with no id, no handler": lines 72 to 75, the switched-off lesson buttons. Listed above as placeholders.
- "function names declared more than once: paint x3": each `paint` sits inside a different scene's build function (lines 342, 474, 902). No clash.
- "web host named inside scripts: http://www.w3.org": the SVG namespace string, not a network request.
- The word "brain" does not appear anywhere.
