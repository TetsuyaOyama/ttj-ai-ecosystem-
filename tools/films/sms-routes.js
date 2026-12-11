// SMSの経路大全 — 受付から、クルマのアプリまで（通信の講義室 第32章）
// 筋：サーバーが出した 1 通の SMS を、端から端まで 1 本の長い道として追う。区間ごとに「何の段階か」を旗で立てていく。
const TAG=['SMS ROUTES','#F0756A'];
const SR={R:'#F0756A',sv:BLUE,api:GOLD,sc:TEAL,net:'#B79CF2',tcu:GREEN,app:'#F2A65A'};
// 道の駅（世界の座標。全体は 1280×720 に収まる）：サーバー・API・SMSC・網・TCU・アプリ
const SR_P=[[100,380],[300,380],[510,380],[730,380],[970,380],[1160,380]];
const SR_L=[[[150,380],[236,380]],[[366,380],[466,380]],[[556,380],[668,380]],[[792,380],[930,380]],[[1012,380],[1088,380]]];

// 封筒
function sr_mail(px,py,col,s){s=s||1;rr(px-20*s,py-14*s,40*s,28*s,5*s,{fill:'#1c2431',stroke:col,lw:2.5,glow:col});x.save();x.strokeStyle=col;x.lineWidth=2;x.beginPath();x.moveTo(px-20*s,py-14*s);x.lineTo(px,py+2*s);x.lineTo(px+20*s,py-14*s);x.stroke();x.restore()}
function sr_env(pts,p,label,col,s){if(p<=0||p>=1)return;const q=along(pts,ease(p));sr_mail(q[0],q[1],col||GOLD2,s||1);if(label)pill(label,q[0],q[1]-40*(s||1),col||GOLD2,{size:16})}
// 旗（段階の札）。pole:false で棒なし
function sr_flag(px,py,l1,l2,col,a,pole){const w=Math.max(tw(l1,17,800),tw(l2,14,600))+34;if(pole!==false)line(px,py+26,px,py+66,col,2.5,{a:a*.8,dash:[4,5]});
  rr(px-w/2,py-26,w,52,10,{fill:'rgba(8,16,30,.95)',stroke:col,lw:2.5,a,glow:col});txt(l1,px,py-8,17,INK,{w:800,a});txt(l2,px,py+13,14,col,{w:600,a})}
// 道の全体（駅と、駅の間のつなぎ線）
function sr_world(t,o){o=o||{};const A=o.a||[1,1,1,1,1,1],lk=o.lk||[1,1,1,1,1],on=o.on||[1,1,1,1,1,1],LC=[SR.sv,SR.api,SR.sc,SR.net,SR.tcu];
  SR_L.forEach((p,i)=>{if(lk[i]>0)K.link(p,LC[i],{k:lk[i],a:Math.min(A[i],A[i+1]),lw:3})});
  K.server(100,380,{s:.8,label:'サーバー',sub:'SMSを出す側',a:A[0],t,col:SR.sv,on:on[0]});
  K.node(300,380,130,64,'API',{icon:'cloud',col:SR.api,sub:'受付',a:A[1],dim:1-on[1],hit:o.hit?o.hit[1]:0});
  K.server(510,380,{s:.8,label:'SMSC',sub:'配送設備',a:A[2],t,col:SR.sc,on:on[2]});
  K.cloud(730,380,{s:.9,label:'網',sub:'5つの経路',a:A[3],col:SR.net,on:on[3]});
  K.zone(905,290,350,190,'クルマの通信機 TCU',SR.tcu,{a:A[4]*(.4+.6*on[4])});
  K.tcu(970,380,{s:.8,a:A[4],on:on[4]});
  K.node(1160,380,140,64,'アプリ',{icon:'gear',col:SR.app,a:A[5],dim:1-on[5],hit:o.hit?o.hit[5]:0})}
// 画面上の道の位置（固定）
function sr_mini(on){const nm=['サーバー','API','SMSC','網','TCU','アプリ'],x0=430,gp=84;rr(x0-62,24,gp*5+124,66,12,{fill:'rgba(6,12,24,.82)',stroke:'rgba(255,255,255,.14)',lw:1.5});
  for(let i=0;i<5;i++)line(x0+i*gp,44,x0+(i+1)*gp,44,'rgba(255,255,255,.25)',2.5);
  nm.forEach((s,i)=>{const px=x0+i*gp,hl=on.indexOf(i)>=0;circ(px,44,hl?8:4.5,hl?SR.R:DIM,{glow:hl?SR.R:null});txt(s,px,71,14,hl?INK:DIM,{w:hl?800:500})})}
function sr_note(s,a){txt(s,1240,700,14,DIM,{al:'right',a})}
// 経路の 1 本（左から右へ）。nodes=[{l,l2,w}]、ry=その行の y、右端の UE の中心 x=840
function sr_lane(nodes,ry,a,col,k,hitK){let tot=0;nodes.forEach(n=>tot+=n.w);const gap=36;tot+=gap*(nodes.length-1);let px=885-tot;const cs=[];
  nodes.forEach(n=>{cs.push(px+n.w/2);px+=n.w+gap});
  for(let i=0;i<nodes.length-1;i++){const x1=cs[i]+nodes[i].w/2,x2=cs[i+1]-nodes[i+1].w/2,kk=clamp(k*(nodes.length-1)-i);if(kk>0){line(x1,ry,x1+(x2-x1)*kk,ry,col,3,{a,glow:col});if(kk>=1){x.save();x.globalAlpha*=a;x.fillStyle=col;x.beginPath();x.moveTo(x2,ry);x.lineTo(x2-9,ry-6);x.lineTo(x2-9,ry+6);x.fill();x.restore()}}}
  nodes.forEach((n,i)=>{const aa=a*seg(k*(nodes.length-1),i-.7,i-.2+(i?0:1));const last=i===nodes.length-1;sr_nd(cs[i],ry,n.w,n.l,n.l2,last?SR.tcu:col,Math.max(aa,i===0?a:aa),last&&hitK>0&&hitK<1)});
  return cs}
function sr_nd(px,py,w,l1,l2,col,a,hit){rr(px-w/2,py-26,w,52,10,{fill:'rgba(8,16,30,.94)',stroke:col,lw:2.5,a,glow:hit?col:null});
  if(l2){txt(l1,px,py-8,16,INK,{w:700,a});txt(l2,px,py+12,14,col,{w:600,a})}else txt(l1,px,py+1,17,INK,{w:700,a})}

// ============================================================ 1. 題
scene(7,'',TAG,(u,d,t)=>{K.bg('night',t);
  K.server(250,470,{s:1.2,a:seg(u,.2,.8),t});K.cloud(640,470,{s:1.2,a:seg(u,.4,1),col:SR.net});K.tcu(1030,470,{s:1.2,a:seg(u,.6,1.2)});
  K.link([[330,470],[550,470]],SR.R,{k:seg(u,1.4,2.8),arrow:1});K.link([[730,470],[950,470]],SR.R,{k:seg(u,2.2,3.6),arrow:1});
  sr_env([[250,470],[640,470],[1030,470]],seg(u,3.4,6),'',GOLD2,1.3);
  title('SMSの経路大全','受付から、クルマのアプリまで',seg(u,.4,1.4),{y:210,size:72,k:'通信の講義室 第32章',kc:SR.R})},'warm');
cap(.6,6.6,'サーバーの1通が、クルマのアプリに届くまでを歩きます。');ev(.5,'ping');ev(3,'whoosh');

// ============================================================ 2. つかみ：「届いた」のに動かない
scene(14,'サーバーでは「届いた」のに',TAG,(u,d,t)=>{K.bg('grid',t);
  const A=[0,1,2,3,4,5].map(i=>seg(u,.2+i*.25,.8+i*.25)),lk=[0,1,2,3,4].map(i=>seg(u,.8+i*.25,1.6+i*.25));
  sr_world(t,{a:A,lk,on:[1,1,1,1,1,u<9?.45:1]});
  sr_env(SR_P,seg(u,1.9,6.2),'',GOLD2,1.1);
  const dv=seg(u,6.4,7);if(dv>0){pill('Delivered',100,300,GREEN,{size:20,a:dv});check(100,255,30,GREEN,dv);K.burst(100,380,seg(u,6.4,7.2),GREEN,{r:70})}
  const nd=seg(u,7.6,8.2);if(nd>0){pill('クルマは、動かない',1100,330,RED,{size:17,a:nd});K.cross(1160,255,34,RED,nd)}
  const nb=seg(u,9.4,10);for(let i=0;i<6;i++){K.badge(String(i+1),SR_P[i][0],530,SR.R,{r:19,fill:1,a:seg(u,9.4+i*.3,9.9+i*.3)})}
  pill('この道を、端から端まで、順に歩く',640,610,SR.R,{size:21,a:seg(u,11,11.8)});
  sr_note('架空の 1 件の例',seg(u,6.4,7))},'cool');
cap(.5,6.2,'サーバーが出した1通のSMS。道のりを、まず全体で見ます。');
cap(6.4,11,'サーバーでは「Delivered」。クルマは動かない。');
cap(11.2,13.8,'この道を、順に歩きます。');ev(.8,'tick');ev(6.4,'ok');ev(7.8,'no');ev(9.6,'tick');

// ============================================================ 3. 道の向き：MT、A2P、P2P
scene(14,'この道の向き：MT と A2P',TAG,(u,d,t)=>{K.bg('grid',t);
  const k=seg(u,2.4,7.4);
  K.camTo(k,[400,440,1.3],[790,470,1.3],()=>{
    sr_world(t,{});
    sr_env(SR_P,seg(u,2.6,7),'',GOLD2,1);
    pill('A2P：アプリから端末へ',400,325,SR.R,{size:17,a:seg(u,3,3.6)});
    const ph=seg(u,7.4,8);
    K.phone(470,570,{s:.8,label:'携帯電話',sub:'一般の',a:ph});
    const P2=[[530,570],[780,570]];
    if(ph>0){K.link(P2,DIM,{k:seg(u,8,8.8),a:ph,dim:1});
      const p=seg(u,8.8,10.2)*.72;if(p>0&&p<.72)sr_env(P2,p/.72,'',GOLD2,1);
      if(u>10.2){sr_mail(700,570,GOLD2,1);K.cross(755,570,40,RED,seg(u,10.2,10.7))}
      pill('P2P：端末どうし',640,515,DIM,{size:17,a:seg(u,8.2,8.8)})}
  });
  pill('MT：網から端末へ届く向き（この道）',220,640,GREEN,{size:17,a:seg(u,1,1.8),fill:'rgba(6,12,24,.92)'});
  pill('MO：端末から網側へ送る向き',220,684,DIM,{size:17,a:seg(u,1.6,2.4),fill:'rgba(6,12,24,.92)'});
  pill('契約で、送れないことがある',900,640,RED,{size:20,a:seg(u,10.6,11.4),fill:'rgba(6,12,24,.92)'});
  sr_mini([0,1,2,3,4])},'cool');
cap(.5,6.4,'この道はMT。網から端末へ届く向きで、アプリから送るA2Pです。');
cap(6.8,13.6,'端末どうしのP2Pは別。IoTの契約では、一般の携帯電話から送れないこともあります。');ev(1,'tick');ev(2.8,'whoosh');ev(8.8,'whoosh');ev(10.4,'no');

// ============================================================ 4. API：ICCID から、配送先と加入者情報を解決
scene(14,'APIが、ICCIDから配送先を解決する',TAG,(u,d,t)=>{K.bg('paper',t);
  K.camTo(seg(u,.4,3.4),[200,380,1.8],[400,380,1.8],()=>{
    sr_world(t,{lk:[1,1,1,0,0],on:[1,1,1,.3,.3,.3],hit:[0,seg(u,3.2,3.9),0,0,0,0]});
    sr_env([[100,380],[300,380]],seg(u,1.2,3.2),'ICCID',GOLD2,1);
    const r=seg(u,4.2,5);if(r>0){K.gear(300,322,{s:.4,rot:t*2.4,a:r*(1-seg(u,7,7.6)),col:GOLD});
      const fo=1-seg(u,7,7.6);K.link([[285,328],[255,298]],GOLD,{k:seg(u,5,5.6),a:r*fo});K.link([[315,328],[345,298]],GOLD,{k:seg(u,5.4,6),a:r*fo});
      pill('配送先',250,283,GOLD,{size:17,a:seg(u,5.4,6)*fo});pill('加入者情報',352,283,GOLD,{size:17,a:seg(u,5.8,6.4)*fo})}
    if(u>7.6){const q=along([[330,322],[400,322]],seg(u,7.6,8.8));pill('Device ID',q[0],q[1],RED,{size:16,a:seg(u,7.6,8)});
      K.cross(480,322,26,RED,seg(u,8.8,9.3))}
  });
  pill('メーカー任意の Device ID は、そのまま宛先にしない',640,625,RED,{size:19,a:seg(u,9.4,10.2),fill:'rgba(6,12,24,.92)'});
  sr_mini([1])},'cool');
cap(.5,5.4,'サーバーが、ICCIDを指定してAPIに送ります。');
cap(5.8,9.6,'APIは内部で、配送先と加入者情報を解決します。');
cap(10,13.8,'Device IDは、そのまま宛先にしません。');ev(1.2,'up');ev(3.4,'ping');ev(5.4,'tick');ev(8.8,'no');

// ============================================================ 5. APIの約束ごと（API受付）
scene(14,'API受付と、確かめること',TAG,(u,d,t)=>{K.bg('paper',t);
  txt('MNO／CMPのAPI仕様で、確かめること',60,125,20,GOLD,{al:'left',w:800,a:seg(u,3.4,4)});
  K.checklist(60,155,580,['API仕様','許可された対象回線','送信元','エンコード','期限','配達状態の取得方法'],seg(u,4.4,11)*6,{rowH:64,col:GOLD,a:seg(u,3.6,4.2)});
  K.server(940,190,{s:1.1,label:'サーバー',sub:'SMSを出す側',t,col:SR.sv,a:seg(u,.2,.8)});
  K.link([[940,265],[940,425]],GOLD,{k:seg(u,.8,1.6),arrow:1,a:seg(u,.8,1.4)});
  K.node(940,470,320,96,'API',{icon:'cloud',col:SR.api,sub:'受付',a:seg(u,.2,.8),hit:seg(u,3.3,4.1)});
  sr_env([[940,215],[940,430]],seg(u,1.4,3.3),'',GOLD2,1);
  sr_flag(940,598,'API受付','送信要求が処理に入った',SR.api,seg(u,3.6,4.4),false);
  sr_mini([1])},'cool');
cap(.5,5.4,'APIが受け付けた。これは、送信要求が処理に入った段階です。');
cap(5.8,13.4,'仕様で確かめるのは、対象回線、送信元、エンコード、期限、配達状態の取得方法。');ev(1.4,'up');ev(3.4,'ok');ev(4.6,'tick');ev(6,'tick');ev(8,'tick');

// ============================================================ 6. 中身：文字の型と長さ
function sr_cells(px,py,w,h,n,k,col,udh){const wUdh=96,cut=Math.round(n*wUdh/w),i0=n-cut,cw=(w/n)*(1-udh)+((w-wUdh)/i0)*udh;
  for(let i=0;i<n;i++){const f=clamp(k*n-i);if(f<=0)continue;const aa=f*(i>=i0?1-udh:1);if(aa<=0)continue;
    rr(px+wUdh*udh+i*cw+1,py+7,Math.max(2,cw-2),h-14,2,{fill:col,a:aa})}}
scene(15,'文字の型で、1通に入る量が変わる',TAG,(u,d,t)=>{K.bg('paper',t);
  txt('単一SMSのユーザーデータ ＝ 140オクテット',640,138,22,INK,{w:800,a:seg(u,.2,.8)});
  const udh=ease(seg(u,8.4,9.6)),X0=160,W=960;
  txt('GSM 7-bit：160文字が目安',X0,205,20,SR.R,{al:'left',w:800,a:seg(u,.8,1.4)});
  rr(X0,225,W,76,10,{stroke:SR.R,lw:2.5,a:seg(u,.8,1.4)});sr_cells(X0,225,W,76,160,seg(u,1.2,4),SR.R,udh);
  txt('UCS2：70文字が目安',X0,345,20,GOLD,{al:'left',w:800,a:seg(u,4.4,5)});
  rr(X0,365,W,76,10,{stroke:GOLD,lw:2.5,a:seg(u,4.4,5)});sr_cells(X0,365,W,76,70,seg(u,4.8,7.2),GOLD,udh);
  if(udh>0){[225,365].forEach((yy,i)=>{rr(X0+2,yy+3,94*udh,70,8,{fill:'rgba(20,34,60,.96)',stroke:GREEN,lw:2.5,a:udh,glow:GREEN});txt('UDH',X0+49,yy+39,18,GREEN,{w:800,a:udh*seg(udh,.5,1)})})}
  pill('連結ヘッダー（UDH）が入ると、入る量は変わる',640,490,GREEN,{size:19,a:seg(u,9.2,10)});
  txt('ほかにも、扱いが変わるもの',640,545,18,DIM,{w:700,a:seg(u,10.4,11)});
  ['バイナリ','連結SMS','宛先ポート','メッセージクラス'].forEach((s,i)=>pill(s,310+i*220,590,[TEAL,BLUE,GOLD,SR.R][i],{size:18,a:seg(u,10.8+i*.35,11.4+i*.35)}));
  pill('API側にも、別の長さの決まりがある',640,640,SR.api,{size:18,a:seg(u,12.8,13.6)});
  sr_note('図は説明用のイメージ',seg(u,1.2,1.8));sr_mini([1,2])},'cool');
cap(.5,4.8,'SMSの中身は、文字の型で扱いが変わります。');
cap(5,12.6,'単一SMSは140オクテット。7-bitなら160文字、UCS2なら70文字が目安です。');
cap(12.8,14.9,'API側の制約もあります。');ev(1.4,'tick');ev(4.8,'tick');ev(8.6,'ping');ev(11,'tick');

// ============================================================ 7. SMSC受付
scene(12,'SMSC受付：配送設備が引き受けた',TAG,(u,d,t)=>{K.bg('room',t,{dim:.2});
  K.camTo(seg(u,1.6,5),[300,380,1.8],[560,380,1.8],()=>{
    sr_world(t,{lk:[1,1,1,seg(u,7,8),0],on:[1,1,1,seg(u,6.6,7.4)*.7+.3,.3,.3],hit:[0,0,0,0,0,0]});
    sr_flag(300,265,'API受付','処理に入った',SR.api,1);
    sr_env([[300,380],[510,380]],seg(u,.8,4.8),'',GOLD2,1);
    if(u>5.2){K.burst(510,380,seg(u,5.2,6),GREEN,{r:70});sr_flag(510,265,'SMSC受付','引き受けた',SR.sc,seg(u,5.4,6.2))}
    sr_env([[510,380],[730,380]],seg(u,7,9),'',GOLD2,1);
  });
  sr_mini([2])},'cool');
cap(.5,5.4,'SMSCが受け付けた。これは、配送設備が引き受けた段階です。');
cap(5.8,11.6,'ここから先は、網の道。端末への配達は、これからです。');ev(.8,'whoosh');ev(5.2,'ok');ev(7,'whoosh');

// ============================================================ 8. 5 つの経路
const SR_LN=[
 {name:'2G／3G の CS-SMS',col:BLUE,nodes:[{l:'SMSC',w:100},{l:'MSC/VLR等',w:130},{l:'UE',w:90}],cond:['CS側の在圏、契約、SMSルーティング','2Gが残る場合と両方終了する場合を分ける']},
 {name:'LTE の SMS over SGs',col:TEAL,nodes:[{l:'SMSC',w:100},{l:'MSC/VLR',w:120},{l:'MME',w:100},{l:'UE',w:90}],cond:['LTE上でSMSを運ぶ','MSC/VLRとの連携が必要']},
 {name:'LTE の SMS in MME／SGd',col:GREEN,nodes:[{l:'SMSルーティング機能',l2:'または SMSC',w:200},{l:'MME',w:100},{l:'UE',w:90}],cond:['採用網と端末の組合せを確認','SGsと区別してログを依頼']},
 {name:'SMS over IMS',col:GOLD,nodes:[{l:'SMSC',w:100},{l:'IP-SM-GW',w:130},{l:'IMS',w:100},{l:'UE',w:90}],cond:['IMS登録・SMS over IP対応','サービス設定、ローミング相互接続']},
 {name:'5G の SMS over NAS',col:'#F28FB3',nodes:[{l:'SMSルーティング',l2:'または SMSC',w:190},{l:'SMSF',w:100},{l:'AMF',w:100},{l:'UE',w:90}],cond:['5GS SMSの登録・能力・契約と相互接続','5GのデータPDU Sessionとは別に判定']}];
scene(17,'SMSC から端末へ、5 つの道',TAG,(u,d,t)=>{K.bg('grid',t);
  SR_LN.forEach((L,i)=>{const T=.8+i*2.7,ry=170+i*100,a=seg(u,T,T+.5);if(a<=0)return;
    txt(L.name,60,ry-40,18,L.col,{al:'left',w:800,a});
    const cs=sr_lane(L.nodes,ry,a,L.col,seg(u,T+.2,T+1.2),0);
    const e=seg(u,T+1,T+2.2);if(e>0&&e<1)sr_env([[cs[0],ry],[cs[cs.length-1],ry]],e,'',GOLD2,.8);
    const hk=seg(u,T+2.1,T+2.6);if(hk>0&&hk<1)K.burst(cs[cs.length-1],ry,hk,GREEN,{r:42,n:8});
    L.cond.forEach((s,j)=>txt(s,912,ry-12+j*26,16,INK,{al:'left',w:600,a:seg(u,T+1.9,T+2.5)}))});
  pill('成否の条件は、道ごとに違う',640,652,SR.R,{size:20,a:seg(u,14.6,15.4)});
  sr_mini([3])},'cool');
cap(.5,5.6,'SMSCから端末まで、網の方式ごとに道が分かれます。');
cap(6,12.4,'2G／3G、SGs、SGd、IMS、5GのNAS。通る装置も、条件も違います。');
cap(12.8,16.6,'成否の条件は、道ごとに違います。');for(let i=0;i<5;i++)ev(1.8+i*2.7,'whoosh');ev(15,'ok');

// ============================================================ 9. TCU に着いて、アプリへ
scene(15,'TCUで、保存からアプリの実行まで',TAG,(u,d,t)=>{K.bg('night',t);
  K.camTo(seg(u,.4,3),[780,300,1.3],[1090,300,1.7],()=>{
    sr_world(t,{lk:[1,1,1,1,seg(u,4.6,5.6)],on:[.3,.3,.4,1,1,1],hit:[0,0,0,0,0,seg(u,6.9,7.6)]});
    sr_env([[730,380],[970,380]],seg(u,.8,3.4),'',GOLD2,1);
    if(u>3.4){K.burst(930,380,seg(u,3.4,4.2),GREEN,{r:50});sr_flag(850,240,'網の配達結果','配送先への到達',SR.net,seg(u,3.6,4.2))}
    if(u>4.2&&u<5.8)sr_mail(970,380,GOLD2,1);
    sr_env([[970,380],[1160,380]],seg(u,5.8,7.4),'',GOLD2,1);
    const sh=seg(u,7.8,8.4);if(sh>0)K.shield(1110,322,{s:.4,mark:'check',a:sh});
    const gs=seg(u,9.4,10);if(gs>0){K.gear(1210,322,{s:.38,rot:t*3,a:gs,col:SR.app});K.burst(1160,380,seg(u,10.4,11.2),SR.app,{r:60})}
    const ak=seg(u,11.6,12.4);if(ak>0)pill('アプリ ACK',1160,262,SR.app,{size:18,a:ak,glow:SR.app})
  });
  K.steps(640,150,1100,[{label:'SMSを保存'},{label:['正しいアプリへ','渡す']},{label:['認証・形式','検査']},{label:'操作を実行'}],seg(u,4.2,11.2)*4,{t});
  sr_mini([4,5])},'cool');
cap(.5,5.4,'網が示す配達結果は、決められた配送先への到達です。');
cap(5.8,11.6,'そのあと通信機が保存し、正しいアプリへ渡し、検査して実行します。');
cap(11.8,14.8,'実行の確認は、別のアプリACKです。');ev(.8,'whoosh');ev(3.4,'ok');ev(6,'whoosh');ev(7.8,'tick');ev(10.4,'ok');ev(11.8,'ping');

// ============================================================ 10. 落とし穴：Delivered と実行は別
scene(14,'「Delivered」と「指示が実行された」は別',TAG,(u,d,t)=>{K.bg('grid',t);
  K.camTo(seg(u,3.2,7.2),[330,380,1.8],[640,360,1],()=>{
    sr_world(t,{});
    sr_flag(300,250,'API受付','処理に入った',SR.api,seg(u,.5,1.1));
    sr_flag(510,250,'SMSC受付','引き受けた',SR.sc,seg(u,1.8,2.4));
    sr_flag(860,250,'網の配達結果','配送先への到達',SR.net,seg(u,6.8,7.4));
    const f4=seg(u,9,9.8);if(f4>0){sr_flag(1160,250,'アプリACK','実行まで確認',SR.app,f4);K.burst(1160,250,seg(u,9,9.8),SR.app,{r:60})}
    const br=seg(u,7.6,8.4);if(br>0){line(215,185,215,215,GREEN,2.5,{a:br});line(215,185,950,185,GREEN,2.5,{a:br});line(950,185,950,215,GREEN,2.5,{a:br});
      pill('SMSの経路で分かる',580,160,GREEN,{size:17,a:br});pill('別の確認',1160,160,SR.app,{size:17,a:seg(u,9.2,9.8)})}
  });
  pill('「Delivered」と「指示が実行された」は別',640,620,GOLD,{size:23,a:seg(u,10.4,11.2),glow:GOLD,fill:'rgba(6,12,24,.92)'});
  sr_mini([1,2,3,4,5])},'tense');
cap(.5,6.2,'API受付は処理に入った段階、SMSC受付は引き受けた段階です。');
cap(6.6,10.8,'網の配達結果は、決められた配送先への到達です。');
cap(11,13.8,'実行は、アプリACKで確かめます。');ev(.6,'tick');ev(1.9,'tick');ev(6.9,'tick');ev(9,'big');ev(10.5,'ping');

// ============================================================ 11. 落とし穴：3G の停波と SGs
scene(15,'3G無線の停波 ≠ MSC/VLR機能の停止',TAG,(u,d,t)=>{K.bg('room',t,{dim:.25});
  txt('LTE の SMS over SGs',60,125,20,TEAL,{al:'left',w:800,a:seg(u,.2,.8)});
  const ns=[{l:'SMSC',w:110,px:130},{l:'MSC/VLR',w:150,px:400},{l:'MME',w:110,px:670},{l:'UE',w:100,px:940}],Y=225;
  ns.forEach((n,i)=>{if(i<ns.length-1){const a=ns[i],b=ns[i+1];K.link([[a.px+a.w/2,Y],[b.px-b.w/2,Y]],TEAL,{k:seg(u,.4+i*.4,1.2+i*.4),arrow:1})}
    sr_nd(n.px,Y,n.w,n.l,null,i===3?GREEN:TEAL,seg(u,.2+i*.3,.8+i*.3),i===1&&u>5.4&&u<6.2)});
  K.flowDots(ns.map(n=>[n.px,Y]),t,GOLD2,{n:4,speed:.2,a:seg(u,1.8,2.4)});
  const st=seg(u,4,4.8);
  K.rings(400,470,t,TEAL,{n:3,max:80,a:(1-st)*seg(u,1.6,2.2),clip:[370,440,60,60]});
  K.cell(400,470,{s:1,label:'3G の無線',sub:'アクセス',a:seg(u,1.2,1.8),on:1-st*.75});
  if(st>0){K.stamp('停波',560,470,RED,seg(u,4,4.7),{size:32});K.cross(400,470,36,RED,st)}
  const ne=seg(u,5.8,6.4);txt('≠',400,345,58,GOLD,{w:900,a:ne,glow:GOLD});pill('MSC/VLR 機能を維持する設計も、あり得る',400,628,GOLD,{size:18,a:seg(u,6.4,7.2)});
  txt('MNO に確認すること（この回線について）',960,330,20,GOLD,{w:800,a:seg(u,9.6,10.2)});
  K.checklist(720,360,500,[{label:'3G の停波日'},{label:'SMS方式と、関連コア機能の継続条件'}],seg(u,10.2,13)*2,{rowH:64,col:GOLD,a:seg(u,10,10.6)});
  sr_mini([3])},'tense');
cap(.5,5.6,'3Gの無線を止めても、SGsのSMSが消えるとは限りません。');
cap(6,9.8,'MSC/VLR機能を残す設計も、あり得ます。');
cap(10.2,14.9,'聞くのは停波日だけでなく、SMS方式と継続条件。');ev(.8,'tick');ev(4.2,'down');ev(5.8,'ping');ev(10.4,'tick');

// ============================================================ 12. 落とし穴：遠隔操作の設計
scene(14,'SMSは、車両制御の確かな道ではない',TAG,(u,d,t)=>{K.bg('night',t);
  K.server(110,215,{s:.7,label:'サーバー',a:seg(u,.2,.8),t,col:SR.sv});K.tcu(1130,215,{s:.8,label:'TCU',a:seg(u,.2,.8)});
  K.link([[170,215],[790,215]],SR.R,{k:seg(u,.4,1.2)});K.link([[930,215],[1070,215]],SR.R,{k:seg(u,.6,1.4)});
  K.shield(860,215,{s:.7,mark:'check',label:'TCUの受入検査',a:seg(u,.6,1.2)});
  const L=[[200,215],[1090,215]];
  sr_env(L,seg(u,1.2,5.4),'連番1',GOLD2,.9);
  sr_env(L,seg(u,2,3.8),'連番2',SR.R,.9);
  if(u>3.8){sr_mail(1090,215,SR.R,.9)}
  const o1=seg(u,5.6,6.2);pill('着いた順：2、1',1130,305,RED,{size:17,a:o1});
  const dp=seg(u,6.4,8.2);if(dp>0&&dp<.55){sr_env([[200,215],[800,215]],dp/.55,'連番2',SR.R,.9)}
  if(u>8.2){sr_mail(790,215,SR.R,.9);K.cross(820,215,28,RED,seg(u,8.2,8.7));pill('重複',790,170,RED,{size:17,a:seg(u,8.4,9)})}
  K.checklist(60,350,540,['認証されたコマンド','期限','重複の防止','連番'],seg(u,2,10)*4,{rowH:60,a:seg(u,1.6,2.2),col:GREEN});
  txt('送信元番号の許可だけに頼らない',60,325,19,INK,{al:'left',w:800,a:seg(u,1.6,2.2)});
  pill('SMSは到着順も、即時性も保証しない',930,390,RED,{size:18,a:seg(u,5.8,6.6)});
  K.warn(700,500,{s:.75,a:seg(u,10.2,10.8)});pill('危険な操作は、車両状態と安全設計で判断',990,500,GOLD,{size:18,a:seg(u,10.4,11.2)});
  sr_note('架空の 1 件の例',seg(u,5.6,6.2));sr_mini([4])},'tense');
cap(.5,5.6,'遠隔操作に使うなら、送信元番号の許可だけに頼りません。');
cap(6,10.4,'認証、期限、重複防止、連番を。到着順は保証されません。');
cap(10.6,13.9,'危険な操作は、車両状態と安全設計で判断。');ev(1.2,'whoosh');ev(5.6,'tick');ev(8.4,'no');ev(10.4,'alarm');

// ============================================================ 13. まとめ
scene(12,'',TAG,(u,d,t)=>{K.bg('grid',t,{dim:.2});K.recap(u,['APIはICCIDで受け、配送先と加入者情報を解決','SMSCが引き受け、方式ごとの道で端末へ','網の配達結果は、実行までは保証しない','実行は、別のアプリACKで確かめる'],{col:SR.R,t0:.6,step:1.3})},'bright');
cap(.5,5.6,'受付、引き受け、到達、実行。段階が、それぞれ別です。');
cap(6,11.6,'実行は、アプリACKで確かめます。');ev(.8,'tick');ev(2.1,'tick');ev(3.4,'tick');ev(4.7,'ok');

// ============================================================ 14. しめ
scene(14,'',TAG,(u,d,t)=>endcard(u,t,'受付、到達、実行は、別の確認。','SMSの経路大全：段階ごとに確かめる'),'bright');
cap(.8,7.4,'段階ごとに確かめれば、どこまで届いたかが分かります。');ev(2,'big');
