#!/usr/bin/env python3
"""AirDraw - draw in Microsoft Paint with your hand. Start this file.

What it does:   FEATURES.md        How to test it:  TESTING.md
The old one:    airdraw_old.py

The parts, each on its own thread so that none can hold up another:
    airdraw.py      starts everything and closes everything (this file)
    ui.py           the window (the main thread)
    camera.py       the camera; keeps only the newest picture
    tracker.py      finds the hand, then cursor.py turns it into movement
    input_hooks.py  keyboard, wheel and side buttons in every window
    actions.py      presses the mouse button, undo / redo, zoom, pan
    paint.py        everything in Paint, always the right Paint window
    preview.py      draws the camera view        magnifier.py  M, and the colour strip
    voice.py        hold T                       settings.py   everything that is saved
    state.py        the shared state, and the rules for what beats what
    winapi.py, applog.py, instance.py            Windows calls, the log, one copy only

NEEDS:  py -m pip install opencv-python mediapipe pillow comtypes vosk sounddevice"""

import subprocess
import sys
import threading
import time
import traceback

import applog
import winapi

CLOSE_LIMIT_S = 3.0              # closing never takes longer than this
FROZEN_S = 5.0                   # the window not answering this long is written down


def closer(app, one, window, actions, hooks, camera):
    """Waits for the whole run, then shuts everything down. It's a thread of its
    own, so closing works whatever the window, camera or Paint are doing."""
    app.quit.wait()
    began = time.perf_counter()
    # two safety nets, in case a step below gets stuck: one here, and one
    # outside Python for when Python itself is stuck
    net = threading.Timer(CLOSE_LIMIT_S - 0.2, lambda: (
        applog.dump_threads("closing took too long: ending now"), winapi.end_this_process(1)))
    net.daemon = True
    net.start()
    applog.exit_later(CLOSE_LIMIT_S)
    applog.log(f"closing ({app.quit_reason})")

    def restart():
        if app.restart:
            subprocess.Popen([sys.executable, __file__])
    for name, step in (("mouse button up", actions.let_go),
                       ("hooks off", hooks.stop),
                       ("settings saved", app.S.save),
                       ("spots saved", app.spots.save_if_due),
                       ("camera released", lambda: camera.is_alive() and (camera.wake(), camera.join(1.2))),
                       ("lock released", one.release),
                       ("fresh copy", restart)):
        try:
            step()
        except Exception:
            applog.error(f"closing: {name}")
    applog.log(f"closed in {time.perf_counter() - began:.2f} s"
               + (" (the camera driver didn't let go; Windows frees it now)" if camera.is_alive() else ""))
    winapi.end_this_process(0)


def housekeeping(app, one, window):
    """Small regular jobs that must never hold up the window."""
    screen_at, frozen = 0.0, False
    while not app.quit.wait(0.25):
        try:
            app.S.save_if_due()
            app.spots.save_if_due()
            if time.perf_counter() - screen_at > 2:      # the taskbar or screen size may change
                screen_at = time.perf_counter()
                app.screen.refresh()
            if one.asked_to_quit():
                app.ask_quit("a new copy asked")
            late = time.perf_counter() - window.beat > FROZEN_S
            if late and not frozen:
                applog.dump_threads(f"the window hasn't answered for {FROZEN_S:.0f} s")
            frozen = late
        except Exception:
            applog.error("housekeeping")


def main():
    applog.start()
    applog.log(f"===== AirDraw starting (Python {sys.version.split()[0]}) =====")
    winapi.make_dpi_aware()
    from instance import OneCopy
    one = OneCopy()
    if not one.get_in():
        return
    import tkinter  # noqa: F401  (timed: the biggest part of showing the window)
    applog.stage("only copy, window library loaded")

    from settings import Settings, Spots
    from state import App
    from ui import Window
    settings, screen = Settings().load(), winapi.Screen()
    caption = winapi.user32.GetSystemMetrics(4)          # a maximized window's title bar
    spots = Spots().load(settings, (screen.work[0], screen.work[1] + caption,
                                    screen.work[2] - screen.work[0]))
    app = App(settings, spots, screen)
    window = Window(app)
    window.show()
    applog.stage("WINDOW ON SCREEN")

    from actions import Actions
    from camera import Camera
    from input_hooks import Hooks
    from paint import Paint
    from preview import Preview
    from tracker import Tracker
    from voice import Voice
    winapi.ctypes.windll.winmm.timeBeginPeriod(1)        # exact short waits
    sys.setswitchinterval(0.002)                         # threads take turns more often
    actions, camera, voice, hooks = Actions(app), Camera(app), Voice(app), Hooks(app)
    preview = Preview(app, camera)
    threading.Thread(target=closer, args=(app, one, window, actions, hooks, camera),
                     name="closer", daemon=True).start()
    window.attach(camera, preview, voice, hooks)
    window.show()
    threading.Thread(target=housekeeping, args=(app, one, window), name="housekeeping",
                     daemon=True).start()
    for part in (actions, camera, preview, Tracker(app, camera, preview), hooks, Paint(app), voice):
        part.start()
    applog.stage("everything started")
    try:
        window.root.mainloop()
    except KeyboardInterrupt:
        pass
    app.ask_quit("the window ended")
    time.sleep(CLOSE_LIMIT_S + 1)                        # the closer ends the process


if __name__ == "__main__":
    code = 0
    try:
        main()
    except BaseException:
        code = 1
        applog.error("AirDraw stopped")
        winapi.message_box("AirDraw stopped with an error:\n\n" + traceback.format_exc()[-1500:], 0x10)
    winapi.end_this_process(code)
