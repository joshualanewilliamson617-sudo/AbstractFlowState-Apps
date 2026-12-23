# Change log: Vextrix-Nexus.html

## 2026-12-23 (fleet fix pass)

No saved key changed its name or shape. Everything is still in the one key `vextrix.nexus.v1`, with the same parts as before.

- **What was broken:** "Delete everything" left the page half empty inside. Looks, subjects, voices, hooks and scheme edits were gone from memory but still on screen, and "Build prompts" and several other buttons failed until the page was reloaded.
  **What I changed:** after the wipe the page now reloads itself, so it starts clean (line 3987, in `wipeAll()`).
- **What was broken:** "Restore backup" left out five parts of the backup (locked looks, locked subjects, voice locks, the hook library, scheme edits) and still said "Backup restored".
  **What I changed:** restore now takes those five parts too, rebuilds the schemes from them, and redraws the looks, subjects, voices, hooks, calendar and Scheme Lab lists (lines 3959 to 3970, in `importAll()`). An empty hook list in a backup is skipped, the same as on load. It redraws in place and does not reload, so it also works when the browser is in "Session only" mode.
- **What was broken:** a built-in scheme that was turned off could never be turned back on: it vanished from the Scheme Lab list.
  **What I changed:** turned-off built-in schemes stay in the list with "(off)" after the name; picking one shows its built-in words and the "Reset to default" button, which turns it back on (lines 2967 to 2972, 2981, 3014 to 3022). Saving an off scheme also turns it on (lines 3006 to 3007). "Turn off" on one that is already off now says "That scheme is already off" and no longer fails (line 3041). New helper `rebuildSchemes()` (line 2957) puts the schemes back in their normal order.
- **What was broken:** a scheme could be saved with an empty Structure, Materials or Background list, which wrote the word "undefined" into prompts.
  **What I changed:** saving now needs at least one line in all five lists: structure, materials, lighting, background and colour (lines 3002 to 3004). All 23 built-in schemes already have all five.
- **What was broken:** the calendar arrows skipped or repeated a month on the 29th, 30th and 31st.
  **What I changed:** the calendar's month marker is set to the 1st when the page loads (line 3078).
- **What was broken:** deleting a queued post left it on the calendar.
  **What I changed:** the delete button now also redraws the calendar (line 4042).
- **What was broken:** the last post of an X thread could go over 280 letters (292 in the test) once the hashtags were added.
  **What I changed:** the hashtags go on the last post only when it stays within the limit; otherwise they get one more short post and the posts are renumbered (lines 3391 to 3399).
- **What was broken:** the focus timer counted ticks, not time, so it ran slow when the tab was hidden or the phone screen was off.
  **What I changed:** on start it stores the end time, and each tick works out the time left from the clock (lines 2414 and 2417). Pause, Reset and the length chips work as before.
- **What was broken:** old "Ask the AI" suggestions came back for later, different prompts, and asking again renamed ones already folded in.
  **What I changed:** the built-in advisor skips AI suggestions (line 3778), and each new AI suggestion gets its own id (lines 3864 to 3867, 3876).
- **What was broken:** the browser's Back button changed the address but not the tab.
  **What I changed:** the page now listens for the address changing and opens the tab it names (lines 4227 to 4232).
- **What was broken:** "Load into the builder" moved the Stylize slider but not the number beside it.
  **What I changed:** the number is set too (line 2795).
- **What was broken:** sequence rows said "Look re-rolled per shot" when the look is the same for every shot.
  **What I changed:** the note now says "Same look for every shot (not locked)" (line 2581).
- **What was broken:** in a "key built in" copy, an empty saved key beat the built-in key, so the copy showed "AI refine off".
  **What I changed:** when the saved key is empty the built-in one is used (line 960).
- **What was broken:** making a "key built in" copy again from a "ready" copy wrote the new key in the wrong place and left the old key in.
  **What I changed:** the settings line is now found by a pattern that accepts any key already there, so the new key replaces the old one on the same line (lines 2916 to 2922).
- **What was broken:** when the app is opened from the disk the browser will not let it read its own file, and the message told the person to do what they had already done.
  **What I changed:** the message now says the copy can only be made when the app is opened from its web address (line 2912).
- **Leftovers removed:** five icons that nothing used (`image`, `x`, `gear`, `file`, `clock`, old lines 1050, 1064, 1065, 1068, 1069), and a comment that named two files that do not exist (lines 2176 to 2177, reworded).

## Left for Lane

- The backup file holds the API key in plain text, while Settings says the key is "stored only in this browser". Choose: leave the key out of the backup, or keep it and add a warning line next to "Download backup". Not changed.
