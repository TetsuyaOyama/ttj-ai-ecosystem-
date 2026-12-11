// メモリと相互接続 — DIMM・PCIe・CXL（サーバーの講義 第7章）
// 筋：CPU が使う「データの束」が通る道を、太さと近さで追う。
//     メモリ（DIMM）の名前と中身 → 新しい形（MRDIMM）→ PCIe：レーンを束ねて太くする、世代で 1 レーンが速くなる
//     → 道を延ばすリタイマ、分けるスイッチ → CXL：型とプロトコル、メモリを足す・分け合う → 世代の進み方 → 単位の落とし穴。
// 数字は本文にあるものだけ：DDR5-6400・MRDIMM 8800（MT/s）、DIMM のサブチャネル 2 つ、MRDIMM「素の DRAM の最大 2 倍」をめざす、
//   PCIe 5.0=32／6.0=64／7.0=128／8.0=256（計画）GT/s、CXL 3.0=64／4.0=128 GT/s、x1・x4・x8・x16、CXL 4.0 の x2 とリタイマ最大 4 つ、
//   x16 で最大 256 GB/s（6.0 の発表の表記）、公表の日付（早見表）、PCIe 8.0 は 2028 年までの公開計画。
// 図の中の個数（チップの数、ランクの数、箱のマス、ビットの数）は絵の都合：「図は説明用のイメージ」と出す。
// 「GT/s × レーン数」の太さの目安は、本文の数字からの計算（符号化の違いは含めない）。
const TAG=['MEMORY & LINKS',BLUE];

// ---- 前提（本文の数字）：画面の数字はここから計算する ----
const MI_GT={p5:32,p6:64,p7:128,p8:256};         // PCIe の 1 レーンの転送速度（GT/s）。8.0 は計画
const MI_CXLGT={c3:64,c4:128};                    // CXL の転送速度（GT/s）
const MI_DDR=6400, MI_MR=8800;                    // メモリの速度等級（MT/s）
const MI_LANES=[4,8,16];
const MI_PROD=g=>MI_LANES.map(n=>g*n);            // 太さの目安 ＝ 1 レーンの GT/s × レーン数
const MI_MAXP=MI_GT.p7*16;                        // 表の最大（7.0 の x16）
const MI_C={mem:TEAL,pcie:BLUE,cxl:'#B79CF2'};
const MI_YR=(y,m,d)=>y+((Date.UTC(y,m-1,d)-Date.UTC(y,0,1))/86400000)/365;

// ---- 小さな部品 ----
function mi_note(s,a){txt(s,1240,702,14,DIM,{al:'right',a})}
function mi_row(items,cx,y,cols,as,size){size=size||17;const ws=items.map(s=>tw(s,size,700)+26),gap=16,tot=ws.reduce((p,q)=>p+q,0)+gap*(items.length-1);let px=cx-tot/2;
  items.forEach((s,i)=>{pill(s,px+ws[i]/2,y,Array.isArray(cols)?cols[i]:cols,{size,a:as[i]});px+=ws[i]+gap})}
// データの束（金色の小さな箱）
function mi_bundle(px,py,s,a){s=s||1;a=a??1;rr(px-15*s,py-15*s,30*s,30*s,7*s,{fill:'rgba(44,36,12,.96)',stroke:GOLD,lw:2.6,a,glow:GOLD,blur:16});
  for(let i=0;i<2;i++)for(let j=0;j<2;j++)circ(px+(i-.5)*10*s,py+(j-.5)*10*s,2.6*s,GOLD2,{a})}
// 道：下地の帯と中心線。o.dash で点線
function mi_road(pts,col,w,k,a,o){o=o||{};a=a??1;if(k<=0)return;path(pts,k,col,w,{a:a*.2});path(pts,k,col,o.lw||3,{a,glow:col,blur:10,dash:o.dash||null})}
// 基板の外のメモリの箱（CXL のメモリ拡張装置の絵）
function mi_box(px,py,w,h,a,o){o=o||{};const col=o.col||MI_C.cxl;rr(px-w/2,py-h/2,w,h,10,{fill:'rgba(26,16,48,.92)',stroke:col,lw:2.8,a,glow:col,blur:12});
  const n=o.n||4,cw=(w-24)/n;for(let i=0;i<n;i++){rr(px-w/2+12+i*cw+3,py-h/2+14,cw-6,h*.42,4,{fill:'rgba(10,8,24,1)',stroke:col,lw:1.6,a:a*.9});circ(px-w/2+12+i*cw+cw/2,py-h/2+14+h*.21,2.4,col,{a:a*.8})}
  for(let i=0;i<9;i++)line(px-w/2+16+i*(w-32)/8,py+h/2-12,px-w/2+16+i*(w-32)/8,py+h/2-4,GOLD,1.8,{a:a*.8});
  if(o.label)K.fit(o.label,px,py+h/2+24,Math.max(150,w+20),17,INK,{w:700,a});if(o.sub)K.fit(o.sub,px,py+h/2+46,Math.max(150,w+20),14,DIM,{a})}
// 等幅の名前（DDR5-6400 RDIMM のような表記）。parts:[[文字,色,つなぎの字]]。各部分の [左,右] を返す
function mi_name(cx,cy,size,parts,a,hl){const ws=parts.map(p=>K.mtw(p[0],size,800)),ss=parts.map(p=>p[2]?K.mtw(p[2],size,800):0),tot=ws.reduce((s,w)=>s+w,0)+ss.reduce((s,w)=>s+w,0);let px=cx-tot/2;const r=[];
  parts.forEach((p,i)=>{const al=hl==null?1:(hl===i?1:.32);K.mtxt(p[0],px+ws[i]/2,cy,size,p[1],{w:800,a:a*al,glow:hl===i?p[1]:null,blur:22});r.push([px,px+ws[i]]);px+=ws[i];
    if(p[2]){K.mtxt(p[2],px+ss[i]/2,cy,size,DIM,{w:800,a:a*.7});px+=ss[i]}});return r}
// 角かっこ（部分の下に）
function mi_brk(x0,x1,y,col,a,k){k=clamp(k??1);const m=(x0+x1)/2,h=(x1-x0)/2*k;line(m-h,y,m+h,y,col,3,{a,glow:col,blur:8});line(m-h,y-8,m-h,y,col,3,{a});line(m+h,y-8,m+h,y,col,3,{a})}
// DIMM の絵（中心で置く）。chips 8 個、真ん中にレジスタ、下にバッファ、端子、切り欠き。返り値：各部の位置
function mi_dimm(cx,cy,w,h,o){o=o||{};const a=o.a??1,col=o.col||TEAL,L=cx-w/2,T=cy-h/2,hl=o.hl||{};
  const nx=L+w*.4;
  x.save();x.globalAlpha*=a;x.beginPath();x.moveTo(L,T);x.lineTo(L+w,T);x.lineTo(L+w,T+h);x.lineTo(nx+7,T+h);x.lineTo(nx+7,T+h-10);x.lineTo(nx-7,T+h-10);x.lineTo(nx-7,T+h);x.lineTo(L,T+h);x.closePath();
  x.fillStyle='rgba(10,42,50,.94)';x.fill();x.shadowColor=col;x.shadowBlur=hl.pcb?22:10;x.strokeStyle=col;x.lineWidth=hl.pcb?3.6:2.6;x.stroke();x.restore();
  const pins=[];for(let i=0;i<40;i++){const px=L+10+i*(w-20)/39;if(Math.abs(px-nx)<12)continue;pins.push(px);line(px,T+h-9,px,T+h-1,GOLD,2,{a:a*(hl.pins?1:.75),glow:hl.pins?GOLD:null,blur:6})}
  const cw=w*.086,gap=w*.012,gc=w*.09,x0=L+w*.045,ch=h*.40,cy0=T+h*.2,chips=[];
  for(let i=0;i<8;i++){const half=i<4?0:1,px=x0+i*(cw+gap)+(half?gc:0);chips.push({x:px,y:cy0,w:cw,h:ch})}
  chips.forEach(c=>{rr(c.x,c.y,c.w,c.h,4,{fill:'rgba(8,16,30,1)',stroke:hl.chips?GOLD:col,lw:hl.chips?2.6:1.8,a,glow:hl.chips?GOLD:null,blur:10});circ(c.x+7,c.y+7,2,hl.chips?GOLD:col,{a:a*.8})});
  const rw=w*.05,rg={x:cx-rw/2,y:cy0+ch*.1,w:rw,h:ch*.8};
  const ra=a*(o.reg??0);if(ra>0){rr(rg.x,rg.y,rg.w,rg.h,4,{fill:'rgba(44,36,12,.96)',stroke:GOLD,lw:2.6,a:ra,glow:GOLD,blur:hl.reg?22:10});
    line(rg.x+6,rg.y+rg.h*.35,rg.x+rg.w-6,rg.y+rg.h*.35,GOLD,2,{a:ra*.8});line(rg.x+6,rg.y+rg.h*.65,rg.x+rg.w-6,rg.y+rg.h*.65,GOLD,2,{a:ra*.8})}
  const bufs=[];for(let i=0;i<8;i++){const c=chips[i];bufs.push({x:c.x+c.w*.1,y:T+h*.7,w:c.w*.8,h:h*.14})}
  const ba=a*(o.buf??0);if(ba>0)bufs.forEach(b=>rr(b.x,b.y,b.w,b.h,3,{fill:'rgba(44,36,12,.96)',stroke:GOLD,lw:2,a:ba,glow:GOLD,blur:8}));
  return{L,T,w,h,chips,reg:rg,bufs,pinY:T+h-9,nx}}

// ============================================================ 1. 題
scene(6,'',TAG,(u,d,t)=>{K.bg('room',t,{dim:.42});
  const a=seg(u,.2,1),y=548;
  K.dimm(230,y,{s:1.5,a:a*.9});K.cpuChip(560,y,{s:1.2,a:a*.9});K.node(940,y,190,64,'機器',{col:BLUE,sub:'NIC・SSD・GPU など',a:a*.9});
  mi_road([[312,y],[508,y]],MI_C.mem,9,seg(u,.8,2),a);mi_road([[612,y],[842,y]],MI_C.pcie,9,seg(u,1.4,2.8),a);
  if(u>2.2)K.flowDots([[312,y],[508,y]],t,TEAL,{n:3,speed:.4,a:a});if(u>3)K.flowDots([[612,y],[842,y]],t,BLUE,{n:3,speed:.4,a:a});
  mi_bundle(230+(560-230)*.0+ease(seg(u,2,4))*330,y-48,.9,seg(u,2,2.6)*(1-seg(u,4.2,4.8)));
  title('メモリと相互接続','DIMM・PCIe・CXL',seg(u,.4,1.4),{y:250,size:64,k:'計算サーバー',kc:BLUE})},'cool');
cap(.5,5.8,'データが通る道の、太さと近さ。メモリから、CXL まで。');ev(.5,'ping');ev(3,'whoosh');

// ============================================================ 2. つかみ
scene(9,'データは、どんな道で届くか',TAG,(u,d,t)=>{K.bg('grid',t);
  K.qa(u,['CPU が使うデータは、','どんな道を通って届くのか？'],{col:BLUE,sub:'道の太さと、近さを、データの旅で追います'});
  const its=['メモリの道','機器をつなぐ PCIe','メモリを足す CXL'];
  mi_row(its,640,590,[MI_C.mem,MI_C.pcie,MI_C.cxl],its.map((_,i)=>seg(u,4.6+i*.9,5.2+i*.9)),19)},'cool');
cap(.4,4.4,'CPU が使うデータは、どんな道で届くのでしょう。');
cap(4.6,8.8,'見るのは、メモリ、PCIe、そして CXL です。');ev(1.5,'tick');ev(4.8,'tick');ev(5.7,'tick');ev(6.6,'tick');

// ============================================================ 3. 例の前提：データの束と 3 つの道
const MI_MAP={cpu:[560,330],dimm:[190,330],nic:[930,215],ssd:[930,330],cxl:[1070,520]};
scene(13,'例：1 台と、データの束',TAG,(u,d,t)=>{K.bg('grid',t);
  const M=MI_MAP,A=seg(u,.3,1);
  txt('この作品で追う例：架空の 1 台のサーバーと、CPU が使うデータの束',640,64,23,INK,{w:800,a:A});
  // 道
  const rM=[[M.dimm[0]+98,M.cpu[1]],[M.cpu[0]-60,M.cpu[1]]];
  const rN=[[M.cpu[0]+60,M.cpu[1]],[760,M.cpu[1]],[760,M.nic[1]],[M.nic[0]-90,M.nic[1]]];
  const rS=[[M.cpu[0]+60,M.cpu[1]],[760,M.cpu[1]],[760,M.ssd[1]+110],[M.ssd[0]-80,M.ssd[1]+110]];
  const rC=[[M.cpu[0],M.cpu[1]+60],[M.cpu[0],M.cxl[1]],[M.cxl[0]-110,M.cxl[1]]];
  const kM=seg(u,.8,1.8),kP=seg(u,4.6,5.8),kC=seg(u,8.2,9.4);
  mi_road(rM,MI_C.mem,10,kM,A);mi_road(rN,MI_C.pcie,10,kP,A);mi_road(rS,MI_C.pcie,10,kP,A);mi_road(rC,MI_C.cxl,10,kC,A,{dash:[10,8]});
  K.dimm(M.dimm[0],M.dimm[1],{s:1.9,a:A,label:'メモリ（DIMM）',sub:'CPU に直結'});
  K.cpuChip(M.cpu[0],M.cpu[1],{s:1.5,a:A,hot:.25,label:'CPU'});
  const pa=seg(u,4.2,5);K.node(M.nic[0],M.nic[1],180,64,'NIC',{col:BLUE,sub:'ネットワーク',a:pa});K.nvme(M.ssd[0]-20,M.ssd[1]+110,{s:1.5,a:pa});txt('NVMe SSD',M.ssd[0]+95,M.ssd[1]+110,17,INK,{w:700,al:'left',a:pa});
  const ca=seg(u,8,8.8);mi_box(M.cxl[0],M.cxl[1],200,100,ca,{label:'メモリの箱',sub:'メモリの拡張装置'});
  // ラベル
  txt('メモリチャネル',(rM[0][0]+rM[1][0])/2,M.cpu[1]-26,16,TEAL,{w:700,a:kM});txt('PCIe',700,M.cpu[1]-26,16,BLUE,{w:700,a:kP});txt('CXL',M.cpu[0]+36,M.cpu[1]+130,16,MI_C.cxl,{al:'left',w:700,a:kC});
  // データの束：メモリ → CPU、機器 → CPU、箱 → CPU
  const b1=ease(seg(u,2.2,4)),b2=ease(seg(u,6.2,7.8)),b3=ease(seg(u,9.6,11.4));
  if(u<4.1){const p=along(rM,b1);mi_bundle(p[0],p[1],1.5,seg(u,1.8,2.2)*(1-seg(u,3.8,4.1)))}
  if(u>=6&&u<7.9){const p=along([rN[3],rN[2],rN[1],rN[0]],b2);mi_bundle(p[0],p[1],1.5,seg(u,6,6.3)*(1-seg(u,7.6,7.9)))}
  if(u>=9.4&&u<11.5){const p=along([rC[2],rC[1],rC[0]],b3);mi_bundle(p[0],p[1],1.5,seg(u,9.4,9.7)*(1-seg(u,11.2,11.5)))}
  [kM,kP,kC].forEach((k,i)=>{if(k>.98){const rs=[[rM],[rN,rS],[rC]][i];rs.forEach(r=>K.flowDots(r,t,[TEAL,BLUE,MI_C.cxl][i],{n:3,speed:.25,r:3.4,a:.5}))}});
  const bz=seg(u,3.9,4.6);if(bz>0&&bz<1)K.burst(M.cpu[0],M.cpu[1],bz,GOLD,{r:70});
  const bz2=seg(u,7.7,8.4);if(bz2>0&&bz2<1)K.burst(M.cpu[0],M.cpu[1],bz2,GOLD,{r:70});
  const bz3=seg(u,11.3,12);if(bz3>0&&bz3<1)K.burst(M.cpu[0],M.cpu[1],bz3,GOLD,{r:70});
  const its=['① メモリの道','② 機器をつなぐ PCIe','③ メモリを足す CXL'];
  mi_row(its,640,665,[MI_C.mem,MI_C.pcie,MI_C.cxl],[seg(u,1.6,2.2),seg(u,5.2,5.8),seg(u,8.8,9.4)],18);
  mi_note('図は説明用のイメージ（形・数・位置は製品で違う）',seg(u,1,1.6))},'cool');
cap(.4,4.4,'例は、架空の 1 台。データの束の旅を追います。');
cap(4.6,8,'機器とつなぐ道が、PCIe です。');
cap(8.2,12.8,'さらに、メモリの拡張装置を足す道が、CXL です。');ev(1,'tick');ev(4,'ok');ev(5,'tick');ev(7.8,'ok');ev(8.6,'whoosh');ev(11.4,'ok');

// ============================================================ 4. DIMM の名前を読む
scene(14,'DIMM の名前を読む',TAG,(u,d,t)=>{K.bg('grid',t);
  const A=seg(u,.3,1);
  const parts=[['DDR5',GOLD,'-'],['6400',TEAL,' '],['RDIMM',BLUE]];
  const ph=u<2.6?null:u<6.4?0:u<9.4?1:u<12.4?2:null;
  const R=mi_name(640,120,68,parts,A,ph);
  const lab=[['世代','規格番号 JESD79-5（JEDEC）',GOLD],['速度等級','単位は MT/s',TEAL],['種類','レジスタつき',BLUE]];
  lab.forEach((l,i)=>{const k=seg(u,1.4+i*.5,2.2+i*.5),al=(ph==null||ph===i)?1:.35;mi_brk(R[i][0],R[i][1],172,l[2],A*k*al,k);txt(l[0],(R[i][0]+R[i][1])/2,202,22,l[2],{w:800,a:A*k*al});txt(l[1],(R[i][0]+R[i][1])/2,230,15,DIM,{a:A*k*al})});
  // DIMM
  const dm=mi_dimm(640,420,720,150,{a:A,reg:seg(u,.5,1.2),hl:{pcb:ph===0,pins:ph===1,reg:ph===2,chips:false}});
  // サブチャネル：世代の段階で、2 つの独立した道に分ける
  const sa=seg(u,2.8,3.8)*(ph===0?1:ph==null?0:.35)*(u<6.4?1:1-seg(u,6.4,7));
  if(sa>0){const ys=[dm.T+dm.h+34,dm.T+dm.h+34];const half=dm.w/2;
    [[dm.L,dm.L+half-12],[dm.L+half+12,dm.L+dm.w]].forEach((r,i)=>{path([[r[0],ys[i]],[r[1],ys[i]]],1,GOLD,4,{a:sa,glow:GOLD,blur:10});K.flowDots([[r[0],ys[i]],[r[1],ys[i]]],t+i*.4,GOLD2,{n:3,speed:.35,r:4,a:sa});
      txt('サブチャネル '+(i+1),(r[0]+r[1])/2,ys[i]+26,18,GOLD,{w:700,a:sa})});
    txt('1 枚の DIMM に、独立したサブチャネルが 2 つ',640,dm.T+dm.h+100,19,INK,{w:700,a:sa})}
  // 速度等級：端子の列を転送の波が走る
  const va=seg(u,6.4,7.2)*(ph===1?1:0)*(1-seg(u,9.2,9.6));
  if(va>0){for(let i=0;i<5;i++){const p=((t*.9+i/5)%1);const yy=dm.T+dm.h+14+p*60;line(dm.L+30,yy,dm.L+dm.w-30,yy,TEAL,2,{a:va*(1-p)*.9,glow:TEAL,blur:8})}
    txt('1 本の信号線が、1 秒に運べる転送の回数の等級',640,dm.T+dm.h+84,19,INK,{w:700,a:va});pill('数字が大きいほど、規格上の速度が高い',640,dm.T+dm.h+128,TEAL,{size:17,a:va*seg(u,7.8,8.6)})}
  const ga=seg(u,9.4,10.2)*(ph===2?1:0)*(1-seg(u,12,12.4));
  if(ga>0){const r=dm.reg;K.callout(r.x+r.w/2,r.y+r.h+2,r.x+r.w/2+150,dm.T+dm.h+50,'レジスタ：信号を中継する部品',GOLD,{a:ga,size:18});
    txt('CPU の電気的な負担が減り、1 チャネルに多くの容量を載せやすい',640,dm.T+dm.h+110,19,INK,{w:700,a:ga*seg(u,10.4,11.2)})}
  pill('実際の速度は、CPU の対応と、メモリの載せ方で決まる',640,640,GOLD,{size:19,a:seg(u,12.6,13.4)});
  mi_note('図は説明用のイメージ（チップの数・位置は製品で違う）',seg(u,1,1.6))},'cool');
cap(.4,5.6,'DDR5-6400 RDIMM は、世代・速度等級・種類の名前。');
cap(5.8,9.2,'6400 は速度等級。単位は MT/s。');
cap(9.4,13.6,'RDIMM は、レジスタつき。速度は、載せ方でも決まる。');ev(1.2,'tick');ev(3,'tick');ev(6.6,'tick');ev(9.6,'tick');

// ============================================================ 5. DIMM の種類と ECC
const MI_T5={udimm:.4,rdimm:4.4,lrdimm:8.4,ecc:11.8};
scene(15,'UDIMM・RDIMM・LRDIMM と ECC',TAG,(u,d,t)=>{K.bg('grid',t);
  const T=MI_T5,mode=u<T.rdimm?0:u<T.lrdimm?1:2,A=seg(u,.2,.8);
  const kr=ease(seg(u,T.rdimm,T.rdimm+.9)),kb=ease(seg(u,T.lrdimm,T.lrdimm+.9));
  // タブ
  ['UDIMM','RDIMM','LRDIMM'].forEach((s,i)=>{const on=i===mode;pill(s,420+i*220,80,on?GOLD:DIM,{size:21,a:A*(on?1:.5),glow:on?GOLD:null})});
  const dm=mi_dimm(700,330,700,150,{a:A,reg:kr,buf:kb,hl:{reg:mode===1&&u<T.rdimm+2.2,chips:false}});
  // CPU の出力
  K.cpuChip(120,330,{s:.9,a:A});txt('CPU',120,390,17,INK,{w:700,a:A});
  const ry=dm.T-22,cx=dm.reg.x+dm.reg.w/2;
  const ctr=[[170,330],[270,330],[270,ry]];
  const wU=[...ctr,[dm.L+8,ry],[dm.L+dm.w-8,ry]];            // UDIMM：CPU の線に、全部のチップがぶら下がる
  const wR=[...ctr,[cx,ry],[cx,dm.reg.y]];                    // RDIMM：CPU の線は、レジスタ 1 か所へ
  const uMode=1-kr;
  if(uMode>.01){path(wU,1,TEAL,3.4,{a:A*uMode,glow:TEAL,blur:8});dm.chips.forEach(c=>line(c.x+c.w/2,ry,c.x+c.w/2,c.y,TEAL,2.4,{a:A*uMode}));
    K.flowDots(wU,t,TEAL,{n:5,speed:.3,r:3.6,a:A*uMode})}
  if(kr>.01){path(wR,1,GOLD,3.4,{a:A*kr,glow:GOLD,blur:8});
    const ry2=dm.chips[0].y-10;line(dm.chips[0].x+dm.chips[0].w/2,ry2,dm.chips[7].x+dm.chips[7].w/2,ry2,TEAL,2.2,{a:A*kr});dm.chips.forEach(c=>line(c.x+c.w/2,ry2,c.x+c.w/2,c.y,TEAL,2,{a:A*kr}));line(cx,dm.reg.y,cx,ry2,GOLD,2.4,{a:A*kr});
    K.flowDots(wR,t,GOLD2,{n:4,speed:.3,r:3.6,a:A*kr})}
  // データの線（端子 → チップ）。LRDIMM ではバッファを通る
  dm.chips.forEach((c,i)=>{line(c.x+c.w/2,dm.pinY,c.x+c.w/2,c.y+c.h,i%2?TEAL:'rgba(92,195,199,.7)',2,{a:A*.8});K.flowDots([[c.x+c.w/2,dm.pinY],[c.x+c.w/2,c.y+c.h]],t+i*.17,TEAL,{n:1,speed:.45,r:2.8,a:A*.8})});
  if(kb>0)dm.bufs.forEach(b=>rr(b.x,b.y,b.w,b.h,3,{fill:'rgba(44,36,12,.96)',stroke:GOLD,lw:2,a:A*kb,glow:GOLD,blur:8}));
  // 見出しと説明
  const D=[['信号を整える部品がない。CPU の線に、チップが直接つながる'],['レジスタが信号を整えて中継。CPU の負担が減り、多くの容量を載せやすい'],['データの信号にも、バッファを入れて、さらに多くの容量を載せやすい']];
  const ta=mode===0?seg(u,T.udimm+.4,T.udimm+1):mode===1?seg(u,T.rdimm+.5,T.rdimm+1.1):seg(u,T.lrdimm+.5,T.lrdimm+1.1);
  txt(D[mode][0],640,142,21,INK,{w:700,a:ta});
  // 載せやすい容量のめもり
  const cm=[.3,.62,.95],cv=cm[0]+(cm[1]-cm[0])*kr+(cm[2]-cm[1])*kb,bx=300,bw=680,by=470;
  txt('1 チャネルに載せやすい容量（大小の関係のイメージ）',640,by-26,17,INK,{w:700,a:A});
  rr(bx,by,bw,26,8,{fill:'rgba(8,16,30,.9)',stroke:DIM,lw:2,a:A});rr(bx+3,by+3,(bw-6)*cv,20,5,{fill:mode===0?TEAL:GOLD,a:A*.9,glow:mode===0?TEAL:GOLD,blur:10});
  [['UDIMM',cm[0]],['RDIMM',cm[1]],['LRDIMM',cm[2]]].forEach(m=>{line(bx+3+(bw-6)*m[1],by-2,bx+3+(bw-6)*m[1],by+28,'rgba(147,160,181,.7)',2,{a:A});txt(m[0],bx+3+(bw-6)*m[1],by+46,16,mode===['UDIMM','RDIMM','LRDIMM'].indexOf(m[0])?GOLD:DIM,{w:700,a:A})});
  // ECC：ビットが 1 つ反転し、符号で検出して直す
  const ea=seg(u,T.ecc-.2,T.ecc+.6);
  if(ea>0){const by2=598,xs=[];for(let i=0;i<12;i++)xs.push(330+i*46+(i>=8?22:0));
    const flip=seg(u,T.ecc+1,T.ecc+1.5),fix=seg(u,T.ecc+2.2,T.ecc+2.8),bit=[1,0,1,1,0,0,1,0],cbit=[1,0,1,1];
    txt('ECC：データに誤り訂正の「符号」を付ける（イメージ）',640,by2-44,17,GOLD,{w:700,a:ea});
    xs.forEach((px,i)=>{const isC=i>=8,v=isC?cbit[i-8]:bit[i],bad=i===5&&flip>.5&&fix<.5,ok=i===5&&fix>=.5&&flip>.5;
      const col=bad?RED:ok?GREEN:isC?GOLD:TEAL;rr(px-18,by2-18,36,36,6,{fill:'rgba(8,16,30,.95)',stroke:col,lw:2.4,a:ea,glow:bad||ok?col:null,blur:12});
      K.mtxt(String(bad?1-v:v),px,by2+1,20,col,{w:800,a:ea})});
    txt('データ',330+3.5*46,by2+40,15,TEAL,{w:700,a:ea});txt('符号',(xs[8]+xs[11])/2,by2+40,15,GOLD,{w:700,a:ea});
    if(flip>.5&&fix<.5)pill('誤りを検出',xs[11]+130,by2,RED,{size:16,a:seg(u,T.ecc+1.5,T.ecc+1.9)*(1-fix)});
    if(fix>=.5)pill('訂正した',xs[11]+130,by2,GREEN,{size:16,a:seg(u,T.ecc+2.6,T.ecc+3)});
    if(fix>0&&fix<1)K.burst(xs[5],by2,fix,GREEN,{r:36})}
  mi_note('図は説明用のイメージ（チップ・ビットの数は絵の都合）',seg(u,1,1.6))},'cool');
cap(.4,4.2,'UDIMM は、信号を整える部品がありません。');
cap(4.4,8.2,'RDIMM は、レジスタが信号を整えて中継。');
cap(8.4,11.6,'LRDIMM は、データ側にもバッファ。');
cap(11.8,14.8,'ECC つきが一般的。誤りを直します。');ev(.6,'tick');ev(4.8,'ok');ev(8.8,'ok');ev(13,'no');ev(14,'ok');

// ============================================================ 6. 新しい形：MRDIMM
scene(12,'新しい形の DIMM：MRDIMM',TAG,(u,d,t)=>{K.bg('grid',t);
  const A=seg(u,.3,1);
  mi_name(640,90,54,[['MRDIMM',BLUE,' '],['8800',TEAL]],A);
  txt('Multiplexed Rank DIMM',640,134,17,DIM,{w:600,a:A});
  // ランク（チップの組）2 つ → 多重化 → 1 本の道
  const ky=seg(u,1.6,2.4),kb=ease(seg(u,4.2,5.2));
  const rk=[[330,230,'ランク A'],[330,340,'ランク B']];
  rk.forEach((r,i)=>{const al=i===0?ky:ky*kb;rr(r[0],r[1],230,70,10,{fill:'rgba(10,42,50,.9)',stroke:TEAL,lw:2.4,a:A*al,glow:TEAL,blur:8});for(let j=0;j<4;j++)rr(r[0]+14+j*53,r[1]+14,44,42,4,{fill:'rgba(8,16,30,1)',stroke:TEAL,lw:1.6,a:A*al});
    txt(r[2],r[0]+115,r[1]-18,17,TEAL,{w:700,a:A*al});
    const pts=[[r[0]+230,r[1]+35],[640,r[1]+35],[640,i===0?285:325],[700,i===0?285:325]];path(pts,al,TEAL,3,{a:A*.9,glow:TEAL,blur:8});if(al>.98)K.flowDots(pts,t+i*.3,TEAL,{n:3,speed:.3,r:3.6,a:A})});
  rr(700,250,110,110,12,{fill:'rgba(26,16,48,.95)',stroke:MI_C.cxl,lw:2.8,a:A*ky,glow:MI_C.cxl,blur:12});txt('多重化',755,305,21,MI_C.cxl,{w:800,a:A*ky});
  txt('ランク（チップの組）を多重化して使う',755,392,16,DIM,{a:A*ky});
  const rw=12+16*kb;
  const road=[[810,305],[1010,305]];path(road,1,GOLD,rw,{a:A*.22*ky});path(road,1,GOLD,3,{a:A*ky,glow:GOLD,blur:10});K.flowDots(road,t,GOLD2,{n:3+Math.round(3*kb),speed:.3+.35*kb,r:3.6,a:A*ky});
  K.cpuChip(1100,305,{s:1,a:A,label:'CPU'});
  txt('メモリチャネル',910,265,16,GOLD,{w:700,a:A*ky});
  pill('素の DRAM の最大 2 倍の帯域幅を、めざす（発表の時点で策定中）',640,455,GOLD,{size:19,a:seg(u,5.4,6.2)});
  // 速度等級の比べ
  const ba=seg(u,6.8,7.6),bx=250,bs=560/MI_MR,by=520;
  txt('速度等級（MT/s）',150,by+8,17,INK,{w:700,al:'right',a:ba});
  [['DDR5',MI_DDR,TEAL,0],['DDR5 MRDIMM',MI_MR,GOLD,1]].forEach(r=>{const y=by+r[3]*52-18,k=ease(seg(u,7+r[3]*.7,8.4+r[3]*.7));rr(bx,y,560,34,8,{fill:'rgba(8,16,30,.9)',stroke:'rgba(147,160,181,.5)',lw:1.6,a:ba});rr(bx+3,y+3,(r[1]*bs-6)*k,28,5,{fill:r[2],a:.9*ba,glow:r[2],blur:8});
    txt(r[0],bx-8,y+17,17,r[2],{al:'right',w:700,a:ba});K.mtxt(String(r[1]),bx+r[1]*bs*k+12,y+17,22,r[2],{al:'left',w:800,a:ba*seg(k,.6,1)})});
  txt('ある CPU 製品の仕様に載る、対応の速度',1000,by+8,16,DIM,{a:seg(u,8.8,9.6)});
  pill('規格化の状況は、団体の資料で確かめる',1060,by+60,DIM,{size:16,a:seg(u,10,10.8)});
  mi_note('図は説明用のイメージ（ランクの数は絵の都合）',seg(u,1,1.6))},'cool');
cap(.4,4.2,'MRDIMM は、帯域幅を上げる新しい形。');
cap(4.4,8.6,'チップの組を多重化して、1 本の道に出します。');
cap(8.8,11.8,'規格化の状況は、団体の資料で。');ev(1.8,'tick');ev(4.6,'up');ev(7.2,'tick');ev(8,'ok');

// ============================================================ 7. PCIe：レーンを束ねる
const MI_L={x1:215,x2:1060,cy:350,h:21};
scene(15,'PCIe：レーンを束ねて、道を太くする',TAG,(u,d,t)=>{K.bg('grid',t);
  const A=seg(u,.3,1),L=MI_L;
  const Nf=1+3*ease(seg(u,4,4.9))+4*ease(seg(u,6.6,7.5))+8*ease(seg(u,9,9.9)),pit=ease(seg(u,12,12.8));
  const Wf=Nf-8*pit;
  const nLab=u<4.4?1:u<7.1?4:u<9.5?8:16;
  txt('レーンの本数で、道の太さが決まる（同じ世代なら）',640,52,23,INK,{w:800,a:A});
  const sp=ease(seg(u,4,4.9))/3+ease(seg(u,6.6,7.5))/3+ease(seg(u,9,9.9))/3;
  K.slider(60,112,300,sp,'レーンの数',{val:pit>.5?'配線は x8':'x'+nLab,col:GOLD,a:A*seg(u,1.6,2.4)});
  K.cpuChip(110,L.cy,{s:1,a:A,label:'CPU',sub:'ルートコンプレックス'});
  K.node(1150,L.cy,170,64,'機器',{col:BLUE,sub:'NIC・SSD・GPU など',a:A});
  // レーン
  const nShow=Math.ceil(Nf-.001);
  for(let i=0;i<16;i++){const al=clamp(Nf-i);if(al<=0)continue;const ly=L.cy+(i-(Nf-1)/2)*(L.h+2)-L.h/2,wired=clamp(Wf-i),dead=al*(1-wired);
    rr(L.x1,ly,L.x2-L.x1,L.h,6,{fill:'rgba(95,140,255,.10)',stroke:BLUE,lw:1.6,a:A*al*wired});
    if(dead>.01)rr(L.x1,ly,L.x2-L.x1,L.h,6,{stroke:DIM,lw:1.6,dash:[6,6],a:A*dead*.7});
    const w=A*al*wired;if(w>.05){const s1=[[L.x1+14,ly+L.h*.32],[L.x2-14,ly+L.h*.32]],s2=[[L.x1+14,ly+L.h*.7],[L.x2-14,ly+L.h*.7]];
      line(s1[0][0],s1[0][1],s1[1][0],s1[1][1],'rgba(127,168,245,.35)',1.4,{a:w});line(s2[0][0],s2[0][1],s2[1][0],s2[1][1],'rgba(92,195,199,.35)',1.4,{a:w});
      K.flowDots(s1,t+i*.13,BLUE,{n:3,speed:.22,r:2.8,a:w});K.flowDots(s2,t+i*.09,TEAL,{n:3,speed:.22,r:2.8,rev:true,a:w})}}
  // レーンの説明
  const la=seg(u,1.2,2)*(1-seg(u,3.6,4.2));
  if(la>0){const ly=L.cy;line(640,ly-8,640,ly-70,GOLD,2,{a:la});circ(640,ly-8,4,GOLD,{a:la});pill('レーン ＝ 送受信の信号線の組',640,ly-92,GOLD,{size:19,a:la});txt('送る',300,ly-18,15,BLUE,{a:la});txt('受ける',300,ly+22,15,TEAL,{a:la})}
  // 大きな x の字
  const nx='x'+nLab;txt(nx,640,128,56,BLUE,{w:900,a:A*seg(u,2,2.6)*(1-pit),glow:BLUE,blur:24});
  // 運べる量
  const bx=250,bw=780,by=590,fr=Wf/16;
  txt(pit>.5?'配線が x8 なら、運べる量も x8 のぶん':'運べる量（同じ世代なら、レーンの数に比例）',640,by-26,17,pit>.5?GOLD:INK,{w:700,a:A*seg(u,2.2,3)});
  rr(bx,by,bw,26,8,{fill:'rgba(8,16,30,.9)',stroke:DIM,lw:2,a:A*seg(u,2.2,3)});rr(bx+3,by+3,(bw-6)*fr,20,5,{fill:BLUE,a:A*.9*seg(u,2.2,3),glow:BLUE,blur:10});
  [1,4,8,16].forEach(n=>{line(bx+3+(bw-6)*n/16,by-2,bx+3+(bw-6)*n/16,by+28,'rgba(147,160,181,.6)',2,{a:A*seg(u,2.4,3)});txt('x'+n,bx+3+(bw-6)*n/16,by+46,16,DIM,{w:700,a:A*seg(u,2.4,3)})});
  // 落とし穴：スロットの形と、配線
  const pa=seg(u,11.4,12.2);
  if(pa>0){const top=L.cy-8*(L.h+2)-4;rr(L.x1-8,top,L.x2-L.x1+16,16*(L.h+2)+6,10,{stroke:GOLD,lw:3,a:pa,glow:GOLD,blur:12,dash:[10,6]});
    pill('スロットの形：x16',L.x1+90,top-22,GOLD,{size:17,a:pa});pill('中の配線：x8',L.x2-90,top-22,RED,{size:17,a:seg(u,12.6,13.2)});
    pill('仕様表で、実際の接続の幅を確かめる',640,668,GOLD,{size:18,a:seg(u,13.4,14.2)})}
  mi_note('図は説明用のイメージ',seg(u,1,1.6))},'cool');
cap(.4,3.8,'PCIe は、CPU と機器をつなぐ道です。');
cap(4,9,'レーンを束ねると、道が太くなります。x4、x8、x16。');
cap(9.2,11.2,'本数に比例して増える。');
cap(11.4,14.8,'x16 の形でも、配線は x8 のことが。');ev(1.4,'tick');ev(4.5,'up');ev(7.1,'up');ev(9.5,'up');ev(12.4,'buzz');

// ============================================================ 8. 世代 × レーン：同じ太さの目安
scene(15,'世代とレーン数：同じ太さを、作り分ける',TAG,(u,d,t)=>{K.bg('grid',t);
  const A=seg(u,.3,1);
  const g=ease(seg(u,5.4,6.6))+ease(seg(u,8.6,9.8)),gens=[['PCIe 5.0',MI_GT.p5],['PCIe 6.0',MI_GT.p6],['PCIe 7.0',MI_GT.p7]];
  // 左：表
  const gx=[210,372,534],gy=[196,292,388],cw=150,chh=80;
  txt('太さの目安 ＝ 1 レーンの GT/s × レーンの数（単位なし）',372,112,19,INK,{w:700,a:A});
  MI_LANES.forEach((n,j)=>pill('x'+n,gx[j]+cw/2,156,BLUE,{size:18,a:A*seg(u,.6+j*.2,1.2+j*.2)}));
  gens.forEach((gn,i)=>{const ra=seg(u,.8+i*.5,1.6+i*.5);txt(gn[0],120,gy[i]+26,21,INK,{w:800,al:'center',a:A*ra});txt(gn[1]+' GT/s／レーン',120,gy[i]+54,15,DIM,{a:A*ra});
    MI_PROD(gn[1]).forEach((p,j)=>{const x0=gx[j],y0=gy[i];rr(x0,y0,cw,chh,10,{fill:'rgba(8,16,30,.9)',stroke:'rgba(127,168,245,.55)',lw:1.8,a:A*ra});
      rr(x0+6,y0+chh-22,(cw-12)*p/MI_MAXP,14,4,{fill:BLUE,a:A*ra*.85,glow:BLUE,blur:6});K.mtxt(String(p),x0+14,y0+26,27,INK,{al:'left',w:800,a:A*ra})})});
  // 同じ 512 の斜め
  const eq=seg(u,2.6,3.4)*(1-seg(u,5.2,5.6)*.0);
  [[0,2],[1,1],[2,0]].forEach(c=>rr(gx[c[1]]-4,gy[c[0]]-4,cw+8,chh+8,12,{stroke:GOLD,lw:3,a:A*eq,glow:GOLD,blur:12}));
  line(gx[2]+cw/2,gy[0]+chh+4,gx[0]+cw/2,gy[2]-4,GOLD,2,{a:A*eq*.7,dash:[8,6]});
  pill('どれも同じ目安：'+MI_PROD(MI_GT.p5)[2],372,512,GOLD,{size:19,a:A*eq});
  txt('掛け算の目安。運べるデータの量（GB/s）そのものではない',372,546,15,DIM,{a:A*seg(u,3,3.6)});
  // 動く枠
  const fi=g,fx=gx[2]+(gx[0]-gx[2])*(fi/2),fy=gy[0]+(gy[2]-gy[0])*(fi/2),fa=seg(u,3.4,4);
  rr(fx-6,fy-6,cw+12,chh+12,14,{stroke:'#fff',lw:3,a:A*fa,glow:'#fff',blur:14});
  // 右：道
  const rx=760,rw=460,ry=250,rh=176,ra=seg(u,3,3.8);
  K.slider(rx,168,rw,g/2,'世代（レーンの数は、同じ太さに合わせて減らす）',{val:gens[Math.round(g)][0],col:GOLD,a:A*ra});
  const st=[[16,1],[8,2],[4,4]];
  st.forEach((s,k)=>{const al=Math.max(0,1-Math.abs(g-k))*ra*A;if(al<=0)return;const n=s[0],h=rh/n;
    rr(rx,ry,rw,rh,10,{fill:'rgba(8,16,30,.9)',stroke:BLUE,lw:2.4,a:al,glow:BLUE,blur:10});
    for(let i=0;i<n;i++){const ly=ry+i*h;rr(rx+3,ly+1.5,rw-6,h-3,3,{fill:'rgba(95,140,255,.24)',stroke:'rgba(127,168,245,.9)',lw:1.4,a:al});
      K.flowDots([[rx+14,ly+h/2],[rx+rw-14,ly+h/2]],t+i*.11,BLUE,{n:3,speed:.22,r:Math.min(3.2,h*.28),a:al})}
    txt('PCIe '+['5.0','6.0','7.0'][k]+'　x'+n,rx+rw/2,ry-22,24,BLUE,{w:900,a:al});
    txt(gens[k][1]+' GT/s ×'+n+' レーン',rx+rw/2,ry+rh+28,19,INK,{w:700,a:al})});
  pill('レーン 1 本は太く（速く）、本数は少なく',rx+rw/2,ry+rh+82,TEAL,{size:17,a:A*seg(u,6.6,7.4)*(g>.5?1:0)});
  pill('x8 は、基板の配線と、CPU のレーンの使用が少なくてすむ',rx+rw/2,568,GREEN,{size:17,a:A*seg(u,10,10.8)});
  pill('どちらが得かは、使う部品の対応で決まる',rx+rw/2,620,GOLD,{size:18,a:A*seg(u,11.8,12.6)});
  txt('世代の違う接続を、レーン数だけで比べない',372,580,20,INK,{w:700,a:A*seg(u,12.6,13.4)});
  mi_note('目安は GT/s × レーン数の掛け算（単位なし。符号化の違いは含めない）',seg(u,1,1.6))},'cool');
cap(.4,4.6,'PCIe の太さは、世代と、レーンの数の組です。');
cap(4.8,9.6,'世代が上がると、1 レーンが速くなります。');
cap(9.8,14.6,'だから、レーンを減らしても、近い太さになる場合があります。');ev(1,'tick');ev(2.8,'ok');ev(5.6,'whoosh');ev(8.8,'whoosh');ev(10.2,'tick');

// ============================================================ 9. 道を延ばす・分ける：リタイマとスイッチ
const MI_RT=[340,540,740,940];
function mi_amp(px,rts,x0){let b=x0;rts.forEach(r=>{if(px>=r)b=r});return 60*Math.exp(-(px-b)/144)}
scene(14,'リタイマとスイッチ',TAG,(u,d,t)=>{K.bg('grid',t);
  const A=seg(u,.3,1),sw=ease(seg(u,8.4,9.2)),pa=A*(1-sw),X0=150,X1=1090,cy=290,thr=14,RT0=[2.6,3.8,5,6.2];
  if(pa>0){
    const n=u<RT0[0]?0:u<RT0[1]?1:u<RT0[2]?2:u<RT0[3]?3:4,rts=MI_RT.slice(0,n);
    txt('速度が上がると、基板の上で信号が弱くなりやすい',640,70,23,INK,{w:800,a:pa});
    K.cpuChip(90,cy,{s:.9,a:pa,label:'CPU'});K.node(1170,cy,150,64,'機器',{col:BLUE,a:pa});
    rr(X0-20,cy-thr,X1-X0+40,thr*2,6,{fill:'rgba(8,16,30,.7)',stroke:'rgba(147,160,181,.45)',lw:1.4,dash:[5,6],a:pa});
    txt('点線の中の高さは、読み取れない（イメージ）',X1,cy+thr+24,15,DIM,{al:'right',a:pa*seg(u,1,1.6)});
    // 波形
    const reach=seg(u,.6,2.2);x.save();x.globalAlpha*=pa;x.lineWidth=3.2;x.lineJoin='round';
    let prevOk=null,pts=[];const flush=()=>{if(pts.length>1){x.strokeStyle=prevOk?GREEN:RED;x.shadowColor=prevOk?GREEN:RED;x.shadowBlur=10;x.beginPath();pts.forEach((p,i)=>i?x.lineTo(p[0],p[1]):x.moveTo(p[0],p[1]));x.stroke()}};
    const xe=X0+(X1-X0)*reach;
    for(let px=X0;px<=xe;px+=3){const am=mi_amp(px,rts,X0),yy=cy-am*Math.tanh(2.6*Math.sin((px-t*160)*.07)),ok=am>=thr;if(prevOk!==null&&ok!==prevOk){pts.push([px,yy]);flush();pts=[[px,yy]]}prevOk=ok;pts.push([px,yy])}
    flush();x.restore();
    // リタイマ（配線の途中に載る部品。波はここで整え直される）
    MI_RT.forEach((rx,i)=>{const k=ease(seg(u,RT0[i],RT0[i]+.5));if(k<=0)return;const yy=cy-(1-k)*40;rr(rx-27,yy-24,54,48,8,{fill:'rgba(44,36,12,.97)',stroke:GOLD,lw:2.6,a:pa*k,glow:GOLD,blur:14});
      line(rx-15,yy-6,rx+15,yy-6,GOLD,2.4,{a:pa*k});line(rx-15,yy+6,rx+15,yy+6,GOLD,2.4,{a:pa*k});if(k>.9&&i===0&&u<6.8)txt('リタイマ',rx,yy-40,16,GOLD,{w:700,a:pa*seg(k,.9,1)})});
    // 届く距離
    const by=500,rEnd=n===0?X0+210:Math.min(X1,MI_RT[n-1]+210),rk=ease(seg(u,2,3)),kk=ease(seg(u,2.4,3.2));
    txt('CPU から届く距離（イメージ）',X0,by-30,17,INK,{w:700,al:'left',a:pa*seg(u,1.8,2.6)});
    rr(X0,by,X1-X0,24,8,{fill:'rgba(8,16,30,.9)',stroke:DIM,lw:2,a:pa*seg(u,1.8,2.6)});
    const cur=X0+(rEnd-X0)*1;rr(X0+3,by+3,Math.max(4,cur-X0-6),18,5,{fill:n===0?RED:GREEN,a:pa*.85*seg(u,2,2.8),glow:n===0?RED:GREEN,blur:8});
    MI_RT.forEach((rx,i)=>{if(i<n){line(rx,by-4,rx,by+28,GOLD,2.6,{a:pa});txt('▲',rx,by+42,14,GOLD,{a:pa})}});
    const dv=seg(u,2.4,3)*(rEnd>=X1-1?1:0);if(rEnd>=X1-1){check(X1+30,by+12,20,GREEN,pa*seg(u,6.4,7))}else if(u>2.4){K.cross(X1+30,by+12,18,RED,pa*seg(u,2.6,3.2))}
    // 札
    const l0=seg(u,1.8,2.6)*(1-seg(u,3,3.4));if(l0>0)pill('ここから先は、読み取れない',480,cy+100,RED,{size:18,a:pa*l0});
    const l1=seg(u,3.2,4)*(1-seg(u,6.2,6.6));if(l1>0)pill('リタイマ：信号を整え直して、送り出す',640,cy+100,GOLD,{size:19,a:pa*l1});
    const l2=seg(u,6.8,7.6);if(l2>0){pill('CXL 4.0：最大 4 つのリタイマを使える',640,cy+100,GOLD,{size:19,a:pa*l2});pill('届く距離が延びる',1000,by-34,GREEN,{size:17,a:pa*seg(u,7.2,8)})}}
  if(sw>0){const a2=sw,cx=520;
    txt('PCIe スイッチ：1 つの上流を、複数の下流に分ける',640,70,23,INK,{w:800,a:a2});
    K.cpuChip(110,360,{s:.9,a:a2,label:'CPU'});
    const up=[[170,360],[cx-84,360]];path(up,seg(u,9.2,10),BLUE,6,{a:a2,glow:BLUE,blur:10});txt('上流の接続',300,330,16,BLUE,{w:700,a:a2*seg(u,9.6,10.2)});
    K.switchBox(cx,360,{s:1.5,a:a2,t,label:'PCIe スイッチ'});
    const ds=[[910,170],[910,290],[910,430],[910,550]];
    ds.forEach((p,i)=>{const kk=seg(u,9.8+i*.3,10.6+i*.3);const pts=[[cx+84,360],[700,360],[700,p[1]],[p[0]-90,p[1]]];path(pts,kk,BLUE,4,{a:a2,glow:BLUE,blur:8});if(kk>.98)K.flowDots(pts,t+i*.2,BLUE,{n:3,speed:.3,r:3.4,a:a2});
      const ia=a2*seg(u,10.2+i*.3,11+i*.3);if(i<2){K.gpuCard(p[0],p[1],{s:1.2,a:ia,t});txt('GPU '+(i+1),p[0],p[1]+50,17,INK,{w:700,a:ia})}else if(i===2)K.node(p[0],p[1],170,60,'NIC',{col:BLUE,a:ia});else{K.nvme(p[0],p[1],{s:1.3,a:ia});txt('NVMe SSD',p[0],p[1]+38,17,INK,{w:700,a:ia})}});
    pill('GPU を多数載せるサーバーで、GPU や NIC をつなぐ',640,650,GOLD,{size:19,a:a2*seg(u,12,12.8)})}
  mi_note('図は説明用のイメージ（波の高さ・個数は絵の都合）',seg(u,1,1.6))},'cool');
cap(.4,4.4,'速度が上がると、信号は弱くなりやすい。');
cap(4.6,8.2,'リタイマが整え直して、届く距離を延ばします。');
cap(8.8,13.8,'PCIe スイッチは、1 つの上流を、複数の下流に分けます。');ev(2.7,'up');ev(3.9,'up');ev(5.1,'up');ev(6.3,'up');ev(10,'tick');

// ============================================================ 10. CXL：デバイスの型とプロトコル
scene(14,'CXL：デバイスの 3 つの型',TAG,(u,d,t)=>{K.bg('grid',t);
  const A=seg(u,.3,1);
  const cols=[['CXL.io',640],['CXL.cache',800],['CXL.mem',960]];
  txt('運ぶ内容の違う、3 つのプロトコル',800,92,19,INK,{w:700,a:A});
  cols.forEach((c,i)=>pill(c[0],c[1],140,[BLUE,TEAL,MI_C.cxl][i],{size:20,a:A*seg(u,.6+i*.2,1.2+i*.2)}));
  const rows=[
   {n:'Type 1',t:'メモリをもたない\nアクセラレータ',ex:'例：NIC',use:[1,1,0],t0:1.6,col:BLUE},
   {n:'Type 2',t:'メモリをもつ\nアクセラレータ',ex:'例：GPU・DPU',use:[1,1,1],t0:4.4,col:TEAL},
   {n:'Type 3',t:'メモリの拡張装置',ex:'帯域幅や容量を増やす・プーリング',use:[1,0,1],t0:7.2,col:MI_C.cxl}];
  rows.forEach((r,i)=>{const y=195+i*150,k=seg(u,r.t0,r.t0+.8);
    rr(50,y,500,128,14,{fill:'rgba(8,16,30,.9)',stroke:r.col,lw:2.4,a:A*k,glow:r.col,blur:10});
    txt(r.n,120,y+30,26,r.col,{w:900,a:A*k});
    if(i===0)K.node(120,y+90,110,42,'NIC',{col:BLUE,a:A*k});else if(i===1)K.gpuCard(120,y+88,{s:.66,a:A*k});else mi_box(120,y+88,96,40,A*k,{n:3});
    const ls=r.t.split('\n');ls.forEach((s,j)=>txt(s,330,y+38+j*30-(ls.length===1?-8:0),21,INK,{w:700,a:A*k}));
    K.fit(r.ex,330,y+(ls.length>1?102:90),210,16,DIM,{a:A*k});
    r.use.forEach((v,j)=>{const cx=cols[j][1],kk=seg(u,r.t0+.5+j*.15,r.t0+1+j*.15);rr(cx-60,y+12,120,104,12,{fill:'rgba(8,16,30,.6)',stroke:'rgba(147,160,181,.3)',lw:1.4,a:A*k});
      if(v){circ(cx,y+64,17*kk,[BLUE,TEAL,MI_C.cxl][j],{glow:[BLUE,TEAL,MI_C.cxl][j],blur:16,a:A});check(cx,y+65,19*kk,INK,A*kk)}else txt('－',cx,y+64,26,DIM,{a:A*k*.7})})});
  const ea=seg(u,10,10.8);
  pill('CXL は PCIe の言い換えではない',420,660,GOLD,{size:19,a:ea});
  pill('メモリの拡張・共有、キャッシュの一貫性も扱う',910,660,MI_C.cxl,{size:18,a:seg(u,11,11.8)});
  mi_note('型の区分は、団体の資料の表記',seg(u,1,1.6))},'cool');
cap(.4,4,'CXL の機器は、3 つの型に分かれます。');
cap(4.2,7,'Type 2 は、メモリをもつ。');
cap(7.2,10.2,'Type 3 は、メモリの拡張装置。');
cap(10.4,13.8,'CXL は PCIe の言い換えではない。');ev(1.8,'tick');ev(4.6,'tick');ev(7.4,'ok');ev(10.2,'tick');

// ============================================================ 11. CXL：メモリを足す・分け合う
scene(17,'CXL：メモリを足す、分け合う',TAG,(u,d,t)=>{K.bg('grid',t);
  const pb=seg(u,8.4,9.2),A=seg(u,.3,1),a1=A*(1-pb);
  if(a1>0){
    txt('DIMM のメモリに、拡張装置のメモリを足す',640,62,23,INK,{w:800,a:a1});
    const cp=[420,330];
    // DIMM（基板）
    for(let i=0;i<4;i++)K.dimm(160,200+i*62,{s:1.2,a:a1});txt('メモリ（DIMM）',160,452,17,INK,{w:700,a:a1});
    mi_road([[240,200],[340,200],[340,330],[368,330]],MI_C.mem,6,1,a1);mi_road([[240,262],[320,262],[320,330],[368,330]],MI_C.mem,6,1,a1);mi_road([[240,324],[368,324]],MI_C.mem,6,1,a1);mi_road([[240,386],[320,386],[320,336],[368,336]],MI_C.mem,6,1,a1);
    K.cpuChip(cp[0],cp[1],{s:1.2,a:a1,label:'CPU'});
    // CXL の道と箱
    const kl=seg(u,3.2,4.6),bxp=[760,330];
    mi_road([[cp[0]+50,cp[1]],[bxp[0]-110,bxp[1]]],MI_C.cxl,8,kl,a1,{dash:[10,8]});if(kl>.98)K.flowDots([[cp[0]+50,cp[1]],[bxp[0]-110,bxp[1]]],t,MI_C.cxl,{n:4,speed:.3,r:3.8,a:a1});
    txt('CXL',(cp[0]+bxp[0])/2-30,cp[1]-26,18,MI_C.cxl,{w:800,a:a1*kl});
    mi_box(bxp[0],bxp[1],200,104,a1*seg(u,2.6,3.6),{label:'メモリ拡張装置（Type 3）',sub:'CXL.io と CXL.mem を使う'});
    // 容量
    const cx=1070,cy0=470,bh=40,bw=130;txt('メモリの容量（イメージ）',cx,92,17,INK,{w:700,a:a1*seg(u,1.2,2)});
    for(let i=0;i<4;i++)rr(cx-bw/2,cy0-(i+1)*(bh+4),bw,bh,6,{fill:'rgba(10,42,50,.9)',stroke:TEAL,lw:2,a:a1*seg(u,1.4+i*.3,2+i*.3),glow:TEAL,blur:6});
    for(let i=0;i<4;i++)rr(cx-bw/2,cy0-(i+5)*(bh+4)-0,bw,bh,6,{fill:'rgba(26,16,48,.9)',stroke:MI_C.cxl,lw:2,a:a1*seg(u,4.8+i*.3,5.4+i*.3),glow:MI_C.cxl,blur:6});
    txt('DIMM のぶん',cx-bw/2-12,cy0-2*(bh+4),16,TEAL,{al:'right',w:700,a:a1*seg(u,2.2,3)});txt('足したぶん',cx-bw/2-12,cy0-6*(bh+4),16,MI_C.cxl,{al:'right',w:700,a:a1*seg(u,6.2,7)});
    pill('メモリの容量や帯域幅を、足す',640,610,MI_C.cxl,{size:20,a:a1*seg(u,6.6,7.4)})}
  if(pb>0){const a2=pb;
    txt('メモリプーリング：複数のサーバーが、容量を分け合う',640,62,23,INK,{w:800,a:a2});
    const sv=[[150,230,'サーバー A',GOLD],[150,360,'サーバー B',BLUE],[150,490,'サーバー C',GREEN]];
    const bx=[780,360],bw=380,bh=300;
    rr(bx[0]-bw/2,bx[1]-bh/2,bw,bh,16,{fill:'rgba(26,16,48,.92)',stroke:MI_C.cxl,lw:3,a:a2,glow:MI_C.cxl,blur:14});txt('メモリの箱（プール）',bx[0],bx[1]-bh/2-24,20,MI_C.cxl,{w:800,a:a2});
    // 割り当て（絵の都合）：A・B・C・空き。時刻で組み替える
    const S0=['A','A','A','B','B','C','F','F'],S1=['A','A','B','B','B','C','F','F'],S2=['A','A','B','B','B','C','C','C'],sw1=seg(u,11.6,12.4),sw2=seg(u,14,14.8);
    const cl={A:GOLD,B:BLUE,C:GREEN,F:'rgba(147,160,181,.45)'};
    const cols=4,rows=2,cw2=(bw-40)/cols,ch2=(bh-50)/rows,gx=bx[0]-bw/2+20,gy=bx[1]-bh/2+25;
    for(let i=0;i<8;i++){const r=Math.floor(i/cols),c=i%cols,ow=sw2>.5?S2[i]:sw1>.5?S1[i]:S0[i],ap=a2*seg(u,9.2+i*.1,9.8+i*.1);
      rr(gx+c*cw2+4,gy+r*ch2+4,cw2-8,ch2-8,8,{fill:'rgba(8,16,30,.9)',stroke:cl[ow],lw:ow==='F'?1.6:2.6,dash:ow==='F'?[6,6]:null,a:ap,glow:ow==='F'?null:cl[ow],blur:8});
      if(ow!=='F')rr(gx+c*cw2+10,gy+r*ch2+10,cw2-20,ch2-20,5,{fill:cl[ow],a:ap*.55});
      const f1=S0[i]!==S1[i]?seg(u,11.6,12.2)*(1-seg(u,12.2,12.8)):0,f2=S1[i]!==S2[i]?seg(u,14,14.6)*(1-seg(u,14.6,15.2)):0;
      if(f1>0.02)K.burst(gx+c*cw2+cw2/2,gy+r*ch2+ch2/2,clamp(seg(u,11.6,12.4)),'#fff',{r:34,a:a2});if(f2>0.02)K.burst(gx+c*cw2+cw2/2,gy+r*ch2+ch2/2,clamp(seg(u,14,14.8)),'#fff',{r:34,a:a2})}
    // 道（サーバーごとに 1 本）
    sv.forEach((s,i)=>{K.server(s[0],s[1],{s:.9,a:a2,label:s[2]});const pts=[[s[0]+62,s[1]],[bx[0]-bw/2,s[1]]];
      path(pts,seg(u,9+i*.3,10+i*.3),MI_C.cxl,4,{a:a2,glow:MI_C.cxl,blur:8,dash:[10,7]});if(seg(u,9+i*.3,10+i*.3)>.98)K.flowDots(pts,t+i*.3,s[3],{n:3,speed:.25,r:3.4,a:a2})});
    pill('A が 1 つ手放し、B が受け取る',bx[0],bx[1]+bh/2+40,INK,{size:17,a:a2*seg(u,11,11.6)*(1-seg(u,13.2,13.6)),tc:INK});
    pill('あいた分は、C へ',bx[0],bx[1]+bh/2+40,INK,{size:17,a:a2*seg(u,13.8,14.4)*(1-seg(u,15.6,16)),tc:INK});
    pill('CXL 3.0：プーリングと共有の強化を、機能に挙げる',640,650,MI_C.cxl,{size:18,a:a2*seg(u,14.8,15.6)})}
  mi_note('図は説明用のイメージ（マスの数・割り当ては絵の都合）',seg(u,1,1.6))},'cool');
cap(.4,5.8,'メモリの拡張装置を置き、CXL でつなぎます。');
cap(6,8.4,'容量も、帯域幅も、足せます。');
cap(8.8,13.2,'複数のサーバーが容量を分け合う。それがプーリング。');
cap(13.6,16.8,'CXL 3.0 は、その強化を挙げる。');ev(3.4,'whoosh');ev(5.4,'up');ev(9.6,'tick');ev(12,'ok');ev(14.2,'ok');

// ============================================================ 12. 世代の進み方（PCIe と CXL）
scene(13,'世代の進み方：PCIe と CXL',TAG,(u,d,t)=>{K.bg('grid',t);
  const A=seg(u,.3,1),X0=2021.6,X1=2026.4,pg=seg(u,1.2,8.2),xc=X0+(X1-X0)*pg;
  const P=K.plot(50,76,840,540,{xr:[X0,X1],yr:[0,300],xt:[2022,2023,2024,2025,2026],yt:[0,32,64,128,256],fx:v=>String(v),fy:v=>String(v),xl:'公表の時期（年）',yl:'1 レーンの転送速度（GT/s）',a:A});
  const pc=[[MI_YR(2022,1,11),MI_GT.p6,'PCIe 6.0'],[MI_YR(2025,6,11),MI_GT.p7,'PCIe 7.0'],[MI_YR(2025,8,5),MI_GT.p8,'PCIe 8.0（計画）']];
  const cx=[[MI_YR(2022,8,2),MI_CXLGT.c3,'CXL 3.0'],[MI_YR(2025,11,18),MI_CXLGT.c4,'CXL 4.0']];
  const ser=(pts,col,dash)=>{const k=clamp((xc-pts[0][0])/(pts[pts.length-1][0]-pts[0][0]));K.pts(P,pts.map(p=>[p[0],p[1]]),{k,col,lw:3.4,dash:dash||null,a:A})};
  K.hline(P,MI_GT.p5,{col:'rgba(127,168,245,.55)',k:seg(u,.8,1.8),a:A});txt('PCIe 5.0：'+MI_GT.p5,P.x0+12,P.Y(MI_GT.p5)-14,16,BLUE,{al:'left',w:700,a:A*seg(u,1.4,2.2)});
  ser(pc.slice(0,2),BLUE);ser(pc.slice(1,3),BLUE,[8,6]);ser(cx,MI_C.cxl);
  pc.forEach((p,i)=>{if(xc>=p[0]-.02)K.dot(P,p[0],p[1],{col:BLUE,label:p[2],at:i===2?'t':'t',r:i===2?6:7,a:A})});
  cx.forEach((p,i)=>{if(xc>=p[0]-.02)K.dot(P,p[0],p[1],{col:MI_C.cxl,label:p[2],at:'b',r:7,a:A})});
  // CXL 3.2：速度の記載なし
  const x32=MI_YR(2024,12,3);if(xc>=x32){const px=P.X(x32),py=P.Y(0);x.save();x.globalAlpha*=A;x.fillStyle=MI_C.cxl;x.shadowColor=MI_C.cxl;x.shadowBlur=10;x.beginPath();x.moveTo(px,py-16);x.lineTo(px+9,py-7);x.lineTo(px,py+2);x.lineTo(px-9,py-7);x.closePath();x.fill();x.restore();
    txt('CXL 3.2（速度の記載なし）',px,py-30,16,MI_C.cxl,{w:700,a:A})}
  // 2 倍
  const dd=(x1,y1,x2,y2,s,col,at)=>{if(xc>=x2){pill(s,(P.X(x1)+P.X(x2))/2,(P.Y(y1)+P.Y(y2))/2+at,col,{size:16,a:A*seg(xc,x2,x2+.12)})}};
  dd(pc[0][0],pc[0][1],pc[1][0],pc[1][1],'2 倍',BLUE,-30);dd(cx[0][0],cx[0][1],cx[1][0],cx[1][1],'2 倍',MI_C.cxl,34);dd(pc[1][0],pc[1][1],pc[2][0],pc[2][1],'2 倍',BLUE,-6);
  K.legend(P.x0+16,P.y0+10,[[BLUE,'PCIe'],[MI_C.cxl,'CXL']],{col:true,a:A});
  // 右の注
  const nt=[['PCIe 8.0',['2028 年までに','会員へ公開する計画','策定中で、中身は変わりうる'],BLUE,9],['CXL 4.0',['x2 の幅、最大 4 つのリタイマ','メモリの RAS の強化','以前の仕様と後方互換'],MI_C.cxl,10.4],['CXL 3.2',['メモリ装置の監視・管理','修復、セキュリティの拡張'],MI_C.cxl,11.6]];
  nt.forEach((n,i)=>{const y=150+i*150,k=seg(u,n[3],n[3]+.7);rr(925,y,320,128,12,{fill:'rgba(8,16,30,.9)',stroke:n[2],lw:2.2,a:A*k});rr(925,y,6,128,3,{fill:n[2],a:A*k});
    txt(n[0],1085,y+26,21,n[2],{w:800,a:A*k});n[1].forEach((s,j)=>K.fit(s,1085,y+60+j*24,300,17,INK,{a:A*k}))});
  mi_note('日付と速度は、各団体の発表の表記（5.0 の公表時期は示さない）',seg(u,1,1.6))},'cool');
cap(.4,5,'世代が進むたびに、1 レーンの速さが上がります。');
cap(5.2,9.4,'PCIe は、世代ごとに 2 倍に進んでいる。');
cap(9.6,12.8,'CXL も 64 から 128 へ。');ev(2.4,'tick');ev(4.4,'up');ev(7,'up');ev(8.2,'up');

// ============================================================ 13. 落とし穴：速度の言葉を混ぜない
scene(14,'落とし穴：速度の言葉を混ぜない',TAG,(u,d,t)=>{K.bg('grid',t);
  const A=seg(u,.3,1);
  const P3=[
   {x:50,u:'MT/s',c:TEAL,l1:'メモリの速度等級',l2:'DDR5-6400 → '+MI_DDR+' MT/s',k:'1 本の信号線の、転送の回数',type:'rate',t0:.8},
   {x:450,u:'GT/s',c:BLUE,l1:'PCIe・CXL の 1 レーン',l2:'PCIe 5.0 → '+MI_GT.p5+' GT/s',k:'1 レーンの、転送の回数',type:'rate',t0:2.4},
   {x:850,u:'GB/s',c:GOLD,l1:'帯域幅',l2:'PCIe 6.0 x16 → 最大 256 GB/s',k:'運べるデータの量',type:'vol',t0:4}];
  P3.forEach((p,i)=>{const k=seg(u,p.t0,p.t0+.8),ax=p.x+190;
    rr(p.x,110,380,370,16,{fill:'rgba(8,16,30,.88)',stroke:p.c,lw:2.4,a:A*k,glow:p.c,blur:10});
    K.mtxt(p.u,ax,170,58,p.c,{w:900,a:A*k,glow:p.c,blur:18});
    txt(p.l1,ax,232,21,INK,{w:700,a:A*k});K.fit(p.l2,ax,264,350,17,DIM,{a:A*k});
    pill(p.k,ax,308,p.c,{size:17,a:A*k});
    // 絵
    const y0=400,t1=Math.max(0,u-(p.t0+1));
    if(p.type==='rate'){rr(p.x+30,y0-24,320,48,8,{fill:'rgba(20,34,60,.8)',stroke:'rgba(147,160,181,.4)',lw:1.4,a:A*k});line(ax,y0-34,ax,y0+34,p.c,3,{a:A*k,glow:p.c,blur:8,dash:[5,5]});
      const sp=i===0?150:180,n=5;for(let c=0;c<n;c++){const q=((t1*sp/320)+c/n)%1;rr(p.x+30+q*320-12,y0-8,24,16,4,{fill:p.c,a:A*k*.9,glow:p.c,blur:6})}
      const cnt=Math.floor(t1*(i===0?3:2.4));K.mtxt(String(cnt),p.x+330,y0+44,26,p.c,{w:800,al:'right',a:A*k*seg(t1,.2,.6)});txt('回',p.x+345,y0+44,16,DIM,{al:'left',a:A*k*seg(t1,.2,.6)})}
    else{rr(p.x+40,y0-40,300,80,10,{fill:'rgba(8,16,30,.9)',stroke:'rgba(147,160,181,.45)',lw:1.6,a:A*k});const fill=ease(seg(t1,.2,3));for(let c=0;c<12;c++){const cc=c%6,rw=Math.floor(c/6),on=c/12<fill;rr(p.x+52+cc*47,y0-30+rw*34,40,28,5,{fill:on?GOLD:'rgba(8,16,30,.5)',stroke:on?GOLD:'rgba(147,160,181,.3)',lw:1.4,a:A*k*(on?.85:1),glow:on?GOLD:null,blur:6})}
      txt('量',p.x+330,y0+62,16,DIM,{al:'right',a:A*k*seg(t1,.2,.6)})}});
  const ne=seg(u,5.6,6.4);txt('≠',440,300,46,RED,{w:900,a:A*ne});txt('≠',840,300,46,RED,{w:900,a:A*ne});
  // 落とし穴の一覧
  const its=['回数（MT/s・GT/s）と、量（GB/s）を、混ぜない'];
  pill(its[0],640,540,GOLD,{size:21,a:A*seg(u,6.6,7.4)});
  mi_row(['世代とレーン数は、別','CXL は、PCIe の言い換えではない','形が x16 でも、配線は x8 のことが'],640,600,[BLUE,MI_C.cxl,RED],[seg(u,8.4,9.2),seg(u,9.6,10.4),seg(u,10.8,11.6)],17);
  pill('仕様表と構成表で、実際の値を確かめる',640,660,GREEN,{size:18,a:A*seg(u,12,12.8)});
  mi_note('絵は説明用のイメージ。256 GB/s は発表の表記',seg(u,1,1.6))},'cool');
cap(.4,5.8,'メモリは MT/s、PCIe と CXL は GT/s。回数です。');
cap(6,9.4,'GB/s は、運べる「量」。単位が違う。');
cap(9.6,13.6,'世代とレーン数も、x16 の配線も、別に確かめます。');ev(1,'tick');ev(2.6,'tick');ev(4.2,'tick');ev(5.8,'no');ev(8.6,'tick');

// ============================================================ 14. まとめ
scene(9,'',TAG,(u,d,t)=>{K.bg('grid',t,{dim:.2});K.recap(u,['DIMM の名前は、世代・速度等級・種類','PCIe の太さは、世代とレーンの数で決まる','CXL は、メモリを足し、分け合う','単位を混ぜず、構成と測定で確かめる'],{col:BLUE,t0:.6,step:1.2})},'bright');
cap(.4,5,'太さは、世代とレーンの数。メモリは、CXL で足せる。');
cap(5.4,8.8,'単位を混ぜず、構成表と測定で確かめます。');ev(.8,'tick');ev(2,'tick');ev(3.2,'tick');ev(4.4,'ok');

// ============================================================ 15. しめ
scene(14,'',TAG,(u,d,t)=>{endcard(u,t,'道の、太さと近さを見る。','メモリと相互接続：DIMM・PCIe・CXL');
  pill('しくみの説明です。構成は、製品の仕様書と、実際の測定で確かめます',640,480,GOLD,{size:19,a:seg(u,3,3.8)})},'bright');
cap(.8,7.4,'しくみの説明です。構成は、仕様書と測定で確かめます。');
cap(7.8,13.2,'メモリと相互接続。DIMM、PCIe、CXL。');ev(2,'big');ev(7.8,'ping');
