# 3D Anatomy: working notes

Notes for whoever works on this app next (mostly Claude). Read this first, then update it at the end of every session.

## Standing rules from the owner
- One file: `index.html`. Body models live in `assets/` (male/female manifests plus packed chunks per system).
- Keep every existing feature. Every change must work with touch (phone) and with mouse and keyboard (desktop).
- Smooth running on the owner's phone comes first. If a change could lag, find a lighter way or ask.
- Work in rounds. After each round: test only what changed, commit with a clear name, push, and give a short phone checklist. If a round breaks something, roll back to the last working commit.
- Plain-words explanations. Ask one question at a time.

## How it's built (quick map)
- three.js r128, OrbitControls. Every body part is its own mesh inside `bodyRoot` (a group that the height and weight sliders stretch).
- `tissue()` adds the custom shader (fibres, flow, rim glow). `poolMat()` shares one material between parts that look the same, which keeps the draw cost down.
- The female body is a MakeHuman skin. Her organs and the bones and muscles borrowed from the male are carried into it by a warp field. Hands get an extra fit (`handFrames`, `handFix`).
- `apply()` decides what is visible. `refresh()` loads what the current systems need.
- Tours: `LESSONS` (parts and stops, `S_()` steps). Add-on packs: `AnatomyPacks.register()`. Evolution and Gut microbiome are built-in packs, stored as inert `<script type="text/x-anatomy-pack">` blocks that run only when their tab opens.
- Test harness (scratchpad, recreated each session if needed): local PowerShell server on port 8765, an Edge `--app` window, a test hook that POSTs snapshots and logs.
- Dec 2026 harness (copies in `3D-Anatomy/_wip/`, git-ignored): `python -m http.server 8765`, headless Edge with `--remote-debugging-port=9333 --autoplay-policy=no-user-gesture-required`, `cdp.py` runs JS in the page. `mk.py` makes `_t.html` (adds `window.__T=s=>eval(s)` inside the app and an error log `__E`) and `_p.html` (phone copy). `_ph.html` shows `_p.html` in a 390×844 iframe. Pick the page tab that is not `edge://` (Edge opens a sync dialog tab).

## History
- 2026-11-22: phone lag fix; top-to-bottom layout; info card under the body.
- 2026-11-22: round 1 (one skin layer, peel shows muscles, female hands, cut undo, shared materials). Round 2 (mix systems, tap-to-turn mode, tours in parts plus 5 new tours). Round 3 (height and weight, Evolution and Gut tabs, add-on packs).
- 2026-11-23: new 3-round request started (eyes, skin, desktop controls, menu layout; spoken system tours; moving tours). See below.
- 2026-11-23: second 3-round request (skin layering, real eyes, face muscles, real nerves; tours fixed; Evolution eras change the body). See the last section.
- 2026-12-11: new 5-round request, Round 1 (spoken full body tour by region, labels instead of arrows, quizzes removed). See the last sections.
- 2026-12-11: Round 2 (lock and phone gestures, tap to zoom, All systems fixed, smooth muscle peel). See "Round 2" below.
- 2026-12-11: Round 3 (heart icon and vital signs monitor lessons, body states in the monitor, blood pressure practice). See "Round 3" below.
- 2026-12-11: Round 4 (body switch in Systems menu, Evolution quick access to every stop, real pictures, skeleton for ancestor shapes, Gut immune fix, menu history, button table). See "Round 4" below.
- 2026-12-12: Round 5 (system cycle on the home screen, every name label a button, Vocabulary with real pictures on every part card, Study lab, picture credits). See "Round 5" below; the plan for what comes next is under "Next on the roadmap".
- 2026-12-12: Evolution rebuilt around your own body (Part 1). 2026-12-12/13: Sight (Part 2): "How you see" lesson and the Vision lab. See "Part 2 (done): Sight".
- 2026-12-13: new 3-round request (progress and levels; "Remember it" memory hooks for lessons and tours; a scripted study path per system). Rounds 1 and 2 done. See "2026-12-13 Round 1" and "Round 2".
- 2026-12-13 (late): tours remember their place, menus pause a tour, Stops list and progress-line jumps, Play carries on from the paused sentence. Branch `claude-terminal/3d-anatomy`. See "2026-12-13 Tour places and jumps".
- 2026-12-14: build-out on branch `claude-terminal/3d-anatomy-buildout` (Lane's 8-item list). Round 1: My health merged in from the claude.ai artifact, keeping every tour-place feature. See "2026-12-14 Build-out".

## Unfinished / ideas
- The body files have no inner ear; since 2026-12-14 (round 4) it is modelled in both bodies (`ieGeo`, `innerEars`) and the hearing lesson uses those shapes.
- An earlier request (2026-11-22, second list) was replaced by the 2026-11-23 one: layered-view lag, bigger tap areas, starting builds, Evolution reshaping per era with side-by-side models, a gut tab with coronal cut. Done 2026-12-14 (rounds 2 and 6), except starting builds (not asked for).

## 2026-11-23 Round 1 (done, commit "3D-Anatomy: eyes, solid skin peel, mouse controls, menu layout")
- Layout: sticky top bar with Section (Body/Evolution/Gut + Male/Female), Systems (Single/Mixed/All, faint-behind = old Layered, cycler, colour chips, structure groups, search), Learn (Tours/Guided lessons/Quizzes), three-dot (Profile scores, Settings: theme, labels, flow, body state, time, add-on packs, about and credits). Sliders band under the body; only info cards below.
- Themes: `html[data-theme]` light/dim/dark, saved as `ca-theme`; the stage keeps dark overlay tokens.
- Eyes: `buildEyes()` modelled eyeballs (one sphere each, iris/pupil shader). Her MakeHuman eye surfaces are no longer built.
- Skin: outline off by default in other systems (`st.skin=0`). Skin system peel = solid skin cut from the top down (`uPeel`, `peelY()`), and muscle below the cut is not drawn (`uPeelOn==2` for muscle materials) so it can't poke through.
- Mouse: drag turns at once, wheel scrolls the page, + and − buttons/keys zoom (`zoomBy`). Touch keeps tap-to-turn and pinch.
- Fixed: shader positions are body-local (`uRootInv`) and motion centres use `boxL()`, so heartbeat/breathing and face details stay right after height/weight changes.
- Test harness note: if the Edge test window stalls, delete the `edgewin-run` profile folder in the scratchpad.

## 2026-11-23 Round 2 (done, commit "3D-Anatomy: spoken tours for every system, Evolution and Gut")
- Learn › Tours lists 13 spoken tours (11 systems, Evolution, Gut microbiome), each Short and Long with its length worked out first (`renderTourList`, estimate ≈ 2.6 words/s, ×2 for both bodies).
- Engine (`TR`, `startSysTour`, `showTourStep`, `endPhase`, `finishTour`): male body first, then female; stops at the end unless Loop. Next/Back are ignored while the body switches (`TR.busy`).
- Short = intro + each structure group. Long = also every named part (left/right merged by `partKey`, ordered head to toe).
- Voice: `speechSynthesis`, one sentence per utterance with a watchdog timer; muted/no voice = timed. Mute, speed (0.75–2×) and Loop are saved in `ca-voice`.
- During a tour: Single view, skin outline off, peel reset, muscle layers reset, cut off, menus/tabs closed. Changing system or body by hand ends the tour.
- Quiz after each tour: systems use the find-it quiz (groups after Short, named parts after Long); Evolution and Gut use 5 multiple-choice questions saved as `ca-best-tour-<id>`. Profile lists both kinds.
- Pack data (ERAS, WHERE, JOBS, …) now sits outside `build()` so the packs can also register `tour` and `quiz`. `ensurePack(id)` runs a pack's code without opening its tab.

## 2026-11-23 Round 3 (done, commit "3D-Anatomy: moving lessons, spoken lessons, fact check")
- Moving lessons (`FX`, `fxStart`/`fxStep`/`fxTick`/`fxEnd`): a lesson with `fx:'…'` builds its motion when it opens and removes all of it when it closes. Kinds: `knee`, `run`, `nerve`, `heart`, `meal`, `breath`, `blood`, `ear`, `heal`.
- Limb bending is in the tissue vertex shader (`POSE_GLSL`, `tqPose`): hip/knee/shoulder/elbow turn in the front-to-back plane, with weights that fade in over a few cm. Joint centres per body in `POSE` (measured from each body's bones). `U.uPoseOn=0` skips it. `U.uRoot` = body matrix (kept in `applyBuild`); `setBob()` moves the whole body up and down while running.
- Paths (blood, nerve, airway, ear, brain points) are hand-placed per body in `PATHS`, from each body's own vessel, nerve and airway centres. `mkPath()` samples them by distance.
- `st.fxOnly(p)`: lets a lesson show only some parts of the systems on screen (heart only for One heartbeat; skeleton + heart + lungs + adrenals + liver + eyeballs for Fight or flight, which mixes those systems).
- Meal and Breath use a front-to-back cut through the middle of each stop's organs (`fxCut`); removed at the end.
- Ear model (`buildEar`/`earTick`): enlarged pinna, canal, eardrum, 3 ossicles, cochlea spiral + semicircular canals, nerve tube into the real brainstem, signal dots to both hearing cortices.
- Healing femur (`buildCallus`/`healTick`): overlays at the middle of the right femur (centre and radius taken from the bone's own surface): crack, clot, soft callus, hard callus, remodelling.
- Caption on the stage (`#fxCap`) says what is happening now; stops with `cap:` keep their own caption (running bone count in Tour of the skeleton, times in How bones heal).
- Guided lessons are now spoken too (`lessonSay`), sharing mute/speed with the tours; Auto-play waits for the voice to finish.
- Fixed: the male brain's ventricles (stored with the cardiovascular files) were in the Heart group, so they pulsed with the heartbeat and pulled the heart centre up into the head. The Heart group now leaves them out.
- How a muscle moves now centres on the knee; the old elbow, shoulder and blood-supply stops were kept as a last part, "Another pair: the elbow".

## 2026-11-23 Fact check (all 3 rounds)
- Checked every number in the new and rewritten text: bone counts (22 skull + 6 ear + 1 hyoid; 26 spine; 25 rib cage, adding up to 80 axial; 126 appendicular, total 206), cochlea 2.5 turns / ~3.5 cm, ~3,500 inner + ~12,000 outer hair cells, ~30,000 cochlear nerve fibres, eardrum ~9 mm, 17:1 area ratio / ~20× pressure gain, ear canal ~2.5 cm, nerve speed ~60 m/s, reaction ~0.2 s, fracture timeline, femur union 3–6 months, stomach pH 1.5–3.5, 480 million alveoli, 50–75 m², stroke volume ~70 mL, pulse wave ~5 m/s, circulation lap ~1 min.
- Corrected while checking: motor nerve speed (was 80 m/s, now ~60 m/s like the sensory nerve); femur healing time (now 3–6 months).

## Ideas for later
- Done 2026-12-14: lessons keep the body state.
- Done 2026-12-14: smaller airways and a second blood lap through the brain.
- Done 2026-12-14: a more detailed outer ear.
- Done 2026-12-14: labels follow bent limbs.

## 2026-11-23 Second request, 3 rounds (commits fae8885, e8a8547, f5bb449)
Owner said keep exactly as is: the respiratory system, How a Muscle Moves, the stomach cut, the leg motion in the run, the top menus.

Round 1, the body (fae8885)
- Skin layering: the skin shell and the eyes draw on camera layer 1 after a depth clear (`drawScene`, `skinLayerOn`), so with the skin fully on nothing under it can show through. Skin peel now fades the skin out and the muscles in (`st.skinOwn`); `uPeel` is kept at 99. Depth nudge in `tissue()` (`uBias`): muscle 4 mm, vessels and nerves 2 mm toward the eye, so the stack order is right without changing any sizes.
- Eyes: wet white with a soft shine, coloured iris, dark pupil (`eyeMaterial`).
- Height and weight: sliders start at the average, fit build (male 172 cm / 154 lb, female 167 cm / 137 lb); `resetBuild()` at boot and on back-navigation; range inputs have `autocomplete=off`.
- Face and scalp muscles (`FACE_M`, `headMap`, `faceMuscles`): 18 thin sheets laid on the head skin, from frontalis to the scalp's epicranial aponeurosis. Facts in `MFACTS`, searchable.
- Nerves (`drawnNerves`): a branching tree (brain, cord, plexuses, named nerves) that thins toward fingers and toes, following each body's own bone centres.

Round 2, tours (e8a8547)
- Every tour and guided lesson shows only its own system and puts the view back afterwards (`saveView`/`restoreView`, `VIEW`). Changing system or body by hand drops the saved view.
- Camera flies to each part (`focusOn`): the right-hand one of a pair, from the side it faces.
- The muscular tour stalled because hundreds of muscles glowed one by one and her muscles were built at the switch. Now the glow goes through shared materials (`st.selPools`, at most 60 single parts) and her body is built during the male half.
- Skin tour: cut-out block (`SKIN_BLOCK_STEPS`, `buildSkinBlock`, `skinBlock`) after the Skin stop: epidermis, dermis (hair roots, sweat glands, nerve endings, capillaries), fat layer, muscle with fascia.
- One heartbeat: the Coronary vessels group no longer catches brain, leg and gut arteries with "marginal" or "descending branch" in their names.
- Fight or flight: arm bones turn as solid pieces (`rigBones`, `aRig` attribute: 1 trunk/leg, 2 upper arm, 3 forearm and hand); legs unchanged. Gold markers on the adrenal glands (`runAdr`) and a close-up at that stop. Fixed: since Round 1 the lesson showed only the eyes (skin-full rule now skips moving lessons).
- Nerve signal: starts at the right index fingertip and follows the drawn median nerve (`NPATH`, `nerveUpPts`), with a faint skin outline and a touch ring.
- Hearing: the ear starts at real size in place on the head, then moves out (×3) and its parts pull apart (`o.place`, `o.expl`); back together for the nerve stops.
- How bones heal: the femur snaps (two clipped copies, flash, chips, the lower piece shifts) and is set straight from stop 2.

Round 3, Evolution (f5bb449)
- Before: every era showed the same modern body with one part lit, so nothing changed (proof sheet r3-before). Now `EVFX.era0…era13` + `evoFx(key)` change the body for each stop and undo it when the stop closes: fish fin, jaw bones into the ear, overlapping eye views, opening under the skull, Lucy's height (110 cm), big toe into line, longer thumb and stone tool, Homo erectus grows and runs, colon shrinks, brain grows (600→1,350 cm³), long low erectus skull, voice box drops, ancestral tail, milk digestion.
- The Evolution tab's "See it on the body" plays the same effect (`info.efx`).
- Fixed: the Hand bones group caught little-toe bones. Early primates now shows the eyes; Stone tools shows the hand bones.

Unfinished / ideas
- The body has no separate voice-box cartilages; era 11 draws one on top of the windpipe.
- The skin block's layers are drawn thicker than true scale (said in the narration).
- Evolution effects could get a short spoken line of their own; the fish fin could swing into the arm shape.
- Labels follow bent limbs since 2026-12-14 (round 5).

## 2026-11-23 Third request: menus, Gut cards, vitals, tour card, real Evolution shapes (one commit)
Owner was away and said: don't ask, choose, list choices at the end. Phone smoothness first.

What changed
- Menus: the option you're on gets a tinted outline and a ✓ (seg buttons, tabs, species list, chips, running tour, current lesson). The top buttons show the current pick: `sectionBtn()` ("Evolution: Chimpanzee", "Section: Body · Male", tab title) and `learnBtn()` ("Tour: …", "Lesson: …", "Quiz: …"). `menuTick` refreshes them every 400 ms.
- Section menu has a new "Evolution · body shape" picker (`#spList`, `SP_MENU`, `setSpecies`): Modern human, Chimpanzee, Lucy, Homo habilis, Homo erectus, Neanderthal, Early primate. Tapping one reshapes the body and shows a card. Tours, lessons and quizzes reset it to Modern human (`spReset`).
- Body reshaping runs on the graphics chip (`MORPH_GLSL`, `tqMorph`, uniforms `uMorph uMo0..3 uML`), with a matching JS copy (`morphPt`) for eyes, overlays and camera. Per species (`SPECIES`): arm and leg length, braincase height/length/width, face forward, jaw, brow ridge, chin, head tilt, pelvis width/height (bones only, `uBone`), crouch, forward lean, overall size. `moTo/moTick` animate; `moCull` turns off view culling while reshaped.
- Evolution stops 2–12 now use real shapes (`evShape`): early primate, chimp, Lucy (110 cm, both bodies), habilis, erectus (grows from Lucy and runs), brain stop blends early erectus skull → ours, sapiens stop blends ours ↔ erectus, voice stop blends ape face ↔ ours, tail stop goes tailed ancestor → human. Stops 0, 1, 13 (fish fin, ear bones, milk) are unchanged. Proof: before/after sheets made in the session scratchpad (compare1/compare2/species).
- Gut microbiome tab: every row (where they live, jobs, phyla, history) is tappable; a card sticks to the bottom with "What it is" / "What it does" and "See it on the body". The tapped row is highlighted. On the body, tapping stomach, small or large intestine adds a "Gut microbes here" line (pack `partNote`, `packNotes`).
- Vitals: "–" button shrinks it to a beating heart (beat follows heart rate); remembered in localStorage `ca-vitals`. Hidden automatically during spoken tours and the systems tour (`stage.touring`), not during lessons (Fight or flight uses it).
- Tour and lesson cards: ▾ collapse button (`#stMin`, `#lMin`) shrinks to a one-line pill; tap it to open again. The camera is shifted up by the card's height (`camera.setViewOffset`, `VOFF`, `coverNow`, ResizeObserver) so the card never covers the part or the skin block (checked: skin block centre 76 px above the card top at phone size).

Unfinished / ideas
- Tapping the body while reshaped hits the un-reshaped shape; name labels are hidden while reshaped.
- Neanderthal is in the picker only (no Evolution stop of its own).
- Headless Edge won't go below ~490 px wide; phone checks were done in a 390×844 frame.

## 2026-11-23 Fourth request, 4 rounds (commits 6755c09, 013b80f, 832bdca, fd557b6)
The owner started this one away and then came back: before each round, explain the plan in plain words, ask one question at a time, and wait for the answer.

Round 1, every layer follows the bones (6755c09)
- New per-vertex attribute `aSeg` (arm, leg), worked out once per body by `segGrid`/`segPart`/`segTick`. The skin is turned into 1 cm cubes, its inside is found, and trunk, arm and leg lines are grown through the inside only. Used by `tqPose` and `tqMorph` instead of the distance guess (0 = not worked out yet, so the shader falls back). Takes about half a second per body while a pose or reshape is on.
- Elbows: an upper-arm and forearm tuck (`uTuck`, `uTuck0`) keeps them at the sides. Toe skin follows the big toe (`uToe`, `uToeT`). The pelvis reshape applies to the skin too.
- Fixed the black blotches on the female skin: the skin's depth copy sits a hair behind (polygonOffset +1/+4).
- Skulls measured: the erectus skull is long and low (H/L 0.46) and ours is taller and rounder (0.60). These match the real data, so they were left unchanged.

Round 2, phone controls (013b80f)
- No tap-to-activate. One finger scrolls the page; two fingers turn the body (slide) and zoom (pinch). Double-tap the body to switch to one-finger spin mode, and double-tap again to switch back (`TAP`, `TT`, `orbitBy`). A single tap opens a part after 300 ms, so a double tap doesn't open one.

Round 3, accuracy check (832bdca)
- All ~2,300 part names, every tour, lesson, quiz and muscle fact were checked.
- `FIXN`/`fixNames` rewrites source names as each manifest loads (HTH → hypothalamus, amygdala nuclei, Atlas/Axis, vertebra names, permanent teeth, liver and lung segments, …). Add new name fixes there.
- The male brain ventricles (were in male-card.bin) and lacrimal bones (were in male-nerv.bin) were copied into male-nerv.bin and male-skel.bin, and their manifest rows were repointed (scratchpad script move.ps1). Old bytes are still in the old files, unused.
- Group patterns were widened so every part has a group. New muscle group: "Tongue, throat and voice box". The papillary muscles stay without a group (a stop for them showed only the chest wall).
- Female has six lumbar vertebrae in her source model. Hiding the sixth left a gap, so the owner chose to keep it as "Sixth lumbar vertebra (a variation)", with card lines on L5 and L6.
- The wrist flexor retinacula stay hidden (an older rule in `ensure`).

Round 4, first-run tutorial (fd557b6)
- `GUIDE` / `TUT_STEPS` / `tutStart` / `tutGo` / `tutPlace` / `tutEnd`: spotlight (dims everything but one control) with a bubble, Next/Back/Skip, Esc and arrow keys. There are 11 steps, and the "Moving the body" step has touch wording on phones and mouse wording on desktop.
- It runs once after the body loads (localStorage `ca-tutorial`), but not while a tour, lesson or quiz is running. Settings › How to use this app › Replay tutorial runs it again.
- The owner chose that the old first-time touch hint (`hintShow`) no longer shows, because the tutorial covers it.
- Note: the AI tutor already uses the name `TUT`. Don't reuse it.

Unfinished / ideas
- The Neanderthal skull is about 1 cm long compared with real data. This was offered to the owner, who hasn't answered yet.
- The female "dura mater" pieces have no group.

## 2026-11-25 Fifth request, 3 rounds (commits 789c21f, 640345e, f0b0f77)
Same way of working: plan in plain words, one question at a time, test only what changed, push after each round.

Round 1, tours (789c21f)
- Tour readout: `tourLayout()` moves `#stour` into the stage as a side panel (class `side`, at 760px wide or more) or under the stage (class `below`, and `body.tourbelow` makes the stage 52svh). `sideNow()` + `VOFF.x` shift the camera left with `setViewOffset`, `fit()` uses the free width (`frx`), and `labelPass` keeps labels in `Wf`.
- Spotlight: `tourSpot(list)` sets `st.spot`. In `apply()`, anything else fades to 0.07 and can't be picked. `tourSpotOff()` clears it in endPhase2/finishTour/closeSysTour. The owner chose "fade to a faint outline" and tours only; lessons keep their own card.
- Curved arrow: `TARR` + `tArrowTick()` (svg.tarrow) runs from the panel to the centre of the parts, and follows the Evolution shapes through `morphPt`.
- `setMenu(id)` stops a running tour or lesson (and its voice) when any menu opens.
- Pack stops can name their own parts with `re:` (with the group as a fallback): Early mammals, Our line splits, Traces of the past, Duodenum and jejunum, Ileum, Talk to the brain (vagus).
- The female body gets the male stomach, fitted into her (`FILL.dig`), because her source data has none.
- Desktop text is bigger (in `@media (hover:hover) and (pointer:fine)`), and cards and labels grow on hover. The zoom buttons and their tutorial step are gone. Ctrl + wheel zooms, and + / - still work.

Round 2, face and eyes (640345e)
- Eye-muscle stops: `st.spotEye` (from `EYE_M_RE`) hides the modelled face sheets (`p.faceSheet`) completely.
- Face muscles were checked against references. Buccinator fibres now run front to back, masseter slants down and back, and the occipitalis bellies stay apart at the midline. The rest of `FACE_M` was already right.
- Eyes (`eyeMaterial`): a softer iris edge, a softer limbal ring and pupil edge, an upper-lid shadow and less clearcoat. Lips: male `Lip` is #b07a70 and matte (in `skinShell`), and the female lip mask fades more softly. The owner judges these at normal viewing distance, not close-up.

Round 3, Evolution (f0b0f77)
- Fish stop `EVFX.era0`: a full Tiktaalik skeleton lying level beside the body at shoulder height, with its front fin hanging parallel to the arm at the arm's length (the owner chose this). `EV.noLbl` turns name labels off for this stop.
- Chimpanzee: `COAT` / `coatWanted()` / `coatTick()`. It's on for the picker's chimp or an Evolution stop with `EV.shape==='chimp'&&EV.whole`. The uniforms `uCoat`, `uCoatA` (wrist height, hand reach, ankle height) and `uCoatB` (eyes, neck, head centre) give the skin a dark matte coat with a bare face, hands and feet. `uBr` in `tqMorph` flattens her breasts (measured centre ±0.109, 1.206, base z 0.022). Eyes turn brown (`mat.userData.iris`). Hair, ponytail, hair tie, brows and pubic hair are hidden in `apply()`. The male genitals are only covered by the coat, not removed.
- `.fxcap` centres beside the tour panel (`--voff`), and during phone tours (`body.tourbelow`) it sits at the bottom of the stage.

Test notes
- The phone test copy needs `const PHONE=true` and only the `if(matchMedia('(hover:hover) and (pointer:fine)')...` line removed. Removing the other `.mouse` line breaks the page.
- A tour always plays the male body first, so to test the female body, call `evoFx('era0')` or `setSpecies` directly.

## 2026-12-11 New request: 5 rounds. Round 1 (done): tours and quizzes
Owner's answers: Long = one stop per group in each region; tours play only on the body that is chosen (no automatic male then female); add Deep dive (one stop per part) with Resume; a long part is named once, in the region where its middle sits.

What changed
- Old silent "Systems tour" (startTour/stopTour, #tourStart, tourPill/tourBar, autoRotate, space key, st.tour/st.tourT/TOUR_SEC) removed, with every stopTour() call and its help/tutorial text.
- Male / Female switch on the main view (`#sexHome`, top right of the stage, beside the side panel on desktop via `body.tourside`). It clicks the Section menu's `#sexSeg`, and `syncSexHome()` keeps them in step. Changing the body during a tour ends it, as before. New tutorial step "Male or female" (12 steps now). The scale/triangle readout moved under it.
- Learn › Tours: "Full body tour" row on top, then the 11 systems, then Evolution and Gut. Each system row and the full row offers Short, Long and Deep dive with a length estimate (`tourEstimates`, from the chosen body's manifest plus her FILL rows and the face muscles). Evolution and Gut have Short and Long only (they have no part list to dive into). Tours never switch bodies (`switchSex` is only used by tests now). Loop replays on the same body.
- Engine: `TR.mode` ('short'|'long'|'deep'), `TR.seq` (list of system ids; `FULL_ORDER` for the full tour: skel, musc, card, resp, lymph, dig, endo, uri, repro, integ, nerv), `TR.si`. `stepsNow()` loads system `TR.seq[TR.si]` and builds its stops; `endPhase2` moves to the next system; Back at the first stop of a system goes to the last stop of the one before. `prefetchNext()` loads the next system 3 s into the current one. `TR.run` guards a tour started twice.
- Deep dive Resume: `localStorage ca-deep-<tour id>-<sex>` = {si, i, title, sub}. Saved at every deep stop, cleared when the tour finishes, shown as a "Resume" button with the stop name.

How the regions work
- `REGIONS` (10, head to toe), `bodyRegion(sex, centre)` and `regionBox(sex, region, sys)`, in body-local space (like `boxL`). Heights `REG_Y` per body are measured from each body's own spine: neck ends between C7 and T1 (male 1.448, female 1.387), chest between T12 and L1 (1.138 / 1.126), abdomen at L5 (1.005 / .935), pelvis just below the hip joint (.795 / .725), thigh just above the knee (.515 / .48), lower leg just above the ankle (.135 / .14). Arms: distance (< 9 cm) from the shoulder, elbow, wrist and fingertip line built from `POSE`; the upper arm stops 3.5 cm above the elbow; the wrist sits 60% of the way from elbow to fingertip.
- A part goes in the region holding the middle of its box. The skin (`isSheet`: integ part named skin…) is in every region.
- Camera: `focusOn(list, whole, box, pick)` frames the stop's parts clipped to the region box (at least 14 cm each way). Region and Long stops frame the whole region, and the camera stays put through a region's group stops. Deep part stops frame the part itself (right-hand one of a pair). Limb boxes are on the right-hand side.
- Skin tour: the intro, Head and neck and End stops frame the head and face. The cut-out block (`SKIN_BLOCK_STEPS`) comes right after the Head and neck region. The pelvis stop looks at the right hip from the side and a little behind (`b.az=-1.9`), and the thigh stop at the outer thigh (`b.az=-1.25`). Pubic hair is named but never labelled (`NOLBL`). Checked by stepping every skin stop, Short, Long and Deep, on both bodies.
- Text: Short region stop = "Region. Here: groups." plus each group's description the first time it comes up. Long group stop = "Group. (description first time) name, name, and name." Deep = region stop, a group stop (first time only), then "Name." for each part. Lists use a final comma so a group called "Ribs and sternum" reads clearly.

Voice and pacing
- `say()`: one utterance per sentence, and lists of names split at commas into pieces of about 16 words (some voices stop after about 15 s). A stop moves on only after its speech has ended and at least `TOUR_MIN` (2.5 s) after it began. Watchdog per piece = words / 1.4 per second / rate + 3 s. The end is also detected by polling `speechSynthesis.speaking`, but only after `onstart`.
- If there's no `onstart` within 5 s (or a not-allowed/synthesis error), `voiceFail()` cancels, shows `#sndChip` "Tap to turn sound on" and carries the stop on timed. Tapping the chip (or Unmute) re-enables the voice from the tap. Headless Edge reports `speaking=true` forever without speaking, which is why only onstart counts.
- `kickVoice()` speaks "Starting the tour." straight from the tap that starts a tour (Android/iPhone need a tap behind speech). The voice list reloads on every `voiceschanged`. Any speak within 150 ms of a cancel is delayed (Android drops it otherwise). Lessons use the same `say()`.

Labels instead of the arrow
- `TARR`, `tArrowTick`, `svg.tarrow` and their CSS removed.
- `LBL.tour` (Set or null): while a tour runs, the label pass renders and labels only the current stop's parts (`minPix` 2, up to 9 per side on a phone, 30 on desktop), even with labels off in Settings. `LBL.on` is never changed, so the setting is back when the tour ends (`tourLabelsOff`). Highlight: `#lbls.tour` / `#lblSvg.tour` (brighter, bigger, outlined in the system colour). Whole-body stops (intro and end) show none.
- Fixed while testing: the skin and eyes draw on camera layer 1, so the label raycast now uses the part's own layer.

Coverage check (`tourCheck()`, run through the test hook)
- For each body and system: every part the body loads for that system and every manifest row must be named by Long and by Deep dive. Result: nothing missing in either mode on either body. Counts are unique names (left and right merged), Long = Deep:
  - male: skeletal 183, muscular 235, cardiovascular 431, nervous 132, respiratory 38, digestive 64, integumentary 6, endocrine 3, lymphatic 2, urinary 4, reproductive 8
  - female: skeletal 181, muscular 235, cardiovascular 243, nervous 229, respiratory 45, digestive 57, integumentary 7, endocrine 3, lymphatic 14, urinary 14, reproductive 32
- Hidden on purpose (the only exceptions): flexor retinaculum of both wrists (male, stored with the nerves; the `ensure` rule hides every retinaculum); her six MakeHuman eye surfaces (sclera, iris, pupil; replaced by the modelled eyeballs); her "capsule of the liver" (`HIDE_F`).
- `TJUNK` was removed: entheses, surfaces, "set of" muscles and drawn nerves are now named too (a drawn nerve under the name of the nerve it stands for, `keyOf`).

## Quizzes removed (round 1, Dec 2026)
To be rebuilt as multiple choice once the information is finished. What was removed and where it was:
- Find-it quiz: the `Q` object, `startQuiz/nextQ/quizClick/finishQuiz/endQuiz/quizPool`, best-score helpers (`bestKey/getBest/setBest`) and the `qModeSeg` (Groups / Named structures) sat in the "quiz" section just before `toast()`. The `#quizBar` overlay was on the stage (`.quizbar` CSS), and Learn › Quizzes (`#quizBox`, `#qStart`) was a third Learn tab. `bodyTap`, Escape, hover, labels, coverNow, lessons, the tutor and the packs API all checked `Q.on`; those checks are gone.
- After-tour quiz: `finishTour` offered "Start the quiz" (find-it quiz for systems, groups after Short, parts after Long).
- Evolution and Gut multiple-choice quizzes: `startMCQ/showMCQ/answerMCQ` in the tour section, reading `pack.quiz`. The question lists `EVO_QUIZ` and `GUT_QUIZ` are still in the pack code (5 questions each, `{q, a:[3 answers], c:correct index}`) but no longer registered (a comment marks each `AnatomyPacks.register` call).
- Profile scores: `renderScores()` listed `ca-best-<sex>-<system>-<group|part>` and `ca-best-tour-<pack>`. Profile now shows a note. The saved keys are left in localStorage.
- Wording updated: learnBtn ("Quiz:" gone), the tutorial's Learn and three-dot steps, About ("spoken tours and guided lessons"), the end of a guided lesson ("Lesson complete."), the Mixed systems note. The AI tutor can still "Quiz me" in chat; that is not one of the removed quizzes.

Unfinished / ideas
- Deep dive of the Full body tour is about 80 minutes per body; the cardiovascular Long tour names about 430 vessels.
- Labels during a tour use the resting pose; a label can sit on a part that is hidden behind another lit part (it points at the nearest visible pixel).
- Evolution and Gut stops are not split by region (they follow their own story).
- Region heights are fixed numbers per body, measured once. If the bodies change, measure again (spine levels C7/T1, T12/L1, L5).

## 2026-12-11 Round 2 (done): lock and phone gestures, tap to zoom, All systems, muscle peel
Owner's answers: keep three-finger up/down and add a one-finger strip on the right edge (Moto phones can take a screenshot with three fingers: Settings > Gestures > Three-finger screenshot); a tap in another region while zoomed goes straight to that region.

Gesture map (lock = `st.lock`, `setLock()`, button `#lockBtn`; on at every start, never saved)
- Touch, locked: 1 finger turns (orbit, with a glide after letting go, `gxTick`), 2 fingers pinch to zoom and twist or slide to turn, 3 fingers move the body up and down only (`panY`, clamped from the feet to the top of the head). The strip `#panStrip` (right edge, touch screens only, hidden in tours) does the same with one finger. The page never scrolls from the canvas (touch-action none).
- Touch, unlocked: 1 finger scrolls the page (touch-action pan-x pan-y); 2 fingers still turn and zoom.
- Tap = one finger, moved 8 px or less, under 600 ms, never two fingers. Fires at once (no double-tap wait). `pickNear()` also tries points 8 and 20 px around the finger, so a tap beside a thin bone counts.
- Mouse: drag turns (OrbitControls, mouse only, pan and zoom off in it), right-drag or Shift+drag = `panY`, wheel zooms while locked and scrolls the page while unlocked, Ctrl+wheel always zooms. Keys: L toggles the lock, Esc zooms out one level (then clears the selection).
- Why the body used to let go: the canvas allowed browser panning, so Chrome could take a one-finger drag as a scroll and cancel it (pointercancel); the double-tap spin mode changed touch-action mid-gesture; and a tap outside switched spin mode off. Now touch is our own code on touch events (`GX`, implicit capture plus pointer capture), OrbitControls is off for touch, and every change in finger count re-anchors (`gxAnchor`), so 1→2→3→1 fingers never jump (checked: camera moves per event stay steady through the changes).
- Removed: double-tap spin mode (`TAP`, `TT`, `setActive`, `st.active`, `#turnBtn`, `.turnbtn`, `#stage.active`). `orbitBy` is kept and used by the new code.
- Corner toolbar: `.tlcorner` (top left) holds the vitals box and, under it, `#stageBar` (lock; the heart `#vHeart` sits beside the lock when the vitals box is shrunk; room for Round 3's heart icon). `#stage.vitmin` marks the shrunk box (not `vmin`: that class name is the minimise button's). Labels keep clear of both (`labelLayout`).

Tap to zoom (`ZM`, `zoomTap`, `zmRegion`, `zmSub`, `zoomOut`, `zmReset`; in the tour-regions section)
- Level 0 whole body → tap → level 1 region (Round 1's `bodyRegion`; limbs on the tapped side; framed to the union of its sub-area boxes; az = the current camera direction, except the skin's hip and thigh views from `regionBox` (side, never at the groin)) → tap → level 2 sub-area (box nearest the hit point; of its views the one nearest the camera's direction) → tap → the part's card. At levels 0 and 1 a tapped part is selected and lit with its name (`LBL.tour` for that part if labels are off) but no card (`st.sel.quiet`, `renderCard`). A tap in another region (or the other arm or leg) goes to that region. `zoomOut()` steps back one level (Zoom out button `#zoomOut`, Esc); level 1 → 0 flies back to where the camera was before zooming. HUD line: "Right hand and wrist · Skeletal", "Right index finger · All systems".
- Off during tours, lessons, the tutorial and Evolution stops; a tour, lesson or body change ends the zoom (`zmTick` in `menuTick`). Zooming never changes what is visible.
- Evolution shapes: boxes are carried through `morphPt(…, MO.cur)`; the tap point is the nearest sub-area centre on screen (the raycast hits the resting body). Height and weight: `fit()` applies `bodyRoot.matrix`.
- Sub-areas (`SUBS`, generated by `_wip/subs.py` from bone boxes dumped from each body, right side; mirrored for the left when paired):
  - Head and neck: face, eyes, ear (paired), jaw and teeth, top of the head, back of the head, neck (front / back)
  - Chest and upper back: front of the chest, side of the chest, upper back and shoulder blade, collarbone (paired)
  - Abdomen and lower back: upper abdomen, around the navel, lower abdomen, flank (paired), lower back
  - Pelvis and hips: hip joint, buttock (paired), sacrum and tailbone, front of the pelvis (box starts 3 cm above the hip joint and is looked at from the front, so it is never centred on the genitals)
  - Shoulder and upper arm: shoulder joint, armpit, front / back of the upper arm
  - Elbow and forearm: front / point of the elbow, front / back of the forearm
  - Hand and wrist: wrist, palm / back of the hand, thumb, index, middle, ring, little finger
  - Thigh: front / back / outer thigh, inner thigh (lower part, away from the groin)
  - Knee and lower leg: front / back of the knee, shin / calf
  - Ankle and foot: ankle, heel, arch, top of the foot, big toe, small toes
- Fixed on the way: a tap could never pick the skin or the eyes (they are on camera layer 1 and the raycaster only tested layer 0). `pickAt` now enables all layers.

All systems
- "All systems" is now Mixed with every system ticked (`isAll()`); `st.mode` is never 'all' any more. So the ticks always match, and the skin rule of Single/Mixed applies: with the skin fully on, nothing under it is drawn at all (the skin layer is drawn last after a depth clear); slide Skin peel to look inside. In All, tapping a system chip makes it the main one (it is not removed); choosing Mixed from All goes back to the main system alone.
- Speed: with four or more systems on, `U.uDetail` = 0 turns off the fine fibre and grain shading (`tissueH`). With more than three systems on, `refresh()` loads the main system first (the body shows and is usable) and brings the rest in one at a time with a short pause between. Parts under the full skin are not drawn.
- Frame rate, phone size 390×844, CPU throttled 4×, headless Edge (software drawing, so only the comparison counts; two runs each): All with the skin on: about 8 fps before (1.43 M triangles, the skin was hidden and every system drawn) → 22 to 26 fps now (0.06 M, just the skin). All with the skin peeled to see inside (2.4 M triangles): 6 to 8 fps before, 7 to 9 fps now, the same within the noise. Single system: 25 to 35 fps, unchanged.

Muscle peel
- Slider 0–3 in steps of 0.01 (`#peel`, full-width row, 30 px thumb, names under the track). Each layer fades across its own third (`peelO(layer, v)`); the deepest stays. Label: "all showing", "peeling the outer layer", "outer layer peeled", … (`peelTxt`).
- A jump (tap on the track, arrow key, Page Up/Down, Home/End, or `setPeel(v, true)` from code) glides there over 1.2 s of real time (`PEEL`, `peelTick`); dragging follows the finger. Arrow keys move one whole layer. Tours, lessons and view restore set it at once (`setPeel(0,false,true)`), as before.
- The layers are worked out ahead of time: `muscleLayersIdle()` runs a few muscles per idle slice after the muscles and the skin load (`attach` schedules it; about 8–11 s for 466 muscles in the test browser, without blocking). `mlWarm()` then prepares each muscle's own material, so the first fade does not stall. Changing see-through no longer sets `needsUpdate` (it is not part of the shader; checked: no new programs), which removed a stall each time a layer started to fade. The muscle-below-the-cut rule (`uPeelOn` 2) is unchanged.

Tests run: phone size (one-finger turn, pinch, three-finger and strip up/down, 1→2→3→1 finger changes, no page scroll while locked, page scroll when unlocked), tap to zoom male and female in skeletal, muscular and All systems (hand → finger → card, foot, knee, eyes, the other foot while zoomed, the hip with the skin on), Zoom out and Esc, desktop mouse and keys, chimpanzee shape. Regression: Short, Long and Deep dive tours start and step and end the zoom; lessons; Evolution and Gut tabs and tours; tutorial (12 steps, "Tap to zoom in" and "Moving the body" rewritten); vitals; cross-section; height and weight. No script errors.

Unfinished / ideas
- All systems with the skin peeled still draws about 2.4 M triangles in about 2,400 pieces. Merging pieces per system would cut the draw calls but would need a new way to pick and light single parts.
- With a chimpanzee or other shape on, the zoom box is the reshaped box's corners, so a long chimp arm frames a little wide.
- A heel tapped from the front lands on whatever is in front of it (the top of the foot); turn the body to tap the heel.

## 2026-12-11 Round 3 (done): the vital signs monitor becomes a lesson
Owner's answers: (a) on a phone the open monitor is a sheet over the top of the stage and the body shrinks into the space below it; (a) lessons that change the body state (Fight or flight) open the monitor and close it again at the end if they opened it.

How it is built (search for "the vital signs monitor (round 3")
- Corner toolbar `#stageBar`: heart `#vHeart` (beats at the current rate, `--beat` set in `vitTick`), then lock. The panel `#vPanel` (class `.vitals`) sits under it inside `.tlcorner`. Closed at every start; `ca-vitals` is no longer read or written (the key is left alone). The old minimise button (`#vMin`, `setVitMin`, `vitMin`, `#stage.vitmin`) is gone.
- State `VM` {open, card, byLesson, walk, lbl, talk}. `vmOpen()`, `vmClose()`, `vmCompact(on)`, `vmHome()`, `vmCard(k)` with k in hr, bp, rr, co, o2, ecg. Closed by: the heart again, the × (`#vClose`), Esc (capture listener; during the walkthrough Esc stops the walk instead), opening any menu (`setMenu`), a tour starting (`vitTick`). While closed or during a tour, `vitHidden()` is true and the numbers and trace are not drawn.
- Room for it: `VOFF.u/ut` (stage narrower than 700 px: the camera's picture is scaled into the space under the panel with `setViewOffset`, so nothing is covered and taps still pick right) and `VOFF.l/lt` (wide stage: panel at the left, picture shifted right). Both ease in `vOffTick`. `vmFit()` caps the panel: phone 63% of the stage (75% with a card or the walkthrough), wide 88%; the panel scrolls inside (`.vbody`), the readout stays on top; on a phone the trace hides behind cards other than the ECG one (`.carded`). The Male/Female scale text hides under it on a phone (`#stage.vmopen`). Name labels stop short of it (`labelLayout`). A lesson's caption (`.fxcap`) moves below it (`--fxtop`).
- In a lesson the panel is small (`.compact`, like the old 212 px box, units hidden); tapping a number opens it fully. Lessons with `scn` (Fight or flight) open it (`VM.byLesson`) and `endLesson` closes it again; restoreView puts the body state back.
- Body state: Rest / Exercise / Sleep `#scnSeg` moved from Settings into the panel, with the menus' tinted ✓ style. Everything that sets it from code goes through `setScn(v)` (restoreView, startLesson), which updates the buttons and the note `#scnNote`. Numbers still ease (stepPhysio, unchanged).
- Cards: `CARDS[k]` {t, short, b()} built into `#vCardBody`; `RB` range bars (`rbar(key,label)` with the normal range in green, or the five blood pressure categories in colour, a live white marker and R E S marks for Rest, Exercise and Sleep), `rkey()` the colour key; `LIVE` texts (`[data-live]`) and the bars update every 0.25 s from `drawVitals` → `vmLive()`. Every reading is a button (Enter works on desktop); the trace is a button (`.ecgbtn`).
- Read aloud: `#vSay` → `vmTalk(true)` reads the card's headings, paragraphs and list items (not the bars or the practice, `.nosay`) with `say()`, so mute and speed are the tour voice's (`VO`); pressing it while muted unmutes. `#vRate` is the shared speed.
- ECG: grid squares are now 0.2 s (20 over the 4 s screen). If the trace was hidden for a while it is redrawn whole (`ecgT`), so no stale pieces. Labels: `ecgLabels(on)` freezes the trace and `ecgMarks()` picks the newest whole beat clear of the sweep gap and the edges, then P (left of its bump), QRS (beside the spike top) and T (right of its bump) are drawn with tinted bands. Tap the trace or "Label one beat" again to run it.
- Walkthrough: "▶ Walk me through it" (`#vWalkBtn`) and Learn › Guided lessons › "Reading the vital signs monitor" (`#vmLesson`, added after the LESSONS cards, not in LESSONS) → `vmWalkStart()`: HR, BP, Resp, Output, SpO₂, ECG, each lit (`.hi`) and its short text read with the live value; it moves on 1.4 s after the voice (or the reading time when muted). Back / Next / Stop, Esc stops.
- Tutorial: step 11 of 13 "Heart and lock" (`#stageBar`) with the owner's wording; "The three-dot menu" step no longer mentions the body state. First-run check: with storage cleared, on a slow uncached connection, the tutorial opened 0.8 s after the body finished loading (311 parts), so it does run once on first open; nothing needed fixing.

Blood pressure practice (inside the BP card)
- A canvas (`#bpCv`): an arm with a cuff that swells with pressure, the bulb (squeezes on Pump), the stethoscope at the elbow, "Wrist pulse: ♥ / gone", and an aneroid dial 0–300 mmHg. State `BP`; `bpReset` takes the true numbers from the current body state ± 4 / ± 3 mmHg, so the readout above is not quite the answer.
- Pump (adds 30, then 12 near the top; tells you when the wrist pulse has gone and when you are 20–30 past it) → Let it down (3 mmHg a second) → tap "First sound" and "Last sound". Thumps play once per heartbeat (at the body state's rate) only between the true top and bottom numbers, louder or more muffled by Korotkoff phase; the needle twitches each beat, most near the average pressure. It ends 12 below the bottom number and shows "You heard … The true numbers were …", with green (true) and white (yours) marks on the dial.
- Sound: Web Audio only (`bpThump`: a triangle tone 200→95 Hz plus a short band-passed noise tap, pitched a little high so a phone speaker plays it; `bpNoise` for the pump squeeze). The AudioContext is made and resumed from the Pump tap, which phones require. The loop runs only while the BP card is open.

Sources checked Dec 2026 (numbers on the cards)
- Blood pressure categories (normal < 120 and < 80; elevated 120–129 and < 80; stage 1 130–139 or 80–89; stage 2 ≥ 140 or ≥ 90; severe > 180 and/or > 120; higher category counts): 2025 AHA/ACC/multisociety Guideline for the Prevention, Detection, Evaluation and Management of High Blood Pressure in Adults (Hypertension, Aug 2025; doi 10.1161/HYP.0000000000000249), as summarised by acc.org and newsroom.heart.org press releases (13 Aug 2025), the AMA ("New BP guideline: 5 things physicians should know") and heart.org/bplevels (call 911 with symptoms above 180/120; wait a minute and retest).
- How to measure: heart.org "Monitoring your blood pressure at home" (bare arm, supported at heart level, back supported, feet flat, legs uncrossed, no caffeine / exercise / smoking 30 min before, two readings one minute apart); 5 minutes' quiet rest is in the 2017 and 2025 AHA/ACC guidelines.
- Pulse: MedlinePlus "Pulse" (count 30 s × 2, or 60 s), Cleveland Clinic "How to take your pulse" (60–100 bpm), Mayo Clinic "How to take your pulse" (two fingertips, never the thumb, one carotid at a time).
- Breathing rate 12–20: American Lung Association "Respiratory rate" and MedlinePlus "Vital signs" (sources differ: Cleveland Clinic 12–18, some 12–16; the card uses the common 12–20).
- Cardiac output 4–8 L/min (about 5), stroke volume about 70 mL, > 35 L/min in elite athletes: StatPearls (NCBI) "Physiology, Cardiac Index" and "Physiology, Cardiac Output". Fick principle 1870 and thermodilution (Ganz and Swan, 1970s): standard physiology history.
- SpO₂ 95–100 %, accuracy limits (skin pigmentation, nail polish, cold, movement): FDA "Pulse oximeters" page and FDA safety communication 19 Feb 2021; FDA discussion paper Nov 2023 on skin tone.
- History: Riva-Rocci cuff 1896; Korotkoff sounds 1905; Einthoven string galvanometer 1901–1903, Nobel Prize 1924; Floyer's Physician's Pulse-Watch 1707; Aoyagi's pulse oximeter, early 1970s.

Tests run: phone 390×844 and desktop 1280×820. Opens with heart and lock only (both 44 px), heart beats at the rate; panel opens and closes (heart, ×, Esc, a menu, a tour), the body shrinks below it on the phone and moves right on desktop; Rest/Exercise/Sleep in the panel and gone from Settings; every reading opens its card (Enter too); read aloud on and off (unmutes); ECG labels on clean traces at rest and in exercise; BP practice (true 120/79, thumps from 119 to 82, result "off by 1 and 1"); the walkthrough steps, Back/Next/Finish, Esc; Fight or flight opens it small, switches to Exercise (HR 140 after 4 s), closes at the end and puts Rest back; tutorial 13 steps and first-run start. Regression: one-finger turn and pinch with the panel open, tap to zoom (hand, chimpanzee hand), Short/Long/Deep tours, lessons, Evolution and Gut tabs and tours, cross-section, height. No script errors. Frame rate, phone size, CPU 4× slower: about 40 fps closed, open, and with the practice running (no measurable cost).

Unfinished / ideas
- On a phone with a card open the body gets small (about 130 px tall); it is still visible and never covered.
- The practice can't be tested for loudness here: phone speakers vary, so the thumps were pitched up to about 100–200 Hz.
- With the monitor open the body is smaller, so name labels sit closer together and a drag that starts on a label does not turn the body (as before, just more likely).
- Exercise ECG spikes vary a little in height (sampling of the existing trace drawing).


## 2026-12-11 Round 4 (done): menus, Evolution quick access, Gut fix, menu history
Owner's answers: Mixed keeps the Systems menu open with a Done button (a); All systems closes the menu and shows the whole body straight on (owner's add-on); a stop from the Section menu goes straight to the body with Previous / Next stop on the card (a); real pictures on the cards, and ancestor shapes shown as a skeleton (a).

### Menu layout now
- **Section menu**: Section tabs (Body / Evolution / Gut microbiome) → "Evolution · jump to a stop" (one button per stop, date and title, scrolls inside itself, ✓ on the stop showing) → "Body shape · compare shapes on their own" (7 chips, each with a "Learn" link) and the shape's note. Male / Female is no longer here.
- **Systems menu**: Show (Single / Mixed / All systems, faint-behind tick) → **Body (Male / Female)** → in Mixed only, a bar "N systems on · Done" → system cycler, system chips, structure groups, search.
- **Systems button**: "Skeletal · Female" on wide screens; on a phone (≤600 px) the body goes on the small top line ("SYSTEMS · FEMALE" / "Skeletal") so both fit (`sysBtn`, `NARROW`).
- **Section button**: "Body"; "Evolution: <stop title>" while a stop is showing; "Gut microbiome: <item>" while a Gut item is showing; "Body shape: <species>" for a chip; the tab title while a tab is open.
- Male / Female: the home switch, the Systems-menu switch and code all go through `setSex(sex)` (which works `#sexSeg`); both switches show ✓.

### Evolution quick access
- The list is built from the pack's own `ERAS` (the pack now registers `eras:ERAS` and `go(i)`), so a new stop appears by itself. The pack's code runs the first time the Section menu opens (`evoPack()`); its tab is still built only when opened.
- `go(i)` (pack) = exactly what "See it on the body" does in the tab: `api.show(...)` with `efx:'era'+i`, `evo:i` and the picture. Card: picture, date tag, title, text, "‹ Previous stop · n / 14 · Next stop ›".
- The Evolution tab also got a picture and "‹ Previous stop / Next stop ›" on every stop (scrolls the timeline to that stop).
- Body-shape chips → their stop: Modern human → Homo sapiens; Chimpanzee → Our line splits from chimpanzees; Lucy → Walking upright; Homo habilis → Stone tools; Homo erectus → Homo erectus: built to run; Early primate → Early primates (`SP_STOP`, matched by title). Neanderthal has no stop: its Learn opens a Neanderthal card (`SPECIES.neander.learn`).
- Neanderthal card facts and sources: 400,000–40,000 years ago, Europe to the Altai; brain about 1,200–1,750 cm³, height about 1.5–1.75 m, stocky, short forearms and shins (Natural History Museum, London, "Who were the Neanderthals?"); interbreeding about 47,000 years ago, 1–2 % Neanderthal DNA in people with roots outside Africa, immune and skin genes among those kept (Iasi et al., Science 2024; Sümer et al., Nature 2024; Berkeley news summary Dec 2024). "Not our ancestors but our closest relatives" (sister group).

### Real pictures and the skeleton view (owner: the reshaped skin "looks like an alien with wings painted brown")
- Cause: the ancestor shapes stretch a modern human skin; the chimp also got a dark brown coat, and long arms pulled out from the shoulders read as wings.
- Now: while the body is in an ancestor's shape (a chip, or a stop that reshapes the whole body), the skin and hair are hidden and the **skeleton** is drawn in that shape (`BONES`, `bonesWanted`, `bonesTick` in `coatTick`, a line in `apply()`; the skeleton loads if needed). Back to Modern human, the skin comes back. Stops that only reshape the head (A growing brain, Homo sapiens, A voice box set low) keep the see-through skin as before. The old chimp coat code is still there but is hidden by the skeleton view.
- Pictures: Wikimedia Commons, free licences, loaded only when a card opens (500 px; 960 px when tapped). Each card shows the caption and "author · licence · Wikimedia Commons" linking to the file page. Tap the picture to see it bigger; ×, a tap or Esc closes it (`#imgBox`). If a picture can't load (offline) the space just stays hidden.
- Stops: Tiktaalik model, Harvard (CC0, Ryan Schwark) · Morganucodon (CC BY-SA 3.0, FunkMonk) · Darwinius fossil (CC BY-SA 2.5, Franzen et al.) · Sahelanthropus skull, Senckenberg (CC0, Daderot) · Lucy reconstruction, National Museum Prague (CC BY 3.0, Anagoria) · Laetoli footprints cast (CC BY-SA 3.0, Momotarou2012) · Oldowan tools, Timiryazev Museum (CC0, A. Sigachev) · Turkana Boy by Mauricio Antón (CC BY 4.0) · Homo erectus head, NHM London (CC BY-SA 2.0, Werner Ustorf) · Sima de los Huesos skull 5 (CC BY-SA 4.0, Bjoertvedt) · Jebel Irhoud reconstruction, Neanderthal Museum (CC BY-SA 4.0) · Gray's Anatomy coccyx (public domain). No picture yet: "A voice box set low", "Still changing".
- Chips: Darwinius (early primate), chimpanzee, São Paulo Zoo (CC BY-SA 4.0, Wilfredo Rodríguez), Lucy (Prague), Homo habilis skull cast, Kulturama Zurich (CC BY-SA 3.0, Tiia Monto), Turkana Boy (erectus), Neanderthal man, NHM London (CC BY-SA 2.0, Werner Ustorf). Modern human has none (the body is the picture).

### The Gut immune fix
- What happened: Gut and Evolution share one "See it on the body" routine (`packApi.show`). It closed the tab without remembering where you came from, so the Section button fell back to "Body · Male" and the Section menu showed "✓ Body" and "✓ Modern human", which looked like Evolution had been switched to Modern. Gut never actually changed the species (checked).
- Fix: `show` now records where it came from (`NAV.evo` = stop number, `NAV.gut` = item name and the selection it made). Section button: "Gut microbiome: Train the immune system" etc. Gut items never change the Evolution picks (species chip stays, checked with Lucy chosen); Evolution stops never change the Gut tab's open row or card (checked through all 14 stops with the Colon card open). Showing a Gut item still clears a stop's own effect (as before), so the gut is shown on the plain body.
- Checked: all 10 "See it on the body" buttons in the Gut tab, plus the card's own button (immune). The other rows (phyla, history) only open the card inside the tab and don't touch the body.

### Single / Mixed / All
- Before: Mixed kept the menu open with no way to finish but tapping outside. Now a Done bar ("3 systems on · Done") closes the menu and frames the systems.
- All systems closes the menu, resets tap-to-zoom and shows the whole body straight on (facing you).
- All 6 switches tested (single↔mixed, single↔all, mixed↔all): the ticks always match what is drawn, no leftover hidden parts or stuck labels.

### Menu history (ready for Home and Back; no buttons yet)
- In plain words: the app keeps a short diary of "where you are". Each line notes which menu is open, which tab, whether the heart monitor is open, which Evolution stop or Gut item is on the body, the tap-to-zoom level, the body (male/female), the system, and Single/Mixed/All. A new line is written after any of these change (menus, tabs and the monitor write one straight away; the rest are picked up within 0.4 s). If nothing changed, no line is added. It keeps the last 40.
- `nav.go({menu|tab|vitals|evo|gut})` is the one way to open and close menus, tabs, the monitor, stops and Gut items; the top-bar buttons, tabs, Back to the body, the heart, the Evolution list and Previous / Next stop all use it.
- `nav.back()` goes to the line before (undoing zoom, stop or Gut item, tab, monitor, menu, body and view as needed). `nav.home()` closes everything and goes to the plain body view. `nav.history()` lists the diary. Tested: tab → stop → plain body → home.

### Tests (phone 390×844 frame and desktop 1280×820)
- Male/Female in sync from the home switch, the Systems menu and `setSex`; Systems button shows the body. Every stop from the Section menu (both bodies): right card, picture, Previous / Next, Section label, body effect. Chips and Learn links, Neanderthal card. Gut labels. Single/Mixed/All. Picture viewer and Esc. Evolution tab Previous / Next.
- Regression: tours (Short, Long, Deep dive, Evolution, Gut), lessons, tutorial (12 steps listed), cross-section, height, one-finger turn and pinch, tap-to-zoom on the hand (also in chimp shape), heart monitor open/closed (about 40 fps with 4× CPU slow-down, as before). No script errors.

Unfinished / ideas
- Two stops have no picture yet ("A voice box set low", "Still changing"); a larynx diagram and a lactase-persistence map would fit.
- On a phone the Section button cuts long stop titles ("Homo erectus: built…").
- Tapping the body while reshaped still hits the un-reshaped shape (old note).
- Home and Back buttons themselves: next round.

### Every button in the app (for the naming system)
| Where | Says now | What it does |
|---|---|---|
| Top bar | Section · (Body / Evolution: … / Gut microbiome: … / Body shape: …) | Opens the Section menu; shows where you are |
| Top bar | Systems · (Skeletal · Male) | Opens the Systems menu; shows the system and body |
| Top bar | Learn · (Tours / Tour: … / Lesson: …) | Opens the Learn menu; shows the running tour or lesson |
| Top bar | ⋮ (Profile and settings) | Opens Profile and Settings |
| Section menu | Body / Evolution / Gut microbiome | Shows the body, or opens that tab |
| Section menu | (each stop) "~date · Title" | Goes to that Evolution stop on the body |
| Section menu | Modern human, Chimpanzee, Lucy, Homo habilis, Homo erectus, Neanderthal, Early primate | Reshapes the body (as a skeleton) and shows its card |
| Section menu | Learn (beside each shape) | Opens the stop that shape belongs to (Neanderthal: its own card) |
| Systems menu | Single / Mixed / All systems | One system / several together / every system (closes the menu, body straight on) |
| Systems menu | Show the other systems faintly behind (tick box) | Ghosts the other systems |
| Systems menu | Male / Female | Picks the body |
| Systems menu | Done (Mixed only) | Closes the menu and frames the systems |
| Systems menu | ‹ / › | Previous / next system |
| Systems menu | (11 system chips) | Shows that system (Mixed: adds or removes it) |
| Systems menu | (structure groups, e.g. Skull 29) | Lights up and frames that group |
| Systems menu | (search results) | Goes to that part |
| Learn menu | Tours / Guided lessons | Switches the list |
| Learn menu | Short / Long / Deep dive / Resume (per tour) | Starts that spoken tour |
| Learn menu | (each lesson) and ▶ 1. Part … | Starts the lesson, or one part of it |
| Learn menu | Reading the vital signs monitor | Starts the monitor walkthrough |
| Learn menu | (body conditions from packs) | Lights up the affected parts |
| ⋮ menu | Profile / Settings | Switches the page |
| ⋮ menu | Light / Dim / Dark | Look of the app |
| ⋮ menu | Off / Key parts / As many as fit | Name labels on the body |
| ⋮ menu | Show flow along vessels and nerves (tick box) | Moving flow |
| ⋮ menu | Real time / Slow ×4 | Speed of heartbeat and breathing |
| ⋮ menu | Add / Remove (add-on packs) | Adds or removes a pack |
| ⋮ menu | Replay tutorial | Runs the first-run tutorial again |
| Stage | Male / Female (top right) | Picks the body (same as the Systems menu) |
| Stage | ♥ (heart) | Opens / closes the vital signs monitor |
| Stage | 🔒 (lock) | Locks or unlocks the body (L key) |
| Stage | 🔊 Tap to turn sound on | Starts sound for a tour |
| Stage | ⤺ Zoom out | Zooms out one level |
| Stage | (side strip) | Moves the body up and down (phone) |
| Stage | (name labels) | Picks that part |
| Stage | Ask the tutor / × / Ask / Stop | Opens, closes and uses the AI tutor |
| Vital signs monitor | ▶ Walk me through it | Reads each reading aloud in turn |
| Vital signs monitor | × | Closes the monitor |
| Vital signs monitor | HR / BP / Resp / Output / SpO₂ / ECG trace | Opens that learning card |
| Vital signs monitor | Rest / Exercise / Sleep | Body state |
| Vital signs monitor | ← Back / 🔊 Read aloud / speed | Card controls |
| Vital signs monitor | Pump / Let it down / First sound / Last sound / Again | Blood pressure practice |
| Vital signs monitor | Label one beat | Freezes the ECG and labels P, QRS, T |
| Vital signs monitor | Back / Stop / Next (Finish) | Walkthrough controls |
| Tour card | ▾ / × / Back / Pause (Play) / Next / Mute / Loop | Tour controls |
| Tour card (end) | Replay the tour / Close | After the last stop |
| Lesson card | ▾ / × / Mute / Back / Auto-play / Next | Lesson controls |
| Info card | (picture) | Shows the picture bigger (× closes) |
| Info card | ‹ Previous stop / Next stop › | Moves through the Evolution stops on the body |
| Below the body | Reset (height and weight) | Back to the average build |
| Tab page | ‹ Back to the body | Closes the tab |
| Evolution tab | See it on the body › | Goes to that stop on the body |
| Evolution tab | ‹ Previous stop / Next stop › | Scrolls the timeline |
| Gut tab | (each row) | Opens its card |
| Gut tab | See it on the body › / × | Goes to it on the body / closes the card |
| Tutorial | Skip / Back / Next | Tutorial controls |
| Home screen (under the top bar) | ‹ / › | Previous / next system, Single view (also swipe across the row, or [ and ]) |
| Home screen (under the top bar) | 03 / 11 · Skeletal | Opens the Systems menu |
| On the body | (each name label) | Opens that part's card (tap; a drag turns the body) |
| Part card | ☆ / ★ | Adds to / removes from My list |
| Part card | × | Closes the card (carries on a paused tour) |
| Part card | Vocabulary (drop-down) | Pronunciation, root, terms, where it lies, connects to, picture |
| Vocabulary | 🔊 | Says the name |
| Vocabulary | (connects-to and neighbour names) | Flies to that part and opens its card |
| Vocabulary | (system name) | Switches to that system |
| Vocabulary | (picture) | Opens the picture big; pinch or wheel to zoom |
| Learn menu | Study lab | Opens the Study lab tab |
| Study lab | Parts / My list ★ | Which list to show |
| Study lab | System / Area | Picks the list |
| Study lab | (search box) | Finds parts by name, root or term |
| Study lab | (each part) | Flies to it, opens its card with Vocabulary open |
| Study lab | Picture / On the body | What the front of a study card shows |
| Study lab | Study cards | Starts the study cards for the list |
| Study card | (the card) / Space | Flips it |
| Study card | Still learning / Know it | Puts it back soon / moves it up a box |
| Study card | × / Esc | Stops the study cards |
| Settings › About | Picture credits | Lists every picture's author and licence |

## 2026-12-12 Round 5 (done): system cycle, tappable labels, vocabulary with real pictures, Study lab
Owner's answers: pictures are downloaded into `assets/img/` (a); full fact-checked entries and pictures for about 250 priority parts, a basic entry for the rest (a); a study card shows the real picture when there is one, otherwise the part glowing on the body, with a "Picture / On the body" switch (a).

### System cycle (home screen)
- One slim row (42 px) right under the top bar: `‹ ● 03 / 11 · Skeletal ›` (`#hCyc`, `hcPrev`, `hcMid`, `hcNext`). Same order as the Systems menu cycler, wraps round at both ends.
- Each step switches to Single view and that system on the current body (`hcStep`: leaves Mixed/All, then `setSys`). Swipe across the row (left = next), or press `[` and `]` on a keyboard. Tapping the name opens the Systems menu.
- Kept in step by `hcSync()`, called from `renderInfo()` (so the menu cycler, ticks and Systems button all agree) and from `menuTick` (every 0.4 s). During a tour or lesson the arrows are disabled and the row says "Locked while the tour plays" / "Locked during the lesson". The menu history (Round 4) records the system as before.

### Every name label is a button
- The labels (`#lbls button`) take no pointer events, so a drag that starts on a name still turns the body. The body's own tap code (`bodyTap`, used by both the touch gestures and the mouse click) asks `labelAt(x,y)` first: each label's tap area is at least 32 px tall, and where two overlap the nearer centre wins. A clean tap opens the part's card (`labelTap` → `selectPart`). Tab reaches the labels and Enter opens them (their own click handler).
- Pressed look (`.press`) while a finger or the mouse is down on a label; on desktop the label under the mouse grows (`.hov`, `LBL.hot`).
- Works for normal labels, tour labels and zoom labels. During a tour a label tap pauses the tour (`LBL.resume`); the card's × closes the card and carries the tour on.
- The card has a × (`#cardX`) and a ☆ (`#cardStar`). On a phone a label tap scrolls just enough that the card's name and first lines show under the body (`cardIntoView`).

### Vocabulary (how it is stored)
- Source: `_wip/vocab_src.txt` (one line per entry: key | name patterns | say it | root | other names | official Latin | key terms | connects to | Wikipedia article for the picture). `_wip/vocab_gen.py` checks it (every "connects to" must be another entry, every bare term must be in the shared term list) and writes `vocab.json`; `_wip/imgbuild.py` adds the pictures and writes `vocab_app.json`; `r5patch.py` puts it at the end of `index.html` as `<script type="application/json" id="vocabData">`. It is not read until the first card opens (`vocData()`), so first load is no slower (measured: 7 to 9 s with the processor slowed 4×, before and after).
- One entry per name: left and right share it (`vNorm` drops "left", "right", "of left"…), and both bodies use the same data. An exact name match wins; otherwise the first pattern that fits (families such as "rib", "finger phalanx", "cervical vertebra", "forearm flexors"). Vessels only take heart and vessel entries (so "dorsal metacarpal vein" is not read as a metacarpal).
- The drop-down shows: the name, a sound-it-out spelling and 🔊 (the app voice); the root and what it means, other names, the official Terminologia Anatomica name where it differs; key terms with one-line meanings; where it lies (area, side or midline, and its nearest neighbours above/below — proximal/distal in a limb —, in front/behind, nearer/further from the midline, worked out from the model); connects to (buttons that fly to the nearest matching part, same side first); its systems; "See the real thing" (picture, caption, author, licence, link). Open/closed is remembered on the device (`ca-vocab-open`).
- Parts with no entry get a basic one: area, side, neighbours and systems from the model, "coming soon" for the root and pronunciation, and "Image coming soon" (a picture that fails to load turns into the same line; never a broken image).

### Pictures
- `assets/img/<name>.webp` (at most 800 px, WebP quality 75) and `assets/img/t/<name>.webp` (128 px thumbnails for the Study lab list). Loaded only when the drop-down is open or the list is showing (`loading=lazy`). The Round 4 Evolution and body-shape pictures moved here too (`wmUrl` now points at `assets/img`); they work offline.
- All from Wikimedia Commons, public domain or CC0 / CC BY / CC BY-SA, no cadaver or dissection photos (checked by eye on contact sheets). Mostly Gray's Anatomy (1918) plates, OpenStax, BodyParts3D renders, Blausen, Scientific Animations, plus a few MRI/X-ray images and photos of living eyes and lips. Removed on checking: a dog (the "canine tooth" article's picture), an elephant (penis), elephant skin, a foot photo, a rib-bone photo, a video, and one GFDL picture (not allowed). The breast diagram first picked was swapped for the Gray's Anatomy plate, because its own description says it is now thought to be wrong.
- The picture viewer now zooms: pinch on a phone, the mouse wheel on a desktop; a zoomed picture moves with one finger or the mouse; × or Esc closes it.
- The full credit list is in Settings › About › Picture credits (built from the data when opened) and below.

### Coverage (part names on each body, left and right counted once)
A part "has an entry" when a full vocabulary entry covers it (its own or its family's, for example every rib uses "rib"). "Has a picture" counts the parts whose entry has a picture. All other parts get the basic entry and "Image coming soon". 277 full entries, 258 pictures in all (243 for parts and 15 for Evolution and body shapes), 9.8 MB in `assets/img/`.

| System | Male: parts / entry / picture | Female: parts / entry / picture |
|---|---|---|
| Heart and vessels | 439 / 142 / 142 | 87 / 58 / 58 |
| Digestive | 43 / 43 / 43 | 58 / 58 / 58 |
| Endocrine | 3 / 3 / 3 | 0 |
| Skin | 5 / 5 / 5 | 6 / 6 / 6 |
| Lymphatic | 2 / 2 / 2 | 14 / 14 / 14 |
| Muscles | 218 / 216 / 215 | 8 / 8 / 7 |
| Nervous | 121 / 118 / 118 | 218 / 169 / 169 |
| Reproductive | 8 / 8 / 8 | 32 / 32 / 32 |
| Respiratory | 25 / 25 / 24 | 43 / 43 / 41 |
| Skeletal | 183 / 180 / 179 | 52 / 44 / 44 |
| Urinary | 4 / 4 / 4 | 14 / 14 / 14 |
| **All** | **1051 / 746 / 743** | **532 / 446 / 443** |

Still basic: on the male body about 300 small vessel names (branches of branches), on the female body some brain and spinal-cord subdivisions (49), 29 vessel names, 8 small bone-tissue names. Missing pictures: trapezium (none free and clear found), two airway parts and one muscle family.

### Study lab (Learn menu, third tab)
- Parts: pick a system and an area (Whole body or the ten Round 1 areas). It lists every part there head to toe, left and right merged, with a thumbnail and its pronunciation (first 80, then "Show more"). On the female body it includes the male muscles and bones she borrows. Tapping one closes the menu, flies the body to the part, lights it and opens its card with Vocabulary open.
- Search by name, root or term ("femur", "Latin for thigh", "carpal", "sieve" → ethmoid). Names that start with the word come first, then entries whose name or root match, then entries whose terms match.
- My list: the ☆ on any card. Kept on this device (`ca-mylist`) by system and name, so it works on both bodies.
- Study cards: up to 40 cards from the list on screen. The front is the picture (Picture) or the part glowing on the body with all name labels hidden (On the body; also used when a part has no picture). Tap to flip: name, pronunciation, root. "Still learning" puts the card back three cards later; "Know it" moves it up a box. Boxes are saved per body, system and part (`ca-study`), and the next session starts with the lowest boxes. No scores, no tests. × or Esc stops.

### Tutorial and help
- New steps: Change system (the cycle row), Names are buttons, Vocabulary, Study lab. The Section step was out of date (it still said Male/Female is there) and now describes the Section menu as it is.
- About text: labels, vocabulary, Study lab; keys `[` `]`.

### Tests (phone 390×844 frame and desktop 1366×860)
- Cycle: tap (03 → 04), swipe right (back to 03), wrap (01 ‹ → 11), keys `]` and `[`, menu cycler and Systems button agree, locked during a tour (and unlocked after). Row 42 px; the body view is the same height as before.
- Labels: a drag that starts on "Femur" turns the body and opens nothing; a tap 12 px below the label's centre opens the femur card; mouse click opens; Tab + Enter opens; tour: a tap pauses, × resumes; zoom labels open their card.
- Vocabulary: femur (FEE-mur, Latin "thigh", 9 terms, proximal hip bone / distal patella, connects to hip bone, tibia, patella; Tibia flies to the right tibia with Vocabulary open), uterus on the female body, picture opens, zooms, Esc closes.
- Study lab: skeletal whole body (head to toe), hand (scaphoid, lunate, trapezium…), searches, My list, study cards (labels hidden, flip, Still learning, Know it, saved boxes, ×), female reproductive and muscles.
- Regression (scripts reg2, reg3b): Short/Long/Deep dive tours, lesson, Evolution and Gut tabs and tours, tutorial, cross-section, height, vital signs, chimp hand zoom. No errors.


### Picture credits (all from Wikimedia Commons)
Changes made to every picture: resized to at most 800 px on the long side and saved as WebP (quality 75), plus a 128 px thumbnail in `assets/img/t/`. Nothing else was changed (no crops, no edits). CC BY and CC BY-SA credits show on each card under the picture.

| File (assets/img/) | Used for | Author | Licence | Source |
|---|---|---|---|---|
| Frontal_bone_lateral3.webp | frontal bone | Anatomography | CC BY-SA 2.1 jp | https://commons.wikimedia.org/wiki/File:Frontal_bone_lateral3.png |
| Parietal_bone_posterior2.webp | parietal bone | Anatomography | CC BY-SA 2.1 jp | https://commons.wikimedia.org/wiki/File:Parietal_bone_posterior2.png |
| Temporal_bone_lateral5.webp | temporal bone | Anatomography | CC BY-SA 2.1 jp | https://commons.wikimedia.org/wiki/File:Temporal_bone_lateral5.png |
| Occipital_bone_lateral2.webp | occipital bone | Anatomography | CC BY-SA 2.1 jp | https://commons.wikimedia.org/wiki/File:Occipital_bone_lateral2.png |
| Sphenoid_bone_lateral_view.webp | sphenoid bone | Anatomography | CC BY-SA 2.1 jp | https://commons.wikimedia.org/wiki/File:Sphenoid_bone_-_lateral_view.png |
| Orbital_bones.webp | ethmoid | The original uploader was Je at uwo at English Wikipedia. | CC BY 2.5 | https://commons.wikimedia.org/wiki/File:Orbital_bones.png |
| Illu_facial_bones.webp | nasal bone, vomer | Uploaded by Arcadian | Public domain | https://commons.wikimedia.org/wiki/File:Illu_facial_bones.jpg |
| Lacrimal_bone_lateral_view6.webp | lacrimal bone | Anatomography | CC BY-SA 2.1 jp | https://commons.wikimedia.org/wiki/File:Lacrimal_bone_-_lateral_view6.png |
| Maxilla_anterior.webp | maxilla | Anatomography | CC BY-SA 2.1 jp | https://commons.wikimedia.org/wiki/File:Maxilla_anterior.png |
| Palatine_bone_animation_02.webp | palatine bone | Polygon data were generated by Database Center for Life Science | CC BY-SA 2.1 jp | https://commons.wikimedia.org/wiki/File:Palatine_bone_-_animation_02.gif |
| Mandible_bone_animation_02.webp | mandible | Polygon data were generated by Database Center for Life Science | CC BY-SA 2.1 jp | https://commons.wikimedia.org/wiki/File:Mandible_bone_-_animation_02.gif |
| 712_Hyoid_Bone.webp | hyoid bone | OpenStax College | CC BY 3.0 | https://commons.wikimedia.org/wiki/File:712_Hyoid_Bone.jpg |
| Gray192.webp | inferior nasal concha | Henry Vandyke Carter | Public domain | https://commons.wikimedia.org/wiki/File:Gray192.png |
| Gray1003.webp | incisor, premolar | Henry Vandyke Carter | Public domain | https://commons.wikimedia.org/wiki/File:Gray1003.png |
| Gray1008.webp | canine tooth | Henry Vandyke Carter | Public domain | https://commons.wikimedia.org/wiki/File:Gray1008.png |
| Lower_wisdom_tooth.webp | molar | No machine-readable author provided. Gleam~commonswiki assumed | CC BY-SA 3.0 | https://commons.wikimedia.org/wiki/File:Lower_wisdom_tooth.jpg |
| Blausen_0863_ToothAnatomy_02.webp | gingiva | BruceBlaus. When using this image in external sources it can be cited  | CC BY 3.0 | https://commons.wikimedia.org/wiki/File:Blausen_0863_ToothAnatomy_02.png |
| Zygomatic_bone_anterior.webp | zygomatic bone | Anatomography | CC BY-SA 2.1 jp | https://commons.wikimedia.org/wiki/File:Zygomatic_bone_anterior.png |
| Larynx_external_en.webp | laryngeal ligaments, thyroid cartilage | Olek Remesz | CC BY-SA 2.5 | https://commons.wikimedia.org/wiki/File:Larynx_external_en.svg |
| Tonsils_diagram.webp | soft palate muscles | Unknown | Public domain | https://commons.wikimedia.org/wiki/File:Tonsils_diagram.jpg |
| C1_lateral.webp | atlas | Anatomography | CC BY-SA 2.1 jp | https://commons.wikimedia.org/wiki/File:C1_lateral.png |
| C2_lateral.webp | axis | Anatomography | CC BY-SA 2.1 jp | https://commons.wikimedia.org/wiki/File:C2_lateral.png |
| Cervical_vertebrae_lateral2.webp | cervical vertebra | Anatomography | CC BY-SA 2.1 jp | https://commons.wikimedia.org/wiki/File:Cervical_vertebrae_lateral2.png |
| Thoracic_vertebrae_back5.webp | thoracic vertebra | Anatomography | CC BY-SA 2.1 jp | https://commons.wikimedia.org/wiki/File:Thoracic_vertebrae_back5.png |
| Lumbar_vertebrae_anterior.webp | lumbar vertebra | Anatomography | CC BY-SA 2.1 jp | https://commons.wikimedia.org/wiki/File:Lumbar_vertebrae_anterior.png |
| 716_Intervertebral_Disk.webp | intervertebral disk | Jmarchn | CC BY-SA 3.0 | https://commons.wikimedia.org/wiki/File:716_Intervertebral_Disk.svg |
| Sacrum_anterior_view04.webp | sacrum | BodyParts3D is made by DBCLS | CC BY-SA 2.1 jp | https://commons.wikimedia.org/wiki/File:Sacrum_-_anterior_view04.png |
| Coccyx_anterior_view02.webp | coccyx | BodyParts3D is made by DBCLS | CC BY-SA 2.1 jp | https://commons.wikimedia.org/wiki/File:Coccyx_-_anterior_view02.png |
| Second_rib_Gray.webp | rib | Henry Vandyke Carter | Public domain | https://commons.wikimedia.org/wiki/File:Second_rib_Gray.png |
| Costal_cartilages_frontal.webp | costal cartilage | Anatomography | CC BY-SA 2.1 jp | https://commons.wikimedia.org/wiki/File:Costal_cartilages_frontal.png |
| Sternum_composition.webp | manubrium, body of sternum | Anatomography | CC BY-SA 2.1 jp | https://commons.wikimedia.org/wiki/File:Sternum_composition.png |
| Xiphoid_process_frontal.webp | xiphoid process | Anatomography | CC BY-SA 2.1 jp | https://commons.wikimedia.org/wiki/File:Xiphoid_process_frontal.png |
| Clavicle_anterior_view.webp | clavicle | Anatomography | CC BY-SA 2.1 jp | https://commons.wikimedia.org/wiki/File:Clavicle_-_anterior_view.png |
| Pectoral_girdle_front_diagram.webp | scapula | LadyofHats Mariana Ruiz Villarreal | Public domain | https://commons.wikimedia.org/wiki/File:Pectoral_girdle_front_diagram.svg |
| Humerus_anterior_view.webp | humerus | Anatomography | CC BY-SA 2.1 jp | https://commons.wikimedia.org/wiki/File:Humerus_-_anterior_view.png |
| Radius_anterior_view2.webp | radius | Anatomography | CC BY-SA 2.1 jp | https://commons.wikimedia.org/wiki/File:Radius_-_anterior_view2.png |
| Ulna_anterior_view.webp | ulna | Anatomography | CC BY-SA 2.1 jp | https://commons.wikimedia.org/wiki/File:Ulna_-_anterior_view.png |
| Gray420.webp | interosseous membrane | Henry Vandyke Carter | Public domain | https://commons.wikimedia.org/wiki/File:Gray420.png |
| AnteriorViewOfRightScaphoid.webp | scaphoid | Adrien Charpy | Public domain | https://commons.wikimedia.org/wiki/File:AnteriorViewOfRightScaphoid.jpg |
| TwoAspectsOfRightLunate.webp | lunate | Henry Gray | Public domain | https://commons.wikimedia.org/wiki/File:TwoAspectsOfRightLunate.png |
| HandSkeletonWithTriqueterumHighlighted.webp | triquetral | Henry Gray | Public domain | https://commons.wikimedia.org/wiki/File:HandSkeletonWithTriqueterumHighlighted.png |
| Right_sidedPisiform.webp | pisiform | Adrien Charpy | Public domain | https://commons.wikimedia.org/wiki/File:Right-sidedPisiform.jpg |
| RightTrapezoid.webp | trapezoid | Leo Testut | Public domain | https://commons.wikimedia.org/wiki/File:RightTrapezoid.jpg |
| Right_sidedCapitate.webp | capitate | Henry Gray | Public domain | https://commons.wikimedia.org/wiki/File:Right-sidedCapitate.png |
| OsCrochuDroit.webp | hamate | Adrien Charpy | Public domain | https://commons.wikimedia.org/wiki/File:OsCrochuDroit.jpg |
| Metacarpal_bones_left_hand_01_palmar_view_with_label.webp | metacarpal | BodyParts3D is made by DBCLS. Rendering the image is by was_a_bee, usi | CC BY-SA 2.1 jp | https://commons.wikimedia.org/wiki/File:Metacarpal_bones_(left_hand)_01_palmar_view_with_label.png |
| Scheme_human_hand_bones_en.webp | finger phalanx, toe phalanx | Mariana Ruiz Villarreal; retouches by Nyks | Public domain | https://commons.wikimedia.org/wiki/File:Scheme_human_hand_bones-en.svg |
| Hip_bone_anterior_high_res.webp | hip bone | Anatomography | CC BY-SA 2.1 jp | https://commons.wikimedia.org/wiki/File:Hip_bone_anterior_high-res.jpg |
| Femur_anterior_view2.webp | femur, femoral condyle | Anatomography | CC BY-SA 2.1 jp | https://commons.wikimedia.org/wiki/File:Femur_-_anterior_view2.png |
| Knee_diagram.webp | patella, anterior cruciate ligament, posterior cruciate ligament, quadriceps tendon | Mysid | Public domain | https://commons.wikimedia.org/wiki/File:Knee_diagram.svg |
| Tibia_frontal_view.webp | tibia | Anatomography | CC BY-SA 2.1 jp | https://commons.wikimedia.org/wiki/File:Tibia_-_frontal_view.png |
| Fibula_anterior_view.webp | fibula | Anatomography | CC BY-SA 2.1 jp | https://commons.wikimedia.org/wiki/File:Fibula_-_anterior_view.png |
| Subtalar_Joint.webp | talus, calcaneus | Unknown | CC BY-SA 3.0 | https://commons.wikimedia.org/wiki/File:Subtalar_Joint.svg |
| Gray268_Navicular_bone.webp | navicular bone | Henry Vandyke Carter | Public domain | https://commons.wikimedia.org/wiki/File:Gray268_-_Navicular_bone.png |
| CuboidOfRightFoot.webp | cuboid bone | Henry Gray | Public domain | https://commons.wikimedia.org/wiki/File:CuboidOfRightFoot.png |
| Cuneiform_bone_animation01.webp | cuneiform bone | BodyParts3D is made by DBCLS. | CC BY-SA 2.1 jp | https://commons.wikimedia.org/wiki/File:Cuneiform_bone_animation01.gif |
| Metatarsal_bones01_superior_view.webp | metatarsal | BodyParts3D is made by DBCLS. | CC BY-SA 2.1 jp | https://commons.wikimedia.org/wiki/File:Metatarsal_bones01_-_superior_view.png |
| SesamoidBonesOfFoot.webp | sesamoid bone | Jmarchn | CC BY-SA 3.0 | https://commons.wikimedia.org/wiki/File:SesamoidBonesOfFoot.svg |
| Gray349.webp | meniscus | Henry Vandyke Carter | Public domain | https://commons.wikimedia.org/wiki/File:Gray349.png |
| Gray345.webp | patellar ligament | Henry Vandyke Carter | Public domain | https://commons.wikimedia.org/wiki/File:Gray345.png |
| Knee_medial_view.webp | collateral ligament of knee | National Institute of Arthritis and Musculoskeletal and Skin Diseases | Public domain | https://commons.wikimedia.org/wiki/File:Knee_medial_view.gif |
| Gray1194.webp | cricoid cartilage | Henry Vandyke Carter | Public domain | https://commons.wikimedia.org/wiki/File:Gray1194.png |
| Gray950.webp | arytenoid cartilage | Henry Vandyke Carter | Public domain | https://commons.wikimedia.org/wiki/File:Gray950.png |
| Gray952.webp | corniculate cartilage | Henry Vandyke Carter | Public domain | https://commons.wikimedia.org/wiki/File:Gray952.png |
| Gray956.webp | cuneiform cartilage | Henry Vandyke Carter | Public domain | https://commons.wikimedia.org/wiki/File:Gray956.png |
| Gray958.webp | epiglottis | Henry Vandyke Carter | Public domain | https://commons.wikimedia.org/wiki/File:Gray958.png |
| MRI_of_human_eye.webp | extraocular muscles | The original uploader was Genesis12 at English Wikipedia. | CC BY 2.5 | https://commons.wikimedia.org/wiki/File:MRI_of_human_eye.jpg |
| Eyemuscles.webp | levator palpebrae superioris | Edelhart Kempeneers | Public domain | https://commons.wikimedia.org/wiki/File:Eyemuscles.png |
| Sternocleidomastoideus.webp | sternocleidomastoid | Image:Gray385.png modified by Uwe Gille | Public domain | https://commons.wikimedia.org/wiki/File:Sternocleidomastoideus.png |
| Sobo_1909_267.webp | platysma | Dr. Johannes Sobotta | Public domain | https://commons.wikimedia.org/wiki/File:Sobo_1909_267.png |
| Scalenus.webp | scalene muscles | User:Mikael Häggström | Public domain | https://commons.wikimedia.org/wiki/File:Scalenus.png |
| Digastricus.webp | digastric | Image:Gray385.png modified by Uwe Gille | Public domain | https://commons.wikimedia.org/wiki/File:Digastricus.png |
| Mylohyoid_muscle.webp | mylohyoid | User:Mikael Häggström | Public domain | https://commons.wikimedia.org/wiki/File:Mylohyoid_muscle.PNG |
| Infrahyoid_muscles.webp | hyoid muscles | Mikael Häggström. When using this image in external works, it may be c | Public domain | https://commons.wikimedia.org/wiki/File:Infrahyoid_muscles.png |
| Genioglossus.webp | tongue muscles | Image:Gray1019.png modiefied by Uwe Gille | Public domain | https://commons.wikimedia.org/wiki/File:Genioglossus.png |
| Musculus_splenius_capitis_marked.webp | splenius capitis | modified by Uwe Gille | Public domain | https://commons.wikimedia.org/wiki/File:Musculus_splenius_capitis_marked.png |
| Gray410.webp | pectoralis major | Henry Vandyke Carter | Public domain | https://commons.wikimedia.org/wiki/File:Gray410.png |
| Pectoralis_minor.webp | pectoralis minor | Original: ‍Användare:Chrizz Vector: Pixelsquid🎱 | CC BY-SA 3.0 | https://commons.wikimedia.org/wiki/File:Pectoralis_minor.svg |
| Deltoideus.webp | deltoid | Original: sv:Användare:Chrizz | CC BY-SA 3.0 | https://commons.wikimedia.org/wiki/File:Deltoideus.png |
| Trapezius.webp | trapezius | Unknown | CC BY-SA 3.0 | https://commons.wikimedia.org/wiki/File:Trapezius.png |
| SerratusMagnus.webp | serratus anterior | Leo Testut | Public domain | https://commons.wikimedia.org/wiki/File:SerratusMagnus.jpg |
| Rhomboideus_major.webp | rhomboid | modified by Uwe Gille | Public domain | https://commons.wikimedia.org/wiki/File:Rhomboideus_major.png |
| Levator_scapulae.webp | levator scapulae | modified by Uwe Gille | Public domain | https://commons.wikimedia.org/wiki/File:Levator_scapulae.png |
| Shoulder_joint_bf.webp | rotator cuff | Jmarchn | CC BY-SA 3.0 | https://commons.wikimedia.org/wiki/File:Shoulder_joint_bf.svg |
| Teres_major.webp | teres major | User:Mikael Häggström | Public domain | https://commons.wikimedia.org/wiki/File:Teres_major.PNG |
| Subclavius_muscle_frontal2.webp | subclavius | Anatomography | CC BY-SA 2.1 jp | https://commons.wikimedia.org/wiki/File:Subclavius_muscle_frontal2.png |
| Gray389_Erector_spinae.webp | erector spinae | Henry Vandyke Carter | Public domain | https://commons.wikimedia.org/wiki/File:Gray389_-_Erector_spinae.png |
| Gray389.webp | deep back muscles | Henry Vandyke Carter | Public domain | https://commons.wikimedia.org/wiki/File:Gray389.png |
| Respiratory_system.webp | diaphragm | Theresa knott | CC BY-SA 3.0 | https://commons.wikimedia.org/wiki/File:Respiratory_system.svg |
| Intercostal_muscle.webp | intercostal muscles | Henry Gray; modified by user:gautehuus | Public domain | https://commons.wikimedia.org/wiki/File:Intercostal-muscle.jpg |
| Transversus_thoracis.webp | transversus thoracis | modified by Uwe Gille | Public domain | https://commons.wikimedia.org/wiki/File:Transversus_thoracis.png |
| DeepNapeMuscles.webp | serratus posterior | Leo Testut | Public domain | https://commons.wikimedia.org/wiki/File:DeepNapeMuscles.jpg |
| 1120_Muscles_that_Move_the_Forearm_Humerus_Flex_Sin.webp | biceps brachii | CFCF | CC BY-SA 4.0 | https://commons.wikimedia.org/wiki/File:1120_Muscles_that_Move_the_Forearm_Humerus_Flex_Sin.png |
| Triceps_brachii.webp | triceps brachii | Unknown | CC BY-SA 3.0 | https://commons.wikimedia.org/wiki/File:Triceps_brachii.png |
| MusclesAnt_rieuresDuBras.webp | brachialis | Adrien Charpy | Public domain | https://commons.wikimedia.org/wiki/File:MusclesAnt%C3%A9rieuresDuBras.jpg |
| Gray417_color.webp | brachioradialis | Henry Vandyke Carter | Public domain | https://commons.wikimedia.org/wiki/File:Gray417_color.PNG |
| Coracobrachialis_muscle05.webp | coracobrachialis | Anatomography | CC BY-SA 2.1 jp | https://commons.wikimedia.org/wiki/File:Coracobrachialis_muscle05.png |
| Gray1232.webp | anconeus | Henry Vandyke Carter | Public domain | https://commons.wikimedia.org/wiki/File:Gray1232.png |
| Gray413.webp | pronator teres | Henry Vandyke Carter | Public domain | https://commons.wikimedia.org/wiki/File:Gray413.png |
| PronatorQuadratus_SurroundingAnatomy.webp | pronator quadratus | George A. Piersol | Public domain | https://commons.wikimedia.org/wiki/File:PronatorQuadratus%26SurroundingAnatomy.jpg |
| CroquisSupinadorCorto.webp | supinator | Leo Testut | Public domain | https://commons.wikimedia.org/wiki/File:CroquisSupinadorCorto.jpg |
| Gray421.webp | forearm flexors | Henry Vandyke Carter | Public domain | https://commons.wikimedia.org/wiki/File:Gray421.png |
| Carpal_Tunnel.webp | forearm extensors | DoPhotoShop | CC BY-SA 3.0 | https://commons.wikimedia.org/wiki/File:Carpal-Tunnel.svg |
| Wrist_and_hand_deeper_palmar_dissection_en.webp | hand muscles | Wilfredo Rodríguez | CC BY-SA 3.0 | https://commons.wikimedia.org/wiki/File:Wrist_and_hand_deeper_palmar_dissection-en.svg |
| Illu_trunk_muscles.webp | external oblique | Unknown | Public domain | https://commons.wikimedia.org/wiki/File:Illu_trunk_muscles.jpg |
| Gray392.webp | linea alba | Henry Vandyke Carter | Public domain | https://commons.wikimedia.org/wiki/File:Gray392.png |
| Gray430_en.webp | iliopsoas | Jmarchn | CC BY-SA 3.0 | https://commons.wikimedia.org/wiki/File:Gray430-en.svg |
| Gluteus_maximus_3D.webp | gluteus maximus | BodyParts3D/Anatomography | CC BY-SA 2.1 jp | https://commons.wikimedia.org/wiki/File:Gluteus_maximus_3D.gif |
| Gluteus_medius_muscle08.webp | gluteus medius | Anatomography | CC BY-SA 2.1 jp | https://commons.wikimedia.org/wiki/File:Gluteus_medius_muscle08.png |
| Gluteus_minimus_muscle07.webp | gluteus minimus | Anatomography | CC BY-SA 2.1 jp | https://commons.wikimedia.org/wiki/File:Gluteus_minimus_muscle07.png |
| Piriformis.webp | deep hip rotators | Johannes Sobotta | Public domain | https://commons.wikimedia.org/wiki/File:Piriformis.jpg |
| Gray430_with_TensorFasciaLata_en.webp | tensor fasciae latae | Jmarchn | CC BY-SA 3.0 | https://commons.wikimedia.org/wiki/File:Gray430_with_TensorFasciaLata-en.svg |
| Anterior_Hip_Muscles_2.webp | iliotibial tract, gracilis, adductors | Beth ohara | CC BY-SA 3.0 | https://commons.wikimedia.org/wiki/File:Anterior_Hip_Muscles_2.PNG |
| Sartorius.webp | sartorius | modified by Uwe Gille | Public domain | https://commons.wikimedia.org/wiki/File:Sartorius.png |
| Illu_lower_extremity_muscles.webp | vastus muscles | Unknown | Public domain | https://commons.wikimedia.org/wiki/File:Illu_lower_extremity_muscles.jpg |
| Hamstrings.webp | hamstrings | BodyParts3D/Anatomography | CC BY-SA 2.1 jp | https://commons.wikimedia.org/wiki/File:Hamstrings.gif |
| Posterior_compartment_of_leg_popliteus_muscle.webp | popliteus | Polygon data were generated by Database Center for Life Science[2] | CC BY-SA 2.1 jp | https://commons.wikimedia.org/wiki/File:Posterior_compartment_of_leg_-_popliteus_muscle.png |
| Gray439.webp | gastrocnemius | Henry Vandyke Carter | Public domain | https://commons.wikimedia.org/wiki/File:Gray439.png |
| SoleusAndArch.webp | soleus | Johannes Sobotta | Public domain | https://commons.wikimedia.org/wiki/File:SoleusAndArch.jpg |
| Plantaris_muscle_posterior_view.webp | plantaris | Polygon data is generated by Database Center for Life Science | CC BY-SA 2.1 jp | https://commons.wikimedia.org/wiki/File:Plantaris_muscle_-_posterior_view.png |
| 1123_Muscles_of_the_Leg_that_Move_the_Foot_and_Toes_b.webp | calcaneal tendon | J. Gordon Betts, Kelly A. Young, James A. Wise, Eddie Johnson, Brandon | CC BY 4.0 | https://commons.wikimedia.org/wiki/File:1123_Muscles_of_the_Leg_that_Move_the_Foot_and_Toes_b.png |
| Tibialis.webp | tibialis anterior | Bildberabetning: sv:Användare:Chrizz. Original uploader was Chrizz at  | CC BY-SA 3.0 | https://commons.wikimedia.org/wiki/File:Tibialis.png |
| Gray442.webp | tibialis posterior | Henry Vandyke Carter | Public domain | https://commons.wikimedia.org/wiki/File:Gray442.png |
| Inferior_view_fibularis_longus_muscle_animation.webp | fibularis muscles | Polygon data were generated by Database Center for Life Science[2] | CC BY-SA 2.1 jp | https://commons.wikimedia.org/wiki/File:Inferior_view_fibularis_longus_muscle_-_animation.gif |
| Posterior_compartment_of_leg_flexor_hallucis_longus.webp | leg flexors and extensors | Polygon data were generated by Database Center for Life Science[2] | CC BY-SA 2.1 jp | https://commons.wikimedia.org/wiki/File:Posterior_compartment_of_leg_-_flexor_hallucis_longus.png |
| Gray444.webp | foot muscles | Henry Vandyke Carter | Public domain | https://commons.wikimedia.org/wiki/File:Gray444.png |
| Pelvic_Muscles_Male_Side.webp | pelvic floor muscles | BruceBlaus | CC BY-SA 4.0 | https://commons.wikimedia.org/wiki/File:Pelvic_Muscles_(Male_Side).png |
| CG_Heart.webp | left ventricle, right ventricle | DrJanaOfficial | CC BY-SA 4.0 | https://commons.wikimedia.org/wiki/File:CG_Heart.gif |
| Diagram_of_the_human_heart_cropped.webp | atrium, mitral valve, tricuspid valve, aortic valve, pulmonary valve, pulmonary trunk, pulmonary vein, inferior vena cava | Wapcaplet | CC BY-SA 3.0 | https://commons.wikimedia.org/wiki/File:Diagram_of_the_human_heart_(cropped).svg |
| Gray_internal_structure_of_heart.webp | interventricular septum | Henry Vandyke Carter | Public domain | https://commons.wikimedia.org/wiki/File:Gray_internal_structure_of_heart.png |
| Papillary_muscles.webp | papillary muscle | Mikael Häggström | Public domain | https://commons.wikimedia.org/wiki/File:Papillary_muscles.png |
| Coronary_arteries.webp | coronary arteries | Coronary.pdf: Patrick J. Lynch, medical illustrator derivative work: F | CC BY-SA 3.0 | https://commons.wikimedia.org/wiki/File:Coronary_arteries.svg |
| Gray491.webp | cardiac veins | Henry Vandyke Carter | Public domain | https://commons.wikimedia.org/wiki/File:Gray491.png |
| Blausen_0261_CoronaryVessels_Posterior.webp | coronary sinus | BruceBlaus. When using this image in external sources it can be cited  | CC BY 3.0 | https://commons.wikimedia.org/wiki/File:Blausen_0261_CoronaryVessels_Posterior.png |
| Aorta_segments.webp | aorta | User:Mikael Häggström, using source image by Edoarado | CC BY-SA 3.0 | https://commons.wikimedia.org/wiki/File:Aorta_segments.svg |
| Gray505.webp | superior vena cava | Henry Vandyke Carter | Public domain | https://commons.wikimedia.org/wiki/File:Gray505.png |
| Gray506.webp | brachiocephalic artery, common carotid artery, subclavian artery | Henry Vandyke Carter | Public domain | https://commons.wikimedia.org/wiki/File:Gray506.svg |
| Gray1174.webp | brachiocephalic vein | Henry Vandyke Carter | Public domain | https://commons.wikimedia.org/wiki/File:Gray1174.png |
| Axillary_limits.webp | axillary artery | Mikael Häggström. When using this image in external works, it may be c | Public domain | https://commons.wikimedia.org/wiki/File:Axillary_limits.PNG |
| Gray526.webp | brachial artery | Henry Gray | Public domain | https://commons.wikimedia.org/wiki/File:Gray526.png |
| Gray1237.webp | radial artery, ulnar artery | Rhcastilhos | Public domain | https://commons.wikimedia.org/wiki/File:Gray1237.svg |
| Hand_arteries.webp | palmar arch | A loose necktie | CC BY-SA 4.0 | https://commons.wikimedia.org/wiki/File:Hand_arteries.svg |
| 2134_Thoracic_Upper_Limb_Veins.webp | cephalic vein, basilic vein | OpenStax College | CC BY 3.0 | https://commons.wikimedia.org/wiki/File:2134_Thoracic_Upper_Limb_Veins.jpg |
| Gray558.webp | jugular vein | Henry Vandyke Carter | Public domain | https://commons.wikimedia.org/wiki/File:Gray558.png |
| Gray1032.webp | azygos vein | Henry Vandyke Carter | Public domain | https://commons.wikimedia.org/wiki/File:Gray1032.png |
| Gray532.webp | celiac trunk, common hepatic artery | Henry Vandyke Carter | Public domain | https://commons.wikimedia.org/wiki/File:Gray532.png |
| Superior_mesenteric_a.webp | mesenteric artery | The original uploader was Nephron at English Wikipedia. | Public domain | https://commons.wikimedia.org/wiki/File:Superior_mesenteric_a.gif |
| Gray591.webp | mesenteric vein | Henry Vandyke Carter | Public domain | https://commons.wikimedia.org/wiki/File:Gray591.png |
| Gray591_Portal_vein.webp | hepatic portal vein | Jmarchn | CC BY-SA 3.0 | https://commons.wikimedia.org/wiki/File:Gray591-Portal_vein.png |
| Volume_rendering_of_hepatic_veins_annotated.webp | hepatic vein | Mikael Häggström, M.D. Author info - Reusing images- Conflicts of inte | CC0 | https://commons.wikimedia.org/wiki/File:Volume_rendering_of_hepatic_veins,_annotated.jpg |
| Gray1188.webp | splenic artery | Henry Vandyke Carter | Public domain | https://commons.wikimedia.org/wiki/File:Gray1188.png |
| Gray1121.webp | renal artery | Henry Vandyke Carter | Public domain | https://commons.wikimedia.org/wiki/File:Gray1121.png |
| Gray1122.webp | renal vein | Henry Vandyke Carter | Public domain | https://commons.wikimedia.org/wiki/File:Gray1122.png |
| Iliac_artery_bifurcation_and_aorta.webp | common iliac artery | Mikael Häggström. When using this image in external works, it may be c | Public domain | https://commons.wikimedia.org/wiki/File:Iliac_artery_bifurcation_and_aorta.PNG |
| Iliac_veins.webp | common iliac vein | Gray's Anatomy | Public domain | https://commons.wikimedia.org/wiki/File:Iliac_veins.gif |
| Sobo_1909_573_574.webp | femoral artery | Dr. Johannes Sobotta | Public domain | https://commons.wikimedia.org/wiki/File:Sobo_1909_573-574.png |
| Femoral_triangle_diagram.webp | femoral vein | Craig Hacking | CC BY-SA 4.0 | https://commons.wikimedia.org/wiki/File:Femoral-triangle-diagram.jpg |
| Gray580.webp | great saphenous vein | Henry Vandyke Carter | Public domain | https://commons.wikimedia.org/wiki/File:Gray580.png |
| Gray553.webp | tibial arteries | Henry Vandyke Carter | Public domain | https://commons.wikimedia.org/wiki/File:Gray553.png |
| Circle_of_Willis_en.webp | cerebral arteries | Rhcastilhos | Public domain | https://commons.wikimedia.org/wiki/File:Circle_of_Willis_en.svg |
| Illu_conducting_passages.webp | tracheal cartilage | Lord Akryl, Jmarchn | Public domain | https://commons.wikimedia.org/wiki/File:Illu_conducting_passages.svg |
| 3D_Medical_Animation_Bronchus_Description.webp | main bronchus, lobar bronchus, segmental bronchus | https://www.scientificanimations.com | CC BY-SA 4.0 | https://commons.wikimedia.org/wiki/File:3D_Medical_Animation_Bronchus_Description.jpg |
| Gray962.webp | bronchopulmonary segment | Henry Vandyke Carter | Public domain | https://commons.wikimedia.org/wiki/File:Gray962.png |
| Lungs_diagram_detailed.webp | lung | Patrick J. Lynch, medical illustrator | CC BY 2.5 | https://commons.wikimedia.org/wiki/File:Lungs_diagram_detailed.svg |
| Gray854.webp | nasal cartilage | Henry Vandyke Carter | Public domain | https://commons.wikimedia.org/wiki/File:Gray854.png |
| Gray1030.webp | pharyngeal constrictors | Henry Vandyke Carter | Public domain | https://commons.wikimedia.org/wiki/File:Gray1030.png |
| Gray959.webp | laryngeal muscles | Henry Vandyke Carter | Public domain | https://commons.wikimedia.org/wiki/File:Gray959.png |
| tongue.webp | tongue | Mahdiabbasinv | CC BY-SA 4.0 | https://commons.wikimedia.org/wiki/File:%D8%B2%D8%A8%D8%A7%D9%86_tongue.jpg |
| Blausen_0780_SalivaryGlands.webp | salivary glands | BruceBlaus. When using this image in external sources it can be cited  | CC BY 3.0 | https://commons.wikimedia.org/wiki/File:Blausen_0780_SalivaryGlands.png |
| Tractus_intestinalis_esophagus.webp | esophagus | Olek Remesz | CC BY-SA 2.5 | https://commons.wikimedia.org/wiki/File:Tractus_intestinalis_esophagus.svg |
| Gray1046.webp | stomach | Henry Vandyke Carter | Public domain | https://commons.wikimedia.org/wiki/File:Gray1046.svg |
| Tractus_intestinalis_duodenum.webp | duodenum | Olek Remesz | CC BY-SA 2.5 | https://commons.wikimedia.org/wiki/File:Tractus_intestinalis_duodenum.svg |
| Illu_small_intestine.webp | jejunum, ileum | Unknown | Public domain | https://commons.wikimedia.org/wiki/File:Illu_small_intestine.jpg |
| Gray1075.webp | ileocecal valve | Henry Vandyke Carter | Public domain | https://commons.wikimedia.org/wiki/File:Gray1075.png |
| Tractus_intestinalis_cecum.webp | caecum | Olek Remesz | CC BY-SA 2.5 | https://commons.wikimedia.org/wiki/File:Tractus_intestinalis_cecum.svg |
| Tractus_intestinalis_appendix_vermiformis.webp | appendix | Olek Remesz | CC BY-SA 2.5 | https://commons.wikimedia.org/wiki/File:Tractus_intestinalis_appendix_vermiformis.svg |
| Tractus_intestinalis_intestinum_crassum.webp | colon | Olek Remesz | CC BY-SA 2.5 | https://commons.wikimedia.org/wiki/File:Tractus_intestinalis_intestinum_crassum.svg |
| Rectum_anatomy_en.webp | rectum | Armin Kübelbeck | CC BY 3.0 | https://commons.wikimedia.org/wiki/File:Rectum_anatomy_en.svg |
| Anatomy_Abdomen_Tiesworks.webp | liver | Tvanbr | Public domain | https://commons.wikimedia.org/wiki/File:Anatomy_Abdomen_Tiesworks.jpg |
| Gallbladder_organ.webp | gallbladder | BruceBlaus | CC BY-SA 4.0 | https://commons.wikimedia.org/wiki/File:Gallbladder_(organ).png |
| Digestive_system_showing_bile_duct.webp | bile ducts | File:Digestive system showing bile duct.png: Pueblo.gsa.gov derivative | Public domain | https://commons.wikimedia.org/wiki/File:Digestive_system_showing_bile_duct.svg |
| Blausen_0699_PancreasAnatomy2.webp | pancreas | BruceBlaus. When using this image in external sources it can be cited  | CC BY 3.0 | https://commons.wikimedia.org/wiki/File:Blausen_0699_PancreasAnatomy2.png |
| Mesentery_extending_from_the_duodenojejunal_flexure_to_the_ileocecal_junction_wi.webp | mesentery | [1] | CC BY-SA 4.0 | https://commons.wikimedia.org/wiki/File:Mesentery_extending_from_the_duodenojejunal_flexure_to_the_ileocecal_junction._(with_label).png |
| Blausen_0592_KidneyAnatomy_01.webp | kidney | BruceBlaus. When using this image in external sources it can be cited  | CC BY 3.0 | https://commons.wikimedia.org/wiki/File:Blausen_0592_KidneyAnatomy_01.png |
| Illu_kidney2.webp | renal pelvis | Unknown | Public domain | https://commons.wikimedia.org/wiki/File:Illu_kidney2.jpg |
| Urinary_system.webp | ureter, urinary bladder | Jordi March i Nogué [1] | CC BY-SA 3.0 | https://commons.wikimedia.org/wiki/File:Urinary_system.svg |
| Female_and_Male_Urethra.webp | urethra | OpenStax College | CC BY 3.0 | https://commons.wikimedia.org/wiki/File:Female_and_Male_Urethra.jpg |
| Gyrus_sulcus_en.webp | cerebral cortex gyri | Jmarchn | CC0 | https://commons.wikimedia.org/wiki/File:Gyrus_sulcus-en.svg |
| Grey_matter_and_white_matter_very_high_mag.webp | white matter of cerebrum | Nephron | CC BY-SA 3.0 | https://commons.wikimedia.org/wiki/File:Grey_matter_and_white_matter_-_very_high_mag.jpg |
| Gray733.webp | corpus callosum | Henry Vandyke Carter | Public domain | https://commons.wikimedia.org/wiki/File:Gray733.png |
| Gray747.webp | fornix | Henry Vandyke Carter | Public domain | https://commons.wikimedia.org/wiki/File:Gray747.png |
| Brain_chrischan_thalamus.webp | thalamus | Unknown | CC BY-SA 3.0 | https://commons.wikimedia.org/wiki/File:Brain_chrischan_thalamus.jpg |
| Hypothalamus.webp | hypothalamus | Unknown | Public domain | https://commons.wikimedia.org/wiki/File:Hypothalamus.jpg |
| Gray739_emphasizing_hippocampus.webp | hippocampus | Henry Vandyke Carter | Public domain | https://commons.wikimedia.org/wiki/File:Gray739-emphasizing-hippocampus.png |
| Amyg.webp | amygdala | User Washington irving on en.wikipedia | CC BY-SA 3.0 | https://commons.wikimedia.org/wiki/File:Amyg.png |
| Cortical_surface_with_an_overlay_of_the_basal_ganglia_and_thalamus.webp | basal ganglia | Colder B | CC BY 4.0 | https://commons.wikimedia.org/wiki/File:Cortical_surface_with_an_overlay_of_the_basal_ganglia_and_thalamus.jpg |
| Brain_ventricle_anatomy_diagram.webp | brain ventricles | Case courtesy of Dr Matt Skalski, <a href="https://radiopaedia.org/">R | CC BY-SA 4.0 | https://commons.wikimedia.org/wiki/File:Brain-ventricle-anatomy-diagram.jpg |
| 1311_Brain_Stem.webp | brainstem | OpenStax | CC BY 4.0 | https://commons.wikimedia.org/wiki/File:1311_Brain_Stem.jpg |
| Gehirn_lateral_Lobi_Stammhirn_Cerebellum_eng.webp | cerebellum | NEUROtiker | CC BY-SA 3.0 | https://commons.wikimedia.org/wiki/File:Gehirn,_lateral_-_Lobi_%2B_Stammhirn_%2B_Cerebellum_eng.svg |
| Blausen_0822_SpinalCord.webp | spinal cord | BruceBlaus | CC BY 3.0 | https://commons.wikimedia.org/wiki/File:Blausen_0822_SpinalCord.png |
| Gray773.webp | optic nerve | Henry Vandyke Carter | Public domain | https://commons.wikimedia.org/wiki/File:Gray773.png |
| Gray571.webp | eye nerves | Henry Vandyke Carter | Public domain | https://commons.wikimedia.org/wiki/File:Gray571.png |
| Sciatic_nerve2.webp | sciatic nerve | KDS4444 | CC BY-SA 4.0 | https://commons.wikimedia.org/wiki/File:Sciatic_nerve2.jpg |
| Gray823.webp | leg nerves | Henry Vandyke Carter | Public domain | https://commons.wikimedia.org/wiki/File:Gray823.png |
| Nerves_of_the_left_upper_extremity.webp | arm nerves | Henry Vandyke Carter | Public domain | https://commons.wikimedia.org/wiki/File:Nerves_of_the_left_upper_extremity.gif |
| Gray808.webp | nerve plexus | Henry Vandyke Carter | Public domain | https://commons.wikimedia.org/wiki/File:Gray808.png |
| Gray791.webp | vagus nerve | Henry Vandyke Carter | Public domain | https://commons.wikimedia.org/wiki/File:Gray791.png |
| Grant_1962_654.webp | cranial nerves of the face | Grant, John Charles Boileu | Public domain | https://commons.wikimedia.org/wiki/File:Grant_1962_654.png |
| Gray806.webp | phrenic nerve | Henry Vandyke Carter | Public domain | https://commons.wikimedia.org/wiki/File:Gray806.png |
| Gray819.webp | intercostal nerve | Henry Vandyke Carter | Public domain | https://commons.wikimedia.org/wiki/File:Gray819.png |
| Human_eye_with_blood_vessels.webp | eyeball | ROTFLOLEB | CC BY-SA 3.0 | https://commons.wikimedia.org/wiki/File:Human_eye_with_blood_vessels.jpg |
| Cornea.webp | cornea | Mikael Häggström | CC0 | https://commons.wikimedia.org/wiki/File:Cornea.png |
| Sclera.webp | sclera | Mikael Häggström | CC0 | https://commons.wikimedia.org/wiki/File:Sclera.PNG |
| Human_eye_close_up_anterior_view.webp | iris | Rapidreflex | CC BY-SA 4.0 | https://commons.wikimedia.org/wiki/File:Human_eye_close_up,_anterior_view.jpg |
| Eye_and_ray_path3.webp | lens | Tgru001 | CC0 | https://commons.wikimedia.org/wiki/File:Eye_and_ray_path3.svg |
| Schematic_diagram_of_the_human_eye_en.webp | vitreous body | Rhcastilhos. And Jmarchn. | CC BY-SA 3.0 | https://commons.wikimedia.org/wiki/File:Schematic_diagram_of_the_human_eye_en.svg |
| Human_eye_cross_sectional_view_grayscale.webp | retina | NIH National Eye Institute | Public domain | https://commons.wikimedia.org/wiki/File:Human_eye_cross-sectional_view_grayscale.png |
| Gray896.webp | lacrimal apparatus | Henry Vandyke Carter | Public domain | https://commons.wikimedia.org/wiki/File:Gray896.png |
| Closed_human_eye_superior_view.webp | eyelid | Rapidreflex | CC BY-SA 4.0 | https://commons.wikimedia.org/wiki/File:Closed_human_eye,_superior_view.jpg |
| Gray904.webp | external ear | Henry Vandyke Carter | Public domain | https://commons.wikimedia.org/wiki/File:Gray904.png |
| Hypophyse.webp | pituitary gland | Patrick J. Lynch, medical illustrator | CC BY-SA 3.0 | https://commons.wikimedia.org/wiki/File:Hypophyse.png |
| Pineal_gland.webp | pineal body | Images are generated by Life Science Databases. | CC BY-SA 2.1 jp | https://commons.wikimedia.org/wiki/File:Pineal_gland.png |
| Adrenal_Gland_detail_English.webp | adrenal gland | Antinksčio sandara.png Author: EdgarasLe | CC BY-SA 4.0 | https://commons.wikimedia.org/wiki/File:Adrenal_Gland_detail_-_English.png |
| Anterior_thyroid.webp | thyroid gland | CFCF | CC BY-SA 3.0 | https://commons.wikimedia.org/wiki/File:Anterior_thyroid.jpg |
| Diagram_showing_the_position_of_the_spleen_CRUK_417.webp | spleen | Cancer Research UK uploader | CC BY-SA 4.0 | https://commons.wikimedia.org/wiki/File:Diagram_showing_the_position_of_the_spleen_CRUK_417.svg |
| Illu_thymus.webp | thymus | Unknown | Public domain | https://commons.wikimedia.org/wiki/File:Illu_thymus.jpg |
| Schematic_of_lymph_node_showing_lymph_sinuses.webp | lymph node | KC Panchal | Public domain | https://commons.wikimedia.org/wiki/File:Schematic_of_lymph_node_showing_lymph_sinuses.svg |
| Illu_lymph_capillary.webp | lymphatic vessel | SEER | Public domain | https://commons.wikimedia.org/wiki/File:Illu_lymph_capillary.png |
| Illu_mouth.webp | palatine tonsil | Unknown | Public domain | https://commons.wikimedia.org/wiki/File:Illu_mouth.jpg |
| 3D_medical_animation_skin_layers_ku.webp | skin | https://www.scientificanimations.com/ | CC BY-SA 4.0 | https://commons.wikimedia.org/wiki/File:3D_medical_animation_skin_layers_ku.jpg |
| Gray945.webp | hair | Henry Vandyke Carter | Public domain | https://commons.wikimedia.org/wiki/File:Gray945.png |
| Lips_2023.webp | lip | PumpkinMan1943 | CC BY-SA 4.0 | https://commons.wikimedia.org/wiki/File:Lips_2023.jpg |
| Gray1172.webp | breast | Henry Vandyke Carter | Public domain | https://commons.wikimedia.org/wiki/File:Gray1172.png |
| Testicle_hariadhi.webp | testis | Hariadhi | CC BY-SA 4.0 | https://commons.wikimedia.org/wiki/File:Testicle_hariadhi.svg |
| Epididymis_KDS.webp | epididymis | KDS444 | CC BY-SA 3.0 | https://commons.wikimedia.org/wiki/File:Epididymis-KDS.jpg |
| Gray1149.webp | deferent duct | Henry Vandyke Carter | Public domain | https://commons.wikimedia.org/wiki/File:Gray1149.png |
| Male_anatomy_1.webp | seminal vesicle, penis | The old versions were from Tsaitgaist. This new image is reworked, cha | CC BY-SA 4.0 | https://commons.wikimedia.org/wiki/File:Male_anatomy_1.png |
| Prostatelead.webp | prostate | Created by US government agency National Cancer Institute | Public domain | https://commons.wikimedia.org/wiki/File:Prostatelead.jpg |
| Basic_Female_Reproductive_System_English.webp | ovary, uterine tube | Source file: LouisBB This file: Svenskbygderna | Public domain | https://commons.wikimedia.org/wiki/File:Basic_Female_Reproductive_System_(English).svg |
| Illu_cervix.webp | uterus | Original: ‍US Government Vector: Pixelsquid🎱 | Public domain | https://commons.wikimedia.org/wiki/File:Illu_cervix.svg |
| Cervix_svg_hariadhi.webp | cervix | Hariadhi | CC BY-SA 4.0 | https://commons.wikimedia.org/wiki/File:Cervix_svg_hariadhi.svg |
| Vaginal_Canal_Normal_vs_Menopause.webp | vagina | BruceBlaus | CC BY-SA 4.0 | https://commons.wikimedia.org/wiki/File:Vaginal_Canal_Normal_vs._Menopause.png |
| Gray1161.webp | ligaments of uterus | Henry Vandyke Carter | Public domain | https://commons.wikimedia.org/wiki/File:Gray1161.png |
| 20260307_Lucy_Australopithecus_afarensis_Nationalmuseum_Prag_anagoria.webp | Evolution / body shape: A life-size reconstruction of Lucy, National Museum, Prague. | Anagoria | CC BY 3.0 | https://commons.wikimedia.org/wiki/File:20260307_„Lucy“_(Australopithecus_afarensis)_Nationalmuseum_Prag_anagoria.jpg |
| Darwinius_masillae_PMO_214_214.webp | Evolution / body shape: Darwinius, a 47-million-year-old early primate fossil from M | Franzen et al. | CC BY-SA 2.5 | https://commons.wikimedia.org/wiki/File:Darwinius_masillae_PMO_214.214.jpg |
| Gray100.webp | Evolution: Traces of the past (coccyx) | Henry Vandyke Carter (Gray's Anatomy, 1918) | Public domain | https://commons.wikimedia.org/wiki/File:Gray100.png |
| Homo_erectus_reconstruction_Natural_History_Museum_London.webp | Evolution / body shape: A reconstruction of a Homo erectus head, Natural History Mus | Werner Ustorf | CC BY-SA 2.0 | https://commons.wikimedia.org/wiki/File:Homo_erectus_reconstruction,_Natural_History_Museum,_London.jpg |
| Homo_habilis_in_Kulturama.webp | Evolution / body shape: A Homo habilis skull (cast), Kulturama museum, Zurich. | Tiia Monto | CC BY-SA 3.0 | https://commons.wikimedia.org/wiki/File:Homo_habilis_in_Kulturama.jpg |
| Homo_heidelbergensis_Atapuerca_5_IMG_5649_BMNH.webp | Evolution / body shape: Skull 5 from Sima de los Huesos, Spain, about 430,000 years  | Bjoertvedt | CC BY-SA 4.0 | https://commons.wikimedia.org/wiki/File:Homo_heidelbergensis_Atapuerca_5_IMG_5649_BMNH.jpg |
| Homo_sapiens_sapiens_Fundort_Jebel_Irhoud_Marokko.webp | Evolution / body shape: A reconstruction of an early Homo sapiens from Jebel Irhoud, | Neanderthal Museum, Mettmann | CC BY-SA 4.0 | https://commons.wikimedia.org/wiki/File:Homo_sapiens_sapiens_(Fundort_Jebel_Irhoud_Marokko).jpg |
| Laetoli_footprints_replica.webp | Evolution / body shape: A cast of the Laetoli footprints, about 3.66 million years o | Momotarou2012 | CC BY-SA 3.0 | https://commons.wikimedia.org/wiki/File:Laetoli_footprints_replica.jpg |
| Morganucodon.webp | Evolution / body shape: Morganucodon, one of the earliest mammals, about 10 cm long  | FunkMonk | CC BY-SA 3.0 | https://commons.wikimedia.org/wiki/File:Morganucodon.jpg |
| Neanderthal_man_reconstruction_Natural_History_Museum_London.webp | Evolution / body shape: A reconstruction of a Neanderthal man, Natural History Museu | Werner Ustorf | CC BY-SA 2.0 | https://commons.wikimedia.org/wiki/File:Neanderthal_man_reconstruction,_Natural_History_Museum,_London.jpg |
| Pan_troglodytes_in_Sao_Paulo_Zoo_02.webp | Evolution / body shape: A chimpanzee: long arms, short legs, a small braincase and a | Wilfredo Rodríguez | CC BY-SA 4.0 | https://commons.wikimedia.org/wiki/File:Pan_troglodytes_in_Sao_Paulo_Zoo_02.jpg |
| Sahelanthropus_tchadensis_skull_Naturmuseum_Senckenberg_DSC02104.webp | Evolution / body shape: The skull of Sahelanthropus tchadensis, about 7 million year | Daderot | CC0 | https://commons.wikimedia.org/wiki/File:Sahelanthropus_tchadensis_skull_-_Naturmuseum_Senckenberg_-_DSC02104.JPG |
| Tiktaalik_model_at_the_Harvard_Museum_of_Natural_History.webp | Evolution / body shape: A life-size model of Tiktaalik, Harvard Museum of Natural Hi | Ryan Schwark | CC0 | https://commons.wikimedia.org/wiki/File:Tiktaalik_model_at_the_Harvard_Museum_of_Natural_History.jpg |
| Tools_of_Oldowan_culture_in_the_Timiryazev_museum.webp | Evolution / body shape: Oldowan stone tools, a kind made from about 2.6 million year | Aleksandr Sigachev | CC0 | https://commons.wikimedia.org/wiki/File:Tools_of_Oldowan_culture_in_the_Timiryazev_museum.jpg |
| Turkana_boy_by_Mauricio_Ant_n.webp | Evolution / body shape: Turkana Boy, a young Homo erectus: his skeleton and how he m | Mauricio Antón | CC BY 4.0 | https://commons.wikimedia.org/wiki/File:Turkana_boy_by_Mauricio_Antón.jpg |

### Unfinished (Round 5)
- About 1,100 male and 530 female part names; the 277 entries cover most of them through families (see the coverage table). Still basic: most named small vessels (about 300 male vessel names: branches of branches), some female brain areas (olfactory, insular and thalamic subnuclei, spinal cord segments), the skin and hair details of the female body, a few ligaments (check ligaments of the eye, long plantar ligament) and bone-tissue parts (compact/trabecular bone, epicondylar entheses).
- Pictures: some entries share one picture (for example the hamstrings or the leg-nerves plate), and some pictures show a region rather than the exact part (a family's picture). Trapezium has none (no clear free picture found yet).
- Drawn nerves (spinal cord, sciatic and the other 20 nerves drawn as lines) have vocabulary, but they are not listed in the Study lab's parts list (they are not in the body manifests); search finds them only by their word entry.
- On desktop the mouse pointer over a label stays a "grab" hand (the label grows and lights instead).
- Study cards on the body are hard to see for tiny parts (a single carpal bone): the view frames the part and its close neighbours.
- Not tested on the real phone yet.

## 2026-12-12 Evolution rebuilt (Part 1 of 2; Part 2 is Sight)
Why: the owner disliked the old Evolution. The body was stretched into an ape shape in two seconds ("an alien with wings painted brown"), which squeezed millions of years into an instant and wrongly suggested we came from chimpanzees. The fish and ear stops were liked and are kept word for word.

What it is now
- **The 3D body is never reshaped.** Every stop shows YOUR body with the part the stop is about lit up, plus drawn helpers: labels, see-through grey comparison copies (for example a chimpanzee-style big toe, a smaller brain), moving paths and a small animated diagram in a box at the lower left of the stage (`evPanel`, a canvas in #stage; it never covers the part and never falls off the screen).
- **19 stops, in time order** (ids in `ERAS`, all in the Evolution pack): eye, arches, nerve, fish, ears, hair, testes, primates, tail, split, upright, foot, tools, run, brain, face, voice, leftover, milk. Each has: the story, **The evidence**, **What it costs you today**, and **When** (a 24-hour dial and two to-scale bars). `leftover` has no date.
- **Time to scale:** the last 500 million years squeezed into one day (`DAY=500e6`, from the first eye). Fish come ashore at 6:00 am, mammals at 2:24 pm, walking upright at about 11:48 pm, our species 52 seconds before midnight. (Correction: in chat I first said "10:30 pm" for walking upright on a 375-million-year clock; the clock is 500 million years and the right time is 11:48 pm.)
- **Zoomable strip** in the Evolution tab: pinch, wheel or drag; buttons for all 500 million, last 10 million, last 1 million, last 50,000 years. Tick labels stay at least 62 px apart (M = million years ago, k = thousand). Tap a dot to open the stop.
- **Family bush** (SVG, 0 to 8 million years ago): 12 groups with fossil date bars; dashed lines are likely links, because no fossil is known for certain to be a direct ancestor. Chimpanzees are shown as cousins on their own branch. Tapping a group opens its stop; Neanderthals open their own card. Swipes sideways on a phone.
- **Section menu:** the old "Body shape" chips are now "Relatives and ancestors · open their stop": Chimpanzee → Cousins, not ancestors; Early primate → Early primates; Lucy → Walking upright; Homo habilis → A thumb for tools; Homo erectus → Built to run; Neanderthal → its own card; Homo sapiens (you) → A smaller face and jaw. The ✓ marks the one showing.
- **Stop card:** an Evolution block (`#cardEvo`, filled by `evoCard` from the pack's `card(i)`) under the text, with a "Timeline and family bush ›" button that opens the tab at the clock and marks the current stop. ‹ Previous / Next › stay.
- **Tours:** Short = eye, arches, fish, ears, tail, upright, brain, face. Long = every stop.
- Code: pack text from `_wip/evo_pack.js`, effects from `_wip/evo_fx.js` (`EVFX.evo_<id>`), applied by `_wip/evo_patch.py` (with `evo_css.css`). `evoNow()` now matches the stop's own effect key (`eras[i].fx`). `packApi` gained `sex()`, `evoNow()`, `want`, `neander()`; tabs may have `onOpen(el,api)`.
- The old shape code (SPECIES, setSpecies, MO morph) is still in the file but nothing calls the reshaping any more; SPECIES.neander.learn and SP_IMG.neander feed the Neanderthal card.

Facts checked (sources)
- Back-to-front retina and blind spot; octopus eyes wired the other way (Berkeley Understanding Evolution; National Geographic on Müller cells).
- Gill (pharyngeal) arches → jaw, ear bones, hyoid, larynx, each with its nerve (Gray's; WSU embryology).
- Left recurrent laryngeal nerve hooks under the aortic arch (6th arch artery); about 4.5 m detour in giraffes (WSU; Lecturio).
- Jawed fish about 436 million years ago (2022 Nature, China fossils); fish come ashore about 375 Mya (Tiktaalik); hair fossils about 165 Mya.
- Testis descent through the inguinal canal; why the scrotum evolved is still debated.
- Tail loss about 25 Mya, linked to a TBXT gene change (Xia et al. 2024, Nature).
- Laetoli footprints 3.66 Mya; Lucy about 3.2 Mya, about 110 cm; Oldowan tools from about 2.6 Mya; endurance running (Bramble and Lieberman 2004, with critics noted).
- Brain sizes: about 450 cm³ (Lucy's species), about 850 cm³ (early Homo erectus), about 1,350 cm³ today (Smithsonian Human Origins).
- Voice box: humans lost the vocal membranes other primates have (Nishimura et al. 2022, Science); the low larynx raises choking risk.
- Palmaris longus missing in about 1 in 7 people (range about 1 in 20 to 1 in 5); ear muscles still active (2025 study); plica semilunaris = leftover third eyelid.
- Lactase persistence: several separate changes in the last 10,000 years.

New picture credits (assets/img, WebP, resized only)
| File | Author | Licence | Source |
|---|---|---|---|
| Retina-diagram.svg | after Santiago Ramón y Cajal (1911); redrawn by Anka Friedrich and others | CC BY-SA 3.0 | https://commons.wikimedia.org/wiki/File:Retina-diagram.svg |
| Gray41.png | Henry Vandyke Carter, Gray's Anatomy (1918) | Public domain | https://commons.wikimedia.org/wiki/File:Gray41.png |
| GiraffaRecurrEn.svg | Dr Bug (Vladimir V. Medeyko) | CC BY-SA 2.0 | https://commons.wikimedia.org/wiki/File:GiraffaRecurrEn.svg |
| PilioerectionAnimation.gif (one frame) | AnthonyCaccese | CC BY-SA 4.0 | https://commons.wikimedia.org/wiki/File:PilioerectionAnimation.gif |
| Diagram to illustrate the descent of the testis… .png | Gray's Anatomy (1918) | Public domain | https://commons.wikimedia.org/wiki/File:Diagram_to_illustrate_the_descent_of_the_testis_and_the_manner_in_which_the_tunica_vaginalis_is_derived.png |
Other stop pictures reuse Round 4 and Round 5 files (credits listed there). All show in Settings › About › Picture credits.

Tested (headless Edge, 390x844 and desktop): all 19 stops on both bodies open from the Section menu with no errors, the right card, effect and Section label; card ‹ › ; timeline button; strip; bush taps; Neanderthal card; relatives ✓; Short tour runs. Note: in the headless browser the camera fly takes many seconds while a system loads; on a phone it is about one second.

Unfinished
- Part 2: Sight, done (see below).
- Female voice-box stop: the comparison ring sits a little high on the female model.
- The old reshaping code could be deleted in a clean-up round.

## Part 2 (done): Sight (agreed with the owner on 2026-12-12, all answers "a"; built 2026-12-12, tested and finished 2026-12-13)
Owner's words: "do your best work ... something for the human eye like a really intricate expression on how it communicates with the brain".
- **Where:** a spoken guided lesson "How you see" in Learn › Guided lessons (steps 1-5 on the body), plus a hands-on **Vision lab** opened from the eye's card and from Learn. The lesson ends by offering the lab. The Evolution "eye" stop (back-to-front retina) links to the Vision lab.
- **Lesson steps:** 1 Light in (cornea and lens bend light, picture lands upside down). 2 Retina close-up (layered cut-away: light passes the wiring to reach rods and cones; rods = dim light, cones = colour; ganglion cells; about a million fibres in the optic nerve). 3 The crossing (pulses from both eyes, left and right halves of the world in two colours, crossing at the chiasm). 4 Relay and arrival (LGN in the thalamus, optic radiation, visual cortex; "what" stream along the bottom, "where" stream along the top). 5 Timing clock in milliseconds.
- **Vision lab:** blind-spot test; pupil reflex (both 3D pupils shrink, and why); 3D eyes that follow the finger or mouse with the six eye muscles named; "What if it's cut here?" (tap optic nerve / chiasm / tract and see which part of the world goes dark).
- Pathway parts in the bodies. Male: Left/Right optic nerve, Optic chiasm, Left/Right optic tract, Left/Right lateral geniculate body, Left/Right occipital lobe, Optic part of left/right retina. Female: Right/Left retina, Right/Left optic disc, optic chiasma, optic tract, dorsal lateral geniculate nucleus (left/right), optic radiation, occipital pole, cuneus cortex, lingual gyrus.
- Light on the phone: pulses are a few dots. Fact-check everything; sources go in the notes.

What was built (search index.html for "Sight (Dec 2026")
- Learn › Guided lessons › **How you see** (`fx:'sight'`, 13 stops in 5 parts: Light in, The retina, The crossing, Relay and arrival, Timing). Each stop has `fxk` (light, flip, retina, wiring, nerve, cross, tracts, side, lgn, radiation, cortex, streams, time) handled in `FX.sight.step`. The last stop shows "Open the Vision lab" (`#lLab`).
- The pathway on the body: `sgAnchors()` finds eyes, optic nerves, chiasm, tracts, LGN, visual cortex, temporal and parietal targets, pretectal area, superior colliculus, ciliary ganglia from each body's own parts (with fallbacks); `sgRoutes()` builds 8 curves (eye × crossing × upper/lower field, upper field through Meyer's loop). Left half of the world is blue (`SG_BLUE`), right half orange. Dots run along them (`sgRun`). Everything lives in `SG.root` inside `FXS.root` and is thrown away at each stop.
- Eyes: pupil size is now a uniform (`mat.userData.pr`, `sgPupil(mm)`), eyes turn with `sgLook`. `st.eyeOn` keeps the eyeballs solid in a faint face (in `apply()`). `sgEyesHome()` puts them back.
- Drawn figure `#sgFig` (720×400 canvas, redrawn about 12 times a second): beside the body at 760 px or wider, under the stage on a phone (`sgFigPlace`). Figures: figLight, figRetina, figFunnel, figCross, figShare, figLGN, figMap, figStreams, figTime, figH, figFields.
- **Vision lab** (`#vlab`, `vlOpen/vlClose/vlMode`, runs as moving lesson `fx:'vlab'`): Blind spot (opens a white full-screen page `#sgBS`, right/left eye, fill-in test with stripes), Pupils (light in either eye, room light slider, "damage the left optic nerve"; both pupils shrink, slowed 8×), Eye muscles (eyes follow finger or mouse over `#sgPad`, or trace the doctor's H; the six muscles glow by effort, nerve named), Cut the path (healthy, right optic nerve, chiasm, right tract, right Meyer's loop, right visual cortex; red ring on the body, each eye's field drawn).
- Opened from: Learn › Guided lessons (Vision lab row), the end of How you see, the "Vision lab ›" button on any eye or visual-pathway part card (`sgCardLab`) and on the Evolution eye stop's card. Esc closes the blind-spot page, then the lab.
- `fxEnd()` now runs an undo list (`FXS.objs.undo`) so the lesson and lab put the skin, spotlight, eyes and figure back.

Fixed on 2026-12-13 while testing
- The crossing figure was upside down (eyes at the bottom, "the world" drawn at the top beyond the brain). Now the world is at the top, the eyes face it, the chiasm and brain are behind them.
- Blind-spot page: the dot was squashed into an oval because the canvas was measured before the instructions text filled the bar. The text is set first now (ratio checked 1.000 on phone and desktop). The fill-in stripes stay on a phone screen. Distance wording "a little under 4 times the gap" (1/tan 15° ≈ 3.7).

Facts used (checked against standard textbook values; no new web sources this session)
- Cornea about 2/3 of the eye's focusing; retina about 0.25 mm; about 90 to 120 million rods, about 6 million cones; about 1 million ganglion fibres per optic nerve; blind spot about 15° to the outer side.
- Nasal fibres cross at the chiasm, which sits above the pituitary; about 1 in 10 fibres go to the midbrain (pretectal area: pupils; superior colliculus: turning to movement); a few reach the body clock (suprachiasmatic nucleus).
- LGN: 6 layers, 1, 4, 6 from the other eye, 2, 3, 5 from the same eye; 1 to 2 large cells (movement), 3 to 6 small cells; more fibres come down from the cortex than up from the eyes.
- Meyer's loop carries the upper opposite quarter ("pie in the sky"); the centre fills about half of the primary visual cortex; occipital strokes often spare the centre (two blood supplies).
- Timing: retina 20 to 40 ms, thalamus 30 to 50 ms, V1 50 to 70 ms, "animal or not" about 150 ms (Thorpe 1996), awareness about 200 to 300 ms. Pupil reflex starts in about 0.2 s and reaches both eyes.
- Eye muscles: lateral rectus = abducens (VI), superior oblique = trochlear (IV), the rest oculomotor (III); H test: up and out superior rectus, up and in inferior oblique, down and out inferior rectus, down and in superior oblique.
- Field losses: optic nerve = one eye blind; chiasm = both outer halves (bitemporal); tract = opposite half in both eyes (homonymous); Meyer's loop = upper opposite quarter; cortex = opposite half, centre often spared.

Tested (headless Edge): male phone 390×844 (lesson stops, lab from the lesson's end, all 4 tools, blind-spot page, Esc, Evolution eye stop card → lab button, One heartbeat lesson afterwards), female desktop 1280×800 (stops 5, 6, 9, lab all 4 tools, close puts everything back, optic nerve card → lab button). No script errors.

Unfinished / ideas
- On a phone the lesson card covers much of the stage, so the 3D pathway is small; the drawn figure under the stage carries the explanation.
- The pathway curves are hand-shaped between measured anchors (not traced vessels or tracts), so they are a guide, not exact anatomy.

## 2026-12-13 New request, 3 rounds: progress, memory hooks, study path
Owner's words: colour-coded bullets running down and across for what you've completed, a track record, an unlock system for new sections; the whole app should walk you through with study tips and interesting ways to remember; the same for tours; the study info exists but isn't scripted or organised yet.
Plan agreed: Round 1 progress map + levels (owner chose "levels with Open anyway"); Round 2 "Remember it" hooks on every lesson and tour stop, a say-it-back moment and review tips; Round 3 a scripted study path per system built from the vocabulary and Study lab cards.

### Round 1 (done): progress dots, track record, levels
- Saved on the device in `ca-progress` (`PG`): `les[name] = {s: stops seen, d: {part index: [days it was finished]}}`, `tour["id|mode"] = {st, d: [days finished]}`, `days` studied (last 400), `skip[level]`. Read and written only when a lesson moves on, a tour starts or finishes, or the Learn menu opens; nothing runs per frame.
- Dots (`pgDot`): ○ not started, ◐ started (amber), ● finished (green), ★ reviewed (finished on two different days). A stop counts as seen when you move on from it (Next, Auto-play or Finish, `pgStop`); a part is finished when every stop in it has been seen and you leave its last stop. The lesson card's own dots show seen stops in green (`.dots i.seen`).
- Guided lessons list (`renderLessons`): a record box (lessons finished, stops seen, days in a row `pgStreak`, levels open), "▶ Next up" (first unfinished part in an open level, `pgNext`), the key; then Level 1 Basics (Tour of the skeleton, How a muscle moves, One heartbeat, The path of a breath), Level 2 Systems at work (Journey of a meal, Blood's round trip, Path of a nerve signal, Hearing a sound, How you see), Level 3 The body under stress (Fight or flight, How bones heal), each with "n of m finished" and a bar; then Labs (Vision lab, vital signs monitor), always open. A lesson missing from `LEVELS` goes in the last level.
- Unlocking (`lvOpenTo`): a level opens when every lesson in the level before is finished, or with "Open anyway" (`PG.skip`). Locked lessons are faded with 🔒; tapping one keeps the menu open and says how to open it. Finishing a level shows "Level N finished: Level N+1 is open."
- Tours (`renderTourList`): a record line (tours finished, days in a row) and the key; every Short / Long / Deep dive button has its dot (`pgTour`; `pgTourStart` in `startSysTour`, `pgTourDone` in `finishTour`). Tours are never locked. Progress is shared by both bodies.
- Tested (phone 390×844): fresh start (Level 1 open, 31 locked buttons, Next up = Tour of the skeleton), playing One heartbeat part 1 turns it green and the lesson amber, locked tap message with the menu still open, finishing Level 1 opens Level 2, ★ for a part finished on two days, Open anyway opens the rest, tour dot after finishing, everything kept after a reload. No script errors.

### Round 2 (done): "Remember it" memory hooks and study tips
Owner's answer: spoken after each stop, with a switch in Settings.
- Data `MEM` (search "Remember it" in index.html; source copy in `_wip/mem.js`, applied by `_wip/mempatch.py`): `MEM.L[lesson name][stop title]` (all 101 lesson stops), `MEM.G['sys|group label']` (all 86 groups), `MEM.P[stop title]` (all 19 Evolution and 13 Gut tour stops). Kinds: word roots, sayings (Old People From Texas Eat Spiders; So Long To Pinky, Here Comes The Thumb; Tiger Cubs Need MILC; breakfast 7, lunch 12, dinner 5; SITS; LR6 SO4; DAVE; Dow Jones Industrial; SEVEN UP; the cranial nerve rhyme), things to feel or try (Adam's apple, cracker, ruler drop, palmaris longus), pictures in the mind, easy numbers.
- Lessons: the hook shows in a yellow "💡 Remember it" box under the text (`#lMem`, `memShow`) and is spoken after the stop (`lessonSay` + `memSay`). After the last stop, Next opens "Say it back" (`lessonRecap`): say the parts in order, "Show me" reveals the list (`#lRecapList`), a "📝 Study tip" about coming back tomorrow (`LES_TIP`), Back returns to the last stop, Finish ends. With hooks off, Finish ends straight away as before.
- Tours (`memTour`, worked out once per stop and kept on it as `s.mem`, so Back shows the same): Short region stops give the hook of the first new group there (`memG`); Long group stops and Deep dive group stops give their group's hook the first time (`memG1`); Deep dive part stops give the vocabulary root ("Frontal bone: from Latin frons, forehead."), each once; every "End of the…" stop gives the say-it-back study tip (`MEM_TIP`); Evolution and Gut stops use `MEM.P`. Each group hook is used once per tour (`TR.memSeen`).
- Settings › "Memory hooks and study tips" (`#hooksTog`, `HOOKS.on`, localStorage `ca-hooks` = "0" when off).
- Tested (phone): coverage check (no lesson stop, group or pack stop without a hook, no unused hook), One heartbeat hook, recap, Show me, Back, Finish (lesson green), Skeletal Short region hook, end tip, Deep dive roots, Evolution hook, switch off hides and silences them and is saved. No script errors.
- Not changed: the tour length estimates do not count the hooks (about 5 seconds more per stop that has one). On the phone the One heartbeat caption can sit on top of the "Say it back" card, as it does on its other stops.

### Round 3 (done): Study path
Owner's answer: sessions of 5 parts (about 3 minutes).
- Learn › Study lab now opens on a third tab, **Study path** (first and default; Parts and My list are unchanged, with the search, area and Study cards controls hidden only on the Study path tab). Code: search "Study path (Dec 2026" in index.html; source patch `_wip/swpatch.py`.
- Sessions (`swSessions`, cached per body and system): every part name of the system on the chosen body, left and right counted once, head to toe, 5 at a time; parts with a full vocabulary entry first, then "Extra: small parts (basic entries)". Male skeleton 38 sessions; female: skeletal 37, muscular 45, nervous 40, cardiovascular 50, digestive 12, respiratory 10, reproductive 7, lymphatic 3, urinary 3, integumentary 2, endocrine 1.
- One session (`swStart` / `swShow` / `swAct`, card `#swCard` on the stage, other names `SW…`): intro with a tip (say names out loud) → Learn: the body flies to each part, name, how to say it, where the word comes from, area of the body, and the group's memory hook the first time (spoken; Back / 🔊 Again / Next) → Test yourself: shuffled, the part glows with all labels hidden (`LBL.hideAll`), "Show the name", then Still learning (comes back after 2) or Know it; this also moves the part's Study card box (`ca-study`) → Say it back (all 5, Show me) with a review tip → Finish, or "Next session ▶".
- Record (`PG.path["sex|sys"] = {d: {session: [days]}, s: {session: 1}, all}` in ca-progress): the same dots as lessons; finished = green, finished again on another day = ★. Reviews: due 1 day after the first finish, then 7 days after the last review; due sessions have a yellow border and "▶ Review" takes Next up's place. A review starts with "Test yourself first" (Start the test, or Learn them again first). Sessions open one after another; "Open all sessions" opens the rest of that system. Progress is per body.
- Starting a lesson, a tour, the Vision lab or Study cards ends a session; Esc and × end it and put the view back.
- Tested (phone 390×844): list (38 sessions, 37 locked), session 1 learn (Parietal bone, pronunciation, root, OPFTES hook), test with labels hidden, a Still learning card comes back, say it back, finish turns it green and opens session 2, review due the next day, locked tap message, Open all sessions, review start, a lesson ends the session, female sessions build for all 11 systems, Parts tab still lists 80. Fixed: "Next up" was squeezed by the parts-list layout. No script errors.

## 2026-12-13 Tour places and jumps (branch claude-terminal/3d-anatomy)
Owner's words: tours and Evolution don't remember where you left off; Next is the only way forward and Back the only way back; pausing or other voice output starts it over. Owner agreed to all four fixes below in one round. Nothing was removed.
- **Saved place for every tour** (Short, Long, Deep dive, Evolution, Gut), for each body: `localStorage ca-tour-<id>-<mode>-<sex>` = {si, i, n, title, sub, sys, t (time saved), seen}. `saveResume()` runs at every stop except the very first one, so starting a tour again does not wipe the old place until you move on. Finishing clears it (`clearResume`, every mode now). Old Deep dive places under `ca-deep-<id>-<sex>` are still read (`oldResKey`) and removed when the new key is written.
- Learn › Tours: each row shows one **Resume** button for its newest saved place (`lastResume`), labelled with the mode and the stop ("Resume Long · The long road down"); `data-m` carries the mode.
- Starting a tour that has a saved place shows **"Pick up at stop N: title"** (`#stPick`, `TR.pick`) on the first stop only; it jumps there and brings back the ticks.
- **Menus pause a tour instead of ending it**: `setMenu(id)` calls `pauseTour()`. Closing the menu leaves the tour paused on the same stop; Play carries on. Picking another tour, a lesson, a system or the other body still ends it, as before. Lessons still end when a menu opens (unchanged).
- **Pause and Play** (`pauseTour`, `playTour`): `say(text, done, from)` can start at sentence `from` and keeps `TR.chunk`/`TR.chunkTok` up to date; pausing stores `TR.pausedAt` {si, i, k}; Play on the same stop speaks from sentence k (`showTourStep(from)`), otherwise from the start of the stop. The name-tap pause (`LBL.resume`) goes through the same functions.
- **Stops list** (`#stStops` button, `#stList`, `renderStops`, `stopsOpen`): every stop of the current system with ✓ for stops shown (`TR.seen`, keys "si:i", saved with the place) and ▶ for the current one; tap to jump (`tourJump(si, i)`). The Full body tour adds a row of the 11 systems. When the list is the same as last time, only the old and new current rows change (a 463-stop Deep dive redraws in about 4 ms instead of about 450 ms in headless Edge).
- **Progress line jumps**: `#stSeek` (role slider, 18 px taller tap area around the 3 px line) — a tap jumps to that point; in the Full body tour each system has an equal share (`tourJump(si, {f})`).
- **Arrow keys** during a tour are Back and Next (before, they changed the system, which ended the tour). The help text under Learn › Tours says all of this.
- Tested (headless Edge, desktop 1280×800 and phone 390×844 in an iframe): Stops list and jumps, saved place, Resume from Learn, Pick up at, seek on the line, arrows, menu pause and close, Play from the paused sentence, pause while the body is still loading, finish clears the place, Full body tour (seek into Respiratory, system chips, Back across systems, resume across systems), Evolution Long resume, old Deep dive key, a 463-stop cardiovascular Deep dive. No script errors.
- Harness this time: worktree of the branch in the session scratchpad, `python -m http.server 8765` from its 3D-Anatomy folder, `_wip/mk.py` and `_wip/cdp.py` copied and pointed at it.

## 2026-12-14 Build-out (Lane's 8-item list, branch claude-terminal/3d-anatomy-buildout)
Owner's list: 1 merge My health, keeping tour places; 2 Home and Back buttons; 3 one naming system for every button; 4 Study lab multiple-choice tests, then touch-to-pick; 5 more anatomy (vessel and female brain vocabulary, more pictures, drawn nerves in the Study lab, an inner ear in the bodies for the hearing lesson); 6 the small items (labels follow bent limbs, smaller airways, second blood lap, detailed outer ear, keep the body state between lessons); 7 coloured iris; 8 the on-hold list (layered-view lag, bigger tap areas, Evolution side by side, a gut tab with a cut-through view). Languages: another day.

### Round 1 (done): My health merged
- Three-way merge: base = the commit before the tour-place work (`0d9e67f^`), ours = GitHub (`0d9e67f`), theirs = the artifact (local commit `4fd6a25` in Lane's clone). No conflicts. Left out from the artifact: its claude.ai search line and its full-size-only picture paths (GitHub's thumbnails in `assets/img/t/` stay).
- One change from the artifact: marking a spot (`hlStopOthers`) now **pauses** a running tour (`pauseTour`) instead of closing it, the same as menus; Play carries on afterwards.
- Tested (headless Edge, 1280x800 and 390x844 in `_ph.html`): tour paused by Mark a spot, tap on the body fills the place ("Left side of the chest", "Lower back"), save, list for the doctor, care guide (19 topics), close, the body dot shows once the tour ends, Play resumes; tour places, Pick up at, Stops (38) and menu pause still work. No errors.

### Round 2 (done): Home and Back, one name for every button, bigger tap areas
- **Home and Back** (`#mbBack`, `#mbHome`) sit beside the ⋮ menu. Back (`goBack`, also Backspace) closes the thing on top first (big picture, My health or its spot picker, blind spot test, study cards, study session, tutorial), then steps back through the menu history (`nav.back()`: menus, tabs, monitor, Evolution stop, Gut item, zoom), then lets go of a picked part. A running tour is left alone; it has its own Back. Back is greyed out when there is nowhere to go (`backCan`, refreshed by `navMark` and every 0.5 s, because the drawing loop rests while a tab is open). Home (`goHome`, also the Home key) closes everything, ends a lesson or tour (the tour keeps its place for Resume), goes to the plain body and turns it to face you (`focusSystem`).
- Phone top bar: Back and Home are 34 px, ⋮ 38 px; Section, Systems and Learn share the rest (Systems a little more) so "Skeletal" and "Study lab" still show in full.
- **The naming system** (written at the top of `BTN_NAMES` in the code): a button's name starts with what it does (Open, Close, Show, Hide, Start, Stop, Play, Pause, Go to, Add, Remove, Lock, Unlock, Shrink, Zoom) and then the thing, with "the"; a choice is "Setting: choice" ("Appearance: Dim", "Name labels: Off", "Body: Female"); a sign-only button (× ‹ › ▾ ☆) always carries its full name, which is also its hover tip; a key goes in brackets at the end of the tip only ("Close the tour card; it keeps your place (Esc)"); list items are named by what they are and where you are with them. The top-bar buttons now say "Open the Section menu (now: Body)". The lock says what pressing it does ("Unlock the body (L)").
- `BTN_NAMES` holds the fixed buttons; `nameButtons()` applies the rules to the rest, and a MutationObserver re-runs it (once per frame at most) when buttons are drawn or change state. An audit of 421 controls across every menu, the tour card, monitor, My health, the cards and the tabs found none without a clear name.
- **Bigger tap areas** on touch screens: invisible 6 px margins around the stage buttons, the monitor's ×, the card's ☆ and ×, My health's chips, the tour list's system chips and the tour rows; stops in the Stops list are 44 px tall; the body dots catch taps 14 px around them; a tap on the body looks up to 32 px around (was 20) for a thin part; name labels catch taps 10 px either side.
- Tested at 1280×800 and 390×844: Back closes a menu, the Evolution tab, the monitor and My health; Home ends a tour and closes a menu; Backspace closes a menu; Back is greyed out at the start and after Home; nothing cut in the phone top bar; My health and tour places still pass. No errors.

### Round 3 (done): multiple-choice quiz and touch-to-pick test
- Two new buttons in Learn → Study lab, under Study cards: **Multiple-choice quiz** and **Touch-to-pick test**. Both use the Study lab's list: the system and area you picked, a search, or My list (in Study path they use the chosen system). Up to 10 questions, in random order. The quiz card sits at the bottom of the body view (`#qzCard`, same look as the study cards), and the camera keeps the part above it (`coverNow` counts the quiz card).
- **Multiple choice** (`QZ.kind 'mc'`): the part glows on the body, or on every other question its picture shows (when it has one). Four names to pick from: the right one, up to two of the parts nearest it (harder to tell apart), and others from the list (or the same system when the list is short). After you pick: green for right, red line-through for your wrong pick, the word root when there is one, "Show me where" (glows and frames the part) and "Next question". Keys 1 to 4 answer, Enter goes on.
- **Touch-to-pick** (`QZ.kind 'find'`): "Tap the Femur". The whole system is framed above the card, nothing glows. A tap counts when it lands over the named part, even when another part is in front of it there (`qzOnTarget`: the atlas sits behind the teeth from the front). A wrong tap says what you tapped and glows it; a second wrong tap glows the right one and frames it. Only a first-try tap scores.
- While a quiz runs: name labels and My health's body dots are hidden (they would give the answer away or cover the part); the part's card stays closed. Back, Home, Esc and × end it; starting study cards ends it and the other way round.
- **Scores**: saved on this device (`localStorage ca-quiz`, last 60) and shown in ⋮ → Profile as a table of the last 12 (date, test, system, score). The old "quizzes are being rebuilt" note is gone. The end screen gives the score and your best on that test for that system.
- Tested at 1280×800 and 390×844: four different names, right and wrong answers marked, a picture question, 10 questions to the end, score saved and shown in Profile; touch-to-pick right first tap, a miss off the body ignored, two wrong taps then the right part glows; Back ends a quiz. No errors.

### Round 4 (done): more anatomy and a real inner ear
- **Vocabulary:** 59 new full entries and 18 existing entries widened so they cover more of the parts' names.
  - Vessels: internal carotid and vertebral arteries, ophthalmic vessels, the thyrocervical and costocervical trunks, internal thoracic, epigastric, intercostal, lumbar and sacral, phrenic and suprarenal, hepatic arteries, gastric and gastro-omental, pancreaticoduodenal, ileocolic, colic, sigmoid and rectal, testicular, uterine and penile vessels, internal iliac branches, bronchial and esophageal arteries, thoraco-acromial, scapular and circumflex, popliteal, genicular, the elbow's collateral and recurrent arteries, circumflex femoral and perforating, lower leg and foot veins, foot arteries, dorsal digital vessels, the hand's digital arteries and veins, median cubital vein, deep arm veins, subclavian vein, pulmonary segmental vessels, myocardium, scleral venous sinus.
  - Brain and nerves (including the female body's brain areas): cauda equina, sympathetic trunk, olfactory bulb, insula, operculum, transverse temporal gyrus, habenula, subthalamic nucleus, septal nuclei, dura mater, optic chiasm.
  - Other: check ligaments, long plantar ligament, bone tissue, enthesis, perichondrium; and the inner ear: cochlea, semicircular canals, vestibule, auditory ossicles (malleus, incus, stapes), tympanic membrane.
  - Coverage check: every part of both bodies now has an entry (male 2234 of 2234, female 1960 of 1960).
- **Pictures:** 48 new pictures (Wikimedia Commons, public domain or CC; drawings and diagrams only, checked by eye on contact sheets). They are listed below and in Settings › About › Picture credits.
- **Drawn nerves in the Study lab:** the 68 drawn nerves (median, ulnar, sciatic and the others) are now in the Study lab's nervous system list, with cards and vocabulary (`drawnNerves(...,'rows')` returns each nerve's centre; `allRows` adds them).
- **Inner ear in both bodies** (`ieGeo`, `innerEars`, just after the eyeballs): a life-size modelled cochlea (2.6 turns, narrowing to the tip), vestibule, the three semicircular canals at right angles with their ampullae, malleus, incus, stapes (footplate in the oval window) and the eardrum (a shallow cone tilted out, down and forward). Left and right, about 3 cm in from the ear canal opening, in the nervous system. Each is a tappable part with its own card ("Left cochlea", "Right stapes" and so on), and they are in the Study lab list and the quizzes.
- **The hearing lesson uses the real ear:** its enlarged model is now the same inner ear shapes at three times life size, with the eardrum at the end of the canal; the body's own right inner ear hides while the lesson runs. The lesson's ear sits a little further out from the head (17 cm) so the pulled-apart parts don't overlap it.
- **More detailed outer ear** in the lesson (item 6): helix (the rolled rim), its crus, the antihelix and its upper branch, the concha bowl, tragus, antitragus and the lobule, on a backing shaped like the ear's outline.
- Tested at 1280×800 and 390×844: all 14 inner ear parts load on both bodies, the names find their vocabulary, the lesson steps through with the new ear, no errors.
- Known, older than this round: during a lesson the camera frames the ear model in the space above the lesson card, so on a short screen it looks small. Folding the card (▾) gives a bigger view.

New picture credits, round 4 (assets/img, WebP, resized only; 128 px thumbnails in assets/img/t/)
| File | Used for | Author | Licence | Source |
|---|---|---|---|---|
| Gray513.webp | internal carotid artery | Henry Vandyke Carter | Public domain | https://commons.wikimedia.org/wiki/File:Gray513.png |
| Vertebral_artery.webp | vertebral artery | Mikael Häggström | Public domain | https://commons.wikimedia.org/wiki/File:Vertebral_artery.png |
| Gray514.webp | ophthalmic vessels | Henry Vandyke Carter | Public domain | https://commons.wikimedia.org/wiki/File:Gray514.png |
| Thyrocervical_trunk.webp | thyrocervical trunk | Mikael Häggström | Public domain | https://commons.wikimedia.org/wiki/File:Thyrocervical_trunk.png |
| Costocervical_trunk_with_branches.webp | costocervical trunk | Mikael Häggström | Public domain | https://commons.wikimedia.org/wiki/File:Costocervical_trunk_with_branches.png |
| Gray522.webp | internal thoracic vessels | Henry Vandyke Carter | Public domain | https://commons.wikimedia.org/wiki/File:Gray522.png |
| Gray547.webp | epigastric vessels | Henry Vandyke Carter | Public domain | https://commons.wikimedia.org/wiki/File:Gray547.png |
| Gray530.webp | intercostal vessels | Henry Vandyke Carter | Public domain | https://commons.wikimedia.org/wiki/File:Gray530.png |
| Gray585.webp | lumbar and sacral vessels | Henry Vandyke Carter | Public domain | https://commons.wikimedia.org/wiki/File:Gray585.png |
| Gray531.webp | phrenic and suprarenal vessels | Henry Vandyke Carter | Public domain | https://commons.wikimedia.org/wiki/File:Gray531.png |
| Common_and_proper_hepatic_artery.webp | right and left hepatic arteries | Mikael Häggström | Public domain | https://commons.wikimedia.org/wiki/File:Common_and_proper_hepatic_artery.png |
| Gray533.webp | gastric and gastro-omental vessels | Henry Vandyke Carter | Public domain | https://commons.wikimedia.org/wiki/File:Gray533.png |
| Gray534.webp | pancreaticoduodenal vessels | Henry Vandyke Carter | Public domain | https://commons.wikimedia.org/wiki/File:Gray534.png |
| Gray536.webp | ileocolic vessels | Henry Vandyke Carter | Public domain | https://commons.wikimedia.org/wiki/File:Gray536.png |
| Gray534.webp | colic vessels | Henry Vandyke Carter | Public domain | https://commons.wikimedia.org/wiki/File:Gray534.png |
| Gray538.webp | sigmoid and rectal vessels | Henry Vandyke Carter | Public domain | https://commons.wikimedia.org/wiki/File:Gray538.png |
| Gray590.webp | testicular vessels | Henry Vandyke Carter | Public domain | https://commons.wikimedia.org/wiki/File:Gray590.png |
| Gray589.webp | uterine vessels | Henry Vandyke Carter | Public domain | https://commons.wikimedia.org/wiki/File:Gray589.png |
| Gray1158.webp | penile vessels | Henry Vandyke Carter | Public domain | https://commons.wikimedia.org/wiki/File:Gray1158.png |
| Internal_iliac_branches.webp | internal iliac branches | Mikael Häggström | Public domain | https://commons.wikimedia.org/wiki/File:Internal_iliac_branches.PNG |
| Axillary_branches.webp | thoraco-acromial artery | Mikael Häggström | Public domain | https://commons.wikimedia.org/wiki/File:Axillary_branches.PNG |
| Gray524.webp | scapular and circumflex vessels | Henry Vandyke Carter | Public domain | https://commons.wikimedia.org/wiki/File:Gray524.png |
| Gray609.webp | popliteal vessels | Henry Vandyke Carter | Public domain | https://commons.wikimedia.org/wiki/File:Gray609.png |
| Gray552.webp | genicular vessels | Henry Vandyke Carter | Public domain | https://commons.wikimedia.org/wiki/File:Gray552.png |
| Circumflex_femoral_arteries.webp | circumflex femoral and perforating vessels | Mikael Häggström | Public domain | https://commons.wikimedia.org/wiki/File:Circumflex_femoral_arteries.png |
| 2136ab_Lower_Limb_Veins_Anterior_Posterior.webp | veins of the lower leg and foot | OpenStax College | CC BY 3.0 | https://commons.wikimedia.org/wiki/File:2136ab_Lower_Limb_Veins_Anterior_Posterior.jpg |
| Gray555.webp | arteries of the foot | Henry Vandyke Carter | Public domain | https://commons.wikimedia.org/wiki/File:Gray555.png |
| Gray528.webp | digital arteries of the hand | Henry Vandyke Carter | Public domain | https://commons.wikimedia.org/wiki/File:Gray528.png |
| Gray573.webp | veins of the hand | Henry Vandyke Carter | Public domain | https://commons.wikimedia.org/wiki/File:Gray573.png |
| Gray574.webp | median cubital vein | Henry Vandyke Carter | Public domain | https://commons.wikimedia.org/wiki/File:Gray574.png |
| Gray575.webp | deep veins of the arm | Henry Vandyke Carter | Public domain | https://commons.wikimedia.org/wiki/File:Gray575.png |
| 2134_Thoracic_Upper_Limb_Veins.webp | subclavian vein | OpenStax College | CC BY 3.0 | https://commons.wikimedia.org/wiki/File:2134_Thoracic_Upper_Limb_Veins.jpg |
| Blausen_0390_EyeAnatomy_Sectional.webp | scleral venous sinus | BruceBlaus | CC BY 3.0 | https://commons.wikimedia.org/wiki/File:Blausen_0390_EyeAnatomy_Sectional.png |
| Gray772.webp | olfactory bulb | Henry Vandyke Carter | Public domain | https://commons.wikimedia.org/wiki/File:Gray772.png |
| Sobo_1909_633.webp | insula | Dr. Johannes Sobotta | Public domain | https://commons.wikimedia.org/wiki/File:Sobo_1909_633.png |
| Operculum.webp | operculum | User:Uwe Gille | Public domain | https://commons.wikimedia.org/wiki/File:Operculum.png |
| Gray730.webp | transverse temporal gyrus | Henry Vandyke Carter | Public domain | https://commons.wikimedia.org/wiki/File:Gray730.png |
| Epithalamus.webp | habenula | The original uploader was Mikael Häggström at English Wikipedia | Public domain | https://commons.wikimedia.org/wiki/File:Epithalamus.png |
| DA_loops_in_PD.webp | subthalamic nucleus | DA-loops_in_PD.jpg: Chris 73
derivative work: Malyszkz | CC BY 2.5 | https://commons.wikimedia.org/wiki/File:DA-loops_in_PD.svg |
| Gray727.webp | septal nuclei | Henry Vandyke Carter | Public domain | https://commons.wikimedia.org/wiki/File:Gray727.png |
| Meninges_en.webp | dura mater | SVG by Mysid, original by SEER Development Team [1], Jmarchn | CC BY-SA 3.0 | https://commons.wikimedia.org/wiki/File:Meninges-en.svg |
| Gray773.webp | optic chiasm | Henry Vandyke Carter | Public domain | https://commons.wikimedia.org/wiki/File:Gray773.png |
| Gray890.webp | check ligaments | Henry Vandyke Carter | Public domain | https://commons.wikimedia.org/wiki/File:Gray890.png |
| Gray358.webp | long plantar ligament | Henry Vandyke Carter | Public domain | https://commons.wikimedia.org/wiki/File:Gray358.png |
| Gray73.webp | bone tissue | Henry Vandyke Carter | Public domain | https://commons.wikimedia.org/wiki/File:Gray73.png |
| Gray928.webp | cochlea | Henry Vandyke Carter | Public domain | https://commons.wikimedia.org/wiki/File:Gray928.png |
| Gray920.webp | semicircular canals | Henry Vandyke Carter | Public domain | https://commons.wikimedia.org/wiki/File:Gray920.png |
| Gray920.webp | vestibule | Henry Vandyke Carter | Public domain | https://commons.wikimedia.org/wiki/File:Gray920.png |
| Gray919.webp | auditory ossicles | Henry Vandyke Carter | Public domain | https://commons.wikimedia.org/wiki/File:Gray919.png |
| Blausen_0329_EarAnatomy_InternalEar.webp | tympanic membrane | BruceBlaus | CC BY 3.0 | https://commons.wikimedia.org/wiki/File:Blausen_0329_EarAnatomy_InternalEar.png |

### Round 5 (done): the smaller items and a coloured iris
- **Labels follow bent limbs** in moving lessons (knee, run): `posePt()` works out the shader's bend (`tqPose`) on the main chip for one point; `labelPass` keeps each label's point in body space (`it.b`) and `labelLayout` moves it with the bend every frame while `U.uPoseOn` is on.
- **Breathing arrows reach the smaller airways:** after the windpipe and main bronchi, smaller arrows run out from each lung's root along every segmental (and lingular) bronchial tree of the body showing, found from the parts' own centres (20 on the male body). They turn round when you breathe out.
- **The blood drop's second lap:** after the 24 s lap to the foot, a 16 s lap goes up the carotid artery to the brain, turns blue in the brain's capillaries and comes back down the jugular vein and superior vena cava, then through the lungs (`PATHS[sex].blood2`). The caption says which lap; the first stop's text mentions it.
- **More detailed outer ear** in the hearing lesson (built in round 4).
- **Body state kept:** a lesson that changes the body state (Fight or flight → Exercise) leaves it as it is when you end it or go on to the next lesson (`endLesson` keeps `phys.scn`); the monitor still closes if the lesson opened it.
- **Coloured iris in the inside eye:** in the nervous system's eye the iris is now this body's eye colour (blue-grey male, brown female) and the cornea, aqueous humour, anterior chamber and conjunctiva are clear (`p.clear`, 16 %), so the iris and dark pupil show. The skin view's modelled eyeballs already had a coloured iris.
- Tested at 1280×800: knee lesson labels on the moving shin, 40 branch arrows in the breath lesson, lap 2 caption at the jugular vein, Fight or flight leaves Exercise on through the next lesson, iris on both bodies; no errors.

### Round 6 (done): the older on-hold list
- **Layered view ("Show the other systems faintly behind") no longer lags:** each faint system is merged once into a few ghost pieces (`GHOST`, `ghostMesh`, `ghostChunk`, `ghostSync` before `apply`), each at most 65,535 points, in each part's own colour at 7.5 %, under `bodyRoot` (height and weight still stretch it), cut with the body when a cross-section is on. Parts under 1.5 cm are left out of the ghost. Draw calls went from about 2,390 to about 330, and the headless frame rate from 9 to 34–40 a second (single view: 37). While a system is still loading, or while a lesson bends the body or Evolution reshapes it, the faint parts are drawn one by one as before (so they follow the shape).
- **Bigger tap areas** were done in round 2.
- **Evolution side by side:** Section menu → "Side by side: a modern human skeleton stands next to the ancestor or relative" (`#spSide`, `SIDE`, `sideSync`). While an ancestor's or relative's shape shows, today's skeleton of the same body stands 70 cm to its left with a "You today" tag; the camera frames both. It is the skeleton merged into a few pieces with a plain bone material, so the reshaping doesn't touch it.
- **Gut tab with a cut-through view:** "See it on the body" (and the card's button) now cuts the body front to back through the middle of what it points at (stomach, small or large intestine), so you look inside; the cut goes again when something else is shown (`NAV.gutCut`).
- Tested at 1280×800 and 390×844: layered view frame rate and look, a coronal cut with the ghosts, Lucy and Homo erectus side by side, the large intestine cut open; no errors.

### My health (built 2026-12-13 in the claude.ai artifact, merged 2026-12-14): a private symptom log on the body, and a care guide
Owner's ask (voice, Dec 13): a place to document your own physical health, and basic care for what you don't need a doctor for, unless it gets worse.
- **Button:** a clipboard in the stage bar (`#hBtn`, beside the heart and the lock). It opens **My health** (`#hlth`): a drawer on the right at 760 px and wider (the body stays in view), a full screen below that. Always at its top: 911, 988 and Poison Help (1-800-222-1222), as `tel:` links. Esc closes a form or the list, then the panel.
- **My log:** "Mark a spot on the body" hides the panel and shows a chip; the next tap on the body (`bodyTap` checks `HL.pick` first and calls `hlTap`) is the spot. It uses `zmWhere`, `bodyRegion`, `zmPick` and `ZREG`, so the place is named the same way as tap to zoom ("Right knee", "Palm of the left hand"). Then a form: where (editable), what it feels like (chips), describe it, how bad 0 to 10 (8+ shows when to call 911), when it started, constant or comes and goes, better or worse, notes, "It's better now". Also "Add without a spot".
- **Saved only in this browser:** localStorage `ca-health` (entries), `ca-health-q` (questions for the doctor), `ca-health-pins`. Each entry keeps its body-space point and normal, the body it was marked on, and every change of "how bad" with its time (`checks`). Nothing is sent anywhere. Back up / Restore make and read a JSON file (merged by entry id, the newer one wins). Delete and Delete all take two taps (no `confirm()`, which a sandboxed frame can block).
- **Dots on the body:** `#hlPins` over the canvas, placed every frame from body space (`hlPinsFrame`); colour and number = how bad now; faded when on the far side; only ongoing entries on the body that is showing. Hidden during tours, lessons, labs, Study path, tabs, Evolution shapes, and on a phone while the panel covers the body. A dot opens its entry. "Show on the body" switches body if needed and flies there with `zmRegion`.
- **List for my doctor:** every entry in plain words, ongoing first, with "how bad over time" and your questions. Print (print CSS shows only the list), Copy, Download (.txt) and Share where the browser has it.
- **Care guide:** 19 common problems (cold, flu, fever, sore throat, cough, headache, upset stomach, diarrhea, belly pain, heartburn, cuts, burns, sunburn, sprains, sore muscles and cramps, low back pain, bruises, bug bites, nosebleed). Each: care at home; call your doctor, a nurse line or urgent care if; get help right away if; source links. Top box: heart attack and stroke (BE FAST) signs, trouble breathing, bleeding, allergic reaction, 988, Poison Help. Search box. "Log it" and "Show on the body" per topic. Read more: MedlinePlus, WebMD, Mayo Clinic first aid, CDC (WebMD has no open data feed, so it is a link). Plain words, no doses ("follow the label"). Checked against MedlinePlus, CDC and Mayo Clinic in Dec 2026; recheck the facts once a year.
- Code: `HL_CARE` (topics) and the `HL`/`hl…` functions sit just before the boot lines at the end of the main script; styles at the end of the main style block. Tutorial step "Heart, lock and My health" mentions the clipboard.
- Tested: the log, form, history, doctor list, care guide search, delete and Esc in a scripted test. Not yet tested in a real browser on a phone (no browser in that build session): check marking a spot by touch, the dots following the body, the drawer beside the body on a wide screen, and Print.

## 2026-12-14 Mind & Reproduction build (branch anatomy-mind-reproduction, plan in docs/ANATOMY-MIND-REPRODUCTION-PLAN.md)
Rounds A to L, shown to Lane round by round; nothing goes to main until Lane says OK.
- **Round A (done):** shared kit `window.AnatomyKit` (stages, labels, badges `KIT.badge`, both-clocks helper, charts, sound button `KIT.sndBtn`), section files loaded the first time their tab opens (`<script type="text/x-anatomy-pack" data-src=...>`, `kitPack`), "the mind" wording pass across the app (official names such as brainstem and "gut-brain axis" kept), Family Games button on Home. Repro and Games carry `data-soon` until their rounds land: opening them says "still being built" instead of a load error. Remove `data-soon` when repro.js / games.js exist.
- **Round B (done):** `mind.js`: The mind in 3D (male and female real parts, lobes by gyrus name, cortex areas, peel slider, left/right split, ventricle cast and CSF flow, tap cards, legend) and Honest labels (age 25, dual-systems, adult neurogenesis, fetal pain, sex differences with overlap curves). Labels that would cover each other on screen hide (nearest kept, `m3Declutter`, about 7 times a second); the limbic lobe label shows only with the halves split. The sticky view strip now sits under the section heading at any heading height (`--tvh`, set by a ResizeObserver).
- The laptop shut down at about 19:25 during Round B testing; the work was intact and was committed as it was (700bf36) before going on.
- Tested (headless Edge, 1280x800 and 390x844 in `_ph.html`): male and female, lobes, cortex areas, peel, split, CSF, Honest labels, Back, Home, Evolution still opens, repro/games say "still being built". No script errors, no unnamed buttons, no tap target under 40 px, no sideways scroll on the phone.
- Round C done (mind.js): three new views.
  - Nervous system: modes Whole system / Spinal cord / Cranial nerves / Autonomic. 31 segments (female real parts; male = drawn cord split by typical proportions, badged est) with dorsal/ventral roots and ganglia; all 12 cranial nerves (real parts where the model has them, short drawn paths for the rest, marked "drawn for this view"); Sympathetic/Parasympathetic switch with organ markers, lines and moving pulses; tap cards; faint skeleton.
  - Neuron close-up: cortex patch > tissue > one neuron (dendrites, hillock, myelin, nodes, terminals, astrocyte on capillary, oligodendrocyte wrapping 3 axons, microglia) > one synapse. Send a signal (saltatory, or creeping without myelin); vesicle release at the synapse.
  - Ride the signal: Ride 1 touch something hot (reflex arrives before feeling), Ride 2 decide to move (motor cortex to quadriceps). Real ms and slow-down factor shown; Pause / Next stop / End; "Stop at each stop" box.
  - Sources (badge out): OpenStax A&P 2e 13.4 and 15.1, Biology 2e 35.4, StatPearls fibre speeds. 14 new Study lab words.
  - index.html: source badges get an invisible 44 px tap area.
  - Tested headless: male + female, desktop + phone frame, no errors, all buttons named. Not yet checked on a real phone.
- Round D done (mind.js): Growing mind view. One age slider, 21 stops (day 16 to age 90), each with a small animated scene built by the app or a chart; both clocks on every prenatal stop; badges from the research file (model, differ, est, clock, contested, check, newer, one). Extra controls: folding histology/MRI switch, tone buttons (500 Hz / 3000 Hz), EEG trace.
  - The mind in 3D got a 4th colour mode, "Where it came from": the five vesicle colours (only derivatives the research names; others grey).
  - Curve shapes between the measured points (synapse forests, peak curves) are marked as illustrative.
  - Lane, 2026-12-14: keep working through all rounds; push once the whole build is complete.
- Round E done (2026-12-14): new file 3D-Anatomy/repro.js; the Reproduction & Pregnancy tab now opens (data-soon removed from its pack tag).
  - Pregnancy: 21 stops from fertilization (X/Y sperm toggle, 46,XX / 46,XY) to week 40, both clocks on every stop. Early stops are app-built scenes; weeks 6-40 use an app-built fetus whose head shrinks relative to the body.
  - "On the body" toggle: female skin (see-through) and pelvis/spine, with an app-made uterus, baby and pushed-out belly. Fundus height follows Merck (pubic bone at 12 wk, navel at 20, then about 1 cm a week). The model has no pubic symphysis part, so its place is estimated from the bladder.
  - Size match: 9 weeks with a fruit, a ruler, cm/in and g/oz. Crown-rump length throughout, 51 cm head to toe at birth (differs from the plan, which switched to crown-heel at 20 wk). In-between sizes carry an "estimated" badge.
  - Heartbeat: moving trace for baby and mother, beat sound, week slider, chart with the 110-160 band. Labelled "A learning model, not a medical tool."
  - Sources outside the research file: MedlinePlus Fetal development, Merck consumer and professional, OpenStax 28.2-28.3, StatPearls Fetal Circulation, NCBI PMC3279166, PMC7065984, PMC8454882.
  - Skin geometry in the model is stored compressed; decode positions through the base matrix into floats before editing vertices.
- Round F done (2026-12-14): "How male and female develop" tab in repro.js, 11 stops, both clocks, all facts from the research file.
  - Shared kit and ducts shown side by side (46,XX and 46,XY, or one at a time): Wolffian blue, Mullerian red; the model state is worked out from the day after fertilization, so each stop animates its own time span.
  - SRY gene-cascade glow, a beta-catenin vs SOX9 tug-of-war gauge with an SRY toggle, outer-genitalia homology morph slider with matching colours, testis descent on a rail with a week slider, germ-cell travel, follicles in a cut-open ovary, egg-count chart (classic vs about 10x fewer, "debated").
  - The dashed "10x fewer" line is the classic line divided by 10, said so on the chart; it is not a fitted curve.
- Round G done (2026-12-15): "Differences (DSD)" tab. Five conditions (Turner, Klinefelter, CAH, 5-alpha-reductase type 2, complete AIS), each shown on a six-step pathway diagram with "acts here", plus a karyotype panel or a small drawing (lock that ignores the key, blocked converter, overactive adrenal). Research-file numbers only; "remains controversial" badge on Turner and Klinefelter; no value words.
- Round H done (2026-12-15): "Birth" tab. Reuses the see-through mother from Pregnancy at week 40 (the same 3D group is moved between the two stages' scenes). Stage 1: cervix ring 0-10 cm with latent/active readout; stage 2: the seven cardinal movements on a path through the pelvis, skin hidden (pelvis bones only); stage 3: placenta separates and is delivered, uterus shrinks. Play/Pause, Replay, progress slider.
  - Source: StatPearls NBK544290 (Normal Labor), marked outside. The plan also named OpenStax 28.5, but its page address returned 404, so only StatPearls is cited.
- Round I done (2026-12-15): "Birth to old age" tab with four modes: Babies and children (mini-puberty and adrenarche timeline), Puberty (age slider 8-18, paired girl/boy milestone cards with rough Tanner stage, growth-speed chart, testis-volume table, voice-box drawing at birth vs adult, menarche trend, breast-tissue note), Adults compared (seven cards, Averages/Overlap toggle; overlap curves have a "model" badge), Aging (estradiol and testosterone chart 20-80).
  - Differs from the plan: puberty uses paired cards, not paired 3D figures, because the research gives no heights by age to scale figures honestly. Vocal-fold length is shown at birth and adult only (no in-between values in the sources).
- Biology link done (plan 2.8): Pregnancy stops and the Birth tab show "Open the matching lesson" buttons that open biology-and-dna.html#l-3-1 ... #l-3-9 in a new tab (lessons 3.1-3.9 exist; checked that #l-3-3 opens Implantation).
- Round letters: my commits used E-I for the plan's rounds E-G (pregnancy; sex development; DSD; birth; birth to old age). Still to do from the plan: Tests (Part 3), Family Games frame + Put it in order + Zip the tube, the Surgery Game, then the full test and polish pass.
- Tests done (plan Part 3, 2026-12-15): a "Tests" tab in both sections, from one shared engine in index.html (KIT.testView, KIT.dragOrder, KIT.tapHook).
  - Multiple choice (8 questions drawn from each section's own data and its vocabulary), Put in order (drag, touch, or keyboard: Space to pick up, arrows to move), Touch-to-pick (a sticky question bar; the test switches to the right view and sets it up).
  - A "What you missed" list after every test. Scores go to ca-quiz with sys "k-mind" / "k-repro" (not "repro", which is the body's Reproductive system) and kind kmc / korder / kfind; Profile shows them.
  - Touch-to-pick targets: mind lobes (peeled to the lobes), deep parts (peeled and halves opened), cranial nerves, spinal segments; Mullerian/Wolffian ducts, gonad, sinus, prostate buds, forming uterus, placenta, cord, sac. Checked by tapping a grid over the stage until each was found. The amygdala could not be reached by tapping, so it is not asked. Tapping a part in Pregnancy or sex development outside a test now shows its name.
- Family Games, first round (2026-12-15): new file 3D-Anatomy/games.js (data-soon removed from its pack tag in index.html).
  - Shared frame: 1-4 players with names and colours, a turn banner with scores, Kid / Adult switch, 1-3 turns each, a winner screen with confetti, high scores per game and mode (localStorage ca-games-hs), Help, sound and vibration through the sound button.
  - Put it in order: 4 decks (pregnancy, the growing mind, steps of an operation, cardinal movements of labor); Kid 5 cards no timer, Adult up to 8 cards with 60 s. 10 a card in place, 5 a card in the longest run, time bonus.
  - Zip the tube: 3D neural plate in 12 parts; swipe from the neck outward, the head end closes before the tail end (research file: folds meet ~day 22, head neuropore days 24-26, tail 26-28). "Play with buttons instead" for keyboard and screen readers.
  - The tube hit boxes need userData.pick or KIT.stage pick ignores them.
- Surgery Game, first part (2026-12-15, plan round J), in games.js; rename it with SURGERY_GAME_NAME at the top of games.js.
  - 3D operating room built in code: tiled floor, walls, table and leg drape, two-head surgical light, IV pole (bag, drip chamber with falling drops, tubing to the right forearm), anaesthesia cart, a vital-signs monitor (canvas texture), and a tool tray with 9 tappable tools.
  - The patient is the app's real male or female body (C.ensure), lying face up; pick Skin only, Skeleton, Organs, Nervous system, Blood vessels, Muscles or All (under see-through skin). Sites (arm, thigh, belly) snap to the real skin points (sgSite), so they fit both bodies.
  - Cases: Full operation (10 steps: scrub, gloves, wristband with two identifiers, anesthesia and monitor, paint the skin, time-out and scalpel along a guide line, retractor, the procedure (pick the right tool), stitches in order, recovery); Medicine injection (route, right syringe, site, needle angle dial, slow push); IV saline (tourniquet, find a straight vein, low angle, stop at the flash, 0.9% saline bag, drip rate).
  - Mistakes: buzz, red flash, scene shake, vibration, monitor heart rate up and a warning beep. Steady-hand meter on the cut, time bonus in Adult mode. Every 2D close-up has a button way to play too.
  - Sources (all marked "From outside the research file"): StatPearls hand hygiene NBK470254, surgical errors NBK592394, IM injection NBK556121, peripheral line NBK539795, normal saline NBK545210; MedlinePlus IM 000935 and SQ 000430; OpenStax Clinical Nursing Skills 12.5; Merck Manual peripheral IV; American College of Surgeons instrument guide. The stethoscope card has no fetched source and is marked Unverified.
  - New badge kind "game" (Game only) in index.html KB, for made-up medicines, game units and monitor numbers.
  - The laptop ran out of memory during testing (3.7 GB total); headless Edge was closed. Not yet checked by eye: where the site ring sits on the female body after the skin snapping.
- Surgery Game levels (2026-12-15, plan round K), in games.js after the injection and IV code:
  - Bones and Organs: drag the glowing part straight up out of the body along a green tunnel (the drag surface is upright and the camera looks from the side, so "up" is possible on a flat screen). Leaving the tunnel names and flashes the nearest real neighbour part ("You touched the ..."). The part then goes on the tray with a label. Rebuild step: the camera looks from above, drag each part across a flat surface to its yellow outline; it snaps when close. Kid mode has a wider tunnel and snap; organ tunnels are tighter in Adult mode.
  - Nerves: trace the real drawn nerve (right sciatic, median, ulnar, radial, femoral, tibial) from the top end; a tension meter, and going too far off snaps it (retry from the start).
  - Blood vessels: pick a tool, then clamp point 1, clamp point 2 (hemostats), cut between (scissors), tie both ends (needle holder). Cutting first or using the wrong tool flashes the vessel red and makes the monitor warn; no blood or gore.
  - Organs level loads only the heart from the cardiovascular system (the HEART name pattern), to keep memory down.
  - Camera moves in the Surgery Game go through sgFly/sgFrame, which cancel a move still running (a leftover move used to override the next one). The surgical lamps hide when the camera is above them.
  - Taps check clamp points and tools first and skip the see-through skin, which used to catch every tap.
  - Not auto-tested: tracing a nerve with a real finger drag (the button way and the trace logic were tested). Check it on a phone.
- Full test pass (2026-12-15): every tab of Mind and Reproduction, and every Family Games screen, at 390x844, 844x390 and 1280x800: no script errors, no sideways overflow, every control at least 40 px. Fixed: sliders in these sections were 16 px tall (now min 40 px).
- Wording audit: "brain" only inside official names, Latin/Greek roots and source titles; reworded the two lines that named "andropause" and "male/female mind" while rejecting them; no real medicine names in games.js.
- Learn topic t-surg ("Surgery and medicine") now has 16 words, added in games.js.
- Next: push (Lane said to push once the build is complete).

## 2026-12-23 Fleet fix pass (branch fleet/fix-batch-5; findings in docs/fleet/parts/3d-anatomy.report.md)
Only faults from the report were fixed. Nothing was added or removed; tours, menus and the Stops list were not touched. Full list: docs/fleet/history/3d-anatomy/CHANGELOG.md. The untouched files are in docs/fleet/history/3d-anatomy/original/.
- index.html: a message when three.js or OrbitControls does not load ("The 3D viewer could not load. Check your connection and reload."); the Vocabulary "Sound is off" message now points to Unmute on a tour or lesson card; `KIT_VER` is `20261223`. **Change `KIT_VER` every time mind.js, repro.js or games.js changes**, or phones keep the old files.
- mind.js: `first()` no longer uses a regex look-behind (Safari before 16.4 cannot read one, and the whole file would fail); the corpus callosum test question opens the halves halfway (a full split hides middle parts, and the male corpus callosum is one middle part); Reset the view sets "Closed" and the caption; the female stomach marker in the Autonomic view is placed from the liver rows of the body list; the Longitudinal fissure label is hidden in the fetal MRI view; one Honest labels line reworded.
- repro.js: `first()` as above; `momLoad` is one shared promise (`MOMP`, `momLoad1`), so Birth and "On the body" wait for a load already running; `setLive()` writes the three aria-live lines only when their text changes.
- games.js: the Organs level finds 9 organs on the female patient. `HEART` takes her heart names; `FKID` is her kidney parts, split into Right and Left by the side they sit on (an item may carry a 4th value, -1 right or 1 left, read in `sgItems`); bladder, pancreas and appendix patterns take her names.
- Do not use regex look-behind `(?<=` or `(?<!` anywhere in this app.
- Tested by parse checks and small temp pages only; the full 3D page was not run. Lane to check on a phone: the female Organs level, "Tap the corpus callosum" on the male body, the stomach in the female Autonomic view.
- Left for Lane: the dead "Side by side" tick box, the hidden tutor, `?pack=` loading any script from a link, the 6 "Image coming soon" entries, and the leftover code listed in the report.

## Next on the roadmap
Items 1 to 8 of the owner's 2026-12-14 list are done (rounds 1 to 6 above).
1. **Multiple languages** (left for another day by the owner).
2. Owner to check on a real phone: the inner ear parts, side by side, the layered view's speed, the gut cut, the quizzes.
