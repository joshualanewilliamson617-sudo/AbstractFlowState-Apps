# Fleet report: every app tested

- **Written:** 2026-12-23 07:26 EST
- **How:** each app's whole code was read, and docs/fleet/tools/fleet_check.py parsed every script in Edge's no-window mode (node is not on this laptop). Nothing was installed. See docs/fleet/tools/APP-CHECK-BRIEF.md for the checks.
- **Apps tested:** 47 of 96
- **Clean:** 1. **Minor problems:** 38. **Broken:** 8.

Not tested yet: Dirt Derby 5, Lasers and Mirrors 2, Longbow Sortie, Oil Wheel, Radar Green, Shell Lock, Spectre Gunship, Starlens Circle Seek, Stone Yard Dock Master, Tumble House, Water Line, Biology and DNA, Chamber, Cymatics Plate, DNA and RNA, Element Lab, Field Notes, Infinity Explorer, Interference Lab, Lattice Field, Math Field, Number Field, Number Field — Volume, Slipstream, Teleport as Reprojection, White Hole, Bit Tape, Lattice Cipher Field, Lattice Cipher Field Lite, Lattice Cipher Field + Bit Tape, Register, Flower Field, Sound Levels 1 & 2, Choice, SOS Beacon, Tech Support 101, World Frontline, Defect Bloom, Dusk sky swivel, Lasers and Mirrors, The Living Insect Cabinet, MHD Pump Lab, Number Field — gravity, AirDraw (Python), Wand Cursor, Earth Scope map data scripts, Windows desktop setup script, Infinite Open World Basis (new build), Infinite Topdown World (new build).

## Summary

| App | Path | Status when tested | Problems | Status after fixes |
|---|---|---|---|---|
| Core 83 | `Core-83.html` | minor problems | 8 | yes (4 fixes; 4 items wait for Lane) |
| Core 43 | `core-43/` | minor problems | 4 | yes (4 fixes; nothing left for Lane) |
| Core 83 Vitals | `Core-83-Vitals.html` | minor problems | 4 | yes (3 fixes; Refilled number waits for Lane) |
| Prism Byte | `Apex-Prism.html` | minor problems | 4 | yes (Tap It, two-finger ring, Bit Echo; clocks wait for Lane) |
| Prism Byte (the copy Core 83 opens) | `apex-prism/index.html` | minor problems | 4 | yes (same file as Apex-Prism.html) |
| Apex Prism (solo copy) | `Apex-Prism-solo.html` | minor problems | 1 | yes (two-finger ring) |
| Burn-Out | `burn-out-pwa/` | minor problems | 1 | yes (no longer wipes other apps' offline copies) |
| Oil Wheel | `oil-wheel-pwa/` | minor problems | 1 | yes (no longer wipes other apps' offline copies) |
| Star Atlas | `star-atlas-pwa/` | minor problems | 11 | yes (10 fixes; duplicate sky rows wait for Lane) |
| Idea Verdict | `Idea-Verdict.html` | minor problems | 3 | nothing to fix without Lane (all 3 items need his choice) |
| Gift Box Unblocker | `Gift-Box-Unblocker.html` | minor problems | 5 | yes (3 fixes; 2 items wait for Lane) |
| Vextrix Nexus | `Vextrix-Nexus.html` | minor problems | 14 | yes (13 fixes; API key in backup waits for Lane) |
| Canvas Drop | `canvas-drop.html` | minor problems | 5 | yes (3 fixes; 2 items wait for Lane) |
| Lapse 369 | `lapse-369.html` | broken | 7 | yes (was broken on the GitHub page; 7 fixes; nothing left for Lane) |
| Paint Lapse | `paint-lapse.html` | minor problems | 7 | yes (7 fixes; nothing left for Lane) |
| Photo Bench | `Photo-bench.html` | broken | 10 | yes (was broken on the GitHub page; 10 fixes; thumbnail reorder by finger waits for Lane) |
| Analyzer | `Analyzer.html` | minor problems | 12 | yes (12 fixes; nothing left for Lane) |
| CP3 | `CP3.html` | minor problems | 7 | yes (4 fixes: Save/Export on the GitHub page; 3 items wait for Lane) |
| Deal Time | `deal-time.html` | minor problems | 6 | yes (5 fixes; 2 items wait for Lane) |
| Exact Ledger | `Exact-Ledger.html` | minor problems | 7 | yes (6 fixes; stopping a long calculation waits for Lane) |
| File Organizer | `Local-File-Organizer.html` | minor problems | 5 | yes (3 fixes; #selftest hook and code-project warning wait for Lane) |
| Print Prep | `Print-Prep.html` | minor problems | 6 | yes (6 fixes; nothing left for Lane) |
| 3D Anatomy | `3D-Anatomy/` | minor problems | 18 | yes (12 fixes; 4 items wait for Lane; not seen on a screen) |
| Earth Scope | `Earth-Scope/` | minor problems | 4 | yes (fact counts, pinned SDK; 2 items wait for Lane; not run in a browser) |
| Soul System | `Soul-System/` | minor problems | 8 | yes (7 fixes; Ask on the GitHub page waits for Lane; not run in a browser) |
| The Root Field · Ant Colony | `root-field-colony/root-field-colony-latest.html` | minor problems | 16 | yes (12 fixes; 3 items wait for Lane; black video in light mode not proven) |
| Burn-Out | `Burn-Out.html` | clean | 0 | not needed (clean) |
| Byte Pyramid | `Byte-Pyramid.html` | minor problems | 0 | yes (4 fixes; nothing left for Lane) |
| Dead Block AR | `Dead-Block-AR.html` | minor problems | 10 | yes (5 fixes; 2 items wait for Lane, 3 more left) |
| Draft Line Racer | `Draft-Line-Racer.html` | minor problems | 4 | yes (4 fixes; nothing left for Lane) |
| Fighter Jet Cockpit | `fighter-jet-cockpit.html` | minor problems | 10 | yes (8 fixes; 2 items wait for Lane) |
| Geometry Battle | `Geometry-Battle.html` | minor problems | 10 | yes (7 fixes; 3 items wait for Lane) |
| 18 wheeler drop highway (new build) | `C:\Users\joshu\Documents\meta ai\18_x5f_wheeler_x5f_drop_x5f_highway.html` | minor problems | 7 | yes (4 fixes) |
| 72x72 multiples grid visualizer (new build) | `C:\Users\joshu\Documents\meta ai\72x72_multiples_grid_visualizer.html` | broken | 6 | yes (cells drawn on top of each other; 3 fixes) |
| infinite number grid (new build) | `C:\Users\joshu\Documents\meta ai\infinite_number_grid.html` | broken | 8 | yes (endless scroll never ran; 4 fixes) |
| level platformer prototype (new build) | `C:\Users\joshu\Documents\meta ai\level_platformer_prototype.html` | minor problems | 5 | yes (2 fixes) |
| mathematics roadmap v2 improved (new build) | `C:\Users\joshu\Documents\meta ai\mathematics_x5f_roadmap_x5f_v2_x5f_improved.html` | minor problems | 22 | yes (12 fixes, wrong maths lines included) |
| mhd pump lab (new build) | `C:\Users\joshu\Documents\meta ai\mhd_x5f_pump_x5f_lab.html` | minor problems | 7 | yes (4 fixes) |
| multiplicative cubic node lattice (new build) | `C:\Users\joshu\Documents\meta ai\multiplicative_cubic_node_lattice.html` | broken | 8 | yes (PLACE, CONNECT, DELETE did nothing; 5 fixes) |
| neon blaster overdrive (new build) | `C:\Users\joshu\Documents\meta ai\neon_x5f_blaster_x5f_overdrive.html` | broken | 13 | yes (game buttons did nothing; 10 fixes) |
| orbital node matrix (new build) | `C:\Users\joshu\Documents\meta ai\orbital-node-matrix.html` | broken | 14 | yes (nodes vanished past 240; orb hidden on a phone; 9 fixes) |
| playable 3d rubik cube (new build) | `C:\Users\joshu\Documents\meta ai\playable_x5f_3d_x5f_rubik_x5f_cube.html` | minor problems | 14 | yes (11 fixes) |
| precise diff calculator (new build) | `C:\Users\joshu\Documents\meta ai\precise-diff-calculator.html` | minor problems | 5 | yes (division rounding) |
| prime matrix 3d explorer (new build) | `C:\Users\joshu\Documents\meta ai\prime_matrix_3d_explorer.html` | broken | 13 | yes (click to focus and touch zoom did not work; 8 fixes) |
| ring stack numerical rotator (new build) | `C:\Users\joshu\Documents\meta ai\ring_stack_numerical_rotator.html` | minor problems | 6 | yes (2 fixes) |
| voxel stack complete (new build) | `C:\Users\joshu\Documents\meta ai\voxel-stack-complete.html` | minor problems | 11 | yes (9 fixes: phone layout, Binary Clock crash) |
| voxel stack lab (new build) | `C:\Users\joshu\Documents\meta ai\voxel-stack-lab.html` | minor problems | 9 | yes (6 fixes) |

## Every app

## Core 83

- **Path:** `Core-83.html`
- **Status:** minor problems
- **Read:** all 11,871 lines, 1 to 11871, with the Read tool, in order.
  Two lines were stepped over because each is one long picture written as text (base64 PNG), not code to read:
  - line 7901 (24,396 characters): `const GLYPH_SRC = "data:image/png;base64,..."`, the hourglass drawing.
  - line 9824 (17,352 characters): `const GAL_ICON = "data:image/png;base64,...", RES_ICON = "data:image/png;base64,..."`, the Gallery and Research icons for the phone bar.
  Both were checked with a small python helper: each starts with `const`, holds only the named picture strings, and ends with `";`.
- **Script check:** 1 of 1 script blocks parse clean (PASS). 1 style block. 0 tag problems. No duplicate ids.
  A second helper checked every `$("#id")` and every called function name against the file: 4 ids are not in the page (`meetBtn`, `aToday`, `brs-business`, `app`), see below; no call to a missing function was found.
- **Controls checked:** 704 control tags (292 in the page: 147 buttons, 72 inputs, 32 selects, 26 text boxes, 15 fold-outs; 412 built in script strings: 328 buttons, 50 inputs, 18 selects, 16 text boxes), plus canvases (swarm map, hive map, draw page, merch preview, crop frame) and the key shortcuts (Enter, Ctrl+Enter, Escape, Left/Right arrows, arrow-key nudge, Space on map nodes, Alt+V for the mic).
  Every one has a real handler. About 670 work. The ones that do not:
  - 1 button blocked inside Claude (problem 1).
  - 1 link that lands on the wrong page (problem 4).
  - About 32 control tags that sit on pages or panels that can no longer be opened (problems 3, 4, 5, 6, and the unused must-do code under Leftovers).

### Problems

1. **Idea file "Remove from file" does nothing inside Claude** (line 3539, sure): this one delete uses the browser's own `confirm(...)` box. The app's own note at lines 2319-2320 says the Claude frame blocks that box, so it answers "no" at once and the idea is never removed. Every other delete in the app uses the in-page box. **Fix:** change `!confirm(...)` to `!(await askYes(...))` with the same words. Nothing else changes.

2. **Core 83's chat is always told you are on the "You" tab** (line 5134, sure): `whereNow()` looks for the first tab that is not hidden, and starts with "you". There is no `#tab-you` in the page (Profile lives in the chat menu now), and the test `!$("#tab-you")?.hidden` counts a missing page as "showing". So every chat answer is built as if you were on "You (his foundation)", whatever layer you are really on. **Fix:** test that the page exists and is not hidden: `.find(t=>{ const el = $("#tab-"+t); return el && !el.hidden; })`.

3. **"Plan my day" can never show** (lines 8530 and 5736, sure, needs Lane): `renderToday()` draws the "What are we doing today?" questions, the Plan my day button, the day plan with its tick boxes, Start and Replan. It draws them into `#aToday`, and no element with that id exists anywhere in the file (it is missing in every version in git too). So the panel never appears, no day plan is ever made, and the Road Map day page always says "No day plan was made for this day." Saying "plan my day" to Core 83 answers "Let's plan it. Answer the questions on the Action tab", but there are no questions there. **Fix (Lane picks one):** (a) put an empty `<section class="panel" id="aToday" style="margin-top:16px" aria-label="Today"></section>` back into the Today page (for example just above `#aFlow`, line 1669) so the finished code works again; or (b) leave the panel out and change the spoken reply at 5736 so it no longer points at questions that are not there.

4. **The saved research findings page cannot be opened** (lines 9820, 3648, 3674, sure, needs Lane): "Save to notes" on a finding stores it in two places and says "Saved to Notes › Research and Gallery › Research." The Gallery › Research page (`#tab-refs`, lines 1787-1792, code 10509-10547: search, folders, File in, Open note, Delete) is not in any layer, and `TAB_ALIAS` sends "refs" to Sessions. So that page can never be opened. The "Already covered: Saved finding" link (3674) also lands on Sessions and highlights nothing. The findings are not lost: each one is also kept as a note in Notes. **Fix (Lane picks one):** (a) add `["refs","Research"]` to the Gallery layer's tabs at 9815 and take `refs:"sessions"` out of `TAB_ALIAS`, which brings the finished page back; or (b) keep it retired, change the toast to "Saved to Notes › Research." and make the 3674 link open the note instead.

5. **The Theous page cannot be opened** (lines 9820 and 1895-1900, possible, needs Lane): the "Theous: the whole plan for Core 83" page (filters, add your idea, status, remove, Hear the plan; code 6654-6712) is not in any layer, and `TAB_ALIAS` sends "theous" to Learned. Core 83's chat still reads Theous in the background, but you cannot see it or add to it. **Fix (Lane picks one):** (a) add `["theous","Theous"]` to the Memory layer's tabs at 9816 and take `theous:"learned"` out of `TAB_ALIAS`; or (b) leave it retired as it is.

6. **The build list cannot be seen** (lines 11795, 9820, 5581, 6065, possible, needs Lane): Core 83's chat tool answers "Saved to the build list", and the chat write-up button says "Added to the build list in the Roadmap tab." That list (`#ideasPanel`, with Remove and Copy), the builder path checklist and the Core 83 build roadmap text all sit on the old Path page (`#tab-path`, lines 1981-1986), which line 11795 hides for good and `TAB_ALIAS` sends to Road Map. So ideas go into a list nobody can open. **Fix (Lane picks one):** (a) show `#ideasPanel` again somewhere that can be opened (for example move it into the Road Map page at startup, the same way line 11793 moves the Command parts into Today); or (b) keep it retired and change the two messages.

7. **Done-notice Play button can get stuck on "Stop"** (line 5825, possible): the Play button on the "research is done" notice checks `speechSynthesis.speaking` directly. In a window with no speech engine (the app handles that everywhere else through `synth`, line 4775) this throws every 0.8 seconds and the button never goes back to "Play". **Fix:** use the guarded name: `if(!synth || (!synth.speaking && !synth.pending)){ ... }`.

8. **Small images saved without Claude's file storage cannot be reused** (line 10103, possible): `galBlob()` loads an image with `fetch(galSrc(g))`. When Claude file storage is missing, pictures under 150 KB are saved as `data:` text (line 10153). The app's own note at line 6113 says the page blocks `fetch()` of `data:` addresses. For those pictures Resize/Crop, Ask Core 83, Use in research, Download, Mark up and Merch print would say "Couldn't open that image". **Fix:** in `galBlob`, if the source starts with `data:`, return `dataURLToBlob(src)` (already in the file at 6112) and only fetch otherwise.

### Checker flags that turned out fine

- id `brs-business` not found (8072): fine. The element is made at 8063-8064 with the id `"brs-"+tab`.
- id `app` not found (11673): fine. It is looked up inside the Core 43 frame's own page, to see whether Core 43's files are there.
- id `meetBtn` (4335, found by my own check): only used by the old, dead copy of `holdMeeting`. See Leftovers.
- Storage key `core43-theme` written and never read (11667): fine. Core 43 reads it inside its own frame, so the two apps share light or dark.
- Storage `KEY` (11750 read, 11757 write): it is `"c83bubble"`, the place of Core 83's floating bubble. Read back, and the JSON.parse is in try/catch.
- `c83theme` (11788 read, 11789 write), `c83fold` (7527, 7537), `c83hide` (7608, 7610): all read back, all in try/catch.
- `"swarm:"+k` (2374 read, 2388 write): the Store's fallback when not inside Claude. Read back, JSON.parse in try/catch.
- JSON.parse on 2341, 2342, 2374, 3729, 7527, 7608, 9352, 9423, 10171, 11750: all inside try/catch. 9256 parses text the app made itself one step before.
- 2 `fetch(` calls: one is the word in a comment (6113), the other is 10103 (the app's own stored image, see problem 8). No outside web address is fetched directly.
- Function declared twice, `holdMeeting` (4333 and 4622): the second one is the live one. Leftover, not a fault.
- "todo" flags: the word is the action status `"todo"` and the function `toDoc`. No unfinished notes.
- "Fixed widths 480px or more" (`min-width:760px`, `min-width:1100px`): these are screen-size rules, not fixed widths.
- `RES_ICON` looked undefined at 9830: it is defined on line 9824, in the same statement as `GAL_ICON`.
- `lockDecision` passes a partner name to `addEntries` (9261): fine, `addEntries` (4292) accepts an id or a name.
- "Where do I begin?" calls `showTab("you")` (7650): fine, that opens Profile in the chat panel (9845, 4111).
- 3 Google Fonts links (7-9): if they do not load, the page falls back to system fonts. Nothing breaks.
- iframe `apex-prism/index.html` (1448): the file is in the repo. The "Open Core 83" button works whether or not the frame loads.
- 14 `console.warn` and 1 `console.error`: all are error logging inside catch blocks. No `console.log`, `debugger` or `alert`.

### Leftovers (not faults, nothing breaks)

- 2607-2616 `chordsTo()` returns on its first line; the rest never runs.
- 2440 `app` constant, 2407 `BRIGHT_DEF`, 2104 `APP_SECTION`: the built-in engines were retired (note at 2441). They are only used by old-data fallbacks (11834-11847). 2170 gives `"custom"` both ways. 3853 and 3863 still mention the retired "apps" engine. 7268-7277 built-in-engine branch never runs.
- 4333-4367 first `holdMeeting` (uses the missing `#meetBtn`) is replaced by the one at 4622.
- 4839 `renderTeam()` returns early; 4840-4856 never run.
- 6861-6868 one-time data fix that hides the day 2026-10-21.
- 7044 `startAutoTimer` returns at once (check-ins are manual now); 7045 never runs.
- 7872 `const reduce = true`, so the moving particle code 7880-7898 never runs.
- 8597 `DAY_TOOL_NOTE` is never used. 8949 `S.lineup = S.lineup` does nothing.
- 10621 handles note actions "up" and "down" but no such buttons are drawn (pinned notes are moved by hold and slide).
- 10770-10791 `mustHTML()` and `wireBriefMust()` (a "Must do today" list inside the daily brief, with ticks, add box and carry-over buttons) are never called. Must-dos live on the Road Map day page.
- 1463-1469 `#tab-command` is never shown; its working parts are moved into Today at 11793. Its heading text (1464, which says stale numbers "turn orange") is never seen.
- 9772-9805 the "Core 83 build roadmap" text is only drawn on the hidden Path page. It has stale words (Bright Side section, "checks in every few hours"), but nobody can see them.
- 5685 the chat box hint text changes after a spoken question. 9501 the vidIQ button words differ for a moment after a refresh. Both are cosmetic.

### Visible text that says "brain" (Lane's rule is "the mind")

- 1572 "bots the brain keeps sending back"; 1582 "The brain designs twelve bots for it"; 1598 label "Swarm map: the brain linked to its bots".
- 2504 status "The brain is designing twelve bots…"; 2628 "Brain's order:".
- Run log lines 2995, 3031, 3034, 3042, 3083 ("**Brain** is …").
- Live view 7687 "Brain is planning the mission", 7688 "Brain is reviewing round N", 7754 card source "Brain · conclusion".
- 9795 build roadmap item "Brain: …" (on the hidden Path page, not seen).
- Not on screen (sent to the AI only): 2506, 2822, 2851-2854, 2910, 2924, 2978, 3907, 5780. Code names and comments only: 64-69, 81, 518, 547, 953-961, 977, 1176-1181, 7753, 7981, and the function names `renderBrain`, `setBrain`.

### Other notes

- The name "Joshua" is written into prompts at 2187, 3604, 3713, 4608-4609, 5775, 10170, 10176 (sent to Claude or Canva, not shown), and the Test voice line at 5859 says "Hi Joshua." out loud.
- The default vidIQ handle is "@abstract_flow_state" (9483).
- Outside Claude the AI buttons are switched off and say to open Core 83 inside Claude. Nothing crashes.
- If this file is fixed, it must be re-attached to its Claude artifact in Claude chat.

## After the fix (2026-12-23)

- **Status:** minor problems (was: minor problems). The four sure faults that did not need Lane are fixed; the four that are left all need Lane's choice.
- **Fixed:**
  - Problem 1 (line 3539): idea file "Remove from file" now uses the in-page `askYes` box, so it works inside Claude.
  - Problem 2 (line 5134): `whereNow()` no longer counts the missing "You" page as showing; the chat is told the real layer.
  - Problem 7 (line 5825): the done-notice Play button uses the guarded `synth`, so it cannot get stuck on "Stop".
  - Problem 8 (lines 10103-10104): `galBlob()` decodes `data:` pictures with `dataURLToBlob` and does not fetch them.
- **Left, and why:**
  - Problem 3 (Plan my day), problem 4 (Research findings page), problem 5 (Theous page), problem 6 (build list): each needs Lane to pick option (a) or (b).
  - Visible "brain" wording and the name "Joshua" in prompts: Lane's wording to choose. Not touched.
  - Leftover unused code: all left in place (nothing breaks; no need to risk it in this app).
- **Checks after the fix:** fleet_check: 1 of 1 script blocks parse clean, 0 tag problems, no duplicate ids, the same 2 known id flags. fleet_run at 390 and at 1280x800: 0 errors, 251 buttons, 201 inputs, 6 canvases; the same as the untouched original.
- **Not tested by clicking:** the four fixes were checked by reading the code, a clean parse and a clean page load. They were not clicked through, and the inside-Claude behaviour cannot be run on this laptop.
- The file must be re-attached to its Claude artifact in Claude chat after Lane's OK.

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

## Core 83 Vitals

- **Path:** `Core-83-Vitals.html`
- **Status:** minor problems
- **Read:** all 497 lines, with the Read tool. Nothing stepped over.
- **Script check:** 1 of 1 script blocks parse clean. Tags: 0 problems.
- **Controls checked:** 12 (the slider, the note box, Check in, Mark all seen, and 8 Run buttons built in script). All 12 have real code behind them. 1 does the wrong thing in one case (the slider, problem 1). No key shortcuts.

### Problems

1. **The slider jumps back before Check in is pressed** (line 286, with lines 326 to 333 and line 462; sure): the page redraws every 30 seconds, and also when a program finishes. The redraw puts the slider and the big number back to the last saved level unless the slider itself holds the focus. So: move the slider to a new level, tap into the note box and type, and if a redraw lands while typing, the slider goes back to the old level. "Check in" then saves the old level, not the one Lane picked (line 329 reads the slider). On an iPhone a slider does not keep the focus after a touch, so there it can jump back just by waiting. The body drawing keeps showing the picked level, so the two do not match. **Fix:** in `renderAll` use the picked level while one is waiting: at line 283 keep `yl` as it is for the figure readout, and for lines 284 to 286 use `previewYou ?? yl` (number, boxes, binary string, slider). `previewYou` is already cleared by Check in at line 332.
2. **"Full again in 1h 60m"** (line 249; sure): the minutes are rounded up after the hours are taken off, so with just under a whole hour left to go it prints 60 minutes ("1h 60m", or "60m" where it should say "1h 0m"). **Fix:** work out the whole minutes first: `const tot = Math.ceil(ms/6e4), h = Math.floor(tot/60), m = tot % 60;`.
3. **"Refilled" can show more than was refilled** (lines 293 to 294; possible): the number is only the time since the last check turned into units (up to 999). The core stops filling at 83, so after two days away with a full core it shows 166 when nothing was refilled. **Fix:** needs a choice: either cap what is shown at what the core could really take, or leave it as "units of time passed". Marked possible because the code may mean it as time passed. Needs Lane only if he wants it changed.
4. **A cloud update in the 2.6 seconds a program is running can lose the cost** (lines 317 to 324 with lines 476 and 480; possible, only inside a Claude artifact): Run takes the cost off `state.energy` at once but saves after 2.6 seconds. If the cloud copy arrives in between, `state` is replaced by the cloud copy and the cost is gone, but the run is still logged. Cannot happen on the apps page (no cloud there). **Fix:** take the cost off inside the 2.6-second finish step (settle the energy, subtract, push the run, save) and keep the "Running" look as it is; or subtract again from the fresh state there.

### Notes (not problems)

- Inside a Claude artifact, the first cloud copy replaces the copy on the device (lines 474 to 477). Runs made on a device before it first reached the cloud copy are dropped if a cloud copy already exists. This is how the code is written to work (the cloud is the master).
- The empty-log text says "have Claude log a run here while you work on Core 83". That only works inside a Claude artifact, where Claude can write to the database. On the apps page only the Run buttons add runs.
- The Run buttons only count energy. They do not open the named programs. That is how the page is built, not a broken link.
- `Core-83.html` does not link to this page, and the home page does not list it.

### Checker flags that turned out fine

- "viewport tag: MISSING": false alarm. Line 1 has `<meta name=viewport content="width=device-width,initial-scale=1,viewport-fit=cover">` (the name has no quotes, so the checker missed it).
- "key names tested in code: unavailable": there are no key handlers in the file.
- `<title>`, `<meta>` and `<link>` (lines 2 to 6) come after `<body>` opens on line 1. Browsers still use them: the tab title, fonts and styles work.
- JSON.parse on lines 211, 218, 476, 480: line 211 is inside try/catch and checks `v === 1`; the others copy objects that already exist.
- `previewYou` is used on line 326 one line before it is declared (line 327): fine, the handler only runs later, after the whole script has run.
- Saving: `core83-vitals-v1` is written on line 212 and read on line 211 with the same key, both in try/catch.
- Leftovers: no console output, no commented-out code, no duplicate functions. No placeholder text. The word "brain" is not in the file.

## After the fix (2026-12-23)

- **Status now:** minor problems (one item left, and it waits for Lane).
- **Fixed:**
  - Problem 1, the slider jumping back before Check in: fixed (lines 286 to 289). Proven with a temp-copy test.
  - Problem 2, "1h 60m": fixed (line 252). Proven with a temp-copy test ("2h 0m").
  - Problem 4, a cloud update during a run losing the cost: proven real by a temp-copy test with a made-up cloud copy, then fixed (lines 227 to 234, 319 and 323). The cost now comes off the saved energy when the run finishes; the screen still drops the number the moment Run is pressed.
- **Left:** problem 3, the "Refilled" number (now lines 296 to 297). Needs Lane: cap it at what the core could take, or leave it as time passed. Not changed.
- **Checks:** fleet_check: 1 of 1 script blocks parse clean, 0 tag problems. fleet_run at 390 and at 1280x800: 0 errors, same as the untouched original (0 and 0).
- **Original kept:** `docs/fleet/history/core-83-vitals/original/Core-83-Vitals.html`. Changes logged in `docs/fleet/history/core-83-vitals/CHANGELOG.md`.

## Prism Byte

- **Path:** `Apex-Prism.html`
- **Status:** minor problems
- **Read:** all 1,936 lines, with the Read tool. Nothing stepped over. (Line 1169 is the 256-entry EBCDIC table; it was read, and also checked by a small script: 256 entries, space at 40, A–I at C1–C9, J–R at D1–D9, S–Z at E2–E9, 0–9 at F0–F9, and all 70 characters the games can ask for are in it exactly once.)
- **Script check:** 3 of 3 script blocks parse clean. Tags: 0 problems. No outside files.
- **Controls checked:** 36 buttons (20 in Apex Prism, 16 in Byte Pyramid) and the 2 pyramids (each takes a tap, a ring drag and a turn-the-view drag). All have real code behind them. 1 does the wrong thing in one case (the Tap It call after a slide, problem 1). No links, sliders, text boxes or key shortcuts.

### Problems

1. **Tap It: after a right SLIDE IT, the next TAP IT square is not picked from the squares you can see** (line 1296, with lines 1762 to 1769 and line 1630; sure): the list of squares on screen is empty while a ring is sliding, and the next call is picked the moment the slide ends, before the pyramid is drawn again. So the pick falls back to square 0 (the START square) of a random ring every time. If the pyramid has been turned (SPIN IT asks for that), the glowing square is round the back and the clock drains while Lane hunts for it. **Fix:** at line 1768 draw once before the move is counted: `S.anim = null; S.busy = false; if (W && H) draw(now); commitRotate(k, n);`.
2. **Two fingers on a pyramid at once can leave a ring stuck out of place** (Apex: lines 884 to 897 and 929 to 941; Byte: lines 1719 to 1723 and 1757 to 1772; sure, needs two fingers down at the same time): a second finger starts a new drag over the first one, and the half-slid ring is never put back. In Apex Prism the ring stays drawn part-way round and stones stop answering taps until the ring is grabbed again or New game is pressed. In Byte Pyramid squares stop answering taps until a ring is dragged again, and New game does not clear it; in Bit Echo and Bit Storm rings cannot be dragged, so there the only way out is to switch mode and drag a ring. (In Apex, pressing New game with one finger while another is sliding a ring also throws an error on line 927, with no lasting harm.) **Fix:** remember which finger started the drag and ignore the others: in both `pointerdown` handlers start with `if (drag) return;` and store `id: e.pointerId` in `drag`; in both `pointermove` handlers and both `end` functions return when `drag && e.pointerId !== drag.id`.
3. **Bit Echo plays its sequence while the Byte Pyramid section is closed** (lines 1341 to 1349, with line 1898; sure, rare): the sequence runs on timers that do not look at whether the section is open. Pressing "◀ Apex Prism" while it is showing means the lights and tones are missed, and on coming back it says "Your turn" for a sequence that was never seen. **Fix:** in the closed branch of `frame` (line 1898) note when Echo is in its "show" phase; on the first frame after coming back, add 1 to `G.id` and call `playSeq(G.id)` so the same sequence plays again from the start.
4. **Clocks count the time spent in the other section** (lines 1136 to 1150, 1417 and 1906; possible, needs Lane): Apex Prism's game loop keeps running while Byte Pyramid is open, so Beat the clock can run out and Memory Flash can hide its pattern while Lane is not looking at it. Byte Pyramid's Challenge clock and Bit Storm clock jump forward by the time away when Lane comes back, so a Challenge time (and the saved best) comes out longer. The change log says a closed section "rests the way a background browser tab does", and a background tab also loses this time, so this may be meant. **Fix, if Lane wants the clocks to stop:** shift `S.t0` (both games), `S.showUntil` (Memory Flash) and `G.t0` / `G.nextSpawn` (Bit Storm) by the time the section was closed. The other choice is to leave it. Not changed without Lane's word.

### Notes (not problems)

- Apex Prism's "Sound on / off" button is only on the Calm card. Flip also plays the tap tone, and there is no sound button on the Flip card. That is how the solo game was built too.
- Leftovers, no effect for the player: unused CSS (`.pz-check`, `#pzPct`, the three-column `.pz-ctl` and `.pz-call` rules, `--pz-body`, `--pz-red`, `--pz-mono`); unused function inputs (`flipTap` x and y, `fadeTo` x); a needless `RINGS[G.q.k] &&` on line 1385; the CSS comment on line 96 says "Byte-Pyramid.bp-html" (a slip from the rename; it is only a comment). No console output, no commented-out code.
- The word "brain" is not in the file.
- No placeholder text. Every mode and card has real content.

### Checker flags that turned out fine

- "viewport tag: MISSING": false alarm. Line 1 has the viewport tag (written without quotes, so the checker missed it).
- 22 buttons "whose id never appears in any script": all are wired by their `data-` attributes (`data-mode`, `data-key`, `data-diff`, `data-call`, `data-bp-mode`, `data-bp-key`, `data-bp-read`) on lines 1098 to 1101 and 1882 to 1884.
- `bytePyr_` + mode "written but never read": false alarm. Line 1289 writes `bytePyr_tapit`, `_echo`, `_rush`, `_storm` and line 1258 reads the same four names.
- "Leftovers" on lines 1219, 1373, 1454, 1806: the checker matched the letters "todo" inside the function name `toDoz` (to base 12). Not a to-do.
- 19 function names declared twice: each game's script is inside its own closed function, so the names do not clash.
- "Fixed widths of 480px or more": all six are `min-width` screen-size rules, not fixed widths.
- `<title>` and `<meta>` on lines 2 and 3 come after `<body>` opens on line 1; browsers still use them.
- `drag` (line 883) and `hits` (line 1575) are used in functions written above them; those functions only run later, so nothing is used too early.
- Saving: all six keys are read and written inside try/catch, and read as numbers with 0 as the fallback. No JSON.parse anywhere.
- Home page: `index.html` line 63 links "Prism Byte" to `Apex-Prism.html`, which exists.

## After the fix (2026-12-23)

- **Status now:** minor problems (only items that wait for Lane are left).
- **Fixed:**
  - Problem 1, Tap It square 0 after a slide: fixed (lines 1775 to 1777). Proven with a temp-copy test.
  - Problem 2, two fingers leaving a ring stuck: fixed in both halves (Apex: lines 885, 894, 897, 900, 933; Byte: lines 1723, 1726, 1729, 1764). Proven with a temp-copy test that sends made-up pointer events. One small difference from the fix written above: the second finger is turned away with `if (drag && !e.isPrimary) return;`, not `if (drag) return;`, so a drag whose lift was never seen cannot lock the pyramid for good.
  - Problem 3, Bit Echo playing while its section is closed: fixed (lines 1904 to 1907). Proven with a temp-copy test.
- **Left:**
  - Problem 4, clocks counting the other section's time: needs Lane. Not changed.
  - The script error when New game is pressed while another finger slides a ring (now line 929): real, no lasting harm, no fix was written for it, left.
  - The unused CSS and unused function inputs in the notes: left.
- **Checks:** fleet_check: 3 of 3 script blocks parse clean, 0 tag problems. fleet_run at 390 and at 1280x800: 0 errors, same as the untouched original (0 and 0).
- **Both copies:** `apex-prism/index.html` was made identical to the fixed `Apex-Prism.html` again (`cmp`: no difference, 114,938 bytes).
- **Original kept:** `docs/fleet/history/apex-prism/original/` holds the untouched file under both paths. Changes logged in `docs/fleet/history/apex-prism/CHANGELOG.md`. The locked backups in `apex-prism/originals/` were not touched.

## Prism Byte (the copy Core 83 opens)

- **Path:** `apex-prism/index.html`
- **Status:** minor problems (the same file as `Apex-Prism.html`, so the same status)
- **Read:** not read a second time. `cmp Apex-Prism.html apex-prism/index.html` reports no difference: the two files are the same, byte for byte (114,089 bytes, 1,936 lines). All 1,936 lines were read in `Apex-Prism.html`. Also read for this copy: `Core-83.html` lines 1436 to 1448 and 11719 to 11737 (how Core 83 opens it), and a search of this file for `parent`, `top`, `postMessage`, `location`, `opener`, `frameElement` and key handlers (none found in code; the only hits are CSS words).
- **Script check:** same file as `Apex-Prism.html`: 3 of 3 script blocks parse clean, 0 tag problems, no outside files.
- **Controls checked:** the same 36 buttons and 2 pyramids. All have real code behind them; 1 does the wrong thing in one case (problem 1). No key shortcuts.

### Problems

The same four as `Apex-Prism.html`, at the same line numbers. Each fix must go into both files so they stay identical.

1. **Tap It: after a right SLIDE IT, the next TAP IT square is not picked from the squares you can see** (line 1296, with lines 1762 to 1769 and line 1630; sure): the next call is picked before the pyramid is drawn again, so it always falls back to square 0 (the START square) of a random ring, which can be round the back. **Fix:** at line 1768: `S.anim = null; S.busy = false; if (W && H) draw(now); commitRotate(k, n);`.
2. **Two fingers on a pyramid at once can leave a ring stuck out of place** (Apex: lines 884 to 897 and 929 to 941; Byte: lines 1719 to 1723 and 1757 to 1772; sure, needs two fingers down at the same time): a second finger starts a new drag over the first, and the half-slid ring is never put back. Taps on stones or squares stop working until a ring is dragged again (Apex: or New game). **Fix:** in both `pointerdown` handlers start with `if (drag) return;` and store `id: e.pointerId` in `drag`; in both `pointermove` handlers and both `end` functions return when `drag && e.pointerId !== drag.id`.
3. **Bit Echo plays its sequence while the Byte Pyramid section is closed** (lines 1341 to 1349, with line 1898; sure, rare): leaving the section during the "watch" part means the sequence is missed and "Your turn" is waiting on return. **Fix:** in the closed branch of `frame` (line 1898) note when Echo is in its "show" phase; on the first frame after coming back, add 1 to `G.id` and call `playSeq(G.id)`.
4. **Clocks count the time spent in the other section** (lines 1136 to 1150, 1417 and 1906; possible, needs Lane): Beat the clock can run out and Memory Flash can hide its pattern while Byte Pyramid is open; Byte Pyramid's Challenge and Bit Storm clocks jump forward by the time away. May be meant (the change log says a closed section rests like a background tab). **Fix, if Lane wants the clocks to stop:** shift `S.t0`, `S.showUntil`, `G.t0` and `G.nextSpawn` by the time the section was closed. Not changed without Lane's word.

### Inside Core 83's frame (checked by reading)

- Core 83 only loads the file and focuses the frame. Nothing in the game talks to the parent page, so nothing breaks or changes in the frame.
- Unclear from the code: after "Open Core 83 →" the frame is hidden (`display:none`), not stopped. Whether the game's loop keeps running in a hidden frame is up to the browser, so it cannot be told by reading. If a Byte Pyramid arcade game (Tap It, Bit Storm) is running at that moment and the browser keeps the loop going, its tones could play for a few more seconds until that game ends by itself. This is in `Core-83.html` (lines 11723 to 11728), not in this file. Possible only; not seen.
- Core 83's bar and the frame's title say "APEX PRISM" while the game now calls itself Prism Byte. That text is in `Core-83.html` line 1447 and 1448. The change log already notes it. Lane's call whether to rename it.
- If a fix here changes this file, `Apex-Prism.html` must get the same change, and Core 83's Claude artifact does not hold this file (it is loaded from the folder beside `Core-83.html`).

### Checker flags that turned out fine

- The same as `Apex-Prism.html`: viewport "MISSING" (it is on line 1, unquoted); 22 buttons wired by `data-` attributes; `bytePyr_` + mode read on line 1258 and written on line 1289; "todo" matched inside the name `toDoz`; 19 function names twice in two closed scripts; six `min-width` rules; `<title>` after `<body>`.
- The word "brain" is not in the file.

## After the fix (2026-12-23)

- **Status now:** minor problems (the same file as `Apex-Prism.html`, so the same status).
- Problems 1, 2 and 3 are fixed. The fixes were made and tested in `Apex-Prism.html`, then that file was copied over this one. `cmp Apex-Prism.html apex-prism/index.html`: no difference (114,938 bytes).
- **Left:** problem 4 (the clocks), needs Lane. Nothing in `Core-83.html` was touched.
- **Checks on this copy:** fleet_check: 3 of 3 script blocks parse clean, 0 tag problems. fleet_run at 390 and at 1280x800: 0 errors, same as the original.
- Details and the kept original: `docs/fleet/parts/apex-prism.report.md` and `docs/fleet/history/apex-prism/`.

## Apex Prism (solo copy)

- **Path:** `Apex-Prism-solo.html`
- **Status:** minor problems
- **Read:** 976 lines. A line-by-line compare (a small script, plus `diff`) shows 975 of them are word for word the same as lines already read with the Read tool in `Apex-Prism.html`: solo lines 1 and 3 to 94 are its lines 1 and 3 to 94; solo 95 to 128 are its 180 to 213; solo 129 to 199 are its 215 to 285; solo 200 to 972 (the whole script) are its 387 to 1159; solo 973 to 976 are its 1933 to 1936. The one line that differs is line 2, the title ("Apex Prism" here, "Prism Byte" there). Those 975 lines were not read a second time in this file; line 2 and the join points (lines 93 to 132 and 966 to 976) were read here to confirm. Nothing stepped over. `cmp` also shows this file is the same, byte for byte, as `apex-prism/originals/Apex-Prism-original-2026-12-17.html`.
- **Script check:** 1 of 1 script blocks parse clean. Tags: 0 problems. No outside files.
- **Controls checked:** 19 buttons (5 modes, 2 patterns, 3 difficulties, New game, Reset view, Auto-spin, ◀ Slide, Slide ▶, Restart this puzzle, Sound, Call black, Call white) and the pyramid (tap, ring drag, turn-the-view drag). All have real code behind them and all work. No links, sliders, text boxes or key shortcuts.

### Problems

1. **Two fingers on the pyramid at once can leave a ring stuck out of place** (lines 697 to 710 and 742 to 754; sure, needs two fingers down at the same time): a second finger starts a new drag over the first one, and the half-slid ring is never put back. The ring stays drawn part-way round and stones stop answering taps until the ring is grabbed again, a Slide button is pressed, or New game is pressed. (Pressing New game with one finger while another is sliding a ring also throws an error on line 740, with no lasting harm.) **Fix:** in the `pointerdown` handler start with `if (drag) return;` and store `id: e.pointerId` in `drag`; in the `pointermove` handler and in `end` return when `drag && e.pointerId !== drag.id`. This is problem 2 of `Apex-Prism.html` (there at lines 884 to 897 and 929 to 941).

The other three problems of `Apex-Prism.html` are in the Byte Pyramid part or in the switch between the two sections, which this file does not have.

### Notes (not problems)

- This copy is meant to stay "exactly as it was before the merge" (change log). A fix here would make it differ from the locked original, which is fine (the original in `apex-prism/originals/` stays untouched), but Lane may want the solo copy and `Apex-Prism.html` fixed together.
- The "Sound on / off" button is only on the Calm card. Flip also plays the tap tone, and there is no sound button on the Flip card.
- It has no home page button (on purpose, per the change log). It is reached only by its file name.
- Leftovers, no effect for the player: unused CSS (`.pz-check`, `#pzPct`, the three-column `.pz-ctl` and `.pz-call` rules, `--pz-body`, `--pz-red`, `--pz-mono`); unused function inputs (`flipTap` x and y, `fadeTo` x). No console output, no commented-out code.
- The word "brain" is not in the file. No placeholder text.

### Checker flags that turned out fine

- "viewport tag: MISSING": false alarm. Line 1 has the viewport tag (written without quotes).
- 12 buttons "whose id never appears in any script": all are wired by `data-mode`, `data-key`, `data-diff` and `data-call` on lines 911 to 914.
- "Fixed widths of 480px or more": both are `min-width` screen-size rules.
- `<title>` and `<meta>` on lines 2 and 3 come after `<body>` opens on line 1; browsers still use them.
- `drag` (line 696) is used in `draw` above it; `draw` only runs later.
- Saving: `apexMemBest` is read on line 239 and written on line 373, both in try/catch, read as a number with 0 as the fallback.

## After the fix (2026-12-23)

- **Status now:** clean.
- **Fixed:** problem 1, two fingers leaving a ring stuck (lines 698, 707, 710, 713, 746). The same change as in `Apex-Prism.html`. Proven with a temp-copy test that sends made-up pointer events (original: ring stuck, 0 stones answering; fixed: ring settled, 28 answering).
- **Was it right to edit this file:** yes. `apex-prism/CHANGELOG.md` says this solo copy is the editable one and the files in `apex-prism/originals/` are the locked backups. The locked backup was not touched; this file now differs from it by these 5 lines.
- **Left:** the script error when New game is pressed while another finger slides a ring (now line 742): real, no lasting harm, no fix was written for it, left.
- **Checks:** fleet_check: 1 of 1 script blocks parse clean, 0 tag problems. fleet_run at 390 and at 1280x800: 0 errors, same as the untouched original (0 and 0).
- **Original kept:** `docs/fleet/history/apex-prism-solo/original/Apex-Prism-solo.html`. Changes logged in `docs/fleet/history/apex-prism-solo/CHANGELOG.md`.

## Burn-Out (installable)

- **Path:** `burn-out-pwa/` (entry `burn-out-pwa/index.html`)
- **Status:** minor problems
- **Read:** every line of every text file, with the Read tool: `index.html` 1,364 lines, `sw.js` 78, `manifest.webmanifest` 18, `serve.ps1` 27, `README.md` 33. Total 1,520 lines.
  - Stepped over: the 8 pictures (`apple-touch-icon.png`, `favicon-32.png`, `icon-192.png`, `icon-512.png`, `icon-maskable-512.png`, `screenshot-narrow.png`, `screenshot-wide.png`, and the drawing `icon-source.svg`). Pictures are not read. Only the PNG header bytes were read with python, to get each real size.
  - `serve.ps1` was read only, not run.
- **Script check:** pass. `fleet_check.py burn-out-pwa/index.html`: 1 of 1 script blocks parse clean, 0 tag problems, every linked local file exists. `fleet_check.py --js burn-out-pwa/sw.js`: ok.
- **Controls checked:** 48 on-screen controls (35 buttons in the page, 1 name box, 12 key boxes built by the Controls screen), plus the keys (6 re-mappable actions with 2 keys each, Space to hop, Enter / Space to start, retry and resume, Esc to resume or close a screen or cancel a key change, Delete / Backspace to clear a key box, Enter / Esc to leave the name box), plus touch (swipe in 4 directions on the road, press and hold on the 4 phone buttons). All have real code behind them and none points at a missing function. 4 of the 35 buttons are the desktop D-pad, which is wired but never shown, on purpose (CSS comment at line 81). No tilt or other device sensor is used.

### Installable-app checks

- `manifest.webmanifest` is valid JSON (python `json.load`).
- `start_url` is `./index.html` and `scope` is `./`. Both exist and both are relative, so they work under `/AbstractFlowState-Apps/burn-out-pwa/` on the live site.
- All 3 icons named in the manifest exist with the exact same upper/lower case, and the sizes named match the real pictures: `icon-192.png` 192x192, `icon-512.png` 512x512, `icon-maskable-512.png` 512x512.
- The manifest lists no screenshots. The folder holds `screenshot-narrow.png` (540x960) and `screenshot-wide.png` (1280x720), but nothing names them (see Leftovers).
- `index.html` links the manifest (line 11), the two tab icons (lines 12, 13: 32x32 and 192x192, real sizes match) and the Apple icon (line 14: real size 180x180). All exist.
- `index.html` registers the service worker at `sw.js` (line 1345), a relative path that exists. It is skipped when the file is opened by double-click.
- Every file in the service worker's cache list (`sw.js` lines 13 to 17) exists: `./`, `./index.html`, `./manifest.webmanifest`, `./icon-192.png`, `./icon-512.png`, `./icon-maskable-512.png`, `./apple-touch-icon.png`, `./favicon-32.png`.
- The fetch handler gives an offline answer: the page is tried from the network first and falls back to the saved copy (lines 45 to 59); other files come from the saved copy first (lines 62 to 77). Google fonts are saved the first time they load.
- No path in any file starts with "/" and nothing points at a folder on this laptop.

### Problems

1. **The service worker deletes the other apps' offline copies** (`sw.js` line 31, sure): when this service worker starts for the first time (or after `sw.js` changes), it deletes every saved cache whose name is not `burn-out-v1`. On the live site all the apps share one web address (`joshualanewilliamson617-sudo.github.io`), and saved caches are shared by address, not by folder. So opening Burn-Out wipes the offline copies kept by Oil Wheel (`oil-wheel-v1`), Star Atlas (`star-atlas-v7`) and Core 43 (`core43-…`). Those apps then fail to open with no internet until each is opened online again. Oil Wheel and Star Atlas have the same line and do the same thing to Burn-Out. Traced by reading; not run on the live site. **Fix:** in line 31 only delete this app's own old caches: `keys.filter(k => k.startsWith('burn-out-') && k !== CACHE)`. Nothing else changes. (Core 43's `sw.js` line 14 already does it this way.) The root twin `Burn-Out.html` has no service worker, so this fix is for the installable folder only.

### Leftovers (no effect for the person using the app)

- `index.html` lines 1309 to 1323: `placeFwd`, with `fwd`, `lrPad`, `fx`, `fy`, is never called. It is from an older layout where the forward button followed the car. Same lines are in the root twin.
- `index.html` lines 221 to 227, with CSS lines 76 to 82, 104 and 181, and the key light-up code on lines 822 and 823: the desktop D-pad is kept in the page but line 82 hides it for good. The comment says this is on purpose. Same in the root twin.
- `index.html` line 217: the hint text typed in the page ("TAP = FORWARD · SWIPE TO TURN") is old; the script replaces it at start (lines 653 to 665), so the old words are not seen in normal use. Same in the root twin.
- `index.html` lines 1334 to 1337: the test hook `window.__BO`. The comment says it is for the self-test. The `god` switch can only be set through it. Same in the root twin.
- `index.html` line 920: one `console.warn`, printed at most once, only if two cars ever overlap (a self-check). No `console.log`.
- `screenshot-narrow.png` and `screenshot-wide.png` are in the folder but no file names them (not the manifest, not `sw.js`, not the README, not the page). Unclear from the code whether they were meant to be listed in the manifest.
- `README.md` does not list the two screenshot files in its table.
- No commented-out code blocks, no duplicate functions, no "TODO" or "coming soon".

### Checked and fine

- Loads: one script block and two style blocks, all closed. The only outside file is the Google Fonts stylesheet (lines 15, 16); the game runs without it.
- Script errors: every function called exists. Variables declared lower in the file (`lastHud` line 1283, `last` line 1324, `FONT_DISPLAY` line 1081) are only used by code that runs after the whole script has loaded. All 58 ids the code asks for exist.
- Saving: `burnout-profile`, `burnout-scores` and `burnout-keys` are each written and read back through `load` / `save` (lines 367, 368), which have try/catch and a fallback. `crosstown-best` is read at line 374 and written at line 878, both inside try/catch. The `JSON.parse` at line 710 only copies the built-in default keys.
- Phone: viewport tag present; touch and pointer events on the road and the phone buttons; no fixed width over 92px; the cards shrink under 420px and 380px.
- The word "brain" is not in any visible text.
- Tour: the app has none.

### What differs from the root twin `Burn-Out.html`

`diff` shows 6 small blocks, all install parts. The game code is the same line for line.

- Lines 3 to 14: the install comment, 6 meta tags (theme colour, description, app-capable, Apple title), the manifest link and 3 icon links. (The twin closes `</head>` on line 1; this copy closes it on line 17.)
- Lines 98 to 101: the CSS for the INSTALL AS APP button.
- Line 264: the INSTALL AS APP button itself.
- Lines 1338 to 1360: the service worker sign-up and the install button code.
- So any fix to game code goes in both files. The fix above is in `sw.js` only.

### Checker flags that turned out fine

- Line 231 `<button id="backBtn">` "id never appears in any script": it is wired by its class `.pad-btn` and `data-dir="down"` at lines 805 to 818.
- "serviceWorker: 2": the check and the register call on lines 1344 and 1345; `sw.js` exists.
- `JSON.parse` on lines 367 and 710: line 367 is inside try/catch with a fallback; line 710 parses text the app just made from its own defaults.
- Web links: Google Fonts only.

## After the fix (2026-12-23)

- **Status now:** clean.
- **Fixed:** problem 1. `sw.js` line 31 now deletes only this app's own old caches (`k.startsWith('burn-out-') && k !== CACHE`), so it no longer wipes the other apps' offline copies. Checked by reading first: the old line was `keys.filter(k => k !== CACHE)`, as the report says.
- **Cache name not bumped:** still `burn-out-v1`. The file's note only asks for a bump when icons change. A changed `sw.js` installs as a new service worker by itself (it calls `skipWaiting` and `clients.claim`).
- **Checks:** `fleet_check.py --js burn-out-pwa/sw.js`: ok. `fleet_run.py burn-out-pwa/index.html` at 390 and at 1280: 1 error both times, the tool's temp copy not finding `icon-192.png` (the page was not changed, so it is the same as before the fix). A service worker does not run from a file opened this way, so the fix itself was checked by reading, not by a run on the live site.
- **Note:** an installed copy that already wiped the other apps' caches gets them back the next time each of those apps is opened online.
- Left as they are: every item under Leftovers. None is a fault for the person using the app, and none is clearly unused code that is safe to remove (the hidden D-pad and the `__BO` test hook are there on purpose; `placeFwd` is also in the root twin and was left so the two files stay the same).
- **Original kept:** `docs/fleet/history/burn-out-pwa/original/sw.js`. Change log: `docs/fleet/history/burn-out-pwa/CHANGELOG.md`.

## Oil Wheel (installable)

- **Path:** `oil-wheel-pwa/` (entry `oil-wheel-pwa/index.html`)
- **Status:** minor problems
- **Read:** every line of every text file, with the Read tool: `index.html` 674 lines, `sw.js` 67, `manifest.webmanifest` 18, `serve.ps1` 28, `README.md` 20. Total 807 lines.
  - Stepped over: the 5 pictures (`apple-touch-icon.png`, `favicon-32.png`, `icon-192.png`, `icon-512.png`, `icon-maskable-512.png`). Pictures are not read. Only the PNG header bytes were read with python, to get each real size.
  - `serve.ps1` was read only, not run.
- **Script check:** pass. `fleet_check.py oil-wheel-pwa/index.html`: 1 of 1 script blocks parse clean, 0 tag problems, every linked local file exists. `fleet_check.py --js oil-wheel-pwa/sw.js`: ok.
- **Controls checked:** 10 on-screen controls (9 buttons and the TILT status chip, which is tapped), 5 keys (Space, F, Up arrow, Down arrow to flip; R to reset) and 2 device sensors (motion and orientation, used for tilt). All 17 have real code behind them and none points at a missing function. There are no sliders, inputs, tabs, links or touch gestures.

### Installable-app checks

- `manifest.webmanifest` is valid JSON (python `json.load`).
- `start_url` is `./index.html` and `scope` is `./`. Both exist and both are relative, so they work under `/AbstractFlowState-Apps/oil-wheel-pwa/` on the live site.
- All 3 icons named in the manifest exist with the exact same upper/lower case, and the sizes named match the real pictures: `icon-192.png` 192x192, `icon-512.png` 512x512, `icon-maskable-512.png` 512x512.
- The manifest lists no screenshots and the folder holds none.
- `index.html` links the manifest (line 9), the two tab icons (lines 10, 11: 32x32 and 192x192, real sizes match) and the Apple icon (line 12: real size 180x180). All exist.
- `index.html` registers the service worker at `sw.js` (line 586), a relative path that exists. It is skipped when the file is opened by double-click.
- Every file in the service worker's cache list (`sw.js` lines 13 to 17) exists: `./`, `./index.html`, `./manifest.webmanifest`, `./icon-192.png`, `./icon-512.png`, `./icon-maskable-512.png`, `./apple-touch-icon.png`, `./favicon-32.png`.
- The fetch handler gives an offline answer: the page is tried from the network first and falls back to the saved copy (lines 44 to 59); other files come from the saved copy first (lines 61 to 66).
- No path in any file starts with "/" and nothing points at a folder on this laptop.
- `serve.ps1` uses port 8766 and Burn-Out's uses 8765, so the two do not clash when both run on this computer.

### Problems

1. **The service worker deletes the other apps' offline copies** (`sw.js` line 31, sure): when this service worker starts for the first time (or after `sw.js` changes), it deletes every saved cache whose name is not `oil-wheel-v1`. On the live site all the apps share one web address (`joshualanewilliamson617-sudo.github.io`), and saved caches are shared by address, not by folder. So opening Oil Wheel wipes the offline copies kept by Burn-Out (`burn-out-v1`), Star Atlas (`star-atlas-v7`) and Core 43 (`core43-…`). Those apps then fail to open with no internet until each is opened online again. Burn-Out and Star Atlas have the same line and do the same thing to Oil Wheel. Traced by reading; not run on the live site. **Fix:** in line 31 only delete this app's own old caches: `keys.filter(k => k.startsWith('oil-wheel-') && k !== CACHE)`. Nothing else changes. (Core 43's `sw.js` line 14 already does it this way.) The root twin `oil-wheel.html` has no service worker, so this fix is for the installable folder only.

### Could not be proven by reading

- Tilt direction when a phone browser turns the page sideways (`index.html` lines 533 to 537): the code turns the sensor reading by the screen angle. Whether the sign is right on every phone cannot be told from the code. It does not matter once installed, because the manifest keeps the app upright. Same code is in the root twin.
- On a narrow phone the 6 top readouts wrap onto two rows (line 23 allows the wrap). Whether the second row sits over the top edge of Tank A depends on the phone's font and screen size, and cannot be told from the code. Same in the root twin.
- The "Install app" button lives inside the start card (line 85). If the browser only says "installable" after "Got it" was tapped, the button is not seen until the page is opened again (the start card shows on every open). The browser's own menu still offers the install.

### Leftovers (no effect for the person using the app)

- `index.html` lines 134 and 135: the same comment written twice, in slightly different words. Same in the root twin.
- `index.html` line 599: the comment says the keys work "only when there's no real tilt sensor". That is true for the flip keys; R resets either way (the README says so too).
- `index.html` line 603: the F key flips even with Ctrl held, so Ctrl+F (find on page) flips the tank instead. Only on a laptop with no tilt sensor.
- `serve.ps1` line 4: the comment calls the button "INSTALL AS APP"; in this app it is named "Install app".
- `index.html` line 66: the HEAT readout's id is `surge`, an older name. It works.
- No `console.log`, no commented-out code blocks, no duplicate functions, no "TODO" or "coming soon".

### Checked and fine

- Loads: one script block and one style block, both closed. No outside file of any kind; fonts are the device's own.
- Script errors: every function called exists. `$('flip').onclick` and `$('reset').onclick` are set (lines 598, 606) before any key press can call them (line 600). All 33 ids the code asks for exist.
- Saving: `oilwheel.scores.v1` is written at line 479 and read at line 478, both inside try/catch, with an empty list as the fallback. The root twin writes the same key with the same fields, so shared scores read back correctly in both.
- Phone: viewport tag present (zoom is switched off on purpose for a tilt game); cards are `min(84vw,320px)` wide; the bottom row wraps; no fixed width wider than a phone.
- Sensors: both listeners ignore empty readings (lines 543, 550, 551); iPhone permission is asked from a tap (lines 577, 581); the Flip button comes back when the sensor goes quiet (line 572).
- The word "brain" is not in any visible text.
- Tour: the app has none.

### What differs from the root twin `oil-wheel.html`

`diff` shows the game, the drawing, the physics and the scoreboard are the same line for line. This copy has these extras:

- Lines 7 to 15: the install comment, the manifest link, 3 icon links and 3 meta tags.
- Line 85: the "Install app" button. Lines 582 to 591: the service worker sign-up and the install button code.
- Line 114: the help card says "GitHub Pages or Netlify Drop" (the twin says only "Netlify Drop").
- Lines 538 to 556, tilt: this copy uses the accelerometer first and the angle sensor as a backup; the twin does it the other way round. This copy also skips all-zero readings, checks `a.y`, and lets a shake push the oil up to 1.6 times gravity (the twin caps it at 1).
- Lines 557 to 559 and 581: the portrait lock.
- Lines 599 to 605: the laptop keys (Space, F, Up, Down, R). The twin has no keys.
- So a fix to the game, drawing or scoreboard code goes in both files. The fix above is in `sw.js` only.

### Checker flags that turned out fine

- "serviceWorker: 2": the check and the register call on lines 585 and 586; `sw.js` exists.
- "key names tested in code: none found": the keys are tested by `e.key.toLowerCase()` at lines 602 to 604.
- "touch events: 0, pointer events: 0": the app is steered by tilt and by buttons that use click, which works for touch and mouse.
- "user-scalable=no": on purpose, so a tilt game does not zoom by accident.
- `JSON.parse` on line 478: inside try/catch with a fallback.

## After the fix (2026-12-23)

- **Status now:** clean.
- **Fixed:** problem 1. `sw.js` line 31 now deletes only this app's own old caches (`k.startsWith('oil-wheel-') && k !== CACHE`), so it no longer wipes the other apps' offline copies. Checked by reading first: the old line was `keys.filter(k => k !== CACHE)`, as the report says.
- **Cache name not bumped:** still `oil-wheel-v1`. The file's note only asks for a bump when icons change. A changed `sw.js` installs as a new service worker by itself (it calls `skipWaiting` and `clients.claim`).
- **Checks:** `fleet_check.py --js oil-wheel-pwa/sw.js`: ok. `fleet_run.py oil-wheel-pwa/index.html` at 390 and at 1280: 0 errors both times (the page was not changed). A service worker does not run from a file opened this way, so the fix itself was checked by reading, not by a run on the live site.
- **Note:** an installed copy that already wiped the other apps' caches gets them back the next time each of those apps is opened online.
- Left as they are: every item under Leftovers (comment wording, the `surge` id name, Ctrl+F also flipping on a laptop). The report lists them as leftovers with no effect, not as problems, and none is unused code.
- Not changed, could not be proven by reading (see above): tilt direction when a phone browser turns the page sideways; whether the top readouts' second row covers Tank A on a narrow phone; the Install button being inside the start card. The report lists these as unproven, not as sure problems, so they were left alone.
- **Original kept:** `docs/fleet/history/oil-wheel-pwa/original/sw.js`. Change log: `docs/fleet/history/oil-wheel-pwa/CHANGELOG.md`.

## Star Atlas (installable)

- **Path:** `star-atlas-pwa/` (entry `star-atlas-pwa/index.html`)
- **Status:** minor problems
- **Read:** every line of every text file: `index.html` 2,684 lines, `sw.js` 82, `manifest.webmanifest` 17, `README.md` 147, `HOW-TO-USE.md` 193. Total 3,123 lines.
  - Stepped over in `index.html`, after identifying each with python (name, kind, start, end, and that it parses as one closed value):
    - line 301, `const STARBLOB="…";` 360,110 characters: the star list, 10,109 rows of 7 fields (HIP number, RA, Dec, magnitude, colour index, name, Bayer letter), rows split by `~`. Starts `19,0.0533,38.304,6.53,0.95,,` and ends `0,268.4396,-34.7861,6.38,0.0,,`.
    - line 302, `const CULTURES=[…];` 130,421 characters: 20 sky cultures with 1,378 figures (name, lines as lists of HIP numbers, native name). Starts with "Modern (IAU)", ends with Boorong "The maned snake".
    - line 303, `const EARTH_RINGS=[…];` 18,385 characters: 81 coastline rings of longitude, latitude pairs.
    - line 305, `const MW=[…];` 102,815 characters: 5 Milky Way brightness levels, each a list of outline rings.
  - Lines 304 (125 places), 306 (140 deep-sky objects), 307 (13 meteor showers) and 308 (magnetic model numbers) are also data lines, but short enough: they were read in full.
  - The 5 pictures are not read. Only their PNG header bytes were read with python, for the real sizes.
- **Script check:** pass. `fleet_check.py star-atlas-pwa/index.html`: 1 of 1 script blocks parse clean, 0 tag problems, every linked local file exists, 0 ids asked for but missing. `fleet_check.py --js star-atlas-pwa/sw.js`: ok.
- **Controls checked:** 107, and all 107 have real code behind them. 3 of them give a wrong result (problems 2, 3 and 6).
  - 18 buttons in the page (3 views, target, padlock, 3 on the card, the hint button, 5 tabs, tour Skip and Next, 2 on the welcome screen) and the dark backdrop that closes a panel.
  - Sky tab 38 (2 buttons, 11 place chips, 5 input boxes, Now, 6 time-flow chips, the walkthrough button, 3 steadiness chips, 2 switches, Align, Clear alignment, 5 shower Go buttons). Cultures tab 23 (2 switches, the era button, 20 cultures). Layers tab 11 (the slider and 10 switches). Gallery 4 kinds (Publish, Delete, the name box, Add to my sky). The alignment name chips (1 kind).
  - 4 keys (`+`, `=`, `-`, `Esc`). 4 gestures on the sky (drag, pinch, tap, mouse wheel). 3 sensors (motion, compass, GPS). Vibration is used for small taps. No camera.

### Installable-app checks

- `manifest.webmanifest` is valid JSON (python `json.load`).
- `start_url` is `./index.html` and `scope` is `./`. Both exist and both are relative, so they work under `/AbstractFlowState-Apps/star-atlas-pwa/`.
- All 3 icons named in the manifest exist with the exact same upper/lower case, and the named sizes match the real pictures: `icon-192.png` 192x192, `icon-512.png` 512x512, `icon-maskable-512.png` 512x512. No screenshots are listed.
- `index.html` links the manifest (line 12) and the Apple icon (line 13, `icon-192.png`). Both exist.
- `index.html` registers the service worker at `sw.js` (line 298), a relative path that exists.
- Every file in the service worker's cache list (`sw.js` lines 13 and 14) exists: `./`, `./index.html`, `./manifest.webmanifest`, `./icon-192.png`, `./icon-512.png`, `./icon-maskable-512.png`, `./apple-touch-icon.png` (real size 180x180).
- The fetch handler gives an offline answer: the page is tried from the network first and falls back to the saved copy (lines 47 to 63); other files come from the saved copy first, and the Google fonts are kept once fetched (lines 66 to 81).
- No path in any file starts with "/". The two "/" strings in `sw.js` (lines 41 and 45) are tests on an address, not paths. Nothing points at a folder on this laptop.
- The home page links it as `star-atlas-pwa/` (`index.html` of the repo, line 54), which exists.

### Problems

1. **The service worker deletes the other apps' offline copies** (`sw.js` line 29, sure): when this service worker starts (first visit, or after `sw.js` changes) it deletes every saved cache whose name is not `star-atlas-v7`. All the apps share one web address, and caches are shared by address, not by folder. So opening Star Atlas wipes the offline copies of Burn-Out (`burn-out-v1`), Oil Wheel (`oil-wheel-v1`) and Core 43 (`core43-…`). Those apps then fail to open with no internet until each is opened online again. Traced by reading; not run on the live site. **Fix:** in line 29 delete only this app's own old caches: `keys.filter(k => k.startsWith('star-atlas-') && k !== CACHE)`. Nothing else changes.
2. **A meteor shower's "Go" aims at the wrong part of the sky** (`index.html` lines 2214 to 2217, sure): the button changes the date to the peak night at 02:30, then works out where the radiant is. But the sky clock (`lstDeg`, set in `recomputeFrame`, line 451) is only updated at the next drawing, so the aim is worked out for the old date and time. The view turns to where the radiant was before the jump, and the radiant can be off the screen while the message says "radiant marked". **Fix:** add `recomputeFrame();` right after the `setDateParts(...)` call on line 2214.
3. **Clearing the Time box breaks the sky** (`index.html` lines 2191 to 2194, sure): if the time box is emptied (the Clear or Reset button of a phone's time picker, or Backspace on a desktop), `h` and `mi` are not numbers and the date becomes invalid. With "Sun, Moon and planets" on (the default), the next drawing then stops with an error at the Sun's glow (line 1139, `createRadialGradient` does not take a not-a-number), and because the drawing loop only asks for its next turn after a drawing ends (lines 1337 and 1338), the loop stops for good: the sky freezes and no longer answers drags or taps until the page is reloaded. With that layer off, the sky goes blank instead and the top strip shows "undefined NaN", and the Date and Year boxes stop working because they build on the broken date; then only "Now" or "Live" brings it back. Traced by reading, not run. **Fix:** on line 2193 leave early when the value is empty: `if (isNaN(h) || isNaN(mi)) return;`.
4. **A tap can pick something that is no longer there** (`index.html` lines 1096 to 1099 and 1131 to 1133, sure): the screen spot of a deep-sky object or a planet is stored when it is drawn, and never cleared when it is not drawn. After changing view, place, date or the faintest-star slider, a tap on an empty spot can open the card for an object that was there before, and a ring is drawn around nothing (lines 1015, 1016, 1398 to 1407). For planets it lasts up to a minute; for deep-sky objects until they are drawn again. **Fix:** clear the spot first inside each loop: `d.px = null;` as the first line of the loop on line 1096, and `b.px = null;` as the first line of the loop on line 1131.
5. **Wrong Moon phase words** (`index.html` line 1545, sure): the word is picked from how much of the Moon is lit, with these limits: under 24% "crescent", 24 to 28% "quarter", everything from 28 to 98% "gibbous". So a Moon that is 35% lit reads "waxing gibbous" (it is a crescent) and a half Moon reads "gibbous" (it is a quarter). **Fix:** change the limits only: `k<0.02?'new':k<0.45?'crescent':k<0.55?'quarter':k<0.98?'gibbous':'full'`.
6. **The Date box is empty for years 1 to 999** (`index.html` line 1677, sure): a date box only takes a 4-digit year. After "Set the sky to AD 150" (or AD 100, 600, 800, 900, 964) the code writes "150-07-15", the browser throws it away, and the Date box shows nothing. The sky itself is right. **Fix:** pad the year: `String(d.getFullYear()).padStart(4,'0')` in place of `d.getFullYear()` on line 1677.
7. **One deep-sky object is in the wrong place** (`index.html` line 306, sure): the row `"M 4"` has RA 83.82 (the same number as the "M 42" row next to it in the source list). The real M4 is the other row, `"M4"` at RA -114.1, same Dec. So a globular cluster named "M 4" is drawn where there is none, in the southern winter sky below Orion. **Fix:** delete that one row (`[83.82,-26.533,5.4,"globular cluster","M 4","","M 4","26.3"],`). The correct M4 stays.
8. **Nine deep-sky objects are in the list twice** (`index.html` line 306, possible, needs Lane): M45, M44, M7, M31, M42, M6, M8, M33 and M16 each have a second row written with a space ("M 45" and so on) at almost the same spot. Each is drawn twice with two names on top of each other, the card offers both, and the Layers tab counts 140 objects where 130 are different. Whether to drop the nine extra rows is Lane's call: it changes the number shown and which name appears. **Fix (if wanted):** delete the nine rows whose name has the space.
9. **Quiet meteor showers are not dimmed** (`index.html` line 1730, sure): the list uses the colour `var(--parch-dim)`, which is not defined anywhere (the dim colour is `--dim`, line 27). The browser drops it, so showers that are not active show in the plain text colour instead of the dim one. **Fix:** write `var(--dim)` on line 1730.
10. **The "My constellations" switch is not remembered** (`index.html` lines 1269 to 1271, possible): every other switch is in the saved list `PREF_KEYS`; `showMine` is not. Turned off, it is back on at the next open. It may be on purpose, so that your own figures never stay hidden. **Fix (if it is a slip):** add `'showMine'` to the list on line 1271.
11. **No tab icon** (`index.html` lines 12 and 13, possible): `favicon-32.png` is in the folder but no line in the page links it, so a desktop browser tab shows no icon. The sister app Oil Wheel links its copy. **Fix:** add `<link rel="icon" type="image/png" sizes="32x32" href="favicon-32.png">` after line 13.

### Could not be proven by reading

- The culture list (lines 1745 to 1747): the style sheet has a rule for a wrapper `.cult .ct` (line 159) that the page never makes, so the count, the name and the short description sit side by side in one row. Whether the description was meant to sit under the name cannot be told from the code. Changing it would change the look, so it is left for Lane.
- Compass and tilt signs on real phones (lines 1871 to 1885 and 1934 to 1981) cannot be checked without a phone. The maths was read and each step is consistent with the comments.
- "Align on a bright object" (lines 2169 to 2174) still shows the crosshair if motion access is refused. Aligning then saves an offset taken from a hand-dragged view. "Clear manual alignment" undoes it.
- After the Date, Time or Year box is changed, the "Live" chip stays lit until the panel is opened again (the chips are only re-marked on a chip tap, line 2209). The sky itself is right.
- The tour says picking a culture "will offer to wind the date back" (line 1998). The offer exists for 12 of the 20 cultures (line 1665); Navajo and Maori, both named in that sentence, have none.
- 17 of the 11,157 star numbers used by the culture figures are not in the star list. The code skips them (lines 955 and 968), so a few figures miss a line. Which ones matter cannot be told without the source data.

### Leftovers (no effect for the person using the app)

- Line 320: `'use strict';` comes after other code, so it does nothing.
- Line 1306: `MODE_NAME` is never used.
- Line 426 and 1725: `S.compassAcc` is never set, so the "compass ±" text never shows. Line 427, 1840, 1884: `S.headSeen` is set and never read.
- Line 1202: `sh.px`, `sh.py`, `sh.act` are stored and never read. Line 1195: the `jd` argument is not used.
- Line 716: `-12.7+0.026*0`. Line 1545: the same word "gibbous" twice in a row (see problem 5).
- Line 1270: `fov` is saved and loaded but nothing ever changes it.
- Line 1519: the minutes of a declination can round to 60 (for example `+12° 60'`).
- `apple-touch-icon.png` is kept by the service worker but the page uses `icon-192.png` as its Apple icon (line 13). Both work.
- README line 147 asks for a credits screen; the app has none (the Layers tab names the HYG catalogue in one sentence).
- No `console.log`, no commented-out code blocks, no duplicate functions, no "TODO" or "coming soon".

### Checked and fine

- Loads: one script block and one style block, both closed. The only outside files are the Google fonts, loaded without blocking, with a `noscript` fallback.
- Script errors: every function called exists. All 53 ids the code asks for exist. Everything the start-up code needs is defined before it runs (the start-up is the last block, lines 2658 to 2681).
- Saving: all 6 kinds of key are written and read back with the same names (`atlas:mine` 1282/1273, `atlas:prefs` 1287/1275, `atlas:author` 2246/2660, `atlas:seen` 2295/2662, `atlas:tour` 2018/2676, `gal:…` 2099/2074 and 2078). Every `JSON.parse` sits inside try/catch with a fallback. No other app in the repo uses these key names.
- Phone: viewport tag present; the sky uses pointer events (touch and mouse); `touch-action:none` on the sky; panels are full width; no fixed width wider than a phone.
- The Supabase calls (lines 2068 and 2093) only run when both settings on line 313 are filled. They are blank.
- Names typed by a person (constellation name, author) are escaped before they go into the page (lines 2114, 2120, 2128, 2129).
- The word "brain" is not in any visible text, in the data lines, or in the two notes files.
- Tour: 7 steps (lines 1988 to 2003), spotlight plus text box, Skip and Next/Done, replay from the Sky tab. Every step's target exists.
- README numbers match the data: 10,109 stars, 1,378 figures, 20 cultures.

### Checker flags that turned out fine

- "inline handlers: 1; different functions they call: 0": the `onload` on the font link (line 21) only switches the style sheet on. No function is needed.
- "fetch( calls: 2": both are the optional Supabase gallery, off while the settings are blank.
- "serviceWorker: 2": the check and the register call on lines 296 and 298; `sw.js` exists.
- "JSON.parse on lines 1273, 1276, 2072, 2079": all four are inside try/catch.
- "touch events: 0, mouse events: 0": the sky uses pointer events, which cover both.
- "fixed widths of 480px or more: 2": both are `@media (min-width:720px)` rules, not widths.
- "user-scalable=no": on purpose; the app does its own pinch zoom.
- "written/read l:k": the storage goes through one small helper (lines 1246 to 1265); the real key names are listed above.

## After the fix (2026-12-23)

- **Status:** minor problems (only the items left for Lane remain; no known fault that stops anything working).
- **Fixed (10):** problem 1 (`sw.js` line 29, deletes only its own `star-atlas-` caches), 2 (`recomputeFrame();` line 2219), 3 (empty Time box guard, line 2196), 4 (`px` cleared, lines 1098 and 1134), 5 (Moon phase limits, line 1548), 6 (year padded, line 1680), 7 (bad "M 4" row deleted, line 307; the Layers count now reads 139), 9 (`var(--dim)`, line 1733), 10 (`showMine` saved, line 1274), 11 (tab icon link, line 14).
- **Checked against:** Moon words against the lit fraction (1 - cos(angle))/2 in python; M4 against its known place (RA 16h 23m 35s = 245.9 degrees, Dec -26.5) and M42 (RA 83.82 degrees).
- **Service worker:** cache name left at `star-atlas-v7`. The page is network first (README lines 98 to 105), so installed copies get the new page when next opened online.
- **Left:** problem 8 (nine duplicate deep-sky rows) needs Lane. Everything under "Could not be proven by reading" is unchanged. The leftovers list is unchanged (none removed: all harmless, and the "gibbous twice" one went away with problem 5).
- **Tests:** `fleet_check.py`: 1 of 1 script blocks parse clean, 0 tag problems, `favicon-32.png` exists; `--js sw.js` ok. `fleet_run.py` at 390 and at 1280x800: 0 errors, same as the untouched original (0 and 0). The fixes were checked by reading and by python, not by tapping in a browser.
- **History:** `docs/fleet/history/star-atlas-pwa/` (ORIGINAL.md, original/index.html, original/sw.js, CHANGELOG.md).

## Idea Verdict

- **Path:** `Idea-Verdict.html`
- **Status:** minor problems
- **Read:** all 433 lines, with the Read tool. Nothing stepped over.
- **Script check:** pass. `fleet_check.py Idea-Verdict.html`: 1 of 1 script blocks parse clean, 0 tag problems, 0 ids asked for but missing.
- **Controls checked:** 15 (3 buttons, 3 text boxes, the price box, the description box, 3 drop-downs, 4 tick chips). 13 do something real. 2 have no effect: the email box and the description box (problems 1 and 2). No key shortcuts, gestures or sensors.

### What the paywall does (traced line by line)

- The price bar (lines 286 to 292) shows "$9", "$29" crossed out, and "Unlock verdict".
- The button's code is lines 418 to 425. It builds the GO, PIVOT or PASS stamp, removes the class `is-locked` (which is only a blur, line 81), and hides the price bar and the demo line. That is all.
- No payment happens. There is no `fetch`, no link, no form address, no payment name (Stripe, PayPal, Gumroad) and no outside script anywhere in the file. The only outside address is Google Fonts.
- "Demo mode" is only the sentence on line 293. No variable or setting stands behind it.
- The full report is written into the page at line 383 to 407, before any unlock. The lock is a blur over text that is already there.
- The form is stopped from being sent anywhere (line 374), and the boxes have no `name`, so nothing would travel even if it were sent.

### Problems

1. **The email box promises a copy that is never sent** (line 195, sure, needs Lane): the label says "Email for your verdict copy". No script reads `#email` (the checker says so and the read confirms it: the form values are collected on lines 375 and 376, and email is not among them). The address is not sent, not saved, not used. Someone who types an email waits for a copy that never comes. **Fix:** Lane's choice, because the two ways change how the app works: (a) take the promise out of the label, or (b) connect a real way to send the copy. Nothing is changed until Lane says which.
2. **The description box has no effect** (lines 144 and 375, sure, needs Lane): "What is it, in one or two sentences?" is read into `f.desc` and never used. The verdict comes only from the name, category, price, channels, stage and budget. Two different descriptions give the same verdict. **Fix:** Lane's choice: leave it (it does no harm), or have the docket show the text back. Making the verdict depend on it would be a new feature.
3. **The page charges nothing but shows a price, and does not say its numbers are examples** (lines 130, 288 to 293 and 303, sure, needs Lane): this is not a code fault. The page says "We'll tell you who actually buys it", but the figures are fixed per category and marked in the code as "illustrative figures for a demo engine, not live market data". No visible text says so. As long as unlocking is free this harms nobody. Before a payment link is connected, Lane should decide what the page says about where the numbers come from. **Fix:** none now; flagged so it is not missed when the tool is made paid.

### Leftovers (no effect for the person using the app)

- Lines 26 to 29: the `data-theme="dark"` colours and the `data-theme="light"` test on line 21 are never used; no code sets `data-theme`. Dark and light still follow the device setting (line 20).
- Line 375: `f.desc` is the only value collected and then dropped (problem 2).
- No `console.log`, no commented-out code, no duplicate functions, no "TODO" or "coming soon".

### Checked and fine

- Loads: one script block and one style block, both closed. The only outside file is the Google Fonts style sheet; with no connection the page still works in the device's fonts.
- Script errors: every function called exists; all 38 ids the code asks for exist; the script sits at the end of the page, after every element it uses.
- The four channel values in the form (lines 167 to 170) match the four channel names in every one of the 9 categories (lines 305 to 313), so the reach score never meets a missing number.
- The age, income and place bars always add up to 100 (lines 322 to 326).
- Filing a second idea after an unlock works: the seal box is rebuilt from the spare text on line 412, the blur goes back on, and the price bar comes back (lines 410 and 411).
- Text typed by the person (name, buyer guess) goes in with `textContent` (lines 384 and 394), so it cannot break the page.
- Saving: the app saves nothing, so there is nothing to read back.
- Phone: viewport tag present; boxes stack under 620 px; no fixed widths.
- The home page links it as `Idea-Verdict.html` (repo `index.html` line 124), which exists with the same upper/lower case.
- The word "brain" is not in any visible text.
- Tour: the app has none.

### Checker flags that turned out fine

- "controls whose id never appears in any inline script: 1, `#email`": true, and real. It is problem 1.
- "key names tested in code: none found": the app has no key shortcuts. Enter in a text box sends the form, which is the browser's own behaviour.
- "touch events: 0, pointer events: 0": the page is a form with buttons; `click` and `submit` cover touch and mouse.
- "Saving: none": correct, nothing is saved.

## Gift Box Unblocker

- **Path:** `Gift-Box-Unblocker.html`
- **Status:** minor problems
- **Read:** all 1466 lines, with the Read tool, in four pieces. Nothing stepped over. No line is longer than 3000 characters (checked first with python).
- **Script check:** pass. `fleet_check.py Gift-Box-Unblocker.html`: 1 of 1 script blocks parse clean, 0 tag problems, 0 ids asked for but missing (68 asked, 77 defined), no id used twice.
- **Controls checked:** 34 fixed ones in the page (26 buttons, 4 text boxes, 1 switch, 1 drop-down, the wheel tap, the Enter key in the remix box) and 13 kinds built by script (niche chips x7, post type chips x5, holiday chips up to 5, remix chips x6, section Copy buttons, "Use this hook" x3, hook Copy x3, style and shot Copy buttons, "Make this one" x7, saved idea Copy and Delete, post Delete, 4 number boxes per post, the "Open a box" button on the empty Results page). Every one has working code behind it. 5 of the fixed buttons can never appear on the live GitHub page (problem 1). No gestures, no sensors, no other key shortcuts.

### Problems

1. **On the live page the AI half of the app never runs, and the words on the page do not say so** (lines 580 to 585, 579, 252, 268, 343, 405, 853; sure, needs Lane): the AI writer, the live trend search, the account sync and the download helper all come from `window.claude`, which only exists when the page is opened inside claude.ai. On the GitHub page `window.claude` is missing, so `hasAI()` is always false. What the person then gets:
   - Every idea comes from 12 built-in notes dated October 4, 2026 (Halloween and autumn ideas), while the page says "pulls what's getting views on Facebook this week" (line 268), "this week's trend" (line 343), "this week's trends" (line 405) and "getting reach on Facebook and Reels this month" (line 853). The small "Built-in" tag on the idea card is the only honest sign.
   - The brief is one fixed pattern with the vibe word dropped in (lines 959 to 981).
   - "Get 3 hooks" gives the same three pattern hooks every time; the button then says "Get 3 more" and gives the same three again (lines 1106 to 1114).
   - "Rewrite shot prompts" gives the same shots again (lines 1156 to 1162).
   - Never shown: the Remix box (line 1032), "Stop", "Ask AI what's working" (line 1292), "Export CSV" and "Download cover" (line 586).
   - The learning from Results still works in the built-in mode (lines 843 to 850).
   **Fix:** Lane's choice, because the ways differ in how the app works: (a) keep it as a claude.ai page and change the home page words so nobody expects live trends on GitHub; (b) change the page's own words to say "built-in ideas" when no AI is there; (c) also give "Export CSV" and "Download cover" a plain browser download when the host helper is missing, so those two work everywhere. Nothing is changed until Lane says which. This also answers the "paid tool or not" question: there is no price or payment in the code at all.
2. **With a post type picked, the built-in box can hand out an idea made for another format under the picked label** (lines 846 to 851, sure, needs Lane): the built-in list has only 1 Text post, 1 Photo post and 2 Carousels. Pick "Text post" and open two boxes: the first is the real text post idea; the second takes any unused idea (for example a dance Reel, "Low camera on your feet…") and labels it "Text post". The brief title then reads "Create a … Ramalama costume walk Text post". Line 846 only narrows the pool when a matching idea is still unused, and line 851 always stamps the wanted format. **Fix:** Lane's choice: (a) when no unused idea of that type is left, reuse the ideas of that type (repeats, but always the right kind), or (b) show the other idea with its own true format label. Either is a two-line change at 846 to 851.
3. **The built-in week plan always puts a wrong-format idea on day 7** (lines 1364 to 1369, sure): the fixed order asks for two "Photo post" days, but the list holds one photo idea. On day 7 nothing matches, so line 1367 takes whatever idea is first in the shuffled rest (a Reel or Carousel idea) and line 1369 labels it "Photo post". **Fix:** change the last word of the order on line 1364 from "Photo post" to "Carousel" (a second carousel idea is still unused at that point, so every day then gets an idea of its own kind). The mix rule still holds: 3 Reels, 1 Text post, Photo and Carousel days, no two the same back to back.
4. **Pressing Stop before the first words arrive leaves the "Writing…" dots on screen for good** (line 1024, possible): when the AI call is cancelled, the brief is only redrawn if the error carries text. If it carries none, the dots stay. After a Remix this hides the old brief, which is still held in memory (Copy brief still works) and "Undo remix" stays hidden because nothing changed (line 1083). Only inside claude.ai. Marked possible because it depends on what the host sends back on cancel, which cannot be told from the code. **Fix:** on line 1024, when there is no text from the error, redraw what is already held: `renderBrief(briefText)` if `briefText` is not empty, and for an empty one put back a short "Stopped. Spin again for a new brief." line.
5. **The wheel can be tapped while a box is still opening or new vibes are loading** (lines 775 and 792, possible): the buttons are locked during those waits (line 772) but the wheel picture is not, and `spin()` only checks `spinning` and `idea`. A tap then spins for the old idea and starts writing a brief that is thrown away a moment later. It mends itself (the new idea still gets its spin, or the running spin lands on the new words), so the cost is one wasted AI brief and a flicker. Only inside claude.ai, where opening a box takes seconds. **Fix:** line 775: `if (spinning || busy || !idea) return;`. Safe, because both places that call `spin()` on purpose set `busy = false` first (lines 816 and 907).

### Leftovers (no effect for the person using the app)

- Line 1361: `dayLabel()` is defined and never called.
- Lines 21, 25 and 26: the `data-theme` colour rules are never used; no code sets `data-theme`. Light and dark still follow the device setting (line 20).
- Lines 578 and 622: `db` is set and then only used on the same line; harmless.
- Lines 600 and 601: the `gb.saved` move is for an older version; it does its job once and then does nothing.
- No `console.log`, no commented-out code, no duplicate functions, no "TODO", "coming soon" or empty tab.

### Checked and fine

- Loads: one script and one style block, both closed. The only outside file is the Google Fonts style sheet. No path points to this laptop.
- Script order: `spin()`, the wheel click and the "New vibes" handler are written before `idea` and `busy` are declared (line 821), but they only run on a tap, after the whole script has run, so nothing is read too early. `renderDownloadButtons()` uses `briefText` and `vault` declared later; it also only runs later.
- Every function called exists. The script is at the end of the page, after every element.
- Saving: all reads go through `store.get` (line 470), which has a try/catch and a default, so missing or damaged data cannot stop the page. Every key written is read back with the same name: `gb.sound` (489/503), `gb.settings` (517/518), `gb.vault` (599/605, 635), `gb.used` (822/901), `gb.digest` (647/661), `gb.saved` (600/601). The second `JSON.parse` (line 613) copies live data, not stored text.
- Text from the person or the AI is always put in with `textContent`, never as HTML.
- Holiday dates: Thanksgiving, Mother's Day, Father's Day, Memorial Day, Labor Day and Easter are worked out by rule and read correctly.
- Phone: viewport tag; `click` covers touch and mouse; the wheel has `touch-action: manipulation`; the wheel resizes with the screen.
- The home page links it as `Gift-Box-Unblocker.html` (repo `index.html` line 71), same upper/lower case.
- The word "brain" is not in the file.
- Tour: none.
- Unclear from the code: whether the claude.ai host really offers `sample`, `sample.json`, `mcp.callTool("Exa", …)`, `db.doc` and `downloads.save` in the shape the page expects. That lives in the host, not in this file. Every such call has a catch and a built-in fallback.

### Checker flags that turned out fine

- "Saving: written `l:k`, read `l:k`": the checker saw the helper's own variable names (lines 470 and 471). The real keys are the six `gb.` keys above.
- "key names tested in code: cancelled, resource_exhausted": those are error codes from the host (lines 614, 680, 1024), not keys. The only real key is Enter in the remix box (line 1068).
- "touch events: 0, pointer events: 0, mouse events: 0": everything is buttons and one wheel tap, all on `click`.
- "fixed widths of 480px or more: 6": all six are `min-width` media rules that add columns on wide screens; none forces a width on a phone.
- "fetch calls: 0": correct. The page never goes to the internet itself, apart from the fonts.
- "JSON.parse on lines 470, 613": 470 is inside a try/catch with a default; 613 parses text the page made itself one step earlier.

## After the fix (2026-12-23)

- **Status now:** minor problems (the two "needs Lane" items are still open).
- **Fixed:**
  - Problem 3 (line 1364): the week plan's last day is now "Carousel", so every day gets an idea of its own kind. Checked by reading (the list has 8 Reel, 2 Carousel, 1 Text post, 1 Photo post ideas) and by 20,000 shuffles of those formats in python: old order wrong every time, new order never.
  - Problem 4 (line 1024): Stop with no words back now redraws the held brief, or shows "Stopped. Spin again for a new brief." when there is none. Limited to the Stop button (`briefCtl === ctl`), so a new spin or new box that cancels the writing behaves as before. Proven on a temp copy with a stand-in AI host: before, the dots stayed; after, the line shows.
  - Problem 5 (line 775): `spin()` now returns while `busy`. Proven on the same temp copy: before, a wheel tap while a box was opening started a second brief; after, it does not. The temp copies were deleted.
- **Left, needs Lane:** problem 1 (the AI half never runs on GitHub and the words do not say so) and problem 2 (wrong-format idea under the picked label, lines 846 to 851). Not touched.
- **Leftovers:** left as they are. `dayLabel()` (line 1361) and the `data-theme` colour rules are unused but harmless, and were not removed, to keep the change small.
- **Checks:** `fleet_check.py Gift-Box-Unblocker.html`: 1 of 1 script blocks parse clean, 0 tag problems, 0 ids missing. `fleet_run.py` at 390 and at 1280: 0 errors, 48 buttons, 1 canvas; the untouched original gives the same (0 errors, 48 buttons, 1 canvas) at both sizes.
- **Original kept:** `docs/fleet/history/gift-box-unblocker/original/Gift-Box-Unblocker.html`. Change log: `docs/fleet/history/gift-box-unblocker/CHANGELOG.md`.

## Vextrix Nexus

- **Path:** `Vextrix-Nexus.html`
- **Status:** minor problems
- **Read:** all 4193 lines, with the Read tool, in twelve pieces. Nothing stepped over. No line is longer than 3000 characters (checked first with python). The long word lists (styles, 24 schemes, aspects, hooks) were read in full, because their text is shown to the person.
- **Script check:** pass. `fleet_check.py Vextrix-Nexus.html`: 1 of 1 script blocks parse clean, 0 tag problems, no id used twice. The checker could not follow this page's `$('#id')` helper ("ids asked for: 0"), so that was checked by a small python pass: 163 ids asked for, all defined (the one odd hit, `#sl-`, is `'#sl-' + k`, built at line 2975).
- **Controls checked:** 111 fixed controls in the page (46 buttons, 31 visible inputs, 25 drop-downs, 9 text areas; the 32nd input is a hidden seed holder), 4 key shortcuts (Ctrl/Cmd + Enter, Enter in the task box, Enter in the scheme test box, Escape), and 49 kinds of controls built by script (6 tabs, per-prompt buttons, library, looks, subjects, advisor, batch rows, platform chips, hooks, calendar days, queue, spec cards, tasks, scheme text boxes). Every one has real code behind it. 6 have a fault listed below: "Delete everything", "Restore backup", "Turn off", the calendar arrows, the queue's delete button, and "Download a copy with the key built in".

### Problems

1. **"Delete everything" breaks most of the app until the page is reloaded** (lines 3939 to 3948 and 953 to 956, sure): it sets `S = blank()`, but `blank()` has no `anchors`, `subjects`, `voices`, `hookLib` or `schemes`. Those are only created once, when the page loads (lines 2456, 2658, 2935, 3235, 3500). After the wipe: "Build prompts" throws at line 1902 (`S.anchors.find`), so no prompt is built; locking a subject, locking a voice, shuffling hooks, typing in "What is it about", "Build every version", saving a scheme and opening Scheme Lab all throw too. The old looks, subjects, voices and hooks also stay on screen though they were deleted. **Fix:** at the end of `wipeAll()` (after `saveNow()`), reload the page with `location.reload()`; the load-time lines then rebuild the five missing parts and every list is redrawn empty.
2. **"Restore backup" silently leaves out five parts of the backup** (lines 3925 to 3929, sure): "Download backup" writes everything (line 3915), but restore only takes prompts, batch, posts, ideas, tasks, sessions, activity and settings. Locked looks, locked subjects, voice locks, the hook library and scheme edits in the file are dropped with no word, and the page says "Backup restored". **Fix:** in `importAll()` also copy `anchors`, `subjects`, `voices`, `hookLib` (arrays) and `schemes` (object) when the file has them, then `saveNow()` and reload the page so every list and the scheme words are rebuilt.
3. **A turned-off scheme can never be turned back on** (lines 3021 to 3031, 2959 to 2962, sure): "Turn off" says the scheme "stops matching subjects until you restore it", but the picker is built only from schemes that are still on, so a turned-off one can no longer be picked, and "Reset to default" only works on the picked scheme. The only way back is "Delete everything". **Fix:** in `renderSchemeLab()` also list the built-in schemes marked `_deleted`, with "(off)" after the name; when one of those is picked show its built-in words and the "Reset to default" button; in `resetScheme()` use `DEFAULT_DOMAINS[id].label` for the question so it does not fail on a scheme that is off.
4. **A scheme saved with an empty Structure, Materials or Background list writes "undefined" into prompts** (line 2991, with 1342 to 1366, sure): saving only insists on trigger words, colour and lighting. With the other lists empty, the sentence-style models (Gemini, Meta AI, DALL·E, Veo, Sora) get "Rendered with , ." and the word "undefined." in the prompt, and the "Try it" test in Scheme Lab shows it straight away (it always uses Gemini). The sequence builder and the video shot builder do the same (lines 2568, 2838). This is the normal path for "New scheme", which starts with every list empty. **Fix:** on line 2991 require all five lists (structure, materials, lighting, background, colour) to have at least one line, with the same kind of message.
5. **The backup file holds the API key in plain text, and the page says the key is "stored only in this browser"** (lines 3915 and 883, sure, needs Lane): `exportAll()` writes all of `S`, and `S.settings.apiKey` is in it. Anyone given the backup file gets the key. Restore also puts that key back (line 3929). **Fix:** Lane's choice: (a) leave the key out of the backup (restore then keeps whatever key is already in the browser), or (b) keep it in and add one line of warning next to "Download backup", like the warning the "key built in" button already has.
6. **"Download a copy with the key built in" has three weak spots** (lines 2900 to 2926 and 958 to 959):
   - (sure) An empty saved key beats the built-in one. Line 959 lays the saved settings over the built-in ones, and a browser that has ever saved anything from this page has `apiKey: ''` stored. Opening the "ready" copy there shows "AI refine off" although the key is inside. **Fix:** after line 959 add: if the saved key is empty, use the built-in one (`if (!S.settings.apiKey) S.settings.apiKey = blank().settings.apiKey;`).
   - (sure) Doing it again from a "ready" copy puts the new key in the wrong place. The marker text is in the file twice (lines 955 and 2918). In a "ready" copy line 955 no longer matches, so the new key is written into the marker's own text on line 2918 and the old key stays on line 955. The page still says "Saved. Open that copy and AI refine is already on." **Fix:** match the settings line with a pattern that accepts any key, for example replace on `/settings: \{ apiKey: '[^']*', model: '[^']*' \}, v: 1/` and write `…, v: 1` back; the `, v: 1` ending only exists on line 955.
   - (possible) From a copy opened off the disk, Edge and Chrome do not let a page read its own file, so line 2911 fails and the message says "download it first, then bake from the saved copy", which is what the person already did. Marked possible because it depends on the browser, not the code. **Fix:** change the message on line 2914 to say the copy can only be made when the app is opened from its web address.
7. **The calendar arrows skip or repeat a month on the 29th, 30th and 31st** (lines 3058, 4146, 4147, sure): `calMonth` starts as today's date, and the arrows only change the month. On the 31st, "previous" lands on a month with 30 days, the date spills over, and the same month shows again; from 31 January "next" jumps to March. **Fix:** right after line 3058 add `calMonth.setDate(1);`.
8. **Deleting a queued post leaves it on the calendar** (line 4002, sure): the delete button redraws the queue but not the calendar, so the day's dot and the day panel still show the post. Pressing "Mark posted" on that leftover entry then does nothing (line 3996 finds no post and line 3997 throws). It clears when the tab is opened again. **Fix:** in the `d.pdel` line also call `renderCalendar()`.
9. **The last post of an X thread can go over 280 letters, with no warning** (lines 3369 to 3373 and 3321, sure): each piece is cut to 272 letters, then the "n/m " counter and, on the last piece, a blank line and the hashtags are added. A full last piece plus two hashtags reaches about 300. The counter in the corner only measures the first post. **Fix:** on line 3371, add the hashtags to the last post only when it stays within `P.cap`; otherwise push them as one more short post (and renumber).
10. **The focus timer runs slow when the tab is hidden or the phone screen is off** (lines 2419 to 2439, possible): it takes one second off on each tick instead of looking at the clock. Browsers slow or stop ticks in hidden tabs, so a 25 minute session can take much longer and log late. Marked possible because it depends on the browser. **Fix:** when starting, store the end time (`T.end = Date.now() + T.left * 1000`) and on each tick set `T.left` from `T.end - Date.now()`; nothing else changes.
11. **Old "Ask the AI" suggestions come back for later, different prompts** (lines 3835 to 3838 and 3749, sure; only with an API key): the five AI suggestions are added to the main list as `ai_0` to `ai_4` and never removed, so the built-in advisor keeps offering them for any later subject. Asking again overwrites them, which also changes the name on any AI suggestion already folded in (line 3885). **Fix:** in `adviseAspects()` skip ids that start with `ai_`, and give each new AI suggestion its own id (`'ai_' + uid()`) so folded-in ones keep their name.
12. **The browser's Back button changes the address but not the tab** (line 1099, sure): every tab change writes `#name` to the address, which adds a step to Back, but nothing listens for the address changing. Back seems to do nothing until all the steps are used up. **Fix:** add a `hashchange` listener that calls `go()` with the name in the address when it differs from the open tab.
13. **"Load into the builder" moves the Stylize slider but not the number beside it** (line 2797, sure): the number is only updated when the slider is dragged (line 4103). **Fix:** after line 2797 add `$('#p-stylizeval').textContent = $('#p-stylize').value;`.
14. **Sequence rows say "Look re-rolled per shot" when the look is in fact the same for every shot** (line 2584, sure): with no locked look the scheme is worked out once (line 2554) and its first choices are used for every beat, which is what the card promises ("Every shot keeps the same palette, lighting and materials"). Only the small note under each row is wrong. **Fix:** change the text on line 2584 to "Same look for every shot (not locked)".

### Leftovers (no effect for the person using the app)

- Lines 1050, 1064, 1065, 1068, 1069: five icons (`image`, `x`, `gear`, `file`, `clock`) are never used.
- Line 2359: `T.label` is never read. Line 2752: `window._reversed` is set and never read. Line 3381: `o.firstLine` and `o.visible` are worked out and never shown. Line 3998: `postedAt` is saved and never read. Line 2647: `flipped` is never read. Line 3168: `chapters` is never read. Line 1302: the weight number only matters for Stable Diffusion.
- Lines 2180 and 2181: a comment names `12-content-engine.js` and `13-hooklib.js`, files that do not exist; the code is all in this one file.
- Line 3649: the colour grade suggestion lists a scheme called `cinematic`, which is not a scheme (it is a style), so that entry never counts.
- Line 1841: four schemes (anamorphic, mythic, circuit, fluid) have no accent colour of their own and use cyan.
- Line 3940: the "Delete everything" question does not mention that looks, subjects, voices, hooks, scheme edits and the API key go too.
- No `console.log` (the one "console." hit, line 884, is the visible text "console.anthropic.com"), no commented-out code, no duplicate functions, no "TODO", "coming soon" or empty tab.

### Checked and fine

- Loads: one script and one style block, both closed. Outside files: only the Google Fonts style sheet. No path points to this laptop. The icon is drawn inline.
- Script order: the script runs top to bottom and `boot()` runs on `DOMContentLoaded`, after every element exists. `S.anchors`, `S.subjects`, `S.schemes`, `S.voices` and `S.hookLib` are created at load before any button can be pressed.
- Every function called exists. `closeSettings()` (the one inline handler, line 913) is a top-level function, so the Cancel button finds it.
- All 33 `data-` names used on script-built buttons are in the click list (lines 3952 to 3957) and each has its branch; the two tick boxes and three edit-in-place fields are handled by the `change` and `input` listeners (lines 4026 to 4042).
- Saving: one key, `vextrix.nexus.v1`. The read (line 938) is inside try/catch and falls back to an empty start; lines 958 to 962 repair missing or wrong-shaped parts. Saving waits 0.22 s after a change and also runs when the page closes (line 970).
- Text from the person is escaped with `esc()` everywhere it is put into the page as HTML.
- The same seed gives the same three prompts: `compose()` uses only the seeded number maker (lines 1025 to 1034).
- The AI calls (lines 2030 and 3813) are inside try/catch, show a message on failure, and put the button back.
- Phone: viewport tag; `click` covers touch and mouse; the three `min-width` rules only add columns on wide screens; inputs are 16 px on phones.
- The home page links it as `Vextrix-Nexus.html` (repo `index.html` line 81), same upper/lower case.
- The word "brain" is not in the file.
- Tour: none.
- Unclear from the code: whether Anthropic still accepts the default model name `claude-sonnet-4-6`. That is decided by the service, not this file; the name can be changed in Settings.

### Checker flags that turned out fine

- "ids asked for: 0": the checker does not know this page's `$('#id')` helper. Checked by hand and by python: all 163 exist.
- "buttons with no id, no inline handler and no data- attribute: 3" (lines 445 to 447): the three "Try one" chips get their click by class `.seedidea` on line 4110.
- "written but never read: `__vx`" (lines 930 and 931): a one-moment test that saving is allowed; it is removed at once.
- "written `l:KEY`, read `l:KEY`": `KEY` is `'vextrix.nexus.v1'` (line 927).
- "JSON.parse on lines 938, 1759, 3003, 3834, 3923": 938, 3834 and 3923 are inside try/catch; 1759 and 3003 copy the page's own built-in lists.
- "web hosts named inside scripts": `api.anthropic.com` twice is the optional AI call; the rest are the "Open <model>" link targets.
- "fetch calls: 3": two AI calls and one read of the page's own address for the "key built in" copy.
- "touch events: 0, pointer events: 0, mouse events: 0": everything is buttons and form fields on `click`, `change`, `input` and `keydown`.
- "fixed widths of 480px or more: 3": all three are `min-width` media rules for wide screens.
- "inline handlers: 1": `closeSettings()` on the Cancel button; the function exists.

## After the fix (2026-12-23)

- **Status now:** minor problems (one item left, and it needs Lane).
- **Fixed (13 of the 14 problems, all parts):** 1 wipe (page reloads after "Delete everything"), 2 restore keeps all five missing parts, 3 turned-off schemes can be turned back on, 4 empty scheme lists refused, 6 all three "key built in" weak spots, 7 calendar months on the 29th to 31st, 8 queue delete redraws the calendar, 9 X thread stays within 280, 10 focus timer follows the clock, 11 old AI suggestions no longer come back, 12 Back button opens the right tab, 13 Stylize number, 14 sequence note text. Details and line numbers are in `docs/fleet/history/vextrix-nexus/CHANGELOG.md`.
- **Proved by test** (temp copies with a test script, original against fixed, since deleted): wipe, backup then restore (all 14 parts of the saved data come back the same and are saved the same), calendar on the 31st, timer, scheme off and on, empty lists, queue delete, X thread (292 before, 280 at most after), Stylize number, AI suggestions, Back button, built-in key against an empty saved key, and that Edge will not let the page read its own file from the disk. The second "key built in" copy was proved with python on the file text. The original failed every one of these; the fixed file passed every one.
- **Saved data:** still one key, `vextrix.nexus.v1`, same parts, same shapes. Nothing a person already saved is read differently.
- **Leftovers removed:** five unused icons and the comment naming two files that do not exist. The other leftovers were left alone: some are saved fields (`postedAt`) or are harmless, and the "Delete everything" question text was not listed as a problem.
- **Left:** problem 5 (the API key is inside the backup file in plain text): needs Lane's choice, not changed.
- **Checker:** `fleet_check.py`: 1 of 1 script blocks parse clean, 0 tag problems, no id used twice. `fleet_run.py` at 390 and at 1280 x 800: 0 errors, the same as the untouched original (0 and 0).
- **Original kept:** `docs/fleet/history/vextrix-nexus/original/Vextrix-Nexus.html` (commit f76fa61, 2026-11-22).

## Canvas Drop

- **Path:** `canvas-drop.html`
- **Status:** minor problems
- **Read:** all 1057 lines, with the Read tool, in seven pieces. Nothing stepped over. No line is longer than 3000 characters (checked first with python; the script lines are dense, 94,508 characters in 676 lines, and were all read).
- **Script check:** pass. `fleet_check.py canvas-drop.html`: 1 of 1 script blocks parse clean, 0 tag problems, no id used twice. The app finds elements with its own `$("#id")` helper, which the checker does not follow, so ids were checked with a python pass: 128 ids asked for; the 9 not found as plain text are all built at run time (`bS`, `bO`, `lyO` and their value labels by `sliderRow`, `lL0..2` / `lU0..2` by a counter, `v-` plus the view name) and exist.
- **Controls checked:** 56 fixed ones in the page (9 links, 27 buttons, 14 inputs, 2 drop-downs, 1 text box, 2 labels that act as buttons, the drawing canvas) and about 40 kinds built by script (category chips, feed pieces, artist rows, hearts, detail sheet buttons, report reasons, artist preview, edit piece, portfolio, edit page, review lists, confirm sheet, brush / shape / fill / symmetry / color / layers / drawing-menu / saved-drawings sheets), plus 17 key shortcuts (Escape, Up, Down, Enter, Space on a piece, Ctrl+Z, Ctrl+Shift+Z, Ctrl+Y, Ctrl+S, hold Space, B, E, G, I, U, [, ], 0), the mouse wheel, middle/right drag and the two-finger pinch. Every one has working code behind it. One of them ("Back up") cannot do its job on the GitHub page (problem 1), and two tiles are placeholders (problem 2).

### Problems

1. **"Back up" does nothing on the GitHub page** (lines 475 to 479 and 757 to 759, sure): files are saved through `window.claude.use("downloads")`, a helper that only exists when the page is opened inside claude.ai. On the plain GitHub page it is missing, so "Back up" packs the backup and then only shows "Saving files isn't available in this view". No file is made, so "Restore backup" has nothing to restore from. "Export PNG" in Studio (line 1035) falls back to showing the picture with "Press and hold the image, then choose to save or download it", which works on a phone; on a desktop it needs a right-click, which the words do not say. **Fix:** in `saveFile` (line 478/479), when the helper is missing, make a plain browser download: create an `<a>` with `download=name` and `href=URL.createObjectURL(data)`, click it, then revoke the URL. Keep the claude.ai path as it is and keep the picture sheet as the last fallback. This makes both buttons work everywhere and changes no look.
2. **Two "Coming later" tiles in Tools** (lines 348 and 349, sure, needs Lane): "CP3 3D modeler" and "Paint Time Lapse" are greyed tiles that cannot be tapped. Both apps already exist in this repo (`CP3.html`, `paint-lapse.html`, also `lapse-369.html`). **Fix:** Lane's choice: (a) turn the two tiles into links to those pages, or (b) leave them as they are until the tools are joined to Canvas Drop for real. Nothing else depends on them.
3. **The backup does not hold Studio drawings** (line 757/758, possible, needs Lane): the backup takes settings, artists, posts and their pictures. The saved drawings (`drafts` store) are left out, and the page does not say so; the line above the button reads "Everything is saved on this device". Someone who backs up, clears the browser and restores loses every Studio drawing that was not posted. Also the `settings` in the file are written but never read back on restore (line 760 to 765). Marked possible because it may be meant. **Fix:** Lane's choice: (a) add the drawings to the backup and restore (bigger file), or (b) add a few words by the button, for example "Posts and pages only. Studio drawings are not in the backup."
4. **Slow storage start can split the data in two** (line 436, possible): `idbOpen` gives up after 4 seconds and the app starts in memory mode, but if the database then opens late, line 436 still sets `DB.db`. From then on reads and writes go to the real database while the posts on screen point at pictures held in memory, so pictures go blank and new posts mix with the old data. Only on a very slow or busy device; could not be proven by reading alone. **Fix:** in `r.onsuccess` only keep the database when the wait has not already ended: `r.onsuccess=()=>{if(done){r.result.close();return}DB.db=r.result;fin(true)}`.
5. **A hand-typed broken address stops the page** (line 562, possible): `decodeURIComponent(location.hash…)` throws on an address such as `canvas-drop.html#%`. At start the setup screen is already gone by then, so the page shows the bars and an empty middle. No button in the app makes such an address. **Fix:** wrap the decode in try/catch and fall back to "explore".

### Leftovers (no effect for the person using the app)

- Line 659: `studioBlob` is declared and never used; `pendingFromStudio` is set (664, 665, 952) and never read.
- Line 967: `old` is made and never used; the `ST.size=12 … ST.size=save` swap on 969/975 changes nothing the loop reads.
- Line 549: the `else` branch of `seed()` can never run; `seed` is only called as `seed(true)` (line 1049).
- Lines 14 to 16: the `data-theme` colour rules are never used; no code sets `data-theme`. Light and dark still follow the device setting.
- Line 307: the id `pDropTxt` is never used.
- No `console.log`, no commented-out code blocks, no duplicate functions, no "TODO", no lorem ipsum.

### Checked and fine

- Loads: one script block and one style block, both closed. The script sits at the end of the body, after every element. Outside files: Google Fonts only. No path points to this laptop.
- Script order: `route()` reads `ST` (line 566, 662) which is declared later (line 768), and `pushU` reads `lyrRefresh` (declared line 1011). Both only run after the whole script has run (`init()` is the last line), so nothing is read too early.
- Every function called exists. Confirm sheets (`ask`) replace the open sheet and settle their promise once, whichever way they close.
- Saving: `cd-studio` is written (line 922) and read (line 923) with the same name, inside try/catch, and every value is checked for type before use. Database reads at start sit in try/catch (line 1047/1048); settings are checked field by field. The restore reads the file inside try/catch and checks its shape (line 760); restored artists, links and post status are cleaned before use.
- Safety of text: everything typed by a person goes through `esc()` before it is put in the page; links must be `https:` (`safeUrl`); the blur picture must be a real image data address (`safeData`).
- Phone: viewport tag present; the canvas uses pointer events (touch, pen and mouse) with `touch-action:none`; the color square and hue strip use pointer events; buttons are 44 px; safe-area padding; a sideways-phone layout.
- Honest wording: the Review note (line 341) and the share box (line 700) say plainly that this is one device only and that a web link comes later. These are not empty placeholders.
- The home page links it as `canvas-drop.html` (repo `index.html` line 109), same letters.
- The word "brain" is not in the file.
- Tour: none.
- Inside claude.ai versus GitHub: the only host feature used is the downloads helper (line 475). Everything else (feed, posting, portfolio, review, studio, saving in the browser) is plain browser code and works the same on GitHub.

### Checker flags that turned out fine

- "ids asked for: 1": the checker does not follow `$("#id")`; ids were checked by hand as written above.
- Lines 838, 860, 873 and 879 listed under "Leftovers and placeholders": these are the function `toDoc` and its calls; the checker matched the letters "toDo" as a to-do note. They are real code.
- "fixed widths of 480px or more: 4": all four are `min-width` media rules that change the layout on wide screens; none forces a width on a phone.
- "touch events: 0, mouse events: 0": the app uses pointer events (12) and clicks, which cover touch, pen and mouse.
- "JSON.parse on lines 760, 923": both are inside try/catch with a fallback.
- "web hosts named inside scripts: https://www.youtube.com": the owner's sample profile link (line 523), shown as a link pill; nothing is loaded from it.
- "showSaveFilePicker/download links: 0": true, and that is problem 1.

## After the fix (2026-12-23)

- **Status now:** minor problems (same as before; what is left are the two choices for Lane).
- **Fixed (3 of 5; line numbers are the new ones):**
  1. "Back up" and "Export PNG" now save a real file on the plain GitHub page through a plain blob download when the claude.ai helper does not exist (line 478). Inside claude.ai the helper path is unchanged, and the picture sheet and the old message stay as the last fallback. Proven by a test.
  4. Storage that opens after the 4 second wait has ended is now closed and not used (line 436). Proven by reading only.
  5. A broken address such as `#%` no longer stops the page; it opens Explore (line 563). Proven by a test.
- **Leftover removed:** `studioBlob` (line 660).
- **Left, and why:**
  - Problem 2 (two "Coming later" tiles): needs Lane.
  - Problem 3 (backup does not hold Studio drawings): needs Lane.
  - Other leftovers (`pendingFromStudio`, the unused `old` and `ST.size` swap, the `else` branch of `seed()`, the `data-theme` rules, the id `pDropTxt`) are harmless and were left.
- **Checks:** `fleet_check.py`: 1 of 1 script blocks parse clean, 0 tag problems. `fleet_run.py` at phone width and at 1280 x 800: 0 errors on the original, 0 errors on the fixed file.
- **History:** `docs/fleet/history/canvas-drop/` (ORIGINAL.md, original/canvas-drop.html, CHANGELOG.md).

## Lapse 369

- **Path:** `lapse-369.html`
- **Status:** broken (on the plain GitHub page the preview is covered and the video cannot be saved; see problems 1 and 2. Both are small fixes.)
- **Read:** all 679 lines, with the Read tool, in three pieces. Nothing stepped over. No line is longer than 3000 characters (checked first with python).
- **Script check:** pass. `fleet_check.py lapse-369.html`: 1 of 1 script blocks parse clean, 0 tag problems, no id used twice. The app finds elements with its own `$('#id')` helper, which the checker does not follow ("ids asked for: 0"), so every id was checked by hand while reading: all ids the script asks for exist in the page (the four crop sliders `cr0` to `cr3` are built by script and found by `data-cr`).
- **Controls checked:** 42 fixed ones in the page (29 buttons, 4 study links, 7 inputs of which 3 are hidden file pickers, the timeline strip, the tap on the preview) and 9 kinds built by script (3 pattern chips plus the "Custom" status chip, 10 stepper buttons, per-moment jump / −5 / +5 / ✕, 4 shape chips, 2 fit chips, 2 size chips, 4 crop sliders), plus 3 key shortcuts (Space, Left, Right). Every one has working code behind it. On the GitHub page 3 of them are blocked by the cover of problem 1 (the two start-screen buttons and the tap on the preview) and 1 cannot do its job (Save video, problem 2).

### Problems

1. **Things meant to be hidden are not hidden, so a dark "Working…" cover sits on the preview all the time** (lines 27, 31, 33, 65 with 135, 136, 179, 262, 265; sure, by reading; not run in a browser): the page hides things with the `hidden` attribute, but its own CSS gives those same things a `display` value (`#busy`, `#empty` and `#bigplay` are `display:grid`, every `.btn` is `display:inline-flex`). A page's own `display` rule beats the browser's built-in rule for `hidden`, and the only rule the page adds is for `.panel[hidden]` (line 59). What the person gets on the GitHub page:
   - The busy cover (`#busy`, 78% dark, "Working…" and later the last busy words such as "Looking through the recording…") is over the preview from the start and never leaves. The preview can only be seen dimly through it.
   - It lies on top of the start screen, so "Load drawing video" and "Try the demo drawing" there cannot be tapped (the same buttons in the Source tab still work), and tapping the preview to play does nothing.
   - The "Bring in a drawing" words and the big round Play button stay on the picture after a recording is loaded.
   - "Remove" (finished picture), "Cancel" (export) and "Save video" show all the time, even when there is nothing to remove, cancel or save. Pressing them then does nothing.
   - Things that do hide correctly: the tab panels, the pop-up line, the snapshot box, the progress bar and the result player.
   Unclear from the code: whether the claude.ai host adds a rule of its own that hid these when Lane used it there. **Fix:** one CSS line in the style block: `[hidden]{display:none!important}`. Nothing else changes.
2. **"Save video" cannot save on the GitHub page, and the words point the wrong way** (lines 608, 611, 613, 614; sure): saving goes through `window.claude.use('downloads')`, which only exists inside claude.ai. On the GitHub page it is missing, so after an export the page says "Saving files is not available in this view. Open this page in Claude on the web or in the Claude app to save it." and the button only repeats that. The finished video does play in the page; on a desktop the player's own menu may offer a download, on a phone there is no sure way to get the file. **Fix:** when the helper is missing (`dl===null`), let "Save video" do a plain browser download: an `<a>` with `download="lapse369-<stamp>.<ext>"` and `href=outURL`, clicked by script; and drop the "open in Claude" line in that case. The claude.ai path stays as it is.
3. **The settings stay live while a video is being exported** (lines 573, 599 to 610, possible): each frame of the export reads the plan, the look settings and the loaded recording as they are at that moment. If the person changes a number, adds or removes a moment, presses "Find slow moments", changes the crop or loads another recording while the export runs (it can take minutes), the rest of the video is built from the new settings and the file comes out mixed or with the wrong length. Just switching tabs is safe. Marked possible because it needs the person to change something mid-export. **Fix:** at the start of `doExport` set `inert` on the four other panels and the Source buttons, and take it off in the `finally` on line 610.
4. **After loading, the big Play button does not come up and the small one can show the wrong icon** (line 442, sure, small; seen only once problem 1 is fixed): `setSource` sets `playing=false` by hand and never calls `setPlaying(false)`, which is the only place that shows the big Play button and resets the Play/Pause icon. So after a load the big button stays away until the first pause, and if a load happens while the old one was playing the small button keeps showing "pause" although nothing plays. One tap puts it right. **Fix:** in `setSource`, replace `playing=false` with a call to `setPlaying(false)` after `S.src=s`.
5. **"Export video" does nothing and says nothing when no recording is loaded** (line 600, sure, small): the other buttons say "Load a recording first." **Fix:** in the `#go` handler, show the same line when `S.src` is empty.
6. **Colours need a newer browser** (line 12, possible): every colour is set with the CSS `light-dark()` function, which older browsers do not know (roughly: Chrome and Edge before 123, iPhone Safari before 17.5). There the page falls back to plain default colours: no card or page background, default text colour, flat buttons. It still works. Could not be proven here without such a browser. **Fix:** add an `@supports not (color:light-dark(#000,#fff))` block that sets the same variables to the light values, with a `prefers-color-scheme:dark` block for the dark ones.
7. **Saved settings are not shape-checked** (line 299, possible, very unlikely): the saved text is parsed inside try/catch, but if the stored `look.crop` were ever not a list, line 299 would throw and the whole page would stop. The app itself always writes a list, so this needs damaged storage. **Fix:** use the saved crop only when `Array.isArray(...)` and its length is 4.

### Leftovers (no effect for the person using the app)

- Line 384: the helper `once` is defined and never used.
- Line 674: `window.__lapse` is a test hook left in the page.
- Line 13: the `data-theme` rules are never used; no code sets `data-theme`.
- Lines 106 and 107: CSS for `details` and `summary`, and `select` in line 16, but the page has none of these.
- Line 345: `cropRect(src,img)` never uses its second input.
- Lines 387, 395: the temporary addresses made for loaded videos and pictures are never released; they go when the page is closed.
- No `console.log`, no commented-out code, no duplicate functions, no "TODO", "coming soon" or empty tab.

### Checked and fine

- Loads: one script block and one style block, both closed; the script is at the end of the body, after every element. Outside files: Google Fonts only. No path points to this laptop.
- The four study links (lines 199 to 202) were opened once from here: the Stanford PDF (Fei-Fei and others, 2007), the arXiv page (an eye-tracking study of people looking at paintings, 2016) and the PMC article (Carbon, 2017, with the 17 s and 25 s figures) all answer and match what the page says. The University of Arizona page refused an automatic visit (error 403), so it could not be confirmed here; it may still open in a normal browser.
- Every function called exists. Names are all declared before they are used at run time.
- The plan maths was traced: moments that overlap are pushed back to follow each other, short gaps play at the slow-moment speed instead of a fast run, and each fast run's top speed is set so the run takes exactly the "Fast run" time.
- The MP4 writer (lines 542 to 571) was read box by box (ftyp, moov, mvhd, trak, tkhd, mdia, mdhd, hdlr, minf, vmhd, dinf, stbl, stsd with avc1 and avcC, stts, stss, stsc, stsz, stco, mdat): sizes, order and the offset to the video data are right; width and height are always even. If the encoder gives no setup data or frames come out of order, it falls back to canvas recording.
- Cancel works in both export paths. A second export cannot start while one runs.
- Saving: `lapse369.v1` is written (line 300) and read (line 298) with the same name; the read has try/catch and defaults; missing fields fall back to the built-in values. The second `JSON.parse` (line 656) reads undo text the page made itself.
- Text from file names goes through `esc()` before it is put in the page; the corner text is only drawn on the canvas.
- Phone: viewport tag; the strip uses pointer events with `touch-action:none`; all buttons are at least 44 px; cards fall to one column.
- Inside claude.ai versus GitHub: the only host feature is the downloads helper (line 611). Loading, planning, preview and export are plain browser code.
- The home page links it as `lapse-369.html` (repo `index.html` line 111), same letters.
- The word "brain" is not in the file.
- Tour: none.

### Checker flags that turned out fine

- "ids asked for: 0": the checker does not follow `$('#id')`; ids were checked by hand.
- "Saving: written `l:KEY`, read `l:KEY`": the checker saw the variable name. The real key is `lapse369.v1` (line 296).
- "touch events: 0, mouse events: 0": the strip uses pointer events; everything else is `onclick`, which covers touch and mouse.
- "addEventListener calls: 4; .onclick= style: 43": handlers are set with `.onclick`, `.onchange`, `.oninput` and `.onpointer…`; all were traced.
- "JSON.parse on lines 298, 656": 298 has try/catch and a default (but see problem 7 for the shape); 656 parses the page's own undo text.
- "@media rules: 1": the layout uses auto-fit grids and `min()` sizes instead of media rules; nothing has a fixed width.

## After the fix (2026-12-23)

- **Status now:** clean.
- **Fixed (all 7 problems; line numbers are the new ones):**
  1. Hidden things are hidden again: `[hidden]{display:none!important}` (line 60). Tested: with no source, `#busy`, `#bigplay`, "Remove", "Cancel" and "Save video" all have `display:none`; before the fix they were `grid` / `flex`.
  2. "Save video" works on the plain page: when the Claude helper is not there at all, it clicks a plain blob link with a `download` name and says "Download started." (lines 614, 617, 619). Tested on a temp copy with no host: one link click, address starts `blob:`, name `lapse369-20261223-0600.mp4`, no error, link removed afterwards. The untouched original in the same test made no click and showed the "open in Claude" line. Inside Claude the helper path is unchanged (if the helper is there but refuses, the old message still shows).
  3. The Source, Rhythm, Slow moments and Look panels are locked (`inert`) during an export and unlocked after (lines 608, 616). Tested: locked right after the export starts, unlocked after a cancelled export.
  4. `setSource` calls `setPlaying(false)` (line 450). Tested: the big Play button shows after loading the demo.
  5. "Export video" with nothing loaded says "Load a recording first." (line 675). Tested.
  6. Fallback colours for browsers without `light-dark()` (lines 118 to 123). Proven by reading only; no old browser here to try it on. Newer browsers skip the block.
  7. A damaged saved crop no longer stops the page (line 306). Tested: with a bad saved crop the original threw "is not iterable" at line 299 and the page stopped; the fixed page loads with 0 errors.
- **Leftover removed:** the unused helper `once`.
- **Left, and why:** the `window.__lapse` test hook, the unused `data-theme` / `details` / `summary` / `select` style rules, the unused second input of `cropRect`, and the unreleased temporary addresses: harmless, and not sure enough to remove. Nothing needs Lane.
- **Not tested:** a real export to the end and a real file landing in Downloads (the no-window browser cannot do that), and the save inside Claude (code path unchanged).
- **Checks:** `fleet_check.py`: 1 of 1 script blocks parse clean, 0 tag problems, no id used twice. `fleet_run.py` at 390 and 1280: 0 errors, same as the original (0 and 0). The original's first words on screen included "Working…"; the fixed page's do not.

## Paint Lapse

- **Path:** `paint-lapse.html`
- **Status:** minor problems
- **Read:** 3015 lines in the file. Read with the Read tool: lines 1 to 420 and 2176 to 3015 (1260 lines: all of the page, all of the CSS and all 828 lines of the app's own script). Stepped over: lines 421 to 2175 (1755 lines), which are the middle of the embedded mp4-muxer 5.2.2 library (script block 1, lines 278 to 2183). It is not minified, so to be sure it is the plain library and was not changed, the block was compared line by line with the public mp4-muxer 5.2.2 build (fetched once to the temp folder, then deleted): it is identical except for the one-line licence banner added at line 278. No line is longer than 3000 characters (checked first with python).
- **Script check:** pass. `fleet_check.py paint-lapse.html`: 2 of 2 script blocks parse clean, 0 tag problems, 0 ids asked for but missing (29 asked, 39 defined), no id used twice.
- **Controls checked:** 18 fixed ones in the page (3 buttons, 1 download link, 12 inputs: speed number, speed slider, 3 shape choices, 4 piece-length choices, 3 tick boxes; 2 fold-outs) and 6 speed buttons built by script, plus the Enter key in the speed box and the result player's own controls. Every one has working code behind it. "Shape" has no effect at Real time (problem 3).

### Problems

1. **Two recordings started in the same minute overwrite each other** (lines 2275 to 2278, 2457, 2458, 2795; sure): file names are built from the date and the hour and minute only, and the piece counter starts again at 001 for every recording. Record a short test, stop, press "Record another" inside the same clock minute, and the new recording is written over the first file with no warning. **Fix:** add the seconds to `stamp()` (line 2277), so every recording gets its own name.
2. **Choosing "Real time" in the middle of a time-lapse shows words that are not true** (lines 2380 to 2385 and 2400 to 2405, sure, small): the code comment says crossing into real time would need the other recording engine, but line 2384 lets the speed go to 1 anyway. The frame grabber then carries on at 1× with no sound, while the line under the slider says sound is being recorded with the browser's own recorder, and the badge says "Recording at real time". **Fix:** on line 2384 keep the speed at 2 or more when a time-lapse is running (`speed = wasOne ? clampSpeed(Math.max(2, x)) : Math.max(2, speed)`), and show a status line like the one on line 2377: "Real time can only be chosen before you start."
3. **"Shape" does nothing at Real time, and the page does not say so** (lines 2557, 2581 to 2587, 217; sure, small): Square and Vertical 9:16 are only used by the time-lapse engine. At Real time the browser's recorder saves the picture as captured. The other two options are marked "(time-lapse only)"; Shape is not. **Fix:** change the legend on line 217 to "Shape (time-lapse only)".
4. **The steps name buttons that read differently on the page** (lines 244, 251, 254 with 2441, 2447; sure, small): step 5 says "press Stop and make MP4", but the button reads "Stop and save" (line 2447 replaces the first label before it is ever shown). Step 2 says "Press Start recording and choose a folder", but at that point the button reads "Choose a folder". **Fix:** change the two step lines to the labels the buttons really show (or change line 2447 to "Stop and make MP4"). Words only.
5. **A full drive does not end the recording, though the help text says it does** (lines 271, 1475, 2535 to 2545, 2708 to 2731; possible): at Real time a failed write is logged and remembered in `failure`, but nothing looks at `failure` until Stop is pressed, so the recording carries on with nothing being saved. In a time-lapse the library's file writes are not checked at all until the piece is closed. The Session log does show the error at Real time. Marked possible because what the browser does on a full drive could not be tried here. **Fix:** in `checkHealth` (line 2709) add `if (failure) { setStatus('Saving stopped: ' + (failure.message || failure), true); finish(); return; }`. This covers Real time; for time-lapse the same check catches encoder errors, and a drive error still shows when the piece closes.
6. **Pressing Stop at the very moment a new piece starts at Real time can leave an empty last file** (lines 2517 to 2525, 2719, 2870 to 2891; possible): at Real time the change to a new piece is started by the 15-second watchdog and is not waited for. If Stop lands inside that short change, the closing code and the piece change run together; a new empty file can be opened after the stream has stopped, and the result player then shows that empty file. The earlier pieces are fine. Needs exact timing, so marked possible. **Fix:** at the top of `finish`, after setting the state, wait while `rolling` is true (for example a short loop with `await new Promise(r => setTimeout(r, 50))`).
7. **If a browser only has the single-file save picker, every new piece would overwrite the one before** (lines 2244, 2462 to 2464, 2674, 2794, 3004 to 3007; possible): in "file" mode all pieces use the same file, and the piece-length choice is only switched off in "memory" mode. After the first piece length (1 hour by default) the file would be opened again and start from empty. Edge and Chrome on a computer have the folder picker, so today this mode is not reached; no browser is known that has one picker without the other. **Fix:** line 2794: `segmentMs = mode === 'folder' ? getSegment() : 0;` and grey out the piece-length choices when `mode !== 'folder'` (line 3004).

### Leftovers (no effect for the person using the app)

- Line 2912: one `console.error` in the save-failed path. It only fires on a real error.
- Lines 244 and 181: the first labels "Stop and make MP4" and "Download MP4" are replaced by script before they are shown.
- No `console.log`, no commented-out code blocks, no duplicate functions, no unused variables found in the app script, no "TODO", "coming soon" or empty part.

### Checked and fine

- Loads: two script blocks and one style block, all closed; scripts are at the end of the body. Outside files: Google Fonts only. No path points to this laptop ("C:\Videos" in the help text is advice for the person, not a path the page opens).
- No `window.claude` or `window.storage`: nothing here depends on claude.ai. Screen sharing, the folder picker, the video encoder and the browser recorder are plain Edge / Chrome features, and the GitHub page is https, which they need.
- Every function called exists; every element the script asks for exists (the checker's id helper check agrees: 29 asked, none missing).
- Start: first press picks the folder, second press picks the window; cancelling either gives a clear line and leaves the app ready. An unsaved video is protected by a "start a new recording?" question and by the browser's leave-page question.
- Time-lapse path traced: frames are read one at a time; frames that come too early are dropped; short gaps are padded, long ones counted as skipped; still frames are skipped when the box is ticked; a new piece closes the old encoder and file before the next opens; the 3-second hold is added at the end; Stop waits for the reader to finish before closing.
- Real-time path traced: data is written in order through one queue; Pause and Resume reach the recorder; the watchdog ends the recording if sharing stops or the recorder stops by itself.
- Saving: sessionStorage `paint-lapse` is written (line 2291) and read (line 2300) with the same name; the read has try/catch and checks the shape before use; the write is inside try/catch because storage can be off for local files.
- Text put in the page from file and folder names uses `textContent`.
- Phone: viewport tag; one column under 920 px; the page tells phone users it needs a computer, and the main button is greyed out.
- The home page links it as `paint-lapse.html` (repo `index.html` line 112), same letters.
- The word "brain" is not in the file.
- Tour: none.

### Checker flags that turned out fine

- "controls whose id never appears in any inline script: 7" (`shSource`, `shSquare`, `shVertical`, `seg15`, `seg30`, `seg60`, `seg0`): they are read by name, with `input[name="shape"]:checked` (line 2260) and `input[name="seg"]:checked` (line 2261), and greyed out by name on line 3005.
- "links that go nowhere: line 181 `<a id="download" href="#">`": it is inside the hidden result box and gets its real address and file name in `showResult` (lines 2929 to 2931) before it is shown.
- "web hosts named inside scripts: github.com, stackoverflow.com, wiki.multimedia.cx": comments inside the mp4-muxer library; nothing is loaded from them.
- "touch events: 0, pointer events: 0, mouse events: 0": everything is buttons, radio choices, tick boxes and two range/number inputs, all on `click`, `input` and `change`.
- "JSON.parse on line 2300": inside try/catch with a null default.
- "console.error: 1": line 2912, error path only.
- "showSaveFilePicker/download links: 3": the single-file picker (line 2739), and the download link's address and name (lines 2929, 2930).

## After the fix (2026-12-23)

- **Status now:** clean.
- **Fixed (all 7 problems; line numbers are the new ones):**
  1. File names now carry the seconds (line 2277). Tested: stamp reads `2026-12-23-060440`; the original gave `2026-12-23-0604`.
  2. "Real time" cannot be chosen in the middle of a time-lapse: the speed stays at 2× or more and the status says "Real time can only be chosen before you start." (lines 2384, 2385). Tested on a temp copy: speed 2, badge "Recording at 2×"; the original went to 1 with "Recording at real time" and the sound words.
  3. Label reads "Shape (time-lapse only)" (line 217).
  4. Step 2 says "Press Choose a folder and pick a folder…", step 5 says "Come back and press Stop and save." (lines 251, 254).
  5. A noted save error ends the recording at the next 15-second health check (line 2718). Tested on a temp copy: with an error noted the check calls Stop once; without one it does not; the original never did.
  6. Stop waits for a piece change that is under way (line 2882). Proven by reading only; needs a real screen share to try.
  7. Pieces are only used in folder mode (line 2796) and the piece-length choices are greyed out otherwise (line 3007). Tested on a temp copy with the folder picker taken away: all four choices greyed out; in the original they were not.
- **Left, and why:** the `console.error` in the save-failed path and the first HTML button labels (harmless leftovers). Nothing needs Lane.
- **Not tested:** a real recording (the no-window browser cannot share a screen), so fixes 5, 6 and 7 were not seen on a real drive.
- **Checks:** `fleet_check.py`: 2 of 2 script blocks parse clean, 0 tag problems, 0 ids missing (29 asked, 39 defined), no id used twice. `fleet_run.py` at 390 and 1280: 0 errors, same as the original (0 and 0).

## Photo Bench

- **Path:** `Photo-bench.html`
- **Status:** broken (on the plain GitHub page nothing can be saved out: no photo, no video. Editing itself works.)
- **Read:** 773 of 774 lines read with the Read tool (lines 1 to 196 and 198 to 774). Line 197 was stepped over: it is one statement, `const SEED="data:image/jpeg;base64,...";`, 439,501 characters long. A python check showed it is nothing but base64 picture data from the first quote to the last: a JPEG of 329,596 bytes, 1200 wide by 1600 tall, starting with the JPEG start mark and ending with the JPEG end mark. It is the built-in "Dusk sky" sample photo. It is not a library and holds no code.
- **Script check:** pass. `fleet_check.py Photo-bench.html`: 1 of 1 script blocks parse clean, 0 tag problems, 0 ids asked for but missing, no inline handlers.
- **Controls checked:** 104. That is 64 buttons and 10 inputs in the page, 12 Adjust sliders and 7 look buttons built by script, 3 kinds of built lists (photo strip thumbnails, group chips, merge chips), 4 keys (Esc, Left, Right, Space in Cinema) and 4 gestures (drag or tap on the photo, swipe or tap in Cinema, drop, paste). Every one has real code behind it. On the plain GitHub page 97 work: Download and the two Save video buttons never appear, and the 4 Clip length buttons have nothing to act on (problem 1).

### Host features (claude.ai only)

- The app uses one: `window.claude.use('downloads')` (line 562). It waits up to 3 seconds for it (line 561).
- Inside claude.ai: Download (line 559), Save video in Flicker (line 532) and Save video in Cinema (line 729) appear and save through the host's save prompt.
- On the plain GitHub page: `window.claude` does not exist, so `dl` stays empty, and line 563 keeps all three buttons hidden for good. `saveFile` (line 556) also does nothing without it.
- Everything else works the same on GitHub: adding photos, all seven tabs, Cinema, and keeping work between visits (that part uses the browser's own IndexedDB, not `window.storage`).
- No visible text promises a download, so no promise is broken. The feature is simply missing.

### Problems

1. **Nothing can be saved out on the GitHub page** (lines 556 to 563, sure): Download, Save video (Flicker) and Save video (Cinema) only show when the claude.ai downloads helper is there. On GitHub they stay hidden, so an edited photo, a merge or a video can never leave the page. The Clip length buttons (line 165) still show but only feed the hidden Save video. **Fix:** in the start-up block at line 561 to 563, when `window.claude.use` is not found, set `dl` to a small stand-in with the same `save({filename,data})` shape that makes a blob link with the `download` attribute, clicks it, and answers `{status:'saved'}`. All three buttons then appear and work, and nothing changes inside claude.ai.
2. **Crop frame can be missing, or left on the picture, after a tab change** (lines 620 to 626, sure when the panel height does not change): pressing a tab does not redraw the photo. The redraw only happens because the panel under the photo changes height (line 626). When two panels are the same height (both at the 34% height limit, as on a phone held sideways or a short window), nothing redraws. Then opening Crop shows no frame until the photo is dragged, and leaving Crop leaves the dark frame painted on the photo until the next change. **Fix:** add `draw();` at the end of the tab click code on line 625.
3. **A locked crop shape can be dragged out of shape at the photo edge** (lines 436 to 438 with 418 to 419, sure): with Square, 4:5, 9:16, 16:9 or Original chosen, dragging a corner outward past the edge makes the height hit its limit while the width keeps growing. Traced: Square on a 4:3 photo starts 0.75 wide and full height; drag the corner 0.1 wider and the frame is 0.85 wide and still full height, no longer square. **Fix:** on line 437, when the new height or width would go past the photo edge, shrink both together so the shape is kept, before `clampCrop`.
4. **Undo does not put the crop shape button back** (line 474, sure): `stateOf` records `ar` (the shape), but a photo that never had a shape has no `ar`, and the saved copy drops it. After Square then Undo, the crop goes back but Square stays lit and the next corner drag is still locked square. **Fix:** on line 474 write `ar:p.ar||'free'`.
5. **"Copy edits to all" and "Put on all photos" are not saved until something else changes** (lines 470 and 485, sure): both change the other photos but do not start the save timer. If the page is closed right after, those changes are gone on the next visit. Any later edit saves them. **Fix:** add `saveSoon();` to both lines.
6. **Dragging a thumbnail to reorder may not work by finger** (lines 349 to 361, CSS line 64, possible, needs Lane): the strip scrolls sideways by touch. When a finger drags a thumbnail, the browser is free to take the move as a scroll and send `pointercancel`, which line 361 treats as "drag ended". The strip's label says "press and drag to reorder". With a mouse it works. Could not be proven without a phone. **Fix:** Lane's choice, because both ways change how the strip feels: (a) `touch-action:none` on the thumbnails, so a finger drag always reorders but the strip no longer scrolls by swiping on thumbnails, or (b) a short press-and-hold before a drag starts, so a quick swipe still scrolls.
7. **Turn 90° does not turn the crop with the photo** (line 383 with 289 to 293, possible): the crop is kept as fractions of the picture as it is shown. After a crop, pressing Turn 90° (or moving Straighten) keeps the same fractions on the turned picture, so the frame lands on a different part of the photo. **Fix:** in the Turn 90° code, turn the crop box by the same quarter turn (new x = 1 - y - h, new y = x, swap w and h).
8. **"Use this crop on all" with no crop clears every other photo's crop** (lines 458 and 624, possible): opening the Crop tab gives a photo a full-frame crop (line 624), so the "Set a crop first" message on line 458 can never show. Pressing the button on an uncropped photo replaces every other photo's crop with the full frame and says "Crop used on all photos". **Fix:** on line 458 also treat a full-frame crop (x 0, y 0, w 1, h 1) as "no crop" and show "Set a crop first".
9. **Space right after opening Cinema presses Exit** (lines 667 and 686, possible): opening Cinema puts the keyboard focus on Exit. Space is meant to play or pause, but line 686 skips it when a button has focus, so the browser presses Exit and Cinema closes. After a click on the picture, Space works as meant. **Fix:** on line 667 focus `cPlay` instead of `cExit`.
10. **The file is wrapped in a second page shell** (line 1 and lines 772 to 774, sure, harmless today): line 1 is a full `<!doctype html><html><head>...<body>` from the claude.ai export, and line 2 starts the real page with its own doctype, `<html>`, `<head>` and `<body>`. The end has `</body></html>` twice. Browsers repair this and the page loads, but it is not well-formed HTML. **Fix:** remove the line 1 shell and the last `</body></html>` on line 774. The inner page already has its own charset, viewport, `[hidden]` rule and safe-area padding.

### Leftovers (no effect for the person using the app)

- Lines 16 and 18: the `data-theme` color rules are never used; no code sets `data-theme`. Dark and light still follow the device (line 15).
- Line 38: the empty-bench message has a "clickable" hand cursor but no click code. The file picker inside it does work.
- Line 519: `typeof cineSpeed==='function'` is always true.
- Line 681: `swipe.t` is stored and never read.
- Lines 222 to 224 and 481: `p.nodes`, `p.web`, `p.sym` are an older saved format, still read so old sessions open. Keep.
- No `console.log`, no commented-out code, no duplicate functions, no "TODO" or "coming soon", no empty tabs.

### Checked and fine

- Loads: one script block, two style blocks, all closed. Outside files: only the Google Fonts link (lines 8 and 9). No path points at this laptop. The home page links `Photo-bench.html` with the same upper/lower case (repo `index.html` line 113).
- Script errors: every function called exists. The script is at the end of the page, after every element it uses. Ids built at run time (`s-` + slider name, `o-` + slider name, `p-` + tab name) all exist: the 12 Adjust sliders are built on lines 376 to 382 before anything reads them.
- Saving: no localStorage. IndexedDB `photobench` / `session` / `v1` is written by `saveNow` (line 743) and read by `restore` (line 749). Both are wrapped in try/catch, a missing or damaged record falls back to the sample photo, and a photo that cannot be decoded is skipped.
- The two `JSON.parse` calls (lines 474 and 481) only read text the app has just made with `JSON.stringify`.
- Phone: viewport tag present, pointer events on the photo, the strip and Cinema, `touch-action:none` on the photo while Crop, Nodes or Text is open and on Cinema, 16px text box (no zoom jump), no fixed widths.
- Full screen is asked for only if the browser has it (line 664), so Cinema still opens as a full-page layer on an iPhone.
- HEIC photos that the browser cannot open give the message "could not be opened" (line 576) and the rest still load.
- The word "brain" appears nowhere.

### Checker flags that turned out fine

- "key names tested in code: declined, rate_limited": these are error codes from the save helper (line 558), not keys.
- "fetch( calls: 1": line 597, only used when a picture link from another site is dropped on the page. It is not an API call.
- "JSON.parse on lines 474, 481": see above, safe.
- "written (setItem): none": correct, the app keeps its work in IndexedDB instead.
- "id helper found": the checker followed `$('id')` and found 0 missing; the run-time ids were checked by reading.

## After the fix (2026-12-23)

- **Status now:** minor problems (was broken). Saving out works on the plain GitHub page. One item waits for Lane.
- **Fixed (9 of 10; line numbers are the new ones, one less than above because old line 1 is gone):**
  1. Download and both Save video buttons now work on the GitHub page through a plain blob download when the claude.ai helper is missing (lines 563 to 565). Inside claude.ai the helper is used as before.
  2. A tab press redraws the photo, so the crop frame shows and clears as it should (line 628).
  3. A locked crop shape keeps its shape at the photo edge and at the smallest size (lines 436 to 438).
  4. Undo puts the crop shape button back (line 475).
  5. "Copy edits to all" and "Put on all photos" are saved right away (lines 486 and 471).
  7. Turn 90° turns the crop with the photo (lines 382 to 383). Proven by a test: before, the picture after the turn differed from the same area turned; after, it matches.
  8. "Use this crop on all" with only a full frame and the Free shape now says "Set a crop first" and changes nothing (line 459). Proven by a test.
  9. Cinema opens with the focus on Pause/Play, so Space plays or pauses (line 670). Proven by reading and a focus test.
  10. The second page shell is gone (old line 1 and the doubled ending).
- **Leftover removed:** `swipe.t` (line 684).
- **Left, and why:**
  - Problem 6 (thumbnail reorder by finger): needs Lane.
  - Straighten still does not move the crop (part of problem 7's note; the report's fix covers Turn 90° only).
  - Other leftovers (the `data-theme` rules, the hand cursor on the empty message, the `typeof cineSpeed` check, the old saved-format reading) are harmless and were left.
  - Problem 10 could not be looked at on a phone with a notch. The removed shell added notch padding a second time; the page's own notch padding is kept.
- **Checks:** `fleet_check.py`: 1 of 1 script blocks parse clean, 0 tag problems, 0 missing ids. `fleet_run.py` at phone width and at 1280 x 800: 0 errors on the original, 0 errors on the fixed file. On the fixed file "Download" shows on the plain page.
- **History:** `docs/fleet/history/photo-bench/` (ORIGINAL.md, original/Photo-bench.html, CHANGELOG.md).

## Analyzer

- **Path:** `Analyzer.html`
- **Status:** minor problems
- **Read:** all 2,227 lines, with the Read tool. Nothing stepped over. Lines 528 to 1006 are not code the page runs: they are the Python script `data_analyzer.py` kept as text for the Python tab. They were read too, and the text was copied to a temp folder and run with Python 3.12 to check it (it parses, the sample run works, the rhythm run works); the temp files were deleted.
- **Script check:** pass. `fleet_check.py Analyzer.html`: 1 of 1 script blocks parse clean (the second block is `type=text/plain`, data), 0 tag problems, no inline handlers, no duplicate ids.
- **Controls checked:** 134. In the page: 7 tab links, 49 buttons, 26 inputs, 17 drop-down lists, 1 text area, 5 fold-out boxes. Built by script: 10 kinds (sheet cells, the dashed add row and column, column headings, row headings, outlier chips, group table headings, saved-line tick box, Edit and Delete, ranked pair rows). 3 touch and mouse surfaces (2D grid, correlation grid, 3D view). 16 key actions (4 arrows, Tab, Enter, F2, Delete/Backspace, Ctrl+Z, type-to-edit, 4 editor keys, Esc for the tutorial, paste). Every one has real code behind it. 2 do not do what their label says on the plain GitHub page (problem 1), and Undo cannot do what three messages promise (problem 2).

### Host features (claude.ai only)

- The app uses one: `window.claude.use('downloads')` (line 1609). It does not use `window.storage`; saving is plain localStorage.
- Inside claude.ai: "Download table .csv" and "Download kept rows .csv" save a file through the host's save prompt.
- On the plain GitHub page: `window.claude` does not exist, so both buttons copy the CSV text to the clipboard and say "Downloads are not available here, so the CSV was copied instead. Paste it into a text file named …" (line 1613). No file is saved.
- Everything else works the same on GitHub. Line 4 (`claude:viewport-fit-sides`) and the `data-theme` hooks (lines 20, 25, 1645) are host leftovers with no effect.

### Problems

1. **The two Download buttons do not download on the GitHub page** (lines 1609 to 1618, sure): the buttons say "Download table .csv" and "Download kept rows .csv". The Python tab (line 493) and the tutorial (lines 2182 and 2195) tell the person to save the table with them. On GitHub they only copy the text and ask the person to make the file by hand, which is hard on a phone. **Fix:** at line 1609, when `window.claude.use` is not there, use a small stand-in with the same `save({filename,data})` shape that makes a blob link with the `download` attribute and clicks it. Nothing changes inside claude.ai, and the copy fallback stays for when that fails.
2. **"Undo brings the old one back" is not true, and a replaced table is lost** (line 1595, with 1600, 1602, 1606 and 1972 to 1973, sure): Open CSV file, Replace table, New empty table and Send landings to Table all take a snapshot for Undo and then call `loadTable`, which empties the undo list (`UNDO.length=0`). Undo then says "Nothing to undo." Two messages promise the opposite: "Started a new empty table. Undo brings the old one back." (line 1606) and "Undo brings your old table back." (line 1973). The four example buttons replace the table the same way. The old table is also overwritten in the saved copy about 0.7 seconds later. **Fix:** in `loadTable`, empty the undo list first and then put one snapshot of the old table on it (and drop the `snap()` calls just before the four `loadTable` calls). One Undo then brings the old table back after any replace.
3. **"Start the tutorial" replaces the person's own table without asking** (line 2208, sure): if the table has no column named "views", the tutorial loads the Video stats example over it. Because of problem 2 it cannot be undone, and the saved copy is overwritten. **Fix:** the fix for problem 2 makes it undoable; also show the line "Loaded the Video stats example. Undo brings your table back." in `#ioMsg` when this happens.
4. **Cutoff, keep-rows mode and main column are not saved when changed** (lines 1556, 1558 to 1561, 1632, sure): these are part of what `uda2` stores, but `save()` only runs after a table change (line 1555) or a column rename (line 1525). Change the cutoff, close the page, come back: the old cutoff is there. **Fix:** call `save()` at the end of `setFilter` (line 1556) and in the slider code on line 1560.
5. **The rhythm command fails in Python when the first step is negative** (line 2158 and 2159, sure, tested): the command is written as `--rhythm "-2,3"`. Python's argument reader takes a value that starts with a minus as a new flag and stops with "argument --rhythm: expected one argument". Run in Python 3.12 to confirm. `--rhythm="-2,3"` works. **Fix:** write `--rhythm="…"` (with the equals sign) on lines 2158 and 2159.
6. **The Groups and Over time command comes out broken when the main column's name has a space** (lines 1414 and 1415, sure): the code swaps the column in the command with a pattern that stops at the first space. With a main column called `total views` and a different Measure picked, `--column "total views"` becomes `--column likes views"`, which will not run. **Fix:** use the pattern `/--column (?:"[^"]*"|\S+)/` on both lines.
7. **"Update line" can show when no line is being edited** (lines 1814 and 1818 to 1819, sure): after editing a saved line, pressing "New rhythm" empties the steps, and `renderEditor` returns on line 1814 before it hides the Update button. The button stays, still reading "Update line N", and does nothing when pressed, until a step is typed. **Fix:** move lines 1818 and 1819 above the early return on line 1814.
8. **Insert row adds a row that cannot be seen while a search or row filter is on** (line 1518, sure): the "+ row" buttons clear the search box and the show-rows list first (line 1506), but Insert row does not. A new blank row never matches a search and is hidden by "Only kept rows" and "Only dropped rows", so nothing seems to happen. **Fix:** clear the search and the show-rows list in Insert row the same way line 1506 does.
9. **The "compare lines" command uses one start for every line** (line 2159, sure for lines with different starts): the app compares saved lines each with its own Start and Start mode, but the command has no `--start` or `--start-mode`, so Python treats all of them as start 0, mode 0. If any of the first three saved lines starts elsewhere, Python prints different shared counts than the app. It also uses only the first three saved lines without saying so. **Fix:** when the lines share one start and mode, add `--start` and `--start-mode` to the command; when they differ, add a comment line above the command saying the script uses one start for all lines.
10. **Choices in "Make a new column" can snap back before Add is pressed** (lines 1540 and 1586, possible): the two column lists have no change code; their choice is only read when Add column is pressed. Any redraw in between (window resize, phone turned, light/dark switch) refills both lists from the stored choice and the person's pick is lost. **Fix:** add change code that stores the pick in `S.nc.a` and `S.nc.b`, as the other lists do.
11. **A very large file may fail to open with no message** (lines 1054, 1203, 1498 and 1604, possible): `Math.max(...rows.map(…))` and `Math.min(...all)` hand every row to one function call. Browsers have a limit on that (roughly 100,000 and up); past it the call throws, and nothing in the file-open code catches it, so the page just does nothing. Could not be proven without a browser run. **Fix:** replace those four spread calls with a plain loop.
12. **When the clipboard is blocked on the Python tab, the fallback text goes to a box on another tab** (lines 1610, 1620 and 1621, possible): the fallback puts the text in the paste box and says "the text is selected in the paste box. Copy it from there." That box is on the Table tab, which is hidden while the Python tab is open, and anything the person had in the box is overwritten. Only happens where the browser refuses clipboard writes. **Fix:** on failure from the Python tab, select the text in the `#pyCmd` or `#pySrc` block instead.

### Leftovers (no effect for the person using the app)

- Lines 20, 25 to 29 and 1645: `data-theme` colors and watcher; no code or control sets `data-theme`. Dark and light still follow the device.
- Line 4: the `claude:viewport-fit-sides` meta tag does nothing outside claude.ai.
- Line 1342: `f.r>0?'When':'When'` gives the same word both ways.
- Line 1825: `if(!RY.draft.name){RY.lines[RY.sel].name='';}` changes nothing.
- Line 1949: a half-finished comment.
- Line 464: the `#rhLandMsg` status line is never written to.
- Tutorial flags that are set and never read: `main`, `mode`, `cmpcol`, `paste`, `rename`, `file`, `sample_…`, `dl`, `rhEdit`, `rhSave`, `rh3dOpen`.
- No `console.log`, no commented-out code blocks, no duplicate functions, no "TODO" or "coming soon", no empty tabs.

### Checked and fine

- Loads: one page, one head, one body, all tags closed. Outside files: Google Fonts (lines 5 to 7) and three.js r128 from cdnjs (line 2068, a real address, loaded only when 3D is opened, with a clear message and a retry if it fails). No path points at this laptop. The home page links `Analyzer.html` with the same upper/lower case (repo `index.html` line 117).
- Script errors: every function called exists; the script is at the end of the page; `timeBodyHTML` is set (line 2215) before the Over time tab can need it; a python pass over the script found 185 ids asked for with `$('#id')` or by name (the 6 chart canvases included) and every one is in the page.
- Saving: `uda2` is written on line 1633 and read on line 2218 inside try/catch, with checks that the columns and rows are lists; a missing or damaged value falls back to the Video stats example. `uda2-rhythms` is written on line 1771 and read on line 1772 inside try/catch, each line is cleaned, and a missing or damaged value falls back to the four example lines.
- Text typed by the person (cell values, column names, line names) is escaped with `esc()` or set with `textContent` everywhere it is shown.
- The Python text matches the app: same percentile rule, same population standard deviation, same outlier fences, same rhythm rules. The default rhythm gives "hit on step 11 at X 38, Y 5" in Python.
- The tutorial: all 20 steps point at parts that exist; all 14 task checks use flags that the matching control really sets; the sample it loads has every column the tasks name.
- Phone: viewport tag, pointer events with pinch on all three drawing surfaces, `touch-action:none` on them, layouts stack under 720, 860 and 520 px.
- The word "brain" appears nowhere.

### Checker flags that turned out fine

- "fixed widths of 480px or more: min-width:640px in .vrow": the landings rows sit inside `.vlist`, which scrolls sideways in its own box (line 163), so the page itself does not get wider.
- "ids asked for: 0": the app looks things up with `$('#id')` (querySelector), which the checker does not follow. Checked with a small python pass instead: 185 ids asked for, 0 missing.
- "block 1 line 528: type=text/plain": the Python script shown on the Python tab; data, not page code.
- "JSON.parse on lines 1772, 2218": both inside try/catch with a `'null'` fallback.
- "web hosts named inside scripts: cdnjs.cloudflare.com": the three.js loader, see above.
- "built inside scripts: button 3, input 1": the saved-line Edit and Delete buttons, the outlier chips and the show tick box; all handled by click code on their parent lists (lines 1581 and 1846).

## After the fix (2026-12-23)

- **Status:** clean.
- **Fixed, all 12 problems** (line numbers are in the fixed file; the original copy is in `docs/fleet/history/analyzer/original/`):
  1. Download buttons save a real .csv on the plain page through a blob link (lines 1610-1611). The inside-Claude path is unchanged.
  2. Undo brings the old table back after any replace (`loadTable` line 1596, `undo` line 1531).
  3. The tutorial says when it loads the example, and Undo brings the person's table back (line 2211). Tour steps untouched.
  4. Cutoff, keep-rows mode and main column are saved when changed (lines 1556, 1560).
  5. Rhythm command written as `--rhythm="…"` (lines 2160, 2162).
  6. Column names with a space no longer break the Groups and Over time command (lines 1414-1415).
  7. "Update line" hides after "New rhythm" (lines 1816-1817).
  8. Insert row clears the search and row filter so the new row shows (line 1518).
  9. The compare-lines command carries the shared start, or a note when starts differ (lines 2161-2163).
  10. "Make a new column" picks are stored (line 1585).
  11. Four spread calls replaced with loops (lines 1054, 1203, 1498, 1605).
  12. Blocked copy on the Python tab selects the text in place (lines 1612, 1622-1623).
- **Leftovers removed:** the `'When':'When'` choice (line 1342) and the no-effect name line (line 1827).
- **Proven by test** (temp copies with a test script, run with `fleet_run.py`, then deleted; the same tests failed on the original): paste a small table, edit a cell, Undo twice (cell back, then old table and file name back); download with no host gives a link named `my_data.csv` holding `a,b / 1,2 / 3,4`; tutorial message and Undo; Insert row with a search on; mode and cutoff saved; spaced column name; Update button; rhythm commands (also run in Python 3.12: `--rhythm "-2,3"` fails, `--rhythm="-2,3"` works); a 300,000-row table (original: "Maximum call stack size exceeded"); blocked copy on the Python tab; new-column pick kept after a redraw.
- **Checks:** `fleet_check.py`: 1 of 1 script blocks parse clean, 0 tag problems. `fleet_run.py` at 390 and at 1280x800: 0 errors, same as the original (0 and 0). The embedded Python text and the 20 tour steps are byte-for-byte the same as the original.
- **Left, and why:**
  - Undo after a replace does not bring back the old cutoff and keep-rows mode (only the table and its file name). Not in the report; left alone.
  - Lines 1244 and 1381 (Over time chart) use the same "all at once" calls and could fail past about 125,000 dates. Not in the report; left alone.
  - The other leftovers in the list above (data-theme hooks, viewport meta tag, `#rhLandMsg`, the half comment, unread tour flags) do no harm and were left.

## CP3

- **Path:** `CP3.html`
- **Status:** minor problems
- **Read:** all 3,488 lines read with the Read tool, in order. No lines stepped over. No line is longer than 1,500 characters and there are no packed libraries or picture data inside the file.
- **Script check:** 2 of 2 script blocks parse clean (block 1 starts at line 555, block 2 at line 3473). Tag problems: 0.
- **Controls checked:** Fixed controls in the page: 104 buttons, 20 inputs, 3 selects, plus the CP3 name menu and 2 label buttons (Import image, Scan). Controls built by script: 128 button templates, 56 input templates, 11 select templates, 2 made with createElement (many repeat once per tool, layer, shape or scan). Tools: 21 Paint tools, 15 Modeler tools, 4 app menu items. Key shortcuts: about 50 (listed in the description). Every one was traced to a handler by reading. A python pass checked all 334 ids the script asks for: all exist except `mOpenPx` (leftover, no effect; see problem 6). All controls work in the app itself. On the plain GitHub page 11 save controls cannot finish their job (problem 1) and 1 checkbox does nothing (problem 4).

### Problems

1. **Saving does not work on the plain GitHub page** (lines 1346 and 1365-1372, panel at lines 440-447, sure, needs Lane): every Save and Export goes through `saveFile()`, which asks for `window.claude.use('downloads')`. That only exists inside claude.ai. On https://joshualanewilliamson617-sudo.github.io/AbstractFlowState-Apps/CP3.html each save waits about 1 second, then opens the "Save your file" panel. That panel has a preview, "Try saving again" (only shows "Saving isn't available in this view") and "Share / Save to Files" (shown only when the browser can share that file type; mostly phones). There is no download link, though the text at lines 1372 and 1377 names one. Right-click is blocked on the whole page (line 1001), so the preview cannot be saved that way either. The note at line 1363 says "Open CP3 in Chrome or Safari (from its link) to save files freely", which is not true on the plain page. Controls hit: Save PNG, Save transparent PNG, Save blueprint PNG (line 1382); Try saving again (line 1371); Modeler exports STL, OBJ, GLB, DXF, PNG (lines 2731-2756); Save project file .json (line 2779); Record video (line 3048: it records, then cannot save). STL, OBJ, GLB and DXF are packed in a .zip first (line 1367), and browsers often will not share a .zip, so those may have no way out at all. What still works with no Claude host: drawing, all tools, autosave, My projects, My scans, Import, Open project file, Extrude 3D, the Modeler, Scan from photos and video. **Fix:** in `saveFile` (line 1370), when `getDL()` gives nothing, make an object URL and click a hidden `<a download>` link, then show "Saved". Keep the Claude path and the panel as they are for inside claude.ai. Needs Lane only because it is a choice: (a) plain download when the host is missing (smallest, recommended), or (b) also add a visible "Download" link to the "Save your file" panel so the words at lines 1372 and 1377 become true.

2. **A new 2D shape can come back the wrong size after a reload** (lines 2467, 2478 and 2768, sure by reading): while you drag out a 2D shape, its size is written again and again under the same id. Autosave runs 1.5 seconds after the press. If the drag lasts longer than that, autosave stores the half-way size and marks the id as saved, so the final size is never stored. After closing and opening CP3 the shape has the half-way size. **Fix:** at line 2478 add `M.savedPK.delete(mp.d.pk);` before `mSave()`.

3. **An opened project file can come back with the wrong shapes after a reload** (lines 2763 and 2768, possible): a .json project uses shape ids like `p1`, `p2`. If the app has already saved a shape with the same id (likely with a file from another device, or after browser data was cleared), autosave skips it. The scene looks right until CP3 is closed; on the next open those shapes take the older saved settings. **Fix:** in `unpack` (line 2763), when the file carries its own shape settings (`o.P`), give each object a fresh id with `newPK` after `M.nid` is set, so nothing already saved is reused or overwritten (My projects entries stay safe).

4. **Phone to desktop link cannot work on the plain page** (lines 3246-3259, text at lines 2590-2591, sure, needs Lane): the link uses `window.claude.use('room')` and `window.claude.use('assets')`, which exist only inside claude.ai. On the plain page the Scan panel says "Live link isn't available in this view (open CP3 from its claude.ai link, signed in)" and the "Send my scan photos to my other open devices" checkbox does nothing. The help line still says "same Claude account". Nothing breaks. **Fix (Lane's choice):** (a) leave it, since the message is honest, or (b) hide the heading, checkbox and help line when `window.claude` is missing.

5. **Version text does not match** (line 6 and line 364, sure): the browser tab says "CP3 v0.7". The header and the Scan check box (line 3298) say "v0.9". **Fix:** change the title at line 6 to "CP3 v0.9".

6. **Scan check box asks the user to "Send me a screenshot"** (line 3298, sure, needs Lane): the "Check scan" result ends with "Send me a screenshot of this box." On the public page there is no one to send it to. **Fix (Lane's choice):** (a) drop that sentence, or (b) change it to "Take a screenshot of this box if you need help."

7. **Leftover code** (no effect on the user, sure): line 2677 wires an id `mOpenPx` that does not exist (guarded, does nothing); line 3312 `scanPhoto` is never called; line 2351 `pts` from `rdp()` is thrown away on the next line; line 2252 empty `forEach`; line 2686 `fromU` returns its input unchanged; line 2723 unused `st`; line 2955 `(one||L<1e-6?'':'')` adds nothing; line 3020 unused `sc`; lines 3159-3164 can never run (line 3158 returns first); line 3215 unused `nScan`; line 3335 `reach` and `inSweep` are worked out but never used; line 1167 class `seg` has no style. **Fix:** leave them, or remove them in a tidy-up. No feature depends on them.

### Checker flags that turned out fine

- id `wkEye` not found (line 2673): it is built by `numRow('wkEye', ...)` at line 2613.
- id `kv` (my own id pass, line 1421): it is the IndexedDB store name, not a page id.
- "read but never written: cp3_doc" (line 1440): an old-version drawing is read once and moved into IndexedDB. Inside try/catch.
- JSON.parse at lines 1440, 2167, 2331, 2342, 2507, 2513, 2657, 2780, 2841, 3018, 3019: lines 1440 and 2780 are inside try/catch; the rest parse text the app made itself with JSON.stringify.
- "TODO" hits (lines 681, 687, 690, 796, 954, 1017, 1047, 1085): the function name `toDoc`, not a note.
- Duplicate function names `drawDim`, `setTool`, `swatches`: the Paint versions and the Modeler versions live in separate blocks (the Modeler block opens at line 2001).
- `fetch(` at line 3274: reads a picture the user pasted into the paste box. It does not call any outside service.
- `import(`: the checker matched other text; there is no dynamic import in the file.
- Hosts: `http://www.w3.org` is the SVG namespace (5 times); `https://cdnjs.cloudflare.com` is three.js (line 1448).
- `bImport` never named in script: it is a label for the file input `fileIn`, which is wired.
- No visible text says "brain". No "coming soon" page, no console or alert calls, no dead links, no bare buttons.
- Touch events 0: the app uses pointer events (49), which cover touch, pen and mouse. Viewport tag is present.

## After the fix (2026-12-23)

- **Status:** minor problems (only Lane's choices are left).
- **Fixed:**
  - Problem 1: saving now works on the plain GitHub page. `saveFile` (lines 1370-1371) hands the file over as an ordinary download when there is no Claude host. Proven on temp copies: with no host, a PNG and an STL (as `m-stl.zip`) each clicked a download link and returned saved; with a stand-in host, both went through the host's `save` and no link was clicked; with a host that refuses, the "Save your file" panel opened as before.
  - Problem 2: line 2480, `M.savedPK.delete(mp.d.pk)` added before `mSave()`.
  - Problem 3: proven by reading and by a test on a temp copy (ids `p1,p1,p2` in a file became fresh `p5,p5,p6`; a My projects style scene kept its ids). Line 2765, `unpack` gives fresh shape ids when the file carries its own shape settings.
  - Problem 5: line 6, title is now "CP3 v0.9".
- **Left, and why:**
  - Problem 1, part (b): a visible "Download" link in the "Save your file" panel, and the wording of its notes: Lane's choice.
  - Problem 4 (phone to desktop link on the plain page): needs Lane.
  - Problem 6 ("Send me a screenshot of this box"): needs Lane.
  - Problem 7 (leftover code): left in place; no effect.
- **Checks:** 2 of 2 script blocks parse clean, 0 tag problems. Page run at 390 and 1280 wide: 0 errors, same as the untouched original (0 and 0).

## Deal Time

- **Path:** `deal-time.html`
- **Status:** minor problems
- **Read:** all 1,588 lines, with the Read tool. Nothing stepped over. No line is over 3,000 characters. Lines 270 to 485 are the 31 built-in drawings (SVG shapes written by hand in the code); they were read, not skipped.
- **Script check:** pass. `fleet_check.py deal-time.html`: 1 of 1 inline script blocks parse clean, 0 tag problems. The second script tag is the outside QR reader library.
- **Controls checked:** about 170 (4 in the top bar, 6 tabs, 11 on the feed, 16 on a listing page, 10 on search, 10 on the dashboard, 8 on the shop form, 65 in the three post steps including the 31 drawings, 11 on the You tab, 23 in the pop-up sheets, 3 key shortcuts). All have working code behind them. Every `data-a` action in the page (46 of them) has a matching `case` in the click handler on lines 1491 to 1545, and every case is used.

### What is real and what is sample (traced)

- Sample shops: lines 511 to 530, 18 of them. Sample listings: lines 532 to 568, 35 of them. All are turned into live-looking listings at load time on lines 667 to 671, with times counted from the moment the page opened.
- Sample counts: the `base:[views,taps,codes]` numbers on each sample are made up and are shown as if counted (line 695 and line 867).
- A person's own shop and listings: `S.shop` and `S.mine`, saved by `save()` on line 613 into localStorage only.
- No `fetch`, `XMLHttpRequest`, `WebSocket`, form address or server address anywhere. The checker confirms 0 of each.
- Sharing between people: only the QR code (lines 1285 to 1300 build it, 1301 to 1320 read it), the same thing as pasted text, and the copy / paste shop data on the You tab (lines 1432 to 1453).

### Problems

1. **Nothing a shop posts reaches any other person** (lines 600 to 615, 1080 and 1428, sure, needs Lane): this is how the build is made, not a code fault. A shop's listing shows only in the feed of the phone that posted it. Views, taps, codes and reports are counted only on that phone. The page says so in small print in three places, but the big words say "Live in Spartanburg" and "live offers" while every live offer a new visitor sees is a sample. **Fix:** none in this file. Lane decides what the app is before any price goes on it: a demo (then it is honest as it stands), or a real shared service (then it needs an online server, which is new work).
2. **"How many" on a deal is not a real limit** (lines 700, 1228 to 1232, sure, needs Lane): the "N of 40 left" number goes down by one every time "Copy promo code" is tapped, even by the same person on the same phone, and only on that phone. At 0 the code still copies. A deal with a limit but no code never counts down at all. **Fix:** the smallest one is to count a phone only the first time it copies a code (test `S.redeemed[l.id]` before `bump(l.id,'c')` on line 1231). Whether a deal at 0 left should stop giving the code changes how the app works, so that part is Lane's choice. A true limit across phones needs the server from problem 1.
3. **The camera scanner can sit there forever with no message** (lines 1357 to 1360 and 1393 to 1409, sure when the reader library is missing): on a phone whose browser has no built-in QR reader (iPhone Safari, Firefox, Chrome on Windows), reading depends on the jsQR file from the internet. If that file did not load (no connection, blocked), the camera opens and says "Point the camera at the QR code" but nothing can ever be read, and nothing tells the person. The photo path does say "The QR reader didn't load" (line 1419); the live camera path does not. **Fix:** in `startScan`, before starting the camera, if `getDetector()` is empty and `typeof jsQR!=='function'`, show the same "didn't load, paste the message instead" line and hide the camera box.
4. **Camera can stay on after closing the scanner** (lines 1393 to 1401, sure, rare): if the scanner is closed and opened again while the phone is still asking for camera permission, both requests finish, the second replaces the first in `scanStream`, and the first camera stream and its timer are never stopped. The camera light stays on until the page is closed. **Fix:** on line 1400 also stop and leave when `$('#scanv')!==v` (the video box this call started with is no longer the one on screen).
5. **Duplicate or Edit can do nothing after pasting hand-made shop data** (lines 1182, 1450 and 1530, possible): `doImport` copies fields as they are, so a listing in pasted data that has no `code` or no `desc` ends up with those empty. "Duplicate" then puts an empty `code` into the draft, and Publish stops on `d.code.trim()` with an error, so the button seems dead. ("Edit" is safe for `code` but not for `desc`.) Data made by the app's own "Copy my shop data" always has both, so this only bites with data typed by hand or made by another version. **Fix:** on line 1182 use `(d.desc||'')` and `(d.code||'')`, the same way `venue` is already handled there.
6. **A `#shop` address in Shopper view shows the business dashboard with no tab lit** (lines 746, 758 and 1581, sure, small): line 1581 turns `#saved` into My shop for a business, but nothing turns `#shop` into Saved for a shopper. It only happens from a typed or bookmarked address. **Fix:** add the mirror test on line 1581 and in the `hashchange` line 758.

### Leftovers (no effect for the person using the app)

- Line 7: `<meta name="claude:search">`, left from the Claude artifact it was built as. Harmless.
- Lines 1467 and 1473: the theme code watches a `data-theme` mark on the page that only the Claude artifact host sets. On the plain GitHub page it is never set, and "Match phone" follows the phone's own setting. Harmless.
- Lines 503 to 506: `action` and `plural` in `TYPES` are never read.
- Line 591: the `phone` icon is never used.
- Line 704: the `big` argument of `media()` is never used. Line 1375: the `live` argument of `scanResult()` is never used.
- Lines 1237 and 1338: the ids `codebox` and `qrst` are never asked for.
- Line 1573: the loop that sets every listing's area when the first shop is saved can only matter after pasting data that had listings but no shop.
- Deals received from a friend stay in the saved data (`shared`) after they are removed from Saved; counts for deleted listings stay in `stats`. Small, and never shown.
- No `console.log`, no commented-out code, no duplicate functions, no "TODO", "coming soon" or lorem ipsum. The word "brain" does not appear.

### Checked and fine

- Loads: both script tags and the style tag close. Outside files: Google Fonts and jsQR 1.4.0 on jsDelivr. The jsQR address was fetched on 2026-12-22 (answer 200, 256,885 bytes) and its SHA-384 is `b5Ya4Bq3…Nlx`, the same as the `integrity` value on line 1586, so the browser will accept it. No path points at this laptop.
- No `window.claude` and no `window.storage`: nothing in the app depends on the Claude host. Everything works on the plain GitHub page.
- The QR maker (lines 213 to 268) was read against the standard: the two tables for medium error correction, the format and version bits, finder, timing and alignment patterns, the zigzag fill, the eight masks and the padding bytes are all right. Its penalty score leaves out one of the four standard rules, which only affects which mask is picked; every mask gives a valid code.
- Text typed by people (titles, shop names, pasted data, scanned QR text) always goes through `esc()` before it is put in the page; links go through `safeUrl()` (http or https only) and photos through `safeImg()` (picture data only). A scanned deal is rebuilt field by field with length limits (lines 1301 to 1320).
- Saving: one key. `load()` (lines 603 to 609) has a try/catch and fills in every missing part, so missing or damaged data falls back to a fresh start. `save()` catches a full store, shows a message and a new listing is taken back out (line 1184). The other two `JSON.parse` calls (lines 1303 and 1446) are inside try/catch.
- Ids: the checker cannot follow the `$('#id')` helper, so a separate pass was run: 24 ids are asked for and all 24 exist in the markup the code builds.
- Phone and desktop: viewport tag present; all controls work by `click`, so touch and mouse both work; Enter and Space work on the cards (line 1546); nothing is fixed-width.
- The 1-second timer (line 1488) only redraws when a countdown reaches zero, and never while a sheet is open, a box is being typed in, or the Post tab is open.
- The home page links it as `deal-time.html` (repo `index.html` line 121), which exists with the same lower case.

### Checker flags that turned out fine

- "fixed widths of 480px or more in the CSS: 1 (min-width:560px)": it is the `@media (min-width:560px)` rule on line 199, not a fixed width.
- "ids asked for: 0": the app uses `$('#id')`; checked by hand, see above.
- "Buttons and controls in the page's own HTML: none": every control is built by the script; all were traced through the `data-a` click handler.
- "touch events: 0, pointer events: 0": the app needs only taps, and `click` covers them.
- "web hosts named inside scripts: www.w3.org, calendar.google.com, www.google.com": the SVG name space, the "Add to calendar" link and the Google Maps links. All are links a person taps, not calls.

## After the fix (2026-12-23)

- **Status:** minor problems (only Lane's choices are left).
- **Fixed:**
  - Problem 3: line 1396, the scanner says the QR reader did not load and does not start the camera when there is no reader. Proven on a temp copy (old: camera asked for, no warning; new: camera not asked for, warning shown).
  - Problem 4: line 1401, a late camera answer for a closed scanner is stopped. By reading.
  - Problem 5: line 1182, missing description or code no longer stops Publish. Proven on a temp copy (old: error "reading 'trim'"; new: listing saved).
  - Problem 6: lines 758 and 1583, `#shop` in Shopper view opens Saved; line 758 also turns `#saved` into My shop in Business view on an address change. Proven on a temp copy.
- **Left, and why:**
  - Problem 1 (nothing posted reaches another phone; samples shown as live): needs Lane.
  - Problem 2 ("how many" is not a real limit): needs Lane. Not touched.
  - Leftovers: left in place; no effect. Sample shops and deals not touched.
- **Checks:** 1 of 1 script blocks parse clean, 0 tag problems. Page run at 390 and 1280 wide: 0 errors, same as the untouched original (0 and 0).

## Exact Ledger

- **Path:** `Exact-Ledger.html`
- **Status:** minor problems
- **Read:** all 1,001 lines, with the Read tool. Nothing stepped over. No line is over 3,000 characters.
- **Script check:** pass. `fleet_check.py Exact-Ledger.html`: 2 of 2 script blocks parse clean, 0 tag problems, 54 ids asked for and 0 missing.
- **Controls checked:** 75 (29 keypad keys, the expression box, 2 order buttons, the Digits list, 2 tabs, 4 phone bar buttons, "Open history", "Clear history" with Clear / Keep, 4 buttons on each history item, 21 in Notes, 4 in the digit ledger, 3 key shortcuts). All 75 do something. 4 of them (the Download buttons) do not do what their label says on the GitHub page (problem 1).

### On the plain GitHub page (no Claude host)

- The app asks for three Claude host features on lines 968 to 971: `claude.use("downloads")`, `claude.use("db")` and `claude.use("user")`.
- With no `window.claude`, line 968 goes straight to `loadLocal()`. Notes, folders and history are then kept in localStorage. This works, and the line under the notes says "Saved in this browser".
- `downloads` stays empty, so every file save falls into the copy path on line 822.

### Problems

1. **The four Download buttons do not download** (lines 816, 821 to 824, 869, 916 and 917, sure): "Download digits", "Download .txt", "Download .md" and "Download folder" all call `save()`. On the GitHub page there is no `downloads` helper, so the text is copied to the clipboard and no file is made. The message that explains this ("Downloads aren't available here, so the text was copied instead") is replaced a moment later by the plain "Copied" from `copyText`, so the person presses Download, sees "Copied", and has no file. **Fix:** in `save()`, when `downloads` is empty, make a plain blob link with `download=filename` and click it. Keep the copy path only for when that fails.
2. **An irrational answer made much bigger loses digits, and the page still says they are known** (lines 479 to 484, 645, 761 and 798, sure, rare): a root or π is kept to the Digits setting plus 12 spare digits. Multiplying it by more than 10^12 (or moving the point right more than 12 places) uses up the spare digits and more. Traced with numbers for `π×10^30` at 50 digits: the answer shows 32 digits and stops with no "…", the tag says "irrational · correct to 50 digits", and the finder gives 0 for position 40 where the true digit is 4. The 32 digits shown are right; the claim about 50 and the finder answer for places 33 to 50 are wrong. **Fix:** for an answer that is not exact, take the number of known digits from the stored fraction (the length of its bottom number, less the 12 spare digits) instead of from the Digits setting, and use that number in the tag, the note and the finder's limit on line 645.
3. **A long calculation cannot be stopped** (lines 664 to 669, 451 and 601 to 602, possible): there is no time limit and no cancel. A heavy sum keeps the worker busy, the result box stays on "Working…", and every later calculation and digit search waits behind it until the page is reloaded. Two ways to reach it by reading: a power with three decimal places at a high Digits setting (for example `2^0.001` at 20,000 digits builds a number of about 20 million digits on line 451), and an exact fraction whose bottom number has thousands of digits (the repeat-length search on line 602 runs up to 3,000,000 rounds on it). Could not be timed here, because the code cannot be run on this laptop. **Fix:** in `call()`, start a timer with each request; if it runs out, `worker.terminate()`, make a new worker, and answer with "That took too long. Try fewer digits."
4. **A folder can be made twice with the same name** (line 875, sure, small): the check lets a name through when it is the same as the folder that is open, and that is meant for Rename. With "+ Folder" it means typing the open folder's name (for example "General" while General is open) adds a second folder with that name. Both buttons show the same notes. **Fix:** on line 875 refuse an existing name whenever `kind==="new"`.
5. **The last half second of typing in a note can be lost** (lines 945 to 947, sure, small): notes are written 0.7 seconds after the last key. Nothing writes them when the page is closed, so closing the tab right after typing drops the last words. **Fix:** on `pagehide`, call `persistLocal()` when saving is local.
6. **"Saved in this browser" is shown even when the save failed** (lines 942, 945 and 946, possible): `lsSet` swallows a full-storage error and `persistLocal` always reports success. History items keep the whole exact fraction; an irrational answer at 20,000 digits is about 40,000 characters, and 150 of those pass the browser's limit of about 5 million. From then on notes and history stop saving, with no warning. It needs heavy use at the highest Digits settings. **Fix:** have `lsSet` return true or false and make `persistLocal` fail when it is false, so the "Couldn't save" line that is already there on line 945 shows.
7. **A power with a root or π in it gives an error message hundreds of digits long** (line 470, sure, small): `2^π` or `2^√2` is refused, which is by design, but the message ends with the whole fraction ("This one reduces to …/…"), about 260 digits each at the start setting and 20,000 each at the top one. The first sentence is clear; the rest is a wall of digits. **Fix:** shorten the two numbers in the message when they are over about 20 digits.

### Leftovers (no effect for the person using the app)

- Lines 685 to 694: `decText()` is never called.
- Lines 828 and 829: the first line empties `n` and `d` when they are long, the second puts them straight back. The two lines together do nothing.
- Line 441: `rationalRoot` has two arguments, `steps` and `label`, that are never used.
- Line 627: `short` and `R` are handed out of the engine and never used outside it. Line 630: `module.exports` is for test runs outside a browser.
- Line 661: `store.uid` and `store.db` are set and never read.
- Line 3: `<meta name="claude:viewport-fit-sides">` and lines 20 to 23 (`data-theme="dark"`) are for the Claude host. On the GitHub page dark and light follow the device.
- No `console.log`, no commented-out blocks, no duplicate functions, no "TODO" or "coming soon". The word "brain" does not appear.

### Checked and fine

- Loads: line 1 is the Claude artifact wrapper, so the title, the font link and the main style sit inside `<body>`. Browsers accept this; the tab title and the styles work. Both script tags and both style tags close. The only outside file is Google Fonts. No path points at this laptop.
- The worker is built from the page's own first script (line 665). If a browser refuses it, `call()` runs the same code on the page (lines 670 to 675).
- Math read line by line: fractions are always reduced (line 295); the two order tables on lines 373 and 374 give the orders the page describes (traced `2^3+1` = 16 and `1+2^3` = 27 in "Your order"); whole-number roots are Newton steps that stop at the floor; π is Machin's formula with 17 spare digits; the digit finder is 10^(k−1) mod the bottom number, then one more digit; the repeat length is the order of 10 after 2s and 5s are taken out. Whole-number powers over 2,000,000 digits are refused with a message (line 463).
- Saving: all five keys are read back at start (lines 965 and 992 to 995). `lsGet` has a try/catch, a missing key gives the start values, and the Digits and view values are checked against the allowed lists.
- Text typed by the person (expressions, note titles, folder names) is put in the page with `textContent`, or through `esc()` in the two confirm lines.
- Phone and desktop: viewport tag present; every control is a real button with a `click`; the keypad is 5 columns that shrink with the screen; nothing is fixed-width.
- The home page links it as `Exact-Ledger.html` (repo `index.html` line 122), same upper and lower case.

### Checker flags that turned out fine

- "fixed widths of 480px or more: min-width:861px in '.last-strip'": it is the `@media (min-width:861px)` rule on line 165, not a fixed width.
- "key names tested in code: … declined": `declined` is an error code from the Claude download helper (line 823), not a key.
- "showSaveFilePicker/download links: 0": true, and that is problem 1.
- "JSON.parse on line 941": inside a try/catch that gives back nothing on bad data.

## After the fix (2026-12-23)

- **Status:** minor problems (one possible problem left, number 3).
- **Fixed:** 1 (Download buttons now make a real file on the GitHub page; line 812), 2 (known digits for a made-bigger root or π; line 741), 4 (same-name folder; line 868), 5 (note saved when the page closes; line 947), 6 ("Couldn't save" shows when storage is full; lines 935, 939, 941), 7 (long error message shortened; lines 455, 471). Leftover `decText()` removed.
- **Proven on temp copies:** with no host, all four downloads click a blob link with the right file name and text, and nothing is copied; with a stand-in host, the host's `save` gets all four and no link is made; with a host that has no download helper, the text is copied as before. The original copied all four. Problems 2, 4, 5, 6 and 7 were each run before and after.
- **Left:** 3 (no way to stop a very long calculation): not proven here, and the time limit is Lane's choice. The small leftovers on lines 441, 627, 630, 661 and in `addHistory` were left alone.
- **Checks:** `fleet_check.py`: 2 of 2 scripts parse clean, 0 tag problems. `fleet_run.py` at 390 and 1280: 0 errors, 46 buttons, same as the original.
- **Extra check of fix 2 (same day):** `π×10^70`, `π-π` and `√2×1000` at 50 digits were each run alone on the original and the fixed file. All six finished at once (under 60 ms) with the same answer text. Only the label for `π×10^70` differs: the original said "correct to 50 digits" for a whole number whose last 8 digits are filler zeros; the fixed file says 0 and the finder refuses. The other two still say 50.

## File Organizer

- **Path:** `Local-File-Organizer.html`
- **Status:** minor problems
- **Read:** all 1,193 lines, with the Read tool. Nothing stepped over. No line is over 3,000 characters.
- **Script check:** pass. `fleet_check.py Local-File-Organizer.html`: 1 of 1 script blocks parse clean, 0 tag problems.
- **Controls checked:** 45 kinds (Pick a folder, Rescan, Change folder, Stop, 4 tabs, 4 sort buttons, 3 switches, sub-folder tick boxes, filter box, per-folder tick box / Hide / Show all, per-file tick box, "Include subfolders" button, "List moves in the log", "Move N files", log Clear, Find duplicates, Move extra copies, per-set tick box and keep button, Undo this run, Show moves, 6 controls per category, Add category, Save to this folder, Export, Import, Reset to defaults, the pop-up's Cancel and OK, and the Enter / Space key on Import). All 45 have working code. All 32 `data-act` names in the page are handled, in the click handler (lines 1097 to 1138), the change handler (lines 1143 to 1173) or the input handler (lines 1174 to 1181).

### On the plain GitHub page

- No `window.claude`, no `window.storage`, no outside file. Nothing in it depends on the Claude host.
- The folder chooser needs a secure page that is not inside a frame. The GitHub page is both, so it works there in Chrome or Edge on a computer.
- "Export" uses a plain blob link with `download` (lines 1132 to 1135), so it works there too.

### The file-moving code, traced (this app changes real files)

- Never overwrites: the plan gives a numbered name to anything that clashes (lines 536 to 540, compared without upper / lower case). At move time the name is checked again twice (`freeNameIn` on line 600, `entryExists` on line 350).
- Copy path (lines 362 to 373): the original is removed only after the copy exists and has the same size. If the original cannot be removed, the copy is taken away again and the original stays.
- Direct move path (lines 351 to 360): if it throws, the code looks at what is really on disk before deciding whether the move happened, and falls back to copy only when the original is still there and the destination is still free.
- Empty-folder clean-up (line 627) and undo's folder clean-up (line 664) use a remove that fails on a folder with anything in it, so they cannot delete files.
- Undo reads paths from `.file-organizer.json`; any path with `.` or `..` or a backslash is refused (line 338), and every path is walked from the picked folder, so undo cannot reach outside it.
- A file named like a destination folder is caught and the group is marked "blocked" (lines 519 to 520).
- Duplicates are confirmed by contents, not by name or size alone (lines 732 to 742), and are moved, never deleted.
- All four confirm pop-ups (Move, Undo, Move duplicates, Reset categories) return "no" on Cancel or Escape.

### Problems

1. **A web address ending in `#selftest` skips every confirm box** (lines 817 and 1186 to 1189, sure, needs Lane): this is a test hook left in the file. With `#selftest` on the end of the address, "Move N files", "Undo this run", "Move extra copies" and "Reset to defaults" all act at once with no "are you sure". It also puts the app's insides on `window.__fo`. Nobody reaches it by accident, but a link with that ending would open the page in that state. **Fix:** Lane's choice: keep the hook for testing, or take out line 1187 (`S.autoConfirm = true`) so the test hook stays but the confirm boxes always show.
2. **After "Stop", the page says things that are not true** (lines 925, 959 and 1104 to 1106, sure, small): stopping a read empties the file list and the plan. The list then says "No files to sort here at the top level" and the bottom bar says "Working out the plan…" and stays that way. The log does say "Stopped reading the folder. Press Rescan to try again." **Fix:** after a stop, show that same sentence in the list and the bar (one flag set on line 1105 and tested at the top of `binsHTML` and `barHTML`).
3. **The first click after editing a category can be lost** (line 1160, possible): leaving a category's name box or extensions box after changing it redraws the whole page. If the box is left by clicking a button ("Save to this folder", "Add category", Up, Down, Remove, a tab), the button under the mouse is replaced between the press and the release, and the click may do nothing, so the button has to be clicked twice. Could not be proven here because no browser may be run on this laptop. **Fix:** in that `change` case, put off the redraw until after the click (a short timer, about a quarter of a second, is enough).
4. **A crash in the middle of a run can leave a few moves out of the undo record** (line 609, possible, small): during a run the record is written at most once every 3 seconds, and again at the end. Closing the tab is covered (line 1182 asks first). A browser crash or power cut is not: the moves from the last few seconds are done but not written down, so Undo would not put those files back. No file is lost; they are in their new folders. **Fix:** write the record before each batch of moves rather than after (for example every 25 files as well as every 3 seconds).
5. **Picking a code project as the main folder gets no warning** (line 444, possible, needs Lane): sub-folders that look like code projects are left out "so they keep working", but the test is skipped for the picked folder itself (`if (path)`). If the picked folder is the project, its top-level files are planned into Code, Documents and so on like any others. Dry run is on at start and the move asks first, so nothing happens without two decisions by the person. **Fix:** Lane's choice: leave it, or log one warning line when the picked folder holds a project marker.

### Leftovers (no effect for the person using the app)

- Line 278: `forceCopy` can only be switched on through the test hook.
- Line 1078: the id `panel` is never asked for.
- No `console.log`, no commented-out blocks, no duplicate functions, no "TODO" or "coming soon". The word "brain" does not appear.

### Checked and fine

- Loads: one script and one style, both closed. No outside file at all. No path points at this laptop.
- Script errors: every function called exists. The 8 ids the code asks for (`app`, `bar`, `bins`, `dlg`, `hdr-folder`, `log`, `logcount`, `progress`) all exist, 4 in the page and 4 in markup the code builds before asking.
- Saving: no localStorage. The three `JSON.parse` calls are safe: line 284 copies the page's own start list; line 390 (the undo record) and line 1164 (an imported file) are inside try/catch, and what comes out is checked field by field (`cleanCategories` on lines 377 to 385, the run filter on lines 392 to 396).
- Text from file names, folder names and the record goes through `esc()` everywhere it is put in the page.
- Busy states: Move, Undo, Find duplicates, Move duplicates, Rescan and Change folder are all greyed out or refused while another job runs (`S.busy` tests on lines 570, 635, 716, 753, 795 and the `disabled` marks). The sort buttons, switches and tick boxes stay live during a move; a move works from the list it started with, so changing them does not change a run in progress.
- A newer read or plan cancels an older one cleanly (`scanToken`, `planToken`).
- Phone and desktop: viewport tag present; all controls work by `click` and `change`; the layout drops to one column at 980 px and hides the size and date columns at 640 px; nothing is fixed-width.
- The home page links it as `Local-File-Organizer.html` (repo `index.html` line 123), same upper and lower case.

### Checker flags that turned out fine

- "Leftovers: line 571 `const todo = []`" and the six lines after it: `todo` is the name of the list of files to move, not a to-do note.
- "ids asked for: 0": the app uses `$('#id')` on top of `querySelector`; checked by hand, see above.
- "Buttons and controls in the page's own HTML: none": every control is built by the script and handled by `data-act`.
- "touch events: 0": the app needs only clicks.
- "key names tested: ' ', Enter": the Import button's keyboard support (line 1141).

## After the fix (2026-12-23)

- **Status:** minor problems (only the two "needs Lane" items are left).
- **Fixed:**
  - Problem 2 (after "Stop" the page said untrue things): the list and the bottom bar now say "Stopped reading the folder. Press Rescan to try again." until the next read (lines 269, 437, 925, 960, 1109). Proven with a made-up folder in memory.
  - Problem 3 (first click after editing a category could be lost): when the edit is ended by a press, the redraw waits a quarter of a second (lines 1099, 1100, 1165 to 1168). Keyboard use is unchanged. Proven by reading and by a test that the button is no longer replaced at the press; a real mouse could not be used here, so Lane should try one click on "Add category" straight after typing a name.
  - Problem 4 (crash could leave moves out of the undo record): the record is now also written after every 25 files (line 609). This narrows the gap; it cannot close it fully. On a very large run (tens of thousands of files) the extra writes cost some time.
- **Checked the same before and after:** 60 made-up files in memory were sorted into the same folders with the same names by the original and the fixed file, the record held all 60 moves, and Undo put all 60 back.
- **Left, and why:**
  - Problem 1 (`#selftest` skips every confirm box, now lines 817 and 1194 to 1197): needs Lane.
  - Problem 5 (no warning when the picked folder is a code project, line 444): needs Lane.
  - Leftovers `forceCopy` (line 278, part of the test hook) and the id `panel` (line 1080): left in place; harmless.
  - New note, not changed: "Move extra copies to Duplicates" writes the undo record only at the end of its run, so it has the same crash gap as problem 4 had.
- **Re-test:** `fleet_check.py`: 1 of 1 script blocks parse clean, 0 tag problems. `fleet_run.py` at 390 and at 1280 x 800: 0 errors, the same as the untouched original.
- **Kept original:** `docs/fleet/history/local-file-organizer/original/Local-File-Organizer.html`; change log beside it.

## Print Prep

- **Path:** `Print-Prep.html`
- **Status:** minor problems
- **Read:** all 433 lines, with the Read tool. Nothing stepped over. No line is over 3,000 characters.
- **Script check:** pass. `fleet_check.py Print-Prep.html`: 1 of 1 inline script blocks parse clean, 0 tag problems. The other script tag is the outside JSZip library.
- **Controls checked:** 20 (3 product buttons, 3 background buttons, the "Remove black background" tick box, the Strength slider, the Edge margin slider, "Choose images", "Choose a folder", the drop box, 4 filter chips, "Clear all", "Save as ZIP", and "Save PNG" and "Remove" on each card). All 20 have working code. No key shortcuts.

### On the plain GitHub page

- The app asks for one Claude host feature, `window.claude.use('downloads')` (line 212), and only if it is there.
- Without it, `saveFile` uses a plain blob link with `download` (lines 219 to 222). So "Save PNG" and "Save as ZIP" both work on the GitHub page. Nothing else depends on the host.
- It is not linked from the home page (`index.html` has no `Print-Prep` line). It is reached only by its own address.

### Problems

1. **Two designs with the same cleaned-up name: one is lost from the ZIP** (lines 367 to 370 and 381, sure): the saved name is the file name with every run of characters other than A to Z, a to z, 0 to 9, `_` and `-` turned into `_`. Two files that end up with the same name (the same file name in two sub-folders of a picked folder, or names written only in other alphabets, which all become `_`) go into the ZIP under one name, and the second replaces the first. The button says "Save 12 as ZIP", the ZIP is named "…_12-designs.zip", and it holds fewer. **Fix:** in `exportZip`, keep a list of names already used and add `_2`, `_3` to a repeat.
2. **A picture the browser cannot open is shown as "1 × 1 px, Too small to print"** (line 326, then 231 to 244, sure, small): when reading fails (for example a TIFF, a PSD, or HEIC in Chrome), the code sets the size to 1 by 1. The card then shows "1 × 1 px, prints at 0 DPI" and the red "Too small to print: digital only", and it is counted under "Digital only". The name does get " (could not read)" added. "Save as ZIP" counts it in "Save N as ZIP" but leaves it out of the ZIP (line 374). **Fix:** give unreadable items their own status text ("Could not read this file") in `statusOf` and `detail`, and leave them out of the count on line 298.
3. **The ZIP button can stay greyed out after a single "Save PNG"** (lines 299 and 414 to 416, sure, small): while one PNG is being made, `busy` is true. If the page redraws in that time (a slider is moved, a filter is tapped, pictures finish loading), the ZIP button is drawn greyed out, and nothing redraws it when the PNG is done. It stays grey until the next setting is touched. **Fix:** call `render()` after `busy = false` on line 416.
4. **Settings can be changed while a ZIP is being made** (lines 344, 349 and 376 to 388, sure, small): each picture reads the Product, Background, margin and Strength at the moment it is made. Changing Product halfway gives a ZIP with two sizes in it, and the ZIP's own name uses whichever product is chosen at the end. **Fix:** copy the settings once at the top of `exportZip` and pass them to `renderFull` and `outName`, or grey out the settings panel while `busy`.
5. **A drop outside the dashed box replaces the app with the picture** (lines 424 to 427, sure, small): only the drop box stops the browser's own handling. A picture dropped anywhere else on the page is opened by the browser in the same tab, and the batch is gone. **Fix:** add `dragover` and `drop` listeners on `window` that only call `preventDefault()`.
6. **Shirt and poster saves may fail on a phone** (lines 346 and 363, possible): the shirt canvas is 17.3 million pixels and the poster is 38.9 million. Some phone browsers cap a canvas below that; the picture then comes back empty. For one PNG the person sees "Could not prepare that image" (line 415). In a ZIP, the empty result is handed to JSZip (line 381) and what happens next could not be told by reading. Could not be tested here. **Fix:** after `toBlob` on line 363, if the result is empty, throw "This device can't make a canvas this large", so both paths show a clear message.

### Leftovers (no effect for the person using the app)

- Lines 21 and 27 to 31: `data-theme` colours are for the Claude host; nothing in the page sets `data-theme`. Dark and light follow the device.
- Lines 318 to 328: if "Clear all" or "Remove" is pressed while pictures are still being read, the small previews made afterwards are never released from memory. They are freed on reload.
- No `console.log`, no commented-out blocks, no duplicate functions, no "TODO" or "coming soon". The word "brain" does not appear.

### Checked and fine

- Loads: both script tags and the style tag close. Outside files: Google Fonts and JSZip 3.10.1 on cdnjs. The JSZip address was fetched on 2026-12-22 (answer 200, 97,630 bytes, and the file starts with "JSZip v3.10.1"). It has no lock hash, which is allowed. No path points at this laptop.
- If JSZip is missing, `exportZip` says so and stops (line 375). Nothing else uses it.
- Script errors: every function called exists. The checker cannot follow `$('#id')`; by hand, the 22 ids the code asks for are all in the page.
- The size and status math: scale = the smaller of (canvas width less margins ÷ picture width) and the same for height (line 229). 300 ÷ scale is the DPI on a 300 DPI canvas (line 242). The three canvases match their inch sizes at 300 DPI (3600 ÷ 12 and 5400 ÷ 18 are both 300).
- "Remove black background" (lines 333 to 342): brightness at or under the Strength value becomes fully clear; above it the colour is brightened back and the see-through amount scales with brightness. Colours are capped at 255.
- Full-size canvases are emptied after use (lines 357 and 364) so memory is given back.
- File names are escaped before they are put in the page (line 287).
- Saving: the app keeps nothing, so there is nothing to read back.
- Phone and desktop: viewport tag present; one column under 860 px; cards wrap from 200 px; nothing is fixed-width; all controls work by `click`, `change` and `input`.

### Checker flags that turned out fine

- "key names tested in code: declined": it is an error code from the Claude download helper (line 216), not a key.
- "ids asked for: 0": the app uses `$('#id')`; checked by hand, see above.
- "touch events: 0": the app needs only taps; drag and drop is a computer action and the two Choose buttons do the same job.

## After the fix (2026-12-23)

- **Status:** clean.
- **Fixed:** 1 (same-name files in the ZIP get `_2`, `_3`; lines 379, 384 to 387), 2 (unreadable file has its own status and is not counted; lines 232, 240, 299, 327), 3 (ZIP button redrawn after a single PNG; line 423), 4 (settings copied once per save; lines 227, 344 to 357, 369, 379, 393, 421), 5 (drop outside the box ignored; line 435), 6 (empty canvas result gives a clear message; line 366).
- **Proven on temp copies** with stand-in pictures and a stand-in ZIP tool, before and after: the original put two files in the ZIP under one name, showed "1 × 1 px", said "Save 4 as ZIP" for 3, left the ZIP button grey, and said "Saved" for a ZIP of empty pictures. The fixed copy does none of these. With no host both saves click a blob link with the file name; with a stand-in host the host's `save` gets both and no link is made.
- **Left:** nothing that needs Lane. Problem 6 was not tried on a real phone. The preview leftover (lines 318 to 328 of the original) is unchanged.
- **Checks:** `fleet_check.py`: 1 of 1 inline script parses clean, 0 tag problems. `fleet_run.py` at 390 and 1280: 0 errors, 14 buttons, same as the original.

## 3D Anatomy

- **Path:** `3D-Anatomy/` (`index.html`, `mind.js`, `repro.js`, `games.js`)
- **Status:** minor problems
- **Read:** the work was done in two parts. Nothing was run in a browser; every finding is from reading the code, the checker, and small python checks of the app's own data.
  - **Part A** read `index.html`: 7,173 lines (1,095,381 bytes). Line 6070 (6,636 characters, the tap-to-zoom table) was read with python slices. Only line 7172 was stepped over for reading: it is one data block of 192,706 characters, the vocabulary data (336 entries, 79 key terms), not code. It was checked with python instead (valid JSON, every pattern compiles, every picture file exists). Part A's working notes are kept in `docs/fleet/parts/3d-anatomy.partA-notes.md`, with its line-by-line read log.
  - **Part B** read `mind.js` (1,095 lines), `repro.js` (704 lines) and `games.js` (525 lines) with the Read tool, every line. Longest lines: 641, 886 and 666 characters. No line is over 3,000 characters, so nothing was stepped over. Part B also read `index.html` lines 5594 to 5883 (packs and the shared kit), plus single lines needed for checks, and the notes file `3d-anatomy-notes.md` (1,096 lines) in full.
  - Total code read: 9,497 lines. Stepped over: 1 line of data.
  - Python checks by Part B (read-only): both body lists (`assets/male.json`, `assets/female.json`) against the part names the three files look for; every `AnatomyKit` and core member the files use against `index.html`; the lesson links to `biology-and-dna.html`; ids and style names; every "brain" in the three files.
- **Script check:** `fleet_check.py 3D-Anatomy/index.html`: PASS (tag problems 0, both inline scripts parse clean, 351 ids defined, 0 asked for but missing, no id used twice, 16 save places all read back). `fleet_check.py --js` on `mind.js`, `repro.js`, `games.js`: `ok` for all three (syntax clean).
- **Controls checked:**
  - `index.html` (Part A): 144 in the page's own HTML (115 buttons, 12 inputs, 6 selects, 1 textarea, 7 links, 3 details) and 102 built in script strings (91 buttons, 8 inputs, 3 textareas). All have working code behind them except 1 that does nothing (Side by side, problem 1) and 6 that cannot be reached on the GitHub page (the tutor, problem 4).
  - The three script files (Part B): controls are built by templates and loops, so the count is of the places that build them: 62 button templates (mind 26, repro 11, games 25), 16 inputs (13 sliders, 2 tick boxes, 1 name box), the 3D views and drawing canvases, 5 drop-downs, 3 link templates, plus the shared switch rows and the three test kinds from the kit. Code was found behind every one. All work by reading, with these limits: one test question cannot be answered on the male body (problem 9), one list card does nothing on the female body (problem 11), and "Reset the view" leaves a wrong word (problem 10).
  - Hand-off between the files, both sides: all three files register with the right id and tab shape (`build`, `onOpen`, `onClose`, `sub`, `setSub` all present); all 5 Study lab word topics are fed with the fields the page shows; every kit and core member the files use exists in `index.html` (0 missing); the tap hook is called with the shape the page expects; lessons 3.1 to 3.9 exist in `biology-and-dna.html` with matching titles; no id is asked for that the same file does not build.
  - Money, login, outside calls: none in any of the four files, except the hidden tutor (problem 4). `window.storage` is not used. The three script files use no `fetch`, no `window.claude`, and one saved key (`ca-games-hs`, read inside try/catch).

### Problems

Problems 1 to 7 come from Part A (`index.html`) and are carried over as written, except problem 6, which Part B re-checked and changed (the reason is in the item). Problems 8 to 18 come from Part B (`mind.js`, `repro.js`, `games.js`).

1. **Side by side tick box does nothing** (index.html line 931, wired at 2545, sure, needs Lane): Section menu shows "Side by side: a modern human skeleton stands next to the ancestor or relative". It only acts while the body is reshaped (`MO.on`, line 5142). Nothing reshapes the body any more: `evShape` (5321) is never called, and `setSpecies` (5166) is called only by `spReset` (5171), which can only set "human". The app's own notes (3d-anatomy-notes.md lines 788 and 797) say the 3D body is never reshaped since the 2026-12-12 Evolution rebuild and that nothing calls the old shape code. The same notes (line 1013) say Side by side was added on 2026-12-14, but in this file nothing can turn it on. So ticking the box changes nothing. **Fix:** remove the one `<label>` on line 931 (Lane's rule is never remove features, so Lane decides: remove the dead tick box, or bring back a side-by-side view that works without reshaping).

2. **"Sound is off" message points to the wrong place** (index.html line 6479, sure): tapping the speak button in Vocabulary while the voice is muted, or on a device with no voice, shows "Sound is off. Turn the voice on in Settings to hear it." Settings has no voice switch (lines 985-1025). Mute is on the tour card and the lesson card. **Fix:** change the text to "Sound is off. Tap Mute on a tour or lesson card to turn the voice back on." (and, for a device with no voice, "This device has no built-in voice.").

3. **No message when the 3D library does not load** (index.html lines 1535-1541, possible): with no internet, or if the CDN is blocked, `THREE` is missing, the main script stops at its first use, and the page shows its bars and empty stage with no words about why. **Fix:** one line at the top of the main script: if `window.THREE` is missing, show "The 3D viewer could not load. Check your connection and reload." in `#err` and stop.

4. **The Anatomy tutor is a hidden leftover from the Claude artifact host** (index.html line 5041, HTML 1124-1129, code 4973-5041, sure it is hidden, needs Lane): the tutor button is shown only if `window.claude.use` exists. On GitHub Pages it does not, so the button stays hidden and the tutor can never be opened. Nothing looks broken. It is the only outside AI call in the file. **Fix:** none needed to run. Lane decides: leave it hidden, or take the tutor code out.

5. **A web link can load a stranger's script** (index.html lines 5907-5908, possible, needs Lane): `bootPacks` loads every `?pack=<address>` in the page address as a script, without asking. A link to the app with `?pack=` added would run that script as part of the page, where it could read the private health log. Packs added in Settings are fine (the user types them and the text warns "Only add packs you trust"). **Fix:** drop the `?pack=` part of line 5907 (keep saved packs), or ask "Load the add-on pack from <address>?" before loading one from the address bar.

6. **"Image coming soon" in Vocabulary** (index.html lines 6454, 6457, 6467, 6468, 6471, 6581, 6719, possible, needs Lane). **Changed by Part B.** Part A wrote that 15 female part names have no vocabulary entry and so show "Pronunciation coming soon" and "Where the name comes from: coming soon." Part B re-checked this: the app renames those 15 parts as each body list loads (`FIXN` and `fixNames`, index.html lines 2014-2028; for example "vertebral bone 1" becomes "Atlas (first cervical vertebra)", "... of HTH" becomes "... of hypothalamus"). Part A's check used the names before the rename. With the rename applied in python, every part name of both body lists has an entry (male 1,029 of 1,029, female 509 of 509). This matches the notes file (line 937). So the "coming soon" word texts cannot show for any part in the body lists. Not checked: the parts the app builds itself (drawn nerves, inner ear, face muscles, eyeballs, hair). What is left and real: 6 entries have words but no picture (trapezium, rectus femoris, trachea, sympathetic trunk, enthesis, perichondrium) and show "Image coming soon." **Fix:** content, not code: add the 6 pictures, or change the line to "No picture for this part yet." Lane decides.

7. **Leftover code and comments in index.html** (not problems for the user; listed so they can be cleared):
   - Old body-shape code that nothing calls: `SP_MENU` 5097, `SP_STOP` 5193, `setSpecies` 5166-5170, `evShape` 5321-5323, `moMix` 5328, `moNow` 5329, `evMove` 5071, `evLook` 5075, `evHeight` 5076, the "Body shape:" button label 2605, and the body numbers in `SPECIES` 5087-5096 (only `SPECIES.neander.learn` / `.src` are still shown). The morph shader and `MO` loop still run each frame but always at "no change".
   - `SP_IMG` 5182-5189: only `SP_IMG.neander` is shown on a card. The other five are used only for the Picture credits list (6769), so the credits list names two pictures the app never shows (chimpanzee, Homo habilis skull).
   - `EVO_QUIZ` 1389-1395 and `GUT_QUIZ` 1461-1467: declared, never used (a comment says kept on purpose).
   - `tourCheck()` 6168: a developer helper, never called from the page.
   - `EYE_NERVE` 4530: never used.
   - `s.mq` branch in `tutTarget` 3020-3021: no tutorial step sets `mq`. Dead branch, harmless.
   - Stale comments: 2630-2631, 3391 and 6307 say the quizzes were removed (the Study lab has them); 5216 says "Nothing on screen uses back or home yet" (the buttons exist).
   - Lines 138-144: `<title>`, a `<meta>`, the font `<link>` and the second `<style>` come after `<body>` opens. Browsers accept it. Line 141 `<meta name="claude:viewport-fit-sides">` is an artifact-host leftover.
   - Asset files nothing asks for: 21 (`assets/img/Homo_erectus_reconstruction_Natural_History_Museum_London.webp` and its thumbnail, and 19 thumbnails in `assets/img/t/` of Evolution and relatives pictures; the full list is in the Part A notes).

8. **Old iPhones and iPads cannot open the Mind section or the Reproduction section** (mind.js line 1051, repro.js line 652, possible): both files have the same helper, `const first=s=>String(s).split(/(?<=\.)\s/)[0];`. The `(?<=` part is a look-behind, which Safari only learned in version 16.4 (2023). On an older iPhone or iPad the whole file fails to parse, so the whole section does not open (most likely with "That section could not load"). Phones and computers with a newer browser are fine. `index.html` and `games.js` do not use it. Not proven here (no old device to test). **Fix:** in both files replace that line with `const first=s=>{const m=/^.*?\.(?=\s|$)/.exec(String(s));return m?m[0]:String(s);};` (same result, no look-behind).

9. **Test question "Tap the corpus callosum" cannot be answered on the male body** (mind.js lines 1066-1069, with 249 and 135, sure from the code and the body data, not run): for the deep parts the touch-to-pick test opens the two halves fully (`sp=peel>4?1:0`). Line 249 hides every middle part (one that is neither left nor right) once the split is past halfway. In the male body the corpus callosum is one single middle part (centre x = -0.0007), so it is hidden and there is nothing to tap. The person has to give up on that question ("Show me" still works). The female body has two corpus callosum pieces and one sits to the side, so it can be tapped there. The other six deep questions (hippocampus, thalamus, hypothalamus, midbrain, pons, basal ganglia) have a left or right piece in both bodies and are fine. The notes say the targets were checked by tapping; this one was likely checked on the female body only. The same rule makes the part card text on line 135 wrong for the male body: it says "Split the halves to see its cut face", but a full split hides the part (the caption on line 305 says so). **Fix:** on line 1068 open the halves only halfway for this one part: `const sp=peel>4?(g==='cc'?.5:1):0;` and show "Opening" beside the slider when `sp` is .5; on line 135 change the last sentence to "Open the halves halfway to see it between them."

10. **"Reset the view" leaves the wrong word and caption** (mind.js line 326, sure): the button closes the two halves and sets the slider back to 0, but the word beside the slider still says "Open" (or "Opening"), and the caption under the view still says "The halves are open like a book...". **Fix:** add to line 326: `$q(el,'#m3SplitTxt').textContent='Closed';m3Say();`.

11. **No stomach in the Autonomic view on the female body** (mind.js line 504, with 430-431 and 592, sure from the code and the body data, not run): her body list has no stomach part, so the code falls back to placing the stomach marker next to the liver marker. But the list builds the stomach before the liver, so the liver marker does not exist yet and the stomach is skipped. On the female body the stomach ball, its label and its nerve line are missing, and tapping the Stomach card in the list under the view does nothing. The male body is fine. **Fix:** in `ORG` move the liver line (431) above the stomach line (430).

12. **The Organs level of the Surgery Game offers only 3 organs on the female patient** (games.js lines 364 and 367, sure from the code and the body data, not run): the level looks for parts by name. On the female patient only Stomach, Liver and Gallbladder are found. Her heart, kidneys, bladder, pancreas and appendix have other names in her body list ("heart left ventricle", "left cardiac atrium", "outer cortex of kidney", "kidney capsule", "fundus of urinary bladder", "head of pancreas", "vermiform appendix"), so they are never offered. Adult mode asks for 5 organs and gets 3; every female game has the same three. The male patient has all 9. Bones, Nerves and Blood vessels are fine on both. **Fix:** widen the patterns on lines 364 and 367 to take the female names too: heart `/^(wall|cavity) of .*(ventricle|atrium)|^heart (left|right) ventricle$|cardiac atrium$/i`, bladder `/^urinary bladder$|^fundus of urinary bladder$/i`, pancreas add `|^(head|body|tail) of pancreas$`, appendix `/^(vermiform )?appendix$/i`; for her kidneys use one "Kidneys" item (`/^(kidney capsule|outer cortex of kidney)$/i`) when the left and right names are not found.

13. **Pregnancy "On the body" and Birth can stay empty if you move on while the female body is still loading** (repro.js line 182, used at 212 and 567, possible: the code path was traced, not run): `momLoad` returns at once when a load is already running (`if(MOM.ready||MOM.busy)return;`). The caller then uses the body group before it exists, which stops that step with an error. It happens if you tap Next or move the slider in Pregnancy "On the body" during the loading, or open Birth while Pregnancy is still loading the body. The view then shows nothing (Birth stays on "Loading the female body…") until you leave the view and come back. On a slow phone the loading takes several seconds, so this is easy to hit. **Fix:** keep the load as one shared promise: `let MOMP=null;` and start the function with `if(MOM.ready)return;if(MOMP)return MOMP;` and wrap the body as `MOMP=(async()=>{...})();return MOMP;`, so a second caller waits for the first.

14. **In the fetal MRI view of the folding stop, a label shows for a groove that is not drawn** (mind.js lines 870 and 872, with 861, sure from the code, not run): the label "Longitudinal fissure (GW 8)" appears from week 8 in both views. In the MRI view that groove is never drawn (it has no MRI date), and the text under the switch says only two grooves are drawn. **Fix:** on line 870 use `[[8,null],[14,16],[20,25]]` and show a label only when its date is not null: `l.userData.want=GW.lbl!==false&&at!=null&&gw>=at;`.

15. **One Honest labels line reads like a note to the builder** (mind.js line 1011, possible): the card for "A fetus makes 250,000 neurons a minute" says: 'Show it as "hundreds of thousands per minute (rough estimate)".' The same sentence can also come up as an answer in the multiple-choice test. **Fix:** change it to: 'A fairer way to say it: "hundreds of thousands per minute", as a rough estimate.'

16. **Three live text lines are rewritten many times a second** (repro.js lines 141, 443 and 549, possible): the karyotype line in Pregnancy, the week line in testis descent and the "now" line in Birth are marked to be read aloud by a screen reader (`aria-live="polite"`) and are written again on every frame. A screen reader may repeat them or never finish. People who do not use a screen reader see nothing wrong. **Fix:** write each line only when its text changes (keep the last text in a variable and compare).

17. **Section files are loaded with a fixed version tag** (index.html line 5827, possible, a note for the fix round more than a fault today): the three files are loaded as `<file>?v=20261214`. When `mind.js`, `repro.js` or `games.js` is changed, a phone that already has the old copy may keep using it for a while unless this tag is changed too. **Fix:** when any of the three files is changed, change `KIT_VER` on line 5827 to the new date.

18. **Leftover code and comments in the three script files** (not problems for the user; listed so they can be cleared):
    - mind.js: 198 `TITLE` only passes a name through; 206 `top` set and never used; 250 `o.shell&&op>0?op:op` gives the same value both ways; 257 parameter `now` never used; 328 an empty `if(...){}`; 854 `top` set and never used; 1048 a section heading comment with no section under it; `toast` (line 9) taken from the kit and never used.
    - repro.js: line 3 comment still says "Later rounds add How male and female develop, Differences (DSD), Birth, Birth to old age" (all are built); 273 `lastM` set and never read; `cap1` (line 9) taken from the kit and never used; 350 the old gonad label is taken out of the scene without freeing its picture when its text changes (a small, slow memory cost while that stop stays open).
    - games.js: line 4 comment still says "(in a later round) the Surgery Game" (it is built); 68 `streakBest` never used; 126 `cv` never used, and it names `s.r`, which the stage does not have; 163 `timers` only ever emptied, `bp` never changes; 165 `SGM` multiplies by 1 either way and is never called; 500 and 507 `ROOT` set and never read; 107-117 `ZP.score` is counted during play but the end score comes from another sum.
    - console: `mind.js` and `repro.js` use `console.error` only inside error catches (3 each). No `console.log`, no `debugger`, no `alert` in the three files.
    - No "coming soon", TODO or filler text in the three files. Two honest fall-back lines exist: "This body has no nerve path for the ride yet." (mind.js 729; both bodies have the path, so it does not show) and "Nothing to show / These parts did not load." (games.js 437).

### Checker flags that turned out fine

- index.html: unlabelled "Body" button (line 925): handled by the `#tabs` click handler (line 5867); it closes the open section tab.
- index.html: "resKey written but never read": false alarm. `getResume` (6205) reads `resKey(id,mode,sex)` and `saveResume` (6208) writes it.
- index.html: `todo` (lines 4860-4864): a variable name, not a note.
- index.html: "coming soon" hits: real visible text, see problem 6 (a content gap, not an unfinished page). The line "…is still being built…" (5870) only shows for a section marked `soon` that has not loaded; none of the three is marked that way now.
- index.html: `.evbush` min-width 540px: it scrolls sideways inside its box on a phone. `evpanel` fixed width applies only at 901px and wider.
- index.html: script opens 12, closes 11: one `<script` is text inside a string.
- index.html: JSON.parse of saved data: every one has try/catch and a fallback (3511, 5770, 5897, 5914, 6205-6206, 6422, 6504, 6565, 6648, 6915). 6958 is a copy of data in memory. 7083 is the restore file, with a catch that shows "That file isn't a health log backup."
- index.html: `new Function` (line 5872): runs the two built-in pack blocks in this same file. Not outside code.
- index.html: inline `onerror` (6549): swaps a broken thumbnail for a grey box.
- index.html: 51 controls in the HTML have no id: all are inside a group with one click handler, or are plain links, `<details>` and `<summary>`.
- The `--js` check raised no flags for the three files (`ok` each). Things Part B looked at that turned out fine:
  - games.js 129 `C.__zp` and `C.addEventListener`: `C` there is a local canvas, not the kit core.
  - About 100 style names used by the three files are not in the page's style sheet (for example `nsHost`, `gwChart`, `sgSetup`, `kview`): they are hooks the scripts use to find their own elements; the 3D hosts get their look from `.kstage`, which the kit adds.
  - Lesson links `../biology-and-dna.html#l-3-1` to `#l-3-9`: the file has no such ids written in it, but it builds them when it opens (`slug`, its line 258) and opens the lesson named after the `#` (its line 513). Lessons 3.1 to 3.9 exist with the same titles the buttons show.
  - mind.js 713-717: the ride needs path points named "Spinal cord", "Brainstem", "Thalamus", "Sensory cortex" and "Motor nerve"; all are in `PATHS` for both bodies (index.html 3865-3868, 3880-3883).
  - repro.js 189-190: the body rows "fundus of urinary bladder" and "uterine cervix" exist in the female list, and the code has fall-back positions if they did not.
  - games.js Bones and Blood vessels levels on the female patient: her list lacks those names, but the app fills her skeleton and limb vessels from the male parts (index.html 1677-1684, 2511-2513), so all are found.
  - Touch-to-pick shapes: mind.js 318 passes `{name,g}`, 585 passes `{name,kind,cn,k}`, repro.js 683 passes `{key,name}` or null; the kit (index.html 5795-5797) uses only `name` and the question's own check, so all fit.
  - `ca-games-hs`: written at games.js 42, read at 41 inside try/catch with an empty fall-back.

### "brain" wording (Lane's rule: "the mind")

**The three script files (Part B).** `repro.js`: 0. `games.js`: 0. `mind.js`: 86 hits. Its header (line 6) and its own help text (line 1088) say official names are kept on purpose.

Visible text in mind.js that says "brain" on its own (not an official part name):
- 28: word root, `Latin cerebrum "brain" + cortex "bark, rind"`.
- 44: word root, `Latin cerebellum "little brain"`.
- 98 to 104: word roots, Greek "forward brain", "middle brain", "rhomboid brain", "end brain", "between brain", "after brain", "marrow brain".
- 133: part card, 'The "little brain" (its Latin name) under the back...'.
- 691, 1007, 1008: "four adult male brains" (the Azevedo 2009 neuron count; Neuron close-up numbers and an Honest labels card).
- 1009: link names "Goriely, Brain 2024" and "Brain 2025 reply" (Brain is the journal's name).

Official part names in visible text in mind.js (kept on purpose):
- brainstem: 44, 45 (the word, and how to say it "BRAIN-stem"), 46, 47, 48, 81, 87, 111, 136, 144, 146, 147, 148, 335, 575, 599, 604, 717, 724 ("Lower brainstem"), 887 (3D label), 890 (3D label), 941, 943, 984, 1005, 1022, 1023, 1088.
- midbrain: 45, 46 (the word, and "MID-brain"), 99, 146 (part name "Midbrain"), 410, 411, 412, 724, 775, 835 (3D label "Mesencephalon (midbrain)"), 928.
- forebrain and hindbrain: 138 (part name "Septum and basal forebrain"), 835 (3D labels "Prosencephalon (forebrain)", "Rhombencephalon (hindbrain)"), 928.
- 115: "BrainCharts" (the official name of a research project).

Code only in mind.js (never shown): comments 6, 444, 480, 535, 707; name patterns 166, 167, 171, 178, 717; code keys 450, 778, 1066; a web address 994 and 1009.

**index.html (Part A's list, carried over).**

Visible text (the user can see or hear it):
- 1268: "rounded braincase" (Evolution stop text).
- 1448: 'the "gut–brain axis"' (Gut microbiome card, also spoken in its tour).
- 1479: "The gut–brain axis: two-way signals..." (Gut microbiome).
- 1613: group name "Cerebellum and brainstem" and "The brainstem runs breathing, heart rate...".
- 1614: "from the brainstem to the first lumbar vertebra".
- 3244: "The brainstem sets the pace" (breathing card, also read aloud).
- 3445: lesson stop title "Brainstem and thalamus"; "cross to the opposite side in the brainstem".
- 3476: "carries the signal into the brainstem".
- 3477: stop title "Brainstem"; "Nuclei in the brainstem compare...".
- 3478: "passes through the midbrain and thalamus".
- 3494: "leaves the main route for the midbrain".
- 3634: "the brainstem can no longer compare the two".
- 3651: "the side road to the midbrain".
- 3689: 'Cerebellum is Latin for "little brain"' and "The brainstem keeps you breathing."
- 3866, 3867, 3881, 3882: path label 'Brainstem' (shown in the moving-lesson caption, and used by Ride the signal).
- 4170: "The cochlear nerve carries the signal to the brainstem".
- 4376: "midbrain: pupils, turning your eyes to movement" (Sight figure).
- 4449: 3D label "to the midbrain".
- 4476: "the pretectal area in the midbrain" (Vision lab).
- 5088, 5089, 5090, 5092, 5093, 5094, 5095: "braincase" in the SPECIES texts. Of these only the Neanderthal text can still appear; the others belong to the dead body-shape code (problem 7).
- 5184: picture caption "a small braincase" (chimpanzee; shown only in old dead code).
- 7172, vocabulary data (61 hits in all; the visible ones):
  - part names used as headings and as "Connects to" buttons: "brain ventricles", "brainstem" (its own entry, and in the connect lists of brain ventricles, cerebellum, spinal cord, vagus nerve, cranial nerves of the face, vertebral artery, habenula, subthalamic nucleus).
  - word roots: cerebral arteries `Latin cerebrum, "brain"`; cerebellum `Latin cerebellum, "little brain"`.
  - picture captions: cerebral arteries "...arteries of the mind and brain stem"; cerebellum "...cerebellum and brainstem colored".
  - key terms: "midbrain" (defined as "the top part of the brainstem..."), "cerebral aqueduct ... through the midbrain", "basilar artery ... in front of the brainstem", "deep brain stimulation".

Code names only (the user never sees them):
- 1261 `id:'brain'`, 1298 `stop:'brain'`, 1385 `'brain'` in the tour list: the id of one Evolution stop. Must stay the same in all three places and with 5552.
- 5552 `evo_brain`: the effect name for that stop.
- 1611 and 1613 pattern words `forebrain`, `brainstem`, `midbrain` (they match part names in the model files; must stay).
- 3067 pattern `midbrain|...|brainstem`. 4092 pattern `brain|mind`.
- 1849, 1925, 3067 `uBrain` (a shader value name).
- 3476 match string 'Cerebellum and brainstem' (must equal the group name on 1613).
- 3602 key 'Brainstem and thalamus', 3634 key 'Brainstem', 3689 key 'nerv|Cerebellum and brainstem' (must equal the stop titles and group name).
- Comments: 1878, 1887, 4108, 4142, 4520, 5080.
- 7172: the tag `"s":"brain"` on 34 vocabulary entries (a code for the area; used at 6428 only to sort, never shown); pattern fields (`basal forebrain`, `midbrain`); picture file names and web addresses.

Odd wording left by the earlier wording pass in index.html (the rule was applied, but it reads wrong; all visible unless marked):
- 1190 "It leaves the mind inside the vagus nerve". 1238 "a mind the size of a chimpanzee's". 1262 "Mind size grew ... about 450 cm³". 1266 "Its mind was about 1,100 cm³".
- 1550 "protect the mind, cord and chest organs". 1553 "The mind and spinal cord form the central nervous system". 1600 "the cranium encloses the mind". 1611 "The largest part of the mind, which weighs about 1.4 kg". 1617 "12 pairs leave the mind directly". 1633 group name "Head and mind vessels"; "circle of Willis under the mind".
- 3445 "so the left mind feels the right hand" (lesson stop).
- 4001 (comment). 4068, 4078 "the mind works out what and where". 4095 "Lap 2, to the mind". 4097. 4162. 4222. 4325 "the mind learns to read it". 4372 "right side of the mind" / "left side of the mind". 4397. 4437 "To the back of the mind". 4475. 4599 "your mind filled the gap in".
- 5091 "a chimpanzee-sized mind". 5094 "A bigger mind (about 1,100 to 1,300 cm³)". 5190 "Their minds were large, about 1,200 to 1,750 cm³". 5498.
- 7172 picture captions: "arteries of the mind", "Lateral view of a human mind".
- Same kind, line numbers only (Part A noted them while reading and did not keep the words): 2752, 2755, 3423, 3460, 3470, 3492, 3493, 3496-3497, 3709, 3759, 3863, 3878.
- The same kind of wording is in mind.js too, by design of that section (for example 81 and 604 "leave the mind and brainstem", 727 "speeds inside the mind and cord vary"). Part B did not list every such line; the section is named for it.

### Not finished, and limits

- Nothing was run in a browser (4 GB laptop, no browser allowed). Problems 9, 11, 12 and 14 are marked sure because the code and the body data leave no other path, but none was seen on a screen.
- The picture and model files were not opened, only checked to exist (Part A). Part B read the two body lists as data.
- The on-screen count of controls in the three newer sections was not taken (it needs the page running); the count given is of the places in the code that build them.
- Part A's odd-wording line numbers in the last list carry no words; Part B did not re-read those lines.
- Problem 6 was the only Part A problem Part B re-checked. Problems 1 to 5 and 7 are carried over as Part A wrote them and were not re-traced.

## After the fix (2026-12-23)

- **Status:** minor problems (was: minor problems). Every sure fix that does not need Lane is in; what is left needs Lane or is unseen leftover code.
- **Fixed (line numbers are the new ones):**
  - Problem 2: "Sound is off" message now points to Unmute on a tour or lesson card, and says "This device has no built-in voice." where there is none (index.html 6480).
  - Problem 3: a message shows when the 3D library does not load (index.html 1541). Proven on a light temp copy: before 1 script error and no words, after 0 errors and the message.
  - Problem 8: the look-behind is gone from both files (mind.js 1051, repro.js 655). Same output on 202,735 strings in python and 100,019 in real JavaScript.
  - Problem 9: the corpus callosum question opens the halves halfway; the card text was changed to match (mind.js 1068, 135).
  - Problem 10: "Reset the view" sets the word to "Closed" and refreshes the caption (mind.js 326).
  - Problem 11: the female stomach marker is placed from the liver rows of the body list (mind.js 504). The organ list order was left alone, so the cards keep their order.
  - Problem 12: the Organs level finds 9 organs on the female patient (games.js 364, 365, 368, 384). Her kidneys are split by side and keep the names "Right kidney" and "Left kidney".
  - Problem 13: `momLoad` is one shared promise (repro.js 183 to 185).
  - Problem 14: the Longitudinal fissure label is not shown in the fetal MRI view (mind.js 870).
  - Problem 15: the Honest labels line was reworded (mind.js 1011).
  - Problem 16: the three live lines are written only when their text changes (repro.js 11, 142, 446, 552 to 554).
  - Problem 17: `KIT_VER` is now `20261223` (index.html 5828; its one use is on 5827).
- **Left, and why:**
  - Problem 1 (Side by side tick box), problem 4 (hidden tutor), problem 5 (`?pack=` loads any script), problem 6 (6 "Image coming soon" entries): need Lane.
  - Problems 7 and 18 (leftover code and comments): left in place. The user cannot see any of it, and the full page could not be run to prove each piece unused.
  - Wording under Lane's "the mind" rule: not touched; the list above is for Lane.
- **Checks after the fix:** `fleet_check.py` on index.html: 2 of 2 scripts parse clean, tag problems 0, ids missing 0 (the same as before). `fleet_check.py --js`: ok for mind.js, repro.js, games.js (the same as before).
- **Not run:** the full 3D page was not opened in a browser before or after, as in the report itself. Problems 9, 11, 12 and 14 are fixed from the code and the body data and were not seen on a screen. Lane should check on a phone: the female Organs level, the corpus callosum question on the male body, the stomach in the female Autonomic view.
- **Original kept:** `docs/fleet/history/3d-anatomy/original/3D-Anatomy/` (the four code files and the notes file). Change log: `docs/fleet/history/3d-anatomy/CHANGELOG.md`.

## Earth Scope

- **Path:** `Earth-Scope/` (entry `Earth-Scope/index.html`)
- **Status:** minor problems
- **Read:** all 3,450 lines of `index.html` (the checker counts 3,451 because the file ends with a line break), plus `earth-scope-notes.md` (237 lines), `CHANGELOG.md` (93) and `docs/earth-scope-plan.md` (313), all in full.
  - The page is 24.3 MB, so it was read from a slim copy made in the temp folder: the same file with the same line numbers, where six long data values were swapped for short stand-ins of the same kind. The slim copy was deleted afterwards. The real file was never opened in a browser.
  - Stepped over, after identifying each one with python on the real file (name, kind, first and last characters, and that it is one closed value):
    - line 12 (42,148 characters): the `<style id="fonts">` block, two fonts as base64: VT323 (17,936 bytes) and Share Tech Mono (13,500 bytes). Clean base64, closed. Both are the same size as the copies in `lib/`.
    - line 331 (603,361 characters): three.js r128, minified, inside `<script id="lib3">` (licence banner on lines 326 to 330). It is byte for byte the same as `lib/three-r128.min.js` without its banner. `lib/three-r128.min.js` (603,445 bytes) was identified by its banner ("Copyright 2010-2021 Three.js Authors", version "128") and not read.
    - line 332 (14,046,863 characters): `const EMB={…}`, 54 packed files as base64 (15 JSON files, 1 packed number file, 2 gzip files, 36 pictures). Every entry is clean base64, closed, and byte for byte the same as the file of the same name on disk. All 15 JSON entries load with python's `json`.
    - line 335 (8,932,120 characters): `const IMG={day,night,drain,height,sky}`, five pictures as base64 (4 JPEG, 1 PNG). Clean, closed.
    - line 336 (107,773 characters): `const BORDERS=`, country borders as TopoJSON. Loads with python's `json` (595 arcs).
    - line 338 (178,297 characters): `const VOLC={lat,lon,name}`, 8,531 volcano points. Loads with python's `json`; the three lists are the same length.
  - Line 339 (8,989 characters, `const NOTABLE`, 65 volcano rows) and line 334 (`const TERRAIN`) are data too, but were read in full.
  - Pictures and data files were not opened, except: `terrain/extra.json` (the 14 file names), `seasons/seasons.json` (first and last month), and a python search of every JSON file for the word "brain".
  - The backups in `originals/` were not tested, as asked.
- **Script check:** pass, run on the slim copy with local links pointed at the real folder (`FLEET_BASE=…/Earth-Scope`). 4 of 4 script blocks parse clean, 0 tag problems, no duplicate ids, 0 inline handlers. The six data values the slim copy left out were checked by python on the real file instead (above). `fleet_check.py --js Earth-Scope/lib/three-r128.min.js`: ok.
- **Controls checked:** 140 control templates and all 140 have real code behind them: 19 buttons in the page's own HTML, and in code 105 buttons, 15 input boxes and sliders, and 1 drop-down (many of these are repeated from lists, such as the 12 layer switches, 27 fine-detail places, 25 tour stops and 7 Apollo sites). Also 31 keys, the game controller mapping, 6 pointer handlers (drag, pinch, twist, two-finger tilt), the wheel, and the tappable labels on the globe. None is dead, none points at a missing function, none is a placeholder.

### Local files

- Every local path the page asks for was collected (literal paths and the patterns built in code), expanded with python, and tested against `git ls-files Earth-Scope` with exact upper and lower case: 378 paths, 0 missing.
  - 27 packed names (the `EMB` list without the season pictures), `terrain/base.png`, `terrain/r/0_0.png` to `11_23.png` (288), `terrain/h/0.png` to `12.png` (13), `terrain/extra.json` and the 14 files it names (`terrain/gebco/0` to `7`, `terrain/coast/0` to `5`), `earth/day-8k.jpg`, `earth/night-8k.jpg`, `moon/color-2k/4k/8k.jpg`, `moon/normal-2k/4k.jpg`, `moon/height.png`, `moon/height-1k.png`, `ocean-temp/sst-1440.png` and `sst-720.png`, and `seasons/seasons-2000.png` to `seasons-2026.png` (27).
- Tracked files that nothing in the page asks for (leftovers, not problems): `lib/three-r128.min.js`, `lib/vt323.woff2`, `lib/share-tech-mono.woff2` (all three are packed inside the page; the folder is the source the packing tool reads), the two notes files, and the two backups in `originals/`. No data folder is unused.
- No path starts with "/" and nothing points at a folder on this laptop. The home page links the app as `Earth-Scope/` (repo `index.html` line 58), which exists.

### Outside sites

Sites the code can contact by itself (fetch or import), by line:

| Site | Lines | For | On Lane's approved list (notes lines 72 to 98) |
|---|---|---|---|
| gibs.earthdata.nasa.gov | 1579 to 1592, 1886 to 1889 | live map tiles, Snow now | yes (2026-12-05) |
| s3.amazonaws.com | 3228 | live ground heights | yes |
| elevation.nationalmap.gov | 3235 | USGS 3DEP, US only | yes |
| portal.opentopography.org | 2154, 3240 to 3241 | LiDAR and key check, own key | yes |
| tile.googleapis.com | 2153, 3288 | Google 3D tiles and key check, own key | yes |
| opencellid.org | 3085 | cells and key check, own key | yes |
| cdn.jsdelivr.net | 2273, 3282 to 3287 | Anthropic SDK, newer three.js, 3D tiles code, Draco | yes |
| Anthropic API (through the SDK) | 2289 to 2295, 2156 | Ask AI and key check | yes (api.anthropic.com) |
| volcanoes.usgs.gov | 2339 | live alert levels | yes |
| **www.gmrt.org** | 1189, 3248 | live sea floor, measured-or-filled check | **no** |
| **api.gbif.org** | 2879 to 2894 | animal search and sighting maps | **no** |
| **api.inaturalist.org** | 2882 | everyday animal names | **no** |

- The other 35 hosts the checker lists are plain links only (`target="_blank" rel="noopener"`): Settings help (lines 2140 to 2146), volcano forecast pages (2357 to 2363), the Sources screen (3127 to 3180) and the OpenCelliD credit (3108). The fact sources in `facts/facts.json` link to 87 more hosts, also as plain links.
- On the approved list but no longer contacted by the page (they were one-time downloads): coast.noaa.gov, www.gebco.net, volcano.si.edu, coralreefwatch.noaa.gov, sealevel.nasa.gov, www.ncei.noaa.gov.
- The seven cdn.jsdelivr.net addresses were tested with a header-only request on 2026-12-23: all answered 200.

### API keys

- Stored as plain text in localStorage: `earthscope.key.google`, `.opentopo`, `.opencellid`, `.anthropic` (written line 2178, read line 2148, removed line 2179). The box is a password box with a show/hide eye; after Save the box is emptied.
- Sent only to: tile.googleapis.com (Google key, in the address on line 2153 and through the tiles code on line 3288), portal.opentopography.org (lines 2154 and 3240 to 3241, in the address), opencellid.org (line 3085, in the address, with `referrerPolicy:"no-referrer"`), and the Anthropic API through the SDK (lines 2272 to 2274).
- Saved keys are checked by themselves 4 seconds after the app opens (line 3385), each only with its own service. No key and no address holding a key is written to the console.
- Two things for Lane to know, neither is a fault in the code:
  - The Anthropic key is handed to SDK code that is downloaded from cdn.jsdelivr.net each time, with no version number (see problem 4).
  - All of Lane's apps share one web address and localStorage is shared by address. Any other page on that address could read these four keys.

### Memory on phones and tablets (the 2026-12-20 fix)

- Line 364: `SMALLMEM` is true for a coarse pointer, a short side under 600 px, or a touch screen that calls itself a Mac or Android.
- Lines 369 to 372: on `SMALLMEM`, Balanced uses the 4k Earth, 2k Moon, 512 mesh, 1.5x pixels and 4 by 4 tiles; Max keeps the 8k day map with 4k night, 4k Moon and 6 by 6 tiles, and warns in its text.
- Lines 397 and 398: `freeTex` disposes a texture and shrinks its canvas to 0; `trimCache` closes the oldest pictures first. Line 1493 unplugs a zoom picture from the drawing before freeing it, as the notes ask.
- Terrain picture cache: 40 pictures or 32 MB on `SMALLMEM`, 192 MB otherwise (line 1477). Live tile cache: 20 tiles against 96 (line 1585). At most 3 years of season maps (line 1925). The drift map is 1,024 wide on phones (line 1643).
- Read and consistent. Whether it is enough on a real tablet cannot be told from the code; the changelog says it was only measured in a tablet-size test view.

### Problems

1. **Three sites are contacted that are not on Lane's approved list** (lines 1189 and 3248 www.gmrt.org; lines 2879 to 2894 api.gbif.org; line 2882 api.inaturalist.org; sure, needs Lane): the notes say to ask Lane before using a new site. These three are written down in the notes (line 237) as "new outside sites used by the app", and the plan says Lane asked for the animals layer, but no line records that he approved the sites themselves. The animal name a person types is sent to GBIF and iNaturalist, and the spot tapped on the drained sea floor is sent to GMRT. Nothing is broken. **Fix:** Lane says yes or no. If yes, add the three to the "Outside sites" list in `earth-scope-notes.md`; the app is not changed. If no, those two features would have to be switched off, which is his call.
2. **Seen-fact counts can go wrong after the facts file is changed** (lines 2194 to 2201, possible): the app remembers seen facts by their place number in the whole list, and tests "any left?" by comparing how many numbers are stored with how many facts the topic has (line 2195). If `facts/facts.json` is ever changed again (it grew from 1,008 to 1,014 during the build), old stored numbers can point at other topics' facts. A topic can then say "you have seen all" while some were never shown, or show a count like "45 of 41 seen". Nothing goes wrong while the facts file stays as it is, and "Reset seen facts" clears it. **Fix:** on line 2195 test the topic's own facts: `const factsLeft=t=>{const s=seenOf(t);return FACTS.byTopic[t].some(i=>!s.has(i));};` and on line 2203 count the same way (`n:all.filter(i=>seen.has(i)).length`).
3. **One fun fact says "brain"** (`facts/facts.json`, topic "life", also packed inside `index.html` line 332; sure, needs Lane): "Dolphins sleep with one half of the brain at a time." Lane's rule is "the mind". Here the word means the animal's organ, so changing it changes the meaning; Lane decides. **Fix (if wanted):** reword the fact in `facts/facts.json` and run `python tools/earth-scope/embed.py` to repack the page.
4. **The Ask AI code is loaded with no version number** (line 2273, possible): `https://cdn.jsdelivr.net/npm/@anthropic-ai/sdk/+esm` always gives the newest SDK. The other four outside libraries are pinned (lines 3282 to 3287). A future SDK that changes `beta.messages.stream`, `finalMessage` or `models.list` would break Ask AI and the Anthropic key check with no change to the app, and whatever code is newest that day handles the key. It works today as far as reading can tell. **Fix:** add the version the build was tested with, for example `@anthropic-ai/sdk@<version>/+esm`. Lane or the fix session picks the number.

### Could not be proven by reading

- Ask AI (lines 2284 to 2315) was never run with a real key (the plan says so). Its request was compared with Anthropic's documentation on 2026-12-23: the model `claude-opus-5-5` exists (now listed as a legacy model, to be retired not sooner than 2027-09-22), and `output_config:{effort:"low"}`, the beta `server-side-fallback-2026-07-01` and `fallbacks:"default"` are all accepted for it. If a fallback model takes over part way through an answer, the text shown is everything that streamed, from both models; whether that reads well cannot be told without running it.
- Google Photo-real 3D (lines 3281 to 3306), OpenTopography LiDAR (lines 3240 to 3241) and live OpenCelliD cells (lines 3085 to 3093) need Lane's own keys and were never run with real ones. The code paths were read and every one has a plain message for no key, a bad key and no connection.
- Frame rate, battery use and real touch cannot be told from the code.
- Line 3085: a request is counted against the day's 1,000 before it is sent, so a request that fails for no connection still counts. The count shown can be a little higher than the real one.
- "Home: Moon" flies to the Moon, while "Back to Earth" flies to the home spot on Earth. The comments say this is by design.

### Leftovers (no effect for the person using the app)

- Lines 9 to 11: `<title>` and two `<meta>` tags sit after `<body>` opens (line 8) and not in `<head>`. Browsers still use the title, and the script finds the theme-color tag (line 349). `<meta name="claude:viewport-fit-sides">` (line 10) is left from when the page was a Claude artifact; nothing reads it.
- The three leftovers the plan already names: `closeSheet`, `LIVE.last` / `LIVE.note`, and the unused arguments of `statusRows`.
- The `lib/` folder is not asked for by the page (see Local files).
- `earth-scope-notes.md` line 6 says the build is "not pushed", and line 14 gives old line numbers (176 to 181) and an old size (9 MB) for the data lines; they are now lines 334 to 339 and the page is 24.3 MB.
- No `console.log` (33 `console.warn`), no commented-out code blocks, no duplicate function names, no "TODO", "coming soon" or lorem ipsum, no empty tab.

### Checked and fine

- Loads: doctype, html and body present; 4 of 4 script tags and 3 of 3 style tags close. The only scripts are inline. Nothing outside is needed to open the page.
- Script errors: every function called exists. Names used before their line (`recall` on line 373, `drift`, `VEXAG`, `MONL`) are either function declarations or only used inside functions that run after loading. Functions that are wrapped later (pick, showVolcano, showPoint, closeCard, setQuality, lookup and others) are reassigned legally.
- Saving: every key written is read back under the same name through `store` and `recall` (lines 1159 and 1160), both inside try/catch. `quality` and `drift.colors` are checked against the allowed values before use (lines 373 and 1706). No other app in the repo uses the `earthscope.` prefix. No `window.claude` or `window.storage`, so nothing depends on the Claude host.
- Phone: viewport tag present (line 5); pointer events for touch and mouse; 8 `@media` rules; no fixed width of 480 px or more.
- The word "brain": not in the page's own text. In the data: the one fact in problem 3, and two mine names from the US Geological Survey list ("Brain" and "East Braintree Arsenic" in `metals/mrds.json.gz`), which are real place names.
- "Camptothec" in place of "Tropic of Capricorn" (lines 961 and 2809) is by Lane's request (notes line 70).
- Names from data and typed text are passed through `esc()` in the templates that were read (for example lines 1282, 1285, 2205, 2287).
- Tutorial: all 12 steps point at controls that exist. Volcano tour: all 25 stops have data, and back, pause, next, end and X are wired.

### Checker flags that turned out fine

- "10 ids asked for but not found" (`pIceOn`, `pSep`, `pMar`, `pModOn`, `pSeaL`, `pSheetL`, `pSnowL`, `pPoleL`, `metG`, `key-opencellid`): all are built at run time. The first eight by the helper `tg(id,…)` in `polarHTML` (lines 2026 to 2048), `metG` from the list `MET_B` (line 3017), and `key-opencellid` as `key-${k}` (line 2162).
- "fetch( calls: 25, import(): 5": all listed in the Outside sites table, or local files that exist.
- "JSON.parse on lines 2194, 3067, 3084": 2194 and 3084 are inside try/catch with a fallback; 3067 parses the packed tower file inside `towLoad`, whose caller catches a failure and shows a message.
- "leftover" hits on line 500: shader code (`c.xxx` is a colour shorthand), not a leftover.
- "localStorage written `earthscope.`+k": the storage goes through one small helper; the real key names are listed in the description.
- "touch events: 0": the globe uses pointer events, which cover touch and mouse.
- 46 web hosts named: 11 are contacted (table above; the twelfth, the Anthropic API, is reached through the SDK and its address is not written in the page), the other 35 are plain links.

## After the fix (2026-12-23)

- **Status:** minor problems (was: minor problems). Both problems that did not need Lane are fixed; the 2 that are left are his choices.
- **Fixed:**
  - Problem 2, seen-fact counts (lines 2195 and 2203): tested on a tiny temp page holding the app's own lines 2193 to 2203 with stale stored numbers. Old code: both topics said "seen all" with nothing shown. New code: a fact is shown, counts read "1 of 3" and "2 of 2".
  - Problem 4, SDK version (line 2273): pinned to `@anthropic-ai/sdk@1.25.0`. Found with one small request for the CDN's own `package.json` (newest = 1.25.0) and checked with a header request ("X-JSD-Version: 1.25.0", 200). The file at that address has the default export, `beta.messages.stream`, `messages.stream`, `finalMessage` and `models.list`. No personal details were sent.
- **Left, needs Lane:** problem 1 (three outside sites not on the approved list) and problem 3 (the "brain" fun fact; needs the packing script).
- **Still not proven:** Ask AI was never run with a real key.
- **Original:** no copy kept (24.3 MB); `docs/fleet/history/earth-scope/ORIGINAL.md` gives the commit and the `git show` command.
- **Checker:** same method as before: a slim temp copy (six data lines swapped for stand-ins, same line numbers, deleted after) with `FLEET_BASE` set to the real folder. 4 of 4 script blocks parse clean, 0 tag problems, no id used twice, the same 10 run-time ids flagged as before.
- **Run:** `fleet_run.py` was not used on the real page (memory), same as the first check, so there is no before and after error count. The file changed by 3 lines; line endings (CRLF) and the 3,450 line count are unchanged; the data lines are byte for byte the same.
- **Notes files:** a dated entry was added at the end of `Earth-Scope/CHANGELOG.md` and `Earth-Scope/earth-scope-notes.md`.

## Soul System

- **Path:** `Soul-System/` (entry `Soul-System/index.html`)
- **Status:** minor problems
- **Read:** all 5,944 lines of `index.html` (the checker and python both count 5,944), every line except the data lines below. No notes file exists for this app. The 12 pictures were listed by name and not opened.
  - Stepped over, after identifying each with python on the real file:
    - lines 1617 to 1630: `const HZ = {…}`, the saved NASA JPL Horizons tracks for 14 spacecraft (v1, v2, nh, clip, clipFine, jwst, dscovr, juno, mro, ody, mex, tgo, hope, maven). A pattern test showed they hold numbers only.
    - line 2317 (67,139 characters): `const SIG_IMG = {…}`, the catalog of 91 picture records. It loads with python's `json`, and every key is the same as its record's `id`.
  - Long lines that were read in full: 693 (a paragraph of help text), 2318 (`SIG_LIVE`, 5 live picture records) and 2319 (`SIG_PAIRS`, 6 compare pairs).
  - three.js r128 and OrbitControls come from two outside addresses (lines 698 and 699) and were not read. No copy is in the repo.
- **Script check:** pass. `fleet_check.py`: 1 of 1 inline script blocks parses clean, 0 tag problems, 286 ids defined, 201 asked for, 0 not found, no duplicate ids, no duplicate function names, no `console.log`. There are no separate `.js` files. Because the checker tests spelling only, names used before their line were also checked by reading and with two python passes over every top-level statement: none runs before it is declared.
- **Controls checked:** 125 controls in the page's HTML (107 buttons, 10 inputs, 4 drop-downs, 2 fold-out sections with their 2 headings) and 74 control templates built in code (51 buttons, 4 inputs, 4 drop-downs, 15 links). All 199 have real code behind them. 124 of the 125 HTML controls can be reached; one, "Ask AI" in the Controls card, is always hidden by the style sheet (see Leftovers). Two do not do their full job: the Ask button on the GitHub page (problem 3) and Download after switching to the other view (problem 5). Also checked: 79 `addEventListener` calls, the keys, tap and double-tap picking, and the 16 "Fly to" buttons, each of which has a place in the code with the same id.

### Local files

- The page asks for 12 local files, all through `'textures/' + name` (lines 3973 to 3985 and 4011): `sun.jpg`, `venus_atmosphere.jpg`, `mars.jpg`, `jupiter.jpg`, `saturn.jpg`, `uranus.jpg`, `neptune.jpg`, `moon.jpg`, `earth_day.jpg`, `earth_night.jpg`, `saturn_ring.png`, `stars_milky_way.jpg`.
- All 12 exist in `Soul-System/textures/` with the exact same upper and lower case.
- The folder holds exactly those 12 files. No picture is unused.
- Mercury and Pluto have no picture file; they are painted in code. A picture that fails to load keeps its painted stand-in.
- No path starts with "/" and nothing points at a folder on this laptop.

### The three features that must stay

All three are present, and by reading they work.

- **Zoom lock** (lines 984 to 1040, and 1543 to 1576): `setFollowing` turns off sliding and makes two fingers zoom and circle (line 992). Each frame `follow()` moves the camera and its target by the body's own motion and sets the closest zoom to 1.25 times the body's size, so the lock holds at any zoom. `zoomBy` keeps the lock. Only a slide or fly (`userMoved`, line 2722) or Release camera ends it. A tap must be one pointer, under 600 ms and under 5 px, so a pinch cannot pick a planet. The galaxy view applies the same lock (line 4512).
- **Swipe-back edge** (lines 1523 to 1540): `EDGE_PX = 24`. Window-level listeners in the capture phase stop a touch on the 3D view that starts less than 24 px from the left edge, and its later move, end and cancel events, for both touch events and pointer events. The 3D controls never see that touch.
- **Pentagon trail** (`buildPath`, lines 1281 to 1304; used by `showTrailAndGoHome` at 1305 and `keepPrevious` at 1331): the free-flight path is drawn as a line from blue to gold with five `THREE.ArrowHelper` markers at 1/6 to 5/6 of its length, a "Start" label, a gold dot and a "You were here" label. The path before it is kept at 0.35 opacity. The word "pentagon" is not in the code. The five-sided look comes from the arrow head that three.js r128 draws with 5 sides; that is from knowledge of the library, since its file is loaded from outside and was not read here.

### Problems

1. **Mission planner breaks for a trip to Earth's Moon from another planet** (lines 5488 and 5532, sure): set From to Mars (or any planet but Earth) and To to "Moon (Earth)". The code treats the Moon as its own destination round the Sun, but the Moon has no Sun-orbit numbers, so line 5532 stops with an error for rocket, ion drive and sail. The result box stays on "Working it out…", no path is drawn, and the "All four ways" table is not filled. A second try shows "undefined" as the time, because the half-made answer was already stored (line 5491). It also happens when a trip from Earth to the Moon is open and From is then changed. Light speed alone still works. **Fix:** on line 5488 remove `&& b !== earthMoon`, so from another planet the Moon is planned as a trip to Earth, the same way other moons are planned as a trip to their planet. Earth to Moon and Moon to Earth are not changed by this (they are handled by `isMoon` on line 5504). Not run, worked out by reading.
2. **NASA library photo that fails shows a broken picture, not the message** (line 2289, sure): the `onerror` text sits inside a template string, where `\'` becomes a plain `'`. The browser then gets `…>This photo didn't load…` inside a quoted string, which is a script error, so the message "This photo didn't load from NASA." never appears. **Fix:** write `didn\\'t` on line 2289, the way line 2229 does.
3. **Ask cannot answer on the GitHub page** (lines 1376 and 1428, sure, needs Lane): Ask uses `window.claude.use('sample')`, which only exists inside claude.ai. On the GitHub page the Ask bar is still at the top of the screen and every question gets "AI answers are not available in this view. Open the page in claude.ai while signed in to ask questions." **Fix:** Lane picks one: hide the Ask bar when `window.claude` is missing, or leave the bar and its message as they are.
4. **A Pluto picture is shown under "Climate, ocean & ice"** (line 3570, sure): in Explore by data, the sample pictures are chosen by a pattern on the picture id. The piece `col` is meant for the Columbia Glacier pictures but also fits `nh-color`, so "The rich colours of Pluto" is the first sample shown. **Fix:** remove `col|` from the pattern on line 3570 (the Columbia pictures are named `ls-col…` and are already covered by `ls-`).
5. **Download gives the original after switching to the other view** (lines 3368 and 3423, sure): in the picture viewer, the Download link is written once when the picture opens. Pressing "Show: infrared" (or the other view the picture offers) changes the picture but not the link, so Download still saves the first version. **Fix:** in the `#svAlt` handler on line 3423, also set the Download link's `href` to `sv.alt ? m.alt.fu : m.fu`.
6. **A note from the build chat is in the James Webb card** (line 1827, sure): the card text says "(the questions said L1/L2: Webb is at L2; DSCOVR is at L1)". "The questions said" means nothing to a reader. **Fix:** change it to "(Webb is at L2; DSCOVR is at L1)".
7. **Light-speed "travel time now" goes out of date** (line 5490, sure): answers are stored so they are not worked out twice. Rocket, ion and sail answers are stored per day, but a light-speed answer is stored with no day. After the date moves (for example after "Show it" speeds time up), "Travel time now", "Distance now" and the light row of the table still show the first numbers until the page is reloaded. **Fix:** on line 5490 remove `|| prop === 'light'` so light answers are also stored per day.
8. **One saved setting is read with no safety net** (line 3503, possible): `localStorage.getItem('ss-fov')` runs while the page loads and is not inside try/catch. Every other read and write is. In a browser that blocks site storage this line would stop the script, and the app would not start, since the drawing loop starts on the last line. **Fix:** `let on = true; try { on = localStorage.getItem('ss-fov') !== '0'; } catch (_) {} const fov = {on};`.

### Could not be proven by reading

- Whether the page draws, frame rate, real touch and the voices on a real phone. No browser was used, as asked.
- three.js and OrbitControls load from outside. If either address fails, the page is blank. Their code was not read.
- Each live source (CelesTrak, NASA, NOAA) was read for its failure path, and each has a plain message. The addresses were not called.
- Ending the tour on its last stop (the galaxy) leaves the view zoomed out past the edge of the solar system, so the next frame switches to the Milky Way view (lines 3940 to 3945 and 4534 to 4537). The code comment says ending elsewhere is pulled in to avoid a jump; at the galaxy stop it is left as it is. This reads as meant.

### Leftovers (no effect for the person using the app)

- Line 476: the "Ask AI" button in the Controls card has code (line 1444) but line 44 of the style sheet hides it at every screen size, and the class it switches (`closed` on the Ask bar) has no style rule. The Ask bar is always shown, so nothing is lost.
- Line 3427: `[data-pastgo]` is listed in a click handler, but nothing in the page has that attribute and no branch uses it.
- Line 4684: `colPausedMain` is declared and never used.
- The narrator has no script for the Light, Trips and Stand here cards. Their player is built hidden (line 3094), so nothing shows.
- No `console.log`, no commented-out code blocks, no "TODO", "coming soon" or lorem ipsum, no empty tab. Four kinds of data in Explore (Magnetic fields, Particles, Gravity, Exoplanets) show a sentence in place of sample pictures, "This is measured, not photographed"; that is written on purpose and still lists the spacecraft.

### Checked and fine

- Loads: doctype, `</html>` and `</body>` present; 3 of 3 script tags and 2 of 2 style tags close.
- Saving: `ss-tle-v1`, `ss-starlink-v1`, `ss-narr-v1`, `ss-fov` and `ss-weight` are each written and read under the same name. No key is written and never read. The four `JSON.parse` calls (lines 2077, 2104, 3072, 5848) are inside try/catch, with a fallback.
- Phone: viewport tag present; 33 pointer handlers and 6 touch handlers; 11 `@media` rules; below 1,180 px the Ask bar becomes full width; no fixed width of 480 px or more.
- Picture ids: all 86 picture ids named in code, and both halves of every compare pair, exist in the catalog. `live-ground` and `live-rover` are handled by their own code.
- "Fly to": all 16 `data-go` ids (2 places, the collision, 6 black holes, 7 planet systems) have matching entries; all 6 `data-act` values have a branch.
- Stand here and the planner: all 9 planets and Pluto have an entry in the surface table (35 worlds in all); every time speed the code sets is in the speed list.
- The word "brain": not in the page.
- No price, payment or login code. No API key for an AI service. The only key in the page is NASA's public `DEMO_KEY` (line 3618).

### Checker flags that turned out fine

- "1 control whose id never appears in any inline script: `askGo`" (line 512): it is the submit button of the form `#askForm`, and the form's submit handler is on line 1420.
- "fixed width `min-width:761px` in `#pillCompass`" (line 276): it is a media rule, `@media (min-width:761px) and (max-height:900px)`, not a fixed width.
- "fetch calls: 11": all go to the outside sources named in the description (lines 2081, 2100, 2215, 2240, 2251, 2255, 2258, 2279, 2293, 3212, 3618), each inside try/catch or a caller that shows a message.
- "localStorage key `key`" (lines 2077, 2087, 2102, 2104): a variable that holds `ss-tle-v1` or `ss-starlink-v1`.
- "JSON.parse on line 2104": inside an outer try; a bad saved copy ends in the "couldn't load" state with a retry button.
- "3 inline handlers": two `onerror` on pictures (one is problem 2) and one that hides the picture-of-the-day box if its picture fails.

## After the fix (2026-12-23)

- **Status:** minor problems (one left, and it needs Lane).
- **Fixed (7), all in `Soul-System/index.html`:**
  - Problem 1: Moon trips from another planet now plan as a trip to Earth (line 5489).
  - Problem 2: the "This photo didn't load from NASA." message now shows (line 2289).
  - Problem 4: Pluto is no longer under "Climate, ocean & ice" (line 3571).
  - Problem 5: Download follows "Show: infrared / original" (line 3423).
  - Problem 6: the build-chat note is gone from the James Webb card (line 1827).
  - Problem 7: light-speed answers are stored per day (line 5491).
  - Problem 8: the `ss-fov` read is inside try/catch (lines 3503 and 3504). Proven by reading: it was a top-level statement outside any try.
- **Left:**
  - Problem 3 (Ask on the GitHub page): needs Lane. Not changed.
  - The leftovers (hidden "Ask AI" button, `[data-pastgo]`, `colPausedMain`): left; harmless, and removing them was not needed.
- **The three kept features:** zoom lock (lines 984 to 1040), pentagon trail (lines 1281 to 1304) and swipe-back edge (lines 1523 to 1540) are unchanged; the diff has no change on those lines.
- **Checks:** fleet_check: 1 of 1 script blocks parse clean, 0 tag problems, 0 ids missing; same as the untouched original. fleet_run was NOT used: the page is heavy for this laptop, so the fixes rest on the parse check and on reading.
- **Original kept:** `docs/fleet/history/soul-system/original/Soul-System/index.html`. Changes logged in `docs/fleet/history/soul-system/CHANGELOG.md`.

## The Root Field · Ant Colony

- **Path:** `root-field-colony/root-field-colony-latest.html`
- **Status:** minor problems
- **Read:** 2,143 of 2,144 lines, with the Read tool, top to bottom (lines 1 to 338 and 340 to 2144). `README.txt` (55 lines) was read too.
  - Stepped over: line 339 (603,352 characters). It is the three.js r128 library. Checked with python: it is the same text, character for character, as `Earth-Scope/lib/three-r128.min.js` after that file's 5-line licence comment (all 603,352 characters match). Lines 334 to 338 are the licence comment for it.
  - The 13 `-backup.html` files were not tested, as asked. Only their storage key names were listed with one python search (see problem 11).
- **Script check:** pass. `fleet_check.py`: 3 of 3 script blocks parse clean, 0 tag problems, 93 ids asked for and 0 missing, no id used twice.
- **Controls checked:** 46 fixed controls in the page (45 buttons and the save name box) and about 60 kinds of controls built while the app runs (speed, habits, map sizes, session cards, colony cards, battle cards, nest menu, nest view box, challenges, saves, log, crash box), plus the canvas gestures (tap, double tap, drag, Shift or right-button drag, wheel, pinch, two-finger slide) and 2 keys (Enter, Escape). Every one has real code behind it and none points at a missing function. The problems below are about what some of them do in special cases.

### How the video and the log are saved (asked for)

- **Log:** kept in memory (up to 20,000 rows) and written to localStorage key `rootfield-log` once a minute (last 6,000 rows, line 1487). "Copy CSV" uses the clipboard and falls back to a selected text box. "Download CSV" and the video both go through `downloadBlob` (line 1491): a plain link with `download` made from a blob. No `window.claude` and no `window.storage` anywhere in the file (python search of every line but 339).
- **Video:** `canvas.captureStream(30)` and `MediaRecorder` (lines 1493 to 1502), webm (vp9, vp8) or mp4, 6 Mbit/s. Nothing is stored; the file is made when you press Stop.
- **On the plain GitHub page both work** in Chrome, Edge, Firefox and Safari, because a blob download link needs no host feature. The on-screen note "Downloads may be blocked inside the published page; the offline file always saves" is about the Claude preview, not GitHub. Not run here (no browser allowed), traced by reading.
- If the browser has no `MediaRecorder` the button says so and does nothing else (line 1494).

### Problems

1. **"Saved" message shows the wrong colony count** (line 1669, sure): `'<small>'+(snap.cols||[]).length+1+' colonies'` glues the numbers as text. With no AI colonies it says "01 colonies", with 2 it says "21 colonies". **Fix:** put it in brackets, `((snap.cols||[]).length+1)`, as line 1691 already does.
2. **The Smoothness test moves your nest and your food** (lines 1710 to 1722 with `setField` lines 875 to 878, sure): the test switches to every map size, starting with 12 m. `setField` pulls your nest inside the smaller map (to within 5 m of the center) and pushes every food pile inside it. At the end only the map size is put back. So on a bigger map a nest placed away from the center ends up near the center, and all the food sits in a 12 m square. The note says it "puts your map back". **Fix:** remember `NX`, `NZ` and each food pile's `x`, `z` before the test and put them back after (`moveNest(x,z)` for the nest).
3. **Picking a map size in New session and then Cancel does the same** (line 1351 and line 1392, sure): the size buttons in the builder change the live map at once. Cancel puts the size back, but the nest and food have already been pulled in, as in problem 2. **Fix:** same as 2: keep the nest and food positions in `setupOrig` and put them back in `closeSession(true)`.
4. **The Best Nest Wins "Map" buttons resize the game you are playing** (line 1558, sure): tapping a map size on the battle setup tab calls `setField` on the live world, before any battle is started, and nothing puts it back when the panel is closed. **Fix:** remember the size when the tab opens and put it back on Close if no battle was started (the session builder already works this way).
5. **A smaller map leaves the other colonies and predators off the ground** (lines 875 to 878, sure): `setField` moves your nest and the food inside the new size but not the AI nests (`S.cols[i].x`, `.z`) or the predators. After going from 1 km to 12 m, their nests stay hundreds of metres outside the map and their ants pile up on the map edge. **Fix:** in `setField` also clamp each colony with `clampF(c.x,6)`, `clampF(c.z,6)` and each predator with `clampF(p.x,4)`, `clampF(p.z,4)`.
6. **Buttons for a colony that has just died break the screen or act on your own colony** (lines 1450, 1451, 1460 to 1465, 1706, sure, only when a colony is wiped out or removed while its card is on screen): the Controls tab is not redrawn when a colony dies (line 1597 only updates the ant count). On the dead colony's card, Size, Nest, Pace, Side or Remove throws an error (`c` is null), and the crash box "Something broke while running" then covers the whole app with no way to close it but reloading. Hunt, Move nest and Dig a new layout on that card act on YOUR colony instead. The same error can happen with "Move <colony>" in the Map panel (line 1706). **Fix:** at the top of `colSet` and `colAct` add `if(id!=null&&id!=='you'&&!c){renderControls();return}`, and in line 1706 skip when `colById(k)` is null.
7. **Starting a battle or loading a saved map during a timed run loses a colony** (lines 1568 and 1690 with lines 542 and 2004, sure, needs Lane): a run parks the main colony in `rootfield-idle-backup`. Start battle and Load both swap the world without ending the run, so the parked colony stays in storage. Then (a) on the next reload line 542 sees "no run but a parked colony" and replaces the battle or loaded map with the parked colony, and (b) if another run is started first, line 2004 overwrites the parked main colony with the battle world, and the main colony is gone for good. **Fix (pick one):** block Start battle and Load while a run is on, with a message "finish or give up the run first"; or bring the parked colony back first and ask before replacing it.
8. **A run that ends just before the page is closed gets stuck** (lines 2014 to 2017, sure, needs a close or reload inside about 4 seconds): `endRun` marks the run done and brings the main colony back 4.2 seconds later. If the page is closed in that gap, the save still has the finished run. After reopening, nothing ends it (line 2022 skips done runs), "Give up" does nothing (line 2014 returns), and the main colony stays parked until "↺ Restart run" and then "Give up" are pressed. **Fix:** at start, after loading, `if(S.run&&S.run.done)restoreParked()` (once the functions exist, for example next to line 2050).
9. **Timed runs can be won with the Size buttons** (line 1451, sure): during a run the Colonies panel still lets you set your colony to 50,000 or 500,000 ants. Sprint, Scout's honor, Rationed, Gauntlet and Roomba storm then end at once as a win and the time is saved as the best. The eating habit is locked during a run (line 1452) but the size is not. **Fix:** in `colSet`, `if(what==='size'&&you&&curRun()){toast('<b>Locked for this run</b>');return}`.
10. **The last minute of the run log is lost on a reload** (line 1487, sure, small): the log is only written to storage once a minute and not when the page is left, so up to 6 samples are lost although the text says "Kept through reloads". **Fix:** also write it in the `pagehide` handler (line 831).
11. **All 14 files in the folder share one saved colony on the live site** (line 376 and README, sure for the sharing, possible for damage, needs Lane): every backup file uses the same storage keys (`rootfield-antfarm-v2`, `rootfield-records`, `rootfield-idle-backup`, and `rootfield-ui` from v5 on; python search). On the live site all of them are one web address, so opening an old backup page loads and re-saves the newest colony with older code. README.txt says "Each HTML file keeps its own saved colony in your browser", which is only true for separate browsers. Unclear from this file alone what the older code does to a newer save (the backups were not read). **Fix (pick one):** correct the README line; or give each backup file its own key names.
12. **Speed row is cut off on a phone** (CSS line 76 and HTML line 229, possible): the 9 speed buttons sit in one row that cannot wrap and hides what does not fit. By the font sizes it needs about 368 px and a 390 px phone leaves about 338 px, so the 256× button (and part of 183× on narrower phones) is cut off. Could not be measured without a browser. **Fix:** add the class `wrap` to `#speedSet` (the rule `.speedset.wrap` on line 146 already exists).
13. **Side buttons run off a short, wide screen** (CSS line 37, possible): on a phone held sideways (wider than 700 px, about 360 px tall) the phone rules do not apply and the 9 side buttons need about 460 px, so the top ones are off the screen. **Fix:** add `@media(max-height:480px){.controls{gap:3px;top:50%;transform:translateY(-50%)}.icon-btn{width:32px;height:32px;font-size:13px}}`.
14. **Coming back to a hidden tab at a high speed can freeze the page** (line 2064, possible): time in a hidden tab is replayed in 1-second steps times the speed, up to a full day. One hour away at 256× is about 920,000 steps in one frame. The reload catch-up (line 826) caps itself at 40,000 steps; this one does not. **Fix:** use the same cap: `var sd=Math.max(simT>5?1:.1,simT/40000)` as the step size.
15. **Recorded video is black where the page is light** (lines 841, 842 and 1495, possible): the 3D canvas is see-through and the page colour shows behind it. A recording only has the canvas, so in light mode everything outside the ground (and the whole ground when see-through is on) comes out black. Could not be confirmed without a browser. **Fix:** while recording, `renderer.setClearColor(new THREE.Color(css('--bg')),1)` and set it back to `(0,0)` on stop.
16. **"Coming next" line in the Map panel** (line 283, sure, needs Lane): "Coming next on the Map: rocks and water ants walk around, and shaping hills." Nothing in the code builds these. **Fix (pick one):** take the line out, or keep it as a promise.

### Leftovers (no effect for the person using the app)

- Line 540: `applySpawn` at start, for a save that still holds `spawnOnLoad`. `loadState` (line 1971) always removes that field before its final save, so this line is not reached in normal use. If it ever were reached with a rival asked for, it would fail, because `AI_STYLES` (line 555) is not set yet.
- Lines 466 and 502: `oldSpawnRival` and `oldSpawnPred` are never called.
- Line 829: `leaveAndReload` is never called, so `LEAVING` (line 827) is never set.
- Line 1326: `startPlacing` is never called. Because of that the "rival" branch in line 1177 and `moveRival` (line 1324) cannot be reached.
- Line 1282: `syncStyle` is an empty function (still called on line 1976).
- Line 1289: `toastEl` and the `#toast` box (HTML line 314, CSS lines 91 to 94) are not used; messages go to the notice line in the menu.
- Line 857 `WORLD` and line 931 `turnLen` are set and never used. Lines 1898 and 1929: `Pd` is set and never used.
- Lines 1765, 1766, 1768: `predDisc`, `predEdge`, `predTag` are made and then always hidden (line 1913); predators are drawn from the pool on line 1769.
- Lines 516 to 532, 1764, 1776 to 1791, 1899 to 1911: the old single "rival" (one red ring and red dots). It only runs for a very old save or backup that has `rival.on`; line 561 turns such a save into a normal AI colony at start, but a pasted old backup loaded through `loadState` can still use this path.
- Line 1476: `if(!(S.battle&&S.battle.out)||true)` is always true.
- Line 383: a doubled `;;`.
- Line 2135: the test hook `window.__colony` (add a colony, read ant stats, step the colony). Left in on purpose for self-tests.
- No `console.log` in the app's own code (the checker's 5 are inside three.js on line 339). No commented-out blocks, no duplicate function names, no "TODO".

### Checked and fine

- Loads: 3 script blocks and 1 style block, all closed. The only outside file is the Google Fonts stylesheet (line 8). No path points at this laptop.
- Script errors: the catch-up at line 826 runs the colony forward before the 3D code is set up. Every function it can reach was traced (`hazards`, `predStep`, `aiStep`, `aiThink`, `queenMove` for AI colonies, `fightsAndTeams`, `huntUpdate`, `battleRules`, `save`) and each only uses things that already exist at that point (`nestFloodFrac` and `huntUpdate` check first).
- Saving: every key is read inside try/catch with a fallback (lines 322, 378, 448, 542, 853, 1480, 1661, 1724). The main save is only used if it has a number for `pop`. Pasted backups are checked the same way (line 1699).
- Phone and desktop: viewport tag present; touch events (tap, drag, pinch, two-finger slide) and pointer events for mouse and pen; wheel zoom; no fixed width of 480 px or more; sheets scroll.
- The word "brain" is not in the file.
- No price, payment, login or outside AI or API call. The `fetch` and `XMLHttpRequest` calls the checker counted are inside three.js; the app's own code never calls them.

### Checker flags that turned out fine

- "written but never read: 'rootfield-antfarm-v2'" (line 329): it is the same key as `KEY` (line 376), read on line 378. The crash box writes it by name.
- "fetch( calls: 2, XMLHttpRequest: 1" and "web hosts: http://www.w3.org x4": all inside the three.js library on line 339 (loaders the app does not use, and SVG/XML namespace names).
- "console.log 5, console.warn 339, console.error 111": all inside three.js on line 339.
- `JSON.parse` on lines 378, 448, 542, 1480, 1661, 1699, 1724, 2010: each is inside try/catch. Lines 1666 and 1690 parse text the app has just made with `JSON.stringify`.
- "showSaveFilePicker/download links: 1": the plain download link in `downloadBlob` (line 1491).
- "user-scalable=no": on purpose; the canvas has its own pinch zoom.

## After the fix (2026-12-23)

- **Status:** minor problems (was: minor problems). 12 of the 13 problems that did not need Lane are fixed; 1 could not be proven; 3 wait for Lane.
- **Fixed (line numbers in the fixed file):**
  1. "Saved" message colony count (line 1685).
  2. Smoothness test puts the nest, food, colonies and predators back (lines 1728, 1730; helpers `fieldKeep` / `fieldBack` lines 885 to 891).
  3. New session: map size then Cancel puts everything back (lines 1362, 1403).
  4. Best Nest Wins "Map" buttons: the tried size is put back on Close, on a tap outside, or on another tab, when no battle was started (lines 1555 to 1556, 1574, 1582, 1596, 1599, 1600).
  5. `setField` also pulls colonies and predators inside a smaller map (lines 880 to 882). Predators use 2 units from the edge (the edge they already bounce on) and not 4, so no predator of an existing save is moved on load.
  6. Buttons for a colony that is gone only redraw (lines 1462, 1474, 1722).
  8. A run already marked done at start brings the parked colony back (line 2151); the start message timer checks the run is still on (line 2067; without this the fix itself broke the page, found by test).
  9. Size on your own card is locked during a timed run (line 1463).
  10. The run log is also written when the page is left (line 1502).
  12. Speed row may wrap on phones only (line 189). The report's fix (class `wrap`) also moved the 256× button to a second row on desktop, so the rule was put in the phone block instead.
  13. Side buttons fit a short, wide screen (line 195).
  14. Hidden-tab catch-up capped at 40,000 steps (line 2081).
- **Not fixed:** 15 (black video in light mode): could not be proven; the no-window browser did not play the captured stream.
- **Left for Lane:** 7 (battle or load during a timed run), 11 (backups share storage keys), 16 ("Coming next" line). New question: Size on enemy cards is still open during a run.
- **Leftovers:** none removed.
- **Tests (temp copies, deleted after):**
  - Save and load: a world with 2 AI colonies, 1 predator, 1 food pile and a saved map "T1" was made with the ORIGINAL file. Both stored texts (`rootfield-antfarm-v2`, `rootfield-saves`) were put into the FIXED file's storage. At start the nest, map, colonies, predator and food matched the save and no saved field was missing. Loading "T1" from the Map panel gave a world equal to the save in every saved field. The original file gave the very same result on the same test. (The save's time stamp was set to "now" in both runs so the away-time replay did not blur the comparison.)
  - Fix tests in the fixed file: 1 ("3 colonies"), 5 (colony at 3000 pulled to 54, predator to 58), 2/3/4 (positions equal before and after, also after switching tab), 6 (no error, own colony untouched), 9 (locked in a run, free outside), 10 (log stored on pagehide), 14 (one hour at 256× ran 40,000 steps), 8 (original: run stays stuck; fixed: parked colony of 777 ants is back, run gone, parked copy removed).
  - Sizes measured in a frame: 390 x 800 before: speed row ends at 397 px; after: 363 px in two rows. 800 x 360 before: side buttons start at -65 px; after: 42 px to 319 px. 1280 x 800: unchanged.
  - The Smoothness test itself (about 31 seconds) was not run end to end; its restore uses the same helper tested above.
- **Checker:** `fleet_check.py`: 3 of 3 script blocks parse clean, 0 tag problems, 0 missing ids (same as the original).
- **Run:** `fleet_run.py` at 390 x 800 and 1280 x 800: 0 errors, 63 buttons, 1 canvas (same as the original: 0 errors both).

## Burn-Out

- **Path:** `Burn-Out.html`
- **Status:** clean
- **Read:** 1,323 lines in the file. `diff Burn-Out.html burn-out-pwa/index.html` was run first. 1,322 lines are the same, character for character, as lines of the installable twin, which was already read in full (see `burn-out-pwa.report.md`); as told, those were not read a second time. The one line that differs is line 1, and it was read: it is the same as the twin's line 1 with `</head><body>` added at the end. No line exists only in this file. The twin has 41 extra lines this file does not have (all install parts).
  - Line map, made with python (`difflib`), twin line to this file's line: 2 to 2; 15 and 16 to 3 and 4; 18 to 97 become 5 to 84; 102 to 263 become 85 to 246; 265 to 1338 become 247 to 1320; 1362 to 1364 become 1321 to 1323.
  - Nothing stepped over. No line is longer than 530 characters.
- **Script check:** pass. `fleet_check.py Burn-Out.html`: 1 of 1 script blocks parse clean, 0 tag problems, 57 ids asked for and 0 missing, no id used twice.
- **Controls checked:** 47 on-screen controls (34 buttons in the page, 1 name box, 12 key boxes built by the Controls screen), plus the keys (6 re-mappable actions with 2 keys each, Space to hop, Enter / Space to start, retry and resume, Esc to resume or close a screen or cancel a key change, Delete / Backspace to clear a key box, Enter / Esc to leave the name box), plus touch (swipe in 4 directions on the road, press and hold on the 4 phone buttons). This is the twin's count less its INSTALL AS APP button, which this file does not have. All carried over from the twin's check of the same lines: every one has real code behind it. 4 of the 34 buttons are the desktop D-pad, which is wired but never shown, on purpose (CSS comment at line 68).

### Problems

None found.

- The twin's one problem (its service worker deletes the other apps' offline copies) is in `burn-out-pwa/sw.js`. This file has no service worker, so it does not apply here.
- Any fix made to game code in one copy has to be made in the other, because the game lines are the same.

### Leftovers (no effect for the person using the app)

Carried over from the twin, with this file's line numbers:

- Lines 1291 to 1305: `placeFwd`, with `fwd`, `lrPad`, `fx`, `fy`, is never called. It is from an older layout where the forward button followed the car.
- Lines 204 to 210, with CSS lines 63 to 69, 87 and 164, and the key light-up code on lines 804 and 805: the desktop D-pad is kept in the page but line 69 hides it for good. The comment on line 68 says this is on purpose.
- Line 200: the hint text typed in the page ("TAP = FORWARD · SWIPE TO TURN") is old; the script replaces it at start (lines 635 to 647), so the old words are not seen in normal use.
- Lines 1316 to 1319: the test hook `window.__BO`. The comment on line 1315 says it is for the self-test. The `god` switch can only be set through it.
- Line 902: one `console.warn`, printed at most once, only if two cars ever overlap (a self-check). No `console.log`.
- No commented-out code blocks, no duplicate functions, no "TODO" or "coming soon".

### Only in this file

- Line 1 ends with `</head><body>`, so the title (line 2), the two Google Fonts links (lines 3 and 4) and the main style block (line 5 on) sit inside the body, not the head. Browsers still use all of them, so the tab title, fonts and look are the same. The twin closes the head on its line 17, after them. Not a problem; noted because it is the only difference in this file's own text.
- No `theme-color`, description or Apple meta tags, no manifest, no icons. On purpose: those are the install parts.

### Checked and fine

- Loads: one script block and two style blocks, all closed. The only outside file is the Google Fonts stylesheet (lines 3 and 4); the game runs without it. No path points at this laptop and no local file is linked.
- Script errors (from the twin, same lines): every function called exists. Variables declared lower in the file (`lastHud` line 1265, `last` line 1306, `FONT_DISPLAY` line 1063) are only used by code that runs after the whole script has loaded.
- Saving: `burnout-profile` (line 351), `burnout-scores` (lines 357, 868) and `burnout-keys` (lines 615, 620) are each written and read back through `load` / `save` (lines 349, 350), which have try/catch and a fallback. `crosstown-best` is read at line 356 and written at line 860, both inside try/catch. The `JSON.parse` at line 692 only copies the built-in default keys.
- Phone: viewport tag present; touch and pointer events on the road and the phone buttons; no fixed width of 480 px or more; 16 screen-size rules.
- The word "brain" is not in the file (python and Grep search of this file).
- Tour: the app has none.

### Checker flags that turned out fine

- Line 214 `<button id="backBtn">` "id never appears in any script": it is wired by its class `.pad-btn` and `data-dir="down"` at lines 787 to 800.
- `JSON.parse` on lines 349 and 692: line 349 is inside try/catch with a fallback; line 692 parses text the app just made from its own defaults.
- Web links: Google Fonts only.

## Byte Pyramid

- **Path:** `Byte-Pyramid.html`
- **Status:** minor problems
- **Read:** all 955 lines, with the Read tool. Nothing stepped over. (Line 203 is the 256-entry EBCDIC table, 1,229 characters; it was read, and also checked by a small python script: 256 entries, space at 40, A at C1, J at D1, S at E2, 0 at F0, all 70 characters the games can ask for are in it exactly once, and it is the same table as `Apex-Prism.html` line 1169.)
- **Script check:** pass. `fleet_check.py`: 1 of 1 script blocks parse clean, 0 tag problems, no outside files, 43 ids asked for and 0 missing, no id used twice.
- **Controls checked:** 15 buttons (6 mode, 2 key, 2 live reading, New game, Clear bits, Reset view, Sound, Start) and the pyramid canvas (tap a square, drag a ring, drag to turn the view). All 15 buttons have real code behind them. The canvas does the wrong thing in two cases (problems 1 and 2). No links, sliders, text boxes or key shortcuts.

### The two Prism Byte problems, checked here (asked for)

Both are in this file too.

1. **Tap It: after a right SLIDE IT, the next TAP IT square is always square 0 of a random ring** (line 330, with lines 664 and 802 to 803; sure). Traced: while a ring slides, `S.anim` is set, so `draw` adds nothing to the list of squares on screen (`hits`, line 664: `if (!S.anim && F0 === F1) hits.push(...)`). When the slide ends, line 802 clears `S.anim` and line 803 calls `commitRotate` at once, before the pyramid is drawn again. `commitRotate` (line 517) calls `tapItSlide`, then `tapHit` (line 354), then `nextCall` (line 346), then `pickVisible` (line 330). `hits` is still empty there, so the pick falls back to `{ k: random ring, i: 0 }`: the START square of a random ring. If the pyramid has been turned (SPIN IT asks for that), the glowing square is round the back and the clock drains while Lane hunts for it. **Fix:** at line 802 draw once before the move is counted: `S.anim = null; S.busy = false; if (W && H) draw(now); commitRotate(k, n);`.
2. **A second finger down during a ring drag leaves the ring stuck part-way and taps stop working** (lines 753 to 757 and 791 to 806; sure, needs two fingers down at the same time). Traced: `pointerdown` (line 756) makes a new `drag` every time and does not look at which finger it is. With a ring drag going (`S.anim` set), a second finger replaces `drag` with a new "pending" one. When the fingers lift, `end` (line 794) sees "pending" (or "orbit", line 795) and returns, so the settle step on lines 796 to 805 never runs and `S.anim` is never cleared. The ring stays drawn part-way round, and because `hits` is only filled when `S.anim` is empty (line 664), no square answers a tap. Dragging a ring again clears it. New game does not (`newGame` and `arcadeReady` never touch `S.anim`). In Bit Echo and Bit Storm, and in any arcade mode before Start, rings cannot be dragged (line 770), so the only way out there is to switch to a mode where a ring can be dragged, or reload. **Fix:** remember which finger started the drag and ignore the others: in `pointerdown` start with `if (drag) return;` and store `id: e.pointerId` in `drag`; in `pointermove` and in `end` return when `drag && e.pointerId !== drag.id`.

### Other problems

3. **Leaving a running Bit Echo for Challenge or Free play does not stop it** (lines 469 to 471, with lines 378 to 382 and 395; sure). Traced: the mode buttons call `newGame` (line 916). For Challenge and Free play `newGame` does not reset the arcade state, so `G.on` stays true and `G.id` stays the same. Bit Echo's timers only check those two (`if (G.id !== id || !G.on) return`), so they still fire: squares flash gold and tones play on the Challenge or Free pyramid, and the message line is replaced by "Watch: N squares." or "Your turn: tap the N squares back in order." The Challenge round message is lost until the next move. (Going from one arcade mode to another is fine; `arcadeReady` resets it.) **Fix:** in `newGame`, after the arcade check on line 470, add `G.id++; G.on = false; G.over = false; G.call = null;`.
4. **Bit Echo plays its sequence while the tab is hidden** (lines 375 to 383; possible, rare): the sequence runs on timers, which keep firing in a hidden tab, while drawing stops. Switching tabs during "WATCH" means the lights are missed, and on coming back it says "Your turn" for a sequence that was never seen. Could not be run here. This is the same weak spot as problem 3 in the Prism Byte report. **Fix:** on `visibilitychange`, when the tab comes back and Echo is on, add 1 to `G.id` and call `playSeq(G.id)` so the same sequence plays again from the start.

### Bit Echo, Byte Rush and Bit Storm (asked for, checked fully)

- **Bit Echo** (lines 368 to 402): Start clears the board, adds one square from those on screen, and shows it. Each square has its own tone. Input is only taken in the "input" phase; a tap during "WATCH" gives a message and does not count. A full right answer sets the score to the length, waits 850 ms, adds one square (not the same square twice in a row, up to 10 tries) and plays again, faster as it grows (520 ms a square down to 260 ms). A wrong tap flashes red, shows the right one in gold, and ends the run. Restart and switching to another arcade mode cancel the old timers. Rings cannot be dragged in this mode; turning the view still works. Works as written, apart from problems 2, 3 and 4.
- **Byte Rush** (lines 404 to 421): Start gives 20 s and a question: a number 1 to 1727 for the bottom ring or one of 70 characters in ASCII or EBCDIC for the middle ring, never one the ring already reads. Tapping a square or sliding a ring checks the ring; a match adds 1 to the score, 6 s or 5 s to the clock (45 s at most), flashes the ring gold and asks the next one. The clock drains 4% faster for each point and the run ends at 0. The reading cards stay on screen in this mode. Works as written.
- **Bit Storm** (lines 423 to 439 and 450 to 453): Start clears the board; 0.7 s later the first square turns black, then one more each interval, the interval shrinking by 3.5% each time from 1.1 s to 0.28 s. Tapping a black square clears it and adds 1 to the score; tapping a white one does nothing. When either ring is all black the run ends. The clock shows the time survived. Works as written. Problem 2 can lock taps here only if the ring was left stuck in another mode first.
- **Tap It** was also traced in full (lines 342 to 366 and 442 to 446): the only fault is problem 1.
- Bests: each mode's best is written on game over only when beaten (line 323) and read at start (line 292).

### Notes (not problems)

- The Challenge clock and the Bit Storm clock are measured from a start time, so time spent with the tab hidden is counted. Tap It and Byte Rush count frame by frame and do not. A Challenge time can only come out longer this way, never shorter.
- Line 419 has a needless `RINGS[G.q.k] &&` (always true).
- The page's first HTML holds sample values ("7A3", "K", "= 1059 in base 10", "TAP IT", lines 148 to 166); the script replaces them before anything is seen.
- No console output, no commented-out code, no duplicate functions, no unused functions or CSS classes (python pass over every name).
- The word "brain" is not in the file.
- No placeholder text. Every mode and card has real content.
- Home page: `index.html` line 65 links "Byte Pyramid" to `Byte-Pyramid.html`, which exists. Prism Byte holds the same game and the same save keys.

### Checked and fine

- Loads: one script block and one style block, both closed; nothing outside the file is asked for.
- Script errors: every function called exists. `hits` (line 609) and `drag` (line 752) are used in functions written above them; those only run after the whole script has loaded. `scrambleRing` (line 261) cannot come up empty: a target ring is never all white or all black (the number is at least 1, no digit is 15, and every one of the 70 characters has a byte other than 00 and FF in both codes).
- Saving: all five keys are read and written inside try/catch, as numbers with 0 as the fallback (lines 248, 292, 323, 541). No JSON.parse anywhere.
- Phone and desktop: viewport tag present; pointer events cover touch and mouse (`touch-action:none` on the canvas); the layout is one column under 1000 px; no fixed widths.

### Checker flags that turned out fine

- 10 buttons "whose id never appears in any script" (lines 114 to 127): all are wired by their `data-mode`, `data-key` and `data-read` attributes on lines 916 to 918.
- `bytePyr_` + mode "written but never read" and "read but never written": false alarm. Line 323 writes `bytePyr_tapit`, `_echo`, `_rush`, `_storm` and line 292 reads the same four names.
- "Leftovers" on lines 253, 407, 488, 840: the checker matched the letters "todo" inside the function name `toDoz` (to base 12). Not a to-do.
- "Fixed widths of 480px or more" (4): all are `min-width` screen-size rules (lines 34, 48, 52, 59), not fixed widths.
- "key names tested in code: none": right, there are no keyboard controls.

## After the fix (2026-12-23)

- **Status:** clean.
- **Fixed (4), all in `Byte-Pyramid.html`:**
  - Problem 1 (Tap It picks square 0 after a slide): draw before and after the move is counted, the same as `Apex-Prism.html` (lines 807 and 809).
  - Problem 2 (second finger leaves a ring stuck): each drag remembers its finger, the same as `Apex-Prism.html` (lines 755, 758, 761, 796).
  - Problem 3 (Bit Echo keeps running in Challenge or Free play): `newGame` now stops the arcade game (line 471).
  - Problem 4 (Bit Echo plays while the tab is hidden; was "possible"): proven with a made-up `visibilitychange` test on the original, then fixed. The sequence plays again on coming back, only when it was shown while hidden (lines 954 to 960).
- **Left:** nothing. The needless `RINGS[G.q.k] &&` in the notes was left (harmless).
- **Note:** the Byte half of `Apex-Prism.html` still has problem 3 (its `newGame` does not stop a running arcade game). It was not in that app's report and that file was not touched here.
- **Checks:** fleet_check: 1 of 1 script blocks parse clean, 0 tag problems, 0 ids missing. fleet_run at 390 and at 1280x800: 0 errors, same as the untouched original (0 and 0). Temp-copy tests with made-up pointer events: see the change log.
- **Original kept:** `docs/fleet/history/byte-pyramid/original/Byte-Pyramid.html`. Changes logged in `docs/fleet/history/byte-pyramid/CHANGELOG.md`.

## Dead Block AR

- **Path:** `Dead-Block-AR.html`
- **Status:** minor problems
- **Read:** all 1,927 lines, with the Read tool, in six pieces. Nothing stepped over. No line is longer than 3,000 characters (checked first with python). There are no data blobs: every texture, model and sound is made by code, and that code was read.
- **Script check:** pass. `fleet_check.py Dead-Block-AR.html`: 1 of 1 inline script blocks parse clean, 0 tag problems, no id used twice. The app uses its own `$('#id')` helper, which the checker does not follow, so ids were checked with a python pass: every id the script asks for exists in the page.
- **Controls checked:** 41 fixed ones in the page (31 buttons, 5 sliders, 1 tick box, 3 drop-downs, 1 fold-out), 21 built by script (7 weapon buttons, 14 key-binding boxes), 3 touch zones (move stick, aim stick, swipe-look), about 28 keys and mouse inputs (14 bindable actions, 4 arrows, 1 to 7, P, Esc through mouse lock, wheel, mouse look, Esc to cancel a rebind) and 13 controller inputs. All have working code behind them. Two of the four small top-right buttons cannot be reached with the mouse in normal desktop play (problem 1).
- **Goals traced:** every mode can be played to its end. Endless/Hardcore: sector goes up at 12 + 6 × sector kills (line 1352). Timed: the clock reaching zero ends the run as "SURVIVED" and saves the score (line 1504). Waves: a wave ends when its count is spawned and none are alive (line 1503); zombies that wander more than 95 m away are removed, so a lost one cannot hold a wave open (line 1529). Supply: drops are put on a road, within reach in the time given (lines 1285 to 1290). Boss: all five weak spots can be destroyed (the BACK spot is blocked by the body from the front, but shots from the side, melee at close range (line 1371, no line-of-sight test) and car explosions (line 1162) reach it); the wave then clears (lines 1239, 1503). Game over leads to REDEPLOY or MAIN MENU, both work (lines 1892, 1914).

### Problems

1. **Sound and quality buttons cannot be clicked on a desktop** (lines 68, 53, 1795, sure): while playing, the mouse is locked for looking, so it cannot click the four small top-right buttons. Pressing Esc frees the mouse but opens the PAUSED screen at once, and every overlay (`.ov`, z-index 6) sits on top of the buttons (`#tools`, z-index 4). LIGHT has the F key and pause has Esc/P, but SND (sound on/off) and LO/MED/HI (quality) have no key, so a desktop player has no normal way to mute the game or lower the quality. On a phone the buttons work. **Fix:** in the CSS make the buttons sit above the overlays on desktop: `body:not(.touch) #tools{z-index:7}`. They are then clickable on the pause screen. No look or feature changes.
2. **Pressing P while CONTROLS or AIM SETTINGS is open restarts the game behind the screen** (lines 1852, 1792/1793, 1891, 1912, sure): pause, open CONTROLS, press P: `setPause(false)` puts the game back in play while the settings screen still covers it, so zombies attack unseen. Pressing DONE then shows the PAUSED card again although the game is running, and its RESUME button does nothing (state is already "play"). Pressing P again, or Esc when the mouse is locked, recovers. **Fix:** in the key handler at line 1852 only toggle pause when both screens are closed: `if(e.code==='KeyP'&&!bound&&$('#controls').hidden&&$('#settings').hidden)setPause(state==='play');`.
3. **Boss Challenge also levels up by kill count** (line 1352, possible, needs Lane): the kill-count "sector up" is switched off for Horde Waves and Supply Run but not for Boss Challenge. Kills are never reset between waves, so in boss mode a "SECTOR n" banner, +20 vitals, ammo and bonus score fire in the middle of waves (first at the 24th kill, the end of wave 2), and the sector number (zombie strength) jumps ahead of the wave until the next wave resets it. It may be meant as a bonus. **Fix:** Lane's choice: (a) add `&&G.mode!=='boss'` to the test on line 1352 so boss mode behaves like Horde Waves, or (b) leave it.
4. **Objectives box shows "REACH SECTOR n" in every mode** (line 1715, possible): the third line of the OBJECTIVES box always reads "◇ REACH SECTOR <sector+1>" (unless a teleporter is near), also in Horde Waves, Boss, Supply Run and Timed, where the goal is a wave, a boss, a drop or the clock. The first line of the box is right for each mode. **Fix:** on line 1715 pick the words by mode, for example "REACH WAVE n+1" for waves and boss, "REACH DROP n+1" for supply, "SURVIVE THE CLOCK" for timed, and keep the sector words for endless and hardcore.
5. **A teleporter can lose a Supply Run** (lines 1396 to 1401 and 1290, possible, needs Lane): teleporter pads sit in the middle of every third crossroads, the same road lines the drops are on. Stepping on one warps the player 120 m or up to several hundred metres away; the drop stays where it was and its timer keeps running, so the drop is usually missed and the run ends. The game never warns about this. **Fix:** Lane's choice: (a) after a teleport in supply mode call `placeDrop()` so a new drop is marked near the new spot, (b) switch the pads off in supply mode, or (c) leave it as a hazard.
6. **A damaged quality setting stops the game from starting** (line 283, possible): `deadblock.q` is read with `clamp(+s,0,2)`. A value that is not 0, 1 or 2 (for example text, or 1.5) gives no quality row, and `applyQuality` (line 818) then fails, so the page stays on "BUILDING STREETS…". The game itself only ever writes 0, 1 or 2, so this needs outside damage to the saved value. **Fix:** `if(s!==null&&[0,1,2].includes(+s))Q=+s;`.
7. **Timers keep running while paused** (line 1164, possible): a second car set off by an explosion blows up 250 ms later through `setTimeout`, even if the game was paused in between. If that blast kills the player, the game-over screen opens under the PAUSED card and RESUME does nothing (QUIT TO MAIN MENU still works). Needs a pause inside a quarter second; could not be proven by reading alone. **Fix:** in the timer on line 1164 skip when the run changed or is not in play: `setTimeout(()=>{if(state==='play')damageCar(o,90,null)},250)` (or keep a small list and count it down in `updateEnv`).
8. **No doctype and no charset line** (line 1, possible): the file starts straight at the viewport tag, with no `<!DOCTYPE html>`, `<html>`, `<head>`, `<body>` or `<meta charset>`. GitHub sends the page as UTF-8, so it shows right there. Opened from a folder on a computer, a browser may guess the wrong letter set and show the 103 special signs (· … × ∞ ◆ ◇ arrows) as garbage; the page also runs in the browser's old "quirks" layout mode. **Fix:** add `<!DOCTYPE html><meta charset="utf-8">` as the first line. Nothing else changes.
9. **Fire button and move stick overlap on very narrow phones** (lines 76, 92, 136, possible): the fire button's left edge is 230 px from the right side and the move stick ends 132 px from the left, so on screens narrower than about 362 px they overlap (by about 42 px at 320 px wide). A thumb on the overlap fires instead of moving. Fine at 375 px and wider. **Fix:** on small screens pull the button in, for example inside the `@media (max-width:480px)` rule: `#fireBtn{right:calc(max(14px,env(safe-area-inset-right,0px)) + 126px);width:72px;height:72px}`.
10. **"ESC" is listed as Pause but only works through mouse lock** (lines 186, 1795, possible): there is no Escape key handler; Esc pauses only because it ends mouse lock. If the browser refused the lock (for example right after RESUME), Esc does nothing. P always pauses but is not listed. **Fix:** in the key handler add `if(e.code==='Escape'&&state==='play')setPause(true);`, and change the help text to "F · ESC / P".

### Leftovers (no effect for the person playing)

- Line 1108/1110: `best` is read from `deadblock.best` at start and never used (the best score is read again by `saveBest`, line 1777). `input`, also line 1108, is never used.
- Lines 1107, 1738, 1803: `fireLock` is only ever set to false, so the "FIRE LOCK" tag can never show. `aim.fire` (1812, 1839) and `aim.lastTap` (1107, 1803) are set and never read; the CSS for `#aim.fire` (lines 83 to 85) is never used.
- Lines 1828 and 1832: the `'run'` branches of the phone pad can never run; "run" is not one of the pad choices. The page's own button labels JUMP / RUN / SLIDE (lines 148 to 150) are replaced at start by JUMP / SLIDE / DIVE (or the saved choices).
- Line 145 and lines 38, 50, 75: the `#stickHint` element is always hidden (`display:none!important`).
- Lines 39 to 41, 86, 91, 92: the fire button's CSS is written three times over, each rule replacing parts of the one before.
- Line 1362: `u` and `vm` in `muzzleWorld` are unused. Line 1303 `_sv2`, line 1426 `fwdV`, line 144 id `aimLab`: unused. Lines 693 to 695 `a0` (kept quiet with `void a0`), line 1552 `hp` (`void hp`), line 990 `G.caches` (counted, never shown): unused.
- No `console.log`, no commented-out code blocks, no duplicate functions, no "TODO", no "coming soon", no lorem ipsum, no empty tabs.

### Checked and fine

- Loads: one style block and two script tags, all closed. Outside files: three.js r128 from cdnjs and Google Fonts, both real web addresses. No path points to this laptop. If three.js does not load the start button says "3D ENGINE FAILED TO LOAD"; if WebGL is missing it says "WEBGL NOT AVAILABLE" (lines 270, 289).
- Script order: functions near the top use things declared lower down (`G`, `WIRE_MAT`, `vmHemi`, `zoomOn`, `selMode`, `_sv`), but nothing runs until the boot lines at the very end (1922 to 1925), after everything is declared.
- Every function called exists. three.js features used (`lerpColors`, `PMREMGenerator`, `InstancedMesh.setColorAt`, the two shader includes) are all in r128.
- Saving: every key written is read back with the same name. The three `JSON.parse` calls (lines 1099, 1106, 1894) sit in try/catch with defaults; saved pad actions and the saved mode are checked before use.
- Phone and desktop: viewport tag present; pointer events for touch, mouse events for desktop, a controller poll; `touch-action:none` on the play area and the touch buttons; overlays scroll on small screens; safe-area padding.
- Pause on tab switch or window blur (lines 1902, 1903); sound stops on pause and game over.
- The home page links it as `Dead-Block-AR.html` (repo `index.html` line 66), same letters.
- The word "brain" is not in the file.
- No `window.claude`, no `window.storage`: it runs the same on GitHub as anywhere.

### Checker flags that turned out fine

- "doctype: NO; </html>: NO; </body>: NO": true, kept as problem 8 (browsers still build the page).
- 7 buttons with no id (JUMP, RUN, SLIDE, two CONTROLS, two AIM SETTINGS): handled by class. `.pb` through the play-area pointer handler (line 1806), `.ctlOpen` (line 1890), `.setOpen` (line 1911).
- `pad0`, `pad1`, `pad2` "never appear in script": they are reached as `'#pad'+i` (lines 1885, 1887).
- "ids asked for: 0": the checker does not follow `$('#id')`; checked by hand, all exist.
- `deadblock.best` "read but never written": it is written through `bestKey()` (line 1777) in endless mode.
- "fixed width 560px in .binds": it is a `@media (min-width:560px)` rule, not a fixed width.
- "touch events: 0": the game uses pointer events, which cover touch.

## After the fix (2026-12-23)

- **Status:** minor problems (what is left needs Lane or could not be proven).
- **Fixed (5), all in `Dead-Block-AR.html`:**
  - Problem 1: on a desktop the four top-right buttons now sit above the pause and menu screens, so SND and LO/MED/HI can be clicked (line 69).
  - Problem 2: P (and the II button) no longer resume the game while CONTROLS or AIM SETTINGS is open (line 1793, inside `setPause`).
  - Problem 6: a damaged saved quality value no longer stops the start (line 284). Proven by test: the original stayed on "BUILDING STREETS…" with a script error, the fixed file starts.
  - Problem 7: a chained car blast waits while the game is paused (lines 1164 and 1165). Proven by reading (`hurt` and `gameOver` do not test for pause) and by test.
  - Problem 10: Esc pauses while playing even when the mouse is not locked (line 1853). The help text was not reworded.
- **Leftovers removed:** unused `best`, `input`, `_sv2`, `fwdV`, and `u` / `vm` in `muzzleWorld`. The other leftovers were left (they touch several lines or the CSS; harmless).
- **Left:**
  - Problem 3 (boss mode levels up by kills): needs Lane.
  - Problem 5 (teleporter can lose a Supply Run): needs Lane.
  - Problem 4 ("REACH SECTOR n" in every mode): a wording choice, not listed as sure; left for Lane.
  - Problem 8 (no doctype, no charset): not proven. Edge read the file as UTF-8 when opened from a folder; a doctype would switch the layout mode. Left.
  - Problem 9 (fire button over move stick under about 362 px wide): real by the numbers, but the suggested fix still overlaps at 320 px and crowds the aim stick. Needs a layout choice; left.
- **Checks:** fleet_check: 1 of 1 script blocks parse clean, 0 tag problems, no id used twice (same as the original). fleet_run at 390 and at 1280 x 800: 0 errors, same as the untouched original. Temp-copy tests (deleted): all six modes start; pause, resume, quit, game over, REDEPLOY and MAIN MENU work.
- **Original kept:** `docs/fleet/history/dead-block-ar/original/Dead-Block-AR.html`. Changes logged in `docs/fleet/history/dead-block-ar/CHANGELOG.md`.

## Draft Line Racer

- **Path:** `Draft-Line-Racer.html`
- **Status:** minor problems
- **Read:** all 2,192 lines, with the Read tool, in six pieces. Nothing stepped over. No line is longer than 3,000 characters (checked first with python). No data blobs: tracks, sprites, cars and sounds are all made by code, and that code was read.
- **Script check:** pass. `fleet_check.py Draft-Line-Racer.html`: 1 of 1 script blocks parse clean, 0 tag problems, no id used twice. The app uses its own `$('#id')` helper; a python pass confirmed every id the script asks for exists.
- **Controls checked:** 16 fixed buttons (2 rides, 4 difficulties, 2 gearboxes, RACE, pause, mute, RESUME, RESTART, GARAGE, RACE AGAIN, GARAGE), 6 track cards built by script, 6 touch controls (▲, ▼, BRK, DRIFT, GAS, the steer area), about 20 keys (Up/W, Down/S/Space, Left/Right/A/D, E/X, Q/Z, Shift, P/Esc, M, R, Enter) and 9 controller inputs. All have working code behind them and match the Controls list in the garage (Space as brake and Start as pause work but are not listed).
- **Goals traced:** every mode can be finished. Traffic Run / Rush Hour: checkpoints every quarter lap add time (line 1611 to 1614), the run ends on time up (line 1631) or wreck. Time Attack: the lap ends at the fourth split (line 1617). Race: ends when the player completes 2 laps (line 1624); rivals keep running and are ranked by finish time (lines 1588, 1596 to 1601). Survival: ends on a wreck (line 1233). Each ending opens the results card (line 1649), and RACE AGAIN / GARAGE / R / Enter all lead to a new race. Saving the result has a real fault in Race and Time Attack (problem 1).

### Problems

1. **A wreck spoils the saved best on the Race and Time Attack tracks** (lines 2153 to 2159, sure): all results for one track + ride + difficulty share one saved record. A wreck is saved as a score record, and the test `P.score > (prev.score || 0)` is true against any saved lap time or race place (they have no score), so:
   - Time Attack (Hairpin Pass, Rainforest Rally): one wreck replaces the best lap time and its splits with "1,234 pts · 0.52 km" and the card says "New personal best!". The next finished lap, even a slow one, becomes the new best.
   - Race (Canyon Grand Prix): after any wreck the saved record has no place in it, and the race test on line 2154 (`pos < prev.pos`) can then never be true, so finishing the race, even in first place, is never saved again for that ride and difficulty. The garage keeps showing the wreck score.
   **Fix:** in the last branch (line 2157/2158) only save a score for the two score modes: `better = (m === 'run' || m === 'surv') && (!prev || P.score > (prev.score || 0));` and on line 2154 treat a record without a place as empty: `better = !prev || prev.pos === undefined || pos < prev.pos || (pos === prev.pos && P.finT < prev.time);`. Line 2151 already copes with a record that has no time. Old spoiled records then heal on the next finish.
2. **A damaged save stops the page** (line 975, possible): `pickBest()` guards against broken text, but if the saved value is the word `null` it returns nothing, and `pickBest()[...]` in `refreshMenu` (line 2105) then fails during start-up, so the garage never appears. The game never writes that itself. **Fix:** `const b = JSON.parse(localStorage.getItem('dlr-best') || '{}'); return b && typeof b === 'object' ? b : {};`.
3. **A quick tap on pause or mute can be swallowed on a phone** (line 1165, possible): to block double-tap zoom, any finger lifted within 350 ms of another lifted finger has its tap cancelled. While racing, fingers lift all the time (GAS re-tap to shift, BRK), so a tap on II or ♪ right after can do nothing and needs a second tap. The same can happen to the first tap on a garage button right after a scroll. The pedals themselves are not affected (they use pointer events). **Fix:** do not cancel taps on buttons: `if (now - lastTouchEnd < 350 && !e.target.closest('button')) e.preventDefault();`. Zoom stays blocked by `touch-action:none` and the viewport tag.
4. **The countdown keeps running when the window loses focus** (lines 1091, 1092, possible): the auto-pause on blur or a hidden tab only works once the race has started (`state === 'race'`). Switching away during 3-2-1 lets the race start unseen. **Fix:** use `(state === 'race' || state === 'count')` in both lines; `togglePause` already remembers which state to go back to (line 2134).

### Leftovers (no effect for the person playing)

- Lines 86, 102, 122: CSS for `.tb.steer` buttons that do not exist; line 1098 reads `touch.left` / `touch.right`, which nothing ever sets (steering on a phone is the slide area).
- Line 340: `fmtS` is never used. Line 1011: `overT` and `revFree` are set and never read; line 1435 `over: 0` likewise. Line 1703: `const pct = 0` is unused. Line 1482: both sides of the `? :` are the same.
- Line 9: `<meta name="claude:viewport-fit-sides">` only means something inside claude.ai; harmless elsewhere.
- Line 2190 and 1278: `window.DLR` and `window.__bot` are a test hook (lets a test drive the car and step time). Kept on purpose for testing; it does nothing unless something calls it.
- No `console.log`, no commented-out code blocks, no duplicate functions, no "TODO", no "coming soon", no lorem ipsum, no empty tabs.

### Checked and fine

- Loads: doctype, `lang`, charset and viewport tag are present; one style block and one script block, both closed; the script is after every element it uses. Outside files: Google Fonts only. No path points to this laptop.
- Script order: `resize()` uses `nightMask` and `skyGrad`, the key handler uses `menuEl`, `resEl` and `sfx`, `newRace` uses `carCache`, all declared lower down; none of them run before the whole script has been read (first calls are on lines 2183 to 2186).
- Every function called exists. Gate sprites get their width per track in `buildSprites` (line 686) before anything draws them.
- Enter in the garage: `startGame` first takes focus off the clicked button (line 2123), so Enter does not also "click" a track card.
- Saving: `dlr-best` is written (line 976) and read (line 975) with the same name, inside try/catch.
- Phone and desktop: pointer events for pedals and steering with pointer capture; keyboard and controller for desktop; touch controls show and hide by what is used; pinch and double-tap zoom blocked; the garage and the cards scroll; safe-area padding; layouts for short and narrow screens.
- Sound starts only after a tap or click and is silent while paused or in the garage.
- "6 tracks" in the garage matches the six tracks in the code.
- The home page links it as `Draft-Line-Racer.html` (repo `index.html` line 68), same letters.
- The word "brain" is not in the file. No `window.claude`, no `window.storage`: it runs the same on GitHub as anywhere.

### Checker flags that turned out fine

- "</html>: NO; </body>: NO": the closing tags are left out, which HTML allows; the doctype and `<html lang>` are there.
- "ids asked for: 3": the checker does not follow `$('#id')`; checked by hand, all exist. `boxSeg` and `diffSeg` are reached as `#diffSeg button` / `#boxSeg button` (lines 2102, 2103, 2110, 2111).
- "key names tested in code: none found": keys are compared through `e.key.toLowerCase()` (lines 1076 to 1088), which the checker does not see.
- "mouse events: 0": there is no mouse driving by design; desktop uses the keyboard, and buttons use click.

## After the fix (2026-12-23)

- **Status:** clean.
- **Fixed (4), all in `Draft-Line-Racer.html`:**
  - Problem 1: a wreck no longer replaces a saved lap time or race place (line 2157), and a Race record already spoiled by a wreck is replaced by the next finish (line 2154).
  - Problem 2: a saved value of `null` no longer stops the page (line 975). Proven by test: the original stopped with a script error, the fixed file shows the garage.
  - Problem 3: taps on buttons are no longer cancelled within 350 ms of another finger lifting (line 1165). Proven by reading and by test; the pedals and steer area keep their protection.
  - Problem 4: the game also pauses when focus is lost during the countdown (lines 1091 and 1092). Proven by test.
- **Save test (temp copies, original against fixed, 34 cases):**
  - Time Attack, both tracks: wreck against a saved lap: original replaced it with "1,234 pts", fixed keeps the lap. Slower lap: kept. Faster lap: replaced. Wreck with nothing saved: nothing is saved. Lap over an old spoiled record: replaced by the lap.
  - Race: wreck against a saved 2nd place: original replaced it, fixed keeps it. Worse place, or same place and slower: kept. Same place and faster, or better place: replaced. Finish over an old spoiled record: original never saved it, fixed saves it.
  - Traffic Run, Rush Hour, Survival: lower score kept, higher score replaces, first result is saved; the same in the original and the fixed file.
  - Old saved records of all three kinds still show in the garage ("Your best here: ...").
- **Left:** nothing that needs Lane. The leftovers were not removed (harmless; the test hook is kept on purpose).
- **Checks:** fleet_check: 1 of 1 script blocks parse clean, 0 tag problems, no id used twice (same as the original). fleet_run at 390 and at 1280 x 800: 0 errors, same as the untouched original. Played by the game's own bot in a temp copy: both Time Attack laps and the 2-lap race finish; time up and wreck endings work; pause, restart, RACE AGAIN and GARAGE lead to a new race.
- **Original kept:** `docs/fleet/history/draft-line-racer/original/Draft-Line-Racer.html`. Changes logged in `docs/fleet/history/draft-line-racer/CHANGELOG.md`.

## Fighter Jet Cockpit

- **Path:** `fighter-jet-cockpit.html`
- **Status:** minor problems
- **Read:** all 1,056 lines, with the Read tool, in three pieces. Nothing stepped over. No line is longer than 3,000 characters (checked first with python). No data blobs: the two long text blocks (lines 859 to 868 and 890 to 910) are shader code for the sky and sea, and were read.
- **Script check:** pass. `fleet_check.py fighter-jet-cockpit.html`: 1 of 1 inline script blocks parse clean, 0 tag problems, 0 ids asked for but missing, no id used twice. Nothing was run in a browser (not allowed on this laptop), so whether the HD sky and sea shaders compile on a real device is unclear from the code.
- **Controls checked:** 15 fixed buttons (pause, ROLL, MSL, GUN, TAP TO ENTER COCKPIT, SETTINGS, 5 on/off switches, RESUME/BACK, QUIT TO MENU, FLY AGAIN, MENU), 8 difficulty buttons built by script (4 on the start card, 4 in settings), 1 slider, the throttle slider, the thumb stick area, and 17 keys (4 arrows, A, D, W, S, Space, M, X, Enter, R, Q, E, P, Esc). All have working code behind them. No game controller code.
- **Goals traced:**
  - A wave can be finished: every enemy can be destroyed (jet 100 health: 8 gun hits or 1 missile; ship 260 health: 29 gun hits, or 2 missiles, or 1 missile and 13 hits), dead ones are removed on line 441, and the empty list starts the next wave 3 seconds later (lines 442 to 445). Jets and ships that drift too far are brought back near the player (lines 480, 534), so none can be lost out of reach.
  - There is no win; the run ends only when the jet is lost. Each ending (shot down, water, island, ramming at 0 hull) goes through `gameOver` (line 551), which saves the best score and shows the end card 0.9 seconds later. FLY AGAIN and MENU both work from there.
  - One way a wave cannot be finished is in problem 2.

### Problems

1. **Engine sound keeps playing when paused, after the run ends, and on the menu** (lines 805, 806, 451, 1051, sure): the engine hum is only turned down inside `audioTick`, and `audioTick` is only called at the end of `update`, which only runs while flying. Pausing, dying (line 382, 421 and 430 leave `update` early) or quitting leaves the hum at its last level until a new flight starts or Sound is switched off. **Fix:** call it from the loop when not flying. Line 1051: `if(state==='play')update(dt);else{if(state==='start')demo(dt);audioTick();}`.
2. **With no ammo left and a ship still afloat, the wave cannot be finished** (lines 389, 347, 445, possible, needs Lane): gun rounds (1,200) and missiles only come back after a wave is cleared. If both run out, nothing can sink a ship, so the wave never ends; the only way on is to crash or get shot down (the end card still works, so the player is not locked in). Late waves have up to 10 jets and 4 ships. **Fix, pick one:** (a) let the repair ring also top up the gun while healing; (b) give back a few rounds a second when the gun is empty; (c) leave it as part of the challenge and show "OUT OF AMMO" so the player knows.
3. **Enter can pause the game instead of only firing a missile** (lines 302, 300, 832, possible): after the pause button is clicked with a mouse and the game is resumed with P or Esc, the pause button still has keyboard focus. Enter then fires a missile and also "presses" the pause button. Space may do the same in some browsers. **Fix:** in the pause click, drop focus first: `$('pause').onclick=()=>{$('pause').blur();if(state==='play')openSettings();};` and add `'Enter'` to the list on line 300.
4. **QUIT TO MENU throws the score away** (line 834 against line 552, possible): the best score is only saved when the jet is lost. Quitting a good run from the pause card saves nothing. **Fix:** move the three best-score lines of `gameOver` into a small function and call it from the quit button too.
5. **The difficulty picked at the moment of death decides which best score is written** (lines 552, 838, possible, needs Lane): difficulty can be changed mid-fight by design. A run flown on ROOKIE and switched to TOP GUN just before the end is saved as a TOP GUN best. **Fix, pick one:** (a) remember the easiest difficulty used in the run and save under that; (b) lock difficulty once a run starts; (c) leave it.
6. **Held keys stay "pressed" after switching away** (lines 299, 305, 308, 826, possible): if a key is down when the tab is hidden or the window loses focus, its key-up never arrives. Back in the game the jet keeps rolling, pitching or changing throttle until that key is tapped again. **Fix:** clear them when pausing and on blur: in `openSettings` add `for(const k in keys)keys[k]=false;` and add `window.addEventListener('blur',()=>{for(const k in keys)keys[k]=false;if(P)P.firing=false;});`.
7. **Resuming in the middle of a barrel roll can, rarely, break the view** (lines 369, 829, 1050, possible): `closeSettings` resets the frame clock by hand, so the first frame after RESUME can have a time step of zero (or slightly below). During a roll line 369 divides by that step; zero gives a not-a-number that spreads to the whole jet position and the screen never recovers. Needs a pause during the 0.85 second roll and an unlucky timer value, so it is rare. **Fix:** line 1051: `if(state==='play'){if(dt>0)update(dt);}` (the hand reset on line 829 is not needed; the loop already keeps the clock fresh while paused).
8. **HD graphics switch reads ON when HD is not available** (lines 132, 846, 870, 1044, possible): with no connection (three.js missing) or no WebGL the game quietly uses the simple drawing, but the switch still says ON and does nothing. **Fix:** after line 1048, if `GL` is null, set the switch text to "N/A" and disable it.
9. **Arrow keys cannot move the sensitivity slider** (line 300, possible): the arrow keys are blocked for the whole page at all times, so the slider only works by mouse or touch. **Fix:** only block them while flying: `if(state==='play'&&[...].includes(e.code))e.preventDefault();`.
10. **Top bar may push the pause button partly off a 320 px wide phone** (lines 14 to 20, possible): at wave 10 and up the three readouts and the button need about 320 px and 304 px is free; none of them can shrink. Worked out from the sizes in the CSS, not measured. **Fix:** let the hull bar give way: add `min-width:0` and `flex-shrink:1` to `.hpw`, or hide the word "left" under 340 px.

### Leftovers (no effect for the person playing)

- Line 924: 48 cloud groups are built for HD, but only 36 clouds exist (line 217), so 12 groups are never shown.
- Line 463: `updJet` takes a third value `f` it never uses. Line 1043: `renderer` is handed back and never used.
- Line 829: `last=performance.now()` is not needed (see problem 7).
- Line 1044: one `console.warn` when HD cannot start; it is a real warning, not debug noise.
- No `console.log`, no commented-out code blocks, no duplicate functions, no "TODO", no "coming soon", no lorem ipsum, no empty tabs or pages.

### Checked and fine

- Loads: doctype, `lang`, charset, viewport tag, title, head and body are all there and closed. One outside file (three.js r128 on cdnjs). No path points to this laptop.
- Without three.js or WebGL: `initGL` returns nothing (line 870, or the catch on line 1044) and every use goes through `useGL()` (line 846), so the simple drawing takes over; islands are then neither drawn nor solid.
- Script order: `resetGame()` (line 1047) runs after everything it needs is declared; `lockG`, `last`, `useGL` and `GL` are only touched inside functions that run later.
- Every function called exists; every id asked for exists (checker and by eye).
- Pause: button, P, Esc and hiding the tab all open the settings card as a pause; RESUME, P and Esc continue. QUIT TO MENU returns to the start screen and resets the flight. While the 0.9 second end delay runs, pause and keys do nothing, which is right.
- Settings opened from the start screen show BACK and no QUIT; opened mid-flight show RESUME and QUIT.
- Space is let through on key-repeat (line 299) so a held gun key keeps firing after a pause.
- Saving: `fjc2_settings` and `fjc2_best_<n>` are written and read with the same names, inside try/catch. A broken settings value falls back to the defaults.
- Phone and desktop: all controls use pointer events with pointer capture, so finger and mouse both work and several fingers work at once; keyboard for desktop; cards scroll (`touch-action:pan-y`, `overflow:auto`); safe-area padding; zoom and long-press menu blocked. No `@media` rules: sizes are worked out from the screen in code.
- Enemy jets that fly into the water or an island are counted as kills for the player (line 519). That reads as intended, so it is only noted here.
- The home page links it as `fighter-jet-cockpit.html` (repo `index.html` line 69), same letters.
- The word "brain" is not in the file. No `window.claude`, no `window.storage`: it runs the same on GitHub as anywhere.

### Checker flags that turned out fine

- "mouse events: 0, touch events: 0": by design, everything is pointer events.
- "@media rules: 0": by design, see above.
- "console.warn: 1": line 1044, a real warning.
- "l:bk" under Saving: `bk` is the name built on line 552 (`'fjc2_best_'` + difficulty number); read and written on the same line.

## After the fix (2026-12-23)

- **Status now:** minor problems (only the two "needs Lane" choices are left).
- **Fixed (8):** problem 1 engine hum when not flying (line 1055); 3 Enter pressing the pause button (lines 300, 835); 4 QUIT TO MENU losing a best score (lines 553, 555, 837); 6 held keys stuck after switching away (lines 308 to 310); 7 zero time step in a barrel roll (lines 1055, 832); 8 HD switch reading ON when HD cannot start, now N/A (line 1052); 9 arrow keys on the sensitivity slider (line 300); 10 pause button past the edge on a 320 px phone (line 17).
- **Proven by test before fixing:** 3, 4, 6, 7, 8 and 10 were each shown in Edge on a temp copy of the original, and shown gone on a temp copy of the fixed file. For 6 the keys are cleared only on window blur and tab hide (not on every pause), so a key held through a normal pause still works.
- **Left, needs Lane:** problem 2 (no ammo left and a ship afloat), problem 5 (difficulty changed mid-fight and the best score).
- **Left, leftovers:** the 12 unused cloud groups, the unused `f` in `updJet` and the unused `renderer` were left alone (no effect, not worth the risk).
- **Checks:** `fleet_check.py`: 1 of 1 script blocks parse clean, 0 tag problems, 0 ids missing. `fleet_run.py` at 390 and at 1280: 0 errors, 23 buttons, 1 input, 2 canvases, same first words; the same as the original. In a test copy: a wave can be cleared and the next one starts, pause and resume work, QUIT TO MENU, FLY AGAIN and MENU all lead back to a new game.

## Geometry Battle

- **Path:** `Geometry-Battle.html`
- **Status:** minor problems
- **Read:** all 3,379 lines (the checker counts 3,379; `wc -l` says 3,378), top to bottom, nothing stepped over. No line is over 3,000 characters. There are no data blobs, embedded libraries or pictures. The page was not run in a browser; everything below is from reading and tracing the code.
- **Script check:** pass. `fleet_check.py`: 2 of 2 inline script blocks parse clean, 0 tag problems, 113 ids defined, 80 asked for, 0 not found, no duplicate ids, no duplicate function names, no `console.log`. Because the two blocks share one global space and the checker parses them one at a time, a python pass also compared every top-level `const` / `let` / function name across the two blocks: no name is declared twice.
- **Controls checked:** all work.
  - 34 buttons, 7 sliders and 3 fold-outs in the page's HTML: every one has real code behind it.
  - Built in code: 14 "add a form" chips, and per roster row a name button, star, ×, skill slider and 14 move sigils: all have handlers.
  - 14 keys (Space, F, Q, E, Up, Down, 1, 2, 3, 4, O, H, Esc, R): all handled, and all match the Guide's key list.
  - Field input: drag a form, pan, orbit, pinch, wheel zoom, wheel on the result card: all present, written with pointer events so they work for mouse and touch.
  - Pause / Resume, New match, Next match, Watch the capture again and Look at the field were each traced. The game-over path back to a new game works from the result card and from the panel footer.
  - Goals: a match cannot get stuck. It ends on last form standing, on 70% dominance in Last Stand, or on the clock at the latest (lines 1855 to 1864). No gamepad code exists.

### Problems

1. **Two forms: hand placements are thrown away** (line 1139, sure): with exactly two forms on the platform, `newArena` always overwrites both seats with fixed positions, even when you placed them by hand. So after dragging the two forms, any action that rebuilds the arena (Random skills, All skill 5, a spread or height slider, picking moves back, New match / Next match) snaps them back, while "Clear placements" still shows as if they were kept. With three or more forms placements are kept. **Fix:** on line 1139 skip the fixed seat for a form that has a hand placement (for example apply each of the two seat overrides only when `!(placed&&placed[order[i].slot])`).
2. **13th and 14th copy of one form are named "undefined"** (line 3010, sure): `previewLabels` uses `ROMAN[n]`, and `ROMAN` stops at XII. If the platform holds 13 or 14 of the same form, the roster rows, their labels and the "Your champion, …, did not" line read "Torus undefined". The engine's own names (line 1119) fall back to the number and are fine. **Fix:** line 3010, use `(ROMAN[seen[e.id]]||seen[e.id])` the same way line 1119 does.
3. **Keys stop working after touching a slider** (line 3265, sure): the key handler returns for any key while an input has focus. After dragging Speed, Ambient light or any other slider, Space, F, H, R, O, Q, E and 1 to 4 do nothing until you click somewhere else. **Fix:** on line 3265 return for an INPUT only when the key is one the slider itself uses (the arrow keys, Home, End, PageUp, PageDown).
4. **Pause button can read "Resume" while the capture replay runs** (lines 3327 to 3332 and 3357, sure): after a match is over the Pause button still flips its text. Press it (it now says "Resume"), then press "Watch the capture again": the replay runs but the button still says "Resume". **Fix:** in the replay handler also set `$("pauseBtn").textContent="Pause"`.
5. **Reclaimed bodies do not stay in their seats** (lines 1591, 1604 and 1673, with the break test at 1271 to 1272; possible, needs Lane): the Tree's "Path reclaiming", the Golden Spiral's repack and the shared `reclaim()` step used by many specials bond a loose body to an empty seat without moving it. They pick bodies up to 320 to 990 units away, but a bond snaps when the body is more than about 66 to 100 units from its seat, and that test runs on the very next step. So unless the body was already close, the bond breaks at once: the body changes owner (that part works and the mass counts), but the seat stays empty, and the log can say "reclaims 2 sephirahs" while the spheres are not rebuilt. This could not be proven without running a match. **Fix (two ways, Lane picks):** give a newly bonded body a short grace time before the break test applies so the spring can pull it home, or place it on its seat when it is bonded.
6. **Four abilities are described but have no code** (lines 796, 825, 901, 947; code at 1543 to 1610; sure, needs Lane): the ability text for Pentagram ("Golden cut"), Enneagram ("Circulation"), Apollonian Gasket ("Curvature") and Koch Snowflake ("Infinite edge") describes a standing effect. `abilities()` has branches only for Vesica, Seed, Sri Yantra, Tree and Golden Spiral, and the passive effects coded elsewhere are only for Metatron, Torus, Merkaba, Flower and Golden Spiral. These four fall to "passive" with nothing behind the words (Labyrinth's "One path" is at least carried by its high stiffness numbers). Their special moves do work. **Fix:** either reword the four ability lines to what the form really does, or add the effects; Lane's call.
7. **Torus text says "twice", code gives about 10%** (line 741 against line 1390, sure, needs Lane): the ability text says it "swallows stars from twice the normal distance". The code widens its swallow reach by 10% at skill 5 (up to 14.5% at skill 10). **Fix:** change the wording, or change the number; they play differently.
8. **Guide still says "nine"** (line 352, sure): "Each of the nine does that differently" was written when there were nine forms; there are 14 now and each has its own capture. **Fix:** change "nine" to "fourteen".
9. **The winner can be swallowed during its own capture** (lines 1256 and 1360 to 1386, with 1317 to 1327; possible): when a match ends on the clock or on dominance, other cores are still alive and `swallowCores` keeps running through the 5-second capture (and again on each replay). If another core with a heavier core mass is touching the winner, it swallows it; the result card would still say the winner ignites while its roster row says "Taken out by …". Not proven by reading that this happens in play. **Fix:** make `swallowCores` do nothing once `S.ignite` is set.
10. **The file is a page wrapped inside another page** (line 1 and the last line 3379, sure, harmless today): line 1 is a full `<!doctype html><html><head>…</head><body>` and line 2 starts a second `<!DOCTYPE html><html><head>`, with two closing `</body></html>` pairs at the end. Browsers forgive this and the page loads, but it is not well-formed HTML. **Fix:** delete line 1 and the last line. The inner page's own styles already cover everything the wrapper's style did for this page (checked: the three elements that use the `hidden` attribute outside `.pane` have no display rule that would un-hide them).

### Leftovers (no effect on the player)

- Line 2225: `Math.cos(cam.tilt?cam.spin:cam.spin)`, both sides the same.
- Never read: `S.events`, `S.order`, `c.tipped`, `curTab`, and `const f` on line 2915.
- Line 217: the starting text "Standing 9" is replaced as soon as the page runs.
- Pressing F before the match (with a champion picked) zooms the camera in, because follow has no effect until gravity is released; pressing F again frames everything.

### Checker flags that turned out fine

- `tabForms`, `tabView`, `tabGuide` "never appear in a script": their ids are built at run time on lines 3288 and 3292 (`"tab"+name`). All four tabs work.
- "Fixed width of 480px or more: `min-width:760px`": that is a media query, not a width. The panel is `min(310px, 88vw)` on a phone and the result card has `max-width: calc(100vw - 40px)`.
- "Key names tested in code: none": the handler compares a lower-cased `e.key` with `===` (lines 3266 to 3277), which the checker does not follow. All 14 keys were traced by hand.
- JSON.parse on line 1950: inside try/catch with a default record, and `saveRec` writes the same key in a try/catch. Read and write match.
- 2 `<style>` tags: one is the wrapper on line 1 (problem 10); both close.
- No visible text says "brain". No "coming soon", TODO, lorem ipsum or empty tab.

## After the fix (2026-12-23)

- **Status now:** minor problems (only the three "needs Lane" choices are left).
- **Fixed (7):** problem 1 two-form hand placements kept (lines 1140 to 1144); 2 "undefined" names for the 13th and 14th copy (line 3016); 3 keys after touching a slider (line 3271); 4 Pause button reading "Resume" during the replay (line 3337); 8 Guide says "fourteen" (line 353); 9 the winner can no longer be swallowed during its own capture (line 1374); 10 the outer wrapper page is removed (old line 1 and old last line), with its two rules the inner page lacked moved into the inner style block (lines 8 and 9). All line numbers are one lower than before from line 2 on, then shift by the added lines.
- **Problem 9 was proven before fixing:** 33 auto-played matches on a test copy of the original. Clock wins with other cores still alive are common at low skill; in several the winner did not have the strongest core. In one (seed 22, spread 2600, skill 1, 60 s) the winner was swallowed during the sixth "Watch the capture again". The fix skips only a swallow that would take the winner; other swallows during the capture are unchanged.
- **Problem 10 check:** computed styles, hidden items, canvas size, button, input and canvas counts and first words are the same before and after at both widths. After the fix the page has one doctype, one head, and no head tags inside the body.
- **Left, needs Lane:** problem 5 (reclaimed bodies), problem 6 (four ability texts with no code), problem 7 (Torus "twice" text).
- **Left, leftovers:** none removed (no effect on the player).
- **Checks:** `fleet_check.py`: 2 of 2 script blocks parse clean, 0 tag problems, 113 ids defined, 80 asked for, 0 missing, 1 style block. `fleet_run.py` at 390 and at 1280: 0 errors, 201 buttons, 16 inputs, 2 canvases; the same as the original. In a test copy: a match runs to its end, the result card shows, Pause and Resume work, "Watch the capture again" replays and ends, Next match and New match both lead back to setup and a new match can be released.

## 18-Wheeler Drop: Highway Hustle

- **Path:** `meta-ai/18-wheeler-drop-highway.html`
- **Status:** minor problems before (4 real faults); clean after the fixes, with 3 small notes left
- **Read:** all of the app's own code: the game (the last 14,000 characters of line 1399, from `function Fi(`), lines 1400 to 1401 (font and safe-area style) and line 1402 (all screens, 9,063 characters). Also line 1404 (makes outside links open in a new tab; the page has no links) and line 1405 (an empty media list). Stepped over: lines 7 to 1390 (packed Tailwind styles, one rule per line) and lines 1392 to 1399 up to the app code (packed React and React DOM).
- **Script check:** 2 of 2 script blocks parse clean, 0 tag problems. Opens with 0 errors at 390×800 and 1280×800.
- **Controls checked:** 4 buttons (DROP THE HAMMER, NITRO, RETRY RUN, MENU), 7 keys (Left, Right, A, D, W, Space, Up) and touch drag. All work after the fixes. Proven in a temp copy in Edge: start button, Left and D keys, W nitro, touch drag, NITRO button by touch, two fingers at once, a real crash, the crash card numbers, RETRY RUN. MENU and the mouse path of NITRO were checked by reading only.

### Problems

1. **Keyboard nitro stuck on** (line 1399; sure; FIXED 2026-12-23): one tap of W, Space or Up burned the whole tank. **Fix made:** the button's "held" mark is kept apart from "nitro is on".
2. **Phone steering died after a nitro tap, and a second finger could not steer** (line 1399, touch handlers; sure; FIXED): the game always read the first finger and ended the drag when any finger lifted. **Fix made:** the steering finger is remembered by its id; button touches never steer.
3. **"TOP SPEED" on the crash card was not the top speed** (line 1402; sure; FIXED): it was distance × 18 + 85. **Fix made:** the run's real highest speed is kept and shown.
4. **Crash card always said "at 0 MPH"** (line 1402; sure; FIXED): it read the speed after the truck had stopped. **Fix made:** the speed at the hit is kept and shown.
5. **A drag that begins on the start screen may not steer** (line 1399; possible, not fixed): the first touch starts the run and the start card is taken off the screen under the finger. Browsers keep sending that finger's moves to the removed card, so the game may not get them until the finger is lifted and put down again. Could not be proven without a real touch screen.
6. **"Near misses charge style"** (start screen text; sure, needs Lane): near misses are counted and flash on screen, but they charge nothing (not nitro, not a score). **Choices:** leave the words as flavour, or say what a near miss should give.
7. **Tab title is "React Artifact"** (line 6; sure, needs Lane): the tab does not show the game's name.

Also seen, no effect: a leftover `W.nitro<100&&… ?null:null` in the speed box draws nothing; two invisible boxes at the bottom corners on phones do nothing. On a very short screen (a phone on its side) the start card is taller than the screen and is cut at top and bottom; a touch anywhere still starts the run.

### Checker flags that turned out fine

- "script opens 4, closes 3": one "<script" is inside React's packed code.
- `console.error` x4 and the event name "test": inside React.
- The one fixed width (640px) is a Tailwind media rule.

## 72×72 Multiples Matrix

- **Path:** `meta-ai/72x72-multiples-grid-visualizer.html`
- **Status:** broken before (the grid, the main part, was drawn with its cells on top of each other); minor problems after (3 faults fixed; notes wait for Lane)
- **Read:** all of the app's own code (about 18,300 characters at the end of line 19 and lines 20 to 29, read as 187 split lines), plus lines 1 to 11 and 30 to 34. Stepped over: line 7 (packed Tailwind styles), lines 12 to 19 up to the app's start (packed React and React DOM), line 31 (the export's small script that makes outside links open in a new tab).
- **Script check:** 2 of 2 script blocks parse clean, 0 tag problems. Opens with 0 errors at 390×800 and 1280×800.
- **Controls checked:** number box, Enter, ADD / LIGHT UP, 8 colour dots, ✕ per layer, factor chips, CLEAR ALL, RANDOM, 2 switches, cell hover and click, Escape. All have working code. Proven in a temp copy in Edge at both sizes: add 7 numbers, out of range and empty messages, cell click adds a layer and inspects it, factor chip adds, ✕ removes, CLEAR ALL, RANDOM, Show numbers off, grid scrolls both ways with the top and side numbers staying put. Colour dots and Escape checked by reading.

### Problems

1. **Grid cells drawn on top of each other** (line 29, `gridTemplateColumns`; sure; FIXED 2026-12-23): the columns were `minmax(0, 1fr)` inside a shrink-to-fit box, so 72 columns shared the screen width (9 px each on a desktop, 4 px on a phone) while the cells are 28 to 32 px. **Fix made:** `max-content` columns.
2. **Top numbers scrolled away, sideways scroll bar far down the page** (line 29, the `flex-1 overflow-auto` box; sure; FIXED): the box had no height limit so the `sticky top-0` headers had nothing to stick to. **Fix made:** `maxHeight: calc(100vh - 117px)`.
3. **Pointer label left behind after a scroll** (line 29; sure; FIXED): **Fix made:** `onScroll` on the grid box clears it.
4. **Tab title is "React Artifact"** (line 6; sure, needs Lane): the page's own name is "72×72 MULTIPLES MATRIX". **Choices:** leave, or set the tab title to that name.
5. **A picked colour that is already in use is swapped without a word** (line 19, in the add function; needs Lane, may be as meant): "TAP TO PICK" a colour that a layer already has gives the first free colour instead. **Choices:** leave, or let two layers share a colour.
6. **"Hover or click a cell to inspect." never shows** (line 29; needs Lane, harmless): the clicked cell starts as 42 and is never cleared, so INSPECT always has a number.

Leftovers, no effect: the `P` ref on the grid box is never used; the `group` class has no style; the sticky headers sit one padding width below the top of the box, so a thin strip of cells shows above them while scrolling.

### Checker flags that turned out fine

- `<script>` opens 3, closes 2: one "open" is text inside packed React.
- console.error x4: inside packed React.
- Fixed widths 640/768/1024: Tailwind's own screen-size steps.
- Headless Edge will not go narrower than about 490 px, so the "390" run is really 490 wide.

## Infinite Grid

- **Path:** `meta-ai/infinite-number-grid.html`
- **Status:** broken before (the endless scroll, the main part, never ran, and GO did not show the number); minor problems after (4 faults fixed; notes wait for Lane)
- **Read:** all of the app's own code (about 13,100 characters at the end of line 19 and lines 20 to 47, read as 189 split lines), plus lines 1 to 11 and 48 to 52. Stepped over: line 7 (packed Tailwind styles), lines 12 to 19 up to the app's start (packed React and React DOM), line 49 (the export's small outside-links script).
- **Script check:** 2 of 2 script blocks parse clean, 0 tag problems. Opens with 0 errors at 390×800 and 1280×800.
- **Controls checked:** jump box, Enter, GO, 5 column buttons, the cell buttons, 4 arrow keys, scroll to add. All have working code. Proven in a temp copy in Edge at both sizes: scroll adds cells (1,000 to 14,000, with the same number staying in view across each drop of 2,000), GO to 1,000,000 brings it into view in the right column, a wrong entry shakes, prime answers checked against python, Down and Left keys, all 5 column choices.

### Problems

1. **Endless scroll never ran; GO did not show the number** (line 47, the `flex-1 overflow-auto` box; sure; FIXED 2026-12-23): the box had no height limit (the page is `min-h-screen`), so it never scrolled and its scroll listener never fired. **Fix made:** `maxHeight: calc(100vh - 140px)`.
2. **View jumped back at each drop of 2,000 cells** (line 19, in the add-more function; sure; FIXED): the scroll place was taken off after the browser had already moved it. **Fix made:** `overflowAnchor: none` and the new place worked out from the place noted before the drop.
3. **Numbers in the wrong column after a jump** (line 19, GO and arrow-key code; sure; FIXED): the grid started at "number − 300", not at the start of a row. **Fix made:** start pulled back to a multiple of 100, plus 1.
4. **Prime test wrong above 3.4 trillion** (line 19; sure; FIXED): six test numbers are only exact to 3,474,749,660,383. **Fix made:** added 17.
5. **Tab title is "React Artifact"** (line 6; sure, needs Lane): the page's own name is "INFINITE GRID". **Choices:** leave, or set the tab title to that name.
6. **No way to scroll back up past a drop** (line 19; needs Lane, may be as meant): after the first 2,000 cells are dropped, scrolling up stops at the new first number; only GO or the Up key gets back. **Choices:** leave, or add cells at the top when scrolling up.
7. **Prime dots stop at 1,000,000** (line 19; needs Lane, may be as meant): cells above one million get no amber dot, though the SELECTED panel still tests them. **Choices:** leave, or dot primes higher up (slower).
8. **50 and 100 columns are too narrow to read** (line 47; needs Lane): the cells shrink to fit, so the numbers run over each other, on a phone and on a desktop. **Choices:** leave, or let the grid scroll sideways at those sizes.

Leftovers, no effect: an empty effect on the column count; an Enter check in the window key handler that can never be reached (the jump box handles Enter itself).

### Checker flags that turned out fine

- `<script>` opens 3, closes 2: one "open" is text inside packed React.
- Headless Edge will not go narrower than about 490 px, so the "390" run is really 490 wide.

## Level Platformer Prototype (Level A, 7 Floors)

- **Path:** `meta-ai/level-platformer-prototype.html`
- **Status:** minor problems (was minor problems before the fixes; 2 fixed, 1 waits for Lane)
- **Read:** all of the app's own code: about 5,100 characters of level data and game code plus about 9,000 characters of screen layout, at the end of line 19 (from `var Ct=1200` to the end of the script), and the small script on line 21 (it only makes outside links open in a new tab; the page has no links). Stepped over: line 7 (packed Tailwind styles) and lines 12 to 19 up to the app code (packed React and React DOM).
- **Script check:** 2 of 2 script blocks parse clean, 0 tag problems. Opens with 0 errors at 390×800 and 1280×800.
- **Controls checked:** 6 buttons (Reset, ←, →, ↑, Play again, Restart) and 8 keys (Left, Right, Up, A, D, W, Space, R). All work. Proven in a temp copy in Edge: the level was played by key presses from the start to the coin (counter went 0/1 to 1/1, the win card showed, Play again put everything back); the three touch buttons moved and jumped the player; R reset after a forced death.

### Problems

1. **Space and arrow keys also scrolled the page, and Space could press Reset** (line 19, key handlers; sure; FIXED 2026-12-23): the keys were not kept from the browser. **Fix made:** `preventDefault` on Left, Right, Up and Space.
2. **Jump button could miss one press** (line 19, the ↑ button; sure; FIXED 2026-12-23): no pointer-leave handler, so the jump lock could stay on. **Fix made:** pointer-leave now clears it, like the ← → buttons.
3. **The hazard can never be reached** (line 19, level data `Y0` last entry `null`, hazard `df` at y=890; sure, needs Lane): floor 7 at y=850 has no gap and runs the full width, floors only let the player land on top, and the side walls stop at the level edge. So the player can never touch the hazard strip below it, and the "Fell into the hazard" card and "Restart [R]" button never show in play. (Forced in a test, the death card and restart do work.) The page's own words disagree with each other: "7 floors, 6 gaps" (floor 7 solid) and "Bottom floor at y=890 is instant death". **Choices for Lane:** (a) leave it, the hazard is only the drawn bottom edge; (b) cut a gap in floor 7 so the player can fall onto the hazard; (c) take floor 7 out so floor 6's gap drops onto the hazard.
4. **Only floors 1 to 3 are needed** (sure, needs Lane, may be as meant): the coin sits just above floor 3, about ten seconds from the start. Floors 4 to 7 hold nothing to collect. Not changed.
5. **Tab title is "React Artifact"** (line 6; sure, needs Lane): the browser tab does not show the game's name. Not changed, since no name was given for the tab.

### Checker flags that turned out fine

- "script opens 3, closes 2": the third "<script" is inside React's own packed code, not a tag.
- 7 fixed widths of 480px or more: all are Tailwind `min-width` media rules, not fixed sizes.
- 4 `console.error`: inside React.
- Event name "test": inside React.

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

## MHD Pump Lab (meta ai build)

- **Path:** `meta-ai/mhd-pump-lab.html`
- **Status:** minor problems before the fix; minor problems after (four fixed, one "needs Lane" drawing question and the tab title left).
- **Read:** 57 lines. The app's own code is the end of line 19 (from `function hi()`), lines 20 to 51 (its style block) and line 52; all of it was read. Stepped over: line 7 (packed Tailwind CSS), lines 12 to 19 up to `function hi()` (packed React and React DOM), line 54 (the exporter's small link helper, read), line 55 (empty media list).
- **Script check:** 2 of 2 script blocks parse clean. fleet_run: 0 errors at 390x800 and at 1280x800, before and after.
- **Controls checked:** 4 sliders, 4 work. Each one changes the numbers; I, B and h also change the picture; w changes the force and the "w=" tag (the picture has no part that shows w).
- **Physics checked (python):** I=80 A, B=0.5 T, h=3 mm, w=20 mm gives F = 0.800 N, Δp = 13333 Pa = 13.33 kPa, Q = 2.67e-6 m³/s = 160.00 mL/min. I=200, B=1.2, h=10, w=30 gives 7.200 N, 24.00 kPa, 288.00 mL/min. The page shows the same. F = I·w·B and Δp = F/(w·h) = I·B/h are the right ideal formulas when h is the channel size along the field. Q = Δp/K is the page's own simple model (it says K needs calibrating). Galinstan facts are right: 3.46e6 S/m, 6440 kg/m³, melts at −19 °C, boils above 1300 °C.

### Problems

1. **Legend covers the picture on a phone** (line 19, sure): FIXED. The picture was 300 px tall on a phone; the legend covered the S magnet and Δp label, and the flow label went under the top bar at large h. Now at least 420 px tall, 500 px when narrower than 376 px.
2. **Dots drift at 0 A** (line 19, sure): FIXED. Dot speed had a floor of 0.00025 even at zero flow. Now 0 when the flow is 0.
3. **Top bar does not stay put outside Meta AI** (lines 21 and 52, sure): FIXED. `--safe-area-inset-top` was never set, so `top:` was not valid and the sticky bar scrolled away. The page now sets it itself. Tested: after scrolling 400 px the bar is still at 0.
4. **"Galinstan AgInSn"** (line 52, sure): FIXED to "GaInSn".
5. **The picture shows the metal flowing the wrong way for the physics** (line 19, sure, needs Lane): the electrodes are at the left and right ends, the current arrows run left to right, the field runs top to bottom, and the dots also flow left to right, along the current. The real push is at right angles to both the current and the field, so in this view it would be toward or away from the viewer. The numbers are not affected. Choices: (a) leave it as a simple sketch; (b) redraw with the electrodes on the near and far walls (current into the screen) so left-to-right flow is right; (c) keep the electrodes and show the flow coming out of the screen. Not changed because it changes the look.
6. **Tab title is "React Artifact"** (line 6, sure, needs Lane): left as told. The page heading says "MHD Pump Lab".
7. **"BLUEPRINT VIEW • 1:1" and "SCALE 10mm" are decoration** (line 52, possible, needs Lane): the picture is not to scale and the electrode gap slider does not change it. Left alone; say if the gap should show in the picture.

### Checker flags that turned out fine

- "script opens 4, closes 3": one "<script>" is text inside the packed React library.
- fixed widths 640px / 1024px: these are Tailwind screen-size rules, not fixed widths.
- console.error x4, reactjs.org, w3.org: inside the packed React library.
- No touch code of the app's own is needed: range sliders work by touch by themselves.

## Multiplicative Cube // Node Lattice

- **Path:** `meta-ai/multiplicative-cubic-node-lattice.html`
- **Status:** broken before (no click in the 3D view did anything, and on a phone the panel covered the view); minor problems after (5 faults fixed; 3 notes wait for Lane)
- **Read:** all of the app's own code: the last 20,644 characters of the packed script (the end of line 3842, the style text on lines 3843 to 3865, and line 3866), pulled out and split into 194 readable lines. Also read in the packed OrbitControls: its state numbers, mouse and touch settings and its pointer-up step. Stepped over: line 7 (Tailwind CSS), lines 12 to 3842 up to the app code (React, React DOM, three.js r171 with its shader text, OrbitControls), line 3868 (the exporter's small script that makes outside links open in a new tab).
- **Script check:** 2 of 2 script blocks parse clean, 0 tag problems. Opens with 0 errors at 390×800 and 1280×800 (11 buttons, 3 inputs, 1 canvas).
- **Controls checked:** 3 mode buttons, 3 sliders, 6 switches, RANDOMIZE NODES, CLEAR ALL, click in the 3D view, orbit, zoom. Before: place, connect and delete were dead (0 nodes after every click in the test). After: all work. Proven in a temp copy in Edge at both sizes: place two nodes (NODES 2), click on a node in PLACE adds nothing, a drag adds nothing, CONNECT pick shows SELECTED, second pick makes LINES 1, the same pair again stays 1, DELETE gives NODES 1 LINES 0, RANDOMIZE with AUTO-CONNECT (12 nodes, lines made), CLEAR ALL gives 0 / 0, GRID RESOLUTION 6 shows 6x6x6 and 216 positions, NODE SIZE 0.11, switches pressed with no error; phone panel 283 px high of 708 with the view free under it. Orbit and zoom by mouse and by touch were checked by reading the orbit control (it cannot be dragged in the no-window test).

### Problems

1. **Clicks in the 3D view did nothing** (line 3842; sure; FIXED 2026-12-23): `if(C0.state!==0)return` ran on every click, because the control's idle state is -1. **Fix made:** `-1`, plus a 6 px move check so a drag is not a click.
2. **Panel covered the 3D view on a phone** (line 3842, style at 3843; sure; FIXED): `max-h-[92dvh]` at full width. **Fix made:** class `lattice-panel` and one media rule, 40dvh under 768 px.
3. **"Right-drag orbit" slid the view** (line 3842; sure; FIXED): `mouseButtons.RIGHT` set to rotate. Left-drag also turns; Lane may want left-drag to do nothing.
4. **Hover size stuck, flicker at NODE SIZE 0.10 to 0.12** (line 3842; sure; FIXED): hovered node now remembered by id.
5. **NODE SIZE applied twice to new nodes** (line 3842; sure; FIXED): base radius fixed at 0.08.
6. **Tab title "React Artifact"** (line 6; needs Lane): pick a title.
7. **RANDOMIZE NODES only adds** (line 3842; needs Lane, may be as meant): **Choices:** leave, or clear first.
8. **Nodes stay put when GRID RESOLUTION changes** (line 3842; sure, needs Lane): old nodes can sit off the new lattice, and two can count as the same point. **Choices:** leave, move them to the nearest new point, or clear on change.

Leftovers, no effect: `d0` is never used; an empty `if` in the draw loop; deleted nodes and lines are taken off the scene but their shapes are not freed; the PULSE number redraws the panel every frame; the 3D view only resizes on a window resize.

### Checker flags that turned out fine

- `<script>` opens 3, closes 2: one "<script>" is text inside React's own code.
- console counts and the commented-looking line 1881: inside three.js and React.
- reactjs.org and w3.org: text inside the libraries, nothing is loaded from them.
- JSON.parse on line 19: inside React.

## Neon Blaster: Overdrive

- **Path:** `meta-ai/neon-blaster-overdrive.html`
- **Status:** broken before (the on-screen game buttons did not work, so a phone could not shoot); minor problems after (all found faults fixed; 4 notes wait for Lane)
- **Read:** every line (483 before the fixes, 489 after). Nothing stepped over.
- **Script check:** 1 of 1 script blocks parse clean, 0 tag problems, every id asked for exists. Opens with 0 errors at 390×800 and 1280×800.
- **Controls checked:** 13 buttons, 2 mode tiles, the drag strip, and keys Left, Right, A, D, Space, Shift, P. Before: 4 buttons did nothing (◀, DASH, FIRE, ▶). After: all work. Proven in a temp copy in Edge: mode tiles, sound button, PLAY, each game button on top and answering touch (and mouse for ▶), drag strip, pause button, QUIT, game over screen, PLAY AGAIN, P and right Shift, tank takes 3 hits, grunt 1, Slow-mo tint clears. RESUME, RESTART, HOME and HOW TO were checked by reading.

### Problems

1. **Game buttons covered by the drag strip** (lines 39 and 43; sure; FIXED 2026-12-23): `#dragZone` had `z-index:1` and the buttons had none, so the strip took every tap. **Fix made:** `.ctrl{position:relative;z-index:2}`.
2. **Ship hidden behind the buttons** (lines 202, 219; sure; FIXED, Lane may want another height): ship line was `H-90`, the buttons cover `H-110` to `H-18`. **Fix made:** `H-160`.
3. **◀ ▶ touch only** (lines 433 to 437; sure; FIXED): mouse handlers added.
4. **Second finger drag followed the first finger** (lines 444 to 447; sure; FIXED): `touches[0]` changed to `targetTouches[0]`.
5. **Tank hit points never used** (line 318; sure; FIXED): every enemy died in one hit. **Fix made:** hits take off `hp`.
6. **Wave 1 "grunts only" line was dead** (line 264; sure; FIXED): `else if`.
7. **Slow-mo tint never cleared** (lines 287, 364; sure; FIXED).
8. **Small ones** (sure; FIXED): HIGH box lost its zeros (356); P with Caps Lock, right Shift, Space pressing a focused button (431); one bullet hitting enemy and boss together removed a second bullet (325).
9. **Page height on phones** (line 12; possible; changed to be safe): `100vh` can hide the bottom of the buttons behind a phone browser's bar. `100dvh` added. Not proven on a real phone.
10. **SURVIVAL is almost the same as CLASSIC** (line 273; sure, needs Lane): the tile says "Endless density", but the only difference is more tanks; waves and bosses are the same. **Choices:** leave it, or say what Survival should do (for example no bosses and more enemies each wave).
11. **Combo numbers do not agree** (lines 357, 356, 471, 452; sure, needs Lane): the HUD and the game over screen show "x(combo+1)", the home screen's BEST COMBO shows the plain count (one less), and the real score boost is +50% per combo step, not "x2, x3". **Choices:** leave, or pick one way to show it.
12. **FIRE button shoots once per tap** (line 438; needs Lane, may be as meant): holding Space auto-fires, holding FIRE does not. **Choices:** leave, or make a held FIRE auto-fire like Space.
13. **Enemies that reach the bottom cost nothing** (line 350; needs Lane, may be as meant): they are just removed and the wave still counts as cleared.

Leftovers, no effect: `window.gameSpeed` is never set (line 183); `acc` (accuracy) is worked out and never shown (line 472); the `.ui` style is unused; each RESTART adds one more 80 ms fire timer until the game ends; boss bullets that fly sideways are only removed by height, so a few live on off-screen. If the browser blocks localStorage, the page's script stops at line 197 (not seen in normal use).

### Checker flags that turned out fine

- `alert(` x1: the HOW TO box, on purpose.
- 3 localStorage keys: each is written and read back with a "0" fallback.

## Orbital Node Matrix (meta ai build)

- **Path:** `meta-ai/orbital-node-matrix.html`
- **Status:** broken on a phone and at high node counts before the fix; minor problems after.
- **Read:** 4385 lines. The app's own code is the end of line 4380 (from `var k7=` to the end, about 17,000 characters) and line 4381; all of it was read. Stepped over: line 7 (packed Tailwind CSS), lines 12 to 4380 up to the app code (packed React, React DOM, three.js r171 with its shader text, react-three-fiber, drei: OrbitControls, Html, Line, Grid, Stars). The parts of OrbitControls and Html that the app relies on were read for touch and layering. Line 4382 is the exporter's small link helper (read).
- **Script check:** 2 of 2 script blocks parse clean. fleet_run: 0 errors at 390x800 and 1280x800, before and after.
- **Controls checked:** 7 buttons, 1 number box, node tap, Core Orb tap, empty-space tap, Esc key, orbit/zoom/pan: all have working code. Pressed in a temp copy: Connect Mode, a touch tap on the Core Orb, the number box, AUTO, LOAD BATCH.
- **Orbit and zoom by touch:** yes, by code. The packed OrbitControls listens to pointer events, sets `touch-action: none` on the canvas, and maps one finger to rotate and two fingers to zoom and pan. A real finger drag cannot be made in the no-window test, so this part is by reading; a touch-type tap was tested and works.

### Problems

1. **Scene breaks past about 240 nodes** (sure): FIXED. One light per node overflowed the graphics limit; all balls vanished (proved at 306 nodes). Now per-node lights only up to 32 nodes, or while hovered.
2. **Core Orb hidden under the panel on a phone** (sure): FIXED by moving the 3D view down 235 px on narrow screens.
3. **3D labels drawn over the panels** (sure): FIXED (panels given a higher layer).
4. **LINKS shows 4 when 8 are drawn** (sure): FIXED (each line counted once; ring links stored both ways).
5. **Source tag stuck after Connect Mode is turned off** (sure): FIXED.
6. **Batch box takes numbers over its own top value of 1000** (sure): FIXED.
7. **Possible double ids with AUTO: OFF** (sure by the maths, not seen happen): FIXED.
8. **Panel taller than a short screen** (sure): FIXED (panel scrolls inside itself).
9. **"Scroll to zoom" on a phone** (sure): FIXED to "Pinch to zoom".
10. **Phone layout is still crowded** (sure, needs Lane): on a 390 px phone the panel takes the top 460 px and the legend sits at a fixed 470 px from the top. When Connect Mode is on (extra help text and the SOURCE tag) or the over-250 notice shows, the panel grows and the legend overlaps its foot. The legend also covers part of the 3D view. Choices: (a) leave; (b) hide the legend on phones; (c) make the panel fold away on phones (a new button, so not added here).
11. **CLEAR ALL does not bring back the six ring links** (possible, needs Lane): the page starts with a ring of links, but CLEAR ALL gives 6 nodes with only the 2 core links. Could be meant ("clear"). Choices: leave, or restore the ring.
12. **The number box cannot be emptied** (possible): deleting the number snaps it to 1, so typing 50 after clearing gives 150 unless the 1 is selected first. Works, but awkward. Left alone: fixing it changes how the box behaves.
13. **Tab title is "React Artifact"** (line 6, needs Lane): left as told. The page heading says "ORBITAL MATRIX v2.1".
14. **"Logic supports infinite"** (possible): the notice is a claim, not a control. 1000 nodes at once is heavy on a phone. Left alone.

### Checker flags that turned out fine

- "script opens 3, closes 2": a "<script>" inside the packed React text.
- fetch( x3: inside three.js loaders; the app loads no files.
- docs.pmnd.rs, github.com, reactjs.org, w3.org: text inside the packed libraries, never opened.
- console.log/warn/error counts and "todo - FIX": inside three.js and drei.
- JSON.parse on lines 29 and 68: inside the libraries.

## Playable 3D Rubik's Cube

- **Path:** `meta-ai/playable-3d-rubik-cube.html`
- **Status:** minor problems before (the buttons and the solved check worked, but turns were drawn wrong, drags and several buttons misbehaved); clean after the fixes, with 3 notes for Lane
- **Read:** all of the app's own code: about 27,800 characters at the end of line 1350 (from `var Ea=["U","D","F","B","L","R"]` to the end of the script), the page's own styles (lines 1152 to 1285), line 1352 (makes outside links open in a new tab; the page has none) and line 1353 (an empty media list). Stepped over: lines 7 to 1151 and 1286 to 1340 (packed Tailwind styles) and lines 1343 to 1350 up to the app code (packed React, React DOM and the icon drawings).
- **Script check:** 2 of 2 script blocks parse clean, 0 tag problems. Opens with 0 errors at 390×800 and 1280×800, 31 buttons.
- **Controls checked:** 31 buttons at start plus the ones that show later (pattern list, Apply Pattern, Solve to Solved, 4 difficulty buttons, New Scramble, Undo Scramble, 6 colour swatches, history rows), sticker drags, background drag, and keys U D L R F B, Shift, arrows. All work after the fixes. Proven in a temp copy in Edge:
  - all 18 face buttons: each clockwise turn moves the right colours to the right place, X then X’ is solved, X2 equals X X, four turns come back; (R U R’ U’) × 6 is solved;
  - sticker drags on the top, front and left faces give the right slice, direction and name (M, R’, F, R, E, E’, L); a short drag snaps back;
  - scramble starts at 0 moves and 0:00; solving an Easy scramble by hand shows "SOLVED! • time • 8 moves" and stops the clock;
  - Undo ×3 then Redo ×3; history jump; Reset; Undo Scramble after own moves; Solve to Solved with and without a pattern; Fix Colors both ways; Restore; Auto-Rotate; Reset View; keys.
  - Right-drag and Shift-drag orbit and touch on a real phone were checked by reading only.

### Problems

1. **Side layers came apart while turning** (line 1350, cubie transform; sure; FIXED 2026-12-23): spin sign wrong for the x and z axes.
2. **Cube drawn off-centre** (line 1350, cubie style; sure; FIXED): cubies had no left/top inside the 186 px frame.
3. **Some stickers could not be grabbed** (styles `.cube-3d`, `.cubie`, `.sticker`; sure; FIXED): the frame and inner squares took the press.
4. **Top-face drags turned the wrong slice** (line 1350, screen projection and drag direction; sure; FIXED).
5. **Dragged turns had a blank name** (line 1350, move naming; sure; FIXED).
6. **Redo worked only once** (line 1350; sure; FIXED).
7. **Scramble and pattern turns counted as the player's moves and time** (line 1350; sure; FIXED): see the change log; Lane can ask for the old way back.
8. **Undo Scramble / Solve to Solved left a mixed cube after own moves** (line 1350; sure; FIXED).
9. **Fast double key press lost; Ctrl shortcuts turned faces** (line 1350; sure; FIXED).
10. **Slice stuck half turned when the mouse was let go outside the box** (line 1350; sure by reading; FIXED, not proven with a real mouse).
11. **Restore Standard Colors left the clock running** (line 1350; sure; FIXED).
12. **The chip says "TOP • FRONT • RIGHT" but the start view shows top, front and LEFT** (line 1350; sure, needs Lane): the green left face is the one in view. **Choices:** change the words to "TOP • FRONT • LEFT", or turn the start view (and Reset View) the other way so the blue right face shows.
13. **The chip does not change when the cube is orbited** (same chip; needs Lane, may be as meant): it always shows the same three words.
14. **Tab title is "React Artifact"** (line 6; sure, needs Lane).

Also seen, no effect: the keyboard code works out a "pressed twice" flag and never uses it (two presses are just two quarter turns); the scramble maker has one empty `if`; a `floaty` animation is defined and unused. Through the thin gaps between stickers the back sides of far stickers can be seen; that is how the cube was built and was left alone.

### Checker flags that turned out fine

- "script opens 4, closes 3": one "<script" is inside React's packed code.
- `console.error` x4 and the event name "test": inside React.
- 2 fixed widths (640px, 1024px): Tailwind media rules.

## Precise Diff (Product / Quotient Difference Calculator)

- **Path:** `meta-ai/precise-diff-calculator.html`
- **Status:** minor problems before (division not rounded, tiny quotients shown as 0); minor problems after (that fault fixed; notes wait for Lane)
- **Read:** all of the app's own code (about 22,000 characters at the end of line 19 and lines 20 to 23, read as 222 split lines), plus lines 1 to 11 and 24 to 30. Stepped over: line 7 (packed Tailwind styles), lines 12 to 19 up to the app's start (packed React, React DOM and the four icon shapes), line 25 (the export's small outside-links script).
- **Script check:** 2 of 2 script blocks parse clean, 0 tag problems. Opens with 0 errors at 390×800 and 1280×800.
- **Controls checked:** 4 number boxes, 4 Product/Quotient buttons, 2 copy-result buttons, Copy diff, Reset All, Swap Sets. All have working code. Proven in a temp copy in Edge: 20 sums typed in and read back, then compared with python; Swap, Reset, the "Nothing to copy" message. Copy was proven with a stand-in clipboard (right text copied, "Copied" shown); the real clipboard call does not answer in the no-window browser, so that one step is by reading.

### Problems

1. **Division cut short, not rounded; tiny quotients became 0** (line 19, `div`; sure; FIXED 2026-12-23): the quotient was a whole-number division at 60 decimals with the rest thrown away. **Fix made:** round the last digit half-up; add decimals when the answer is small so 50 real digits are always kept.
2. **Label says "Decimal.js 10.4.3"** (line 19; sure, needs Lane): the Decimal.js library is not in the file; the page uses its own small maths code (which works). **Choices:** leave, or reword the two labels (top chip and footer).
3. **Tab title is "React Artifact"** (line 6; sure, needs Lane): **Choices:** leave, or set it to the page's name.
4. **Reset All does not go back to the opening sums** (line 19; needs Lane, may be as meant): it empties the boxes and sets both sets to Product; the page opens with 2.5 × 4.1 and 10 ÷ 2. The status line says "cleared all fields", so it does what it says.
5. **"1,000" and "1e5" are "Invalid number"** (line 19; needs Lane, may be as meant). **Choices:** leave, or accept commas.

Leftovers, no effect: the "Loading precision engine…" line can never show; `formula`, `rawA1`, `rawA2`, the `lastAction` prop and the status ref are never used; `rounding` is stored and never read.

### Checker flags that turned out fine

- `<script>` opens 3, closes 2: one "open" is text inside packed React.
- Headless Edge will not go narrower than about 490 px, so the "390" run is really 490 wide; no sideways overflow there (477 of 492).

## Prime Matrix 3D

- **Path:** `meta-ai/prime-matrix-3d-explorer.html`
- **Status:** broken before (a main part, "click to focus" in the 3D view, did not reach its code; no touch zoom; wheel scrolled the page); minor problems after (8 faults fixed; notes wait for Lane)
- **Read:** all of the app's own code (about 23,800 characters at the end of line 19 and lines 20 to 23, read as 248 split lines), plus lines 1 to 11 and 24 to 31. Stepped over: line 7 (packed Tailwind styles), lines 12 to 19 up to the app's start (packed React and React DOM), line 25 (the export's small outside-links script).
- **Script check:** 2 of 2 script blocks parse clean, 0 tag problems. Opens with 0 errors at 390×800 and 1280×800.
- **Controls checked:** number box, Enter, LOCATE IN 3D, 4 cube sizes, layer tabs, layer matrix tiles, 3D tiles, drag, wheel, pinch, RESET VIEW, EXPAND, FOCUS LOWER, FOCUS HIGHER, SHOW IN LAYER, RESET CAMERA. All have working code after the fixes. Proven in a temp copy in Edge (frame timer swapped for a plain timer and made-up pointer events, in the temp copy only): all 4 sizes with every prime, TOTAL, LARGEST and DENSITY matched to python; 13 searches (primes in and beyond the cube, composites, 1, 0, −7, 2.5, text) matched to python; drag turns the cube and does not select; a tap selects by mouse and by touch; two-finger pinch zooms; wheel zooms and is stopped from scrolling; a cancelled touch frees the view; live readouts move; a focused prime is centred while zoomed; EXPAND for a prime that fits and for one that does not; every button listed. Not proven: a real finger or mouse (the no-window browser cannot make one).

### Problems

1. **Click on a 3D tile did not reach its code** (line 19, the pointer handlers; sure by the browser's rule for a captured pointer, not proven with a real mouse; FIXED 2026-12-23): `setPointerCapture` on the view sends the click to the view. **Fix made:** pointer-up with under 6 px of movement finds the tile under the pointer (`data-pi`) and focuses it.
2. **No zoom by touch** (line 19; sure; FIXED): wheel only, and `touch-none` blocks the browser's pinch. **Fix made:** two-pointer pinch.
3. **Wheel zoom also scrolled the page** (line 19; sure; FIXED): React's wheel listener is passive, so `preventDefault` did nothing (measured: not prevented before, prevented after). **Fix made:** a direct, non-passive wheel listener on the view.
4. **Cancelled touch left the view stuck in "dragging"** (line 19; sure; FIXED): no `pointercancel` handler. **Fix made:** added.
5. **ROT / FOCUS / SCALE numbers stood still** (line 19; sure; FIXED): they were read from refs only when React redrew. **Fix made:** the frame loop writes them.
6. **Focused prime off-centre when zoomed** (line 19; sure; FIXED): `translate3d` before `scale`. **Fix made:** order swapped.
7. **EXPAND flew to empty space or left a blank INSPECTOR** (line 19; sure; FIXED): see the change log.
8. **0, 1 and negatives called COMPOSITE** (line 19; sure; FIXED): now "NOT PRIME".
9. **Big numbers freeze the page** (line 19, the prime-index count; sure by reading, not timed, needs Lane): the index of a prime is found by testing every number below it. By the amount of work this takes many seconds from around 50 million up, and a 10-digit number can lock the tab for minutes. The box says "Enter any number...". **Choices:** cap the box (for example at 10 million) with a "too large" message, or count faster and still cap higher up.
10. **"EXPAND TO 11³" and larger cannot be done** (line 19; sure, needs Lane): the biggest cube is 10³, so for any prime past the 1000th the button can only switch to 10³, which still does not hold it. **Choices:** hide the button above 10³, or add bigger cubes (1,331 tiles and up are heavy on a phone).
11. **LOWER can be far from the number** (line 19; sure, needs Lane): for a composite beyond the cube, LOWER shows the cube's last prime (for 1,000,000 in the 8³ cube: 3671), not the nearest lower prime (999,983). HIGHER is right. **Choices:** leave (it is the nearest one inside the cube), relabel, or show the true lower prime as "beyond".
12. **RESET VIEW does not reset rotation or zoom** (line 19; needs Lane, may be as meant): it recentres and clears the pick; RESET CAMERA (shown only after a search or pick) does the rest.
13. **Tab title is "React Artifact"** (line 6; sure, needs Lane): **Choices:** leave, or set it to "Prime Matrix 3D".

Leftovers, no effect: the old wheel function `M` is no longer used; the Y rotation number keeps counting up past 360° as the cube turns; "LIVE • PERSPECTIVE 1200" and "© 2025" are plain text; the `group` class has no style.

### Checker flags that turned out fine

- `<script>` opens 3, closes 2: one "open" is text inside packed React.
- Headless Edge will not go narrower than about 490 px, so the "390" run is really 490 wide; no sideways overflow there (477 of 492).

## Ring Stack (Numerical Rotation Lab)

- **Path:** `meta-ai/ring-stack-numerical-rotator.html`
- **Status:** minor problems before (ring list cut off on a short desktop window; VALUE box could not be emptied); minor problems after (both fixed; notes wait for Lane)
- **Read:** all of the app's own code (about 15,400 characters at the end of line 19 and lines 20 to 47, read as 166 split lines), plus lines 1 to 11 and 48 to 52. Stepped over: line 7 (packed Tailwind styles), lines 12 to 19 up to the app's start (packed React and React DOM), line 49 (the export's small outside-links script).
- **Script check:** 2 of 2 script blocks parse clean, 0 tag problems. Opens with 0 errors at 390×800 and 1280×800.
- **Controls checked:** anchor slider, + Add Ring, Randomize, Auto-layout, Clear, Pause/Resume, ANCHOR, TICKS, and per ring: colour, VALUE, ✕, RADIUS, THICK, SPEED. All have working code. Proven in a temp copy in Edge (with the frame timer swapped for a plain timer in the temp copy only): canvas draws and changes over time, Pause holds it still, Add Ring twice (7 rings), Auto-layout restacks without overlap, Randomize, empty VALUE shows "—" and drops out of SUM, typing −5, ANCHOR and TICKS switch, anchor 90° moves the badges, ✕, Clear, Add after Clear. Colour picker and the RADIUS, THICK and SPEED sliders checked by reading.

### Problems

1. **Ring list cut off on a short desktop window** (line 47, the `aside`; sure; FIXED 2026-12-23): `lg:h-screen` with `overflow-hidden`. **Fix made:** `overflowY: auto`.
2. **VALUE box snapped back to 0** (line 47; sure; FIXED): `parseFloat(...) || 0`. **Fix made:** keep "no number" and show a blank box for it; the badge "—" and the SUM guard that were already there now work.
3. **On a phone the canvas is far below the controls** (line 47; sure, needs Lane): about 1,370 px of controls and ring list come first, so the rings cannot be seen while a slider is moved. **Choices:** leave, or put the canvas first on a phone, or give the ring list a fixed height there.
4. **Tab title is "React Artifact"** (line 6; sure, needs Lane): **Choices:** leave, or set it to "Ring Stack".
5. **New rings pile up at radius 340** (line 19; needs Lane, may be as meant): once the largest ring is at 340, every new ring lands on the same circle with its badge behind the others, until Auto-layout is pressed; Auto-layout also runs out of room past about 9 rings. **Choices:** leave, or run Auto-layout after each add.
6. **"60 FPS" chip is plain text** (line 47; needs Lane, harmless): it is not measured.

Leftovers, no effect: the first ring after Clear starts at radius 52 (the `|| 72` after it can never be reached); `group` and `custom-scroll` classes have no style; a wrapper ref (`v`) is never used; the canvas is resized on every frame.

### Checker flags that turned out fine

- `<script>` opens 3, closes 2: one "open" is text inside packed React.
- Headless Edge will not go narrower than about 490 px, so the "390" run is really 490 wide; no sideways overflow there (477 of 492).

## Voxel Stack Lab (single file, plain build)

- **Path:** `meta-ai/voxel-stack-complete.html`
- **Status:** minor problems before on a desktop, broken before on a phone (half the top buttons off screen, almost no 3D view) and in Binary Clock; minor problems after (all found faults fixed; 2 notes wait for Lane)
- **Read:** every line (575 before the fixes, 597 after). Nothing stepped over.
- **Script check:** 1 of 1 script blocks parse clean, 0 tag problems, every id asked for exists. Opens with 0 errors at 390×800 and 1280×800. Both unpkg.com addresses answer 200 and are pinned to three@0.160.0.
- **Controls checked:** 15 fixed buttons, 8 per layer card, 16 cells per layer, 2 grid boxes, 3 selects, 2 switches, 1 slider, the code box, the 3D click. Before: cell click did not select, ✕ on the selection box did not clear, Binary Clock crashed, 5 top buttons out of reach on a phone. After: all work. Proven in a temp copy in Edge: phone layout sizes, cell click select, LAYER highlight, ✕ clear, `"` in a cell, grid limits, Digital, Binary at 23:59:37, Scroll, Custom, LIVE, DISPLAY, EXPORT, LOAD. Layer card buttons, wireframe, labels, fade, IMPORT, CLEAR and the drag check were checked by reading.

### Problems

1. **Phone layout** (lines 18, 34; sure; FIXED 2026-12-23): one-row top bar and a fixed 440 px editor. In the test CLEAR sat at x=1046 and the 3D view was 52 px wide. **Fix made:** one media block (line 71).
2. **Cell click did not select** (line 397; sure; FIXED): the help says it does; the handler returned at once for the text box, which fills the cell. **Fix made:** click selects, `markSelected` keeps the editor marks without rebuilding the box being typed in.
3. **Selection could not be cleared** (line 539; sure; FIXED): ✕ only hid the box. **Fix made:** ✕ sets the selection to none.
4. **Rotate drag selected a cube** (line 520; sure; FIXED): 6 px move check.
5. **Binary Clock crash** (lines 471 to 473; sure; FIXED): 5 or 6 bits written into 4 rows (`grid[-1]`). **Fix made:** bits 5 and 6 go in column 2.
6. **Clock styles on a small grid** (line 439; sure; FIXED): the "make grid big enough" note had no code. **Fix made:** `timeGrid`.
7. **GRID boxes not limited** (lines 550, 551; sure; FIXED): held to 2..10.
8. **Graphics memory never freed** (line 301; sure; FIXED): dispose before each rebuild.
9. **`"` in text lost** (line 364; sure; FIXED): `esc`.
10. **TIME and DISPLAY wipe the build** (lines 455 to 486, 576; sure, needs Lane): both run the clock style, which empties every layer (Digital also keeps only 3 layers, Scroll only 1). **Choices:** leave; or keep a copy of the EDIT layers and put it back on return to EDIT; or make DISPLAY show the stack as built unless TIME is on.
11. **DISPLAY clock stands still unless LIVE was on first** (line 576; sure, needs Lane): **Choices:** leave (the help says "Turn on LIVE"), or start LIVE on entering DISPLAY.

Leftovers, no effect: `.seg button.amp` style and the `active` argument of `createTextTexture` are unused; `voxelAPI.setTime` only writes the hour; after moving or deleting a layer the selection keeps its old layer number; Custom JS that returns a layer with no grid leaves the stack broken until CLEAR.

### Checker flags that turned out fine

- `alert(` x1: the "Invalid JSON" message of LOAD, on purpose.
- JSON.parse x4: three copy the page's own data; the one in LOAD is inside try/catch.
- touch events 0: OrbitControls uses pointer events and handles touch itself; cells are plain inputs.

## Voxel Stack Lab (React build)

- **Path:** `meta-ai/voxel-stack-lab.html`
- **Status:** minor problems before; minor problems after (6 faults fixed; 3 notes wait for Lane)
- **Read:** all of the app's own code: the last 40,763 characters of the packed script (the end of line 3842 after the icon list, and lines 3843 to 3863), pulled out and split into 266 readable lines. Stepped over: line 7 (Tailwind CSS), lines 12 to 3842 up to the icon list (React, React DOM, three.js 0.160 with its shader text, OrbitControls, lucide icons), line 3865 (the exporter's small script that makes outside links open in a new tab).
- **Script check:** 2 of 2 script blocks parse clean, 0 tag problems. Opens with 0 errors at 390×800 and 1280×800 (34 buttons, 61 inputs, 1 canvas).
- **Controls checked:** all 34 buttons, 2 sliders + OPAC, 4 switches, 48 cells, 3 name and 3 colour boxes, and the TIME MODE panel (2 selects, 3 number boxes, the code box, 12 more buttons). All have working code. Proven in a temp copy in Edge, before and after: emptying a cell (24 cubes stayed 24 before, 23 after), DISPLAY VIEW clock (stood still before, ticks after), cube click after leaving DISPLAY VIEW (dead before, selects after), TIME MODE with Digital, Binary, Scroll, Custom, back to EDIT MODE with the build still there, EXPORT. The rest by reading.

### Problems

1. **Cube click dead after DISPLAY VIEW** (line 3859; sure; FIXED 2026-12-23): the click effect only re-ran when the cubes changed, not when the 3D view was rebuilt. **Fix made:** `[q0]` to `[q0,H,Z]`.
2. **Rotate drag changed the selection** (line 3859; sure; FIXED): 6 px move check.
3. **AUTO stopped after a mode switch** (line 3859; sure; FIXED): `[V,H,X]` to `[V,H,X,Z]`.
4. **Highlight, OPAC and ISOLATE lost on every redraw** (line 3859; sure; FIXED): `q0,z,Q` added to the highlight effect.
5. **DISPLAY VIEW clock stood still from EDIT MODE** (line 3859; sure; FIXED): the tick also runs while the display is open.
6. **A cube could not be removed by emptying its text** (line 3859; sure; FIXED): empty text now stores "no cube".
7. **Tab title "React Artifact"** (line 6; needs Lane): pick a title.
8. **LIVE ON with a hand-set time** (line 3859; sure, needs Lane): the clock stays on the set time. **Choices:** leave (RESUME LIVE does it); or make LIVE ON clear the set time; or make the set time tick on from where it was put.
9. **Blank cube from the cell edge** (line 3859; needs Lane, may be as meant): a click on the 2 px edge of an empty cell makes a cube with no text. **Choices:** leave or take out.

Possible, not proven: on a narrow phone the hint line "DRAG ROTATE • SCROLL ZOOM…" sits at a fixed 68 px and can lie over the wrapped 3D bar (it does not block taps). COPY TO CLIPBOARD gives no sign that it worked.
Leftovers, no effect: every redraw puts the view's centre back, so a moved (panned) view jumps back on the next edit or clock tick; SET takes numbers past 23 and 59; IMPORT of a grid smaller than 3 or bigger than 10 keeps the old grid size.

### Checker flags that turned out fine

- `<script>` opens 3, closes 2: one "<script>" is text inside React's own code.
- console.log/warn/error counts and the commented-looking line 1881: inside three.js and React.
- reactjs.org and w3.org: text inside the libraries, nothing is loaded from them.
- `alert(` x1: the "Import failed" message, on purpose.
- JSON.parse: IMPORT and the `#` loader, both inside try/catch.

