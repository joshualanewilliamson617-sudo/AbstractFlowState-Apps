# Soul System: change log

Every change to Soul System, in plain words. Newest build first.
The first original is kept in `docs/fleet/history/soul-system/original`.
The version from just before this build is kept in `docs/fleet/history/soul-system/before-galaxy-views/index.html`.

## Galaxy views build (started 2026-12-23)

### Part 1. Giant black hole at the galaxy center

- The small white dot at the center of the Milky Way is gone. In its place is a giant black hole: dark shadow, bright photon ring and swirling disk. It is the same model as the Sagittarius A* close-up.
- It reads as a black hole with the whole galaxy in view, on a phone and on a desktop. Past the galaxy it shrinks with the galaxy but never below a small ring.
- It is drawn far bigger than real from far away. The galaxy card says so in one line, with the live number: "Black hole at the center: drawn 517 million times bigger than real, so you can see it".
- The Sagittarius A* card says the same thing in one line.
- Zooming in: it is one model the whole way. Its size slides smoothly from "drawn giant" down to its true size, so there is no jump, pop or black screen. Zooming out slides back the same way.
- The crowd of stars round Sagittarius A* now fades in and out. Before, it popped on at 20 light-years.
- Tapping the black hole itself now works, not only its label. It opens the Sagittarius A* page with its info and narration, as before.
- The 6 black holes near us were white glow dots from far away. Each is now a small black hole (shadow, ring and disk), always smaller than the giant one. Each is still at its real direction and distance, and each can be tapped on the hole or on its label.
- While you look at something small and far away (the Sun up close, a planet system, another black hole), the far black holes are kept small in the background.
- The cards of the 6 nearby black holes now say: true size up close, drawn far bigger than real from far away.

Not changed, checked by diff: the zoom lock, the pentagon trail and the swipe-back edge. All Part 1 changes are in the galaxy code (line 4123 and below).

Tested in Edge's no-window mode at phone shape (492 x 808) and desktop shape (1256 x 708), with 0 script errors:
- whole-galaxy view, 2.5 and 3 million light-years out, and back;
- tapping the black hole (not its label) flies to the close-up and opens the page with the narration player;
- close-up is exactly true size (times 1);
- zooming out from the close-up in 13 steps to 3 million light-years;
- Back out, Sun's neighbourhood, tapping a nearby black hole (V404 Cygni), its close-up at true size, and Back to Solar System.
Checked by reading only: real finger pinches and a real phone screen. Edge's no-window mode cannot go narrower than 492 px.
