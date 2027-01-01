# White Hole: notes

- **File:** `entangle3d.html` (58179 bytes)
- **Live link:** https://joshualanewilliamson617-sudo.github.io/AbstractFlowState-Apps/entangle3d.html
- **Home page:** Science & math. It is also a tab in "Where are you going?" (`where-are-you-going.html`).
- **History:** `docs/fleet/history/entangle3d/`. `before-2027-01-01.html` is the page before the update below.

## What it is

A galaxy collision. In the **Match** you wind one spiral galaxy, a rival answers it, and whoever holds 68% of the mass wins.

## Added 2027-01-01 (Lane's request): Build mode

Two buttons at the top of the controls: **Match** and **Build**. The match is as it was. Build is a free space with no winner.

- **The space.** Set how wide it is, from 400,000 to 4,000,000 light-years, and its shape: circle, square, oval, ring, or open with no edge. Matter that reaches the edge turns back.
- **What a tap adds.** Pick one, then tap the field:
  - **Galaxy:** uses the spiral dials above it (band curvature, arms, disk radius, core mass, gas). Up to 8.
  - **Gas cloud:** 2,000 to 60,000 light-years across.
  - **Star:** one star of 1 to 130 Suns.
  - **Black hole:** 1 million to 66 billion Suns. It pulls like any other centre and swallows stars.
- **Release gravity** starts it. **Pause**, **Undo last** and **Clear space** do what they say. You can keep adding while it runs.
- A scale bar in light-years and a clock in years are drawn bottom left.

## Added 2027-01-01, later: Hide button

- A **Hide** button sits at the top of the controls panel. The **Controls** button brings the panel back. The H key still works.

## True scale (Lane: "scale correctly")

The field's own numbers fix the scale. A galaxy like ours spins at a flat 220 km/s, and in this app that speed is 8.4.

- **Distance:** 1 step of the field = 100 light-years. The default galaxy (radius 420) is 84,000 light-years across. Ours is about 100,000.
- **Time:** 1 second of the app's clock = 8.4 x 100 light-years / 220 km/s = 1.14 million years. A full match (630) is about 720 million years, which is how long real galaxy mergers take.
- **Mass of a centre:** with those two, a centre marked "40M" pulls like about 82 billion Suns. That is the inner mass of a galaxy like ours. A black hole in Build mode is put in with this same rule, so a 4.3 million Sun black hole (ours) is far too light to steer a galaxy, as in nature.
- **Not to scale, and said so on the page:** the dots (each stands for many stars), and how close a star must pass a centre to be swallowed (true distance would be too small to ever see).

## For the next session

- New code is one block marked "build mode (added 2027-01-01)", just above "boot". Everything in it is skipped unless `B.on` is true. Eleven one-line hooks in the old code call it.
- Galaxies in Build mode take turns being gold and blue, because the app only has those two colours.
- After the third galaxy, each new one is drawn with about half the dots, to keep it moving on a phone.
- Build mode is not saved. Save and Load are the match's and are hidden in Build.
- Pan and zoom use the mouse, as before. There is still no finger drag to pan.
- **After any change to this file, rebuild "Where are you going?":** `python docs/fleet/history/where-are-you-going/build/build.py`.

## Check (2027-01-01)

- Cloud browser at 1440 and 390 px wide: Build opens an empty space; taps add galaxies, a cloud, stars and a black hole where tapped; a tap outside the space is refused; release runs with no winner and no bad numbers; nothing crosses the edge in any shape; pause, undo, the 8 galaxy limit and clear work; switching back gives a normal match that still runs. 0 script errors.
- About 45 frames a second there with 5,300 bodies. A full space (8 galaxies) is about 10,000 bodies and will be slower on a phone or the 4 GB laptop.
- Not tried on a real phone.
