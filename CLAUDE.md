# Working with other Claude sessions

- Before you start, git pull and read CLAUDE-SYNC.md. Add a line: date and time, which Claude you are, what you're doing, and every file you'll touch.
- If another session's line lists the same file and isn't marked done, stop and ask Lane before you change it.
- Work on your own branch when you can. Keep changes small and only touch the files you listed.
- Never force-push, never rewrite history, never delete or rename another session's files, never change git settings or credentials.
- Only one session pushes to main (the live apps page) at a time. Pull again before pushing, check CLAUDE-SYNC.md for anyone marked "pushing", mark your line "pushing", push, then clear it.
- If you hit a conflict or any problem, stop, fix it without losing anyone's work, and write what happened under Lessons.
- **Pushing app updates (Lane's standing rule, 2026-12-14):** when any of Lane's apps is updated, including new ones, pull first, commit, merge to main and push to GitHub yourself so it shows on the live site. Do not stop to ask Lane's OK before pushing. Log each push in CLAUDE-SYNC.md (date, time, commit, what went up).
- **docs/STATUS.md never goes to GitHub.** It stays on Lane's laptop only (it is in .gitignore). Before every push, check that no commit being pushed contains it: `for c in $(git rev-list origin/main..HEAD); do git ls-tree -r --name-only $c | grep -qx docs/STATUS.md && echo STOP $c; done` must print nothing. If it prints anything, do not push; fix it first and tell Lane.
- When you finish, update your line with what you changed and mark it done.

# AbstractFlowState-apps

- AirDraw lives at `airdraw/airdraw.py` (full path: `C:\Users\joshu\Documents\AbstractFlowState-apps\airdraw\airdraw.py`). Open it directly; do not search the drive for it.
