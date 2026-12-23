# Change log: Apex-Prism.html and apex-prism/index.html (Prism Byte)

The two paths hold the same file, byte for byte. Every fix was made in `Apex-Prism.html`, tested, then the fixed file was copied over `apex-prism/index.html` (checked with `cmp`: identical, 114,938 bytes).

## 2026-12-23 (fleet fix pass)

- **What was broken:** Byte Pyramid, Tap It: after a right SLIDE IT, the next TAP IT square was always square 0 (the START square) of a ring, not one of the squares on screen, so it could be round the back.
  **What I changed:** when a ring slide ends, the pyramid is drawn once before the move is counted, so the list of squares on screen is full when the next call is picked, and once more after, so the screen never shows the ring un-slid for a frame (lines 1775 to 1777).
- **What was broken:** two fingers on a pyramid at once could leave a ring stuck part-way round. In Apex Prism the stones stopped answering taps; in Byte Pyramid the squares stopped answering taps.
  **What I changed:** each drag now remembers which finger started it. A second finger down is ignored while a drag is under way, and moves and lifts from any other finger are ignored (Apex Prism: lines 885, 894, 897, 900 and 933; Byte Pyramid: lines 1723, 1726, 1729 and 1764).
- **What was broken:** Bit Echo played its sequence while the Byte Pyramid section was closed, so on coming back it said "Your turn" for squares that were never seen.
  **What I changed:** the section notes when Bit Echo was showing its squares while closed. On the first frame after coming back, the same sequence plays again from the start (lines 1904 to 1907).

Tested on temp copies with made-up pointer events (two pointers down, lift one, lift the other), a made-up slide in Tap It, and a made-up leave-and-return in Bit Echo. The real files hold no test code.
- Two fingers, Apex Prism: original left the ring stuck and 0 stones answering; fixed ends with the ring settled and all 28 answering.
- Two fingers, Byte Pyramid: original left the ring stuck and 0 squares answering; fixed ends with all 10 answering.
- Tap It: original picked square 0; fixed picked a square from the 10 on screen.
- Bit Echo: original was at "Your turn" on return; fixed shows "Watch: 1 square." again.

## Left for Lane

- The clocks count the time spent in the other section (Beat the clock, Memory Flash, Challenge, Bit Storm). It may be meant. Lane's choice: stop the clocks while a section is closed, or leave it. Not changed.
- Small, not changed (the report gave no fix for it): in Apex Prism, pressing New game with one finger while another finger is sliding a ring throws a script error, with no lasting harm.
- Unused CSS and unused function inputs listed in the report's notes were left alone (no effect for the player).

## 2026-12-23, later the same day (fleet fix pass, batch 5)

- **What was broken:** in the Byte Pyramid section, leaving a running Bit Echo for Challenge or Free play did not stop it. Its timers kept going and replaced the new mode's message with "Your turn". This was found while fixing the solo `Byte-Pyramid.html`, which had the same fault.
  **What I changed:** the Byte section's `newGame` (about line 1439) now stops the arcade game first, with the same one line the solo file got: `G.id++; G.on = false; G.over = false; G.call = null;`. Made in both `Apex-Prism.html` and `apex-prism/index.html`, which are still the same file. Proven by test on the solo file only; here it was checked by reading and a clean parse and page load.
