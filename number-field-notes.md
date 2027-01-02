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

## Exact Ledger in the cursor (2027-01-02, Lane's request)

Lane's words: "exact ledger didnt make it into the coursor on number field". The ledger was in the page, but only as a button far down the Controls, squeezed beside the pad.

- **Tap the cursor.** With the Board on, a tap on the ringed middle cell opens Exact Ledger on that number. The cell now says LEDGER under its number.
- A drag on the cursor still moves it. A tap on the other eight cells still does what it did.
- **The pad's CENTRE square** opens it too, and says LEDGER.
- The **Open Exact Ledger** button is now full width, under the pad and its note.
- Nothing was removed. Exact Ledger's own page is unchanged.
- The page before this change is `docs/fleet/history/number-field/before-2027-01-02.html`.
- Tested 2027-01-02 in a windowless browser at 1276x808 and in a true 390x800 phone frame: a tap on the cursor opens the ledger on its number, a drag moves the cursor and does not open it, a corner tap does not open it, the CENTRE square opens it, Back returns. 0 script errors. Not tried on a real phone.

## For the next session

- It is still one file. The whole of `Exact-Ledger.html` is carried as text in `LEDGER_PAGE`, in the block marked "Added 2027-01-01" just before the end of the page, and shown in a frame.
- **If Exact Ledger changes, put the new copy in here again**, or this one stays old.
- One thing is changed in the carried copy as it opens: the starting expression "1÷7" is emptied, so no answer shows first.
- Exact Ledger has no plain "#..." links, so the stacking fault seen in Math Pro cannot happen here.

## Check (2027-01-01)

- Cloud browser at 1440, 820 and 390 px wide: button shows with the Board on, ledger opens on the cursor's number, answer box empty, number pad on screen, a sum typed there works out, Back returns to the grid, the cursor still walks. 0 script errors.
- On a phone the button is inside the Controls sheet: tap Controls, then scroll to the Board part.
- Not tried on a real phone or tablet.
