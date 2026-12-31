"""Builds Lattice-Cypher-Field.html.

The two source apps are read from ../original and are never edited by hand.
The Bit Tape app gets the small bridge (bridge.js) added at the end of its own
script and is stored whole, once, inside the shell page (shell.html). The shell
shows it in two frames side by side: flat drawing on the left, 3D on the right.

Run from anywhere:  python docs/fleet/history/lattice-cypher-field/build/build.py
"""
import json, os, re, sys

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.abspath(os.path.join(HERE, '..', '..', '..', '..', '..'))
ORIG = os.path.join(HERE, '..', 'original')
OUT = os.path.join(ROOT, 'Lattice-Cypher-Field.html')

NEEDED = ['makeKeyScalar', 'aadOf', 'sealMessage', 'writeField', 'syncField', 'paintTape', 'paintStage',
          'renderInspector', 'selectNode', 'ALPHABET', 'UNIT', 'address', 'safeBoot',
          'setMode', 'shellsFor', 'offsetFor', 'revealNode', 'placeRotor', 'updateRotor', 'flyTo', 'worldOf', 'autoShells', 'minimumFreq', 'MAX_FREQ']

# The app's own ceiling on field growth is 8 shells (2,057 nodes). Lane asked for the field to grow as
# large as possible. Measured on his laptop: 16 shells (14,993 nodes) still draws at about 30 frames a
# second in the flat drawing; 20 shells drops to about 15. So the copy inside this page is built with 16.
# This is the one place where the app code inside the page differs from the original file.
FIELD_MAX = 16
CEILING = 'const MAX_FREQ = 8;'

def read(path):
    with open(path, encoding='utf-8', newline='') as f:
        return f.read()

def with_bridge(html, bridge, name):
    end = html.rindex('</script>')
    start = html.rindex('<script', 0, end)
    body = html[start:end]
    for word in NEEDED:
        if word not in body:
            sys.exit('STOP: "%s" was not found in the app script of %s' % (word, name))
    return html[:end] + bridge + html[end:]

def as_json(html):
    # safe to sit inside a <script type="application/json"> block
    return json.dumps(html, ensure_ascii=False).replace('</', '<\\/').replace('<!--', '\\u003c!--')

def main():
    bridge = read(os.path.join(HERE, 'bridge.js'))
    shell = read(os.path.join(HERE, 'shell.html'))
    # Since 2026-12-31 both frames run the Bit Tape app. The left frame is told to use the flat (2D)
    # drawing, which is what Lite is: Lite has nothing that the Bit Tape app lacks. The Lite original
    # stays in ../original as the record of what the left field started from.
    app = read(os.path.join(ORIG, 'Lattice-Cipher-Field-and-Bit-Tape.html'))
    if app.count(CEILING) != 1:
        sys.exit('STOP: the field ceiling line was not found exactly once in the Bit Tape app')
    app = app.replace(CEILING, 'const MAX_FREQ = %d;' % FIELD_MAX)
    tape = with_bridge(app, bridge, 'Bit Tape')
    for mark in ('__SRC_TAPE__',):
        if shell.count(mark) != 1:
            sys.exit('STOP: the shell must hold %s exactly once' % mark)
    page = shell.replace('__SRC_TAPE__', as_json(tape))
    with open(OUT, 'w', encoding='utf-8', newline='\n') as f:
        f.write(page)
    print('built', OUT, len(page.encode('utf-8')), 'bytes')

main()
