# Mathematics Roadmap v2: notes

- **File:** `meta-ai/mathematics-roadmap-v2-improved.html` (981799 bytes)
- **Live link:** https://joshualanewilliamson617-sudo.github.io/AbstractFlowState-Apps/meta-ai/mathematics-roadmap-v2-improved.html
- **Home page:** Meta AI builds. It is also one of the two apps inside **Math Pro** (`Math-Roadmap-Field-Notes.html`).
- **Original:** `docs/fleet/history/meta-ai-mathematics-roadmap-v2-improved/original/` (untouched). Change log beside it. `before-2026-12-31.html` in that folder is the page as it was before the update below.
- **Built:** with Meta AI (a packed React and three.js page). Fixed in the fleet pass 2026-12-23. Updated 2026-12-31 at Lane's request.

## What it is

Nine math topics, from Basic Arithmetic to Calculus and Linear Algebra. Each has key formulas, a 3D picture with sliders, practice problems, and (since 2026-12-31) a full equation list and a grid you can put shapes on.

## Added 2026-12-31 (Lane's request)

- **More equations in every topic.** 117 equations in all (the page had 22 key formulas). Each topic has 12 to 15. They are in a new panel, "Equation reference", at the bottom of the Overview tab. The old Key Formulas panel is still there.
- **Each equation shows:** its name, the formula, what it is for in plain words, "See also" buttons to the equations it ties to (in this topic and in other topics), and "Also tied to" buttons for equations that point back at it. Tapping a button opens that equation, switching topic if needed, and lights up its card.
- **Shapes on the grid.** A new tab, "Shapes on grid". The grid runs from -5 to 5 both ways with a line every half, the same grid as in the 3D picture.
  - Ten shapes: point, line segment, rectangle, square, right triangle, circle, and four solids that stand on the grid (cube, sphere, cylinder, cone). Up to 12 on the board.
  - Add a shape, drag it (it snaps to the half lines), or type its position and sizes.
  - **Measurements:** for the chosen shape the page works out every measurement it can and shows it with the numbers put into the equation: area, perimeter, diagonal, slope, angle, volume, the circle's own equation on this grid, and so on. Each one has a button that opens the equation it comes from.
  - **Where it lies:** center and corners as grid points, which quadrant, how far from each axis and from the center, direction as an angle, position as a vector.
  - **Shapes and each other:** pick a second shape to see the distance between them, the slope and equation of the line through both, the halfway point, the angle between them seen from the center, the area their two position vectors span, their areas added and compared, and how many whole-number grid points lie inside one or the other. A dashed line joins the two on the grid.
  - **The whole board:** number of pairs, total and average area, average position.
  - The open topic's measurements are listed first and open; the other topics are folded below it.
- **Equation cards know the board.** In the Equation reference each card shows "On your grid now" with the shapes that equation measures and the worked numbers, and a Show button that goes to that shape. If nothing on the board fits, it says which shape to put down.
- **3D picture:** the shapes on the board also show in the 3D picture, on the same grid.
- Nothing was removed. The three old tabs, the sliders, the practice problems and the 3D picture work as before.

## How it is built, for the next session

- The page is packed. The app's own code is one long line near the end. Six small changes were made in it: a fourth tab name, its label, one empty box in the Overview tab (`mr-eq`), one empty box for the new tab (`mr-board`), a line that hands the topic and tab setters to `window.__MR2`, and a line that hands the 3D scene to `window.__mrBoard3D`.
- Everything else is plain, readable code in its own script block at the very end of the file, starting at the comment "Added 2026-12-31". Part 1 is the equation list (`MR_EQ`): add a line there to add an equation. Part 2 fills the two boxes and draws the board.
- **After any change to this file, rebuild Math Pro:** `python docs/fleet/history/math-roadmap-field-notes/build/build.py`.

## What it loads, saves and needs

- Loads KaTeX 0.16.9 from cdn.jsdelivr.net to draw formulas, and two Google fonts. Without a connection the formulas show as plain code text and everything else works.
- Saves on this device: ticks (`math-roadmap-v2`), XP (`math-xp`) and, new, the shapes on the board (`math-roadmap-v2-board`). Math Pro shares the same saved data.

## Check after the change (2026-12-31)

- All 117 formulas were drawn with KaTeX with errors switched on: 0 errors.
- Tested in a cloud browser at 1440 and 390 px wide: all 9 topics show their equation list; See also jumps inside a topic and across topics; all 10 shapes add, drag, resize by typing and remove; bad sizes are refused with a message; shapes come back after a reload; shapes show in the 3D picture; the old tabs still work; no sideways scroll; 0 script errors.
- Numbers checked by hand against known answers: circle r = 1 (area 3.14, circumference 6.28), 3-4-5 triangle (long side 5, area 6, angle 53.13 degrees), 4 by 2 rectangle (Pick's theorem gives 8).
- A full board of 12 shapes in awkward spots (on the center, on an axis, upright and level lines, very small and very large): 3,799 measurement lines read, none with a broken number.
- Not tried on a real phone. Dragging was tested with a mouse; the touch code was not tried with a finger.

## Still open (from the fleet report, not part of this update)

- Items 13 to 22 in `docs/fleet/parts/new-mathematics-roadmap-v2-improved.report.md` are unchanged.
