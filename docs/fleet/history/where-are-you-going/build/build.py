"""Builds where-are-you-going.html: Teleport as Reprojection, Number Field Volume, White Hole and SOS Beacon in one page,
with a Math tab for the Teleport jump.

The four apps are read from their own live files and are never edited by this script.
Each is stored whole inside the shell page (shell.html) and runs in its own frame.
Teleport's copy gets a small bridge so the shell can read each jump and start one.

Run from anywhere:  python docs/fleet/history/where-are-you-going/build/build.py
"""
import json, os, sys

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.abspath(os.path.join(HERE, '..', '..', '..', '..', '..'))
OUT = os.path.join(ROOT, 'where-are-you-going.html')
APPS = [('__SRC_TELEPORT__', 'teleport_projection.html'), ('__SRC_VOLUME__', 'numberfield-volume.html'),
        ('__SRC_WHITEHOLE__', 'entangle3d.html'), ('__SRC_SOS__', 'sos-beacon.html')]

def read(path):
    with open(path, encoding='utf-8', newline='') as f:
        return f.read().replace('\r\n', '\n')

def once(text, mark, name):
    if text.count(mark) != 1:
        sys.exit('STOP: expected exactly one "%s" in %s, found %d' % (mark[:50], name, text.count(mark)))

def as_json(html):
    return json.dumps(html, ensure_ascii=False).replace('</', '<\\/').replace('<!--', '\\u003c!--')

def main():
    page = read(os.path.join(HERE, 'shell.html'))
    for mark, name in APPS:
        app = read(os.path.join(ROOT, name))
        if 'href="#' in app:
            sys.exit('STOP: %s has a plain "#" link. Inside a frame that loads this page again (see Lessons in CLAUDE-SYNC.md).' % name)
        if mark == '__SRC_TELEPORT__':
            once(app, '</body>', name)
            for need in ('let tiles = []', 'let home = 0, dest = 0, phase = \'rest\'', 'const LATTICE_Y', 'function teleport('):
                once(app, need, name)
            app = app.replace('</body>', read(os.path.join(HERE, 'bridge-teleport.js')) + '</body>')
        once(page, mark, 'shell.html')
        page = page.replace(mark, as_json(app))
    with open(OUT, 'w', encoding='utf-8', newline='\n') as f:
        f.write(page)
    print('built', OUT, len(page.encode('utf-8')), 'bytes')

main()
