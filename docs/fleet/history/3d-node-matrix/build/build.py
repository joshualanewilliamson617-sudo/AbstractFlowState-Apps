"""Builds 3D-Node-Matrix.html: Multiplicative Cube Lattice, Orbital Node Matrix and the node games in one page.

Each app is read from its own live file and is never edited by this script.
Each is stored whole inside the shell page (shell.html) and runs in its own frame.
Apps with bridge=True get a small script added just before their </body>; it only reads the NODES number on screen.

To add a tab: add one line to APPS and run this script.
Run from anywhere:  python docs/fleet/history/3d-node-matrix/build/build.py
"""
import json, os, sys

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.abspath(os.path.join(HERE, '..', '..', '..', '..', '..'))
OUT = os.path.join(ROOT, '3D-Node-Matrix.html')

# id, label on the tab, file, one-line note for the Options list, bridge
APPS = [
    ('cube', 'Cube Lattice', 'meta-ai/multiplicative-cubic-node-lattice.html', 'place, join and delete glowing nodes in a 3D cube', True),
    ('orb', 'Orbital Matrix', 'meta-ai/orbital-node-matrix.html', '3D nodes on a sphere round a glowing core', True),
    ('chain', 'Chain Pop', 'node-games/chain-pop.html', 'game: one tap starts a chain of popping nodes', False),
    ('link', 'Link the Nodes', 'node-games/link-the-nodes.html', 'game: join nodes of one colour before they float away', False),
    ('number', 'Number Pop', 'node-games/number-pop.html', 'game: pop the numbers that fit the rule', False),
    ('prism', 'Prism Pop-Up', 'node-games/prism-pop-up.html', 'pop up an equal-sided prism, then build the next one inside it', False),
    ('lines', 'Line Link', 'node-games/acute-line-nodes.html', 'endless lines that cross at a sharp angle, and a node that finds each crossing', False),
    ('walk', 'Compass Walker', 'node-games/compass-walker.html', 'two endless crossed lines that walk across a 3D grid like a drawing compass', False),
    ('shape', 'Build the Shape', 'node-games/build-the-shape.html', 'game: copy a shape onto a 3D lattice', False),
]

def read(path):
    with open(path, encoding='utf-8', newline='') as f:
        return f.read().replace('\r\n', '\n')

def once(text, mark, name):
    if text.count(mark) != 1:
        sys.exit('STOP: expected exactly one "%s" in %s, found %d' % (mark[:50], name, text.count(mark)))

def as_json(html):
    return json.dumps(html, ensure_ascii=False).replace('</', '<\\/').replace('<!--', '\\u003c!--')

def main():
    shell = read(os.path.join(HERE, 'shell.html'))
    bridge = read(os.path.join(HERE, 'bridge.js'))
    frames, sources, tabs = [], [], []
    for aid, label, path, note, use_bridge in APPS:
        html = read(os.path.join(ROOT, path))
        if use_bridge:
            k = html.rfind('</body>')
            if k < 0: sys.exit('STOP: no </body> in ' + path)
            if '>NODES<' not in html and '"NODES"' not in html: sys.exit('STOP: no NODES label in ' + path + '; the bridge would not work')
            html = html[:k] + bridge.replace('__APP__', aid) + html[k:]
        frames.append('  <iframe id="f_%s" title="%s" role="tabpanel" hidden></iframe>' % (aid, label))
        sources.append('<script id="src_%s" type="application/json">%s</script>' % (aid, as_json(html)))
        tabs.append({'id': aid, 'label': label, 'note': note})
    for mark in ('__FRAMES__', '__SOURCES__', '__TABS__'):
        once(shell, mark, 'shell.html')
    page = shell.replace('__FRAMES__', '\n'.join(frames)).replace('__TABS__', json.dumps(tabs, ensure_ascii=False)).replace('__SOURCES__', '\n'.join(sources))
    with open(OUT, 'w', encoding='utf-8', newline='\n') as f:
        f.write(page)
    print('built', OUT, len(page.encode('utf-8')), 'bytes,', len(APPS), 'apps')

main()
