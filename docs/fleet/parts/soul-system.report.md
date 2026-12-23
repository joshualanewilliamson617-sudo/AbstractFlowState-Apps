## Soul System

- **Path:** `Soul-System/` (entry `Soul-System/index.html`)
- **Status:** minor problems
- **Read:** all 5,944 lines of `index.html` (the checker and python both count 5,944), every line except the data lines below. No notes file exists for this app. The 12 pictures were listed by name and not opened.
  - Stepped over, after identifying each with python on the real file:
    - lines 1617 to 1630: `const HZ = {…}`, the saved NASA JPL Horizons tracks for 14 spacecraft (v1, v2, nh, clip, clipFine, jwst, dscovr, juno, mro, ody, mex, tgo, hope, maven). A pattern test showed they hold numbers only.
    - line 2317 (67,139 characters): `const SIG_IMG = {…}`, the catalog of 91 picture records. It loads with python's `json`, and every key is the same as its record's `id`.
  - Long lines that were read in full: 693 (a paragraph of help text), 2318 (`SIG_LIVE`, 5 live picture records) and 2319 (`SIG_PAIRS`, 6 compare pairs).
  - three.js r128 and OrbitControls come from two outside addresses (lines 698 and 699) and were not read. No copy is in the repo.
- **Script check:** pass. `fleet_check.py`: 1 of 1 inline script blocks parses clean, 0 tag problems, 286 ids defined, 201 asked for, 0 not found, no duplicate ids, no duplicate function names, no `console.log`. There are no separate `.js` files. Because the checker tests spelling only, names used before their line were also checked by reading and with two python passes over every top-level statement: none runs before it is declared.
- **Controls checked:** 125 controls in the page's HTML (107 buttons, 10 inputs, 4 drop-downs, 2 fold-out sections with their 2 headings) and 74 control templates built in code (51 buttons, 4 inputs, 4 drop-downs, 15 links). All 199 have real code behind them. 124 of the 125 HTML controls can be reached; one, "Ask AI" in the Controls card, is always hidden by the style sheet (see Leftovers). Two do not do their full job: the Ask button on the GitHub page (problem 3) and Download after switching to the other view (problem 5). Also checked: 79 `addEventListener` calls, the keys, tap and double-tap picking, and the 16 "Fly to" buttons, each of which has a place in the code with the same id.

### Local files

- The page asks for 12 local files, all through `'textures/' + name` (lines 3973 to 3985 and 4011): `sun.jpg`, `venus_atmosphere.jpg`, `mars.jpg`, `jupiter.jpg`, `saturn.jpg`, `uranus.jpg`, `neptune.jpg`, `moon.jpg`, `earth_day.jpg`, `earth_night.jpg`, `saturn_ring.png`, `stars_milky_way.jpg`.
- All 12 exist in `Soul-System/textures/` with the exact same upper and lower case.
- The folder holds exactly those 12 files. No picture is unused.
- Mercury and Pluto have no picture file; they are painted in code. A picture that fails to load keeps its painted stand-in.
- No path starts with "/" and nothing points at a folder on this laptop.

### The three features that must stay

All three are present, and by reading they work.

- **Zoom lock** (lines 984 to 1040, and 1543 to 1576): `setFollowing` turns off sliding and makes two fingers zoom and circle (line 992). Each frame `follow()` moves the camera and its target by the body's own motion and sets the closest zoom to 1.25 times the body's size, so the lock holds at any zoom. `zoomBy` keeps the lock. Only a slide or fly (`userMoved`, line 2722) or Release camera ends it. A tap must be one pointer, under 600 ms and under 5 px, so a pinch cannot pick a planet. The galaxy view applies the same lock (line 4512).
- **Swipe-back edge** (lines 1523 to 1540): `EDGE_PX = 24`. Window-level listeners in the capture phase stop a touch on the 3D view that starts less than 24 px from the left edge, and its later move, end and cancel events, for both touch events and pointer events. The 3D controls never see that touch.
- **Pentagon trail** (`buildPath`, lines 1281 to 1304; used by `showTrailAndGoHome` at 1305 and `keepPrevious` at 1331): the free-flight path is drawn as a line from blue to gold with five `THREE.ArrowHelper` markers at 1/6 to 5/6 of its length, a "Start" label, a gold dot and a "You were here" label. The path before it is kept at 0.35 opacity. The word "pentagon" is not in the code. The five-sided look comes from the arrow head that three.js r128 draws with 5 sides; that is from knowledge of the library, since its file is loaded from outside and was not read here.

### Problems

1. **Mission planner breaks for a trip to Earth's Moon from another planet** (lines 5488 and 5532, sure): set From to Mars (or any planet but Earth) and To to "Moon (Earth)". The code treats the Moon as its own destination round the Sun, but the Moon has no Sun-orbit numbers, so line 5532 stops with an error for rocket, ion drive and sail. The result box stays on "Working it out…", no path is drawn, and the "All four ways" table is not filled. A second try shows "undefined" as the time, because the half-made answer was already stored (line 5491). It also happens when a trip from Earth to the Moon is open and From is then changed. Light speed alone still works. **Fix:** on line 5488 remove `&& b !== earthMoon`, so from another planet the Moon is planned as a trip to Earth, the same way other moons are planned as a trip to their planet. Earth to Moon and Moon to Earth are not changed by this (they are handled by `isMoon` on line 5504). Not run, worked out by reading.
2. **NASA library photo that fails shows a broken picture, not the message** (line 2289, sure): the `onerror` text sits inside a template string, where `\'` becomes a plain `'`. The browser then gets `…>This photo didn't load…` inside a quoted string, which is a script error, so the message "This photo didn't load from NASA." never appears. **Fix:** write `didn\\'t` on line 2289, the way line 2229 does.
3. **Ask cannot answer on the GitHub page** (lines 1376 and 1428, sure, needs Lane): Ask uses `window.claude.use('sample')`, which only exists inside claude.ai. On the GitHub page the Ask bar is still at the top of the screen and every question gets "AI answers are not available in this view. Open the page in claude.ai while signed in to ask questions." **Fix:** Lane picks one: hide the Ask bar when `window.claude` is missing, or leave the bar and its message as they are.
4. **A Pluto picture is shown under "Climate, ocean & ice"** (line 3570, sure): in Explore by data, the sample pictures are chosen by a pattern on the picture id. The piece `col` is meant for the Columbia Glacier pictures but also fits `nh-color`, so "The rich colours of Pluto" is the first sample shown. **Fix:** remove `col|` from the pattern on line 3570 (the Columbia pictures are named `ls-col…` and are already covered by `ls-`).
5. **Download gives the original after switching to the other view** (lines 3368 and 3423, sure): in the picture viewer, the Download link is written once when the picture opens. Pressing "Show: infrared" (or the other view the picture offers) changes the picture but not the link, so Download still saves the first version. **Fix:** in the `#svAlt` handler on line 3423, also set the Download link's `href` to `sv.alt ? m.alt.fu : m.fu`.
6. **A note from the build chat is in the James Webb card** (line 1827, sure): the card text says "(the questions said L1/L2: Webb is at L2; DSCOVR is at L1)". "The questions said" means nothing to a reader. **Fix:** change it to "(Webb is at L2; DSCOVR is at L1)".
7. **Light-speed "travel time now" goes out of date** (line 5490, sure): answers are stored so they are not worked out twice. Rocket, ion and sail answers are stored per day, but a light-speed answer is stored with no day. After the date moves (for example after "Show it" speeds time up), "Travel time now", "Distance now" and the light row of the table still show the first numbers until the page is reloaded. **Fix:** on line 5490 remove `|| prop === 'light'` so light answers are also stored per day.
8. **One saved setting is read with no safety net** (line 3503, possible): `localStorage.getItem('ss-fov')` runs while the page loads and is not inside try/catch. Every other read and write is. In a browser that blocks site storage this line would stop the script, and the app would not start, since the drawing loop starts on the last line. **Fix:** `let on = true; try { on = localStorage.getItem('ss-fov') !== '0'; } catch (_) {} const fov = {on};`.

### Could not be proven by reading

- Whether the page draws, frame rate, real touch and the voices on a real phone. No browser was used, as asked.
- three.js and OrbitControls load from outside. If either address fails, the page is blank. Their code was not read.
- Each live source (CelesTrak, NASA, NOAA) was read for its failure path, and each has a plain message. The addresses were not called.
- Ending the tour on its last stop (the galaxy) leaves the view zoomed out past the edge of the solar system, so the next frame switches to the Milky Way view (lines 3940 to 3945 and 4534 to 4537). The code comment says ending elsewhere is pulled in to avoid a jump; at the galaxy stop it is left as it is. This reads as meant.

### Leftovers (no effect for the person using the app)

- Line 476: the "Ask AI" button in the Controls card has code (line 1444) but line 44 of the style sheet hides it at every screen size, and the class it switches (`closed` on the Ask bar) has no style rule. The Ask bar is always shown, so nothing is lost.
- Line 3427: `[data-pastgo]` is listed in a click handler, but nothing in the page has that attribute and no branch uses it.
- Line 4684: `colPausedMain` is declared and never used.
- The narrator has no script for the Light, Trips and Stand here cards. Their player is built hidden (line 3094), so nothing shows.
- No `console.log`, no commented-out code blocks, no "TODO", "coming soon" or lorem ipsum, no empty tab. Four kinds of data in Explore (Magnetic fields, Particles, Gravity, Exoplanets) show a sentence in place of sample pictures, "This is measured, not photographed"; that is written on purpose and still lists the spacecraft.

### Checked and fine

- Loads: doctype, `</html>` and `</body>` present; 3 of 3 script tags and 2 of 2 style tags close.
- Saving: `ss-tle-v1`, `ss-starlink-v1`, `ss-narr-v1`, `ss-fov` and `ss-weight` are each written and read under the same name. No key is written and never read. The four `JSON.parse` calls (lines 2077, 2104, 3072, 5848) are inside try/catch, with a fallback.
- Phone: viewport tag present; 33 pointer handlers and 6 touch handlers; 11 `@media` rules; below 1,180 px the Ask bar becomes full width; no fixed width of 480 px or more.
- Picture ids: all 86 picture ids named in code, and both halves of every compare pair, exist in the catalog. `live-ground` and `live-rover` are handled by their own code.
- "Fly to": all 16 `data-go` ids (2 places, the collision, 6 black holes, 7 planet systems) have matching entries; all 6 `data-act` values have a branch.
- Stand here and the planner: all 9 planets and Pluto have an entry in the surface table (35 worlds in all); every time speed the code sets is in the speed list.
- The word "brain": not in the page.
- No price, payment or login code. No API key for an AI service. The only key in the page is NASA's public `DEMO_KEY` (line 3618).

### Checker flags that turned out fine

- "1 control whose id never appears in any inline script: `askGo`" (line 512): it is the submit button of the form `#askForm`, and the form's submit handler is on line 1420.
- "fixed width `min-width:761px` in `#pillCompass`" (line 276): it is a media rule, `@media (min-width:761px) and (max-height:900px)`, not a fixed width.
- "fetch calls: 11": all go to the outside sources named in the description (lines 2081, 2100, 2215, 2240, 2251, 2255, 2258, 2279, 2293, 3212, 3618), each inside try/catch or a caller that shows a message.
- "localStorage key `key`" (lines 2077, 2087, 2102, 2104): a variable that holds `ss-tle-v1` or `ss-starlink-v1`.
- "JSON.parse on line 2104": inside an outer try; a bad saved copy ends in the "couldn't load" state with a retry button.
- "3 inline handlers": two `onerror` on pictures (one is problem 2) and one that hides the picture-of-the-day box if its picture fails.

## After the fix (2026-12-23)

- **Status:** minor problems (one left, and it needs Lane).
- **Fixed (7), all in `Soul-System/index.html`:**
  - Problem 1: Moon trips from another planet now plan as a trip to Earth (line 5489).
  - Problem 2: the "This photo didn't load from NASA." message now shows (line 2289).
  - Problem 4: Pluto is no longer under "Climate, ocean & ice" (line 3571).
  - Problem 5: Download follows "Show: infrared / original" (line 3423).
  - Problem 6: the build-chat note is gone from the James Webb card (line 1827).
  - Problem 7: light-speed answers are stored per day (line 5491).
  - Problem 8: the `ss-fov` read is inside try/catch (lines 3503 and 3504). Proven by reading: it was a top-level statement outside any try.
- **Left:**
  - Problem 3 (Ask on the GitHub page): needs Lane. Not changed.
  - The leftovers (hidden "Ask AI" button, `[data-pastgo]`, `colPausedMain`): left; harmless, and removing them was not needed.
- **The three kept features:** zoom lock (lines 984 to 1040), pentagon trail (lines 1281 to 1304) and swipe-back edge (lines 1523 to 1540) are unchanged; the diff has no change on those lines.
- **Checks:** fleet_check: 1 of 1 script blocks parse clean, 0 tag problems, 0 ids missing; same as the untouched original. fleet_run was NOT used: the page is heavy for this laptop, so the fixes rest on the parse check and on reading.
- **Original kept:** `docs/fleet/history/soul-system/original/Soul-System/index.html`. Changes logged in `docs/fleet/history/soul-system/CHANGELOG.md`.
