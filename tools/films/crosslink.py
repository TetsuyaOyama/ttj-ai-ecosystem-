#!/usr/bin/env python3
"""講座どうしをつなぐリンクを、公開済みのページに入れる（何度実行しても同じ結果）。
配管溶接の講座は原稿がこのリポジトリにないので、作り直して上書きされたら、これを実行して付け直す。
  python3 tools/films/crosslink.py"""
import os
REPO=os.path.normpath(os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','..','showcase'))+'/'
def patch(path,marker,anchor_fn,block):
    p=REPO+path; t=open(p,encoding='utf-8').read()
    if marker in t: print('already',path,marker); return
    k=anchor_fn(t); t=t[:k]+block+t[k:]; open(p,'w',encoding='utf-8').write(t); print('linked',path,marker)
# 1) 配管溶接の入口：アニメのリンクの次の行
def a1(t):
    k=t.index('id="anim-links"'); return t.index('</p>',k)+4
patch('piping/index.html','id="next-room"',a1,'\n    <p class="lead" id="next-room">続きの部屋：<a href="../stainless/">ステンレス鋼の部屋</a>（種類・成分・硬さ・JIS・使いみち、炭素鋼や銅との溶接のちがい）</p>')
# 2) 配管溶接の最後の章（用語集）の冒頭
def a2(t):
    k=t.index('<article id="ch11"'); return t.index('</header>',k)+9
patch('piping/index.html','id="to-stainless"',a2,' <div class="callout" id="to-stainless"><span class="ttl">続きの部屋：ステンレス鋼</span><p>材料をもっと知りたい人は、<a href="../stainless/">ステンレス鋼の部屋</a>へ進んでください。5 つの系統、鋼種の名前と成分、硬さ、腐食の型、JIS、使いみち、そして炭素鋼や銅との溶接のちがいを、表とアニメーション解説で整理しています。</p></div> ')
