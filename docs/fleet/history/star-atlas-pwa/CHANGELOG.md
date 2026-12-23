# Change log: star-atlas-pwa/

## 2026-12-23 (fleet fix pass)

Files changed: `star-atlas-pwa/index.html` and `star-atlas-pwa/sw.js`. The 7-step tour was not touched.

- **What was broken:** Opening Star Atlas wiped the offline copies of the other installable apps (they all share one web address, and the service worker deleted every saved cache that was not its own).
  **What I changed:** `sw.js` line 29 now deletes only caches whose name starts with `star-atlas-` and is not the current one.
- **What was broken:** A meteor shower's "Go" button aimed at where the radiant was before the date jump, because the sky clock was not updated first.
  **What I changed:** added `recomputeFrame();` right after the date is set (`index.html` line 2219).
- **What was broken:** Emptying the Time box made the date invalid; the sky froze (or went blank) until a reload.
  **What I changed:** the Time box now ignores an empty value: `if (isNaN(h) || isNaN(mi)) return;` (line 2196).
- **What was broken:** A tap on an empty spot could open the card of a deep-sky object or planet that was drawn there earlier, with a ring around nothing.
  **What I changed:** the stored screen spot is cleared at the start of each drawing pass: `d.px = null;` (line 1098) and `b.px = null;` (line 1134).
- **What was broken:** Wrong Moon phase words: a 35% lit Moon read "gibbous" and a half Moon read "gibbous".
  **What I changed:** only the limits on line 1548: under 2% new, under 45% crescent, 45 to 55% quarter, under 98% gibbous, else full. Checked with python against the lit fraction (1 - cos(angle from the Sun))/2: 60 degrees gives 25% (crescent), 90 degrees 50% (quarter), 120 degrees 75% (gibbous).
- **What was broken:** The Date box was empty for years 1 to 999 (a date box needs a 4-digit year).
  **What I changed:** the year is padded to 4 digits on line 1680.
- **What was broken:** A second "M 4" globular cluster was drawn at RA 83.82, which is the Orion Nebula's RA, where there is no cluster.
  **What I changed:** deleted that one row on the deep-sky data line (line 307). The correct row "M4" (NGC 6121, RA -114.1 = 245.9 degrees, Dec -26.53) stays. Checked against the known place of M4: RA 16h 23m 35s = 245.9 degrees, Dec -26.5; and M42: RA 5h 35m 17s = 83.82 degrees. The Layers tab count therefore reads 139, not 140.
- **What was broken:** Quiet meteor showers were not dimmed: the colour name `--parch-dim` does not exist.
  **What I changed:** `var(--dim)` on line 1733 (the dim colour defined on line 27).
- **What was broken:** The "My constellations" switch was the only one of the 17 switches not remembered between visits, though its tap saves the settings like all the others (line 2149).
  **What I changed:** added `'showMine'` to the saved list (line 1274).
- **What was broken:** No tab icon: `favicon-32.png` was in the folder but not linked.
  **What I changed:** added the icon link on line 14.

Service worker note: the cache name stays `star-atlas-v7`. The app's own README says the page is fetched from the network first, so installed copies get the new `index.html` the next time they open online, and the name is only bumped when the icons change. The changed `sw.js` itself is picked up by the browser on its own.

## Left for Lane

- Nine deep-sky objects are in the list twice (M45, M44, M7, M31, M42, M6, M8, M33, M16, each with a second row written with a space). Dropping them changes the count shown and which name appears.
- The culture list layout (count, name and description in one row): cannot tell what was meant; changing it changes the look.
