# Change log: Math-Roadmap-Field-Notes.html (Math Pro)

## 2026-12-31: first build

- Lane asked to merge Mathematics Roadmap and Field Notes "how best fits".
- Built one page that holds both apps whole. Nothing was taken out of either app.
- Added: two tabs, a "Both side by side" tab on very wide screens, and a line under the tabs that links each topic to its match in the other app.
- Both stand-alone apps are still on the home page.

## 2026-12-31: rebuilt after the Field Notes changes

- Field Notes now saves "marked learned", the last topic, the level and right answers. This page was rebuilt to pick that up (see docs/fleet/history/math-roadmap/CHANGELOG.md).

## 2026-12-31, later: open checks run, nothing changed

- Ran the checks left open: reopen on the last topic, "Both side by side" at 1500 wide, and all 18 lessons stepped through at a true 390 wide. All passed with 0 script errors. Details are in Math-Roadmap-Field-Notes-notes.md.
- The page itself was not changed.

## 2026-12-31: link line corrected in two places

- **What was wrong:** in "Both side by side", the link line only followed Field Notes. Picking a topic in Mathematics Roadmap did not change it.
  **What I changed:** the line now has two halves, one under each app, and each half follows its own app.
- **What was wrong:** on a phone, a topic with several lessons made the link line very tall (Trigonometry: about 183 px).
  **What I changed:** on a phone, two or more lessons now sit in one drop menu. The line is 98 px tall on every topic.
- Nothing was removed. Wider screens still show the lesson buttons.

## 2026-12-31: rebuilt after the tutor fix

- Field Notes' tutor was made ready for an API key (one fault fixed, see docs/fleet/history/math-roadmap/CHANGELOG.md). This page was rebuilt to pick that up. Nothing else changed.

## 2026-12-31: named Math Pro

- Lane asked to name the app Math Pro, not "Math Roadmap + Field Notes".
- Changed the tab title and the heading at the top of the page, the home page button and the app list.
- The file name stays `Math-Roadmap-Field-Notes.html`, so old links keep working. Nothing else changed. Nothing was removed.

## 2026-12-31: rebuilt after the Mathematics Roadmap update

- Mathematics Roadmap v2 got 117 equations with links between them and a "Shapes on grid" tab (see docs/fleet/history/meta-ai-mathematics-roadmap-v2-improved/CHANGELOG.md). This page was rebuilt to pick that up. Nothing else changed. The build script, the shell and the two bridges are untouched.
- Tested inside Math Pro at 1440 and 390 px wide: the equation list and the grid tab work in the Mathematics Roadmap frame, a jump to another topic moves the link line, Field Notes still opens, 0 script errors.
