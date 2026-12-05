import sys, json, html
import os
R=os.path.dirname(os.path.abspath(__file__))+'/'; REPO=os.path.normpath(os.path.join(R,'..','..','showcase'))+'/'
FILMS=json.load(open(R+'films.json',encoding='utf-8'))
def rd(n): return open(R+n,encoding='utf-8').read()
def build(slug, published):
    f=FILMS[slug]; e=html.escape
    fam=lambda s:{'core-network':'tel','esim-rsp':'tel','rates':'fin','idxopt':'fin','ird':'fin'}.get(FILMS[s]['dir'],FILMS[s]['dir'])
    others=([] if fam(slug)!='tel' else [('../esim-rsp/midnight-esim-kitchen.html','MIDNIGHT eSIM KITCHEN')])+[('../'+FILMS[s]['dir']+'/'+s+'.html',FILMS[s]['short']) for s in published if s!=slug and fam(s)==fam(slug)]
    links='　｜　'.join('<a href="%s">▶ %s</a>'%(u,e(n)) for u,n in others)
    page='''<!DOCTYPE html>
<html lang="ja"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>%s | TTJ</title>
<meta name="description" content="%s">
<style>%s
footer{margin-top:28px;color:var(--ink-dim);font-size:12.5px;line-height:1.9;border-top:1px solid var(--line);padding-top:14px}footer a{color:var(--gold-400);font-weight:700}
</style></head>
<body><div class="wrap">
<div class="kicker">%s</div>
<h1>%s</h1>
<div class="stage" id="stage"><canvas id="c" width="1280" height="720" aria-label="アニメーション本編"></canvas><button class="big" id="big" aria-label="再生">▶</button><button class="fsclose" id="fsx" aria-label="全画面を閉じる">×</button></div>
<div class="scene" id="scene">&nbsp;</div>
<div class="cap" id="cap" aria-live="off"></div>
<div class="ctl"><button id="pp" aria-label="再生・一時停止">▶</button><input id="bar" type="range" min="0" max="100" step="0.1" value="0" aria-label="再生位置"><span class="time" id="tm">0:00</span><button id="fs" aria-label="全画面">⛶</button></div>
<div class="ctl"><button id="snd" aria-pressed="true">♪ 音 ON</button><button id="vo" aria-pressed="true">読み上げ ON</button><span class="time" id="vst"></span></div>
<p class="mute">音が出ないときは、スマホのマナーモード（消音）を解除して、もう一度再生してください。</p>
<p class="note">画面をタップで再生・一時停止。スマホは横向きにすると細かい文字まで読めます。効果音と音楽はこのページが鳴らし、読み上げは端末の音声を使います（端末によって声が変わり、出ない場合もあります）。しくみを伝えるための簡略化した図解で、実際の手順や信号の細部は省いています。</p>
<footer>
  %s<br>
  <a href="%s">%s</a>　｜　<a href="../index.html">ポートフォリオに戻る</a><br>
  © TTJ
  <p class="analytics-note" data-analytics-note hidden></p>
</footer>
</div>
<script>if(/[?&]embed=1/.test(location.search))document.documentElement.classList.add('embed');window.DOMUI={h:document.getElementById('scene'),c:document.getElementById('cap')};window.SAYX=%s;</script>
<script>
%s
%s
%s
%s
</script>
<script>
%s
</script>
<script>
%s
</script>
<script defer src="../analytics.js"></script>
</body></html>
'''%(e(f['title']),e(f['desc']),rd('style.css'),e(f['kicker']),e(f['h1']),links,f['back'][0],e(f['back'][1]),json.dumps(f.get('say',[]),ensure_ascii=False),rd('helpers.js'),rd('engine.js'),rd(slug+'.js'),rd('render.js'),rd('audio.js'),rd('player.js'))
    out=(REPO+f['dir']+'/'+slug+'.html') if '--repo' in sys.argv else R+'out/'+slug+'.html'
    os.makedirs(os.path.dirname(out),exist_ok=True); open(out,'w',encoding='utf-8').write(page); print('built',out,len(page))
args=[a for a in sys.argv[1:] if not a.startswith('--')]
pub=args[1].split(',') if len(args)>1 else []
for s in args[0].split(','): build(s,pub)
