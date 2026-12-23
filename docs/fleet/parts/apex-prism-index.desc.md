## Prism Byte (the copy Core 83 opens)

- **Path:** `apex-prism/index.html`
- **What it is:** the same file as `Apex-Prism.html`, byte for byte (checked with `cmp`): Apex Prism and Byte Pyramid, two pyramid puzzle games in one file. This copy is the one Core 83 shows as its opening screen.
- **What it does:**
  - Everything `Apex-Prism.html` does. See the Prism Byte description: the Apex Prism section (Beat the clock, Turn mode, Memory Flash, Flip, Calm; Hidden cipher / Alternating; Easy / Medium / Hard; New game, Reset view, Auto-spin; the ring, score, pattern and apex cards) and the Byte Pyramid section (Challenge, Free play, Tap It, Bit Echo, Byte Rush, Bit Storm; Hidden / Open key; Live reading on / off; New game, Clear bits, Reset view, Sound), with "Byte Pyramid ▶" and "◀ Apex Prism" to switch.
  - **How Core 83 opens it** (`Core-83.html` lines 1446 to 1448 and 11719 to 11737): Core 83 has a full-screen black cover holding a bar and a frame. The frame loads `apex-prism/index.html`. The bar says "APEX PRISM" and has one button, "Open Core 83 →". While the cover is up, the rest of Core 83 is switched off behind it (cannot be clicked or tabbed to) and the page behind does not scroll. Core 83 puts the focus in the frame after a moment. Core 83's opening briefing waits until the cover is closed.
  - **"Open Core 83 →"** hides the cover and switches Core 83 back on. The frame is hidden, not removed or reloaded. There is no button in Core 83 to bring the game back without reloading Core 83.
  - **Inside the frame the game behaves the same as on its own.** The game sends no messages to Core 83 and reads nothing from it: there is no `postMessage`, no use of the parent window, no links and no key handling in the file. Core 83 sends nothing in. The only differences come from the frame itself: the game gets the frame's size (the screen minus Core 83's bar), and "scroll to top" on a section switch scrolls the frame, not Core 83.
- **On a phone:** as `Apex-Prism.html`. Inside Core 83 the bar at the top takes a little height and keeps clear of the notch.
- **On a desktop:** as `Apex-Prism.html`.
- **What it saves:** the same six localStorage keys as `Apex-Prism.html`: `apexMemBest`, `bytePyrBest`, `bytePyr_tapit`, `bytePyr_echo`, `bytePyr_rush`, `bytePyr_storm`. On the apps site both copies and the frame share one storage, so bests carry over between them. Every read and write is inside try/catch, so if a frame blocks storage the game still runs and just does not keep bests.
- **Needs from the internet:** nothing. Works offline.
- **Notes file:** `apex-prism/CHANGELOG.md` (same folder). A history with no to-do list. It says this copy must stay identical to `Apex-Prism.html`.
- **Tour:** no.
