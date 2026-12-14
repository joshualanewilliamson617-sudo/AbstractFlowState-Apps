"""Watches the keyboard and mouse in every window.

Windows waits for a hook before it passes your key or click on, so these must be
quick and must never fail: they only note things and put jobs in a queue, and any
error means "pass it on as normal". Windows removes the hooks by itself when
AirDraw ends in any way, crash included, so your keys and side buttons can't be
left dead. They start only after the big libraries have loaded, because loading
those would make the mouse stutter.

Windows can also silently drop a hook that was once too slow (after sleep, for
example), so both are renewed every half minute."""

import ctypes
import threading
from ctypes import wintypes

import applog
import paint
import winapi
from actions import PAN_IDLE_S
from settings import CUSTOM_SPOTS, SWATCH_SPOTS
from state import now
from winapi import kernel32, user32

ENTER, TAB, ESC, SPACE, F8, F9 = 0x0D, 0x09, 0x1B, 0x20, 0x77, 0x78
COLOR_KEYS = {0x43: -1, 0x56: 1, 0x31: "Black", 0x32: "White",     # C V 1 2
              0x61: "Black", 0x62: "White"}                        # number pad 1 2
CUSTOM_KEYS = {0x41: -1, 0x53: 1}                                  # A S
FLIP_KEYS = {0x47: "FlipVerticalMenuFlyoutItem",                   # G
             0x48: "FlipHorizontalMenuFlyoutItem"}                 # H
WM_MOVE, WM_WHEEL, WM_XDOWN, WM_XUP = 0x0200, 0x020A, 0x020B, 0x020C
CLICKS = (0x0201, 0x0204, 0x0207)                                  # left, right, middle down
RENEW_S = 30.0


class Keys:
    """What each key does. down() / up() return True when AirDraw used the key,
    and then the app in front doesn't get it."""

    def __init__(self, app):
        self.app = app
        self.used = set()                # keys we took, until they're let go
        self.f_down = set()

    def event(self, vk, down):
        app = self.app
        if vk in (F8, F9):               # any window, and never kept from other apps
            if down and vk not in self.f_down:
                if vk == F8:
                    self.toggle_armed()
                else:
                    app.log_wanted = True
            (self.f_down.add if down else self.f_down.discard)(vk)
            return False
        if app.teach_i is not None and vk in (ENTER, TAB, ESC):
            if down:
                self.teach(vk)
                self.used.add(vk)
                return True
        if not down:
            if vk not in self.used:
                return False
            self.used.discard(vk)
            self.up(vk)
            return True
        if vk in self.used:
            return True                  # the key repeating while held
        if self.down(vk):
            self.used.add(vk)
            return True
        return False

    def toggle_armed(self):
        self.app.armed = not self.app.armed
        applog.detail("armed" if self.app.armed else "disarmed")

    def down(self, vk):
        app, S = self.app, self.app.S
        if not app.active():
            return False
        if vk == SPACE:
            app.pan.end()                # drawing beats panning (state.py, rule 2)
            app.space_down = True
            app.space_click = not paint.draw_mode(app)
            app.jobs.put(("click",) if app.space_click else ("down",))
            return True
        if winapi.key_down(winapi.VK_CTRL) or winapi.key_down(winapi.VK_ALT):
            return False                 # Ctrl+C, Alt+F... belong to the app in front
        if vk == 0x44:                   # D
            S.put("draw_mode", not S["draw_mode"])
            return True
        if vk == ord(S["mag_key"]):
            app.magnifier_on = not app.magnifier_on
            return True
        # everything from here on is for Paint, and only the Paint in front
        voice = vk == ord(S["voice_key"])
        if not (voice or vk in COLOR_KEYS or vk in CUSTOM_KEYS or vk in FLIP_KEYS
                or vk in (0x5A, 0x58, 0x46, 0x42)) or app.teach_i is not None:
            return False
        hwnd = paint.front()
        if not hwnd:
            return False
        if voice:
            app.voice_down, app.voice_up_at = True, None
            app.voice_jobs.put(("listen", hwnd))
        elif vk == 0x5A:                 # Z
            app.jobs.put(("undo", hwnd))
        elif vk == 0x58:                 # X
            app.jobs.put(("redo", hwnd))
        elif vk == 0x46:                 # F
            app.paint_jobs.put(("fit", None, hwnd))
        elif vk == 0x42:                 # B
            app.paint_jobs.put(("tool", "Fill", hwnd))
        elif vk in FLIP_KEYS:
            app.paint_jobs.put(("flip", FLIP_KEYS[vk], hwnd))
        elif vk in CUSTOM_KEYS:
            app.custom_at = now()        # the strip shows at once
            app.paint_jobs.put(("custom", CUSTOM_KEYS[vk], hwnd))
        elif vk in (0x43, 0x56) and winapi.key_down(winapi.VK_SHIFT):      # Shift+C / Shift+V
            name = SWATCH_SPOTS[0 if vk == 0x43 else 1]
            app.spots.put(winapi.client_box(hwnd), name, *winapi.cursor_pos())
            app.color_note = f"saved the {name.split()[1]} swatch"
        else:
            app.paint_jobs.put(("color", COLOR_KEYS[vk], hwnd))
        return True

    def up(self, vk):
        app = self.app
        if vk == SPACE:                  # always lets the button up, even if disarmed meanwhile
            app.space_down = False
            if not app.space_click:
                app.jobs.put(("up",))
        elif app.voice_down and vk == ord(app.S["voice_key"]):
            app.voice_up_at, app.voice_down = now(), False

    def teach(self, vk):
        """Enter saves the spot under the cursor, Tab skips, Esc stops."""
        app, lst, i = self.app, self.app.teach_list, self.app.teach_i
        if vk == ENTER:
            hwnd = winapi.window_at(*winapi.cursor_pos())
            if not paint.is_paint(hwnd):
                app.voice_heard, app.voice_note, app.voice_at = "", "hover over Paint first", now()
                return
            app.spots.put(winapi.client_box(hwnd), lst[i], *winapi.cursor_pos())
        if vk == ESC or i + 1 >= len(lst):
            app.teach_i = None
            what = "custom colour slots" if lst is CUSTOM_SPOTS else "tool spots"
            app.voice_heard, app.voice_at = "", now()
            app.voice_note = f"{app.spots.saved(lst)} of {len(lst)} {what} saved"
        else:
            app.teach_i = i + 1


class Mouse:
    """Real-mouse watching, wheel zoom and side-button pan. True = we used the
    event, so no app gets it."""

    def __init__(self, app):
        self.app = app
        self.side = set()                # side buttons we took, until they're let go

    def event(self, msg, x, y, data, injected):
        app, pan = self.app, self.app.pan
        if msg == WM_XDOWN:
            app.mouse_at = now()
            return self.side_down(data, x, y)
        if msg == WM_XUP:
            app.mouse_at = now()
            if data not in self.side:
                return False
            self.side.discard(data)      # Paint never saw it go down, so it mustn't see it go up
            if not self.side:
                pan.end(finish=True)
            return True
        if pan.active:
            if msg == WM_MOVE:
                if winapi.foreground() != pan.hwnd:
                    pan.end()            # another window came to the front
                else:
                    # (x, y) is where the cursor WOULD go. Taking the move keeps
                    # it exactly where it is, so there's nothing to warp back
                    app.mouse_at = now()
                    cx, cy = winapi.cursor_pos()
                    pan.move(x - cx, y - cy)
                    return True
            elif msg in CLICKS:
                pan.end()
        if injected:
            return False                 # made by a program: not your hand on the mouse
        if msg == WM_WHEEL and data and app.active() and not pan.active:
            hwnd = paint.front()
            if hwnd and winapi.window_at(x, y) == hwnd and not any(
                    winapi.key_down(k) for k in (winapi.VK_CTRL, winapi.VK_ALT, winapi.VK_SHIFT)):
                app.jobs.put(("zoom", hwnd, data))
                return True
        app.mouse_at = now()
        return False

    def side_down(self, button, x, y):
        app, S = self.app, self.app.S
        if not S["pan_on"] or app.quit.is_set() or \
                {1: "Forward only", 2: "Back only"}.get(button) == S["pan_buttons"]:
            return False
        hwnd = paint.front()
        if not hwnd or winapi.window_at(x, y) != hwnd:
            return False                 # any other app keeps Back / Forward
        self.side.add(button)
        drawing = (app.held or app.space_down or winapi.key_down(0x01) or winapi.key_down(0x02))
        if not drawing and not app.pan.active:
            app.pan.begin(hwnd, paint.view_size(app, hwnd))
        return True


class KBD(ctypes.Structure):
    _fields_ = [("vk", wintypes.DWORD), ("scan", wintypes.DWORD), ("flags", wintypes.DWORD),
                ("time", wintypes.DWORD), ("extra", ctypes.c_size_t)]


class MSL(ctypes.Structure):
    _fields_ = [("pt", wintypes.POINT), ("data", wintypes.DWORD), ("flags", wintypes.DWORD),
                ("time", wintypes.DWORD), ("extra", ctypes.c_size_t)]


PROC = ctypes.WINFUNCTYPE(ctypes.c_ssize_t, ctypes.c_int, ctypes.c_size_t, ctypes.c_ssize_t)
user32.SetWindowsHookExW.restype = wintypes.HANDLE
user32.SetWindowsHookExW.argtypes = [ctypes.c_int, PROC, wintypes.HINSTANCE, wintypes.DWORD]
user32.UnhookWindowsHookEx.argtypes = [wintypes.HANDLE]
user32.CallNextHookEx.restype = ctypes.c_ssize_t
user32.CallNextHookEx.argtypes = [wintypes.HANDLE, ctypes.c_int, ctypes.c_size_t, ctypes.c_ssize_t]
user32.SetTimer.restype = ctypes.c_size_t
user32.SetTimer.argtypes = [wintypes.HWND, ctypes.c_size_t, wintypes.UINT, ctypes.c_void_p]
user32.GetMessageW.argtypes = [ctypes.c_void_p, wintypes.HWND, wintypes.UINT, wintypes.UINT]
user32.PostThreadMessageW.argtypes = [wintypes.DWORD, wintypes.UINT, wintypes.WPARAM, wintypes.LPARAM]
kernel32.GetModuleHandleW.restype = wintypes.HMODULE
kernel32.GetModuleHandleW.argtypes = [wintypes.LPCWSTR]
kernel32.GetCurrentThread.restype = wintypes.HANDLE
kernel32.SetThreadPriority.argtypes = [wintypes.HANDLE, ctypes.c_int]


class Hooks(threading.Thread):
    def __init__(self, app):
        super().__init__(name="hooks", daemon=True)
        self.app, self.keys, self.mouse = app, Keys(app), Mouse(app)
        self.tid = 0
        self.handles = [None, None]
        self.error = None                # kept here: a hook must not write to a file
        self.slowest = 0.0
        self.procs = (PROC(self._key), PROC(self._mouse))

    def _key(self, code, msg, ptr):
        try:
            if code == 0:
                k = ctypes.cast(ptr, ctypes.POINTER(KBD)).contents
                # keys made by a program are left alone (F8 and F9 may come from one)
                if k.extra != winapi.TAG and (not k.flags & 0x10 or k.vk in (F8, F9)):
                    t = now()
                    used = self.keys.event(k.vk, msg in (0x0100, 0x0104))
                    self.slowest = max(self.slowest, now() - t)
                    if used:
                        return 1
        except Exception as e:
            self.error = e
        return user32.CallNextHookEx(None, code, msg, ptr)

    def _mouse(self, code, msg, ptr):
        try:
            if code == 0:
                m = ctypes.cast(ptr, ctypes.POINTER(MSL)).contents
                if m.extra != winapi.TAG:
                    t = now()
                    data = ctypes.c_short(m.data >> 16).value
                    used = self.mouse.event(msg, m.pt.x, m.pt.y, data, bool(m.flags & 1))
                    self.slowest = max(self.slowest, now() - t)
                    if used:
                        return 1
        except Exception as e:
            self.error = e
            self.app.pan.end()           # never hold on to the mouse after an error
        return user32.CallNextHookEx(None, code, msg, ptr)

    def _install(self):
        """Put fresh hooks in, then take the previous ones out."""
        old, module = self.handles, kernel32.GetModuleHandleW(None)
        new = [user32.SetWindowsHookExW(kind, proc, module, 0)
               for kind, proc in zip((13, 14), self.procs)]          # keyboard, mouse
        self.handles = [n or o for n, o in zip(new, old)]
        for n, o in zip(new, old):
            if n and o:
                user32.UnhookWindowsHookEx(o)
        missing = [w for w, h in zip(("keys", "mouse"), self.handles) if not h]
        self.app.hooks_ok = self.handles[0] is not None
        self.app.hooks_note = "" if not missing else (
            f"Windows didn't let AirDraw watch the {' and '.join(missing)}"
            + (": keys only work in this window" if "keys" in missing else "")
            + (", no side-button pan" if "mouse" in missing else ""))
        return missing

    def run(self):
        app = self.app
        while not app.libs_ready.wait(0.1):
            if app.quit.is_set():
                return
        self.tid = kernel32.GetCurrentThreadId()
        kernel32.SetThreadPriority(kernel32.GetCurrentThread(), 2)   # answer before anything else
        if self._install():
            applog.log(f"hooks: {app.hooks_note}")
        applog.stage("keys and mouse hooks")
        user32.SetTimer(None, 0, 200, None)
        msg, renewed, warned = wintypes.MSG(), now(), None
        while not app.quit.is_set() and user32.GetMessageW(ctypes.byref(msg), None, 0, 0) > 0:
            if msg.message != 0x0113:            # WM_TIMER, five times a second
                continue
            if app.pan.active and (winapi.foreground() != app.pan.hwnd
                                   or now() - app.pan.moved_at > PAN_IDLE_S):
                app.pan.end()
            if now() - renewed > RENEW_S:
                renewed = now()
                self._install()
                if self.slowest > 0.05:
                    applog.log(f"slowest hook answer {self.slowest * 1000:.0f} ms")
                self.slowest = 0.0
            if self.error is not None and repr(self.error) != warned:
                warned = repr(self.error)
                applog.log(f"ERROR in a hook (the event was passed on as normal): {warned}")
        self.unhook()

    def unhook(self):
        handles, self.handles = self.handles, [None, None]
        for h in handles:
            if h:
                user32.UnhookWindowsHookEx(h)

    def stop(self, wait=0.5):
        if self.tid:
            user32.PostThreadMessageW(self.tid, 0x0012, 0, 0)        # WM_QUIT
        self.join(wait)
        self.unhook()
