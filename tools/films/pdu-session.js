// PDUセッション確立 — データの通り道ができるまで（コアネットワーク講義 第19章）
// 筋：登録の済んだ 1 台のクルマ（UE）が、データを送りたい。通り道ができるまでを一手ずつ。
const TAG=['PDU SESSION',GREEN];
const PD={ue:TEAL,gnb:BLUE,amf:GOLD,smf:GREEN,udm:'#F28FB3',pcf:'#B79CF2',nrf:'#9FB3D9',upf:'#F2A65A'};

// 小さな札を、左から順に横に並べる（中心 cx、高さ y）。a は札ごとの濃さ配列
function pd_row(items,cx,y,col,a,size){size=size||17;const ws=items.map(s=>tw(s,size,700)+26),gap=18,tot=ws.reduce((p,q)=>p+q,0)+gap*(items.length-1);let px=cx-tot/2;
  items.forEach((s,i)=>{const c=Array.isArray(col)?col[i]:col;pill(s,px+ws[i]/2,y,c,{size,a:a[i]});px+=ws[i]+gap})}
// 場面の右下の小さな注記
function pd_note(s,a){txt(s,1240,700,14,DIM,{al:'right',a})}
// UE → gNB → UPF → DN の道。up/down は 0〜1（粒を出す濃さ）、dnBroken は下りが途切れた絵
function pd_chain(u,t,Y,o){o=o||{};const up=o.up||0,dn=o.dn||0,s=o.s||.9,A=o.a??1;
  const X={ue:130,gnb:420,upf:820,dn:1140};
  K.tcu(X.ue,Y,{s,label:'UE',sub:'クルマの通信機',a:A});
  K.cell(X.gnb,Y,{s,label:'gNB',sub:'基地局',a:A});
  K.router(X.upf,Y,{s,label:'UPF',sub:'データを運ぶ',a:A,t});
  K.cloud(X.dn,Y,{s,label:'DN',sub:'外部網',a:A});
  const L1=[[X.ue+62,Y],[X.gnb-62,Y]],L2=[[X.gnb+62,Y],[X.upf-62,Y]],L3=[[X.upf+62,Y],[X.dn-70,Y]];
  const g=o.g??1;
  if(o.tunnel!==false){pipe(L2,g,GREEN,{a:A,flow:t});}
  K.link(L1,TEAL,{k:g,a:A});K.link(L3,PD.upf,{k:g,a:A});
  if(up>0){const U=[[X.ue,Y-34],[X.gnb,Y-34],[X.upf,Y-34],[X.dn,Y-34]];K.flowDots(U,t,GOLD2,{n:6,speed:.22,a:up*A})}
  if(dn>0){const D=[[X.dn,Y+34],[X.upf,Y+34],[X.gnb,Y+34],[X.ue,Y+34]];K.flowDots(D,t,TEAL,{n:6,speed:.22,a:dn*A})}
  return X}

// ============================================================ 1. 題
scene(6,'',TAG,(u,d,t)=>{K.bg('night',t);
  K.tcu(250,470,{s:1.3,a:seg(u,.2,.8)});K.cell(640,470,{s:1.3,a:seg(u,.4,1)});K.cloud(1030,470,{s:1.3,a:seg(u,.6,1.2)});
  K.link([[330,470],[560,470]],GREEN,{k:seg(u,1.6,3),arrow:1});K.link([[720,470],[940,470]],GREEN,{k:seg(u,2.4,3.8),arrow:1});
  K.flowDots([[330,470],[560,470],[720,470],[940,470]],t,GOLD2,{n:7,a:seg(u,3.8,4.4)});
  title('PDUセッション確立','データの通り道ができるまで',seg(u,.4,1.4),{y:210,size:72,k:'コアネットワーク講義 第19章',kc:GREEN})},'cool');
cap(.6,5.8,'クルマがデータを送る通り道を作る。その一手ずつを追います。');ev(.5,'ping');ev(3,'whoosh');

// ============================================================ 2. つかみ（困りごとの絵＋主役の分担）
scene(16,'登録は済んだ。でも、道はまだない',TAG,(u,d,t)=>{K.bg('grid',t);
  const a1=seg(u,.2,.8);
  K.tcu(140,450,{s:1,label:'UE',sub:'クルマの通信機',a:a1});K.cell(430,450,{s:1,label:'gNB',sub:'基地局',a:a1});K.cloud(1130,450,{s:1,label:'DN',sub:'外部網',a:a1});
  K.node(430,190,250,70,'AMF',{icon:'operator',col:PD.amf,sub:'登録の主役',led:GREEN,a:a1});
  K.link([[200,450],[370,450]],TEAL,{k:seg(u,.6,1.4),a:a1});K.link([[430,396],[430,228]],PD.amf,{k:seg(u,.8,1.6),a:a1});
  const ck=seg(u,1.6,2.2);if(ck>0){check(215,190,26,GREEN,ck);pill('登録は済んだ',215,238,GREEN,{size:17,a:ck})}
  // 道（まだ無い）
  K.link([[500,450],[1050,450]],DIM,{dim:1,a:seg(u,2.2,3)});
  const gp=seg(u,3.2,5.4);if(gp>0&&gp<1){const q=along([[200,450],[640,450]],ease(gp));circ(q[0],q[1],9,GOLD2,{glow:GOLD2,blur:22});circ(q[0],q[1],4,'#fff');pill('データを送りたい',q[0],q[1]-38,GOLD,{size:17,a:Math.min(1,gp*6)})}
  if(gp>=1){circ(640,450,9,GOLD2,{glow:GOLD2,blur:22,a:1-seg(u,5.6,6.2)});}
  K.badge('?',800,450,RED,{r:22,fill:1,a:seg(u,5.6,6.2)});K.cross(640,450,34,RED,seg(u,5.4,5.9));
  // セッションの主役
  const s2=seg(u,7,7.8);
  K.node(850,190,250,70,'SMF',{icon:'gear',col:PD.smf,sub:'セッションの主役',led:GREEN,a:s2,hit:seg(u,7.8,8.6)});
  K.link([[560,190],[720,190]],GOLD,{k:seg(u,8,9),arrow:1,a:s2});pill('選んで依頼',640,150,GOLD,{size:16,a:seg(u,8.8,9.4)});
  // 決まるもの
  const hd=seg(u,10.8,11.4);txt('このあと、決まるもの',640,548,20,GREEN,{w:900,a:hd});
  const its=['UE の IP アドレス','PDU セッションタイプ','SSC モード','QoS フロー','N3 のトンネル'];
  pd_row(its,640,600,[TEAL,GOLD,BLUE,GREEN,PD.upf],its.map((_,i)=>seg(u,11.4+i*.55,11.9+i*.55)),17)},'cool');
cap(.5,6.4,'登録は済んだ。でもデータを送る道は、まだない。');
cap(6.8,10.6,'登録の主役はAMF、セッションの主役はSMF。');
cap(10.8,15.8,'決まるのは、IPアドレス、型、QoS、トンネルなど。');ev(2,'ok');ev(5.5,'no');ev(8,'ping');ev(11.5,'tick');

// ============================================================ 3. 要求（入れ子）
const pd_enc=[{label:['PDU SESSION ESTABLISHMENT','REQUEST'],col:TEAL,w:430},{label:'UL NAS TRANSPORT',col:GOLD,w:300}];
scene(15,'UEの要求は入れ子',TAG,(u,d,t)=>{K.bg('paper',t);
  K.tcu(140,160,{s:.8,label:'UE',a:seg(u,.2,.8)});K.node(1110,160,250,70,'AMF',{icon:'operator',col:PD.amf,led:GREEN,a:seg(u,.2,.8)});
  const lp=[[205,160],[975,160]];K.link(lp,GOLD,{dim:1,a:seg(u,.5,1)});
  const E=K.encap(640,390,pd_enc,seg(u,1,5)*1.999,{h:80});
  // 内側（5GSM）と外側（5GMM）の IE
  const inn=['PTI','PDU session type','SSC mode','Extended protocol configuration options'],out2=['Payload container','PDU session ID','Request type','S-NSSAI／DNN'];
  const p0=E.cxPart(0),p1=E.cxPart(1);
  const in5=seg(u,2.6,3.2);txt('内側 5GSM',p0,486,20,TEAL,{w:900,a:in5});
  inn.forEach((s,i)=>txt(s,p0,522+i*34,18,INK,{a:seg(u,3.2+i*.35,3.7+i*.35)}));
  const o5=seg(u,5.2,5.8);txt('外側 5GMM',p1,486,20,GOLD,{w:900,a:o5});
  out2.forEach((s,i)=>txt(s,p1,522+i*34,18,INK,{a:seg(u,5.8+i*.35,6.3+i*.35)}));
  // 送る
  const sp=seg(u,8,10.5);if(sp>0&&sp<1){const q=along(lp,ease(sp));circ(q[0],q[1],9,GOLD2,{glow:GOLD2,blur:22});circ(q[0],q[1],4,'#fff');pill('UL NAS TRANSPORT',q[0],q[1]-34,GOLD,{size:16,a:Math.min(1,sp*6)})}
  if(u>10.6){K.link(lp,GOLD,{arrow:1,a:seg(u,10.6,11)});K.callout(1110,196,E.cxPart(1)+60,300,'AMFが見るのは、外側だけ',GOLD,{a:seg(u,11,11.6),size:17});
    rr(E.x0-8,E.top-8,E.x1-E.x0+16,E.bottom-E.top+16,16,{stroke:GOLD,lw:2.5,dash:[8,6],a:seg(u,11.4,12)})}
  },'cool');
cap(.5,7.6,'UEの要求は入れ子です。外側が5GMM、内側が5GSM。');
cap(7.8,11.4,'セッション番号とDNN、S-NSSAIは外側。');
cap(11.6,14.8,'内側は、SMFに渡す荷物のままです。');ev(2.6,'tick');ev(5.2,'tick');ev(8,'up');ev(11,'ok');

// ============================================================ 4. SMF の選択と SM コンテキスト
const pd_seq4=K.seq({x0:60,x1:1220,y0:92,y1:684,num:true,actors:[
  {id:'a',label:'AMF',sub:'登録の主役',col:PD.amf,icon:'operator'},
  {id:'n',label:'NRF',sub:'NFの検索',col:PD.nrf,icon:'loupe'},
  {id:'s',label:'SMF',sub:'セッションの主役',col:PD.smf,icon:'gear'}],
 msgs:[
  {t:1,from:'a',to:'a',label:'Allowed NSSAI を確認'},
  {t:3.2,from:'a',to:'a',label:'加入データを使う',note:'smf-select-data'},
  {t:5.4,from:'a',to:'n',label:'SMF を検索',note:'target-nf-type=SMF、dnn、snssais'},
  {t:7.6,from:'a',to:'s',label:'CreateSMContext',note:'Nsmf_PDUSession を POST'},
  {t:9.6,from:'s',to:'s',label:'SM コンテキストを作る'},
  {t:11.2,from:'s',to:'a',label:'201 Created',dash:true,note:'Location ヘッダ＝smContextRef'}]});
scene(16,'AMFがSMFを選ぶ',TAG,(u,d,t)=>{K.bg('grid',t);pd_seq4.draw(u,1,{})},'cool');
cap(.5,6.6,'AMFはまず、S-NSSAIが許可の中か確かめます。');
cap(7,11.2,'加入データとNRFで、SMFを選びます。');
cap(11.4,15.8,'SMFはSMコンテキスト（状態のまとまり）を作ります。');ev(1,'tick');ev(3.2,'up');ev(5.4,'up');ev(7.6,'whoosh');ev(10,'ok');

// ============================================================ 5. SMF が決める（UDM・PCF）
const pd_seq5=K.seq({x0:120,x1:1160,y0:92,y1:684,num:true,actors:[
  {id:'s',label:'SMF',sub:'セッションの主役',col:PD.smf,icon:'gear'},
  {id:'u',label:'UDM',sub:'加入データ',col:PD.udm,icon:'db'},
  {id:'p',label:'PCF',sub:'ポリシー',col:PD.pcf,icon:'doc'}],
 msgs:[
  {t:1,from:'s',to:'u',label:'sm-data を確認',note:'型・SSCモード・既定QoS・Session-AMBR'},
  {t:3.2,from:'u',to:'s',label:'許可された範囲',dash:true,note:'要求が契約に合わなければ拒否'},
  {t:5.6,from:'s',to:'u',label:'SMF を登録',note:'Nudm_UECM_Registration'},
  {t:7.8,from:'s',to:'p',label:'ポリシーを取得',note:'Npcf_SMPolicyControl_Create'},
  {t:10,from:'p',to:'s',label:'PCCルール・セッションルール',dash:true}]});
scene(15,'SMFが、契約とポリシーを確かめる',TAG,(u,d,t)=>{K.bg('grid',t);pd_seq5.draw(u,1,{});
  const a=seg(u,12.6,13.2);if(a>0)K.stamp('契約の範囲で',1010,610,GREEN,seg(u,12.6,13.4),{size:26})},'cool');
cap(.5,6.4,'SMFは、UDMで加入データを確かめます。');
cap(6.8,10.8,'SMFを登録し、PCFからポリシーをもらいます。');
cap(11,14.8,'要求が契約に合わなければ、ここで断ります。');ev(1,'up');ev(3.2,'dn');ev(5.6,'up');ev(7.8,'up');ev(10,'dn');ev(12.8,'ok');

// ============================================================ 6. UPF の選択と IP アドレス
scene(15,'UPFを選び、IPアドレスを決める',TAG,(u,d,t)=>{K.bg('paper',t);
  K.node(130,200,190,70,'SMF',{icon:'gear',col:PD.smf,led:GREEN,a:seg(u,.2,.8)});
  const ups=[{x:400,l:'UPF-ア'},{x:560,l:'UPF-イ'},{x:720,l:'UPF-ウ'}];
  ups.forEach((p,i)=>{const on=i===2?1:.35;K.router(p.x,196,{s:.8,label:p.l,sub:'候補（例）',a:seg(u,.8+i*.3,1.4+i*.3),on:u>8?(i===2?1:.3):1,t});
    K.link([[225,200],[p.x-52,196]],PD.smf,{dim:1,a:seg(u,1.4+i*.2,2+i*.2)})});
  const items=['DNN と S-NSSAI に対応','UE の位置に適している','能力と負荷に余裕あり'];
  K.checklist(880,130,360,items,seg(u,3,7.5)*3,{rowH:52});
  const pk=seg(u,8,8.8);if(pk>0){K.burst(720,196,seg(u,8,8.8),GREEN,{r:60});rr(652,136,136,142,14,{stroke:GREEN,lw:3,a:pk,glow:GREEN})}
  // IP アドレス
  const tbl=K.table(90,330,{cols:[{label:'タイプ',w:230},{label:'IP の割り当て',w:430},{label:'UE への知らせ方',w:430}],
    rows:[['IPv4','SMFのプール・UPF・DHCP／AAA','Accept の PDU address'],['IPv6','/64 のプレフィックス','Accept はインタフェースIDだけ'],['IPv4v6','両方を割り当てる','上記の両方'],['Ethernet／Unstructured','IP アドレスなし','—']],
    k:seg(u,9,13)*4,rowH:50,size:18,col:GREEN,hdrH:42,a:seg(u,8.6,9.2)});
  txt('IPv6 のプレフィックスは、ルータ広告（UPF 経由）で届く',640,630,18,DIM,{a:seg(u,13,13.6)});
  },'cool');
cap(.5,7.4,'次にUPFを選びます。DNNとS-NSSAIに合い、位置に適し、余裕のあるもの。');
cap(7.8,12.6,'選んだら、IPアドレスです。タイプごとに割り当て方が違います。');ev(1,'tick');ev(8,'big');ev(9.2,'tick');

// ============================================================ 7. N4 セッション
const pd_seq7=K.seq({x0:30,x1:600,y0:100,y1:560,num:true,actors:[
  {id:'s',label:'SMF',col:PD.smf,icon:'gear'},
  {id:'u',label:'UPF',col:PD.upf,icon:'router'}],
 msgs:[
  {t:1.2,from:'s',to:'u',label:'N4 Establishment',note:'PFCPセッションを作る'},
  {t:4.4,from:'u',to:'s',label:'CN Tunnel Info',dash:true,note:'N3のIPアドレスとTEID'}]});
scene(15,'N4：UPFにルールを置く',TAG,(u,d,t)=>{K.bg('room',t,{dim:.2});pd_seq7.draw(u,1,{});
  txt('1つのPDUセッションに、1つのPFCPセッション',315,620,18,DIM,{a:seg(u,1.6,2.2)});
  const ct=seg(u,5.6,6.4);if(ct>0){rr(40,420,540,150,14,{fill:'rgba(8,16,30,.92)',stroke:PD.upf,lw:2.5,a:ct});txt('UPFが返す：上りのトンネル情報',310,450,19,PD.upf,{w:900,a:ct});pill('N3 の IP アドレス',190,510,TEAL,{size:18,a:seg(u,6.4,7)});pill('TEID',430,510,GOLD,{size:18,a:seg(u,7,7.6)})}
  K.table(640,120,{cols:[{label:'ルール',w:110},{label:'役割',w:490}],
    rows:[['PDR','どのパケットかを見分ける'],['FAR','見分けたものを転送・破棄・バッファ'],['QER','帯域などのQoSを適用する'],['URR','利用量を計測して報告する']],
    k:seg(u,3,8)*4,rowH:62,size:19,col:PD.upf,hdrH:44,a:seg(u,2.8,3.4),hl:u>9?[[1,-1,GOLD]]:[]});
  const p=seg(u,9.2,9.8);if(p>0){pill('下りのFAR：最初はバッファ／破棄',930,470,GOLD,{size:17,a:p});pill('gNBのトンネルが決まったら FORW',930,520,GREEN,{size:17,a:seg(u,10.6,11.2)})}
  },'cool');
cap(.5,5.6,'SMFはN4で、UPFにルールを置きます。');
cap(6,10.6,'上りのトンネル情報は、UPFが決めて返します。');
cap(11,14.8,'下りの転送は、gNBのトンネルが決まってから。');ev(1.2,'up');ev(4.4,'dn');ev(3.2,'tick');ev(9.4,'tick');

// ============================================================ 8. N1N2 Message Transfer（AMF は郵便配達）
function pd_parcel(px,py,a,k){ // 3 つの部分を束ねた荷物
  const rows=[['JSON','宛先：AMF',PD.amf],['N1 SM コンテナ','宛先：UE',PD.ue],['N2 SM 情報','宛先：gNB',PD.gnb]];
  rr(px-150,py-84,300,168,14,{fill:'rgba(8,16,30,.94)',stroke:GREEN,lw:2.5,a,glow:GREEN,blur:14});
  rows.forEach((r,i)=>{const y=py-48+i*48,aa=a*seg(k,i*.25,i*.25+.3);rr(px-136,y-18,272,38,8,{fill:'rgba(4,9,18,.9)',stroke:r[2],lw:2,a:aa});txt(r[0],px-124,y+1,17,INK,{al:'left',w:700,a:aa});txt(r[1],px+128,y+1,15,r[2],{al:'right',w:700,a:aa})});
  txt('N1N2MessageTransfer',px,py-104,17,GREEN,{w:900,a});}
scene(16,'N1N2：UEとgNBへの荷物を託す',TAG,(u,d,t)=>{K.bg('grid',t);
  const a1=seg(u,.2,.8);
  K.node(110,420,170,70,'SMF',{icon:'gear',col:PD.smf,led:GREEN,a:a1});K.node(470,420,190,70,'AMF',{icon:'operator',col:PD.amf,led:GREEN,a:a1,sub:'郵便配達'});
  K.cell(830,300,{s:.9,label:'gNB',sub:'基地局',a:a1});K.tcu(1150,300,{s:.9,label:'UE',sub:'クルマの通信機',a:a1});
  pd_parcel(250,200,seg(u,1,1.8),seg(u,1.6,3.6));
  const L1=[[195,420],[375,420]];K.link(L1,GREEN,{k:seg(u,3.8,4.8),arrow:1});K.flowDots(L1,t,GREEN,{n:3,a:seg(u,4.8,5.2)*(1-seg(u,9.6,10)),speed:.35});
  const N2=[[565,420],[700,420],[760,320]],N1=[[565,420],[700,420],[760,320],[1060,300]];
  const k2=seg(u,6.6,8),k1=seg(u,6.6,8);
  // N2 は gNB まで（そのまま）、N1 は UE 宛
  K.link([[565,420],[700,420],[780,332]],BLUE,{k:k2,arrow:1,lw:3.5});pill('N2：そのまま渡す',690,478,BLUE,{size:16,a:seg(u,7.6,8.2)});
  K.link([[890,300],[1060,300]],TEAL,{k:seg(u,8.6,9.8),arrow:1,lw:3.5});pill('N1：DL NAS TRANSPORT で包む',950,252,TEAL,{size:16,a:seg(u,8.8,9.4)});
  K.flowDots([[565,420],[700,420],[780,332]],t,BLUE,{n:3,a:seg(u,8,8.6)});K.flowDots([[890,300],[1060,300]],t,TEAL,{n:3,a:seg(u,9.8,10.4)});
  // AMF は読まない
  if(u>10.6){K.spot(470,420,130,.4*seg(u,10.6,11.2));K.node(470,420,190,70,'AMF',{icon:'operator',col:PD.amf,led:GREEN,sub:'郵便配達'});K.eye(350,545,{s:.8,look:Math.sin(u*2)*.4,a:seg(u,11,11.6)});K.cross(425,545,34,RED,seg(u,11.4,11.9));pill('中身は読まない',590,545,GOLD,{size:18,a:seg(u,11.6,12.2)})}
  },'cool');
cap(.5,6.2,'SMFは、UEとgNBに伝えたいことを、AMFに託します。');
cap(6.4,11.4,'中身は3つ。JSONはAMF宛、N1はUE宛、N2はgNB宛。');
cap(11.6,15.8,'AMFはN1もN2も、中身を解釈しません。');ev(1.2,'ping');ev(4,'whoosh');ev(7,'whoosh');ev(9,'whoosh');ev(11.5,'ok');

// ============================================================ 9. 無線側の設定と、下りの完成
const pd_seq9=K.seq({x0:40,x1:1240,y0:92,y1:684,num:true,rowH:100,actors:[
  {id:'u',label:'UE',col:PD.ue,icon:'tcu'},
  {id:'g',label:'gNB',col:PD.gnb,icon:'cell'},
  {id:'a',label:'AMF',col:PD.amf,icon:'operator'},
  {id:'s',label:'SMF',col:PD.smf,icon:'gear'},
  {id:'p',label:'UPF',col:PD.upf,icon:'router'}],
 msgs:[
  {t:1,from:'g',to:'g',label:'DRB を作る',note:'SDAPでQFIとDRBを対応づけ'},
  {t:3,from:'g',to:'u',label:'RRCReconfiguration',note:'Accept を載せる'},
  {t:5,from:'g',to:'a',label:'PDU SESSION RESOURCE SETUP RESPONSE',note:'gNBの下りトンネル情報とQFI'},
  {t:7,from:'a',to:'s',label:'UpdateSMContext',note:'応答をそのまま渡す'},
  {t:9,from:'s',to:'p',label:'N4 Modification',note:'下りのFARの宛先をgNBに'}]});
scene(14,'gNBの設定と、下りの完成',TAG,(u,d,t)=>{K.bg('grid',t);pd_seq9.draw(u,1,{});
  if(u>10.2){const a=seg(u,10.2,10.8);pill('下りのFAR：FORW',pd_seq9.ax('p')-10,640,GREEN,{size:18,a})}},'cool');
cap(.5,5,'gNBは無線の道を作り、UEにAcceptを届けます。');
cap(5.4,9.4,'下りのトンネル情報は、AMFを経てSMFへ戻ります。');
cap(9.8,13.8,'SMFがN4で、下りの宛先をgNBにします。');ev(1,'tick');ev(3,'whoosh');ev(5,'up');ev(7,'up');ev(9,'whoosh');ev(10.4,'ok');

// ============================================================ 10. 道の完成
scene(16,'N3のトンネルが、双方向に完成する',TAG,(u,d,t)=>{K.bg('room',t,{dim:.25});
  const k=clamp(seg(u,5,7)-seg(u,11.4,13.4));
  K.camTo(k,[640,360,1],[620,300,1.35],()=>{
    K.node(620,130,250,72,'SMF',{icon:'gear',col:PD.smf,sub:'両方を取り次ぐ',led:GREEN,a:seg(u,4.4,5)});
    const X=pd_chain(u,t,400,{g:seg(u,.6,2.6),up:seg(u,3.4,4),dn:seg(u,8.6,9.2)});
    K.link([[745,130],[820,130],[820,330]],PD.upf,{k:seg(u,5.2,6.2),arrow:1,a:seg(u,5.2,5.6)});
    K.link([[495,130],[420,130],[420,330]],PD.gnb,{k:seg(u,7,8),arrow:1,a:seg(u,7,7.4)});
    const a1=seg(u,2.6,3.2);pill('無線ベアラ（DRB）',275,345,TEAL,{size:16,a:a1});pill('N3のトンネル',620,345,GREEN,{size:16,a:a1});pill('N6',980,345,PD.upf,{size:16,a:a1});
    pill('上り',620,472,GOLD,{size:16,a:seg(u,3.6,4.2)});
    pill('上りの宛先：UPFのTEID',830,535,PD.upf,{size:16,a:seg(u,5.6,6.2)});
    pill('下りの宛先：gNBのTEID',410,535,PD.gnb,{size:16,a:seg(u,7.4,8)});
    pill('下り',620,308,TEAL,{size:16,a:seg(u,8.8,9.4)*0});
    if(u>9.4){K.burst(620,400,seg(u,9.4,10.2),GREEN,{r:70,n:14})}
  });
  K.stamp('セッション確立',1020,150,GREEN,seg(u,10,10.8),{size:34});
  pill('UEのIPアドレス、既定のQoSフロー1つが決まった',640,640,GOLD,{size:19,a:seg(u,12,12.8)});
  },'cool');
cap(.5,5.2,'上りの宛先はUPFが、下りの宛先はgNBが決めます。');
cap(5.6,10.8,'お互いの宛先を知って、はじめて双方向のトンネルが完成。');
cap(11.2,15.8,'ここで、データが流れはじめます。');ev(1,'whoosh');ev(3.6,'up');ev(5.4,'tick');ev(7,'tick');ev(9.4,'big');ev(10.2,'ok');

// ============================================================ 11. 落とし穴 ① N4 の 2 回目、201 の意味
scene(13,'落とし穴：上りは通るのに、下りが通らない',TAG,(u,d,t)=>{K.bg('grid',t);
  K.steps(640,150,1040,[{label:'N4 Establishment',sub:'上りのTEID'},{label:'N1N2 〜 応答',sub:'gNBのTEID'},{label:'N4 Modification',sub:'下りの宛先'}],seg(u,.6,3.6)*2,{t});
  const x1=seg(u,4,4.6);K.cross(1008,92,40,RED,x1);pill('抜けた',1008,216,RED,{size:17,a:x1});
  const X=pd_chain(u,t,400,{g:1,up:seg(u,4.4,5),dn:0,s:1});
  // 下りが途切れる
  const dp=seg(u,5.6,6.6);if(dp>0){K.cross(X.upf+95,434,32,RED,dp);pill('下りは、UPFで止まる',X.upf,530,RED,{size:18,a:dp});K.flowDots([[X.dn,434],[X.upf+115,434]],t,TEAL,{n:2,speed:.3,a:dp,r:5})}
  pill('201 Created は「SMコンテキストを作った」だけ。「セッションができた」ではない',640,640,GOLD,{size:17,a:seg(u,9,9.8)});
  },'tense');
cap(.5,5.6,'N4は2回あります。2回目が抜けると、上りだけ通ります。');
cap(6,9,'下りの宛先が、UPFに届かないから。');
cap(9.2,12.8,'201 Createdは、完了ではない。');ev(3.6,'tick');ev(4.2,'no');ev(5.8,'buzz');ev(9,'tick');

// ============================================================ 12. 落とし穴 ② どこで止まったか
scene(14,'止まった場所と、原因',TAG,(u,d,t)=>{K.bg('paper',t);
  const items=[{label:'AMF',sub:'拒否'},{label:'SMF',sub:'加入データ'},{label:'PCF',sub:'認可'},{label:'UPF',sub:'N4'},{label:'gNB',sub:'無線'}];
  K.steps(640,150,1160,items,seg(u,.6,5)*5,{t});
  const cols=[['S-NSSAI が許可外','PDU Session ID 不正','5GMM の原因で戻る'],['DNN の未契約・綴り','型の不許可','#27 #28 #33'],['PCF の拒否','二次認証の失敗','#29'],['UPF が見つからない','資源不足・PFCP 拒否','#26'],['無線リソース不足','Failed to Setup List','NGAP の Cause']];
  cols.forEach((c,i)=>{const px=640+(i-2)*232,a=seg(u,1.2+i*.9,1.8+i*.9);rr(px-108,250,216,170,12,{fill:'rgba(8,16,30,.92)',stroke:[PD.amf,PD.smf,PD.pcf,PD.upf,PD.gnb][i],lw:2.2,a});
    txt(c[0],px,290,16,INK,{w:700,a});txt(c[1],px,332,16,INK,{w:700,a});txt(c[2],px,388,17,GOLD,{w:900,a})});
  pill('DNNとS-NSSAIは外側の5GMMにある。内側だけ見ても見つからない',640,540,GOLD,{size:19,a:seg(u,7,7.8)});
  },'tense');
cap(.5,6.4,'失敗は、どこで止まったかで見当がつきます。');
cap(6.8,13.4,'SMF、PCF、UPFで、原因値が違います。DNNは、外側の5GMMで探します。');ev(1.2,'tick');ev(3,'tick');ev(4.8,'tick');ev(7,'ping');

// ============================================================ 13. まとめ
scene(12,'',TAG,(u,d,t)=>{K.bg('grid',t,{dim:.2});K.recap(u,['要求は入れ子。AMFは外側だけ見る','SMFが加入データ・ポリシー・UPF・IPを決める','N1はUEへ、N2はgNBへ。AMFは読まない','N4の2回目で、下りの道が通る'],{col:GREEN,t0:.6,step:1.3})},'bright');
cap(.5,5.2,'要求は入れ子。決めるのはSMF、運ぶのはAMF。');
cap(5.6,11.6,'N4の2回目で、下りの道が通ります。');ev(.8,'tick');ev(2.1,'tick');ev(3.4,'tick');ev(4.7,'ok');

// ============================================================ 14. しめ
scene(14,'',TAG,(u,d,t)=>endcard(u,t,'道は、一手ずつ作られる。','PDUセッション確立：だれが何を決めるか'),'bright');
cap(.8,7,'AMFは配達、SMFが決める。一手ずつで、道ができます。');ev(2,'big');
