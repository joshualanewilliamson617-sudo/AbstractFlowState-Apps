"""The one shared state. Every part of AirDraw reads and writes this object, so
two features can't quietly disagree about what is going on.

WHO WINS (highest first). Anything lower waits for what is above it.

 1. Closing            nothing moves, clicks or pans any more.
 2. Drawing            a held SPACE or twist keeps the button. A pan can't start, and
                       pressing SPACE during a pan ends the pan. The fist clutch is
                       ignored, and axis lock shapes the line.
 3. Side-button pan    the real mouse owns the cursor; the hand waits.
 4. Real mouse         touched within "Mouse wait ms": the hand waits.
 5. Teaching spots, or a backup click in Paint: the hand waits.
 6. Disarmed / paused  the hand does nothing. Panning still works.
 7. Fist clutch        (and its settling time) freezes the cursor.
 8. Open hand          moves the cursor.

4 and 5 also apply during a held stroke: the button stays down, but the hand does
not move the cursor until the real mouse is finished.

THREADS. Python makes single reads and writes of these fields safe. Work that has
to happen in order goes through a queue. The window's thread never waits on
anything here."""

import queue
import threading
import time
from collections import deque

now = time.perf_counter          # the one clock everything uses


class App:
    def __init__(self, settings, spots, screen):
        self.S, self.spots, self.screen = settings, spots, screen
        self.quit = threading.Event()
        self.quit_reason = ""
        self.restart = False             # start a fresh copy once this one has ended

        self.armed = False               # never saved: every run starts disarmed
        self.paused = False

        # the left button
        self.held = False                # AirDraw is holding it down
        self.space_down = False          # SPACE is held (and ours)
        self.space_click = False         # ...and it was a single click, not a stroke
        self.clicking = False            # a backup click is borrowing the mouse

        self.mouse_at = -1e9             # when the real mouse last did something
        self.pan = None                  # the Pan object (actions.py)

        self.jobs = queue.Queue()        # mouse button, undo, redo, zoom (actions.py)
        self.paint_jobs = queue.Queue()  # things to do in Paint (paint.py)
        self.voice_jobs = queue.Queue()

        self.hooks_ok = False
        self.hooks_note = ""
        self.libs_ready = threading.Event()   # the big libraries are loaded (or failed)

        self.magnifier_on = False
        self.teach_list, self.teach_i = None, None

        self.voice_state = "loads when you first use it"
        self.voice_down = False
        self.voice_up_at = None
        self.voice_listening = False
        self.voice_heard, self.voice_note, self.voice_at = "", "", -1e9

        # Paint, as last read. Per window, so several Paints never mix.
        self.paint_tools = {}            # window -> tool name, or None if unreadable
        self.paint_views = {}            # window -> (l, t, r, b, width, height) of its canvas area
        self.paint_over = 0              # the Paint window under the cursor, 0 = none
        self.paint_last = 0              # the Paint window that was in front last
        self.paint_refresh = False       # Refresh voice: look for Paint's buttons afresh
        self.color, self.color_note = None, ""
        self.paint_note, self.paint_note_at = "", -1e9     # why a Paint key did nothing
        self.undos = self.redos = 0
        self.undo_note = ""
        self.custom_i, self.custom_colors = None, [None] * 10
        self.custom_note, self.custom_at = "", -1e9

        self.tracker_note = "Loading hand tracking..."
        self.fps = 0.0
        self.rows = deque(maxlen=30 * 15)     # F9: the last 15 s
        self.log_wanted = False
        self.log_note, self.log_at = "", -1e9

    def mouse_busy(self):
        """Rules 3 and 4: the real mouse is in charge right now."""
        return (self.pan is not None and self.pan.active) or (
            self.S["mouse_wins"] and now() - self.mouse_at < self.S["mouse_wait_ms"] / 1000.0)

    def hand_blocked(self):
        """Rules 1 and 5: no hand move may be sent."""
        return self.quit.is_set() or self.clicking or self.teach_i is not None

    def active(self):
        """Rule 6."""
        return self.armed and not self.paused and not self.quit.is_set()

    def say_paint(self, note):
        self.paint_note, self.paint_note_at = note, now()

    def ask_quit(self, why):
        if not self.quit.is_set():
            self.quit_reason = why
            self.quit.set()
