# Change log: meta-ai/level-platformer-prototype.html

## 2026-12-23 (fleet pass)

- **What was broken:** on a desktop, Space and the arrow keys also scrolled the page while playing. And after clicking "Reset [R]" with the mouse, the next Space press (a jump) pressed that button again and reset the game.
  **What I changed:** the key handlers (line 19, the app's own code, `keydown` and `keyup`) now tell the browser not to act on Left, Right, Up and Space by itself. The keys still move and jump as before. A, D, W and R are untouched.
- **What was broken:** the on-screen jump button (↑) could miss one press. If the press ended off the button (mouse dragged off, in a narrow window), the "jump is held" lock stayed on and the next press did nothing.
  **What I changed:** the ↑ button now clears the lock when the pointer leaves it, the same way the ← and → buttons already did (line 19).

Not changed, needs Lane: the hazard strip at y=890 can never be touched, because floor 7 (y=850) has no gap and covers it. See the report part file.
