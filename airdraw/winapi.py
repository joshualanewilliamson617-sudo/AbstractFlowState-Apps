"""Every Windows call AirDraw makes directly: mouse and keyboard output, screen
facts, and window look-ups. Every event AirDraw makes carries TAG, so the hooks
can always tell it from yours."""

import ctypes
import os
import time
from ctypes import wintypes

user32 = ctypes.WinDLL("user32", use_last_error=True)      # private copies: their
kernel32 = ctypes.WinDLL("kernel32", use_last_error=True)  # argtypes affect nobody else
shell32 = ctypes.WinDLL("shell32")

TAG = 0x41445257                 # "ADRW": marks AirDraw's own input events
MOVE, LDOWN, LUP, WHEEL, HWHEEL = 0x0001, 0x0002, 0x0004, 0x0800, 0x1000
ABSOLUTE, VIRTUALDESK = 0x8000, 0x4000
VK_SHIFT, VK_CTRL, VK_ALT = 0x10, 0x11, 0x12
AUTOHIDE_GAP = 4                 # px kept off the edge of an auto-hiding taskbar


class MI(ctypes.Structure):
    _fields_ = [("dx", wintypes.LONG), ("dy", wintypes.LONG), ("mouseData", wintypes.DWORD),
                ("dwFlags", wintypes.DWORD), ("time", wintypes.DWORD), ("extra", ctypes.c_size_t)]


class KI(ctypes.Structure):
    _fields_ = [("wVk", wintypes.WORD), ("wScan", wintypes.WORD), ("dwFlags", wintypes.DWORD),
                ("time", wintypes.DWORD), ("extra", ctypes.c_size_t)]


class _U(ctypes.Union):
    _fields_ = [("mi", MI), ("ki", KI)]


class INPUT(ctypes.Structure):
    _anonymous_ = ("u",)
    _fields_ = [("type", wintypes.DWORD), ("u", _U)]


class APPBARDATA(ctypes.Structure):
    _fields_ = [("cbSize", wintypes.DWORD), ("hWnd", wintypes.HWND),
                ("uCallbackMessage", wintypes.UINT), ("uEdge", wintypes.UINT),
                ("rc", wintypes.RECT), ("lParam", wintypes.LPARAM)]


user32.SendInput.argtypes = [wintypes.UINT, ctypes.c_void_p, ctypes.c_int]
user32.GetCursorPos.argtypes = [ctypes.c_void_p]
user32.WindowFromPoint.argtypes = [wintypes.POINT]
for _f in ("WindowFromPoint", "GetForegroundWindow", "GetAncestor", "GetParent"):
    getattr(user32, _f).restype = wintypes.HWND
user32.GetAncestor.argtypes = [wintypes.HWND, wintypes.UINT]
user32.GetParent.argtypes = [wintypes.HWND]
user32.GetClassNameW.argtypes = [wintypes.HWND, wintypes.LPWSTR, ctypes.c_int]
user32.GetWindowTextW.argtypes = [wintypes.HWND, wintypes.LPWSTR, ctypes.c_int]
user32.GetWindowThreadProcessId.argtypes = [wintypes.HWND, ctypes.c_void_p]
user32.GetClientRect.argtypes = [wintypes.HWND, ctypes.c_void_p]
user32.ClientToScreen.argtypes = [wintypes.HWND, ctypes.c_void_p]
for _f in ("IsWindow", "IsIconic", "IsWindowVisible", "IsHungAppWindow", "SetForegroundWindow"):
    getattr(user32, _f).argtypes = [wintypes.HWND]
user32.ShowWindow.argtypes = [wintypes.HWND, ctypes.c_int]
user32.GetAsyncKeyState.restype = ctypes.c_short
user32.GetWindowLongW.argtypes = [wintypes.HWND, ctypes.c_int]
user32.SetWindowLongW.argtypes = [wintypes.HWND, ctypes.c_int, ctypes.c_long]
user32.SetLayeredWindowAttributes.argtypes = [wintypes.HWND, wintypes.DWORD, ctypes.c_ubyte,
                                              wintypes.DWORD]
user32.SetWindowPos.argtypes = [wintypes.HWND, wintypes.HWND, ctypes.c_int, ctypes.c_int,
                                ctypes.c_int, ctypes.c_int, wintypes.UINT]
kernel32.OpenProcess.restype = wintypes.HANDLE
kernel32.OpenProcess.argtypes = [wintypes.DWORD, wintypes.BOOL, wintypes.DWORD]
kernel32.CloseHandle.argtypes = [wintypes.HANDLE]
kernel32.QueryFullProcessImageNameW.argtypes = [wintypes.HANDLE, wintypes.DWORD, wintypes.LPWSTR,
                                                ctypes.c_void_p]
kernel32.GetCurrentProcess.restype = wintypes.HANDLE
kernel32.TerminateProcess.argtypes = [wintypes.HANDLE, wintypes.UINT]
shell32.SHAppBarMessage.restype = ctypes.c_size_t
shell32.SHAppBarMessage.argtypes = [wintypes.DWORD, ctypes.c_void_p]


def make_dpi_aware():
    """Must run before any window exists, or scaled screens (125%...) make
    Windows report squashed coordinates and clicks land beside their target."""
    try:
        user32.SetProcessDpiAwarenessContext.argtypes = [ctypes.c_void_p]
        if user32.SetProcessDpiAwarenessContext(ctypes.c_void_p(-4)):     # per-monitor v2
            return
    except Exception:
        pass
    try:
        user32.SetProcessDPIAware()
    except Exception:
        pass


def clamp(v, lo, hi):
    return lo if v < lo else hi if v > hi else v


# ------------------------------------------------------------- the screen ---

class Screen:
    """Screen size, and work = the screen minus the taskbar [l, t, r, b]."""

    def __init__(self):
        self.work = [0, 0, 1, 1]
        self.taskbar_top = None
        self._ppi = None
        self.refresh()

    def refresh(self):
        g = user32.GetSystemMetrics
        self.vx, self.vy = g(76), g(77)
        self.vw, self.vh = max(g(78), 1), max(g(79), 1)
        self.w, self.h = g(0), g(1)
        l, t, r, b = 0, 0, self.w, self.h
        rc = wintypes.RECT()
        if user32.SystemParametersInfoW(0x0030, 0, ctypes.byref(rc), 0):
            l, t, r, b = rc.left, rc.top, rc.right, rc.bottom
        try:
            abd = APPBARDATA(cbSize=ctypes.sizeof(APPBARDATA))
            hidden = shell32.SHAppBarMessage(4, ctypes.byref(abd)) & 1
            top = None
            if shell32.SHAppBarMessage(5, ctypes.byref(abd)):
                edge, height = abd.uEdge, abd.rc.bottom - abd.rc.top
                if edge == 3 and height > 0:
                    top = self.h - height          # where it shows, even while hidden
                if hidden:
                    l += AUTOHIDE_GAP * (edge == 0)
                    t += AUTOHIDE_GAP * (edge == 1)
                    r -= AUTOHIDE_GAP * (edge == 2)
                    b -= AUTOHIDE_GAP * (edge == 3)
            self.taskbar_top = top
        except Exception:
            pass
        if r - l > 100 and b - t > 100:
            self.work[:] = [l, t, r, b]

    def keep_in(self, x, y):
        """(x, y) moved off the taskbar."""
        k = self.work
        return clamp(x, k[0], k[2] - 1), clamp(y, k[1], k[3] - 1)

    @staticmethod
    def scale():
        try:
            return max(1.0, user32.GetDpiForSystem() / 96)
        except Exception:
            return 1.0

    def ppi(self):
        """Screen pixels per real inch (from the monitor's size in mm)."""
        if self._ppi is None:
            ppi = 96 * self.scale()
            try:
                g, u = ctypes.WinDLL("gdi32"), ctypes.WinDLL("user32")
                u.GetDC.restype = wintypes.HDC
                u.GetDC.argtypes = [wintypes.HWND]
                u.ReleaseDC.argtypes = [wintypes.HWND, wintypes.HDC]
                g.GetDeviceCaps.argtypes = [wintypes.HDC, ctypes.c_int]
                dc = u.GetDC(None)
                mm, px = g.GetDeviceCaps(dc, 4), g.GetDeviceCaps(dc, 8)
                u.ReleaseDC(None, dc)
                if 150 <= mm <= 1500 and px > 0:
                    ppi = px / (mm / 25.4)
            except Exception:
                pass
            self._ppi = ppi
        return self._ppi


# ----------------------------------------------------------------- output ---
# SendInput, not SetCursorPos: SetCursorPos makes no input events, so Paint
# would miss the drag and draw one straight line.

def send(*inputs):
    arr = (INPUT * len(inputs))(*inputs)
    return user32.SendInput(len(inputs), arr, ctypes.sizeof(INPUT)) == len(inputs)


def mouse_input(flags, x=0, y=0, data=0):
    return INPUT(type=0, mi=MI(x, y, data & 0xFFFFFFFF, flags, 0, TAG))


def key_input(vk, up=False):
    return INPUT(type=1, ki=KI(vk, 0, 2 if up else 0, 0, TAG))


def move_to(screen, x, y):
    x, y = screen.keep_in(x, y)
    return send(mouse_input(MOVE | ABSOLUTE | VIRTUALDESK,
                            int((x - screen.vx) * 65535 / max(screen.vw - 1, 1)),
                            int((y - screen.vy) * 65535 / max(screen.vh - 1, 1))))


def send_ctrl(vk):
    send(key_input(VK_CTRL), key_input(vk), key_input(vk, True), key_input(VK_CTRL, True))


def send_ctrl_wheel(delta):
    send(key_input(VK_CTRL), mouse_input(WHEEL, data=delta), key_input(VK_CTRL, True))


def key_down(vk):
    return bool(user32.GetAsyncKeyState(vk) & 0x8000)


def cursor_pos():
    pt = wintypes.POINT()
    user32.GetCursorPos(ctypes.byref(pt))
    return float(pt.x), float(pt.y)


# ---------------------------------------------------------------- windows ---

def root_of(hwnd):
    return (user32.GetAncestor(hwnd, 2) or 0) if hwnd else 0


def foreground():
    return root_of(user32.GetForegroundWindow())


def window_at(x, y):
    return root_of(user32.WindowFromPoint(wintypes.POINT(int(x), int(y))))


def class_of(hwnd):
    buf = ctypes.create_unicode_buffer(64)
    user32.GetClassNameW(hwnd, buf, 64)
    return buf.value


def text_of(hwnd):
    buf = ctypes.create_unicode_buffer(256)
    user32.GetWindowTextW(hwnd, buf, 256)
    return buf.value


def pid_of(hwnd):
    pid = wintypes.DWORD()
    user32.GetWindowThreadProcessId(hwnd, ctypes.byref(pid))
    return pid.value


def exe_of(pid):
    """The process's file name in small letters, '' if Windows won't say."""
    h = kernel32.OpenProcess(0x1000, False, pid)
    if not h:
        return ""
    try:
        buf, size = ctypes.create_unicode_buffer(1024), wintypes.DWORD(1024)
        if kernel32.QueryFullProcessImageNameW(h, 0, buf, ctypes.byref(size)):
            return os.path.basename(buf.value).lower()
        return ""
    finally:
        kernel32.CloseHandle(h)


def client_box(hwnd):
    """(left, top, width, height) of the window's inside, in screen pixels."""
    pt, rc = wintypes.POINT(0, 0), wintypes.RECT()
    user32.ClientToScreen(hwnd, ctypes.byref(pt))
    user32.GetClientRect(hwnd, ctypes.byref(rc))
    return pt.x, pt.y, rc.right, rc.bottom


def top_windows():
    out = []
    proc = ctypes.WINFUNCTYPE(wintypes.BOOL, wintypes.HWND, wintypes.LPARAM)

    def each(h, _):
        out.append(h)
        return True
    user32.EnumWindows(proc(each), 0)
    return out


def message_box(text, flags=0x40):
    return user32.MessageBoxW(None, text, "AirDraw", flags | 0x10000)     # comes to the front


def end_this_process(code=0):
    """End at once. Not os._exit: that still runs every library's goodbye code,
    which can wait for ever on a stuck camera driver and leave a frozen copy."""
    kernel32.TerminateProcess(kernel32.GetCurrentProcess(), code)
    time.sleep(1)
    os._exit(code)
