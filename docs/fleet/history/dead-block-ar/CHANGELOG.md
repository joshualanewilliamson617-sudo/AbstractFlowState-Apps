# Change log: Dead-Block-AR.html

## 2026-12-23 (fleet fix pass)

- **What was broken:** on a desktop the SND (sound) and LO/MED/HI (quality) buttons could not be clicked. While playing the mouse is locked for looking, and once it is freed the PAUSED screen lay on top of the four small top-right buttons.
  **What I changed:** on a desktop the four buttons now sit above the screens, so they can be clicked on the pause screen (and on the menu). One new CSS line, `body:not(.touch) #tools{z-index:7}` (line 69). On a phone nothing changes. The buttons now show at full brightness over those screens on a desktop.
- **What was broken:** with CONTROLS or AIM SETTINGS open from the pause screen, pressing P started the game again behind the screen. Zombies attacked unseen, and afterwards RESUME did nothing.
  **What I changed:** the game only resumes when both of those screens are closed. The test is in `setPause` (line 1793), so it covers the P key and the II button alike.
- **What was broken:** a damaged saved quality value (anything but 0, 1 or 2) stopped the game on "BUILDING STREETS…".
  **What I changed:** a saved value is only used if it is 0, 1 or 2; otherwise the normal starting quality is used (line 284).
- **What was broken:** a second car set off by an explosion blew up a quarter second later even if the game had been paused in between. If that blast killed the player, the game-over screen opened under the PAUSED screen and RESUME did nothing.
  **What I changed:** the delayed blast now waits while the game is paused and goes off after RESUME; it is dropped if the run has ended (lines 1164 and 1165, new small function `chainCar`). While playing it behaves as before.
- **What was broken:** the help lists ESC as Pause, but Esc only paused by ending mouse lock. When the mouse was not locked, Esc did nothing.
  **What I changed:** Esc now pauses while playing (line 1853). It never un-pauses, so it cannot clash with Esc leaving mouse lock.
- **Leftovers removed (no effect for the player):** the unused `best` and `input` values and the unused read of `deadblock.best` at start (lines 1109 and old 1110; the best score is still read and saved by `saveBest`), unused `_sv2` (line 1304), unused `fwdV` (old line 1426), unused `u` and `vm` in `muzzleWorld` (line 1363).

Tested in temp copies (deleted afterwards): each of the five fixes shown to fail in the original and pass in the fixed file; all six modes start; pause, resume, quit to menu, game over, REDEPLOY and MAIN MENU all still lead to a new game.

## Left for Lane

- Problem 3: Boss Challenge also levels up by kill count (line 1353). Lane's choice: make it behave like Horde Waves, or leave it as a bonus.
- Problem 5: a teleporter can lose a Supply Run (lines 1397 to 1402 and 1287). Lane's choice: mark a new drop after a teleport, switch the pads off in Supply Run, or leave it as a hazard.
- Problem 4: the OBJECTIVES box says "REACH SECTOR n" in every mode (line 1715). Not changed: it is a wording choice, and the text was not listed as a sure fault.
- Problem 9: fire button and move stick overlap on phones narrower than about 362 px. Not changed: the report's own fix still leaves an overlap at 320 px and crowds the aim stick, so it needs a layout choice.
- Problem 8: no doctype and no charset line. Not changed: could not be proven (Edge read the file as UTF-8 from a folder), and adding a doctype switches the browser's layout mode, which could move things.
- Problem 10, the help text: "F · ESC" was not reworded to add P (visible text; Esc itself now works).
