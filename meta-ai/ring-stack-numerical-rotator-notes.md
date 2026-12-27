# Ring Stack: notes

File: `meta-ai/ring-stack-numerical-rotator.html` (one file). Home page name: "Ring Stack".

## What it is

Colored rings turn round a center. Each ring has a number badge that stays put on an anchor line while the ring moves under it.
Since 26 December 2026 each ring can also keep time, stacks can be saved, and the stack can grow to 300 rings.

## Parts

- **Layout:** on a desktop the controls are on the left and the canvas on the right. On a phone the canvas is first and stays pinned at the top (upright only), the controls scroll under it, and the readouts are last.
- **FPS chip:** the measured number of pictures drawn in the last second.
- **Canvas:** the rings, the anchor line, the SUM in the middle. A big stack is drawn smaller so it all fits ("view 40%" shows under the canvas).
- **Fixed Anchor Angle:** one slider for every ring that shares the anchor. "All share this angle" puts every ring back on it. "Fan out" spreads the badges evenly.
- **Own anchor, per ring:** the Anchor row on a ring's card (Shared / Own angle and a slider), or drag the ring's number on the canvas.
- **Buttons:** + Add Ring, + Add 10, Randomize, Auto-layout, Clear, Random stack, Pause / Resume, ANCHOR, TICKS.
- **Random stack:** makes a whole new stack: 3 to 18 rings, one of five spacing plans, one of the color sets, mixed speeds.
- **Colors:** nine sets (Neon, Spectrum, Sunset, Ocean, Forest, Pastel, Mono, Metals, Digit code). "Apply to rings" colors the stack from the set. "Color by value" uses the last digit of each value (the resistor color code). Each ring also has swatches, a color picker and a box for a typed code like `#12AB9F`.
- **Time, per ring:** Spin (as before), Watch (real time; seconds, minutes or hours hand), Stopwatch (Start, Stop, Lap, Reset), Timer (minutes and seconds, Start, Pause, Reset, 1 / 5 / 10 min; beeps and flashes at zero), Countdown (to a date and time).
- **Saved stacks:** name it, Save, then Load or delete from the list.
- **STACK list:** one card per ring, inner to outer. More than 12 rings are shown 12 at a time with Back and Next.
- **Readouts:** a grid under the canvas, one cell per ring (value, mode, time, where the arc is, speed, turns, anchor, radius, color), plus tiles for rings, sum, average, lowest, highest, spin time and the time now. More than 24 rings are shown 24 at a time.

## What it loads from the internet

- Google Fonts (JetBrains Mono and Inter). With no connection it uses plain fonts and still works.
- React and the styles are inside the file. No login, no payment, no AI call.

## What it saves (in this browser only)

- `ringStack.current.v1`: the stack being worked on, so a reload does not lose it. Running stopwatches and timers carry on.
- `ringStack.saved.v1`: the saved stacks.
- Nothing leaves the device. Clearing the browser's site data removes both.

## How it is built

- The page before this build is kept at `docs/fleet/history/meta-ai-ring-stack-numerical-rotator/before-2026-12-26.html`. The first original is in `original/`.
- The app's own code is `build/app.js`. `build/build.py` puts it into the old page in place of the old app code. Packed React and the packed styles are not touched.
- To change the app: edit `build/app.js`, then run `python docs/fleet/history/meta-ai-ring-stack-numerical-rotator/build/build.py`.

## What is left

- Not tried on a real phone yet (touch drag of a badge, the timer beep).
- The beep needs the page to have been tapped once (browsers block sound before that). The flash always shows.
- Pause holds the spinning rings only. Watches, stopwatches and timers keep real time.
- A saved stack stores stopwatches and timers stopped at the time they showed.
