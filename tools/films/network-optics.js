// ネットワーク機器と光トランシーバ — 電気を光に変えて、つなぐ（サーバーの講義 第10章）
// 筋：1 つのデータの旅（サーバー A の NIC → リーフ → スパイン → リーフ → サーバー B）を最後まで追う。
//     途中で線の種類が変わる所（短い銅の線 → 光トランシーバとファイバー）に寄り、トランシーバの中で
//     電気 → 光 → 電気に変わるようすを見る。線の選び方（DAC・AOC・光トランシーバ＋ファイバ）、「800G OSFP」の読み方、
//     速さの世代と口の数、RoCE の層、リーフ・スパインで 1 台止まったとき、口と光の部品の数・電力と熱、実務の見方、落とし穴。
// 数字は本文にあるものだけ：802.3bs-2017（200・400 Gb/s）、802.3df-2024（800 Gb/s）、策定中の P802.3dj（1.6 Tb/s）、
//   800G OSFP を 128 ポート、5U で 800G を 512 ポート、スイッチ用チップの容量 102.4 Tb/s
//   （64×1.6T・128×800G・256×400G・512×200G）、「800G OSFP」「400G QSFP-DD AOC」の表記、図の構成（スパイン 2・リーフ 3・サーバー A・B・C）。
// 図の中の個数（1 リーフあたりのサーバー数、口の絵の数、レーンの本数、距離のくらべ）は絵の都合：「図は説明用のイメージ」と出す。
// 距離・電力・費用は、本文の「短い／中程度〜長め／長め」「少ない／増える／最も増える」の傾向だけ（数字は出さない）。
// 会社名・製品名・シリーズ名は出さない（公開ページの記載は「ある公開ページの例」と言う）。
const TAG=['NETWORK OPTICS',BLUE];

// ---- 前提（本文の図の構成・例）：画面の数字はここから計算する ----
const NO_SP=2, NO_LF=3, NO_HP=2;                       // スパイン 2・リーフ 3（本文の図）。1 リーフのサーバー数 2 は絵の都合
const NO_PATH=[['h',0],['l',0],['s',0],['l',1],['h',2]]; // サーバー A → リーフ 1 → スパイン 1 → リーフ 2 → サーバー B
const NO_PATH2=[['h',0],['l',0],['s',1],['l',1],['h',2]];// スパイン 1 が止まったときの回り道（スパイン 2 経由）
const NO_SAME=[['h',0],['l',0],['h',1]];               // 同じリーフの中（スパインを通らない）
const NO_TYPES=['dac','opt','opt','dac'];              // 例（架空）：同じラックは銅、リーフとスパインの間は光
const NO_LINKS=NO_PATH.length-1;                       // リンクの本数（4）
const NO_SWS=NO_PATH.length-2;                         // 通るスイッチの数（3）
const NO_CHIP=102.4;                                   // スイッチ用チップの容量（Tb/s。ある公開ページの記載）
const NO_CFG=[[1.6,'1.6T'],[.8,'800G'],[.4,'400G'],[.2,'200G']]; // 構成の例の 1 ポートの速さ（Tb/s）
const NO_PORTS=NO_CFG.map(c=>Math.round(NO_CHIP/c[0]));// 64・128・256・512
const NO_SW128=128, NO_SW512=512;                      // 800G OSFP を 128 ポート／5U で 800G を 512 ポート（ある公開ページの記載）
const NO_COPPER='#E8935A', NO_LIGHT='#8FF3FF', NO_C={opt:'#8FF3FF',dac:'#E8935A',aoc:'#7FA8F5'};
const NO_LBL={dac:'銅の線',opt:'光'};

// ---- 小さな部品 ----
function no_note(s,a){txt(s,1240,702,14,DIM,{al:'right',a})}
function no_row(items,cx,y,cols,as,size){size=size||17;const ws=items.map(s=>tw(s,size,700)+26),gap=16,tot=ws.reduce((p,q)=>p+q,0)+gap*(items.length-1);let px=cx-tot/2;
  items.forEach((s,i)=>{pill(s,px+ws[i]/2,y,Array.isArray(cols)?cols[i]:cols,{size,a:as[i]});px+=ws[i]+gap})}
// データの束（金色の小さな箱）。旅の主役
function no_pkt(px,py,s,a){s=s||1;a=a??1;rr(px-15*s,py-15*s,30*s,30*s,7*s,{fill:'rgba(44,36,12,.96)',stroke:GOLD,lw:2.6,a,glow:GOLD,blur:16});
  for(let i=0;i<2;i++)for(let j=0;j<2;j++)circ(px+(i-.5)*10*s,py+(j-.5)*10*s,2.6*s,GOLD2,{a})}
// 折れ線（角を丸く。path は角が欠けるので、短い折れ線はこちら）
function no_poly(pts,col,lw,o){o=o||{};x.save();x.globalAlpha*=(o.a??1);if(o.glow){x.shadowColor=o.glow;x.shadowBlur=o.blur||10}x.lineCap='round';x.lineJoin='round';x.strokeStyle=col;x.lineWidth=lw;x.beginPath();x.moveTo(pts[0][0],pts[0][1]);for(let i=1;i<pts.length;i++)x.lineTo(pts[i][0],pts[i][1]);x.stroke();x.restore()}
// 旅の道すじを、線の種類の色で伸ばす。pos は K.fabric の返す pos 関数
function no_route(pos,rt,k,types,a,lw){const P=rt.map(q=>pos(q[0],q[1])),n=P.length-1;
  for(let i=0;i<n;i++){const f=clamp(k*n-i);if(f<=0)continue;const c=types[i]==='dac'?NO_COPPER:NO_LIGHT;path([P[i],P[i+1]],f,c,lw||5,{glow:c,a})}
  return P}
function no_routeTags(P,types,k,a){const n=P.length-1;for(let i=0;i<n;i++){const f=clamp(k*n-i-.3,0,1);if(f<=0)continue;const c=types[i]==='dac'?NO_COPPER:NO_LIGHT,m=[(P[i][0]+P[i+1][0])/2,(P[i][1]+P[i+1][1])/2];
  pill(NO_LBL[types[i]],m[0]+(P[i][0]<P[i+1][0]?-1:1)*(types[i]==='dac'?0:58)+(i===0||i===n-1?(i===0?-52:52):0),m[1],c,{size:16,a:a*f})}}

// スパイン・リーフ・サーバーの網（自作。スイッチ・サーバーのアイコンで描く）。pos(種類,番号) は中心。種類 's' 'l' 'h'
// o.edge:'types' なら辺を線の種類の色（サーバー側は銅、スパイン側は光）で薄く描く。o.down:[['s',0]]、o.hl:{番号:'A'}、o.sp / o.lf / o.hp
function no_fab(px,py,w,h,o){o=o||{};const a=o.a??1,ns=o.sp||NO_SP,nl=o.lf||NO_LF,nh=o.hp||NO_HP,t=o.t,ss=o.ss||.95;
  const ys=[py+h*.1,py+h*.5,py+h*.9],sx=i=>px+w*(i+.5)/ns,lx=j=>px+w*(j+.5)/nl,hx=(j,k)=>lx(j)+(k-(nh-1)/2)*(o.hs||64);
  const pos=(ty,i)=>ty==='s'?[sx(i),ys[0]]:ty==='l'?[lx(i),ys[1]]:[hx(Math.floor(i/nh),i%nh),ys[2]];
  const down=o.down||[],dn=(ty,i)=>down.some(q=>q[0]===ty&&q[1]===i),ty=o.edge==='types';
  x.save();x.globalAlpha*=a;
  for(let i=0;i<ns;i++)for(let j=0;j<nl;j++){const bad=dn('s',i)||dn('l',j);line(sx(i),ys[0],lx(j),ys[1],bad?RED:(ty?NO_LIGHT:'rgba(147,160,181,.5)'),2.2,{a:bad?.55:(ty?.4:.9),dash:bad?[5,7]:null})}
  for(let j=0;j<nl;j++)for(let k=0;k<nh;k++){const bad=dn('l',j);line(lx(j),ys[1],hx(j,k),ys[2],bad?RED:(ty?NO_COPPER:'rgba(147,160,181,.5)'),2.2,{a:bad?.55:(ty?.5:.9),dash:bad?[5,7]:null})}
  (o.routes||[]).forEach(r=>{if(r.k>0)no_route(pos,r.rt,r.k,r.types,r.a??1,r.lw)});
  for(let i=0;i<ns;i++){const p=pos('s',i),bad=dn('s',i);K.switchBox(p[0],p[1],{s:ss,col:BLUE,t,on:bad?.3:1});txt('スパイン '+(i+1),p[0],p[1]-17*ss-16,17,bad?DIM:INK,{w:700,glow:'rgba(6,12,24,1)',blur:7});if(bad){line(p[0]-16,p[1]-16,p[0]+16,p[1]+16,RED,4,{glow:RED});line(p[0]+16,p[1]-16,p[0]-16,p[1]+16,RED,4,{glow:RED})}}
  for(let j=0;j<nl;j++){const p=pos('l',j),bad=dn('l',j);K.switchBox(p[0],p[1],{s:ss,col:TEAL,t,on:bad?.3:1});txt('リーフ '+(j+1),p[0],p[1]-17*ss-16,17,bad?DIM:INK,{w:700,glow:'rgba(6,12,24,1)',blur:7});if(bad){line(p[0]-16,p[1]-16,p[0]+16,p[1]+16,RED,4,{glow:RED});line(p[0]+16,p[1]-16,p[0]-16,p[1]+16,RED,4,{glow:RED})}}
  for(let i=0;i<nl*nh;i++){const p=pos('h',i);K.server(p[0],p[1],{s:.44,t,on:dn('l',Math.floor(i/nh))?.4:1});if(o.hl&&o.hl[i])pill(o.hl[i],p[0],p[1]+44,GOLD,{size:19,a:o.hla??1})}
  x.restore();return{pos,ys}}

// ============================================================ 1. 題
scene(6,'',TAG,(u,d,t)=>{K.bg('room',t,{dim:.42});
  K.fabric(190,330,900,330,{spines:NO_SP,leaves:NO_LF,hosts:NO_HP},{a:seg(u,.2,1)*.85,rowLabels:false,path:NO_PATH,k:seg(u,1.4,4.8),t});
  title('ネットワーク機器と光トランシーバ','電気を光に変えて、つなぐ',seg(u,.4,1.4),{y:190,size:60,k:'計算サーバー',kc:BLUE})},'cool');
cap(.6,5.8,'データの旅を追います。電気を光に変えて、サーバーからサーバーへ。');ev(.5,'ping');ev(3,'whoosh');

// ============================================================ 2. つかみ
scene(10,'データは、どうやって届くか',TAG,(u,d,t)=>{K.bg('grid',t);
  K.qa(u,['サーバー A のデータは、','どうやってサーバー B に届くのか？'],{col:BLUE,sub:'箱の並べ方と、線の種類を、1 つの旅で追います'});
  const its=['リーフとスパイン','光トランシーバ','線の種類'];
  no_row(its,640,590,[TEAL,NO_LIGHT,NO_COPPER],its.map((_,i)=>seg(u,5.2+i*.9,5.8+i*.9)),19)},'cool');
cap(.5,5,'A のデータは、どうやって B に届くのでしょう。');
cap(5.2,9.6,'見るのは、スイッチの並べ方、光の部品、線の種類です。');ev(1.5,'tick');ev(5.4,'tick');ev(6.3,'tick');ev(7.2,'tick');

// ============================================================ 3. 例の前提：A → B の旅
scene(14,'例：サーバー A から B へ',TAG,(u,d,t)=>{K.bg('grid',t);
  const A=seg(u,.3,1);
  txt('この作品で追う、1 つの旅：サーバー A から、サーバー B へ',640,44,23,INK,{w:800,a:A});
  const k=seg(u,2.6,7.4),sw=u<9.6?1:1-seg(u,9.6,10.2),k2=seg(u,10.2,12.2);
  const F=no_fab(60,100,800,470,{a:A,t,edge:'types',hl:{0:'A',2:'B'},hla:seg(u,1.2,2),routes:[{rt:NO_PATH,k,types:NO_TYPES,a:sw,lw:5.5},{rt:NO_SAME,k:k2,types:['dac','dac'],lw:5.5}]});
  if(sw>0){const P=NO_PATH.map(q=>F.pos(q[0],q[1]));no_routeTags(P,NO_TYPES,k,sw);if(k>0&&k<1){const q=along(P,k);no_pkt(q[0],q[1],1.05,sw)}}
  if(k2>0){const P2=NO_SAME.map(q=>F.pos(q[0],q[1]));if(k2<1){const q=along(P2,k2);no_pkt(q[0],q[1],1.05)}
    pill('同じリーフの中は、スパインを通らない',230,612,TEAL,{size:17,a:seg(u,11.4,12)})}
  // 右の札：つなぎ方の決まり
  const R=[['サーバーは、','リーフにだけつなぐ',TEAL],['リーフは、すべての','スパインとつなぐ',BLUE],['別のリーフへは、','スパインを通る',GOLD]];
  R.forEach((r,i)=>{const a=seg(u,3.4+i*1.6,4+i*1.6),y=170+i*104;rr(900,y-40,340,84,12,{fill:'rgba(8,16,30,.9)',stroke:r[2],lw:2.4,a});K.badge(String(i+1),932,y,r[2],{r:16,fill:1,a});txt(r[0],1076,y-14,19,INK,{w:700,a});txt(r[1],1076,y+14,19,INK,{w:700,a})});
  const ca=seg(u,8,8.8);if(ca>0){pill('A → B：リンク '+NO_LINKS+' 本、スイッチ '+NO_SWS+' 台',1070,500,GOLD,{size:19,a:ca});txt('（どのサーバーの間も、通る段数はほぼ同じ）',1070,538,16,DIM,{a:ca})}
  const pk=seg(u,2,2.8);if(pk>0){const y=654;line(66,y,102,y,NO_COPPER,4,{a:pk});txt('銅の線',112,y,16,INK,{al:'left',a:pk});line(200,y,236,y,NO_LIGHT,4,{a:pk,glow:NO_LIGHT});txt('光',246,y,16,INK,{al:'left',a:pk});txt('（例：架空の割りふり）',290,y,16,DIM,{al:'left',a:pk})}
  no_note('図は説明用のイメージ（台数は絵の都合。構成は本文の例）',seg(u,1,1.6))},'cool');
cap(.4,4.8,'旅は、サーバー A のネットワークカードから始まります。');
cap(5,9.4,'サーバーはリーフへ。リーフは全部のスパインへつながります。');
cap(9.8,13.6,'同じリーフの中なら、スパインは通りません。');ev(2.6,'whoosh');ev(7.4,'ok');ev(11,'tick');

// ============================================================ 4. 寄る：リーフの口と、差す部品
const NO_Z={A:[150,330],L:[560,330],S:[1040,330],s:1.8};
const NO_ZOOM=[640,360,1],NO_ON=[560,330,3];
function no_pu(cx,cy,s,i,r){return [cx+s*(-31+i*8.2+3.3),cy+s*(-12+r*13+4.5)]}       // スイッチの口（kit の switchBox の絵と同じ位置）
function no_pup(cx,cy,s,i,r){return [cx+s*(29+i*12.5+5.25),cy+s*(-12+r*13+4.5)]}    // 上りの大きな口
const NO_PC=no_pu(NO_Z.L[0],NO_Z.L[1],NO_Z.s,1,1), NO_PF=no_pup(NO_Z.L[0],NO_Z.L[1],NO_Z.s,0,1), NO_PS=no_pu(NO_Z.S[0],NO_Z.S[1],NO_Z.s,0,1);
const NO_CU=[[NO_PC[0],NO_PC[1]+12],[NO_PC[0],400],[300,400],[300,330],[206,330]];   // 銅の線（サーバー A → リーフ 1）
const NO_FB=[[NO_PF[0],NO_PF[1]+12],[NO_PF[0],400],[NO_PS[0],400],[NO_PS[0],NO_PS[1]+12]]; // 光ファイバ（リーフ 1 → スパイン 1）
function no_leafWorld(u,t,zo,kp){const A=NO_Z.A,L=NO_Z.L,S=NO_Z.S,s=NO_Z.s,fl=1-seg(zo,0,.3);
  // 線（スイッチの絵の下に引き、プラグはあとで描く）
  no_poly(NO_CU,NO_COPPER,3.4,{glow:NO_COPPER,blur:6});no_poly(NO_FB,NO_LIGHT,1.5,{glow:NO_LIGHT,blur:8});
  K.server(A[0],A[1],{s:1.1,t});K.switchBox(L[0],L[1],{s,t,col:TEAL});K.switchBox(S[0],S[1],{s,t,col:BLUE});
  // プラグ：銅（太い）と、光トランシーバの口（光ファイバがささる）
  rr(NO_PC[0]-5.5,NO_PC[1]-7,11,22,2,{fill:'#2a1608',stroke:NO_COPPER,lw:1.4,glow:NO_COPPER,blur:4});
  rr(NO_PF[0]-8.5,NO_PF[1]-8,17,22,2,{fill:'#07202a',stroke:NO_LIGHT,lw:1.2,glow:NO_LIGHT,blur:5});circ(NO_PF[0]-2.6,NO_PF[1]+4,1.2,NO_LIGHT);circ(NO_PF[0]+2.6,NO_PF[1]+4,1.2,NO_LIGHT);
  rr(NO_PS[0]-8.5,NO_PS[1]-8,17,22,2,{fill:'#07202a',stroke:NO_LIGHT,lw:1.2,glow:NO_LIGHT,blur:5});
  // 道すじの上のデータの束（銅 → スイッチの中 → 光）
  const pts=[...NO_CU.slice().reverse(),[NO_PF[0],NO_PC[1]],...NO_FB.slice(1)];
  if(kp>0&&kp<1){const q=along(pts,kp);no_pkt(q[0],q[1],.42)}
  if(zo>.9){K.flowDots(NO_CU.slice().reverse(),t,NO_COPPER,{n:3,speed:.2,r:1.8});K.flowDots(NO_FB,t,NO_LIGHT,{n:4,speed:.3,r:1.6})}
  // 引きの絵のときだけの名前
  txt('サーバー A',A[0],A[1]+68,19,INK,{w:700,a:fl});txt('リーフ 1',L[0],L[1]-48,19,INK,{w:700,a:fl});txt('スパイン 1',S[0],S[1]-48,19,INK,{w:700,a:fl});
  pill('NIC',A[0]+70,A[1]-36,GOLD,{size:16,a:fl});
  pill('短い銅の線',410,436,NO_COPPER,{size:17,a:fl});pill('光ファイバ',800,436,NO_LIGHT,{size:17,a:fl});
  // 寄ったときの輪（口を指す）
  const rg=seg(u,6,7);if(rg>0){const pu=.5+.5*Math.sin(t*5);circ(NO_PC[0],NO_PC[1],11+pu*2,NO_COPPER,{stroke:1,lw:1.2,a:.9*rg});circ(NO_PF[0],NO_PF[1]+1,12+pu*2,NO_LIGHT,{stroke:1,lw:1.2,a:.9*rg})}}
// 横から見た口：ケージに、光トランシーバが入り、光ファイバがささる
function no_inset(u,t,a){const x0=270,y0=12,w=740,h=216,ins=ease(seg(u,8.8,10.8)),fp=ease(seg(u,11,12.4)),lit=fp>.98?1:0;
  rr(x0,y0,w,h,14,{fill:'rgba(6,12,24,.94)',stroke:BLUE,lw:2,a,glow:BLUE,blur:10});
  txt('口に差す部品（横から見たところ）',x0+w/2,y0+24,18,BLUE,{w:700,a});
  const cy=162,cx0=334,cx1=500;
  // 箱の前面の壁
  rr(cx0-18,y0+52,18,h-70,3,{fill:'rgba(147,160,181,.18)',stroke:'rgba(147,160,181,.6)',lw:1.6,a});
  // ケージ：差し口の枠
  rr(cx0,cy-50,cx1-cx0,100,6,{stroke:TEAL,lw:2.6,a,glow:TEAL,blur:8});
  for(let i=0;i<6;i++)line(cx0+4,cy-26+i*10.5,cx0+14,cy-26+i*10.5,GOLD,2.4,{a});         // 箱の中の電気の端子
  txt('ケージ（差し口）',cx0+4,cy-68,16,TEAL,{w:700,a,al:'left'});
  const mx=455+(1-ins)*230;
  K.optic(mx,cy,{s:2.1,on:lit?1:.45,t,a});
    // 光ファイバのプラグ
  const px=mx+88+(1-fp)*210,fy=[cy+10.5-9.5,cy+10.5+9.5];
  fy.forEach(y=>line(px+16,y,x0+w-22,y,NO_LIGHT,2,{a:a*(.4+.6*fp),glow:NO_LIGHT,blur:6}));
  rr(px,cy-10,18,42,3,{fill:'#0b2a34',stroke:NO_LIGHT,lw:1.8,a,glow:NO_LIGHT,blur:6});
  if(lit)K.flowDots([[px+16,fy[0]],[x0+w-22,fy[0]]],t,NO_LIGHT,{n:4,speed:.35,r:3,a});
  pill('光トランシーバ',mx+112,y0+64,NO_LIGHT,{size:16,a:a*seg(u,9,9.6)});
  txt('光ファイバ',x0+w-130,cy-34,17,NO_LIGHT,{w:700,a:a*fp});
  txt('電気の端子',cx0+62,y0+70,15,GOLD,{w:700,a:a*(1-seg(u,9.2,10))});
  return{ins,fp}}
scene(15,'寄る：リーフの口',TAG,(u,d,t)=>{K.bg('room',t,{dim:.3});
  const zo=seg(u,3.4,5.8),A=seg(u,.2,1),kp=seg(u,1.2,3.3);
  x.save();x.globalAlpha*=A;K.camTo(zo,NO_ZOOM,NO_ON,()=>no_leafWorld(u,t,zo,kp));x.restore();
  // 寄ったあとの札（カメラの外・あとに描く）
  const l1=seg(u,6.2,6.9);
  txt('リーフ 1 の正面',640,246,21,INK,{w:800,a:l1});
  pill('サーバー側：銅の線',230,520,NO_COPPER,{size:17,a:seg(u,6.6,7.2)});pill('スパインへ：光',1090,520,NO_LIGHT,{size:17,a:seg(u,7,7.6)});
  const ia=seg(u,8.2,9);if(ia>0)no_inset(u,t,ia);
  const hd=seg(u,.4,1.2)*(1-seg(u,3.2,4.4));txt('サーバー A → リーフ 1 → スパイン 1：線の種類が変わる所へ寄る',640,110,24,INK,{w:800,a:hd});
  pill('ここで、線の種類が変わる：銅 → 光',640,666,GOLD,{size:20,a:seg(u,13,13.8)});
  no_note('例：架空の割りふり（線の種類は距離で選ぶ）。図は説明用のイメージ（口の数・形は製品で違う）',seg(u,1,1.6))},'cool');
cap(.4,3.4,'この例では、A から銅の線でリーフへ。');
cap(3.6,8.2,'リーフからスパインへは光。線が変わる所へ寄ります。');
cap(8.6,12.6,'口には、光トランシーバを差します。');
cap(12.8,14.8,'光ファイバがつながる。');ev(1.4,'tick');ev(3.6,'whoosh');ev(10.8,'click');ev(12.4,'ok');

// ============================================================ 5. トランシーバの中：電気 → 光 → 電気
const NO_BITS=[1,0,1,1,0,1,0,0,1,1,0,1,0,1,1,0], NO_BW=24, NO_WORD=4;   // 並びは絵のため。先頭の 4 つを「目印の語」にする
function no_bit(i){const n=NO_BITS.length;return NO_BITS[((i%n)+n)%n]}
function no_isWord(i){const n=NO_BITS.length;return ((i%n)+n)%n<NO_WORD}
// 電気の信号：高い・低いの階段。x0〜x1、中心 y。scroll は流れた距離（px）、vis は左から見える割合
function no_elec(x0,x1,y,scroll,vis,a,col,o){o=o||{};if(vis<=0)return;const bw=NO_BW,amp=15,xe=x0+(x1-x0)*vis,i0=Math.floor((x0-scroll)/bw)-1,i1=Math.ceil((xe-scroll)/bw)+1;
  x.save();x.beginPath();x.rect(x0,y-60,xe-x0,120);x.clip();
  for(let i=i0;i<=i1;i++){if(no_isWord(i)){rr(i*bw+scroll,y-amp-10,bw,amp*2+20,4,{fill:'rgba(239,221,154,.14)',a})}}
  x.globalAlpha*=a;x.shadowColor=col;x.shadowBlur=9;x.lineWidth=3.2;x.strokeStyle=col;x.lineJoin='round';x.beginPath();
  for(let i=i0;i<=i1;i++){const yy=no_bit(i)?y-amp:y+amp,xl=i*bw+scroll;if(i===i0)x.moveTo(xl,yy);else x.lineTo(xl,yy);x.lineTo(xl+bw,yy)}x.stroke();x.restore();
  if(o.digits){x.save();x.beginPath();x.rect(x0,y-60,xe-x0,120);x.clip();for(let i=i0;i<=i1;i++){const w=no_isWord(i);K.mtxt(String(no_bit(i)),i*bw+scroll+bw/2,y-amp-26,15,w?GOLD2:DIM,{w:700,a:a*(w?1:.7)})}x.restore()}}
// 光の点滅：1 のところが光る
function no_pulses(x0,x1,y,scroll,vis,a){if(vis<=0)return;const bw=NO_BW,xe=x0+(x1-x0)*vis,i0=Math.floor((x0-scroll)/bw)-1,i1=Math.ceil((xe-scroll)/bw)+1;
  x.save();x.beginPath();x.rect(x0,y-40,xe-x0,80);x.clip();
  for(let i=i0;i<=i1;i++){const xl=i*bw+scroll,w=no_isWord(i);if(w)rr(xl,y-26,bw,52,4,{fill:'rgba(239,221,154,.12)',a});
    if(no_bit(i))rr(xl+3,y-7,bw-6,14,7,{fill:w?'#EFFFFF':NO_LIGHT,a,glow:NO_LIGHT,blur:14});else circ(xl+bw/2,y,2.2,NO_LIGHT,{a:a*.28})}
  x.restore()}
// 光トランシーバの絵（中心。flip なら向きを逆に）。電気の端子と、光の口
function no_module(px,py,w,h,flip,a,inLbl,col){const f=flip?-1:1,x0=px-w/2;
  rr(x0,py-h/2,w,h,14,{fill:'rgba(14,22,40,.97)',stroke:BLUE,lw:2.8,a,glow:BLUE,blur:12});
  for(let i=0;i<7;i++){const yy=py-h/2+16+i*(h-32)/6,xe=flip?x0+w:x0;line(xe,yy,xe+f*-10*-1*(flip?-1:1)*0+(flip?-12:12),yy,GOLD,3,{a})}   // 電気の端子（金めっき）
  // 光の口
  const mx=flip?x0:x0+w;rr(mx-(flip?0:14),py-22,14,44,4,{fill:'#07202a',stroke:NO_LIGHT,lw:2,a,glow:NO_LIGHT,blur:8});circ(mx+(flip?7:-7),py-9,3.2,NO_LIGHT,{a,glow:NO_LIGHT});circ(mx+(flip?7:-7),py+9,3.2,NO_LIGHT,{a,glow:NO_LIGHT});
  // 中の変換
  const bx=px-w*.27,bw2=w*.54;rr(bx,py-26,bw2,52,10,{fill:'rgba(8,16,30,.95)',stroke:col||GOLD,lw:2,a});K.fit(inLbl,px,py+1,bw2-16,18,INK,{w:800,a,min:15})}
scene(16,'トランシーバの中：電気 → 光 → 電気',TAG,(u,d,t)=>{K.bg('grid',t);
  const Y=300,A=seg(u,.3,1),sc=Math.max(0,u-1.2)*66;
  txt('リーフ 1 → スパイン 1：光の線の中で、起きていること',640,76,24,INK,{w:800,a:A});
  const v1=seg(u,1.2,3),v2=seg(u,3.6,5.2),v3=seg(u,5.8,7.4);
  // 左のチップ（リーフ 1）と右のチップ（スパイン 1）
  chip(110,Y,76,{a:A});chip(1170,Y,76,{a:A});
  txt('リーフ 1 の中',110,Y+62,17,INK,{w:700,a:A});txt('スパイン 1 の中',1170,Y+62,17,INK,{w:700,a:A});
  // 光ファイバ（細い線。途中の「…」は、長い距離）
  line(552,Y,728,Y,'rgba(143,243,255,.35)',2,{a:A});txt('光ファイバ',640,Y+40,17,NO_LIGHT,{w:700,a:A*seg(u,3.4,4.2)});
  no_elec(196,364,Y,sc,v1,A,GOLD,{digits:1});
  no_pulses(552,728,Y,sc,v2,A);
  no_elec(916,1084,Y,sc,v3,A,GOLD,{digits:1});
  const ma=A*seg(u,.6,1.4);
  no_module(458,Y,188,128,false,ma,'電気 → 光',GOLD);no_module(822,Y,188,128,true,ma,'光 → 電気',NO_LIGHT);
  txt('光トランシーバ',458,Y-92,18,BLUE,{w:800,a:ma});txt('光トランシーバ',822,Y-92,18,BLUE,{w:800,a:ma});
  // 段の札
  pill('① 電気の信号',280,Y-118,GOLD,{size:18,a:seg(u,1.6,2.2)});pill('② 光の点滅',640,Y-118,NO_LIGHT,{size:18,a:seg(u,4,4.6)});pill('③ 電気に戻る',1000,Y-118,GOLD,{size:18,a:seg(u,6.2,6.8)});
  const wa=seg(u,8,8.8)*(1-seg(u,12.2,12.8));if(wa>0)pill('同じ並びが、そのまま届く',640,Y+104,GOLD2,{size:20,a:wa});
  if(seg(u,7.6,8.4)>0&&seg(u,7.6,8.4)<1)K.burst(1000,Y,seg(u,7.6,8.4),GOLD,{r:54});
  // 銅の線（DAC）との見くらべ
  const cb=seg(u,10,10.8),by=508;
  if(cb>0){line(196,by,1084,by,NO_COPPER,5,{a:cb,glow:NO_COPPER,blur:8});
    rr(150,by-18,46,36,6,{fill:'rgba(42,22,8,.95)',stroke:NO_COPPER,lw:2.4,a:cb});rr(1084,by-18,46,36,6,{fill:'rgba(42,22,8,.95)',stroke:NO_COPPER,lw:2.4,a:cb});
    x.save();x.beginPath();x.rect(214,by-24,852,48);x.clip();no_elec(214,1066,by,sc,cb,cb,GOLD);x.restore();
    pill('銅の線（DAC）：光の部品がなく、電気のまま',640,by+58,NO_COPPER,{size:19,a:cb*seg(u,10.6,11.4)})}
  const fa=seg(u,13,13.8);pill('光は、変換が 2 回。トランシーバが、その役を担う',640,640,NO_LIGHT,{size:19,a:fa});
  no_note('図は説明用のイメージ（信号の形・本数は簡略化）',seg(u,1,1.6))},'cool');
cap(.4,5.4,'トランシーバは、電気の信号を、光に変える部品です。');
cap(5.6,9.8,'光ファイバを渡り、向こうで、電気に戻ります。');
cap(10,13.8,'銅の線なら、電気のまま。光だけが、変換が要ります。');ev(1.4,'tick');ev(3.8,'up');ev(6,'down');ev(8,'ok');ev(10.2,'tick');

// ============================================================ 6. 線の選び方：距離のつまみ
// 本文の傾向（短い／中程度〜長め／長め、電力・費用は小さい／増える／最も増える）を、長さの大小で見せる。数字は出さない。
const NO_CB=[
 {id:'dac',name:'DAC',sub:'銅線のケーブル',col:NO_COPPER,reach:.3,cost:.22,rl:'短い',cl:'小さい'},
 {id:'aoc',name:'AOC',sub:'光の部品を両端に持つ、一体のケーブル',col:BLUE,reach:.68,cost:.55,rl:'中程度〜長め',cl:'DAC より増える'},
 {id:'trx',name:'光トランシーバ＋光ファイバ',sub:'モジュールとファイバを、別に選ぶ',col:NO_LIGHT,reach:1,cost:.92,rl:'長め',cl:'最も増える'}];
const NO_CASE=[{v:.14,name:'同じラックの中',why:'距離は短い。電力と発熱を抑えたい',first:'dac'},{v:.5,name:'同じ列の離れたラック',why:'中程度の距離。配線を整理し、冷却の流れを邪魔したくない',first:'aoc'},{v:.88,name:'別の部屋',why:'長い距離。あとから配線を組み替えるかもしれない',first:'trx'}];
function no_first(v){return NO_CB.find(c=>c.reach>=v-1e-9).id}   // 届く線のうち、いちばん電力・費用が小さいもの（傾向の順）
function no_cableIcon(kind,px,py,w,a){const c=NO_C[kind==='trx'?'opt':kind==='aoc'?'aoc':'dac'],x1=px+w;
  if(kind==='dac'){line(px+18,py,x1-18,py,NO_COPPER,5.5,{a,glow:NO_COPPER,blur:6});[px,x1-20].forEach(q=>rr(q,py-11,20,22,4,{fill:'#2a1608',stroke:NO_COPPER,lw:2.2,a}))}
  else if(kind==='aoc'){line(px+30,py,x1-30,py,NO_LIGHT,2,{a,glow:NO_LIGHT,blur:6});[px,x1-32].forEach(q=>{rr(q,py-13,32,26,5,{fill:'rgba(14,22,40,.97)',stroke:BLUE,lw:2.2,a});circ(q===px?q+26:q+6,py-4,2,NO_LIGHT,{a});circ(q===px?q+26:q+6,py+4,2,NO_LIGHT,{a})})}
  else{[px,x1-32].forEach(q=>rr(q,py-13,32,26,5,{fill:'rgba(14,22,40,.97)',stroke:BLUE,lw:2.2,a}));
    line(px+44,py,x1-44,py,NO_LIGHT,2,{a,glow:NO_LIGHT,blur:6,dash:[1,0]});[px+32,x1-44].forEach(q=>rr(q,py-8,12,16,2,{fill:'#0b2a34',stroke:NO_LIGHT,lw:1.6,a}))}}
scene(17,'線の選び方：距離で選ぶ',TAG,(u,d,t)=>{K.bg('grid',t);
  const A=seg(u,.2,.8),rY=[222,342,462],bx=430,bw=370,px2=880,pw=320;
  txt('3 つのつなぎ方',150,96,24,INK,{w:800,a:A});
  txt('届く距離の傾向',bx+bw/2,150,19,GOLD,{w:800,a:seg(u,1.4,2)});txt('電力・費用の傾向',px2+pw/2,150,19,GOLD,{w:800,a:seg(u,2.8,3.4)});
  // スライダーの値：3 つの場合を順にめぐる
  const T=[[4.6,5.6],[8.4,9.4],[12.2,13.2]];let v=0;{let prev=0;NO_CASE.forEach((c,i)=>{v=prev+(c.v-prev)*ease(seg(u,T[i][0],T[i][1]));if(u>=T[i][1])prev=c.v;if(u<T[i][1])return;});
    // 区間ごとに直前の値から動かす
    let cur=0;for(let i=0;i<3;i++){const from=i?NO_CASE[i-1].v:0;if(u>=T[i][0])cur=from+(NO_CASE[i].v-from)*ease(seg(u,T[i][0],T[i][1]))}v=cur}
  const sa=seg(u,4,4.6),ci=u<T[0][0]?-1:u<T[1][0]?0:u<T[2][0]?1:2,cs=ci>=0?NO_CASE[ci]:null,fv=cs?no_first(v):null;
  NO_CB.forEach((c,i)=>{const y=rY[i],a=A*seg(u,.4+i*.3,1+i*.3),ok=v<=c.reach+1e-9,first=cs&&fv===c.id&&u>=T[ci][1],dim=cs&&!ok?.38:1;
    if(first)rr(34,y-48,1196,96,14,{fill:'rgba(239,221,154,.07)',stroke:GOLD2,lw:2.4,a:a*seg(u,T[ci][1],T[ci][1]+.4),glow:GOLD,blur:12});
    no_cableIcon(c.id,44,y,110,a*dim);
    K.fit(c.name,168,y-12,258,19,INK,{w:800,a:a*dim,al:'left',min:15});K.fit(c.sub,168,y+14,258,14,DIM,{a:a*dim,al:'left'});
    // 届く距離（傾向）の棒
    const k1=seg(u,1.6+i*.3,2.6+i*.3);rr(bx,y-14,bw,28,6,{stroke:'rgba(147,160,181,.35)',lw:1.4,a:a*sa*0+a});
    if(k1>0){rr(bx,y-14,bw*c.reach*k1,28,6,{fill:c.col,a:a*.8*dim,glow:c.col,blur:8});if(k1>.98&&!(cs&&!ok&&u>=T[ci][1]-.6))txt(c.rl,bx+bw*c.reach+10,y,17,c.col,{al:'left',w:700,a:a*dim})}
    // 電力・費用（傾向）の棒
    const k2=seg(u,3+i*.3,4+i*.3);rr(px2,y-14,pw,28,6,{stroke:'rgba(147,160,181,.35)',lw:1.4,a});
    if(k2>0){rr(px2,y-14,pw*c.cost*k2,28,6,{fill:'#F2A65A',a:a*.8*dim,glow:'#F2A65A',blur:8});if(k2>.98)txt(c.cl,Math.min(px2+pw*c.cost+10,px2+pw-130)+(c.cost>.8?-pw*.0:0),y+(c.cost>.8?-30:0),16,'#F2A65A',{al:'left',w:700,a:a*dim})}
    if(cs&&!ok&&u>=T[ci][1]-.6){const q=clamp((u-(T[ci][1]-.6))/.8);K.cross(bx+bw*c.reach+22,y,16,RED,q*a);txt(c.id==='dac'?'信号が弱る':'届きにくい',bx+bw*c.reach+44,y,16,RED,{al:'left',w:700,a:q*a})}
    if(first)pill('まず考える',1150,y+36,GOLD,{size:17,a:seg(u,T[ci][1],T[ci][1]+.5)})});
  // 距離のしるし：棒の上を縦に通る
  if(sa>0){const mx=bx+bw*v;line(mx,172,mx,528,GOLD2,2.4,{dash:[7,6],a:sa,glow:GOLD,blur:6});K.slider(bx,598,bw,v,'接続の距離（相対。数字ではない）',{a:sa,col:GOLD2,val:''});
    // 場合の札
    if(cs){const ca=seg(u,T[ci][0]+.3,T[ci][0]+.9);pill(cs.name,1000,590,GOLD2,{size:20,a:ca});txt(cs.why,1000,632,18,INK,{a:ca})}}
  no_note('長さは傾向（本文の「短い／長め」「増える」）。図は説明用のイメージ',seg(u,1,1.6))},'cool');
cap(.4,4.4,'DAC、AOC、トランシーバとファイバの 3 つ。');
cap(4.6,8.2,'距離が短いなら DAC。電力も費用も小さめ。');
cap(8.4,12,'距離がのびると、DAC は弱る。AOC へ。');
cap(12.2,16.4,'もっと長く、組み替えもあるなら、ファイバを別に選びます。');ev(1.8,'tick');ev(3.2,'tick');ev(5.6,'ok');ev(9.4,'ok');ev(13.2,'ok');

// ============================================================ 7. 「800G OSFP」を読む
function no_name(cx,cy,size,parts,a,hl){const ws=parts.map(p=>K.mtw(p[0],size,800)),ss=parts.map(p=>p[2]?K.mtw(p[2],size,800):0),tot=ws.reduce((s,w)=>s+w,0)+ss.reduce((s,w)=>s+w,0);let px=cx-tot/2;const r=[];
  parts.forEach((p,i)=>{const al=hl==null?1:(hl===i?1:.32);K.mtxt(p[0],px+ws[i]/2,cy,size,p[1],{w:800,a:a*al,glow:hl===i?p[1]:null,blur:22});r.push([px,px+ws[i]]);px+=ws[i];if(p[2]){px+=ss[i]}});return r}
function no_brk(x0,x1,y,col,a,k){k=clamp(k??1);const m=(x0+x1)/2,h=(x1-x0)/2*k;line(m-h,y,m+h,y,col,3,{a,glow:col,blur:8});line(m-h,y-8,m-h,y,col,3,{a});line(m+h,y-8,m+h,y,col,3,{a})}
// 差し口の形（中心）。kind 'o'＝OSFP の形のつもり、'q'＝QSFP-DD の形のつもり（絵の形は説明用）
function no_shape(px,py,kind,col,a,lbl){const w=kind==='o'?132:112,h=kind==='o'?62:46;rr(px-w/2,py-h/2,w,h,8,{fill:'rgba(14,22,40,.95)',stroke:col,lw:2.8,a,glow:col,blur:8});
  if(kind==='o'){rr(px-w/2+14,py-h/2-8,w-28,10,3,{fill:col,a:a*.5})}else{for(let i=0;i<2;i++)line(px-w/2+12+i*(w-24),py-h/2,px-w/2+12+i*(w-24),py-h/2+12,col,3,{a})}
  if(lbl)txt(lbl,px,py+h/2+24,19,col,{w:800,a})}
scene(16,'「800G OSFP」を読む',TAG,(u,d,t)=>{K.bg('grid',t);
  const A=seg(u,.2,.8),p2=u>=8.2,sw=ease(seg(u,8,8.8));
  const nameA=[['800G',GOLD,' '],['OSFP',BLUE,'']],nameB=[['400G',GOLD,' '],['QSFP-DD',BLUE,' '],['AOC',NO_LIGHT,'']];
  // 名前（読みかえ）
  const ph=!p2?(u<3?null:u<5.6?0:1):(u<10.4?null:u<12.2?0:u<13.4?1:2);
  if(!p2){const R=no_name(640,110,70,nameA,A*(1-sw),ph==null?null:ph);
    const lab=[['速度','1 ポート合計',GOLD],['形','形の名前',BLUE]];
    lab.forEach((l,i)=>{const k=seg(u,1+i*.5,1.8+i*.5)*(1-sw),al=(ph==null||ph===i)?1:.35;no_brk(R[i][0],R[i][1],162,l[2],A*k*al,k);txt(l[0],(R[i][0]+R[i][1])/2,192,22,l[2],{w:800,a:A*k*al});txt(l[1],(R[i][0]+R[i][1])/2,220,16,DIM,{a:A*k*al})})}
  else{const R=no_name(640,110,60,nameB,A*sw,ph);
    const lab=[['速度','1 ポート合計',GOLD],['形','形の名前',BLUE],['種類','光の部品つき',NO_LIGHT]];
    lab.forEach((l,i)=>{const k=seg(u,8.8+i*.4,9.6+i*.4),al=(ph==null||ph===i)?1:.35;no_brk(R[i][0],R[i][1],156,l[2],A*k*al,k);txt(l[0],(R[i][0]+R[i][1])/2,186,21,l[2],{w:800,a:A*k*al});txt(l[1],(R[i][0]+R[i][1])/2,212,15,DIM,{a:A*k*al})})}
  // 前半：レーンの束と、形ちがい
  const f1=1-sw;
  if(f1>0){
    // レーン：複数の細い線が束になり、合計が 800G
    const n=8,lx0=70,lx1=520,ly=360;txt('複数のレーンを束ねた、合計の速さ',295,272,19,GOLD,{w:700,a:f1*seg(u,2.4,3)});
    for(let i=0;i<n;i++){const k=seg(u,2.8+i*.25,3.4+i*.25),y=ly-70+i*20;line(lx0,y,lx1-150,y,NO_LIGHT,3,{a:f1*(.25+.75*k),glow:NO_LIGHT,blur:k>0?6:0});
      if(k>0)K.flowDots([[lx0,y],[lx1-150,y]],t+i*.13,NO_LIGHT,{n:2,speed:.35,r:2.4,a:f1*k})}
    rr(lx1-150,ly-86,26,176,6,{stroke:GOLD,lw:2.6,a:f1*seg(u,3,4)});line(lx1-124,ly+2,lx1-70,ly+2,GOLD,8,{a:f1*seg(u,4.8,5.6),glow:GOLD});
    K.mtxt('800G',lx1,ly+2,38,GOLD,{w:800,a:f1*seg(u,4.8,5.6),glow:GOLD,blur:14});
    pill('レーン 1 本の速さではない',295,ly+130,GOLD,{size:19,a:f1*seg(u,5.6,6.4)});
    // 形：ちがう形は、そのままでは差せない
    const sx=900;txt('口の形（名前）',sx+80,272,19,BLUE,{w:700,a:f1*seg(u,5.8,6.4)});
    const sa=f1*seg(u,5.8,6.6);no_shape(sx-10,340,'o',BLUE,sa,'OSFP');no_shape(sx+170,340,'q',TEAL,sa,'QSFP-DD');
    const m=seg(u,6.6,7.8);if(m>0){const pu=Math.sin(Math.min(1,m)*Math.PI);no_shape(sx-10,470-pu*92,'q',TEAL,f1*(1-seg(u,7.8,8)));K.cross(sx-10,340,30,RED,f1*clamp(pu*2.2-.6))}
    pill('形が違うと、そのままでは差せない',sx+80,520,RED,{size:18,a:f1*seg(u,7.2,7.9)})}
  // 後半：AOC と DAC
  if(sw>0){const aa=sw;
    no_cableIcon('aoc',120,330,430,aa*seg(u,9.6,10.4));txt('AOC：両端に光の部品。光ファイバで結んだ、一体の部品',335,386,18,NO_LIGHT,{w:700,a:aa*seg(u,10,10.8)});
    no_cableIcon('dac',120,490,430,aa*seg(u,10.8,11.6));txt('DAC：銅線のケーブル。光の部品はもたない',335,546,18,NO_COPPER,{w:700,a:aa*seg(u,11.2,12)});
    const rd=[['400G','1 ポートの合計の速さ',GOLD],['QSFP-DD','両端の口の形の名前',BLUE],['AOC','光の部品つきの、一体のケーブル',NO_LIGHT]];
    rd.forEach((r,i)=>{const k=seg(u,10.4+i*1.3,11+i*1.3),y=300+i*92;rr(700,y-34,500,72,12,{fill:'rgba(8,16,30,.9)',stroke:r[2],lw:2.2,a:aa*k});K.mtxt(r[0],790,y,24,r[2],{w:800,a:aa*k});txt(r[1],1000,y,18,INK,{a:aa*k})});
    pill('表記は、速度・形・種類に分けて読む',640,650,GOLD,{size:20,a:aa*seg(u,14.2,15)})}
  no_note('図は説明用のイメージ（レーンの本数・口の形は絵の都合）',seg(u,1,1.6))},'cool');
cap(.4,4.6,'「800G OSFP」は、速度と形に分けて読みます。');
cap(4.8,8.2,'800G は合計の速さ。形違いは差せない。');
cap(8.4,12.4,'もう 1 つの例も、速度・形・種類。');
cap(12.6,15.8,'AOC は光つき、DAC は銅線。');ev(1.2,'tick');ev(4.8,'ok');ev(7.4,'no');ev(9.8,'tick');ev(11,'tick');ev(12.3,'tick');

// ============================================================ 8. 速さの世代と、口の数
const NO_GRID=[[8,8],[16,8],[16,16],[32,16]];   // 1.6T・800G・400G・200G：同じ面積を、口の数で等分したときの格子（64・128・256・512）
function no_slicer(px,py,w,h,idx,a){const [c,r]=NO_GRID[idx],cw=w/c,ch=h/r;
  for(let i=0;i<c;i++)for(let j=0;j<r;j++)rr(px+i*cw+1,py+j*ch+1,cw-2,ch-2,Math.min(3,cw/4),{fill:'rgba(127,168,245,.3)',stroke:TEAL,lw:Math.min(1.4,cw/10),a})}
const NO_STOPS=[[4.2,0],[6.4,1],[8.6,2],[10.8,3],[13,1]];   // 切りかえの時刻と、構成の番号
scene(16,'速さの世代と、口の数',TAG,(u,d,t)=>{K.bg('grid',t);
  const A=seg(u,.2,.8);
  K.timeline(640,150,1080,[{pos:.14,label:'IEEE 802.3bs-2017',sub:'200・400 Gb/s を加えた',col:GOLD},{pos:.54,label:'IEEE 802.3df-2024',sub:'800 Gb/s を加えた',col:BLUE},{pos:.92,label:'P802.3dj',sub:'1.6 Tb/s を扱う。策定中',col:NO_LIGHT}],seg(u,.6,3.4),{});
  // 切りかえ
  let idx=0,prev=0,m=1;for(let i=0;i<NO_STOPS.length;i++){if(u>=NO_STOPS[i][0]){prev=i?NO_STOPS[i-1][1]:NO_STOPS[0][1];idx=NO_STOPS[i][1];m=seg(u,NO_STOPS[i][0],NO_STOPS[i][0]+.5)}}
  const sa=seg(u,3.6,4.4),gx=90,gy=330,gw=480,gh=240;
  if(sa>0){txt('スイッチ用チップの容量：'+NO_CHIP+' Tb/s（ある公開ページの記載）',gx+gw/2,gy-34,19,GOLD,{w:800,a:sa});
    rr(gx-4,gy-4,gw+8,gh+8,8,{stroke:GOLD,lw:2.4,a:sa,glow:GOLD,blur:8});
    if(m<1)no_slicer(gx,gy,gw,gh,prev,sa*(1-m));no_slicer(gx,gy,gw,gh,idx,sa*(u<NO_STOPS[0][0]?0:m));
    if(u<NO_STOPS[0][0])rr(gx,gy,gw,gh,4,{fill:'rgba(217,184,74,.25)',a:sa});
    txt('面積は同じ。口の速さで、数が変わる',gx+gw/2,gy+gh+34,18,INK,{a:sa*seg(u,4.6,5.2)});
    // 右：構成と、計算
    const c=NO_CFG[idx],n=NO_PORTS[idx],ra=sa*seg(u,4.4,5);
    const ex=700;txt('1 つの口の速さ',ex+160,gy-8,17,DIM,{w:700,a:ra});
    NO_CFG.forEach((q,i)=>{const on=i===idx&&u>=NO_STOPS[0][0],xx=ex+i*104,y=gy+36;rr(xx,y-22,92,44,10,{fill:on?'rgba(217,184,74,.18)':'rgba(8,16,30,.9)',stroke:on?GOLD:'rgba(147,160,181,.4)',lw:on?2.6:1.4,a:ra,glow:on?GOLD:null,blur:10});K.mtxt(q[1],xx+46,y,20,on?GOLD2:DIM,{w:800,a:ra})});
    if(u>=NO_STOPS[0][0]){K.mtxt(NO_CHIP+' ÷ '+c[0]+' ＝',ex+130,gy+130,26,INK,{w:700,a:ra});K.num(ex+330,gy+190,n,{size:64,col:GOLD,unit:'ポート',a:ra});
      txt('（Tb/s の割り算）',ex+130,gy+160,16,DIM,{a:ra})}
    if(u>=13.4)pill('800G なら、128 ポート',ex+190,gy+240,GOLD2,{size:17,a:seg(u,13.4,14)})}
  pill('どの値も、企業の自社ページの記載。優劣は比べない',640,664,DIM,{size:16,a:seg(u,14.4,15),tc:DIM});
  no_note('構成の例は、ある公開ページの記載（面積の格子は説明用）',seg(u,1,1.6))},'cool');
cap(.4,3.8,'速さの規格は、改訂を重ねて増えてきました。');
cap(4,8.4,'チップの容量は同じでも、口の速さで、数が変わります。');
cap(8.6,13,'口が 2 倍速くなれば、数は半分。逆も同じです。');
cap(13.2,15.8,'800G なら、128 ポート。');ev(1.2,'tick');ev(2.4,'tick');ev(4.4,'up');ev(6.6,'tick');ev(8.8,'tick');ev(11,'tick');ev(13.2,'down');

// ============================================================ 9. RoCE：イーサネットの上の RDMA
const NO_LAY=[{label:'イーサネット',sub:'リンク層',col:TEAL},{label:'IP・UDP',sub:'宛先を指定して運ぶ',col:BLUE},{label:'RDMA のトランスポート',sub:'確実な転送と順序',col:GOLD},{label:'アプリ・通信ライブラリ',sub:'GPU の集団通信など',col:'#B79CF2'}];
scene(14,'RoCE：イーサネットの上の RDMA',TAG,(u,d,t)=>{K.bg('grid',t);
  const A=seg(u,.2,.8),W=330,cxL=210,cxR=690;
  const ys=K.stack(cxL,300,W,NO_LAY,{k:seg(u,.4,2.6)*4,h:50,gap:8,a:A});K.stack(cxR,300,W,NO_LAY,{k:seg(u,.8,3)*4,h:50,gap:8,a:A});
  txt('GPU サーバー（送る側）',cxL,150,19,INK,{w:800,a:A});txt('GPU サーバー（受ける側）',cxR,150,19,INK,{w:800,a:A});
  // 真ん中：リーフ・スパインのスイッチ
  const sy=ys[0],sa=seg(u,2.6,3.4);K.switchBox(450,sy,{s:.75,t,a:sa});txt('スイッチ',450,sy+34,16,DIM,{a:sa});
  line(cxL+W/2,sy,450-40,sy,TEAL,3,{a:sa});line(450+40,sy,cxR-W/2,sy,TEAL,3,{a:sa});
  // データの束：上から下、横、下から上
  const rt=[[cxL,ys[3]],[cxL,sy],[450,sy],[cxR,sy],[cxR,ys[3]]];
  const k=seg(u,4.6,9.6),cur=u<4.6?-1:u<9.6?0:-1;
  if(k>0&&k<1){const q=along(rt,k);no_pkt(q[0],q[1],1,1)}
  // 右の札
  const C=[['イーサネット',['広く使われる有線の方式','規格は IEEE 802.3'],TEAL],['InfiniBand',['RDMA を前提に作られた方式','仕様は業界団体が定める'],BLUE]];
  C.forEach((c,i)=>{const a=seg(u,1.8+i*.8,2.4+i*.8),y=230+i*112;rr(930,y-44,310,92,12,{fill:'rgba(8,16,30,.9)',stroke:c[2],lw:2.4,a});txt(c[0],1085,y-26,21,c[2],{w:800,a});c[1].forEach((l,j)=>txt(l,1085,y+4+j*22,16,INK,{a}))});
  const ra=seg(u,3.6,4.2);pill('どちらも RDMA を使える',1085,420,GOLD,{size:18,a:ra});
  txt('RDMA：相手のメモリを、CPU をあまり介さずに、直接読み書きする',640,520,19,INK,{w:700,a:seg(u,10,10.8)});
  pill('RoCE ＝ イーサネットの上で RDMA を行う方式（RoCEv2 は UDP・IP の上）',640,590,GOLD,{size:20,a:seg(u,10.8,11.6)});
  pill('InfiniBand の別名ではない',640,640,RED,{size:18,a:seg(u,12,12.7)});
  no_note('層は模式（本文の RoCEv2 の例）',seg(u,1,1.6))},'cool');
cap(.4,4.6,'道は 2 つ。イーサネットと、InfiniBand。');
cap(4.8,9.6,'イーサネットの上で RDMA を行うのが、RoCE です。');
cap(9.8,13.8,'RoCE と InfiniBand は別物です。');ev(1.2,'tick');ev(3,'tick');ev(4.8,'whoosh');ev(9.6,'ok');

// ============================================================ 10. リーフ・スパイン：1 台止まっても
scene(15,'スパインが 1 台止まっても、回り道がある',TAG,(u,d,t)=>{K.bg('grid',t);
  const st=u<3.8?0:u<9.4?1:u<12.2?2:3;                       // 0 通常　1 スパイン 1 停止　2 リーフ 1 停止　3 スパインを増やす
  const sp=st===3?3:NO_SP,downS=st===1||(st===3&&u>=13.6)?1:0;
  const down=st===1||(st===3&&u>=13.6)?[['s',0]]:st===2?[['l',0]]:[];
  const paths=st===2?0:sp-downS;                              // リーフ間の経路の本数 ＝ 動いているスパインの数（リーフ 1 が止まれば 0）
  const routes=[];
  if(st===0)routes.push({rt:NO_PATH,k:seg(u,.8,3.2),types:NO_TYPES,lw:5.5});
  if(st===1){routes.push({rt:NO_PATH,k:1,types:NO_TYPES,a:1-seg(u,4,4.6),lw:5.5});routes.push({rt:NO_PATH2,k:seg(u,6.4,8.6),types:NO_TYPES,lw:5.5})}
  if(st===3&&u>=13.6)routes.push({rt:NO_PATH2,k:seg(u,13.8,14.8),types:NO_TYPES,lw:5.5});
  const kz=seg(u,3.4,4.6)-seg(u,5.6,6.6);
  let F;K.camTo(kz,[640,360,1],[330,230,1.7],()=>{F=no_fab(60,100,800,470,{t,sp,down,edge:'types',hl:{0:'A',2:'B'},routes});
    if(st===1&&u>=4&&u<6){const p=F.pos('s',0);K.burst(p[0],p[1],seg(u,4,4.7),RED,{r:60})}});
  // パケット
  const rtp=st===0?NO_PATH:NO_PATH2,kk=st===0?seg(u,.8,3.2):st===1?seg(u,6.4,8.6):st===3&&u>=13.6?seg(u,13.8,14.8):0;
  if(kk>0&&kk<1){const P=rtp.map(q=>F.pos(q[0],q[1])),q=along(P,kk);x.save();K.camTo(kz,[640,360,1],[330,230,1.7],()=>no_pkt(q[0],q[1],1.05,1));x.restore()}
  // 右の札（寄っている間は消す）
  x.save();x.globalAlpha*=(1-kz);
  txt('スパインを通る道の数',1070,150,19,GOLD,{w:800,a:seg(u,.6,1.2)});
  K.num(1070,230,paths,{size:78,col:paths>=2?GREEN:paths>0?GOLD:RED,unit:'本',a:seg(u,.8,1.4)});
  txt('（リーフ 1 → リーフ 2）',1070,284,16,DIM,{a:seg(u,.8,1.4)});
  if(st===0)pill('スパイン 1 も 2 も使える',1070,350,TEAL,{size:17,a:seg(u,3,3.6)});
  if(st===1){pill('スパイン 1 が止まった',1070,350,RED,{size:18,a:seg(u,4.4,5)});pill('残りの経路で、通信を続けやすい',1070,420,GREEN,{size:17,a:seg(u,7,7.8)})}
  if(st===2){pill('リーフ 1 が止まった',1070,350,RED,{size:18,a:seg(u,9.6,10.2)});
    txt('この図では、サーバー A の線は',1070,420,17,INK,{a:seg(u,10.4,11)});txt('リーフ 1 の 1 本だけ',1070,446,17,INK,{a:seg(u,10.4,11)});txt('（線の本数は、この図の例）',1070,476,15,DIM,{a:seg(u,10.6,11.2)})}
  if(st===3){pill('スパインを増やすと',1070,350,TEAL,{size:18,a:seg(u,12.4,13)});pill('リーフ間の経路が増える',1070,396,TEAL,{size:18,a:seg(u,12.6,13.2)});
    if(u>=13.6)pill('1 台止まっても、まだ 2 本',1070,470,GREEN,{size:17,a:seg(u,14,14.6)})}
  x.restore();
  no_note('図は説明用のイメージ（台数は絵の都合）',seg(u,1,1.6))},'tense');
cap(.4,3.6,'A から B へ、どのスパインも通れる。');
cap(3.8,9.2,'スパイン 1 が止まっても、残りの経路で続けやすくなります。');
cap(9.6,12,'この図では、A は出られない。');
cap(12.2,14.8,'スパインが増えれば、経路も増える。');ev(4,'alarm');ev(6.6,'whoosh');ev(8.6,'ok');ev(9.6,'no');ev(12.6,'up');

// ============================================================ 11. 口と光の部品の数、電力と熱
function no_heatCol(h){return h<.4?'rgba(232,147,90,'+(.18+h*.5)+')':h<.7?'rgba(242,112,74,.55)':'rgba(240,90,70,.8)'}
function no_portGrid(px,py,w,h,c,r,fill,heat,a){const cw=w/c,ch=h/r;
  for(let i=0;i<c;i++)for(let j=0;j<r;j++){const n=j*c+i,f=clamp(fill*c*r-n);if(f<=0)continue;let col=null,hh=0;
    if(heat){hh=i<c/3?.25:i<2*c/3?.55:.92;col=no_heatCol(hh)}
    rr(px+i*cw+1,py+j*ch+1,cw-2,ch-2,Math.min(4,cw/5),{fill:heat?col:'rgba(143,243,255,'+(.15+.35*f)+')',stroke:heat?(hh>.7?RED:hh>.4?'#F2A65A':NO_COPPER):NO_LIGHT,lw:Math.min(1.5,cw/9),a:a*f,glow:heat&&hh>.7?RED:null,blur:6})}}
scene(15,'口と光の部品の数、電力と熱',TAG,(u,d,t)=>{K.bg('room',t,{dim:.35});
  const A=seg(u,.2,.8),gx=70,gy=210,gw=560,gh=280;
  const g128=u<6.6||u>=10,fx=u<6.6?1:(u<7?1-seg(u,6.6,7):(u<9.6?0:seg(u,9.8,10.3)));
  const heat=u>=10.6?ease(seg(u,10.6,11.4)):0;
  txt(u<6.6?'スイッチ 1 台の正面（イメージ）':u<10?'5U の筐体（イメージ）':'ケーブルの種類ごとの、電力と熱（傾向）',gx+gw/2,gy-48,20,INK,{w:800,a:A});
  rr(gx-6,gy-6,gw+12,gh+12,10,{stroke:BLUE,lw:2.4,a:A,glow:BLUE,blur:8});
  if(u<6.6)no_portGrid(gx,gy,gw,gh,16,8,seg(u,1.2,4),0,A*(1-seg(u,6.2,6.8)));
  if(u>=6.6&&u<9.9)no_portGrid(gx,gy,gw,gh,32,16,seg(u,7.2,9),0,A*seg(u,6.6,7.2)*(1-seg(u,9.6,9.9)));
  if(u>=9.8){no_portGrid(gx,gy,gw,gh,16,8,1,heat>.01,A*seg(u,9.8,10.4));[['銅',0],['AOC',1],['光＋ファイバ',2]].forEach(q=>txt(q[0],gx+gw*(q[1]+.5)/3,gy+gh+28,16,[NO_COPPER,BLUE,NO_LIGHT][q[1]],{w:700,a:seg(u,11,11.6)}))}
  // 右：数
  const rx=930;
  if(u<6.8){const a=seg(u,1,1.6)*(1-seg(u,6.4,6.8));txt('800G OSFP の口',rx,160,19,DIM,{w:700,a});K.num(rx,226,Math.round(NO_SW128*seg(u,1.2,4)),{size:70,col:GOLD,unit:'ポート',a});
    const b=seg(u,4.6,5.4)*(1-seg(u,6.4,6.8));txt('すべて光の線なら、線 1 本の両端に光の部品',rx,330,18,INK,{a:b});
    K.mtxt(NO_SW128+' × 2 ＝',rx-70,396,26,INK,{w:700,a:b});K.num(rx+90,396,NO_SW128*2,{size:58,col:NO_LIGHT,unit:'個',a:b});
    txt('（ある公開ページの記載：128 ポート）',rx,470,15,DIM,{a:b})}
  else if(u<10){const a=seg(u,7,7.6)*(1-seg(u,9.4,9.8));txt('5U の筐体の、800G の口',rx,160,19,DIM,{w:700,a});K.num(rx,226,Math.round(NO_SW512*seg(u,7.2,9)),{size:70,col:GOLD,unit:'ポート',a});
    txt('口が多いほど、少ない台数で、',rx,330,19,INK,{a:a*seg(u,8.6,9.2)});txt('多くのサーバーを収容できる',rx,358,19,INK,{a:a*seg(u,8.6,9.2)});
    txt('（ある公開ページの記載：512 ポート）',rx,430,15,DIM,{a:a*seg(u,8,8.6)})}
  else{const a=seg(u,10.4,11);const L=[['銅の線（DAC）',NO_COPPER,.25,'小さい'],['AOC',BLUE,.55,'増える'],['光トランシーバ＋ファイバ',NO_LIGHT,.92,'最も増える']];
    L.forEach((l,i)=>{const y=200+i*92;rr(720,y-34,520,70,12,{fill:'rgba(8,16,30,.9)',stroke:l[1],lw:2.2,a:a*seg(u,10.4+i*.4,11+i*.4)});K.fit(l[0],740,y-8,250,18,INK,{w:700,al:'left',a:a*seg(u,10.4+i*.4,11+i*.4),min:15});txt(l[3],740,y+16,15,DIM,{al:'left',a:a*seg(u,10.4+i*.4,11+i*.4)});
      const f=seg(u,11.2+i*.4,12+i*.4);rr(1010,y-12,200,24,6,{stroke:'rgba(147,160,181,.4)',lw:1.4,a:a*f});rr(1010,y-12,200*l[2]*f,24,6,{fill:no_heatCol(l[2]),a:a*f,glow:'#F2704A',blur:8})});
    pill('光の部品も、電気を使い、熱を出す',980,520,'#F2704A',{size:20,a:seg(u,12.6,13.4)});
    txt('大小の関係だけ（数字は出さない）',980,566,16,DIM,{a:seg(u,12.8,13.4)})}
  no_note('図は説明用のイメージ（口の絵の数は、本文の口の数に合わせた）',seg(u,1,1.6))},'warm');
cap(.4,4.6,'800G の口が 128 個。光なら、部品は両端に。');
cap(4.8,8.2,'128 本なら、光の部品は 256 個。');
cap(8.4,12.4,'5U に、512 ポート。収容も増えます。');
cap(12.6,14.8,'光の部品も、電気を使います。');ev(1.2,'tick');ev(4,'ok');ev(5,'up');ev(7.4,'tick');ev(10.8,'tick');ev(13,'tick');

// ============================================================ 12. 実務者の見方：何を聞き、何を決めるか
scene(13,'実務の目：何を聞いて、何を決めるか',TAG,(u,d,t)=>{K.bg('grid',t);
  const A=seg(u,.2,.8);
  txt('案件で、まず聞くこと',215,100,21,GOLD,{w:800,a:A});txt('そこから決めること',640,100,21,GOLD,{w:800,a:seg(u,3,3.6)});
  const IN=['サーバーの台数','1 台あたりのポートの速さ','ラックの配置','つなぐ距離'];
  IN.forEach((s,i)=>{const a=seg(u,.6+i*.6,1.2+i*.6),y=170+i*92;rr(50,y-34,330,68,12,{fill:'rgba(8,16,30,.9)',stroke:GOLD,lw:2.2,a});K.badge(String(i+1),84,y,GOLD,{r:15,fill:1,a});K.fit(s,112,y,250,19,INK,{al:'left',w:700,a,min:15})});
  const OUT=[['スイッチの台数',TEAL,[0,1]],['ケーブルの種類',NO_LIGHT,[2,3]]];
  OUT.forEach((o,i)=>{const a=seg(u,3.4+i*.8,4+i*.8),y=216+i*184;
    o[2].forEach(j=>K.link([[380,170+j*92],[440,170+j*92],[440,y],[500,y]],o[1],{k:a,arrow:j===o[2][1]?1:0,a:.8}));
    rr(500,y-42,290,84,14,{fill:'rgba(8,16,30,.92)',stroke:o[1],lw:2.6,a,glow:o[1],blur:10});txt(o[0],645,y-8,22,INK,{w:800,a});txt(i?'DAC・AOC・光＋ファイバ':'口の数から',645,y+22,15,DIM,{a})});
  // ラックの風通し：太い配線は風をふさぎ、細く整理すれば通る
  const rx=1000,ry=150,rw=190,rh=400,ra=seg(u,5.4,6.2);
  txt('もう 1 つ：電力・発熱と、配線',rx+40,100,19,GOLD,{w:800,a:ra});
  K.rackElev(rx,ry,rw,rh,[{u:4,kind:'server',label:''},{u:1,kind:'switch',label:''},{u:4,kind:'server',label:''},{u:4,kind:'server',label:''}],{t,a:ra,u:14,labW:10});
  K.air(850,ry+10,rx-852,rh-20,t,{dir:'r',from:BLUE,to:RED,a:ra*.9,n:26});
  const th=u<8.4?1:1-.8*ease(seg(u,8.4,9.4));
  rr(852,ry+150,rx-860,34+130*th,10,{fill:'rgba(232,147,90,'+(.55*th+.1)+')',stroke:NO_COPPER,lw:2,a:ra*seg(u,6.4,7),glow:NO_COPPER,blur:6});
  if(u>=6.8&&u<8.8)pill('風をふさぐ',925,ry+rh+34,RED,{size:17,a:seg(u,6.8,7.4)});
  if(u>=9.4)pill('細く、整理',925,ry+rh+34,GREEN,{size:17,a:seg(u,9.4,10)});
  pill('ケーブルの電力と発熱、配線が冷却の流れを邪魔しないかも確認',640,650,GOLD,{size:19,a:seg(u,10.4,11.2)});
  no_note('図は説明用のイメージ',seg(u,1,1.6))},'warm');
cap(.4,5.2,'案件では、台数、ポートの速さ、配置、距離を聞きます。');
cap(5.6,9.6,'そこから、スイッチの台数と線を決めます。');
cap(10,12.6,'電力・発熱と、配線も確認します。');ev(.8,'tick');ev(2,'tick');ev(4,'ok');ev(4.8,'ok');ev(6.8,'no');ev(9.6,'ok');

// ============================================================ 13. 落とし穴
scene(15,'落とし穴：つなぎ方と、読みちがい',TAG,(u,d,t)=>{K.bg('grid',t);
  const C=[215,640,1065],cols=[NO_COPPER,BLUE,NO_LIGHT],T=['DAC','AOC','光トランシーバ＋ファイバ'],t0=[.4,4.6,8.8];
  C.forEach((cx,i)=>{const a=seg(u,t0[i],t0[i]+.7);rr(cx-190,90,380,420,16,{fill:'rgba(8,16,30,.55)',stroke:cols[i],lw:2,a});K.fit(T[i],cx,122,340,22,cols[i],{w:800,a,min:16})});
  // DAC：距離で弱る信号と、曲げ
  {const a=seg(u,.8,1.6),cx=C[0],y=250,x0=cx-150,x1=cx+150;
   no_poly([[x0,y],[x1-90,y],[x1-40,y+70],[x1,y+70]],NO_COPPER,6,{a,glow:NO_COPPER,blur:6});
   const k=seg(u,1.4,3);if(k>0){x.save();x.globalAlpha*=a*k;x.strokeStyle=GOLD;x.lineWidth=2.6;x.shadowColor=GOLD;x.shadowBlur=8;x.beginPath();
     for(let i=0;i<=40;i++){const f=i/40,xx=x0+f*(x1-x0-60),amp=16-12*f,yy=y-44+(no_bit(i)?-amp:amp);if(i===0)x.moveTo(xx,yy);else{x.lineTo(xx,yy)}}x.stroke();x.restore()}
   txt('距離が伸びると、信号が弱る',cx,360,19,INK,{w:700,a:seg(u,2.4,3.2)});txt('曲げと太さの制約がある',cx,400,19,INK,{w:700,a:seg(u,3.2,4)});
   const bz=seg(u,3.6,4.2);if(bz>0&&bz<1)K.burst(x1-65,y+35,bz,RED,{r:32})}
  // AOC：片方の故障でケーブルごと交換
  {const a=seg(u,5,5.8),cx=C[1],y=250;no_cableIcon('aoc',cx-150,y,300,a);
   const f=seg(u,6,6.8);if(f>0){K.cross(cx+134,y,34,RED,f);}
   const w=seg(u,6.8,7.6);if(w>0)rr(cx-166,y-40,332,80,14,{stroke:RED,lw:3,dash:[9,7],a:w,glow:RED,blur:8});
   txt('両端が一体',cx,340,19,INK,{w:700,a:seg(u,5.6,6.2)});txt('片方が故障すると、',cx,392,19,INK,{w:700,a:seg(u,7,7.6)});txt('ケーブルごと交換',cx,420,19,INK,{w:700,a:seg(u,7,7.6)})}
  // 光トランシーバ＋ファイバ：種類の合わせ、清掃
  {const a=seg(u,9.2,10),cx=C[2],y=240;no_cableIcon('trx',cx-150,y,300,a);
   const m=seg(u,10,10.8);if(m>0){rr(cx-150,y-13,32,26,5,{stroke:'#B79CF2',lw:2.4,a:m});K.cross(cx,y-44,26,RED,m);txt('種類がちがう',cx,y-72,16,RED,{w:700,a:m})}
   const dz=seg(u,11,11.8);if(dz>0){circ(cx+62,y-3,5,'#c9b79c',{a:dz});circ(cx+70,y+5,3.4,'#c9b79c',{a:dz});line(cx+20,y,cx+54,y,NO_LIGHT,2,{a:a*(1-.65*dz)})}
   txt('モジュールとファイバの',cx,340,19,INK,{w:700,a:seg(u,10.4,11)});txt('種類を合わせる',cx,366,19,INK,{w:700,a:seg(u,10.4,11)});
   txt('清掃を怠ると、通信が不安定に',cx,430,18,INK,{w:700,a:seg(u,11.4,12.2)});
   pill('コネクタの汚れ',cx+62,y+50,'#c9b79c',{size:15,a:dz})}
  // 読みちがいの 4 つ
  const rd=['800G は、1 ポート合計','OSFP は、形の名前','RoCE は、InfiniBand の別名ではない','公開値は、企業間で比べない'];
  txt('よくある読みちがい',640,566,19,GOLD,{w:800,a:seg(u,12.6,13.2)});
  no_row(rd,640,616,[GOLD,BLUE,TEAL,DIM],rd.map((_,i)=>seg(u,12.8+i*.4,13.4+i*.4)),16)},'tense');
cap(.4,4.4,'DAC は距離で信号が弱る。曲げにも注意。');
cap(4.6,8.6,'AOC は、片方が壊れると、ケーブルごと交換です。');
cap(8.8,12.4,'ファイバは種類を合わせ、清掃を怠らないこと。');
cap(12.6,14.8,'よくある読みちがい。');ev(1.6,'tick');ev(3.8,'no');ev(6,'no');ev(10.2,'no');ev(11.4,'buzz');ev(13,'tick');

// ============================================================ 14. まとめ
scene(10,'',TAG,(u,d,t)=>{K.bg('grid',t,{dim:.2});K.recap(u,['サーバーはリーフへ。スパインが 1 台止まっても回り道','トランシーバが、電気と光を変える','線は距離で選ぶ：DAC・AOC・光＋ファイバ','800G は 1 ポート合計。OSFP は形の名前'],{col:BLUE,t0:.6,step:1.3})},'bright');
cap(.4,5,'旅の道は、リーフとスパイン。線の種類は、距離で選びます。');
cap(5.4,9.6,'800G は合計の速さ。OSFP は形の名前です。');ev(.8,'tick');ev(2.1,'tick');ev(3.4,'tick');ev(4.7,'ok');

// ============================================================ 15. しめ
scene(14,'',TAG,(u,d,t)=>{endcard(u,t,'電気を光に変えて、つなぐ','ネットワーク機器と光トランシーバ');
  pill('しくみの説明です。機器の仕様は、製品の資料で確かめます',640,480,GOLD,{size:19,a:seg(u,3,3.8)})},'bright');
cap(.8,7.4,'しくみの説明です。距離や電力は、製品の仕様書で確かめます。');
cap(7.8,13.2,'電気を光に変えて、つなぐ。ネットワーク機器と光トランシーバ。');ev(2,'big');ev(7.8,'ping');
