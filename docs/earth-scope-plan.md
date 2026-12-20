# Earth Scope completion plan

Branch `claude-code/earth-scope-complete`, cut from the remaster plus Run 1 (c193907), not from main. App file: `Earth-Scope/index.html`.
Nothing goes to GitHub or main until Lane says OK.

## State (2026-12-19)
- Phase 0 audit done. Section 1 built and tested (2026-12-19), plus two layers Lane added: undersea cables and animals.
- index.html is 24.3 MB and works alone, offline and opened straight from disk. The folders beside it are optional sharper detail.
- 1.8 and Section 2 built and tested (2026-12-19). Section 3 built and tested (2026-12-19). Section 4 built and tested (2026-12-20). Section 5 built and tested (2026-12-19). Section 6 built and tested (2026-12-19). Section 7 built and tested (2026-12-19). Section 8 built and tested (2026-12-19). Section 9 built and tested (2026-12-19). Section 10 built and tested (2026-12-19). Section 11 built and tested (2026-12-19). Section 12 built and verified (2026-12-20). Next: Lane's OK, then push.
- The checklist is the Phase 0 audit rerun on 2026-12-20. The bug table is the audit as it was BEFORE Section 1; all nine are fixed.

## Open questions
1. Answered: one file that works alone, folders kept as optional sharper detail (Lane, 2026-12-19).
2. Answered: "Earth + Moon" view (Lane, 2026-12-19).

## Decisions
- Start from remaster + Run 1 (Lane).
- Education is enough for satellites; they need not be live (Lane).
- The pop-up card, tour card and "Did you know?" card may sit over the globe (Lane, 2026-12-17).
- Only one headless Edge at a time: the laptop has 3.7 GB of memory and crashed under test load on 2026-12-17.

- Lane asked for undersea fiber optic lines and animal locations for all known species (2026-12-19).
- Cables use OpenStreetMap (ODbL), not TeleGeography: its map data is sold under a paid licence, so it is not used. Coverage is partial and the app says so.
- Animals: 1,822,234 accepted animal species in the GBIF backbone cannot be stored on a phone, so sighting maps load live from GBIF, one species at a time. Fossils and captive animals are left out. Everyday names come from iNaturalist because GBIF's name search did not find the tiger for "tiger".
- The quizzes' questions were deleted; the lessons stay.
- Backups before each section are kept in Earth-Scope/originals/ on this laptop but not committed, because git already holds the same version and each copy is 10-15 MB.
- After changing any packed file run `python tools/earth-scope/embed.py` from the repo root.

## Section 1 results
| Item | State | Notes |
|---|---|---|
| 1.1 Satellites | BLOCKED | CelesTrak times out (below). Modelled dots stay; Lane said education is enough |
| 1.2 Moon | FIXED | Cause: the camera could only aim at the ground. Tilting past the limit now lifts the view to the sky (`state.look`), and zoom-out goes to 330 Earth radii so Earth and Moon both fit. From 36 places the Moon can be framed from 34; Earth is in the way for the other 2 |
| 1.7, 1.11, touch size | FIXED | 0 controls under 44 px in all five tabs; a phone held sideways gets the drawer |
| 1.8 Ocean button | DONE | The button was labelled Drain. "Earth + Moon" (key B) takes its place; Drain is at the top of the Oceans tab, key O and controller B unchanged |
| 1.9 Facts and quizzes | FIXED | 1,008 facts drawn, 0 repeats, then says they are all seen |
| Space key, tour button, currents from search, controller menu | FIXED | each rerun in the app |
| Single file | DONE | run with no folders and all network blocked, over http and from file:// |
| Cables | DONE | 1,149 cables or pieces, 404 named, 246,268 km, from an Overpass query on 2026-12-19 |
| Animals | DONE | tiger, monarch by scientific name, nonsense name, all animals, clear, and offline message all run |

Still not tested: real phone, real controller, real fingers, frame rate.

## Section 2 results
| Item | State | Notes |
|---|---|---|
| 2.1 Detail by zoom | DONE | Three levels: world, regional, close patch; old patches released. Missing folders used to stop live terrain too; now they don't |
| 2.2 3DEP, AWS, LiDAR, OpenTopography | DONE except key | 3DEP (Grand Canyon) and AWS (Everest area) loaded live. Below 25 km live ground replaces the saved 108 m places. OpenTopography untested: needs Lane's key |
| 2.3 Drained sea floor | DONE | Live GMRT (CC BY 4.0) when drained and within 200 km; saved GEBCO places are the fallback. Chosen because GEBCO has no service a web page can call; wms.gebco.net did not resolve from this laptop |
| 2.4 Google 3D | UNTESTED | Needs Lane's key |
| 2.6 Source readout | DONE | Readout names the source as well as the grid size |
| 2.7 Measured or estimated | DONE | Tapping the sea floor asks GMRT's sonar-only grid about that spot. Challenger Deep: measured. 40S 120W: not covered |

Live terrain is off in Phone quality (it needs Balanced or Max); that was already so and is unchanged.

## Section 3 results
| Item | State | Notes |
|---|---|---|
| 3.1, 3.2 Moon and orbit line | ALREADY WORKING | unchanged |
| 3.3 Phase from Pauline, SC | DONE | 34.8332 N, 81.8723 W, USGS place names service (gaz_id 1250040). Zoom to Moon opens a card with phase and percent lit |
| 3.4 Axis, Sun arrow, overhead Sun | ALREADY WORKING | rerun |
| Accuracy | CHECKED | Against JPL Horizons, 13 dates Dec 2026 to Dec 2027, worst error: 0.17 points of percent lit, 0.26 degrees of wobble, 745 km of distance |

## Section 4 results
| Item | State | Notes |
|---|---|---|
| 4.1 Frame the whole mountain | DONE | footKm() measures the foot from loaded ground heights, refits once when sharper ground arrives. Camera aim only, never shown as a fact. Yellowstone uses a hand-set 42 km because a caldera has no cone. Relief eases to 2x during a close-up and goes back when you pull out |
| 4.2 Tour | DONE | Each stop shows the whole mountain first, then the crater. Next, back, pause, exit retested |
| 4.3 Next eruption | DONE | The app's own averages are gone. Seven volcanoes have a published statement with link and date: Kilauea, Mauna Loa, St. Helens, Hood, Shasta, Axial, Yellowstone. All others say not known. RECHECK Axial and Kilauea before release: they change |
| 4.4 Active from afar | DONE | The 48 volcanoes GVP lists as erupting (saved 2026-12-17) start within 800 km: smoke, ash, boulders, new lava fountain. Particle count follows frame time |
| 4.5 Drained view, all erupting | RERUN OK | 8,596 volcano points |

Long Valley was looked for and skipped: the USGS page address tried returned 404.

## Section 5 results
| Item | State | Notes |
|---|---|---|
| 5.1 Ocean facts | DONE | Five new lessons (oxygen, heat and carbon, climate and weather, food, coral loss) and 6 new facts, each from a page read 2026-12-19: NOAA NOS, NOAA Climate.gov, NOAA Ocean Exploration, Global Carbon Budget 2026 (preprint abstract), FAO SOFIA 2024, GCRMN 2025 report. 1,014 facts, 0 repeats |
| 5.2 Moving currents | DONE | Arrows follow OSCAR v1 vectors (`tools/earth-scope/currents.py` -> `currents/oscar.bin`, `oscar.json`). 39 five-day maps, 2011-12-11 to 2014-09-26, month-balanced mean, 1/3 degree aggregated to 1 degree, no gap filled. Named-current lines stay hand drawn and the card says so; their uncited typed speeds were replaced by speeds from the dataset. Tapping the sea gives speed and direction. Arrays and GPU buffers are dropped on switch-off |
| 5.3 Reef pins | RERUN OK | 214 stations, card with heat stress, DHW, date |
| 5.4 Sea level slider | DONE | "Simple height check" statement sits right under the slider and is tied to it with aria-describedby |
| 5.5 Temperature and sea level references | DONE | Sea level text now names its period (1993 to NASA's latest reading, checked 2026-12-17) |

Dataset choice for 5.2: NOAA nesdisSSH1day is current (to 2026-12-02) but has only the slope-driven part of the flow. Averaged over 25 dates it ran the right way on fewer than 60% of points for the Canary, Brazil, California and Humboldt currents, and was wrong at coasts. OSCAR v1 includes wind drift and ran the right way on 69 to 100% of points for all 17 named currents, so the older data was chosen. OSCAR v2 (newer) needs a NASA Earthdata login.
Blocked: NOAA AOML drifter climatology, https://www.aoml.noaa.gov/phod/gdp/mean_velocity.php and https://www.aoml.noaa.gov/ftp/pub/phod/lumpkin/drifter_climatology/ , HTTP 403. climate.gov ocean carbon uptake page, HTTP 403.
Tested: 360x740, 412x915, 768x1000, 800x360, 1280x720; offline lone file from file://; Section 1 and Section 4 regressions; zero errors. Not measured: real frame rate (the test browser uses a virtual clock).
Bugs found and fixed while testing: arrows near the globe's edge were cut in half (flat sprite against curved sea); a long address made the Oceans pane scroll sideways; a current's card opened from search before its data loaded said "not known".

## Section 6 results
| Item | State | Notes |
|---|---|---|
| 6.1 Seasons, past years, fast play | DONE | "Snow, ice and plants" in Sun & seasons. 321 months, 2000-03 to 2026-11: MODIS Terra monthly mean snow cover and monthly NDVI (NASA GIBS WMS, decoded with the published colour maps), NSIDC G02135 v4 monthly extent, both poles. `tools/earth-scope/seasons.py` -> `seasons/`. Month and year sliders, a year in 60 s or 12 s, same month every year. The map's own month is always written in the panel and the readout, and the clock now shows the date |
| 6.2 Snow now | DONE | Newest 8-day map from Aqua or Terra; its real date comes from NASA's Layer-Time-Actual header. Offline, on Phone quality or when a piece fails: the newest saved month, labelled as such |
| 6.3 Continental drift | RERUN OK | Merdith 2021, plate lines, slider to 250 Ma |
| 6.4 Red on deep blue | RERUN OK | Screenshot at 250 Ma |
| 6.5 Ice loss apart from deep time | DONE | Two framed boxes: "Ice loss today, measured" (NSIDC, GRACE) and "Ice in the deep past, reconstructed" |
| 6.6 Ice age | RERUN OK | 20,000 years ago, sea -114 m |
| 6.7 Polar 24-hour grid | RERUN OK | Toggled in the Section 1 regression; code unchanged |

Published gaps, shown as missing and never filled: snow 2000-08, 2001-06, 2002-03, 2003-12, 2016-02, 2022-10; plants 2025-04.
Aggregated for size: snow, plants and ice to 1 degree squares (0.5 degree for 2025 and 2026), snow in 5 steps, greenness in 7 steps. Full 0.5 degree for all years would have added about 13 MB.
Limit: MODIS cannot see snow or plants in the polar night. Taps there say "Too dark for the satellite to see" (noon Sun under 5 degrees).
Found: this laptop runs a Windows contrast theme (red on black), so browsers repaint the app. Data colours, the pressed state and a solid sidebar are now kept under forced-colors. Everything else follows the user's theme. Revisit in Section 11.
Tested: 360x740, 412x915, 768x1000, 800x360, 1280x720; lone file with no network from file://; Section 1 regression; zero errors. Memory: at most 3 years of maps are kept, all dropped on switch-off.

## Section 7 results
| Item | State | Notes |
|---|---|---|
| Reserves by country | DONE | BGR Energiedaten 2026 (published 2026-12-14, figures for 2025), sheets s. A-23 and s. A-30, German edition (the English 2026 file answers 404). 98 countries. Check: country rows add up to BGR's world line (hard 812,288 against 812,287 Mt, lignite 319,652 against 319,652) |
| Reserves by mine, with coalfield | DONE | Global Energy Monitor, Global Coal Mine Tracker August 2026, CC BY 4.0, public API api.globalenergymonitor.org. 3,782 of 7,117 mines have a published reserve figure; the other 3,335 are left out and the panel says so. 589 have no year and show "not known" |
| Country marker places | DONE | Natural Earth 1:50m label points (public domain) |
| Shared pins (`PINS`) | DONE | One point cloud, at most 256 pins, grouped by zoom; freed on switch-off. Sections 8 and 10 should register layers in `PINS.L` |

Script: `tools/earth-scope/coal.py` -> `coal/coal.json` (0.34 MB).
Blocked again 2026-12-19: https://www.energyinst.org/statistical-review HTTP 403; https://www.eia.gov/international/data/world/coal-and-coke/coal-reserves HTTP 403. BGR, unreachable in the audit, now works with cookies on.
Not done on purpose: no totals per coalfield. The tracker spells the same field several ways (Zhundong, Zhundong Coalfield, Xiheishan of Zhundong), so any sum would be wrong. The coalfield is on each card and in search.
BGR's site shows no open licence; figures are used with credit.
Tested: 360x740, 412x915, 768x1000, 800x360, 1280x720; lone file with no network; Section 1 regression; drift, volcano taps, group taps; zero errors.

## Section 8 results
| Item | State | Notes |
|---|---|---|
| Precious metal mines | DONE | USGS MRDS, https://mrdata.usgs.gov/mrds/mrds-csv.zip, edition 2016-03-15, public domain. 49,471 mines: gold 42,088, silver 28,158, platinum group 1,808 (a mine can have several). Buttons for each metal |
| Card | DONE | name, commodities, status, country, state, county, place, source, edition, saved date; blanks say "not known" |
| Coverage limits and age stated | DONE | Panel and cards: 85% of the mines are in the US; USGS ceased systematic updates in 2011 |
| Pin speed | DONE | `PINS` keeps unit vectors per layer, so a regroup is one dot product per pin |

Script: `tools/earth-scope/metals.py` -> `metals/mrds.json.gz` (0.5 MB, unpacked in the app with DecompressionStream).
"Mine" here means dev_stat Producer or Past Producer. Left out and counted in the panel: 24,045 occurrences, 16,655 prospects, 8,977 unknown status, 1,031 processing plants. 380 exact duplicates (same name and place) dropped.
Field prod_size not used: the USGS metadata says its meanings are "lost to history".
Coordinates rounded to 0.001 degree (about 110 m).
Not searchable by name: not in the prompt, and 49,000 names would slow the search box on a phone.
Tested: 360x740, 412x915, 768x1000, 800x360, 1280x720 with all coal and metal layers on together; lone file with no network; on/off twice with no texture growth; Section 1 and Section 7 regressions; zero errors.

## Section 9 results
| Item | State | Notes |
|---|---|---|
| Forest by country | DONE | FAO FRA 2025 bulk download (CC BY 4.0), 236 countries and areas: area 1990 to 2025, land share, primary, planted, deforestation 2020-2025. Sum 4,140,578 thousand ha against 4,140,217 in the printed report (the platform takes later country corrections). 42 are FAO desk studies and the card says so |
| Satellite loss by country and year | DONE | Global Forest Watch tables gadm__tcl__iso_change and iso_summary, v20260424, 30% canopy, Hansen v1.13 (CC BY 4.0). World totals for 2020 and 2025 match the published ones. Note: the API's "latest" alias serves older tables (v20250515, v20240118), so the version is named |
| World map of cover and loss | DONE | Global Forest Watch tiles, cover 2000 (v1.8) and loss 2001-2025 (v1.13), averaged to 2048x1024, 16 steps. Drawn in the globe shader (`U.forTex`, `U.forOn`) |

Script: `tools/earth-scope/forests.py` -> `forests/forests.json` (0.05 MB) and `forests/forests.png` (0.39 MB).
Aggregated for size: 30 m maps averaged to about 20 km squares. The tiles hold a brightness for how much changed, not an exact percentage, so the app only says "stronger color means more".
No year-by-year map: at world zoom the tile's year value is a mix, so it is not used. Yearly figures are in the bars on the cards and panel.
30 areas have no satellite row (Iceland, Greenland, Yemen and others): shown as "not known".
The loss tile server answers 500 south of 66.5 S (Antarctica, no trees).
Tested: 360x740, 412x915, 768x1000, 800x360, 1280x720; lone file with no network; memory freed on switch-off; Section 1 regression; zero errors.

## Section 10 results
| Item | State | Notes |
|---|---|---|
| 10.1 Clustered pins | DONE | shared `PINS`, one draw call; 142,083 US structures regroup without a measurable delay on the laptop |
| 10.2 Key in Settings | DONE | `KEYS.opencellid`; stored only as `earthscope.key.opencellid` in localStorage; errors never log the URL. Without a key: plain message and an Open Settings button |
| 10.3 Only the region in view | DONE | OpenCelliD limits (read 2026-12-19): box up to 4,000,000 sq m, 50 cells a request, 1,000 requests a day per user. App: camera under about 16 km up, still for 0.9 s, the 4 boxes nearest the middle (about 1.9 km each), 1 request each, one at a time; "Load more here" is by hand; 48 boxes kept, all freed on switch-off; stops on limit or bad key until "Try again". Count of requests used today is shown |
| 10.4 US towers | DONE | FCC ASR complete file r_tower.zip dated 2026-12-13, status C (constructed), 142,083 structures. Type codes from FCC Form 854 and the ASR search page. Card and panel say mainly taller structures, misses small cells, use not stated |
| 10.5 Estimate wording | DONE | on every OpenCelliD card and in the panel |

Script: `tools/earth-scope/towers.py` -> `towers/fcc.bin.gz` (1.64 MB). Nothing trimmed from standing structures. Left out: 12,822 dismantled, 18,528 approved but not built, 15,943 canceled, 8,913 terminated, 13 with no status, 4 with no position.
689 structures have an owner that is a person or is blank; the name is left out on purpose. 10 have no build year ("not known").
OpenCelliD credit (CC BY-SA 4.0) shows on the globe while its cells show, in the panel and on each card.
One FCC page refused automated download (HTTP 403): https://www.fcc.gov/sites/default/files/asr_sql_table_definitions_3.txt . Columns were confirmed from the data itself and the FCC help pages instead.
Not tested: loading real cells, which needs Lane's own key. The real service was called with a fake key and the refusal was handled; loading, paging, limit, bad key, no network and empty area were tested with stand-in replies.
Tested: 360x740, 412x915, 768x1000, 800x360, 1280x720; lone file with no network; Section 1 and 7 regressions; zero errors.

## Section 11 results
| Item | State | Notes |
|---|---|---|
| Sky blue with Earth Scope green | DONE | Sidebar moved from near-black navy (#0B1E33) to deep sky blue (#145585 down to #0C3F66); sky blue outlines, headings and selected tab; teal and turquoise for switched-on buttons, sliders, dividers and glow |
| Every color once on :root | DONE | CSS, inline SVG and map keys use var(--name); canvas, pins, lines and the forest shader read the same list through tok(), tokA(), tokN() and tokGL() |
| HUD character and layout | KEPT | same fonts, readouts, sidebar and drawer |
| Contrast | DONE | computed for every theme pair and measured on every visible text in all 5 panels and 2 cards, at 4 sizes: body text at least 7:1, all other text at least 4.5:1, also for a card over white ice. Reef warning words no longer use the warning color as text; the color is in a dot |

Lane decided (2026-12-19): Earth Scope always shows its own colors, even under a Windows contrast theme (`forced-color-adjust:none` on :root). Checked with Edge's forced contrast mode.
Not in the list on purpose, because they are computed picture shading, not theme colors: globe surface, air, lava, stars and Moon shaders, and the sea-temperature rainbow with its matching key.
`tok()` throws on an unknown name, so a typo shows up in testing.
Tested: 360x740, 412x915, 768x1000, 800x360, 1280x720; contrast mode; lone file with no network; Section 1 regression; ice, forest, coal, tower and metal pins; zero errors.

## Section 12 results
| Item | State | Notes |
|---|---|---|
| Sources screen | DONE | Settings, "Sources" button; also found by search. 44 rows: dataset, publisher, licence, saved date, link. Licences read from the publishers' own pages or registries on 2026-12-20. "Not known": ICE-6G_C and BGR state no licence; exact save day of the oldest built-in maps (they were there by 2026-11-22) |
| Draw on demand | DONE | `drawGap()`: every refresh while anything moves or within 0.5 s of input, 30 a second for volcano smoke and currents, 4 a second when still. Input is read every refresh. Measured by stepping the loop: 30.0, 4.0, 60.0 draws a second; the clock keeps real time |
| 12.1 Method | Headless Microsoft Edge (Chromium) with software drawing, one at a time; Playwright not installed (no Node, 3.7 GB memory) | runs the real page |
| 12.2 Every control | PASS | 201 presses per size (Layers 103, Drift 42, Oceans 21, Moon 21, Settings 14) at 360x740, 412x915, 768x1000, 1280x720 and 800x360; zero errors. Max quality was pressed on its own because software drawing is too slow for it |
| Inputs | PASS | touch drag, pinch, twist; mouse drag, right-drag, wheel; 23 keys; controller sticks, triggers, 11 buttons, panel menu. All simulated |
| Tour, lookup, Settings | PASS | 25 stops; decimal, DMS, N/S/E/W, bad input; keys accepted, refused, service down, cleared, storage blocked |
| 12.3 Overflow, overlays | PASS | none at any size; no control under 44 px |
| 12.4 Heavy layers | PARTLY | coal, metals, forests, towers and currents together: draw calls 35 to 54, back to 36 when off, data released, no growth over repeated rounds. REAL FRAME RATE NOT MEASURED: the test browser has no graphics chip and runs on a virtual clock |
| 12.6 Regression | PASS | Section 1, coal, drift, volcano, forest, tower, ocean and season tests rerun |
| 12.7 No network | PASS | lone file from file://, every control pressed, zero errors. Live terrain, map tiles, snow, animals, USGS alerts, Ask AI and key checks each say plainly that they could not connect |

Fixed while testing: live terrain failed silently when offline (now a message and a note in the readout); Ask AI did nothing on an empty question (now asks for one).
Forecast text rechecked 2026-12-20: Axial blog (newest post 2026-12-05) and the USGS Kilauea update page. Both still match the app.

## Tutorial (2026-12-20, asked for by Lane)
| Item | State | Notes |
|---|---|---|
| 12-step tutorial | DONE | `TUT_STEPS`; opens on the first visit, Tutorial button or key U after that; touch, mouse or controller wording; full daylight while it runs; layers, sea, time and light are put back at the end |
| Tests | PASS | every step done with simulated input at 360x740, 412x915, 768x1000, 1280x720 and 800x360, first visit, and with no network; the glowing control is never under the card |
| Section 12 rerun | PASS | 202 presses per size, five sizes, plus no network: zero errors. Inputs 51 of 53 and lookup 60 of 61: the same 3 misses appear in the version before the tutorial (key R at full tilt looks up instead, LB at the slowest speed, and "95, 10" is read as 10 N 95 E) |

A fully solid #tutcard background made the test browser draw a see-through strip beside the fact card, so it is 98% solid. Keep it that way.
Forecasts rechecked 2026-12-20: USGS Kilauea update of 19 Dec and the Axial blog post of 5 Dec match the app.

## Code map (line numbers at c193907)
287-292 data constants; 296-318 state, quality presets; 320-331 renderer, resize; 340-359 height lookup; 371-521 Earth shader; 523-644 atmosphere, borders, volcano points, plumes; 646-746 satellites; 748-865 Sun, Moon; 867-947 labels; 949-980 camera; 982-1032 pointer, wheel, keys, gamepad; 1034-1060 picking; 1062-1105 sidebar, cards, storage; 1107-1143 lookup; 1145-1204 controls, Layers tab; 1205-1311 Moon tab; 1314-1357 readouts, labels; 1359-1437 terrain patches; 1439-1502 quality, NASA tiles; 1504-1709 drift; 1711-1930 polar; 1936-1989 card and highlight; 1991-2032 Settings keys; 2034-2084 facts, quizzes; 2086-2172 search, Ask AI; 2174-2209 GVP, USGS; 2211-2346 tour, effects; 2348-2514 oceans; 2516-2565 Sun and seasons; 2567-2650 live terrain; 2652-2679 Google 3D; 2681-2757 glue, boot, main loop.

Listeners: canvas pointerdown/move/up/cancel, wheel, contextmenu (984-998); document contextmenu (997, makes the canvas one redundant); window keydown/keyup/blur (1000-1008), gamepadconnected (1019), resize (331); labels capture click (1984) plus one click per label (888). Sidebar panes are rebuilt from HTML and rewired with onclick each time, so none were found bound to missing elements.
Dead code: `closeSheet` (1077), `LIVE.last`/`LIVE.note` (2603), the unused arguments of `statusRows` (2192).

## Bugs found
| Where | Bug | How confirmed |
|---|---|---|
| 2266 | `renderLayers(false)` and the tour button's "on" state were swallowed by a comment, so the Volcano Tour button never lights up | ran it: button lit=false while touring |
| 2099 | Opening a current from search sets the layer on but never builds it, so nothing is drawn | ran it: state=true, drawn=false |
| 1001 | Space is always taken for auto-spin, so it cannot press a focused button | ran it: event swallowed, auto-spin changed |
| 1020-1032 | A controller drives the globe but cannot reach the sidebar controls | ran it with a simulated controller: focus does not move |
| 2045 | Facts start over when a topic runs out | ran it: 41 facts, 46 draws, 5 repeats |
| 170-208 | 43 of 97 controls in Layers are under 44 px (at 412 px wide) | measured |
| 1064 | A phone held sideways (800x360) counts as "wide", so the sidebar takes 340 px and leaves a 460 px globe | measured |
| 2725-2757 | Draws every frame even when nothing moves | code |
| 1000 | Shortcuts ignore typing boxes but not dropdown menus | code |

## Checklist
Phase 0 audit list rerun 2026-12-20. Evidence is in the section results above.

### 1 Repairs and controls
| Item | State | Evidence |
|---|---|---|
| 1.1 Satellites | BLOCKED (live orbits) | CelesTrak: curl 28, timed out. Modelled dots at published heights work; Lane said education is enough |
| 1.2 Moon vanishing | WORKING | Section 1 results; retested in Section 12 |
| 1.3 Free spin | WORKING | Section 1 results; retested in Section 12 |
| 1.4 Context menu off | WORKING | Section 1 results; retested in Section 12 |
| 1.5 Zoom-out buttons gone | WORKING | Section 1 results; retested in Section 12 |
| 1.6 Home goes to Moon | WORKING | Section 1 results; retested in Section 12 |
| 1.7 Small Full Daylight button | WORKING | Section 1 results; retested in Section 12 |
| 1.8 Ocean button replacement | WORKING | Section 1 results; retested in Section 12 |
| 1.9 No quizzes, facts never repeat | WORKING | Section 1 results; retested in Section 12 |
| 1.10 Pop-up card and highlight | WORKING | Section 1 results; retested in Section 12 |
| 1.11 Controls in sidebar | WORKING | Section 1 results; retested in Section 12 |
| 1.12 Exact coordinates | WORKING | Section 1 results; retested in Section 12 |
| 1.13 Camptothec | WORKING | Section 1 results; retested in Section 12 |
| 1.14 Every Layers button | WORKING | Section 1 results; retested in Section 12 |

### 2 Terrain
| Item | State | Evidence |
|---|---|---|
| 2.1 Detail by zoom | WORKING | Section 2 results; retested in Section 12 |
| 2.2 3DEP, OpenTopography, LiDAR, AWS | WORKING, one part untested | 3DEP, AWS and LiDAR load; OpenTopography needs Lane's key |
| 2.3 GEBCO drained view | WORKING | Section 2 results; retested in Section 12 |
| 2.4 Google 3D | BLOCKED (untested) | Needs Lane's Google key; the no-key and bad-key messages work |
| 2.5 Keys in Settings | WORKING | Section 2 results; retested in Section 12 |
| 2.6 Resolution and source readout | WORKING | Section 2 results; retested in Section 12 |
| 2.7 Measured vs estimated sea floor | WORKING | Section 2 results; retested in Section 12 |

### 3 Moon and Sun
| Item | State | Evidence |
|---|---|---|
| 3.1 LRO Moon | WORKING | Section 3 results; retested in Section 12 |
| 3.2 Orbit line | WORKING | Section 3 results; retested in Section 12 |
| 3.3 Phase from Pauline, SC | WORKING | Section 3 results; retested in Section 12 |
| 3.4 Axis, Sun arrow, overhead Sun | WORKING | Section 3 results; retested in Section 12 |

### 4 Volcanoes
| Item | State | Evidence |
|---|---|---|
| 4.1 Frame the whole mountain | WORKING | Section 4 results; retested in Section 12 |
| 4.2 Tour | WORKING | Section 4 results; retested in Section 12 |
| 4.3 Card facts | WORKING | Section 4 results; retested in Section 12 |
| 4.4 Active from far away | WORKING | Section 4 results; retested in Section 12 |
| 4.5 Drained view, all erupting | WORKING | Section 4 results; retested in Section 12 |

### 5 Oceans
| Item | State | Evidence |
|---|---|---|
| 5.1 Ocean facts | WORKING | Section 5 results; retested in Section 12 |
| 5.2 Currents from real data | WORKING | Section 5 results; retested in Section 12 |
| 5.3 Reef pins | WORKING | Section 5 results; retested in Section 12 |
| 5.4 Sea level slider | WORKING | Section 5 results; retested in Section 12 |
| 5.5 Temperature and sea level references | WORKING | Section 5 results; retested in Section 12 |

### 6 Time, ice, continents
| Item | State | Evidence |
|---|---|---|
| 6.1 Seasons and past years | WORKING | Section 6 results; retested in Section 12 |
| 6.2 Snow now | WORKING | Section 6 results; retested in Section 12 |
| 6.3 Continental drift | WORKING | Section 6 results; retested in Section 12 |
| 6.4 Red on deep blue | WORKING | Section 6 results; retested in Section 12 |
| 6.5 Poles and ice loss | WORKING | Section 6 results; retested in Section 12 |
| 6.6 Ice age additions | WORKING | Section 6 results; retested in Section 12 |
| 6.7 Checkered polar grid | WORKING | Section 6 results; retested in Section 12 |

### 7-12
| Item | State | Evidence |
|---|---|---|
| 7 Coal | WORKING | Section 7 results; retested in Section 12 |
| 8 Precious metals | WORKING | Section 8 results; retested in Section 12 |
| 9 Forests | WORKING | Section 9 results; retested in Section 12 |
| 10 Cell towers | WORKING, one part untested | US towers work; live OpenCelliD cells need Lane's key |
| 11 Colours | WORKING | Section 11 results; retested in Section 12 |
| Sources screen | WORKING | Section 12 results |
| 12 Verification | WORKING, one part blocked | Frame rate needs a real phone; see Section 12 results |

## Data source check (from this laptop, 2026-12-19)
Answering: GVP, MRDS, Global Energy Monitor, FAO, Global Forest Watch, OpenCelliD, FCC tower file (38 MB), OSCAR page, NOAA ERDDAP, NSIDC, 3DEP, AWS tiles, GEBCO, GPlates, JPL Horizons, Coral Reef Watch, NASA GIBS. Answering is not the same as the data being downloadable without a login.

Blocked:
- https://celestrak.org/NORAD/elements/gp.php?GROUP=gps-ops&FORMAT=csv : curl 28, timed out
- https://www.energyinst.org/statistical-review : HTTP 403
- https://www.bgr.bund.de/EN/ : curl 6, name did not resolve

## Not tested
Real phone, real controller, real fingers, frame rate, battery use, and anything that needs Lane's own keys (OpenTopography, Google 3D, OpenCelliD, Ask AI).
