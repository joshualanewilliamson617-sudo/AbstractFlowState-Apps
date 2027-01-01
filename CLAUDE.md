# Who I am

- I am Lane 1010011 (say it "Lane one zero one zero zero one one"). Call me Lane, not Joshua.

# Working with other Claude sessions

- Before you start, git pull and read CLAUDE-SYNC.md. Add a line: date and time, which Claude you are, what you're doing, and every file you'll touch.
- If another session's line lists the same file and isn't marked done, stop and ask Lane before you change it.
- Work on your own branch when you can. Keep changes small and only touch the files you listed.
- Never force-push, never rewrite history, never delete or rename another session's files, never change git settings or credentials.
- Only one session pushes to main (the live apps page) at a time. Pull again before pushing, check CLAUDE-SYNC.md for anyone marked "pushing", mark your line "pushing", push, then clear it.
- If you hit a conflict or any problem, stop, fix it without losing anyone's work, and write what happened under Lessons.
- **Pushing app updates (Lane's standing rule, 2026-12-14, widened 2026-12-19):** when any of Lane's apps is updated, including new ones, pull first, commit, merge to main and push to GitHub yourself so it shows on the live site. Do not stop to ask Lane's OK before pushing. This covers everything, including Core 83, Core 43 and AirDraw (Lane, 2026-12-19). It also covers every fleet batch. Log each push in CLAUDE-SYNC.md (date, time, commit, what went up).
- **docs/STATUS.md never goes to GitHub.** It stays on Lane's laptop only (it is in .gitignore). Before every push, check that no commit being pushed contains it: `for c in $(git rev-list origin/main..HEAD); do git ls-tree -r --name-only $c | grep -qx docs/STATUS.md && echo STOP $c; done` must print nothing. If it prints anything, do not push; fix it first and tell Lane.
- **Core 83 and Core 43:** each is a bundle in one HTML document. After any update to either one, tell Lane the file must also be re-attached to its Claude artifact in Claude chat.
- When you finish, update your line with what you changed and mark it done.

# How to work with Lane (his rules)

- Ask one question at a time, and wait for the answer before the next one.
- Every app is a single-file HTML app.
- One file works on both phone and desktop.
- Never remove features.
- Explain every change in plain words.
- Build only what Lane describes. No extra features and no ideas of your own unless he asks.
- Check every app for bugs and useless leftover code. Every app has a notes file.
- Keep the story of every app: the original copy untouched, a log of every change, and the current version.
- Plain English and short lines in everything you tell Lane.
- Say "the mind", never "the brain".
- Do everything fully and correctly. Never cut work short to save tokens.

# The laptop

- 4 GB of RAM. Work on one app at a time, and warn Lane before anything heavy.
- No new programs installed for testing. Buttons are checked by reading the code (Lane, 2026-12-19).

# Fleet plan (every app, one pass)

- **Phase 0:** talk and settle the plan. Done 2026-12-19.
- **Phase 1:** list every app with its name, link and category in docs/fleet/fleet-inventory.md. Start docs/fleet/fleet-progress.md, the save point for picking up after a crash.
- **Phase 2:** check every app and fix nothing. Read each app's code: does it load, does every button have working code behind it, any script errors, any placeholder pages. Write docs/fleet/fleet-report.md. Then stop and show Lane how many apps are clean, how many have button problems, and the 5 worst.
- **Phase 3:** starts only after Lane says go.
  - Money-first order: the Core 83 group, then the installable apps, then the paid tools, then everything else.
  - For each app: back up, fix, add the Lite/Desktop toggle, keep the liquid-lead look and the tour, test, then log it.
  - One git branch per batch, so backups stay off the live site. Push each batch on your own when it's done and tested (see Pushing above).
- After every app and every step, update docs/fleet/fleet-progress.md so the next session can pick up where this one stopped.
- **Lane said go on all phases at once (2026-12-22):** one full pass that lists, describes, tests, fixes and pushes. Branches made by other sessions or Grok are only checked and reported, never merged without Lane's OK.

# Home page: where each app stands (Lane, 2027-01-01)

**Lane's rule, updated 2027-01-01 (this replaces the rule from earlier that day):** from now on only three of the bottom sections are used: **Updated**, **No update yet** and **Merge projects** ("merger"). Every new app goes into one of these three. Nothing new goes into **Clone**.

**Who this is for: every way an app gets into this repo.** Claude chat, Claude Duet, Claude Code on the laptop, Claude Code in the cloud, Claude Terminal, Grok, Grok Build, Meta AI, and any app Lane adds himself. Whoever puts the app in files it this way.

- The sections are at the bottom of the home page (`index.html`). Every app is in one of them. Lane uses them to see where he is.
- They are extra lists of the same links. Never move or delete an app's file for this. Do not start a new repo.
- The lists are `CLONE`, `MERGE` and `UPDATED` in `index.html`. The rules are also written there.
- **A new app:** add it to its normal section only. It shows under "No update yet" by itself.
- **A normal update to an app:** add its link to `UPDATED` (once).
- **A new merge project:** add it to `MERGE` with what it is made from.
- **An app that goes inside a merge project:** add it to `MERGE` too, with the words "Now inside ...".
- **Clone is closed.** The apps already in `CLONE` stay there until Lane says what to do with them. Add nothing to it. An old app replaced by a newer one stays in the section it is already in.
- **Line Link** (`node-games/acute-line-nodes.html`) moved from Clone to Merge projects on 2027-01-01, because Lane asked.
- An app is in only one list. When it goes into `MERGE`, take it out of `UPDATED`.
- Do this in the same push as the app change, and say in your report which section the app is now in.

# AbstractFlowState-apps

- AirDraw lives at `airdraw/airdraw.py` (full path: `C:\Users\joshu\Documents\AbstractFlowState-apps\airdraw\airdraw.py`). Open it directly; do not search the drive for it.
