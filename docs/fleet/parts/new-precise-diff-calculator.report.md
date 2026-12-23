## Precise Diff (Product / Quotient Difference Calculator)

- **Path:** `meta-ai/precise-diff-calculator.html`
- **Status:** minor problems before (division not rounded, tiny quotients shown as 0); minor problems after (that fault fixed; notes wait for Lane)
- **Read:** all of the app's own code (about 22,000 characters at the end of line 19 and lines 20 to 23, read as 222 split lines), plus lines 1 to 11 and 24 to 30. Stepped over: line 7 (packed Tailwind styles), lines 12 to 19 up to the app's start (packed React, React DOM and the four icon shapes), line 25 (the export's small outside-links script).
- **Script check:** 2 of 2 script blocks parse clean, 0 tag problems. Opens with 0 errors at 390×800 and 1280×800.
- **Controls checked:** 4 number boxes, 4 Product/Quotient buttons, 2 copy-result buttons, Copy diff, Reset All, Swap Sets. All have working code. Proven in a temp copy in Edge: 20 sums typed in and read back, then compared with python; Swap, Reset, the "Nothing to copy" message. Copy was proven with a stand-in clipboard (right text copied, "Copied" shown); the real clipboard call does not answer in the no-window browser, so that one step is by reading.

### Problems

1. **Division cut short, not rounded; tiny quotients became 0** (line 19, `div`; sure; FIXED 2026-12-23): the quotient was a whole-number division at 60 decimals with the rest thrown away. **Fix made:** round the last digit half-up; add decimals when the answer is small so 50 real digits are always kept.
2. **Label says "Decimal.js 10.4.3"** (line 19; sure, needs Lane): the Decimal.js library is not in the file; the page uses its own small maths code (which works). **Choices:** leave, or reword the two labels (top chip and footer).
3. **Tab title is "React Artifact"** (line 6; sure, needs Lane): **Choices:** leave, or set it to the page's name.
4. **Reset All does not go back to the opening sums** (line 19; needs Lane, may be as meant): it empties the boxes and sets both sets to Product; the page opens with 2.5 × 4.1 and 10 ÷ 2. The status line says "cleared all fields", so it does what it says.
5. **"1,000" and "1e5" are "Invalid number"** (line 19; needs Lane, may be as meant). **Choices:** leave, or accept commas.

Leftovers, no effect: the "Loading precision engine…" line can never show; `formula`, `rawA1`, `rawA2`, the `lastAction` prop and the status ref are never used; `rounding` is stored and never read.

### Checker flags that turned out fine

- `<script>` opens 3, closes 2: one "open" is text inside packed React.
- Headless Edge will not go narrower than about 490 px, so the "390" run is really 490 wide; no sideways overflow there (477 of 492).
