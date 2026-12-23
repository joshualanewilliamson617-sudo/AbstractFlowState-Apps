# How one older app is fixed (fleet Part 6; Lane said go on 2026-12-23)

You fix the problems already found in ONE app at a time. The findings are in the app's report part file: `docs/fleet/parts/<slug>.report.md` (and its description, `<slug>.desc.md`). Read both first.

## Hard rules (Lane's)

- Fix only what is broken. Never remove a feature. Never add a feature or an idea of your own. Keep the look, the tour and every button.
- Every app stays as it is built: single-file apps stay one file; folder apps stay folders. One file works on phone and desktop.
- Skip every problem marked "needs Lane" (a choice only Lane can make). Leave those lines alone and list them in what you send back.
- Say "the mind", never "the brain": but do NOT reword visible text in the app unless the report lists that text as a sure problem that does not need Lane.
- Do not commit, switch branches, or change git state or settings. Touch only the app's own files, its history folder and its part files.
- The laptop has very little free memory. No browsers except through the two tools below. Install nothing. node is not on this laptop.

## Steps for each app

1. **Keep the original first, before any edit.** If `docs/fleet/history/<slug>/original/` does not exist: run `git log -1 --format=%H -- <app path>` and write `docs/fleet/history/<slug>/ORIGINAL.md` (the app's path, that commit hash and its date, and one line saying the copy in `original/` is that untouched version and must never be edited). Copy the untouched file(s) into `docs/fleet/history/<slug>/original/` under their own names (use `git show HEAD:<path> > ...` or a plain copy before editing; for a folder app copy only the files you are about to change, keeping their sub-paths).
2. **Check every finding yourself before fixing it.** Open the lines the report names and confirm the fault is real by reading the code around it. Line numbers may be a little off. If a finding turns out to be wrong, do not change anything for it; say so.
3. **Fix** each real, sure (or proven "possible") problem that does not need Lane, with the smallest change. Edit by exact text replacement (python, utf-8, keep the file's line endings: most files here are CRLF in the working folder; check with `file`). A "possible" problem is fixed only if you can prove it by reading or by a test; otherwise leave it and say so.
4. **Leftovers:** remove only code that is truly unused and that no feature needs, and only if the report lists it. When unsure, leave it.
5. **Re-test after the fixes:**
   - `python docs/fleet/tools/fleet_check.py <app.html>` : every script must still parse clean, 0 tag problems. For separate .js files: `python docs/fleet/tools/fleet_check.py --js <files>`.
   - `python docs/fleet/tools/fleet_run.py <app.html>` and again with `1280 800` : opens the page once in Edge's no-window mode and lists script errors. Compare with a run of the untouched original copy: the error count must not go up. (Apps built for Claude artifacts may show errors about a missing host both before and after; that is expected. The "390" run is really about 500 px wide.) The tools wait their turn by themselves; a pause of a minute is normal.
   - To prove one fix you may make a TEMP copy in your own new subfolder of the system temp folder with a small test script added, run fleet_run.py on it, then delete it. The real file must never hold test code.
   - If a fix cannot be made to pass, undo that fix and report it.
6. **Log it:** write `docs/fleet/history/<slug>/CHANGELOG.md`:
   ```
   # Change log: <app path>

   ## 2026-12-23 (fleet fix pass)

   - **What was broken:** ... (plain words)
     **What I changed:** ... (plain words, and the line)
   ```
   End it with a short "Left for Lane" list (each skipped "needs Lane" item, one line).
7. **Update the report part file:** add at the end of `docs/fleet/parts/<slug>.report.md` a section `## After the fix (2026-12-23)` with the new status (clean / minor problems / broken), what was fixed, and exactly what is left and why.

## Send back, per app, compact

1. Status before and after
2. Each thing fixed (one line each, with the line number)
3. Each finding you checked and found NOT to be a real fault (one line each)
4. Each thing left, and why (needs Lane, or could not be proven)
5. Final checker and run results, and how they compare with the original
Never claim work you did not do. Plain English, short lines.
