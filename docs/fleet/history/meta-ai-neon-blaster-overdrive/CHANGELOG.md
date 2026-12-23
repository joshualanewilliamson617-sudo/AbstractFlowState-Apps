# Change log: meta-ai/neon-blaster-overdrive.html

## 2026-12-23 (fleet pass)

- **What was broken:** the four game buttons (◀, DASH, FIRE, ▶) did nothing. The see-through drag strip sat on top of them and took every tap and click. On a phone there was no way to shoot.
  **What I changed:** the buttons now sit above the drag strip (`.ctrl` style, line 39). The look is the same.
- **What was broken:** the ship flew at the height of the buttons, so it was hidden behind them (blurred) on a phone.
  **What I changed:** the ship's line is 70 px higher, just above the button strip (lines 202 and 219, `H-90` to `H-160`). Lane may want a different height: say so and it is one number.
- **What was broken:** ◀ and ▶ worked by touch only, not with a mouse.
  **What I changed:** mouse press and release now do the same as touch; a cancelled touch also lets go (lines 435 to 437).
- **What was broken:** with a finger on FIRE or DASH first, a drag with a second finger pulled the ship toward the first finger.
  **What I changed:** the drag strip now reads only fingers that are on the drag strip (lines 444 to 447).
- **What was broken:** tanks died in one hit. They are made with 3 hit points, but the hit code never looked at hit points.
  **What I changed:** a hit takes hit points off (a laser takes 3); the enemy is removed, scored and counted for the combo only when it reaches 0. A hit that does not kill makes a small spark and the hit sound (line 318).
- **What was broken:** wave 1 was meant to be grunts only, but the next line always replaced that, so divers came from the first wave.
  **What I changed:** `else if`, so wave 1 is grunts only and waves 2 and 3 are grunts and divers (line 264).
- **What was broken:** after a Slow-mo pick-up the whole screen stayed colour-shifted for good (until some other pick-up), even into the next game. Picking up another power during Slow-mo wrongly cleared the tint early.
  **What I changed:** the tint clears when Slow-mo runs out, at game over, on QUIT and on a new game; another pick-up no longer clears it while Slow-mo runs.
- **What was broken:** small things: the HIGH box lost its leading zeros once the high score was beaten; P did not pause with Caps Lock on; only the left Shift dashed ("SHIFT" in HOW TO); Space could also press a button that was clicked before; one bullet could hit an enemy and the boss in the same moment and remove a second bullet.
  **What I changed:** each one fixed in place (lines 356, 431, 325).
- **Not proven, changed to be safe:** on phones the page was "100vh" tall, which on many phone browsers is taller than the part you can see, so the bottom of the buttons can be cut off by the browser bar. Added `height:100dvh` after it (line 12); older browsers ignore it.
