# 3D Node Matrix: notes

## What it is

- One page that holds Multiplicative Cube Lattice, Orbital Node Matrix and four node games (Chain Pop, Link the Nodes, Number Pop, Build the Shape) and three node systems that are mathematics, not games (Prism Pop-Up, Line Link, Compass Walker).
- Lane asked for it on 2027-01-01 and gave it the name "3D Node Matrix".
- Live link: https://joshualanewilliamson617-sudo.github.io/AbstractFlowState-Apps/3D-Node-Matrix.html
- File: `3D-Node-Matrix.html` (about 1.9 MB). It is built, never edited by hand.

## What Lane asked for

- Merge the two apps.
- A load screen where nodes spawn to make the app, with a bubble noise and an echo in that noise.
- A bottom menu with tabs, made so more can be added.
- Test every button and anything that can be clicked, and check that what the screen says matches the real data.
- Then more node-spawning bubble games.

## How it was merged, and why

- Each app runs whole, in its own frame, inside one page, the same way as Math Pro and Bio Lab + 3D Lab Works. Nothing was removed from either app.
- Both apps are packed React and three.js builds. Joining them into one 3D scene would mean writing both again.
- Both apps are still on the home page on their own.
- An app is not loaded until its tab is first opened. A hidden app does not draw. An app keeps its nodes while you are on another tab.

## The load screen

- 41 nodes bubble into place, from the centre out: a 3 by 3 by 3 cube (for Cube Lattice) inside a ring of 14 (for Orbital Matrix).
- Each node plays one bubble. The pitch rises as the nodes spread out. A low bubble closes it.
- The nodes spawn after a tap on START. A browser will not play sound before a tap.
- Skip, or the Esc key, closes it early.
- It can be turned off, and played again, in the Options tab.
- With "reduce motion" set on the device, the nodes appear quickly and the picture does not turn.

## The sound

- A bubble is a short sine tone that slides up in pitch.
- The echo is a delay of 0.27 seconds that feeds back through a soft filter, so each repeat is quieter and duller.
- Bubbles also play on a menu tab, and when a node is added in Cube Lattice or Orbital Matrix (at most 6 bubbles for one press).
- Options: Sound on or off, Volume, Echo, "Bubble when a node is added".

## The bottom menu

- Tabs: Cube Lattice, Orbital Matrix, Chain Pop, Link the Nodes, Number Pop, Build the Shape, Options.
- The four games and the three node systems live in `node-games/`. Each has its own notes file there. Each also opens on its own from the home page.
- A game follows this page's Sound, Volume and Echo settings. It also has its own Sound button.
- It scrolls sideways when there are more tabs than fit.
- To add a tab: add one line to `APPS` in `docs/fleet/history/3d-node-matrix/build/build.py` and run it.

## What is saved

- Key `node_matrix_v1` on the device: the open tab, sound on or off, volume, echo, the node bubble switch, and the load screen switch.
- Damaged saved settings go back to the defaults.
- The nodes in the two apps are not saved. Neither app saved them before.

## How to rebuild

- `python docs/fleet/history/3d-node-matrix/build/build.py`
- Run it again after any change to either app, so this page gets the change.

## Tested (2027-01-01, Edge, no window)

- Sizes: 1300 by 900, a true 390 by 800 phone frame, and 844 by 390 (a phone on its side).
- Load screen: START, the count text, closing by itself, Skip, Esc, play again, off at start.
- Every tab, every option, arrow keys on the menu, both apps inside the page (add nodes, tap the 3D view, clear).
- Saved settings: four cases, three of them damaged.
- Sound: one bubble recorded silently through the page's own sound code. Pitch rises (about 200 to 670 Hz for the test note). Echo repeats every 0.27 s, each quieter: 0.23, 0.22, 0.08, 0.03, 0.01. Echo at 0 gives no repeat. Nothing clips.
- The four game tabs: each loads only when opened, starts, and follows the Sound switch in Options. On a phone the menu scrolls sideways and the page does not.
- 0 script errors in every run. No sideways scroll.

## Not tested

- A real phone, real fingers, real speakers. Nobody has heard the sound yet.
- Dragging to turn the 3D view (it cannot be dragged in the no-window test).

## Left for Lane

- Cube Lattice: nodes stay where they are when GRID RESOLUTION changes, so they can sit off the new lattice points (16 of 20 in the test).
- Orbital Matrix: with AUTO: OFF, RADIUS shows the new radius while the older nodes stay on the old one until RECALIBRATE.
- Orbital Matrix: CLEAR ALL does not bring back the six ring links.
- On a phone held sideways the 3D view is short (about 200 px), because each app's own panel and the menu take room.
