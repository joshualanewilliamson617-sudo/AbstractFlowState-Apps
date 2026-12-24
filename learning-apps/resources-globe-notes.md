# Resources Globe: notes

- **File:** `learning-apps/resources-globe.html` (503792 bytes, 713 lines)
- **Original:** `docs/fleet/history/learning-apps-resources-globe/original/` (untouched), change log beside it.
- **Built:** in Claude chat, last updated 2026-12-22. Filed in the repo 2026-12-24.
- **Live link:** https://joshualanewilliamson617-sudo.github.io/AbstractFlowState-Apps/learning-apps/resources-globe.html

## What it is

A 3D Earth you can spin and zoom, with pins and shaded regions for coal basins, coal mines, gold, silver and platinum group mines, the big forests, and country totals for coal and forest.
Tap a pin or a shaded region and a card in the side panel shows what the app holds about it.

## Sections

- **Globe (the stage, lines 134-136, code 549-709):** a three.js sphere with a map painted on it (land, borders, a 30 degree grid, forest shading, hatched coal basin shading) and a pin for every mine, deposit and country. It turns slowly by itself until the first touch. Drag turns it, the wheel or a two finger pinch zooms, a tap picks the nearest pin or, if no pin is close, the smallest shaded region under the tap. A tap on open sea or empty space clears the choice.
- **Card (line 52, code 511-547):** with nothing picked it shows "World at a glance" (world coal reserves and world forest figures). With something picked it shows one of five cards: coal basin, coal mine, precious metal mine or deposit, forest, or country (coal reserves, share of world and rank; forest area, share of land, yearly change and rank).
- **Layers (lines 73-113):** 13 on/off boxes in three groups. Coal: basins and coalfields, coal mines, country coal reserves. Precious metals: gold, silver, platinum group. Forests: tropical rainforest, tropical dry forest, temperate broadleaf, temperate conifer, boreal, mangrove, country forest totals. Each box shows how many items it holds. There are colour keys for the four coal types and a key for the four pin shapes (operating, closed or historic, deposit not mined, country).
- **About the data (lines 120-125):** says this build holds the major sites only and gives the totals. The counts come from the data: 62 coal basins, 55 coal mines, 110 precious metal mines and deposits (68 on the gold layer, 35 on silver, 22 on platinum group; some sit on two), 44 forests, 31 countries (29 with coal figures, 10 with forest figures). It says country coal figures are BGR figures published by BP (last updated 2020), forest figures are from the FAO Global Forest Resources Assessment 2020, and that mines, basins and forests were "compiled in December 2026 from general reference knowledge, not downloaded from a database", with approximate positions and rough outlines. Coastlines and borders are Natural Earth.
- **Data in the file:** line 140 `LAND` (892 land outlines, 30,892 points) and line 141 `BORDERS` (333 border lines); lines 145-478 the tables for basins, coal mines, precious metal mines, forests and countries.
- There is no price, payment step, login or outside AI or API call in the code.

## What it loads from the internet

- Line 8-9: Google Fonts (`https://fonts.googleapis.com`, IBM Plex Mono, IBM Plex Sans Condensed, IBM Plex Sans). With no connection the page uses the fallback fonts named in the CSS (Arial Narrow, system-ui, monospace). Nothing else changes.
- Line 138: three.js r128 from `https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js`. With no connection there is no globe: the stage shows the message from line 135, the layer boxes do nothing (their code is after the early exit on line 551), and only the "World at a glance" card, the counts and the text show.
- Nothing else. No fetch, no data loaded at run time. All map and site data is inside the file.

## What it saves

- localStorage `resglobe.layers`: which of the 13 layer boxes are on (written line 690, read line 488 inside a try, with a fallback to all on).
- The picked item is not saved.

## Code check (2026-12-24, read only, nothing fixed)

- **Status:** minor problems
- **Read:** all 713 lines. Lines 1-139 and 142-713 were read in full (711 lines). Lines 140 and 141 were stepped over: they are the map number tables (`const LAND=[...]`, 399,607 characters, and `const BORDERS=[...]`, 37,882 characters). A python pass confirmed each holds only numbers, brackets and commas, parses as a list, has an even count of numbers in every ring and line, and stays inside longitude -180 to 180 and latitude -90 to 83.6.
- **Loads:** yes. The page is well formed (4 script tags open and close, 6 style tags open and close, doctype, body and html all close). The two outside addresses are real web addresses. No path points at this laptop.
- **Script check:** 3 of 3 script blocks parse clean.
- **Controls checked:** 17 (13 layer boxes, drag to turn, wheel zoom, pinch zoom, tap to pick). All 17 have working code behind them. There are no buttons, links or key shortcuts.
- **Phone and desktop:** viewport tag present. All globe input uses pointer events (pointerdown, pointermove, pointerup, pointercancel) plus wheel, so mouse, touch and pen all work, and `touch-action:none` stops the page scrolling under a drag. Under 760px wide the globe goes on top (54%) and the panel below (46%), and picking something scrolls the panel back to the card. Taps get a bigger hit area on touch (26px against 16px). The globe itself cannot be turned or picked from the keyboard; the layer boxes can.
- **Placeholder pages:** none. See problem 3 for card rows that always read "not known".
- **Only works inside Claude:** one thing, and it breaks nothing. Lines 706-708 use `window.claude.hot` (snapshot, ready, data) to keep the layer choices and the picked item when Claude reloads the artifact. On the GitHub page `window.claude` is missing, the code sees that and calls `start({})` straight away, so the app starts normally. What is lost there: nothing a visitor can see (layers are still kept by localStorage; the picked item is not kept between visits, which is the same in both places after a full reload). Line 7 `<meta name="claude:search">` is a description tag for Claude and does nothing on a plain page. No `window.storage`, `window.fs`, `postMessage`, fetch or Claude-only import.

### Problems

1. **Wrong message when the 3D library does not load** (lines 551 and 135, sure): with no connection, or if cdnjs is blocked, the stage says "This browser or device has WebGL turned off. Try another browser." That is not the cause, so the advice is wrong. The layer boxes also do nothing in this state. **Smallest fix:** on line 551, when `window.THREE` is missing, put a different sentence in `#fail` ("The 3D library could not be loaded. Check the connection and reload.") and keep the WebGL sentence for the catch on line 553.
2. **Transantarctic Mountains shading stops at the date line** (line 214, drawn on line 580, sure): the region is centred on longitude 165 and is 25 degrees wide each way, so it should run on past 180 to about 170 West. The painter draws one ellipse on a flat map and the part past the right edge is cut off, not carried round to the left edge. Tapping does wrap (line 678), so the strip from 180 to 170 West opens the card but shows no shading. It is the only region in the data that crosses the date line. **Smallest fix:** in `regionCv`, when an ellipse passes an edge of the map, draw it a second time shifted by one map width.
3. **Five card rows always read "not known"** (lines 527, 530, 533, sure, needs Lane): the data tables have no column for these, and the code passes an empty value every time. Coal basin: "Estimated reserves". Coal mine: "Yearly production" and "Year opened". Precious metal mine: "Yearly production" and "Known reserves". (Other rows read "not known" only where one item's data is blank, which is as meant.) **Smallest fix:** Lane's choice: either add the figures to the data, or take those rows off the cards.
4. **Heavy memory use on a desktop size screen** (lines 564-583, possible): when the window's shorter side is 700px or more, every map layer is painted on its own 4096 by 2048 canvas. There are up to 12 of them (land, the finished map, 6 forest types, 4 coal types), about 33 MB each, about 400 MB in all before the graphics card copy. On a 4 GB laptop this could be slow to start or show a blank globe. It could not be proven by reading; it depends on the browser. Phones and small windows use 2048 by 1024 (about 100 MB in all). **Smallest fix:** pick the 4096 size only when `navigator.deviceMemory` says there is room (for example 8 or more), else 2048.

Leftovers (not problems for the person using it):

- `faceTo` (line 650) and the `target` easing (line 696) never run: `select` is only ever called with `fly` false (line 683). Dead code, most likely for a "fly to" feature that is not in this build.
- `paint()` runs twice at start (line 602 and again in `start`, line 703).
- The CSS has `data-theme="light"` and `data-theme="dark"` rules (lines 14-15) but nothing in the page sets `data-theme`. Light or dark follows the device setting.
- No console.log, no commented-out blocks, no duplicate functions.
- The word "brain" does not appear.

### Checker flags that turned out fine

- "controls whose id never appears in any inline script: 13" (`L_basins` to `L_fcountry`): the ids are built at run time as `$('L_'+k)` for each name in `LAYERS` (lines 485, 689, 701). All 13 names match, and each box gets a change handler. The count spans `n_basins` to `n_fcountry` are filled the same way on line 507.
- "keydown/keyup: 1": there is no key handler. The checker matched the letters "onkey" inside the words "monkey puzzle" in the forest data on line 431.
- "JSON.parse on line 488": it is inside a try with `||'null'`, so missing or damaged saved data falls back to all layers on.
