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
- **On a phone:** the controls and ring list come first, the canvas is below them (a long scroll down). Sliders and buttons work by touch.
- **On a desktop:** controls in a left column that stays in place (and scrolls if the window is short), canvas on the right.
- **What it saves:** nothing.
- **Needs from the internet:** Google Fonts (JetBrains Mono, Inter); without a connection plain fonts are used. React and the styles are inside the file. No price, payment, login or AI/API call.
- **Notes file:** none.
- **Tour:** no.
