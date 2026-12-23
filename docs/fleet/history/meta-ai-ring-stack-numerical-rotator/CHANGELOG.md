# Change log: meta-ai/ring-stack-numerical-rotator.html

## 2026-12-23 (fleet pass)

- **What was broken:** on a desktop the left column is locked to the height of the screen and cut off anything that did not fit. The top card plus the ring list need about 855 px; on a 720 px tall laptop window only a sliver of the ring list showed and the rest could not be reached (measured: list from 566 to 838, column ends at 628).
  **What I changed:** the left column now scrolls when it does not fit (`overflowY: auto` on the `aside`, line 47). On a phone nothing changes, because the column is not locked there.
- **What was broken:** a ring's VALUE box could not be emptied or started with a minus sign: the box snapped back to 0 at once. The page already has code to show "—" on the badge and leave an empty value out of the SUM, but it could never be reached.
  **What I changed:** an empty or half-typed box now stays as typed (the value is kept as "no number" until a number is there; the box shows blank for it). Same line, the VALUE input.
