# Earth Scope changelog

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
