# Electricity and electrodynamics guide: notes

- The page: `electricity-guide/index.html`. One HTML file. Outside loads: Google Fonts (Bitter, Source Sans 3) and KaTeX 0.16.11 only.
- It started as Lane's Claude artifact "Electricity and electrodynamics guide". The artifact itself was not changed.
- Untouched original: `docs/fleet/history/electricity-guide/original/index.html`.
- Change log: `docs/fleet/history/electricity-guide/CHANGELOG.md`.
- Branch: `triangle` (first called `electricity-guide-rounded-active`). Pushed to GitHub as its own branch on 2026-12-27 11:24 EST. Merged into main on 2026-12-27 after Lane said yes.
- On the home page under "Science & math" as "Electricity Guide". Live link: https://joshualanewilliamson617-sudo.github.io/AbstractFlowState-Apps/electricity-guide/

## Rules for this page (from Lane)

- Do not change any equation, existing wording, section order, section ids (#sec1 to #sec7), nav links, color key or the KaTeX setup.
- Keep every color token as is, light and dark. Slate = voltage / E. Sandstone = current / B or H. Red rock = force and energy flow S. Granite = metal.
- Everything new is styled through the tokens so both themes work.
- Section 6 has no diagram on purpose.

## How it is built

- Corners: `--radius` (18px) and `--radius-sm` (12px).
- Background: one fixed `<canvas id="strata">` behind `.wrap`. Its script reads the color tokens with getComputedStyle, never hex values. It pauses when the tab is hidden and draws one still frame when reduced motion is on.
- `window.__strata` is a small test hook: `running()` and `time()`.
- Paired figures: `figure.duo` > `.pair` > two `.panel` boxes ("The idea", "In real life"), then `.match` ("How they match"), then the old caption.
- The four Maxwell cards each hold a `.mini` drawing.

## Known limits

- Under 700 px wide the old diagrams ("The idea") are 600 px wide and scroll sideways inside their own box (2026-12-27). Their drawings are 680 units wide and were not allowed to change.
- Between 700 and about 1000 px wide the two panels sit side by side and the old diagram is small there.
- `.katex{position:relative}` must stay. Without it the page scrolls sideways on a phone.
- To test a phone width, load the page in a 390 px iframe. Edge's no-window mode will not go narrower than about 500 px.
