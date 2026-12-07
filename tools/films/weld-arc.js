// weld-arc：溶接の原理（配管溶接 第5章）。アークで溶かし、ガスで守る。方法のちがいと、全姿勢
const WA_TAG=['溶接の原理',GOLD];
const WA_HOT='#ff9a3c',WA_PL='#39445c',WA_ED='#8793a8',WA_DK='#0a1526',WA_GAS='#9be7ea',WA_ROD='#d9d3c0';
function waNote(s,a){txt(s,1240,630,14,DIM,{al:'right',w:700,a})}
function waHead(s,col,a){txt(s,640,84,30,col,{w:900,a,glow:col})}
function waBadge(s,a){pill(s,1090,84,GOLD,{a,size:16})}
function waGlow(px,py,r,a){const g=x.createRadialGradient(px,py,2,px,py,r);g.addColorStop(0,'rgba(255,255,255,.95)');g.addColorStop(.3,'rgba(160,200,255,.6)');g.addColorStop(1,'rgba(160,200,255,0)');x.save();x.globalAlpha*=a;x.fillStyle=g;x.fillRect(px-r,py-r,2*r,2*r);x.restore()}
// アーク：電極の先から母材へ、ゆらぐ稲妻
function waBolt(x0,y0,x1,y1,t,a,lw=3){const n=7,k=Math.floor(t*24),P=[[x0,y0]];for(let i=1;i<n;i++){const f=i/n;P.push([x0+(x1-x0)*f+(rnd(k*7+i)-.5)*20,y0+(y1-y0)*f+(rnd(k*5+i+30)-.5)*6])}P.push([x1,y1]);
  x.save();x.globalAlpha*=a;x.strokeStyle='#cfe4ff';x.lineWidth=lw;x.shadowColor='#7FA8F5';x.shadowBlur=18;x.lineJoin='round';x.beginPath();P.forEach((q,i)=>i?x.lineTo(q[0],q[1]):x.moveTo(q[0],q[1]));x.stroke();x.restore()}
function waPool(px,py,w,a,col){x.save();x.globalAlpha*=a;const g=x.createRadialGradient(px,py,2,px,py,w);g.addColorStop(0,col||'#fff6d0');g.addColorStop(.5,WA_HOT);g.addColorStop(1,'rgba(255,122,60,.15)');x.fillStyle=g;x.beginPath();x.ellipse(px,py,w,w*.42,0,0,7);x.fill();x.restore()}
function waPlate(x0,x1,y,h,a){rr(x0,y,x1-x0,h,6,{fill:WA_PL,stroke:WA_ED,lw:2.5,a})}
function waRod(px,y0,y1,w,col,a=1){rr(px-w/2,y0,w,y1-y0,w/3,{fill:col,a})}

// 1 題
scene(6,'',WA_TAG,(u,d,t)=>{bgPlant(t);const a=seg(u,.5,1.5);title('溶接の原理','アークで溶かし、ガスで守る',a,{y:150,size:84});
  x.save();x.translate(0,60);waPlate(380,900,470,50,a);waRod(640,250,400,10,WA_ROD,a);rr(618,214,44,40,6,{fill:WA_DK,stroke:INK,lw:2.5,a});
  const g=seg(u,1.6,2.4);waBolt(640,400,640,470,t,g);waGlow(640,440,70,g);waPool(640,470,36,g);
  x.save();x.globalAlpha=g*.6;x.strokeStyle=WA_GAS;x.lineWidth=2.5;x.setLineDash([8,6]);x.beginPath();x.ellipse(640,430,100,64,0,0,7);x.stroke();x.restore();x.restore();
  pill('この動画は、仕組みの説明です。作業の手引きではありません',640,610,TEAL,{a:seg(u,2.6,3.2),size:17})},'warm');
cap(.8,5.6,'この動画は、仕組みの説明です。作業の手引きではありません。');ev(.6,'ding');ev(1.8,'buzz');

// 2 アークとは
scene(15,'アークは、熱と光の放電',['アーク',WA_HOT],(u,d,t)=>{bgPlant(t);waHead('アークで金属を溶かす',WA_HOT,seg(u,.3,.9));
  const a=seg(u,.5,1.2),on=seg(u,1.4,2);
  waPlate(80,480,470,60,a);waRod(280,214,410,10,WA_ROD,a);rr(255,170,50,44,6,{fill:WA_DK,stroke:INK,lw:2.5,a});
  waBolt(280,410,280,468,t,on);waGlow(280,440,80,on);waPool(280,470,40,on);
  txt('電極',330,260,20,INK,{al:'left',w:700,a:seg(u,2.2,2.8)});txt('アーク',335,440,20,'#cfe4ff',{al:'left',w:900,a:seg(u,2.6,3.2)});txt('母材（つなぐ金属）',280,562,19,INK,{w:700,a:seg(u,3,3.6)});
  pill('アーク ＝ 気体の中を、電気が流れ続ける放電。高い熱と強い光',640,126,'#a0c8ff',{a:seg(u,1.6,2.2),size:17});
  const B=[['アークの中心部（TIG 溶接の場合）',16000,'約 16,000℃',RED,4.4],['アークの外周部（TIG 溶接の場合）',10000,'約 10,000℃',WA_HOT,5.4],['鉄の融点',1500,'約 1,500℃',TEAL,9.6]];
  B.forEach((b,i)=>{const s=seg(u,b[4],b[4]+.8),y=220+i*96,w=b[1]*.03*out(s);txt(b[0],600,y,19,INK,{al:'left',w:700,a:s});rr(600,y+18,Math.max(w,2),34,6,{fill:b[3],a:s});txt(b[2],600+b[1]*.03+14,y+36,22,b[3],{al:'left',w:900,a:s*seg(s,.7,1)})});
  txt('温度は、メーカーの解説による目安',600,520,15,DIM,{al:'left',w:700,a:seg(u,5.4,6)});
  pill('アーク溶接 ＝ アークの熱で、母材と溶接材料を溶かして接合する',760,580,GOLD,{a:seg(u,12.2,12.8),size:18})},'tense');
cap(.5,4.5,'アークは、気体の中を電気が流れ続ける放電だ。高い熱と、強い光を出す。');cap(4.7,9.6,'TIG溶接のアークは、中心が約16,000℃、外周が約10,000℃とされる。');cap(9.8,12,'鉄の融点は、約1,500℃だ。');cap(12.2,14.8,'この熱で、母材と溶接材料を溶かして接合する。');ev(1.4,'buzz');ev(4.4,'tick');ev(5.4,'tick');ev(9.6,'tick');ev(12.2,'ok');

// 3 溶極式と非溶極式
scene(12,'溶極式と、非溶極式',['電極の扱い',TEAL],(u,d,t)=>{bgPlant(t);waHead('アーク溶接は、電極の扱いで 2 つに分かれる',TEAL,seg(u,.3,.9));
  const C=[[60,TEAL,'溶極式',['電極が溶けて、そのまま','溶けた金属（溶着金属）になる'],'被覆アーク溶接・MAG 溶接'],[660,GOLD,'非溶極式',['電極はほとんど減らない。','棒やワイヤを、別に加える'],'TIG 溶接']];
  C.forEach((c,i)=>{const a=out(seg(u,.5+i*.6,1.2+i*.6)),cx=c[0]+280;card(c[0],120,560,440,c[1],a,0);txt(c[2],cx,152,28,c[1],{w:900,a});
    waPlate(c[0]+60,c[0]+500,420,36,a);const on=seg(u,2,2.6);
    if(i===0){const k=seg(u,2.4,10),top=250+90*k;waRod(cx,top,364,12,WA_ROD,a);rr(cx-26,top-44,52,44,6,{fill:WA_DK,stroke:INK,lw:2.5,a});waBolt(cx,364,cx,418,t,on);waGlow(cx,392,60,on);waPool(cx,420,26+22*k,on);
      for(let j=0;j<3;j++){const p=((t*1.1)+j/3)%1;circ(cx+(rnd(j)-.5)*14,368+p*50,3.5,WA_HOT,{a:on*(1-p)})}}
    else{waRod(cx,220,364,10,WA_ROD,a);rr(cx-26,176,52,44,6,{fill:WA_DK,stroke:INK,lw:2.5,a});waBolt(cx,364,cx,418,t,on);waGlow(cx,392,60,on);waPool(cx,420,34,on);
      const dab=Math.max(0,Math.sin(u*3.2)),rx=cx+120-dab*90,ry=360+dab*54;line(rx+90,ry-60,rx,ry,WA_ROD,5,{a:on});circ(rx,ry,4,WA_HOT,{a:on,glow:WA_HOT})}
    txt(c[3][0],cx,478,21,INK,{w:900,a:a*seg(u,3.4+i*3,4+i*3)});txt(c[3][1],cx,508,21,INK,{w:900,a:a*seg(u,3.4+i*3,4+i*3)});txt(c[4],cx,540,19,c[1],{w:900,a:a*seg(u,4.4+i*3,5+i*3)})})},'cool');
cap(.5,5.8,'アーク溶接は、電極の扱いで2つに分かれる。溶極式は、電極が溶けて、そのまま溶けた金属になる。');cap(6.1,11.5,'非溶極式は、電極がほとんど減らず、必要なときは、棒やワイヤを別に加える。');ev(2,'buzz');ev(3.4,'tick');ev(6.4,'tick');

// 4 3 つの方法を比べる（守り方と風）
function waMini(cx,kind,u,t,wind){const gy=292;waPlate(cx-120,cx+120,gy,26,1);
  if(kind===0){waRod(cx,176,246,12,'#8a5a3a');waRod(cx,176,246,6,WA_ROD)}else if(kind===1){waRod(cx,170,246,6,WA_ROD);rr(cx-14,150,28,30,5,{fill:WA_DK,stroke:INK,lw:2})}else{rr(cx-16,150,32,44,5,{fill:WA_DK,stroke:INK,lw:2});line(cx,194,cx,246,WA_ROD,3)}
  const sh=wind*(kind===0?0:64),da=kind===0?1:1-.75*wind;
  waBolt(cx,246,cx,gy,t,1,2.5);waGlow(cx,270,40,1);waPool(cx,gy,18,1,wind>.5&&kind>0?'#ff9a9a':null);
  x.save();x.globalAlpha=.8*da;x.strokeStyle=kind===0?WA_HOT:WA_GAS;x.lineWidth=2.5;x.setLineDash([7,5]);x.beginPath();x.ellipse(cx+sh,262,64,46,0,0,7);x.stroke();x.restore();
  if(kind>0)for(let i=0;i<8;i++){const p=((t*.9)+i/8)%1;circ(cx+sh+(rnd(i)-.5)*100*p+(1-p)*0,258+p*30,2.8,WA_GAS,{a:da*(1-p)*.8})}
  if(kind===0){rr(cx-70,gy-6,140,8,3,{fill:'rgba(138,90,58,.7)',a:1})}
  if(wind>.6)txt(kind===0?'守りは、残る':'ガスが飛ぶ',cx,340,17,kind===0?GREEN:RED,{w:900,a:wind})}
scene(13,'3 つの方法を比べる',['3 つの方法',GOLD],(u,d,t)=>{bgPlant(t);
  const C=[[40,'被覆アーク溶接',WA_HOT,['被覆材が、ガスと','スラグで守る'],'風に強い',GREEN,'屋外の現地溶接で使われる'],[450,'TIG 溶接',WA_GAS,['不活性ガス（主にアルゴン）','で守る'],'風対策が要る',RED,'ステンレス管や、根元の溶接'],[860,'半自動（MAG）溶接',BLUE,['ガス（アルゴンと炭酸ガスの','混合など）で守る'],'風に弱い。屋外は風対策',RED,'能率が高い。大口径管など']];
  const w=seg(u,7.4,9.4)*(1-seg(u,11.4,12.4));
  C.forEach((c,i)=>{const a=out(seg(u,.4+i*.6,1+i*.6)),cx=c[0]+190;card(c[0],110,380,450,c[2],a,0);txt(c[1],cx,142,24,c[2],{w:900,a});
    x.save();x.globalAlpha=a;waMini(cx,i,u,t,w);x.restore();
    const s1=seg(u,2.4+i*.4,3+i*.4),s2=seg(u,5.6,6.2),s3=seg(u,10,10.6);
    txt('守り方',c[0]+24,374,14,DIM,{al:'left',w:700,a:s1});txt(c[3][0],c[0]+24,396,17,INK,{al:'left',w:700,a:s1});txt(c[3][1],c[0]+24,420,17,INK,{al:'left',w:700,a:s1});
    txt('風',c[0]+24,452,14,DIM,{al:'left',w:700,a:s2});txt(c[4],c[0]+24,474,17,c[5],{al:'left',w:900,a:s2});
    txt('配管での使われ方',c[0]+24,506,14,DIM,{al:'left',w:700,a:s3});txt(c[6],c[0]+24,528,17,INK,{al:'left',w:700,a:s3})});
  if(w>0)for(let k=0;k<3;k++){const p=((t*.8)+k/3)%1;arrow(60+p*1100,226+k*34,100+p*1100,226+k*34,'#cfe4ff',{a:w*.55*Math.sin(p*3.14),lw:3})}
  pill('1 つの方法が、どの場面でも最良ではない。材料・場所・品質・能率で使い分ける',640,590,GOLD,{a:seg(u,11.4,12),size:18})},'road');
cap(.5,6.2,'配管で出てくる3つの方法。被覆アーク、TIG、半自動のマグ溶接。アークの守り方が違う。');cap(6.5,12.6,'ガスで守る方法は風に弱く、屋外では風対策が要る。被覆アーク溶接は風に強く、屋外の現地溶接で使われる。');ev(.6,'tick');ev(1.2,'tick');ev(1.8,'tick');ev(7.6,'whoosh');ev(11.4,'ok');

// 5 配管で TIG がよく使われる理由
scene(12,'配管で、TIG がよく使われる理由',['TIG の特徴',WA_GAS],(u,d,t)=>{bgPlant(t);waHead('配管で、TIG がよく使われる理由',WA_GAS,seg(u,.3,.9));waBadge('この講座の整理',seg(u,.6,1.2));
  const k1=ease(seg(u,1.6,3.6))*(1-ease(seg(u,5,7)))+ease(seg(u,5,7))*.25,k2=ease(seg(u,3.8,5.8))*(1-ease(seg(u,7.4,9.4)))+ease(seg(u,7.4,9.4))*.8;
  const a=seg(u,.4,1);
  txt('電流',70,190,22,INK,{al:'left',w:900,a});rr(70,214,480,12,6,{fill:'#253044',a});rr(70,214,480*(.15+.7*k1),12,6,{fill:WA_HOT,a});circ(70+480*(.15+.7*k1),220,15,INK,{a,glow:WA_HOT});
  txt('溶加材の量',70,290,22,INK,{al:'left',w:900,a});rr(70,314,480,12,6,{fill:'#253044',a});rr(70,314,480*(.15+.7*k2),12,6,{fill:TEAL,a});circ(70+480*(.15+.7*k2),320,15,INK,{a,glow:TEAL});
  const pw=24+60*k1,bh=6+26*k2;waPlate(70,550,470,40,a);waPool(310,470,pw,a);rr(310-pw*.6,470-bh,pw*1.2,bh,bh/2,{fill:'#c9d3e6',a:a*.8});
  txt('溶けた部分（溶融池）',310,424,18,WA_HOT,{w:900,a:seg(u,6,6.6)});
  txt('別々に動かせる',310,372,20,GOLD,{w:900,a:seg(u,4,4.6)});
  const L=[['電流と溶加材を、別々に調整できる','高品質な溶接ができるとされる',GOLD,2],['入熱の調整が容易','溶けた部分が見やすく、きれいなビードを作りやすい',TEAL,5.8],['ステンレス鋼管の溶接に使われる','ステンレスは入熱に注意が要る。入熱を調整しやすい TIG が向く',BLUE,8.6]];
  L.forEach((l,i)=>{const s=out(seg(u,l[3],l[3]+.6));card(620,150+i*140,600,116,l[2],s,0);txt(l[0],644,190+i*140,22,l[2],{al:'left',w:900,a:s});txt(l[1],644,228+i*140,16,INK,{al:'left',w:700,a:s})})},'cool');
cap(.5,6,'配管で、TIGがよく使われる。電流と溶加材を、別々に調整できるので、高品質な溶接ができるとされる。');cap(6.3,11.7,'入熱の調整が容易で、溶けた部分が見やすい。ステンレスは入熱に注意が要り、TIGが向く。');ev(2,'tick');ev(5.8,'tick');ev(8.6,'tick');

// 6 裏波
function waGroove(ox,oy,k,o={}){const g=22,th=.5,t=100,r=16,top=-50,bot=50,dx=Math.tan(th)*(t-r),a=o.a??1;x.save();x.translate(ox,oy);x.scale(k,k);x.globalAlpha*=a;
  const V=[[-g/2-dx,top],[g/2+dx,top],[g/2,top+t-r],[g/2,bot],[-g/2,bot],[-g/2,top+t-r]];
  if(o.up>0){x.save();x.beginPath();x.rect(-400,top+t-r-o.up*(t-r),800,o.up*(t-r)+1);x.clip();x.beginPath();V.forEach((q,i)=>i?x.lineTo(q[0],q[1]):x.moveTo(q[0],q[1]));x.closePath();x.fillStyle=GOLD;x.globalAlpha*=.85;x.fill();x.restore()}
  if(o.root>0){x.save();x.beginPath();x.rect(-400,bot-o.root*(r+8),800,o.root*(r+8)+1);x.clip();x.fillStyle=WA_HOT;x.fillRect(-g/2,top+t-r,g,r+8);x.restore()}
  for(const s of[-1,1]){x.beginPath();x.moveTo(s*(g/2+240),top);x.lineTo(s*(g/2+dx),top);x.lineTo(s*g/2,top+t-r);x.lineTo(s*g/2,bot);x.lineTo(s*(g/2+240),bot);x.closePath();x.fillStyle=WA_PL;x.fill();x.strokeStyle=WA_ED;x.lineWidth=3;x.lineJoin='round';x.stroke()}
  if(o.bead>0){x.beginPath();x.ellipse(0,bot,g/2+12,16*o.bead,0,0,Math.PI);x.fillStyle=WA_HOT;x.fill();x.strokeStyle='#ffd9a8';x.lineWidth=2;x.stroke()}
  x.restore()}
scene(14,'裏波と、層の積み上げ',['裏波',WA_HOT],(u,d,t)=>{bgPlant(t);waHead('裏波：管の根元の層',WA_HOT,seg(u,.3,.9));
  const a=seg(u,.5,1.2),rt=seg(u,2.4,4.4),bd=ease(seg(u,3.6,5.4)),up=seg(u,9,12);
  waGroove(640,300,1.5,{a,root:rt,bead:bd,up});
  txt('管の外側',1040,262,17,DIM,{al:'left',w:700,a:seg(u,1,1.6)});txt('管の内側（裏側）',1040,412,17,DIM,{al:'left',w:700,a:seg(u,1,1.6)});
  const b=seg(u,5.4,6.2);arrow(640,450,640,404,WA_HOT,{a:b,lw:4});pill('裏波 ＝ 裏側（管の内側）にできるビード',640,480,WA_HOT,{a:b,size:20});
  pill('根元の層は、裏側まで溶かし込む',640,184,GOLD,{a:seg(u,2,2.6),size:19});
  if(u>6.8){const s=seg(u,6.8,7.4);txt('TIG は、深い溶け込みを得やすく、溶け落ちが起きにくい（水圧鉄管の研究の例）',640,538,17,INK,{w:700,a:s*(1-seg(u,8.6,9))})}
  if(u>9){const s=seg(u,9,9.8);pill('積み上げの層は、別の方法が向く場合もある',640,184,GOLD,{a:s,size:19});pill('どの層をどの方法で溶接するかは、溶接施工要領書で決まる',640,538,TEAL,{a:seg(u,11,11.6),size:17})}},'cool');
cap(.5,5.2,'裏波は、管の根元の層で、裏側まで溶かし込んでできる、裏側のビードだ。');cap(5.5,9.2,'TIGは、深い溶け込みを得やすく、溶け落ちが起きにくいとされる。');cap(9.5,13.9,'厚い管の積み上げは、別の方法が向く場合もある。層ごとの方法は、施工要領書で決まる。');ev(2.4,'buzz');ev(4.4,'ok');ev(9,'tick');

// 7 全姿勢
const WA_POS=[['下向（F）',WA_GAS,-Math.PI/2],['立向（V）',GOLD,0],['上向（O）',RED,Math.PI/2],['立向（V）',GOLD,Math.PI]];
scene(12,'固定した管の、全姿勢',['全姿勢',GOLD],(u,d,t)=>{bgPlant(t);waHead('動かせない管を、ぐるりと 1 周',GOLD,seg(u,.3,.9));waBadge('この講座の整理',seg(u,.6,1.2));
  const cx=330,cy=350,R=150,a=seg(u,.5,1.2);
  circ(cx,cy,R+30,WA_PL,{a});circ(cx,cy,R+30,WA_ED,{stroke:1,lw:3,a});circ(cx,cy,R-30,WA_DK,{a});circ(cx,cy,R-30,WA_ED,{stroke:1,lw:3,a});
  const arcs=[[-Math.PI*.75,-Math.PI*.25,WA_GAS],[-Math.PI*.25,Math.PI*.25,GOLD],[Math.PI*.25,Math.PI*.75,RED],[Math.PI*.75,Math.PI*1.25,GOLD]];
  const p=seg(u,2,9); // 下（上向）から、右側を上へ、上（下向）を通り、左側を下へ
  x.save();x.lineCap='butt';arcs.forEach(q=>{x.strokeStyle=q[2];x.globalAlpha=a*.28;x.lineWidth=14;x.beginPath();x.arc(cx,cy,R,q[0],q[1]);x.stroke()});x.restore();
  if(p>0){x.save();x.lineWidth=14;x.lineCap='butt';    let rest=p*Math.PI*2;const start=Math.PI/2;
    const path_=[[start,start-Math.PI/4,RED],[start-Math.PI/4,start-Math.PI*.75,GOLD],[start-Math.PI*.75,start-Math.PI*1.25,WA_GAS],[start-Math.PI*1.25,start-Math.PI*1.75,GOLD],[start-Math.PI*1.75,start-Math.PI*2,RED]];
    for(const q of path_){const len=q[0]-q[1];if(rest<=0)break;const use=Math.min(rest,len);x.strokeStyle=q[2];x.globalAlpha=a;x.beginPath();x.arc(cx,cy,R,q[0],q[0]-use,true);x.stroke();rest-=use}
    x.restore();const an=Math.PI/2-p*Math.PI*2,mx=cx+Math.cos(an)*R,my=cy+Math.sin(an)*R;circ(mx,my,12,'#fff',{glow:WA_HOT,blur:22});waGlow(mx,my,40,.9)}
  txt('下向（F）',cx,cy-R-62,22,WA_GAS,{w:900,a:seg(u,3,3.6)});txt('立向（V）',cx+R+86,cy,22,GOLD,{w:900,a:seg(u,2.4,3)});txt('上向（O）',cx,cy+R+62,22,RED,{w:900,a:seg(u,2,2.6)});txt('立向（V）',cx-R-86,cy,22,GOLD,{w:900,a:seg(u,6.4,7)});
  txt('管の断面',cx,cy,20,DIM,{w:700,a:seg(u,1,1.6)});
  const L=[['水平固定管：1 周のうちに、姿勢が連続して変わる',GOLD,3],['上側の下向 → 横の立向 → 下側の上向',TEAL,5.4],['鉛直固定管（軸が鉛直）：1 周が横向（H）',BLUE,8.6]];
  L.forEach((l,i)=>{const s=out(seg(u,l[2],l[2]+.6));card(660,170+i*110,560,84,l[1],s,0);txt(l[0],684,212+i*110,19,INK,{al:'left',w:700,a:s})});
  pill('管を回せない。この「全姿勢」が、難しさの理由の 1 つ',900,540,GOLD,{a:seg(u,9.6,10.2),size:18});
  txt('記号：下向 F ・立向 V ・横向 H ・上向 O（管を固定した姿勢は P）',900,584,15,DIM,{w:700,a:seg(u,10.2,10.8)});
  waNote('区分の境目は、説明用のイメージ',seg(u,2,2.6))},'tense');
cap(.5,5.5,'溶接の姿勢は、下向、立向、横向、上向。管を固定した姿勢は、Pと表す。');cap(5.8,11.5,'回せない管では、1周のうちに、下向、立向、上向と姿勢が変わる。これが全姿勢だ。');ev(2,'tick');ev(5.4,'tick');ev(9.6,'ok');

// 8 オービタル溶接
scene(11,'オービタル溶接',['オービタル溶接',BLUE],(u,d,t)=>{bgPlant(t);waHead('オービタル溶接：自動の方法',BLUE,seg(u,.3,.9));
  const cx=330,cy=350,a=seg(u,.5,1.2),th=(u-1.6)*2.2*seg(u,1.6,2),dep=Math.sin(th),RX=72,RY=118,hx=cx+RX*dep,hy=cy-RY*Math.cos(th);
  const head=(al=1)=>{x.save();x.globalAlpha*=al;rr(hx-17,hy-17,34,34,6,{fill:WA_DK,stroke:BLUE,lw:3,glow:BLUE,blur:14});x.restore();
    if(al>.5){const k=Math.hypot(cx-hx,cy-hy),ux=(cx-hx)/k,uy=(cy-hy)/k;waBolt(hx+ux*18,hy+uy*18,hx+ux*(18+(k>100?30:Math.max(8,k-50))),hy+uy*(18+(k>100?30:Math.max(8,k-50))),t,seg(u,2,2.6),2.5)}
};
  x.save();x.globalAlpha=a;x.strokeStyle='rgba(127,168,245,.55)';x.lineWidth=7;x.beginPath();x.ellipse(cx,cy,RX,RY,0,Math.PI,Math.PI*2);x.stroke();x.restore();
  if(dep<0&&u>1.6)head();
  rr(70,cy-58,520,116,10,{fill:WA_PL,stroke:WA_ED,lw:3,a});rr(73,cy-42,514,84,6,{fill:WA_DK,a});
  line(cx,cy-58,cx,cy+58,WA_HOT,5,{a:a*seg(u,3,4)});
  x.save();x.globalAlpha=a;x.strokeStyle='rgba(127,168,245,.9)';x.lineWidth=7;x.beginPath();x.ellipse(cx,cy,RX,RY,0,0,Math.PI);x.stroke();x.restore();
  if(dep>=0&&u>1.6)head();else if(u>1.6)head(.3);
  txt('管',150,cy,24,INK,{w:700,a:seg(u,.8,1.4)});txt('溶接ヘッドが、管のまわりを回る',cx,cy+RY+54,20,BLUE,{w:900,a:seg(u,2.6,3.2)});
  const L=[[['レールや軌道に沿って回りながら','溶接する、自動の方法'],BLUE,2.4],[['プログラムで制御する。ステンレスの薄肉管や、','発電・化学プラントの配管に使われる'],TEAL,4.6],[['ヘッドの種類で、対応できる管の太さが違う。','開先の準備が必要な場合もある'],GOLD,6.8],[['現場での使いにくさは、第 10 章で扱う'],DIM,9]];
  L.forEach((l,i)=>{const s=out(seg(u,l[2],l[2]+.6));card(660,130+i*104,560,86,l[1],s,0);l[0].forEach((q,j)=>txt(q,684,(l[0].length>1?160+j*28:173)+i*104,18,INK,{al:'left',w:700,a:s}))})},'cool');
cap(.5,5.5,'オービタル溶接は、溶接ヘッドが管のまわりを軌道に沿って回りながら溶接する、自動の方法だ。');cap(5.8,10.6,'ステンレスの薄肉管や、プラントの配管に使われる。現場での使いにくさは、第10章で。');ev(1.8,'whoosh');ev(2.6,'buzz');ev(4.6,'tick');ev(6.8,'tick');

// 9 溶接入熱
scene(12,'溶接入熱を計算する',['溶接入熱（架空の例）',GOLD],(u,d,t)=>{bgPlant(t);
  txt('入熱量（J/cm）＝ 60 × アーク電圧（V）× 溶接電流（A）÷ 溶接速度（cm/min）',640,100,23,GOLD,{w:900,a:seg(u,.3,.9),glow:GOLD});
  const C=[[300,'基準の例',120,12,10,8640,TEAL,1.2],[640,'電流を 2 倍',240,12,10,17280,GOLD,3.6],[980,'速度を半分',120,12,5,17280,RED,6]];
  const base=440,sc=200/17280;
  C.forEach((c,i)=>{const s=seg(u,c[7],c[7]+.8),h=c[5]*sc*out(s);rr(c[0]-70,base-h,140,Math.max(h,1),8,{fill:c[6],a:s*.9,glow:c[6],blur:12});
    txt(c[5].toLocaleString('en-US')+' J/cm',c[0],base-h-20,24,c[6],{w:900,a:s*seg(s,.6,1)});
    txt(c[1],c[0],base+30,22,INK,{w:900,a:s});
    const V=[['電流',c[2]+' A',i===1],['電圧',c[3]+' V',false],['速度',c[4]+' cm/min',i===2]];V.forEach((v,j)=>{txt(v[0]+'　'+v[1],c[0],base+66+j*28,18,v[2]?GOLD:INK,{w:v[2]?900:700,a:s})})});
  line(120,base,1160,base,DIM,2,{a:seg(u,.6,1.2)});
  pill('電流を上げるか、速度を下げると、入熱は増える',640,146,GOLD,{a:seg(u,7.4,8),size:18});
  pill('大きすぎると、材料の性質が変わることがある。ステンレスなどでは管理される',640,596,RED,{a:seg(u,9.2,9.8),size:17});
  txt('学習用の目安。実際の条件は、溶接施工要領書で決まる',40,630,14,DIM,{al:'left',w:700,a:seg(u,.8,1.4)});waNote('数字は説明用のイメージ（架空の例）',seg(u,.8,1.4))},'deep');
cap(.5,6,'溶接入熱は、母材に入る熱の量の目安。入熱量は、60×アーク電圧×溶接電流÷溶接速度で出せる。');cap(6.3,11.5,'電流を上げるか、速度を下げると、入熱は増える。大きすぎると、材料の性質が変わる。');ev(1.2,'tick');ev(3.6,'up');ev(6,'up');ev(9.2,'no');

scene(7,'',WA_TAG,(u,d,t)=>{endcard(u,t,'アークで溶かし、ガスで守る。','溶接の原理：方法のちがいと、全姿勢')},'bright');
cap(.8,6.5,'アークで溶かし、ガスで守る。方法は、材料、場所、品質、能率で使い分ける。');ev(2,'big');
