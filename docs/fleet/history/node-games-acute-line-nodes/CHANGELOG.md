# Change log: node-games/acute-line-nodes.html

## 2027-01-01 (first build)

- New node system from Lane's own idea. Mathematics, not a game. See `node-games/acute-line-nodes-notes.md` for his words, how they were read, and the tests.
- This is the first version, so git holds the original.

## 2027-01-01 (named Line Link)

- Lane named it Line Link. Changed: the tab title, the heading, the opening panel, the home page, the app list and the 3D Node Matrix tab. The file name did not change. Nothing else changed.

## 2027-01-01 (angle label)

- What was wrong: about 1 crossing in 5,000 had an angle of 89.95 to 89.99 degrees, which the label rounded up and showed as "90.0°". The angle itself was still sharp.
- What changed: the random angle now runs from 38 to 89.9 degrees, so the label always reads under 90. One number in the code. Nothing else changed.
