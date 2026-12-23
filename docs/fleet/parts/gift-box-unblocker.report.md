## Gift Box Unblocker

- **Path:** `Gift-Box-Unblocker.html`
- **Status:** minor problems
- **Read:** all 1466 lines, with the Read tool, in four pieces. Nothing stepped over. No line is longer than 3000 characters (checked first with python).
- **Script check:** pass. `fleet_check.py Gift-Box-Unblocker.html`: 1 of 1 script blocks parse clean, 0 tag problems, 0 ids asked for but missing (68 asked, 77 defined), no id used twice.
- **Controls checked:** 34 fixed ones in the page (26 buttons, 4 text boxes, 1 switch, 1 drop-down, the wheel tap, the Enter key in the remix box) and 13 kinds built by script (niche chips x7, post type chips x5, holiday chips up to 5, remix chips x6, section Copy buttons, "Use this hook" x3, hook Copy x3, style and shot Copy buttons, "Make this one" x7, saved idea Copy and Delete, post Delete, 4 number boxes per post, the "Open a box" button on the empty Results page). Every one has working code behind it. 5 of the fixed buttons can never appear on the live GitHub page (problem 1). No gestures, no sensors, no other key shortcuts.

### Problems

1. **On the live page the AI half of the app never runs, and the words on the page do not say so** (lines 580 to 585, 579, 252, 268, 343, 405, 853; sure, needs Lane): the AI writer, the live trend search, the account sync and the download helper all come from `window.claude`, which only exists when the page is opened inside claude.ai. On the GitHub page `window.claude` is missing, so `hasAI()` is always false. What the person then gets:
   - Every idea comes from 12 built-in notes dated October 4, 2026 (Halloween and autumn ideas), while the page says "pulls what's getting views on Facebook this week" (line 268), "this week's trend" (line 343), "this week's trends" (line 405) and "getting reach on Facebook and Reels this month" (line 853). The small "Built-in" tag on the idea card is the only honest sign.
   - The brief is one fixed pattern with the vibe word dropped in (lines 959 to 981).
   - "Get 3 hooks" gives the same three pattern hooks every time; the button then says "Get 3 more" and gives the same three again (lines 1106 to 1114).
   - "Rewrite shot prompts" gives the same shots again (lines 1156 to 1162).
   - Never shown: the Remix box (line 1032), "Stop", "Ask AI what's working" (line 1292), "Export CSV" and "Download cover" (line 586).
   - The learning from Results still works in the built-in mode (lines 843 to 850).
   **Fix:** Lane's choice, because the ways differ in how the app works: (a) keep it as a claude.ai page and change the home page words so nobody expects live trends on GitHub; (b) change the page's own words to say "built-in ideas" when no AI is there; (c) also give "Export CSV" and "Download cover" a plain browser download when the host helper is missing, so those two work everywhere. Nothing is changed until Lane says which. This also answers the "paid tool or not" question: there is no price or payment in the code at all.
2. **With a post type picked, the built-in box can hand out an idea made for another format under the picked label** (lines 846 to 851, sure, needs Lane): the built-in list has only 1 Text post, 1 Photo post and 2 Carousels. Pick "Text post" and open two boxes: the first is the real text post idea; the second takes any unused idea (for example a dance Reel, "Low camera on your feet…") and labels it "Text post". The brief title then reads "Create a … Ramalama costume walk Text post". Line 846 only narrows the pool when a matching idea is still unused, and line 851 always stamps the wanted format. **Fix:** Lane's choice: (a) when no unused idea of that type is left, reuse the ideas of that type (repeats, but always the right kind), or (b) show the other idea with its own true format label. Either is a two-line change at 846 to 851.
3. **The built-in week plan always puts a wrong-format idea on day 7** (lines 1364 to 1369, sure): the fixed order asks for two "Photo post" days, but the list holds one photo idea. On day 7 nothing matches, so line 1367 takes whatever idea is first in the shuffled rest (a Reel or Carousel idea) and line 1369 labels it "Photo post". **Fix:** change the last word of the order on line 1364 from "Photo post" to "Carousel" (a second carousel idea is still unused at that point, so every day then gets an idea of its own kind). The mix rule still holds: 3 Reels, 1 Text post, Photo and Carousel days, no two the same back to back.
4. **Pressing Stop before the first words arrive leaves the "Writing…" dots on screen for good** (line 1024, possible): when the AI call is cancelled, the brief is only redrawn if the error carries text. If it carries none, the dots stay. After a Remix this hides the old brief, which is still held in memory (Copy brief still works) and "Undo remix" stays hidden because nothing changed (line 1083). Only inside claude.ai. Marked possible because it depends on what the host sends back on cancel, which cannot be told from the code. **Fix:** on line 1024, when there is no text from the error, redraw what is already held: `renderBrief(briefText)` if `briefText` is not empty, and for an empty one put back a short "Stopped. Spin again for a new brief." line.
5. **The wheel can be tapped while a box is still opening or new vibes are loading** (lines 775 and 792, possible): the buttons are locked during those waits (line 772) but the wheel picture is not, and `spin()` only checks `spinning` and `idea`. A tap then spins for the old idea and starts writing a brief that is thrown away a moment later. It mends itself (the new idea still gets its spin, or the running spin lands on the new words), so the cost is one wasted AI brief and a flicker. Only inside claude.ai, where opening a box takes seconds. **Fix:** line 775: `if (spinning || busy || !idea) return;`. Safe, because both places that call `spin()` on purpose set `busy = false` first (lines 816 and 907).

### Leftovers (no effect for the person using the app)

- Line 1361: `dayLabel()` is defined and never called.
- Lines 21, 25 and 26: the `data-theme` colour rules are never used; no code sets `data-theme`. Light and dark still follow the device setting (line 20).
- Lines 578 and 622: `db` is set and then only used on the same line; harmless.
- Lines 600 and 601: the `gb.saved` move is for an older version; it does its job once and then does nothing.
- No `console.log`, no commented-out code, no duplicate functions, no "TODO", "coming soon" or empty tab.

### Checked and fine

- Loads: one script and one style block, both closed. The only outside file is the Google Fonts style sheet. No path points to this laptop.
- Script order: `spin()`, the wheel click and the "New vibes" handler are written before `idea` and `busy` are declared (line 821), but they only run on a tap, after the whole script has run, so nothing is read too early. `renderDownloadButtons()` uses `briefText` and `vault` declared later; it also only runs later.
- Every function called exists. The script is at the end of the page, after every element.
- Saving: all reads go through `store.get` (line 470), which has a try/catch and a default, so missing or damaged data cannot stop the page. Every key written is read back with the same name: `gb.sound` (489/503), `gb.settings` (517/518), `gb.vault` (599/605, 635), `gb.used` (822/901), `gb.digest` (647/661), `gb.saved` (600/601). The second `JSON.parse` (line 613) copies live data, not stored text.
- Text from the person or the AI is always put in with `textContent`, never as HTML.
- Holiday dates: Thanksgiving, Mother's Day, Father's Day, Memorial Day, Labor Day and Easter are worked out by rule and read correctly.
- Phone: viewport tag; `click` covers touch and mouse; the wheel has `touch-action: manipulation`; the wheel resizes with the screen.
- The home page links it as `Gift-Box-Unblocker.html` (repo `index.html` line 71), same upper/lower case.
- The word "brain" is not in the file.
- Tour: none.
- Unclear from the code: whether the claude.ai host really offers `sample`, `sample.json`, `mcp.callTool("Exa", …)`, `db.doc` and `downloads.save` in the shape the page expects. That lives in the host, not in this file. Every such call has a catch and a built-in fallback.

### Checker flags that turned out fine

- "Saving: written `l:k`, read `l:k`": the checker saw the helper's own variable names (lines 470 and 471). The real keys are the six `gb.` keys above.
- "key names tested in code: cancelled, resource_exhausted": those are error codes from the host (lines 614, 680, 1024), not keys. The only real key is Enter in the remix box (line 1068).
- "touch events: 0, pointer events: 0, mouse events: 0": everything is buttons and one wheel tap, all on `click`.
- "fixed widths of 480px or more: 6": all six are `min-width` media rules that add columns on wide screens; none forces a width on a phone.
- "fetch calls: 0": correct. The page never goes to the internet itself, apart from the fonts.
- "JSON.parse on lines 470, 613": 470 is inside a try/catch with a default; 613 parses text the page made itself one step earlier.

## After the fix (2026-12-23)

- **Status now:** minor problems (the two "needs Lane" items are still open).
- **Fixed:**
  - Problem 3 (line 1364): the week plan's last day is now "Carousel", so every day gets an idea of its own kind. Checked by reading (the list has 8 Reel, 2 Carousel, 1 Text post, 1 Photo post ideas) and by 20,000 shuffles of those formats in python: old order wrong every time, new order never.
  - Problem 4 (line 1024): Stop with no words back now redraws the held brief, or shows "Stopped. Spin again for a new brief." when there is none. Limited to the Stop button (`briefCtl === ctl`), so a new spin or new box that cancels the writing behaves as before. Proven on a temp copy with a stand-in AI host: before, the dots stayed; after, the line shows.
  - Problem 5 (line 775): `spin()` now returns while `busy`. Proven on the same temp copy: before, a wheel tap while a box was opening started a second brief; after, it does not. The temp copies were deleted.
- **Left, needs Lane:** problem 1 (the AI half never runs on GitHub and the words do not say so) and problem 2 (wrong-format idea under the picked label, lines 846 to 851). Not touched.
- **Leftovers:** left as they are. `dayLabel()` (line 1361) and the `data-theme` colour rules are unused but harmless, and were not removed, to keep the change small.
- **Checks:** `fleet_check.py Gift-Box-Unblocker.html`: 1 of 1 script blocks parse clean, 0 tag problems, 0 ids missing. `fleet_run.py` at 390 and at 1280: 0 errors, 48 buttons, 1 canvas; the untouched original gives the same (0 errors, 48 buttons, 1 canvas) at both sizes.
- **Original kept:** `docs/fleet/history/gift-box-unblocker/original/Gift-Box-Unblocker.html`. Change log: `docs/fleet/history/gift-box-unblocker/CHANGELOG.md`.
