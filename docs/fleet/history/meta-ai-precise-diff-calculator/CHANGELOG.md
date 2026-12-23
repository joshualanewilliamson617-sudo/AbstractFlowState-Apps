# Change log: meta-ai/precise-diff-calculator.html

## 2026-12-23 (fleet pass)

- **What was broken:** division cut the answer off after 60 decimal places with no rounding, though the page says "half-up". 2 ÷ 3 ended in …666, not …667. A very small answer lost its digits: 1 ÷ 3 followed by 70 zeros showed as 0, and 0.000000000000000000000000000001 ÷ 3 kept only 30 real digits, though the page says "50-digit precision".
  **What I changed:** in the page's own maths code (the `div` function, line 19) the last kept digit is now rounded half-up, and a small answer keeps more decimal places so it always has at least 50 real digits. Answers that come out exact are untouched. Multiplying, subtracting and the error messages were already right.
  Checked 20 sums against python (big numbers, negatives, decimals, empty boxes, divide by zero, wrong text): all 20 agree after the fix; 10 of 20 disagreed before.
