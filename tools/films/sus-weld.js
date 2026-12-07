const TAG1=['ステンレス鋼の溶接',TEAL],TAGH=['熱が逃げにくい',RED],TAGB=['裏側の酸化',BLUE],TAGS=['鋭敏化',RED],TAGP=['備え 3 つ',GREEN],TAGF=['溶加材',GOLD],TAGA=['溶接のあと',TEAL];
const SW_STEEL='#39445c',SW_EDGE='#8793a8',SW_BG='#0a1526',SW_O='#7FA8F5';
// 平面の板と、熱の広がり（r：広がり、k：熱さ 0〜1）
function sw_plate(px,py,w,h,a=1){rr(px,py,w,h,6,{fill:SW_STEEL,stroke:SW_EDGE,lw:2.5,a})}
function sw_heat(px,py,w,h,cx,cy,r,k,a=1){if(k<=0)return;x.save();x.beginPath();x.roundRect(px,py,w,h,6);x.clip();
  const g=x.createRadialGradient(cx,cy,2,cx,cy,r);g.addColorStop(0,'rgba(255,240,170,'+(.95*k)+')');g.addColorStop(.35,'rgba(255,140,60,'+(.7*k)+')');g.addColorStop(1,'rgba(240,80,60,0)');
  x.globalAlpha*=a;x.fillStyle=g;x.fillRect(px,py,w,h);x.restore()}
// 横から見た板のひずみ（amp：山の高さ）
function sw_warp(px,py,w,amp,col,a=1){const P=[];for(let i=0;i<=24;i++){const q=i/24;P.push([px+w*q,py-amp*Math.sin(Math.PI*q)])}
  line(px,py,px+w,py,DIM,2,{a:a*.8,dash:[6,6]});path(P,1,SW_EDGE,16,{a});path(P,1,col,11,{a})}
function sw_pipeEnd(cx,cy,R,wall,a=1){circ(cx,cy,R,SW_STEEL,{a});circ(cx,cy,R,SW_EDGE,{stroke:1,lw:3,a});circ(cx,cy,R-wall,SW_BG,{a});circ(cx,cy,R-wall,SW_EDGE,{stroke:1,lw:2,a})}
function sw_bead(cx,cy,r,ox,a=1){const col=mix('#e8cf7a','#16161c',ox);x.save();x.globalAlpha*=a;x.strokeStyle=col;x.lineWidth=12+ox*2;x.lineJoin='round';x.beginPath();
  for(let i=0;i<=72;i++){const an=i/72*Math.PI*2,rr2=r+ox*(rnd(i)-.5)*12;const px=cx+Math.cos(an)*rr2,py=cy+Math.sin(an)*rr2;i?x.lineTo(px,py):x.moveTo(px,py)}x.closePath();x.stroke();x.restore()}

// 1 題
scene(6,'',TAG1,(u,d,t)=>{bgPlant(t);const a=seg(u,.5,1.5);
  sw_plate(300,470,680,70,a*.9);sw_heat(300,470,680,70,640,505,200,seg(u,1,2.5)*(.8+.2*Math.sin(t*5)),a);
  title('ステンレス鋼の溶接','熱と、裏側と、溶加材',a,{y:190,size:80,k:'ステンレス鋼の部屋 第 8 章'});
  pill('しくみの説明です。作業の手引きではありません',640,610,DIM,{a:seg(u,1.8,2.6),size:20})},'cool');
cap(.8,5.6,'ステンレス鋼の溶接は、なぜ気をつけることが多いのか。しくみから見ていく。');ev(.6,'ding');

// 2 熱が逃げにくく、よくのびる
scene(15,'炭素鋼とくらべて、熱がこもり、よくのびる',TAGH,(u,d,t)=>{bgPlant(t);
  const A=seg(u,.3,.9);
  card(40,100,580,500,TEAL,A,0);card(660,100,580,500,RED,A,0);
  txt('炭素鋼',330,135,28,TEAL,{w:900,a:A});txt('ステンレス鋼（SUS304）',950,135,28,RED,{w:900,a:A});
  const k=seg(u,2.5,6),w2=ease(seg(u,8.6,12.4));
  [[40,TEAL,150,.7,8,'約 50','熱は、まわりへ広がる'],[660,RED,66,1,34,'約 16','熱は、1 か所にこもる']].forEach((c,i)=>{const px=c[0]+40,py=170;
    sw_plate(px,py,500,110,A);sw_heat(px,py,500,110,px+250,py+55,c[2],k,A);
    txt('熱伝導率（W/(m·K)）',px+250,310,16,DIM,{w:700,a:A*seg(u,2.5,3.2)});txt(c[5],px+250,342,30,c[1],{w:900,a:A*seg(u,2.8,3.6)});
    txt(c[6],px+250,382,19,INK,{w:900,a:seg(u,5.6,6.4)});
    sw_warp(px+30,452,440,c[4]*w2,c[1],A*seg(u,8,8.6));
    txt('横から見たひずみ',px+250,490,16,DIM,{w:700,a:seg(u,8.2,8.8)})});
  pill('熱が逃げやすい',330,540,TEAL,{a:seg(u,10,10.7),size:18});pill('ひずみは、ステンレス鋼より小さい',330,572,TEAL,{a:seg(u,10.6,11.3),size:17});
  pill('熱が逃げにくい（炭素鋼のおよそ 3 分の 1）',950,540,RED,{a:seg(u,11.4,12.1),size:17});pill('熱でよくのびる（およそ 1.5 倍）',950,572,RED,{a:seg(u,12.2,12.9),size:17});
  txt('熱伝導率・のびは、室温付近の代表値（おおよそ）',40,622,14,DIM,{al:'left',w:700,a:seg(u,1,1.6)});
  txt('数字は説明用のイメージ（ひずみの大きさ）',1244,622,14,DIM,{al:'right',w:700,a:seg(u,1,1.6)})},'tense');
cap(.5,5.4,'同じ熱を、炭素鋼とステンレス鋼の板に当てる。熱の広がり方が、違う。');cap(5.7,10.4,'ステンレス鋼は、熱が逃げにくい。熱が 1 か所にこもる。');cap(10.7,14.4,'しかも、熱でよくのびる。だから、大きくひずむ。');ev(2.5,'whoosh');ev(8.6,'down');ev(11.4,'tick');ev(12.2,'tick');

// 3 入熱を抑える
scene(11,'だから、入熱を抑える',TAGH,(u,d,t)=>{bgPlant(t);
  const A=seg(u,.3,.9),s=1-ease(seg(u,3.4,7));
  txt('入熱',250,130,24,INK,{w:900,a:A});rr(330,122,520,16,8,{fill:'rgba(147,160,181,.35)',a:A});rr(330,122,520*s+8,16,8,{fill:mix(TEAL,RED,s),a:A});circ(330+520*s+8,130,16,mix(TEAL,RED,s),{a:A,glow:mix(TEAL,RED,s)});
  txt('少ない',330,168,16,TEAL,{al:'left',w:700,a:A});txt('多い',850,168,16,RED,{al:'right',w:700,a:A});
  sw_plate(240,210,800,120,A);const rad=60+190*s;sw_heat(240,210,800,120,640,270,rad,.9,A);
  const ring=rad*.8;circ(640,270,ring,'#fff',{stroke:1,lw:2,a:A*.5});
  sw_warp(270,470,740,6+28*s,mix(TEAL,RED,s),A);txt('ひずみ',640,520,18,DIM,{w:700,a:A});
  txt('熱の輪が小さくなり、ひずみも小さくなる',640,380,22,GOLD2,{w:900,a:seg(u,7.4,8.2)});
  pill('鋭敏化・ひずみ・高温割れを避けるため',640,570,TEAL,{a:seg(u,8.6,9.4),size:20});
  pill('パスとパスの間の温度も低く保つ（一般に 150℃ 以下が目安。代表値）',640,618,GOLD,{a:seg(u,9.6,10.4),size:17});
  txt('数字は説明用のイメージ（ひずみの大きさ）',1244,690,13,DIM,{al:'right',w:700,a:seg(u,1,1.6)})},'warm');
cap(.5,5.8,'熱がこもりやすいので、入熱を抑える。熱の輪を小さくすると、ひずみも小さくなる。');cap(6.1,10.6,'鋭敏化、ひずみ、高温割れを避けるため。パスの間の温度も低く保つ。');ev(3.4,'down');ev(8.6,'ok');

// 4 裏側
scene(14,'裏側が空気にふれると、酸化する',TAGB,(u,d,t)=>{bgPlant(t);
  txt('管を輪切りにした、溶接部の断面',640,100,20,DIM,{w:700,a:seg(u,.3,1)});
  const L=[330,330],Rr=[950,330],A=seg(u,.4,1);
  sw_pipeEnd(L[0],L[1],150,26,A);sw_pipeEnd(Rr[0],Rr[1],150,26,seg(u,6.6,7.4));
  txt('バックシールドなし',L[0],150,26,RED,{w:900,a:A});txt('バックシールドあり',Rr[0],150,26,TEAL,{w:900,a:seg(u,6.6,7.4)});
  const ox=seg(u,2.6,6);sw_bead(L[0],L[1],118,ox,A);
  const b2=seg(u,6.6,7.4);sw_bead(Rr[0],Rr[1],118,0,b2);
  // 粒
  for(let i=0;i<12;i++){const an=rnd(i)*6.28,rd=Math.sqrt(rnd(i+20))*92,px=L[0]+Math.cos(an)*rd+Math.sin(t*1.5+i)*4,py=L[1]+Math.sin(an)*rd+Math.cos(t*1.3+i)*4;
    circ(px,py,10,SW_O,{a:seg(u,1,1.8)});txt('O',px,py+1,12,SW_BG,{w:900,a:seg(u,1,1.8)});
    const fx=Rr[0]+Math.cos(an)*rd+Math.sin(t*1.5+i)*4,fy=Rr[1]+Math.sin(an)*rd+Math.cos(t*1.3+i)*4;
    circ(fx,fy,10,SW_O,{a:seg(u,7.2,7.6)*(1-seg(u,8,9.4))});txt('O',fx,fy+1,12,SW_BG,{w:900,a:seg(u,7.2,7.6)*(1-seg(u,8,9.4))});
    circ(fx,fy,11,TEAL,{a:seg(u,8.4,9.8)});txt('Ar',fx,fy+1,11,SW_BG,{w:900,a:seg(u,8.4,9.8)})}
  txt('空気にふれて酸化',L[0],520,20,RED,{w:900,a:seg(u,5,5.8)});txt('黒くざらざらになる。耐食性が落ち、傷の起点になる',L[0],552,16,INK,{w:700,a:seg(u,5.6,6.4)});
  txt('裏側もアルゴンなどで満たし、空気を追い出す',Rr[0],520,19,TEAL,{w:900,a:seg(u,9.6,10.4)});txt('裏波は、きれいなまま',Rr[0],552,18,INK,{w:700,a:seg(u,10.2,11)});
  pill('バックシールド：管の裏側を守る',640,612,GOLD,{a:seg(u,11.6,12.4),size:20})},'deep');
cap(.5,6.2,'管の裏側が空気にふれると、酸化する。黒くざらざらになり、傷の起点になる。');cap(6.5,12.6,'そこで、裏側もアルゴンなどで満たして、空気を追い出す。バックシールドという。');ev(4,'buzz');ev(8.4,'whoosh');ev(11.6,'ok');

// 5 鋭敏化
scene(17,'鋭敏化：粒の境目のクロムが足りなくなる',TAGS,(u,d,t)=>{bgPlant(t);
  const A=seg(u,.3,1),R=56,dx=R*1.732,dy=R*1.5,cx0=790-1.5*dx,cy0=190;
  const k=seg(u,5,9),cor=seg(u,10,14.5);
  // 温度計
  const TY=y=>520-360*y/1000;rr(130,TY(1000),44,360,12,{fill:'rgba(8,16,30,.95)',stroke:INK,lw:3,a:A});
  rr(130,TY(800),44,TY(550)-TY(800),0,{fill:'rgba(240,117,106,.3)',a:A});line(118,TY(800),186,TY(800),RED,2,{a:A});line(118,TY(550),186,TY(550),RED,2,{a:A});
  txt('800℃',196,TY(800),16,RED,{al:'left',w:900,a:A});txt('550℃',196,TY(550),16,RED,{al:'left',w:900,a:A});txt('溶接の熱',152,552,17,INK,{w:900,a:A});
  const h=ease(seg(u,2,4.5)),lv=360*(.05+.6*h);rr(136,520-lv,32,lv,8,{fill:h>.6?RED:GOLD,a:A});
  // 粒
  const cells=[];for(let r=0;r<4;r++)for(let c=0;c<4;c++)cells.push([cx0+(c+(r%2?.5:0))*dx,cy0+r*dy+R]);
  const hexP=(ox,oy)=>{const p=[];for(let i=0;i<6;i++){const an=Math.PI/6+i*Math.PI/3;p.push([ox+Math.cos(an)*R,oy+Math.sin(an)*R])}return p};
  cells.forEach((c,ci)=>{const p=hexP(c[0],c[1]);
    x.save();x.globalAlpha*=A;x.strokeStyle=mix('#8793a8','#F0756A',k);x.lineWidth=3+k*3;x.lineJoin='round';x.beginPath();p.forEach((q,i)=>i?x.lineTo(q[0],q[1]):x.moveTo(q[0],q[1]));x.closePath();x.stroke();x.restore();
    for(let i=0;i<6;i++){const an=Math.PI/6+Math.PI/6+i*Math.PI/3+Math.PI/6;circ(c[0]+Math.cos(an-Math.PI/6)*R*.6,c[1]+Math.sin(an-Math.PI/6)*R*.6,4.5,TEAL,{a:A*(1-seg(k,.3,1)*.9)})}
    for(let i=0;i<3;i++){const an=i*2.1+.5;circ(c[0]+Math.cos(an)*R*.22,c[1]+Math.sin(an)*R*.22,4.5,TEAL,{a:A})}
    if(k>0){const dep=seg(k,.5,1);x.save();x.globalAlpha*=A*dep*.6;x.strokeStyle=DIM;x.lineWidth=1.5;x.setLineDash([4,5]);x.beginPath();hexP(c[0],c[1]).forEach((q,i)=>{const qx=c[0]+(q[0]-c[0])*.78,qy=c[1]+(q[1]-c[1])*.78;i?x.lineTo(qx,qy):x.moveTo(qx,qy)});x.closePath();x.stroke();x.restore()}
    if(k>0)p.forEach((q,i)=>circ(q[0],q[1],6*seg(k,0,.6),'#ff5a4a',{a:A,glow:RED,blur:10}))});
  // 腐食の道すじ
  if(cor>0){const C=[[cx0+0*dx+dx*.5+R*0,cy0+R*.5],[cx0+dx*1.2,cy0+dy*.9],[cx0+dx*1.7,cy0+dy*1.6],[cx0+dx*2.3,cy0+dy*2.3],[cx0+dx*3.0,cy0+dy*3.2]];
    path(C,cor,'#2a0f0a',9,{glow:RED,blur:12})}
  // 左の説明
  txt('およそ 550〜800℃ に',270,215,20,GOLD,{al:'left',w:900,a:seg(u,5,5.8)});txt('熱されると',270,243,20,GOLD,{al:'left',w:900,a:seg(u,5,5.8)});
  txt('粒の境目に、',270,305,20,RED,{al:'left',w:900,a:seg(u,6.4,7.2)});txt('クロムの炭化物ができる',270,333,20,RED,{al:'left',w:900,a:seg(u,6.4,7.2)});
  txt('まわりのクロムが',270,395,20,RED,{al:'left',w:900,a:seg(u,8.4,9.2)});txt('足りなくなる',270,423,20,RED,{al:'left',w:900,a:seg(u,8.4,9.2)});
  txt('境目にそって、',270,485,20,RED,{al:'left',w:900,a:seg(u,11,11.8)});txt('腐食が進む（粒界腐食）',270,513,20,RED,{al:'left',w:900,a:seg(u,11,11.8)});
  txt('結晶の粒と、粒の境目',790,130,20,INK,{w:900,a:seg(u,.6,1.4)});
  circ(640,600,7,TEAL,{a:seg(u,.8,1.4)});txt('クロム',656,600,16,TEAL,{al:'left',w:700,a:seg(u,.8,1.4)});circ(750,600,7,'#ff5a4a',{a:seg(u,6,6.6)});txt('クロムの炭化物',766,600,16,RED,{al:'left',w:700,a:seg(u,6,6.6)});
  pill('溶接の熱の影響を受けた所で起きる',790,646,GOLD,{a:seg(u,15,15.8),size:18})},'tense');
cap(.5,4.6,'ステンレス鋼は、結晶の粒が集まってできている。溶接の熱が、その境目に影響する。');cap(5,8.6,'およそ 550〜800℃ に熱されると、粒の境目にクロムの炭化物ができる。');cap(8.9,12.4,'そのまわりは、クロムが足りなくなる。だから、境目から腐食が進む。');cap(12.7,16.6,'これが鋭敏化。溶接の熱の影響を受けた所で起きる。');ev(2.5,'alarm');ev(6.4,'no');ev(10.6,'no');

// 6 備え 3 つ
function sw_prep(i,u,t0,col,tl,line1,draw){const py=110+i*150,a=out(seg(u,t0,t0+.7)),v=seg(u,t0+.8,t0+3.4);
  card(100,py,1080,128,col,a,0);txt(tl,320,py+38,26,col,{al:'left',w:900,a});txt(line1,320,py+84,18,INK,{al:'left',w:700,a:a*seg(v,.2,.6)});draw(py+64,a,v)}
scene(14,'鋭敏化への備え 3 つ',TAGP,(u,d,t)=>{bgPlant(t);
  sw_prep(0,u,.4,TEAL,'① 低炭素の L 材','SUS304 は炭素 0.08 以下、SUS304L は 0.030 以下（JIS の規格値）',(cy,a,v)=>{
    for(let k=0;k<6;k++)circ(140+(k%3)*18,cy-9+Math.floor(k/3)*18,7,'#2b2f3a',{a});for(let k=0;k<6;k++)circ(140+(k%3)*18,cy-9+Math.floor(k/3)*18,7,DIM,{stroke:1,lw:1.5,a});
    arrow(205,cy,245,cy,DIM,{a:a*seg(v,0,.4),lw:3});
    for(let k=0;k<2;k++){circ(290+k*18,cy,7,'#2b2f3a',{a:a*seg(v,.3,.7)});circ(290+k*18,cy,7,DIM,{stroke:1,lw:1.5,a:a*seg(v,.3,.7)})}txt('炭素が少ない',250,cy+44,13,DIM,{w:700,a:a*seg(v,.5,.9)})});
  sw_prep(1,u,4.4,BLUE,'② チタン・ニオブで安定化','SUS321（Ti）、SUS347（Nb）：炭素と先に結びつき、クロムが取られるのを防ぐ',(cy,a,v)=>{
    const m=ease(seg(v,.2,.7));circ(150+54*m,cy,9,'#2b2f3a',{a});circ(150+54*m,cy,9,DIM,{stroke:1,lw:1.5,a});
    circ(215,cy,17,GOLD,{a,glow:GOLD,blur:12});txt('Ti',215,cy+1,14,SW_BG,{w:900,a});circ(280,cy-10,8,TEAL,{a});txt('Cr',280,cy+24,13,TEAL,{w:900,a:a*seg(v,.4,.8)})});
  sw_prep(2,u,8.4,GREEN,'③ 固溶化熱処理','およそ 1,000〜1,100℃ に熱し、炭化物を地に溶かしこんで急冷（代表値）',(cy,a,v)=>{
    fam_flame2(160,cy+4,.8,a,t);const sh=1-ease(seg(v,.3,1));for(let k=0;k<4;k++)circ(250+k*14,cy-6+(k%2)*14,6*sh,'#ff5a4a',{a});txt('炭化物が溶けこむ',250,cy+44,13,DIM,{w:700,a:a*seg(v,.5,.9)})});
  pill('炭化物を、作らせない。作ってしまったら、溶かす',640,602,GOLD,{a:seg(u,12,12.8),size:20})},'warm');
function fam_flame2(cx,cy,s,a=1,t=0){x.save();x.globalAlpha*=a;const f=1+.12*Math.sin(t*14);x.fillStyle='#ff9a3c';x.shadowColor='#ff9a3c';x.shadowBlur=14;x.beginPath();x.moveTo(cx,cy-46*s*f);x.bezierCurveTo(cx+30*s,cy-10*s,cx+26*s,cy+30*s,cx,cy+34*s);x.bezierCurveTo(cx-26*s,cy+30*s,cx-30*s,cy-10*s,cx,cy-46*s*f);x.fill();x.shadowBlur=0;x.fillStyle='#ffe08a';x.beginPath();x.moveTo(cx,cy-12*s);x.bezierCurveTo(cx+14*s,cy+6*s,cx+12*s,cy+26*s,cx,cy+28*s);x.bezierCurveTo(cx-12*s,cy+26*s,cx-14*s,cy+6*s,cx,cy-12*s);x.fill();x.restore()}
cap(.5,4.2,'備えの 1 つ目は、炭素を減らした L 材。');cap(4.6,8.2,'2 つ目は、チタンやニオブを加えた安定化の鋼種。炭素と先に結びつく。');cap(8.6,12.4,'3 つ目は、固溶化熱処理。熱して、炭化物を溶かしこむ。');ev(.6,'tick');ev(4.6,'tick');ev(8.6,'tick');ev(12,'ok');

// 7 溶加材
function sw_rod(px,py,w,a=1,glow=0){rr(px,py-6,w,12,3,{fill:'#c9d3e6',a});rr(px+w-30,py-6,30,12,3,{fill:GOLD,a,glow:glow?GOLD:null,blur:10})}
scene(11,'溶加材は、母材に合わせる',TAGF,(u,d,t)=>{bgPlant(t);
  const R=[[110,105,'SUS304','308 系',TEAL],[230,105,'SUS316','316 系',BLUE],[350,170,'ステンレス鋼 と 炭素鋼','309 系',GOLD]];
  R.forEach((r,i)=>{const t0=.5+i*2.6,a=out(seg(u,t0,t0+.7)),py=r[0];card(80,py,1120,r[1],r[4],a,0);const cy=py+(i===2?52:r[1]/2);
    txt(r[2],i===2?240:200,cy,i===2?24:30,INK,{w:900,a});arrow(i===2?400:330,cy,i===2?450:380,cy,DIM,{a,lw:3});
    const m=ease(seg(u,t0+.5,t0+1.4));sw_rod(470,cy,(i===2?190:190)*m,a,1);txt(r[3],i===2?740:760,cy,38,r[4],{w:900,a});
    if(i===2){const b=seg(u,t0+1.6,t0+2.4);txt('308 系だと、炭素鋼がまざって成分がうすまり、',640,py+118,17,RED,{w:700,a:b});txt('硬くもろい組織ができて割れやすい',640,py+146,17,RED,{w:700,a:b});txt('クロムとニッケルを多くふくむ',1000,cy,18,GOLD,{w:900,a:seg(u,t0+2.4,t0+3)})}});
  pill('低炭素の母材（L）には、L の付く溶加材',640,590,GREEN,{a:seg(u,9.2,10),size:20})},'cool');
cap(.5,4.6,'溶加材は、母材に合わせる。SUS304 には 308 系。SUS316 には 316 系。');cap(5,9,'炭素鋼との異材には、クロムとニッケルを多くふくむ 309 系を使う。');cap(9.3,10.6,'低炭素の母材には、L の付く溶加材。');ev(.8,'tick');ev(3.4,'tick');ev(6,'tick');ev(9.2,'ok');

// 8 溶接のあと
scene(10,'溶接のあと：焼けを落として、皮膜を戻す',TAGA,(u,d,t)=>{bgPlant(t);
  const A=seg(u,.3,.9),px=200,py=250,pw=880,ph=170,cx=640;
  sw_plate(px,py,pw,ph,A);
  const sx=px+pw*ease(seg(u,3,6.2));
  x.save();x.beginPath();x.rect(sx,py,px+pw-sx+2,ph);x.clip();
  [[200,'#4a73d6'],[150,'#8a5fc0'],[100,'#d8c27a'],[50,'#e8e0c0']].forEach(b=>{x.globalAlpha=A*.9;x.fillStyle=b[1];x.fillRect(cx-b[0],py+4,b[0]*2,ph-8)});x.restore();
  if(u>2.6&&u<6.6)line(sx,py-12,sx,py+ph+12,TEAL,5,{glow:TEAL,a:win(u,2.6,6.6,.3)});
  const fk=ease(seg(u,6.6,8.6));rr(px,py-10,pw*fk,7,3,{fill:TEAL,glow:TEAL,a:A});
  txt('焼けた面は、皮膜が弱い',640,170,26,GOLD,{w:900,a:seg(u,.8,1.6)});txt('焼け色',cx-250,py+ph+22,17,GOLD2,{w:700,a:seg(u,1,1.6)*(1-seg(u,5,6))});txt('溶接部',cx,py+ph+22,17,DIM,{w:700,a:seg(u,1,1.6)});
  txt('酸洗い・電解で、焼けを落とす',640,496,22,TEAL,{w:900,a:seg(u,3.2,4)});
  txt('不動態化処理で、皮膜を作り直させる',640,538,22,GREEN,{w:900,a:seg(u,6.8,7.6)});
  pill('ステンレス専用のブラシで磨く（もらい錆を防ぐ）',640,590,BLUE,{a:seg(u,8.4,9.2),size:19})},'warm');
cap(.5,3.6,'溶接で焼けた面は、皮膜が弱い。');cap(3.9,6.6,'酸で焼けを溶かして落とす。電解で落とす方法もある。');cap(6.9,9.6,'そのあと、皮膜を作り直させる。専用のブラシで、もらい錆を防ぐ。');ev(3,'whoosh');ev(6.8,'ok');

// 9 しめ
scene(10,'',TAG1,(u,d,t)=>{endcard(u,t,'熱・裏側・溶加材。理由を知って、守る。','ステンレス鋼の溶接：TTJ')},'bright');
cap(.8,9,'熱がこもる。裏が酸化する。粒の境目が弱る。それぞれに、備えがある。');ev(2,'big');
