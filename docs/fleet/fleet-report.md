# Fleet report: every app tested

- **Written:** 2026-12-22 21:44 EST
- **How:** each app's whole code was read, and docs/fleet/tools/fleet_check.py parsed every script in Edge's no-window mode (node is not on this laptop). Nothing was installed. See docs/fleet/tools/APP-CHECK-BRIEF.md for the checks.
- **Apps tested:** 1 of 79
- **Clean:** 0. **Minor problems:** 1. **Broken:** 0.

Not tested yet: Core 43, Core 83 Vitals, Prism Byte, Prism Byte (the copy Core 83 opens), Apex Prism (solo copy), Burn-Out, Oil Wheel, Star Atlas, Idea Verdict, Gift Box Unblocker, Vextrix Nexus, Canvas Drop, Lapse 369, Paint Lapse, Photo Bench, Analyzer, CP3, Deal Time, Exact Ledger, File Organizer, Print Prep, 3D Anatomy, Earth Scope, Soul System, The Root Field · Ant Colony, Burn-Out, Byte Pyramid, Dead Block AR, Dirt Derby 5, Draft Line Racer, Fighter Jet Cockpit, Geometry Battle, Lasers and Mirrors 2, Longbow Sortie, Oil Wheel, Radar Green, Shell Lock, Spectre Gunship, Starlens Circle Seek, Stone Yard Dock Master, Tumble House, Water Line, Biology and DNA, Chamber, Cymatics Plate, DNA and RNA, Element Lab, Field Notes, Infinity Explorer, Interference Lab, Lattice Field, Math Field, Number Field, Number Field — Volume, Slipstream, Teleport as Reprojection, White Hole, Bit Tape, Lattice Cipher Field, Lattice Cipher Field Lite, Lattice Cipher Field + Bit Tape, Register, Flower Field, Sound Levels 1 & 2, Choice, SOS Beacon, Tech Support 101, World Frontline, Defect Bloom, Dusk sky swivel, Lasers and Mirrors, The Living Insect Cabinet, MHD Pump Lab, Number Field — gravity, AirDraw (Python), Wand Cursor, Earth Scope map data scripts, Windows desktop setup script.

## Summary

| App | Path | Status when tested | Problems | Status after fixes |
|---|---|---|---|---|
| Core 83 | `Core-83.html` | minor problems | 8 | not fixed yet |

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

