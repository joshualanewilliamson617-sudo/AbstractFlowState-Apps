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

## Unfinished / ideas
- The body files have no inner ear; since Round 3 of 2026-11-23 the hearing lesson uses a built ear model (`buildEar`).
- An earlier request (2026-11-22, second list) was replaced by the 2026-11-23 one: layered-view lag, bigger tap areas, starting builds, Evolution reshaping per era with side-by-side models, a gut tab with coronal cut. Not done; ask the owner before picking these up.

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
- Ask the owner whether moving lessons should also keep the body state (Fight or flight leaves the vitals on Exercise, as it did before).
- Breathing arrows could split into smaller bronchi; the blood drop could take a second lap through the arm or brain.
- The ear model is built from simple shapes; a more detailed pinna would look better from close up.
- Labels don't follow bent limbs while a moving lesson plays (they use the resting pose).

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
- Labels still don't follow bent limbs during moving lessons.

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
