// クルマからサーバーまで — 1台の通信が、相手に届くまで（通信の講義室 31 章）
// 筋：1 台のクルマが送る試験メッセージを、端から端まで 1 本の長い道として追う。カメラが道に沿って左から右へ進み、
//     区間ごとに「だれの受け持ちか」「住所や形がどう変わるか」「何を確かめるか」を見せ、最後に引いて全体を 1 枚で見せる。
const TAG=['CAR TO SERVER','#6FC8F0'];
const CB='#6FC8F0';
const ctv_C={car:180,cell:450,core:750,gw:1050,nat:1350,fw:1620,srv:1950,Y:400};
const ctv_O={tcu:TEAL,mno:GOLD,oem:GREEN};
const ctv_OV2=[1075,470,.62],ctv_OV=[1075,577,.62];
const ctv_ST=[['car',180,60],['cell',450,42],['core',750,60],['gw',1050,55],['nat',1350,60],['fw',1620,45],['srv',1950,60]];

// 世界（道）の全体。o.f：明るく見せる駅の id（省くと全部）、o.a：駅ごとの濃さ、o.reach：道が光る先の x、o.lab：駅の名前を出すか
function ctv_camTo(k,A,B,fn){const e=ease(k),c=[A[0]+(B[0]-A[0])*e,A[1]+(B[1]-A[1])*e,A[2]+(B[2]-A[2])*e];K.cam(c[0],c[1],c[2],()=>fn(c))}
function ctv_zone(px,py,w,h,label,col,a,fill){if(label.trim())K.zone(px,py,w,h,label,col,{a,fill});else rr(px,py,w,h,16,{stroke:col,lw:2,dash:[9,8],fill,a:a*.7})}
function ctv_cam3(k1,k2,A,B,C,fn){const e1=ease(k1),e2=ease(k2),m=(P,Q,e)=>[0,1,2].map(i=>P[i]+(Q[i]-P[i])*e),c=m(m(A,B,e1),C,e2);K.cam(c[0],c[1],c[2],()=>fn(c))}
function ctv_world(u,t,o){o=o||{};const f=o.f,Y=ctv_C.Y,za=o.za??1,cam=o.cam;
  // 画面の外に出る名前は描かない（引いているときは、駅の名前を世界では描かない）
  const vis=wx=>!cam||(cam[2]>=.9&&Math.abs((wx-cam[0])*cam[2])<570);
  const zv=px=>!cam||(cam[2]>=.9&&(px-cam[0])*cam[2]+640>10&&(px-cam[0])*cam[2]+640<1000);
  const lab=o.lab!==false,zl=o.zl!==false;
  const A=id=>(o.a&&o.a[id]!=null)?o.a[id]:(f?(f.indexOf(id)>=0?1:.4):1);
  ctv_zone(60,190,240,350,zl&&zv(60)?'クルマ側':' ',TEAL,za*.9,'rgba(92,195,199,.04)');
  ctv_zone(330,190,930,350,zl&&zv(330)?'通信事業者の網':' ',GOLD,za*.9,'rgba(217,184,74,.035)');
  ctv_zone(1275,190,150,350,zl&&zv(1275)?'境目':' ','#F2A65A',za*.9,'rgba(242,166,90,.05)');
  ctv_zone(1440,190,640,350,zl&&zv(1440)?'自動車メーカー':' ',GREEN,za*.9,'rgba(143,211,166,.035)');
  const reach=o.reach??0;
  for(let i=0;i<6;i++){const a=ctv_ST[i][1]+ctv_ST[i][2]+8,b=ctv_ST[i+1][1]-ctv_ST[i+1][2]-8;
    K.link([[a,Y],[b,Y]],CB,{dim:1,a:.8});
    if(reach>a)K.link([[a,Y],[b,Y]],CB,{k:clamp((reach-a)/(b-a)),lw:4})}
  const L=(s,x)=>(lab&&vis(x))?s:'';
  K.tcu(180,Y,{s:1,label:L('クルマ',180),sub:L('通信機（TCU）',180),a:A('car'),on:o.tcuOn??1,t});
  if(o.sim)K.sim(180,292,{kind:'esim',s:.7,label:L('eUICC',180),on:o.simOn??1,a:A('car')});
  K.cell(450,Y,{s:1,label:L('基地局',450),a:A('cell')});
  K.rack(750,Y,{s:.85,label:L('コア網',750),sub:L('登録・認証',750),a:A('core'),t});
  K.router(1050,Y,{s:1,label:L('出口の装置',1050),sub:L('APN/DNN',1050),a:A('gw'),t});
  K.gear(1350,Y,{s:.85,label:L('NAT・閉域',1350),a:A('nat'),rot:t*.6});
  K.firewall(1620,Y,{s:.9,k:1,label:L('守りの壁',1620),sub:L('メーカー側のFW',1620),a:A('fw'),t});
  K.server(1950,Y,{s:1.1,label:L('サーバー',1950),sub:L('自動車メーカー',1950),a:A('srv'),t});
  if(o.dns)K.node(750,236,150,56,'DNS',{icon:'loupe',col:BLUE,sub:'名前→住所',led:GREEN,a:o.dns})}

// 運ばれる 1 通（試験メッセージ）
function ctv_msg(px,py,o){o=o||{};const a=o.a??1,col=o.col||GOLD2;
  rr(px-13,py-10,26,20,4,{fill:'#2a2110',stroke:col,lw:2.5,a,glow:col});line(px-13,py-2,px+13,py-2,col,1.5,{a:a*.7});
  if(o.label)pill(o.label,px,py-(o.dy||34),col,{size:o.size||16,a})}

// 世界の点 → 画面の点（カメラ固定のとき）
function ctv_s(cam,wx,wy){return[640+(wx-cam[0])*cam[2],360+(wy-cam[1])*cam[2]]}

// 引いたときの、駅と領域の名前（画面の字。世界の字は縮むので）
function ctv_ovl(cam,a,o){o=o||{};
  const nm=[['car','クルマ'],['cell','基地局'],['core','コア網'],['gw','出口の装置'],['nat','NAT・閉域'],['fw','守りの壁'],['srv','サーバー']];
  if(o.st!==false)nm.forEach((n,i)=>{const p=ctv_s(cam,ctv_ST[i][1],ctv_C.Y);txt(n[1],p[0],p[1]+48,17,INK,{w:700,a:a*(o.sa??1)})});
  if(o.zn!==false){[['クルマ側',180,TEAL],['通信事業者の網',795,GOLD],['境目',1350,'#F2A65A'],['自動車メーカー',1760,GREEN]].forEach(z=>{const p=ctv_s(cam,z[1],190);pill(z[0],p[0],p[1]+4,z[2],{size:16,a:a*(o.za??1)})})}}

// 上の道しるべ（8 つの段）
function ctv_strip(cur,a){a=a??1;const N=['起動','セル','登録','接続','経路','関所','TLS','アプリ'];
  N.forEach((n,i)=>{const px=48+i*128,on=cur>=i+1&&cur<i+2,dn=cur>=i+2;
    circ(px,58,13,on?CB:dn?'#3f7f9a':'#1b2740',{glow:on?CB:null,a});
    if(dn)check(px,58,12,'#fff',a);else txt(String(i+1),px,59,14,on?'#041018':DIM,{w:900,a});
    txt(n,px+22,58,16,on?'#fff':dn?'#9fc4d4':DIM,{al:'left',w:on?900:700,a})})}

// 右下の「受け持ち」の札。list は ['tcu','mno','oem'] のうち明るくするもの
function ctv_own(list,a){const N=[['tcu','クルマ（TCU）'],['mno','通信事業者'],['oem','自動車メーカー']];
  const ws=N.map(n=>tw(n[1],16,700)+28),gap=12,tot=ws.reduce((p,q)=>p+q,0)+gap*2;let px=1240-tot;
  txt('受け持ち',px-10,640,16,DIM,{al:'right',w:700,a});
  N.forEach((n,i)=>{const on=list.indexOf(n[0])>=0,c=ctv_O[n[0]];
    rr(px,624,ws[i],32,16,{fill:on?'rgba(6,12,24,.92)':'rgba(6,12,24,.5)',stroke:c,lw:on?2.5:1.5,a:a*(on?1:.35),glow:on?c:null,blur:12});
    txt(n[1],px+ws[i]/2,641,16,on?INK:DIM,{w:700,a:a*(on?1:.5)});px+=ws[i]+gap})}

// ============================================================ 1. 題
scene(6,'',TAG,(u,d,t)=>{K.bg('night',t);
  K.tcu(200,470,{s:1.2,a:seg(u,.2,.8)});K.server(1080,470,{s:1.3,a:seg(u,.5,1.1)});
  const R=[[285,470],[560,470],[800,470],[985,470]];
  K.link(R,CB,{k:seg(u,1.4,3.4)});K.flowDots(R,t,GOLD2,{n:6,a:seg(u,3.4,4)});
  title('クルマからサーバーまで','1台の通信が、相手に届くまで',seg(u,.4,1.4),{y:210,size:72,k:'通信の講義室 第31章',kc:CB})},'cool');
cap(.6,5.8,'クルマの通信が、サーバーに届くまでの道を追います。');ev(.5,'ping');ev(3,'whoosh');

// ============================================================ 2. つかみ：IPが取れても、届いたとは限らない
scene(14,'IPが取れた。でも、届いたのか',TAG,(u,d,t)=>{K.bg('night',t);
  const p=seg(u,1.5,5.5),mx=240+p*810;
  K.cam(1075,470,.62,()=>{
    ctv_world(u,t,{lab:false,zl:false,za:seg(u,8.2,9),reach:u<5.6?mx:1050,a:{srv:.5+.5*seg(u,8,9)}});
    if(p>0&&p<1)ctv_msg(mx,400,{});
    if(u>5.6){const q=Math.min(1,(u-5.6)/1.5);K.rings(1050,400,t,GREEN,{n:2,max:50,a:1-q,clip:[995,345,110,110]})}});
  ctv_ovl(ctv_OV2,seg(u,.6,1.2),{zn:false});
  ctv_ovl(ctv_OV2,seg(u,8.2,9),{st:false});
  const g=ctv_s(ctv_OV2,1050,400),sv=ctv_s(ctv_OV2,1950,400);
  const c1=seg(u,5.6,6.2);if(c1>0){check(g[0],g[1]-64,26,GREEN,c1);pill('IP取得成功',g[0],g[1]-100,GREEN,{size:17,a:c1})}
  const q1=seg(u,6.6,7.2);if(q1>0){K.badge('?',sv[0],sv[1]-62,RED,{r:20,fill:1,a:q1});pill('届いた？',sv[0],sv[1]-100,RED,{size:17,a:q1})}
  const a2=seg(u,8.6,9.4);
  pill('IP取得成功',380,560,GREEN,{size:22,a:a2});txt('≠',640,560,48,INK,{w:900,a:a2});pill('サーバーに届いた',900,560,RED,{size:22,a:a2});
  },'cool');
cap(.5,6.4,'IPアドレスが取れた。でも、サーバーに届いたとは限らない。');
cap(6.8,11.8,'道の途中には、受け持ちのちがう区間が続きます。');
cap(12,13.9,'まずは、クルマの中から。');ev(1.5,'whoosh');ev(5.6,'ok');ev(6.8,'no');ev(8.4,'ping');

// ============================================================ 3. 起動とセル（段 1・2）
scene(14,'クルマの中と、セルの発見',TAG,(u,d,t)=>{K.bg('grid',t);
  const on1=seg(u,2.8,4.2),reach=ctv_C.car+60+(ctv_C.cell-ctv_C.car-100)*seg(u,10,12.2);
  ctv_camTo(seg(u,0,2.6),ctv_OV2,[315,380,1],(cam)=>{
    ctv_world(u,t,{cam,f:['car','cell'],sim:1,simOn:on1,tcuOn:on1,reach:u>10?reach:0});
    const a1=seg(u,4.4,5);pill('プロファイルと識別子を確認',180,240,TEAL,{size:16,a:a1});
    if(u>4.6)check(236,292,22,GREEN,seg(u,4.6,5.2));
    if(u>6&&u<12.5)K.rings(180,400,t,TEAL,{n:3,max:230,a:seg(u,6,6.6)*(1-seg(u,11.6,12.5)),clip:[128,350,104,104]});
    pill('RATと周波数で、セルを探す',420,300,TEAL,{size:16,a:seg(u,6.4,7)*(1-seg(u,10,10.6))});
    const b=seg(u,10,10.8);if(b>0&&b<1)K.burst(450,380,b,GREEN,{r:60});
    pill('許可された網（PLMN）を選ぶ',520,300,GOLD,{size:16,a:seg(u,10.4,11)})});
  ctv_strip(u>6?2:1,seg(u,2.6,3.2));ctv_own(['tcu','mno'],seg(u,3,3.6));
  K.lower('成功の証跡：SIM/eUICCを認識','次に確認：有効プロファイル、PIN状態、対応RAT',seg(u,4.8,5.6),{col:CB});
  },'cool');
cap(.5,5.5,'まず、クルマの中。通信機がSIMを認識します。');
cap(5.8,10.8,'次に、電波でセルを探し、許可された網を選びます。');
cap(11,13.9,'ここは、クルマと事業者の受け持ち。');ev(3,'start');ev(4.6,'ok');ev(6.2,'blip');ev(10.2,'ok');

// ============================================================ 4. 登録と認証（段 3）
scene(13,'登録と認証',TAG,(u,d,t)=>{K.bg('room',t,{dim:.3});
  const p=seg(u,1.6,6),mx=240+p*(690-240);
  ctv_camTo(seg(u,0,2.2),[315,380,1],[470,380,1],(cam)=>{
    ctv_world(u,t,{cam,f:['car','cell','core'],reach:mx,sim:0});
    pill('LTE → EPS の登録',750,262,BLUE,{size:16,a:seg(u,.8,1.4)});pill('5G SA → 5GS の登録',750,306,TEAL,{size:16,a:seg(u,1.2,1.8)});
    if(p>0&&p<1)ctv_msg(mx,400,{label:'登録・認証'});
    const b=seg(u,6,6.8);if(b>0&&b<1)K.burst(750,400,b,GREEN,{r:70});
    pill('要求と拒否の理由を記録',450,505,GOLD,{size:16,a:seg(u,8.2,8.8)});
    if(u>6.4){check(750,520-0,22,GREEN,seg(u,6.4,7));pill('登録成功',750,558,GREEN,{size:17,a:seg(u,6.6,7.2)})}});
  ctv_strip(3,1);ctv_own(['mno','tcu'],seg(u,.4,1));
  K.lower('成功の証跡：登録成功','次に確認：対象APN/DNNのセッション確立',seg(u,7,7.8),{col:CB});
  },'cool');
cap(.5,5.5,'つぎは登録。LTEなら「EPS」、5G SAなら「5GS」。');
cap(5.8,10.2,'登録と認証を進め、要求と拒否の理由を記録します。');
cap(10.4,12.9,'受け持ちは、通信事業者とクルマ。');ev(1.6,'up');ev(6,'big');ev(6.6,'ok');

// ============================================================ 5. データ接続：IPをもらう（段 4）
scene(15,'データ接続：APN/DNNでIPをもらう',TAG,(u,d,t)=>{K.bg('room',t,{dim:.3});
  const p1=seg(u,1,5),mx=240+p1*(995-240);
  ctv_camTo(seg(u,0,2.2),[470,380,1],[640,380,1],(cam)=>{
    ctv_world(u,t,{cam,f:['car','gw'],reach:u<5.2?mx:1000,sim:0});
    if(p1>0&&p1<1)ctv_msg(mx,400,{label:'APN/DNNで要求'});
    const h=seg(u,5,5.8);if(h>0&&h<1)K.burst(1050,400,h,GREEN,{r:64});
    const R=[[995,372],[240,372]],names=['IP','DNS','他の接続情報'],cols=[GREEN,BLUE,TEAL];
    names.forEach((n,i)=>{const p=seg(u,6.2+i*.9,10+i*.9);if(p>0&&p<1){const q=along(R,ease(p));ctv_msg(q[0],q[1],{label:n,col:cols[i],dy:30,size:16})}});
    const g=seg(u,10.4,11);if(g>0){pill('クルマのIP',180,250,GREEN,{size:17,a:g});K.rings(180,400,t,GREEN,{n:2,max:60,a:g*(1-seg(u,11.6,12.4)),clip:[128,350,104,104]})}
    pill('IP取得は、到達の証明ではない',1010,300,GOLD,{size:17,a:seg(u,12,12.8)})});
  ctv_strip(4,1);ctv_own(['mno','tcu'],seg(u,.4,1));
  K.lower('成功の証跡：IP取得成功','次に確認：DNSと実際の経路',seg(u,10.6,11.4),{col:CB});
  },'cool');
cap(.5,5.5,'クルマは「APN/DNN」を使って、データ接続を要求します。');
cap(5.8,10,'返ってくるのは、IPとDNSなどの接続情報。');
cap(10.3,14.8,'ただし、IPが取れても、届いた証明ではありません。');ev(1,'up');ev(5,'big');ev(6.2,'dn');ev(10.4,'ok');

// ============================================================ 6. 経路と名前（段 5）
scene(15,'経路を選び、名前を住所にする',TAG,(u,d,t)=>{K.bg('grid',t);
  const p=seg(u,1.4,4.4),mx=240+p*200;
  ctv_camTo(seg(u,0,2),[640,380,1],[470,380,1],(cam)=>{
    ctv_world(u,t,{cam,f:['car','dns'],dns:seg(u,6,6.8),reach:u>1.4?Math.max(mx,0):0,sim:0});
    const a0=seg(u,.6,1.2);pill('アプリ',180,236,BLUE,{size:17,a:a0});pill('OS',180,290,TEAL,{size:17,a:a0});line(180,256,180,271,DIM,2,{a:a0});
    if(p>0&&p<1)ctv_msg(mx,400,{});
    pill('正しいインターフェイスと経路',330,372,GREEN,{size:15,a:seg(u,4.6,5.2)});
    const w=seg(u,3,4);if(w>0){K.link([[245,420],[300,480],[390,510]],DIM,{dim:1,a:w});K.cross(392,512,24,RED,seg(u,4,4.6));pill('ちがう経路',330,545,DIM,{size:14,a:seg(u,4,4.6)})}
    const Q=[[240,236],[675,236]];
    const q1=seg(u,7.2,9.4);if(q1>0&&q1<1){const q=along(Q,ease(q1));ctv_msg(q[0],q[1],{label:'サーバーの名前は？',dy:-36,col:BLUE})}
    K.link(Q,BLUE,{dim:1,a:seg(u,6.6,7.2)});
    const q2=seg(u,10,12.2);if(q2>0&&q2<1){const q=along([[675,236],[250,236]],ease(q2));ctv_msg(q[0],q[1],{label:'その住所（IP）',dy:-36,col:GREEN})}
    if(u>12.3)pill('宛先がわかった',180,340,GREEN,{size:16,a:seg(u,12.3,12.9)})});
  ctv_strip(5,1);ctv_own(['tcu','mno','oem'],seg(u,.4,1));
  K.lower('確かめる点：DNSと、実際の経路','IPが取れても、道がつながっているとは限らない',seg(u,5.4,6.2),{col:CB});
  },'cool');
cap(.5,5.5,'クルマの中のOSは、正しいインターフェイスと経路で送り出します。');
cap(5.8,11.3,'名前を住所にかえる係（DNS）に、アプリが問い合わせます。');
cap(11.6,14.8,'受け持ちは、三者にまたがります。');ev(1.4,'whoosh');ev(4.2,'no');ev(7.2,'up');ev(10,'dn');ev(12.4,'ok');

// ============================================================ 7. 関所を通る（段 6）
scene(16,'転送・NAT・FWを通って、サーバーへ',TAG,(u,d,t)=>{K.bg('grid',t);
  const p=seg(u,1.2,13.2),mx=1060+p*(1890-1060),nat=mx>1350;
  ctv_camTo(seg(u,.4,13.6),[1000,380,1],[1500,380,1],(cam)=>{
    ctv_world(u,t,{cam,f:['gw','nat','fw','srv'],reach:mx,sim:0,a:{car:.25,cell:.25,core:.25}});
    if(p>0&&p<1)ctv_msg(mx,400,{label:nat?'NAT後のIP＋ポート':'クルマのIP',dy:36,col:nat?GOLD2:GREEN});
    pill('通信事業者の網を転送',1200,330,GOLD,{size:16,a:seg(u,1.4,2)*(1-seg(u,5,5.6))});
    const n=seg(u,5.2,6);pill('NATなら、送信元が変わる',1350,330,'#F2A65A',{size:16,a:n*(1-seg(u,9.6,10.2))});
    pill('メーカー側のFWを通過',1620,330,GREEN,{size:16,a:seg(u,8.8,9.4)*(1-seg(u,12,12.6))});
    const b=seg(u,13.2,14);if(b>0&&b<1)K.burst(1950,400,b,GREEN,{r:70});
    if(u>13.4){check(1950,290,26,GREEN,seg(u,13.4,14));pill('TCP接続成功',1950,250,GREEN,{size:17,a:seg(u,13.6,14.2)})}});
  ctv_strip(6,1);ctv_own(['mno','oem'],seg(u,.4,1));
  K.lower('成功の証跡：TCP接続成功','次に確認：TLSの証明書・暗号設定・時刻',seg(u,13.6,14.4),{col:CB});
  },'cool');
cap(.5,5.5,'IPを持ったデータは、通信事業者の網を運ばれていきます。');
cap(5.8,10.8,'出口でNATされると、送信元の見え方が変わります。');
cap(11.1,15.8,'つづいて、メーカー側のFWを通り、サーバーに届きます。');ev(1.2,'whoosh');ev(5.4,'click');ev(9,'click');ev(13.3,'big');ev(13.6,'ok');

// ============================================================ 8. TLS（段 7）
scene(15,'TLS：相手の確認と、時計',TAG,(u,d,t)=>{K.bg('paper',t);
  const bad=u>10.6;
  ctv_camTo(seg(u,0,2),[1500,380,1],ctv_OV,(cam)=>{
    ctv_world(u,t,{cam,lab:false,zl:false,reach:1900});
    const k=seg(u,2.4,5.6);
    K.link([[180,335],[180,290],[1950,290],[1950,335]],GOLD,{k,lw:5});
    if(k>=1){K.flowDots([[180,335],[180,290],[1950,290],[1950,335]],t,GOLD2,{n:8,speed:.2,r:8});lockIcon(1065,290,64,GOLD,seg(u,5.4,6))}});
  ctv_ovl(ctv_OV,seg(u,1.6,2.4));
  const ck=ctv_s(ctv_OV,1065,290);txt('TLS',ck[0],ck[1]-34,20,GOLD2,{w:900,a:seg(u,5.4,6)});
  K.cert(130,455,{s:.8,label:'機器証明書',sub:'必要なら提示',a:seg(u,4,4.8)});
  K.shield(300,455,{s:.8,mark:'check',label:'相手を確認',a:seg(u,3.2,4)});
  const items=bad?['証明書','暗号設定',{label:'時刻',ng:1,sub:'TLS失敗'}]:['証明書','暗号設定','時刻'];
  if(u>7.4){txt('次に確認',560,372,16,DIM,{al:'left',w:700,a:seg(u,7.4,8)});K.checklist(560,392,380,items,bad?3:seg(u,7.6,10)*3,{rowH:46,a:seg(u,7.4,8)})}
  const cl=seg(u,9.2,10);K.clock(1100,455,{s:.9,label:'TCUの時計',h:bad?7.5:10.1,a:cl});
  if(bad){pill('ずれている',1100,540,RED,{size:16,a:seg(u,10.8,11.4)});K.cross(1180,430,26,RED,seg(u,11,11.6))}
  ctv_strip(7,1);ctv_own(['oem','tcu'],seg(u,.4,1));
  K.lower('成功の証跡：TLS成功','次に確認：機器の認可、APIの入力、業務処理',seg(u,12.4,13.2),{col:CB});
  },'cool');
cap(.5,5.5,'つぎは、クルマとサーバーの間で、TLSの確認です。');
cap(5.8,10.2,'相手を確かめ、必要ならクルマも機器証明書を見せます。');
cap(10.5,14.8,'時計がずれていると、TLSは失敗します。');ev(2.6,'whoosh');ev(5.6,'click');ev(9.4,'tick');ev(11,'no');

// ============================================================ 9. アプリの認可と応答（段 8）
scene(16,'機器として認可され、応答が戻る',TAG,(u,d,t)=>{K.bg('grid',t);
  const k1=seg(u,.2,2.2),k2=seg(u,8.4,10.4),SV=[1750,380,1];
  ctv_cam3(k1,k2,ctv_OV,SV,ctv_OV2,(cam)=>{
    ctv_world(u,t,{cam,reach:1900,f:u<8.4?['fw','srv']:null,sim:0});
    const pf=seg(u,3,6);if(pf>0&&pf<1){const q=along([[1620,372],[1950,372]],pf);ctv_msg(q[0],q[1],{label:'HTTP / MQTT など',dy:34})}
    const pb=seg(u,10.6,15);if(pb>0&&pb<1){const q=along([[1950,400],[180,400]],pb);ctv_msg(q[0],q[1],{col:GREEN})}});
  // 認可の点検（寄っている間）
  const z=seg(u,2.4,3)*(1-seg(u,7.8,8.4));
  if(z>0){txt('サーバーでの確認',1000,160,19,GREEN,{al:'left',w:900,a:z});K.checklist(1000,186,250,['機器の認可','APIの入力','業務処理'],seg(u,4.6,7.4)*3,{rowH:50,a:z})}
  ctv_ovl(ctv_OV2,seg(u,10.4,11));
  if(u>10.6&&u<15.4){const q=along([[1950,400],[180,400]],seg(u,10.6,15)),s=ctv_s(ctv_OV2,q[0],q[1]);pill('同じ request_id',s[0],s[1]-30,GREEN,{size:16,a:seg(u,10.8,11.4)*(1-seg(u,14.4,15))})}
  const c1=seg(u,10.8,11.6);
  if(c1>0){pill('試験メッセージの request_id',300,500,GOLD,{size:18,a:c1})}
  const c2=seg(u,14.2,15);
  if(c2>0){txt('＝',640,500,44,INK,{w:900,a:c2});pill('サーバーが返した 同じ request_id',980,500,GREEN,{size:18,a:c2})}
  const g=seg(u,14.8,15.6);if(g>0)K.stamp('アプリ成功',640,560,GREEN,g,{size:34});
  ctv_strip(8,1);ctv_own(['oem','tcu'],seg(u,.4,1));
  K.lower('成功の証跡：アプリ成功','次に確認：保持時間、再接続、移動、駐車、ローミング等でも再現するか',seg(u,12,12.8),{col:CB});
  },'bright');
cap(.5,5.5,'着いても終わりではなく、機器として認可されます。');
cap(5.8,9.5,'HTTPやMQTTで、業務データを処理します。');
cap(10,15.8,'最小の疎通試験では、同じrequest_idが戻るかを見ます。');ev(3,'up');ev(5,'tick');ev(7,'ok');ev(10.6,'dn');ev(14.8,'big');

// ============================================================ 10. 引いて全体：受け持ちと証跡
scene(17,'全体：3つの受け持ち、6つの証跡',TAG,(u,d,t)=>{K.bg('paper',t);
  K.cam(1075,577,.62,()=>{ctv_world(u,t,{lab:false,zl:false,reach:1900,sim:0})});
  ctv_ovl(ctv_OV,1);
  const b=seg(u,7.4,8.2);
  if(b>0){const p=ctv_s(ctv_OV,1350,400);K.callout(p[0],p[1]+70,p[0]-30,p[1]+130,'ここが、受け持ちの境目',GOLD,{size:17,a:b})}
  const S=[['SIM・eUICC','を認識'],['登録','成功'],['IP取得','成功'],['TCP接続','成功'],['TLS','成功'],['アプリ','成功']];
  K.steps(640,470,1160,S.map(s=>({label:s,col:CB})),seg(u,1.4,6.8)*6,{t,a:seg(u,1,1.6)});
  const o=seg(u,11,11.8);
  if(o>0){rr(300,560,330,60,30,{fill:'rgba(6,12,24,.92)',stroke:GREEN,lw:3,a:o,glow:GREEN});txt('ONLINE',465,590,30,GREEN,{w:900,a:o});K.cross(465,590,46,RED,seg(u,12,12.7));
    txt('1つにまとめない',760,590,26,GOLD2,{w:900,a:seg(u,12.2,12.9)})}
  ctv_own(['tcu','mno','oem'],seg(u,.4,1));
  },'cool');
cap(.5,6,'引いて見ると、道は3つの受け持ちにまたがっています。');
cap(6.4,11.4,'そして、成功の証拠は、段ごとに別々にあります。');
cap(11.8,16.8,'「ONLINE」1つにまとめると、差が消えます。');ev(1.4,'tick');ev(3,'tick');ev(4.4,'tick');ev(5.6,'tick');ev(6.6,'ok');ev(7.6,'ping');ev(12,'no');

// ============================================================ 11. ログで、制御とデータを結ぶ
const ctv_F=['UTC（時刻）','機器ID','現在のICCID','IMSIの許可された識別情報','PLMN','RAT','APN/DNN','セッション識別','IP','要求ID'];
scene(18,'ログで、同じ出来事として結ぶ',TAG,(u,d,t)=>{K.bg('desk',t,{ground:false});
  rr(40,96,780,270,16,{fill:'rgba(6,12,24,.86)',stroke:CB,lw:2.5,a:seg(u,.2,.8)});
  txt('ログに残す欄',64,124,19,CB,{al:'left',w:900,a:seg(u,.2,.8)});
  ctv_F.forEach((s,i)=>{const col=i%2,row=Math.floor(i/2),a=seg(u,.8+i*.5,1.3+i*.5);pill(s,col?560:290,168+row*46,[TEAL,GOLD,BLUE,GREEN,'#F28FB3'][row],{size:17,a})});
  const n=seg(u,7,7.8);
  if(n>0){rr(850,96,390,270,16,{fill:'rgba(6,12,24,.86)',stroke:'#F2A65A',lw:2.5,a:n});txt('NATの先の調査では',1045,126,19,'#F2A65A',{w:900,a:n});
    pill('送信元IP',1045,174,TEAL,{size:18,a:seg(u,7.6,8.2)});pill('＋ ポート',1045,220,GOLD,{size:18,a:seg(u,8.4,9)});pill('＋ 時刻',1045,266,GREEN,{size:18,a:seg(u,9.2,9.8)});
    txt('同じIPが、あとで別の車両に',1045,316,17,INK,{w:700,a:seg(u,10,10.6)});txt('渡されることもある',1045,342,17,INK,{w:700,a:seg(u,10,10.6)})}
  const b=seg(u,12.2,12.8);
  if(b>0){K.doc(130,480,{s:.8,label:'事業者のログ',a:b});K.doc(470,480,{s:.8,label:'メーカーのログ',a:b});
    K.link([[200,480],[400,480]],CB,{k:seg(u,12.6,13.4),a:b});pill('時刻・要求IDで結ぶ',300,430,CB,{size:16,a:seg(u,13,13.6)*(1-seg(u,14.9,15.4))});
    const sk=seg(u,13.8,14.8);
    K.tcu(760,480,{s:.8,label:'クルマ',a:b});K.clock(920,480,{s:.9,label:'TCUの時計',h:10.1+sk*3.2,a:b});
    pill('時刻がずれる',920,408,RED,{size:16,a:seg(u,14,14.6)});
    if(u>14.8){K.cross(300,480,40,RED,seg(u,14.8,15.4));pill('結べない',300,430,RED,{size:17,a:seg(u,14.9,15.5)})}
    if(u>15.6){pill('起動ID',1130,440,GREEN,{size:17,a:seg(u,15.6,16.2)});pill('単調増加時刻も併記',1110,490,GREEN,{size:17,a:seg(u,16,16.6)})}}
  K.lower('ログに出さないもの','秘密鍵・APIトークン・不要な車内データ',seg(u,16.4,17.2),{col:RED});
  },'cool');
cap(.5,6.5,'ログには、時刻と機器ID、ICCID、IP、要求IDなどを残します。');
cap(7,12,'NATの先では、IPだけでなく、ポートと時刻も必要です。');
cap(12.3,17.8,'TCUの時刻がずれると、二つのログを結べなくなります。');ev(1,'tick');ev(7,'ping');ev(10,'tick');ev(14.2,'buzz');ev(14.9,'no');ev(15.8,'ok');

// ============================================================ 12. 落とし穴：どこで止まったか、だれに頼むか
scene(14,'止まったのは、どこか',TAG,(u,d,t)=>{K.bg('paper',t);
  const N=['無線登録','加入・AKA','セッション','IP・NAT','DNS','TCP・TLS','API認可','業務ACK'];
  N.forEach((n,i)=>{const px=640+(i-3.5)*142,a=seg(u,.3+i*.15,.8+i*.15),st=seg(u,1.6+i*.25,2.1+i*.25),bad=i===3&&u>4.6,wait=i>3&&u>4.6;
    const col=bad?RED:wait?DIM:(st>.5?GREEN:CB);
    rr(px-66,128,132,56,10,{fill:'rgba(6,12,24,.92)',stroke:col,lw:bad?3.5:2.2,a:a*(wait?.5:1),glow:bad?RED:null});
    txt(n,px,157,16,wait?DIM:INK,{w:700,a:a*(wait?.6:1)});
    if(i<3&&u>2.6)check(px+60,126,16,GREEN,seg(u,1.8+i*.25,2.3+i*.25));
    if(i===3)K.cross(px+60,126,20,RED,seg(u,4.6,5.2));
    if(wait)txt('未確認',px,206,14,DIM,{a:seg(u,5,5.6)})});
  // 道：どこまで届いたか
  const rp=seg(u,1.6,4.6),rx=143+rp*(3*142);
  line(143,252,1137,252,'#2a3850',3,{a:seg(u,.6,1.2)});line(143,252,rx,252,CB,4,{a:seg(u,1.4,1.8),glow:CB});
  if(u>1.5&&u<5)ctv_msg(rx,252,{});
  if(u>=5)ctv_msg(143+3*142,252,{col:RED});
  const c=seg(u,4.8,5.6);
  if(c>0){rr(60,300,540,230,16,{fill:'rgba(6,12,24,.9)',stroke:RED,lw:2.5,a:c});txt('この境目の依頼先',330,332,19,RED,{w:900,a:c});
    pill('通信事業者',210,386,GOLD,{size:20,a:seg(u,5.4,6)});pill('自動車メーカー',440,386,GREEN,{size:20,a:seg(u,5.7,6.3)});
    txt('メーカー側は、ネットワーク担当',330,440,19,INK,{w:700,a:seg(u,6.4,7)});
    txt('図は切り分けのための順番。実際は並行や再試行もある',330,495,14,DIM,{a:seg(u,7.6,8.2)})}
  const L=['IPプール','端末の経路','NATのポート','VPN','往復の経路','FWの状態'];
  if(u>7.2){txt('ここを確かめる',680,316,19,GOLD,{al:'left',w:900,a:seg(u,7.2,7.8)});K.checklist(680,338,520,L,seg(u,7.8,11)*6,{rowH:34,a:seg(u,7.2,7.8)})}
  pill('前段まで成功した証拠を渡し、後段はまだ判定しない',640,585,CB,{size:18,a:seg(u,11,11.8)});
  pill('直したら、この境目から業務ACKまで、もう一度試す',640,640,GOLD,{size:18,a:seg(u,12,12.8)});
  },'tense');
cap(.5,5.5,'止まったときは、どこまで成功したかを順に確かめます。');
cap(5.8,10,'依頼先は、通信事業者と自動車メーカーの担当者です。');
cap(10.3,13.9,'前段の証拠を渡し、直したら再試験します。');ev(1.6,'tick');ev(4.6,'buzz');ev(6.2,'ping');ev(11,'tick');

// ============================================================ 13. まとめ
scene(12,'',TAG,(u,d,t)=>{K.bg('grid',t,{dim:.2});
  K.recap(u,['道は、3つの受け持ちにまたがる','成功の証拠は、段ごとに別々に取る','IPが取れても、サーバー到達ではない','ログは、時刻と要求IDで結ぶ'],{col:CB})},'bright');
cap(.5,6.5,'三つの受け持ち、段ごとの証拠。IPは到達の証明ではない。');
cap(7,11.5,'ログは、時刻と要求IDで結びます。');ev(.8,'tick');ev(2.4,'tick');ev(4,'tick');ev(5.6,'ok');

// ============================================================ 14. しめ
scene(14,'',TAG,(u,d,t)=>endcard(u,t,'端から端まで、受け持ちを知る。','クルマからサーバーまで：1本の長い道'),'bright');
cap(.8,7,'境目ごとに、何を、だれと確かめるか。それが、つながる道を作ります。');ev(2,'big');
