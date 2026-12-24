# Change log: Soul-System/index.html

## 2026-12-23 (fleet fix pass)

- **What was broken:** Mission planner: a trip to "Moon (Earth)" from any planet but Earth stopped with a script error for rocket, ion drive and sail. The result stayed on "Working it out…" and a second try showed "undefined".
  **What I changed:** from another planet the Moon is now planned as a trip to Earth, the same way other moons are planned as a trip to their planet. Removed `&& b !== earthMoon` (line 5489). Earth to Moon and Moon to Earth are worked out as before.
- **What was broken:** a NASA library photo that failed to load showed a broken picture, not the message "This photo didn't load from NASA."
  **What I changed:** the apostrophe in that message is now written `didn\\'t`, the same way line 2229 does it (line 2289).
- **What was broken:** Explore by data, "Climate, ocean & ice": the first sample picture was "The rich colours of Pluto".
  **What I changed:** removed `col|` from the pattern (line 3571). The two Columbia Glacier pictures are still chosen by `ls-`.
- **What was broken:** picture viewer: after "Show: infrared" (or the other view), Download still saved the first version.
  **What I changed:** pressing the button now also points the Download link at the version on screen (line 3423).
- **What was broken:** the James Webb card held a note from the build chat: "(the questions said L1/L2: Webb is at L2; DSCOVR is at L1)".
  **What I changed:** it now reads "(Webb is at L2; DSCOVR is at L1)" (line 1827).
- **What was broken:** Mission planner, light speed: "Travel time now" and "Distance now" kept the first numbers after the date moved.
  **What I changed:** light-speed answers are now stored per day like the others. Removed `|| prop === 'light'` (line 5491).
- **What was broken:** the saved view cone setting (`ss-fov`) was read with no safety net; in a browser that blocks site storage the app would not start.
  **What I changed:** the read is now inside try/catch, with "on" as the fallback (lines 3503 and 3504).

Not changed, checked by diff: the zoom lock (lines 984 to 1040), the pentagon trail (`buildPath`, lines 1281 to 1304) and the swipe-back edge (lines 1523 to 1540). All seven changes are on other lines.

Tested with the script checker only (1 of 1 script blocks parse clean, 0 tag problems, same as the original). The page was not opened in Edge's no-window mode: it is heavy for this laptop and the first check also used no browser. The fixes were worked out by reading.

## 2026-12-23 (galaxy views build, started)

Today's version, before this build, is saved in `before-galaxy-views/index.html`. The first original in `original` is untouched.
The full plain-words log of this build is in `Soul-System/CHANGELOG.md`. The notes file is `Soul-System/soul-system-notes.md`.

- **Part 1, giant black hole at the galaxy center.** The small dot at the center is now a giant black hole (the Sagittarius A* model), drawn far bigger than real from far away and sliding smoothly to true size as you fly in. The 6 nearby black holes are small black holes from far away, not glow dots. Tapping a black hole itself works. The cards say what is exaggerated. Tested in Edge's no-window mode, phone and desktop shape, 0 script errors.
- **Part 2, ride-along view.** New "🚀 Ride along" button in the Milky Way card. The camera rides with the solar system round the galaxy, locked on the Sun, with the planets circling as labelled dots and the stars and arms moving past on the galaxy clock. "Sun ahead", "Sun beside" and "◀ Leave ride-along". The sky photo now turns with the Sun's lap. Tested at phone, phone-sideways and desktop shapes with 0 errors.
- **Part 3, wide view of everything moving.** New "🌀 Everything moving" button beside "Ride along". One shot holds the Sun, the planets and the giant black hole: the Sun's path round the black hole, and each planet's coloured path winding along with the Sun, on the galaxy clock. The card says in one line what is exaggerated. Tested at phone, phone-sideways and desktop shapes with 0 errors.
- **Part 4, gas clouds and the Pillars of Creation.** Five real gas clouds are now places in the galaxy, at their real direction, distance and size, each with a 3D model, a label, a "Fly to" button, a card with facts, light time and narration, and its real photos in the picture viewer with credits: the Pillars of Creation in the Eagle Nebula, the Cosmic Cliffs, the Southern Ring Nebula, the Crab Nebula and Cassiopeia A. Facts checked against NASA, ESA and Chandra pages; sources in the notes file. Tested at phone, phone-sideways and desktop shapes with 0 errors.
- **Part 5, intro walkthrough and section tutorials.** A first-visit intro with Skip, and a new "❓ Tutorials" button with "Play the intro again" and four quick tutorials (the guided tour, solar system controls, the galaxy, the Andromeda collision). Each step rings the real button and shows a card beside it with Back, Next and Close; the card never covers the button, and a tutorial never starts on top of the Grand tour. The controls card now scrolls on a short screen. All 39 steps tested at phone, phone-sideways and desktop shapes with 0 errors.
- **Part 6, CSS update.** Lane picked "Bolder and brighter": brighter gold, deep blue cards with a gold top edge and a glow, bigger glowing titles, glowing buttons. Style only; nothing moved or removed. One block at the end of the style sheet.

## Left for Lane

- Ask cannot answer on the GitHub page (it needs the Claude host). Lane decided on 2026-12-23: the Ask bar stays exactly as it is, on the GitHub page too. Nothing to do.
- Leftovers listed in the report (the hidden "Ask AI" button, `[data-pastgo]`, `colPausedMain`) were left alone: no effect for the person using the app.
