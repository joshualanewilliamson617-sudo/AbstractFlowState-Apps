# Change log: math-roadmap.html (Field Notes)

## 2026-12-31: marked learned is saved, review fixes

- **What was broken:** "Mark this topic learned" was forgotten every time the page closed. The button was also only at the very bottom of each lesson.
  **What I changed:** Marked topics are now saved on this device. A second mark button sits at the top of each lesson. The page also remembers the topic and the level you last had open.
- **Added:** each right answer is counted once per problem and saved. The count shows beside "New problem". After 3 right on a topic, the page suggests marking it learned.
- **What was wrong:** the angles practice gave the wrong reference angle for 120, 150, 300 and 330 degrees (it said 30, 60, 30, 60; the right ones are 60, 30, 60, 30), and gave 180 and 270 as their own reference angles.
  **What I changed:** the reference angle is now the gap to the x-axis.
- **What was wrong:** the easy "list every divisor" problem had no answer box, so it could not be checked.
  **What I changed:** it now asks how many divisors there are, and checks that.
- **What was unclear:** the angles problem asked for sin, cos and radians but only checked radians, without saying so.
  **What I changed:** it now says "Enter the radians."
- **What was loose:** the fields hint called the saddle between two wells "a Lagrange point". That needs an orbit's spin as well.
  **What I changed:** the hint now says so.
- **What was wrong:** the tutor's model name was `claude-sonnet-5`, which is not a model. Now `claude-sonnet-5-6`. Not tested, because no key was used.
- Nothing was removed.
- **Fault in the first push of this change, fixed the same day:** the page did not reopen on the last topic (marks and level did come back). The reload test caught it. Fixed.
- **Checked again later the same day:** picked Vectors, marked it, set the level to hard, closed and reopened. All three came back. 0 script errors. Nothing changed in the page.
