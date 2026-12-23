## Neon Blaster: Overdrive

- **Path:** `meta-ai/neon-blaster-overdrive.html`
- **What it is:** a neon space shooter on two canvases (stars behind, game in front): a ship at the bottom shoots waves of enemies coming down, with power-ups, combos and a boss every 5 waves.
- **What it does:**
  - Start screen: CLASSIC / SURVIVAL mode tiles, "INSERT COIN — PLAY", three saved numbers (high score, best combo, games), a sound on/off button and "HOW TO" (a pop-up box with the controls).
  - Playing: SCORE with 3 lives, WAVE / COMBO, mode name, HIGH score, a pause button (II). Enemies: grunt, diver (fast), tank (3 hits), weaver (sways). Enemies and the boss shoot back. A hit costs a life, 0 lives ends the game.
  - Power-ups drop from some kills: Rapid, Spread, Laser, Shield (takes one hit), Slow-mo (tints the screen). Small bars above the buttons show the time left.
  - Combo: kills within 1.2 seconds raise the combo, which raises the score per kill and flashes "COMBO / MEGA / INSANE".
  - Boss on waves 5, 10, 15…: a health bar at the top; killing it gives 1000 points and the next wave.
  - Pause screen: RESUME, RESTART, QUIT. Game over screen: final score, wave, max combo, a rank (D to S+), PLAY AGAIN, HOME.
  - SURVIVAL differs from CLASSIC in one way only: about 3 in 10 enemies are made tanks.
- **On a phone:** ◀ ▶ buttons, DASH, FIRE (one shot per tap), or drag along the bottom strip to pull the ship.
- **On a desktop:** Left/Right or A/D move, Space fires (hold for auto-fire), Shift dashes, P pauses. The on-screen buttons and the drag strip also work with the mouse.
- **What it saves:** localStorage `nb_high` (high score), `nb_combo` (best combo), `nb_games` (games played).
- **Needs from the internet:** Google Fonts (Orbitron, Space Grotesk); without a connection plain fonts are used and the game still works. No libraries. No price, payment, login or AI/API call.
- **Notes file:** none.
- **Tour:** no (HOW TO is one pop-up box).
