# Change log: meta-ai/bounce-lab-beta-blast.html

## 2026-12-24 (copied in and tested)

What it is: "Bounce Lab, BETA v0.9 - Blast Edition". You drag a white circle and dodge glowing balls. Three modes: Survival, Collection and Bomb / Blast. Three difficulties and a stress test switch.

How it was tested: the script check (2 of 2 blocks parse clean), the page opened at phone size (390 x 800) and desktop size (1280 x 800) with 0 errors, and all of the game's own code was read. The packed libraries (React, Tailwind CSS) were stepped over. The blast fix was proven on temp copies: after one blast and a 1.5 second wait the original still showed the hourglass, the fixed file showed the bomb.

All changes are in the game's own code on line 19.

- **What was broken:** in Bomb / Blast mode the "blast ready" light never came back. After the first blast it stayed on the hourglass and the yellow bar stopped working for the rest of the run, even though the blast itself was ready again after 1.5 seconds. The blast was timed with one clock and the light with a different clock.
  **What I changed:** the light and the bar now use the same clock as the blast. One small change: `(Y-y.lastBlast)` became `(Date.now()-y.lastBlast)`.
- **What was broken:** if you pressed MENU while a "LEVEL 2" (or higher) banner was showing and started a new game inside 2 seconds, the old banner's timer still fired in the new game. In Blast mode that put the old, bigger wave on top of wave 1.
  **What I changed:** the timer now does nothing if the game it belonged to is gone. One small check was added: `if(M.level!==O)return;`.

### Left for Lane (found, not changed)

- **Tab title** says "React Artifact", not the game's name.
- **Coins are not saved.** The "COIN ECONOMY" box says "lifetime", but nothing is stored. Reloading the page sets every total back to 0.
- **MENU during a run throws the run's coins away.** Coins are only added to the totals when you are hit.
- **Survival text does not match the game.** It says "100 coins" per level (the game gives 80 to 100, times the difficulty) and "Max ~20 by 90s" (the map resets every 30 seconds, so about 6 to 9 enemies is the most).
- **A new enemy can appear right on top of you** if you are at the edge of the play area, which ends the run with no warning. There is no safe gap around the player when enemies appear.
- **Tapping away from the circle jumps it to your finger.** In Blast mode the second tap of a double-tap also moves the circle there. This may be what you want.
- **First run starts a little off center.** The play area is measured before it is on screen. Retry starts in the true center.
- **Very short screens:** the play area height is the window height minus 170, so on a phone held sideways it gets very small.
