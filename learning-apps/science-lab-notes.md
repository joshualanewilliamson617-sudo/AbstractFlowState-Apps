# Science lab: notes

- **File:** `learning-apps/science-lab.html` (59809 bytes, 638 lines)
- **Original:** `docs/fleet/history/learning-apps-science-lab/original/` (untouched), change log beside it.
- **Built:** in Claude chat, last updated 2026-12-22. Filed in the repo 2026-12-24.
- **Live link:** https://joshualanewilliamson617-sudo.github.io/AbstractFlowState-Apps/learning-apps/science-lab.html

## What it is

A dark first-person 3D science lab you walk around in. You put on safety gear, collect glassware and chemicals, mix classroom experiments, run a ball-and-wedge force experiment, collect samples outdoors and look at them under 16 kinds of microscope.
Everything is read aloud with one-word-at-a-time subtitles and saved in a lab notebook.

## Sections

- **Start screen:** a round "eyepiece" canvas where drifting cells gather to spell SCIENCE LAB, saved profile buttons, a box for a new profile name, and "Enter the lab". There is no button to come back here; switching profile needs a page reload.
- **3D room (three.js):** walk with the left side of the screen (touch joystick) or W A S D / arrow keys, look by dragging, press the "Use" button or E at a station. A door leads outdoors.
- **Top bar:** profile name, four safety gear chips, Basics / Advanced switch (Advanced adds the equations), Bag, Notebook, Settings.
- **Safety gear locker:** put on or take off goggles, gloves, lab coat, apron.
- **Glassware shelf:** take beaker, flask, measuring cylinder, test tube, sample jar, blank slides.
- **Chemical shelf:** locked until goggles, gloves and coat are on. 12 household chemicals (water, vinegar, lemon juice, oil, honey, red cabbage juice, dish soap, 3% hydrogen peroxide, baking soda, salt, sugar, yeast).
- **Workbench:** pick 2 to 4 chemicals and press Mix. Eight written results (oxygen foam, fizzing gas, color indicator, yeast gas, emulsion, density layers, dissolving, simple mixture) with a drawn container, what you see, why, the equation in Advanced, and a school standard code.
- **Ramp and wedge:** side-view canvas. Four sliders (ramp angle, wedge face angle, ball mass, start distance), Release the ball, Reset, Save to notebook. A table of forces and force arrows show Newton's third law.
- **Microscope bench:** choose 1 of 16 microscope types and 1 of 9 specimens (4 prepared slides, 5 that must be collected outdoors). Lens turret, focus knob (the view is blurred until it is right), drag to move the slide, scale bar, Save observation. The specimens are drawn models, not photos.
- **Outdoors:** pond, tree, garden soil, mossy rock and old log. Each gives a sample if you wear gloves and carry a sample jar.
- **Bag:** what you carry. **Notebook:** every experiment, newest first, with a Copy notebook button.
- **Settings:** read aloud, subtitles, voice, speech speed, subtitle color, test voice, motion effects, tilt to look, warm screen at night, eye break every 20 minutes, low detail.
- **Eye break:** every 20 minutes a full-screen 20 second "look far away" countdown.

No price, payment step, login or outside AI/API call anywhere in the code.

## What it loads from the internet

- Line 8: Google Fonts style sheet (Atkinson Hyperlegible). With no connection it falls back to Verdana or Arial.
- Line 122: `https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js` (the 3D engine). With no connection the lab cannot start, and the start screen itself breaks (see problem 1).
- Nothing else. No fetch.

## What it saves

- localStorage key `scienceLab.v1` (lines 132 to 135): the current profile name and, per profile: bag items, safety gear worn, notebook entries, Basics or Advanced, and all settings.
- Read inside a try/catch and only used if it has a `profiles` part.

## Code check (2026-12-24, read only, nothing fixed)

- **Status:** minor problems
- **Read:** all 638 lines of the app's own code. Nothing stepped over. No line is over 1500 characters. The three.js library is an outside file (line 122) and is not part of this file.
- **Loads:** yes with a connection. Tags all close; no local paths. With no connection, or if cdnjs is blocked, it does not start (problem 1).
- **Script check:** 1 of 1 inline script blocks parse clean.
- **Controls checked:** 45 kinds of control (profile buttons, name box, top bar buttons, joystick, look drag, movement keys, E, Escape, gear toggles, shelf buttons, ingredient buttons, Mix, 4 wedge sliders and 3 buttons, 2 microscope pickers, lens buttons, focus, slide drag, save and copy buttons, 12 settings). All 45 have working code behind them.
- **Phone and desktop:** viewport tag present (it also turns off pinch zoom). Pointer events for walking, looking and dragging the slide; buttons at least 40 px tall; panels scroll. Desktop has W A S D, arrows, E and Escape.
- **Placeholder pages:** none.
- **Only works inside Claude:** `window.claude.hot` (lines 633 and 635), an artifact feature that keeps the lab's state when Claude reloads the artifact. It is checked before use. On the GitHub page it is simply skipped and the app starts the normal way; nothing stops working, and saving still goes through localStorage. Line 7 is a `claude:search` meta tag left from the artifact; it does nothing on the GitHub page.
- **"brain" in visible text:** none.

### Problems

1. **With no connection the start screen breaks, and pressing Enter can wipe saved profiles** (line 308, with lines 236 to 240 and 635, sure): line 308 uses `THREE` while the page is still loading. If three.js did not arrive, the script stops there. The start-up step on line 635 never runs, so saved data is not loaded, saved profiles are not listed and the intro picture stays blank. The Enter button was already wired, so typing a name and pressing it saves a fresh empty profile list over the saved one (line 240) before showing "The 3D engine did not load". Bag, gear and notebook of every profile are lost. **Smallest fix:** make the three colors on line 308 inside `buildWorld()` (which only runs once three.js is there), so the rest of the script, the load and the "did not load" message all work as written.
2. **Subtitles and the "Saved" message are hidden behind every panel** (lines 44, 49, 51 to 65 and 69, sure): the subtitle line and the toast live inside the HUD layer, and the panel is drawn on top of the HUD with a 95% solid background. Most talking happens with a panel open (workbench results, wedge, microscope, safety messages), so the flashing subtitles cannot be seen there, and buttons go dim with no visible reason. "Saved to your notebook" and "Notebook copied" are hidden the same way. **Smallest fix:** move `#sub` and `#toast` out of `#hud` to after `#panel` in the HTML (keeping their position rules, with `position:fixed`), so they are drawn above the panel.
3. **Density layers sentence is wrong for three or more liquids** (line 438, sure): the sentence is joined with " on the bottom, then ", so honey, water and oil reads "honey on the bottom, then water on the bottom, then cooking oil on top". The drawing is right. **Smallest fix:** build the sentence as first " on the bottom", middle ones plain, last " on top".
4. **Oil and dish soap with no water still gives "Oil and water held together"** (lines 436 and 437, sure): dish soap is itself counted as one of the liquids, so oil plus soap alone passes the "two liquids" test and the result talks about water that was not added. **Smallest fix:** require `h('water')` (or vinegar) in that rule.
5. **Warm night tint only updates when the top bar is redrawn** (line 349, sure, tiny): the tint is set when you enter, change gear, change level or flip the setting. If you are in the lab when 8 pm arrives it does not come on by itself. **Smallest fix:** call `drawHud()` from the 5 second timer on line 611.

### Checker flags that turned out fine

- `draw` declared 3 times: three separate inner functions (workbench, wedge, microscope), each inside its own panel function. No clash.
- JSON.parse on line 134: inside a try/catch, and the result is only used if it has `profiles`.
- "key names tested in code: none found": keys are read as `e.key.toLowerCase()` and looked up by name (w, a, s, d, arrows, e, escape) on lines 314 and 339. They work.
- Small leftover: `(calm()?1:1)` on line 458 does nothing.
