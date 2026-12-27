# Electricity and electrodynamics guide: change log

## 2026-12-27 11:17 EST: rounded, moving background, real-world examples

Branch `electricity-guide-rounded-active`, later renamed `triangle`. Asked by Lane. Pushed to GitHub as branch `triangle` on 2026-12-27 11:24 EST. Not merged into main.

Start: `original/index.html`, a copy of Lane's Claude artifact as it was on 2026-12-27 (411 lines).

1. Rounded everything. New tokens `--radius` and `--radius-sm`. Sections, callouts, equation rows, figures, cards, tables, nav pills, number badges, color key dots, the header rule and focus outlines are all rounded. Every SVG rect has rx and ry. Every SVG line, path and polyline has round ends and joins.
2. Moving background. A full-page canvas of slow rock strata with faint field lines. Colors come from the page tokens and follow the theme. Pauses when the tab is hidden. One still frame with reduced motion. Nav pills got a hover and press state.
3. Real-world examples. Five figures became two panels with "The idea" and "In real life" chips and a "How they match" list: balloon on a wall, toaster / camera flash / motor coil, radio tower and car, power plant and house, TV coax cable. The four Maxwell cards each got a small drawing: charged balloon, snapped magnet, wireless charger, crane magnet. Section 6 has no drawing, as asked.
4. The `claude:search` description was updated (534 characters).

Not changed: every equation (160 checked), all existing text, section order, ids #sec1 to #sec7, nav links, color key, KaTeX setup, all 30 color token values, all old diagram shapes and labels.

Small layout changes that came with the work:
- Paired figures are wider than the text column on wide screens, so both panels have room.
- Under 700 px the section and figure padding is a little smaller.
- Side padding on nav pills went from 11px to 13px.

Checked in the browser at 1366 wide and 390 wide, light and dark: no sideways scroll, KaTeX has no errors, no console errors from the page.

## 2026-12-27, later: three phone fixes (Lane: "yes all fixes")

Found by loading the page in a true 390 px wide frame. Edge's no-window mode will not go narrower than about 500 px, so the earlier "390 wide" check was really about 500.

1. **The page no longer scrolls sideways on a phone.** KaTeX keeps a hidden copy of each equation for screen readers. That copy escaped the scrolling boxes and made the whole page 539 px wide on a 390 px screen. Lane's original artifact did the same (549 px). One style line fixes it: `.katex{position:relative}`. Long equations still scroll inside their own box, as before.
2. **The old "idea" drawings can be read on a phone.** Under 700 px wide each one keeps a width of 600 px and scrolls sideways inside its own box. The "The idea" chip stays in view. Labels went from about 7 px tall to about 17 px. The drawings themselves were not changed.
3. **The moving background draws 30 times a second, not 60.** It moves slowly, so it looks the same and uses about half the power.

Not changed: every equation, all wording, section order and ids, nav links, the color key, the KaTeX setup, all color tokens, every drawing's shapes and labels.

Tested in a 390 px frame: page width 375 (no sideways scroll), 174 pieces of math with 0 errors, background running. At 1366 wide: 0 script errors. Not tried on a real phone.
