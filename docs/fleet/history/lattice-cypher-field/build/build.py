"""Builds Lattice-Cypher-Field.html.

The two source apps are read from ../original and are never edited by hand.
Each one gets the small bridge (bridge.js) added at the end of its own script,
then both are stored whole inside the shell page (shell.html) and shown side
by side in two frames.

Run from anywhere:  python docs/fleet/history/lattice-cypher-field/build/build.py
"""
import json, os, re, sys

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.abspath(os.path.join(HERE, '..', '..', '..', '..', '..'))
ORIG = os.path.join(HERE, '..', 'original')
OUT = os.path.join(ROOT, 'Lattice-Cypher-Field.html')

NEEDED = ['makeKeyScalar', 'aadOf', 'sealMessage', 'writeField', 'syncField', 'paintTape', 'paintStage',
          'renderInspector', 'selectNode', 'ALPHABET', 'UNIT', 'address', 'safeBoot',
          'setMode', 'shellsFor', 'offsetFor', 'revealNode', 'placeRotor', 'updateRotor', 'flyTo', 'worldOf']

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
    lite = with_bridge(read(os.path.join(ORIG, 'Lattice-Cipher-Field-Lite.html')), bridge, 'Lite')
    tape = with_bridge(read(os.path.join(ORIG, 'Lattice-Cipher-Field-and-Bit-Tape.html')), bridge, 'Bit Tape')
    for mark in ('__SRC_LITE__', '__SRC_TAPE__'):
        if shell.count(mark) != 1:
            sys.exit('STOP: the shell must hold %s exactly once' % mark)
    page = shell.replace('__SRC_LITE__', as_json(lite)).replace('__SRC_TAPE__', as_json(tape))
    with open(OUT, 'w', encoding='utf-8', newline='\n') as f:
        f.write(page)
    print('built', OUT, len(page.encode('utf-8')), 'bytes')

main()
