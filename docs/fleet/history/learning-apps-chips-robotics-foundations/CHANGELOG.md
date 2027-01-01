# Change log: learning-apps/chips-robotics-foundations.html

The untouched original is in `original/Chips &amp; Robotics Study_ Foundations.html`.

## 2026-12-24

- Original, built in Claude chat, last updated 2026-12-22.

## 2026-12-31

- Replaced with Lane's newest version from Claude chat (191042 bytes, was 41335). It now has ten stages and 47 pages, was two stages and 9 pages: architecture, Verilog and FPGA, electronics, microcontrollers, chip making, robotics, programming, and soldering and assembly with two 3D scenes. The heading is now "From Bits to a Chip". The two 3D scenes load three.js from cdnjs. Nothing inside the file was changed by the push.

## 2026-12-31: blank first page fixed where 3D cannot start

- The untouched page from before this fix is in `original/chips-robotics-foundations-2026-12-31.html`.
- **What was broken:** on a device that cannot start 3D, the page opened blank under the tab bar, and the page 47 drill had no question.
  **What I changed:** the two 3D scenes are now each tried on their own at start-up. If one cannot start, its box shows a message and the rest of the page starts as normal.
- Nothing was removed. Nothing else in the file was changed.
- Tested in headless Edge with 3D off and with 3D on: page 1 shows both times, 0 script errors.
