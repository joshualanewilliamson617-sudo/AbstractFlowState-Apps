# 3D Lab Works: notes

- **File:** `learning-apps/3d-lab-works.html` (135890 bytes, 1304 lines)
- **Original:** `docs/fleet/history/learning-apps-3d-lab-works/original/` (untouched), change log beside it.
- **Built:** in Claude chat, last updated 2026-12-22. Filed in the repo 2026-12-24.
- **Live link:** https://joshualanewilliamson617-sudo.github.io/AbstractFlowState-Apps/learning-apps/3d-lab-works.html

## What it is

A first-person 3D science lab game. You walk an outdoor field, collect samples with field tools, then test them at benches inside a lab, working through 12 jobs in order.
It has no price, payment step, login or outside AI call.

## Sections

- **Outdoor field:** meadow, pond, tree line, garden bed and rock outcrop. You collect leaves (3 kinds of tree), flowers (4 kinds), rocks (4 kinds), soil, pond water and insects (beetle, butterfly, moth). A clock, day count and weather (clear, cloudy, rain) run all the time and change what you find.
- **Field tools (belt at the bottom):** Hand, Tweezers, Jar, Magnifier, Net (unlocks at job 3), Thermo (unlocks at job 6). The wrong tool gives a message. Water needs boots and gloves, soil needs gloves, or you get a safety write-up.
- **Lab shelves:** 8 pieces of glassware and 13 chemicals to collect, one tap each.
- **Microscope:** stereo or compound, 3 magnifications each, focus and light sliders, drawn view with a scale bar, moving pond and soil life. Record an observation.
- **Balance:** weigh a sample three times with tare, and pour exactly 50.0 mL into a graduated cylinder.
- **pH bench:** dip a strip in pond water or soil water, match the color, three trials and an average chart.
- **Water quality:** temperature, clarity tube and pH, then a rated report.
- **Soil test:** settling jar for sand, silt and clay with a texture class, plus a life count.
- **Rock ID:** scratch, glass, acid, streak and look tests, then name the rock.
- **Chromatography:** spot a leaf or flower, run the strip, measure Rf values. Uses up the sample.
- **Density column:** pour up to 6 liquids, drop in 4 objects and your rocks.
- **Reactions:** mix 2 to 4 of 9 things, watch fizz, foam, color, solid and temperature, with a temperature chart.
- **Flame test:** 6 known salts and one unknown, with a loop that must be cleaned between salts.
- **Sink:** wash dirty glassware in three steps.
- **Waste station:** send each waste item to chemical, biological, trash or drain. A wrong bin is a write-up or a spill.
- **Safety stations:** eyewash, safety shower, fire blanket, spill kit. Each shows how to use it and has a practice drill. Starting a job without its PPE triggers a 30 second emergency that one of these clears.
- **PPE locker / PPE button:** 6 pieces of gear and 6 quick loadouts.
- **Mission board / Jobs button:** the 12 jobs with their steps and rewards.
- **Equipment locker:** a list of every tool, PPE item, station, glassware and chemical.
- **Notes button:** lab notebook that fills itself in, with up to 8 result charts shown.
- **Bag button:** up to 12 samples (each with place, day, time, weather), kit status and waiting waste. Samples can be dropped.
- **Menu button:** brightness, warm tint, look speed, replay the tour, erase progress (two taps).
- **Tour:** 9 steps shown on first start. Back, Next, Skip.

## What it loads from the internet

- Line 134: `https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js` (the three.js 3D library).
  With no connection the game does not start. The page shows "3D Lab Works could not start 3D graphics on this device. 3D library did not load" (line 1286 to 1287).
- Nothing else. No fonts, pictures, data or APIs.

## What it saves

- localStorage key `3dlabworks.v1` (line 247): one JSON object with the whole game: tour seen, PPE worn, tool, sample bag, kit collected, dirty glassware, waste, job flags, job number, notebook (up to 200 entries), charts (up to 30), write-up count, clock, day, weather, settings (brightness, warm tint, look speed), the unknown salt, reactions and flame salts done, any live emergency, and where you stand.
- It is written when a panel closes, after most actions, and every 15 seconds. It is read once at start, inside try/catch, and merged over a fresh state, so a missing or damaged save starts a new game.

## Code check (2026-12-24, read only, nothing fixed)

- **Status:** clean
- **Read:** all 1304 lines. Nothing stepped over. No line is over 3000 characters. The three.js library is an outside file, not in this page.
- **Loads:** yes. Doctype, head, body and closing tags are all there. 2 script tags and 5 style tags all close. The one outside file is a real cdnjs address. Nothing points to a path on a laptop. If three.js or WebGL fails, a plain message is shown in place of a blank page.
- **Script check:** 1 of 1 inline script blocks parse clean (checker). By reading: no undefined names found. Every three.js call used exists in r128. All 139 ids asked for exist.
- **Controls checked:** 87 controls and control groups (10 fixed buttons, tool belt, 2 sticks, drag to look, 8 key shortcuts, 3 kinds of things in the world, and every button and slider inside the 20 panels). All 87 have working code behind them.
- **Phone and desktop:** Viewport tag is there. All input uses pointer events, so touch and mouse both work. On a touch device (`pointer:coarse`) two sticks and a Use button show, and a phone held upright gets the whole game turned sideways (line 465 to 473). Desktop has W A S D or arrows, drag to look, E or Space to use, 1 to 6 tools, J N B P panels, Escape to close. Whether sliders and panel scrolling feel right while the page is turned sideways is unclear from the code, because that depends on how the phone browser handles a rotated page.
- **Placeholder pages:** none.
- **Only works inside Claude:** nothing breaks.
  - Line 1299 to 1301 look for `window.claude.hot` (snapshot, ready, data). Every use is guarded. On the GitHub page it is missing, so the game simply starts and loads from localStorage. No button depends on it.
  - Line 7 is a `claude:search` meta tag. It does nothing on a plain page.
  - No `window.storage`, no `window.fs`, no `postMessage`, no fetch.

### Problems

1. **Job box gets very narrow on small screens** (line 41, possible): the job text box at the top is placed with `left:35.5%;right:316px`. On a phone whose long side is under about 700 px it is only about 50 to 115 px wide, so the job text wraps into a tall thin column over the view. On a desktop window under about 490 px wide it has no width at all. Nothing stops working. **Smallest fix:** give `#obj` a `min-width` (about 150px) or let it drop below the buttons on narrow screens.

### Small leftovers (not problems for the person using it)

- Line 400: `const t = ...` is set and never used.
- Line 1002: the fifth value in each `LIQ` row (the kit item name) is never read. The density bench already asks for the whole kit before it starts.
- Line 827: a comment that no longer matches the code under it.
- Reactions "Record" (line 910) and density "Record" (line 1017) can be pressed more than once for the same run. Each press adds another notebook entry and another waste item.

### Checker flags that turned out fine

- "function names declared more than once: ui x2": one `ui` is inside the microscope panel (line 776) and one is inside the density panel (line 1010). Different scopes, no clash.
- "key names tested in code: none found": keys are read as `e.key.toLowerCase()` into a variable (line 491), which the checker does not follow. The shortcuts are there and work.
- The word "brain" does not appear anywhere.
