# Change log: root-field-colony/root-field-colony-latest.html

## 2026-12-23 (fleet fix pass)

Saved data: no key name and no field of a save was changed. A save made with the original file loads in the fixed file the same way (tested, see the report part file).

- **What was broken:** the "Saved" message glued the colony count as text ("01 colonies", "21 colonies").
  **What I changed:** put the sum in brackets so it shows the real count (line 1685).
- **What was broken:** the Smoothness test left your nest near the center and all the food in a 12 m square.
  **What I changed:** the test now remembers where the nest, food, colonies and predators are and puts them back at the end (lines 1728 and 1730, using the two new helpers `fieldKeep` and `fieldBack` on lines 885 to 891).
- **What was broken:** picking a map size in New session and then Cancel left the nest and food pulled in.
  **What I changed:** the first size tap remembers the positions; Cancel (and Quick restart) puts them back (lines 1362 and 1403).
- **What was broken:** the Map buttons on the Best Nest Wins tab resized the game being played, and nothing put it back.
  **What I changed:** the first size tap remembers the map; Close, a tap outside the panel, or switching to another tab puts it back when no battle was started (lines 1555, 1556, 1574, 1582, 1596, 1599, 1600). "Place on map" still keeps the tried size so nests can be placed on it. After it is put back, the battle setup still remembers the size you picked.
- **What was broken:** a smaller map left the other colonies and the predators outside the ground.
  **What I changed:** `setField` now also pulls each colony (6 units from the edge) and each predator (2 units from the edge, the same edge predators already bounce on) inside (lines 880 to 882).
- **What was broken:** buttons on the card of a colony that had just died broke the screen (Size, Nest, Pace, Side, Remove) or acted on your own colony (Hunt, Move nest, Dig a new layout). "Move <colony>" in the Map panel could break the same way.
  **What I changed:** if the colony is gone the button only redraws the cards or the list (lines 1462, 1474, 1722).
- **What was broken:** a timed run that ended less than about 4 seconds before the page was closed stayed stuck as "done", with the main colony still parked.
  **What I changed:** at start, a run already marked done brings the parked colony back at once (line 2151). The "run name" message timer at start now checks that a run is still on (line 2067).
- **What was broken:** timed runs could be won at once with the Size buttons on your own card.
  **What I changed:** during a run, Size on YOUR card says "Locked for this run", like the eating habit already does (line 1463). Size on the other colonies' cards is unchanged.
- **What was broken:** up to the last minute of the run log was lost on a reload.
  **What I changed:** the log is also written when the page is left (line 1502).
- **What was broken:** the 256× speed button was cut off on a phone (measured: the row ends at 397 px on a 390 px screen).
  **What I changed:** on phones (the existing 700 px rule) the speed row may wrap to a second line (line 189). Desktop is unchanged.
- **What was broken:** on a short, wide screen (phone held sideways) the top side buttons were off the screen (measured at 800 x 360: the first button started at -65 px).
  **What I changed:** one rule for screens under 480 px tall makes the side buttons smaller and centers them (line 195). Measured after: all 8 between 42 px and 319 px.
- **What was broken:** coming back to a hidden tab at a high speed replayed the time in up to about 920,000 steps in one frame (one hour at 256×), which can freeze the page.
  **What I changed:** the same cap as the reload catch-up, at most 40,000 steps (line 2081). Normal frames step exactly as before.

### Checked and not changed

- Problem 15 (recorded video black where the page is light): could not be proven here. The no-window browser did not play the captured video, and browsers differ in how they record a see-through canvas. Left as it was.
- No leftovers were removed (several may still be reached by old saves or pasted backups).

### Left for Lane

- Problem 7: starting a battle or loading a saved map during a timed run can lose the parked main colony (block it, or bring the parked colony back first?).
- Problem 11: all 14 files in the folder share the same saved colony on the live site (fix the README line, or give each backup its own keys?).
- Problem 16: the "Coming next on the Map" line (take it out, or keep it as a promise?).
- New question from this pass: Size is now locked on your own card during a timed run. Size on the enemy cards is still open during a run (shrinking the enemies can also win Conquest). Lock those too, or leave?
