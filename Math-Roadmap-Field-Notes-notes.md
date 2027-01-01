# Math Roadmap + Field Notes: notes

## What it is

- One page that holds two math apps: Field Notes (18 lessons with dials and practice) and Mathematics Roadmap v2 (9 topics with formulas, 3D pictures and practice).
- Lane asked on 2026-12-31 to merge them "how best fits".

## How it was merged, and why

- Field Notes is hand-written code. Mathematics Roadmap is a packed build (React and three.js, about 900 KB) that cannot be safely edited line by line.
- So each app runs whole, in its own frame, inside one page. Nothing was removed from either.
- The page adds:
  - Tabs: Field Notes, Mathematics Roadmap, and "Both side by side" (only on screens 1400 px wide or more).
  - A link line under the tabs. On a Field Notes lesson it names the closest Mathematics Roadmap topic. On a Mathematics Roadmap topic it lists the Field Notes lessons on it. Tap one to jump there.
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
- Field Notes does not save "marked learned" between visits. It never did. Not changed.
- Built by `docs/fleet/history/math-roadmap-field-notes/build/build.py`. Never edit the page by hand. Run the build again after a change to either app.

## Tested

- Headless Edge at 1300x900 on 2026-12-31: both apps start, picking a lesson updates the link line, the link opens the right topic in the other app, picking a topic inside Mathematics Roadmap updates the link line, jumping back works, tabs work, no sideways scroll, 0 script errors.
- Phone size (390x800): one still picture only. It showed the tabs, the link line and Field Notes fitting the screen. The link line wrapped badly in that picture and was fixed after it. Tapping through the topics at phone size was not run.
- Not checked: the "Both side by side" view (the test window was too narrow), and a real phone.

## 2026-12-31: Field Notes changed, page rebuilt

- Field Notes now saves "marked learned", the last topic, the level and right answers (see docs/fleet/history/math-roadmap/CHANGELOG.md). This page was rebuilt to pick that up. The line above saying Field Notes does not save is out of date.
- The merged page and the stand-alone Field Notes share the same saved progress.
