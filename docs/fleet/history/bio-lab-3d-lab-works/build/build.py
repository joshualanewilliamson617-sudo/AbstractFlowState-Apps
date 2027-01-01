"""Builds Bio-Lab-3D-Lab-Works.html: Bio Lab and 3D Lab Works in one page.

The two apps are read from their own live files and are never edited by this script.
Each is stored whole inside the shell page (shell.html) and runs in its own frame.
Each copy gets a small bridge script added just before its </body>. The bridges only read
the app's state, so the shell knows which grade or bench is open. No app code is changed.

Run from anywhere:  python docs/fleet/history/bio-lab-3d-lab-works/build/build.py
"""
import json, os, sys

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.abspath(os.path.join(HERE, '..', '..', '..', '..', '..'))
OUT = os.path.join(ROOT, 'Bio-Lab-3D-Lab-Works.html')

def read(path):
    with open(path, encoding='utf-8', newline='') as f:
        return f.read().replace('\r\n', '\n')

def once(text, mark, name):
    if text.count(mark) != 1:
        sys.exit('STOP: expected exactly one "%s" in %s, found %d' % (mark[:50], name, text.count(mark)))

def as_json(html):
    return json.dumps(html, ensure_ascii=False).replace('</', '<\\/').replace('<!--', '\\u003c!--')

def with_bridge(app_path, bridge, name, needs):
    html = read(app_path)
    for mark in needs:          # the names the bridge reads must still be in the app
        if mark not in html:
            sys.exit('STOP: "%s" not found in %s; the bridge would not work' % (mark, name))
    once(html, '</body>', name)
    return html.replace('</body>', read(os.path.join(HERE, bridge)) + '</body>')

def main():
    bio = with_bridge(os.path.join(ROOT, 'learning-apps', 'bio-lab.html'), 'bridge-bio.js', 'Bio Lab',
                      ["const N={scr:'home',grade:1,sample:null}", 'const TOPIC=[', 'function go(scr,grade,sample)'])
    lab = with_bridge(os.path.join(ROOT, 'learning-apps', '3d-lab-works.html'), 'bridge-lab.js', '3D Lab Works',
                      ['const PN = { open: false', "$('ptitle').textContent = title"])
    shell = read(os.path.join(HERE, 'shell.html'))
    for mark in ('__SRC_BIO__', '__SRC_LAB__'):
        once(shell, mark, 'shell.html')
    page = shell.replace('__SRC_BIO__', as_json(bio)).replace('__SRC_LAB__', as_json(lab))
    with open(OUT, 'w', encoding='utf-8', newline='\n') as f:
        f.write(page)
    print('built', OUT, len(page.encode('utf-8')), 'bytes')

main()
