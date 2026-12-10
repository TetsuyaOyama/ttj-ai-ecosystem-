const TAGJ=['SHIPPING A FAB TOOL',GOLD];
// ---------- 台本内の小さな部品（tj 接頭辞）----------
const TJ_ST=['分ける','包む','運ぶ','国境','搬入','据付','立上げ'];
function tjNote(a=1){txt('図は説明用のイメージ',1244,702,15,DIM,{al:'right',w:700,a})}
// 下の道すじ（いま何段目か）
function tjTrack(k,a=1){const x0=200,sp=118,y=670;for(let i=0;i<7;i++){const px=x0+i*sp,on=i<k,cur=i===k;if(i<6)line(px,y,px+sp,y,on?GOLD:'#2c3850',3,{a:a*.8});circ(px,y,cur?9:6,cur?GOLD2:on?GOLD:'#2c3850',{a,glow:cur?GOLD:null});txt(TJ_ST[i],px,y+29,cur?28:23,cur?GOLD2:on?INK:DIM,{w:cur?900:700,a})}}
function tjCrate(cx,cy,w,h,a=1,col){col=col||GOLD;rr(cx-w/2,cy-h/2,w,h,4,{fill:'#2a2110',stroke:col,lw:3,a});line(cx-w/2,cy-h/2,cx+w/2,cy+h/2,col,1.5,{a:a*.45});line(cx+w/2,cy-h/2,cx-w/2,cy+h/2,col,1.5,{a:a*.45});const lw=Math.min(26,w*.2);rr(cx+w/2-lw-6,cy-h/2+6,lw,14,2,{fill:TEAL,a})}
// 製造装置（中心 cx,cy）。lit：目を覚ました度合い 0..1
function tjTool(cx,cy,w,h,a=1,o={}){const lit=o.lit??0,col=o.col||'#8793a8';rr(cx-w/2,cy-h/2,w,h,10,{fill:'#16233b',stroke:col,lw:3,a});
  rr(cx-w/2+w*.07,cy-h/2+h*.12,w*.5,h*.52,6,{fill:mix('#0b1730','#1f6670',lit),stroke:mix('#3a4a66',TEAL,lit),lw:2,a,glow:lit>.5?TEAL:null,blur:12});
  rr(cx+w*.14,cy-h/2+h*.12,w*.3,h*.76,6,{fill:'#12203a',stroke:'#3a4a66',lw:2,a});circ(cx+w*.29,cy-h/2+h*.26,Math.max(3,w*.028),mix('#3a4a66',GREEN,lit),{a,glow:lit>.5?GREEN:null});
  for(let i=0;i<3;i++)line(cx+w*.19,cy-h/2+h*.42+i*h*.12,cx+w*.39,cy-h/2+h*.42+i*h*.12,'#3a4a66',2,{a});
  rr(cx-w/2+w*.07,cy-h/2+h*.72,w*.5,h*.14,4,{fill:'#12203a',stroke:'#3a4a66',lw:2,a});
  rr(cx-w/2+8,cy+h/2,w*.12,6,2,{fill:'#6c7a92',a});rr(cx+w/2-8-w*.12,cy+h/2,w*.12,6,2,{fill:'#6c7a92',a})}
function tjKey(u,K){if(u<=K[0][0])return K[0][1];for(let i=0;i<K.length-1;i++){if(u<K[i+1][0])return K[i][1]+(K[i+1][1]-K[i][1])*ease(seg(u,K[i][0],K[i+1][0]))}return K[K.length-1][1]}
function tjSwap(p,pts,fr){p=clamp(p);let a=0;for(let i=0;i<fr.length;i++){if(p<=a+fr[i]||i===fr.length-1){const f=ease((p-a)/fr[i]);return[pts[i][0]+(pts[i+1][0]-pts[i][0])*f,pts[i][1]+(pts[i+1][1]-pts[i][1])*f,i,f]}a+=fr[i]}}
function tjFactory(px,py,col,a=1){rr(px-46,py-54,92,54,3,{fill:'#0b1730',stroke:col,lw:3,a});rr(px+14,py-88,22,36,2,{fill:'#0b1730',stroke:col,lw:3,a});for(let i=0;i<3;i++)rr(px-34+i*24,py-40,14,14,2,{fill:col,a:a*.6});circ(px+25,py-98,7,'#fff',{a:a*.12});circ(px+34,py-110,10,'#fff',{a:a*.08})}

// ===== 1 題 =====
scene(6,'',TAGJ,(u,d,t)=>{bgPlant(t);const a=seg(u,.5,1.5);
  title('製造装置の旅','工場から工場へ、揺らさず、濡らさず、汚さず',a,{y:230,size:80,k:'SHIPPING A FAB TOOL'});
  x.save();x.globalAlpha=a*.8;x.strokeStyle='rgba(127,168,245,.5)';x.lineWidth=3;x.beginPath();x.arc(640,1180,760,0,7);x.stroke();x.restore();
  const R=830,ph=Math.asin(400/R);x.save();x.globalAlpha=a;x.strokeStyle=GOLD2;x.lineWidth=3;x.setLineDash([3,12]);x.lineCap='round';x.beginPath();x.arc(640,1180,R,-Math.PI/2-ph,-Math.PI/2+ph);x.stroke();x.restore();
  tjFactory(240,534,GOLD,a);tjFactory(1040,534,TEAL,a);
  const p=ease(seg(u,1.4,5.2)),f=-ph+2*ph*p,px=640+R*Math.sin(f),py=1180-R*Math.cos(f);
  if(p>0&&p<1)ring(px,py-8,34+8*Math.sin(t*6),GOLD,.35*a,2);tjCrate(px,py-8,50,36,a)},'warm');
cap(1,5.6,'数十億円の精密機械を、地球の裏側の工場まで届ける。その旅には、独特の作法がある。');ev(.6,'ding');

// ===== 2 入口：本棚の引っ越し =====
function tjWall(px,py,w,h,a=1){rr(px,py,w,h,0,{fill:'#1b2a44',stroke:'#4a5f86',lw:3,a});x.save();x.beginPath();x.rect(px,py,w,h);x.clip();x.globalAlpha*=a*.35;x.strokeStyle='#4a5f86';x.lineWidth=2;for(let k=-h;k<w+h;k+=14){x.beginPath();x.moveTo(px+k,py+h);x.lineTo(px+k+h,py);x.stroke()}x.restore()}
function tjShelf(px,py,w,h,a=1){rr(px,py,w,h,6,{fill:'#2b2113',stroke:'#c9a06a',lw:3,a});const C=[TEAL,GOLD,RED,BLUE,GREEN];for(let r=0;r<2;r++){const yy=py+h*(r+1)/3;line(px+4,yy,px+w-4,yy,'#c9a06a',3,{a:a*.8});for(let b=0;b<6;b++){const bh=14+rnd(b+r*7)*14;rr(px+10+b*22,yy-bh-2,16,bh,2,{fill:C[(b+r)%5],a:a*.85})}}}
function tjSticker(px,py,a=1,col){circ(px,py,17,col||GOLD,{a});txt('①',px,py+1,24,'#1a1408',{w:900,a})}
scene(9,'入口 ＝ 大きな本棚の引っ越し',TAGJ,(u,d,t)=>{bgPlant(t);const FL=520,a0=seg(u,.2,.8);
  line(40,FL,1240,FL,DIM,2,{a:a0});tjWall(600,175,44,195,a0);line(600,370,644,370,GOLD,4,{a:a0});txt('玄関',622,556,30,DIM,{w:900,a:a0});
  // 本棚（上下 2 つの箱でできている）
  const mv=ease(seg(u,.5,2.1)),shake=u>2.1&&u<3.3?Math.sin(u*46)*5*(1-seg(u,2.1,3.3)):0,sp=ease(seg(u,3.3,3.9));
  const lx0=170+280*mv+shake,lowerX=tjKey(u,[[0,lx0],[4.5,lx0],[5.9,1010]]),lowerY=380;
  const upKey=u<5.2?[lx0,240-34*sp]:u<5.7?[lx0,240-34*sp+(380-206)*ease(seg(u,5.2,5.7))]:u<7.0?[lx0+(780-lx0)*ease(seg(u,5.9,7.0)),380]:[780,380];
  let ux=upKey[0],uy=upKey[1];if(u>=5.7&&u<5.9)ux=lx0;
  if(u>=7.2){const q=seg(u,7.2,8.4),pts=[[780,380],[780,214],[1010,214],[1010,240]],pp=along(pts,ease(q));ux=pp[0];uy=pp[1]}
  tjShelf(lowerX,lowerY,150,140,a0);tjShelf(ux,uy,150,140,a0);
  // 番号札（合わせ目の目印）
  const sa=seg(u,3.7,4.2);if(sa>0){tjSticker(lowerX+34,lowerY+14,sa);tjSticker(ux+34,uy+126,sa)}
  // ネジの袋
  const bagX=u<6.2?300:300+(960-300)*ease(seg(u,6.2,7.4)),bagY=590,ba=seg(u,3.6,4.2);
  if(ba>0){rr(bagX-40,bagY-28,80,56,12,{fill:'rgba(217,184,74,.14)',stroke:GOLD,lw:3,a:ba});txt('①',bagX,bagY-2,28,GOLD,{w:900,a:ba});txt('ネジ',bagX,bagY+20,17,INK,{w:700,a:ba})}
  for(let i=0;i<4;i++){const s=seg(u,3.7+i*.18,4.7+i*.18);if(s>0&&s<1){const fx=lowerX+20+i*34,fy=lowerY-2,q=s*s;circ(fx+(bagX-fx)*q,fy+(bagY-18-fy)*q-Math.sin(s*3.14)*40,5,GOLD,{glow:GOLD,blur:8})}}
  // 通らない
  const st=seg(u,2.1,2.5)*(1-seg(u,3.1,3.5));if(st>0){txt('通らない',360,205,44,RED,{w:900,a:st,glow:RED,blur:16});line(572,300,616,344,RED,6,{a:st,glow:RED});line(616,300,572,344,RED,6,{a:st,glow:RED})}
  txt('ばらす',360,205,44,GOLD,{w:900,a:win(u,3.5,5.6,.3),glow:GOLD,blur:16});
  txt('組み直せる',1010,205,44,GREEN,{w:900,a:seg(u,8.1,8.7),glow:GREEN,blur:16});if(u>8.2)check(1195,300,34,GREEN,seg(u,8.2,8.7));
  },'warm');
cap(.4,4.6,'引っ越しで、大きな本棚が玄関を通らない。ばらして、ネジは袋に分けて運ぶ。');cap(4.8,8.6,'製造装置の旅も、これとよく似ている。組み直す手がかりを残して、分けるのだ。');ev(2.2,'thud');ev(3.6,'tick');ev(7.8,'ok');

// ===== 3 分ける =====
const TJ_MC=[BLUE,TEAL,GREEN,GOLD,'#c9a0ff'],TJ_MN=['搬送部','処理室','ガスの箱','電源','制御'];
const TJ_M0=[[90,275,140,125],[230,275,140,125],[370,275,140,125],[90,400,210,125],[300,400,210,125]];
const TJ_M1=[[760,340],[890,340],[1020,340],[835,475],[1030,475]],TJ_MS=.78;
function tjMod(px,py,w,h,i,a=1,lab=1){rr(px,py,w,h,8,{fill:'#12203a',stroke:TJ_MC[i],lw:3,a,glow:null});rr(px+w*.08,py+h*.14,w*.34,h*.3,4,{fill:'#0b1730',stroke:TJ_MC[i],lw:1.5,a:a*.7});line(px+w*.55,py+h*.22,px+w*.9,py+h*.22,TJ_MC[i],2,{a:a*.5});line(px+w*.55,py+h*.38,px+w*.8,py+h*.38,TJ_MC[i],2,{a:a*.5});if(lab>0)txt(TJ_MN[i],px+w/2,py+h*.74,Math.round(h*.22),INK,{w:900,a:a*lab})}
scene(13,'分ける ＝ 大きすぎて、そのままでは運べない',TAGJ,(u,d,t)=>{bgPlant(t);const FL=525;
  const A1=1-seg(u,7.3,7.9),A2=seg(u,7.8,8.4);
  if(A1>0){x.save();x.globalAlpha=A1;
    line(40,FL,1240,FL,DIM,2);tjWall(560,200,44,145);line(560,345,604,345,GOLD,4);txt('扉',582,190,34,GOLD,{w:900,a:seg(u,.8,1.4)});
    const sep=ease(seg(u,3.3,4.0)),push=ease(seg(u,1.2,2.2))*50+(u>2.2&&u<3.3?Math.sin(u*46)*4*(1-seg(u,2.2,3.3)):0);
    const ORDER=[4,2,3,1,0],T0={};ORDER.forEach((m,i)=>T0[m]=4.1+i*.62);
    const draw=[];for(let m=0;m<5;m++){const o=TJ_M0[m],w=o[2],h=o[3];let cx=o[0]+w/2,cy=o[1]+h/2,sw=w,sh=h;const p=seg(u,T0[m],T0[m]+1.05);
      if(p<=0){const dx=(cx-300)*.07*sep,dy=(cy-400)*.07*sep;draw.push([m,cx+dx+push*(u<3.3?1:0),cy+dy,sw,sh,0])}
      else{const E=[545-w/2,FL-h/2],P=[640+w/2,FL-h/2],F=TJ_M1[m],pts=[[cx+(cx-300)*.07+50,cy+(cy-400)*.07],E,P,F];const r=tjSwap(p,pts,[.3,.3,.4]);let k=0;if(r[2]===2)k=r[3];else if(r[2]>2)k=1;sw=w+(w*TJ_MS-w)*k;sh=h+(h*TJ_MS-h)*k;draw.push([m,r[0],r[1],sw,sh,1])}}
    draw.sort((p,q)=>p[5]-q[5]);draw.forEach(g=>tjMod(g[1]-g[3]/2,g[2]-g[4]/2,g[3],g[4],g[0],1,seg(u,3.5,4)));
    const st=seg(u,2.0,2.4)*(1-seg(u,3.1,3.5));if(st>0){txt('そのままでは通らない',300,225,38,RED,{w:900,a:st,glow:RED,blur:16});line(570,360,596,386,RED,6,{a:st,glow:RED});line(596,360,570,386,RED,6,{a:st,glow:RED})}
    const sa=win(u,3.5,7.0,.3);txt('いくつにも分ける',300,225,38,GOLD,{w:900,a:sa,glow:GOLD,blur:16});
    x.restore()}
  if(A2>0){x.save();x.globalAlpha=A2;
    x.save();x.translate(640,520);x.scale(1.25,1.25);x.translate(-640,-430);
    // 接続口の拡大：1 つのモジュール
    rr(470,360,340,140,12,{fill:'#12203a',stroke:TEAL,lw:3.5});rr(500,385,130,60,6,{fill:'#0b1730',stroke:TEAL,lw:2,a:.8});line(660,400,780,400,TEAL,2,{a:.5});line(660,425,750,425,TEAL,2,{a:.5});txt('処理室',640,475,26,INK,{w:900,a:.9});
    const PX=[540,640,740],PC=[GOLD,GREEN,BLUE],off=ease(seg(u,8.3,9.2)),capT=[10.3,10.45,10.6];
    for(let i=0;i<3;i++){const px=PX[i];
      // ケーブル：つながったまま上へ伸び、外されて持ち上がる
      const cy=240-off*0,top=250-off*22,sw=Math.sin(t*2+i)*3*off;
      const cab=seg(u,8.0,8.4);if(cab>0){x.save();x.globalAlpha=cab;x.strokeStyle=PC[i];x.lineWidth=7;x.lineCap='round';x.beginPath();x.moveTo(px,360-off*40);x.quadraticCurveTo(px+sw,305-off*30,px+sw*1.5,top);x.stroke();x.restore();rr(px+sw*1.5-14,top-20,28,22,5,{fill:'#0b1730',stroke:PC[i],lw:2.5,a:cab});
        const tg=seg(u,8.8,9.3);if(tg>0){rr(px+sw*1.5+6,top-6,44,34,6,{fill:'#1c2431',stroke:GOLD,lw:2.5,a:tg,glow:GOLD,blur:8});txt(String(i+1),px+sw*1.5+28,top+12,26,GOLD,{w:900,a:tg})}}
      // 口
      const hole=seg(u,8.6,9.0);circ(px,360,23,'#05080e',{a:hole});circ(px,360,23,PC[i],{stroke:1,lw:3,a:hole});
      // ふた
      const cp=ease(seg(u,capT[i],capT[i]+.5));if(cp>0){const cy2=360+(1-cp)*110;circ(px,cy2,25,'#1f6670',{a:cp});circ(px,cy2,25,TEAL,{stroke:1,lw:3.5,a:cp,glow:cp>.95?TEAL:null});line(px-12,cy2,px+12,cy2,TEAL,4,{a:cp});line(px,cy2-12,px,cy2+12,TEAL,4,{a:cp})}}
    // ほこり
    let enter=0;const S=[[0,9.0],[1,9.15],[2,9.3]];
    for(let i=0;i<16;i++){const aligned=i<3,x0=aligned?PX[i]:480+rnd(i+5)*320,s0=aligned?S[i][1]:10.7+rnd(i+9)*1.0,tau=u-s0;if(tau<0)continue;const fall=280;let px,py,al=1;const hit=(345-190)/fall;
      let port=-1;for(let k=0;k<3;k++)if(Math.abs(x0-PX[k])<10)port=k;
      if(tau<hit){px=x0+Math.sin(tau*9+i)*3;py=190+fall*tau}
      else if(port>=0&&s0+hit<capT[port]){const q=tau-hit;px=x0;py=345+q*120;if(py>=360){py=360;al=1-seg(q,.13,.4);enter=Math.max(enter,al)}}
      else{const q=tau-hit,dir=(x0>640?1:-1)*(rnd(i+3)>.5?1:.6);px=x0+dir*90*q;py=345-70*q+150*q*q;al=1-seg(q,.8,1.3)}
      if(al>.02)circ(px,py,7,'#c3cad8',{a:al});}
    x.restore();
    txt('ほこりが入る',1020,320,40,RED,{w:900,a:win(u,9.6,10.5,.25),glow:RED,blur:14});
    txt('口という口を、ふさぐ',1020,320,36,TEAL,{w:900,a:seg(u,10.9,11.5),glow:TEAL,blur:14});
    txt('番号札',1020,270,36,GOLD,{w:900,a:win(u,8.9,9.8,.3)});
    x.restore()}
  tjTrack(0,seg(u,.5,1));tjNote(.8)},'cool');
cap(.4,6.2,'装置は大きすぎて、そのままでは運べない。道路や飛行機の扉に入る大きさに、いくつにも分ける。');cap(6.4,9.6,'配線と配管を外す。つなぎ直す手がかりに、番号札をつける。');cap(9.8,12.6,'口という口をふさぐ。中にほこりを1粒も入れないためだ。');ev(2.2,'thud');ev(3.5,'whoosh');for(let i=0;i<5;i++)ev(4.3+i*.62,'tick');ev(8.8,'tick');ev(9.6,'no');ev(10.5,'press');ev(11,'ok');

// ===== 4 包む =====
function tjRectIn(px,py,r){return px>r[0]&&px<r[0]+r[2]&&py>r[1]&&py<r[1]+r[3]}
scene(13,'包む ＝ 三重の守り',TAGJ,(u,d,t)=>{bgPlant(t);const cx=640,cy=400,a0=seg(u,.2,.8);
  const L1=ease(seg(u,.9,2.2)),L1b=ease(seg(u,1.5,2.8)),L2=ease(seg(u,5.0,6.4)),L3=ease(seg(u,9.0,9.9));
  const env=seg(u,10.4,10.9)*(1-seg(u,12.2,12.8)),cdx=9*env*Math.sin(u*34),cdy=3*env*Math.sin(u*47),idx=1.3*env*Math.sin(u*34+1.2);
  const zoom=(r,k)=>{const f=1+.5*(1-k);return[cx-r[2]*f/2,cy-r[3]*f/2+(r[1]+r[3]/2-cy),r[2]*f,r[3]*f]};
  // きれいな空気
  const ca=seg(u,.2,.8)*(1-seg(u,2.9,3.5));if(ca>0){rr(380,220,520,370,16,{fill:'rgba(92,195,199,.07)',stroke:'rgba(92,195,199,.35)',lw:2,a:ca,dash:[6,8]});for(let i=0;i<8;i++){const p=((t*.18+i/8)%1);line(410+i*60,580-p*340,410+i*60,580-p*340-18,TEAL,2,{a:ca*.5*Math.sin(p*3.14)})}}
  // 海（防湿の場面）
  const wv=seg(u,4.3,5.0)*(1-seg(u,8.6,9.2));if(wv>0){x.save();x.globalAlpha=wv;x.strokeStyle=BLUE;x.lineWidth=4;x.beginPath();for(let k=0;k<=60;k++){const wx=240+k*13,wy=612+Math.sin(k*.5+t*2.2)*7;k?x.lineTo(wx,wy):x.moveTo(wx,wy)}x.stroke();x.restore();
    for(let i=0;i<16;i++){const x0=330+rnd(i+1)*620,tau=(t*.55+rnd(i+4))%1;let py=604-tau*(300+rnd(i)*40),px=x0+Math.sin(tau*6+i)*10,al=wv*Math.sin(tau*3.14);const inside=px>455&&px<825;if(inside&&py<552&&py>270&&L2>.3){py=Math.max(py,552);al*=1-seg(tau,.7,.95)}
      circ(px,py,6,'#8fb8ff',{a:al*.8});}}
  // 装置・袋・箱
  x.save();x.translate(cdx,cdy);
  const crA=L3;if(crA>0){const s=1+.12*(1-crA);rr(cx-210*s,cy-165*s+4,420*s,330*s,6,{fill:'rgba(42,33,16,.4)',stroke:GOLD,lw:5,a:crA});line(cx-210*s,cy-161*s,cx+210*s,cy+169*s,GOLD,2,{a:crA*.4});line(cx+210*s,cy-161*s,cx-210*s,cy+169*s,GOLD,2,{a:crA*.4});
    // 緩衝材（ばね）と台
    const sq=env*Math.sin(u*34);for(const sd of[-1,1])for(let r=0;r<3;r++){const yy=cy-60+r*60,x1=cx+sd*(175+4*sq*sd),x2=cx+sd*(210*s-4);x.save();x.globalAlpha=crA;x.strokeStyle=GREEN;x.lineWidth=3;x.beginPath();x.moveTo(x1,yy);for(let k=1;k<=6;k++)x.lineTo(x1+(x2-x1)*k/6,yy+(k%2?-9:9));x.stroke();x.restore()}
    rr(cx-170,cy+158,340,14,3,{fill:'#39445c',stroke:'#8793a8',lw:2,a:crA});for(const bx of[-150,-50,50,150])circ(cx+bx,cy+165,4,GOLD,{a:crA})}
  x.save();x.translate(idx-cdx*0,0);
  tjTool(cx,cy,170,120,a0,{lit:0});
  if(L1b>0){const r=zoom([cx-125,cy-95,250,190],L1);rr(r[0],r[1],r[2],r[3],30,{stroke:TEAL,lw:3,a:L1*a0,dash:[10,6],fill:'rgba(92,195,199,.06)'})}
  if(L1b>0){const r=zoom([cx-150,cy-115,300,230],L1b);rr(r[0],r[1],r[2],r[3],36,{stroke:TEAL,lw:3.5,a:L1b*a0,glow:TEAL,blur:10,fill:'rgba(92,195,199,.05)'})}
  if(L2>0){const r=zoom([cx-175,cy-138,350,276],L2);rr(r[0],r[1],r[2],r[3],40,{stroke:BLUE,lw:5,a:L2,fill:'rgba(127,168,245,.06)',glow:BLUE,blur:10});if(L2>.9)rr(cx+120,cy-146,44,14,4,{fill:BLUE,a:seg(L2,.9,1)});
    for(const[px,py]of[[cx-150,cy-112],[cx+150,cy-112],[cx-150,cy+112],[cx+150,cy+112]]){rr(px-17,py-11,34,22,5,{fill:'#f1ecd8',stroke:'#c9bfa0',lw:2,a:L2*seg(u,5.8,6.4)});}
    }
  x.restore();x.restore();
  // 外袋の汚れ（きれいな空気を出たあと）
  const dA=seg(u,3.2,3.6)*(1-seg(u,4.4,4.8));if(dA>0)for(let i=0;i<20;i++){const f=rnd(i+2),per=2*(300+230),dd=f*per;let bx,by;if(dd<300){bx=cx-150+dd;by=cy-115}else if(dd<530){bx=cx+150;by=cy-115+(dd-300)}else if(dd<830){bx=cx+150-(dd-530);by=cy+115}else{bx=cx-150;by=cy+115-(dd-830)}
    const s0=3.2+i*.05,q=ease(seg(u,s0,s0+.7));const sx=bx+(rnd(i+11)-.5)*500,sy=by+(rnd(i+12)-.5)*420;const ox=sx+(bx-sx)*q+(bx-cx)*.0,oy=sy+(by-sy)*q;circ(ox,oy,6.5,'#d3d9e6',{a:dA*seg(u,s0,s0+.2)})}
  if(u>3.4&&u<4.8)txt('汚れは外袋が受ける',cx,640,34,'#c9d2e3',{w:900,a:win(u,3.4,4.8,.3)});
  // 湿度の棒
  const hb=seg(u,5.2,5.8)*(1-seg(u,8.6,9.2));if(hb>0){const dr=ease(seg(u,5.8,7.6));for(const[bxx,lab,v]of[[960,'外',.85],[1050,'中',.85-.62*dr]]){rr(bxx,300,40,170,6,{stroke:DIM,lw:2.5,a:hb});rr(bxx+3,300+170*(1-v)+3,34,170*v-6,3,{fill:BLUE,a:hb*.85});txt(lab,bxx+20,500,34,INK,{w:900,a:hb})}txt('湿気',1030,268,32,BLUE,{w:900,a:hb});txt('乾燥剤',820,225,32,INK,{al:'left',w:900,a:hb*seg(u,6,6.6)});line(850,238,806,282,INK,2.5,{a:hb*seg(u,6,6.6)})}
  // 左の進み
  const P=[['クリーン',TEAL,L1b>.99,210],['防湿',BLUE,L2>.99,280],['防振',GOLD,L3>.99,350]];P.forEach(p=>{circ(90,p[3],13,p[2]?p[1]:'#253044',{a:a0,glow:p[2]?p[1]:null});circ(90,p[3],13,p[1],{stroke:1,lw:2.5,a:a0});if(p[2])check(90,p[3]+1,14,'#0b1220',a0);txt(p[0],118,p[3]+1,38,p[2]?INK:DIM,{al:'left',w:900,a:a0})});
  const fz=seg(u,10.8,11.4);txt('外が揺れても、中は静か',640,632,36,GOLD,{w:900,a:fz,glow:GOLD,blur:14});
  tjTrack(1,seg(u,.5,1));tjNote(.8)},'road');
cap(.4,4.4,'梱包は三重の守り。まず、きれいな空気の中で、袋を二重にかける。');cap(4.7,8.4,'次に、湿気を通さない袋に乾燥剤を入れて密封する。海の上は、湿気との戦いだ。');cap(8.7,12.6,'最後に、台に固定し、緩衝材で支えて、木箱に納める。揺れと衝撃から守るためだ。');ev(1.4,'whoosh');ev(2.6,'ok');ev(5.6,'press');ev(7.6,'ok');ev(9.4,'thud');ev(10.5,'thud');

// ===== 5 運び方：空と海 =====
function tjPlane(px,py,a=1,door=0){rr(px-110,py-32,220,64,32,{fill:'#12203a',stroke:TEAL,lw:3,a});line(px+60,py-30,px+100,py-64,TEAL,4,{a});line(px+100,py-64,px+112,py-64,TEAL,4,{a});line(px+112,py-64,px+100,py-30,TEAL,3,{a:a*.6});line(px-20,py+4,px-70,py+44,TEAL,5,{a});for(let i=0;i<5;i++)circ(px+50+i*10,py-12,3,TEAL,{a:a*.7});rr(px-40,py-24,80,48,5,{stroke:INK,lw:2.5,a:a*.9,dash:[6,5]});txt('扉',px,py-44,22,DIM,{w:900,a})}
function tjShip(px,py,a=1,t=0){x.save();x.globalAlpha*=a;x.fillStyle='#12203a';x.strokeStyle=BLUE;x.lineWidth=3;x.beginPath();x.moveTo(px-130,py-20);x.lineTo(px+130,py-20);x.lineTo(px+100,py+26);x.lineTo(px-100,py+26);x.closePath();x.fill();x.stroke();x.restore();x.save();x.globalAlpha*=a*.7;x.strokeStyle=BLUE;x.lineWidth=3;x.beginPath();for(let k=0;k<=24;k++){const wx=px-170+k*14,wy=py+36+Math.sin(k*.9+t*2.4)*5;k?x.lineTo(wx,wy):x.moveTo(wx,wy)}x.stroke();x.restore()}
scene(11.5,'運び方を選ぶ ＝ 空と海',TAGJ,(u,d,t)=>{bgPlant(t);const L1=300,L2=500,a0=seg(u,.2,.8);
  line(190,L1+60,1120,L1+60,DIM,2,{a:a0*.4,dash:[4,10]});line(190,L2+60,1120,L2+60,DIM,2,{a:a0*.4,dash:[4,10]});
  txt('空',80,L1,60,TEAL,{w:900,a:a0,glow:TEAL,blur:14});txt('海',80,L2,60,BLUE,{w:900,a:a0,glow:BLUE,blur:14});
  tjFactory(170,L1+60,GOLD,a0*.7);tjFactory(170,L2+60,GOLD,a0*.7);tjFactory(1060,L1+60,TEAL,a0*.7);tjFactory(1060,L2+60,TEAL,a0*.7);
  // 飛行機：小さな箱が乗って飛ぶ
  const fly=ease(seg(u,3.9,5.5)),plx=380+fly*(910-380),big=tjKey(u,[[0,150],[1.0,150],[2.2,300]]);
  tjPlane(plx,L1,a0);
  const smallIn=seg(u,3.0,3.8),sx=tjKey(u,[[0,150],[2.6,150],[3.8,380]]);
  // 箱：小さい箱（飛行機へ）
  if(u<3.9){tjCrate(sx,L1+30,56,40,a0)}else{tjCrate(plx,L1+2,50,36,a0*.0+1)}
  // 大きな箱：飛行機の扉で詰まる→海へ
  const bx=tjKey(u,[[0,200],[1.0,200],[2.3,290],[3.4,290],[4.2,300]]),by=u<3.4?L1+8+Math.sin(u*40)*(u>2.3&&u<3.4?3*(1-seg(u,2.3,3.4)):0):L1+8+(L2-4-L1-8)*ease(seg(u,3.4,4.4));
  let bxx=u<4.4?bx:380;const shipSail=ease(seg(u,5.4,10.4)),shx=380+shipSail*(880-380);
  if(u>=4.4)bxx=shx;
  tjShip(u<4.4?380:shx,L2,a0,t);
  tjCrate(bxx,u<4.4?by:L2-20-8,100,72,a0);
  const st=seg(u,2.4,2.8)*(1-seg(u,3.5,3.9));if(st>0){txt('入らない',300,215,42,RED,{w:900,a:st,glow:RED,blur:14});line(440-8,L1-24,440+8,L1+8,RED,6,{a:st});}
  // 時間と費用
  const ta=seg(u,5.5,6.0);if(ta>0)txt('数日',910,L1-84,56,TEAL,{w:900,a:ta,glow:TEAL,blur:16});
  const tb=seg(u,10.4,10.9);if(tb>0)txt('数週間',880,L2-100,52,BLUE,{w:900,a:tb,glow:BLUE,blur:16});
  const c1=seg(u,3.9,5.2),c2=seg(u,5.4,6.4);if(c1>0)coins(1190,L1+56,Math.round(8*c1),GOLD,1);if(c2>0)coins(1190,L2+56,Math.round(2*c2),GOLD,1);
  txt('運賃',1190,L1+82,26,DIM,{w:900,a:c1>0?1:0});txt('運賃',1190,L2+82,26,DIM,{w:900,a:c2>0?1:0});
  pill('急ぐ装置は空、大きな装置は海',640,612,GOLD,{a:seg(u,10.9,11.4),size:30});
  tjTrack(2,seg(u,.5,1))},'road');
cap(.4,5.8,'飛行機は速いが、運賃は高い。扉に入る大きさにも、限りがある。');cap(6,11.2,'船は安くて、大きなものも運べる。そのかわり、時間がかかる。');ev(2.4,'no');ev(3.9,'whoosh');ev(5.4,'tick');ev(5.5,'ok');ev(10.4,'ok');

// ===== 6 陸送：空気ばね =====
function tx_arrow(by){return 545-(545-(by+20))*1.25}
function tjBump(w){let h=0;const k0=Math.floor((w-120)/170);for(let k=k0;k<=k0+1;k++){const c=120+k*170,A=14+rnd(((k%40)+40)%40+3)*16;h+=A*Math.exp(-Math.pow((w-c)/17,2))}return h}
function tjRoadF(u){return(tjBump(90*u+450)+tjBump(90*u+250))/2}
function tjBodyF(u){let s=0;for(let j=0;j<12;j++)s+=tjRoadF(u-j*.07);return s/12*.3}
scene(9,'陸送 ＝ 最後の揺れを、空気ばねで',TAGJ,(u,d,t)=>{bgPlant(t);const a0=seg(u,.2,.8),v=90,sc=u*v;
  // 道
  x.save();x.translate(330,545);x.scale(1.25,1.25);x.translate(-330,-545);
  x.save();x.globalAlpha=a0;x.fillStyle='#06090f';x.beginPath();x.moveTo(40,780);for(let px=40;px<=1120;px+=6)x.lineTo(px,545-tjBump(px+sc));x.lineTo(1120,780);x.closePath();x.fill();x.strokeStyle='rgba(92,195,199,.6)';x.lineWidth=3;x.beginPath();for(let px=40;px<=1120;px+=6){const py=545-tjBump(px+sc);px>40?x.lineTo(px,py):x.moveTo(px,py)}x.stroke();x.restore();
  // トラック
  const rf=tjBump(sc+250),ff=tjBump(sc+450),bh=tjBodyF(u),by0=448-bh;
  const bodyY=by0;rr(190,bodyY-108,270,108,6,{fill:'rgba(8,16,30,.95)',stroke:INK,lw:3,a:a0});rr(462,bodyY-70,86,70,10,{fill:'rgba(8,16,30,.95)',stroke:INK,lw:3,a:a0});rr(500,bodyY-60,36,26,4,{fill:'#10303a',a:a0});
  tjCrate(325,bodyY-54,170,84,a0);
  for(const[wx,wh]of[[250,rf],[450,ff]]){const wy=545-26-wh;
    const top=bodyY,bot=wy-4,hh=Math.max(10,bot-top);rr(wx-24,top,48,hh,12,{fill:'rgba(92,195,199,.35)',stroke:TEAL,lw:3.5,a:a0,glow:TEAL,blur:10});for(let k=1;k<4;k++)line(wx-24,top+hh*k/4*.8,wx+24,top+hh*k/4*.8,TEAL,2,{a:a0*.7});
    circ(wx,wy,26,'#05080e',{a:a0});circ(wx,wy,26,INK,{stroke:1,lw:4,a:a0});circ(wx,wy,8,'#39424f',{a:a0})}
  x.restore();
  // ラベル
  txt('空気ばね',125,340,44,TEAL,{w:900,a:seg(u,1.2,1.8),glow:TEAL,blur:14});arrow(125,366,214,tx_arrow(bodyY),TEAL,{a:seg(u,1.4,2),lw:4,h:14});
  txt('ゆっくり走る',400,250,40,INK,{w:900,a:seg(u,.6,1.2)});
  // 揺れの記録（右）
  const ga=seg(u,.8,1.4);rr(790,190,430,300,14,{fill:'rgba(6,12,24,.9)',stroke:'rgba(147,160,181,.5)',lw:2.5,a:ga});
  const tr=(by,fn,col,lab)=>{txt(lab,810,by-62,32,col,{al:'left',w:900,a:ga});line(810,by,1200,by,'rgba(147,160,181,.3)',1.5,{a:ga,dash:[3,6]});x.save();x.globalAlpha=ga;x.strokeStyle=col;x.lineWidth=4;x.lineJoin='round';x.shadowColor=col;x.shadowBlur=8;x.beginPath();for(let k=0;k<=70;k++){const tt=u-(1-k/70)*3.4;const yy=by-fn(tt)*2.0;k?x.lineTo(810+k*390/70,yy):x.moveTo(810,yy)}x.stroke();x.restore()};
  tr(300,tjRoadF,RED,'路面の揺れ');tr(430,tjBodyF,GREEN,'荷台の揺れ');
  tjTrack(2,seg(u,.5,1));tjNote(.8)},'road');
cap(.4,4.8,'港や空港と工場のあいだは、空気ばねのトラックで、ゆっくり走る。');cap(5,8.6,'路面の揺れを、空気ばねが受け止める。納期と大きさで、組み合わせを決める。');ev(1.3,'tick');ev(5.5,'ok');

// ===== 7 見張る：箱の中の記録計 =====
const TJ_NX=[270,500,900,1130],TJ_LY=[432,498,562];
function tjMapX(u){return tjKey(u,[[0,270],[1.2,270],[3.2,480],[4.6,515],[8.0,885],[9.4,925],[11.0,1130]])}
function tjLift1(u){return 50*ease(seg(u,3.4,3.9))*(1-seg(u,4.1,4.6))}
function tjLift2(u){const dr=seg(u,8.8,9.0);return 56*ease(seg(u,8.0,8.5))*(1-dr)+(u>=9.0&&u<9.4?-5*Math.sin(seg(u,9.0,9.4)*3.14)*0:0)}
function tjG(px,c,s,A){return A*Math.exp(-Math.pow((px-c)/s,2))}
function tjTrace(k,px){const m=px>520&&px<880?.35:1,n=Math.sin(px*.9)*1.8+Math.sin(px*2.3+1)*1.4+Math.sin(px*.31)*2;
  if(k===0)return-(n*m+tjG(px,512,6,18)+tjG(px,917,6,56)+tjG(px,926,5,-14)*0);
  if(k===1)return-(Math.sin(px*.05)*3*m+tjG(px,495,10,10)+tjG(px,514,10,9)+tjG(px,895,10,12)+tjG(px,918,10,14));
  return-(Math.sin(px*.021)*10+Math.sin(px*.07+2)*4)}
scene(16,'見張る ＝ 箱の中の記録計',TAGJ,(u,d,t)=>{bgPlant(t);const a0=seg(u,.2,.8),MY=300;
  // 経路図
  line(TJ_NX[0],MY,TJ_NX[1],MY,GOLD,5,{a:a0,glow:GOLD,blur:8});line(TJ_NX[2],MY,TJ_NX[3],MY,GOLD,5,{a:a0,glow:GOLD,blur:8});
  x.save();x.globalAlpha=a0;x.strokeStyle=BLUE;x.lineWidth=4;x.setLineDash([4,10]);x.beginPath();x.moveTo(515,MY);x.quadraticCurveTo(700,MY-70,885,MY);x.stroke();x.restore();
  txt('空か海',700,238,32,DIM,{w:900,a:a0});txt('陸',385,MY+38,32,DIM,{w:900,a:a0});txt('陸',1015,MY+38,32,DIM,{w:900,a:a0});
  [['工場',GOLD],['空港・港',INK],['空港・港',INK],['顧客先',TEAL]].forEach((n,i)=>{circ(TJ_NX[i],MY,11,n[1],{a:a0,glow:n[1]});txt(n[0],TJ_NX[i],MY+38,i===1||i===2?32:34,n[1],{w:900,a:a0})});
  // クレーン
  for(const cxx of[540,940]){line(cxx,MY-8,cxx,196,'#6c7a92',4,{a:a0});line(cxx,196,cxx-70,196,'#6c7a92',4,{a:a0})}
  // 箱
  const mx=tjMapX(u),s=clamp((mx-515)/370);let my=MY-26+(mx>515&&mx<885?-35*4*s*(1-s):0);const lf=tjLift1(u)+tjLift2(u);my-=lf;
  const drop=u>=9.0&&u<9.3?Math.sin(seg(u,9.0,9.3)*3.14)*4:0;
  if(lf>2){const hx=mx;line(hx,196,hx,my-20,INK,2,{a:a0});line(hx-18,my-18,hx,198,INK,1.5,{a:a0*.7});line(hx+18,my-18,hx,198,INK,1.5,{a:a0*.7})}
  tjCrate(mx,my+drop,58,40,a0);
  // 記録紙
  rr(250,372,980,222,12,{fill:'rgba(240,235,214,.06)',stroke:'rgba(147,160,181,.5)',lw:2.5,a:a0});
  for(let k=0;k<12;k++)line(250+k*81.6,376,250+k*81.6,590,'rgba(147,160,181,.16)',1.5,{a:a0});
  const labs=[['衝撃',RED],['傾き',GOLD],['温度・湿度',BLUE]];labs.forEach((l,i)=>{txt(l[0],240,TJ_LY[i],i===2?30:38,l[1],{al:'right',w:900,a:a0});line(252,TJ_LY[i],1228,TJ_LY[i],'rgba(147,160,181,.25)',1.5,{a:a0,dash:[3,6]})});
  const pe=Math.min(mx,1130);
  labs.forEach((l,i)=>{x.save();x.globalAlpha=a0;x.strokeStyle=l[1];x.lineWidth=3;x.lineJoin='round';x.shadowColor=l[1];x.shadowBlur=6;x.beginPath();for(let px=270;px<=pe;px+=2){const yy=TJ_LY[i]+tjTrace(i,px);px===270?x.moveTo(px,yy):x.lineTo(px,yy)}x.stroke();x.restore();
    if(u<11.2)circ(pe,TJ_LY[i]+tjTrace(i,pe),6,'#fff',{glow:l[1],a:a0});});
  // 針が跳ねた所
  const sp=seg(u,9.0,9.3);if(sp>0&&u<11.2){ring(917,TJ_LY[0]-56,22+(u-9)*30,RED,Math.max(0,1-(u-9)*1.2),3)}
  // 虫眼鏡で確かめる
  const mg=seg(u,11.2,11.5),mp=ease(seg(u,11.4,13.0));if(mg>0){const gx=1130+(917-1130)*mp,gy=TJ_LY[0]-16;circ(gx,gy,40,'rgba(245,241,227,.06)',{a:mg});circ(gx,gy,40,INK,{stroke:1,lw:5,a:mg,glow:mp>.95?RED:null});line(gx+28,gy+28,gx+58,gy+58,INK,7,{a:mg});}
  const hs=seg(u,13.0,13.5);if(hs>0){ring(917,TJ_LY[0]-16,46+4*Math.sin(t*8),RED,hs,4);txt('ここで衝撃',975,404,38,RED,{al:'left',w:900,a:hs,glow:RED,blur:12});ring(900,MY,22+4*Math.sin(t*8),RED,hs*.9,4);}
  pill('届いたら、箱を開ける前に、まず記録を確かめる',640,630,GREEN,{a:seg(u,13.8,14.5),size:30});
  tjTrack(2,seg(u,.5,1));tjNote(.8)},'tense');
cap(.4,5.6,'箱には記録計をつける。衝撃、傾き、温度と湿度を、旅のあいだずっと記録しつづける。');cap(5.8,11,'いつ、どこで、どれだけ揺れたかが、すべて残る。持ち上げて置くたびに、針が跳ねる。');cap(11.3,15.6,'届いたら、箱を開ける前に、まずこの記録を確かめる。壊れたかどうかは、別に調べる。');ev(3.9,'tick');ev(4.4,'thud');ev(8.4,'tick');ev(9.0,'thud');ev(13.1,'ok');ev(14,'ding');

// ===== 8 国境を越える =====
function tjGate(gx,lamp,arm,a=1){rr(gx-44,360,14,160,3,{fill:'#1b2a44',stroke:'#4a5f86',lw:2.5,a});rr(gx+30,360,14,160,3,{fill:'#1b2a44',stroke:'#4a5f86',lw:2.5,a});rr(gx-56,326,112,30,8,{fill:'#0b1730',stroke:'#4a5f86',lw:2.5,a});circ(gx,341,10,lamp,{a,glow:lamp,blur:14});
  x.save();x.globalAlpha*=a;x.translate(gx-44,484);x.rotate(-arm*1.45);x.fillStyle=RED;x.fillRect(0,-5,88,10);x.fillStyle='#fff';for(let i=0;i<4;i++)x.fillRect(10+i*22,-5,10,10);x.restore()}
scene(12,'国境を越える ＝ 書類と許可',TAGJ,(u,d,t)=>{bgPlant(t);const a0=seg(u,.2,.8),FL=520;line(40,FL,1240,FL,DIM,2,{a:a0});
  const g1=ease(seg(u,3.0,3.5)),g2=ease(seg(u,6.1,6.6)),sc=u>1.4&&u<3.1;
  const l1=u<3.0?(Math.sin(u*10)>0?GOLD:'#7a6a2a'):GREEN,l2=u<6.0?RED:GREEN;
  tjGate(300,l1,g1,a0);tjGate(640,l2,g2,a0);
  txt('輸出の審査',300,262,36,RED,{w:900,a:seg(u,.4,1)});txt('通関',500,262,36,GOLD,{w:900,a:seg(u,.6,1.2)});
  // 箱
  const cx=tjKey(u,[[0,100],[.6,100],[1.3,205],[3.2,205],[4.4,560],[6.3,560],[8.0,1180]]);tjCrate(cx,FL-34,90,64,a0);
  // 走査の光
  if(sc){const q=((u-1.4)/.55)%1,bxl=150+q*125;rr(bxl,330,9,190,3,{fill:RED,a:.55,glow:RED,blur:16})}
  // 申告書
  const sa=seg(u,3.9,4.5)*(1-seg(u,7.0,7.5));if(sa>0){rr(540,185,230,142,10,{fill:'#f1ecd8',stroke:'#c9bfa0',lw:2,a:sa});[['中身',4.6],['値段',5.1],['行き先',5.6]].forEach((r,i)=>{const yy=222+i*38;txt(r[0],556,yy,30,'#1a1408',{al:'left',w:900,a:sa});const f=seg(u,r[1],r[1]+.4);line(656,yy+4,656+56*f,yy+4,'#4a3f22',3,{a:sa});});
    const stp=seg(u,5.95,6.2);if(stp>0){const sz=1.6-.6*stp;circ(730,262,32*sz,GREEN,{stroke:1,lw:4,a:stp*sa});txt('済',730,263,36*sz,GREEN,{w:900,a:stp*sa})}}
  const pa=win(u,2.2,6.0,.35);if(pa>0)pill('先端の装置ほど、審査はきびしい',1020,300,RED,{a:pa,size:30});
  // 責任の線
  const ba=seg(u,6.6,7.2);if(ba>0){const BX=160,BW=960,div=u<9.2?440:440+(760-440)*ease(seg(u,9.2,10.2));
    rr(BX,590,div-BX,40,10,{fill:'rgba(217,184,74,.2)',stroke:GOLD,lw:3,a:ba});rr(div,590,BX+BW-div,40,10,{fill:'rgba(92,195,199,.2)',stroke:TEAL,lw:3,a:ba});
    txt('売る側が負う',(BX+div)/2,611,32,GOLD,{w:900,a:ba});txt('買う側が負う',(div+BX+BW)/2,611,32,TEAL,{w:900,a:ba});
    line(div,556,div,644,INK,4,{a:ba});x.save();x.globalAlpha=ba;x.fillStyle=INK;x.beginPath();x.moveTo(div,556);x.lineTo(div+34,568);x.lineTo(div,580);x.closePath();x.fill();x.restore();
    const hz=seg(u,7.8,8.3);if(hz>0){const hy=560-Math.sin(hz*3.14)*0,hc=620<div?GOLD:TEAL;x.save();x.globalAlpha=hz;x.fillStyle=RED;x.beginPath();x.moveTo(540,hy-46);x.lineTo(572,hy+6);x.lineTo(508,hy+6);x.closePath();x.fill();x.restore();txt('!',540,hy-12,30,'#fff',{w:900,a:hz});
      if(u>8.2){const sc2=540<div,gx0=sc2?BX:div,gw=sc2?div-BX:BX+BW-div;rr(gx0,590,gw,40,10,{stroke:sc2?GOLD:TEAL,lw:6,a:hz*(.7+.3*Math.sin(t*8)),glow:sc2?GOLD:TEAL,blur:16});arrow(540,584,540,588,RED,{a:0})}}
    const ct=seg(u,10.2,10.8);if(ct>0)txt('分かれ目は、契約で決める',1000,546,30,GOLD,{w:900,a:ct,glow:GOLD,blur:12});
    if(u>8.4&&u<9.2)txt('だれが負う？',1000,546,34,RED,{w:900,a:win(u,8.4,9.2,.3)})}
  tjTrack(3,seg(u,.5,1));tjNote(0)},'deep');
cap(.4,3.6,'まず、その装置をその国へ出してよいかの審査。先端の装置ほど、きびしく見られる。');cap(3.8,6.6,'次は通関。中身と値段と行き先を、申告する。');cap(6.9,11.8,'そして保険と責任。途中のどこで事故が起きたら、だれが負うのか。契約で決めておく。');ev(1.6,'tick');ev(2.4,'tick');ev(3.1,'ok');ev(4.7,'tick');ev(5.2,'tick');ev(5.7,'tick');ev(6.1,'press');ev(7.9,'alarm');ev(9.6,'whoosh');

// ===== 9 運びこむ =====
scene(12.5,'運びこむ ＝ 何トンもの箱を、ミリ単位で',TAGJ,(u,d,t)=>{bgPlant(t);const a0=seg(u,.2,.8),FL=520;x.save();x.translate(0,36);
  // 建物
  tjWall(600,240,44,152,a0);tjWall(900,240,30,152,a0);line(600,240,1240,240,'#4a5f86',3,{a:a0});
  rr(930,244,306,276,0,{fill:'rgba(92,195,199,.08)',a:a0});txt('クリーンルーム',1085,275,30,TEAL,{w:900,a:a0});txt('開梱エリア',772,275,30,INK,{w:900,a:a0});
  line(40,FL,1240,FL,DIM,2,{a:a0});
  // クレーン
  line(80,FL,80,215,'#6c7a92',5,{a:a0});line(560,FL,560,215,'#6c7a92',5,{a:a0});line(60,215,580,215,'#6c7a92',6,{a:a0});
  // 先に影だけ通して測る
  const gx=tjKey(u,[[0,190],[.9,190],[4.4,772]]),ga=seg(u,.9,1.3)*(1-seg(u,4.4,5.0));
  if(ga>0){rr(gx-85,FL-118,170,110,6,{stroke:INK,lw:2.5,a:ga*.6,dash:[7,6]});
    [['床',250,'#'],['扉',622,'#'],['通路',770,'#']].forEach((c,i)=>{const hit=seg(gx,c[1]-20,c[1]+10);if(hit>0){check(c[1]-22,588,22,GREEN,hit);txt(c[0],c[1]+10,588,30,GREEN,{al:'left',w:900,a:hit})}})}
  // 本物の箱
  const hook=seg(u,4.6,5.2),carry=ease(seg(u,5.2,6.4)),set=ease(seg(u,6.4,6.8)),slide=ease(seg(u,6.8,8.2));
  let cx=190+(470-190)*carry,lift=36*hook*(1-set);if(slide>0)cx=470+(772-470)*slide;
  const cy=FL-59-lift;
  const shell=1-seg(u,8.4,9.0),shellUp=ease(seg(u,8.4,9.0))*70;
  const bagOff=ease(seg(u,9.0,9.7));
  const inx=u>=10.6?772+(1085-772)*ease(seg(u,10.6,11.8)):cx;
  // トロリーとつり具
  if(u<6.8){const tx=cx;rr(tx-22,205,44,18,3,{fill:'#39445c',a:a0});if(hook>0)line(tx,223,tx,cy-55,INK,3,{a:a0});if(hook>0){line(tx,225,tx-70,cy-52,INK,2,{a:a0*.8});line(tx,225,tx+70,cy-52,INK,2,{a:a0*.8})}}
  // ころ
  if(slide>0||u>6.4)for(const rx of[-55,0,55])circ(inx+rx,FL-6,6,'#6c7a92',{a:a0});
  // 箱（外箱）と中身
  const showTool=u>=8.4;
  if(shell>0&&u<9.1)tjCrate(cx,cy-shellUp,170,110,a0*shell);else if(u<8.4)tjCrate(cx,cy,170,110,a0);
  if(u>=8.2||false){const ty=FL-59-0;const tx=inx;
    // 外袋（汚れた面）
    const ob=u<9.0?0:bagOff,ox=tx-ob*90,oy=ty+ob*8;rr(ox-76,oy-54,152,108,22,{stroke:TEAL,lw:3,a:seg(u,8.2,8.6)*(1-seg(u,12,12.4)*0),dash:[8,6],fill:'rgba(92,195,199,.05)'});
    for(let i=0;i<7;i++)circ(ox-64+i*21,oy-(i%2?50:-50),4.5,'#c3cad8',{a:seg(u,8.2,8.6)});txt('外袋',ox,oy-76,30,TEAL,{w:900,a:seg(u,9.2,9.8)});
    // 内袋
    tjTool(tx,ty,100,70,a0,{lit:0});rr(tx-64,ty-48,128,96,18,{stroke:TEAL,lw:3.5,a:1,glow:TEAL,blur:8});
    const dust=1-seg(u,9.7,10.6)*1;if(u>9.0)for(let i=0;i<5;i++)circ(tx-50+i*25,ty-(i%2?46:-46),3,'#9aa3b3',{a:dust*seg(u,9.0,9.3)});
    // 拭く
    const wp=seg(u,9.7,10.6);if(wp>0&&wp<1){const wx=tx-60+wp*120,wy=ty-30+Math.sin(wp*20)*26;rr(wx-18,wy-11,36,22,5,{fill:GOLD,a:.95,glow:GOLD,blur:8})}}
  // ミリ単位
  if(u>7.0&&u<8.1){const g=win(u,7.0,8.1,.3);line(600,392,644,392,GOLD,3,{a:g});for(const yy of[392,FL]){}
    txt('ミリ単位',320,330,46,GOLD,{w:900,a:g,glow:GOLD,blur:12});ring(622,400,36,GOLD,g,3);}
  if(u>1.3&&u<5.2)txt('先に、道順を測る',330,330,40,INK,{w:900,a:win(u,1.3,5.2,.3)});
  if(u>9.7&&u<11.6)txt('外の汚れを、持ちこまない',330,330,38,TEAL,{w:900,a:win(u,9.7,11.6,.3)});
  x.restore();tjTrack(4,seg(u,.5,1));tjNote(.8)},'road');
cap(.4,4.8,'先に道順をすべて測る。床は重さに耐えるか。通路と扉は通れるか。');cap(5,8.8,'何トンもある箱を吊り上げ、ミリ単位で動かしていく。');cap(9,12.2,'持ちこむ前に、外側の箱を外し、表面を拭き上げる。外の汚れは、持ちこまない。');ev(1.5,'tick');ev(2.8,'tick');ev(4,'tick');ev(4.8,'whoosh');ev(6.6,'thud');ev(7.4,'tick');ev(8.6,'whoosh');ev(9.9,'tick');ev(11,'ok');

// ===== 10 据えつけて、立ち上げる =====
function tjVial(cx,cy,ang,a=1,ok=0){rr(cx-80,cy-12,160,24,12,{fill:'#10303a',stroke:ok>.5?GREEN:INK,lw:3,a,glow:ok>.5?GREEN:null,blur:12});const off=clamp(ang*700,-60,60);circ(cx+off,cy,9,ok>.5?GREEN:'#c9e3ff',{a});line(cx-14,cy-12,cx-14,cy+12,DIM,2,{a});line(cx+14,cy-12,cx+14,cy+12,DIM,2,{a})}
scene(12.5,'据えつけて、立ち上げる',TAGJ,(u,d,t)=>{bgPlant(t);const a0=seg(u,.2,.8),FL=520,TX=520;x.save();x.translate(0,24);
  line(40,FL,1240,FL,DIM,2,{a:a0});
  const ang=.07*(1-ease(seg(u,.9,2.7))),lit=ease(seg(u,7.0,9.8));
  x.save();x.translate(TX,FL);x.rotate(ang);x.translate(-TX,-FL);
  tjTool(TX,FL-106,360,200,a0,{lit});tjVial(TX,FL-232,ang,a0,ang<.004?1:0);x.restore();
  // 床に固定
  const bo=ease(seg(u,2.9,3.6));if(bo>0)for(const bx of[TX-150,TX-60,TX+60,TX+150]){const sw=bx<TX?-1:1;line(bx,FL-4,bx,FL+30*bo,INK,4,{a:a0});rr(bx-9,FL-8,18,6,2,{fill:GOLD,a:a0})}
  // 用役
  const ut=[['電気',GOLD,330],['ガス',GREEN,380],['水',BLUE,430],['排気','#9fb2cc',480]];
  const pa=seg(u,3.7,4.3);rr(1030,250,200,260,10,{fill:'rgba(8,16,30,.9)',stroke:DIM,lw:2.5,a:pa});
  ut.forEach((c,i)=>{const sy=290+i*58,pr=ease(seg(u,4.2+i*.55,5.0+i*.55));circ(1060,sy,12,'#05080e',{a:pa});circ(1060,sy,12,c[1],{stroke:1,lw:3,a:pa});txt(c[0],1100,sy+1,30,c[1],{al:'left',w:900,a:pa});
    const pts=[[1060,sy],[880,sy],[880,c[2]],[700,c[2]]];if(pr>0){path(pts,pr,c[1],6,{a:a0,glow:c[1]});if(pr>=1){for(let k=0;k<5;k++){const q=((t*.5+k/5)%1);const pp=along(pts,1-q);circ(pp[0],pp[1],4,'#fff',{a:.9,glow:c[1]})}}}});
  // 目を覚ます
  if(lit<.6)zz(TX+120,FL-215,u,1-lit/.6);
  const wk=seg(u,9.3,9.9);if(wk>0&&wk<1){ring(TX,FL-106,150+120*wk,GREEN,1-wk,4)}
  // 真空計と温度計
  const ga=seg(u,6.8,7.4)*(1-seg(u,9.7,10.2));if(ga>0){const gx=150,gy=330;circ(gx,gy,66,'rgba(8,16,30,.95)',{a:ga});circ(gx,gy,66,INK,{stroke:1,lw:3.5,a:ga});const an=-.3+ -2.4*ease(seg(u,7.2,9.4))*0+(Math.PI*(1-ease(seg(u,7.2,9.4)))-Math.PI*1.15);
    line(gx,gy,gx+Math.cos(an)*52,gy+Math.sin(an)*52,GOLD2,5,{a:ga});circ(gx,gy,6,GOLD2,{a:ga});txt('真空',gx,gy+98,34,INK,{w:900,a:ga});
    const th=ease(seg(u,7.2,9.6));rr(262,250,26,200,10,{stroke:INK,lw:3,a:ga});rr(266,250+196*(1-th)*.0+ (200-8-188*th),18,188*th+4,6,{fill:mix('#5fb0ff',RED,th),a:ga*.95});txt('温度',275,498,34,INK,{w:900,a:ga})}
  // 性能
  const fa=seg(u,9.9,10.5);if(fa>0){rr(130,260,60,210,8,{stroke:INK,lw:3,a:fa});const pf=ease(seg(u,10.3,11.6));rr(134,466-(202*.86)*pf,52,202*.86*pf,5,{fill:GREEN,a:fa*.9});line(110,466-202*.7,220,466-202*.7,RED,3,{a:fa,dash:[6,5]});txt('約束',230,466-202*.7,30,RED,{al:'left',w:900,a:fa});txt('性能',160,498,34,INK,{w:900,a:fa});if(pf>.95)check(160,232,44,GREEN,seg(pf,.95,1))}
  // 見出し
  const H=[['水平を出して、床に固定',.5,3.6],['つなぐ',3.7,6.6],['真空を引き、温度を上げる',6.8,9.6],['約束の性能が出るか',9.7,12.4]];H.forEach(h=>{const a=win(u,h[1],h[2],.3);if(a>0)txt(h[0],640,205,44,GOLD,{w:900,a,glow:GOLD,blur:14})});
  // 長い帯
  const lb=seg(u,10.6,11.1);if(lb>0){rr(200,598,880,20,8,{fill:'#141d2c',stroke:DIM,lw:2,a:lb});rr(200,598,880*ease(seg(u,10.9,12.4)),20,8,{fill:GOLD,a:lb*.9});txt('箱を開ける',200,578,24,INK,{al:'left',w:900,a:lb});txt('製品が流れる',1080,578,24,INK,{al:'right',w:900,a:lb});txt('数週間から数か月',640,578,28,GOLD,{w:900,a:lb})}
  x.restore();tjTrack(u<6.7?5:6,seg(u,.5,1));tjNote(.8)},'bright');
cap(.4,6.6,'据えつけたら、水平を出して床に固定し、電気・ガス・水・排気をつなぐ。');cap(6.8,10.4,'真空を引き、温度を上げて、少しずつ目を覚まさせる。');cap(10.6,12.4,'約束の性能が出るかを確かめる。箱を開けて製品が流れるまで、数週間から数か月。');ev(1.2,'tick');ev(3.2,'press');ev(4.4,'tick');ev(5,'tick');ev(5.5,'tick');ev(6,'tick');ev(7.2,'wake');ev(9.4,'ok');ev(11.6,'big');

// ===== 11 しめ =====
scene(7,'',TAGJ,(u,d,t)=>{endcard(u,t,'分けて、包んで、見張って、届ける。','製造装置の旅：性能は、運び方でも決まる')},'bright');
cap(.8,6.5,'どれほど優れた装置も、無事に届いて、正しく据えつけられて、はじめて動く。');ev(2,'big');
