# Change log: Earth-Scope/index.html

## 2027-01-02 (animals around the world)

- **What Lane asked for:** put the animal layouts he was shown into Earth Scope.
- **What I changed:** added the elephant button, four layouts to compare, and seven rows in Sources. Ten older lines were changed to know about the new cards (tabs, controller menu, Esc, fun fact pop-up, volcano tour, tutorial, place names); nothing was removed. Details: `Earth-Scope/CHANGELOG.md`.
- The version before this is commit f6f320f. `embed.py` was not run, and `Earth-Scope/originals/` is not touched.

## 2026-12-23 (fleet fix pass)

- **What was broken:** seen fun facts are stored by their place number in the whole list, but "any left?" only compared how many numbers were stored with how many facts the topic has. After a change to the facts file, old numbers could make a topic say "you have seen all" while none were shown, or show a count like "5 of 2 seen".
  **What I changed:** "any left?" now asks whether the topic still has a fact whose number is not stored (line 2195), and the count shown is how many of the topic's own facts are stored (line 2203). The stored data keeps its name and shape.
- **What was broken:** the Ask AI code (Anthropic SDK) was loaded with no version number, so the newest release was used each time and a later release could break Ask AI and the key check.
  **What I changed:** pinned to the exact version `@anthropic-ai/sdk@1.25.0` (line 2273). It is the version cdn.jsdelivr.net gave as newest on 2026-12-23 (its own `package.json`), the pinned address answers 200 with "X-JSD-Version: 1.25.0", and its file has the default export, `beta.messages.stream`, `messages.stream`, `finalMessage` and `models.list`. So the page loads the same code today as before the pin.
- Also added a short dated entry at the end of `Earth-Scope/CHANGELOG.md` and `Earth-Scope/earth-scope-notes.md`.
- Not touched: the tour, the tutorial, the packed data, `Earth-Scope/originals/`. `embed.py` was not run.

### Left for Lane

- Problem 1: three sites are contacted that are not on the approved list (www.gmrt.org, api.gbif.org, api.inaturalist.org). Yes or no?
- Problem 3: the fun fact "Dolphins sleep with one half of the brain at a time." Reword or keep? (Needs `facts/facts.json` and the packing script.)
- Ask AI has never been run with a real key, before or after the pin.

## 2027-01-02: animal photo pins (Lane's request)

- 76 round photo pins of mammals, amphibians, fish and reptiles where they live, a card for each, and a switch and group buttons in Layers.
- Built by `animal-photos/build.py` in this folder. Credits in `animal-photos/CREDITS.md`.
- The version before this is commit 30ceaca.

## 2027-01-02: ocean animal photo pins (Lane's request)

- A fifth group of photo pins, Ocean, with 19 sea animals. 95 pins in all.
- The five group buttons now wrap onto two rows.
- List in `animal-photos/ocean.py`. Credits in `animal-photos/CREDITS.md`.
- The version before this is commit f9a9dcb.

## 2027-01-02: bird photo pins (Lane's request)

- A sixth group of photo pins, Birds, with 18 birds. 113 pins in all.
- List in `animal-photos/birds.py`. Credits in `animal-photos/CREDITS.md`.
- The version before this is commit 8822d40.
