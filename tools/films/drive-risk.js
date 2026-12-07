const TAGR=['RISK AND SAFETY',GOLD];
const TAGS=['制度・公的資料の備え',TEAL];
const TAGE=['体験記（筆者の体験）',GOLD2];
const TAGO=['体験記と制度を分ける',BLUE];
// ---- custom drawing ----
function drCar(cx,gy,s,o={}){x.save();x.translate(cx,gy);x.scale(s,s);car(0,0,o);x.restore()}
function drCross(px,py,s,col,a=1,lw=5){line(px-s,py-s,px+s,py+s,col,lw,{a,glow:col,blur:8});line(px-s,py+s,px+s,py-s,col,lw,{a,glow:col,blur:8})}
function drChip(s,px,py,col,a=1){pill(s,px,py,col,{a,size:15})}
function drMoon(px,py,r,col,a=1){circ(px,py,r,col,{a,glow:col,blur:14});circ(px+r*.45,py-r*.25,r*.9,'#0a1526',{a})}
function drShield(px,py,col,a=1,s=1){x.save();x.globalAlpha*=a;x.translate(px,py);x.scale(s,s);x.strokeStyle=col;x.lineWidth=4;x.shadowColor=col;x.shadowBlur=10;x.beginPath();x.moveTo(-20,-18);x.lineTo(0,-27);x.lineTo(20,-18);x.lineTo(20,2);x.quadraticCurveTo(16,20,0,28);x.quadraticCurveTo(-16,20,-20,2);x.closePath();x.stroke();x.restore()}
function drIcon(k,px,py,col,a=1){
  if(k===0){drMoon(px-6,py,18,col,a);txt('z',px+22,py-14,22,col,{w:900,a});txt('z',px+34,py-28,16,col,{w:900,a})}
  else if(k===1){x.save();x.globalAlpha*=a;x.strokeStyle=col;x.lineWidth=4;x.lineJoin='round';x.beginPath();x.moveTo(px-18,py-24);x.lineTo(px+18,py-24);x.lineTo(px+10,py+8);x.lineTo(px-10,py+8);x.closePath();x.moveTo(px,py+8);x.lineTo(px,py+26);x.moveTo(px-12,py+26);x.lineTo(px+12,py+26);x.stroke();x.restore();drCross(px,py-8,14,RED,a,4)}
  else if(k===2){x.save();x.globalAlpha*=a;x.strokeStyle=col;x.lineWidth=4;x.lineJoin='round';x.beginPath();x.moveTo(px,py-26);x.lineTo(px+26,py+20);x.lineTo(px-26,py+20);x.closePath();x.stroke();x.restore();txt('!',px,py+4,28,col,{w:900,a})}
  else if(k===3){drShield(px,py,col,a)}
  else if(k===4){drCar(px,py+22,.3,{a,chip:false});txt('?',px+4,py-14,26,col,{w:900,a})}
  else{coins(px,py+16,3,col,a);line(px+26,py-18,px+46,py+8,RED,4,{a,glow:RED,blur:8})}}

// ---- 1 title ----
scene(6,'',TAGR,(u,d,t)=>{bgRoad(t);const a=seg(u,.4,1.2);
  drCar(300+80*Math.sin(t*.6),560,.9,{lights:1,a});
  title('運転の仕事の、リスクと安全','夜通し、他人を乗せて走る仕事。どんな危険があり、何で備えるか',a,{y:170,size:64,k:'RISK AND SAFETY'})},'road');
cap(.8,5.8,'夜通し、他人を乗せて走る仕事。そこには、どんな危険があるのだろう。');ev(.6,'ding');ev(3,'tick');

// ---- 2 six risks ----
scene(13,'リスクの一覧',TAGS,(u,d,t)=>{bgPlant(t);
  txt('この仕事の、主なリスクと備え',640,76,30,INK,{w:900,a:seg(u,.2,.8)});
  const C=[['疲労・眠気','備え：勤務のあとの休息期間'],['酒気帯び','備え：点呼でアルコール検知器'],['事故','備え：ドライブレコーダーの記録'],['防犯','備え：ドライブレコーダー（実験）'],['車両の状態','備え：点検整備の一般の決まり'],['賃金の控除','備え：全額払いの原則など']];
  C.forEach((c,i)=>{const a=out(seg(u,.8+i*.9,1.5+i*.9)),px=100+(i%3)*370,py=120+Math.floor(i/3)*205;
    card(px,py,340,185,RED,a,0);drIcon(i,px+60,py+62,RED,a);txt(c[0],px+112,py+62,30,INK,{al:'left',w:900,a});
    line(px+24,py+112,px+316,py+112,'rgba(147,160,181,.35)',2,{a});txt(c[1],px+170,py+148,18,TEAL,{w:700,a})});
  if(u>7.8)banner('備えは、リスクを小さくするもの。なくすものではない',GOLD,seg(u,7.8,8.5),590,26)},'tense');
cap(.5,7,'疲れ、酒気、事故、防犯、車の状態、そして賃金の控除。リスクは、6つに整理できる。');cap(7.4,12.4,'どれにも、制度や道具の備えがある。ただし、備えはリスクを小さくするもので、なくすものではない。');ev(1,'tick');ev(2.8,'tick');ev(4.6,'tick');ev(8,'ding');

// ---- 3 fatigue ----
scene(11,'疲労・眠気と休息期間',TAGS,(u,d,t)=>{bgPlant(t);
  txt('疲労・眠気への備えの中心は、勤務のあとの休息期間',640,92,28,INK,{w:900,a:seg(u,.2,.8)});
  const B=[[70,360,'勤務',GOLD],[450,360,'休息期間',TEAL],[830,380,'勤務',GOLD]];
  B.forEach((b,i)=>{const a=out(seg(u,.6+i*.7,1.3+i*.7));rr(b[0],270,b[1],120,16,{fill:'rgba(8,16,30,.92)',stroke:b[3],lw:3,a,glow:b[3],blur:12});txt(b[2],b[0]+b[1]/2,414,26,b[3],{w:900,a})});
  const k=ease(seg(u,1.4,3.6));drCar(110+k*250,372,.38,{a:seg(u,1.2,1.6)*(1-seg(u,3.6,3.9)),chip:false});
  const m=seg(u,3.8,4.5);drMoon(640,325,30,TEAL,m);txt('z',690,300,30,TEAL,{w:900,a:m*(.5+.5*Math.sin(t*3))});txt('z',712,274,22,TEAL,{w:900,a:m*(.5+.5*Math.sin(t*3+1.5))});
  const k2=ease(seg(u,5.2,7));drCar(870+k2*260,372,.38,{a:seg(u,5.2,5.6),chip:false});
  const a2=seg(u,6.2,7);card(140,462,1000,112,TEAL,a2,0);drChip('制度（厚生労働省の教材）',330,462,TEAL,a2);
  txt('必要な睡眠時間をとれるよう、勤務のあとに、一定の休息期間が必要。',640,505,24,INK,{w:700,a:a2});
  txt('ハイヤーは、拘束時間の基準は適用されないが、休息期間は必要。',640,545,22,INK,{w:700,a:a2});
  const a3=seg(u,8.6,9.3);pill('体験記：観光地や海辺で、朝まで仮眠することもあった',640,622,GOLD2,{a:a3,size:20})},'deep');
cap(.5,6,'疲れと眠気への備えの中心は、勤務のあとの休息期間だ。');cap(6.4,10.6,'ハイヤーも、拘束時間の基準は適用されないが、休息期間は必要。');ev(1.4,'tick');ev(3.8,'ping');ev(5.2,'tick');ev(8.6,'tick');

// ---- 4 alcohol check ----
scene(10,'酒気帯びと点呼',TAGS,(u,d,t)=>{bgPlant(t);
  txt('乗務の前とあとの点呼で、アルコール検知器を使う',640,92,28,INK,{w:900,a:seg(u,.2,.8)});
  rr(100,440,1080,16,8,{fill:'#16233b',stroke:'#3b4558',lw:2,a:seg(u,.2,.8)});
  for(let i=0;i<14;i++)line(130+i*78,448,160+i*78,448,'rgba(245,241,227,.35)',3,{a:seg(u,.2,.8)});
  [[300,'乗務の前の点呼',1.2,2.6],[980,'乗務のあとの点呼',7,8.4]].forEach((c,i)=>{const px=c[0],a=out(seg(u,c[2]-.8,c[2]));
    rr(px-34,236,68,104,12,{fill:'rgba(8,16,30,.95)',stroke:BLUE,lw:3,a,glow:BLUE,blur:10});rr(px-12,336,24,22,5,{fill:'#16233b',stroke:BLUE,lw:3,a});
    const ok=seg(u,c[3],c[3]+.4);circ(px,268,10,ok>0?GREEN:'#566177',{a,glow:ok>0?GREEN:null});rr(px-20,290,40,28,4,{fill:'#0a1424',stroke:'#4d6a99',lw:2,a});
    txt(c[1],px,192,22,INK,{w:900,a});if(ok>0)check(px+62,268,30,GREEN,ok);
    ring(px,288,32+8*Math.sin(t*5),BLUE,a*seg(u,c[2],c[2]+.3)*(1-ok)*.7)});
  const k=ease(seg(u,3.6,6.6));drCar(300+680*k,452,.5,{a:seg(u,.2,.8),chip:false});
  arrow(330,505,950,505,GOLD,{a:seg(u,3.6,4.2),lw:4});txt('乗務（他人を乗せて走る）',640,540,22,GOLD,{w:900,a:seg(u,3.6,4.2)});
  txt('平成23年5月1日から、酒気帯びの確認に、検知器を使う（国土交通省）',640,610,22,INK,{w:700,a:seg(u,8.2,9)})},'deep');
cap(.5,5,'酒気帯びへの備えは、乗務の前とあとの点呼。アルコール検知器を使う。');cap(5.4,9.4,'乗務の前に確かめ、走り終えたあとにも、もう一度確かめる。');ev(2.6,'ok');ev(8.4,'ok');ev(3.6,'tick');

// ---- 5 drive recorder ----
scene(13,'事故と防犯：ドライブレコーダー',TAGS,(u,d,t)=>{bgPlant(t);
  txt('事故への備え：ドライブレコーダー',640,86,28,INK,{w:900,a:seg(u,.2,.8)});
  line(80,310,1200,310,'#3b4558',4,{a:seg(u,.2,.8)});
  const k=ease(seg(u,1.2,4.2)),cx=190+k*410;
  if(seg(u,1,1.4)>0){x.save();x.globalAlpha*=seg(u,1,1.4)*.5;x.fillStyle='rgba(127,168,245,.25)';x.beginPath();x.moveTo(cx+110,226);x.lineTo(cx+330,170);x.lineTo(cx+330,290);x.closePath();x.fill();x.restore()}
  drCar(cx,310,.62,{a:seg(u,.4,1),chip:false});circ(cx+84,240,6,RED,{a:seg(u,1,1.4),glow:RED});
  rr(740,236,150,74,10,{fill:'#0d1c33',stroke:'#8793a8',lw:3,a:seg(u,.4,1)});
  const hit=seg(u,4.2,4.5);if(hit>0){drCross(720,262,22,RED,hit);ring(720,262,34+6*Math.sin(t*6),RED,hit)}
  txt('事故',720,208,20,RED,{w:900,a:hit});
  const bx0=160,bx1=1120;rr(bx0,405,bx1-bx0,14,7,{fill:'#16233b',stroke:'#3b4558',lw:2,a:seg(u,.2,.8)});
  const win=seg(u,4.4,5.2);rr(520,396,360,32,10,{fill:'rgba(217,184,74,.25)',stroke:GOLD,lw:3,a:win,glow:GOLD,blur:10});
  drCross(700,412,10,RED,seg(u,4.2,4.5),4);
  const ph=160+(bx1-bx0)*ease(seg(u,1.2,6));circ(ph,412,8,TEAL,{a:seg(u,1.2,1.6)*(1-seg(u,6,6.4)),glow:TEAL});
  txt('事故の前後の、映像と車両のデータを記録する',700,366,20,GOLD,{w:900,a:win});
  [[340,'事故の分析',BLUE],[700,'安全教育',GREEN],[1060,'防犯の実験',TEAL]].forEach((c,i)=>{const a=out(seg(u,5.6+i*.7,6.3+i*.7));arrow(700,436,c[0],486,c[2],{a:a*.8,lw:3});pill(c[1],c[0],510,c[2],{a,size:22})});
  txt('調査報告書：タクシーでは、事故率の低下が確認された',640,562,22,INK,{w:700,a:seg(u,8.2,9)});
  if(u>9.8){pill('平成18年3月の古い資料。今の機器や制度は、最新の資料で確かめる',640,606,RED,{a:seg(u,9.8,10.5),size:20})}},'tense');
cap(.5,6,'事故への備えは、ドライブレコーダー。事故の前後の映像と、車のデータを残す。');cap(6.4,12.4,'分析と安全教育に使い、タクシーでは事故率の低下が確認された。防犯の実験も行われた。');ev(4.3,'thud');ev(5,'ping');ev(8.2,'tick');ev(9.8,'tick');

// ---- 6 vehicle gacha ----
scene(10,'車両の当たり外れ',TAGE,(u,d,t)=>{bgPlant(t);
  txt('車は共有。その日どの車に当たるかは、決まっていない',640,92,28,INK,{w:900,a:seg(u,.2,.8)});
  const X=[250,640,1030];
  const sh=Math.floor(u*5)%3,fin=u>4.6;const pick=fin?2:sh;
  X.forEach((cx,i)=>{const a=seg(u,.4+i*.3,1+i*.3),on=(u>1.6&&pick===i);
    rr(cx-150,170,300,230,18,{fill:'rgba(8,16,30,.9)',stroke:on?(fin?RED:GOLD):'#3b4558',lw:on?4:2.5,a,glow:on?(fin?RED:GOLD):null,blur:14});
    drCar(cx,330,.62,{a,chip:false});txt('？',cx,210,38,on?(fin?RED:GOLD):DIM,{w:900,a:a*(fin&&i!==2?.35:1)})});
  const f=seg(u,4.8,5.4);if(f>0){drCross(1030+110,208,16,RED,f,5);pill('古くて、傷んだ車',1030,432,RED,{a:f,size:20})}
  pill('「車両ガチャ」と、筆者は感じていた',640,500,GOLD2,{a:seg(u,6,6.7),size:22});
  txt('共有の車の状態は、運転者が自分では選べない。',640,570,22,INK,{w:700,a:seg(u,7.2,7.9)});
  txt('気になる点は、会社の運行管理者に伝える。',640,610,22,TEAL,{w:700,a:seg(u,8.3,9)})},'tense');
cap(.5,5.2,'筆者の勤務では、車は共有だった。その日、どの車に当たるかは、決まっていない。');cap(5.6,9.6,'古くて傷んだ車が回ってくることも。気になる点は、運行管理者に伝える。');ev(1.6,'tick');ev(2.4,'tick');ev(3.2,'tick');ev(4.8,'thud');

// ---- 7 inspection rules ----
scene(11,'点検整備の決まり',TAGS,(u,d,t)=>{bgPlant(t);
  txt('営業用の車の、点検と整備の決まり',640,86,28,INK,{w:900,a:seg(u,.2,.8)});
  const a1=seg(u,.5,1.1);card(80,130,1120,150,TEAL,a1,0);txt('日常点検：1日1回、運行を始める前',130,168,24,TEAL,{al:'left',w:900,a:a1});
  for(let i=0;i<10;i++){const b=out(seg(u,1.3+i*.25,1.8+i*.25));rr(130+i*104,200,84,56,10,{fill:'rgba(8,16,30,.95)',stroke:TEAL,lw:2.5,a:b});txt(String(i+1),130+i*104+14,216,14,DIM,{al:'left',w:700,a:b});check(130+i*104+42,236,26,GREEN,b)}
  const a2=seg(u,4.2,4.8);card(80,305,1120,130,BLUE,a2,0);txt('定期点検：3か月ごと',130,343,24,BLUE,{al:'left',w:900,a:a2});
  for(let i=0;i<4;i++){const b=out(seg(u,4.8+i*.5,5.4+i*.5));rr(130+i*262,370,238,46,10,{fill:'rgba(127,168,245,.12)',stroke:BLUE,lw:2.5,a:b});txt('3か月',130+i*262+119,393,20,BLUE,{w:700,a:b})}
  const a3=seg(u,7.2,7.9);person(150,520,'',GOLD,a3);txt('整備管理者',150,578,18,GOLD,{w:900,a:a3});
  txt('一定の台数以上の車を使う事業者が選ぶ。',240,505,22,INK,{w:700,a:a3,al:'left'});
  txt('点検の結果をもとに、運行してよいかを決める。',240,545,22,INK,{w:700,a:a3,al:'left'});
  if(u>9)pill('点検整備をする決まり。車の状態の水準を保証するものではない',640,615,RED,{a:seg(u,9,9.7),size:20})},'bright');
cap(.5,6.4,'営業用の車は、運行を始める前に毎日、日常点検。3か月ごとに、定期点検をする。');cap(6.8,10.6,'事業者が選ぶ整備管理者が、運行してよいかを決める。ただし、状態の保証ではない。');ev(1.4,'tick');ev(3.2,'tick');ev(4.8,'click');ev(7.3,'ok');

// ---- 8 wage deductions ----
scene(10,'賃金の控除',TAGO,(u,d,t)=>{bgPlant(t);
  txt('事故があったときの、賃金の天引き',640,86,28,INK,{w:900,a:seg(u,.2,.8)});
  const a=seg(u,.4,1);rr(190,150,900,80,14,{fill:'rgba(217,184,74,.18)',stroke:GOLD,lw:3,a,glow:GOLD,blur:12});txt('賃金（本来の額）',540,190,26,GOLD,{w:900,a});
  const m=ease(seg(u,2,3.4));rr(890,150+100*m,200,80,14,{fill:'rgba(240,117,106,.18)',stroke:RED,lw:3.5,a:seg(u,2,2.3),dash:[10,6]});
  txt('天引き',990,190+100*m,26,RED,{w:900,a:seg(u,2,2.6)});
  drChip('体験記',730,250+100*m,GOLD2,seg(u,2.4,3));txt('事故があると、天引きがあった',1090,370,20,GOLD2,{al:'right',w:700,a:seg(u,3.2,3.9)});
  const b=seg(u,4.8,5.5);card(100,430,520,130,TEAL,b,0);txt('全額払いの原則',360,480,28,TEAL,{w:900,a:b});txt('労働基準法（第05章）',360,525,18,INK,{w:700,a:b});
  const c=seg(u,5.8,6.5);card(660,430,520,130,TEAL,c,0);txt('賠償予定の禁止',920,480,28,TEAL,{w:900,a:c});txt('労働基準法（第05章）',920,525,18,INK,{w:700,a:c});
  drChip('制度',360,430,TEAL,b);drChip('制度',920,430,TEAL,c);
  txt('どちらも、制度の備え。詳しくは、第05章で見た。',640,618,22,INK,{w:700,a:seg(u,7.6,8.3)})},'deep');
cap(.5,5,'体験記では、事故があると、賃金の天引きがあった。');cap(5.4,9.4,'制度の側には、全額払いの原則と、賠償予定の禁止がある。第05章で見た内容だ。');ev(2.4,'down');ev(4.8,'tick');ev(5.8,'tick');

// ---- 9 night town blurred ----
scene(11,'夜の街は、ぼかして書く',TAGE,(u,d,t)=>{bgRoad(t*.2);
  const f=ease(seg(u,3.2,5.6));
  for(let i=0;i<9;i++){const bx=40+i*140,bh=140+rnd(i+30)*160;rr(bx,540-bh,110,bh,6,{fill:'#0a1526',stroke:'#27406b',lw:2});for(let k=0;k<4;k++)for(let j=0;j<4;j++)if(rnd(i*16+k*4+j)>.45)rr(bx+14+k*22,540-bh+20+j*30,12,16,2,{fill:'rgba(239,221,154,.7)'})}
  x.save();x.globalAlpha*=f*.93;const g=x.createLinearGradient(0,150,0,560);g.addColorStop(0,'rgba(10,21,38,.85)');g.addColorStop(1,'rgba(30,40,60,.95)');x.fillStyle=g;x.fillRect(0,150,W,400);x.restore();
  for(let i=0;i<6;i++){const q=(t*.04+i/6)%1;rr(-200+q*1500,200+i*52,380,40,20,{fill:'rgba(147,160,181,.18)',a:f})}
  txt('夜の街を走ると、知らなくてよい場所まで覚えてしまうことがある',640,92,26,INK,{w:900,a:seg(u,.3,1)});
  drChip('体験記',640,130,GOLD2,seg(u,.3,1));
  txt('これ以上は、書かない',640,300,48,INK,{w:900,a:seg(u,4.6,5.4),glow:BLUE});
  txt('お客さんや場所、組織が特定されるおそれがあるため',640,368,24,INK,{w:700,a:seg(u,5.6,6.2)});
  txt('犯罪や特定の団体の描写は、この講座の目的ではない',640,408,22,INK,{w:700,a:seg(u,6.6,7.2)});
  pill('困ったときは、運行管理者や警察などの窓口に相談する',640,620,GREEN,{a:seg(u,8,8.7),size:22})},'deep');
cap(.5,5.2,'夜の街を走ると、知らなくてよい場所まで覚えてしまう。体験記は、そこをぼかして書く。');cap(5.6,10.6,'人や場所が特定されるおそれがあるから。困ったときは、運行管理者や警察などの窓口へ。');ev(3.4,'whoosh');ev(8,'ok');

// ---- 10 end ----
scene(7,'',TAGR,(u,d,t)=>{endcard(u,t,'備えで、リスクを小さくする。','運転の仕事のリスクと安全：体験記と制度を、分けて読む')},'bright');
cap(.8,6.5,'備えがあっても、リスクはゼロにならない。体験記は一人の体験で、すべての会社に当てはまるわけではない。');ev(2,'big');
