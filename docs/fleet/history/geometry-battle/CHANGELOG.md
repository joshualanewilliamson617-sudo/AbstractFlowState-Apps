# Change log: Geometry-Battle.html

## 2026-12-23 (fleet fix pass)

- **What was broken:** with exactly two forms on the platform, placing them by hand was thrown away: any rebuild of the arena snapped both back to fixed seats.
  **What I changed:** each of the two fixed seats is now used only for a form that has no hand placement (lines 1140 to 1144). Tested: two placed forms keep their spots; with one placed, only the other takes its fixed seat.
- **What was broken:** the 13th and 14th copy of one form were named "undefined" (for example "Torus undefined").
  **What I changed:** the name falls back to the number, the same way the engine's own names do (line 3016). Now "Torus 13", "Torus 14".
- **What was broken:** after touching any slider, the keys (Space, F, H, R, O, Q, E, 1 to 4) did nothing until you clicked somewhere else.
  **What I changed:** while a slider has focus, only the keys the slider itself uses are left to it: arrows, Home, End, Page Up, Page Down (line 3271). All other keys work again.
- **What was broken:** after a match, pressing Pause (it then read "Resume") and then "Watch the capture again" left the button reading "Resume" while the replay ran.
  **What I changed:** the replay button sets the Pause button's text back to "Pause" (line 3337).
- **What was broken:** the Guide said "Each of the nine does that differently", but there are 14 forms, each with its own capture.
  **What I changed:** "nine" is now "fourteen" (line 353).
- **What was broken:** after a win on the clock, another core could swallow the winner during its own capture. Proven in a real auto-played match (seed 22, widest spread, all skill 1, 60 s): after pressing "Watch the capture again" six times, the winner Torus was swallowed by Metatron's Cube while the card still read "Torus ignites".
  **What I changed:** once a form has won, a swallow that would take the winner is skipped (line 1374). Every other swallow still happens as before. The same match with eight replays now keeps its winner.
- **What was broken:** the file was a whole page wrapped inside another page: two doctypes, two heads, two bodies.
  **What I changed:** the outer first line and the extra closing line at the end are removed. The outer wrapper gave five things: the character set and the viewport tag (the inner page has the same), a body font, colour, background and margin (all overridden by the inner page's own styles), an image width rule (the page has no images), and two rules the inner page did not have, which were moved into its style block so nothing is lost: `color-scheme:light` and the rule that keeps `hidden` things hidden (lines 8 and 9). No notch padding was in the wrapper. Measured before and after at phone and desktop width: same body font, size, colours, margin, colour scheme, hidden items, canvas size, 201 buttons, 16 inputs, 2 canvases and the same first words.

## Left for Lane

- Reclaimed bodies are bonded from beyond the break distance, so the seat stays empty (report problem 5): pick a grace time or place the body on its seat.
- Four ability texts describe an effect with no code: Pentagram, Enneagram, Apollonian Gasket, Koch Snowflake (report problem 6): reword or add the effects.
- The Torus text says "twice the normal distance" but the code gives about 10% (report problem 7): change the words or the number.
- Leftovers not touched: the same-both-sides `Math.cos` on the camera line, the never-read `S.events`, `S.order`, `c.tipped`, `curTab` and `const f`, and the starting text "Standing 9".
