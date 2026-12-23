#!/bin/bash
# Push one finished fleet branch to main by the CLAUDE-SYNC rules.
# Usage: bash docs/fleet/tools/push_batch.sh <branch> "<what went up, plain words>"
# Stops at the first problem. Never forces. Never pushes docs/STATUS.md.
set -e
BR="$1"; WHAT="$2"
export GIT_AUTHOR_NAME="Joshua Williamson" GIT_AUTHOR_EMAIL="224322034+joshualanewilliamson617-sudo@users.noreply.github.com" GIT_COMMITTER_NAME="Joshua Williamson" GIT_COMMITTER_EMAIL="224322034+joshualanewilliamson617-sudo@users.noreply.github.com"
test -z "$(git status --short | grep -v '^??')" || { echo "STOP: uncommitted changes"; exit 1; }
git checkout -q main
git pull --ff-only | tail -1
if grep -i "status: pushing" CLAUDE-SYNC.md | grep -v "Fleet full pass" | grep -q .; then echo "STOP: another session is marked pushing"; exit 1; fi
python docs/fleet/tools/sync_line.py pushing "$BR"
git add CLAUDE-SYNC.md && git commit -q -m "CLAUDE-SYNC: fleet pass marked pushing ($BR)

Co-Authored-By: Claude Fable 5.2 <noreply@anthropic.com>"
git merge --no-ff -q "$BR" -m "Merge $BR: $WHAT

Co-Authored-By: Claude Fable 5.2 <noreply@anthropic.com>"
M=$(git rev-parse --short HEAD)
for c in $(git rev-list origin/main..HEAD); do git ls-tree -r --name-only $c | grep -qx docs/STATUS.md && { echo "STOP $c holds docs/STATUS.md"; exit 1; }; done
git push origin main 2>&1 | tail -1
python docs/fleet/tools/sync_line.py done "$BR" "$M" "$WHAT"
git add CLAUDE-SYNC.md && git commit -q -m "CLAUDE-SYNC: $BR push logged ($M), pushing mark cleared

Co-Authored-By: Claude Fable 5.2 <noreply@anthropic.com>"
git push origin main 2>&1 | tail -1
git pull --ff-only | tail -1
echo "PUSHED merge $M; STATUS.md on GitHub: $(git ls-tree -r --name-only origin/main | grep -c '^docs/STATUS.md$')"
