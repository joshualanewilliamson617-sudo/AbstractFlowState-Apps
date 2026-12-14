"""Everything AirDraw does in Microsoft Paint.

SEVERAL PAINT WINDOWS. The old version used "the Paint the cursor was last over",
or simply the first one Windows listed. The rule now:
  - A key acts on the Paint window in FRONT when you press it. That window goes
    along with the job, and is checked again at the moment of the action. If
    another window has come to the front meanwhile, nothing happens.
  - SPACE is a mouse press, and Windows gives a press to the window under the
    cursor, so draw-or-click comes from the tool of the Paint under the cursor.
  - What is known about Paint (tool, canvas, colour slot, buttons) is kept
    separately for each window.

Paint is asked for its buttons by name (Windows UI Automation), so the mouse
doesn't move. In a narrow window Paint folds its buttons into drop-downs; those
are opened and closed again as needed. If Paint can't be read at all, the saved
spots are clicked instead."""

import ctypes
import queue
import sys
import threading
import time
from ctypes import wintypes

import applog
import winapi
from settings import CUSTOM_SPOTS, SWATCH_SPOTS, TOOL_SPOTS
from state import now
from winapi import user32

TOOL_POLL_S = 0.2      # how often Paint's tool is read
VIEW_POLL_S = 0.5      # ...its canvas area and colour
RETRY_S = 0.25         # wait before asking a busy Paint again
LEARN_S = 60.0         # ...and where its buttons are (for the backup)
# these tools draw; the rest click
DRAW_WORDS = ("pencil", "brush", "crayon", "marker", "calligraphy")

PALETTE = {            # Paint's 20 basic colours, in order
    "Black": (0, 0, 0), "Gray": (127, 127, 127), "Dark red": (136, 0, 21), "Red": (237, 28, 36),
    "Orange": (255, 127, 39), "Yellow": (255, 242, 0), "Green": (34, 177, 76),
    "Turquoise": (0, 162, 232), "Indigo": (63, 72, 204), "Purple": (163, 73, 164),
    "White": (255, 255, 255), "Light gray": (195, 195, 195), "Brown": (185, 122, 87),
    "Rose": (255, 174, 201), "Gold": (255, 201, 14), "Light yellow": (239, 228, 176),
    "Lime": (181, 230, 29), "Light turquoise": (153, 217, 234), "Blue-gray": (112, 146, 190),
    "Lavender": (200, 191, 231)}

TOOLS = {"Pencil", "Fill", "Text", "Eraser", "Color picker", "Magnifier"}
BRUSH_TYPES = {"Calligraphy brush", "Calligraphy pen", "Airbrush", "Oil brush", "Crayon", "Marker",
               "Natural pencil", "Watercolor brush"}
SPOT_FOR = {"Brushes": "brush", "Airbrush": "spray"}

_u, _g = ctypes.WinDLL("user32"), ctypes.WinDLL("gdi32")
_u.GetDC.restype = wintypes.HDC
_u.GetDC.argtypes = [wintypes.HWND]
_u.ReleaseDC.argtypes = [wintypes.HWND, wintypes.HDC]
_g.GetPixel.argtypes = [wintypes.HDC, ctypes.c_int, ctypes.c_int]
_g.GetPixel.restype = wintypes.DWORD

_loading = threading.Lock()
_exe = {}              # process id -> is it mspaint.exe


def is_paint(hwnd):
    """A main Paint window. (Not its Save box: letters typed there are yours.)"""
    if not hwnd or winapi.class_of(hwnd) != "MSPaintApp":
        return False
    pid = winapi.pid_of(hwnd)
    if pid not in _exe:
        if len(_exe) > 200:
            _exe.clear()
        _exe[pid] = winapi.exe_of(pid) == "mspaint.exe"
    return _exe[pid]


def front():
    """The Paint window in front right now, or 0."""
    h = winapi.foreground()
    return h if is_paint(h) else 0


def draws(tool):
    return None if tool is None else any(w in tool.lower() for w in DRAW_WORDS)


def draw_mode(app):
    """SPACE right now: True = hold to draw, False = one click."""
    h = winapi.window_at(*winapi.cursor_pos())
    d = draws(app.paint_tools.get(h)) if is_paint(h) else None
    return app.S["draw_mode"] if d is None else d


def mode_words(app):
    over, setting = app.paint_over, app.S["draw_mode"]
    tool = app.paint_tools.get(over) if over else None
    if tool is not None:
        return f"{'DRAW' if draws(tool) else 'CLICK'} - Paint's tool is {tool}"
    why = "Paint's tool can't be read" if over else "not over Paint"
    return f"{'DRAW' if setting else 'CLICK'} - Draw mode {'on' if setting else 'off'} (D), {why}"


def view_size(app, hwnd):
    """The canvas area's width and height, for panning."""
    v = app.paint_views.get(hwnd)
    if v:
        return v[4], v[5]
    _, _, w, h = winapi.client_box(hwnd)         # not read yet: all but the toolbars
    return max(w, 200), max(h - 190, 200)


def next_slot(start, step, filled):
    """From slot `start` (None = none yet), `step` on, skipping empty ones and
    wrapping round. None if every slot is empty."""
    if not any(filled):
        return None
    n = len(filled)
    i = start if start is not None else (-1 if step > 0 else 0)
    for _ in range(n):
        i = (i + step) % n
        if filled[i]:
            return i
    return None


def screen_rgb(x, y):
    """The colour of one screen pixel, or None."""
    dc = _u.GetDC(None)
    try:
        c = _g.GetPixel(dc, int(x), int(y))
    finally:
        _u.ReleaseDC(None, dc)
    return None if c == 0xFFFFFFFF else (c & 0xFF, (c >> 8) & 0xFF, (c >> 16) & 0xFF)


def mid(r):
    return (r.left + r.right) // 2, (r.top + r.bottom) // 2


class Elsewhere(Exception):
    """The Paint window the key was meant for is no longer in front."""


class Reader:
    """Paint's buttons through Windows UI Automation."""

    # property and pattern numbers from UIAutomationClient.h
    NAME, AUTOID, TYPE, CLASS = 30005, 30011, 30003, 30012
    BUTTON, ITEM, RADIO = 50000, 50007, 50013

    def __init__(self):
        sys.coinit_flags = 0             # these threads need no message loop
        with _loading:                   # (the Paint and pan threads each have a Reader)
            import comtypes
            import comtypes.client
            comtypes.CoInitializeEx(0)
            self.m = m = comtypes.client.GetModule("UIAutomationCore.dll")
        self.ia = comtypes.client.CreateObject("{e22ad333-b25f-460c-83d0-0581107395c9}",
                                               interface=m.IUIAutomation2)
        self.ia.ConnectionTimeout = 2000  # a frozen Paint can't freeze this thread for long
        self.ia.TransactionTimeout = 3000
        self.cache = {}                  # (window, what) -> element

    def cond(self, **want):
        out = None
        for k, v in want.items():
            c = self.ia.CreatePropertyCondition(
                {"name": self.NAME, "id": self.AUTOID, "type": self.TYPE, "cls": self.CLASS}[k], v)
            out = c if out is None else self.ia.CreateAndCondition(out, c)
        return out

    def find(self, hwnd, **want):
        key = (hwnd, tuple(sorted(want.items())))
        e = self.cache.get(key)
        if e is not None:
            try:
                r = e.CurrentBoundingRectangle
                if r.right > r.left:     # still there, and not folded away
                    return e
            except Exception:
                pass
            del self.cache[key]
        e = self.ia.ElementFromHandle(hwnd).FindFirst(4, self.cond(**want))
        if not e:
            return None
        self.cache[key] = e
        return e

    def all(self, root, **want):
        f = root.FindAll(4, self.cond(**want))
        return [f.GetElement(i) for i in range(f.Length)]

    def window(self, hwnd):
        return self.ia.ElementFromHandle(hwnd)

    def pattern(self, e, number, name):
        p = e.GetCurrentPattern(number)
        return p.QueryInterface(getattr(self.m, f"IUIAutomation{name}Pattern")) if p else None

    def press(self, e):
        """Like clicking it, without the mouse."""
        for number, name, do in ((10000, "Invoke", "Invoke"), (10010, "SelectionItem", "Select"),
                                 (10015, "Toggle", "Toggle")):
            p = self.pattern(e, number, name)
            if p is not None:
                getattr(p, do)()
                return
        raise LookupError("that button can't be pressed")

    def folded(self, hwnd, group):
        """The drop-down a narrow Paint folds `group` into, or None."""
        return self.find(hwnd, name=group, id="CollapsedButton")

    def unfold(self, hwnd, opener, find, seconds=1.2):
        """Open `opener`'s drop-down and wait for find() to see something."""
        p = self.pattern(opener, 10005, "ExpandCollapse")
        if p is None:
            raise LookupError("that menu can't be opened")
        p.Expand()
        until = now() + seconds
        while True:
            got = find()
            if got:
                return got, p
            if now() > until:
                self.fold(p)
                raise LookupError("Paint's menu didn't open")
            time.sleep(0.04)

    @staticmethod
    def fold(p):
        try:
            if p.CurrentExpandCollapseState == 1:
                p.Collapse()
        except Exception:
            pass

    def forget(self, hwnd=None):
        for k in [k for k in self.cache if hwnd is None or k[0] == hwnd]:
            del self.cache[k]


class Paint(threading.Thread):
    def __init__(self, app):
        super().__init__(name="paint", daemon=True)
        self.app = app
        self.r = None
        self.acted = False               # this job has already pressed its button
        self.slots = {}                  # window -> which custom colour slot it's on
        self.colors = {}                 # window -> its Colour 1
        self.learned = {}                # window -> (toolbar width, when)
        self.view_t = 0.0
        self.said = set()                # problems already logged

    def run(self):
        app = self.app
        try:
            self.r = Reader()
        except Exception as e:
            applog.log(f"can't read Paint ({e}): using the saved spots")
        while not app.quit.is_set():
            try:
                job = app.paint_jobs.get(timeout=TOOL_POLL_S)
            except queue.Empty:
                job = None
            if app.quit.is_set():
                return
            if job is not None:
                self.do(*job)
                continue
            try:
                self.look()
            except Exception as e:
                self.say_once("reading Paint", e)

    def say_once(self, what, e):
        if (what, type(e)) not in self.said:
            self.said.add((what, type(e)))
            applog.log(f"{what}: {e!r}")

    # -------------------------------------------------------------- jobs ---

    def check(self, hwnd):
        if front() != hwnd:
            raise Elsewhere

    def do(self, what, arg, hwnd):
        t = now()
        try:
            self.check(hwnd)
            if self.r is None:
                raise LookupError("Paint can't be read")
            self._try(what, arg, hwnd)
            note = ""
        except Elsewhere:
            note = "not done: that Paint window is no longer in front"
        except Exception as e:
            applog.log(f"{what} {arg} by name didn't work ({e!r}): trying the backup")
            try:
                self.check(hwnd)
                note = self._backup(what, arg, hwnd)
            except Elsewhere:
                note = "not done: that Paint window is no longer in front"
            except Exception as e2:
                note = f"didn't work ({e2})"
        app = self.app
        applog.detail(f"paint {what} {arg} on window {hwnd}: {note or 'ok'}, {(now() - t) * 1000:.0f} ms")
        if what == "voice":
            app.voice_note, app.voice_at = note, now()
        elif what == "color":
            app.color_note = note
        elif what == "custom":
            app.custom_note = note or app.custom_note
        elif note:
            app.say_paint(note)

    def _try(self, what, arg, hwnd):
        """Do it by name. A busy Paint sometimes gives no answer for a moment, so
        try twice, but never again once the button itself was pressed: that could
        step a colour twice or flip the picture back."""
        for attempt in (1, 2):
            self.acted = False
            try:
                getattr(self, "_" + what)(hwnd, arg)
                return
            except Elsewhere:
                raise
            except Exception as e:
                if self.acted:
                    applog.log(f"{what} {arg}: pressed, but Paint was slow to answer ({e!r})")
                    return
                if attempt == 2:
                    raise
                self.r.forget(hwnd)
                time.sleep(RETRY_S)
                self.check(hwnd)

    def press(self, hwnd, e):
        """Press it, if its Paint is still the one in front."""
        self.check(hwnd)
        self.acted = True
        self.r.press(e)

    def _voice(self, hwnd, name):
        self._tool(hwnd, name)

    def _tool(self, hwnd, name):
        """Switch to the tool, shape or brush called `name`."""
        r = self.r
        if name == "Brushes" or name in BRUSH_TYPES:
            b = r.find(hwnd, id="BrushesSplitButton")
            if not b:
                raise LookupError("no Brushes button")
            if name == "Brushes":
                self.press(hwnd, b)
                return
            e, menu = r.unfold(hwnd, b, lambda: r.find(hwnd, name=name))
            try:
                self.press(hwnd, e)
            finally:
                r.fold(menu)
            return
        want, menu = {"name": name, "cls": "ToggleButton"}, None
        e = r.find(hwnd, **want)
        if not e:                        # a narrow window: inside the Tools / Shapes drop-down
            opener = r.folded(hwnd, "Tools" if name in TOOLS else "Shapes")
            if not opener:
                raise LookupError(f"no {name} button")
            e, menu = r.unfold(hwnd, opener, lambda: r.find(hwnd, **want))
        try:
            p = r.pattern(e, 10015, "Toggle")
            if p.CurrentToggleState != 1:        # already on: pressing would turn it off
                self.check(hwnd)
                self.acted = True
                p.Toggle()
        finally:
            if menu:
                r.fold(menu)

    def _fit(self, hwnd, _):
        b = self.r.find(hwnd, name="Fit to window", type=Reader.BUTTON)
        if not b:
            raise LookupError("no Fit to window button")
        self.press(hwnd, b)

    def _flip(self, hwnd, item):
        r, outer = self.r, None
        b = r.find(hwnd, id="Flip")
        if not b:
            opener = r.folded(hwnd, "Image")
            if not opener:
                raise LookupError("no Flip button")
            b, outer = r.unfold(hwnd, opener, lambda: r.find(hwnd, id="Flip"))
        try:
            e, menu = r.unfold(hwnd, b, lambda: r.find(hwnd, id=item))
            try:
                self.press(hwnd, e)
            finally:
                r.fold(menu)
        finally:
            if outer:
                r.fold(outer)

    def _swatches(self, hwnd):
        """(colour buttons in order, the open drop-down or None)"""
        r = self.r

        def look():
            es = r.all(r.window(hwnd), type=Reader.ITEM, cls="GridViewItem")
            names = [e.CurrentName for e in es]
            if "Black" not in names:             # the shapes are such items too, but come first
                return None
            return es[names.index("Black"):]
        es = look()
        if es:
            return es, None
        opener = r.folded(hwnd, "Colors")
        if not opener:
            raise LookupError("no colours")
        return r.unfold(hwnd, opener, look)

    def _radios(self, hwnd):
        """{1: (button, colour name), 2: ...}"""
        out = {}
        for e in self.r.all(self.r.window(hwnd), type=Reader.RADIO):
            n = e.CurrentName or ""
            if n.startswith("Color ") and ":" in n:
                out[n[6]] = e, n.split(":", 1)[1].strip()
        return out

    def _color1(self, hwnd):
        got = self._radios(hwnd).get("1")
        return got[1] if got else None

    def _now_color(self, hwnd, name):
        """After a change. A failed read here must not look like a failed change,
        or the backup would change the colour a second time."""
        try:
            name = self._color1(hwnd) or name
        except Exception:
            pass
        self.colors[hwnd] = self.app.color = name

    def _color(self, hwnd, want):
        es, menu = self._swatches(hwnd)
        try:
            names = [e.CurrentName for e in es]
            if menu is None:
                box = winapi.client_box(hwnd)
                for k, e in zip(SWATCH_SPOTS, (es[0], es[min(len(es), 20) - 1])):
                    self.app.spots.put(box, k, *mid(e.CurrentBoundingRectangle))
            if isinstance(want, str):
                i = names.index(want)
            else:
                cur = self._color1(hwnd)
                i = names.index(cur) + want if cur in names else (0 if want > 0 else -1)
            i %= len(es)
            self.press(hwnd, es[i])
            self._now_color(hwnd, names[i])
        finally:
            if menu:
                self.r.fold(menu)

    def _active_color(self, hwnd):
        """The colour a swatch goes into: Colour 1 or 2, whichever is selected."""
        radios = self._radios(hwnd)
        for e, name in radios.values():
            p = self.r.pattern(e, 10010, "SelectionItem")
            if p is not None and p.CurrentIsSelected:
                return name
        return radios["1"][1] if "1" in radios else None

    def _custom(self, hwnd, step):
        app = self.app
        es, menu = self._swatches(hwnd)
        try:
            row = es[20:30]
            if not row:
                app.custom_i, app.custom_colors = None, [None] * 10
                app.custom_note = "no custom colours in this Paint window yet (Edit colors)"
                return
            mids = [mid(e.CurrentBoundingRectangle) for e in row]
            names = [e.CurrentName for e in row]
            if menu is None:
                box = winapi.client_box(hwnd)
                for k, m in zip(CUSTOM_SPOTS, mids):
                    app.spots.put(box, k, *m)
            # carry on from this window's own slot, unless its colour was
            # changed some other way: then from the slot that matches it
            start, cur = self.slots.get(hwnd), self._active_color(hwnd)
            if start is None or start >= len(row) or (cur is not None and names[start] != cur):
                start = names.index(cur) if cur in names else None
            i = next_slot(start, step, [k < len(row) for k in range(10)])
            colors = [screen_rgb(*m) for m in mids] + [None] * (10 - len(mids))
            self.press(hwnd, row[i])
            self.slots[hwnd] = i
            app.custom_i, app.custom_colors, app.custom_note = i, colors, ""
            self._now_color(hwnd, names[i])
        finally:
            if menu:
                self.r.fold(menu)

    # ----------------------------------------- the backup: clicking spots ---

    def _click(self, hwnd, name):
        """One real click on a saved spot, then the cursor goes back. "" = done."""
        app = self.app
        spot = app.spots.get(winapi.client_box(hwnd), name)
        if not spot or winapi.window_at(*spot) != hwnd:
            return "can't read Paint, and no saved spot for a window this size"
        if app.held or app.pan.active:
            return "let go of the click first"
        here = winapi.cursor_pos()
        app.clicking = True
        try:
            winapi.move_to(app.screen, *spot)
            time.sleep(0.02)
            winapi.send(winapi.mouse_input(winapi.LDOWN))
            time.sleep(0.04)
            winapi.send(winapi.mouse_input(winapi.LUP))
            time.sleep(0.02)
            winapi.move_to(app.screen, *here)
        finally:
            app.clicking = False
        return ""

    def _backup(self, what, arg, hwnd):
        app = self.app
        if what in ("tool", "voice"):
            return self._click(hwnd, SPOT_FOR.get(arg, arg.lower()))
        if what == "color":
            names, box = list(PALETTE), winapi.client_box(hwnd)
            a, b = (app.spots.get(box, k) for k in SWATCH_SPOTS)
            if not (a and b):
                return "can't read Paint's colours: Shift+C on Black, Shift+V on Lavender"
            cur = self.colors.get(hwnd)
            i = names.index(arg) if isinstance(arg, str) else (
                names.index(cur) + arg if cur in names else 0)
            i %= len(names)
            app.spots.put(box, "swatch now", a[0] + (b[0] - a[0]) * (i % 10) / 9,
                          a[1] + (b[1] - a[1]) * (i // 10))
            note = self._click(hwnd, "swatch now")
            app.spots.drop(box, "swatch now")
            if not note:
                self.colors[hwnd] = app.color = names[i]
            return note
        if what == "custom":
            box = winapi.client_box(hwnd)
            spots = [app.spots.get(box, k) for k in CUSTOM_SPOTS]
            i = next_slot(self.slots.get(hwnd), arg, [bool(s) for s in spots])
            if i is None:
                return "can't read Paint's custom colours: teach the slots (Voice page)"
            note = self._click(hwnd, CUSTOM_SPOTS[i])
            if not note:
                self.slots[hwnd] = app.custom_i = i
                app.custom_colors = [screen_rgb(*s) if s else None for s in spots]
                app.custom_note = ""
            return note
        return "Paint can't be read right now"

    # -------------------------------------------------- watching Paint ---

    def look(self):
        app = self.app
        if app.paint_refresh:
            app.paint_refresh = False
            self.learned.clear()
            if self.r:
                self.r.forget()
        f = front()
        u = winapi.window_at(*winapi.cursor_pos())
        u = u if is_paint(u) else 0
        app.paint_over = u
        if f:
            app.paint_last = f
        slow = now() - self.view_t >= VIEW_POLL_S
        if slow:
            self.view_t = now()
            self._forget_closed()
        if self.r is None:
            return
        for h in {f, u} - {0}:
            if user32.IsHungAppWindow(h):
                app.paint_tools[h] = None
                continue
            try:
                app.paint_tools[h] = self._read_tool(h)
            except Exception as e:
                app.paint_tools[h] = None
                self.say_once("reading Paint's tool", e)
        if not slow:
            return
        h = self._shown_paint()
        if h and not user32.IsHungAppWindow(h):
            try:
                app.paint_views[h] = self._read_view(h)
                c = self._color1(h)
                if c:
                    self.colors[h] = c
                app.color = self.colors.get(h)
            except Exception as e:
                app.paint_views.pop(h, None)
                self.say_once("reading Paint's canvas", e)
            try:
                self._learn(h)
            except Exception as e:
                self.say_once("learning Paint's buttons", e)

    def _shown_paint(self):
        """The Paint in front, else the last one that was, if it's on screen."""
        h = front() or self.app.paint_last
        if h and is_paint(h) and user32.IsWindowVisible(h) and not user32.IsIconic(h):
            return h
        for h in winapi.top_windows():
            if user32.IsWindowVisible(h) and not user32.IsIconic(h) and is_paint(h):
                self.app.paint_last = h
                return h
        self.app.paint_last = 0
        return 0

    def _forget_closed(self):
        known = set(self.app.paint_tools) | set(self.app.paint_views) | set(self.slots) | set(self.learned)
        for h in known:
            if not is_paint(h):
                for d in (self.app.paint_tools, self.app.paint_views, self.slots, self.colors,
                          self.learned):
                    d.pop(h, None)
                if self.r:
                    self.r.forget(h)
            elif user32.IsIconic(h):
                self.app.paint_views.pop(h, None)

    def _read_tool(self, hwnd):
        """Paint names its canvas after the tool: "Using Pencil tool on Canvas"."""
        e = self.r.find(hwnd, id="image")
        text = e.CurrentName if e else ""
        if text and text.startswith("Using ") and " tool" in text:
            return text[6:text.index(" tool")]
        return None

    def _read_view(self, hwnd):
        """The canvas area inside its scroll bars, and its full size."""
        v = self.r.find(hwnd, id="scrollViewer")
        if not v:
            return None
        b = v.CurrentBoundingRectangle
        right, bottom = b.right, b.bottom
        for key, side in (("VerticalScrollBar", "v"), ("HorizontalScrollBar", "h")):
            e = v.FindFirst(4, self.r.cond(id=key))
            if not e:
                continue
            s = e.CurrentBoundingRectangle
            if s.right > s.left and s.bottom > s.top:
                if side == "v" and b.left < s.left <= right:
                    right = s.left
                elif side == "h" and b.top < s.top <= bottom:
                    bottom = s.top
        if right - b.left <= 100 or bottom - b.top <= 100:
            return None
        return b.left, b.top, right, bottom, b.right - b.left, b.bottom - b.top

    def _learn(self, hwnd):
        """Keep the backup spots right by themselves: note where each button is
        for this window width, and drop a taught spot that now sits on a
        different button (Paint updates move them)."""
        box = winapi.client_box(hwnd)
        width, at = self.learned.get(hwnd, (None, -1e9))
        if width == box[2] and now() - at < LEARN_S:
            return
        self.learned[hwnd] = (box[2], now())
        boxes = []
        for e in self.r.all(self.r.window(hwnd), cls="ToggleButton"):
            name, b = (e.CurrentName or "").lower(), e.CurrentBoundingRectangle
            if name and b.right > b.left:
                boxes.append((name, b))
        b = self.r.find(hwnd, id="BrushesSplitButton")
        if b:
            boxes.append(("brush", b.CurrentBoundingRectangle))
        if not boxes:
            return
        spots, seen = self.app.spots, set()
        for name, b in boxes:
            seen.add(name)
            if name in TOOL_SPOTS:
                spots.put(box, name, *mid(b))
        for name in TOOL_SPOTS:
            at = spots.get(box, name)
            if name not in seen and at and any(
                    b.left <= at[0] < b.right and b.top <= at[1] < b.bottom for _, b in boxes):
                spots.drop(box, name)
