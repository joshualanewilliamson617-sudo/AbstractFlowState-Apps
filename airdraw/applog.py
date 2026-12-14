"""airdraw_debug.log: startup timings, tracking speed, window stalls, errors.
Also catches hard crashes inside libraries (faulthandler)."""

import faulthandler
import os
import sys
import threading
import time
import traceback

HERE = os.path.dirname(os.path.abspath(__file__))
FILE = os.path.join(HERE, "airdraw_debug.log")
KEEP = 256 * 1024

T0 = time.perf_counter()
verbose = False                  # mirrors the "Verbose log" setting
_f = None
_lock = threading.Lock()


class _Sink:
    """With pythonw there is no console, and a library that prints would fail."""
    encoding = "utf-8"

    def write(self, s):
        return len(s)

    def flush(self):
        pass

    def isatty(self):
        return False


def start(path=FILE):
    global _f
    try:
        if os.path.exists(path) and os.path.getsize(path) > 2 * KEEP:
            with open(path, "rb") as f:
                f.seek(-KEEP, 2)
                tail = f.read()
            with open(path, "wb") as f:
                f.write(tail[tail.find(b"\n") + 1:])
        _f = open(path, "a", encoding="utf-8", errors="replace")
        faulthandler.enable(file=_f, all_threads=True)
    except OSError:
        _f = None
    if sys.stdout is None:
        sys.stdout = _Sink()
    if sys.stderr is None:
        sys.stderr = _Sink()
    threading.excepthook = lambda a: log(
        f"ERROR in thread {a.thread.name if a.thread else '?'}\n"
        + "".join(traceback.format_exception(a.exc_type, a.exc_value, a.exc_traceback)))


def log(text):
    if _f is None:
        return
    head = f"{time.strftime('%Y-%m-%d %H:%M:%S')} [{threading.current_thread().name}] "
    with _lock:
        try:
            for line in str(text).rstrip("\n").split("\n"):
                _f.write(head + line + "\n")
            _f.flush()
        except Exception:
            pass


def detail(text):
    if verbose:
        log(text)


def stage(name):
    log(f"startup {time.perf_counter() - T0:6.2f} s  {name}")


def error(what):
    log(f"ERROR: {what}\n{traceback.format_exc()}")


def dump_threads(why):
    log(why)
    if _f is not None:
        with _lock:
            try:
                faulthandler.dump_traceback(file=_f, all_threads=True)
                _f.flush()
            except Exception:
                pass


def exit_later(seconds):
    """Last safety net: a timer outside Python ends the process even if
    Python itself is stuck."""
    try:
        if _f is not None:
            faulthandler.dump_traceback_later(seconds, exit=True, file=_f)
    except Exception:
        pass
