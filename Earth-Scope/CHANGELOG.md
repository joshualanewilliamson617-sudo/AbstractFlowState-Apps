# Earth Scope changelog

## 2027-01-02: bird photo pins
- New group of photo pins: **Birds**. 18 birds, each where it lives: bald eagle, scarlet macaw, Andean condor, Atlantic puffin, snowy owl, ruby-throated hummingbird, greater flamingo, ostrich, shoebill, secretarybird, lilac-breasted roller, Indian peafowl, mandarin duck, southern cassowary, laughing kookaburra, North Island brown kiwi, wandering albatross and common kingfisher.
- In Controls, Layers, "Animal photos" now has six group buttons: Mammals, Amphibians, Fish, Reptiles, Ocean, Birds.
- There are now 113 animal photo pins in all.
- Left out: keel-billed toucan and red-crowned crane. No good free photo was found yet.
- The app file grew from 25.3 MB to 25.7 MB.
- Nothing was removed. The version before this is commit 8822d40.
- Tested in a simulated page at phone and desktop size. Not yet seen on a real screen.

## 2027-01-02: ocean animal photo pins
- New group of photo pins: **Ocean**. 19 sea animals, each where it lives: blue whale, orca, bottlenose dolphin, sperm whale, narwhal, beluga, sea otter, dugong, manatee, emperor penguin, giant Pacific octopus, cuttlefish, nautilus, moon jellyfish, Portuguese man o' war, hawksbill turtle, great hammerhead, Japanese spider crab and giant clam.
- In Controls, Layers, "Animal photos" now has five group buttons: Mammals, Amphibians, Fish, Reptiles, Ocean. They sit on two rows so every word fits.
- There are now 95 animal photo pins in all.
- Left out: walrus. No good free photo was found yet.
- The app file grew from 24.9 MB to 25.3 MB.
- Nothing was removed. The version before this is commit f9a9dcb.
- Tested in a simulated page at phone and desktop size. Not yet seen on a real screen.

## 2027-01-02: animal photo pins
- New: round photo pins of animals on the globe, each where it lives. 76 animals: 19 mammals, 18 amphibians, 19 fish and 20 reptiles.
- Press a pin and a card opens with a large photo, the animal's name, where it lives, and the photo's author and licence.
- In Controls, Layers, a new part called "Animal photos": a switch for the pins and four buttons to pick the group. One group shows at a time. Both are remembered.
- The pins are on when the app first opens, showing mammals. They hide while the elephant button's spots are open, on the Moon, and in Drift.
- Photos are from Wikimedia Commons. Every author and licence is on the card, in Settings, Sources, and in `docs/fleet/history/earth-scope/animal-photos/CREDITS.md`.
- Four animals were left out because no good free photo was found yet: polar bear, blue poison dart frog, goliath frog and ocean sunfish.
- The app file grew from 23.3 MB to 24.9 MB.
- Nothing was removed. The version before this is commit 30ceaca.
- Tested in a simulated page at phone and desktop size. Not yet seen on a real screen.

## 2027-01-02: animals around the world (elephant button)
- New elephant button at the top of the controls: "Animals around the world". Press it again, or Esc, to close.
- It opens on spots on the globe. The Layout row switches between four layouts: 1 Panel, 2 Spots, 3 Full, 4 Tour. Lane is comparing them and will say which to keep.
- Four topics: every animal group (with insects and amphibians), regions of the world, animals against heat, drought and storms, and the food chain.
- At-risk numbers are left out, and the cards say so. They belong to the IUCN Red List, which must give written permission first. The cards link to its own site.
- The sources (Catalogue of Life, Living Planet Index, GBIF, NOAA, US Fish and Wildlife Service and two studies) are named on the cards and in Settings, Sources.
- While the spots or the animal tour are open, the globe is fully lit, stops spinning and moves beside the card. Your settings come back when you close it.
- Nothing was removed. The version before this is commit f6f320f.
- Tested in a simulated page at five screen sizes, every new button and the main older ones. Not yet seen on a real screen.

## 2026-12-20: tablet crash when zooming in
- Lane reported the app crashing on a tablet when zooming in. Cause: it used more and more memory with every zoom, until the tablet closed it.
- Fixed on every device: old zoomed-in pictures are now really let go. Before, a switched-off picture was loaded straight back and never freed.
- Phones and tablets on Balanced now use the built-in 4k Earth map and 2k Moon, and keep fewer map pictures in memory. Live close-up detail is the same.
- Max on a phone or tablet keeps the 8k daytime map, with a 4k Moon and 4k night lights. Computers keep all their sharp maps.
- Tested with a tablet-size view at five places: graphics memory peaked at 272 MB (was 719 MB) and went back down after zooming out. Not yet tried on a real tablet.
- The version before this fix is commit a2436f2.

## 2026-12-20: tutorial
- New Tutorial: 12 short steps for turning, zooming, tilting, tapping, the controls panel, layers, draining the oceans, the Drift tab, the Moon and finding a place.
- It opens by itself the first time, and from the Tutorial button (key U) any time. Any step can be skipped.
- It shows touch, mouse or controller instructions to match what you are using, notices when you have done each step, and puts the globe back when you finish.

## 2026-12-20: completion build, Section 12
- New Sources screen in Settings: every dataset, who made it, its licence, the saved date and a link.
- The app rests when nothing moves, to save battery.
- Fixed: says so when live ground detail can't be reached; Ask AI asks for a question when the box is empty.
- Every control tested at five screen sizes and with no network.

## 2026-12-19: completion build, Section 11
- New look: deep sky blue panels with Earth Scope green (teal and turquoise) accents, brighter text for reading outdoors.
- Every color now lives in one list at the top of the file.
- Windows contrast themes no longer recolor the app.

## 2026-12-19: completion build, Section 10
- New "Cell towers" part in Layers. US towers: 142,083 registered structures with height, year built and owner.
- Cells worldwide: phone network cells near the middle of the view, using your own free OpenCelliD key from Settings.
- Fixed: after saving a key, the Layers buttons drop "(add key)" right away.

## 2026-12-19: completion build, Section 9
- New "Forests" part in Layers: tree cover in 2000 (green), tree cover lost 2001 to 2025 (pink), and forest by country.
- Country cards show forest area since 1990, clearing, planted and untouched forest, and a bar for each year of loss.

## 2026-12-19: completion build, Section 8
- New "Precious metal mines" part in Layers: 49,471 gold, silver and platinum-group mines from the US Geological Survey, with a card for each.
- The panel says what the list misses: it is mostly US mines, and regular updates stopped in 2011.
- Pins regroup faster when you move the globe.

## 2026-12-19: completion build, Section 7
- New "Coal reserves" part in Layers: by country (98 countries, 2025 figures) and by mine (3,782 mines). Each has a card with the figure, unit, year and source.
- Pins close together are grouped into one circle with a number. Tap it to zoom in.
- With a coal layer on, search finds its countries, mines and coalfields.

## 2026-12-19: completion build, Section 6
- New "Snow, ice and plants" button (Layers, Sun & seasons): real monthly maps from March 2000 to November 2026, saved in the app. Month slider, year slider, fast play, and the same month year after year.
- The date is always shown in the readout, and each map says which month it is.
- "Snow now" shows the real dates of NASA's newest map. Without internet it uses the newest saved month.
- Measured ice loss and the reconstructed deep past are now in two separate boxes.
- With a Windows contrast theme on, map keys keep their colors and pressed buttons can be seen.

## 2026-12-19: completion build, Section 5
- Ocean currents are now moving arrows that follow real measured flow (NASA OSCAR, average of Dec 2011 to Sep 2014). Tap the sea for speed and direction.
- Current cards show measured speeds; the old typed-in speeds had no source and were removed.
- Five new ocean lessons and six new facts, all sourced: oxygen, heat and carbon, climate and weather, food, coral loss.
- The sea level slider says right under it what it does not model.

## 2026-12-20: completion build, Section 4
- Volcano cards and the tour show only published forecasts for the next eruption, with a link, or "Not known". The app's own averages were removed.
- Flying to a volcano fits the whole mountain on screen; "See the whole volcano" button on its card.
- Volcanoes that are erupting start smoking within 800 km, with lava fountains. Fewer particles are drawn when the device is slow.

## 2026-12-19: completion build, Section 3
- The Moon's phase is now worked out for Pauline, South Carolina (was Spartanburg). Zoom to Moon opens a card with the phase and percent lit. Checked against NASA JPL Horizons.

## 2026-12-19: completion build, 1.8 and Section 2
- New "Earth + Moon" button (key B): both in one view at true size and distance. Drain moved to the top of the Oceans tab.
- Drained oceans show live ship-sonar sea floor (GMRT, CC BY 4.0) when you zoom in.
- Tapping the sea floor says whether ships measured that spot or it is filled in.
- The terrain readout names its source. Live ground works without the folders beside the app.

## 2026-12-19: completion build, Section 1
- index.html now works alone and offline (15 MB); folders are optional sharper detail. Packed by tools/earth-scope/embed.py.
- New: Internet cables (Oceans tab, OpenStreetMap) and Animals (Layers tab, live from GBIF).
- Fixed: the Moon can be looked at from Earth by tilting up; facts never repeat; Space presses buttons; tour button lights; currents open from search; controller can use the menu; every sidebar control is at least 44 px; sideways phones get the drawer; clearer offline messages.
- Removed: all quizzes (asked for).

## Dec 19, 2026: Run 1, repairs and controls
Branch `claude-code/earth-scope-runs`, from e47da62. Not committed or pushed.
- Moon marker stays on screen at the edge, so the Moon can always be found.
- Satellite cards teach what each satellite is for and why it orbits there, with source and year. Orbit figures corrected to the sources; Meteosat-12 replaces Meteosat-10 at 0 degrees.
- Free-spin switch over the poles; right-click menu off across the app.

## Dec 17, 2026: Earth Scope remaster (volcano tour, oceans, LiDAR, API key settings)
Branch `earth-scope-remaster-tour-oceans`, from main at 9be4476. Not committed or pushed until Lane's OK.
- Saved the untouched app as `originals/index-original-2026-12-17.html`.
- Step 0: control list, change plan and outside-site list sent to Lane.
- Lane approved everything ("so impliment everything"): the plan, the 13 outside sites, the sea temperature layer (reversed rainbow: blue = hot, red = cold), 1,000+ fun facts with pop-up learning, the search bar with Ask AI (Claude Opus 5.5, his own key), and the three defaults (nothing removed for "test"; build axis line, Sun arrow, overhead Sun marker and season controls; Home: Moon goes to the near side).
- Built: pop-up detail card; volcano tour (25 stops, eruption effects, live USGS alert levels); Oceans tab (sea temperature, currents, reefs, sea-level slider, charts); axis, Sun arrow, overhead Sun and seasons; live and LiDAR terrain, seafloor and coast detail, Google 3D (with key); Settings with API keys; 1,008 fun facts with "Did you know?" pop-ups, lessons and quizzes; search with Ask AI.
- Sidebar: Zoom ± and Ocean button removed, Drain is one button, Home goes to the Moon, smaller Full daylight button, Details tab replaced by the pop-up card.
- Dec 17, 2:07 PM: the computer crashed (driver power-state failure while going to sleep). No work was lost. Final tests rerun afterwards.
- After the crash: final tests rerun (search, facts, keys, Ask AI without a key, LiDAR at Charleston, Oceans, reefs, phone tour card). Fixed: searching "great barrier" before opening the Oceans tab now finds the reef (reef data loads when you click into the search box).

## 2026-12-23: fleet fix pass (two small repairs)
- Fun facts: "any left?" and the "N of M seen" count now look only at the topic's own facts. Old stored numbers can no longer make a topic say "seen all" too early or show a count like "5 of 2 seen".
- Ask AI: the Anthropic code is now loaded at one exact version (1.25.0), like the other outside libraries, so a later release cannot change it without a change here.
- Nothing else was changed. The tour, the tutorial and the packed data are as they were. The version before this pass is commit 2f2a5f7.
