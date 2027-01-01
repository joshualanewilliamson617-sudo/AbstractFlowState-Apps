# Chips & Robotics Study: Foundations: notes

- **File:** `learning-apps/chips-robotics-foundations.html` (191455 bytes, 4030 lines)
- **Original:** `docs/fleet/history/learning-apps-chips-robotics-foundations/original/` (untouched), change log beside it. The same folder holds `chips-robotics-foundations-2026-12-31.html`, the untouched 2026-12-31 page from Claude chat, as it was before the 3D start-up fix.
- **Built:** in Claude chat. First filed in the repo 2026-12-24 (the 2026-12-22 version). Replaced 2026-12-31 with Lane's newest version from Claude chat, which now runs from binary all the way to soldering a chip.
- **Live link:** https://joshualanewilliamson617-sudo.github.io/AbstractFlowState-Apps/learning-apps/chips-robotics-foundations.html

## What it is

A ten-stage self-study course from bits to a real chip and a robot, with small click-to-try widgets, quick-check questions, a vocabulary drill at the end of each stage and two 3D scenes.
The page heading is "From Bits to a Chip", under the label "Chips & Robotics Study".

## Sections

47 numbered pages plus a "Stage complete" page after each stage, one shown at a time, with a tab bar on top and Back / Next buttons. Any tab can be opened at any time. A tab gets a tick when its questions are all answered right. A score pill (top right) counts right answers out of Check presses.

- **Stage 1, binary and hex (pages 1 to 4):** why chips only know two things, hex, converting binary and hex, drill.
- **Stage 2, logic (pages 5 to 9):** AND, OR, NOT; NAND, NOR, XOR; Boolean algebra; a half adder; drill.
- **Stage 3, computer architecture (pages 10 to 14):** how a CPU is put together; registers and memory; buses and a tiny instruction set; pipelines, SIMD and PCIe; drill.
- **Stage 4, hardware design (pages 15 to 18):** intro to Verilog; simulation and testbenches; FPGA basics; drill.
- **Stage 5, electronics (pages 19 to 23):** Ohm's law; transistors; reading a datasheet and the two tools you'll use constantly; electrical and battery safety; drill.
- **Stage 6, microcontrollers (pages 24 to 28):** what a microcontroller is; digital I/O and setup/loop; reading sensors; driving a motor with PWM and motor drivers; drill.
- **Stage 7, making a chip (pages 29 to 33):** how a chip is fabricated; standard cells; the open-source RTL-to-GDSII flow; shuttle programs; drill.
- **Stage 8, robotics (pages 34 to 38):** PID control loops; kinematics; ROS 2; simple vision and safety; drill.
- **Stage 9, programming (pages 39 to 43):** Python; C; compilers versus interpreters; from source code to machine code; drill. Its finish page says "full roadmap covered".
- **Stage 10, soldering and assembly (pages 44 to 47):** tools and safety on the bench; soldering a joint in 3D; placing a chip in its socket in 3D; drill.

No price, payment step, login or outside AI/API call anywhere in the code.

## What it loads from the internet

- `https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js` (line 241), used only by the two 3D scenes (pages 45 and 46). With no connection those two scenes show a message instead of the 3D view (lines 3690 and 3818); every other page works offline.
- Fonts are the device's own (Segoe UI, Consolas or their fallbacks).

## What it saves

- localStorage key `hexbin_progress` (read line 2256, written line 2261): the score (`correct`, `total`) and a `done` list of question ids and page ids that are finished.
- The drill streaks are not saved; they start at 0 on each visit.

## Check of the 2026-12-31 version (before the push)

- At the push it was byte for byte the page Lane has in Claude chat (SHA-256 d13912f68e88a45f0222b9952918741632407da269f3e06e98a76c8b4bb2e6e9). That copy is kept in the original folder. Since the fix below, the live page differs from the Claude chat page by that one fix.
- **Blank first page where 3D can't start:** found 2026-12-31, fixed the same day. See "Fix of 2026-12-31" below.
- Page 32 (shuttle programs) still names Efabless-hosted shuttles. Efabless is said to have closed, so that line may be out of date. Left as it is; Lane decides.
- Still seen in the new file: the tab title still reads `Chips &amp;amp; Robotics Study: Foundations` (problem 1 below), the saved progress is still read with `JSON.parse` and no try/catch (problem 4, now line 2256), and the drill headings still say "no repeats until you've seen them all" (problem 5).
- The other problems below were found in the 2026-12-22 version and were not checked again line by line. Their line numbers point at the old file.

## Fix of 2026-12-31 (Lane said to correct it)

- **What was broken:** on a device that cannot start 3D, the page opened with the tab bar and nothing under it, and the page 47 drill had no question.
- **Why:** the two 3D scenes (pages 45 and 46) were built at start-up with nothing to catch a failure. When 3D could not start, the start-up stopped before the last drill was set and before page 1 was shown.
- **What I changed:** `initSolderingWidgets()` (line 3940) now tries each 3D scene on its own. If one cannot start, its box says "3D view could not load (this device could not start 3D). The lesson and quiz still work." and the rest of the page starts as normal. Nothing else in the file was changed. Nothing was removed.
- **Tested in headless Edge at 500x800:**
  - Old page with 3D switched off: blank, no drill question (the fault, seen again).
  - Fixed page with 3D switched off: page 1 shows, the drill has a question, both 3D boxes show the message, 0 script errors.
  - Fixed page with 3D on: page 1 shows, both 3D scenes are built, 0 script errors.
- **Still true where 3D cannot start:** the step buttons on pages 45 and 46 (Heat, Feed, Lower and so on) do nothing there, because there is no 3D scene for them to move. It was the same before, when the model library could not be reached. Not changed.
- **Lane: the page in Claude chat does not have this fix.** If you update the app in Claude chat and push it again, ask for this fix to be put back in.
- Not tried on a real phone.

## Code check (2026-12-24, of the 2026-12-22 version, read only, nothing fixed)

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
