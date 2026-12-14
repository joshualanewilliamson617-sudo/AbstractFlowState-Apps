# AirDraw: everything it does

The checklist for the rewrite of 9 December 2026. It was first written from the old
program, which is kept as `airdraw_old.py`. "Armed" means F8 is on.

- `[x]` in the new version, and checked by a test or by trying it out
- `[ ]` in the new version, but it needs your real hand, voice, mouse, phone or custom
  colours to check. See TESTING.md

## 1. Differences between your notes and the old code

| Your notes | What the old code did | In the new version |
|---|---|---|
| Follows the middle-finger knuckle | Follows the middle of the palm (average of the wrist and the 4 finger-base knuckles). Changed 26 Nov because the knuckle moved when the fist closed | Keep the palm |
| Either hand can drive, first hand seen keeps control | Only the hand chosen in settings drives (now: Left). The other is ignored | Added as "Either hand" in the Hand drop-down. Left and Right stay |
| Another key holds right-click (Colour 2) | Not in this code or its git history. (Old September files had a right-click finger pinch) | You said "if present", so not added unless you ask |
| B = paint bucket | Not in this code or its git history. Saying "fill" or "bucket" does it | Added: B picks Fill, armed and Paint in front |
| "Tap & click" settings page | Removed when SPACE became the click. Pages are Basics, Movement, Zone, Magnifier, Voice | The five pages, plus Pan and Log |
| Mini-shell collapse option | Not in this code or its git history | Skipped, as you said: the red bar no longer happens |
| Magnifier never follows the cursor | Docked is your setting, but a "Follow the cursor" choice exists | Keep both, docked stays the default |
| Axis lock | It is there, but switched OFF in your saved settings | Carry over as saved (off). L turns it on |
| Uses the iPhone (Camo) | Your saved camera is number 1, which the log names as the laptop's HP webcam. Camo was number 0 | Carry over your choice, and remember cameras by name as well as number |

Also in the code but not in your notes: 1 / 2, D, F, G / H, L, P, F9, `[ ]`, `- =`,
twist click, tilt assist, depth steady, Real mouse wins, Refresh voice.

## 2. Hand control

- [ ] Finds up to 2 hands; uses the chosen one. Keeps following the same hand if left/right labels swap
- [x] Open hand moves the cursor
- [x] Closed fist (0.12 s) freezes it; an open hand (0.12 s) carries on from where the cursor is
- [x] Freezes as soon as a finger starts to fold, and for "Clutch settle ms" after reopening
- [x] The clutch is ignored while a click is held
- [x] Smoothing: strong when the hand is slow, light when fast, extra steady while drawing
- [x] Precision mode: the cursor moves by how far the hand moves, scaled down
- [x] Acceleration: fast hand = fast cursor, up to Max speed. Never while the button is held
- [x] Short strokes while drawing (Stroke px; 0 = off)
- [x] Axis lock while drawing: exact-pixel flat or upright line, switches at a clear corner or after a pause
- [x] Curve smoothing between points while drawing
- [x] Depth steady: moving toward or away from the camera doesn't move the cursor
- [x] Tilt assist (off now): tilting the palm nudges the cursor
- [x] Twist click (off now): turning the hand edge-on holds the button; learns your palm side first
- [x] The cursor never goes onto the taskbar, even one that auto-hides
- [x] Real mouse wins: touching the mouse or touchpad makes AirDraw let go until it has been still for "Mouse wait ms"
- [x] Starts disarmed every time

## 3. Keys

Keys held down only act once. Ctrl and Alt combinations are left alone,
except that SPACE doesn't check for them.

| Key | What it does | Works when |
|---|---|---|
| F8 | Arm / disarm (camera stays on) | Any window |
| F9 | Save the last 15 s of tracking (CSV and picture) | Any window |
| SPACE | Draw mode: holds the left button. Click mode: one click | Armed, any window |
| D | Draw mode on / off (used when Paint's tool can't be read) | Armed, any window |
| M (can be changed) | Magnifier on / off | Armed, any window |
| T held (can be changed) | Listen for a tool name | Armed, Paint in front |
| C / V | Previous / next colour, through the 20 basic colours and then the custom row | Armed, Paint in front |
| 1 / 2 (number pad too) | Black / white | Armed, Paint in front |
| B | Fill tool (new) | Armed, Paint in front |
| Shift+C / Shift+V | Save where the first / last colour is (backup) | Armed, Paint in front |
| A / S | Previous / next of your 10 custom colours; skips empty ones, wraps round | Armed, Paint in front |
| Z / X | Undo / redo, one per press, not while the button is held | Armed, Paint in front |
| G / H | Flip the selection upside down / left-right | Armed, Paint in front |
| F | Fit to window | Armed, Paint in front |
| Scroll wheel | Zooms Paint around the cursor. Shift+wheel and Ctrl+wheel are left alone | Armed, Paint in front |
| Enter / Tab / Esc | Save / skip / stop, while teaching spots | Teaching |
| R | Reconnect the camera (also a button) | AirDraw window in front |
| P | Pause / carry on | AirDraw window in front |
| L | Axis lock on / off | AirDraw window in front |
| `[` `]` | Steadier / snappier | AirDraw window in front |
| `-` `=` (or `+`) | Smaller / larger hand area | AirDraw window in front |
| Esc or Q | Quit (so does the window's X) | AirDraw window in front |

**Changed:** C, V, 1, 2, Shift+C, Shift+V and T used to be taken from *every* app
while armed. Now only with Paint in front.

**Overlaps to know about.** No key has two jobs inside AirDraw. But while armed:
- typing with Paint's Text tool: these letters and SPACE act as AirDraw keys. Press F8 first
- SPACE, D and M are taken in every app, as before. Press F8 before typing

## 4. SPACE: draw or click

- [x] Over Paint with Pencil or any brush / crayon / marker: draw (hold)
- [x] Over Paint with any other tool: one click
- [x] Anywhere else, or if the tool can't be read: the Draw mode setting decides

## 5. Voice (hold T)

- [ ] Works offline; the microphone is only open while T is held
- [x] Tools: pencil, fill / bucket / paint bucket, text, eraser, color picker, magnifier, brush / brushes
- [x] Shapes: line, curve, oval / circle, rectangle / square, rounded rectangle, polygon, triangle,
      right triangle, diamond, pentagon, hexagon, right arrow / arrow, left arrow, up arrow, down arrow,
      four point star, five point star / star, six point star, rounded rectangular call out,
      oval call out, cloud call out, heart, lightning
- [x] Brushes: calligraphy brush, calligraphy pen, airbrush / spray, oil brush / oil, crayon, marker,
      natural pencil, watercolor brush / watercolor
- [x] Asks Paint for the button by name; taught spots are the backup
- [x] Buttons: Teach tool spots (12 of 12 saved), Teach colour slots (10 of 10 saved), Refresh voice

## 6. Settings and your values on 9 December

**Basics**

| Setting | Range | Yours |
|---|---|---|
| Armed (F8) | on / off | never saved |
| Hand | Left / Right / Either | Left |
| Camera flip left/right | on / off | off |
| Camera flip up/down | on / off | off |
| Camera | list | 1 |
| Clutch (fist) | on / off | on |
| Clutch settle ms | 0-500 | 404 |
| Finger straightness (x100) | 100-150 | 129 |
| Draw mode (D) | on / off | off |
| Twist click | on / off | off |
| Twist angle | 30-85 | 48 |
| Twist settle ms | 0-500 | 150 |
| Real mouse wins | on / off | on |
| Mouse wait ms | 200-3000 | 2042 |

**Movement**

| Setting | Range | Yours |
|---|---|---|
| Smoothing | 0-100 | 3 |
| Precision | on / off | on |
| Precision speed % | 5-100 | 78 |
| Accel (0 off) | 0-100 | 68 |
| Max speed % | 100-400 | 400 |
| Stroke px (0 = off) | 0-40 | 0 |
| Axis lock (L) | on / off | off |
| Lock threshold px | 2-40 | 8 |
| Axis pause ms | 50-1000 | 571 |
| Depth steady | on / off | on |
| Tilt assist | on / off | off |
| Tilt strength | 0-400 | 40 |
| Tilt dead zone | 0-45 | 0 |

**Zone**

| Setting | Range | Yours |
|---|---|---|
| Zone size % | 40-100 | 92 |
| Zone left/right | -50 to 50 | 3 (right) |
| Zone up/down | -50 to 50 | -6 (down) |

**Magnifier**

| Setting | Range | Yours |
|---|---|---|
| Magnifier key | M N J K T U Y | M |
| Zoom | 2-16 | 2 |
| Magnifier position | Docked / Follow the cursor | Docked |
| Magnifier X offset | -1500 to 1500 | 0 |
| Magnifier Y offset | -1000 to 1000 | 0 |
| Magnifier size (follow mode) | 80-320 | 191 |

**Voice**

| Setting | Range | Yours |
|---|---|---|
| Voice key | M N J K T U Y | T |

**Pan** (new)

| Setting | Range | Start value |
|---|---|---|
| Side-button pan | on / off | on |
| Pan speed % | 25-500 | 100 (exactly like paper) |
| Invert pan | on / off | off |
| Which buttons pan | Both / Back only / Forward only | Both |

**Log** (new): Verbose log, on / off, off.

Saved without a control: `swatch_first` (792, 84) and `swatch_last` (1008, 108).
Picking the same key for the magnifier and voice swaps them.

## 7. On screen

- [x] One window: camera on the left, settings with a "Settings page" drop-down on the right
- [x] Camera view: hand outline, fingertip dots (green up, grey folded), cursor ring (yellow moving,
      red button down, purple frozen), zone box, status, FPS, cursor position, camera name, voice
      messages, Paint's colour, SPACE mode, settings and key reminders
- [ ] Magnifier: docked in the corner of Paint's canvas, 1 5/16" x 1 9/16"; sharp pixels, grid (zoom 4+),
      crosshair, position and colour; clicks go straight through it
- [ ] Custom colour strip: shows for 3 s after A / S, with the current one framed

## 8. Files, camera and starting up

- [x] Reads and writes: `airdraw_settings.json`, `airdraw_spots.json` (new), `airdraw_debug.log` (new),
      `airdraw.pid`, and `airdraw_log_<time>.csv` / `.png` (F9)
- [x] Only reads: `airdraw_tool_spots.json`, the spots you taught the old version
- [x] Reads: `hand_landmarker.task` (downloads itself if missing), `vosk-model-small-en-us-0.15`
- [x] Shortcut icon: `airdraw.ico`. Shortcuts found: Start menu and taskbar (none on the Desktop itself)
- [ ] Camera: picks Camo first if none is chosen, switches live, reopens after 2 s without a picture
- [x] Only one copy runs. A second start brings the open window forward, and a stuck copy is removed by itself
- [x] The old and new versions must share the same lock, so they can't run together

## 9. What was wrong in the old version

1. **Slow to open.** The window is only made after everything else is ready: big libraries, trying
   camera numbers 0-9, the hand model. The last five starts in the log took 16 to 63 seconds.
2. **Locking up.** The window, camera, tracking and cursor share one thread. When a camera doesn't
   answer, the window waits up to 20 seconds for it, then tries again 2 seconds later.
3. **Vanishing.** The log holds 20 fatal-error records. The ones examined are inside opening the camera:
   a stuck open is abandoned, another is started on top of it, and the camera driver crashes.
   The log also has 629 "no picture" camera reopenings.
4. **Several Paint windows.** Voice and colours use the Paint window the cursor was *last over*, or any
   Paint window, not the one in front. Backup spots are fixed screen positions.
5. **The tiny red bar: cause not found.** Nothing in the old code shrinks the main window or draws a
   red bar. You said it no longer happens.

## 10. New: side-button pan

It uses Paint's own scroll control instead of wheel messages. Paint drops sideways wheel scrolling
when up/down scrolling arrives, so diagonal moves failed with the wheel. The wheel is the backup.

- [x] Hold either side button in Paint and move: the picture slides with the mouse, all directions
- [x] Normal Back / Forward in every other app
- [x] Ignored while SPACE holds the button; hand control pauses while panning
- [x] Works whenever AirDraw is open, armed or not
- [x] Pan page: on/off (on), Pan speed, Invert (off), Which buttons (Both)
