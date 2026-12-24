# Info Cell: notes

- **File:** `learning-apps/info-cell.html` (164103 bytes, 687 lines)
- **Original:** `docs/fleet/history/learning-apps-info-cell/original/` (untouched), change log beside it.
- **Built:** in Claude chat, last updated 2026-12-22. Filed in the repo 2026-12-24.
- **Live link:** https://joshualanewilliamson617-sudo.github.io/AbstractFlowState-Apps/learning-apps/info-cell.html

## What it is

A reference app about cell phone towers. It has a world map that plots towers from an OpenCelliD file you pick from your own device, plus pages on where tower data comes from, map grids, the hexagon cell layout, and how signals travel, with path loss calculators.

## Sections

- **Side menu (a top strip on a phone):** seven links that switch the page on screen. The address ends in `#map`, `#sources` and so on.
- **Tower map:** a world map you drag, pinch, scroll or tap to zoom, with +, − and whole-world buttons. Zoomed out it shows a density picture; zoomed in it shows pins, and tapping a pin shows its details (radio type, position, codes, cell ID, range, samples, last updated). It starts with 560 made-up example points round 8 cities, clearly labelled as made up.
  - **Tower file:** pick a `.csv` or `.csv.gz` OpenCelliD file. It is read on the device in a stream, with a progress bar and a Stop button. Up to 300,000 pins are kept. A bigger file shows density only, and "Load pins for this view" reads just the area on screen (the button wakes up when the view is 8 degrees wide or less).
  - **Radio type:** six tick boxes (GSM, UMTS, LTE, NR, CDMA, Other) with a count each.
  - **Go to coordinates:** type a latitude and longitude, press Go, and the map jumps there with a cross mark.
  - **Getting a tower file:** written steps for opencellid.org.
- **Sources:** seven cards (OpenCelliD, CellMapper, FCC Antenna Structure Registration, AntennaSearch, Mapscaping, EMF Radar, modemguides.com), each with a verdict label, and how to combine them.
- **Setting locations:** text on how recording apps log cell IDs and how a tower position is worked out.
- **The grid:** a world diagram you tap to read a point, switchable between latitude/longitude and UTM zones; and a hexagon cell diagram you tap, with a reuse pattern list (3, 4 or 7 groups) and a "3 sectors per tower" tick box.
- **Satellites and signals:** a side view of a tower, a hill and a phone with four sliders and a frequency list (line of sight, Fresnel zone, obstacle loss); a free-space path loss calculator; an Okumura-Hata calculator with out-of-range warnings; text on the Irregular Terrain Model; and a dBm strength table.
- **Practical steps:** five numbered steps from tower data to a coverage picture.
- **Source check:** a table of ten sources and claims with verdicts, "Checked December 17, 2026".
- **Price, payment, login, outside AI or API calls:** none in the code.

## What it loads from the internet

- **Google Fonts** (lines 8 and 9): `https://fonts.googleapis.com` for IBM Plex Mono, IBM Plex Sans Condensed and IBM Plex Sans. With no connection the page still works and falls back to the device's own fonts named on line 13.
- Nothing else is loaded. No fetch, no outside scripts, no map tiles. The country outlines are stored inside the file (line 366).
- **Links that leave the app** when tapped (not loaded by the page): `https://opencellid.org/` (lines 129 and 157), `https://www.cellmapper.net` (line 163), `https://mapscaping.com/us-cellular-tower-map-find-cell-phone-towers-near-you/` (line 177). They were not opened in this check. They open in the same tab.
- The tower file is read from the device only. The code never uploads it.

## What it saves

- Nothing. No localStorage, no IndexedDB. A loaded tower file, the map position and all typed numbers are gone after a reload.

## Code check (2026-12-24, read only, nothing fixed)

- **Status:** minor problems
- **Read:** 686 of 687 lines read in full (lines 1 to 365 and 367 to 687, including the one-line script on line 685). Line 366 was stepped over: it is 98,433 characters of map data (`const WORLD=`, a TopoJSON file of country outlines: 177 countries, 595 arcs). It was checked with python: it is one complete JSON object with the `transform`, `arcs` and `objects.countries` parts the decoder on lines 393 to 397 uses.
- **Loads:** yes. Doctype, 8 style blocks and 3 script blocks that all close, no path to this laptop. The only outside file is the Google Fonts style sheet.
- **Script check:** 3 of 3 script blocks parse clean. By reading: no missing functions, no misspelled names. Everything the start line (682) calls is defined above it.
- **Controls checked:** 46 (7 menu links, 4 outside links, 7 buttons, 16 inputs, 3 pick lists, 6 radio type tick boxes built by the script, and 3 tap areas: map, grid diagram, hexagon diagram). All 46 have working code behind them. The 4 outside links are plain web links and were not opened.
- **Phone and desktop:** viewport tag is there. The map uses pointer events (drag, two-finger pinch, tap) and the mouse wheel. Under 860 px wide the side menu becomes a strip along the top and the map panel drops below the map. The one fixed width the checker found (table, 560 px) sits in a box that scrolls sideways, so it does not break a phone screen.
- **Placeholder pages:** none. The example points on the map are made up on purpose and the page says so in three places.
- **Only works inside Claude:**
  - Line 685 (`self.claude?.hot`): inside Claude, when the page is reloaded for a new version, it puts back what was typed or ticked in the boxes. On the GitHub page this is skipped (the code checks first). Nothing breaks; a reload simply starts fresh.
  - Line 7 (`<meta name="claude:search">`): a description for Claude's search. It does nothing on the GitHub page.
  - Line 389: the page watches for a `data-theme` setting on the page. Nothing in the app sets it, so it looks like something the Claude host does (unclear from the code). On the GitHub page the light or dark look simply follows the device setting, which works.
  - No `window.storage`, no `window.fs`, no messages to a parent page, no Anthropic or claude.ai addresses, no fetch at all.
  - Everything else works the same on the GitHub page: the map, loading a tower file from the device (including `.gz`, in browsers that have `DecompressionStream`; others get a plain message to unzip first), every diagram and both calculators.

### Problems

1. **The page text blames Claude for limits that do not apply on GitHub** (line 132, sure, needs Lane): the map page says "Pages built in Claude chat are blocked from calling outside sites" and "Your device's GPS is also not available to this page". On the GitHub page that reason is no longer true. The app itself still has no live fetch and no GPS code, so nothing is broken; only the wording is out of date. **Smallest fix:** reword the paragraph to say the app reads towers from a file and that you jump to a place with the coordinate boxes. The other way is to add a "use my location" button, which is a new feature, so Lane should choose.
2. **Wrong message when a second read is started while one is running** (lines 455 to 458 and 467 to 468, sure): if you pick another file, press "Show example points", or press "Load pins for this view" while a file is still being read, the first read ends and writes "Stopped. The map shows what was read so far." over the new message. So the bar can say "Stopped" while the new file is in fact loading, or while example points are on screen. The map and the counts are right; only the message line is wrong until the new read ends. **Smallest fix:** in `loadTowerFile` and `loadPinsHere`, after the `await streamFile(...)` line, return without touching the message if the file in use is no longer the one this read started with (`if(curFile!==file)return;`), and for "Load pins for this view" during the first read, keep the button off until that read has ended.

### Things to know (not faults)

- "Load pins for this view" stays greyed out until a big file is loaded and the view is 8 degrees wide or less (line 540). The page says "zoom into an area" but does not say how far.
- The page has no theme button; it follows the device's light or dark setting.
- The word "brain" does not appear anywhere in the page.

### Checker flags that turned out fine

- "fixed widths of 480px or more: min-width:560px in table": the table is inside `.tblwrap`, which scrolls sideways (line 337).
- "module inline script, import/export wording blanked": line 685 has no real import. It is the small Claude reload helper described above.
- "built inside scripts: input: 1": the six radio type tick boxes are made on line 573, each with its own change handler.
- "keydown/keyup: 1": only inside the line 685 helper. The app has no key shortcuts.
