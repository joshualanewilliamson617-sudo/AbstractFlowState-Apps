## Neon Blaster: Overdrive

- **Path:** `meta-ai/neon-blaster-overdrive.html`
- **Status:** broken before (the on-screen game buttons did not work, so a phone could not shoot); minor problems after (all found faults fixed; 4 notes wait for Lane)
- **Read:** every line (483 before the fixes, 489 after). Nothing stepped over.
- **Script check:** 1 of 1 script blocks parse clean, 0 tag problems, every id asked for exists. Opens with 0 errors at 390×800 and 1280×800.
- **Controls checked:** 13 buttons, 2 mode tiles, the drag strip, and keys Left, Right, A, D, Space, Shift, P. Before: 4 buttons did nothing (◀, DASH, FIRE, ▶). After: all work. Proven in a temp copy in Edge: mode tiles, sound button, PLAY, each game button on top and answering touch (and mouse for ▶), drag strip, pause button, QUIT, game over screen, PLAY AGAIN, P and right Shift, tank takes 3 hits, grunt 1, Slow-mo tint clears. RESUME, RESTART, HOME and HOW TO were checked by reading.

### Problems

1. **Game buttons covered by the drag strip** (lines 39 and 43; sure; FIXED 2026-12-23): `#dragZone` had `z-index:1` and the buttons had none, so the strip took every tap. **Fix made:** `.ctrl{position:relative;z-index:2}`.
2. **Ship hidden behind the buttons** (lines 202, 219; sure; FIXED, Lane may want another height): ship line was `H-90`, the buttons cover `H-110` to `H-18`. **Fix made:** `H-160`.
3. **◀ ▶ touch only** (lines 433 to 437; sure; FIXED): mouse handlers added.
4. **Second finger drag followed the first finger** (lines 444 to 447; sure; FIXED): `touches[0]` changed to `targetTouches[0]`.
5. **Tank hit points never used** (line 318; sure; FIXED): every enemy died in one hit. **Fix made:** hits take off `hp`.
6. **Wave 1 "grunts only" line was dead** (line 264; sure; FIXED): `else if`.
7. **Slow-mo tint never cleared** (lines 287, 364; sure; FIXED).
8. **Small ones** (sure; FIXED): HIGH box lost its zeros (356); P with Caps Lock, right Shift, Space pressing a focused button (431); one bullet hitting enemy and boss together removed a second bullet (325).
9. **Page height on phones** (line 12; possible; changed to be safe): `100vh` can hide the bottom of the buttons behind a phone browser's bar. `100dvh` added. Not proven on a real phone.
10. **SURVIVAL is almost the same as CLASSIC** (line 273; sure, needs Lane): the tile says "Endless density", but the only difference is more tanks; waves and bosses are the same. **Choices:** leave it, or say what Survival should do (for example no bosses and more enemies each wave).
11. **Combo numbers do not agree** (lines 357, 356, 471, 452; sure, needs Lane): the HUD and the game over screen show "x(combo+1)", the home screen's BEST COMBO shows the plain count (one less), and the real score boost is +50% per combo step, not "x2, x3". **Choices:** leave, or pick one way to show it.
12. **FIRE button shoots once per tap** (line 438; needs Lane, may be as meant): holding Space auto-fires, holding FIRE does not. **Choices:** leave, or make a held FIRE auto-fire like Space.
13. **Enemies that reach the bottom cost nothing** (line 350; needs Lane, may be as meant): they are just removed and the wave still counts as cleared.

Leftovers, no effect: `window.gameSpeed` is never set (line 183); `acc` (accuracy) is worked out and never shown (line 472); the `.ui` style is unused; each RESTART adds one more 80 ms fire timer until the game ends; boss bullets that fly sideways are only removed by height, so a few live on off-screen. If the browser blocks localStorage, the page's script stops at line 197 (not seen in normal use).

### Checker flags that turned out fine

- `alert(` x1: the HOW TO box, on purpose.
- 3 localStorage keys: each is written and read back with a "0" fallback.
