const TAG1=['ステンレス鋼の 5 つの系統',TEAL],TAGM=['磁石',BLUE],TAGQ=['焼入れ',RED],TAGW=['つまずきやすい点',RED],TAGH=['加工硬化',GOLD],TAGD=['二相系',GOLD],TAGL=['5 つの系統',TEAL];
const FAM_STEEL='#39445c',FAM_EDGE='#8793a8',FAM_BG='#0a1526';
const FAM_NAME=['オーステナイト系','フェライト系','マルテンサイト系','二相系','析出硬化系'],FAM_COL=[TEAL,BLUE,RED,GOLD,GREEN];
// 組織の模式図（結晶の並び方の絵。しくみを示す模式図）
function fam_tex(i,px,py,w,h,a=1,t=0){
  x.save();x.globalAlpha*=a;x.beginPath();x.roundRect(px,py,w,h,10);x.clip();x.fillStyle='rgba(8,16,30,.95)';x.fillRect(px,py,w,h);
  const c=FAM_COL[i],sh=.8+.2*Math.sin(t*2+i);
  if(i===0){for(let r=0;r<12;r++)for(let k=0;k<12;k++){x.fillStyle=c;x.globalAlpha=a*sh;x.beginPath();x.arc(px+10+k*26+(r%2?13:0),py+10+r*23,8,0,7);x.fill()}}
  else if(i===1){for(let r=0;r<12;r++)for(let k=0;k<12;k++){x.fillStyle=c;x.globalAlpha=a*sh;x.beginPath();x.arc(px+14+k*26,py+14+r*26,8,0,7);x.fill()}}
  else if(i===2){x.strokeStyle=c;x.lineWidth=4;x.lineCap='round';x.globalAlpha=a*sh;for(let r=0;r<10;r++)for(let k=0;k<9;k++){const o=rnd(r*11+k)*6,L=20+rnd(r*5+k)*12;x.beginPath();x.moveTo(px+10+k*24+o,py+20+r*26);x.lineTo(px+10+k*24+o+L*.7,py+20+r*26-L*.7);x.stroke()}}
  else if(i===3){for(let r=0;r<8;r++)for(let k=0;k<8;k++){const on=(r+k+(rnd(r*9+k)>.8?1:0))%2;x.fillStyle=on?TEAL:GOLD;x.globalAlpha=a*.85;x.fillRect(px+k*(w/8)+2,py+r*(h/8)+2,w/8-4,h/8-4)}}
  else{for(let r=0;r<12;r++)for(let k=0;k<12;k++){x.fillStyle=c;x.globalAlpha=a*.45;x.beginPath();x.arc(px+14+k*26,py+14+r*26,8,0,7);x.fill()}
    for(let n=0;n<40;n++){x.fillStyle=GOLD2;x.globalAlpha=a*(.5+.5*Math.sin(t*3+n));x.beginPath();x.arc(px+rnd(n)*w,py+rnd(n+90)*h,2.6,0,7);x.fill()}}
  x.restore();rr(px,py,w,h,10,{stroke:c,lw:2.5,a})}
function fam_magnet(cx,cy,s,a=1,glow=0){x.save();x.globalAlpha*=a;x.lineCap='butt';x.lineWidth=18*s;x.strokeStyle='#c9d3e6';if(glow){x.shadowColor=GOLD;x.shadowBlur=glow}
  x.beginPath();x.arc(cx,cy,30*s,Math.PI,2*Math.PI);x.stroke();
  x.beginPath();x.moveTo(cx-30*s,cy);x.lineTo(cx-30*s,cy+26*s);x.moveTo(cx+30*s,cy);x.lineTo(cx+30*s,cy+26*s);x.stroke();
  x.shadowBlur=0;x.lineWidth=18*s;x.strokeStyle=RED;x.beginPath();x.moveTo(cx-30*s,cy+26*s);x.lineTo(cx-30*s,cy+44*s);x.stroke();x.strokeStyle=BLUE;x.beginPath();x.moveTo(cx+30*s,cy+26*s);x.lineTo(cx+30*s,cy+44*s);x.stroke();x.restore()}
function fam_plate(cx,cy,w,a=1,col){rr(cx-w/2,cy-13,w,26,4,{fill:FAM_STEEL,stroke:col||FAM_EDGE,lw:2.5,a})}
function fam_flame(cx,cy,s,a=1,t=0){x.save();x.globalAlpha*=a;const f=1+.12*Math.sin(t*14);
  x.fillStyle='#ff9a3c';x.shadowColor='#ff9a3c';x.shadowBlur=18;x.beginPath();x.moveTo(cx,cy-46*s*f);x.bezierCurveTo(cx+30*s,cy-10*s,cx+26*s,cy+30*s,cx,cy+34*s);x.bezierCurveTo(cx-26*s,cy+30*s,cx-30*s,cy-10*s,cx,cy-46*s*f);x.fill();
  x.shadowBlur=0;x.fillStyle='#ffe08a';x.beginPath();x.moveTo(cx,cy-12*s);x.bezierCurveTo(cx+14*s,cy+6*s,cx+12*s,cy+26*s,cx,cy+28*s);x.bezierCurveTo(cx-12*s,cy+26*s,cx-14*s,cy+6*s,cx,cy-12*s);x.fill();x.restore()}

// 1 題
scene(6,'',TAG1,(u,d,t)=>{bgPlant(t);const a=seg(u,.5,1.5);
  title('ステンレス鋼の 5 つの系統','磁石と焼入れで見分ける',a,{y:190,size:76,k:'ステンレス鋼の部屋 第 2 章'});
  for(let i=0;i<5;i++)fam_tex(i,115+i*225,380,150,150,a*seg(u,1+i*.3,1.6+i*.3),t)},'cool');
cap(.8,5.6,'ステンレス鋼には、5 つの系統がある。磁石と焼入れで、見分けられる。');ev(.6,'ding');

// 2 組織で分ける
scene(12,'組織（結晶の並び方）で 5 つに分ける',TAG1,(u,d,t)=>{bgPlant(t);
  txt('常温での金属の組織（結晶の並び方）で分ける',640,100,26,INK,{w:900,a:seg(u,.3,1)});
  for(let i=0;i<5;i++){const t0=.8+i*1.4,a=out(seg(u,t0,t0+.7)),px=40+i*240;
    card(px,150,220,350,FAM_COL[i],a,0);fam_tex(i,px+20,172,180,180,a,t);
    txt(FAM_NAME[i],px+110,395,20,FAM_COL[i],{w:900,a});txt(String(i+1),px+110,445,40,FAM_COL[i],{w:900,a:a*.5})}
  txt('組織の絵は、しくみを示す模式図',640,560,17,DIM,{w:700,a:seg(u,8,8.8)});
  pill('組織が違うと、磁石や焼入れの性質が変わる',640,610,GOLD,{a:seg(u,9.4,10.2),size:20})},'cool');
cap(.5,5.2,'ステンレス鋼は、常温での組織、つまり結晶の並び方で、5 つに分ける。');cap(5.5,11.4,'オーステナイト系、フェライト系、マルテンサイト系、二相系、析出硬化系。');ev(.8,'tick');ev(2.2,'tick');ev(3.6,'tick');ev(5,'tick');ev(6.4,'tick');

// 3 磁石
scene(13,'磁石を近づける',TAGM,(u,d,t)=>{bgPlant(t);
  const A=seg(u,.3,.9),py=480,ax=250,gx=[585,735,885,1035];
  const m1=ease(seg(u,.6,1.8)),m2=ease(seg(u,5.4,7.2)),mx=ax+(810-ax)*m2,my=120+210*m1;
  const lift=ease(seg(u,7.2,8.4));
  fam_plate(ax,py,130,A,FAM_COL[0]);txt(FAM_NAME[0],ax,py+42,18,FAM_COL[0],{w:900,a:A});
  gx.forEach((g,i)=>{const sh=lift>0?Math.sin(t*30+i)*1.2:0;fam_plate(g+sh,py-lift*80,126,A,FAM_COL[i+1]);txt(FAM_NAME[i+1],g,py+42,17,FAM_COL[i+1],{w:900,a:A})});
  if(lift>0.2)for(const g of gx)for(let k=-1;k<=1;k++)line(g+k*30,py-lift*80-16,810+k*20,my+66,GOLD,2,{a:.35*lift,dash:[5,6],off:-t*20});
  fam_magnet(mx,my,1.4,m1,lift>.5?22:0);
  const na=seg(u,2.6,3.2);if(na>0){pill('つかない',ax,580,FAM_COL[0],{a:na,size:22});txt('焼なまし状態',ax,614,15,DIM,{w:700,a:na})}
  pill('つく',810,580,GREEN,{a:seg(u,8.4,9),size:22});
  txt('オーステナイト系だけ、つかない',640,140,24,INK,{w:900,a:seg(u,2.4,3.2)*(1-seg(u,5.2,5.8))});
  txt('ほかの 4 つは、つく',640,140,24,INK,{w:900,a:seg(u,8.2,8.8)});
  pill('つく系統が 4 つ。つかない系統が 1 つ',640,650,GOLD,{a:seg(u,11,11.8),size:19})},'bright');
cap(.5,5.2,'磁石を近づける。オーステナイト系は、つかない。');cap(5.5,10.4,'フェライト系、マルテンサイト系、二相系、析出硬化系は、磁石がつく。');cap(10.7,12.6,'磁石は、系統を見分ける手がかりの 1 つ。');ev(3,'no');ev(8.2,'ok');

// 4 誤り
scene(10,'「磁石がつくから、ステンレスではない」は誤り',TAGW,(u,d,t)=>{bgPlant(t);
  const A=seg(u,.3,.9),fall=ease(seg(u,1,2.4)),my=130+250*fall+(u>2.4&&u<3?-Math.sin((u-2.4)/.6*Math.PI)*8:0);
  fam_plate(330,500,380,A,BLUE);txt('SUS430（フェライト系）',330,545,19,BLUE,{w:900,a:A});
  fam_magnet(330,my,2,A,u>2.4?20:0);
  const sa=out(seg(u,3.4,4.2));card(640,130,600,200,RED,sa,0);
  txt('「磁石がつくから、ステンレスではない」',940,190,23,INK,{w:900,a:sa});
  x.save();x.globalAlpha=sa;x.strokeStyle=RED;x.lineWidth=5;x.lineCap='round';x.beginPath();x.moveTo(668,228);x.lineTo(1212,228);x.stroke();x.restore();
  txt('誤り',940,280,38,RED,{w:900,a:seg(u,4.6,5.2),glow:RED});
  const ga=out(seg(u,5.8,6.6));card(640,360,600,190,GREEN,ga,0);
  txt('フェライト系・マルテンサイト系・二相系は、',940,418,22,INK,{w:900,a:ga});txt('磁石がつくステンレス鋼',940,466,26,GREEN,{w:900,a:ga});check(1190,500,24,GREEN,seg(u,7.2,7.8))},'tense');
cap(.5,4.6,'「磁石がつくから、ステンレスではない」は、誤り。');cap(5,9.4,'フェライト系、マルテンサイト系、二相系は、磁石がつくステンレス鋼。');ev(2.4,'thud');ev(4.6,'no');ev(7.2,'ok');

// 4 焼入れ
function fam_cardQ(i,u,t0,col,tl,res,sub,after,icon,t){
  const px=40+i*410,a=out(seg(u,t0,t0+.7));card(px,110,380,460,col,a,0);
  tl.forEach((s,k)=>txt(s,px+190,145+k*30,k?20:21,col,{w:900,a}));
  if(icon==='flame'){const f=seg(u,t0+.8,t0+1.6);fam_flame(px+190,262,1.1,a*f,t);txt('焼入れ',px+190,322,17,'#ff9a3c',{w:900,a:a*f})}
  else{fam_tex(4,px+120,215,140,100,a,t);txt('別の熱処理',px+190,336,17,GREEN,{w:900,a:a*seg(u,t0+.8,t0+1.6)})}
  txt('硬さ',px+40,372,16,DIM,{al:'left',w:700,a});
  txt('前',px+40,404,18,INK,{al:'left',w:900,a});rr(px+80,392,90,24,5,{fill:'#6a7690',a});
  txt('後',px+40,442,18,INK,{al:'left',w:900,a});rr(px+80,430,90+(after-90)*ease(seg(u,t0+1.8,t0+3)),24,5,{fill:after>90?col:'#6a7690',a:a*seg(u,t0+1.6,t0+2),glow:after>90?col:null,blur:12});
  txt(res,px+190,490,26,col,{w:900,a:a*seg(u,t0+2.8,t0+3.4)});txt(sub,px+190,528,17,INK,{w:700,a:a*seg(u,t0+3.2,t0+3.8)})}
scene(14,'焼入れで、硬くなるか',TAGQ,(u,d,t)=>{bgPlant(t);
  fam_cardQ(0,u,.4,TEAL,['オーステナイト系・フェライト系','二相系'],'硬くならない','焼入れでは、硬さは変わらない',90,'flame',t);
  fam_cardQ(1,u,4.4,RED,['マルテンサイト系',''],'焼入れで硬くなる','刃物、軸、弁、タービンの翼',280,'flame',t);
  fam_cardQ(2,u,8.4,GREEN,['析出硬化系',''],'熱処理で硬くする','焼入れではなく、析出硬化',280,'dots',t);
  txt('数字は説明用のイメージ',1244,628,14,DIM,{al:'right',w:700,a:seg(u,1,1.6)});
  pill('焼入れで硬くなるのは、マルテンサイト系',640,640,GOLD,{a:seg(u,12.4,13.2),size:20})},'warm');
cap(.5,4.2,'焼入れをしても、オーステナイト系、フェライト系、二相系は、硬くならない。');cap(4.6,8.2,'焼入れで硬く強くなるのは、マルテンサイト系。刃物や軸に使う。');cap(8.6,13.2,'析出硬化系は、焼入れではなく、熱処理で細かい粒を析出させて硬くする。');ev(1.4,'whoosh');ev(5.4,'whoosh');ev(5.8,'up');ev(9.4,'tick');ev(9.8,'up');

// 5 加工硬化
scene(12,'オーステナイト系は、加工で硬くなる',TAGH,(u,d,t)=>{bgPlant(t);
  const A=seg(u,.3,.9),th=ease(seg(u,1.6,4.2))*35*Math.PI/180;
  const P=[[100,490],[520,490],[520+130*Math.cos(th),490-130*Math.sin(th)],[520+130*Math.cos(th)+450,490-130*Math.sin(th)]];
  txt('オーステナイト系（焼なまし状態）：磁石がつかない',640,110,24,INK,{w:900,a:A});
  path(P,1,FAM_EDGE,34,{a:A});path(P,1,FAM_STEEL,28,{a:A});
  const hk=seg(u,3.6,5);if(hk>0){for(const q of[P[1],P[2]]){circ(q[0],q[1],30*hk,GOLD,{a:.3*hk,glow:GOLD});circ(q[0],q[1],30*hk,GOLD,{stroke:1,lw:3,a:hk})}}
  txt('曲げる・絞るなどの冷間加工で、硬く強くなる（加工硬化）',640,160,22,GOLD,{w:900,a:seg(u,2.2,3)});
  const m1=ease(seg(u,5,6)),m2=ease(seg(u,7.4,8.6)),mx=300+(P[1][0]+30-300)*m2,my=250;
  fam_magnet(mx,my,1.4,m1,m2>.8?20:0);
  const a1=seg(u,6,6.6)*(1-seg(u,7.2,7.6));if(a1>0)pill('平らな所は、つかない',300,420,TEAL,{a:a1,size:19});
  if(m2>.8){for(let k=-1;k<=1;k++)line(mx+k*26,my+70,P[1][0]+k*16+20,P[1][1]-26,GOLD,2,{a:.5*m2,dash:[5,6],off:-t*20});pill('曲げた所だけ、少しつくことがある',640,590,GOLD,{a:seg(u,8.8,9.6),size:20})}
  txt('加工で、組織の一部が変わるため',640,632,18,DIM,{w:700,a:seg(u,10,10.8)});
  txt('ばね用の材料は、この性質を利用する',1180,200,17,DIM,{al:'right',w:700,a:seg(u,10.8,11.4)})},'warm');
cap(.5,4.4,'オーステナイト系は、冷間加工で、硬く強くなる。加工硬化という。');cap(4.7,8.4,'焼なまし状態の平らな所には、磁石はつかない。');cap(8.7,11.6,'強く曲げた所だけ、磁石が少しつくことがある。');ev(2,'tick');ev(7.4,'whoosh');ev(8.8,'ping');

// 6 二相系
scene(12,'二相系：2 つの組織が、半分ずつ',TAGD,(u,d,t)=>{bgPlant(t);x.save();x.translate(0,50);
  const A=seg(u,.3,.9);
  fam_tex(3,70,150,420,300,A,t);
  txt('2 つの組織が、ほぼ半分ずつ',280,125,23,INK,{w:900,a:seg(u,.6,1.4)});
  rr(120,478,22,22,4,{fill:TEAL,a:seg(u,1.4,2)});txt('オーステナイト',152,489,17,TEAL,{al:'left',w:700,a:seg(u,1.4,2)});rr(300,478,22,22,4,{fill:GOLD,a:seg(u,1.4,2)});txt('フェライト',332,489,17,GOLD,{al:'left',w:700,a:seg(u,1.4,2)});
  const B=out(seg(u,3,3.8));card(540,125,700,350,GOLD,B,0);txt('強さ：耐力（JIS の規格値。以上）',570,162,22,GOLD,{al:'left',w:900,a:B});
  const k=ease(seg(u,4,6));
  txt('SUS304、SUS316（オーステナイト系）',570,226,19,TEAL,{al:'left',w:900,a:B*seg(u,3.6,4.2)});rr(570,246,205*.9*k,36,5,{fill:TEAL,a:B});txt('205 N/mm²',570+205*.9*k+14,264,22,TEAL,{al:'left',w:900,a:B*seg(u,5.4,6)});
  txt('SUS329J4L（二相系）',570,330,19,GOLD,{al:'left',w:900,a:B*seg(u,6,6.6)});const k2=ease(seg(u,6.4,8.4));rr(570,350,450*.9*k2,36,5,{fill:GOLD,a:B*seg(u,6.2,6.6),glow:GOLD,blur:12});txt('450 N/mm²',570+450*.9*k2+14,368,22,GOLD,{al:'left',w:900,a:B*seg(u,7.8,8.4)});
  pill('およそ 2 倍',1130,300,GOLD,{a:seg(u,8.6,9.4),size:22});
  txt('棒の長さは、数値に比例',1210,440,14,DIM,{al:'right',w:700,a:B});
  pill('塩化物による孔食と応力腐食割れに強い',640,570,TEAL,{a:seg(u,9.8,10.6),size:20});x.restore()},'deep');
cap(.5,4.4,'二相系は、2 つの組織が、ほぼ半分ずつ。');cap(4.7,9.2,'強さが高く、耐力は、オーステナイト系のおよそ 2 倍。');cap(9.5,11.6,'塩化物による孔食と応力腐食割れにも強い。');ev(3.4,'tick');ev(4.4,'up');ev(6.6,'up');ev(8.8,'ok');

// 7 一覧
const FAM_DATA=[
 [['SUS304','SUS316'],['厨房・配管','タンク'],'つかない','ならない'],
 [['SUS430'],['厨房や家電の','磁石がつく板'],'つく','ならない'],
 [['SUS410','SUS440C'],['刃物・軸・弁','タービンの翼'],'つく','なる'],
 [['SUS329J4L'],['海水を扱う設備','化学の設備'],'つく','ならない'],
 [['SUS630'],['高い強さが要る','軸や部品'],'つく','別の熱処理']];
scene(18,'5 つの系統のまとめ',TAGL,(u,d,t)=>{bgPlant(t);
  FAM_DATA.forEach((c,i)=>{const t0=.6+i*2.3,a=out(seg(u,t0,t0+.7)),px=40+i*240,col=FAM_COL[i];
    card(px,100,220,460,col,a,0);txt(FAM_NAME[i],px+110,138,i===2||i===0?19:21,col,{w:900,a});
    txt('代表の鋼種',px+110,180,13,DIM,{w:700,a});c[0].forEach((s,k)=>txt(s,px+110,208+k*28,20,INK,{w:900,a}));
    line(px+20,276,px+200,276,col,1.5,{a:a*.6});
    txt('使いみち',px+110,300,13,DIM,{w:700,a});c[1].forEach((s,k)=>txt(s,px+110,328+k*26,16,INK,{w:700,a}));
    line(px+20,396,px+200,396,col,1.5,{a:a*.6});
    txt('磁石',px+34,424,13,DIM,{al:'left',w:700,a});txt(c[2],px+110,448,22,c[2]==='つく'?GREEN:RED,{w:900,a});
    txt('焼入れ',px+34,486,13,DIM,{al:'left',w:700,a});txt(c[3],px+110,510,c[3].length>4?17:22,c[3]==='なる'?GOLD:INK,{w:900,a})});
  pill('見分けるカギは、組織・磁石・焼入れ',640,610,GOLD,{a:seg(u,13.2,14),size:21})},'warm');
cap(.5,6.5,'代表の鋼種は、オーステナイト系が SUS304 と SUS316。フェライト系は SUS430。');cap(6.8,12.6,'マルテンサイト系は SUS410 など。二相系は SUS329J4L。析出硬化系は SUS630。');cap(12.9,17,'磁石がつくか、焼入れで硬くなるか。それが、見分けるカギ。');ev(1,'tick');ev(3.3,'tick');ev(5.6,'tick');ev(7.9,'tick');ev(10.2,'tick');ev(13.2,'ok');

// 8 しめ
scene(10,'',TAG1,(u,d,t)=>{endcard(u,t,'組織が違えば、性質が違う。','ステンレス鋼の 5 つの系統：TTJ')},'bright');
cap(.8,9,'5 つの系統は、組織で分ける。磁石や焼入れの違いも、そこから生まれる。');ev(2,'big');
