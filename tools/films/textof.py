#!/usr/bin/env python3
"""台本から、字幕と、画面に出る字を、場面ごとに取り出す（中身の点検用）。
  python3 tools/films/textof.py <slug>
台本の頭にある部品の定義（場面の前）の字は「■ 場面の前（部品・データの定義）」に出る。"""
import sys,re,os
s=open(os.path.join(os.path.dirname(os.path.abspath(__file__)),sys.argv[1]+'.js'),encoding='utf-8').read()
STR=re.compile(r"'((?:[^'\\\n]|\\.)*)'|\"((?:[^\"\\\n]|\\.)*)\"|`((?:[^`\\]|\\.)*)`")
def strs(t):
    out=[]
    for m in STR.finditer(t):
        v=next(x for x in m.groups() if x is not None)
        if not v.strip(): continue
        if re.search(r'[぀-ヿ㐀-鿿]',v) or re.search(r'[A-Za-z]{3,}',v) and not re.fullmatch(r'[a-z]+|#[0-9A-Fa-f]{3,8}|rgba?\(.*|[a-z]+-[a-z]+',v):
            if v not in out: out.append(v)
    return out
parts=re.split(r'(?m)^(?=scene\()',s)
print('■ 場面の前（部品・データの定義）'); [print('  ・'+v) for v in strs(parts[0])]
for i,p in enumerate(parts[1:],1):
    m=re.match(r"scene\(\s*([\d.]+)\s*,\s*('(?:[^'\\]|\\.)*'|\"(?:[^\"\\]|\\.)*\")",p)
    print('\n■ 場面 %d（%s 秒）%s'%(i,m.group(1) if m else '?',m.group(2) if m else ''))
    caps=re.findall(r"(?m)^cap\(\s*([\d.]+)\s*,\s*([\d.]+)\s*,\s*('(?:[^'\\]|\\.)*'|\"(?:[^\"\\]|\\.)*\")",p)
    body=re.sub(r"(?m)^cap\(.*$",'',p); body=re.sub(r"(?m)^ev\(.*$",'',body)
    for v in strs(body)[1:] if m else strs(body): print('  ・'+v)
    for a,b,c in caps: print('  字幕 %s〜%s：%s'%(a,b,c[1:-1]))
