# Chemistry knowledge map: notes

- **File:** `learning-apps/chemistry-knowledge-map.html` (40804 bytes, 704 lines)
- **Original:** `docs/fleet/history/learning-apps-chemistry-knowledge-map/original/` (untouched), change log beside it.
- **Built:** in Claude chat, last updated 2026-12-22. Filed in the repo 2026-12-24.
- **Live link:** https://joshualanewilliamson617-sudo.github.io/AbstractFlowState-Apps/learning-apps/chemistry-knowledge-map.html

## What it is

A chemistry study guide in six sections of short notes and tables, with a Basics / Advanced switch.
A bar fixed at the bottom reads the open section aloud with the browser's own voice and flashes one word at a time.

## Sections

- **Header:** title, "Researched 14 December 2026", and the Basics / Advanced switch. Advanced shows extra lines, table rows and three extra headings in "How chemicals react".
- **Section links:** six pill links. One section is shown at a time, chosen by the `#name` at the end of the address, so each section can be linked to directly.
- **Foundations:** matter, the atom, the periodic table, bonding (table), counting and measuring.
- **Branches:** the five core branches, a block on each, and a table of applied and cross-over branches.
- **How chemicals react:** what a reaction is, signs, a table of 8 reaction types, why and how fast, equilibrium, acids and bases, redox, lab safety. Advanced adds organic reactions, energy in reactions and nuclear reactions.
- **Study order:** a 12 step list (13 in Advanced).
- **Breakthroughs:** Nobel Prizes in Chemistry 2021 to 2026, IUPAC's 2026 emerging technologies, standout discoveries of 2026 (7 tagged "Early"), ongoing frontiers, and 7 source links. All of it is fixed text in the file; nothing is fetched. The page itself says this section will go out of date.
- **Glossary:** 19 words in a table.
- **Read-aloud bar:** Read aloud / Stop, voice picker (up to 5 voices), speed slider (0.5 to 1.5), 5 subtitle colors. The line being read is highlighted and scrolled into view. Formulas are shown but not spoken.
- Light or dark follows the device setting. There is no theme button.

No price, payment step, login or outside AI/API call anywhere in the code.

## What it loads from the internet

- Line 8: preconnect to `https://fonts.googleapis.com`.
- Line 9: Google Fonts style sheet (Atkinson Hyperlegible, Bricolage Grotesque, IBM Plex Mono).
- With no connection the app still runs fully. Text falls back to Trebuchet, Verdana and Consolas. Read aloud uses the voices on the device; some voices themselves need a connection, which is up to the browser.
- Lines 425 to 431: seven source links (nobelprize.org, iupac.org, chemistryworld.com, cen.acs.org, nature.com, sciencedaily.com, scitechdaily.com). They are only opened when tapped. They were not opened in this check, so whether each page still exists is unclear from the code.

## What it saves

- localStorage key `chem-map-settings` (read line 507, written line 508): `mode` (basic or adv), `voice` (voice name), `rate` (speed) and `color` (subtitle color). All four are read back at the start. Read inside a try/catch with an empty fallback.

## Code check (2026-12-24, read only, nothing fixed)

- **Status:** minor problems
- **Read:** all 704 lines. Nothing stepped over. No line is over 1500 characters. The read-aloud sentence splitter was also run over every line of text with a small python pass to find text it drops.
- **Loads:** yes. One script and four style blocks, all closed; no local paths.
- **Script check:** 1 of 1 script blocks parse clean.
- **Controls checked:** 23 (2 level buttons, 6 section links, Read aloud / Stop, voice picker, speed slider, 5 color buttons, 7 source links). All 23 have working code or a real address behind them.
- **Phone and desktop:** viewport tag present. One flexible column up to 860 px; tables sit in boxes that scroll sideways; everything works by tap. See problem 4 for the height of the bottom bar on a narrow phone.
- **Placeholder pages:** none.
- **Only works inside Claude:** none. No `window.claude`, `window.storage`, `postMessage` or fetch. Line 7 is a `claude:search` meta tag left from the artifact; it does nothing on the GitHub page. Read aloud needs a browser with speech; where there is none the bar says so (line 682).
- **"brain" in visible text:** none.

### Problems

1. **Read aloud drops a sentence and says "4"** (line 612, with the text on line 290, sure): sentences are split at every full stop that is followed by a space or the end. In Advanced, "Blood is buffered near pH 7.4." has a full stop inside the number, so that sentence is thrown away and only "4." is read and flashed. It is the only line in the file this happens to today; any future text with a decimal number would do the same. **Smallest fix:** split only where a full stop is followed by a space or the end, without needing the sentence to start after the last one (for example `t.split(/(?<=[.!?])\s+/)`).
2. **"Early" runs into the next word when read aloud** (lines 402 to 408, sure): the Early tag is followed straight by the sentence with no space, so the reader gets "EarlyForever chemicals", "EarlyMixed plastic" and so on, spoken and flashed as one word. On screen it looks fine. **Smallest fix:** put a space after `</span>` on those seven lines.
3. **Leaving the formula out leaves a hole in four spoken sentences** (lines 138, 143, 265 and 452, read by lines 593 to 597, sure, needs Lane): formulas are removed before reading, so the voice says "The mole is particles.", "The ideal gas law, , ties pressure...", "Gibbs free energy combines both: ." and in the glossary "Mole. particles." **Smallest fix:** Lane chooses: give those four formulas a spoken form (for example a `data-say` text the reader uses in place of the formula), or reword the four lines so they still make sense without it.
4. **The bottom bar may cover the end of the page on a narrow phone** (lines 18 and 467 to 480, possible): the page leaves 190 px of room at the bottom for the bar. On a phone about 360 px wide the four controls each wrap to their own row, which by the sizes in the CSS adds up to roughly 230 px, so the last lines of a section could sit behind the bar at the very end of the scroll. Could not be proven by reading. **Smallest fix:** raise the bottom padding on line 18, or set it from the bar's real height.
5. **Voice picker can stay on "Loading voices"** (lines 487 and 548, possible, tiny): if the device reports no voices at all the list is never changed, so it keeps saying "Loading voices". Read aloud still tries the default voice. **Smallest fix:** when the list comes back empty, show "Device default voice".

### Checker flags that turned out fine

- "min-width:480px in 'table'": every table sits inside a `.tw` box with sideways scrolling (line 69), so it does not break a phone screen.
- JSON.parse on line 507: inside a try/catch with an empty fallback.
- 13 links: 6 are in-page section links handled by the `hashchange` code, 7 are the outside source links.
- "key names tested in code: none found": the app has no key shortcuts; buttons and links work with the keyboard in the normal way.
- Small leftover: the CSS answers to a `data-theme` attribute (lines 14, 15, 474, 475) but nothing in the code ever sets it. No effect.
