# Number Pop: notes

## What it is

- A node-spawning bubble game. Lane asked for "more nodal spawning bubble games" on 2027-01-01 and picked this kind from four that Claude offered.
- File: `node-games/number-pop.html`
- Live link: https://joshualanewilliamson617-sudo.github.io/AbstractFlowState-Apps/node-games/number-pop.html

## How it plays

- Numbered bubbles spawn. A rule is shown at the top. Tap each bubble that fits.
- Rules: multiples of a number, even, odd, bigger than, smaller than, square numbers, lowest to highest, primes. Harder rules come in at later levels.
- A right pop scores 10. Clearing the round gives 2 points for each second left.
- A wrong tap costs a life and the game says why ("15 is odd", "9 is not prime: it divides by 3").
- If time runs out you lose a life. 3 lives.
- Each round has 3 to 6 bubbles that fit. The level goes up every 2 rounds: bigger numbers, more bubbles, less time.

## Shared by all four node games

- One file, no outside parts. Works by touch and by mouse.
- Top bar: Score, Best, Level (and Lives where the game has them), Sound, Help, New.
- Sound: the same bubble with an echo as 3D Node Matrix. Inside 3D Node Matrix the game follows that page's Sound, Volume and Echo settings.
- Saved on the device under `node_games_v1`: the best score of each game and the sound switch. Damaged saved data goes back to zero.
- Nodes spawn with a bubble ring and a soft bubble sound.
- Test hook: `window.__G` (read-only state, plus a few helpers used only by the tests).
- Also a tab in `3D-Node-Matrix.html`. After a change to this file, run `python docs/fleet/history/3d-node-matrix/build/build.py` so that page gets it.

## Tested (2027-01-01, Edge, no window, at 1300 by 900 and a true 390 by 800 phone frame)

- Maths check, apart from the screen: 8,000 rounds across levels 1 to 20. Every "fits the rule" answer was checked against separate maths. 0 wrong. Every "why" message was true. Every round had 3 to 6 right bubbles and no repeated number.
- Primes and square numbers were checked for 1 to 99.
- Play: a right tap gave 10 and removed the bubble; a wrong tap took a life and showed a true reason; the bonus matched the seconds left; the level followed the round count.
- Time running out took a life and showed the right count. Game over text matched.
- First build: a fault in the sound code stopped a round from ending after a bonus had been added. Fixed, and the sound code now guards against it in all four games.
- 0 script errors. No sideways scroll. Every button is at least 44 px tall and on screen.

## Not tested

- A real phone, real fingers, real speakers.
- How hard the later levels feel to a person. The levels were set by rule, not by play.
