const TAGI=['BETWEEN CARRIERS',TEAL];
// ---------- 台本内の小さな部品（ic 接頭辞）----------
function icNote(a=1){txt('絵は、説明用のイメージ',1244,700,14,DIM,{al:'right',w:700,a})}
function icNet(px,py,w,h,label,col,a=1,fl=0,eq=0){rr(px,py,w,h,22,{fill:'rgba(8,16,30,.55)',stroke:fl>0?RED:col,lw:2.5+fl*2,dash:[10,8],a,glow:fl>0?RED:null,blur:24});txt(label,px+w/2,py+32,22,fl>0?RED:col,{w:900,a});if(eq)for(let i=0;i<3;i++)rr(px+w/2-78+i*56,py+h-62,44,34,6,{fill:'rgba(8,16,30,.95)',stroke:col,lw:2,a:a*.8})}
function icEnv(px,py,col,a=1,s=1){rr(px-20*s,py-14*s,40*s,28*s,5,{fill:'#1c2431',stroke:col,lw:2.5,a,glow:col,blur:10});x.save();x.globalAlpha*=a;x.strokeStyle=col;x.lineWidth=2;x.beginPath();x.moveTo(px-20*s,py-14*s);x.lineTo(px,py+2*s);x.lineTo(px+20*s,py-14*s);x.stroke();x.restore()}
function icX(px,py,s,col,a=1){line(px-s,py-s,px+s,py+s,col,5,{a,glow:col});line(px-s,py+s,px+s,py-s,col,5,{a,glow:col})}
function icKey(u,K){if(u<=K[0][0])return K[0].slice(1);for(let i=0;i<K.length-1;i++){if(u<K[i+1][0]){const f=ease(seg(u,K[i][0],K[i+1][0]));return K[i].slice(1).map((v,j)=>v+(K[i+1][j+1]-v)*f)}}return K[K.length-1].slice(1)}
function icPhone(px,py,a=1,on=0,col=TEAL){rr(px-26,py-46,52,92,12,{fill:'rgba(8,16,30,.95)',stroke:on>.5?col:DIM,lw:3,a,glow:on>.5?col:null});rr(px-19,py-35,38,62,4,{fill:on>.5?'#10303a':'#111c30',a});circ(px,py+38,3.5,on>.5?col:DIM,{a})}
function icBars(px,py,v,col,a=1){for(let i=0;i<4;i++){const h=12+i*10,lit=v>i/4+.02;rr(px+i*14,py-h,9,h,2,{fill:lit?col:'#253044',a,glow:lit?col:null,blur:8})}}
function icWire(x1,x2,y,col,a,bump,lw=3){x.save();x.globalAlpha*=a;x.strokeStyle=col;x.lineWidth=lw;x.lineCap='round';x.lineJoin='round';x.shadowColor=col;x.shadowBlur=8;x.beginPath();for(let px=x1;px<=x2;px+=10){const py=y+(bump?bump(px):0);px===x1?x.moveTo(px,py):x.lineTo(px,py)}x.stroke();x.restore()}
function icKnob(px,py,ang,col,a=1,label){circ(px,py,28,'rgba(8,16,30,.95)',{a});circ(px,py,28,col,{stroke:1,lw:3,a,glow:col,blur:10});line(px,py,px+Math.cos(ang)*20,py+Math.sin(ang)*20,col,5,{a});if(label)txt(label,px,py+50,18,col,{w:900,a})}
function icTruck(px,py,a=1){rr(px-52,py-52,66,44,6,{fill:'#1c2431',stroke:GOLD,lw:2.5,a});rr(px+16,py-40,34,32,6,{fill:'#1c2431',stroke:GOLD,lw:2.5,a});rr(px+34,py-35,12,12,2,{fill:'rgba(143,176,234,.45)',a});for(const wx of[px-30,px+30]){circ(wx,py-6,9,'#05080e',{a});circ(wx,py-6,9,DIM,{stroke:1,lw:2,a})}}
function icTank(px,py,w,h,lv,a=1){const c=lv<.5?mix(GREEN,GOLD,seg(lv,.3,.5)):mix(GOLD,RED,seg(lv,.5,.75));rr(px,py,w,h,8,{fill:'rgba(8,16,30,.9)',stroke:lv>.7?RED:DIM,lw:2.5,a,glow:lv>.7?RED:null,blur:16});const fh=(h-8)*clamp(lv);rr(px+4,py+h-4-fh,w-8,fh,5,{fill:c,a:a*.9})}
function icGlass(px,py,a=1,col=GOLD){x.save();x.globalAlpha*=a;x.strokeStyle=col;x.lineWidth=3;x.lineCap='round';x.shadowColor=col;x.shadowBlur=8;x.beginPath();x.moveTo(px-12,py-16);x.lineTo(px+12,py-16);x.lineTo(px-12,py+16);x.lineTo(px+12,py+16);x.closePath();x.stroke();x.restore()}

/* 1 題 */
scene(6,'',TAGI,(u,d,t)=>{bgPlant(t);const a=seg(u,.5,1.5),C=[GOLD,TEAL,BLUE,GREEN];
  icNet(110,390,300,170,'自社の網',GOLD,a,0,1);icNet(870,390,300,170,'相手の事業者の網',TEAL,a,0,1);
  for(let i=0;i<4;i++){const yy=430+i*34,s=seg(u,1.2+i*.3,1.8+i*.3);line(410,yy,410+460*s,yy,C[i],3,{a});if(u>2.4){const p=(u*.25+i*.25)%1;packet(i%2?[[870,yy],[410,yy]]:[[410,yy],[870,yy]],p,'',C[i])}}
  title('事業者のあいだ','相互接続・ローミング・IPX・信号の中継',a,{y:190,size:84})},'cool');
cap(1,5.6,'事業者と事業者のあいだには、いくつものつながりがある。つなぎ目の設計の話だ。');ev(.6,'ding');

/* 2 4 つのつながり。自社の設定を回すと、相手に響く */
scene(11,'事業者のあいだは、4 つのつながり',TAGI,(u,d,t)=>{bgPlant(t);
  const a0=seg(u,.2,.8),LY=[240,340,440,540],LC=[GOLD,TEAL,BLUE,GREEN],X1=270,X2=1010;
  const LB=['音声と SMS の相互接続','ローミング','事業者間の閉じた IP 網（IPX）','信号の中継'];
  const fR=seg(u,5.7,7),fL=seg(u,7.9,9.2),FR=[];if(fR>0&&fR<1)FR.push(X1+(X2-X1)*fR);if(fL>0&&fL<1)FR.push(X2-(X2-X1)*fL);
  const bump=px=>{let s=0;for(const f of FR){const dx=px-f;s+=30*Math.exp(-dx*dx/5200)*Math.sin(dx/11)}return s};
  const flR=win(u,6.9,8.6,.25),flL=win(u,9.1,10.8,.25);
  icNet(40,185,210,420,'自社',GOLD,a0,flL);icNet(1030,185,210,420,'相手の事業者',TEAL,a0,flR);
  icKnob(145,510,-1.57+1.3*ease(seg(u,5.2,5.7)),GOLD,a0,'設定');icKnob(1135,510,-1.57-1.3*ease(seg(u,7.4,7.9)),TEAL,a0,'設定');
  LB.forEach((s,i)=>{const a=out(seg(u,.5+i*.9,1.1+i*.9));icWire(X1,X2,LY[i],LC[i],a*.85,bump);
    if(a>.5)for(let k=0;k<3;k++){const p=(u*.22+k/3+i*.2)%1,px=X1+(X2-X1)*(i%2?1-p:p);circ(px,LY[i]+bump(px),6,LC[i],{a,glow:LC[i]})}
    pill(s,640,LY[i],LC[i],{a,size:26});if(i===3)txt('4G：Diameter の中継役　5G：境界の保護役（SEPP）',640,LY[i]+42,19,INK,{w:700,a})});
  FR.forEach(fx=>{line(fx,205,fx,575,fx>640&&fL>0&&fL<1?TEAL:GOLD,4,{a:.55,glow:fx>640&&fL>0&&fL<1?TEAL:GOLD,blur:18})});
  if(flR>0){const k=(u*1.1)%1;ring(1135,395,30+k*110,RED,flR*(1-k),3);txt('響く',1135,395,34,RED,{w:900,a:flR,glow:RED})}
  if(flL>0){const k=(u*1.1)%1;ring(145,395,30+k*110,RED,flL*(1-k),3);txt('響く',145,395,34,RED,{w:900,a:flL,glow:RED})}},'cool');
cap(.4,2.4,'つながりは 4 種類。音声と SMS の相互接続、ローミング。');cap(2.6,5.3,'事業者間の閉じた IP 網（IPX）と、信号の中継。');cap(5.6,10.4,'自社の設定を変えると、相手の側に響く。相手の変更は、自社に響く。');ev(.6,'tick');ev(1.5,'tick');ev(2.4,'tick');ev(3.3,'tick');ev(5.7,'whoosh');ev(6.9,'no');ev(7.9,'whoosh');ev(9.1,'no');

/* 3 運用もつなぐ。立ち上げは 1 本の線路 */
scene(13,'設備だけでなく、運用もつなぐ',TAGI,(u,d,t)=>{bgPlant(t);
  const SX=[110,350,590,830,1100],SY=470,SN=['契約を結ぶ','技術情報の交換','経路の設定','試験','商用'],BX=965;
  const dim=1-.55*seg(u,3.6,4);
  txt('相手と取り決める',640,200,28,GOLD,{w:900,a:seg(u,.2,.7)*dim});
  ['障害の連絡の窓口','変更の通知の宛先','試験の時間帯'].forEach((s,i)=>{const a=out(seg(u,.5+i*.7,1.1+i*.7))*dim,px=100+i*370;card(px,225,330,62,GOLD,a,0);txt(s,px+165,256,26,INK,{w:900,a});check(px+300,256,22,GREEN,seg(u,1.6+i*.7,2+i*.7)*dim)});
  const head=icKey(u,[[0,330],[3.8,330],[5,590],[5.6,590],[6.8,830],[9.8,830],[11.4,1090],[13,1090]])[0];
  line(40,SY,1240,SY,'rgba(147,160,181,.4)',6);line(40,SY,Math.min(head,1240),SY,GOLD,4,{a:.7,glow:GOLD});
  SN.forEach((s,i)=>{const lit=head>=SX[i]-4,last=i===4&&u>11.2;circ(SX[i],SY,14,last?GREEN:lit?GOLD:'#2a3447',{glow:lit?(last?GREEN:GOLD):null});txt(s,SX[i],SY+50,24,last?GREEN:lit?INK:DIM,{w:900});if(i===1)txt('GSMA IR.21',SX[i],SY+80,15,lit?GOLD2:DIM,{w:700})});
  const lift=ease(seg(u,8.8,9.4)),ok=lift>.5;
  rr(BX-8,SY-70-lift*84,16,70,4,{fill:ok?'rgba(143,211,166,.25)':'rgba(240,117,106,.3)',stroke:ok?GREEN:RED,lw:3,glow:ok?GREEN:RED,blur:12});line(BX,SY,BX,SY+8,DIM,4);
  const tl=[['技術の試験',640,7.4],['課金の試験',800,8.6]];tl.forEach(q=>{const g=seg(u,q[2],q[2]+.3),aa=seg(u,6.4,6.9);circ(q[1],SY-142,12,mix('#2a3447',GREEN,g),{a:aa,glow:g>.5?GREEN:null});circ(q[1],SY-142,12,'rgba(255,255,255,.3)',{stroke:1,lw:1.5,a:aa});txt(q[0],q[1]+20,SY-141,18,g>.5?GREEN:DIM,{al:'left',w:900,a:aa})});
  const fy=SY-14-76*seg(u,11.2,11.9);line(1100,SY-14,1100,SY-92,DIM,3,{a:seg(u,10,10.6)});if(u>11.2){x.save();x.fillStyle=GREEN;x.shadowColor=GREEN;x.shadowBlur=12;x.beginPath();x.moveTo(1100,fy);x.lineTo(1146,fy+14);x.lineTo(1100,fy+28);x.closePath();x.fill();x.restore()}
  const CT=[['技術',GOLD],['商務',TEAL],['請求',BLUE]],ta=seg(u,3.4,4.2);
  CT.forEach((c,i)=>{const cx=head-i*104;if(i)line(cx+46,SY-53,cx+58,SY-53,DIM,3,{a:ta});rr(cx-46,SY-78,92,50,10,{fill:'rgba(8,16,30,.95)',stroke:c[1],lw:3,a:ta,glow:c[1],blur:12});txt(c[0],cx,SY-53,28,INK,{w:900,a:ta});for(const wx of[cx-24,cx+24])circ(wx,SY-22,6,DIM,{a:ta})});
  txt('3 つの部門が、同じ 1 本の線路を進む',640,640,26,TEAL,{w:900,a:seg(u,4.2,4.8)})},'warm');
cap(.4,3.8,'設備だけでなく、運用もつなぐ。窓口、通知の宛先、試験の時間帯を、相手と取り決める。');cap(4,8.4,'契約から試験まで、技術と商務と請求の部門が、同じ工程を進む。');cap(8.6,12.6,'試験は、技術と課金の 2 種類。両方に合格して、初めて商用になる。');ev(.6,'tick');ev(1.3,'tick');ev(2,'tick');ev(5,'blip');ev(6.8,'blip');ev(7.4,'ok');ev(8.6,'ok');ev(9,'up');ev(11.3,'big');

/* 4 通知を見落とすと、ある日突然 */
scene(9,'通知を見落とすと、ある日突然つながらない',TAGI,(u,d,t)=>{bgPlant(t);
  const RY=[265,490],RL=['通知を回す','通知を見落とす'],RC=[GREEN,RED],aa=out(seg(u,.2,.8)),D0=3.4,DD=.26,lit=Math.floor(clamp((u-D0)/DD,0,14)),BR=D0+9*DD;
  const OLD=BLUE,NEW=GOLD,chg=seg(u,.7,1.1);
  // 暦の帯
  txt('日が過ぎる',60,380,20,DIM,{al:'left',w:700,a:seg(u,3,3.6)});
  for(let i=0;i<14;i++){const px=250+i*64,on=i<lit,bad=i===9&&u>=BR;rr(px,364,58,34,6,{fill:bad?'rgba(240,117,106,.5)':on?'rgba(143,211,166,.28)':'rgba(8,16,30,.7)',stroke:bad?RED:on?GREEN:'#3a4558',lw:bad?3:2,a:seg(u,3,3.6),glow:bad?RED:null})}
  RY.forEach((y,i)=>{const bad=i===1,brk=bad&&u>=BR;
    txt(RL[i],50,y-62,25,RC[i],{al:'left',w:900,a:seg(u,.3,.9)});
    rr(50,y-32,130,64,12,{fill:'rgba(8,16,30,.95)',stroke:GOLD,lw:3,a:aa});txt('自社',115,y,26,INK,{w:900,a:aa});
    // 経路の設定（記入帳）
    const upd=!bad&&u>2.6,dot=upd?NEW:OLD;
    card(250,y-42,190,84,bad?RED:TEAL,aa,0);txt('経路の設定',345,y-14,24,INK,{w:900,a:aa});circ(300,y+20,9,dot,{a:aa,glow:dot});rr(318,y+14,100,12,4,{fill:'rgba(147,160,181,.25)',a:aa});
    if(bad&&u>3.2)txt('古いまま',345,y+60,21,RED,{w:900,a:seg(u,3.2,3.8)});
    if(upd){const k=seg(u,2.6,3.4);ring(300,y+20,10+k*30,GREEN,1-k,3);check(420,y-24,20,GREEN,seg(u,2.7,3.1))}
    // 相手
    rr(1080,y-32,150,64,12,{fill:'rgba(8,16,30,.95)',stroke:TEAL,lw:3,a:aa,glow:chg>0&&chg<1?TEAL:null});txt('相手',1155,y+8,26,INK,{w:900,a:aa});circ(1155,y-18,9,chg>.5?NEW:OLD,{a:aa,glow:chg>.5?NEW:OLD});
    // つながりの線と粒
    const xe=brk?740:1080;line(440,y,xe,y,brk?'rgba(240,117,106,.5)':'rgba(147,160,181,.55)',3,{a:aa,dash:[2,9]});
    if(u>1.4)for(let k=0;k<3;k++){const p=(u*.3+k/3)%1,px=brk?440+(740-440-30)*p:440+620*p;circ(px,y,6,GREEN,{a:aa*(brk?1-.6*p:1),glow:GREEN})}
    if(brk){const k=seg(u,BR,BR+.4);line(750,y-22,790,y+22,RED,6,{a:k,glow:RED});line(790,y-22,750,y+22,RED,6,{a:k,glow:RED});pill('つながらない',770,y+54,RED,{a:seg(u,BR+.2,BR+.7),size:20})}
    // 変更の通知
    const e=seg(u,1,2.6),q=along([[1100,y-52],[345,y-52]],ease(e));if(e>0&&(i===0?e<1:true)){const pa=bad?1:(e<1?1:0);if(pa)icEnv(q[0],q[1],GOLD,1)}
    if(i===0&&e>0&&e<1)pill('技術情報の変更',q[0],q[1]-34,GOLD,{size:16});
    if(bad&&e>=1)[0,1,2].forEach(k=>{const f=ease(seg(u,2.7+k*.2,3.1+k*.2));if(f>0)icEnv(345+(k-1)*6,y-52-110*(1-f),DIM,f,1)});
  });
  icNote(1)},'warm');
cap(.4,4.2,'網が変わると、技術情報の変更として、通知が回ってくる。');cap(4.4,8.6,'見落とすと、経路の設定は古いまま残る。ある日突然、つながらなくなる。');ev(1,'whoosh');ev(2.6,'ok');ev(3.2,'thud');ev(5.8,'no');

/* 5 データの出口 */
scene(10,'データの出口は、約束と制度で選ぶ',TAGI,(u,d,t)=>{bgPlant(t);
  const a=out(seg(u,.2,.8)),ZX=[[40,470,'在圏の網',TEAL],[500,880,'ホームの網',GOLD],[910,1240,'インターネット',BLUE]],PY=[[172,372],[386,540]];
  PY.forEach((p,pi)=>ZX.forEach((z,zi)=>{const dm=pi===1&&zi===1?.4:1;rr(z[0],p[0],z[1]-z[0],p[1]-p[0],18,{fill:'rgba(8,16,30,.5)',stroke:z[3],lw:2,dash:[8,7],a:a*dm});txt(z[2],(z[0]+z[1])/2,p[0]+24,17,z[3],{w:900,a:a*dm})}));
  const PA=[[100,285],[190,285],[690,285],[990,285]],PB=[[100,462],[190,462],[360,462],[990,462]];
  const nd=(px,py,s,col,w,a1=1)=>box(px-w/2,py-26,w,52,s,col,{a:a1*a,size:22});
  const pa=seg(u,.8,3),pb=seg(u,3.4,5);
  path(PA,pa,GOLD,4,{glow:GOLD});path(PB,pb,TEAL,4,{glow:TEAL});
  if(pa>=1)packet(PA,(u*.3)%1,'',GOLD);if(pb>=1)packet(PB,(u*.3+.5)%1,'',TEAL);
  icPhone(70,285,a,1,GOLD);icPhone(70,462,a,1,TEAL);
  nd(190,285,'在圏の網',TEAL,110);nd(690,285,'出口',GOLD,90,pa>.6?1:.6);nd(1075,285,'インターネット',BLUE,170);
  nd(190,462,'在圏の網',TEAL,110);nd(360,462,'出口',TEAL,90,pb>.6?1:.6);nd(1075,462,'インターネット',BLUE,170);
  pill('ホームに戻す方式',690,232,GOLD,{a:seg(u,.9,1.5),size:19});pill('在圏の網から出す方式',690,512,TEAL,{a:seg(u,3.5,4.1),size:19});
  txt('VoLTE のローミングで、広く使われる',690,331,19,GREEN,{w:900,a:seg(u,5,5.6)});
  txt('緊急通報など、方式に由来する論点が残る',690,356,18,RED,{w:900,a:seg(u,6,6.6)});
  // 道を選ぶレバー
  const lv=seg(u,6.8,7.4),ang=lv>0?Math.sin((u-6.8)*3.2)*.7*(1-seg(u,8.8,9.6)*.9):0,px0=640,py0=660;
  pill('商品の約束',380,615,GOLD,{a:lv,size:26});pill('制度の要件',900,615,TEAL,{a:lv,size:26});
  arrow(480,621,585,641,GOLD,{a:lv,lw:3});arrow(800,621,695,641,TEAL,{a:lv,lw:3});
  if(lv>0){line(px0,py0,px0+Math.sin(ang)*64,py0-Math.cos(ang)*64,GOLD2,6,{a:lv,glow:GOLD});circ(px0+Math.sin(ang)*64,py0-Math.cos(ang)*64,10,GOLD,{a:lv,glow:GOLD});circ(px0,py0,10,DIM,{a:lv})}
  icNote(.0)},'cool');
cap(.4,4.4,'ローミング中のデータの出口は、ホームに戻す方式と、在圏の網から出す方式がある。');cap(4.6,7.6,'VoLTE のローミングは、ホームに戻す方式が広い。ただ、緊急通報などの論点が残る。');cap(7.8,9.8,'どちらを選ぶかは、約束と制度で決める。');ev(.8,'whoosh');ev(3.4,'whoosh');ev(6,'no');ev(6.8,'tick');

/* 6 ステアリングの失敗 */
scene(12,'誘導に失敗したとき、機器はどうなるか',TAGI,(u,d,t)=>{bgPlant(t);
  const a=out(seg(u,.2,.8)),TX=[620,800,980],YH=330,YI=590,fail=seg(u,3.2,3.8);
  txt('人が持つ端末',60,190,26,GREEN,{al:'left',w:900,a});txt('人のいない IoT 機器',60,414,26,RED,{al:'left',w:900,a});line(40,390,1240,390,'rgba(147,160,181,.25)',2,{dash:[4,8],a});
  TX.forEach((px,i)=>{tower(px,YH,120,'',{col:i===0?GOLD:TEAL,a});tower(px,YI,120,'',{col:i===0?GOLD:TEAL,a})});
  // 端末（人）と機器（IoT）
  icPhone(170,265,a,1,GREEN);rr(142,470,56,46,8,{fill:'rgba(8,16,30,.95)',stroke:RED,lw:3,a});line(170,470,170,452,RED,3,{a});circ(170,449,4,RED,{a});line(170,516,170,592,DIM,4,{a});
  const okH=1-fail*(1-ease(seg(u,5.4,6.2))),fH=1-seg(u,5.2,5.8),fI=1-seg(u,10.2,10.8),okI=1-fail*(1-ease(seg(u,10.2,10.9)));
  icBars(228,300,okH,GREEN,a);icBars(228,520,okI,RED,a);
  // 最初はどちらも網Yにつながっている
  const lk=(y0,ty,yy)=>{const a1=1-seg(u,2.6,3.0);if(a1>0){line(215,y0,800,ty,GREEN,2.5,{a:a1*.8,dash:[3,8]});const p=(u*.4)%1;circ(215+585*p,y0+(ty-y0)*p,5,GREEN,{a:a1,glow:GREEN})}};lk(265,262,YH);lk(500,522,YI);
  // 優先リストと誘導
  const m1=seg(u,1.4,2),m2=seg(u,2,2.6),mf=1-seg(u,3.2,3.6);
  [215,452].forEach(py=>{pill('SIM の優先リスト',300,py,GOLD,{a:m1*mf,size:19});pill('網の側からの誘導',490,py,GOLD,{a:m2*mf,size:19})});
  // 網Xへ誘導 → 失敗
  const tr=seg(u,2.6,3.3);if(tr>0){[[265,230,fH],[500,470,fI]].forEach(q=>{const p=along([[215,q[0]],[620,q[1]]],ease(tr));line(215,q[0],p[0],p[1],GOLD,3,{a:(fail>0?1-fail*.6:.9)*q[2],dash:[3,7],glow:GOLD})})}
  if(fail>0){
    for(const q of[[420,280,fH],[420,500,fI]]){line(q[0]-14,q[1]-14,q[0]+14,q[1]+14,RED,6,{a:fail*q[2],glow:RED});line(q[0]+14,q[1]-14,q[0]-14,q[1]+14,RED,6,{a:fail*q[2],glow:RED})}
    pill('誘導に失敗',640,382,RED,{a:fail,size:26,glow:RED})}
  // 人：手で選び直す
  const tap=seg(u,4.4,5),rl=seg(u,5.2,5.8);
  if(tap>0&&tap<1)ring(170,265,20+tap*40,GREEN,1-tap,4);
  txt('手動で選び直せる',170,335,22,GREEN,{w:900,a:seg(u,4.4,5)});
  if(rl>0){line(215,265,800,262,GREEN,3,{a:rl,glow:GREEN});if(rl>=1){const p=(u*.45)%1;circ(215+585*p,265+(262-265)*p,6,GREEN,{glow:GREEN})}}
  check(320,296,26,GREEN,seg(u,6,6.4));
  // IoT：圏外のまま。トラックが来るまで
  const ng=seg(u,3.8,4.4)*(1-seg(u,10.2,10.6));txt('圏外',270,470,32,RED,{w:900,a:ng,glow:RED});
  const tk=icKey(u,[[0,-120],[6,-120],[10.2,170],[13,170]])[0];
  rr(0,606,W,48,0,{fill:'rgba(147,160,181,.1)',a});line(0,630,W,630,'rgba(245,241,227,.25)',3,{dash:[16,14],a});
  if(u>6){icTruck(tk,640);pill('現場へ',tk,562,GOLD,{a:seg(u,6,6.5)*(1-seg(u,10.2,10.6)),size:17})}
  const rI=seg(u,10.4,11);if(rI>0){line(215,500,800,522,GREEN,3,{a:rI,glow:GREEN});if(rI>=1){const p=(u*.45)%1;circ(215+585*p,500+22*p,6,GREEN,{glow:GREEN})}check(320,516,26,GREEN,seg(u,11,11.4))}
  icNote(1)},'tense');
cap(.4,3.4,'在圏の網を選ばせる手段（ステアリング）は、SIM の中の優先リストと、網の側からの誘導。');cap(3.6,7.6,'誘導に失敗すると、圏外のままになる危険がある。人が持つ端末なら、手で選び直せる。');cap(7.8,11.6,'人のいない IoT 機器は、現場に行くまで直らない。');ev(1.4,'tick');ev(2,'tick');ev(3.2,'alarm');ev(5.2,'ok');ev(6.2,'drop');ev(10.4,'ok');

/* 7 切り分けと、国ごとの確かめ */
scene(11,'切り分ける体制と、国ごとの確かめ',TAGI,(u,d,t)=>{bgPlant(t);
  const BXs=[70,380,690,1000],NM=['端末','自社の網','IPX','相手の網'],NC=[TEAL,GOLD,BLUE,TEAL],JX=[325,635,945],CY=225;
  NM.forEach((s,i)=>{const a=out(seg(u,.3+i*.35,.9+i*.35));box(BXs[i],CY-33,210,66,s,NC[i],{a,size:28});const q=seg(u,1.4,2)*(1-seg(u,3.9,4.3));txt('？',BXs[i]+105,CY-62,32,RED,{w:900,a:a*q*(.6+.4*Math.sin(t*5+i))})});
  const jl=JX.map((jx,i)=>seg(u,2+i*.7,2.3+i*.7));
  JX.forEach((jx,i)=>{line(jx-45,CY,jx+45,CY,'rgba(147,160,181,.5)',3,{dash:[2,8],a:seg(u,.9,1.4)})});
  const pr=seg(u,1.8,4.1);if(pr>0&&pr<1){const q=along([[280,CY],[JX[2]-12,CY]],pr);circ(q[0],q[1],9,GOLD,{glow:GOLD,blur:22});circ(q[0],q[1],4,'#fff')}
  JX.forEach((jx,i)=>{const g=i<2,l=jl[i];circ(jx,CY+52,12,mix('#2a3447',g?GREEN:RED,l),{a:seg(u,1.4,2),glow:l>.5?(g?GREEN:RED):null});if(i===2&&l>.5)icX(jx,CY,16,RED,l)});
  txt('継ぎ目ごとの記録',640,CY+94,20,DIM,{w:700,a:seg(u,2,2.6)});
  const hit=seg(u,4.2,4.8);if(hit>0){rr(JX[2]-100,CY-52,200,140,14,{stroke:RED,lw:3,dash:[8,6],a:hit,glow:RED,blur:14});pill('ここで止まった',JX[2],CY+114,RED,{a:hit,size:17})}
  // 国ごとの確かめ
  const K=[['国 A','4G・5G だけの国',60,150],['国 B','古い世代が残る国',660,420]],a2=out(seg(u,5.2,5.8));
  K.forEach((k,i)=>{const px=k[2];card(px,392,560,236,TEAL,a2,0);txt(k[0],px+30,420,26,TEAL,{al:'left',w:900,a:a2});txt(k[1],px+110,420,22,INK,{al:'left',w:700,a:a2});
    const ax=px+40,ay=510,wd=480,sc=seg(u,6,8.4),sx=ax+wd*sc,ended=sx>ax+k[3]+4;
    line(ax,ay+20,ax+wd,ay+20,DIM,2,{a:a2});rr(ax,ay-20,k[3],40,8,{fill:ended?'rgba(147,160,181,.15)':'rgba(240,117,106,.28)',stroke:ended?DIM:RED,lw:2.5,a:a2,dash:ended?[5,5]:null});txt('古い世代',ax+k[3]/2,ay,18,ended?DIM:INK,{w:900,a:a2});
    line(ax+k[3],ay-34,ax+k[3],ay+34,GOLD,3,{a:a2});txt('停波',ax+k[3],ay-48,16,GOLD2,{w:900,a:a2});
    if(sc>0&&sc<1)line(sx,ay-44,sx,ay+36,TEAL,3,{glow:TEAL});
    if(sc>=1){txt(i?'古い世代が、まだある':'古い世代は、もうない',px+280,ay+42,17,i?RED:GREEN,{w:900,a:seg(u,8.4,8.9)})}
    ['音声','SMS'].forEach((m,j)=>{const qx=px+100+j*210,ok=seg(u,8.8+i*.7+j*.35,9.2+i*.7+j*.35);rr(qx,568,170,48,12,{fill:'rgba(8,16,30,.95)',stroke:ok>0?GREEN:GOLD,lw:2.5,a:a2});txt(m,qx+48,592,20,INK,{w:700,a:a2});if(ok>0)check(qx+126,592,22,GREEN,ok);else txt('？',qx+126,592,26,GOLD,{w:900,a:a2})})});
  txt('停波の時期は、国ごとに違う',640,658,19,GOLD2,{w:900,a:seg(u,7.4,8)});icNote(a2)},'cool');
cap(.4,4.8,'つながらない原因は、端末か、自社か、IPX か、相手の網か。継ぎ目の記録で、切り分ける。');cap(5.2,10.4,'停波の時期は国ごとに違う。音声と SMS が届くかを、国ごとに確かめる。');ev(1.8,'tick');ev(2.5,'tick');ev(3.2,'no');ev(8.8,'ok');ev(9.5,'ok');

/* 8 信号の守り */
scene(13,'守りは、境界で、信号の種類ごとに',TAGI,(u,d,t)=>{bgPlant(t);
  const LY=[250,345,440,535],LC=[GOLD,TEAL,BLUE,GREEN],LN=['古い信号方式','Diameter','GTP','5G の事業者間の信号'],PR=['信号の種類ごとの検査と監視（FS.11）','境界での信号の検査（FS.19）','境界での信号の検査（FS.20）','SEPP を経由する（TS 33.501）'],GX=640,X1=270,X2=1030,a0=seg(u,.2,.8);
  icNet(30,190,210,400,'相手の網',TEAL,a0,0,1);icNet(1050,190,200,400,'自社の網',GOLD,a0,0,1);
  const wall=ease(seg(u,5.8,6.6));
  LY.forEach((y,i)=>{line(X1,y,X2,y,'rgba(245,241,227,.22)',2,{dash:[4,8],a:a0});txt(LN[i],X1+4,y-30,20,LC[i],{al:'left',w:900,a:a0})});
  // 境界
  if(wall>0){rr(GX-5,212-(1-wall)*60,10,368,4,{fill:'rgba(147,160,181,.45)',stroke:GREEN,lw:2,a:wall,glow:GREEN,blur:12});
    LY.forEach((y,i)=>{if(i<3){rr(GX-34,y-32,68,64,10,{fill:'rgba(8,16,30,.92)',stroke:LC[i],lw:3,a:wall,glow:LC[i],blur:12});circ(GX-4,y-4,11,LC[i],{stroke:1,lw:3,a:wall});line(GX+4,y+4,GX+14,y+14,LC[i],4,{a:wall})}
      const pa=seg(u,6.8+i*.4,7.4+i*.4);txt(PR[i],712,y-30,16,INK,{al:'left',w:700,a:pa})})}
  // 悪用の型（1 回めの流れ）
  ['位置の照会','なりすまし','課金の回避'].forEach((s,i)=>pill(s,370+i*270,598,RED,{a:win(u,1.6+i*.4,5.8,.3),size:17}));
  pill('相手を信頼する前提',640,192,GREEN,{a:win(u,.4,5.8,.4),size:19});
  const env=(i,s,dur,bad,ph)=>{const pr=seg(u,s,s+dur);if(pr<=0||(pr>=1&&!(bad&&ph===2)))return;let px=X1+(X2-X1)*pr,y=LY[i],al=1-seg(px,1000,1030),col=GREEN,stop=false;
    if(ph===1){if(bad){const k=seg(px,GX-20,GX+60);col=mix(GREEN,RED,k)}}
    else if(bad){const lim=i<3?GX-54:GX-8;if(px>=lim){px=lim;stop=true}col=mix(GREEN,RED,seg(px,GX-200,GX-60));if(i===3)al*=1-seg(px,GX-70,GX-10)}
    if(stop)px+=Math.sin(u*40)*2;icEnv(px,y,col,al*a0,1);if(stop)icX(px,y,13,RED,.9)};
  for(let i=0;i<4;i++){for(let k=0;k<4;k++){env(i,.5+k*.6+i*.1,3.2,k===1,1);env(i,6.4+k*.5+i*.1,3.4,k===1,2)}}
  // 5G：保護役の箱（封筒の上に半透明でかぶせる）
  if(wall>0){rr(GX-62,LY[3]-36,124,72,12,{fill:'rgba(8,16,30,.78)',stroke:GREEN,lw:3.5,a:wall,glow:GREEN,blur:14});txt('SEPP',GX,LY[3]+1,24,GREEN,{w:900,a:wall});const pa=seg(u,8,8.6);txt(PR[3],712,LY[3]-30,16,INK,{al:'left',w:700,a:pa})}
  txt('境界',GX,192,19,GREEN,{w:900,a:wall});
  pill('正規の動きに見える。装置の内側だけでは、区別しにくい',640,652,GOLD,{a:win(u,2.6,5.9,.4),size:19});
  pill('何を通し、何を止めるかは、方式ごとに違う',640,652,GREEN,{a:seg(u,10,10.6),size:20})},'deep');
cap(.4,3.2,'どの方式も、相手を信頼する前提で作られた。');cap(3.4,6.6,'位置の照会も、なりすましも、正規の動きに見える。内側だけでは区別しにくい。');cap(7,12.6,'守りは境界で、種類ごとに検査する。5G は、境界の保護役（SEPP）を規格に入れた。');ev(.6,'tick');ev(3.4,'alarm');ev(6,'thud');ev(7.9,'no');ev(8.4,'no');ev(8.9,'no');ev(9.4,'no');

/* 9 何を観測するか（見せ場） */
scene(11,'何を観測するか。相手ごとに、先に決める',TAGI,(u,d,t)=>{bgPlant(t);
  const CXs=[300,515,730,945],RYs=[240,330,420,510],CN=['古い信号方式','Diameter','GTP','5G の事業者間の信号'],CC=[GOLD,TEAL,BLUE,GREEN],RN=['相手 A','相手 B','相手 C','相手 D'],ga=seg(u,3,3.8),hot=ease(seg(u,6.4,7.4)),hb=seg(u,7.4,8);
  if(hb>0){rr(55,RYs[2]-6,1100,90,12,{fill:'rgba(240,117,106,.1)',a:hb});rr(CXs[1]-6,215,212,380,12,{fill:'rgba(240,117,106,.1)',a:hb})}
  CN.forEach((s,i)=>txt(s,CXs[i]+100,205,i===3?18:21,CC[i],{w:900,a:ga}));
  RN.forEach((s,i)=>txt(s,60,RYs[i]+39,26,i===2&&hb>0?RED:INK,{al:'left',w:900,a:ga}));
  RYs.forEach((ry,r)=>CXs.forEach((cx,c)=>{const isHot=r===2&&c===1,col=isHot&&hot>0?mix(CC[c],RED,hot):CC[c];
    rr(cx,ry,200,78,10,{fill:'rgba(8,16,30,.9)',stroke:isHot&&hot>.3?RED:'rgba(147,160,181,.5)',lw:isHot&&hot>.3?3.5:2,a:ga,glow:isHot&&hot>.3?RED:null,blur:18});
    for(let k=0;k<7;k++){let h=6+36*(.35+.65*Math.abs(Math.sin(u*1.7+r*2.3+c*3.1+k*1.3)))*(.55+.45*rnd(r*7+c*3+k));if(isHot)h=h+(66-h)*hot;rr(cx+10+k*26,ry+72-h,20,h,3,{fill:col,a:ga*.9})}
    txt('？',cx+100,ry+39,34,DIM,{w:900,a:(1-ga)*seg(u,.4,1)*.55})}));
  // 異常の知らせ（まだ、どこか分からない）
  const al=win(u,.6,3.4,.3);if(al>0){rr(70,CXs[0]*0+300,1140,110,18,{fill:'rgba(6,12,24,.92)',stroke:RED,lw:3.5,a:al,glow:RED,blur:28});txt('境界で、異常を検知',640,342,36,RED,{w:900,a:al,glow:RED});txt('どの相手の、どの種類の信号か',640,386,24,INK,{w:700,a:al})}
  // 記録の粒
  for(let k=0;k<14;k++){const s=3.5+k*.24,p=seg(u,s,s+.9),r=Math.floor(rnd(k+4)*4),c=Math.floor(rnd(k+30)*4);if(p>0&&p<1){circ(260+(CXs[c]+100-260)*ease(p),RYs[r]+39,6,CC[c],{a:1-p*.6,glow:CC[c]})}}
  pill('何を通すかより先に、何を観測するかを決める',640,632,GOLD,{a:win(u,3.6,7.2,.4),size:20});
  pill('どの相手の、どの種類の信号かを、絞れる',640,632,RED,{a:seg(u,7.8,8.4),size:21,glow:RED});
  if(hb>0){const k=(u*1.3)%1;ring(CXs[1]+100,RYs[2]+39,40+k*60,RED,(1-k)*hb*.7,3)}
  icNote(ga)},'cool');
cap(.4,3.2,'異常が出ても、どの相手のどの種類か分からなければ、動けない。');cap(3.4,7.2,'守りの設計は、「何を通すか」より先に、「何を観測するか」。種類と量を、相手ごとに記録する。');cap(7.6,10.6,'異常があったとき、どの相手のどの種類かを絞れる。');ev(.6,'alarm');ev(3,'whoosh');ev(6.6,'dn');ev(7.4,'no');

/* 10 相手の遅れ */
scene(13,'相手の網の障害に、巻きこまれない',TAGI,(u,d,t)=>{bgPlant(t);
  const RQ=325,RS=415,a0=out(seg(u,.2,.8));
  const Lo=icKey(u,[[0,.2],[2.6,.2],[6.2,.8],[6.9,.8],[8.4,.5],[10,.2],[13,.2]])[0],Lp=icKey(u,[[0,.2],[2.4,.22],[6.4,.95],[6.9,.95],[8.6,.55],[9.6,.25],[13,.12]])[0];
  rr(110,250,190,190,16,{fill:'rgba(8,16,30,.9)',stroke:GOLD,lw:3,a:a0});txt('自社',205,360,28,INK,{w:900,a:a0});
  const cutA=ease(seg(u,8.6,9.2));rr(980,250,190,190,16,{fill:'rgba(8,16,30,.9)',stroke:cutA>.5?DIM:TEAL,lw:3,a:a0});txt('相手',1075,360,28,cutA>.5?DIM:INK,{w:900,a:a0});
  icTank(50,240,40,220,Lo,a0);icTank(1190,240,40,220,Lp,a0);
  line(300,RQ,980,RQ,'rgba(147,160,181,.3)',2,{dash:[3,8],a:a0});line(300,RS,980,RS,'rgba(147,160,181,.3)',2,{dash:[3,8],a:a0});
  // 弁（相手ごとの流量の制限）
  const vl=seg(u,6.8,7.4),gap=34-20*vl;if(vl>0){rr(626,RQ-gap/2-52,28,52,5,{fill:RED,a:vl,glow:RED,blur:10});rr(626,RQ+gap/2,28,52,5,{fill:RED,a:vl,glow:RED,blur:10})}
  // 切り離しの切替器
  const sw=seg(u,8.2,8.6),ang=ease(seg(u,8.6,9.2))*1.1;if(sw>0){circ(840,RQ,7,GOLD,{a:sw});circ(900,RQ,7,GOLD,{a:sw});line(840,RQ,840+60*Math.cos(ang),RQ-60*Math.sin(ang),GOLD,5,{a:sw,glow:GOLD})}
  // 再送のタイマー
  const tm=seg(u,2.4,3);if(tm>0&&u<6.8){circ(272,282,18,'rgba(8,16,30,.95)',{a:tm});circ(272,282,18,GOLD,{stroke:1,lw:3,a:tm});line(272,282,272+Math.cos(u*6)*12,282+Math.sin(u*6)*12,GOLD,3,{a:tm})}
  // 要求と応答
  const R=[.6,1.5,2.4,3.4,4.4,5.4],dl=s=>s<2?.15:.15+(s-2)*1.2;
  R.forEach(s=>{const p=seg(u,s,s+1.1);if(p>0&&p<1)icEnv(300+680*p,RQ,TEAL,1,.8);const s2=s+1.1+dl(s),q=seg(u,s2,s2+1);if(q>0&&q<1)icEnv(980-680*q,RS,GREEN,1,.8)});
  for(let j=0;j<10;j++){const s=3+j*.36;if(s>6.7)continue;const p=seg(u,s,s+1.1);if(p>0&&p<1)icEnv(300+680*p,RQ,RED,1,.8)}
  {const s=7.6,p=seg(u,s,s+1.1);if(p>0&&p<1)icEnv(300+Math.min(680*p,540),RQ,TEAL,1,.8)}
  txt('要求',640,RQ-52,16,DIM,{w:700,a:a0});txt('応答',640,RS+34,16,DIM,{w:700,a:a0});
  // 循環：4 つの言葉が輪になり、だんだん速く回る
  const PL=[[400,520],[880,520],[880,620],[400,620]],LN=['相手の遅れ','自社の再送','自社の負荷','相手を傷める'],la=1-seg(u,6,6.6);
  if(la>0){const lp=[...PL,PL[0]];for(let i=0;i<4;i++){const q=seg(u,2.6+i*.8,3.2+i*.8);if(q>0)arrow(PL[i][0]+(PL[(i+1)%4][0]-PL[i][0])*.3*(i%2?1:1),PL[i][1]+(PL[(i+1)%4][1]-PL[i][1])*.3,PL[(i+1)%4][0]+(PL[i][0]-PL[(i+1)%4][0])*.3,PL[(i+1)%4][1]+(PL[i][1]-PL[(i+1)%4][1])*.3,RED,{a:q*la*.7,lw:3})}
    LN.forEach((s_,i)=>pill(s_,PL[i][0],PL[i][1],RED,{a:seg(u,2.6+i*.8,3.2+i*.8)*la,size:19}));
    const w=Math.max(0,u-3.8),Lq=.2*w+.05*w*w;if(u>3.8){const q=along(lp,Lq%1);circ(q[0],q[1],8,GOLD2,{a:la,glow:GOLD,blur:22})}}
  txt('負荷',70,482,16,DIM,{w:700,a:a0});txt('負荷',1210,482,16,DIM,{w:700,a:a0});
  // 3 つの備え
  txt('自社の側に持つ',640,502,17,DIM,{w:700,a:seg(u,6.6,7.2)});
  [['タイムアウトと再送の設計',230,6.6],['相手ごとの流量の制限',640,7.0],['応答しない相手の切り離し',1050,8.2]].forEach(q=>pill(q[0],q[1],545,GOLD,{a:seg(u,q[2],q[2]+.6),size:19}));
  pill('相手ごとに、流量の制限と切り離しの条件を、先に決める',640,614,GOLD,{a:seg(u,9.8,10.4),size:21});
  txt('障害が起きてからだと、相手との調整で時間を失う',640,662,19,INK,{w:700,a:seg(u,11,11.6)});icNote(1)},'cool');
cap(.4,5.4,'相手の遅れが自社の再送を呼び、自社の負荷が相手を傷める。');cap(5.6,9.2,'再送の設計、流量の制限、切り離しは、自社の側に持つ。');cap(9.6,12.6,'条件は、障害が起きる前に、相手ごとに決めておく。');ev(.6,'tick');ev(2.6,'alarm');ev(5,'no');ev(6.8,'thud');ev(8.9,'press');ev(10,'ok');

/* 11 しめ */
scene(14,'',TAGI,(u,d,t)=>{endcard(u,t,'相手の網は、自社の都合では動かない。','事業者間：つなぎ目を取り決め、境界で守り、障害の前に決めておく')},'bright');
cap(.8,8,'事業者のあいだは、相手の設定と運用の上にある。だから、段取りと守りを、前もって決めておく。');cap(8.5,13.5,'ステアリングの失敗は、IoT で重くなる。回復の動きを、機器に持たせる。');ev(2,'big');
