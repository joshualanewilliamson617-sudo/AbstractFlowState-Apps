# How one "meta ai" new build is debugged and fixed (Lane, 2026-12-23)

Lane's words: he knows these builds have missing buttons, missing objectives and glitches. He wants each one tested, debugged and fixed, then put on GitHub. He asked for this to be quick: aim for a focused pass, not an essay.

## Where things are

- Working copy (the ONLY file you may edit for an app): `meta-ai/<name>.html`
- Untouched original (never edit): `docs/fleet/history/meta-ai-<name>/original/`
- Change log you write: `docs/fleet/history/meta-ai-<name>/CHANGELOG.md`
- Part files you write: `docs/fleet/parts/new-<name>.desc.md` and `docs/fleet/parts/new-<name>.report.md` (formats in docs/fleet/tools/APP-CHECK-BRIEF.md; read that file's formats and rules first)

## What these files are

Most are exported React artifacts: one HTML file with everything inside. The long lines are packed libraries (React, Tailwind CSS, icons, three.js). The app's OWN code is in one of the module script blocks, usually the last long line or a readable block near it. Find it with python (look for the app's own words: its title, button labels) and pull that block out to a temp file, splitting on `;` and `}` into readable lines if it is minified. Step over the libraries; read ALL of the app's own code.

## Tools (light; one at a time; the laptop has very little free memory)

- `python docs/fleet/tools/fleet_check.py meta-ai/<name>.html` : parse check, ids, storage.
- `python docs/fleet/tools/fleet_run.py meta-ai/<name>.html [width height]` : opens the page once in Edge's no-window mode for a few seconds and prints script errors, button and canvas counts and the first words on screen. Use it before and after your fix, at 390 800 (phone) and 1280 800 (desktop). Never start more than one at a time. Never open any other browser. node is not on this laptop; install nothing.
- For a deeper test of one control you may make a TEMP copy in the system temp folder that adds a small script (for example one that clicks a button or presses a key after load and writes the result into the page), run fleet_run.py on that copy, then delete it. The real file must never contain test code.

## What to look for

1. Buttons, sliders, inputs, keys and touch controls that show on screen but have no working code, or do the wrong thing.
2. Objectives that cannot be reached: a level that cannot be finished, a coin or goal that cannot be touched, a score or win that never registers, a counter stuck at 0, a game with no way to restart.
3. Glitches: errors while running, things drawn wrong, state that gets stuck, controls that work with a mouse but not by touch (or the other way), keys that do not work, layout that breaks on a 390 px wide phone.
4. Anything that points at a file, host feature or site that is not there.

## How to fix

- Fix only what is broken. Never remove a feature. Never add a new feature or an idea of your own.
- A control that is on screen with no working code gets the smallest code that does what its own label says. A goal the page itself states gets made reachable. If it is not plain what Lane meant, do NOT guess: leave it, and list it as "needs Lane" with the choices.
- Keep the look. Keep it one single HTML file that works on phone and desktop.
- Edit with exact text replacement (python, read and write as utf-8, keep the file's line endings). After every edit run fleet_check.py and fleet_run.py again: the script must still parse and the page must still open with 0 errors. If a fix cannot be made to pass, undo it (`git checkout -- meta-ai/<name>.html` is allowed for your own app file only) and report it.
- Do not commit, switch branches, or touch any other file in the repo.
- Say "the mind", never "the brain". Plain English, short lines.

## CHANGELOG.md format

```
# Change log: meta-ai/<name>.html

## 2026-12-23 (fleet pass)

- **What was broken:** ...
  **What I changed:** ... (plain words, and where)
```
If nothing needed fixing, say so in one line.

## Send back, per app, compact

1. Status before, status after (clean / minor problems / broken)
2. What the app is, in one line
3. Each thing fixed (one line each)
4. Each thing found and NOT fixed, and why (needs Lane, or could not be proven)
5. Final fleet_check and fleet_run results (errors count at both sizes)
Never claim work you did not do.
