#!/usr/bin/env python3
"""Mark or clear 'pushing' on the fleet pass line in CLAUDE-SYNC.md, and log a push. Keeps CRLF. Stops if the line is not found."""
import sys, re, datetime
p = 'CLAUDE-SYNC.md'
s = open(p, encoding='utf-8', newline='').read()
i = s.index('- 2026-12-22 21:25 EST'); j = s.index('\r\n', i); line = s[i:j]
m = re.search(r'Status: [^.]*\.(?: \([^)]*\)\.)?$', line) or re.search(r'Status: .*$', line)
assert m, 'no Status at the end of the fleet line'
head = line[:m.start()]
now = datetime.datetime.now().strftime('%Y-%m-%d %H:%M')
if sys.argv[1] == 'pushing':
    new = head + f'Status: pushing ({sys.argv[2]}, {now} EST).'
else:
    br, commit, what = sys.argv[2:5]
    new = head + f'Pushed {now} EST: merge commit {commit} ({br}) put up {what}. Status: in progress, not pushing.'
open(p, 'w', encoding='utf-8', newline='').write(s[:i] + new + s[j:])
print('sync line:', new[-160:])
