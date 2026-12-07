#!/usr/bin/env python3
"""章の本文を文字で取り出す： python3 tools/films/chtext.py <講座dir> <章id 例 ch05 / chI1>"""
import sys,re,html,os
d,c=sys.argv[1],sys.argv[2]
s=open(os.path.join(os.path.dirname(__file__),'..','..','showcase',d,'index.html'),encoding='utf-8').read()
i=s.index('<article id="%s"'%c); j=s.index('</article>',i)
t=s[i:j]; t=re.sub(r'<(script|style)[\s\S]*?</\1>','',t); t=re.sub(r'</(p|li|h\d|tr|div|figcaption|dt|dd)>','\n',t); t=re.sub(r'<[^>]+>','',t)
print(re.sub(r'\n\s*\n+','\n',html.unescape(t)).strip())
