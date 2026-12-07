const TAGE=['ELEMENTS',TEAL];
const SE_FE='#9AA3B2',SE_CR=TEAL,SE_O=BLUE,SE_NI=GOLD,SE_MO='#B28CF0',SE_C='#2B2F3A',SE_CL=RED,SE_TI=GREEN,SE_NB='#F0A25C';
// 原子 1 個：色のついた丸＋元素記号
function se_atom(px,py,r,col,sym,a=1,glow=0){
  if(a<=0)return;
  circ(px,py,r,col,{a,glow:glow?col:null,blur:14});
  circ(px,py,r,col===SE_C?'#9AA3B2':'rgba(255,255,255,.4)',{stroke:1,lw:1.6,a});
  if(sym)txt(sym,px,py+1,Math.round(r*.9),col===SE_C?INK:'#0a1526',{w:900,a});
}
function se_note(a=1){txt('原子の絵は、説明用のイメージ',1244,626,14,DIM,{al:'right',w:700,a})}
function se_legend(items,px,py,a=1,gap=150){items.forEach((it,i)=>{se_atom(px+i*gap,py,13,it[0],it[1],a);txt(it[2],px+i*gap+22,py,16,INK,{al:'left',w:700,a})})}
function se_lat(cx,cy,cols,rows,sp,f){for(let j=0;j<rows;j++)for(let i=0;i<cols;i++){const p=f(i,j,cx+(i-(cols-1)/2)*sp,cy+(j-(rows-1)/2)*sp);if(p)se_atom(p[0],p[1],p[2],p[3],p[4],p[5]??1)}}

// 1 題
scene(6,'',TAGE,(u,d,t)=>{bgPlant(t);
  const A=seg(u,.2,1);
  se_lat(640,360,15,8,64,(i,j,px,py)=>{const cr=rnd(i*13+j*7+3)<.22;return[px,py,24,cr?SE_CR:SE_FE,cr?'Cr':'Fe',A*.3]});
  title('元素の役割','クロム、ニッケル、モリブデンは、何をしているのか',seg(u,.6,1.6),{y:300,size:84,k:'ステンレス鋼の部屋 第03章'});
  se_note(A)},'cool');
cap(1,5.6,'ステンレス鋼は、鉄にいろいろな元素を加えた鋼だ。それぞれの元素は、何をしているのか。');ev(.6,'ding');

// 2 クロムがまざる
scene(11,'鉄の原子の並びに、クロムがまざる',TAGE,(u,d,t)=>{bgPlant(t);
  const A=seg(u,.2,1);
  se_legend([[SE_FE,'Fe','鉄'],[SE_CR,'Cr','クロム']],500,112,A,170);
  se_lat(640,290,11,5,60,(i,j,px,py)=>{const cr=rnd(i*13+j*7+3)<.24,k=cr?seg(u,2+rnd(i*5+j)*3.2,3+rnd(i*5+j)*3.2):0;
    return[px,py,22,k>.5?SE_CR:SE_FE,k>.5?'Cr':'Fe',A]});
  const bx=340,bw=600,by=480,a=seg(u,6.4,7.2);
  rr(bx,by-16,bw,32,8,{fill:'#39445c',stroke:'#8793a8',lw:2,a});
  rr(bx,by-16,bw*.105*seg(u,6.6,7.6),32,6,{fill:SE_CR,a});
  txt('鉄が主成分',bx+bw*.6,by,17,INK,{w:700,a});
  line(bx+bw*.105,by-30,bx+bw*.105,by+30,GOLD,3,{a});
  txt('クロム 10.5％以上',bx+bw*.105,by+54,22,TEAL,{w:900,a:seg(u,7.4,8.2)});
  txt('炭素は 1.2％以下',bx+bw*.62,by+54,20,INK,{w:700,a:seg(u,8.4,9.2)});
  pill('これが、ステンレス鋼（JIS の用語の定義）',640,590,GOLD,{a:seg(u,9.2,10),size:19});
  se_note(A)},'warm');
cap(.5,5.6,'鉄の原子が並んでいる中に、クロムの原子がまざる。');cap(5.9,10.6,'クロムが 10.5％以上、炭素が 1.2％以下の合金鋼を、ステンレス鋼という。');ev(3,'tick');ev(6.6,'tick');

// 3 膜になる
scene(11,'クロムが酸素をつかまえて、膜になる',TAGE,(u,d,t)=>{bgPlant(t);
  const A=seg(u,.2,1),n=12,x0=170,sp=56,ys=[400,456,512];
  se_legend([[SE_FE,'Fe','鉄'],[SE_CR,'Cr','クロム'],[SE_O,'O','酸素']],340,110,A,170);
  for(let k=0;k<3;k++)for(let i=0;i<n;i++){const top=k===0,cr=top||rnd(i*3+k)<.2;se_atom(x0+i*sp,ys[k],21,cr?SE_CR:SE_FE,cr?'Cr':'Fe',A)}
  for(let i=0;i<n;i++){const t0=1.4+i*.34,f=seg(u,t0,t0+1.5),oy=170+(ys[0]-46-170)*ease(f);
    if(f>0)se_atom(x0+i*sp,oy,16,SE_O,'O',A);
    if(f>=1)line(x0+i*sp,ys[0]-21,x0+i*sp,ys[0]-30,'#dfe8ff',3,{a:A})}
  const fa=seg(u,6,7.4);
  if(fa>0)rr(x0-30,ys[0]-76,sp*n+4,72,14,{stroke:GOLD,lw:3,a:fa*(.7+.3*Math.sin(u*4)),glow:GOLD});
  txt('不動態皮膜',x0+sp*n/2-26,ys[0]-104,26,GOLD,{w:900,a:fa,glow:GOLD});
  const b=seg(u,7.4,8.2);
  card(870,170,370,250,TEAL,b,0);
  txt('酸化物の、ごく薄い膜',1055,212,22,INK,{w:900,a:b});
  txt('数ナノメートルほど（代表値）',1055,252,18,GOLD2,{w:700,a:b});
  txt('目に見えない',1055,290,19,INK,{w:700,a:b});
  txt('この膜が、下の鉄を守る',1055,340,21,TEAL,{w:900,a:b});
  pill('クロム ＝ 耐食性の土台',640,598,TEAL,{a:seg(u,9,9.8),size:20});
  se_note(A)},'cool');
cap(.5,5.6,'クロムは、空気や水の中の酸素と結びつく。');cap(6,10.6,'表面にできる、ごく薄い酸化物の膜が、不動態皮膜。下の鉄を守る。');ev(1.8,'tick');ev(6,'ok');

// 4 ニッケルで並び方が変わる
scene(12,'ニッケルが入ると、組織が変わる',TAGE,(u,d,t)=>{bgPlant(t);
  const A=seg(u,.2,1),m=ease(seg(u,3.5,7)),cols=7,rows=5,sp=64,cx=400,cy=360;
  se_legend([[SE_FE,'Fe','鉄'],[SE_CR,'Cr','クロム'],[SE_NI,'Ni','ニッケル']],150,112,A,150);
  for(let j=0;j<rows;j++)for(let i=0;i<cols;i++){
    const px=cx+(i-(cols-1)/2)*sp+((j%2)?32*m:0)-16*m,py=cy+(j-(rows-1)/2)*(sp-8*m);
    const ni=rnd(i*17+j*5+1)<.3,cr=!ni&&rnd(i*3+j*11)<.3,k=ni?seg(u,3+rnd(i+j*7)*2,4+rnd(i+j*7)*2):0;
    se_atom(px,py,21,k>.5?SE_NI:cr?SE_CR:SE_FE,k>.5?'Ni':cr?'Cr':'Fe',A)}
  txt('クロムの鋼：フェライト系',400,176,22,INK,{w:900,a:A*(1-seg(u,3.6,4.2))});
  txt('クロム＋ニッケル：オーステナイト系',400,176,22,GOLD,{w:900,a:seg(u,6.2,7)});
  txt('並び方が変わる',400,548,24,GOLD2,{w:900,a:seg(u,4.2,5)*(1-seg(u,8,8.6))});
  const b=seg(u,7.4,8.2);
  card(790,170,450,330,GOLD,b,0);
  txt('オーステナイト系',1015,212,24,GOLD,{w:900,a:b});
  ['ねばり強い・加工しやすい','磁石がつかない','（焼なまし状態）'].forEach((s,i)=>txt(s,1015,270+i*50,i<2?22:17,i<2?INK:DIM,{w:i<2?900:700,a:seg(u,7.8+i*.8,8.6+i*.8)}));
  txt('値段が上がる（相場で動く）',1015,440,18,GOLD2,{w:700,a:seg(u,10.4,11.2)});
  se_note(A)},'warm');
cap(.5,6.4,'クロムだけのステンレス鋼は、フェライト系。ここにニッケルが入ると、原子の並び方が変わる。');cap(6.8,11.6,'ニッケルは、組織をオーステナイトにする。ねばり強く、磁石がつかない。');ev(3.6,'tick');ev(7,'ok');

// 5 SUS304 ＝ 18-8
scene(10,'SUS304 ＝ クロム 18〜20、ニッケル 8〜10.5',TAGE,(u,d,t)=>{bgPlant(t);
  const A=seg(u,.2,.9),x0=290,sc=28,rows=[['クロム','Cr',SE_CR,18,20,'18.00〜20.00',230],['ニッケル','Ni',SE_NI,8,10.5,'8.00〜10.50',350]];
  txt('SUS304 の成分（質量％）',640,110,26,INK,{w:900,a:A});
  pill('JIS の規格値。版は未照合',640,150,DIM,{a:A,size:16});
  line(x0,430,x0+25*sc,430,DIM,2,{a:A});
  for(let g=0;g<=25;g+=5){line(x0+g*sc,424,x0+g*sc,436,DIM,2,{a:A});txt(g+'％',x0+g*sc,458,16,DIM,{w:700,a:A})}
  rows.forEach((r,i)=>{const y=r[6],s0=1.2+i*1.6;
    se_atom(150,y,26,r[2],r[1],A);txt(r[0],150,y+46,18,INK,{w:700,a:A});
    const f=ease(seg(u,s0,s0+1.4));
    rr(x0,y-26,Math.max(r[3]*sc*f,1),52,6,{fill:r[2],a:.9});
    if(f>=1)rr(x0+r[3]*sc,y-26,(r[4]-r[3])*sc*seg(u,s0+1.4,s0+2.2),52,6,{fill:r[2],a:.4,stroke:r[2],lw:2});
    txt(r[5],x0+r[4]*sc+16,y,26,r[2],{al:'left',w:900,a:seg(u,s0+1.8,s0+2.6)})});
  pill('俗称「18-8（じゅうはちはち）」＝ クロム 18％、ニッケル 8％',640,520,GOLD,{a:seg(u,6,6.8),size:22});
  txt('濃い色は下限まで、うすい色は上限までの幅',640,568,16,DIM,{w:700,a:seg(u,6.8,7.4)});
  se_note(A)},'bright');
cap(.5,5.6,'SUS304 は、クロムが 18 から 20、ニッケルが 8 から 10.5。JIS の規格値だ。');cap(5.9,9.6,'クロム 18、ニッケル 8。だから、俗に「18-8」と呼ばれる。');ev(2.6,'tick');ev(4.2,'tick');ev(6,'ok');

// 6 モリブデン
function se_pitpanel(cx,mo,u,A){
  const n=8,sp=50,x0=cx-sp*(n-1)/2,fy=330,hx=x0+3*sp;
  card(cx-230,150,460,380,mo?SE_MO:DIM,A,0);
  txt(mo?'SUS316（モリブデン入り）':'SUS304',cx,184,24,mo?SE_MO:INK,{w:900,a:A});
  const gone=mo?0:seg(u,5.2,6);
  for(let i=0;i<n;i++){const isMo=mo&&i%2===1;
    se_atom(x0+i*sp,fy,19,isMo?SE_MO:SE_CR,isMo?'Mo':'Cr',A*(!mo&&i===3?1-gone:1));
    for(let k=1;k<3;k++)se_atom(x0+i*sp,fy+k*sp*.85,19,SE_FE,'Fe',A)}
  if(!mo){const pit=ease(seg(u,5.2,9));if(pit>0){x.save();x.globalAlpha*=A;x.fillStyle='#0a1526';x.beginPath();x.ellipse(hx,fy+22+pit*20,17+pit*5,16+pit*50,0,0,7);x.fill();x.strokeStyle=RED;x.lineWidth=3;x.stroke();x.restore()}}
  const hy=fy-42,T=[[1,2],[2.4,3],[3.6,5]];
  T.forEach((q,k)=>{const f=seg(u,q[0],q[0]+2.4),px=x0+q[1]*sp;let py,al=A;
    const pierce=!mo&&k===1;
    if(pierce){py=215+(hy-215)*ease(seg(f,0,.5));al=A*(1-seg(u,5.2,5.8))}
    else{const dn=ease(seg(f,0,.5)),up=ease(seg(f,.5,1));py=215+(hy-215)*(dn-up);al=A*(1-seg(f,.85,1))}
    if(f>0&&al>0)se_atom(px,py,15,SE_CL,'Cl',al)});
}
scene(12,'モリブデンを足すと、塩化物による孔食に強くなる',TAGE,(u,d,t)=>{bgPlant(t);
  const A=seg(u,.2,.9);
  se_legend([[SE_CL,'Cl','塩化物イオン'],[SE_CR,'Cr','クロム'],[SE_MO,'Mo','モリブデン']],330,116,A,230);
  se_pitpanel(330,false,u,A);se_pitpanel(950,true,u,A);
  txt('膜に穴があく',330,484,21,RED,{w:900,a:seg(u,6.4,7.2)});
  txt('はね返される',950,484,21,SE_MO,{w:900,a:seg(u,6.4,7.2)});
  pill('モリブデン Mo 2.00〜3.00（SUS316。JIS の規格値）',640,572,SE_MO,{a:seg(u,8.6,9.4),size:18});
  se_note(A)},'tense');
cap(.5,6.2,'塩化物イオンは、膜を点で破って、小さな穴をあける。これが孔食。');cap(6.5,11.6,'モリブデンを足した SUS316 は、塩化物による孔食と、すき間腐食に強い。');ev(5.2,'no');ev(8.6,'ok');

// 7 炭素
scene(11,'炭素：硬くするが、溶接ではもとになる',TAGE,(u,d,t)=>{bgPlant(t);
  const A=seg(u,.2,.9);
  se_legend([[SE_C,'C','炭素'],[SE_CR,'Cr','クロム'],[SE_FE,'Fe','鉄']],450,112,A,150);
  const C=[[50,'炭素の役割',GOLD,.5],[440,'オーステナイト系では',RED,3.4],[830,'L 材は、炭素を減らす',TEAL,6.8]];
  C.forEach(c=>{const a=out(seg(u,c[3],c[3]+.7));card(c[0],150,370,380,c[2],a,0);txt(c[1],c[0]+185,186,23,c[2],{w:900,a})});
  let a=out(seg(u,.5,1.2));
  se_lat(235,300,4,3,60,(i,j,px,py)=>[px,py,20,SE_FE,'Fe',a]);
  [[205,270],[265,330],[205,330]].forEach((p,k)=>se_atom(p[0],p[1],11,SE_C,'C',a*seg(u,1.2+k*.5,1.8+k*.5),1));
  txt('強さと硬さ',235,430,26,INK,{w:900,a:seg(u,2.4,3)});txt('（とくにマルテンサイト系）',235,468,17,DIM,{w:700,a:seg(u,2.4,3)});
  a=out(seg(u,3.4,4.1));
  const f=ease(seg(u,5,6.4)),g=seg(u,6.4,7);
  se_atom(540,300,22,SE_CR,'Cr',a);se_atom(610,300,22,SE_CR,'Cr',a);se_atom(680,300,22,SE_CR,'Cr',a);
  se_atom(790-(790-717)*f,300,14,SE_C,'C',a);
  ring(698,300,40,RED,g*(.6+.4*Math.sin(u*6)),3);
  txt('溶接の熱',625,236,18,RED,{w:900,a:seg(u,4.4,5)});
  txt('炭素が、クロムと結びつく',625,400,20,INK,{w:900,a:seg(u,6.6,7.2)});
  txt('粒界腐食（鋭敏化）のもと',625,438,19,RED,{w:900,a:seg(u,7.2,7.8)});
  a=out(seg(u,6.8,7.5));
  [['SUS304','0.08 以下',8,250,GOLD],['SUS304L','0.030 以下',3,370,TEAL]].forEach((r,k)=>{const aa=a*seg(u,7.4+k*1.2,8+k*1.2);
    txt(r[0],866,r[3]-20,20,r[4],{al:'left',w:900,a:aa});txt('炭素 '+r[1],866,r[3]+8,18,INK,{al:'left',w:700,a:aa});
    for(let i=0;i<r[2];i++)se_atom(880+i*34,r[3]+50,13,SE_C,'C',aa)});
  txt('（JIS の規格値。丸の数は割合のイメージ）',1015,480,15,DIM,{w:700,a:seg(u,9.6,10.2)});
  se_note(A)},'tense');
cap(.5,3.2,'炭素は、鋼を強く、硬くする。とくにマルテンサイト系で効く。');cap(3.5,6.6,'でもオーステナイト系では、溶接の熱で粒界腐食の原因になる。');cap(6.9,10.8,'だから炭素を減らした L 材を使う。SUS304 は 0.08 以下、SUS304L は 0.030 以下。');ev(1,'tick');ev(3.6,'no');ev(7,'ok');

// 8 安定化
scene(11,'チタン・ニオブ：炭素を先につかまえる',TAGE,(u,d,t)=>{bgPlant(t);
  const A=seg(u,.2,.9),B=seg(u,4,4.8);
  se_legend([[SE_C,'C','炭素'],[SE_CR,'Cr','クロム'],[SE_TI,'Ti','チタン'],[SE_NB,'Nb','ニオブ']],240,112,A,170);
  card(50,150,1180,190,RED,A,0);card(50,370,1180,200,GREEN,B,0);
  txt('チタン・ニオブがない：クロムが炭素に取られる',80,176,20,RED,{al:'left',w:900,a:A});
  txt('チタン・ニオブがある：炭素が先に取られ、クロムは守られる',80,396,20,GREEN,{al:'left',w:900,a:B});
  const f1=ease(seg(u,1.4,3));
  se_atom(150,250,24,SE_CR,'Cr',A);se_atom(230,250,24,SE_CR,'Cr',A);
  se_atom(470-(470-269)*f1,250,15,SE_C,'C',A);
  txt('クロムが足りなくなる',190,305,17,RED,{w:900,a:seg(u,3.2,3.8)});
  const f2=ease(seg(u,5,6.6)),f3=ease(seg(u,5.4,7));
  se_atom(150,480,24,SE_CR,'Cr',B);se_atom(230,480,24,SE_CR,'Cr',B);
  se_atom(540,480,24,SE_TI,'Ti',B);se_atom(660,480,24,SE_NB,'Nb',B);
  se_atom(400+(501-400)*f2,480,15,SE_C,'C',seg(u,4.4,5));
  se_atom(760-(760-699)*f3,480,15,SE_C,'C',seg(u,4.4,5));
  check(190,535,30,GREEN,seg(u,7,7.6));
  txt('クロムは、そのまま',290,535,16,GREEN,{al:'left',w:700,a:seg(u,7,7.6)});
  const b=seg(u,7.8,8.6);
  txt('SUS321：チタン Ti（炭素の 5 倍以上）',820,450,17,SE_TI,{al:'left',w:900,a:b});
  txt('SUS347：ニオブ Nb（炭素の 10 倍以上）',820,490,17,SE_NB,{al:'left',w:900,a:b});
  pill('これを「安定化」という（JIS の規格値）',640,600,GREEN,{a:seg(u,8.8,9.6),size:18});
  se_note(A)},'cool');
cap(.5,4,'炭素はクロムと結びつきやすい。そのままだと、クロムが取られる。');cap(4.4,10.6,'チタンやニオブは、炭素と先に結びつく。クロムを守る。これが安定化だ。');ev(3,'no');ev(7,'ok');

// 9 名前の読み方
scene(12,'鋼種の名前の読み方',TAGE,(u,d,t)=>{bgPlant(t);
  const A=seg(u,.3,1);
  const P=[['SUS',400,250,GOLD,['Steel Use Stainless','読みは「サス」','耐熱鋼は SUH、鋳鋼は SCS'],1.6],
           ['316',640,610,TEAL,['3 桁の数字','300 番台＝クロム・ニッケル系','（オーステナイト系）'],4.2],
           ['L',840,990,SE_NI,['低炭素（Low carbon）','炭素 0.030 以下','（JIS の規格値）'],6.8]];
  P.forEach(p=>{const b=out(seg(u,p[5],p[5]+.7)),w=tw(p[0],110,900)/2;
    txt(p[0],p[1],170,110,p[3],{w:900,a:A,glow:p[3],blur:22});
    line(p[1]-w,240,p[1]+w,240,p[3],4,{a:b});
    line(p[1],246,p[2],292,p[3],2,{a:b*.7});
    card(p[2]-170,292,340,150,p[3],b,0);
    txt(p[4][0],p[2],326,21,p[3],{w:900,a:b});txt(p[4][1],p[2],366,p[4][1].length>14?18:20,INK,{w:700,a:b});txt(p[4][2],p[2],404,16,DIM,{w:700,a:b})});
  const C=[['200 番台','クロム・ニッケル・','マンガン系',DIM],['300 番台','クロム・ニッケル系','（オーステナイト系）',TEAL],['400 番台','クロム系','（フェライト・マルテンサイト）',DIM],['600 番台','析出硬化系','',DIM]];
  C.forEach((c,i)=>{const b=out(seg(u,8.6+i*.3,9.2+i*.3)),px=60+i*295;
    card(px,478,270,100,c[3],b,0);txt(c[0],px+135,504,20,c[3]===DIM?INK:TEAL,{w:900,a:b});txt(c[1],px+135,534,16,INK,{w:700,a:b});txt(c[2],px+135,558,14,DIM,{w:700,a:b})});
  txt('番台を、系統の目印にする',640,604,19,GOLD2,{w:900,a:seg(u,10.6,11.2)})},'warm');
cap(.5,4,'SUS は Steel Use Stainless、読みは「サス」。そのあとに 3 桁の数字がつく。');cap(4.3,8,'300 番台は、クロム・ニッケル系。SUS304 と SUS316 の違いは、モリブデンだ。');cap(8.4,11.6,'末尾の L は、低炭素。番台は、系統の目印になる。');ev(1.8,'tick');ev(4.4,'tick');ev(7,'tick');

// 10 しめ
scene(10,'',TAGE,(u,d,t)=>{endcard(u,t,'元素を知れば、鋼の性格が読める。','元素の役割：TTJ')},'bright');
cap(.8,9,'クロムは膜を、ニッケルは組織を、モリブデンは塩への強さを。炭素は、硬さと注意を。');ev(2,'big');
