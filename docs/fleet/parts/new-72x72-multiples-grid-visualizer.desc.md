## 72×72 Multiples Matrix

- **Path:** `meta-ai/72x72-multiples-grid-visualizer.html`
- **What it is:** a 72 by 72 grid of the numbers 1 to 5184 that lights up every multiple of the numbers you pick, each in its own colour.
- **What it does:**
  - SELECTOR: a number box (1 to 5184) and "ADD / LIGHT UP" (or Enter) add the number as a coloured layer. A wrong or empty entry shows a red message for 2.5 seconds. While typing, the matching cell pulses ("Ghost locating") and its row and column are shown.
  - 8 colour dots: tap to pick the next layer's colour. A colour already in use is swapped for a free one.
  - ACTIVE LAYERS: one row per number with its count of multiples, percent of the grid and a ✕ to remove it. Adding a number that is already there makes its row pulse.
  - INSPECT: for the cell under the pointer (or the last cell clicked; starts on 42): row, column, PRIME or COMPOSITE, which layers divide it, how many layers overlap, and all its factors as chips. A factor chip adds that factor as a layer.
  - CLEAR ALL, RANDOM (adds a number from 1 to 72), "Show numbers" and "Dim non-multiples" switches.
  - Grid: one layer on a cell = solid colour, two = diagonal split, three or more = small dots. The picked number's own cell gets a white ring. Clicking a cell adds it as a layer. Top and side numbers stay in view while the grid scrolls.
  - Escape clears the pointer label.
- **On a phone:** the controls sit above the grid; the grid scrolls both ways inside its box; a tap on a cell inspects it and adds it as a layer.
- **On a desktop:** controls in a left column, grid on the right; hover inspects, click adds.
- **What it saves:** nothing.
- **Needs from the internet:** Google Fonts (JetBrains Mono, Space Grotesk); without a connection plain fonts are used. React and the styles are inside the file. No price, payment, login or AI/API call.
- **Notes file:** none.
- **Tour:** no.
