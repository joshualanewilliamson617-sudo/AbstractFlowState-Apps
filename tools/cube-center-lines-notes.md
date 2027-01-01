# Cube center lines: notes

- **File:** `tools/cube-center-lines.html` (76714 bytes)
- **Original:** `docs/fleet/history/cube-center-lines/original/` (untouched), change log beside it.
- **Built:** in Claude chat. Filed in the repo 2026-12-31 at Lane's request. Changed 2026-12-31 at Lane's request (see below); it is no longer the same as the page in Claude chat.
- **Live link:** https://joshualanewilliamson617-sudo.github.io/AbstractFlowState-Apps/tools/cube-center-lines.html
- **Home page:** Tools

## What it is

Four measuring lines in 3D that cross at one center point and run on without end, with ticks counting outward by fives. Drag to turn it and zoom in on any spot. Pale rung lines join the measuring lines at each count, and you can place your own nodes on them.

## Added 2026-12-31 (Lane's request)

- **Node menu:** clicking a node now shows two new sections at the top. "Connect this node" joins the clicked node to another one you pick. "Connect two nodes" joins any two nodes, with From set to the clicked node to start. Both use the same rules and colors as the side panel's own "Connect two nodes" section, which is still there.
- **Tool bar:** the side panel of tools is hidden when the page opens. The "Show tool bar" button in the top strip shows it, and "Hide tool bar" hides it again. The choice is kept for next time. Nothing was taken out of the tool bar.
- **Ladder count:** a "Ladder count" button in the top strip opens the whole Ladder count app over this one. "Back to Cube center lines" closes it. The Ladder count app is carried inside this file, character for character the same as `tools/ladder-count.html`, so this is still one file. Ladder count's own page is unchanged. If Ladder count is ever changed, the copy inside this file must be put in again.

## What it loads, saves and needs

- Loads two Google fonts (IBM Plex Sans and Mono); without a connection it falls back to the device's fonts.
- Saves your nodes in localStorage key `cube-center-lines.nodes.v1`.
- Saves whether the tool bar is shown in localStorage key `cube-center-lines.toolbar.v1`.
- Uses `window.claude.hot` only to carry nodes over when the page is updated inside Claude. On GitHub it reads and saves the same localStorage key instead, so everything works there.

## Check before filing (2026-12-31)

- Byte for byte Lane's page in Claude. Nothing inside it was changed.
- No email address, key, password or personal detail found in it.
- Opened at desktop and phone width on a test copy before the push; see CLAUDE-SYNC.md for the result.

## Check after the change (2026-12-31)

- Tested in a cloud browser at 390 and 1440 px wide: the tool bar starts hidden and the button shows and hides it; three nodes placed; the side panel connect still works; both new menu sections connect nodes and give the right message for a repeat link or the same node twice; links are saved and come back after a reload; Add line and Play motion still work; Ladder count opens, counts, hides its controls and closes back. 0 script errors.
- Not tried on a real phone.
