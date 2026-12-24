# Human Genetics Course: notes

- **File:** `learning-apps/human-genetics-course.html` (361598 bytes, 738 lines)
- **Original:** `docs/fleet/history/learning-apps-human-genetics-course/original/` (untouched), change log beside it.
- **Built:** in Claude chat, last updated 2026-12-22. Filed in the repo 2026-12-24.
- **Live link:** https://joshualanewilliamson617-sudo.github.io/AbstractFlowState-Apps/learning-apps/human-genetics-course.html

## What it is

A self-paced course on human genetics: 11 units (Unit 0 to Unit 10), 46 lessons, a 3-question quiz per lesson, a 50-question final exam and a 203-term glossary.
Around the lessons it has a 3D DNA model, step-by-step animations and three labs. It has no price, payment step, login or AI/API call.

## Sections

Five tabs (bottom bar on a phone, side bar on a screen 900px or wider), plus a Back arrow, an overall percent and a light/dark switch in the top bar.

- **Home:** intro text, "Continue where I left off", a tappable map of the four fields (Genetics, Molecular biology, Genomics, Epigenetics) and the five links between them, progress bar per field, nine shortcut tiles, "About and sources", "Reset progress" (asks first).
- **Field page:** opened from the field map. The field's units in order and its models and labs.
- **Course:** the 11 units, "In order" or "Grouped by field", and the final exam card.
- **Unit page:** learning goals and the unit's lessons, with "opened", "complete" and best quiz score.
- **Lesson page:** 1 Key idea, 2 How it looks (buttons that open the matching model, and for lessons 4.4, 4.5, 5.4, 9.1, 9.3, 9.4, 10.2, 10.3 a small picture drawn in the page), 3 Real example, 4 Common misunderstandings (myth and fact), 5 Quiz (3 questions, answers shuffled, 2 of 3 passes and marks the lesson complete, can be retaken). Glossary words in the text are underlined; tapping one opens a sheet with the meaning and lesson links. Previous and next lesson buttons.
- **Final exam:** 50 shuffled questions, no feedback until Submit, pass mark 40. Result page: score, time, score by field and by unit, missed questions with a "Review Unit" button, Retake.
- **Glossary:** search box, A to Z jump buttons, each term with its field badges and lesson buttons.
- **About and sources:** the reference list and a text on the four fields.
- **Explore:** hub for the six items below.
  - **3D DNA double helix:** rotate, zoom, move, double-tap to reset. Ladder, Ball-and-stick, Space-filling, Labels. Six levels with arrows: Whole helix, Unzip, Untwist, Single base pair, Single nucleotide, Single bases (levels 4 to 6 are flat drawings). Tap a base in the model or a letter in the sequence to see what it is.
  - **B-DNA, A-DNA and Z-DNA:** switch form (it morphs), Side by side, Top-down view, comparison table.
  - **DNA packing:** seven-step packing ladder (arrows and slider, an unwrap slider on the nucleosome step), a Loose to tight slider with a gene activity meter and two heterochromatin kinds, a supercoiling slider with Topoisomerase I and II buttons.
  - **Zoom path:** seven stops from whole body to the bases, Out, In, Fly through, slider, scale bar, links to the lesson and model.
  - **Chromosome map:** all 23 pairs and mitochondrial DNA, XX/XY switch, grid or line-up view, tap one for size, gene count and notable genes; a "What if" list of karyotypes; a Philadelphia chromosome swap.
  - **Animations:** Central dogma, Replication, Transcription and RNA processing (with "skip exon 2"), Translation (with a tappable codon table), Mitosis and meiosis (crossing over and nondisjunction switches), CRISPR cut and repair. Each has restart, step back, play/pause, step forward, speed and a scrub slider.
- **Labs:** hub for the three labs.
  - **Inheritance lab:** One gene (6 traits), Two genes, ABO blood, X-linked, Incomplete dominance. Pick parents, see the Punnett square and odds, "Have a child", "Have 100 children", Clear.
  - **Mutation lab:** tab 1 "Change a base" on the start of the HBB gene (5 presets, tap a base to substitute, insert or delete, Undo, Reset, protein and history). Tab 2 "How mutations happen and get fixed" (UV, deamination, depurination, oxidation, double-strand break, each a stepped repair animation).
  - **Epigenetics lab:** three genes with tappable CpG sites and histone marks, "Same DNA, different cells" presets, "Divide the cell" with DNMT1 on/off, X-inactivation, environment cards, a life-cycle slider and an evidence chart.

## What it loads from the internet

- Line 5: Google Fonts (`https://fonts.googleapis.com/css2?family=IBM+Plex+Mono...&family=IBM+Plex+Sans...`, with a preconnect to `https://fonts.googleapis.com`). With no connection the page uses the device's own fonts.
- Line 70: three.js r128 (`https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js`). With no connection the two 3D views (double helix, DNA forms) fall back to a simple flat line drawing that still rotates and zooms; Ladder / Ball-and-stick / Space-filling, Labels, Side by side and tapping a base in the model then do nothing. Everything else works.
- Nothing else is asked for. The 16 web addresses in the sources list (line 71) are plain text, not links, and are never loaded.

## What it saves

- localStorage key `geneticsCourse.v1` (read line 85, written line 86, both inside try/catch): one object with
  - `les`: per lesson `open`, `done`, `att` (quiz attempts), `best` (best quiz score)
  - `exam`: `best`, `last`, `tries` (date, score, seconds for each attempt)
  - `last`: the last lesson opened
  - `labs`: which labs were opened (`inh`, `mut`, `epi`); written but never read
  - `theme`: `light`, `dark` or nothing (follow the device)
- "Reset progress" clears all of it except the theme.

## Code check (2026-12-24, read only, nothing fixed)

- **Status:** minor problems
- **Read:** lines 1 to 70 and 72 to 738 in full (all the CSS, HTML and code). Line 71 (216,070 characters) was stepped over: it is one JSON data object `D` (intro, field text, links, 11 units with 46 lessons, 50 exam questions, 203 glossary terms, sources). It holds no code. It was checked with python instead: it parses, every quiz and exam answer number is in range, every lesson has 3 quiz questions and 3 myths, every glossary lesson link points to a real lesson, and the table that the DNA forms page pulls out of lesson 1.4 is there.
- **Loads:** yes. Doctype, head, body and both script tags close; both outside addresses are real; no path points to this laptop.
- **Script check:** 1 of 1 script blocks parse clean.
- **Controls checked:** about 130 controls and control groups; all have code behind them. Two do the wrong thing (problems 1 and 2).
- **Phone and desktop:** viewport tag present. The 3D views use pointer events (one finger rotate, two fingers zoom and move, mouse wheel, right-drag) with `touch-action:none`. Buttons are 44px or taller. Wide content (chromosome line-up, the gene strip in the mutation lab, tables) scrolls sideways inside its own box.
- **Placeholder pages:** none.
- **Only works inside Claude:** none. No `window.claude`, `window.storage`, `window.fs`, `postMessage`, fetch or import. The `claude:search` meta tag on line 4 is only a description and does nothing.

### Problems

1. **"Change a base" goes dead after the repair tab** (lines 647 and 673, sure): the mutation lab puts its tap handler on `#mt` with `onclick`. Opening "How mutations happen and get fixed" runs `dmg(el)`, which sets `el.onclick` on the same `#mt` and replaces it. Going back to "Change a base" then shows the gene, but tapping a base, the five presets, Undo and Reset do nothing until the lab is left and opened again. Lessons 7.2 and 7.3 open the lab straight on the repair tab, so from there "Change a base" is dead from the start. **Smallest fix:** on line 647 attach the handler with `$('#mt').addEventListener('click', ...)` instead of `.onclick=`, so the two handlers live side by side.
2. **Chromosome Y can never be opened** (line 449, sure): each pair is one tappable group tagged with the first chromosome of the pair. With "23rd pair: XY" on, tapping the Y shows chromosome X. The Y entry (62 million base pairs, SRY, the gene-count note) is in the data on line 439 but is never shown. **Smallest fix:** when the pair is XY, give each of the two drawings its own `data-i` (22 and 23).
3. **Wrong label for a change after a stop codon** (lines 623 and 628, sure): the protein is read only up to the first stop. After the "Nonsense example" (or any early stop), a substitution further along leaves the protein the same, so the lab calls it "Silent (synonymous)" and says the codon "still codes for the same amino acid", even when it does not. **Smallest fix:** in `classify`, when the changed base sits after the first stop codon, say "After the stop codon: not read" instead.
4. **"How it looks" text describes pictures the app does not have** (line 71 data, shown by line 163, sure, needs Lane): each lesson's `look` text is printed as a note under "2. How it looks". Many read like a design brief for a picture that was not built. Examples: lesson 4.3 says tapping a tissue lights up its enhancer (the linked animation has no tissues to tap); lesson 4.4 says "Tapping each color explains it" (the 100-square grid on line 727 is not tappable); lesson 9.1 describes Sanger, NGS and nanopore panels (only the stacked reads are drawn, line 729); lesson 10.2 describes an embryo timeline and a morphogen demo (only the three layers and HOX boxes are drawn, line 731); lesson 1.1 says "Use one fixed color per base everywhere in the course". 20 of the 46 texts mention tapping, a slider, dragging or a button. **Smallest fix:** either reword these texts to describe what is on the page, or hide the note; building the missing pictures is the other way. Lane to choose.
5. **Visible text says "brain"** (line 71, sure, needs Lane): three places. Lesson 4.3 "How it looks": "(for example limb, brain, gut)". Lesson 7.4 "Real example": "prevents the brain damage the condition would otherwise cause". Lesson 10.3 quiz, a wrong answer choice: "Skin, bone, blood, brain". **Smallest fix:** reword each (for example "nerve tissue" for the tissue label and the quiz choice). The middle one is a medical phrase, so Lane to say how he wants it.

Leftovers that do no harm (not problems for the person using it):

- Unused bits of code: line 505 `if(i<=4||i==5){}`, line 524 `if(aa){}`, line 565 unused `sx` and `ys`, line 575 `-30*e*0`, line 584 unused `gapAt`, line 638 unused `past`, line 639 `${b!=HBB[i+j]?'':''}`, line 647 `main.querySelector('#mt').parentElement.onclick=null`, line 651 `onLeave(()=>{})`, line 708 unused `p`, line 713 unused `g`, the `'set'` branch in `edit` (line 633), and `st.hud` (line 220) which is made but never written to.
- `S.labs` and `S.exam.last` are saved but never read.
- The end of `D.intro` (a table of the four fields with their units, and the line "Suggested pace: 15 weeks, about three lessons per week") is cut off by line 123 and shown nowhere.
- Each press of a mitosis/meiosis switch or a damage type makes a new player; the old one's theme listener stays until the page is left.

### Checker flags that turned out fine

- "ids asked for: 1": the checker does not follow the app's `$('#id')` helper. My own pass found 111 ids asked for this way and all are defined. The one it could not match, `$('#L'+letter)` (line 194), is the glossary letter heading built on line 192 and is guarded.
- Leftover flags on line 71 (three) and line 443 (two): the word matched is "XXX", which here is the 47,XXX karyotype (Triple X), not a to-do mark.
- "fixed widths of 480px or more: min-width:900px": that is the media query on line 27 that moves the tabs to the side on wide screens, not a fixed width.
- "web hosts named inside scripts" (chop.edu, nature.com and others): plain text in the sources list, never loaded.
- JSON.parse on line 85: inside try/catch with a default, and a missing value is handled.
- "buttons built inside scripts: 91, inputs 8, selects 4": all checked by reading; handlers are attached by id, by class or by a parent click handler (`data-go`, `data-m`, `data-a` and others).
