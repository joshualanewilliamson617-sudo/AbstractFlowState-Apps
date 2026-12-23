## 18-Wheeler Drop: Highway Hustle

- **Path:** `meta-ai/18-wheeler-drop-highway.html`
- **What it is:** an endless night highway game on a canvas: steer a "Williamson Freight" truck through 4 lanes of slower traffic for as long as possible.
- **What it does:**
  - Start screen: title, three fact tiles, "How to survive" text and one button, "DROP THE HAMMER →", which starts a run (a touch anywhere on this screen starts one too). Starting also turns on an engine hum.
  - Playing: the truck starts at 85 MPH and the road speeds up with time, to 138 MPH at most. Cars, SUVs, vans and box trucks come down the lanes. Hitting one ends the run. Passing very close counts a "near miss" and flashes "NEAR MISS!".
  - NITRO: hold for a speed burst. It drains a tank (100% to 0%) and refills when let go.
  - Top of the screen: speed, distance in miles, near misses, nitro tank.
  - Crash card ("JACKKNIFED."): distance, near misses, top speed, the speed at the hit, "RETRY RUN" (new run) and "MENU" (back to the start screen).
- **On a phone:** drag a finger left or right anywhere to steer; hold the round NITRO button (bottom right).
- **On a desktop:** A/D or Left/Right steer; W, Space or Up is nitro; the NITRO button also works with the mouse.
- **What it saves:** nothing. There is no best score.
- **Needs from the internet:** Google Fonts (Barlow Condensed, JetBrains Mono) for the lettering; with no connection the device's own fonts are used and the game still works. React and the styles are packed in the file. No price, payment, login or AI/API call.
- **Notes file:** none.
- **Tour:** no (the start screen has a short "How to survive" text).
