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

### Part 4. Gas clouds (done)

- Code: the block "Gas clouds" just above "Ride along". The list is `NEB`. Each entry has its facts, its photo ids (`pics`, `pairs`), its narration text (`say`) and a `build(B)` function that makes its 3D model.
- Each cloud is a site like the black holes: `at`, `fly`, `back`, `card`, and it is added to `SITES`. Its narration is added to the narration list as `site:<id>`.
- `buildNeb(s)` makes the light part that is always there: a holder group, a pink glow dot and the label. `nebModel(s)` makes the heavy part (2 to 3 sets of soft dots and up to 26 haze sprites). `nebFree(s)` removes it.
- `nebUpdate()` runs at the end of `galStep`. It places each cloud, builds its model when the cloud is more than 40 pixels wide on screen (or you have flown to it), and frees it below 25 pixels. `leaveGalaxy` frees them all.
- A model is drawn in light-years in its own frame: z points back at the Sun, y is up on screen when you arrive.
- `B.dust` is dark dust (normal blending), `B.glow` and `B.light` are glowing gas and stars (additive), `B.haze` is a big soft sprite. Every dot is `x, y, z, size, red, green, blue, strength`.
- The dot shader (`nebMat`) sizes dots in light-years and fades dots smaller than a pixel.
- Photos: the card uses `thumbHTML(id, 'neb:<id>')`; `setList` knows the `neb:` key, so the viewer steps through that cloud's pictures and pairs.
- The light-time line is `nebLight(ly)`. The older `lightBanner` is not used for clouds, because its "Ice Age" wording is wrong for 6,500 years.

### Part 5. Intro walkthrough and tutorials (done)

- Code: the block "Intro walkthrough and section tutorials" at the very end of the script. State is the `tut` object. The tutorials are the `TUTS` list: `intro`, `tour`, `solar`, `galaxy`, `collide`.
- A step is `{t: title, x: text, sel: the button (a selector or a function), prep: a function that gets the app to the right place, preview: true to show the example tour card}`.
- `prep` functions (`tutConsole`, `tutSolar`, `tutGal`, `tutCol`) are safe to call again and again. They return true once the app is there. Until then the card shows "One moment: getting there…".
- `tutPlace()` runs 4 times a second while a tutorial is open. It runs the step's `prep`, scrolls the button into sight, puts `#tutRing` on it and places `#tutTip` on the side with room. If no side fits the whole card, the card is squeezed into the roomiest side and scrolls inside.
- `#tutShield` is a see-through layer that takes the taps while a tutorial is open.
- `tutStart(id)` refuses while `tour.on`; `startTour()` calls `tutClose()`; `tutPlace()` also closes if the tour is on.
- `tutPreview(on)` shows and restores the tour card for the guided tour tutorial.
- First visit: saved-setting key `ss-intro-v1` (read and written inside try/catch).
- To add a step, add one line to the right list in `TUTS`. Point `sel` at the real button's id.
- The controls card (`#console`) now has a max height and scrolls on short screens.
- Testing tip: the intro opens by itself in a fresh browser profile, so tests call `tutClose()` first.

### Part 6. Look update: bolder and brighter (done)

- All of it is one block at the end of the `<style>`, starting with the comment "Look update (2026-12-23)". It only overrides colours, glows and title sizes. To go back to the old look, delete that block.
- The colours are the `--gold`, `--ink`, `--dim`, `--line`, `--panel`, `--level`, `--ret` and `--glow` names at the top of the block.

## How to test on this laptop (4 GB of RAM)

- Install nothing. One Edge no-window run at a time.
- `python docs/fleet/tools/fleet_check.py Soul-System/index.html` checks tags, ids and script syntax.
- For a real run, a test copy of the page is opened in Edge's no-window mode with `--virtual-time-budget`. About 14 seconds of app time takes 3 to 5 minutes.
- In that mode time only moves when a timer is waiting, so test steps must wait with `setTimeout`, then let two frames draw.
- A glide can be finished at once in a test by setting `glide.dur = 1`.
- Pictures of the 3D view are taken with `renderAll()` then `renderer.domElement.toDataURL()`.
- Edge's no-window mode cannot go narrower than 492 px. For a true 390 px phone, load the page in an iframe.

## Sources

Checked on 2026-12-23. Nothing here is guessed. Where NASA's own pages differ, both numbers are given and the card says which is used.

**Pillars of Creation and the Eagle Nebula (M16)**
- Position (RA 18:18:48.17, Dec -13:48:26.03), distance 6,500 light-years, constellation Serpens: NASA, "Pillars of Creation (NIRCam and MIRI Composite Image)", https://science.nasa.gov/asset/webb/pillars-of-creation-nircam-and-miri-composite-image/
- "Roughly 4 to 5 light-years tall", the nebula "spans 70 by 55 light-years", found in 1745 by Jean-Philippe Loys de Chéseaux, distance given as 7,000 light-years: NASA, "Messier 16 (The Eagle Nebula)", https://science.nasa.gov/mission/hubble/science/explore-the-night-sky/hubble-messier-catalog/messier-16
- Tallest pillar "about 4 light-years long", columns of cool hydrogen gas and dust, worn away by ultraviolet light, distance 6,500 light-years: HubbleSite, "Gas Pillars in the Eagle Nebula (M16)", https://hubblesite.org/contents/media/images/1995/44/351-Image.html
- The pillars are in the southern part of the nebula; eroded by winds and ultraviolet light of hot young stars: Chandra, "The Eagle Nebula in 3D", https://chandra.si.edu/deadstar/pillars.html
- Used: 6,500 light-years (the number on the Hubble and Webb picture pages).

**Cosmic Cliffs (NGC 3324, Carina Nebula)**
- Position (RA 10:36:59.0, Dec -58:37:00), distance 7,600 light-years, constellation Carina, picture about 16 light-years across: NASA, "Cosmic Cliffs in the Carina Nebula (NIRCam Image)", https://science.nasa.gov/asset/webb/cosmic-cliffs-in-the-carina-nebula-nircam-image/
- Tallest peaks "about 7 light-years high", edge of a giant gas cavity, carved by ultraviolet light and winds from massive hot young stars above, first catalogued by James Dunlop in 1826, north-west corner of the Carina Nebula: NASA, "NASA's Webb Reveals Cosmic Cliffs, Glittering Landscape of Star Birth", https://science.nasa.gov/missions/webb/nasas-webb-reveals-cosmic-cliffs-glittering-landscape-of-star-birth

**Southern Ring Nebula (NGC 3132)**
- "Approximately 2,500 light-years away", two stars in a tight orbit, the dimmer star cloaked in dust, seen almost face-on, "two bowls placed together at the bottom": NASA, "NASA's Webb Captures Dying Star's Final 'Performance' in Fine Detail", https://science.nasa.gov/universe/nebulae/nasas-webb-captures-dying-stars-final-performance-in-fine-detail/
- Position (RA 10h 06m 58.54s, Dec -40° 26' 00"), constellation Vela, "nearly half a light year in diameter", gas moving at 9 miles per second, distance given as 2,000 light-years: NASA, "A Glowing Pool of Light: Planetary Nebula NGC 3132", https://science.nasa.gov/asset/hubble/a-glowing-pool-of-light-planetary-nebula-ngc-3132/
- Found by John Herschel in 1835, also called the Eight-Burst Nebula, a dying Sun-like star: NASA, "Caldwell 74", https://science.nasa.gov/mission/hubble/science/explore-the-night-sky/hubble-caldwell-catalog/caldwell-74/
- At least two more unseen stars helped shape it: NASA, "NASA's Webb Indicates Several Stars 'Stirred Up' Southern Ring Nebula", https://science.nasa.gov/missions/webb/nasas-webb-indicates-several-stars-stirred-up-southern-ring-nebula
- Used: 2,500 light-years (the newer Webb number). 9 miles is 14.5 km.

**Crab Nebula (M1)**
- Distance 6,500 light-years, "six-light-year-wide", supernova seen in 1054, constellation Taurus, pulses 30 times a second, electrons at nearly the speed of light make the blue glow: NASA, "Messier 1 (The Crab Nebula)", https://science.nasa.gov/mission/hubble/science/explore-the-night-sky/hubble-messier-catalog/messier-1/
- Position (RA 05h 34m 31.94s, Dec +22° 00' 52.2"), seen in the daytime for 23 days: NASA, "Crab Nebula", https://science.nasa.gov/asset/hubble/crab-nebula/
- Gas "expanding away from the explosion site at over 3 million miles per hour": NASA, "Peering into the Heart of the Crab Nebula", https://science.nasa.gov/asset/hubble/peering-into-the-heart-of-the-crab-nebula/
- Neutron star "about the same mass as the sun" in a sphere "only a few miles across": NASA, "Core of the Crab Nebula", https://science.nasa.gov/asset/hubble/core-of-the-crab-nebula/
- 3 million miles is 4.8 million km. Some Chandra pages give the distance as 6,000 light-years; 6,500 is used.

**Cassiopeia A**
- "About 11,000 light-years from Earth", "spans approximately 10 light-years", explosion seen "340 years ago from Earth's perspective", youngest known remnant from an exploding massive star in our galaxy: NASA, "Webb Reveals Never-Before-Seen Details in Cassiopeia A", https://science.nasa.gov/missions/webb/webb-reveals-never-before-seen-details-in-cassiopeia-a
- Position (RA 23h 23m 26.7s, Dec +58° 49' 03"): Chandra, "Cassiopeia A" photo album, https://chandra.harvard.edu/photo/2011/casa
- Shell of hot gas at "about 50 million degrees": Chandra, "Cassiopeia A Fact Sheet", https://www.chandra.harvard.edu/press/casfact.html
- A star "about 25 times as massive as the Sun": Chandra, "Wonders Within: Cassiopeia A", https://chandra.cfa.harvard.edu/resources/handouts/constellations/casa.html
- A neutron star at the center: NASA, APOD 2023 June 1, "Recycling Cassiopeia A", https://science.nasa.gov/image-article/apod-2023-june-1-recycling-cassiopeia-a/

**Not from a source (and the cards say so):** the 3D shapes. They are hand-made from the telescope pictures. The true layout in depth is not known exactly. The photos themselves and their credit lines were already in the app's gallery.

## What is left

- A real phone test by Lane of the new views, the tutorials and the new look.
