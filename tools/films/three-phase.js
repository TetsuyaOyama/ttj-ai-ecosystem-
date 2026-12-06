const TAGP=['THREE-PHASE POWER',GOLD];
const TPC=[GOLD,TEAL,RED],TPN=['A相','B相','C相'],TP3=Math.PI*2/3;
// ---------- 部品 ----------
function tpW(k,px,sh,lam){return Math.sin((px-sh)*Math.PI*2/lam-k*TP3)}
function tpWave(k,x0,x1,y0,amp,sh,lam,a=1,lw=4){curve(px=>y0-amp*tpW(k,px,sh,lam),x0,x1,TPC[k],a,lw,100)}
function tpRotorMag(px,py,r,th,a=1){x.save();x.globalAlpha*=a;x.translate(px,py);x.rotate(th);x.beginPath();x.arc(0,0,r,-Math.PI/2,Math.PI/2);x.closePath();x.fillStyle=RED;x.fill();x.beginPath();x.arc(0,0,r,Math.PI/2,Math.PI*1.5);x.closePath();x.fillStyle=BLUE;x.fill();x.restore();
  txt('N',px+Math.cos(th)*r*.5,py+Math.sin(th)*r*.5,24,INK,{w:900,a});txt('S',px-Math.cos(th)*r*.5,py-Math.sin(th)*r*.5,24,INK,{w:900,a});circ(px,py,r,INK,{stroke:1,lw:2,a:a*.7})}
function tpCoil(cx,cy,R,al,k,glow,a=1){x.save();x.globalAlpha*=a;x.translate(cx+Math.cos(al)*R,cy+Math.sin(al)*R);x.rotate(al+Math.PI/2);const c=TPC[k];x.shadowColor=c;x.shadowBlur=glow*26;x.fillStyle=mix('#0e1a2e',c,.15+.75*glow);x.beginPath();x.roundRect(-38,-22,76,44,8);x.fill();x.shadowBlur=0;x.strokeStyle=c;x.lineWidth=3;x.stroke();
  x.strokeStyle='rgba(0,0,0,.45)';x.lineWidth=2;for(let i=-3;i<=3;i++){x.beginPath();x.moveTo(i*10,-18);x.lineTo(i*10,18);x.stroke()}x.restore()}
function tpStator(cx,cy,Ro,Ri,a=1){circ(cx,cy,Ro,'#56627a',{a});circ(cx,cy,Ri,'#0a1526',{a});circ(cx,cy,Ro,INK,{stroke:1,lw:2,a:a*.5})}
function tpScope(x0,x1,y0,amp,tnow,span,w,off,a=1,lw=3){axes(x0,y0+amp+20,x1-x0,2*amp+40,'時間','',a);line(x0,y0,x1,y0,DIM,1.5,{a:a*.6,dash:[4,6]});for(let k=0;k<3;k++){const al=-Math.PI/2+k*TP3;curve(px=>{const tt=tnow-(x1-px)/(x1-x0)*span;return y0-amp*Math.cos(w*tt-al)},x0,x1,TPC[k],a,lw,120)}line(x1,y0-amp-14,x1,y0+amp+14,INK,2,{a});txt('いま',x1,y0-amp-26,15,INK,{w:700,a})}
function tpWheel(px,py,r,ang,col,a=1){circ(px,py,r,col,{stroke:1,lw:4,a});x.save();x.globalAlpha*=a;x.translate(px,py);x.rotate(ang);for(let i=0;i<4;i++){x.rotate(1.5708);line(0,0,r-6,0,col,5)}x.restore();circ(px,py,7,INK,{a})}
function tpHouse(px,gy,s,lit=1,a=1){x.save();x.globalAlpha*=a;x.translate(px,gy);x.scale(s,s);x.fillStyle='#101c30';x.strokeStyle='rgba(200,214,235,.7)';x.lineWidth=2;x.fillRect(-50,-70,100,70);x.strokeRect(-50,-70,100,70);
  x.beginPath();x.moveTo(-62,-70);x.lineTo(0,-118);x.lineTo(62,-70);x.closePath();x.fillStyle='#16233a';x.fill();x.stroke();x.fillStyle=mix('#1b2638',GOLD2,lit);if(lit>0){x.shadowColor=GOLD2;x.shadowBlur=20*lit}x.fillRect(-40,-56,26,26);x.fillRect(14,-56,26,26);x.shadowBlur=0;x.fillStyle='#0a1426';x.fillRect(-8,-34,16,34);x.restore()}
function tpNote(a=1){txt('数字は説明用のイメージ',1250,628,13,DIM,{al:'right',a})}
function tpGen(px,py,r,t,a=1,col=GREEN){circ(px,py,r,'rgba(8,16,30,.95)',{a});circ(px,py,r,col,{stroke:1,lw:3,a,glow:col});curve(xx=>py-r*.35*Math.sin((xx-px)/r*Math.PI*1.6),px-r*.6,px+r*.6,col,a,2.5,30)}

// ---------- 1 題 ----------
scene(6,'',TAGP,(u,d,t)=>{bgPlant(t);const a=seg(u,.4,1.2);for(let k=0;k<3;k++)tpWave(k,0,W,500,80,u*150,560,a,5);title('三相交流','3 本の線で、とぎれなく送る',seg(u,.6,1.6),{y:210,size:84})},'cool');
cap(.8,5.6,'送電線は、なぜ 3 本ずつなのだろう。そこには、交流のしくみがある。');ev(.6,'ding');

// ---------- 2 交流は波 ----------
scene(12,'交流は、波になった電気',TAGP,(u,d,t)=>{bgPlant(t);const lam=380,sh=u*130,y0=290,amp=110,a=seg(u,.3,1);
  line(100,y0,1180,y0,DIM,1.5,{a,dash:[4,6]});curve(px=>y0-amp*Math.sin((px-sh)*Math.PI*2/lam),100,1180,GOLD,a,5,160);
  const ph=(640-sh)*Math.PI*2/lam,s=Math.sin(ph),my=y0-amp*s;line(640,y0,640,my,GOLD2,2,{dash:[4,5],a});circ(640,my,10,'#fff',{glow:GOLD,a});txt('いまの電気',640,y0-amp-34,18,INK,{w:700,a});
  line(300,500,980,500,DIM,6,{a});for(let j=0;j<11;j++)circ(300+j*68+46*Math.cos(ph),500,8,GOLD2,{glow:GOLD,blur:14,a});
  const dir=s>.12?1:(s<-.12?-1:0);if(dir)arrow(640-dir*40,452,640+dir*40,452,GOLD,{a,lw:5,h:16});txt('電気の向きが、行ったり来たり',640,556,22,INK,{w:900,a:seg(u,2,2.8)});
  pill('1 秒に 50 回か 60 回、くり返す',640,100,GOLD,{a:seg(u,6.5,7.3),size:24});pill('東日本 50 Hz　西日本 60 Hz',640,150,TEAL,{a:seg(u,8,8.8),size:19})},'cool');
cap(.5,6,'交流は、向きと大きさが、波のように変わる電気だ。');cap(6.3,11.5,'この行き来を、1 秒に 50 回か 60 回くり返す。東日本は 50 Hz、西日本は 60 Hz。');ev(2,'tick');ev(6.5,'tick');ev(9,'ok');

// ---------- 3 発電機の中 ----------
scene(12,'発電機の中：3 組のコイル',TAGP,(u,d,t)=>{bgPlant(t);const cx=350,cy=370,w=Math.PI*2*.55,th=w*u;
  tpStator(cx,cy,215,150);for(let k=0;k<3;k++){const al=-Math.PI/2+k*TP3,v=Math.cos(th-al),gl=clamp(.5+.5*v);tpCoil(cx,cy,185,al,k,gl,seg(u,.4+k*.5,1+k*.5));
    txt(TPN[k],cx+Math.cos(al)*252,cy+Math.sin(al)*252+(k===0?-4:6),22,TPC[k],{w:900,a:seg(u,.8+k*.5,1.4+k*.5)})}
  tpRotorMag(cx,cy,92,th);txt('回る磁石',cx,cy+128,17,INK,{w:700});
  tpScope(710,1210,330,100,u,3.2,w,0,seg(u,2,3));txt('各コイルに生まれる電気',960,160,20,INK,{w:900,a:seg(u,2,3)});
  pill('コイルを 120 度ずつずらして置く',960,540,GOLD,{a:seg(u,5,5.8),size:19});pill('磁石が近づくと、そのコイルに電気が生まれる',960,590,TEAL,{a:seg(u,8,8.8),size:17})},'tense');
cap(.5,6,'発電機の中では、磁石が回る。まわりには、3 組のコイルが置かれている。');cap(6.3,11.5,'コイルは 120 度ずつずらして置く。磁石が近づくたびに、順に電気が生まれる。');ev(2,'start');ev(6,'tick');ev(9,'tick');

// ---------- 4 3 つの波 ----------
scene(12,'3 つの波は、3 分の 1 周期ずつずれる',TAGP,(u,d,t)=>{bgPlant(t);const y0=360,amp=130,lam=520,sh=u*140;
  line(120,y0,1200,y0,DIM,1.5,{dash:[4,6]});for(let k=0;k<3;k++)tpWave(k,120,1200,y0,amp,sh,lam,seg(u,.4+k*.7,1+k*.7));
  [0,1,2].forEach(k=>{txt(TPN[k],72,150+k*36,22,TPC[k],{w:900,a:seg(u,.6+k*.7,1.2+k*.7)});circ(34,150+k*36,7,TPC[k],{glow:TPC[k]})});
  const pA=((sh+lam/4-150)%lam+lam)%lam+150,ps=[pA,pA+lam/3,pA+2*lam/3],b=seg(u,4.5,5.5);
  ps.forEach((p,k)=>circ(p,y0-amp,9,TPC[k],{glow:TPC[k],a:b}));
  const by=y0-amp-38;if(b>0){for(let k=0;k<2;k++){line(ps[k],by,ps[k+1],by,INK,2.5,{a:b});line(ps[k],by-8,ps[k],by+8,INK,2.5,{a:b});line(ps[k+1],by-8,ps[k+1],by+8,INK,2.5,{a:b})}txt('3 分の 1 周期（120 度）',(ps[0]+ps[1])/2,by-20,17,INK,{w:900,a:b})}
  const c=seg(u,8,9);if(c>0){const q=ps[0],ey=y0+amp+48;line(q,ey,q+lam,ey,GOLD,3,{a:c});line(q,ey-9,q,ey+9,GOLD,3,{a:c});line(q+lam,ey-9,q+lam,ey+9,GOLD,3,{a:c});txt('1 周期',q+lam/2,ey+24,18,GOLD,{w:900,a:c})}
  pill('A、B、C の順に、山がやってくる',640,100,GOLD,{a:seg(u,6,6.8),size:20})},'road');
cap(.5,6,'生まれる電気は、3 つの波になる。波は、3 分の 1 周期ずつ、ずれている。');cap(6.3,11.5,'A、B、C の順に、山がやってくる。この 3 つで 1 組だ。');ev(1.5,'tick');ev(5,'tick');ev(8,'ok');

// ---------- 5 足すとゼロ ----------
scene(12,'3 つを足すと、いつもゼロ',TAGP,(u,d,t)=>{bgPlant(t);const lam=420,sh=u*100,y0=210,amp=70,cur=150+((u*95)%800);
  line(120,y0,960,y0,DIM,1.5,{dash:[4,6]});for(let k=0;k<3;k++)tpWave(k,120,960,y0,amp,sh,lam,1,3.5);
  line(cur,110,cur,520,INK,2,{dash:[5,5],a:.8});const vs=[0,1,2].map(k=>tpW(k,cur,sh,lam));vs.forEach((v,k)=>circ(cur,y0-amp*v,7,TPC[k],{glow:TPC[k]}));
  txt('3 つの波',70,y0,17,INK,{w:900,al:'center'});
  line(120,440,960,440,DIM,1.5,{dash:[4,6]});curve(px=>440-70*(tpW(0,px,sh,lam)+tpW(1,px,sh,lam)+tpW(2,px,sh,lam)),120,960,'#ffffff',seg(u,2,3),6,140);txt('足した合計',70,440,17,INK,{w:900});circ(cur,440,8,'#fff',{glow:'#fff',a:seg(u,2,3)});
  txt('いつも ゼロ',540,500,26,GREEN,{w:900,a:seg(u,4,4.8),glow:GREEN});
  txt('いまの値',1120,120,18,INK,{w:900});line(1010,y0,1230,y0,DIM,1.5,{dash:[4,6]});vs.forEach((v,k)=>{const bx=1050+k*60;rr(bx-16,v>=0?y0-amp*v:y0,32,Math.abs(amp*v)+1,4,{fill:TPC[k]})});const sm=vs[0]+vs[1]+vs[2];rr(1210-16,y0-amp*sm,32,Math.abs(amp*sm)+2,4,{fill:'#fff'});txt('合計',1210,y0+95,16,INK,{w:900});txt('＝ 0',1210,y0+120,18,GREEN,{w:900,a:seg(u,4,4.8)});
  pill('行きと帰りが打ち消し合う。だから、帰りの線がいらない',640,590,GOLD,{a:seg(u,7,7.8),size:20})},'cool');
cap(.5,6,'この 3 つの波を足すと、いつもゼロになる。');cap(6.3,11.5,'行きと帰りが打ち消し合う。だから、帰りの線がいらない。');ev(2,'tick');ev(6,'ok');ev(9,'big');

// ---------- 6 線の数 ----------
scene(12,'線の数：6 本と 3 本',TAGP,(u,d,t)=>{bgPlant(t);
  card(40,80,580,470,DIM,seg(u,.3,1),0);card(660,80,580,470,GOLD,seg(u,.3,1),0);txt('単相を 3 組',330,120,26,INK,{w:900,a:seg(u,.5,1.2)});txt('三相',950,120,26,GOLD,{w:900,a:seg(u,.5,1.2)});
  for(let i=0;i<3;i++){const y=210+i*110,a=seg(u,1+i*.8,1.8+i*.8);tpGen(100,y,28,t,a);line(130,y-12,540,y-12,GOLD,4,{a});line(130,y+12,540,y+12,DIM,4,{a});
    const ph=t*2.4;for(let j=0;j<5;j++){circ(150+((j/5+t*.12)%1)*380,y-12,4,GOLD2,{glow:GOLD,a});circ(520-((j/5+t*.12)%1)*380,y+12,4,'#fff',{a:a*.8})}circ(570,y,22,'rgba(8,16,30,.95)',{a});circ(570,y,22,GOLD2,{stroke:1,lw:3,a,glow:GOLD2});txt('負荷',570,y+40,13,DIM,{a,w:700})}
  txt('6 本',330,520,44,RED,{w:900,glow:RED,a:seg(u,4.5,5.3)});
  tpGen(720,300,44,t,seg(u,5.5,6.2),GOLD);const ya=[240,300,360];ya.forEach((y,k)=>{const a=seg(u,5.8+k*.5,6.5+k*.5);line(766,y,1120,y,TPC[k],5,{a,glow:TPC[k]});for(let j=0;j<7;j++)circ(790+j*48+34*Math.cos(t*3-k*TP3*1),y,5,'#fff',{a:a*.9});});
  circ(1170,300,46,'rgba(8,16,30,.95)',{a:seg(u,6,6.8)});circ(1170,300,46,GOLD2,{stroke:1,lw:3,a:seg(u,6,6.8),glow:GOLD2});txt('負荷',1170,300,18,INK,{w:900,a:seg(u,6,6.8)});
  const ra=seg(u,8,9);line(766,430,1120,430,DIM,4,{a:(1-ra)*.7,dash:[8,8]});if(ra>0&&ra<1)txt('×',943,430,40,RED,{w:900,a:1-Math.abs(ra*2-1)*0+0});txt('帰りの線は、いらない',943,470,20,GREEN,{w:900,a:ra});
  txt('3 本',950,520,44,GREEN,{w:900,glow:GREEN,a:seg(u,7,7.8)})},'road');
cap(.5,6,'単相の回路を 3 組つくると、線は 6 本いる。');cap(6.3,11.5,'三相なら、3 本ですむ。帰りの線がいらないからだ。');ev(2,'tick');ev(5.5,'whoosh');ev(8,'ok');

// ---------- 7 力がとぎれない ----------
scene(12,'力がとぎれない',TAGP,(u,d,t)=>{bgPlant(t);const lam=300,sh=u*120,base=430,sc=110;
  card(40,80,580,540,DIM,seg(u,.3,1),0);card(660,80,580,540,GREEN,seg(u,.3,1),0);txt('単相：電力が脈打つ',330,120,24,INK,{w:900,a:seg(u,.5,1.2)});txt('三相：合計は一定',950,120,24,GREEN,{w:900,a:seg(u,.5,1.2)});
  axes(80,base,500,260,'時間','電力',1);curve(px=>base-sc*tpW(0,px,sh,lam)**2,80,580,GOLD,seg(u,1,2),4,120);
  axes(700,base,500,260,'時間','電力',1);for(let k=0;k<3;k++)curve(px=>base-sc*tpW(k,px,sh,lam)**2,700,1200,TPC[k],seg(u,1.5,2.5)*.55,2.5,120);line(700,base-sc*1.5,1200,base-sc*1.5,'#fff',6,{a:seg(u,3.5,4.5),glow:'#fff'});txt('合計',1150,base-sc*1.5-18,17,'#fff',{w:900,a:seg(u,4,4.8)});
  const ang1=3*u-.45*Math.sin(4.4*u),ang2=3*u;tpWheel(330,530,42,ang1,GOLD,seg(u,5.5,6.2));tpWheel(950,530,42,ang2,GREEN,seg(u,5.5,6.2));
  txt('回転が、ぎくしゃくする',330,590,18,GOLD,{w:900,a:seg(u,6.5,7.2)});txt('なめらかに回る',950,590,18,GREEN,{w:900,a:seg(u,7.5,8.2)});tpNote(seg(u,1,2))},'tense');
cap(.5,6,'単相の電力は、波を打つ。ゼロに近づく瞬間さえある。');cap(6.3,11.5,'三相は、3 つの合計が一定。大きな回転機が、なめらかに回る。');ev(2,'tick');ev(6.5,'up');ev(9,'ok');

// ---------- 8 回る磁界 ----------
scene(13,'回る磁界：モーターが回る',TAGP,(u,d,t)=>{bgPlant(t);const cx=370,cy=370,w=Math.PI*2*.5,th=w*u;
  tpStator(cx,cy,215,150);for(let k=0;k<3;k++){const al=-Math.PI/2+k*TP3,v=Math.cos(th-al),gl=clamp(.5+.5*v);tpCoil(cx,cy,185,al,k,gl,1);txt(TPN[k],cx+Math.cos(al)*252,cy+Math.sin(al)*252+(k===0?-4:6),20,TPC[k],{w:900})}
  circ(cx,cy,100,'rgba(8,16,30,.95)');circ(cx,cy,100,DIM,{stroke:1,lw:2});circ(cx,cy,100,DIM,{stroke:1,lw:1,a:0});
  const thr=th-.4;x.save();x.translate(cx,cy);x.rotate(thr);x.fillStyle='#4b5870';x.fillRect(-72,-14,144,28);x.fillStyle=RED;x.fillRect(0,-14,72,28);x.fillStyle=BLUE;x.fillRect(-72,-14,72,28);x.restore();circ(cx,cy,10,INK);
  const fa=seg(u,2,3);arrow(cx,cy,cx+Math.cos(th)*130,cy+Math.sin(th)*130,GOLD,{lw:7,h:26,glow:1,a:fa});circ(cx,cy,130,GOLD,{stroke:1,lw:1.5,a:.3*fa});
  tpScope(740,1210,300,90,u,3.2,w,0,seg(u,1,2));txt('3 つの電流',975,170,20,INK,{w:900,a:seg(u,1,2)});
  pill('金色の矢印が、磁界のむき',975,440,GOLD,{a:seg(u,3,3.8),size:18});pill('回転子が、磁界について回る',975,490,TEAL,{a:seg(u,5.5,6.3),size:18});pill('こする部品（ブラシ）のない、丈夫なモーター',975,545,GREEN,{a:seg(u,8.5,9.3),size:16})},'cool');
cap(.5,6.5,'三相の電流をモーターに入れると、磁界がぐるりと回る。');cap(6.8,12.5,'回転子がそれについていく。こする部品のない、丈夫なモーターになる。');ev(2,'start');ev(6,'tick');ev(10,'ok');

// ---------- 9 鉄塔と家 ----------
scene(13,'鉄塔の線は 3 本ずつ。家には 1 相',TAGP,(u,d,t)=>{bgPlant(t);line(0,580,W,580,'rgba(92,195,199,.35)',2);
  const px=230,gy=580,h=380,a=seg(u,.3,1);x.save();x.globalAlpha=a;x.strokeStyle='rgba(200,214,235,.85)';x.lineWidth=3;x.beginPath();x.moveTo(px-70,gy);x.lineTo(px-14,gy-h*.9);x.moveTo(px+70,gy);x.lineTo(px+14,gy-h*.9);x.moveTo(px-14,gy-h*.9);x.lineTo(px,gy-h);x.lineTo(px+14,gy-h*.9);
  for(let i=0;i<=6;i++){const f=i/6,yy=gy-h*.9*f,ww=70-56*f;x.moveTo(px-ww,yy);x.lineTo(px+ww,yy);if(i<6){const f2=(i+1)/6,y2=gy-h*.9*f2,w2=70-56*f2;x.moveTo(px-ww,yy);x.lineTo(px+w2,y2);x.moveTo(px+ww,yy);x.lineTo(px-w2,y2)}}
  for(const f of[.62,.74,.86]){x.moveTo(px-110,gy-h*f);x.lineTo(px+110,gy-h*f)}x.stroke();x.restore();
  [-1,1].forEach(sd=>[.86,.74,.62].forEach((f,k)=>{const v=Math.sin(t*4-k*TP3),al=.4+.6*(.5+.5*v);circ(px+sd*110,gy-h*f+14,11,TPC[k],{glow:TPC[k],blur:16,a:a*al});circ(px+sd*110,gy-h*f+14,16,TPC[k],{stroke:1,lw:2,a:a*.5})}));
  txt('3 本ずつ',px,gy+4+22,22,INK,{w:900,a:seg(u,1.5,2.2)});txt('（2 組のせて 6 本のことも）',px,gy+46,15,DIM,{w:700,a:seg(u,3,3.8)});
  const ys=[250,300,350],a2=seg(u,2,3);ys.forEach((y,k)=>{line(470,y,1180,y,TPC[k],5,{a:a2,glow:TPC[k]});txt(TPN[k][0],448,y,20,TPC[k],{w:900,a:a2});for(let j=0;j<10;j++)circ(500+j*68+30*Math.cos(t*3-k*TP3),y,4.5,'#fff',{a:a2*.85})});
  arrow(368,300,425,300,DIM,{a:a2,lw:3});
  const ta=seg(u,6,7);line(800,350,800,430,TPC[2],4,{a:ta,glow:TPC[2]});rr(776,430,48,52,8,{fill:'#4b5870',stroke:'#8793a8',lw:2,a:ta});txt('変圧器',800,500,15,INK,{w:700,a:ta});
  path([[824,456],[900,456],[1000,500]],ta,GREEN,3,{});tpHouse(1050,580,.8,seg(u,8,9),ta);
  pill('家には、1 相が届く（単相）',960,380,GREEN,{a:seg(u,8.5,9.3),size:18});
  pill('送電線の「何 kV」は、線と線のあいだの電圧',760,160,BLUE,{a:seg(u,10,10.8),size:17})},'warm');
cap(.5,6.5,'鉄塔の線が 3 本ずつなのは、このため。2 組のせた鉄塔では 6 本になる。');cap(6.8,12.5,'家に届くのは、そのうちの 1 相から取った単相だ。');ev(2,'tick');ev(7,'down');ev(10,'ping');

// ---------- 10 しめ ----------
scene(6,'',TAGP,(u,d,t)=>{endcard(u,t,'3 つの波を、ずらして重ねる。','だから、3 本の線で、とぎれなく送れる')},'bright');
cap(.8,5.4,'3 つの波を、ずらして重ねる。だから、とぎれなく送れる。');ev(2,'big');
