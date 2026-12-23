# Change log: 3D-Anatomy/ (index.html, mind.js, repro.js, games.js)

## 2026-12-23 (fleet fix pass)

- **What was broken:** the "Sound is off" message in Vocabulary sent people to Settings, which has no voice switch.
  **What I changed:** the message now says "Sound is off. Tap Unmute on a tour or lesson card to turn the voice back on." (the button reads Unmute while the voice is muted), and on a device with no voice it says "This device has no built-in voice." (index.html line 6480)

- **What was broken:** with no internet, or with the 3D library blocked, the page showed its bars and an empty stage with no words about why.
  **What I changed:** the main script now checks first that the 3D library and its turn control loaded. If not, it shows "The 3D viewer could not load. Check your connection and reload." on the stage and stops. Tested on a light temp copy with the library taken out: before, 1 script error and no message; after, 0 errors and the message. (index.html line 1541)

- **What was broken:** the Mind section and the Reproduction section used a pattern (a regex look-behind) that Safari before 16.4 cannot read, so on an older iPhone or iPad the whole section file would fail to load.
  **What I changed:** the one helper line in each file was rewritten without the look-behind. It gives the same answer: checked on 202,735 strings in python and 100,019 strings in real JavaScript, 0 differences. (mind.js line 1051, repro.js line 655)

- **What was broken:** the test question "Tap the corpus callosum" could not be answered on the male body. The test opened the two halves fully, and a full split hides every middle part; his corpus callosum is one middle part. The part card also said "Split the halves to see its cut face", which hides it.
  **What I changed:** for this one question the halves open halfway, and the word beside the slider says "Opening". The card now says "Open the halves halfway to see it between them." (mind.js lines 1068 and 135)

- **What was broken:** "Reset the view" closed the halves but left the word "Open" beside the slider and the "open like a book" caption under the view.
  **What I changed:** Reset now sets the word to "Closed" and refreshes the caption. (mind.js line 326)

- **What was broken:** on the female body the Autonomic view had no stomach ball, label or nerve line, and the Stomach card did nothing. Her body list has no stomach, and the fall-back looked for the liver marker before it was made.
  **What I changed:** the fall-back now works out the liver's place straight from the body list, so it no longer depends on the order. The list of organs and its order on screen are unchanged. (mind.js line 504) Note: the report suggested swapping two list lines; that would also have changed the order of the cards, so this smaller change was used.

- **What was broken:** in the fetal MRI view of the folding stop, the label "Longitudinal fissure (GW 8)" showed although that groove is never drawn in the MRI view.
  **What I changed:** that label has no MRI date now, and a label with no date is not shown. (mind.js line 870)

- **What was broken:** one Honest labels line read like a note to the builder ('Show it as "hundreds of thousands per minute (rough estimate)".').
  **What I changed:** it now reads: 'A fairer way to say it: "hundreds of thousands per minute", as a rough estimate.' (mind.js line 1011)

- **What was broken:** Pregnancy "On the body" and Birth could stay empty if you moved on while the female body was still loading: a second request came straight back and used a body that did not exist yet.
  **What I changed:** the load is now one shared promise, so a second request waits for the first. Tested the wrapper in real JavaScript: two requests at once, one load, both wait. (repro.js lines 183 to 185)

- **What was broken:** three lines that a screen reader reads aloud were written again on every frame (the karyotype line in Pregnancy, the week line in testis descent, the "now" line in Birth).
  **What I changed:** a small helper writes each line only when its text changes. What is shown is the same. (repro.js lines 11, 142, 446, 552 to 554)

- **What was broken:** the Organs level of the Surgery Game offered only 3 organs on the female patient (stomach, liver, gallbladder), because her heart, kidneys, bladder, pancreas and appendix have other names in her body list.
  **What I changed:** the name patterns now take her names too: heart (her two ventricles and two atria), urinary bladder ("fundus of urinary bladder"), pancreas (head, neck, body, tail, uncinate process), appendix ("vermiform appendix"). Her kidney parts carry no left or right in their names, so they are split by which side of the body they sit on and offered as "Right kidney" and "Left kidney", the same names the male patient has. Checked against both body lists in python: male still 9 organs with the same parts as before, female now 9. (games.js lines 364, 365, 368, 384)

- **What was broken:** the three section files are loaded with a fixed version tag, so a phone could keep using old copies after this change.
  **What I changed:** `KIT_VER` changed from `20261214` to `20261223`. It is used in one place only, the loader on the line above it. (index.html line 5828, used on 5827)

### How it was tested

- `fleet_check.py 3D-Anatomy/index.html`: both inline scripts parse clean, 0 tag problems, 0 ids missing.
- `fleet_check.py --js` on `mind.js`, `repro.js`, `games.js`: ok for all three.
- The full 3D page was NOT run in a browser, before or after (the laptop cannot run it with its models safely; the report was also made without a run). Two light temp pages were run with `fleet_run.py` and then deleted: `index.html` with the 3D library taken out (the new message), and a tiny page with the rewritten helpers.
- Not seen on a screen: the corpus callosum question, the female stomach marker, the fetal MRI label, the female Organs level. They are fixed from the code and the body data.

## Left for Lane

- The "Side by side" tick box in the Section menu does nothing (index.html line 931): remove it, or bring back a side-by-side view.
- The Anatomy tutor is hidden on GitHub Pages and can never open (index.html about 1124 to 1129 and 4974 to 5042): leave it hidden, or take it out.
- A web link with `?pack=<address>` loads that script without asking (index.html about 5908 to 5909): drop it, or ask first.
- Six vocabulary entries show "Image coming soon." (trapezium, rectus femoris, trachea, sympathetic trunk, enthesis, perichondrium): add pictures, or change the words.
- Leftover code and comments (report problems 7 and 18) were left in place: none of it can be seen by the user, and it could not be proven unused by running the page.
- Wording under Lane's "the mind" rule: nothing was reworded. The report lists every line for Lane.
