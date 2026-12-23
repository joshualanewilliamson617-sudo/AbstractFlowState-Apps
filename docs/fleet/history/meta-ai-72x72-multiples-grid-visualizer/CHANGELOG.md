# Change log: meta-ai/72x72-multiples-grid-visualizer.html

## 2026-12-23 (fleet pass)

- **What was broken:** the 72 by 72 grid was squeezed to fit the screen, so its cells sat on top of each other. Each 28 to 32 px cell had only 4 to 9 px of room, the numbers were covered and a tap often landed on the wrong cell. Measured in Edge: cell 1 at x=431 and cell 2 at x=442, both 32 px wide.
  **What I changed:** the grid columns now take the size of the cells (`max-content` in place of `minmax(0, 1fr)`, in the grid's `gridTemplateColumns`). The grid is now full size and scrolls sideways inside its box, as the page was built to do.
- **What was broken:** the column numbers along the top (built to stay in view) scrolled away, because the grid box grew to the full height of the grid and never scrolled. With the full size grid the sideways scroll bar would also have been 2,500 px down the page.
  **What I changed:** the grid box is now no taller than the screen (`maxHeight: calc(100vh - 117px)` on the scrolling box), so it scrolls both ways and the top numbers, the side numbers and the corner stay in view.
- **What was broken:** the small white label that follows the pointer stayed on screen pointing at nothing after the grid was scrolled (worst on a phone, where it only cleared on the next tap).
  **What I changed:** scrolling the grid box clears that label (`onScroll` on the same box). It comes back on the next move or tap.
