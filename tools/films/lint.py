#!/usr/bin/env python3
"""作品の絵と字幕を、機械で点検する（目で見る確認のかわりではなく、見落としを減らすための網）。

  python3 tools/films/build.py <slug>     # 先に組み立てる
  python3 tools/films/lint.py <slug>      # 点検。問題の一覧を出し、tools/films/out/<slug>.lint.json に残す
  python3 tools/films/lint.py <slug> --quiet   # 件数だけ

調べること（各場面の 35%・65%・90%・終わりの 0.7 秒前の 4 コマ）:
  OFF      字が画面の外にはみ出している
  OVERLAP  字と字が重なっている
  HIDDEN   字が、あとから描いた箱や線の下に隠れている
  SMALL    字が小さい（13px 未満。スマホでは読めない）
  EMPTY    ほとんど何も描かれていない場面
  SPARSE   絵がまばらな場面（間のびの目安。目で確かめる）
  CAP      字幕が長い（80 字超）／字幕どうしの時間が重なる／場面の外にはみ出す
  PACE     字幕が、次の字幕（または場面の終わり）までに読み上げきれない長さ（1 秒 6 字で計算）
  END      最後の場面が 14 秒より短い（通信の作品は、読み上げを待つため 14 秒）
  WORD     入っていてはいけない語（環境変数 FILMS_FORBIDDEN_WORDS。「|」区切り）
終了コード：ERROR が 1 件でもあれば 1。
"""
import sys,os,json,re
from playwright.sync_api import sync_playwright
HERE=os.path.dirname(os.path.abspath(__file__)); OUT=os.path.join(HERE,'out')
slug=sys.argv[1]; quiet='--quiet' in sys.argv
HOOK=r"""
(()=>{const P=CanvasRenderingContext2D.prototype,of=P.fillText;window.__REC=null;
const oc=document.createElement('canvas');oc.width=1280;oc.height=720;const ox=oc.getContext('2d',{willReadFrequently:true});
function rgb(c){ox.fillStyle='#000';ox.fillStyle=c;const v=ox.fillStyle;if(v[0]==='#')return[parseInt(v.slice(1,3),16),parseInt(v.slice(3,5),16),parseInt(v.slice(5,7),16),1];const q=v.match(/[\d.]+/g).map(Number);return[q[0],q[1],q[2],q[3]??1]}
// 字の形（mask）の画素のうち、絵の上でその字の色に見えている割合。get(bx,by,bw,bh) は絵の画素を返す
function vis(r,get){const m=r.m,bx=Math.max(0,Math.floor(r.x0)),by=Math.max(0,Math.floor(r.y0)),bw=Math.min(1280,Math.ceil(r.x1))-bx,bh=Math.min(720,Math.ceil(r.y1))-by;if(bw<3||bh<3)return -1;
  ox.setTransform(1,0,0,1,0,0);ox.clearRect(bx,by,bw,bh);ox.setTransform(m[0],m[1],m[2],m[3],m[4],m[5]);ox.font=r.font;ox.textAlign=r.al;ox.textBaseline=r.bl;ox.fillStyle='#fff';of.call(ox,r.s,r.px,r.py);
  const mk=ox.getImageData(bx,by,bw,bh).data,px=get(bx,by,bw,bh),c=rgb(r.fill),al=r.a*c[3];let n=0,ok=0;
  for(let i=0;i<mk.length;i+=4){if(mk[i+3]>200){n++;const pr=px[i],pg=px[i+1],pb=px[i+2];const d1=Math.abs(pr-c[0])+Math.abs(pg-c[1])+Math.abs(pb-c[2]),d2=Math.abs(pr-c[0]*al)+Math.abs(pg-c[1]*al)+Math.abs(pb-c[2]*al);if(Math.min(d1,d2)<150)ok++;else{const sp=pr+pg+pb;if(sp>70){const dot=(pr*c[0]+pg*c[1]+pb*c[2])/(Math.hypot(pr,pg,pb)*Math.hypot(c[0],c[1],c[2])+1e-6);if(dot>.975)ok++}}}}
  return n>12?ok/n:-1}
P.fillText=function(s,px,py){const rec=window.__REC&&this.canvas&&this.canvas.id==='c'&&String(s).trim();let r=null;
 if(rec){const m=this.getTransform();r={s:String(s),px,py,font:this.font,al:this.textAlign,bl:this.textBaseline,a:this.globalAlpha,fill:typeof this.fillStyle==='string'?this.fillStyle:null,m:[m.a,m.b,m.c,m.d,m.e,m.f]};
  const mt=this.measureText(r.s),L=px-mt.actualBoundingBoxLeft,Rr=px+mt.actualBoundingBoxRight,T=py-mt.actualBoundingBoxAscent,B=py+mt.actualBoundingBoxDescent,q=r.m;
  const pts=[[L,T],[Rr,T],[L,B],[Rr,B]].map(p=>[q[0]*p[0]+q[2]*p[1]+q[4],q[1]*p[0]+q[3]*p[1]+q[5]]);
  r.x0=Math.min(...pts.map(p=>p[0]));r.x1=Math.max(...pts.map(p=>p[0]));r.y0=Math.min(...pts.map(p=>p[1]));r.y1=Math.max(...pts.map(p=>p[1]));
  r.size=(parseFloat((r.font.match(/([\d.]+)px/)||[0,0])[1])||0)*Math.hypot(q[0],q[1]);r.v0=-1}
 const out=of.apply(this,arguments);
 if(r){if(r.a>=.6&&r.fill&&r.size>=12){const cx=this;r.v0=vis(r,(a,b,c,d)=>cx.getImageData(a,b,c,d).data)}window.__REC.push(r)}
 return out};
window.__LINT=function(t){const cv=document.getElementById('c'),cx=cv.getContext('2d');window.__REC=[];render(t);const R=window.__REC;window.__REC=null;
 const full=cx.getImageData(0,0,1280,720).data;let lit=0;for(let i=0;i<full.length;i+=4*37){if(full[i]+full[i+1]+full[i+2]>90)lit++}
 const out=[];R.forEach((r,idx)=>{let v1=-1;
  // 描いた直後には見えていた字（v0 が高い）だけ、コマの最後にもう一度見る。最初から見えない字（切り抜きの外など）は数えない
  if(r.v0>=.7)v1=vis(r,(bx,by,bw,bh)=>{const o=new Uint8ClampedArray(bw*bh*4);for(let yy=0;yy<bh;yy++){const s0=((by+yy)*1280+bx)*4;o.set(full.subarray(s0,s0+bw*4),yy*bw*4)}return o});
  out.push({z:+Math.hypot(r.m[0],r.m[1]).toFixed(2),s:r.s,a:+r.a.toFixed(2),x0:+r.x0.toFixed(1),y0:+r.y0.toFixed(1),x1:+r.x1.toFixed(1),y1:+r.y1.toFixed(1),size:+r.size.toFixed(1),vis:+v1.toFixed(2),v0:+r.v0.toFixed(2),i:idx})});
 return {texts:out,lit:lit/(full.length/(4*37))}};})();
"""
def main():
    issues=[]; add=lambda lv,code,sc,t,msg: issues.append({'lv':lv,'code':code,'scene':sc,'t':round(t,1),'msg':msg})
    with sync_playwright() as p:
        b=p.chromium.launch(); pg=b.new_page(viewport={'width':1280,'height':900}); errs=[]
        pg.on('pageerror',lambda e: errs.append(str(e)))
        pg.goto('file://'+OUT+'/%s.html'%slug); pg.wait_for_timeout(300)
        if errs: print('PAGE ERROR',errs[:3]); sys.exit(1)
        pg.evaluate(HOOK)
        SC=pg.evaluate('SC.map(s=>[s[0],s[1],s[3]||""])'); CAP=pg.evaluate('CAP'); DUR=pg.evaluate('DUR')
        seen=set()
        for si,(a,e,title) in enumerate(SC):
            d=e-a; name='%d「%s」'%(si+1,title)
            for t in sorted(set([a+d*.35,a+d*.65,a+d*.9,max(a+.7,e-.7)])):
                r=pg.evaluate('(t)=>__LINT(t)',t); T=[q for q in r['texts'] if q['a']>=.3 and not (0<=q['v0']<.3)]
                if abs(t-(a+d*.9))<1e-6 and r['lit']<.004 and si not in (0,len(SC)-1): add('ERROR','EMPTY',name,t,'ほとんど何も描かれていない（明るい点 %.2f%%）'%(r['lit']*100))
                if abs(t-(a+d*.9))<1e-6 and .004<=r['lit']<.012 and si not in (0,len(SC)-1): add('WARN','SPARSE',name,t,'絵がまばら（明るい点 %.1f%%）。間のびしていないか、目で確かめる'%(r['lit']*100))
                for q in T:
                    k=('OFF',si,q['s'])
                    if (q['x0']<-3 or q['x1']>1283 or q['y0']<-3 or q['y1']>723) and q['a']>=.4 and k not in seen and abs(q['z']-1)<.02:   # カメラで寄っている間（倍率≠1）のはみ出しは数えない
                        seen.add(k); add('ERROR','OFF',name,t,'画面の外にはみ出し：「%s」 x=%d〜%d y=%d〜%d'%(q['s'][:30],q['x0'],q['x1'],q['y0'],q['y1']))
                    k=('SMALL',si,q['s'])
                    if 0<q['size']<float(os.environ.get('LINT_SMALL','12.6')) and q['a']>=.5 and k not in seen and len(q['s'])>1 and not (q['y1']<54 and q['x1']>1100):
                        seen.add(k); add('WARN','SMALL',name,t,'字が小さい（%.0fpx）：「%s」'%(q['size'],q['s'][:30]))
                    k=('HIDDEN',si,q['s'])
                    if 0<=q['vis']<.5 and k not in seen:
                        seen.add(k); add('ERROR','HIDDEN',name,t,'字が隠れている（見えている割合 %d%%）：「%s」 @(%d,%d)'%(q['vis']*100,q['s'][:30],q['x0'],q['y0']))
                V=[q for q in T if q['a']>=.45 and q['size']>=11]
                for i in range(len(V)):
                    for j in range(i+1,len(V)):
                        A,B=V[i],V[j]
                        if A['s']==B['s'] and abs(A['x0']-B['x0'])<3 and abs(A['y0']-B['y0'])<3: continue
                        # 字の高さは、上下を 12% ずつ削って判定する（行間のすき間でのふれ合いを数えない）
                        ah=(A['y1']-A['y0'])*.12; bh=(B['y1']-B['y0'])*.12
                        w=min(A['x1'],B['x1'])-max(A['x0'],B['x0']); h=min(A['y1']-ah,B['y1']-bh)-max(A['y0']+ah,B['y0']+bh)
                        if w<=2 or h<=2: continue
                        sa=min((A['x1']-A['x0'])*(A['y1']-A['y0'])*.76,(B['x1']-B['x0'])*(B['y1']-B['y0'])*.76)
                        if sa>0 and w*h/sa>=.22:
                            k=('OVERLAP',si,tuple(sorted([A['s'],B['s']])))
                            if k in seen: continue
                            seen.add(k); add('ERROR','OVERLAP',name,t,'字の重なり（%d%%）：「%s」×「%s」 @(%d,%d)'%(w*h/sa*100,A['s'][:24],B['s'][:24],max(A['x0'],B['x0']),max(A['y0'],B['y0'])))
        # 字幕
        for c in CAP:
            si=next((i for i,s in enumerate(SC) if s[0]<=c[0]<s[1]),len(SC)-1); name='%d「%s」'%(si+1,SC[si][2])
            if len(c[2])>80: add('WARN','CAP',name,c[0],'字幕が長い（%d 字）：%s…'%(len(c[2]),c[2][:24]))
            if c[1]>SC[si][1]+.01: add('ERROR','CAP',name,c[0],'字幕が場面の終わりをこえる：%s…'%c[2][:24])
        cs=sorted(CAP,key=lambda c:c[0])
        for u,v in zip(cs,cs[1:]):
            if v[0]<u[1]-.01: add('ERROR','CAP','',v[0],'字幕の時間が重なる：%s… と %s…'%(u[2][:16],v[2][:16]))
        # 読み上げは 1 秒あたり 6〜7 字ほど（端末で変わる）。次の字幕（場面の最後の字幕は、場面の終わり）までに読み終えられない長さは警告
        for n,u in enumerate(cs):
            si=next((i for i,s in enumerate(SC) if s[0]<=u[0]<s[1]),len(SC)-1)
            nxt=cs[n+1][0] if n+1<len(cs) and cs[n+1][0]<SC[si][1] else SC[si][1]
            if (nxt-u[0])*6.0<len(u[2])-.5: add('WARN','PACE','%d'%(si+1),u[0],'読み上げが間に合わないおそれ（%d 字を %.1f 秒で）：%s…'%(len(u[2]),nxt-u[0],u[2][:20]))
        last=SC[-1]
        if last[1]-last[0]<13.9: add('WARN','END','%d'%len(SC),last[0],'最後の場面が %.0f 秒（通信の作品は 14 秒）'%(last[1]-last[0]))
        src=open(os.path.join(HERE,slug+'.js'),encoding='utf-8').read() if os.path.exists(os.path.join(HERE,slug+'.js')) else ''
        import re as _re
        for m in _re.finditer(r"\},\s*'([a-z]+)'(?:\s*,\s*'[a-z]*')?\s*\)\s*;?\s*$",src,_re.M):
            if m.group(1) not in ('warm','road','tense','bright','cool','deep'): add('ERROR','MOOD','',0,"scene の音の雰囲気が「%s」（warm / road / tense / bright / cool / deep のどれかにする。再生で止まる）"%m.group(1))
        for w in [w for w in os.environ.get('FILMS_FORBIDDEN_WORDS','').split('|') if w]:
            if w in src: add('ERROR','WORD','',0,'入っていてはいけない語がある（語は表示しません）')
        b.close()
    ne=sum(1 for i in issues if i['lv']=='ERROR'); nw=len(issues)-ne
    json.dump({'slug':slug,'dur':DUR,'scenes':len(SC),'caps':len(CAP),'errors':ne,'warns':nw,'issues':issues},open(OUT+'/%s.lint.json'%slug,'w',encoding='utf-8'),ensure_ascii=False,indent=1)
    if not quiet:
        for i in issues: print('%-5s %-7s 場面%s t=%s  %s'%(i['lv'],i['code'],i['scene'],i['t'],i['msg']))
    print('lint %s: 長さ %.0f 秒 / %d 場面 / 字幕 %d 本 / ERROR %d / WARN %d'%(slug,DUR,len(SC),len(CAP),ne,nw))
    sys.exit(1 if ne else 0)
main()
