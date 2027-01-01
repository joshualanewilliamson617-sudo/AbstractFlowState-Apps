# Change log: meta-ai/orbital-node-matrix.html

## 2026-12-23 (fleet pass)

All changes are in the app's own code at the end of line 4380.

- **What was broken:** With many nodes the picture broke. Every node carried its own small light, and past about 240 nodes the graphics card refused the scene ("uniforms count exceeds 1024"), so every ball and the Core Orb vanished. Tested: 306 nodes gave that error. Phones have lower limits and would break sooner.
  **What I changed:** Each node keeps its own light while there are 32 nodes or fewer. Above 32, a node lights up only while it is hovered or touched. The balls glow by themselves, so they look the same. Tested: 306 nodes, 0 errors.
- **What was broken:** On a phone the control panel covers the top of the screen, and the Core Orb sat in the middle of the screen, hidden under the panel. It could not be seen or tapped, so "Click CORE ORB" in Connect Mode could not be done.
  **What I changed:** On a screen narrower than 768 px (and taller than 600 px) the 3D view is moved down 235 px, so the Core Orb sits in the open space under the panel. Desktop is unchanged. Tested: a touch tap on the orb in Connect Mode now gives "SOURCE: CORE ORB".
- **What was broken:** The floating 3D labels ("CORE ORB", node tags) were drawn on top of the control panel, the legend and the bottom hint bar.
  **What I changed:** The three panels now sit above the 3D labels.
- **What was broken:** The LINKS number was wrong. It showed 4 at the start while 8 lines were drawn (6 ring lines and 2 core lines). It halved a count in which some links were stored once and some twice.
  **What I changed:** LINKS now counts each drawn line once (it shows 8 at the start). The Core Orb's "LINKS" tag uses the same number. The six starting ring links are now stored on both nodes, like links made by hand, so a node's own "links" and "Connections" numbers are right too.
- **What was broken:** If a source was picked and Connect Mode was then turned OFF, the "SOURCE ... SELECT TARGET" tag stayed on screen. Only the Esc key cleared it, and a phone has no Esc key.
  **What I changed:** Turning Connect Mode on or off clears the picked source.
- **What was broken:** The batch box says its top value is 1000 but took any number. Typing 99999 and pressing LOAD BATCH would freeze the page.
  **What I changed:** The box now stops at 1000.
- **What was broken:** With AUTO: OFF, new nodes in one batch got ids with a random part, so two nodes could get the same id (about a 1 in 4 chance in a batch of 25). Two nodes with one id select and link as one.
  **What I changed:** With AUTO: OFF, ids are now made the same safe way as with AUTO: ON.
- **What was broken:** On a short screen (a phone on its side) the control panel is taller than the screen and its lower buttons could not be reached.
  **What I changed:** The panel scrolls inside itself when it is taller than the screen.
- **What was broken:** The hint bar on a phone said "Scroll to zoom". A phone zooms by pinch.
  **What I changed:** On a phone it says "Pinch to zoom". Desktop still says "Scroll to zoom".

Not changed, for Lane to decide: see "needs Lane" in `docs/fleet/parts/new-orbital-node-matrix.report.md`.

## 2027-01-01 (3D Node Matrix job: every control checked against the real node data)

Test: every button and the number box were used, nodes and the Core Orb were clicked, and each number on screen was compared with the node data (NODES, LINKS, RADIUS against its own formula, the outer shell at R x 1.6 after 50 nodes, the legend count, "Connections", the SOURCE tag, the hover tag). All matched. One thing in the picture did not:

- **What was broken:** The balls did not sit where their link lines end. Each ball swung up to 2.3 units away from its own spot (the sphere is about 8 to 16 units wide), so lines ended in empty space and RADIUS did not match what was drawn. The small "float" (0.12 units) was added to the ball's place again on every frame, so it built up to about 20 times its size.
  **What I changed:** The float is now added to the ball's steady spot, not to its last place. A ball now stays within 0.13 units of the end of its lines. It still floats gently.

Not changed, still for Lane:
- With AUTO: OFF, RADIUS shows the new radius at once, while the older nodes stay on the old radius until RECALIBRATE.
- CLEAR ALL does not bring back the six ring links.
