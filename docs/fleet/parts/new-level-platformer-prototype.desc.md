## Level Platformer Prototype (Level A, 7 Floors)

- **Path:** `meta-ai/level-platformer-prototype.html`
- **What it is:** a small one-level platform game drawn on a canvas: a pink square walks and jumps over 7 green floors to reach one yellow coin.
- **What it does:**
  - Top bar: the name "Level A — 7 Floors", a coin counter ("0/1", becomes "1/1"), and a "Reset [R]" button that puts the player back at the start and counts resets.
  - Game view: an 800×600 window on a 1200×900 level. The camera follows the player. 7 green floors (the top 6 each have one gap, the 7th has none), 35 black blocks that stop the player, one bobbing coin at 535,355, and a striped hazard strip at the very bottom.
  - Touching the coin wins: the counter goes to 1/1 and a "You got the coin!" card shows with a "Play again" button.
  - Touching the hazard shows a "Fell into the hazard" card with a "Restart [R]" button (see the report: the hazard cannot be reached in play).
  - Under the game: a key guide and a legend of the four things in the level.
- **On a phone:** three on-screen buttons over the game (←, →, ↑ jump), shown when the screen is under 768 px wide. They work by touch (pointer events).
- **On a desktop:** Left/Right or A/D move, Up, Space or W jump, R resets. The on-screen buttons are hidden at 768 px and wider.
- **What it saves:** nothing.
- **Needs from the internet:** Google Fonts (Space Grotesk and Syne) for the lettering; with no connection the page uses the device's own font and everything still works. React and the styles are packed inside the file. No price, payment, login or AI/API call.
- **Notes file:** none.
- **Tour:** no.
