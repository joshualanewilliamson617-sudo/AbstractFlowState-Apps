## Level Platformer Prototype (Level A, 7 Floors)

- **Path:** `meta-ai/level-platformer-prototype.html`
- **Status:** minor problems (was minor problems before the fixes; 2 fixed, 1 waits for Lane)
- **Read:** all of the app's own code: about 5,100 characters of level data and game code plus about 9,000 characters of screen layout, at the end of line 19 (from `var Ct=1200` to the end of the script), and the small script on line 21 (it only makes outside links open in a new tab; the page has no links). Stepped over: line 7 (packed Tailwind styles) and lines 12 to 19 up to the app code (packed React and React DOM).
- **Script check:** 2 of 2 script blocks parse clean, 0 tag problems. Opens with 0 errors at 390×800 and 1280×800.
- **Controls checked:** 6 buttons (Reset, ←, →, ↑, Play again, Restart) and 8 keys (Left, Right, Up, A, D, W, Space, R). All work. Proven in a temp copy in Edge: the level was played by key presses from the start to the coin (counter went 0/1 to 1/1, the win card showed, Play again put everything back); the three touch buttons moved and jumped the player; R reset after a forced death.

### Problems

1. **Space and arrow keys also scrolled the page, and Space could press Reset** (line 19, key handlers; sure; FIXED 2026-12-23): the keys were not kept from the browser. **Fix made:** `preventDefault` on Left, Right, Up and Space.
2. **Jump button could miss one press** (line 19, the ↑ button; sure; FIXED 2026-12-23): no pointer-leave handler, so the jump lock could stay on. **Fix made:** pointer-leave now clears it, like the ← → buttons.
3. **The hazard can never be reached** (line 19, level data `Y0` last entry `null`, hazard `df` at y=890; sure, needs Lane): floor 7 at y=850 has no gap and runs the full width, floors only let the player land on top, and the side walls stop at the level edge. So the player can never touch the hazard strip below it, and the "Fell into the hazard" card and "Restart [R]" button never show in play. (Forced in a test, the death card and restart do work.) The page's own words disagree with each other: "7 floors, 6 gaps" (floor 7 solid) and "Bottom floor at y=890 is instant death". **Choices for Lane:** (a) leave it, the hazard is only the drawn bottom edge; (b) cut a gap in floor 7 so the player can fall onto the hazard; (c) take floor 7 out so floor 6's gap drops onto the hazard.
4. **Only floors 1 to 3 are needed** (sure, needs Lane, may be as meant): the coin sits just above floor 3, about ten seconds from the start. Floors 4 to 7 hold nothing to collect. Not changed.
5. **Tab title is "React Artifact"** (line 6; sure, needs Lane): the browser tab does not show the game's name. Not changed, since no name was given for the tab.

### Checker flags that turned out fine

- "script opens 3, closes 2": the third "<script" is inside React's own packed code, not a tag.
- 7 fixed widths of 480px or more: all are Tailwind `min-width` media rules, not fixed sizes.
- 4 `console.error`: inside React.
- Event name "test": inside React.
