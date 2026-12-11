#!/usr/bin/env python3
"""通信の作品の長さ（秒）と場面の数を、公開ページを実際に開いて測り、tools/films/telecom-meta.json に書く。
  python3 tools/films/meta.py          通信の路線に載っている作品と、ロング版
部屋のページ（room.py）が、分数の表示に使う。"""
import os,json
from playwright.sync_api import sync_playwright
R=os.path.dirname(os.path.abspath(__file__))+'/'; REPO=os.path.normpath(R+'../../showcase')+'/'
F=json.load(open(R+'films.json',encoding='utf-8')); TL=json.load(open(R+'telecom-lines.json',encoding='utf-8'))
M={}
with sync_playwright() as p:
    b=p.chromium.launch(); pg=b.new_page(viewport={'width':800,'height':600}); errs=[]
    pg.on('pageerror',lambda e: errs.append(str(e)))
    def one(key,path):
        if not os.path.exists(path): return
        errs.clear(); pg.goto('file://'+path); pg.wait_for_timeout(120)
        d=pg.evaluate('[DUR,SCENES.length,(window.SEGS||[]).length]')
        M[key]={'dur':round(d[0],1),'scenes':d[1]}
        if d[2]: M[key]['films']=d[2]
        if errs: print('PAGE ERROR',key,errs[:2])
    for L in TL['lines']:
        for s in L['films']: one(s,REPO+F[s]['dir']+'/'+s+'.html')
        one('line-%02d'%L['n'],REPO+'telecom-anime/line-%02d.html'%L['n'])
    b.close()
json.dump(M,open(R+'telecom-meta.json','w',encoding='utf-8'),ensure_ascii=False,indent=0,sort_keys=True)
print('measured',len(M),'total min',round(sum(v['dur'] for k,v in M.items() if not __import__('re').match(r'line-\d\d$',k))/60))
