# Change log: meta-ai/mathematics-roadmap-v2-improved.html

## 2026-12-23 (fleet pass)

All changes are in the app's own code (end of line 3842 to line 3848).

- **What was broken:** On first opening, the formulas showed as raw code (like `\frac{a}{b}`) because the formula drawer (KaTeX) had not finished loading, and they never re-drew. They only looked right after switching topic or tab.
  **What I changed:** The page now re-draws every formula the moment KaTeX finishes loading.
- **What was broken:** The "Live Formula" line under the Interactive tab swapped the letters a, b, c and m for slider values everywhere, even inside code words. It showed junk such as `2.2 \ti2.2es 1.6 = 0.8` and `\fr2.20.8{d}{dx}x^n`.
  **What I changed:** Only the stand-alone letters are swapped now, and the line is drawn as a proper formula.
- **What was broken:** Two live lines stated wrong maths: Arithmetic showed "a × b = c" with c from its own slider (2.2 × 1.6 = 0.8), and 2D Geometry showed "c = √(a² + b²)" with c from the slider (0.8 = √(2.2² + 1.6²)).
  **What I changed:** In those two topics c is now worked out: 2.2 × 1.6 = 3.52 and 2.72 = √(2.2² + 1.6²).
- **What was broken:** Practice problems use the a and b sliders rounded to whole numbers. Below 0.5 that gave 0 and impossible questions: "0 ÷ 0", a fraction over 0 (answer could never be right), "0x = 0", a slope between two identical points, and a set of size 0 with 1 shared item.
  **What I changed:** The practice numbers are now never below 1.
- **What was broken:** Trigonometry problem 3: the solution step showed sin, not sin squared (for sin = 0.2 it said "sqrt(1-0.20) = 0.98"; the right step is sqrt(1-0.04) = 0.98). The answer checked was already right.
  **What I changed:** The step now shows sin squared.
- **What was broken:** Logic problem 3 ("P implies Q, P true, Q = ?") wanted the number 1 but never said so. Its solution text ran together as "Qmustbetrue=1".
  **What I changed:** The question now ends "(1=true, 0=false)" and the solution reads "Q must be true, so Q=1".
- **What was broken:** Pressing Check again on an answer that was already right gave another +10 XP and +1 streak every press.
  **What I changed:** A problem that is already marked right gives nothing more.
- **What was broken:** Every slider move, Play/Pause, Wire or shape change built a new 3D picture without closing the old one, and left one more screen-resize watcher behind each time. Memory use grew the longer the sliders were dragged.
  **What I changed:** The old 3D picture, its controls and its resize watcher are now closed before the new one is built.
- **What was broken:** In the Prerequisite Graph the dashed lines stopped 38 px short of the topic box.
  **What I changed:** The lines now end at the edge of the topic box.
- **What was broken:** The c slider went to 4 in the 3D panel but only to 2 in the Interactive tab.
  **What I changed:** Both now go from -2 to 2 (the range the Interactive tab names).
- **What was broken:** Small text faults: the key formula "sin² + cos² = 1" had no angle; the limit problem wrote "sin" as three loose letters; the footer said "Three.js 0.154" but the three.js packed in the file is 0.171.
  **What I changed:** Now "sin²θ + cos²θ = 1", a proper sin, and "Three.js 0.171".
- **What was broken:** Damaged saved data could break the page: a saved progress value that is not a list of topics would crash it, and a damaged XP value would show "NaN".
  **What I changed:** Damaged progress is ignored and damaged XP counts as 0.

Not changed, for Lane to decide: see "needs Lane" in `docs/fleet/parts/new-mathematics-roadmap-v2-improved.report.md`.

## 2026-12-31 (Lane's request: more equations, shapes on the grid)

The page as it was before this change is kept as `before-2026-12-31.html` in this folder. Size before 909838 bytes, after 981799.

- **Added: Equation reference.** A new panel at the bottom of the Overview tab with 117 equations (12 to 15 in each of the 9 topics; the page had 22). Each has a name, the formula, what it is for, "See also" and "Also tied to" buttons that open the tied equations in this or another topic, and "On your grid now" with the shapes it measures.
- **Added: Shapes on grid tab.** A grid from -5 to 5 where up to 12 shapes can be placed, dragged and sized: point, line segment, rectangle, square, right triangle, circle, cube, sphere, cylinder, cone. For the chosen shape it lists every measurement with the numbers in the equation, where the shape lies on the board, how it lies to a second shape, and totals for the whole board. Every line has a button to the equation it comes from.
- **Added: shapes in the 3D picture.** The shapes on the board are drawn on the 3D grid too.
- **Saved data:** the board is saved on the device under `math-roadmap-v2-board`.
- **How:** six small hooks in the packed app code (fourth tab, two empty boxes, two hand-over lines), and one new readable script block at the end of the file. See the notes file.
- Nothing was removed and no old text was changed. The Key Formulas panel, the three old tabs, the sliders and the practice problems are as before.
- Math Pro was rebuilt to carry this.
