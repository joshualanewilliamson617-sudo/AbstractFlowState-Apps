## Core 43

- **Path:** `core-43/` (entry `core-43/index.html`)
- **Status:** minor problems
- **Read:** every line of every code file, with the Read tool.
  - App code, 8,164 lines: `index.html` 43, `frame.html` 104, `preview/looks.html` 575, `sw.js` 30, `manifest.webmanifest` 16, 5 css files 580, 56 files in `js/` 6,816.
  - Tests, 1,259 lines in 12 files (read only; they need node, which is not on this laptop, so they were not run).
  - Notes, 706 lines: `PROGRESS.md`, `PLAN.md`, `SPEC.md`, `SERVICES.md`. Also `package.json` 18, `.env.example` 23 (names only, no secret values), `assets/emblem.svg` 1.
  - Stepped over: `vendor/anthropic-sdk.mjs` (26 lines, 447 KB, the minified Anthropic library; only its export line was checked: it exports `Anthropic`, the name `js/ai/ai.js` asks for), `package-lock.json` (919 lines, made by npm), the font files (.woff2), the icon pictures (.png), the LICENSE files, and the 90 data rows of `data/spartanburg-leads.csv` (header line read; the file is byte-for-byte the same as the research copy).
- **Script check:** all pass. `fleet_check.py` on `index.html`, `frame.html` and `preview/looks.html`: well formed, 0 tag problems, every linked local file exists; the inline scripts in `frame.html` and `looks.html` parse clean. `fleet_check.py --js` on all 56 files in `js/` plus `sw.js`: 57 of 57 parse clean.
  - Module check: 298 import lines in 69 script and test files. Every one names a file that exists with the same upper/lower case, and a name that file really exports.
  - Service worker: all 18 files in its cache list exist. Manifest: `start_url` and all 3 icons exist. Every font file named in `js/kits/fonts.js` exists.
- **Controls checked:** about 500 kinds of control across 15 screens and dialogs (a button that repeats on every row is counted once), plus 5 key shortcuts (Ctrl/Cmd+Z, Ctrl/Cmd+Shift+Z, Ctrl+Y, Enter and Escape in tap-to-edit) and the arrow / Home / End keys on the drag grip. All have real code behind them. 4 do the wrong thing (below). 9 sample buttons on the look options page do nothing on purpose.

### Problems

1. **Emergency banner doubles its "Call" words in Tap to edit** (`js/templates/blocks.js` line 100, with `frame.html` lines 58 to 60 and 66 to 70; sure): the whole banner is one editable spot, and it holds both the banner words and the " · Call (864)…" link. When Lane taps the banner in the preview and taps away, all of that text is saved as the banner words. The next draw shows "words · Call … · Call …". Each tap adds one more copy. **Fix:** in `blocks.js` line 100 put the edit mark on a `<span>` around only the words: `<div class="emer"><span data-edit=…>words</span> · <a …>Call …</a></div>`.
2. **Tapping automatic words in the preview freezes them** (`frame.html` lines 66 to 70, with `js/editor/inline.js` lines 16 to 20 and `js/projects/workspace.js` line 65; sure): Tap to edit is on by default. Tapping a headline or text that comes from the business info and tapping away, with no typing, saves that text as the section's own words. After that, changes in the Info tab (name, tagline, about) no longer show in that section, and an undo step is added for a change Lane did not make. **Fix:** in `frame.html`, remember the text when the spot gets focus and only send it on focus-out when the text is different (typing already sends real changes).
3. **Contact form "Answer type: Pick one" does not show the Choices box** (`js/editor/sections-tab.js` lines 145 to 149 and line 193; sure): the "Choices, one per line" box is only drawn when the settings box is drawn. Changing the Answer type does not redraw it, so the box stays hidden until Lane adds or moves a question or reopens Settings. **Fix:** in `onField` (line 145), when the path is `data.fields.N.type`, call `draw()`.
4. **Menu box snaps shut on non-food projects** (`js/intake/intake.js` line 78; sure): for a business that is not a food business the menu list sits inside a fold-out with no "open" mark. Every add, move or remove redraws the step, so the fold-out closes each time and the new item is hidden. **Fix:** write `<details${p.menu.length ? ' open' : ''}>` so it stays open once it has an item.

### Leftovers (no effect for the person using the app)

- `tests/e2e/run.mjs` line 77 clicks a "move down" button (`[data-act="down"]`) in the Sections tab. That button is gone; sections now move by the drag grip and arrow keys. This browser test step would fail if the tests were run. Not run here (no node).
- `js/core/csv.js` has a comment naming `tests/unit/csv.test.mjs`, which is not in the repo (the CSV tests are in `leads.test.mjs`).
- `js/editor/preview.js` line 69 adds the class `rendering` and nothing removes it; no css rule uses it, so nothing shows.
- `js/templates/blocks.js` line 110: both sides of the choice are the same. `js/render/site-css.js` imports `mix` and `isDark` and does not use them. `js/intake/images.js` line 56 `sampleColors` is not used anywhere. `js/editor/pages-tab.js` line 107 has a check that can never matter (the preview already falls back to the first page).
- `PROGRESS.md`, the rail footer text "Core 43 · Phase 2" (`js/ui/shell.js` line 29) and the cache name `core43-v2-phase2` (`sw.js` line 4) still say Phase 2, while the code holds Phase 3 parts.
- `package.json` does not list Playwright, which the browser tests ask for (the tests say it is pre-installed).
- No `console.log` spam; warnings print only on real failures. No commented-out blocks.

### Checked and fine

- Loads: no path points at this laptop; the page has a strict content policy and loads only its own files.
- Saving: `core43-theme` is written in `js/app.js` line 35 and `js/ui/shell.js` line 47 and read in `js/theme-boot.js` line 4 (and set by Core 83 before it opens the frame). `core43-lead-filters` is read inside try/catch with defaults. Every `JSON.parse` in the app has a try/catch or a fallback.
- Phone: viewport tag on all three pages; `touch-action:none` on the signature pad and the drag grip; no fixed width wider than a phone; bottom tab bar under 700px.
- AI call (`js/ai/ai.js` lines 31 to 38, `js/profile/settings.js` line 136): the model names `claude-opus-5-5`, `claude-sonnet-5-5`, `claude-haiku-5-5`, the effort setting and the fallback setting were checked against Anthropic's own documentation pages and match. A real call was not made (needs a key).
- "Setup guide and costs" links: all 10 anchors match headings in `SERVICES.md`.
- Placeholder pages: none. The Services & costs tab says "Connects in Phase N" for 9 services; those are later phases in `PLAN.md`, not broken buttons.
- The word "brain" is not in any visible text.
- Tour: the app has none.

### Checker flags that turned out fine

- `preview/looks.html` lines 354, 411, 467 ("Simulate saving", no id or inline handler): wired by class `.busybtn` at line 562.
- `preview/looks.html` lines 335 to 337, 392 to 394, 448 to 450 (Publish, Preview, Cancel): style samples on the Phase 0 look page, meant to do nothing; the page is not linked from the app.
- `index.html` "2 outside scripts": both are the app's own files (`js/theme-boot.js`, `js/app.js`), and both exist.
- `preview/looks.html` web links: Google Fonts only; the page still works without them.

## After the fix (2026-12-23)

- **Status:** clean (all 4 problems fixed; none needed Lane).
- **Fixed:**
  1. Emergency banner no longer doubles its "Call" words: the edit mark is on a span around only the words (`js/templates/blocks.js` line 100).
  2. Tapping words in the preview without typing no longer saves them (`frame.html` lines 45, 60, 64, 69 to 71). Proven with a temp test copy in Edge's no-window mode: original sent 2 saves for 2 plain taps, fixed sends 0; typing still sends 1.
  3. Contact form "Answer type" change now redraws the settings, so the Choices box shows at once (`js/editor/sections-tab.js` lines 149 to 150).
  4. Menu fold-out stays open once it holds a section (`js/intake/intake.js` line 78).
- **Checks:** `fleet_check.py --js` on the 3 changed script files: all parse clean. `fleet_check.py core-43/frame.html`: 1 of 1 script blocks parse clean, 0 tag problems. `fleet_run.py core-43/frame.html` at 390 and 1280 wide: 0 errors, the same as the original copy.
- **Left:** the leftovers listed above (no effect for the person using the app) are untouched. Fixes 3 and 4 were checked by reading only: the app's own pages are script modules and its tests need node, which is not on this laptop. There is no built bundle to rebuild (the app has no build step).
- **Original kept in:** `docs/fleet/history/core-43/original/` (the 4 changed files); log in `docs/fleet/history/core-43/CHANGELOG.md`.
