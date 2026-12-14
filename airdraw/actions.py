"""The only place that presses the mouse button, sends undo / redo, zooms and
pans. The hooks just note what you did and return at once; the two threads here
do the work, so your keyboard and mouse never wait for AirDraw."""

import threading
import time

import applog
import paint
import winapi
from state import now

MIN_DOWN_S = 0.04      # the button stays down at least this long, so Paint sees the click
NOTCH = 120            # one click of a real wheel
NOTCH_SHARE = 0.15     # Paint scrolls this share of its canvas area per notch (measured)
PAN_TICK_S = 0.008     # pan output is grouped: at most ~125 scrolls a second
PAN_IDLE_S = 10.0      # a pan with no movement this long ends by itself (safety)


class Pan:
    """Side-button pan: holding the button grabs the picture like paper. At "Pan
    speed" 100 the picture follows the mouse exactly, pixel for pixel.

    Here the hook only adds up how far the mouse moved; Actions._pan does the rest."""

    def __init__(self, S):
        self.S = S
        self.active = False
        self.finish = False              # let go normally: the last bit still counts
        self.hwnd = 0
        self.number = 0                  # goes up with each new pan
        self.moved_at = 0.0
        self.view = (1000, 600)          # the canvas area's width and height
        self.todo = [0.0, 0.0]           # picture movement not done yet, in pixels
        self.lock = threading.Lock()
        self.ready = threading.Event()

    def begin(self, hwnd, view):
        with self.lock:
            self.hwnd, self.view = hwnd, view
            self.todo[:] = [0.0, 0.0]
            self.moved_at = now()
            self.number += 1
            self.finish, self.active = False, True
        self.ready.set()

    def move(self, dx, dy):
        """The mouse moved (dx, dy) pixels; the cursor itself stays put."""
        k = self.S["pan_speed"] / 100.0 * (-1 if self.S["pan_invert"] else 1)
        with self.lock:
            self.todo[0] += dx * k
            self.todo[1] += dy * k
            self.moved_at = now()
        self.ready.set()

    def take(self):
        """How far to move the picture now: (right, down) in pixels."""
        with self.lock:
            out = tuple(self.todo)
            self.todo[:] = [0.0, 0.0]
        return out

    def end(self, finish=False):
        if self.active:
            self.finish, self.active = finish, False
            self.ready.set()


class Scroller:
    """Moves one Paint window's picture through Paint's own scroll control, which
    takes sideways and up/down together."""

    def __init__(self, pattern, view):
        self.p = pattern
        self.size, self.at = [0.0, 0.0], [0.0, 0.0]      # hidden length and position, px
        for i, side in enumerate(("Horizontal", "Vertical")):
            share = getattr(pattern, f"Current{side}ViewSize") / 100
            if getattr(pattern, f"Current{side}lyScrollable") and share > 0:
                self.size[i] = view[i] / share - view[i]
                self.at[i] = getattr(pattern, f"Current{side}ScrollPercent") / 100 * self.size[i]

    def move(self, right, down):
        # grab the paper: picture right = scroll position left
        new = [min(max(a - d, 0.0), s) for a, d, s in zip(self.at, (right, down), self.size)]
        if new != self.at:
            self.at = new                # (-1 = leave that direction alone)
            self.p.SetScrollPercent(*(a / s * 100 if s > 0 else -1 for a, s in zip(new, self.size)))


class WheelScroller:
    """The backup, if Paint's scroll control can't be reached: wheel messages.
    Paint drops a sideways scroll when an up/down one arrives (and the other way
    round), so this follows only the main direction of each pan."""

    def __init__(self, view):
        self.view, self.total, self.units, self.axis = view, [0.0, 0.0], [0.0, 0.0], None

    def move(self, right, down):
        for i, d in enumerate((-right, down)):           # right = scroll left, down = scroll up
            self.total[i] += abs(d)
            self.units[i] += d * NOTCH / NOTCH_SHARE / max(self.view[i], 1)
        if self.axis is None and max(self.total) >= 6:
            self.axis = 0 if self.total[0] >= self.total[1] else 1
        if self.axis is not None and int(self.units[self.axis]):
            n = int(self.units[self.axis])
            self.units[self.axis] -= n
            winapi.send(winapi.mouse_input((winapi.HWHEEL, winapi.WHEEL)[self.axis], data=n))


class Actions:
    def __init__(self, app):
        self.app = app
        app.pan = Pan(app.S)
        self.down_at = 0.0

    def start(self):
        for target, name in ((self._work, "actions"), (self._pan, "pan")):
            threading.Thread(target=target, name=name, daemon=True).start()

    # ---- button, undo, redo, zoom: one queue, so they happen in order ----

    def press(self):
        winapi.send(winapi.mouse_input(winapi.LDOWN))
        self.app.held, self.down_at = True, now()

    def release(self):
        wait = MIN_DOWN_S - (now() - self.down_at)
        if wait > 0:
            time.sleep(wait)
        winapi.send(winapi.mouse_input(winapi.LUP))
        self.app.held = False

    def let_go(self):
        """Closing: never leave the button down."""
        self.app.pan.end()
        if self.app.held:
            winapi.send(winapi.mouse_input(winapi.LUP))
            self.app.held = False

    def _work(self):
        app = self.app
        while True:
            job = app.jobs.get()
            if app.quit.is_set():
                return
            try:
                self.do(*job)
            except Exception:
                applog.error(f"action {job}")

    def do(self, what, *args):
        app = self.app
        if what == "down" and not app.held:
            self.press()
        elif what == "up" and app.held:
            self.release()
        elif what == "click" and not app.held:
            self.press()
            self.release()
        elif what in ("undo", "redo"):
            if app.held:
                app.undo_note = "let go of SPACE first"
            elif paint.front() != args[0]:       # checked again at the moment it's sent
                app.undo_note = "that Paint window is no longer in front"
            elif what == "undo":
                winapi.send_ctrl(0x5A)
                app.undos, app.undo_note = app.undos + 1, ""
            else:
                winapi.send_ctrl(0x59)
                app.redos, app.undo_note = app.redos + 1, ""
        elif what == "zoom" and paint.front() == args[0]:
            winapi.send_ctrl_wheel(args[1])

    # ---- pan ----

    def _pan(self):
        app, pan = self.app, self.app.pan
        while not app.libs_ready.wait(0.2):
            if app.quit.is_set():
                return
        try:
            reader = paint.Reader()
        except Exception as e:
            reader = None
            applog.log(f"pan uses the wheel ({e})")
        scroller, number = None, 0
        while not app.quit.is_set():
            if not pan.ready.wait(0.5):
                self._get_ready(reader)
                continue
            pan.ready.clear()
            if not (pan.active or pan.finish):
                continue
            try:
                if number != pan.number:
                    number = pan.number
                    scroller = self._scroller(reader, pan)
                scroller.move(*pan.take())
            except Exception as e:
                applog.log(f"pan: {e!r}; using the wheel")
                if reader:
                    reader.forget(pan.hwnd)
                scroller = WheelScroller(pan.view)
            if not pan.active:
                pan.finish = False
            time.sleep(PAN_TICK_S)

    @staticmethod
    def _get_ready(reader):
        """Find the front Paint's scroll control beforehand, so a pan starts at once."""
        hwnd = paint.front()
        if reader and hwnd and not winapi.user32.IsHungAppWindow(hwnd):
            try:
                reader.find(hwnd, id="scrollViewer")
            except Exception:
                reader.forget(hwnd)
        if reader and len(reader.cache) > 20:
            reader.forget()

    @staticmethod
    def _scroller(reader, pan):
        e = reader.find(pan.hwnd, id="scrollViewer") if reader else None
        p = reader.pattern(e, 10004, "Scroll") if e else None
        if p is None:
            return WheelScroller(pan.view)
        b = e.CurrentBoundingRectangle
        return Scroller(p, (b.right - b.left, b.bottom - b.top))
