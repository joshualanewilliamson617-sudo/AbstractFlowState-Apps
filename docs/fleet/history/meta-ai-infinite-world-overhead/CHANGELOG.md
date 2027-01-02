# Change log: meta-ai/infinite-world-overhead.html

- **The untouched original** is the source code in `meta-ai/source-infinite-topdown-world/` (App.tsx and index.css). Never edit it.
- **source/** in this folder is the fixed source that the page is built from.
- Look and layout were not changed. Only broken things were fixed.

## 2027-01-02: on GitHub as a page you can open

Lane asked for it to go up. The page is the December 15 build, byte for byte. Before this, only the source code was here, which a browser can't open.
Every button was pressed again in a stand-in browser at 1280 and 390 wide: 0 script errors. Not tried on a real phone.

## Dec 15, 2026: single-page build
The original is React source code, which a browser can't open by itself. meta-ai/infinite-world-overhead.html is that same code built into one HTML file with everything inside it (React 18.3.1, Tailwind CSS 3.4.19, lucide-react icons, bundled with esbuild), so it opens on a phone with nothing else needed. The fixed source in `source/` is what the page is built from.

## Dec 15, 2026: bug fixes

1. **A new world could trap you.**
   What was wrong: Regenerate and "Generate a new world" always put you at the same spot without checking it. In about 1 in 4 new worlds that spot was deep water, a tree or a big rock, so you couldn't move.
   What changed: if the spot is blocked, the game looks outward for the nearest open spot and starts you there. Tested on 3,000 random worlds: every one found an open spot within 11 tiles. The first world (seed 20240) starts in the same place as before.
   Why: every new world should be playable.

2. **Fast taps on zoom + or − were lost.**
   What was wrong: the buttons zoomed from the number on screen, which updates a moment later, so two quick taps on + gave 1.40× instead of 1.96×.
   What changed: they zoom from the game's current zoom target.
   Why: every tap should count.

3. **The picture could stretch on a phone.**
   What was wrong: the drawing area only resized when the width changed. When a phone's address bar shows or hides, only the height changes, so the picture stretched.
   What changed: it also resizes when the height changes.
   Why: so the world never looks squashed.

4. **Space could press a button.**
   What was wrong: after clicking a button like Regenerate, releasing Space (jump) could press that button again and make a new world.
   What changed: Space no longer does the browser's default action when released.
   Why: Space is the jump key.

## Tested after the fixes
Phone size and desktop: WASD and arrows, sprint, Space jump, joystick in all directions, Sprint and Jump buttons, zoom + and −, slider, Close/Normal/Region/World, Pause, P key, Resume, Generate a new world, Regenerate, moving after several new worlds. No errors.
