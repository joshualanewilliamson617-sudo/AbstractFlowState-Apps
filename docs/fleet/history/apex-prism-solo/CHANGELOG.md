# Change log: Apex-Prism-solo.html

The app's own change log (`apex-prism/CHANGELOG.md`) says this solo copy is the one to edit, and the files in `apex-prism/originals/` are the locked backups. The locked backup was not touched (checked with `cmp` against the untouched copy kept here).

## 2026-12-23 (fleet fix pass)

- **What was broken:** two fingers on the pyramid at once could leave a ring stuck part-way round, and the stones stopped answering taps.
  **What I changed:** each drag now remembers which finger started it. A second finger down is ignored while a drag is under way, and moves and lifts from any other finger are ignored (lines 698, 707, 710, 713 and 746). This is the same change as in `Apex-Prism.html`.

Tested on a temp copy with made-up pointer events (two pointers down, lift one, lift the other): the original left the ring stuck and 0 stones answering; the fixed file ends with the ring settled and all 28 answering. The real file holds no test code.

## Left for Lane

- Nothing that needs a choice. Note: this file now differs from the locked original by these 5 lines, on purpose.
- Small, not changed (the report gave no fix for it): pressing New game with one finger while another finger is sliding a ring throws a script error, with no lasting harm.
