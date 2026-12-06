const TAGV=['REACTIVE POWER',TEAL];
// ---- custom drawing ----
function rvTh(px,ph){return (px-640)/90+ph}
function rvFill(fn,x0,x1,y0,col,a,sign){x.save();x.globalAlpha*=a;x.fillStyle=col;x.beginPath();x.moveTo(x0,y0);for(let px=x0;px<=x1;px+=4){const y=fn(px);x.lineTo(px,sign>0?Math.min(y,y0):Math.max(y,y0))}x.lineTo(x1,y0);x.closePath();x.fill();x.restore()}
function rvGauge(px,py,r,v,a=1,label){x.save();x.globalAlpha*=a;circ(px,py,r,'rgba(8,16,30,.95)');const A0=Math.PI*.8,A1=Math.PI*2.2;x.lineWidth=10;x.lineCap='butt';[[0,.4,RED],[.4,.6,GREEN],[.6,1,RED]].forEach(z=>{x.strokeStyle=z[2];x.globalAlpha=a*.55;x.beginPath();x.arc(px,py,r-12,A0+(A1-A0)*z[0],A0+(A1-A0)*z[1]);x.stroke()});x.globalAlpha=a;const ok=v>=.4&&v<=.6,col=ok?GREEN:(v<.4?RED:GOLD);circ(px,py,r,col,{stroke:1,lw:3,glow:col,blur:12});const an=A0+(A1-A0)*clamp(v);line(px,py,px+Math.cos(an)*(r-18),py+Math.sin(an)*(r-18),INK,4);circ(px,py,6,INK);x.restore();if(label)txt(label,px,py+r+22,18,INK,{w:900,a})}
function rvHouse(px,py,lit,a=1,s=1){x.save();x.globalAlpha*=a;x.translate(px,py);x.scale(s,s);x.beginPath();x.moveTo(-34,0);x.lineTo(-34,-34);x.lineTo(0,-62);x.lineTo(34,-34);x.lineTo(34,0);x.closePath();x.fillStyle='rgba(13,28,51,.95)';x.fill();x.strokeStyle='#4d6a99';x.lineWidth=2.5;x.stroke();if(lit>0){x.shadowColor='#FFD77A';x.shadowBlur=22*lit}x.fillStyle=lit>0?mix('#2a3447','#FFE9B0',lit):'#2a3447';x.fillRect(-12,-28,24,20);x.restore()}
function rvCap(px,py,col,a=1){line(px,py-40,px,py-8,col,4,{a});line(px-30,py-8,px+30,py-8,col,5,{a});line(px-30,py+8,px+30,py+8,col,5,{a});line(px,py+8,px,py+36,col,4,{a});line(px-18,py+36,px+18,py+36,col,3,{a});line(px-10,py+44,px+10,py+44,col,3,{a})}
function rvCoil(px,py,col,a=1,n=5){x.save();x.globalAlpha*=a;x.strokeStyle=col;x.lineWidth=4;x.shadowColor=col;x.shadowBlur=8;x.beginPath();x.moveTo(px,py-46);x.lineTo(px,py-34);for(let i=0;i<n;i++){x.arc(px,py-34+10+i*18-10+0,0,0,0)}x.stroke();x.beginPath();x.moveTo(px,py-40);for(let i=0;i<n;i++){const cy=py-34+i*14;x.bezierCurveTo(px+26,cy+2,px+26,cy+12,px,cy+14)}x.lineTo(px,py+44);x.stroke();x.restore()}
function rvMotor(px,py,r,t,a=1,col=BLUE){circ(px,py,r,'rgba(8,16,30,.95)',{a});circ(px,py,r,col,{stroke:1,lw:4,a,glow:col,blur:10});x.save();x.globalAlpha*=a;x.translate(px,py);x.rotate(t*2.5);for(let i=0;i<3;i++){x.rotate(2.094);line(0,0,r*.62,0,INK,5)}x.restore();circ(px,py,7,INK,{a})}
function rvNote(a=1){txt('数字は説明用のイメージ',1244,622,14,DIM,{al:'right',w:700,a})}
function rvWaves(cy,A,ph,phi,a,x0=100,x1=1180){line(x0,cy,x1,cy,DIM,1.5,{a:a*.5,dash:[4,8]});curve(px=>cy-A*Math.sin(rvTh(px,ph)),x0,x1,GOLD,a*.6,10,120);curve(px=>cy-A*Math.sin(rvTh(px,ph)-phi),x0,x1,TEAL,a,4,120)}

// ---- 1 title ----
scene(6,'',TAGV,(u,d,t)=>{bgPlant(t);const a=seg(u,.5,1.5),phi=.9*ease(seg(u,1,4));rvWaves(480,70,t*1.4,phi,a);
  title('電圧と無効電力','仕事をしないのに、欠かせない電力',a,{y:200,size:80,k:'VOLTAGE AND REACTIVE POWER'})},'cool');
cap(.8,5.8,'電気には、仕事をする電力と、仕事をしないのに欠かせない電力がある。');ev(.6,'ding');ev(3,'tick');

// ---- 2 two waves ----
scene(11,'電圧の波と、電流の波',TAGV,(u,d,t)=>{bgPlant(t);const ph=t*1.5,cy=185,A=70,a=seg(u,.3,1);
  rvWaves(cy,A,ph,0,a);txt('電圧',120,cy-A-18,20,GOLD,{al:'left',w:900,a:seg(u,.8,1.4)});txt('電流',200,cy-A-18,20,TEAL,{al:'left',w:900,a:seg(u,1.4,2)});
  const y0=520,pa=seg(u,3,4);line(100,y0,1180,y0,DIM,2,{a:pa});const pf=px=>y0-130*Math.sin(rvTh(px,ph))*Math.sin(rvTh(px,ph));
  rvFill(pf,100,1180,y0,GREEN,pa*.35,1);curve(pf,100,1180,GREEN,pa,4,160);txt('電圧 × 電流 ＝ 仕事になる電力',120,y0-170,20,GREEN,{al:'left',w:900,a:pa});
  if(u>5.5)pill('ぴったり重なっていれば、ずっとプラス',900,330,GOLD,{a:seg(u,5.5,6.2),size:20});
  if(u>7.8)banner('全部が、仕事になる',GREEN,seg(u,7.8,8.5),600,28)},'cool');
cap(.5,5.6,'交流には、電圧の波と、電流の波がある。2 つがぴったり重なっていれば、全部が仕事になる。');cap(6,10.4,'電圧と電流を掛けると、仕事になる電力。波がそろうと、いつもプラスだ。');ev(1,'tick');ev(3.2,'up');ev(7.8,'ok');

// ---- 3 lag ----
scene(12,'電流の波が、遅れる',TAGV,(u,d,t)=>{bgPlant(t);const ph=t*1.5,cy=210,A=80,phi=1.15*ease(seg(u,3,8));rvWaves(cy,A,ph,phi,1);
  txt('電圧',120,cy-A-26,20,GOLD,{al:'left',w:900});txt('電流',200,cy-A-26,20,TEAL,{al:'left',w:900});
  // lag arrow
  if(phi>.05){const m=((Math.PI/2-ph)%(2*Math.PI)+2*Math.PI)%(2*Math.PI)-Math.PI,pv=640+m*90,pi=pv+phi*90,ay=cy-A-14;arrow(pv,ay,pi,ay,RED,{lw:4,glow:1,a:seg(phi,.05,.3)});if(phi>.4)txt('ずれ',(pv+pi)/2,ay-22,20,RED,{w:900,a:seg(phi,.4,.7)})}
  // devices
  const da=seg(u,1,1.8);card(130,400,420,170,BLUE,da,0);rvMotor(250,480,46,t,da);txt('モーター',250,550,19,INK,{w:900,a:da});
  // transformer icon
  rr(340,448,76,64,6,{stroke:BLUE,lw:3,a:da});rvCoil(360,480,GOLD,da,3);rvCoil(396,480,TEAL,da,3);txt('変圧器',378,550,19,INK,{w:900,a:da});
  const ta=seg(u,2.4,3.2);arrow(560,485,720,485,GOLD,{lw:4,a:ta,glow:1});
  card(730,400,420,170,TEAL,ta,0);txt('電流を、遅らせる',940,452,26,TEAL,{w:900,a:ta});txt('コイルを持つ機器の、くせ',940,500,19,INK,{w:700,a:seg(u,4,4.6)});txt('負荷の多くは、これにあたる',940,534,17,DIM,{w:700,a:seg(u,5,5.6)})},'cool');
cap(.5,6.4,'モーターや変圧器は、コイルを持っている。そのため、電流の波が、電圧の波より遅れる。');cap(6.8,11.4,'波がずれると、掛け合わせた電力に、マイナスの部分が出てくる。');ev(1,'tick');ev(3.4,'whoosh');ev(8,'dn');

// ---- 4 reactive ----
scene(13,'ずれた分は、行ったり来たり',TAGV,(u,d,t)=>{bgPlant(t);const ph=t*1.5,phi=1.3*ease(seg(u,.5,3));const y0=420,x0=60,x1=620,a=seg(u,.3,.9);
  line(x0,y0,x1,y0,DIM,2,{a});const pf=px=>y0-150*Math.sin(rvTh(px+320,ph))*Math.sin(rvTh(px+320,ph)-phi);
  rvFill(pf,x0,x1,y0,GREEN,.38*a,1);rvFill(pf,x0,x1,y0,RED,.38*a,-1);curve(pf,x0,x1,INK,a,3,140);txt('電圧 × 電流',x0,y0-188,19,INK,{al:'left',w:900,a});
  if(u>3.2){txt('プラス：仕事になる',140,y0-110,18,GREEN,{al:'left',w:900,a:seg(u,3.2,3.8)});txt('マイナス：もどってくる',300,y0+90,18,RED,{al:'left',w:900,a:seg(u,4,4.6)})}
  // shuttle
  const sa=seg(u,5.2,6);box(680,230,110,80,'発電所',BLUE,{a:sa,size:20});box(1110,230,110,80,'モーター',BLUE,{a:sa,size:20});
  line(790,256,1110,256,'#566177',3,{a:sa});line(790,286,1110,286,'#566177',3,{a:sa});
  if(sa>0){for(let i=0;i<5;i++){const p=(t*.3+i/5)%1;circ(790+320*p,256,5,GREEN,{glow:GREEN,a:sa})}
    for(let i=0;i<5;i++){const p=.5+.5*Math.sin(t*2.6+i*.55);circ(790+320*p,286,5,RED,{glow:RED,a:sa})}}
  txt('有効電力：仕事をする',950,210,19,GREEN,{w:900,a:sa});txt('無効電力：行ったり来たり',950,350,19,RED,{w:900,a:seg(u,6.4,7)});
  if(u>8.6){pill('仕事はしないが、なくなりはしない',950,410,GOLD,{a:seg(u,8.6,9.2),size:20})}
  if(u>10.4)banner('これが、無効電力',RED,seg(u,10.4,11),520,30)},'tense');
cap(.5,6.4,'ずれが大きいと、電力に、マイナスの部分が増える。この分は、もどってきてしまう。');cap(6.8,12,'仕事にならずに、発電所と負荷のあいだを、行ったり来たりする。これが無効電力だ。');ev(1,'dn');ev(4,'tick');ev(5.4,'whoosh');ev(10.5,'ding');

// ---- 5 needed + voltage drop ----
scene(13,'仕事はしないが、欠かせない',TAGV,(u,d,t)=>{bgPlant(t);
  card(50,120,540,400,BLUE,seg(u,.3,.9),0);txt('磁気をつくる',320,156,24,BLUE,{w:900,a:seg(u,.4,1)});
  {const a=seg(u,.8,1.5);rvMotor(320,330,70,t,a,BLUE);for(let i=0;i<4;i++){const p=(t*.5+i/4)%1,r=80+p*100;x.save();x.globalAlpha*=a*(1-p)*.8;x.strokeStyle=TEAL;x.lineWidth=3;x.shadowColor=TEAL;x.shadowBlur=8;x.beginPath();x.ellipse(320,330,r,r*.8,0,0,7);x.stroke();x.restore()}
    txt('磁気がないと、モーターも変圧器も働かない',320,480,17,INK,{w:700,a:seg(u,3,3.6)})}
  card(630,120,600,400,GOLD,seg(u,4.2,4.8),0);txt('線を流れるあいだ',930,156,24,GOLD,{w:900,a:seg(u,4.4,5)});
  {const a=seg(u,4.6,5.2),k=ease(seg(u,6,10.5));const y=300;box(660,y-35,90,70,'発電所',BLUE,{a,size:18});box(1100,y-35,90,70,'負荷',BLUE,{a,size:18});line(750,y,1100,y,'#566177',3+k*5,{a});
    for(let i=0;i<4+Math.round(k*6);i++){const p=(t*.3+i/(4+Math.round(k*6)))%1;circ(750+350*p,y,4+k*3,RED,{glow:RED,a})}
    rvGauge(705,430,40,.5,a);rvGauge(1145,430,40,.5-.28*k,a);txt('送り出す電圧',705,486,15,DIM,{w:700,a});txt('受ける電圧',1145,486,15,DIM,{w:700,a});
    if(k>.1)txt('電流がふえる → 電圧が下がる',930,215,19,RED,{w:900,a:seg(u,7,7.6)})}
  if(u>11)pill('欠かせないが、流れれば電圧を下げる',640,570,GOLD,{a:seg(u,11,11.7),size:21})},'cool');
cap(.5,6.8,'無効電力は、仕事をしない。でも、モーターや変圧器の磁気をつくるのに、欠かせない。');cap(7.2,12.4,'ところが、線を流れるあいだ、電流をふやし、電圧を下げてしまう。');ev(1.2,'tick');ev(4.8,'tick');ev(7.2,'dn');ev(11.2,'ding');

// ---- 6 shortage / surplus ----
scene(12,'足りないと下がる。余ると上がる',TAGV,(u,d,t)=>{bgPlant(t);
  const sup=u<3?.55:(u<6.4?.55-.3*ease(seg(u,3,4.5)):.25+.65*ease(seg(u,6.6,8))),need=u<6.4?.55:.55-.07*ease(seg(u,6.6,8));const diff=sup-need;let v=.5+diff*.75;
  const y0=500,hh=300;line(120,y0,480,y0,DIM,2);[[170,'つくる',TEAL,sup],[330,'必要',GOLD,need]].forEach(b=>{rr(b[0],y0-hh*b[3],100,hh*b[3],6,{fill:b[2],a:.85});txt(b[1],b[0]+50,y0+26,19,b[2],{w:900})});txt('無効電力',300,y0-hh-26,21,INK,{w:900});
  arrow(500,330,600,330,DIM,{lw:4});
  rvGauge(780,330,120,v,1,'電圧');
  if(u>=3&&u<6.4)banner('足りない → 電圧が下がる',RED,seg(u,3.6,4.2)*(1-seg(u,6,6.4)),120,28);if(u>=6.6&&u<10.5)banner('余る → 電圧が上がる',GOLD,seg(u,7.8,8.4)*(1-seg(u,10,10.5)),120,28);
  if(u>=.4&&u<3)txt('つりあっていれば、電圧は保たれる',780,520,20,GREEN,{w:900,a:seg(u,.4,1)*(1-seg(u,2.6,3))});
  const pa=seg(u,9.6,10.4);card(960,200,280,260,TEAL,pa,0);txt('対になる関係',1100,236,19,TEAL,{w:900,a:pa});pill('有効電力 ⇔ 周波数',1100,310,GOLD,{a:pa,size:18});pill('無効電力 ⇔ 電圧',1100,380,RED,{a:pa,size:18})},'road');
cap(.5,6,'無効電力が足りないと、電圧が下がる。逆に、余ると、電圧が上がる。');cap(6.4,11.4,'有効電力と周波数の関係と、対になっている。無効電力は、電圧のつりあいだ。');ev(3.4,'dn');ev(7.8,'up');ev(9.8,'ding');

// ---- 7 near, capacitor ----
scene(13,'使う場所の近くで補う',TAGV,(u,d,t)=>{bgPlant(t);const y=380,cap_=u>=6;
  box(50,y-40,120,80,'発電所',BLUE,{size:20});line(170,y,960,y,'#566177',4);for(let i=0;i<3;i++)rvHouse(1010+i*85,y+55,.9,1,.9);line(960,y,1220,y,'#566177',4);
  // voltage profile
  const pa=seg(u,.6,1.4);txt('線の途中の電圧',170,84,18,DIM,{al:'left',w:700,a:pa});
  const ck=ease(seg(u,6.6,9.5));curve(px=>{const p=(px-170)/790;return 120+95*p-ck*70*seg(p,.72,1)},170,960,cap_?GOLD:RED,pa,4,100);
  if(u>1){const a=seg(u,1,1.6)*(cap_?.25:1);for(let i=0;i<6;i++){const p=(t*.22+i/6)%1;circ(170+p*790,y,5,RED,{glow:RED,a:a*(1-p*.85)})}}
  if(!cap_&&u>2.6)txt('遠くから運ぶと、とちゅうで電圧が下がる',560,y-60,21,RED,{w:900,a:seg(u,2.6,3.2)});
  const ca=seg(u,6,6.8);if(ca>0){line(900,y,900,y+70,GOLD,3,{a:ca});rvCap(900,y+110,GOLD,ca);for(let i=0;i<5;i++){const p=.5+.5*Math.sin(t*3+i*.6);circ(900+120*p,y,5,RED,{glow:RED,a:ca})}pill('コンデンサ',900,y+185,GOLD,{a:ca,size:20});pill('使う場所の近くに置く',560,y+120,GOLD,{a:seg(u,7.6,8.2),size:21})}
  const v=cap_?.3+.2*ease(seg(u,6.6,9.5)):.3;rvGauge(1100,150,64,v,1,'町の電圧');
  if(u>10)txt('近くで補えば、電圧が持ち上がる',560,y-60,22,GREEN,{w:900,a:seg(u,10,10.7)})},'road');
cap(.5,5.6,'無効電力は、遠くから運ぶと、とちゅうで電圧を下げてしまう。運びにくい。');cap(6,12,'だから、使う場所の近くで補う。コンデンサを入れると、町の電圧が持ち上がる。');ev(1.2,'tick');ev(3,'dn');ev(6.2,'click');ev(8.5,'up');ev(10.2,'ok');

// ---- 8 night ----
scene(12,'夜は、逆。電圧が上がりすぎる',TAGV,(u,d,t)=>{bgPlant(t);const y=350,ra=seg(u,5.2,6);
  for(let i=0;i<30;i++)circ(rnd(i)*W,rnd(i+50)*220,rnd(i+7)*1.4+.4,'#dfe8ff',{a:.3+.5*Math.abs(Math.sin(t+i))});circ(180,90,26,'#EFE3B8',{glow:GOLD2,blur:30});circ(170,82,26,'#0a1426');txt('夜：負荷が軽い',300,100,22,INK,{al:'left',w:900,a:seg(u,.5,1.1)});
  box(50,y-40,120,80,'発電所',BLUE,{size:20});line(170,y,960,y,'#566177',4);line(960,y,1220,y,'#566177',4);for(let i=0;i<3;i++)rvHouse(1010+i*85,y+55,i===0?.5:0,1,.9);
  const v=u<3?.5:(u<5.4?.5+.3*ease(seg(u,3,5)):.8-.3*ease(seg(u,6.6,9)));const hi=v>.6;
  // surplus reactive dots pile up
  for(let i=0;i<6;i++){const p=(t*.25+i/6)%1;circ(170+p*790,y,5,RED,{glow:RED,a:seg(u,2.4,3)*(1-ra*.7)})}
  if(ra>0){line(880,y,880,y+80,GOLD,3,{a:ra});rvCoil(880,y+130,GOLD,ra,5);line(880,y+176,880,y+196,GOLD,3,{a:ra});for(let i=0;i<5;i++){const p=(t*.6+i/5)%1;circ(880,y+p*80,5,RED,{glow:RED,a:ra*(1-p)})}pill('リアクトル',880,y+232,GOLD,{a:ra,size:20});pill('余りを吸って、電圧を下げる',640,545,GOLD,{a:seg(u,7.2,7.8),size:21})}
  rvGauge(1100,150,64,v,1,'町の電圧');if(hi&&u<6)txt('上がりすぎ',1100,275,20,GOLD,{w:900,a:seg(u,3.6,4.2)});
  if(u>10)txt('足りなければ補い、余れば吸う',640,610,22,GREEN,{w:900,a:seg(u,10,10.7)})},'deep');
cap(.5,6,'夜は、負荷が軽い。無効電力が余って、電圧が上がりすぎることがある。');cap(6.4,11.4,'そこで、リアクトルで余りを吸って、電圧を下げる。補うのと、逆の仕事だ。');ev(3.4,'up');ev(5.4,'tick');ev(6.2,'click');ev(8.5,'dn');

// ---- 9 collapse ----
scene(13,'電圧が崩れるとき',TAGV,(u,d,t)=>{bgPlant(t);
  const cx=320,cy=320,R=140,L=[['重い負荷で、足りなくなる',RED,-1.57],['電圧が下がる',GOLD,.52],['電流がふえる',TEAL,2.62]];
  const ang=-1.57+(t*1.2);circ(cx,cy,R,'rgba(147,160,181,.35)',{stroke:1,lw:3});[-.52,1.57,3.67].forEach(m=>{const px=cx+Math.cos(m)*R,py=cy+Math.sin(m)*R,tx=-Math.sin(m),ty=Math.cos(m);line(px-tx*12+ty*9,py-ty*12-tx*9,px+tx*4,py+ty*4,DIM,4);line(px-tx*12-ty*9,py-ty*12+tx*9,px+tx*4,py+ty*4,DIM,4)});
  const spin=seg(u,3.6,12);L.forEach((p,i)=>{const px=cx+Math.cos(p[2])*R,py=cy+Math.sin(p[2])*R,a=seg(u,.6+i*1.2,1.2+i*1.2);pill(p[0],px+(i===0?0:(i===1?70:-70)),py+(i===0?-48:(i===1?48:48)),p[1],{a,size:18})});
  if(u>3.6){const a=seg(u,3.6,4.2);circ(cx+Math.cos(ang)*R,cy+Math.sin(ang)*R,9,RED,{glow:RED,a});txt('くり返す',cx,cy,24,RED,{w:900,a:a*(.6+.4*Math.sin(t*4))})}
  // voltage vs time
  const ax=700,ay=500,aw=500,ah=300;axes(ax,ay,aw,ah,'時間','電圧',seg(u,.4,1));const prog=seg(u,2,12);
  const vf=px=>{const k=(px-ax)/aw;const y0=ay-ah*(.8-.12*Math.min(k/.55,1)*(k<.55?1:1)-(k>.55?Math.pow((k-.55)/.45,1.8)*.62:0));return y0};
  curve(vf,ax,ax+aw*prog,RED,1,5,100);
  if(prog>0){const q=ax+aw*prog;circ(q,vf(q),8,RED,{glow:RED})}
  if(prog>.2)txt('はじめは、ゆっくり下がる',ax+120,ay-ah-6,17,GOLD,{w:700,a:seg(prog,.2,.3)*(1-seg(prog,.55,.65))});
  if(prog>.6)txt('あるところから、一気に崩れる',ax+aw-20,ay-ah+60,19,RED,{al:'right',w:900,a:seg(prog,.6,.7)});
  if(u>11.2)pill('そうなる前に、無効電力を補う',640,580,GREEN,{a:seg(u,11.2,11.9),size:21});rvNote()},'tense');
cap(.5,6.8,'重い負荷で無効電力が足りなくなると、電圧が下がる。すると電流がふえる。');cap(7.2,12.4,'ふえた電流が、さらに電圧を下げる。連鎖すると、一気に崩れてしまう。');ev(1,'tick');ev(3.8,'alarm');ev(8,'dn');ev(10,'down');

// ---- 10 end ----
scene(7,'',TAGV,(u,d,t)=>{endcard(u,t,'足りなければ補い、余れば吸う。','無効電力：電圧を守るための、もうひとつのつりあい')},'bright');
cap(.8,6.5,'有効電力は、周波数を守る。無効電力は、電圧を守る。どちらも、毎瞬のつりあいだ。');ev(2,'big');
