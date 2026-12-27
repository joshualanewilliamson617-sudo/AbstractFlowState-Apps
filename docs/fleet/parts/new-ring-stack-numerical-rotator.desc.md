## Ring Stack (Numerical Rotation Lab)

- **Path:** `meta-ai/ring-stack-numerical-rotator.html`
- **What it is:** a canvas of coloured rings that spin at their own speeds while each ring's number badge stays fixed along one anchor line, to show that the ring moves and the label does not.
- **What it does:**
  - Canvas (800×800, scaled to fit): each ring is a faint circle with a bright 24° arc, two faint ticks and a white dot that go round. A dashed anchor line runs from the centre. SUM of all ring values sits under the centre.
  - Fixed Anchor Angle slider (0 to 360°): moves the anchor line and all the badges.
  - + Add Ring (random value, colour, speed, placed 52 outside the largest ring, at most 340), Randomize (new speed, colour and value for every ring), Auto-layout (restacks the rings from the centre with a gap so they do not overlap), Clear.
  - Pause / Resume, ANCHOR ON/OFF (the dashed line), TICKS ON/OFF (the faint ticks and dot).
  - STACK list, inner to outer: per ring a colour picker, VALUE box, ✕ remove, and RADIUS (36 to 360), THICK (4 to 40) and SPEED (−180 to 180 degrees a second) sliders.
  - Three text cards explain FIXED, ROTATION and STACK.
- **On a phone:** the canvas comes first and stays pinned at the top when the phone is upright; the controls and ring list scroll under it; the readouts are last. Sliders and buttons work by touch.
- **On a desktop:** controls in a left column that stays in place (and scrolls if the window is short), canvas on the right.
- **Added 2026-12-26:** saved stacks; Random stack; each ring's own anchor angle (slider or drag the badge), All share this angle, Fan out; per ring time mode (Watch, Stopwatch with laps, Timer, Countdown); up to 300 rings with + Add 10, the picture shrinks to fit; nine color sets, swatches, typed color code, Apply to rings, Color by value; a Readouts grid under the canvas. Lists show 12 ring cards and 24 readout cells at a time.
- **What it saves:** `ringStack.current.v1` (the working stack) and `ringStack.saved.v1` (saved stacks), in this browser only.
- **Needs from the internet:** Google Fonts (JetBrains Mono, Inter); without a connection plain fonts are used. React and the styles are inside the file. No price, payment, login or AI/API call.
- **Notes file:** `meta-ai/ring-stack-numerical-rotator-notes.md`.
- **Tour:** no.
