# Chips & Robotics Study: Foundations: notes

- **File:** `learning-apps/chips-robotics-foundations.html` (41335 bytes, 1082 lines)
- **Original:** `docs/fleet/history/learning-apps-chips-robotics-foundations/original/` (untouched), change log beside it.
- **Built:** in Claude chat, last updated 2026-12-22. Filed in the repo 2026-12-24.
- **Live link:** https://joshualanewilliamson617-sudo.github.io/AbstractFlowState-Apps/learning-apps/chips-robotics-foundations.html

## What it is

A two-stage self-study lesson on binary, hexadecimal, logic gates and Boolean algebra, with small click-to-try widgets, quick-check questions and two random drill rounds.
The page heading is "Binary, Hex & Logic Gates". The footer calls it "Foundations, part 2 of 2".

## Sections

Eleven pages, one shown at a time, with a tab bar on top and Back / Next buttons under each page. Any tab can be opened at any time; nothing is locked. A tab gets a tick when its questions are all answered right.

- **Score pill (top right):** right answers / Check presses, across the whole app.
- **1. Binary:** why chips use 0 and 1, place values, an 8-bit playground (click bits, see the decimal value), 1 question.
- **2. Hex:** hex digits, one hex digit = 4 bits, hex to decimal, 2 questions.
- **3. Convert:** binary to hex and back in groups of four, 2 questions.
- **4. Drill:** random problems of four kinds (binary to decimal, hex to decimal, binary to hex, hex to binary). Check, Skip, Enter key. 8 right in a row turns on "Finish Stage 1".
- **Stage 1 complete:** a finish page with a "Reset this stage" link.
- **5. Gates I:** AND, OR, NOT with truth tables and click-to-try gate boxes, 3 questions.
- **6. Gates II:** NAND, NOR, XOR, XNOR gate boxes, 3 questions.
- **7. Boolean:** the main laws in a table, 4 questions.
- **8. Circuits:** a half adder you can click (Sum and Carry), 4 questions.
- **9. Drill:** random gate problems, 8 right in a row turns on "Finish Stage 2".
- **Stage 2 complete:** a finish page with "Reset this stage" and "Back to Start". It says "Next up: computer architecture"; there is no such page or link in this file.

No price, payment step, login or outside AI/API call anywhere in the code.

## What it loads from the internet

- Nothing. It runs with no connection. Fonts are the device's own (Segoe UI, Consolas or their fallbacks).

## What it saves

- localStorage key `hexbin_progress` (read line 708, written line 713, removed line 879): the score (`correct`, `total`) and a `done` list of question ids and page ids that are finished.
- The drill streaks are not saved; they start at 0 on each visit.

## Code check (2026-12-24, read only, nothing fixed)

- **Status:** minor problems
- **Read:** all 1082 lines. Nothing stepped over. No line is over 1500 characters.
- **Loads:** yes. One style block and one script block, both closed; no outside files; no local paths.
- **Script check:** 1 of 1 script blocks parse clean. (The checker stopped part way on this file with a Windows text-encoding error when printing the "←" character; run again with `PYTHONIOENCODING=utf-8` it finished. That is a checker quirk, not an app fault.)
- **Controls checked:** 45 buttons, 21 answer boxes, 2 reset links, 11 tabs made by the script, 8 bit boxes, 15 gate input boxes and the Enter key in the two drill boxes. All have working code behind them. The first page's "← Back" has no code and is switched off on purpose.
- **Phone and desktop:** viewport tag present, the layout is a single flexible column up to 720 px, the tab bar scrolls sideways, everything works by tap. The bit boxes and gate boxes are plain boxes with a click handler, so they cannot be reached with the keyboard's Tab key; mouse and touch are fine.
- **Placeholder pages:** none.
- **Only works inside Claude:** none. No `window.claude`, `window.storage`, `postMessage`, fetch or outside address. The resets use the browser's own `confirm()` box, which works on the GitHub page.
- **"brain" in visible text:** none.

### Problems

1. **Browser tab title shows "&amp;"** (line 6, sure): the title is written `Chips &amp;amp; Robotics Study: Foundations`. The browser undoes one layer only, so the tab and any bookmark read "Chips &amp; Robotics Study: Foundations". **Smallest fix:** write it as `Chips &amp; Robotics Study: Foundations`.
2. **Pressing Check again on the same question counts again** (lines 749 to 766, 845 to 867 and 1041 to 1063, sure): in the drills a right answer stays on screen for 1.1 seconds, and every extra Check or Enter press in that time adds to the streak and the score. One right answer pressed 8 times clears a stage. After the 8th in a row the question stays for about 16 minutes (the 999999 ms timer), and each further press keeps adding. The quick-check questions add to the score on every press too. **Smallest fix:** in each drill, ignore Check once the current question has been answered (a flag set in `checkDrill` and cleared in `newDrill`); for the quick checks, do not count a question that is already marked done.
3. **"Reset this stage" on Stage 1 wipes Stage 2 as well** (lines 877 to 886, sure, needs Lane): it asks "Reset progress on Stage 1?" but removes the whole saved item, so Stage 2's ticks and the full score go too. It also leaves the old streak number on screen, leaves "Finish Stage 1" switched on, and leaves the typed answers and their feedback in place. The Stage 2 reset (lines 888 to 897) only clears its own ticks, but has the same leftover streak number and button. **Smallest fix:** make the Stage 1 reset delete only Stage 1's ids (as the Stage 2 one does), and in both resets set the streak number back to 0 and switch the Finish button off. Lane chooses whether a stage reset should also clear the score.
4. **Damaged or blocked saved data stops the whole page** (line 708, possible): the saved item is read with `JSON.parse` and no try/catch. If the saved text is damaged, or the browser blocks storage, the script stops there and no page is shown at all (every page starts hidden). Could not be made to happen by reading; the app only ever saves good data. **Smallest fix:** wrap the read in try/catch and fall back to an empty object, also when the result is not an object.
5. **Drill heading promises "no repeats until you've seen them all"** (line 387 against lines 813 to 835, sure): the drill picks every problem at random and keeps no list, so repeats can happen. **Smallest fix:** drop those words from the heading, or keep a short list of recent questions and skip them.
6. **Stage tabs show two ticks when finished** (lines 91, 699 and 705, sure, tiny): the labels "Stage 1 ✓" and "Stage 2 ✓" already have a tick, and a finished tab adds another, so they read "Stage 1 ✓ ✓". **Smallest fix:** take the tick out of the two labels.

### Checker flags that turned out fine

- Button with no handler on line 287: the first page's "← Back", disabled on purpose.
- Two `href="#"` links (lines 412 and 681): both have an onclick that runs the reset and returns false, so they do not jump.
- "key names tested in code: none found": the Enter key is tested in the inline `onkeydown` of the two drill boxes (lines 392 and 662). It works.
- Leftover CSS only: `.lock-msg` (line 227) and `.controls` (line 153) are never used.
