# Cube center lines: notes

- **File:** `tools/cube-center-lines.html` (59057 bytes)
- **Original:** `docs/fleet/history/cube-center-lines/original/` (untouched), change log beside it.
- **Built:** in Claude chat. Filed in the repo 2026-12-31 at Lane's request.
- **Live link:** https://joshualanewilliamson617-sudo.github.io/AbstractFlowState-Apps/tools/cube-center-lines.html
- **Home page:** Tools

## What it is

Four measuring lines in 3D that cross at one center point and run on without end, with ticks counting outward by fives. Drag to turn it and zoom in on any spot. Pale rung lines join the measuring lines at each count, and you can place your own nodes on them.

## What it loads, saves and needs

- Loads two Google fonts (IBM Plex Sans and Mono); without a connection it falls back to the device's fonts.
- Saves your nodes in localStorage key `cube-center-lines.nodes.v1`.
- Uses `window.claude.hot` only to carry nodes over when the page is updated inside Claude. On GitHub it reads and saves the same localStorage key instead, so everything works there.

## Check before filing (2026-12-31)

- Byte for byte Lane's page in Claude. Nothing inside it was changed.
- No email address, key, password or personal detail found in it.
- Opened at desktop and phone width on a test copy before the push; see CLAUDE-SYNC.md for the result.
