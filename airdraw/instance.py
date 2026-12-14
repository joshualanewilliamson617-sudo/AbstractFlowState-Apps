"""Only one AirDraw at a time, old version or new.

The lock is a Windows "mutex" with the same name the old version uses. Windows
frees it by itself when a copy ends or crashes, so a stale lock can't exist; what
can exist is a copy that is stuck. A second start deals with that by itself:
  - the open copy is fine          -> bring its window to the front
  - it is closing                  -> wait for it, then start
  - it is stuck                    -> ask it to end, then end it, then start
The only time you are asked is when it may be the OLD version still starting up,
which has no window for a while."""

import ctypes
import os
import time
from ctypes import wintypes

import applog
import winapi
from winapi import kernel32, user32

WINDOW = "AirDraw  -  ESC to quit"
LOCK_NAME = "Local\\AirDraw-one-copy-only"
QUIT_NAME = "Local\\AirDraw-please-quit"
PID_FILE = os.path.join(os.path.dirname(os.path.abspath(__file__)), "airdraw.pid")

kernel32.CreateMutexW.restype = kernel32.CreateEventW.restype = wintypes.HANDLE
kernel32.OpenEventW.restype = wintypes.HANDLE
kernel32.CreateMutexW.argtypes = [ctypes.c_void_p, wintypes.BOOL, wintypes.LPCWSTR]
kernel32.CreateEventW.argtypes = [ctypes.c_void_p, wintypes.BOOL, wintypes.BOOL, wintypes.LPCWSTR]
kernel32.OpenEventW.argtypes = [wintypes.DWORD, wintypes.BOOL, wintypes.LPCWSTR]
kernel32.SetEvent.argtypes = kernel32.ResetEvent.argtypes = [wintypes.HANDLE]
kernel32.WaitForSingleObject.argtypes = [wintypes.HANDLE, wintypes.DWORD]
kernel32.GetProcessTimes.argtypes = [wintypes.HANDLE] + [ctypes.c_void_p] * 4


def started_at(pid):
    """When process pid started (seconds, like time.time()), or None."""
    h = kernel32.OpenProcess(0x1000, False, pid)
    if not h:
        return None
    try:
        t = [wintypes.FILETIME() for _ in range(4)]
        if not kernel32.GetProcessTimes(h, *[ctypes.byref(x) for x in t]):
            return None
        return ((t[0].dwHighDateTime << 32) | t[0].dwLowDateTime) / 1e7 - 11644473600
    finally:
        kernel32.CloseHandle(h)


def answers(hwnd, ms=1500):
    """Does this window still react? (A plain message it has that long to answer.)"""
    out = ctypes.c_size_t()
    return bool(user32.SendMessageTimeoutW(wintypes.HWND(hwnd), 0, ctypes.c_size_t(0), ctypes.c_ssize_t(0),
                                           0x0002, ms, ctypes.byref(out)))


class OneCopy:
    def __init__(self, lock=LOCK_NAME, quit_event=QUIT_NAME, pid_file=PID_FILE, window=WINDOW):
        self.lock_name, self.quit_name = lock, quit_event
        self.pid_file, self.window = pid_file, window
        self.lock = self.event = None

    def take(self):
        ctypes.set_last_error(0)
        h = kernel32.CreateMutexW(None, False, self.lock_name)
        taken = ctypes.get_last_error() == 183
        if not h or taken:
            if h:
                kernel32.CloseHandle(h)
            return False
        self.lock = h
        self.event = kernel32.CreateEventW(None, True, False, self.quit_name)
        if self.event:
            kernel32.ResetEvent(self.event)
        try:
            with open(self.pid_file, "w") as f:
                f.write(str(os.getpid()))
        except OSError:
            pass
        return True

    def take_within(self, seconds):
        until = time.perf_counter() + seconds
        while not self.take():
            if time.perf_counter() > until:
                return False
            time.sleep(0.05)
        return True

    def asked_to_quit(self):
        return bool(self.event) and kernel32.WaitForSingleObject(self.event, 0) == 0

    def release(self):
        try:
            with open(self.pid_file) as f:
                mine = f.read().strip() == str(os.getpid())
            if mine:
                os.remove(self.pid_file)
        except (OSError, ValueError):
            pass
        for h in (self.event, self.lock):
            if h:
                kernel32.CloseHandle(h)
        self.lock = self.event = None

    def other_pid(self):
        """The other copy's process number. Windows reuses these numbers, so it
        only counts if it is a Python that started just before the note was
        written - never some other program (or the wand)."""
        try:
            with open(self.pid_file) as f:
                pid = int(f.read().strip())
            noted = os.path.getmtime(self.pid_file)
        except (OSError, ValueError):
            return None
        began = started_at(pid)
        if pid == os.getpid() or began is None or not winapi.exe_of(pid).startswith("python"):
            return None
        return pid if -2 <= noted - began <= 120 else None

    def ask_other(self):
        h = kernel32.OpenEventW(0x0002, False, self.quit_name)
        if not h:
            return False
        kernel32.SetEvent(h)
        kernel32.CloseHandle(h)
        return True

    @staticmethod
    def end_other(pid):
        h = kernel32.OpenProcess(0x0001 | 0x00100000, False, pid)
        if not h:
            return
        try:
            kernel32.TerminateProcess(h, 1)
            kernel32.WaitForSingleObject(h, 3000)
        finally:
            kernel32.CloseHandle(h)

    def show_other(self):
        """Bring a healthy open copy to the front. False if there isn't one."""
        for h in winapi.top_windows():
            if (user32.IsWindowVisible(h) and winapi.text_of(h) == self.window
                    and winapi.exe_of(winapi.pid_of(h)).startswith("python")
                    and answers(h)):
                user32.ShowWindowAsync(h, 9)
                user32.SetForegroundWindow(h)
                return True
        return False

    def get_in(self):
        """True = this copy may run."""
        if self.take():
            return True
        if self.show_other():
            applog.log("already running: brought its window to the front")
            return False
        if self.take_within(3.5):                      # it was closing
            return True
        if self.show_other():                          # it was only just starting
            return False
        pid = self.other_pid()
        new_version = self.ask_other()
        if new_version and self.take_within(4):
            applog.log("the other copy was stuck and has ended")
            return True
        if pid is None:
            winapi.message_box("Another AirDraw seems to be running, but it can't be found.\n\n"
                               "Wait a minute and start AirDraw again. If that doesn't help, "
                               "restart the laptop.", 0x30)
            return False
        if not new_version and time.time() - (started_at(pid) or 0) < 90:
            if winapi.message_box("The old version of AirDraw seems to be starting up.\n\n"
                                  "Close it and start the new one?", 0x4 | 0x30) != 6:
                return False
        applog.log(f"ending a stuck copy (process {pid})")
        self.end_other(pid)
        return self.take_within(3)
