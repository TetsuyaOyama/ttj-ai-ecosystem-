const TAGD=['WELD DEFECTS AND INSPECTION','#ff9a3c'],OR='#ff9a3c',WM='#c9923e';
// 突き合わせ溶接の断面。kind は欠陥の名前（配列でもよい）。hl は赤い囲み（0〜1）
function wd_sec(cx,cy,s,kind,a=1,hl=0,t=0){
  const PW=110*s,TH=70*s,gt=42*s,gb=7*s,ty=cy-TH/2,by=cy+TH/2,outer=gt+PW,K=[].concat(kind||[]);
  const wd=y=>gb+(gt-gb)*(by-y)/TH;
  x.save();x.globalAlpha*=a;
  x.fillStyle='#39445c';x.strokeStyle='#8793a8';x.lineWidth=2.5;
  for(const sg of[-1,1]){x.beginPath();x.moveTo(cx+sg*gt,ty);x.lineTo(cx+sg*outer,ty);x.lineTo(cx+sg*outer,by);x.lineTo(cx+sg*gb,by);x.closePath();x.fill();x.stroke()}
  let yb=by;if(K.includes('pen'))yb=by-20*s;
  x.fillStyle=WM;x.beginPath();x.moveTo(cx-gt,ty);x.lineTo(cx+gt,ty);x.lineTo(cx+wd(yb),yb);x.lineTo(cx-wd(yb),yb);x.closePath();x.fill();
  x.beginPath();x.moveTo(cx-gt-3,ty);x.quadraticCurveTo(cx,ty-16*s,cx+gt+3,ty);x.closePath();x.fill();
  if(K.includes('pen')){x.fillStyle='#0a1526';x.beginPath();x.moveTo(cx-wd(yb),yb);x.lineTo(cx+wd(yb),yb);x.lineTo(cx+gb,by);x.lineTo(cx-gb,by);x.closePath();x.fill()}
  if(K.includes('fuse')){x.fillStyle='#0a1526';x.beginPath();x.moveTo(cx-gt+1,ty+6*s);x.lineTo(cx-gt+7*s,ty+6*s);x.lineTo(cx-gb+6*s,by-6*s);x.lineTo(cx-gb+1,by-6*s);x.closePath();x.fill()}
  if(K.includes('blow'))for(const b of[[-10,-2,6],[12,10,5],[-3,24,7],[14,-10,4]]){circ(cx+b[0]*s,cy+b[1]*s,b[2]*s,'#0a1526');circ(cx+b[0]*s,cy+b[1]*s,b[2]*s,'#6b5320',{stroke:1,lw:1.5})}
  if(K.includes('slag'))for(const b of[[-6,-6,12,4,.3],[8,14,9,3,-.4]]){x.fillStyle='#5b4a3a';x.strokeStyle='#241b12';x.lineWidth=1.5;x.beginPath();x.ellipse(cx+b[0]*s,cy+b[1]*s,b[2]*s,b[3]*s,b[4],0,7);x.fill();x.stroke()}
  if(K.includes('under')){x.fillStyle='#0a1526';x.strokeStyle='#8793a8';x.lineWidth=1.5;for(const sg of[-1,1]){x.beginPath();x.moveTo(cx+sg*(gt+2*s),ty);x.lineTo(cx+sg*(gt+20*s),ty);x.lineTo(cx+sg*(gt+9*s),ty+12*s);x.closePath();x.fill();x.stroke()}}
  if(K.includes('crack')){const P=[[0,-12],[7,0],[-6,12],[7,24],[-4,34],[3,44]].map(p=>[cx+p[0]*s,cy+p[1]*s]);x.strokeStyle='#0a1526';x.lineWidth=Math.max(2,2.6*s);x.lineJoin='round';x.beginPath();P.forEach((p,i)=>i?x.lineTo(p[0],p[1]):x.moveTo(p[0],p[1]));x.stroke()}
  x.restore();
  if(hl>0){const H={crack:[cx,cy+16*s,34*s],blow:[cx+2*s,cy+8*s,36*s],under:[cx-gt-10*s,ty+4*s,22*s],slag:[cx,cy,30*s],pen:[cx,by-10*s,26*s],fuse:[cx-(gt+gb)/2+4*s,cy,32*s]};
    for(const k of K){const h=H[k];if(h)ring(h[0],h[1],h[2]*(1+.05*Math.sin(t*6)),RED,a*hl,3)}}
}
function wd_kind(s,col,a=1){pill(s,1130,84,col,{a,size:16})}
function wd_dcard(px,u,t0,c,sec){const a=out(seg(u,t0,t0+.7)),col=c[0];card(px,110,370,490,col,a,0);
  wd_sec(px+185,220,1.05,sec,a,seg(u,t0+1,t0+1.6),u);
  txt(c[1],px+185,336,30,col,{w:900,a});pill(c[2],px+185,374,col,{a,size:15});
  txt('どんな状態か',px+28,418,15,DIM,{al:'left',w:700,a});
  c[3].forEach((l,i)=>txt(l,px+28,444+i*24,17,INK,{al:'left',w:700,a}));
  txt('主な原因（資料の説明）',px+28,508,15,DIM,{al:'left',w:700,a});
  c[4].forEach((l,i)=>txt(l,px+28,534+i*22,16,INK,{al:'left',w:700,a}))}

// 1 題
scene(6,'',TAGD,(u,d,t)=>{bgPlant(t);const a=seg(u,.5,1.5);wd_sec(640,470,2.2,['blow','crack'],a*.55,0,t);title('溶接の欠陥と検査','見えない傷を、どう見つけるか',a,{y:200,size:80,k:'配管溶接 第6章'})},'cool');
cap(1,5.6,'溶接のあとに、継手に不良が残ることがある。それを欠陥という。どう見つけるのか。');ev(.6,'ding');

// 2 表面と内部
scene(11,'欠陥は、表面にも内部にもある',TAGD,(u,d,t)=>{bgPlant(t);
  const A1=seg(u,1,1.8),A2=seg(u,5,5.8),sc=1.9,cx=340,cy=330;
  wd_sec(cx,cy,sc,['under','blow','slag'],seg(u,.3,1),0,t);
  txt('母材',cx-190,cy+4,18,DIM,{w:700,a:seg(u,.6,1.2)});txt('母材',cx+190,cy+4,17,DIM,{w:700,a:seg(u,.6,1.2)});txt('溶接金属',cx,cy+96,17,GOLD2,{w:700,a:seg(u,.6,1.2)});
  const ty=cy-66;line(cx-289,ty,cx+289,ty,TEAL,5,{a:A1*(.6+.4*Math.sin(u*5)),glow:TEAL});
  if(A2>0){x.save();x.globalAlpha=A2*(.6+.4*Math.sin(u*5));x.strokeStyle=GOLD;x.lineWidth=3;x.setLineDash([8,6]);x.shadowColor=GOLD;x.shadowBlur=12;x.beginPath();x.moveTo(cx-70,ty+12);x.lineTo(cx+70,ty+12);x.lineTo(cx+16,cy+64);x.lineTo(cx-16,cy+64);x.closePath();x.stroke();x.restore()}
  card(700,110,530,200,TEAL,A1,0);txt('外観の欠陥（表面）',730,148,24,TEAL,{al:'left',w:900,a:A1});txt('割れ・アンダーカット・ピット',730,200,21,INK,{al:'left',w:700,a:A1});txt('変形・ひずみ・寸法や形状の不良',730,240,21,INK,{al:'left',w:700,a:A1});
  card(700,340,530,230,GOLD,A2,0);txt('内部の欠陥',730,378,24,GOLD,{al:'left',w:900,a:A2});txt('割れ・気泡（ブローホール）',730,430,21,INK,{al:'left',w:700,a:A2});txt('スラグ巻込み・溶込み不足',730,470,21,INK,{al:'left',w:700,a:A2});txt('融合不良 など',730,510,21,INK,{al:'left',w:700,a:A2});
  txt('出典：溶接技術の資料の挙げ方（この講座の要約）',640,614,15,DIM,{w:700,a:seg(u,8,8.6)});
  wd_kind('断面の模式図',DIM,seg(u,.6,1.2))},'warm');
cap(.5,5,'表面に見える欠陥と、中にある欠陥。ある溶接技術の資料は、外観と内部に分けて挙げている。');cap(5.3,10.5,'内部には、気泡のブローホール、スラグ巻込み、溶込み不足、融合不良などがある。');ev(1,'tick');ev(5,'tick');

// 3 割れ・ブローホール・アンダーカット
const WDC=[[RED,'割れ','表面にも内部にも',['溶接部やその近くに、','ひびが入る'],['拘束が大きい、継手の形が不適切、','炭素当量が高い、水素が抜けきらない','など']],
 [TEAL,'ブローホール','内部',['溶けた金属の中に、','気泡が残る'],['開先の錆・湿気・油分、湿った溶接棒','雨や強風での施工','ガスシールドの不足']],
 [GOLD,'アンダーカット','表面',['ビードの縁が、','母材側にえぐれる'],['電流や速度が不適切','溶接棒の角度の偏り','']]];
scene(12,'欠陥のかたち（1）割れ・ブローホール・アンダーカット',TAGD,(u,d,t)=>{bgPlant(t);
  [['crack'],['blow'],['under']].forEach((k,i)=>wd_dcard(50+i*400,u,.4+i*3.2,WDC[i],k));
  pill('ブローホールと風・雨：シールドガスの話と同じ',640,628,TEAL,{a:seg(u,10,10.6),size:16})},'tense');
cap(.4,6.4,'割れは、ひび。ブローホールは、金属の中に残った気泡。錆や湿気、強風が原因になる。');cap(6.7,11.7,'アンダーカットは、ビードの縁がえぐれたもの。電流や速度が合っていないと起きる。');ev(1,'tick');ev(4.2,'tick');ev(7.4,'tick');

// 4 スラグ・溶込み不足・融合不良
const WDD=[[GOLD2,'スラグ巻込み','内部',['溶接金属の中に、','スラグが残る'],['スラグの除去が不十分','ルート間隔が狭すぎる','']],
 [BLUE,'溶込み不足','内部',['溶け込みが足りない','',''],['資料に、原因の詳しい','説明はない','']],
 [RED,'融合不良','内部',['溶接金属が母材と','十分に溶け合っていない'],['資料に、原因の詳しい','説明はない','']]];
scene(12,'欠陥のかたち（2）スラグ・溶込み不足・融合不良',TAGD,(u,d,t)=>{bgPlant(t);
  [['slag'],['pen'],['fuse']].forEach((k,i)=>wd_dcard(50+i*400,u,.4+i*3.2,WDD[i],k));
  pill('どれも、外からは見えにくい内部の欠陥',640,628,GOLD,{a:seg(u,10,10.6),size:16})},'tense');
cap(.4,6.4,'スラグ巻込みは、溶接金属の中にスラグが残る欠陥。除去が足りないと起きる。');cap(6.7,11.7,'溶込み不足と融合不良は、溶けたはずの所が足りない、または溶け合っていない状態だ。');ev(1,'tick');ev(4.2,'tick');ev(7.4,'tick');

// 5 外観検査と浸透探傷
scene(13,'表面を調べる：外観検査と浸透探傷検査',['SURFACE INSPECTION',TEAL],(u,d,t)=>{bgPlant(t);
  const px=60,py=200,pw=640,ph=240,by=py+ph/2-32;
  rr(px,py,pw,ph,10,{fill:'#39445c',stroke:'#8793a8',lw:2.5});
  rr(px,by,pw,64,26,{fill:WM});for(let i=0;i<22;i++)line(px+18+i*29,by+8,px+30+i*29,by+56,'rgba(60,40,10,.35)',3);
  const cr=[[400,by-4],[411,by+14],[395,by+30],[410,by+46],[398,by+68]];
  const red=u>6&&u<8.2?seg(u,6,7):u>=8.2?1:0;
  path(cr,1,'#2a1d10',2.5);
  if(u>6){x.save();x.globalAlpha=seg(u,6,7);x.fillStyle='rgba(240,80,70,.45)';x.fillRect(px,py,pw,ph);x.restore();x.save();x.globalAlpha=(1-seg(u,8,9))*seg(u,6,7);x.fillStyle='#39445c';x.fillRect(px,py,pw,ph);x.restore()}
  if(u>6){x.save();x.globalAlpha=seg(u,6,7)*(1-seg(u,8,9));x.fillStyle='rgba(240,80,70,.35)';x.fillRect(px,py,pw,ph);x.restore();path(cr,1,RED,5,{a:seg(u,6.4,7.2),glow:RED})}
  if(u>9){x.save();x.globalAlpha=seg(u,9,10.4)*.85;x.fillStyle='#ece8dc';x.fillRect(px,py,pw,ph);x.restore();path(cr,1,RED,5+7*seg(u,10,12),{a:seg(u,10,11),glow:RED});for(let i=0;i<5;i++)circ(cr[i][0],cr[i][1],6+7*seg(u,10,12),RED,{a:.35*seg(u,10,11)})}
  const f=seg(u,.5,1)*(1-seg(u,3.6,4.2));if(f>0){rr(px-8,by-10,pw+16,84,30,{stroke:TEAL,lw:4,a:f*(.6+.4*Math.sin(u*6)),glow:TEAL})}
  txt('ビードの形、表面の割れ、アンダーカット',px+pw/2,py-24,19,TEAL,{w:900,a:f});
  const S=[['外観検査','目で見る。最初に行う基本の確認',0,4],['① 洗浄','',4,6],['② 浸透液','',6,8],['③ 余分な液の除去','',8,9.8],['④ 現像剤','',9.8,12],['⑤ 欠陥の部分に、模様が出る','',12,13]];
  S.forEach((s,i)=>{const a=seg(u,.5+(i?3.4+i*.3:0),1.1+(i?3.4+i*.3:0)),on=u>=s[2]&&u<s[3]||(i===5&&u>=12),y=140+i*62;rr(740,y-24,490,50,12,{fill:on?'rgba(92,195,199,.18)':'rgba(8,16,30,.9)',stroke:on?TEAL:DIM,lw:on?3:2,a});txt(s[0],762,y,i?20:22,on?TEAL:INK,{al:'left',w:900,a});if(s[1])txt(s[1],958,y,15,DIM,{al:'left',w:700,a:a*.9})});
  pill('浸透探傷（PT）：表面の細かい欠陥。磁石につかない材料にも使える',640,596,GOLD,{a:seg(u,11,11.8),size:17})},'cool');
cap(.5,3.8,'最初は外観検査。目で、ビードの形や表面の割れを見る。');cap(4.2,12.6,'浸透探傷は、洗浄、浸透液、余分な液の除去、現像剤の順で、欠陥の部分に出る模様を見る。');ev(4.2,'tick');ev(6,'tick');ev(8,'tick');ev(9.8,'tick');ev(11.8,'ok');

// 6 放射線透過と超音波
scene(14,'内部を調べる：放射線透過と超音波探傷',['INTERNAL INSPECTION',BLUE],(u,d,t)=>{bgPlant(t);
  const A=seg(u,.4,1);
  // 左：放射線
  card(40,100,590,470,BLUE,A,0);txt('放射線透過検査（RT）',335,134,24,BLUE,{w:900,a:A});
  const sx=335;circ(sx,190,13,GOLD,{a:A,glow:GOLD});txt('放射線',sx+60,190,16,GOLD,{al:'left',w:700,a:A});
  rr(sx-110,290,220,46,4,{fill:'#39445c',stroke:'#8793a8',lw:2.5,a:A});circ(sx+18,313,9,'#0a1526',{a:A});
  const on=seg(u,2,3);
  for(let i=0;i<7;i++){const bx=sx-96+i*32,hole=Math.abs(bx-(sx+18))<14;line(sx,200,bx,290,GOLD,2,{a:on*(hole?.9:.45),dash:[6,5],off:-t*40});line(bx,336,bx*1+(bx-sx)*.2,400,GOLD,hole?3:2,{a:on*(hole?.95:.35),dash:[6,5],off:-t*40})}
  rr(sx-130,400,260,36,4,{fill:'#2b3446',stroke:DIM,lw:2.5,a:A});rr(sx-130,400,260,36,4,{fill:'rgba(240,240,240,.28)',a:A*on});circ(sx+22,418,12,'rgba(20,20,30,.75)',{a:on*seg(u,3,4)});
  txt('フィルム：濃淡の差で、内部の欠陥を見る',sx,462,17,INK,{w:700,a:seg(u,3.4,4)});
  txt('工場では X 線が主。現場の狭い場所では、γ線が使われる',sx,506,16,GOLD2,{w:700,a:seg(u,5,5.8)});
  // 右：超音波
  const B=seg(u,6,6.6);card(650,100,590,470,TEAL,B,0);txt('超音波探傷検査（UT）',945,134,24,TEAL,{w:900,a:B});
  const ux=945;rr(ux-110,290,220,46,4,{fill:'#39445c',stroke:'#8793a8',lw:2.5,a:B});rr(ux-24,250,48,40,6,{fill:'#0a1526',stroke:TEAL,lw:3,a:B});txt('探触子',ux,226,15,TEAL,{w:700,a:B});
  const dx=ux+34;line(dx-12,312,dx+12,324,RED,5,{a:B,glow:RED});
  const p=((u-7)*.6)%1;if(u>7){for(let i=0;i<3;i++){const q=(p+i/3)%1;x.save();x.globalAlpha=(1-q)*.8;x.strokeStyle=TEAL;x.lineWidth=3;x.beginPath();x.arc(ux,292,10+q*60,.35*Math.PI,.65*Math.PI);x.stroke();x.restore()}
    for(let i=0;i<3;i++){const q=(p+i/3)%1;x.save();x.globalAlpha=(1-q)*.8*seg(u,9,9.6);x.strokeStyle=GOLD;x.lineWidth=3;x.beginPath();x.arc(dx,318,8+q*34,1.2*Math.PI,1.8*Math.PI);x.stroke();x.restore()}}
  txt('超音波を送り、欠陥からの反射を受けて調べる',ux,388,17,INK,{w:700,a:seg(u,8.4,9.2)});txt('溶込み不足や割れなど、内部の欠陥',ux,420,16,TEAL,{w:700,a:seg(u,9.6,10.4)});
  pill('どの検査を、どの範囲で行うかは、図面・仕様・法令の決まりで決まる',640,612,GOLD,{a:seg(u,11.4,12.2),size:16})},'deep');
cap(.5,6,'内部は、放射線透過検査で調べる。放射線をフィルムに透過させ、濃淡の差で欠陥を見る。');cap(6.4,13.4,'超音波探傷は、超音波を送り、欠陥からの反射を受けて、溶込み不足や割れを調べる。');ev(2,'whoosh');ev(7,'ping');ev(9,'ping');

// 7 きれいでも内部は別
scene(12,'見た目がきれいでも、内部は別',['TWO COMMON MISTAKES',RED],(u,d,t)=>{bgPlant(t);
  const cx=370,cy=420,sc=1.8,scan=cx-280+560*ease(seg(u,1.5,6));
  rr(100,170,540,70,10,{fill:'#39445c',stroke:'#8793a8',lw:2.5,a:seg(u,.3,1)});rr(100,186,540,38,18,{fill:WM,a:seg(u,.3,1)});for(let i=0;i<18;i++)line(116+i*29,190,128+i*29,220,'rgba(60,40,10,.35)',3,{a:seg(u,.3,1)});
  txt('外から見た面',100,150,17,DIM,{al:'left',w:700,a:seg(u,.5,1.1)});txt('断面（内部）',100,cy-108,17,DIM,{al:'left',w:700,a:seg(u,.5,1.1)});
  wd_sec(cx,cy,sc,[],1,0,t);
  x.save();x.beginPath();x.rect(0,0,scan,H);x.clip();wd_sec(cx,cy,sc,['blow','slag'],1,0,t);x.restore();
  if(u>1.5&&u<6.4)line(scan,150,scan,cy+100,TEAL,4,{glow:TEAL,a:win(u,1.5,6.4,.3)});
  txt('外から見ると、きれいなビード',cx+60,cy-108,19,INK,{w:700,a:seg(u,.5,1.1)*(1-seg(u,3,3.6))});
  txt('放射線や超音波で見ると、内部に欠陥',cx+60,cy-108,19,RED,{w:900,a:seg(u,4.8,5.4)});
  const C=[['見た目がきれい ＝ 内部も問題なし？','内部欠陥は、放射線や超音波で調べる',TEAL,6.4],['検査で見つかるから、溶接はいい加減でよい？','検査は確認の手段。品質は、溶接の工程で作る',GOLD,8.8]];
  C.forEach((c,i)=>{const a=out(seg(u,c[3],c[3]+.7));card(700,150+i*170,540,140,c[2],a,0);txt(c[0],728,190+i*170,19,c[2],{al:'left',w:900,a});x.save();x.globalAlpha=a;x.strokeStyle=RED;x.lineWidth=5;x.lineCap='round';x.beginPath();x.moveTo(1190,176+i*170);x.lineTo(1214,200+i*170);x.moveTo(1214,176+i*170);x.lineTo(1190,200+i*170);x.stroke();x.restore();txt(c[1],728,240+i*170,18,INK,{al:'left',w:700,a})});
  wd_kind('つまずきやすい点',RED,seg(u,.5,1.1))},'tense');
cap(.5,6,'見た目がきれいでも、内部に欠陥があるかもしれない。内部は、放射線や超音波で調べる。');cap(6.4,11.4,'検査は確認の手段。見つかるからよい、ではない。品質は、溶接の工程で作る。');ev(1.5,'whoosh');ev(6.4,'no');ev(8.8,'no');

// 8 耐圧試験と気密試験の種類
scene(13,'最後の確認：配管の種類で、試験が違う',['LAST CHECK',GOLD],(u,d,t)=>{bgPlant(t);
  txt('配管が組み上がったら、全体で漏れがないかを確かめる',640,110,24,INK,{w:900,a:seg(u,.4,1)});
  const R=[['給水・給湯','水圧試験',BLUE,1.4],['ガス・冷媒','気密試験',GOLD,4],['排水','満水試験・通水試験',TEAL,6.6]];
  R.forEach((r,i)=>{const y=230+i*130,a=out(seg(u,r[3],r[3]+.7));
    card(70,y-48,1140,108,r[2],a,0);txt(r[0],110,y,26,r[2],{al:'left',w:900,a});
    arrow(300,y,350,y,DIM,{a,lw:3});txt(r[1],380,y,26,INK,{al:'left',w:900,a});
    const P=[[760,y],[1130,y]];path(P,1,'#c9d3e6',26,{a});path(P,1,'#0f1b2e',18,{a});
    const f=seg(u,r[3]+.8,r[3]+2.4);
    if(i===0)path(P,f,'#5fb0ff',14,{a:a*.8});
    if(i===1){for(let k=0;k<8;k++){const q=((t*.5)+k/8)%1;circ(770+q*350,y+Math.sin(k*2+t*3)*3,3.5,GOLD2,{a:a*f})}}
    if(i===2){path(P,f,'#5fb0ff',14,{a:a*.8});for(let k=0;k<3;k++){const q=((t*.8)+k/3)%1;circ(1130+q*10,y+q*30,3.5,'#5fb0ff',{a:a*f*(1-q)})}}});
  pill('目的：漏れがないことを確認して、塗装や保温などの次の工程へ引き渡す',640,596,GOLD,{a:seg(u,10.2,11),size:17})},'road');
cap(.5,5,'配管が組み上がったら、全体で漏れがないかを確かめる。試験の方法は、配管の種類で違う。');cap(5.3,12.5,'給水・給湯は水圧試験、ガスと冷媒は気密試験、排水は満水試験や通水試験。');ev(1.4,'tick');ev(4,'tick');ev(6.6,'tick');ev(10.2,'ok');

// 9 試験の前に
scene(11,'試験の前に、決めておくこと',['LAST CHECK',GOLD],(u,d,t)=>{bgPlant(t);
  S4(u,[['計画','方法・圧力・','時間・安全計画',GOLD],['合格基準','施工要領書に','書く',TEAL],['確認','監理者の','確認を取る',BLUE],['試験','漏れがないか','確かめる',GREEN]],null);
  const R=[[160,500],[1120,500]];line(160,500,1120,500,DIM,2,{a:seg(u,.6,1.4),dash:[6,8]});packet([[160,500],[1120,500]],seg(u,2,8),'',GOLD);
  pill('記録の不備や手順の違い → 再検査、仕上げ後のやり直し',640,570,RED,{a:seg(u,8,8.8),size:18});
  pill('高い圧力は危険な作業。自己判断でしない',640,618,GOLD,{a:seg(u,9.2,10),size:17})},'warm');
cap(.5,5.6,'試験の前に、方法・圧力・時間・安全計画を決め、合格基準を書いて、監理者の確認を取る。');cap(5.9,10.5,'記録の不備や手順の違いは、再検査や、仕上げ後のやり直しにつながる。');ev(2.6,'tick');ev(4.6,'tick');ev(6.6,'tick');ev(8,'no');

// 10 しめ
scene(7,'',TAGD,(u,d,t)=>{endcard(u,t,'検査は確認。品質は、溶接で作る。','溶接の欠陥と検査：TTJ')},'bright');
cap(.8,6.5,'欠陥を知り、内部まで調べ、最後に漏れを確かめる。品質を作るのは、溶接の工程だ。');ev(2,'big');
