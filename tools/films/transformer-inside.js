const TAGF2=['INSIDE A TRANSFORMER',BLUE];
const TFW=Math.PI*2*.6;
// ---------- 部品 ----------
function tfCoil(cx,cy,s,n,col,a=1,h=70){n=Math.max(1,Math.round(n));for(let i=0;i<n;i++){const yy=cy-h*s+(2*h*s)*(i+.5)/n;x.save();x.globalAlpha*=a;x.strokeStyle=col;x.lineWidth=3.5*s+1;x.shadowColor=col;x.shadowBlur=6;x.beginPath();x.ellipse(cx,yy,50*s,Math.min(11*s,h*s/n*.9),0,0,7);x.stroke();x.restore()}}
function tfSrc(px,py,r,kind,a=1,on=1){circ(px,py,r,'rgba(8,16,30,.95)',{a});circ(px,py,r,GOLD,{stroke:1,lw:3,a,glow:GOLD});
  if(kind==='ac')curve(xx=>py-r*.35*Math.sin((xx-px)/r*Math.PI*1.6),px-r*.6,px+r*.6,GOLD,a,2.5,30);
  else{line(px-r*.25,py-r*.5,px-r*.25,py+r*.5,GOLD,3,{a});line(px+r*.25,py-r*.28,px+r*.25,py+r*.28,GOLD,3,{a})}}
function tfLamp(px,py,r,b,a=1){circ(px,py,r+10*b,`rgba(239,221,154,${.25*b})`,{a});circ(px,py,r,mix('#1b2638',GOLD2,b),{a,glow:b>.05?GOLD2:null,blur:30*b});circ(px,py,r,DIM,{stroke:1,lw:2.5,a});line(px-r*.5,py-r*.5,px+r*.5,py+r*.5,'rgba(0,0,0,.5)',2,{a});line(px+r*.5,py-r*.5,px-r*.5,py+r*.5,'rgba(0,0,0,.5)',2,{a})}
function tfRig(cx,cy,s,u,t,o={}){const a=o.a??1,sn=Math.sin(TFW*u),cs=Math.cos(TFW*u),n1=o.n1??8,n2=o.n2??8,fl=o.flux||'ac';
  const L=cx-175*s,R=cx+175*s,T=cy-115*s,B=cy+115*s;
  rr(cx-210*s,cy-150*s,420*s,300*s,12*s,{fill:'#56627a',a});rr(cx-140*s,cy-80*s,280*s,160*s,6*s,{fill:'#0a1526',a});
  for(let i=1;i<4;i++){line(cx-210*s,cy-150*s+i*18*s,cx+210*s,cy-150*s+i*18*s,'rgba(0,0,0,.18)',1,{a});line(cx-210*s,cy+150*s-i*18*s,cx+210*s,cy+150*s-i*18*s,'rgba(0,0,0,.18)',1,{a})}
  const FLP=[[L,T],[R,T],[R,B],[L,B],[L,T]];
  if(fl!=='none'){const N=22,disp=fl==='ac'?-.1*cs:0,al=fl==='ac'?.3+.7*Math.abs(sn):(o.dcK??.9);for(let i=0;i<N;i++){const p=((i/N+disp)%1+1)%1,q=along(FLP,p);circ(q[0],q[1],4*s+1.5,TEAL,{glow:TEAL,blur:10,a:a*al})}}
  tfCoil(L,cy,s,n1,GOLD,a);tfCoil(R,cy,s,n2,o.c2||GREEN,a);
  if(o.src!=='none'){const xs=cx-330*s,top=[[xs,cy-28*s],[xs,cy-70*s],[L-50*s,cy-70*s]],bot=[[L-50*s,cy+70*s],[xs,cy+70*s],[xs,cy+28*s]];
    line(xs,cy-28*s,xs,cy-70*s,GOLD,3,{a});line(xs,cy-70*s,L-50*s,cy-70*s,GOLD,3,{a});line(L-50*s,cy+70*s,xs,cy+70*s,GOLD,3,{a});line(xs,cy+70*s,xs,cy+28*s,GOLD,3,{a});
    if(o.src==='ac'||o.dcOn){const m=o.src==='ac'?-.08*cs:0;for(let j=0;j<4;j++){const p=((j/4+m)%1+1)%1,q=along(top,p),q2=along(bot,p);const aa=o.src==='ac'?a:a*(o.dcFade??1);circ(q[0],q[1],4*s+1,'#fff',{a:aa});circ(q2[0],q2[1],4*s+1,'#fff',{a:aa})}}
    tfSrc(xs,cy,28*s,o.src||'ac',a)}
  if(o.lamp){const xl=cx+330*s,top=[[R+50*s,cy-70*s],[xl,cy-70*s],[xl,cy-28*s]],bot=[[xl,cy+28*s],[xl,cy+70*s],[R+50*s,cy+70*s]];
    line(R+50*s,cy-70*s,xl,cy-70*s,GREEN,3,{a});line(xl,cy-70*s,xl,cy-28*s,GREEN,3,{a});line(xl,cy+28*s,xl,cy+70*s,GREEN,3,{a});line(xl,cy+70*s,R+50*s,cy+70*s,GREEN,3,{a});
    const b=o.b??Math.abs(cs);if(fl==='ac'&&b>.05){const m=.07*sn;for(let j=0;j<4;j++){const p=((j/4+m)%1+1)%1,q=along(top,p),q2=along(bot,p);circ(q[0],q[1],4*s+1,'#fff',{a:a*b});circ(q2[0],q2[1],4*s+1,'#fff',{a:a*b})}}
    tfLamp(xl,cy,28*s,b,a)}}
function tfScope(x0,x1,y0,amp,u,ratio,a=1){axes(x0,y0+amp+16,x1-x0,2*amp+30,'時間','',a);line(x0,y0,x1,y0,DIM,1.5,{a:a*.6,dash:[4,6]});curve(px=>y0-amp*Math.sin(TFW*(u-(x1-px)/(x1-x0)*3)),x0,x1,GOLD,a,3,100);if(ratio!=null)curve(px=>y0-amp*ratio*Math.cos(TFW*(u-(x1-px)/(x1-x0)*3)),x0,x1,GREEN,a,3,100);line(x1,y0-amp-10,x1,y0+amp+10,INK,2,{a})}
function tfNote(a=1){txt('数は説明用のイメージ',1250,628,13,DIM,{al:'right',a})}
function tfHouse(px,gy,s,lit=1,a=1){x.save();x.globalAlpha*=a;x.translate(px,gy);x.scale(s,s);x.fillStyle='#101c30';x.strokeStyle='rgba(200,214,235,.7)';x.lineWidth=2;x.fillRect(-50,-70,100,70);x.strokeRect(-50,-70,100,70);
  x.beginPath();x.moveTo(-62,-70);x.lineTo(0,-118);x.lineTo(62,-70);x.closePath();x.fillStyle='#16233a';x.fill();x.stroke();x.fillStyle=mix('#1b2638',GOLD2,lit);if(lit>0){x.shadowColor=GOLD2;x.shadowBlur=20*lit}x.fillRect(-40,-56,26,26);x.fillRect(14,-56,26,26);x.shadowBlur=0;x.fillStyle='#0a1426';x.fillRect(-8,-34,16,34);x.restore()}
function tfBushing(px,py,h,a=1){x.save();x.globalAlpha*=a;x.fillStyle='#b9a98a';x.strokeStyle='#6d5f45';x.lineWidth=2;for(let i=0;i<5;i++){x.beginPath();x.roundRect(px-12-(i%2?3:0),py-h+i*h/5,24+(i%2?6:0),h/5-2,3);x.fill();x.stroke()}x.restore()}
function tfFan(px,py,r,t,a=1){circ(px,py,r,DIM,{stroke:1,lw:3,a});x.save();x.globalAlpha*=a;x.translate(px,py);x.rotate(t*14);for(let i=0;i<3;i++){x.rotate(Math.PI*2/3);line(0,0,r-4,0,TEAL,6)}x.restore();circ(px,py,5,INK,{a})}

// ---------- 1 題 ----------
scene(6.5,'',TAGF2,(u,d,t)=>{bgPlant(t);tfRig(640,470,.9,u+1,t,{lamp:1,b:Math.abs(Math.cos(TFW*(u+1)))*seg(u,1,2),a:seg(u,.3,1.2)});title('変圧器の中','鉄心と 2 つの巻線で、電圧を変える',seg(u,.6,1.6),{y:150,size:84})},'cool');
cap(.8,6,'送電の途中で、電圧を上げ下げする。その主役が、変圧器だ。');ev(.6,'ding');

// ---------- 2 鉄心とコイル ----------
scene(12,'鉄の輪と、2 つのコイル',TAGF2,(u,d,t)=>{bgPlant(t);const cx=560,cy=370;tfRig(cx,cy,1,u,t,{flux:'ac',src:'ac',lamp:0,c2:DIM});
  const a1=seg(u,.8,1.5),a2=seg(u,2.2,3),a3=seg(u,3.6,4.4);
  pill('鉄心（鉄の輪）',cx,150,TEAL,{a:a1,size:20});arrow(cx,168,cx,214,TEAL,{a:a1,lw:3});
  pill('1 次側のコイル',cx-175,592,GOLD,{a:a2,size:19});pill('2 次側のコイル',cx+175,592,GREEN,{a:a3,size:19});
  txt('交流',cx-330,cy+52,18,GOLD,{w:900,a:a2});
  txt('磁気',cx,cy-6,26,TEAL,{w:900,a:seg(u,5,5.8)});txt('輪の中を行き来する',cx,cy+28,17,TEAL,{w:700,a:seg(u,5,5.8)});
  tfScope(900,1230,330,70,u,null,seg(u,6,7));txt('流す交流',1065,235,18,GOLD,{w:900,a:seg(u,6,7)});pill('電流が行き来 → 磁気も行き来',1065,450,TEAL,{a:seg(u,8.2,9),size:17})},'cool');
cap(.5,6,'鉄の輪、つまり鉄心に、2 つのコイルを巻く。片方に交流を流す。');cap(6.3,11.5,'電流が行き来するたびに、鉄心の中を、磁気も行き来する。');ev(2,'tick');ev(6,'start');ev(9,'tick');

// ---------- 3 電圧が生まれる ----------
scene(12,'磁気が変わると、電圧が生まれる',TAGF2,(u,d,t)=>{bgPlant(t);const cx=470,cy=360;tfRig(cx,cy,.95,u,t,{flux:'ac',src:'ac',lamp:1});
  const a1=seg(u,1,1.8);line(cx-90,cy,cx+90,cy,DIM,2,{a:a1,dash:[6,6]});pill('線でつながっていない',cx,cy-4,RED,{a:a1,size:14,fill:'rgba(10,21,38,.97)'});
  tfScope(870,1230,300,60,u,1,seg(u,3.5,4.5));txt('もとの電気',1050,215,17,GOLD,{w:900,a:seg(u,3.5,4.5)});txt('生まれた電気',1050,395,17,GREEN,{w:900,a:seg(u,3.5,4.5)});
  pill('磁気の変化が、電圧を生む',cx,592,TEAL,{a:seg(u,6,6.8),size:21});pill('磁気を介して、電気が伝わる',1050,470,GOLD,{a:seg(u,8.5,9.3),size:17})},'tense');
cap(.5,6,'磁気が変化すると、もう片方のコイルに、電圧が生まれる。');cap(6.3,11.5,'2 つのコイルは、線でつながっていない。それでも電気が伝わる。');ev(2,'tick');ev(5,'ping');ev(8,'ok');

// ---------- 4 巻数の比 ----------
scene(13,'巻数の比 ＝ 電圧の比',TAGF2,(u,d,t)=>{bgPlant(t);const cx=450,cy=360;
  const n2=8-4*ease(seg(u,2.5,4.5))+12*ease(seg(u,7.5,9.5));
  tfRig(cx,cy,.9,u,t,{flux:'ac',src:'ac',lamp:0,n1:8,n2,c2:GREEN});
  const bx=[900,1040],base=540,hh=140,vin=hh,vout=hh*n2/8;
  line(840,base,1120,base,DIM,2);rr(bx[0]-30,base-vin,60,vin,6,{fill:GOLD});rr(bx[1]-30,base-vout,60,vout,6,{fill:GREEN});
  txt('入る電圧',bx[0],base+24,17,GOLD,{w:900});txt('出る電圧',bx[1],base+24,17,GREEN,{w:900});
  txt('1 次側の巻数',cx-175,cy+150+30,17,GOLD,{w:900});txt('2 次側の巻数',cx+175,cy+150+30,17,GREEN,{w:900});
  const dn=seg(u,3.5,4.5)*(1-seg(u,7.2,7.8)),up=seg(u,9.5,10.3);
  pill('巻数が半分 → 電圧も半分（下げる）',640,95,GREEN,{a:dn,size:21});pill('巻数が 2 倍 → 電圧も 2 倍（上げる）',640,95,RED,{a:up,size:21});
  pill('巻数の比 ＝ 電圧の比',640,600,GOLD,{a:seg(u,1,1.8),size:22});tfNote(seg(u,2,3))},'road');
cap(.5,6.5,'電圧の比は、コイルの巻数の比で決まる。巻数を半分にすると、電圧も半分になる。');cap(6.8,12.5,'巻数を 2 倍にすれば、電圧も 2 倍。上げるにも、下げるにも使える。');ev(3,'dn');ev(5,'tick');ev(8,'up');ev(10.5,'ok');

// ---------- 5 電力は同じ ----------
scene(12,'電圧を上げれば、電流は下がる',TAGF2,(u,d,t)=>{bgPlant(t);const m=1+1.0*ease(seg(u,2,5))+1.0*ease(seg(u,7.2,9.5)),a=seg(u,.3,1);
  const ang=.16*(m-1);card(40,90,560,500,DIM,a,0);card(640,90,600,500,GOLD,a,0);
  x.save();x.translate(320,400);x.rotate(ang);rr(-230,-10,460,20,6,{fill:'#8793a8'});rr(-250,-96,150,76,10,{fill:'rgba(8,16,30,.95)',stroke:RED,lw:3});txt('電圧',-175,-58,24,RED,{w:900});rr(100,-96,150,76,10,{fill:'rgba(8,16,30,.95)',stroke:GREEN,lw:3});txt('電流',175,-58,24,GREEN,{w:900});x.restore();
  x.beginPath();x.moveTo(320,410);x.lineTo(280,500);x.lineTo(360,500);x.closePath();x.fillStyle='#56627a';x.fill();
  txt('電圧が上がると、電流は下がる',320,140,22,INK,{w:900,a});
  const w=150*m,h=150/m,x0=700,y0=500;line(x0,y0-300,x0,y0,DIM,2);line(x0,y0,x0+500,y0,DIM,2);txt('電圧',x0+500,y0-14,16,RED,{al:'right',w:900});txt('電流',x0+8,y0-290,16,GREEN,{al:'left',w:900});
  rr(x0,y0-h,w,h,6,{fill:'rgba(217,184,74,.25)',stroke:GOLD,lw:3,glow:GOLD});txt('電力',x0+w/2,y0-h/2,26,GOLD,{w:900});
  arrow(x0,y0+26,x0+w,y0+26,RED,{lw:2.5});arrow(x0-26,y0,x0-26,y0-h,GREEN,{lw:2.5});
  txt('面積 ＝ 電力。形が変わっても、面積は同じ',940,140,19,INK,{w:900,a});
  pill('変圧器は、電気をつくらない',640,636,TEAL,{a:seg(u,9,9.8),size:19})},'cool');
cap(.5,6,'電圧を上げても、電力はそのまま。電圧が上がれば、電流は下がる。');cap(6.3,11.5,'変圧器は、電気を作らない。形を変えて、受けわたすだけだ。');ev(3,'up');ev(6,'tick');ev(9,'ok');

// ---------- 6 直流では働かない ----------
scene(12,'直流では、働かない',TAGF2,(u,d,t)=>{bgPlant(t);card(30,80,600,500,GOLD,seg(u,.3,1),0);card(650,80,600,500,RED,seg(u,.3,1),0);
  txt('交流',330,120,28,GOLD,{w:900});txt('直流',950,120,28,RED,{w:900});
  tfRig(330,360,.52,u,t,{flux:'ac',src:'ac',lamp:1});
  const sw=u>3.2,dt=u-3.2,spike=sw?Math.exp(-dt*5):0,dcK=sw?.9:0;tfRig(950,360,.52,u,t,{flux:sw?'dc':'none',src:'dc',dcOn:sw,lamp:1,b:spike,dcK,dcFade:1});
  txt(sw?'スイッチを入れた':'スイッチを入れる前',950,200,18,sw?RED:DIM,{w:900});
  pill('磁気が変わりつづける',330,500,TEAL,{a:seg(u,1.5,2.3),size:18});pill('電圧が生まれつづける',330,545,GREEN,{a:seg(u,2.5,3.3),size:18});
  pill('磁気が変わらない',950,500,TEAL,{a:seg(u,5,5.8),size:18});pill('電圧は、生まれない',950,545,RED,{a:seg(u,6.5,7.3),size:18});
  pill('変わった一瞬だけ',950,455,GOLD,{a:win(u,3.2,5.5,.3),size:16})},'tense');
cap(.5,6,'交流なら、磁気が変わりつづけるので、電圧が生まれつづける。');cap(6.3,11.5,'直流は、磁気が変わらない。つないだ一瞬のほかは、何も生まれない。');ev(2,'tick');ev(3.2,'click');ev(7,'no');

// ---------- 7 油の風呂 ----------
scene(13,'油の風呂：絶縁と冷却',TAGF2,(u,d,t)=>{bgPlant(t);const tx=110,ty=200,tw=610,th=380;
  rr(tx,ty,tw,th,12,{fill:'rgba(217,150,50,.16)',stroke:'#8793a8',lw:4});
  tfBushing(300,ty,70);tfBushing(530,ty,70);line(300,ty-70,200,ty-90,GOLD,3);line(530,ty-70,640,ty-90,GOLD,3);
  tfRig(415,395,.5,u,t,{flux:'ac',src:'none',lamp:0});
  const hot=.4+.4*Math.abs(Math.sin(TFW*u));circ(415,395,120,`rgba(240,117,106,${.1*hot})`);
  const A=[[415,300],[415,250],[790,250]],B=[[1010,520],[415,520],[415,440]];
  const pipe_=(pts,c)=>{path(pts,1,'#2a3345',16);path(pts,1,c,2,{a:.5})};pipe_(A,RED);pipe_(B,BLUE);
  [0,1,2,3,4].forEach(i=>{const fx=810+i*50;rr(fx-14,250,28,270,10,{fill:'rgba(95,176,255,.14)',stroke:'#8793a8',lw:3})});line(790,250,1010,250,'#2a3345',16);line(790,520,1010,520,'#2a3345',16);
  const colAt=(k)=>mix(RED,BLUE,clamp(k)),sp=.08;
  for(let j=0;j<8;j++){const p=((t*sp*3+j/8)%1),q=along(A,p);circ(q[0],q[1],5,colAt(.05),{glow:RED,blur:10})}
  for(let i=0;i<5;i++)for(let j=0;j<4;j++){const p=((t*.14+j/4+i*.13)%1),yy=250+270*p;circ(810+i*50,yy,5,colAt(p),{glow:colAt(p),blur:8})}
  for(let j=0;j<8;j++){const p=((t*sp*3+j/8)%1),q=along(B,p);circ(q[0],q[1],5,colAt(1-p*.7),{glow:BLUE,blur:10})}
  tfFan(1100,330,34,t,seg(u,4,5));tfFan(1100,450,34,t,seg(u,4,5));for(let i=0;i<3;i++){const p=((t*.8+i/3)%1);line(1060-p*30,300+i*60,1030-p*30,300+i*60,TEAL,2,{a:(1-p)*.8*seg(u,4,5)})}
  pill('絶縁油',230,300,GOLD,{a:seg(u,.8,1.5),size:20});pill('コイルと鉄心を、油にひたす',270,625,GOLD,{a:seg(u,1.5,2.2),size:18});
  pill('放熱器',910,190,TEAL,{a:seg(u,4,4.8),size:20});pill('熱い油は上へ、冷えた油は下から戻る',900,600,BLUE,{a:seg(u,7.5,8.3),size:18});pill('油は、絶縁と冷却の 2 役',930,135,GREEN,{a:seg(u,9.5,10.3),size:19})},'warm');
cap(.5,6.5,'コイルと鉄心は、絶縁油にひたしてある。油は、絶縁と冷却の両方を受け持つ。');cap(6.8,12.5,'温まった油は、外の放熱器をめぐって冷やされ、また戻ってくる。');ev(2,'tick');ev(5,'whoosh');ev(9,'tick');

// ---------- 8 タップ切換 ----------
scene(12,'タップ切換：巻数を少し変える',TAGF2,(u,d,t)=>{bgPlant(t);
  const load=seg(u,1,10),step=(u>3.1)+(u>5.95)+(u>8.8),stepE=(ease(seg(u,3.1,3.5))+ease(seg(u,5.95,6.35))+ease(seg(u,8.8,9.2)));
  const raw=1-.22*load,v=raw+.07*stepE;const cx=230,y0=170,y1=540,N=12;
  txt('2 次側の巻線',cx,125,20,GREEN,{w:900});
  const tapT=[6,7,8,9],tapY=k=>y1-(y1-y0)*(k-.5)/N+0;const act=6+stepE;
  for(let i=0;i<N;i++){const yy=y1-(y1-y0)*(i+.5)/N,on=(i+1)<=act+.01;x.save();x.strokeStyle=on?GREEN:'#3a4558';x.lineWidth=5;x.shadowColor=on?GREEN:null;x.shadowBlur=on?8:0;x.beginPath();x.ellipse(cx,yy,50,Math.min(14,(y1-y0)/N*.45),0,0,7);x.stroke();x.restore()}
  tapT.forEach((k,i)=>{const ty=tapY(k);const on=Math.abs(k-act)<.5;line(cx+50,ty,330,ty,on?GOLD:'#56627a',3);circ(330,ty,7,on?GOLD:'#56627a',{glow:on?GOLD:null})});
  const sel=tapY(act),ox=470,oy=340;line(330,sel,ox,oy,GOLD,5,{glow:GOLD});circ(ox,oy,9,GOLD);line(ox,oy,620,oy,GOLD,4);txt('つなぐ口',400,y0+8,18,GOLD,{w:900,a:seg(u,2,2.8)});txt('切りかえ',ox,oy+34,16,GOLD,{w:700});
  const gx0=700,gx1=1200,gy=250,vx=vv=>gx0+(clamp((vv-.75)/.35))*(gx1-gx0);txt('町の電圧',gx0,gy-50,20,INK,{al:'left',w:900});rr(gx0,gy-12,gx1-gx0,24,12,{stroke:DIM,lw:2});
  rr(vx(.95),gy-12,vx(1.05)-vx(.95),24,6,{fill:'rgba(143,211,166,.3)',stroke:GREEN,lw:2});txt('ちょうどよい範囲',(vx(.95)+vx(1.05))/2,gy+42,16,GREEN,{w:900});
  const inb=v>=.95&&v<=1.05,mc=inb?GREEN:RED;x.beginPath();x.moveTo(vx(v),gy-16);x.lineTo(vx(v)-10,gy-36);x.lineTo(vx(v)+10,gy-36);x.closePath();x.fillStyle=mc;x.fill();
  txt('使う量',gx0,370,20,INK,{al:'left',w:900});rr(gx0,384,gx1-gx0,24,12,{stroke:DIM,lw:2});rr(gx0+2,386,(gx1-gx0-4)*load,20,10,{fill:GOLD});
  [0,1,2,3].forEach(i=>tfHouse(780+i*110,590,.5,seg(u,.5+i*.5,1+i*.5)*(.5+.5*clamp(v)),1));
  pill('使う量がふえると、電圧は下がりぎみ',950,455,RED,{a:win(u,2,5.8,.4),size:17});pill('口を切りかえて、巻数を調整する',950,455,GOLD,{a:win(u,6.2,11.5,.4),size:17});
  pill('町の電圧を、ほぼ一定に保つ',640,100,TEAL,{a:seg(u,9.2,10),size:19})},'bright');
cap(.5,6,'コイルの途中には、いくつも口が出ている。つなぐ口を切りかえて、巻数を少し変える。');cap(6.3,11.5,'町で電気を使う量が変わっても、電圧を、ほぼ一定に保てる。');ev(3.1,'click');ev(5.95,'click');ev(8.8,'click');

// ---------- 9 巨大な荷物 ----------
scene(13,'巨大な荷物：運ぶ道が、設計を決める',TAGF2,(u,d,t)=>{const gy=560,sp=150,Wd=u*sp;
  const g=x.createLinearGradient(0,0,0,gy);g.addColorStop(0,'#0b1330');g.addColorStop(1,'#3a3358');x.fillStyle=g;x.fillRect(0,0,W,gy);
  for(let i=0;i<40;i++)circ(rnd(i)*W,rnd(i+50)*260,rnd(i+7)*1.4+.4,'#dfe8ff',{a:(.3+.6*Math.abs(Math.sin(t+i)))*.5});
  x.fillStyle='#0a1428';x.beginPath();x.moveTo(0,gy);for(let px=0;px<=W;px+=10)x.lineTo(px,440-70*(.5+.3*Math.sin((px+Wd*.3)*.006)+.2*Math.sin((px+Wd*.3)*.014)));x.lineTo(W,gy);x.fill();
  x.fillStyle='#07101c';x.fillRect(0,gy,W,H-gy);line(0,gy,W,gy,'rgba(92,195,199,.45)',2);const off=(Wd)%90;for(let i=-1;i<16;i++)line(i*90-off,600,i*90-off+46,600,'rgba(245,241,227,.28)',4);
  // 川（橋の下）
  const bx=2100-sp*u;if(bx>-300&&bx<1600){x.fillStyle='#0b2a4a';x.fillRect(bx-230,gy+1,460,H-gy);for(let i=0;i<6;i++)line(bx-210+i*70+Math.sin(t*2+i)*8,640,bx-170+i*70+Math.sin(t*2+i)*8,640,'rgba(127,168,245,.5)',2)}
  // 陸橋
  const ox=1500-sp*u,dy=246;if(ox>-300&&ox<1700){[ox-90,ox+90].forEach(px=>rr(px-12,dy+26,24,gy-dy-26,3,{fill:'#1c2a44',stroke:'#3b4a68',lw:2}));rr(ox-130,dy-26,260,52,6,{fill:'#2a3a5c',stroke:BLUE,lw:3});txt('高さの制限',ox,dy,17,INK,{w:900})}
  // 荷物
  x.save();x.translate(0,13);const lx=140;rr(lx-10,500,520,18,5,{fill:'#39424f',stroke:'#8793a8',lw:2});for(let i=0;i<8;i++){circ(lx+10+i*62,532,15,'#05080e');circ(lx+10+i*62,532,15,'#8793a8',{stroke:1,lw:3});circ(lx+10+i*62,532,5,'#39424f')}
  rr(lx+30,360,380,140,10,{fill:'#4b5870',stroke:'#8793a8',lw:3});[lx+90,lx+210,lx+330].forEach(px=>tfBushing(px,360,68));for(let i=0;i<4;i++)line(lx+30+i*8,380,lx+30+i*8,490,'rgba(0,0,0,.3)',3);txt('変圧器',lx+220,430,28,INK,{w:900});
  rr(lx+440,440,110,60,8,{fill:'#1d3458',stroke:BLUE,lw:3});rr(lx+500,448,40,26,4,{fill:'rgba(143,176,234,.35)'});circ(lx+455,532,15,'#05080e');circ(lx+455,532,15,'#8793a8',{stroke:1,lw:3});circ(lx+520,532,15,'#05080e');circ(lx+520,532,15,'#8793a8',{stroke:1,lw:3});x.restore();
  const under=Math.abs(ox-(lx+220))<150;if(ox>-300&&ox<1700&&under){arrow(lx+270,dy+26,lx+270,292,RED,{lw:2.5,h:8});arrow(lx+270,292,lx+270,dy+26,RED,{lw:2.5,h:8});pill('ぎりぎり',ox,dy-62,RED,{size:17})}
  const onb=Math.abs(bx-(lx+220))<200;if(onb){arrow(lx+220,330,lx+220,352,GOLD,{lw:6,h:14,a:1});txt('重さ',lx+260,330,20,GOLD,{al:'left',w:900})}
  pill('大型の変圧器は、分けて運べない',640,90,GOLD,{a:seg(u,.8,1.5),size:21});pill('高さ・幅・重さに、制限がある',930,150,RED,{a:seg(u,4,4.8)*(1-seg(u,9.5,10)),size:19});pill('橋の強さも、決め手になる',930,150,BLUE,{a:seg(u,9.5,10.2),size:19});pill('運べる道が、設計を決める',640,640,TEAL,{a:seg(u,11,11.8),size:20})},'road');
cap(.5,6.5,'大型の変圧器は、分けて運べない重い荷物だ。');cap(6.8,12.5,'通れる道、橋の高さと強さ。運ぶ道が、設計を決める。');ev(2,'thud');ev(6,'tick');ev(10,'tick');

// ---------- 10 しめ ----------
scene(6.5,'',TAGF2,(u,d,t)=>{endcard(u,t,'2 つのコイルで、電圧を変える。','鉄心・油・タップ・運ぶ道まで、ひとつの設計')},'bright');
cap(.8,6,'鉄心に巻いた 2 つのコイルで、電圧を変える。だから、送電網ができる。');ev(2,'big');
