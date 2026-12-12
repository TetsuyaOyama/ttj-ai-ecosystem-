#!/usr/bin/env python3
"""章の本文を文字で取り出す。

  python3 tools/films/chtext.py <講座dir> <章id 例 ch05 / chI1>     共通基盤の講座（core-network、carrier-pro など）
  python3 tools/films/chtext.py sdv-dojo <章番号 例 3 / 27>          通信の講義室（1 枚の大きなページ）

通信の講義室は、本文の一部が、ページの中のスクリプト（押して動かす図のデータ）に入っている。
その章の図が使うデータも、本文のあとに「=== この章の図のデータ ===」として出す。
共通基盤の講座も、表・図・実験台の中身はスクリプト（CN.add）にあるので、本文のあとに「=== この章の図と表のデータ ===」として出す。"""
import sys,re,html,os
d,c=sys.argv[1],sys.argv[2]
s=open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','..','showcase',d,'index.html'),encoding='utf-8').read()
def plain(t):
    t=re.sub(r'<(script|style)[\s\S]*?</\1>','',t); t=re.sub(r'<br\s*/?>','\n',t)
    t=re.sub(r'</(p|li|h\d|tr|div|figcaption|dt|dd|summary|th|td|button)>','\n',t); t=re.sub(r'<[^>]+>','',t)
    return re.sub(r'\n\s*\n+','\n',html.unescape(t)).strip()
if d=='sdv-dojo':
    n=int(re.sub(r'\D','',c))
    secs=list(re.finditer(r'<section id="([^"]+)" class="sdv-chapter[^"]*" data-sdv-chapter="(\d+)"[^>]*>',s))
    k=[i for i,m in enumerate(secs) if int(m.group(2))==n][0]
    a=secs[k].start(); b=secs[k+1].start() if k+1<len(secs) else s.find('</main>',a)
    sec=s[a:b]
    # 途中に挟まる「部の見出し」は次の章のものなので落とす
    sec=re.split(r'<div class="part-head"',sec)[0]
    sec=re.sub(r'<section class="anim-embed"[\s\S]*?</section>','',sec)
    print(plain(sec))
    ids=set(re.findall(r'\bid="([^"]+)"',sec))
    # スクリプトを「/* ===== 見出し ===== */」で区切り、この章の id を使っている区画だけ出す
    js='\n'.join(re.findall(r'<script(?![^>]*\bsrc=)[^>]*>([\s\S]*?)</script>',s))
    parts=re.split(r'(/\* =+[^*]*=+ \*/)',js)
    out=[]
    for i in range(1,len(parts)-1,2):
        head,body=parts[i],parts[i+1]
        used=set(re.findall(r"getElementById\('([^']+)'\)",body))|set(re.findall(r"\$\('([^']+)'\)",body))|set(re.findall(r"querySelector(?:All)?\('#([\w-]+)",body))
        if ('ch%02d'%n) in head or (used&ids and 'UI：' not in head and '全体マップ' not in head and '用語集' not in head):
            # 文字列（日本語を含むもの）だけを拾う
            strs=[m for m in re.findall(r'"((?:[^"\\]|\\.)*)"|\'((?:[^\'\\]|\\.)*)\'|`((?:[^`\\]|\\.)*)`',body)]
            ids_used=used|set(re.findall(r"className\s*=\s*'([^']+)'",body))
            def keep(x):
                if re.search(r'[぀-ヿ㐀-鿿]',x): return True
                # 英字だけの文字列（メッセージ名、コマンド、規格の番号など）も出す。プログラムの部品らしいもの（id、クラス名、タグ、式）は落とす
                if x in ids_used or len(x)>140 or re.search(r'[<>{};]|=>|^\s*$',x): return False
                if re.fullmatch(r'[a-z][a-zA-Z0-9_-]*|[#.][\w-]+|\d+(px|%|em|s|ms)?',x): return False
                return bool(re.search(r'[A-Z]{2,}|[A-Za-z]{2,} [A-Za-z0-9]|\d[\d.,:+ ]*[A-Za-z]|[A-Za-z]+[+:=?][\w+:=?,. -]*|[A-Z][a-z]+ [A-Z]',x))
            strs=[x for t3 in strs for x in t3 if x and keep(x)]
            if strs: out.append(head+'\n'+'\n'.join('- '+re.sub(r'<[^>]+>','',html.unescape(x)).replace('\\n',' ') for x in strs))
    if out: print('\n=== この章の図のデータ（押して動かす図の中の文） ===\n'+'\n\n'.join(out))
else:
    i=s.index('<article id="%s"'%c); j=s.index('</article>',i)
    art=s[i:j]
    art=re.sub(r'<section class="anim-embed"[\s\S]*?</section>','',art)
    # 表・図・実験台は、本文の中では <div data-widget="…" data-src="ID"> という置き場だけで、中身はページのスクリプト（CN.add('種類','ID',{…})）にある。
    # 置き場の所に目印を入れ、中身を本文のあとにまとめて出す。
    srcs=[]
    def mark(m):
        srcs.append(m.group(2)); return '<p>【%s：%s ＝ 下の「この章の図と表のデータ」を見る】</p>'%(m.group(1),m.group(2))
    art=re.sub(r'<div[^>]*data-widget="([^"]+)"[^>]*data-src="([^"]+)"[^>]*>',mark,art)
    print(plain(art))
    def call_at(k):
        # k は「CN.add(」の開きかっこの位置。文字列の中のかっこを数えずに、対応する閉じかっこまでを返す
        dep=0; q=None; n=k
        while n<len(s):
            ch=s[n]
            if q:
                if ch=='\\': n+=2; continue
                if ch==q: q=None
            elif ch in '"\'`': q=ch
            elif ch=='(': dep+=1
            elif ch==')':
                dep-=1
                if dep==0: return s[k:n+1]
            n+=1
        return s[k:k+4000]
    out=[]
    for sid in dict.fromkeys(srcs):
        for m in re.finditer(r"CN\.add\(\s*'([^']+)'\s*,\s*'%s'\s*,"%re.escape(sid),s):
            body=call_at(m.start()+len('CN.add'))
            body=re.sub(r'</?[A-Za-z][^<>]*>','',html.unescape(body))   # タグだけを消す（条件式の「<」「>」は残す）; body=re.sub(r'[ \t]+',' ',body)
            out.append('--- %s：%s ---\n%s'%(m.group(1),sid,body))
    if out: print('\n=== この章の図と表のデータ（本文の一部。表・図・実験台・確認問題の中身） ===\n'+'\n\n'.join(out))
