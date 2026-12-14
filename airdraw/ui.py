"""The window: camera view on the left, settings on the right. It only shows things
and changes settings. It never waits for the camera, tracking, Paint, voice or the
hooks, so it can always be moved and closed."""

import os
import tkinter as tk
import traceback
from tkinter import ttk

import applog
from camera import CAM_H, CAM_W
from instance import WINDOW
from magnifier import ColorStrip, Magnifier
from settings import CUSTOM_SPOTS, LETTER_KEYS, PAN_BUTTONS, TOOL_SPOTS
from state import now
from winapi import clamp

TICK_MS = 25
STALL_S = 0.1                    # the window answering later than this is logged
HERE = os.path.dirname(os.path.abspath(__file__))


class Row:
    """One setting. `get` and `put` use the number or text the control shows."""

    def __init__(self, label, kind, get, put, lo=0, hi=1, choices=None):
        self.label, self.kind, self.get, self.put = label, kind, get, put
        self.lo, self.hi, self.choices = lo, hi, choices


def build_pages(app, camera):
    S = app.S

    def tick(label, key):
        return Row(label, "tick", lambda: int(S[key]), lambda v: S.put(key, bool(v)))

    def number(label, key, lo, hi):
        return Row(label, "number", lambda: int(S[key]), lambda v: S.put(key, int(v)), lo, hi)

    def scaled(label, key, lo, hi, show, store):
        return Row(label, "number", lambda: int(round(show(S[key]))),
                   lambda v: S.put(key, store(v)), lo, hi)

    def choice(label, key, options):
        return Row(label, "choice", lambda: S[key], lambda v: S.put(key, v),
                   choices=lambda: options)

    def cameras():
        out = []
        for i in sorted(set(range(len(camera.names))) | {camera.live}):
            out.append((f"{i}: {camera.label(i)}" + ("  - ACTIVE" if i == camera.live else ""), i))
        return out

    def letters(default):
        return [(k + ("  (default)" if k == default else ""), k) for k in LETTER_KEYS]

    return [
        ("Basics", [
            Row("Armed (F8)", "tick", lambda: int(app.armed), lambda v: setattr(app, "armed", bool(v))),
            choice("Hand", "hand", [("Left hand", "Left"), ("Right hand", "Right"),
                                    ("Either hand (first one seen)", "Either")]),
            tick("Camera flip left/right", "invert"),
            tick("Camera flip up/down", "flip_ud"),
            Row("Camera", "choice", lambda: camera.live if camera.want is None else camera.want,
                camera.pick, choices=cameras),
            tick("Clutch (fist)", "clutch"),
            number("Clutch settle ms", "settle_ms", 0, 500),
            scaled("Finger straightness (x100)", "up_ratio", 100, 150, lambda s: s * 100, lambda v: v / 100),
            tick("Draw mode (D)", "draw_mode"),
            tick("Twist click", "twist"),
            number("Twist angle", "twist_angle", 30, 85),
            number("Twist settle ms", "twist_settle_ms", 0, 500),
            tick("Real mouse wins", "mouse_wins"),
            number("Mouse wait ms", "mouse_wait_ms", 200, 3000)]),
        ("Movement", [
            scaled("Smoothing", "cutoff", 0, 100, lambda s: (3.0 - s) / 2.85 * 100,
                   lambda v: round(3.0 - v / 100 * 2.85, 3)),
            tick("Precision", "precision"),
            number("Precision speed %", "prec_pct", 5, 100),
            number("Accel (0 off)", "accel", 0, 100),
            number("Max speed %", "max_speed", 100, 400),
            number("Stroke px (0 = off)", "stroke_px", 0, 40),
            tick("Axis lock (L)", "axis_lock"),
            number("Lock threshold px", "lock_px", 2, 40),
            number("Axis pause ms", "axis_pause_ms", 50, 1000),
            tick("Depth steady", "depth_steady"),
            tick("Tilt assist", "tilt"),
            number("Tilt strength", "tilt_px", 0, 400),
            number("Tilt dead zone", "tilt_dz", 0, 45)]),
        ("Zone", [
            scaled("Zone size %", "margin", 40, 100, lambda s: (1 - 2 * s) * 100,
                   lambda v: round((1 - v / 100) / 2, 3)),
            scaled("Zone left/right", "shift_x", -50, 50, lambda s: s * 100, lambda v: v / 100),
            scaled("Zone up/down", "shift_y", -50, 50, lambda s: s * 100, lambda v: v / 100)]),
        ("Magnifier", [
            choice("Magnifier key", "mag_key", letters("M")),
            number("Zoom", "mag_zoom", 2, 16),
            choice("Magnifier position", "mag_dock",
                   [("Docked in Paint's corner (default)", True), ("Follow the cursor", False)]),
            number("Magnifier X offset", "mag_dx", -1500, 1500),
            number("Magnifier Y offset", "mag_dy", -1000, 1000),
            number("Magnifier size (follow mode)", "mag_size", 80, 320)]),
        ("Voice", [choice("Voice key", "voice_key", letters("T"))]),
        ("Pan", [
            tick("Side-button pan", "pan_on"),
            number("Pan speed % (100 = like paper)", "pan_speed", 25, 500),
            tick("Invert pan", "pan_invert"),
            choice("Which buttons pan", "pan_buttons", [(b, b) for b in PAN_BUTTONS])]),
        ("Log", [tick("Verbose log", "verbose_log")]),
    ]


class Window:
    def __init__(self, app):
        self.app = app
        self.root = root = tk.Tk()
        root.title(WINDOW)
        root.resizable(False, False)
        root.option_add("*Font", ("Segoe UI", 10))
        try:
            root.iconbitmap(os.path.join(HERE, "airdraw.ico"))
        except tk.TclError:
            pass
        box = tk.Frame(root, width=CAM_W, height=CAM_H, bg="black")
        box.grid(row=0, column=0, sticky="n")
        box.pack_propagate(False)
        self.video = tk.Label(box, bd=0, bg="black", fg="#e6e6e6", text="Starting camera...",
                              font=("Segoe UI", 16), wraplength=CAM_W - 60)
        self.video.pack(expand=True, fill="both")
        self.side = tk.Frame(root)
        self.side.grid(row=0, column=1, sticky="nsew", padx=10)
        root.protocol("WM_DELETE_WINDOW", lambda: self.close("the window's X"))
        root.report_callback_exception = lambda *a: applog.log(
            "ERROR in the window: " + "".join(traceback.format_exception(*a)))
        self.photo, self.shown, self.text = None, 0, None
        self.beat = now()                # when the window last answered
        self.closed = False

    def show(self):
        self.root.update()

    def attach(self, camera, preview, voice, hooks):
        """Everything else exists now: build the settings and start ticking."""
        self.camera, self.preview, self.voice, self.hooks = camera, preview, voice, hooks
        self._build_settings()
        self.magnifier, self.strip = Magnifier(self.app, self.root), ColorStrip(self.app, self.root)
        self.root.bind_all("<Key>", self.key)
        self.root.bind_all("<KeyPress-space>", lambda e: self.space(True))
        self.root.bind_all("<KeyRelease-space>", lambda e: self.space(False))
        self.tick()
        self.poll()
        for part in (self.magnifier, self.strip):
            self.tick_part(part)

    # ---------------------------------------------------------- settings ---

    def _build_settings(self):
        app, side = self.app, self.side
        self.status = tk.StringVar()
        tk.Label(side, textvariable=self.status, justify="left", anchor="w", font=("Segoe UI", 9),
                 fg="#444", wraplength=470).pack(fill="x", pady=(8, 4))
        self.pages = build_pages(app, self.camera)
        top = tk.Frame(side)
        top.pack(fill="x", pady=4)
        tk.Label(top, text="Settings page:", font=("Segoe UI", 10, "bold")).pack(side="left")
        self.page = ttk.Combobox(top, state="readonly", width=18, values=[n for n, _ in self.pages])
        self.page.pack(side="left", padx=8)
        self.page.bind("<<ComboboxSelected>>", lambda e: self.show_page(self.page.get()))
        tk.Button(top, text="Reconnect camera (R)", takefocus=0,
                  command=self.camera.reconnect).pack(side="left", padx=4)
        tk.Label(side, text="Saved automatically to airdraw_settings.json", font=("Segoe UI", 8),
                 fg="#777").pack(side="bottom", anchor="w", pady=(4, 8))
        self.frames, self.rows, self.current = {}, {}, None
        self.spots_text = tk.StringVar()
        self.show_page("Basics")

    def show_page(self, name):
        if self.current:
            self.frames[self.current].pack_forget()
        if name not in self.frames:      # each page is made the first time it's opened
            self._build_page(name)
        self.frames[name].pack(fill="x", padx=10, pady=(4, 6))
        self.current = name
        self.page.set(name)
        self.root.focus_set()            # so letter keys don't change the drop-down
        self.keep_on_screen()

    def keep_on_screen(self):
        """A tall page must not reach below the taskbar."""
        r, work = self.root, self.app.screen.work
        r.update_idletasks()
        x, y = r.winfo_x(), r.winfo_y()
        edge = r.winfo_rootx() - x
        w, h = r.winfo_reqwidth() + 2 * edge, r.winfo_reqheight() + (r.winfo_rooty() - y) + edge
        nx = int(clamp(x, work[0], max(work[0], work[2] - w)))
        ny = int(clamp(y, work[1], max(work[1], work[3] - h)))
        if r.state() == "normal" and (nx < x or ny < y):     # only ever up and left
            r.geometry(f"+{min(nx, x)}+{min(ny, y)}")

    def _build_page(self, name):
        fr = self.frames[name] = tk.Frame(self.side)
        self.rows[name] = []
        rows = dict(self.pages)[name]
        for r, row in enumerate(rows):
            tk.Label(fr, text=row.label, anchor="w", width=28).grid(row=r, column=0, sticky="w",
                                                                    padx=(0, 8), pady=3)
            # takefocus off: SPACE stays the click, it never ticks a box
            if row.kind == "choice":
                var = tk.StringVar()
                w = ttk.Combobox(fr, textvariable=var, state="readonly", width=34)
                w.bind("<<ComboboxSelected>>", lambda e, row=row, var=var: self.chose(row, var))
            elif row.kind == "tick":
                var = tk.IntVar(value=row.get())
                w = tk.Checkbutton(fr, variable=var, takefocus=0,
                                   command=lambda row=row, var=var: row.put(var.get()))
            else:
                var = tk.IntVar(value=clamp(row.get(), row.lo, row.hi))
                w = tk.Scale(fr, from_=row.lo, to=row.hi, orient="horizontal", length=260, variable=var,
                             takefocus=0, command=lambda s, row=row: self.slid(row, int(float(s))))
            w.grid(row=r, column=1, sticky="w")
            self.rows[name].append((row, var, w))
        if name == "Voice":
            self._voice_extras(fr)
        notes = {"Pan": "In Paint: hold a side button and move the mouse, and the picture slides with "
                        "it. Every other app keeps Back and Forward. Works armed or not.",
                 "Log": "airdraw_debug.log holds start-up times, tracking speed and problems. Verbose "
                        "also writes every Paint action. F9 saves the last 15 seconds of tracking."}
        if name in notes:
            tk.Label(fr, text=notes[name], justify="left", anchor="w", wraplength=460,
                     fg="#444").grid(row=len(rows), column=0, columnspan=2, sticky="w", pady=8)
        self.refresh_rows(name)

    def _voice_extras(self, fr):
        bar = tk.Frame(fr)
        bar.grid(row=1, column=0, columnspan=2, sticky="w", pady=(8, 3))
        for text, do in (("Teach tool spots", lambda: self.teach(TOOL_SPOTS)),
                         ("Teach colour slots", lambda: self.teach(CUSTOM_SPOTS)),
                         ("Refresh voice", self.voice.refresh)):
            tk.Button(bar, text=text, takefocus=0, command=do).pack(side="left", padx=(0, 8))
        tk.Label(fr, textvariable=self.spots_text, justify="left", anchor="w", wraplength=460,
                 fg="#444").grid(row=2, column=0, columnspan=2, sticky="w")

    def teach(self, lst):
        self.app.teach_list, self.app.teach_i = lst, 0

    def slid(self, row, v):
        if v != clamp(row.get(), row.lo, row.hi):
            row.put(v)

    def chose(self, row, var):
        for text, value in row.choices():
            if text == var.get() and value != row.get():
                row.put(value)
        self.root.focus_set()

    def refresh_rows(self, name):
        """Show changes made by keys (F8, D, L...) or by the camera."""
        for row, var, w in self.rows[name]:
            want = row.get()
            if row.kind == "choice":
                options = row.choices()
                texts = [t for t, _ in options]
                if list(w.cget("values")) != texts:
                    w.configure(values=texts)
                want = next((t for t, v in options if v == want), str(want))
            else:
                want = clamp(want, row.lo, row.hi)
            if var.get() != want:
                var.set(want)

    def poll(self):
        if self.closed:
            return
        try:
            self.refresh_rows(self.current)
            self.status.set(self.status_text())
            if self.current == "Voice":
                self.spots_text.set(self.voice_text())
        finally:
            self.root.after(250, self.poll)

    def status_text(self):
        app, S, cam = self.app, self.app.S, self.camera
        saved = S["camera_name"] or S["camera"]
        missing = S["camera"] >= 0 and cam.live != S["camera"] and cam.label(cam.live) != S["camera_name"]
        lines = ["ARMED - your hand moves the mouse" if app.armed else "DISARMED - press F8 to take control",
                 f"Hand: {S['hand']}"
                 + ("  (one at a time)" if S["hand"] == "Either" else "  (other hand ignored)")
                 + f"    Flip L/R: {'on' if S['invert'] else 'off'}    Flip U/D: {'on' if S['flip_ud'] else 'off'}",
                 f"Axis lock: {'ON' if S['axis_lock'] else 'OFF'} (L)",
                 f"Camera {cam.live}: {cam.label(cam.live)}"
                 + (f"   (your choice, {saved}, isn't connected)" if missing else "")]
        for note in (app.hooks_note, app.color_note and f"Colour: {app.color_note}",
                     app.undo_note and f"Undo / redo: {app.undo_note}"):
            if note:
                lines.append(note)
        return "\n".join(lines)

    def voice_text(self):
        app = self.app
        if app.teach_i is not None:
            return (f"TEACHING: hover over {app.teach_list[app.teach_i].upper()} in Paint and press "
                    f"Enter (Tab = skip, Esc = stop)")
        return ("Hold the key and say a tool. AirDraw asks Paint for the button by name, so no teaching "
                "is needed, and it keeps the spots below up to date by itself. They are only the backup "
                "for when Paint can't be read."
                f"\nTool spots saved: {app.spots.saved(TOOL_SPOTS)} of {len(TOOL_SPOTS)}"
                f"\nColour slots saved: {app.spots.saved(CUSTOM_SPOTS)} of {len(CUSTOM_SPOTS)}"
                f"\nVoice: {app.voice_state}")

    # ------------------------------------------------------------- ticking ---

    def tick(self):
        """40 times a second: show the newest picture, notice quitting."""
        if self.closed:
            return
        t = now()
        late = t - self.beat - TICK_MS / 1000
        if late > STALL_S:
            applog.log(f"window stall: {late * 1000:.0f} ms")
        self.beat = t
        if self.app.quit.is_set():
            self.hide()
            return
        try:
            self.show_picture()
        finally:
            self.root.after(TICK_MS, self.tick)

    def tick_part(self, part):
        if self.closed:
            return
        wait = 500
        try:
            wait = part.tick()
        finally:
            self.root.after(wait, self.tick_part, part)

    def show_picture(self):
        app, cam, pre = self.app, self.camera, self.preview
        note = ("The camera isn't answering.\nPress R to start AirDraw afresh, or pick another camera."
                if cam.stuck() else cam.note or app.tracker_note)
        if note:
            if cam.note and not cam.stuck() and "NO CAMERA" in cam.note:
                note = f"{cam.note}\n\ncamera {cam.live}: {cam.label(cam.live)}\n(R = reconnect now)"
            if note != self.text:
                self.text = note
                self.video.configure(image="", text=note)
            return
        if pre.number == self.shown or pre.picture is None:
            return
        self.shown = pre.number
        if self.photo is None:
            from PIL import ImageTk
            self.photo = ImageTk.PhotoImage(pre.picture, master=self.root)
            applog.stage("camera view on screen")
        else:
            self.photo.paste(pre.picture)
        if self.text != "":
            self.text = ""
            self.video.configure(image=self.photo, text="")

    # ---------------------------------------------------------------- keys ---

    def space(self, down):
        if not self.app.hooks_ok:        # (the hook does it in every window otherwise)
            self.hooks.keys.event(0x20, down)

    def key(self, event):
        """Keys that only work while this window is in front."""
        app, S, ks = self.app, self.app.S, event.keysym
        if ks in ("F8", "F9", "Return", "Tab") or (ks == "Escape" and app.teach_i is not None):
            if not app.hooks_ok:
                vk = {"F8": 0x77, "F9": 0x78, "Return": 0x0D, "Tab": 0x09, "Escape": 0x1B}[ks]
                self.hooks.keys.event(vk, True)
                self.hooks.keys.event(vk, False)
            return
        if ks == "Escape":
            self.close("Esc")
            return
        if event.state & 0x4:            # Ctrl + a letter isn't one of these
            return
        c = event.char.lower() if event.char else ""
        if c == "q":
            self.close("Q")
        elif c == "r":
            self.camera.reconnect()
        elif c == "p":
            app.paused = not app.paused
        elif c == "l":
            S.put("axis_lock", not S["axis_lock"])
        elif c and c in "[]":
            S.put("cutoff", S["cutoff"] + (0.05 if c == "]" else -0.05))
        elif c == "-":
            S.put("margin", S["margin"] + 0.02)
        elif c and c in "=+":
            S.put("margin", S["margin"] - 0.02)
        elif not app.hooks_ok and app.armed and c == "d":
            S.put("draw_mode", not S["draw_mode"])
        elif not app.hooks_ok and app.armed and c == S["mag_key"].lower():
            app.magnifier_on = not app.magnifier_on

    # ------------------------------------------------------------- closing ---

    def close(self, why):
        self.app.ask_quit(why)           # the closing thread (airdraw.py) does the rest
        self.hide()

    def hide(self):
        """Off the screen at once, so closing feels instant."""
        if self.closed:
            return
        self.closed = True
        for w in (self.root, *(p.win for p in (getattr(self, "magnifier", None),
                                               getattr(self, "strip", None)) if p and p.win)):
            try:
                w.withdraw()
            except tk.TclError:
                pass
