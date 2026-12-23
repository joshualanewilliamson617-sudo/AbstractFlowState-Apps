# Change log: Byte-Pyramid.html

## 2026-12-23 (fleet fix pass)

- **What was broken:** Tap It: after a right SLIDE IT, the next TAP IT square was always square 0 (the START square) of a ring, not one of the squares on screen, so it could be round the back.
  **What I changed:** the same fix as in `Apex-Prism.html`: when a ring slide ends, the pyramid is drawn once before the move is counted, so the list of squares on screen is full when the next call is picked, and once more after (lines 807 and 809).
- **What was broken:** a second finger touching the pyramid during a ring drag left the ring stuck part-way round, and the squares stopped answering taps.
  **What I changed:** the same fix as in `Apex-Prism.html`: each drag remembers which finger started it. A second finger down is ignored while a drag is under way, and moves and lifts from any other finger are ignored (lines 755, 758, 761 and 796).
- **What was broken:** leaving a running Bit Echo (or any running arcade game) for Challenge or Free play did not stop it: squares still flashed gold, tones played and the message line was replaced by "Your turn…".
  **What I changed:** starting a Challenge or Free play game now stops the arcade game and its timers: `G.id++; G.on = false; G.over = false; G.call = null;` (line 471).
- **What was broken:** Bit Echo played its sequence while the browser tab was hidden, so on coming back it said "Your turn" for squares that were never seen.
  **What I changed:** the page notes when the tab is hidden while Bit Echo is showing its squares (or is about to). On coming back the same sequence plays again from the start. Hiding the tab during your own turn changes nothing (lines 954 to 960).

Tested on temp copies with made-up events; the same test was run on the untouched original and on the fixed file. The real file holds no test code.
- Two fingers (finger 1 drags the bottom ring, finger 2 touches, both lift): original ended with the ring stuck and 0 squares answering; fixed ended with the ring settled and all 10 answering.
- Tap It slide: original picked square 0 with 0 squares listed; fixed picked a square from the 10 on screen.
- Leaving Bit Echo for Free play: original still had the game on after 1.9 s and the message was "Your turn: tap the 1 square…"; fixed had the game off, no gold flash, and the Free play message still showing.
- Hidden tab in Bit Echo (made-up `visibilitychange`): original was at "Your turn" on return; fixed shows "Watch: 1 square." again. Hiding during your own turn: no replay.

## Left for Lane

- Nothing in this app needs Lane.
- For Lane to know: the Byte half of `Apex-Prism.html` does not have the "leaving Bit Echo for Challenge or Free play" fix (its `newGame` was not changed in its own fix pass; it was not in that app's report). The other three fixes match. Not changed here: that file belongs to another fix job.
