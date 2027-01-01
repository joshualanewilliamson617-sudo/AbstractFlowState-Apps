"""Builds where-are-you-going.html: Teleport as Reprojection, Number Field Volume, White Hole and SOS Beacon in one page,
with a Math tab for the Teleport jump.

The four apps are read from the versions folder (../versions), listed in versions.json, and are never edited by this script.
Each app has a base line, which never changes, and any number of updates built on it. Every version is stored whole
inside the shell page (shell.html), and the open one runs in its own frame.
Teleport's copies get a small bridge so the shell can read each jump and start one.
Every copy gets the Updates menu (bridge-updates.js): a button beside the app's controls button that opens another version.

Run from anywhere:  python docs/fleet/history/where-are-you-going/build/build.py
"""
import json, os, sys

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.abspath(os.path.join(HERE, '..', '..', '..', '..', '..'))
OUT = os.path.join(ROOT, 'where-are-you-going.html')
VERSIONS = os.path.join(HERE, '..', 'versions')
APPS = [('__SRC_TELEPORT__', 'Teleport'), ('__SRC_VOLUME__', 'Volume'), ('__SRC_WHITEHOLE__', 'Whitehole'), ('__SRC_SOS__', 'Sos')]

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
    with open(os.path.join(VERSIONS, 'versions.json'), encoding='utf-8') as f:
        listed = json.load(f)
    menu = read(os.path.join(HERE, 'bridge-updates.js'))
    for mark, key in APPS:
        versions = listed[key]
        if not versions or versions[0]['id'] != 'base':
            sys.exit('STOP: the first version of %s must be the base line' % key)
        shown = [{'id': v['id'], 'name': v['name'], 'date': v['date'], 'note': v['note']} for v in versions]
        pages = {}
        for v in versions:
            name = v['file']
            app = read(os.path.join(VERSIONS, name))
            if 'href="#' in app:
                sys.exit('STOP: %s has a plain "#" link. Inside a frame that loads this page again (see Lessons in CLAUDE-SYNC.md).' % name)
            once(app, '</body>', name)
            extra = ''
            if key == 'Teleport':
                for need in ('let tiles = []', 'let home = 0, dest = 0, phase = \'rest\'', 'const LATTICE_Y', 'function teleport('):
                    once(app, need, name)
                extra = read(os.path.join(HERE, 'bridge-teleport.js'))
            head = '<script>window.WAYG = ' + json.dumps({'app': key, 'cur': v['id'], 'versions': shown}).replace('</', '<\\/') + ';</script>\n'
            pages[v['id']] = app.replace('</body>', extra + head + menu + '</body>')
        once(page, mark, 'shell.html')
        page = page.replace(mark, as_json(pages))
    with open(OUT, 'w', encoding='utf-8', newline='\n') as f:
        f.write(page)
    print('built', OUT, len(page.encode('utf-8')), 'bytes')

main()
