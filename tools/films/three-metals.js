const TAG1=['炭素鋼・ステンレス鋼・銅',TEAL],TAGC=['3 枚の板',GOLD],TAGH=['炭素鋼の敵',BLUE],TAGP=['炭素鋼の備え',BLUE],TAGS=['ステンレス鋼は逆',TEAL],TAGU=['銅',CUC()],TAGB=['ろう付け',CUC()],TAGG=['裏側の守り',GREEN],TAGT=['3 つを比べる',GOLD];
function CUC(){return '#e08a4c'}
const CU='#e08a4c',CUF='#b5683a',CUE='#e0a070',TM_STEEL='#39445c',TM_SUS='#6f7d96',TM_EDGE='#8793a8',TM_BG='#0a1526';
function tm_plate(px,py,w,h,fill,edge,a=1){rr(px,py,w,h,6,{fill,stroke:edge,lw:2.5,a})}
function tm_heat(px,py,w,h,cx,cy,r,k,a=1){if(k<=0)return;x.save();x.beginPath();x.roundRect(px,py,w,h,6);x.clip();
  const g=x.createRadialGradient(cx,cy,2,cx,cy,r);g.addColorStop(0,'rgba(255,240,170,'+(.95*k)+')');g.addColorStop(.35,'rgba(255,140,60,'+(.7*k)+')');g.addColorStop(1,'rgba(240,80,60,0)');
  x.globalAlpha*=a;x.fillStyle=g;x.fillRect(px,py,w,h);x.restore()}
function tm_dot(px,py,r,col,lab,a=1,tc){circ(px,py,r,col,{a});if(lab)txt(lab,px,py+1,r+2,tc||TM_BG,{w:900,a})}
function tm_cell(s,px,py,size,col,a){const L=[].concat(s);L.forEach((l,i)=>txt(l,px,py+(i-(L.length-1)/2)*(size+5),size,col,{w:700,a}))}

// 1 題
scene(6,'',TAG1,(u,d,t)=>{bgPlant(t);const a=seg(u,.5,1.5),k=seg(u,1,2.6)*(.85+.15*Math.sin(t*5));
  [[110,TM_STEEL,TM_EDGE,120],[460,TM_SUS,TM_EDGE,56],[810,CUF,CUE,210]].forEach(p=>{tm_plate(p[0]+30,470,300,70,p[1],p[2],a*.9);tm_heat(p[0]+30,470,300,70,p[0]+180,505,p[3],k,a)});
  title('炭素鋼・ステンレス鋼・銅','材料が変われば、敵が変わる',a,{y:190,size:80,k:'ステンレス鋼の部屋 第 9 章'});
  pill('しくみの説明です。作業の手引きではありません',640,610,DIM,{a:seg(u,1.8,2.6),size:20})},'cool');
cap(.8,5.6,'炭素鋼、ステンレス鋼、銅。材料が変わると、溶接の考え方も変わる。');ev(.6,'ding');

// 2 3 枚の板に、同じ熱を当てる
scene(16,'同じ熱を当てても、熱の広がり方が違う',TAGC,(u,d,t)=>{bgPlant(t);
  const A=seg(u,.3,.9),k=seg(u,2.5,6);
  const M=[['炭素鋼',BLUE,TM_STEEL,TM_EDGE,105,.75,'熱の広がり：ふつう','約 50',50,6],['ステンレス鋼',TEAL,TM_SUS,TM_EDGE,52,1,'熱の広がり：こもる','約 16',16,8],['銅',CU,CUF,CUE,190,.5,'熱の広がり：一気に逃げる','約 390',390,10]];
  M.forEach((m,i)=>{const px=40+i*410,py=170;card(px,100,380,420,m[1],A,0);txt(m[0],px+190,138,28,m[1],{w:900,a:A});
    tm_plate(px+30,py,320,100,m[2],m[3],A);tm_heat(px+30,py,320,100,px+190,py+50,m[4],k*m[5]+.001,A);
    txt(m[6],px+190,310,21,INK,{w:900,a:seg(u,5.4+i*.4,6.2+i*.4)});
    txt('熱伝導率（W/(m·K)）',px+190,372,15,DIM,{w:700,a:seg(u,7.4+i*1.2,8+i*1.2)});
    txt(m[7],px+190,412,34,m[1],{w:900,a:seg(u,7.6+i*1.2,8.4+i*1.2)});
    rr(px+30,450,Math.max(4,300*m[8]/390*ease(seg(u,8+i*1.2,9.4+i*1.2))),20,5,{fill:m[1],a:A*seg(u,7.8+i*1.2,8.2+i*1.2),glow:m[1],blur:10})});
  pill('銅は、炭素鋼のおよそ 8 倍、熱が逃げる',640,570,CU,{a:seg(u,12.6,13.4),size:19});
  txt('室温付近の代表値（おおよそ）。棒は、値に比例',40,628,13,DIM,{al:'left',w:700,a:seg(u,1,1.6)});txt('数字は説明用のイメージ（熱の広がり）',1244,690,13,DIM,{al:'right',w:700,a:seg(u,1,1.6)})},'tense');
cap(.5,5.6,'3 枚の板に、同じ熱を当てる。熱の広がり方が、材料でまったく違う。');cap(5.9,11.4,'炭素鋼はふつう。ステンレス鋼は、熱がこもる。銅は、熱が一気に逃げる。');cap(11.7,15.4,'熱伝導率の代表値は、約 50、約 16、約 390。');ev(2.5,'whoosh');ev(7.8,'tick');ev(9,'tick');ev(10.2,'tick');

// 3 炭素鋼の敵：水素による低温割れ
function tm_hatch(px,py,w,h,col,a=1){x.save();x.beginPath();x.rect(px,py,w,h);x.clip();x.strokeStyle=col;x.lineWidth=3;x.globalAlpha*=a;for(let i=-h;i<w;i+=10){x.beginPath();x.moveTo(px+i,py+h);x.lineTo(px+i+h,py);x.stroke()}x.restore()}
scene(14,'炭素鋼の敵：水素による低温割れ',TAGH,(u,d,t)=>{bgPlant(t);
  const T=[[70,'水素','溶接金属に入った水素',BLUE,.5],[460,'硬い組織','硬くなった組織',RED,2.4],[850,'引っぱる応力','引っぱる応力',GOLD,4.3]];
  T.forEach((c,i)=>{const a=out(seg(u,c[4],c[4]+.7));card(c[0],100,360,130,c[3],a,0);txt(c[1],c[0]+180,138,26,c[3],{w:900,a});txt(c[2],c[0]+180,184,17,INK,{w:700,a});check(c[0]+322,138,22,GREEN,seg(u,c[4]+.9,c[4]+1.5))});
  // 断面
  const A=seg(u,.5,1.2);tm_plate(340,360,260,100,TM_STEEL,TM_EDGE,A);tm_plate(680,360,260,100,TM_STEEL,TM_EDGE,A);
  rr(600,350,80,120,10,{fill:'#c9923e',a:A});
  const h1=seg(u,1.8,2.6);for(let i=0;i<7;i++){const px=612+rnd(i)*56,py=372+rnd(i+9)*80;tm_dot(px,py,6,BLUE,'H',h1,'#fff')}
  const h2=seg(u,3.2,4);tm_hatch(556,362,44,96,RED,h2*.6);tm_hatch(680,362,44,96,RED,h2*.6);
  const h3=seg(u,5.2,6);arrow(332,410,280,410,GOLD,{a:h3,lw:5});arrow(948,410,1000,410,GOLD,{a:h3,lw:5});
  txt('水素',640,498,17,BLUE,{w:900,a:h1});txt('硬い組織',560,498,17,RED,{w:900,a:h2});txt('応力',310,440,17,GOLD,{w:900,a:h3});
  // 時計
  const ck=seg(u,7,7.8),cx=1110,cy=440;circ(cx,cy,38,'rgba(8,16,30,.95)',{a:ck});circ(cx,cy,38,INK,{stroke:1,lw:3,a:ck});
  const an=(u-7)*1.3;line(cx,cy,cx+Math.sin(an)*26,cy-Math.cos(an)*26,GOLD,4,{a:ck});line(cx,cy,cx+Math.sin(an*.2)*17,cy-Math.cos(an*.2)*17,INK,4,{a:ck});
  txt('冷えたあと、時間がたってから',1110,500,16,GOLD2,{w:700,a:seg(u,7.6,8.4)});
  const ca=seg(u,9.4,10.4);path([[640,356],[648,380],[634,404],[648,428],[636,452],[644,472]],ca,RED,5,{glow:RED});ring(640,414,60,RED,seg(u,10.2,10.8)*(.6+.4*Math.sin(u*6)),3);
  txt('3 つがそろうと、あとから割れる（遅れ割れ）',640,560,26,RED,{w:900,a:seg(u,10.4,11.2),glow:RED});
  pill('炭素の量が多い鋼、厚い板ほど起きやすい',640,610,GOLD,{a:seg(u,11.8,12.6),size:19})},'tense');
cap(.5,5.6,'炭素鋼の敵は、水素による低温割れ。水素、硬い組織、引っぱる応力の 3 つ。');cap(5.9,10.2,'3 つがそろうと、冷えたあと、時間がたってから割れる。');cap(10.5,13.4,'炭素の量が多い鋼、厚い板ほど、起きやすい。');ev(1.8,'tick');ev(3.2,'tick');ev(5.2,'tick');ev(9.4,'no');

// 4 備え：予熱と、乾いた低水素系の溶接棒
scene(11,'備え：予熱と、乾かした低水素系の溶接棒',TAGP,(u,d,t)=>{bgPlant(t);
  const A=seg(u,.3,.9);card(40,100,600,470,GREEN,A,0);card(660,100,580,470,GOLD,A,0);
  txt('予熱',340,138,28,GREEN,{w:900,a:A});txt('低水素系の溶接棒',950,138,28,GOLD,{w:900,a:A});
  // 冷え方
  const ax=100,ay=470;axes(ax,ay,500,280,'時間','温度',A);
  const f1=seg(u,1.4,4),f2=seg(u,3.6,6.6);
  curve(px=>ay-240*Math.exp(-(px-ax)/55)-10,ax,ax+500*f1,RED,A,5);
  curve(px=>ay-240*Math.exp(-(px-ax)/170)-10,ax,ax+500*f2,GREEN,A,5);
  txt('予熱なし：急に冷える',150,496,17,RED,{al:'left',w:900,a:seg(u,3.8,4.6)});txt('予熱あり：ゆっくり冷える',390,282,18,GREEN,{al:'left',w:900,a:seg(u,6,6.8)});
  txt('ゆっくり冷やして、硬くなりすぎるのを防ぎ、水素を逃がす',340,538,18,INK,{w:700,a:seg(u,6.8,7.6)});
  // オーブン
  rr(700,200,500,240,12,{fill:'rgba(8,16,30,.95)',stroke:GOLD,lw:3,a:A});
  const heat=seg(u,2.5,5);x.save();x.beginPath();x.roundRect(704,204,492,232,10);x.clip();x.globalAlpha=A*heat*.35;x.fillStyle='#ff9a3c';x.fillRect(704,204,492,232);x.restore();
  for(let i=0;i<5;i++){const yy=240+i*38;rr(740,yy,360,12,3,{fill:'#c9d3e6',a:A});rr(1100,yy,60,12,3,{fill:GOLD,a:A})}
  const dry=seg(u,3,8);for(let i=0;i<10;i++){const yy=240+(i%5)*38,px=760+rnd(i)*320,p=seg(dry,i*.06,.4+i*.06);if(p>0&&p<1)circ(px,yy-8-p*70,7,'#5fb0ff',{a:(1-p)*.9});else if(p<=0&&heat>0)circ(px,yy-6,6,'#5fb0ff',{a:A*.9})}
  txt('水分',950,196,15,'#5fb0ff',{w:700,a:A*(1-seg(u,6,7))});
  txt('よく乾かす',950,470,24,GOLD,{w:900,a:seg(u,5,5.8)});check(1080,470,26,GREEN,seg(u,7.4,8.2));
  pill('炭素鋼は、予熱と、乾いた低水素系の溶接棒で備える',640,624,GOLD,{a:seg(u,8.8,9.6),size:19})},'warm');
cap(.5,5.8,'備えの 1 つ目は予熱。ゆっくり冷やして、硬くなりすぎるのを防ぎ、水素を逃がす。');cap(6.1,10.4,'2 つ目は、低水素系の溶接棒を、よく乾かして使うこと。');ev(1.4,'whoosh');ev(3.6,'whoosh');ev(7.4,'ok');

// 5 ステンレス鋼は逆
scene(10,'ステンレス鋼は、逆の考え方',TAGS,(u,d,t)=>{bgPlant(t);
  const A=seg(u,.3,.9);card(40,100,560,440,BLUE,A,0);card(680,100,560,440,TEAL,A,0);
  txt('炭素鋼',320,138,28,BLUE,{w:900,a:A});txt('炭素が多い・厚いときは、予熱が要る',320,176,17,INK,{w:700,a:A});
  txt('ステンレス鋼（オーステナイト系）',960,138,26,TEAL,{w:900,a:A});txt('ふつう、予熱をしない',960,176,19,INK,{w:900,a:A});
  tm_plate(100,290,440,70,TM_STEEL,TM_EDGE,A);tm_heat(100,290,440,70,320,325,330,seg(u,1.4,3)*.55,A);txt('予熱：全体をあたためる',320,260,18,BLUE,{w:900,a:seg(u,1.6,2.4)});
  tm_plate(740,290,440,70,TM_SUS,TM_EDGE,A);tm_heat(740,290,440,70,960,325,74,seg(u,3.6,5.2),A);
  const pa=seg(u,3.4,4.2);circ(960,250,26,'rgba(8,16,30,.9)',{a:pa});circ(960,250,26,RED,{stroke:1,lw:5,a:pa});line(942,268,978,232,RED,5,{a:pa});txt('予熱',1030,250,20,RED,{w:900,a:pa});
  const ba=seg(u,5.6,6.6);rr(900,364,120,12,3,{fill:'#15151a',a:ba});txt('裏の酸化',960,402,18,RED,{w:900,a:ba});
  txt('敵：水素による低温割れ、硬化',320,470,22,BLUE,{w:900,a:seg(u,2.4,3.2)});
  txt('敵：熱のこもりと、裏の酸化',960,470,22,TEAL,{w:900,a:seg(u,6.4,7.2)});
  pill('炭素鋼とは、逆の考え方。入熱を抑える',640,590,GOLD,{a:seg(u,7.8,8.6),size:20})},'cool');
cap(.5,3.8,'炭素鋼は、炭素が多いときや厚いときに、予熱が要る。');cap(4.1,9.4,'オーステナイト系のステンレス鋼は、ふつう予熱をしない。敵は、熱のこもりと、裏の酸化。');ev(3.4,'no');ev(5.6,'buzz');ev(7.8,'ok');

// 6 銅
scene(11,'銅：熱が逃げて、溶けにくい',TAGU,(u,d,t)=>{bgPlant(t);
  const A=seg(u,.3,.9),k1=seg(u,2,6),k2=seg(u,6.6,8.6);
  tm_plate(70,250,560,140,CUF,CUE,A);
  tm_heat(70,250,560,140,350,320,40+210*k1,(.55-.15*k1)*seg(u,1.6,2.4)+.45*k2,A);
  const hole=ease(seg(u,9,10.2));if(hole>0){circ(350,320,26*hole,TM_BG,{a:1});circ(350,320,26*hole,'#ffb060',{stroke:1,lw:3,a:1})}
  if(hole>0){const dy=ease(seg(u,9.4,10.6));circ(350,392+dy*70,13,'#ffb060',{a:(1-dy*.5),glow:'#ffb060'})}
  txt('熱が、まわりへ逃げていく',350,215,22,CU,{w:900,a:seg(u,3.4,4.2)});
  txt('溶かしたい所の温度が、上がりにくい',350,430,19,INK,{w:900,a:seg(u,5,5.8)});
  txt('一気に溶け落ちる',350,520,24,RED,{w:900,a:seg(u,9.6,10.4),glow:RED});
  card(680,130,550,380,CU,seg(u,.5,1.2),0);
  const L=[['熱が非常によく逃げる','（炭素鋼のおよそ 8 倍）',2.4],['厚い物は、予熱しないと溶けない','',4.6],['溶けはじめると、一気に溶け落ちやすい','',7],['配管は、ろう付けが中心','（給湯や冷媒の銅管）',9.2]];
  L.forEach((l,i)=>{const a=seg(u,l[2],l[2]+.7);circ(715,200+i*82,8,CU,{a});txt(l[0],740,196+i*82,i===3?24:21,i===3?GOLD:INK,{al:'left',w:900,a});if(l[1])txt(l[1],740,224+i*82,16,DIM,{al:'left',w:700,a})});
  txt('数字は説明用のイメージ（熱の広がり）',1244,690,13,DIM,{al:'right',w:700,a:seg(u,1,1.6)})},'warm');
cap(.5,5.4,'銅は、熱が非常によく逃げる。炭素鋼のおよそ 8 倍。厚い物は、予熱しないと溶けない。');cap(5.7,9,'溶けはじめると、一気に溶け落ちやすい。');cap(9.3,10.6,'だから配管は、ろう付けが中心。');ev(2.4,'tick');ev(9.4,'drop');

// 7 ろう付けと溶接
scene(14,'ろう付けと溶接の違い',TAGB,(u,d,t)=>{bgPlant(t);
  const A=seg(u,.3,.9);card(40,100,720,470,CU,A,0);card(780,100,460,470,GOLD,seg(u,8.6,9.2),0);
  txt('ろう付け',400,138,28,CU,{w:900,a:A});txt('差しこみ継手の断面',400,172,16,DIM,{w:700,a:A});
  const F=[[300,200,360,34],[300,386,360,34]];F.forEach(r=>rr(r[0],r[1],r[2],r[3],4,{fill:CUF,stroke:CUE,lw:2.5,a:A}));
  rr(660,200,34,220,4,{fill:CUF,stroke:CUE,lw:2.5,a:A});
  rr(100,244,500,34,4,{fill:CUF,stroke:CUE,lw:2.5,a:A});rr(100,342,500,34,4,{fill:CUF,stroke:CUE,lw:2.5,a:A});
  txt('管',200,310,18,DIM,{w:700,a:A});txt('継手',560,188,16,CU,{w:700,a:A});
  const hk=seg(u,2,4);x.save();x.globalAlpha=A*hk*.4;x.fillStyle='#ff6a3c';x.fillRect(300,200,360,34);x.fillRect(300,386,360,34);x.restore();txt('加熱',700,188,16,'#ff6a3c',{w:900,a:hk});
  const f=ease(seg(u,4,8.6));rr(300,234,300*f,10,3,{fill:'#f0e08a',glow:GOLD,blur:8,a:A});rr(300,376,300*f,10,3,{fill:'#f0e08a',glow:GOLD,blur:8,a:A});
  const ra=seg(u,3,3.8);circ(296,239,9,GOLD,{a:ra});circ(296,381,9,GOLD,{a:ra});
  txt('ろう（母材より低い温度で溶ける）',170,200,15,GOLD,{w:900,a:ra});line(250,210,288,232,GOLD,2,{a:ra});
  txt('りん銅ろう、銀ろう',170,222,14,DIM,{w:700,a:ra});
  txt('毛細管現象で、すき間に流れこむ',420,445,19,GOLD2,{w:900,a:seg(u,5.6,6.4)});
  txt('母材は溶かさない',400,480,24,GREEN,{w:900,a:seg(u,7.4,8.2)});
  // 溶接
  const B=seg(u,8.8,9.6);txt('溶接',1010,138,28,GOLD,{w:900,a:B});txt('母材そのものを、溶かす',1010,172,17,DIM,{w:700,a:B});
  tm_plate(810,270,190,90,TM_SUS,TM_EDGE,B);tm_plate(1020,270,190,90,TM_SUS,TM_EDGE,B);
  const m=ease(seg(u,9.8,11.6));x.save();x.globalAlpha=B*m;x.fillStyle='#ffb060';x.shadowColor='#ffb060';x.shadowBlur=18;x.beginPath();x.ellipse(1010,315,52,46,0,0,7);x.fill();x.restore();
  x.save();x.globalAlpha=B*m*.7;x.fillStyle='#ff8a3c';x.fillRect(960,272,40,86);x.fillRect(1020,272,40,86);x.restore();
  txt('溶けた母材と溶加材が、まざって固まる',1010,430,17,INK,{w:700,a:seg(u,11.4,12.2)});
  txt('ここが、ろう付けと違う',1010,480,22,GOLD,{w:900,a:seg(u,12,12.8)})},'bright');
cap(.5,4.4,'ろう付けは、母材を溶かさない。母材より低い温度で溶ける「ろう」を使う。');cap(4.7,8.4,'差しこんだ継手のすき間に、ろうが毛細管現象で流れこむ。');cap(8.8,13.4,'溶接は、母材そのものを溶かしてつなぐ。ここが、違う。');ev(3,'tick');ev(4.2,'whoosh');ev(8.8,'tick');ev(10,'tick');

// 8 裏側の守り
scene(9,'裏側の守りは、同じ考え方',TAGG,(u,d,t)=>{bgPlant(t);
  const A=seg(u,.3,.9);
  [[150,'ステンレス鋼：バックシールド',TEAL,'Ar',TM_SUS,'アルゴンなどを流す'],[370,'冷媒の銅管：窒素を流す',CU,'N₂',CUF,'ろう付けのとき、管の中に流す']].forEach((p,i)=>{const py=p[0],t0=1+i*2.4,a=seg(u,t0-.4,t0+.4);
    txt(p[1],640,py-26,24,p[2],{w:900,a});rr(150,py,980,90,10,{fill:p[4],stroke:TM_EDGE,lw:2.5,a});rr(160,py+14,960,62,6,{fill:TM_BG,a});
    for(let k=0;k<16;k++){const q=((t*.1+k/16)%1),px=170+q*940,py2=py+30+((k*7)%3)*16;circ(px,py2,11,p[2],{a:a*seg(u,t0,t0+.8)});txt(p[3],px,py2+1,10,TM_BG,{w:900,a:a*seg(u,t0,t0+.8)})}
    rr(630,py-6,20,102,4,{fill:'#c9923e',a});
    txt('内面の酸化を防ぐ',640,py+118,20,INK,{w:900,a:seg(u,t0+1,t0+1.8)});txt(p[5],640,py+146,15,DIM,{w:700,a:seg(u,t0+1.2,t0+2)})});
  pill('同じ考え方：管の内側のガスで、酸化を防ぐ',640,606,GOLD,{a:seg(u,6.2,7),size:21})},'bright');
cap(.5,4.2,'ステンレス鋼は、バックシールド。管の裏側を、アルゴンなどで満たす。');cap(4.5,8.4,'冷媒の銅管は、ろう付けのとき、管の中に窒素を流す。同じ考え方。');ev(1,'tick');ev(3.4,'tick');ev(6.2,'ok');

// 9 3 つを比べる表
scene(12,'3 つを比べる',TAGT,(u,d,t)=>{bgPlant(t);
  const X=[110,300,630,960],Wd=[180,320,320,320],H=['見る所','炭素鋼','ステンレス鋼（オーステナイト系）','銅'],C=[GOLD,BLUE,TEAL,CU];
  const A=seg(u,.3,1);
  H.forEach((h,i)=>{rr(X[i],110,Wd[i]-10,58,8,{fill:'rgba(8,16,30,.95)',stroke:C[i],lw:2.5,a:A});txt(h,X[i]+(Wd[i]-10)/2,139,i===2?18:22,C[i],{w:900,a:A})});
  const R=[['熱の逃げやすさ','ふつう','逃げにくい','非常に逃げやすい'],['予熱',['炭素が多い・','厚いときに要る'],'ふつう、しない','厚いときに要る'],['いちばんの敵','水素による低温割れ、硬化',['鋭敏化、高温割れ、','ひずみ、裏の酸化'],['熱不足、溶け落ち、','水素ぜい化（酸素をふくむ銅）']],['裏側の守り','ふつう、しない','バックシールド','冷媒配管では窒素を流す']];
  R.forEach((r,j)=>{const a=out(seg(u,1.4+j*2.3,2.1+j*2.3)),py=178+j*96;
    r.forEach((c,i)=>{rr(X[i],py,Wd[i]-10,86,8,{fill:'rgba(8,16,30,.9)',stroke:i?C[i]:DIM,lw:2,a});tm_cell(c,X[i]+(Wd[i]-10)/2,py+43,i?(Array.isArray(c)?17:19):19,i?INK:GOLD2,a)})});
  pill('材料が変われば、敵が変わる',640,600,GOLD,{a:seg(u,10.6,11.4),size:22});
  txt('表は、この講座の要約です',1244,690,13,DIM,{al:'right',w:700,a:seg(u,1,1.6)})},'warm');
cap(.5,4.6,'3 つを比べる。熱の逃げやすさ、予熱、いちばんの敵、裏側の守り。');cap(4.9,9.4,'炭素鋼は水素、ステンレス鋼は熱と裏側、銅は熱不足と溶け落ちが、敵になる。');cap(9.7,11.6,'材料が変われば、敵が変わる。');ev(1.6,'tick');ev(3.9,'tick');ev(6.2,'tick');ev(8.5,'tick');ev(10.6,'ok');

// 10 しめ
scene(10,'',TAG1,(u,d,t)=>{endcard(u,t,'材料が変われば、敵が変わり、守り方が変わる','炭素鋼・ステンレス鋼・銅：TTJ')},'bright');
cap(.8,9,'材料が変われば、敵が変わる。敵が変われば、守り方も変わる。');ev(2,'big');
