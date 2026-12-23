## Mathematics Roadmap v2 (meta ai build)

- **Path:** `meta-ai/mathematics-roadmap-v2-improved.html`
- **Status:** minor problems before the fix (several wrong or junk maths lines, impossible practice questions); minor problems after (only "needs Lane" items left).
- **Read:** 3853 lines. The app's own code is the end of line 3842 (from `var wQ=`, about 14,600 characters) and lines 3843 to 3848 (about 22,000 characters); all of it was read. Stepped over: line 7 (packed Tailwind CSS), lines 12 to 3842 up to the app code (packed React, React DOM, three.js 0.171 with its shader text, OrbitControls). Line 3850 is the exporter's small link helper (read).
- **Script check:** 2 of 2 script blocks parse clean. fleet_run: 0 errors at 390x800 and 1280x800, before and after.
- **Controls checked:** 9 topic buttons, 9 tick boxes, 5 level fold buttons, 4 path buttons (two copies: phone row and desktop row), search box, 3 tabs, prerequisite buttons, 6 sliders, Check / Hint / Solution on each problem, Play/Pause, Reset cam, Wire, shape picker: all have working code. Pressed in a temp copy: every topic, all three tabs on every topic, Check three times on one right answer, 25 slider moves.
- **Topics:** all 9 open; none is an empty placeholder; each has formulas, a 3D shape and 3 problems. Discrete & Logic has no live formula (its Interactive tab shows "a" and "Adjust sliders").
- **cdn.jsdelivr.net:** loads `katex@0.16.9/dist/katex.min.css` and `katex.min.js`. Real, pinned to an exact version, both answered 200. Offline: formulas fall back to plain code text; nothing else breaks.
- **Math checked:** every key formula, every problem's answer and solution step, and every read-out. Wrong ones found and fixed are 2, 3 and 5 below. Right as shown: A=πr², c²=a²+b², V=4/3πr³, Euler's formula, power rule, ∫₀¹x dx = 0.5, lim sin x / x = 1, dot product 0, diagonal determinant, inclusion-exclusion, sphere area 4πr², torus volume 2π²Rr².

### Problems

1. **Formulas stay as raw code on first load** (line 3842, sure): FIXED. Formulas re-draw when KaTeX arrives.
2. **Live Formula line shows junk** (line 3842, sure): FIXED. Letter swap no longer breaks code words; line is drawn as a formula.
3. **Two live lines state wrong maths** (line 3842, sure): FIXED. Arithmetic: 2.2 × 1.6 = 0.8 is wrong, right value 3.52. 2D Geometry: 0.8 = √(2.2²+1.6²) is wrong, right value 2.72. c is now worked out in these two.
4. **Impossible practice questions when a or b is under 0.5** (line 3842, sure): FIXED. Numbers are at least 1.
5. **Trig solution step wrong** (line 3842, sure): FIXED. Showed sqrt(1 − sin); right is sqrt(1 − sin²). Example: sin=0.2 gives sqrt(1−0.04)=0.98.
6. **Logic problem did not say to answer 1; solution text ran together** (line 3842, sure): FIXED.
7. **XP can be farmed by pressing Check again** (line 3848, sure): FIXED.
8. **3D picture leaks memory on every slider move** (line 3842, sure): FIXED. Old picture, controls and resize watcher are closed.
9. **Graph lines stop short of the topic box** (line 3848, sure): FIXED.
10. **c slider range differs between the two slider sets** (line 3848, sure): FIXED (both −2 to 2).
11. **Small text faults** (sure): FIXED. sin²θ+cos²θ=1; proper sin in the limit problem; footer three.js version 0.171.
12. **Damaged saved data could crash the page or show NaN** (line 3842, possible): FIXED with guards.
13. **Shape picker choice sticks across topics** (line 3848, sure, needs Lane): after picking a shape by hand, every topic shows that shape, and the 3D Notes text still talks about the topic's own shape. Choices: (a) leave; (b) go back to the topic's own shape when a topic is opened.
14. **On a phone, tapping a topic seems to do nothing** (sure, needs Lane): the topic opens, but it is below the long list, off screen. Choices: (a) leave; (b) scroll down to the topic when it is tapped.
15. **Some pictures do not match the topic** (sure, needs Lane): Algebra I shows a curved bowl while the text says "lines become planes"; Discrete & Logic shows a saddle surface, which is not discrete maths; the bowl read-out says z = a·x² + b·y² + c but the drawn bowl uses 0.15·a, 0.15·b and 0.2·c to fit the view. Content choice, left alone.
16. **Camera jumps back on every slider move** (line 3842, sure, needs Lane): the 3D picture is rebuilt each time, so any orbit or zoom is lost while sliding. Fixing it means keeping one picture alive, a bigger change.
17. **Phone top bar is tight** (possible): at 390 px the search box is about 65 px wide. It works but shows only a few letters.
18. **Graph labels use the first word only** (possible): "Euclidean" stands for both 2D and 3D geometry, "Algebra" for Algebra I. Left alone.
19. **Tips name the mouse only** (possible): "Use mouse wheel to zoom" and "3D mesh on the right" are not true on a phone (pinch; the picture is below). Text only, left alone.
20. **Sphere volume problem is strict** (possible): the answer is checked to within 0.06, so using π = 3.14 on r=4 (267.95 against 268.1) is marked wrong. The circle-area problem is fine with 3.14.
21. **Tab title is "React Artifact"** (line 6, needs Lane): left as told.
22. **Storage names are plain** (possible): `math-xp` and `math-roadmap-v2` are shared with every app on the same web address. The older `math-roadmap.html` saves nothing, so there is no clash today.

### Checker flags that turned out fine

- "script opens 3, closes 2": a "<script>" inside the packed React text.
- fetch( x3: inside three.js loaders, never called by the app.
- reactjs.org, w3.org: text inside the packed libraries.
- console counts: inside the libraries; the app has one console.error for a failed 3D start, with an on-screen message.
- fixed widths 520/640/768/1024: Tailwind screen-size rules, and the 520 px graph sits in its own scroll box.
- JSON.parse on line 3842: inside try/catch (now also checked for shape).
