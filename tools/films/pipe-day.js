const TAGE=['体験記（筆者 1 人の体験）',GREEN],TAGR=['この講座の読み方と注意',TEAL],TAGO=['この講座の整理',GOLD];
// ---------- 台本内の小さな部品（pd 接頭辞）----------
const pdL=(a,b,k)=>a+(b-a)*k;
function pdNote(s,a=1){txt(s,1244,698,16,DIM,{al:'right',w:700,a})}
// 画面下の「一日のどこか」の道すじ
function pdWay(k,a=1){const L=['朝','現場へ','作業','休憩','17時のあと'];L.forEach((s,i)=>{const px=80+i*118,on=i===k;if(i)line(px-108,696,px-10,696,'rgba(147,160,181,.35)',2,{a});circ(px,696,on?6:4,on?GOLD:'#3a4558',{a,glow:on?GOLD:null});txt(s,px+11,696,16,on?GOLD:DIM,{al:'left',w:on?900:700,a})})}
function pdGround(a=1,y=560){x.save();x.globalAlpha*=a;x.fillStyle='#06090f';x.fillRect(0,y,W,H-y);x.restore();line(0,y,W,y,'rgba(92,195,199,.45)',2,{a});for(let i=0;i<15;i++)line(i*90+10,y+56,i*90+56,y+56,'rgba(245,241,227,.16)',4,{a})}
// 作業者。foot=(px,gy)。f=1 右向き、-1 左向き。ph=歩き、rot=寝る向き、carry=荷を抱える、grin=にやり
function pdMan(px,gy,o={}){const s=o.s||1,a=o.a??1,ph=o.ph||0,f=o.f||1,sw=Math.sin(ph)*14,hc=o.hc||GOLD2;
  x.save();x.globalAlpha*=a;x.translate(px,gy);if(o.rot)x.rotate(o.rot);x.scale(s*f,s);x.lineCap='round';x.strokeStyle=o.col||INK;x.lineWidth=6;
  x.beginPath();x.moveTo(-3,-36);x.lineTo(sw+7,0);x.moveTo(3,-36);x.lineTo(-sw-7,0);x.stroke();
  x.beginPath();
  if(o.carry){x.moveTo(0,-64);x.lineTo(18,-52);x.moveTo(0,-60);x.lineTo(16,-46)}else if(o.up){x.moveTo(0,-66);x.lineTo(16,-94);x.moveTo(0,-66);x.lineTo(-16,-94)}else{x.moveTo(0,-66);x.lineTo(-sw*.7-11,-40);x.moveTo(0,-66);x.lineTo(sw*.7+11,-40)}
  x.stroke();
  x.fillStyle=o.vest||'rgba(92,195,199,.6)';x.beginPath();x.roundRect(-9,-72,18,38,5);x.fill();x.lineWidth=2.5;x.stroke();
  x.fillStyle='#0a1526';x.beginPath();x.arc(0,-85,12,0,7);x.fill();x.lineWidth=3;x.stroke();
  x.fillStyle=hc;x.beginPath();x.arc(0,-87,14.5,Math.PI,0);x.closePath();x.fill();x.fillRect(-16,-88,32,3.5);
  if(o.grin){x.strokeStyle=INK;x.lineWidth=2.6;x.beginPath();x.arc(3,-83,6,.2,Math.PI-.2);x.stroke();circ(6,-89,1.8,INK)}
  if(o.sleep){x.strokeStyle=INK;x.lineWidth=2.4;x.beginPath();x.moveTo(1,-86);x.lineTo(9,-86);x.stroke()}
  x.restore()}
function pdClock(cx,cy,r,h,a=1,col=GOLD2,pin=null,hit=0){circ(cx,cy,r,'rgba(8,16,30,.95)',{a});circ(cx,cy,r,hit>.5?GREEN:col,{stroke:1,lw:4,a,glow:hit>.5?GREEN:col});
  for(let i=0;i<12;i++){const an=i/12*Math.PI*2;line(cx+Math.cos(an)*(r-12),cy+Math.sin(an)*(r-12),cx+Math.cos(an)*(r-4),cy+Math.sin(an)*(r-4),DIM,2,{a})}
  if(pin!==null){const an=pin*Math.PI*2-Math.PI/2;circ(cx+Math.cos(an)*(r-3),cy+Math.sin(an)*(r-3),r*.1,hit>.5?GREEN:RED,{a,glow:hit>.5?GREEN:RED})}
  const ah=((h%12)/12)*Math.PI*2-Math.PI/2,am=(h%1)*Math.PI*2-Math.PI/2;
  line(cx,cy,cx+Math.cos(ah)*r*.5,cy+Math.sin(ah)*r*.5,INK,Math.max(4,r*.06),{a});line(cx,cy,cx+Math.cos(am)*r*.78,cy+Math.sin(am)*r*.78,GOLD,Math.max(3,r*.04),{a});circ(cx,cy,Math.max(4,r*.06),GOLD,{a})}
function pdVan(px,gy,spin,a=1){rr(px,gy-112,170,90,10,{fill:'rgba(8,16,30,.97)',stroke:BLUE,lw:3,a});rr(px+170,gy-88,62,66,10,{fill:'rgba(8,16,30,.97)',stroke:BLUE,lw:3,a});rr(px+182,gy-78,38,26,4,{fill:'rgba(127,168,245,.25)',a});
  for(const wx of[px+46,px+186]){circ(wx,gy-22,23,'#05080e',{a});circ(wx,gy-22,23,DIM,{stroke:1,lw:3,a});for(let k=0;k<3;k++){const an=spin+k*2.09;line(wx,gy-22,wx+Math.cos(an)*18,gy-22+Math.sin(an)*18,DIM,2,{a})}}}
function pdCrate(px,py,s=38,a=1){rr(px,py,s,s,5,{fill:'rgba(217,184,74,.22)',stroke:GOLD,lw:2.5,a});line(px+5,py+s/2,px+s-5,py+s/2,GOLD,2,{a})}
function pdWord(s,yomi,px,py,col,a=1){const w=Math.max(tw(s,34,900),tw(yomi,16,700))+50;rr(px-w/2,py-40,w,80,16,{fill:'rgba(6,12,24,.95)',stroke:col,lw:2.5,a,glow:col,blur:14});txt(s,px,py-10,34,col,{w:900,a});txt(yomi,px,py+22,16,DIM,{w:700,a})}
function pdPipe(x1,y1,x2,y2,w,a=1){line(x1,y1,x2,y2,'#3c4a62',w,{a});line(x1,y1,x2,y2,'#7f93b3',w*.7,{a});line(x1,y1,x2,y2,'rgba(255,255,255,.3)',w*.16,{a})}
// ∩ 形の組み立て部品。k=0 バラバラ、1 継ぎ合わせ済み。左上=(px,py)、幅 240s、高さ 120s
function pdSpool(px,py,s,a=1,k=1){const o=(1-k)*70*s,w=22*s;pdPipe(px-o,py,px-o,py+120*s,w,a);pdPipe(px,py-o,px+240*s,py-o,w,a);pdPipe(px+240*s+o,py,px+240*s+o,py+120*s,w,a);
  if(k>.97){circ(px,py,w*.62,'#5a6a86',{a});circ(px+240*s,py,w*.62,'#5a6a86',{a})}}
function pdSparks(px,py,u,a=1){for(let i=0;i<9;i++){const p=((u*1.8)+rnd(i))%1,an=rnd(i+9)*Math.PI*2;circ(px+Math.cos(an)*p*34,py+Math.sin(an)*p*34-p*10,2.4*(1-p)+.6,i%2?GOLD2:'#fff',{a:a*(1-p),glow:GOLD,blur:8})}}
function pdFrame(px,py,w,h,a=1,col=DIM){const n=3;for(let i=0;i<=n;i++)line(px+w*i/n,py,px+w*i/n,py+h,col,4,{a});line(px,py,px+w,py,col,4,{a});line(px,py+h*.5,px+w,py+h*.5,col,3,{a})}
function pdRays(cx,cy,r,t,a=1){circ(cx,cy,r,GOLD2,{a,glow:GOLD,blur:30});for(let k=0;k<10;k++){const an=k/10*Math.PI*2+t*.3;line(cx+Math.cos(an)*(r+14),cy+Math.sin(an)*(r+14),cx+Math.cos(an)*(r+38),cy+Math.sin(an)*(r+38),GOLD,4,{a})}}
// 関東の各地（小窓）。sel=今日の行き先、p=進み
function pdMini(px,py,w,h,sel,p,a=1){rr(px,py,w,h,12,{fill:'rgba(8,16,30,.9)',stroke:'#3b4558',lw:2,a});txt('現場は関東の各地',px+w/2,py+16,17,DIM,{w:700,a});
  const C=[w*.3,h*.62],S=[[.78,.34],[.86,.74],[.58,.88],[.12,.3],[.5,.3],[.2,.9]];
  S.forEach((q,i)=>{const sx=px+w*q[0],sy=py+h*q[1],on=i===sel;line(px+C[0],py+C[1],sx,sy,on?GOLD:'rgba(147,160,181,.4)',on?3:1.5,{a,dash:on?null:[3,6]});circ(sx,sy,on?8:5,on?GOLD:DIM,{a,glow:on?GOLD:null})});
  circ(px+C[0],py+C[1],9,TEAL,{a,glow:TEAL});txt('会社',px+C[0],py+C[1]+22,15,TEAL,{w:900,a});
  if(p>0&&p<1){const q=S[sel],ex=px+w*q[0],ey=py+h*q[1],cx=pdL(px+C[0],ex,p),cy=pdL(py+C[1],ey,p);circ(cx,cy,6,'#fff',{a,glow:'#fff'})}}
function pdPin(px,py,col,a,kind){circ(px,py,24,'rgba(8,16,30,.97)',{a});circ(px,py,24,col,{stroke:1,lw:3,a,glow:col});
  if(kind===0)pdCrate(px-10,py-10,20,a);
  if(kind===1){circ(px-8,py-6,6,col,{a});circ(px+8,py-6,6,col,{a});line(px-16,py+12,px-1,py+12,col,4,{a});line(px+1,py+12,px+16,py+12,col,4,{a})}
  if(kind===2)check(px,py,22,col,a);
  if(kind===3)for(let i=0;i<6;i++){const an=i/6*Math.PI*2;line(px+Math.cos(an)*4,py+Math.sin(an)*4,px+Math.cos(an)*14,py+Math.sin(an)*14,col,3,{a})}
  if(kind===4){x.save();x.globalAlpha*=a;x.strokeStyle=col;x.lineWidth=4;x.lineCap='round';x.beginPath();x.moveTo(px-14,py+8);x.lineTo(px-4,py-2);x.lineTo(px+14,py-2);x.moveTo(px-4,py-2);x.lineTo(px-4,py+10);x.stroke();x.restore();circ(px+16,py-6,4,col,{a})}}
function pdCrawl(px,gy,ph,a=1){const sw=Math.sin(ph)*8;x.save();x.globalAlpha*=a;x.lineCap='round';x.strokeStyle=INK;x.lineWidth=8;x.beginPath();x.moveTo(px-62,gy-44);x.lineTo(px-4,gy-48);x.stroke();x.lineWidth=5.5;x.beginPath();x.moveTo(px-6,gy-46);x.lineTo(px+14+sw,gy-2);x.moveTo(px-62,gy-44);x.lineTo(px-80-sw,gy-4);x.moveTo(px-6,gy-46);x.lineTo(px-4-sw,gy-2);x.moveTo(px-62,gy-44);x.lineTo(px-66+sw,gy-4);x.stroke();
  x.fillStyle='#0a1526';x.beginPath();x.arc(px+10,gy-56,11,0,7);x.fill();x.lineWidth=3;x.stroke();x.fillStyle=GOLD2;x.beginPath();x.arc(px+9,gy-58,13.5,Math.PI*1.05,Math.PI*1.95);x.closePath();x.fill();x.restore();circ(px+22,gy-58,4,'#fff',{a,glow:GOLD2,blur:16})}

// ===== 1 題 =====
scene(6,'',TAGE,(u,d,t)=>{bgPlant(t);const a=seg(u,.5,1.5),p=ease(seg(u,1,5.4)),cx=640,cy=520,r=120;
  title('配管現場の一日','筆者の体験記から、仕事の流れを見る',a,{y:210,size:80,k:'配管溶接の講座 序章'});
  x.save();x.globalAlpha*=a;x.strokeStyle=TEAL;x.lineWidth=7;x.lineCap='round';x.shadowColor=TEAL;x.shadowBlur=14;x.beginPath();x.arc(cx,cy,r+22,-Math.PI/2,-Math.PI/2+p*Math.PI*2);x.stroke();x.restore();
  pdClock(cx,cy,r,6+p*11,a)},'warm');
cap(.8,5.6,'配管溶接の現場の一日を、時計の針にそって見ていく。');ev(.6,'ding');ev(1.2,'tick');

// ===== 2 朝 =====
scene(9,'朝 6 時に起きて、8 時にミーティング',TAGE,(u,d,t)=>{bgPlant(t);
  const a0=out(seg(u,.2,.8)),k=ease(seg(u,.4,3.6)),hh=6+2*ease(seg(u,.8,4.2));
  x.save();x.beginPath();x.roundRect(60,190,380,220,16);x.clip();x.globalAlpha=a0;
  const g=x.createLinearGradient(0,190,0,410);g.addColorStop(0,mix('#0a1226','#35588a',k));g.addColorStop(1,mix('#141830','#e09a62',k));x.fillStyle=g;x.fillRect(60,190,380,220);
  circ(250,pdL(450,300,k),34,'#FFE9B0',{glow:'#FFD77A',blur:36});
  for(let i=0;i<9;i++){const bx=60+i*44,bh=60+rnd(i+30)*90;x.fillStyle='#070b14';x.fillRect(bx,410-bh,40,bh);for(let r=0;r<3;r++)for(let c=0;c<2;c++)if(rnd(i*7+r*3+c)>.45){x.fillStyle='rgba(239,221,154,'+(.85*(1-k*.85))+')';x.fillRect(bx+8+c*16,410-bh+10+r*20,9,9)}}
  x.restore();rr(60,190,380,220,16,{stroke:GREEN,lw:3,a:a0});
  pdClock(250,520,68,hh,a0);
  for(let i=0;i<3;i++){const p=((u*1.6)+i/3)%1;ring(250,520,74+p*28,GOLD,(1-p)*.8*(1-seg(u,1.2,1.8))*a0,3)}
  txt(hh<7.97?'6時：起きる':'8時：ミーティング',250,622,26,GOLD,{w:900,a:a0});
  const FX=[500,570,640,710,780];
  FX.forEach((fx,i)=>{const m=ease(seg(u,3.8+i*.12,5.4)),mx=pdL(1120+i*70,fx,m);pdMan(mx,548,{s:1.15,ph:m<1&&m>0?u*10:0,f:m<1?-1:(i<2?1:-1),a:a0*seg(u,3.8+i*.12,4.4),hc:i===2?GOLD:GOLD2})});
  rr(550,550,180,14,4,{fill:'#3b4558',a:a0*seg(u,4.8,5.4)});line(566,564,566,612,'#3b4558',6,{a:a0*seg(u,4.8,5.4)});line(714,564,714,612,'#3b4558',6,{a:a0*seg(u,4.8,5.4)});rr(600,538,90,12,2,{fill:PAPER,a:a0*seg(u,5,5.6)});
  txt('筆者',640,418,22,GOLD,{w:900,a:seg(u,5.4,5.9)});
  // 道が二つに分かれる
  const B1=[[780,570],[900,570],[960,470],[1005,418]],B2=[[780,570],[900,570],[960,610],[1005,648]];
  path([[780,570],[900,570]],seg(u,6.3,6.9),DIM,5);path(B1,seg(u,6.9,7.8),GOLD,5);path(B2,seg(u,6.9,7.8),BLUE,5);
  const wp=ease(seg(u,7,8.6));if(u>7&&u<8.9){const q1=along(B1,wp),q2=along(B2,wp);pdMan(q1[0],q1[1],{s:.55,ph:u*12,a:.85});pdMan(q2[0],q2[1],{s:.55,ph:u*12,a:.85,col:BLUE})}
  rr(1010,388,230,60,12,{fill:'rgba(8,16,30,.95)',stroke:GOLD,lw:3,a:seg(u,7.6,8.2)});txt('現場に直行する日',1125,418,24,GOLD,{w:900,a:seg(u,7.6,8.2)});
  rr(1010,620,250,60,12,{fill:'rgba(8,16,30,.95)',stroke:BLUE,lw:3,a:seg(u,7.8,8.4)});txt('自社で内作・材料拾い',1135,650,22,BLUE,{w:900,a:seg(u,7.8,8.4)});
  pdWay(0);pdNote('時刻は筆者の記憶にもとづく目安',seg(u,5,5.6))},'bright');
cap(.4,3.8,'筆者の体験では、朝は 6 時に起きた。');cap(4,6.3,'8 時には、自社でミーティング。');cap(6.5,8.8,'そのあと、日によって行き先が分かれた。');ev(.6,'wake');ev(4.4,'tick');ev(5.4,'tick');ev(7.2,'whoosh');

// ===== 3 直行の日：着く・入構・搬入 =====
scene(13,'直行の日：着いて、入構して、搬入する',TAGE,(u,d,t)=>{bgPlant(t);pdGround(1);
  const a0=out(seg(u,.2,.8)),drive=ease(seg(u,1.2,5)),inn=ease(seg(u,8.2,9.6)),vx=60+280*drive+300*inn,spin=vx/23;
  pdMini(930,180,310,135,2,drive<1?drive:0,a0);
  // 工場
  rr(940,350,300,210,6,{stroke:DIM,lw:3,a:a0});rr(1190,300,36,52,3,{stroke:DIM,lw:3,a:a0});rr(1080,470,60,90,3,{stroke:DIM,lw:2.5,a:a0});txt('工場や現場',1090,380,22,DIM,{w:700,a:a0});
  // 会社
  rr(30,430,140,130,6,{stroke:TEAL,lw:3,a:a0*(1-seg(u,4.6,5.4)*.5)});txt('会社',100,412,22,TEAL,{w:700,a:a0});
  // 時計と「時間どおり」
  const hit=seg(u,4.9,5.3);pdClock(130,265,56,8+.5*drive,a0,GOLD2,.5,hit);if(hit>.5)check(130,265,30,GREEN,hit);
  pill('時間どおりに着く',130,345,GREEN,{a:hit,size:21});
  // 安全の板
  const bd=seg(u,5.4,6);rr(430,230,210,150,12,{fill:'rgba(8,16,30,.95)',stroke:TEAL,lw:3,a:bd});line(535,380,535,560,DIM,5,{a:bd});
  txt('入る前に',535,258,22,TEAL,{w:900,a:bd});
  [['安全の教育'],['安全の確認']].forEach((r,i)=>{const yy=300+i*40,tk=seg(u,5.9+i*.8,6.4+i*.8);rr(452,yy-14,28,28,5,{stroke:TEAL,lw:2.5,a:bd});txt(r[0],494,yy+1,24,INK,{al:'left',w:700,a:bd});if(tk>0)check(466,yy+1,20,GREEN,tk)});
  // 遮断棒
  const bar=ease(seg(u,7.4,8.3));rr(716,470,18,90,4,{fill:'#3b4558',a:a0});const ang=Math.PI+bar*Math.PI/2,bx=725,by=478;
  line(bx,by,bx+Math.cos(ang)*140,by+Math.sin(ang)*140,RED,12,{a:a0});line(bx,by,bx+Math.cos(ang)*140,by+Math.sin(ang)*140,INK,12,{a:a0,dash:[14,28]});circ(bx,by,9,DIM,{a:a0});
  pdWord('入構','にゅうこう',850,396,GOLD,seg(u,7.4,8)*(1-seg(u,10.4,11)));
  // 荷台
  const rem=[0,1,2].map(i=>seg(u,9.4+i*1.1,9.6+i*1.1));
  pdVan(vx,560,spin,a0);
  [0,1,2].forEach(i=>{if(rem[i]<.05)pdCrate(vx+120-i*46,458,38,a0)});
  pill('前の日に積んだ材料',210,400,GOLD,{a:seg(u,.6,1.2)*(1-seg(u,3.6,4.2)),size:22});
  // 搬入
  const rk=[[990,522],[1034,522],[1012,484]];rr(960,560-8,250,10,3,{fill:'#3b4558',a:a0});line(970,560,970,520,'#3b4558',4,{a:a0});line(1200,560,1200,520,'#3b4558',4,{a:a0});
  let mx=850,carrying=false,mph=0;
  for(let i=0;i<3;i++){const t0=9.4+i*1.1,kk=(u-t0)/1.1;if(kk>=0&&kk<.5){mx=pdL(850,1000,kk/.5);carrying=true;mph=u*14}else if(kk>=.5&&kk<1){mx=pdL(1000,850,(kk-.5)/.5);mph=u*14}else if(kk>=1&&i===2)mx=850}
  for(let i=0;i<3;i++){const t0=9.4+i*1.1,kk=(u-t0)/1.1;if(kk>=.5)pdCrate(rk[i][0],rk[i][1],38,a0);else if(kk>=0&&kk<.5){const cx=mx+8,cy=600-60;pdCrate(cx,cy,34,a0)}}
  if(u>9)pdMan(mx,600,{s:.9,carry:carrying,ph:mph,f:carrying?1:-1,a:a0});
  pdWord('搬入','はんにゅう',1105,442,GREEN,seg(u,9.6,10.2));
  pill('筆者の見立て：運転も、仕事の中心にある技術かもしれない',640,646,GOLD,{a:seg(u,10.8,11.5),size:22});
  pdWay(1);pdNote('時刻は筆者の記憶にもとづく目安',seg(u,5,5.6))},'road');
cap(.4,4.8,'現場は関東の各地。前の日に積んだ材料を、ワンボックス車で運ぶ。');cap(5.2,8.6,'着いたら、入る前に安全を確認する。敷地に入ることが「入構」。');cap(8.8,12.6,'そして荷物を、作業する場所へ運び入れる。これが「搬入」。');ev(1.4,'whoosh');ev(5.1,'ok');ev(6.4,'tick');ev(7.2,'tick');ev(7.8,'blip');ev(9.8,'thud');ev(10.9,'thud');ev(12,'thud');

// ===== 4 内作の日 =====
scene(12,'自社の日：内作と材料拾い、午後から現場へ',TAGE,(u,d,t)=>{bgPlant(t);pdGround(1);
  const a0=out(seg(u,.2,.8)),h=8+5*seg(u,.5,9.5),a1=a0*(1-seg(u,7,7.8)),a2=seg(u,7.2,7.8);
  pdClock(110,260,52,h,a0,GOLD2);txt(h<12?'午前':'午後',110,334,26,GOLD,{w:900,a:a0});
  // --- 前半：内作
  const k=ease(seg(u,1.2,3.6));rr(120,540,460,16,4,{fill:'#3b4558',a:a1});line(150,556,150,600,'#3b4558',6,{a:a1});line(550,556,550,600,'#3b4558',6,{a:a1});
  pdSpool(230,390,1.25,a1,k);if(u>3.3&&u<4.6){pdSparks(230,390,u,a1);pdSparks(530,390,u+.3,a1)}
  pdWord('内作','ないさく',380,320,TEAL,a1*seg(u,1.4,2));pill('現場に持ち込む前に、先に組み立てておく',360,646,TEAL,{a:a1*seg(u,3.6,4.2),size:21});
  pdMan(625,600,{s:1.1,f:-1,ph:u*3,a:a1});
  // --- 前半：材料拾い
  const sh=seg(u,4.2,4.8);for(const by of[440,520])rr(740,by,230,10,3,{fill:'#3b4558',a:a1*sh});line(745,400,745,560,'#3b4558',5,{a:a1*sh});line(965,400,965,560,'#3b4558',5,{a:a1*sh});
  const SP=[[760,396],[816,396],[872,396],[760,476],[816,476],[872,476]],ST=[[1040,516],[1092,516],[1066,472]];
  let mx2=870,car2=false,mph2=0;
  for(let i=0;i<3;i++){const t0=4.6+i*.8,kk=(u-t0)/.8;if(kk>=0&&kk<.5){mx2=pdL(870,1040,kk/.5);car2=true;mph2=u*14}else if(kk>=.5&&kk<1){mx2=pdL(1040,870,(kk-.5)/.5);mph2=u*14}}
  [0,1,2].forEach(i=>{const t0=4.6+i*.8,kk=(u-t0)/.8;if(kk<0)pdCrate(SP[i][0],SP[i][1],44,a1*sh);else if(kk<.5)pdCrate(mx2+10,600-76,40,a1);else pdCrate(ST[i][0],ST[i][1],44,a1)});
  [3,4,5].forEach(i=>pdCrate(SP[i][0],SP[i][1],44,a1*sh));
  if(u>4.4)pdMan(mx2,600,{s:1.1,carry:car2,ph:mph2,f:car2?1:-1,a:a1});
  rr(1020,552,160,8,3,{fill:'#3b4558',a:a1*sh});
  pdWord('材料拾い','ざいりょうひろい',1100,350,GOLD,a1*seg(u,4.6,5.2));
  pill('翌日に使う材料を、集めて積む',960,646,GOLD,{a:a1*seg(u,5.6,6.2),size:21});
  // --- 後半：午後、現場へ
  const dr=ease(seg(u,7.6,10.2)),vx=pdL(60,540,dr),rise=ease(seg(u,10.2,11.5)),sx=pdL(vx+14,900,rise),sy=pdL(560-112-66,380,rise),ss=pdL(.55,1,rise);
  rr(30,430,140,130,6,{stroke:TEAL,lw:3,a:a2});txt('会社',100,412,22,TEAL,{w:700,a:a2});
  rr(790,330,450,230,6,{stroke:DIM,lw:3,a:a2});txt('現場',1015,355,22,DIM,{w:700,a:a2});
  for(const px of[900,1140]){rr(px-14,500,28,60,3,{fill:'#3c4a62',stroke:DIM,lw:2,a:a2});rr(px-20,494,40,10,3,{fill:'#7f93b3',a:a2})}
  const fit=seg(u,11.3,11.6);rr(886,380,268,126,10,{stroke:GOLD,lw:2.5,dash:[8,8],a:a2*(1-fit)*(.5+.5*Math.sin(t*6))*seg(u,9.6,10)});
  if(u>10.1&&u<11.5)line(sx+120*ss,0,sx+120*ss,sy-12*ss,DIM,2,{a:a2});
  pdVan(vx,560,vx/23,a2);if(a2>0)pdSpool(sx,sy,ss,a2,1);
  if(fit>0){ring(1020,380+60,60+fit*30,GOLD,(1-fit)*.9,3)}
  pill('午後から現場へ',330,640,BLUE,{a:a2*seg(u,8,8.6),size:22});
  pdWay(1);pdNote('時刻は筆者の記憶にもとづく目安',seg(u,.5,1.1))},'warm');
cap(.4,4.4,'自社に残る日は、まず内作。現場に持ち込む前に、工場などで先に組み立てる。');cap(4.6,7,'そして材料拾い。翌日に使う材料を、集めて積み込む。');cap(7.4,11.8,'そのあと、午後から現場へ。組み立てた物を持っていく。');ev(2.6,'tick');ev(3.4,'blip');ev(5,'thud');ev(5.8,'thud');ev(6.6,'thud');ev(7.8,'whoosh');ev(11.4,'ok');

// ===== 5 いろいろな現場 =====
scene(13,'昼の現場・夜勤・夜にしか入れない屋根裏',TAGE,(u,d,t)=>{bgPlant(t);
  const A=win(u,.2,4.5,.4),B=win(u,4.2,8.6,.4),C=Math.min(seg(u,8.4,9),1);
  // A 昼：新築、太陽、汗
  if(A>0){x.save();x.globalAlpha=A*.9;const sg=x.createLinearGradient(0,0,0,560);sg.addColorStop(0,'#1f4a82');sg.addColorStop(1,'#d9a66a');x.fillStyle=sg;x.fillRect(0,0,W,560);x.restore();
    for(let i=0;i<4;i++){const cxx=((u*14+i*340)%1500)-150;x.save();x.globalAlpha=A*.28;x.fillStyle='#fff';x.beginPath();x.ellipse(cxx,230+i*37%90,90,22,0,0,7);x.ellipse(cxx+50,218+i*37%90,60,24,0,0,7);x.fill();x.restore()}pdRays(1030,300,44,t,A);
    pdFrame(220,330,560,230,A,'#eef3ff');pdFrame(300,230,400,100,A,'#eef3ff');line(0,560,W,560,'rgba(92,195,199,.45)',2,{a:A});
    pdMan(520,560,{s:1.2,a:A,up:u%1<.5});for(let i=0;i<5;i++){const p=((u*.9)+i/5)%1;circ(528+Math.sin(i*2)*18,455+p*60,3.2,'#9fd2ff',{a:A*(1-p)})}
    for(let i=0;i<5;i++){const q=(u*.5+i/5)%1;circ(250+i*130,360+Math.sin(i*3)*30,2+q*2,GOLD2,{a:A*Math.sin(q*Math.PI)*.8,glow:GOLD})}
    pill('昼の現場：太陽を浴びて、汗をかく',640,200,GOLD,{a:A,size:26});pill('筆者の感じ方：新築の現場が、いちばんよかった',640,640,GREEN,{a:A*seg(u,2.2,3),size:23})}
  // B 夜勤：ボイラー
  if(B>0){x.save();x.globalAlpha=B*.8;x.fillStyle='#02050c';x.fillRect(0,0,W,H);x.restore();circ(1080,280,34,'#EFE3B8',{a:B,glow:GOLD2,blur:30});circ(1068,272,34,'#02050c',{a:B});
    for(let i=0;i<30;i++)circ(rnd(i)*W,rnd(i+50)*300+40,rnd(i+7)*1.4+.4,'#dfe8ff',{a:B*(.3+.5*Math.abs(Math.sin(t+i)))});
    line(0,580,W,580,'rgba(92,195,199,.35)',2,{a:B});
    const rep=seg(u,7,7.8),lc=mix(RED,GREEN,rep),pu=rep<1?(.5+.5*Math.sin(u*9)):1;
    rr(520,340,260,240,26,{fill:'rgba(8,16,30,.96)',stroke:BLUE,lw:3.5,a:B});for(const px of[560,740])rr(px-10,300,20,44,3,{fill:'#3c4a62',stroke:DIM,lw:2,a:B});
    circ(650,410,40,'#0a1526',{a:B});circ(650,410,40,DIM,{stroke:1,lw:3,a:B});line(650,410,650+Math.cos(-2+rep*2.2)*30,410+Math.sin(-2+rep*2.2)*30,INK,4,{a:B});
    circ(650,510,22,lc,{a:B*(.55+.45*pu),glow:lc,blur:26});txt(rep<1?'緊急':'直った',650,553,24,lc,{w:900,a:B});
    if(rep<1)for(let i=0;i<3;i++){const p=((u*1.2)+i/3)%1;ring(650,510,24+p*40,RED,(1-p)*.7*B,3)}
    pdMan(430,580,{s:1.2,a:B,up:rep<1&&Math.sin(u*8)>0,ph:0});
    pill('夜勤：緊急のボイラーの修復',640,200,BLUE,{a:B,size:26});if(rep>.9)check(900,470,40,GREEN,B*seg(u,7.4,7.8))}
  // C 屋根裏
  if(C>0){const cp=ease(seg(u,8.8,12.6)),px=pdL(210,860,cp),gy=560;x.save();x.globalAlpha=C;x.fillStyle='#02050c';x.fillRect(0,0,W,H);x.restore();
    x.save();x.globalAlpha=C;x.strokeStyle=RED;x.lineWidth=4;x.beginPath();x.moveTo(50,360);x.lineTo(640,250);x.lineTo(1230,360);x.stroke();x.restore();
    for(const pxx of[160,400,640,880,1120])line(pxx,563,pxx,360-(110-Math.abs(pxx-640)/5.4),'#2a3447',5,{a:C});
    line(50,563,1230,563,DIM,4,{a:C});for(let i=0;i<14;i++)line(90+i*85,563,90+i*85+40,563,'#3b4558',8,{a:C});
    // 床の黒カビ・ゴミ（光が当たると見える）
    const lit=wx=>{const dx=wx-(px+30);return seg(dx,0,50)*(1-seg(dx,260,330))};
    [[470,0],[690,1],[880,2],[1060,3]].forEach(m=>{const l=.12+.88*lit(m[0]);x.save();x.globalAlpha=C*l;x.fillStyle='#0b1a12';x.beginPath();x.ellipse(m[0],555,56,10,0,0,7);x.fill();x.strokeStyle='#2c5a3f';x.lineWidth=2;x.stroke();for(let q=0;q<7;q++){circ(m[0]-40+rnd(q+m[1]*9)*80,553+rnd(q+3)*4,3+rnd(q+1)*3,'#04100a')}x.restore();if(lit(m[0])>.5)txt('黒カビ',m[0],590,22,GREEN,{w:900,a:C*lit(m[0])})});
    for(let q=0;q<9;q++){const wx=300+rnd(q+40)*850;const l=.1+.9*lit(wx);x.save();x.globalAlpha=C*l;x.fillStyle='#1a1410';x.beginPath();x.ellipse(wx,557,6,3,0,0,7);x.fill();x.restore()}
    // 懐中灯の光と粉塵
    const hx=px+22,hy=gy-58;x.save();x.globalAlpha=C;const lg=x.createLinearGradient(hx,0,hx+340,0);lg.addColorStop(0,'rgba(255,240,180,.38)');lg.addColorStop(1,'rgba(255,240,180,0)');x.fillStyle=lg;x.beginPath();x.moveTo(hx,hy);x.lineTo(hx+340,hy-120);x.lineTo(hx+340,gy+4);x.closePath();x.fill();x.restore();
    for(let q=0;q<90;q++){const pr=rnd(q+70),wx=hx+14+pr*320,top=hy-120*pr,range=(gy-4)-top,fr=((u*.2*(.5+rnd(q+3))+rnd(q+9))%1),wy=top+fr*range,sway=Math.sin(u*1.7+q)*6;circ(wx+sway,wy,1.4+rnd(q+5)*1.8,'#fff',{a:C*(.35+.65*Math.abs(Math.sin(u*2.6+q)))*(1-pr*.45)})}
    pdCrawl(px,gy,u*5,C);
    pill('夜にしか入れない屋根裏：カビとほこりとたたかう',640,200,RED,{a:C,size:26});
    pill('這いながら考えていた。ロボットの進化に期待した',640,640,GOLD,{a:C*seg(u,11.2,12),size:23})}
  if(A<.01&&B<.01&&C<.01){}
  pdWay(2)},'deep');
cap(.4,4.3,'昼は太陽を浴びて汗をかく。新築の現場が、いちばんよかった。');cap(4.5,8.3,'緊急のボイラーの修復で、夜勤になることもあった。');cap(8.8,12.8,'夜にしか入れない屋根裏。ライトに、ほこりが粉雪のように映えた。');ev(.6,'tick');ev(4.6,'alarm');ev(7.2,'ok');ev(8.8,'tick');ev(11.4,'tick');

// ===== 6 休憩：体力の曲線 =====
scene(10,'休憩は、一日の命綱',TAGE,(u,d,t)=>{bgPlant(t);
  const X0=110,X1=1170,hx=hh=>X0+(hh-6)/11*(X1-X0),hp=6+11*seg(u,.7,7.6),a0=out(seg(u,.2,.8));
  const K=[[6,1],[10,.3],[10.4,.85],[12,.28],[12.4,.9],[15,.25],[15.4,.7],[17,.2]];
  const S=hh=>{for(let i=0;i<K.length-1;i++)if(hh<=K[i+1][0]){const f=(hh-K[i][0])/(K[i+1][0]-K[i][0]);return K[i][1]+(K[i+1][1]-K[i][1])*f}return K[K.length-1][1]};
  const Y=v=>450-v*210;
  line(X0,450,X1,450,DIM,2,{a:a0});line(X0,450,X0,236,DIM,2,{a:a0});txt('体力',X0+8,232,22,DIM,{al:'left',w:900,a:a0});
  for(const hh of[6,8,10,12,15,17])txt(hh+'時',hx(hh),476,20,DIM,{w:700,a:a0});
  for(const hh of[10,12,15]){const on=seg(hp,hh-.05,hh+.05);line(hx(hh),240,hx(hh),450,GOLD,2,{a:.5*on,dash:[4,8]});txt('休憩',hx(hh),222,24,GOLD,{w:900,a:on})}
  // 曲線
  for(let hh=6;hh<hp-.001;hh+=.05){const h2=Math.min(hp,hh+.05),v=S(hh),v2=S(h2);line(hx(hh),Y(v),hx(h2),Y(v2),mix(RED,GREEN,(v+v2)/2*1.1),6,{a:a0,glow:mix(RED,GREEN,v),blur:8})}
  circ(hx(hp),Y(S(hp)),8,'#fff',{a:a0*(hp<17?1:0),glow:'#fff'});
  // 時間の帯と作業者
  rr(X0,510,X1-X0,12,6,{fill:'rgba(147,160,181,.2)',a:a0});rr(X0,510,Math.max(0,hx(hp)-X0),12,6,{fill:TEAL,a:a0*.8});
  let br=-1;for(const hh of[10,12,15])if(hp>=hh&&hp<hh+.4)br=hh;const sleepy=br===10||br===12;
  const wx=hx(hp);
  if(br>0&&hp<17){pdMan(wx-30,628,{s:1,rot:Math.PI/2,sleep:sleepy,a:a0});if(sleepy){zz(wx+60,600,u+br,1);txt('ぐっすり',wx+30,562,28,GREEN,{w:900,a:seg(u,.7,1)})}}
  else if(hp<17){pdMan(wx,640,{s:1,ph:u*12,a:a0});if(S(hp)<.5)for(let i=0;i<3;i++){const p=((u*1.2)+i/3)%1;circ(wx+14,590+p*40,3,'#9fd2ff',{a:(1-p)})}}
  else pdMan(wx,640,{s:1,a:a0,up:true});
  txt('終わり',hx(17)-52,548,22,TEAL,{w:900,a:seg(hp,16.95,17.05)});
  pill('たくさん食べて、寝れば、なんとかなる',560,586,GREEN,{a:seg(u,8.2,8.9),size:23});
  pdWay(3);pdNote('図は説明用のイメージ。時刻は記憶にもとづく目安。休憩の長さは不明',a0)},'cool');
cap(.4,4.4,'朝 6 時起きで動き回る一日。10 時、12 時、15 時の休憩が命綱だ。');cap(4.6,8,'10 時と 12 時の休憩では、ぐっすり眠った。');cap(8.2,9.8,'たくさん食べて寝れば、なんとかなる。');ev(2.4,'dn');ev(3.2,'up');ev(4.2,'dn');ev(5,'up');ev(6.2,'dn');ev(6.8,'up');ev(7.8,'ok');

// ===== 7 寝すぎた日 =====
scene(11,'15 時の休憩で、寝すぎた日',TAGE,(u,d,t)=>{bgPlant(t);pdGround(1);
  const a0=out(seg(u,.2,.8)),mh=15+(2/3)*ease(seg(u,1.4,5)),wk=seg(u,5,5.4),run=ease(seg(u,5.9,8.4)),G=560;
  // 現場
  pdFrame(40,330,290,230,a0,TEAL);const noise=(1-seg(u,1.2,2.4))*a0;for(let i=0;i<3;i++){const p=((u*1.4)+i/3)%1;ring(190,470,20+p*70,GOLD,(1-p)*.7*noise,3)}
  // 日差し
  pdRays(1130,262,36,t,a0*.9);
  // トラック：荷台の日陰
  const tx=640;rr(tx,G-110,330,22,4,{fill:'rgba(8,16,30,.97)',stroke:BLUE,lw:3,a:a0});rr(tx+330,G-150,100,120,12,{fill:'rgba(8,16,30,.97)',stroke:BLUE,lw:3,a:a0});rr(tx+345,G-136,64,40,5,{fill:'rgba(127,168,245,.25)',a:a0});
  x.save();x.globalAlpha=a0*.55;x.fillStyle='#000';x.fillRect(tx+8,G-88,320,88);x.restore();
  for(const wx of[tx+60,tx+380]){circ(wx,G-30,30,'#05080e',{a:a0});circ(wx,G-30,30,DIM,{stroke:1,lw:3,a:a0});circ(wx,G-30,10,DIM,{a:a0})}
  // 針
  pdClock(640,262,62,mh,a0,GOLD2);txt(wk<.5?'15時の休憩':'15:40',640,352,wk<.5?28:54,wk<.5?GREEN:GOLD,{w:900,a:a0,glow:wk>.5?GOLD:null});
  // 寝る → 起きる → 走る
  const px=pdL(tx+130,tx+80,0);
  if(u<5.9){const lay=1-wk;if(lay>.01)pdMan(tx+110,G-14,{s:1,rot:Math.PI/2*lay,sleep:true,a:a0});else pdMan(tx+110,G,{s:1,a:a0});if(lay>.5)zz(tx+215,G-70,u,a0*lay);
    if(wk>0&&wk<1)txt('！',tx+110,G-130,48,RED,{w:900,a:Math.sin(wk*Math.PI)})}
  else{const rx=pdL(tx+110,400,run);pdMan(rx,G,{s:1,ph:u*16,f:-1,a:a0});if(run<1)for(let i=0;i<4;i++){const p=((u*2)+i/4)%1;circ(rx+30+p*40,G-6-p*10,6+p*8,'#8fa0b8',{a:(1-p)*.5})}}
  // 仲間
  const mt=seg(u,8.3,8.9);[130,200,270].forEach((mx,i)=>pdMan(mx,G,{s:1.15,f:1,grin:mt>.5,a:a0,hc:i===1?GOLD:GOLD2}));
  pill('お、そろそろ起きる頃だと思ってた',330,414,GOLD,{a:seg(u,8.9,9.5),size:23});
  pdWay(3);pdNote('時刻は筆者の記憶にもとづく目安。休憩の長さは不明',a0)},'warm');
cap(.4,4.8,'15 時の休憩。荷台の日陰に横になったら、泥のように眠り込んだ。');cap(5.1,8.2,'目が覚めると、現場がやけに静か。時計は 15 時 40 分。');cap(8.4,10.8,'走って戻ると、仲間がニヤニヤして迎えた。');ev(1.2,'tick');ev(5,'blip');ev(5.1,'alarm');ev(6.4,'whoosh');ev(8.6,'ding');ev(9.2,'tick');

// ===== 8 17 時のあと =====
scene(11,'17 時のあと：会社に戻って、廃材と材料拾い',TAGE,(u,d,t)=>{bgPlant(t);pdGround(1);
  const a0=out(seg(u,.2,.8)),ch=ease(seg(u,.3,1.4)),dr=ease(seg(u,1.6,3.4)),vx=pdL(40,370,dr);
  pdClock(110,262,52,16+ch,a0,GOLD2);txt(ch>.98?'17時：終わり':'',110,336,24,TEAL,{w:900,a:seg(u,1.3,1.8)});if(u>1.3&&u<1.9)ring(110,262,52+(u-1.3)*60,TEAL,1-(u-1.3)/.6);
  pdFrame(30,430,150,130,a0,TEAL);txt('現場',105,410,22,DIM,{w:700,a:a0});
  rr(850,440,120,120,6,{stroke:TEAL,lw:3,a:a0});txt('会社',910,420,22,TEAL,{w:700,a:a0});
  rr(990,490,90,70,6,{fill:'rgba(8,16,30,.95)',stroke:DIM,lw:3,a:a0});line(982,490,1088,490,DIM,5,{a:a0});txt('ごみ箱',1035,468,19,DIM,{w:700,a:a0});
  x.save();x.globalAlpha=a0;x.strokeStyle=GOLD;x.lineWidth=3;x.beginPath();x.moveTo(1120,480);x.lineTo(1182,430);x.lineTo(1244,480);x.lineTo(1244,560);x.lineTo(1120,560);x.lineTo(1120,480);x.stroke();x.restore();
  const lamp=seg(u,9.6,10.2);rr(1165,500,32,32,3,{fill:mix('#1a2233','#EFDD9A',lamp),a:a0,glow:lamp>.5?GOLD2:null});txt('家',1182,592,22,DIM,{w:700,a:a0});
  const sh=seg(u,4,4.6);for(const by of[440,500])rr(680,by,140,8,2,{fill:'#3b4558',a:sh});line(684,400,684,560,'#3b4558',5,{a:sh});line(816,400,816,560,'#3b4558',5,{a:sh});
  const SP=[[690,400],[736,400],[690,458],[736,458],[782,458]];
  const vanTop=[vx+110,560-116];
  for(let i=0;i<4;i++){const k=seg(u,3.5+i*.35,4.15+i*.35);if(k>0&&k<1){const q=k,px=pdL(vanTop[0],1035,q),py=pdL(vanTop[1],480,q)-Math.sin(q*Math.PI)*130;x.save();x.translate(px,py);x.rotate(q*9+i);pdPipe(-16,0,16,0,10,1);x.restore()}else if(k>=1){pdPipe(1010+i*10,538-i*6,1040+i*10,538-i*6,9,.9)}}
  pdVan(vx,560,vx/23,a0);
  const ld=[0,1,2,3,4].map(i=>seg(u,5+i*.7,5.55+i*.7));
  SP.forEach((q,i)=>{const k=ld[i];if(k<=0)pdCrate(q[0],q[1],40,sh);else if(k<1){const px=pdL(q[0],vx+10+i*32,k),py=pdL(q[1],444,k)-Math.sin(k*Math.PI)*80;pdCrate(px,py,40,1)}else pdCrate(vx+10+i*32,444,32,a0)});
  const mv=ease(seg(u,8.4,10.2)),mxx=u<8.4?650:pdL(650,1160,mv),working=u>4.6&&u<8.2;
  if(u>4.3)pdMan(mxx,600,{s:1.1,ph:mv>0&&mv<1?u*14:(working?Math.sin(u*3)*1.2:0),f:u<8.4?-1:1,carry:working&&(u*1.4%1)<.6,a:a0});
  pdWord('材料拾い','ざいりょうひろい',720,350,GOLD,seg(u,4.8,5.4)*(1-seg(u,8.3,8.8)));
  pill('廃材を捨てる',1035,410,GOLD2,{a:seg(u,3.6,4.1)*(1-seg(u,5.2,5.6)),size:22});
  pill('翌日に使う材料を、集めて積む（筆者の言葉）',640,636,GOLD,{a:seg(u,5.6,6.2)*(1-seg(u,8.4,8.9)),size:22});
  txt('図面から数量を数える「拾い出し」とは別の作業',640,670,18,DIM,{w:700,a:seg(u,6.4,7)*(1-seg(u,8.4,8.9))});
  pill('あしたの現場へ',vx+110,380,GREEN,{a:seg(u,9.2,9.8),size:24});
  pdWay(4);pdNote('時刻は筆者の記憶にもとづく目安',seg(u,.5,1.1))},'cool');
cap(.4,3.4,'17 時に仕事が終わる。会社に戻って、まず廃材を捨てる。');cap(4.6,8.4,'次に材料拾い。あすの現場で使う材料を、集めて車に積む。');cap(8.6,10.8,'そうして、帰宅した。');ev(1.2,'ok');ev(1.6,'whoosh');ev(3.8,'thud');ev(4.2,'thud');ev(4.7,'thud');ev(5.4,'tick');ev(6.1,'tick');ev(6.8,'tick');ev(7.5,'tick');ev(8.2,'tick');ev(10,'ding');

// ===== 9 一日に、仕事の全体 =====
scene(10,'一日に、仕事の全体がある',TAGO,(u,d,t)=>{bgPlant(t);
  const cx=640,cy=450,r=185,p=seg(u,1.2,8.2),a0=out(seg(u,.2,.8));
  circ(cx,cy,r,'rgba(8,16,30,.9)',{a:a0});circ(cx,cy,r,'#3b4558',{stroke:1,lw:3,a:a0});
  for(let i=0;i<12;i++){const an=i/12*Math.PI*2-Math.PI/2;line(cx+Math.cos(an)*(r-12),cy+Math.sin(an)*(r-12),cx+Math.cos(an)*r,cy+Math.sin(an)*r,DIM,2,{a:a0})}
  x.save();x.globalAlpha=a0;x.strokeStyle=TEAL;x.lineWidth=8;x.lineCap='round';x.shadowColor=TEAL;x.shadowBlur=12;x.beginPath();x.arc(cx,cy,r,-Math.PI/2,-Math.PI/2+p*Math.PI*2);x.stroke();x.restore();
  const han=-Math.PI/2+p*Math.PI*2;line(cx+Math.cos(han)*76,cy+Math.sin(han)*76,cx+Math.cos(han)*(r-26),cy+Math.sin(han)*(r-26),GOLD,5,{a:a0});
  txt('現場の',cx,cy-16,30,INK,{w:900,a:a0});txt('一日',cx,cy+26,44,GOLD,{w:900,a:a0,glow:GOLD});
  const PN=[[.04,'材料と図面を読む力','第 1〜3 章',TEAL,0],[.2,'元請と下請の中で、チームで働く','第 9 章',BLUE,1],[.38,'資格と安全の決まり','第 7・8 章',RED,2],[.62,'切る・合わせる・溶接・確かめる','第 4〜6 章',GOLD,3],[.92,'ロボットと AI で、変わりつつある','第 10 章',GREEN,4]];
  PN.forEach((q,i)=>{const on=seg(p,q[0],q[0]+.03),an=-Math.PI/2+q[0]*Math.PI*2,px=cx+Math.cos(an)*r,py=cy+Math.sin(an)*r;
    if(on<=0)return;const lx=cx+Math.cos(an)*(r+46),ly=cy+Math.sin(an)*(r+46),right=Math.cos(an)>=0;
    pdPin(px,py,q[3],on,q[4]);ring(px,py,26+(1-on)*30,q[3],on*(1-on)*3,3);
    txt(q[1],lx+(right?10:-10),ly-14,23,INK,{al:right?'left':'right',w:900,a:on});txt(q[2],lx+(right?10:-10),ly+16,21,q[3],{al:right?'left':'right',w:900,a:on})})},'deep');
cap(.5,5.6,'一日の流れには、この仕事の要素が、すべて入っている。');cap(5.8,9.6,'材料と図面、チーム、安全、溶接、そしてロボットと AI。');for(let i=0;i<5;i++)ev([1.6,2.6,4,5.8,7.6][i],'tick');

// ===== 10 3 種類の文と、3 つの注意 =====
scene(13,'3 種類の文と、読むときの注意',TAGR,(u,d,t)=>{bgPlant(t);
  const f1=1-seg(u,6.2,6.9),a0=out(seg(u,.2,.8));
  const BN=[[80,'体験記',GREEN,'筆者の個人の体験'],[480,'事実',BLUE,'出典と時点を付ける'],[880,'筆者の見立て',GOLD,'体験からの考え']];
  BN.forEach((b,i)=>{rr(b[0],300,320,240,14,{fill:'rgba(8,16,30,.94)',stroke:b[2],lw:3.5,a:f1*a0});rr(b[0],300,320,12,6,{fill:b[2],a:f1*a0});txt(b[1],b[0]+160,456,30,b[2],{w:900,a:f1*a0});txt(b[3],b[0]+160,502,21,INK,{w:700,a:f1*a0})});
  rr(500,326,280,64,10,{stroke:BLUE,lw:2,dash:[8,8],a:f1*a0*.7});txt('出典のある文が入る',640,358,20,BLUE,{w:700,a:f1*a0*.7});
  const SL=[['朝は 6 時に起きた',0,.8,GREEN],['休憩は 10・12・15 時',0,2.3,GREEN],['ロボットの職人は、ありうる',2,3.8,GOLD]];
  SL.forEach((s,i)=>{const k=ease(seg(u,s[2],s[2]+1)),bxx=BN[s[1]][0]+160,ty=pdL(180,i===0?324:i===1?372:324,k);const w=tw(s[0],21,900)+36;x.save();x.globalAlpha=f1*seg(u,s[2]-.3,s[2]);x.translate(bxx,ty+24);x.rotate((1-k)*(.2-i*.2));rr(-w/2,-20,w,40,8,{fill:PAPER});txt(s[0],0,1,21,'#1b2029',{w:900});x.restore();const lt=u-s[2]-1;if(lt>0&&lt<.6)ring(bxx,400,60+lt*100,s[3],(1-lt/.6)*f1,3)});
  pill('筆者の信念',1040,270,GOLD,{a:f1*seg(u,4.8,5.4),size:23});
  // 後半：3 つの「ちがう」
  const g=seg(u,6.9,7.4);
  const CD=[[60,TEAL],[460,GOLD],[860,RED]];CD.forEach((c,i)=>{const a=g*out(seg(u,6.9+i*1.7,7.6+i*1.7));rr(c[0],200,360,360,16,{fill:'rgba(8,16,30,.95)',stroke:c[1],lw:3,a});
    const cx=c[0]+180;
    if(i===0){// 3 つの別の現場
      for(let k=0;k<3;k++){const px=c[0]+60+k*120;rr(px-34,330,68,80,8,{stroke:DIM,lw:2.5,a});if(k===0)circ(px,350,12,GOLD,{a,glow:GOLD});if(k===1){circ(px+4,352,12,'#EFE3B8',{a});circ(px-2,350,12,'#0a1526',{a})}if(k===2){x.save();x.globalAlpha*=a;x.strokeStyle=RED;x.lineWidth=3;x.beginPath();x.moveTo(px-28,400);x.lineTo(px,362);x.lineTo(px+28,400);x.stroke();x.restore()}}
      txt('同じではない',cx,446,34,INK,{w:900,a});txt('体験記を、どの現場でも',cx,490,21,TEAL,{w:700,a});txt('同じと読まない',cx,518,21,TEAL,{w:700,a})}
    if(i===1){pdClock(cx,350,62,10.1+Math.sin(u*2)*.05,a,GOLD2);x.save();x.globalAlpha=a;x.translate(cx+50,440);x.rotate(-.2);rr(-48,-20,96,40,6,{stroke:RED,lw:3});txt('目安',0,1,24,RED,{w:900});x.restore();txt('図の時刻は、決まりごとではない',cx,502,21,GOLD,{w:700,a})}
    if(i===2){rr(cx-52,300,104,130,6,{fill:'#1c2431',stroke:RED,lw:3,a});for(let k=0;k<4;k++)line(cx-34,330+k*22,cx+34,330+k*22,DIM,3,{a});line(cx-70,290,cx+70,440,RED,6,{a:a*seg(u,10.3,10.9),glow:RED});line(cx+70,290,cx-70,440,RED,6,{a:a*seg(u,10.3,10.9),glow:RED});txt('作業の手引きにしない',cx,482,24,INK,{w:900,a});txt('教育・指示・手順に従う',cx,518,20,RED,{w:700,a})}
  })},'tense');
cap(.4,6,'文には 3 種類ある。体験記と、事実と、筆者の見立てだ。');cap(6.9,12.6,'読むときの注意。体験記も図の時刻も、どの現場でも同じではない。作業の手引きでもない。');ev(1.8,'tick');ev(3.2,'tick');ev(4.9,'ding');ev(7.4,'no');ev(9.1,'no');ev(10.8,'no');

// ===== 11 終 =====
scene(7,'',TAGE,(u,d,t)=>{endcard(u,t,'一日の流れに、仕事の全体がある。','配管の現場の一日：筆者の体験記より')},'bright');
cap(.8,6.5,'時刻も、現場も、人によってちがう。まずは一日の流れから、仕事をのぞいてみよう。');ev(2,'big');
