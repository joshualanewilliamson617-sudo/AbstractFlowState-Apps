# Biology and DNA 2: notes

- **File:** `biology-and-dna-2.html` (one file, about 1.7 MB)
- **Live link:** https://joshualanewilliamson617-sudo.github.io/AbstractFlowState-Apps/biology-and-dna-2.html
- **Change log, info check and originals:** `docs/fleet/history/biology-and-dna-2/` (`CHANGELOG.md`, `INFO-CHECK.md`, `original/`, `build/`)
- **Built:** 2026-12-26 on branch `biology/dna-opening-screen`. Pushed to main 2026-12-26 after Lane said push.

## What it is

Three of Lane's apps joined in one file. The three old files are not changed.

- **Biology and DNA** (`biology-and-dna.html`, 67 lessons): this is the page itself.
- **DNA and RNA model** (`dna-rna-explorer.html`): the turnable 3D model, at the top of the opening screen.
- **Human Genetics Course** (`learning-apps/human-genetics-course.html`, 46 lessons): opens full screen from its button on the opening screen.

## Sections

- **Opening screen:** the 3D model with its seven buttons, the "Human Genetics Course" button, the "Innovation and Breakthroughs" button, then Biology and DNA's own home.
- **Biology and DNA lessons:** lessons, quizzes, notes, search, glossary and review, as in the old app.
- **Human Genetics Course:** the whole course in its own full-screen frame. "Back to opening screen", the Back button or Escape closes it.
- **Innovation and Breakthroughs** (`#innovation`): dated entries, newest first. Each says what happened, why it matters and what is still not known, with its source and its lesson.

## How to change it

- Do not edit `biology-and-dna-2.html` by hand. Change the parts in `docs/fleet/history/biology-and-dna-2/build/` and run `build.py`. It writes the file again from the three saved originals.
- **To add a month of breakthroughs:** add entries at the top of `build/innovation.json`, change "updated", run `build.py`.
- Lesson fact changes are in `build/facts.json` (old text and new text).

## What it loads from the internet

- Google fonts (Literata, Inter, Space Grotesk). Without a connection it uses the device's own fonts.
- three.js r128 from cdnjs.cloudflare.com, only when the opening screen first shows. Without it the model shows a message that says what is missing; the lessons still work.
- Nothing else. The web addresses in the lessons are source links only.

## What it saves

- The course uses `geneticsCourse.v1`. Biology and DNA uses its five `bionexus_` names. Nothing was renamed, so progress from the old apps carries over on the same site.
- "Reset progress" in the course only clears the course.

## Checks

- 2026-12-26: tags close, both script blocks parse clean, every id the code asks for is there, every control has code behind it (`docs/fleet/tools/fleet_check.py`).
- Info check: every lesson in both courses was read against current sources. 27 changes, all approved by Lane, are in. These are only in this app; the three old files keep the old text.

## Known problems (not fixed, on purpose)

1. **Course, "How it looks" notes:** each note is now marked as a picture to imagine. The 46 descriptions were not rewritten to match the drawings the app really has.
2. **The word "brain" in Biology and DNA's lessons:** kept, because there it names the organ. The three course lines were reworded on 2026-12-27.
3. **Not settled by any source:** a python's vertebra count (lesson 8.4), the Z-Anatomy licence date (lesson 8.3 and its quiz), the OpenStax licence year (Sources).

## Fixed on 2026-12-27

- Mutation lab: a change after an early stop codon now says "After the stop codon: not read".
- Course tap targets: base letters 32 by 40 px, A to Z buttons 44 by 44 px.

## Not yet done

- Not opened on a real phone. Lane to try it.
