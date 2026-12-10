const TAGI=['MOVING BETWEEN 4G AND 5G',BLUE];
const CREAM='#F3EAD2';
const lerp=(a,b,k)=>a+(b-a)*k;
// ---------- 台本内の小さな部品（iw 接頭辞）----------
function iwCar(cx,gy,sc,o={}){x.save();x.translate(cx,gy);x.scale(sc,sc);car(0,0,Object.assign({lights:1},o));x.restore()}
function iwNode(cx,cy,w,h,label,col,a=1,o={}){rr(cx-w/2,cy-h/2,w,h,12,{fill:'rgba(8,16,30,.95)',stroke:col,lw:o.lw||2.5,a,glow:o.glow?col:null,dash:o.dash});txt(label,cx,cy-(o.sub?11:0),o.size||20,INK,{w:900,a});if(o.sub)txt(o.sub,cx,cy+15,o.ss||14,o.sc||col,{w:700,a})}
function iwTag(px,py,label,fill,a=1,o={}){const s=o.size||18,w=tw(label,s,900)+34,h=s+14;rr(px-w/2,py-h/2,w,h,8,{fill,stroke:'rgba(0,0,0,.5)',lw:1.5,a,glow:o.glow||null,blur:14});circ(px-w/2+10,py,3.5,'#1B2029',{a});txt(label,px+6,py+1,s,'#1B2029',{w:900,a})}
function iwZone(cx,cy,rx,ry,col,a=1){x.save();x.beginPath();x.ellipse(cx,cy,rx,ry,0,0,7);x.globalAlpha=.08*a;x.fillStyle=col;x.fill();x.globalAlpha=.45*a;x.setLineDash([8,8]);x.strokeStyle=col;x.lineWidth=2;x.stroke();x.restore()}
function iwPipe(pts,col,a=1,o={}){if(o.dash){path(pts,1,col,2.5,{a:a*.6,dash:[6,8]});return}path(pts,1,col,10,{a:a*.16});path(pts,1,col,3,{a,glow:col,blur:8})}
function iwDots(pts,t,col,o={}){const n=o.n||9,sp=o.sp||.28,a=o.a??1;for(let i=0;i<n;i++){const p=((t*sp)+i/n)%1,f=Math.min(1,p*12,(1-p)*12),q=along(pts,p);circ(q[0],q[1],o.r||5.5,col,{a:a*f,glow:col,blur:8})}}
function iwDoc(px,py,col,a=1,label,size=17){rr(px-17,py-21,34,42,5,{fill:'#1c2431',stroke:col,lw:2.5,a,glow:col,blur:12});for(let i=0;i<3;i++)line(px-9,py-9+i*9,px+9,py-9+i*9,col,2,{a:a*.8});if(label)pill(label,px,py-48,col,{size,a})}
function iwDocAt(pts,p,col,label,size){if(p<=0||p>=1)return;const q=along(pts,ease(p));iwDoc(q[0],q[1],col,1,label,size)}
function iwAnchor(px,py,s,col,a=1){x.save();x.globalAlpha*=a;x.strokeStyle=col;x.lineWidth=s*.12;x.lineCap='round';x.lineJoin='round';x.shadowColor=col;x.shadowBlur=10;x.beginPath();x.arc(px,py-s*.62,s*.13,0,7);x.moveTo(px,py-s*.49);x.lineTo(px,py+s*.5);x.moveTo(px-s*.24,py-s*.28);x.lineTo(px+s*.24,py-s*.28);x.moveTo(px-s*.5,py+s*.08);x.quadraticCurveTo(px-s*.46,py+s*.55,px,py+s*.5);x.quadraticCurveTo(px+s*.46,py+s*.55,px+s*.5,py+s*.08);x.stroke();x.restore()}
function iwScreen(px,py,state,prog,u,a=1){const col=state?RED:BLUE;rr(px-42,py-62,84,124,14,{fill:'rgba(8,16,30,.95)',stroke:col,lw:3,a,glow:col,blur:12});
  if(!state){x.save();x.globalAlpha*=a;x.fillStyle=BLUE;x.beginPath();x.moveTo(px-12,py-30);x.lineTo(px-12,py-6);x.lineTo(px+10,py-18);x.closePath();x.fill();x.restore();rr(px-28,py+14,56,8,4,{stroke:DIM,lw:1.5,a});rr(px-28,py+14,56*clamp(prog),8,4,{fill:BLUE,a})}
  else{x.save();x.globalAlpha*=a;x.strokeStyle=RED;x.lineWidth=4;x.lineCap='round';x.beginPath();x.arc(px,py-14,16,u*5,u*5+4.2);x.stroke();x.restore();txt('止まった',px,py+30,15,RED,{w:900,a})}
  txt('車の中の画面',px,py+84,14,DIM,{w:700,a})}
function iwLamp(px,py,st,a=1){const c=st===1?GREEN:st===2?RED:DIM;circ(px,py,30,'rgba(8,16,30,.95)',{a});circ(px,py,30,c,{stroke:1,lw:3.5,a,glow:st?c:null,blur:16});if(st===1)check(px,py,24,c,a);else if(st===2)txt('×',px,py+2,40,c,{w:900,a})}
function iwRail(ph,a=1){const X=[480,640,800],Y=700,L=['準備','実行','付け替え'];line(X[0],Y,X[2],Y,'#2a3447',3,{a});const f=clamp(ph/2);if(f>0)line(X[0],Y,X[0]+(X[2]-X[0])*f,Y,GOLD,4,{a,glow:GOLD});
  X.forEach((px,i)=>{const on=ph>=i-.01;circ(px,Y,on?10:8,on?GOLD:'#2a3447',{a,glow:on?GOLD:null});txt(L[i],px,Y-24,18,Math.abs(ph-i)<.6?INK:DIM,{w:900,a})})}
function iwNote(a=1,s='図は説明用のイメージ'){txt(s,1244,702,14,DIM,{al:'right',w:700,a})}

// ===== 二つのコアと出口を描く舞台（場面 6・7・8）=====
const HO={AMF:[250,225],MME:[1030,225],PORT:[600,392],T5:[250,560,175],T4:[1060,560,175],SG:[880,470],tip5:[272,442],tip4:[822,470]};
// o: carX, plug(0=5G側 … 1=4G側。小数は移動中), lift, sgw(0〜1), sgwSolid, flow('5'|'4'|''), radio5, radio4, idle, rail, n26, ghost, tagCol
function iwHO(u,t,o){bgPlant(t);
  const n=o.n26??1,carX=o.carX??330,plug=o.plug??0,gy=650,roof=[carX+5,585],e=ease(plug);
  iwZone(250,645,330,36,GREEN);iwZone(1060,645,300,36,GOLD);
  iwNode(HO.AMF[0],HO.AMF[1],210,70,'AMF',GREEN,n,{sub:'5G の登録の係',sc:GREEN,size:22});iwNode(HO.MME[0],HO.MME[1],210,70,'MME',GOLD,n,{sub:'4G の登録の係',sc:GOLD,size:22});
  line(355,225,925,225,TEAL,3,{a:n*.7,dash:[2,9]});txt('N26',640,196,22,TEAL,{w:900,a:n});
  // 出口
  iwNode(640,360,300,64,'UPF＋PGW-U',CREAM,1,{sub:'出口の装置',sc:CREAM,glow:1,size:21});
  iwTag(640,303,'IPアドレス',o.tagCol||CREAM,1,{size:19,glow:CREAM});line(640,319,640,328,CREAM,2);
  iwAnchor(845,358,40,CREAM,.95);txt('動かない',845,392,15,CREAM,{w:900,a:.9});
  iwNode(100,360,150,64,'ネット',BLUE,1,{sub:'配信元など',sc:DIM});iwPipe([[175,360],[490,360]],BLUE,.8);
  // 塔と中継
  tower(HO.T5[0],HO.T5[1],HO.T5[2],'',{col:GREEN});tower(HO.T4[0],HO.T4[1],HO.T4[2],'',{col:GOLD});
  txt('5G の基地局',HO.T5[0],583,18,GREEN,{w:700});txt('4G の基地局',HO.T4[0],583,18,GOLD,{w:700});
  const sg=o.sgw??0;if(sg>0){iwNode(HO.SG[0],HO.SG[1],110,46,'S-GW',GOLD,sg,{sub:'4G の中継',sc:DIM,size:19,ss:12,dash:o.sgwSolid?null:[6,6],glow:o.sgwSolid});
    if(o.sgwSolid)iwPipe([[935,470],[1052,455]],GOLD,sg);else iwPipe([[935,470],[1052,455]],GOLD,sg,{dash:1});if(o.ghost)iwPipe([HO.PORT,HO.tip4],GOLD,sg,{dash:1})}
  // ホース（出口から伸びる下りの管）。先っぽ(プラグ)が 5G 側から 4G 側へ差し替わる
  const tip=[lerp(HO.tip5[0],HO.tip4[0],e),lerp(HO.tip5[1],HO.tip4[1],e)-Math.sin(Math.PI*e)*(o.lift??110)];
  circ(HO.tip5[0],HO.tip5[1],15,DIM,{stroke:1,lw:2.5,a:.8});if(sg>0)circ(HO.tip4[0],HO.tip4[1],15,DIM,{stroke:1,lw:2.5,a:.8*sg});
  if(o.hose!==false){const hc=mix(GREEN,GOLD,e);line(HO.PORT[0],HO.PORT[1],tip[0],tip[1],hc,14,{a:.2});line(HO.PORT[0],HO.PORT[1],tip[0],tip[1],hc,4.5,{glow:hc,blur:8});circ(tip[0],tip[1],13,hc,{glow:hc,blur:16});circ(tip[0],tip[1],5,'#0b1730')}
  // 流れ
  const A5=[HO.PORT,HO.tip5,[HO.T5[0],HO.T5[1]-HO.T5[2]]],A4=[HO.PORT,HO.tip4,[935,470],[1052,455],[HO.T4[0],HO.T4[1]-HO.T4[2]]];
  if(o.flow){iwDots([[175,360],[490,360]],t,BLUE,{n:4,sp:.3})}
  if(o.flow==='5'){iwDots(A5,t,BLUE,{n:8,sp:.3})}if(o.flow==='4'){iwDots(A4,t,BLUE,{n:9,sp:.3})}
  const r5=o.radio5??0,r4=o.radio4??0;
  if(r5>0){waves(roof,[HO.T5[0],HO.T5[1]-HO.T5[2]],t,GREEN,.8*r5,2);if(o.flow==='5')iwDots([[HO.T5[0],HO.T5[1]-HO.T5[2]],roof],t,BLUE,{n:3,sp:.3,a:r5})}
  if(r4>0){waves(roof,[HO.T4[0],HO.T4[1]-HO.T4[2]],t,GOLD,.8*r4,2);if(o.flow==='4')iwDots([[HO.T4[0],HO.T4[1]-HO.T4[2]],roof],t,BLUE,{n:3,sp:.3,a:r4})}
  // クルマ
  iwCar(carX,gy,.42,{lights:o.idle?0:1});iwTag(carX+6,566,'IP',o.tagCol||CREAM,1,{size:18});
  if(o.idle)zz(carX+40,545,u);
  if(o.rail!==undefined&&o.rail>=0)iwRail(o.rail)}

// ===== 1 題 =====
scene(6,'',TAGI,(u,d,t)=>{bgRoad(t);const a=seg(u,.6,1.6),cx=330+u*60;
  tower(200,540,210,'5G の基地局',{col:GREEN,a});tower(1080,540,210,'4G の基地局',{col:GOLD,a});iwCar(cx,540,.55);
  waves([cx+7,454],[200,330],t,GREEN,.5*a,2);waves([cx+7,454],[1080,330],t,GOLD,.5*a,2);
  title('4Gと5Gを行き来する','つながったまま、世代をまたぐ',a,{y:170,size:78})},'cool');
cap(1,5.6,'5Gの圏外に出ても、通信を切りたくない。そのための仕組みの話だ。');ev(.6,'ding');

// ===== 2 入口：動画を見ながら走る。出口が世代ごとだと切れる =====
const I2={T5:780,T4:1100,TG:525,TH:175};
function iw23Base(u,t,col5,col4,a=1){bgPlant(t);iwZone(780,655,215,50,col5,a);iwZone(1100,655,250,50,col4,a);
  tower(I2.T5,I2.TG,I2.TH,'',{col:col5,a});tower(I2.T4,I2.TG,I2.TH,'',{col:col4,a});txt('5G の基地局',I2.T5+34,430,18,col5,{al:'left',w:700,a});txt('4G の基地局',I2.T4+34,430,18,col4,{al:'left',w:700,a});
  iwNode(110,360,150,64,'ネット',BLUE,a,{sub:'動画の配信元',sc:DIM})}
scene(11,'走りながら動画を見る ＝ 出口が別だと切れる',TAGI,(u,d,t)=>{
  const k=ease(seg(u,1,5)),cx=620+k*380,sw=u>4.9,cut=seg(u,4.9,5.5),a0=seg(u,0,.6);
  iw23Base(u,t,GREEN,GOLD,a0);
  const roof=[cx+7,590],T5=[I2.T5,I2.TG-I2.TH],T4=[I2.T4,I2.TG-I2.TH];
  // 出口が 2 つ
  iwNode(460,450,200,64,'5G 側の出口',sw?DIM:GREEN,a0,{sub:'IPアドレスを持つ',sc:DIM,ss:13});iwNode(460,270,200,64,'4G 側の出口',GOLD,a0*(sw?1:.35),{sub:'IPアドレスを持つ',sc:DIM,ss:13,glow:sw});
  const P5a=[[185,375],[255,450],[360,450]],P5b=[[560,450],[756,450]],P4a=[[185,345],[255,270],[360,270]],P4b=[[560,270],[1100,270],[1100,350]];
  iwPipe(P5a,GREEN,a0*(sw?.35:1));iwPipe(P5b,GREEN,a0*(sw?.35:1));iwPipe(P4a,GOLD,a0*.4,{dash:1});iwPipe(P4b,GOLD,a0*(sw?.9:.4),sw?{}:{dash:1});
  // 流れ（切れるまで）
  if(!sw){iwDots([[185,375],[255,450],[360,450]],t,BLUE,{n:4,sp:.3});iwDots([[560,450],[780,450],[T5[0],T5[1]],roof],t,BLUE,{n:7,sp:.3});waves(roof,T5,t,GREEN,.8*(1-seg(u,3.6,4.8)),2)}
  if(sw){const r=seg(u,5.2,5.9);waves(roof,T4,t,GOLD,.8*r,2)}
  // 切れ目
  if(cut>0){const m=[290,450];circ(m[0],m[1],22,'rgba(6,12,24,.95)',{a:cut});circ(m[0],m[1],22,RED,{stroke:1,lw:3,a:cut,glow:RED});txt('×',m[0],m[1]+2,32,RED,{w:900,a:cut});
    txt('切れた',m[0],m[1]-40,16,RED,{w:900,a:cut})}
  iwCar(cx,688,.62);
  // IP 札：出口の変更で、色の違う別の札になる
  const tg=sw?RED:CREAM;iwTag(cx+7,548,'IPアドレス',tg,1,{size:18,glow:sw?RED:null});
  if(u>.6&&u<2.6)txt('← ネット上の住所',cx+7+70,548,15,CREAM,{al:'left',w:700,a:seg(u,.6,1.2)*(1-seg(u,2.2,2.6))});
  if(sw)txt('別の住所',cx+7,516,16,RED,{w:900,a:seg(u,5.4,6)});
  // 画面
  iwScreen(110,600,sw&&u>5.4?1:0,.12+.06*Math.min(u,5.2),u,a0);
  pill('出口が世代ごとに別だと',330,560,RED,{a:seg(u,5.4,6)*(1-seg(u,10.2,10.7)),size:19});
  pill('住所が変わり、通信が切れる',330,610,RED,{a:seg(u,7,7.6),size:19})},'road');
cap(.4,5.2,'走りながら動画を見ている。5Gの圏外に出ると、4Gへ移る。');cap(5.5,10.8,'出口が世代ごとに別だと、IPアドレス（ネット上の住所）が変わって、通信が切れる。');ev(.8,'whoosh');ev(4.9,'no');ev(6,'alarm');

// ===== 3 出口を 1 つにする =====
scene(10,'出口は 1 つ ＝ 世代が変わっても動かない',TAGI,(u,d,t)=>{
  const k=ease(seg(u,1,5)),cx=620+k*380,sw=u>4.7,a0=seg(u,0,.6),sk=ease(seg(u,4.5,5.1));
  iw23Base(u,t,GREEN,GOLD,a0);
  const roof=[cx+7,590],T5=[I2.T5,I2.TG-I2.TH],T4=[I2.T4,I2.TG-I2.TH];
  const EX=[460,360];rr(EX[0]-130,EX[1]-70,260,140,16,{fill:'rgba(8,16,30,.96)',stroke:CREAM,lw:3,a:a0,glow:CREAM,blur:18});
  txt('出口の装置',EX[0],EX[1]-44,21,INK,{w:900,a:a0});
  const pl=(px,py,s,col,on)=>{rr(px-52,py-19,104,38,9,{fill:on?'rgba(255,255,255,.09)':'rgba(8,16,30,.95)',stroke:col,lw:on?3:2,a:a0*(on?1:.5),glow:on?col:null,blur:12});txt(s,px,py+1,20,on?INK:DIM,{w:900,a:a0})};
  pl(EX[0]-62,EX[1]+4,'UPF',GREEN,!sw);pl(EX[0]+62,EX[1]+4,'PGW-U',GOLD,sw);txt('5G での名前',EX[0]-62,EX[1]+38,13,GREEN,{w:700,a:a0});txt('4G での名前',EX[0]+62,EX[1]+38,13,GOLD,{w:700,a:a0});
  iwAnchor(EX[0],EX[1]-106,36,CREAM,a0);iwTag(EX[0]+78,EX[1]-104,'IPアドレス',CREAM,a0,{size:18,glow:CREAM});
  iwPipe([[185,360],[330,360]],BLUE,a0);
  const P5=[[590,402],[680,450],[756,450]],P4=[[590,324],[650,270],[1100,270],[1100,350]];
  iwPipe(P5,GREEN,a0*(sw?.3:1),sw?{dash:1}:{});iwPipe(P4,GOLD,a0*(sw?1:.3),sw?{}:{dash:1});
  iwDots([[185,360],[330,360]],t,BLUE,{n:3,sp:.3});
  if(!sw){iwDots([[590,402],[680,450],[780,450],T5,roof],t,BLUE,{n:7,sp:.3});waves(roof,T5,t,GREEN,.8*(1-seg(u,3.6,4.7)),2)}
  else{iwDots([[590,324],[650,270],[1100,270],T4,roof],t,BLUE,{n:8,sp:.3});waves(roof,T4,t,GOLD,.8*seg(u,4.9,5.6),2)}
  iwCar(cx,688,.62);iwTag(cx+7,548,'IPアドレス',CREAM,1,{size:18});
  txt('同じ住所',cx+7,516,15,CREAM,{w:900,a:seg(u,5.4,6)});
  iwScreen(110,600,0,.12+.06*Math.min(u,10),u,a0);
  pill('出口は動かない',330,560,CREAM,{a:seg(u,5.2,5.8),size:19});pill('変わるのは、出口から先の管だけ',330,610,GREEN,{a:seg(u,7,7.6),size:19})},'deep');
cap(.4,5.2,'そこで、4Gでも5Gでも、同じ箱を出口にする。5Gでの名前がUPF、4GではPGW-Uだ。');cap(5.5,9.6,'車が世代をまたいでも、住所は出口についたまま。');ev(.8,'tick');ev(4.7,'ok');

// ===== 4 二つのコアをつなぐ線 N26 =====
scene(11,'N26 ＝ 書類だけが渡る線',TAGI,(u,d,t)=>{bgPlant(t);const a=seg(u,.3,1);
  rr(40,182,580,390,22,{fill:'rgba(217,184,74,.05)',stroke:GOLD,lw:2.5,dash:[10,8],a});rr(660,182,580,390,22,{fill:'rgba(143,211,166,.05)',stroke:GREEN,lw:2.5,dash:[10,8],a});
  txt('4G のコア',64,208,20,GOLD,{al:'left',w:900,a});txt('5G のコア',1216,208,20,GREEN,{al:'right',w:900,a});
  iwNode(230,300,220,72,'MME',GOLD,a,{sub:'4G の登録の係',sc:GOLD,size:22});iwNode(1050,300,220,72,'AMF',GREEN,a,{sub:'5G の登録の係',sc:GREEN,size:22});
  const nl=seg(u,1,1.8);line(340,300,340+600*nl,300,TEAL,3.5,{glow:TEAL,a:.9});pill('N26',640,262,TEAL,{a:nl,size:22,tc:TEAL});
  // 兼用の箱（両方のコアに足をかける）
  const g=x.createLinearGradient(405,0,875,0);g.addColorStop(0,'rgba(217,184,74,.28)');g.addColorStop(.5,'rgba(30,40,60,.9)');g.addColorStop(1,'rgba(143,211,166,.28)');
  const bx=(py,l,s)=>{rr(405,py-32,470,64,12,{fill:g,stroke:CREAM,lw:2.5,a:a,glow:CREAM,blur:12});line(640,py-32,640,py+32,CREAM,1.5,{a:a*.5,dash:[4,5]});txt(l,640,py-8,22,INK,{w:900,a});txt(s,640,py+17,14,CREAM,{w:700,a});txt('4G',425,py,14,GOLD,{al:'left',w:900,a});txt('5G',855,py,14,GREEN,{al:'right',w:900,a})};
  bx(400,'SMF＋PGW-C','セッションの係');bx(495,'UPF＋PGW-U','出口の装置');line(640,432,640,463,CREAM,2,{a:a*.7,dash:[3,5]});
  txt('両方のコアに足をかけた、兼用の装置',640,350,17,CREAM,{w:900,a:seg(u,2.4,3)});
  // 塔・ネット
  tower(130,708,95,'',{col:GOLD,a});tower(1150,708,95,'',{col:GREEN,a});txt('4G の基地局',130,596,17,GOLD,{w:700,a});txt('5G の基地局',1150,596,17,GREEN,{w:700,a});
  iwNode(640,640,170,50,'ネット',BLUE,a,{size:19});
  iwPipe([[130,613],[130,495],[405,495]],BLUE,a*.8);iwPipe([[1150,613],[1150,495],[875,495]],BLUE,a*.8);iwPipe([[640,527],[640,615]],BLUE,a*.8);
  // 書類の往復
  iwDocAt([[940,300],[340,300]],seg(u,1.9,3.9),TEAL,'引き継ぎ書');iwDocAt([[340,300],[940,300]],seg(u,4.3,6.3),TEAL,'引き継ぎ書');
  // データは兼用の箱を通ったまま
  if(u>3.8){const s=seg(u,3.8,4.4);iwDots([[130,613],[130,495],[405,495]],t,BLUE,{a:s,n:6,sp:.3});iwDots([[1150,613],[1150,495],[875,495]],t,BLUE,{a:s,n:6,sp:.3});iwDots([[640,527],[640,615]],t,BLUE,{a:s,n:4,sp:.4})}
  pill('データは、N26 を通らない',640,226,BLUE,{a:seg(u,6.4,7),size:19,tc:BLUE});
  pill('NSA（EN-DC）は、コアが4Gの一つだけ。N26 は出てこない',640,690,DIM,{a:seg(u,8.6,9.2),size:18,tc:INK})},'cool');
cap(.4,5.4,'4Gのコアと5Gのコアをつなぐ線が、N26。流れるのは、引き継ぎの書類だけだ。');cap(5.8,10.6,'データは、両方のコアにまたがる兼用の装置を通ったまま。');ev(1.9,'whoosh');ev(4.3,'whoosh');ev(6.4,'ok');

// ===== 5 名前の付け替え窓口 =====
function iwCard(cx,cy,main,sub,col,a=1,o={}){rr(cx-125,cy-35,250,70,12,{fill:'rgba(8,16,30,.96)',stroke:col,lw:3,a,glow:o.glow?col:null,blur:12});txt(main,cx,cy-9,o.size||23,INK,{w:900,a});txt(sub,cx,cy+20,16,col,{w:700,a})}
function iwConvRow(u,y,u0,L,R,o={}){const ai=seg(u,u0-.2,u0+.2);if(ai<=0)return;
  if(o.block){const cx=lerp(150,440,ease(seg(u,u0,u0+1.4))),k2=seg(u,u0+1.4,u0+1.9),sh=k2>0&&k2<1?Math.sin(u*60)*5:0,dead=seg(u,u0+1.9,u0+2.6);iwCard(cx+sh,y,L[0],L[1],lerp(GREEN,DIM,dead),ai);
    if(k2>0){ring(640,y,20+k2*55,RED,(1-k2)*.9,4);const s=seg(u,u0+1.5,u0+2);txt('×',640,y+2,52,RED,{w:900,a:s});pill('番号札がない',640,y-52,RED,{a:s,size:18})}return}
  const cx=u<u0+2?lerp(150,640,ease(seg(u,u0,u0+1.4))):lerp(640,1110,ease(seg(u,u0+2,u0+3.5))),m=seg(u,u0+1.4,u0+2);
  iwCard(cx,y,L[0],L[1],GREEN,ai*(1-m));if(m>0)iwCard(cx,y,R[0],R[1],GOLD,m,{glow:m<1});
  if(o.ebi)iwTag(cx+100,y-36,'EBI',CREAM,ai,{size:14});
  if(m>0&&m<1)ring(640,y,20+m*60,TEAL,(1-m)*.9,4)}
scene(11,'同じものを、別の名前に付け替える窓口',TAGI,(u,d,t)=>{bgPlant(t);const a=seg(u,.3,.9);
  txt('5G の呼び名',230,208,20,GREEN,{w:900,a});txt('4G の呼び名',1050,208,20,GOLD,{w:900,a});
  rr(565,232,150,380,18,{fill:'rgba(92,195,199,.07)',stroke:TEAL,lw:3,a,glow:TEAL,blur:14});txt('変換窓口',640,258,22,TEAL,{w:900,a});txt('AMF と',640,286,14,DIM,{w:700,a});txt('SMF＋PGW-C',640,305,14,DIM,{w:700,a});
  for(const y of[390,480,570])rr(575,y-40,130,80,10,{fill:'rgba(4,8,16,.7)',a});
  iwConvRow(u,390,.8,['PDU セッション','ネットへのつながり'],['PDN 接続','ネットへのつながり']);
  iwConvRow(u,480,3.5,['QoS フロー','品質ごとの道'],['EPS ベアラ','品質ごとの道'],{ebi:1});
  iwConvRow(u,570,6.4,['QoS フロー','品質ごとの道'],[],{block:1});
  pill('つながりは、1つが1つになる',1050,245,GOLD,{a:seg(u,2.9,3.4)*(1-seg(u,3.9,4.3)),size:18});
  pill('EBI＝4G の番号札',1050,245,CREAM,{a:seg(u,4.4,4.9)*(1-seg(u,6.6,7)),size:18,tc:CREAM});
  pill('札のない道は、持ち越せない',1000,640,RED,{a:seg(u,8.6,9.2),size:19})},'deep');
cap(.4,5.2,'世代が変わると、同じものに別の名前が付く。この窓口が、付け替える。');cap(5.6,10.6,'品質ごとの道には、4Gの番号札（EBI）が要る。札のない道は、持ち越せない。');ev(2.3,'tick');ev(5,'tick');ev(7.9,'no');

// ===== 6 接続中の移動（1）準備 =====
scene(12,'5G から 4G へ：準備',TAGI,(u,d,t)=>{const A=u<6.2;
  const sA=seg(u,3,3.8)*(1-seg(u,5.2,6)),sB=seg(u,8.4,9.2),sg=A?sA:sB;
  iwHO(u,t,{rail:0,flow:'5',radio5:1,sgw:sg,sgwSolid:!A&&u>10,ghost:!A&&u<10});
  const P=[[355,225],[925,225]],R=[[925,225],[355,225]];
  pill(A?'うまくいかないとき':'うまくいくとき',640,262,A?RED:GREEN,{a:A?seg(u,.5,1.1)*(1-seg(u,5.6,6)):seg(u,6.3,6.9),size:19});
  iwDocAt(P,seg(u,1.2,3),TEAL,'準備の依頼');
  if(A){const r=seg(u,3,3.6);if(r>0&&r<1)ring(HO.MME[0],HO.MME[1],40+r*40,TEAL,1-r);iwDocAt(R,seg(u,3.9,5.5),RED,'失敗');
    if(u>5.2){const q=seg(u,5.2,5.8);txt('×',HO.SG[0],HO.SG[1]+2,44,RED,{w:900,a:q*(1-seg(u,5.8,6.2))})}
    pill('元の道は、そのまま',640,525,GREEN,{a:seg(u,5.4,6)*(1-seg(u,6.1,6.4)),size:19})}
  else{iwDocAt(P,seg(u,6.9,8.6),TEAL,'準備の依頼');const r=seg(u,8.6,9.2);if(r>0&&r<1)ring(HO.SG[0],HO.SG[1],30+r*50,GOLD,1-r);iwDocAt(R,seg(u,9.3,10.8),GREEN,'準備できた');
    if(u>10)check(HO.SG[0]+75,HO.SG[1]-34,24,GREEN,seg(u,10,10.4));
    pill('経路は、まだ切りかえない',640,525,TEAL,{a:seg(u,10.6,11.2),size:19})}},'tense');
cap(.4,6,'まず準備。移る先の資源を、先に確保する。失敗しても、元の道はそのまま。');cap(6.4,11.6,'うまくいくと、4Gの中継（S-GW）が新しくできる。経路は、まだ切りかえない。');ev(1.2,'whoosh');ev(3.9,'no');ev(6.9,'whoosh');ev(9.3,'ok');

// ===== 7 接続中の移動（2）実行→付け替え（見せ場）=====
scene(13,'5G から 4G へ：実行と付け替え',TAGI,(u,d,t)=>{
  const k=ease(seg(u,1,5)),carX=330+k*620,arrived=u>5,pk=seg(u,6.7,8.6),done=u>8.6;
  const r5=carX<580?1:0,ph=u<5.6?1:(u<6.6?1.5:2);
  iwHO(u,t,{carX,plug:pk,sgw:1,sgwSolid:1,rail:u<6.4?1:(u<8.6?1.6:2),flow:done?'4':(u<5?'5':''),radio5:r5,radio4:arrived?seg(u,5,5.6):0,lift:-60});
  if(u>2.2&&u<5&&!done){}
  // 到着の合図
  iwDocAt([[1030,262],[880,447]],seg(u,5.6,6.2),TEAL,'着いた');iwDocAt([[880,447],[745,455]],seg(u,6.2,6.7),TEAL,'付けかえて');
  if(u>6.6&&u<6.9){ring(HO.tip5[0],HO.tip5[1],14+(u-6.6)*80,GREEN,1-(u-6.6)/.3)}
  if(u>8.5&&u<9.4){const q=seg(u,8.5,9.4);ring(HO.tip4[0],HO.tip4[1],14+q*60,GOLD,1-q,4)}
  if(u>8.5&&u<9.6)txt('カチッ',HO.tip4[0]-10,HO.tip4[1]-44,26,GOLD,{w:900,a:seg(u,8.5,8.7)*(1-seg(u,9.1,9.6))});
  pill('出口は動かない。IPアドレスも同じ',640,525,CREAM,{a:seg(u,9.2,9.8),size:19,tc:CREAM});
  pill('動いたのは、先っぽだけ',640,262,GOLD,{a:seg(u,9.8,10.4),size:19});
  if(u>2.6&&u<5.2)pill('宛先は、まだ付けかえない',640,525,DIM,{a:seg(u,2.6,3.2)*(1-seg(u,4.6,5.2)),size:19,tc:INK})},'tense');
cap(.4,5.2,'次に、端末が4Gの基地局へ移る。');cap(5.5,12.2,'着いてから、下りの宛先だけを付けかえる。出口は、動かない。');ev(1,'whoosh');ev(5.6,'ping');ev(6.8,'drop');ev(8.6,'click');ev(8.7,'ok');

// ===== 8 4G から 5G へ戻る =====
function iwName(px,py,a=1){rr(px-72,py-26,144,52,10,{fill:CREAM,stroke:GREEN,lw:3.5,a,glow:GREEN,blur:12});txt('名札',px-26,py+1,22,'#1B2029',{w:900,a});circ(px+36,py,17,GOLD,{a,glow:GOLD,blur:10});txt('4G',px+36,py+1,15,'#1B2029',{w:900,a})}
scene(12.5,'4G から 5G へ：戻りの移動',TAGI,(u,d,t)=>{
  const k=ease(seg(u,1,3.2)),carX=950-k*620,wake=seg(u,3,3.4),sk=seg(u,9.4,10.8),idle=u<3.1;
  const gone=u>10.8;
  iwHO(u,t,{carX,plug:1-sk,sgw:1,sgwSolid:1,idle,flow:u>11?'5':'',radio5:carX<580?seg(u,2.2,3):0,radio4:0,lift:-60});
  pill('眠っている端末（アイドル中）',640,525,DIM,{a:seg(u,.3,.8)*(1-seg(u,1.4,1.9)),size:19,tc:INK});
  // 名札が車から AMF へ
  const NP=[[carX+6,560],[HO.AMF[0],HO.AMF[1]+40]];const nk=seg(u,3.4,5);if(nk>0&&nk<1){const q=along(NP,ease(nk));iwName(q[0],q[1])}
  if(nk>=1&&u<9){iwName(HO.AMF[0]+0,HO.AMF[1]+68,1);}
  pill('一時的な名札（GUTI）',640,262,CREAM,{a:seg(u,3.6,4.2)*(1-seg(u,4.8,5.1)),size:19,tc:CREAM});
  // 印から元の係を探す
  const sc=seg(u,5,6);if(sc>0){line(355,225,355+570*sc,225,GOLD,5,{glow:GOLD,a:.9*(1-seg(u,6.6,7))});}
  pill('4Gの印から、元の係を探す',640,262,GOLD,{a:seg(u,5.2,5.8)*(1-seg(u,7,7.4)),size:19});
  iwDocAt([[355,225],[925,225]],seg(u,6.9,8.2),TEAL,'引き継ぎ書を');iwDocAt([[925,225],[355,225]],seg(u,8.4,9.8),GREEN,'どうぞ');
  pill('出口は動かない。セッションも引き継ぐ',640,525,CREAM,{a:seg(u,10.6,11.2),size:19,tc:CREAM});
  if(wake>0&&wake<1)ring(carX+6,585,20+wake*60,GOLD,1-wake)},'cool');
cap(.4,4.6,'4Gから5Gへ戻るとき。眠っていた端末が、4Gの印つきの名札を見せる。');cap(5,9.2,'5Gの係は、その印から元の4Gの係を探し、N26で引き継ぎ書をもらう。');cap(9.6,12.2,'接続中の戻りも、形は行きと同じ。');ev(3,'wake');ev(3.6,'whoosh');ev(6.9,'whoosh');ev(8.4,'dn');ev(10.8,'click');

// ===== 9 N26 あり／なし：つながらない時間 =====
scene(12,'N26 の有無 ＝ 同じ移動でも、つながらない時間がちがう',TAGI,(u,d,t)=>{bgPlant(t);
  const X0=100,X1=1180,XB=440,XG=840,cur=X0+(X1-X0)*seg(u,1.2,9.6),a=seg(u,.3,.9);
  const LN=[{y:300,c:GREEN,n:'N26 あり',s:'網どうしで引き継ぐ'},{y:520,c:GOLD,n:'N26 なし',s:'端末が自分で登録し直す'}];
  line(XB,250,XB,598,DIM,2,{dash:[5,6],a});txt('世代の境目',XB,610,15,DIM,{w:700,a});
  LN.forEach((L,i)=>{const y=L.y;txt(L.n,60,y-84,26,L.c,{al:'left',w:900,a});txt(L.s,60+tw(L.n,26,900)+16,y-82,17,DIM,{al:'left',w:700,a});
    rr(X0,y-13,X1-X0,26,13,{fill:'rgba(147,160,181,.06)',stroke:'rgba(147,160,181,.25)',lw:1.5,a});
    const bar=(x1,x2,col)=>{if(x2>x1)rr(x1,y-13,x2-x1,26,13,{fill:col,a:.85,glow:col,blur:8})};
    if(i===0)bar(X0,Math.min(cur,X1),BLUE);
    else{bar(X0,Math.min(cur,XB),BLUE);if(cur>XB)rr(XB,y-13,Math.min(cur,XG)-XB,26,13,{stroke:RED,lw:2.5,dash:[7,7],a:.9});if(cur>XG)bar(XG,Math.min(cur,X1),BLUE)}
    circ(Math.min(cur,X1),y,9,'#fff',{glow:L.c,blur:16,a});
    iwTag(190,y-38,'IPアドレス',CREAM,a,{size:18});
    txt('つながらない時間',60,y+62,18,DIM,{al:'left',w:700,a});rr(250,y+53,400,18,6,{stroke:DIM,lw:1.5,a});
    if(i===1){const w=clamp(cur-XB,0,XG-XB);if(w>0)rr(250,y+53,w,18,6,{fill:RED,a:.9})}
    if(i===0)txt('切れないことを狙う',270,y+62,17,GREEN,{al:'left',w:900,a:seg(u,4.4,5)})});
  // あり：引き継ぎ書が渡る
  iwDocAt([[XB-40,246],[XB+90,246]],seg(u,3.7,4.8),TEAL,'引き継ぎ書');
  // なし：自分で 3 段
  const ST=[['つなぎ直す',510,4.2],['登録し直す',662,5.3],['同じ係に結ぶ',818,6.3]];
  ST.forEach((s,i)=>{const q=seg(u,s[2],s[2]+.5);if(q>0){rr(s[1]-66,454,132,38,9,{fill:'rgba(8,16,30,.95)',stroke:GOLD,lw:2.5,a:q});txt(s[0],s[1],473,17,INK,{w:900,a:q});if(i<2)arrow(s[1]+68,473,s[1]+80,473,DIM,{a:q,lw:2.5,h:8})}});
  if(u>9.2){for(let i=0;i<2;i++)iwTag(1060,LN[i].y-38,'IPアドレス',CREAM,seg(u,9.2,9.8),{size:18})}
  pill('どちらも、IPアドレスは同じまま',640,640,GREEN,{a:seg(u,10,10.6),size:20});
  iwNote(seg(u,.6,1.2),'長さは説明用のイメージ')},'road');
cap(.4,5,'N26があれば、網どうしで引き継ぐ。切れないことを狙う移動になる。');cap(5.3,11,'なければ、端末が移った先で自分から登録し直す。動くが、断は長くなりやすい。');ev(3.7,'whoosh');ev(4.2,'tick');ev(5.3,'tick');ev(6.3,'tick');ev(10,'ok');

// ===== 10 切り分け：どこで止まったか =====
scene(12,'トレースの見どころ ＝ どこで止まったか',TAGI,(u,d,t)=>{bgPlant(t);
  const X=[240,640,1040],Y=360,a=seg(u,.2,.8);
  const LB=[['N26 に','依頼が出たか'],['返事は','成功だったか'],['下りの宛先が','S-GW に変わったか']];
  const T=[[1,2.4],[3.9,5.9],[6.6,9]];const HT=[['依頼が出ていない',['AMF が、移る先の MME を選べていない','または、N26 が配備されていない']],['失敗の返事が戻った',['セキュリティの引き継ぎ、または','番号札（EBI）のない道を疑う']],['移れたのに、下りが戻らない',['出口の下りの宛先が','S-GW に変わったかを見る']]];
  const tr=u<3.8?0:(u<6.5?1:2),fin=u>9.6;
  line(90,Y,1190,Y,'#2a3447',4,{a});
  const stopX=[X[0]-62,X[1]-62,X[2]-62][tr],[t0,t1]=T[tr];const tk=ease(seg(u,t0,t1)),tx=lerp(100,stopX,tk);
  X.forEach((px,j)=>{txt(LB[j][0],px,266,20,INK,{w:900,a});txt(LB[j][1],px,292,20,INK,{w:900,a});
    let st=0;if(fin)st=1;else if(u>=t0-.1){if(j<tr)st=tx>px-70?1:0;else if(j===tr&&u>=t1)st=2}
    iwLamp(px,Y,st,a)});
  {const q=a;iwDoc(X[0],448,TEAL,q);line(X[0]-90,448,X[0]-32,448,TEAL,2.5,{a:q,dash:[3,6]});line(X[0]+32,448,X[0]+90,448,TEAL,2.5,{a:q,dash:[3,6]});txt('準備の依頼書',X[0],492,17,DIM,{w:700,a:q});
   iwDoc(X[1],448,GREEN,q);check(X[1]+36,436,16,GREEN,q);txt('返事の書類',X[1],492,17,DIM,{w:700,a:q});
   line(X[2]-90,448,X[2]-12,448,GOLD,5,{a:q});circ(X[2]-12,448,11,GOLD,{a:q,glow:GOLD});rr(X[2]+14,428,58,40,8,{fill:'rgba(8,16,30,.95)',stroke:GOLD,lw:2.5,a:q});txt('S-GW',X[2]+43,449,14,INK,{w:900,a:q});txt('下りの宛先（管の先っぽ）',X[2],492,17,DIM,{w:700,a:q})}
  // 手順の駒
  if(!fin&&u>=t0-.1){const al=seg(u,t0-.1,t0+.2);rr(tx-24,Y-16,48,32,8,{fill:TEAL,a:al,glow:TEAL,blur:14});txt('手順',tx,Y+1,15,'#1B2029',{w:900,a:al})}
  // 疑う先のカード
  if(!fin){const ar=seg(u,t1,t1+.5)*(1-seg(u,(tr<2?T[tr+1][0]:99)-.3,(tr<2?T[tr+1][0]:99)));if(ar>0){rr(140,520,1000,160,16,{fill:'rgba(8,16,30,.95)',stroke:RED,lw:3,a:ar,glow:RED,blur:14});txt(HT[tr][0],640,562,30,RED,{w:900,a:ar});txt(HT[tr][1][0],640,616,23,INK,{w:700,a:ar});txt(HT[tr][1][1],640,650,23,INK,{w:700,a:ar})}}
  if(fin){pill('移った直後の TAU（4Gの登録の更新）は、正常',640,575,GREEN,{a:seg(u,9.8,10.4),size:21});pill('SMF＋PGW-C は、4G側と5G側の両方のログに出る',640,645,TEAL,{a:seg(u,10.8,11.4),size:19})}},'tense');
cap(.4,3.6,'手順がどこで止まったかで、疑う先が決まる。');cap(3.9,9.2,'依頼が出ない。返事が失敗。下りが戻らない。それぞれ、疑う場所が違う。');cap(9.6,11.8,'移った直後のTAUは、正常だ。');ev(2.4,'no');ev(5.9,'no');ev(9,'no');ev(9.8,'ok');

// ===== 11 終 =====
scene(10,'',TAGI,(u,d,t)=>{endcard(u,t,'出口は動かさず、名前だけを付けかえる。','4Gと5Gを行き来する：つながったまま、世代をまたぐ')},'bright');
cap(.8,6.5,'4Gでは、係どうしがS10で引き継ぐ。N26は、その世代またぎ版だ。');ev(2,'big');
