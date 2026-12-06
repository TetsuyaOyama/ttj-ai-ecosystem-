const TAGG=['THE JOURNEY OF ELECTRICITY',GOLD];
// ---------- 部品 ----------
function gjNight(t,gy=560,moon=1){const g=x.createLinearGradient(0,0,0,gy);g.addColorStop(0,'#04070f');g.addColorStop(1,'#0c1a33');x.fillStyle=g;x.fillRect(0,0,W,gy);
  for(let i=0;i<60;i++)circ(rnd(i)*W,rnd(i+50)*(gy-200),rnd(i+7)*1.5+.4,'#dfe8ff',{a:(.35+.65*Math.abs(Math.sin(t*1.2+i)))*.7});
  if(moon){circ(1150,100,22,'#EFE3B8',{glow:GOLD2,blur:28});circ(1141,93,22,'#0a1428')}
  x.fillStyle='#07101c';x.fillRect(0,gy,W,H-gy);line(0,gy,W,gy,'rgba(92,195,199,.45)',2)}
function gjCity(x0,x1,gy,seed,lit=1){let px=x0,i=0;while(px<x1){const w=34+rnd(seed+i)*34,h=40+rnd(seed+i+90)*120;x.fillStyle='#0a1426';x.fillRect(px,gy-h,w,h);
  for(let r=0;r<Math.floor((h-8)/17);r++)for(let c=0;c<Math.floor((w-6)/13);c++){if(rnd(seed*7+i*13+r*3+c)>.45&&lit>0){x.fillStyle=`rgba(239,221,154,${.6*lit})`;x.fillRect(px+5+c*13,gy-h+8+r*17,6,8)}}
  px+=w+4;i++}}
function gjPlant(px,gy,s=1,u=0,a=1){x.save();x.globalAlpha*=a;x.translate(px,gy);x.scale(s,s);x.fillStyle='#101c30';x.strokeStyle='rgba(127,168,245,.85)';x.lineWidth=2;
  x.fillRect(-100,-90,130,90);x.strokeRect(-100,-90,130,90);x.fillRect(40,-175,26,175);x.strokeRect(40,-175,26,175);x.fillRect(-135,-60,35,60);x.strokeRect(-135,-60,35,60);
  for(let i=0;i<4;i++){x.fillStyle='rgba(239,221,154,.85)';x.fillRect(-90+i*28,-68,16,12)}
  x.restore();steam(px+53*s,gy-175*s,u,10,.7*s)}
function gjHouse(px,gy,s,lit=0,a=1){x.save();x.globalAlpha*=a;x.translate(px,gy);x.scale(s,s);
  if(lit>0){x.fillStyle=`rgba(239,221,154,${.07*lit})`;x.beginPath();x.arc(0,-50,88,0,7);x.fill()}
  x.fillStyle='#101c30';x.strokeStyle='rgba(200,214,235,.7)';x.lineWidth=2;x.fillRect(-50,-70,100,70);x.strokeRect(-50,-70,100,70);
  x.beginPath();x.moveTo(-62,-70);x.lineTo(0,-118);x.lineTo(62,-70);x.closePath();x.fillStyle='#16233a';x.fill();x.stroke();
  x.fillStyle=lit>0?mix('#1b2638',GOLD2,lit):'#1b2638';if(lit>0){x.shadowColor=GOLD2;x.shadowBlur=24*lit}x.fillRect(-40,-56,26,26);x.fillRect(14,-56,26,26);x.shadowBlur=0;
  x.fillStyle='#0a1426';x.fillRect(-8,-34,16,34);x.restore()}
function gjPole(px,gy,h,a=1){x.save();x.globalAlpha*=a;line(px,gy,px,gy-h,'#8a7a60',5);line(px-26,gy-h+14,px+26,gy-h+14,'#8a7a60',4);x.restore();for(const s of[-22,22])circ(px+s,gy-h+10,3,TEAL,{a})}
function gjPoleTr(px,py,a=1,hl=0){rr(px+8,py,22,34,6,{fill:'#4b5870',stroke:hl?GOLD:'#8793a8',lw:hl?3:2,a,glow:hl?GOLD:null});line(px+19,py,px+19,py-8,'#8793a8',3,{a})}
function gjCoilV(cx,y0,y1,n,col,r,a=1){for(let i=0;i<n;i++){const yy=y0+(y1-y0)*(i+.5)/n;x.save();x.globalAlpha*=a;x.strokeStyle=col;x.lineWidth=3.5;x.beginPath();x.ellipse(cx,yy,r,r*.32,0,0,7);x.stroke();x.restore()}}
function gjXf(cx,cy,s,c1,c2,n1=4,n2=8,a=1){rr(cx-70*s,cy-55*s,140*s,110*s,10*s,{fill:'#56627a',a});rr(cx-40*s,cy-30*s,80*s,60*s,6*s,{fill:'#0a1526',a});gjCoilV(cx-55*s,cy-48*s,cy+48*s,n1,c1,25*s,a);gjCoilV(cx+55*s,cy-48*s,cy+48*s,n2,c2,25*s,a)}
function gjFlow(pts,t,n,sp,col,r=5,a=1){for(let j=0;j<n;j++){const q=along(pts,((t*sp)+j/n)%1);circ(q[0],q[1],r,col,{glow:col,blur:12,a})}}
function gjWire(xa,ya,xb,yb,s,col,lw,o={}){x.save();x.globalAlpha*=o.a??1;if(o.glow){x.shadowColor=col;x.shadowBlur=o.blur||12}if(o.dash)x.setLineDash(o.dash);x.strokeStyle=col;x.lineWidth=lw;x.lineCap='round';x.beginPath();x.moveTo(xa,ya);x.quadraticCurveTo((xa+xb)/2,(ya+yb)/2+2*s,xb,yb);x.stroke();x.restore()}
function gjDots(xa,ya,xb,yb,s,n,sp,t,col,r=4,a=1){for(let j=0;j<n;j++){const k=((t*sp)+j/n)%1,px=xa+(xb-xa)*k,py=ya+(yb-ya)*k+4*s*k*(1-k);circ(px,py,r,col,{glow:col,blur:10,a})}}
function gjPyl(px,gy,h,o={}){const a=o.a??1,w0=h*.17,w1=h*.035,hb=h*.9,n=6;x.save();x.globalAlpha*=a;x.strokeStyle='rgba(200,214,235,.85)';x.lineWidth=o.lw||2;x.beginPath();
  x.moveTo(px-w0,gy);x.lineTo(px-w1,gy-hb);x.moveTo(px+w0,gy);x.lineTo(px+w1,gy-hb);x.moveTo(px-w1,gy-hb);x.lineTo(px,gy-h);x.lineTo(px+w1,gy-hb);
  for(let i=0;i<=n;i++){const f=i/n,yy=gy-hb*f,ww=w0+(w1-w0)*f;x.moveTo(px-ww,yy);x.lineTo(px+ww,yy);if(i<n){const f2=(i+1)/n,y2=gy-hb*f2,w2=w0+(w1-w0)*f2;x.moveTo(px-ww,yy);x.lineTo(px+w2,y2);x.moveTo(px+ww,yy);x.lineTo(px-w2,y2)}}
  for(const f of[.6,.72,.84]){const yy=gy-h*f,ww=h*.17;x.moveTo(px-ww,yy);x.lineTo(px+ww,yy)}x.stroke();x.restore()}
const GJARM=[.6,.72,.84];
function gjRidge(xx,base,amp,ph){return base-amp*(.5+.3*Math.sin(xx*.0055+ph)+.2*Math.sin(xx*.0131+ph*2.3))}
function gjMount(scroll,base,amp,ph,col,par){x.fillStyle=col;x.beginPath();x.moveTo(0,H);for(let px=0;px<=W;px+=10)x.lineTo(px,gjRidge(px+scroll*par,base,amp,ph));x.lineTo(W,H);x.closePath();x.fill()}
function gjBreaker(px,py,open,col,a=1){circ(px-18,py,4,col,{a});circ(px+18,py,4,col,{a});if(open)line(px-18,py,px+12,py-18,col,3,{a});else line(px-18,py,px+18,py,col,3,{a})}
function gjFactory(px,gy,s,a=1){x.save();x.globalAlpha*=a;x.translate(px,gy);x.scale(s,s);x.fillStyle='#101c30';x.strokeStyle='rgba(127,168,245,.85)';x.lineWidth=2;
  x.beginPath();x.moveTo(-80,0);x.lineTo(-80,-70);x.lineTo(-40,-100);x.lineTo(-40,-70);x.lineTo(0,-100);x.lineTo(0,-70);x.lineTo(40,-100);x.lineTo(40,0);x.closePath();x.fill();x.stroke();
  x.fillRect(48,-130,22,130);x.strokeRect(48,-130,22,130);for(let i=0;i<4;i++){x.fillStyle='rgba(239,221,154,.8)';x.fillRect(-68+i*26,-50,14,12)}x.restore()}
function gjTrain(px,gy,s,a=1){x.save();x.globalAlpha*=a;x.translate(px,gy);x.scale(s,s);for(let i=0;i<2;i++){const o=i*86;x.fillStyle='#1d3458';x.strokeStyle=BLUE;x.lineWidth=2;x.beginPath();x.roundRect(o-40,-56,80,44,8);x.fill();x.stroke();x.fillStyle='rgba(239,221,154,.85)';x.fillRect(o-30,-46,14,14);x.fillRect(o-8,-46,14,14);x.fillRect(o+14,-46,14,14);circ(o-22,-8,6,'#39424f');circ(o+22,-8,6,'#39424f')}
  line(40,-56,40,-76,INK,2);line(30,-76,52,-76,INK,3);x.restore()}
function gjRotor(px,py,r,t,sp,col=GOLD,a=1){circ(px,py,r,col,{stroke:1,lw:4,a});x.save();x.globalAlpha*=a;x.translate(px,py);x.rotate(t*sp);for(let i=0;i<4;i++){x.rotate(1.5708);line(0,0,r-6,0,col,5)}x.restore();circ(px,py,8,INK,{a})}
function gjNote(a=1){txt('数字は説明用のイメージ',1250,628,13,DIM,{al:'right',a})}

// ---------- 1 題 ----------
scene(6,'',TAGG,(u,d,t)=>{gjNight(t,610);gjCity(760,1280,610,3,seg(u,.5,2));gjPlant(130,610,.9,u);
  const xs=[330,540,740,930],hs=[170,145,125,110];xs.forEach((px,i)=>gjPyl(px,610,hs[i],{a:seg(u,.3+i*.2,1)}));
  for(let i=0;i<xs.length-1;i++)for(const f of GJARM){const ya=610-hs[i]*f,yb=610-hs[i+1]*f;gjWire(xs[i],ya,xs[i+1],yb,10,'rgba(240,117,106,.8)',2);gjDots(xs[i],ya,xs[i+1],yb,10,3,.4,t,GOLD2,3)}
  title('電気の道のり','発電所からコンセントまで',seg(u,.6,1.6),{y:170,size:80})},'warm');
cap(.8,5.6,'夜の町に明かりがともる。その電気は、遠くの発電所から旅をして届く。');ev(.6,'ding');

// ---------- 2 発電所の出口 ----------
scene(12,'発電所の出口：まず電圧を上げる',TAGG,(u,d,t)=>{bgPlant(t);line(0,560,W,560,'rgba(92,195,199,.35)',2);
  gjRotor(190,360,64,t,3,GREEN,seg(u,.3,1));txt('発電機',190,462,22,INK,{w:900,a:seg(u,.3,1)});
  const a1=seg(u,1,1.8);line(256,360,428,360,GREEN,5,{a:a1,glow:GREEN});if(u>1.5)gjFlow([[256,360],[428,360]],t,4,.5,GOLD2,5,a1);
  const a2=seg(u,2.5,3.3);gjXf(560,360,1.3,GREEN,RED,4,8,a2);txt('変圧器（昇圧）',560,452,22,INK,{w:900,a:a2});
  pill('出口は、比較的低い電圧',230,265,GREEN,{a:seg(u,1.5,2.2),size:19});
  pill('すぐとなりで、電圧を上げる',560,255,GOLD,{a:seg(u,4,4.6),size:19});
  const pr=seg(u,6,9);path([[690,360],[880,360],[1090,306]],pr,RED,6,{glow:RED});gjPyl(1090,560,300,{a:seg(u,5.5,6.5)});
  if(pr>.95)gjFlow([[690,360],[880,360],[1090,306]],t,4,.45,GOLD2,5);
  pill('高い電圧で、送り出す',900,300,RED,{a:seg(u,7.5,8.2),size:19});
  const bh=(v,c,px,l,aa)=>{rr(px-14,530-v,28,v,5,{fill:c,a:aa});txt(l,px,550,15,c,{w:900,a:aa})};bh(36,GREEN,330,'低め',a1);bh(120,RED,830,'高い',seg(u,7,8))},'warm');
cap(.5,6,'発電機の電気は、出口では、比較的低い電圧だ。');cap(6.3,11.5,'そのままでは遠くへ運べない。すぐとなりの変圧器で、電圧を高く上げる。');ev(2.6,'tick');ev(6.2,'up');ev(9,'ok');

// ---------- 3 超高圧の送電線 ----------
scene(14,'超高圧の送電線：山を越えて遠くへ',TAGG,(u,d,t)=>{const sc=u*70+200,gy=600;
  const g=x.createLinearGradient(0,0,0,gy);g.addColorStop(0,'#070d1c');g.addColorStop(.7,'#1b2347');g.addColorStop(1,'#4a3550');x.fillStyle=g;x.fillRect(0,0,W,H);
  for(let i=0;i<50;i++)circ(rnd(i)*W,rnd(i+50)*300,rnd(i+7)*1.4+.4,'#dfe8ff',{a:(.3+.6*Math.abs(Math.sin(t+i)))*.6});
  gjMount(sc,470,150,.4,'#0e1a33',.35);gjMount(sc,540,110,1.6,'#0a1428',.7);gjMount(sc,610,70,2.8,'#07101c',1);
  const SP=400,n0=Math.floor(sc/SP)-1,P=[];for(let n=n0;n<n0+5;n++){const wx=n*SP,sx=wx-sc,gyy=gjRidge(wx,610,70,2.8)+2;P.push([sx,gyy])}
  for(let i=0;i<P.length-1;i++)GJARM.forEach(f=>{const ya=P[i][1]-210*f,yb=P[i+1][1]-210*f;gjWire(P[i][0],ya,P[i+1][0],yb,22,'rgba(240,117,106,.9)',3,{glow:RED,blur:8});gjDots(P[i][0],ya,P[i+1][0],yb,22,3,.45,t,GOLD2,4)});
  P.forEach(p=>gjPyl(p[0],p[1],210,{lw:2.5}));
  const a1=seg(u,.8,1.6);big('500 kV',450,125,56,RED,a1);big('275 kV',830,125,56,RED,seg(u,7,7.8));txt('超高圧の送電線',640,190,24,GOLD2,{w:700,a:a1});
  pill('遠くへ、大量に',640,235,TEAL,{a:seg(u,4,4.6),size:18})},'road');
cap(.5,7,'高く上げた電気は、超高圧の送電線で、山を越えて遠くへ運ばれる。');cap(7.3,13.5,'500 kV や 275 kV。大量の電気を遠くへ運ぶ道だ。');ev(1,'whoosh');ev(4,'tick');ev(7.2,'up');

// ---------- 4 電圧の階段 ----------
const GJS=[['500 kV','超高圧の送電','発電所で昇圧'],['275 kV','超高圧の送電','変電所'],['154 kV','送電線','変電所'],['66 kV','送電線','変電所'],['6.6 kV','配電線','配電用変電所'],['100 V・200 V','家庭','柱上変圧器']];
scene(15,'電圧の階段：段々に、おりる',TAGG,(u,d,t)=>{bgPlant(t);
  const top=i=>180+i*56,bx=i=>70+i*185,cx=i=>bx(i)+90;
  GJS.forEach((s,i)=>{const a=out(seg(u,.5+i*.9,1.3+i*.9)),c=mix(RED,GREEN,i/5),hh=(560-top(i))*a;rr(bx(i),560-hh,180,hh,10,{fill:'rgba(8,16,30,.94)',stroke:c,lw:3,a:Math.min(1,a*2)});
    if(a>.9){txt(s[0],cx(i),top(i)+34,i===5?24:28,c,{w:900});txt(s[1],cx(i),top(i)+68,16,INK,{w:700})}});
  const p=seg(u,2,13)*5,idx=Math.min(4,Math.floor(p)),f=p>=5?1:p-idx,ff=ease(clamp((f-.3)/.7)),bxp=cx(idx)+(cx(idx+1)-cx(idx))*ff,byp=top(idx)-14+(top(idx+1)-top(idx))*ff-Math.sin(Math.PI*ff)*22;
  circ(bxp,byp,10,GOLD,{glow:GOLD,blur:24});circ(bxp,byp,4,'#fff');
  GJS.forEach((s,i)=>{const sa=seg(u,2+i*2.2-.4,2+i*2.2+.2)*(i===0?1:1);if(i===0){pill(s[2],cx(0),top(0)-78,GOLD,{a:seg(u,1,1.6),size:15});return}pill(s[2],cx(i),top(i)-78,GOLD,{a:seg(u,2+(i-1)*2.2+1.2,2+(i-1)*2.2+1.8),size:15})});
  txt('電圧の階級は、地域や系統で違います',640,605,17,DIM,{w:700,a:seg(u,11,12)})},'bright');
cap(.5,7.4,'電圧は、階段をおりるように、少しずつ下がっていく。500、275、154、66 kV。');cap(7.7,14.5,'その先は 6.6 kV、そして家の 100 V・200 V。段ごとに、変電所などで下げる。');ev(1.5,'tick');ev(5,'down');ev(8.5,'down');ev(12,'down');ev(13.5,'ok');

// ---------- 5 変電所 ----------
scene(12,'変電所：電圧を下げ、道を分ける',TAGG,(u,d,t)=>{bgPlant(t);
  rr(250,150,700,360,18,{stroke:DIM,lw:2,dash:[8,8]});txt('変電所',274,172,18,DIM,{al:'left',w:900});
  const a1=seg(u,.4,1.2),inL=[[40,330],[430,330]];line(40,330,430,330,RED,7,{a:a1,glow:RED});gjFlow(inL,t,6,.4,GOLD2,5,a1);
  const a2=seg(u,1.6,2.4);gjXf(520,330,1.3,RED,GOLD,8,4,a2);txt('変圧器',520,432,20,INK,{w:900,a:a2});pill('電圧を下げる',520,225,GOLD,{a:seg(u,3,3.6),size:18});
  line(612,330,720,330,GOLD,6,{a:a2,glow:GOLD});line(720,190,720,470,GOLD,8,{a:a2,glow:GOLD});
  const ys=[190,330,470],open=u>6.5&&u<9.5,names=['町へ','別の町へ','工場へ'];
  ys.forEach((yy,i)=>{const op=i===2&&open;const aa=seg(u,3.2+i*.3,4);line(720,yy,832,yy,GOLD,4,{a:aa});line(868,yy,1240,yy,op?DIM:GOLD,4,{a:aa,dash:op?[4,8]:null});gjBreaker(850,yy,op,op?RED:GOLD2,aa);txt(names[i],1170,yy-24,17,DIM,{w:700,a:aa});
    if(u>3.6){gjFlow([[612,330],[720,330]],t,3,.5,'#fff',4,a2);if(i===1)gjFlow([[720,330],[720,330]],t,0,1,'#fff');gjFlow([[720,yy],[op?850:1240,yy]],t,op?3:6,.4,'#fff',4,aa*(op?1:1))}});
  gjFlow([[720,330],[720,190]],t,3,.4,'#fff',4,seg(u,3.6,4.2));gjFlow([[720,330],[720,470]],t,3,.4,'#fff',4,seg(u,3.6,4.2));
  pill('道を分ける交差点',840,262,TEAL,{a:seg(u,4.6,5.2),size:18});
  if(open)pill('スイッチを開けば、その道は止まる',1010,420,RED,{a:seg(u,6.5,7)*(1-seg(u,9,9.5)),size:17})},'cool');
cap(.5,6,'変電所は、電圧を下げる場所。そして、電気の道を分ける交差点でもある。');cap(6.3,11.5,'スイッチを切りかえて、どの道に流すかを決める。');ev(2,'whoosh');ev(4.5,'down');ev(6.6,'click');ev(9.6,'click');

// ---------- 6 途中で降りる客 ----------
scene(12,'途中で降りる客：高い電圧のまま受ける',TAGG,(u,d,t)=>{bgPlant(t);line(0,560,W,560,'rgba(92,195,199,.35)',2);
  const main=[[40,210],[1000,210]];line(40,210,1000,210,'rgba(240,117,106,.25)',16);line(40,210,1000,210,RED,6,{glow:RED});gjFlow(main,t,10,.22,GOLD2,5);txt('高い電圧の線',140,172,19,RED,{w:900});
  const fa=seg(u,.6,1.4),ra=seg(u,.8,1.6),ta=seg(u,1,1.8);
  gjFactory(250,560,1.2,fa);line(250,210,250,420,RED,5,{a:fa,glow:RED});gjFlow([[250,210],[250,420]],t,3,.4,GOLD2,4,fa);rr(228,420,44,24,5,{fill:'#4b5870',stroke:RED,lw:2,a:fa});
  const ty=470;line(640,210,640,ty,RED,5,{a:ra,glow:RED});gjFlow([[640,210],[640,ty]],t,3,.4,GOLD2,4,ra);line(480,ty,820,ty,RED,2.5,{a:ra});line(40,560,1240,560,'#2a3345',2,{a:.0});
  line(470,560,830,560,'#56627a',3,{a:ra});const tx=650+Math.sin(t*.9)*120;gjTrain(tx,556,1,ra);
  const sa=seg(u,1.2,2);line(1000,210,1000,300,RED,5,{a:ta,glow:RED});gjFlow([[1000,210],[1000,300]],t,3,.4,GOLD2,4,ta);rr(940,300,120,62,10,{fill:'rgba(8,16,30,.94)',stroke:TEAL,lw:2.5,a:ta,glow:TEAL});txt('変電所',1000,331,19,INK,{w:900,a:ta});
  line(1000,362,1000,450,GREEN,4,{a:ta});line(900,450,1110,450,GREEN,4,{a:ta});[900,1000,1100].forEach(hx=>{line(hx,450,hx,490,GREEN,3,{a:ta});gjHouse(hx,560,.5,seg(u,8,9.5),ta)});gjFlow([[1000,362],[1000,450],[1100,450]],t,4,.35,'#fff',3.5,ta);
  txt('大きな工場',250,596,20,INK,{w:900,a:fa});txt('鉄道',640,596,20,INK,{w:900,a:ra});txt('町',1000,596,20,INK,{w:900,a:ta});
  const h1=win(u,2.4,5.4,.4),h2=win(u,5.4,8.4,.4),h3=win(u,8.4,11.4,.4);ring(250,310,60,GOLD,h1);ring(640,330,70,GOLD,h2);ring(1000,330,86,GOLD,h3);
  pill('高い電圧のまま受ける',392,330,GOLD,{a:seg(u,2.4,3),size:16});pill('高い電圧のまま受ける',812,330,GOLD,{a:seg(u,5.4,6),size:16});pill('ここで下げて、町へ',1160,330,GREEN,{a:seg(u,8.4,9),size:16})},'road');
cap(.5,6,'電気を使う人は、途中で降りていく。大きな工場や鉄道は、高い電圧のまま受ける。');cap(6.3,11.5,'残りは変電所へ進み、そこで電圧を下げて、町へ向かう。');ev(2.4,'tick');ev(5.4,'tick');ev(8.4,'down');

// ---------- 7 町の中 ----------
scene(14,'町の中：電柱の上で、家庭の電圧に',TAGG,(u,d,t)=>{gjNight(t,560,0);
  const px=[170,430,690,950,1210],hx=[300,560,820,1080],gy=560,ph=300,ty=gy-ph+14;
  gjWire(0,ty,1280,ty,0,GOLD,3,{glow:GOLD});gjDots(0,ty,1280,ty,0,12,.12,t,'#fff',3.5);
  px.forEach((p,i)=>{gjPole(p,gy,ph);gjPoleTr(p,gy-ph+44,1,i===1&&u>2&&u<9?1:0)});
  hx.forEach((h,i)=>{const lit=seg(u,3.5+i*1.6,4.5+i*1.6);const pp=px[i];gjHouse(h,gy,1.0,lit);const sx=pp+19,sy=gy-ph+78;gjWire(sx,sy,h-30,gy-112,8,GREEN,2.5,{a:seg(u,3,3.6)});if(u>3.5)gjDots(sx,sy,h-30,gy-112,8,3,.35,t,'#fff',3,seg(u,3,3.6))});
  const a1=seg(u,1,1.8);rr(70,80,430,100,16,{fill:'rgba(8,16,30,.94)',stroke:GOLD,lw:3,a:a1});txt('電柱の上の変圧器',100,114,22,GOLD,{al:'left',w:900,a:a1});txt('6.6 kV を、100 V・200 V に下げる',100,152,19,INK,{al:'left',w:700,a:a1});
  arrow(330,182,430,ty+44,GOLD,{a:seg(u,2,2.8),lw:3});
  pill('6.6 kV の配電線',930,ty-30,GOLD,{a:seg(u,1.4,2),size:16});pill('家の中は、100 V・200 V',640,610,GREEN,{a:seg(u,9,9.8),size:19})},'warm');
cap(.5,7,'町に入ると、電柱の上の変圧器が、6.6 kV を 100 V・200 V に下げる。');cap(7.3,13.5,'こうして、家のコンセントと明かりに届く。');ev(3,'down');ev(5,'ping');ev(7.5,'ping');ev(10,'ping');

// ---------- 8 網 ----------
const GN={G1:[120,230],G2:[120,470],S1:[420,190],S2:[420,340],S3:[420,490],S4:[760,260],S5:[760,430],T:[1110,345]};
const GE=[['G1','S1'],['G1','S2'],['G2','S2'],['G2','S3'],['S1','S4'],['S2','S4'],['S2','S5'],['S3','S5'],['S4','T'],['S5','T']];
const GRA=['G1','S1','S4','T'],GRA2=['G1','S2','S4','T'],GRB=['G2','S3','S5','T'];
function gjRoute(r,t,a,n=4){const pts=r.map(k=>GN[k]);path(pts,1,GOLD,5,{a:a*.8,glow:GOLD});gjFlow(pts,t,n,.28,'#fff',4.5,a)}
scene(13,'道は網：1 か所が切れても、届く',TAGG,(u,d,t)=>{bgPlant(t);
  const cut=u>5.5;GE.forEach(e=>{const A_=GN[e[0]],B_=GN[e[1]],isCut=e[0]==='S1'&&e[1]==='S4';if(isCut&&cut)line(A_[0],A_[1],B_[0],B_[1],RED,3,{dash:[6,8],a:.8});else line(A_[0],A_[1],B_[0],B_[1],'rgba(147,160,181,.45)',3)});
  const ra=1-seg(u,5.5,6.2),ra2=seg(u,6.2,7.2);if(ra>0)gjRoute(GRA,t,ra);if(ra2>0)gjRoute(GRA2,t,ra2);gjRoute(GRB,t,1,3);
  const mx=(GN.S1[0]+GN.S4[0])/2,my=(GN.S1[1]+GN.S4[1])/2;if(cut){txt('×',mx,my,54,RED,{w:900,a:.9,glow:RED});if(u<6.4)ring(mx,my,20+(u-5.5)*80,RED,1-(u-5.5)/.9)}
  for(const k of['G1','G2']){gjPlant(GN[k][0]-10,GN[k][1]+40,.32,u);}
  txt('発電所',110,GN.G1[1]+58,16,INK,{w:700});txt('発電所',110,GN.G2[1]+58,16,INK,{w:700});
  for(const k of['S1','S2','S3','S4','S5']){const p=GN[k],dim=k==='S1'&&cut;circ(p[0],p[1],20,'rgba(8,16,30,.95)');circ(p[0],p[1],20,dim?DIM:TEAL,{stroke:1,lw:3,glow:dim?null:TEAL});circ(p[0],p[1],6,dim?DIM:TEAL)}
  txt('変電所',GN.S2[0]-52,GN.S2[1]+34,15,DIM,{w:700});
  for(let i=0;i<3;i++)gjHouse(GN.T[0]-50+i*50,GN.T[1]+34+(i%2)*8,.42,1);txt('町',GN.T[0],GN.T[1]+60,17,INK,{w:900});
  pill('いちばんの道が、切れた',mx+20,mx>0?112:112,RED,{a:win(u,5.6,9,.4),size:18});pill('別の道を回って、町の明かりは消えない',640,606,GREEN,{a:seg(u,8,8.8),size:19})},'cool');
cap(.5,6.4,'電気の道は、1 本ではなく、網のようにつながっている。');cap(6.7,12.5,'1 か所が切れても、別の道を回って、電気は届く。');ev(5.5,'alarm');ev(7,'whoosh');ev(9,'ok');

// ---------- 9 しめ ----------
scene(7,'',TAGG,(u,d,t)=>{endcard(u,t,'上げて、運んで、段々に下げる。','発電所からコンセントまで')},'bright');
cap(.8,6.5,'電気は、作った瞬間に使われる。ためずに運ぶ、大きな網だ。');ev(2,'big');
