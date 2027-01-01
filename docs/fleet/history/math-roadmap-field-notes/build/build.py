"""Builds Math-Roadmap-Field-Notes.html: Field Notes and Mathematics Roadmap v2 in one page.

The two apps are read from their own live files and are never edited by this script.
Each is stored whole inside the shell page (shell.html) and runs in its own frame.
Each copy gets a small bridge so the shell knows which topic is open and can open one.

Run from anywhere:  python docs/fleet/history/math-roadmap-field-notes/build/build.py
"""
import json, os, sys

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.abspath(os.path.join(HERE, '..', '..', '..', '..', '..'))
OUT = os.path.join(ROOT, 'Math-Roadmap-Field-Notes.html')

def read(path):
    with open(path, encoding='utf-8', newline='') as f:
        return f.read().replace('\r\n', '\n')

def once(text, mark, name):
    if text.count(mark) != 1:
        sys.exit('STOP: expected exactly one "%s" in %s, found %d' % (mark[:50], name, text.count(mark)))

def as_json(html):
    return json.dumps(html, ensure_ascii=False).replace('</', '<\\/').replace('<!--', '\\u003c!--')

def main():
    notes = read(os.path.join(ROOT, 'math-roadmap.html'))
    road = read(os.path.join(ROOT, 'meta-ai', 'mathematics-roadmap-v2-improved.html'))
    shell = read(os.path.join(HERE, 'shell.html'))
    # Field Notes: the bridge goes at the end of its own script
    boot = 'buildMap(); fit(); select(NODES[0].id);'
    once(notes, boot, 'Field Notes')
    notes = notes.replace(boot, boot + read(os.path.join(HERE, 'bridge-notes.js')))
    # Mathematics Roadmap: hand the topic setter out of the app, and report the open topic
    state = '[W,N]=$1.useState("algebra1")'
    once(road, state, 'Mathematics Roadmap')
    road = road.replace(state, state + ',__mrf=(window.__MR={set:N,cur:W},window.parent!==window&&window.__mrfLast!==W&&(window.__mrfLast=W,window.parent.postMessage({mrf:"road",topic:W},"*")))')
    once(road, '</body>', 'Mathematics Roadmap')
    road = road.replace('</body>', read(os.path.join(HERE, 'bridge-road.js')) + '</body>')
    for mark in ('__SRC_NOTES__', '__SRC_ROAD__'):
        once(shell, mark, 'shell.html')
    page = shell.replace('__SRC_NOTES__', as_json(notes)).replace('__SRC_ROAD__', as_json(road))
    with open(OUT, 'w', encoding='utf-8', newline='\n') as f:
        f.write(page)
    print('built', OUT, len(page.encode('utf-8')), 'bytes')

main()
