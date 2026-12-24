# Physics (lab on scales): notes

- **File:** `learning-apps/physics-lab-on-scales.html` (173833 bytes, 1445 lines)
- **Original:** `docs/fleet/history/learning-apps-physics-lab-on-scales/original/` (untouched), change log beside it.
- **Built:** in Claude chat, last updated 2026-12-22. Filed in the repo 2026-12-24.
- **Live link:** https://joshualanewilliamson617-sudo.github.io/AbstractFlowState-Apps/learning-apps/physics-lab-on-scales.html

The page's own `<title>` is "Physics". Another, smaller app has the same title (`learning-apps/physics.html`). This is the bigger one, with the Lab.

## What it is

A physics lesson app on a black screen with glowing equations. It has 16 pillars of physics (36 equations), 5 bonus lessons opened by a daily streak, a Lab that slides from the Planck length to the whole universe, a Breakthroughs list, and profiles with streaks.

## Sections

- **Top bar:** Basics / Advanced switch (algebra or calculus form of each equation), Read aloud, Voice on/off, and a name button that opens Profile.
- **Pillar chips (Lessons only):** 16 pillars plus "Bonus lessons". Each chip shows how many lectures are finished, like 1/2.
  Pillars: Cosmology, Astrophysics, Gravity and orbits, Classical mechanics, Fluids, Thermodynamics, Waves sound and light, Electromagnetism, Relativity, Quantum mechanics, Nuclear physics, Particle physics, Condensed matter, Plasma physics, Quantum field theory, String theory.
- **Lessons:** one panel per equation, swiped sideways or picked by tab, Back / Next, or the left and right arrow keys. Each panel has the glowing equation, the other form, Symbols (with a small drawing for each), History of the symbols, Definitions, What the equation says, Questions to turn over, and a Lecture. Each part has its own Read button.
- **Lecture:** an old film look drawn by the app itself (grain, flicker, skipped frames, a 3-2-1 countdown). It builds the equation step by step with a caption and the device's voice. Finishing a lecture marks the lesson "studied".
- **Bonus lessons:** Euler's formula (2-day streak), Noether's theorem (3), the entropy of a black hole (5), Hawking temperature (7), the Planck length (10). Locked ones show a "Locked" card.
- **Lab: very small to very large:** a scale dial from 10⁻³⁵ m to 10²⁷ m with 13 jump buttons (Planck length to Observable universe). It shows a ruler that changes units, "compared with you", a number counter for gravity and electric force, "where the rules break" notes, 6 benches you can tap (string, proton, atom, pendulum, orbit, galaxy), Drop the ball here, Uncertainty zoom, a time dial, and a four-bar force meter.
- **Lab tools (fold-out):** Same law different size (3 laws, two pictures each), Energy ladder (11 rungs with force lamps), Emptiness view (Atom / Space / Travel to the edge), Build up mode (quarks to galaxy, 8 levels), Gravity sheet (tap to drop a Marble, Earth, Sun, Neutron star or Black hole).
- **Breakthroughs:** 6 fixed items written into the code, each with a label (Published, Preliminary, Confirmed, Under way, Contested, Open question). The code comment says they come from Lane's research file, checked December 2026.
- **Profile:** day streak, best streak, lectures finished, the streak reward list, profiles on this device (Switch, Delete with a second tap, Add profile).
- **Price, payment, login, outside AI or API calls:** none in the code.

## What it loads from the internet

- **Google Fonts** (lines 8 and 9): `https://fonts.googleapis.com` for IBM Plex Sans, STIX Two Text and Special Elite. With no connection the page still works. It falls back to the device's own fonts named in the CSS (line 17 to 19), so the equations and the film captions look plainer.
- Nothing else. No fetch, no scripts from outside, no pictures from outside. Every drawing is made on canvas by the page.
- **Read aloud and the lecture voice** use the browser's built-in speech (`speechSynthesis`, lines 830 to 859). This is not a web address in the code. Whether the device's voice needs a connection is unclear from the code; it depends on the browser and the voice. With no voice the lecture still runs on a timer with captions.

## What it saves

- localStorage key **`physics-app-v1`** (line 809): one JSON object with `cur` (the profile in use, "Lane" at first) and `profiles`. Each profile holds `streak`, `best`, `last` (the last day opened), `seen` (lessons whose lecture was finished), `level` (Basics or Advanced), `pi` and `ei` (the pillar and equation last open).
- It is read back in a try/catch with a fallback (line 811), and written in a try/catch (line 819).

## Code check (2026-12-24, read only, nothing fixed)

- **Status:** minor problems
- **Read:** all 1445 lines. Nothing stepped over. No line is over 3000 characters. Lines 296 to 761 are the lesson and news text; they were read, and also checked with a small python pass (every definition has a colon, every symbol row has 3 or 4 fields and a known drawing kind, every lecture row has its bar, no stray `<` or `&`).
- **Loads:** yes. Doctype, one style block and one script block that both close, no path to this laptop. The only outside file is the Google Fonts style sheet.
- **Script check:** 1 of 1 script blocks parse clean. By reading: no missing functions, no misspelled names, nothing runs before the element it needs.
- **Controls checked:** 40 kinds (17 fixed buttons, 3 sliders, 2 pick lists, 5 fold-outs, 2 tap areas, the rung list, plus the buttons the script builds: chips, tabs, Read, Play lecture, Back, Next, 13 scale stops, Switch, Delete, Add profile, swipe, arrow keys, the address-bar room name, and 4 links to other apps). 39 have working code behind them. The 4 lesson links are built correctly but point to the wrong folder (problem 1).
- **Phone and desktop:** viewport tag is there. Everything works by tap or click, with sideways swipe for lessons and arrow keys on a desktop. Buttons are at least 30 to 40 px tall, the bottom menu is 56 px. No fixed widths that break a phone screen.
- **Placeholder pages:** no empty pages. One visible line says a feature is not built: "The weekly check for new breakthroughs is not set up yet." (line 1076). The Breakthroughs list is fixed text and never updates.
- **Only works inside Claude:**
  - Line 1153 (`window.claude?.hot?.snapshot`) and line 1441 (`window.claude.hot.ready` / `window.claude.hot.data`): inside Claude, when the page is reloaded for a new version, it reopens at the same room, pillar, equation and level. On the GitHub page this is simply skipped (the code checks first) and the app starts normally. Nothing breaks. The saved profile and the room name in the address still bring you back to your place.
  - Line 7 (`<meta name="claude:search">`): a description for Claude's search. It does nothing on the GitHub page and harms nothing.
  - No `window.storage`, no `window.fs`, no messages to a parent page, no Anthropic or claude.ai addresses.
  - Line 767 is the other way round: the page checks whether it is on `github.io` (or opened as a file) and only then turns four app names into real links. See problem 1.

### Problems

1. **Links to the other apps are dead on the GitHub page** (lines 1008 to 1012, sure): the lessons "Light through two slits", "Sound from a string" and "Bragg's law" end with links to `interference-lab.html`, `Sound-Levels-1-and-2.html`, `cymatics-plate.html` and `biology-and-dna.html`. The links have no folder in front, so from `learning-apps/` they look for those files inside `learning-apps/`. The four files are in the main folder of the repo, so all four links open "page not found". **Smallest fix:** put `../` in front of the four file names on lines 1010 to 1012 (for example `../interference-lab.html`).
2. **Lessons can show the wrong equation after coming back from another room** (lines 987, 1051 to 1053, sure for the reload case, possible for the plain room switch): if the page is opened or reloaded while in Lab, Breakthroughs or Profile (the address ends in `#lab` and so on) and the saved equation is not the first one in its pillar, the lesson strip is set to its place while it is still hidden, which does nothing. Tapping Lessons then shows the first equation while the tab for the saved one is lit, and the panel is cut to the wrong height. The same happens after switching profile in the Profile room. In some browsers (Firefox) the strip may also jump back to the first equation each time you leave Lessons and return. **Smallest fix:** on line 987, when the room becomes "lessons", also set `box.scrollLeft = box.clientWidth * this.ei` before `sizeEqs(true)`.
3. **Read aloud says some Lab words twice** (line 1117, sure): in the Lab, Read aloud collects `summary` and `small` text separately, and each tool's small subtitle sits inside its summary, so "one equation at two scales" and the other four subtitles are spoken twice. It also reads the words of tools that are folded shut. **Smallest fix:** drop `small` and `b` that sit inside a `summary` from the list (for example read `summary` only, by using `:not(summary small)`).

### Things to know (not faults)

- The Newton's second and third law lessons say "the wedge and ball demo of this law lives in the Science Lab" (line 1009) as plain words, with no link in the code.
- With Voice off, the Read buttons and Read aloud make no sound and show nothing. The lecture still plays with captions.
- The word "brain" does not appear anywhere in the page.
- `sizeEqs` has a leftover `(force || true)` test on line 1058 that is always true. It does no harm.

### Checker flags that turned out fine

- "ids asked for: 0": the app finds its parts with its own `$('#id')` helper, which the checker does not follow. Checked by reading: every id the script asks for is in the page (`#newname` and `#addp` are built by the Profile screen before they are used).
- "buttons built inside scripts: 10, input: 1": chips, tabs, Read, Play, Back, Next, stops, Switch, Delete and Add profile are all handled by click listeners on their parent boxes (lines 1108 to 1152, 1419).
- "touch events: 0, pointer events: 0": the app only needs taps, which arrive as clicks on a phone. Swiping uses the browser's own sideways scroll with snap.
- "JSON.parse on line 811": it is inside try/catch and only runs when something is saved.
