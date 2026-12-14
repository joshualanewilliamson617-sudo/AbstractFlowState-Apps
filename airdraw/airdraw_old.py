#!/usr/bin/env python3
"""
AirDraw - draw in MS Paint with your hand.

    F8                      arm / disarm (works from any window, even Paint).
                            Starts DISARMED: the mouse is yours until you press F8.
    OPEN HAND               moves the cursor (it follows the middle of your
                            palm, which stays put as your fingers curl).
    Closed FIST             clutch: the cursor freezes, so you can move your
                            hand back to a comfy spot. OPEN hand (all four
                            fingers up) carries on from where the cursor stopped.
    Hold SPACE              in DRAW mode: mouse button DOWN at the AirDraw
                            cursor, for as long as you hold it - move your
                            hand to draw. Let go = mouse button UP. While it's
                            held the cursor moves in short strokes (Stroke px
                            per small hand move), and with Axis lock on the
                            line snaps to flat or upright once it has moved
                            "Lock threshold px". Turn clearly onto the
                            other axis and the lock switches there, so
                            corners and plus signs work in one stroke.
                            In CLICK mode: one normal click.
                            Works in any window while armed (Paint doesn't
                            also get the space).
    Draw / click mode       over Paint it follows Paint's tool by itself:
                            Pencil or any Brush = DRAW, everything else
                            (shapes, select, text, fill...) = CLICK. Anywhere
                            else, or if Paint's tool can't be read, the
                            "Draw mode" setting decides - D toggles it.
    TWIST                   a quarter turn of the wrist, so your hand is edge-on
                            to the camera (pinky side toward it) = mouse button
                            down (draw); turn the palm back = up. "Twist angle"
                            sets how far. The cursor freezes while the hand
                            turns, so the press and release land where you aimed.
    R                       reconnect the camera (also a button in the settings)
    M                       pixel magnifier on / off (armed only; the key can be
                            changed on the Magnifier settings page). Docked, it
                            is 1 5/16" wide x 1 9/16" high (real inches) and sits
                            in the bottom-right corner of Paint's canvas, inside
                            the scroll bars (the screen's corner if Paint is
                            minimized). "Refresh voice" (Voice page) starts voice
                            afresh if T stops working.
    Hold T                  voice tools (armed only): hold T, say a tool, let
                            go, and Paint switches to it. Tools: pencil, fill /
                            paint bucket, text, eraser, color picker,
                            magnifier, brush. Every shape: line, curve, oval /
                            circle, rectangle / square, rounded rectangle,
                            polygon, triangle, right triangle, diamond,
                            pentagon, hexagon, right / left / up / down arrow,
                            four / five / six point star, rounded rectangular
                            call out, oval call out, cloud call out, heart,
                            lightning. Brush types: calligraphy brush,
                            calligraphy pen, airbrush / spray, oil brush,
                            crayon, marker, natural pencil, watercolor. Paint
                            is asked for the button by name, so the mouse
                            doesn't move. The mic is only on while T is held,
                            and it's all offline. "Teach tool spots" (Voice
                            settings page) is only the backup for when Paint
                            can't be read.
    D                       Draw mode on / off (the fallback when Paint's tool
                            can't be read)
    C / V                   previous / next colour in Paint's palette (armed only)
                            - steps through ALL of Paint's swatches (the 20
                            basic ones, then your custom row) and works out
                            where it is from Paint's Colour 1
    A / S                   previous / next CUSTOM colour (armed and only while
                            Paint is the window in front): just your 10 custom
                            slots, in order, wrapping 10 -> 1. Empty slots are
                            skipped. A small palette of the 10 pops up
                            bottom-right with the current one highlighted.
                            Paint is asked for the slot directly; "Teach colour
                            slots" (Voice settings page) is only the backup
    SCROLL WHEEL            zooms Paint (armed and only while Paint is in
                            front): up = zoom in, down = zoom out, around the
                            cursor, instead of scrolling. Shift+wheel still
                            scrolls sideways.
    F                       Fit to window (armed, Paint in front): presses the
                            button left of Paint's zoom bar (bottom right), so
                            the whole picture fits on screen. One per press.
    Z                       undo (armed and only while Paint is in front): AirDraw
                            presses Ctrl+Z for you. One undo per press - hold
                            it and it still only undoes once, so nothing is
                            wiped by accident. Let go of SPACE first.
    X                       redo (armed and only while Paint is in front): puts
                            back what Z took away - AirDraw presses Ctrl+Y.
                            One redo per press, same as Z.
    1 / 2                   black / white (armed only). Shift+C over Paint's
                            first swatch and Shift+V over its last saves where
                            they are, in case Paint's palette can't be read.
    F9                      save what just happened (any window): AirDraw always
                            keeps the last 15 s of tracking details - hands
                            seen, where, fist / twist / clutch, where it sent
                            the cursor - and F9 writes them to
                            airdraw_log_<time>.csv plus a picture of the camera
                            view (airdraw_log_<time>.png), next to this file.
                            Press it right after the cursor does something odd.
    P                       pause / carry on
    ESC or Q                quit (closing the window also quits)

    G      flip the selection upside down in Paint (over the x axis) -
           AirDraw picks Paint's Flip > Flip vertical (armed, Paint in front)
    H      flip the selection left-right in Paint (over the y axis) -
           AirDraw picks Paint's Flip > Flip horizontal (armed, Paint in front)
           (with nothing selected, Paint flips the whole picture)
           The camera flips that G / H used to do are the "Camera flip"
           tick boxes on the Basics page.
    L      Axis lock on / off (same as the tick box on the Movement page)
    [ ]    steadier / snappier
    - =    smaller / larger hand area

One window: the camera picture on the left, the settings on the right
(a drop-down picks the page: Basics, Movement, Zone). They set armed, which
hand (left or right), flip left/right, which camera (switches live; at
startup it lists the cameras that open and, the first time, picks Camo or the
first camera that isn't the laptop's own), the clutch and how straight a
finger must be to count as up, smoothing, precision mode, stroke size, and the
zone's size and position (slide the zone to where your arm is comfortable -
it may go past the camera picture's edge). Your settings are saved to
airdraw_settings.json next to this file and loaded next time.

The real mouse wins: touch the mouse or touchpad and AirDraw lets go of the
cursor at once (no moving, no clicking). Once the real mouse has been still
for "Mouse wait ms" (1 s), AirDraw carries on from wherever you left the
cursor. "Real mouse wins" and "Mouse wait ms" are on the Basics page.

Only the chosen hand moves the cursor; the other hand is ignored.
The cursor never goes onto the taskbar. Only one AirDraw can run at a time.
Depth steady: moving your hand toward or away from the camera doesn't move
the cursor (normally things drift outward as they come closer to a camera).
Precision mode: the cursor follows how far your hand moves, scaled down, so
small hand moves give small, exact cursor moves.

REQUIRES:  py -m pip install opencv-python mediapipe pynput pillow pywinauto
RUN:       python airdraw.py
"""

import atexit
import ctypes
import json
import math
import os
import queue
import sys
import threading
import time
import urllib.request
from collections import deque
from ctypes import wintypes

# ------------------------------------------------------------------- log ----
# airdraw_log.txt, next to this file, records every camera reconnect, every
# error with its full traceback, and why AirDraw closed, hid or changed size.
# It also catches the two things a normal error message never shows:
#   - a hard crash inside Python itself: faulthandler writes where every
#     thread was at that moment (the window just vanishes otherwise)
#   - a frozen window: a watchdog writes what every thread is doing once the
#     window hasn't answered for WATCHDOG_S seconds
# Everything AirDraw prints goes in too, so it's kept even when started with
# pythonw (the taskbar shortcut has no console). A line printed while an
# error is being handled gets that error's full traceback after it. At each
# start a long log is cut back to its last LOG_KEEP bytes.

import faulthandler
import traceback

LOG_FILE = os.path.join(os.path.dirname(os.path.abspath(__file__)), "airdraw_log.txt")
LOG_KEEP = 256 * 1024
WATCHDOG_S = 5.0
NO_CONSOLE = sys.stderr is None      # pythonw: no console (problems are shown in message boxes)
_log_lock = threading.Lock()
_logf = None


def _open_log():
    global _logf
    try:
        if os.path.getsize(LOG_FILE) > 2 * LOG_KEEP:
            with open(LOG_FILE, "rb") as f:
                f.seek(-LOG_KEEP, 2)
                tail = f.read()
            with open(LOG_FILE, "wb") as f:
                f.write(tail[tail.find(b"\n") + 1:])
    except OSError:
        pass
    try:
        _logf = open(LOG_FILE, "a", encoding="utf-8", errors="replace")
    except OSError:
        _logf = None


def log(text):
    """One timestamped entry in airdraw_log.txt (it may be several lines)."""
    if _logf is None:
        return
    stamp = time.strftime("%Y-%m-%d %H:%M:%S")
    who = threading.current_thread().name
    with _log_lock:
        try:
            for line in str(text).rstrip("\n").split("\n"):
                _logf.write(f"{stamp} [{who}] {line}\n")
            _logf.flush()
        except Exception:
            pass


def log_error(what):
    """`what` went wrong, plus the full traceback of the error being handled."""
    log(f"ERROR: {what}\n{traceback.format_exc().rstrip()}")


def log_threads(why):
    """`why`, then where every thread is right now."""
    log(why)
    if _logf is None:
        return
    with _log_lock:
        try:
            _logf.flush()
            faulthandler.dump_traceback(file=_logf, all_threads=True)
            _logf.flush()
        except Exception:
            pass


class _LogStream:
    """Stands in for sys.stdout / sys.stderr: everything printed still goes
    to the console (if there is one), and each line also goes to the log."""

    def __init__(self, orig):
        self.orig = orig
        self.part = {}           # thread -> the line it's still printing
        self.shown = {}          # thread -> the error whose traceback was logged last

    def write(self, s):
        if self.orig is not None:
            try:
                self.orig.write(s)
            except Exception:
                pass
        tid = threading.get_ident()
        *lines, rest = (self.part.pop(tid, "") + s).split("\n")
        if rest:
            self.part[tid] = rest
        for line in lines:
            if not line.strip():
                continue
            exc = sys.exc_info()[1]
            if exc is not None and self.shown.get(tid) != id(exc):
                self.shown[tid] = id(exc)
                log(f"{line}\n{traceback.format_exc().rstrip()}")
            else:
                log(line)
        return len(s)

    def flush(self):
        if self.orig is not None:
            try:
                self.orig.flush()
            except Exception:
                pass

    def isatty(self):
        return False

    def __getattr__(self, name):            # encoding, fileno... from the real console
        if self.orig is None:
            raise AttributeError(name)
        return getattr(self.orig, name)


_open_log()
if _logf is not None:
    faulthandler.enable(file=_logf, all_threads=True)
    sys.stdout, sys.stderr = _LogStream(sys.stdout), _LogStream(sys.stderr)
log(f"===== AirDraw starting (process {os.getpid()}, Python {sys.version.split()[0]}, "
    f"{'pythonw, no console' if NO_CONSOLE else 'console'}) =====")


# DPI awareness comes first, before anything else can make a window. Without
# it, Windows scaling (125%, 150%...) makes Windows lie about the screen size
# and squash the coordinates, so clicks land beside the icon you aimed at.
def _make_dpi_aware():
    u = ctypes.windll.user32
    try:
        u.SetProcessDpiAwarenessContext.argtypes = [ctypes.c_void_p]
        if u.SetProcessDpiAwarenessContext(ctypes.c_void_p(-4)):   # per-monitor v2
            return
    except Exception:
        pass
    try:
        if ctypes.windll.shcore.SetProcessDpiAwareness(2) == 0:    # per-monitor
            return
    except Exception:
        pass
    try:
        u.SetProcessDPIAware()                                     # older Windows
    except Exception:
        pass


def dpi_report():
    """Plain words for the console, e.g. 'DPI-aware (per monitor), Windows scaling 125%'."""
    u = ctypes.windll.user32
    try:
        u.GetThreadDpiAwarenessContext.restype = ctypes.c_void_p
        u.GetAwarenessFromDpiAwarenessContext.argtypes = [ctypes.c_void_p]
        aw = u.GetAwarenessFromDpiAwarenessContext(u.GetThreadDpiAwarenessContext())
        kind = {0: "NOT DPI-aware - clicks may miss!", 1: "DPI-aware (system)",
                2: "DPI-aware (per monitor)"}.get(aw, "DPI mode unknown")
    except Exception:
        kind = "DPI mode unknown"
    try:
        kind += f", Windows scaling {round(u.GetDpiForSystem() / 96 * 100)}%"
    except Exception:
        pass
    return kind


_make_dpi_aware()


WINDOW = "AirDraw  -  ESC to quit"

# ------------------------------------------------------ one AirDraw only ---
# A named lock that Windows frees by itself when AirDraw ends (even if it
# crashes). A second copy finds it taken and stops before touching the camera
# or the mouse - two copies would both move the cursor.

#   Started from the taskbar, AirDraw runs with pythonw (no console), so a
# printed message is never seen. A second start therefore brings the open
# AirDraw window to the front. If the old copy has no window, or its window
# is frozen ("not responding"), or it is still closing, it waits a moment for
# it to finish closing by itself, then offers "Close the old copy and start
# fresh" in a message box.

_instance_lock = None
STOP = threading.Event()     # set when AirDraw closes: every helper thread stops
PID_FILE = os.path.join(os.path.dirname(os.path.abspath(__file__)), "airdraw.pid")
ALREADY = ("AirDraw is already running - this second copy won't start.\n"
           "(Use the window that's already open, or close it first.)")


def _other_airdraw_pid():
    """Process id of the AirDraw that holds the lock, or None."""
    try:
        with open(PID_FILE) as f:
            pid = int(f.read().strip())
        if pid != os.getpid():
            return pid
    except (OSError, ValueError):
        pass
    # No note (e.g. started by an older AirDraw): ask Windows which python is
    # running airdraw.py.
    try:
        import subprocess
        out = subprocess.run(
            ["powershell", "-NoProfile", "-Command",
             "Get-CimInstance Win32_Process | Where-Object { $_.Name -like 'python*' -and "
             "$_.CommandLine -like '*airdraw.py*' } | ForEach-Object ProcessId"],
            capture_output=True, text=True, timeout=20,
            creationflags=getattr(subprocess, "CREATE_NO_WINDOW", 0)).stdout
        pids = [int(p) for p in out.split() if p.isdigit() and int(p) != os.getpid()]
        return pids[0] if pids else None
    except Exception:
        return None


def _window_of(pid):
    """The visible AirDraw window of process pid, or None."""
    u32 = ctypes.windll.user32
    found = []
    proc = ctypes.WINFUNCTYPE(wintypes.BOOL, wintypes.HWND, wintypes.LPARAM)

    def each(h, _):
        owner = wintypes.DWORD()
        u32.GetWindowThreadProcessId(h, ctypes.byref(owner))
        if owner.value == pid and u32.IsWindowVisible(h):
            buf = ctypes.create_unicode_buffer(256)
            u32.GetWindowTextW(h, buf, 256)
            if buf.value == WINDOW:
                found.append(h)
                return False
        return True
    u32.EnumWindows(proc(each), 0)
    return found[0] if found else None


def _age_s(pid):
    """Seconds since process pid started (None if unknown)."""
    k32 = ctypes.WinDLL("kernel32", use_last_error=True)
    k32.OpenProcess.restype = wintypes.HANDLE
    h = k32.OpenProcess(0x1000, False, pid)            # QUERY_LIMITED_INFORMATION
    if not h:
        return None
    try:
        made, x1, x2, x3 = (wintypes.FILETIME() for _ in range(4))
        if not k32.GetProcessTimes(h, ctypes.byref(made), ctypes.byref(x1),
                                   ctypes.byref(x2), ctypes.byref(x3)):
            return None
        now = wintypes.FILETIME()
        k32.GetSystemTimeAsFileTime(ctypes.byref(now))
        t = lambda f: (f.dwHighDateTime << 32) | f.dwLowDateTime
        return (t(now) - t(made)) / 1e7
    finally:
        k32.CloseHandle(h)


def _end_process(pid):
    """Force-end process pid and wait for it to go. True if it went."""
    k32 = ctypes.WinDLL("kernel32", use_last_error=True)
    k32.OpenProcess.restype = wintypes.HANDLE
    h = k32.OpenProcess(0x0001 | 0x00100000, False, pid)   # TERMINATE | SYNCHRONIZE
    if not h:
        return False
    try:
        k32.TerminateProcess(h, 1)
        return k32.WaitForSingleObject(h, 5000) == 0
    finally:
        k32.CloseHandle(h)


def _wait_gone(pid, seconds):
    """Wait up to `seconds` for process pid to end. True if it has."""
    k32 = ctypes.WinDLL("kernel32", use_last_error=True)
    k32.OpenProcess.restype = wintypes.HANDLE
    h = k32.OpenProcess(0x00100000, False, pid)         # SYNCHRONIZE
    if not h:
        return True                                     # already gone
    try:
        return k32.WaitForSingleObject(h, int(seconds * 1000)) == 0
    finally:
        k32.CloseHandle(h)


def _take_lock(k32):
    """Try to take the one-copy lock. True if this copy now holds it."""
    global _instance_lock
    _instance_lock = k32.CreateMutexW(None, False, "Local\\AirDraw-one-copy-only")
    if ctypes.get_last_error() != 183:                  # ERROR_ALREADY_EXISTS
        try:
            with open(PID_FILE, "w") as f:              # so a later start can find us
                f.write(str(os.getpid()))
        except OSError:
            pass
        return True
    k32.CloseHandle(_instance_lock)
    _instance_lock = None
    return False


def release_lock():
    """Let go of the one-copy lock and the PID note, so a new start is free."""
    global _instance_lock
    if _instance_lock:
        try:
            ctypes.windll.kernel32.CloseHandle(_instance_lock)
        except Exception:
            pass
        _instance_lock = None
    try:
        with open(PID_FILE) as f:
            mine = f.read().strip() == str(os.getpid())
        if mine:
            os.remove(PID_FILE)
    except (OSError, ValueError):
        pass


def only_one_airdraw():
    k32 = ctypes.WinDLL("kernel32", use_last_error=True)
    k32.CreateMutexW.restype = wintypes.HANDLE
    u32 = ctypes.windll.user32
    if _take_lock(k32):
        return
    pid = _other_airdraw_pid()
    win = _window_of(pid) if pid else None
    if win and not u32.IsHungAppWindow(win):            # it's fine: show it
        u32.ShowWindow(win, 9)                          # SW_RESTORE
        u32.SetForegroundWindow(win)
        sys.exit(0)
    # No window, a frozen one, or the old copy is still closing. Give it a
    # few seconds to finish closing by itself first (closed and quickly reopened).
    if pid is not None:
        if _wait_gone(pid, 4) and _take_lock(k32):
            return
    else:
        for _ in range(8):
            time.sleep(0.5)
            if _take_lock(k32):
                return
        u32.MessageBoxW(None, ALREADY, "AirDraw", 0x40)
        sys.exit(ALREADY)
    age = _age_s(pid)
    starting = ("\n\n(It started less than a minute and a half ago, so it may "
                "still be looking for cameras - choose No to let it finish.)"
                if age is not None and age < 90 and not win else "")
    ans = u32.MessageBoxW(
        None,
        "An old copy of AirDraw is still running - it may be frozen "
        "(\"not responding\") or stuck closing." + starting + "\n\n"
        "Close the old copy and start fresh?",
        "AirDraw", 0x4 | 0x30)                          # Yes/No, warning icon
    if ans != 6:                                        # not Yes
        sys.exit(ALREADY)
    if not _end_process(pid) and not _wait_gone(pid, 0):
        u32.MessageBoxW(None, "Couldn't close the old AirDraw. End pythonw.exe "
                        "in Task Manager, then start AirDraw again.", "AirDraw", 0x10)
        sys.exit(ALREADY)
    for _ in range(10):                                 # Windows frees its lock as it goes
        if _take_lock(k32):
            return
        time.sleep(0.3)
    u32.MessageBoxW(None, ALREADY, "AirDraw", 0x40)
    sys.exit(ALREADY)


# Checked before the big libraries load (~12 s), so a second click on
# the taskbar brings AirDraw forward at once.
if __name__ == "__main__":
    only_one_airdraw()


try:
    import cv2
    import numpy as np
    import mediapipe as mp
    import tkinter as tk
    from tkinter import ttk
    from PIL import Image, ImageDraw, ImageTk
except ImportError as e:
    _missing = (f"Missing package: {e.name}\n"
                f"Run:  py -m pip install opencv-python mediapipe pynput pillow")
    if sys.stderr is None:                  # pythonw (taskbar): no console to print to
        ctypes.windll.user32.MessageBoxW(None, _missing, "AirDraw", 0x10)
    sys.exit(_missing)

try:
    from pynput import keyboard as _kb      # for the F8 hotkey that works in any window
except ImportError:
    _kb = None

# ------------------------------------------------------------------ setup ---

CAM_INDEX = 0
CAM_W, CAM_H = 640, 480      # smaller picture = much less work for the laptop
MAX_FPS = 30                 # never process more than this many frames a second

# Some laptop cameras report left and right hands the wrong way round.
# True swaps them back. H flips it while running, and the choice is saved.
INVERT_HANDEDNESS = True

BETA = 0.015           # responsiveness on fast moves
DRAW_STEADY = 0.55     # extra smoothing while the pen is down
FOLD_GAP = 0.15        # a finger counts as folded this far below "Finger straightness"
SMALL_MOVE = 0.10      # a "small hand move" = 10% of your hand size, about 1 cm
MIN_DOWN_S = 0.04      # mouse button stays down at least this long, so Paint sees the click
CLUTCH_S = 0.12        # a fist (or an open hand) must last this long to switch the clutch
DEPTH_REF_S = 20.0     # depth steady: your usual hand size is averaged over this long
ACCEL_FROM = 0.25      # accel: hand speeds below this (screen widths a second) stay precise
ACCEL_K = 3.0          # accel: how fast the speed-up builds at "Accel" 100
TWIST_HYST = 15.0      # twist: press at "Twist angle", release 15 degrees short of it (no flicker)
TWIST_RATE = 120.0     # twist: turning faster than this (degrees a second) = rotating, freeze
CAM_STALL_S = 2.0      # camera: no picture (or all black) this long = reopen it, every 2 s
TWIST_LEARN_S = 1.0    # twist: watch the palm this long first, to learn which side is which
TWIST_LOST_S = 0.4     # twist: hand gone this long while pressed = let go
LOCK_DIST = 0.2        # hand lock: stay on the hand within this much of where it was (picture widths)
AXIS_STILL_PX = 3      # axis lock: the hand moving less than this (cursor px) counts as a pause
TURN_S = 0.35          # axis switch: "recent movement" = the last ~0.35 s
PAINT_POLL_S = 0.2     # how often Paint's selected tool is read

MODEL_URL = ("https://storage.googleapis.com/mediapipe-models/hand_landmarker/"
             "hand_landmarker/float16/1/hand_landmarker.task")
MODEL_NAME = "hand_landmarker.task"
# WINDOW (the window's title) is set near the top, by the one-copy check.
HERE = os.path.dirname(os.path.abspath(__file__))
SETTINGS_FILE = os.path.join(HERE, "airdraw_settings.json")
SPOTS_FILE = os.path.join(HERE, "airdraw_tool_spots.json")      # voice: where Paint's buttons are
VOICE_MODEL = os.path.join(HERE, "vosk-model-small-en-us-0.15")  # voice: the offline speech model

CONNECTIONS = [(0, 1), (1, 2), (2, 3), (3, 4), (0, 5), (5, 6), (6, 7), (7, 8),
               (5, 9), (9, 10), (10, 11), (11, 12), (9, 13), (13, 14),
               (14, 15), (15, 16), (13, 17), (17, 18), (18, 19), (19, 20),
               (0, 17)]

# ------------------------------------------------------------- settings -----
DEFAULTS = {                 # your own tuned settings (2026-11-26) are the defaults
    "hand": "Right",         # which hand moves the cursor: "Left" or "Right"
    "invert": INVERT_HANDEDNESS,
    "flip_ud": False,        # G: flip up/down - hand up moves the cursor down
    "cutoff": 1.86,          # smoothing (lower = steadier)
    "margin": 0.24,          # unused border around the camera view
    "shift_x": 0.05,        # move the zone right (+) or left (-), fraction of picture width
    "shift_y": 0.0,          # move the zone up (+) or down (-), fraction of picture height
    "up_ratio": 1.15,        # how straight a finger must be to count as up (open hand / fist)
    "precision": True,       # True = slow, exact cursor
    "prec_pct": 44,          # precision speed, % of normal
    "accel": 50,             # precision: faster hand = faster cursor. 0 = off
    "max_speed": 200,        # ...up to this, % of normal (a fast sweep crosses the screen)
    "stroke_px": 8,          # while SPACE is held: px per small hand move. 0 = off
    "clutch": True,          # closed fist freezes the cursor, open hand resumes
    "mag_key": "M",          # magnifier on / off key (armed only)
    "mag_zoom": 8,           # magnifier: each screen pixel shown this many times bigger
    "mag_size": 160,         # magnifier: size of its picture, px (follow-cursor mode)
    "mag_dock": True,        # magnifier: docked bottom-right like a notification (False = follows the cursor)
    "mag_dx": 0,             # magnifier: nudge right (+) / left (-), px
    "mag_dy": 0,             # magnifier: nudge down (+) / up (-), px
    "voice_key": "T",        # voice tools: hold this key and say a tool (armed only)
    "twist": True,           # twist click: back of the hand to the camera = button down
    "twist_angle": 60,       # ...how far to turn (degrees from palm-on, 90 = edge-on) to click
    "twist_settle_ms": 150,  # ...after the hand stops rotating, the cursor waits this long
    "tilt": True,            # tilt assist: tilting the palm nudges the cursor that way
    "tilt_px": 80,           # ...px per second for each 10 degrees past the dead zone
    "tilt_dz": 15,           # ...tilts smaller than this many degrees do nothing
    "settle_ms": 150,        # clutch: after the hand reopens, ignore movement this long
    "draw_mode": True,       # SPACE holds the button (draw) - used when Paint's tool can't be read
    "axis_lock": True,       # while drawing, snap the line to flat or upright
    "lock_px": 8,            # ...once it has moved this many px
    "axis_pause_ms": 150,    # ...hand still this long = the line ends; the next move picks a new axis
    "depth_steady": True,    # hand toward / away from the camera doesn't move the cursor
    "mouse_wins": True,      # touch the real mouse / touchpad and AirDraw lets go of the cursor
    "mouse_wait_ms": 1000,   # ...until the real mouse has been still this long
    "swatch_first": [],      # Paint's first colour swatch (Black) on screen, [x, y]
    "swatch_last": [],       # ...and its last (Lavender). Saved by themselves, or Shift+C / Shift+V
    "camera": -1,           # camera number 0-9. -1 = not chosen yet: pick Camo automatically
}

S = dict(DEFAULTS)
S["armed"] = False           # never saved: every run starts disarmed
_dirty_at = None


def load_settings():
    try:
        with open(SETTINGS_FILE, "r", encoding="utf-8") as f:
            saved = json.load(f)
        for k in DEFAULTS:
            if k in saved and type(saved[k]) is type(DEFAULTS[k]):
                S[k] = saved[k]
            elif k in saved and isinstance(DEFAULTS[k], float) and isinstance(saved[k], int):
                S[k] = float(saved[k])
        print(f"Settings loaded from {SETTINGS_FILE}")
    except FileNotFoundError:
        pass
    except Exception as e:
        print(f"Could not read settings ({e}); using defaults.")
    fix_settings()


def fix_settings():
    S["hand"] = "Left" if S["hand"] == "Left" else "Right"
    S["cutoff"] = clamp(float(S["cutoff"]), 0.15, 3.0)
    S["margin"] = clamp(float(S["margin"]), 0.0, 0.3)
    S["shift_x"] = clamp(float(S["shift_x"]), -0.5, 0.5)
    S["shift_y"] = clamp(float(S["shift_y"]), -0.5, 0.5)
    S["up_ratio"] = clamp(float(S["up_ratio"]), 1.0, 1.5)
    S["prec_pct"] = int(clamp(int(S["prec_pct"]), 5, 100))
    S["accel"] = int(clamp(int(S["accel"]), 0, 100))
    S["max_speed"] = int(clamp(int(S["max_speed"]), 100, 400))
    S["stroke_px"] = int(clamp(int(S["stroke_px"]), 0, 40))
    S["lock_px"] = int(clamp(int(S["lock_px"]), 2, 40))
    S["axis_pause_ms"] = int(clamp(int(S["axis_pause_ms"]), 50, 1000))
    S["settle_ms"] = int(clamp(int(S["settle_ms"]), 0, 500))
    S["tilt_px"] = int(clamp(int(S["tilt_px"]), 0, 400))
    S["twist_angle"] = int(clamp(int(S["twist_angle"]), 30, 85))
    S["mag_key"] = S["mag_key"] if S["mag_key"] in MAG_KEYS else "M"
    S["voice_key"] = S["voice_key"] if S["voice_key"] in MAG_KEYS else "T"
    if S["voice_key"] == S["mag_key"]:
        S["voice_key"] = next(k for k in ("T", "Y", "U") if k != S["mag_key"])
    S["mag_zoom"] = int(clamp(int(S["mag_zoom"]), 2, 16))
    S["mag_size"] = int(clamp(int(S["mag_size"]), 80, 320))
    S["mag_dx"] = int(clamp(int(S["mag_dx"]), -1500, 1500))
    S["mag_dy"] = int(clamp(int(S["mag_dy"]), -1000, 1000))
    S["twist_settle_ms"] = int(clamp(int(S["twist_settle_ms"]), 0, 500))
    S["tilt_dz"] = int(clamp(int(S["tilt_dz"]), 0, 45))
    S["camera"] = int(clamp(int(S["camera"]), -1, 9))
    S["mouse_wait_ms"] = int(clamp(int(S["mouse_wait_ms"]), 200, 3000))
    for k in ("swatch_first", "swatch_last"):
        if not (len(S[k]) == 2 and all(isinstance(v, int) for v in S[k])):
            S[k] = []


def save_settings():
    global _dirty_at
    _dirty_at = None
    try:
        data = {k: S[k] for k in DEFAULTS}
        with open(SETTINGS_FILE + ".part", "w", encoding="utf-8") as f:
            json.dump(data, f, indent=2)
        os.replace(SETTINGS_FILE + ".part", SETTINGS_FILE)
    except Exception as e:
        print(f"Could not save settings: {e}")


def changed():
    global _dirty_at
    fix_settings()
    _dirty_at = time.time()      # saved a moment later, so dragging a slider doesn't write every frame


# --------------------------------------------------------- windows mouse ----
# SendInput, not SetCursorPos. SetCursorPos teleports the pointer without
# generating input events, so Paint never sees the drag and draws a straight
# line from press to release.

# Every move, press and release is a real Windows input event (SendInput),
# the same kind a physical mouse makes. (DPI awareness is set at the top of
# the file, so these numbers are real screen pixels.)

user32 = ctypes.WinDLL("user32", use_last_error=True)

MOVE, LDOWN, LUP = 0x0001, 0x0002, 0x0004
ABSOLUTE, VIRTUALDESK = 0x8000, 0x4000

VX, VY = user32.GetSystemMetrics(76), user32.GetSystemMetrics(77)
VW = max(user32.GetSystemMetrics(78), 1)
VH = max(user32.GetSystemMetrics(79), 1)
SCREEN_W, SCREEN_H = user32.GetSystemMetrics(0), user32.GetSystemMetrics(1)

_held = False
_down_at = 0.0
_blocked_warned = False


class MI(ctypes.Structure):
    _fields_ = [("dx", wintypes.LONG), ("dy", wintypes.LONG),
                ("mouseData", wintypes.DWORD), ("dwFlags", wintypes.DWORD),
                ("time", wintypes.DWORD),
                ("dwExtraInfo", ctypes.POINTER(ctypes.c_ulong))]


class _U(ctypes.Union):
    _fields_ = [("mi", MI)]


class INPUT(ctypes.Structure):
    _anonymous_ = ("u",)
    _fields_ = [("type", wintypes.DWORD), ("u", _U)]


# keyboard presses (for Z = undo: AirDraw presses Ctrl+Z for you)
class KI(ctypes.Structure):
    _fields_ = [("wVk", wintypes.WORD), ("wScan", wintypes.WORD),
                ("dwFlags", wintypes.DWORD), ("time", wintypes.DWORD),
                ("dwExtraInfo", ctypes.POINTER(ctypes.c_ulong))]


class _KU(ctypes.Union):
    _fields_ = [("ki", KI), ("mi", MI)]      # mi too, so it's the size Windows expects


class KINPUT(ctypes.Structure):
    _anonymous_ = ("u",)
    _fields_ = [("type", wintypes.DWORD), ("u", _KU)]


def send_ctrl(vk):
    """Press Ctrl+<vk> as one quick keyboard combo (e.g. Ctrl+Z)."""
    seq = [(0x11, 0), (vk, 0), (vk, 2), (0x11, 2)]      # Ctrl down, key down, key up, Ctrl up
    arr = (KINPUT * 4)(*[KINPUT(type=1, ki=KI(k, 0, f, 0, None)) for k, f in seq])
    user32.SendInput(4, arr, ctypes.sizeof(KINPUT))


def _send(flags, x=0, y=0):
    global _blocked_warned
    i = INPUT(type=0, mi=MI(x, y, 0, flags, 0, None))
    if user32.SendInput(1, ctypes.byref(i), ctypes.sizeof(INPUT)) == 0 \
            and not _blocked_warned:
        _blocked_warned = True
        print("Windows blocked AirDraw's mouse input. If the app you're "
              "drawing in runs as administrator, run AirDraw as administrator too.")


# ----------------------------------------------- keep out of the taskbar ---
# WORK = the screen minus the taskbar (left, top, right, bottom). The hand
# zone maps onto this, and every mouse event is kept inside it, so the cursor
# never lands on the taskbar. If the taskbar auto-hides, a few pixels are kept
# off its edge so it doesn't pop up. Re-read every 2 s in case it moves.

class APPBARDATA(ctypes.Structure):
    _fields_ = [("cbSize", wintypes.DWORD), ("hWnd", wintypes.HWND),
                ("uCallbackMessage", wintypes.UINT), ("uEdge", wintypes.UINT),
                ("rc", wintypes.RECT), ("lParam", wintypes.LPARAM)]


AUTOHIDE_GAP = 4
WORK = [0, 0, SCREEN_W, SCREEN_H]


def refresh_work_area():
    l, t, r, b = 0, 0, SCREEN_W, SCREEN_H
    rc = wintypes.RECT()
    if user32.SystemParametersInfoW(0x0030, 0, ctypes.byref(rc), 0):   # SPI_GETWORKAREA
        l, t, r, b = rc.left, rc.top, rc.right, rc.bottom
    try:
        sh = ctypes.windll.shell32
        sh.SHAppBarMessage.restype = ctypes.c_size_t
        abd = APPBARDATA(cbSize=ctypes.sizeof(APPBARDATA))
        if sh.SHAppBarMessage(4, ctypes.byref(abd)) & 1:                # auto-hide on
            if sh.SHAppBarMessage(5, ctypes.byref(abd)):                # where is it?
                edge = abd.uEdge                                        # 0 L, 1 T, 2 R, 3 B
                if edge == 0:
                    l += AUTOHIDE_GAP
                elif edge == 1:
                    t += AUTOHIDE_GAP
                elif edge == 2:
                    r -= AUTOHIDE_GAP
                else:
                    b -= AUTOHIDE_GAP
    except Exception:
        pass
    if r - l > 100 and b - t > 100:
        WORK[:] = [l, t, r, b]


def keep_in(x, y):
    """(x, y) moved inside the work area, i.e. off the taskbar."""
    return clamp(x, WORK[0], WORK[2] - 1), clamp(y, WORK[1], WORK[3] - 1)


def _abs(x, y):
    """Screen pixels -> the 0..65535 numbers SendInput wants. Always inside
    the work area, so no move or click can reach the taskbar."""
    x, y = keep_in(x, y)
    return (int((x - VX) * 65535 / max(VW - 1, 1)),
            int((y - VY) * 65535 / max(VH - 1, 1)))


def move(x, y):
    if VOICE["clicking"] or TEACH["i"] is not None:
        return                       # a voice tool click is using the mouse, or you're teaching spots with the real mouse
    _send(MOVE | ABSOLUTE | VIRTUALDESK, *_abs(x, y))


def cursor_pos():
    pt = wintypes.POINT()
    user32.GetCursorPos(ctypes.byref(pt))
    return float(pt.x), float(pt.y)


def press():
    global _held, _down_at
    _send(LDOWN)
    _held = True
    _down_at = time.time()


def release():
    """Mouse button up - but never sooner than MIN_DOWN_S after the press, or
    Paint can miss the click."""
    global _held
    wait = MIN_DOWN_S - (time.time() - _down_at)
    if wait > 0:
        time.sleep(wait)
    _send(LUP)
    _held = False


def cleanup():
    global _held
    if _held:
        _send(LUP)
        _held = False


atexit.register(cleanup)

# -------------------------------------------------------------- hotkey ------


def toggle_armed():
    S["armed"] = not S["armed"]
    print("ARMED - your hand controls the mouse" if S["armed"]
          else "DISARMED - the mouse is yours")


_hotkey = None

# F9: save the last 15 s of tracking details (see the top of the file)
LOG = deque(maxlen=MAX_FPS * 15)   # one row per camera frame
LOG_SAVE = {"want": False,         # F9 was pressed: the frame loop writes the files
            "note": "", "at": 0.0}  # "log saved to ...", shown on the camera picture


def request_log():
    LOG_SAVE["want"] = True


def write_log(frame):
    """(frame loop) Write the kept rows to a CSV, and the camera picture to a PNG."""
    stamp = time.strftime("%Y%m%d-%H%M%S")
    path = os.path.join(HERE, f"airdraw_log_{stamp}")
    rows = list(LOG)
    cols = []
    for r in rows:                          # every field any row has, in first-seen order
        cols += [k for k in r if k not in cols]
    with open(path + ".csv", "w", encoding="utf-8") as f:
        f.write(",".join(cols) + "\n")
        for r in rows:
            f.write(",".join(str(r.get(k, "")).replace(",", ";") for k in cols) + "\n")
    cv2.imwrite(path + ".png", frame)
    print(f"Log saved: {path}.csv ({len(rows)} frames) and .png")
    return os.path.basename(path)


# ------------------------------------------------- the real mouse wins ------
# Windows marks every mouse event a program makes as "injected" - AirDraw's
# own moves and clicks are. A real mouse or touchpad's aren't. A watcher sees
# every mouse event and notes when the last REAL one was; while that's less
# than "Mouse wait ms" ago, AirDraw doesn't move or click, and afterwards it
# carries on from wherever you left the cursor (no jump back).

REAL_MOUSE = {"at": 0.0}     # when the real mouse / touchpad last moved, clicked or scrolled
_mouse_watch = None


def real_mouse_busy():
    """True while you're using the real mouse (and for "Mouse wait ms" after)."""
    return S["mouse_wins"] and time.time() - REAL_MOUSE["at"] < S["mouse_wait_ms"] / 1000.0


_wheel_q = queue.Queue()


def paint_wheel(delta):
    """The real scroll wheel turned. Armed with Paint in front (and no Ctrl /
    Alt / Shift held) it zooms Paint in (wheel up) or out (wheel down) instead
    of scrolling: AirDraw sends Paint Ctrl+wheel, so it zooms around the
    cursor. True = AirDraw used it."""
    if not delta or not S["armed"] or SPACE["paused"] or not paint_in_front():
        return False
    for vk in (0x11, 0x12, 0x10):  # Ctrl+wheel already zooms; Shift+wheel scrolls sideways
        if user32.GetAsyncKeyState(vk) & 0x8000:
            return False
    _wheel_q.put(delta)            # sent from its own thread, not inside the mouse hook
    return True


def _wheel_worker():
    while True:
        delta = _wheel_q.get()
        arr = (KINPUT * 3)(KINPUT(type=1, ki=KI(0x11, 0, 0, 0, None)),            # Ctrl down
                           KINPUT(type=0, mi=MI(0, 0, delta & 0xFFFFFFFF, 0x0800, 0, None)),  # wheel
                           KINPUT(type=1, ki=KI(0x11, 0, 2, 0, None)))            # Ctrl up
        user32.SendInput(3, arr, ctypes.sizeof(KINPUT))


def start_mouse_watch():
    global _mouse_watch
    if _kb is None:
        return
    threading.Thread(target=_wheel_worker, name="paint-zoom", daemon=True).start()
    try:
        from pynput import mouse as _ms

        holder = {}

        def filt(msg, data):
            if data.flags & 0x1:                # LLMHF_INJECTED: a made-up event
                return True
            if msg == 0x020A and paint_wheel(ctypes.c_short(data.mouseData >> 16).value):
                holder["l"].suppress_event()    # WM_MOUSEWHEEL turned into Paint zoom
                return True
            REAL_MOUSE["at"] = time.time()      # a real mouse
            return True                         # otherwise never blocks anything: just watches

        _mouse_watch = holder["l"] = _ms.Listener(win32_event_filter=filt)
        _mouse_watch.daemon = True
        _mouse_watch.start()
    except Exception as e:
        _mouse_watch = None
        print(f"(Couldn't watch the real mouse - {e}. Use F8 / P / a fist to take it back.)")


def start_hotkey():
    global _hotkey
    start_mouse_watch()
    if _kb is None:
        print("pynput is not installed, so F8 only works while the camera "
              "window is in front.\n  Run:  py -m pip install pynput")
        return
    try:
        _hotkey = _kb.GlobalHotKeys({"<f8>": toggle_armed, "<f9>": request_log})
        _hotkey.daemon = True
        _hotkey.start()
    except Exception as e:
        _hotkey = None
        print(f"Could not start the F8 hotkey ({e}); "
              f"F8 works only while the camera window is in front.")


# ------------------------------------------------------- space bar click ---
# Hold SPACE = mouse button down where the AirDraw cursor is; let go = up.
# A keyboard hook sees SPACE in any window (Paint too), but only uses it
# while AirDraw is armed and not paused - then it swallows the key, so Paint
# doesn't also get a space. Otherwise SPACE works as normal.
# The hook only notes the key; a small helper thread sends the mouse button,
# so the hook stays fast (Windows drops hooks that dawdle).

SPACE = {"down": False,      # AirDraw is holding the button for SPACE
         "click": False,     # ...this press was a CLICK-mode single click
         "paused": False,    # mirrors P (pause), set by the frame loop
         "d_down": False}    # D is held (so its key-repeat doesn't keep toggling)
_space_q = queue.Queue()


def _space_worker():
    while not STOP.is_set():
        want = _space_q.get()
        if STOP.is_set():
            return
        try:
            if want == "down" and not _held:
                press()
            elif want == "up" and _held:
                release()
            elif want == "click" and not _held:
                press()
                release()            # waits MIN_DOWN_S, so Paint sees the click
            elif want in ("undo", "redo"):
                if _held:
                    UNDO["note"] = "let go of SPACE first"
                elif want == "undo":
                    send_ctrl(0x5A)      # Ctrl+Z
                    UNDO.update(count=UNDO["count"] + 1, note="")
                else:
                    send_ctrl(0x59)      # Ctrl+Y = Paint's redo
                    UNDO.update(redos=UNDO["redos"] + 1, note="")
        except Exception as e:
            print(f"(space click: {e})")


def space_event(down):
    """SPACE went down (True) or up (False). True = AirDraw used it."""
    if down:
        if SPACE["down"]:
            return True            # the key repeating while held: still ours
        if not S["armed"] or SPACE["paused"]:
            return False
        SPACE["down"] = True
        SPACE["click"] = not draw_mode_now()
        _space_q.put("click" if SPACE["click"] else "down")
        return True
    if not SPACE["down"]:
        return False
    SPACE["down"] = False          # let go: always lets the button up, even if disarmed meanwhile
    if not SPACE["click"]:
        _space_q.put("up")
    return True


UNDO = {"down": False,       # Z is held (so key-repeat doesn't keep undoing)
        "xdown": False,      # X (redo) is held
        "count": 0,          # undos sent this run
        "redos": 0,          # redos sent this run
        "at": 0.0,           # when Z was last pressed
        "note": ""}          # why it didn't undo


def undo_event(down):
    """Z went down / up. Armed and Paint in front: one undo (Ctrl+Z) per
    press, and Paint doesn't get the plain Z. True = AirDraw used it."""
    if not down:
        was, UNDO["down"] = UNDO["down"], False
        return was
    if UNDO["down"]:
        return True                # key repeat: still one undo per press
    if not S["armed"] or SPACE["paused"] or TEACH["i"] is not None or not paint_in_front():
        return False
    if user32.GetAsyncKeyState(0x11) & 0x8000 or user32.GetAsyncKeyState(0x12) & 0x8000:
        return False               # your own Ctrl+Z / Alt+Z go to Paint as normal
    UNDO.update(down=True, at=time.time())
    _space_q.put("undo")           # same helper as SPACE, so it lands after any mouse-up
    return True


def redo_event(down):
    """X went down / up: one redo (Ctrl+Y) per press, same rules as Z."""
    if not down:
        was, UNDO["xdown"] = UNDO["xdown"], False
        return was
    if UNDO["xdown"]:
        return True
    if not S["armed"] or SPACE["paused"] or TEACH["i"] is not None or not paint_in_front():
        return False
    if user32.GetAsyncKeyState(0x11) & 0x8000 or user32.GetAsyncKeyState(0x12) & 0x8000:
        return False
    UNDO["xdown"] = True
    _space_q.put("redo")
    return True


MAG = {"on": False,          # the magnifier is showing
       "down": False}        # its key is held (so key-repeat doesn't keep toggling)
# keys the magnifier may use: never C V B R Z, SPACE, or AirDraw's other keys
# (G / H flip the selection in Paint and L is axis lock; a saved G or L goes back to M / T)
MAG_KEYS = ["M", "N", "J", "K", "T", "U", "Y"]


def mag_event(down):
    """The magnifier key went down / up. While armed it toggles the magnifier
    (and the app in front doesn't get the key). True = AirDraw used it."""
    if not down:
        was, MAG["down"] = MAG["down"], False
        return was
    if MAG["down"]:
        return True                # key repeat
    if not S["armed"] or SPACE["paused"]:
        return False
    if user32.GetAsyncKeyState(0x11) & 0x8000 or user32.GetAsyncKeyState(0x12) & 0x8000:
        return False               # Ctrl+M / Alt+M belong to the app in front
    MAG["down"] = True
    MAG["on"] = not MAG["on"]
    return True


# ---------------------------------------------------------- voice tools -----
# Hold T (armed only) and say a tool. Only while T is held is the mic open and
# the recogniser fed; let go and it's off again. The model loads once at
# startup in its own thread (the camera never waits for it), and a fixed word
# list keeps it fast and accurate. Each word clicks its saved spot on Paint's
# toolbar (Paint always opens maximized, so the spots stay put), then the
# cursor goes back where it was.

# what you say -> the button's name in Paint (circle = the oval tool, and so on).
# Paint is asked for the button by name, so nothing needs teaching; the taught
# spots are only the backup for when Paint can't be read.
VOICE_TOOLS = {"pencil": "Pencil", "fill": "Fill", "paint bucket": "Fill", "bucket": "Fill",
               "text": "Text", "eraser": "Eraser", "color picker": "Color picker",
               "magnifier": "Magnifier", "brush": "Brushes", "brushes": "Brushes"}
VOICE_SHAPES = {"line": "Line", "curve": "Curve", "oval": "Oval", "circle": "Oval",
                "rectangle": "Rectangle", "square": "Rectangle",
                "rounded rectangle": "Rounded rectangle", "polygon": "Polygon",
                "triangle": "Triangle", "right triangle": "Right triangle",
                "diamond": "Diamond", "pentagon": "Pentagon", "hexagon": "Hexagon",
                "right arrow": "Right arrow", "arrow": "Right arrow", "left arrow": "Left arrow",
                "up arrow": "Up arrow", "down arrow": "Down arrow",
                "four point star": "Four-point star", "five point star": "Five-point star",
                "star": "Five-point star", "six point star": "Six-point star",
                # the speech model doesn't know "callout", so it's said as two words
                "rounded rectangular call out": "Rounded rectangular callout",
                "oval call out": "Oval callout", "cloud call out": "Cloud callout",
                "heart": "Heart", "lightning": "Lightning"}
# the brush types inside Paint's Brushes drop-down
VOICE_BRUSHES = {"calligraphy brush": "Calligraphy brush", "calligraphy pen": "Calligraphy pen",
                 "airbrush": "Airbrush", "spray": "Airbrush", "oil brush": "Oil brush",
                 "oil": "Oil brush", "crayon": "Crayon", "marker": "Marker",
                 "natural pencil": "Natural pencil", "watercolor brush": "Watercolor brush",
                 "watercolor": "Watercolor brush"}
VOICE_WORDS = {**VOICE_TOOLS, **VOICE_SHAPES, **VOICE_BRUSHES}
BRUSH_TYPES = set(VOICE_BRUSHES.values())
# the buttons, in the order "Teach tool spots" asks for them (the backup)
TOOL_SPOTS = ["pencil", "fill", "text", "eraser", "color picker", "brush", "spray",
              "line", "curve", "oval", "rectangle", "triangle"]
SPOT_FOR = {"Brushes": "brush", "Airbrush": "spray", "Color picker": "color picker"}
VOICE_TAIL_S = 0.15    # keep listening this long after T is let go (the end of the word)
VOICE_SHOW_S = 3.0     # the heard word stays on the camera picture this long
VOICE = {"state": "loading",   # "loading", "ready", or why it's off
         "down": False,        # T is held
         "listening": False,   # the mic is open
         "clicking": False,    # a tool click is using the mouse right now
         "gen": 0,             # goes up by 1 with each Refresh voice (an older voice helper then stops)
         "heard": "", "note": "", "at": 0.0}
TEACH = {"i": None,            # Teach tool spots: which button is being asked for (None = not teaching)
         "list": None}         # ...and which list is being taught (TOOL_SPOTS or CUSTOM_SPOTS)
SPOTS = {}                     # button -> [x, y] on screen (tool buttons and custom colour slots)
CUSTOM_SPOTS = [f"custom {k}" for k in range(1, 11)]   # Paint's 10 custom colour slots (the backup spots)
_voice_q = queue.Queue()


def load_spots():
    try:
        with open(SPOTS_FILE, "r", encoding="utf-8") as f:
            saved = json.load(f)
        SPOTS.update({k: [int(v[0]), int(v[1])] for k, v in saved.items()
                      if (k in TOOL_SPOTS or k in CUSTOM_SPOTS) and len(v) == 2})
    except FileNotFoundError:
        pass
    except Exception as e:
        print(f"Could not read tool spots ({e}).")


def save_spots():
    try:
        with open(SPOTS_FILE + ".part", "w", encoding="utf-8") as f:
            json.dump(SPOTS, f, indent=2)
        os.replace(SPOTS_FILE + ".part", SPOTS_FILE)
    except Exception as e:
        print(f"Could not save tool spots: {e}")


def spots_saved(lst):
    """How many of the spots in `lst` have been saved."""
    return sum(1 for k in lst if k in SPOTS)


def teach_start(lst=None):
    TEACH["list"] = TOOL_SPOTS if lst is None else lst
    TEACH["i"] = 0


def teach_event(vk):
    """While teaching: Enter saves the spot under the cursor, Tab skips, Esc stops."""
    i, lst = TEACH["i"], TEACH["list"] or TOOL_SPOTS
    if vk == 0x0D:
        x, y = cursor_pos()
        SPOTS[lst[i]] = [int(x), int(y)]
        threading.Thread(target=save_spots, daemon=True).start()
    if vk == 0x1B or i + 1 >= len(lst):
        TEACH["i"] = None
        what = "tool spots" if lst is TOOL_SPOTS else "custom colour slots"
        VOICE.update(heard="", note=f"{spots_saved(lst)} of {len(lst)} {what} saved", at=time.time())
    else:
        TEACH["i"] = i + 1


def voice_event(down):
    """The voice key went down / up. True = AirDraw used it."""
    if not down:
        was, VOICE["down"] = VOICE["down"], False
        return was
    if VOICE["down"]:
        return True                # key repeat
    if not S["armed"] or SPACE["paused"] or TEACH["i"] is not None:
        return False
    if user32.GetAsyncKeyState(0x11) & 0x8000 or user32.GetAsyncKeyState(0x12) & 0x8000:
        return False               # Ctrl+T / Alt+T belong to the app in front
    VOICE["down"] = True
    _voice_q.put("listen")
    return True


def _voice_pick(text):
    """The last tool word in what was heard. The longest match wins, so
    "five point star" is one tool, not "star"."""
    w, out, i = text.split(), None, 0
    while i < len(w):
        for n in (4, 3, 2, 1):
            words = " ".join(w[i:i + n])
            if len(w) - i >= n and words in VOICE_WORDS:
                out, i = words, i + n
                break
        else:
            i += 1
    return out


def _voice_click(name):
    """Backup: click the taught spot for Paint's button `name`."""
    spot = SPOTS.get(SPOT_FOR.get(name, name.lower()))
    if not spot:
        return "couldn't pick it in Paint, and no taught spot for it"
    return _click_spot(spot)


def _click_spot(spot):
    """One real click at `spot`, then the cursor goes back. "" = done, else why not."""
    if _held:
        return "let go of the click first"
    here = cursor_pos()
    VOICE["clicking"] = True        # the hand tracking doesn't move the mouse meanwhile
    try:
        _send(MOVE | ABSOLUTE | VIRTUALDESK, *_abs(*spot))
        time.sleep(0.02)
        _send(LDOWN)
        time.sleep(MIN_DOWN_S)
        _send(LUP)
        time.sleep(0.02)
        _send(MOVE | ABSOLUTE | VIRTUALDESK, *_abs(*here))
    finally:
        VOICE["clicking"] = False
    return ""


def voice_refresh():
    """The Refresh voice button: start voice afresh without restarting AirDraw.
    Reloads the speech model and the microphone, lets go of anything stuck
    (T counted as held, a half-finished click), reloads the taught spots, and
    makes the Paint helper look for Paint's buttons again (e.g. after Paint
    was closed and reopened)."""
    VOICE.update(gen=VOICE["gen"] + 1, state="loading", down=False, listening=False,
                 clicking=False, heard="", note="refreshing...", at=time.time())
    TEACH["i"] = None
    SPOTS.clear()
    load_spots()
    PAINT["refresh"] = True
    threading.Thread(target=_voice_worker, args=(VOICE["gen"],), name="voice", daemon=True).start()


def _voice_worker(gen=0):
    """Loads the model once, then listens only while the voice key is held.
    `gen`: which refresh started it; after a newer Refresh voice it hands
    its next job to the new helper and stops."""
    try:
        import vosk                 # imported here: nothing of it loads in the camera's thread
        vosk.SetLogLevel(-1)
        if not os.path.isdir(VOICE_MODEL):
            raise FileNotFoundError(f"no {os.path.basename(VOICE_MODEL)} folder")
        rec = vosk.KaldiRecognizer(vosk.Model(VOICE_MODEL), 16000,
                                   json.dumps(list(VOICE_WORDS) + ["[unk]"]))
        rec.AcceptWaveform(bytes(3200))  # warm up now: the first real answer is then quick
        rec.FinalResult()
        import sounddevice as sd
        try:
            sd._terminate()             # a refresh: forget the old microphone list,
            sd._initialize()            # so a newly plugged-in / changed mic is found
        except Exception:
            pass
        if gen != VOICE["gen"]:
            return                      # refreshed again while loading: the newer one takes over
        VOICE["state"] = "ready"
        if gen:
            VOICE.update(note="refreshed - ready", at=time.time())
    except Exception as e:
        if gen == VOICE["gen"]:
            VOICE.update(state=f"off ({e})", note="", at=time.time())
        print(f"(Voice tools off - {e})")
        return
    while not STOP.is_set():
        job = _voice_q.get()
        if STOP.is_set():
            return
        if gen != VOICE["gen"]:
            _voice_q.put(job)            # a newer voice helper does it
            return
        if not VOICE["down"]:
            continue
        audio, mic = queue.Queue(), None
        try:
            mic = sd.RawInputStream(samplerate=16000, blocksize=1600, dtype="int16", channels=1,
                                    callback=lambda data, n, t, st: audio.put(bytes(data)))
            mic.start()
            VOICE.update(listening=True, heard="", note="", at=time.time())
            let_go = None
            while ((let_go is None or time.time() - let_go < VOICE_TAIL_S)
                   and not STOP.is_set()):
                if let_go is None and not VOICE["down"]:
                    let_go = time.time()
                try:
                    rec.AcceptWaveform(audio.get(timeout=0.03))
                except queue.Empty:
                    pass
            mic.abort()                  # mic off at once (a normal stop waits ~0.1 s)
            mic.close()
            mic = None
            while not audio.empty():
                rec.AcceptWaveform(audio.get())
            text = json.loads(rec.FinalResult()).get("text", "")
            word = _voice_pick(text)
            VOICE.update(heard=word or "", note="" if word else "didn't catch a tool name",
                         at=time.time())
            if word:
                _color_q.put(("tool", VOICE_WORDS[word]))   # Paint's own thread picks it
        except Exception as e:
            rec.Reset()
            VOICE.update(heard="", note=f"mic problem ({e})", at=time.time())
        finally:
            if mic is not None:
                try:
                    mic.abort()
                    mic.close()
                except Exception:
                    pass
            VOICE["listening"] = False


def d_event(down):
    """D went down / up. While armed it toggles Draw mode (and Paint doesn't
    get the D). True = AirDraw used it."""
    if not down:
        was, SPACE["d_down"] = SPACE["d_down"], False
        return was
    if SPACE["d_down"]:
        return True                # key repeat
    if not S["armed"] or SPACE["paused"]:
        return False
    if user32.GetAsyncKeyState(0x11) & 0x8000 or user32.GetAsyncKeyState(0x12) & 0x8000:
        return False               # Ctrl+D / Alt+D belong to the app in front
    SPACE["d_down"] = True
    toggle_draw_mode()
    return True


def toggle_draw_mode():
    S["draw_mode"] = not S["draw_mode"]
    changed()
    print(f"Draw mode {'ON' if S['draw_mode'] else 'off'}")


# ---------------------------------------------------- Paint's selected tool ---
# A helper thread asks Windows UI Automation which tool Paint has selected,
# 5 times a second, but only while the cursor is over Paint. Paint names its
# canvas after the tool: "Using Pencil tool on Canvas", "Using Brush tool on
# Canvas", "Using Text tool on Canvas"... Pencil or any brush = DRAW mode;
# any other tool = CLICK mode. Not over Paint, or the name can't be read =
# the "Draw mode" setting decides.

DRAW_WORDS = ("pencil", "brush", "crayon", "marker")   # brush covers airbrush, oil, watercolor...
PAINT = {"over": False,      # the cursor is over a Paint window
         "tool": None,       # e.g. "Pencil", or None if it couldn't be read
         "draw": None,       # True / False from the tool, None = unknown
         "view": None,       # Paint's canvas area on screen (l, t, r, b), None = not on screen
         "refresh": False,   # Refresh voice: forget the Paint buttons found so far, look again
         "color": None,      # Paint's colour 1, e.g. "Red", None = not known yet
         "color_note": ""}   # why a colour key didn't work, shown on screen


def draw_mode_now():
    """DRAW (True) or CLICK (False) for a SPACE press right now."""
    if PAINT["over"] and PAINT["draw"] is not None:
        return PAINT["draw"]
    return S["draw_mode"]


def mode_words():
    if PAINT["over"] and PAINT["draw"] is not None:
        return (f"{'DRAW' if PAINT['draw'] else 'CLICK'} - Paint's tool is {PAINT['tool']}")
    why = "Paint's tool can't be read" if PAINT["over"] else "not over Paint"
    return f"{'DRAW' if S['draw_mode'] else 'CLICK'} - Draw mode {'on' if S['draw_mode'] else 'off'} (D), {why}"


# --------------------------------------------------------- Paint's colours ---
# C / V = previous / next swatch in Paint's palette, 1 = black, 2 = white,
# only while armed. The Paint helper thread does it with UI Automation:
# "invoking" a swatch is the same as clicking it, without moving the mouse.
# If the palette can't be read it really clicks at the saved swatch spots.

PALETTE = {                  # Paint's 20 swatches, in order, with their colours (RGB)
    "Black": (0, 0, 0), "Gray": (127, 127, 127), "Dark red": (136, 0, 21), "Red": (237, 28, 36),
    "Orange": (255, 127, 39), "Yellow": (255, 242, 0), "Green": (34, 177, 76),
    "Turquoise": (0, 162, 232), "Indigo": (63, 72, 204), "Purple": (163, 73, 164),
    "White": (255, 255, 255), "Light gray": (195, 195, 195), "Brown": (185, 122, 87),
    "Rose": (255, 174, 201), "Gold": (255, 201, 14), "Light yellow": (239, 228, 176),
    "Lime": (181, 230, 29), "Light turquoise": (153, 217, 234), "Blue-gray": (112, 146, 190),
    "Lavender": (200, 191, 231)}
COLOR_KEYS = {0x43: -1, 0x56: 1, 0x31: "Black", 0x32: "White",      # C, V, 1, 2
              0x61: "Black", 0x62: "White"}                        # number pad 1, 2
_color_q = queue.Queue()
_color_down = set()          # colour keys held (so key-repeat doesn't keep stepping)


def color_event(vk, down):
    """C / V / 1 / 2 went down or up. True = AirDraw used it."""
    if not down:
        if vk in _color_down:
            _color_down.discard(vk)
            return True
        return False
    if vk in _color_down:
        return True                # key repeat
    if not S["armed"] or SPACE["paused"]:
        return False
    if user32.GetAsyncKeyState(0x11) & 0x8000 or user32.GetAsyncKeyState(0x12) & 0x8000:
        return False               # Ctrl+C / Ctrl+V and so on belong to the app in front
    _color_down.add(vk)
    if user32.GetAsyncKeyState(0x10) & 0x8000 and vk in (0x43, 0x56):   # Shift+C / Shift+V
        k = "swatch_first" if vk == 0x43 else "swatch_last"
        x, y = cursor_pos()
        S[k] = [int(x), int(y)]
        changed()
        PAINT["color_note"] = f"saved the {'first' if vk == 0x43 else 'last'} swatch at {int(x)}, {int(y)}"
        return True
    _color_q.put(COLOR_KEYS[vk])
    return True


def _click_saved_swatch(want):
    """Fallback: click the swatch at the saved spots (Paint's 2 rows of 10)."""
    if not (S["swatch_first"] and S["swatch_last"]):
        PAINT["color_note"] = ("can't read Paint's colours - hover Black and press Shift+C, "
                               "hover Lavender and press Shift+V")
        return
    if _held:
        PAINT["color_note"] = "let go of SPACE first"
        return
    names = list(PALETTE)
    if isinstance(want, str):
        i = names.index(want)
    else:
        i = names.index(PAINT["color"]) + want if PAINT["color"] in names else 0
    i %= len(names)
    (x0, y0), (x1, y1) = S["swatch_first"], S["swatch_last"]
    x, y = x0 + (x1 - x0) * (i % 10) / 9, y0 + (y1 - y0) * (i // 10)
    here = cursor_pos()
    move(x, y)
    _send(LDOWN)
    time.sleep(MIN_DOWN_S)
    _send(LUP)
    move(*here)
    PAINT.update(color=names[i], color_note="")


# ------------------------------------------------- Paint's custom colours ---
# A / S = previous / next of your 10 custom colour slots (Paint's third row of
# swatches), in order, wrapping 10 -> 1. Only while armed AND Paint is the
# window in front, so typing anywhere else is never touched. Paint only lists
# the slots that hold a colour (they fill left to right), so empty slots are
# skipped. Paint names custom colours roughly ("Gray", "Gray", ...), so the
# slot is picked by its place in the row, not its name. If Paint can't be
# read, the taught slot spots ("Teach colour slots") are clicked instead.

CUSTOM_KEYS = {0x41: -1, 0x53: 1}    # A, S
CUSTOM_SHOW_S = 3.0                  # the little palette stays up this long after A / S
CUSTOM = {"i": None,                 # the slot we're on, 0-9 (None = not picked yet)
          "colors": [None] * 10,     # each slot's colour (r, g, b), None = empty
          "at": 0.0,                 # when A / S was last pressed (shows the palette)
          "note": ""}                # why A / S didn't work, shown on the palette
_custom_down = set()                 # A / S held (so key-repeat doesn't keep stepping)


def paint_in_front():
    """True when the window in front is Paint."""
    try:
        h = user32.GetAncestor(user32.GetForegroundWindow(), 2)     # GA_ROOT
        buf = ctypes.create_unicode_buffer(64)
        user32.GetClassNameW(h, buf, 64)
        return buf.value == "MSPaintApp"
    except Exception:
        return False


def custom_event(vk, down):
    """A / S went down or up. True = AirDraw used it."""
    if not down:
        if vk in _custom_down:
            _custom_down.discard(vk)
            return True
        return False
    if vk in _custom_down:
        return True                # key repeat
    if not S["armed"] or SPACE["paused"] or TEACH["i"] is not None or not paint_in_front():
        return False
    if user32.GetAsyncKeyState(0x11) & 0x8000 or user32.GetAsyncKeyState(0x12) & 0x8000:
        return False               # Ctrl+A / Ctrl+S (select all, save) belong to Paint
    _custom_down.add(vk)
    CUSTOM["at"] = time.time()     # the palette shows at once, even before Paint answers
    _color_q.put(("custom", CUSTOM_KEYS[vk]))
    return True


# G / H: flip the selection in Paint (armed, Paint in front). AirDraw opens
# Paint's own Flip menu and picks the item, found by its id, so the mouse
# doesn't move. Separate from the voice tools: their words and code are untouched.
FLIP_KEYS = {0x47: "FlipVerticalMenuFlyoutItem",       # G: upside down (over the x axis)
             0x48: "FlipHorizontalMenuFlyoutItem"}     # H: left-right (over the y axis)
FLIP = {"note": "", "at": 0.0}
_flip_down = set()                   # G / H held (so key-repeat doesn't keep flipping)


def flip_event(vk, down):
    """G / H went down or up. True = AirDraw used it (Paint doesn't get the letter)."""
    if not down:
        if vk in _flip_down:
            _flip_down.discard(vk)
            return True
        return False
    if vk in _flip_down:
        return True                # key repeat: one flip per press
    if not S["armed"] or SPACE["paused"] or TEACH["i"] is not None or not paint_in_front():
        return False
    if user32.GetAsyncKeyState(0x11) & 0x8000 or user32.GetAsyncKeyState(0x12) & 0x8000:
        return False               # Ctrl+G / Ctrl+H / Alt+... belong to Paint
    _flip_down.add(vk)
    _color_q.put(("flip", FLIP_KEYS[vk]))      # Paint's own helper thread does it
    return True


FIT = {"down": False}


def fit_event(down):
    """F went down or up: armed with Paint in front, press Paint's "Fit to
    window" (bottom-right zoom bar). True = AirDraw used it."""
    if not down:
        was, FIT["down"] = FIT["down"], False
        return was
    if FIT["down"]:
        return True                # key repeat: one fit per press
    if not S["armed"] or SPACE["paused"] or TEACH["i"] is not None or not paint_in_front():
        return False
    if user32.GetAsyncKeyState(0x11) & 0x8000 or user32.GetAsyncKeyState(0x12) & 0x8000:
        return False               # Ctrl+F / Alt+F belong to Paint
    FIT["down"] = True
    _color_q.put(("fit", None))    # Paint's own helper thread does it
    return True


def screen_rgb(x, y):
    """The colour of one screen pixel, (r, g, b), or None."""
    dc = _u32.GetDC(None)
    try:
        c = _g32.GetPixel(dc, int(x), int(y))
    finally:
        _u32.ReleaseDC(None, dc)
    return None if c == 0xFFFFFFFF else (c & 0xFF, (c >> 8) & 0xFF, (c >> 16) & 0xFF)


def _next_slot(start, step, filled):
    """From slot `start` (None = none yet), `step` slots on, skipping empty
    ones, wrapping 10 -> 1 and 1 -> 10. None if every slot is empty."""
    if not any(filled):
        return None
    i = start if start is not None else (-1 if step > 0 else 0)
    for _ in range(10):
        i = (i + step) % 10
        if filled[i]:
            return i
    return None


def _custom_from_spots(step):
    """Backup: click the taught slot spots."""
    spots = [SPOTS.get(k) for k in CUSTOM_SPOTS]
    if not any(spots):
        CUSTOM["note"] = "can't read Paint's custom colours - teach the slots (Voice page)"
        return
    i = _next_slot(CUSTOM["i"], step, [bool(s) for s in spots])
    note = _click_spot(spots[i])
    if note:
        CUSTOM["note"] = note
        return
    CUSTOM["colors"] = [screen_rgb(*s) if s else None for s in spots]
    CUSTOM.update(i=i, note="")


def _paint_watch():
    try:
        # imported here, in this thread: it sets up Windows' COM for this
        # thread only, away from the camera and the window
        from pywinauto.uia_defines import IUIA
        from pywinauto.uia_element_info import UIAElementInfo
        from pywinauto.controls.uiawrapper import UIAWrapper
    except Exception as e:
        print(f"(Can't read Paint's tool - {e}. Draw mode (D) decides.)")
        while not STOP.is_set():                 # voice still works, with the taught spots
            want = _color_q.get()
            if STOP.is_set():
                return
            if isinstance(want, tuple) and want[0] == "custom":
                try:
                    _custom_from_spots(want[1])
                except Exception as e:
                    CUSTOM["note"] = f"custom colour failed ({e})"
            elif isinstance(want, tuple):
                VOICE.update(note=_voice_click(want[1]), at=time.time())
            else:
                try:
                    _click_saved_swatch(want)
                except Exception:
                    pass
    ia = IUIA()
    cond = ia.iuia.CreatePropertyCondition(ia.UIA_dll.UIA_AutomationIdPropertyId, "image")
    names = {}                                   # process id -> exe name
    canvas = {}                                  # Paint window -> its canvas element
    k32 = ctypes.windll.kernel32
    U = ia.UIA_dll
    is_item = ia.iuia.CreatePropertyCondition(U.UIA_ControlTypePropertyId, 50007)    # ListItem
    is_radio = ia.iuia.CreatePropertyCondition(U.UIA_ControlTypePropertyId, 50013)   # RadioButton
    is_colors = ia.iuia.CreatePropertyCondition(U.UIA_NamePropertyId, "Colors")
    groups = {}                                  # Paint window -> its "Colors" group
    paint_win = [None]                           # the last Paint window the cursor was over

    def colors_group(root):
        g = groups.get(root)
        if g is not None:
            try:
                g.CurrentName
                return g
            except Exception:
                pass
        g = ia.iuia.ElementFromHandle(root).FindFirst(ia.tree_scope["descendants"], is_colors)
        groups[root] = g
        return g

    def color1(g):
        """Paint's colour 1 ("Color 1: Red" -> "Red")."""
        rb = g.FindAll(ia.tree_scope["descendants"], is_radio)
        for i in range(rb.Length):
            n = rb.GetElement(i).CurrentName or ""
            if n.startswith("Color 1:"):
                return n.split(":", 1)[1].strip()
        return None

    def set_color(want):
        root = paint_win[0]
        if not root or not user32.IsWindow(root):
            root = user32.FindWindowW("MSPaintApp", None)
        g = colors_group(root) if root else None
        items = g.FindAll(ia.tree_scope["descendants"], is_item) if g else None
        if not items or items.Length == 0:
            _click_saved_swatch(want)            # can't read the palette: click the saved spots
            return
        els = [items.GetElement(i) for i in range(items.Length)]
        names = [e.CurrentName for e in els]
        # remember where the first and last swatch are, for the fallback
        for k, e in (("swatch_first", els[0]), ("swatch_last", els[min(len(els), 20) - 1])):
            r = e.CurrentBoundingRectangle
            spot = [(r.left + r.right) // 2, (r.top + r.bottom) // 2]
            if S[k] != spot:
                S[k] = spot
                changed()
        if isinstance(want, str):
            i = names.index(want) if want in names else 0
        else:
            cur = color1(g)
            i = (names.index(cur) + want) if cur in names else (0 if want > 0 else -1)
        UIAWrapper(UIAElementInfo(els[i % len(els)])).invoke()
        PAINT.update(color=color1(g) or names[i % len(els)], color_note="")

    def active_color(g):
        """The colour a swatch click goes into: Colour 1 or Colour 2, whichever
        is selected in Paint ("Color 2: Gray" -> "Gray")."""
        rb = g.FindAll(ia.tree_scope["descendants"], is_radio)
        for i in range(rb.Length):
            e = rb.GetElement(i)
            try:
                if UIAWrapper(UIAElementInfo(e)).is_selected():
                    return (e.CurrentName or "").split(":", 1)[-1].strip() or None
            except Exception:
                pass
        return color1(g)

    def set_custom(step):
        """A / S: the previous / next filled slot of the custom row."""
        root = paint_win[0]
        if not root or not user32.IsWindow(root):
            root = user32.FindWindowW("MSPaintApp", None)
        g = colors_group(root) if root else None
        items = g.FindAll(ia.tree_scope["descendants"], is_item) if g else None
        if not items or items.Length < 20:
            _custom_from_spots(step)             # can't read the palette: click the taught slots
            return
        row = [items.GetElement(i) for i in range(20, min(items.Length, 30))]
        if not row:
            CUSTOM.update(colors=[None] * 10,
                          note="no custom colours yet - add some with Edit colors in Paint")
            return
        mids, moved = [], False
        for k, e in enumerate(row):
            r = e.CurrentBoundingRectangle
            mid = [(r.left + r.right) // 2, (r.top + r.bottom) // 2]
            mids.append(mid)
            if SPOTS.get(CUSTOM_SPOTS[k]) != mid:        # keep the backup spots up to date
                SPOTS[CUSTOM_SPOTS[k]] = mid
                moved = True
        if moved:
            threading.Thread(target=save_spots, daemon=True).start()
        filled = [k < len(row) for k in range(10)]
        # where we are: our own slot, unless the active colour was changed some
        # other way (C / V, a click), then the first slot whose name matches it
        start, cur = CUSTOM["i"], active_color(g)
        names = [e.CurrentName for e in row]
        if start is None or start >= len(row) or (cur is not None and names[start] != cur):
            start = names.index(cur) if cur in names else None
        i = _next_slot(start, step, filled)
        UIAWrapper(UIAElementInfo(row[i])).invoke()
        CUSTOM.update(i=i, note="",
                      colors=[screen_rgb(*m) for m in mids] + [None] * (10 - len(mids)))
        PAINT.update(color=color1(g) or names[i], color_note="")

    is_toggle = ia.iuia.CreatePropertyCondition(U.UIA_ClassNamePropertyId, "ToggleButton")
    is_brushes = ia.iuia.CreatePropertyCondition(U.UIA_AutomationIdPropertyId, "BrushesSplitButton")
    buttons = {}                                 # (Paint window, name) -> its button

    def find(root, cond, key):
        e = buttons.get(key)
        if e:
            try:
                e.CurrentName
                return e
            except Exception:
                pass                             # Paint rebuilt it: look again
        e = ia.iuia.ElementFromHandle(root).FindFirst(ia.tree_scope["descendants"], cond)
        buttons[key] = e
        return e

    def pick_brush(root, name):
        """Open the Brushes drop-down, pick `name`, close it."""
        b = find(root, is_brushes, (root, "Brushes"))
        if not b:
            raise LookupError("no Brushes button in Paint")
        split = UIAWrapper(UIAElementInfo(b))
        split.expand()
        pid = wintypes.DWORD()
        user32.GetWindowThreadProcessId(root, ctypes.byref(pid))
        mine = ia.iuia.CreatePropertyCondition(U.UIA_ProcessIdPropertyId, pid.value)
        named = ia.iuia.CreatePropertyCondition(U.UIA_NamePropertyId, name)
        e, t0 = None, time.time()
        while not e and time.time() - t0 < 1.0:          # the list takes a moment to appear
            # the list may be its own little window: look in each of Paint's
            # windows only (never another app's, and searching the whole
            # desktop takes seconds)
            wins = ia.iuia.GetRootElement().FindAll(ia.tree_scope["children"], mine)
            for k in range(wins.Length):
                e = wins.GetElement(k).FindFirst(ia.tree_scope["descendants"], named)
                if e:                            # (nothing found is an empty pointer, not None)
                    break
            if not e:
                time.sleep(0.05)
        if not e:
            split.collapse()
            raise LookupError(f"no {name} in the Brushes list (is Paint on screen?)")
        w = UIAWrapper(UIAElementInfo(e))
        for how in ("invoke", "select", "toggle"):
            try:
                getattr(w, how)()
                break
            except Exception:
                continue
        try:
            if split.get_expand_state() == 1:
                split.collapse()
        except Exception:
            pass

    is_flip = ia.iuia.CreatePropertyCondition(U.UIA_AutomationIdPropertyId, "Flip")
    is_fit = ia.iuia.CreateAndCondition(
        ia.iuia.CreatePropertyCondition(U.UIA_NamePropertyId, "Fit to window"),
        ia.iuia.CreatePropertyCondition(U.UIA_ControlTypePropertyId, U.UIA_ButtonControlTypeId))

    def fit():
        """Press "Fit to window" in Paint's zoom bar (bottom right)."""
        root = user32.GetAncestor(user32.GetForegroundWindow(), 2) if paint_in_front() else None
        if not root or not user32.IsWindow(root):
            raise LookupError("Paint isn't in front")
        b = find(root, is_fit, (root, "Fit to window"))
        if not b:
            raise LookupError("no Fit to window button in Paint")
        UIAWrapper(UIAElementInfo(b)).invoke()

    def flip(item_id):
        """Open Paint's Flip drop-down, pick Flip vertical / horizontal, close it."""
        root = user32.GetAncestor(user32.GetForegroundWindow(), 2) if paint_in_front() else None
        if not root:
            root = paint_win[0]
        if not root or not user32.IsWindow(root):
            root = user32.FindWindowW("MSPaintApp", None)
        if not root:
            raise LookupError("Paint isn't open")
        b = find(root, is_flip, (root, "Flip"))
        if not b:
            raise LookupError("no Flip button in Paint")
        drop = UIAWrapper(UIAElementInfo(b))
        drop.expand()
        pid = wintypes.DWORD()
        user32.GetWindowThreadProcessId(root, ctypes.byref(pid))
        mine = ia.iuia.CreatePropertyCondition(U.UIA_ProcessIdPropertyId, pid.value)
        want = ia.iuia.CreatePropertyCondition(U.UIA_AutomationIdPropertyId, item_id)
        e, t0 = None, time.time()
        while not e and time.time() - t0 < 1.0:          # the menu takes a moment to appear
            wins = ia.iuia.GetRootElement().FindAll(ia.tree_scope["children"], mine)
            for k in range(wins.Length):
                e = wins.GetElement(k).FindFirst(ia.tree_scope["descendants"], want)
                if e:
                    break
            if not e:
                time.sleep(0.05)
        if not e:
            drop.collapse()
            raise LookupError("Paint's Flip menu didn't open")
        UIAWrapper(UIAElementInfo(e)).invoke()
        try:
            if drop.get_expand_state() == 1:
                drop.collapse()
        except Exception:
            pass
        FLIP.update(note="", at=time.time())

    def pick_tool(name):
        """Switch Paint to the tool / shape / brush called `name`."""
        root = paint_win[0]
        if not root or not user32.IsWindow(root):
            root = user32.FindWindowW("MSPaintApp", None)
        if not root:
            raise LookupError("Paint isn't open")
        if name in BRUSH_TYPES:
            pick_brush(root, name)
        elif name == "Brushes":                  # the brush button itself: the last brush type
            e = find(root, is_brushes, (root, name))
            if not e:
                raise LookupError("no Brushes button in Paint")
            UIAWrapper(UIAElementInfo(e)).invoke()
        else:
            cond = ia.iuia.CreateAndCondition(
                ia.iuia.CreatePropertyCondition(U.UIA_NamePropertyId, name), is_toggle)
            e = find(root, cond, (root, name))
            if not e:
                raise LookupError(f"no {name} button in Paint")
            w = UIAWrapper(UIAElementInfo(e))
            if w.get_toggle_state() != 1:        # already on: toggling would turn it off
                w.toggle()
        VOICE.update(note="", at=time.time())

    is_view = ia.iuia.CreatePropertyCondition(U.UIA_AutomationIdPropertyId, "scrollViewer")
    is_vbar = ia.iuia.CreatePropertyCondition(U.UIA_AutomationIdPropertyId, "VerticalScrollBar")
    is_hbar = ia.iuia.CreatePropertyCondition(U.UIA_AutomationIdPropertyId, "HorizontalScrollBar")
    views = {}                                   # Paint window -> (canvas area, its 2 scroll bars)
    view_t = [0.0]

    def update_view():
        """Where Paint's canvas area is on screen, inside its scroll bars,
        for the docked magnifier. None when Paint is closed or minimized."""
        # with several Paint windows open: the one in front, else the one the
        # cursor was last over, else any
        root = user32.GetAncestor(user32.GetForegroundWindow(), 2) if paint_in_front() else None
        if not root:
            root = paint_win[0]
        if not root or not user32.IsWindow(root):
            root = user32.FindWindowW("MSPaintApp", None)
        if not root or user32.IsIconic(root) or not user32.IsWindowVisible(root):
            PAINT["view"] = None
            return
        els = views.get(root)
        if els is not None:
            try:
                els[0].CurrentName
            except Exception:
                els = None                       # Paint rebuilt it: look again
        if els is None:
            sv = ia.iuia.ElementFromHandle(root).FindFirst(ia.tree_scope["descendants"], is_view)
            if not sv:
                PAINT["view"] = None
                return
            els = views[root] = (sv, sv.FindFirst(ia.tree_scope["descendants"], is_vbar),
                                 sv.FindFirst(ia.tree_scope["descendants"], is_hbar))
        r = els[0].CurrentBoundingRectangle
        right, bottom = r.right, r.bottom
        for bar, side in ((els[1], "v"), (els[2], "h")):
            if not bar:
                continue
            b = bar.CurrentBoundingRectangle
            if b.right - b.left > 0 and b.bottom - b.top > 0:      # the bar is showing
                if side == "v" and r.left < b.left <= right:
                    right = b.left
                elif side == "h" and r.top < b.top <= bottom:
                    bottom = b.top
        ok = right - r.left > 100 and bottom - r.top > 100
        PAINT["view"] = (r.left, r.top, right, bottom) if ok else None

    while not STOP.is_set():
        if PAINT["refresh"]:                     # Refresh voice: look for Paint's buttons afresh
            PAINT["refresh"] = False
            for cache in (buttons, groups, canvas, names, views):
                cache.clear()
            paint_win[0] = None
        if time.time() - view_t[0] >= 0.5:       # twice a second: where Paint's canvas is
            view_t[0] = time.time()
            try:
                update_view()
            except Exception as e:
                PAINT["view"] = None
                if not view_t[1:]:                # say why once, not twice a second
                    view_t.append(e)
                    print(f"(Can't find Paint's canvas for the magnifier - {e})")
        try:
            want = _color_q.get(timeout=PAINT_POLL_S)
        except queue.Empty:
            want = None
        if isinstance(want, tuple) and want[0] == "fit":         # F
            try:
                fit()
            except Exception as e:
                print(f"(F fit to window didn't work - {e})")
            continue
        if isinstance(want, tuple) and want[0] == "flip":        # G / H
            try:
                flip(want[1])
            except Exception as e:
                FLIP.update(note=f"flip failed ({e})", at=time.time())
                print(f"(G / H flip didn't work - {e})")
            continue
        if isinstance(want, tuple) and want[0] == "custom":      # A / S
            try:
                set_custom(want[1])
            except Exception as e:
                try:
                    _custom_from_spots(want[1])
                except Exception:
                    CUSTOM["note"] = f"custom colour failed ({e})"
            continue
        if isinstance(want, tuple):              # ("tool", name) from voice
            try:
                pick_tool(want[1])
            except Exception as e:
                note = _voice_click(want[1])     # backup: the taught spot
                VOICE.update(note=note and f"{note} ({e})", at=time.time())
            continue
        if want is not None:
            try:
                set_color(want)
            except Exception as e:
                try:
                    _click_saved_swatch(want)
                except Exception:
                    PAINT["color_note"] = f"colour change failed ({e})"
            continue
        try:
            pt = wintypes.POINT()
            user32.GetCursorPos(ctypes.byref(pt))
            root = user32.GetAncestor(user32.WindowFromPoint(pt), 2)     # GA_ROOT
            pid = wintypes.DWORD()
            user32.GetWindowThreadProcessId(root, ctypes.byref(pid))
            if pid.value not in names:
                name = ""
                h = k32.OpenProcess(0x1000, False, pid.value)          # query limited
                if h:
                    buf = ctypes.create_unicode_buffer(512)
                    size = wintypes.DWORD(512)
                    if k32.QueryFullProcessImageNameW(h, 0, buf, ctypes.byref(size)):
                        name = os.path.basename(buf.value).lower()
                    k32.CloseHandle(h)
                names[pid.value] = name
            if names[pid.value] != "mspaint.exe":
                PAINT.update(over=False, tool=None, draw=None)
                continue
            el = canvas.get(root)
            text = None
            if el is not None:
                try:
                    text = el.CurrentName
                except Exception:
                    el = None
            if el is None:                       # first time, or Paint rebuilt it
                el = ia.iuia.ElementFromHandle(root).FindFirst(ia.tree_scope["descendants"], cond)
                canvas[root] = el
                text = el.CurrentName if el else None
            tool = None
            if text and text.startswith("Using ") and " tool" in text:
                tool = text[len("Using "):text.index(" tool")]
            PAINT.update(over=True, tool=tool,
                         draw=None if tool is None else any(w in tool.lower() for w in DRAW_WORDS))
            paint_win[0] = root
            g = colors_group(root)
            if g:
                PAINT["color"] = color1(g) or PAINT["color"]
        except Exception:
            PAINT.update(tool=None, draw=None)   # unreadable this time: Draw mode decides


def start_space_click():
    """Start the any-window SPACE hook. None if pynput isn't there (then
    SPACE only works while the AirDraw window is in front)."""
    threading.Thread(target=_space_worker, name="space-click", daemon=True).start()
    threading.Thread(target=_paint_watch, name="paint-tool", daemon=True).start()
    threading.Thread(target=_voice_worker, name="voice", daemon=True).start()
    if _kb is None:
        return None
    holder = {}

    def filt(msg, data):
        vk = data.vkCode
        mvk, tvk = ord(S["mag_key"]), ord(S["voice_key"])
        if data.flags & 0x10:
            return True                                  # a made-up key
        down = msg in (0x0100, 0x0104)                   # WM_KEYDOWN, WM_SYSKEYDOWN
        if TEACH["i"] is not None and vk in (0x0D, 0x09, 0x1B):    # Enter, Tab, Esc
            if down:
                teach_event(vk)
            holder["l"].suppress_event()
            return True
        if (vk not in (0x20, 0x44, 0x5A, 0x58, mvk, tvk) and vk not in COLOR_KEYS
                and vk not in CUSTOM_KEYS and vk not in FLIP_KEYS and vk != 0x46):  # not ours
            return True
        used = (space_event(down) if vk == 0x20 else d_event(down) if vk == 0x44
                else mag_event(down) if vk == mvk else voice_event(down) if vk == tvk
                else undo_event(down) if vk == 0x5A
                else redo_event(down) if vk == 0x58
                else custom_event(vk, down) if vk in CUSTOM_KEYS
                else flip_event(vk, down) if vk in FLIP_KEYS
                else fit_event(down) if vk == 0x46
                else color_event(vk, down))
        if used:
            holder["l"].suppress_event()                 # Paint doesn't get it
        return True

    try:
        listener = _kb.Listener(win32_event_filter=filt)
        holder["l"] = listener
        listener.daemon = True
        listener.start()
        return listener
    except Exception as e:
        print(f"Could not start the SPACE hook ({e}); "
              f"SPACE only clicks while the AirDraw window is in front.")
        return None


def stop_helpers(wait_s=1.0):
    """AirDraw is closing: tell every helper thread (voice, Paint helper,
    SPACE clicks, magnifier) to stop, wake the ones waiting for a job, and
    give them up to `wait_s` to finish. Any still busy then (e.g. stuck in a
    driver) end with the process."""
    STOP.set()
    VOICE["down"] = False                        # an open mic stops listening
    _space_q.put(None)
    _color_q.put(None)
    for _ in range(VOICE["gen"] + 2):            # one for each voice helper ever started
        _voice_q.put(None)
    until = time.time() + wait_s
    for t in threading.enumerate():
        if t is not threading.current_thread() and t.name in (
                "voice", "space-click", "paint-tool", "magnifier"):
            t.join(max(0.0, until - time.time()))


# -------------------------------------------------------------- helpers -----


def d(a, b):
    return math.hypot(a[0] - b[0], a[1] - b[1])


def d3(a, b):
    return math.sqrt((a[0] - b[0]) ** 2 + (a[1] - b[1]) ** 2 + (a[2] - b[2]) ** 2)


def clamp(v, lo, hi):
    return lo if v < lo else hi if v > hi else v


class OneEuro:
    """Smooths hard when your hand is nearly still, gets out of the way when
    you move fast. The standard fix for pointer jitter."""

    def __init__(self, cutoff, beta):
        self.cutoff, self.beta = cutoff, beta
        self.x = None
        self.dx = 0.0
        self.t = None

    def reset(self, x=None):
        self.x = x
        self.dx = 0.0
        self.t = None

    def __call__(self, x, t, scale=1.0):
        if self.x is None or self.t is None:
            self.x, self.t = x, t
            return x
        dt = max(t - self.t, 1e-3)
        self.t = t
        a_d = 1 / (1 + (1 / (2 * math.pi)) / dt)
        self.dx = a_d * ((x - self.x) / dt) + (1 - a_d) * self.dx
        c = max(self.cutoff * scale + self.beta * abs(self.dx), 0.05)
        a = 1 / (1 + (1 / (2 * math.pi * c)) / dt)
        self.x = a * x + (1 - a) * self.x
        return self.x


# -------------------------------------------------------------- cameras -----
# OpenCV numbers cameras 0, 1, 2... but can't say which is which. Windows'
# DirectShow lists the cameras in that same order WITH their names, so we ask
# it for the names and use them to find Camo (or any camera that isn't the
# laptop's own).

CAM_SCAN = range(10)           # indexes tried at startup, 0-9
CAM = {"live": 0,              # the camera in use right now
       "reopen": False,        # R / the Reconnect button: reopen the camera in use
       "stalled": False,       # no picture for CAM_STALL_S: retrying
       "want": None,           # slider moved: switch to this one
       "names": [],            # DirectShow names, same order as the indexes
       "opened": [],           # indexes that opened at startup
       "note": ""}             # plain-words status for the settings panel
BUILT_IN_WORDS = ("integrated", "built-in", "builtin", "internal", "truevision", "true vision",
                  "wide vision", "hp hd camera", "facetime", "front", "rear", "ir camera")


class GUID(ctypes.Structure):
    _fields_ = [("a", ctypes.c_ulong), ("b", ctypes.c_ushort),
                ("c", ctypes.c_ushort), ("d", ctypes.c_ubyte * 8)]

    def __init__(self, text):
        super().__init__()
        ctypes.oledll.ole32.CLSIDFromString(ctypes.c_wchar_p(text), ctypes.byref(self))


class VARIANT(ctypes.Structure):
    _fields_ = [("vt", ctypes.c_ushort), ("r1", ctypes.c_ushort),
                ("r2", ctypes.c_ushort), ("r3", ctypes.c_ushort),
                ("val", ctypes.c_void_p), ("pad", ctypes.c_void_p)]


_VP, _UL = ctypes.c_void_p, ctypes.c_ulong


def _com(obj, index, argtypes=(), *args):
    """Call method number `index` of a COM object; returns the HRESULT."""
    vtbl = ctypes.cast(obj, ctypes.POINTER(ctypes.POINTER(_VP))).contents
    fn = ctypes.WINFUNCTYPE(ctypes.c_long, _VP, *argtypes)(vtbl[index])
    return fn(obj, *args)


def camera_names():
    """The cameras' names, in OpenCV's DirectShow order. [] if Windows won't say."""
    names = []
    try:
        ctypes.windll.ole32.CoInitialize(None)       # already on = fine
        dev_enum = ctypes.c_void_p()
        hr = ctypes.windll.ole32.CoCreateInstance(
            ctypes.byref(GUID("{62BE5D10-60EB-11d0-BD3B-00A0C911CE86}")), None, 1,
            ctypes.byref(GUID("{29840822-5B84-11D0-BD3B-00A0C911CE86}")), ctypes.byref(dev_enum))
        if hr != 0:
            return names
        monikers = ctypes.c_void_p()
        # ICreateDevEnum::CreateClassEnumerator(video input category)
        hr = _com(dev_enum, 3, (_VP, _VP, _UL),
                  ctypes.byref(GUID("{860BB310-5D01-11d0-BD3B-00A0C911CE86}")),
                  ctypes.byref(monikers), 0)
        if hr == 0 and monikers:
            iid_bag = GUID("{55272A00-42CB-11CE-8135-00AA004BB851}")
            while True:
                mon = ctypes.c_void_p()
                got = _UL()
                # IEnumMoniker::Next
                if _com(monikers, 3, (_UL, _VP, _VP), 1, ctypes.byref(mon),
                        ctypes.byref(got)) != 0 or not got.value:
                    break
                bag = ctypes.c_void_p()
                name = ""
                # IMoniker::BindToStorage -> IPropertyBag
                if _com(mon, 9, (_VP, _VP, _VP, _VP), None, None, ctypes.byref(iid_bag),
                        ctypes.byref(bag)) == 0 and bag:
                    var = VARIANT()
                    # IPropertyBag::Read("FriendlyName")
                    if _com(bag, 3, (ctypes.c_wchar_p, _VP, _VP), "FriendlyName",
                            ctypes.byref(var), None) == 0 and var.vt == 8 and var.val:   # VT_BSTR
                        name = ctypes.wstring_at(var.val)
                    ctypes.windll.oleaut32.VariantClear(ctypes.byref(var))
                    _com(bag, 2)                 # Release
                _com(mon, 2)
                names.append(name)
            _com(monikers, 2)
        _com(dev_enum, 2)
    except Exception as e:
        print(f"(Could not read camera names: {e})")
    return names


def cam_name(i):
    n = CAM["names"][i] if i < len(CAM["names"]) else ""
    return n or "unknown name"


def pick_auto_camera(opened):
    """Camo if it's there, else the first camera that isn't the laptop's own,
    else 0 (or whatever opened)."""
    names = CAM["names"]
    for i in opened:
        if i < len(names) and "camo" in names[i].lower():
            return i
    for i in opened:
        if i < len(names) and names[i] and \
                not any(w in names[i].lower() for w in BUILT_IN_WORDS):
            return i
    if not names:                       # no names at all: 0 is usually the laptop's
        for i in opened:
            if i != 0:
                return i
    return 0 if 0 in opened or not opened else opened[0]


# A camera can stop answering without an error (Camo's phone disconnects, the
# laptop sleeps, another app grabs it): DirectShow then waits forever inside
# opening or reading it. That used to freeze AirDraw before its window ever
# appeared - an invisible copy that also blocked every new start. So opening
# and reading happen on a helper thread with a time limit; a camera that
# doesn't answer in time counts as "no picture", and the window keeps working
# (NO CAMERA - retrying, R = reconnect, or pick another camera).
CAM_OPEN_TIMEOUT_S = 20.0    # opening takes 1-8 s (the HP camera ~7 s)
CAM_READ_TIMEOUT_S = 1.5     # a frame normally arrives in ~0.03 s


def _in_thread(fn, timeout, late=None):
    """Run fn() on a helper thread. (True, result) if it finished within
    timeout, else (False, None) - and late(result) runs whenever it does."""
    box, done = [], threading.Event()

    def run():
        try:
            box.append(fn())
        except Exception:
            box.append(None)
        done.set()
        if late is not None and box[0] is not None and timed_out[0]:
            late(box[0])

    timed_out = [False]
    threading.Thread(target=run, daemon=True).start()
    if done.wait(timeout):
        return True, box[0]
    timed_out[0] = True
    if done.is_set() and late is not None and box[0] is not None:
        late(box[0])                    # finished just as we gave up
    return False, None


def _raw_open(i):
    """cv2.VideoCapture(i) with DirectShow, or None if it won't open / hangs."""
    ok, c = _in_thread(lambda: cv2.VideoCapture(i, cv2.CAP_DSHOW), CAM_OPEN_TIMEOUT_S,
                       late=lambda c: c.release())
    if not ok:
        print(f"  camera {i}: didn't answer within {CAM_OPEN_TIMEOUT_S:.0f} s - skipped")
    return c


class TimedCapture:
    """The open camera, with read() that gives up after CAM_READ_TIMEOUT_S
    instead of hanging. While a stuck read is still waiting, read() returns
    no picture at once; release() lets the stuck read finish first."""

    def __init__(self, c):
        self.c = c
        self.busy = threading.Lock()    # held while a read is running
        self.stuck = False
        self.dropped = False

    def read(self):
        if self.dropped or not self.busy.acquire(blocking=False):
            return False, None          # last read still stuck
        def go():
            try:
                return self.c.read()
            finally:
                self.busy.release()
                if self.dropped:        # released while stuck: finish now
                    self.c.release()
        ok, res = _in_thread(go, CAM_READ_TIMEOUT_S)
        if not ok:
            if not self.stuck:
                print(f"Camera stopped answering (no picture for {CAM_READ_TIMEOUT_S} s)")
            self.stuck = True
            return False, None
        self.stuck = False
        return res if res is not None else (False, None)

    def release(self):
        if self.dropped:
            return
        self.dropped = True
        if self.busy.acquire(blocking=False):   # no read running: release now
            self.busy.release()
            self.c.release()
        # else the stuck read releases it when (if ever) it returns


def scan_cameras():
    CAM["names"] = camera_names()
    opened = []
    print("Looking for cameras 0-9...")
    for i in CAM_SCAN:
        c = _raw_open(i)
        if c is None:
            continue
        if c.isOpened():
            opened.append(i)
            print(f"  camera {i}: opens  ({cam_name(i)})")
        c.release()
    if not opened:
        print("  none opened")
    CAM["opened"] = opened
    return opened


def open_camera(i):
    """Open camera i with DirectShow at 640x480, 30 fps. None if it won't open."""
    c = _raw_open(i)                    # DirectShow, with a time limit
    if c is None:
        return None
    if c.isOpened():
        c.set(cv2.CAP_PROP_FRAME_WIDTH, CAM_W)
        c.set(cv2.CAP_PROP_FRAME_HEIGHT, CAM_H)
        c.set(cv2.CAP_PROP_FPS, MAX_FPS)
        c.set(cv2.CAP_PROP_BUFFERSIZE, 1)
        print(f"Camera {i} ({cam_name(i)}): {int(c.get(cv2.CAP_PROP_FRAME_WIDTH))}x"
              f"{int(c.get(cv2.CAP_PROP_FRAME_HEIGHT))}, capped at {MAX_FPS} fps")
        return TimedCapture(c)
    c.release()
    return None


def switch_camera(cap, i):
    """Swap to camera i. The old camera is fully released first, so only one
    camera is ever open. Returns the capture to use (the old camera reopened
    if i won't open; None if neither does - the frame loop keeps retrying)."""
    if cap is not None:
        cap.release()
    new = open_camera(i)
    if new is None:
        print(f"Camera {i} didn't open - going back to camera {CAM['live']}.")
        CAM["note"] = f"camera {i} didn't open"
        return open_camera(CAM["live"])
    CAM["live"] = i
    CAM["note"] = ""
    return new


def get_model():
    path = os.path.join(HERE, MODEL_NAME)
    if os.path.exists(path) and os.path.getsize(path) > 100_000:
        return path
    print("Downloading hand model (~7 MB), one time only...")
    urllib.request.urlretrieve(MODEL_URL, path + ".part")
    os.replace(path + ".part", path)
    print("done.\n")
    return path


def catmull(a, b, c, dd, t):
    t2, t3 = t * t, t * t * t
    x = 0.5 * ((2 * b[0]) + (-a[0] + c[0]) * t +
               (2 * a[0] - 5 * b[0] + 4 * c[0] - dd[0]) * t2 +
               (-a[0] + 3 * b[0] - 3 * c[0] + dd[0]) * t3)
    y = 0.5 * ((2 * b[1]) + (-a[1] + c[1]) * t +
               (2 * a[1] - 5 * b[1] + 4 * c[1] - dd[1]) * t2 +
               (-a[1] + 3 * b[1] - 3 * c[1] + dd[1]) * t3)
    return x, y


# ------------------------------------------------------ settings window -----
# OpenCV sliders only take whole numbers, so each one converts to and from the
# real setting. Every frame the sliders and the settings are synced both ways,
# so F8 and the keyboard keys move the matching slider too.


def _set(k, v):
    S[k] = v
    if k != "armed":
        changed()


def _set_key(k, v):
    """Magnifier / voice key: picking the other one's key swaps them."""
    other = "voice_key" if k == "mag_key" else "mag_key"
    if S[other] == v:
        S[other] = S[k]
    _set(k, v)


SLIDERS = [
    # label,            low, high, setting -> slider,                          slider -> setting
    ("Armed (F8)",        0,   1, lambda: int(S["armed"]),                    lambda v: _set("armed", bool(v))),
    ("Hand: 0 L  1 R",    0,   1, lambda: int(S["hand"] == "Right"),          lambda v: _set("hand", "Right" if v else "Left")),
    ("Camera flip L/R",  0,   1, lambda: int(S["invert"]),                   lambda v: _set("invert", bool(v))),
    ("Camera flip U/D",  0,   1, lambda: int(S["flip_ud"]),                  lambda v: _set("flip_ud", bool(v))),
    ("Smoothing",         0, 100, lambda: int(round((3.0 - S["cutoff"]) / 2.85 * 100)),
                                  lambda v: _set("cutoff", round(3.0 - v / 100 * 2.85, 3))),
    ("Zone size %",      40, 100, lambda: int(round((1 - 2 * S["margin"]) * 100)),
                                  lambda v: _set("margin", round((1 - v / 100) / 2, 3))),
    # The zone may move partly past the camera picture's edge on purpose, so
    # you can put it where your arm is comfortable.
    ("Zone left/right",  -50,  50, lambda: int(round(S["shift_x"] * 100)),     lambda v: _set("shift_x", v / 100)),
    ("Zone up/down",     -50,  50, lambda: int(round(S["shift_y"] * 100)),     lambda v: _set("shift_y", v / 100)),
    ("Fingers up x100", 100, 150, lambda: int(round(S["up_ratio"] * 100)),    lambda v: _set("up_ratio", v / 100)),
    ("Precision",         0,   1, lambda: int(S["precision"]),                lambda v: _set("precision", bool(v))),
    ("Precision speed %", 5, 100, lambda: int(S["prec_pct"]),                 lambda v: _set("prec_pct", int(v))),
    ("Accel (0 off)",     0, 100, lambda: int(S["accel"]),                    lambda v: _set("accel", int(v))),
    ("Max speed %",     100, 400, lambda: int(S["max_speed"]),                lambda v: _set("max_speed", int(v))),
    ("Stroke px (0 off)", 0,  40, lambda: int(S["stroke_px"]),                lambda v: _set("stroke_px", int(v))),
    ("Clutch (fist)",     0,   1, lambda: int(S["clutch"]),                   lambda v: _set("clutch", bool(v))),
    ("Tilt assist",       0,   1, lambda: int(S["tilt"]),                     lambda v: _set("tilt", bool(v))),
    ("Tilt strength",     0, 400, lambda: int(S["tilt_px"]),                  lambda v: _set("tilt_px", int(v))),
    ("Tilt dead zone",    0,  45, lambda: int(S["tilt_dz"]),                  lambda v: _set("tilt_dz", int(v))),
    ("Clutch settle ms",  0, 500, lambda: int(S["settle_ms"]),                lambda v: _set("settle_ms", int(v))),
    ("Magnifier key",     0, len(MAG_KEYS) - 1, lambda: MAG_KEYS.index(S["mag_key"]),         lambda v: _set_key("mag_key", MAG_KEYS[int(v)])),
    ("Voice key",         0, len(MAG_KEYS) - 1, lambda: MAG_KEYS.index(S["voice_key"]),       lambda v: _set_key("voice_key", MAG_KEYS[int(v)])),
    ("Zoom",              2,  16, lambda: int(S["mag_zoom"]),                 lambda v: _set("mag_zoom", int(v))),
    ("Magnifier size",   80, 320, lambda: int(S["mag_size"]),                 lambda v: _set("mag_size", int(v))),
    ("Magnifier position", 0, 1, lambda: int(S["mag_dock"]),                  lambda v: _set("mag_dock", bool(v))),
    ("Magnifier X offset", -1500, 1500, lambda: int(S["mag_dx"]),             lambda v: _set("mag_dx", int(v))),
    ("Magnifier Y offset", -1000, 1000, lambda: int(S["mag_dy"]),             lambda v: _set("mag_dy", int(v))),
    ("Twist click",       0,   1, lambda: int(S["twist"]),                    lambda v: _set("twist", bool(v))),
    ("Twist angle",      30,  85, lambda: int(S["twist_angle"]),              lambda v: _set("twist_angle", int(v))),
    ("Twist settle ms",   0, 500, lambda: int(S["twist_settle_ms"]),          lambda v: _set("twist_settle_ms", int(v))),
    ("Draw mode (D)",     0,   1, lambda: int(S["draw_mode"]),                lambda v: _set("draw_mode", bool(v))),
    ("Axis lock (L)",     0,   1, lambda: int(S["axis_lock"]),                lambda v: _set("axis_lock", bool(v))),
    ("Lock threshold px", 2,  40, lambda: int(S["lock_px"]),                  lambda v: _set("lock_px", int(v))),
    ("Axis pause ms",    50, 1000, lambda: int(S["axis_pause_ms"]),           lambda v: _set("axis_pause_ms", int(v))),
    ("Depth steady",      0,   1, lambda: int(S["depth_steady"]),             lambda v: _set("depth_steady", bool(v))),
    ("Real mouse wins",   0,   1, lambda: int(S["mouse_wins"]),               lambda v: _set("mouse_wins", bool(v))),
    ("Mouse wait ms",   200, 3000, lambda: int(S["mouse_wait_ms"]),           lambda v: _set("mouse_wait_ms", int(v))),
    # Camera: shows the one in use; picking one switches live and saves the choice.
    ("Camera",            0,   9, lambda: CAM["want"] if CAM["want"] is not None else CAM["live"],
                                  lambda v: pick_camera(int(v))),
]


def pick_camera(i):
    """Slider moved: remember the choice and ask the main loop to switch."""
    CAM["want"] = i
    _set("camera", i)


# ------------------------------------------------------------ the window -----
# One window: the camera picture on the left, the settings on the right. A
# drop-down at the top of the settings picks a page, and only that page's
# settings show, so nothing ends up off the bottom of the screen. Hand, Tap
# spot and Camera are drop-downs; on/off settings are tick boxes; numbers are
# sliders. It reads and writes the same settings (S) as everything else, so
# F8 and the keys show up here too.
# The frame loop (frame_loop below) runs inside this window: Tkinter's after()
# asks it for the next frame, so there is only one loop and one window.

SECTIONS = [
    ("Basics", ["Armed (F8)", "Hand: 0 L  1 R", "Camera flip L/R", "Camera flip U/D", "Camera",
                "Clutch (fist)", "Clutch settle ms", "Fingers up x100", "Draw mode (D)",
                "Twist click", "Twist angle", "Twist settle ms",
                "Real mouse wins", "Mouse wait ms"]),
    ("Movement", ["Smoothing", "Precision", "Precision speed %", "Accel (0 off)",
                  "Max speed %", "Stroke px (0 off)",
                  "Axis lock (L)", "Lock threshold px", "Axis pause ms", "Depth steady",
                  "Tilt assist", "Tilt strength", "Tilt dead zone"]),
    ("Zone", ["Zone size %", "Zone left/right", "Zone up/down"]),
    ("Magnifier", ["Magnifier key", "Zoom", "Magnifier position", "Magnifier X offset",
                   "Magnifier Y offset", "Magnifier size"]),
    ("Voice", ["Voice key"]),
]
TK_NAMES = {"Hand: 0 L  1 R": "Hand", "Camera flip L/R": "Camera flip left/right",
            "Camera flip U/D": "Camera flip up/down",
            "Fingers up x100": "Finger straightness (x100)",
            "Stroke px (0 off)": "Stroke px (0 = off)",
            "Magnifier size": "Magnifier size (follow mode)"}


def _camera_choices():
    """Always offers 0 (webcam) and 1 (Camo), plus any other camera found;
    the one in use is marked ACTIVE."""
    idx = sorted(set(CAM["opened"]) | set(range(len(CAM["names"]))) | {0, 1, CAM["live"]})
    out = []
    for i in idx:
        if not 0 <= i <= 9:
            continue
        name = cam_name(i)
        if name == "unknown name":
            name = {0: "webcam", 1: "Camo"}.get(i, name)
        out.append((f"{i}: {name}" + ("  - ACTIVE" if i == CAM["live"] else
                                      "" if i in CAM["opened"] else "  (not found at start)"), i))
    return out


TK_CHOICES = {
    "Hand: 0 L  1 R": lambda: [("Left hand", 0), ("Right hand", 1)],
    "Camera": _camera_choices,
    "Magnifier key": lambda: [(f"{k}" + ("  (default)" if k == "M" else ""), i) for i, k in enumerate(MAG_KEYS)],
    "Magnifier position": lambda: [("Docked in Paint's bottom-right corner (default)", 1),
                                   ("Follow the cursor", 0)],
    "Voice key": lambda: [(f"{k}" + ("  (default)" if k == "T" else ""), i) for i, k in enumerate(MAG_KEYS)],
}

KEYS = deque()          # keys pressed in the window, read by the frame loop
QUIT = [False]          # the window was closed: the frame loop stops


class SettingsPanel:
    def __init__(self, root, parent):
        self.root = root
        self.status = tk.StringVar()
        tk.Label(parent, textvariable=self.status, justify="left", anchor="w",
                 font=("Segoe UI", 9), fg="#444").pack(fill="x", pady=(8, 4))

        top = tk.Frame(parent)
        top.pack(fill="x", pady=4)
        tk.Label(top, text="Settings page:", font=("Segoe UI", 10, "bold")).pack(side="left")
        self.page = ttk.Combobox(top, state="readonly", width=18,
                                 values=[name for name, _ in SECTIONS])
        self.page.pack(side="left", padx=8)
        self.page.bind("<<ComboboxSelected>>", lambda e: self.show(self.page.get()))
        tk.Button(top, text="Reconnect camera (R)", takefocus=0,
                  command=lambda: CAM.update(reopen=True)).pack(side="left", padx=4)

        by_name = {s[0]: s for s in SLIDERS}
        self.rows = []      # (kind, slider entry, widget var, combobox / None)
        self.frames = {}
        for section, labels in SECTIONS:
            fr = tk.Frame(parent)
            self.frames[section] = fr
            for r, label in enumerate(labels):
                entry = by_name[label]
                name, lo, hi, get, put = entry
                tk.Label(fr, text=TK_NAMES.get(name, name), anchor="w", width=24).grid(
                    row=r, column=0, sticky="w", padx=(0, 8), pady=3)
                if name in TK_CHOICES:
                    var = tk.StringVar()
                    cb = ttk.Combobox(fr, textvariable=var, state="readonly", width=34)
                    cb.grid(row=r, column=1, sticky="w")
                    cb.bind("<<ComboboxSelected>>",
                            lambda e, n=name, v=var, p=put, g=get: self.choose(n, v, p, g))
                    self.rows.append(("choice", entry, var, cb))
                elif lo == 0 and hi == 1:
                    var = tk.IntVar(value=get())
                    # takefocus off: SPACE stays the click, it doesn't tick boxes
                    tk.Checkbutton(fr, variable=var, takefocus=0,
                                   command=lambda v=var, p=put, g=get: (
                                       p(v.get()) if v.get() != g() else None)
                                   ).grid(row=r, column=1, sticky="w")
                    self.rows.append(("tick", entry, var, None))
                else:
                    var = tk.IntVar(value=clamp(get(), lo, hi))
                    tk.Scale(fr, from_=lo, to=hi, orient="horizontal", length=260,
                             variable=var, showvalue=True, takefocus=0,
                             command=lambda s, p=put, g=get: (
                                 p(int(float(s))) if int(float(s)) != g() else None)
                             ).grid(row=r, column=1, sticky="w")
                    self.rows.append(("number", entry, var, None))

        # voice page: teach where Paint's tool buttons are
        vf = self.frames["Voice"]
        tk.Button(vf, text="Teach tool spots", takefocus=0, command=teach_start).grid(
            row=1, column=0, sticky="w", pady=(8, 3))
        # ...and where the 10 custom colour slots are (the backup for A / S)
        bf = tk.Frame(vf)
        bf.grid(row=1, column=1, sticky="w", pady=(8, 3))
        tk.Button(bf, text="Teach colour slots", takefocus=0,
                  command=lambda: teach_start(CUSTOM_SPOTS)).pack(side="left")
        # voice stuck? start it afresh without restarting AirDraw
        tk.Button(bf, text="Refresh voice", takefocus=0, command=voice_refresh).pack(
            side="left", padx=(8, 0))
        self.spots = tk.StringVar()
        tk.Label(vf, textvariable=self.spots, justify="left", anchor="w", wraplength=420,
                 fg="#444").grid(row=2, column=0, columnspan=2, sticky="w")

        tk.Label(parent, text="Saved automatically to airdraw_settings.json",
                 font=("Segoe UI", 8), fg="#777").pack(side="bottom", anchor="w", pady=(4, 8))
        self.current = None
        self.page.set(SECTIONS[0][0])
        self.show(SECTIONS[0][0])
        self.poll()

    def show(self, section):
        if self.current is not None:
            self.frames[self.current].pack_forget()
        self.frames[section].pack(fill="x", padx=10, pady=(4, 6))
        self.current = section

    def choose(self, name, var, put, get):
        for text, value in TK_CHOICES[name]():
            if text == var.get():
                if value != get():
                    put(value)
                return

    def poll(self):
        """Every 1/4 s: pick up changes made by F8, the keys or the main loop."""
        try:
            for kind, (name, lo, hi, get, _put), var, cb in self.rows:
                want = get()
                if kind == "choice":
                    opts = TK_CHOICES[name]()
                    texts = [t for t, _ in opts]
                    if list(cb.cget("values")) != texts:
                        cb.configure(values=texts)
                    now_txt = next((t for t, v in opts if v == want), str(want))
                    if var.get() != now_txt:
                        var.set(now_txt)
                else:
                    want = clamp(want, lo, hi)
                    if var.get() != want:
                        var.set(want)
            missing = [t for t in TOOL_SPOTS if t not in SPOTS]
            lst = TEACH["list"] or TOOL_SPOTS
            self.spots.set(
                (f"TEACHING: hover over {lst[TEACH['i']].upper()} in Paint and press Enter "
                 f"(Tab = skip, Esc = stop)" if TEACH["i"] is not None else
                 "Voice asks Paint for each button by name - no teaching needed. Tool spots "
                 "are only the backup (Paint maximized, click Teach tool spots, hover each "
                 "button, press Enter). Teach colour slots does the same for the 10 custom "
                 "colour slots (A / S), left to right - also only a backup, and they're "
                 "saved by themselves whenever Paint can be read.")
                + f"\nTool spots saved: {spots_saved(TOOL_SPOTS)} of {len(TOOL_SPOTS)}"
                + (f" - missing: {', '.join(missing)}" if missing else "")
                + f"\nColour slots saved: {spots_saved(CUSTOM_SPOTS)} of {len(CUSTOM_SPOTS)}"
                + f"\nVoice: {VOICE['state']}")
            self.status.set("\n".join(t for t, _ in panel_lines()[:2]
                                      + [(f"Axis lock: {'ON' if S['axis_lock'] else 'OFF'} (L)", None)]
                                      + [l for l in panel_lines() if l[0].startswith("Camera")]))
        except Exception as e:          # never let one bad read kill the window
            print(f"(settings window: {e})")
        self.root.after(250, self.poll)


# ------------------------------------------------------------ magnifier -----
# A small always-on-top window beside the cursor showing the pixels around it
# zoomed in: sharp square pixels (no smoothing), a thin grid, and a crosshair
# on the exact pixel under the cursor, with its colour and position. It's
# see-through to the mouse (it never takes a click) and sits off to the side,
# so it never covers where you paint. Only a few hundred pixels are copied
# each time, so it's light. Windows leaves "layered" windows (this one, the
# wand overlay) and the pointer out of the copy, so it never shows itself.
# Copying from the screen waits for Windows' next screen refresh (~15 ms),
# so a helper thread does the copying and zooming; the window only pastes
# the finished picture, and the camera loop never waits for it.

_g32, _u32 = ctypes.WinDLL("gdi32"), ctypes.WinDLL("user32")     # own copies: own argtypes
_g32.CreateCompatibleDC.restype = _u32.GetDC.restype = wintypes.HDC
_g32.CreateCompatibleBitmap.restype = _g32.SelectObject.restype = wintypes.HANDLE
_g32.CreateCompatibleDC.argtypes = [wintypes.HDC]
_g32.CreateCompatibleBitmap.argtypes = [wintypes.HDC, ctypes.c_int, ctypes.c_int]
_g32.SelectObject.argtypes = [wintypes.HDC, wintypes.HANDLE]
_g32.DeleteObject.argtypes = [wintypes.HANDLE]
_g32.DeleteDC.argtypes = [wintypes.HDC]
_g32.BitBlt.argtypes = [wintypes.HDC, ctypes.c_int, ctypes.c_int, ctypes.c_int, ctypes.c_int,
                        wintypes.HDC, ctypes.c_int, ctypes.c_int, wintypes.DWORD]
_g32.GetDIBits.argtypes = [wintypes.HDC, wintypes.HANDLE, wintypes.UINT, wintypes.UINT,
                           ctypes.c_void_p, ctypes.c_void_p, wintypes.UINT]
_g32.GetPixel.argtypes = [wintypes.HDC, ctypes.c_int, ctypes.c_int]
_g32.GetPixel.restype = wintypes.DWORD
_u32.GetDC.argtypes = [wintypes.HWND]
_u32.ReleaseDC.argtypes = [wintypes.HWND, wintypes.HDC]
_u32.GetParent.argtypes = [wintypes.HWND]
_u32.GetParent.restype = wintypes.HWND
_u32.GetWindowLongW.argtypes = [wintypes.HWND, ctypes.c_int]
_u32.SetWindowLongW.argtypes = [wintypes.HWND, ctypes.c_int, ctypes.c_long]
_u32.SetLayeredWindowAttributes.argtypes = [wintypes.HWND, wintypes.DWORD, ctypes.c_ubyte, wintypes.DWORD]
_u32.SetWindowPos.argtypes = [wintypes.HWND, wintypes.HWND, ctypes.c_int, ctypes.c_int,
                              ctypes.c_int, ctypes.c_int, wintypes.UINT]
MAG_GAP = 36           # px between the cursor and the magnifier window (follow mode)
MAG_FPS = MAX_FPS      # magnifier pictures a second: 30, matching the camera
# docked: the size of a Windows notification, just left of where they pop up
# (all in 100%-scale px; multiplied by the display scale)
DOCK_W, DOCK_H = 360, 120
TOAST_W, TOAST_EDGE = 364, 16    # a notification's width, and its gap from the screen's right edge
DOCK_GAP = 12                    # between the magnifier and the notifications
# docked magnifier: its real size on the screen, in inches (as you asked:
# 1 5/16" wide, 1 9/16" high), and its gap from the corner of Paint's canvas
DOCK_IN_W, DOCK_IN_H = 1 + 5 / 16, 1 + 9 / 16
DOCK_MARGIN = 6


_grab = {}             # the copy's buffers, made once per size and reused


def grab_pixels(x0, y0, n, m=None):
    """The n wide x m tall (m = n if left out) screen pixels whose top-left is
    (x0, y0), as a PIL image."""
    m = n if m is None else m
    g = _grab.get((n, m))
    if g is None:
        for old in _grab.values():                                  # size changed: free the old one
            _g32.SelectObject(old[1], old[3])
            _g32.DeleteObject(old[2])
            _g32.DeleteDC(old[1])
            _u32.ReleaseDC(None, old[0])
        _grab.clear()
        sdc = _u32.GetDC(None)
        mdc = _g32.CreateCompatibleDC(sdc)
        bmp = _g32.CreateCompatibleBitmap(sdc, n, m)
        old = _g32.SelectObject(mdc, bmp)
        # BITMAPINFOHEADER: 32-bit, top row first
        bih = (ctypes.c_uint32 * 10)(40, n, (-m) & 0xFFFFFFFF, 1 | (32 << 16), 0, 0, 0, 0, 0, 0)
        g = _grab[(n, m)] = (sdc, mdc, bmp, old, bih, ctypes.create_string_buffer(n * m * 4))
    sdc, mdc, bmp, _old, bih, buf = g
    _g32.BitBlt(mdc, 0, 0, n, m, sdc, x0, y0, 0x00CC0020)          # SRCCOPY (no layered windows)
    _g32.GetDIBits(mdc, bmp, 0, m, buf, bih, 0)
    return Image.frombuffer("RGB", (n, m), buf.raw, "raw", "BGRX", 0, 1)


_taskbar = [0.0, None]           # (when read, its top edge or None)


def taskbar_top():
    """Where the taskbar's top edge is when it's along the bottom, even when
    it auto-hides (then the work area runs to the screen's edge, but the
    taskbar still pops up over it). None if it's on another edge. Read once
    a second."""
    if time.time() - _taskbar[0] > 1.0:
        top = None
        try:
            sh = ctypes.windll.shell32
            sh.SHAppBarMessage.restype = ctypes.c_size_t
            abd = APPBARDATA(cbSize=ctypes.sizeof(APPBARDATA))
            if sh.SHAppBarMessage(5, ctypes.byref(abd)) and abd.uEdge == 3:   # ABM_GETTASKBARPOS, bottom
                ht = abd.rc.bottom - abd.rc.top
                top = SCREEN_H - ht if ht > 0 else None   # its shown spot, even while it's hidden
        except Exception:
            pass
        _taskbar[:] = [time.time(), top]
    return _taskbar[1]


def display_scale():
    try:
        return max(1.0, user32.GetDpiForSystem() / 96)
    except Exception:
        return 1.0


_ppi = [None]


def screen_ppi():
    """Screen pixels per real inch, from the screen's size in mm (Windows
    reads it from the monitor). Falls back to Windows' scaling if it can't."""
    if _ppi[0] is None:
        ppi = 96 * display_scale()
        try:
            g, dc = ctypes.windll.gdi32, user32.GetDC(None)
            mm, px = g.GetDeviceCaps(dc, 4), g.GetDeviceCaps(dc, 8)     # HORZSIZE, HORZRES
            user32.ReleaseDC(None, dc)
            if 150 <= mm <= 1500 and px > 0:                          # a believable screen width
                ppi = px / (mm / 25.4)
        except Exception:
            pass
        _ppi[0] = ppi
    return _ppi[0]


def dock_spot():
    """(window) The docked magnifier's size and top-left: DOCK_IN_W x DOCK_IN_H
    real inches, in the bottom-right corner of Paint's canvas area (inside
    the scroll bars). If Paint isn't on screen: the screen's bottom-right
    corner, just above the taskbar."""
    ppi = screen_ppi()
    ww, wh = round(DOCK_IN_W * ppi), round(DOCK_IN_H * ppi)
    gap = round(DOCK_MARGIN * display_scale())
    view = PAINT.get("view")
    if view:
        right, bottom = view[2], view[3]
    else:
        right, bottom = WORK[2], min(WORK[3], taskbar_top() or WORK[3])
    ox = right - gap - ww + S["mag_dx"]
    oy = bottom - gap - wh + S["mag_dy"]
    ox = int(clamp(ox, VX, VX + VW - ww))      # never off the screen, however it's nudged
    oy = int(clamp(oy, VY, VY + VH - wh))
    return ww, wh, ox, oy


def make_overlay(w):
    """Make Tk window `w` a see-through-to-the-mouse, never-focused, always-on-top
    overlay (like the magnifier). Returns its Windows handle."""
    w.overrideredirect(True)
    w.attributes("-topmost", True)
    w.update_idletasks()
    hwnd = _u32.GetParent(w.winfo_id()) or w.winfo_id()
    ex = _u32.GetWindowLongW(hwnd, -20)
    _u32.SetWindowLongW(hwnd, -20, ex | 0x80000 | 0x20 | 0x08000000 | 0x80 | 0x8)
    _u32.SetLayeredWindowAttributes(hwnd, 0, 255, 2)
    return hwnd


class CustomPalette:
    """A / S: a small strip of your 10 custom colours, the current one
    highlighted, for a few seconds after each press. It sits bottom-right,
    just above where the docked magnifier goes, and never takes a click."""
    CELL, GAP, PAD = 24, 5, 8           # 100%-scale px

    def __init__(self, root):
        self.root = root
        self.win = None
        self.drawn = None

    def _make(self):
        w = tk.Toplevel(self.root)
        w.configure(bg="#202020")
        self.cv = tk.Canvas(w, bg="#202020", highlightthickness=0, bd=0)
        self.cv.pack()
        make_overlay(w)
        w.withdraw()
        self.win = w

    def tick(self):
        try:
            show = S["armed"] and time.time() - CUSTOM["at"] < CUSTOM_SHOW_S
            if show:
                if self.win is None:
                    self._make()
                self._draw()
                if self.win.state() == "withdrawn":
                    self.win.deiconify()
            elif self.win is not None and self.win.state() != "withdrawn":
                self.win.withdraw()
        except Exception as e:                     # never let it break the window
            print(f"(custom palette: {e})")
        self.root.after(50, self.tick)

    def _draw(self):
        sc = display_scale()
        cell, gap, pad = (round(v * sc) for v in (self.CELL, self.GAP, self.PAD))
        state = (CUSTOM["i"], tuple(CUSTOM["colors"]), CUSTOM["note"], sc,
                 S["mag_dx"], S["mag_dy"], WORK[2], WORK[3])
        if state == self.drawn:
            return
        self.drawn = state
        title_h = round(18 * sc)
        num_h = round(14 * sc)
        note_h = round(16 * sc) if CUSTOM["note"] else 0
        ww = pad * 2 + cell * 10 + gap * 9
        wh = pad * 2 + title_h + cell + num_h + note_h
        cv = self.cv
        cv.delete("all")
        cv.configure(width=ww, height=wh)
        i = CUSTOM["i"]
        cv.create_text(pad, pad, anchor="nw", fill="#e6e6e6", font=("Segoe UI", 9, "bold"),
                       text=f"Custom colour {i + 1} of 10   (A / S)" if i is not None
                       else "Custom colours   (A / S)")
        top = pad + title_h
        for k, rgb in enumerate(CUSTOM["colors"]):
            x = pad + k * (cell + gap)
            if rgb is None:                       # an empty slot
                cv.create_rectangle(x, top, x + cell, top + cell, outline="#666", dash=(2, 2))
            else:
                cv.create_rectangle(x, top, x + cell, top + cell, outline="#888",
                                    fill="#%02x%02x%02x" % rgb)
            if k == i:                            # where you are: a thick white frame
                cv.create_rectangle(x - 3, top - 3, x + cell + 3, top + cell + 3,
                                    outline="white", width=3)
            cv.create_text(x + cell // 2, top + cell + 3, anchor="n", text=str(k + 1),
                           fill="white" if k == i else "#999",
                           font=("Segoe UI", 8, "bold" if k == i else "normal"))
        if note_h:
            cv.create_text(pad, top + cell + num_h + 2, anchor="nw", fill="#ffa500",
                           font=("Segoe UI", 8), text=CUSTOM["note"], width=ww - pad * 2)
        # bottom-right: right edge lined up with the docked magnifier, just above it
        mw, _mh, mx, my = dock_spot()
        ox = int(clamp(mx + mw - ww, VX, VX + VW - ww))
        oy = int(clamp(my - round(DOCK_GAP * sc) - wh, VY, VY + VH - wh))
        self.win.geometry(f"{ww}x{wh}+{ox}+{oy}")


class Magnifier:
    def __init__(self, root):
        self.root = root
        self.win = None
        self.photo = None
        self.size = None
        self.latest = None          # (picture, x, y, (r, g, b)) from the helper thread
        self.shown = None
        self.grid = None            # (zoom, cols, rows, overlay): the grid + crosshair, drawn once
        self.box = None             # docked: the picture's (width, height), set by the window
        self.docked = None          # how the window is laid out now (True / False / None = not yet)
        threading.Thread(target=self._render_loop, name="magnifier", daemon=True).start()

    def _render_loop(self):
        while not STOP.is_set():
            if not MAG["on"]:
                time.sleep(0.1)
                continue
            t0 = time.time()
            try:
                self.latest = self._render()
            except Exception as e:
                print(f"(magnifier: {e})")
                time.sleep(0.5)
            # MAG_FPS pictures a second - the same as the camera, since the
            # cursor can't move more often than that (the copy waits for the screen)
            time.sleep(max(0.0, 1 / MAG_FPS - (time.time() - t0)))

    def _make(self):
        w = tk.Toplevel(self.root)
        w.overrideredirect(True)                   # no title bar
        w.attributes("-topmost", True)
        self.pic = tk.Label(w, bd=0, bg="black")
        self.pic.pack()
        row = tk.Frame(w, bg="#202020")
        row.pack(fill="x")
        self.row = row
        self.swatch = tk.Label(row, width=2, bd=1, relief="solid")
        self.swatch.pack(side="left", padx=3, pady=2)
        self.info = tk.Label(row, font=("Consolas", 8), bg="#202020", fg="#e6e6e6",
                             justify="left", anchor="w")
        self.info.pack(side="left", fill="x")
        w.configure(bg="black")
        w.update_idletasks()
        hwnd = _u32.GetParent(w.winfo_id()) or w.winfo_id()
        ex = _u32.GetWindowLongW(hwnd, -20)
        # layered + transparent = clicks go straight through; no-activate,
        # tool window = never takes the focus, not on the taskbar
        _u32.SetWindowLongW(hwnd, -20, ex | 0x80000 | 0x20 | 0x08000000 | 0x80 | 0x8)
        _u32.SetLayeredWindowAttributes(hwnd, 0, 255, 2)    # LWA_ALPHA, fully visible
        self.hwnd = hwnd
        self.pos = None
        self.win = w

    def tick(self):
        try:
            if MAG["on"]:
                self.update()
            elif self.win is not None and self.win.state() != "withdrawn":
                self.win.withdraw()
        except Exception as e:                     # never let it break the window
            print(f"(magnifier: {e})")
            MAG["on"] = False
        # every 10 ms while it's on (a new picture shows at once), 10 a second while off
        self.root.after(10 if MAG["on"] else 100, self.tick)

    def _render(self):
        """(helper thread) Copy and zoom the pixels around the cursor."""
        zoom = S["mag_zoom"]
        box = self.box if S["mag_dock"] else None
        if box:                                    # docked: fill the wide notification-sized box
            cols, rows = max(5, box[0] // zoom), max(5, box[1] // zoom)
        else:
            cols = rows = max(5, S["mag_size"] // zoom)
        cols, rows = cols | 1, rows | 1            # odd, so one pixel is exactly in the middle
        if box:                                    # ...but never bigger than the box
            cols -= 2 if cols * zoom > box[0] else 0
            rows -= 2 if rows * zoom > box[1] else 0
        # the cursor's own pixel, read right before the copy, is the middle one
        pt = wintypes.POINT()
        user32.GetCursorPos(ctypes.byref(pt))
        x, y = pt.x, pt.y
        px = grab_pixels(x - cols // 2, y - rows // 2, cols, rows)
        r, g, b = px.getpixel((cols // 2, rows // 2))
        img = px.resize((cols * zoom, rows * zoom), Image.NEAREST)   # sharp square pixels
        if self.grid is None or self.grid[:3] != (zoom, cols, rows):
            self.grid = (zoom, cols, rows, self._overlay(zoom, cols, rows))
        img.paste(self.grid[3], (0, 0), self.grid[3])
        return img, x, y, (r, g, b)

    @staticmethod
    def _overlay(zoom, cols, rows):
        """The grid and crosshair, drawn once on a see-through picture."""
        wd, ht = cols * zoom, rows * zoom
        ov = Image.new("RGBA", (wd, ht), (0, 0, 0, 0))
        dr = ImageDraw.Draw(ov)
        if zoom >= 4:                                         # thin pixel grid
            for i in range(0, wd, zoom):
                dr.line([(i, 0), (i, ht)], fill=(70, 70, 70, 255))
            for i in range(0, ht, zoom):
                dr.line([(0, i), (wd, i)], fill=(70, 70, 70, 255))
        cx, cy = (cols // 2) * zoom, (rows // 2) * zoom       # the middle pixel's top-left
        mx, my = cx + zoom // 2, cy + zoom // 2
        red = (255, 60, 60, 255)
        dr.line([(mx, 0), (mx, cy - 3)], fill=red)            # crosshair, with a gap
        dr.line([(mx, cy + zoom + 2), (mx, ht)], fill=red)    # around the pixel itself
        dr.line([(0, my), (cx - 3, my)], fill=red)
        dr.line([(cx + zoom + 2, my), (wd, my)], fill=red)
        dr.rectangle([cx - 1, cy - 1, cx + zoom, cy + zoom], outline=(255, 255, 255, 255))
        dr.rectangle([cx - 2, cy - 2, cx + zoom + 1, cy + zoom + 1], outline=(0, 0, 0, 255))
        return ov

    def _dock_spot(self):
        return dock_spot()

    def _layout(self):
        """(window) Docked: fixed notification-sized box. Follow: fits the picture."""
        dock = bool(S["mag_dock"])
        if dock:
            ww, wh, ox, oy = self._dock_spot()
            box = (ww, max(20, wh - self.row.winfo_reqheight()))
            if dock != self.docked or box != self.box or (ox, oy) != self.pos:
                self.win.geometry(f"{ww}x{wh}+{ox}+{oy}")
                self.pic.pack_configure(expand=True)
                self.box, self.pos = box, (ox, oy)
        elif dock != self.docked:
            self.win.geometry("")                  # back to fitting the picture
            self.pic.pack_configure(expand=False)
            self.box, self.pos = None, None
        self.docked = dock

    def update(self):
        """(window) Show the newest picture beside the cursor."""
        if self.win is None:
            self._make()
        self._layout()
        got = self.latest
        if got is None or got is self.shown:
            return
        self.shown = got
        img, x, y, (r, g, b) = got
        side = img.size                  # (width, height): the docked one is wide
        if self.photo is None or self.size != side:
            self.photo = ImageTk.PhotoImage(img)
            self.pic.configure(image=self.photo)
            self.size = side
        else:
            self.photo.paste(img)
        hexc = f"#{r:02X}{g:02X}{b:02X}"
        self.swatch.configure(bg=hexc)
        self.info.configure(text=(f"X {x}  Y {y}\n{hexc} {r},{g},{b}" if self.docked else
                                  f"X {x}  Y {y}\nRGB {r},{g},{b}  {hexc}"))
        if self.docked:                            # it stays put: it never follows the cursor
            if self.win.state() == "withdrawn":
                self.win.deiconify()
            return
        # beside the cursor (down-right), flipped near the screen edges, then nudged
        ww, wh = self.win.winfo_reqwidth(), self.win.winfo_reqheight()
        ox, oy = x + MAG_GAP + S["mag_dx"], y + MAG_GAP + S["mag_dy"]
        if ox + ww > VX + VW:
            ox = x - MAG_GAP - ww
        if oy + wh > VY + VH:
            oy = y - MAG_GAP - wh
        if self.win.state() == "withdrawn":
            self.win.geometry(f"+{ox}+{oy}")
            self.win.deiconify()
        elif (ox, oy) != self.pos:
            # moved without waiting for the redraw (Tk's own move waits ~11 ms)
            _u32.SetWindowPos(self.hwnd, None, ox, oy, 0, 0, 0x1 | 0x4 | 0x10 | 0x4000)
        self.pos = (ox, oy)


def tk_key(event):
    """A key pressed in the window -> the same codes cv2.waitKeyEx gave."""
    ks = event.keysym
    if ks == "Escape":
        KEYS.append(27)
    elif ks == "F8":
        KEYS.append(0x770000)
    elif ks == "F9" and _hotkey is None:  # (the any-window F9 already does it otherwise)
        request_log()
    elif ks == "space":
        pass                       # SPACE is the click (space_event), not a key here
    elif event.char and len(event.char) == 1:
        KEYS.append(ord(event.char))


def shift_words():
    """The zone shift in plain words, e.g. 'right 12%, up 5%' or 'centered'."""
    sx, sy = round(S["shift_x"] * 100), round(S["shift_y"] * 100)
    parts = []
    if sx:
        parts.append(f"{'right' if sx > 0 else 'left'} {abs(sx)}%")
    if sy:
        parts.append(f"{'up' if sy > 0 else 'down'} {abs(sy)}%")
    return ", ".join(parts) or "centered"


def shift_short():
    """Short form for the camera window's bottom strip, e.g. '  zone R12 U5'."""
    sx, sy = round(S["shift_x"] * 100), round(S["shift_y"] * 100)
    if not sx and not sy:
        return ""
    return (f"   zone {'R' if sx >= 0 else 'L'}{abs(sx)}"
            f" {'U' if sy >= 0 else 'D'}{abs(sy)}")


def panel_lines():
    """The settings summary as (text, BGR colour) lines, shown as plain text
    at the top of the settings."""
    lines = [
        ("ARMED - your hand moves the mouse" if S["armed"]
         else "DISARMED - press F8 to take control", (90, 220, 90) if S["armed"] else (150, 150, 150)),
        (f"Hand: {S['hand']}  (other hand ignored)    Flip L/R: {'on' if S['invert'] else 'off'}"
         f"    Flip U/D: {'on' if S['flip_ud'] else 'off'}", (230, 230, 230)),
        (f"SPACE: {mode_words()}", (230, 230, 230)),
        (f"Magnifier: {'ON' if MAG['on'] else 'off'} ({S['mag_key']}), zoom {S['mag_zoom']}x", (230, 230, 230)),
        (f"Voice: hold {S['voice_key']} and say a tool - {VOICE['state']}, "
         f"{spots_saved(TOOL_SPOTS)} of {len(TOOL_SPOTS)} spots taught", (230, 230, 230)),
        (f"Colour: {PAINT['color'] or 'not read yet'}   (C / V step, 1 black, 2 white)"
         + (f" - {PAINT['color_note']}" if PAINT["color_note"] else ""),
         (0, 165, 255) if PAINT["color_note"] else (230, 230, 230)),
        (f"Undo: Z / redo: X (Paint in front) - {UNDO['count']} undos, {UNDO['redos']} redos"
         + (f" - {UNDO['note']}" if UNDO["note"] else ""),
         (0, 165, 255) if UNDO["note"] else (230, 230, 230)),
        (f"Custom colours: A / S step slots 1-10 (Paint in front)"
         + (f" - on slot {CUSTOM['i'] + 1}" if CUSTOM["i"] is not None else "")
         + (f" - {CUSTOM['note']}" if CUSTOM["note"] else ""),
         (0, 165, 255) if CUSTOM["note"] else (230, 230, 230)),
        ((f"Axis lock: on - a held line snaps flat or upright after {S['lock_px']} px, "
          f"turns or a {S['axis_pause_ms']} ms pause start a new line"
          if S["axis_lock"] else "Axis lock: off"), (230, 230, 230)),
        ((f"Drawing: short strokes, {S['stroke_px']} px per small hand move (~1 cm)"
          if S["stroke_px"] else "Drawing: full-speed movement (stroke px is 0)"), (230, 230, 230)),
        (("Clutch: ON - closed fist freezes the cursor, open hand resumes"
          if S["clutch"] else "Clutch: off"), (230, 230, 230)),
        (f"Camera {CAM['live']}: {cam_name(CAM['live'])}"
         + (f"   (saved choice {S['camera']} not found)" if S["camera"] not in (-1, CAM["live"]) else "")
         + (f"   - {CAM['note']}" if CAM["note"] else ""),
         (0, 165, 255) if CAM["note"] or S["camera"] not in (-1, CAM["live"]) else (230, 230, 230)),
        (f"Precision: {'ON' if S['precision'] else 'off'} at {S['prec_pct']}% speed, accel {S['accel']} to {S['max_speed']}%    "
         f"Zone {1 - 2 * S['margin']:.0%}", (230, 230, 230)),
        (f"Zone moved: {shift_words()}", (230, 230, 230)),
        ("Saved automatically to airdraw_settings.json", (160, 160, 160)),
    ]
    return lines


# ----------------------------------------------------------------- main -----


def pick_hand(res, near=None):
    """The landmarks of the chosen hand, or None. The other hand is ignored.
    near = (x, y) where the tracked hand just was (0-1 picture coordinates):
    then the hand closest to it is kept whatever its label, because MediaPipe
    can swap left/right when it sees the back of the hand (twist click)."""
    if near is not None:
        best, best_d = None, LOCK_DIST
        for lms in res.hand_landmarks:
            dd = math.hypot(lms[9].x - near[0], lms[9].y - near[1])
            if dd < best_d:
                best, best_d = lms, dd
        if best is not None:
            return best
    for lms, hd in zip(res.hand_landmarks, res.handedness):
        name = hd[0].category_name
        if S["invert"]:
            name = "Left" if name == "Right" else "Right"
        if name == S["hand"]:
            return lms
    return None


def frame_loop():
    """Everything AirDraw does per camera frame. A generator: it pauses
    (yield) where it used to show the picture or sleep, and the window's
    after() timer resumes it. Yields ("ready", None) once set up, then
    ("frame", picture) after each frame and ("wait", seconds) for the 30 fps
    cap."""
    load_settings()
    load_spots()
    model = get_model()

    cv2.setNumThreads(1)       # OpenCV's part here is tiny; don't let it grab every core

    # Cameras: scan 0-9, then use the camera you picked with the slider if
    # it's there. Not picked yet: Camo / the first non-built-in camera, else
    # 0 - checked fresh every start, so Camo is found whenever it's connected.
    # If your picked camera is missing today (e.g. the phone isn't connected),
    # another one is used for now but your choice is kept.
    opened = scan_cameras()
    if S["camera"] in opened:
        first = S["camera"]
    else:
        first = pick_auto_camera(opened)
        if S["camera"] == -1:
            print(f"Auto-picked camera {first} ({cam_name(first)}). "
                  f"Move the Camera slider to choose one for good.")
        else:
            print(f"Your saved camera {S['camera']} didn't open - using camera {first} for now.")
    cap = None
    for i in [first] + [j for j in opened if j != first] + ([CAM_INDEX] if not opened else []):
        cap = open_camera(i)
        if cap is not None:
            CAM["live"] = i
            break
    if cap is None:
        sys.exit("Could not open the camera.\n"
                 "  - End any leftover python.exe in Task Manager\n"
                 "  - Settings > Privacy & security > Camera > allow desktop apps\n"
                 "  - Close Zoom / Teams / the Camera app")

    landmarker = mp.tasks.vision.HandLandmarker.create_from_options(
        mp.tasks.vision.HandLandmarkerOptions(
            base_options=mp.tasks.BaseOptions(model_asset_path=model),
            running_mode=mp.tasks.vision.RunningMode.VIDEO,
            num_hands=2,               # both are found, then only the chosen one is used
            min_hand_detection_confidence=0.6,
            min_hand_presence_confidence=0.5,
            min_tracking_confidence=0.5))

    fx, fy = OneEuro(S["cutoff"], BETA), OneEuro(S["cutoff"], BETA)
    spline = deque(maxlen=4)

    pen = False                # the mouse button is down (SPACE held)
    offset = [0.0, 0.0]
    paused = False
    prec_prev = None           # precision mode: last absolute position, for the hand's movement
    prec_cur = None            # precision mode: where the cursor is
    # Short strokes: while the button is held the cursor moves by the hand's
    # movement, measured in hand sizes so it's the same at any camera distance.
    sfx, sfy = OneEuro(S["cutoff"], BETA), OneEuro(S["cutoff"], BETA)
    stroke_cur = None          # where the cursor is during a short stroke
    stroke_prev = None         # last smoothed knuckle position (camera pixels)
    hand_size = None           # smoothed wrist-to-knuckle length (camera pixels)
    clutched = False           # clutch: closed fist froze the cursor
    fist_since = open_since = None
    settle_until = 0.0         # clutch: frozen until this time (hand closing, or just reopened)
    resume = False             # clutch released: re-anchor to the cursor once settled
    clutch_off = [0.0, 0.0]    # clutch, normal mode: shift between hand and cursor
    depth_ref = None           # depth steady: your usual hand size (camera pixels)
    lock_start = None          # axis lock: where the held line started
    lock_axis = None           # "h" (flat) or "v" (upright) once decided
    lock_ref = None            # axis lock: the hand's (unlocked) point that lock_start matches
    lock_out = None            # axis lock: where the locked line put the cursor last
    turn_ref = None            # axis lock: a point trailing the hand by ~TURN_S, to spot a turn
    still_ref, still_t = None, 0.0   # axis lock: where the hand last moved, and when (pause = new line)
    lock_fix = None            # axis lock: ("h", y) or ("v", x) - that pixel never changes
    acc_v = None               # accel: smoothed hand speed (screen widths a second)
    tilt_s = None              # tilt assist: smoothed (left/right, up/down) palm tilt, degrees
    twist_down = False         # twist click: the twist pressed the button
    face = None                # twist click: +1 palm to the camera ... -1 back of the hand
    face_cal, face_seen = 0.0, 0.0   # twist click: learned "palm" side, and how long it was watched
    face_prev, face_rate = None, 0.0  # twist click: last facing, and how fast it's changing
    rot_until = 0.0            # twist click: frozen until then (rotating, then "Twist settle ms")
    use_wrist = False          # twist click: the cursor follows the wrist instead of the palm
    aim_shift = [0.0, 0.0]     # twist click: added to the followed point, so switching doesn't jump
    track = None               # hand lock: (x, y, time) where the hand last was
    work_at = 0.0              # when the taskbar area was last checked
    refresh_work_area()
    next_frame = time.time()   # the 30 fps cap
    cam_good = cam_retry = time.time()   # camera: last good picture, last reconnect try
    t0 = time.time()
    last_ms = -1
    fps = 0.0
    last = time.time()

    start_hotkey()
    space_hook = start_space_click()

    print(f"AirDraw running. Screen {SCREEN_W}x{SCREEN_H} ({dpi_report()}). Hand: {S['hand']}.")
    print("DISARMED - press F8 to take control.")
    print("Open hand = move the cursor.  Closed fist = freeze it.  "
          "SPACE = draw (held) or click, by Paint's tool or D.  P = pause.  ESC = quit.")
    if not space_hook:
        print("  (SPACE only clicks while the AirDraw window is in front - "
              "install pynput for it to work in Paint:  py -m pip install pynput)")
    print()

    try:
        yield ("ready", None)      # set up: the window can be built now
        while True:
            if QUIT[0]:            # the window was closed
                break

            # 30 fps cap: if we're early, rest instead of grabbing another frame
            # (the window waits, so it stays responsive meanwhile)
            wait = next_frame - time.time()
            if wait > 0.002:
                yield ("wait", wait)
            next_frame = max(next_frame + 1.0 / MAX_FPS, time.time())

            # Camera picked in the drop-down: switch live, and forget the old
            # hand position, since the new picture is different.
            if CAM["want"] is not None:
                want, CAM["want"] = CAM["want"], None
                if want != CAM["live"]:
                    cap = switch_camera(cap, want)
                    if CAM["live"] != want:          # didn't open: don't remember it
                        S["camera"] = CAM["live"]
                        changed()
                    fx.reset()
                    fy.reset()
                    spline.clear()
                    stroke_cur = prec_prev = hand_size = depth_ref = None

            # Reconnect: R / the button, or no picture for CAM_STALL_S (then
            # every CAM_STALL_S): fully release the camera and open it again.
            tnow = time.time()
            if CAM["reopen"] or (tnow - cam_good > CAM_STALL_S and tnow - cam_retry > CAM_STALL_S):
                why = "reconnect asked" if CAM["reopen"] else "no picture"
                CAM["reopen"] = False
                cam_retry = tnow
                if cap is not None:
                    cap.release()
                cap = open_camera(CAM["live"])
                print(f"Camera {CAM['live']} reopened ({why})" if cap is not None
                      else f"Camera {CAM['live']} didn't reopen ({why}) - retrying in {CAM_STALL_S:.0f} s")
            ok, frame = cap.read() if cap is not None else (False, None)
            if ok and frame is not None and frame[::16, ::16].max() < 12:
                ok = False                       # an all-black picture counts as none
            if ok:
                cam_good = time.time()
                CAM["stalled"] = False
            else:
                # No picture (camera busy, unplugged or black). Keep the window
                # and settings working so you can reconnect or pick another one.
                if KEYS:
                    k = KEYS.popleft() & 0xFF
                    if k in (27, ord("q")):
                        break
                    if k in (ord("r"), ord("R")):
                        CAM["reopen"] = True
                if time.time() - cam_good > CAM_STALL_S:
                    CAM["stalled"] = True
                    img = np.zeros((CAM_H, CAM_W, 3), np.uint8)
                    cv2.putText(img, "NO CAMERA - retrying", (120, 230), cv2.FONT_HERSHEY_SIMPLEX,
                                1.0, (0, 0, 255), 2, cv2.LINE_AA)
                    cv2.putText(img, f"camera {CAM['live']}: {cam_name(CAM['live'])}   (R = reconnect now)",
                                (120, 270), cv2.FONT_HERSHEY_SIMPLEX, 0.5, (230, 230, 230), 1, cv2.LINE_AA)
                    yield ("frame", img)
                yield ("wait", 0.03)
                continue
            if frame.shape[1] != CAM_W or frame.shape[0] != CAM_H:
                frame = cv2.resize(frame, (CAM_W, CAM_H))   # always 640x480
            frame = cv2.flip(frame, 1)
            h, w = frame.shape[:2]
            now = time.time()

            if _dirty_at is not None and now - _dirty_at > 0.8:
                save_settings()
            if now - work_at > 2.0:              # taskbar moved / resolution changed?
                work_at = now
                refresh_work_area()
            fx.cutoff = fy.cutoff = S["cutoff"]
            sfx.cutoff = sfy.cutoff = S["cutoff"] * DRAW_STEADY
            margin = S["margin"]
            active = S["armed"] and not paused
            SPACE["paused"] = paused

            ms = int((now - t0) * 1000)
            if ms <= last_ms:
                ms = last_ms + 1
            last_ms = ms
            res = landmarker.detect_for_video(
                mp.Image(image_format=mp.ImageFormat.SRGB,
                         data=np.ascontiguousarray(
                             cv2.cvtColor(frame, cv2.COLOR_BGR2RGB))), ms)

            # The zone: shrunk by the margin, then slid by the shift sliders.
            # (Up is +, but picture rows count downward, hence the minus.)
            sx, sy = S["shift_x"] * w, -S["shift_y"] * h
            x0, x1 = margin * w + sx, (1 - margin) * w + sx
            y0, y1 = margin * h + sy, (1 - margin) * h + sy

            status, color = f"no {S['hand'].lower()} hand", (150, 150, 150)
            hand = pick_hand(res, track[:2] if track and now - track[2] < 0.5 else None)
            # F9 log: what the camera saw this frame (filled in as we go)
            rec = {"t": round(now - t0, 3), "active": int(active), "hands_seen": len(res.hand_landmarks),
                   "labels": " ".join(f"{c[0].category_name}{c[0].score:.2f}" for c in res.handedness),
                   "kept_by_tracking": int(bool(track and now - track[2] < 0.5)),
                   "picked": int(hand is not None)}
            if hand is not None:
                rec.update(hand_x=round(hand[9].x * w), hand_y=round(hand[9].y * h))
            if hand is not None:
                track = (hand[9].x, hand[9].y, now)
            if twist_down and (not active or not S["twist"] or
                               (hand is None and (track is None or now - track[2] > TWIST_LOST_S))):
                twist_down = False               # disarmed, twist off, or the hand is gone: let go
                _space_q.put("up")

            # --- the mouse button: SPACE (see space_event) ---
            # The space bar presses and releases the button itself, the moment
            # you press it. Here we only notice it, to start or end a stroke.
            down_now = _held
            if down_now and not pen:
                start = cursor_pos()             # pressed right where the cursor is
                spline.clear()
                spline.append(start)
                stroke_cur = [start[0], start[1]]
                stroke_prev = None
                sfx.reset()
                sfy.reset()
                pen_started = True
                lock_start, lock_axis = (round(start[0]), round(start[1])), None
                lock_ref, lock_out, turn_ref = lock_start, None, None
                still_ref, still_t, lock_fix = None, now, None
            else:
                pen_started = False
            offset_from_stroke = None
            if pen and not down_now and stroke_cur is not None and S["stroke_px"] > 0:
                # carry on from where the stroke ended (normal mode: then
                # glide back to where your hand points). With axis lock, that's
                # where the locked line ended.
                end = list(lock_out) if lock_out is not None else stroke_cur
                if S["precision"]:
                    prec_cur = list(end)
                    prec_prev = None
                offset_from_stroke = end
            if pen and not down_now:
                stroke_cur = None
                spline.clear()
            pen = down_now

            if hand is not None:
                p = [(lm.x * w, lm.y * h, lm.z * w) for lm in hand]
                scale = max(d(p[0], p[9]), 1e-3)
                hand_size = scale if hand_size is None else 0.85 * hand_size + 0.15 * scale

                # Each finger: up when its tip is clearly farther from the
                # wrist than its middle joint is, folded when well below that.
                ups = [d3(p[tip], p[0]) / max(d3(p[pip], p[0]), 1e-3)
                       for pip, tip in ((10, 12), (14, 16), (18, 20))]
                stroke = pen and S["stroke_px"] > 0

                # The cursor follows the palm: the average of the wrist and the
                # four base knuckles (landmarks 0, 5, 9, 13, 17). Unlike a single
                # knuckle it stays put when your fingers curl into a fist.
                palm = (sum(p[i][0] for i in (0, 5, 9, 13, 17)) / 5,
                        sum(p[i][1] for i in (0, 5, 9, 13, 17)) / 5)
                aim = palm
                # --- twist click, part 1: which way the palm faces, and is it
                # turning? Facing = the sign of the cross product of
                # wrist->index base and wrist->pinky base (its part pointing at
                # the camera, over its full length: +1 = face on, 0 = edge on,
                # flipped when the back faces the camera). Which sign is "palm"
                # depends on the camera, so it's learned while the button is up
                # (your hand is mostly palm-on then). Turning fast = rotating:
                # the cursor freezes until it's been still "Twist settle ms".
                face, ang, rotating = None, None, False
                if S["twist"]:
                    va = [p[5][i] - p[0][i] for i in range(3)]
                    vb = [p[17][i] - p[0][i] for i in range(3)]
                    cr = (va[1] * vb[2] - va[2] * vb[1], va[2] * vb[0] - va[0] * vb[2],
                          va[0] * vb[1] - va[1] * vb[0])
                    rawf = cr[2] / max(math.sqrt(cr[0] ** 2 + cr[1] ** 2 + cr[2] ** 2), 1e-6)
                    if not twist_down and abs(rawf) > 0.5:
                        dtf = min(now - last, 0.1)
                        face_cal += (rawf - face_cal) * min(1.0, dtf / 5.0)
                        face_seen += dtf
                    if face_seen >= TWIST_LEARN_S and abs(face_cal) > 0.1:
                        face = rawf if face_cal > 0 else -rawf
                        # the turn: 0 deg = palm on, 90 = edge on (a quarter turn)
                        ang = math.degrees(math.acos(clamp(face, -1.0, 1.0)))
                        if face_prev is not None:
                            r = abs(ang - face_prev) / max(now - last, 1e-3)
                            face_rate += (r - face_rate) * 0.6
                        face_prev = ang
                        if face_rate > TWIST_RATE:
                            rotating = True
                            rot_until = now + S["twist_settle_ms"] / 1000.0
                # While rotating / settling, and while the twist click is held,
                # the cursor follows the wrist (landmark 0): it stays put when
                # the hand rotates, the palm's middle doesn't. On every switch
                # the new point is shifted onto the old one, so nothing jumps.
                want_wrist = S["twist"] and (twist_down or now < rot_until)
                if want_wrist != use_wrist:
                    old = (palm[0] + aim_shift[0], palm[1] + aim_shift[1]) if want_wrist else \
                          (p[0][0] + aim_shift[0], p[0][1] + aim_shift[1])
                    new = (p[0][0], p[0][1]) if want_wrist else palm
                    aim_shift = [old[0] - new[0], old[1] - new[1]]
                    use_wrist = want_wrist
                aim = ((p[0][0] if use_wrist else palm[0]) + aim_shift[0],
                       (p[0][1] if use_wrist else palm[1]) + aim_shift[1])
                # Depth steady: a camera sees everything drift outward from the
                # middle of the picture as it comes closer, so moving your hand
                # toward or away from the camera used to slide the cursor. The
                # hand's size in the picture tells how close it is; scaling the
                # knuckle's offset from the middle by (usual size / size now)
                # cancels that drift. The usual size is a slow average, and the
                # size now is smoothed, so tilting your hand doesn't jolt it.
                depth_ref = hand_size if depth_ref is None else \
                    depth_ref + (hand_size - depth_ref) * min(1.0, (now - last) / DEPTH_REF_S)
                dk = depth_ref / hand_size if S["depth_steady"] else 1.0
                dk = clamp(dk, 0.6, 1.6)
                aim = (w / 2 + (aim[0] - w / 2) * dk, h / 2 + (aim[1] - h / 2) * dk)

                # zone -> work area (the screen minus the taskbar)
                mx = WORK[0] + clamp((aim[0] - x0) / max(x1 - x0, 1), 0, 1) * (WORK[2] - WORK[0] - 1)
                fy01 = clamp((aim[1] - y0) / max(y1 - y0, 1), 0, 1)
                if S["flip_ud"]:
                    fy01 = 1 - fy01              # G: flip up/down
                my = WORK[1] + fy01 * (WORK[3] - WORK[1] - 1)
                rec.update(palm_x=round(aim[0]), palm_y=round(aim[1]), size=round(hand_size, 1),
                           depth_k=round(dk, 3), zone_x=round(mx), zone_y=round(my))
                mx = fx(mx, now, DRAW_STEADY if pen else 1.0)
                my = fy(my, now, DRAW_STEADY if pen else 1.0)

                # --- clutch: closed fist = cursor stays put while you move
                # your hand; open hand = carry on from where the cursor stopped.
                # Like lifting a real mouse off the desk to re-centre it.
                # Fist = index, middle, ring and pinky all folded. Open = all
                # four raised. Each must last CLUTCH_S, so a twitch does nothing.
                idx_up = d3(p[8], p[0]) / max(d3(p[6], p[0]), 1e-3)
                four = [idx_up] + ups
                # (edge-on and back-of-hand views can look like curled fingers:
                # while either click is held the clutch is ignored completely,
                # so the cursor keeps following the hand)
                held = twist_down or pen         # either click (twist or SPACE) is held
                fist_raw = S["clutch"] and not held and all(u < S["up_ratio"] - FOLD_GAP for u in four)
                open_raw = all(u > S["up_ratio"] for u in four)
                if not S["clutch"] or held:
                    clutched = False
                    fist_since = open_since = None
                elif not clutched:
                    open_since = None
                    if fist_raw:
                        fist_since = now if fist_since is None else fist_since
                        if now - fist_since >= CLUTCH_S:
                            clutched = True
                    else:
                        fist_since = None
                else:
                    fist_since = None
                    if open_raw:
                        open_since = now if open_since is None else open_since
                        if now - open_since >= CLUTCH_S:
                            clutched = False
                            open_since = None
                            resume = True
                    else:
                        open_since = None
                # Frozen as soon as any finger starts to fold (not only once the
                # fist is complete), and for "Clutch settle ms" after the hand
                # is fully open again, so the opening/closing wobble never moves it.
                closing = S["clutch"] and not open_raw and not held
                if clutched or closing:
                    settle_until = now + S["settle_ms"] / 1000.0
                hold = clutched or closing or now < settle_until
                # --- twist click, part 2: turned to "Twist angle" (edge-on is
                # 90) = button down; turned back past 15 degrees less = up
                # (hysteresis: no flicker in between). The press and release
                # come mid-rotation, while the cursor is frozen, so they land
                # where you aimed. Once the hand stops turning (plus "Twist
                # settle ms") it follows again - also while the button is held.
                # the real mouse wins: while you use it, AirDraw neither moves
                # nor clicks, and afterwards picks up from where you left it
                mouse_busy = real_mouse_busy()
                if mouse_busy:
                    hold = True
                if ang is not None:
                    if now < rot_until:
                        hold = True
                    if active and not twist_down and not mouse_busy and ang >= S["twist_angle"]:
                        twist_down = True
                        SPACE["click"] = False
                        _space_q.put("down")
                    elif twist_down and ang <= S["twist_angle"] - TWIST_HYST:
                        twist_down = False
                        _space_q.put("up")
                rec.update(fingers=" ".join(f"{u:.2f}" for u in four), clutched=int(clutched),
                           closing=int(closing), hold=int(hold), rotating=int(now < rot_until),
                           twist_ang="" if ang is None else round(ang), twist_down=int(twist_down),
                           pen=int(pen), real_mouse=int(mouse_busy))
                resume = resume or hold          # any freeze, even a half-close, re-anchors after
                if resume and not hold:
                    resume = False
                    # resume from wherever the cursor really is now
                    here = cursor_pos()
                    if S["precision"]:
                        prec_cur = list(here)
                        prec_prev = None
                    else:
                        clutch_off[0], clutch_off[1] = here[0] - mx, here[1] - my
                    offset[0] = offset[1] = 0.0

                # --- tilt assist: the way the palm faces (from the 3D landmarks)
                # nudges the cursor that way, on top of the hand's movement.
                # The palm's facing = wrist->index base x wrist->pinky base,
                # turned toward the camera, so either hand works. Its sideways
                # part is the left/right roll, its up/down part the pitch. Not
                # while frozen, and not while SPACE is held (strokes stay straight).
                nudge = (0.0, 0.0)
                if S["tilt"]:
                    va = [p[5][i] - p[0][i] for i in range(3)]
                    vb = [p[17][i] - p[0][i] for i in range(3)]
                    n = (va[1] * vb[2] - va[2] * vb[1], va[2] * vb[0] - va[0] * vb[2],
                         va[0] * vb[1] - va[1] * vb[0])
                    if n[2] > 0:                     # smaller z = nearer the camera
                        n = (-n[0], -n[1], -n[2])
                    raw = (math.degrees(math.atan2(n[0], -n[2])), math.degrees(math.atan2(n[1], -n[2])))
                    tilt_s = raw if tilt_s is None else tuple(t + (r - t) * 0.3 for t, r in zip(tilt_s, raw))
                    if active and not hold and not pen:
                        dt = min(now - last, 0.1)
                        nudge = tuple(math.copysign(max(0.0, abs(t) - S["tilt_dz"]), t) / 10.0
                                      * S["tilt_px"] * dt for t in tilt_s)
                        if S["flip_ud"]:
                            nudge = (nudge[0], -nudge[1])          # G: flip up/down
                else:
                    tilt_s = None

                if not S["precision"]:
                    # the nudge shifts the hand-to-cursor offset, kept on screen
                    clutch_off[0] = clamp(clutch_off[0] + nudge[0], WORK[0] - mx, WORK[2] - 1 - mx)
                    clutch_off[1] = clamp(clutch_off[1] + nudge[1], WORK[1] - my, WORK[3] - 1 - my)
                    mx, my = keep_in(mx + clutch_off[0], my + clutch_off[1])

                # Precision mode: move by the hand's movement, scaled down,
                # starting from wherever the cursor already is.
                if S["precision"]:
                    if prec_cur is None:
                        prec_cur = list(cursor_pos())
                    # a short stroke moves it instead; the clutch stops it
                    if prec_prev is not None and not stroke and not hold:
                        k = S["prec_pct"] / 100.0
                        ddx, ddy = mx - prec_prev[0], my - prec_prev[1]
                        # Accel: slow hand = precision speed; the faster the
                        # hand, the closer the speed gets to "Max speed", so
                        # one quick open-palm sweep crosses the whole screen.
                        v = math.hypot(ddx, ddy) / max(WORK[2] - WORK[0], 1) / max(now - last, 1e-3)
                        acc_v = v if acc_v is None else acc_v + (v - acc_v) * 0.5
                        # ...but not while the button is held (drawing): there
                        # accel multiplied sideways wobble up to 3x, so the
                        # axis lock flipped to the other axis by itself. A
                        # held line moves at the steady precision speed.
                        if S["accel"] > 0 and not pen:
                            top = max(k, S["max_speed"] / 100.0)
                            k += (top - k) * (1 - math.exp(-S["accel"] / 100 * ACCEL_K
                                                           * max(0.0, acc_v - ACCEL_FROM)))
                        prec_cur[0], prec_cur[1] = keep_in(prec_cur[0] + ddx * k + nudge[0],
                                                           prec_cur[1] + ddy * k + nudge[1])
                    prec_prev = (mx, my)
                    mx, my = prec_cur
                else:
                    prec_prev = prec_cur = None

                if pen_started:                  # the stroke starts where the cursor is
                    offset[0], offset[1] = stroke_cur[0] - mx, stroke_cur[1] - my
                if offset_from_stroke is not None:
                    offset[0] = offset_from_stroke[0] - mx
                    offset[1] = offset_from_stroke[1] - my

                # While clutched nothing moves: the cursor stays where it is.
                if active and not hold:
                    # --- movement ---
                    tx, ty = mx + offset[0], my + offset[1]
                    if not pen:
                        offset[0] *= 0.85
                        offset[1] *= 0.85
                    elif S["stroke_px"] > 0:
                        # Short strokes: follow the knuckle's movement, scaled so
                        # a small hand move (~1 cm) moves the cursor stroke_px.
                        if stroke_cur is None:          # e.g. the hand came back mid-stroke
                            stroke_cur = list(cursor_pos())
                            stroke_prev = None
                        nx, ny = sfx(aim[0], now), sfy(aim[1], now)
                        if stroke_prev is not None:
                            # (with depth steady, aim is already in "usual size" pixels)
                            k = S["stroke_px"] / (SMALL_MOVE * (depth_ref if S["depth_steady"] else hand_size))
                            sy_k = -k if S["flip_ud"] else k          # G: flip up/down
                            stroke_cur[0], stroke_cur[1] = keep_in(stroke_cur[0] + (nx - stroke_prev[0]) * k,
                                                                   stroke_cur[1] + (ny - stroke_prev[1]) * sy_k)
                        stroke_prev = (nx, ny)
                        tx, ty = stroke_cur

                    # Axis lock (draw mode): hold still until the line has
                    # moved "Lock threshold px", then keep it flat (mostly
                    # left/right) or upright (mostly up/down) until SPACE goes up.
                    # Turn clearly onto the other axis (recent movement past the
                    # threshold, at least twice as much that way) and the lock
                    # switches there, from the corner - for corners and plus
                    # signs in one stroke. Slow wobble doesn't count: the
                    # "recent" point trails the hand, so drift never builds up.
                    # (tx, ty) is the hand's unlocked point; lock_start is the
                    # current line's start, lock_ref the hand's point there.
                    if (pen and S["axis_lock"] and not SPACE["click"] and not twist_down
                            and lock_start is not None):
                        if turn_ref is None:
                            turn_ref = [tx, ty]
                        rdx, rdy = tx - turn_ref[0], ty - turn_ref[1]
                        a_ = min(1.0, (now - last) / TURN_S)
                        turn_ref[0] += (tx - turn_ref[0]) * a_
                        turn_ref[1] += (ty - turn_ref[1]) * a_
                        lp = S["lock_px"]
                        new_line = False
                        # a pause ends the line: the next move picks a new axis
                        if still_ref is None or math.hypot(tx - still_ref[0], ty - still_ref[1]) >= AXIS_STILL_PX:
                            still_ref, still_t = (tx, ty), now
                        elif lock_axis is not None and now - still_t >= S["axis_pause_ms"] / 1000.0:
                            lock_start = lock_out
                            lock_ref, lock_axis, new_line = (tx, ty), None, True
                            turn_ref = [tx, ty]
                        if lock_axis is None:
                            dx, dy = tx - lock_ref[0], ty - lock_ref[1]
                            if math.hypot(dx, dy) >= lp:
                                lock_axis = "h" if abs(dx) >= abs(dy) else "v"
                                new_line = True
                        elif lock_axis == "h" and abs(rdy) >= lp and abs(rdy) >= 2 * abs(rdx):
                            lock_start = (round(lock_start[0] + tx - lock_ref[0]), lock_start[1])
                            lock_ref, lock_axis, new_line = (tx, ty - rdy), "v", True
                        elif lock_axis == "v" and abs(rdx) >= lp and abs(rdx) >= 2 * abs(rdy):
                            lock_start = (lock_start[0], round(lock_start[1] + ty - lock_ref[1]))
                            lock_ref, lock_axis, new_line = (tx - rdx, ty), "h", True
                        if lock_axis == "h":
                            tx, ty = lock_start[0] + tx - lock_ref[0], lock_start[1]
                        elif lock_axis == "v":
                            tx, ty = lock_start[0], lock_start[1] + ty - lock_ref[1]
                        else:
                            tx, ty = lock_start
                        # whole pixels: the held one is exactly lock_start's
                        tx, ty = round(tx), round(ty)
                        lock_out = (tx, ty)
                        lock_fix = (("h", lock_start[1]) if lock_axis == "h" else
                                    ("v", lock_start[0]) if lock_axis == "v" else None)
                        if new_line:
                            # a new line (or a corner): start the smoothing
                            # afresh at its start, so no curve blends two lines
                            move(*lock_start)
                            spline.clear()
                            spline.append(lock_start)
                    else:
                        lock_fix = None

                    if pen:
                        spline.append((tx, ty))
                        if len(spline) == 4:
                            a, b, c2, dd = spline
                            steps = int(clamp(d(b, c2) / 4, 1, 24))
                            for i in range(1, steps + 1):
                                cx, cy = catmull(a, b, c2, dd, i / steps)
                                # axis lock, after the smoothing: the held
                                # pixel never changes (no 1 px drift)
                                if lock_fix is not None:
                                    if lock_fix[0] == "h":
                                        cy = lock_fix[1]
                                    else:
                                        cx = lock_fix[1]
                                move(int(round(cx)), int(round(cy)))
                        else:
                            move(int(tx), int(ty))
                    else:
                        move(int(tx), int(ty))
                    rec.update(sent_x=int(tx), sent_y=int(ty))    # where AirDraw put the cursor
                elif not active and S["precision"]:
                    prec_cur = None          # disarmed or paused: the cursor is yours again

                # --- overlay: faint hand, fingertip dots, cursor ring ---
                for a, b in CONNECTIONS:
                    cv2.line(frame, (int(p[a][0]), int(p[a][1])),
                             (int(p[b][0]), int(p[b][1])), (150, 150, 150), 1, cv2.LINE_AA)
                # fingertips: green = up, grey = folded, white = in between.
                # All four green = open hand (moves / resumes), all grey = fist.
                for i, u in ((8, idx_up), (12, ups[0]), (16, ups[1]), (20, ups[2])):
                    col = ((0, 220, 0) if u > S["up_ratio"] else
                           (120, 120, 120) if u < S["up_ratio"] - FOLD_GAP else (230, 230, 230))
                    cv2.circle(frame, (int(p[i][0]), int(p[i][1])), 6, col, -1, cv2.LINE_AA)
                    cv2.circle(frame, (int(p[i][0]), int(p[i][1])), 6, (30, 30, 30), 1, cv2.LINE_AA)

                # the cursor ring on the knuckle: yellow = moving, red = mouse
                # button down (SPACE), purple = clutch (frozen)
                ring = ((0, 0, 255) if pen else
                        (255, 0, 200) if hold else (0, 255, 255))
                ax, ay = int(palm[0]), int(palm[1])     # drawn on the tracked palm point
                cv2.circle(frame, (ax, ay), 14, (20, 20, 20), 4, cv2.LINE_AA)
                cv2.circle(frame, (ax, ay), 14, ring, 2, cv2.LINE_AA)
                cv2.circle(frame, (ax, ay), 4, ring, -1, cv2.LINE_AA)
                if ang is not None:                  # twist click: 0 = palm on, 90 = edge on
                    cv2.putText(frame, f"twist {ang:.0f}/{S['twist_angle']}" + ("  DOWN" if twist_down else ""),
                                (ax + 18, ay + 22),
                                cv2.FONT_HERSHEY_SIMPLEX, 0.45, (0, 0, 255) if twist_down else (200, 200, 200),
                                1, cv2.LINE_AA)
                elif S["twist"]:
                    cv2.putText(frame, "twist: learning palm...", (ax + 18, ay + 22),
                                cv2.FONT_HERSHEY_SIMPLEX, 0.45, (200, 200, 200), 1, cv2.LINE_AA)
                if tilt_s is not None:               # tilt assist: live angles, arrow while nudging
                    on = nudge != (0.0, 0.0)
                    cv2.putText(frame, f"tilt {tilt_s[0]:+.0f} {tilt_s[1]:+.0f}", (ax + 18, ay - 16),
                                cv2.FONT_HERSHEY_SIMPLEX, 0.45, (0, 255, 255) if on else (200, 200, 200), 1, cv2.LINE_AA)
                    if on:
                        ln = math.hypot(*nudge)
                        cv2.arrowedLine(frame, (ax, ay), (int(ax + nudge[0] / ln * 40), int(ay + nudge[1] / ln * 40)),
                                        (0, 255, 255), 2, cv2.LINE_AA, tipLength=0.35)

                if not S["armed"]:
                    status, color = "DISARMED - F8 to take control", (170, 170, 170)
                elif paused:
                    status, color = "PAUSED - P to carry on", (0, 165, 255)
                elif mouse_busy:
                    status, color = "REAL MOUSE in use - AirDraw waits", (0, 200, 255)
                elif rotating or (S["twist"] and now < rot_until):
                    status, color = ("ROTATING - frozen" + (" (TWIST HELD)" if twist_down else "")), (255, 0, 200)
                elif twist_down:
                    status, color = "TWIST HELD - drawing, following your wrist", (0, 0, 255)
                elif clutched:
                    status, color = "CLUTCH - cursor frozen, open hand to resume", (255, 0, 200)
                elif hold:
                    status, color = "hand closing / settling - frozen", (255, 0, 200)
                elif pen and not SPACE["click"]:
                    status, color = ("DRAWING" + (" - locked flat" if lock_axis == "h" else
                                                  " - locked upright" if lock_axis == "v" else "")
                                     + (" - short strokes" if S["stroke_px"] else "")), (0, 0, 255)
                else:
                    status, color = ("tracking - hold SPACE" + (" or twist" if S["twist"] else "")
                                     + " to click"), (0, 255, 0)
            else:
                fx.reset()
                fy.reset()
                spline.clear()
                offset[0] = offset[1] = 0.0
                prec_prev = None
                hand_size = None
                fist_since = open_since = None    # a clutch stays on until an open hand comes back
                face_prev, face_rate, use_wrist, aim_shift = None, 0.0, False, [0.0, 0.0]
                if pen and stroke_cur is not None:
                    prec_cur = None    # precision picks up from where the cursor really is
                stroke_cur = None
                if not S["armed"]:
                    status = f"DISARMED - no {S['hand'].lower()} hand"

            cv2.rectangle(frame, (int(x0), int(y0)), (int(x1), int(y1)),
                          (90, 200, 90) if S["armed"] else (110, 110, 110), 2)
            fps = 0.9 * fps + 0.1 / max(now - last, 1e-6)
            last = now
            cv2.rectangle(frame, (0, 0), (w, 34), (25, 25, 25), -1)
            cv2.putText(frame, status, (10, 23), cv2.FONT_HERSHEY_SIMPLEX,
                        0.6, color, 2, cv2.LINE_AA)
            ftxt = f"{fps:4.1f} FPS"
            (tw, _), _ = cv2.getTextSize(ftxt, cv2.FONT_HERSHEY_SIMPLEX, 0.8, 2)
            cv2.putText(frame, ftxt, (w - tw - 12, 26), cv2.FONT_HERSHEY_SIMPLEX,
                        0.8, (0, 255, 0) if fps >= 20 else (0, 200, 255), 2, cv2.LINE_AA)
            # the live cursor position, top left under the bar
            cpx, cpy = cursor_pos()
            rec.update(cursor_x=int(cpx), cursor_y=int(cpy), status=status)
            LOG.append(rec)
            if LOG_SAVE["want"]:                 # F9: write the last 15 s
                LOG_SAVE["want"] = False
                try:
                    LOG_SAVE.update(note=f"log saved: {write_log(frame)}", at=now)
                except Exception as e:
                    LOG_SAVE.update(note=f"log not saved ({e})", at=now)
            cv2.rectangle(frame, (0, 36), (300, 64), (25, 25, 25), -1)
            cv2.putText(frame, f"cursor {int(cpx)}, {int(cpy)}   cam {CAM['live']}: {cam_name(CAM['live'])[:14]}",
                        (8, 55), cv2.FONT_HERSHEY_SIMPLEX, 0.5, (230, 230, 230), 1, cv2.LINE_AA)
            # voice: listening, the heard word, or the teaching prompt
            vtxt, vcol = None, (230, 230, 230)
            if TEACH["i"] is not None:
                vtxt, vcol = (f"TEACH {TEACH['i'] + 1}/{len(TOOL_SPOTS)}: hover {TOOL_SPOTS[TEACH['i']].upper()}, "
                              f"press Enter (Tab skip, Esc stop)"), (0, 255, 255)
            elif VOICE["listening"] or VOICE["down"]:
                vtxt, vcol = (("listening..." if VOICE["state"] == "ready" else
                               f"voice {VOICE['state']}"), (0, 0, 255))
            elif now - LOG_SAVE["at"] < 3.0:        # F9 just saved (or couldn't save) the log
                vtxt, vcol = LOG_SAVE["note"], (0, 255, 255)
            elif now - VOICE["at"] < VOICE_SHOW_S and (VOICE["heard"] or VOICE["note"]):
                vtxt = (f"heard: {VOICE['heard']}" if VOICE["heard"] else "voice") \
                    + (f" - {VOICE['note']}" if VOICE["note"] else "")
                vcol = (0, 165, 255) if VOICE["note"] else (0, 255, 0)
            if vtxt:
                (vw, _), _ = cv2.getTextSize(vtxt, cv2.FONT_HERSHEY_SIMPLEX, 0.55, 1)
                vs = min(0.55, 0.55 * (w - 20) / max(vw, 1))
                cv2.rectangle(frame, (0, 66), (min(w, int(vw * vs / 0.55) + 20), 94), (25, 25, 25), -1)
                cv2.putText(frame, vtxt, (8, 86), cv2.FONT_HERSHEY_SIMPLEX, vs, vcol, 1, cv2.LINE_AA)
            # Paint's current colour, top right under the bar
            ctxt = f"colour: {PAINT['color'] or '?'}"
            (cw, _), _ = cv2.getTextSize(ctxt, cv2.FONT_HERSHEY_SIMPLEX, 0.5, 1)
            cv2.rectangle(frame, (w - cw - 46, 36), (w, 64), (25, 25, 25), -1)
            rgb = PALETTE.get(PAINT["color"])
            if rgb:
                cv2.rectangle(frame, (w - cw - 40, 41), (w - cw - 22, 59), rgb[::-1], -1)
            cv2.rectangle(frame, (w - cw - 40, 41), (w - cw - 22, 59), (200, 200, 200), 1)
            cv2.putText(frame, ctxt, (w - cw - 14, 55), cv2.FONT_HERSHEY_SIMPLEX, 0.5,
                        (0, 165, 255) if PAINT["color_note"] else (230, 230, 230), 1, cv2.LINE_AA)
            # draw / click mode, just above the bottom strip
            mtxt = "SPACE = " + mode_words()
            cv2.rectangle(frame, (0, h - 70), (w, h - 46), (25, 25, 25), -1)
            (mw, _), _ = cv2.getTextSize(mtxt, cv2.FONT_HERSHEY_SIMPLEX, 0.5, 1)
            cv2.putText(frame, mtxt, (10, h - 53), cv2.FONT_HERSHEY_SIMPLEX,
                        min(0.5, 0.5 * (w - 20) / max(mw, 1)),
                        (0, 0, 255) if draw_mode_now() else (255, 200, 0), 1, cv2.LINE_AA)
            # bottom strip: current settings, then the keys
            cv2.rectangle(frame, (0, h - 46), (w, h), (25, 25, 25), -1)
            strip = (f"{S['hand']} hand   steady {fx.cutoff:.2f}   area "
                     f"{1 - 2 * margin:.2f}"
                     f"{shift_short()}"
                     f"{'   PRECISION ' + str(S['prec_pct']) + '%' if S['precision'] else ''}"
                     f"{'   STROKE ' + str(S['stroke_px']) + 'px' if S['stroke_px'] else ''}")
            (sw, _), _ = cv2.getTextSize(strip, cv2.FONT_HERSHEY_SIMPLEX, 0.48, 1)
            cv2.putText(frame, strip, (10, h - 28), cv2.FONT_HERSHEY_SIMPLEX,
                        min(0.48, 0.48 * (w - 20) / max(sw, 1)),   # shrink to fit 640 px
                        (200, 200, 200), 1, cv2.LINE_AA)
            keys = "F8 arm  SPACE click  D draw  P pause  H/G flip  L axis lock  ESC quit"
            (kw, _), _ = cv2.getTextSize(keys, cv2.FONT_HERSHEY_SIMPLEX, 0.5, 1)
            cv2.putText(frame, keys, (10, h - 10), cv2.FONT_HERSHEY_SIMPLEX,
                        min(0.5, 0.5 * (w - 20) / max(kw, 1)),     # shrink to fit 640 px
                        (230, 230, 230), 1, cv2.LINE_AA)
            yield ("frame", frame)     # the window shows it (cursor already moved)

            k = KEYS.popleft() if KEYS else -1
            if k == 0x770000 and _hotkey is None:     # F8 in the window, only if the any-window hotkey isn't running
                toggle_armed()
            k &= 0xFF
            if TEACH["i"] is not None and k in (13, 9, 27):
                teach_event({13: 0x0D, 9: 0x09, 27: 0x1B}[k])
            elif k in (27, ord("q")):
                break
            elif k in (ord("d"), ord("D")) and space_hook is None:
                toggle_draw_mode()               # (with the hook, D works in every window)
            elif k in (ord(S["mag_key"].lower()), ord(S["mag_key"])) and space_hook is None:
                if S["armed"]:
                    MAG["on"] = not MAG["on"]    # (with the hook, the key works in every window)
            elif k in (ord("r"), ord("R")):
                CAM["reopen"] = True             # reconnect the camera
            elif k in (ord("p"), ord("P")):
                paused = not paused
                print("PAUSED" if paused else "carrying on")
            elif k in (ord("l"), ord("L")):
                S["axis_lock"] = not S["axis_lock"]
                changed()
                print(f"Axis lock {'ON' if S['axis_lock'] else 'OFF'}")
            elif k == ord("["):
                S["cutoff"] = clamp(S["cutoff"] - 0.05, 0.15, 3)
                changed()
            elif k == ord("]"):
                S["cutoff"] = clamp(S["cutoff"] + 0.05, 0.15, 3)
                changed()
            elif k == ord("-"):
                S["margin"] = clamp(S["margin"] + 0.02, 0.0, 0.3)
                changed()
            elif k in (ord("="), ord("+")):
                S["margin"] = clamp(S["margin"] - 0.02, 0.0, 0.3)
                changed()

    finally:
        cleanup()
        save_settings()
        if _hotkey is not None:
            try:
                _hotkey.stop()
            except Exception:
                pass
        if space_hook is not None:
            try:
                space_hook.stop()
            except Exception:
                pass
        if _mouse_watch is not None:
            try:
                _mouse_watch.stop()
            except Exception:
                pass
        stop_helpers()
        # A camera driver or the hand model can hang while letting go; give
        # each a few seconds, then carry on closing (Windows frees the camera
        # when the process ends anyway), so the window never freezes.
        if cap is not None:
            if not _in_thread(cap.release, 3.0)[0]:
                print("(The camera didn't let go in 3 s - Windows frees it as AirDraw ends.)")
        _in_thread(landmarker.close, 3.0)
        print("Stopped. Camera released. Settings saved.")


def main():
    """Build the one window and run the frame loop inside it."""
    try:
        ctypes.windll.winmm.timeBeginPeriod(1)     # 1 ms timers, so waits don't add lag
    except Exception:
        pass
    loop = frame_loop()
    next(loop)                                     # settings, cameras, hand model

    root = tk.Tk()
    root.title(WINDOW)
    root.resizable(False, False)
    root.option_add("*Font", ("Segoe UI", 10))
    video = tk.Label(root, bd=0, bg="black")       # the camera picture
    video.grid(row=0, column=0, sticky="n")
    side = tk.Frame(root)                          # the settings
    side.grid(row=0, column=1, sticky="nsew", padx=10)
    SettingsPanel(root, side)
    Magnifier(root).tick()
    CustomPalette(root).tick()
    photo = ImageTk.PhotoImage(Image.new("RGB", (CAM_W, CAM_H)))
    video.configure(image=photo)
    root.bind_all("<Key>", tk_key)
    if _kb is None:                                # no any-window hook: SPACE here
        root.bind_all("<KeyPress-space>", lambda e: space_event(True))
        root.bind_all("<KeyRelease-space>", lambda e: space_event(False))
    def hide():
        """Take AirDraw's windows off the screen at once while it closes, so
        a quick restart never finds a half-closed window."""
        try:
            for w in root.winfo_children():
                if isinstance(w, tk.Toplevel):
                    w.withdraw()
            root.withdraw()
            root.update_idletasks()
        except Exception:
            pass

    def close_clicked():
        QUIT[0] = True
        hide()

    root.protocol("WM_DELETE_WINDOW", close_clicked)
    failed = []

    def finish():
        hide()
        loop.close()                               # runs the loop's clean-up
        root.destroy()

    def step():
        try:
            kind, val = next(loop)
        except StopIteration:                      # ESC, Q or the window closed
            finish()
            return
        except BaseException as e:                 # e.g. lost the camera
            failed.append(e)
            finish()
            return
        if kind == "frame":
            # one reused picture, pasted in place - no new image per frame
            photo.paste(Image.fromarray(cv2.cvtColor(val, cv2.COLOR_BGR2RGB)))
            root.after(1, step)
        else:
            root.after(max(1, int(val * 1000)), step)

    root.update()             # draw the window now, before the first camera read
    root.after(1, step)
    try:
        root.mainloop()
    finally:
        loop.close()          # camera released, mouse button up, settings saved - even on Ctrl+C
        try:
            ctypes.windll.winmm.timeEndPeriod(1)
        except Exception:
            pass
    if failed:
        raise failed[0]


def _show_error(text):
    """A message box - the only way to see a problem when started with
    pythonw (the taskbar shortcut), which has no console."""
    try:
        ctypes.windll.user32.MessageBoxW(None, text, "AirDraw", 0x10)
    except Exception:
        pass


def _end_now(code):
    """The last step: mouse button up, helpers told to stop, the one-copy
    lock freed, then the process ends at once. os._exit skips Python's slow
    tidy-up, which can hang on the camera driver, the hand model or the mic
    and leave a frozen "Python is not responding" AirDraw behind."""
    for step in (cleanup, stop_helpers, release_lock):
        try:
            step()
        except Exception:
            pass
    for f in (sys.stdout, sys.stderr):
        try:
            f.flush()
        except Exception:
            pass
    os._exit(code)


if __name__ == "__main__":
    code = 0
    try:
        main()
    except SystemExit as e:
        # sys.exit("message"): a reason AirDraw stopped, e.g. no camera.
        # (The "already running" boxes were shown already.)
        if isinstance(e.code, str):
            if sys.stderr is None:
                if e.code != ALREADY:
                    _show_error(e.code)
            else:
                print(e.code, file=sys.stderr)
        code = e.code if isinstance(e.code, int) else (1 if e.code else 0)
    except BaseException:
        import traceback
        if sys.stderr is None:
            _show_error("AirDraw stopped with an error:\n\n" + traceback.format_exc()[-1500:])
        else:
            traceback.print_exc()
        code = 1
    finally:
        _end_now(code)
