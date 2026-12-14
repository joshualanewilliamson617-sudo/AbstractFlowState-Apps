"""The camera, on its own thread. Only the newest picture is kept.

The old version crashed here: when a camera didn't answer, it gave up waiting and
opened the camera AGAIN while the first try was still stuck inside the driver.
Two at once corrupts the driver's memory. Here a single thread does every camera
call, so that cannot happen. If the driver gets stuck, the window keeps working
and says so, and R starts a fresh AirDraw (the only safe way out)."""

import ctypes
import threading

import applog
from state import now

CAM_W, CAM_H, CAM_FPS = 640, 480, 30
FIRST_PICTURE_S = 8.0            # a camera may need this long to wake up
STALL_S = 2.0                    # no picture this long = reopen it
RETRY_S = (2.0, 4.0, 8.0, 15.0)  # ...waiting longer after each failed try
BLACK_S = 10.0                   # all black this long = reopen it (then every 60 s)
STUCK_S = 12.0                   # one camera call taking this long = stuck
BUILT_IN = ("integrated", "built-in", "builtin", "internal", "truevision", "true vision",
            "wide vision", "hp hd camera", "facetime", "front", "rear", "ir camera")


class GUID(ctypes.Structure):
    _fields_ = [("a", ctypes.c_ulong), ("b", ctypes.c_ushort),
                ("c", ctypes.c_ushort), ("d", ctypes.c_ubyte * 8)]

    def __init__(self, text):
        super().__init__()
        ctypes.oledll.ole32.CLSIDFromString(ctypes.c_wchar_p(text), ctypes.byref(self))


class VARIANT(ctypes.Structure):
    _fields_ = [("vt", ctypes.c_ushort), ("r1", ctypes.c_ushort), ("r2", ctypes.c_ushort),
                ("r3", ctypes.c_ushort), ("val", ctypes.c_void_p), ("pad", ctypes.c_void_p)]


_VP, _UL = ctypes.c_void_p, ctypes.c_ulong


def _com(obj, index, argtypes=(), *args):
    vtbl = ctypes.cast(obj, ctypes.POINTER(ctypes.POINTER(_VP))).contents
    return ctypes.WINFUNCTYPE(ctypes.c_long, _VP, *argtypes)(vtbl[index])(obj, *args)


def camera_names():
    """Every camera's name in DirectShow order (the same order as the numbers),
    without opening any of them. [] if Windows won't say."""
    names = []
    try:
        ole = ctypes.windll.ole32
        ole.CoInitialize(None)
        dev, found = _VP(), _VP()
        if ole.CoCreateInstance(ctypes.byref(GUID("{62BE5D10-60EB-11d0-BD3B-00A0C911CE86}")), None, 1,
                                ctypes.byref(GUID("{29840822-5B84-11D0-BD3B-00A0C911CE86}")),
                                ctypes.byref(dev)) != 0:
            return names
        hr = _com(dev, 3, (_VP, _VP, _UL), ctypes.byref(GUID("{860BB310-5D01-11d0-BD3B-00A0C911CE86}")),
                  ctypes.byref(found), 0)
        if hr == 0 and found:
            bag_id = GUID("{55272A00-42CB-11CE-8135-00AA004BB851}")
            while True:
                mon, got, bag, name = _VP(), _UL(), _VP(), ""
                if _com(found, 3, (_UL, _VP, _VP), 1, ctypes.byref(mon), ctypes.byref(got)) != 0 \
                        or not got.value:
                    break
                if _com(mon, 9, (_VP, _VP, _VP, _VP), None, None, ctypes.byref(bag_id),
                        ctypes.byref(bag)) == 0 and bag:
                    var = VARIANT()
                    if _com(bag, 3, (ctypes.c_wchar_p, _VP, _VP), "FriendlyName", ctypes.byref(var),
                            None) == 0 and var.vt == 8 and var.val:
                        name = ctypes.wstring_at(var.val)
                    ctypes.windll.oleaut32.VariantClear(ctypes.byref(var))
                    _com(bag, 2)
                _com(mon, 2)
                names.append(name)
            _com(found, 2)
        _com(dev, 2)
    except Exception as e:
        applog.log(f"could not read the camera names: {e}")
    return names


def choose_camera(saved, saved_name, names):
    """Which camera to open. Your choice by name first (numbers can swap), then
    by number; nothing chosen yet, or it's missing: Camo, else any camera that
    isn't the laptop's own, else 0."""
    if saved >= 0:
        if saved_name and saved_name in names:
            if saved < len(names) and names[saved] == saved_name:
                return saved                     # two cameras can share a name
            return names.index(saved_name)
        if not names or (saved < len(names) and not saved_name):
            return saved
    for i, n in enumerate(names):
        if "camo" in n.lower():
            return i
    for i, n in enumerate(names):
        if n and not any(b in n.lower() for b in BUILT_IN):
            return i
    return 0


class Camera(threading.Thread):
    def __init__(self, app, opener=None, names=camera_names):
        super().__init__(name="camera", daemon=True)
        self.app, self._opener, self._names = app, opener, names
        self.names = []
        self.live = max(0, app.S["camera"])      # the camera in use
        self.want = None                         # switch to this one
        self.reopen = False                      # R was pressed
        self.generation = 0                      # goes up when the picture's source changes
        self.note = "Starting camera..."         # shown instead of the picture, "" = fine
        self.cap = None
        self._busy_since = None                  # inside a camera call since then
        self._new = threading.Condition()
        self._frame = None
        self._seq = 0

    # ---- for the other threads: none of these ever wait on the camera ----

    def newest(self, seen, timeout):
        """(number, picture, time) newer than `seen`, or None after `timeout`."""
        with self._new:
            if self._seq == seen:
                self._new.wait(timeout)
            return None if self._seq == seen or self._frame is None else (self._seq, *self._frame)

    def wake(self):
        with self._new:
            self._new.notify_all()

    def label(self, i):
        return (self.names[i] if i < len(self.names) else "") or "unknown name"

    def stuck(self):
        t = self._busy_since
        return t is not None and now() - t > STUCK_S

    def reconnect(self):
        if self.stuck():
            self.app.restart = True
            self.app.ask_quit("the camera driver is stuck: starting a fresh copy")
        else:
            self.reopen = True

    def pick(self, i):
        """The drop-down: remember the choice and switch to it."""
        S = self.app.S
        S["camera_name"] = self.names[i] if i < len(self.names) else ""
        S.put("camera", i)
        self.want = i
        if self.stuck():
            self.reconnect()

    # ---- the camera thread ----

    def _call(self, fn):
        self._busy_since = now()
        try:
            return fn()
        except Exception as e:                   # OpenCV turns some driver faults into errors
            applog.log(f"camera call failed: {e}")
            return None
        finally:
            self._busy_since = None

    def _open(self, i):
        self._close()
        if self._opener is None:
            import cv2
            cv2.setNumThreads(1)

            def opener(i):
                c = cv2.VideoCapture(i, cv2.CAP_DSHOW)
                if not c.isOpened():
                    c.release()
                    return None
                for prop, v in ((cv2.CAP_PROP_FRAME_WIDTH, CAM_W), (cv2.CAP_PROP_FRAME_HEIGHT, CAM_H),
                                (cv2.CAP_PROP_FPS, CAM_FPS), (cv2.CAP_PROP_BUFFERSIZE, 1)):
                    c.set(prop, v)
                return c
            self._opener = opener
        t = now()
        self.cap = self._call(lambda: self._opener(i))
        applog.log(f"camera {i} ({self.label(i)}) "
                   + (f"opened in {now() - t:.1f} s" if self.cap is not None else "didn't open"))
        self.generation += 1
        return self.cap is not None

    def _close(self):
        cap, self.cap = self.cap, None
        if cap is not None:
            self._call(cap.release)

    def _first_open(self):
        S = self.app.S
        self.live = choose_camera(S["camera"], S["camera_name"], self.names)
        order = [self.live] + [i for i in range(len(self.names)) if i != self.live]
        for i in order:
            if self.app.quit.is_set():
                return
            if self._open(i):
                self.live = i
                break
        if S["camera"] == self.live and not S["camera_name"] and self.live < len(self.names):
            S.put("camera_name", self.names[self.live])      # from now on, known by name too

    def run(self):
        while not self.app.quit.is_set():
            try:
                self._run()
            except Exception:                    # never leave AirDraw without a camera thread
                applog.error("camera thread: starting it again")
                self.note = "NO CAMERA - retrying"
                self._close()
                self.app.quit.wait(3)

    def _run(self):
        app = self.app
        self.names = self._call(self._names) or []
        applog.log(f"cameras: {self.names}")
        self._first_open()
        applog.stage("camera opened" if self.cap is not None else "no camera opened")
        good = lively = retry_at = now()
        allow, fails, first = FIRST_PICTURE_S, 0, True
        while not app.quit.is_set():
            if self.want is not None:
                want, self.want = self.want, None
                if want != self.live or self.cap is None:
                    self.note = f"Switching to camera {want}..."
                    if self._open(want):
                        self.live = want
                    else:                        # go back, and don't remember it
                        back = self.live
                        self._open(back)
                        app.S["camera_name"] = self.names[back] if back < len(self.names) else ""
                        app.S.put("camera", back)
                    good = lively = retry_at = now()
                    allow, fails = FIRST_PICTURE_S, 0
            t = now()
            stalled = (self.cap is None or t - good > allow) and t - retry_at > RETRY_S[min(fails, len(RETRY_S) - 1)]
            black = t - good < 1 and t - lively > BLACK_S and t - retry_at > (60 if fails else BLACK_S)
            if self.reopen or stalled or black:
                why = "asked" if self.reopen else "no picture" if stalled else "all black"
                self.note = f"Reconnecting camera {self.live}..."
                if self.reopen:
                    self.names = self._call(self._names) or self.names
                    fails = 0
                else:
                    fails += 1
                self.reopen = False
                applog.log(f"reopening camera {self.live} ({why})")
                ok = self._open(self.live)
                retry_at = now()
                if ok:
                    good, allow = now(), FIRST_PICTURE_S
            got = self._call(self.cap.read) if self.cap is not None else None
            if not got or not got[0] or got[1] is None:
                if self.cap is None or (now() - good > STALL_S and not self.note):
                    self.note = "NO CAMERA - retrying"
                app.quit.wait(0.03)
                continue
            frame, good, allow = got[1], now(), STALL_S
            if frame[::16, ::16].max() < 12:     # connected, but sending black
                if good - lively > STALL_S:
                    self.note = "The camera is sending a black picture"
                continue
            lively, fails, self.note = good, 0, ""
            if first:
                first = False
                applog.stage("first camera picture")
            with self._new:
                self._seq += 1
                self._frame = (frame, good)
                self._new.notify_all()
        self._close()
        applog.log("camera released")
