# Change log: biology-and-dna-2.html

## 2026-12-26 (first build, on branch biology/dna-opening-screen, not pushed)

**What this is:** one new file, `biology-and-dna-2.html`, that joins three of Lane's apps. The three old files are not touched. Untouched copies of them are in `original/` here.

- A = `dna-rna-explorer.html` (DNA and RNA, a working model)
- B = `learning-apps/human-genetics-course.html` (Human Genetics Course, 46 lessons)
- C = `biology-and-dna.html` (Biology and DNA, 67 lessons)

**How it was built:** `build/build.py` reads the three saved originals and writes the new file. Run it again and you get the same file. The parts it adds are in `build/` (`model.html`, `shell.css`, `shell.js`).

### What is in the new file

- **The page itself is C**, word for word, with these small changes only:
  - The tab title says "Biology and DNA 2".
  - One more font is asked for (Space Grotesk, the model's own font).
  - The home screen now has two things above C's own home: the model, then the "Human Genetics Course" button.
  - Two one-line hooks tell the model when the home screen is showing (in `setMain` and in the search view).
- **The model is A's 3D stage**, with its hint, the base box, the color legend and all seven buttons. Its drawing code is lifted from A as it is. It sits in a sealed box (a shadow root), so A's styles and names (for example the id "q") cannot touch C's, and C's cannot touch A's.
  - A's reading sections were left in A, as asked.
- **The course is B, whole and unchanged**, held as data inside the file. It is put into its own full-screen frame the first time the button is pressed, not before. Because it runs in its own frame, its styles (body, main, h2, .card, .btn) cannot reach the rest of the page.
  - Every "<" in that data is written as a code, so no closing script tag inside the course can break the page. The build checks that the data turns back into B exactly.

### What was changed on purpose (and why)

- **The model only draws when something moves.** A redrew about 60 times a second forever (this is in `lag-list.md`). Here it draws while spinning, turning, zooming, sliding or transcribing, and once after each button press. With Auto-spin off and hands off, it draws nothing.
- **The model stops fully** when a lesson, search, glossary or review page is showing, when it is scrolled out of sight, when the tab is hidden, and while the course is open. It starts again when you come back.
- **three.js r128 (same version as A and B)** is only asked for when the opening screen first shows. Opening the app straight on a lesson link loads no 3D at all.
- **Phone layout of the model is packed tighter than in A.** On a narrow screen the base box and the buttons sit under the 3D picture instead of on top of it, the hint line is hidden, and the picture's height is worked out so the top of the "Human Genetics Course" button shows on the first screen. Only the 3D picture itself takes over touch, so the page scrolls from the buttons, the legend and everything else. On a wide screen it looks like A.
- **In and out of the course:** pressing the button adds one step to the Back history without changing the web address. The green bar's "Back to opening screen" button and the phone or browser Back button both close it. Lesson links, search and Back in C work as before.
- **While the course is closed it is paused.** A browser keeps a hidden frame's animation running. The new file holds the course's animation calls from the outside while it is closed and hands them back when it opens, so the course picks up where it was. B's own code is not changed.
- **Saved progress:** nothing was renamed. The course still uses `geneticsCourse.v1`. Biology and DNA still uses its five `bionexus_` names. "Reset progress" in the course only clears the course.

### Left alone on purpose

- No lesson, quiz or fact was rewritten.
- B's known problems (listed in `learning-apps/human-genetics-course-notes.md`) were not fixed. They will be copied into the new notes file.
- Found while testing, the same in C and in the new file, not changed: in a lesson, the "Go to quiz" button goes to the home screen instead of the quiz.
- C's lesson text uses the word "brain" in places. That is lesson text, so it was left as written.

### Problems met while building, and what fixed them

- The course button was off the bottom of a phone screen. Fixed by the tighter phone layout above.
- A "ResizeObserver loop" error showed when the model resized. Fixed by doing the resize on the next frame.
- The model flashed blank for one frame on a resize that did not change its size. Fixed: an unchanged size is skipped, and a real resize redraws at once.
- The closed course kept animating in the background. Fixed by the pause above.

### Still to do after Lane's OK

- Link on `index.html`, the notes file, the inventory row, merge and push.

## 2026-12-26, second round (asked for by Lane after the first look; still on the branch, not pushed)

### New look
- **New color palette for all three parts.** Deep indigo-black with the dye colors labs use to light up cells and read DNA: blue, green, magenta and amber. There is a light version and a dark version. Biology and DNA follows the device; the course keeps its own light and dark switch.
- **Diagram colors keep their color families** (blue, red, green, yellow, violet, grey), so a caption that names a color is still right.
- **Titles use the model's own typeface** (Space Grotesk), so the whole app reads as one instrument. Body text is unchanged.
- **Sharper visuals.** Finer lines, a faint measuring grid behind the model, the hero and the diagrams, squarer corners. The 3D model is drawn at 2 to 3 times the screen's own dots, with a cap so a small laptop stays smooth.
- **The course gets the same palette** through a small style block added to its frame when it opens. Its base colors were chosen so the white letters on them can be read.
- Files: `build/theme.css`, `build/course-theme.css`, `build/model.html`.

### New section: Innovation and Breakthroughs
- A new page (`#innovation`) with dated entries, newest first. Each has three parts: what happened, why it matters, still not known. Each links to its source and to the lesson it goes with.
- Reached from a new button under "Human Genetics Course" on the opening screen and from the side menu.
- First edition: 5 entries (October 2025 to October 2026), each checked against its source.
- **To add a month:** add entries at the top of `build/innovation.json`, change "updated", run `build.py`.

### Bugs fixed (found in a sweep of all the code)
- **Model:** the words "major groove" and "minor groove" were cut off (also in the old model). Fixed and sharper.
- **Model:** if 3D cannot start, the message now says which thing is missing (no internet for the drawing code, or the browser refused 3D) and no longer leaves a tall empty box.
- **Model:** at full zoom in or out, the mouse wheel now scrolls the page instead of doing nothing.
- **Model:** buttons are at least 40px tall. The picture comes back if the browser drops and restores 3D.
- **Biology and DNA:** "Go to quiz" jumped to the home screen. It now scrolls to the quiz.
- **Biology and DNA:** Back now returns to the place you were on the page, not the top.
- **Biology and DNA:** in search results, a link to the page you were already on did nothing. Fixed.
- **Biology and DNA:** search marks could break an "&" in the text. Fixed. Typing then tapping a link fast no longer puts old results back.
- **Biology and DNA:** the closed side menu is out of the keyboard order on a phone. Side menu buttons and links are at least 40px tall. A filter button keeps keyboard focus.
- **Biology and DNA:** a console error when leaving a lesson right after typing a note. Fixed (the note was always saved).
- **Course (fixed in the copy inside this file; the course's own file is untouched):** in the Mutation lab, "Change a base" went dead after visiting the repair tab. Fixed.
- **Course:** chromosome Y could never be opened on the chromosome map. Fixed.
- **Course frame:** while the course is open, the page behind it cannot be reached with the keyboard, and Escape closes it. The pause of the closed course is safer in other browsers.

### Not fixed, on purpose
- Course known problem 3 (the label for a change after the stop codon) is small and needs more care; left for a later pass.
- Course known problems 4 and 5 are wording choices for Lane.
- Some small tap targets inside the course (base letters, A to Z buttons) need a layout choice.

### Info check
- All lessons in both courses were read against current sources. 27 changes were proposed. Lane said yes to all 27, and they are now in the app. The list, with sources, is in `INFO-CHECK.md`; the exact old and new text is in `build/facts.json`.
- One more line in the course (the Zoom path) repeated the old "almost every cell has the same DNA" point, so it got the same fix.
- These changes are only in the new app. The three old app files still have the old text.
- Not changed, because no source could settle them: a python's vertebra count (lesson 8.4), the Z-Anatomy licence date (lesson 8.3 and its quiz), and the OpenStax licence year (Sources).
- Every quiz and exam answer key that was checked is correct.

## 2026-12-27, third round (Lane: "correct all suggestions"; pushed under the standing push rule)

All four are in the copy of the course inside this file. The course's own file and the saved originals are untouched. Each is one exact find-and-replace in `build/build.py`, or a style line in `build/course-theme.css`.

- **Mutation lab label fixed.** After an early stop codon, a change further along was called "Silent (synonymous)". It now says "After the stop codon: not read" and explains that the ribosome stops before it gets there. This covers a swapped base, an added base and a removed base.
- **"How it looks" notes.** Every one of the 46 notes describes a picture to imagine, and most of those pictures are not screens in the app. Each note now starts with: "Picture this in your mind. It is a description to imagine, not a screen in this app. Where this course has a drawing for it, the button is above." The 46 descriptions themselves were not rewritten.
- **The word "brain", three course lines.** Lesson 4.3 note: "limb, nervous system, gut". Lesson 7.4: "prevents the damage to the developing nervous system that the condition would otherwise cause". Lesson 10.3 quiz, a wrong answer choice: "Skin, bone, blood, nerves" (the right answer did not change).
  - Not changed: Biology and DNA's own lessons use the word about 70 times, always for the organ itself (brainstem, blood-brain barrier, "Allen Brain Map"). There it is the correct anatomy word, so it stays.
- **Bigger tap targets in the course.** Base letters in the mutation lab: 32 by 40 px (were 22 by 30). The A to Z row in the glossary: 44 by 44 px (were 34 by 38).

### Tested (Edge, no-window mode, phone width)
- Nonsense example, then a base changed after the stop: "After the stop codon: not read". A base added after the stop: the same.
- Silent, Frameshift, Sickle cell and a plain missense still give their own labels.
- Base letters measure 32 by 40, A to Z buttons 44 by 44, and the page does not scroll sideways.
- The whole app opens with 0 script errors; both script blocks parse clean.
- Not tried on a real phone.
