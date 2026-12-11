// 位置と通信の観測 — どこで、何が見えるか（通信の講義室 CHAPTER 17）
// 筋：1 台のクルマが LTE で網につながる 1 本の道。その道の途中に「目」を置き、どこで何が見えるか／見えないかを見ていく。
// 位置の分かり方の段階、Idle と Connected、LI の概説（IRI と CC）、ローミングの観測点と切り分けまで、同じ道の上で。
const TAG=['OBSERVE','#9FB3D9'];
const ob_c='#9FB3D9',ob_hss='#F28FB3',ob_gw='#F2A65A';

// ---- 道（全面）：UE → eNodeB → MME → GW、MME から HSS へ枝 ----
const ob_P={ue:[130,450],ran:[380,450],mme:[640,450],gw:[950,450],hss:[950,240]};
const ob_L={'ue-ran':[[194,450],[316,450]],'ran-mme':[[444,450],[576,450]],'mme-gw':[[704,450],[886,450]],'mme-hss':[[640,394],[640,240],[890,240]]};
function ob_road(u,t,o){o=o||{};const A=o.a??1,s=.95,lit=o.lit||{},al=o.al||{},dy=o.dy||0;
  for(const k in ob_L){const p=ob_L[k].map(q=>[q[0],q[1]+dy]);K.link(p,DIM,{dim:1,a:A*.8});if(lit[k]>0)K.link(p,GOLD2,{k:lit[k],a:A})}
  const P=ob_P,f=k=>al[k]??1;
  K.tcu(P.ue[0],P.ue[1]+dy,{s,label:'UE',sub:'クルマの通信機',a:A*f('ue')});
  K.cell(P.ran[0],P.ran[1]+dy,{s,label:'eNodeB',sub:'基地局',a:A*f('ran')});
  K.server(P.mme[0],P.mme[1]+dy,{s,label:'MME',sub:'在圏の管理',a:A*f('mme'),t});
  K.router(P.gw[0],P.gw[1]+dy,{s,label:'GW',sub:'S-GW / P-GW',a:A*f('gw'),t});
  K.db(P.hss[0],P.hss[1]+dy,{s,label:'HSS',sub:'加入者DB',a:A*f('hss')})}
// ---- 道（上の帯）：箱で小さく ----
const ob_B={ue:[130,215,'UE','tcu','クルマの通信機',TEAL],ran:[390,215,'eNodeB','cell','基地局',BLUE],mme:[650,215,'MME','server','在圏の管理',GOLD],gw:[910,215,'GW','router','S-GW / P-GW',ob_gw],hss:[650,105,'HSS','db','加入者DB',ob_hss]};
function ob_bnode(k,a,hit){const n=ob_B[k];K.node(n[0],n[1],170,66,n[2],{icon:n[3],col:n[5],sub:n[4],a:a??1,hit:hit||0})}
function ob_bar(a){a=a??1;
  [[[215,215],[305,215]],[[475,215],[565,215]],[[735,215],[825,215]],[[650,183],[650,138]]].forEach(p=>K.link(p,DIM,{dim:1,a:a*.8}));
  for(const k in ob_B)ob_bnode(k,a)}
function ob_note(s,a){txt(s||'図は説明用のイメージ',1244,702,14,DIM,{al:'right',w:700,a:a??1})}
// 見るもの／見えないものの小見出し
function ob_h(s,px,py,col,a){txt(s,px,py,22,col,{al:'left',w:900,a})}

// ============================================================ 1. 題
scene(7,'',TAG,(u,d,t)=>{K.bg('night',t);
  K.tcu(230,520,{s:1.2,a:seg(u,.2,.8)});K.cell(490,520,{s:1.2,a:seg(u,.4,1)});K.server(750,520,{s:1.2,a:seg(u,.6,1.2),t});K.db(1010,520,{s:1.2,a:seg(u,.8,1.4)});
  K.link([[300,520],[420,520]],ob_c,{k:seg(u,1.4,2.2)});K.link([[560,520],[680,520]],ob_c,{k:seg(u,2,2.8)});K.link([[820,520],[940,520]],ob_c,{k:seg(u,2.6,3.4)});
  K.eye(490,400,{s:1.2,look:Math.sin(u*2.2)*.7,a:seg(u,3,3.8)});
  title('位置と通信の観測','どこで、何が見えるか',seg(u,.4,1.4),{y:200,size:70,k:'通信の講義室 CHAPTER 17',kc:ob_c})},'cool');
cap(.6,6.6,'網のどこに立つと、何が見えるのか。');ev(.5,'ping');ev(3.2,'blip');

// ============================================================ 2. つかみ：目が道を渡る
scene(14,'網のどこに立つと、何が見えるか',TAG,(u,d,t)=>{K.bg('grid',t);
  const X=[130,380,630,880,1130],Y=430,A=seg(u,.2,.8);
  K.tcu(X[0],Y,{s:.9,label:'UE',sub:'クルマ',a:A});K.cell(X[1],Y,{s:.9,label:'eNodeB',sub:'基地局',a:A});K.server(X[2],Y,{s:.9,label:'MME',sub:'在圏の管理',a:A,t});K.db(X[3],Y,{s:.9,label:'HSS',sub:'加入者DB',a:A});K.router(X[4],Y,{s:.9,label:'GW',sub:'S-GW / P-GW',a:A,t});
  for(let i=0;i<4;i++)K.link([[X[i]+62,Y],[X[i+1]-62,Y]],DIM,{dim:1,a:A*.8});
  // 目が 4 か所を順に渡る
  const hop=ease(seg(u,3.6,4.4))+ease(seg(u,6,6.8))+ease(seg(u,8.4,9.2));
  const ep=along([[X[1],250],[X[2],250],[X[3],250],[X[4],250]],hop/3);
  K.eye(ep[0],ep[1],{s:1.3,look:Math.sin(u*2.4)*.6,a:seg(u,1.4,2.2)});
  const Q=[['今、どのセル？',1.9],['在圏は、どのエリア？',4.6],['契約は、どうなっている？',7],['IP は、あるか？',9.4]];
  Q.forEach((q,i)=>pill(q[0],X[i+1],Y+118,[BLUE,GOLD,ob_hss,ob_gw][i],{size:18,a:seg(u,q[1],q[1]+.6)}));
  pill('網は「人」ではなく、加入者・端末・セッション・在圏を管理している',640,640,GOLD,{size:20,a:seg(u,10.6,11.4)});
  },'cool');
cap(.5,5.2,'立つ場所が変われば、見えるものも変わる。');
cap(5.6,10.2,'基地局、MME、加入者DB、ゲートウェイ。');
cap(10.4,13.8,'網が管理しているのは、人ではなく、情報だ。');
ev(1.6,'ping');ev(4,'blip');ev(6.4,'blip');ev(8.8,'blip');ev(11,'ok');

// ============================================================ 3. 1 本の道：LTE Attach
const ob_steps=[[1,4.4,'① RRC 接続。Attach Request を出す'],[4.4,7.4,'② 基地局は NAS を MME へ中継する'],[7.4,10,'③ MME が HSS に、認証と契約の情報を求める'],[10,12.4,'④ 戻った情報で、EPS-AKA 認証と契約の確認'],[12.4,14.8,'⑤ S-GW / P-GW に、セッションを作る'],[14.8,17,'⑥ Attach 成立。UE は通信できる']];
scene(17,'1 台のクルマが、網につながるまで',TAG,(u,d,t)=>{K.bg('room',t,{dim:.3});
  const k=clamp(1-seg(u,7.2,9)),R=ob_L;
  const lit={'ue-ran':seg(u,1.4,4),'ran-mme':seg(u,4.8,7),'mme-hss':seg(u,7.8,9.8),'mme-gw':seg(u,12.8,14.6)};
  K.camTo(k,[640,360,1],[385,450,1.35],()=>{
    ob_road(u,t,{lit,a:seg(u,.2,.8)});
    packet(R['ue-ran'],seg(u,1.4,3.6),'Attach Request',GOLD2);
    packet(R['ran-mme'],seg(u,4.8,6.8),'NAS',GOLD2);
    packet(R['mme-hss'],seg(u,7.8,9.6),'S6a',ob_hss);
    packet(R['mme-hss'].slice().reverse(),seg(u,10.2,12),'認証・契約',ob_hss);
    packet(R['mme-gw'],seg(u,12.8,14.6),'セッション',ob_gw);
  });
  ob_steps.forEach(s=>pill(s[2],640,92,GOLD,{size:21,a:win(u,s[0],s[1],.3)}));
  K.stamp('Attach 成立',200,350,GREEN,seg(u,15,15.8),{size:30});
  if(u>15.6){[['ran',380,350],['mme',720,360],['hss',1040,240],['gw',950,350]].forEach((e,i)=>K.eye(e[1],e[2],{s:.55,look:Math.sin(u*2+i)*.6,a:seg(u,15.8+i*.2,16.4+i*.2)}))}
  },'cool');
cap(.5,6.4,'クルマはセルを選び、「つなぎたい」と伝える。');
cap(6.8,12.2,'MME が、加入者の台帳（HSS）から、認証と契約の情報を受け取る。');
cap(12.6,16.8,'セッションができて、Attach が成立する。');
ev(1.6,'up');ev(4.8,'up');ev(7.8,'whoosh');ev(10.2,'dn');ev(12.8,'whoosh');ev(15.2,'big');

// ============================================================ 4. 基地局に立つ
scene(14,'基地局に立つと',TAG,(u,d,t)=>{K.bg('grid',t);
  ob_bar(1);K.spot(390,215,115,seg(u,.5,1.3)*.72);ob_bnode('ran',1,seg(u,1.2,1.8));
  line(390,250,390,284,BLUE,2,{dash:[4,6],a:seg(u,1.4,2)});
  K.eye(390,322,{s:.8,look:Math.sin(u*1.8)*.7,a:seg(u,1.2,1.8)});
  ob_h('ここで見るもの',60,398,GREEN,seg(u,1.8,2.4));
  K.checklist(60,424,520,['Serving Cell の情報','RRC 接続の状態','Measurement Report'],seg(u,2.4,6)*3,{rowH:52});
  ob_h('ここで気をつけること',660,398,RED,seg(u,7,7.6));
  K.checklist(660,424,540,[{label:'NAS の終端',ng:true,sub:'MME へ中継'},{label:'端末の位置',ng:true,sub:'基地局の位置とは別'}],seg(u,7.6,10.6)*2,{rowH:60});
  pill('最初の切り分け：電波で落ちたか、Attach 以降で落ちたか',640,660,GOLD,{size:19,a:seg(u,11,11.8)});
  },'cool');
cap(.5,6.6,'基地局では、つながっているセルと、無線の状態が見える。');
cap(7,10.6,'ただし NAS は終端せず、MME へ中継する。');
cap(11,13.8,'電波の問題かどうかは、ここで分ける。');
ev(1.2,'ping');ev(3,'tick');ev(4.2,'tick');ev(5.4,'tick');ev(8.4,'no');ev(10,'no');

// ============================================================ 5. MME に立つ
scene(14,'MME に立つと',TAG,(u,d,t)=>{K.bg('grid',t);
  ob_bar(1);K.spot(650,215,115,seg(u,.5,1.3)*.72);ob_bnode('mme',1,seg(u,1.2,1.8));
  line(650,248,650,284,GOLD,2,{dash:[4,6],a:seg(u,1.4,2)});
  K.eye(650,322,{s:.8,look:Math.sin(u*1.8)*.7,a:seg(u,1.2,1.8)});
  ob_h('ここで見るもの',60,398,GREEN,seg(u,1.8,2.4));
  K.checklist(60,424,540,['IMSI / GUTI','TAI（Tracking Area）','UE コンテキスト','Serving eNodeB','Attach の Reject cause'],seg(u,2.4,8)*5,{rowH:46});
  ob_h('ここで言い切れないこと',680,398,RED,seg(u,8.4,9));
  K.checklist(680,424,520,[{label:'Idle 中の今のセル',ng:true,sub:'TA 単位が基本'}],seg(u,9,10.2),{rowH:60});
  pill('4G の障害解析の交差点。まず NAS の原因コード',640,660,GOLD,{size:19,a:seg(u,10.8,11.6)});
  },'cool');
cap(.5,6.6,'MME では、だれが、どのエリアにいるかが見える。');
cap(7,11,'待ち受け中のセルまでは、常には持たない。');
cap(11.2,13.8,'失敗したら、まず原因コード。');
ev(1.2,'ping');ev(3,'tick');ev(4.2,'tick');ev(5.4,'tick');ev(6.6,'tick');ev(9.4,'no');

// ============================================================ 6. HSS と GW に立つ
scene(14,'HSS と GW に立つと',TAG,(u,d,t)=>{K.bg('grid',t);
  ob_bar(1);K.spot(780,160,330,seg(u,.5,1.3)*.6);ob_bnode('hss',1,seg(u,1.2,1.8));ob_bnode('gw',1,seg(u,1.6,2.2));
  K.eye(850,105,{s:.7,look:Math.sin(u*1.8)*.7,a:seg(u,1.2,1.8)});
  K.eye(910,322,{s:.8,look:Math.sin(u*1.8+1)*.7,a:seg(u,1.6,2.2)});
  line(910,250,910,284,ob_gw,2,{dash:[4,6],a:seg(u,1.8,2.4)});
  ob_h('HSS で見るもの',60,398,ob_hss,seg(u,2.2,2.8));
  K.checklist(60,424,540,['加入者の登録','Roaming の許可','APN の登録','S6a の結果コード'],seg(u,2.8,6.4)*4,{rowH:48});
  ob_h('GW で見るもの',680,398,ob_gw,seg(u,6.8,7.4));
  K.checklist(680,424,540,['UE の IP アドレス','APN と PDN セッション','GTP トンネルの TEID','NAT/Firewall のログ'],seg(u,7.4,11)*4,{rowH:48});
  pill('Attach は成功、でもデータだけ不通 → 制御とデータを分けて見る',640,660,GOLD,{size:19,a:seg(u,11.4,12.2)});
  },'cool');
cap(.5,6.4,'HSS では、契約が正しく登録されているかを見る。');
cap(6.8,11.2,'GW では、IP とセッションができているかを見る。');
cap(11.4,13.8,'制御とデータは、分けて確かめる。');
ev(1.4,'ping');ev(3.2,'tick');ev(4.4,'tick');ev(5.6,'tick');ev(7.8,'tick');ev(9,'tick');ev(10.2,'tick');

// ============================================================ 7. 別々の情報
scene(14,'見えるものは、別々の情報',TAG,(u,d,t)=>{K.bg('grid',t);
  const dy=0;ob_road(u,t,{dy,lit:{'ue-ran':1,'ran-mme':1,'mme-hss':1,'mme-gw':1},a:1});
  const P=ob_P,tg=(s,px,py,col,a)=>pill(s,px,py,col,{size:18,a});
  const ic=[ob_hss,BLUE,GREEN];
  const a1=seg(u,2,2.6),a2=seg(u,3.2,3.8),a3=seg(u,5.4,6),a4=seg(u,6.4,7),a5=seg(u,7.4,8),a6=seg(u,9.4,10);
  tg('MSISDN 等（契約）',P.hss[0]+170,P.hss[1]+dy-20,ob_hss,a1);tg('IMSI',P.hss[0]+170,P.hss[1]+dy+24,ob_hss,a2);
  tg('加入者コンテキスト',P.mme[0],P.mme[1]+dy+122,GOLD,a3);tg('TAI',P.mme[0],P.mme[1]+dy+168,GOLD,a4);
  tg('Serving Cell',P.ran[0],P.ran[1]+dy+122,BLUE,a5);
  tg('PDN Session',P.gw[0],P.gw[1]+dy+122,ob_gw,a6);
  K.steps(640,110,1000,[{label:'Identity',sub:'だれの'},{label:'Mobility',sub:'どこに'},{label:'Session',sub:'どの道'},{label:'Service',sub:'何の用'}],seg(u,2,10.5)*4,{t});
  pill('別々の情報。混同しないで、この順に整理する',640,672,GOLD,{size:20,a:seg(u,11,11.8)});
  },'cool');
cap(.5,5.8,'契約の番号、IMSI、MME 上の情報、セル、セッション。');
cap(6.2,9.6,'これらは、別々の情報だ。');
cap(9.8,13.8,'識別、居場所、セッション、サービスの順に整理する。');
ev(2,'tick');ev(3.2,'tick');ev(5.4,'tick');ev(6.4,'tick');ev(7.4,'tick');ev(9.4,'tick');ev(11.2,'ok');

// ============================================================ 8. 位置の段階
scene(15,'位置の分かり方は、一段ではない',TAG,(u,d,t)=>{K.bg('paper',t);
  const cx=300,cy=390,R=[[235,ob_c],[150,BLUE],[90,GOLD],[42,GREEN]];
  const at=i=>seg(u,1.4+i*2.6,2.1+i*2.6);
  R.forEach((r,i)=>{const a=at(i);if(a>0){circ(cx,cy,r[0]*ease(a),r[1],{a:.09*a});circ(cx,cy,r[0]*ease(a),r[1],{stroke:1,lw:3,a:a*(i===3?1:.9),glow:r[1],blur:10})}});
  K.tcu(cx,cy,{s:.5,a:seg(u,.4,1)});
  // 基地局の位置と端末の位置は別
  const tw2=seg(u,10.4,11);K.cell(190,285,{s:.5,a:tw2});line(222,310,cx-26,cy-16,DIM,2,{dash:[5,6],a:tw2});
  pill('基地局の位置 ≠ 端末の位置',cx,660,GOLD,{size:19,a:tw2});
  const k=at(0)+at(1)+at(2)+at(3),cur=Math.min(3,Math.floor(Math.max(0,(u-1.4)/2.6)));
  K.table(620,120,{cols:[{label:'レベル',w:180},{label:'代表情報・方式',w:430}],
    rows:[['在圏エリア','TAI / Tracking Area'],['Serving Cell','ECGI / NR Cell Identity'],['無線測位','E-CID・OTDOA・UL/DL-TDOA・Multi-RTT 等'],['衛星測位連携','A-GNSS 等']],
    k,rowH:68,size:19,col:ob_c,hdrH:44,hl:u>1.4&&u<10.4?[[cur,-1,[ob_c,BLUE,GOLD,GREEN][cur]]]:[]});
  pill('精度は、環境・実装・端末の対応しだい',920,500,GOLD,{size:19,a:seg(u,9,9.8)});
  pill('良い条件では高精度になり得る。常に同じではない',920,552,GREEN,{size:18,a:seg(u,9.6,10.4)});
  ob_note('円の大きさは説明用のイメージ',seg(u,1.4,2));
  },'cool');
cap(.5,6.4,'位置は、段階で変わる。まず在圏エリア、次にセル。');
cap(6.8,11.4,'さらに無線の測位、衛星の測位。精度は、条件しだいだ。');
cap(11.6,14.8,'基地局の場所＝端末の場所、ではない。');
ev(1.4,'ping');ev(4,'ping');ev(6.6,'ping');ev(9.2,'ping');ev(10.6,'tick');

// ============================================================ 9. 落とし穴：Idle と Connected
function ob_cells(cx,cy,lit,a){const C=[[0,0],[-100,0],[100,0],[-50,-87],[50,-87],[-50,87],[50,87]];
  C.forEach((c,i)=>{const on=lit===i;circ(cx+c[0],cy+c[1],50,on?GREEN:ob_c,{stroke:1,lw:on?4:2,a:a*(on?1:.55),glow:on?GREEN:null,blur:12});if(on)circ(cx+c[0],cy+c[1],50,GREEN,{a:a*.18})});return C}
scene(16,'落とし穴：待ち受け中は、常にピンポイントではない',TAG,(u,d,t)=>{K.bg('grid',t);
  const ST=K.states({nodes:[{id:'i',label:'ECM-IDLE',sub:'待ち受け中',x:300,y:185,col:ob_c,w:210},{id:'c',label:'Connected',sub:'通信中',x:900,y:185,col:GREEN,w:210}],
    edges:[{from:'i',to:'c',label:'Paging'},{from:'c',to:'c',label:'Handover'}]});
  ST.draw(u,seg(u,.2,.8),{cur:u<7?'i':'c',from:'i',to:'c',k:ease(seg(u,5.6,7)),show:seg(u,.6,2)*2,t});
  const A=seg(u,.8,1.4);
  // 左：Idle。Tracking Area 単位
  K.zone(110,300,380,310,'Tracking Area',ob_c,{a:A});ob_cells(300,455,-1,A);
  const q=seg(u,1.6,2.2)*(1-seg(u,5.4,5.8));if(q>0){K.badge('?',300+Math.sin(u*1.6)*100,455+Math.cos(u*1.3)*60,GOLD,{r:20,fill:1,a:q})}
  pill('MME は、エリア単位で管理（基本）',300,638,ob_c,{size:17,a:seg(u,2.6,3.2)});
  // Paging の波
  if(u>5.4&&u<8)K.rings(300,455,t,GOLD,{max:170,a:seg(u,5.4,5.8)*(1-seg(u,7.2,8)),n:3});
  // 右：Connected。セルが具体になる
  const cs=ob_cells(900,455,-1,A*.4*(1-seg(u,7.4,8)));
  const trip=[[100,0],[0,0],[-50,-87]],pp=ease(seg(u,9.4,14)),w=along(trip.map(c=>[900+c[0],455+c[1]]),pp);
  let best=0,bd=1e9;cs.forEach((c,i)=>{const dd=Math.hypot(900+c[0]-w[0],455+c[1]-w[1]);if(dd<bd){bd=dd;best=i}});
  const B=seg(u,7.4,8);if(B>0){ob_cells(900,455,best,B);K.tcu(w[0],w[1],{s:.42,a:B})}
  pill('Serving Cell が具体になる',900,638,GREEN,{size:17,a:seg(u,8,8.6)});
  pill('移動中は、Measurement Report と Handover でセルが変わる',900,290,GOLD,{size:16,a:seg(u,10.6,11.4)});
  K.cross(300,455,40,RED,seg(u,3.8,4.4)*(1-seg(u,5.4,5.8)));
  pill('Idle 中は、現在セルを常に持つとは限らない',640,688,RED,{size:18,a:seg(u,12.4,13.2)});
  ob_note('図は説明用のイメージ',seg(u,1,1.6));
  },'tense');
cap(.5,5.6,'待ち受け中は、エリアの単位で管理するのが基本。');
cap(6,10.8,'着信などで Paging し、端末が応えて通信中に。');
cap(11,15.6,'通信中はセルが具体に。常時ピンポイント追跡ではない。');
ev(2,'tick');ev(4,'no');ev(5.6,'whoosh');ev(7.4,'ok');ev(9.6,'blip');ev(12.6,'buzz');

// ============================================================ 10. Lawful Interception（概説）
scene(17,'法令にもとづく傍受のしくみ（概説）',TAG,(u,d,t)=>{K.bg('room',t,{dim:.35});
  const A=seg(u,.2,.8),Y=300;
  pill('公開規格の範囲での、しくみの概説',640,92,GOLD,{size:20,a:seg(u,.4,1)});
  pill('「規格上可能」＝「任意に利用可能」ではない',640,140,RED,{size:19,a:seg(u,1.2,2)});
  K.tcu(130,Y,{s:.85,label:'UE',a:A});K.cloud(640,Y,{s:1.05,label:'MNO の網',a:A});K.server(1140,Y,{s:.85,label:'アプリ',sub:'サービス側',a:A,t});
  const L=[[200,Y],[560,Y],[740,Y],[1060,Y]];K.link(L,DIM,{dim:1,a:A});
  const e2=seg(u,9,9.8);
  if(e2<1)K.flowDots(L,t,GOLD2,{n:6,speed:.2,a:seg(u,1.6,2.4)*(1-e2)});
  if(u>9){const f=(t*.16)%1;for(let i=0;i<3;i++){const q=along(L,(f+i/3)%1);K.shield(q[0],q[1]-4,{s:.4,mark:'lock',col:GREEN,a:e2})}}
  pill('網は IP パケットを運ぶ',640,215,TEAL,{size:19,a:seg(u,2,2.8)});
  // IRI / CC
  const cd=(px,col,h,sub,body,a)=>{rr(px,430,540,132,14,{fill:'rgba(8,16,30,.94)',stroke:col,lw:2.5,a,glow:col,blur:10});txt(h,px+28,458,28,col,{al:'left',w:900,a});txt(sub,px+28,490,16,DIM,{al:'left',a});txt(body,px+28,528,19,INK,{al:'left',a})};
  cd(70,TEAL,'IRI','Intercept Related Information','識別・時刻・セッション・位置関連情報等',seg(u,4,4.8));
  cd(670,GOLD,'CC','Content of Communication','対象サービスにおける通信内容',seg(u,6.4,7.2));
  pill('E2EE のアプリ通信：運んでいても、それだけで平文は読めない',640,610,GREEN,{size:19,a:seg(u,11,11.8)});
  pill('原典の入口：TS 33.126 / 33.127 / 33.128 系',640,660,ob_c,{size:17,a:seg(u,13.6,14.4)});
  },'cool');
cap(.5,5,'ここは、公開規格の範囲での、しくみの概説。');
cap(5.4,10.2,'IRI は通信に関わる情報、CC は通信の中身。');
cap(10.6,16.6,'運べることと、平文が読めることは別の話だ。');
ev(1.2,'tick');ev(4.2,'ping');ev(6.6,'ping');ev(11.2,'ok');

// ============================================================ 11. ローミング：観測点が分かれる
scene(17,'ローミング：観測点が、網に分かれる',TAG,(u,d,t)=>{K.bg('world',t,{dim:.35});
  const lbo=seg(u,8.6,9.6),A=seg(u,.2,.8),Y=330;
  K.zone(40,120,600,500,'VPLMN（訪問先の網）',GOLD,{a:A});K.zone(660,120,580,500,'HPLMN（ホームの網）',TEAL,{a:A});
  // モード札
  pill('S8HR',560,76,GOLD,{size:20,a:A,glow:lbo<.5?GOLD:null,fill:lbo<.5?'rgba(217,184,74,.28)':null});pill('LBO',720,76,TEAL,{size:20,a:A,glow:lbo>=.5?TEAL:null,fill:lbo>=.5?'rgba(92,195,199,.28)':null});
  K.tcu(110,Y,{s:.7,label:'UE',a:A});
  K.node(270,Y,150,64,'RAN/MME',{icon:'cell',col:BLUE,sub:'現地の無線・在圏',a:A});
  const sg=lbo<.5?'V-SGW':'V-PGW',sgs=lbo<.5?'中継':'出口';
  K.node(500,Y,150,64,sg,{icon:'router',col:GOLD,sub:sgs,a:A,hit:seg(u,8.8,9.6)*(1-seg(u,9.6,10))});
  K.node(790,Y,150,64,'H-PGW',{icon:'router',col:ob_gw,sub:'出口',a:A*(1-lbo*.65)});
  K.node(1070,Y,170,64,lbo<.5?'Home IMS':'S-CSCF',{icon:'server',col:ob_hss,sub:'ホーム側',a:A});
  // 線
  K.link([[170,Y],[195,Y]],DIM,{dim:1,a:A});K.link([[345,Y],[425,Y]],DIM,{dim:1,a:A});
  const s1=seg(u,1.4,2.4),s2=seg(u,2.6,3.6),s3=seg(u,4,5.4),s4=seg(u,5.8,6.8);
  K.link([[140,Y],[195,Y]],GOLD2,{k:s1,a:A});K.link([[345,Y],[425,Y]],GOLD2,{k:s1,a:A});
  K.link([[575,Y],[715,Y]],GOLD2,{k:s3*(1-lbo),a:A*(1-lbo)});K.link([[865,Y],[985,Y]],GOLD2,{k:s4*(1-lbo),a:A*(1-lbo)});
  pill('S8',645,Y-34,GOLD,{size:17,a:seg(u,4.6,5.2)*(1-lbo)});
  // LBO の道
  K.node(500,500,150,64,'P-CSCF',{icon:'server',col:BLUE,sub:'訪問側',a:lbo});
  K.link([[500,362],[500,468]],GOLD2,{k:lbo,a:lbo});K.link([[575,500],[1070,500],[1070,362]],GOLD2,{k:seg(u,10.2,12),a:lbo});
  pill('IMS 制御をホームへ',820,500+34,TEAL,{size:16,a:seg(u,11.2,12)});
  // 目
  const e1=seg(u,2.6,3.4);K.eye(270,235,{s:.7,look:Math.sin(u*2)*.6,a:e1});pill('VPLMN：無線・在圏',270,405,GOLD,{size:17,a:seg(u,3.2,3.8)});
  const ex=790-290*ease(seg(u,8.6,9.8)),pv=seg(u,5.6,6.2);
  K.eye(ex,235,{s:.7,look:Math.sin(u*2+1)*.6,a:seg(u,4.2,5)});
  pill('PDN の出口と Home IMS は HPLMN 側',790,405,TEAL,{size:17,a:pv*(1-seg(u,8.4,8.9))});
  pill('IP も VPLMN 側へ',500,405,GOLD,{size:17,a:seg(u,9.8,10.4)});
  pill('位置に近い観測点と、契約・サービスの観測点が、別の事業者に',640,588,GOLD,{size:19,a:seg(u,7.2,8)*(1-seg(u,8.4,8.9))});
  pill('LBO：出口が訪問側に。制度との整合は、個別に確認する',640,660,GOLD,{size:19,a:seg(u,12.6,13.4)});
  },'cool');
cap(.5,6.4,'海外では、現地のセルにつながる。無線と在圏は、訪問先の網。');
cap(6.8,12.4,'S8HR では、出口と IMS がホーム側に寄る。');
cap(12.8,16.6,'LBO では、IP の出口も訪問側に寄る。');
ev(1.6,'up');ev(4.4,'whoosh');ev(5.8,'whoosh');ev(8.8,'big');ev(12.8,'tick');

// ============================================================ 12. 海外だけ不可の切り分け
scene(15,'「海外だけ不可」の切り分け',TAG,(u,d,t)=>{K.bg('paper',t);
  txt('海外だけ不可（国内では動く）',390,86,24,INK,{w:900,a:seg(u,.2,.8)});
  const N=[{id:'q1',kind:'q',label:['訪問先に','Attach 成功？'],x:330,y:190,w:240},
    {id:'a1',kind:'a',label:['Roaming 許可','PLMN 選択'],sub:'VPLMN の Reject',x:130,y:360,w:210},
    {id:'q2',kind:'q',label:['データは通る','VoLTE だけ不可？'],x:540,y:360,w:250},
    {id:'a2',kind:'a',label:['IMS roaming','S8HR / LBO 条件'],x:390,y:540,w:220},
    {id:'a3',kind:'a',label:['PDN Session','Home Routing'],x:650,y:540,w:190}];
  const TR=K.tree({nodes:N,edges:[{from:'q1',to:'a1',label:'いいえ'},{from:'q1',to:'q2',label:'はい'},{from:'q2',to:'a2',label:'はい'},{from:'q2',to:'a3',label:'いいえ'}]});
  TR.draw(u,seg(u,.4,1.2),{path:['q1','q2','a2'],k:seg(u,2,9)*2});
  pill('S8 / PDN / IMS の経路を確認',720,262,GOLD,{size:16,a:seg(u,6,6.8)});
  txt('国内で動くなら、端末の基本機能は生きている可能性が高い',390,630,17,DIM,{a:seg(u,1.2,2)});
  // Identity Resolution
  txt('IoT：Identity Resolution',1030,92,22,GOLD,{w:900,a:seg(u,8,8.8)});
  K.steps(1030,370,470,[{label:'機器シリアル'},{label:'通信モジュール'},{label:'ICCID'},{label:'IMSI'},{label:'Session'},{label:'Visited PLMN'}],seg(u,8.6,14)*6,{vert:true,bw:300,h:50,t,a:seg(u,8,8.8)});
  },'cool');
cap(.5,7.2,'まず症状から切る。海外だけ不可なら、訪問先への Attach から見る。');
cap(7.6,14.8,'IoT 機器では、機器から訪問先の網まで、識別をたどるのが核心だ。');
ev(2,'tick');ev(4.4,'tick');ev(6.8,'ping');ev(9.2,'tick');ev(12,'tick');ev(14,'ok');

// ============================================================ 13. まとめ
scene(12,'',TAG,(u,d,t)=>{K.bg('grid',t,{dim:.2});
  K.recap(u,['道の途中に目を置くと、見えるものが変わる','待ち受け中はエリアが基本、通信中はセルが具体に','IRI と CC は別。運べても平文とは限らない','ローミングでは、観測点が事業者に分かれる'],{col:ob_c,t0:.6,step:1.3})},'bright');
cap(.5,5.6,'どこに立つかで、見えるものが決まる。');
cap(6,11.4,'見えないものは、見えないと知っておく。');
ev(.8,'tick');ev(2.1,'tick');ev(3.4,'tick');ev(4.7,'ok');

// ============================================================ 14. しめ
scene(14,'',TAG,(u,d,t)=>endcard(u,t,'どこに立つかで、見えるものが決まる。','位置と通信の観測'),'bright');
cap(.8,7,'目を置く場所を選べば、調べる道が見えてくる。');ev(2,'big');
