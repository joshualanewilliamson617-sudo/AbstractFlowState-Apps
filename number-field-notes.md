# Number Field: notes

- **File:** `number-field.html`
- **Live link:** https://joshualanewilliamson617-sudo.github.io/AbstractFlowState-Apps/number-field.html
- **Home page:** Science & math.
- **History:** `docs/fleet/history/number-field/`. `before-2027-01-01.html` is the page as it was before Exact Ledger went in. The first copy in git is commit f76fa61 (2026-11-22).

## What it is

Whole numbers drawn as a picture, with the ones that follow a rule marked. Ten views (grid, triangle, Ulam, tunnel, wheel, spiral, toward zero, sphere, cube, 4D), up to sixteen rules, sound, recording, and the Board: a 3 by 3 pad with a ringed cursor that walks the table.

## Exact Ledger inside Number Field (2027-01-01, Lane's request)

- The Board part of the Controls now has an **Open Exact Ledger** button, under the 3 by 3 pad.
- It opens the whole Exact Ledger over Number Field, with the number under the cursor typed into the expression box.
- The number pad comes first. No answer is worked out until Lane presses =. (Lane: "when it pops up the numbers are first, not the read out of the answer".)
- **Back to Number Field** closes it. The grid, the cursor and the rules are as they were.
- If the Board is off there is no cursor number, so the ledger opens empty and says so.
- History and notes made there are the same ones the Exact Ledger page uses on this device.
- Nothing was removed from Number Field. Exact Ledger's own page is unchanged.

## For the next session

- It is still one file. The whole of `Exact-Ledger.html` is carried as text in `LEDGER_PAGE`, in the block marked "Added 2027-01-01" just before the end of the page, and shown in a frame.
- **If Exact Ledger changes, put the new copy in here again**, or this one stays old.
- One thing is changed in the carried copy as it opens: the starting expression "1÷7" is emptied, so no answer shows first.
- Exact Ledger has no plain "#..." links, so the stacking fault seen in Math Pro cannot happen here.

## Check (2027-01-01)

- Cloud browser at 1440, 820 and 390 px wide: button shows with the Board on, ledger opens on the cursor's number, answer box empty, number pad on screen, a sum typed there works out, Back returns to the grid, the cursor still walks. 0 script errors.
- On a phone the button is inside the Controls sheet: tap Controls, then scroll to the Board part.
- Not tried on a real phone or tablet.
