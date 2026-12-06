#!/usr/bin/env python3
"""開発用：python3 -I tools/g.py <file> <語句> [前の字数=80] [後の字数=120] [最大件数=20]  語句の前後を切って表示（行番号つき）。"""
import sys
f, pat = sys.argv[1], sys.argv[2]
a = int(sys.argv[3]) if len(sys.argv) > 3 else 80
b = int(sys.argv[4]) if len(sys.argv) > 4 else 120
mx = int(sys.argv[5]) if len(sys.argv) > 5 else 20
s = open(f, encoding='utf-8').read()
i = 0; n = 0
tot = s.count(pat)
print('count =', tot)
while n < mx:
    i = s.find(pat, i)
    if i < 0: break
    ln = s.count('\n', 0, i) + 1
    print(f'L{ln}: ' + repr(s[max(0, i - a):i + len(pat) + b]))
    i += len(pat); n += 1
