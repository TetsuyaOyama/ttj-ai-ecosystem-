// ファームウェアと起動 — 電源を入れてから、OS が立ち上がるまで（サーバーの講義 第20章。第19章の BMC、第25章の信頼の連鎖を補う）
// 筋：架空の 1 台を、電源を入れてから OS が動くまで、時間の帯で追う。
//     ファームウェアは部品ごと → 先に起きる BMC → 段の流れ（SEC・PEI・DXE・BDS）→ 起動先（ストレージ／ネットワーク）→ PXE と HTTP ブート
//     → 信頼の連鎖 → 設定のずれ → 更新（二重の領域、順序、少数から）→ 落とし穴。
// 数字は、本文にあるものだけ：20 台、最初の 2 台、再試行の上限 2 回（本文の演習・例）、UEFI 2.5（HTTP ブートの導入）。
//     時間の長さの数字は出さない（帯の長さはイメージ）。図の中の個数（6 台の並び、領域の数）は絵の都合：「図は説明用のイメージ」。
const TAG=['FIRMWARE BOOT',BLUE];

// ---- 前提（本文の演習。架空）：画面の数字はすべてここから ----
const FB_N=20, FB_TRIAL=2, FB_RETRY=2;
const FB_HOT='#F2704A';

// ---- 例の基板（架空の 1 台。前＝左、背面＝右）。割合は基板の中 0〜1 ----
const FB_BOX={x:150,y:118,w:980,h:380};
const FB_PARTS=[
 {id:'drv',kind:'hs',x:.012,y:.06,w:.075,h:.88,label:'SSD',col:GOLD2},
 {id:'fan',kind:'fan',x:.115,y:.06,w:.065,h:.88,n:4,label:'ファン'},
 {id:'m0a',kind:'dimm',x:.215,y:.05,w:.19,h:.40,n:6,label:'メモリ'},
 {id:'cpu0',kind:'cpu',x:.445,y:.05,w:.11,h:.40,label:'CPU 0'},
 {id:'m0b',kind:'dimm',x:.595,y:.05,w:.19,h:.40,n:6},
 {id:'m1a',kind:'dimm',x:.215,y:.55,w:.19,h:.40,n:6},
 {id:'cpu1',kind:'cpu',x:.445,y:.55,w:.11,h:.40,label:'CPU 1'},
 {id:'m1b',kind:'dimm',x:.595,y:.55,w:.19,h:.40,n:6},
 {id:'bmc',kind:'bmc',x:.62,y:.465,w:.06,h:.07,label:'BMC'},
 {id:'riser',kind:'slot',x:.81,y:.05,w:.05,h:.40,label:'拡張カード'},
 {id:'nic',kind:'nic',x:.875,y:.05,w:.11,h:.40,label:'NIC'},
 {id:'psu1',kind:'psu',x:.81,y:.56,w:.175,h:.17,label:'電源 1'},
 {id:'psu2',kind:'psu',x:.81,y:.78,w:.175,h:.17,label:'電源 2'}];
const FB_FLASH={x:.455,y:.47,w:.09,h:.06};          // UEFI ファームウェアの保存領域（自前で描く）
const FB_ALLFW=['flash','bmc','nic','drv','riser','psu1','psu2'];
const FB_MEM=['m0a','m0b','m1a','m1b'];
function fb_cfg(lab){return{parts:FB_PARTS.map(p=>(lab===true||(lab&&lab.includes(p.id)))?p:Object.assign({},p,{label:undefined}))}}
function fb_r(id,box){box=box||FB_BOX;const p=id==='flash'?FB_FLASH:FB_PARTS.find(q=>q.id===id);return[box.x+p.x*box.w,box.y+p.y*box.h,p.w*box.w,p.h*box.h]}
function fb_c(id,box){const r=fb_r(id,box);return[r[0]+r[2]/2,r[1]+r[3]/2]}
function fb_flash(box,lit,a,txtOn){const r=fb_r('flash',box),c=lit?GOLD:'rgba(147,160,181,.6)',al=a*(lit?1:.5);
 rr(r[0],r[1],r[2],r[3],3,{fill:'rgba(34,26,8,.96)',stroke:lit?GOLD:'rgba(147,160,181,.6)',lw:lit?2.4:1.6,a:al,glow:lit?GOLD:null,blur:12});
 for(let i=0;i<5;i++){const px=r[0]+r[2]*(i+.5)/5;line(px,r[1]-4,px,r[1],c,1.6,{a:al});line(px,r[1]+r[3],px,r[1]+r[3]+4,c,1.6,{a:al})}
 if(txtOn!==false&&r[3]>=20)txt('UEFI',r[0]+r[2]/2,r[1]+r[3]/2+1,14,lit?GOLD2:DIM,{w:800,a:al})}
// 基板（自前の保存領域つき）。o.hl に 'flash' を入れられる。o.labels：true／id の配列／false
function fb_board(t,o,box){o=o||{};box=box||FB_BOX;const oo=Object.assign({},o);delete oo.labels;delete oo.hl;if(t!==undefined)oo.t=t;
 const hl=o.hl;if(hl&&hl.length){const h2=hl.filter(s=>s!=='flash');oo.hl=h2.length?h2:['_']}
 const res=K.board(box.x,box.y,box.w,box.h,fb_cfg(o.labels),oo);
 fb_flash(box,hl&&hl.length?hl.includes('flash'):true,o.a??1,o.flashTxt);return res}
function fb_note(s,a){txt(s,1240,702,14,DIM,{al:'right',a})}
function fb_row(items,cx,y,cols,as,size){size=size||17;const ws=items.map(s=>tw(s,size,700)+26),gap=14,tot=ws.reduce((p,q)=>p+q,0)+gap*(items.length-1);let px=cx-tot/2;
 items.forEach((s,i)=>{pill(s,px+ws[i]/2,y,Array.isArray(cols)?cols[i]:cols,{size,a:as[i]});px+=ws[i]+gap})}
// 鎖の輪（2 つの輪がからむ）。中心で置く。k：0〜1
function fb_chain(px,py,col,k,a){a=a??1;if(k<=0)return;const w=40,h=24;
 rr(px-w+6,py-h/2,w,h,h/2,{stroke:col,lw:3.4,a:a*k,glow:col,blur:10});rr(px-6,py-h/2,w,h,h/2,{stroke:col,lw:3.4,a:a*k,glow:col,blur:10})}
// 稲妻（電源が落ちる）
function fb_bolt(px,py,s,col,a){x.save();x.globalAlpha*=a;x.translate(px,py);x.scale(s,s);x.beginPath();x.moveTo(6,-30);x.lineTo(-14,4);x.lineTo(-2,4);x.lineTo(-8,30);x.lineTo(14,-8);x.lineTo(2,-8);x.closePath();x.fillStyle=col;x.shadowColor=col;x.shadowBlur=14;x.fill();x.restore()}
// 保存領域の模式（チップ）。regs：[{label,col,fill(0〜1),state}]。左上で置く
function fb_chip(px,py,w,h,regs,a,hdr){rr(px,py,w,h,12,{fill:'rgba(8,16,30,.9)',stroke:'rgba(147,160,181,.7)',lw:2.4,a});
 for(let i=0;i<8;i++){const xx=px+30+i*(w-60)/7;line(xx,py-9,xx,py,'rgba(147,160,181,.7)',2.4,{a});line(xx,py+h,xx,py+h+9,'rgba(147,160,181,.7)',2.4,{a})}
 const n=regs.length,gap=14,m=16,rw=(w-2*m-gap*(n-1))/n;
 regs.forEach((g,i)=>{const rx=px+m+i*(rw+gap),ry=py+m+14,rh=h-2*m-14;
  rr(rx,ry,rw,rh,8,{fill:'rgba(8,16,30,.95)',stroke:g.col,lw:g.state==='bad'?3:2.4,a:a*(g.dim??1),glow:g.state==='ok'?g.col:null,blur:14});
  if(g.fill>0){rr(rx+4,ry+4,(rw-8)*g.fill,rh-8,5,{fill:g.fcol||GOLD,a:a*.55*(g.dim??1)})}
  K.fit(g.label,rx+rw/2,ry+rh/2-(g.sub?10:0),rw-16,18,INK,{w:700,a:a*(g.dim??1)});
  if(g.sub)K.fit(g.sub,rx+rw/2,ry+rh/2+14,rw-16,15,g.state==='bad'?RED:DIM,{w:600,a:a*(g.dim??1)})});
 if(hdr)txt(hdr,px+w/2,py-30,19,INK,{w:700,a})}

// ============================================================ 1. 題
scene(6,'',TAG,(u,d,t)=>{K.bg('room',t,{dim:.4});
 fb_board(t,{a:.5,labels:false,front:true},{x:300,y:392,w:680,h:285});
 title('ファームウェアと起動','電源を入れてから、OS が立ち上がるまで',seg(u,.4,1.4),{y:250,size:64,k:'計算サーバー',kc:BLUE})},'cool');
cap(.3,5.8,'電源を入れてから、OS が動くまで。その間を追います。');ev(.5,'ping');ev(3,'whoosh');

// ============================================================ 2. つかみ・例の前提：ファームウェアは部品ごとに入っている
const FB_FW=[['UEFI','UEFI',['flash'],BLUE],['BMC','BMC',['bmc'],GREEN],['NIC','NIC',['nic'],TEAL],['SSD','SSD',['drv'],GOLD],['拡張カード','GPU など',['riser'],'#B79CF2'],['電源ユニット','電源ユニット',['psu1','psu2'],GOLD2]];
scene(14,'例：架空の 1 台と、ファームウェア',TAG,(u,d,t)=>{K.bg('grid',t);
 const A=seg(u,.3,1.1),T0=2,ST=1.1,idx=Math.floor((u-T0)/ST);
 txt('この作品で追う例：架空の 1 台のサーバー',640,62,24,INK,{w:800,a:A});
 const all=u>=T0+6*ST+.2,hl=all?FB_ALLFW:(idx>=0?FB_FW[Math.min(5,idx)][2]:[]);
 fb_board(t,{a:A,hl,labels:['bmc','nic','drv','riser','psu1','cpu0'],front:true});
 const as=FB_FW.map((_,i)=>seg(u,T0+i*ST,T0+i*ST+.4));
 fb_row(FB_FW.map(f=>f[1]),640,570,FB_FW.map(f=>f[3]),as,19);
 // いまのひとつを強調する枠
 if(!all&&idx>=0&&idx<6){const f=FB_FW[idx];txt('ここにも、ファームウェア',640,520,20,f[3],{w:800,a:seg(u,T0+idx*ST,T0+idx*ST+.4)})}
 pill('どれも OS の外にあり、版を管理して更新する',640,640,GOLD,{size:20,a:seg(u,T0+6*ST+.4,T0+6*ST+1.2)});
 fb_note('図は説明用のイメージ（形・数・位置は製品で違う）',seg(u,1,1.6))},'cool');
cap(.4,3.8,'ファームウェアは、部品ごとに入っています。');
cap(4,8.8,'UEFI、BMC、NIC、SSD、GPU、電源にも。');
cap(9,13.4,'どれも OS の外にあり、版を管理して更新します。');
ev(2.1,'tick');ev(3.2,'tick');ev(4.3,'tick');ev(5.4,'tick');ev(6.5,'tick');ev(7.6,'tick');

// ============================================================ 3. BMC は、先に目を覚ましている
const FB_B3={x:140,y:150,w:860,h:330};
scene(15,'BMC は、先に起きている',TAG,(u,d,t)=>{K.bg('room',t,{dim:.35});
 const kz=seg(u,1,2.2)-seg(u,5,6.2),B=FB_B3,bc=fb_c('bmc',B),p1=fb_r('psu1',B),br=fb_r('bmc',B);
 const on=u>=10.8,hl=on?[]:['bmc','psu1','psu2'];
 const corY=bc[1],sx=p1[0]+p1[2]*.12,bx=br[0]+br[2]+2;
 const stand=[[sx,p1[1]],[sx,corY],[bx,corY]];
 const rem=[[bx,corY],[B.x+B.w,corY],[1180,corY]];
 const gy=B.y+B.h*.52+8,gx=p1[0]+p1[2]*.4;
 const cmd=[[br[0]+br[2]*.5,br[1]+br[3]],[br[0]+br[2]*.5,gy],[gx,gy],[gx,p1[1]]];
 K.camTo(kz,[640,360,1],[bc[0]+40,bc[1],1.55],()=>{
  fb_board(on?t:undefined,{hl,labels:['bmc','psu1','cpu0','nic'],front:false,a:seg(u,0,.6)});
  const ks=seg(u,2.4,4);path(stand,1,'rgba(147,160,181,.5)',3,{a:seg(u,2.2,2.6)});path(stand,ks,GOLD,3.6,{glow:GOLD});if(ks>.98)K.flowDots(stand,t,GOLD,{n:3,speed:.35,r:3.4});
  const bp=seg(u,3.6,4.4);if(bp>0)rr(br[0]-6,br[1]-6,br[2]+12,br[3]+12,6,{stroke:GREEN,lw:2.6,a:bp*(.7+.3*Math.sin(t*4)),glow:GREEN,blur:14});
  const kr=seg(u,6.4,8.4);if(kr>0){rr(B.x+B.w-4,corY-12,18,24,4,{fill:'rgba(14,44,48,.95)',stroke:TEAL,lw:2.4,a:seg(u,6.2,6.8),glow:TEAL,blur:8});
   path(rem,kr,TEAL,3.6,{glow:TEAL,dash:[9,6]});if(kr>.98)K.flowDots(rem,t,TEAL,{n:4,speed:.3,r:3.6,rev:true});
   K.laptop(1180,corY-6,{s:.62,a:seg(u,6.2,7)});txt('運用者',1180,corY+42,16,INK,{w:700,a:seg(u,6.6,7.2)})}
  const kc=seg(u,9.6,10.8);if(kc>0){path(cmd,kc,GOLD2,4,{glow:GOLD,dash:[10,6]});K.burst(cmd[3][0],cmd[3][1],seg(u,10.7,11.4),GOLD,{r:56})}
 });
 txt('本体の電源は、切れている',640,70,24,INK,{w:800,a:seg(u,.4,1)*(1-seg(u,10.4,11))});
 pill('補助の電力（待機）が、BMC に届く',640,590,GOLD,{size:20,a:seg(u,2.4,3.2)*(1-seg(u,4.8,5.4))});
 pill('多くの BMC は、すでに動いている',640,640,GREEN,{size:20,a:seg(u,3.8,4.6)*(1-seg(u,5,5.6))});
 pill('管理用の別の道（データの道とは別）',640,590,TEAL,{size:20,a:seg(u,7,7.8)*(1-seg(u,9.2,9.8))});
 pill('遠くから、状態を見る・電源を入れる',640,640,TEAL,{size:20,a:seg(u,7.6,8.4)*(1-seg(u,9.2,9.8))});
 pill('電源を入れる指示は、BMC から電源の制御へ',640,600,GOLD,{size:20,a:seg(u,10,10.8)*(1-seg(u,13.2,13.8))});
 pill('本体が動き出す',640,650,GREEN,{size:20,a:seg(u,11.6,12.4)});
 fb_note('図は説明用のイメージ（一般的な設計。製品で違う）',seg(u,1,1.6))},'cool');
cap(.4,4.6,'本体が止まっていても、多くの BMC は動きます。');
cap(4.8,9.4,'補助の電力で動き、遠くから状態を見られます。');
cap(9.6,14.4,'電源を入れる指示も、BMC から出せます。');
ev(2.8,'tick');ev(4,'ping');ev(7.2,'ping');ev(10.8,'start');ev(11.6,'wake');

// ============================================================ 4. 時間の流れ（帯の図）
// 帯の長さはイメージ（時間の数字は出さない）。段の名前と順番は、本文の通り。
const FB_PH=[ // [t0,t1,帯の札,段の名前,説明の行,光る部品]
 [0,.5,'BMC は起きている','BMC は、先に起きている',['本体が止まっていても、','動いている。'],['bmc']],
 [.5,2,'電源を入れる','電源を入れる指示',['BMC が、電源の制御へ','指示を出す。'],['bmc','psu1','psu2']],
 [2,3.5,'給電','電力が安定したら',['CPU が動き始める。'],['psu1','psu2','cpu0','cpu1']],
 [3.5,4.5,'SEC','SEC：最初の命令',['保存領域から命令を','読み始める。'],['cpu0','cpu1','flash']],
 [4.5,5.7,'PEI','PEI：メモリの準備',['メモリを使える状態にして、','次の段へ引き継ぐ。'],['cpu0','cpu1','m0a','m0b','m1a','m1b','flash']],
 [5.7,8,'DXE','DXE：機器の初期化と診断',['初期化の大部分を行う。','進捗と異常は BMC へ。'],['cpu0','cpu1','nic','riser','drv','fan','bmc','flash']],
 [8,9,'BDS','BDS：起動先を選ぶ',['設定された順序に従い、','起動する機器を決める。'],['flash','drv','nic']],
 [9,10.2,'ブートローダ','ブートローダへ',['制御を渡す。OS を','探して読み込む。'],['drv','cpu0','cpu1']],
 [10.2,12.01,'OS','OS が動き出す',['ここから、OS の','中の監視でも見る。'],[]]];
function fb_ph(v){for(const p of FB_PH)if(v>=p[0]&&v<p[1])return p;return FB_PH[FB_PH.length-1]}
const FB_G4={x:40,y:64,w:1200,h:300},FB_BX4={x:170,y:410,w:560,h:230};
scene(17,'時間の流れ：電源から OS まで',TAG,(u,d,t)=>{K.bg('grid',t);
 const A=seg(u,.3,1),k=seg(u,1.6,14.6),tv=k*12,ph=fb_ph(tv);
 const rows=[{name:'BMC',segs:[[0,12,GREEN,'待機の電力で動く。本体が止まっていても応じる（多くの BMC）']]},
  {name:'電源',segs:[[.5,2,GOLD,'電源 On'],[2,3.5,GOLD,'給電']]},
  {name:'UEFI',segs:[[3.5,4.5,BLUE,'SEC'],[4.5,5.7,TEAL,'PEI'],[5.7,8,TEAL,'DXE：初期化と診断'],[8,9,GOLD,'BDS']]},
  {name:'ブートローダ',segs:[[9,10.2,BLUE,'読み込み']]},
  {name:'OS',segs:[[10.2,12,GREEN,'OS が動き出す']]}];
 K.gantt(FB_G4.x,FB_G4.y,FB_G4.w,FB_G4.h,rows,k,{a:A,tr:[0,12],labW:200,ticks:[[.5,'電源を入れる'],[3.5,'ファームウェアの初期化'],[8,'起動先の選択'],[10.2,'OS へ']],fmt:v=>fb_ph(v)[2]});
 const hl=ph[5].length?ph[5]:undefined;
 fb_board(t,{a:A,hl,labels:['bmc','cpu0','m0a','nic','drv','psu1'],front:false,flashTxt:false},FB_BX4);
 // 段のカード
 const ca=seg(u,1.6,2.2);rr(900,410,340,230,14,{fill:'rgba(8,16,30,.9)',stroke:BLUE,lw:2.4,a:ca,glow:BLUE,blur:10});
 K.fit(ph[3],1070,448,310,21,GOLD2,{w:800,a:ca});
 ph[4].forEach((s,i)=>K.fit(s,1070,500+i*34,310,18,INK,{w:600,a:ca}));
 if(tv>=10.2)pill('起動の一連が、終わった',1070,600,GREEN,{size:17,a:seg(u,14.8,15.4)});
 const bz=seg(u,14.6,15.2);if(bz>0&&bz<1)K.burst(1070,440,bz,GREEN,{r:70});
 fb_note('帯の長さはイメージ（時間の数字は示さない）',seg(u,1,1.6))},'cool');
cap(.4,4.4,'電源から OS まで、段が順に進みます。');
cap(4.6,9,'先に BMC が起き、電源を入れ、CPU が動き出す。');
cap(9.2,13.6,'UEFI が初期化し、起動先を選び、ブートローダへ。');
cap(13.8,16.6,'帯の長さは、イメージです。');
ev(1.8,'tick');ev(3.6,'tick');ev(6.4,'tick');ev(9.4,'tick');ev(12.4,'tick');ev(14.8,'ok');

// ============================================================ 5. UEFI の中の段（SEC・PEI・DXE・BDS）と、異常のとき
const FB_B5={x:150,y:190,w:980,h:350};
scene(15,'UEFI の中：段を踏む',TAG,(u,d,t)=>{K.bg('grid',t);
 const A=seg(u,.3,1),bad=u>=8.6,S0=1,SS=1.6;        // 各段 1.6 秒
 const cur=bad?1.55:seg(u,S0,S0+4*SS)*4;
 K.steps(640,104,1140,[{label:'SEC',sub:'最初の命令',col:BLUE},{label:'PEI',sub:'メモリの準備',col:TEAL},{label:'DXE',sub:'機器の初期化',col:TEAL},{label:'BDS',sub:'起動先',col:GOLD}],cur,{t});
 const st=Math.min(3,Math.floor(cur));
 const HL=[['cpu0','cpu1','flash'],['cpu0','cpu1','m0a','m0b','m1a','m1b','flash'],['cpu0','cpu1','nic','riser','drv','fan','bmc','flash'],['flash','drv','nic']];
 let hl=cur>=4?undefined:HL[st];if(bad)hl=['cpu0','m0a','m0b','m1a','m1b','bmc','flash'];
 fb_board(t,{a:A,hl,labels:['bmc','cpu0','m0a','nic','drv'],front:true},FB_B5);
 const bc=fb_c('bmc',FB_B5),fc=fb_c('flash',FB_B5),link=[[fc[0]+30,fc[1]],[bc[0]-14,bc[1]]];
 if(!bad){
  const pei=seg(u,S0+SS+.3,S0+SS+.9)*(1-seg(u,S0+2*SS,S0+2*SS+.3));
  pill('メモリを使える状態にして、DXE へ引き継ぐ',640,590,TEAL,{size:19,a:pei});
  const dxe=seg(u,S0+2*SS+.2,S0+2*SS+.8)*(1-seg(u,S0+3*SS,S0+3*SS+.3));
  pill('自己診断（POST）：メモリや拡張機器が、正しく見えるか',640,590,TEAL,{size:19,a:dxe});
  const nk=seg(u,S0+2*SS+.8,S0+2*SS+1.4)*(1-seg(u,S0+3*SS,S0+3*SS+.3));
  if(nk>0){K.link(link,GOLD,{k:1,a:nk,arrow:1});pill('進捗と異常を知らせる',bc[0]+10,bc[1]+40,GOLD,{size:15,a:nk})}
  const bds=seg(u,S0+3*SS+.3,S0+3*SS+.9);pill('設定された順序で、起動先を選ぶ',640,590,GOLD,{size:19,a:bds})}
 else{
  txt('もし、メモリの設定が合わないと',640,622,21,RED,{w:800,a:seg(u,8.8,9.4)*(1-seg(u,12.2,12.8))});
  const r=fb_r('m1a',FB_B5),sh=r[3]/6;rr(r[0]-2,r[1]+r[3]-sh*2-1,r[2]+4,sh,4,{stroke:RED,lw:3,glow:RED,blur:12,a:seg(u,9.2,9.8)});
  K.cross(r[0]+r[2]/2,r[1]+r[3]/2,34,RED,seg(u,9.4,10));
  pill('PEI の段で止まる',r[0]+r[2]/2,568,RED,{size:17,a:seg(u,9.8,10.4)});
  const kk=seg(u,10.6,11.6);if(kk>0)K.link(link,GOLD,{k:kk,arrow:1});
  pill('BMC のログに残ることが多い（製品による）',bc[0]+90,568,GOLD,{size:17,a:seg(u,11.4,12.2)});
  pill('異常は、BMC のログや画面の表示に残る',640,622,GOLD,{size:19,a:seg(u,12.8,13.6)})}
 fb_note('図は説明用のイメージ',seg(u,1,1.6))},'cool');
cap(.4,3.8,'UEFI の中も、段を踏みます。');
cap(4,8.4,'メモリを整え、機器を初期化し、起動先を選ぶ。');
cap(8.6,11.8,'メモリの設定が合わないと、ここで止まる。');
cap(12,14.8,'BMC のログに残ることが多い。');
ev(1.6,'tick');ev(3.2,'tick');ev(4.8,'tick');ev(6.4,'tick');ev(9.8,'buzz');ev(11.6,'ping');

// ============================================================ 6. 起動先を選ぶ：ストレージか、ネットワークか
scene(13,'起動先を選ぶ',TAG,(u,d,t)=>{K.bg('grid',t);
 const A=seg(u,.3,1),d1=1-seg(u,5.4,6)*.0;
 K.node(150,360,210,92,'UEFI',{icon:'gear',col:GOLD,sub:'起動先を選ぶ',a:A});
 K.node(470,200,250,84,'ストレージ',{icon:'db',col:GOLD,sub:'機器の中の記憶装置',a:seg(u,.6,1.2),dim:seg(u,5.4,6)*.55});
 K.node(470,520,250,84,'ネットワーク',{icon:'cloud',col:TEAL,sub:'ブートサーバーから',a:seg(u,.9,1.5),dim:(1-seg(u,5.4,6))*.55});
 K.node(850,360,240,92,'ブートローダ',{icon:'doc',col:BLUE,sub:'OS を読み込む',a:seg(u,1.2,1.8)});
 K.node(1150,360,170,92,'OS',{icon:'laptop',col:GREEN,sub:'カーネル',a:seg(u,1.5,2.1)});
 const L1=[[255,360],[320,360],[320,200],[345,200]],L2=[[255,360],[320,360],[320,520],[345,520]];
 const M1=[[595,200],[690,200],[690,360],[730,360]],M2=[[595,520],[690,520],[690,360],[730,360]],O=[[970,360],[1060,360]];
 const g='rgba(147,160,181,.55)';
 K.link(L1,g,{k:seg(u,1.4,2.2),dim:1});K.link(L2,g,{k:seg(u,1.6,2.4),dim:1});K.link(M1,g,{k:seg(u,1.8,2.6),dim:1});K.link(M2,g,{k:seg(u,2,2.8),dim:1});K.link(O,g,{k:seg(u,2.2,3),dim:1});
 K.badge('1',300,166,GOLD,{r:17,fill:1,a:seg(u,2,2.6)});K.badge('2',300,554,TEAL,{r:17,fill:1,a:seg(u,2.2,2.8)});
 pill('起動の順序は、UEFI の設定で決める',360,84,GOLD,{size:19,a:seg(u,2,2.8)});
 const k1=seg(u,2.8,3.6),k1b=seg(u,3.5,4.3),k2=seg(u,5.6,6.4),k2b=seg(u,6.3,7.1),k3=seg(u,8.6,9.6);
 K.link(L1,GOLD,{k:k1,arrow:1,a:1-seg(u,5.4,6)*.6});K.link(M1,GOLD,{k:k1b,arrow:1,a:1-seg(u,5.4,6)*.6});if(k1b>.98&&u<5.6)K.flowDots(L1.concat(M1.slice(1)),t,GOLD,{n:4,speed:.25});
 pill('機器の中から起動するなら、ネットワークの手はない',470,268,GOLD,{size:16,a:seg(u,4.2,5)*(1-seg(u,5.6,6.2))});
 K.link(L2,TEAL,{k:k2,arrow:1});K.link(M2,TEAL,{k:k2b,arrow:1});if(k2b>.98&&u<8.8)K.flowDots(L2.concat(M2.slice(1)),t,TEAL,{n:4,speed:.25});
 pill('台数が多いときは、ネットワークで起動することがある',470,590,TEAL,{size:16,a:seg(u,6.6,7.4)*(1-seg(u,8.6,9.2))});
 K.link(O,GREEN,{k:k3,arrow:1});if(k3>.98)K.flowDots(O,t,GREEN,{n:3,speed:.3});
 pill('UEFI が制御を渡し、ブートローダが OS を読み込む',850,470,GREEN,{size:17,a:seg(u,9,9.8)});
 const bz=seg(u,9.8,10.4);if(bz>0&&bz<1)K.burst(1150,360,bz,GREEN,{r:64});
 fb_note('図は説明用のイメージ',seg(u,1,1.6))},'cool');
cap(.4,4,'UEFI は、設定の順序で起動先を選びます。');
cap(4.2,8.4,'機器の中のストレージか、ネットワークか。');
cap(8.6,12.4,'選んだ先のブートローダへ、制御を渡します。');
ev(2.2,'tick');ev(3.6,'tick');ev(6,'tick');ev(9.2,'whoosh');ev(10,'ok');

// ============================================================ 7. PXE と HTTP ブート
function fb_lane(u,t,y0,label,col,lines,ka,kb,note,nt,as){
 K.zone(40,y0,1200,238,label,col,{a:as,fill:'rgba(46,204,184,.04)',tabW:760});
 K.node(160,y0+128,190,76,'UEFI',{icon:'gear',col:GOLD,a:as});K.node(1090,y0+128,210,76,'ブートサーバー',{icon:'server',col,a:as});
 const y1=y0+98,y2=y0+158,P1=[[262,y1],[980,y1]],P2=[[980,y2],[262,y2]];
 K.link(P1,col,{k:ka,arrow:1});K.link(P2,GOLD,{k:kb,arrow:1});
 if(ka>.98)K.flowDots(P1,t,col,{n:4,speed:.2});if(kb>.98)K.flowDots(P2,t,GOLD,{n:4,speed:.2});
 pill(lines[0],620,y1-26,col,{size:17,a:seg(ka,.3,.8)});pill(lines[1],620,y2+26,GOLD,{size:17,a:seg(kb,.3,.8)});
 txt(note,640,y0+222,16,INK,{a:seg(u,nt,nt+.7)})}
scene(14,'ネットワークで起動する：PXE と HTTP ブート',TAG,(u,d,t)=>{K.bg('grid',t);
 fb_lane(u,t,70,'PXE：TFTP で起動ファイルを受け取る',TEAL,['DHCP：設定と起動ファイルの場所','TFTP：起動ファイル'],seg(u,1,2.2),seg(u,2.4,3.6),'TFTP は暗号化と認証がなく、遅く、損失に弱い（講演資料の説明）',3.8,seg(u,.3,1));
 fb_lane(u,t,330,'HTTP ブート：URL で指定し、HTTP で受け取る（UEFI 2.5 で導入）',BLUE,['DHCP（必要なら DNS も）','HTTP：起動ファイル（URL で指定）'],seg(u,5.2,6.4),seg(u,6.6,7.8),'HTTPS による保護と、TCP による確実な転送を使える（同じ資料の説明）',8,Math.max(.3*seg(u,.5,1.1),seg(u,4.4,5.2)));
 pill('OS が動く前の通信。保護の仕組みを、別に考える',640,640,GOLD,{size:19,a:seg(u,10.6,11.4)});
 fb_note('優劣の表ではありません。環境で選びます',seg(u,1,1.6))},'cool');
cap(.4,4.2,'ネットワーク起動の一つが、PXE です。');
cap(4.4,8.8,'もう一つは HTTP ブート。URL で指定します。');
cap(9,13.4,'どちらも OS の前の通信。保護は別に考えます。');
ev(1.8,'tick');ev(3.2,'tick');ev(6,'tick');ev(7.4,'tick');ev(11,'ping');

// ============================================================ 8. 信頼の連鎖（一般的な一例）
const FB_CH=[['信頼の起点','RoT',GOLD],['BMC','ファームウェア',GREEN],['UEFI','ファームウェア',BLUE],['ブートローダ','',TEAL],['OS','',GREEN]];
const FB_CX=i=>150+i*245;
scene(16,'信頼の連鎖：前の段が、次の段を確かめる',TAG,(u,d,t)=>{K.bg('grid',t);
 const FT=7.6,fail=seg(u,FT,FT+.8),y=290,T0=2.2,ST=1;
 txt('一般的な一例（つなぎ方は、製品で違う）',640,70,20,INK,{w:700,a:seg(u,.4,1)});
 FB_CH.forEach((n,i)=>{const a=seg(u,.5+i*.25,1.1+i*.25),bad=i===3?fail:0,dim=i===4?fail*.65:0;
  K.node(FB_CX(i),y,190,96,n[0],{col:bad>.5?RED:n[2],sub:n[1]||undefined,a,dim});
  if(i===3&&fail>.5)pill('許されない署名',FB_CX(3),y+78,RED,{size:16,a:fail})});
 for(let i=0;i<4;i++){const k=seg(u,T0+i*ST,T0+i*ST+.5),mx=(FB_CX(i)+FB_CX(i+1))/2,broken=i===2&&fail>.5,gone=i===3&&fail>.5;
  const a0=gone?(1-fail):1;line(FB_CX(i)+95,y,FB_CX(i+1)-95,y,'rgba(147,160,181,.4)',2.4,{dash:[6,6],a:seg(u,1.4,2)*a0});
  fb_chain(mx,y,broken?RED:GREEN,(broken?1:k)*(i>2?1-fail:1),a0);
  if(k>0&&!broken&&!gone)check(mx,y-38,22,GREEN,seg(k,.4,1));
  if(broken)K.cross(mx,y,40,RED,fail)}
 pill('前の段が、次の段を確かめてから渡す',640,166,GREEN,{size:20,a:seg(u,T0,T0+.8)*(1-seg(u,FT-.6,FT-.1))});
 const bz=seg(u,T0+4*ST-.4,T0+4*ST+.4);if(bz>0&&bz<1)K.burst(FB_CX(4),y,bz,GREEN,{r:64});
 pill('セキュアブートで、確かめに失敗すると',640,166,RED,{size:20,a:seg(u,FT-.2,FT+.4)});
 K.stamp('動かさない',FB_CX(3)+120,y-100,RED,seg(u,FT+.9,FT+1.4),{size:30,fade:seg(u,FT+4,FT+4.8)});
 pill('セキュアブート：許されたものだけを動かす',330,470,GREEN,{size:19,a:seg(u,FT+2,FT+2.8)});
 pill('計測ブート：止めずに、測定値を TPM に記録する',900,470,TEAL,{size:19,a:seg(u,FT+3.2,FT+4)});
 pill('許された鍵で署名された、弱点のある古い版は動く。版の管理と、動かしてはいけない一覧（dbx）の更新が要る',640,560,GOLD,{size:19,a:seg(u,FT+5,FT+5.8)});
 fb_note('図は説明用のイメージ',seg(u,1,1.6))},'tense');
cap(.4,4.4,'起動は信頼の連鎖。最初の 1 段だけは、信じます。');
cap(4.6,7.4,'確かめられた段が、次の段を確かめる。');
cap(7.6,11.8,'セキュアブートなら、失敗した先は動かしません。');
cap(12,15.4,'ただし、セキュアブートだけでは足りません。');
ev(2.4,'tick');ev(3.4,'tick');ev(4.4,'tick');ev(5.4,'ok');ev(8.2,'no');ev(8.8,'thud');

// ============================================================ 9. 設定の違いが、同じ機種の動きを変える
const FB_SX=[160,352,544,736,928,1120];
const FB_DRIFT={1:1,4:2};        // サーバー番号 → ずれた項目（図の都合。説明用のイメージ）
scene(14,'設定のずれが、動きを変える',TAG,(u,d,t)=>{K.bg('grid',t);
 const A=seg(u,.3,1),fix=seg(u,7.8,9),dr=seg(u,3,4)*(1-fix),ba=seg(u,4.4,5.2);
 pill('設定の項目の例：起動の順序・仮想化・電力',640,66,GOLD,{size:19,a:A});
 const ga=seg(u,7,7.8);K.gear(640,150,{s:.7,rot:t*.8,a:ga,label:'管理ツール',col:GOLD});
 FB_SX.forEach(sx=>K.link([[640,198],[sx,252]],GOLD,{k:seg(u,7.6,8.6),a:ga,lw:2.4,dots:2,t}));
 FB_SX.forEach((sx,i)=>{
  K.server(sx,322,{s:.8,a:A,t});
  for(let j=0;j<3;j++){const bad=FB_DRIFT[i]===j&&dr>0,cx=sx-30+j*30,cy=398;
   if(bad){circ(cx,cy,11,RED,{stroke:1,lw:3.4,a:dr,glow:RED});circ(cx,cy,11,GREEN,{a:.25*(1-dr)})}else circ(cx,cy,11,GREEN,{a:.9*A,glow:GREEN,blur:8})}
  const drifted=FB_DRIFT[i]!==undefined,len=drifted?(i===1?.46:.98):.74,w=124*(drifted?(.74+(len-.74)*dr):.74),bx=sx-62,by=486;
  rr(bx,by,124,22,6,{stroke:DIM,lw:1.6,a:A*ba});rr(bx+2,by+2,Math.max(0,w-4),18,4,{fill:drifted&&dr>.2?GOLD:TEAL,a:.85*ba})});
 txt('同じ OS・同じアプリでの、仕事の結果（イメージ）',640,452,18,INK,{w:700,a:ba});
 pill('そろっている',160,432,GREEN,{size:15,a:seg(u,1.2,1.8)*(1-seg(u,3,3.6))});
 pill('ずれた',352,432,RED,{size:15,a:dr>.5?1:0});pill('ずれた',928,432,RED,{size:15,a:dr>.5?1:0});
 pill('機器によって、動きが違う',640,552,RED,{size:20,a:seg(u,5.4,6.2)*(1-seg(u,7.4,8))});
 pill('管理インターフェースから、管理ツールで一括で、そろえる',640,600,GREEN,{size:20,a:seg(u,9.2,10)});
 pill('台数が少ないうちは、画面で 1 台ずつ。増えると、ずれが起きる',640,640,DIM,{size:17,a:seg(u,1.8,2.6)*(1-seg(u,4.4,5)),tc:INK});
 fb_note('図は説明用のイメージ（台数と、ずれの位置は絵の都合）',seg(u,1,1.6))},'cool');
cap(.4,4.2,'少ないうちは、画面で 1 台ずつ設定します。');
cap(4.4,7.4,'増えると、設定がずれていきます。');
cap(7.6,12.6,'そこで、管理インターフェースから一括でそろえます。');
ev(3.2,'buzz');ev(5.6,'no');ev(8,'whoosh');ev(9.4,'ok');

// ============================================================ 10. 更新の失敗と、二重化された領域
scene(14,'更新は失敗することがある',TAG,(u,d,t)=>{K.bg('paper',t);
 const A=seg(u,.3,1),wr=seg(u,3,5.6),cut=seg(u,5.6,6.1),after=seg(u,6.6,7.4);
 txt('更新は、途中で失敗することがある',640,60,24,INK,{w:800,a:A});
 fb_row(['途中で電源が落ちる','イメージが壊れている','版が合わない'],640,112,[RED,RED,RED],[seg(u,1,1.6),seg(u,1.3,1.9),seg(u,1.6,2.2)],17);
 const fk=Math.min(wr,.62);
 fb_chip(90,230,460,190,[{label:'いま動く版',col:GREEN,fill:fk,fcol:after>.5?RED:GOLD,state:after>.5?'bad':'ok',sub:after>.5?'こわれた':undefined}],A,'保存領域が 1 つ');
 fb_chip(730,230,460,190,[{label:'いま動く版',col:GREEN,state:'ok',sub:after>.5?'無傷':undefined},{label:'新しい版',col:TEAL,fill:fk,fcol:GOLD,state:after>.5?'bad':'',sub:after>.5?'こわれた':undefined}],A,'保存領域が 2 つ（二重化）');
 pill('新しい版を、書き込んでいる',320,470,GOLD,{size:17,a:seg(u,3,3.6)*(1-seg(u,5.6,6))});pill('別の領域に書く。動く版は、そのまま',960,470,GOLD,{size:17,a:seg(u,3.2,3.8)*(1-seg(u,5.6,6))});
 const bl=cut*(1-seg(u,6.8,7.2));if(bl>0){fb_bolt(320,325,1.3,RED,bl);fb_bolt(960,325,1.3,RED,bl)}
 pill('途中で電源が落ちた',640,330,RED,{size:19,a:seg(u,5.7,6.2)*(1-seg(u,7.6,8))});
 K.stamp('起動できない恐れ',320,500,RED,seg(u,7.8,8.3),{size:28});
 pill('動く版が残る。元の版へ戻せる（ロールバック）',960,490,GREEN,{size:19,a:seg(u,8.6,9.4)});
 pill('二重化の有無と、戻し方は、製品によって違う',640,590,GOLD,{size:20,a:seg(u,10.4,11.2)});
 fb_note('図は説明用のイメージ',seg(u,1,1.6))},'tense');
cap(.4,3.8,'更新は、失敗することがあります。');
cap(4,8.4,'途中で電源が落ちると、起動できなくなることも。');
cap(8.6,12.8,'領域を二重にして、動く版を残す設計があります。');
ev(2,'tick');ev(5.7,'buzz');ev(8,'no');ev(8.8,'ok');

// ============================================================ 11. 更新の順序（本文の演習。架空の 20 台）
scene(14,'更新の順序：BMC → UEFI → NIC',TAG,(u,d,t)=>{K.bg('paper',t);
 const A=seg(u,.3,1),wrong=u<8.4;
 txt('例：'+FB_N+' 台のサーバーの更新計画（架空）。ファームウェアは 3 種類',640,56,22,INK,{w:800,a:A});
 K.node(300,150,230,74,'BMC',{icon:'gear',col:GREEN,sub:'新しい版',a:seg(u,.6,1.2)});
 K.node(640,150,230,74,'UEFI',{col:BLUE,sub:'新しい版',a:seg(u,.9,1.5)});
 K.node(980,150,230,74,'NIC',{col:TEAL,sub:'新しい版',a:seg(u,1.2,1.8)});
 const ka=seg(u,2,3),kb=seg(u,3.2,4);
 K.link([[525,150],[416,150]],GOLD,{k:ka,arrow:1});pill('新しい BMC を前提にする',470,100,GOLD,{size:16,a:seg(ka,.4,1)});
 line(757,150,863,150,TEAL,3,{dash:[7,6],a:kb});pill('独立に更新できる',810,100,TEAL,{size:16,a:kb});
 const rowsW=[{name:'BMC',segs:[[3,6,GREEN,'更新']]},{name:'UEFI',segs:[[0,3,BLUE,'更新']]},{name:'NIC',segs:[[6,9,TEAL,'更新']]}];
 const rowsR=[{name:'BMC',segs:[[0,3,GREEN,'更新']]},{name:'UEFI',segs:[[3,6,BLUE,'更新']]},{name:'NIC',segs:[[6,9,TEAL,'更新']]}];
 const gk=wrong?seg(u,4.4,7.4):seg(u,8.8,11.6);
 const G=K.gantt(60,236,1160,270,wrong?rowsW:rowsR,gk,{a:seg(u,3,3.8),tr:[0,9],labW:150,ticks:[[0,'先に'],[9,'あとに']]});
 txt('UEFI を先に更新すると',640,216,19,RED,{w:800,a:wrong?seg(u,3.8,4.4):0});
 txt('BMC を先に更新すると',640,216,19,GREEN,{w:800,a:wrong?0:seg(u,8.6,9.2)});
 K.stamp('動かない恐れ',G.X(5.2),G.rowY(1),RED,wrong?seg(u,6.6,7.2):0,{size:26});
 pill('BMC → UEFI → NIC（NIC は先でも後でもよい）',640,548,GREEN,{size:20,a:seg(u,11.6,12.4)});
 pill('規格（Redfish）は更新の入口を決める。組合せの依存は、運用側が管理する',640,606,GOLD,{size:19,a:seg(u,12.4,13.2)});
 fb_note('本文の演習（架空の例）',seg(u,1,1.6))},'cool');
cap(.4,3.6,'順序は、依存で決まります。');
cap(3.8,7.6,'新しい UEFI は、新しい BMC が前提。');
cap(7.8,11.4,'だから BMC が先。NIC は先でも後でも。');
cap(11.6,13.8,'あとは、運用側が管理します。');
ev(2.2,'tick');ev(3.6,'tick');ev(6.8,'no');ev(9.2,'ok');ev(11.8,'ok');

// ============================================================ 12. 一括更新：少数から、段階的に
function fb_interp(v,pts){if(v<=pts[0][0])return pts[0][1];for(let i=1;i<pts.length;i++)if(v<=pts[i][0]){const q=(v-pts[i-1][0])/(pts[i][0]-pts[i-1][0]);return pts[i-1][1]+(pts[i][1]-pts[i-1][1])*q}return pts[pts.length-1][1]}
function fb_unit(px,py,st,a,t){const col=st==='ok'?GREEN:st==='upd'?GOLD:st==='bad'?RED:st==='rec'?TEAL:'rgba(147,160,181,.7)';
 rr(px,py,104,56,8,{fill:'rgba(8,16,30,.95)',stroke:col,lw:st==='idle'?1.8:2.8,a,glow:st==='idle'?null:col,blur:10});
 for(let i=0;i<3;i++)line(px+12,py+15+i*12,px+56,py+15+i*12,col,2.2,{a:a*.7});circ(px+86,py+17,3.6,col,{a});
 if(st==='ok')check(px+86,py+38,15,GREEN,a);if(st==='bad')K.cross(px+86,py+38,15,RED,a);
 if(st==='upd'){rr(px+10,py+46,84*(.5+.5*Math.sin(t*5)),5,2,{fill:GOLD,a})}}
scene(16,'一括更新：少数から、段階的に',TAG,(u,d,t)=>{K.bg('grid',t);
 const A=seg(u,.3,1),R2=10.6,run2=u>=R2;
 K.steps(640,96,1180,[{label:'対象の確認',sub:'版を調べる',col:TEAL},{label:'依存の確認',sub:'組合せ',col:TEAL},{label:'退避',sub:'戻せる備え',col:TEAL},{label:'更新',sub:'少数から',col:GOLD},{label:'再起動',sub:'必要なとき',col:GOLD},{label:'版の確認',sub:'版と動作',col:GREEN},{label:'記録',sub:'広げる',col:GREEN}],run2?3.4:fb_interp(u,[[1,0],[2.6,2],[4,3],[5.4,4],[6.4,5],[7.2,6],[9.6,7]]),{t});
 const st=i=>{
  if(!run2){
   if(u<2.6)return 'idle';if(u<4)return 'rec';
   if(i<FB_TRIAL)return u<5.4?'upd':(u<6.4?'rec':'ok');
   const w=Math.floor(i/2)-1,tt=7.2+w*.3;return u<tt?'idle':u<tt+.6?'upd':'ok'}
  const tt=R2+.8;if(i<FB_TRIAL)return u<tt?'idle':u<tt+1?'upd':(i===1?'bad':'ok');return 'idle'};
 for(let i=0;i<FB_N;i++){const c=i%10,r=Math.floor(i/10);fb_unit(66+c*116,210+r*84,st(i),A,t)}
 txt('サーバー '+FB_N+' 台（架空の例）',640,186,17,INK,{w:700,a:A});
 pill('最初の '+FB_TRIAL+' 台',172,386,GOLD,{size:16,a:seg(u,4.2,4.8)*(1-seg(u,7,7.6))});
 if(run2)pill('最初の '+FB_TRIAL+' 台',172,386,GOLD,{size:16,a:seg(u,R2+.4,R2+1)});
 pill('残りは、進めない',640,386,RED,{size:18,a:seg(u,R2+3,R2+3.6)});
 txt('もし、版が違う、または起動しない機器が 1 台でもあったら',640,424,19,RED,{w:700,a:seg(u,R2+1.6,R2+2.2)});
 pill('合格したら、残りへ段階的に',640,386,GREEN,{size:18,a:seg(u,6.6,7.4)*(1-seg(u,10,10.4))});
 const FL=[['不合格',RED,200],['元の版へ戻す',GOLD,230],['再試行（上限 '+FB_RETRY+' 回・例）',GOLD,290],['上限なら、止めて調査',RED,250]],FX=[150,410,720,1050];
 FL.forEach((f,i)=>{K.node(FX[i],540,f[2],64,f[0],{col:f[1],a:seg(u,R2+2.2+i*.45,R2+2.8+i*.45)});
  if(i<3)K.link([[FX[i]+f[2]/2+4,540],[FX[i+1]-FL[i+1][2]/2-4,540]],f[1],{k:seg(u,R2+2.6+i*.45,R2+3.2+i*.45),arrow:1})});
 fb_row(['待機中','更新中','確認できた','想定外'],640,470,[DIM,GOLD,GREEN,RED],[seg(u,1.4,2),seg(u,1.5,2.1),seg(u,1.6,2.2),seg(u,1.7,2.3)].map(v=>v*(1-seg(u,R2+2,R2+2.4))),16);
 pill('上限の回数は、運用で決める',640,624,DIM,{size:16,a:seg(u,R2+4.6,R2+5.2),tc:INK});
 fb_note('図は説明用のイメージ（台数の並びは絵の都合）',seg(u,1,1.6))},'cool');
cap(.4,3.8,'まず、いまの版と設定を記録します。');
cap(4,7.6,'少数で更新し、版と動作を見ます。');
cap(7.8,10.4,'合格したら、残りへ広げます。');
cap(10.8,15.4,'1 台でも想定外なら、止めて調べます。');
ev(2.8,'tick');ev(4.2,'tick');ev(6.4,'ok');ev(8,'tick');ev(12.2,'buzz');ev(13.4,'no');

// ============================================================ 13. 落とし穴
scene(14,'落とし穴：「完了」と、電源の更新',TAG,(u,d,t)=>{K.bg('paper',t);
 const A=seg(u,.3,1),rb=seg(u,5.4,6.4);
 K.zone(50,90,580,470,'更新が「完了」でも',GOLD,{a:A,fill:'rgba(217,184,74,.04)'});
 K.zone(660,90,570,470,'電源ユニットは、1 台ずつ',GOLD,{a:seg(u,.5,1.1),fill:'rgba(217,184,74,.04)'});
 const c1=seg(u,1,1.6),c2=seg(u,2.2,2.8),c3=seg(u,3.4,4);
 rr(100,160,480,66,12,{fill:'rgba(8,16,30,.94)',stroke:GREEN,lw:2.6,a:c1,glow:GREEN,blur:10});txt('更新の表示：完了',340,193,23,GREEN,{w:800,a:c1});
 rr(100,262,480,66,12,{fill:'rgba(8,16,30,.94)',stroke:rb>.5?GREEN:RED,lw:2.6,a:c2,glow:rb>.5?GREEN:RED,blur:10});txt(rb>.5?'いま動いている版：新しい版':'いま動いている版：まだ古い版',340,295,23,rb>.5?GREEN:RED,{w:800,a:c2});
 rr(100,364,480,56,12,{fill:'rgba(8,16,30,.94)',stroke:GOLD,lw:2.2,a:c3});txt('適用が「再起動のとき」の設定なら',340,392,20,GOLD,{w:700,a:c3});
 K.gear(300,478,{s:.5,rot:t*(rb>0&&rb<1?3:0),a:seg(u,4.4,5)});txt('再起動',360,478,19,INK,{w:700,a:seg(u,4.4,5),al:'left'});
 pill('更新のあとは、版を読み直す（Redfish で読める）',340,530,GREEN,{size:18,a:seg(u,6.8,7.6)});
 // 右：同時に更新 → 両方止まる／1 台ずつ
 const pa=seg(u,1.2,1.8),bad0=2.6,bad1=4.4,badEnd=6.6,g0=7.2;
 const s1=u<bad0?'on':u<badEnd?(u<bad1?'upd':'dead'):u<g0?'on':(u<8.8?'upd':'on'),s2=u<bad0?'on':u<badEnd?(u<bad1?'upd':'dead'):u<g0?'on':(u<8.8?'on':u<10.2?'upd':'on');
 const dead=s=>s==='dead',pul=s=>s==='upd';
 K.psu(800,260,{s:1.4,label:'電源 1',on:dead(s1)?.3:1,t:dead(s1)?undefined:t,a:pa});K.psu(1090,260,{s:1.4,label:'電源 2',on:dead(s2)?.3:1,t:dead(s2)?undefined:t,a:pa});
 [[800,s1],[1090,s2]].forEach(q=>{if(pul(q[1]))ring(q[0],260,66+6*Math.sin(t*6),GOLD,.9,3)});
 if(u>=bad0&&u<badEnd)pill('同時に更新',945,380,GOLD,{size:18,a:seg(u,bad0,bad0+.6)});
 if(u>=bad1&&u<badEnd){K.cross(800,260,46,RED,seg(u,bad1,bad1+.4));K.cross(1090,260,46,RED,seg(u,bad1,bad1+.4));pill('両方止まる恐れ',945,440,RED,{size:19,a:seg(u,bad1+.3,bad1+.9)})}
 if(u>=g0){pill('1 台ずつ更新',945,380,GREEN,{size:18,a:seg(u,g0,g0+.6)});K.badge(u<8.8?'1':'2',u<8.8?800:1090,360,GREEN,{r:16,fill:1,a:seg(u,g0+.2,g0+.8)});
  pill('冗長でも、同時に更新しない',945,440,GREEN,{size:18,a:seg(u,9.6,10.4)})}
 pill('仕様の名前（UEFI）と、画面の呼び名（BIOS）は、分けて読む',640,620,INK,{size:18,a:seg(u,10.6,11.4),tc:INK});
 fb_note('図は説明用のイメージ',seg(u,1,1.6))},'tense');
cap(.4,4,'「完了」でも、古い版が動くことがある。');
cap(4.2,7.2,'適用が再起動のときなら、まだ古い。');
cap(7.4,10.4,'冗長な電源は、同時に更新しません。');
cap(10.6,13.4,'「BIOS」の呼び名にも注意。');
ev(1.2,'tick');ev(2.4,'buzz');ev(4.6,'no');ev(5.6,'ok');ev(7.6,'tick');ev(9.8,'ok');

// ============================================================ 14. まとめ
scene(8,'',TAG,(u,d,t)=>{K.bg('grid',t,{dim:.2});K.recap(u,['ファームウェアは部品ごと。先に起きるのは BMC','SEC・PEI・DXE・BDS と進み、OS へ渡す','信頼の起点から、前の段が次の段を確かめる','更新は、順序・少数から・戻し方・版の確認'],{col:BLUE,t0:.6,step:1.3})},'bright');
cap(.3,4.6,'段を踏み、確かめながら、渡されます。');
cap(4.8,7.8,'更新は、順序と戻し方から。');ev(.8,'tick');ev(2.1,'tick');ev(3.4,'tick');ev(4.7,'ok');

// ============================================================ 15. しめ
scene(14,'',TAG,(u,d,t)=>{endcard(u,t,'段を踏んで、確かめて、渡す。','ファームウェアと起動：電源を入れてから、OS が立ち上がるまで');
 pill('しくみの説明です。更新や設定の作業は、メーカーの資料と現場の手順に従います',640,480,GOLD,{size:19,a:seg(u,3,3.8)})},'bright');
cap(.8,7.4,'しくみの説明です。実際の作業は、メーカーの資料に従います。');
cap(7.8,13.2,'ファームウェアと起動。電源から、OS まで。');ev(2,'big');ev(7.8,'ping');
