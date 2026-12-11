#!/usr/bin/env python3
"""「通信 全アニメ化プロジェクト」の部屋（showcase/telecom-anime/index.html）を作り、トップページの通信の欄に入口を置く。

  python3 tools/films/room.py

- 並び順は tools/films/telecom-lines.json（路線と、その中の作品の順）。作品の題は films.json、長さは telecom-meta.json（meta.py が測る）。
- ページがまだ無い作品は「制作中」として、リンクなしで並べる。公開されたら、もう一度実行すると灯る。
- トップページの入口は <!-- telecom-room:start --> 〜 <!-- telecom-room:end --> の間。毎回その間を作り直す（何度実行しても同じ結果）。
- 見た印は、作品のページが端末の中（localStorage の ttj-films-seen）に書いたものを、このページが読むだけ。送信しない。
"""
import os,json,html,re
R=os.path.dirname(os.path.abspath(__file__))+'/'; SC=os.path.normpath(R+'../../showcase')+'/'
F=json.load(open(R+'films.json',encoding='utf-8')); TL=json.load(open(R+'telecom-lines.json',encoding='utf-8'))
M=json.load(open(R+'telecom-meta.json',encoding='utf-8')) if os.path.exists(R+'telecom-meta.json') else {}
e=lambda s:html.escape(str(s),quote=True)
live=lambda s:os.path.exists(SC+F[s]['dir']+'/'+s+'.html')
mmss=lambda d:'%d:%02d'%(d//60,d%60)
def jmin(sec):
    m=int(round(sec/60)); return ('%d時間%d分'%(m//60,m%60) if m%60 else '%d時間'%(m//60)) if m>=60 else '%d分'%max(1,m)
def src(s):
    """どの講義の、どの章の作品か（札に出す短い文）。"""
    f=F[s]
    if s in TL.get('src',{}):
        d,c=TL['src'][s]; return ('講義室 CH%02d'%int(c)) if d=='sdv-dojo' else 'コア講義 第%d章'%int(c[2:])
    m=re.match(r'ch(\d+)-title',f.get('embed') or '')
    if m: return ('ベテラン 第%d章' if f['dir']=='carrier-pro' else 'コア講義 第%d章')%int(m.group(1))
    if f.get('embed_raw'):
        m=re.search(r'CHAPTER (\d+)',f['embed_raw'][1])
        if m: return '講義室 CH%02d'%int(m.group(1))
    return ''
sub=lambda s:(F[s]['title'].split(' — ',1)+[''])[1]
L=TL['lines']; ALL=[s for x in L for s in x['films']]; PUB=[s for s in ALL if live(s)]
tot=sum(M.get(s,{}).get('dur',0) for s in PUB)
# ---------- 路線図（上の見取り図）：1 行＝1 路線、丸＝1 作品 ----------
W=506; X0=180; DX=19.6; RH=30
svg=['<svg class="map" viewBox="0 0 %d %d" role="img" aria-label="12 の路線と %d の作品を、点で並べた路線図">'%(W,RH*len(L)+16,len(ALL))]
for i,x in enumerate(L):
    y=20+i*RH; n=len(x['films']); x1=X0+DX*(n-1)
    svg.append('<a href="#line-%d"><g class="row" style="--c:%s"><text x="20" y="%d" class="mn">%d</text><text x="28" y="%d" class="ml">%s</text>'%(x['n'],x['color'],y+5,x['n'],y+5,e(x['name'])))
    svg.append('<line x1="%d" y1="%d" x2="%.1f" y2="%d" class="rail"/>'%(X0,y,x1,y))
    for k,s in enumerate(x['films']):
        svg.append('<circle cx="%.1f" cy="%d" r="6" class="st%s" data-s="%s"><title>%s</title></circle>'%(X0+DX*k,y,'' if live(s) else ' soon',s,e(F[s]['short'])))
    svg.append('<circle r="3.5" cx="%d" cy="%d" class="tr"><animate attributeName="cx" values="%d;%.1f;%d" dur="%.1fs" begin="-%.1fs" repeatCount="indefinite"/></circle>'%(X0,y,X0,x1,X0,6+n*.9,i*1.3))
    svg.append('</g></a>')
svg.append('</svg>')
# ---------- 路線ごとの欄 ----------
secs=[]; chips=[]
for x in L:
    fl=x['films']; pub=[s for s in fl if live(s)]; d=sum(M.get(s,{}).get('dur',0) for s in pub)
    lg=M.get('line-%02d'%x['n']); haslong=os.path.exists(SC+'telecom-anime/line-%02d.html'%x['n'])
    chips.append('<a href="#line-%d" style="--c:%s"><i>%d</i>%s<small>%d本</small></a>'%(x['n'],x['color'],x['n'],e(x['name']),len(fl)))
    rows=[]
    for k,s in enumerate(fl):
        f=F[s]; new=' new' if s in TL.get('src',{}) else ''; tag=src(s)
        if live(s):
            du=M.get(s,{}).get('dur'); meta=' ・ '.join(v for v in [mmss(du) if du else '',tag] if v)
            rows.append('<li class="stn%s" data-s="%s"><a href="../%s/%s.html"><span class="no">%d</span><span class="tx"><b>%s</b><em>%s</em><small>%s</small></span><span class="go" aria-hidden="true">▶</span></a></li>'%(new,s,f['dir'],s,k+1,e(f['short']),e(sub(s)),e(meta)))
        else:
            rows.append('<li class="stn soon"><div><span class="no">%d</span><span class="tx"><b>%s</b><em>%s</em><small>%s</small></span><span class="go">制作中</span></div></li>'%(k+1,e(f['short']),e(sub(s)),e(tag)))
    for ex in x.get('extras',[]):
        rows.append('<li class="stn ex"><a href="%s"><span class="no">＋</span><span class="tx"><b>%s</b><em>%s</em></span><span class="go" aria-hidden="true">▶</span></a></li>'%(e(ex['href']),e(ex['title']),e(ex['note'])))
    acts=''
    if haslong: acts+='<a class="long" href="line-%02d.html">▶ 通しで見る<small>ロング版%s</small></a>'%(x['n'],(' ・ 約'+jmin(lg['dur'])) if lg else '')
    secs.append('''<section class="line" id="line-%d" style="--c:%s" data-n="%d">
  <header>
    <p class="ln"><i>%d</i>路線 %d<span class="lv">%s</span></p>
    <h2>%s<small>%s</small></h2>
    <p class="ld">%s</p>
    <p class="st"><span>%s</span><span class="pg" hidden>見た作品 <b>0</b> / %d</span></p>
    <div class="acts">%s</div>
  </header>
  <ol class="stations">
%s
  </ol>
</section>'''%(x['n'],x['color'],x['n'],x['n'],x['n'],e(x['level']),e(x['name']),e(x['sub']),e(x['lead']),
        ('全 %d 本'%len(fl))+((' ・ 公開中 %d 本'%len(pub)) if len(pub)<len(fl) else '')+((' ・ 合計 約'+jmin(d)) if d else ''),len(pub),acts,'\n'.join('    '+r for r in rows)))
ORDER=json.dumps([[s,F[s]['dir'],F[s]['short']] for s in PUB],ensure_ascii=False)
LONGS=json.dumps({('line-%02d'%x['n']):['路線%d %s'%(x['n'],x['name'])] for x in L if os.path.exists(SC+'telecom-anime/line-%02d.html'%x['n'])},ensure_ascii=False)
stat='全 <b>%d</b> 本 ・ <b>%d</b> 路線'%(len(ALL),len(L))
if len(PUB)<len(ALL): stat+=' ・ 公開中 <b>%d</b> 本（残り %d 本は制作中）'%(len(PUB),len(ALL)-len(PUB))
if tot: stat+=' ・ 公開中の合計 約<b>%s</b>'%jmin(tot)
page='''<!DOCTYPE html>
<html lang="ja"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>通信 全アニメ化プロジェクト — 路線図で学ぶ、通信のしくみ | TTJ</title>
<meta name="description" content="通信の講義を、章ごとに 1 本ずつアニメーションにしました。全 %(n)d 本を 12 の路線に分け、学ぶ順に並べた部屋です。1 本ずつでも、路線を通したロング版でも見られます。">
<style>
:root{--bg:#060F1D;--bg2:#0B1830;--ink:#F5F1E3;--dim:#AEB6C6;--gold:#D9B84A;--gold2:#EFDD9A;--ln:#2A4168}
*{box-sizing:border-box}html{scroll-behavior:smooth}
body{margin:0;background:var(--bg);color:var(--ink);font-family:"Hiragino Sans","Hiragino Kaku Gothic ProN","Noto Sans JP","Yu Gothic",Meiryo,system-ui,sans-serif;line-height:1.7}
a{color:inherit}
.wrap{max-width:980px;margin:0 auto;padding:0 14px}
.hero{padding:26px 0 18px;background:radial-gradient(900px 420px at 50%% -80px,#16305c 0%%,rgba(6,15,29,0) 70%%)}
.kick{margin:0;color:var(--gold);font-size:.74rem;letter-spacing:.22em;font-weight:700}
h1{margin:.2em 0 .3em;font-size:clamp(1.7rem,7vw,2.6rem);line-height:1.25;text-wrap:balance}
.lead{margin:0 0 .9em;color:var(--dim);font-size:.98rem;max-width:44rem}
.stat{margin:0 0 1em;font-size:.9rem;color:var(--gold2)}.stat b{font-size:1.15em;color:#fff}
.resume{display:flex;flex-wrap:wrap;gap:10px;align-items:center;margin:0 0 1.1em}
.resume a{display:inline-flex;align-items:center;min-height:48px;padding:0 18px;border-radius:999px;background:var(--gold);color:#0a1220;font-weight:800;text-decoration:none}
.resume a.sub{background:transparent;color:var(--gold2);border:1px solid var(--gold)}
.resume .seen{font-size:.9rem;color:var(--dim)}.resume .seen b{color:#fff;font-size:1.1em}
.mapbox{border:1px solid var(--ln);border-radius:14px;background:rgba(8,18,36,.72);padding:12px 12px 6px}
.mapbox>p{margin:0 0 6px;font-size:.78rem;color:var(--dim)}
.map{display:block;width:100%%;max-width:640px;height:auto}
.map .mn{fill:var(--c);font-size:15px;font-weight:800;text-anchor:end}.map .ml{fill:var(--ink);font-size:14.5px;font-weight:700}
.map .rail{stroke:var(--c);stroke-width:3;opacity:.45}
.map .st{fill:var(--bg);stroke:var(--c);stroke-width:2.5}.map .st.soon{stroke-dasharray:2 3;opacity:.55}
.map .st.seen{fill:var(--c)}
.map .tr{fill:#fff;opacity:.9;filter:drop-shadow(0 0 4px var(--c))}
.map a:hover .ml,.map a:focus .ml{fill:var(--gold2)}
@media (prefers-reduced-motion:reduce){.map .tr{display:none}html{scroll-behavior:auto}}
.chips{display:flex;gap:8px;overflow-x:auto;padding:12px 0 6px;position:sticky;top:0;z-index:5;background:linear-gradient(var(--bg) 78%%,rgba(6,15,29,0));scrollbar-width:none}
.chips a{flex:none;display:inline-flex;align-items:center;gap:6px;min-height:40px;padding:0 12px 0 6px;border:1px solid var(--c);border-radius:999px;background:var(--bg2);text-decoration:none;font-size:.84rem;font-weight:700;white-space:nowrap}
.chips i{font-style:normal;width:26px;height:26px;line-height:26px;text-align:center;border-radius:50%%;background:var(--c);color:#0a1220;font-size:.8rem;font-weight:800}
.chips small{color:var(--dim);font-weight:500}
.how{margin:14px 0 4px;padding:12px 14px;border:1px solid var(--ln);border-radius:12px;background:rgba(255,255,255,.03);font-size:.9rem;color:var(--dim)}
.how b{color:var(--ink)}.how ol{margin:.2em 0 0;padding-left:1.3em}.how li{margin:.15em 0}
.line{margin:26px 0 0;padding:16px 14px 8px;border:1px solid var(--ln);border-left:5px solid var(--c);border-radius:14px;background:linear-gradient(180deg,rgba(255,255,255,.035),rgba(255,255,255,.012));scroll-margin-top:64px}
.line .ln{margin:0;display:flex;align-items:center;gap:8px;color:var(--c);font-weight:800;font-size:.86rem;letter-spacing:.08em}
.line .ln i{font-style:normal;width:30px;height:30px;line-height:30px;text-align:center;border-radius:50%%;background:var(--c);color:#0a1220;font-size:.95rem;letter-spacing:0}
.line .lv{margin-left:auto;padding:2px 10px;border:1px solid var(--ln);border-radius:999px;color:var(--dim);font-size:.74rem;font-weight:600;letter-spacing:0}
.line h2{margin:.25em 0 .1em;font-size:clamp(1.35rem,5.6vw,1.8rem);line-height:1.3}
.line h2 small{display:block;font-size:.58em;color:var(--gold2);font-weight:700;margin-top:.1em}
.line .ld{margin:.4em 0;color:var(--dim);font-size:.93rem;max-width:44rem}
.line .st{margin:.3em 0 .6em;display:flex;flex-wrap:wrap;gap:4px 14px;font-size:.82rem;color:var(--dim)}.line .st b{color:var(--c)}
.acts{display:flex;flex-wrap:wrap;gap:10px;margin:0 0 6px}
.acts .long{display:inline-flex;flex-direction:column;justify-content:center;min-height:52px;padding:6px 18px;border-radius:12px;background:var(--c);color:#0a1220;font-weight:800;text-decoration:none;line-height:1.3}
.acts .long small{font-size:.72rem;font-weight:700;opacity:.8}
.stations{list-style:none;margin:8px 0 0;padding:0;position:relative}
.stations::before{content:"";position:absolute;left:19px;top:22px;bottom:22px;width:3px;background:var(--c);opacity:.35;border-radius:2px}
.stn>a,.stn>div{position:relative;display:flex;align-items:center;gap:12px;padding:9px 6px 9px 0;text-decoration:none;border-radius:10px}
.stn>a:hover,.stn>a:focus-visible{background:rgba(255,255,255,.06);outline:none}
.stn .no{flex:none;width:40px;height:40px;line-height:35px;text-align:center;border-radius:50%%;border:3px solid var(--c);background:var(--bg);font-weight:800;font-size:.92rem;z-index:1}
.stn .tx{flex:1;min-width:0;display:flex;flex-direction:column}
.stn b{font-size:1.02rem;line-height:1.4}.stn em{font-style:normal;font-size:.84rem;color:var(--gold2);line-height:1.45}.stn small{font-size:.74rem;color:var(--dim);font-variant-numeric:tabular-nums}
.stn .go{flex:none;color:var(--c);font-size:.9rem;padding:0 6px}
.stn.new b::after{content:"NEW";margin-left:8px;padding:1px 6px;border-radius:4px;background:var(--c);color:#0a1220;font-size:.62rem;font-weight:800;vertical-align:2px;letter-spacing:.04em}
.stn.seen .no{background:var(--c);color:#0a1220}.stn.seen .no::after{content:"✓";position:absolute;left:28px;top:4px;width:17px;height:17px;line-height:17px;border-radius:50%%;background:#0a1220;color:var(--c);font-size:.68rem;border:1px solid var(--c)}
.stn.seen b{color:var(--dim)}
.stn.soon{opacity:.55}.stn.soon .no{border-style:dashed}.stn.soon .go{font-size:.72rem;color:var(--dim);border:1px dashed var(--ln);border-radius:999px;padding:2px 8px}
.stn.ex .no{border-style:dotted}
.stn.nextup>a{background:rgba(217,184,74,.12);box-shadow:inset 0 0 0 1px var(--gold)}
footer{margin:34px 0 0;padding:16px 0 40px;border-top:1px solid var(--ln);color:var(--dim);font-size:.82rem;line-height:1.9}footer a{color:var(--gold);font-weight:700}
@media (min-width:760px){.stations{display:grid;grid-template-columns:1fr 1fr;column-gap:22px}.stations::before{display:none}}
</style></head>
<body>
<div class="hero"><div class="wrap">
  <p class="kick">TELECOM ・ ALL-ANIMATION PROJECT</p>
  <h1>通信 全アニメ化プロジェクト</h1>
  <p class="lead">通信の講義を、章ごとに 1 本ずつ、音と読み上げつきのアニメーションにしました。12 の路線に分け、学ぶ順に並べています。路線 1 から順に進めば、全体像から実務、ベテランの勘どころまで、ひと続きでたどれます。</p>
  <p class="stat">%(stat)s</p>
  <div class="resume" id="resume">
    <a id="go" href="%(first)s">▶ 路線 1 の最初から見る</a>
    <span class="seen" id="seen" hidden>見た作品 <b>0</b> / %(npub)d</span>
  </div>
  <div class="mapbox"><p>路線図（丸 1 つが作品 1 本。見た作品は塗りつぶされます。行を押すと、その路線へ）</p>
%(svg)s
  </div>
</div></div>
<div class="wrap">
  <nav class="chips" aria-label="路線へ移動">%(chips)s</nav>
  <div class="how"><b>見かた</b>
    <ol>
      <li><b>1 本ずつ</b>：駅（作品）を押すと、その作品が開きます。終わると、絵の右下とページの下に「次は」が出ます。</li>
      <li><b>通しで</b>：各路線の「通しで見る」は、その路線の作品を 1 本につないだロング版です。作品と場面の一覧から、好きな所へ飛べます。</li>
      <li><b>見た印</b>：最後まで見た作品には ✓ が付きます。印は、この端末の中にだけ保存します（どこにも送りません）。</li>
    </ol>
  </div>
%(secs)s
  <footer>
    しくみを伝えるための簡略化した図解です。実際の手順や信号の細部は省いています。中身は、それぞれの講義の章にもとづきます。くわしくは、各作品のページから講義の章へ戻れます。<br>
    講義：<a href="../sdv-dojo/index.html">通信の講義室</a>　｜　<a href="../core-network/index.html">コアネットワーク講義</a>　｜　<a href="../carrier-pro/index.html">通信キャリア ベテランコーナー</a>　｜　<a href="../learning-map/">学習全体マップ</a><br>
    <a href="../index.html">ポートフォリオに戻る</a><br>
    © TTJ
    <p class="analytics-note" data-analytics-note hidden></p>
  </footer>
</div>
<script>
(function(){var O=%(order)s,LG=%(longs)s,seen={},last=null;
try{seen=JSON.parse(localStorage.getItem('ttj-films-seen')||'{}')||{}}catch(e){}
try{last=JSON.parse(localStorage.getItem('ttj-films-last')||'null')}catch(e){}
var n=0;O.forEach(function(o){if(seen[o[0]])n++});
document.querySelectorAll('[data-s]').forEach(function(el){if(seen[el.getAttribute('data-s')])el.classList.add('seen')});
document.querySelectorAll('section.line').forEach(function(sec){var c=sec.querySelectorAll('.stn.seen').length,p=sec.querySelector('.pg');if(c&&p){p.hidden=false;p.querySelector('b').textContent=c}});
var go=document.getElementById('go'),sn=document.getElementById('seen'),box=document.getElementById('resume');
if(n){sn.hidden=false;sn.querySelector('b').textContent=n}
function href(o){return '../'+o[1]+'/'+o[0]+'.html'}
var nx=null;for(var i=0;i<O.length;i++){if(!seen[O[i][0]]){nx=O[i];break}}
if(last&&last.id&&LG[last.id]&&!last.done){go.textContent='▶ つづきから：'+LG[last.id][0]+'（ロング版）';go.href=last.id+'.html'}
else if(last&&last.id&&!last.done&&last.t>3){var o=O.filter(function(o){return o[0]===last.id})[0];if(o){go.textContent='▶ つづきから：'+o[2];go.href=href(o)}}
else if(n&&nx){go.textContent='▶ 次の作品：'+nx[2];go.href=href(nx)}
else if(n&&!nx){go.textContent='全部の作品を見ました。もう一度、路線 1 から';}
if(nx){var li=document.querySelector('.stn[data-s="'+nx[0]+'"]');if(li&&n)li.classList.add('nextup')}
})();
</script>
<script src="../prefs.js" data-page="telecom-anime"></script>
<script defer src="../analytics.js"></script>
</body></html>
'''%dict(n=len(ALL),stat=stat,first='../%s/%s.html'%(F[PUB[0]]['dir'],PUB[0]),npub=len(PUB),svg='\n'.join(svg),chips=''.join(chips),secs='\n'.join(secs),order=ORDER,longs=LONGS)
os.makedirs(SC+'telecom-anime',exist_ok=True); open(SC+'telecom-anime/index.html','w',encoding='utf-8').write(page)
print('room: %d films (%d live), %d lines, %s'%(len(ALL),len(PUB),len(L),jmin(tot)))
# ---------- トップページの入口 ----------
p=SC+'index.html'; t=open(p,encoding='utf-8').read()
btn=''.join('          <a href="telecom-anime/#line-%d">路線%d %s</a>\n'%(x['n'],x['n'],e(x['name'])) for x in L)
lead='通信の講義を、章ごとに 1 本ずつアニメーションにしました。全 %d 本を 12 の路線に分け、学ぶ順に並べています。1 本ずつでも、路線を通したロング版でも見られます。どれも音と読み上げつきです。'%len(ALL)
if len(PUB)<len(ALL): lead+='（いま %d 本を公開中。残りは制作中です）'%len(PUB)
box='''      <!-- telecom-room:start -->
      <div class="feature"><div class="feature-box">
        <span class="en">Animation</span>
        <h3 id="h-kitchen">通信 全アニメ化プロジェクト — 路線図で学ぶ、通信のしくみ</h3>
        <p class="f-lead">%s</p>
        <div class="f-actions" id="anim-actions">
          <a class="main" href="telecom-anime/">▶ 路線図を開く（全 %d 本）</a>
%s        </div>
      </div>
      </div>
      <!-- telecom-room:end -->
'''%(lead,len(ALL),btn)
if '<!-- telecom-room:start -->' in t:
    i=t.index('      <!-- telecom-room:start -->'); j=t.index('<!-- telecom-room:end -->')+len('<!-- telecom-room:end -->\n')
else:
    k=t.index('<h3 id="h-kitchen">'); i=t.rfind('      <div class="feature"><div class="feature-box">',0,k); j=t.index('      <div class="cards">',k)
t=t[:i]+box+t[j:]; open(p,'w',encoding='utf-8').write(t); print('top page: telecom room entrance updated')
# ---------- トップページの英語表示の辞書（showcase/i18n/top.en.js）：入口の文だけ、印の間に入れ直す ----------
EN={'はじめの一歩':'First Steps','SIMと番号':'SIM and Numbers','4Gコア':'The 4G Core','5Gコア':'The 5G Core','音声・SMS・緊急通報':'Voice, SMS and Emergency Calls','データ通信とIP':'Data and IP',
 'eSIMと開通':'eSIM and Activation','つなぎ続ける':'Staying Connected','クルマとIoT':'Cars and IoT','調べる力':'Finding Things Out','守る':'Security','ベテランコーナー':"Veterans' Corner"}
lead_en='Every chapter of the telecom courses, turned into a short animated explainer. All %d films are arranged into 12 lines, in learning order. Watch one film at a time, or ride a whole line as a long version. All with sound and narration.'%len(ALL)
if len(PUB)<len(ALL): lead_en+=' (%d are live now; the rest are in production.)'%len(PUB)
D=[('通信 全アニメ化プロジェクト — 路線図で学ぶ、通信のしくみ','Telecom, Fully Animated — Learn How Networks Work on a Route Map'),(lead,lead_en),('▶ 路線図を開く（全 %d 本）'%len(ALL),'▶ Open the route map (%d films)'%len(ALL))]
D+=[('路線%d %s'%(x['n'],x['name']),'Line %d: %s'%(x['n'],EN.get(x['name'],x['name']))) for x in L]
blk='/* telecom-room:start */\n'+''.join('%s: %s,\n'%(json.dumps(k,ensure_ascii=False),json.dumps(v,ensure_ascii=False)) for k,v in D)+'/* telecom-room:end */\n'
p=SC+'i18n/top.en.js'
if os.path.exists(p):
    t=open(p,encoding='utf-8').read()
    if '/* telecom-room:start */' in t:
        i=t.index('/* telecom-room:start */'); j=t.index('/* telecom-room:end */')+len('/* telecom-room:end */\n'); t=t[:i]+blk+t[j:]
    else:
        k=t.rindex('}'); head=t[:k].rstrip()
        t=head+('' if head.endswith(',') or head.endswith('{') else ',')+'\n'+blk+t[k:]
    open(p,'w',encoding='utf-8').write(t); print('i18n: top.en.js updated')
