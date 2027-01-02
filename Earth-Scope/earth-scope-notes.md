# Earth Scope notes

Read this first in every Earth Scope session; update it at the end.

## State (2026-12-20)
- Completion build Sections 1 to 12 done on branch `claude-code/earth-scope-complete`, not pushed. Details: `docs/earth-scope-plan.md`.
- A new dataset needs a row in `SOURCES` (Settings, Sources screen). New colors go in `:root` only.
- Drawing is on demand: anything new that moves by itself must be added to `drawGap()`, or it shows at 4 frames a second.
- Recheck `NEXT` (Axial, Kilauea) before each release.
- Memory (2026-12-20, tablet crash fix): `SMALLMEM` is true on phones and tablets and picks smaller maps in `QUAL` and smaller caches. To drop a zoom picture, first point its uniform at `blankTex`, then call `freeTex`; a disposed texture still plugged into a uniform is loaded again and leaks. Picture caches are trimmed by `trimCache`.
- Tutorial (2026-12-20, Lane asked for it): `TUT_STEPS` holds the 12 steps. If a button it points at is renamed or removed, change that step's `hi`. Its card (#tutcard) is one more allowed exception to "no controls over the globe". First visit is remembered as `earthscope.tut` in the browser.

- Animals around the world (2027-01-02, Lane asked for it): the elephant button `#aniBtn`. State is in `ANI` (`lay` 0 panel, 1 spots, 2 full page, 3 tour), figures in the `AN_` lists just above the "glue" part of the script. All four layouts share `AN_VIEW`. Lane will say which layout to keep.
  - **No IUCN Red List figure, or anything worked out from one, may go in this repo** until IUCN gives written permission: no at-risk shares, threatened or assessed counts, threat percentages or species trends by group.
  - Living Planet Index: only its published world, system and region trends may be shown (CC BY-SA 4.0). Its data itself may not be used to make money.
  - Species counts are the Catalogue of Life Base list COL26 (Dec 4, 2026), accepted species minus those marked extinct. It covers about 80% to 85% of named living species. Fishes are four classes added together.
  - Sighting counts are GBIF facets read on Jan 1 and 2, 2027. They go out of date as records are added.
  - `aniView()` moves the picture beside the card with `camera.setViewOffset`; `anDist()` picks a distance where the whole Earth fits. `#anicard`, `#anitour`, the spots and `#aniboard` are allowed over the globe only while the button is on.

## Files
- `index.html`: the whole app. It's about 9 MB because the Earth day/night/seafloor pictures, the height map and the country borders are embedded in it as `IMG`, `BORDERS`, `VOLC`, `NOTABLE` and `TERRAIN` on lines ~176–181. Never open those lines whole.
- `terrain/`: Earth height tiles, pre-made from the AWS Terrain Tiles (s3.amazonaws.com):
  - `base.png`: ~9.8 km worldwide
  - `r/`: ~2.3 km regional chunks
  - `h/`: ~108 m "fine-detail places"
  - Heights are packed 16-bit: R = high byte, G = low byte, metres + 11000.
- `earth/` (added 2026-12-05): sharper Earth maps from NASA (assets.science.nasa.gov), downloaded once:
  - `day-8k.jpg`: Blue Marble NG, **December 2004**, with topography and bathymetry. Made from `world.topo.bathy.200412.3x21600x10800.jpg`, the same edition as the built-in 4k map.
  - `night-8k.jpg`: Black Marble 2016 (`BlackMarble_2016_3km.jpg`).
  - The built-in 4k maps inside index.html stay: Phone uses them, and they're the fallback if a file fails to load.
- `drift/` (added 2026-12-05): continental drift data from the GPlates Web Service (gws.gplates.org), plate model **MERDITH2021**, downloaded once:
  - `plates.png`: 360×180, 1° cells, plate index = R*256+G (1-based into `pids`; 0 = not continent).
    - A cell counts as continent if its highest point is above −200 m.
    - Removed: isolated volcanic islands (mostly deep ocean around them) and Iceland, both too young for old maps.
  - `rotations.json`: `{times 0..250 step 5, pids, euler[t][plate] = [pole lon, pole lat, angle°]}`.
    - Rotating today's point about that pole gives its position then.
    - Checked against GPlates' own `reconstruct_points` to 4 decimals.
  - Script not in repo: it used `assign_points_plate_ids` (POST, 1° grid) and `rotation/get_euler_pole_and_angle`.
- `drift/ice6g.png` + `ice6g.json` (added 2026-12-05): the ICE-6G_C ice-sheet reconstruction (Peltier 2015), from atmosp.physics.utoronto.ca.
  - One 360×180 block per 1,000 years, 0–26 ka, stacked top to bottom with block 0 = today, north up, starting at 180°W.
  - Channels: R = ice %, G = thickness / 20 m, B = land %.
  - `sea[]` is the sea level from the ice volume: −116 m at 21 ka and −130 m at 26 ka.
  - The NetCDF3 files were read with a small hand-written parser (no netCDF libraries are installed).
- `ice/` (added 2026-12-05):
  - `seaice.json` + `seaice-masks.png`: NSIDC Sea Ice Index v4 (noaadata.apps.nsidc.org), March and September extent, 1979–2026.
    - The masks are the 304×448 polar-stereographic grid, bit-packed. See `pack` in the json.
    - Projection: sphere R 6378273, true scale at 70°N, lon0 −45. Checked against Greenland, Hudson Bay, Iceland and Svalbard.
  - `grace.json` + `basins.png`: GRACE/GRACE-FO GFZ RL06 mass in Gt from GFZ GravIS (gravis.gfz.de, `/zipcsvdata/GIS|AIS/GFZOP/`, data to Aug 2026).
    - 7 Greenland and 25 Antarctic basins.
    - `basins.png` is 1440×720, value = basin index + 1. Rasterised in polar stereographic, then gaps filled.
  - `magpole.json`: NOAA NCEI north magnetic (dip) pole, 1590–2025 (ngdc.noaa.gov/geomag/data/poles/NP.xy).
- `moon/` (added 2026-12-05): NASA LRO data from the SVS CGI Moon Kit (svs.gsfc.nasa.gov/4720), downloaded once and shrunk:
  - `color-2k/4k/8k.jpg`: LROC WAC colour (2019 "lroc_color_poles" version). 8k is not used yet; it's kept for the Max quality setting.
  - `normal-2k/4k.jpg`: slopes made from the LOLA 16 px/deg heights. RGB = (east, north, up) × 0.5 + 0.5, at true scale.
  - `height.png`: LOLA heights at 2048×1024, the same 16-bit packing as Earth (metres + 11000) relative to the 1737.4 km sphere.
  - The conversion script isn't in the repo. It used Pillow + numpy: area-downsample the heights, central-difference the slopes, Lanczos for the colour.

## How the scene works
- Units: 1 = Earth's equatorial radius (6378.137 km). The scene is **Earth-fixed**: Earth never turns; the Sun direction moves.
- Satellites and the Moon live in groups spun by −GMST (`satGroup`, `moonSys`), so they are placed in inertial (ECI) coordinates.
- Camera: it orbits a surface point (`state.lat`, `state.lon`, `dist`, `heading`, `tilt`). `state.body` is `"earth"` or `"moon"`:
  - In Moon view the same values mean selenographic lat/lon, and `dist` is still in Earth radii.
  - `bodyR()` scales drag, keys and controller movement.
  - `enterMoon()` and `leaveMoon()` swap bodies without a jump: they read where the camera is now, then `flyTo`.
- Moon physics, in `updateMoon()`:
  - `moonEcl()` is a low-precision lunar theory (good to ~0.3°).
  - Spin pole: 1.543° from the ecliptic pole, opposite the 5.145° orbit pole (Cassini's laws).
  - The prime meridian tracks the *mean* longitude, so libration shows up on its own. The Moon tab shows the Earth-facing point.
  - Close-up mode just puts the Moon at `MOON_CLOSE` (12) Earth radii in the same direction.
- Moon shader:
  - Lambert + Lommel–Seeliger mix, normal map steepened by the "Moon relief" slider.
  - Earthshine scales with Earth's lit fraction as seen from the Moon (`MU_.earthLit`).
  - Earth's umbra and penumbra are drawn, so lunar eclipses show red-dark.
- Phase (`moonPhase`): lit fraction from the Sun–Moon–observer angle, with Spartanburg (`HOME`) as the observer. The phase name comes from the Moon's longitude east of the Sun.

## User requests / decisions
- Tropic of Capricorn is labelled "Camptothec" (by request).
- Moon must be built into Earth Scope, not a separate app.
- Outside sites: ask the user one at a time before using a new domain.
  - svs.gsfc.nasa.gov: **approved** (2026-12-05) as a one-time download into `moon/`.
  - assets.science.nasa.gov (NASA Visible Earth): **approved** 2026-12-05 as a one-time download into `earth/`.
  - gibs.earthdata.nasa.gov: **approved** 2026-12-05 for live tiles on Balanced and Max only, never on Phone.
    - I sent two header-only checks to it before asking. The user was told, and I promised to ask before contacting any new site.
  - gws.gplates.org: **approved** 2026-12-05 as a one-time download into `drift/`.
  - atmosp.physics.utoronto.ca (ICE-6G), noaadata.apps.nsidc.org (sea ice), gravis.gfz.de (GRACE) and ngdc.noaa.gov (magnetic pole): **approved** 2026-12-05 as one-time downloads.
    - NASA's own GRACE files need an Earthdata login, so GFZ was used instead.
  - Snow now uses GIBS (already approved), live, as `MODIS_Terra_L3_Snow_Extent_8Day` (z=2, 15 tiles, date "default"). Not on Phone quality.
- Keep all controls in the sidebar (nothing over the globe). Remaster 2026-12-17 exceptions, by Lane: the pop-up detail card, the volcano tour's eruption card and the "Did you know?" fact card may sit over the globe. The right-click menu stays disabled on the canvas.

## Outside sites (remaster, approved by Lane 2026-12-17: "so impliment everything")
Lane approved the whole list at once (the remaster prompt asked for one list instead of one at a time):
- elevation.nationalmap.gov: USGS 3DEP LiDAR elevation, US only. Live, Balanced/Max only.
- s3.amazonaws.com (elevation-tiles-prod): AWS terrain tiles fetched live where you zoom in. Live, Balanced/Max only.
- coast.noaa.gov + noaa-nos-coastal-lidar-pds.s3.amazonaws.com: NOAA Digital Coast coastal LiDAR. One-time downloads for chosen coasts.
- portal.opentopography.org: volcano LiDAR close-ups and key check. Live, only with Lane's own key.
- opencellid.org: phone network cells near the view and key check. Live, only with Lane's own key.
- www.gebco.net / download.gebco.net: GEBCO sonar seafloor. One-time.
- tile.googleapis.com: Google Photorealistic 3D Tiles and key check. Live, only with Lane's own key.
- cdn.jsdelivr.net: 3D Tiles viewer code (and newer three.js if needed), and the Anthropic SDK for Ask AI. Live, only when those features are used.
- volcano.si.edu + webservices.volcano.si.edu: Smithsonian GVP eruption history and weekly alert snapshot. One-time.
- volcanoes.usgs.gov: US volcano alert levels. Live.
- coralreefwatch.noaa.gov: reef bleaching / heat stress. One-time dated snapshot.
- sealevel.nasa.gov: satellite sea-level record. One-time.
- www.ncei.noaa.gov: sea-surface temperature (OISST) and ocean heat records. One-time.
- api.anthropic.com: Ask AI. Live, only when Lane presses Ask AI with his own key saved.

## Stage plan (Dec 2026 request)
1. Moon: real LROC + LOLA surface, true orbit, tidal lock, 5.1° tilt, phase, earthshine, orbit line, Zoom to Moon, Moon tab (labels, Apollo 11–17, near/far side, grid, lookup), click info, fix "Moon not visible". **Done 2026-12-05.** Headless Edge test (phone-detail mode), no JS errors in these views:
   - Earth, Moon from Earth's side, the Tycho and Grimaldi close-ups, Apollo 17 at night, the far side, Back to Earth, and close-up distance.
   - Phase, next full and next new moon dates matched published values to within ~10 min (Dec 2026).
   - The user still needs to try it on their phone via GitHub Pages.
   - Known cosmetic issue: the thin 10° Moon grid lines can look dashed at some zooms.
   - Cause of "Moon not visible": the camera always looks at a point on Earth (tilt is capped at 20° when far out), the Moon is only ~9 px across at true distance, its dark side was pure black near new moon, and the old Moon was also turned the wrong way (showing its east edge to Earth). Fixes: Zoom to Moon, a clickable "◯ Moon" marker in Earth view, earthshine, correct tidal-lock orientation.
2. Detail upgrades. **Done 2026-12-05.**
   - **Quality** (`QUAL`, `setQuality`, saved as `earthscope.quality`):
     - Phone: built-in 4k maps, 2k Moon, no tiles, mesh 384.
     - Balanced (default): 8k day, 4k night, 4k Moon, 4×4 (phone) or 6×6 tiles, mesh 512/768.
     - Max: 8k day and night, 8k Moon, 8×8 tiles, mesh 1024, 2× pixels.
     - Changes apply live, without reloading the page.
   - **Live tiles** (`updateImagery`/`buildMosaic`): NASA GIBS EPSG:4326, 512 px tiles, level z tile = 288/2^z°, max z = 7 (~489 m).
     - An N×N mosaic is drawn on a canvas (base map first, so a failed tile isn't a hole) and faded in at its edges in the shader (`iDay*`, `iNight*`).
     - Starts at z = 5. The night mosaic is used only when the view centre is in darkness.
     - Layers: `BlueMarble_ShadedRelief_Bathymetry` (**August**, so snowy areas look greener close up) and `VIIRS_Black_Marble` 2016.
   - **"Normal + specular maps" for Earth:** already done from the height data in the shader. Land relief follows the Relief slider. The ocean got a soft sheen plus Fresnel sky reflection added to its glint.
   - **"More segments only where the camera looks":** that's the existing terrain patch meshes (`patches`, `PATCH_N`), now sized by Quality.
   - **Anisotropic filtering:** all loaded textures and tile mosaics, capped by Quality (4 / 8 / 16).
   - three.js r128 has no `Texture.userData`, so 8k textures carry `_src` instead.

## Polar History & Ice Loss request (Dec 2026)
The user asked to add it to the "Continental Drift lessons". None existed, so they chose to build the drift basics first (stage A), then Polar History (stage B).
- **Stage A, done 2026-12-05: Drift tab** (`drift` object, `renderDrift`, `setDriftT`, `driftGen`):
  - Time slider 0–250 Ma, Play (10 Myr/s to today), 8 key moments, 6 lessons (`DLESSONS`) and a 7-question quiz.
  - Quiz uses a reusable `mkQuiz(box, questions, storeKey)`; it shuffles the answers and saves the best score.
  - How the map is drawn:
    - On first use, today's continents and shelves (height > −200 m) are sampled at 1024 (phone) or 2048 wide.
    - Each sample is rotated by its plate's quaternion (slerp between 5 Myr steps) and splatted onto a canvas. The splat is wider near the poles, then 1-pixel cracks are filled.
    - The canvas goes onto a plain sphere (`driftMat`). Alpha 0 = ocean.
  - While drift is on:
    - Hidden: Earth mesh, borders, volcanoes, satellites, the pin and the sun sprite. No terrain detail or tiles load.
    - The camera target is the unit sphere.
    - Labels: continent names and Spartanburg, moved with their plates.
    - Clicking shows the ancient position, the climate belt, and where that rock is today (`drift.src` maps pixel to sample).
  - Ice rules:
    - Antarctica (today lat < −60): none before 34 Ma, then highlands first, all of it by 14 Ma (`antIceH`).
    - Greenland (plate 102, h > 450 m): from 2.7 Ma.
    - Arctic sea-ice cap (shader `seaIce`): full from 2.7 Ma, faint 2.7–34 Ma.
  - Colours are by height, not the photo, so there's no modern ice or vegetation. Today's high mountains are drawn grey-brown, not snowy.
  - Grid lines use the smooth value for width (`lineAA(lat/30.0, …)`). The older Earth and Moon grid shaders use `fract(...)` inside `fwidth`, which makes faint seams halfway between lines. That's probably the cause of the "dashed Moon grid".
  - Tested headless: no JS errors. Spartanburg at 250 Ma = 4.5°N 13.8°W, the same as GPlates.
- **Stage B, done 2026-12-05: Polar history & ice loss** (`polar` object, `polarHTML`/`polarWire`/`polarUI`, appended to the Drift tab):
  - **Overlay:** one 1440×720 canvas (`ovTex`, `U.ovOn`), mixed into the Earth shader colour before lighting.
    - It's also mixed in on the night side, so the ice shows in the polar night.
    - Night lights are dimmed under it.
  - **Part 1 moments:** 250 Ma, 34 Ma and 2.7 Ma use the drift globe; 20 ka uses Ice Age mode.
  - **Ice Age mode:**
    - ICE-6G ice is drawn where it's over 45%, interpolated between the 1 kyr steps.
    - `state.seaTarget` is set to that time's sea level, which reuses the drain feature, so land bridges appear. The user's old sea level is saved in `polar.seaSave` and restored on exit.
    - The readout shows sea level, Beringia open or closed, and the nearest ice to Spartanburg.
  - **Modern mode, year 1979–2026, Sept or March:**
    - Sea ice: white if present, red if it was ice in 1979 but not now.
    - Ice-sheet basins, by water-equivalent change since the first year of GRACE: gaining > +0.5 m (blue), steady (faint white), thinning 0.5–2 m (orange), lost > 2 m (red).
    - Readout: extent and % change vs 1979, Gt lost since 2002, mm of sea level (362 Gt = 1 mm).
  - **Charts:** two SVG line charts (sea-ice extent; Gt lost), one unit each with no second axis. Tapping a chart sets the year. There's also a numbers table.
    - The dataviz validator couldn't run (no Node), so a blue/amber pair was used.
  - **Snow now:** live GIBS weekly snow map, with measured area in the north and south (the south figure is mostly Antarctica).
  - **Magnetic pole:**
    - A vertex-coloured line, blue = 1590 to red = 2025, with year labels.
    - Readout includes the speed: about 3 km/yr in 1900, a peak of about 58 km/yr around 2011, about 37 now.
  - 8 polar lessons (including reversals and seafloor stripes) and an 8-question quiz (`quiz.polar`).
  - Fixed a stage A bug: the drift globe's Arctic sea-ice cap used colatitude by mistake and frosted most of the ocean.
  - Tested headless: no JS errors. Numbers: Sept 2026 is 4.81 M km² (−32% vs 1979); since 2002, Greenland −4,884 Gt and Antarctica −2,582 Gt, about 20.6 mm of sea level.

## Remaster (Dec 17, 2026), branch earth-scope-remaster-tour-oceans. NOT committed or pushed: waiting for Lane's OK
- Data lines in index.html are now at lines 287–292 (TERRAIN 287, IMG 288, BORDERS 289, VOLC 291, NOTABLE 292). Read near them with `cut -c`.
- New data folders (one-time downloads):
  - `volcano/gvp.json`: Smithsonian GVP, 1,209 volcanoes and 11,109 eruptions. Row: [vn,name,country,lat,lon,elev,type,last_start,last_end,ongoing,VEI,avg_gap,n1500,ntotal].
  - `ocean-temp/`: NOAA OISST 30-day average 17 Nov–16 Dec 2026 (`sst-1440.png`, `sst-720.png` for Phone, `sst.json` with the pixel encoding), `history.json` (NCEI yearly sea temperature 1880–2025, ocean heat 0–700 m since 1955, 0–2000 m since 2005).
  - `reefs/crw.json`: NOAA Coral Reef Watch, 214 reef stations, dated 2026-12-15.
  - `facts/facts.json`: 1,008 sourced fun facts in 19 topics, plus 5 lessons and quizzes (oceans, volcanoes, earth, sun, moon).
  - `terrain/gebco/0–7.png`: 8 seafloor areas (GEBCO via NOAA ERDDAP). `terrain/coast/0–5.png`: 6 coasts from NOAA coastal LiDAR (Charleston, Myrtle Beach, Miami, New Orleans, New York City, Honolulu). Both listed in `terrain/extra.json` and loaded as extra fine-detail places.
  - Heights may now use the blue channel as a fraction of a metre (B/256). All older terrain PNGs have B=0.
- `originals/index-original-2026-12-17.html`: untouched copy of the app before the remaster.
- What changed in the app:
  - Sidebar: Zoom ± and the Ocean/Drain pair removed; Drain is one button; Home goes to the Moon's near side; smaller Full daylight button; new Volcano Tour (T) and Fun fact (J) buttons. Tabs: Layers, Moon, Drift, Oceans, Settings. The old Details tab is gone: details open in the pop-up card.
  - Pop-up detail card over the globe (green glow, X or tap-off closes it, one at a time), with a fitting fun fact, "Another fact" and "Lessons & quiz".
  - Volcano tour: 25 stops, card with last eruption, alert level (USGS live for US volcanoes) and average time between eruptions marked as an estimate; close aerial view then pull-out; smoke, ash, steam, boulders and glow scaled by Quality. Back / Play / Next / End, pinned to the bottom of the card.
  - Oceans tab: sea temperature (reversed rainbow: blue = hot, red = cold, or difference from normal), 17 currents with moving arrows (warm blue, cold red), 214 reef pins with bleaching alert colours, sea-level slider 0–70 m with flooded coasts, NASA/NOAA sea level and ocean heat numbers with charts, lessons and quiz.
  - Axis line, orbit line, Sun arrow, overhead-Sun marker, season buttons and a year slider.
  - Zoom detail: live AWS terrain tiles and USGS 3DEP LiDAR (US), OpenTopography (with key), Google Photorealistic 3D Tiles (with key, own canvas with a newer three.js). Falls back quietly to the built-in terrain.
  - Settings: API keys for Google, OpenTopography and Ask AI (Anthropic): Save, Clear, eye button, status. Stored only in this browser (localStorage). "Did you know?" pop-ups Often / Sometimes / Off, Reset seen facts.
  - Search bar at the bottom of the Layers tab: free search of everything in the app (places, volcanoes, reefs, currents, Moon, Apollo, facts, coordinates). Ask AI (claude-opus-5-5, streaming) only with Lane's own key.
- Status 2026-12-17: everything is built. The computer crashed at 2:07 PM during final tests (driver power-state crash while going to sleep, see CLAUDE-SYNC Lessons). Final tests rerun by a new session. Next: show Lane, wait for his OK, then delete `__test.html` and `__phone.html` before any commit.
- Testing on this laptop: only 3.7 GB of memory. Run one headless Edge at a time, at 700×500 with the phone settings. Don't leave a long test running while the laptop may go to sleep.

## Run System, Run 1 (Dec 19, 2026), branch claude-code/earth-scope-runs. NOT committed or pushed
- Rollback copy: `originals/index-before-run1.html`. The 10-run plan: one run at a time, Lane says "next run" between; no push, no merge.
- Satellites: Lane said they are for education and need not be live, so celestrak.org is not used (this laptop could not reach it anyway). They are a teaching model. `SATEDU` holds [why, source, year] for each kind; every card shows Source, Year of data and "Teaching model". Figures not traced to a source say so (Suomi NPP; tilt of Hubble and GPS; most geostationary positions). Starlink = all 4,408 in FCC 21-48. 5,205 dots in total.
- Moon "disappearing": the camera always faces Earth, so the Moon was off-screen or behind the viewer (never on screen on an upright phone at normal zoom). The "Moon" marker now stays at the screen edge on the Moon's side: "this way", "behind you" or "behind Earth". Tap it to go to the Moon.
- Free-spin switch (Layers) and no right-click menu anywhere.

## Testing
- Headless Edge needs a local server, because the textures are fetched: `python -m http.server 8765` in `Earth-Scope/`.
- Copy the page to `__test.html` with a harness:
  - Wrap `renderer.render` to grab `toDataURL` right after a render.
  - Put the results into attributes and `--dump-dom`.
  - Replace `requestAnimationFrame` with a 16 ms `setTimeout`.
  - Top-level `const`s such as `state`, `camera` and `enterMoon` are reachable from a second `<script>` tag.
- SwiftShader (no GPU) is very slow, and the laptop can run out of memory.
  - In the test copy, replace the `isMobile` line with `const isMobile=true;` (fewer segments, 2k maps).
  - Use `--window-size=700,500`, rAF every 250 ms and `--virtual-time-budget=90000`. That takes ~8 minutes in the foreground with `timeout 580`.
  - Write results into attributes after every step, so a cut-off run still shows how far it got.
- The data in `drift/` loads lazily. In tests, call `driftLoad()` in the wait loop and wait for `drift.ready`, or the shots happen before it's loaded.
- Delete `__test.html` afterwards.

## CSS update: "Sky over Earth" theme. DONE 2026-12-06
- **Theme colours** are CSS variables at the top of `:root` (`--sky`, `--sky-deep`, `--teal`, `--teal-glow`, `--panel-bg`, `--text`, `--text-dim`, `--on-text`, `--glow`, `--card`).
  - The old names (`--ink`, `--ink-dim`, `--side`, `--panel`, `--ink-faint`) now point at the new ones, so older rules and the inline styles in the JS still work.
  - To re-theme, change only the top block.
- **Sidebar:** a navy-to-sky gradient (bottom to top) with a teal edge. The header, tab row and readout divider have a soft turquoise glow line.
- **Buttons:** 8px rounded corners and a sky-deep outline. When on (`aria-pressed`), they're teal with near-black text. Hover glows turquoise on mouse only (`@media (hover:hover)`), and taps glow via `:active`.
  - Erupt (lava) and Full daylight (gold) keep their own "on" colours.
- **Selected tab:** sky-deep fill.
- **Sliders:** a custom teal track with a 24px sky-blue thumb and a 34px tall touch area, styled for both WebKit and Firefox.
- **Info cards:** the Details pane, the Moon "now" box, lessons and quizzes are translucent navy with a teal border and 10px corners.
- **Polar charts:** the SVG text and grid colours now match the theme.
- **Contrast** (checked by maths):
  - `--text` and `--text-dim` on navy, even at the sky-tinted top: at least 6.5:1.
  - Near-black on teal: about 7:1. On sky-deep: about 5:1.
- **Touch targets:** at least 40–44px (tabs 44, lesson headers 44, small buttons raised from 34–36 to 40).
- **Dead CSS removed:** duplicate `#lkMsg`/`#mlkMsg` rules merged, and the old `border-right:none` segment rules replaced. Every other selector is still in use; a script check found no unused classes or ids.
- **Drift colours** (Drift tab, under the slider): Red/Blue (default), Satellite, Relief, saved as `earthscope.drift.colors`.
  - Red/Blue: land red with hillshade, shelves dark red, ocean `#0A1F4D`.
  - Satellite: today's built-in Blue Marble colours, sampled in `driftPrep` (`S.sat`) and carried back with the plates.
  - Relief: the previous height colours.
  - Ocean colours come from the `DOCEAN` table, fed to `DU.oceanA` / `oceanB`.
  - Ice stays white in every mode (it's part of the polar story).
- **Plate lines** (toggle, default on, `earthscope.drift.lines`): drawn in `driftGen` wherever two neighbouring pixels belong to different plates. Turquoise on Red/Blue, white otherwise.
  - The Merdith model has many small terranes, so the lines are busy inside continents. Turn them off for a clean view.
- **Tested:** headless (no JS errors, all three colour modes rendered), plus sidebar screenshots at 390px phone width and 1200px desktop.
  - Headless Edge won't go narrower than about 500px, so phone layout checks put the page in a 390px iframe.

## Completion build (2026-12-19, branch claude-code/earth-scope-complete)
The working plan, decisions, blocked sites and test results are in `docs/earth-scope-plan.md`. Read that first.
New outside sites used by the app: www.gmrt.org (ship-sonar sea floor), api.gbif.org (animal sightings), api.inaturalist.org (everyday animal names). No longer used: cdnjs and Google Fonts (both are packed in the file).

## Fleet fix pass (2026-12-23)
- Findings and details: `docs/fleet/parts/earth-scope.report.md` and `docs/fleet/history/earth-scope/` (the untouched file comes back with `git show 2f2a5f7:Earth-Scope/index.html`).
- Changed in `index.html` only, three lines: `factsLeft` (line 2195) and the seen count in `nextFact` (line 2203) now test the topic's own fact numbers; the Anthropic SDK import (line 2273) is pinned to `@anthropic-ai/sdk@1.25.0`. That was the newest version on cdn.jsdelivr.net on 2026-12-23; its file was checked to have the default export, `beta.messages.stream`, `messages.stream`, `finalMessage` and `models.list`. Ask AI has still never been run with a real key. When the SDK is updated on purpose, change the number on that line.
- Not changed, waiting for Lane: the three outside sites not on the approved list (www.gmrt.org, api.gbif.org, api.inaturalist.org), and the one fun fact with the word "brain" (needs `facts/facts.json` and the packing script).
- `embed.py` was not run; the packed data is untouched.

## Animal photo pins (added 2027-01-02, Lane's request)

- Round photos of 113 animals sit on the globe where each one lives: mammals, amphibians, fish, reptiles, ocean animals and birds.
- Press one to open its card: a large photo, its name, where it lives, and who took the photo.
- The switch is in Controls, Layers, under "Animal photos". The six buttons under it pick the group. One group shows at a time.
- The photos are inside the app file, so they work offline.
- To add or change animals, see `docs/fleet/history/earth-scope/animal-photos/README.md`. Never edit that part of `index.html` by hand.
- Not in yet, no good free photo found: polar bear, blue poison dart frog, goliath frog, ocean sunfish, walrus.
- The Ocean group was added 2027-01-02 (Lane's request).
- The Birds group was added 2027-01-02 (Lane's request). Not in yet: keel-billed toucan, red-crowned crane.
