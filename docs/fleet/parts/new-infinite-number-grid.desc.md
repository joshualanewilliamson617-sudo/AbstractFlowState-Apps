## Infinite Grid

- **Path:** `meta-ai/infinite-number-grid.html`
- **What it is:** an endless grid of the whole numbers from 1 up, with a jump box and a panel of facts about the picked number.
- **What it does:**
  - Grid: starts with 1 to 1,000. Scrolling near the bottom adds 500 more each time. Past 10,000 cells the first 2,000 are dropped to stay light. Primes (up to 1,000,000) carry a small amber dot. The picked cell is white.
  - Jump box and GO (or Enter): type any whole number (commas, spaces and underscores allowed, any size). The grid moves there, picks it and flashes it. A wrong entry shakes the box.
  - COLUMNS: 5, 10, 20, 50 or 100 across.
  - "Showing X — Y": the first and last number now in the grid.
  - SELECTED panel: the number, ROW and COL for the column choice, EVEN or ODD, DIGIT SUM, and PRIME ("prime", "not prime", or "too large to check" above 1e13), with a small bar that grows with the digit sum.
  - Arrow keys move the pick one cell or one row; moving past the end adds cells.
- **On a phone:** header, then the grid in a box that scrolls by touch, then the SELECTED panel under it. Tap a cell to pick it. No arrow keys.
- **On a desktop:** grid on the left, SELECTED panel on the right; click, wheel and arrow keys.
- **What it saves:** nothing.
- **Needs from the internet:** Google Fonts (Inter, JetBrains Mono); without a connection plain fonts are used. React and the styles are inside the file. No price, payment, login or AI/API call.
- **Notes file:** none.
- **Tour:** no.
