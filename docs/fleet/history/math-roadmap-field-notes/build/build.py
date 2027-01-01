"""Builds Math-Roadmap-Field-Notes.html (Math Pro): Field Notes, Mathematics Roadmap v2 and Math Field in one page.

The three apps are read from their own live files and are never edited by this script.
Each is stored whole inside the shell page (shell.html) and runs in its own frame.
Each copy gets a small bridge so the shell knows which topic is open and can open one.

Run from anywhere:  python docs/fleet/history/math-roadmap-field-notes/build/build.py
"""
import json, os, re, sys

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
    # Math Field: the bridge goes just before the end of the page; its lesson titles are handed to the shell
    field = read(os.path.join(ROOT, 'math-field.html'))
    once(field, '</body>', 'Math Field')
    data = re.search(r'<script[^>]*id="mfdata"[^>]*>(.*?)</script>', field, re.S)
    if not data: sys.exit('STOP: no mfdata block in Math Field')
    titles = {l['id']: l['title'] for l in json.loads(data.group(1))['lessons']}
    field = field.replace('</body>', read(os.path.join(HERE, 'bridge-field.js')) + '</body>')
    for mark in ('__SRC_NOTES__', '__SRC_ROAD__', '__SRC_FIELD__', '__FIELD_TITLES__'):
        once(shell, mark, 'shell.html')
    page = (shell.replace('__FIELD_TITLES__', json.dumps(titles, ensure_ascii=False)).replace('__SRC_NOTES__', as_json(notes))
            .replace('__SRC_ROAD__', as_json(road)).replace('__SRC_FIELD__', as_json(field)))
    with open(OUT, 'w', encoding='utf-8', newline='\n') as f:
        f.write(page)
    print('built', OUT, len(page.encode('utf-8')), 'bytes')

main()
