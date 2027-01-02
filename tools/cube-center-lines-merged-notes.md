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

## Filing system (added 2027-01-02, Lane's request)

Lane's words: "the filing system would be a savable data entry for a metric catigory of rythem system in cube center lines i want the play model that starts timing and measuring to record the three random read outs of the timing of the absolute number then the time it takes to move to absolute 0 and the lingth as well these numbers will be saved in the filing system for them to go into rythem as a red blue green line you pick witch gets witch the lines will document a 10 minut run and give seperate files on each readout". Then: "steps are recorded in a up down up down up motion so it counts those numbers it steps those directions", "in the grid in rythem it steps a line in the cube grid in any direction in any path and it creates it itself", and "random always a 5 step in directional path".

What was built:

- **Where:** Rhythm, in a new panel named Filing system. The ladders panel also has a "Start the run to file" button.
- **The run to file:** plays every ladder that has a timer, over and over, for the minutes in the box (10 to start, 0.1 to 120). Reset stops it early, and what was filed stays.
- **Three readouts for every step:** the time to the number, the time back to 0, and the length.
- **Three lines in Rhythm:** one for each readout. Three menus pick which one is red, green or blue. To start: time to the number is red, time back to 0 is blue, length is green.
- **Up, down, up, down, up:** the lines step that way, five steps to a path, then the next five.
- **In the cube grid:** each step is drawn from absolute 0 as a line as long as the ladder, aimed a random way the app picks (a turn and a tilt). Five steps make a path, then a new path starts at 0. The path being made is dark and the ones before it are faint.
- **Files:** each run to file has three files, one for each readout. Each has a Download file button (a .csv file with every step, its way up or down, its number, and its turn and tilt in the cube grid). Show in Rhythm puts its lines on the grid. Delete these 3 files asks first.
- **Saved:** in this browser, with the rest of Rhythm, under `ladderMerge.rhythms.v1`. Nothing new is sent anywhere.
- **Nothing removed:** Play ladders still records set, play and playback times as before.

Readings that are Claude's, not Lane's words (each is easy to change):

- "You pick which gets which" is built as three menus Lane can change.
- "Random" is the way each step goes in the cube grid. The times and the length are the ones set on the ladder.
- After five steps a new path starts from absolute 0.
- One square of a length line is 1 count (there is a box for it). A step is never drawn longer than 10,000 squares.
- A run to file holds at most 5,000 steps.
- "Separate files" is three files for each run, one for each readout, not one file for each step.

## Ring Stack: the number button travels during a countdown (added 2027-01-02, Lane's request)

Lane's words: "for ring stack do the timer counot down as the number button going around the ring happens in a slow controled mannor of speed", and that it goes "inside cube center lines seperate from cube in the top menu".

- Only in the Ring Stack inside this app, which opens from the Ring Stack button in the top strip. The Ring Stack app on its own is not changed.
- On a ring set to Timer or Countdown, the number button goes once round its ring while the time runs down, at one steady speed set by the clock. It starts at the ring's anchor and is back there when the time is up. A paused timer holds its place.
- Spin, Watch and Stopwatch rings are as before. Dragging a number button still sets where it starts.
- Claude's reading: "slow controlled speed" is one lap over the whole time.
- It is four small changes to Ring Stack's code, listed in `build.py`. The page before it is `steps/4-before-ring-stack-travel.html`.
- Tested 2027-01-02 in a windowless browser: a 60 second timer half way was at 195 degrees after 2.5 more seconds, 231 after 8.5 and 303 after 20.5, which is the right place each time; a countdown came back to its anchor at zero; a ready timer, a spinning ring and a stopwatch did not move. 0 script errors.

## What it loads, saves and needs

- Loads Google fonts, and three.js from cdnjs only when 3D layers is opened.
- Saves in this browser only, under its own names: `cubeMerged.nodes.v1`, `cubeMerged.toolbar.v1`, `cubeMerged.ringStack.current.v1`, `cubeMerged.ringStack.saved.v1`, `ladderMerge.current.v1`, `ladderMerge.saved.v1`, `ladderMerge.rhythms.v1`.
- The first time it opens it starts from the nodes saved in Cube center lines and the stacks saved in Ring Stack. It never writes to what those apps saved, and never reads or writes Analyzer's rhythms.

## How to change it

Change the files in `docs/fleet/history/cube-center-lines-merged/build/`, then run `python docs/fleet/history/cube-center-lines-merged/build/build.py tools/cube-center-lines-merged.html`. Every change made to the four apps' code is listed in `build.py`. Never edit the built page by hand.

## Checks

- 2027-01-02: simulated page with a controlled clock. Same pictures, saves and words as the original Cube center lines for the same steps (73 checks), 168 Ladder count pictures the same, 637 Rhythm pictures and texts the same as Analyzer, Ring Stack 21 checks, ladders 57, recording 66, 3D layers 5. 0 script errors.
- 2027-01-02, filing system: windowless browser with a stepped clock, at 1300x900 and in a true 390x800 phone frame. A run to file filed all its steps; the three readouts, the up and down steps, the colour menus, the three files and their downloads, Show, Delete, stopping early, saving, damaged saved data and the old Play all checked. 0 script errors, no sideways scroll. Not timed against a real clock.
- Not tried on a real phone.
