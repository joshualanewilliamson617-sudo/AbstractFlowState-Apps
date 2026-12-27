# Change log: meta-ai/ring-stack-numerical-rotator.html

## 2026-12-23 (fleet pass)

- **What was broken:** on a desktop the left column is locked to the height of the screen and cut off anything that did not fit. The top card plus the ring list need about 855 px; on a 720 px tall laptop window only a sliver of the ring list showed and the rest could not be reached (measured: list from 566 to 838, column ends at 628).
  **What I changed:** the left column now scrolls when it does not fit (`overflowY: auto` on the `aside`, line 47). On a phone nothing changes, because the column is not locked there.
- **What was broken:** a ring's VALUE box could not be emptied or started with a minus sign: the box snapped back to 0 at once. The page already has code to show "—" on the badge and leave an empty value out of the SUM, but it could never be reached.
  **What I changed:** an empty or half-typed box now stays as typed (the value is kept as "no number" until a number is there; the box shows blank for it). Same line, the VALUE input.

## 2026-12-26 (Lane asked for: saved stacks, random layout, each ring's own anchor, time on each ring, many more rings, more colors, a readout grid)

Nothing was taken out. Every control from before still works the same.

- **Saved stacks:** name a stack and save it; load it or delete it from a list. The stack being worked on is also kept by itself, so a reload does not lose it.
- **Random stack:** one press makes a whole new stack (3 to 18 rings, five spacing plans, a color set, mixed speeds). Randomize, as before, only changes speed, color and value.
- **Anchor per ring:** each ring can leave the shared anchor and take its own angle, by its slider or by dragging its number on the canvas. "All share this angle" and "Fan out" set every ring at once.
- **Time on each ring:** Watch (seconds, minutes or hours hand), Stopwatch with laps, Timer with a beep and a flash at zero, and Countdown to a date. A ring keeping time is turned by the clock, so its speed slider is switched off while it does.
- **More rings:** up to 300. New rings no longer pile up at radius 340; they go on outward and the picture is drawn smaller to fit. "+ Add 10" adds ten at once. Auto-layout no longer runs out of room.
- **Kept fast with many rings:** the still parts of the picture are drawn once and reused; the ring list shows 12 at a time and the readouts 24 at a time; readouts only refresh while they are on screen.
- **More colors:** nine color sets, swatches on every ring, a box to type a color code, "Apply to rings" and "Color by value".
- **Readouts:** a grid under the canvas with one cell per ring and seven summary tiles, updated live.
- **How it was changed:** the app's own code now lives in `build/app.js` and `build/build.py` puts it into the page. The page as it was before today is kept as `before-2026-12-26.html`.
- **Tested by running** (hidden Edge, at desktop, phone upright and phone sideways sizes): every old button, 106 rings, Auto-layout with no overlap, Random stack, own anchors and badge drag, all four time modes, colors, readouts, save, load, delete, and a reload with a running timer. All passed.
- **Not tested:** a real phone; the beep sound itself.

## 2026-12-26, later (the three choices that were waiting, Lane said do them all)

- **Phone layout:** on a phone or a narrow window the canvas now comes first, then the controls, then the readouts. On an upright phone the canvas stays pinned at the top while the controls scroll under it, so the rings can be seen while a slider is moved. Sideways it comes first but is not pinned, because there is no height for it. Desktop is unchanged.
- **Tab title:** "Ring Stack", not "React Artifact".
- **FPS chip:** shows the real number of pictures drawn in the last second, not a fixed "60".
- **Tested by running** at phone upright, phone sideways and desktop sizes: the three changes and the whole earlier test set. All passed. Not tried on a real phone.
