# Math Pro: notes

- Lane named this app **Math Pro** on 2026-12-31. Before that it was called "Math Roadmap + Field Notes".
- The file name is still `Math-Roadmap-Field-Notes.html`, so old links keep working.

## What it is

- One page that holds two math apps: Field Notes (18 lessons with dials and practice) and Mathematics Roadmap v2 (9 topics with formulas, 3D pictures and practice).
- Lane asked on 2026-12-31 to merge them "how best fits".

## How it was merged, and why

- Field Notes is hand-written code. Mathematics Roadmap is a packed build (React and three.js, about 900 KB) that cannot be safely edited line by line.
- So each app runs whole, in its own frame, inside one page. Nothing was removed from either.
- The page adds:
  - Tabs: Field Notes, Mathematics Roadmap, and "Both side by side" (only on screens 1400 px wide or more).
  - A link line under the tabs. On a Field Notes lesson it names the closest Mathematics Roadmap topic. On a Mathematics Roadmap topic it lists the Field Notes lessons on it. Tap one to jump there.
  - In "Both side by side" there are two link lines, one under each app.
  - On a phone (560 px wide or less), a topic with two or more lessons shows them in one drop menu, not as a row of buttons.
- Mathematics Roadmap only loads when first opened, to go easy on memory.
- The page remembers which tab was open.

## The topic matches (Claude's choice, Lane can change them)

- Operations and order; Factors, multiples, primes -> Basic Arithmetic
- Variables and solving -> Pre-Algebra
- Functions and transformations; Powers, roots and logs -> Algebra I
- Coordinates and distance -> Euclidean Geometry 2D
- Three dimensions; Parametric surfaces -> Euclidean Geometry 3D
- Angles and the unit circle; The wave equation; Superposition and interference; Complex numbers as rotation -> Trigonometry
- Vectors; Matrices and transformation -> Linear Algebra
- Rates of change; Accumulation; Fields, gradients and wells -> Calculus
- Remainders and wrapping -> Discrete & Logic

## Things to know

- Progress in Mathematics Roadmap (ticks and XP) is shared with the stand-alone Mathematics Roadmap page, because both save under the same names.
- Field Notes saves "marked learned", the last topic, the level and right answers on this device (since 2026-12-31). The stand-alone Field Notes page shares the same saved progress.
- Built by `docs/fleet/history/math-roadmap-field-notes/build/build.py`. Never edit the page by hand. Run the build again after a change to either app.

## Tested

- Headless Edge at 1300x900 on 2026-12-31: both apps start, picking a lesson updates the link line, the link opens the right topic in the other app, picking a topic inside Mathematics Roadmap updates the link line, jumping back works, tabs work, no sideways scroll, 0 script errors.
- Phone size (390x800): one still picture only. It showed the tabs, the link line and Field Notes fitting the screen. The link line wrapped badly in that picture and was fixed after it. Tapping through the topics at phone size was not run.
- Not checked: the "Both side by side" view (the test window was too narrow), and a real phone.

## 2026-12-31: Field Notes changed, page rebuilt

- Field Notes now saves "marked learned", the last topic, the level and right answers (see docs/fleet/history/math-roadmap/CHANGELOG.md). This page was rebuilt to pick that up.
- The merged page and the stand-alone Field Notes share the same saved progress.

## 2026-12-31, later: the open checks were run

- Nothing in the page was changed. The page was rebuilt and is the same as the one on GitHub.
- Reopen on the last topic: works. Picked Vectors, closed and reopened. It came back on Vectors, in the stand-alone Field Notes and in this page. The mark and the level came back too.
- "Both side by side" (headless Edge, 1500 wide): the tab shows, both apps sit side by side at half the screen each, no sideways scroll. The link button opens the matching topic on the right and the view stays side by side. 0 script errors.
- Phone size (a true 390 wide frame): all 18 lessons were stepped through. For each one: the link line named the lesson, the button opened the right Mathematics Roadmap topic, and the button back returned to the lesson. Nothing ran off the screen, every button is at least 40 px tall, no sideways scroll. 0 script errors.
- Things seen, not changed:
  - In "Both side by side" the link line only follows Field Notes. Picking a topic in Mathematics Roadmap does not change the line there.
  - On a phone the link line for Trigonometry is tall (4 lesson buttons, about 183 px). The app below it still has about 530 px.
- Still not checked: a real phone with real fingers, and the Field Notes tutor with a key.

## 2026-12-31, later: the two things seen in the checks were corrected (Lane said to)

- "Both side by side": the link line now has two halves, one under each app. The right half follows the topic picked in Mathematics Roadmap. Before, the line only followed Field Notes.
- Phone: on a topic with two or more Field Notes lessons, the lesson buttons are now one drop menu ("Pick a lesson"). The link line is 98 px tall on every topic. Trigonometry was 183 px.
- On wider screens the lesson buttons are the same as before. Nothing was removed.
- The change is in shell.html (the link line code). The page was rebuilt.
- Tested in headless Edge, 0 script errors:
  - 1500 wide: two halves show, the right half changed when a topic was picked in Mathematics Roadmap, a button in the right half opened the lesson on the left and the view stayed side by side. Each single tab still shows its one line.
  - True 390 wide frame: all 18 lessons there and back, using the drop menu where there is one. Nothing off the screen, menu and buttons at least 40 px tall.
- Still not checked: a real phone with real fingers, and the Field Notes tutor with a key.

## 2026-12-31, later: Field Notes tutor made ready for an API key

- Rebuilt after one tutor fix in Field Notes (from the sixth question on a topic the tutor would have failed; fixed).
- Tested without a real key: a made-up key reached api.anthropic.com from the browser and came back "invalid x-api-key". What the page sends was read with a stand-in for Claude and is right. Details in docs/fleet/history/math-roadmap/CHANGELOG.md.
- The tutor needs an Anthropic API key (starts with sk-ant-) only on the GitHub page or as a file. The key stays in the tab and is not saved.
- Still not done: a reply from Claude with a real key, and a real phone.

## 2026-12-31, later: named Math Pro

- Lane asked for the name Math Pro. Changed: the tab title, the heading at the top of the page, the home page button and the app list.
- Not changed: the file name, the two apps inside, and anything saved on the device.

## 2026-12-31: Mathematics Roadmap update

- The Mathematics Roadmap half now has an "Equation reference" panel (117 equations, with links between them) and a "Shapes on grid" tab. Details are in `meta-ai/mathematics-roadmap-v2-improved-notes.md`.
- Math Pro was rebuilt to carry it. Field Notes is unchanged. Shapes on the board are shared with the stand-alone Mathematics Roadmap page.

## 2026-12-31, later: Math Field added as a third tab

- Three tabs now: Field Notes, Mathematics Roadmap, Math Field (`math-field.html`, embedded whole by `build.py` with `bridge-field.js`).
- Math Field is not loaded until its tab is opened, to go easy on memory.
- The link line names the closest Math Field lesson, and on the Math Field tab it names the matches back. Matches are in `shell.html` (`NF`: Field Notes to Math Field, `RF`: Roadmap to Math Field). They are Claude's choice.
- Math Field's progress is shared with its stand-alone page.
- "Both side by side" still shows only Field Notes and Mathematics Roadmap.
- Tested at 1300x900 and true 390x800: all jumps work, line 58 px on desktop and 98 px on the phone, 0 script errors. Not tried on a real phone. Side by side was tested again at 1500 wide: two halves, both link lines, and a Math Field button opens the Math Field tab; 0 script errors.

## 2027-01-01: stacking top bar fixed

- Tapping a link in the Math Field tab (first seen on the blinking star, on a tablet) loaded a second Math Pro inside the frame. Fixed in `build/bridge-field.js`. Details in the change log.
- **For the next session:** any app put inside another page with `srcdoc` must not use plain "#..." links without this kind of catch.
