# Change log: Core-83-Vitals.html

## 2026-12-23 (fleet fix pass)

- **What was broken:** the "Set your level" slider and the big number jumped back to the last saved level when the page redrew (every 30 seconds, or when a program finished) before Check in was pressed. Check in then saved the old level.
  **What I changed:** the redraw now shows the level that was picked while one is waiting to be checked in (line 286 to 289: the number, the boxes, the binary string and the slider use the picked level; the readout under the figure still shows the saved level until Check in). Check in clears the picked level as before.
- **What was broken:** the core note could say "Full again in 1h 60m" (or "60m") when just under a whole hour was left.
  **What I changed:** the whole minutes are worked out first, then split into hours and minutes (line 252). It now says "2h 0m".
- **What was broken:** inside a Claude artifact, a cloud update that arrived in the 2.6 seconds a program was running replaced the saved record, so the cost of that run was lost but the run was still logged.
  **What I changed:** the cost is now taken off the saved energy when the program finishes, in the same step that logs and saves the run (line 323). While it runs, the cost of every running program is taken off the number on screen (lines 227 to 234), so the page looks the same as before: the core number drops the moment Run is pressed, and a program cannot be started without enough energy (line 319).

Tested on a temp copy with made-up events (the real file holds no test code): slider set to 70, redraw, still 70 and Check in saved 70 (the original went back to 30 and saved 30); the note said "2h 0m" (original "1h 60m"); a made-up cloud update of 60 in the middle of a 21-cost run ended at 39 (original ended at 60, cost lost).

## Left for Lane

- "Refilled" can show more than the core could really take (it counts time passed, up to 999, even when the core was already full). Needs Lane's choice: cap it, or leave it as "units of time passed". Not changed.
