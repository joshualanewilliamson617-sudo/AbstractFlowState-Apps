# Soul System: change log

Every change to Soul System, in plain words. Newest build first.
The first original is kept in `docs/fleet/history/soul-system/original`.
The version from just before this build is kept in `docs/fleet/history/soul-system/before-galaxy-views/index.html`.

## Galaxy views build (started 2026-12-23)

### Part 1. Giant black hole at the galaxy center

- The small white dot at the center of the Milky Way is gone. In its place is a giant black hole: dark shadow, bright photon ring and swirling disk. It is the same model as the Sagittarius A* close-up.
- It reads as a black hole with the whole galaxy in view, on a phone and on a desktop. Past the galaxy it shrinks with the galaxy but never below a small ring.
- It is drawn far bigger than real from far away. The galaxy card says so in one line, with the live number: "Black hole at the center: drawn 517 million times bigger than real, so you can see it".
- The Sagittarius A* card says the same thing in one line.
- Zooming in: it is one model the whole way. Its size slides smoothly from "drawn giant" down to its true size, so there is no jump, pop or black screen. Zooming out slides back the same way.
- The crowd of stars round Sagittarius A* now fades in and out. Before, it popped on at 20 light-years.
- Tapping the black hole itself now works, not only its label. It opens the Sagittarius A* page with its info and narration, as before.
- The 6 black holes near us were white glow dots from far away. Each is now a small black hole (shadow, ring and disk), always smaller than the giant one. Each is still at its real direction and distance, and each can be tapped on the hole or on its label.
- While you look at something small and far away (the Sun up close, a planet system, another black hole), the far black holes are kept small in the background.
- The cards of the 6 nearby black holes now say: true size up close, drawn far bigger than real from far away.

Not changed, checked by diff: the zoom lock, the pentagon trail and the swipe-back edge. All Part 1 changes are in the galaxy code (line 4123 and below).

Tested in Edge's no-window mode at phone shape (492 x 808) and desktop shape (1256 x 708), with 0 script errors:
- whole-galaxy view, 2.5 and 3 million light-years out, and back;
- tapping the black hole (not its label) flies to the close-up and opens the page with the narration player;
- close-up is exactly true size (times 1);
- zooming out from the close-up in 13 steps to 3 million light-years;
- Back out, Sun's neighbourhood, tapping a nearby black hole (V404 Cygni), its close-up at true size, and Back to Solar System.
Checked by reading only: real finger pinches and a real phone screen. Edge's no-window mode cannot go narrower than 492 px.

### Part 2. Ride-along view

- New button in the Milky Way card, in the row with the other views: "🚀 Ride along".
- The camera flies in and rides with the solar system as it travels round the galaxy. You sit behind the Sun, facing the way it is heading.
- The planets are coloured dots with name labels, circling the Sun on their true-size orbits.
- The stars and spiral arms move past. The ride uses the galaxy clock that was already there: Reverse, Pause, the speeds and Today.
- You stay locked on the Sun. Drag to look around, pinch or scroll to zoom. Zoom stops at 2 times the Earth-Sun distance on the way in and 200,000 light-years on the way out, so you cannot fall out of the ride.
- As the Sun's path curves, the view swings round with it, so "ahead" stays ahead. Your own turning and zooming carry on from there.
- A box at the top of the card shows while you ride: "Sun ahead", "Sun beside" and "◀ Leave ride-along". If you hide the card, a "◀ Leave ride-along" pill stays on screen.
- Leaving puts you back where you were (the whole-galaxy view, or the Sun's neighbourhood if you started close in).
- The ride also ends by itself if you fly somewhere else, go back to the Solar System or start the collision.
- The box says in plain words what is not real: the planets are slowed down to about 2 months a second so you can watch them, and the stars are a sample held still so you can see the motion.
- The still photo of the sky is dimmed while you ride, so the moving stars are what you see. The slow auto-turn waits while you ride and comes back after.
- Fixed along the way: the sky photo in the galaxy view now turns with the Sun's lap. Before, the photo's bright center stayed put while the galaxy model turned.
- The ride's own 3D pieces (8 planet dots and their labels) are removed when you leave.

Not changed, checked by diff: the zoom lock, the pentagon trail and the swipe-back edge. All Part 2 script changes are in the galaxy code.

Tested in Edge's no-window mode at phone shape (492 x 808), desktop shape (1256 x 708) and phone-sideways shape (820 x 298), with 0 script errors:
- starting the ride, arriving 150 times the Earth-Sun distance behind the Sun (95 on a wide screen), 8 planet dots and labels;
- the clock moving the Sun 38 million years while the planets moved round their orbits; Reverse and Today;
- "Sun beside"; the zoom limits both ways, still in the galaxy scene;
- leaving by the box button, by the pill with the card hidden, and by pressing "Ride along" again: each went back to the whole-galaxy view with the limits and auto-turn restored and the planet dots removed;
- "Fly to Sagittarius A*" while riding ended the ride and arrived; "Back to Solar System" while riding landed on the Sun at the usual distance; starting the collision while riding ended the ride.
Checked by reading only: real finger drags and pinches while riding.

### Part 3. Wide view of everything moving through the galaxy

- New button in the Milky Way card, beside "Ride along": "🌀 Everything moving".
- One shot holds the Sun, the planets and the giant black hole. The view circles the center of the galaxy from far enough out to hold the Sun's whole path.
- The gold line is the Sun's path round the black hole (the one the galaxy view already draws, with its wave).
- A drawn-big solar system sits on the Sun: 8 coloured planet dots with name labels, each on its orbit ring, in the real plane of the planets (tilted about 60 degrees to the galaxy's disk).
- Each planet leaves a coloured line behind it, so you see its path winding along with the Sun as the Sun moves.
- It uses the same galaxy clock: Reverse, Pause, the speeds and Today. With Reverse, the lines trail the other way.
- Drag to turn, pinch or scroll to zoom, by touch and mouse.
- A box at the top of the card shows while you are in the view, with "◀ Leave this view". If you hide the card, a "◀ Leave this view" pill stays on screen.
- The box says in one plain line what is exaggerated: the planets' orbits are drawn about 100 million times bigger than real with the outer ones squeezed closer, the Sun, planets and black hole are drawn far bigger than real, and each planet lap you see stands for millions of real laps.
- The small black holes near the Sun are drawn smaller in this view, so they do not hide the planets.
- The view ends by itself if you start the ride-along, fly somewhere else, go back to the Solar System or start the collision.
- The view's own 3D pieces (8 dots, 8 rings, 8 lines and their labels) are removed when you leave.

Not changed, checked by diff: the zoom lock, the pentagon trail and the swipe-back edge. All Part 3 script changes are in the galaxy code.

Tested in Edge's no-window mode at phone shape (492 x 808), desktop shape (1256 x 708) and phone-sideways shape (820 x 298), with 0 script errors:
- starting the view: the Sun, all 8 planets and the black hole on screen together, with labels;
- the clock moving the Sun and the planets; Reverse; zooming in to 55,000 and out to 1.6 million light-years;
- leaving by the box button and by the pill with the card hidden: back to the whole-galaxy view, every piece removed;
- swapping straight to ride-along and straight back;
- "Fly to Sagittarius A*" from the view, starting and leaving the collision from the view, and "Back to Solar System" from the view: each ended the view cleanly.
Checked by reading only: real finger drags and pinches in the view.

### Part 4. Gas clouds and the Pillars of Creation

- The Pillars of Creation are now a real place in the galaxy, inside the Eagle Nebula, at their real direction and distance (about 6,500 light-years) and their real size (the tallest pillar is 4 light-years).
- Fly there and you see three towers of dark gas and dust in 3D, rising from a dust cloud, with glowing tops, young stars inside and the pink Eagle Nebula all round. Turn round them and they have depth.
- The card has "Close on the Pillars" and "The whole Eagle Nebula" (70 by 55 light-years, with its cluster of hot young stars).
- Four more real gas clouds were added the same way. They are the ones that already had photos in the gallery:
  - the Cosmic Cliffs in the Carina Nebula (7,600 light-years away, peaks 7 light-years high);
  - the Southern Ring Nebula (2,500 light-years away, nearly half a light-year across);
  - the Crab Nebula (6,500 light-years away, 6 light-years wide);
  - Cassiopeia A (11,000 light-years away, 10 light-years across).
- Each cloud has a pink "☁" label in the galaxy view and a "Fly to" button in a new "Gas clouds" row in the Milky Way card.
- Tap a cloud's label to fly in. Tap it again, or "◀ Back out", to back out.
- Each cloud has an info card with facts, how long its light takes to reach us, and the narration player.
- Each card shows that cloud's real NASA, ESA, Hubble, Webb or Chandra photos. Tap one to open it in the picture viewer, with its credit line. The Pillars and the Southern Ring also have their compare buttons.
- Every distance, size and fact was checked against NASA, ESA or Chandra pages. The sources are listed in `Soul-System/soul-system-notes.md`.
- Each card says plainly that the shapes are a hand-made 3D model based on the photos, and where NASA's own pages give two different distances.
- You arrive seeing each cloud from the Sun's side, the way the telescopes see it.
- From far away a cloud is a small pink glow. Its 3D model is built when you come close and removed when you fly away, and all are removed when you go back to the planets. On a phone the models use 60% as many dots.

Not changed, checked by diff: the zoom lock, the pentagon trail and the swipe-back edge. All Part 4 script changes are in the galaxy code, plus one line in the picture viewer's list of picture sets.

Tested in Edge's no-window mode at phone shape (492 x 808), desktop shape (1256 x 708) and phone-sideways shape (820 x 298), with 0 script errors:
- the 5 new "Fly to" buttons; flying to each of the 5 clouds; each card's title, light-time line, narration player and photo count;
- at the Pillars: turning round them, "The whole Eagle Nebula", opening a photo in the picture viewer (5 pictures in its set, credit shown);
- at the Southern Ring: the compare button opened the side-by-side view;
- "◀ Back out" and tapping the cloud again both backed out, and the model was removed;
- flying from one cloud to another removed the first model; "Back to Solar System" from a cloud removed all models and landed on the Sun.
Checked by reading only: tapping a cloud's label (it uses the same code path as the black hole labels, which was tested in Part 1), and real finger touches.

### Part 5. Intro walkthrough and section tutorials

- The first time the app opens, a short intro walkthrough plays: 8 steps on the main topics (looking around, time, the Grand tour, the Milky Way, Bodies and info, the other tools, and where the tutorials are). It has a Skip button.
- New button in the controls: "❓ Tutorials". It opens a small menu with "▶ Play the intro again" and four quick tutorials:
  - The guided tour (6 steps);
  - Solar system controls (8 steps);
  - The galaxy (10 steps, with the giant black hole, Ride along, Everything moving and the gas clouds);
  - The Andromeda collision (7 steps).
- Each step puts a gold ring round the real button and a small card beside it that says what the button does. The card has Back, Next and Close. On the last step, Next becomes "Done".
- The card is placed beside the button it points at (below, above, right or left, wherever there is room) and never on top of it. It follows the button if the screen turns or the card scrolls.
- A tutorial takes you where its buttons are. The galaxy tutorial flies out to the galaxy. The collision tutorial starts the collision. The solar system tutorial brings you back to the planets.
- The guided tour tutorial shows the tour's card as an example so it can point at its real buttons, without starting the tour. The card goes away again when the tutorial ends.
- While a tutorial is open, taps go to the tutorial only, so nothing behind it gets pressed by mistake. Escape closes it; the arrow keys step back and forward.
- A tutorial never starts on top of the Grand tour. If the tour is playing, the menu says "End the tour first". Starting the Grand tour closes any tutorial. The intro waits for a visit when the tour is not playing.
- The intro remembers that it has played (saved on your device). If the browser blocks saved settings, it simply plays on each visit.
- Fixed along the way: on a phone held sideways the controls card was taller than the screen and its bottom buttons could not be reached. The controls card now scrolls when the screen is short.

Not changed, checked by diff: the zoom lock, the pentagon trail and the swipe-back edge.

Tested in Edge's no-window mode at phone shape (492 x 808), phone-sideways shape (820 x 298) and desktop shape (1256 x 708), with 0 script errors:
- the intro starting by itself on first open, with Skip; the Tutorials menu and its 5 buttons; "Play the intro again"; Back and Next;
- every step of all 5 tutorials (39 steps) on all 3 screen shapes: each step that points at a button had its ring on that button, the card did not cover it, and the card was fully on screen;
- the galaxy tutorial flying to the galaxy and the collision tutorial starting the collision by themselves;
- picking a tutorial while the Grand tour plays: refused with the message; starting the Grand tour while a tutorial is open: the tutorial closed;
- the whole zoom range once more with everything in: from Earth out to 3.7 million light-years (past Andromeda) and back in to the planets, with no black screen.
Checked by reading only: real finger taps on the tutorial buttons, and the Escape and arrow keys.

### Part 6. CSS update: bolder and brighter

Lane picked the look "Bolder and brighter" (stronger colours, bigger titles, glowing buttons).

- Colours: brighter gold, deeper blue-black cards, brighter white text, and a cyan second colour for small notes.
- Cards: a deep blue fade, a gold top edge and a soft blue glow round each one.
- Titles: bigger, with a gold glow. "Soul System" went from 26 to 34 px on desktop; card titles are 3 to 6 px bigger. On a phone they are a little smaller so they still fit.
- Buttons: bolder text, a blue glow, and a gold glow when you hover, press or switch one on. The Grand tour button and the other gold buttons glow gold all the time.
- The round "show" pills, the view boxes (Ride along, Everything moving) and the light-time banner are brighter too.
- It is style only. No button, card or feature was moved, renamed or removed, and no script code was changed.
- The Ask bar works the same and says the same. It does pick up the new card colours, so it matches the rest of the page.
- People who turn off motion on their device get no button press movement.

Tested in Edge's no-window mode, 0 script errors: screenshots of the full page at phone (500 x 900), phone-sideways (844 x 390) and desktop (1256 x 708) shapes; the intro, guided tour and solar tutorials (22 steps) again at sideways shape with the bigger titles: every ring on its button, no card covering it, all on screen.
Checked by reading only: the galaxy and collision cards in the new look (they use the same card, title and button styles).
