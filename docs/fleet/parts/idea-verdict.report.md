## Idea Verdict

- **Path:** `Idea-Verdict.html`
- **Status:** minor problems
- **Read:** all 433 lines, with the Read tool. Nothing stepped over.
- **Script check:** pass. `fleet_check.py Idea-Verdict.html`: 1 of 1 script blocks parse clean, 0 tag problems, 0 ids asked for but missing.
- **Controls checked:** 15 (3 buttons, 3 text boxes, the price box, the description box, 3 drop-downs, 4 tick chips). 13 do something real. 2 have no effect: the email box and the description box (problems 1 and 2). No key shortcuts, gestures or sensors.

### What the paywall does (traced line by line)

- The price bar (lines 286 to 292) shows "$9", "$29" crossed out, and "Unlock verdict".
- The button's code is lines 418 to 425. It builds the GO, PIVOT or PASS stamp, removes the class `is-locked` (which is only a blur, line 81), and hides the price bar and the demo line. That is all.
- No payment happens. There is no `fetch`, no link, no form address, no payment name (Stripe, PayPal, Gumroad) and no outside script anywhere in the file. The only outside address is Google Fonts.
- "Demo mode" is only the sentence on line 293. No variable or setting stands behind it.
- The full report is written into the page at line 383 to 407, before any unlock. The lock is a blur over text that is already there.
- The form is stopped from being sent anywhere (line 374), and the boxes have no `name`, so nothing would travel even if it were sent.

### Problems

1. **The email box promises a copy that is never sent** (line 195, sure, needs Lane): the label says "Email for your verdict copy". No script reads `#email` (the checker says so and the read confirms it: the form values are collected on lines 375 and 376, and email is not among them). The address is not sent, not saved, not used. Someone who types an email waits for a copy that never comes. **Fix:** Lane's choice, because the two ways change how the app works: (a) take the promise out of the label, or (b) connect a real way to send the copy. Nothing is changed until Lane says which.
2. **The description box has no effect** (lines 144 and 375, sure, needs Lane): "What is it, in one or two sentences?" is read into `f.desc` and never used. The verdict comes only from the name, category, price, channels, stage and budget. Two different descriptions give the same verdict. **Fix:** Lane's choice: leave it (it does no harm), or have the docket show the text back. Making the verdict depend on it would be a new feature.
3. **The page charges nothing but shows a price, and does not say its numbers are examples** (lines 130, 288 to 293 and 303, sure, needs Lane): this is not a code fault. The page says "We'll tell you who actually buys it", but the figures are fixed per category and marked in the code as "illustrative figures for a demo engine, not live market data". No visible text says so. As long as unlocking is free this harms nobody. Before a payment link is connected, Lane should decide what the page says about where the numbers come from. **Fix:** none now; flagged so it is not missed when the tool is made paid.

### Leftovers (no effect for the person using the app)

- Lines 26 to 29: the `data-theme="dark"` colours and the `data-theme="light"` test on line 21 are never used; no code sets `data-theme`. Dark and light still follow the device setting (line 20).
- Line 375: `f.desc` is the only value collected and then dropped (problem 2).
- No `console.log`, no commented-out code, no duplicate functions, no "TODO" or "coming soon".

### Checked and fine

- Loads: one script block and one style block, both closed. The only outside file is the Google Fonts style sheet; with no connection the page still works in the device's fonts.
- Script errors: every function called exists; all 38 ids the code asks for exist; the script sits at the end of the page, after every element it uses.
- The four channel values in the form (lines 167 to 170) match the four channel names in every one of the 9 categories (lines 305 to 313), so the reach score never meets a missing number.
- The age, income and place bars always add up to 100 (lines 322 to 326).
- Filing a second idea after an unlock works: the seal box is rebuilt from the spare text on line 412, the blur goes back on, and the price bar comes back (lines 410 and 411).
- Text typed by the person (name, buyer guess) goes in with `textContent` (lines 384 and 394), so it cannot break the page.
- Saving: the app saves nothing, so there is nothing to read back.
- Phone: viewport tag present; boxes stack under 620 px; no fixed widths.
- The home page links it as `Idea-Verdict.html` (repo `index.html` line 124), which exists with the same upper/lower case.
- The word "brain" is not in any visible text.
- Tour: the app has none.

### Checker flags that turned out fine

- "controls whose id never appears in any inline script: 1, `#email`": true, and real. It is problem 1.
- "key names tested in code: none found": the app has no key shortcuts. Enter in a text box sends the form, which is the browser's own behaviour.
- "touch events: 0, pointer events: 0": the page is a form with buttons; `click` and `submit` cover touch and mouse.
- "Saving: none": correct, nothing is saved.
