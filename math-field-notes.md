# Math Field: notes

- **File:** `math-field.html` (about 1.6 MB, one file)
- **Original:** `docs/fleet/history/math-field/original/` (untouched), change log beside it.
- **Built:** in Claude chat. Brought into the repo 2026-12-14 from Lane's artifact download.
- **Live link:** https://joshualanewilliamson617-sudo.github.io/AbstractFlowState-Apps/math-field.html

## What it is

A visual math course from arithmetic to calculus, plus the history of math. Every lesson has a hands-on lab, a "wow" reveal, a plain lesson, endless practice with three hints, and a quiz. A deep space look, with XP, ranks, streaks and badges.
It has no price, payment step, login or outside AI call.

## Sections

- **Paths (home):** a sunflower-spiral star map of the 40 lessons, a "Today's wow" lab, and seven paths:
  Numbers (7 lessons), Algebra 1 (5), Algebra 2 (8), Geometry (6), Trigonometry (6), Calculus (4), History and symbols (4).
- **A lesson** has four tabs:
  - **Lab:** something to drag or press, then a button that shows the wow.
  - **Learn:** the lesson itself (text, key terms, equations, steps, worked examples, tables, diagrams, real-world notes, sources).
  - **Practice:** three levels (Warm-up, Build, Challenge). Each problem has 3 hints, a worked solution and a Next button. 3 right at a level earns that level's star. Some lessons also list "From your Field Notes app" problems (18 in all), each with a twin that uses new numbers.
  - **Quiz:** multiple choice, +3 XP for each right answer.
- **Map:** a bubble map of 57 branches of mathematics in 11 groups. Tap a bubble to read about the branch and mark it discovered.
- **Practice:** mixed practice from the lessons you have lit, with more of the ones that gave you trouble.
- **Progress:** rank, XP, streak, stars and 10 badges.

## What it loads from the internet

- Two Google fonts (Spectral and Inter). With no connection it falls back to the device's own fonts.
- Nothing else. Everything works offline. The source links in the lessons open other sites only when tapped.

## What it saves

- localStorage key `mathfield_v1`: XP, the days you practised, each lesson's stars, wow and best quiz score, branches discovered, how each kind of problem has gone, badges, and the last lesson open.
- Since 2026-12-31, damaged saved progress is repaired when the page starts (see the change log).

## Phone and desktop

- One layout that narrows to a single column. Labs use pointer events, so touch and mouse both work. On-screen math keys sit under the answer box.
- Keys: Enter checks an answer; Enter or Space opens a map bubble; Escape closes a map card.
- It respects the device's "reduce motion" setting.

## Full check (2026-12-31, headless Edge)

- **Practice problems:** all 148 kinds of problem, at all 3 levels, 60 of each: 26,640 problems made with no failure. Every one has a task line, 3 hints, worked steps and an answer. Typing the answer the app shows is accepted every time.
- **Wrong answers:** 11,100 problems tried with a wrong answer of the right kind (a number a little off, one wrong value in a list, a flipped inequality, an expression plus 1). All were refused.
- **Field Notes problems:** all 18 are sound, and each twin exists.
- **Quizzes:** 40 quizzes, 169 questions. Every right answer is in range, no two options are the same, every question has an explanation.
- **Map data:** 57 branches, 11 groups, every branch is in a group.
- **Screens, at 1300x900 and in a true 390x800 phone frame:** all 40 lessons, each of the 4 tabs opened; every lab's buttons and sliders pressed; the wow shown; 3 hints, the worked solution and Next at each of the 3 levels; every quiz finished; home, mixed practice, progress and the map opened; all 57 map bubbles opened. 0 script errors. No sideways scroll anywhere.
- **Damaged saved progress:** 10 kinds of damage tried. Before the fix 4 of them gave a blank page; after it all 10 open normally.
- **Source links:** 212 addresses tried. 191 opened. 16 answered "not allowed" to a robot (Britannica and a few others), which is normal and does not mean the page is gone. 3 were truly dead and were fixed. 1 could not be reached (see "Left for Lane" in the change log).
- The math word "undefined" shows in six places (division by zero, a vertical line's slope). That is correct use, not a fault.

## Later on 2026-12-31: facts check, quiz XP, tour, Math Pro

- **Facts check:** all 40 lessons and the 57-branch map were read in full by seven checkers, who recomputed every worked example, quiz answer and about 940 sample problems. No wrong answer or quiz key. 25 small slips fixed. List: `docs/fleet/history/math-field/FACTS-CHECK.md`.
- **Quiz XP:** each quiz question pays XP once. Tested: 3 of 4 right gave 9 XP; the retry gave 3 XP for the one missed before; a third try gave 0.
- **Tour:** 8 cards. Tested at 1300x900 and in a true 390x800 frame: the ring sits on each target, the card is fully on screen and never covers the target, Back, Skip, Escape, arrow keys and replay all work, it does not show on a second visit, and 0 script errors.
- **After all changes, every earlier check was run again:** 26,640 problems, 11,100 wrong answers, all screens at both sizes, 10 damaged saves. All pass.
- **New saved items** (same key): `tour` (tour seen) and, in each lesson, `qr` (quiz questions already paid).
- **Also inside Math Pro** as its third tab. Progress is shared with this stand-alone page.

## Not checked

- A real phone with real fingers.
- The facts check was done by AI checkers, mostly from memory with a few web look-ups. It is not a review by a math teacher or historian.
- Dragging inside the labs by hand. The test pressed their buttons and sliders; it did not drag points.

## Things to know

- The lessons, map and sources are one block of data near the top of the file (`mfdata`). The practice problem makers and the labs are in the scripts after it.
- This is a different app from Field Notes (`math-roadmap.html`) and from Math Pro. Math Field's "From your Field Notes app" problems are copies of worked examples; the two apps do not share saved progress.
