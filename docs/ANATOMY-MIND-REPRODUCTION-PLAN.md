# 3D Anatomy: Mind & Nervous System, Reproduction & Pregnancy, Tests, Family Games: build plan

Status: **approved by Lane 2026-12-14.** Answers: 1 three lazy-loaded files (mind.js, repro.js, games.js); 2 reword every visible "brain" in the whole app; 3 show each round as it finishes and keep going; 4 the research file goes to GitHub with the build.
Branch: `anatomy-mind-reproduction` (from main at `2fc75dc`, which already has the whole earlier build-out: My health, Home/Back, button names, quizzes, inner ear, iris, layered-view speed-up, side by side, gut cut).
Nothing goes to main until Lane says OK. This build overrides the standing auto-push rule.

Research file: `docs/research/development-research.md`. It is Lane's file "Verification and development research claude 3d anamoty.md" from the old folder's `docs/research/`, copied over unchanged (the old folder is untouched). Every number in this build comes from it, or from an outside source marked "from outside the research file".

---

## 0. Ground rules for the whole build

| Rule | How it is done |
|---|---|
| "The mind", never "the brain", in visible text | New text uses "the mind". The existing app has about 100 visible uses of "brain" or "brains" (not counting brainstem and braincase). They are reworded in one pass ("the mind", "the mind's"). Official names (brainstem, cerebral cortex, hypothalamus, BICAN, BrainCharts) and journal titles stay. A test lists every visible "brain" that is left and fails if one is not an official name. |
| Both clocks on every prenatal number | One helper, `clk(postFert, ga)`, prints for example "Day 22 after fertilization · GA about 5 wk 1 d". The week slider always shows both. Ranges where sources differ ("days 24–26 / 26–28"). Where the research says the clock is unknown, the label reads "clock as reported". |
| Research labels kept | Badges in one style: **sources differ**, **debated**, **contested model**, **estimated**, **newer estimate**, **one study's finding**, **unverified**, **from outside the research file**. Items the research lists as unverified (for example "pruning removes up to about 50% of synapses", "nerve speeds up to 120 m/s", "sperm production 64–74 days") are either left out or shown with an "unverified" badge, unless an outside source is fetched for them (then marked as outside). |
| Learning only | Every new section, the heart monitor and every game carry: "For learning only. This is not medical advice." |
| Family-friendly | Plain anatomy and biology. No gore: bleeding is a red glow plus a monitor warning; cuts are a clean line; the birth animation is clinical and shown through a see-through mother view. |
| Male and female | Every view that applies works on both bodies (the body switch stays live). Puberty and adult compare views show both side by side. |
| Phone and desktop | Tested at 390×844 (phone portrait), 844×390 (phone landscape) and 1280×800 (desktop). Touch, mouse and keyboard for everything. Tap areas at least 44 px. |
| Smooth on the phone | Heavy parts load only when their section opens (see 0.1). Frame-rate checks in every round, including layered views. The phone gets fewer polygons for the procedural models. |
| Home, Back, naming | Every new screen joins the Back history (`navMark`); Home closes it. Every new button gets a name from the one naming system (`BTN_NAMES`, "Open…", "Show…", "Start…", "Close…"). The button audit test must still find 0 unnamed controls. |
| Study lab | Every new term gets a full vocabulary entry (say, root, Latin, connects to, picture where a licensed one exists) and shows in the Study lab and the quizzes. |
| Outside facts | Only OpenStax, StatPearls/NCBI, MedlinePlus and Merck. Each is cited in the notes file under "From outside the research file". |

### 0.1 File layout (one decision for you, see Questions)

The app is one 1 MB `index.html` plus model files. This build will add an estimated 500–800 KB of code and data. To keep the first load fast on your phone, I'd put the new sections in three files beside it, loaded only when you open them, the same way the body models load:
- `3D-Anatomy/mind.js`: the Mind & Nervous System section
- `3D-Anatomy/repro.js`: the Reproduction & Pregnancy section
- `3D-Anatomy/games.js`: Family Games

`index.html` keeps the menus, the shared tools (clocks, badges, vocabulary, tests) and the code that loads these files. If you'd rather keep everything in the one `index.html`, I can do that, but the first load gets slower.

---

## Part 1: Mind & Nervous System

Opens from **Section → Mind & Nervous System**. It has its own tab strip: *The mind · Nervous system · Neuron · Ride the signal · Growing mind · Honest labels*.

### 1.1 The adult mind in 3D
- **Parts used:** the bodies' own mind parts. The male model has hippocampus, amygdala, cingulate gyrus, corpus callosum, caudate, putamen, globus pallidus, thalamus, hypothalamus, pituitary, midbrain, pons, medulla, cerebellum and 66 ventricle parts. The female model has finer subdivisions (for example the cingulate in 3 parts and 28 thalamic parts) plus the insula.
- **Lobes:** neither model has lobes as single parts, so each gyrus part is assigned to its lobe (frontal, parietal, temporal, occipital, insula, limbic) by name. A lobe can then be selected, coloured and labelled as one.
- **Main cortex areas** (primary motor, primary somatosensory, visual, auditory, Broca's, Wernicke's) are shown as soft colour patches painted on the gyri, with clean labels.
  - Wernicke's area gets the research's "disputed borders" note.
  - "Brodmann's 52 areas" is shown with the research's caveat (several numbers are missing from the human map).
- **Ventricle cast:** the ventricle parts are drawn as one see-through blue cast. A CSF flow animation runs particles from the lateral ventricles through the interventricular foramina, third ventricle, aqueduct and fourth ventricle, out to the subarachnoid space.
  - Numbers from the research: about 500 mL made a day (sources: 400–600 mL), 125–150 mL present, renewed about 3–5 times a day.
- **Tap any part:** a card with its name, job and a plain description. Basal ganglia, limbic parts and lobes each get a group card.
- **Peel slider:** scalp → skull → dura (the dura mater entry exists from round 4) → arachnoid and CSF → cortex → white matter → deep parts. Each step fades the layers above.
- **Left/right split:** the hemispheres slide apart along the midline, showing the medial surface (cingulate, corpus callosum cut face, thalamus).
- **Male and female:** same views. The female model is more detailed, and the card says which body's model you are looking at.

### 1.2 The whole nervous system
- **Spinal cord:** the female model already has every segment (C1–C8, T1–T12, L1–L5, S1–S5, Co). The male model doesn't, so its cord is divided into segments by level along its spinal canal, using the vertebra positions. Every segment is labelled and colour-banded by region.
  - Dorsal and ventral **nerve roots** are drawn for each segment (new drawn parts, the same method as the 68 drawn nerves from round 4).
- **All 12 cranial nerves**, each with its number (I–XII), name and job.
  - The male model has some of them (optic, oculomotor, trochlear, trigeminal and facial, plus parts of others in the drawn nerves). The missing ones are drawn: olfactory, abducens, vestibulocochlear (it joins the round-4 inner ear), glossopharyngeal, vagus with its long path to the gut, accessory and hypoglossal.
  - The note from the research: 10 of the 12 start in the brainstem, but XI's spinal root comes from the upper cervical cord.
- **Major peripheral nerves:** the 68 drawn nerves (arm, leg, trunk plexuses) are grouped and labelled, with the missing big ones added (phrenic, intercostals, femoral, obturator, sciatic branches, pudendal).
- **Autonomic system** with a **Sympathetic / Parasympathetic** switch.
  - Sympathetic: the sympathetic trunk (entry exists) with its ganglia, from T1–L2, with lines to each organ it reaches.
  - Parasympathetic: cranial nerves III, VII, IX, X and the sacral outflow S2–S4.
  - The organs reached light up in the switched colour, and an organ list explains what each side does to it (heart rate, pupils, gut, bladder and so on).

### 1.3 Neuron close-up
- **Zoom:** a smooth camera dive from a cortex patch into a procedural tissue block, then to one neuron.
- **The neuron:** cell body, branching dendrites with spines, axon hillock, axon wrapped in myelin segments with nodes of Ranvier, and axon terminals ending in one big synapse inset (vesicles, cleft, receptors).
- **Glia beside it:** astrocytes touching a capillary, an oligodendrocyte wrapping several axons, and microglia.
- **Signal:** a glowing pulse jumps node to node (saltatory conduction), reaches the terminal, vesicles release, and the signal crosses to the next cell.
- **Numbers from the research:**
  - "About 86 billion neurons (a 2009 count of four adult male brains, about ±10%). A 2024 analysis argues for about 61–99 billion; replies defend about 86 billion." Badge: **sources differ**.
  - "Neurons and non-neuron cells are about equal in number (roughly 1:1). The old '10 glia per neuron' figure is not supported."

### 1.4 Ride the signal
A ride-along camera on one signal, with each stop's name as you pass it, a speed readout, a pause at every stop (auto-pause, plus Next and Pause buttons), and Home/Back.
- **Ride 1, "Touch something hot":** fingertip receptor → median nerve (the same path the nerve lesson already uses) → dorsal root → spinal cord.
  - **The reflex branch:** an interneuron → motor neuron → biceps, and the hand pulls back.
  - **The feeling branch:** up the cord → brainstem → thalamus → somatosensory cortex: "you feel it".
  - The ride shows that the hand moves before you feel the heat.
- **Ride 2, "Decide to move":** motor cortex → internal capsule → brainstem → corticospinal tract down the cord → L4/L5 → femoral or sciatic nerve → a thigh muscle contracts.
- **Speeds:** the research lists "up to 120 m/s" as unverified, so the speeds (fast myelinated about 70–120 m/s, slow pain fibres about 0.5–2 m/s) come from OpenStax/StatPearls and are marked **from outside the research file**. The readout shows the real speed and how much the ride is slowed down.

### 1.5 Growing mind: one age slider
One slider, from about day 16 after fertilization to age 90. Prenatal positions show both clocks. Each stop has its own 3D scene or diagram, as the research suggests:

| Stop | Research numbers (both clocks) | Scene |
|---|---|---|
| Neural induction | ~days 16–18 · GA ~4.5 wk. Label: "conserved vertebrate mechanism, limited direct human evidence" | Flat disc in a blue BMP fog; node particles clear a keyhole |
| Neural plate and groove | day 18 (CS8) · GA 4 wk 4 d | Folds rise like two waves |
| Folds fuse | ~day 22 (CS10) · GA ~5 wk 1 d; neural crest migrates days ~21–28 | Zipper from the neck both ways; crest sparkles stream out |
| Neuropores close | head ~days 24–26, tail ~days 26–28 · GA ~5.5–6 wk; **sources differ** (StatPearls 25/28, Stiles & Jernigan 25/27, Copp & Greene 26/28) | Two blinking holes closing in order |
| Three vesicles | end of week 4 · GA week 6 | Three coloured balloons; head and neck flexures bend |
| Five vesicles | week 5 (some sources: by day 49) · GA weeks 7–9; **sources differ** | Five balloons in five colours, the **same colours** used in the adult model's "where each part came from" view |
| Neuron factories | from PCW 6 (GA 8) to mid-pregnancy; oSVZ ~PCW 12 (GA 14); counter "hundreds of thousands per minute (rough estimate)", badge **estimated** | Ventricle-wall close-up: radial glia fibres, nuclei bobbing and dividing |
| Inside-out stacking | cortical plate 8–9 PCW (GA 10–11) | "Elevator" cross-section, each wave a new colour passing the earlier ones |
| Subplate | appears ~weeks 11–12; largest layer at GA 24–27 wk | Hazy layer under the plate |
| Folding | histology: fissure GW 8, Sylvian etc. GW 14–16, central GW 20–24, frontal/parietal GW 25–26, secondary GW 30–35, tertiary GW 36+; MRI sees them later (Sylvian 16, central 25). **Histology vs MRI timing** switch | Grooves draw themselves in order on a growing surface |
| Thalamic wiring | reach subplate 13–15 PCW, enter cortex 24–26 PCW (GA 26–28) | Threads wait in the haze, then dive in; an EEG trace goes from flat to "delta brushes" |
| First sense responses | 500 Hz tone at GA 19 wk (likely brainstem), 3000 Hz by 35 wk; movement ~7.5 wk, hiccups 2–3 wk later ("clock as reported") | Sound rings and a response flash |
| First myelin | ~20 weeks, brainstem tracts | First white glow in the brainstem |
| Fetal pain and consciousness | **contested**, opinion-level (the research's wording) | Text card only |
| Growth to ~95% by 6 | ~25% at birth, 77% by 2, ~95% by 6; BrainCharts ~80% of maximum at 3; 2026 "64% at 3 months" marked **check** | Mind model scaling beside a body silhouette |
| Two synapse forests | visual cortex peaks at 140–150% of adult at 4–12 months; prefrontal later, declining from puberty into the third decade; note on few post-mortem samples | Two forests growing and thinning on the slider |
| Myelin sweep | sensory before motor, back before front, birth to ~30 | A white glow sweeping from the brainstem to the prefrontal cortex |
| Language window | 6–8 mo all contrasts, 10–12 mo mostly native; babbling ~6 mo, words ~12 mo, 1–2 words a day after ~50 | A narrowing (not slamming) gate graphic |
| Puberty remodeling | 2026 ABCD: tied to puberty, not age; 6–22% follow the textbook pattern; age of fastest thinning varies by up to 7.5 years | Cortex thinning shown as varied, not one wave |
| Peak curves | grey ~5.9 y, subcortical ~14.4 y, white ~28.7 y (Bethlehem 2022); white-matter volume ~34 y (May 2026), badge **newer estimate** | One chart with the three curves plus the 2026 one |
| Wiring turning points | ~9, 32, 66, 83 years, badge **one study's finding** (Mousley 2025, cross-sectional, thin late-life data) | Markers on the slider |
| Age-25 claim | the research's corrected wording, word for word | Card |
| Aging time-lapse | volume −0.3%/yr in the 40s, −0.5%/yr in the 80s; ventricles +1–2.5%/yr; hippocampus −1–1.4%/yr (vs 3–5% in early Alzheimer's) | Sulci widen and the ventricle cast swells on the slider |

### 1.6 Honest labels
- **Age 25:** "Different parts of the mind mature at different times, and change continues past 25. The age 25 comes from studies whose data stopped around age 20. One 2025 study puts a major wiring turning point near age 32."
- **Dual-systems model:** shown with a **contested model** badge and its supporters' "sometimes oversimplified the evidence".
- **Adult neurogenesis:** "Most of your neurons were made before birth. Some evidence suggests a small number of new neurons keep forming in the hippocampus; scientists still disagree." This is the research's exact wording. The detail card has 354 dividing progenitors among about 300,000 nuclei, 5 of 14 adults with none detected, and the eLetter.
- **Fetal pain and consciousness:** **contested**.
- **Sex differences:**
  - Overlapping bell curves for total volume (male average about 11% larger, a large effect with heavy overlap, tracking head and body size) and for 3D mental rotation (d ≈ 0.6, which shrinks with practice).
  - A **correct for head size** switch that shrinks the volume gap.
  - The exact effect size for volume isn't in the research, so it comes from Eliot et al. 2021 and is marked outside if fetched; otherwise the curves are drawn as illustrative and labelled so.
  - Never "male mind" or "female mind". The mosaic finding and the size-corrected differences get a **debated** badge.

---

## Part 2: Reproduction, Sex Development & Pregnancy

Opens from **Section → Reproduction & Pregnancy**, with tabs: *Pregnancy · Size match · Heartbeat · How male and female develop · Differences (DSD) · Birth · Birth to old age*.

### 2.1 Pregnancy on a week slider (fertilization to birth)
The slider runs from day 0 to GA 40 weeks, always showing both clocks. Each stop shows its size and weight, the new parts that appear, and an "On the body" mother view beside it.

The models are procedural and built in the app, because no licensed embryo or fetus meshes exist that fit the app's licences:
- **Fertilization:** the egg (zona, corona cells), one sperm with an **X or Y chip** (a toggle, or random), the chip merging, and a **karyotype panel** lighting 46,XX or 46,XY. The egg always carries X.
- **Cleavage:** 2 → 4 → 8 → morula.
- **Blastocyst:** inner cell mass, trophoblast, cavity.
- **Implantation:** "starts at the end of week 1 and is complete by the middle of week 2 (Carnegie stage 5, days 7–12)", plus the "50–75% never implant" line marked as a textbook estimate.
- **Gastrulation:** primitive streak at CS6, days 13–15, week 3, with the research's note that textbooks blur this point.
- **Neural tube:** shared with the Growing mind slider, so it's the same model.
- **First heartbeat:** "around days 21–23 after fertilization (about GA 5 weeks 1–2 days)", with the **sources differ** note on when it moves blood (OpenStax a week later / day 21–22 / StatPearls day 23). The heart tube pulses.
- **Embryo to fetus:** the end of week 8 after fertilization (GA 10). Outside source: OpenStax 28.2.
- **The fetus week by week to full term:** a smooth sculpted body (a metaball surface: head, trunk, limbs, fingers by stage), curled in the amniotic sac. Its proportions change by week, the head getting relatively smaller.
- **New parts by week** (limb buds, eyes, fingers, external ear, hair, eyelids opening and so on): from OpenStax / MedlinePlus "Fetal development", marked outside.

The mother view beside it shows the female body with see-through skin, and the uterus, placenta, umbilical cord and amniotic sac growing with the baby. The fundus height follows the week (outside source, Merck).

### 2.2 Size-match slider
- The real-size baby beside a matching everyday object, all drawn in 3D by the app: poppy seed, sesame seed, lentil, blueberry, raspberry, lime, lemon, avocado, mango, papaya, cantaloupe, small watermelon and so on.
- Length and weight in **inches and cm, ounces and grams**, with a ruler under the model.
- Sizes are crown-rump length until about GA 20 weeks, then crown-heel length (the label says which), from an outside source (MedlinePlus / Merck / OpenStax tables), marked outside.

### 2.3 Baby heart-rate monitor
- A monitor panel beside the pregnancy model, starting at the first heartbeat.
- It shows the beat speed by week, rising early in pregnancy and then settling in the term range (about 110–160 bpm), with a moving trace and a soft heartbeat sound (mute button).
- The mother's heart rate is shown next to it for comparison, rising a little through pregnancy.
- Ranges from StatPearls/Merck, marked outside.
- Labelled **"A learning model, not a medical tool."**

### 2.4 How male and female develop (the research's table, both clocks)
- **Shared kit until about week 6:** "until approximately the sixth week post-fertilization, no sexual difference is observable". Bipotential gonad, **Wolffian ducts in blue, Müllerian in red**, identical outer folds, in a "dual-track" cutaway.
- **Germ cells travel:** days ~22–36 · GA ~5–7 wk. Glowing particles from the yolk-sac wall along the gut to the genital ridges.
- **SRY switches on (XY):** days 41–44 · GA ~8 wk. Gene-cascade glow SRY → SOX9 → Sertoli cells → testis cords.
- **Testis hormones:**
  - weeks 8–9 · GA 10–11: **AMH** particles erase the red duct from the top down, and **testosterone** thickens the blue one. The research's note about StatPearls' two Leydig timings is shown.
  - Müllerian ducts gone by week 10 (GA 12), and prostate buds appear.
- **Ovary program (XX), an active program:**
  - ~week 10 · GA ~12: WNT4/RSPO1 → β-catenin blocks SOX9, and FOXL2 holds ovary identity.
  - A **β-catenin vs SOX9 tug-of-war gauge**, tipped by an **SRY toggle**. Not a "default".
- **Müllerian fusion:** day 56 · GA ~10 wk. The Y-shaped ducts zip into the uterus, cervix and upper vagina.
- **Outer genitalia:** weeks 9–14 (male), 11–20 (female), +2 for GA. A **homology morph slider** with matching colours: tubercle → glans/clitoris, folds → shaft/labia minora, swellings → scrotum/labia majora. Clinical, schematic style.
- **Testis descent on a rail:** phase 1 ~10–23 wk (INSL3, gubernaculum), phase 2 ~24–35 wk (androgens), "clock varies by source". 2–4% of newborn boys have an undescended testis.
- **Follicles form:** weeks 15–18 · GA 17–20. A zoomable ovary cortex.
- **Egg-count chart:** the textbook curve (6–7 million at ~20 weeks, 1–2 million at birth, 300,000–400,000 at puberty) beside the lower model curve (about 10× fewer; about 1% of newborns with a million or more). Badge **debated**, with the research's Baker 1963 note.

### 2.5 Differences of sex development
Each condition is linked to the step where it acts, using the research's numbers and plain biology, with no value words:

| Condition | Where it acts | Shown as |
|---|---|---|
| Turner (45,X) | karyotype | Karyotype panel; about 1 in 2,000–2,500 female births |
| Klinefelter (47,XXY) | karyotype | Karyotype panel; about 1 in 500–1,000 male births, often underdiagnosed |
| CAH (21-hydroxylase) | the adrenal | Overactive adrenal; about 1 in 15,000; 46,XX outer genitalia virilized, internal organs female |
| Complete AIS (46,XY, AR gene) | androgen receptor | "Lock that ignores the key"; internal testes, no uterus; about 2–5 per 100,000 |
| 5α-reductase type 2 deficiency | conversion to DHT at the tubercle | Blocked converter; rare, "no reliable prevalence figure was found" |

The intro uses the research's facts:
- DSD are grouped as sex-chromosome, 46,XY and 46,XX.
- Atypical genitalia occur in about 1 in 1,000–4,500 births, and CAH is the most common cause.
- Whether Turner, Klinefelter and simple hypospadias count as DSD "remains controversial".
- "People with DSD have varied identities and outcomes."

### 2.6 Birth
A clinical, non-graphic 3D animation in the see-through mother view: the pelvis, the uterus and the baby.
- **Stage 1:** the cervix thins and opens (a ring with a cm readout, 0–10 cm), in the latent and active phases.
- **Stage 2:** the baby descends and turns through the pelvis (the cardinal movements: engagement, descent, flexion, internal rotation, extension, external rotation, expulsion), shown with the pelvis bones only.
- **Stage 3:** the placenta separates and is delivered.

Sources: OpenStax 28.5 and StatPearls "Stages of Labor", all marked outside. No graphic imagery: the mother view is the see-through body.

### 2.7 Birth to old age
- **Mini-puberty:** boys peak at about 1–3 months and it fades by about 6 months; girls' FSH can stay high until 2–4 years.
- **Adrenarche:** about 6–8 years, in both sexes.
- **Puberty on paired male and female figures**, on one age slider (8–18):
  - **Tanner badges.** The B2→pubic hair gap uses the research's corrected **1–1.5 years**.
  - Testis volumes by stage, labelled with their source (StatPearls SMR).
  - B2 at 10.2 years, menarche at 12.6 (US data), plus the textbook 12.4 and the 2024 cohort trend (12.5 → 11.9, under-11 rising from 8.6% to 15.5%).
  - Boys: testes 4 mL at 11.5 years, adult genital stage at ~14, spermarche ~14.
  - **Growth-velocity curves** drawing beside each figure (peaks: girls ~11–12, boys ~13–14 at ~9.5 cm a year).
  - **Larynx inset** with a mm readout (vocal folds ~2 mm at birth → ~16 mm men, ~10 mm women; the voice drops about an octave in men, 3–4 semitones in women).
  - About half of boys have temporary breast tissue growth (Endotext ~50%; StatPearls "some males").
- **Adult compare mode**, with an **overlap toggle** showing distributions instead of single averages:
  - testosterone ranges
  - skeletal muscle 33.0 vs 21.0 kg (about 40% upper, 33% lower body)
  - heart about 26% lighter but the same per kg of lean mass
  - hemoglobin 12–15% higher in men
  - pubic arch 90–100° vs ~70°, with the "android" note and differences visible from 9 weeks
  - visceral 5.0 vs 2.6 L and gluteofemoral fat 11.3 vs 9.3 L
- **Aging:**
  - a two-line hormone chart from 20 to 80: estradiol dropping at about 51 (menopause 45–56, median 51), and testosterone sloping gently (total −0.4%/yr, free −1.3%/yr) in a shaded band
  - the term **"late-onset hypogonadism"** (2–6% of men 40–79), never "andropause"
  - muscle −1.9 kg per decade in men and −1.1 kg in women

### 2.8 Link to Biology and DNA
`biology-and-dna.html` is in the repo. I'll check whether it has lessons 3.1–3.9 on pregnancy, and add "Open the matching lesson" links (opens the other app in a new tab) on the matching pregnancy stops. If those lessons don't exist or can't be opened at a given spot, I'll tell you rather than guess.

---

## Part 3: Tests for both sections

The tests use the existing quiz system (`QZ`, the `ca-quiz` scores, the Profile table), extended:
- **Multiple choice:** questions built from the new sections' data (parts, cranial nerves, segments, stages with both clocks, DSD steps, labels such as "which claim is contested?"). Each section has its own question bank, plus the vocabulary.
- **Touch-to-pick:** "Tap cranial nerve VII", "Tap the T6 segment", "Tap the hippocampus", "Tap the Müllerian duct", "Tap the placenta". This uses `qzOnTarget`, extended to the procedural models.
- **Timeline tests:** drag steps of the mind's growth or of pregnancy into order. Drag and drop with touch and mouse, plus keyboard (pick up with Space, move with the arrows).
- **Review:** after every test, a "What you missed" list with your answer, the right answer and a one-line why. Scores are saved and shown in Profile.

---

## Part 4: Family Games

**Family Games** is reachable from the Home screen (a big button) and from Learn.
- **Shared frame:**
  - 1–4 players taking turns on one device, with names, colours, a turn banner, a scoreboard, a winner screen and confetti
  - a **Kid / Adult** difficulty switch
  - a high-score board saved on the device
  - a Help screen with the rules
  - sound effects made in the app (Web Audio, no files), and phone vibration where supported, with a mute button

### 4.1 The surgery game (the main game; name kept in one constant, `SURGERY_GAME_NAME = "Surgery Game"`, for you to rename at the end)
This is our own original game. It does **not** use the name, characters, art or look of any commercial tweezers game: no cartoon patient, no red nose, no flat board, no buzzer graphics copied from anything.

- **Scene:**
  - a 3D operating room: tiled floor, walls, a large surgical light (two lamps on arms casting a soft spot), an operating table with a drape, an IV pole, a tool tray, an anesthesia cart and a vital-signs monitor
  - the patient is **the app's real 3D anatomy** (male or female), lying on the table, styled clean and realistic but calm (kid-friendly lighting, no blood textures)
  - the camera can orbit, zoom and pan (one finger turns, pinch zooms, two fingers pan; mouse and keys on desktop)
- **Layers picked before a case:** skeleton, organs, nervous system, blood vessels, muscles, or all. These are the app's own systems, and every part is named.
- **Real surgery flow**, one step at a time, each with a fact card:
  1. wash hands (scrub timer)
  2. gloves
  3. wristband check (match the name and the case)
  4. anesthesia: the patient goes to sleep, and the monitor starts (heart rate, oxygen, blood pressure)
  5. clean the skin (paint the site)
  6. scalpel along a dotted guide line: the score depends on how closely you follow it
  7. retractor holds the opening
  8. the procedure
  9. close with stitches: tap stitch points in order with the needle holder
  10. the recovery room
- **Tools taught by name, each a 3D model on the tray:** scalpel, forceps, hemostat clamp, retractor, scissors, suture with needle holder, syringe, IV catheter, stethoscope. Each has a fact card from an outside source (OpenStax / MedlinePlus), marked outside.
- **Procedures, each a full level:**
  1. **Bones:**
     - Lift single bones with the forceps along a path without touching their neighbours. Collision is checked against the neighbouring bones' real shapes.
     - Set each on a tray with its labelled outline.
     - Then a **rebuild round**: put the skeleton back, snapping when you're close.
  2. **Organs:** stomach, heart, lungs, liver, kidneys, intestines, the mind and more. Guide each out along a tight path (a tunnel that narrows at harder levels), then put it back in the right spot.
  3. **Nerves:** trace a nerve along its real path (the drawn nerves). Pulling off the path past a tension limit "snaps" it, with a gentle buzz, a fault and a retry.
  4. **Blood vessels:**
     - Clamp at two points with hemostats, cut between the clamps, then tie or stitch it closed.
     - A fact card explains why you clamp before you cut.
     - A mistake shows a red glow and a monitor warning, never gore.
  5. **Medicine injection:**
     - Choose the right syringe and the right site: into a vein (arm), into a muscle (upper arm deltoid or thigh), or under the skin.
     - Set the needle angle with a dial: about 15–30° into a vein, 90° into a muscle, 45–90° under the skin. These come from an outside source (MedlinePlus/StatPearls), marked outside.
     - Medicine names are made up (for example "Zentrocil", "Bloomaxin"), and amounts are game-only units, never real doses.
  6. **IV saline:**
     - Find a good vein on the forearm (the veins glow faintly when you tap "look").
     - Place the IV catheter at a low angle, then hang the saline bag.
     - Set a **game-only** drip rate, and watch drops fall in the drip chamber and fluid flow along the tubing into the vein.
- **Skill and challenge:**
  - Touching an edge or the wrong part sets off a buzz, a red flash, a short camera shake and a phone vibration. The monitor reacts (heart rate up, a warning beep).
  - Mistakes cost points, steady hands earn a bonus (a hand-steadiness meter), and a timer adds pressure.
  - Tighter cases unlock at higher levels.
  - Every successful step pops a quick fact.
- **Kid mode:** wider paths, no timer, gentler sounds, simpler facts. **Adult mode:** tight paths, a timer, the full facts.

### 4.2 Put it in order
Drag cards (pregnancy weeks, the mind's growth stages or surgery steps) into order against a timer, with streak bonuses. It shares the drag-and-drop code with the timeline tests.

### 4.3 Zip the tube
- The neural plate in 3D with its folds raised.
- Close the tube by zipping from the neck outward in the right order: swipe along the folds.
- The head and tail neuropores close last, in the right order (head first).
- Wrong order or speed costs points. The research's days and both clocks show as you go.

---

## 5. Order of work (rounds)

Each round is built, tested at 3 sizes, committed on the branch, and shown to you. None of it goes to main until your OK.

| Round | Contents |
|---|---|
| A | Shared tools: lazy-loading, both-clocks helper, badges, the "mind" wording pass, Section entries, learning-only lines |
| B | The adult mind (1.1) and honest labels (1.6) |
| C | Nervous system (1.2), neuron (1.3), ride the signal (1.4) |
| D | Growing mind (1.5) |
| E | Pregnancy, size match, heart monitor (2.1–2.3) |
| F | Male and female development, DSD (2.4–2.5) |
| G | Birth, birth to old age, Biology link (2.6–2.8) |
| H | Tests (Part 3) |
| I | Family Games frame, Put it in order, Zip the tube |
| J | Surgery game: room, tools, flow, injection, IV |
| K | Surgery game: bones, organs, nerves, vessels levels |
| L | Full test pass at 3 sizes, then a complete second polish pass, notes file, CLAUDE-SYNC, the hand-over |

## 6. Testing
- **Every round:**
  - a scripted headless test at 390×844, 844×390 and 1280×800
  - no console errors
  - every new button named (audit)
  - Back and Home from every new screen
  - male and female
  - a frame-rate check (layered views, the room scene, the fetus); the target on the phone size is no worse than today's single-system view
- **Content checks:** a script compares every number shown in the new sections against a table taken from the research file and the outside-source list, and flags any number without a source.
- **Wording checks:** no visible "brain" outside official names; no "male mind" or "female mind"; no "andropause"; no real drug names or doses in the games.
- **Screenshots** of each new screen at each size, checked by eye.
- **Second polish pass:** spacing, motion timing, sound levels, label overlap, phone landscape, slow-loading behaviour.

## 7. Honest limits (so nothing is a surprise)
- **Embryo, fetus, uterus, placenta, room and tools are procedural models built in the app.** They will look clean and smooth (sculpted metaball surfaces, soft lighting), but not like a medical scan.
- **The app's real models are adult bodies only.** There are no licensed fetal or room models, and I won't add models with unclear licences.
- **The surgery game uses real anatomy meshes.** The "touching neighbours" check is a fast shape test against nearby parts, not physics.
- **Outside numbers are kept to a minimum.** Fetal sizes and weights, heart rates, labor stages, injection angles and nerve speeds are each cited and marked outside. If a source can't be fetched, the item is left out or marked unverified rather than filled in from memory.
- **This build is large.** Expect it to take many rounds. You'll see each round as it finishes.

## 8. Questions for you (I'll ask them one at a time after you OK the plan)
1. **File layout:** three lazy-loaded files next to `index.html` (recommended), or everything in the one `index.html`?
2. **The "mind" wording:** reword every visible "brain" in the existing app too (recommended), or only in the new sections?
3. **Rounds:** do you want to see and OK each round as it finishes (it stays on the branch either way), or only the whole build at the end?
4. **The research file:** `docs/research/development-research.md` would go to GitHub (the repo is public) when the build is merged. OK, or keep it on the laptop like STATUS.md?
