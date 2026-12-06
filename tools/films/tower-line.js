const TAGT=['TOWERS, WIRES AND INSULATORS',TEAL];
// ---------- 部品 ----------
function tlWire(xa,ya,xb,yb,s,col,lw,o={}){x.save();x.globalAlpha*=o.a??1;if(o.glow){x.shadowColor=col;x.shadowBlur=o.blur||12}x.strokeStyle=col;x.lineWidth=lw;x.lineCap='round';x.beginPath();x.moveTo(xa,ya);x.quadraticCurveTo((xa+xb)/2,(ya+yb)/2+2*s,xb,yb);x.stroke();x.restore()}
function tlDots(xa,ya,xb,yb,s,n,sp,t,col,r=4,a=1){for(let j=0;j<n;j++){const k=((t*sp)+j/n)%1,px=xa+(xb-xa)*k,py=ya+(yb-ya)*k+4*s*k*(1-k);circ(px,py,r,col,{glow:col,blur:10,a})}}
function tlPyl(px,gy,h,o={}){const a=o.a??1,w0=h*.17,w1=h*.035,hb=h*.9,n=6,arm=o.arm||h*.17;x.save();x.globalAlpha*=a;x.strokeStyle=o.col||'rgba(200,214,235,.85)';x.lineWidth=o.lw||2;if(o.glow){x.shadowColor=o.col;x.shadowBlur=14}x.beginPath();
  x.moveTo(px-w0,gy);x.lineTo(px-w1,gy-hb);x.moveTo(px+w0,gy);x.lineTo(px+w1,gy-hb);x.moveTo(px-w1,gy-hb);x.lineTo(px,gy-h);x.lineTo(px+w1,gy-hb);
  for(let i=0;i<=n;i++){const f=i/n,yy=gy-hb*f,ww=w0+(w1-w0)*f;x.moveTo(px-ww,yy);x.lineTo(px+ww,yy);if(i<n){const f2=(i+1)/n,y2=gy-hb*f2,w2=w0+(w1-w0)*f2;x.moveTo(px-ww,yy);x.lineTo(px+w2,y2);x.moveTo(px+ww,yy);x.lineTo(px-w2,y2)}}
  for(const f of[.6,.72,.84]){const yy=gy-h*f;x.moveTo(px-arm,yy);x.lineTo(px+arm,yy)}x.stroke();x.restore()}
const TLF=[.66,.78,.9];
function tlFront(px,gy,h,o={}){const a=o.a??1,w0=h*.18,w1=h*.035,hb=h*.9,n=7,arm=o.arm||h*.3;x.save();x.globalAlpha*=a;x.strokeStyle=o.col||'rgba(200,214,235,.85)';x.lineWidth=o.lw||3;if(o.glow){x.shadowColor=o.col;x.shadowBlur=16}x.beginPath();
  x.moveTo(px-w0,gy);x.lineTo(px-w1,gy-hb);x.moveTo(px+w0,gy);x.lineTo(px+w1,gy-hb);x.moveTo(px-w1,gy-hb);x.lineTo(px,gy-h);x.lineTo(px+w1,gy-hb);
  for(let i=0;i<=n;i++){const f=i/n,yy=gy-hb*f,ww=w0+(w1-w0)*f;x.moveTo(px-ww,yy);x.lineTo(px+ww,yy);if(i<n){const f2=(i+1)/n,y2=gy-hb*f2,w2=w0+(w1-w0)*f2;x.moveTo(px-ww,yy);x.lineTo(px+w2,y2);x.moveTo(px+ww,yy);x.lineTo(px-w2,y2)}}
  for(const f of TLF){const yy=gy-h*f;x.moveTo(px-arm,yy);x.lineTo(px+arm,yy)}x.stroke();x.restore()}
function tlIns(px,py,n,col=BLUE,a=1,glow=0){const sp=26;x.save();x.globalAlpha*=a;line(px,py,px,py+n*sp+6,'#8793a8',3);for(let i=0;i<n;i++){x.beginPath();x.ellipse(px,py+10+i*sp,27,9,0,0,7);x.fillStyle=mix('#1d2a44',col,.55);if(glow){x.shadowColor=col;x.shadowBlur=glow}x.fill();x.shadowBlur=0;x.strokeStyle=col;x.lineWidth=2;x.stroke()}x.restore();return py+n*sp+6}
function tlTips(px,gy,h,arm,ins){const L=[],R=[];for(const f of TLF){L.push([px-arm,gy-h*f+ins]);R.push([px+arm,gy-h*f+ins])}return[L,R]}
function tlCloud(px,py,s,a=1){x.save();x.globalAlpha*=a;x.fillStyle='#1b2438';[[0,0,60],[-60,12,44],[60,14,48],[-20,-22,46],[26,-20,44]].forEach(c=>{x.beginPath();x.arc(px+c[0]*s,py+c[1]*s,c[2]*s,0,7);x.fill()});x.restore()}
function tlBolt(x1,y1,x2,y2,seed,a=1,n=9){const pts=[[x1,y1]];for(let i=1;i<n;i++){const f=i/n;pts.push([x1+(x2-x1)*f+(rnd(seed+i)-.5)*40,y1+(y2-y1)*f+(rnd(seed+i+40)-.5)*16])}pts.push([x2,y2]);x.save();x.globalAlpha*=a;x.strokeStyle='#fff';x.lineWidth=5;x.lineJoin='round';x.shadowColor='#bfe4ff';x.shadowBlur=28;x.beginPath();pts.forEach((p,i)=>i?x.lineTo(p[0],p[1]):x.moveTo(p[0],p[1]));x.stroke();x.restore()}
function tlHeli(px,py,t,a=1){x.save();x.globalAlpha*=a;x.translate(px,py);x.fillStyle='#2a3a5c';x.strokeStyle=BLUE;x.lineWidth=2;x.beginPath();x.ellipse(0,0,46,22,0,0,7);x.fill();x.stroke();x.beginPath();x.moveTo(-40,-4);x.lineTo(-112,-12);x.lineTo(-112,-2);x.lineTo(-40,8);x.fill();x.stroke();
  x.fillStyle='rgba(143,176,234,.4)';x.beginPath();x.ellipse(20,-4,18,12,0,0,7);x.fill();line(-30,28,38,28,INK,3);line(-18,22,-18,28,INK,2);line(22,22,22,28,INK,2);line(0,-22,0,-30,INK,3);
  const rl=80*Math.abs(Math.cos(t*26));line(-rl,-30,rl,-30,INK,3,{a:.8});x.globalAlpha*=.25;x.beginPath();x.ellipse(0,-30,86,6,0,0,7);x.fillStyle=INK;x.fill();x.restore()}
function tlDrone(px,py,t,a=1){x.save();x.globalAlpha*=a;x.translate(px,py);rr(-18,-6,36,12,4,{fill:'#2a3a5c',stroke:TEAL,lw:2});for(const s of[-1,1]){line(s*18,-2,s*40,-12,'#8793a8',3);const rl=16*Math.abs(Math.cos(t*30+s));line(s*40-rl,-14,s*40+rl,-14,INK,3,{a:.8})}circ(0,10,4,GOLD2,{glow:GOLD});x.restore()}
function tlNote(a=1){txt('数は説明用のイメージ',1250,628,13,DIM,{al:'right',a})}

// ---------- 1 題 ----------
scene(6.5,'',TAGT,(u,d,t)=>{const g=x.createLinearGradient(0,0,0,H);g.addColorStop(0,'#0b1330');g.addColorStop(.62,'#3a3358');g.addColorStop(.75,'#7a4a52');g.addColorStop(.76,'#07101c');g.addColorStop(1,'#04070f');x.fillStyle=g;x.fillRect(0,0,W,H);
  for(let i=0;i<40;i++)circ(rnd(i)*W,rnd(i+50)*330,rnd(i+7)*1.4+.4,'#dfe8ff',{a:(.3+.6*Math.abs(Math.sin(t+i)))*.6});
  const P=[[1090,1],[820,.7],[620,.5],[480,.36],[380,.26],[310,.19],[262,.14],[228,.1]].map(p=>[p[0],505+75*p[1],310*p[1]]);
  P.forEach((p,i)=>tlPyl(p[0],p[1],p[2],{a:seg(u,.2+i*.12,.8+i*.12),lw:2.5*Math.max(.5,P[i][2]/310)}));
  for(let i=0;i<P.length-1;i++)for(const f of[.6,.72,.84]){const ya=P[i][1]-P[i][2]*f,yb=P[i+1][1]-P[i+1][2]*f,s=P[i][2]*.05;tlWire(P[i][0],ya,P[i+1][0],yb,s,'rgba(200,214,235,.8)',Math.max(1.2,2.5*P[i][2]/310));tlDots(P[i][0],ya,P[i+1][0],yb,s,2,.5,t,GOLD2,Math.max(1.8,3.5*P[i][2]/310))}
  title('鉄塔と電線とがいし','空中に、電気の道をかける',seg(u,.6,1.6),{y:140,size:76})},'warm');
cap(.8,6,'山や野をこえて、鉄塔の列が続く。空中に、電気の道がかかっている。');ev(.6,'ding');

// ---------- 2 3 つの部品 ----------
scene(12,'3 つの部品：鉄塔・電線・がいし',TAGT,(u,d,t)=>{bgPlant(t);const px=520,gy=610,h=400,arm=130,VX=1160,VY=440;
  line(0,VY,W,VY,'rgba(92,195,199,.3)',2);const[L,R]=tlTips(px,gy,h,arm,44);
  const hw=win(u,4,7.6,.4),hi=win(u,7.6,11.6,.4),ht=win(u,1,4,.4);
  [L,R].forEach(S=>S.forEach(p=>{line(p[0],p[1],VX,VY,'rgba(200,214,235,.5)',2.5);const q=along([[p[0],p[1]],[VX,VY]],((t*.3)%1));circ(q[0],q[1],4*(1-.6*((t*.3)%1)),GOLD2,{glow:GOLD});if(hw>0)line(p[0],p[1],VX,VY,GOLD,5,{a:hw,glow:GOLD})}));
  tlPyl(VX,VY+8,60,{lw:1.5,a:.7});
  tlFront(px,gy,h,{a:1});if(ht>0)tlFront(px,gy,h,{col:TEAL,glow:1,lw:4,a:ht});
  [L,R].forEach(S=>S.forEach((p,i)=>{tlIns(p[0],p[1]-44,2,BLUE,1,hi>0?hi*24:0);circ(p[0],p[1],6,GOLD,{a:1})}));
  const lab=(s,col,px_,py_,tx,ty,a)=>{if(a>0){pill(s,px_,py_,col,{a,size:22});arrow(tx,ty,tx+(px_<tx?-1:1)*0,ty,col,{a:0})}};
  if(ht>0){pill('鉄塔：支える',150,430,TEAL,{a:ht,size:24});arrow(230,440,px-60,470,TEAL,{a:ht,lw:3})}
  if(hw>0){pill('電線：運ぶ',1010,540,GOLD,{a:hw,size:24});arrow(960,520,880,420,GOLD,{a:hw,lw:3})}
  if(hi>0){pill('がいし：切りはなす',1030,200,BLUE,{a:hi,size:24});arrow(960,210,R[2][0]+24,R[2][1]-32,BLUE,{a:hi,lw:3})}
  pill('電線のまわりの空気も、絶縁の役をしている',640,80,DIM,{a:seg(u,9,9.8),size:18,tc:INK})},'warm');
cap(.5,6,'架空送電線は、3 つの部品でできている。鉄塔が支え、電線が運ぶ。');cap(6.3,11.5,'がいしは、電線と鉄塔のあいだを切りはなす。間の空気も、絶縁の役をする。');ev(1.5,'tick');ev(4.5,'tick');ev(7.8,'tick');ev(10.5,'ok');

// ---------- 3 電線の断面 ----------
scene(12,'電線の断面：鋼とアルミ',TAGT,(u,d,t)=>{bgPlant(t);const cx=380,cy=370,r=17;
  const air=x.createRadialGradient(cx,cy,110,cx,cy,250);air.addColorStop(0,'rgba(127,168,245,.22)');air.addColorStop(1,'rgba(127,168,245,0)');x.fillStyle=air;x.fillRect(cx-260,cy-260,520,520);
  const ring=(n,R,col,a,off=0,glowK=0)=>{for(let i=0;i<n;i++){const an=i/n*Math.PI*2+off,px=cx+Math.cos(an)*R,py=cy+Math.sin(an)*R;circ(px,py,r,col,{a});circ(px,py,r,'rgba(0,0,0,.4)',{stroke:1,lw:2,a});if(glowK)circ(px,py,r,GOLD,{stroke:1,lw:3,a:a*glowK*(.3+.7*Math.abs(Math.sin(t*3+i))),glow:GOLD})}};
  const a1=out(seg(u,.6,1.6)),a2=out(seg(u,3,4)),a3=out(seg(u,4,5));
  circ(cx,cy,r,'#7d889c',{a:a1});circ(cx,cy,r,'rgba(0,0,0,.4)',{stroke:1,lw:2,a:a1});ring(6,32,'#7d889c',a1);ring(12,64,'#dfe6f2',a2,0,seg(u,6,7));ring(18,96,'#dfe6f2',a3,.1,seg(u,6,7));
  txt('空気',cx,cy+160,20,BLUE,{w:900,a:seg(u,8,8.8)});circ(cx,cy,150,BLUE,{stroke:1,lw:1.5,a:.45*seg(u,8,8.8),dash:1});
  const L=[['中心：鋼の線','強さを受け持つ','#9aa6bb',1.5,[cx,cy]],['まわり：アルミの線','電気を運ぶ','#dfe6f2',3.5,[cx+64,cy]],['被覆はない','むき出しの線','#ff9d92',5.5,[cx+112,cy+10]],['まわりの空気','絶縁の役をする',BLUE,8,[cx+150,cy-40]]];
  L.forEach((q,i)=>{const a=seg(u,q[3],q[3]+.7),y=170+i*105;card(700,y-38,500,84,q[2],a,0);txt(q[0],730,y-8,23,q[2],{al:'left',w:900,a});txt(q[1],730,y+24,18,INK,{al:'left',w:700,a});arrow(698,y+4,q[4][0]+(i?12:0),q[4][1],q[2],{a:a*.8,lw:2.5,h:10})});
  pill('流れる電気は、おもにアルミの部分を通る',640,606,GOLD,{a:seg(u,6.5,7.3),size:18})},'cool');
cap(.5,6,'電線の中心は、鋼の線。強さを受け持つ。まわりはアルミの線で、電気を運ぶ。');cap(6.3,11.5,'被覆はない、むき出しの線だ。まわりの空気が、絶縁の役をする。');ev(2,'tick');ev(4,'tick');ev(7,'ok');

// ---------- 4 がいし ----------
scene(12,'がいし：電圧が高いほど、長く連ねる',TAGT,(u,d,t)=>{bgPlant(t);
  const S=[[300,4,'66 kV',GREEN,1,3.2],[640,8,'154 kV',GOLD,3.4,6.4],[980,13,'500 kV',RED,6.6,9.6]];
  S.forEach((q,i)=>{const a=seg(u,q[4]-.3,q[4]+.5),n=Math.max(1,Math.round(1+(q[1]-1)*ease(seg(u,q[4],q[5])))),px=q[0];rr(px-70,150,140,18,6,{fill:'#56627a',a});txt('鉄塔のうで',px,146,15,DIM,{w:700,a});
    const by=tlIns(px,168,n,BLUE,a);circ(px,by+16,10,GOLD,{glow:GOLD,a});line(px,by+26,px,by+56,GOLD,5,{a});pill(q[2],px,596,q[3],{a,size:20});
    if(seg(u,q[5],q[5]+.6)>0){const pa=seg(u,q[5],q[5]+.6),pts=[[px,by+16]];for(let j=0;j<n;j++)pts.push([px+(j%2?-26:26),168+10+j*26]);pts.push([px,168]);path(pts,pa,RED,2.5,{dash:[5,6],off:-t*40,glow:RED,a:.9});txt('逃げる道',px+58,168+(by-168)/2,15,RED,{al:'left',w:900,a:pa*.9})}});
  pill('電圧が高いほど、長く連ねる',640,56,TEAL,{a:seg(u,.6,1.2),size:22});pill('長いほど、電気が表面をつたって逃げる道も長くなる',640,102,RED,{a:seg(u,9.8,10.6),size:17});tlNote(seg(u,1,2))},'bright');
cap(.5,6,'がいしは、皿をつなげた形をしている。電圧が高いほど、長く連ねる。');cap(6.3,11.5,'電気が、表面をつたって鉄塔へ逃げる道を、長くするためだ。');ev(2,'tick');ev(5,'tick');ev(8,'tick');ev(10,'ok');

// ---------- 5 束ねた電線 ----------
scene(12,'束ねた電線：1 相に何本も',TAGT,(u,d,t)=>{bgPlant(t);const cx=390,cy=350,cfg=[[[0,0]],[[-38,0],[38,0]],[[-40,-40],[40,-40],[-40,40],[40,40]]];
  const w=[1-seg(u,3.6,4.4),seg(u,3.6,4.4)*(1-seg(u,7.6,8.4)),seg(u,7.6,8.4)],cor=[1,.6,.3],cur=[.3,.6,1];
  const cv_=cor[0]*w[0]+cor[1]*w[1]+cor[2]*w[2],cu_=cur[0]*w[0]+cur[1]*w[1]+cur[2]*w[2];
  cfg.forEach((cf,ci)=>{const a=w[ci];if(a<=0)return;if(ci===1)line(cx-38,cy,cx+38,cy,'#8793a8',4,{a});if(ci===2){line(cx-40,cy-40,cx+40,cy-40,'#8793a8',3,{a});line(cx-40,cy+40,cx+40,cy+40,'#8793a8',3,{a});line(cx-40,cy-40,cx-40,cy+40,'#8793a8',3,{a});line(cx+40,cy-40,cx+40,cy+40,'#8793a8',3,{a})}
    cf.forEach(p=>{circ(cx+p[0],cy+p[1],24,'#dfe6f2',{a});circ(cx+p[0],cy+p[1],24,'rgba(0,0,0,.4)',{stroke:1,lw:2,a});circ(cx+p[0],cy+p[1],24+14*cor[ci],BLUE,{stroke:1,lw:2.5,a:a*.7,glow:BLUE});
      for(let k=0;k<10;k++){const an=k*.628+t*.5*(1+ci),rr0=26+8*cor[ci]+Math.abs(Math.sin(t*5+k+ci))*14*cor[ci];line(cx+p[0]+Math.cos(an)*(24+3),cy+p[1]+Math.sin(an)*(24+3),cx+p[0]+Math.cos(an)*rr0,cy+p[1]+Math.sin(an)*rr0,'#bfe4ff',2,{a:a*.6*cor[ci]})}})});
  txt(['束ねない','2 本を束ねる','もっと束ねる'][w[2]>.5?2:(w[1]>.5?1:0)].replace('2 本を','').replace('束ねる','束ねる')||'',cx,cy+135,24,INK,{w:900});
  txt('1 相の断面',cx,cy-135,17,DIM,{w:700});
  txt('流せる電流',700,250,20,GOLD,{al:'left',w:900});rr(700,266,440,26,13,{stroke:DIM,lw:2});rr(702,268,436*cu_,22,11,{fill:GOLD});
  txt('コロナ（空気が帯電する現象）',700,360,20,BLUE,{al:'left',w:900});rr(700,376,440,26,13,{stroke:DIM,lw:2});rr(702,378,436*cv_,22,11,{fill:BLUE});
  pill('束ねると、流せる電流がふえる',900,470,GOLD,{a:seg(u,5,5.8),size:19});pill('束ねると、コロナがへる',900,520,BLUE,{a:seg(u,9,9.8),size:19});tlNote(seg(u,1,2))},'road');
cap(.5,6,'高い電圧では、1 相に何本も電線を束ねる。');cap(6.3,11.5,'流せる電流がふえ、まわりの空気が帯電するコロナも、おさえられる。');ev(2,'tick');ev(4.5,'up');ev(8.5,'up');

// ---------- 6 たるみ ----------
scene(13,'たるみ：地面との距離を保つ',TAGT,(u,d,t)=>{const gy=580,xa=250,xb=1030,ya=240,hot=ease(seg(u,2,6)),cu=ease(seg(u,7.5,11.5)),sag=55+45*hot+55*cu;
  const g=x.createLinearGradient(0,0,0,gy);g.addColorStop(0,mix('#0a1530','#2a4a7a',hot*(1-seg(u,6.5,7.5))));g.addColorStop(1,mix('#0c1a33','#b5694f',hot*(1-seg(u,6.5,7.5))*.8));x.fillStyle=g;x.fillRect(0,0,W,gy);x.fillStyle='#07101c';x.fillRect(0,gy,W,H-gy);line(0,gy,W,gy,'rgba(92,195,199,.45)',2);
  const sa=hot*(1-seg(u,6.5,7.5));if(sa>0){const sx=1130,sy=130;const m=x.createRadialGradient(sx,sy,10,sx,sy,120);m.addColorStop(0,'rgba(255,224,150,.55)');m.addColorStop(1,'rgba(255,224,150,0)');x.fillStyle=m;x.globalAlpha=sa;x.fillRect(sx-120,sy-120,240,240);circ(sx,sy,28,'#FFE9B0',{glow:'#FFD77A',blur:30,a:sa});x.globalAlpha=1}
  tlPyl(xa,gy,340,{lw:3});tlPyl(xb,gy,340,{lw:3});const wc=mix('#c8d4ea',RED,cu*.9);
  [.84].forEach(f=>{const y=gy-340*f;tlWire(xa,y,xb,y,sag,wc,5,{glow:cu>.2,blur:10});tlDots(xa,y,xb,y,sag,Math.round(3+cu*8),.2+cu*.3,t,GOLD2,4)});
  [.6,.72].forEach(f=>{const y=gy-340*f;tlWire(xa,y,xb,y,sag*.9,'rgba(200,214,235,.35)',3)});
  const mx=(xa+xb)/2,wy=ya-0+(gy-340*.84-ya)+sag,topT=gy-340*.84+sag; // 線の中央の高さ
  const tx=mx,tree=470;x.fillStyle='#0f2a22';x.beginPath();x.moveTo(tx,tree-6);x.lineTo(tx-44,tree+70);x.lineTo(tx+44,tree+70);x.closePath();x.fill();x.beginPath();x.moveTo(tx,tree-46);x.lineTo(tx-36,tree+20);x.lineTo(tx+36,tree+20);x.closePath();x.fill();line(tx,tree+70,tx,gy,'#4a3a2a',8);
  const cl=tree-46-topT,ccol=cl>90?GREEN:(cl>55?GOLD:RED);if(cl>8){arrow(tx+70,topT+6,tx+70,tree-46,ccol,{lw:3});arrow(tx+70,tree-46,tx+70,topT+6,ccol,{lw:3});txt('木との距離',tx+90,(topT+tree-46)/2,17,ccol,{al:'left',w:900})}
  pill('暑い日：金属が伸びて、たるむ',330,100,GOLD,{a:seg(u,2.4,3)*(1-seg(u,6.6,7.2)),size:19});pill('電流を流しすぎる：熱で伸びる',330,100,RED,{a:seg(u,8,8.6),size:19});
  pill('距離がなくなる前に、流せる量が決まる',640,640,TEAL,{a:seg(u,11,11.8),size:18})},'tense');
cap(.5,6.5,'電線は、わざとたるませて張る。気温が上がると、金属が伸びて、たるみが増える。');cap(6.8,12.5,'電流を流しすぎても、熱で伸びる。木や地面との距離が、流せる量を縛る。');ev(2,'up');ev(7,'buzz');ev(10,'alarm');

// ---------- 7 架空地線 ----------
scene(12,'いちばん上の細い線：雷を逃がす',TAGT,(u,d,t)=>{const px=520,gy=610,h=370,VX=1160,VY=440,flash=(u>3.5&&u<4.3)||(u>8.2&&u<9),fl=flash?(Math.sin(t*60)>0?1:.5):0;
  const g=x.createLinearGradient(0,0,0,H);g.addColorStop(0,mix('#070a14','#2a3550',fl*.5));g.addColorStop(1,'#0a1526');x.fillStyle=g;x.fillRect(0,0,W,H);line(0,VY,W,VY,'rgba(92,195,199,.3)',2);
  tlCloud(px+Math.sin(t*.5)*30,80,1.2,seg(u,0,1));
  const[L,R]=tlTips(px,gy,h,120,44);[L,R].forEach(S=>S.forEach(p=>line(p[0],p[1],VX,VY,'rgba(200,214,235,.45)',2.5)));
  const ax=px,ay=gy-h;line(ax,ay,VX,VY-4,'#9fb0c8',2.5,{a:.9});line(ax,ay,px-200,ay+60,'#9fb0c8',2.5,{a:.9});
  tlFront(px,gy,h,{});[L,R].forEach(S=>S.forEach(p=>{tlIns(p[0],p[1]-44,2,BLUE);circ(p[0],p[1],6,GOLD)}));
  const sa=seg(u,3.5,4)*(1-seg(u,8,8.2))+seg(u,8.2,8.6);const hit=flash;
  if(hit){tlBolt(px-40,135,ax,ay,Math.floor(t*20),1);const w0=h*.18,w1=h*.035,hb=h*.9;[-1,1].forEach(sd=>{line(px+sd*w1,gy-hb,px+sd*w0,gy,GOLD2,7,{glow:GOLD,blur:24,a:1});circ(px+sd*w0,gy,10,GOLD2,{glow:GOLD})});ring(px,gy,40+((t*60)%60),GOLD,.8)}
  x.fillStyle=`rgba(255,255,255,${fl*.12})`;x.fillRect(0,0,W,H);
  circ(ax,ay,7,'#9fb0c8');pill('架空地線',px+210,ay-30,TEAL,{a:seg(u,.8,1.5),size:22});arrow(px+150,ay-24,ax+10,ay,TEAL,{a:seg(u,.8,1.5),lw:2.5});
  pill('雷は、電線ではなく、ここに落ちる',200,200,GOLD,{a:seg(u,2,2.8),size:18});pill('鉄塔を通って、大地へ逃がす',170,460,GREEN,{a:seg(u,5,5.8),size:18});pill('電線は、守られる',900,540,GREEN,{a:seg(u,6.5,7.3),size:18})},'tense');
cap(.5,6,'鉄塔のいちばん上には、細い線が張ってある。架空地線という。');cap(6.3,11.5,'雷を電線の代わりに受けて、鉄塔から大地へ逃がす。');ev(3.6,'big');ev(4.2,'thud');ev(8.2,'big');

// ---------- 8 2 回線 ----------
scene(12,'2 回線：片方が止まっても送れる',TAGT,(u,d,t)=>{bgPlant(t);const px=420,gy=600,h=400,arm=120,VX=1160,VY=440;line(0,VY,W,VY,'rgba(92,195,199,.3)',2);const[L,R]=tlTips(px,gy,h,arm,44);const off=seg(u,5,5.6);
  const cl=[[L,GOLD],[R,GREEN]];cl.forEach(([S,col],ci)=>{const dead=ci===0?off:0;S.forEach((p,k)=>{const c=mix(col,'#4a5568',dead),lw=3+(ci===1?off*3:0);line(p[0],p[1],VX,VY,c,lw,{glow:dead<.5?col:null,blur:10});for(let j=0;j<(ci===1&&off>.5?5:3);j++){const q=along([[p[0],p[1]],[VX,VY]],((t*(.3+(ci===1?off*.2:0))+j/(ci===1&&off>.5?5:3)+k*.1)%1));circ(q[0],q[1],4*(1-.45*((t*.3)%1)),'#fff',{a:(1-dead)*.9})}})});
  tlPyl(VX,VY+8,60,{lw:1.5,a:.7});tlFront(px,gy,h,{});[L,R].forEach((S,ci)=>S.forEach(p=>{tlIns(p[0],p[1]-44,2,BLUE);circ(p[0],p[1],6,ci===0&&off>.5?DIM:(ci?GREEN:GOLD))}));
  if(off>0){txt('×',L[1][0]-30,L[1][1],54,RED,{w:900,a:off,glow:RED});pill('点検のため止める',L[1][0]-100,L[2][1]-70,RED,{a:off,size:18})}
  pill('回線 1',L[0][0]-30,L[0][1]-125,GOLD,{a:seg(u,.8,1.4),size:19});pill('回線 2',R[0][0]+30,R[0][1]-125,GREEN,{a:seg(u,.8,1.4),size:19});
  txt('送る量',900,200,20,INK,{al:'left',w:900});rr(900,216,300,26,13,{stroke:DIM,lw:2});const b1=.5*(1-off),b2=.5+.5*off;rr(902,218,296*b1,22,11,{fill:GOLD});rr(902+296*b1,218,296*b2,22,11,{fill:GREEN});txt('回線 1',900,262,15,GOLD,{al:'left',w:700});txt('回線 2',1200,262,15,GREEN,{al:'right',w:700});
  pill('もう片方が、全部を受けもつ',900,530,GREEN,{a:seg(u,6.5,7.3),size:18});pill('点検や修理もできる',900,580,TEAL,{a:seg(u,8.5,9.3),size:18})},'warm');
cap(.5,6,'1 つの鉄塔に、2 回線をのせることが多い。');cap(6.3,11.5,'片方が止まっても、もう片方で送れる。点検や修理もできる。');ev(2,'tick');ev(5,'down');ev(8,'ok');

// ---------- 9 見回り ----------
scene(12,'見回り：歩いて、飛んで、点検する',TAGT,(u,d,t)=>{const sc=u*70+100,gy=600,SP=380;
  const g=x.createLinearGradient(0,0,0,gy);g.addColorStop(0,'#0d1b3a');g.addColorStop(1,'#4a4060');x.fillStyle=g;x.fillRect(0,0,W,H);
  for(let i=0;i<40;i++)circ(rnd(i)*W,rnd(i+50)*260,rnd(i+7)*1.4+.4,'#dfe8ff',{a:(.3+.6*Math.abs(Math.sin(t+i)))*.5});
  x.fillStyle='#0a1428';x.beginPath();x.moveTo(0,H);for(let px=0;px<=W;px+=10)x.lineTo(px,520-60*(.5+.3*Math.sin((px+sc*.4)*.006)+.2*Math.sin((px+sc*.4)*.013)));x.lineTo(W,H);x.fill();x.fillStyle='#07101c';x.fillRect(0,gy-10,W,H);line(0,gy-10,W,gy-10,'rgba(92,195,199,.4)',2);
  const n0=Math.floor(sc/SP)-1,P=[];for(let n=n0;n<n0+5;n++)P.push(n*SP-sc);
  const hx=420,hy=215+Math.sin(t*2)*8,dx=930,dy=395+Math.sin(t*2.6)*6,H0=gy-10,th=240;
  for(let i=0;i<P.length-1;i++)[.6,.72,.84].forEach(f=>{const y=H0-th*f;tlWire(P[i],y,P[i+1],y,20,'rgba(200,214,235,.75)',2.5)});
  P.forEach(p=>tlPyl(p,H0,th,{lw:2.5}));
  P.forEach(p=>{if(p<hx-20&&p>40){const a=seg(u,1,1.6);circ(p,H0-th-26,15,GREEN,{stroke:1,lw:3,a,glow:GREEN});check(p,H0-th-26,13,GREEN,a)}});
  const cg=x.createLinearGradient(0,hy,0,H0-th*.7);cg.addColorStop(0,'rgba(239,221,154,.35)');cg.addColorStop(1,'rgba(239,221,154,.06)');x.fillStyle=cg;x.beginPath();x.moveTo(hx+8,hy+16);x.lineTo(hx-90,H0-th*.62);x.lineTo(hx+110,H0-th*.62);x.closePath();x.fill();
  const dg=x.createLinearGradient(0,dy,0,dy+60);dg.addColorStop(0,'rgba(92,195,199,.4)');dg.addColorStop(1,'rgba(92,195,199,.05)');x.fillStyle=dg;x.beginPath();x.moveTo(dx,dy+8);x.lineTo(dx-50,dy+90);x.lineTo(dx+50,dy+90);x.closePath();x.fill();
  tlHeli(hx,hy,t);tlDrone(dx,dy,t);
  pill('ヘリコプター：広い範囲を、空から',hx,hy-80,GOLD,{a:seg(u,1.5,2.2),size:18});pill('ドローン：近くから、細かく',dx,dy-50,TEAL,{a:seg(u,4,4.8),size:18});
  pill('鉄塔まで歩いて、足もとも見る',300,640,GREEN,{a:seg(u,7,7.8),size:18});pill('電気を流したまま、作業する方法もある',900,640,BLUE,{a:seg(u,9,9.8),size:18})},'road');
cap(.5,6,'送電線は、歩いて、ヘリコプターやドローンで、見回って点検する。');cap(6.3,11.5,'がいしや電線の傷みを、早く見つける。電気を流したまま作業する方法もある。');ev(2,'whoosh');ev(6,'ping');ev(9,'ping');

// ---------- 10 しめ ----------
scene(6.5,'',TAGT,(u,d,t)=>{endcard(u,t,'鉄塔が支え、電線が運び、がいしが切りはなす。','空中に、電気の道をかける')},'bright');
cap(.8,6,'支える、運ぶ、切りはなす。その 3 つで、空中の道ができている。');ev(2,'big');
