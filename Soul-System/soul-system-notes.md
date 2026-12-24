# Soul System notes

Read this first. Update it after every session.

## What the app is

Soul System is one HTML file: `Soul-System/index.html`, plus planet pictures in `Soul-System/textures/`.
It is a 3D solar system and galaxy that runs in a phone or desktop browser. It uses three.js r128 from the web.

What it does:
- The Sun, planets, moons, dwarf planets and the asteroid belt at real distances and real positions for any date.
- Tap a planet or moon to fly to it. Tap again to back out. The zoom lock keeps you on it.
- The pentagon trail and "You were here" marker, Return point, free flight, Disorient and the Sun compass.
- The Grand tour with its film camera, Hide button and narrator.
- 26 spacecraft with instruments, signature pictures, a photo gallery, a picture viewer, Explore by data and Credits.
- Mission planner, Light travel, Stand here, and narration on every card.
- Zoom out past the planets and the Milky Way appears. The Sun's path and wave, Sagittarius A*, 6 nearby black holes, 7 planet systems, Andromeda, and the Andromeda collision.
- The Ask bar. It only answers inside claude.ai. Lane said on 2026-12-23: leave it exactly as it is, on the GitHub page too.

## Things to always keep

- Real distances and real planet positions. No squeezed layout.
- The zoom lock (`setFollowing`, `follow`), the pentagon trail (`buildPath`) and the 24 px swipe-back edge (`EDGE_PX`).
- Never remove a feature or a button.
- Say "the mind", never "the brain".

## How the galaxy code is laid out

- Two 3D scenes share one camera. `scene` is the solar system (1000 units per AU). `gScene` is the galaxy, in light-years.
- The swap happens at about 150 AU of zoom (`GAL_IN`, `GAL_EXIT`).
- The place you are looking at is always kept at the middle of the galaxy scene, so numbers stay sharp (`gFocus`, `site`).
- A place you can fly to is a "site": `{id, name, at(), fly(), back(), card()}` in `SITES`. Buttons with `data-go="<id>"` fly there.
- Labels are made with `gLabel`. Taps are handled by `galPick` and `tapSite`.
- `galStep` runs every frame in galaxy view. The galaxy clock is `galYears`, `galSpeed`, `galDir`, `galPaused`.

## Galaxy views build (started 2026-12-23)

### Part 1. Giant black hole at the galaxy center (done)

- `makeBH` builds a black hole model in units of its own event-horizon radius.
- Sagittarius A* is one model, in its own holder (`SGR.hold`), shown at every zoom.
- `sgrUpdate` sets its size every frame. Up close the size is true (times 1). From far away its disk is never drawn smaller than a set angle on screen (`floor`), about 7% of your distance from it when the galaxy is in view.
- `bhBoost(trueAngle, floor)` blends the two smoothly. That is why there is no jump when zooming.
- `bhInView(dist)` keeps far black holes small while you look at something tiny a long way from them.
- The 6 nearby black holes use the same idea in `nbhUpdate`, with a smaller floor (3% at most).
- `SGR.boost` is how many times bigger than real it is drawn. The galaxy card shows it live.
- A black hole can be tapped on its body: `galPick` checks `SGR.px` and each nearby hole's `px`.
- The photon ring widens when the hole is small on screen (`autoRing`), so it stays at least about a pixel wide.

### Part 2. Ride-along view (done)

- Code: the block "Ride along" just above "The Andromeda–Milky Way collision". State is the `ride` object, declared next to `gSky`.
- `rideStart()` saves where you were, builds the planet dots (`rideBuild`), glides to `rideDir(mode)` at `rideDist()` and sets the zoom limits. `rideStop(quiet)` restores limits and auto-turn, frees the dots (`rideFree`) and glides back unless `quiet`.
- `rideStep(dt)` runs at the end of `galStep`. It turns the camera about galactic north by the change in the Sun's lap angle, and places the planet dots with `helio()` at `dayNow() + ride.days`.
- The planets run at `RIDE_DAYS` = 61 days a second, in the clock's direction, paused when the clock is paused. "Today" sets them back to today.
- While `ride.on`, `galSwitch` does nothing, so zooming close never drops into the solar scene. `glideTo` ends the ride for any trip that is not the ride's own (`ride.own`). `leaveGalaxy` and `colStart` end it too.
- `ride.k` eases 0 to 1 and dims the sky photo by up to 75% and brightens the orbit lines.
- The sky photo (`gSky`) now turns about galactic north by the Sun's lap angle, in every galaxy view.
- Buttons: `gRide` (view row), `rideAhead`, `rideSide`, `rideOut` (in `#rideBox`), `pillRide` (shown only when riding with the card hidden).

### Part 3. Everything moving (done)

- Code: the block "Everything moving" just above "The Andromeda–Milky Way collision". State is the `all` object; the view's focus is `ALL_SITE` (the galactic center). Both are declared next to `ride`.
- `ALL_SITE` is not in `SITES` and has no card or label. `glideTo` shows the main galaxy card for it, not a site page.
- `allStart()` builds the pieces (`allBuild`) and glides to `allDir()` at `allDist()` (125,000 light-years upright, 85,000 on a wide screen). `allStop(quiet)` frees them (`allFree`) and glides back to the whole-galaxy view unless `quiet`.
- `allStep()` runs at the end of `galStep`. For each planet it fills a 421-point line: where the Sun was at each past moment (`sunLocal`) plus the planet's place on its circle then.
- Exaggeration, all in three lines at the top of the block: drawn orbit radius `ALL_R(a)` = 1,580 light-years times the square root of the real radius in AU (Earth: 100 million times real, outer planets squeezed in); one drawn lap `ALL_P(days)` = 3 million years times the square root of the real period in years; each line covers the planet's last 5 drawn laps, 80 million years at most.
- `glideTo` ends the view for any trip to a place that is not the view's own (`all.own`). `leaveGalaxy` and `colStart` end it too (`colStart` also puts the focus back on the Sun).
- `nbhUpdate` draws the nearby black holes at 0.4 of their usual far size while `all.on`.
- Buttons: `gAll` (view row), `allOut` (in `#allBox`), `pillAll` (shown only when in the view with the card hidden).

## How to test on this laptop (4 GB of RAM)

- Install nothing. One Edge no-window run at a time.
- `python docs/fleet/tools/fleet_check.py Soul-System/index.html` checks tags, ids and script syntax.
- For a real run, a test copy of the page is opened in Edge's no-window mode with `--virtual-time-budget`. About 14 seconds of app time takes 3 to 5 minutes.
- In that mode time only moves when a timer is waiting, so test steps must wait with `setTimeout`, then let two frames draw.
- A glide can be finished at once in a test by setting `glide.dur = 1`.
- Pictures of the 3D view are taken with `renderAll()` then `renderer.domElement.toDataURL()`.
- Edge's no-window mode cannot go narrower than 492 px. For a true 390 px phone, load the page in an iframe.

## Sources

Sources for the gas clouds will be listed here in Part 4.

## What is left

- Part 4: gas clouds and the Pillars of Creation.
- Part 5: intro walkthrough and section tutorials.
- Part 6: CSS update, after Lane says what look he wants.
