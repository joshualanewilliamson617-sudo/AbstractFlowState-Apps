# Change log: Gift-Box-Unblocker.html

## 2026-12-23 (fleet fix pass)

- **What was broken:** The built-in week plan always gave day 7 an idea of the wrong kind. The plan asked for two "Photo post" days but the built-in list holds only one photo idea, so day 7 took a Reel or Carousel idea and labelled it "Photo post".
  **What I changed:** line 1364: the last day in the fixed order is now "Carousel" instead of "Photo post" (the list holds two carousel ideas). Every day now gets an idea of its own kind. Still 3 Reels, 1 Text post, and no two days the same back to back. Checked with 20,000 shuffles of the list's formats: the old order was wrong every time, the new order never.

- **What was broken:** (Only inside claude.ai.) Pressing Stop before the AI's first words arrived left the "Writing your post brief…" dots on screen for good. After a Remix the dots also hid the old brief.
  **What I changed:** line 1024: when Stop is pressed and no words came back, the page now shows the brief it already holds, or, if there is none yet, the line "Stopped. Spin again for a new brief." It only does this for the Stop button, not when a new spin or a new box cancelled the writing. Proven on a temp copy with a stand-in AI: before the fix the dots stayed, after the fix the line shows.

- **What was broken:** (Only inside claude.ai.) The wheel picture could be tapped while a box was still opening or new vibes were loading. It then spun for the old idea and asked the AI for a brief that was thrown away a moment later.
  **What I changed:** line 775: `spin()` now also does nothing while the page is busy (`if (spinning || busy || !idea) return;`). The two places that spin on purpose set busy to false first (lines 816 and 907), so they still work. Proven on a temp copy with a stand-in AI: before the fix a tap during the wait started a second, wasted brief; after the fix it does not.

## Left for Lane

- Problem 1: on the GitHub page the AI half never runs, and the page's words still promise "this week's" trends. Lane picks: keep it a claude.ai page and change the home page words, or change the page's own words, and whether Export CSV and Download cover get a plain download.
- Problem 2: with a post type picked, the built-in box can hand out an idea made for another format under the picked label (lines 846 to 851). Lane picks: repeat ideas of the right kind, or show the other idea with its true label.
