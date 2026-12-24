# Bio Lab: notes

- **File:** `learning-apps/bio-lab.html` (95678 bytes, 712 lines)
- **Original:** `docs/fleet/history/learning-apps-bio-lab/original/` (untouched), change log beside it.
- **Built:** in Claude chat, last updated 2026-12-22. Filed in the repo 2026-12-24.
- **Live link:** https://joshualanewilliamson617-sudo.github.io/AbstractFlowState-Apps/learning-apps/bio-lab.html

## What it is

A biology learning app for grades 1 to 12. Each grade has one topic with three parts: book work on a tappable diagram, a 3D lab you watch and then do yourself, and outdoor collecting with a 3D microscope. Lessons are read aloud with a large caption that flashes one word at a time.
It has no price, payment step or login. Its only outside service is a Claude voice feature (see below).

## Sections

- **Home, "Pick your grade":** 12 grade buttons, each showing its topic and how many of its 3 parts are done. Topics: what plants need, life cycles, flowers and seeds, food chains, decomposers, cells, photosynthesis and respiration, DNA and traits, osmosis and membranes, enzymes, microbes, ecosystems and populations.
- **Grade screen:** Basics or Advanced level (Advanced adds a second sentence with the scientific terms), the three part buttons with Done pills, and a list of links to other sciences.
- **Book work:** a diagram drawn in code with 4 to 6 parts. Tap a part or its name to see and hear what it does. Studying every part marks book work done.
- **Lab:** a 3D bench with one experiment per grade (12 in all: light and plants, egg to butterfly, take a flower apart, ecosystem in a jar, moldy bread, onion skin slide, yeast and a balloon, strawberry DNA, osmosis in potato cores, enzymes and temperature, bacteria on a plate, quadrat count). "1. Watch the lab" plays every step with speech. "2. Do it yourself" unlocks after watching; you tap the right object for each step. Finishing it marks the lab done.
- **Outside exploration:** a task and a list of samples to find, a safety box, "Capture a sample with the camera" or "Add a sample without a photo", a chooser of 13 sample kinds, and your collection for that grade.
- **Microscope:** a 3D microscope with 4x, 10x and 40x lenses (tap the lens or use the buttons). A round view shows a stored drawing of that kind of sample at 40, 100 and 400 times with a scale bar and a spoken description. Pond water moves. Viewing all three lenses on one sample marks outside exploration done.
- **Voice and captions panel:** voice (5 choices), speech speed, captions on or off, caption word color, and a test sentence.
- **Caption bar:** fixed at the bottom of every screen. Shows the flashing word and the full sentence.
- **Back button:** steps back one screen.

## What it loads from the internet

- Line 8: `https://fonts.googleapis.com/css2?family=Atkinson+Hyperlegible:wght@400;700&family=Lexend:wght@500;700&display=swap` (two Google fonts). With no connection it falls back to Trebuchet MS / Verdana / sans-serif.
- Line 149: `https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js` (the three.js 3D library). With no connection the home, grade, book work and collecting screens still work. The lab and the microscope show "The 3D library did not load. Check the connection and open the app again." and their buttons do nothing.
- Nothing else. No data or APIs. Photos you take stay in the browser.

## What it saves

- localStorage key `biolab.v1` (line 156): one JSON object with `done` (which parts of which grades are finished), `level` (basic or adv), `voice`, `rate`, `cap` (captions on or off), `col` (caption color) and `samples` (each with id, grade, kind, a small JPEG photo no bigger than 280 px as text, time, and which lenses were viewed).
- It is read once at start inside try/catch and merged over defaults (line 157), so a missing or damaged save starts fresh.

## Code check (2026-12-24, read only, nothing fixed)

- **Status:** minor problems
- **Read:** all 712 lines. Nothing stepped over. No line is over 3000 characters. The three.js library is an outside file, not in this page.
- **Loads:** yes. Doctype, head, body and closing tags are there. 2 script tags and 5 style tags all close. Both outside files are real addresses. Nothing points to a path on a laptop.
- **Script check:** 1 of 1 inline script blocks parse clean (checker). By reading: no undefined names. The page uses `$('#id')`, which the checker does not follow, so ids were checked with a separate small pass: 31 ids asked for, 0 missing. Every object a lab step asks you to tap exists in that lab's 3D scene (checked for all 12 labs).
- **Controls checked:** 39 controls and control groups. All 39 have working code behind them. On the GitHub page 4 of the 5 voice choices do not change the voice (see below).
- **Phone and desktop:** Viewport tag is there and zoom is allowed. The 3D view uses pointer events: drag to turn, pinch or mouse wheel to zoom, tap to pick. Layout drops to one column under 760 px. The camera button uses a file input that asks for the back camera on a phone and a file picker on a desktop. There are no keyboard shortcuts; the 3D lab steps need a pointer.
- **Placeholder pages:** none. All 12 grades have a diagram, a lab and an outdoor task.
- **Only works inside Claude:**
  - **Voices 1 to 4** (line 164, used on line 188): the app asks Claude for a speech tool with `self.claude.use('tts')`. On the GitHub page that does not exist, so "Buttery", "Airy", "Glassy" and "Rounded" all fall through to the device's own voice (line 189) and sound the same as "Voice 5". Speech still works where the browser has speech; speed, captions and colors still work. In a browser with no speech at all the captions still play in time, silently.
  - Line 707 to 709 look for `self.claude.hot` to keep your place across updates inside Claude. It is guarded. On the GitHub page the app simply starts at the home screen. Nothing breaks.
  - Line 7 is a `claude:search` meta tag that does nothing on a plain page.
  - No `window.storage`, `window.fs`, `postMessage` or fetch.

### Problems

1. **Four voice choices do nothing on the GitHub page** (lines 54 to 56, 164, 188, sure, needs Lane): Voice 1 to 4 need Claude's speech tool. Outside Claude every choice plays the device voice. **Smallest fix:** either hide choices 1 to 4 when the tool is missing, or map them to different device voices from `speechSynthesis.getVoices()`. Lane to choose.
2. **Test sentence during a lab locks the lab buttons** (lines 652 to 661 and 703, sure): while a lab is playing, pressing "Play a test sentence" in the voice panel cuts off the lab's sentence, the lab run stops, and "Watch the lab" and "Do it yourself" stay greyed out. You must go Back and open the lab again. **Smallest fix:** when `run()` stops early and the learner is still on the lab screen, switch the two buttons back on.
3. **Some lab objects are very thin to tap** (lines 444, 445, 535, 575, possible): in "Do it yourself" the tap must land exactly on the object. The sticks (grade 2 and grade 8), the swab (grade 11) and the egg (grade 2) are only a few pixels wide on a phone. A tap that misses everything gives no message, and the pulse hint only comes after two taps on a wrong object. Zooming in helps. **Smallest fix:** add an unseen wider shape around each thin object, or show the hint after any two missed taps.
4. **Samples can never be removed, and a full save fails silently** (lines 158 and 676, possible): every sample, with its photo, is kept for good; there is no delete button. Browser storage is shared by all the apps on the same web address. If it fills up, `save()` fails without a message and new samples and progress are lost on reload. It would take a few hundred photos. **Smallest fix:** add a "Remove" button on each sample card and show a note when saving fails.
5. **Long sentences can cover the bottom of the page on a phone** (lines 19 and 139 to 141, possible): the page leaves 150 px at the bottom for the fixed caption bar, but a long sentence on a narrow phone makes the bar taller than that, so the last lines of a screen can sit behind it. **Smallest fix:** give `#capFull` a maximum height with scrolling, or raise the bottom padding on small screens.

### Small leftovers (not problems for the person using it)

- Line 392: `lz` is set and never used.
- With no connection the lab screen still shows "1. Watch the lab", which does nothing because the 3D view could not start (line 646). The message in the 3D box explains why.

### Checker flags that turned out fine

- "ids asked for: 1": the checker does not follow `$('#id')`. Checked separately: all 31 ids exist.
- "key names tested in code: none found": true, the app has no keyboard shortcuts.
- The word "brain" does not appear anywhere.
