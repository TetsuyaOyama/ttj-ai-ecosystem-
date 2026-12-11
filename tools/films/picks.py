#!/usr/bin/env python3
"""トップページ（showcase/index.html）の最後尾に「おすすめ解説アニメーション」の欄を置く。
  使い方:  python3 tools/films/picks.py
  - 欄は <!-- picks:start --> 〜 <!-- picks:end --> の間。毎回その間を作り直す（何度実行しても同じ結果）。
    印が無ければ </main> の直前に挿入し、目次（nav.toc）にも最後の項目を足す。
    先頭など別の場所に古いブロックが残っていても、消して最後尾へ置き直す。
  - 順位を変えるときは PICKS の順を変えて再実行する（上から 1 位、2 位…）。
  - PICKS は (slug, 表示名, 分野の札, 見どころ 1〜2 文)。リンク先は films.json の dir から作る。
  - 見どころの文は、各作品の台本 tools/films/<slug>.js の字幕と場面に実際にあることだけを書く。
  - 欄のリード文に出す「全部で N 本」は films.json の件数から自動で入れる。
  - 英語表示用の辞書は showcase/i18n/top.en.js。文面や並びを変えたら、そちらも合わせる。"""
import os,json,html,re
R=os.path.dirname(os.path.abspath(__file__))+'/'; SC=os.path.normpath(R+'../../showcase/')+'/'; P=SC+'index.html'
F=json.load(open(R+'films.json',encoding='utf-8'))
NAME='おすすめ解説アニメーション'
PICKS=[
 ('sus-film','なぜ錆びにくいのか','ステンレス鋼','傷がついても、目に見えない膜が自分で張り直します。その様子を、原子の丸で描きます。'),
 ('sms-journey','SMSの旅','通信','「送信済み」は、届いたという意味ではありません。圏外の相手に届くまでを、手紙の配達にたとえます。'),
 ('pole-to-home','電柱から家へ','送電・配電','3本の線から、100ボルトと200ボルトを取り出すしくみです。真ん中の線が切れると何が起きるかも見せます。'),
 ('ecall-report','eCallの一報','通信・クルマ','事故のあと、クルマは自分で通報します。これまでの方式では、データを音に変えて声の通り道に乗せます。'),
 ('taxi-fare','タクシー料金の仕組み','旅客ドライバー','渋滞で進まなくても、メーターが上がるのはなぜか。時間が距離に換算される様子を見せます。'),
 ('semi-how','半導体のしくみ','半導体','砂のかけらが、なぜ計算できるのか。電圧をかけると電子の通り道ができる様子を描きます。'),
 ('extension-cord','延長コードとたこ足','家の電気','ブレーカーは落ちないのに、コードだけが熱くなる「すき間」があります。'),
 ('handover','ハンドオーバー','通信','走りながら基地局を乗りかえる瞬間を、2つの電波の強さが入れかわる曲線で見せます。'),
 ('auto-drive','自動運転で仕事はどう変わるか','旅客ドライバー','雨や雪で、カメラやレーダーの見える範囲がどう縮むかを描きます。'),
 ('ai-train','AIの学習と推論','AI','霧の中で山の斜面を一歩ずつ下りるたとえで、AIが学ぶしくみをつかみます。'),
 ('tig-weld','配管溶接の1パス','溶接','溶けた金属の池に棒を足し、少しずつ進めます。職人の手の動きを描きます。'),
 ('bond-basics','国債のしくみ','金融','金利が上がると、手持ちの国債の値段は下がります。その理由をシーソーで見せます。'),
]
e=lambda s:html.escape(s,quote=False)
N=sum(1 for k,f in F.items() if os.path.exists('%s%s/%s.html'%(SC,f['dir'],k))); K=len(PICKS)   # 公開済み（ページがある作品）だけ数える
for s,*_ in PICKS:
    assert os.path.exists('%s%s/%s.html'%(SC,F[s]['dir'],s)),s
rows=[]
for i,(s,nm,tag,hl) in enumerate(PICKS,1):
    rows.append('''          <li class="picks-i%d">
            <a class="picks-row" href="%s/%s.html"><span class="picks-n">%d</span><span class="picks-t">▶ %s</span><span class="picks-g">%s</span></a>
            <p class="picks-d">%s</p>
          </li>'''%(1 if i<=3 else 0,F[s]['dir'],s,i,e(nm),e(tag),e(hl)))
CSS='''  <style>
    #field-picks .picks-lead { max-width: 44rem; }
    .picks-list { list-style: none; margin: var(--ttj-space-4) 0 0; padding: 0; display: grid; gap: var(--ttj-space-4); max-width: 52rem; }
    .picks-list li { margin: 0; }
    .picks-row { display: flex; flex-wrap: wrap; align-items: center; column-gap: var(--ttj-space-3); row-gap: var(--ttj-space-1); min-height: 44px; padding: var(--ttj-space-2) var(--ttj-space-4); border-radius: var(--ttj-radius-sm); border: 1px solid rgba(201,162,39,0.45); background: rgba(201,162,39,0.06); color: var(--ttj-gold-200); font-weight: 700; text-decoration: none; transition: background .2s ease, color .2s ease; }
    .picks-n { flex: 0 0 2rem; font-family: var(--ttj-font-mono); font-size: 1rem; color: var(--ttj-navy-100); text-align: center; }
    .picks-t { flex: 1 1 6em; min-width: 0; }
    .picks-g { flex: 0 0 auto; margin-left: auto; padding: 1px var(--ttj-space-3); border: 1px solid rgba(201,162,39,0.4); border-radius: var(--ttj-radius-pill); font-size: 0.75rem; font-weight: 400; line-height: 1.5; color: var(--ttj-gold-400); }
    .picks-d { margin: var(--ttj-space-1) 0 0; padding-left: calc(var(--ttj-space-4) + 2rem + var(--ttj-space-3)); color: var(--ttj-navy-100); font-size: var(--ttj-text-sm); }
    .picks-i1 .picks-row { border-color: var(--ttj-gold-500); background: rgba(201,162,39,0.14); }
    .picks-i1 .picks-n { font-size: 1.75rem; line-height: 1; color: var(--ttj-gold-400); }
    .picks-i1 .picks-t { font-size: 1.125rem; }
    .picks-row:hover, .picks-row:focus-visible { background: var(--ttj-gold-200); color: var(--ttj-navy-900); border-color: var(--ttj-gold-200); }
    .picks-row:hover .picks-n, .picks-row:focus-visible .picks-n, .picks-row:hover .picks-g, .picks-row:focus-visible .picks-g { color: var(--ttj-navy-900); }
    .picks-row:hover .picks-g, .picks-row:focus-visible .picks-g { border-color: var(--ttj-navy-900); }
  </style>
'''
block='''  <!-- picks:start -->
  <section id="field-picks" aria-labelledby="h-field-picks">
    <div class="wrap">
      <div class="sec-head"><span class="en">★ · Recommended Explainers</span><h2 id="h-field-picks">%s</h2></div>
      <div class="feature"><div class="feature-box">
        <p class="f-lead picks-lead">アニメーション解説は全部で%d本あります。全作品の字幕と場面を見直し、初めての人に伝わるか、絵の動きが説明になっているか、見て驚きがあるか、の物差しで%d本を選び直しました。どれも1本2分ほどで、音と読み上げがつきます。迷ったら、1位からどうぞ。</p>
        <ol class="picks-list" aria-label="%sの順位">
%s
        </ol>
      </div></div>
    </div>
  </section>
%s  <!-- picks:end -->
'''%(NAME,N,K,NAME,'\n'.join(rows),CSS)
nav='      <li><a href="#field-picks"><b>%s</b><small>%d本</small></a></li>\n'%(NAME,K)
t=open(P,encoding='utf-8').read()
t=re.sub(r'  <!-- picks:start -->[\s\S]*?<!-- picks:end -->\n','',t)
t=re.sub(r'      <li><a href="#field-picks">.*</li>\n','',t)
k=t.rindex('</main>'); t=t[:k]+block+t[k:]
n0=t.index('<nav class="toc"'); k=t.index('    </ol>',n0); t=t[:k]+nav+t[k:]
open(P,'w',encoding='utf-8').write(t); print('picks:',K,'/ films:',N)
