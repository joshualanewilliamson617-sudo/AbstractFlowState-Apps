# Change log: math-field.html (Math Field)

The untouched original is in `original/math-field.html`.

## 2026-12-14

- Brought into the repo from Lane's artifact download. Nothing changed.

## 2026-12-31: full check, two fixes

- Lane asked to see all that can be done in Math Field tonight. The whole app was checked first (see `math-field-notes.md`, "Full check"). It was in very good shape: no fault in any lesson, lab, practice problem, quiz or the map.
- **What was broken:** if the saved progress on a device was ever damaged, the page could open blank, with only the top bar. In the test, 4 of 10 kinds of damage did this.
  **What I changed:** when the page starts, anything in the saved progress that is the wrong kind is set back to its empty start. Good saved progress is not touched. All 10 kinds of damage now open the page normally.
- **What was broken:** three source links no longer opened.
  **What I changed:**
  - Lesson a6, ProofWiki note on congruence: the address with "www." no longer exists. Now points to the same page without "www.".
  - Lesson d6, "Mathematical Treasure: The Rhind and Moscow Mathematical Papyri" (MAA Convergence): the MAA took its old site down. Now points to the Internet Archive's saved copy, marked "(archived copy)".
  - Lesson h1, "An Ancient Egyptian Mathematical Photo Album" (MAA): same reason, same fix.
- Nothing was removed. No lesson text, problem, lab or quiz was changed.

### Left for Lane

- One more source link could not be reached from this laptop: lesson h1, Heath's commentary on Euclid I.47 at maths.tcd.ie (the whole site did not answer, which may be for a short time only). The Internet Archive has no copy. Left as it is.
- "Try the quiz again" gives XP again for every right answer, so XP can be earned over and over from one quiz. It may be meant that way. Not changed.
- No tour and no Lite/Desktop switch (the fleet plan's Phase 3 items). Not added; Lane decides.
