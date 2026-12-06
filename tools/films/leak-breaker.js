const TAGLB=['LEAKAGE AND EARTH',GOLD];
const LB_GREY='#C9D1DE',LB_METAL='#9aa7bd',LB_Y1=270,LB_Y2=450;
// ---- custom drawing ----
function lbFlow(pts,t,col,a=1,n=5,sp=.25,r=4.5,rev=false){if(a<=0||n<=0)return;for(let i=0;i<n;i++){let p=(t*sp+i/n)%1;if(rev)p=1-p;const q=along(pts,p);circ(q[0],q[1],r,col,{glow:col,blur:10,a})}}
function lbPoly(pts,col,lw,a=1,dash=null){x.save();x.globalAlpha*=a;x.strokeStyle=col;x.lineWidth=lw;x.lineCap='round';x.lineJoin='round';if(dash)x.setLineDash(dash);x.beginPath();pts.forEach((p,i)=>i?x.lineTo(p[0],p[1]):x.moveTo(p[0],p[1]));x.stroke();x.restore()}
function lbRing(cx,cy,hot,a,front,rx=34,ry=130){const col=mix('#2f7f86','#F0B84A',hot);x.save();x.globalAlpha*=a;if(front){x.beginPath();x.rect(cx,0,W,H);x.clip()}x.lineWidth=22;x.strokeStyle=mix('#1f4f57','#7a5a1c',hot);x.shadowColor=hot>0?'#F0B84A':TEAL;x.shadowBlur=hot>0?26*hot:6;x.beginPath();x.ellipse(cx,cy,rx,ry,0,0,7);x.stroke();x.lineWidth=14;x.strokeStyle=col;x.shadowBlur=0;x.beginPath();x.ellipse(cx,cy,rx,ry,0,0,7);x.stroke();x.restore()}
function lbContact(cx,open,a=1){[LB_Y1,LB_Y2].forEach(Y=>{circ(cx-22,Y,6,'#d6dde9',{a});circ(cx+22,Y,6,'#d6dde9',{a});line(cx-22,Y,cx+22,Y-open*34,LB_METAL,7,{a})});line(cx,LB_Y1-8,cx,LB_Y2+8,TEAL,2,{a:a*.6,dash:[4,6]})}
function lbSpark(px,py,t,k){if(k<=0)return;for(let i=0;i<8;i++){const ph=(t*2+rnd(i))%1,an=rnd(i*3+1)*6.28,r=ph*30;circ(px+Math.cos(an)*r,py+Math.sin(an)*r*.8,2.2,'#FFD27A',{a:(1-ph)*k,glow:'#FFB347'})}circ(px,py,9*k,'#FFF1C2',{glow:'#FF8A3D',blur:24,a:.9*k})}
function lbGnd(px,py,col=DIM,a=1){line(px,py,px,py+18,col,3,{a});line(px-22,py+18,px+22,py+18,col,3,{a});line(px-14,py+27,px+14,py+27,col,3,{a});line(px-7,py+36,px+7,py+36,col,3,{a})}
function lbGround(a=1,y=606){line(0,y,W,y,'rgba(92,195,199,.5)',2,{a});for(let i=0;i<44;i++)line(10+i*30,y,-2+i*30,y+12,'rgba(92,195,199,.22)',2,{a})}
function lbNote(a=1){txt('数字は説明用のイメージ',1244,622,14,DIM,{al:'right',w:700,a})}
// 行き・帰りのループ。o: x0,xb,bw,ring,hot,contact,open,nOut,nRet,run,caseCol,caseHot,spot
function lbLoop(t,o){const x0=o.x0??110,xb=o.xb??700,bw=o.bw??260,a=o.a??1,Y1=LB_Y1,Y2=LB_Y2,cxm=xb+bw/2,run=o.run??1;
  if(o.ring!=null)lbRing(o.ring,360,o.hot||0,a,false);
  rr(x0-80,230,80,260,10,{fill:'rgba(8,16,30,.94)',stroke:BLUE,lw:3,a});txt('分電盤',x0-40,360,17,INK,{w:900,a});
  const w=(yy,col)=>{if(o.contact!=null){line(x0,yy,o.contact-22,yy,col,5,{a});line(o.contact+22,yy,xb,yy,col,5,{a})}else line(x0,yy,xb,yy,col,5,{a})};w(Y1,RED);w(Y2,LB_GREY);
  if(o.ring!=null)lbRing(o.ring,360,o.hot||0,a,true);
  if(o.contact!=null)lbContact(o.contact,o.open||0,a);
  const ch=o.caseHot||0;rr(xb,200,bw,320,14,{fill:ch>0?mix('#0b1626','#3a1a14',ch):'#0b1626',stroke:ch>0?mix(o.caseCol||LB_METAL,RED,ch):(o.caseCol||LB_METAL),lw:6,a,glow:ch>0?RED:null,blur:20*ch});
  const inn=[[xb,Y1],[cxm,Y1],[cxm,310]],inr=[[cxm,410],[cxm,Y2],[xb,Y2]];lbPoly(inn,'#6b7689',4,a);lbPoly(inr,'#6b7689',4,a);rr(cxm-30,310,60,100,8,{fill:'#12213a',stroke:BLUE,lw:3,a});txt('機器の',cxm,350,15,INK,{w:700,a});txt('中身',cxm,372,15,INK,{w:700,a});
  if(run>0){lbFlow([[x0,Y1],[cxm,Y1],[cxm,310]],t,GOLD,a*run,o.nOut??7,.22,4.5);lbFlow([[cxm,410],[cxm,Y2],[x0,Y2]],t,GOLD,a*run,o.nRet??7,.22,4.5)}
  if(o.spot){const sx=xb+50;lbPoly([[sx-18,Y1-4],[sx-6,Y1+6],[sx+4,Y1-6],[sx+18,Y1+4]],'#FF8A3D',3,a);lbSpark(sx,Y1,t,o.spot*a)}
}
function lbBars(px,base,vo,vr,a=1,hmax=200){const h1=hmax*vo,h2=hmax*vr;rr(px-25,base-hmax,50,hmax,8,{stroke:'#3b4558',lw:2,a});rr(px+85,base-hmax,50,hmax,8,{stroke:'#3b4558',lw:2,a});rr(px-23,base-h1,46,h1,6,{fill:RED,a});rr(px+87,base-h2,46,h2,6,{fill:LB_GREY,a});
  txt('行き',px,base+24,20,RED,{w:900,a});txt('帰り',px+110,base+24,20,LB_GREY,{w:900,a});
  if(vo-vr>.02){const k=a;rr(px+85,base-h1,50,h1-h2,6,{fill:'rgba(240,184,74,.35)',stroke:GOLD,lw:2,a:k,dash:[5,5]});line(px-30,base-h1,px+140,base-h1,GOLD,2,{a:k,dash:[4,6]});pill('差',px+160,base-(h1+h2)/2,GOLD,{a:k,size:20})}}
function lbField(cx,cy,t,k,cancel){ // ring cross-section: 行き(⊙) と 帰り(×)
  circ(cx,cy,132,mix('#2f7f86','#1d3b40',cancel),{stroke:1,lw:20,glow:TEAL,blur:8*(1-cancel)});
  const arcA=(r,dir,col,al)=>{x.save();x.globalAlpha*=al;x.strokeStyle=col;x.lineWidth=4;x.shadowColor=col;x.shadowBlur=10;x.beginPath();x.arc(cx,cy,r,0,7);x.stroke();for(let i=0;i<4;i++){const th=dir*t*1.4+i*Math.PI/2,px=cx+Math.cos(th)*r,py=cy+Math.sin(th)*r,tg=th+dir*Math.PI/2;x.fillStyle=col;x.beginPath();x.moveTo(px+Math.cos(tg)*13,py+Math.sin(tg)*13);x.lineTo(px+Math.cos(tg+2.5)*10,py+Math.sin(tg+2.5)*10);x.lineTo(px+Math.cos(tg-2.5)*10,py+Math.sin(tg-2.5)*10);x.fill()}x.restore()};
  arcA(96,-1,RED,k*(1-cancel*.85));arcA(66,1,LB_GREY,k*(1-cancel*.85));
  circ(cx-26,cy,15,RED,{glow:RED});circ(cx-26,cy,4,INK);circ(cx+26,cy,15,LB_GREY,{glow:LB_GREY});line(cx+21,cy-5,cx+31,cy+5,'#0b1626',3);line(cx+31,cy-5,cx+21,cy+5,'#0b1626',3)}
function lbPerson(px,feet,a=1,reach=0,col='#cfd8e8'){ // reach: 0 idle, 1 hand at (px-?...)
  circ(px,feet-170,20,col,{stroke:1,lw:4,a});line(px,feet-150,px,feet-60,col,4,{a});line(px,feet-60,px-22,feet,col,4,{a});line(px,feet-60,px+22,feet,col,4,{a});line(px,feet-130,px+30,feet-85,col,4,{a});
  const hx=px-30+(644-(px-30))*reach,hy=feet-85+(feet-120-(feet-85))*reach;line(px,feet-130,hx,hy,col,4,{a})}
function lbCase(px,py,w,h,hot,a=1,label){rr(px,py,w,h,14,{fill:hot>0?mix('#0b1626','#3a1a14',hot):'#0b1626',stroke:hot>0?mix(LB_METAL,RED,hot):LB_METAL,lw:6,a,glow:hot>0?RED:null,blur:22*hot});if(label)txt(label,px+w/2,py+h-30,19,hot>.4?RED:DIM,{w:900,a})}

// ---- 1 title ----
scene(6,'',TAGLB,(u,d,t)=>{bgPlant(t);const a=seg(u,.4,1.2),Ya=430,Yb=510;
  lbRing(640,470,0,a,false,28,92);line(60,Ya,1220,Ya,RED,5,{a});line(60,Yb,1220,Yb,LB_GREY,5,{a});lbRing(640,470,0,a,true,28,92);
  lbFlow([[60,Ya],[1220,Ya]],t,GOLD,a,10,.16);lbFlow([[1220,Yb],[60,Yb]],t,GOLD,a,10,.16);
  title('漏電遮断器とアース','行きと帰りの差で、漏れを見つける',a,{y:190,size:80,k:'LEAKAGE AND EARTH'})},'warm');
cap(.8,5.8,'電気は、行きの線と、帰りの線で流れる。その差を見張るのが、漏電遮断器だ。');ev(.6,'ding');ev(3,'tick');

// ---- 2 normal ----
scene(11,'ふつうは、行きと帰りが同じ',TAGLB,(u,d,t)=>{bgPlant(t);const a=seg(u,.3,1);
  lbLoop(t,{x0:110,xb:620,bw:260,a});
  pill('行きの線',330,Y1p(),RED,{a:seg(u,1,1.6),size:19});pill('帰りの線',330,LB_Y2+44,LB_GREY,{a:seg(u,1,1.6),size:19});
  pill('金属の箱',750,556,LB_METAL,{a:seg(u,2,2.6),size:18});
  lbBars(1030,520,1,1,seg(u,3,3.8));
  if(u>3.8)txt('同じ数',1080,200,28,GREEN,{w:900,a:seg(u,4.4,5),glow:GREEN});
  if(u>6.4)banner('行きの粒 ＝ 帰りの粒',GREEN,seg(u,6.4,7.1),110,28);
  if(u>8.6)pill('これが、ふつうの状態',640,620,GOLD,{a:seg(u,8.6,9.3),size:21})},'warm');
function Y1p(){return LB_Y1-44}
cap(.5,5.8,'電気は、線を行って、機器を通り、帰りの線でもどってくる。');cap(6.2,10.4,'正常なら、行きの電流と、帰りの電流は、等しい。');ev(1,'tick');ev(3.2,'ping');ev(6.5,'ok');

// ---- 3 ring cancels ----
scene(12,'輪に通すと、打ち消し合う',TAGLB,(u,d,t)=>{bgPlant(t);const a=seg(u,.3,1);
  lbLoop(t,{x0:100,xb:470,bw:190,ring:280,hot:0,a});
  pill('輪の形の鉄心',280,166,TEAL,{a:seg(u,1.2,1.8),size:19});pill('行き',190,Y1p(),RED,{a:seg(u,1.6,2.2),size:17});pill('帰り',190,LB_Y2+44,LB_GREY,{a:seg(u,1.6,2.2),size:17});
  const ia=seg(u,2.4,3.2);card(700,100,540,470,TEAL,ia,0);txt('輪を、横から見ると',970,136,22,TEAL,{w:900,a:ia});
  lbField(970,350,t,ia,ease(seg(u,6.6,8.2)));
  if(u>3.6){const k=seg(u,3.6,4.2);pill('行きの磁界',800,205,RED,{a:k*(1-seg(u,7.6,8.2)),size:18});pill('帰りの磁界',1140,205,LB_GREY,{a:k*(1-seg(u,7.6,8.2)),size:18})}
  if(u>4.6&&u<7)txt('向きが、逆',970,520,24,GOLD,{w:900,a:seg(u,4.6,5.2)*(1-seg(u,6.8,7.2))});
  if(u>8.4)txt('合計は、ゼロ。輪は静か',970,520,25,GREEN,{w:900,a:seg(u,8.4,9),glow:GREEN});
  if(u>10)pill('行き ＝ 帰り',300,600,GREEN,{a:seg(u,10,10.6),size:21})},'cool');
cap(.5,6.2,'行きと帰りの線を、輪の形の鉄心に、まとめて通す。これが零相変流器だ。');cap(6.6,11.6,'向きが逆の2つの磁界は、打ち消し合う。等しいかぎり、輪は静かだ。');ev(1.4,'tick');ev(3.2,'ping');ev(6.8,'whoosh');ev(8.6,'ok');

// ---- 4 leakage ----
scene(11,'漏電：電気が、道の外へ',TAGLB,(u,d,t)=>{bgPlant(t);const a=seg(u,.3,1);
  const lk=ease(seg(u,3,5)),spot=seg(u,2.6,3.2);
  const nOut=7,nRet=Math.round(7-3*lk);
  lbLoop(t,{x0:110,xb:560,bw:240,ring:330,hot:0,a,nOut,nRet,spot,caseHot:lk*.8});
  // leaked path (outside the proper road)
  const LP=[[610,LB_Y1],[610,170],[840,170],[840,600],[60,600],[60,490]];
  if(lk>0){lbPoly(LP,'rgba(147,160,181,.35)',3,lk,[6,8]);lbFlow(LP,t,'#FFB347',lk,Math.round(1+3*lk),.12,4)}
  txt('被覆が傷んだ',620,125,19,RED,{w:900,a:spot});
  pill('金属の箱へ、それる',740,225,RED,{a:seg(u,4,4.6),size:18});
  pill('別の道（建物・大地）',460,630,DIM,{a:seg(u,5,5.6)*lk,size:17});
  lbBars(990,500,1,1-.4*lk,a);
  if(u>7)txt('帰りの粒が、減った',1050,180,22,GOLD,{w:900,a:seg(u,7,7.6)});
  if(u>9)pill('行きと帰りに、差ができる',640,60,RED,{a:seg(u,9,9.7),size:21})},'tense');
cap(.5,5.8,'機器の中で被覆が傷むと、電気の一部が、金属の箱へそれる。');cap(6.2,10.4,'すると、帰りの粒が減る。行きと帰りに、差ができる。');ev(2.8,'buzz');ev(3.4,'alarm');ev(7.2,'ping');

// ---- 5 detect and cut ----
scene(12,'差を見つけて、切る',TAGLB,(u,d,t)=>{bgPlant(t);const a=seg(u,.3,1);
  const hot=ease(seg(u,1.8,3)),det=seg(u,3.4,4),op=ease(seg(u,5.6,6.3)),open=op>.5;
  const lk=open?Math.max(0,1-seg(u,5.8,6.4)):1;
  lbLoop(t,{x0:110,xb:560,bw:240,ring:330,hot:hot*(open?1-seg(u,5.8,6.6):1),a,contact:210,open:op,nOut:7,nRet:4,run:open?0:1,spot:open?0:1,caseHot:.6*(1-op)});
  const LP=[[610,LB_Y1],[610,170],[840,170],[840,600],[60,600],[60,490]];if(!open){lbPoly(LP,'rgba(147,160,181,.35)',3,1,[6,8]);lbFlow(LP,t,'#FFB347',1,3,.12,4)}
  rr(270,100,120,50,10,{fill:det>0?mix('#0b1626','#3a2a10',det):'#0b1626',stroke:det>0?GOLD:'#566177',lw:3,a:a*seg(u,1,1.6),glow:det>0?GOLD:null,blur:14*det});txt('検出',330,125,20,det>0?GOLD:DIM,{w:900,a:a*seg(u,1,1.6)});
  line(330,150,330,232,det>0?GOLD:'#566177',3,{a:seg(u,1,1.6)});
  const lk2=seg(u,4.2,4.8);if(lk2>0){lbPoly([[270,125],[210,125],[210,LB_Y1-20]],GOLD,3,lk2*(open?.5:1),[6,6])}
  pill('差が残る',330,200,GOLD,{a:seg(u,2.4,3)*(1-seg(u,5.8,6.4)),size:18});
  pill('接点が開く',210,LB_Y1-72,RED,{a:seg(u,5.2,5.8),size:18});
  if(u>6.6)pill('漏れた電気も、帰りの電気も、止まった',700,555,GREEN,{a:seg(u,6.6,7.3),size:19});
  if(u>8.2)banner('30 mA の差で、0.1 秒以内に切る（代表的な値）',GOLD,seg(u,8.2,8.9),625,24);
  lbBars(990,500,1,open?1:.6,a)},'tense');
cap(.5,6.2,'差が出ると、輪に磁界が残る。それを検出して、接点を開く。');cap(6.6,11.6,'家庭用の代表的な感度は、30 mAの差で、0.1秒以内に切る。（代表的な値）');ev(2.2,'ping');ev(3.6,'buzz');ev(5.7,'click');ev(5.8,'down');ev(8.4,'ok');

// ---- 6 same idea as differential protection ----
scene(11,'同じ考え方：入り ＝ 出なら正常',TAGLB,(u,d,t)=>{bgPlant(t);
  const aL=seg(u,.3,1),aR=seg(u,1.6,2.3);
  card(40,100,590,440,TEAL,aL,0);txt('送電の保護（差動）',335,140,25,TEAL,{w:900,a:aL});
  line(70,300,600,300,GOLD,4,{a:aL});lbFlow([[70,300],[600,300]],t,GOLD,aL,7,.2);
  [150,520].forEach(px=>{lbRing(px,300,0,aL,false,16,44);lbRing(px,300,0,aL,true,16,44)});
  rr(270,262,130,76,10,{fill:'#0b1626',stroke:BLUE,lw:3,a:aL});txt('守る設備',335,300,18,INK,{w:900,a:aL});
  pill('入った電流',150,226,TEAL,{a:seg(u,1,1.6),size:17});pill('出た電流',520,226,TEAL,{a:seg(u,1,1.6),size:17});
  card(650,100,590,440,GOLD,aR,0);txt('漏電遮断器',945,140,25,GOLD,{w:900,a:aR});
  line(680,270,1000,270,RED,4,{a:aR});line(680,330,1000,330,LB_GREY,4,{a:aR});lbFlow([[680,270],[1000,270]],t,GOLD,aR,4,.22);lbFlow([[1000,330],[680,330]],t,GOLD,aR,4,.22);
  lbRing(790,300,0,aR,false,16,58);lbRing(790,300,0,aR,true,16,58);
  rr(1000,230,170,140,10,{fill:'#0b1626',stroke:LB_METAL,lw:4,a:aR});txt('機器',1085,300,20,INK,{w:900,a:aR});
  pill('行き',720,226,RED,{a:seg(u,2.4,3),size:17});pill('帰り',720,376,LB_GREY,{a:seg(u,2.4,3),size:17});
  const q=seg(u,4,4.7);txt('入 ＝ 出',335,420,38,GREEN,{w:900,a:q,glow:GREEN});txt('行き ＝ 帰り',945,420,38,GREEN,{w:900,a:q,glow:GREEN});
  if(u>7.2)banner('変圧器や母線を守る方法が、家の分電盤にも入っている',GOLD,seg(u,7.2,7.9),600,23)},'bright');
cap(.5,5.6,'入る電流と出る電流が同じなら、正常。差が出れば、故障か漏電だ。');cap(6,10.4,'送電線を守る差動の保護と、同じ考え方が、家の分電盤にも入っている。');ev(.8,'tick');ev(2,'tick');ev(4.2,'ok');ev(7.4,'ding');

// ---- 7 no earth ----
scene(12,'アースがないと',TAGLB,(u,d,t)=>{bgPlant(t);const a=seg(u,.3,1);lbGround(a);
  const hot=ease(seg(u,3,4.2))*(1-seg(u,8.2,9)),px=1050-330*ease(seg(u,4.6,6)),reach=seg(u,5.6,6.2),touch=u>=6.2&&u<7.8,trip=u>=7.8;
  rr(40,290,120,150,12,{fill:'rgba(8,16,30,.94)',stroke:GOLD,lw:3,a});txt('漏電遮断器',100,325,17,INK,{w:900,a});txt(trip?'切':'入',100,390,36,trip?RED:GREEN,{w:900,a});
  line(160,330,340,330,RED,5,{a});line(160,420,340,420,LB_GREY,5,{a});
  lbCase(340,300,300,300,hot,a,'');
  lbPoly([[340,330],[490,330],[490,350]],'#6b7689',4,a);lbPoly([[490,400],[490,420],[340,420]],'#6b7689',4,a);rr(465,350,50,50,8,{fill:'#12213a',stroke:BLUE,lw:3,a});
  if(!trip){lbFlow([[160,330],[490,330],[490,350]],t,GOLD,a,6,.22,4);lbFlow([[490,400],[490,420],[160,420]],t,GOLD,a,6,.22,4)}
  const sp=seg(u,2.4,3)*(1-seg(u,7.8,8.2));lbPoly([[382,324],[394,336],[404,324],[418,334]],'#FF8A3D',3,sp);lbSpark(400,330,t,sp);
  if(sp>0&&!touch&&!trip)lbFlow([[400,330],[400,303]],t,'#FFB347',sp,2,.5,3.5);
  pill('機器の金属の箱',490,262,LB_METAL,{a:seg(u,1.2,1.8),size:18});
  if(u>3.4&&!trip&&!touch)txt('漏れた電気の、行き場がない',490,500,20,RED,{w:900,a:seg(u,3.4,4)});
  if(u>4&&u<6.2)pill('箱に、電圧がかかったまま待つ',770,330,RED,{a:seg(u,4,4.6)*(1-seg(u,5.8,6.2)),size:18});
  lbPerson(px,600,seg(u,4.4,5),reach);
  if(touch){const P=[[612,480],[644,480],[px,470],[px,596],[px,606],[60,606]];lbFlow(P,t,'#FFD27A',1,6,.3,4.5);pill('人を通って、大地へ',880,330,RED,{a:seg(u,6.3,6.9),size:20});txt('大地',1200,640,17,TEAL,{w:700})}
  if(trip){pill('人を通ったあとで、切れる',900,330,GOLD,{a:seg(u,7.8,8.4),size:20})}
  if(u>9.6)banner('アースがないと、人が身代わりになる',RED,seg(u,9.6,10.3),110,25)},'tense');
cap(.5,6.2,'アースがないと、漏れた電気の行き場がない。箱に電圧がかかったまま、待つ。');cap(6.6,11.6,'人がふれて、初めて人を通って流れる。漏電遮断器は、そのあとで切れる。');ev(2.6,'buzz');ev(4.2,'alarm');ev(6.3,'no');ev(7.8,'click');ev(7.9,'down');

// ---- 8 with earth ----
scene(12,'アースがあると',TAGLB,(u,d,t)=>{bgPlant(t);const a=seg(u,.3,1);lbGround(a);
  const ge=seg(u,1.6,2.6),trip=u>=4.8,px=1050-330*ease(seg(u,5.4,7)),reach=seg(u,6.6,7.2),sp=seg(u,3,3.5)*(1-seg(u,4.8,5.2));
  rr(40,290,120,150,12,{fill:'rgba(8,16,30,.94)',stroke:GOLD,lw:3,a});txt('漏電遮断器',100,325,17,INK,{w:900,a});txt(trip?'切':'入',100,390,36,trip?RED:GREEN,{w:900,a});
  line(160,330,340,330,RED,5,{a});line(160,420,340,420,LB_GREY,5,{a});
  lbCase(340,300,300,300,0,a,'');
  lbPoly([[340,330],[490,330],[490,350]],'#6b7689',4,a);lbPoly([[490,400],[490,420],[340,420]],'#6b7689',4,a);rr(465,350,50,50,8,{fill:'#12213a',stroke:BLUE,lw:3,a});
  const G=[[400,330],[400,540],[342,540],[290,540],[290,606]];
  path([[342,540],[290,540],[290,606]],ge,GREEN,6,{glow:GREEN,blur:8});if(ge>.99)circ(342,540,7,GREEN,{glow:GREEN});
  if(!trip){lbFlow([[160,330],[490,330],[490,350]],t,GOLD,a,6,.22,4);lbFlow([[490,400],[490,420],[160,420]],t,GOLD,a,3,.22,4)}
  lbPoly([[382,324],[394,336],[404,324],[418,334]],'#FF8A3D',3,sp);lbSpark(400,330,t,sp);
  if(sp>0){const LP=[[400,330],[400,540],[342,540],[290,540],[290,606],[60,606]];lbPoly([[400,334],[400,540]],'rgba(143,211,166,.45)',3,sp,[5,6]);lbFlow(LP,t,'#FFB347',sp,5,.3,4)}
  pill('アース線',230,500,GREEN,{a:seg(u,2.2,2.8),size:19});
  pill('機器の金属の箱',490,262,LB_METAL,{a:seg(u,1.2,1.8),size:18});
  if(u>3.4&&u<4.8)pill('漏れた電気は、アース線へ',770,420,GREEN,{a:seg(u,3.4,4)*(1-seg(u,4.4,4.8)),size:19});
  if(trip)pill('すぐに、切れる',900,250,GOLD,{a:seg(u,4.8,5.4),size:20});
  lbPerson(px,600,seg(u,5.2,5.8),reach);
  if(u>7.4)pill('人がふれる前に、切れている',900,330,GREEN,{a:seg(u,7.4,8),size:20});
  if(u>9)banner('箱の電圧が上がりにくく、人は守られる',GREEN,seg(u,9,9.7),110,26)},'bright');
cap(.5,5.2,'機器の金属の箱を、あらかじめ、アース線で大地につないでおく。');cap(5.6,11.2,'漏れた電気は、アース線を通って流れる。人がふれる前に、漏電遮断器が切る。');ev(2,'click');ev(3.2,'buzz');ev(4.8,'click');ev(4.9,'down');ev(8,'ok');

// ---- 9 what it cannot catch ----
scene(10,'守れない場合',TAGLB,(u,d,t)=>{bgPlant(t);const a=seg(u,.3,1);
  lbRing(280,360,0,a,false);rr(20,230,80,260,10,{fill:'rgba(8,16,30,.94)',stroke:BLUE,lw:3,a});txt('分電盤',60,360,17,INK,{w:900,a});
  line(100,LB_Y1,640,LB_Y1,RED,5,{a});line(100,LB_Y2,640,LB_Y2,LB_GREY,5,{a});lbRing(280,360,0,a,true);
  circ(640,LB_Y1,9,RED,{a});circ(640,LB_Y2,9,LB_GREY,{a});
  const pa=seg(u,1.4,2.2),P=[[640,LB_Y1],[760,350],[760,395],[640,LB_Y2]];
  circ(760,308,22,'#cfd8e8',{stroke:1,lw:4,a:pa});line(760,330,760,430,'#cfd8e8',4,{a:pa});line(760,430,738,520,'#cfd8e8',4,{a:pa});line(760,430,782,520,'#cfd8e8',4,{a:pa});line(760,350,640,LB_Y1,'#cfd8e8',4,{a:pa});line(760,370,640,LB_Y2,'#cfd8e8',4,{a:pa});
  lbFlow([[100,LB_Y1],[640,LB_Y1]],t,GOLD,a,5,.22);lbFlow(P,t,GOLD,pa,4,.3);lbFlow([[640,LB_Y2],[100,LB_Y2]],t,GOLD,a,5,.22);
  if(u>3){const k=seg(u,3,3.8);lbBars(960,500,1,1,k)}
  pill('輪を通る粒は、行きも帰りも同じ',280,170,TEAL,{a:seg(u,3.6,4.3),size:18});
  if(u>5)txt('差が、出ない',960,200,26,GOLD,{w:900,a:seg(u,5,5.6)});
  card(160,545,960,80,GOLD,seg(u,6,6.8),0);txt('2本の線の両方にふれると、行きと帰りが等しく、差が出ない',640,585,24,INK,{w:900,a:seg(u,6.4,7.1)});
  if(u>8)pill('漏電遮断器は、万能ではない',640,60,RED,{a:seg(u,8,8.7),size:21})},'tense');
cap(.5,4.6,'漏電遮断器は、万能ではない。人が、行きと帰りの両方の線にふれたら？');cap(5,9.4,'行きと帰りの粒が等しいので、差が出ない。だから、切れない。');ev(1.6,'no');ev(3.2,'tick');ev(5,'buzz');

// ---- 10 end ----
scene(7,'',TAGLB,(u,d,t)=>{endcard(u,t,'漏電遮断器とアースは、2つで1組。','差を見張る係と、電気を逃がす道。')},'bright');
cap(.8,6.5,'漏電遮断器は、漏れを見つける。アースは、漏れた電気の道になる。2つで、1組だ。');ev(2,'big');
