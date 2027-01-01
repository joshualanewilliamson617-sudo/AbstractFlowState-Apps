# Link the Nodes: notes

## What it is

- A node-spawning bubble game. Lane asked for "more nodal spawning bubble games" on 2027-01-01 and picked this kind from four that Claude offered.
- File: `node-games/link-the-nodes.html`
- Live link: https://joshualanewilliamson617-sudo.github.io/AbstractFlowState-Apps/node-games/link-the-nodes.html

## How it plays

- Nodes bubble up from the bottom. Press one and drag to another of the same colour to link them. Keep dragging to add more. Drag back to undo one.
- Let go to pop the link. A link of n scores n times n times 5 (2 gives 20, 3 gives 45, 4 gives 80).
- Each colour has its own count of dots (1 blue, 2 pink, 3 green, 4 gold), so colour is not the only clue.
- The next node must be inside the faint circle.
- A node that floats off the top costs a life. 5 lives.
- The level goes up every 18 seconds: nodes rise faster and spawn more often. 2 colours at level 1, 3 from level 2, 4 from level 4.

## Shared by all four node games

- One file, no outside parts. Works by touch and by mouse.
- Top bar: Score, Best, Level (and Lives where the game has them), Sound, Help, New.
- Sound: the same bubble with an echo as 3D Node Matrix. Inside 3D Node Matrix the game follows that page's Sound, Volume and Echo settings.
- Saved on the device under `node_games_v1`: the best score of each game and the sound switch. Damaged saved data goes back to zero.
- Nodes spawn with a bubble ring and a soft bubble sound.
- Test hook: `window.__G` (read-only state, plus a few helpers used only by the tests).
- Also a tab in `3D-Node-Matrix.html`. After a change to this file, run `python docs/fleet/history/3d-node-matrix/build/build.py` so that page gets it.

## Tested (2027-01-01, Edge, no window, at 1300 by 900 and a true 390 by 800 phone frame)

- Start, Help, Sound, New.
- A link of 3 showed "let go to pop for 45" and scored 45. The help text matches the scoring rule.
- A node of another colour is not added. A node too far away is not added. Dragging back undoes one.
- A node off the top took one life and the Lives number matched.
- New nodes come from the bottom and rise. Dot counts match colours.
- Game over text matched the score, best and level. Play again resets.
- 0 script errors. No sideways scroll. Every button is at least 44 px tall and on screen.

## Not tested

- A real phone, real fingers, real speakers.
- How hard the later levels feel to a person. The levels were set by rule, not by play.
