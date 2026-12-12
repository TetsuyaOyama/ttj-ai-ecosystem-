// GPU サーバー — アクセラレータを積んだ 1 台の中（サーバーの講義 第8章。ラックの枠は第11章、空冷の限界は第15章、液体の利点は第16章、電源ユニットの冗長は第6章）
// 筋：架空の 8 GPU サーバー 1 台を、上から見た基板で追う。CPU サーバーとのちがい（電力と熱）→ CPU と GPU の役目 →
//     1 枚の中（演算のチップと HBM）→ 2 つの形 → 学習の 1 ステップと GPU 間の道 → 外へ出る道 → 電源 → 熱（空冷から液冷へ）→
//     1 台からラックへ（電力・重量・高さの枠）→ 落とし穴（呼び名と電力の言葉）。
// 数字は本文にあるものだけ：GPU 8 枚、UALink の 1 レーン 200G と 1 つのポッドに最大 1,024 個、
//     ラックの演習（架空）50 kW・10 kW・250 kg・4U・1,200 kg・42U・使用済み 6U。
// 図の中の個数（HBM の数、電源ユニットの台数、格子の数）と大きさの割合は絵の都合：「図は説明用のイメージ」と出す。
const TAG=['GPU SERVER',BLUE];

// ---- 前提（本文の例。架空）：画面の数字はすべてここから計算する ----
const GS_N=8;                                   // 例の GPU の枚数（本文の図：8 GPU サーバー）
const GS_UAL={lane:'200G',pod:1024};            // 共通規格の GPU 間接続：1 レーン 200G、1 つのポッドに最大 1,024 個
const GS_RACK={kw:50,srvKw:10,srvKg:250,srvU:4,kgMax:1200,uAll:42,uUsed:6}; // ラックの演習（架空の値）
const GS_BY={p:Math.floor(GS_RACK.kw/GS_RACK.srvKw),w:Math.floor(GS_RACK.kgMax/GS_RACK.srvKg),h:Math.floor((GS_RACK.uAll-GS_RACK.uUsed)/GS_RACK.srvU)};
const GS_FIT=Math.min(GS_BY.p,GS_BY.w,GS_BY.h);  // 入る台数＝いちばん厳しい枠
const GS_HOT='#F2704A', GS_PUR='#B79CF2';
const GS_FMT=n=>n.toLocaleString('en-US');

// ---- 例の基板（架空の 8 GPU サーバー。前＝左、背面＝右）。割合は基板の中 0〜1 ----
const GS_BOX={x:150,y:128,w:980,h:408};
const GS_GX=[.52,.665], GS_GY=[.03,.2825,.535,.7875], GS_GW=.135, GS_GH=.2;
const GS_PARTS=(()=>{const P=[
 {id:'ssd',kind:'hs',x:.012,y:.06,w:.07,h:.88,label:'SSD',col:GOLD2},
 {id:'fan',kind:'fan',x:.105,y:.06,w:.06,h:.88,n:4,label:'ファン'},
 {id:'m0',kind:'dimm',x:.19,y:.05,w:.13,h:.4,n:4,label:'メモリ'},
 {id:'cpu0',kind:'cpu',x:.335,y:.05,w:.085,h:.4,label:'CPU 0'},
 {id:'m1',kind:'dimm',x:.19,y:.55,w:.13,h:.4,n:4},
 {id:'cpu1',kind:'cpu',x:.335,y:.55,w:.085,h:.4,label:'CPU 1'},
 {id:'swa',kind:'slot',x:.44,y:.05,w:.055,h:.28,label:'SW A'},
 {id:'nic',kind:'nic',x:.44,y:.38,w:.055,h:.24,label:'NIC'},
 {id:'swb',kind:'slot',x:.44,y:.67,w:.055,h:.28,label:'SW B'}];
 let n=0;GS_GY.forEach(y=>GS_GX.forEach(x=>{P.push({id:'g'+n,kind:'gpu',x,y,w:GS_GW,h:GS_GH,label:'GPU '+n});n++}));
 [0,1,2,3].forEach(i=>P.push({id:'psu'+i,kind:'psu',x:.84,y:.04+i*.2425,w:.15,h:.2,label:i?undefined:'電源'}));
 return P})();
const GS_GPUS=GS_PARTS.filter(p=>p.kind==='gpu').map(p=>p.label);
function gs_cfg(lab){return{parts:GS_PARTS.map(p=>lab?p:Object.assign({},p,{label:undefined}))}}
function gs_board(t,o,box){box=box||GS_BOX;o=o||{};return K.board(box.x,box.y,box.w,box.h,gs_cfg(o.labels!==false),Object.assign({t,front:true},o))}
function gs_r(id,box){box=box||GS_BOX;const p=GS_PARTS.find(q=>q.id===id);return[box.x+p.x*box.w,box.y+p.y*box.h,p.w*box.w,p.h*box.h]}
function gs_c(id,box){const r=gs_r(id,box);return[r[0]+r[2]/2,r[1]+r[3]/2]}
function gs_note(s,a){txt(s,1240,702,14,DIM,{al:'right',a})}
function gs_row(items,cx,y,cols,as,size){size=size||17;const ws=items.map(s=>tw(s,size,700)+26),gap=16,tot=ws.reduce((p,q)=>p+q,0)+gap*(items.length-1);let px=cx-tot/2;
  items.forEach((s,i)=>{pill(s,px+ws[i]/2,y,Array.isArray(cols)?cols[i]:cols,{size,a:as[i]});px+=ws[i]+gap})}
function gs_lp(a,b,f){return[a[0]+(b[0]-a[0])*f,a[1]+(b[1]-a[1])*f]}

// ---- 小さな部品 ----
// 演算のチップの中（上から）：格子の明るさが波になって走る。wave 0〜1
function gs_die(px,py,w,h,t,o){o=o||{};const cols=o.cols||20,rows=o.rows||10,a=o.a??1,cw=w/cols,ch=h/rows,col=o.col||TEAL,wave=o.wave||0,base=o.base??.14;
  rr(px-7,py-7,w+14,h+14,8,{fill:'rgba(8,16,30,.96)',stroke:col,lw:2.6,a,glow:col,blur:12});
  for(let j=0;j<rows;j++)for(let i=0;i<cols;i++){const ph=Math.sin(i*.5+j*.32-t*5),l=clamp(base+wave*(.5+.5*ph)*.86);
    rr(px+i*cw+1.3,py+j*ch+1.3,cw-2.6,ch-2.6,2,{fill:mix('#12303e',col,l),a})}}
// HBM（上から見た 1 つ）：縦に積んだ層が、横の線に見える
function gs_hbm(px,py,w,h,a,col,lit){col=col||GOLD;rr(px,py,w,h,5,{fill:'rgba(30,26,10,.95)',stroke:col,lw:2.4,a,glow:lit?col:null,blur:12});
  for(let i=1;i<6;i++)line(px+6,py+h*i/6,px+w-6,py+h*i/6,col,1.6,{a:a*.55})}
// 横から見た HBM（k 枚の層が下から積み上がる）
function gs_stack(px,py,w,k,a,col){col=col||GOLD;const n=8,lh=20,gap=5;rr(px-12,py,w+24,12,3,{fill:'rgba(20,50,50,.95)',stroke:GREEN,lw:2.2,a});
  for(let i=0;i<n;i++){const l=clamp(k*n-i);if(l<=0)continue;const y=py-(i+1)*(lh+gap)+gap-(1-l)*30;
    rr(px,y,w,lh,4,{fill:'rgba(40,34,12,.96)',stroke:col,lw:2.2,a:a*l,glow:col,blur:8});
    for(let q=0;q<5;q++)circ(px+w*(q+.5)/5,y+lh+gap/2,1.8,col,{a:a*l*.8})}
  return py-n*(lh+gap)}
// 熱のしるし（上へのぼる粒）
function gs_heat(px,py,t,a,sc){sc=sc||1;for(let i=0;i<5;i++){const life=(t*.5+i/5)%1,xx=px+Math.sin(life*7+i*2)*9*sc,yy=py-life*46*sc;circ(xx,yy,(3+life*6)*sc,GS_HOT,{a:(1-life)*.65*a,glow:GS_HOT,blur:8})}}
// 小さな GPU の箱（名前つき）
function gs_gbox(px,py,w,h,label,col,a,lit){rr(px-w/2,py-h/2,w,h,7,{fill:lit?mix('#0b1f2b',col,.28):'rgba(8,16,30,.95)',stroke:col,lw:2.4,a,glow:lit?col:null,blur:12});
  txt(label,px,py+1,16,lit?INK:DIM,{w:700,a})}

// ============================================================ 1. 題
scene(6,'',TAG,(u,d,t)=>{K.bg('room',t,{dim:.4});
  gs_board(t,{a:.5,labels:false},{x:300,y:392,w:680,h:285});
  title('GPU サーバー','アクセラレータを積んだ 1 台の中',seg(u,.4,1.4),{y:250,size:64,k:'計算サーバー',kc:BLUE})},'cool');
cap(.3,5.8,'GPU を積んだ 1 台の中を、上から。電気と熱と、道を追います。');ev(.5,'ping');ev(3,'whoosh');

// ============================================================ 2. つかみ
scene(9,'GPU を積むと、何がちがうのか',TAG,(u,d,t)=>{K.bg('grid',t);
  K.qa(u,['GPU を 8 枚積んだ 1 台は、','CPU サーバーと何がちがうのか？'],{col:BLUE,sub:'計算の役目、GPU をつなぐ道、そして、電気と熱'});
  const its=['計算を任せる','GPU どうしの道','電気と熱'];
  gs_row(its,640,590,[BLUE,TEAL,GOLD],its.map((_,i)=>seg(u,4.6+i*.9,5.2+i*.9)),19)},'cool');
cap(.4,4.4,'GPU 8 枚の 1 台は、何がちがうのでしょう。');
cap(4.6,8.6,'見るのは、計算の役目と、道と、電気と熱です。');ev(1.5,'tick');ev(4.8,'tick');ev(5.7,'tick');ev(6.6,'tick');

// ============================================================ 3. 例の前提（架空の 8 GPU サーバー）
scene(15,'例：架空の 8 GPU サーバー',TAG,(u,d,t)=>{K.bg('grid',t);
  const A=seg(u,.4,1.2),ph=u<3.2?-1:u<7?0:u<10.6?1:u<13.4?2:-1;
  const zk=ph===0?ease(seg(u,3,4))*(1-ease(seg(u,6.4,7.2))):0;
  const HL=[GS_GPUS.length?GS_PARTS.filter(p=>p.kind==='gpu').map(p=>p.id):[],['cpu0','cpu1','m0','m1'],['psu0','psu1','psu2','psu3','fan']];
  K.camTo(zk,[640,360,1],[800,330,1.2],()=>{
    gs_board(t,{a:A,hl:ph>=0?HL[ph]:[]});
    const B=GS_BOX,by=B.y+B.h+24,Z=[['SSD・ファン',0,.17],['CPU とメモリ',.19,.50],['GPU の段',.52,.80],['電源',.84,.99]];
    Z.forEach((z,i)=>{const on=ph<0||(ph===0&&i===2)||(ph===1&&i===1)||(ph===2&&(i===3||i===0)),c=on?GOLD:DIM,x0=B.x+z[1]*B.w,x1=B.x+z[2]*B.w;
      line(x0,by,x1,by,c,4,{a:A*(on?1:.5),glow:on?GOLD:null});txt(z[0],(x0+x1)/2,by+24,17,on?INK:DIM,{w:700,a:A})})});
  txt('この作品で追う例：架空の GPU サーバー（GPU 8 枚）',640,64,24,INK,{w:800,a:A*(1-seg(u,2.6,3.2))});
  pill('GPU 8 枚の段が、この 1 台の主役',640,70,BLUE,{size:19,a:seg(u,4.4,5.2)*(1-seg(u,6.8,7.4))});
  pill('CPU が、GPU に渡す仕事とデータを用意する',640,70,GOLD,{size:19,a:seg(u,8.2,9)*(1-seg(u,10.2,10.7))});
  pill('空気は前面から入り、背面から出る',640,664,TEAL,{size:19,a:seg(u,11.6,12.4)});
  gs_note('図は説明用のイメージ（形・数・位置は製品で違う）',seg(u,1,1.6))},'cool');
cap(.5,5.6,'例は、架空の GPU サーバー。GPU は 8 枚並びます。');
cap(5.8,10.2,'CPU とメモリが、GPU に渡す仕事を用意。');
cap(10.4,14.6,'後ろには、電源。熱を運ぶ空気は、前から後ろへ。');ev(.6,'whoosh');ev(3.4,'tick');ev(7.4,'tick');ev(10.8,'tick');

// ============================================================ 4. CPU サーバーとのちがい：電力と熱
const GS_U={cpu:1,other:2,gpu:1.6};   // 絵の都合の相対の大きさ（図は説明用のイメージ。実際の割合ではない）
scene(14,'電力と熱は、GPU が大きくする',TAG,(u,d,t)=>{K.bg('grid',t);
  const base=602,px=21,cx=[170,350],cw=132,A=seg(u,.3,1);
  const nG=seg(u,3.8,9.6)*GS_N,kb=seg(u,1,2.2),kc=seg(u,2.2,3.2);
  // 床
  line(90,base,430,base,DIM,2.4,{a:A});
  txt('CPU サーバー',cx[0],base+28,19,INK,{w:700,a:A});txt('GPU サーバー',cx[1],base+28,19,INK,{w:700,a:A});
  const seg_=(c,y0,h,col,label,k,lit)=>{if(k<=0)return;const hh=h*px*k;rr(c-cw/2,base-y0*px-hh,cw,hh-2,4,{fill:mix('#0b1f2b',col,lit?.55:.38),stroke:col,lw:2.2,a:A,glow:lit?col:null,blur:lit?14:0});
    if(label&&hh>20)txt(label,c,base-y0*px-hh/2,15,INK,{w:700,a:A})};
  // 下から：メモリなど → CPU 2 つ
  [0,1].forEach(i=>{const c=cx[i],k=i?kc:kb;
    seg_(c,0,GS_U.other,TEAL,'メモリなど',k);seg_(c,GS_U.other,GS_U.cpu,BLUE,'CPU 0',k);seg_(c,GS_U.other+GS_U.cpu,GS_U.cpu,BLUE,'CPU 1',k)});
  // GPU を 1 枚ずつ積む
  const y0=GS_U.other+2*GS_U.cpu;
  for(let i=0;i<GS_N;i++){const k=clamp(nG-i);seg_(cx[1],y0+i*GS_U.gpu,GS_U.gpu,GS_HOT,i===0?'GPU':null,k,true)}
  // 1 枚の大きさ（CPU 1 つと比べる）
  const b1=seg(u,5.4,6.2);if(b1>0){const yy=base-(GS_U.other+GS_U.cpu+GS_U.cpu*.5)*px;line(cx[0]+cw/2+8,yy,cx[1]-cw/2-8,yy,GOLD,2.4,{dash:[6,6],a:b1});
    pill('1 枚の電力が大きい',560,base-(y0+GS_U.gpu*.5)*px+30,GS_HOT,{size:17,a:b1})}
  const tot=GS_N*GS_U.gpu+y0,b2=seg(u,10.2,11);
  if(b2>0){const top=base-tot*px,bt=base-y0*px;line(cx[1]+cw/2+12,top,cx[1]+cw/2+12,bt,GS_HOT,3,{a:b2,glow:GS_HOT});pill('枚数が多い',cx[1]+cw/2+92,(top+bt)/2,GS_HOT,{size:17,a:b2})}
  // 基板の熱（枚数に合わせて、GPU が赤くなる）
  const heat={};GS_PARTS.filter(p=>p.kind==='gpu').forEach((p,i)=>heat[p.id]=.9*clamp(nG-i));heat.cpu0=heat.cpu1=.28*kc;
  txt('同じ 1 台の基板（電力が、熱になる）',925,168,18,INK,{w:700,a:A});
  gs_board(t,{a:A,labels:false,heat,front:false},{x:660,y:195,w:530,h:221});
  const f1=seg(u,11.8,12.6);pill('使った電力は、ほぼすべて熱になる',925,486,GS_HOT,{size:19,a:f1});
  pill('大きくする理由：1 枚の電力と、枚数',925,540,GOLD,{size:18,a:seg(u,12.4,13.2)});
  gs_note('図は説明用のイメージ（割合は実際の値ではない）',seg(u,1,1.6))},'cool');
cap(.4,5,'GPU サーバーは、同じ 1 台でも、電力と熱が大きい。');
cap(5.4,9.8,'理由の 1 つは、1 枚の GPU の電力が大きいこと。');
cap(10,13.6,'もう 1 つは、1 台に載る枚数が多いこと。');ev(1.4,'tick');ev(4.2,'tick');ev(5.8,'ping');ev(10.4,'up');

// ============================================================ 5. CPU の役目と GPU の役目
scene(14,'CPU は指図、GPU は並列の計算',TAG,(u,d,t)=>{K.bg('grid',t);
  const A=seg(u,.3,1),sw=seg(u,5.4,8);
  txt('CPU',300,150,26,GOLD,{w:800,a:A});txt('GPU',930,150,26,GS_PUR,{w:800,a:A});
  K.chipDie(300,370,250,{cores:[4,3],load:i=>(Math.sin(u*2.4+i*1.7)>.35?.85:.18)*A,a:A,col:GOLD});
  gs_die(690,235,480,280,t,{wave:sw,col:GS_PUR,a:A});
  txt('（格子の数は図のイメージ）',930,538,15,DIM,{a:A});
  const lk=seg(u,4,5);K.link([[440,378],[678,378]],GOLD,{k:lk,arrow:1,dots:4,t,a:A});
  pill('仕事とデータ',559,346,GOLD,{size:16,a:seg(u,4.6,5.3)});
  // CPU の役目
  const tg=['流れを制御する','データを準備する','GPU に仕事を渡す'];
  tg.forEach((s,i)=>pill(s,300,520+i*50,GOLD,{size:18,a:seg(u,1.2+i*1.4,1.8+i*1.4)}));
  // GPU の役目
  pill('渡された計算を、いっせいに行う',930,578,GS_PUR,{size:19,a:seg(u,6.4,7.2)});
  pill('行列の積のような、同じ種類の計算が得意',930,630,GS_PUR,{size:17,a:seg(u,9.2,10)});
  const br=seg(u,5.6,6.2);if(br>0&&br<1)K.burst(690,378,br,GS_PUR,{r:48})},'cool');
cap(.4,3.6,'CPU は流れを制御し、データを用意。');
cap(3.8,7.4,'そして、GPU に仕事を渡します。');
cap(7.6,13.6,'GPU は、渡された計算を、たくさんの演算器で並列に行います。');ev(1.4,'tick');ev(4.6,'whoosh');ev(5.8,'up');ev(9.4,'tick');

// ============================================================ 6. 1 枚のアクセラレータの中
scene(15,'1 枚の中：演算のチップと HBM',TAG,(u,d,t)=>{K.bg('grid',t);
  const A=seg(u,.3,1),hot=seg(u,9.6,11.2),flow=seg(u,3.6,4.6),dA=seg(u,1,2);
  rr(60,150,580,390,16,{fill:'rgba(14,40,40,.9)',stroke:GREEN,lw:2.6,a:A,glow:GREEN,blur:10});
  txt('アクセラレータ 1 枚（上から）',350,126,19,INK,{w:700,a:A});
  // 広い道（HBM と演算のチップの間は、細い線がたくさん）
  const H=[[90,184,80,112],[90,384,80,112],[530,184,80,112],[530,384,80,112]];
  H.forEach((h,i)=>{const a=seg(u,2.4+i*.35,3.2+i*.35),left=i<2,x0=left?h[0]+h[2]:h[0],x1=left?248:442,top=i%2===0;
    for(let q=0;q<6;q++){const y0=h[1]+14+q*(h[3]-28)/5,y1=top?278+q*12:342+q*12,xm=x0+(x1-x0)*.5;const pts=[[x0,y0],[xm,y0],[xm,y1],[x1,y1]];
      path(pts,a,'rgba(217,184,74,.5)',2.2,{});if(flow>0)K.flowDots(pts,t+q*.09,GOLD,{n:2,speed:.35,r:2.6,a:flow})}});
  gs_die(255,270,180,140,t,{cols:12,rows:8,wave:.6*dA*(1-hot*.5),col:GS_PUR,a:dA});
  if(hot>0)rr(246,261,198,158,8,{stroke:GS_HOT,lw:3.4,a:hot,glow:GS_HOT,blur:20});
  txt('演算のチップ',350,444,18,INK,{w:700,a:dA});
  H.forEach((h,i)=>{const a=seg(u,2+i*.35,2.6+i*.35);gs_hbm(h[0],h[1],h[2],h[3],a,GOLD,flow>0);txt('HBM',h[0]+h[2]/2,h[1]+h[3]/2,17,GOLD2,{w:800,a})});
  pill('HBM：GPU のすぐ隣にある、速いメモリ',350,582,GOLD,{size:18,a:seg(u,4.4,5.2)});
  txt('（HBM の数は図のイメージ）',350,614,14,DIM,{a:seg(u,4.4,5.2)});
  // HBM の中（横から）
  const sk=seg(u,5.6,8.8),sa=seg(u,5.2,6);
  txt('HBM（横から）',800,176,19,INK,{w:700,a:sa});
  gs_stack(740,520,120,sk,sa,GOLD);
  pill('DRAM を縦に積む',800,582,GOLD,{size:18,a:seg(u,8.8,9.6)});
  // 熱を逃がす部品
  const ha=seg(u,10,11);
  if(ha>0){const R=K.heatSink(960,170,270,350,t,{a:ha});txt('熱を逃がす部品（イメージ）',1095,545,18,INK,{w:700,a:ha});gs_heat(350,252,t,hot,1.2)}
  pill('電力は、ほぼ熱になる',1095,590,GS_HOT,{size:18,a:seg(u,11.6,12.4)});
  gs_note('図は説明用のイメージ（個数・形は製品で違う）',seg(u,1,1.6))},'cool');
cap(.4,4.4,'GPU には専用のメモリ HBM が付きます。');
cap(4.6,9.6,'GPU のすぐ隣にある、DRAM を縦に積んだ速いメモリです。');
cap(10,14.6,'電力はほぼ熱に。その熱を、取り除く必要があります。');ev(2.2,'tick');ev(4.8,'ping');ev(6.4,'up');ev(10.2,'buzz');

// ============================================================ 7. 2 つの形：PCIe カード型とベースボード型
scene(18,'GPU サーバーの 2 つの形',TAG,(u,d,t)=>{K.bg('grid',t);
  const A=seg(u,.3,1),ph3=seg(u,11,12);
  K.split(A,{lt:'PCIe カード型',rt:'ベースボード型',lc:BLUE,rc:GOLD,y0:92,y1:446});
  // 左：PCIe カード（個数は絵の都合）
  const lA=seg(u,1,1.6);
  rr(84,172,34,252,6,{fill:'rgba(14,40,40,.9)',stroke:GREEN,lw:2.4,a:lA});txt('基板',101,298,16,GREEN,{w:700,a:lA}) ;
  for(let i=0;i<4;i++){const a=seg(u,1.6+i*.8,2.2+i*.8),yy=200+i*66;
    line(118,yy,258,yy,GREEN,2.4,{a});if(i===0)pill('PCIe',188,yy-20,GREEN,{size:14,a:a});
    K.gpuCard(330,yy,{s:1,t,a,label:undefined});txt('GPU',445,yy,16,INK,{w:700,a})}
  pill('数枚〜8 枚程度',512,298,BLUE,{size:15,a:seg(u,4.6,5.4)});
  // 右：ベースボード
  const rA=seg(u,5,5.8);
  rr(694,172,500,252,12,{fill:'rgba(14,40,40,.9)',stroke:GREEN,lw:2.6,a:rA,glow:GREEN,blur:8});
  const bus=seg(u,7.2,8.6);
  line(714,298,1174,298,GOLD,6,{a:rA*bus,glow:GOLD,blur:10});
  for(let j=0;j<2;j++)for(let i=0;i<4;i++){const n=j*4+i,a=seg(u,5.4+n*.12,6+n*.12),mx=722+i*118,my=j?336:190;
    rr(mx,my,100,72,8,{fill:'rgba(40,34,12,.95)',stroke:GOLD,lw:2.4,a,glow:GOLD,blur:8});txt('GPU',mx+50,my+36,17,GOLD2,{w:800,a});
    line(mx+50,j?my:my+72,mx+50,298,GOLD,2.4,{a:a*bus});if(bus>.98&&a>.99)K.flowDots([[mx+50,j?my:my+72],[mx+50,298]],t+n*.2,GOLD,{n:1,speed:.5,r:3,a:1})}
  pill('基板の上の GPU 間接続',944,298,GOLD,{size:15,a:bus,fill:'rgba(6,12,24,.95)'});
  // 下の説明
  const tx=1-ph3;
  txt('既存の空冷のサーバーに収めやすい',333,474,18,INK,{w:700,a:seg(u,4.8,5.6)*tx});
  txt('GPU 間の高速な接続が、基板の上にある',926,474,18,INK,{w:700,a:seg(u,8.8,9.6)*tx});
  pill('OAM・UBB：種類の違うアクセラレータを、共通の約束で載せる（OCP）',640,540,GOLD,{size:18,a:seg(u,9.8,10.6)*tx});
  // 案件の選び方（すべて架空）
  const C=[['大規模学習','数百台規模の GPU。通信が多い','ベースボード型から',GOLD],['推論サービス','1 つのモデルが GPU 1 枚に収まる','PCIe カード型から',BLUE],['研究室の小規模学習','GPU は数枚。既存の空冷','PCIe カード型から',BLUE]];
  C.forEach((c,i)=>{const a=seg(u,11.4+i*1.6,12.2+i*1.6),x0=70+i*380;
    rr(x0,486,360,170,16,{fill:'rgba(8,16,30,.95)',stroke:c[3],lw:2.6,a,glow:c[3],blur:10});
    txt(c[0],x0+180,516,21,INK,{w:800,a});txt(c[1],x0+180,552,17,DIM,{a});
    line(x0+180,570,x0+180,590,c[3],3,{a});pill(c[2],x0+180,618,c[3],{size:19,a:a})});
  txt('案件はすべて架空。実際は、電力・冷却・予算も合わせて決める',640,684,16,DIM,{a:seg(u,16,16.8)});
  gs_note('図は説明用のイメージ（枚数・個数は絵の都合）',seg(u,1,1.6))},'cool');
cap(.4,4.8,'PCIe カード型は、GPU を拡張カードで差す。');
cap(5,10.8,'ベースボード型は、基板に GPU を載せ、GPU 間もつなぎます。');
cap(11,17.6,'どちらから考えるかは、学習か推論か、規模で変わります。');ev(1.8,'tick');ev(5.6,'tick');ev(7.6,'up');ev(11.6,'tick');ev(14.6,'tick');

// ============================================================ 8. 学習の 1 ステップ：通信が効く工程
const GS_STEP=[{label:'データ読込み',sub:'ストレージ'},{label:'順伝播',sub:'GPU の計算'},{label:'損失の計算',sub:'ずれを見る'},{label:'逆伝播',sub:'勾配を求める'},{label:'勾配の集約',sub:'集団通信'},{label:'重みの更新',sub:'GPU の計算'}];
const GS_T={load:8,comp:30,coll:36,upd:6};   // 1 ステップの各工程の長さ（相対のイメージ。数字は画面に出さない）
const GS_SP=(sl)=>.25+.75*sl;               // GPU 間の道の速さ（相対）。1 で速い
scene(16,'学習の 1 ステップ',TAG,(u,d,t)=>{K.bg('grid',t);
  const A=seg(u,.3,1),cur=seg(u,.6,6.6)*6,ci=Math.min(5,Math.floor(cur)),run=u<6.6;
  const sl=ease(seg(u,8.2,12.6)),sp=GS_SP(sl);
  K.steps(640,130,1160,GS_STEP,cur,{col:BLUE,t,a:A});
  txt('データ並列：各 GPU が、別のデータで学習する',640,206,19,INK,{w:700,a:seg(u,.8,1.6)});
  // GPU 8 枚と、GPU 間の道
  const gx=i=>150+i*140,by=412,coll=run&&ci===4,lit=run&&ci>=1&&ci!==4&&ci!==0;
  for(let i=0;i<GS_N;i++){const a=seg(u,.6+i*.08,1.2+i*.08);
    const cc=(!run)?(sp<1?GOLD:TEAL):coll?GS_HOT:lit?TEAL:BLUE;
    gs_gbox(gx(i),300,100,54,'GPU '+i,cc,a,run&&ci!==4?true:false)}
  const busA=seg(u,1,1.8);line(110,by,1170,by,DIM,4,{a:busA});
  for(let i=0;i<GS_N;i++)line(gx(i),327,gx(i),by,DIM,2.6,{a:busA});
  txt('GPU 間の道（接続とネットワーク）',640,444,17,INK,{w:700,a:busA});
  const traffic=(coll||!run&&u>6.6)?1:0;
  if(traffic){for(let i=0;i<GS_N;i++)K.flowDots([[gx(i),327],[gx(i),by],[640,by]],t+i*.11,GS_HOT,{n:2,speed:.3*(run?1:sp),r:3.4,a:run?1:.9});
    line(110,by,1170,by,GS_HOT,4,{a:.8,glow:GS_HOT,blur:8})}
  if(run){const lab=['ストレージから','GPU が計算','ずれを求める','GPU が計算','GPU 間で大量の通信','GPU が計算'][ci];pill(lab,640,486,ci===4?GS_HOT:TEAL,{size:19,a:seg(u,.7+ci,1+ci)})}
  // 1 ステップの長さ（つまみで道の速さを変える）
  const bA=seg(u,6.8,7.6);
  if(bA>0){
    const C=GS_T.coll/sp,tot=GS_T.load+GS_T.comp+C+GS_T.upd,maxTot=GS_T.load+GS_T.comp+GS_T.coll/GS_SP(0)+GS_T.upd,sc=640/maxTot,bx=560,bY=560;
    K.slider(110,590,380,sl,'GPU 間の道の速さ',{col:GOLD,val:sl<.2?'遅い':sl>.95?'速い':'中',a:bA});
    txt('1 ステップの長さ（イメージ）',bx,bY-34,17,INK,{al:'left',w:700,a:bA});
    rr(bx-3,bY-3,maxTot*sc+6,46,8,{stroke:'rgba(147,160,181,.45)',lw:1.4,dash:[6,6],a:bA});
    let xx=bx;[[GS_T.load,BLUE,'読込'],[GS_T.comp,TEAL,'計算'],[C,GS_HOT,'集約（通信）'],[GS_T.upd,TEAL,'更新']].forEach(s=>{const w=s[0]*sc;
      rr(xx,bY,w-2,40,5,{fill:mix('#0b1f2b',s[1],.5),stroke:s[1],lw:2,a:bA});if(w>64)txt(s[2],xx+w/2,bY+21,16,INK,{w:700,a:bA});xx+=w});
    pill('全 GPU が、ここで待つ',bx+(GS_T.load+GS_T.comp)*sc+C*sc/2,bY+72,GS_HOT,{size:16,a:bA*seg(u,7.6,8.2)})}
  const st=seg(u,6.8,7.4);if(st>0)K.stamp('待ち',1130,470,RED,st,{size:30,fade:seg(u,9.4,10.2)});
  pill('道が速いほど、待ちは短い',640,670,GOLD,{size:19,a:seg(u,13,13.8)});
  gs_note('長さはイメージ（数字は示さない）',seg(u,1,1.6))},'cool');
cap(.4,6.4,'データ並列の学習。1 ステップの流れを追います。');
cap(6.6,10.8,'勾配をそろえる集約で、通信が大量に起きます。');
cap(11,15.6,'道が遅いと、全 GPU が待ちます。だから、道が効きます。');ev(.8,'tick');ev(4.8,'buzz');ev(7,'no');ev(12.6,'ok');

// ============================================================ 9. GPU どうしの道と、外へ出る道
function gs_gp(i){return i<4?[110+i*108,400]:[720+(i-4)*108,400]}
scene(15,'GPU どうしの道と、外へ出る道',TAG,(u,d,t)=>{K.bg('grid',t);
  const A=seg(u,.3,1),pB=seg(u,5,6.4),pX=seg(u,9.4,10.6),swA=[272,250],swB=[882,250],c0=[272,130],c1=[882,130],ssd=[577,130],nic=[577,250];
  const base=(pts,k)=>K.link(pts,DIM,{k:A*(k??1),lw:2.4,a:.7});
  base([[272,160],[272,220]]);base([[882,160],[882,220]]);base([[345,130],[502,130]]);base([[804,130],[652,130]]);
  base([[502,250],[367,250]]);base([[652,250],[787,250]]);
  for(let i=0;i<GS_N;i++){const sw=i<4?swA:swB,g=gs_gp(i);base([[sw[0],280],[sw[0],326],[g[0],326],[g[0],373]])}
  K.node(c0[0],c0[1],170,62,'CPU 0',{col:BLUE,a:A});K.node(c1[0],c1[1],170,62,'CPU 1',{col:BLUE,a:A});K.node(ssd[0],ssd[1],150,62,'SSD',{col:GOLD,a:A});
  K.node(swA[0],swA[1],170,62,'スイッチ A',{col:TEAL,sub:'PCIe',a:A});K.node(swB[0],swB[1],170,62,'スイッチ B',{col:TEAL,sub:'PCIe',a:A});K.node(nic[0],nic[1],150,62,'NIC',{col:GREEN,a:A});
  // 経路の強調（カード型：スイッチ経由／ベースボード型：基板上の接続）
  const g0=gs_gp(0),g1=gs_gp(1),g7=gs_gp(7);
  const mode=u<5?0:u<9.4?1:2;
  const lit=(i)=>(mode===0&&(i===0||i===1))||(mode===1&&(i===0||i===7))||mode===2;
  for(let i=0;i<GS_N;i++){const g=gs_gp(i);gs_gbox(g[0],g[1],96,54,'GPU '+i,mode===1?GOLD:BLUE,A,lit(i))}
  // 1. カード型：g0 → スイッチ A → g1
  const k1=seg(u,1.2,3.4)*(1-seg(u,4.6,5)),P1=[[g0[0],373],[g0[0],326],[swA[0],326],[g1[0],326],[g1[0],373]];
  if(k1>0){path(P1,k1,BLUE,4,{glow:BLUE});if(k1>.98)K.flowDots(P1,t,BLUE,{n:3,speed:.3,r:4})}
  // 2. ベースボード型：基板上の接続
  const by=484;
  if(pB>0){rr(90,by-14,1020,28,8,{fill:'rgba(40,34,12,.9)',stroke:GOLD,lw:2.6,a:pB,glow:GOLD,blur:10});
    for(let i=0;i<GS_N;i++){const g=gs_gp(i);line(g[0],g[1]+27,g[0],by-14,GOLD,2.4,{a:pB})}
    txt('基板上の GPU 間接続（方式は製品ごと）',600,by+30,16,GOLD2,{w:700,a:pB})}
  const k2=seg(u,6.6,8.4)*(1-seg(u,9,9.4)),P2=[[g0[0],g0[1]+27],[g0[0],by],[g7[0],by],[g7[0],g7[1]+27]];
  if(k2>0){path(P2,k2,GOLD,4.4,{glow:GOLD});if(k2>.98)K.flowDots(P2,t,GOLD,{n:3,speed:.3,r:4})}
  // 3. 外へ：NIC から、ほかのサーバーへ
  const PX=[[nic[0],220],[nic[0],190],[1170,190],[1170,246]];
  if(pX>0){K.link([[nic[0],220],[nic[0],190],[1170,190],[1170,232]],GREEN,{k:pX,arrow:1,lw:3.6,dots:4,t});
    K.server(1170,296,{s:.7,a:pX,t});txt('ほかのサーバーへ',1170,350,16,GREEN,{w:700,a:pX});
    pill('計算用ネットワーク',900,190,GREEN,{size:15,a:pX})}
  // 説明の札
  pill('カード型：PCIe スイッチ経由が基本',640,582,BLUE,{size:19,a:seg(u,1.4,2.2)*(1-seg(u,4.8,5.2))});
  pill('ベースボード型：基板上の GPU 間接続',640,582,GOLD,{size:19,a:seg(u,6.4,7.2)*(1-seg(u,9.2,9.6))});
  const ua=seg(u,10.6,11.4);
  pill('共通の規格：UALink（1 レーン '+GS_UAL.lane+'、1 ポッドにアクセラレータ最大 '+GS_FMT(GS_UAL.pod)+' 個）',640,582,GS_PUR,{size:19,a:ua});
  txt('どの会社の呼称でもない、公開の規格',640,622,17,INK,{a:seg(u,12,12.8)});
  gs_note('図は説明用のイメージ（個数・位置は製品で違う）',seg(u,1,1.6))},'cool');
cap(.4,4.8,'カード型は、GPU 間も PCIe スイッチ経由が基本。');
cap(5,9.2,'ベースボード型は、基板上に GPU 間の道を持つ。');
cap(9.4,14.6,'ほかのサーバーへは NIC から。共通の規格も公開されています。');ev(1.6,'tick');ev(6.8,'whoosh');ev(9.8,'ping');ev(10.8,'ok');

// ============================================================ 10. 電源ユニット：冗長
scene(13,'電源ユニット：1 系統が止まっても',TAG,(u,d,t)=>{K.bg('grid',t);
  const A=seg(u,.3,1),fT=7.4,fail=u>=fT?1:0,fk=seg(u,2.4,4),A_ON=fail?0:1;
  const PX=[420,580],YA=230,YB=470,BA=130,BB=570;
  K.node(150,BA,160,60,'A 系',{col:GOLD,sub:'給電系統',a:A,dim:fail?.7:0});K.node(150,BB,160,60,'B 系',{col:GOLD,sub:'給電系統',a:A});
  // 給電の線（母線と、各電源ユニットへの枝）
  const wire=(pts,live,k)=>{path(pts,1,'rgba(147,160,181,.45)',3,{a:A});if(k>0&&live){path(pts,k,GOLD,3.6,{glow:GOLD,a:A});if(k>.98)K.flowDots(pts,t,GOLD,{n:3,speed:.25,r:3.2,a:A})}};
  wire([[230,BA],[PX[0],BA],[PX[0],YA-52]],A_ON,fk);wire([[PX[0],BA],[PX[1],BA],[PX[1],YA-52]],A_ON,fk);
  wire([[230,BB],[PX[0],BB],[PX[0],YB+52]],1,fk);wire([[PX[0],BB],[PX[1],BB],[PX[1],YB+52]],1,fk);
  // 電源ユニット 4 台（台数は絵の都合）
  PX.forEach((px,i)=>{K.psu(px,YA,{s:1,on:A_ON?1:.3,t:A_ON?t:0,a:A});K.psu(px,YB,{s:1,on:1,t,a:A});
    txt('電源 '+(i+1),px,YA+62,16,A_ON?INK:DIM,{w:700,a:A});txt('電源 '+(i+3),px,YB-62,16,INK,{w:700,a:A})});
  // 出力：基板へ
  const O1=[[PX[1]+56,YA],[730,YA],[730,350],[790,350]],O2=[[PX[1]+56,YB],[730,YB],[730,350]];
  const ok=seg(u,3.6,5);
  path(O1,1,'rgba(147,160,181,.45)',3,{a:A});path(O2,1,'rgba(147,160,181,.45)',3,{a:A});
  if(!fail||true){path(O2,ok,GOLD,3.6,{glow:GOLD,a:A});path([[730,350],[790,350]],ok,GOLD,3.6,{glow:GOLD,a:A})}
  if(A_ON)path(O1,ok,GOLD,3.6,{glow:GOLD,a:A});
  if(ok>.98){if(A_ON)K.flowDots(O1,t,GOLD,{n:3,speed:.25,r:3.2});K.flowDots(O2.concat([[790,350]]),t,GOLD,{n:3,speed:.25,r:3.2})}
  gs_board(t,{a:A,labels:false,front:false,hl:ok>.9?undefined:[]},{x:790,y:272,w:420,h:176});
  txt('基板へ：GPU・CPU などに届く',1000,246,18,INK,{w:700,a:seg(u,4.4,5.2)});
  txt('施設から',150,86,18,DIM,{w:700,a:A});
  // 止まる
  const f=seg(u,fT,fT+.7);
  if(f>0){K.cross(PX[0]+10,BA,40,RED,f);pill('A 系が止まる',330,BA-44,RED,{size:16,a:f});K.burst(PX[0]+10,BA,seg(u,fT,fT+.8),RED,{r:44})}
  pill('2 台以上で組にする製品が多い',520,350,GOLD,{size:18,a:seg(u,1.6,2.4)*(1-seg(u,6.8,7.2))});
  pill('残りの電源ユニットで、動き続ける',1000,520,GREEN,{size:19,a:seg(u,fT+1,fT+1.8)});
  pill('稼働したまま取り替えられる製品が多い',1000,576,TEAL,{size:17,a:seg(u,10.4,11.2)});
  gs_note('台数は製品で違う（図は説明用のイメージ）',seg(u,1,1.6))},'cool');
cap(.4,4.6,'電源ユニットは、施設の電力を機器用の電圧に変える。');
cap(4.8,7.2,'2 台以上で冗長にする製品が多い。');
cap(7.6,12.8,'系統を分けてつなぐ使い方も。1 系統が止まっても動き続けます。');ev(2.4,'tick');ev(7.4,'buzz');ev(8.6,'ok');ev(10.6,'tick');

// ============================================================ 11. 熱：空冷の限界と、液冷
scene(15,'熱：風では足りなくなる境目',TAG,(u,d,t)=>{K.bg('room',t,{dim:.45});
  const A=seg(u,.3,1),tL=8.6,liq=ease(seg(u,tL,tL+1)),air=1-liq;
  const load=.12+.88*ease(seg(u,1.4,7)),over=load>.72;
  // 左：熱が逃げる断面
  if(air>0){K.heatSink(70,150,300,380,t,{a:A*air});
    circ(220,477,24+load*52,GS_HOT,{a:load*.22*air*A,glow:GS_HOT,blur:40});
    txt('空冷：ひれに、風を当てる',220,560,19,INK,{w:700,a:A*air})}
  if(liq>0){const R=K.heatSink(70,150,300,380,t,{liquid:true,a:liq});
    txt('液冷：チップの上の板に、液を流す',220,560,19,INK,{w:700,a:liq});
    txt('冷たい液',130,184,16,BLUE,{w:700,a:liq});txt('温まった液',318,R.outY+26,16,RED,{w:700,a:liq})}
  // 右：空冷の限界
  const pa=A*air;
  if(pa>0){
    K.slider(480,196,640,(load-.12)/.88,'ラックの熱負荷（イメージ）',{col:GS_HOT,val:load<.4?'小':load<.7?'中':'大',a:pa});
    txt('必要な風量',480,262,18,INK,{al:'left',w:700,a:pa});
    const bw=640,lim=.72,fillW=bw*load*.95;
    rr(480,282,bw,38,8,{fill:'rgba(8,16,30,.9)',stroke:DIM,lw:2,a:pa});
    rr(480,282,Math.min(fillW,bw*lim),38,8,{fill:mix('#0b1f2b',BLUE,.6),stroke:BLUE,lw:2,a:pa});
    if(fillW>bw*lim)rr(480+bw*lim,282,fillW-bw*lim,38,6,{fill:'rgba(240,117,106,.7)',stroke:RED,lw:2,a:pa,glow:RED,blur:12});
    line(480+bw*lim,270,480+bw*lim,332,GOLD,3,{a:pa,glow:GOLD,blur:8});txt('風量の上限',480+bw*lim,352,16,GOLD,{w:700,a:pa});
    const L=[['通路・ダクト・ラック前面の広さで、風量に上限がある',.72],['ファンの電力が、大きく増える',.78],['騒音も、大きくなる',.86]];
    L.forEach((l,i)=>{const on=load>l[1]*.95,yy=420+i*52,c=on?RED:GREEN;circ(500,yy,11,c,{a:pa,glow:c,blur:12});txt(l[0],526,yy,19,on?INK:DIM,{al:'left',w:700,a:pa})});
    if(over&&seg(u,6.6,7.2)>0)K.stamp('風では足りない',1000,490,RED,seg(u,6.6,7.2),{size:28,fade:seg(u,8,8.5)})}
  // 右：液体のほうが、少ない体積で熱を運べる
  const pl=A*liq;
  if(pl>0){txt('同じ熱を運ぶのに要る体積（イメージ）',480,196,19,INK,{al:'left',w:700,a:pl*seg(u,tL+.6,tL+1.4)});
    [['空気',620,BLUE],['水',3,TEAL]].forEach((b,i)=>{const a=pl*seg(u,tL+1.2+i*1.2,tL+2+i*1.2),yy=262+i*84;txt(b[0],480,yy,19,INK,{al:'left',w:700,a});
      rr(540,yy-18,b[1]*seg(u,tL+1.4+i*1.2,tL+2.6+i*1.2)+4,36,7,{fill:mix('#0b1f2b',b[2],.6),stroke:b[2],lw:2,a})});
    txt('はるかに少ない体積で運べる',566,346,18,TEAL,{al:'left',w:700,a:pl*seg(u,tL+2.6,tL+3.4)});
    txt('水は、空気より比熱も密度も大きい',480,420,19,INK,{al:'left',w:700,a:pl*seg(u,tL+3.4,tL+4.2)});
    pill('空気より多くの熱を運べる液体を使う ＝ 液冷',800,500,TEAL,{size:19,a:pl*seg(u,tL+4,tL+4.8)});
    pill('液冷の可否は、形や台数と一緒に決める',800,560,GOLD,{size:18,a:pl*seg(u,tL+5,tL+5.8)})}
  gs_note('図は説明用のイメージ（大きさは相対）',seg(u,1,1.6))},'cool');
cap(.4,4.4,'ラックの熱が増えると、必要な風量が増えます。');
cap(4.6,8.4,'風量には上限が。ファンの電力と騒音も増えます。');
cap(8.8,14.6,'空気より多くの熱を運べる液体を使う。それが液冷です。');ev(1.8,'tick');ev(5.6,'buzz');ev(6.8,'no');ev(9,'whoosh');

// ============================================================ 12. 1 台から、ラックへ：台数は、いちばん厳しい枠で決まる
scene(15,'ラックに、何台入るか',TAG,(u,d,t)=>{K.bg('grid',t);
  const A=seg(u,.3,1),R=GS_RACK;
  const ts=[2,2.9,3.8,4.7,5.6];let nf=0;ts.forEach(a=>nf+=ease(seg(u,a,a+.4)));nf-=ease(seg(u,7,7.6));
  const n=Math.round(nf),shown=Math.ceil(nf-.05);
  const units=[{u:R.uUsed,kind:'server',label:'使用ずみ '+R.uUsed+'U'}];for(let i=0;i<shown;i++)units.push({u:R.srvU,kind:'gpu',label:i===shown-1?'GPU サーバー '+R.srvU+'U':undefined,col:i===4&&nf>4.05?RED:undefined});
  K.rackElev(60,104,190,560,units,{t,u:R.uAll,labW:150,a:A});
  txt('ラック（'+R.uAll+'U）',155,92,17,INK,{w:700,a:A});
  // 3 つの枠
  const rows=[['電力',n*R.srvKw/R.kw,n*R.srvKw+' kW / '+R.kw+' kW',BLUE,'kw'],['重量',n*R.srvKg/R.kgMax,GS_FMT(n*R.srvKg)+' kg / '+GS_FMT(R.kgMax)+' kg',TEAL,'kg'],['高さ',(R.uUsed+n*R.srvU)/R.uAll,(R.uUsed+n*R.srvU)+'U / '+R.uAll+'U',GOLD,'u']];
  const x0=440,bw=420;
  txt('枠（ラック 1 本ぶん）',x0,118,18,INK,{al:'left',w:700,a:A});
  rows.forEach((r,i)=>{const yy=170+i*120,nfv=[nf*R.srvKw/R.kw,nf*R.srvKg/R.kgMax,(R.uUsed+nf*R.srvU)/R.uAll][i],bad=nfv>1.0001;
    txt(r[0],x0,yy,22,INK,{al:'left',w:800,a:A});txt(r[2],x0+bw,yy,19,bad?RED:INK,{al:'right',w:700,a:A});
    rr(x0,yy+20,bw,34,8,{fill:'rgba(8,16,30,.9)',stroke:DIM,lw:2,a:A});
    rr(x0,yy+20,bw*Math.min(nfv,1),34,8,{fill:mix('#0b1f2b',r[3],.6),stroke:r[3],lw:2,a:A});
    if(bad)rr(x0+bw,yy+20,Math.min(60,bw*(nfv-1)),34,6,{fill:'rgba(240,117,106,.75)',stroke:RED,lw:2,a:A,glow:RED,blur:12});
    line(x0+bw,yy+12,x0+bw,yy+62,GOLD,3,{a:A});
    // 上限の台数
    const c=seg(u,8.4+i*.8,9.2+i*.8);
    const f=[R.kw+' ÷ '+R.srvKw+' ＝ '+(R.kw/R.srvKw),GS_FMT(R.kgMax)+' ÷ '+R.srvKg+' ＝ '+(R.kgMax/R.srvKg).toFixed(1),'('+R.uAll+' − '+R.uUsed+') ÷ '+R.srvU+' ＝ '+(R.uAll-R.uUsed)/R.srvU][i];
    txt(f,x0+bw+62,yy+6,18,INK,{al:'left',w:600,a:c});txt('→ 最大 '+[GS_BY.p,GS_BY.w,GS_BY.h][i]+' 台',x0+bw+62,yy+38,22,[GS_BY.p,GS_BY.w,GS_BY.h][i]===GS_FIT?GOLD:INK,{al:'left',w:800,a:c});
    if([GS_BY.p,GS_BY.w,GS_BY.h][i]===GS_FIT&&c>0)rr(x0-12,yy-24,bw+300,96,12,{stroke:GOLD,lw:2.6,a:c*.9,glow:GOLD,blur:10})});
  const sA=seg(u,5.6,6.2);if(sA>0&&u<7.6)pill('5 台目：重量が上限を超える',640,616,RED,{size:19,a:sA});
  const bk=seg(u,5.7,6.4);if(bk>0&&bk<1)K.burst(780,342,bk,RED,{r:46});
  const f2=seg(u,11.2,12);pill('入る台数 ＝ いちばん小さい枠 ＝ '+GS_FIT+' 台',760,624,GOLD,{size:22,a:f2});
  if(f2>0)K.stamp(GS_FIT+' 台',1110,550,GOLD,seg(u,11.4,12),{size:34,fade:seg(u,14,14.6)});
  pill('冷却も、別の枠',1110,624,TEAL,{size:17,a:seg(u,12.8,13.6)});
  gs_note('説明用の例（すべて架空の値）',seg(u,1,1.6))},'cool');
cap(.4,5.8,'ラックには、電力・重量・高さの枠があります。値は架空の例です。');
cap(6,10.8,'5 台目で、重量の枠を超えます。電力は足りていても。');
cap(11,14.6,'台数は、いちばん厳しい枠で決まります。');ev(2.1,'thud');ev(3,'thud');ev(3.9,'thud');ev(4.8,'thud');ev(5.8,'no');ev(11.6,'big');

// ============================================================ 13. 落とし穴：呼び名と、電力の言葉
scene(14,'落とし穴：呼び名と、電力の言葉',TAG,(u,d,t)=>{K.bg('grid',t);
  const A=seg(u,.3,1);line(640,100,640,640,DIM,2,{dash:[8,8],a:A});
  // 左：GPU 間接続は一般名
  const aL=seg(u,.4,1);pill('GPU 間接続 ＝ 一般名',340,128,GOLD,{size:22,a:aL});
  const M=[['ある方式',BLUE],['別の方式',TEAL],['また別の方式',GREEN]];
  M.forEach((m,i)=>{const a=seg(u,1.4+i*.7,2.2+i*.7),x0=130+i*210;
    K.link([[340,160],[340,196],[x0,196],[x0,236]],m[1],{k:a,arrow:1,a:aL});
    K.node(x0,276,170,64,m[0],{col:m[1],sub:'メーカーごと',a})});
  const kU=seg(u,4.4,5.4);
  K.link([[340,196],[340,236]],GS_PUR,{k:0,a:0});
  rr(150,400,380,132,16,{fill:'rgba(8,16,30,.95)',stroke:GS_PUR,lw:2.6,a:kU,glow:GS_PUR,blur:10});
  txt('UALink',340,438,26,GS_PUR,{w:900,a:kU});txt('共通の規格。どの会社の呼称でもない',340,480,17,INK,{a:kU});txt(GS_UAL.lane+'／レーン、1 ポッド最大 '+GS_FMT(GS_UAL.pod)+' 個',340,508,16,DIM,{a:kU});
  pill('方式の名前を、一般名として使わない',340,586,RED,{size:18,a:seg(u,6,6.8)});
  // 右：電力の値は、言葉がちがう
  const aR=seg(u,.6,1.2);pill('公開された電力の値',960,128,GOLD,{size:22,a:aR});
  const W=[['最大 TDP',BLUE,null],['ピークの TBP',TEAL,[10,6]],['最大 TBP（TDP とは書かれない）',GREEN,[3,5]]];
  W.forEach((w,i)=>{const a=seg(u,6.6+i*.8,7.4+i*.8),yy=210+i*86;
    txt('資料 '+'ABC'[i],700,yy,18,DIM,{al:'left',w:700,a});
    rr(700,yy+18,500,36,8,{fill:mix('#0b1f2b',w[1],.35),stroke:w[1],lw:2.4,dash:w[2]||undefined,a});
    txt(w[0],950,yy+37,18,INK,{w:700,a});
    if(i<2)txt('≠',950,yy+68,22,RED,{w:900,a:a*.9})});
  txt('言葉も、意味や測り方も、違うことがある',960,490,18,INK,{w:700,a:seg(u,9.6,10.4)});
  const st=seg(u,10.6,11.2);if(st>0)K.stamp('比べない',960,566,RED,st,{size:34,fade:seg(u,13,13.6)});
  pill('値の大小で、製品の優劣を決めない',960,624,GOLD,{size:18,a:seg(u,11.6,12.4)})},'tense');
cap(.4,5.6,'GPU 間接続は一般名です。方式は、メーカーごとに違います。');
cap(5.8,9.8,'共通の規格もあります。1 社の呼称ではありません。');
cap(10,13.6,'電力の値は、言葉が違うので比べません。');ev(2,'tick');ev(4.6,'ping');ev(7.8,'tick');ev(10.8,'no');

// ============================================================ 14. まとめ
scene(9,'',TAG,(u,d,t)=>{K.bg('grid',t,{dim:.2});K.recap(u,['GPU が計算し、CPU が準備と指図をする','学習の速さは、GPU 間の道で変わる','電力と熱を増やすのは、1 枚の電力と枚数','台数は、いちばん厳しい枠で決まる'],{col:BLUE,t0:.6,step:1.3})},'bright');
cap(.4,4.6,'計算は GPU、指図は CPU。道が速さを決める。');
cap(4.8,8.6,'電力と熱は、1 枚の電力と枚数で増える。');ev(.8,'tick');ev(2.1,'tick');ev(3.4,'tick');ev(4.7,'ok');

// ============================================================ 15. しめ
scene(14,'',TAG,(u,d,t)=>{endcard(u,t,'計算は GPU。道と電気と熱が、決める。','GPU サーバー：アクセラレータを積んだ 1 台の中');
  pill('しくみの説明です。構成は、製品の仕様書で確かめます',640,480,GOLD,{size:19,a:seg(u,3,3.8)})},'bright');
cap(.8,7.4,'しくみの説明です。構成は、製品のデータシートで確かめます。');
cap(7.8,13.2,'GPU サーバー。アクセラレータを積んだ、1 台の中。');ev(2,'big');ev(7.8,'ping');
