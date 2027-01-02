# 3D Bio Cell: notes

## What it is

- One page that holds two science apps: Bio Lab (biology for grades 1 to 12) and 3D Lab Works (a first-person 3D science lab game).
- Lane asked on 2026-12-31 to merge them together, right after the Math Pro merge.
- Lane named it 3D Bio Cell on 2027-01-02. Before that it had Claude's working name, "Bio Lab + 3D Lab Works". The file name did not change, so old links still work.
- Live link: https://joshualanewilliamson617-sudo.github.io/AbstractFlowState-Apps/Bio-Lab-3D-Lab-Works.html

## How it was merged, and why

- Each app runs whole, in its own frame, inside one page, the same way as Math Pro. Nothing was removed from either app.
- The two apps' own files (`learning-apps/bio-lab.html`, `learning-apps/3d-lab-works.html`) are not changed. They are still on the home page on their own.
- The page adds:
  - Two tabs: Bio Lab and 3D Lab Works.
  - A link line under the tabs (beside them on a phone held sideways).
    - On a Bio Lab grade, it names the closest place in 3D Lab Works, with a button that opens 3D Lab Works.
    - In 3D Lab Works, when a matching bench is open, it lists the Bio Lab grades that go with it. Tap one to open that grade.
    - In 3D Lab Works with no matching bench open, it reminds you where to go for your Bio Lab grade.
- Only the app on show is running. The other one is hidden, and an app is not loaded until its tab is first opened. This goes easy on memory.
- The page remembers which tab was open.
- If you leave the Bio Lab tab while a lesson is being read aloud, the lesson screen is opened again so the voice stops. It does not keep talking over the game.
- There is no "Both side by side" view (Math Pro has one). 3D Lab Works is a walk-around game that needs the whole screen and the keyboard.

## The matches (Claude's choice, Lane can change them)

- Grade 1, What plants need -> the field: collect leaves from the trees
- Grade 2, Life cycles -> the field: catch insects with the Net
- Grade 3, Flowers and seeds -> the field: collect flowers
- Grade 4, Food chains -> the Water quality bench
- Grade 5, Decomposers -> the Soil test bench
- Grade 6, Cells -> the Microscope
- Grade 7, Photosynthesis and respiration -> the Chromatography bench
- Grade 8, DNA and traits -> nothing matches yet (the line says so)
- Grade 9, Osmosis and membranes -> the Balance
- Grade 10, Enzymes -> the Reactions bench
- Grade 11, Microbes -> the Microscope
- Grade 12, Ecosystems and populations -> the Water quality bench and the Soil test bench
- Going the other way: Microscope -> grades 6 and 11; Balance -> 9; Water quality -> 4 and 12; Soil test -> 5 and 12; Chromatography -> 7; Reactions -> 10; the Magnifier in the field -> 1, 2 and 3.
- The matches are three lists near the top of the script in `shell.html`: PLACE, BENCH and TOPIC.

## Things to know

- Progress is shared with the stand-alone pages, because both save under the same names (`biolab.v1` and `3dlabworks.v1`). The tab is saved as `bioLab3dLabWorks.view`.
- 3D Lab Works opens its benches job by job. The link line may point to a bench that is still locked in your game. The game's own message says which job opens it.
- The link button opens the 3D Lab Works tab. It does not walk you to the bench.
- Both apps load the three.js 3D library from cdnjs, as they do on their own. With no connection the 3D parts do not start (each app shows its own message).
- Bio Lab's four special voices still only work inside Claude chat (see `learning-apps/bio-lab-notes.md`). Not changed.
- Built by `docs/fleet/history/bio-lab-3d-lab-works/build/build.py`. Never edit the page by hand. Run the build again after a change to either app.
- How the page knows where you are: a small script is added to each copy inside this page. It only reads the app's state a few times a second (the grade in Bio Lab, the open panel's title in 3D Lab Works). No function of either app is changed.

## Tested (2026-12-31, headless Edge, 0 script errors in every run)

- Desktop, 1300x900:
  - Bio Lab starts; 3D Lab Works is not loaded until its tab is opened, then it starts with its 3D view.
  - All 12 grades give the right link line. Grade 8 says nothing matches.
  - Ten panel titles checked: the seven matching ones list the right grades; pH bench, Sink and Mission board list none.
  - The real Microscope bench, opened through the game's own code, shows grades 6 and 11. Tapping Grade 11 opens Bio Lab on grade 11.
  - Leaving the Bio Lab tab: nothing happens when it is quiet; the lesson screen is opened again when a voice is marked as speaking.
  - The open tab is remembered after a reload, and only that app is loaded.
- Phone upright, a true 390x800 frame: tabs, link line and drop menu fit, at least 40 px tall, no sideways scroll. The bar and link line take 145 to 195 px; the app gets 605 to 655 px. The jump from a bench to a grade works through the drop menu.
- Phone sideways, a true 844x390 frame: the name is hidden and the tabs and link line share one row of 53 px; the app gets 337 px. Jumps work.
- Three pictures were looked at: sideways in 3D Lab Works with the Microscope open, upright in Bio Lab, sideways in Bio Lab.

## Not checked

- A real phone with real fingers. On a real phone held upright, 3D Lab Works turns its own view sideways; the test browser does not count as a touch device, so that was not seen inside this page.
- Real speech. The test browser has no voice; the "stop when you leave" step was tested by marking a voice as speaking.
- Playing 3D Lab Works through its jobs inside this page.

## Seen, not changed

- On a phone held sideways, Bio Lab's own caption bar covers much of its screen. It does the same on its own page; here it has 53 px less height.
