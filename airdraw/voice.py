"""Hold T and say a tool. Offline. Nothing of this is loaded until the first time
you press T, which saves a lot of memory. The microphone opens at once even then,
so the first word isn't lost while the speech model loads."""

import json
import os
import queue
import threading

import applog
from state import now

HERE = os.path.dirname(os.path.abspath(__file__))
MODEL = os.path.join(HERE, "vosk-model-small-en-us-0.15")
TAIL_S = 0.15          # keep listening this long after T is let go (the end of the word)
SHOW_S = 3.0           # the heard word stays on the camera view this long

# what you say -> the button's name in Paint
WORDS = {
    "pencil": "Pencil", "fill": "Fill", "paint bucket": "Fill", "bucket": "Fill", "text": "Text",
    "eraser": "Eraser", "color picker": "Color picker", "magnifier": "Magnifier",
    "brush": "Brushes", "brushes": "Brushes",
    # shapes
    "line": "Line", "curve": "Curve", "oval": "Oval", "circle": "Oval", "rectangle": "Rectangle",
    "square": "Rectangle", "rounded rectangle": "Rounded rectangle", "polygon": "Polygon",
    "triangle": "Triangle", "right triangle": "Right triangle", "diamond": "Diamond",
    "pentagon": "Pentagon", "hexagon": "Hexagon", "right arrow": "Right arrow",
    "arrow": "Right arrow", "left arrow": "Left arrow", "up arrow": "Up arrow",
    "down arrow": "Down arrow", "four point star": "Four-point star",
    "five point star": "Five-point star", "star": "Five-point star",
    "six point star": "Six-point star",
    # (the speech model doesn't know "callout", so it's said as two words)
    "rounded rectangular call out": "Rounded rectangular callout", "oval call out": "Oval callout",
    "cloud call out": "Cloud callout", "heart": "Heart", "lightning": "Lightning",
    # brush types
    "calligraphy brush": "Calligraphy brush", "calligraphy pen": "Calligraphy pen",
    "airbrush": "Airbrush", "spray": "Airbrush", "oil brush": "Oil brush", "oil": "Oil brush",
    "crayon": "Crayon", "marker": "Marker", "natural pencil": "Natural pencil",
    "watercolor brush": "Watercolor brush", "watercolor": "Watercolor brush"}


def pick(text):
    """The last tool named in `text`. The longest match wins, so "five point
    star" is one tool, not "star"."""
    w, out, i = text.split(), None, 0
    while i < len(w):
        for n in (4, 3, 2, 1):
            words = " ".join(w[i:i + n])
            if len(w) - i >= n and words in WORDS:
                out, i = words, i + n
                break
        else:
            i += 1
    return out


class Voice:
    def __init__(self, app):
        self.app = app
        self.gen = 0                     # goes up with each Refresh voice

    def start(self):
        threading.Thread(target=self._run, args=(self.gen,), name="voice", daemon=True).start()

    def refresh(self):
        """Start voice afresh: a new thread, speech model and microphone list. A
        stuck old thread is left behind and ignored."""
        app = self.app
        self.gen += 1
        app.voice_down = app.voice_listening = False
        app.voice_state = "loads when you next use it"
        app.voice_heard, app.voice_note, app.voice_at = "", "refreshed", now()
        app.teach_i = None
        app.paint_refresh = True
        app.voice_jobs = queue.Queue()   # the old thread keeps the old queue
        self.start()

    def _load(self):
        import vosk
        vosk.SetLogLevel(-1)
        if not os.path.isdir(MODEL):
            raise FileNotFoundError(f"no {os.path.basename(MODEL)} folder")
        return vosk.KaldiRecognizer(vosk.Model(MODEL), 16000, json.dumps(list(WORDS) + ["[unk]"]))

    def _run(self, gen):
        app, jobs, rec, sd = self.app, self.app.voice_jobs, None, None
        while not app.quit.is_set() and gen == self.gen:
            try:
                _, hwnd = jobs.get(timeout=0.5)
            except queue.Empty:
                continue
            mic, audio, done = None, queue.Queue(), threading.Event()
            pressed = now()
            app.voice_heard, app.voice_note, app.voice_at = "", "", pressed
            try:
                if sd is None:
                    import sounddevice as sd
                    if gen:              # a refresh: look for microphones again
                        sd._terminate()
                        sd._initialize()

                def heard(data, n, t, status):
                    audio.put(bytes(data))
                    up = app.voice_up_at
                    if app.quit.is_set() or gen != self.gen or (
                            not app.voice_down and (up is None or now() - up > TAIL_S)):
                        done.set()
                        raise sd.CallbackStop
                mic = sd.RawInputStream(samplerate=16000, blocksize=800, dtype="int16", channels=1,
                                        callback=heard)
                mic.start()
                app.voice_listening = True
                if rec is None:
                    app.voice_state = "loading..."
                    rec = self._load()
                    applog.log(f"voice loaded in {now() - pressed:.1f} s")
                app.voice_state = "ready"
                silent_since = now()
                while not (done.is_set() and audio.empty()) and not app.quit.is_set():
                    try:
                        rec.AcceptWaveform(audio.get(timeout=0.03))
                        silent_since = now()
                    except queue.Empty:
                        if now() - silent_since > 2:
                            raise OSError("the microphone sends no sound")
                app.voice_listening = False
                mic.close()
                mic = None
                word = pick(json.loads(rec.FinalResult()).get("text", ""))
                if gen != self.gen or app.quit.is_set():
                    return
                app.voice_heard = word or ""
                app.voice_note = "" if word else "didn't catch a tool name"
                app.voice_at = now()
                if word:                 # for the Paint that was in front when T went down
                    app.paint_jobs.put(("voice", WORDS[word], hwnd))
            except Exception as e:
                applog.error("voice")
                if gen == self.gen:
                    app.voice_heard, app.voice_note, app.voice_at = "", f"voice problem ({e})", now()
                    app.voice_state = "ready" if rec is not None else f"off ({e})"
                if rec is not None:
                    rec.Reset()
            finally:
                if gen == self.gen:
                    app.voice_listening = False
                if mic is not None:
                    try:
                        mic.abort()
                        mic.close()
                    except Exception:
                        pass
