# Branch report: every branch other than main and this job's own

- **Written:** 2026-12-23, after `git fetch --all` (no prune).
- **Compared with:** main at 4fb9875 (after fleet fix batch 4).
- **Rule:** none of these branches is merged by the fleet pass. They wait for Lane. Each was only checked.
- **How the merge test was done:** `git merge-tree --write-tree main <branch>`. It works in memory, so no half-done merge was ever left, and nothing was committed.
- **Not listed:** main, and this job's own branches (fleet/full-pass-setup, fleet/meta-ai-push, fleet/fix-batch-1 to 6). The local branch `fleet/meta-ai-builds` is this job's too: it must never be pushed (see Lessons in CLAUDE-SYNC.md).
- **Stashes:** none.

## The short answer

- **18 other branches.**
- **15 are already fully inside main.** They hold nothing main does not have. Nothing to merge.
- **3 hold work that is not in main.** All three conflict with main today. One is worth fixing up (Power & Signal). Two should not be merged.

## Branches with their own work (3)

### claude-code/power-and-signal

- **What it is:** one commit, 990b5e5, 2026-12-16, Joshua Williamson: "Add Power & Signal: how the grid, cell phones and satellites work and depend on each other". CLAUDE-SYNC.md has its line (Power & Signal, 2026-12-16).
- **Ahead / behind main:** 1 ahead, 73 behind.
- **Files it changes:** adds `power-and-signal.html` (3,819 lines) and `power-and-signal-NOTES.md`; adds one home page line `["Power & Signal", "power-and-signal.html", "How the grid and cell phones work"]` to `index.html`; adds its line to `CLAUDE-SYNC.md`.
- **Merges cleanly?** No. One conflict: `CLAUDE-SYNC.md` (both sides added lines in the same place). `index.html` merges by itself.
- **Check of its app file** (quick check, from its worktree, read only): well formed, 0 tag problems, 1 of 1 script blocks parse clean, phone tag present. Opened once in the no-window browser at phone and desktop size: 0 errors, 18 buttons, 1 canvas, and the first screen shows "37 scenes in 6 lessons". It was not read line by line and no button was pressed.
- **Verdict: needs a fix first.** The only thing in the way is the CLAUDE-SYNC.md conflict: keep both sets of lines. After that it is ready, if Lane wants the app on the home page.

### docs/full-status-2026-12-14

- **What it is:** 6 commits, last 9e0c518, 2026-12-14, Joshua Williamson: "Home page: buttons for 7 new apps, Dirt Derby button now says Dirt Derby 5". An old line of work from 2026-12-14 that main has since passed.
- **Ahead / behind main:** 6 ahead, 102 behind.
- **Files it changes:** 69 files against the shared starting point. Almost all are older versions of files main has newer versions of. The only file it has that main does not is `docs/STATUS.md`.
- **Merges cleanly?** No. Conflicts in `CLAUDE-SYNC.md`, `CP3.html`, `apex-prism/index.html`, `canvas-drop.html`, `core-43/frame.html`, `core-43/js/editor/sections-tab.js`, `deal-time.html`, `lapse-369.html`. Why: the branch holds older copies of files that main has changed since, several of them in this fleet pass.
- **Verdict: conflicts, and do not merge.** It carries `docs/STATUS.md`, which must never go to GitHub, and it would put old versions over new ones. This branch is local only; it is not on GitHub. Keep it as a record or let Lane decide.

### earth-scope-volcano-tour

- **What it is:** 3 commits, last 490ea81, 2026-12-17, Joshua Williamson: "CLAUDE-SYNC: Earth Scope volcano tour done, not pushed". CLAUDE-SYNC.md has its line, and Lane said not to push it.
- **Ahead / behind main:** 3 ahead, 73 behind.
- **Files it changes:** 5 files: `Earth-Scope/index.html`, `Earth-Scope/CHANGELOG.md`, `Earth-Scope/earth-scope-notes.md`, `CLAUDE-SYNC.md`, and one more under Earth-Scope.
- **Merges cleanly?** No. Conflicts in `CLAUDE-SYNC.md`, `Earth-Scope/CHANGELOG.md` (both sides added the file), `Earth-Scope/earth-scope-notes.md` and `Earth-Scope/index.html`. Why: the Earth Scope remaster that is live on main already has its own volcano tour and rewrote the same parts.
- **Verdict: conflicts, and do not merge.** Main's remaster replaced this work. One of its commits (71da373) also holds a private note in a comment, so it should stay off GitHub. This branch is local only.

## Branches already fully inside main (15)

Each of these is 0 commits ahead of main, so a merge would change nothing. All "merge cleanly" in the sense that there is nothing to merge. No app check was needed, because every file they hold is already main's or older.

| Branch | Last commit | Date | Behind main | Verdict |
|---|---|---|---|---|
| anatomy-mind-reproduction | 500f0b9 CLAUDE-SYNC: push of the 3D Anatomy build done | 2026-12-15 | 73 | already in main, nothing to merge |
| apex-prism-byte-pyramid-merge | 9be4476 CLAUDE-SYNC: Prism Byte merge pushed, done | 2026-12-17 | 71 | already in main |
| claude-code/earth-scope-complete | 4bc601e CLAUDE-SYNC: Earth Scope push done | 2026-12-20 | 54 | already in main |
| claude-code/earth-scope-runs | e47da62 Earth Scope remaster: volcano tour, Oceans tab, LiDAR terrain, Settings | 2026-12-17 | 70 | already in main |
| claude-code/earth-scope-tablet-memory | 7163e0c CLAUDE-SYNC: Earth Scope tablet fix marked pushing | 2026-12-20 | 49 | already in main |
| claude-terminal/3d-anatomy-buildout | 2fc75dc 3D Anatomy round 6 | 2026-12-14 | 91 | already in main |
| earth-scope-remaster-tour-oceans | e47da62 Earth Scope remaster | 2026-12-17 | 70 | already in main |
| fleet/phase-1-inventory | a61cd2d CLAUDE-SYNC: Fleet Phase 1 marked pushing | 2026-12-20 | 52 | already in main (the earlier fleet session's branch) |
| publish/2026-12-14 | 92abfb6 CLAUDE-SYNC log for this session; keep docs/STATUS.md out of the repo | 2026-12-14 | 99 | already in main |
| rules/auto-push-2026-12-14 | aae813d Standing rule: push app updates to GitHub without waiting | 2026-12-14 | 97 | already in main |
| sync-setup | 500f0b9 CLAUDE-SYNC: push of the 3D Anatomy build done | 2026-12-15 | 73 | already in main |
| origin/add-missing-apps-2026-12-13 | 06d8638 Update CP3 to v0.8.1, Core 83 to the business version, Dirt Derby to Dirt Derby 4 (author: Claude) | 2026-12-13 | 125 | already in main |
| origin/anatomy-mind-reproduction | 500f0b9 | 2026-12-15 | 73 | already in main |
| origin/apex-prism-byte-pyramid-merge | 9be4476 | 2026-12-17 | 71 | already in main |
| origin/claude-terminal/3d-anatomy | b66b4d3 CLAUDE-SYNC: mark Claude Terminal's 3D Anatomy line done | 2026-12-14 | 102 | already in main |

All were authored by Joshua Williamson except where shown.

## Other working folders (worktrees), left alone

- `AbstractFlowState-Apps-power-signal`: the Power & Signal branch, clean.
- `AbstractFlowState-Apps-apex-prism`: the Prism Byte merge branch.
- `AbstractFlowState-Apps-sync-setup`: has uncommitted edits to CLAUDE.md and CLAUDE-SYNC.md and a new docs/research/README.md from another session. Not touched.
- In the main clone, another session's untracked files were left alone: `Earth-Scope/originals/index-before-section1..12.html` and `docs/research/*`.
