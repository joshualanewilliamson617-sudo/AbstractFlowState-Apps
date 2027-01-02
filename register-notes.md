# Register: notes

- **File:** `register.html` (single file, about 103 KB)
- **Live link:** https://joshualanewilliamson617-sudo.github.io/AbstractFlowState-Apps/register.html
- **History:** `docs/fleet/history/register/` (the page before any change here, and the change log)

## What it is

- An optical cipher instrument. A grid of filled squares is read back as music.
- Where a square sits picks its pitch. Its ink colour picks its instrument.
- **Read cipher:** open a photo of a grid you filled on paper.
- **Draw grid:** make a blank grid to print.
- **Fill grid:** fill a grid on screen (new).

## Added 2027-01-02 (Lane's request): Fill grid

- A third tab. Pick one of seven inks, then tap or drag across squares to fill them.
- **Erase** takes ink off. **Clear grid** empties it.
- Set the size under "Grid to fill": up to 64 by 64, with 8, 16 and 32 presets. Changing the size keeps the squares that still fit.
- Press **Play** and it plays straight away. Sections, tempo and the exports work on it as they do on a photo.
- Your grid is kept on this device. "Save setup" also saves it to a file, and "Load setup" brings it back.
- A photo you had open in Read cipher is put aside while Fill grid is open, and put back when you leave.

## Added 2027-01-02 (Lane's request): a tone set for any square

- The **Tone sets** button is in both Read cipher and Fill grid.
- Pick a tone set, then tap or drag across squares. Each takes that set:
  - Harmonic series
  - Just intonation
  - Scale (with a choice of eleven scales)
  - Chromatic
  - **Plate resonances:** the square plate from Cymatics Plate. Mode (m, n) rings at m x m + n x n times the lowest: 1, 4, 5, 9, 10, 13 and so on.
- A square with its own set shows a small letter: H, J, S, C or P.
- The square's place in its section still picks which note of the set it plays.
- "The section's own" clears one square. "Clear all tone sets" clears them all.
- Plate resonances is also a choice for a whole section, under Tuning.

## Changed 2027-01-02 (Lane's request): the look

- New colours: deep indigo with lime green, and indigo lettering on lime buttons.
- A **Hide controls** button at the top hides the controls panel. It then says **Controls**.
- On phones and upright tablets the page scrolls, so the grid is as wide as the screen. Play stays at the bottom.
- Buttons, sliders and tick boxes are larger on touch screens.

## Things to know

- The code for Fill grid and tone sets is one block near the end of the script, marked "FILL GRID, TONE SETS".
- Tone sets are kept in `S.tones` ("row_col" to a tuning). `buildScore` reads them.
- The colour names in the style sheet are the old ones (`--copper` is now lime). This kept the change small.

## Checked 2027-01-02

- Cloud browser at 390 x 844, 820 x 1180 and 1440 x 900. No errors.
- Taps and a drag filled the right squares. Erase, resize, Clear, reload and Save/Load kept what they should.
- A square set to Plate resonances played 440 Hz in place of 220 Hz. One set to Chromatic played 123.47 Hz in place of 330 Hz. Both match the maths.
- Play ran. Hide controls worked. Draw grid still draws. A test photo still read correctly and took a tone set.
- Not tried on a real phone or tablet, and not listened to by ear.

## Changed 2027-01-02, later (Lane's request): the Tour

- The Tour now shows the screen way first: Fill grid, Erase and Clear, the grid size, Tone sets, Hide controls, and Play.
- Then it shows the paper way as before. Three of the old cards gained a line about tone sets and saving.
- It has 21 cards, up from 15.
- If the controls are hidden when a card points into them, the Tour brings them back.
