const TAGHP=['PANEL BOARD',GOLD];
const HP_METAL='#9aa7bd';
// ---- custom drawing ----
function hpFlow(pts,t,col,a=1,n=5,sp=.3,r=4.5,rev=false){if(a<=0)return;for(let i=0;i<n;i++){let p=(t*sp+i/n)%1;if(rev)p=1-p;const q=along(pts,p);circ(q[0],q[1],r,col,{glow:col,blur:10,a})}}
function hpPoly(pts,col,lw,a=1,glow=null){x.save();x.globalAlpha*=a;x.strokeStyle=col;x.lineWidth=lw;x.lineCap='round';x.lineJoin='round';if(glow){x.shadowColor=glow;x.shadowBlur=12}x.beginPath();pts.forEach((p,i)=>i?x.lineTo(p[0],p[1]):x.moveTo(p[0],p[1]));x.stroke();x.restore()}
function hpSw(u,init,evs){let cur=init,prev=init,tt=-9;for(const e of evs){if(u>=e[0]){prev=cur;cur=e[1];tt=e[0]}}return prev+(cur-prev)*seg(u,tt,tt+.25)}
// breaker: on 1 = handle up, 0 = handle down
function hpBrk(px,py,w,h,on,col,a=1,glow=0,hcol){rr(px-w/2,py-h/2,w,h,6,{fill:'rgba(13,22,38,.97)',stroke:col,lw:3,a,glow:glow?col:null,blur:12});rr(px-w*.3,py-h*.38,w*.6,h*.76,3,{fill:'#0a1424',a});const hy=py-h*.36+(1-on)*h*.36;rr(px-w*.24,hy,w*.48,h*.38,3,{fill:hcol||(on>.5?col:'#566177'),a})}
function hpLamp(px,py,on,r=20,a=1){if(on>0){const g=x.createRadialGradient(px,py,3,px,py,r*2.6);g.addColorStop(0,`rgba(239,221,154,${.45*on*a})`);g.addColorStop(1,'rgba(239,221,154,0)');x.fillStyle=g;x.fillRect(px-r*2.6,py-r*2.6,r*5.2,r*5.2)}circ(px,py,r,on>0?mix('#3a4150','#FFE9B0',on):'#3a4150',{a,glow:on>0?'#FFD77A':null,blur:22});circ(px,py,r,'rgba(147,160,181,.8)',{stroke:1,lw:2.5,a})}
function hpSq(px,py,col,a=1,s=34){rr(px-s/2,py-s/2,s,s,6,{fill:'rgba(8,16,30,.96)',stroke:col,lw:3,a,glow:col,blur:8});line(px-s*.28,py+s*.28,px+s*.28,py-s*.28,col,3,{a})}
function hpNote(a=1){txt('数字は説明用のイメージ',1244,622,14,DIM,{al:'right',w:700,a})}
// ---- breaker mechanism ----
function hpStrip(dyS,heat){const pts=[];for(let i=0;i<=20;i++){const s=i/20;pts.push([250+550*s,300+dyS*s*s])}return pts}
function hpMechDraw(o){ // o: strip(dyS), heat, drop (hook drop), arm (0..1 fallen), a
  const a=o.a??1,drop=o.drop||0,tip=55*(o.arm||0),px=1060,py=300,L=220;const ang=Math.asin(tip/L),tx=px-L*Math.cos(ang),ty=py+tip;
  rr(120,160,1090,420,18,{fill:'rgba(10,18,32,.55)',stroke:'#3b4558',lw:3,a});
  // fixed contact + output lead
  line(840,285,840,240,'#6b7689',5,{a});line(840,240,1200,240,'#6b7689',5,{a});line(1060,300,1200,300,'#3b4558',3,{a,dash:[4,8]});
  rr(826,284,28,8,2,{fill:'#d6dde9',a});
  // arm
  line(px,py,tx,ty,HP_METAL,12,{a});circ(px,py,10,'#d6dde9',{a});
  // hook
  rr(770,322+drop,60,14,3,{fill:'#d6dde9',a});rr(824,308+drop,18,60,3,{fill:'#d6dde9',a});
  return {tx,ty}}
function hpStripDraw(dyS,heat,a=1){const pts=hpStrip(dyS);const hot=mix('#c9a35a','#F0756A',heat),hot2=mix('#7f8fa8','#E8624F',heat);
  rr(230,282,30,56,4,{fill:'#566177',a});
  hpPoly(pts.map(p=>[p[0],p[1]-4]),hot,8,a,heat>.3?'#F0756A':null);hpPoly(pts.map(p=>[p[0],p[1]+4]),hot2,8,a);
  if(heat>.1)for(let i=0;i<6;i++){const q=pts[3+i*3];circ(q[0],q[1],34,'#FF6A4A',{a:heat*.14*a})}
  return pts}
function hpBraid(E,a=1){const pts=[];for(let i=0;i<=16;i++){const s=i/16;pts.push([(1-s)*(1-s)*E[0]+2*s*(1-s)*930+s*s*1060,(1-s)*(1-s)*E[1]+2*s*(1-s)*(E[1]-60)+s*s*300])}hpPoly(pts,'#b8a070',3,a);return pts}

// ---- 1 title ----
scene(6,'',TAGHP,(u,d,t)=>{bgPlant(t);const a=seg(u,.4,1.2);
  rr(430,320,420,280,14,{fill:'#0d1626',stroke:'#4d6a99',lw:3,a});
  line(0,380,430,380,GOLD,4,{a,glow:GOLD});hpFlow([[0,380],[430,380]],t,GOLD,a,5,.25);
  line(560,380,820,380,'#8a7a3a',8,{a});hpFlow([[560,380],[820,380]],t,GOLD,a,5,.3,4);
  [[478,60],[548,60],[630,50],[690,50],[750,50],[810,50]].forEach((b,i)=>hpBrk(b[0],470,b[1],110,1,i<2?GOLD:BLUE,a));
  title('分電盤','3種類のブレーカーは、何を見張っているのか',a,{y:170,size:84,k:'THE PANEL BOARD'})},'warm');
cap(.8,5.8,'家の壁にある、分電盤。小さな箱の中で、3種類のブレーカーが家を見張っている。');ev(.6,'ding');ev(3,'click');

// ---- 2 whole panel ----
scene(12,'分電盤の全体',TAGHP,(u,d,t)=>{bgPlant(t);const a=seg(u,.2,.8);
  rr(130,130,1060,420,16,{fill:'rgba(10,18,32,.9)',stroke:'#4d6a99',lw:3,a});
  const ai=seg(u,.6,1.3);line(40,250,185,250,GOLD,4,{a:ai,glow:GOLD});hpFlow([[40,250],[185,250]],t,GOLD,ai,3,.3);pill('メーターから',90,205,TEAL,{a:ai,size:17});
  const a1=seg(u,1.5,2.2);hpBrk(230,250,80,110,1,GOLD,a1,1);line(270,250,380,250,GOLD,4,{a:a1});hpFlow([[270,250],[380,250]],t,GOLD,a1,2,.3,4);
  pill('アンペアブレーカー',230,335,GOLD,{a:a1,size:18});txt('契約の大きさを見張る',230,370,16,INK,{w:700,a:a1});
  const a2=seg(u,3.2,3.9);hpBrk(420,250,80,110,1,RED,a2,1);line(460,250,540,250,GOLD,4,{a:a2});
  pill('漏電遮断器',420,335,RED,{a:a2,size:18});txt('家全体の漏電を見張る',420,370,16,INK,{w:700,a:a2});
  const a3=seg(u,5,5.7);line(500,250,1150,250,'#b59a3d',10,{a:a3});hpFlow([[500,250],[1150,250]],t,GOLD,a3,9,.25,4);
  [600,730,860,990,1120].forEach((bx,i)=>{const b=seg(u,5.4+i*.35,6.1+i*.35);line(bx,250,bx,350,'#6b7689',3,{a:b});hpFlow([[bx,250],[bx,350]],t+i*.2,GOLD,b,2,.5,3.5);hpBrk(bx,405,64,110,1,BLUE,b);line(bx,460,bx,610,'#6b7689',3,{a:b});hpFlow([[bx,460],[bx,606]],t+i*.2,GOLD,b,2,.5,3.5);hpLamp(bx,626,seg(u,7.4+i*.2,8+i*.2),13,b)});
  pill('配線用遮断器：回路ごとに、壁の中の線を守る',860,185,BLUE,{a:seg(u,5.4,6.2),size:18});
  if(u>9.4)banner('左から入って、右で回路ごとに分かれる',GOLD,seg(u,9.4,10.1),90,26)},'warm');
cap(.5,6.4,'左から順に、アンペアブレーカー、漏電遮断器、配線用遮断器がならぶ。');cap(6.8,11.6,'電気は左から入り、右の回路ごとの遮断器へ、分かれていく。');ev(1.6,'click');ev(3.3,'click');ev(5.1,'up');ev(5.6,'click');ev(7.6,'ok');

// ---- 3 little substation ----
scene(11,'家の中の小さな変電所',TAGHP,(u,d,t)=>{bgPlant(t);
  const P=[[330,'分電盤（家の中）',GOLD],[950,'変電所',TEAL]];
  P.forEach((p,i)=>{const cx=p[0],col=p[2],a=seg(u,.3+i*1.4,1+i*1.4);
    card(cx-290,100,580,480,col,a,0);txt(p[1],cx,138,26,col,{w:900,a});
    line(cx,180,cx,255,GOLD,4,{a});hpFlow([[cx,180],[cx,255]],t,GOLD,a,2,.5,4);txt('入ってきた電気',cx+130,205,17,INK,{w:700,a:a*seg(u,2.8,3.4)});
    const bb=seg(u,1.6+i*1.4,2.3+i*1.4);line(cx-210,255,cx-210+420*bb,255,'#b59a3d',10,{a});if(bb>.99)hpFlow([[cx-210,255],[cx+210,255]],t,GOLD,a,6,.25,4);
    [-150,-50,50,150].forEach((dx,k)=>{const f=seg(u,3.4+k*.25+i*1.4,4+k*.25+i*1.4);line(cx+dx,255,cx+dx,320,'#6b7689',3,{a:f});hpSq(cx+dx,345,col,f);line(cx+dx,362,cx+dx,470,'#6b7689',3,{a:f});hpFlow([[cx+dx,255],[cx+dx,480]],t+k*.2,GOLD,f,2,.45,3.5);const lit=seg(u,5+k*.2+i*1.4,5.6+k*.2+i*1.4);if(i===0)hpLamp(cx+dx,495,lit,14,f);else{rr(cx+dx-18,480,36,28,4,{fill:mix('#2a3447','#BFE9EA',lit),stroke:'#4d6a99',lw:2,a:f})}});
    txt(i===0?'回路ごとに遮断器':'送る先ごとに遮断器',cx,545,20,INK,{w:900,a:seg(u,5.4+i*1.4,6+i*1.4)})});
  if(u>7.2){const k=seg(u,7.2,7.9);txt('＝',640,340,60,GOLD,{w:900,a:k,glow:GOLD})}
  const b=seg(u,8.6,9.3);txt('同じ形：母線で受けて、回路ごとに分け、遮断器を置く',640,640,23,INK,{w:900,a:b,glow:GOLD})},'bright');
cap(.5,6.2,'分電盤は、家の中の小さな変電所。電気を母線、つまり太い通り道で受ける。');cap(6.6,10.6,'回路ごとに分けて、それぞれに遮断器を置く。変電所と同じ考え方だ。');ev(1.8,'tick');ev(3.4,'click');ev(5,'ok');ev(7.2,'ding');

// ---- 4 protect the wire inside the wall ----
scene(11,'配線用遮断器が守るもの',TAGHP,(u,d,t)=>{bgPlant(t);const a=seg(u,.3,1);
  const trip=seg(u,7.2,7.5),cool=ease(seg(u,7.2,9.6)),k=ease(seg(u,2.4,6.2))*(1-cool);
  rr(60,200,1160,320,18,{fill:'rgba(25,34,52,.5)',stroke:'#3b4558',lw:3,a,dash:[10,8]});txt('壁の中',130,232,20,DIM,{w:900,a});
  const P=[[190,350],[500,350],[500,290],[900,290],[900,430],[1090,430]];
  const col=mix('#D9B84A','#F0756A',k);
  for(let i=1;i<6;i++){const q=along(P,i/6);circ(q[0],q[1],42,'#FF6A4A',{a:k*.2*a})}
  hpPoly(P,col,8,a,k>.15?col:null);
  if(trip<.5)hpFlow(P,t,GOLD,a,3+Math.round(9*k),.12+.14*k,4.5);
  rr(1092,402,76,56,8,{fill:'#0b1626',stroke:HP_METAL,lw:3,a});line(1118,420,1118,440,INK,4,{a});line(1142,420,1142,440,INK,4,{a});
  hpBrk(130,350,70,110,1-trip,BLUE,a,1);
  pill('配線用遮断器',130,440,BLUE,{a:seg(u,.8,1.4),size:17});
  pill('壁の中の電線',700,245,GOLD,{a:seg(u,1,1.6),size:20});
  if(k>.35)pill('流しすぎると、熱で線が傷む',700,385,RED,{a:seg(u,4,4.7)*(1-seg(u,7.2,7.8)),size:20});
  if(u>7.4)pill('その前に、切る',700,385,GREEN,{a:seg(u,7.4,8),size:21});
  if(u>9)banner('守るのは、機器ではなく、壁の中の線',GOLD,seg(u,9,9.7),600,26)},'tense');
cap(.5,6.2,'配線用遮断器が守るのは、機器ではなく、壁の中の電線だ。');cap(6.6,10.6,'電線は、流しすぎると熱を持ち、傷む。その前に、遮断器が切る。');ev(2.6,'buzz');ev(5.5,'alarm');ev(7.2,'click');ev(7.3,'down');ev(9.2,'ok');

// ---- 5 bimetal ----
scene(12,'ゆっくり切るしくみ',TAGHP,(u,d,t)=>{bgPlant(t);const a=seg(u,.3,1);
  const k=ease(seg(u,1.6,7.2)),dyS=100*k,drop=Math.max(0,dyS-14),arm=ease(seg(drop,30,38));
  hpMechDraw({drop,arm,a});
  const sp=hpStripDraw(dyS,k,a);const E=sp[20];const br=hpBraid(E,a);
  line(100,300,250,300,GOLD,5,{a,glow:GOLD,blur:8});
  const trip=arm>.5;
  if(!trip){hpFlow([[100,300],[250,300]],t,GOLD,a,2,.4,4);hpFlow(sp,t,GOLD,a,3+Math.round(5*k),.1+.1*k,4);hpFlow(br,t,GOLD,a,2,.3,3.5)}
  pill('バイメタル：熱で曲がる金属の板',480,225,GOLD,{a:seg(u,.8,1.5),size:19});
  pill('つめ',690,470,TEAL,{a:seg(u,3,3.6),size:18});arrow(715,455,775,432,TEAL,{a:seg(u,3,3.6),lw:3});
  pill('接点',930,228,GREEN,{a:seg(u,3.6,4.2),size:18});
  if(u>1.6&&u<7.4)pill('電流が流れつづけて、熱くなる',420,400,RED,{a:seg(u,1.8,2.5)*(1-seg(u,7,7.4)),size:19});
  if(u>5)txt('じわじわ曲がる',560,360,19,RED,{w:900,a:seg(u,5,5.6)*(1-seg(u,7,7.4))});
  if(trip)pill('つめが外れて、接点が開く',900,500,RED,{a:seg(u,6.8,7.4),size:20});
  if(u>9)banner('少しの超過は、ゆっくり。大きな超過は、はやく。',GOLD,seg(u,9,9.7),620,24)},'tense');
cap(.5,6.4,'使いすぎは、熱で曲がる金属の板、バイメタルが、ゆっくり動かして切る。');cap(6.8,11.4,'少し超えたなら長い時間、大きく超えたなら短い時間で、切れる。');ev(1.6,'buzz');ev(4.5,'tick');ev(6.8,'click');ev(7.0,'thud');ev(7.1,'down');

// ---- 6 electromagnet ----
scene(11,'一瞬で切るしくみ',TAGHP,(u,d,t)=>{bgPlant(t);const a=seg(u,.3,1);
  const trig=seg(u,4.4,4.52),drop=100*ease(trig),arm=ease(seg(u,4.5,4.75)),surge=seg(u,2.4,3)*(1-trig);
  const feed=[[100,300],[200,300],[200,487],[700,487]];
  hpMechDraw({drop,arm,a});
  // magnet
  rr(700,470,180,34,6,{fill:'#1a2740',stroke:HP_METAL,lw:3,a});for(let i=0;i<8;i++)line(712+i*21,462,722+i*21,512,GOLD,5,{a});
  txt('電磁石',790,530,19,INK,{w:900,a});
  hpPoly(feed,'#6b7689',5,a);hpPoly([[880,487],[1000,487],[1060,487],[1060,300]],'#6b7689',5,a);
  if(trig<1){const n=3+Math.round(10*surge);const col=surge>.3?'#FFE9B0':GOLD;const full=[[100,300],[200,300],[200,487],[880,487],[1060,487],[1060,300],[840,300],[840,240],[1200,240]];hpFlow(full,t,col,a,n,.12+.4*surge,4+2*surge)}
  if(surge>0){for(let i=0;i<4;i++){const kk=surge*(.5+.5*Math.sin(t*10+i));x.save();x.globalAlpha*=kk*.5;x.strokeStyle=GOLD;x.lineWidth=3;x.shadowColor=GOLD;x.shadowBlur=12;x.beginPath();x.arc(790,470,32+i*18,Math.PI*1.1,Math.PI*1.9);x.stroke();x.restore()}}
  pill('短絡（ショート）：大きな電流',470,360,RED,{a:surge*seg(u,2.6,3.2),size:20});
  if(trig<1&&u>.8)pill('ふだんの電流',470,360,GOLD,{a:seg(u,.8,1.4)*(1-seg(u,2.2,2.6)),size:20});
  pill('鉄片が、すばやく引かれる',560,590,TEAL,{a:seg(u,4.4,5)*0+seg(u,4.8,5.4),size:19});
  pill('鉄片（つめ）',650,440,TEAL,{a:seg(u,1.4,2),size:18});
  if(u>5.4)txt('熱を待たず、一瞬で外す',400,400,26,GOLD,{w:900,a:seg(u,5.4,6),glow:GOLD});
  if(u>8.2)banner('ゆっくりは熱、一瞬は電磁石',GREEN,seg(u,8.2,8.9),120,26)},'tense');
cap(.5,5.4,'ショート、つまり線どうしが直接つながると、とても大きな電流が流れる。');cap(5.8,10.4,'電磁石が鉄片を引いて、一瞬で外す。熱が上がるのを、待たずに切れる。');ev(2.5,'alarm');ev(4.45,'thud');ev(4.5,'click');ev(5.2,'down');

// ---- 7 one circuit trips ----
scene(12,'回路ごとに分ける',TAGHP,(u,d,t)=>{bgPlant(t);const a=seg(u,.3,1);
  rr(50,110,160,450,14,{fill:'rgba(10,18,32,.92)',stroke:'#4d6a99',lw:3,a});txt('分電盤',130,140,20,INK,{w:900,a});
  const lim=.62,lv=ease(seg(u,2.5,3.1))*.25+ease(seg(u,4.2,4.8))*.2+ease(seg(u,5.8,6.6))*.4;
  const trip=seg(u,6.7,6.95),lev=lv*(1-ease(seg(u,6.9,7.8)));
  const cy=[190,340,490],ac=[GOLD,TEAL,GREEN];
  cy.forEach((y,i)=>{const ra=seg(u,.5+i*.3,1.2+i*.3);const on=i===0?1-trip:1;
    line(170,y,330,y,'#6b7689',4,{a:ra});if(i===0){if(trip<.5)hpFlow([[170,y],[330,y]],t,GOLD,ra,2+Math.round(6*lev),.3,4)}else hpFlow([[170,y],[330,y]],t+i*.3,GOLD,ra,3,.3,4);
    hpBrk(130,y,64,84,on,i===0?GOLD:BLUE,ra,1);
    const dead=i===0&&trip>.5;rr(330,y-65,520,130,14,{fill:dead?'rgba(8,12,20,.7)':'rgba(16,28,48,.7)',stroke:dead?'#39424f':ac[i],lw:3,a:ra});txt('回路 '+'ABC'[i],372,y-46,18,dead?DIM:ac[i],{w:900,a:ra});
    if(i>0){hpLamp(540,y+8,seg(u,1.5+i*.3,2.1+i*.3),22,ra);hpLamp(700,y+8,seg(u,1.7+i*.3,2.3+i*.3),22,ra)}});
  [['ドライヤー',420,2.5],['電子レンジ',570,4.2],['電気ケトル',720,5.8]].forEach((p,i)=>{const on=seg(u,p[2],p[2]+.4)*(1-trip);const ra=seg(u,.8,1.4);rr(p[1]-58,155,116,66,8,{fill:'#0b1626',stroke:on>0?mix('#4d6a99',GOLD,on):'#4d6a99',lw:3,a:ra,glow:on>0?GOLD:null,blur:10*on});txt(p[0],p[1],188,16,on>0?INK:DIM,{w:900,a:ra});
    if(on>0){line(p[1],221,p[1],240,GOLD,3,{a:ra})}});
  // gauge
  txt('回路 A の合計',1015,100,20,GOLD,{w:900,a:seg(u,1.5,2.1)});
  const ga=seg(u,1.5,2.1);rr(990,130,50,380,10,{fill:'rgba(8,16,30,.94)',stroke:HP_METAL,lw:3,a:ga});
  const over=lev>lim;const fh=380*lev;rr(992,508-fh,46,fh,6,{fill:over?RED:GOLD,a:ga,glow:over?RED:null,blur:14});
  line(970,510-380*lim,1060,510-380*lim,RED,3,{a:ga,dash:[6,6]});pill('この回路の上限：20 A',1130,510-380*lim,RED,{a:ga,size:17});
  if(u>7.2){const k=seg(u,7.2,7.9);pill('回路 A だけ、落ちた',640,60,RED,{a:k,size:22})}
  if(u>8.8){const k=seg(u,8.8,9.5);pill('ほかの部屋は、明るいまま',640,600,GREEN,{a:k,size:22})}
  hpNote(seg(u,2.5,3.1))},'road');
cap(.5,6.2,'分岐回路は、一般に20 A。1つの回路に、いくつかのコンセントがつながる。');cap(6.6,11.6,'使いすぎた回路の遮断器だけが落ちる。ほかの部屋は、明るいままだ。');ev(2.6,'tick');ev(4.3,'tick');ev(5.9,'tick');ev(6.8,'alarm');ev(6.9,'click');

// ---- 8 read the cause ----
scene(11,'落ちたブレーカーで、原因を読む',TAGHP,(u,d,t)=>{bgPlant(t);
  const C=[['アンペアブレーカーが落ちた','家全体の、使いすぎ（契約の大きさを超えた）',GOLD],['配線用遮断器が落ちた','その回路の、使いすぎ。または、ショート',TEAL],['漏電遮断器が落ちた','どこかで、電気が漏れている',RED]];
  R3(u,C,'落ちたブレーカーが、原因のヒントになる',GOLD);
  C.forEach((c,i)=>{const cy=130+58+i*140,s=.6+i*2.6,a=out(seg(u,s,s+.8));const on=1-seg(u,s+1,s+1.3);hpBrk(1050,cy,56,84,on,c[2],a,0,on>.5?c[2]:c[2]);const p=seg(u,s+1.3,s+2.3);if(p>0&&p<1)ring(1050,cy,30+p*40,c[2],(1-p)*.9,3)})},'warm');
cap(.5,5.2,'落ちたブレーカーの種類で、何が起きたかを、読み取れる。');cap(5.6,10.4,'アンペアは全体。配線用はその回路。漏電遮断器は、どこかで漏れている。');ev(1.7,'click');ev(4.3,'click');ev(6.9,'click');ev(8.6,'ding');

// ---- 9 isolate ----
scene(13,'漏電遮断器が落ちたときの切り分け',TAGHP,(u,d,t)=>{bgPlant(t);const a=seg(u,.2,.8);
  const S=[['1　全部切る',140,1.4,3.5],['2　漏電遮断器を入れる',340,3.5,4.8],['3　1つずつ入れる',570,4.8,9],['4　落ちた回路が、あやしい',830,9,13.5]];
  S.forEach((s,i)=>{const on=u>=s[2]&&u<s[3];pill(s[0],s[1],130,on?GOLD:DIM,{a:a*(on?1:.45),size:18,glow:on?GOLD:null})});
  rr(110,250,880,230,16,{fill:'rgba(10,18,32,.9)',stroke:'#4d6a99',lw:3,a});
  const leak=hpSw(u,.5,[[3.6,1],[7.8,0],[10.5,1]]),br=[hpSw(u,1,[[1.6,0],[5,1]]),hpSw(u,1,[[2,0],[6.3,1]]),hpSw(u,1,[[2.4,0],[7.6,1],[10.5,0]]),hpSw(u,1,[[2.8,0],[11.5,1]])];
  const lcol=u<3.6?RED:(u>=7.8&&u<10.5?RED:GREEN);
  hpBrk(200,365,100,150,leak,lcol,a,1,leak>.4&&leak<.6?RED:(leak>.6?GREEN:'#566177'));txt('漏電遮断器',200,225,18,INK,{w:900,a});
  const xs=[420,560,700,840];xs.forEach((bx,i)=>{const sus=i===2&&u>=9&&u<10.5;hpBrk(bx,365,90,130,br[i],sus?RED:BLUE,a,sus?1:0);txt('回路 '+(i+1),bx,225,18,INK,{w:900,a});line(bx,430,bx,520,'#6b7689',3,{a});
    const lit=Math.min(leak,br[i]);hpLamp(bx,560,lit,20,a);line(bx,430,bx,520,GOLD,3,{a:lit*.8})});
  line(250,365,372,365,'#6b7689',3,{a});
  if(u>=7.8&&u<8.2)rr(0,0,W,H,0,{fill:'#F0756A',a:.12*(1-seg(u,7.8,8.2))});
  if(u>=7.8&&u<10.6)pill('入れたとたんに、落ちた',1118,320,RED,{a:seg(u,7.8,8.3),size:20});
  if(u>=9.2&&u<10.6){const k=seg(u,9.2,9.8);pill('回路 3 が、あやしい',700,185,RED,{a:k,size:20});arrow(700,205,700,288,RED,{a:k,lw:3,glow:1})}
  if(u>=10.8)pill('あやしい回路は、切ったまま。ほかを入れて使う',640,640,GOLD,{a:seg(u,10.8,11.5),size:20})},'road');
cap(.5,6.4,'全部切る。漏電遮断器を入れる。そのあと、配線用遮断器を1つずつ入れる。');cap(6.8,12.4,'入れたとたんに落ちた回路が、あやしい。そこだけ切って、電気工事店などに連絡する。');ev(1.6,'click');ev(2,'click');ev(2.4,'click');ev(2.8,'click');ev(3.7,'up');ev(5.1,'click');ev(7.8,'alarm');ev(10.6,'ok');

// ---- 10 end ----
scene(7,'',TAGHP,(u,d,t)=>{endcard(u,t,'落ちたのは、線を守ったから。','落ちたら、まず、原因を読む。')},'bright');
cap(.8,6.5,'落ちたのは、守ったから。入れ直してもすぐ落ちるなら、無理に入れ直さない。');ev(2,'big');
