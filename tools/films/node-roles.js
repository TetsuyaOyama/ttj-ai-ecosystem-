const TAGN=['EPC NODES',TEAL];
// ---------- 台本内の小さな部品（nr 接頭辞）----------
// 装置の置き場所：下の段が「データの道」、上の段が「管理の道」
const nrP={ph:[90,520],enb:[320,520],sgw:[610,520],pgw:[900,520],ext:[1160,520],hss:[330,250],mme:[610,250],pcrf:[900,250]};
const nrRD=[nrP.ext,nrP.pgw,nrP.sgw,nrP.enb,[150,520]];
function nrNote(a=1){txt('図は説明用のイメージ',1244,702,14,DIM,{al:'right',w:700,a})}
// 装置の箱。主は役割の言葉（大）、副は略語（小）
function nrBox(p,main,sub,col,a=1,o={}){const w=o.w||170,h=o.h||86,cx=p[0]+(o.dx||0),cy=p[1]+(o.dy||0);
  for(let i=(o.pile||0);i>=1;i--)rr(cx-w/2+i*13,cy-h/2+i*11,w,h,14,{fill:'rgba(8,16,30,.96)',stroke:col,lw:2,a:a*.4});
  rr(cx-w/2,cy-h/2,w,h,14,{fill:o.dead?'#06090f':'rgba(8,16,30,.96)',stroke:o.dead?RED:col,lw:o.hl?4:2.5,a,glow:o.hl&&!o.dead?col:null,blur:o.blur||22});
  txt(main,cx,cy-(sub?12:0),o.size||26,o.dead?DIM:INK,{w:900,a});if(sub)txt(sub,cx,cy+22,16,o.dead?RED:DIM,{w:700,a})}
// 道（帯）。折れ線の各区間に、縁取りの 2 本線
function nrRoad(pts,a=1,col=GOLD,w=26){for(let i=0;i<pts.length-1;i++){const x1=pts[i][0],y1=pts[i][1],x2=pts[i+1][0],y2=pts[i+1][1],L=Math.hypot(x2-x1,y2-y1)||1,nx=-(y2-y1)/L*w/2,ny=(x2-x1)/L*w/2;
  line(x1,y1,x2,y2,col,w,{a:a*.13});line(x1+nx,y1+ny,x2+nx,y2+ny,col,2,{a:a*.75});line(x1-nx,y1-ny,x2-nx,y2-ny,col,2,{a:a*.75})}}
// 道を流れる動画の粒
function nrFlow(pts,t,o={}){const n=o.n||9,sp=o.sp||.1,col=o.col||GOLD,a=o.a??1,cut=o.cut??1;
  for(let i=0;i<n;i++){const p=((t*sp)+i/n)%1;if(p>cut)continue;const q=along(pts,p),k=Math.min(1,p*7,(1-p)*7);rr(q[0]-11,q[1]-7,22,14,3,{fill:col,a:a*k*.92,glow:col,blur:8})}}
function nrBlk(px,py,col,a=1,bad=0){rr(px-11,py-7,22,14,3,{fill:bad?'#2a1210':col,stroke:bad?RED:null,lw:2,a:a*.95,glow:bad?RED:col,blur:8})}
// スマホ。screen: play / z / x / dots / ok / dark
function nrPhone(px,py,a=1,o={}){const s=o.s||1,col=o.col||GOLD;x.save();x.translate(px,py);x.scale(s,s);
  rr(-30,-52,60,104,12,{fill:'rgba(8,16,30,.96)',stroke:o.off?DIM:col,lw:3,a,glow:o.on?col:null});
  rr(-23,-41,46,72,4,{fill:o.screen==='dark'?'#080d15':'#111c30',a});const sc=o.screen;
  if(sc==='play'){x.save();x.globalAlpha*=a;x.fillStyle=o.pc||BLUE;x.beginPath();x.moveTo(-8,-32);x.lineTo(10,-19);x.lineTo(-8,-6);x.closePath();x.fill();x.restore();rr(-18,10,36,6,3,{fill:'#253044',a});rr(-18,10,36*clamp(o.prog||0),6,3,{fill:o.pc||BLUE,a})}
  else if(sc==='z')txt('zzz',0,-10,18,DIM,{w:900,a});
  else if(sc==='x'){line(-14,-32,14,-4,RED,6,{a,glow:RED});line(14,-32,-14,-4,RED,6,{a,glow:RED})}
  else if(sc==='dots'){for(let i=0;i<3;i++)circ(-12+i*12,-10,3.5,GOLD,{a:a*(.25+.75*Math.abs(Math.sin((o.t||0)*4-i*.8)))})}
  else if(sc==='ok')check(0,-12,30,GREEN,a);
  circ(0,43,3.5,DIM,{a});x.restore()}
function nrRadio(p,q,a,t,col=DIM){line(p[0],p[1],q[0],q[1],col,2.5,{a,dash:[3,8],off:-t*18})}
function nrPulse(pts,t,n,a,col=BLUE){for(let i=0;i<n;i++){const q=along(pts,((t*.3)+i/n)%1);circ(q[0],q[1],5,col,{a,glow:col})}}
// 答えの札（3 つの点の並びが同じなら「合う」）
const NR_PAT=[RED,TEAL,GOLD];
function nrTok(px,py,a=1,col=GOLD,s=1){x.save();x.translate(px,py);x.scale(s,s);rr(-36,-23,72,46,8,{fill:'#16213a',stroke:col,lw:2.5,a,glow:col,blur:10});NR_PAT.forEach((c,i)=>circ(-20+i*20,0,6.5,c,{a}));x.restore()}
function nrFloor(a){rr(215,188,790,124,18,{fill:'rgba(127,168,245,.05)',stroke:'rgba(127,168,245,.4)',lw:2,dash:[8,8],a})}
// 下の段（外の網・出口役・中継役・基地局・スマホ）
function nrBot(t,o={}){const a=o.a??1,h=o.hl||{},skip=o.skip||[];
  if(o.road!==false)nrRoad(nrRD,a*(o.roadA??1));if(o.flow)nrFlow(nrRD,t,{a:a*o.flow,n:9});
  [['ext','外の網','',DIM,130],['pgw','出口役','P-GW',GOLD,170],['sgw','中継役','S-GW',GOLD,170],['enb','基地局','',GOLD,170]].forEach(n=>{if(skip.includes(n[0]))return;nrBox(nrP[n[0]],n[1],n[2],n[3],a,{w:n[4],hl:h[n[0]],pile:o.pile&&o.pile[n[0]]})});
  if(!skip.includes('ph'))nrPhone(nrP.ph[0],nrP.ph[1],a,o.phone||{screen:'play',prog:(t*.05)%1})}
function nrEye(px,py,a,slash){x.save();x.globalAlpha*=a;x.strokeStyle=DIM;x.lineWidth=3;x.lineCap='round';x.beginPath();x.moveTo(px-30,py);x.quadraticCurveTo(px,py-24,px+30,py);x.quadraticCurveTo(px,py+24,px-30,py);x.stroke();x.fillStyle=DIM;x.beginPath();x.arc(px,py,7,0,7);x.fill();x.restore();if(slash>0)line(px-34,py+24,px-34+slash*68,py+24-slash*48,RED,5,{a,glow:RED})}
// 扉の前に溜まる要求の玉
function nrStuck(pts,u0,u,t,col=BLUE){const k=seg(u,u0,u0+.6);for(let i=0;i<3;i++){const q=along(pts,.93-i*.08),j=Math.sin(t*14+i*2)*2*(i==0?1:0);circ(q[0]+j,q[1],10,col,{a:k*(1-i*.12),glow:col});circ(q[0]+j,q[1],4,'#fff',{a:k*.8})}}

// ===== 1 題 =====
scene(6,'',TAGN,(u,d,t)=>{bgPlant(t);const a=seg(u,.5,1.5);
  nrRoad(nrRD,a*.4);nrFlow(nrRD,t,{a:a*.55,n:8,sp:.12});
  nrBox(nrP.ext,'外の網','',DIM,a*.3,{w:130});nrBox(nrP.pgw,'出口役','',GOLD,a*.3);nrBox(nrP.sgw,'中継役','',GOLD,a*.3);nrBox(nrP.enb,'基地局','',GOLD,a*.3);
  nrPhone(nrP.ph[0],nrP.ph[1],a*.45,{screen:'play',prog:(t*.05)%1});
  title('4Gコアの登場人物','だれが、何を受け持つのか',a,{y:330,size:78,k:'WHO DOES WHAT IN THE 4G CORE'})},'warm');
cap(1,5.6,'スマホの動画が届くまで、網の奥では、受け持ちを分けた装置が働いている。');ev(.6,'ding');

// ===== 2 入口：動画の先頭が、道を通ってスマホへ =====
scene(9,'動画が届く道 ＝ 通る装置は 3 つだけ',TAGN,(u,d,t)=>{bgPlant(t);const a0=out(seg(u,.2,.8)),L=seg(u,1.2,5),lp=along(nrRD,L);
  nrRoad(nrRD,a0);if(u>5)nrFlow(nrRD,t,{a:seg(u,5,5.6),n:9,sp:.12});
  if(L>0&&L<1){rr(lp[0]-19,lp[1]-12,38,24,6,{fill:GOLD2,glow:GOLD,blur:22});x.save();x.fillStyle='#0b1220';x.beginPath();x.moveTo(lp[0]-5,lp[1]-6);x.lineTo(lp[0]+7,lp[1]);x.lineTo(lp[0]-5,lp[1]+6);x.closePath();x.fill();x.restore()}
  [['ext','外の網','',DIM,130],['pgw','出口役','P-GW',GOLD,170],['sgw','中継役','S-GW',GOLD,170],['enb','基地局','',GOLD,170]].forEach(n=>{const p=nrP[n[0]],tk=1.2+(1160-p[0])/1040*3.8-.7,ap=Math.max(.2,out(seg(u,tk,tk+.5))),hl=L>0&&L<1&&Math.abs(lp[0]-p[0])<95;nrBox(p,n[1],n[2],n[3],a0*ap,{w:n[4],hl})});
  nrPhone(nrP.ph[0],nrP.ph[1],a0,{screen:'play',prog:u>5?(u-5)*.1:0,on:L>=1,pc:BLUE});
  [['pgw',1],['sgw',2],['enb',3]].forEach(n=>{const p=nrP[n[0]],tk=1.2+(1160-p[0])/1040*3.8-.2,b=out(seg(u,tk,tk+.4));if(b>0){circ(p[0],600,22,'#0b1220',{a:b});circ(p[0],600,22,GOLD,{stroke:1,lw:3,a:b,glow:GOLD});txt(String(n[1]),p[0],601,24,GOLD2,{w:900,a:b})}});
  txt('データが通る装置は、この 3 つだけ',640,668,24,GOLD2,{w:900,a:seg(u,5.2,5.8)});
  const da=seg(u,.8,1.4)*(1-seg(u,6,6.5));if(da>0){arrow(1010,420,230,420,GOLD2,{a:da,lw:4,h:16});txt('動画のデータが流れる向き',620,392,24,GOLD2,{w:900,a:da})}
  const g=seg(u,6.2,6.9);[nrP.hss,nrP.mme,nrP.pcrf].forEach(p=>{rr(p[0]-85,p[1]-43,170,86,14,{stroke:DIM,lw:2.5,dash:[8,7],a:g*.9});txt('？',p[0],p[1]+2,48,DIM,{w:900,a:g})});
  pill('この道を、管理しているのは？',640,385,GOLD,{a:seg(u,7,7.6),size:24})},'road');
cap(.4,5.6,'データは、外の網から、出口役（P-GW）、中継役（S-GW）、基地局を通って届く。');cap(6.1,8.8,'では、この道を管理しているのは？');
ev(1.2,'whoosh');ev(2.2,'tick');ev(3.2,'tick');ev(4.2,'tick');ev(5,'ding');ev(6.4,'blip');

// ===== 3 二つの道：データの道と、管理の道 =====
scene(9,'道は 2 本 ＝ データの道と、管理の道',TAGN,(u,d,t)=>{bgPlant(t);
  const oa=i=>out(seg(u,.5+i*.7,1.1+i*.7)),w=seg(u,2.7,3.7),M=nrP.mme,H=nrP.hss,R=nrP.pcrf;
  const W3=[[M,nrP.enb],[M,nrP.sgw],[H,M],[R,nrP.pgw]];W3.forEach(c=>{const e=[c[0][0]+(c[1][0]-c[0][0])*w,c[0][1]+(c[1][1]-c[0][1])*w];line(c[0][0],c[0][1],e[0],e[1],BLUE,3,{a:.9})});
  if(w>.99)W3.forEach((c,i)=>nrPulse([c[0],c[1]],t+i*.4,2,1));
  nrBot(t,{flow:1});
  line(40,392,1240,392,DIM,1.5,{a:.4*seg(u,2,3),dash:[4,8]});
  txt('管理の道',44,222,22,BLUE,{al:'left',w:900,a:seg(u,2.4,3)});txt('（青い細い線）',44,252,15,DIM,{al:'left',w:700,a:seg(u,2.4,3)});
  txt('データの道',44,430,22,GOLD,{al:'left',w:900,a:seg(u,2.4,3)});txt('（金の太い道）',44,458,15,DIM,{al:'left',w:700,a:seg(u,2.4,3)});
  nrFloor(oa(0));
  nrBox(M,'管理係','',BLUE,oa(0),{dy:(1-oa(0))*-24});nrBox(H,'台帳','',BLUE,oa(1),{dy:(1-oa(1))*-24});nrBox(R,'ルール係','',BLUE,oa(2),{dy:(1-oa(2))*-24});
  // 下から上ろうとするデータ粒は、押し返される
  const up=seg(u,5,5.9)*.42*(1-seg(u,6.5,7.3)),py=477-(477-293)*up;if(u>5&&u<7.4){nrBlk(610,py,GOLD,1);if(u>5.9&&u<6.6){const k=seg(u,5.9,6.1)*(1-seg(u,6.4,6.6));line(596,py-26,624,py-2,RED,5,{a:k,glow:RED});line(624,py-26,596,py-2,RED,5,{a:k,glow:RED})}}
  pill('データが通るのは、下の道だけ',640,628,GOLD,{a:seg(u,7.4,8),size:22})},'cool');
cap(.4,5,'上の階には、管理係と台帳と、ルール係がいる。細い線で指示をやりとりする。');cap(5.3,8.8,'でも、動画のデータは、この3つを通らない。');
ev(.6,'tick');ev(1.3,'tick');ev(2,'tick');ev(5.9,'no');ev(7.4,'ok');

// ===== 4 管理係：本物かを確かめ、道をつくる =====
scene(12,'管理係（MME）＝ 本物かを確かめ、道をつくる',TAGN,(u,d,t)=>{bgPlant(t);
  const a0=out(seg(u,.2,.8)),Hs=nrP.hss,MC=[610,270];
  const sel=seg(u,8.8,9.4),built=seg(u,9.6,11),match=seg(u,7.5,8.2),sl=ease(seg(u,7.5,8));
  // 管理の線（箱の下に隠れるよう先に描く）
  line(nrP.enb[0],nrP.enb[1],MC[0]-50,MC[1]+65,BLUE,3,{a:a0*.6});line(Hs[0],Hs[1],MC[0]-135,MC[1],BLUE,3,{a:a0*.6});
  if(sel>0){[nrP.sgw,nrP.pgw].forEach(p=>{const e=[MC[0]+(p[0]-MC[0])*sel,MC[1]+65+(p[1]-43-MC[1]-65)*sel];line(MC[0],MC[1]+65,e[0],e[1],BLUE,3,{a:.9,dash:[7,6]})})}
  // 下の段（道はまだ点線）
  line(405,520,815,520,DIM,3,{a:a0*.5*(1-built),dash:[4,10]});if(built>0){path([[405,520],[815,520]],built,GOLD,26,{a:.14});path([[405,520],[815,520]],built,GOLD,3,{glow:GOLD,a:.9})}
  nrBox(nrP.enb,'基地局','',GOLD,a0);nrBox(nrP.sgw,'中継役','S-GW',GOLD,a0,{pile:1,hl:sel>.5});nrBox(nrP.pgw,'出口役','P-GW',GOLD,a0,{pile:1,hl:sel>.5});
  nrPhone(nrP.ph[0],nrP.ph[1],a0,{screen:built>.99?'ok':'dots',t,on:u>.7&&u<11,col:GOLD});
  // 台帳
  nrBox(Hs,'台帳','',BLUE,a0,{hl:u>3&&u<4.7});const kg=seg(u,3.2,3.7)*(1-seg(u,4.6,5));keyIcon(Hs[0]-52,Hs[1]+66,34,GOLD,Math.max(.4,kg)*a0);txt('SIMと同じ鍵',Hs[0]+16,Hs[1]+66,16,DIM,{w:700,a:a0});
  // 管理係（見くらべる場所つき）
  rr(MC[0]-135,MC[1]-65,270,130,16,{fill:'rgba(8,16,30,.96)',stroke:match>.5?GREEN:BLUE,lw:3.5,a:a0,glow:match>.5?GREEN:BLUE});
  txt('管理係',MC[0]-26,MC[1]-42,26,INK,{w:900,a:a0});txt('MME',MC[0]+40,MC[1]-41,16,DIM,{w:700,a:a0});
  rr(MC[0]-112,MC[1]-14,86,56,8,{stroke:DIM,lw:1.5,dash:[4,5],a:a0*.7});rr(MC[0]+26,MC[1]-14,86,56,8,{stroke:DIM,lw:1.5,dash:[4,5],a:a0*.7});
  // 端末の鍵
  const kp=seg(u,5.8,6.3)*(1-seg(u,7.1,7.5));keyIcon(nrP.ph[0]-6,nrP.ph[1]-86,34,GOLD,kp);
  // ① 接続の要求
  if(u>.8&&u<2.4)packet([nrP.ph,nrP.enb,[MC[0]-60,MC[1]+60]],seg(u,.8,2.4),'つなぎたい',BLUE);
  // ② 台帳から答えの控え
  if(u>2.5&&u<3.5)packet([[MC[0]-135,MC[1]],Hs],seg(u,2.5,3.5),'本物の控えを',BLUE);
  const ta=seg(u,3.7,4.7),xa=MC[0]-69+sl*59;if(ta>0&&u<8.2){const q=ta<1?along([[Hs[0]+30,Hs[1]+8],[MC[0]-69,MC[1]+14]],ease(ta)):[xa,MC[1]+14];nrTok(q[0],q[1],1,GOLD,.9)}
  // ③ 端末への問いかけ → 端末の答え
  if(u>4.7&&u<5.9)packet([[MC[0]-40,MC[1]+60],nrP.enb,nrP.ph],seg(u,4.7,5.9),'問いかけ',BLUE);
  const tb=seg(u,6.2,7.3),xb=MC[0]+69-sl*59;if(tb>0&&u<8.2){const q=tb<1?along([[nrP.ph[0],nrP.ph[1]-30],[nrP.enb[0],nrP.enb[1]-30],[MC[0]+69,MC[1]+14]],ease(tb)):[xb,MC[1]+14];nrTok(q[0],q[1],1,GREEN,.9)}
  if(u>=8.2)nrTok(MC[0],MC[1]+14,1,GREEN,1.0);
  if(u>7.5){const m=seg(u,7.9,8.4);check(MC[0]+104,MC[1]-40,30,GREEN,m);if(u>7.9&&u<8.6)ring(MC[0],MC[1],70+(u-7.9)*90,GREEN,1-(u-7.9)/.7)}
  if(u>8.4){const l=seg(u,8.4,8.9);lockIcon(430,436,30,GREEN,l);pill('ここから先は暗号化',560,430,GREEN,{a:l*(1-seg(u,10.4,10.9)),size:16})}
  // ④ 相手を選び、道をつくる
  if(sel>0)pill('この端末のための 2 台を選ぶ',920,380,BLUE,{a:sel*(1-seg(u,11,11.4)),size:18});
  if(built>.99)pill('道ができた',640,628,GOLD,{a:seg(u,11,11.5),size:22})},'cool');
cap(.3,3.6,'つなぐ前に、管理係（MME）が、本物かどうかを確かめる。');cap(3.8,8.4,'台帳の答えの控えと、端末の答えが、ぴったり合えば先へ進める。');cap(8.7,11.8,'そのあと、この端末に使う中継役と出口役を選び、道をつくる。');
ev(.8,'whoosh');ev(3.7,'tick');ev(6.2,'tick');ev(8,'ok');ev(8.5,'click');ev(9.6,'whoosh');ev(11,'up');

// ===== 5 見せ場：管理係が止まっても、データは流れ続ける =====
scene(17,'MME が止まると ＝ データは流れ続ける',TAGN,(u,d,t)=>{bgPlant(t);
  const A=[330,430],B=[330,630],SG=[610,530],PG=[900,530],EX=[1160,530],MM=nrP.mme,door=[525,282];
  const dk=seg(u,3.4,3.9),dead=u>=3.9,shake=u>=3.4&&u<3.9?Math.sin(u*70)*5:0;
  const P2=[90,320],P1=[90,430],mv=ease(seg(u,11.6,13.6)),P3=[90,540+90*mv];
  const p3dead=seg(u,14.8,15.4),p3flow=1-seg(u,14.6,15.2);
  // 道
  nrRoad([EX,PG,SG,A],1);nrRoad([SG,B],.3);
  const f1=[[EX[0],EX[1]-8],[PG[0],PG[1]-8],[SG[0],SG[1]-8],A,[P1[0]+34,P1[1]]],f3=[[EX[0],EX[1]+8],[PG[0],PG[1]+8],[SG[0],SG[1]+8],A,[P3[0]+34,P3[1]]];
  nrFlow(f1,t,{n:11,sp:.1});nrFlow(f3,t+.4,{n:11,sp:.1,col:TEAL,a:p3flow});
  // 管理の線（止まると灰色の点線になる）
  const wl=[[MM,A],[MM,SG]];wl.forEach(c=>{line(c[0][0],c[0][1],c[1][0],c[1][1],dead?'#47506a':BLUE,3,{a:dead?.8:.9,dash:dead?[4,8]:null})});if(!dead)wl.forEach((c,i)=>nrPulse(c,t+i*.5,2,1));
  nrBox(nrP.hss,'台帳','HSS',BLUE,.35);nrBox(nrP.pcrf,'ルール係','PCRF',BLUE,.35);
  // 下の装置
  nrBox(A,'基地局','',GOLD,1);nrBox(B,'基地局','',GOLD,1);nrBox(SG,'中継役','S-GW',GOLD,1);nrBox(PG,'出口役','P-GW',GOLD,1);nrBox(EX,'外の網','',DIM,1,{w:130});
  // 管理係
  nrBox(MM,'管理係','MME',BLUE,1,{dx:shake,hl:!dead,dead});
  if(dk>0){const k=dk*.85;line(MM[0]-78+shake,MM[1]-38,MM[0]+78+shake,MM[1]+38,RED,5,{a:k,glow:RED});line(MM[0]+78+shake,MM[1]-38,MM[0]-78+shake,MM[1]+38,RED,5,{a:k,glow:RED})}
  if(dead){steam(MM[0],MM[1]-44,u-3.4,6,.7);rr(512,252,12,58,3,{fill:RED,a:seg(u,3.9,4.4),glow:RED,blur:14})}
  if(u>3.4&&u<4.2){ring(MM[0],MM[1],50+(u-3.4)*140,RED,1-(u-3.4)/.8,4)}
  // 端末
  nrRadio([P1[0]+32,P1[1]],[A[0]-86,A[1]],.9,t);
  nrRadio([P2[0]+32,P2[1]],[A[0]-86,A[1]-20],u>7.2?.9:.0,t);
  nrRadio([P3[0]+32,P3[1]],[A[0]-86,A[1]+10],(1-mv*.7)*(1-p3dead),t);nrRadio([P3[0]+32,P3[1]],[B[0]-86,B[1]-8],mv*.9*(1-p3dead),t,mv>.9?RED:DIM);
  const dots=u>7.4;nrPhone(P2[0],P2[1],u>7.4?1:.55,{s:.8,screen:dots?'dots':'dark',t,col:dots?GOLD:DIM,on:dots,off:!dots});
  nrPhone(P1[0],P1[1],1,{s:.8,screen:'play',prog:(u*.06)%1,on:1,pc:BLUE});
  nrPhone(P3[0],P3[1],1,{s:.8,screen:p3dead>.5?'x':'play',prog:(u*.05+.3)%1,col:p3dead>.5?RED:GOLD,pc:TEAL,on:p3dead<.5});
  txt('動画中',P1[0],P1[1]+57,15,DIM,{w:700});txt('新しい端末',P2[0],P2[1]+57,15,DIM,{w:700});txt('移動中',P3[0],P3[1]+57,15,DIM,{w:700});
  // 新しい端末の要求：扉の前で止まる
  const pa=[P2,A,[505,282]],k2=seg(u,7.8,9.6);if(k2>0&&k2<1)packet(pa,k2,'つなぎたい',BLUE);if(k2>=1)nrStuck(pa,9.6,u,t);
  // 移動した端末の要求
  const pb=[[90,630],B,[505,292]],k3=seg(u,13.2,14.8);if(k3>0&&k3<1)packet(pb,k3,'付け替えて',BLUE);if(k3>=1)nrStuck(pb,14.8,u,t,TEAL);
  // 札
  const cg=out(seg(u,4.2,4.8)),cr=out(seg(u,9.9,10.5));
  card(1010,330,240,98,GREEN,cg,0);txt('流れ続ける',1030,358,26,GREEN,{al:'left',w:900,a:cg});txt('いま、つながっている通信',1030,396,16,INK,{al:'left',w:700,a:cg});
  card(1010,182,240,132,RED,cr,0);txt('止まる',1030,210,26,RED,{al:'left',w:900,a:cr});['新しい接続','移動','呼び出し'].forEach((s,i)=>txt('・'+s,1030,246+i*24,18,INK,{al:'left',w:700,a:cr}));
  pill('管理係を通らないから、動画は止まらない',760,666,GREEN,{a:seg(u,15.4,16),size:20});nrNote(seg(u,1,2))},'tense');
cap(.4,3.4,'ふだんは、管理係（MME）が端末を見守っている。');cap(3.7,7.5,'その管理係が止まった。それでも、いま流れている動画は止まらない。');cap(7.8,11.4,'新しくつなぐ端末は、受け付けてもらえない。呼び出しも止まる。');cap(11.7,15.6,'ほかの基地局へ移った端末も、道を付け替えられず、途切れる。');
ev(3.4,'alarm');ev(4.2,'ok');ev(7.4,'wake');ev(9.6,'thud');ev(11.6,'whoosh');ev(14.8,'thud');ev(14.9,'no');ev(15.4,'ok');

// ===== 6 中継役：動かない足場。溜めて、知らせる =====
scene(14.5,'中継役（S-GW）＝ 基地局が変わっても動かない足場',TAGN,(u,d,t)=>{bgPlant(t);
  const A=[330,430],B=[330,630],SG=[610,530],PG=[900,530],EX=[1160,530],MM=nrP.mme,AR=[415,430],BR=[415,630],SL=[525,530];
  const mv=ease(seg(u,1.4,3.2)),py=430+200*mv,sw=ease(seg(u,2.2,3.6)),ey=430+200*sw,E=[415,ey];
  const sleep=u>=6.8&&u<12.4,wake=seg(u,12.4,12.9);
  // 道（外の網〜足場は固定）
  nrRoad([EX,PG,SL],1);
  line(SL[0],SL[1],AR[0],AR[1],GOLD,2,{a:.18,dash:[4,8]});line(SL[0],SL[1],BR[0],BR[1],GOLD,2,{a:.18,dash:[4,8]});
  const armA=sleep?.2:1;if(!sleep)nrRoad([SL,E],armA,GOLD,34);
  const fl=[EX,PG,SL,E];if(!sleep)nrFlow(fl,t,{n:9,sp:.1,a:1});else if(u<12.4)nrFlow([EX,PG,SL],t,{n:5,sp:.1,a:1});
  // 管理係
  line(MM[0],MM[1],SG[0],SG[1],BLUE,3,{a:.8});line(MM[0],MM[1],A[0],A[1],BLUE,3,{a:.6});line(MM[0],MM[1],B[0],B[1],BLUE,3,{a:.6});
  nrBox(MM,'管理係','MME',BLUE,1,{hl:u>10&&u<12.4});
  // 基地局
  nrBox(A,'基地局','',GOLD,1,{hl:!sleep&&sw<.5||(u>11&&u<12.4)});nrBox(B,'基地局','',GOLD,1,{hl:!sleep&&sw>=.5||(u>11&&u<12.4)});
  nrBox(EX,'外の網','',DIM,1,{w:130});nrBox(PG,'出口役','P-GW',GOLD,1);
  // 中継役（足場）
  rr(SG[0]-105,SG[1]+50,210,14,3,{fill:'#2a3447',stroke:GOLD,lw:1.5,a:.9});for(let i=0;i<10;i++)line(SG[0]-100+i*21,SG[1]+64,SG[0]-90+i*21,SG[1]+50,GOLD,1.5,{a:.5});
  nrBox(SG,'中継役','S-GW',GOLD,1,{hl:true});circ(SG[0]-72,SG[1]-30,4,GOLD2);circ(SG[0]+72,SG[1]-30,4,GOLD2);
  // 端末
  nrRadio([py>0?118:118,py],[A[0]-86,A[1]],(1-seg(u,2.2,3.2))*.9,t);nrRadio([118,py],[B[0]-86,B[1]],seg(u,2.6,3.4)*.9,t);
  nrPhone(90,py,1,{screen:sleep?'z':'play',prog:(u*.05)%1,pc:BLUE,on:wake>0&&wake<1||!sleep&&u>.5,col:GOLD});if(sleep)zz(112,py-52,u);
  if(u>1.4&&u<3.2&&mv<1)for(let i=0;i<2;i++){const k=((u-1.4)*.8+i/2)%1;ring(90,py,40+k*40,GOLD,(1-k)*.5,2.5)}
  // 足場の外は変わらない
  const br=seg(u,3.8,4.4)*(1-seg(u,6.4,6.9));if(br>0){line(545,478,1225,478,GREEN,3,{a:br});line(545,470,545,486,GREEN,3,{a:br});line(1225,470,1225,486,GREEN,3,{a:br});pill('ここから外の道は、変わらない',885,430,GREEN,{a:br,size:20})}
  // 眠っている間：溜める
  const n=Math.floor(seg(u,7.6,9.6)*5+.01)*(u<12.6?1:0),drain=seg(u,12.6,14.2);
  if(u>7.2){const bk=seg(u,7.2,7.8);rr(540,592,140,100,10,{stroke:TEAL,lw:2.5,a:bk});for(let i=0;i<5;i++){if(i<n&&!(drain>0&&i>=5-Math.floor(drain*5+.5))){rr(610-32,672-i*17-8,64,15,4,{fill:TEAL,a:.9,glow:TEAL,blur:8})}}txt('溜める',700,640,24,TEAL,{al:'left',w:900,a:bk*(1-drain)})}
  if(drain>0&&drain<1)for(let i=0;i<4;i++){const p=clamp(drain*1.3-i*.12);if(p>0&&p<1){const q=along([[610,600],[B[0]+85,B[1]-14],[130,py]],p);nrBlk(q[0],q[1],TEAL,1)}}
  // 知らせ → 呼び出し
  if(u>9.8&&u<11)packet([[SG[0],SG[1]-44],[MM[0],MM[1]+43]],seg(u,9.8,11),'データが届いた',BLUE);
  const cl=seg(u,11,12.4);if(cl>0&&cl<1){packet([MM,A],cl,'呼び出し',BLUE);packet([MM,B],cl,'',BLUE)}
  if(u>10.8&&u<13){const ra=seg(u,10.8,11.4)*(1-seg(u,12.4,13));rr(232,372,196,334,18,{stroke:BLUE,lw:2,dash:[8,7],a:ra*.8});txt('登録した範囲',330,356,17,BLUE,{w:900,a:ra})}
  if(u>12.4&&u<13.6){const k=(u-12.4)/1.2;ring(90,py,40+k*70,GREEN,1-k,3)}
  nrNote(seg(u,1,2))},'cool');
cap(.4,3.2,'端末が移動しても、中継役（S-GW）は動かない。');cap(3.4,6.8,'変わるのは、基地局側の端だけ。外から見た道は、そのままだ。');cap(7,10.2,'待ち受け中にデータが届くと、中継役はいったん溜める。');cap(10.4,14.2,'そして管理係に知らせ、端末を呼び出してもらう。');
ev(2.4,'whoosh');ev(3.6,'ok');ev(7.6,'tick');ev(8.2,'tick');ev(8.8,'tick');ev(9.8,'ping');ev(11,'whoosh');ev(12.4,'wake');ev(12.8,'ok');

// ===== 7 出口役：IP の札を渡し、決まりに従って通す・止める・絞る・数える =====
scene(11,'出口役（P-GW）＝ 外の網への出入口',TAGN,(u,d,t)=>{bgPlant(t);
  const PH=[100,520],Y=[470,520,570],R=u>6.2,rule=seg(u,6.2,6.8);
  Y.forEach(y=>nrRoad([[1105,y],[PH[0]+40,y]],.8,GOLD,22));
  nrFlow([[1100,Y[0]],[150,Y[0]]],t,{n:7,sp:.1,a:seg(u,.6,1.2)});
  if(!R){nrFlow([[1100,Y[1]],[150,Y[1]]],t+.3,{n:7,sp:.1,a:seg(u,.6,1.2)});nrFlow([[1100,Y[2]],[150,Y[2]]],t+.6,{n:7,sp:.1,a:seg(u,.6,1.2)})}
  else{
    for(let i=0;i<4;i++){const p=((t*.22)+i/4)%1,xx=1100-(1100-770)*Math.min(1,p/.8),bounce=p>.8?(p-.8)/.2*45:0;nrBlk(xx+bounce,Y[1],GOLD,(p>.8?1-(p-.8)/.2:1)*Math.min(1,p*6),p>.5)}
    nrFlow([[1100,Y[2]],[770,Y[2]]],t,{n:7,sp:.2});nrFlow([[510,Y[2]],[150,Y[2]]],t,{n:2,sp:.07})}
  // 外の網
  rr(1105,430,125,180,14,{fill:'rgba(8,16,30,.96)',stroke:DIM,lw:2.5});txt('外の網',1167,520,24,INK,{w:900});
  // 門
  rr(540,396,200,236,16,{fill:'rgba(8,16,30,.92)',stroke:GOLD,lw:4,glow:GOLD});
  Y.forEach(y=>line(540,y,740,y,GOLD,1.5,{a:.25,dash:[4,8]}));
  txt('出口役',612,424,26,INK,{w:900});txt('P-GW',694,426,15,DIM,{w:700});
  if(R){const bar=out(seg(u,6.4,7));rr(628,Y[1]-24,12,48*bar,3,{fill:RED,a:bar,glow:RED});rr(590,Y[2]-20,76,6,3,{fill:GOLD,a:rule});rr(590,Y[2]+14,76,6,3,{fill:GOLD,a:rule});txt('通す',692,Y[0]-18,19,GREEN,{w:900,a:rule});txt('止める',692,Y[1]-34,19,RED,{w:900,a:rule});txt('絞る',692,Y[2]-34,19,GOLD2,{w:900,a:rule})}
  nrPhone(PH[0],PH[1],1,{screen:'play',prog:(t*.05)%1,pc:BLUE,on:true});
  // IP アドレスの札
  const tg=seg(u,1.4,3.2);if(u>1.2){const q=along([[640,520],[PH[0]+40,500],[PH[0],PH[1]-90]],ease(tg));rr(q[0]-52,q[1]-17,104,34,8,{fill:'#10281c',stroke:GREEN,lw:2.5,glow:GREEN,blur:12});txt('IPアドレス',q[0],q[1]+1,16,GREEN,{w:900});if(tg>=1&&u<3.8)ring(PH[0],PH[1]-90,30+(u-3.2)*90,GREEN,1-(u-3.2)/.6)}
  pill('同じ出口を使うかぎり、アドレスは変わらない',640,668,GREEN,{a:seg(u,3.4,4)*(1-seg(u,5.6,6.1)),size:19});
  // ルール係
  const pa=out(seg(u,4.2,4.8));line(640,293,640,396,BLUE,3,{a:pa*.8});nrBox(nrP.pcrf,'ルール係','PCRF',BLUE,pa,{dx:-260});
  const rk=seg(u,4.9,6);if(rk>0&&rk<1){const q=along([[640,300],[640,392]],ease(rk));nrTok(q[0],q[1],1,BLUE,.8)}if(u>6&&u<6.8)ring(640,520,100+(u-6)*80,BLUE,1-(u-6)/.8,3);
  // 数える
  if(R){const c=Math.min(5,Math.floor((u-6.6)*1.4));if(c>0){coins(640,676,c,TEAL,1);txt('使った量を記録',700,654,18,TEAL,{al:'left',w:900,a:seg(u,6.8,7.4)})}}
  nrNote(seg(u,1,2))},'road');
cap(.3,4.7,'出口役（P-GW）が、端末にIPアドレスを渡す。同じ出口のあいだ、変わらない。');cap(4.9,10.6,'ルール係から受けた決まりで、通す・止める・絞る。使った量も記録する。');
ev(1.4,'whoosh');ev(3.2,'ok');ev(5.4,'whoosh');ev(6.2,'press');ev(6.6,'thud');for(let i=0;i<4;i++)ev(7.6+i*.7,'tick');

// ===== 8 台帳とルール係 =====
scene(11,'台帳（HSS）と ルール係（PCRF）',TAGN,(u,d,t)=>{bgPlant(t);
  const la=out(seg(u,.3,.9)),M1=[500,300],M2=[500,470],ty=300+170*ease(seg(u,2.6,4.2)),flip=seg(u,5.1,5.5),swp=seg(u,5.6,6.2);
  // 左：台帳
  rr(60,206,280,360,14,{fill:'rgba(8,16,30,.96)',stroke:BLUE,lw:3,a:la,glow:BLUE,blur:14});
  txt('台帳',200,246,34,INK,{w:900,a:la});txt('HSS',200,278,16,DIM,{w:700,a:la});
  ['接続先','品質の既定値','接続を許す無線'].forEach((s,i)=>{const y=328+i*46;line(84,y+20,316,y+20,'rgba(127,168,245,.35)',1.5,{a:la});txt(s,92,y,21,INK,{al:'left',w:700,a:la})});
  // 付箋：いまの登録先
  const sa=out(seg(u,1.2,1.8));rr(84,476,232,60,8,{fill:'#3a2d08',stroke:GOLD,lw:2.5,a:sa,glow:flip>0&&flip<1?GOLD:null});txt(flip<.5?'登録先：管理係①':'登録先：管理係②',200,507,21,GOLD2,{w:900,a:sa});
  line(340,350,M1[0]-75,M1[1],BLUE,3,{a:la*.6});line(340,440,M2[0]-75,M2[1],BLUE,3,{a:la*.6});
  nrBox(M1,'管理係①','',BLUE,la*(1-swp*.65),{w:150,h:70,size:23,hl:u>1.2&&u<4.4});nrBox(M2,'管理係②','',BLUE,la,{w:150,h:70,size:23,hl:u>4.2&&u<6});
  if(swp>0&&swp<1)for(let i=0;i<5;i++){const k=(swp*2+i*.2)%1;line(M1[0]-50+i*25,M1[1]+10,M1[0]-30+i*25,M1[1]-12-k*10,GOLD2,2.5,{a:(1-swp)*.8})}
  // 端末が動く
  const tx=650,act=ty<385?M1:M2;nrRadio([tx-32,ty],[act[0]+75,act[1]],.8,t);nrPhone(tx,ty,la,{s:.8,screen:'play',prog:(t*.05)%1,on:1});
  if(u>2.6&&u<4.6){const la2=seg(u,2.6,3.2);txt('動いて、別の',tx+46,ty-12,17,DIM,{al:'left',w:700,a:la2});txt('管理係の担当に',tx+46,ty+10,17,DIM,{al:'left',w:700,a:la2})}
  if(u>4.4&&u<5.2)packet([[M2[0]-75,M2[1]],[340,440]],seg(u,4.4,5.2),'登録して',BLUE);
  if(u>5.4&&u<6.2)packet([[340,350],[M1[0]-75,M1[1]]],seg(u,5.4,6.2),'忘れて',RED);
  // 右：ルール係
  const ra=.35+.65*seg(u,5.8,6.5),P=[960,300],G=[960,540];
  line(P[0],P[1]+48,G[0],G[1]-48,BLUE,3,{a:ra*.7});
  if(u>8.6)nrFlow([[760,540],[1250,540]],t,{n:6,sp:.14,a:seg(u,8.6,9.2)});
  nrBox(P,'ルール係','PCRF',BLUE,ra,{w:200,h:96,hl:u>6.3&&u<9});nrBox(G,'出口役','P-GW',GOLD,ra,{w:200,h:96,hl:u>8.9&&u<11});
  const wr=seg(u,6.6,7.6);if(wr>0&&u<7.8){rr(1075,372,170,96,8,{fill:'#16213a',stroke:BLUE,lw:2.5,glow:BLUE,blur:10});txt('決まり',1160,396,20,BLUE,{w:900});rr(1093,418,Math.min(1,wr*2)*134,8,3,{fill:INK,a:.8});rr(1093,440,Math.max(0,wr*2-1)*104,8,3,{fill:INK,a:.8})}
  const sl=seg(u,7.8,9);if(sl>0&&sl<1){const q=along([[1160,420],[960,420],[960,448]],ease(sl));rr(q[0]-60,q[1]-34,120,68,8,{fill:'#16213a',stroke:BLUE,lw:2.5,glow:BLUE,blur:10});txt('決まり',q[0],q[1]-9,18,BLUE,{w:900});rr(q[0]-42,q[1]+8,84,6,3,{fill:INK,a:.8});rr(q[0]-42,q[1]+20,64,6,3,{fill:INK,a:.8})}
  if(u>9&&u<9.8)ring(G[0],G[1],80+(u-9)*90,GOLD,1-(u-9)/.8,3);
  const ea=seg(u,9.2,9.8);nrEye(730,300,ea,seg(u,9.6,10.2));txt('データは見ない',730,348,19,RED,{w:900,a:seg(u,10,10.5)});
  nrNote(seg(u,6.4,7))},'cool');
cap(.4,5.6,'台帳（HSS）は、契約の内容と、端末がいまどの管理係にいるかを覚えている。');cap(6,10.6,'ルール係（PCRF）は決まりを作り、出口役に送る。データそのものは見ない。');
ev(1.2,'tick');ev(4.4,'ping');ev(5.5,'tick');ev(6.6,'tick');ev(8,'whoosh');ev(9,'press');

// ===== 9 Attach：呼ばれる順に、道ができる =====
scene(12.5,'Attach ＝ 電源を入れて、道ができるまで',TAGN,(u,d,t)=>{bgPlant(t);
  const C={ue:nrP.ph,enb:nrP.enb,sgw:nrP.sgw,pgw:nrP.pgw,hss:nrP.hss,mme:nrP.mme,pcrf:nrP.pcrf};
  const ST=[[['ue','enb','mme'],'端末：つなぎたい'],[['mme','hss'],'管理係：台帳に、認証の材料をもらう'],[['mme','enb','ue','enb','mme'],'管理係と端末：たがいに確かめ合う'],[['mme','hss'],'管理係：台帳に、居場所を登録する'],[['mme','sgw','pgw'],'管理係：中継役と出口役に、道をつくらせる'],[['pgw','pcrf'],'出口役：ルール係から、決まりをもらう'],[['mme','enb','ue'],'管理係：端末に「つながった」と返す']];
  const T0=1,DT=1.5,end=T0+7*DT,cur=Math.min(6,Math.max(0,Math.floor((u-T0)/DT))),run=u>=T0&&u<end;
  const built=seg(u,T0+4*DT+.3,T0+5*DT),fin=seg(u,end-.2,end+.4);
  // 道：未完成は点線、できたら金
  line(405,520,815,520,DIM,3,{a:.5*(1-built),dash:[4,10]});if(built>0){path([[405,520],[815,520]],built,GOLD,26,{a:.14});path([[405,520],[815,520]],built,GOLD,3,{glow:GOLD,a:.9})}
  line(150,520,235,520,DIM,2.5,{a:.5*(1-fin),dash:[3,8]});if(fin>0)line(150,520,235,520,GOLD,3,{a:fin,glow:GOLD});
  [[nrP.mme,nrP.enb],[nrP.mme,nrP.sgw],[nrP.hss,nrP.mme],[nrP.pcrf,nrP.pgw]].forEach(c=>line(c[0][0],c[0][1],c[1][0],c[1][1],BLUE,2.5,{a:.45}));
  ST.forEach((s,i)=>{const p=seg(u,T0+i*DT,T0+i*DT+DT*.9);if(p>0&&p<1){const pts=s[0].map(k=>C[k]);path(pts,p,BLUE,6,{a:.9,glow:BLUE});const q=along(pts,ease(p));circ(q[0],q[1],9,GOLD2,{glow:GOLD,blur:22});circ(q[0],q[1],4,'#fff')}});
  const act=k=>run&&ST[cur][0].includes(k);
  nrBox(nrP.hss,'台帳','HSS',BLUE,1,{hl:act('hss')});nrBox(nrP.mme,'管理係','MME',BLUE,1,{hl:act('mme')});nrBox(nrP.pcrf,'ルール係','PCRF',BLUE,1,{hl:act('pcrf')});
  nrBox(nrP.enb,'基地局','',GOLD,1,{hl:act('enb')});nrBox(nrP.sgw,'中継役','S-GW',GOLD,1,{hl:act('sgw')});nrBox(nrP.pgw,'出口役','P-GW',GOLD,1,{hl:act('pgw')});
  if(fin>.5)nrFlow([[900,520],[610,520],[320,520],[150,520]],t,{a:fin,n:6,sp:.12});
  nrPhone(nrP.ph[0],nrP.ph[1],1,{screen:fin>.5?'ok':'dots',t,on:act('ue')||fin>.5,col:fin>.5?GREEN:GOLD});
  for(let i=0;i<7;i++){const on=u>=T0+i*DT,now=cur===i&&run;circ(400+i*80,606,17,now?GOLD:(on?TEAL:'#253044'),{glow:now?GOLD:null});txt(String(i+1),400+i*80,606,16,on?'#0b1220':DIM,{w:900})}
  if(run)pill(ST[cur][1],640,660,GOLD,{size:20});if(u>=end)pill('道ができた。動画が流れはじめる',640,660,GREEN,{a:seg(u,end,end+.5),size:20});
  pill('だれが、だれに頼むかだけを見る',640,160,TEAL,{a:seg(u,.3,.9)*(1-seg(u,3,3.5)),size:18})},'road');
cap(.3,3.4,'最初の接続（Attach）で、装置が呼ばれる順番を見よう。');cap(3.6,7.8,'管理係が、台帳と端末に確かめて、居場所を登録する。');cap(8,12.2,'そして道をつくり、ルール係の決まりをもらい、端末へ返事を戻す。');
for(let i=0;i<7;i++)ev(1+i*1.5,'tick');ev(11.6,'up');

// ===== 10 取りちがい：3 つを小さな動きで =====
scene(10,'つまずきやすい取りちがい',TAGN,(u,d,t)=>{bgPlant(t);
  const X=[227,640,1053],CY=[TEAL,GOLD,BLUE];
  X.forEach((cx,i)=>{const a=out(seg(u,.2+i*.2,.8+i*.2));card(cx-192,176,384,448,CY[i],a,0)});
  const NW={w:140,h:66,size:22};
  // 1 決める ≠ 実行する
  {const cx=X[0],a=out(seg(u,.4,1)),L=[cx-98,306],Rr=[cx+98,306],k=seg(u,1.2,2.4),st=seg(u,2.5,3);
   txt('決める ≠ 実行する',cx,214,28,TEAL,{w:900,a});
   line(L[0]+70,L[1],Rr[0]-70,Rr[1],BLUE,2.5,{a:a*.5,dash:[4,6]});
   nrBox(L,'ルール係','',BLUE,a,Object.assign({},NW,{hl:u>2.9&&u<3.3}));nrBox(Rr,'出口役','',GOLD,a,Object.assign({},NW,{hl:(st>0&&st<1)||(u>3.3&&u<3.7)}));
   if(k<1)nrTok(L[0]+70+(Rr[0]-L[0]-140)*ease(k),L[1],a,BLUE,.62);else nrTok(Rr[0],Rr[1]+64,1,BLUE,.62);
   if(st>0&&st<1)ring(Rr[0],Rr[1],40+st*34,GOLD,1-st,3);
   txt('決めた',L[0],L[1]+56,19,BLUE,{w:900,a:seg(u,.8,1.4)});txt('実行する',Rr[0],Rr[1]+110,19,GOLD,{w:900,a:st});
   // 実行：通さない
   if(st>0){rr(Rr[0]-4,Rr[1]+132,10,54,3,{fill:RED,a:st,glow:RED});for(let i=0;i<3;i++){const p=((t*.4)+i/3)%1,xx=Rr[0]+84-p*74;if(xx>Rr[0]+8)nrBlk(xx,Rr[1]+160,GOLD,st*Math.min(1,(1-p)*5,p*5))}}
   txt('効かないときは、',cx,518,20,INK,{w:700,a:seg(u,2.8,3.4)});txt('どちらで止まったかを分けて見る',cx,548,20,INK,{w:700,a:seg(u,2.8,3.4)})}
  // 2 アドレスは出口役
  {const cx=X[1],a=out(seg(u,.6,1.2)),L=[cx-98,306],Rr=[cx+98,306],k=seg(u,4.6,5.7),sh=seg(u,4,4.4);
   txt('アドレスは出口役',cx,214,28,GOLD,{w:900,a});
   nrBox(L,'中継役','',GOLD,a,NW);nrBox(Rr,'出口役','',GOLD,a,Object.assign({},NW,{hl:k>0&&k<1}));
   rr(L[0]-46,L[1]+54,92,36,8,{stroke:RED,lw:2,dash:[5,5],a:sh});txt('IP',L[0],L[1]+73,19,RED,{w:900,a:sh});line(L[0]-40,L[1]+58,L[0]+40,L[1]+88,RED,4,{a:sh});line(L[0]+40,L[1]+58,L[0]-40,L[1]+88,RED,4,{a:sh});
   txt('渡さない',L[0],L[1]+116,20,RED,{w:900,a:sh});
   const q=along([[Rr[0],Rr[1]+40],[Rr[0],440]],ease(k));if(k>0&&k<1){rr(q[0]-34,q[1]-17,68,34,8,{fill:'#10281c',stroke:GREEN,lw:2.5,glow:GREEN,blur:10});txt('IP',q[0],q[1]+1,19,GREEN,{w:900})}
   nrPhone(Rr[0],500,a,{s:.8,screen:k>=1?'ok':'dark',col:k>=1?GREEN:DIM,on:k>=1});
   txt('渡す',Rr[0],Rr[1]+84,20,GREEN,{w:900,a:seg(u,5.4,5.9)*(k>=1?0:1)})}
  // 3 計算は台帳、照合は管理係
  {const cx=X[2],a=out(seg(u,.8,1.4)),L=[cx-98,306],Rr=[cx+98,306],k=seg(u,6.7,7.6),k2=seg(u,7,7.9),mg=ease(seg(u,8.1,8.6)),m=seg(u,8.6,9);
   txt('計算は台帳、照合は管理係',cx,214,24,BLUE,{w:900,a});
   nrBox(L,'台帳','',BLUE,a,NW);nrBox(Rr,'管理係','',BLUE,a,Object.assign({},NW,{hl:m>0}));
   const ax=cx-34+34*mg;
   if(k>0){const q=k<1?along([[L[0]+30,L[1]+34],[cx-34,430]],ease(k)):[ax,430];nrTok(q[0],q[1],1,GOLD,.6)}
   const bx=cx+34-34*mg;if(k2>0){const q=k2<1?along([[Rr[0]-10,520],[cx+34,430]],ease(k2)):[bx,430];nrTok(q[0],q[1],1,GREEN,.6)}
   nrPhone(Rr[0]-10,540,a,{s:.7,screen:'dark',col:GREEN});
   txt('答えを作る',L[0],L[1]+58,20,GOLD2,{w:900,a:seg(u,6.4,7)});txt('見くらべる',cx,478,20,INK,{w:900,a:seg(u,7.6,8.2)});check(cx+86,430,28,GREEN,m)}
  },'bright');
cap(.4,3.6,'決めるのはルール係、実行するのは出口役。');cap(3.8,6.4,'アドレスを渡すのは、中継役ではなく出口役。');cap(6.7,9.6,'答えを作るのは台帳、見くらべるのは管理係。');
ev(1.2,'tick');ev(2.5,'press');ev(4,'no');ev(5.6,'ok');ev(7.6,'tick');ev(8.6,'ok');

// ===== 11 終 =====
scene(7,'',TAGN,(u,d,t)=>{endcard(u,t,'制御の道と、データの道。','4Gコアの登場人物：分けて持つから、止まっても流れ続ける')},'bright');
cap(.8,6.6,'役割を分けたから、管理係が止まっても、すでにあるデータの道は流れ続ける。');ev(2,'big');
