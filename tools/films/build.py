"""アニメーション解説を組み立てる。

  python3 tools/films/build.py <slug,slug…> [公開済みの一覧] [--repo]   作品を 1 本ずつ（--repo なしは tools/films/out/ へ）
  python3 tools/films/build.py --long <路線の番号,…|all> [--repo]        通信の路線を通しで見るロング版（showcase/telecom-anime/line-NN.html）

通信の作品（tools/films/telecom-lines.json に載っている作品）は、「次は」と関連リンクを、路線の順番から作る。
"""
import sys, json, html, os, re
R=os.path.dirname(os.path.abspath(__file__))+'/'; REPO=os.path.normpath(os.path.join(R,'..','..','showcase'))+'/'
FILMS=json.load(open(R+'films.json',encoding='utf-8'))
TL=json.load(open(R+'telecom-lines.json',encoding='utf-8')) if os.path.exists(R+'telecom-lines.json') else {'lines':[]}
LINE_OF={s:(L,i) for L in TL['lines'] for i,s in enumerate(L['films'])}
ROOM='telecom-anime'
def rd(n): return open(R+n,encoding='utf-8').read()
KIT=['k0.js','k-stage.js','k-icons.js','k-struct.js']
KIT_PRO=KIT+['k-chart.js','k-dc.js']      # "kit":"pro" の作品：グラフと市場のしくみ（k-chart）、サーバーと施設（k-dc）も入れる
def kit(on):
    """films.json で "kit" を付けた作品にだけ、絵の部品（tools/films/kit）を入れる。"tel"＝土台の 4 つ、"pro"＝土台＋グラフ＋サーバー。"""
    names=KIT_PRO if on=='pro' else KIT
    return ('\n'+'\n'.join(rd('kit/'+n) for n in names if os.path.exists(R+'kit/'+n))+'\n') if on else ''
e=html.escape
TPL='<!DOCTYPE html>\n<html lang="ja"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">\n<title>@@title@@ | TTJ</title>\n<meta name="description" content="@@desc@@">\n<style>@@css@@\nfooter{margin-top:28px;color:var(--ink-dim);font-size:12.5px;line-height:1.9;border-top:1px solid var(--line);padding-top:14px}footer a{color:var(--gold-400);font-weight:700}.nextup{display:inline-block;margin-bottom:6px;font-size:15px;color:var(--ink)}.nextup a{font-size:16px}\n</style></head>\n<body><div class="wrap">\n<div class="kicker">@@kicker@@</div>\n<h1>@@h1@@</h1>\n<div class="stage" id="stage"><canvas id="c" width="1280" height="720" aria-label="アニメーション本編"></canvas><button class="big" id="big" aria-label="再生">▶</button><div class="skip" id="skip" aria-hidden="true"></div><div class="pbar" id="pbar" role="slider" aria-label="再生位置" aria-valuemin="0" aria-valuenow="0"><i></i></div><button class="fsclose" id="fsx" aria-label="全画面を閉じる">×</button></div>\n<div class="scene" id="scene">&nbsp;</div>\n<div class="cap" id="cap" aria-live="off"></div>\n<div class="ctl"><button id="pp" aria-label="再生・一時停止">▶</button><input id="bar" type="range" min="0" max="100" step="0.1" value="0" aria-label="再生位置"><span class="time" id="tm">0:00</span><button id="fs" aria-label="全画面">⛶</button></div>\n<div class="ctl"><button id="snd" aria-pressed="true">♪ 音 ON</button><button id="vo" aria-pressed="true">読み上げ ON</button><span class="time" id="vst"></span></div>\n<div class="xl" id="xl"></div>\n<p class="mute">音が出ないときは、スマホのマナーモード（消音）を解除して、もう一度再生してください。</p>\n<p class="note">画面をタップで再生・一時停止。スマホでは、画面の左半分をすばやく2回タップで3秒戻り、右半分で3秒進みます。絵の下の細いバーを押すと、その位置へ飛べます。スマホは横向きや全画面にすると読みやすくなります。字幕は、場面の最初から、その場面の分がまとめて絵の左上に小さく出ます。題字の場面は止まらず、ほかの場面の終わりでは画面が止まって字幕を読み返せます。右下の数字が0になるか、数字をタップすると次へ進みます（「止め」ボタンで5秒・10秒・なしを切りかえ。ふだんは5秒）。PCでは ← → キーで3秒戻る・進み、止まっている間は → か Enter で次へ進みます。全画面では、絵と下の細いバーだけが出ます（バーを押すとその位置へ飛べます）。効果音と音楽はこのページが鳴らし、読み上げは端末の音声を使います（端末によって声が変わり、出ない場合もあります）。「速さ」で再生の速さを変えられます。絵の下の「場面の一覧」から、好きな場面へ飛べます。@@note@@しくみを伝えるための簡略化した図解で、実際の手順や信号の細部は省いています。</p>\n<footer>\n  @@links@@<br>\n  <a href="@@back0@@">@@back1@@</a>@@room@@\u3000｜\u3000<a href="../index.html">ポートフォリオに戻る</a><br>\n  © TTJ\n  <p class="analytics-note" data-analytics-note hidden></p>\n</footer>\n</div>\n<script>if(/[?&]embed=1/.test(location.search))document.documentElement.classList.add(\'embed\');window.DOMUI={h:document.getElementById(\'scene\'),c:document.getElementById(\'cap\')};window.SAYX=@@sayx@@;window.FILMX=@@filmx@@;</script>\n<script>\n@@js_helpers@@\n@@js_engine@@\n@@js_film@@\n@@js_render@@\n</script>\n<script>\n@@js_audio@@\n</script>\n<script>\n@@js_player@@\n</script>\n<script>\n@@js_px@@\n</script>\n<script defer src="../analytics.js"></script>\n</body></html>\n'
def page(v):
    t=TPL
    for k,val in v.items(): t=t.replace('@@'+k+'@@',val)
    assert '@@' not in re.sub(r'<script>[\s\S]*?</script>','',t), re.findall(r'@@\w+@@',t)[:3]
    return t
def common(v):
    v.update(css=rd('style.css'),js_helpers=rd('helpers.js'),js_render=rd('render.js'),js_audio=rd('audio.js'),js_player=rd('player.js'),js_px=rd('player-x.js'))
    return v
BUILDING=set()
def live(s):
    """公開済み（ページがある）か、いま組み立てている作品か。"""
    return s in BUILDING or os.path.exists(REPO+FILMS[s]['dir']+'/'+s+'.html')
def href(frm,to): return '../%s/%s.html'%(FILMS[to]['dir'],to)
def has_long(L): return len([s for s in L['films'] if live(s)])>=2
def tel_links(slug):
    """通信の作品：路線の順番から、次の作品・同じ路線の作品・ロング版・路線図へのリンクを作る。"""
    L,i=LINE_OF[slug]; seq=[s for s in L['films'] if live(s) or s==slug]; k=seq.index(slug); nxt=None
    if k+1<len(seq): nxt=('次は：',seq[k+1],FILMS[seq[k+1]]['short'])
    else:
        Ls=TL['lines']; n=Ls.index(L)
        for M in Ls[n+1:]+Ls[:n]:
            c=[s for s in M['films'] if live(s)]
            if c: nxt=(('次の路線「%s」へ：' if Ls.index(M)>n else 'これが最後の作品です。最初の路線「%s」へ：')%M['name'],c[0],FILMS[c[0]]['short']); break
    out=''
    if nxt: out+='<span class="nextup">%s<a href="%s">▶ %s</a></span><br>\n  '%(nxt[0],href(slug,nxt[1]),e(nxt[2]))
    out+='路線%d「%s」の作品：'%(L['n'],e(L['name']))+'　｜　'.join('<a href="%s">▶ %s</a>'%(href(slug,s),e(FILMS[s]['short'])) for s in seq if s!=slug)
    if has_long(L): out+='<br>\n  <a href="../%s/line-%02d.html">▶ この路線を通しで見る（ロング版）</a>'%(ROOM,L['n'])
    return out,(([href(slug,nxt[1]),nxt[2]]) if nxt else None)
def build(slug, published):
    f=FILMS.get(slug) or {'dir':'scratch','short':slug,'title':slug,'kicker':'SCRATCH','h1':slug,'desc':slug,'back':['../index.html','もどる'],'kit':'pro'}
    FILMS.setdefault(slug,f); nxt=None; room=''
    if slug in LINE_OF:
        links,nxt=tel_links(slug); room='　｜　<a href="../%s/index.html">路線図へ（通信 全アニメ化プロジェクト）</a>'%ROOM
    else:
        fam=lambda s:{'rates':'fin','idxopt':'fin','ird':'fin'}.get(FILMS[s]['dir'],FILMS[s]['dir'])
        others=[('../'+FILMS[s]['dir']+'/'+s+'.html',FILMS[s]['short']) for s in published if s!=slug and fam(s)==fam(slug)]
        links='ほかの作品：'+'　｜　'.join('<a href="%s">▶ %s</a>'%(u,e(n)) for u,n in others)
        # 「次は」: 同じ家族の中で、講座→章の順に並べた次の作品（最後の作品は、最初へ戻る）
        seq=[s for s in published if fam(s)==fam(slug)]
        if slug not in seq: seq.append(slug)
        dirs=[]; [dirs.append(FILMS[s]['dir']) for s in seq if FILMS[s]['dir'] not in dirs]
        def chn(s):
            m=re.match(r'ch(\w+?)-title',FILMS[s].get('embed') or '')
            if not m: return -1
            v=m.group(1); return 0 if v.startswith('I') else 99 if v.startswith('S') else int(v)
        seq=sorted(seq,key=lambda s:(dirs.index(FILMS[s]['dir']),chn(s)))
        if len(seq)>1:
            i=seq.index(slug); n=seq[(i+1)%len(seq)]; nxt=['../%s/%s.html'%(FILMS[n]['dir'],n),FILMS[n]['short']]
            links='<span class="nextup">%s<a href="%s">▶ %s</a></span><br>\n  '%('次は：' if i+1<len(seq) else 'これが最後の作品です。最初の作品へ：',nxt[0],e(nxt[1]))+links
    pg=page(common(dict(title=e(f['title']),desc=e(f['desc']),kicker=e(f['kicker']),h1=e(f['h1']),links=links,back0=f['back'][0],back1=e(f['back'][1]),room=room,note='',
        sayx=json.dumps(f.get('say',[]),ensure_ascii=False),filmx=json.dumps({'id':slug,'next':nxt},ensure_ascii=False),
        js_engine=rd('engine.js')+kit(f.get('kit')),js_film=rd(slug+'.js'))))
    out=(REPO+f['dir']+'/'+slug+'.html') if '--repo' in sys.argv else R+'out/'+slug+'.html'
    os.makedirs(os.path.dirname(out),exist_ok=True); open(out,'w',encoding='utf-8').write(pg); print('built',out,len(pg))
def build_long(n):
    Ls=TL['lines']; L=[x for x in Ls if x['n']==n][0]
    fl=[s for s in L['films'] if live(s) and os.path.exists(R+s+'.js')]
    if len(fl)<2: print('skip line',n,'（公開済みの作品が 2 本未満）'); return
    nx=next((M for M in Ls[Ls.index(L)+1:] if has_long(M)),None)
    sub=lambda s:(FILMS[s]['title'].split(' — ',1)+[''])[1]
    js='LONG.init(%s);\nLONG.open();\n'%json.dumps({'n':n,'name':L['name'],'sub':L['sub'],'color':L['color'],'films':[{'slug':s,'short':FILMS[s]['short']} for s in fl],'nextName':('路線%d　%s'%(nx['n'],nx['name'])) if nx else ''},ensure_ascii=False)
    for s in fl:
        js+='film(%s,function(){\n%s\n});\n'%(json.dumps({'slug':s,'short':FILMS[s]['short'],'sub':sub(s),'say':FILMS[s].get('say',[])},ensure_ascii=False),rd(s+'.js'))
    js+='LONG.close();\n'
    ttl='路線%d %s — 通しで見るロング版（全%d本）'%(n,L['name'],len(fl))
    links='<span class="nextup">%s</span><br>\n  '%(('次の路線：<a href="line-%02d.html">▶ 路線%d %s（ロング版）</a>'%(nx['n'],nx['n'],e(nx['name']))) if nx else 'これが最後の路線です。')
    links+='1 本ずつ見る：'+'　｜　'.join('<a href="../%s/%s.html">▶ %s</a>'%(FILMS[s]['dir'],s,e(FILMS[s]['short'])) for s in fl)
    pg=page(common(dict(title=e(ttl),desc=e('通信 全アニメ化プロジェクトの路線%d「%s」（%s）。%d本のアニメーション解説を、順番に 1 本につないだロング版。'%(n,L['name'],L['sub'],len(fl))),
        kicker=e('LONG VERSION ・ 路線 %d / %d'%(n,len(Ls))),h1=e('路線%d %s。%s — 通しで見る（全%d本）'%(n,L['name'],L['sub'],len(fl))),links=links,
        back0='./index.html',back1='路線図（通信 全アニメ化プロジェクト）に戻る',room='',
        note='これはロング版です。路線の作品を、順番に 1 本につないでいます（作品ごとのしめの場面は短くしてあります）。「作品と場面の一覧」や「前の作品・次の作品」で、好きな所へ飛べます。前に見た位置は、この端末の中に覚えていて、「つづきから」で戻れます。',
        sayx='[]',filmx=json.dumps({'id':'line-%02d'%n,'long':1,'next':(['line-%02d.html'%nx['n'],'路線%d %s（ロング版）'%(nx['n'],nx['name'])] if nx else None)},ensure_ascii=False),
        js_engine=rd('engine.js')+kit('pro' if any(FILMS[s].get('kit')=='pro' for s in fl) else any(FILMS[s].get('kit') for s in fl))+'\n'+rd('long.js'),js_film=js)))
    out=(REPO+ROOM+'/line-%02d.html'%n) if '--repo' in sys.argv else R+'out/line-%02d.html'%n
    os.makedirs(os.path.dirname(out),exist_ok=True); open(out,'w',encoding='utf-8').write(pg); print('built',out,len(pg),'films',len(fl))
if __name__=='__main__':
    args=[a for a in sys.argv[1:] if not a.startswith('--')]
    if '--long' in sys.argv:
        for n in ([L['n'] for L in TL['lines']] if args[0]=='all' else [int(v) for v in args[0].split(',')]): build_long(n)
    else:
        pub=args[1].split(',') if len(args)>1 else []
        BUILDING.update(args[0].split(',')); BUILDING.update(pub)
        for s in args[0].split(','): build(s,pub)
