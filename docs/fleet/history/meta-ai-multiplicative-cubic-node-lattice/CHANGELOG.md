# Change log: meta-ai/multiplicative-cubic-node-lattice.html

All changes are in the app's own code at the end of the packed script (line 3842 and the style text at line 3843). The packed libraries were not touched.

## 2026-12-23 (fleet pass)

- **What was broken:** PLACE, CONNECT and DELETE did nothing. Every click in the 3D view was thrown away, because the code checked the orbit control for "idle" with the wrong number (0; idle is -1). Only RANDOMIZE NODES could make nodes, and nothing could connect or delete one.
  **What I changed:** The check uses the right number, so a click (or a tap) places, connects or deletes. A drag of more than 6 px is not counted as a click, so turning the view does not drop a node.

- **What was broken:** On a phone the control panel covered the whole 3D view (full width, up to 92% of the height), so there was nowhere to tap or to drag.
  **What I changed:** On screens under 768 px wide the panel is at most 40% of the height and scrolls inside itself; its title, the PLACE / CONNECT / DELETE row and the status line stay in view. One finger turns the view and two fingers zoom (the orbit control already had that; it just could not be reached). Nothing changes on a desktop.

- **What was broken:** The instructions say "Right-drag orbit", but right-drag slid the view sideways; only left-drag turned it.
  **What I changed:** Right-drag now turns the view, as the instructions say. Left-drag still turns it too. Sliding the view is Shift + drag, or two fingers on a phone.

- **What was broken:** A node that the mouse had passed over stayed big for good. With NODE SIZE at 0.10 to 0.12 every node flickered between two sizes, because the code guessed "is the mouse on it" from the node's size.
  **What I changed:** The code now remembers which node the pointer is on, and only that node (and the one picked in CONNECT) is drawn bigger.

- **What was broken:** NODE SIZE was counted twice for new nodes: a node placed with the slider up came out bigger than older nodes at the same slider value.
  **What I changed:** Every node is made at the same base size and the slider alone sets how big it shows.

Left for Lane (not changed):
- The tab title is "React Artifact".
- RANDOMIZE NODES adds 8 to 12 more nodes each press; it does not replace the ones already there.
- Changing GRID RESOLUTION leaves nodes where they were, so they may no longer sit on a lattice point.
