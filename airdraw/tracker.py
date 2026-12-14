"""Finds your hand in the newest camera picture and moves the cursor at once.
Drawing the camera view is left to preview.py, so it can never slow the cursor."""

import math
import os
import threading
import urllib.request

import applog
import winapi
from camera import CAM_H, CAM_W
from cursor import Motion
from state import now

HERE = os.path.dirname(os.path.abspath(__file__))
MODEL = os.path.join(HERE, "hand_landmarker.task")
MODEL_URL = ("https://storage.googleapis.com/mediapipe-models/hand_landmarker/"
             "hand_landmarker/float16/1/hand_landmarker.task")
LOCK_DIST = 0.2        # stay on the hand within this much of where it was (picture widths)
OWNER_S = 0.5          # a hand out of sight this long has left
IDLE_S = 2.0           # no hand this long (or disarmed): look only IDLE_FPS times a second
IDLE_FPS = 15.0
PREVIEW_FPS = 15.0


class HandPicker:
    """Which hand drives. Only one at a time: the one in control keeps it while
    it stays in view, even if the left/right labels swap. Left or Right: the
    other hand is ignored. Either: when the hand in control has been gone for
    half a second, the other one takes over."""

    def __init__(self):
        self.at = None                   # (x, y, time) of the hand in control
        self.changed = False             # a different hand has just taken over

    def pick(self, hands, labels, choice, invert, t):
        """hands: lists of 21 (x, y, z) in 0-1 picture units. -> index or None"""
        self.changed = False
        recent = self.at is not None and t - self.at[2] < OWNER_S
        best = None
        if recent:
            near = [(math.hypot(h[9][0] - self.at[0], h[9][1] - self.at[1]), i)
                    for i, h in enumerate(hands)]
            near = [n for n in near if n[0] < LOCK_DIST]
            best = min(near)[1] if near else None
        if best is None and choice == "Either":
            if not recent and hands:
                best = 0
                self.changed = self.at is not None
        elif best is None:
            for i, name in enumerate(labels):
                if invert:
                    name = "Left" if name == "Right" else "Right"
                if name == choice:
                    best = i
                    break
        if best is not None:
            self.at = (hands[best][9][0], hands[best][9][1], t)
        return best


class HandIO:
    """What cursor.Motion may touch (see cursor.py)."""

    def __init__(self, app):
        self.app = app
        self.work = app.screen.work
        self.cursor_pos = winapi.cursor_pos
        self.mouse_busy = app.mouse_busy
        self.warned = False

    def move(self, x, y):
        if not self.app.hand_blocked() and not winapi.move_to(self.app.screen, x, y) \
                and not self.warned:
            self.warned = True
            applog.log("Windows blocked a mouse move. If the app in front runs as "
                       "administrator, AirDraw must too.")

    def button(self, down):
        if down:
            self.app.space_click = False
        self.app.jobs.put(("down",) if down else ("up",))

    def held(self):
        return self.app.held

    def space_click(self):
        return self.app.space_click


def get_model():
    if not (os.path.exists(MODEL) and os.path.getsize(MODEL) > 100_000):
        applog.log("downloading the hand model (about 7 MB, once only)")
        with urllib.request.urlopen(MODEL_URL, timeout=30) as r, open(MODEL + ".part", "wb") as f:
            while chunk := r.read(1 << 16):
                f.write(chunk)
        os.replace(MODEL + ".part", MODEL)
    return MODEL


class Tracker(threading.Thread):
    def __init__(self, app, camera, preview):
        super().__init__(name="tracker", daemon=True)
        self.app, self.camera, self.preview = app, camera, preview

    def _load(self):
        """The slow part of starting, done while the window is already up."""
        try:
            import cv2
            import mediapipe as mp
            applog.stage("libraries loaded")
        finally:
            self.app.libs_ready.set()            # the hooks wait for this (see input_hooks.py)
        v = mp.tasks.vision
        marker = v.HandLandmarker.create_from_options(v.HandLandmarkerOptions(
            base_options=mp.tasks.BaseOptions(model_asset_path=get_model()),
            running_mode=v.RunningMode.VIDEO, num_hands=2, min_hand_detection_confidence=0.6,
            min_hand_presence_confidence=0.5, min_tracking_confidence=0.5))
        applog.stage("hand model ready")
        return cv2, mp, marker

    def run(self):
        app = self.app
        try:
            cv2, mp, marker = self._load()
        except Exception as e:
            applog.error("hand tracking didn't load")
            app.tracker_note = f"Hand tracking didn't load: {e}"
            return
        app.tracker_note = ""
        picker, motion = HandPicker(), Motion(app.S, HandIO(app), now())
        t0, last_ms, seen, gen = now(), -1, 0, self.camera.generation
        last_t = looked = shown = -1e9
        hand_at, errors, first = now(), 0, True
        stats_t, stats_n, slow = now(), 0, 0.0
        while not app.quit.is_set():
            got = self.camera.newest(seen, 0.25)
            if got is None:
                continue
            seen, frame, t = got
            if gen != self.camera.generation:
                gen = self.camera.generation
                motion.camera_changed()
                picker.at = None
            # save power: nothing is being steered, so look less often
            idle = not app.armed or t - hand_at > IDLE_S
            if idle and not app.held and t - looked < 1.0 / IDLE_FPS - 0.005:
                continue
            looked = t
            try:
                if frame.shape[1] != CAM_W or frame.shape[0] != CAM_H:
                    frame = cv2.resize(frame, (CAM_W, CAM_H))
                frame = cv2.flip(frame, 1)
                ms = last_ms = max(last_ms + 1, int((t - t0) * 1000))
                began = now()
                res = marker.detect_for_video(mp.Image(
                    image_format=mp.ImageFormat.SRGB, data=cv2.cvtColor(frame, cv2.COLOR_BGR2RGB)), ms)
                took = now() - began
                hands = [[(m.x, m.y, m.z) for m in h] for h in res.hand_landmarks]
                labels = [c[0].category_name for c in res.handedness]
                i = picker.pick(hands, labels, app.S["hand"], app.S["invert"], t)
                if picker.changed:
                    motion.hand_changed()
                p = None
                if i is not None:
                    hand_at = t
                    p = [(x * CAM_W, y * CAM_H, z * CAM_W) for x, y, z in hands[i]]
                active = app.active()
                info = motion.step(p, t, CAM_W, CAM_H, active)
                errors = 0
            except Exception:
                errors += 1
                if errors in (1, 100):
                    applog.error("tracking one picture failed")
                continue
            if first:
                first = False
                applog.stage("tracking")
            fps = 1.0 / max(t - last_t, 1e-6)
            app.fps = fps if app.fps == 0 else 0.9 * app.fps + 0.1 * fps
            last_t = t
            cx, cy = winapi.cursor_pos()
            app.rows.append({"t": round(t - t0, 3), "active": int(active), "hands_seen": len(hands),
                             "labels": " ".join(f"{c[0].category_name}{c[0].score:.2f}"
                                                for c in res.handedness),
                             "picked": int(p is not None),
                             "hand_x": round(p[9][0]) if p else "", "hand_y": round(p[9][1]) if p else "",
                             **info["rec"], "cursor_x": int(cx), "cursor_y": int(cy),
                             "delay_ms": round((now() - t) * 1000, 1)})
            if t - shown >= 1.0 / PREVIEW_FPS - 0.005 or app.log_wanted:
                shown = t
                self.preview.offer(frame, p, info)
            stats_n, slow = stats_n + 1, max(slow, took)
            if now() - stats_t >= 30:
                applog.log(f"tracking {stats_n / (now() - stats_t):.1f} fps"
                           f"{' (resting speed)' if idle else ''}, slowest look {slow * 1000:.0f} ms")
                stats_t, stats_n, slow = now(), 0, 0.0
