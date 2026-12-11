// ---------- film API ----------
const SC=[],CAP=[],EV=[],CH=[];let _T=0;
const MOOD={warm:[146.8,174.6,261.6,329.6],road:[110,164.8,246.9,261.6],tense:[82.4,164.8,174.6,246.9],bright:[130.8,196,329.6,392],cool:[123.5,185,246.9,293.7],deep:[98,146.8,220,293.7]};
function scene(dur,title,tag,fn,mood,mode){SC.push([_T,_T+dur,fn,title,tag,_NH]);if(mood)CH.push([_T,MOOD[mood],mode||'']);_T+=dur}
function cap(a,b,s){const c=SC[SC.length-1];CAP.push([c[0]+a,c[0]+b,s,_SAY])}
function ev(a,n){const c=SC[SC.length-1];EV.push([c[0]+a,n])}
// ---------- 複数の作品を 1 本につなぐ（ロング版。build.py --long が使う）----------
// film(meta, fn)：fn の中で 1 作品ぶんの scene/cap/ev を呼ぶ。作品ごとの「読みかえ」を字幕に持たせ、
// しめの場面（endcard）は 6 秒に切りつめ、作品の区切り（SEG）を記録する。_NH=1 の間に作った場面は、場面末で止めない。
const SEG=[];let _NH=0,_SAY=null;
function film(meta,fn){const t0=_T;if(typeof LONG!=='undefined'&&LONG.card){_NH=1;LONG.card(meta,SEG.length);_NH=0}
  const t1=_T,i1=SC.length;_SAY=meta.say||[];fn();_SAY=null;
  const L=SC[SC.length-1];if(SC.length>i1&&L[1]-L[0]>6&&/endcard\(/.test(String(L[2]))){const e=L[0]+6;L[1]=e;_T=e;
    for(let k=CAP.length-1;k>=0;k--){if(CAP[k][0]>=e-.5)CAP.splice(k,1);else if(CAP[k][1]>e)CAP[k][1]=e}
    for(let k=EV.length-1;k>=0;k--)if(EV[k][0]>=e)EV.splice(k,1)}
  SEG.push([t0,_T,meta.slug,meta.short,t1])}
// ---------- extra helpers ----------
function hex(c){return[parseInt(c.slice(1,3),16),parseInt(c.slice(3,5),16),parseInt(c.slice(5,7),16)]}
function mix(a,b,k){const A=hex(a),B=hex(b);return'rgb('+A.map((v,i)=>Math.round(v+(B[i]-v)*clamp(k))).join(',')+')'}
const SKY=[[0,'#141c3a','#b5694f'],[.35,'#12325e','#2f6ea6'],[.7,'#2a1f4d','#c46a45'],[1,'#04070f','#0c1a33']];
function bgSky(t,k,speed=170){k=clamp(k);let i=0;while(i<SKY.length-2&&k>SKY[i+1][0])i++;const A=SKY[i],B=SKY[i+1],f=(k-A[0])/(B[0]-A[0]);
  const g=x.createLinearGradient(0,0,0,540);g.addColorStop(0,mix(A[1],B[1],f));g.addColorStop(1,mix(A[2],B[2],f));x.fillStyle=g;x.fillRect(0,0,W,540);
  const st=Math.max(clamp((k-.8)/.2),clamp((.12-k)/.12)*.5);if(st>0)for(let n=0;n<70;n++)circ(rnd(n)*W,rnd(n+50)*380,rnd(n+7)*1.6+.4,'#dfe8ff',{a:st*(.35+.65*Math.abs(Math.sin(t*1.3+n)))*.8});
  if(k<.78){const q=k/.78,sx=150+q*980,sy=470-250*Math.sin(Math.PI*q);const m=x.createRadialGradient(sx,sy,8,sx,sy,130);m.addColorStop(0,'rgba(255,224,150,.5)');m.addColorStop(1,'rgba(255,224,150,0)');x.fillStyle=m;x.fillRect(sx-130,sy-130,260,260);circ(sx,sy,24,'#FFE9B0',{glow:'#FFD77A',blur:30})}
  else{const a=clamp((k-.8)/.15);circ(1120,250,22,'#EFE3B8',{glow:GOLD2,blur:30,a});circ(1111,243,22,mix('#2a1f4d','#070d1c',a),{a})}
  const off2=(t*speed*.25)%52;for(let n=-1;n<27;n++){const bx=n*52-off2,bh=30+rnd(((n+Math.floor(t*speed*.25/52))%400+400)%400+200)*95;x.fillStyle=mix('#0d1c33','#091322',k);x.fillRect(bx,540-bh,46,bh)}
  x.fillStyle='#06090f';x.fillRect(0,540,W,180);line(0,540,W,540,'rgba(92,195,199,.45)',2);const off=(t*speed)%90;for(let n=-1;n<16;n++)line(n*90-off,592,n*90-off+46,592,'rgba(245,241,227,.28)',4)}
function ant(cx){return[cx+12,384]}
function pipe(pts,p,col,o={}){const a=o.a??1;if(o.dim){path(pts,p,col,2.5,{a:a*.5,dash:[4,10]});return}path(pts,p,col,18,{a:a*.22});path(pts,p,col,3,{a,glow:col,dash:o.flow?[12,8]:null,off:o.flow?-o.flow*60:0})}
function banner(s,col,a,y=250,size=32){if(a<=0)return;const w=tw(s,size,900)+90;rr(640-w/2,y-42,w,84,42,{fill:'rgba(6,12,24,.94)',stroke:col,lw:3,a,glow:col,blur:26});txt(s,640,y+1,size,col,{w:900,a})}
function arrow(x1,y1,x2,y2,col,o={}){const a=o.a??1,an=Math.atan2(y2-y1,x2-x1),h=o.h||12;line(x1,y1,x2,y2,col,o.lw||3,{a,glow:o.glow?col:null,dash:o.dash,off:o.off});line(x2,y2,x2-Math.cos(an-.45)*h,y2-Math.sin(an-.45)*h,col,o.lw||3,{a});line(x2,y2,x2-Math.cos(an+.45)*h,y2-Math.sin(an+.45)*h,col,o.lw||3,{a})}
function ring(px,py,r,col,a,lw=3){if(a>0)circ(px,py,r,col,{stroke:1,lw,a,glow:col})}
function meter(px,py,label,v,on){for(let i=0;i<4;i++){const h=8+i*7,lit=v>i/4+.02;rr(px+i*9,py-h,6,h,2,{fill:lit?(on?GREEN:DIM):'#253044'})}txt(label,px+16,py+14,14,on?GREEN:DIM,{w:900})}
function zz(px,py,u,a=1){for(let i=0;i<3;i++){const p=((u*.4)+i/3)%1;txt('z',px+p*46,py-p*70,20+p*18,DIM,{a:(1-p)*a,w:900})}}
function title(main,sub,a,o={}){txt(o.k||'',640,o.y?o.y-78:162,24,o.kc||GOLD,{w:700,a,glow:o.kc||GOLD});txt(main,640,o.y||240,o.size||72,INK,{w:900,a,glow:BLUE,blur:30});txt(sub,640,(o.y||240)+70,26,GOLD2,{w:700,a})}
function endcard(u,t,main,sub){const g=x.createRadialGradient(640,330,40,640,330,720);g.addColorStop(0,'#0f2140');g.addColorStop(1,'#04070f');x.fillStyle=g;x.fillRect(0,0,W,H);for(let i=0;i<60;i++)circ(rnd(i)*W,rnd(i+50)*H,rnd(i+7)*1.5+.4,'#dfe8ff',{a:(.3+.6*Math.abs(Math.sin(t+i)))*.7});txt(main,640,300,56,INK,{w:900,a:seg(u,.4,1.4),glow:BLUE,blur:26});txt(sub,640,376,26,GOLD2,{w:700,a:seg(u,1.2,2.2)});txt('TTJ',640,640,22,GOLD,{w:900,a:seg(u,2,3)})}
// ---------- shared pictograms (added for later films) ----------
function person(px,py,label,col,a=1){circ(px,py-34,18,col,{stroke:1,lw:3,a,glow:col});x.save();x.globalAlpha*=a;x.strokeStyle=col;x.lineWidth=3;x.shadowColor=col;x.shadowBlur=10;x.beginPath();x.arc(px,py+26,34,Math.PI*1.12,Math.PI*1.88);x.stroke();x.restore();if(label)txt(label,px,py+44,18,INK,{w:900,a})}
function coins(px,py,n,col,a=1){for(let i=0;i<n;i++){x.save();x.globalAlpha*=a;x.fillStyle='rgba(8,16,30,.95)';x.strokeStyle=col;x.lineWidth=2.5;x.shadowColor=col;x.shadowBlur=8;x.beginPath();x.ellipse(px,py-i*9,24,9,0,0,7);x.fill();x.stroke();x.restore()}}
function bank(px,py,label,col,a=1){x.save();x.globalAlpha*=a;x.strokeStyle=col;x.lineWidth=3;x.shadowColor=col;x.shadowBlur=10;x.beginPath();x.moveTo(px-64,py-30);x.lineTo(px,py-66);x.lineTo(px+64,py-30);x.closePath();x.stroke();x.strokeRect(px-60,py+30,120,12);for(let i=0;i<4;i++)x.strokeRect(px-48+i*30,py-24,10,50);x.restore();if(label)txt(label,px,py+64,18,INK,{w:900,a})}
function axes(x0,y0,w,h,xl,yl,a=1){line(x0,y0,x0,y0-h,DIM,2,{a});line(x0,y0,x0+w,y0,DIM,2,{a});if(xl)txt(xl,x0+w+8,y0-14,15,DIM,{al:'right',w:700,a});if(yl)txt(yl,x0-8,y0-h-16,15,DIM,{al:'left',w:700,a})}
function curve(fn,x0,x1,col,a=1,lw=4,n=60){x.save();x.globalAlpha*=a;x.strokeStyle=col;x.lineWidth=lw;x.shadowColor=col;x.shadowBlur=12;x.lineJoin='round';x.beginPath();for(let i=0;i<=n;i++){const px=x0+(x1-x0)*i/n,py=fn(px);i?x.lineTo(px,py):x.moveTo(px,py)}x.stroke();x.restore()}
function card(px,py,w,h,col,a=1,glow=1){rr(px,py,w,h,16,{fill:'rgba(8,16,30,.94)',stroke:col,lw:3,a,glow:glow?col:null,blur:14})}
function big(s,px,py,size,col,a=1){txt(s,px,py,size,col,{w:900,a,glow:col,blur:20})}
// ---------- motherboard (PC films) ----------
const MB={sock:[560,190,130,130],mem:[730,160,120,210],m2:[540,360,190,30],pcie:[470,430,330,26],p24:[862,220,22,110],p8:[470,126,90,22],io:[436,150,26,180],chip:[760,470,70,70]};
const MBN={sock:'CPUソケット',mem:'メモリスロット',m2:'M.2 スロット',pcie:'拡張スロット',p24:'電源 24ピン',p8:'CPU用電源',io:'背面の端子',chip:'チップセット'};
function mobo(t,hl,o={}){const a0=o.a??1;rr(430,110,460,480,10,{fill:'#0d2622',stroke:GREEN,lw:3,a:a0});for(let i=0;i<9;i++)line(450+i*50,120,450+i*50,580,'rgba(143,211,166,.08)',1,{a:a0});
  for(const k in MB){const r=MB[k],on=hl===k||hl==='all',a=a0*(!hl||on?1:.4),c=on?GOLD:'#8793a8',f=o.fill&&o.fill[k];
    if(k==='mem'){for(let i=0;i<4;i++){rr(r[0]+i*30,r[1],18,r[3],3,{fill:f&&i%2===1?TEAL:'rgba(8,16,30,.95)',stroke:on?GOLD:'#8793a8',lw:2.5,a,glow:on?GOLD:null})}}
    else rr(r[0],r[1],r[2],r[3],k==='sock'?8:4,{fill:f?f:'rgba(8,16,30,.95)',stroke:c,lw:on?3.5:2.5,a,glow:on?GOLD:null});
    if(k==='sock'&&!f)for(let i=0;i<6;i++)for(let j=0;j<6;j++)circ(r[0]+20+i*18,r[1]+20+j*18,2,'#8793a8',{a:a*.7})}}
function mlabel(k,sub,px,py,a=1){pill(MBN[k]+(sub?'：'+sub:''),px,py,GOLD,{a,size:18})}
function G4(u,C,foot,fc){C.forEach((c,i)=>{const a=out(seg(u,.6+i*2,1.3+i*2)),px=100+(i%2)*560,py=150+Math.floor(i/2)*190;card(px,py,520,160,c[2],a);txt(c[0],px+36,py+60,26,c[2],{al:'left',w:900,a});txt(c[1],px+36,py+110,17,INK,{al:'left',w:700,a})});if(foot)txt(foot,640,600,24,INK,{w:900,a:seg(u,9,9.8),glow:fc||GOLD})}
function R3(u,C,foot,fc,o={}){const st=o.step||2.6,n=C.length,hh=n>3?104:116,gp=n>3?122:140,y0=n>3?110:130;C.forEach((c,i)=>{const a=out(seg(u,.6+i*st,1.4+i*st));card(160,y0+i*gp,960,hh,c[2],a,0);txt(c[0],200,y0+hh*.36+i*gp,n>3?23:26,c[2],{al:'left',w:900,a});txt(c[1],200,y0+hh*.72+i*gp,n>3?16:18,INK,{al:'left',w:700,a})});if(foot)txt(foot,640,n>3?630:600,24,INK,{w:900,a:seg(u,.6+n*st,1.4+n*st),glow:fc||GOLD})}
function S4(u,S,foot,fc){S.forEach((s,i)=>{const a=out(seg(u,.6+i*2,1.3+i*2)),px=70+i*295;card(px,200,265,260,s[3],a);txt(String(i+1),px+34,240,26,s[3],{w:900,a});txt(s[0],px+132,310,25,INK,{w:900,a});txt(s[1],px+132,370,16,s[3],{w:700,a});txt(s[2]||'',px+132,396,16,s[3],{w:700,a});if(i<3)arrow(px+268,330,px+292,330,DIM,{a,lw:4})});if(foot)txt(foot,640,560,22,INK,{w:900,a:seg(u,9.4,10.2),glow:fc||GOLD})}
