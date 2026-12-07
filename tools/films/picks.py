#!/usr/bin/env python3
"""トップページの先頭に「おすすめアニメーション」の欄を置く（何度実行しても同じ結果。並びを変えたら再実行）。
  python3 tools/films/picks.py"""
import os,json,html,re
R=os.path.dirname(os.path.abspath(__file__))+'/'; P=os.path.normpath(R+'../../showcase/index.html')
F=json.load(open(R+'films.json',encoding='utf-8'))
# 先頭が「いちおし」。[slug, ボタンの文字（省くと作品の短い題）]
PICKS=[['sus-film','クロムが作るバリア（なぜ錆びにくいのか）'],['sus-corrosion','そのバリアが破れるとき'],['leak-breaker',None],['extension-cord',None],['why-high-voltage',None],
       ['gt-start',None],['handover',None],['attach-steps',None],['signal-storm',None],['euv-machine',None],['liquid-cooling',None],['weld-arc',None],['auto-drive',None],['rates-basics',None]]
e=html.escape
btn=lambda s,l,main=False:'          <a%s href="%s/%s.html">▶ %s</a>'%(' class="main"' if main else '',F[s]['dir'],s,e(l or F[s]['short']))
top=PICKS[0]
block='''  <!-- picks:start -->
  <section id="field-picks" aria-labelledby="h-field-picks">
    <div class="wrap">
      <div class="sec-head"><span class="en">★ · Staff Picks</span><h2 id="h-field-picks">おすすめアニメーション</h2></div>
      <div class="feature"><div class="feature-box">
        <span class="en">Start Here</span>
        <h3>まず1本なら、これ — %s</h3>
        <p class="f-lead">ステンレス鋼は、なぜ錆びにくいのか。クロムの原子が酸素をつかまえて、目に見えない膜を張ります。傷がついても、まわりの酸素でまた張り直します。その様子を、原子の丸で描いた2分のアニメーションです。ほかにも、各分野から見ごたえのある作品を選びました。どれも1本2分ほど、音と読み上げつきです。</p>
        <div class="f-actions" id="picks-actions">
%s
        </div>
      </div></div>
    </div>
  </section>
  <!-- picks:end -->
'''%(e(top[1] or F[top[0]]['short']),'\n'.join(btn(s,l,i==0) for i,(s,l) in enumerate(PICKS)))
t=open(P,encoding='utf-8').read()
if '<!-- picks:start -->' in t: t=re.sub(r'  <!-- picks:start -->[\s\S]*?<!-- picks:end -->\n',lambda m:block,t)
else:
    k=t.index('<main>')+len('<main>\n'); t=t[:k]+block+t[k:]
nav='      <li><a href="#field-picks"><b>おすすめアニメ</b><small>まず1本</small></a></li>\n'
if 'href="#field-picks"' not in t:
    k=t.index('      <li><a href="#field-blog">'); t=t[:k]+nav+t[k:]
open(P,'w',encoding='utf-8').write(t); print('picks:',len(PICKS))
