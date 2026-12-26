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
