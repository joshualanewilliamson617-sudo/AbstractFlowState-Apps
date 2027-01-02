# Cube center lines (merged): notes

- **File:** `tools/cube-center-lines-merged.html`
- **Made from:** Cube center lines, Ladder count, Ring Stack and the Rhythm part of Analyzer. Those four apps are not changed and stay where they are. Untouched copies are in `docs/fleet/history/cube-center-lines-merged/original/`.
- **Built:** in Claude Duet, January 1, 2027, at Lane's request. Filed 2027-01-02.
- **Live link:** https://joshualanewilliamson617-sudo.github.io/AbstractFlowState-Apps/tools/cube-center-lines-merged.html
- **Home page:** Tools, and Merge projects

## What it is

Cube center lines is the app: it opens the same, with the same tool bar and tools. Two buttons in its top strip open the rest.

- **Ladder count** opens the ladders, standing in the grid around its center, which is absolute 0.
  - **Ladders in the grid:** a round dial compass in the ladder's color and many ladders at once. Each has a length, a turn, a tilt, a direction and three times: time to set, time it plays, time it plays back. It plays back faster than it plays. Setting one ladder can start the next. Projections can be saved and played again.
  - **Runs:** a ladder runs a set number of times, 10 to start, up to 200. Each run can have its own times.
  - **Single ladder:** Ladder count as it was.
  - **Rhythm:** each run that comes back to 0 saves its three times. They draw slowly as three pixel lines: red for set, green for play, blue for playback. The readout comes when the whole group is in. Analyzer's 3D layers, saved lines, landings and correlation grid are here too, and rhythms can still be typed by hand.
- **Ring Stack** opens the whole Ring Stack app in its own frame.
- **Back to Cube center lines** or the Escape key closes either one.

## Waiting on Lane's answer (each is easy to change)

- One square in Rhythm is 0.1 second (there is a box for it).
- Each run is one square longer than the run before, so the 10 numbers differ.
- A recorded line stops after its last number.
- Every rung counts as 1, and one count is as long as one notch.
- What is saved after each setting is the end of the ladder that was set.
- Lane said the three-number readout also hits another part, and that he will say which later. Nothing is built for it.

## What it loads, saves and needs

- Loads Google fonts, and three.js from cdnjs only when 3D layers is opened.
- Saves in this browser only, under its own names: `cubeMerged.nodes.v1`, `cubeMerged.toolbar.v1`, `cubeMerged.ringStack.current.v1`, `cubeMerged.ringStack.saved.v1`, `ladderMerge.current.v1`, `ladderMerge.saved.v1`, `ladderMerge.rhythms.v1`.
- The first time it opens it starts from the nodes saved in Cube center lines and the stacks saved in Ring Stack. It never writes to what those apps saved, and never reads or writes Analyzer's rhythms.

## How to change it

Change the files in `docs/fleet/history/cube-center-lines-merged/build/`, then run `python docs/fleet/history/cube-center-lines-merged/build/build.py tools/cube-center-lines-merged.html`. Every change made to the four apps' code is listed in `build.py`. Never edit the built page by hand.

## Checks

- 2027-01-02: simulated page with a controlled clock. Same pictures, saves and words as the original Cube center lines for the same steps (73 checks), 168 Ladder count pictures the same, 637 Rhythm pictures and texts the same as Analyzer, Ring Stack 21 checks, ladders 57, recording 66, 3D layers 5. 0 script errors.
- Not tried on a real phone.
