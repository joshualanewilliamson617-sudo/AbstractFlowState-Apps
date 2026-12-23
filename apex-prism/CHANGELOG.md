# Apex Prism change log

## How it started

- Apex Prism was one self-contained HTML file (54,975 bytes), kept in two identical copies:
  - `Apex-Prism.html`: the copy the home page links to.
  - `apex-prism/index.html`: the copy Core 83 opens at start-up. Core 83 shows it full screen in an iframe (`<iframe id="apexFrame" src="apex-prism/index.html">`) under its own "APEX PRISM" bar with an "Open Core 83 →" button. Core 83 only loads that file and focuses the frame. It sends no messages and reads nothing inside it.
- Game: a sloped three-sided pyramid of black and white stones (rings 5, 4, 3, 2 and the apex), with five modes: Beat the clock, Turn mode, Memory Flash, Flip and Calm. It also has Hidden cipher/Alternating patterns, Easy/Medium/Hard, New game, Reset view, Auto-spin, ring sliding, the Black vs White race for the apex, apex calls and the pattern map.
- Byte Pyramid was a separate app (`Byte-Pyramid.html`, 57,292 bytes). It has a four-sided pyramid with 20 squares (a 12-bit bottom ring and an 8-bit middle ring) plus the single-colour point, 21 in all. Its modes are Challenge (8 random rounds), Free play, Tap It, Bit Echo, Byte Rush and Bit Storm, with Hidden/Open key, Live reading on/off, New game, Clear bits, Reset view and Sound.
- Untouched copies of both, as they were before the merge, are in `apex-prism/originals/`:
  - `Apex-Prism-original-2026-12-17.html`
  - `Byte-Pyramid-original-2026-12-17.html`

  They are marked read-only and must never be edited.

## 2026-12-17: Byte Pyramid merged in (merge only, no new features)

Branch `apex-prism-byte-pyramid-merge`.

- Byte Pyramid is now a section inside Apex Prism, in the same single HTML file. `Apex-Prism.html` and `apex-prism/index.html` are still identical to each other.
- Every line of Apex Prism is unchanged. Two things were only added to it:
  - one button, **Byte Pyramid ▶**, at the end of Apex Prism's control bar, in Apex Prism's own button style;
  - a small separate script that switches between the two sections. It only shows one section, hides the other and scrolls to the top. When you come back to Apex Prism it also fires a window resize so the pattern map redraws at the right size.
- The whole Byte Pyramid game came over: its markup, styles and script. All 20 squares and the point, random targets every round, every mode, button, score, best score, sound, picture and rule. Nothing was dropped or simplified. Its best scores keep the same saved names (`bytePyrBest`, `bytePyr_tapit` and so on), so bests from the standalone app carry over.
- Byte Pyramid's section has a **◀ Apex Prism** button at the start of its own control bar to go back.
- To stop the two games clashing, names were changed only inside the Byte Pyramid section:
  - every element id now starts with `bp` (`cv` → `bpCv`, `state` → `bpState`, `newGame` → `bpNewGame` and so on);
  - every class starts with `bp-` (`glass` → `bp-glass`, `chip` → `bp-chip`, `btn` → `bp-btn` and so on);
  - every CSS variable starts with `--bp-`, and the animations are now `bp-pop` and `bp-callpop`;
  - the button data attributes are now `data-bp-mode`, `data-bp-key` and `data-bp-read`. Before this, both games' scripts looked up every `[data-mode]` and `[data-key]` button on the page, so each game would have grabbed and re-styled the other game's buttons;
  - Byte Pyramid's page-wide rules (body font and background) now apply only inside its section. Its blue background glow shows only while its section is open. Five CSS rules that Apex Prism already had, word for word, were not repeated.
  - Each game's script still runs in its own closed function, as it did before, so their variable and function names can't clash.
- While the Byte Pyramid section is closed, it rests the way a background browser tab does: it draws no frames and makes no sound. Without this, a Tap It or Bit Storm game left running would keep its clock going and play its sounds over Apex Prism. Apex Prism needed no change for this, because a hidden canvas draws nothing.
- Core 83: nothing it depends on changed. The file name (`apex-prism/index.html`) and Apex Prism's ids and functions are the same, and Core 83's own file was not touched.

## 2026-12-17: new name, Prism Byte

- Lane named the merged game **Prism Byte**, because it now holds both games.
- Only the name players see changed: the browser tab title (`<title>Prism Byte</title>`) and the home page button (`index.html`), which now says Prism Byte.
- File names stay `Apex-Prism.html` and `apex-prism/index.html`, so the home page link and Core 83 keep working. The two section headings stay APEX PRISM and BYTE PYRAMID.
- Core 83's own bar still says APEX PRISM. That text is in `Core-83.html`, which this work does not touch.

## 2026-12-17: copies kept for later editing

- `Byte-Pyramid.html` is unchanged and still has its own home page button, so the solo Byte Pyramid can still be edited and played.
- `Apex-Prism-solo.html` (new) is an editable copy of the solo Apex Prism, exactly as it was before the merge. It has no home page button.
- The files in `apex-prism/originals/` are locked backups. Edit the two files above, not these.

## 2026-12-23: fleet fix pass

- Fixed in `Apex-Prism.html` and `apex-prism/index.html` (still the same file twice): Tap It picking square 0 after a slide, a ring getting stuck when a second finger touched during a drag (both sections), and Bit Echo playing while its section was closed.
- `Apex-Prism-solo.html` got the two-finger fix too, so it is no longer exactly as it was before the merge. The untouched versions are in `apex-prism/originals/` and in `docs/fleet/history/`.
- Full details: `docs/fleet/history/apex-prism/CHANGELOG.md` and `docs/fleet/history/apex-prism-solo/CHANGELOG.md`.

## What it is now

**Prism Byte**: one self-contained file (about 114 KB) holding Apex Prism, which plays exactly as before, with Byte Pyramid as its own section. You reach it with **Byte Pyramid ▶** and come back with **◀ Apex Prism**. It works on its own from the home page and inside Core 83's opening frame.
