# Number Field Volume: notes

- **File:** `numberfield-volume.html` (93306 bytes)
- **Live link:** https://joshualanewilliamson617-sudo.github.io/AbstractFlowState-Apps/numberfield-volume.html
- **Home page:** Science & math. It is also a tab in "Where are you going?" (`where-are-you-going.html`).
- **History:** `docs/fleet/history/numberfield-volume/`. `before-2027-01-01.html` is the page before the update below.

## What it is

Number Field as a solid: a lattice of numbers cut into a shape, with the cells that meet the rules lit. Stars, black holes, planets, clouds and generators are seeded from the field. Particles move under gravity.

## Added 2027-01-01 (Lane's request)

- **A still object.** A new "still object" part in the controls, under gravity.
  - Tick "place a still object". Pick a shape: sphere, cube, disc, cylinder or torus.
  - Set its size and its mass, and move it left-right, up-down and near-far.
  - It stays where it is put. It does not move.
  - Particles are pulled by it and slide round it. None pass through.
  - It uses the same gravity dials as everything else: strength, falloff, reach, attract or repel.
- **The force on it, with the numbers.** The readout shows Newton's equation, F = G · m · M ÷ r^falloff, the value of each letter, how many particles are in reach, the strongest single pull worked out, all the pulls added up as (x, y, z), the size of that total, and what the total would be if none cancelled.
  - A white arrow on the object shows which way the particles pull it.
  - A sphere pulls as if its mass sat at its centre (that is exact for a sphere). Any other shape is cut into 64 equal pieces and each piece pulls from where it is.
  - One particle counts as mass 1.
- **Larger space.** The size dial now goes to 96 (was 56). 96 is 884,736 places. You can also pull the view back further (420, was 240).
- Nothing was removed. Lane said more will be added to this.

## For the next session

- The new code is one block marked "the still object (added 2027-01-01)", just above "camera and projection". Three one-line hooks call it: two in `stepParticles`, one in `draw`.
- The object is not saved and is not part of a "world". It starts off each time the page opens.
- **After any change to this file, rebuild "Where are you going?":** `python docs/fleet/history/where-are-you-going/build/build.py`.

## Check (2027-01-01)

- Cloud browser at 1440 and 390 px wide. The total force was worked out again by the test from the live particles and agrees with the app. The strongest pull matches G × m × M ÷ r². For every shape, no particle was found inside. Moving, sizing, mass and repel work. Size 96 builds in about 0.3 s and runs at 60 frames a second there. 0 script errors.
- Not tried on a real phone. Size 96 may be slower on the 4 GB laptop or a phone.

## Added 2027-01-01, later: clearer Hide button

- The small x at the top of the controls is now a clear **Hide ×** button. The **controls** button brings the panel back. The H key still works.
