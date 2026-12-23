# 3D Anatomy, Part A working notes (index.html only)

Working file for Part B. Written while reading, 2026-12-22. Finished the same day.
File: `3D-Anatomy/index.html`, 7,173 lines (the checker counts 7,174 with the last empty line), 1,095,381 bytes, CRLF.
Part A changed no app file and no git state. Branch stayed `fleet/full-pass-setup`. `git status --short 3D-Anatomy` was empty.
Part A did not read `mind.js`, `repro.js` or `games.js` in full. It only grepped them for narrow questions (named where used).

**Status for index.html: minor problems.** Nothing found that stops the page loading or breaks a main feature.
One control does nothing (Side by side), one message points to the wrong place, one safety point needs Lane, the rest are leftovers and wording.

## 0. Checker result (`python docs/fleet/tools/fleet_check.py 3D-Anatomy/index.html`)

- Result: PASS.
- Doctype, `</html>`, `</body>`: all present. Tag problems: 0.
- Script tags: 12 opens, 11 closes (one `<script` is inside a string). Two inline classic scripts (line 139, 1 line; line 1538, 5,633 lines) both parse clean.
- Two `text/x-anatomy-pack` blocks (lines 1169 and 1425): not machine parsed, read by hand.
- One `application/json` block on line 7172 (the vocabulary data): parsed with python, valid JSON.
- Ids: 351 defined, 270 asked for, 0 asked for but missing. No id used twice.
- Inline handlers: 1 (line 6549, `onerror` on a thumbnail picture, swaps a broken picture for a grey box; fine).
- Controls in the page's own HTML: 7 links, 115 buttons, 3 details, 12 inputs, 6 selects, 3 summaries, 1 textarea. Built in script strings: 91 buttons, 8 inputs, 3 textareas.
- `addEventListener` 145, `.onclick=` 105.
- Saving: 16 setItem places, all with a matching getItem.
- `fetch(` 4 (lines 2029, 2036, 2037, 2044; the last is a `data:` address). No XHR, WebSocket, service worker, manifest, indexedDB, sessionStorage or cookies.
- Download links: 1 (My health list and backup, line 7071).
- console.log 0, console.warn 4, console.error 14, debugger 0, alert 0.
- Viewport tag present. Pointer events 41, touch events 6, no mouse events.
- No path starts with "/". `window.storage` is not used. `window.claude` is used once (line 5041, see Problems 4).
- No price, payment or login anywhere. One outside AI call (the hidden tutor, Problems 4).

## 1. Description notes (index.html)

### What it is
- A 3D human body you can turn, zoom, peel and cut, with 11 organ systems on a male and a female body (about 3,100 named parts, the About text says).
- A live heartbeat and breathing, spoken tours, guided lessons, a study lab, a vital signs monitor, a private health log and a care guide.
- Five section tabs open over the body: Evolution and Gut microbiome (built into this file), and Mind & Nervous System, Reproduction & Pregnancy, Family Games (in `mind.js`, `repro.js`, `games.js`, loaded the first time each is opened).

### Screens and panels
- **Top bar** (line 913): Section, Systems, Learn, Back, Home, three-dot menu. Each of the four menus opens a panel under the bar. Opening a menu pauses a tour.
- **Section menu** (923): section tabs (Body, then one button per section); "Evolution · jump to a stop" (19 stops); "Relatives and ancestors · open their stop" (7 chips: each opens the Evolution stop it belongs to, Neanderthal opens its own card); a "Side by side" tick box (does nothing now, see Problems 1).
- **Systems menu** (934): Show = Single / Mixed / All systems; "Show the other systems faintly behind"; Body = Male / Female; previous and next system with the system name and job; a dial of the 11 systems; "Structure groups · tap to locate"; "Find any structure" search box with results.
- The 11 systems: Integumentary, Muscular, Skeletal, Nervous, Endocrine, Cardiovascular, Lymphatic, Respiratory, Digestive, Urinary, Reproductive. The female body has no endocrine model file (by design: the manifest has none).
- **Learn menu** (958): three parts.
  - **Tours**: one spoken tour per system, a Full body tour (order skeletal, muscular, cardiovascular, respiratory, lymphatic, digestive, endocrine, urinary, reproductive, skin, nervous), and tours from the Evolution and Gut microbiome sections. Each comes as Short, Long or Deep dive (section tours: Short and Long only). Resume picks up where you stopped, per body.
  - **Guided lessons**: 11 lessons in 3 levels. Basics: Tour of the skeleton, How a muscle moves, One heartbeat, The path of a breath. Systems at work: Journey of a meal, Blood's round trip, Path of a nerve signal, Hearing a sound, How you see. The body under stress: Fight or flight, How bones heal. Coloured progress dots, a track record and levels that unlock (a level can be skipped). "Body conditions · from add-on packs" shows only when a pack adds some.
  - **Study lab**: Study path, Parts, My list. System and Area pickers, a search box (name, root word or term), Study cards (front = Picture or On the body), Multiple-choice quiz, Touch-to-pick test, and "Words" topics from the newer sections.
- **Three-dot menu** (979): Profile (quiz and test scores, last 60) and Settings.
  - Settings: Appearance (Light / Dim / Dark); Name labels (Off / Key parts / As many as fit); "Show flow along vessels and nerves"; "Memory hooks and study tips"; Time (Real time / Slow ×4); Add-on packs (list, web address box, Add, Remove, "How to make a pack"); Replay tutorial; About text; model sources; Picture credits (built when opened).
- **System row** under the top bar (1030): previous system, the system name (opens the Systems menu), next system. Swipe across it to change system.
- **Stage** (1036): the 3D body. On it: Male / Female switch; name labels (they are buttons); the body controls at top left (heart = vital signs monitor, lock, game pad = Family Games, clipboard = My health); "Zoom out" button; pan strip on the right edge (phone); a caption box for lessons; scale note "1 floor ring = 0.5 m"; loading bar; error line; "Tap to turn sound on" chip.
- **Layer sliders** under the body (1142): Skin peel; Muscle layers peel (shows with the muscular system: All, Outer off, Two off, Deepest); Cross-section (Off, Sagittal, Coronal, Transverse, with a position slider); Height (150 to 193 cm) and Weight (100 to 250 lb) with Reset.
- **Info cards** under the sliders (1157): the part card (picture you can open bigger, tag, name, text, muscle facts, Vision lab button for eye parts, Evolution block, Vocabulary drop-down, star for My list, Previous stop / Next stop, source line) and the "About this system" card with facts.
- **Vocabulary drop-down** on a card: how to say the name (with a speak button), where the word comes from, key terms, "Connects to" buttons, a real picture with credit.
- **Vital signs monitor** (1064): heart rate, blood pressure, breathing rate, cardiac output, oxygen saturation and a moving ECG trace. Body state: Rest, Exercise, Sleep. Tap a number or the trace for a learning card (Read aloud, voice speed). "Walk me through it" (Back, Stop, Next). Blood pressure practice with cuff sounds made in the app.
- **Tour card** (1111): Back, Pause/Play, Next, Stops (the full list, ticks on stops heard, tap to jump), a progress line you can tap to jump, Mute, speaking speed (0.75× to 2×), Loop, shrink and close. The skin tour shows a cut-out block of skin. The end offers "Replay the tour" and "Close".
- **Lesson card** (1096): Back, Auto-play, Next, Mute, voice speed, "Show me", progress dots, a memory hook line, a recap list, shrink and close. Moving lessons animate the body (breath, meal, heartbeat, running, knee, nerve signal, blood round trip, ear, bone healing, sight).
- **Sight lesson**: drawn figures 1 to 9 on a small canvas, then "Open the Vision lab".
- **Vision lab** (1105): four tools. Blind spot (a full-screen test page with an eye switch and a fill-in test), Pupils (light in the left or right eye, a room light slider, "Damage the left optic nerve"), Eye muscles (the eyes follow you, "Trace the H"), Cut the path (6 places to cut the path of sight and see what is lost).
- **Tap to zoom**: tap the body to zoom to that region, tap again to go to a smaller area, tap a part there for its card. "Zoom out" or Esc steps back.
- **Study cards** (1045): flip a card, "Still learning" / "Know it" (boxes saved per part).
- **Quiz card** (1050): multiple-choice (4 answers) and touch-to-pick (find the part on the body, up to 10 questions, "Show me where"). Scores go to Profile.
- **Study session card** (1039, Study path): sessions of 5 parts: learn, test, say it back; review the next day and weekly.
- **My health** (1528, full panel): emergency numbers (911, 988, Poison Help as phone links); two tabs.
  - My log: mark a spot on the body, kind chips, 0 to 10 severity with history, start time, pattern, trend, notes, "better now"; pins on the body (can be hidden); "List for my doctor" with Print, Copy, Download .txt and Share (where the device supports it); Back up (.json download), Restore (file picker, merges by id), Delete all (tap twice).
  - Care guide: 19 topics with search, "Log it", "Show on the body", links to MedlinePlus, Mayo Clinic, CDC and WebMD.
- **Evolution tab** (pack, lines 1169-1424): "Time, to scale" (a zoomable strip and a 24-hour clock), "The family bush" (tap a group to open its stop), "The stops" (19), each with "See it on the body", Previous stop / Next stop. 19 pictures.
- **Gut microbiome tab** (pack, 1425-1523): Where they live, Who lives there, What they do for you, A lifetime of microbes, How we found out; tap cards; "See it on the body" (cuts the body open at the gut).
- **Picture box** (1164): a bigger picture with caption and credit; pinch or wheel to zoom.
- **First-run tutorial**: 16 steps (Welcome, Male or female, Section, Systems, Change system, Learn, The three-dot menu, Skin peel, Cross section, Height and weight, Tap to zoom in, Names are buttons, Vocabulary, Study lab, Heart lock and My health, Moving the body), with Skip, Back, Next. Replay from Settings.
- **Anatomy tutor** (1124-1129): an "Ask the tutor" button and chat box. Hidden on GitHub Pages (Problems 4).
- **Back and Home**: Back goes to where you were before (system, section, stop); Home goes to the plain body view.

### Phone use
- The lock (top left of the body) is on when the app opens: one finger turns the body, two fingers pinch to zoom and twist to turn, three fingers or the strip on the right edge move it up and down.
- Unlocked: one finger scrolls the page; two fingers still turn and zoom.
- Tap the body to zoom in, tap a name label or a part for its card. Swipe the system row to change system.
- A touch hint shows once. Menus, cards and the tour card are sized for a narrow screen; the Evolution family bush scrolls sideways.
- Every control is a button or slider, so nothing needs a keyboard or a mouse hover.

### Desktop use (keys)
- ← → change system (in a tour: Back / Next). `[` `]` previous / next system.
- `+` or `=` zoom in, `-` or `_` zoom out. L locks or unlocks.
- Esc closes the top thing: blind-spot test, Vision lab, section tab, tour, picture box, quiz, study cards, study session, My health, menus, lesson, one zoom level, the selection.
- Backspace = Back, Home key = Home (not while typing).
- Quiz: 1 to 4 pick an answer, Enter = next. Study card: Space flips.
- Muscle peel slider: arrows, PageUp, PageDown, Home, End.
- Evolution strip: + − ← →. Put-in-order test (shared kit): Space, Enter, arrows. Tutor box: Enter sends.
- Mouse: drag to turn, right-drag or Shift+drag to move, wheel zooms while locked (unlocked the wheel scrolls; Ctrl + wheel zooms).
- Keys are ignored while typing in a box.

### What it saves (localStorage, all on this device only)
- `ca-theme`: light / dim / dark (lines 139, 2625-2626).
- `ca-touchhint`: '1' once the touch hint was shown (2978-2979, 3010).
- `ca-tutorial`: '1' once the tutorial was seen or skipped (3007, 3010).
- `ca-progress`: JSON. Lessons seen, tours done, days studied, skipped levels, and Study path progress `path["sex|sys"]` (3511-3512).
- `ca-hooks`: '1' / '0', memory hooks on or off (3777, 3801).
- `ca-sfx`: '1' / '0', section sounds (5669-5670).
- `ca-quiz`: JSON list of the last 60 scores {t, kind, sys, sex, n, r} (5770, 6648-6650).
- `ca-packs`: JSON list of add-on pack web addresses (5896-5898).
- `ca-voice`: JSON {muted, rate, loop} (5914-5915).
- `ca-tour-<id>-<mode>-<sex>`: JSON, where a tour stopped {si, i, n, title, sub, sys, t, seen} (6204-6210). The old `ca-deep-<id>-<sex>` is still read and is removed on the next save.
- `ca-vocab-open`: '1' / '0', Vocabulary drop-down left open (6421, 6477).
- `ca-mylist`: JSON list of starred parts [{k, s, n}] (6504-6505).
- `ca-study`: JSON, the box number per "sex|sys|part" for study cards (6565-6566).
- `ca-health`: JSON, the health log entries (6909, 6915-6917). A failed save shows a message.
- `ca-health-q`: the "questions for my doctor" text (6909, 7058, 7085, 7154).
- `ca-health-pins`: '1' / '0', pins shown on the body (6909, 6916, 7025, 7155).
- `games.js` also saves `ca-games-hs` (high scores; seen by grep, Part B to describe).
- Every read is inside try/catch with a fallback, and every key that is written is read back.
- Not saved, by design: the lock, the body (male or female), height and weight, the system showing.

### What it needs from the internet
- three.js r128 from cdnjs, OrbitControls and RoomEnvironment from jsdelivr (lines 1535-1537). Needed: without them the 3D body cannot start (Problems 3).
- Google Fonts (line 142): optional, falls back to system fonts.
- fflate 0.8.2 from jsdelivr (line 2010): only on old browsers that cannot unpack the model files themselves.
- Local files, fetched over http (the page does not work from a `file://` address): `assets/male.json`, `assets/female.json`, 22 `.bin` models, pictures in `assets/img/`, and `mind.js`, `repro.js`, `games.js`.
- If the model files fail: "The anatomy files did not load (...). Check your connection, then choose the system again." (line 2681).
- If a section file fails: "That section could not load. Check your connection and try again." (line 5871).
- Speech uses the device's own voices; with no voice or when muted, tour stops are timed and still show the text.
- Links out: BodyParts3D, HuBMAP, MakeHuman, human-atlas, Wikimedia Commons (picture credits), MedlinePlus, Mayo Clinic, CDC, WebMD.
- Once loaded, everything except picture loading and section loading works with no connection.

## 2. Problems found in index.html

**1. Side by side tick box does nothing** (line 931, wired at 2545, sure, needs Lane): Section menu shows "Side by side: a modern human skeleton stands next to the ancestor or relative". It only acts while the body is reshaped (`MO.on`, line 5142). Nothing reshapes the body any more: `evShape` (5321) is never called, and `setSpecies` (5166) is called only by `spReset` (5171), which can only set "human". The app's own notes (3d-anatomy-notes.md lines 788 and 797) say the 3D body is never reshaped since the 2026-12-12 Evolution rebuild and that nothing calls the old shape code. The same notes (line 1013) say Side by side was added on 2026-12-14, but in this file nothing can turn it on. So ticking the box changes nothing. **Fix:** remove the one `<label>` on line 931 (Lane's rule is never remove features, so Lane decides: remove the dead tick box, or bring back a side-by-side view that works without reshaping).

**2. "Sound is off" message points to the wrong place** (line 6479, sure): tapping the speak button in Vocabulary while the voice is muted, or on a device with no voice, shows "Sound is off. Turn the voice on in Settings to hear it." Settings has no voice switch (lines 985-1025). Mute is on the tour card and the lesson card. **Fix:** change the text to "Sound is off. Tap Mute on a tour or lesson card to turn the voice back on." (and, for a device with no voice, "This device has no built-in voice.").

**3. No message when the 3D library does not load** (lines 1535-1541, possible): with no internet, or if the CDN is blocked, `THREE` is missing, the main script stops at its first use, and the page shows its bars and empty stage with no words about why. **Fix:** one line at the top of the main script: if `window.THREE` is missing, show "The 3D viewer could not load. Check your connection and reload." in `#err` and stop.

**4. The Anatomy tutor is a hidden leftover from the Claude artifact host** (line 5041, HTML 1124-1129, code 4973-5041, sure it is hidden, needs Lane): the tutor button is shown only if `window.claude.use` exists. On GitHub Pages it does not, so the button stays hidden and the tutor can never be opened. Nothing looks broken. It is the only outside AI call in the file. **Fix:** none needed to run. Lane decides: leave it hidden, or take the tutor code out.

**5. A web link can load a stranger's script** (lines 5907-5908, possible, needs Lane): `bootPacks` loads every `?pack=<address>` in the page address as a script, without asking. A link to the app with `?pack=` added would run that script as part of the page, where it could read the private health log. Packs added in Settings are fine (the user types them and the text warns "Only add packs you trust"). **Fix:** drop the `?pack=` part of line 5907 (keep saved packs), or ask "Load the add-on pack from <address>?" before loading one from the address bar.

**6. "Coming soon" texts in Vocabulary** (lines 6454, 6457, 6467, 6468, 6471, 6581, 6719, possible, needs Lane): a part with no vocabulary entry shows "Pronunciation coming soon", "Where the name comes from: coming soon." and "Image coming soon."; study cards say "the word history is coming soon". Checked with python against both manifests: all 1,029 male part names have an entry; 15 female part names do not (lateral nucleus, medial nucleus, midline nuclear complex, ventral posterior lateral nucleus, ventral posterior medial nucleus, limen insula, mammillary / preoptic / supraoptic / tuberal region of hth, occipitotemporal fusiform gyrus temporal part, lateral and medial perichondular surface, vertebral bone 1, vertebral bone 2). 6 entries have words but no picture (trapezium, rectus femoris, trachea, sympathetic trunk, enthesis, perichondrium) and show "Image coming soon." **Fix:** content, not code: add the 15 entries and 6 pictures, or change the wording to "No word history for this part yet." Lane decides.

**7. Leftover code and comments** (not problems for the user; listed so they can be cleared):
- Old body-shape code that nothing calls: `SP_MENU` 5097, `SP_STOP` 5193, `setSpecies` 5166-5170, `evShape` 5321-5323, `moMix` 5328, `moNow` 5329, `evMove` 5071, `evLook` 5075, `evHeight` 5076, the "Body shape:" button label 2605, and the body numbers in `SPECIES` 5087-5096 (only `SPECIES.neander.learn` / `.src` are still shown). The morph shader and `MO` loop still run each frame but always at "no change".
- `SP_IMG` 5182-5189: only `SP_IMG.neander` is shown on a card. The other five are used only for the Picture credits list (6769), so the credits list names two pictures the app never shows (chimpanzee, Homo habilis skull).
- `EVO_QUIZ` 1389-1395 and `GUT_QUIZ` 1461-1467: declared, never used (a comment says kept on purpose).
- `tourCheck()` 6168: a developer helper, never called from the page.
- `EYE_NERVE` 4530: never used.
- `s.mq` branch in `tutTarget` 3020-3021: no tutorial step sets `mq`. Dead branch, harmless.
- Stale comments: 2630-2631, 3391 and 6307 say the quizzes were removed (the Study lab has them); 5216 says "Nothing on screen uses back or home yet" (the buttons exist).
- Lines 138-144: `<title>`, a `<meta>`, the font `<link>` and the second `<style>` come after `<body>` opens. Browsers accept it. Line 141 `<meta name="claude:viewport-fit-sides">` is an artifact-host leftover.

No other fault found: no missing ids, no missing functions (every name used before its definition was checked against the file, about 260 names), no unguarded read of saved data, no dead button other than Problems 1, no placeholder page.

## 3. Checker flags that turned out fine

- Unlabelled "Body" button (line 925): handled by the `#tabs` click handler (line 5867); it closes the open section tab.
- "resKey written but never read": false alarm. `getResume` (6205) reads `resKey(id,mode,sex)` and `saveResume` (6208) writes it.
- `todo` (lines 4860-4864): a variable name, not a note.
- "coming soon" hits: real visible text, see Problems 6 (a content gap, not an unfinished page).
- `.evbush` min-width 540px: it scrolls sideways inside its box on a phone. `evpanel` fixed width applies only at 901px and wider.
- Script opens 12, closes 11: one `<script` is text inside a string.
- JSON.parse of saved data: every one has try/catch and a fallback (3511, 5770, 5897, 5914, 6205-6206, 6422, 6504, 6565, 6648, 6915). 6958 is a copy of data in memory. 7083 is the restore file, with a catch that shows "That file isn't a health log backup."
- `new Function` (line 5872): runs the two built-in pack blocks in this same file. Not outside code.
- Inline `onerror` (6549): swaps a broken thumbnail for a grey box.
- 51 controls in the HTML have no id: all are inside a group with one click handler (`viewSeg` 2546, `sexSeg` 2567, `learnSeg` 3845, `slMode` 6518, `slFront` 6519, `moreSeg` 2628, `themeSeg` 2627, `lblSeg` 4970, `spdSeg` 3389, `sexHome` 2583, `scnSeg` 3173, `vlSeg` 4615, vital sign buttons 3166, pack form 5904), or are plain links, `<details>` and `<summary>`.

## 4. Hand-off list for Part B

### What index.html offers the three files
- `window.AnatomyPacks = {register, api, version:1}` (line 5627). `register` = `registerPack` (5622).
- `packApi` (5600-5621, 5831): `show(sys, match, info)`, `img(im, w)`, `credit(im)`, `addLesson`, `addCondition`, `toast`, `systems`, `groups`, `evoNow`, `evoGo` (used by the Evolution pack, 1361), `want`, `sex`, `neander`, `kit`.
- `window.AnatomyKit = KIT` (5830), built 5641-5862. Members: `top`, `home`, `terms`, `topics`, `clk`, `gaOf`, `pfOf`, `clkDays`, `badge` (keys game, differ, debated, contested, model, est, newer, one, unv, out, check, clock, textbook), `learn`, `snd` {on, set, ac, tone, noise, play} with sounds tap, good, great, bad, buzz, beep, alarm, heart, whoosh, zip, pop, snip, clamp, drip, win, turn; `sndBtn`, `vib`, `gl`, `stages`, `cur`, `fps`, `stage(host, o)` (returns scene, cam, lights, tick, untick, show, resize, frame, fly, pick, onTap, dispose, ctl and more), `label`, `pushTop`, `dropTop`, `onHome`, `mark`, `tapHook`, `dragOrder`, `testView(cfg)` (cfg: sec, name, mc, order, pick, backToTests), `addTerms`, `allTerms`, `loadTopic`, `core`, `esc`, `toast`, `cap1`, `phone`, `chart`, `chartAt`, `gauss`.
- `KIT.core`: `st`, `bodyParts`, `SYS`, `SYSTEMS`, `scene`, `camera`, `renderer`, `bodyRoot`, `EV`, `ensure(sys, sex)`, `manifest`, `setSex`, `refresh`, `apply`, `selectSet`, `clearSel`, `fit`, `boxL`, `boxOf`, `partsLike`, `fxCap`, `vNorm`, `vocFor`, `sysIndex`, `showSys`, `effect`, `run`, `stop`, `key`, `panel`, `mark`, `partCentre`, `groupOf`, `PATHS`, `height`.
- Page parts they use: `#kitPanel`, `#fgBtn` (opens the 'games' tab, line 5316), `#tabView`, `#tabBody` (class `kwide` for wide tabs), and CSS classes starting `.k`, `.gf`, `.sg`, `.zp`, `.gw`, `.pr`, `.hb`, `.sd`, `.dsd`, `.bi`, `.lf`, `.tq`, plus `.ksec`, `.kcanvas`.
- The files are loaded by `kitPack(id)` (5825) as `<file>?v=20261214` (`KIT_VER`). The three tags are on lines 1524-1526.
- `THREE` is a global from the CDN; the files use it directly.

### What index.html expects from the three files
- Each must call `AnatomyPacks.register({id, name, tab:{title, build(el, api), onOpen?, onClose?, wide?, sub?(), setSub?(s)}, lessons?, conditions?, init?(api), tour?})` with id `'mind'`, `'repro'`, `'games'`. `openTab` (5868-5880) needs `tab.build`. `packSub` (5751) and `nav.back` (5237) use `tab.sub` and `tab.setSub`.
  - Seen by grep: `mind.js` 1086 registers id 'mind' (tab title 'Mind & Nervous System', wide); `repro.js` 695 id 'repro' ('Reproduction & Pregnancy', wide); `games.js` 505 id 'games' ('Family Games', wide). Part B to check `build`, `sub`, `setSub`, `onOpen`, `onClose`.
- Words for the Study lab: `KIT.addTerms(topicId, list)` for the topics `t-mind`, `t-grow` (mind), `t-repro`, `t-sexdev` (repro), `t-surg` (games). `KIT.loadTopic` (5810) loads the file then reads the terms. Term fields the page shows (6547-6557): `k`, `p`, `r`, `d`, `c`, `b`, `bt`, `src`.
  - Seen by grep: `mind.js` 27, 334 ('t-mind'), 89 ('t-grow'); `repro.js` 46, 512, 580 ('t-repro'), 305, 464 ('t-sexdev'); `games.js` 20 ('t-surg'). All five topics are fed. Part B to check the term fields.
- Test scores: `KIT.testView` saves under 'k-'+`cfg.sec`. Line 6659 names only 'k-mind' and 'k-repro' for the Profile list. Seen by grep: `mind.js` 1076 uses sec 'mind', `repro.js` 684 uses sec 'repro', `games.js` does not call `testView`. Matches. (If a games test is ever added, Profile would show the raw 'k-games'.)
- Body-view effects started from a section must use keys starting `kit_` (5869).
- `KIT.tapHook`: index.html sets it during a touch-to-pick test (5795-5798) but never calls it. The section files must call it on a tap. Seen by grep: `mind.js` 318 and 585, `repro.js` 683. `games.js` does not (it has no pick test). Part B to check the three call sites pass `{name, g}` or null the way 5795 expects.
- `C.__zp` and `C.addEventListener` in `games.js` line 129 are a local canvas named `C`, not `K.core`. Nothing for index.html to provide.
- `mind.js` and `repro.js` use `K.cap1` (checked; KIT has `cap1`).
- Members the files use, by grep (all exist in KIT unless noted above): mind: core (PATHS, bodyParts, ensure, fit, manifest, mark, selectSet, setSex, showSys, st, vocFor), addTerms, badge, chart, clk, esc, gauss, label, learn, mark, phone, snd, sndBtn, stage, tapHook, terms, testView, toast. repro: core (ensure, manifest), addTerms, badge, chart, clk, clkDays, esc, label, learn, mark, phone, snd, sndBtn, stage, tapHook, terms, testView, toast. games: core (ensure), addTerms, badge, clkDays, cur, dragOrder, esc, label, mark, phone, snd, sndBtn, stage, toast, vib.
- The three files ask for no asset file by a written path (grep for `webp`, `.bin`, `assets/`, `wmUrl`, `vImgUrl`: 0 hits in all three).

### Evolution and Gut microbiome packs (inside index.html, read in full by Part A)
- The Evolution pack gives `eras`, `go(i)`, `stopIndex(id)`, `card(i)`, `tour {intro, short, long}` (used at 5196-5211, 6331). All present.

## 5. Read log

- Lines 1-138: read. First style block (Evolution, Sight, My health CSS) plus head.
- Lines 139-143: read. Theme script (reads `ca-theme`), title, meta, Google Fonts link.
- Lines 144-909: read. Main style block. CSS only.
- Lines 910-1168: read (and read a second time while writing the description). The page's own HTML.
- Lines 1169-1424: read. Built-in pack "evolution".
- Lines 1425-1523: read. Built-in pack "microbiome".
- Lines 1524-1526: read. Three pack tags with data-src mind.js, repro.js, games.js.
- Lines 1527-1537: read. Blind spot dialog, My health panel shell, three CDN scripts.
- Lines 1538-2005: read. SYSTEMS (11), GROUPS, FILL/MFILL rules, drawnNerves, three.js set-up, tissue shader.
- Lines 2006-2523: read. Loading (manifest, fetchPacked, unpacking with the fflate fallback), warp field, hand fit, makePart, materials, skin shell, eyeballs, inner ear, face muscles, ensure.
- Lines 2524-2805: read. State, Systems menu, Skin peel, keys, top-bar menus, theme, mouse gestures, saveView/restoreView, refresh, ghost meshes, apply, height/weight, groups, selection.
- Lines 2806-3050: read. Card render, search, camera, slicing, picking, touch gestures, pan strip, touch hint, tutorial, lock.
- Lines 3051-3392: read. Heartbeat and breathing, ECG, vital signs monitor, six learning cards, read aloud, walkthrough, blood pressure practice, time speed, toast.
- Lines 3393-3925: read. LESSONS (11), progress, levels, memory hooks, lesson engine, POSE/PATHS tables, moving-lesson helpers.
- Lines 3926-4106: read. Rig and pose, segGrid, moving lessons (breath, meal, heart, run, knee, nerve, blood, ear, heal).
- Lines 4108-4216: read. Ear model, healing femur.
- Lines 4218-4462: read. Sight lesson (figures 1 to 9).
- Lines 4463-4622: read. Vision lab and the blind-spot dialog.
- Lines 4624-4644: read. fxStart / fxEnd / fxStep, lesson voice.
- Lines 4646-4834: read. Muscle facts table.
- Lines 4836-4893: read. Muscle layers and the peel slider.
- Lines 4895-4971: read. Name labels.
- Lines 4973-5041: read. Tutor.
- Lines 5043-5055: read. Resize and the draw loop.
- Lines 5057-5171: read. Evolution shapes (SPECIES, morph, MO, SIDE, setSpecies).
- Lines 5172-5211: read. Section menu, Evolution list, picture addresses, SP_IMG, REL.
- Lines 5212-5318: read. Back / Home history, button naming, Backspace and Home keys.
- Lines 5319-5593: read. Evolution effects (EVFX), evoFx.
- Lines 5594-5627: read. Packs api.
- Lines 5628-5862: read. Shared kit (KIT).
- Lines 5864-5908: read. Tabs, conditions, add-on pack addresses.
- Lines 5909-5969: read. Voice.
- Lines 5971-6058: read. Skin block, body regions.
- Lines 6059-6069 and 6071-6131: read. Tap to zoom.
- **Line 6070 (6,636 characters): too long for one Read, so read in full with python slices.** It is `const SUBS={male:{...},female:{...}}`: the app's own table of tap-to-zoom sub-areas per region (names, view angles, boxes, mirror flag). Data only. Nothing wrong.
- Lines 6132-6342: read. Tours.
- Lines 6343-6378: read. Boot wiring, `[` `]` keys.
- Lines 6380-6418: read. Label taps, picture viewer.
- Lines 6420-6501: read. Vocabulary.
- Lines 6503-6560: read. My list, Study lab.
- Lines 6562-6669: read. Study cards, quizzes.
- Lines 6671-6764: read. Study path.
- Lines 6766-6771: read. Picture credits.
- Lines 6773-6895: read. Care guide (19 topics).
- Lines 6897-7163: read. My health log.
- Lines 7165-7171: read. Boot.
- **Line 7172 (192,706 characters): stepped over for reading.** It is one `<script type="application/json" id="vocabData">` block: the vocabulary data, `{"E":[336 entries],"T":{79 key terms}}`. Not code. Checked by python instead: valid JSON; every entry has s, k, re, p, r, o, ta, t, c; 330 have a picture record {f, b, l, c, u}; all 242 `re` patterns compile; all "brain" hits listed (section 6); all picture files exist (asset check).
- Line 7173: read. `</body></html>`. Line 7174 is empty.
- Lines stepped over: only 7172 (data, reason above). No library is pasted into this file (three.js comes from the CDN). Lines 1849-2000 hold GLSL shader text in strings: read, the app's own code.

### Control count
- In the HTML: 115 buttons, 12 inputs, 6 selects, 1 textarea, 7 links, 3 details. Built in script strings: 91 buttons, 8 inputs, 3 textareas.
- Every control with an id is named in the script (python check: 0 with an id that the script never names). Every control without an id sits in a group with a handler (section 3).
- Handlers were found for all of them while reading. Counted as working: all, except:
  - 1 that is wired but does nothing: the Side by side tick box (Problems 1).
  - 6 that can never be reached on GitHub Pages: the tutor's button, close, text box, Ask, Stop and the form (Problems 4).
- Not run in a browser (4 GB laptop, no browser allowed). The count is from reading the code and from the checker.

### Asset check (python, exact upper/lower case, against `git ls-files 3D-Anatomy`)
- Tracked under `3D-Anatomy/assets`: 642 files = 22 `.bin`, 2 `.json`, 309 `assets/img/*.webp`, 309 `assets/img/t/*.webp`. No two tracked names differ only by case.
- Paths the page asks for, and how they were collected:
  - `assets/male.json`, `assets/female.json` (line 2029).
  - Models: the manifest's `files[sys].file` with `.txt` changed to `.bin` (2034-2046, callers 2058 and 2109). male: integ, musc, skel, nerv, endo, card, lymph, resp, dig, uri, repro (11). female: the same without endo (10), plus `female-warp.bin`. 22 in all.
  - Vocabulary pictures: `assets/img/<f>` and `assets/img/t/<f>` (line 6432) for the 289 different picture names in the vocabulary data (578 paths).
  - Evolution and relatives pictures: `assets/img/<slug>.webp` (5177-5179; the Commons file name with its ending cut, every run of other characters turned to `_`, trimmed, cut to 80 letters). 19 from `IM('...')` in the Evolution pack (1182-1290) and 6 from `SP_IMG` (5182-5189); 21 different files. Only the big size is asked (width 500 at 2807 and 1411, 960 at 6350), never the `t/` thumbnail.
- **Result: 621 different paths asked for, 0 missing.**
- **Leftover asset files nothing asks for: 21** (not problems):
  - `assets/img/Homo_erectus_reconstruction_Natural_History_Museum_London.webp` and its `t/` copy (the app shows the Turkana Boy picture for Homo erectus instead).
  - 19 thumbnails in `assets/img/t/` of Evolution and relatives pictures: 20260307_Lucy_Australopithecus_afarensis_Nationalmuseum_Prag_anagoria, Darwinius_masillae_PMO_214_214, Diagram_to_illustrate_the_descent_of_the_testis_and_the_manner_in_which_the_tuni, GiraffaRecurrEn, Gray100, Gray41, Homo_habilis_in_Kulturama, Homo_heidelbergensis_Atapuerca_5_IMG_5649_BMNH, Homo_sapiens_sapiens_Fundort_Jebel_Irhoud_Marokko, Laetoli_footprints_replica, Morganucodon, Neanderthal_man_reconstruction_Natural_History_Museum_London, Pan_troglodytes_in_Sao_Paulo_Zoo_02, PilioerectionAnimation, Retina_diagram, Sahelanthropus_tchadensis_skull_Naturmuseum_Senckenberg_DSC02104, Tiktaalik_model_at_the_Harvard_Museum_of_Natural_History, Tools_of_Oldowan_culture_in_the_Timiryazev_museum, Turkana_boy_by_Mauricio_Ant_n (all `.webp`).
  - Also asked only by code that never runs (line 5169): the big `Pan_troglodytes_in_Sao_Paulo_Zoo_02.webp` and `Homo_habilis_in_Kulturama.webp`. The Picture credits list still names them.
- The old `.txt` model names are only a fallback (2037) used if a `.bin` is missing; no `.txt` file is tracked and none is needed.
- Other tracked files in the folder: `index.html`, `mind.js`, `repro.js`, `games.js`, `3d-anatomy-notes.md` (the notes file is not loaded by the page).

## 6. Lines where "brain" is left

Lane's rule: "the mind". An earlier wording pass was done. What is left is almost all official part names (brainstem, midbrain, braincase), which `mind.js` says in its own header are kept on purpose. Listed in full so Lane can decide.

### Visible text (the user can see or hear it)
- 1268: "rounded braincase" (Evolution stop text).
- 1448: "the "gut–brain axis"" (Gut microbiome card, also spoken in its tour).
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
- 3689: "Cerebellum is Latin for "little brain"" and "The brainstem keeps you breathing."
- 3866, 3867, 3881, 3882: path label 'Brainstem' (shown in the moving-lesson caption).
- 4170: "The cochlear nerve carries the signal to the brainstem".
- 4376: "midbrain: pupils, turning your eyes to movement" (Sight figure).
- 4449: 3D label "to the midbrain".
- 4476: "the pretectal area in the midbrain" (Vision lab).
- 5088, 5089, 5090, 5092, 5093, 5094, 5095: "braincase" in the SPECIES texts. Of these only the Neanderthal text can still appear; the others belong to the dead body-shape code (Problems 7).
- 5184: picture caption "a small braincase" (chimpanzee; shown only in old dead code).
- 7172, vocabulary data (61 hits in all; the visible ones):
  - part names used as headings and as "Connects to" buttons: "brain ventricles", "brainstem" (its own entry, and in the connect lists of brain ventricles, cerebellum, spinal cord, vagus nerve, cranial nerves of the face, vertebral artery, habenula, subthalamic nucleus).
  - word roots: cerebral arteries `Latin cerebrum, "brain"`; cerebellum `Latin cerebellum, "little brain"`.
  - picture captions: cerebral arteries "...arteries of the mind and brain stem"; cerebellum "...cerebellum and brainstem colored".
  - key terms: "midbrain" (defined as "the top part of the brainstem..."), "cerebral aqueduct ... through the midbrain", "basilar artery ... in front of the brainstem", "deep brain stimulation".

### Code names only (the user never sees them)
- 1261 `id:'brain'`, 1298 `stop:'brain'`, 1385 `'brain'` in the tour list: the id of one Evolution stop. Must stay the same in all three places and with 5552.
- 5552 `evo_brain`: the effect name for that stop.
- 1611 and 1613 pattern words `forebrain`, `brainstem`, `midbrain` (they match part names in the model files; must stay).
- 3067 pattern `midbrain|...|brainstem`. 4092 pattern `brain|mind`.
- 1849, 1925, 3067 `uBrain` (a shader value name).
- 3476 match string 'Cerebellum and brainstem' (must equal the group name on 1613).
- 3602 key 'Brainstem and thalamus', 3634 key 'Brainstem', 3689 key 'nerv|Cerebellum and brainstem' (must equal the stop titles and group name).
- Comments: 1878, 1887, 4108, 4142, 4520, 5080.
- 7172: the tag `"s":"brain"` on 34 vocabulary entries (a code for the area; used at 6428 only to sort, never shown); pattern fields (`basal forebrain`, `midbrain`); picture file names and web addresses (Brain_chrischan_thalamus, Brain_ventricle_anatomy_diagram, 1311_Brain_Stem).

### Odd wording left by the wording pass (the rule was applied, but it reads wrong)
Listed only so Lane knows they exist. All are visible text unless marked.
- 1190 "It leaves the mind inside the vagus nerve". 1238 "a mind the size of a chimpanzee's". 1262 "Mind size grew ... about 450 cm³". 1266 "Its mind was about 1,100 cm³".
- 1550 "protect the mind, cord and chest organs". 1553 "The mind and spinal cord form the central nervous system". 1600 "the cranium encloses the mind". 1611 "The largest part of the mind, which weighs about 1.4 kg". 1617 "12 pairs leave the mind directly". 1633 group name "Head and mind vessels"; "circle of Willis under the mind".
- 3445 "so the left mind feels the right hand" (lesson stop).
- 4001 (comment). 4068, 4078 "the mind works out what and where". 4095 "Lap 2, to the mind". 4097. 4162. 4222. 4325 "the mind learns to read it". 4372 "right side of the mind" / "left side of the mind". 4397. 4437 "To the back of the mind". 4475. 4599 "your mind filled the gap in".
- 5091 "a chimpanzee-sized mind". 5094 "A bigger mind (about 1,100 to 1,300 cm³)". 5190 "Their minds were large, about 1,200 to 1,750 cm³". 5498.
- 7172 picture captions: "arteries of the mind", "Lateral view of a human mind".
- From the first half of the file, noted while reading and not re-listed word for word here: 2752, 2755, 3423, 3460, 3470, 3492, 3493, 3496-3497, 3709, 3759, 3863, 3878 (same kind: "mind" where the organ is meant).

## 7. Not finished, and limits

- Nothing was run in a browser. Every finding is from reading the code, the checker, and python checks of the data.
- `mind.js`, `repro.js`, `games.js` were not read (Part B). The grep facts in section 4 are counts and single lines, not a review.
- The picture and model files were not opened, only checked to exist.
- The odd-wording lines in the last bullet of section 6 carry line numbers only; the exact words were seen during the read but were not kept.
