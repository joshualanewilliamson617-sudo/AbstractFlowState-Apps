# Change log: meta-ai/infinite-number-grid.html

## 2026-12-23 (fleet pass)

- **What was broken:** the grid never went past 1,000. The grid's box grew to the full height of its cells, so the page scrolled and the box did not. The code that adds more numbers listens to the box, so it never ran. For the same reason GO picked the number but did not bring it into view, and on a phone the SELECTED panel sat under 1,000 cells.
  **What I changed:** the grid box is now no taller than the screen (`maxHeight: calc(100vh - 140px)` on the scrolling box, line 47). It scrolls by itself, more numbers are added near the bottom, GO and the arrow keys bring the number into view, and the SELECTED panel stays beside (desktop) or just under (phone) the grid.
- **What was broken:** once past 10,000 cells the page drops the first 2,000 to stay light, and the view then jumped back about 1,500 to 2,000 numbers (the scroll place was corrected twice, or corrected after the browser had already moved it).
  **What I changed:** the box no longer lets the browser shift the scroll place by itself (`overflowAnchor: none`), and the code now sets the new place from the place it noted before the drop. Measured: the same number stays in view.
- **What was broken:** after a jump the grid started 300 before the number, so numbers sat in the wrong columns: the COL box said 10 for 1,000,000 while it was drawn in column 1.
  **What I changed:** the start of the grid after a jump (GO, and the arrow keys moving above the top) is pulled back to a number that begins a row for every column choice (a multiple of 100, plus 1).
- **What was broken:** the PRIME box could be wrong between about 3.4 trillion and 10 trillion. It said "prime" for 3,474,749,660,383, which is 1303 × 16927 × 157543.
  **What I changed:** one more test number (17) is used in the prime test, which makes it exact for every number the page checks (up to 1e13). Checked in python.
