// CPU サーバーの中身 — ソケット、コア、メモリの通り道（サーバーの講義 第6章。NUMA・PCIe の根拠は第7章）
// 筋：架空の 2U・2 ソケットの 1 台を、前から後ろへ。ソケット → チップの中のコア → メモリのチャネル →
//     近いメモリと遠いメモリ → 入出力（PCIe）→ 風の通り道 → TDP・消費電力・定格 → 障害メッセージから FRU を選ぶ。
// 数字は本文にあるものだけ：2 ソケット／2U／ファン 4 つ・電源 2 台（本文の図）、12 チャネル、8〜192 コア、
//     125 W〜500 W、500 W、PCIe 5.0 で最大 96 レーン、5 events in 24 hours（架空の障害メッセージ）。
// 図の中の個数（コアの格子、DIMM の枚数、割当ての割合）は絵の都合：「図は説明用のイメージ」と出す。
const TAG=['CPU SERVER',BLUE];

// ---- 例の基板（架空の 2U・2 ソケット。前＝左、背面＝右）。割合は基板の中 0〜1 ----
const CS_BOX={x:150,y:122,w:980,h:410};
const CS_PARTS=[
 {id:'drv',kind:'hs',x:.012,y:.06,w:.075,h:.88,label:'ドライブ',col:GOLD2},
 {id:'fan',kind:'fan',x:.115,y:.06,w:.065,h:.88,n:4,label:'ファン'},
 {id:'m0a',kind:'dimm',x:.215,y:.05,w:.19,h:.40,n:6,label:'メモリ 0'},
 {id:'cpu0',kind:'cpu',x:.445,y:.05,w:.11,h:.40,label:'CPU 0'},
 {id:'m0b',kind:'dimm',x:.595,y:.05,w:.19,h:.40,n:6},
 {id:'m1a',kind:'dimm',x:.215,y:.55,w:.19,h:.40,n:6,label:'メモリ 1'},
 {id:'cpu1',kind:'cpu',x:.445,y:.55,w:.11,h:.40,label:'CPU 1'},
 {id:'m1b',kind:'dimm',x:.595,y:.55,w:.19,h:.40,n:6},
 {id:'bmc',kind:'bmc',x:.62,y:.47,w:.05,h:.06,label:'BMC'},
 {id:'riser',kind:'slot',x:.81,y:.05,w:.05,h:.40,label:'ライザー'},
 {id:'nic',kind:'nic',x:.875,y:.05,w:.11,h:.40,label:'NIC'},
 {id:'psu1',kind:'psu',x:.81,y:.56,w:.175,h:.17,label:'電源 1'},
 {id:'psu2',kind:'psu',x:.81,y:.78,w:.175,h:.17,label:'電源 2'}];
const CS_CPUMEM=['cpu0','cpu1','m0a','m0b','m1a','m1b'];
const CS_HOT='#F2704A';
function cs_cfg(lab){return{parts:CS_PARTS.map(p=>lab?p:Object.assign({},p,{label:undefined}))}}
function cs_board(t,o,box){box=box||CS_BOX;o=o||{};return K.board(box.x,box.y,box.w,box.h,cs_cfg(o.labels!==false),Object.assign({t,front:true},o))}
function cs_r(id,box){box=box||CS_BOX;const p=CS_PARTS.find(q=>q.id===id);return[box.x+p.x*box.w,box.y+p.y*box.h,p.w*box.w,p.h*box.h]}
function cs_c(id,box){const r=cs_r(id,box);return[r[0]+r[2]/2,r[1]+r[3]/2]}
function cs_note(s,a){txt(s,1240,702,14,DIM,{al:'right',a})}
function cs_row(items,cx,y,cols,as,size){size=size||17;const ws=items.map(s=>tw(s,size,700)+26),gap=16,tot=ws.reduce((p,q)=>p+q,0)+gap*(items.length-1);let px=cx-tot/2;
  items.forEach((s,i)=>{pill(s,px+ws[i]/2,y,Array.isArray(cols)?cols[i]:cols,{size,a:as[i]});px+=ws[i]+gap})}
// チップの中のコアの中心（K.chipDie と同じ割り付け）
function cs_cell(px,py,s,i,cols,rows,io){const Hh=s*.8,x0=px-s/2,y0=py-Hh/2,m=s*.03,ioH=io?Math.max(Hh*.11,26):0,cacheH=Hh*.1,top=Math.ceil(rows/2),
  areaH=Hh-2*m-ioH-(rows>1?cacheH+m:0),ch=areaH/rows,cw=(s-2*m-(io?s*.06*2:0))/cols,cx0=x0+m+(io?s*.06:0),r=Math.floor(i/cols),c=i%cols,yy=y0+m+(r<top?r*ch:r*ch+cacheH+m);
  return[cx0+c*cw+cw/2,yy+ch/2]}
function cs_lp(a,b,f){return[a[0]+(b[0]-a[0])*f,a[1]+(b[1]-a[1])*f]}
function cs_tag(s,px,py,col,a,size){pill(s,px,py,col,{size:size||16,a})}

// ============================================================ 1. 題
scene(6,'',TAG,(u,d,t)=>{K.bg('room',t,{dim:.4});
  cs_board(t,{a:.5,labels:false},{x:300,y:392,w:680,h:285});
  title('CPU サーバーの中身','ソケット、コア、メモリの通り道',seg(u,.4,1.4),{y:250,size:64,k:'計算サーバー',kc:BLUE})},'cool');
cap(.3,5.8,'1 台のサーバーの中を、前から後ろへ。通り道を追います。');ev(.5,'ping');ev(3,'whoosh');

// ============================================================ 2. つかみ
scene(8,'仕事とデータは、どこを通るか',TAG,(u,d,t)=>{K.bg('grid',t);
  K.qa(u,['CPU サーバーの中で、','仕事とデータは、どこを通るのか？'],{col:BLUE,sub:'ソケット、コア、メモリ、入出力。そして、熱と電力'});
  const its=['コアに仕事が配られる','メモリへの近い道と遠い道','風と電力の通り道'];
  cs_row(its,640,590,[BLUE,TEAL,GOLD],its.map((_,i)=>seg(u,4.2+i*.8,4.8+i*.8)),19)},'cool');
cap(.4,3.6,'仕事とデータは、どこを通るのでしょう。');
cap(3.8,7.8,'見るのは、コアとメモリ、入出力、そして風と電力。');ev(1.5,'tick');ev(4.4,'tick');ev(5.3,'tick');ev(6.2,'tick');

// ============================================================ 3. 例の前提（架空の 2U・2 ソケット）
scene(15,'例：架空の 2U・2 ソケット',TAG,(u,d,t)=>{K.bg('grid',t);
  const A=seg(u,.4,1.2);
  txt('この作品で追う例：架空の 2U サーバー（2 ソケット）',640,64,24,INK,{w:800,a:A});
  const ph=u<3.4?-1:u<6.6?0:u<10?1:u<12.6?2:-1;
  const HL=[['drv','fan'],CS_CPUMEM,['riser','nic','psu1','psu2','bmc']];
  cs_board(t,{a:A,hl:ph>=0?HL[ph]:[]});
  // 前から後ろへの帯
  const B=CS_BOX,by=B.y+B.h+22,Z=[['前面',0,.1],['ファン列',.105,.195],['CPU とメモリ',.21,.79],['背面',.8,.99]];
  const zp=[0,0,1,2];
  Z.forEach((z,i)=>{const on=ph<0||(ph===0&&i<2)||(ph===1&&i===2)||(ph===2&&i===3),c=on?GOLD:DIM,x0=B.x+z[1]*B.w,x1=B.x+z[2]*B.w;
    line(x0,by,x1,by,c,4,{a:A*(on?1:.5),glow:on?GOLD:null});txt(z[0],(x0+x1)/2,by+24,17,on?INK:DIM,{w:700,a:A})});
  pill('2U ＝ 高さが 2 ラックユニット',640,616,BLUE,{size:18,a:seg(u,1.2,2)});
  pill('吸気 → ファン → CPU・メモリ → 背面から排気',640,664,GOLD,{size:18,a:seg(u,12.8,13.6)});
  cs_note('図は説明用のイメージ（形・数・位置は製品で違う）',seg(u,1,1.6))},'cool');
cap(.5,5.6,'例は、架空の 2U サーバー。空気は前から入り、後ろへ抜けます。');
cap(5.8,9.8,'真ん中に CPU が 2 つ。両わきがメモリです。');
cap(10.2,14.6,'後ろに、拡張カードと電源が 2 台。');ev(.6,'whoosh');ev(3.6,'tick');ev(6.8,'tick');ev(10.2,'tick');

// ============================================================ 4. ソケット
scene(15,'ソケットと CPU とヒートシンク',TAG,(u,d,t)=>{K.bg('grid',t);
  const S=1.5,OX=280,OY=626,A=seg(u,.3,1),drop=(a,b)=>-(1-ease(seg(u,a,b)))*170,al=a=>seg(u,a,a+.35);
  txt('基板の断面（横から見た模式）',OX+30,128,20,INK,{w:700,a:A});
  x.save();x.translate(OX,OY);x.scale(S,S);
  rr(-170,-26,340,26,5,{fill:'rgba(20,50,50,.95)',stroke:GREEN,lw:2.4,a:A,glow:GREEN,blur:8});
  {const dy=drop(1.6,2.6),a=al(1.6);rr(-115,-72+dy,230,46,6,{fill:'rgba(40,34,14,.95)',stroke:GOLD,lw:2.4,a,glow:GOLD,blur:8});
   rr(-98,-70+dy,196,10,3,{fill:'rgba(8,16,30,.95)',stroke:'rgba(217,184,74,.5)',lw:1.2,a});
   for(let i=0;i<10;i++)circ(-90+i*20,-36+dy,2.2,GOLD2,{a:a*.8})}
  {const dy=drop(3.4,4.4),a=al(3.4);rr(-90,-102+dy,180,34,5,{fill:'rgba(20,34,70,.96)',stroke:BLUE,lw:2.4,a,glow:BLUE,blur:12});
   rr(-64,-96+dy,128,22,3,{stroke:'rgba(127,168,245,.55)',lw:1.2,a});circ(-78,-98+dy,2.6,GOLD,{a})}
  {const dy=drop(5.2,6.4),a=al(5.2);rr(-115,-132+dy,230,30,5,{fill:'rgba(14,44,48,.96)',stroke:TEAL,lw:2.4,a,glow:TEAL,blur:10});
   for(let i=0;i<9;i++)rr(-104+i*26,-214+dy,10,82,3,{fill:'rgba(14,44,48,.96)',stroke:TEAL,lw:1.8,a})}
  x.restore();
  const hh=seg(u,6.6,7.4),M=(lx,ly)=>[OX+lx*S,OY+ly*S];
  if(hh>0)for(let i=0;i<9;i++)K.flowDots([M(-99+i*26,-136),M(-99+i*26,-206)],t+i*.13,CS_HOT,{n:2,speed:.32,r:3.4,a:hh*.9});
  const L=(s_,y,a,col)=>{line(OX+130*S,y,OX+130*S+90,y,col,2,{a:a*.7});txt(s_,OX+130*S+100,y,19,INK,{al:'left',w:700,a})};
  L('ヒートシンク',401,al(5.8),TEAL);L('CPU',498,al(3.8),BLUE);L('ソケット（CPU の受け口）',552,al(2),GOLD);L('マザーボード',606,A,GREEN);
  const c1=seg(u,8.6,9.4),c2=seg(u,9.6,10.4);
  K.zone(800,110,210,200,'1 ソケット',TEAL,{a:c1,fill:'rgba(92,195,199,.05)'});K.cpuChip(905,205,{s:1.1,a:c1});txt('CPU 0',905,262,16,INK,{w:700,a:c1});
  K.zone(1030,110,210,200,'2 ソケット',BLUE,{a:c2,fill:'rgba(127,168,245,.05)'});
  K.cpuChip(1082,205,{s:.8,a:c2});K.cpuChip(1188,205,{s:.8,a:c2});line(1114,205,1156,205,GOLD,3,{a:c2,dash:[5,5]});
  txt('CPU 0',1082,262,16,INK,{w:700,a:c2});txt('CPU 1',1188,262,16,INK,{w:700,a:c2});
  pill('「2S」＝ 2 ソケットの構成まで',1020,368,GOLD,{size:18,a:seg(u,11,11.8)});
  pill('1 ソケットの製品には、CPU 1 と周りの部品がない',1020,420,TEAL,{size:17,a:seg(u,12.6,13.4)});
  cs_note('図は説明用のイメージ',seg(u,1,1.6))},'cool');
cap(.4,6.6,'CPU を載せる受け口がソケット。上にはヒートシンクが付きます。');
cap(7,12.4,'1 つ載せる構成が 1 ソケット、2 つが 2 ソケット。');
cap(12.8,14.8,'数は、製品で決まります。');ev(2.5,'thud');ev(4.3,'thud');ev(6.2,'thud');ev(9.2,'tick');ev(10.2,'tick');

// ============================================================ 5. チップの中：コア
const CS_ASG=[[5,.95],[0,.7],[10,.85],[3,.6],[6,.9],[12,.5],[9,.75],[1,.95],[14,.65],[7,.8]]; // [コア番号, 仕事の重さ]
const CS_DIE={px:490,py:365,s:500};
scene(16,'チップの中：コアに仕事が配られる',TAG,(u,d,t)=>{K.bg('grid',t);
  const c0=cs_c('cpu0'),kz=seg(u,.6,2.6),sw=seg(u,2.2,3.2);
  K.camTo(kz,[640,360,1],[c0[0],c0[1]+40,3.2],()=>{cs_board(t,{a:(1-sw)*seg(u,0,.4),hl:['cpu0']})});
  const dd=CS_DIE,a=sw;
  // 仕事の列（左）と、コアの明るさ
  const T0=3.8,STEP=.62,FLY=1.0,arr=i=>T0+i*STEP+FLY;
  const ld=new Array(16).fill(0);CS_ASG.forEach(([ci,w],i)=>{ld[ci]=w*ease(seg(u,arr(i),arr(i)+.7))*(.9+.1*Math.sin(t*3+ci))});
  K.chipDie(dd.px,dd.py,dd.s,{cores:[4,4],load:ld,io:true,cache:'共有の部分（イメージ）',label:'CPU 0 のなか',sub:'（コアの数は図のイメージ）',a});
  if(a>.5){
    txt('メモリへ',dd.px-dd.s/2-62,dd.py,17,DIM,{w:700,a});txt('メモリへ',dd.px+dd.s/2+62,dd.py,17,DIM,{w:700,a});
    arrow(dd.px-dd.s/2-14,dd.py+24,dd.px-dd.s/2-60,dd.py+24,DIM,{a});arrow(dd.px+dd.s/2+14,dd.py+24,dd.px+dd.s/2+60,dd.py+24,DIM,{a});
    txt('仕事の列',84,158,17,GOLD,{w:700,a:seg(u,3.2,3.8)})}
  // 仕事の粒
  CS_ASG.forEach(([ci,w],i)=>{const t0=T0+i*STEP,tgt=cs_cell(dd.px,dd.py,dd.s,ci,4,4,true),st=[84,200+i*31],f=ease(seg(u,t0,t0+FLY));
    if(u<t0+FLY+.05){const p=cs_lp(st,tgt,f);rr(p[0]-34,p[1]-11,68,22,8,{fill:'rgba(8,16,30,.95)',stroke:GOLD,lw:2,a:seg(u,3.2,3.8),glow:f>0?GOLD:null,blur:10});txt('仕事',p[0],p[1]+1,15,GOLD2,{w:700,a:seg(u,3.2,3.8)})}});
  const bz=seg(u,arr(9)+.1,arr(9)+.8);if(bz>0&&bz<1)K.burst(dd.px,dd.py,bz,GOLD,{r:90});
  // 右の説明
  const R=[['コア ＝ 命令を実行する計算の単位','',BLUE,seg(u,3.6,4.4)],['配られたコアが明るくなる','',GOLD,seg(u,8,8.8)],['コア数は製品で違う','ある製品のシリーズ：1 CPU あたり 8〜192 コア',TEAL,seg(u,11.4,12.2)]];
  R.forEach((r,i)=>{const y=215+i*110;rr(850,y-34,380,80,12,{fill:'rgba(8,16,30,.88)',stroke:r[2],lw:2.2,a:r[3]});rr(850,y-34,6,80,3,{fill:r[2],a:r[3]});
    if(r[1]){K.fit(r[0],1045,y-8,340,20,INK,{w:700,a:r[3]});K.fit(r[1],1045,y+22,340,16,DIM,{w:600,a:r[3]})}else K.fit(r[0],1045,y+6,340,19,INK,{w:700,a:r[3]})});
  cs_note('図は説明用のイメージ（格子の数は実際の数ではない）',seg(u,3,3.6))},'cool');
cap(.4,4.8,'CPU のなかをのぞきます。計算をするのは、コアです。');
cap(5,10.6,'仕事が配られたコアが明るくなります。空いているコアもあります。');
cap(11,15.6,'コアの数は、製品で違います。');ev(1,'whoosh');ev(3.4,'ping');ev(5,'tick');ev(7.4,'tick');ev(10,'ok');

// ============================================================ 6. メモリのチャネル
const CS_B6={x:90,y:112,w:1100,h:270};
const CS_P6=[{id:'L',kind:'dimm',x:.04,y:.07,w:.34,h:.86,n:6},{id:'C',kind:'cpu',x:.45,y:.07,w:.10,h:.86,label:'CPU 0'},{id:'R',kind:'dimm',x:.62,y:.07,w:.34,h:.86,n:6}];
scene(16,'メモリのチャネル：通り道の数',TAG,(u,d,t)=>{K.bg('grid',t);
  const A=seg(u,.3,1);
  const bd=K.board(CS_B6.x,CS_B6.y,CS_B6.w,CS_B6.h,{parts:CS_P6},{t,a:A});
  const [rL,rC,rR]=bd.rects;
  const nc=2+ease(seg(u,4.6,10.8))*10,order=[];for(let k=0;k<12;k++)order.push([k%2?'R':'L',Math.floor(k/2)]);
  let sum=0;
  order.forEach(([sd,i],k)=>{const rb=sd==='L'?rL:rR,yc=rb[1]+rb[3]-(i+.5)*rb[3]/6,pop=clamp(nc-k),x0=sd==='L'?rb[0]+rb[2]-8:rC[0]+rC[2]-4,x1=sd==='L'?rC[0]+4:rb[0]+8;
    sum+=pop;
    if(pop<1){const sh=rb[3]/6;rr(rb[0]+2,yc-sh/2+2,rb[2]-4,sh-4,4,{fill:'rgba(11,31,43,.96)',stroke:'rgba(147,160,181,.5)',lw:1.4,dash:[5,5],a:A*(1-pop)});txt('空き',rb[0]+rb[2]/2,yc,14,DIM,{a:A*(1-pop)})}
    const pts=[[sd==='L'?x0:x1,yc],[sd==='L'?x1:x0,yc]],ln=pop>0?TEAL:'rgba(147,160,181,.35)';
    line(pts[0][0],yc,pts[1][0],yc,ln,2+2*pop,{a:A*(.35+.65*pop),glow:pop>.5?TEAL:null,blur:8});
    if(pop>.99&&A>.9)K.flowDots(pts,t+k*.11,k%2?GOLD:TEAL,{n:2,speed:.7,r:4.6,rev:i%2===1,a:1})});
  cs_tag('メモリ（DIMM）',rL[0]+rL[2]/2,rL[1]-14,TEAL,A,16);cs_tag('メモリ（DIMM）',rR[0]+rR[2]/2,rR[1]-14,TEAL,A,16);
  const cl=seg(u,1.4,2.2)*(1-seg(u,4.4,5));K.callout(rL[0]+rL[2]+30,rL[1]+rL[3]-rL[3]/12,rL[0]+rL[2]-130,rL[1]+rL[3]+34,'チャネル ＝ 独立した通り道',GOLD,{a:cl,size:17});
  const sa=seg(u,3.4,4.2);
  K.slider(90,478,520,(nc-1)/11,'メモリを載せたチャネルの数',{val:Math.floor(nc+1e-6)+' / 12',col:GOLD,a:sa});
  txt('ある世代の CPU は 12 チャネル',350,528,16,DIM,{w:600,a:sa});
  rr(700,462,480,34,8,{fill:'rgba(8,16,30,.9)',stroke:DIM,lw:2,a:sa});rr(704,466,472*sum/12,26,5,{fill:TEAL,a:sa*.9,glow:TEAL,blur:10});
  for(let i=1;i<12;i++)line(704+472*i/12,466,704+472*i/12,492,'rgba(8,16,30,.8)',2,{a:sa});
  txt('同時に運べるデータの量（相対）',940,442,17,INK,{w:700,a:sa});
  pill('おおまかに ＝ チャネルの数 × 1 チャネルの速度',640,590,BLUE,{size:18,a:seg(u,7,7.8)});
  pill('使い切らないと、帯域が下がることがある。載せ方は構成表に従う',640,640,GOLD,{size:19,a:seg(u,11.8,12.6)});
  cs_note('図は説明用のイメージ（DIMM の枚数は絵の都合）',seg(u,1,1.6))},'cool');
cap(.5,5.4,'CPU とメモリは、チャネルという通り道でつながります。');
cap(5.8,11.2,'メモリを載せたチャネルが多いほど、同時に運べるデータが増えます。');
cap(11.4,15.6,'DIMM を少なく載せると、帯域が下がることがあります。');ev(1.6,'tick');ev(5,'up');ev(8,'up');ev(10.8,'ok');

// ============================================================ 7. NUMA：近いメモリと遠いメモリ
const CS_N={y:290,c0:470,c1:810,m0:170,m1:1110};
scene(15,'NUMA：近いメモリと遠いメモリ',TAG,(u,d,t)=>{K.bg('grid',t);
  const N=CS_N,y=N.y,A=seg(u,.3,1);
  const near=[[N.c0,y],[N.m0+84,y]],far=[[N.c0,y],[N.c1,y],[N.m1-84,y]];
  line(N.m0+82,y,N.c0-60,y,TEAL,4,{a:A*.9,glow:TEAL});line(N.m1-82,y,N.c1+60,y,TEAL,4,{a:A*.9,glow:TEAL});
  line(N.c0+60,y,N.c1-60,y,GOLD,4,{a:A*.9,glow:GOLD,dash:[10,7]});
  K.dimm(N.m0,y,{s:1.5,a:A});K.dimm(N.m1,y,{s:1.5,a:A});
  txt('メモリ 0',N.m0,y+48,19,INK,{w:700,a:A});txt('CPU 0 に直結',N.m0,y+72,15,DIM,{a:A});
  txt('メモリ 1',N.m1,y+48,19,INK,{w:700,a:A});txt('CPU 1 に直結',N.m1,y+72,15,DIM,{a:A});
  txt('メモリチャネル',(N.m0+N.c0)/2+12,y-30,16,TEAL,{w:700,a:A});txt('メモリチャネル',(N.m1+N.c1)/2-12,y-30,16,TEAL,{w:700,a:A});
  txt('ソケット間リンク',(N.c0+N.c1)/2,y-30,16,GOLD,{w:700,a:A});
  K.cpuChip(N.c0,y,{s:1.25,a:A,hot:.25});K.cpuChip(N.c1,y,{s:1.25,a:A,hot:.25});
  txt('CPU 0',N.c0,y+66,19,INK,{w:700,a:A});txt('ソケット 0',N.c0,y+90,15,DIM,{a:A});
  txt('CPU 1',N.c1,y+66,19,INK,{w:700,a:A});txt('ソケット 1',N.c1,y+90,15,DIM,{a:A});
  pill('コアが、読み書きを頼む',N.c0,y-100,GOLD,{size:16,a:seg(u,2,2.8)*(1-seg(u,6.6,7.2))});
  // 要求の往復（同じ速さで）
  const SP=230,T0=3.6,RTn=2*300/SP,RTf=2*640/SP;
  const fn=clamp((u-T0)/RTn),ff=clamp((u-T0)/RTf);
  const tri=f=>f<.5?f*2:2-f*2;
  const dot=(pts,f,col)=>{if(f<=0||f>=1)return;const p=along(pts,tri(f)),c=f<.5?GOLD2:col;circ(p[0],p[1],9,c,{glow:c,blur:20});circ(p[0],p[1],4,'#fff')};
  dot(near,fn,GREEN);dot(far,ff,RED);
  if(fn>=1)pill('届いた',N.m0+60,y-70,GREEN,{size:17,a:seg(u,T0+RTn,T0+RTn+.4)});
  if(ff>=1)pill('届いた',N.m1-60,y-70,RED,{size:17,a:seg(u,T0+RTf,T0+RTf+.4)});
  const bz=seg(u,T0+RTn,T0+RTn+.7);if(bz>0&&bz<1)K.burst(N.m0+30,y,bz,GREEN,{r:50});
  const bx=330,bw=.55;
  txt('CPU 0 が頼んでから、答えが返るまで（イメージ）',bx,430,18,INK,{al:'left',w:700,a:seg(u,3,3.8)});
  const rows=[['近いメモリ 0',480,fn*600*bw,GREEN],['遠いメモリ 1',545,ff*1280*bw,RED]];
  rows.forEach(r=>{txt(r[0],bx-16,r[1]+14,18,r[3],{al:'right',w:700,a:seg(u,3,3.8)});rr(bx,r[1],740,28,7,{fill:'rgba(8,16,30,.9)',stroke:'rgba(147,160,181,.5)',lw:1.5,a:seg(u,3,3.8)});
    if(r[2]>1)rr(bx+3,r[1]+3,r[2],22,5,{fill:r[3],a:.9,glow:r[3],blur:8})});
  pill('遠いメモリは、リンクを通る分、待ちが長くなりやすい',640,622,GOLD,{size:19,a:seg(u,10.4,11.2)});
  cs_note('長さはイメージ（数字は示さない）',seg(u,1,1.6))},'cool');
cap(.3,4.8,'2 ソケットでは、各 CPU に直結したメモリがある。');
cap(5,9.6,'相手の CPU のメモリは、ソケット間リンクを通ります。');
cap(9.8,14.6,'そのため、メモリに「近い」と「遠い」ができます。');ev(1,'tick');ev(3.6,'whoosh');ev(5.4,'ok');ev(10.4,'no');

// ============================================================ 8. 入出力：PCIe
const CS_S={c0:[480,215],c1:[480,415],m0:[170,215],m1:[170,415],ri:[800,415],nic:[1060,415],ssd:[800,530]};
// 入出力まわりの図。o.under：線の上・機器の下に描く関数
function cs_sch(u,t,o){o=o||{};const S=CS_S,A=o.a??1,pa=o.pcie??1;
  [S.c0,S.c1].forEach(c=>{line(240,c[1],425,c[1],TEAL,3.5,{a:A*.85,glow:TEAL,blur:8});txt('メモリチャネル',332,c[1]-28,15,TEAL,{w:700,a:A})});
  line(480,273,480,357,GOLD,3.5,{a:A*.9,glow:GOLD,blur:8,dash:[9,6]});txt('ソケット間リンク',500,315,15,GOLD,{al:'left',w:700,a:A});
  const pc=[[[538,415],[720,415]],[[880,415],[980,415]],[[540,435],[610,435],[610,530],[728,530]]];
  pc.forEach(p=>path(p,pa,BLUE,4,{a:A,glow:BLUE}));
  txt('PCIe',630,392,16,BLUE,{w:700,a:A*pa});txt('PCIe',930,392,16,BLUE,{w:700,a:A*pa});txt('PCIe（NVMe）',640,496,16,BLUE,{al:'left',w:700,a:A*pa});
  if(o.under)o.under();
  K.cpuChip(S.c0[0],S.c0[1],{s:1.1,a:A,hot:o.hot0??.2});K.cpuChip(S.c1[0],S.c1[1],{s:1.1,a:A,hot:o.hot1??.2});
  txt('CPU 0',545,200,19,INK,{al:'left',w:700,a:A});txt('ソケット 0',545,224,15,DIM,{al:'left',a:A});
  txt('CPU 1',480,485,19,INK,{w:700,a:A});txt('ソケット 1',480,509,15,DIM,{a:A});
  K.dimm(S.m0[0],S.m0[1],{s:1.3,a:A});K.dimm(S.m1[0],S.m1[1],{s:1.3,a:A});
  txt('メモリ',170,258,17,INK,{w:700,a:A});txt('CPU 0 に直結',170,280,14,DIM,{a:A});txt('メモリ',170,458,17,INK,{w:700,a:A});txt('CPU 1 に直結',170,480,14,DIM,{a:A});
  K.node(S.ri[0],S.ri[1],160,64,'ライザー',{col:BLUE,sub:'拡張スロット',a:A*pa});K.node(S.nic[0],S.nic[1],160,64,'NIC',{col:TEAL,sub:'ネットワーク',a:A*pa});
  K.nvme(S.ssd[0],S.ssd[1],{s:1.3,a:A*pa});txt('NVMe SSD',S.ssd[0],S.ssd[1]+42,17,INK,{w:700,a:A*pa})}
scene(15,'入出力：PCIe の線は、CPU から出る',TAG,(u,d,t)=>{K.bg('grid',t);
  const A=seg(u,.3,1),pa=ease(seg(u,1.6,3.4)),f=seg(u,3.6,4.2);
  txt('架空の 2U：CPU 1 に、NIC と SSD がつながる例',640,64,22,INK,{w:800,a:A});
  cs_sch(u,t,{a:A,pcie:pa,under:()=>{if(f>0){K.flowDots([[1060,415],[800,415],[540,415]],t,TEAL,{n:4,speed:.3,r:4.6,a:f});K.flowDots([[540,415],[800,415],[1060,415]],t+.5,GOLD,{n:3,speed:.25,r:4.2,a:f*.8});
    K.flowDots([[800,530],[610,530],[610,435],[540,435]],t,GOLD,{n:3,speed:.3,r:4.6,a:f})}}});
  const la=seg(u,6.6,7.4),bk=seg(u,7.4,9.6);
  txt('CPU が出せる PCIe のレーンには、上限がある',955,128,18,INK,{w:700,a:la});
  const seg4=[['NIC',.2,TEAL],['SSD',.2,GOLD],['拡張カード',.32,BLUE],['空き',.28,DIM]];let xx=700;
  seg4.forEach(([nm,w,c],i)=>{const ww=510*w,rk=clamp(bk*4-i);rr(xx,160,ww-3,34,6,{fill:'rgba(8,16,30,.9)',stroke:c,lw:2,a:la});if(rk>0)rr(xx+2,162,(ww-7)*rk,30,5,{fill:c,a:.75*la});
    txt(nm,xx+ww/2,218,16,c===DIM?DIM:INK,{w:700,a:la});xx+=ww});
  pill('ある製品の仕様：PCIe 5.0 で最大 96 レーン',955,264,GOLD,{size:17,a:seg(u,9.8,10.6)});
  pill('機器は、いずれかの CPU につながる',640,640,BLUE,{size:19,a:seg(u,11.2,12)});
  cs_note('レーンの割当ての割合は、図のイメージ',seg(u,6.6,7.2))},'cool');
cap(.4,5.6,'NIC や SSD は、PCIe の線で CPU とつながる。');
cap(6,11,'CPU が出せるレーンの数には、上限があります。');
cap(11.2,14.8,'機器は、どちらかの CPU につながります。');ev(1.8,'whoosh');ev(3.8,'tick');ev(7,'tick');ev(9.8,'tick');

// ============================================================ 9. 実務者の見方：機器と同じソケットへ寄せる
scene(16,'仕事は、機器と同じソケットへ',TAG,(u,d,t)=>{K.bg('grid',t);
  const A=seg(u,.3,1),mv=ease(seg(u,7.4,9)),on1=u>=8.2;
  txt('NIC の仕事をするアプリを、どのソケットに置くか',640,64,22,INK,{w:800,a:A});
  const RA=[[1060,415],[800,415],[480,415],[480,215],[240,215]],RB=[[1060,415],[800,415],[480,415],[240,415]];
  const pa=1-seg(u,7.4,8.2),pb=seg(u,8.6,9.4);
  cs_sch(u,t,{a:A,hot0:on1?.1:.55,hot1:on1?.55:.1,under:()=>{
    if(pa>0){path(RA,1,RED,5,{a:pa*.9,glow:RED});K.flowDots(RA,t,'#fff',{n:5,speed:.3,r:4.2,a:pa})}
    if(pb>0){path(RB,1,GREEN,5,{a:pb*.9,glow:GREEN});K.flowDots(RB,t,'#fff',{n:5,speed:.5,r:4.2,a:pb})}}});
  pill('届いたデータ',1060,360,GOLD,{size:16,a:seg(u,1.6,2.2)});
  const ap=[[480,127],[640,127],[640,560],[480,560]],pp=along(ap,mv);
  rr(pp[0]-92,pp[1]-24,184,48,12,{fill:'rgba(8,16,30,.95)',stroke:GOLD,lw:2.6,glow:GOLD,blur:12,a:seg(u,1.2,2)});txt('アプリ（コア）',pp[0],pp[1]+1,17,GOLD2,{w:800,a:seg(u,1.2,2)});
  const dp=cs_lp([170,153],[170,353],ease(seg(u,8,9.2)));pill('アプリのデータ',dp[0],dp[1],GOLD,{size:15,a:seg(u,1.6,2.2)});
  const sa=seg(u,3.6,4.2)*(1-seg(u,7.2,7.8)),sb=seg(u,9.6,10.2);
  pill('ソケット間リンクを通る（遠い）',770,315,RED,{size:17,a:sa});
  pill('リンクを使わない（近い）',770,315,GREEN,{size:17,a:sb});
  pill('性能が出ないとき、遠い経路を通っていないか疑う',640,646,GOLD,{size:19,a:seg(u,12.4,13.2)});
  cs_note('説明用の例',seg(u,1,1.6))},'tense');
cap(.4,5.6,'NIC は CPU 1 につながる。アプリは CPU 0 にいる。');
cap(6,10.4,'データは、リンクを渡って遠いメモリへ。待ちが増えます。');
cap(10.8,15.6,'アプリを CPU 1 側へ寄せれば、遠い経路を避けられます。');ev(1.8,'ping');ev(3.8,'no');ev(8.2,'whoosh');ev(9.6,'ok');

// ============================================================ 10. 風の通り道
function cs_mix(a,b,f){const p=q=>[1,3,5].map(i=>parseInt(q.slice(i,i+2),16)),A=p(a),B=p(b);return 'rgb('+A.map((v,i)=>Math.round(v+(B[i]-v)*clamp(f))).join(',')+')'}
function cs_air(t,box,leak,heat){ // 風の筋。前（左）から後ろ（右）へ。leak＝わきへ逃げる割合
  const B=box,N=60;
  for(let i=0;i<N;i++){const row=i%2,lane=rnd(i*3.1),by=rnd(i*5.3)<leak*.9,ph=(t*.3+rnd(i*7.7))%1;
    const xx=B.x+B.w*(.02+.96*ph),yRow=B.y+B.h*(row?.57+lane*.36:.07+lane*.36),yGap=B.y+B.h*(.47+rnd(i)*.06);
    const sh=by?seg(ph,.16,.34):0,yy=yRow+(yGap-yRow)*sh;
    const hf=clamp(heat*1.15)*seg(ph,.2,.62),c=by?'#9CC4FF':(hf<.5?cs_mix('#7FA8F5','#D9B84A',hf*2):cs_mix('#D9B84A','#F0756A',hf*2-1));
    const a=Math.min(1,ph*8)*(1-seg(ph,.94,1)),L=by?24:20;
    x.save();x.globalAlpha*=a;x.lineCap='round';x.strokeStyle=c;x.lineWidth=3.6;x.shadowColor=c;x.shadowBlur=10;x.beginPath();x.moveTo(xx-L,yy);x.lineTo(xx,yy);x.stroke();x.restore()}}
scene(16,'風の通り道：エアシュラウド',TAG,(u,d,t)=>{K.bg('grid',t);
  const BX={x:130,y:130,w:880,h:368},A=seg(u,.3,1);
  const out=ease(seg(u,6.6,8)),back=ease(seg(u,13,14)),sh=out*(1-back);
  const leak=sh*ease(seg(u,7.6,9.6)),hk=ease(seg(u,8.6,12.6))*(1-.75*back),hv=.42+.53*hk,hm=.3+.3*hk;
  const hp=CS_PARTS.reduce((o,p)=>{o[p.id]=.1;return o},{});
  Object.assign(hp,{cpu0:hv,cpu1:hv,m0a:hm,m0b:hm,m1a:hm,m1b:hm,fan:.08,drv:.08});
  cs_board(t,{a:A,heat:hp},BX);
  const r0=[BX.x+.205*BX.w,BX.y+.03*BX.h,.59*BX.w,.44*BX.h],r1=[BX.x+.205*BX.w,BX.y+.53*BX.h,.59*BX.w,.44*BX.h];
  const so=out*(1-back),sa=A*(1-.75*so),dy=-so*60;
  [r0,r1].forEach(r=>{rr(r[0],r[1]+dy,r[2],r[3],10,{fill:'rgba(95,140,255,.10)',stroke:BLUE,lw:2.6,a:sa,glow:BLUE,blur:10});
    for(let i=0;i<9;i++)line(r[0]+30+i*60,r[1]+dy+8,r[0]+60+i*60,r[1]+dy+r[3]-8,BLUE,1.2,{a:sa*.25})});
  if(A>.8)cs_air(t,BX,leak,hv);
  pill('エアシュラウド',BX.x+.5*BX.w,BX.y+.5*BX.h,BLUE,{size:17,a:A*(1-so)*seg(u,1.4,2.2)});
  if(so>.3)pill('外したまま',BX.x+.5*BX.w,BX.y+.5*BX.h,RED,{size:18,a:seg(u,7.4,8)*(1-back)});
  const sz=seg(u,8.8,9.4);if(sz>0&&sz<1)K.burst(BX.x+.5*BX.w,BX.y+.5*BX.h,sz,RED,{r:70});
  K.thermo(1150,150,300,hv,{a:seg(u,1,1.8),label:'CPU の温度',val:hv>.7?'高い':'ふつう'});
  pill('保守のあとは、元の位置へ戻す',640,590,GOLD,{size:19,a:seg(u,13.2,14.2)});
  pill('空気が、CPU とメモリの間を通る',640,590,BLUE,{size:19,a:seg(u,2.4,3.2)*(1-seg(u,6.2,6.8))});
  pill('空気が、わきへ逃げる',640,590,RED,{size:19,a:seg(u,9.4,10.2)*(1-seg(u,12.6,13.2))});
  cs_note('図は説明用のイメージ',seg(u,1,1.6))},'cool');
cap(.5,5.8,'エアシュラウドは、風を CPU とメモリへ導くカバーです。');
cap(6.2,11,'外したまま動かすと、空気が通らず、温度が上がることがあります。');
cap(11.4,15.6,'小さな部品でも、冷却に効きます。保守のあとは戻します。');ev(1.6,'tick');ev(7,'up');ev(9.2,'alarm');ev(13.4,'ok');

// ============================================================ 11. 消費電力・TDP・定格
function cs_pw(x_){const s=(a,b)=>{const q=clamp((x_-a)/(b-a));return q*q*(3-2*q)};
  return .22+.56*s(1.2,2.4)+.30*s(5.4,5.9)-.28*s(6.8,7.6)-.52*s(8.4,9.4)+.035*Math.sin(x_*7)*s(2,3)*(1-s(8.4,9.4))}
const CS_RATED=1.28;
scene(16,'消費電力・TDP・定格',TAG,(u,d,t)=>{K.bg('paper',t);
  const A=seg(u,.3,1);
  const P=K.plot(50,120,700,420,{xr:[0,10],yr:[0,1.45],xt:[],yt:[],xl:'時間',yl:'電力（相対）',a:A});
  let xa=0,xb=0;for(let i=0;i<=1000;i++){const v=i/100;if(cs_pw(v)>1){if(!xa)xa=v;xb=v}}
  const xv=10*seg(u,1.4,11.4);
  const ba=seg(xv,xb,xb+.1);K.band(P,{x:[xa,xb],col:GOLD,fillA:.12,a:ba*A});
  K.hline(P,1,{label:'TDP',col:TEAL,k:seg(u,2.2,3.2),a:A});
  K.hline(P,CS_RATED,{label:'定格',col:RED,k:seg(u,3.2,4.2),a:A});
  K.fn(P,cs_pw,{k:xv/10,col:GOLD,lw:4});
  if(xv>0.05)K.dot(P,xv,cs_pw(xv),{col:GOLD,pulse:t,r:7});
  txt('一時的に超える',P.X(xa)-12,P.Y(1.14),16,GOLD,{al:'right',w:700,a:ba*A});
  const st=xv<2.4?'軽い負荷':xv<5.4?'負荷が上がる':xv<7.4?'ターボなどで、一時的に TDP を超える':xv<9.4?'負荷が下がる':'軽い負荷：TDP を下回る';
  if(xv>.05)pill('消費電力 ＝ 実際に使っている電力：'+st,400,584,GOLD,{size:18,a:A});
  // 右：言葉の整理 → 足し算の落とし穴
  const ca=1-seg(u,10.6,11.2),pa=seg(u,11.2,12),L=170,x0=800;
  [['消費電力：実際に使っている電力',GOLD,seg(u,1.2,1.8)],['TDP：熱設計の目安',TEAL,seg(u,2.4,3)],['定格：機器に表示された上限',RED,seg(u,3.4,4)]].forEach(([s_,c,a],i)=>{
    const y=190+i*100;rr(800,y-32,430,70,12,{fill:'rgba(8,16,30,.88)',stroke:c,lw:2.2,a:a*ca});rr(800,y-32,6,70,3,{fill:c,a:a*ca});K.fit(s_,1020,y+3,380,20,INK,{w:700,a:a*ca})});
  txt('サーバーの電力を見積るとき',1010,150,19,INK,{w:700,a:pa});
  txt('TDP を、CPU の数だけ足すと…',x0,206,17,TEAL,{al:'left',w:700,a:pa});
  [0,1].forEach(i=>{rr(x0+i*L,224,L-4,38,6,{fill:'rgba(92,195,199,.35)',stroke:TEAL,lw:2,a:pa});txt('CPU '+i+' の TDP',x0+i*L+L/2-2,244,15,INK,{w:700,a:pa})});
  txt('実際の消費電力は、負荷しだい',x0,324,17,GOLD,{al:'left',w:700,a:pa});
  rr(x0,342,L*1.52,38,6,{fill:'rgba(217,184,74,.35)',stroke:GOLD,lw:2,a:pa});txt('ある負荷のとき',x0+L*.76,362,15,INK,{w:700,a:pa});
  K.stamp('ずれる',x0+2*L-30,452,RED,seg(u,12.4,13),{size:30});
  pill('電力の設計は、機器全体の定格と、負荷の見込みで',1010,540,GOLD,{size:16,a:seg(u,13.6,14.4)});
  cs_note('曲線と線の高さはイメージ（数字は示さない）',seg(u,1,1.6))},'cool');
cap(.4,3.4,'消費電力は、実際に使っている電力。');
cap(3.5,7.2,'TDP は熱設計の目安。軽い負荷では下回る。');
cap(7.4,10.8,'ターボなどで、一時的に超えることもあります。');
cap(11,15.6,'TDP を足しても、実際の電力にはなりません。');ev(2.4,'tick');ev(3.4,'tick');ev(7.2,'up');ev(12.6,'no');

// ============================================================ 12. 公開仕様の表の読み方（同じ「500 W」でも、数える範囲がちがう）
scene(14,'同じ「電力」でも、意味が違う',TAG,(u,d,t)=>{K.bg('grid',t);
  const A=seg(u,.3,1),X0=380,SC=1.2;                      // 500 W ＝ 600 px
  txt('CPU の公開仕様にある「電力の値」を、並べてみると',640,66,24,INK,{w:800,a:A});
  const rows=[['資料 A','「既定の TDP が 125 W〜500 W」',TEAL],['資料 B','「TDP 500 W」（最大の理論上の負荷のときの消費電力）',BLUE],['資料 C','「CPU とメモリで 500 W」',GOLD]];
  rows.forEach(([tg,wd,c],i)=>{const y=190+i*150,a=seg(u,1+i*3,1.8+i*3),bk=ease(seg(u,1.6+i*3,3.2+i*3));
    cs_tag(tg,130,y+6,c,a,18);txt(wd,X0,y-34,19,INK,{al:'left',w:700,a});
    rr(X0,y-12,600,38,8,{fill:'rgba(8,16,30,.9)',stroke:'rgba(147,160,181,.5)',lw:1.6,a});
    if(i===0){const xa=X0+125*SC,xb=X0+500*SC;rr(xa,y-9,(xb-xa)*bk,32,6,{fill:c,a:.55*a,glow:c,blur:8});txt('125 W',xa,y+46,16,INK,{w:700,a:a*bk});txt('500 W',xb,y+46,16,INK,{w:700,a:a*bk})}
    else{rr(X0+3,y-9,594*bk,32,6,{fill:c,a:.6*a,glow:c,blur:8});txt('500 W',X0+600+14,y+7,24,INK,{al:'left',w:800,a:a*bk})}
    if(i===1){const br=seg(u,4.2,5);line(X0,y+40,X0+300,y+40,BLUE,4,{a:br});txt('数える範囲：CPU 1 個（TDP）',X0+310,y+40,17,BLUE,{al:'left',w:700,a:br})}
    if(i===2){const br=seg(u,7.2,8);line(X0,y+40,X0+600,y+40,GOLD,4,{a:br});txt('数える範囲：CPU ＋ メモリ',X0+310,y+66,17,GOLD,{al:'left',w:700,a:br})}});
  pill('数字が同じでも、数える範囲は資料の定義で決まる',640,640,GOLD,{size:20,a:seg(u,10.4,11.2)});
  cs_note('資料の値をそのまま並べた例（比較・順位ではない）',seg(u,1,1.6))},'cool');
cap(.4,5.8,'ある資料は、既定の TDP を 125 W〜500 W と書く。');
cap(6,9.6,'別の資料は、TDP が 500 W。');
cap(9.8,13.6,'さらに別の資料は、CPU とメモリで 500 W。');ev(2,'tick');ev(5,'tick');ev(8,'tick');ev(10.6,'ok');

// ============================================================ 13. 実務者の見方：障害メッセージから FRU を選ぶ
const CS_MSG=[['PSU2: input power lost. PSU1: OK. Server running on single power supply.','psu2','電源 2（給電側が正常なら）','まず給電側か、電源かを切り分ける。冗長構成なら、稼働したまま交換できる製品が多い',[1.0,5.2]],
 ['FAN3: speed below threshold. FAN1, FAN2, FAN4: speed increased. Inlet temperature normal.','fan','ファン 3','ほかのファンが、回転数を上げて補っている。交換する FRU は、ファン 3 だけ',[5.4,9.6]],
 ['DIMM_B2: uncorrectable ECC error, 5 events in 24 hours. Memory page retired.','m1a','DIMM_B2','訂正できない誤りが続く DIMM を FRU として交換。止めて行うのが一般的',[9.8,13.6]]];
scene(16,'障害メッセージから、取り替える部品を選ぶ',TAG,(u,d,t)=>{K.bg('room',t,{dim:.55});
  const A=seg(u,.3,1);
  const ph=u<5.3?0:u<9.7?1:2,M=CS_MSG[ph],[s0,s1]=M[4];
  const tg=[cs_c('psu2'),[cs_c('fan')[0],cs_c('fan')[1]+60],[cs_c('m1a')[0],cs_c('m1a')[1]+20]],z=[1.5,1.45,1.6];
  const kk=seg(u,s0+.4,s0+1.4)-seg(u,s1-.8,s1-.1);
  K.camTo(kk,[640,360,1],[tg[ph][0],tg[ph][1],z[ph]],()=>{
    cs_board(t,{a:A,hl:u>=s0&&u<s1+.3?[M[1]]:[]});
    if(ph===1&&u>=s0){const r=cs_r('fan');rr(r[0],r[1],r[2],r[3],6,{fill:'rgba(11,31,43,.97)',a:seg(u,s0,s0+.3)});
      for(let i=0;i<4;i++){const cy=r[1]+r[3]*(i+.5)/4,dead=i===2,sp=seg(u,s0+1,s0+2.2);
        K.fan(r[0]+r[2]/2,cy,{s:.56,t:dead?undefined:t,rpm:dead?0:1200+900*sp,on:dead?.5:1})}
      txt('3',r[0]+r[2]/2+34,r[1]+r[3]*2.5/4,18,RED,{w:800,a:seg(u,s0+1.6,s0+2.2)})}
    if(ph===2&&u>=s0){const r=cs_r('m1a'),sh=r[3]/6,yc=r[1]+r[3]-(1+.5)*sh;rr(r[0]-2,yc-sh/2,r[2]+4,sh,4,{stroke:RED,lw:3,glow:RED,blur:12,a:seg(u,s0+.8,s0+1.4)});pill('DIMM_B2',r[0]+r[2]+50,yc,RED,{size:16,a:seg(u,s0+1.2,s0+1.8)})}
    if(ph===0&&u>=s0){const r=cs_r('psu2');K.cross(r[0]+r[2]-24,r[1]+10,26,RED,seg(u,s0+.8,s0+1.2))}});
  const ma=seg(u,s0,s0+.5)*(1-seg(u,s1-.2,s1+.2));
  rr(70,556,1140,52,10,{fill:'rgba(4,10,20,.94)',stroke:GOLD,lw:2,a:ma});txt('架空のメッセージ',140,547,14,DIM,{a:ma});
  K.fit(M[0],640,584,1100,18,GOLD2,{w:500,a:ma});
  const pa=seg(u,s0+1.6,s0+2.4)*(1-seg(u,s1-.3,s1+.1));
  pill('取り替える FRU：'+M[2],640,516,GREEN,{size:20,a:pa});
  K.fit(M[3],640,646,1140,17,INK,{w:700,a:pa});
  pill('FRU ＝ 現場で取り替える部品の単位',640,44,DIM,{size:17,a:A*(1-pa)});
  pill('ホットスワップの可否は、製品の保守文書で確かめる',640,646,GOLD,{size:19,a:seg(u,13.8,14.6)});
  cs_note('メッセージはすべて架空',seg(u,1,1.6))},'tense');
cap(.5,5,'電源 2 が入力を失い、電源 1 で動き続けています。');
cap(5.4,9.4,'ファン 3 だけが遅く、ほかのファンが補っています。');
cap(9.7,13.4,'同じ DIMM の、訂正できない誤りが続く。');
cap(13.5,15.8,'交換の可否は、製品で違います。');ev(1.4,'buzz');ev(5.8,'tick');ev(7.2,'down');ev(10.2,'alarm');ev(14,'ok');

// ============================================================ 14. まとめ
scene(9,'',TAG,(u,d,t)=>{K.bg('grid',t,{dim:.2});K.recap(u,['CPU はソケットに載り、中のコアが仕事をする','メモリはチャネルごと。自分のソケット側が近い','入出力は PCIe。つながる CPU に、仕事を寄せる','TDP・消費電力・定格は、別の言葉'],{col:BLUE,t0:.6,step:1.3})},'bright');
cap(.3,4.8,'ソケット、コア、メモリ、入出力。道の長さに気をつけます。');
cap(5,8.8,'電力の言葉は、定義を読んでから比べます。');ev(.8,'tick');ev(2.1,'tick');ev(3.4,'tick');ev(4.7,'ok');

// ============================================================ 15. しめ
scene(14,'',TAG,(u,d,t)=>{endcard(u,t,'近い道を、使いきる。','CPU サーバーの中身：ソケット、コア、メモリの通り道');
  pill('しくみの説明です。保守作業は、メーカーの保守文書と現場の手順に従います',640,480,GOLD,{size:19,a:seg(u,3,3.8)})},'bright');
cap(.8,7.4,'しくみの説明です。実際の保守作業は、メーカーの保守文書に従います。');
cap(7.8,13.2,'CPU サーバーの中身。ソケット、コア、メモリの通り道。');ev(2,'big');ev(7.8,'ping');
