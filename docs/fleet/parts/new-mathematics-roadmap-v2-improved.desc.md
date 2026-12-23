## Mathematics Roadmap v2 (meta ai build)

- **Path:** `meta-ai/mathematics-roadmap-v2-improved.html`
- **What it is:** A study roadmap of 9 math topics in 5 levels, each with key formulas, a live 3D picture driven by three sliders, and three practice problems that give XP.
- **What it does:**
  - Topics: Basic Arithmetic (L1), Pre-Algebra (L2), Algebra I and Euclidean Geometry 2D (L3), Euclidean Geometry 3D, Trigonometry and Discrete & Logic (L4), Calculus and Linear Algebra (L5).
  - Top bar: search box (topic names and skills), path buttons (All Paths, Game Dev, AI/ML, Physics), XP, streak, and a ring showing percent of topics done.
  - Learning Path list: level headings fold open and shut; each topic has a tick box (done) and a "! prereq" tag while an earlier topic is not ticked; tapping a topic opens it.
  - Overview tab: key formulas, prerequisite buttons (jump to that topic), skills, a small prerequisite graph, and a 3D note.
  - Interactive tab: the live formula with the slider values put in, and sliders a, b, c.
  - Practice tab: 3 problems built from a and b, each with an answer box, Check (+10 XP, streak), Hint and Solution.
  - 3D panel: Play/Pause spin, Reset cam, Wire, a shape picker (bars, numberline, paraboloid, torus, sphere, surface, vector, vectorfield, hyperbolic), a read-out line, hours/level/paths tiles and a second set of a, b, c sliders.
- **On a phone:** One column: topic list first, then the topic, then the 3D panel. Path buttons sit in a row under the top bar. The 3D picture orbits with one finger and zooms with two.
- **On a desktop:** Three columns: list, topic, 3D panel. Drag to orbit, wheel to zoom.
- **What it saves:** localStorage `math-roadmap-v2` (which topics are ticked) and `math-xp` (XP number). The streak is not saved.
- **Needs from the internet:** KaTeX 0.16.9 from cdn.jsdelivr.net (`katex.min.css` and `katex.min.js`; real address, version pinned, both answered 200 on 2026-12-23) and Google Fonts (Inter, JetBrains Mono). With no connection everything still works; formulas show as plain code text such as `\frac{a}{b}` and the device's own fonts are used. React, three.js (0.171) and OrbitControls are packed inside the file. No price, payment, login or outside AI/API call.
- **Notes file:** none.
- **Tour:** no.
- **How it differs from the older `math-roadmap.html` ("Field Notes"):** Field Notes is a 100 KB hand-written page with no outside libraries and nothing saved; it is a reading-style roadmap "you can turn the dials on". This build is a React app with a 3D picture for every topic, practice problems with XP and streak, tick-off progress that is saved, and it loads KaTeX from the internet. It covers only 9 topics.
