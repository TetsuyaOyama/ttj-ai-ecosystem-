const TAGW=['配管とは何か',BLUE],TAGF=['事実：公開資料にもとづく',BLUE],TAGO=['この講座の整理',GOLD],TAGN=['つまずきやすい点',RED];
function pwPipe(pts,p=1,a=1,w=28){path(pts,p,'#c9d3e6',w,{a});path(pts,p,'#0f1b2e',w-8,{a})}
function pwFlow(pts,t,col,a=1,n=5,sp=.25){if(a<=0)return;for(let i=0;i<n;i++){const q=along(pts,(t*sp+i/n)%1);circ(q[0],q[1],5,col,{glow:col,blur:10,a})}}
function pwRing(cx,cy,R,wall,a=1){circ(cx,cy,R,'#c9d3e6',{a});circ(cx,cy,R-wall,'#0a1526',{a});circ(cx,cy,R,'#8793a8',{stroke:1,lw:3,a})}
function pwValve(px,py,a=1,col=GOLD){x.save();x.globalAlpha*=a;x.fillStyle='#0a1526';x.strokeStyle=col;x.lineWidth=3;x.beginPath();x.moveTo(px-30,py-24);x.lineTo(px-30,py+24);x.lineTo(px,py);x.closePath();x.fill();x.stroke();x.beginPath();x.moveTo(px+30,py-24);x.lineTo(px+30,py+24);x.lineTo(px,py);x.closePath();x.fill();x.stroke();x.restore();line(px,py,px,py-52,col,3,{a});line(px-24,py-52,px+24,py-52,col,5,{a})}

// 1 title
scene(6,'',TAGW,(u,d,t)=>{bgPlant(t);const a=seg(u,.5,1.5),P=[[80,500],[420,500],[420,580],[860,580],[860,500],[1200,500]];pwPipe(P,1,a);pwFlow(P,t,TEAL,a,8,.18);title('配管とは何か','流すもの・圧力・温度が、管を決める',a,{y:210,size:84,k:'配管溶接の講座 第 1 章'})},'warm');
cap(.8,5.6,'配管とは何か。流すものと、圧力と、温度が、管の決まりを変える。');ev(.6,'ding');

// 2 path of fluid
scene(11,'配管は、流体の通り道',TAGF,(u,d,t)=>{bgPlant(t);
  const a0=seg(u,.4,1);txt('配管は、流体を決められた場所へ運ぶ設備',640,70,26,INK,{w:900,a:a0});
  const P1=[[230,365],[470,365]],P2=[[590,185],[590,270]],P3=[[710,365],[1010,365]];
  pwPipe(P1,seg(u,1,2),1);pwPipe(P2,seg(u,3,4),1);pwPipe(P3,seg(u,5.2,6.2),1);
  pwFlow(P1,t,GOLD,seg(u,2,2.4));pwFlow(P2,t,TEAL,seg(u,4,4.4),3);pwFlow(P3,t,DIM,seg(u,6.2,6.6));
  box(60,320,170,90,'原料',GOLD,{a:seg(u,.6,1.2),size:24});box(470,270,240,190,'機械',BLUE,{a:seg(u,.6,1.2),size:30});box(1010,320,200,90,'使い終わったもの',DIM,{a:seg(u,5,5.6),size:20});box(505,115,170,70,'熱・冷たさ',TEAL,{a:seg(u,2.8,3.4),size:21});
  txt('原料を機械へ送る',150,450,20,GOLD,{w:900,a:seg(u,2,2.6)});txt('熱や冷たさを運ぶ',790,150,20,TEAL,{w:900,a:seg(u,4,4.6)});txt('外へ出す',1110,450,20,DIM,{w:900,a:seg(u,6.2,6.8)});
  [['水',BLUE],['空気',TEAL],['蒸気',RED],['油',GOLD],['ガス',GREEN]].forEach((f,i)=>pill(f[0],400+i*120,590,f[1],{a:seg(u,7+i*.35,7.5+i*.35),size:22}));txt('流体の例',250,590,19,DIM,{w:700,a:seg(u,7,7.5)})},'cool');
cap(.5,5.6,'配管は、水、空気、蒸気、油、ガスなどの流体を運ぶ設備だ。');cap(5.8,10.6,'原料を機械へ送り、熱や冷たさを運び、使い終わったものを外へ出す。');ev(1,'tick');ev(3,'tick');ev(5.2,'tick');ev(7,'ok');

// 3 three conditions
scene(11,'まず決まる 3 つ',TAGF,(u,d,t)=>{bgPlant(t);
  const I=[['流体の種類',TEAL],['圧力',GOLD],['温度',RED]];
  I.forEach((c,i)=>{const a=out(seg(u,.5+i*1.1,1.2+i*1.1)),y=140+i*130;card(70,y,340,96,c[1],a,0);txt(c[0],240,y+48,30,c[1],{w:900,a});arrow(412,y+48,520,y+48,c[1],{a:a*.9,lw:3})});
  const a2=out(seg(u,3.6,4.4));card(540,120,640,430,GOLD,a2,0);txt('管の種類と、管の厚さ（壁厚）が決まる',860,160,24,INK,{w:900,a:a2});
  const p=seg(u,5,8.6),wall=16+34*p;pwRing(860,340,120,wall,a2);txt('壁厚',860+120-wall/2,340,18,'#06101e',{w:900,a:a2*seg(u,5,5.6)});
  if(u>5)for(let k=0;k<8;k++){const an=k/8*Math.PI*2+.4;arrow(860+Math.cos(an)*14,340+Math.sin(an)*14,860+Math.cos(an)*(30+30*p),340+Math.sin(an)*(30+30*p),RED,{a:a2,lw:3,h:9})}
  txt('使う圧力に耐えるように、壁厚を決める',860,500,21,GOLD2,{w:900,a:seg(u,6.4,7.2)});
  txt('出典：ある大学の講義資料（発行年は記載なし）。ほかに速度・運転条件・施工条件も見る',1244,622,14,DIM,{al:'right',w:700,a:seg(u,2,2.6)})},'warm');
cap(.5,5.2,'配管を考えるとき、まず決まるのは、流体の種類、圧力、温度。');cap(5.4,10.6,'管の種類と、管の厚さ、壁厚は、それをもとに選ぶ。');ev(.6,'tick');ev(1.7,'tick');ev(2.8,'tick');ev(5,'up');

// 4 standards by pressure
scene(13,'圧力で、管の規格が分かれる',TAGF,(u,d,t)=>{bgPlant(t);
  const X0=250,K=80,Y=450,a0=seg(u,.3,.9);axes(X0,Y,860,330,'','',a0);txt('圧力（MPa）',X0+860,Y+4,16,DIM,{al:'right',w:700,a:a0});
  for(const m of[0,1,5,10]){line(X0+m*K,Y,X0+m*K,Y+8,DIM,2,{a:a0});txt(String(m),X0+m*K,Y+28,17,DIM,{w:700,a:a0})}
  const a1=seg(u,.8,1.4),b1=seg(u,1.2,3);txt('SGP（JIS G 3452）　配管用炭素鋼鋼管',X0,150,24,TEAL,{al:'left',w:900,a:a1});rr(X0,175,K*b1,40,6,{fill:TEAL,glow:TEAL,a:a1});txt('1 MPa 程度まで',X0+K*1+20,195,19,TEAL,{al:'left',w:900,a:seg(u,3,3.6)});
  txt('水・空気・蒸気・油・ガスなどの、低圧の流体に使う',X0,245,20,INK,{al:'left',w:700,a:seg(u,3.4,4)});
  const a2=seg(u,5.4,6),b2=seg(u,5.8,8.6);txt('STPG（JIS G 3454）　圧力配管用炭素鋼鋼管',X0,310,24,GOLD,{al:'left',w:900,a:a2});rr(X0,335,K*10*b2,40,6,{fill:GOLD,glow:GOLD,a:a2});txt('約 10 MPa まで',X0+K*10-210,355,19,'#06101e',{al:'left',w:900,a:seg(u,8.6,9.2)});
  txt('約 10 MPa までの圧力の流体に使う',X0,405,20,INK,{al:'left',w:700,a:seg(u,9,9.6)});
  pill('SGP は低圧向け。約 10 MPa までは、STPG の仕事',640,570,RED,{a:seg(u,10.6,11.3),size:19});
  txt('メーカーの公開資料の目安（2026 年 11 月 21 日確認）',1244,622,14,DIM,{al:'right',w:700,a:seg(u,1,1.6)})},'road');
cap(.5,5.2,'日本産業規格の管は、使う圧力で規格が分かれている。');cap(5.4,9.2,'SGP は、1 MPa 程度までの低圧の流体に使う。');cap(9.4,12.6,'STPG は、約 10 MPa までの圧力の流体に使う。');ev(1.2,'up');ev(5.8,'up');ev(10.6,'no');

// 5 pressure and wall
scene(12,'圧力と、壁の厚さ',TAGF,(u,d,t)=>{bgPlant(t);
  const p=seg(u,1,8),cx=330,cy=330,wall=14+36*p;pwRing(cx,cy,170,wall,seg(u,.3,.9));
  for(let k=0;k<12;k++){const an=k/12*Math.PI*2,r0=20,r1=20+(170-wall-30)*(.25+.75*p);arrow(cx+Math.cos(an)*r0,cy+Math.sin(an)*r0,cx+Math.cos(an)*r1,cy+Math.sin(an)*r1,RED,{lw:4,h:11,a:seg(u,.8,1.4)})}
  txt('中から押す力',cx,cy+225,22,RED,{w:900,a:seg(u,.8,1.4)});
  const a1=out(seg(u,2.2,3)),a2=out(seg(u,5,5.8)),a3=out(seg(u,8,8.8));
  card(640,130,540,120,GOLD,a1,0);txt('圧力の単位 MPa（メガパスカル）',670,170,22,GOLD,{al:'left',w:900,a:a1});txt('1 MPa は、約 10 気圧',670,215,26,INK,{al:'left',w:900,a:a1});
  card(640,285,540,100,RED,a2,0);txt('数字が大きいほど、',670,322,22,INK,{al:'left',w:900,a:a2});txt('管が中から押される力が強い',670,360,22,RED,{al:'left',w:900,a:a2});
  card(640,420,540,130,TEAL,a3,0);txt('圧力が高い配管ほど、',670,458,22,INK,{al:'left',w:900,a:a3});txt('管を厚くし、溶接の品質と検査も厳しくなる',670,498,21,TEAL,{al:'left',w:900,a:a3});
  txt('壁の厚さと矢印の長さは、説明用のイメージ',1244,622,14,DIM,{al:'right',w:700,a:seg(u,1,1.6)})},'tense');
cap(.5,5.4,'圧力の単位 MPa は、1 MPa が約 10 気圧。大きいほど、管が中から押される。');cap(5.6,11.4,'圧力が高い配管ほど、管を厚くし、溶接の品質と検査も厳しくなる。');ev(1,'up');ev(2.2,'tick');ev(5,'tick');ev(8,'ok');

// 6 five parts
scene(13,'配管を作る 5 つの部品',TAGO,(u,d,t)=>{bgPlant(t);
  const Y=420,P=[[60,Y],[1210,Y]];pwPipe(P,seg(u,.3,1.2),1);
  const C=[['管','流体の通り道','溶接でつなぐことが多い',140,TEAL],['継手','管どうしをつなぎ、','向きや枝分かれを作る',380,BLUE],['バルブ','流れを開閉し、','流量や圧力を調節',620,GOLD],['フランジ','円盤の形の継手。','取り外せる接続にする',860,GREEN],['支持','管の重さと動きを','受け止めて固定する',1100,RED]];
  C.forEach((c,i)=>{const a=out(seg(u,1.4+i*1.8,2+i*1.8)),px=c[3];
    if(i===1){pwPipe([[px,Y],[px,Y-90]],a,1,28)}
    if(i===2){rr(px-34,Y-16,68,32,4,{fill:'#0f1b2e',a});pwValve(px,Y,a,c[4])}
    if(i===3){rr(px-22,Y-60,16,120,3,{fill:'#c9d3e6',a});rr(px+6,Y-60,16,120,3,{fill:'#c9d3e6',a});rr(px-6,Y-52,12,104,2,{fill:GOLD,a});for(const yy of[-50,50]){line(px-30,Y+yy,px+30,Y+yy,DIM,4,{a})}}
    if(i===4){line(px,Y+14,px,Y+90,RED,6,{a});line(px-60,Y+90,px+60,Y+90,RED,6,{a});x.save();x.globalAlpha*=a;x.strokeStyle=RED;x.lineWidth=3;x.beginPath();x.arc(px,Y,22,.2,Math.PI-.2);x.stroke();x.restore();for(let k=0;k<6;k++)line(px-60+k*24,Y+90,px-72+k*24,Y+104,DIM,2,{a})}
    ring(px,Y,i===1?70:52,c[4],a*.9);
    line(px,175+86,px,Y-(i===1?72:56),c[4],2,{a:a*.6,dash:[4,7]});
    txt(c[0],px,150,28,c[4],{w:900,a,glow:c[4]});txt(c[1],px,200,18,INK,{w:700,a});txt(c[2],px,228,18,INK,{w:700,a})});
  pill('5 つに整理するのは、この講座のやり方',640,600,GOLD,{a:seg(u,11,11.7),size:18});
  txt('支持の説明は、一般的な技術の説明',1100,545,15,DIM,{w:700,a:seg(u,10,10.6)})},'bright');
cap(.5,5.4,'配管は、5 つの部品の組み合わせ。管、継手、バルブ。');cap(5.6,12.4,'フランジと、支持が加わる。支持は、管の重さと動きを受け止めて固定する。');for(let i=0;i<5;i++)ev(1.4+i*1.8,'tick');

// 7 flange
scene(11,'フランジ ＝ 取り外せる接続',TAGF,(u,d,t)=>{bgPlant(t);
  const Y=340,dl=(1-ease(seg(u,3.2,5.4)))*230,gy=(1-ease(seg(u,5.2,6.2)))*-150,by=(1-ease(seg(u,6.4,7.4)))*-90,a0=seg(u,.3,.9);
  const lx=-dl,rx=dl;
  rr(120+lx,Y-45,484,90,0,{fill:'#c9d3e6',a:a0});rr(132+lx,Y-33,472,66,0,{fill:'#0f1b2e',a:a0});rr(664+rx,Y-45,496,90,0,{fill:'#c9d3e6',a:a0});rr(664+rx,Y-33,484,66,0,{fill:'#0f1b2e',a:a0});
  rr(604+lx,Y-95,24,190,3,{fill:'#9aa7bd',stroke:INK,lw:2,a:a0});rr(640+rx,Y-95,24,190,3,{fill:'#9aa7bd',stroke:INK,lw:2,a:a0});
  rr(628,Y-85+gy,12,170,2,{fill:GOLD,glow:GOLD,a:a0*seg(u,2,2.6)});
  const ba=seg(u,6.4,7);for(const yy of[-80,80]){line(590,Y+yy+by,690,Y+yy+by,DIM,7,{a:ba});rr(580,Y+yy-12+by,12,24,2,{fill:INK,a:ba});rr(688,Y+yy-12+by,12,24,2,{fill:INK,a:ba*seg(u,7.4,7.9)})}
  const w=seg(u,1.2,1.8);if(u<3.2)txt('管の端に溶接でつける',lx+470,Y-130,20,RED,{w:900,a:w});
  const L=seg(u,8,8.7);
  txt('円盤の形の継手',300,180,22,INK,{w:900,a:L});arrow(400,192,596,Y-98,DIM,{a:L*.8,lw:2});
  txt('ボルトとナットで締める',1000,180,22,INK,{w:900,a:L});arrow(930,192,700,Y-84,DIM,{a:L*.8,lw:2});
  txt('ガスケット：すき間をふさぐ部品',640,500,22,GOLD,{w:900,a:L});arrow(640,478,634,Y+92,GOLD,{a:L*.8,lw:2});
  pill('管が太いときに使う。あとで取り外せる接続になる',640,600,GREEN,{a:seg(u,9,9.7),size:19})},'cool');
cap(.5,4,'フランジは、管の端に溶接でつける円盤。');cap(4.2,8,'間にガスケットを挟み、ボルトとナットで締める。');cap(8.2,10.6,'あとで取り外せる。管が太いときに使う。');ev(3.2,'whoosh');ev(5.6,'thud');ev(7,'click');ev(7.6,'click');

// 8 drawing info
scene(10,'図面に描かれる情報',TAGF,(u,d,t)=>{bgPlant(t);
  const P=[[100,380],[400,380],[560,430],[900,430],[900,290],[1180,290]],a0=seg(u,.3,1.2);
  path(P,seg(u,.3,2.2),INK,5);pwFlow(P,t,TEAL,seg(u,2.2,2.6),7,.14);
  const a1=seg(u,2.4,3),a2=seg(u,3.8,4.4),a3=seg(u,5.2,5.8),a4=seg(u,6.6,7.2),a5=seg(u,8,8.6);
  txt('流体の流れる経路',250,330,21,TEAL,{w:900,a:a1});
  x.save();x.globalAlpha*=a2;x.strokeStyle=GOLD;x.lineWidth=3;x.beginPath();x.arc(400,380,60,0,.9);x.stroke();x.restore();txt('勾配（傾き）',480,350,21,GOLD,{w:900,a:a2});
  rr(620,445,240,40,4,{fill:'rgba(147,160,181,.2)',stroke:BLUE,lw:2.5,dash:[8,5],a:a3});for(let k=0;k<10;k++)line(630+k*24,485,650+k*24,445,BLUE,2,{a:a3*.7});txt('断熱材',740,520,21,BLUE,{w:900,a:a3});
  x.save();x.globalAlpha*=a4;pwValve(900,360,1,RED);x.restore();txt('バルブ',990,350,21,RED,{w:900,a:a4});
  circ(900,430,16,GREEN,{stroke:1,lw:3,a:a5});txt('継手の仕様',1020,455,21,GREEN,{w:900,a:a5});
  pill('配管と計器をつなぐ図 ＝ 配管計装線図（P&ID）。くわしくは第 3 章',640,610,GOLD,{a:seg(u,8.6,9.3),size:18})},'road');
cap(.5,4.6,'配管の図面には、流体の流れる経路のほかに、いろいろな情報が描かれる。');cap(4.8,9.4,'継手の仕様、勾配、断熱材、バルブなど。くわしくは第 3 章で扱う。');ev(2.4,'tick');ev(3.8,'tick');ev(5.2,'tick');ev(6.6,'tick');ev(8,'tick');

// 9 pitfalls
scene(11,'つまずきやすい 3 つの点',TAGN,(u,d,t)=>{bgPlant(t);
  R3(u,[['配管は、どれも同じ管ではない','流体・圧力・温度で、材料も規格も厚さも変わる',RED],['MPa の数字は、管の太さではない','MPa は圧力の単位。大きいほど、中から押す力が強い',RED],['SGP を、高圧にも使えると思わない','SGP は低圧の流体向け。約 10 MPa までは STPG の仕事',RED]],'流すもの・圧力・温度が、管を決める',GOLD,{step:2.4});
  for(let i=0;i<3;i++){const a=out(seg(u,.8+i*2.4,1.5+i*2.4));ring(1070,188+i*140,26,RED,a);line(1058,176+i*140,1082,200+i*140,RED,4,{a});line(1082,176+i*140,1058,200+i*140,RED,4,{a})}},'tense');
cap(.5,6.2,'どれも同じ管ではない。MPa は太さではない。SGP は低圧向けだ。');cap(6.4,10.4,'流すもの、圧力、温度が、管を決める。');ev(.8,'no');ev(3.2,'no');ev(5.6,'no');ev(8.4,'ok');

// 10 end
scene(7,'',TAGW,(u,d,t)=>{endcard(u,t,'流すもの・圧力・温度が、管を決める。','配管とは何か：流体の通り道')},'bright');
cap(.8,6.5,'圧力が高いほど、管は厚く、溶接も検査も厳しくなる。');ev(2,'big');
