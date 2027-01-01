# Chain Pop: notes

## What it is

- A node-spawning bubble game. Lane asked for "more nodal spawning bubble games" on 2027-01-01 and picked this kind from four that Claude offered.
- File: `node-games/chain-pop.html`
- Live link: https://joshualanewilliamson617-sudo.github.io/AbstractFlowState-Apps/node-games/chain-pop.html

## How it plays

- You get one tap each try. The tap makes a ring.
- A node that touches a ring pops, makes its own ring, and spawns two small nodes that fly out.
- Pop enough nodes to clear the level. A failed try starts the same level again.
- Level n has 8 + 4n nodes (56 at most). The goal is 25% of them plus 4% a level (80% at most), rounded up.
- A pop scores 10 times its place in the chain. A small spawned node scores 5. Points are kept only when the level is cleared.
- Ring and node sizes follow the play area, so a phone is as hard as a wide screen.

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
- Level 1 shows "pop 4 of 12", matching the level rule. The rule was checked for levels 1 to 30.
- The "Popped x of y" line and the Score always matched the game's own count.
- The end panel (LEVEL CLEAR or TRY AGAIN) was right for the count every time, and its numbers matched.
- A second tap in the same try does nothing. A tap on the top bar does nothing.
- First build: level 1 could not be cleared in 8 good tries. The ring was made bigger and the goal lower; it then cleared in 1 try on desktop and 2 on a phone.
- 0 script errors. No sideways scroll. Every button is at least 44 px tall and on screen.

## Not tested

- A real phone, real fingers, real speakers.
- How hard the later levels feel to a person. The levels were set by rule, not by play.
