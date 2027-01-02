# Change log: meta-ai/infinite-world-first-third-person.html

- **The untouched original** is the source code in `meta-ai/source-infinite-open-world-basis/` (App.tsx and index.css). Never edit it.
- **source/** in this folder is the fixed source that the page is built from.
- Look and layout were not changed. Only broken things were fixed.

## 2027-01-02: on GitHub as a page you can open

Lane asked for it to go up. The page is the December 15 build with one more fix, below. Before this, only the source code was here, which a browser can't open.
Every button was pressed again in a stand-in browser at 1280 and 390 wide: 0 script errors. Not tried on a real phone.

**Black patches in the sky.**
   What was wrong: the sky was painted only part of the way down, so the strip above the ground was never painted and turned black as you moved. The original has the same fault.
   What changed: the sky is painted all the way down past the ground line (`H * 0.6` is now `H * 1.6` in the sky's height).
   Why: so you see sky, in day and at dusk, in both views.

## Dec 15, 2026: single-page build
The original is React source code, which a browser can't open by itself. meta-ai/infinite-world-first-third-person.html is that same code built into one HTML file with everything inside it (React 18.3.1, Tailwind CSS 3.4.19, lucide-react icons, bundled with esbuild), so it opens on a phone with nothing else needed. The fixed source in `source/` is what the page is built from.

## Dec 15, 2026: bug fixes

1. **Heading went blank after turning left a full circle.**
   What was wrong: once you turned left more than one full turn, the compass math went negative and the HUD showed nothing after "Heading".
   What changed: the angle is wrapped correctly both ways.
   Why: heading should always show N, NE, E and so on.

2. **SPRINT could stay on by itself on a phone.**
   What was wrong: if the phone cancelled the touch (a notification, a system swipe), the SPRINT button never heard the finger lift and stayed on.
   What changed: a cancelled touch now turns SPRINT off.
   Why: sprint should only run while you hold it.

3. **Keys could stick when you clicked away.**
   What was wrong: if the page lost focus while you held W or Shift (switching tabs or apps), the game never saw the key come up, so you kept running. The overhead version already handled this; this one didn't.
   What changed: when the page loses focus, held keys and sprint are cleared.
   Why: so you don't keep running on your own.

4. **First-person mouse look had no fallback if the mouse can't be locked.**
   What was wrong: first-person mouse look needs the page to lock the mouse pointer. Some pages and browsers refuse that, and then there was no way to look around on desktop.
   What changed: only if the lock is refused, first-person uses the same drag-to-look that third-person already uses, and the "CLICK TO LOCK MOUSE" banner hides. When the lock works, nothing is different.
   Why: so you can always look around.

## Tested after the fixes
Phone size and desktop: start screen view toggle, CLICK TO RUN, W/A/S/D and arrows, Shift sprint, Auto-Run, Dusk/Day, Head Bob, Pause (no movement while paused), Resume, View button and V key, third-person orbit drag, Reset, joystick, SPRINT button, first-person drag look, losing focus while holding keys, and desktop with the mouse lock refused. No errors.

## Not changed
- Moving the mouse while paused still turns the view. Minor, left as is.
