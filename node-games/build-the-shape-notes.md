# Build the Shape: notes

## What it is

- A node-spawning bubble game. Lane asked for "more nodal spawning bubble games" on 2027-01-01 and picked this kind from four that Claude offered.
- File: `node-games/build-the-shape.html`
- Live link: https://joshualanewilliamson617-sudo.github.io/AbstractFlowState-Apps/node-games/build-the-shape.html

## How it plays

- A 3 by 3 by 3 lattice. The small picture at the top right shows a shape made of gold nodes.
- Tap dots on the big lattice to spawn nodes in the same spots. Tap a node again to remove it.
- Drag to turn the lattice. The small picture turns with it. The floor and the gold post mark one corner.
- 12 named shapes: Line, Tower, Corner, Square, Diagonal, Plus, Steps, Letter T, Zigzag, Star, Corners, Ring. After that, mystery shapes of 5 to 9 joined nodes.
- Time: 40 seconds plus 6 for each node. Score: 50 plus 2 for each second left.
- "Show me" flashes the answer and costs 20 points.
- When time runs out the same shape starts again. There is no game over.

## Shared by all four node games

- One file, no outside parts. Works by touch and by mouse.
- Top bar: Score, Best, Level (and Lives where the game has them), Sound, Help, New.
- Sound: the same bubble with an echo as 3D Node Matrix. Inside 3D Node Matrix the game follows that page's Sound, Volume and Echo settings.
- Saved on the device under `node_games_v1`: the best score of each game and the sound switch. Damaged saved data goes back to zero.
- Nodes spawn with a bubble ring and a soft bubble sound.
- Test hook: `window.__G` (read-only state, plus a few helpers used only by the tests).
- Also a tab in `3D-Node-Matrix.html`. After a change to this file, run `python docs/fleet/history/3d-node-matrix/build/build.py` so that page gets it.

## Tested (2027-01-01, Edge, no window, at 1300 by 900 and a true 390 by 800 phone frame)

- All 12 shapes: points are inside the lattice, none repeated, and each was built by tapping its dots. The score and the end panel matched each time.
- All 27 dots can be tapped from the starting view and from a turned view. No dot sits under the small picture.
- The status line ("yours 2 (1 right)") matched the real count.
- A drag turns the lattice and does not place a node. A wrong dot does not count as right. A second tap removes a node.
- Mystery shapes: 1,000 were made; all had the right count of joined nodes.
- Time up showed the right count and restarted the same level.
- 0 script errors. No sideways scroll. Every button is at least 44 px tall and on screen.

## Not tested

- A real phone, real fingers, real speakers.
- How hard the later levels feel to a person. The levels were set by rule, not by play.
