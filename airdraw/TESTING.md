# Testing AirDraw

Do these in order. Use a scratch picture, not one you care about.
If something goes wrong, note the number and the time. `airdraw_debug.log` in this
folder will show what happened.

## First three

**1. Closing.** Start AirDraw. Click the X. The window goes at once. Start it again
straight away: it opens normally. Do this five times. Also try Esc and Q.

**2. Two Paint windows.** Open two Paint windows side by side. Press F8.
- Click the left one. Press B, then V. Only the left one changes.
- Click the right one. Press 1, then Z. Only the right one changes.
- Click back to the left one. It still has its own tool and colour.
- Make one window narrow, so Paint folds its buttons away. B and V still work.

**3. Side-button pan.** In Paint, zoom in until there are scroll bars. Hold a side
button on the mouse and move. The picture slides with the mouse, also diagonally.
The cursor stays still. Let go: the mouse is normal again.

## Starting

4. The window shows within about a second and says "Starting camera...".
   The camera picture follows a few seconds later.
5. Start AirDraw twice. You get one window, not two.

## Hand

6. Press F8. Open hand: the cursor moves. It should feel the same as before.
7. Make a fist: the cursor stops. Move your hand, then open it: the cursor carries on
   from where it was.
8. Hold SPACE with the Pencil: it draws. Let go: it stops.
9. Choose the Fill tool. SPACE now clicks once.
10. Press L with the AirDraw window in front (axis lock). Draw: lines are exactly flat
    or upright. Press L again to turn it off.
11. Basics page, Hand: choose "Either hand". Show one hand, then take it away and show
    the other. The other takes over after about half a second. Choose "Left hand" again
    if you like that better.
12. Touch the real mouse while your hand is steering. The real mouse wins.

## Keys in Paint (F8 on, Paint in front)

| Press | You should see |
|---|---|
| C / V | Colour before / after |
| 1 / 2 | Black / white |
| A / S | Your custom colours, with a small strip on screen |
| B | Fill tool |
| Z / X | Undo / redo |
| F | Picture fits the window |
| G / H | Selection flips upside down / left-right |
| Wheel | Zoom |
| M | Magnifier on / off, in Paint's corner |
| D | Draw mode on / off |

13. Click into another app (Notepad) with F8 still on. Type "cv12asbfghzxt". Every
    letter appears.
14. A / S needs custom colours. Make one first with Paint's "Edit colors".

## Voice

15. Hold T, say "pencil", let go. Then try "star", "eraser" and "watercolor".
    The first time may take a few seconds. Your first word still counts.

## Camera

16. Basics page, Camera: switch to the other camera and back.
17. Unplug or close the camera (or Camo). AirDraw says so and keeps trying. The window
    still moves and closes. Bring the camera back: the picture returns, or press R.

## Pan, the rest

18. In the browser, the side buttons still go Back and Forward, with AirDraw open.
19. Hold SPACE and draw, and press a side button. The drawing isn't disturbed.
20. Pan page: try Pan speed, Invert, "Back only" and "Forward only".

## Long run

21. Use AirDraw for half an hour. Close it. The mouse, its side buttons and the
    keyboard all work normally.

## Automatic checks

In this folder, with AirDraw closed:

    py tests\test_parts.py
    py tests\test_motion.py

Both should end with OK. The second compares every cursor position with the old version.
It needs the folder `settings-backup-2026-12-09`.

## Going back to the old version

Close AirDraw and start `airdraw_old.py`. It uses the same settings file. If the old
one saves its settings, the new Pan choices go back to their defaults.
