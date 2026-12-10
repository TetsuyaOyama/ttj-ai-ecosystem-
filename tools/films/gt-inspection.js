const TAGI=['OUTAGE AND INSPECTION',GOLD],HOT='#ff8a5c',GI_STEEL='#39445c',GI_EDGE='#c9d3e6';
const lerp=(a,b,k)=>a+(b-a)*k;
function gi_note(s,a=1){txt(s||'図は説明用のイメージ',1244,700,14,DIM,{al:'right',w:700,a})}
function casing(open,a=1){const k=open;rr(260,360,760,150,20,{fill:'rgba(8,16,30,.95)',stroke:'#c9d3e6',lw:3,a});rr(260,200-k*130,760,150,20,{fill:'rgba(8,16,30,.95)',stroke:'#c9d3e6',lw:3,a});line(300,355,980,355,'#8793a8',16,{a});for(let i=0;i<14;i++){const px=320+i*48;line(px,355-50,px,355+50,i<8?'#6c9cff':GOLD,5,{a:a*(k>.3?1:.25)})}}

// ---------- この作品だけで使う部品 ----------
// 針金：左半分は固定、右半分を th（ラジアン）だけ持ち上げる。snap>0 で、折れた右半分が落ちる
function gi_wire(hx,hy,L,th,col,a,snap){x.save();x.globalAlpha*=a;x.lineCap='round';x.lineJoin='round';x.strokeStyle=col;x.lineWidth=20;x.shadowColor=col;x.shadowBlur=8;
  if(snap<=0){x.beginPath();x.moveTo(hx-L,hy);x.lineTo(hx,hy);x.lineTo(hx+Math.cos(th)*L,hy-Math.sin(th)*L);x.stroke()}
  else{x.beginPath();x.moveTo(hx-L,hy);x.lineTo(hx,hy);x.stroke();const fk=ease(seg(snap,.25,.9)),ox=hx+30+snap*60,oy=Math.min(hy+snap*snap*420,hy+105),r=th-(th+.04)*fk;x.beginPath();x.moveTo(ox,oy);x.lineTo(ox+Math.cos(r)*L,oy-Math.sin(r)*L);x.stroke()}
  x.restore()}
function gi_crack(px,py,k,s=1,a=1){if(k<=0)return;const P=[[0,8],[-3,2],[3,-2],[-2,-6],[2,-11]].map(p=>[px+p[0]*s,py+p[1]*s]);path(P,k,RED,3,{glow:RED,a})}
// 翼（先がすぼまる板）。l / r：左右がやせた量、heat：熱さ、peel：膜のはがれ 0..1.1
function gi_blade(cx,base,len,l,r,heat,peel,a,o={}){const P=[[cx-44+l,base],[cx-35+l,base-len*.5],[cx-29+l,base-len],[cx+29-r,base-len],[cx+35-r,base-len*.5],[cx+44-r,base],[cx-44+l,base]];
  x.save();x.globalAlpha*=a;x.beginPath();P.forEach((p,i)=>i?x.lineTo(p[0],p[1]):x.moveTo(p[0],p[1]));x.closePath();if(heat>.3){x.shadowColor=HOT;x.shadowBlur=22*heat}x.fillStyle=o.col||mix('#4a5875','#ff9a5c',clamp(heat*1.25));x.fill();x.restore();
  if(o.nocoat)return;const N=40;for(let i=0;i<N;i++){const q0=along(P,i/N),q1=along(P,(i+1)/N),th=rnd(i+3)*.8;
    if(peel<=th)line(q0[0],q0[1],q1[0],q1[1],TEAL,4,{a});
    else{const k=clamp((peel-th)/.25);if(k<1){const mx=(q0[0]+q1[0])/2,my=(q0[1]+q1[1])/2,fx=mx+k*70,fy=my-k*40+k*k*90;line(fx,fy,fx+8,fy+5,TEAL,4,{a:a*(1-k)})}}}}
// 瓶
function gi_jarBox(px,py,w,h,a=1,hot=0){rr(px,py,w,h,14,{fill:'rgba(8,16,30,.78)',stroke:hot?RED:GI_EDGE,lw:3,a,glow:hot?RED:null,blur:20})}
function gi_layer(px,py,w,h,k0,k1,col,a=1,peb=0){const hh=h*(k1-k0);if(hh<=.5)return;const y1=py+h-h*k1,yb=py+h-h*k0;x.save();x.beginPath();x.roundRect(px+2,py+2,w-4,h-4,12);x.clip();x.globalAlpha*=a;x.fillStyle=col;x.fillRect(px+2,y1,w-4,hh+3);
  if(peb){for(let r=0;;r++){const yy=yb-10-r*17;if(yy<y1+3)break;for(let xx=px+17+(r%2)*11;xx<px+w-9;xx+=22){x.beginPath();x.arc(xx,yy,9,0,7);x.fillStyle=RED;x.fill();x.strokeStyle='rgba(0,0,0,.4)';x.lineWidth=1.5;x.stroke()}}}
  else{for(let i=0;i<Math.min(90,hh/2.5);i++)circ(px+8+rnd(i+1)*(w-16),y1+rnd(i+9)*hh,1.6,'#fff3c4',{a:.5})}
  x.restore()}
function gi_grains(cx,ytop,ysurf,t,n,a=1,sp=1.1){for(let i=0;i<n;i++){const p=((t*sp)+rnd(i+31))%1;circ(cx+(rnd(i+5)-.5)*34,ytop+(ysurf-ytop)*p,2.6,'#e9c24f',{a:a*(1-p*.3)})}}
function gi_rotor(px,py,ang,col,a=1,r=38){circ(px,py,r,'rgba(8,16,30,.95)',{a});circ(px,py,r,col,{stroke:1,lw:3,a});for(let i=0;i<6;i++){const q=ang+i*Math.PI/3;line(px+Math.cos(q)*r*.24,py+Math.sin(q)*r*.24,px+Math.cos(q)*r*.84,py+Math.sin(q)*r*.84,col,4,{a})}circ(px,py,r*.16,col,{a})}
// 断面図（3 つの点検）
const GI_CY=450,GI_PROF=[[210,98],[540,58],[700,66],[960,108]];
function gi_rad(px){for(let i=0;i<GI_PROF.length-1;i++)if(px<=GI_PROF[i+1][0]){const f=clamp((px-GI_PROF[i][0])/(GI_PROF[i+1][0]-GI_PROF[i][0]));return GI_PROF[i][1]+(GI_PROF[i+1][1]-GI_PROF[i][1])*f}return GI_PROF[3][1]}
function gi_mc(t,o){const l0=o.lit[0],l1=o.lit[1],A_=px=>.3+.7*clamp(1-Math.max(l0-px,px-l1,0)/30),lf=o.lift,ho=o.hoist||0,cy=GI_CY,hy=-34*ho;
  rr(l0-12,cy-170,l1-l0+24,340,18,{fill:'rgba(217,184,74,.09)',stroke:GOLD,lw:3,dash:[10,8],glow:GOLD,blur:16});
  rr(70,cy-58,120,116,12,{fill:'rgba(8,16,30,.95)',stroke:GREEN,lw:3,a:A_(130)*.8});
  line(190,cy+hy,950,cy+hy,'#8793a8',14,{a:.9});for(let i=0;i<22;i++){const px=200+((i*36+t*50)%740);line(px,cy+hy-6,px+8,cy+hy+6,'#3c4658',3)}
  for(let px=240;px<=520;px+=28){const r=gi_rad(px)-6;line(px,cy-r+hy,px,cy+r+hy,'#6c7a92',3,{a:A_(px)})}
  for(let px=740;px<=930;px+=38){const r=gi_rad(px)-6;line(px,cy-r+hy,px,cy+r+hy,GOLD,4,{a:A_(px)*.85})}
  const pl=(a,b,off,dy)=>{x.save();x.strokeStyle=GI_EDGE;x.lineWidth=3;x.globalAlpha=.85;x.beginPath();for(let px=a;px<=b;px+=10){const yy=cy+dy*gi_rad(px)+(dy<0?off:0);px===a?x.moveTo(px,yy):x.lineTo(px,yy)}x.stroke();x.restore()};
  pl(210,960,0,1);
  const oa=-lf.all*80,ob=-Math.max(lf.tb*46,lf.all*80);pl(210,540,oa,-1);pl(540,700,oa,-1);pl(700,960,ob,-1);
  for(const s of[-1,1]){const yy=cy+s*92+(s<0?-lf.c*18+oa:lf.c*18);x.save();x.translate(620,yy);x.rotate(s*-.22);rr(-62,-24,124,48,22,{fill:'rgba(8,16,30,.95)',stroke:RED,lw:3,a:A_(620)});x.restore()}
  const ca=seg(lf.all,0,.3);if(ca>0){rr(250,205,660,14,4,{fill:GOLD,a:ca});for(const cx2 of[300,860])line(cx2,219,cx2,cy+hy-8,GOLD,3,{a:ca})}}
// 針の先のカメラ画面・翼の断面
function gi_foilPath(cx,cy,w,h){x.beginPath();x.moveTo(cx-w/2,cy);x.quadraticCurveTo(cx-w*.1,cy-h*.62,cx+w/2,cy-h*.1);x.quadraticCurveTo(cx+w*.05,cy+h*.45,cx-w/2,cy);x.closePath()}
function gi_spark(px,py,t,a){if(a<=0)return;for(let i=0;i<7;i++){const an=i*.9+Math.floor(t*14)*1.7,r=10+14*((t*7+i*.37)%1);line(px+Math.cos(an)*4,py+Math.sin(an)*4,px+Math.cos(an)*r,py+Math.sin(an)*r,'#fff3c4',3,{a:a*.9,glow:GOLD})}circ(px,py,5,'#fff',{a,glow:GOLD})}
function gi_tok(px,py,col,a=1,k=1){rr(px-18*k,py-24*k,36*k,48*k,7*k,{fill:'rgba(8,16,30,.96)',stroke:col,lw:3,a,glow:col,blur:12});for(let i=0;i<3;i++)line(px-8*k+i*8*k,py-14*k,px-8*k+i*8*k,py+14*k,col,3,{a:a*.8})}
function gi_pylon(px,py,col,a=1){line(px,py-52,px-26,py+42,col,3,{a});line(px,py-52,px+26,py+42,col,3,{a});line(px-34,py-34,px+34,py-34,col,3,{a});line(px-20,py-4,px+20,py-4,col,3,{a});line(px-26,py+42,px+26,py+42,col,3,{a})}
function gi_crane(px,py,col,a=1){line(px-30,py+44,px-30,py-52,col,4,{a});line(px-30,py-52,px+52,py-52,col,4,{a});line(px+38,py-52,px+38,py-6,col,2.5,{a});circ(px+38,py,6,col,{stroke:1,lw:3,a});line(px-48,py+44,px-12,py+44,col,4,{a})}
function gi_scaf(px,py,col,a=1){rr(px-40,py-46,80,92,4,{stroke:col,lw:3,a});for(let i=1;i<3;i++)line(px-40+i*26.7,py-46,px-40+i*26.7,py+46,col,2.5,{a});for(let j=1;j<4;j++)line(px-40,py-46+j*23,px+40,py-46+j*23,col,2.5,{a})}
function gi_trace(fn,x0,w,k,mid,half,a=1){x.save();x.lineWidth=3.5;x.lineCap='round';x.globalAlpha*=a;const N=120,n=Math.floor(N*k);let px0=x0,py0=fn(0);for(let i=1;i<=n;i++){const s=i/N,px=x0+w*s,py=fn(s),out_=Math.abs(py-mid)>half||Math.abs(py0-mid)>half;x.strokeStyle=out_?RED:TEAL;x.shadowColor=out_?RED:TEAL;x.shadowBlur=8;x.beginPath();x.moveTo(px0,py0);x.lineTo(px,py);x.stroke();px0=px;py0=py}x.restore();return[px0,py0]}

// 1 題
scene(6,'',TAGI,(u,d,t)=>{bgPlant(t);const a=seg(u,.5,1.5);casing(ease(seg(u,2,5)),a*.7);title('ガスタービンの定期点検','止めて、開けて、確かめる',a,{y:600,size:68})},'cool');
cap(1,5.6,'ガスタービンは、決まった時期に止めて、開けて、中を確かめる。');ev(.6,'ding');ev(2,'whoosh');

// 2 入口：針金
scene(9,'入口 ＝ 針金を曲げ伸ばしする',TAGI,(u,d,t)=>{bgPlant(t);
  const a0=seg(u,.3,1),th0=1.05,bend=out(seg(u,1.2,2.2))*th0,phc=Math.max(0,Math.min(u,6.6)-2.2)/.9;
  const thR=u<2.2?bend:th0*(.5+.5*Math.cos(6.2832*phc)),snap=seg(u,6.6,7.6),crack=seg(u,3.6,6.4);
  gi_wire(330,400,210,bend,GI_EDGE,a0,0);gi_wire(950,400,210,thR,GI_EDGE,a0,snap);
  gi_crack(950,400,crack,1.9,a0);
  // 同じ時間を刻む時計
  circ(640,400,60,'rgba(8,16,30,.95)',{a:a0});circ(640,400,60,DIM,{stroke:1,lw:3,a:a0});const an=-1.5708+6.2832*seg(u,1.2,7.6);line(640,400,640+Math.cos(an)*46,400+Math.sin(an)*46,GOLD,4,{a:a0,glow:GOLD});circ(640,400,5,GOLD,{a:a0});
  txt('同じだけ時間がたつ',640,486,22,DIM,{w:700,a:a0});
  txt('曲げたまま置く',330,585,32,INK,{w:900,a:seg(u,.6,1.2)});txt('曲げ伸ばしをくり返す',950,585,32,INK,{w:900,a:seg(u,.6,1.2)});
  const e=seg(u,7.3,8);txt('折れない',330,650,46,GREEN,{w:900,a:e,glow:GREEN,blur:14});txt('折れた',950,650,46,RED,{w:900,a:e,glow:RED,blur:14});
  txt('針金のたとえ',1244,700,14,DIM,{al:'right',w:700,a:.8})},'warm');
cap(.5,5.4,'針金は、曲げたまま置いても折れない。');cap(5.6,8.8,'曲げ伸ばしをくり返すと、やがて折れる。高温の部品でも、似たことが起きる。');ev(1.2,'tick');ev(3.1,'tick');ev(4.0,'tick');ev(4.9,'tick');ev(5.8,'tick');ev(6.6,'thud');ev(7.4,'no');

// 3 翼のいたみ
scene(13,'高温の翼は、使うほど傷む',TAGI,(u,d,t)=>{bgPlant(t);
  const a0=seg(u,.3,1),cx=620,base=600,L0=280;
  const hc=.5+.4*Math.cos(6.2832*(u-3.6)/1.05),w=seg(u,3.5,3.9)*(1-seg(u,5.5,5.9)),hot=.62*seg(u,.6,1.6)*(1-w)+hc*w;
  const stretch=ease(seg(u,1.5,3.3)),len=L0+30*stretch*(.55+.45*clamp(hot/.9)),crackK=seg(u,4.2,5.6),thin=seg(u,5.7,7.3),peel=seg(u,7.5,9.1)*1.1,brk=seg(u,9.9,11.9);
  for(let i=0;i<70;i++){const px=360+((t*170+rnd(i)*900)%900),py=300+rnd(i+5)*290;line(px-14,py,px,py,HOT,3,{a:.5*a0,glow:HOT,blur:8})}
  txt('高温のガス',430,262,20,HOT,{w:900,a:a0});arrow(370,296,480,296,HOT,{a:a0,lw:4});
  rr(540,600,700,36,8,{fill:'#2c3850',a:a0});
  for(let j=0;j<3;j++){const bxj=790+130*j,ht=9.9+2*((bxj-cx)/520),tilt=ease(seg(u,ht,ht+.45))*(.28+.08*j),hit=seg(u,ht,ht+.3);
    x.save();x.translate(bxj,base);x.rotate(tilt);x.translate(-bxj,-base);gi_blade(bxj,base,250,0,0,.4,0,.6*a0,{col:mix(mix(GI_STEEL,HOT,.4),RED,.8*hit),nocoat:1});x.restore()}
  const da=seg(u,1.4,2)*(1-seg(u,5.4,5.8));line(cx-60,base-L0,cx+60,base-L0,DIM,2,{dash:[6,6],a:da});txt('もとの高さ',cx+66,base-L0,15,DIM,{al:'left',w:700,a:da});
  if(brk<=0){gi_blade(cx,base,len,12*thin,4*thin,hot,peel,a0);gi_crack(cx-36,base-14,crackK,2.6,a0)}
  else{const p=brk,px=cx+520*p,py=base-len*.5-110*Math.sin(Math.PI*p);x.save();x.translate(px,py);x.rotate(p*5.5);x.translate(-cx,-(base-len*.5));gi_blade(cx,base,len,12,4,hot,peel,1-seg(p,.88,1));x.restore();rr(cx-30,base-14,60,14,3,{fill:GI_STEEL});gi_crack(cx-36,base-14,1,2.6)}
  if(u>5.7&&u<7.6)for(let i=0;i<14;i++){const p=((u-5.7)*.9+rnd(i+40))%1,sy=base-60-rnd(i+2)*len*.8;circ(cx-40+p*90,sy+p*p*70,3.6,'#aab6cc',{a:(1-p)*.9*seg(u,5.7,6)})}
  txt('青い線は、表面を守る膜',80,672,16,TEAL,{al:'left',w:700,a:seg(u,.8,1.4)});
  [[1.3,3.5,'伸びる','高温で、引っぱられる',RED],[3.6,5.6,'疲れる','温めて冷やすたびに、ひびの芽',GOLD],[5.7,7.4,'やせる','熱いガスに、表面を削られる',TEAL],[7.5,9.3,'はがれる','表面を守る膜が、失われていく',BLUE],[9.9,12.9,'折れたら…','後ろの段まで、まきこむ',RED]].forEach(L=>{const a=win(u,L[0],L[1],.3);if(a>0){txt(L[2],230,440,L[2].length>4?52:60,L[4],{w:900,a,glow:L[4],blur:16});txt(L[3],230,500,19,INK,{w:700,a})}});
  txt('壊れてから直すのでは、遅すぎる',690,672,30,RED,{w:900,a:seg(u,11.7,12.4),glow:RED,blur:12});
  gi_note('伸び・やせは、わかりやすく大きく描いた絵')},'tense');
cap(.5,5.4,'翼は高温のガスの中で、じわじわ伸び、起動のたびに疲れる。');cap(5.6,9.4,'表面は削られ、守る膜も、少しずつはがれていく。');cap(9.7,12.8,'回っている最中に翼が折れれば、後ろの段まで壊す。');ev(1.6,'tick');ev(3.7,'tick');ev(4.8,'tick');ev(5.8,'tick');ev(7.6,'tick');ev(9.9,'alarm');ev(10.6,'thud');ev(11.1,'thud');ev(11.6,'thud');

// 4 数え方
scene(12,'数え方 ＝ 運転の時間 ＋ 起動の回数',TAGI,(u,d,t)=>{bgPlant(t);
  const a0=seg(u,.3,1),jx=330,jy=200,jw=190,jh=420,hrs=ease(seg(u,1.2,4.4)),sand=hrs*.25,pk=seg(u,4.9,8.2),peb=pk*.125;
  gi_jarBox(jx,jy,jw,jh,a0);gi_layer(jx,jy,jw,jh,0,sand,'#c79b2a',a0);if(peb>0)gi_layer(jx,jy,jw,jh,.25,.25+peb,'#7a2f2c',a0,1);
  if(u>1.2&&u<4.6)gi_grains(jx+jw/2,175,jy+jh-jh*sand,t,14,seg(u,1.2,1.6)*(1-seg(u,4.2,4.6)));
  for(let i=0;i<10;i++){const ts=4.9+i*.33,p=(u-ts)/.35;if(p>0&&p<1){const sy=jy+jh-jh*(.25+peb);circ(jx+jw/2+(i%3-1)*30,175+(sy-175)*p*p,10,RED,{a:.95,glow:RED,blur:8})}}
  line(jx-24,jy,jx+jw+24,jy,RED,3,{dash:[8,6],a:a0});txt('点検の目安',jx-34,jy-2,22,RED,{al:'right',w:900,a:a0});txt('24,000 時間',jx-34,jy+27,22,RED,{al:'right',w:900,a:a0});
  const lvl=jy+jh-jh*.375,fa=seg(u,8.8,9.4);line(jx+jw-4,lvl,jx+jw+36,lvl,GOLD2,3,{a:fa});arrow(jx+jw+24,lvl-6,jx+jw+24,jy+8,TEAL,{a:fa,lw:3});arrow(jx+jw+24,jy+8,jx+jw+24,lvl-6,TEAL,{a:fa,lw:3});txt('残り',jx+jw+34,(lvl+jy)/2,20,TEAL,{al:'left',w:900,a:fa});
  const X0=640,XR=1200;
  txt('運転の時間',X0,290,28,GOLD,{al:'left',w:900,a:seg(u,1,1.6)});txt(Math.round(6000*hrs).toLocaleString()+' 時間',XR,290,46,GOLD,{al:'right',w:900,a:seg(u,1,1.6)});
  txt('起動の回数',X0,385,28,RED,{al:'left',w:900,a:seg(u,4.6,5.2)});txt(Math.round(300*pk)+' 回',XR,385,46,RED,{al:'right',w:900,a:seg(u,4.6,5.2)});
  txt('1 回 ＝ 10 時間ぶん',X0,440,22,RED,{al:'left',w:700,a:seg(u,5.2,5.8)});txt('＋ '+Math.round(3000*pk).toLocaleString()+' 時間',XR,440,34,RED,{al:'right',w:900,a:seg(u,5.2,5.8)});
  line(X0,490,XR,490,DIM,2,{a:seg(u,8.4,9)});
  txt('等価運転時間',X0,545,30,GOLD2,{al:'left',w:900,a:seg(u,8.6,9.2)});txt('9,000 時間',XR,545,50,GOLD2,{al:'right',w:900,a:seg(u,8.6,9.2),glow:GOLD,blur:14});
  txt('残り  24,000 − 9,000 ＝ 15,000 時間',X0,615,26,TEAL,{al:'left',w:900,a:seg(u,9.6,10.2)});
  txt('数字はすべて架空の例',1244,700,14,DIM,{al:'right',w:700,a:.9})},'road');
cap(.5,5,'運転した時間は、砂のように、瓶にたまっていく。');cap(5.2,9,'起動は1回ごとに、小石がひとつ。運転の時間に換算して、足す。');cap(9.2,11.8,'この合計が、等価運転時間。目安までの残りを、これで数える。');ev(1.2,'up');for(let i=0;i<5;i++)ev(5.1+i*.66,'tick');ev(8.8,'ok');ev(9.6,'ding');

// 5 へえ：同じ時間でも、先に点検が来る
const GI5={PER:1.4,S0:2,DL:.09,FALL:.5};
function gi_rawB(u){let p=0;for(let i=0;i<9;i++)p+=GI5.DL*ease(seg(u,GI5.S0+GI5.PER*i+GI5.FALL-.1,GI5.S0+GI5.PER*i+GI5.FALL+.2));return Math.max(0,.06*(u-1))+p}
let GI5T=null;function gi_ovT(){if(GI5T===null){GI5T=99;for(let s=0;s<14;s+=.02)if(gi_rawB(s)>=1){GI5T=s;break}}return GI5T}
scene(12,'同じ時間でも、先に点検が来る',TAGI,(u,d,t)=>{bgPlant(t);
  const a0=seg(u,.3,1),jy=240,jh=350,jw=170,ax=250,bx=860,{PER,S0,DL,FALL}=GI5,sandL=Math.max(0,.06*(u-1)),raw=gi_rawB(u),oT=gi_ovT(),ov=u>=oT;
  let angB=0;for(let s=0;s<Math.min(u,oT);s+=.05){const c=((s-S0)%PER+PER)%PER/PER;angB+=(s<S0?0:(c<.75?14*Math.sin(Math.PI*c/.75):0))*.05}
  gi_rotor(ax+jw/2,200,t*7,GOLD,a0);gi_rotor(bx+jw/2,200,angB,ov?RED:GOLD,a0);
  gi_jarBox(ax,jy,jw,jh,a0);gi_jarBox(bx,jy,jw,jh,a0,ov);
  gi_layer(ax,jy,jw,jh,0,Math.min(1,sandL),'#c79b2a',a0);
  const sB=Math.min(1,sandL),pB=Math.min(1,raw)-sB;gi_layer(bx,jy,jw,jh,0,sB,'#c79b2a',a0);if(pB>0)gi_layer(bx,jy,jw,jh,sB,sB+pB,'#7a2f2c',a0,1);
  if(u>1){gi_grains(ax+jw/2,242,jy+jh-jh*sandL,t,8,a0*seg(u,1,1.5));if(!ov)gi_grains(bx+jw/2,242,jy+jh-jh*Math.min(1,raw),t,8,a0*seg(u,1,1.5))}
  for(let i=0;i<9;i++){const ts=S0+PER*i,p=(u-ts)/FALL;if(p>0&&p<1&&!ov){const sy=jy+jh-jh*Math.min(1,sandL+DL*i+DL*.5);circ(bx+jw/2+(i%3-1)*26,240+(sy-240)*p*p,11,RED,{glow:RED,blur:8})}}
  if(ov){const k=seg(u,oT,oT+.9);ring(bx+jw/2,jy,30+k*110,RED,(1-k)*.9,4);for(let i=0;i<10;i++){const p=((u-oT)*.9+rnd(i)*.5)%1,sd=i%2?1:-1;circ(bx+jw/2+sd*(jw/2+6+p*40),jy-8+p*p*150,3,i%3?'#e9c24f':RED,{a:(1-p)*seg(u,oT,oT+.3)})}}
  for(const px of[ax,bx])line(px-16,jy,px+jw+16,jy,RED,3,{dash:[8,6],a:a0});txt('点検の目安',ax-24,jy,20,RED,{al:'right',w:900,a:a0});txt('点検の目安',bx-24,jy,20,RED,{al:'right',w:900,a:a0});
  txt('ずっと回しつづける',ax+jw/2,626,25,INK,{w:900,a:a0});txt('毎日、起動と停止',bx+jw/2,626,25,INK,{w:900,a:a0});
  txt('運転した時間は、同じ',640,350,27,INK,{w:900,a:seg(u,.6,1.2)});circ(640,450,60,'rgba(8,16,30,.95)',{a:a0});circ(640,450,60,DIM,{stroke:1,lw:3,a:a0});const an=-1.5708+t*1.2;line(640,450,640+Math.cos(an)*46,450+Math.sin(an)*46,GOLD,4,{a:a0,glow:GOLD});circ(640,450,5,GOLD,{a:a0});
  rr(552,540,16,16,3,{fill:GOLD,a:a0});txt('運転した時間',576,548,19,GOLD,{al:'left',w:900,a:a0});rr(552,576,16,16,8,{fill:RED,a:a0});txt('起動 1 回ぶん',576,584,19,RED,{al:'left',w:900,a:a0});
  pill('先に、点検が来る',bx+jw/2,672,RED,{a:seg(u,oT+.3,oT+.9),size:22});pill('まだ、余裕がある',ax+jw/2,672,GREEN,{a:seg(u,oT+1.2,oT+1.8),size:22});
  gi_note()},'bright');
cap(.5,5.6,'運転した時間は、どちらも同じ。片方は、毎日、起動と停止をくり返す。');cap(5.8,11.6,'起動のたびに小石がたまり、同じ時間でも、点検は先に来る。');ev(2,'start');for(let i=0;i<6;i++)ev(2.5+i*1.4,'tick');ev(9.7,'alarm');ev(10.3,'no');

// 6 3つの点検：見る範囲が広がる
scene(13,'3つの点検 ＝ だんだん深く',TAGI,(u,d,t)=>{bgPlant(t);
  const e1=ease(seg(u,1.3,2)),e2=ease(seg(u,4.8,5.5)),e3=ease(seg(u,8.6,9.3));let lit;
  if(u<4.8)lit=[210+330*e1,960-260*e1];else if(u<8.6)lit=[540,700+260*e2];else lit=[540-340*e3,960];
  gi_mc(t,{lit,lift:{c:ease(seg(u,2.2,3))*(1-ease(seg(u,4.2,4.8))),tb:ease(seg(u,5.6,6.6))*(1-ease(seg(u,8,8.5))),all:ease(seg(u,9.4,10.5))},hoist:ease(seg(u,10.5,11.8))});
  [['圧縮機',380],['燃焼器',620],['タービン',830]].forEach(L=>txt(L[0],L[1],592,22,DIM,{w:700,a:seg(u,.4,1)*.9}));
  [[1.5,4.6,'燃焼器の点検','燃焼器まわりを見る',RED],[5,8.5,'高温部品の点検','高温のガスにふれる翼や膜を見る',GOLD],[8.8,12.8,'主要な点検','軸受・圧縮機・ロータなど、機械ぜんたいを見る',GREEN]].forEach(L=>{const a=win(u,L[0],L[1],.3);if(a>0){txt(L[2],640,646,38,L[4],{w:900,a,glow:L[4],blur:14});txt(L[3],640,686,20,INK,{w:700,a})}});
  txt('名前はこの講座の整理。メーカーごとに違う',1244,700,14,DIM,{al:'right',w:700,a:seg(u,.8,1.4)})},'road');
cap(.5,4.6,'点検は、見る範囲で3つに分けて考える。まず、燃焼器まわり。');cap(4.8,8.6,'次は、高温のガスにふれる翼やコーティング。');cap(8.8,12.6,'最後は、軸ごと吊り出して、機械ぜんたいを分解して見る。');ev(2.2,'tick');ev(5.6,'tick');ev(9.4,'big');ev(10.6,'up');

// 7 壊さずに見る
scene(13,'壊さずに見る',TAGI,(u,d,t)=>{bgPlant(t);
  const a0=seg(u,.3,1),aA=a0*(1-.55*seg(u,6.6,7.2)),aB=seg(u,6.4,7.2);
  line(640,230,640,600,DIM,2,{dash:[4,8],a:.5*a0});
  // 左：分解せずに
  txt('分解せずに',250,200,28,TEAL,{w:900,a:aA});
  rr(70,330,520,230,24,{fill:'rgba(8,16,30,.95)',stroke:GI_EDGE,lw:3,a:aA});rr(130,321,40,18,4,{fill:'#0b1220',stroke:DIM,lw:2,a:aA});
  for(let i=0;i<12;i++)line(106+i*40,356,106+i*40,534,GOLD,6,{a:aA*.5});
  const PS=[[40,215],[150,215],[150,345],[290,430],[426,440]],k=ease(seg(u,1,4.4)),tp=along(PS,k);path(PS,k,GI_EDGE,6,{a:aA});circ(tp[0],tp[1],9,'#fff',{glow:'#fff',blur:24,a:aA});
  rr(410,180,190,110,10,{fill:'rgba(6,12,24,.95)',stroke:TEAL,lw:3,a:aA});rr(424,200,162,78,6,{fill:GI_STEEL,a:aA});for(let i=0;i<3;i++)line(450+i*50,200,450+i*50,278,'#6c7a92',10,{a:aA});
  const fk=seg(u,4.2,4.8);path([[498,212],[512,232],[504,248],[522,268]],fk,RED,3,{glow:RED,a:aA});ring(510,240,26,RED,seg(u,4.6,5.1)*aA);txt('ひび',560,222,18,RED,{w:900,a:seg(u,4.8,5.3)*aA});
  txt('細い管の先のカメラで、中をのぞく',330,606,21,INK,{w:700,a:aA*seg(u,.8,1.4)});
  // 右：分解した部品に
  txt('分解した部品に',940,200,28,TEAL,{w:900,a:aB});
  x.save();x.globalAlpha=aB;gi_foilPath(940,450,420,150);x.fillStyle=GI_STEEL;x.fill();x.strokeStyle=GI_EDGE;x.lineWidth=3;x.stroke();x.restore();
  const CK=[[930,420],[950,438],[942,455],[968,472]];path(CK,1,'#1a2230',2,{a:aB});
  const lk=seg(u,7.2,8.8),lf=1-seg(u,9.2,10.4);x.save();x.globalAlpha=aB;gi_foilPath(940,450,420,150);x.clip();x.fillStyle='rgba(92,195,199,'+(.5*lf)+')';x.fillRect(730,350,420*lk,200);x.restore();
  path(CK,1,TEAL,4,{glow:TEAL,a:aB*seg(u,8.4,9)});ring(950,446,44,RED,seg(u,10.4,10.9)*aB);txt('割れ',1060,420,22,RED,{w:900,a:seg(u,10.6,11.1)*aB});
  pill('浸透探傷',940,330,TEAL,{a:seg(u,7,7.6)*aB,size:22});
  txt('液で、表面の割れを浮かび上がらせる',940,606,21,INK,{w:700,a:aB});
  pill('傷みを、早く見つける',640,668,GOLD,{a:seg(u,11.2,11.8),size:21})},'cool');
cap(.5,6.4,'開けずに、細い管の先のカメラ（ボアスコープ）で、中をのぞく。');cap(6.7,12.5,'外した部品は、壊さずに調べる。割れは、液で浮かび上がる（浸透探傷）。');ev(1,'whoosh');ev(4.4,'alarm');ev(7.4,'whoosh');ev(10.4,'ok');ev(11.3,'tick');

// 8 部品の循環
function gi_stn(px,py,w,h,col,a){rr(px-w/2,py-h/2,w,h,16,{fill:'rgba(8,16,30,.9)',stroke:col,lw:2.5,a})}
scene(13,'部品の循環 ＝ 外して、直して、また使う',TAGI,(u,d,t)=>{bgPlant(t);
  const a0=seg(u,.3,1),T_=[200,330],I_=[560,330],R_=[560,530],S_=[960,330],K=1.4;
  const ar=(x1,y1,x2,y2)=>arrow(x1,y1,x2,y2,DIM,{lw:2.5,h:11,dash:[5,8],a:a0*.8});
  ar(312,330,472,330);ar(648,330,848,330);ar(540,392,540,476);ar(580,476,580,392);
  line(960,406,960,610,DIM,2.5,{dash:[5,8],a:a0*.8});line(960,610,200,610,DIM,2.5,{dash:[5,8],a:a0*.8});ar(200,610,200,408);ar(620,610,560,610);
  gi_stn(T_[0],T_[1],220,150,GOLD,a0);gi_stn(I_[0],I_[1],170,120,TEAL,a0);gi_stn(R_[0],R_[1],170,100,RED,a0);gi_stn(S_[0],S_[1],220,150,GREEN,a0);
  txt('タービン',T_[0],232,28,GOLD,{w:900,a:a0});txt('検査',I_[0],248,28,TEAL,{w:900,a:a0});txt('補修',455,530,28,RED,{al:'right',w:900,a:a0});txt('予備品の棚',S_[0],232,28,GREEN,{w:900,a:a0});
  txt('次の点検で、もう一度使う',580,644,22,DIM,{w:700,a:seg(u,.8,1.4)});
  if(u<1)gi_tok(T_[0],T_[1],GOLD,a0,K);else if(u<4.6)txt('空き',T_[0],T_[1],22,DIM,{w:700,a:a0});else{gi_rotor(T_[0],T_[1],t*8,GOLD,a0,44);ring(T_[0],T_[1],50+(u-4.6)*70,GREEN,clamp(1-(u-4.6)/.8)*.9)}
  if(u<.8)gi_tok(S_[0],S_[1],GREEN,a0,K);else if(u<8)txt('空き',S_[0],S_[1],22,DIM,{w:700,a:a0});
  const sp=ease(seg(u,.8,4.6));if(sp>0&&sp<1){const q=along([[S_[0],S_[1]],[S_[0],610],[T_[0],610],[T_[0],T_[1]]],sp);gi_tok(q[0],q[1],GREEN,a0,K)}
  if(u>=1){let ux=T_[0],uy=330;if(u<2.6)ux=T_[0]+360*ease(seg(u,1,2.6));else if(u<3)ux=560+Math.sin(u*60)*3;else if(u<4){ux=560;uy=330+200*ease(seg(u,3,4))}else if(u<5.2){ux=560;uy=530}else if(u<6){ux=560;uy=530-200*ease(seg(u,5.2,6))}else if(u<6.5){ux=560}else if(u<8)ux=560+400*ease(seg(u,6.5,8));else ux=960;
    const uc=u<2.6?GOLD:u<4.4?RED:u<6?TEAL:GREEN;gi_tok(ux,uy,uc,a0,K)}
  const fa=win(u,2.6,3.8,.2);if(fa>0){line(522,292,598,368,RED,8,{a:fa,glow:RED});line(598,292,522,368,RED,8,{a:fa,glow:RED});txt('不合格',745,262,28,RED,{w:900,a:fa});txt('補修か交換へ',745,292,20,RED,{w:700,a:fa})}
  gi_spark(640,530,t,win(u,4,5.2,.2));
  const pa=win(u,6,7.2,.2);if(pa>0){check(560,330,52,GREEN,pa);txt('合格',745,282,28,GREEN,{w:900,a:pa})}
  txt('部品の循環',690,440,40,GOLD,{al:'left',w:900,a:seg(u,9,9.8),glow:GOLD,blur:14});txt('費用と、止める時間を',690,484,22,INK,{al:'left',w:700,a:seg(u,9.6,10.4)});txt('左右する',690,512,22,INK,{al:'left',w:700,a:seg(u,9.6,10.4)});
  pill('補修した部品も、検査を通ってから使う',640,684,GREEN,{a:seg(u,6.6,7.2),size:22})},'road');
cap(.5,4.6,'外した部品は、捨てない。直しておいた予備の一式と入れかえる。');cap(4.8,9,'外した部品は、まず検査する。不合格なら、補修か交換に戻る。');cap(9.2,12.6,'直した部品は、検査を通って予備になる。この循環が、費用と停止の時間を左右する。');ev(1,'whoosh');ev(2.7,'no');ev(4,'thud');ev(4.6,'ok');ev(6,'ok');ev(8,'tick');ev(9,'ding');

// 9 止める前にそろえ、予備と入れかえる
scene(12,'止める前に、そろえておく',TAGI,(u,d,t)=>{bgPlant(t);
  const p1=win(u,.3,3.9,.4);
  if(p1>0){txt('止める前に、そろえておく',640,250,34,GOLD,{w:900,a:p1,glow:GOLD,blur:14});const XS=[280,500,720,940],NM=['部品','人','クレーン','足場'];
    XS.forEach((px,i)=>{const ta=.9+i*.7,a=out(seg(u,ta,ta+.5))*p1;if(a<=0)return;if(i===0){gi_tok(px-26,390,GOLD,a);gi_tok(px+26,390,GOLD,a)}else if(i===1)person(px,395,'',GOLD,a);else if(i===2)gi_crane(px,390,GOLD,a);else gi_scaf(px,390,GOLD,a);
      txt(NM[i],px,480,26,INK,{w:900,a});check(px+56,336,24,GREEN,seg(u,ta+.4,ta+.8)*p1)})}
  const a2=seg(u,3.9,4.6);
  if(a2>0){
    [[270,6.0,7.0,'直しておいた予備と入れかえる',GREEN,1],[470,10.2,10.6,'予備がなく、直して戻すのを待つ',RED,0]].forEach(L=>{const ly=L[0],s0=4.6,s1=L[2],inst=u>=L[1],stopped=u>=s0&&u<s1,run=!stopped,lift=22*ease(seg(u,s0,s0+.4))*(1-seg(u,L[1]+.1,s1));
      txt(L[3],640,ly-72,28,L[4],{w:900,a:a2});
      rr(240,ly-30,120,66,12,{fill:'rgba(8,16,30,.95)',stroke:GOLD,lw:3,a:a2});rr(240,ly-48-lift,120,18,6,{fill:'rgba(8,16,30,.95)',stroke:GOLD,lw:3,a:a2});
      if(u<4.8||inst)gi_rotor(300,ly+3,run?t*8:0,GOLD,a2,24);
      gi_pylon(940,ly,run?GOLD:DIM,a2);line(372,ly,900,ly,run?'rgba(217,184,74,.5)':'#2c3850',3,{dash:run?null:[6,8],a:a2});
      if(run)for(let i=0;i<6;i++){const p=((t*.45)+i/6)%1;circ(372+528*p,ly,6,GOLD,{glow:GOLD,a:a2})}
      rr(570,ly+36,100,46,10,{stroke:DIM,lw:2,a:a2});txt('補修',620,ly+59,18,DIM,{w:900,a:a2});
      if(u>=4.8){const mv=ease(seg(u,4.8,5.5)),back=ease(seg(u,9.4,10.2));if(L[5]||back<1){const bx2=lerp(300,620,mv)-(L[5]?0:(620-300)*back),by2=lerp(ly,ly+59,mv)-(L[5]?0:59*back);if(!(!L[5]&&inst))gi_tok(bx2,by2,GOLD,a2)}}
      gi_spark(660,ly+59,t,win(u,5.6,9.4,.2)*a2);
      if(L[5]){const sp=ease(seg(u,5,6));if(sp>0&&sp<1)gi_tok(lerp(130,300,sp),ly,GREEN,a2)}
      const n=stopped||u>=s1?Math.min(Math.floor((Math.min(u,s1)-s0)/.4)+1,40):0;for(let i=0;i<n;i++)rr(1066+(i%5)*19,ly+32-Math.floor(i/5)*19,16,16,3,{fill:RED,a:.85*a2});
      txt('止まった日',1114,ly+66,16,DIM,{w:700,a:a2*(n>0?1:0)})});
  }
  pill('止めているあいだ、電気は作れない',640,640,RED,{a:win(u,4.8,10.6,.4),size:20});pill('前もって用意するほど、止まる日は短い',640,640,GREEN,{a:seg(u,10.8,11.4),size:20});
  gi_note()},'tense');
cap(.5,3.7,'止めているあいだ、電気は作れない。だから前もって、そろえておく。');cap(4,8,'直しておいた予備の一式と入れかえれば、止める期間は短くてすむ。');cap(8.2,11.7,'予備がなければ、直るまで待つことになる。');ev(.9,'tick');ev(1.6,'tick');ev(2.3,'tick');ev(3,'tick');ev(4.6,'down');ev(6,'ok');ev(7,'up');ev(10.6,'up');

// 10 回しながら見張る
scene(11,'回しながら見張る',TAGI,(u,d,t)=>{bgPlant(t);
  const a0=seg(u,.3,1),k=seg(u,1,8.6),CX=270,CYr=420,R=105,tmp=i=>i===1?.45+.5*ease(seg(u,3.8,7.2)):.45+.03*Math.sin(t*2+i*2);
  for(let i=0;i<6;i++){const an=-1.5708+i*1.0472,px=CX+Math.cos(an)*R,py=CYr+Math.sin(an)*R,tp=tmp(i);circ(px,py,32,mix('#e8b64f','#ff4d3d',clamp((tp-.45)/.5)),{a:a0,glow:tp>.7?RED:null,blur:18});circ(px,py,32,'rgba(255,255,255,.55)',{stroke:1,lw:2,a:a0});if(i===1&&tp>.75)ring(px,py,44+3*Math.sin(t*8),RED,a0*.9)}
  txt('燃焼器ごとの温度',CX,590,22,INK,{w:900,a:a0});
  const x0=640,w=560,Y0=[190,320,450],NM=['振動','温度の差','性能'];
  const F=[s=>Y0[0]+48+Math.sin(s*70)*(9+(s>.7?(s-.7)/.3*16:0)),s=>Y0[1]+48-(s>.45?(s-.45)/.55*44:0)+Math.sin(s*45)*3,s=>Y0[2]+48+(s>.55?(s-.55)/.45*30:0)+Math.sin(s*28)*3];
  Y0.forEach((y0,i)=>{rr(x0,y0,w,96,10,{stroke:DIM,lw:2,a:a0});rr(x0+2,y0+30,w-4,36,0,{fill:'rgba(92,195,199,.14)',a:a0});txt(NM[i],x0-14,y0+48,24,INK,{al:'right',w:900,a:a0});gi_trace(F[i],x0,w,k,y0+48,18,a0)});
  const sA=.45+.55*18/44;if(k>sA){const px=x0+w*sA,py=F[1](sA);ring(px,py,22,RED,seg(k,sA,sA+.05),3);txt('いつもと違う',px,Y0[1]-12,17,RED,{w:900,a:seg(k,sA,sA+.06)})}
  line(140,652,1140,652,DIM,3,{a:a0});const nx=140+700*seg(u,1,8.6);circ(nx,652,10,k>sA?RED:GOLD,{glow:k>sA?RED:GOLD,a:a0});txt('いま',nx,626,17,k>sA?RED:GOLD,{w:900,a:a0});
  x.save();x.globalAlpha=a0;x.fillStyle=GREEN;x.beginPath();x.moveTo(1000,606);x.lineTo(1046,620);x.lineTo(1000,634);x.closePath();x.fill();x.restore();line(1000,606,1000,652,GREEN,3,{a:a0});txt('次の計画停止',1000,682,18,GREEN,{w:900,a:a0});
  pill('計画停止の前に、気づける',800,616,GREEN,{a:seg(u,7.2,7.8),size:19});
  pill('突然の故障が、予定した作業に変わる',640,574,GOLD,{a:seg(u,9.2,9.8),size:20})},'cool');
cap(.5,3.8,'点検のあいだも、振動、温度、性能を見張っている。');cap(4,7.4,'いつもと違う小さな変化に、早く気づく。');cap(7.6,10.6,'時間だけでなく、状態も見て、点検の時期を決める。');ev(2,'tick');ev(6.1,'alarm');ev(7.2,'ok');ev(9.2,'ok');

// 11 しめ
scene(7,'',TAGI,(u,d,t)=>{endcard(u,t,'数えて、止めて、直して、また回す。','定期点検：壊れる前に手を打つ仕事')},'bright');
cap(.8,6.5,'数えて、見て、直して、また回す。壊れる前に手を打つ仕事だ。');ev(2,'big');
