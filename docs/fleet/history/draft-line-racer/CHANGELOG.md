# Change log: Draft-Line-Racer.html

## 2026-12-23 (fleet fix pass)

- **What was broken:** a wreck spoiled the saved best on the Time Attack tracks (Hairpin Pass, Rainforest Rally) and the Race track (Canyon Grand Prix). The wreck's score replaced the saved lap time or race place and the card said "New personal best!". On the Race track no finish was ever saved again after that, not even first place.
  **What I changed:** a score is now only saved as a best on the three score tracks (Traffic Run, Rush Hour, Survival) (line 2157). On the Race track a saved record with no place in it counts as empty, so an already spoiled record is replaced by the next finish (line 2154). Time Attack already replaced a record with no lap time. The saved format is unchanged; old records still load.
- **What was broken:** if the saved value `dlr-best` was the word `null`, the page stopped with a script error during start-up.
  **What I changed:** `pickBest` now falls back to an empty list when the saved value is not a list of records (line 975).
- **What was broken:** on a phone, a tap on II (pause), the sound button or a garage button was thrown away if another finger had lifted less than 350 ms before, which happens all the time while racing.
  **What I changed:** taps on real buttons are no longer cancelled (line 1165). The pedals, paddles and steer area are not buttons, so their double-tap protection is exactly as before.
- **What was broken:** switching away during the 3-2-1 countdown did not pause; the race started unseen.
  **What I changed:** losing focus or hiding the tab now also pauses during the countdown (lines 1091 and 1092). RESUME goes back to the countdown.

Tested in temp copies with the game's own test hook (deleted afterwards): 34 save cases in all four modes on all six tracks, on the original and on the fixed file; old records of every kind still show in the garage; every mode can end (lap finished, race finished, time up, wreck); pause, resume, restart, R, Enter, RACE AGAIN and GARAGE all still lead to a new race.

## Left for Lane

- Nothing. None of the four problems needed Lane.
- Not touched: the listed leftovers (unused CSS and values) and the test hook `window.DLR` / `window.__bot`, which the report says is kept on purpose.
