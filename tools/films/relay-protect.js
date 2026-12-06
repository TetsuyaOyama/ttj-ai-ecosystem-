const TAGR=['PROTECTIVE RELAY',RED];
// ---- custom drawing ----
function rlFlow(pts,t,col,a=1,n=9,sp=.35,rev=false){if(a<=0)return;for(let i=0;i<n;i++){let p=(t*sp+i/n)%1;if(rev)p=1-p;const q=along(pts,p);circ(q[0],q[1],5,col,{glow:col,blur:12,a})}}
function rlPylon(px,gy,top,a=1){x.save();x.globalAlpha*=a;x.strokeStyle='rgba(200,214,235,.8)';x.lineWidth=2.5;x.beginPath();x.moveTo(px-30,gy);x.lineTo(px,top);x.lineTo(px+30,gy);x.moveTo(px-18,gy-(gy-top)*.45);x.lineTo(px+18,gy-(gy-top)*.45);x.moveTo(px-44,top+14);x.lineTo(px+44,top+14);x.stroke();x.restore();rr(px-4,top+14,8,14,2,{fill:'#d6dde9',a})}
function rlBolt(x1,y1,x2,y2,t,a=1){const fr=Math.floor(t*14),n=9;const pts=[];for(let i=0;i<=n;i++){const e=(i===0||i===n)?0:1;pts.push([x1+(x2-x1)*i/n+(rnd(i*3.7+fr)-.5)*46*e,y1+(y2-y1)*i/n])}const dr=(c,w,al)=>{x.save();x.globalAlpha*=a*al;x.strokeStyle=c;x.lineWidth=w;x.lineJoin='round';x.shadowColor='#bcd8ff';x.shadowBlur=26;x.beginPath();pts.forEach((p,i)=>i?x.lineTo(p[0],p[1]):x.moveTo(p[0],p[1]));x.stroke();x.restore()};dr('#9fc4ff',9,.5);dr('#ffffff',3.5,1)}
function rlCloud(px,py,a=1){x.save();x.globalAlpha*=a;x.fillStyle='#39465e';x.shadowColor='#000';x.shadowBlur=0;[[0,0,46],[-60,12,36],[60,12,38],[-28,-26,34],[30,-24,36]].forEach(c=>{x.beginPath();x.arc(px+c[0],py+c[1],c[2],0,7);x.fill()});x.restore()}
function rlBreaker(px,py,open,col,a=1,s=34){rr(px-s/2,py-s/2,s,s,6,{fill:open>.5?'rgba(8,16,30,.95)':col,stroke:col,lw:3,a,glow:col,blur:10});if(open>.5)line(px-s*.3,py+s*.3,px+s*.3,py-s*.3,col,3,{a})}
function rlHouse(px,py,lit,a=1,s=1){x.save();x.globalAlpha*=a;x.translate(px,py);x.scale(s,s);x.beginPath();x.moveTo(-34,0);x.lineTo(-34,-34);x.lineTo(0,-62);x.lineTo(34,-34);x.lineTo(34,0);x.closePath();x.fillStyle='rgba(13,28,51,.95)';x.fill();x.strokeStyle='#4d6a99';x.lineWidth=2.5;x.stroke();if(lit>0){x.shadowColor='#FFD77A';x.shadowBlur=22*lit}x.fillStyle=lit>0?mix('#2a3447','#FFE9B0',lit):'#2a3447';x.fillRect(-12,-28,24,20);x.restore()}
function rlGround(px,py,col=DIM,a=1){line(px,py-14,px,py,col,3,{a});line(px-22,py,px+22,py,col,3,{a});line(px-14,py+8,px+14,py+8,col,3,{a});line(px-7,py+16,px+7,py+16,col,3,{a})}
function rlGauge(px,py,r,v,col,a=1){x.save();x.globalAlpha*=a;circ(px,py,r,'rgba(8,16,30,.95)');circ(px,py,r,col,{stroke:1,lw:3,glow:col,blur:10});x.strokeStyle='rgba(147,160,181,.6)';x.lineWidth=2;x.beginPath();x.arc(px,py,r-10,Math.PI*.8,Math.PI*2.2);x.stroke();const an=Math.PI*.8+Math.PI*1.4*clamp(v);line(px,py,px+Math.cos(an)*(r-14),py+Math.sin(an)*(r-14),col,4);circ(px,py,5,INK);x.restore()}
function rlNote(a=1){txt('数字は説明用のイメージ',1244,622,14,DIM,{al:'right',w:700,a})}
function rlSpark(px,py,t,k){if(k<=0)return;for(let i=0;i<10;i++){const ph=(t*2.2+rnd(i))%1,an=rnd(i*3+1)*6.28,r=ph*46;circ(px+Math.cos(an)*r,py+Math.sin(an)*r*.8,2.4,'#FFD27A',{a:(1-ph)*k,glow:'#FFB347'})}circ(px,py,12*k,'#FFF1C2',{glow:'#FF8A3D',blur:30,a:.9*k})}

// ---- 1 title ----
scene(6,'',TAGR,(u,d,t)=>{bgPlant(t);const a=seg(u,.5,1.5);const y=470;rlPylon(260,y+60,y-120,a);rlPylon(1020,y+60,y-120,a);line(100,y-90,1180,y-90,GOLD,3,{a,glow:GOLD});rlFlow([[100,y-90],[1180,y-90]],t,GOLD,a,10,.2);
  const f=seg(u,3,3.2)*(1-seg(u,4.8,5.4));if(f>0){rlBolt(640,y-175,640,y-90,t,f);rlSpark(640,y-90,t,f)}
  title('保護リレー','故障を見つけて、そこだけを切り離す',a,{y:190,size:84,k:'PROTECTIVE RELAYING'})},'tense');
cap(.8,5.8,'電気の道に故障が起きたとき、すばやく見つけて切り離す。その役目が、保護リレーだ。');ev(.6,'ding');ev(3,'big');

// ---- 2 lightning ----
scene(11,'送電線に雷が落ちる',TAGR,(u,d,t)=>{bgPlant(t);const y=300,sx=760,gy=520;
  rr(60,250,140,100,12,{fill:'rgba(8,16,30,.9)',stroke:BLUE,lw:2.5});txt('変電所',130,300,20,INK,{w:700});rr(1080,250,140,100,12,{fill:'rgba(8,16,30,.9)',stroke:BLUE,lw:2.5});txt('変電所',1150,300,20,INK,{w:700});
  [360,600,930].forEach(px=>rlPylon(px,gy,y-30));line(200,y,1080,y,GOLD,3,{glow:GOLD});
  line(40,gy,1240,gy,'rgba(92,195,199,.45)',2);for(let i=0;i<40;i++)line(60+i*30,gy,48+i*30,gy+12,'rgba(92,195,199,.25)',2);txt('大地',1200,gy+34,16,DIM,{w:700});
  const fault=u>3.2;rlFlow([[200,y],[sx,y]],t,GOLD,seg(u,.4,1)*(fault?1:1),10,.3);rlFlow([[1080,y],[sx,y]],t,GOLD,fault?1:0,8,.3);if(!fault)rlFlow([[sx,y],[1080,y]],t,GOLD,1,6,.3);
  rlCloud(sx-20,120,seg(u,.6,1.4));pill('送電線に雷が落ちる',320,130,GOLD,{a:seg(u,1,1.6),size:20});
  const bf=seg(u,2.6,2.8)*(1-seg(u,3.6,4));if(bf>0){rlBolt(sx-20,160,sx,y,t,bf);rr(0,0,W,H,0,{fill:'#bcd8ff',a:.16*bf})}
  if(fault){const a=seg(u,3.2,3.8);rlSpark(sx,y,t,a);rlFlow([[sx,y],[sx,gy]],t,RED,a,8,.8);line(sx,y,sx,gy,'rgba(240,117,106,.35)',14,{a});
    arrow(300,y-50,sx-40,y-50,RED,{a:seg(u,4.2,4.8),lw:4,glow:1});arrow(1000,y-50,sx+40,y-50,RED,{a:seg(u,4.2,4.8),lw:4,glow:1});
}
  if(u>4.6)banner('電線と大地がつながり、大電流が流れこむ',RED,seg(u,4.6,5.2),600,26);},'tense');
cap(.5,5,'送電線は、野外の高いところにある。雷が落ちると、電線と大地がつながってしまう。');cap(5.4,10.4,'すると、大きな電流が、電線から大地へどっと流れこむ。これが故障だ。');ev(2.7,'big');ev(3.3,'alarm');ev(7,'buzz');

// ---- 3 consequences ----
scene(11,'放っておくと',TAGR,(u,d,t)=>{bgPlant(t);
  const C=[[60,'設備が焼ける',RED],[450,'系統全体がゆらぐ',GOLD],[840,'待ってはいられない',TEAL]];C.forEach((c,i)=>{const a=seg(u,.4+i*1.8,1+i*1.8);card(c[0],130,380,380,c[2],a,0);txt(c[1],c[0]+190,172,24,c[2],{w:900,a})});
  // card1: overheating box
  {const a=seg(u,.6,1.2),k=ease(seg(u,1.5,6));rr(130,250,240,160,14,{fill:mix('#1b2740','#7a2a22',k),stroke:mix('#7FA8F5','#F0756A',k),lw:3,glow:mix('#7FA8F5','#F0756A',k),a});txt('変圧器など',250,330,22,INK,{w:900,a});for(let i=0;i<9;i++){const p=(t*.45+rnd(i))%1;circ(160+rnd(i+5)*180,250-p*80,5+p*12,'#ffb347',{a:k*(1-p)*.6})}
    if(k>.5)txt('熱で、こわれる',250,450,20,RED,{w:900,a:seg(u,4,4.6)})}
  // card2: wobble
  {const a=seg(u,2.4,3),k=seg(u,3,8);const cy=290;curve(px=>cy-38*Math.sin((px-480)/30+t*5)*(1+k*Math.sin(t*3+px/60)*.5)+k*(rnd(Math.floor(px/9)+Math.floor(t*10))-.5)*18,480,800,GOLD,a,4,100);line(480,cy,800,cy,DIM,1.5,{a:a*.6,dash:[4,8]});
    for(let i=0;i<4;i++){const f=k>0?(.4+.6*Math.abs(Math.sin(t*8+i*2.1))):1;rlHouse(510+i*90,470,f*a,a,.62)}
    if(k>.3)txt('電気の質が乱れ、広がる',640,385,20,GOLD,{w:900,a:seg(u,5,5.6)})}
  // card3: stopwatch
  {const a=seg(u,4.2,4.8),px=1030,py=300,r=80,sw=seg(u,4.8,9.5);circ(px,py,r,'rgba(8,16,30,.95)',{a});circ(px,py,r,TEAL,{stroke:1,lw:4,a,glow:TEAL,blur:10});rr(px-9,py-r-24,18,14,3,{fill:TEAL,a});
    x.save();x.globalAlpha*=a;x.beginPath();x.moveTo(px,py);x.arc(px,py,r-8,-Math.PI/2,-Math.PI/2+6.28*sw*.18);x.closePath();x.fillStyle='rgba(240,117,106,.55)';x.fill();x.restore();const an=-Math.PI/2+6.28*sw*.18;line(px,py,px+Math.cos(an)*(r-12),py+Math.sin(an)*(r-12),INK,4,{a});circ(px,py,6,INK,{a});
    txt('短い時間で、切る',1030,430,20,TEAL,{w:900,a:seg(u,6,6.6)})}
  if(u>8.8)pill('だから、すばやく見つけて、切りはなす',640,580,GOLD,{a:seg(u,8.8,9.5),size:21})},'tense');
cap(.5,5.4,'故障を放っておくと、大きな電流で設備が焼け、系統全体がゆらいでしまう。');cap(5.8,10.4,'待ってはいられない。故障は、短い時間で切りはなしたい。');ev(1.5,'alarm');ev(4.8,'tick');ev(8.8,'ok');

// ---- 4 three roles ----
scene(13,'3 人の分担 ＝ 写す・判断する・切る',TAGR,(u,d,t)=>{bgPlant(t);const y=470,cx=300,bx=980,fx=1120;
  line(70,y,1210,y,GOLD,4,{glow:GOLD});const cut=u>10.6;rlFlow([[70,y],[fx,y]],t,GOLD,cut?0:.9,10,.3);if(cut)rlFlow([[70,y],[bx-20,y]],t,GOLD,.7,5,.3);
  // CT
  const a1=seg(u,.5,1.1),a2=seg(u,2.4,3),a3=seg(u,4.3,4.9);
  x.save();x.globalAlpha*=a1;x.strokeStyle=TEAL;x.lineWidth=5;x.shadowColor=TEAL;x.shadowBlur=14;x.beginPath();x.ellipse(cx,y,18,38,0,0,7);x.stroke();x.restore();pill('① 写す',cx,y+78,TEAL,{a:a1,size:21});txt('計器用の変成器',cx,y+118,16,INK,{w:700,a:a1});
  // relay
  card(530,130,220,120,GOLD,a2,1);txt('保護リレー',640,170,24,GOLD,{w:900,a:a2});const lamp=u>8.8&&u<12?1:0;circ(600,215,10,lamp?RED:'#39424f',{a:a2,glow:lamp?RED:null});txt(lamp?'故障！':'見張り中',690,215,17,lamp?RED:DIM,{w:900,a:a2});
  pill('② 判断する',640,290,GOLD,{a:a2,size:21});txt('おかしいかを決める',640,330,16,INK,{w:700,a:a2});
  // breaker
  rlBreaker(bx,y,cut?1:0,GREEN,a3,48);pill('③ 切る',bx,y+78,GREEN,{a:a3,size:21});txt('遮断器',bx,y+118,16,INK,{w:700,a:a3});
  line(cx,y-38,cx,250,'rgba(92,195,199,.35)',2,{a:a2,dash:[4,8]});
  // demo
  if(u>7){const f=seg(u,7,7.3);rlGround(fx,y+150,DIM,f);line(fx,y,fx,y+134,RED,3,{a:f,dash:[6,6]});if(!cut)rlSpark(fx,y,t,f);if(!cut)rlFlow([[fx,y],[fx,y+134]],t,RED,f,6,.8)}
  packet([[cx,y-40],[640,250]],seg(u,7.6,8.8),'電流の様子',TEAL,{size:16});packet([[750,190],[bx,190],[bx,y-30]],seg(u,9.3,10.6),'切れ！',RED,{size:18});
  if(cut)txt('開いた：故障がとりのぞかれた',bx,y-80,18,GREEN,{w:900,a:seg(u,10.7,11.3)});
  if(u>5.4&&u<7)txt('もしも故障が起きたら…',640,400,24,INK,{w:900,a:seg(u,5.4,6)*(1-seg(u,6.6,7))})},'road');
cap(.5,6.2,'分担は 3 つ。電気の様子を写す。おかしいかを判断する。そして、遮断器で切る。');cap(6.6,12.4,'故障が起きると、写した情報がリレーに届く。リレーが判断し、遮断器へ、切れと指令を出す。');ev(.8,'tick');ev(2.6,'tick');ev(4.5,'tick');ev(7.2,'alarm');ev(10.6,'click');

// ---- 5 compare both ends ----
scene(14,'両端をくらべる',TAGR,(u,d,t)=>{bgPlant(t);const y=330,xa=300,xb=900,gy=520;
  const inside=u>=5&&u<10.2,outside=u>=10.4;const fx=inside?600:1070;const fault=inside||outside;
  line(70,y,1210,y,GOLD,4,{glow:GOLD});line(70,gy,1210,gy,'rgba(92,195,199,.35)',2);
  rr(xa,y+34,xb-xa,16,6,{fill:'rgba(127,168,245,.2)',stroke:BLUE,lw:2,a:seg(u,.5,1.1)});txt('守る区間',(xa+xb)/2,y+82,18,BLUE,{w:900,a:seg(u,.5,1.1)});
  const inV=1;const outV=inside?.35:1;
  rlFlow([[70,y],[fx>xb||!fault?1210:fx,y]],t,GOLD,1,fault?8:12,.3);if(fault&&inside)rlFlow([[fx,y],[1210,y]],t,GOLD,.45,3,.3);
  if(fault){const f=seg(u,inside?5:10.4,inside?5.4:10.8);rlSpark(fx,y,t,f);line(fx,y,fx,gy,RED,3,{a:f,dash:[6,6]});rlFlow([[fx,y],[fx,gy]],t,RED,f,5,.8)}
  // meters
  const a1=seg(u,1.2,1.8);line(xa,y-6,xa,230,'rgba(147,160,181,.5)',2,{a:a1,dash:[4,6]});line(xb,y-6,xb,230,'rgba(147,160,181,.5)',2,{a:a1,dash:[4,6]});
  rlGauge(xa,170,56,.7*inV,TEAL,a1);rlGauge(xb,170,56,.7*outV,TEAL,a1);txt('入った電流',xa,262,17,TEAL,{w:900,a:a1});txt('出た電流',xb,262,17,TEAL,{w:900,a:a1});
  // difference box
  const diff=Math.abs(inV-outV),a2=seg(u,2.6,3.2);card(520,110,240,120,diff>.1?RED:GREEN,a2,1);txt('差',640,138,18,DIM,{w:700,a:a2});rr(560,158,160,22,6,{stroke:DIM,lw:2,a:a2});rr(560,158,160*diff/.7,22,6,{fill:diff>.1?RED:GREEN,a:a2});txt(diff>.1?'合わない':'ぴったり同じ',640,204,20,diff>.1?RED:GREEN,{w:900,a:a2});
  if(u>=2.6&&u<5)txt('ふだんは、入った分が、そのまま出ていく',640,430,22,GREEN,{w:900,a:seg(u,2.8,3.4)*(1-seg(u,4.6,5))});
  if(inside&&u>6.2)banner('合わない → 故障は、この区間の中',RED,seg(u,6.2,6.8)*(1-seg(u,9.6,10.2)),600,28);
  if(u>=10.2&&u<10.4)rr(0,0,W,H,0,{fill:'#000',a:.4});
  if(outside&&u>11.2)banner('区間の外の故障：差がなく、動かない',GREEN,seg(u,11.2,11.8),600,28);
  if(outside)txt('区間の外',1070,y-50,18,DIM,{w:700,a:seg(u,10.6,11.2)})},'road');
cap(.5,7,'区間の両端で、電流をくらべる。ふだんは、入った分がそのまま出ていく。');cap(7.4,13.4,'合わなければ、故障は区間の中にある。区間の外の故障なら、差はなく、動かない。');ev(1.3,'tick');ev(5,'alarm');ev(6.4,'no');ev(10.6,'alarm');ev(11.4,'ok');

// ---- 6 cut only that section ----
function rlLine3(u,t,mode){ // shared layout for scenes 6,7
  const y=290,B=400,C=880;line(100,y,1180,y,GOLD,4,{a:.3});return{y,B,C}}
scene(12,'そこだけを切る',TAGR,(u,d,t)=>{bgPlant(t);const y=290,B=400,C=880,fx=640,gy=480;
  const faultOn=u>=3,cut=u>=5.4;
  // sources
  box(30,y-34,80,68,'電源',BLUE,{size:18});box(1170,y-34,80,68,'電源',BLUE,{size:18});
  // lines
  const s1=!faultOn||cut?[[110,y],[B,y]]:[[110,y],[B,y]],on1=true;
  line(110,y,B,y,GOLD,4,{glow:GOLD});line(C,y,1170,y,GOLD,4,{glow:GOLD});line(B,y,C,y,cut?'#566177':GOLD,4,{glow:cut?null:GOLD,dash:cut?[6,8]:null});
  line(B,y,B,400,GOLD,3,{a:.7});line(C,y,C,400,GOLD,3,{a:.7});rlHouse(B,470,1);rlHouse(C,470,1);circ(B,y,7,INK);circ(C,y,7,INK);
  rlFlow([[110,y],[B,y]],t,GOLD,1,5,.25);rlFlow([[1170,y],[C,y]],t,GOLD,1,5,.25);
  if(!faultOn||!cut){rlFlow([[B,y],[faultOn?fx:C,y]],t,GOLD,1,faultOn?5:6,.3);rlFlow([[C,y],[faultOn?fx:B,y]],t,GOLD,1,faultOn?5:6,.3)}
  rlFlow([[B,y],[B,400]],t,GOLD,.9,3,.5);rlFlow([[C,y],[C,400]],t,GOLD,.9,3,.5);
  // fault
  if(faultOn&&!cut){const f=seg(u,3,3.4);rlSpark(fx,y,t,f);line(fx,y,fx,gy,RED,3,{a:f,dash:[6,6]});rlFlow([[fx,y],[fx,gy]],t,RED,f,5,.8);rlGround(fx,gy+14,DIM,f)}
  if(faultOn&&cut){rlSpark(fx,y,t,Math.max(0,1-seg(u,5.4,5.9)))}
  // breakers
  rlBreaker(B+40,y,cut?1:0,cut?RED:GREEN,1,34);rlBreaker(C-40,y,cut?1:0,cut?RED:GREEN,1,34);
  if(u>0.6&&u<3)pill('ふだん',640,160,GREEN,{a:seg(u,.6,1.2)*(1-seg(u,2.6,3)),size:20});
  if(faultOn&&!cut)banner('ここで故障',RED,seg(u,3,3.6)*(1-seg(u,5,5.4)),160,28);
  if(cut){pill('故障した区間の両端だけが開く',640,150,RED,{a:seg(u,5.4,6),size:21});txt('ほかは、流れつづける',250,215,20,GREEN,{w:900,a:seg(u,6.8,7.4)});txt('ほかは、流れつづける',1030,215,20,GREEN,{w:900,a:seg(u,6.8,7.4)});txt('家の明かりは、つきっぱなし',640,590,22,INK,{w:900,a:seg(u,8.4,9)})}},'road');
cap(.5,5.2,'故障が起きると、両側の電源から、故障の点へ電流が流れこむ。');cap(5.6,11,'故障した区間の両端だけが開く。ほかの区間は、流れつづける。');ev(3,'alarm');ev(5.4,'click');ev(5.5,'click');ev(7,'ok');

// ---- 7 backup ----
scene(12,'後ろの備え',TAGR,(u,d,t)=>{bgPlant(t);const y=290,B=500,C=880,fx=690,gy=480,BB=250;
  box(30,y-34,80,68,'電源',BLUE,{size:18});box(1170,y-34,80,68,'電源',BLUE,{size:18});
  const cutC=u>=3,bk=u>=7.6;
  line(110,y,BB,y,GOLD,4,{glow:bk?null:GOLD,a:bk?.25:1});line(BB,y,B,y,bk?'#566177':GOLD,4,{glow:bk?null:GOLD,dash:bk?[6,8]:null});line(C,y,1170,y,GOLD,4,{glow:GOLD});line(B,y,C,y,cutC?'#566177':GOLD,4,{dash:cutC?[6,8]:null,glow:cutC?null:GOLD});
  line(B,y,B,400,GOLD,3,{a:bk?.2:.7});line(C,y,C,400,GOLD,3,{a:.7});rlHouse(B,470,bk?0:1);rlHouse(C,470,1);
  rlFlow([[C,y],[1170,y]],t,GOLD,1,3,.25);rlFlow([[1170,y],[C,y]],t,GOLD,1,4,.25);
  if(!bk)rlFlow([[110,y],[B+40,y]],t,GOLD,1,5,.25);
  if(!cutC)rlFlow([[C,y],[fx,y]],t,GOLD,1,4,.3);
  if(!bk)rlFlow([[B+40,y],[fx,y]],t,GOLD,1,4,.3);
  const f=seg(u,.8,1.2);rlSpark(fx,y,t,f);line(fx,y,fx,gy,RED,3,{a:f,dash:[6,6]});if(!bk||!cutC)rlFlow([[fx,y],[fx,gy]],t,RED,f*(bk&&cutC?0:1),5,.8);rlGround(fx,gy+14,DIM,f);
  rlBreaker(B+40,y,0,RED,1,34);rlBreaker(C-40,y,cutC?1:0,cutC?RED:GREEN,1,34);rlBreaker(BB,y,bk?1:0,bk?RED:GREEN,1,34);
  if(u>=3.4){const a=seg(u,3.4,4);txt('開かない！',B+40,y-56,22,RED,{w:900,a});circ(B+40,y,32,RED,{stroke:1,lw:3,a:a*(.5+.5*Math.sin(t*10)),glow:RED})}
  // timer
  if(u>=3.4&&u<7.8){const a=seg(u,3.4,4)*(1-seg(u,7.4,7.8));card(430,525,420,90,GOLD,a,0);txt('少し遅れて、一段外側が',640,550,20,GOLD,{w:900,a});rr(480,570,320,16,8,{stroke:DIM,lw:2,a});rr(480,570,320*seg(u,4,7.5),16,8,{fill:GOLD,a})}
  if(bk){const a=seg(u,7.6,8.2);txt('外側の遮断器が切る',BB,y-56,22,GREEN,{w:900,a});pill('切れる範囲は少し広がるが、故障は止まる',640,570,GREEN,{a:seg(u,8.8,9.4),size:21})}
  pill('保護リレーには、後ろの備えがある',640,130,GOLD,{a:seg(u,.5,1.2),size:22})},'tense');
cap(.5,6,'もし遮断器が切れなかったら。そのときは、一段外側の遮断器が、少し遅れて切る。');cap(6.4,11,'切れる範囲は少し広がる。けれど、故障が系統に居すわるのは、止められる。');ev(1,'alarm');ev(3,'click');ev(3.5,'no');ev(7.6,'click');ev(9,'ok');

// ---- 8 reclose ----
scene(12,'入れ直し',TAGR,(u,d,t)=>{bgPlant(t);const y=250,sx=800,gy=420,bx=470;
  rlPylon(330,gy+20,y-30);rlPylon(620,gy+20,y-30);rlPylon(960,gy+20,y-30);
  box(50,y-34,90,68,'変電所',BLUE,{size:17});box(1140,y-34,90,68,'変電所',BLUE,{size:17});
  const hit=u>=1.6,open=u>=2.6&&u<6.4,recl=u>=6.4;
  line(140,y,1140,y,open?'#566177':GOLD,4,{glow:open?null:GOLD,dash:open?[6,8]:null});
  if(!open)rlFlow([[140,y],[1140,y]],t,GOLD,1,10,.28);
  rlBreaker(bx,y-0,open?1:0,open?RED:GREEN,1,34);
  // second line below, always on, feeds house
  line(140,y+200,1140,y+200,GOLD,3,{a:.0});
  rlCloud(sx,110,seg(u,.4,1)*(1-seg(u,3.6,4.2)));const bf=seg(u,1.5,1.7)*(1-seg(u,2.4,2.7));if(bf>0)rlBolt(sx,150,sx,y,t,bf);
  if(hit&&u<2.9){rlSpark(sx,y,t,1-seg(u,2.4,2.9))}
  // ionized cloud around strike fading
  if(open){const k=1-seg(u,2.8,5.8);circ(sx,y,50+30*k,'#ff9a4a',{a:.25*k,glow:'#ff8a3d',blur:30})}
  // flow after reclose
  // house with lamp (fed from another path)
  rlHouse(1010,gy+120,1,1,1);line(1010,gy+130,1010,gy+60,'#566177',3,{dash:[4,6]});
  // status
  if(u>=2.6&&u<6.4){pill('故障が消えるのを、待つ',440,150,TEAL,{a:seg(u,2.6,3.2),size:21});txt('空気が、もとの絶縁にもどる',sx,y+90,19,TEAL,{w:900,a:seg(u,3,3.6)});rr(sx-120,y+120,240,18,8,{stroke:DIM,lw:2});rr(sx-120,y+120,240*seg(u,2.8,6.2),18,8,{fill:TEAL});txt('短い時間',sx,y+160,17,DIM,{w:700})}
  if(recl){banner('自動で入れ直し：流れが、もどった',GREEN,seg(u,6.4,7)*(1-seg(u,9.6,10.2)),150,28);rlFlow([[140,y],[1140,y]],t,GOLD,1,10,.28)}
  if(u>=7.8){txt('ほかの道があれば、家の明かりは、そのまま',640,500,22,INK,{w:900,a:seg(u,7.8,8.4)});}
  if(u>=10.4)pill('故障が残っていたら、もう一度切れる',640,570,GOLD,{a:seg(u,10.4,11),size:20});
  rlBreaker(bx,y,open?1:0,open?RED:GREEN,1,34)},'road');
cap(.5,6.2,'雷の故障は、電気を切れば、空気がもとにもどる。短い時間のあと、自動で入れ直す。');cap(6.6,11.5,'うまくいけば、だれも気づかない。故障が残っていたら、もう一度切れる。');ev(1.6,'big');ev(2.7,'click');ev(6.5,'click');ev(8,'ok');

// ---- 9 balance ----
scene(11,'動かないのも、まちがえて動くのも、困る',TAGR,(u,d,t)=>{bgPlant(t);const x0=150,y0=520,hh=330;axes(x0,y0,640,hh,'時間','電流',1);
  // normal load bump and fault spike
  const nb=seg(u,.6,1.4),fb=seg(u,1.6,2.4);
  curve(px=>y0-50-35*Math.exp(-Math.pow((px-290)/55,2)),170,500,GREEN,nb,4,80);txt('ふだんの変動',330,y0-130,17,GREEN,{w:900,a:nb});
  curve(px=>y0-50-210*Math.exp(-Math.pow((px-620)/40,2)),500,780,RED,fb,4,80);txt('故障',620,y0-300,18,RED,{w:900,a:fb});
  // threshold
  const th=u<3.6?y0-30:(u<5.4?y0-30-(y0-30-(y0-270))*ease(seg(u,3.6,5.2)):(u<7?y0-270+(y0-270-(y0-170))*0:y0-270));
  let ty;if(u<3)ty=y0-70;else if(u<5)ty=y0-70-(y0-70-(y0-300))*ease(seg(u,3,5));else if(u<7)ty=y0-300+(y0-300-(y0-160))*0-(( y0-160)-(y0-300))*ease(seg(u,5.4,7))*-1;else ty=y0-160;
  if(u<3)ty=y0-70;else if(u<5.2)ty=y0-70-230*ease(seg(u,3,5));else if(u<7.4)ty=y0-300+140*ease(seg(u,5.4,7.2));else ty=y0-160;
  const ta=seg(u,2.4,3);line(x0,ty,x0+640,ty,BLUE,3,{a:ta,dash:[10,8],glow:BLUE});txt('動く線',x0+640,ty-14,16,BLUE,{al:'right',w:900,a:ta});
  const trigN=ty>y0-50-35+2,trigF=ty>y0-50-210+2;const lowTrip=ty>y0-50-35-1;const missF=ty<y0-50-210;
  // result panel
  const pa=seg(u,2.6,3.2);card(840,150,380,330,missF?RED:(lowTrip?GOLD:GREEN),pa,0);
  if(lowTrip){txt('敏感すぎる',1030,195,26,GOLD,{w:900,a:pa});txt('ふだんの変動で、まちがって動く',1030,245,18,INK,{w:700,a:pa});txt('→ 無駄な停電が広がる',1030,282,18,GOLD,{w:900,a:pa})}
  else if(missF){txt('鈍すぎる',1030,195,26,RED,{w:900,a:pa});txt('故障を見のがして、動かない',1030,245,18,INK,{w:700,a:pa});txt('→ 設備が焼ける',1030,282,18,RED,{w:900,a:pa})}
  else{txt('ちょうどいい',1030,195,26,GREEN,{w:900,a:pa});txt('ふだんは動かず、故障では動く',1030,245,18,INK,{w:700,a:pa});check(1030,340,48,GREEN,1)}
  if(u>8)pill('その両立を決めるのが、設定の仕事',640,590,GOLD,{a:seg(u,8,8.7),size:21});rlNote()},'cool');
cap(.5,5.4,'リレーは、ふだんの電流では動かず、故障のときだけ動く。その境目の設定がむずかしい。');cap(5.8,10.4,'敏感すぎれば、まちがって止める。鈍すぎれば、故障を見のがす。その両立が、設定の仕事だ。');ev(3.4,'tick');ev(5,'no');ev(7.4,'ok');

// ---- 10 end ----
scene(7,'',TAGR,(u,d,t)=>{endcard(u,t,'見つける。そこだけを切る。入れ直す。','保護リレー：系統を守る、見えない見張り番')},'bright');
cap(.8,6.5,'電気が止まらない毎日の裏には、故障を静かに片づける、この仕組みがある。');ev(2,'big');
