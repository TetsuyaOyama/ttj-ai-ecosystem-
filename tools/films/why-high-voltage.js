const TAGV=['WHY HIGH VOLTAGE',RED];
// ---------- 部品 ----------
function hvWire(xa,ya,xb,yb,s,col,lw,o={}){x.save();x.globalAlpha*=o.a??1;if(o.glow){x.shadowColor=col;x.shadowBlur=o.blur||12}x.strokeStyle=col;x.lineWidth=lw;x.lineCap='round';x.beginPath();x.moveTo(xa,ya);x.quadraticCurveTo((xa+xb)/2,(ya+yb)/2+2*s,xb,yb);x.stroke();x.restore()}
function hvDots(xa,ya,xb,yb,s,n,sp,t,col,r=4,a=1){for(let j=0;j<n;j++){const k=((t*sp)+j/n)%1,px=xa+(xb-xa)*k,py=ya+(yb-ya)*k+4*s*k*(1-k);circ(px,py,r,col,{glow:col,blur:10,a})}}
function hvPyl(px,gy,h,o={}){const a=o.a??1,wf=o.wf||1,w0=h*.17*wf,w1=h*.035*wf,hb=h*.9,n=6,arm=o.arm||h*.17;x.save();x.globalAlpha*=a;x.strokeStyle=o.col||'rgba(200,214,235,.85)';x.lineWidth=o.lw||2;x.beginPath();
  x.moveTo(px-w0,gy);x.lineTo(px-w1,gy-hb);x.moveTo(px+w0,gy);x.lineTo(px+w1,gy-hb);x.moveTo(px-w1,gy-hb);x.lineTo(px,gy-h);x.lineTo(px+w1,gy-hb);
  for(let i=0;i<=n;i++){const f=i/n,yy=gy-hb*f,ww=w0+(w1-w0)*f;x.moveTo(px-ww,yy);x.lineTo(px+ww,yy);if(i<n){const f2=(i+1)/n,y2=gy-hb*f2,w2=w0+(w1-w0)*f2;x.moveTo(px-ww,yy);x.lineTo(px+w2,y2);x.moveTo(px+ww,yy);x.lineTo(px-w2,y2)}}
  for(const f of[.6,.72,.84]){const yy=gy-h*f;x.moveTo(px-arm,yy);x.lineTo(px+arm,yy)}x.stroke();x.restore()}
function hvRotor(px,py,r,t,sp,col=GOLD,a=1,n=4){circ(px,py,r,col,{stroke:1,lw:4,a});x.save();x.globalAlpha*=a;x.translate(px,py);x.rotate(t*sp);for(let i=0;i<n;i++){x.rotate(Math.PI*2/n);line(0,0,r-6,0,col,5)}x.restore();circ(px,py,8,INK,{a})}
function hvHouse(px,gy,s,lit=1,a=1){x.save();x.globalAlpha*=a;x.translate(px,gy);x.scale(s,s);x.fillStyle='#101c30';x.strokeStyle='rgba(200,214,235,.7)';x.lineWidth=2;x.fillRect(-50,-70,100,70);x.strokeRect(-50,-70,100,70);
  x.beginPath();x.moveTo(-62,-70);x.lineTo(0,-118);x.lineTo(62,-70);x.closePath();x.fillStyle='#16233a';x.fill();x.stroke();x.fillStyle=mix('#1b2638',GOLD2,lit);if(lit>0){x.shadowColor=GOLD2;x.shadowBlur=20*lit}x.fillRect(-40,-56,26,26);x.fillRect(14,-56,26,26);x.shadowBlur=0;x.fillStyle='#0a1426';x.fillRect(-8,-34,16,34);x.restore()}
function hvPlant(px,gy,s,u=0,a=1){x.save();x.globalAlpha*=a;x.translate(px,gy);x.scale(s,s);x.fillStyle='#101c30';x.strokeStyle='rgba(127,168,245,.85)';x.lineWidth=2;x.fillRect(-100,-90,130,90);x.strokeRect(-100,-90,130,90);x.fillRect(40,-175,26,175);x.strokeRect(40,-175,26,175);
  for(let i=0;i<4;i++){x.fillStyle='rgba(239,221,154,.85)';x.fillRect(-90+i*28,-68,16,12)}x.restore()}
function hvCity(px,gy,s,a=1){x.save();x.globalAlpha*=a;x.translate(px,gy);x.scale(s,s);[[-60,70],[-30,110],[0,80],[30,130],[60,60]].forEach((b,i)=>{x.fillStyle='#0f1c32';x.strokeStyle='rgba(127,168,245,.7)';x.lineWidth=2;x.fillRect(b[0]-14,-b[1],28,b[1]);x.strokeRect(b[0]-14,-b[1],28,b[1]);for(let r=0;r<b[1]/22-1;r++){x.fillStyle='rgba(239,221,154,.8)';x.fillRect(b[0]-6,-b[1]+10+r*20,12,8)}});x.restore()}
function hvSub(px,gy,s,a=1){x.save();x.globalAlpha*=a;x.translate(px,gy);x.scale(s,s);x.fillStyle='#101c30';x.strokeStyle=TEAL;x.lineWidth=3;x.fillRect(-50,-70,100,70);x.strokeRect(-50,-70,100,70);x.beginPath();x.moveTo(6,-62);x.lineTo(-14,-30);x.lineTo(2,-30);x.lineTo(-8,-8);x.lineTo(16,-42);x.lineTo(0,-42);x.closePath();x.fillStyle=TEAL;x.fill();x.restore()}
function hvPoleTr(px,gy,s,a=1){x.save();x.globalAlpha*=a;x.translate(px,gy);x.scale(s,s);line(0,0,0,-130,'#8a7a60',6);line(-28,-120,28,-120,'#8a7a60',5);rr(8,-100,26,38,6,{fill:'#4b5870',stroke:'#8793a8',lw:2});x.restore()}
function hvBolt(x1,y1,x2,y2,seed,col,a=1,n=7){const pts=[[x1,y1]];for(let i=1;i<n;i++){const f=i/n;pts.push([x1+(x2-x1)*f+(rnd(seed+i)-.5)*22,y1+(y2-y1)*f+(rnd(seed+i+40)-.5)*22])}pts.push([x2,y2]);x.save();x.globalAlpha*=a;x.strokeStyle=col;x.lineWidth=3;x.lineJoin='round';x.shadowColor=col;x.shadowBlur=18;x.beginPath();pts.forEach((p,i)=>i?x.lineTo(p[0],p[1]):x.moveTo(p[0],p[1]));x.stroke();x.restore()}
function hvNote(a=1){txt('数字は説明用のイメージ',1250,628,13,DIM,{al:'right',a})}
function hvDrop(px,py,r,col,a=1){circ(px,py,r,col,{a,glow:col,blur:8})}

// ---------- 1 題 ----------
scene(6,'',TAGV,(u,d,t)=>{bgPlant(t);line(0,600,W,600,'rgba(92,195,199,.35)',2);const a=seg(u,.3,1);
  hvPyl(260,600,280,{a});hvPyl(1020,600,280,{a});[.6,.72,.84].forEach(f=>{const y=600-280*f;hvWire(260,y,1020,y,38,'rgba(240,117,106,.9)',3,{glow:RED,blur:8,a});hvDots(260,y,1020,y,38,7,.3,t,GOLD2,4,a)});
  title('なぜ高い電圧で送るのか','同じ電力を、細い電流で運ぶ',seg(u,.6,1.6),{y:180,size:76})},'warm');
cap(.8,5.6,'電気は、なぜ、わざわざ高い電圧にして送るのだろう。');ev(.6,'ding');

// ---------- 2 電線は、じゃまをする ----------
scene(12,'電線は、電気のじゃまをする',TAGV,(u,d,t)=>{bgPlant(t);const k=.25+.75*ease(seg(u,3.5,9)),col=mix(GOLD,RED,k),a0=seg(u,.2,1);
  hvRotor(130,360,52,t,3,GREEN,a0);txt('発電所',130,440,20,INK,{w:900,a:a0});hvHouse(1160,430,.9,1,a0);txt('まち',1160,452,20,INK,{w:900,a:a0});
  line(182,360,240,360,col,5,{a:a0});line(1040,360,1100,380,col,5,{a:a0});rr(240,320,800,80,40,{fill:'rgba(8,16,30,.9)',stroke:col,lw:3,glow:col,a:a0});
  for(let r=0;r<2;r++)for(let c=0;c<22;c++){const i=r*22+c,jx=Math.sin(t*22+i*1.7)*k*4,jy=Math.cos(t*19+i*2.3)*k*4;circ(262+c*36+jx,345+r*30+jy,7,mix('#6b7689',RED,k*.85),{a:a0})}
  const n=Math.round(8+k*14);for(let i=0;i<n;i++){const p=((t*(.12+.3*k))+i/n)%1;circ(240+p*800,332+rnd(i+5)*56+Math.sin(t*8+i)*k*3,4.5,GOLD2,{glow:GOLD,blur:12,a:a0})}
  for(let i=0;i<5;i++){x.save();x.globalAlpha=k*.55*a0;x.strokeStyle=RED;x.lineWidth=3;x.beginPath();for(let j=0;j<=24;j++){const lf=((t*.5+i*.2+j*.0)%1),yy=308-j*3.2,xx=300+i*150+Math.sin(j*.7+t*5+i)*7;j?x.lineTo(xx,yy):x.moveTo(xx,yy)}x.stroke();x.restore()}
  txt('熱になって、失われる',640,205,26,RED,{w:900,a:seg(u,6.5,7.3)*k});
  txt('流す電気の量',440,125,18,INK,{w:700,a:a0,al:'right'});rr(460,112,400,26,13,{stroke:DIM,lw:2,a:a0});rr(462,114,396*k,22,11,{fill:col,a:a0});
  pill('電線は金属でも、ほんの少しじゃまをする',640,540,GOLD,{a:seg(u,1.5,2.2),size:19});pill('たくさん流すほど、じゃまは大きい',640,590,RED,{a:seg(u,6,6.6),size:19})},'tense');
cap(.5,6,'電線は金属だが、電気のじゃまを、ほんの少しだけする。');cap(6.3,11.5,'流れる電気が多いほど、じゃまは大きくなり、熱になって失われる。');ev(3,'tick');ev(6,'up');ev(9,'buzz');

// ---------- 3 電流の 2 乗 ----------
scene(13,'熱は、電流の 2 乗でふえる',TAGV,(u,d,t)=>{bgPlant(t);
  [1,2,3].forEach((n,i)=>{const px=90+i*390,t0=.6+i*3,a=out(seg(u,t0,t0+.8));card(px,100,340,390,i===2?RED:GOLD,a,0);
    txt('電流 '+n+' 倍',px+170,142,26,GOLD,{w:900,a});rr(px+30,176,n*90,24,6,{fill:GOLD,a});
    const cs=56,gp=6,gw=n*cs+(n-1)*gp,sx=px+170-gw/2;for(let r=0;r<n;r++)for(let c=0;c<n;c++){const j=r*n+c,sa=out(seg(u,t0+.8+j*.18,t0+1.2+j*.18));rr(sx+c*(cs+gp),240+r*(cs+gp),cs,cs,6,{fill:mix('#7a2f2a',RED,.7),stroke:RED,lw:2,a:sa,glow:RED,blur:8})}
    txt('熱になる量　'+n*n+' 倍',px+170,455,24,RED,{w:900,a:seg(u,t0+1.2+n*n*.18,t0+1.8+n*n*.18)})});
  pill('損失 ＝ 電流の 2 乗 × 抵抗',640,578,GOLD,{a:seg(u,10,10.8),size:22});hvNote()},'tense');
cap(.5,6.5,'熱になる量は、電流の 2 乗に比例する。電流が 2 倍なら、熱は 4 倍。');cap(6.8,12.5,'3 倍なら 9 倍。電流を小さくできれば、損失は大きく減る。');ev(1.5,'tick');ev(4.5,'up');ev(7.5,'up');ev(11,'ok');

// ---------- 4 水道のたとえ ----------
function hvGauge(px,py,v,a=1){circ(px,py,40,'rgba(6,12,24,.95)',{a});circ(px,py,40,GOLD,{stroke:1,lw:3,a});const an=Math.PI*.75+clamp(v)*Math.PI*1.5;line(px,py,px+Math.cos(an)*30,py+Math.sin(an)*30,RED,4,{a});circ(px,py,5,INK,{a})}
scene(14,'運ぶ電力 ＝ 電圧 × 電流',TAGV,(u,d,t)=>{bgPlant(t);
  const lanes=[[210,80,.2,14,.1,'低い圧で、太く流す','低い電圧・大きな電流'],[440,22,.9,4,.45,'高い圧で、細く流す','高い電圧・小さな電流']];
  lanes.forEach((L,i)=>{const a=seg(u,.5+i*3,1.2+i*3),y=L[0],th=L[1];hvGauge(130,y,L[2],a);txt('圧（電圧）',130,y+62,16,INK,{w:700,a});
    rr(220,y-th/2,680,th,th/2,{fill:'rgba(95,176,255,.18)',stroke:'#5fb0ff',lw:3,a});
    for(let j=0;j<L[3];j++){const p=((t*L[4])+j/L[3])%1,r=th/2-5;circ(220+p*680,y,Math.max(r,6),'#5fb0ff',{a:a*.85,glow:'#5fb0ff',blur:10})}
    hvRotor(1010,y,46,t,i?3:3,'#5fb0ff',a,6);txt('同じ仕事',1010,y+72,17,GOLD,{w:900,a:seg(u,7,7.8)});
    pill(L[6],560,y-th/2-34,i?RED:GREEN,{a,size:19});txt(i?'流れは細い。でも速い。':'流れは太い。でもゆっくり。',560,y+th/2+30,18,INK,{w:700,a:seg(u,2+i*3,2.8+i*3)})});
  pill('電力 ＝ 電圧 × 電流',640,590,GOLD,{a:seg(u,9,9.8),size:24});txt('圧 ＝ 電圧　　流れの量 ＝ 電流',640,632,16,DIM,{w:700,a:seg(u,9.6,10.2)})},'cool');
cap(.5,6.5,'運べる電気の量は、電圧と電流を掛けたもの。水道なら、水の圧力と、流れの太さだ。');cap(6.8,13.5,'同じ量を運ぶなら、低い圧で太く流すか、高い圧で細く流すか、どちらかになる。');ev(2,'tick');ev(5,'whoosh');ev(9,'ok');

// ---------- 5 10 倍 ----------
scene(14,'電圧を 10 倍にすると',TAGV,(u,d,t)=>{bgPlant(t);
  const P=[[40,'電圧：そのまま',GREEN,240,10,'電流：大きい'],[660,'電圧：10 倍',RED,24,0,'電流：10 分の 1']];
  P.forEach((q,i)=>{const px=q[0],a=seg(u,.4+i*3,1.2+i*3);card(px,80,580,500,q[2],a,0);txt(q[1],px+290,120,28,q[2],{w:900,a});
    line(px+40,180,px+540,180,q[2],6,{a,glow:q[2]});const n=i?2:9;for(let j=0;j<n;j++){const p=((t*(i?.25:.25))+j/n)%1;circ(px+40+p*500,180,i?4:6,GOLD2,{glow:GOLD,blur:12,a})}
    txt(q[5],px+40,236,20,GOLD,{al:'left',w:900,a});rr(px+40,254,q[3],20,6,{fill:GOLD,a});
    txt('熱になる量',px+40,320,20,RED,{al:'left',w:900,a});
    const cs=i?16:15,cols=i?1:10,rows=i?1:10;for(let r=0;r<rows;r++)for(let c=0;c<cols;c++){const j=r*cols+c,t0=3.2+i*3+.6;rr(px+40+c*(cs+3),350+r*(cs+3),cs,cs,3,{fill:mix('#7a2f2a',RED,.7),stroke:RED,lw:1.5,a:a*out(seg(u,t0+(i?0:j*.03),t0+.4+(i?0:j*.03)))})}
    txt(i?'損失：100 分の 1':'損失：大きい',px+(i?190:300),i?380:470,26,i?GREEN:RED,{al:'left',w:900,a:seg(u,i?7:4.5,i?7.8:5.2)})});
  pill('送る電力は、同じ',640,50,GOLD,{a:seg(u,1,1.8),size:18});pill('説明用の計算（きりのよい数）',640,610,TEAL,{a:seg(u,9,9.8),size:18});hvNote()},'road');
cap(.5,6.5,'電圧を 10 倍にすると、同じ電力でも、電流は 10 分の 1 ですむ。');cap(6.8,13.5,'損失は電流の 2 乗だから、100 分の 1 になる。説明用の計算だ。');ev(2.5,'up');ev(6,'dn');ev(8,'dn');ev(11,'big');

// ---------- 6 細い電線・軽い鉄塔 ----------
scene(12,'電流が小さいと、電線も鉄塔も軽い',TAGV,(u,d,t)=>{bgPlant(t);line(0,570,W,570,'rgba(92,195,199,.35)',2);
  const S=[[300,'電流が大きい',GREEN,9,5,1.5,40,'重い鉄塔'],[960,'電流が小さい',RED,3,2,1,14,'軽い鉄塔']];
  S.forEach((s,i)=>{const a=seg(u,.4+i*3.5,1.2+i*3.5),px=s[0],gy=570,h=300;hvPyl(px,gy,h,{a,lw:s[4],wf:s[5],arm:h*.17*s[5]});
    [.6,.72,.84].forEach(f=>{const y=gy-h*f;hvWire(px-250,y+10,px,y,26,'rgba(240,117,106,.9)',s[3],{a,glow:RED,blur:6});hvWire(px,y,px+250,y+10,26,'rgba(240,117,106,.9)',s[3],{a});hvDots(px-250,y+10,px,y,26,3,.35,t,GOLD2,s[3]/2+1.5,a);hvDots(px,y,px+250,y+10,26,3,.35,t,GOLD2,s[3]/2+1.5,a)});
    circ(px,140,s[6],'rgba(200,214,235,.85)',{stroke:1,lw:3,a});circ(px,140,s[6]-4,'#8793a8',{a:a*.5});txt('電線の断面',px,140+s[6]+22,17,INK,{w:700,a});
    txt(s[1],px,68,24,s[2],{w:900,a});const ra=seg(u,6+i*1.2,6.8+i*1.2);arrow(px,i?200:228,px,258,DIM,{a:ra,lw:i?3:8,h:i?9:16});txt(s[7],px,610,22,GOLD,{w:900,a:ra})});
  pill('電圧の低下も、小さくなる',640,610,GREEN,{a:seg(u,9,9.8),size:19})},'warm');
cap(.5,6,'電流が小さければ、電線は細くてすむ。支える鉄塔も、軽くできる。');cap(6.3,11.5,'電圧の低下も小さくなり、遠くまで届きやすい。');ev(2,'tick');ev(5.6,'thud');ev(9,'ok');

// ---------- 7 代償 ----------
scene(14,'代償：高い電圧は、空気を飛びこえる',TAGV,(u,d,t)=>{bgPlant(t);line(0,590,W,590,'rgba(92,195,199,.35)',2);
  const g=ease(seg(u,5,9.5)),h=340+140*g,arm=h*(.2+.1*g),px=640,gy=590;hvPyl(px,gy,h,{arm,lw:3});
  const ys=[.6,.72,.84].map(f=>gy-h*f);[-1,1].forEach(sd=>ys.forEach(y=>{const wx=px+sd*arm;circ(wx,y+12,9,GOLD,{glow:GOLD,blur:12});circ(wx,y+12,13,RED,{stroke:1,lw:2,a:.7});line(wx,y,wx,y+4,'#5fb0ff',5)}));
  const ty=ys[2]+12,lx=px-arm,body=px-h*.05;
  if(g<.15&&u>1.5){const fl=Math.floor(t*14)%3;if(fl<2){hvBolt(lx+9,ty,body,ty,Math.floor(t*14),'#ffffff',1,4);circ((lx+body)/2,ty,26,'rgba(191,228,255,.35)');txt('バチッ',px-arm-60,ty-30,22,RED,{w:900})}}
  if(g>.95&&u>10.2){const fl=(t*2)%1;hvBolt(lx+9,ty,lx+9+(body-lx-9)*.35,ty,Math.floor(t*10),'#bfe4ff',1-fl*.9,3)}
  if(g>.1)arrow(lx+14,ty-26,body-2,ty-26,GOLD,{a:seg(u,6,7),lw:2.5});if(g>.1)arrow(body-2,ty-26,lx+14,ty-26,GOLD,{a:seg(u,6,7),lw:2.5});
  if(g>.1)txt('距離',(lx+body)/2,ty-44,17,GOLD,{w:900,a:seg(u,6,7)});
  const gb=ys[0]+12+9;arrow(px+arm+40,gb,px+arm+40,gy,TEAL,{lw:2.5,a:seg(u,7.5,8.3)});arrow(px+arm+40,gy,px+arm+40,gb,TEAL,{lw:2.5,a:seg(u,7.5,8.3)});txt('地面まで',px+arm+90,(gb+gy)/2,17,TEAL,{w:900,a:seg(u,7.5,8.3)});
  pill('高い電圧',200,160,RED,{a:seg(u,.5,1.2),size:22});
  pill('近すぎると、空気を飛びこえてしまう',420,230,RED,{a:seg(u,1.8,2.4)*(1-seg(u,4.5,5)),size:18});
  pill('だから離す。鉄塔は高く、大きくなる',1000,190,GOLD,{a:seg(u,6.5,7.2),size:18});
  pill('かすかな放電の音や損失も出る（コロナ）',1000,245,BLUE,{a:seg(u,10.5,11.2),size:16})},'tense');
cap(.5,7,'ただし代償がある。高い電圧は、空気を飛びこえようとする。');cap(7.3,13.5,'そこで電線は、鉄塔や地面から離す。電圧が高いほど、鉄塔は大きくなる。');ev(2.5,'buzz');ev(4.2,'alarm');ev(8,'up');ev(11,'ok');

// ---------- 8 電圧の決め方 ----------
scene(12,'運ぶ量と距離で、電圧を決める',TAGV,(u,d,t)=>{bgPlant(t);
  const L=[[95,'遠く・大量 ＝ 高い電圧',RED,'500 kV・275 kV',1040,'plant','city',10,70,3],[255,'中くらい ＝ 中くらいの電圧',GOLD,'154 kV・66 kV',720,'sub','town',6,52,2],[415,'近く・少量 ＝ 低い電圧',GREEN,'6.6 kV → 100 V',450,'pole','house',3,40,1]];
  L.forEach((q,i)=>{const y=q[0],a=seg(u,.4+i*1.2,1.2+i*1.2);card(40,y,1200,140,q[2],a,0);txt(q[1],70,y+30,22,q[2],{al:'left',w:900,a});pill(q[3],1130,y+30,q[2],{a,size:17});
    const ly=y+88,ba=y+128;hvWire(170,ly,q[4],ly,0,q[2],4,{a,glow:q[2],blur:8});
    const np=i===0?3:(i===1?2:1);for(let j=0;j<np;j++){const px=170+(q[4]-170)*(j+1)/(np+1);hvPyl(px,ba,q[8]*.8,{a,lw:2})}
    if(i===0)hvPlant(100,ba,.3,u,a);if(i===1)hvSub(100,ba,.4,a);if(i===2)hvPoleTr(100,ba,.4,a);
    if(i===0)hvCity(q[4]+70,ba,.4,a);if(i===1)hvHouse(q[4]+40,ba,.28,1,a),hvHouse(q[4]+90,ba,.28,1,a);if(i===2)hvHouse(q[4]+60,ba,.3,1,a);
    hvDots(170,ly,q[4],ly,0,q[7],.25,t,GOLD2,4,a)});
  pill('電圧を簡単に変えられるのは、交流の強み',640,602,TEAL,{a:seg(u,8.5,9.3),size:19})},'bright');
cap(.5,6,'だから電圧は、運ぶ量と距離で決める。遠く大量には高く、家の近くは低く。');cap(6.3,11.5,'電圧を簡単に変えられるのは、交流の強みだ。');ev(2,'tick');ev(4.5,'tick');ev(7,'tick');ev(9.5,'ok');

// ---------- 9 しめ ----------
scene(7,'',TAGV,(u,d,t)=>{endcard(u,t,'高く上げて、細く流す。','同じ電力を、少ない損失で、遠くへ')},'bright');
cap(.8,6.5,'同じ電力を、少ない損失で、遠くへ。そのために、電圧を上げる。');ev(2,'big');
