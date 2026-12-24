# Electronics History: notes

- **File:** `learning-apps/electronics-history.html` (85457 bytes, 1043 lines)
- **Original:** `docs/fleet/history/learning-apps-electronics-history/original/` (untouched), change log beside it.
- **Built:** in Claude chat, last updated 2026-12-22. Filed in the repo 2026-12-24.
- **Live link:** https://joshualanewilliamson617-sudo.github.io/AbstractFlowState-Apps/learning-apps/electronics-history.html

## What it is

A scrolling timeline map of 221 types of electronic device in 21 families, from 1800 to today, with lines showing what each one came from and led to.
It also has a page on how signals travel and a frequency chart that sets our devices beside the Earth's own natural signals.

## Sections

- **Top bar:** the title and three Look buttons. A is glowing lines on black, B is blueprint, C is retro green screen. The choice is saved.
- **Map tab:** one lane per family, a year axis on top (busy decades are drawn wider), a dot and label per device, curved lines between parent and child devices. Zoom in and out buttons (4 steps).
  - Tap a device: a card opens with its family, year, one-line summary, "Came from" and "Led to" buttons, and its line of descent lights up on the map. Enter or Space does the same from the keyboard.
  - Tap a family name: a card lists every device in that family, oldest first.
  - 28 devices (all of Wired and Radio) have a full entry: when, who, how it works, main parts, connects to, signals and frequencies, what it replaced, what replaced it, why it mattered. 16 of those also show "checked against sources" with 48 source links in all.
  - The other 193 devices have a one-line entry only (see problem 1).
  - 29 devices are marked "+", meaning the type was added to Lane's list.
- **Connect tab:** four blocks (Cell towers, Radio, Television, Satellite). Each has a drawn signal path, how it works, frequencies, range, generations, what is next, and limits.
- **Frequencies tab:** a tall chart from 0.001 Hz to visible light. 26 device bands on the left, 14 natural Earth signals on the right. Tap a bar for its frequency, wavelength, kind of wave and a short note. Below it, 9 "Do they match?" notes, each labeled Proven physics, Engineering choice, Coincidence, Unproven claim or Different kind of wave.

No price, payment step, login or outside AI/API call anywhere in the code.

## What it loads from the internet

- Lines 8 and 9: preconnect to `https://fonts.googleapis.com` and `https://fonts.gstatic.com`.
- Line 10: Google Fonts style sheet (Barlow, Barlow Condensed, IBM Plex Mono, Jost, VT323).
- With no connection the app still runs fully. Each look falls back to fonts on the device (Century Gothic or Trebuchet, Arial, Courier New).
- 48 source links inside the full entries (lines 538 to 732: Wikipedia, FCC, IEEE Spectrum, Computer History Museum, National Weather Service and others). These are only opened when tapped. Nothing is fetched from them.

## What it saves

- localStorage key `eh-look` (written line 848, read line 1036): the letter a, b or c for the chosen look. Read inside a try/catch and checked to be a, b or c before use.

## Code check (2026-12-24, read only, nothing fixed)

- **Status:** minor problems
- **Read:** all 1043 lines, including the four plain-text data blocks (lines 161 to 818). Nothing stepped over. No line is over 1500 characters. The data blocks were also checked with a small python pass: 221 devices, 21 families, every "came from" id exists, no parent is later than its child, every full entry has all 9 fields, every source link is a full https address, every chart row has the right number of parts.
- **Loads:** yes. Tags all close; 4 data blocks and 1 code block; no local paths.
- **Script check:** 1 of 1 script blocks parse clean (the other 4 script tags are `text/plain` data, not code).
- **Controls checked:** 15 kinds of control (3 look buttons, 3 tabs, 2 zoom buttons, 21 family buttons, 221 device dots by tap and by Enter/Space, card close, came-from/led-to buttons, source links, 40 chart bars by tap and by Enter/Space). All have working code behind them.
- **Phone and desktop:** viewport tag present. Everything works by tap (click events) and normal scrolling, so no touch code is needed. The card is a bottom sheet on a phone and a right-hand panel from 900 px wide. Device tap targets are 24 px tall, which is small for a finger but works.
- **Placeholder pages:** no empty tabs, but the content is not finished: 193 of 221 device cards are short entries, and the Connect tab says more links "come in a later pass" (problem 1).
- **Only works inside Claude:** nothing in the code. No `window.claude`, `window.storage`, `postMessage` or fetch. Line 7 is a `claude:search` meta tag left from the artifact; it does nothing on the GitHub page. Visible text talks about Claude in several places and will read oddly to a visitor: line 153 ("Everything else is from Claude's own knowledge and not looked up yet"), lines 926 to 928 (the note at the bottom of every device card, and "This type was added by Claude to your list"), and line 1030 ("Stage 1 research, December 15, 2026" and "From Claude's own knowledge").
- **"brain" in visible text:** none.

### Problems

1. **Most device entries are not written yet** (lines 147 and 928, sure, needs Lane): only the Wired and Radio families (28 devices) have full entries. The other 193 cards say "Short entry so far. The full entry is written when this family's turn comes." The Connect tab says "Wires, cable, fiber, Wi-Fi, Bluetooth and the rest come in a later pass." Nothing is broken; the work is unfinished. **Smallest fix:** Lane chooses: write the remaining families, or reword the two notes so they do not promise a later pass.
2. **Source links replace the app** (line 925, sure): the source links have no `target`, so on the GitHub page a tap leaves the app in the same tab. Coming back reloads it at the start, with the card closed and the map scrolled back to 1800. **Smallest fix:** add `target="_blank" rel="noopener"` to the link built on line 925.
3. **Labels can be measured before the Look B or C font arrives** (lines 862 to 872 and 1039, possible): label widths are measured to pack the lanes. The redraw-after-fonts-load on line 1039 runs once at the start, when only Look A's font is in use. The first time Look B or C is picked with a connection, its font loads after the map was laid out with the fallback font, so labels may sit a little too close or too far apart until the next zoom or look change. Could not be proven by reading; it depends on the fonts on the device. **Smallest fix:** also redraw on `document.fonts` `loadingdone`.

### Checker flags that turned out fine

- "min-width:900px in '[data-look=c] h1'": it is the `@media (min-width:900px)` rule on line 115 for the side panel, not a fixed width.
- 4 `text/plain` script blocks: data read by the code with `textContent`, as designed.
- 5 buttons built inside script strings (lane, chip and close buttons): handled by the click handlers on `#sheet` and `#card`.
- Web hosts named inside scripts: these are the 48 source links, only opened on tap.
- Small leftover: the `if ($("#v-map").hidden) tab("map")` check on line 941 can never be true, because leaving the Map tab closes the card. No effect.
