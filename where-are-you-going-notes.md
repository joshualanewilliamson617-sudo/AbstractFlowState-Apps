# Where are you going?: notes

- **File:** `where-are-you-going.html`
- **Live link:** https://joshualanewilliamson617-sudo.github.io/AbstractFlowState-Apps/where-are-you-going.html
- **Home page:** Science & math.
- **Made:** 2027-01-01, at Lane's request. The name comes from the words on the loading screen; Lane has not picked a name yet.
- **History:** `docs/fleet/history/where-are-you-going/` (change log and the build files).

## What it is

One page that holds four of Lane's apps and a Math tab:

- **Loading screen:** the Teleport as Reprojection animation plays one jump, with the plain words "Where are you going?".
- **Then the Math tab opens** with the math of that jump.
- **Bottom menu:** Math, Teleport, Number Field Volume, White Hole, SOS Beacon. Lane plans to add more.

## The Math tab

For the latest jump, in tile edges (one side of a floor tile is 1):

1. **Direct movement to the location:** start A, end B, the move B − A, the straight-line distance, the direction.
2. **Length of the set movement:** the three legs the body always takes (up 8.10, across inside the lattice with a rise of 1.60 in the middle, down 8.10), the total, how many times longer than the straight line, the time and mean speed. A side-view drawing to scale.
3. **The point in each of the three parts:** the floor (place, five-number address, fat or thin tile), the lattice (point reached, nearest cube), the joining lines (nearest foot). Also how an address becomes a place, the change of address in steps, and the rule that joins a cube corner to the floor.

"Teleport again" makes a new jump and the numbers follow it. All numbers come from the Teleport app itself; none are made up.

## How it is built, for the next session

- **Never edit `where-are-you-going.html` by hand.** Run `python docs/fleet/history/where-are-you-going/build/build.py`.
- The script reads the four apps' own files, stores each whole inside `build/shell.html`, and each runs in its own frame. The four apps' own pages are not changed by the build.
- Teleport's copy gets `build/bridge-teleport.js`, which reports each jump and starts one when asked.
- **After any change to one of the four apps, run the build again.**
- **To add an app:** one more name in `TABS`, one frame, one button and one source block in `shell.html`, and one entry in `APPS` in `build.py`.
- The build stops if an app has a plain "#..." link, because inside a frame that loads this page again (see Lessons in CLAUDE-SYNC.md).
- A frame is only loaded the first time its tab is opened.
- Saved data is shared with each app's own page on the same device.

## Check (2027-01-01)

- Cloud browser at 1440, 820 and 390 px wide: the loading words show over the animation, the menu is hidden until the jump lands, the Math tab opens by itself, all five tabs open their app, one menu only, no sideways scroll, 0 script errors.
- The distance, the length across and the total were worked out again by the test from A and B and match what the page shows. The address-to-corner sum matches too.
- Not tried on a real phone or tablet. SOS Beacon's GPS, flash and sound were not tried inside the frame on a real phone.

## 2027-01-01, later

- Rebuilt: White Hole and Number Field Volume have a clear Hide button on their controls, and SOS Beacon has Radar Green, sideways. The file is now about 1.2 MB.

## Added 2027-01-01 (Lane's request): the Updates menu and the base line

- Inside this page only, each app has a lime green **Updates** button with indigo lettering.
  - White Hole and Number Field Volume: it sits beside the button that hides the controls, and beside the Controls button when they are hidden.
  - Teleport and SOS Beacon have no controls button, so it sits in the top right corner.
- The menu lists that app's versions: **Base line** first, then each update. Picking one opens that whole version.
- The page opens each app at its newest version.
- **The base line never changes.** It is each app as it stood on 2027-01-01, kept in `docs/fleet/history/where-are-you-going/versions/<App>/base.html`.
- The apps' own files and pages are not changed by this. The button is added by the build, only inside this page.

### How to add an update (for the next session)

1. Copy the app's newest version in `versions/<App>/` to a new file, for example `update-1.html`, and make the changes there. Never edit `base.html`.
2. Add one line for it at the end of that app's list in `versions/versions.json` (id, name, date, file, note).
3. Rebuild: `python docs/fleet/history/where-are-you-going/build/build.py`.
4. Every version is carried whole inside the page, so each new SOS Beacon version adds about 1 MB.

## Added 2027-01-01 (Lane's request): the Back button

- **Back** is the first button in the bottom menu.
- It goes back one step through the tabs you opened, in the order you opened them.
- At the first step it is greyed out. Pressing the tab you are already on does not add a step.
- Going back does not load an app again. It is shown as you left it.
- It lives in `build/shell.html` (the `trail` list and `go()`).

## Added 2027-01-01 (Lane's request): SOS Beacon, Update 1

- The first update on the base line. SOS Beacon's Updates menu now lists **Base line** and **Update 1**. The page opens Update 1.
- Update 1 is SOS Beacon with the newer Radar Green: six layers from other frequencies, and the Signals sheet (microphone and camera).
- The SOS Beacon frame is now allowed the microphone and camera.
- The page is now about 2.3 MB, because it carries both SOS Beacon versions.

## Added 2027-01-02 (Lane's request): SOS Beacon, Update 2

- SOS Beacon's Updates menu now lists **Base line**, **Update 1** and **Update 2**. The page opens Update 2.
- Update 2 is SOS Beacon with Radar Green's Layers pop-up menu.
- The page is now about 3.4 MB, because it carries three SOS Beacon versions.

## Added 2027-01-02, later (Lane's request): SOS Beacon, Update 3

- SOS Beacon's Updates menu now lists Base line and Updates 1, 2 and 3. The page opens Update 3.
- Update 3 is SOS Beacon with Radar Green's aircraft switch.
- The page is now about 4.5 MB, because it carries four SOS Beacon versions at about 1 MB each.
