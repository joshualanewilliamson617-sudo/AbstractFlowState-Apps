## 18-Wheeler Drop: Highway Hustle

- **Path:** `meta-ai/18-wheeler-drop-highway.html`
- **Status:** minor problems before (4 real faults); clean after the fixes, with 3 small notes left
- **Read:** all of the app's own code: the game (the last 14,000 characters of line 1399, from `function Fi(`), lines 1400 to 1401 (font and safe-area style) and line 1402 (all screens, 9,063 characters). Also line 1404 (makes outside links open in a new tab; the page has no links) and line 1405 (an empty media list). Stepped over: lines 7 to 1390 (packed Tailwind styles, one rule per line) and lines 1392 to 1399 up to the app code (packed React and React DOM).
- **Script check:** 2 of 2 script blocks parse clean, 0 tag problems. Opens with 0 errors at 390×800 and 1280×800.
- **Controls checked:** 4 buttons (DROP THE HAMMER, NITRO, RETRY RUN, MENU), 7 keys (Left, Right, A, D, W, Space, Up) and touch drag. All work after the fixes. Proven in a temp copy in Edge: start button, Left and D keys, W nitro, touch drag, NITRO button by touch, two fingers at once, a real crash, the crash card numbers, RETRY RUN. MENU and the mouse path of NITRO were checked by reading only.

### Problems

1. **Keyboard nitro stuck on** (line 1399; sure; FIXED 2026-12-23): one tap of W, Space or Up burned the whole tank. **Fix made:** the button's "held" mark is kept apart from "nitro is on".
2. **Phone steering died after a nitro tap, and a second finger could not steer** (line 1399, touch handlers; sure; FIXED): the game always read the first finger and ended the drag when any finger lifted. **Fix made:** the steering finger is remembered by its id; button touches never steer.
3. **"TOP SPEED" on the crash card was not the top speed** (line 1402; sure; FIXED): it was distance × 18 + 85. **Fix made:** the run's real highest speed is kept and shown.
4. **Crash card always said "at 0 MPH"** (line 1402; sure; FIXED): it read the speed after the truck had stopped. **Fix made:** the speed at the hit is kept and shown.
5. **A drag that begins on the start screen may not steer** (line 1399; possible, not fixed): the first touch starts the run and the start card is taken off the screen under the finger. Browsers keep sending that finger's moves to the removed card, so the game may not get them until the finger is lifted and put down again. Could not be proven without a real touch screen.
6. **"Near misses charge style"** (start screen text; sure, needs Lane): near misses are counted and flash on screen, but they charge nothing (not nitro, not a score). **Choices:** leave the words as flavour, or say what a near miss should give.
7. **Tab title is "React Artifact"** (line 6; sure, needs Lane): the tab does not show the game's name.

Also seen, no effect: a leftover `W.nitro<100&&… ?null:null` in the speed box draws nothing; two invisible boxes at the bottom corners on phones do nothing. On a very short screen (a phone on its side) the start card is taller than the screen and is cut at top and bottom; a touch anywhere still starts the run.

### Checker flags that turned out fine

- "script opens 4, closes 3": one "<script" is inside React's packed code.
- `console.error` x4 and the event name "test": inside React.
- The one fixed width (640px) is a Tailwind media rule.
