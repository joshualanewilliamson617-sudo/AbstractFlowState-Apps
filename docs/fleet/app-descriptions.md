# What every app is and does

- **Written:** 2026-12-22 22:45 EST
- Each description comes only from reading that app's code. Where the code does not say, it says "unclear from the code".
- Order: money-first, the same order as docs/fleet/fleet-progress.md.

## Core 83

- **Path:** `Core-83.html`
- **What it is:** Lane's business command app: one page with eight layers where an AI helper named Core 83 briefs him each day, runs research with a swarm of bots, tracks his businesses, actions and projects, and keeps his images, notes and ideas.
- **What it does:**
  - **Opening screen:** Apex Prism (Lane's game) shows first in its own frame, loaded from `apex-prism/index.html`. The "Open Core 83" button closes it.
  - **Top bar:** the Core 83 emblem and hourglass drawing. Tapping it opens a short briefing: done today, left today, tomorrow, paused projects, research, a box to file an idea, Hear it, Open today, Short summary (text to copy and paste to Claude), and a tick box to read it aloud each time.
  - **Layer 01, Today:** the daily brief (date, affirmation, quote, check-in, schedule, top 3, leadership skill, yesterday, habits, five words, a question, Listen, Short, Refresh, Evening wrap-up); the workflow panel; the schedule (add, edit, start, plan the week); next actions (add, start, done, skip, void with a reason, give a day, notes, Tidy the queue); check-ins (Run a check-in now, history); numbers and divisions with the hive map of partners; a next-step bar; panels can be folded or hidden.
  - **Layer 02, Business:** business pills (add, delete), the hive map, partners with ledgers and ask boxes, clients (stages, follow-ups, drafts), assets (build and plan), meetings (short and long), history, Ben's desk, and the "Build a website for business" button that opens Core 43 in a full-screen frame from `core-43/index.html` (Back, Reload, Copy business info).
  - **Layer 03, Autonomous:** topics Core 83 researches on its own each day (add, turn on or off, run, stop, open, delete).
  - **Layer 04, Research:** four tabs. Swarm: type a mission, pick a section and mode, attach files, Run, Conclude, Stop; a map of the mind and its twelve bots; a run log; the readout with scores, findings, Dig deeper, Save to notes, Make prediction, Listen; engine bay with check lights, fixes and run settings; quick search. Gather: pull findings together across sections. Sessions: past runs (search, open, rerun, delete). Predictions: log, check, mark true, false or partial.
  - **Layer 05, Road Map:** projects (status, priority, next step, due date, predictions, ask Core 83), a calendar by year, month and day, a full day page (which business the day is for, must-completes, schedule, habits, actions, ideas, research), the week view with "Where you can do better", Review my days, and weekly hours.
  - **Layer 06, Gallery:** four tabs. Images: make an image with Canva, upload, folders, star, rename, move, delete, a viewer with previous and next, Resize/Crop, Ask Core 83, Use in research, Download. Merch print: put one design on 23 product sizes (shirts, mugs, stickers, cards, banners and more), lift a background color, place and scale by drag or sliders, save a print-ready PNG, a mockup, or a ZIP pack. Draw: pen, pencil, marker, eraser, fill, text, shapes, symmetry and mirror, paper types, zoom and rotate, undo and redo, replay, save a timelapse video, save to Gallery, send to Core 83 or to a note. Notes: Recent, Saved and your own note sessions, a small text editor with formatting, pin to top, search, move, make a note into an action.
  - **Layer 07, Memory:** Learned (a lesson page for each day, write a day, hear it; Cells, small saved knowledge cards with search, pin and copy) and Vault (checks Core 83's answers, audit level, rules it learned, weekly scan, locked decisions).
  - **Layer 08, Filing:** the idea file. File an idea or a research request, search, run research on it, set follow-ups, remove.
  - **Core 83 chat:** a floating bubble (drag it anywhere) that opens the talk panel: type or speak, attach an image, hear answers read aloud, conversation mode, chat sessions with write-ups, Profile (his foundation and an interview), and Settings (voice, speed, pitch, light or dark, hidden panels, voice and mic checks).
  - **Live window:** a "Live" button that shows what the swarm is doing right now as cards.
  - **Pages still in the file that cannot be opened now:** the saved research findings page, the Theous plan page, the old Path page (builder checklist, build list, Core 83 build roadmap), and the "Plan my day" panel. See the report.
- **On a phone:** the eight layers become a bottom bar with Lane's own labels and icons. Everything stacks in one column. Buttons are finger sized. The draw page takes finger or pen, with two-finger pinch to zoom and rotate. Pinned notes move by hold and slide. The chat opens from the floating bubble; double-tap the emblem to pause speech, hold to stop.
- **On a desktop:** the layers sit in a bar with tabs under it. On wide screens (1100 px and up) the chat stays docked at the side. Mouse wheel zooms the drawing. Keys: Enter sends or adds in most boxes, Ctrl+Enter runs a mission, saves a note, files an idea or makes an image, Escape closes boxes and overlays, Left and Right arrows move through gallery images, arrow keys nudge a merch design, Alt+V turns the mic on.
- **What it saves:**
  - Inside Claude, everything goes into the artifact's own database through one `Store`. Outside Claude the same keys go into the browser's localStorage with `swarm:` in front.
  - Store keys: `sections`, `sessions`, `s_<id>`, `att_<id>`, `bench_<engine>`, `engineChecks`, `sourceRatings`, `researchStd`, `researchCfg`, `webCache` (research); `autonomous`, `ideaFile`, `refs`, `refFolders`, `predictions`, `predsArchive`, `lessons`, `path`, `appIdeas`, `theous`; `foundation`, `ownerFacts`, `voice`; `bizIndex`, `biz_<id>`, `clients_<id>`, `metrics_<id>`, `meetIdx_<id>`, `mt_<id>`, `desk_<who>`, `hivePos`, `decisions`; `chatIndex`, `chatCurrent`, `chat_<id>`, `talksMigrated`; `actions`, `projects`, `wins`, `autoCfg`, `autoIdx`, `ar_<id>`, `inbox`, `recsLog`, `wfHidden`; `schedule`, `calendar`, `day_<day>`, `rhythm`, `routine`, `dayReview`; `brief_<day>`, `lastBriefing`, `lastBriefingAt`, `wrap_<day>`, `quotesSeen`, `affSeen`, `vocabSeen`, `c83Open`; `learnIdx`, `learn_<day>`, `learnHidden`, `learnHide1021`, `cellsMeta`, `cells_<month>_<n>`; `vaultLog`, `vaultRules`, `vaultScan`, `vaultScanDue`, `vaultCfg`; `gallery`, `galFolders`, `gtxt_<id>`, `drawDraft`, `notes`, `merchCfg`. Old keys read once and moved: `convo`, `archive`.
  - Straight to localStorage on this device: `c83theme` (light or dark), `c83fold` (which panels are folded), `c83hide` (which panels are hidden), `c83bubble` (where the chat bubble sits), `core43-theme` (passes light or dark to Core 43).
  - Files: images are kept in Claude's file storage (small ones as text when that is missing). Downloads: images, drawings, a timelapse video, print PNGs, mockups, and a merch ZIP.
- **Needs from the internet:**
  - Claude itself: the AI answers, the database, file storage and downloads all come from the Claude artifact frame. Opened outside Claude, the page still loads and shows saved data from localStorage, but the AI buttons are off and say to open Core 83 inside Claude.
  - Claude connectors for live data: Parallel Search (web search and page fetch), Exa, Wolfram, USAFacts, Twelve Data, Google Drive, vidIQ, and Canva (image making). With a connector missing, that feature shows a plain message and the rest works.
  - Google Fonts (Michroma, Inter, Inter Tight, JetBrains Mono). With no connection the page uses the device's own fonts.
  - Speech: reading aloud uses the device's voices. Voice typing uses the browser's speech service, which needs a connection in most browsers.
  - Two folders beside the file: `apex-prism/index.html` (the opening game) and `core-43/index.html` (the website builder). If Core 43's folder is missing, the app says so and gives a link to Core 43 on its own.
- **Notes file:** none.
- **Tour:** no. (The Apex Prism opening screen is a game, not a tour.)

## Core 43

- **Path:** `core-43/` (folder app; entry page `core-43/index.html`; also `frame.html`, `preview/looks.html`, `sw.js`, `manifest.webmanifest`, 5 css files, 56 script files in `js/`, tests in `tests/`)
- **What it is:** Lane's website-builder and lead tracker for his AbstractFlowState web business: it keeps leads, takes in a client's business info, builds a client website from it, previews it, and exports it as a file.
- **What it does:**
  - **Shell:** top bar with the emblem, the page name, a save light, a Save button (only when autosave is off) and a light/dark button. A side rail on wide screens and a bottom tab bar on phones, both with Home, Leads, Projects, Style kits, My profile and Settings. The Leads item shows a count of follow-ups that are due.
  - **Home:** counts of leads and projects, follow-up reminders in three lists (overdue, today, this week), "Add all to calendar", recent project cards, the packages list, and New project.
  - **Leads list:** loads the 90 Spartanburg research leads that ship with the app, or imports a CSV file, with a preview of every change before it is saved. Status pills, a Filters box (search, category, area, status, follow-up, score from/to, sort, 6 "gap" pills), views for Active / Not in latest import / Deleted, Clear filters, Export CSV, Show more, Add lead by hand.
  - **Lead page:** contact info, the gaps found for that business, status with a dated history, notes that save as you type, a follow-up date, time and "what to do", 5 quick-set buttons, Done, a Google Calendar link and a .ics calendar file, an outreach draft (built-in template, or written by Claude), Copy, Edit info, Delete with undo, Restore, and Start project from this lead.
  - **Projects:** list with search, category filter, sort, Active / Archived / Trash views, New project, Import project (.json), and per card Duplicate, Archive, Delete (with undo), Restore and Delete forever.
  - **Project workspace:** Undo and Redo (buttons and Ctrl/Cmd+Z, Ctrl/Cmd+Shift+Z, Ctrl+Y), Rename, a link to the lead, five tabs, and a live preview of the site beside them.
    - **Info tab:** a 10-step guided intake (Basics, Location, Services & prices, Hours, About & team, FAQs, Testimonials, Social, What they need, Photos) with Back / Next, a progress bar, "Paste notes" (sorts pasted text into the right fields and shows a review list first), "Import file", logo and main photo upload, a photo gallery with drag and drop, and AI buttons for tagline, about text, service descriptions and FAQs (each shows a review box first, and each has a no-key template version).
    - **Style tab:** pick one of the style kits for the site, dark mode switch, "Customize for this client", "Edit kit".
    - **Pages tab:** add a page from 9 page templates, show / settings / sections / move / copy / delete per page, header switches, footer note, custom CSS box.
    - **Sections tab:** pick a page, add a section from the section list, drag a section by its grip (or arrow keys) to reorder, choose its layout, show or hide it, open its settings (words, photo, link, items, events, extra contact-form questions, custom HTML, look, where it shows), view it, remove it with undo, copy its HTML.
    - **Export tab:** site address, credit-link switch, Google result preview with title and description boxes and length meters, a health check list, Download .html (one self-contained file), Download .zip, Copy HTML, Copy one section's HTML, Project .json, Project .csv.
    - **Preview:** Desktop / Tablet / Phone sizes, Rotate, and "Tap to edit" (tap words in the preview to change them; Enter saves, Escape leaves). The preview runs in a locked-down frame (`frame.html`).
  - **Style kits:** 21 starter kits plus Lane's own. Kit editor: name, 7 colors (and 7 dark-mode colors) with color pickers and hex boxes, fonts, weight, letter case, spacing, corner roundness slider, button style, shadow, image style, colors from a logo or photo, "Suggest with AI", a contrast check with one-tap Fix buttons, Duplicate, Export, Import, Reset or Delete.
  - **My profile:** four tabs. Details (name, business, logo, phone, email, area, website), Signature (draw with finger or mouse, or type in one of 3 styles), Payment details, Packages & prices (the research packages, editable, reorder, archive, add-ons, New package, Restore research defaults).
  - **Settings:** four tabs. App (Dark / Light / Match device, autosave switch, credit-link default), Backups (Download backup, Restore from file with Merge or Replace everything, snapshot frequency, how many to keep, Take a snapshot now, Restore a snapshot), AI assist (API key box with hold-to-show, Save key, Test key, Remove key, on/off, model, effort), Services & costs (a list of 10 outside services with cost notes and a link to the setup guide; all but AI say they connect in a later phase).
  - **Look options page (`preview/looks.html`):** a stand-alone Phase 0 page that shows three looks (A, B, C) with a Light mode button, jump links, a "Simulate saving" button per look, and a live contrast table. It is not linked from the app. Its Publish / Preview / Cancel buttons are only samples of the button style and do nothing.
  - **Inside Core 83:** Core 83 opens `core-43/index.html` in a frame and sets the shared theme key first, so both use the same light/dark choice.
- **On a phone:** the side rail is replaced by a bottom tab bar; grids drop to one column; dialogs slide up as sheets; the workspace shows either the editor or the preview with an Edit / Preview switch; small buttons grow to 44px on touch screens; the signature pad and the section drag grip use pointer events and block page scrolling while in use.
- **On a desktop:** side rail (icons only under 1100px wide), editor and preview side by side from 1250px wide, hover states, keyboard shortcuts for undo and redo, arrow keys on the drag grip, a skip link.
- **What it saves:**
  - localStorage `core43-theme`: `dark`, `light` or `system` (shared with Core 83).
  - sessionStorage `core43-lead-filters`: the Leads list filters, for this browser tab only.
  - IndexedDB database `core43` with stores `kv` (keys `settings`, `profile`, `packagesSeeded`, `lastExportAt`, `secrets`), `packages`, `projects`, `kits`, `assets` (pictures), `snapshots` (automatic backups) and `leads`.
  - The AI key stays on the device and is left out of backups and snapshots.
  - Files it downloads: site .html, site .zip, project .json, project .csv, kit .json, leads .csv, .ics calendar files, full backup .json.
  - A service worker cache named `core43-v2-phase2` holds the app's own files for offline use.
- **Needs from the internet:**
  - Nothing to run. Fonts, icons and all scripts are in the folder; after the first load the service worker serves the app offline.
  - Optional: the Anthropic (Claude) API, only when Lane saves his own key in Settings; the Claude library is a local file loaded on demand. With no key or no connection the AI buttons use built-in templates or show an error message.
  - Optional: Google Calendar link (opens a web page), the "Setup guide and costs" links (GitHub page for `SERVICES.md`).
  - Built client sites can hold a Google Maps frame, a YouTube or Vimeo video and outside links; these need a connection for the site's visitor, not for the app.
  - `preview/looks.html` loads its fonts from Google Fonts; with no connection it still works with the device's own fonts.
- **Notes file:** `core-43/PROGRESS.md`, `PLAN.md`, `SPEC.md`, `SERVICES.md`.
  - PROGRESS.md says Phases 0, 1 and 2 are done ("Phase 2 pending review fixes") and it is waiting on Lane's logo file (the emblem is a stand-in).
  - Next by the notes: Phase 3 Editor ("Ask Lane the Phase 3 question first"). The code in the repo already holds Phase 3 parts (pages tab, drag to reorder, tap to edit, undo/redo, custom HTML and CSS, zip export), so PROGRESS.md is behind the code.
  - Still to do by PLAN.md: the rest of Phase 3 (per-element overrides, nav editor) and Phase 4 (store, cart, booking, blog, sitemap, Google Business helper), Phase 5 selling (pitch deck, proposals, more file types to import), Phase 6 backend and own web address, Phase 7 publishing, Phase 8 chat and follow-up, Phase 9 contracts and billing, Phase 10 client login, Phase 11 reviews, reports and analytics (ask Lane the analytics question first), Phase 12 API and backups, Phase 13 polish.
  - Known issues in the notes: the bundled leads CSV is a copy of the research file and must be re-copied if the research changes; imported projects drop custom CSS and the form address on purpose; GitHub Pages status was not checked.
- **Tour:** no.

## Core 83 Vitals

- **Path:** `Core-83-Vitals.html`
- **What it is:** a one-screen energy board that shows Lane's own energy next to Core 83's energy (83 units a day) on a drawing of a body, and keeps a log of the programs that ran.
- **What it does:**
  - **Header:** the title, "First session" or "Last session … ago", a line that says "Saved on this device" or "Synced to your account", and a STANDBY / LIVE badge (LIVE while a program is running).
  - **Body // Node map:** a canvas drawing of a human figure. The fill height is your energy. The ring of 83 ticks on the chest is the core energy. Eight small nodes (Crown, Brow, Temple, Throat, Gut, Right hand, Left hand, Feet) stand for the eight programs. A node lights up when its program ran since the last check, and spins with dots moving to the chest while it runs. A legend sits under it. The drawing is not tappable.
  - **Core energy:** a big number out of 83, the same number as seven binary boxes (64 32 16 8 4 2 1) and a 7-digit binary string, a bar, and a line saying how long until full. It refills 1 unit every 17 min 21 s. It turns orange under 13.
  - **Your energy:** a big number out of 83 with the same binary boxes, a slider "Set your level" (0 to 83), a text box "One line on how you feel" (80 letters at most), and a "Check in" button that saves the level, the time and the note.
  - **Programs:** eight rows, each with a name, a body spot, a cost and a "Run" button: Research Swarm (21), Predictions (13), Memory Recap (3), Cortana's Daily Brief (8), Vault Check (5), E's Office (8), Build CMD (3), Your Next Actions (2). Run takes the cost off the core energy, shows "Running" for 2.6 seconds, then writes the run to the log. The button is off when there is not enough core energy. The programs do not open or start anything else; the page only counts energy.
  - **Since last check:** three numbers (Runs, Spent, Refilled), a list of runs since the last check (time, name, who ran it, a note if it has one, cost), a count of all runs ever, and a "Mark all seen" button that clears the list and starts a new "since" time.
  - A small message pops up at the bottom after each action.
  - The numbers redraw every 30 seconds.
- **On a phone:** the body map goes on top and the meters, programs and log stack under it in one column (under 860 px wide; the two meters stack under 520 px). Everything works by tap; the slider drags by finger. It keeps clear of the notch and home bar.
- **On a desktop:** body map on the left, meters, programs and log on the right. Mouse clicks and the slider. No key shortcuts.
- **What it saves:**
  - localStorage `core83-vitals-v1`: one record with the core energy and when it was last worked out, the "seen" time, the last time the page was opened, the last 300 runs (program, cost, time, who), your last check-in (level, time, note) and the last 60 check-ins.
  - Inside a Claude artifact only: the same record is also kept in the artifact's database at `core83/vitals`, so it follows the account. When the cloud copy exists it replaces the copy on the device. Opened from the apps page there is no Claude database, so it stays on the device.
- **Needs from the internet:** Google Fonts (Michroma, JetBrains Mono, Instrument Sans). With no connection the page uses the device's own fonts and everything still works. The cloud copy needs Claude; without it the page says "Saved on this device".
- **Notes file:** none.
- **Tour:** no.

## Prism Byte

- **Path:** `Apex-Prism.html`
- **What it is:** two pyramid puzzle games in one file: Apex Prism (a three-sided pyramid of black and white stones) and Byte Pyramid (a four-sided pyramid of 20 bits that reads as a base-12 number and a character).
- **What it does:**
  - **Two sections, one shown at a time.** The page opens on Apex Prism. "Byte Pyramid ▶" opens the Byte Pyramid section; "◀ Apex Prism" goes back. Each switch scrolls to the top. The tab title is "Prism Byte".
  - **Apex Prism, the pyramid:** a 3D pyramid drawn on a canvas, with rings of 5, 4, 3 and 2 stones per side (42 stones) and a point (the apex). Drag a ring sideways to slide its stones around; drag the background to turn the view; tap for the tap modes.
  - **Apex mode, Beat the clock:** each ring has a hidden pattern. Slide the top ring until every stone is right, then it locks and the next ring down opens. Crack all four before the time runs out (Easy 3:00, Medium 2:00, Hard 1:15).
  - **Apex mode, Turn mode:** the same game with a turn limit and no clock (Easy 40, Medium 28, Hard 18).
  - **Apex mode, Memory Flash:** the whole pattern shows for a few seconds, then every ring spins away. Slide the rings back from memory within a move limit. Each round shows it for less time. The best round is saved.
  - **Apex mode, Flip:** tap a stone to flip it and the stones touching it. Make all 42 stones one color. Shows par, taps, a black and white count, and "Restart this puzzle".
  - **Apex mode, Calm:** a small pyramid (two rings and the point). Every tap flips everything, with a soft tone. Has a "Sound on / off" button.
  - **Pattern buttons (clock and turn modes):** "Hidden cipher" (random hidden pattern) or "Alternating" (a checker pattern shown on the map).
  - **Difficulty buttons:** Easy, Medium, Hard (hidden in Calm).
  - **New game, Reset view, Auto-spin on/off.**
  - **Side cards (shown by mode):** OPEN RING (how many stones are right, "◀ Slide" and "Slide ▶" buttons); ROUND (Memory Flash round, best, time bar); FLIP; CALM; BLACK vs WHITE (points per move for each color; each slide scores stones moved × steps × ring rating); THE PATTERN (a flat map of the apex and rings, with "?" until a ring is cracked); THE APEX ("Call black" / "Call white" to guess which color wins the apex; the leader takes it when the bottom ring locks, a tie splits it).
  - **Chips at the top:** state (READY, PLAYING, CRACKED, GAME OVER and so on), time, and moves or turns. A message box under the cards says what just happened. A yellow banner pops up on win or loss.
  - **Byte Pyramid, the pyramid:** four sides. The bottom ring has 12 squares (three colored groups of 4 = three base-12 digits). The middle ring has 8 squares (one byte, read in ASCII and in EBCDIC). Black = 1, white = 0. A dot and "START" mark where reading begins. The point lights gold when both rings are right.
  - **Byte mode, Challenge:** 8 rounds. The right bits are already on the rings but rotated. Slide each ring until it reads the target number and character. A ring that reads right locks green. Timed; the best total time is saved. "Hidden key" shows only how many bits are right; "Open key" shows the targets.
  - **Byte mode, Free play:** tap squares to flip bits, slide rings, watch the readings. "Clear bits" sets all to white. The point lights when all three digits are valid and the byte is a printable character in both codes.
  - **Byte mode, Tap It:** follow calls against a draining clock: TAP IT (hit the glowing square), SLIDE IT (drag the glowing ring), SPIN IT (turn the named face to the front). Hits add time, wrong moves cost time.
  - **Byte mode, Bit Echo:** squares light up with tones; tap them back in order. One more each round. One wrong tap ends it.
  - **Byte mode, Byte Rush:** build the asked number or character by tapping squares (sliding helps). Each one built adds time.
  - **Byte mode, Bit Storm:** squares turn black on their own, faster and faster. Tap them back to white before a whole ring is black.
  - **Byte buttons:** six mode buttons, Hidden key / Open key (Challenge only), Live reading on / Off (hard), ◀ Apex Prism, New game, Clear bits (Free play only), Reset view, Sound on / off, and Start / Restart / Play again on the game card (the four arcade modes).
  - **Byte side cards:** the game card (name, best, score, meter, Start); TARGET; BOTTOM RING • BASE 12 (bits, weights, digits, value in base 10); MIDDLE RING • ONE BYTE (bits, hex, decimal, ASCII, EBCDIC); HOW IT READS (the rules).
- **On a phone:** the pyramid sits on top and the cards stack under it. Everything works by touch: drag a ring, drag the background to turn, tap squares. The pyramid area does not scroll the page under a finger (on purpose), so scroll from the header, bar or cards. "Hover to preview" in Flip is desktop only. Buttons wrap onto more lines.
- **On a desktop:** from 1000 px wide the cards sit in a column to the right of the pyramid. Mouse drag and click do the same as touch; hovering shows which ring or stone will be used. No key shortcuts (buttons can be reached with Tab and pressed with Enter or Space, the pyramids need a pointer).
- **What it saves:** localStorage, all numbers:
  - `apexMemBest`: best round reached in Memory Flash.
  - `bytePyrBest`: best total time in seconds for the 8 Challenge rounds.
  - `bytePyr_tapit`, `bytePyr_echo`, `bytePyr_rush`, `bytePyr_storm`: best score in each arcade game.
  - Mode, difficulty, sound and view are not saved.
- **Needs from the internet:** nothing. No outside files, fonts or data. Works fully offline. Sounds are made in the browser.
- **Notes file:** `apex-prism/CHANGELOG.md`. It is a history, with no to-do list: how Apex Prism and Byte Pyramid were merged on 2026-12-17, the new name Prism Byte, and where the editable solo copies and locked originals are. It notes that Core 83's own bar still says "APEX PRISM" (that text is in `Core-83.html`).
- **Tour:** no. Each mode has a hint line under the pyramid and a message box, but there is no step-by-step tour.

## Prism Byte (the copy Core 83 opens)

- **Path:** `apex-prism/index.html`
- **What it is:** the same file as `Apex-Prism.html`, byte for byte (checked with `cmp`): Apex Prism and Byte Pyramid, two pyramid puzzle games in one file. This copy is the one Core 83 shows as its opening screen.
- **What it does:**
  - Everything `Apex-Prism.html` does. See the Prism Byte description: the Apex Prism section (Beat the clock, Turn mode, Memory Flash, Flip, Calm; Hidden cipher / Alternating; Easy / Medium / Hard; New game, Reset view, Auto-spin; the ring, score, pattern and apex cards) and the Byte Pyramid section (Challenge, Free play, Tap It, Bit Echo, Byte Rush, Bit Storm; Hidden / Open key; Live reading on / off; New game, Clear bits, Reset view, Sound), with "Byte Pyramid ▶" and "◀ Apex Prism" to switch.
  - **How Core 83 opens it** (`Core-83.html` lines 1446 to 1448 and 11719 to 11737): Core 83 has a full-screen black cover holding a bar and a frame. The frame loads `apex-prism/index.html`. The bar says "APEX PRISM" and has one button, "Open Core 83 →". While the cover is up, the rest of Core 83 is switched off behind it (cannot be clicked or tabbed to) and the page behind does not scroll. Core 83 puts the focus in the frame after a moment. Core 83's opening briefing waits until the cover is closed.
  - **"Open Core 83 →"** hides the cover and switches Core 83 back on. The frame is hidden, not removed or reloaded. There is no button in Core 83 to bring the game back without reloading Core 83.
  - **Inside the frame the game behaves the same as on its own.** The game sends no messages to Core 83 and reads nothing from it: there is no `postMessage`, no use of the parent window, no links and no key handling in the file. Core 83 sends nothing in. The only differences come from the frame itself: the game gets the frame's size (the screen minus Core 83's bar), and "scroll to top" on a section switch scrolls the frame, not Core 83.
- **On a phone:** as `Apex-Prism.html`. Inside Core 83 the bar at the top takes a little height and keeps clear of the notch.
- **On a desktop:** as `Apex-Prism.html`.
- **What it saves:** the same six localStorage keys as `Apex-Prism.html`: `apexMemBest`, `bytePyrBest`, `bytePyr_tapit`, `bytePyr_echo`, `bytePyr_rush`, `bytePyr_storm`. On the apps site both copies and the frame share one storage, so bests carry over between them. Every read and write is inside try/catch, so if a frame blocks storage the game still runs and just does not keep bests.
- **Needs from the internet:** nothing. Works offline.
- **Notes file:** `apex-prism/CHANGELOG.md` (same folder). A history with no to-do list. It says this copy must stay identical to `Apex-Prism.html`.
- **Tour:** no.

## Apex Prism (solo copy)

- **Path:** `Apex-Prism-solo.html`
- **What it is:** Apex Prism on its own, as it was before Byte Pyramid was merged in: a puzzle game on a three-sided pyramid of black and white stones. It is the editable solo copy; it is byte for byte the same as the locked original `apex-prism/originals/Apex-Prism-original-2026-12-17.html` (checked with `cmp`).
- **What it does:**
  - **The pyramid:** a 3D pyramid drawn on a canvas, with rings of 5, 4, 3 and 2 stones per side (42 stones) and a point (the apex). Drag a ring sideways to slide its stones around; drag the background to turn the view; tap for the tap modes.
  - **Beat the clock:** each ring has a hidden pattern. Slide the top ring until every stone is right, then it locks and the next ring down opens. Crack all four before the time runs out (Easy 3:00, Medium 2:00, Hard 1:15).
  - **Turn mode:** the same game with a turn limit and no clock (Easy 40, Medium 28, Hard 18).
  - **Memory Flash:** the whole pattern shows for a few seconds, then every ring spins away. Slide the rings back from memory within a move limit. Each round shows it for less time. The best round is saved.
  - **Flip:** tap a stone to flip it and the stones touching it. Make all 42 stones one color. Shows par, taps, a black and white count, and "Restart this puzzle".
  - **Calm:** a small pyramid (two rings and the point). Every tap flips everything, with a soft tone. Has a "Sound on / off" button.
  - **Pattern buttons (clock and turn modes):** "Hidden cipher" (random hidden pattern) or "Alternating" (a checker pattern shown on the map).
  - **Difficulty buttons:** Easy, Medium, Hard (hidden in Calm).
  - **New game, Reset view, Auto-spin on/off.**
  - **Side cards (shown by mode):** OPEN RING (how many stones are right, "◀ Slide" and "Slide ▶"); ROUND (Memory Flash round, best, time bar); FLIP; CALM; BLACK vs WHITE (points per move for each color); THE PATTERN (a flat map of the apex and rings, "?" until a ring is cracked); THE APEX ("Call black" / "Call white" to guess which color wins the apex).
  - **Chips at the top:** state, time, and moves or turns. A message box says what just happened. A yellow banner pops up on win or loss.
  - There is no "Byte Pyramid ▶" button and no Byte Pyramid section in this copy. The tab title is "Apex Prism".
- **On a phone:** the pyramid sits on top and the cards stack under it. Everything works by touch. The pyramid area does not scroll the page under a finger (on purpose). "Hover to preview" in Flip is desktop only.
- **On a desktop:** from 1000 px wide the cards sit in a column to the right of the pyramid. Mouse drag and click; hovering shows which ring or stone will be used. No key shortcuts.
- **What it saves:** localStorage `apexMemBest`: the best round reached in Memory Flash (a number). The same key Prism Byte uses, so the best is shared. Nothing else is saved.
- **Needs from the internet:** nothing. Works offline.
- **Notes file:** `apex-prism/CHANGELOG.md` covers it: this file is the editable copy of the solo game "exactly as it was before the merge", it has no home page button, and the files in `apex-prism/originals/` are locked backups. No to-do list.
- **Tour:** no. A hint line and a message box only.

## Burn-Out (installable)

- **Path:** `burn-out-pwa/` (entry `burn-out-pwa/index.html`)
- **What it is:** the Burn-Out night-time road crossing game, in a folder with the extra files that let a phone or computer install it like an app and open it with no internet.
- **What it does:**
  - The game code is the same as the root file `Burn-Out.html`, line for line. This copy adds the install parts only.
  - **Start screen:** the rules (4 lines), a colour legend (road, median, rail; hidden on short screens), a DRIVER NAME box, MODE buttons (ENDLESS, CHALLENGE, GAS TANK), DIFFICULTY buttons (EASY, NORMAL, HARD), an info box that explains the chosen mode and shows the best score, START ENGINE, SCOREBOARD, and CONTROLS (desktop only).
  - **INSTALL AS APP button:** hidden until the browser says the game can be installed (Chrome and Edge). Pressing it opens the browser's own install box. It hides again after installing.
  - **Play:** hop a yellow car forward one lane at a time across roads with moving cars, SUVs, vans, buses and "Williamson Freight" trucks. Rail rows flash red, ring a bell, then a freight train passes. Grass rows are safe and hold cones, barriers, trees and fuel cans. The street goes on forever left and right. A tow truck creeps up from behind and ends the run if it catches the car.
  - **Zones:** the name changes with distance: Surface St, Downtown (40), Interchange (100), I-85 Corridor (180), No Man's Land (280).
  - **ENDLESS mode:** go as far as you can.
  - **CHALLENGE mode:** 11 goals done in order (cross 15 lanes, collect 3 fuel cans, cross 2 train tracks, and so on up to "Reach zone 4"). Two goals must be done on Hard. The goal and its progress show in the middle of the top bar.
  - **GAS TANK mode:** every hop burns gas and the tank drains slowly. Fuel cans refill it. An empty tank ends the run. A gas gauge shows in the middle of the top bar and turns red under 25%.
  - **Specials (rare pickups, one runs at a time):** Nitro Can (3 fast hops, one direction only), Spare Tank (+55% gas, Gas Tank mode only), Radar Ping (shows open gaps in the next 5 lanes), Slow-Mo (everything at half speed for 4 seconds), Tow Cable (pushes the tow truck back 4 rows), Ghost Plates (cars pass through for 2 hops, trains still hit), Jackpot (+25 score), Big Tank (Gas Tank mode, once per run, tank holds 50% more). A pill under the top bar shows the running special and how much is left.
  - **Top bar:** SCORE and BEST, FUEL CANS, and the zone with the block number east or west of centre.
  - **SOUND ON / SOUND OFF button:** turns the beeps and crash sound on and off.
  - **Game over screen:** a title and reason for the crash (it names the vehicle, its speed and lane), notes (new best, specials, scoreboard place, challenge progress), score, fuel and best, RUN IT BACK, MENU, SCOREBOARD.
  - **Pause screen:** RESUME, RESTART, MENU. The game also pauses by itself when the tab or app is hidden.
  - **Scoreboard screen:** top 10 runs for each mode and difficulty (tabs for both), the driver's totals (runs, fuel cans, specials, challenges done, best here), BACK.
  - **Controls screen (desktop):** two key boxes for each of 6 actions (Forward, Back, Left, Right, Pause, Restart). Click a box, press a key. Esc cancels, Delete clears. If the key was used by another action the two swap and a warning shows. RESET TO DEFAULT and DONE.
  - **Service worker (`sw.js`):** keeps a copy of the page, the icons, the manifest and the Google fonts on the device. The page is fetched fresh when online and the saved copy is used when offline.
  - **`serve.ps1`:** a tiny local web server (port 8765) so the game can be installed from this computer. Read only here, not run.
- **On a phone:** four round buttons at the bottom: forward and back under the left thumb, left and right under the right thumb. Press once for one hop, hold to keep hopping. Swiping on the road also moves the car (a plain tap on the road does nothing). A PAUSE button and the sound button sit under the top bar. The CONTROLS button is hidden. Add to Home screen / Install app works from the https address.
- **On a desktop:** keyboard only. Arrows or WASD to hop, Space also hops forward, P or Esc to pause, R to restart, Enter or Space to start, retry and resume. All 6 actions can be re-mapped. The on-screen D-pad is in the page but is never shown (on purpose).
- **What it saves:** localStorage, the same keys as `Burn-Out.html` (so on the live site the two copies share one profile and scoreboard):
  - `burnout-profile`: driver name, chosen mode and difficulty, best score for each mode and difficulty, total fuel cans, total runs, challenge number reached, total specials.
  - `burnout-scores`: the top 10 runs for each mode and difficulty (name, score, cans, specials, time).
  - `burnout-keys`: the keyboard layout.
  - `crosstown-best`: the old best-score key from an earlier version; read once at start and kept up to date for Endless on Normal.
  - The service worker also keeps a cache named `burn-out-v1` (page, manifest, 5 icons, fonts).
- **Needs from the internet:** Google Fonts only (Fredoka and Nunito). With no connection the game still runs and uses the device's own rounded or plain font; once the app has been opened online the service worker keeps the fonts for offline use. No other library, API or data.
- **Notes file:** `burn-out-pwa/README.md`. It lists what each file is for and how to install (run `serve.ps1`, or upload the folder to an https host). It has no to-do list.
- **Tour:** no. The start screen shows four rule lines and each mode has a short info box, but there is no step-by-step tour.

## Oil Wheel (installable)

- **Path:** `oil-wheel-pwa/` (entry `oil-wheel-pwa/index.html`)
- **What it is:** a tilt toy and game where you flip the phone to pour blue lava-lamp oil through a paddle wheel and try to keep the wheel spinning as long as you can, in a folder with the extra files that let a phone install it like an app and open it with no internet.
- **What it does:**
  - **The picture:** a purple plate with two glass tanks (TANK A at the top, TANK B at the bottom), a paddle wheel next to Tank A, and a long zig-zag tube between the tanks. 150 oil droplets are drawn as soft blue blobs. The oil floats up, away from gravity, so turning the phone over sends it through the wheel and the tube to the other tank.
  - **A run:** the first flip starts a run. The oil pushes the paddles and the wheel coasts on after the oil has passed. The timer only counts while the wheel is turning. The run ends when the wheel has stopped for 3 seconds with the oil arrived (or stuck). Flipping again starts a new run.
  - **HEAT:** the oil starts cold: thick, slow and in big blobs. Each droplet that passes the wheel warms it a little. Warm oil is thinner, breaks into smaller blobs and rises faster, and the wheel coasts longer. Left alone, the oil slowly cools.
  - **Flip timing:** each flip is judged by how much oil had arrived: PERFECT FLIP (90% arrived, within 4 seconds) adds the most heat, then GOOD, LATE and EARLY. A short message shows the result and the heat.
  - **Top bar (6 readouts):** SPIN TIME, RPM, POWER (with a small bar), HEAT, ENERGY, REVS.
  - **TILT status chip:** shows "TILT: LIVE" when the motion sensor is sending, or "TILT: tap to enable". Tapping it asks for sensor permission; if no signal comes within 1.5 seconds it opens the "NO TILT SIGNAL" help card.
  - **Flip ↻ button:** turns the whole tank upside down on screen (for when there is no sensor). It hides itself while the sensor is live.
  - **Scores button:** opens the SCOREBOARD card with the 25 longest runs (time, energy, revolutions, date). Close shuts it. Clear needs two taps and then empties the list.
  - **Reset button:** stops the run, stops the wheel, cools the oil and puts all the oil back in the tank it floats to.
  - **Start card:** explains the game in three short paragraphs, shows whether the motion sensor is connected, and has "Got it" (closes the card, asks for sensor permission, tries to lock the screen upright) and "Install app".
  - **Install app button:** hidden until the browser says the app can be installed (Chrome). Tapping it opens the browser's install box.
  - **RUN OVER card:** the run's time and rank, energy, revolutions, peak RPM, perfect flips, the 5 longest runs, and Close.
  - **NO TILT SIGNAL card:** says the sensor is not reaching the page, to open the app from an https address, and that the Flip button still works. OK closes it.
  - **The readouts turn around** by themselves when the phone is upside down, so they can still be read.
  - **Compared with the root file `oil-wheel.html`:** same game and same saved scores. This copy adds the install parts, the laptop keys, a tilt reading taken from the accelerometer first (so a sideways roll stays smooth and a shake makes the oil slosh), and a portrait lock.
  - **Service worker (`sw.js`):** keeps a copy of the page, the manifest and the icons on the device. The page is fetched fresh when online and the saved copy is used when offline.
  - **`serve.ps1`:** a tiny local web server (port 8766) for testing on this computer. Read only here, not run.
- **On a phone:** hold it upright and turn it upside down to pour the oil. It uses the phone's motion sensor (accelerometer first, the angle sensor as a backup). Shaking makes the oil slosh. The four bottom controls are tapped. There are no swipe or pinch gestures. The app asks the phone to keep the screen awake during a run. Installed, it runs full screen and stays upright (portrait).
- **On a desktop:** no tilt sensor, so use the Flip ↻ button or the keys Space, F, Up arrow or Down arrow to flip. R resets. The other buttons are clicked.
- **What it saves:** localStorage key `oilwheel.scores.v1`: the 25 longest runs (spin time, energy, revolutions, peak RPM, flips, perfect flips, date). The root file `oil-wheel.html` uses the same key, so on the live site the two copies share one scoreboard. The service worker also keeps a cache named `oil-wheel-v1` (page, manifest, 5 icons).
- **Needs from the internet:** nothing. No library, font, API or data is loaded. The tilt sensor only works when the page comes from an https address (or localhost); from a plain file the Flip button and keys still work.
- **Notes file:** `oil-wheel-pwa/README.md`. It lists what each file is for, the controls, and how to put the folder online. It has no to-do list.
- **Tour:** no. The start card explains the game in words, but there is no step-by-step tour.

## Star Atlas (installable)

- **Path:** `star-atlas-pwa/` (entry `star-atlas-pwa/index.html`, with `sw.js`, `manifest.webmanifest`, 5 icon pictures, `README.md`, `HOW-TO-USE.md`)
- **What it is:** a star atlas that shows the real sky for a place and a time, follows the phone when you hold it up, and lets you draw and name your own constellations.
- **What it does:**
  - **Welcome screen** (first open only): "Allow and begin" asks for motion and location, then starts the tour. "Not now, pick a city instead" opens the Sky tab.
  - **Sky drawing:** 10,109 real stars (HYG catalogue) in their real colours, the Milky Way in 5 shades, the Sun, the Moon at its true phase, 7 planets, 140 deep-sky objects, 13 meteor showers with shooting stars near a peak, a horizon with compass letters, and an optional grid.
  - **Top strip:** the place name, latitude, longitude, date, time and (in Looking view) the direction and height you are aimed at.
  - **Three views (top right):** Looking (the patch of sky in front of you), Whole sky (the full dome as one round chart), Star map (roam the whole sphere).
  - **Round target button (bottom right):** turns phone tracking on and off. With it on, the view follows where the phone points.
  - **Padlock button:** shows only while tracking. Freezes your aim; the sky keeps turning.
  - **Tap anything:** a card at the bottom names the star, planet or deep-sky object, its brightness, which way to turn, and how far up or down it is. Arrows step through things that sit close together. The X closes it.
  - **See through the Earth:** things below the horizon are still drawn, dimmed. With "Draw the Earth" on, real coastlines are drawn under your feet, a "straight down" label names the nearest of 125 places, and a small globe (bottom left) shows where you stand, day and night, and which way you point.
  - **Sky tab:** Use my location; Point the phone at the sky; 11 place chips; latitude and longitude boxes; date, time and year boxes (negative year for BC); Now; time flow (Live, Frozen, 10 min/s, 1 hr/s, 1 day/s, 1 month/s); the walkthrough button; Steadiness (Locked, Balanced, Quick); "Let the compass correct drift"; "Correct for magnetic declination" (shows the local value); "Align on a bright object" (put the crosshair on something you can see and tap its name); "Clear manual alignment" (only when one is set); the 5 nearest meteor showers, each with a Go button that jumps to its peak night.
  - **Cultures tab:** 20 sky cultures (1,378 figures in all), a switch for the historical figures, a switch for your own, and for 12 of the cultures a button that sets the sky to that culture's era.
  - **Draw tab:** tap star to star to pull lines, then "Name it". The figure is tied to those stars.
  - **Layers tab:** a faintest-star slider (magnitude 2 to 6.6) and 10 switches: Milky Way; Sun, Moon and planets; Draw the Earth; See through the Earth; Deep sky; Meteor showers; Names; Horizon and compass; Coordinate grid; Red light (turns the whole app red to keep night vision).
  - **Gallery tab:** your saved constellations with Publish and Delete, a name box to sign your work, and a gallery list with "Add to my sky". No gallery server is connected (the two settings are blank), so "publish" keeps the figure on this device only, and the app says so.
  - **Native bridge:** `window.__skyNative` lets a phone-app shell feed in the aim. Nothing in this folder uses it.
- **On a phone:** drag with one finger to look around (dragging turns tracking off), pinch with two fingers to zoom, tap to identify. Uses the motion sensors and compass (asks first on iPhone), GPS for the location, and a short vibration on taps. No camera. Installs to the home screen and then opens full screen. Needs HTTPS for the sensors.
- **On a desktop:** drag with the mouse, mouse wheel to zoom, click to identify. Keys: `+` or `=` zoom in, `-` zoom out, `Esc` closes the panel, the card and drawing. On wide screens the card and the tour box sit at the right.
- **What it saves:** in localStorage (or in Claude artifact storage when the page runs inside a Claude artifact):
  - `atlas:mine`: your constellations (name, the star pairs, when made, who it came from, published or not).
  - `atlas:prefs`: 23 settings (place, culture, faintest star, the layer switches, red light, view, alignment, steadiness and so on). The "My constellations" switch is not among them.
  - `atlas:author`: the name you sign with.
  - `atlas:seen`: "1" once the welcome screen has been passed.
  - `atlas:tour`: "1" once the tour has been finished or skipped.
  - `gal:<time>-<random>`: one entry per figure you published on this device.
  - The service worker keeps an offline copy of the app in the cache `star-atlas-v7`.
- **Needs from the internet:**
  - Google Fonts (Spectral and Barlow Semi Condensed), loaded without blocking. With no connection the app uses the device's own fonts; after one online visit the service worker keeps the fonts.
  - Supabase for a shared gallery, only if the two blank settings on line 313 are filled in. They are blank, so nothing is sent.
  - Nothing else. The stars, the cultures, the coastlines and the magnetic model are all inside `index.html`. After the first online visit the whole app opens with no connection.
- **Notes file:** `star-atlas-pwa/README.md` and `star-atlas-pwa/HOW-TO-USE.md`.
  - README, still to do: connect Supabase if the gallery should be shared (and add rate limits or moderation first); refresh the magnetic model (WMM2020, valid to 2025, now stretched); "add a visible credits screen before you ship" (the app has no credits screen); read the data licences before selling (some are share-alike).
  - HOW-TO-USE is the user guide in writing. It lists nothing still to do.
- **Tour:** yes. A 7-step guided walkthrough with a spotlight on the real control and a text box with dots, Skip and Next/Done. It runs once on first launch and can be replayed from Sky, "How this works, short walkthrough".

## Idea Verdict

- **Path:** `Idea-Verdict.html`
- **What it is:** a one-page form that takes a product idea and gives back a "go, pivot or pass" verdict with a buyer profile, shown behind a $9 unlock button that is free in this build.
- **What it does:**
  - **Screen 1, "File your idea":** a form with the idea name, a one or two sentence description, a category (9 choices), your price in dollars, your guess at who buys it, where you will sell (4 tick chips: own website, marketplace, social media, in person), how far along you are (3 choices), launch budget (3 choices), an email box, and the button "Get my verdict". A name and a price above zero are required; a missing one shows a red line and puts the cursor in that box.
  - **How the verdict is made:** all of it is worked out inside the page. Each category has a fixed set of built-in figures (age, income, gender, where buyers live, where they shop, usual price range, demand, competition, a buyer type). The code comment on line 303 calls them "illustrative figures for a demo engine, not live market data". The figures are nudged a few points by a number made from the name, category and price, so the same entry always gives the same answer. Four scores (demand, room to compete, price fit, reach) are mixed into one score out of 100: 68 or more is GO, 50 to 67 is PIVOT, under 50 is PASS.
  - **Screen 2, the docket:** the idea name, a case number, a box that says "Verdict sealed", one free line (the strongest age group and its share), and then the full report, blurred, with the words "Sealed, unlock to read" on top: scorecard, your real buyer, age, household income, gender split, where they live, where they shop, price fit with a small scale, risks, next moves.
  - **The paywall:** a dark bar that stays at the bottom of the screen. It shows "$9" with "$29" crossed out, "One-time", and the button "Unlock verdict". Under it: "Demo mode: unlocking is free here. Connect a payment link to charge for real."
  - **What "Unlock verdict" really does:** it takes the blur off, stamps GO, PIVOT or PASS in the box with a short slam animation, and hides the price bar and the demo line. Nothing else. No payment page opens, no card is asked for, no money moves. There is no payment code and no payment link anywhere in the file.
  - **What "demo mode" means:** only that sentence on the page. There is no switch for it in the code. The page has one way of working, and that way is free.
  - **The lock is only a blur:** the full report is already written into the page before the button is tapped.
  - **The email box:** labelled "Email for your verdict copy". No script reads it. It is not sent, not saved and not shown again. No copy of the verdict is emailed.
  - **The description box:** it is read when the form is sent, then not used for anything.
  - **"File another idea":** goes back to an empty form.
- **On a phone:** the page is one column; the paired boxes stack under 620 px; the price bar sticks to the bottom; everything works by tap. No gestures and no sensors.
- **On a desktop:** the same page, at most 760 px wide. Tab and Enter work as in any form. No key shortcuts. Follows the computer's dark or light setting.
- **What it saves:** nothing. No localStorage, no file, no cookie. A reload clears everything.
- **Needs from the internet:** Google Fonts (Big Shoulders Display and Source Serif 4). With no connection the page still works and uses the device's own fonts. Nothing is sent anywhere.
- **Notes file:** none.
- **Tour:** no.

## Gift Box Unblocker

- **Path:** `Gift-Box-Unblocker.html`
- **What it is:** a Facebook post idea maker: open a gift box to get a post idea, spin a wheel to pick its mood ("vibe"), and get a ready brief, then log how the post did so later ideas lean toward what worked.
- **What it does:**
  - **Sound on / Sound off** (top right): turns the beeps on and off. The choice is kept.
  - **Three main tabs:** Create, Week plan, Results. Results shows a small red count of posts older than 20 hours that still have no views typed in.
  - **Create tab, left side:**
    - "Your niche" text box, plus 7 quick niche chips (AI art & animation, Local business, Food, Fitness, Comedy, DIY & crafts, Fishing & outdoors).
    - "Post type" chips: Surprise me, Reel, Photo post, Text post, Carousel.
    - "Coming up" chips: up to 5 holidays in the next 60 days, worked out from the calendar (24 US holidays and dates, Easter included). Tap one to build the next box around it; tap again to clear it.
    - The gift box picture and the "Open a box" button: both open a box. The box shakes, opens with confetti and a beep, and an idea card shows the format, the source ("Built-in", "Live trends" or "Week plan"), the holiday if one was picked, a "Tuned to your results" tag when learning is on, the trend name, the angle and why it works now.
    - The vibe wheel (8 slices): it spins by itself after a box opens. Tapping the wheel or "Spin again" spins it again. "New vibes" swaps the 8 words for 8 new ones and spins. "Two-vibe combo" switch makes it spin twice and blend two vibes.
    - "Saved ideas" list (shown once something is saved): each has Copy and Delete.
  - **Create tab, right side (the brief):** the title reads "Create a/an <vibe> <trend> <format>". Four small tabs:
    - **Brief:** Hook, What to make, Caption, On-screen text, Comment starter, Why it gets views, Hashtags. Copy buttons on Hook, Caption, On-screen text, Comment starter and Hashtags. Buttons: "I posted this" (logs it into Results), "Copy brief", "Save idea", and "Stop" (only while the AI is writing). A "Remix this brief" box with 6 quick chips (Funnier, Shorter, More emotional, Make it a series, More shareable, Simpler to film), a free text box (Enter works), "Remix" and "Undo remix". Remix shows only when the AI is there.
    - **Hooks:** "Get 3 hooks" gives three openers, one marked strongest. Each has "Use this hook" (swaps it into the brief) and Copy.
    - **AI shots:** an optional "Your AI tool" box and a Frame drop-down (9:16, 4:5, 1:1, 16:9). "Write shot prompts" turns the brief into shot-by-shot prompts with one shared style line, each with Copy, plus "Copy all prompts".
    - **Preview:** a pretend Facebook post with a "Page name" box, the caption and a cover picture drawn by the app (1080 wide; tall for Reels, square for text posts). "Download cover" shows only when the host offers downloads.
  - **Week plan tab:** "Plan my week" makes 7 day cards (date, format, vibe, trend, idea, why). Each card has "Make this one", which loads it into Create and writes its brief. "Copy plan" copies all seven. The plan is kept and marked when it is over a week old.
  - **Results tab:** each logged post has four number boxes (Views, Reactions, Comments, Shares) and Delete (asks first). Once a post has views it shows Best format, Best vibe, Best trend and a bar chart of average views by format. Once two posts have views, new boxes, vibes and week plans lean toward the best ones. "Ask AI what's working" (only with the AI) writes three takeaways. "Export CSV" shows only when the host offers downloads.
  - **Where the ideas come from:** the page is built to run inside claude.ai. There it asks the host (`window.claude`) for an AI writer, a web search tool (Exa), a private data store and a download helper. Anywhere else, such as Lane's GitHub page, `window.claude` does not exist, so every idea, brief, hook, shot list and week plan comes from 12 built-in trend notes dated October 4, 2026, filled into fixed sentence patterns.
  - **Price, payment, login, outside AI:** no price, no payment step and no login anywhere in the code. No direct call to any outside AI or API (no `fetch`). The only AI and search use goes through the claude.ai host when the page is opened there; the host decides who is signed in. On the live GitHub page none of that runs.
- **On a phone:** viewport tag present. One column; the brief sits under the box and wheel. Everything is taps on buttons, chips and the wheel. The wheel sizes itself to the screen (240 to 340 px). Number boxes open the number keyboard. Safe-area padding for notched phones.
- **On a desktop:** two columns from 900 px wide, with the brief panel staying in view while scrolling. Mouse clicks; Enter in the remix box sends it. Week cards go 2 then 3 across; Results goes 2 columns from 960 px. No other key shortcuts.
- **What it saves:** localStorage, all through one small helper that survives missing or damaged data:
  - `gb.sound`: sound on or off.
  - `gb.settings`: niche, post type, chosen holiday, AI tool name, frame shape, page name.
  - `gb.vault`: logged posts with their numbers (up to 200), saved ideas (up to 20), and the week plan.
  - `gb.used`: the last 12 trend names, so boxes do not repeat.
  - `gb.digest`: the live trend notes from the web search, kept 6 hours (only ever written inside claude.ai).
  - `gb.saved`: an old key from an earlier version; read once, moved into `gb.vault`, then emptied.
  - Inside claude.ai it also copies `gb.vault` to the host's private store at `data/users/<id>/vault`.
  - Files: a cover PNG and a results CSV, only through the host's download helper.
- **Needs from the internet:** Google Fonts (Bricolage Grotesque and DM Sans); with no connection the page uses the device's fonts and still works. Nothing else is fetched by the page itself. Inside claude.ai: the host's AI, the Exa web search connector and the host's data store; if any is missing the page drops to the built-in list.
- **Notes file:** none.
- **Tour:** no. There is a 5-step "How it works" list in the empty brief panel.

## Vextrix Nexus

- **Path:** `Vextrix-Nexus.html`
- **What it is:** a writing desk for AI picture and video prompts, shot lists, social posts, project specs and a task list with a focus timer, all worked out inside the page from built-in word lists (no AI needed).
- **What it does:**
  - **Top bar:** three status pills ("Saved on this device" or "Session only", "AI refine on/off", number of saved prompts) and a gear button for Settings. On a wide screen the side bar also shows a 7-day streak bar and "N days running · N actions this week".
  - **Six tabs** (side bar on desktop, a sideways-scrolling strip on a phone). The open tab is kept in the address as `#prompt`, `#batch`, `#content`, `#ideas`, `#life` or `#schemes`.
  - **1. Prompt Nexus (build prompts):**
    - Idea box ("What are you making"). Ctrl + Enter (or Cmd + Enter) builds.
    - Target model: Midjourney, Stable Diffusion / Flux, Gemini / Imagen, Meta AI, DALL·E 3 / ChatGPT, Veo 3 (video), Sora (video), Kling / Runway (video). A line under it says how that model likes its prompts.
    - Style: "Auto — read the subject" or one of 9 presets (Abstract Flow, Cinematic, Photoreal, Anime, 3D Render, Ink & Line, Bioluminescent, Chrome, Retro Film). Auto reads the idea and picks from 24 built-in schemes (Deep water, Cosmic, Sacred geometry, Metal and machine, Ink and paper, Mythic being and so on) plus 6 tone words (dark, bright, warm, cool, soft, harsh).
    - Aspect ratio (6 choices), Seed number, Detail level (Terse, Standard, Rich), Locked look, Locked subject, "Manage subjects" (scrolls to the subjects card).
    - Midjourney only: a Stylize slider (0 to 750) and a Version flag (none, v 7, v 6.1, niji 6).
    - "Build prompts" writes three prompts: Precision, Exploratory and Thumbnail, each in the chosen model's own form (keyword stacks with `--ar --stylize --seed --no` for Midjourney, weighted terms plus a separate negative prompt and suggested steps for Stable Diffusion, full sentences for Gemini, Meta, DALL·E, Veo and Sora). The same seed and settings always give the same three prompts.
    - "New seed" rolls a new seed and rebuilds. "Lock this look" names and saves the current palette, light, materials and background. "Open <model>" opens that model's web site in a new tab.
    - Three "Try one" example ideas.
    - Each prompt has Copy, Save (to the library), Send to batch, and "Refine with AI" (only when an API key is saved).
    - A "Scheme read from your subject" box shows which scheme was matched and by which words.
    - "Dimensions you have not decided": up to 6 suggestions out of 20 (vantage, scale, moment, depth, negative space, symmetry, repetition, texture, medium, colour grade, atmosphere, contrast, edges, era, weather, time of day, focal point; pacing, sound and motion blur for video). Each has a plus button to fold it into the prompt and a dice button for another option. "Other options" re-rolls the list. "Ask the AI" (only with a key) adds five more. Folded-in ones show as chips; tap a chip to remove it.
    - Right column: "Saved library" with search, favourite star, copy and delete; "Locked looks" list with delete; "Locked subjects" form (name, description, must-have details) and list; "Reverse a prompt" (paste a prompt that worked: it guesses the model, pulls out the settings and the words it knows, and offers "Save as a locked look" or "Load into the builder").
  - **2. Batch Forge (shot lists):**
    - Base subject, Model, Style, How many (1 to 24), Ratio, six "Vary these" tick chips (Lighting, Colour, Framing, Lens, Mood, Camera move), a batch seed box.
    - "Generate variations" adds numbered rows to the queue. "Pull from Prompt Nexus" copies the idea, style and model across.
    - "Copy all", "Export .txt", "Export .csv", "Clear done".
    - "Video shot builder": model (Veo 3, Sora, Kling / Runway), duration (4, 6, 8 s), shot type (11), camera move (8), locked look, locked subject, what happens, and for Veo 3 only: ambient sound, sound effects, speaker and dialogue line. "Build the shot" writes a line-by-line shot with Copy and Send to batch.
    - "Sequence": one beat per line and a locked look; "Build the sequence" queues one shot per beat with the same look.
    - The queue table: number, done tick box, the prompt text (can be edited in place), seed, copy and remove.
  - **3. Content Lab (posts):**
    - What it is about, hours in it, planned date, hook (with "Shuffle hooks" and six suggested hooks, each with use and copy), body, voice lock, tone, call to action, extra tag set (AI visuals, Build in public, Process, None), and "Post it to" chips for YouTube, YouTube Shorts, TikTok, Instagram Reels, Threads, X and Facebook.
    - "Build every version" writes one post per platform with its own length limit, title (YouTube), on-screen text (TikTok, Reels), thread split (X), hashtags picked from the subject, and a letter count that turns pink when over. Each has Copy, Copy title and "Queue it".
    - A month calendar with dots for posted, planned and worked days, previous and next month, month totals, and a day panel listing that day's posts (mark posted, copy).
    - "Voice locks": name, tone, emoji on/off, sign-off, words never used; list with delete.
    - "Hook library": 16 built-in hooks; add, edit in place, delete, "Reset library".
    - "Reverse a caption": paste a post; it reports the first line length, total length, hashtags, emoji, question, call to action and a platform guess, with "Save the opening as a hook" and "Load into the composer".
    - "Everything queued": all queued posts with mark posted, copy and delete.
  - **4. Idea Forge (project specs):** name, platform (Web app, Mobile app, Desktop tool, Visual / canvas, Content tool), a one or two sentence pitch, ambition (Weekend build, A few weeks, Real product), features one per line. "Write the spec" saves a card with a suggested tech stack, the first three features as "Ship first", the rest as "Not yet", a user flow and three first steps. Each card: copy as Markdown, download `.md`, delete, and four status chips (draft, building, shipped, parked).
  - **5. LifeSync (tasks and timer):** five number tiles (focus today, sessions today, open tasks, day streak, total focus). A task list with priority (Normal, High, Low), Add (Enter works), tick to finish, delete. A focus timer with 15, 25, 50 and 90 minute chips, a "Working on…" box, Start focus / Pause, and Reset. A finished session is logged, counted on the streak, and a short tone plays.
  - **6. Scheme Lab (tune the word lists):** pick any scheme and edit its display name and seven lists (trigger words, structure, materials, lighting, background, colour, avoid). "Save changes", "Reset to default" (shown for edited schemes), "Turn off". "Try it" tests a subject and shows which scheme caught it and a sample prompt (Enter works). "New scheme" adds your own.
  - **Settings (gear):** optional Anthropic API key box, model name box (default `claude-sonnet-4-6`), "Download a copy with the key built in", "Download backup" (a `.json` of everything), "Restore backup", "Delete everything", Cancel, "Save settings". Escape or a tap outside closes it.
  - **Price, payment, login, outside AI:** no price, no payment step and no login anywhere in the code. There is one outside AI call, and it is optional: if the person types their own Anthropic API key in Settings, "Refine with AI" and "Ask the AI" send the built prompt straight from the browser to `https://api.anthropic.com/v1/messages`. The cost goes to whoever owns that key. Without a key no AI is used and nothing is sent anywhere. The words "RevenueCat for billing" appear only as a suggested tech stack in Idea Forge text.
- **On a phone:** viewport tag present. The tabs become a strip that scrolls sideways; paired boxes stack into one column under 640 px; buttons and chips get bigger; text boxes use 16 px type so iPhones do not zoom in; only the "Saved on this device" pill stays in the top bar (the streak card is hidden). Everything is taps; the queue table scrolls sideways. No swipe or pinch gestures.
- **On a desktop:** side bar with the six tabs and the streak card from 1024 px; two-column pages from 1100 px. Keys: Ctrl/Cmd + Enter builds from the idea box, Enter adds a task, Enter runs the scheme test, Escape closes Settings.
- **What it saves:** one localStorage key, `vextrix.nexus.v1`, holding everything: saved prompts, the batch queue, queued posts, specs, tasks, focus sessions, the per-day activity count, settings (the API key in plain text and the model name), locked looks, locked subjects, voice locks, the hook library and scheme edits. A second key, `__vx`, is written and removed at once only to test that saving works. If the browser blocks saving, the page keeps working in memory and says "Session only".
  Files it can save: `vextrix-nexus-<date>.json` backup, `shotlist-<date>.txt`, `shotlist-<date>.csv`, a spec `.md`, and `Vextrix-Nexus-ready.html` (the copy with the key inside).
- **Needs from the internet:** Google Fonts (Inter and JetBrains Mono); with no connection the page uses the device's fonts and everything still works. Optional: `api.anthropic.com` for the two AI buttons, only with the person's own key; with no connection those two show "Refine failed" or "AI suggestions failed" and the rest carries on. "Open <model>" buttons link out to midjourney.com, civitai.com, gemini.google.com, meta.ai, chatgpt.com, sora.com and runwayml.com. The "key built in" copy reads the page's own address once.
- **Notes file:** none.
- **Tour:** no.

## Canvas Drop

- **Path:** `canvas-drop.html`
- **What it is:** a phone-first art gallery and portfolio app with a built-in drawing studio; everything lives on the one device, there is no server and no other real users yet.
- **Paid tool or not (what the code holds):** no price to use it, no payment step, no login, no outside AI or API call. "Owner" and "Guest artist (test)" is a plain switch in Tools, not a login. A post can carry a "For sale" label, a price text and a "How buyers get it" text; these are only words on the post, there is no checkout.
- **What it does:**
  - **Top bar:** the Canvas Drop name (goes to Explore), a pill that says "Owner" or "Guest test" (goes to Tools), and a sliders icon (goes to Tools).
  - **Bottom tabs:** Explore, Studio, Post, Portfolio, Review. Review shows a red count of posts waiting or reported. As a guest the Review tab is hidden and the bar has four tabs. On a phone held sideways the tabs become a rail on the left.
  - **First start:** a "Setting up Canvas Drop…" screen while it draws 15 sample pieces (glow line art, fire bowl, wood slab, mosaic, sunset painting, shape prints, weave) and makes 6 artists: the owner "AbstractFlowState" and 5 marked "Sample artist". One sample piece starts in the review list.
  - **Explore (the feed):** shows approved, not-reported posts, newest first.
    - Layout button (top right) steps through Split swipe (two pieces per swipe; side by side when the screen is wide), Full swipe (one piece per swipe) and Grid.
    - Search button opens a search box (title, medium, category, tags, artist name or handle); tapping it again closes and clears it.
    - Chips: All, Following, and one for each category that has posts.
    - A small label counts "Swipe 2 · 4 of 14 seen".
    - Each piece: tap it to open the detail sheet; tap the artist row for the artist preview (not in Grid); heart button to like.
  - **Detail sheet:** the full picture with Fit, 2× and 4× buttons (double-click also zooms to 2×), title, artist, "For sale / Open for commissions" line with price, facts (category, medium, size, year, getting it), the story, tags. Buttons: like with count, Report (other people's posts), Edit, "Use as cover" and Delete (your own posts), "Take down" (owner, on other people's posts).
  - **Report sheet:** six reasons, "Send report". The post is hidden at once and goes to the Review list.
  - **Artist preview sheet:** name, handle, bio, piece and like counts, three best pieces, Follow / Following (or "Edit my page" for yourself), "Full portfolio".
  - **Post:** choose a photo or image, or "Use my Studio drawing" (shown once you have drawn). Fields: Title, Category (10 kinds), Year, Medium or materials, Size, About this piece, Tags, Availability (Not for sale, For sale, Open for commissions), Price, How buyers get it. A rules box with a tick box "I made this and it follows these rules". "Post to Canvas Drop". The owner's posts go straight to the feed; a guest's posts (and the owner's, if that setting is on) wait in Review. The original file is kept whole; the feed uses a smaller copy (longest side 960).
  - **Portfolio:** cover picture, round initial, name, handle, bio, link pills (https only, open in a new tab), piece count, and the pieces in Masonry, Square grid or Showcase layout. Your own page also has "Edit page", a "Check my portfolio out at Canvas Drop" box with a Copy button (copies one line of text with your handle; the box says a web link comes once Canvas Drop is online), and tags on pieces that are waiting or reported. Other artists' pages have Follow.
  - **Edit your page sheet:** name, handle (letters, numbers, underscore; must be unique), bio, three links, page color (10 swatches or any color), work layout, cover piece.
  - **Edit piece sheet:** every field of the post can be changed.
  - **Review (owner only):** three lists, Waiting, Reported and Not approved, each with a count. Buttons: Approve / Decline, "Keep it up" / "Take down", Restore / "Delete for good". Tapping a thumbnail opens the piece. A tick box "Hold my own posts for review too". A note says posts and reviews are on this device only and what is needed before going public.
  - **Tools and settings:** a Studio tile; two greyed tiles "CP3 3D modeler · Coming later" and "Paint Time Lapse · Coming later" (not tappable); Feed layout (three buttons); Viewing as (Owner / Guest artist (test)); Your data: a line that says how much space is used, "Back up", "Restore backup", "Remove sample art".
  - **Studio (drawing):**
    - Top bar: Undo, Redo, the drawing's name (opens the Drawing menu), Zoom out, zoom percent, Zoom in, Fit, Layers, the Drawing menu, Post.
    - Two upright sliders on the canvas: brush size (1 to 200) and opacity (1 to 100).
    - Tool bar: Brush, Eraser, Fill, Color picker, Shapes, Symmetry, Color. Tapping the tool you are already on opens its options.
    - Brushes: Pen, Ink, Pencil, Marker, Airbrush, Glow, with Size, Opacity, Smoothing and "Use stylus pressure for size".
    - Shapes: Line, Rectangle, Ellipse, Polygon (3 to 16 sides), Outline or Filled, "Keep it even" (squares, circles, lines snap to 15 degree steps).
    - Fill: fills the tapped area on the current layer; "Gap tolerance" slider.
    - Symmetry: Off, Mirror, Radial, Kaleido, with "Radial copies" 2 to 24; dashed guide lines show on the canvas.
    - Color: a color square, a hue strip, a hex box, 12 palette colors and up to 10 recent colors.
    - Layers: pick, hide/show, rename, opacity, Add, Duplicate, Up, Down, Merge down, Clear, Delete, and Paper (White, Black, Transparent).
    - Drawing menu: Name, "Save drawing", "Open saved" (list with Open and Delete), "Export PNG", "Post it", and five new canvas sizes (Square 2048, Post 4:5 1600×2000, Logo 1024, Wide 1920×1080, Phone 1080×1920). Up to 40 undo steps.
    - The drawing saves itself when you leave Studio or hide the page, and opens again next time.
- **On a phone:** built for it. One finger draws; two fingers zoom and move the canvas; once a stylus has been used, one finger moves the canvas and the stylus draws (with pressure). The feed swipes with snap. Sheets slide up from the bottom. Safe-area padding for notches. Sideways: tabs and the tool bar move to the left side.
- **On a desktop:** mouse draws; wheel zooms; middle or right button drag, or holding Space, moves the canvas. Keys in Studio: Ctrl+Z undo, Ctrl+Shift+Z or Ctrl+Y redo, Ctrl+S save, B brush, E eraser, G fill, I picker, U shapes, [ and ] brush size, 0 fit. In the feed: Up and Down arrows swipe, Enter or Space opens the focused piece. Escape closes any sheet. Sheets show in the middle on big screens.
- **What it saves:**
  - localStorage `cd-studio`: Studio settings (brush, shape, size, opacity, smoothing, pressure, color, symmetry and its count, polygon sides, filled, keep-even, fill tolerance, recent colors).
  - IndexedDB database `canvasdrop` with four stores: `posts` (each post), `blobs` (original pictures and feed copies), `kv` (`settings`: role, hold-own-posts, feed layout, follows; `artists`; `lastProj`: the drawing to reopen), `drafts` (Studio drawings, layer by layer, with a small preview).
  - Files: "Back up" makes `canvas-drop-backup-<date>.json` (settings, non-sample artists and posts with their pictures; Studio drawings are not in it). "Export PNG" makes `<drawing name>.png`. Both go through a save helper that only exists inside claude.ai (see the report).
  - If the device will not open the database, it runs from memory and says "Saving is off in this view…".
- **Needs from the internet:** only Google Fonts (Inter and Syne). With no connection the page uses the device's own fonts and everything else works. No data is sent anywhere. The owner's sample page has one outside link (YouTube @AbstractFlowState).
- **Notes file:** none.
- **Tour:** no. Studio shows one hint line for 6 seconds ("Two fingers zoom and move. With a stylus, one finger moves the canvas.").

## Lapse 369

- **Path:** `lapse-369.html`
- **What it is:** a phone-first time-lapse editor for drawing and painting recordings: it races through the work, slows to real speed on chosen moments, ends on the finished picture, and builds a video file.
- **Paid tool or not (what the code holds):** no price, no payment step, no login, no outside AI or API call. All the work is done in the browser; the video never leaves the device.
- **What it does:**
  - **Preview stage (top):** shows the planned video. Tap the picture, the round Play button, or press Space to play and pause. "Back to start" button. A clock ("0:12 / 0:45") and a speed read-out ("Real speed · Strokes", "24× speed", "Finished picture", "Hook").
  - **Empty start screen:** "Bring in a drawing" with "Load drawing video" and "Try the demo drawing".
  - **Timeline strip:** one block per part of the video. Orange stripes are fast runs (label shows the speed-up), blue blocks play at real speed (label says Strokes, Black & white or Color), white is the finished picture ("Reveal"), grey is the opening "Hook". Drag on it to move through the video; Left and Right arrows move 1 second when it has focus. A line under it sums up the plan.
  - **Source tab:** "Load video" (any video the browser can play), "Load snapshots" (two or more pictures, sorted by name; one picture alone is taken as the finished picture), "Demo drawing" (a built-in 10 minute pretend recording of a geometry drawing). With snapshots, a "Time per snapshot" stepper (0.25 s to 60 s). "Finished picture": "Load picture" and "Remove"; the video ends on it with a white flash.
  - **Rhythm tab:** three pattern chips ("3 · 6 · 9 beats", "Fast 3 · slow 6 · reveal 9", "Punchy 2 · 4 · 6") and a "Custom" chip that only lights up when the numbers are your own. Five steppers: Slow moment (1 to 20 s), Fast run (1 to 30 s), Final reveal (1 to 30 s), Slow-moment speed (0.25× to 4×), Speed ramp (0 to 2 s). A switch "Open with a 1 second flash of the finished picture". A card "Why 3 seconds of real speed" with five facts and four links to studies.
  - **Slow moments tab:** the stage switches to the raw recording with the crop frame drawn on it. A scrub slider for the raw recording, a small track showing where the moments sit, three buttons to drop a moment at the scrub point ("+ Strokes", "+ Black & white", "+ Color"), a list of moments (tap the time to jump there, −5, +5, ✕), "Undo" (up to 40 steps) and "Clear all". "Find them for me": a "Target length" stepper (10 to 180 s) and "Find slow moments", which looks through 40 points of a video (60 for the demo or snapshots) for busy drawing, the black and white stage and the moment color goes on. This also runs by itself each time a source is loaded.
  - **Look tab:** shape (9:16 vertical, 1:1 square, 16:9 wide, Original), fit ("Fit, blurred edges" or "Fill and crop"), size (720p or 1080p), a "Speed tag on the video" switch, a "Corner text" box (40 letters), four crop sliders (Left, Top, Right, Bottom, 0 to 45%) and "Reset crop".
  - **Export tab:** "Export video" builds the video frame by frame at 30 frames a second, with a progress bar and time left, and "Cancel". Where the browser has a video encoder it writes an H.264 MP4 itself; otherwise it records the canvas (MP4 or WebM). When done it shows the video in a player and a "Save video" button.
- **On a phone:** built for it: big buttons, a sticky tab bar, the strip and sliders work by touch, cards stack in one column.
- **On a desktop:** same page, cards side by side. Keys: Space plays and pauses (not while typing in a box); Left and Right arrows on the timeline strip.
- **What it saves:** localStorage `lapse369.v1`: the rhythm numbers (pattern, fast, slow, reveal, speed, ramp, target length, hook switch) and the look (shape, fit, crop, speed tag, corner text, size). The loaded recording, the moments and the finished video are not kept. File: `lapse369-<date>-<time>.mp4` or `.webm`, through a save helper that only exists inside claude.ai (see the report).
- **Needs from the internet:** only Google Fonts (Inter and Syne); with no connection it uses the device's fonts and everything works. Four links to study pages open in a new tab.
- **Notes file:** none.
- **Tour:** no. The empty screen and a pop-up line after loading ("Slow moments placed. Press play, or change them under Slow moments.") are the only guidance.

## Paint Lapse

- **Path:** `paint-lapse.html`
- **What it is:** a screen recorder for a computer that turns a painting session (in Paint or any window) into a time-lapse video file, or a normal-speed recording with sound.
- **Paid tool or not (what the code holds):** no price, no payment step, no login, no outside AI or API call. Nothing is uploaded; the video is made in the browser and written straight to a folder on the computer. It does not use any claude.ai host feature, so it works the same on the GitHub page.
- **What it does:**
  - **Preview box (left):** shows the shared window live while recording, with a badge "Recording at 30×" or "Paused". Before that it says "The window you share will show up here."
  - **Result (left, after stopping):** a player with the finished video, a button ("Save a copy" when it is already in the folder, "Download video" when it was held in memory), a line with video length, recording length, size and picture size, and a list of file names when the recording was split into pieces.
  - **Two clocks (right):** "painting time" and "video length". A note line under them tells how much still time was skipped, how long the shared window sent nothing, and how many pieces are already saved.
  - **Speed:** a number box (1 to 1000), a slider (1× to 1000× on a stepped scale) and six quick buttons: Real time, 10×, 30×, 60×, 120×, 300×. A line under it says how often a frame is grabbed and how long and how big an hour of painting becomes. At "Real time" the browser's own recorder is used and sound is kept; at any other speed frames are grabbed and there is no sound. Speed can be changed while a time-lapse is recording; it stays fixed during a real-time recording.
  - **Shape:** As captured (fitted inside 1920×1080, or 1080×1920 for a tall window), Square (1080×1080), Vertical 9:16 (1080×1920). The picture is fitted with black bars, not cut.
  - **Start a fresh file every:** 15 min, 30 min, 1 hour, or One long file. Each finished piece is a full video file in the folder.
  - **Three tick boxes:** keep the tab awake with a silent tone; skip stretches where nothing on screen changes (time-lapse only); hold the finished painting for 3 seconds at the end (time-lapse only).
  - **Main button:** first press reads "Choose a folder" and opens the folder picker; after that it reads "Start recording" and opens the browser's share picker; after a recording it reads "Record another".
  - **Pause / Resume** and **Stop and save** show while recording.
  - **A line that names the save folder**, a status line, a 5-step how-to list, a fold-out "Session log" (time-stamped lines: started, writing which file, still going every 2 minutes, tab went to the background, the browser froze this tab, and so on) and a fold-out "If a recording stops on its own" with eight tips (do not save into OneDrive, how to catch sound, sleeping tabs, keep plugged in, free space).
  - **After a crash or reload during a recording:** a banner says a recording was running, how many pieces were finished, and points to the Session log.
  - **Leaving the page** while recording, or with an unsaved video, brings up the browser's "leave site?" question.
- **On a phone:** the page fits (one column under 920 px wide), but phones cannot share their screen this way, so a notice says "This recorder needs Microsoft Edge or Google Chrome on a computer" and the main button is greyed out.
- **On a desktop:** mouse and keyboard. Needs Edge or Chrome. Enter in the speed box confirms the number. No other key shortcuts.
- **What it saves:**
  - sessionStorage `paint-lapse` (this tab only): whether a recording is running, the time, the names of the pieces, and the last 80 log lines. Used only for the "was interrupted" banner.
  - Files: `paint-lapse-<date>-<hour and minute>-001.mp4`, `-002.mp4` and so on in the chosen folder (`.webm` at real speed if the browser cannot record MP4). Without folder access the video is held in memory (up to about 1.4 GB) and offered as a download.
  - No localStorage. Settings (speed, shape, piece length, tick boxes) are not remembered.
- **Needs from the internet:** only Google Fonts (Manrope); with no connection it uses the device's font. The MP4 writing library (mp4-muxer 5.2.2) is inside the file. The page must be opened over https or from a file for screen sharing to be allowed.
- **Notes file:** none of its own. `lag-list.md` line 53 has one line: no animation, but screen recording itself uses a lot of power.
- **Tour:** no. A 5-step list and a troubleshooting fold-out are on the page.

## Photo Bench

- **Path:** `Photo-bench.html`
- **What it is:** a photo editor for a strip of photos: looks, light and color sliders, crop, glowing node drawings, caption text, merging photos, a fast "flicker" through them, and a full-screen Cinema view.
- **What it does:**
  - **Start:** opens with one built-in sample photo called "Dusk sky" (a 1200 x 1600 picture stored inside the file). If photos were kept from an earlier visit, those open instead, with the message "Picked up where you left off".
  - **Add photos** (top bar): picks one or many pictures from the device. Photos can also be dropped anywhere on the page, or pasted. Each one is shrunk to 3000 pixels on its long side. A second file picker shows in the middle when the bench is empty.
  - **Cinema** (top bar): opens the full-screen view (see below).
  - **Remove** (top bar): takes the open photo off the bench at once. There is no "are you sure" and no undo for it.
  - **Download** (top bar): saves the open photo as a JPEG, up to 4096 pixels, named "<name>-edited.jpg". This button only appears inside claude.ai (see the report).
  - **Photo strip:** one thumbnail per photo. Tap to open one. Press and drag to change the order.
  - **Looks tab:** seven one-tap looks with live previews: Original, Vivid, Dusk, Golden, Faded, Mono, Noir.
  - **Adjust tab:** 12 sliders in three groups. Light: Brightness, Contrast, Highlights, Shadows, Fade. Color: Saturation, Warmth, Tint. Detail and frame: Sharpen, Grain, Vignette, Straighten. Double-click a slider to set it back to 0. Buttons: Turn 90°, Undo, Copy edits to all, Reset edits.
  - **Undo** (Adjust tab): steps back through up to 40 changes: looks, sliders, turn, reset, crop, node changes, text typing and text moving. It does not step back text size, color, opacity or shadow, the three "on all" buttons, reordering, removing or merging.
  - **Crop tab:** drag inside the frame to move it, drag a corner to resize. Shapes: Free, Square, 4:5, 9:16, 16:9, Original. Buttons: Use this crop on all, Clear crop.
  - **Nodes tab:** tap the photo to drop a glowing dot, drag a dot to move it. Up to 8 groups, each with its own color and shape. Line styles: Chain, Web (each dot joins its 3 nearest), Full (every dot to every dot), Dots only. Node color, Node size, Glow. Mirror: Off, Left–right, Up–down, Both, 6-fold, 8-fold. Back (removes the last dot, or an empty group), Clear all nodes.
  - **Text tab:** one line of caption or watermark (80 letters at most). Drag it on the photo to move it. Text size, Opacity, Text color, Drop shadow, Put on all photos.
  - **Merge tab:** pick two or more photos and a style, then Merge. Styles: Side by side, Stacked, Grid, Blend, Brightest wins, Darkest wins, Glow stack, Deepen, Difference. The result is added as a new photo. Edits, nodes and text are baked in.
  - **Flicker tab:** Play / Pause runs through every photo in order at the chosen Speed (1 to 30 per second). Clip length (1, 2, 4 or 8 passes) and Save video are for recording the flicker as a video. Save video only appears inside claude.ai.
  - **Cinema view:** full screen, black background. Back, Pause/Play, Flicker (on at the start: fast cuts at the Flicker speed; off: a 5-second slideshow with a soft fade), Slower, Faster, Next, Film bars (wide-screen black bars), Fill screen, Slow drift (a slow zoom and slide, only seen when Flicker is off), Exit. The buttons fade out after about 2.6 seconds and come back on a tap or a mouse move. Save video only appears inside claude.ai.
  - **Price, payment, login, outside AI:** none. The code has no price, no payment step, no login and no call to any AI or other outside service. The only host feature it uses is the claude.ai "downloads" helper (`window.claude.use('downloads')`) for saving files.
- **On a phone:** fits the screen (viewport tag, full-height layout, safe-area padding). Everything works by touch through pointer events: tap, drag on the photo, swipe left or right in Cinema. The tab row and the photo strip scroll sideways. Dragging a thumbnail to reorder may not work by finger (see the report).
- **On a desktop:** mouse for everything, plus drag-and-drop of files and paste. Keys work only in Cinema: Esc closes, Left and Right arrows change photo, Space plays or pauses.
- **What it saves:** no localStorage. It uses the browser's IndexedDB: database `photobench`, store `session`, one record `v1`. That record holds every photo (as a JPEG), its name, all its edits, crop, nodes and text, which photo was open, and the time. It is written about 1.5 seconds after a change. The undo history is not kept. Files: the Download and Save video buttons save a JPEG or a video (mp4 or webm), but only inside claude.ai.
- **Needs from the internet:** only the Spectral font from Google Fonts (`fonts.googleapis.com`). With no connection the page still works, in Georgia or the device's serif font. If a picture link from another website is dropped on the page, the app tries to fetch that picture; most sites refuse, and the app says so.
- **Notes file:** none.
- **Tour:** no.

## Analyzer

- **Path:** `Analyzer.html`
- **What it is:** a small spreadsheet joined to a statistics lab, with a Rhythm tab for step patterns drawn as pixel lines in 2D and 3D, and the matching Python script shown beside every part.
- **What it does:**
  - **Start:** opens on the Overview tab with the "Video stats" example (16 rows), or with the table kept from the last visit. The tab is also kept in the page address (`#table`, `#overview` and so on).
  - **Start the tutorial** (top): a 20-step guided tour (see Tour below).
  - **Filter strip** (above every tab except Rhythm): Main column, Keep rows (above cutoff, below cutoff, keep every row), a Cutoff slider and a Value box. Rows that fail are dropped from every tab. A counter shows "N of M rows kept".
  - **Table tab:** the sheet. Tap a cell to select it, tap again (or double-click, or just type) to edit. Only the rows on screen are drawn, so long tables stay fast. Column name box, Sort low→high, Sort high→low, Insert column, Delete column, + 1 row, + 10 rows, + 100 rows, + column, Insert row, Delete row, Undo. A dashed row and column at the edge add more. A search box and a "show all / only kept / only dropped rows" list.
  - **Make a new column** (Table tab): combines two number columns with ÷, ×, +, − or "as % of" into a new last column.
  - **Load and save** (Table tab): four examples (Video stats, Test scores, Daily views, Random 50), Open CSV file (also .tsv and .txt), New empty table, a paste box with "Replace table" and "Add as new rows", and Export: Download table .csv, Download kept rows .csv, Copy results summary.
  - **Overview tab:** a plain-words readout and 15 number tiles for the main column (count, total, mean, median, mode, standard deviation, min, max, range, Q1, Q3, IQR, 10th and 90th percentile, outliers). "Show the math" writes each formula out with the real numbers. A box plot with outlier chips (tap one to jump to its row), a histogram with a Bars slider (4 to 40), and a percentile finder (a value box and a slider).
  - **Groups tab:** totals by group. Group by, Measure, Chart shows (Total, Average, Median, Count). A bar chart (top 25) and a table that sorts when a heading is clicked.
  - **Compare tab:** Column A, Column B, Swap. A scatter plot with a trend line, correlation r, r squared, slope, a "Predict: if A equals" box, and a side-by-side panel with two box plots and a difference table.
  - **Over time tab:** Date column, Measure, Group dates (each date, by week, by month), Combine with (Total, Average), Moving average slider (1 to 30). A line chart, tiles and a table of the latest 500 points.
  - **Rhythm tab, editor:** Name, Start at, Start mode (0 counts the start, +1 steps forward first), Check number, Steps (for example 3, 5, -2, repeated in order for ever). It gives a verdict: Hit, Passes over, Passes then hits, or Never reaches, with a remainder proof. Save line / Save as new line, Update line, New rhythm.
  - **Rhythm tab, Grid:** Front (2D) or 3D layers. 2D: −, +, Fit to check, Jump to check, Start square; drag to move, scroll or pinch to zoom, tap a square to see what it is. 3D: From column, Width (60 to 10,000), ◀, ▶, Center on check, DNA curves on/off, camera buttons (3D angle, Front, Top, Side); drag to rotate, pinch or scroll to zoom, two fingers or Shift + drag to slide.
  - **Rhythm tab, Saved lines:** each line has a show tick box, Edit and Delete (tap twice to confirm). Show all, Hide all, Find a line. Four example lines are made on the first visit.
  - **Rhythm tab, Landings:** a list of every landing (step, move, number, even or odd, prime, X, Y, distance to the check number). Jump to step #, List up to step #, Send landings to Table (up to 100,000 rows).
  - **Rhythm tab, Readout:** a "Compare numbers from … to …" range, a card for every saved line, a correlation grid (tap a square for that pair), ranked pairs with a filter box, and the numbers shared by every visible line.
  - **Python tab:** one command that repeats the chosen settings, Copy command, the full `data_analyzer.py` script (478 lines, stored inside the page as text) and Copy script. Each other tab also has a fold-out "Python for …" box.
  - **How to use it:** an 8-line guide at the bottom of every tab.
  - **Price, payment, login, outside AI:** none. The code has no price, no payment step, no login and no call to any AI or other outside service. No data leaves the device. The only host feature it uses is the claude.ai "downloads" helper (`window.claude.use('downloads')`) for saving CSV files.
- **On a phone:** fits the screen (viewport tag; the filter strip, the two-column panels and the saved-line rows stack on narrow screens). The tab row scrolls sideways. The sheet scrolls inside its own box; tap twice on a cell to bring up the keyboard. The 2D grid, the correlation grid and the 3D view work by touch through pointer events (drag, pinch, tap). The landings list scrolls sideways inside its own box.
- **On a desktop:** mouse plus keys. In the sheet: arrow keys move, Tab and Shift+Tab move sideways, Enter or F2 edits, typing starts an edit, Delete or Backspace clears a cell, Ctrl+Z (or Cmd+Z) undoes, and a block copied from a spreadsheet can be pasted onto a selected cell. While editing: Enter saves and moves down, Tab saves and moves right, Up and Down save and move, Esc cancels. Esc also closes the tutorial. The mouse wheel zooms the 2D grid and the 3D view and scrolls the correlation grid.
- **What it saves:** two localStorage keys. `uda2` holds the table (column names and every row), the file name, the column choices carried by name, the keep-rows mode and the cutoff; tables over about 4.5 MB are not saved and the page says so. `uda2-rhythms` holds the saved rhythm lines (name, start, start mode, steps, check number, shown or hidden). Files: the two Download buttons save a .csv, but only inside claude.ai; on the plain GitHub page they copy the CSV text to the clipboard instead (see the report).
- **Needs from the internet:** the Space Grotesk, Inter and JetBrains Mono fonts from Google Fonts; with no connection the page works in the device's own fonts. The 3D view loads three.js r128 from `cdnjs.cloudflare.com` the first time "3D layers" is opened; with no connection the page says "The 3D library could not load. Check your connection and switch views again." and everything else still works.
- **Notes file:** none.
- **Tour:** yes. "Start the tutorial" opens a 20-step guided tour in a box at the bottom of the screen. Each step switches to the right tab, outlines the part it is about, and 14 of the steps give a task that turns to "Done" when it is carried out. Back, Next, Finish, a close button and Esc.

