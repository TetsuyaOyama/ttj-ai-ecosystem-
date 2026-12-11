"""アニメーション解説を、トップページ・講義の入口・講義の章につなぐ。何度実行しても結果は同じ。

  python3 tools/films/site.py slugA,slugB      指定した作品をつなぐ
  python3 tools/films/site.py --dir power      その講座（showcase/power）の作品をすべてつなぎ直す
  python3 tools/films/site.py --all            全作品をつなぎ直す
"""
import sys,json,os
HERE=os.path.dirname(os.path.abspath(__file__))
REPO=os.path.normpath(os.path.join(HERE,'..','..','showcase'))+'/'
F=json.load(open(os.path.join(HERE,'films.json'),encoding='utf-8'))
# 通信の作品は、トップページにはボタンを足さない（入口は「通信 全アニメ化プロジェクト」の部屋。room.py が作る）
SEC={'core-network':('telecom',None,None,None),'carrier-pro':('telecom',None,None,None),'esim-rsp':('telecom',None,None,None),'telecom-anime':('telecom',None,None,None),
 'power':('power','anim-actions-power','発電','電気の基礎から、電力のサイズ感、ガスタービン1基、火力発電所の全体まで。1本およそ2分のアニメーションにまとめました。どれも音と読み上げつきです。'),
 'grid':('power','anim-actions-grid','送電・変電','発電所から、家の延長コードの先まで。高い電圧で送る理由、三相交流、鉄塔、変圧器、遮断器、保護リレー、直流送電、配電の自動切替、家の分電盤・漏電遮断器・コンセント・延長コードを、1本およそ2分のアニメーションにまとめました。音と読み上げつき。'),
 'rates':('finance','anim-actions-rates','金利と国債','金利とは何か、国債はどう動くのか。1本2分半ほどのアニメーションにまとめました。数字はすべて説明用の例です。音と読み上げつき。'),
 'semi':('semi','anim-actions-semi','半導体','半導体がなぜ計算できるのか、どうやって作るのか。1本2分半ほどのアニメーションにまとめました。音と読み上げつき。'),
 'server':('compute','anim-actions-server','計算サーバー','サーバー1台の中身から、データセンター全体の電力・冷却・ネットワークまで。1本2分半ほどのアニメーションにまとめました。音と読み上げつき。'),
 'ai-roadmap':('ai','anim-actions-ai','AI','AIエージェントは、どうやって仕事を進めているのか。考える・道具を使う・確かめるのくり返しを、2分ほどのアニメーションにまとめました。音と読み上げつき。'),
 'idxopt':('finance','anim-actions-rates','金利と国債',''),
 'ird':('finance','anim-actions-rates','金利と国債',''),
 'piping':('work','anim-actions-work','現場の仕事','配管溶接の現場と、旅客ドライバーの仕事。現場の一日、図面、合わせ、溶接の原理、欠陥と検査、安全、勤務のサイクル、収入と料金の仕組み、自動運転を、1本2分ほどのアニメーションにまとめました。数字は講座の本文にあるもの、または説明用の例です。音と読み上げつき。'),
 'hire':('work','anim-actions-work','現場の仕事',''),
 'stainless':('work','anim-actions-work','現場の仕事',''),
 'pc':('pc','anim-actions-pc','自作PC','部品の役割と相性、組み立てから最初の起動まで。1本2分半ほどのアニメーションにまとめました。音と読み上げつき。')}
def embed_block(src,title,mins):
    return ('<section class="anim-embed" aria-label="アニメーション解説" style="margin:1rem 0 1.4rem">\n'
            '  <p style="margin:0 0 .5rem;font-weight:700">▶ まずアニメーションでつかむ：<a href="%s">%s（約%s）</a></p>\n'
            '  <iframe src="%s?embed=1" title="アニメーション解説：%s" loading="lazy" allow="fullscreen" style="display:block;width:100%%;height:calc(56vw + 230px);max-height:760px;border:0;border-radius:12px;background:#060F1D" onload="var f=this;function h(){try{var d=f.contentDocument.documentElement;if(d.clientWidth>0)f.style.height=d.querySelector(\'.wrap\').offsetHeight+2+\'px\';f.style.maxHeight=\'none\'}catch(e){}}h();try{f.contentWindow.addEventListener(\'resize\',h)}catch(e){}"></iframe>\n'
            '</section>\n')%(src,title,mins,src,title)
def embed_fold(src,title,mins):
    """たたんだ形の埋めこみ（開くまで読みこまない）。章の多い 1 枚ページ（通信の講義室）に使う。"""
    return ('<section class="anim-embed" aria-label="アニメーション解説" style="margin:1rem 0 1.4rem">\n'
            '  <p style="margin:0 0 .3rem;font-weight:700">▶ アニメーションでつかむ：<a href="%s">%s（約%s）</a></p>\n'
            '  <details><summary style="cursor:pointer;font-weight:700;padding:.45rem 0">このページの中で再生する</summary>\n'
            '  <iframe src="%s?embed=1" title="アニメーション解説：%s" loading="lazy" allow="fullscreen" style="display:block;width:100%%;height:calc(56vw + 230px);max-height:760px;border:0;border-radius:12px;background:#060F1D" onload="var f=this;function h(){try{var d=f.contentDocument.documentElement;if(d.clientWidth>0)f.style.height=d.querySelector(\'.wrap\').offsetHeight+2+\'px\';f.style.maxHeight=\'none\'}catch(e){}}h();try{f.contentWindow.addEventListener(\'resize\',h)}catch(e){}"></iframe></details>\n'
            '</section>\n')%(src,title,mins,src,title)
def register(slug,quiet=False):
    f=F[slug]; d=f['dir']; fam,aid,name,lead=SEC[d]
    if aid: register_top(slug,f,d,fam,aid,name,lead)
    register_lecture(slug,f,d,quiet)
def register_top(slug,f,d,fam,aid,name,lead):
    # top page
    p=REPO+'index.html'; t=open(p,encoding='utf-8').read()
    link='          <a href="%s/%s.html">▶ %s</a>\n'%(d,slug,f['short'])
    if 'id="%s"'%aid not in t:
        k=t.index('<div class="cards">',t.index('id="field-%s"'%fam)); k=t.rfind('\n',0,k)+1
        t=t[:k]+'''      <div class="feature" style="margin-bottom:var(--ttj-space-5)"><div class="feature-box">
        <span class="en">Animation</span>
        <h3 id="h-anim-%s">アニメーション解説 — 見て、聞いて学ぶ%s</h3>
        <p class="f-lead">%s</p>
        <div class="f-actions" id="%s">
        </div>
      </div>
      </div>
'''%(d,name,lead,aid)+t[k:]
    i=t.index('<div class="f-actions" id="%s">'%aid); j=t.index('        </div>',i)
    if ('href="%s/%s.html"'%(d,slug)) not in t:
        if t[i:j].count('<a ')==0: link=link.replace('<a href','<a class="main" href')
        t=t[:j]+link+t[j:]
    open(p,'w',encoding='utf-8').write(t)
def register_lecture(slug,f,d,quiet):
    # lecture page: intro link + chapter embed
    if d not in ('esim-rsp','telecom-anime'):
        p=REPO+d+'/index.html'; t=open(p,encoding='utf-8').read()
        l='<a href="%s.html">▶ %s</a>'%(slug,f['short'])
        if 'id="anim-links"' not in t:
            k=t.index('<p class="pub-status">') if '<p class="pub-status">' in t else t.index('<div class="hero-prog">'); k=t.rfind('\n',0,k)+1
            t=t[:k]+'    <p class="lead" id="anim-links">アニメーション解説：</p>\n'+t[k:]
        k0=t.index('id="anim-links"')
        if ('href="%s.html"'%slug) not in t[k0:t.index('</p>',k0)]:
            k=t.index('</p>',k0); t=t[:k]+('' if t[k-1]=='：' else '　')+l+t[k:]
        if f.get('embed') and (slug+'.html?embed=1') not in t:
            i=t.index('id="%s"'%f['embed']); j=t.index('</header>',i)+len('</header>')
            if t[j]=='\n': j+=1
            t=t[:j]+embed_block(slug+'.html',f['short'],f.get('mins','2分半'))+t[j:]
        open(p,'w',encoding='utf-8').write(t)
    if f.get('embed_raw'):
        pg,anc,src=f['embed_raw'][:3]; fold=len(f['embed_raw'])>3 and f['embed_raw'][3]=='fold'; p=REPO+pg; t=open(p,encoding='utf-8').read()
        if (src+'?embed=1') not in t:
            assert t.count(anc)==1,anc
            t=t.replace(anc,anc+('' if anc.endswith('\n') else '\n')+(embed_fold if fold else embed_block)(src,f['short'],f.get('mins','2分'))); open(p,'w',encoding='utf-8').write(t)
    if not quiet: print('registered',slug)

def slugs_for(d):
    """その講座のページに関わる作品（置き場所がその講座、または埋め込み先がその講座）。"""
    return [k for k,f in F.items() if f['dir']==d or (f.get('embed_raw') and f['embed_raw'][0].split('/')[0]==d)]
if __name__=='__main__':
    a=sys.argv[1:]
    if not a: print(__doc__); sys.exit(1)
    if a[0]=='--all': L=list(F)
    elif a[0]=='--dir': L=slugs_for(a[1])
    else: L=a[0].split(',')
    q='--quiet' in a
    for s in L:
        if os.path.exists(REPO+F[s]['dir']+'/'+s+'.html'): register(s,q)
        elif not q: print('skip (page not built yet)',s)
    if q and L: print('films: re-linked',len(L),'animation(s)')
