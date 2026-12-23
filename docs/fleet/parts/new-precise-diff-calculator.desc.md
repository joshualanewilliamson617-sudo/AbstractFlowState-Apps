## Precise Diff (Product / Quotient Difference Calculator)

- **Path:** `meta-ai/precise-diff-calculator.html`
- **What it is:** a calculator that works out two results (each a product or a quotient of two numbers) and shows the exact gap between them, with no floating-point errors.
- **What it does:**
  - SET A and SET B: two number boxes each, and a "× Product" / "÷ Quotient" switch. The result line shows the sum and its answer, with a copy button. The second box may be left empty to use the first number alone.
  - A wrong entry turns the box red with "Invalid number"; dividing by 0 shows "Cannot divide by zero". Signs and decimals are allowed; commas and "1e5" style are not.
  - FINAL DIFFERENCE: | A − B | in big type (cut to 20 decimals if longer), the full answer with its count of decimals, a BREAKDOWN of Result A, Result B and the gap, and "Copy diff".
  - Reset All: empties all four boxes and sets both sets to Product. Swap Sets: swaps A and B and counts the swaps.
  - A status line names the last action.
  - The maths is the page's own whole-number code: products and gaps are exact; quotients are kept to at least 60 decimals and at least 50 real digits, rounded half-up.
- **On a phone:** the two sets stack with "VS" between them; number boxes open the decimal keypad.
- **On a desktop:** the two sets sit side by side.
- **What it saves:** nothing.
- **Needs from the internet:** Google Fonts (Inter, JetBrains Mono); without a connection plain fonts are used. React, the styles and the maths are inside the file. No price, payment, login or AI/API call.
- **Notes file:** none.
- **Tour:** no.
