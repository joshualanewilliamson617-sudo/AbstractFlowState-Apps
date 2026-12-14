"""Turns a hand into cursor movement: smoothing, precision, acceleration, short
strokes, axis lock, the fist clutch, tilt and twist.

The maths is the old version's, step for step, so your settings feel the same
(tests/test_motion.py runs both side by side and compares every cursor position).
This module does no waiting and no drawing. It reaches the outside only through
`io`, which has:
    cursor_pos() -> (x, y)      move(x, y)         button(down)
    held() space_click() mouse_busy()              work [l, t, r, b]
Which rule beats which is written down in state.py."""

import math
from collections import deque

from winapi import clamp

BETA = 0.015           # responsiveness on fast moves
DRAW_STEADY = 0.55     # extra smoothing while the pen is down
FOLD_GAP = 0.15        # a finger counts as folded this far below "Finger straightness"
SMALL_MOVE = 0.10      # a "small hand move" = 10% of your hand size, about 1 cm
CLUTCH_S = 0.12        # a fist (or an open hand) must last this long to switch the clutch
DEPTH_REF_S = 20.0     # depth steady: your usual hand size is averaged over this long
ACCEL_FROM = 0.25      # accel: hand speeds below this (screen widths a second) stay precise
ACCEL_K = 3.0          # accel: how fast the speed-up builds at "Accel" 100
TWIST_HYST = 15.0      # twist: release 15 degrees short of the press angle (no flicker)
TWIST_RATE = 120.0     # twist: turning faster than this (degrees a second) = rotating
TWIST_LEARN_S = 1.0    # twist: watch the palm this long first, to learn which side is which
TWIST_LOST_S = 0.4     # twist: hand gone this long while pressed = let go
AXIS_STILL_PX = 3      # axis lock: moving less than this counts as a pause
TURN_S = 0.35          # axis lock: "recent movement" = the last ~0.35 s
PALM = (0, 5, 9, 13, 17)         # wrist and the four finger-base knuckles


def dist(a, b):
    return math.hypot(a[0] - b[0], a[1] - b[1])


def dist3(a, b):
    return math.sqrt((a[0] - b[0]) ** 2 + (a[1] - b[1]) ** 2 + (a[2] - b[2]) ** 2)


def catmull(a, b, c, d, t):
    """A smooth curve from b to c."""
    t2, t3 = t * t, t * t * t
    return tuple(0.5 * ((2 * b[i]) + (-a[i] + c[i]) * t
                        + (2 * a[i] - 5 * b[i] + 4 * c[i] - d[i]) * t2
                        + (-a[i] + 3 * b[i] - 3 * c[i] + d[i]) * t3) for i in (0, 1))


class OneEuro:
    """Smooths hard when your hand is nearly still, and gets out of the way
    when you move fast. The standard fix for pointer jitter."""

    def __init__(self, cutoff, beta=BETA):
        self.cutoff, self.beta = cutoff, beta
        self.reset()

    def reset(self):
        self.x = self.t = None
        self.dx = 0.0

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


def palm_normal(p):
    """The way the palm faces: wrist->index base x wrist->pinky base."""
    a = [p[5][i] - p[0][i] for i in range(3)]
    b = [p[17][i] - p[0][i] for i in range(3)]
    return a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]


class AxisLock:
    """While drawing: hold still until the line has moved "Lock threshold px",
    then keep it exactly flat or upright. Turning clearly onto the other axis
    switches there from the corner, and a pause ends the line so the next move
    picks afresh. (tx, ty) is the hand's own, unlocked point."""

    def __init__(self, start, now):
        self.start = (round(start[0]), round(start[1]))     # where this line began
        self.ref = self.start            # the hand's point that matches `start`
        self.axis = None                 # "h" flat, "v" upright
        self.out = None                  # where the locked line last put the cursor
        self.turn = None                 # a point trailing the hand, to spot a turn
        self.still, self.still_t = None, now
        self.fix = None                  # ("h", y) or ("v", x): that pixel never changes

    def step(self, tx, ty, now, dt, lock_px, pause_s):
        """-> (x, y, new_line)"""
        if self.turn is None:
            self.turn = [tx, ty]
        rdx, rdy = tx - self.turn[0], ty - self.turn[1]
        a = min(1.0, dt / TURN_S)
        self.turn[0] += (tx - self.turn[0]) * a
        self.turn[1] += (ty - self.turn[1]) * a
        new_line = False
        if self.still is None or math.hypot(tx - self.still[0], ty - self.still[1]) >= AXIS_STILL_PX:
            self.still, self.still_t = (tx, ty), now
        elif self.axis is not None and now - self.still_t >= pause_s:
            self.start, self.ref, self.axis = self.out, (tx, ty), None
            self.turn, new_line = [tx, ty], True
        s, r = self.start, self.ref
        if self.axis is None:
            dx, dy = tx - r[0], ty - r[1]
            if math.hypot(dx, dy) >= lock_px:
                self.axis = "h" if abs(dx) >= abs(dy) else "v"
                new_line = True
        elif self.axis == "h" and abs(rdy) >= lock_px and abs(rdy) >= 2 * abs(rdx):
            self.start, self.ref = (round(s[0] + tx - r[0]), s[1]), (tx, ty - rdy)
            self.axis, new_line = "v", True
        elif self.axis == "v" and abs(rdx) >= lock_px and abs(rdx) >= 2 * abs(rdy):
            self.start, self.ref = (s[0], round(s[1] + ty - r[1])), (tx - rdx, ty)
            self.axis, new_line = "h", True
        s, r = self.start, self.ref
        if self.axis == "h":
            x, y = s[0] + tx - r[0], s[1]
        elif self.axis == "v":
            x, y = s[0], s[1] + ty - r[1]
        else:
            x, y = s
        self.out = (round(x), round(y))
        self.fix = (("h", s[1]) if self.axis == "h" else ("v", s[0]) if self.axis == "v" else None)
        return self.out[0], self.out[1], new_line


class Motion:
    def __init__(self, S, io, now):
        self.S, self.io = S, io
        self.fx, self.fy = OneEuro(S["cutoff"]), OneEuro(S["cutoff"])      # the zone position
        self.sfx, self.sfy = OneEuro(S["cutoff"]), OneEuro(S["cutoff"])    # short strokes
        self.spline = deque(maxlen=4)
        self.last = now
        self.pen = False                 # the button was down last frame
        self.offset = [0.0, 0.0]         # glides back to nothing after a stroke
        self.prec_prev = self.prec_cur = None
        self.stroke_cur = self.stroke_prev = None
        self.hand_size = self.depth_ref = None
        self.clutched = False
        self.fist_since = self.open_since = None
        self.settle_until = -1e9
        self.resume = False              # re-anchor to the real cursor once unfrozen
        self.clutch_off = [0.0, 0.0]
        self.lock = None                 # AxisLock while the button is down
        self.acc_v = None
        self.tilt = None
        self.twist_down = False
        self.face_cal = self.face_seen = 0.0
        self.face_prev, self.face_rate = None, 0.0
        self.rot_until = -1e9
        self.use_wrist, self.aim_shift = False, [0.0, 0.0]
        self.seen_at = None

    def camera_changed(self):
        """A different picture: forget where the hand was."""
        self.fx.reset()
        self.fy.reset()
        self.spline.clear()
        self.stroke_cur = self.prec_prev = self.hand_size = self.depth_ref = None

    def hand_changed(self):
        """The other hand took over: carry on from where the cursor is."""
        self.camera_changed()
        self.resume = True
        self.clutched = False
        self.fist_since = self.open_since = None
        self.face_cal = self.face_seen = 0.0     # the other hand's palm faces the other way
        self.face_prev, self.face_rate = None, 0.0
        self.use_wrist, self.aim_shift = False, [0.0, 0.0]
        self.tilt = None

    def step(self, p, now, w, h, active):
        """One camera frame. p = 21 (x, y, z) points in picture pixels, or None
        for no hand. Moves the cursor, and returns what happened (for the
        camera view and the F9 log)."""
        S, io = self.S, self.io
        dt = now - self.last
        self.fx.cutoff = self.fy.cutoff = S["cutoff"]
        self.sfx.cutoff = self.sfy.cutoff = S["cutoff"] * DRAW_STEADY
        info = {"hold": False, "pen": False, "clutched": self.clutched, "mouse_busy": False,
                "rotating": False, "twist_down": False, "angle": None, "tilt": None,
                "nudge": (0.0, 0.0), "axis": None, "palm": None, "fingers": None, "rec": {}}
        if p is not None:
            self.seen_at = now
        if self.twist_down and (not active or not S["twist"] or (
                p is None and (self.seen_at is None or now - self.seen_at > TWIST_LOST_S))):
            self.twist_down = False      # disarmed, twist off, or the hand is gone: let go
            io.button(False)

        # --- did the button go down or up since the last frame? ---
        down = io.held()
        started, ended_at = down and not self.pen, None
        if started:
            start = io.cursor_pos()      # pressed right where the cursor is
            self.spline.clear()
            self.spline.append(start)
            self.stroke_cur, self.stroke_prev = [start[0], start[1]], None
            self.sfx.reset()
            self.sfy.reset()
            self.lock = AxisLock(start, now)
        if self.pen and not down:
            if self.stroke_cur is not None and S["stroke_px"] > 0:
                # carry on from where the stroke (or its locked line) ended
                ended_at = (list(self.lock.out) if self.lock is not None and self.lock.out is not None
                            else self.stroke_cur)
                if S["precision"]:
                    self.prec_cur, self.prec_prev = list(ended_at), None
            self.stroke_cur = None
            self.spline.clear()
        self.pen = down

        if p is None:
            self._no_hand()
        else:
            self._hand(p, now, dt, w, h, active, started, ended_at, info)
        self.last = now
        info["pen"] = self.pen
        info["twist_down"] = self.twist_down
        info["clutched"] = self.clutched
        info["axis"] = self.lock.axis if self.lock is not None else None
        return info

    def _no_hand(self):
        self.fx.reset()
        self.fy.reset()
        self.spline.clear()
        self.offset[:] = [0.0, 0.0]
        self.prec_prev = self.hand_size = None
        self.fist_since = self.open_since = None     # a clutch stays until an open hand is back
        self.face_prev, self.face_rate = None, 0.0
        self.use_wrist, self.aim_shift = False, [0.0, 0.0]
        if self.pen and self.stroke_cur is not None:
            self.prec_cur = None
        self.stroke_cur = None

    def _hand(self, p, now, dt, w, h, active, started, ended_at, info):
        S, io, work, pen = self.S, self.io, self.io.work, self.pen
        size = max(dist(p[0], p[9]), 1e-3)
        self.hand_size = size if self.hand_size is None else 0.85 * self.hand_size + 0.15 * size
        # how straight each finger is: index, middle, ring, pinky
        four = [dist3(p[tip], p[0]) / max(dist3(p[mid], p[0]), 1e-3)
                for mid, tip in ((6, 8), (10, 12), (14, 16), (18, 20))]
        palm = (sum(p[i][0] for i in PALM) / 5, sum(p[i][1] for i in PALM) / 5)
        angle = self._facing(p, now, dt)
        aim = self._aim(p, palm, now)

        # Depth steady: things drift outward from the middle of the picture as
        # they come closer. Scaling by (usual hand size / size now) cancels it.
        self.depth_ref = self.hand_size if self.depth_ref is None else \
            self.depth_ref + (self.hand_size - self.depth_ref) * min(1.0, dt / DEPTH_REF_S)
        dk = clamp(self.depth_ref / self.hand_size if S["depth_steady"] else 1.0, 0.6, 1.6)
        aim = (w / 2 + (aim[0] - w / 2) * dk, h / 2 + (aim[1] - h / 2) * dk)

        # the zone -> the screen minus the taskbar
        x0, y0, x1, y1 = zone(S, w, h)
        mx = work[0] + clamp((aim[0] - x0) / max(x1 - x0, 1), 0, 1) * (work[2] - work[0] - 1)
        fy = clamp((aim[1] - y0) / max(y1 - y0, 1), 0, 1)
        my = work[1] + (1 - fy if S["flip_ud"] else fy) * (work[3] - work[1] - 1)
        info["rec"].update(palm_x=round(aim[0]), palm_y=round(aim[1]), size=round(self.hand_size, 1),
                           depth_k=round(dk, 3), zone_x=round(mx), zone_y=round(my))
        mx = self.fx(mx, now, DRAW_STEADY if pen else 1.0)
        my = self.fy(my, now, DRAW_STEADY if pen else 1.0)

        hold, closing = self._clutch(four, now)
        busy = io.mouse_busy()
        hold = hold or busy
        if angle is not None:
            hold = hold or now < self.rot_until
            if active and not self.twist_down and not busy and angle >= S["twist_angle"]:
                self.twist_down = True
                io.button(True)
            elif self.twist_down and angle <= S["twist_angle"] - TWIST_HYST:
                self.twist_down = False
                io.button(False)
        self.resume = self.resume or hold
        if self.resume and not hold:     # unfrozen: carry on from the real cursor
            self.resume = False
            here = io.cursor_pos()
            if S["precision"]:
                self.prec_cur, self.prec_prev = list(here), None
            else:
                self.clutch_off[:] = [here[0] - mx, here[1] - my]
            self.offset[:] = [0.0, 0.0]

        nudge = self._tilt(p, dt, active and not hold and not pen)
        if S["precision"]:
            mx, my = self._precision(mx, my, dt, nudge, hold)
        else:
            self.prec_prev = self.prec_cur = None
            self.clutch_off[0] = clamp(self.clutch_off[0] + nudge[0], work[0] - mx, work[2] - 1 - mx)
            self.clutch_off[1] = clamp(self.clutch_off[1] + nudge[1], work[1] - my, work[3] - 1 - my)
            mx, my = self._keep(mx + self.clutch_off[0], my + self.clutch_off[1])

        if started:                      # the stroke starts where the cursor is
            self.offset[:] = [self.stroke_cur[0] - mx, self.stroke_cur[1] - my]
        if ended_at is not None:
            self.offset[:] = [ended_at[0] - mx, ended_at[1] - my]

        if active and not hold:
            sent = self._move(mx, my, aim, now, dt)
            info["rec"].update(sent_x=int(sent[0]), sent_y=int(sent[1]))
        elif not active and S["precision"]:
            self.prec_cur = None         # the cursor is yours again

        info.update(hold=hold, mouse_busy=busy, rotating=S["twist"] and now < self.rot_until,
                    angle=angle, tilt=self.tilt, nudge=nudge, palm=palm, fingers=four)
        info["rec"].update(
            fingers=" ".join(f"{u:.2f}" for u in four), clutched=int(self.clutched),
            closing=int(closing), hold=int(hold), rotating=int(now < self.rot_until),
            twist_ang="" if angle is None else round(angle), twist_down=int(self.twist_down),
            pen=int(pen), real_mouse=int(busy))

    def _keep(self, x, y):
        k = self.io.work
        return clamp(x, k[0], k[2] - 1), clamp(y, k[1], k[3] - 1)

    def _facing(self, p, now, dt):
        """Twist click: how far the palm is turned (0 = palm on, 90 = edge on),
        None until it has learned which side is your palm."""
        S = self.S
        if not S["twist"]:
            return None
        n = palm_normal(p)
        raw = n[2] / max(math.sqrt(n[0] ** 2 + n[1] ** 2 + n[2] ** 2), 1e-6)
        if not self.twist_down and abs(raw) > 0.5:
            d = min(dt, 0.1)
            self.face_cal += (raw - self.face_cal) * min(1.0, d / 5.0)
            self.face_seen += d
        if self.face_seen < TWIST_LEARN_S or abs(self.face_cal) <= 0.1:
            return None
        angle = math.degrees(math.acos(clamp(raw if self.face_cal > 0 else -raw, -1.0, 1.0)))
        if self.face_prev is not None:
            rate = abs(angle - self.face_prev) / max(dt, 1e-3)
            self.face_rate += (rate - self.face_rate) * 0.6
        self.face_prev = angle
        if self.face_rate > TWIST_RATE:
            self.rot_until = now + S["twist_settle_ms"] / 1000.0
        return angle

    def _aim(self, p, palm, now):
        """The point the cursor follows: the middle of the palm. While twisting
        it's the wrist, which stays put as the hand turns; each switch is
        shifted so that nothing jumps."""
        wrist = self.S["twist"] and (self.twist_down or now < self.rot_until)
        sx, sy = self.aim_shift
        if wrist != self.use_wrist:
            old, new = (palm, p[0]) if wrist else (p[0], palm)
            sx, sy = self.aim_shift = [old[0] + sx - new[0], old[1] + sy - new[1]]
            self.use_wrist = wrist
        at = p[0] if self.use_wrist else palm
        return at[0] + sx, at[1] + sy

    def _clutch(self, four, now):
        """Fist = frozen, open hand = carry on. -> (frozen, hand is closing)"""
        S = self.S
        held = self.twist_down or self.pen       # ignored while drawing (rule 2)
        fist = S["clutch"] and not held and all(u < S["up_ratio"] - FOLD_GAP for u in four)
        is_open = all(u > S["up_ratio"] for u in four)
        if not S["clutch"] or held:
            self.clutched = False
            self.fist_since = self.open_since = None
        elif not self.clutched:
            self.open_since = None
            if fist:
                self.fist_since = now if self.fist_since is None else self.fist_since
                self.clutched = now - self.fist_since >= CLUTCH_S
            else:
                self.fist_since = None
        else:
            self.fist_since = None
            if is_open:
                self.open_since = now if self.open_since is None else self.open_since
                if now - self.open_since >= CLUTCH_S:
                    self.clutched, self.open_since, self.resume = False, None, True
            else:
                self.open_since = None
        # frozen as soon as any finger starts to fold, and for "Clutch settle
        # ms" after the hand is open again, so the wobble never moves the cursor
        closing = S["clutch"] and not is_open and not held
        if self.clutched or closing:
            self.settle_until = now + S["settle_ms"] / 1000.0
        return self.clutched or closing or now < self.settle_until, closing

    def _tilt(self, p, dt, on):
        """Tilt assist: the way the palm leans nudges the cursor that way."""
        S = self.S
        if not S["tilt"]:
            self.tilt = None
            return 0.0, 0.0
        n = palm_normal(p)
        if n[2] > 0:
            n = (-n[0], -n[1], -n[2])
        raw = math.degrees(math.atan2(n[0], -n[2])), math.degrees(math.atan2(n[1], -n[2]))
        self.tilt = raw if self.tilt is None else tuple(
            t + (r - t) * 0.3 for t, r in zip(self.tilt, raw))
        if not on:
            return 0.0, 0.0
        nx, ny = (math.copysign(max(0.0, abs(t) - S["tilt_dz"]), t) / 10.0 * S["tilt_px"]
                  * min(dt, 0.1) for t in self.tilt)
        return nx, -ny if S["flip_ud"] else ny

    def _precision(self, mx, my, dt, nudge, hold):
        """Move by how far the hand moved, scaled; faster hand = faster cursor,
        but never while drawing (it would magnify the wobble)."""
        S, work = self.S, self.io.work
        if self.prec_cur is None:
            self.prec_cur = list(self.io.cursor_pos())
        if self.prec_prev is not None and not hold and not (self.pen and S["stroke_px"] > 0):
            k = S["prec_pct"] / 100.0
            dx, dy = mx - self.prec_prev[0], my - self.prec_prev[1]
            v = math.hypot(dx, dy) / max(work[2] - work[0], 1) / max(dt, 1e-3)
            self.acc_v = v if self.acc_v is None else self.acc_v + (v - self.acc_v) * 0.5
            if S["accel"] > 0 and not self.pen:
                top = max(k, S["max_speed"] / 100.0)
                k += (top - k) * (1 - math.exp(-S["accel"] / 100 * ACCEL_K
                                               * max(0.0, self.acc_v - ACCEL_FROM)))
            self.prec_cur[:] = self._keep(self.prec_cur[0] + dx * k + nudge[0],
                                          self.prec_cur[1] + dy * k + nudge[1])
        self.prec_prev = (mx, my)
        return self.prec_cur

    def _move(self, mx, my, aim, now, dt):
        S, io = self.S, self.io
        tx, ty = mx + self.offset[0], my + self.offset[1]
        if not self.pen:
            self.offset[0] *= 0.85
            self.offset[1] *= 0.85
            io.move(int(tx), int(ty))
            return tx, ty
        if S["stroke_px"] > 0:           # short strokes
            if self.stroke_cur is None:  # the hand came back in the middle of a stroke
                self.stroke_cur, self.stroke_prev = list(io.cursor_pos()), None
            nx, ny = self.sfx(aim[0], now), self.sfy(aim[1], now)
            if self.stroke_prev is not None:
                k = S["stroke_px"] / (SMALL_MOVE * (self.depth_ref if S["depth_steady"]
                                                    else self.hand_size))
                self.stroke_cur[:] = self._keep(
                    self.stroke_cur[0] + (nx - self.stroke_prev[0]) * k,
                    self.stroke_cur[1] + (ny - self.stroke_prev[1]) * (-k if S["flip_ud"] else k))
            self.stroke_prev = (nx, ny)
            tx, ty = self.stroke_cur
        fix = None
        if (S["axis_lock"] and not io.space_click() and not self.twist_down
                and self.lock is not None):
            tx, ty, new_line = self.lock.step(tx, ty, now, dt, S["lock_px"],
                                              S["axis_pause_ms"] / 1000.0)
            fix = self.lock.fix
            if new_line:                 # start the curve afresh, so two lines never blend
                io.move(*self.lock.start)
                self.spline.clear()
                self.spline.append(self.lock.start)
        self.spline.append((tx, ty))
        if len(self.spline) < 4:
            io.move(int(tx), int(ty))
            return tx, ty
        a, b, c, d = self.spline
        steps = int(clamp(dist(b, c) / 4, 1, 24))
        for i in range(1, steps + 1):
            cx, cy = catmull(a, b, c, d, i / steps)
            if fix is not None:          # after the smoothing: not even 1 px of drift
                cx, cy = (cx, fix[1]) if fix[0] == "h" else (fix[1], cy)
            io.move(int(round(cx)), int(round(cy)))
        return tx, ty


def zone(S, w, h):
    """The hand area in the picture: shrunk by the margin, then slid. It may go
    past the picture's edge on purpose."""
    m, sx, sy = S["margin"], S["shift_x"] * w, -S["shift_y"] * h
    return m * w + sx, m * h + sy, (1 - m) * w + sx, (1 - m) * h + sy
