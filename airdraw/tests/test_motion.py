"""Does it still feel the same? Runs the OLD program's real frame loop and the new
cursor.Motion side by side on the same made-up hand, and compares every single
cursor position and button press. No camera, mouse or window is touched."""

import importlib.util
import json
import math
import os
import random
import shutil
import sys
import tempfile
import types
import unittest

HERE = os.path.dirname(os.path.abspath(__file__))
APP = os.path.dirname(HERE)
sys.path.insert(0, APP)

from cursor import Motion  # noqa: E402
from settings import DEFAULTS, Settings  # noqa: E402

W, H, WORK = 640, 480, [0, 0, 1366, 728]
YOURS = os.path.join(APP, "settings-backup-2026-12-09", "airdraw_settings.json")


def load_old():
    """The old airdraw.py as a module, from a copy in a temporary folder."""
    folder = tempfile.mkdtemp(prefix="airdraw-test-")
    path = os.path.join(folder, "old_airdraw_copy.py")
    shutil.copy(os.path.join(APP, "airdraw_old.py"), path)
    out, err = sys.stdout, sys.stderr
    spec = importlib.util.spec_from_file_location("old_airdraw_copy", path)
    mod = importlib.util.module_from_spec(spec)
    try:
        spec.loader.exec_module(mod)
    finally:
        sys.stdout, sys.stderr = out, err
    return mod


def hand_points(x, y, size, curl, turn, lean):
    """21 points of a simple hand. curl 0 = open, 1 = fist; turn = degrees
    about the arm (twist); lean = degrees forward (tilt). 0-1 picture units."""
    pts = [(0.0, 0.0, 0.0)]
    for across, length in ((-0.45, 0.6), (-0.28, 1.0), (0.0, 1.0), (0.22, 0.95), (0.42, 0.85)):
        for k, along in enumerate((0.0, 0.45, 0.7, 0.95)):
            reach = length * (1 + along * (1 - 1.35 * curl))
            pts.append((across, -reach, -0.3 * curl * k * 0.3))
    a, b = math.radians(turn), math.radians(lean)
    out = []
    for px, py, pz in pts:
        px, pz = px * math.cos(a) + pz * math.sin(a), -px * math.sin(a) + pz * math.cos(a)
        py, pz = py * math.cos(b) - pz * math.sin(b), py * math.sin(b) + pz * math.cos(b)
        out.append((x + px * size * H / W, y + (py + 0.6) * size, pz * size * H / W))
    return out


def script(seed, frames):
    """A made-up session: one dict per frame."""
    r = random.Random(seed)
    x, y, vx, vy, size, turn, lean = 0.5, 0.5, 0.0, 0.0, 0.2, 0.0, 0.0
    t, curl, curl_to, turn_to, lean_to, pen = 1000.0, 0.0, 0.0, 0.0, 0.0, False
    gone = busy = 0
    armed, speed = True, 0.01
    for n in range(frames):
        if r.random() < 0.03:
            speed = r.choice((0.0, 0.001, 0.004, 0.015, 0.04))
        vx = 0.8 * vx + r.gauss(0, speed)
        vy = 0.8 * vy + r.gauss(0, speed)
        if not 0.1 < x + vx < 0.9:
            vx = -vx
        if not 0.1 < y + vy < 0.9:
            vy = -vy
        x, y = x + vx, y + vy
        size = min(0.35, max(0.12, size + r.gauss(0, 0.002)))
        if n > 60:
            if r.random() < 0.02:
                curl_to = r.choice((0.0, 0.0, 0.5, 1.0))
            if r.random() < 0.02:
                turn_to = r.choice((0.0, 0.0, 30.0, 85.0))
            if r.random() < 0.02:
                lean_to = r.uniform(-40, 40)
            if r.random() < 0.02:
                pen = not pen
            if r.random() < 0.004:
                gone = r.randint(1, 30)
            if r.random() < 0.006:
                busy = r.randint(1, 40)
            if r.random() < 0.004:
                armed = not armed
        curl += (curl_to - curl) * 0.3
        turn += (turn_to - turn) * 0.25
        lean += (lean_to - lean) * 0.2
        gone, busy = max(0, gone - 1), max(0, busy - 1)
        t += r.choice((0.033, 0.033, 0.034, 0.05, 0.07))
        yield {"t": t, "hand": None if gone else hand_points(x, y, size, curl, turn, lean),
               "pen": pen, "click": seed % 5 == 4, "busy": bool(busy), "armed": armed,
               "jump": (r.uniform(50, 1300), r.uniform(50, 700)) if busy == 1 else None}


class World:
    """A pretend mouse: where the cursor is, whether the button is held."""

    def __init__(self):
        self.at, self.held, self.twist, self.log = (683.0, 384.0), False, False, []
        self.busy = self.click = False

    def move(self, x, y):
        self.at = (float(min(max(x, WORK[0]), WORK[2] - 1)), float(min(max(y, WORK[1]), WORK[3] - 1)))
        self.log.append((x, y))

    def button(self, down):
        self.twist = down
        self.log.append("down" if down else "up")

    def begin(self, f):
        self.busy, self.click = f["busy"], f["click"]
        self.held = f["pen"] or self.twist
        if f["jump"]:                    # the real mouse left the cursor somewhere else
            self.at = f["jump"]


def run_new(S, frames):
    world, out = World(), []
    io = types.SimpleNamespace(
        work=WORK, cursor_pos=lambda: world.at, move=world.move, button=world.button,
        held=lambda: world.held, space_click=lambda: world.click, mouse_busy=lambda: world.busy)
    motion = None
    for f in frames:
        if motion is None:
            motion = Motion(S, io, f["t"])
            continue
        world.begin(f)
        p = f["hand"] and [(x * W, y * H, z * W) for x, y, z in f["hand"]]
        motion.step(p, f["t"], W, H, f["armed"])
        out.append(list(world.log))
        world.log.clear()
    return out


def run_old(old, S, frames):
    import numpy as np
    world, clock, current, out = World(), [0.0], [None], []
    old.S.clear()
    old.S.update({k: S[k] for k in old.DEFAULTS}, armed=False)
    old.time = types.SimpleNamespace(time=lambda: clock[0], sleep=lambda s: None,
                                     strftime=lambda *a: "")
    old.load_settings = old.load_spots = old.save_settings = old.refresh_work_area = lambda: None
    old.start_hotkey = old.cleanup = old.stop_helpers = lambda *a: None
    old.start_space_click = lambda: None
    old.get_model = lambda: ""
    old.scan_cameras = lambda: [0]
    picture = np.full((H, W, 3), 90, np.uint8)
    old.open_camera = lambda i: types.SimpleNamespace(read=lambda: (True, picture.copy()),
                                                      release=lambda: None)
    old.WORK[:] = WORK
    old.move, old.cursor_pos = world.move, lambda: world.at
    old.real_mouse_busy = lambda: world.busy
    old._space_q = types.SimpleNamespace(put=lambda w: world.button(w == "down"))
    old.print = lambda *a, **k: None

    def detect(image, ms):
        h = current[0]["hand"]
        point = lambda q: types.SimpleNamespace(x=q[0], y=q[1], z=q[2])
        label = types.SimpleNamespace(
            category_name={"Left": "Right", "Right": "Left"}[S["hand"]] if S["invert"] else S["hand"],
            score=0.9)
        return types.SimpleNamespace(hand_landmarks=[[point(q) for q in h]] if h else [],
                                     handedness=[[label]] if h else [])
    any_ = lambda *a, **k: None
    marker = types.SimpleNamespace(detect_for_video=detect, close=any_)
    old.mp = types.SimpleNamespace(
        Image=any_, ImageFormat=types.SimpleNamespace(SRGB=1),
        tasks=types.SimpleNamespace(BaseOptions=any_, vision=types.SimpleNamespace(
            HandLandmarkerOptions=any_, RunningMode=types.SimpleNamespace(VIDEO=1),
            HandLandmarker=types.SimpleNamespace(create_from_options=lambda o: marker))))
    loop = None
    for f in frames:
        clock[0], current[0] = f["t"], f
        if loop is None:
            loop = old.frame_loop()
            next(loop)
            continue
        world.begin(f)
        old._held, old.SPACE["click"], old.S["armed"] = world.held, f["click"], f["armed"]
        while next(loop)[0] != "frame":
            pass
        out.append(list(world.log))
        world.log.clear()
    loop.close()
    return out


def all_settings():
    with open(YOURS, encoding="utf-8") as f:
        yours = {**DEFAULTS, **json.load(f)}
    yield "your settings", yours
    yield "yours + axis lock", {**yours, "axis_lock": True}
    yield "yours + axis lock + short strokes", {**yours, "axis_lock": True, "stroke_px": 8}
    yield "yours without precision", {**yours, "precision": False}
    yield "old defaults (twist, tilt, strokes, lock)", dict(DEFAULTS)
    yield "everything flipped", {**DEFAULTS, "flip_ud": True, "invert": False, "precision": False,
                                 "depth_steady": False, "clutch": False}
    r = random.Random(7)
    for n in range(14):
        s = dict(DEFAULTS)
        for k in ("flip_ud", "precision", "clutch", "twist", "tilt", "axis_lock", "depth_steady"):
            s[k] = r.random() < 0.6
        s.update(cutoff=r.uniform(0.3, 3), margin=r.uniform(0, 0.3), shift_x=r.uniform(-0.2, 0.2),
                 shift_y=r.uniform(-0.2, 0.2), prec_pct=r.randint(5, 100), accel=r.randint(0, 100),
                 max_speed=r.randint(100, 400), stroke_px=r.choice((0, 0, 4, 12, 40)),
                 lock_px=r.randint(2, 40), axis_pause_ms=r.randint(50, 1000),
                 settle_ms=r.randint(0, 500), twist_angle=r.randint(30, 85))
        yield f"random settings {n}", s


class SameFeel(unittest.TestCase):
    def test_every_cursor_position_matches_the_old_program(self):
        old, moves, twists = load_old(), 0, 0
        for seed, (name, values) in enumerate(all_settings()):
            with self.subTest(name):
                S = Settings(tempfile.gettempdir())
                S.update(values)
                S.fix()
                frames = list(script(seed, 1500))
                new, was = run_new(S, frames), run_old(old, S, frames)
                for n, (a, b) in enumerate(zip(new, was)):
                    self.assertEqual(a, b, f"{name}: frame {n}")
                self.assertEqual(len(new), len(was))
                count = sum(len(f) for f in new)
                self.assertGreater(count, 100, "the made-up hand should have moved the cursor")
                moves += count
                twists += sum(f.count("down") for f in new)
        self.assertGreater(twists, 5, "twist clicks should have been tried")
        print(f"\n{moves} cursor moves and {twists} twist clicks identical to the old program")


if __name__ == "__main__":
    unittest.main()
