"""Draws the camera view (hand, zone, status lines) on its own thread, about 15
times a second. The tracker drops a picture here and carries on at once; the window
picks up the finished one. Also writes the F9 log."""

import os
import threading
import time

import applog
import paint
import winapi
from cursor import FOLD_GAP, zone
from state import now
from voice import SHOW_S

HERE = os.path.dirname(os.path.abspath(__file__))
BONES = [(0, 1), (1, 2), (2, 3), (3, 4), (0, 5), (5, 6), (6, 7), (7, 8), (5, 9), (9, 10), (10, 11),
         (11, 12), (9, 13), (13, 14), (14, 15), (15, 16), (13, 17), (17, 18), (18, 19), (19, 20), (0, 17)]
# colours are blue, green, red
WHITE, GREY, GREEN, RED = (230, 230, 230), (170, 170, 170), (0, 255, 0), (0, 0, 255)
YELLOW, ORANGE, PURPLE, DARK = (0, 255, 255), (0, 165, 255), (255, 0, 200), (25, 25, 25)


def shift_words(S):
    """Where the zone has been moved to, e.g. '   zone R3 D6'."""
    sx, sy = round(S["shift_x"] * 100), round(S["shift_y"] * 100)
    if not sx and not sy:
        return ""
    return f"   zone {'R' if sx >= 0 else 'L'}{abs(sx)} {'U' if sy >= 0 else 'D'}{abs(sy)}"


def status(app, p, info):
    """The line at the top: what AirDraw is doing, highest rule first."""
    S = app.S
    which = "hand" if S["hand"] == "Either" else f"{S['hand'].lower()} hand"
    if not app.armed:
        return ("DISARMED - F8 to take control" if p else f"DISARMED - no {which}"), GREY
    if app.paused:
        return "PAUSED - P to carry on", ORANGE
    if app.pan.active:
        return "PANNING - hand waits", ORANGE
    if p is None:
        return f"no {which}", (150, 150, 150)
    if info["mouse_busy"]:
        return "REAL MOUSE in use - AirDraw waits", (0, 200, 255)
    if info["rotating"]:
        return "ROTATING - frozen" + (" (TWIST HELD)" if info["twist_down"] else ""), PURPLE
    if info["twist_down"]:
        return "TWIST HELD - drawing, following your wrist", RED
    if info["clutched"]:
        return "CLUTCH - cursor frozen, open hand to resume", PURPLE
    if info["hold"]:
        return "hand closing / settling - frozen", PURPLE
    if info["pen"] and not app.space_click:
        return ("DRAWING" + {"h": " - locked flat", "v": " - locked upright"}.get(
            info["axis"] if S["axis_lock"] else None, "")
            + (" - short strokes" if S["stroke_px"] else "")), RED
    return "tracking - hold SPACE" + (" or twist" if S["twist"] else "") + " to click", GREEN


def message(app):
    """Voice, teaching, F9 and Paint messages. (text, colour) or None."""
    t = now()
    if app.teach_i is not None:
        lst = app.teach_list
        return (f"TEACH {app.teach_i + 1}/{len(lst)}: hover {lst[app.teach_i].upper()}, "
                f"press Enter (Tab skip, Esc stop)"), YELLOW
    if app.voice_listening or app.voice_down:
        return ("listening..." if app.voice_state == "ready"
                else f"listening... (voice {app.voice_state})"), RED
    if t - app.log_at < 3:
        return app.log_note, YELLOW
    if t - app.paint_note_at < 3:
        return app.paint_note, ORANGE
    if t - app.voice_at < SHOW_S and (app.voice_heard or app.voice_note):
        return ((f"heard: {app.voice_heard}" if app.voice_heard else "voice")
                + (f" - {app.voice_note}" if app.voice_note else "")), ORANGE if app.voice_note else GREEN
    return None


class Preview(threading.Thread):
    def __init__(self, app, camera):
        super().__init__(name="preview", daemon=True)
        self.app, self.camera = app, camera
        self.box, self.ready = None, threading.Event()
        self.picture = None              # the newest finished picture, for the window
        self.number = 0

    def offer(self, frame, p, info):
        self.box = (frame, p, info)      # an undrawn older one is simply replaced
        self.ready.set()

    def run(self):
        app = self.app
        while not app.quit.is_set():
            if not self.ready.wait(0.25):
                if app.log_wanted:       # F9 with no camera: still save what we have
                    self.write_log(None)
                continue
            self.ready.clear()
            try:
                import cv2
                from PIL import Image
                frame, p, info = self.box
                self.draw(cv2, frame, p, info)
                if app.log_wanted:
                    self.write_log(frame)
                self.picture = Image.fromarray(cv2.cvtColor(frame, cv2.COLOR_BGR2RGB))
                self.number += 1
            except Exception:
                applog.error("camera view")
                app.quit.wait(1)

    def write_log(self, frame):
        """F9: the last 15 s as a table, plus the camera view."""
        app = self.app
        app.log_wanted = False
        try:
            path = os.path.join(HERE, f"airdraw_log_{time.strftime('%Y%m%d-%H%M%S')}")
            rows = list(app.rows)
            cols = list(dict.fromkeys(k for r in rows for k in r))
            with open(path + ".csv", "w", encoding="utf-8") as f:
                f.write(",".join(cols) + "\n")
                for r in rows:
                    f.write(",".join(str(r.get(k, "")).replace(",", ";") for k in cols) + "\n")
            if frame is not None:
                import cv2
                cv2.imencode(".png", frame)[1].tofile(path + ".png")
            app.log_note = f"log saved: {os.path.basename(path)}"
        except Exception as e:
            app.log_note = f"log not saved ({e})"
        app.log_at = now()

    def draw(self, cv2, f, p, info):
        app, S = self.app, self.app.S
        h, w = f.shape[:2]
        font, aa = cv2.FONT_HERSHEY_SIMPLEX, cv2.LINE_AA

        def width(text, size, thick=1):
            return cv2.getTextSize(text, font, size, thick)[0][0]

        def write(text, x, y, size, color, thick=1, room=None):
            if room:                     # shrink to fit
                size = min(size, size * room / max(width(text, size, thick), 1))
            cv2.putText(f, text, (x, y), font, size, color, thick, aa)

        def bar(x0, y0, x1, y1):
            cv2.rectangle(f, (x0, y0), (x1, y1), DARK, -1)

        if p is not None and info["palm"]:
            self._hand(cv2, f, p, info, write)
        x0, y0, x1, y1 = (int(v) for v in zone(S, w, h))
        cv2.rectangle(f, (x0, y0), (x1, y1), (90, 200, 90) if app.armed else (110, 110, 110), 2)

        text, color = status(app, p, info)
        fps = f"{app.fps:4.1f} FPS"
        fw = width(fps, 0.8, 2)
        bar(0, 0, w, 34)
        write(text, 10, 23, 0.6, color, 2, room=w - fw - 34)
        write(fps, w - fw - 12, 26, 0.8, GREEN if app.fps >= 20 or not app.armed else (0, 200, 255), 2)

        cx, cy = winapi.cursor_pos()
        cam = self.camera
        bar(0, 36, 300, 64)
        write(f"cursor {int(cx)}, {int(cy)}   cam {cam.live}: {cam.label(cam.live)[:14]}",
              8, 55, 0.5, WHITE, room=286)
        msg = message(app)
        if msg:
            bar(0, 66, min(w, width(msg[0], 0.55) + 20), 94)
            write(msg[0], 8, 86, 0.55, msg[1], room=w - 20)

        text = f"colour: {app.color or '?'}"
        cw = width(text, 0.5)
        bar(w - cw - 46, 36, w, 64)
        rgb = paint.PALETTE.get(app.color)
        if rgb:
            cv2.rectangle(f, (w - cw - 40, 41), (w - cw - 22, 59), rgb[::-1], -1)
        cv2.rectangle(f, (w - cw - 40, 41), (w - cw - 22, 59), (200, 200, 200), 1)
        write(text, w - cw - 14, 55, 0.5, ORANGE if app.color_note else WHITE)

        bar(0, h - 70, w, h)
        text = paint.mode_words(app)
        write("SPACE = " + text, 10, h - 53, 0.5, RED if text.startswith("DRAW") else (255, 200, 0),
              room=w - 20)
        write(f"{S['hand']} hand   steady {S['cutoff']:.2f}   area {1 - 2 * S['margin']:.2f}{shift_words(S)}"
              + (f"   PRECISION {S['prec_pct']}%" if S["precision"] else "")
              + (f"   STROKE {S['stroke_px']}px" if S["stroke_px"] else ""),
              10, h - 28, 0.48, (200, 200, 200), room=w - 20)
        write("F8 arm  SPACE click  D draw  P pause  H/G flip  L axis lock  ESC quit",
              10, h - 10, 0.5, WHITE, room=w - 20)

    def _hand(self, cv2, f, p, info, write):
        S, aa = self.app.S, cv2.LINE_AA
        at = [(int(q[0]), int(q[1])) for q in p]
        for a, b in BONES:
            cv2.line(f, at[a], at[b], (150, 150, 150), 1, aa)
        # fingertips: green = up, grey = folded, white = in between
        for i, u in zip((8, 12, 16, 20), info["fingers"]):
            c = ((0, 220, 0) if u > S["up_ratio"] else
                 (120, 120, 120) if u < S["up_ratio"] - FOLD_GAP else WHITE)
            cv2.circle(f, at[i], 6, c, -1, aa)
            cv2.circle(f, at[i], 6, (30, 30, 30), 1, aa)
        # the ring on the palm: yellow = moving, red = button down, purple = frozen
        ring = RED if info["pen"] else PURPLE if info["hold"] else YELLOW
        x, y = int(info["palm"][0]), int(info["palm"][1])
        cv2.circle(f, (x, y), 14, (20, 20, 20), 4, aa)
        cv2.circle(f, (x, y), 14, ring, 2, aa)
        cv2.circle(f, (x, y), 4, ring, -1, aa)
        if S["twist"]:
            a = info["angle"]
            write("twist: learning palm..." if a is None else
                  f"twist {a:.0f}/{S['twist_angle']}" + ("  DOWN" if info["twist_down"] else ""),
                  x + 18, y + 22, 0.45, RED if info["twist_down"] else (200, 200, 200))
        if info["tilt"] is not None:
            nx, ny = info["nudge"]
            size = (nx * nx + ny * ny) ** 0.5
            write(f"tilt {info['tilt'][0]:+.0f} {info['tilt'][1]:+.0f}", x + 18, y - 16, 0.45,
                  YELLOW if size else (200, 200, 200))
            if size:
                cv2.arrowedLine(f, (x, y), (int(x + nx / size * 40), int(y + ny / size * 40)),
                                YELLOW, 2, aa, tipLength=0.35)
