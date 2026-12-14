"""The pixel magnifier (M) and the custom colour strip (A / S): small windows that
are always on top, never take a click and never take the focus.

Copying pixels waits for the screen's next refresh, so a helper thread does that,
and only while the magnifier is on. The window only pastes the finished picture."""

import ctypes
import threading
import time
import tkinter as tk
from ctypes import wintypes

import applog
import winapi
from state import now
from winapi import clamp, user32

FPS = 30
GAP = 36                                         # follow mode: px from the cursor
DOCK_IN_W, DOCK_IN_H = 1 + 5 / 16, 1 + 9 / 16    # docked: its real size in inches
DOCK_MARGIN = 6
STRIP_GAP = 12                                   # between the strip and the magnifier
STRIP_S = 3.0                                    # the strip shows this long after A / S

_g, _u = ctypes.WinDLL("gdi32"), ctypes.WinDLL("user32")
_g.CreateCompatibleDC.restype = _u.GetDC.restype = wintypes.HDC
_g.CreateCompatibleBitmap.restype = _g.SelectObject.restype = wintypes.HANDLE
_g.CreateCompatibleDC.argtypes = _g.DeleteDC.argtypes = [wintypes.HDC]
_g.CreateCompatibleBitmap.argtypes = [wintypes.HDC, ctypes.c_int, ctypes.c_int]
_g.SelectObject.argtypes = [wintypes.HDC, wintypes.HANDLE]
_g.DeleteObject.argtypes = [wintypes.HANDLE]
_g.BitBlt.argtypes = [wintypes.HDC] + [ctypes.c_int] * 4 + [wintypes.HDC, ctypes.c_int, ctypes.c_int,
                                                            wintypes.DWORD]
_g.GetDIBits.argtypes = [wintypes.HDC, wintypes.HANDLE, wintypes.UINT, wintypes.UINT,
                         ctypes.c_void_p, ctypes.c_void_p, wintypes.UINT]
_u.GetDC.argtypes = [wintypes.HWND]
_u.ReleaseDC.argtypes = [wintypes.HWND, wintypes.HDC]


class Grabber:
    """Copies a small piece of the screen. Its buffers are made once per size."""

    def __init__(self):
        self.size = None

    def close(self):
        if self.size:
            _g.SelectObject(self.mdc, self.old)
            _g.DeleteObject(self.bmp)
            _g.DeleteDC(self.mdc)
            _u.ReleaseDC(None, self.sdc)
            self.size = None

    def grab(self, x, y, w, h):
        from PIL import Image
        if self.size != (w, h):
            self.close()
            self.sdc = _u.GetDC(None)
            self.mdc = _g.CreateCompatibleDC(self.sdc)
            self.bmp = _g.CreateCompatibleBitmap(self.sdc, w, h)
            self.old = _g.SelectObject(self.mdc, self.bmp)
            self.head = (ctypes.c_uint32 * 10)(40, w, (-h) & 0xFFFFFFFF, 1 | (32 << 16))
            self.buf = ctypes.create_string_buffer(w * h * 4)
            self.size = (w, h)
        _g.BitBlt(self.mdc, 0, 0, w, h, self.sdc, x, y, 0x00CC0020)
        _g.GetDIBits(self.mdc, self.bmp, 0, h, self.buf, self.head, 0)
        return Image.frombuffer("RGB", (w, h), self.buf.raw, "raw", "BGRX", 0, 1)


def dock_spot(app):
    """(width, height, left, top) of the docked magnifier: the bottom-right
    corner of the canvas of the Paint in front, inside its scroll bars. No Paint
    on screen: the screen's corner, above the taskbar."""
    sc, S = app.screen, app.S
    ww, wh = round(DOCK_IN_W * sc.ppi()), round(DOCK_IN_H * sc.ppi())
    gap = round(DOCK_MARGIN * sc.scale())
    view = app.paint_views.get(app.paint_last)
    if view:
        right, bottom = view[2], view[3]
    else:
        right, bottom = sc.work[2], min(sc.work[3], sc.taskbar_top or sc.work[3])
    x = int(clamp(right - gap - ww + S["mag_dx"], sc.vx, sc.vx + sc.vw - ww))
    y = int(clamp(bottom - gap - wh + S["mag_dy"], sc.vy, sc.vy + sc.vh - wh))
    return ww, wh, x, y


def make_overlay(w):
    """Clicks go through it, it never takes the focus, always on top."""
    w.overrideredirect(True)
    w.attributes("-topmost", True)
    w.update_idletasks()
    hwnd = user32.GetParent(w.winfo_id()) or w.winfo_id()
    ex = user32.GetWindowLongW(hwnd, -20)
    user32.SetWindowLongW(hwnd, -20, ex | 0x80000 | 0x20 | 0x08000000 | 0x80 | 0x8)
    user32.SetLayeredWindowAttributes(hwnd, 0, 255, 2)
    return hwnd


def grid_picture(zoom, cols, rows):
    """The pixel grid and crosshair, drawn once on a see-through picture."""
    from PIL import Image, ImageDraw
    wd, ht = cols * zoom, rows * zoom
    ov = Image.new("RGBA", (wd, ht), (0, 0, 0, 0))
    dr = ImageDraw.Draw(ov)
    if zoom >= 4:
        for i in range(0, wd, zoom):
            dr.line([(i, 0), (i, ht)], fill=(70, 70, 70, 255))
        for i in range(0, ht, zoom):
            dr.line([(0, i), (wd, i)], fill=(70, 70, 70, 255))
    cx, cy = (cols // 2) * zoom, (rows // 2) * zoom
    mx, my, red = cx + zoom // 2, cy + zoom // 2, (255, 60, 60, 255)
    for line in ([(mx, 0), (mx, cy - 3)], [(mx, cy + zoom + 2), (mx, ht)],
                 [(0, my), (cx - 3, my)], [(cx + zoom + 2, my), (wd, my)]):
        dr.line(line, fill=red)
    dr.rectangle([cx - 1, cy - 1, cx + zoom, cy + zoom], outline=(255, 255, 255, 255))
    dr.rectangle([cx - 2, cy - 2, cx + zoom + 1, cy + zoom + 1], outline=(0, 0, 0, 255))
    return ov


def cells(box, size, zoom):
    """How many pixels to show: always odd, so one is exactly in the middle."""
    if box is None:
        n = max(5, size // zoom) | 1
        return n, n
    out = []
    for length in box:
        n = max(5, length // zoom) | 1
        out.append(n - 2 if n * zoom > length and n > 5 else n)
    return tuple(out)


class Magnifier:
    def __init__(self, app, root):
        self.app, self.root = app, root
        self.win = self.photo = self.size = None
        self.latest = self.shown = None
        self.box = self.pos = self.docked = None
        self.thread = None

    # ---- helper thread: alive only while the magnifier is on ----

    def _render_loop(self):
        grabber, grid, key = Grabber(), None, None
        app = self.app
        try:
            from PIL import Image
            while app.magnifier_on and not app.quit.is_set():
                t = now()
                zoom = app.S["mag_zoom"]
                cols, rows = cells(self.box if app.S["mag_dock"] else None, app.S["mag_size"], zoom)
                x, y = (int(v) for v in winapi.cursor_pos())
                px = grabber.grab(x - cols // 2, y - rows // 2, cols, rows)
                rgb = px.getpixel((cols // 2, rows // 2))
                img = px.resize((cols * zoom, rows * zoom), Image.NEAREST)
                if key != (zoom, cols, rows):
                    key, grid = (zoom, cols, rows), grid_picture(zoom, cols, rows)
                img.paste(grid, (0, 0), grid)
                self.latest = (img, x, y, rgb)
                time.sleep(max(0.001, 1 / FPS - (now() - t)))
        except Exception:
            applog.error("magnifier")
            app.magnifier_on = False
        finally:
            grabber.close()

    # ---- window ----

    def _make(self):
        w = tk.Toplevel(self.root, bg="black")
        w.withdraw()
        self.pic = tk.Label(w, bd=0, bg="black")
        self.pic.pack()
        self.row = tk.Frame(w, bg="#202020")
        self.row.pack(fill="x")
        self.swatch = tk.Label(self.row, width=2, bd=1, relief="solid")
        self.swatch.pack(side="left", padx=3, pady=2)
        self.info = tk.Label(self.row, font=("Consolas", 8), bg="#202020", fg="#e6e6e6",
                             justify="left", anchor="w", text="X\n#")
        self.info.pack(side="left", fill="x")
        self.hwnd = make_overlay(w)
        self.win = w

    def tick(self):
        """Called often by the window. Returns ms until the next call."""
        app = self.app
        if not app.magnifier_on:
            if self.win is not None and self.win.state() != "withdrawn":
                self.win.withdraw()
                self.latest = self.shown = None
            return 100
        if self.thread is None or not self.thread.is_alive():
            self.thread = threading.Thread(target=self._render_loop, name="magnifier", daemon=True)
            self.thread.start()
        if self.win is None:
            self._make()
        self._layout()
        self._show()
        return 16

    def _layout(self):
        dock = bool(self.app.S["mag_dock"])
        if dock:
            ww, wh, x, y = dock_spot(self.app)
            box = (ww, max(20, wh - self.row.winfo_reqheight()))
            if not self.docked or box != self.box or (x, y) != self.pos:
                self.win.geometry(f"{ww}x{wh}+{x}+{y}")
                self.pic.pack_configure(expand=True)
                self.box, self.pos = box, (x, y)
        elif self.docked is not False:
            self.win.geometry("")
            self.pic.pack_configure(expand=False)
            self.box = self.pos = None
        self.docked = dock

    def _show(self):
        got = self.latest
        if got is None or got is self.shown:
            return
        self.shown = got
        img, x, y, (r, g, b) = got
        if self.photo is None or self.size != img.size:
            from PIL import ImageTk
            self.photo, self.size = ImageTk.PhotoImage(img, master=self.root), img.size
            self.pic.configure(image=self.photo)
        else:
            self.photo.paste(img)
        hexc = f"#{r:02X}{g:02X}{b:02X}"
        self.swatch.configure(bg=hexc)
        self.info.configure(text=f"X {x}  Y {y}\n" + (f"{hexc} {r},{g},{b}" if self.docked
                                                       else f"RGB {r},{g},{b}  {hexc}"))
        if self.docked:                          # it stays put: never follows the cursor
            if self.win.state() == "withdrawn":
                self.win.deiconify()
            return
        sc, S = self.app.screen, self.app.S
        ww, wh = self.win.winfo_reqwidth(), self.win.winfo_reqheight()
        ox, oy = x + GAP + S["mag_dx"], y + GAP + S["mag_dy"]
        if ox + ww > sc.vx + sc.vw:
            ox = x - GAP - ww
        if oy + wh > sc.vy + sc.vh:
            oy = y - GAP - wh
        if self.win.state() == "withdrawn":
            self.win.geometry(f"+{ox}+{oy}")
            self.win.deiconify()
        elif (ox, oy) != self.pos:
            user32.SetWindowPos(self.hwnd, None, ox, oy, 0, 0, 0x1 | 0x4 | 0x10 | 0x4000)
        self.pos = (ox, oy)


class ColorStrip:
    """Your 10 custom colours with the current one framed, for a few seconds
    after A / S, just above where the docked magnifier goes."""
    CELL, GAP, PAD = 24, 5, 8                    # px at 100% scaling

    def __init__(self, app, root):
        self.app, self.root = app, root
        self.win = self.drawn = None

    def tick(self):
        app = self.app
        if not (app.armed and now() - app.custom_at < STRIP_S):
            if self.win is not None and self.win.state() != "withdrawn":
                self.win.withdraw()
            return 100
        if self.win is None:
            w = tk.Toplevel(self.root, bg="#202020")
            w.withdraw()
            self.cv = tk.Canvas(w, bg="#202020", highlightthickness=0, bd=0)
            self.cv.pack()
            make_overlay(w)
            self.win = w
        self._draw()
        if self.win.state() == "withdrawn":
            self.win.deiconify()
        return 50

    def _draw(self):
        app, sc = self.app, self.app.screen.scale()
        i, colors, note = app.custom_i, list(app.custom_colors), app.custom_note
        mw, _, mx, my = dock_spot(app)
        state = (i, tuple(colors), note, sc, mx, my)
        if state == self.drawn:
            return
        self.drawn = state
        cell, gap, pad = (round(v * sc) for v in (self.CELL, self.GAP, self.PAD))
        title_h, num_h = round(18 * sc), round(14 * sc)
        note_h = round(30 * sc) if note else 0
        ww, wh = pad * 2 + cell * 10 + gap * 9, pad * 2 + title_h + cell + num_h + note_h
        cv = self.cv
        cv.delete("all")
        cv.configure(width=ww, height=wh)
        cv.create_text(pad, pad, anchor="nw", fill="#e6e6e6", font=("Segoe UI", 9, "bold"),
                       text=f"Custom colour {i + 1} of 10   (A / S)" if i is not None
                       else "Custom colours   (A / S)")
        top = pad + title_h
        for k, rgb in enumerate(colors):
            x = pad + k * (cell + gap)
            if rgb is None:
                cv.create_rectangle(x, top, x + cell, top + cell, outline="#666", dash=(2, 2))
            else:
                cv.create_rectangle(x, top, x + cell, top + cell, outline="#888",
                                    fill="#%02x%02x%02x" % tuple(rgb))
            if k == i:
                cv.create_rectangle(x - 3, top - 3, x + cell + 3, top + cell + 3, outline="white", width=3)
            cv.create_text(x + cell // 2, top + cell + 3, anchor="n", text=str(k + 1),
                           fill="white" if k == i else "#999",
                           font=("Segoe UI", 8, "bold" if k == i else "normal"))
        if note:
            cv.create_text(pad, top + cell + num_h + 2, anchor="nw", fill="#ffa500",
                           font=("Segoe UI", 8), text=note, width=ww - pad * 2)
        s = app.screen
        ox = int(clamp(mx + mw - ww, s.vx, s.vx + s.vw - ww))
        oy = int(clamp(my - round(STRIP_GAP * sc) - wh, s.vy, s.vy + s.vh - wh))
        self.win.geometry(f"{ww}x{wh}+{ox}+{oy}")
