#!/usr/bin/env bash
# save.sh "<commit message>"  : rebuild the two joined files and commit the fleet docs (never app files)
set -e
cd "$(dirname "$0")/../../.."
python docs/fleet/tools/assemble.py
git add docs/fleet/fleet-progress.md docs/fleet/app-descriptions.md docs/fleet/fleet-report.md docs/fleet/tools 2>/dev/null
N="Joshua Williamson"; E="224322034+joshualanewilliamson617-sudo@users.noreply.github.com"
GIT_AUTHOR_NAME="$N" GIT_AUTHOR_EMAIL="$E" GIT_COMMITTER_NAME="$N" GIT_COMMITTER_EMAIL="$E" git commit -q -m "$1

Co-Authored-By: Claude Fable 5.2 <noreply@anthropic.com>" 2>/dev/null
git log --oneline -1
