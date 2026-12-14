"""One store for everything AirDraw remembers.

airdraw_settings.json     your settings; same file and names as the old version
airdraw_tool_spots.json   the old version's taught spots: read once, never changed
airdraw_spots.json        the new spots, measured from the Paint window's own
                          corner and kept per window width, because Paint
                          rearranges its toolbar when the width changes

Files are written to a temporary file first and then renamed, so a crash while
saving can't damage them."""

import json
import os
import threading
import time

import applog
from winapi import clamp

HERE = os.path.dirname(os.path.abspath(__file__))
LETTER_KEYS = ["M", "N", "J", "K", "T", "U", "Y"]      # allowed for magnifier / voice
PAN_BUTTONS = ["Both", "Back only", "Forward only"]

DEFAULTS = {
    "hand": "Right",         # "Left", "Right" or "Either"
    "invert": True,          # camera flip left/right (swaps the hand labels)
    "flip_ud": False,        # hand up moves the cursor down
    "cutoff": 1.86,          # smoothing (lower = steadier)
    "margin": 0.24,          # unused border around the camera view
    "shift_x": 0.05, "shift_y": 0.0,                   # zone moved right / up (fractions)
    "up_ratio": 1.15,        # how straight a finger must be to count as up
    "precision": True, "prec_pct": 44, "accel": 50, "max_speed": 200,
    "stroke_px": 8,          # while drawing: px per small hand move, 0 = off
    "clutch": True, "settle_ms": 150,
    "mag_key": "M", "mag_zoom": 8, "mag_size": 160, "mag_dock": True, "mag_dx": 0, "mag_dy": 0,
    "voice_key": "T",
    "twist": True, "twist_angle": 60, "twist_settle_ms": 150,
    "tilt": True, "tilt_px": 80, "tilt_dz": 15,
    "draw_mode": True,
    "axis_lock": True, "lock_px": 8, "axis_pause_ms": 150,
    "depth_steady": True,
    "mouse_wins": True, "mouse_wait_ms": 1000,
    "swatch_first": [], "swatch_last": [],             # only for the old version
    "camera": -1,            # camera number, -1 = not chosen yet
    # new in the rewrite
    "camera_name": "",       # numbers can swap when a camera is plugged in, names don't
    "pan_on": True, "pan_speed": 100, "pan_invert": False, "pan_buttons": "Both",
    "verbose_log": False,
}

LIMITS = {"cutoff": (0.15, 3.0), "margin": (0.0, 0.3), "shift_x": (-0.5, 0.5),
          "shift_y": (-0.5, 0.5), "up_ratio": (1.0, 1.5), "prec_pct": (5, 100), "accel": (0, 100),
          "max_speed": (100, 400), "stroke_px": (0, 40), "lock_px": (2, 40),
          "axis_pause_ms": (50, 1000), "settle_ms": (0, 500), "tilt_px": (0, 400),
          "twist_angle": (30, 85), "mag_zoom": (2, 16), "mag_size": (80, 320),
          "mag_dx": (-1500, 1500), "mag_dy": (-1000, 1000), "twist_settle_ms": (0, 500),
          "tilt_dz": (0, 45), "camera": (-1, 9), "mouse_wait_ms": (200, 3000),
          "pan_speed": (25, 500)}


def write_json(path, data):
    with open(path + ".part", "w", encoding="utf-8") as f:
        json.dump(data, f, indent=2)
        f.flush()
        os.fsync(f.fileno())
    os.replace(path + ".part", path)


class Settings(dict):
    """The settings, as a dictionary. Use put() to change one."""

    def __init__(self, folder=HERE):
        super().__init__(DEFAULTS)
        self.file = os.path.join(folder, "airdraw_settings.json")
        self.dirty_at = None
        self._lock = threading.Lock()
        self._extra = {}                 # settings we don't know: kept as they are

    def load(self):
        try:
            with open(self.file, "r", encoding="utf-8") as f:
                saved = json.load(f)
            for k, v in saved.items():
                if k not in DEFAULTS:
                    self._extra[k] = v
                elif type(v) is type(DEFAULTS[k]):
                    self[k] = v
                elif isinstance(DEFAULTS[k], float) and type(v) is int:
                    self[k] = float(v)
            applog.log("settings loaded")
        except FileNotFoundError:
            applog.log("no settings file yet: using defaults")
        except Exception as e:
            applog.log(f"could not read the settings ({e}): using defaults")
            try:                         # never overwrite a damaged file: keep it to look at
                os.replace(self.file, self.file + f".damaged-{time.strftime('%Y%m%d-%H%M%S')}")
            except OSError:
                pass
        self.fix()
        return self

    def fix(self):
        for k, (lo, hi) in LIMITS.items():
            self[k] = type(DEFAULTS[k])(clamp(self[k], lo, hi))
        if self["hand"] not in ("Left", "Right", "Either"):
            self["hand"] = "Right"
        if self["pan_buttons"] not in PAN_BUTTONS:
            self["pan_buttons"] = "Both"
        if self["mag_key"] not in LETTER_KEYS:
            self["mag_key"] = "M"
        if self["voice_key"] not in LETTER_KEYS:
            self["voice_key"] = "T"
        if self["voice_key"] == self["mag_key"]:
            self["voice_key"] = next(k for k in ("T", "Y", "U") if k != self["mag_key"])
        applog.verbose = self["verbose_log"]

    def put(self, key, value):
        # picking the other one's key swaps the magnifier and voice keys
        other = {"mag_key": "voice_key", "voice_key": "mag_key"}.get(key)
        if other and self[other] == value:
            self[other] = self[key]
        self[key] = value
        self.fix()
        self.dirty_at = time.perf_counter()

    def save_if_due(self, wait=0.8):
        """Saved a moment after the last change, so dragging a slider
        doesn't write the file over and over."""
        if self.dirty_at is not None and time.perf_counter() - self.dirty_at >= wait:
            self.save()

    def save(self):
        with self._lock:
            self.dirty_at = None
            try:
                write_json(self.file, {**self._extra, **{k: self[k] for k in DEFAULTS}})
            except Exception as e:
                applog.log(f"could not save the settings: {e}")


TOOL_SPOTS = ["pencil", "fill", "text", "eraser", "color picker", "brush", "spray",
              "line", "curve", "oval", "rectangle", "triangle"]
CUSTOM_SPOTS = [f"custom {k}" for k in range(1, 11)]
SWATCH_SPOTS = ["swatch first", "swatch last"]


class Spots:
    """Where Paint's buttons are: only the backup for when Paint can't be read."""

    def __init__(self, folder=HERE):
        self.file = os.path.join(folder, "airdraw_spots.json")
        self.old_file = os.path.join(folder, "airdraw_tool_spots.json")
        self.by_width = {}               # "window width" -> {name: [x, y] from its corner}
        self.dirty = False
        self._lock = threading.Lock()

    def load(self, settings, full_box):
        """full_box: (left, top, width) of a maximized Paint window's inside.
        The old spots were taught with Paint maximized."""
        by_width = {}
        try:
            with open(self.file, "r", encoding="utf-8") as f:
                for width, spots in json.load(f).items():
                    by_width[str(int(width))] = {
                        str(k): [int(v[0]), int(v[1])] for k, v in spots.items()}
            self.by_width = by_width
            return self
        except FileNotFoundError:
            pass
        except Exception as e:
            applog.log(f"could not read the spots ({e})")
        old = {}
        try:
            with open(self.old_file, "r", encoding="utf-8") as f:
                old = {k: v for k, v in json.load(f).items()
                       if k in TOOL_SPOTS or k in CUSTOM_SPOTS}
        except FileNotFoundError:
            pass
        except Exception as e:
            applog.log(f"could not read the old spots ({e})")
        for name, key in zip(SWATCH_SPOTS, ("swatch_first", "swatch_last")):
            if len(settings[key]) == 2:
                old[name] = settings[key]
        left, top, width = full_box
        self.by_width = {}
        if old:
            self.by_width[str(width)] = {k: [int(v[0]) - left, int(v[1]) - top]
                                         for k, v in old.items()}
            self.dirty = True
            applog.log(f"carried over {len(old)} taught spots")
        return self

    def get(self, box, name):
        """box = winapi.client_box(Paint window). Screen (x, y), or None."""
        s = self.by_width.get(str(box[2]), {}).get(name)
        if s is None or not (0 <= s[0] < box[2] and 0 <= s[1] < box[3]):
            return None
        return box[0] + s[0], box[1] + s[1]

    def put(self, box, name, x, y):
        s = self.by_width.setdefault(str(box[2]), {})
        new = [int(x - box[0]), int(y - box[1])]
        if s.get(name) != new:
            s[name] = new
            self.dirty = True

    def drop(self, box, name):
        if self.by_width.get(str(box[2]), {}).pop(name, None) is not None:
            self.dirty = True

    def saved(self, names):
        have = set()
        for s in list(self.by_width.values()):
            have.update(list(s))
        return sum(1 for n in names if n in have)

    def save_if_due(self):
        if not self.dirty:
            return
        with self._lock:
            self.dirty = False
            try:
                write_json(self.file, {w: dict(s) for w, s in list(self.by_width.items())})
            except Exception as e:
                applog.log(f"could not save the spots: {e}")
