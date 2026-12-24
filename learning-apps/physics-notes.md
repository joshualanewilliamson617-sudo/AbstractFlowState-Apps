# Physics: notes

- **File:** `learning-apps/physics.html` (85679 bytes, 661 lines)
- **Original:** `docs/fleet/history/learning-apps-physics/original/` (untouched), change log beside it.
- **Built:** in Claude chat, last updated 2026-12-22. Filed in the repo 2026-12-24.
- **Live link:** https://joshualanewilliamson617-sudo.github.io/AbstractFlowState-Apps/learning-apps/physics.html

There is a second, bigger app also titled "Physics" (`physics-lab-on-scales.html`). These notes are for the smaller one.

## What it is

A physics course on a black screen with 19 lessons, from cosmology down to string theory.
Each lesson has six steps: symbols, history, definitions, thinking questions, a film-style lecture and a lab.

## Sections

- **Top bar:** Basics / Advanced switch (algebra or calculus form of each equation), Read aloud on/off (the browser's own speech), and a day-streak counter.
- **Lesson:** six swipeable cards with tabs: Symbols, History, Definitions, Questions, Lecture, Lab. Arrow keys also move between cards. The last card's button goes to the next lesson.
  - Questions: three open questions per lesson, each with a hint and a box to type your thinking (saved).
  - Lecture: opens a full-screen "old theater film" drawn on a canvas. It builds the equation piece by piece. Buttons: Close, Pause, Replay, Speed (1×, 1.5×, 2×). Escape closes it.
  - Lab: build the equation from tiles (two tiles do not belong), sliders that work out the basic equation live with a glowing dot, a "See it around you" list, and "Explain it back" (type it, press Compare, the ideas you used turn green; this is a plain word match, no AI).
- **Pillars:** the list of all 19 lessons by group (Universe, Everyday, Fields, Atoms, Particles) with percent done, today's thinking question, constants you can tap to see every lesson they appear in, and 4 bonus lessons that unlock at 3, 7, 14 and 30 day streaks.
- **Zoom:** a canvas that zooms from the observable universe (10^27 m) down to the Planck length (10^-35 m). Slider, mouse wheel, drag, 16 stop buttons, Play zoom, and Open lesson for the thing in view. Between about 10^-19 and 10^-33 m nothing is drawn (no stop sits in that range).
- **Review:** spaced review of symbols and equations after 1, 3, 7, 21 and 60 days (Show, Again, Got it), and a "Symbol deck" of flip cards for every symbol met so far.
- **News:** 11 fixed physics news items written into the file, each tagged Confirmed, Preliminary or Contested, each with a "Play reel" button that shows it in the film player. The page says they were checked on Dec 14, 2026. Nothing is fetched.
- **Profile:** pick or add a learner, see streak, days learned, lessons complete and progress per lesson.

No price, payment step, login or outside AI/API call anywhere in the code.

## What it loads from the internet

- Line 8: preconnect to `https://fonts.googleapis.com`.
- Line 9: Google Fonts style sheet (Space Grotesk and Cormorant Garamond).
- With no connection the app still runs fully. Text falls back to the device's own sans and serif fonts.
- Nothing else. No fetch, no scripts from outside.

## What it saves

- localStorage key `physicsApp:v1` (lines 414 to 418): one object with the current profile name and, per profile: level (basics or advanced), read aloud on/off, last lesson, steps done per lesson, days learned (last 400), typed thoughts, and review cards with due dates.
- Read back with a try/catch and a fresh default if it is missing or damaged.

## Code check (2026-12-24, read only, nothing fixed)

- **Status:** minor problems
- **Read:** all 661 lines. Nothing stepped over. No line is over 1500 characters.
- **Loads:** yes. Doctype, head, body and closing tags are all there; 1 script and 10 style blocks all close; no local paths.
- **Script check:** 1 of 1 script blocks parse clean.
- **Controls checked:** 49 kinds of control (buttons, tabs, sliders, text boxes, canvas tap/drag/wheel, 3 keys). All 49 have working code behind them. 2 of them misbehave in some cases (problems 1 and 2).
- **Phone and desktop:** viewport tag present, safe-area padding, buttons 40 to 56 px tall, cards swipe by scroll-snap, zoom canvas uses pointer events with `touch-action:none`. Desktop has arrow keys, Escape and the mouse wheel. No fixed widths that break a phone.
- **Placeholder pages:** no empty pages. Four pieces of visible text promise things that are not in this file (problem 4).
- **Only works inside Claude:** nothing in the code. No `window.claude`, `window.storage`, `postMessage` or fetch. Line 7 is a `claude:search` meta tag left from the artifact; it does nothing on the GitHub page. The News note on line 177 talks about a "weekly breakthrough check that notifies you"; that was a Claude chat feature and no code for it is in this file, so on the GitHub page the news list never changes.
- **"brain" in visible text:** none. The app says "mind spinner".

### Problems

1. **Replay (or close and play again) makes the film run double speed and cut steps short** (lines 495 to 502 and 532, sure): each film step waits on a timer or on the speech ending. Opening a new film does not cancel the old film's waiting timer, so the old timer moves the new film on as well. Two chains then run side by side and each step is cut off early. With Read aloud on, each cut-off speech also fires the next step, so the lecture can race to the end. **Smallest fix:** in `step()` remember the film object (`const f=film`) and have the timer and speech callbacks call `next()` only if `film===f`.
2. **Dragging the zoom picture with a mouse opens a lesson when you let go** (lines 650 and 652, sure with a mouse, possible with touch): the canvas zooms on drag, but it also opens the lesson on any click, and the browser sends a click at the end of a mouse drag. **Smallest fix:** note in `pointermove` that a drag happened and skip the canvas `onclick` once when it did.
3. **Two lab sliders cannot start on their written start value** (lines 560 and 575, sure): the star temperature slider starts at 5772 K but its step is 100 from 2000, so the browser snaps it to 5800 and the Sun reads about 1.02 × the Sun, not 1. The mass slider in Quantum field theory starts at 0.511 (the electron) but its step is 1 from 0, so it snaps to 1. **Smallest fix:** give those two sliders a step that fits the start value (for example step 1 for temperature, step 0.001 for mass).
4. **Visible text promises things this file does not have** (lines 177, 264, 288, 296, sure, needs Lane): "The weekly breakthrough check ... is not switched on yet" (News), "lives in the science lab build" (Classical mechanics), "merges with Wavebench ... and Cymatics Plate ... on the next build" (Waves and sound), "merges with your Interference Lab on the light-lesson branch" (Light and optics). They are plain text with no link. **Smallest fix:** Lane chooses: reword or remove the four notes, or turn the three lesson notes into real links to those apps.
5. **Arrow keys still move the lesson cards while the film is open** (line 464, possible): the film covers the lesson but the lesson is still "on", so Left/Right scroll the cards behind it. With Read aloud on this starts reading the new card and cuts off the lecture speech. **Smallest fix:** make the arrow-key handler return when `film` is set.
6. **Label points to a missing id** (line 194, sure, tiny): `<label for="profSel">` but nothing has the id `profSel`. Nothing breaks for the user; a screen reader gets no link from the label to the profile buttons. **Smallest fix:** drop the `for` or make it a plain heading.

### Checker flags that turned out fine

- JSON.parse on line 416: inside a try/catch, with a default on the next line.
- 20 buttons, 1 input and 3 textareas built inside script strings: all are wired by parent click/input handlers (`data-go`, `data-t`, `data-k`, `data-id`, `data-n`, `data-p`, `data-r`, `data-c`, `data-z`, `data-open`) or by id right after they are made.
- Leftover CSS only: `.pill` (line 79) and `.links a` (line 78) are never used. No effect.
