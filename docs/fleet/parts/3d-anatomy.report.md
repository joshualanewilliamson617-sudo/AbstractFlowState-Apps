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
