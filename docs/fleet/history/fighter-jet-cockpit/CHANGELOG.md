# Change log: fighter-jet-cockpit.html

## 2026-12-23 (fleet fix pass)

- **What was broken:** the engine hum kept playing when the game was paused, after the jet was lost and on the menu.
  **What I changed:** the main loop now runs the sound step when not flying, which turns the hum down to zero (line 1055). Tested: the hum target is 0 when paused, on the menu and on the end card, and 0.115 while flying.
- **What was broken:** after clicking the pause button with a mouse and resuming with P or Esc, Enter fired a missile and also pressed the pause button again.
  **What I changed:** the pause button drops keyboard focus when clicked (line 835), and Enter is blocked from pressing buttons while flying (line 300).
- **What was broken:** QUIT TO MENU threw away a score that beat the best score.
  **What I changed:** the best-score save is now a small function `saveBest` (line 553), used by the end of a run (line 555) and by QUIT TO MENU (line 837).
- **What was broken:** a key held down while switching to another window or tab stayed "pressed" on return, so the jet kept rolling or pitching.
  **What I changed:** held keys and the gun are let go when the window loses focus or the tab is hidden (lines 308 to 310).
- **What was broken:** resuming in the middle of a barrel roll could, rarely, give a time step of zero, which broke the jet position for good (tested: a zero step during a roll gives not-a-number in the original).
  **What I changed:** the loop skips a step that is not above zero (line 1055), and the hand reset of the frame clock on resume, which caused it and was not needed, is removed (line 832).
- **What was broken:** the HD graphics switch read ON when HD could not start (no three.js or no WebGL), and did nothing.
  **What I changed:** when HD is not available the switch reads N/A and is switched off for clicks (line 1052). The saved HD setting is not changed.
- **What was broken:** the arrow keys could not move the Stick sensitivity slider, because they were blocked on every screen.
  **What I changed:** the arrow keys and Space are blocked only while flying (line 300).
- **What was broken:** on a 320 px wide phone at wave 10 and up, the top bar pushed the pause button about 3 px past the edge (measured in Edge at 304 px of room).
  **What I changed:** the hull box may now give way (`min-width:0`, line 17); the hull bar narrows by about 3 px and the pause button stays inside.

## Left for Lane

- With gun and missiles both empty and a ship still afloat, the wave cannot be finished (report problem 2): pick a way out or keep it as part of the challenge.
- Difficulty changed in the middle of a fight decides which best score is written (report problem 5): pick a rule.
- Leftovers not touched: 12 unused HD cloud groups (line 927), the unused `f` in `updJet` and the unused `renderer` handed back (line 1046).
