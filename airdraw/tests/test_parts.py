"""Checks the rest with pretend windows, keys and cameras: nothing here touches your
real mouse, Paint, camera or settings."""

import ctypes
import json
import os
import shutil
import subprocess
import sys
import tempfile
import threading
import time
import unittest
from unittest import mock

HERE = os.path.dirname(os.path.abspath(__file__))
APP = os.path.dirname(HERE)
sys.path.insert(0, APP)

import actions  # noqa: E402
import camera  # noqa: E402
import input_hooks  # noqa: E402
import instance  # noqa: E402
import paint  # noqa: E402
import voice  # noqa: E402
import winapi  # noqa: E402
from settings import CUSTOM_SPOTS, DEFAULTS, TOOL_SPOTS, Settings, Spots  # noqa: E402
from state import App  # noqa: E402
from tracker import HandPicker  # noqa: E402

BACKUP = os.path.join(APP, "settings-backup-2026-12-09")
BACK, FORWARD = 1, 2
PAINT_A, PAINT_B, BROWSER = 101, 102, 900


class Case(unittest.TestCase):
    def setUp(self):
        self.folder = tempfile.mkdtemp(prefix="airdraw-test-")
        self.addCleanup(shutil.rmtree, self.folder, True)


class World(Case):
    """Two Paint windows and a browser that exist only in this test."""

    def setUp(self):
        super().setUp()
        self.front, self.under, self.cursor, self.keys_down = PAINT_A, PAINT_A, (500.0, 400.0), set()
        self.app = App(Settings(self.folder), Spots(self.folder), winapi.Screen())
        self.actions = actions.Actions(self.app)
        self.keys, self.mouse = input_hooks.Keys(self.app), input_hooks.Mouse(self.app)
        self.sent = []
        for target, name, new in (
                (winapi, "foreground", lambda: self.front),
                (winapi, "window_at", lambda x, y: self.under),
                (winapi, "cursor_pos", lambda: self.cursor),
                (winapi, "key_down", lambda vk: vk in self.keys_down),
                (winapi, "client_box", lambda h: (0, 23, 1366, 745)),
                (winapi, "send", lambda *i: self.sent.extend(i) or True),
                (winapi, "send_ctrl", lambda vk: self.sent.append(("ctrl", vk))),
                (winapi, "send_ctrl_wheel", lambda d: self.sent.append(("zoom", d))),
                (paint, "is_paint", lambda h: h in (PAINT_A, PAINT_B))):
            p = mock.patch.object(target, name, new)
            p.start()
            self.addCleanup(p.stop)
        self.app.armed = True
        self.app.paint_views[PAINT_A] = (0, 173, 1354, 730, 1000, 500)

    def tap(self, key):
        vk = key if isinstance(key, int) else ord(key)
        used = self.keys.event(vk, True)
        self.assertEqual(self.keys.event(vk, True), used)        # key repeat
        self.assertEqual(self.keys.event(vk, False), used)
        return used

    @staticmethod
    def drain(q):
        out = []
        while not q.empty():
            out.append(q.get())
        return out

    def drag(self, dx, dy):
        return self.mouse.event(input_hooks.WM_MOVE, int(self.cursor[0] + dx), int(self.cursor[1] + dy),
                                0, False)

    def side(self, down, button=BACK):
        return self.mouse.event(input_hooks.WM_XDOWN if down else input_hooks.WM_XUP, 500, 400, button, False)


class Pan(World):
    def test_grab_the_paper_one_to_one(self):
        self.assertTrue(self.side(True))
        self.assertTrue(self.app.pan.active)
        self.assertTrue(self.drag(150, 75) and self.drag(-10, 5))
        self.assertEqual(self.app.pan.take(), (140, 80))
        self.assertTrue(self.side(False))
        self.assertFalse(self.app.pan.active)
        self.assertFalse(self.drag(5, 5))                 # normal mouse again

    def test_small_slow_moves_add_up(self):
        self.app.S["pan_speed"] = 25
        self.side(True)
        for _ in range(600):
            self.drag(1, -1)
        right, down = self.app.pan.take()
        self.assertAlmostEqual(right, 150)
        self.assertAlmostEqual(down, -150)

    def test_speed_and_invert(self):
        self.app.S.update(pan_speed=200, pan_invert=True)
        self.side(True)
        self.drag(150, -10)
        self.assertEqual(self.app.pan.take(), (-300, 20))

    def test_paint_scroll_control(self):
        p = mock.Mock(CurrentHorizontalViewSize=50, CurrentVerticalViewSize=25,
                      CurrentHorizontallyScrollable=1, CurrentVerticallyScrollable=1,
                      CurrentHorizontalScrollPercent=50, CurrentVerticalScrollPercent=50)
        s = actions.Scroller(p, (1000, 500))              # hidden: 1000 across, 1500 down
        s.move(100, 150)                                  # drag right and down: scroll back
        p.SetScrollPercent.assert_called_with(40, 40)
        s.move(9999, 0)                                   # past the edge: stops there...
        p.SetScrollPercent.assert_called_with(0, 40)
        s.move(-100, 0)                                   # ...and comes back at once
        p.SetScrollPercent.assert_called_with(10, 40)
        p.CurrentHorizontallyScrollable = 0               # the picture fits across
        actions.Scroller(p, (1000, 500)).move(50, 150)
        p.SetScrollPercent.assert_called_with(-1, 40)

    def test_wheel_backup(self):
        w = actions.WheelScroller((1000, 500))
        for _ in range(150):
            w.move(1, 0.2)                                # mostly sideways: 15% of 1000 = 1 notch
        amounts = [ctypes.c_int32(i.mi.mouseData).value for i in self.sent]
        self.assertTrue(all(i.mi.dwFlags == winapi.HWHEEL for i in self.sent))
        self.assertAlmostEqual(sum(amounts), -120, delta=1)

    def test_other_apps_keep_back_and_forward(self):
        self.front = self.under = BROWSER
        self.assertFalse(self.side(True))
        self.assertFalse(self.side(False))
        self.front = PAINT_A                              # Paint in front, pointing at the browser
        self.assertFalse(self.side(True))

    def test_off_and_button_choice(self):
        self.app.S["pan_buttons"] = "Back only"
        self.assertFalse(self.side(True, FORWARD))
        self.assertTrue(self.side(True, BACK))
        self.side(False, BACK)
        self.app.S["pan_buttons"] = "Forward only"
        self.assertFalse(self.side(True, BACK))
        self.assertTrue(self.side(True, FORWARD))
        self.side(False, FORWARD)
        self.app.S["pan_on"] = False
        self.assertFalse(self.side(True, FORWARD))

    def test_never_drags_a_stroke(self):
        self.app.held = True
        self.assertTrue(self.side(True))                  # kept from Paint, but no pan
        self.assertFalse(self.app.pan.active)
        self.assertTrue(self.side(False))

    def test_space_ends_a_pan(self):
        self.side(True)
        self.keys.event(0x20, True)
        self.assertFalse(self.app.pan.active)
        self.assertFalse(self.drag(5, 0))
        self.assertTrue(self.side(False))                 # Paint still never sees the button

    def test_hand_waits_and_window_change_ends_it(self):
        self.app.S["mouse_wins"] = False
        self.assertFalse(self.app.mouse_busy())
        self.side(True)
        self.assertTrue(self.app.mouse_busy())
        self.front = BROWSER
        self.assertFalse(self.drag(9, 9))
        self.assertFalse(self.app.pan.active)
        self.assertTrue(self.side(False))

    def test_works_disarmed_and_with_both_buttons(self):
        self.app.armed = False
        self.side(True, BACK)
        self.side(True, FORWARD)
        self.side(False, BACK)
        self.assertTrue(self.app.pan.active)
        self.side(False, FORWARD)
        self.assertFalse(self.app.pan.active)


class KeysAndWindows(World):
    def test_paint_keys_go_to_the_paint_in_front(self):
        for hwnd in (PAINT_A, PAINT_B):
            self.front = hwnd
            for key, job in (("C", ("color", -1)), ("V", ("color", 1)), ("1", ("color", "Black")),
                             ("2", ("color", "White")), (0x61, ("color", "Black")),
                             ("A", ("custom", -1)), ("S", ("custom", 1)), ("B", ("tool", "Fill")),
                             ("F", ("fit", None)), ("G", ("flip", "FlipVerticalMenuFlyoutItem")),
                             ("H", ("flip", "FlipHorizontalMenuFlyoutItem"))):
                self.assertTrue(self.tap(key), key)
                self.assertEqual(self.drain(self.app.paint_jobs), [(*job, hwnd)])     # once per press
            self.assertTrue(self.tap("Z") and self.tap("X"))
            self.assertEqual(self.drain(self.app.jobs), [("undo", hwnd), ("redo", hwnd)])
            self.assertTrue(self.tap("T"))
            self.assertEqual(self.drain(self.app.voice_jobs), [("listen", hwnd)])

    def test_paint_keys_are_yours_when_paint_is_not_in_front(self):
        self.front = BROWSER
        for key in "CV12ASBFGHZXT":
            self.assertFalse(self.tap(key), key)
        self.assertTrue(self.app.paint_jobs.empty() and self.app.jobs.empty())

    def test_nothing_is_taken_while_disarmed_or_paused(self):
        for self.app.armed, self.app.paused in ((False, False), (True, True)):
            for key in (*"CV12ASBFGHZXTDM", 0x20):
                self.assertFalse(self.tap(key), key)

    def test_ctrl_combinations_are_yours(self):
        self.keys_down = {winapi.VK_CTRL}
        for key in "CVASZXBFDM":
            self.assertFalse(self.tap(key), key)

    def test_action_is_dropped_if_another_window_came_forward(self):
        self.front = PAINT_B
        self.actions.do("undo", PAINT_A)
        self.actions.do("zoom", PAINT_A, 120)
        self.assertEqual(self.sent, [])
        p = paint.Paint(self.app)
        p.r = mock.Mock()
        p.do("tool", "Fill", PAINT_A)
        self.assertEqual(p.r.mock_calls, [])
        self.assertIn("no longer in front", self.app.paint_note)

    def test_busy_paint_is_asked_twice_but_never_pressed_twice(self):
        p = paint.Paint(self.app)
        p.r, calls = mock.Mock(), []

        def slow_to_start(hwnd, arg):
            calls.append(arg)
            if len(calls) == 1:
                raise LookupError("no answer")
            p.press(hwnd, "button")
        with mock.patch.object(p, "_color", slow_to_start):
            p.do("color", 1, PAINT_A)
        self.assertEqual((len(calls), p.r.press.call_count, self.app.color_note), (2, 1, ""))

        def fails_after_pressing(hwnd, arg):
            p.press(hwnd, "button")
            raise OSError("timed out")
        p.r.press.reset_mock()
        with mock.patch.object(p, "_color", fails_after_pressing), mock.patch.object(p, "_backup") as backup:
            p.do("color", 1, PAINT_A)
        self.assertEqual((p.r.press.call_count, backup.call_count), (1, 0))

    def test_space_uses_the_tool_of_the_paint_under_the_cursor(self):
        self.app.paint_tools = {PAINT_A: "Pencil", PAINT_B: "Text"}
        for under, job in ((PAINT_A, "down"), (PAINT_B, "click")):
            self.under = under
            self.keys.event(0x20, True)
            self.assertEqual(self.drain(self.app.jobs), [(job,)])
            self.keys.event(0x20, False)
            self.assertEqual(self.drain(self.app.jobs), [("up",)] if job == "down" else [])

    def test_space_lets_go_even_if_disarmed_meanwhile(self):
        self.app.paint_tools = {PAINT_A: "Brush"}
        self.keys.event(0x20, True)
        self.tap(0x77)                                    # F8
        self.assertFalse(self.app.armed)
        self.keys.event(0x20, False)
        self.assertEqual(self.drain(self.app.jobs), [("down",), ("up",)])

    def test_f8_f9_once_per_press_and_never_taken(self):
        self.assertFalse(self.tap(0x77))
        self.assertFalse(self.app.armed)
        self.assertFalse(self.tap(0x78))
        self.assertTrue(self.app.log_wanted)

    def test_wheel_zooms_only_the_paint_in_front(self):
        wheel = lambda: self.mouse.event(input_hooks.WM_WHEEL, 500, 400, 120, False)
        self.assertTrue(wheel())
        self.assertEqual(self.drain(self.app.jobs), [("zoom", PAINT_A, 120)])
        for setup in (dict(front=BROWSER), dict(under=PAINT_B), dict(keys_down={winapi.VK_SHIFT}),
                      dict(keys_down={winapi.VK_CTRL})):
            with mock.patch.multiple(self, **setup):
                self.assertFalse(wheel(), setup)

    def test_undo_waits_for_the_button(self):
        self.app.held = True
        self.actions.do("undo", PAINT_A)
        self.assertEqual(self.sent, [])
        self.app.held = False
        self.actions.do("undo", PAINT_A)
        self.assertEqual(self.sent, [("ctrl", 0x5A)])

    def test_teaching_saves_relative_to_the_window(self):
        self.app.teach_list, self.app.teach_i = TOOL_SPOTS, 0
        self.cursor = (262.0, 88.0)
        self.assertTrue(self.keys.event(0x0D, True) and self.keys.event(0x0D, False))
        self.assertEqual(self.app.spots.by_width["1366"]["pencil"], [262, 65])
        self.assertEqual(self.app.teach_i, 1)
        self.assertEqual(self.app.spots.get((300, 123, 1366, 600), "pencil"), (562, 188))
        self.assertIsNone(self.app.spots.get((0, 0, 884, 600), "pencil"))     # other width: not guessed
        self.keys.event(0x1B, True)
        self.assertIsNone(self.app.teach_i)

    def test_every_key_has_one_job(self):
        fixed = [0x20, 0x44, 0x5A, 0x58, 0x46, 0x42, 0x77, 0x78, *input_hooks.COLOR_KEYS,
                 *input_hooks.CUSTOM_KEYS, *input_hooks.FLIP_KEYS]
        from settings import LETTER_KEYS
        everything = fixed + [ord(k) for k in LETTER_KEYS + list("RPLQ")]
        self.assertEqual(len(everything), len(set(everything)))


class SettingsFile(Case):
    def test_your_settings_carry_over(self):
        shutil.copy(os.path.join(BACKUP, "airdraw_settings.json"), self.folder)
        with open(os.path.join(BACKUP, "airdraw_settings.json"), encoding="utf-8") as f:
            yours = json.load(f)
        S = Settings(self.folder).load()
        self.assertEqual({k: S[k] for k in yours}, yours)
        self.assertTrue(S["pan_on"] and S["pan_buttons"] == "Both" and not S["pan_invert"])
        S.put("pan_speed", 150)
        S.save()
        again = Settings(self.folder).load()
        self.assertEqual({k: again[k] for k in yours}, yours)
        self.assertEqual(again["pan_speed"], 150)

    def test_your_spots_carry_over(self):
        for f in ("airdraw_settings.json", "airdraw_tool_spots.json"):
            shutil.copy(os.path.join(BACKUP, f), self.folder)
        spots = Spots(self.folder).load(Settings(self.folder).load(), (0, 23, 1366))
        self.assertEqual((spots.saved(TOOL_SPOTS), spots.saved(CUSTOM_SPOTS)), (12, 10))
        self.assertEqual(spots.get((0, 23, 1366, 745), "custom 1"), (792, 132))
        spots.save_if_due()
        self.assertEqual(Spots(self.folder).load(DEFAULTS, (0, 0, 1)).by_width, spots.by_width)

    def test_damaged_file_is_kept_and_defaults_used(self):
        with open(os.path.join(self.folder, "airdraw_settings.json"), "w") as f:
            f.write("{ broken")
        self.assertEqual(Settings(self.folder).load()["accel"], DEFAULTS["accel"])
        self.assertTrue(any("damaged" in f for f in os.listdir(self.folder)))

    def test_limits_and_key_swap(self):
        S = Settings(self.folder)
        S.put("max_speed", 9999)
        self.assertEqual(S["max_speed"], 400)
        S.put("voice_key", "M")
        self.assertEqual((S["voice_key"], S["mag_key"]), ("M", "T"))


class Hands(unittest.TestCase):
    @staticmethod
    def hand(x):
        return [(x, 0.5, 0.0)] * 21

    def test_chosen_hand_only(self):
        p = HandPicker()
        self.assertEqual(p.pick([self.hand(.2), self.hand(.8)], ["Right", "Left"], "Left", False, 0), 1)
        self.assertEqual(p.pick([self.hand(.8)], ["Right"], "Left", False, .1), 0)      # label flickers
        self.assertIsNone(p.pick([self.hand(.2)], ["Right"], "Left", False, 5))

    def test_either_hand_hands_over(self):
        p = HandPicker()
        left, right = self.hand(.2), self.hand(.8)
        self.assertEqual(p.pick([left], ["Left"], "Either", False, 0), 0)
        self.assertEqual(p.pick([right, left], ["Right", "Left"], "Either", False, .1), 1)   # keeps it
        self.assertIsNone(p.pick([right], ["Right"], "Either", False, .3))                   # not yet
        self.assertEqual(p.pick([right], ["Right"], "Either", False, .7), 0)                 # takes over
        self.assertTrue(p.changed)
        self.assertEqual(p.pick([left, right], ["Left", "Right"], "Either", False, .8), 1)
        self.assertFalse(p.changed)


class Small(unittest.TestCase):
    def test_voice_words(self):
        self.assertEqual(voice.pick("uh five point star"), "five point star")
        self.assertEqual(voice.pick("circle no square"), "square")
        self.assertIsNone(voice.pick("hello"))
        self.assertEqual(len(voice.WORDS), 48)

    def test_custom_slots_wrap_and_skip(self):
        f = [True, True, False, True] + [False] * 6
        self.assertEqual([paint.next_slot(s, d, f) for s, d in ((None, 1), (None, -1), (1, 1), (3, 1), (0, -1))],
                         [0, 3, 3, 0, 3])
        self.assertIsNone(paint.next_slot(None, 1, [False] * 10))

    def test_camera_choice(self):
        both = ["Camo", "HP True Vision HD Camera"]
        choose = camera.choose_camera
        self.assertEqual(choose(1, "", both), 1)                           # your saved number
        self.assertEqual(choose(1, "HP True Vision HD Camera", both[::-1]), 0)     # numbers swapped
        self.assertEqual(choose(0, "Camo", both[1:]), 0)                   # phone missing: what there is
        self.assertEqual(choose(-1, "", both[::-1]), 1)                    # nothing chosen: Camo


class FakeCap:
    def __init__(self, read):
        self.read, self.released = read, False

    def release(self):
        self.released = True


class CameraThread(Case):
    def start(self, opener):
        app = App(Settings(self.folder), Spots(self.folder), winapi.Screen())
        cam = camera.Camera(app, opener=opener, names=lambda: ["Camo"])
        cam.start()
        self.addCleanup(app.quit.set)
        return app, cam

    def test_newest_picture_and_release(self):
        import numpy as np
        cap = FakeCap(lambda: (time.sleep(0.01), (True, np.full((480, 640, 3), 99, np.uint8)))[1])
        app, cam = self.start(lambda i: cap)
        self.assertIsNotNone(cam.newest(0, 3))
        app.quit.set()
        cam.join(1)
        self.assertTrue(cap.released and not cam.is_alive())

    def test_stuck_driver_is_never_opened_twice(self):
        opens, let_go = [], threading.Event()
        self.addCleanup(let_go.set)
        with mock.patch.object(camera, "STUCK_S", 0.2):
            app, cam = self.start(lambda i: (opens.append(i), let_go.wait(20), None)[2])
            time.sleep(0.6)
            self.assertTrue(cam.stuck())
            t = time.perf_counter()
            cam.reconnect()                               # R: a fresh copy instead of a second open
            self.assertLess(time.perf_counter() - t, 0.05)
        self.assertEqual(opens, [0])
        self.assertTrue(app.restart and app.quit.is_set())

    def test_failing_camera_keeps_retrying(self):
        opens = []
        with mock.patch.object(camera, "RETRY_S", (0.05,)):
            self.start(lambda i: opens.append(i))
            time.sleep(0.6)
        self.assertGreater(len(opens), 2)


class OneCopy(Case):
    def test_lock_and_stuck_copy(self):
        names = dict(lock="Local\\airdraw-test-lock", quit_event="Local\\airdraw-test-quit",
                     pid_file=os.path.join(self.folder, "pid"), window="airdraw test, no such window")
        code = ("import sys,time; sys.path.insert(0, sys.argv[1]); import instance; "
                f"o = instance.OneCopy(**{names!r}); print(o.take(), flush=True); time.sleep(60)")
        stuck = subprocess.Popen([sys.executable, "-c", code, APP], stdout=subprocess.PIPE, text=True)
        self.addCleanup(stuck.kill)
        self.assertEqual(stuck.stdout.readline().strip(), "True")
        one = instance.OneCopy(**names)
        self.assertFalse(one.take())
        self.assertEqual(one.other_pid(), stuck.pid)
        self.assertTrue(one.get_in())                     # it ignores the request, so it is ended
        self.assertIsNotNone(stuck.wait(2))
        one.release()
        self.assertFalse(os.path.exists(names["pid_file"]))
        stuck.stdout.close()

    def test_never_mistakes_another_program_for_airdraw(self):
        pid_file = os.path.join(self.folder, "pid")
        with open(pid_file, "w") as f:
            f.write(str(os.getppid()))
        os.utime(pid_file, (time.time() - 9e6,) * 2)      # an old note; the number was reused since
        self.assertIsNone(instance.OneCopy(pid_file=pid_file).other_pid())


if __name__ == "__main__":
    unittest.main()
