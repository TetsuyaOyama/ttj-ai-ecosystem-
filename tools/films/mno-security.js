// MNOのセキュリティ — 通信事業者の担当者が守ること（通信の講義室 第46章）
// 筋：網を 1 枚の見取り図にし、外とつながる口を 1 つずつ照らして、その口で守ることを置いていく。
const ms_P='#F28FB3';
const TAG=['MNO SECURITY',ms_P];
const ms_C={op:BLUE,net:TEAL,cus:GREEN,ops:GOLD};

// ---- 台本内の小さな部品（ms 接頭辞）----
function ms_note(s,a=1){txt(s||'図は説明用のイメージ',1244,702,14,DIM,{al:'right',w:700,a})}
function ms_head(n,s,sub,col,a=1){K.badge(String(n),66,48,col,{r:22,fill:1,a});txt(s,102,46,28,INK,{al:'left',w:900,a});if(sub)txt(sub,102,78,16,DIM,{al:'left',w:700,a})}
function ms_rec(s,a){pill('残す記録：'+s,1040,650,ms_P,{size:17,a})}
const ms_G=[
 {ic:'cloud',out:[120,270],lab:'他事業者',nd:[420,270],nm:'信号網',sb:'SS7・Diameter',nic:'router',col:BLUE,lk:[[178,270],[314,270]]},
 {ic:'globe',out:[1160,270],lab:'企業・ネット',nd:[860,270],nm:'UPF/P-GW',sb:'ユーザープレーン',nic:'router',col:TEAL,lk:[[1100,270],[966,270]]},
 {ic:'office',out:[1160,450],lab:'お客さま',nd:[860,450],nm:'CMP/BSS',sb:'SIM一覧・API',nic:'doc',col:GREEN,lk:[[1100,450],[966,450]]},
 {ic:'operator',out:[120,450],lab:'運用する人',nd:[420,450],nm:'管理プレーン',sb:'OAM・管理API',nic:'gear',col:GOLD,lk:[[178,450],[314,450]]}];
// 1 つの口（外の相手＋内側の装置＋つなぎ線）。a：濃さ、kk：線ののび
function ms_gate(i,t,a,kk,hit){const g=ms_G[i];
  K.link(g.lk,g.col,{k:kk,arrow:1,a});
  K[g.ic](g.out[0],g.out[1],{s:.85,label:g.lab,col:g.col,a,t});
  K.node(g.nd[0],g.nd[1],212,72,g.nm,{icon:g.nic,col:g.col,sub:g.sb,led:GREEN,a,hit:hit||0})}
// 見取り図。lit：照らす口（-1 なら全部ふつう）
function ms_map(u,t,lit,st){st=st||{};
  K.zone(290,150,700,440,'通信事業者の網',ms_P,{fill:'rgba(242,143,179,.05)',a:seg(u,.3,.9)});
  const c=(i)=>lit<0||lit===i?1:.25;
  K.node(640,270,172,72,'加入者DB',{icon:'db',col:ms_P,sub:'HSS/UDM',led:GREEN,a:seg(u,1,1.6)*(lit<0?1:.25)});
  K.node(640,450,172,72,'RSP',{icon:'sim',col:ms_P,sub:'eUICC等',led:GREEN,a:seg(u,1.4,2)*(lit<0?1:.25)});
  ['5G SBA','仮想基盤','物理・供給'].forEach((s,i)=>pill(s,490+i*150,548,ms_P,{size:16,a:seg(u,2+i*.3,2.6+i*.3)*(lit<0?1:.25)}));
  for(let i=0;i<4;i++){const a=seg(u,st.t0+i*1,st.t0+.6+i*1)*c(i);ms_gate(i,t,a,seg(u,st.t0+.5+i*1,st.t0+1.2+i*1),0)}}

// ============================================================ 1. 題
scene(6,'',TAG,(u,d,t)=>{K.bg('night',t);
  const a=seg(u,.4,1.2);
  K.zone(390,330,500,240,'通信事業者の網',ms_P,{fill:'rgba(242,143,179,.06)',a});
  K.shield(640,450,{s:1.3,mark:'lock',col:ms_P,a:seg(u,.8,1.6),label:''});
  K.cloud(170,450,{s:.9,col:BLUE,a:seg(u,1,1.6)});K.globe(1110,450,{s:.9,col:TEAL,a:seg(u,1.2,1.8),rot:t});
  const L1=[[240,450],[390,450]],L2=[[890,450],[1040,450]];
  K.link(L1,BLUE,{k:seg(u,1.8,2.8),arrow:1});K.link(L2,TEAL,{k:seg(u,2,3),arrow:1});
  K.flowDots(L1,t,GOLD2,{n:4,a:seg(u,3,3.6)});K.flowDots(L2,t,GOLD2,{n:4,a:seg(u,3.2,3.8),rev:1});
  title('MNOのセキュリティ','通信事業者の担当者が守ること',seg(u,.4,1.4),{y:190,size:72,k:'通信の講義室 第46章',kc:ms_P})},'cool');
cap(.6,5.8,'通信事業者が、網の側で何を守るのか。その考え方を追います。');ev(.8,'ping');ev(3,'whoosh');

// ============================================================ 2. つかみ
scene(11,'守る場所は一つではない',TAG,(u,d,t)=>{K.bg('grid',t);
  K.qa(u,['通信事業者が守る場所は','一か所ではない'],{sub:'加入者、網、運用者、企業間の接続。複数の境目を同時に守る。',col:ms_P})},'cool');
cap(.5,5.6,'守る場所は一つではありません。いくつもの境目があります。');
cap(6,10.6,'どこから、何を守るのか。見取り図で考えます。');ev(.6,'ping');

// ============================================================ 3. 見取り図
scene(18,'網を 1 枚の見取り図に',TAG,(u,d,t)=>{K.bg('grid',t);
  const lit=u<12.2?-1:Math.min(3,Math.floor((u-12.2)/1.3));
  ms_map(u,t,lit,{t0:5.8});
  if(lit>=0){const g=ms_G[lit],y=lit<2?(lit===0?214:214):(lit<3?392:392);
    const x0=Math.min(g.out[0],g.nd[0]-106)-80,x1=Math.max(g.out[0],g.nd[0]+106)+80,yy=g.nd[1];
    rr(x0,yy-70,x1-x0,140,18,{stroke:g.col,lw:3,glow:g.col,a:.9});
    pill('口'+['①','②','③','④'][lit]+' '+g.lab,(x0+x1)/2,yy-96,g.col,{size:19})}
  ms_note('4 つの口の分け方は説明用の整理',seg(u,5.8,6.4));
  },'cool');
cap(.5,5.4,'網を、1枚の見取り図にします。');
cap(5.8,11.8,'口を4つに分けます。他事業者、企業とネット、お客さま、運用する人。');
cap(12,17.6,'口を1つずつ照らして、守ることを置きます。');ev(1,'tick');ev(1.6,'tick');ev(6,'ping');ev(7,'ping');ev(8,'ping');ev(9,'ping');ev(12.2,'tick');ev(13.5,'tick');ev(14.8,'tick');ev(16.1,'tick');

// ============================================================ 4. 口① 他事業者
scene(15,'口① 他事業者',TAG,(u,d,t)=>{K.bg('world',t,{dim:.45});
  ms_head(1,'口① 他事業者','信号網と、ローミングの境界',BLUE,seg(u,.1,.6));
  const a1=seg(u,.3,.9);
  const PA=[[190,250],[338,330]],PB=[[190,470],[336,384]],PO=[[466,355],[618,355]];
  K.link(PA,BLUE,{k:seg(u,1.8,2.6),arrow:1,a:a1});K.link(PB,RED,{dim:1,k:seg(u,1.8,2.6),a:a1});K.link(PO,BLUE,{k:seg(u,2.4,3.2),arrow:1});
  K.flowDots(PA,t,GOLD2,{n:3,a:seg(u,3.2,3.8)});K.flowDots(PO,t,GOLD2,{n:3,a:seg(u,3.4,4)});
  const q=((u-3.6)*.5)%1;if(u>3.6){const p=q/.8;if(p<1)packet(PB,p,'',RED);else K.cross(332,388,26,RED,Math.min(1,(q-.8)*8)*(1-seg(q,.95,1)))}
  K.cloud(120,230,{s:.8,label:'許可した相手',col:BLUE,a:a1});
  K.cloud(120,480,{s:.8,label:'許可にない相手',sub:'例（架空）',col:RED,a:a1,on:.7});
  K.shield(400,355,{s:1.15,mark:'check',col:BLUE,a:seg(u,1.2,1.8)});txt('境界',400,420,17,BLUE,{w:700,a:seg(u,1.4,2)});
  K.node(722,355,212,72,'信号網',{icon:'router',col:BLUE,sub:'SS7・Diameter',led:GREEN,a:seg(u,1.2,1.8),hit:win(u,3.4,4.2,.3)});
  K.eye(722,262,{s:.55,look:Math.sin(u*2)*.6,a:seg(u,6.6,7.2)});
  K.checklist(880,135,360,['許可した相手（peer）','メッセージの妥当性','監視','rate制御','合意した相互接続','5GのSEPP等の役割','相手障害時の手順'],seg(u,5.4,10)*4+seg(u,10.4,14.2)*3,{rowH:50,col:BLUE});
  pill('監視',1040,650,ms_P,{size:17,a:seg(u,7.4,8)});ms_note('図は説明用のイメージ',seg(u,.5,1))},'cool');
cap(.5,5,'ほかの事業者とつなぐ口。信号をやりとりする網です。');
cap(5.4,10,'許可した相手か、中身は妥当か。見張り、量も制御します。');
cap(10.4,14.6,'合意した相互接続と、相手に障害が出たときの手順も。');ev(1.4,'ping');ev(3.6,'ok');ev(4.6,'no');ev(5.6,'tick');ev(7.4,'tick');ev(10.6,'tick');

// ============================================================ 5. 口② 企業・ネット
scene(15,'口② 企業・インターネット',TAG,(u,d,t)=>{K.bg('room',t,{dim:.35});
  ms_head(2,'口② 企業・インターネット','ユーザープレーンと、企業APN',TEAL,seg(u,.1,.6));
  const a1=seg(u,.3,.9);
  K.zone(590,140,320,170,'A社の閉域',TEAL,{a:a1,fill:'rgba(111,200,240,.05)'});K.zone(590,420,320,170,'B社の閉域',GOLD,{a:a1,fill:'rgba(240,166,90,.05)'});
  const LA=[[165,230],[310,320]],LB=[[165,470],[310,380]],UA=[[506,330],[590,260]],UB=[[506,380],[590,470]];
  K.link(LA,TEAL,{k:seg(u,1.6,2.4),arrow:1,a:a1});K.link(LB,GOLD,{k:seg(u,1.8,2.6),arrow:1,a:a1});
  K.link(UA,TEAL,{k:seg(u,2.4,3.2),arrow:1,a:a1});K.link(UB,GOLD,{k:seg(u,2.6,3.4),arrow:1,a:a1});
  K.flowDots(LA.concat([[400,350]]).slice(0,2),t,TEAL,{n:3,a:seg(u,3.4,4)});K.flowDots(LB,t,GOLD,{n:3,a:seg(u,3.6,4.2)});
  K.flowDots(UA,t,TEAL,{n:3,a:seg(u,3.6,4.2)});K.flowDots(UB,t,GOLD,{n:3,a:seg(u,3.8,4.4)});
  K.tcu(110,230,{s:.7,label:'A社の機器',col:TEAL,a:a1});K.tcu(110,470,{s:.7,label:'B社の機器',col:GOLD,a:a1});
  K.node(400,350,214,72,'UPF/P-GW',{icon:'router',col:TEAL,sub:'企業APN',led:GREEN,a:a1,hit:win(u,3.4,4.2,.3)});
  K.server(750,225,{s:.7,col:TEAL,a:a1,t});K.server(750,505,{s:.7,col:GOLD,a:a1,t});
  K.firewall(750,365,{s:.55,k:seg(u,5,6.4),t,flame:false});
  const q=((u-5)*.55)%1;if(u>5&&q<.8){const p=q/.8;circ(750,282+(318-282)*p*.9,7,RED,{glow:RED,blur:14,a:1-p*.3})}else if(u>5&&q<.95)K.cross(750,326,18,RED,Math.min(1,(q-.8)*10)*(1-seg(q,.9,.95)));
  txt('混ざらない',840,365,16,TEAL,{w:700,al:'left',a:seg(u,5.8,6.4)});
  K.checklist(940,140,300,['企業間の分離','sourceの検証','routeの設計','容量','IPv6','DDoS対応'],seg(u,5.4,9.6)*4+seg(u,10.4,13)*2,{rowH:52,col:TEAL});
  ms_note('図は説明用のイメージ',seg(u,.5,1))},'cool');
cap(.5,5.2,'お客さまの機器が出ていく口。企業ごとの閉じた道もあります。');
cap(5.6,10,'企業ごとに分け、送り元を確かめ、経路と容量も見ます。');
cap(10.4,14.6,'IPv6の扱いと、DDoSへの備えも確かめます。');ev(1.6,'whoosh');ev(3.6,'ping');ev(5.6,'tick');ev(6.4,'ok');ev(10.6,'tick');

// ============================================================ 6. 口③ お客さま
scene(15,'口③ お客さま',TAG,(u,d,t)=>{K.bg('desk',t,{dim:.3});
  ms_head(3,'口③ お客さま','SIMの一覧とAPIを扱う、テナントの境目',GREEN,seg(u,.1,.6));
  const a1=seg(u,.3,.9);
  K.office(100,215,{s:.7,label:'お客さまA',col:GREEN,a:a1});K.office(100,345,{s:.6,label:'お客さまB',col:GOLD,a:a1,on:.7});
  K.link([[150,215],[252,215]],GREEN,{k:seg(u,1,1.8),arrow:1,a:a1});
  const T=K.table(260,130,{cols:[{label:'テナント',w:150},{label:'SIM（例）',w:130},{label:'Aから見ると',w:250}],
    rows:[['お客さまA','SIM 1','見える・変更できる'],['お客さまA','SIM 2','見える・変更できる'],['お客さまB','SIM 3',{s:'見えない・変更できない',col:RED}],['お客さまB','SIM 4',{s:'見えない・変更できない',col:RED}]],
    k:seg(u,1.2,4)*4,rowH:46,hdrH:40,size:17,col:GREEN,hl:u>4.4?[[0,-1,GREEN],[1,-1,GREEN]]:[],a:a1});
  K.console(260,375,530,170,[{s:'お客さまA が SIM 1 を参照（例）',col:GREEN},{s:'お客さまA が SIM 3 を参照 → 対象外（例）',col:RED},{s:'お客さまA が SIM 2 を変更（例）',col:GREEN}],seg(u,5.6,9.6)*3,{title:'操作の記録（例）',col:GREEN,t});
  K.checklist(830,130,410,['テナントごとに分ける','他社SIMの参照・変更を防ぐ','APIの操作を監査する','課金の変更は職務を分ける'],seg(u,4.4,9.4)*3+seg(u,10.4,11.2),{rowH:52,col:GREEN});
  const ia=seg(u,10.6,11.4);K.invoice(880,470,{s:.75,label:'料金計画',col:GOLD,a:ia});K.operator(1030,470,{s:.6,col:GREEN,a:ia});K.operator(1140,470,{s:.6,col:GOLD,a:ia});
  pill('課金の変更は、担当を分ける',1060,575,GOLD,{size:17,a:seg(u,11.4,12)});
  ms_rec('操作監査',seg(u,9.6,10.2));ms_note('図は説明用のイメージ',seg(u,.5,1))},'cool');
cap(.5,5,'お客さまが使う口。SIMの一覧と、APIを通した操作です。');
cap(5.4,9.8,'他社のSIMは、参照も変更もさせない仕組みにします。');
cap(10.2,14.6,'操作は記録に残し、課金の変更は担当を分けます。');ev(1.2,'tick');ev(4.4,'ok');ev(6.6,'no');ev(9.8,'tick');ev(11.4,'ping');

// ============================================================ 7. 口④ 運用する人
scene(14,'口④ 運用する人',TAG,(u,d,t)=>{K.bg('room',t,{dim:.3});
  ms_head(4,'口④ 運用する人','管理プレーンと、強い権限',GOLD,seg(u,.1,.6));
  const a1=seg(u,.3,.9);
  K.operator(110,350,{s:.9,label:'運用する人',col:GOLD,a:a1,t});
  K.link([[170,350],[238,350]],GOLD,{k:seg(u,1,1.6),arrow:1,a:a1});
  pill('管理プレーン',400,178,GOLD,{size:19,a:seg(u,1.2,1.8)});
  K.stack(405,350,300,[{label:'承認',col:GOLD},{label:'最小権限',col:GOLD},{label:'bastion',col:GOLD},{label:'MFA・PAM',col:GOLD},{label:'運用者ID',col:GOLD}],{k:seg(u,1.2,5)*5,h:50,gap:8});
  K.console(640,140,600,200,[{s:'相手の許可リスト（例）',col:DIM},{s:'- A',col:RED},{s:'+ A, B',col:GREEN}],seg(u,6.2,9)*3,{title:'設定の差分（例）',col:GOLD,t});
  const da=seg(u,9.4,10.2);K.doc(760,470,{s:.8,label:'今の版',col:GOLD,a:da});K.doc(1030,470,{s:.8,label:'復旧版',col:GREEN,a:da});
  K.link([[830,470],[960,470]],GREEN,{k:seg(u,10.2,11),arrow:1,a:da});pill('戻せる',895,430,GREEN,{size:17,a:seg(u,10.8,11.4)});
  ms_rec('構成差分',seg(u,8,8.6));ms_note('図は説明用のイメージ。層の並びは説明用の整理',seg(u,.5,1))},'cool');
cap(.5,4.6,'網を動かす人の口。権限が強いぶん、守りを重ねます。');
cap(5,9.4,'本人の確認、踏み台、最小の権限、承認。');
cap(9.8,13.6,'設定の差分を残し、戻せる版も用意します。');ev(1.4,'whoosh');ev(2.2,'tick');ev(3,'tick');ev(3.8,'tick');ev(6.6,'tick');ev(10.4,'ok');

// ============================================================ 8. 内側：加入者の情報と鍵
scene(15,'加入者の情報と鍵',TAG,(u,d,t)=>{K.bg('paper',t);
  ms_head('内','加入者の情報と、鍵の扱い','網の内側で守るもの',ms_P,seg(u,.1,.6));
  K.steps(640,190,880,[{label:'鍵を作る'},{label:'運ぶ'},{label:'入れる'}],seg(u,1,6)*3,{t});
  pill('作る・運ぶ・入れる。どこも保護する',640,272,ms_P,{size:18,a:seg(u,6,6.6)});
  K.zone(60,330,520,260,'加入者の情報',ms_P,{fill:'rgba(242,143,179,.05)',a:seg(u,6.4,7)});
  const ia=seg(u,6.8,7.4);
  K.safe(170,455,{s:1,label:'鍵などの秘密',col:ms_P,dial:t*.6,a:ia});
  K.node(415,455,236,72,'HSS/UDM',{icon:'db',col:ms_P,sub:'ARPF・AuC',led:GREEN,a:ia});
  K.console(620,330,620,160,['参照：担当ア が台帳を見た（例）','照合：バッチと台帳が合った（例）','再同期：決めた手順で実施（例）'],seg(u,7.4,11)*3,{title:'参照の記録（例）',col:ms_P,t});
  [['権限分離',690],['参照ログ',820],['バッチ照合',960],['再同期の手順',1120]].forEach((p,i)=>pill(p[0],p[1],545,ms_P,{size:17,a:seg(u,7.8+i*.7,8.4+i*.7)}));
  const sp=win(u,11.6,13.6,.5);if(sp>0){K.spot(300,455,190,.72*sp);K.safe(170,455,{s:1,label:'鍵などの秘密',col:ms_P,dial:t*.6});K.node(415,455,236,72,'HSS/UDM',{icon:'db',col:ms_P,sub:'ARPF・AuC',led:GREEN});pill('見る人の権限を分ける',300,560,ms_P,{size:18,a:sp})}
  ms_rec('参照ログ',seg(u,9,9.6));ms_note('図は説明用のイメージ',seg(u,.5,1))},'cool');
cap(.5,3.8,'網の内側には、鍵などの秘密があります。');
cap(4.2,9.6,'作る、運ぶ、入れる。どの場面も保護します。');
cap(10,14.6,'見る人の権限を分け、見た記録を残します。');ev(1.2,'tick');ev(3,'tick');ev(5,'tick');ev(7,'ping');ev(11.8,'ok');

// ============================================================ 9. 内側のほかの口
function ms_card(px,py,w,h,col,ic,title,items,a,k){
  rr(px,py,w,h,16,{fill:'rgba(8,16,30,.92)',stroke:col,lw:2.5,a,glow:col,blur:12});
  K[ic](px+85,py+h/2-6,{s:.85,col,a});
  txt(title,px+170,py+36,24,col,{al:'left',w:900,a});
  items.forEach((s,i)=>{const b=a*seg(k,i,i+.7);circ(px+180,py+86+i*36,5,col,{a:b});txt(s,px+196,py+86+i*36,19,INK,{al:'left',a:b})})}
scene(14,'内側のほかの守り',TAG,(u,d,t)=>{K.bg('grid',t,{dim:.2});
  ms_head('内','網の内側の、ほかの守り','役割ごとに守りを置く',ms_P,seg(u,.1,.6));
  const C=[[80,110,'5G SBA','cloud',TEAL,['NF間のAPI・TLS・認証/認可','証明書とtokenの運用','NFごとの権限','API監査']],
    [660,110,'RSP・個別化','sim',BLUE,['役割に応じた認定','鍵境界','受領者','profile操作の承認']],
    [80,380,'仮想基盤','server',GREEN,['patch','構成管理','権限・分離','バックアップ/復旧']],
    [660,380,'物理・供給','factory',GOLD,['入退室','保守アクセス期限','媒体消去','調達時保証']]];
  C.forEach((c,i)=>{const s0=1+i*3;ms_card(c[0],c[1],540,240,c[4],c[3],c[2],c[5],seg(u,s0-.5,s0),seg(u,s0,s0+2.4)*4.7)});
  const w=clamp((u-1)/3);const idx=Math.min(3,Math.floor((u-.9)/3));
  if(u>1&&u<13.4){const c=C[Math.max(0,idx)];rr(c[0]-8,c[1]-8,556,256,22,{stroke:'#fff',lw:2,a:.55+.3*Math.sin(t*5)})}
  ms_rec('API監査',seg(u,3,3.6))},'cool');
cap(.5,4.4,'ほかにも、網の内側にそれぞれの守りがあります。');
cap(4.8,9.4,'API、eSIMの操作の承認、基盤の更新、設備への出入り。');
cap(9.8,13.6,'役割ごとに、守りを置いていきます。');ev(1,'tick');ev(4,'tick');ev(7,'tick');ev(10,'tick');

// ============================================================ 10. 暗号の範囲
scene(15,'暗号が守る区間',TAG,(u,d,t)=>{K.bg('grid',t);
  ms_head(5,'モバイル暗号の範囲','守る区間は、同じではない',BLUE,seg(u,.1,.6));
  const a1=seg(u,.3,.9),X=[140,440,740,1090],Y=250;
  K.tcu(X[0],Y,{s:.9,label:'端末',a:a1});K.cell(X[1],Y,{s:.9,label:'基地局',a:a1});K.router(X[2],Y,{s:.9,label:'コア',a:a1,t});K.server(X[3],Y,{s:.9,label:'サーバー',sub:'自動車メーカー側',a:a1,t});
  const P=[[X[0]+60,Y],[X[1]-60,Y]],P2=[[X[1]+60,Y],[X[2]-60,Y]],P3=[[X[2]+60,Y],[X[3]-60,Y]];
  [P,P2,P3].forEach((p,i)=>{K.link(p,DIM,{k:seg(u,.8+i*.3,1.4+i*.3),a:a1});K.flowDots(p,t,GOLD2,{n:3,a:seg(u,2,2.6)*.8})});
  const b1=seg(u,3,4.4),b2=seg(u,6,8);
  rr(X[0],360,(X[1]-X[0])*b1,24,12,{fill:'rgba(111,200,240,.5)',stroke:TEAL,lw:2,a:b1>0?1:0});
  txt('無線区間の暗号化',(X[0]+X[1])/2,335,19,TEAL,{w:700,a:b1});
  rr(X[0],450,(X[3]-X[0])*b2,24,12,{fill:'rgba(240,166,90,.5)',stroke:GOLD,lw:2,a:b2>0?1:0});
  txt('端末からサーバーまでの TLS',(X[0]+X[3])/2,425,19,GOLD,{w:700,a:b2});
  pill('守る区間が違う',640,530,ms_P,{size:21,a:seg(u,8.4,9)});
  K.cross(900,600,22,RED,seg(u,9.6,10.2));pill('網を通るから、アプリの暗号は不要とは言えない',640,600,RED,{size:18,a:seg(u,9.6,10.2)});
  pill('5Gでも、設定や運用権限に弱点があれば、リスクは残る',640,650,GOLD,{size:18,a:seg(u,11.2,11.8)});
  ms_note('図は説明用のイメージ',seg(u,.5,1))},'cool');
cap(.5,5.4,'無線の暗号化と、サーバーまでの暗号は、守る区間が違います。');
cap(5.8,10.2,'網を通るから不要、とは判断しません。');
cap(10.6,14.6,'5Gでも、設定や運用が弱ければ、リスクは残る。');ev(1,'tick');ev(3.2,'tick');ev(6.4,'tick');ev(8.6,'ping');ev(9.8,'no');

// ============================================================ 11. 評価と運用
scene(15,'製品の評価と、運用の保証',TAG,(u,d,t)=>{K.bg('paper',t);
  ms_head(6,'製品の評価と、運用の保証','評価実績があっても、運用まで正しいとは限らない',BLUE,seg(u,.1,.6));
  const a1=seg(u,.3,.9);
  K.zone(60,130,460,200,'機器の開発・評価',BLUE,{a:a1});K.rack(150,235,{s:.7,label:'機器',col:BLUE,a:a1,t});
  pill('GSMA NESAS',350,205,BLUE,{size:17,a:seg(u,1.6,2.2)});pill('3GPP SCAS',350,260,BLUE,{size:17,a:seg(u,2.2,2.8)});
  K.zone(60,370,460,210,'UICC製造・加入管理の評価',TEAL,{a:a1});K.sim(150,478,{s:.8,label:'SIM',col:TEAL,a:a1});
  pill('SAS-UP',350,450,TEAL,{size:17,a:seg(u,3.2,3.8)});pill('SAS-SM',350,505,TEAL,{size:17,a:seg(u,3.8,4.4)});
  K.zone(820,125,380,210,'導入先で決まること',ms_P,{a:seg(u,4.6,5.2)});K.office(1000,470,{s:1.2,label:'その企業の運用',col:ms_P,a:seg(u,4.6,5.2)});
  ['テナント設定','API権限','日常運用'].forEach((s,i)=>{const a=seg(u,8+i*.9,8.6+i*.9);pill(s,980,190+i*52,ms_P,{size:18,a});K.badge('?',1120,190+i*52,GOLD,{r:15,fill:1,a})});
  const L=[[540,350],[800,350]];K.link(L,DIM,{dim:1,k:seg(u,5.6,7),a:seg(u,5.6,6)});
  K.cross(710,350,28,RED,seg(u,7,7.6));pill('自動では、つながらない',650,300,RED,{size:18,a:seg(u,7.2,7.8)});
  ms_note('図は説明用のイメージ',seg(u,.5,1))},'cool');
cap(.5,5.4,'製品の評価の枠組みが、機器やSIMの製造にはあります。');
cap(5.8,10.2,'評価実績があっても、運用まで正しいとは限りません。');
cap(10.6,14.8,'テナント設定、API権限、日常運用は別に確かめます。');ev(1.8,'tick');ev(3.4,'tick');ev(5,'ping');ev(7.2,'no');ev(8.2,'tick');

// ============================================================ 12. 実務例
scene(16,'実務例：混ざった経路',TAG,(u,d,t)=>{K.bg('room',t,{dim:.35});
  const P2=7,P3=10.2,P4=12.4,cur=seg(u,P2-.4,P2)+seg(u,P3-.4,P3)+seg(u,P4-.4,P4);
  K.steps(640,110,1100,[{label:['影響を','保全する'],sub:'範囲・時刻・ログ'},{label:['まず','隔離する'],sub:'承認した方法で'},{label:['設定を','戻す'],sub:'正常な通信へ'},{label:['隣へ届かないか','試験する'],sub:'回復だけで終えない'}],cur,{t});
  const a1=seg(u,.3,.9);
  K.zone(90,230,380,190,'A社の企業APN',TEAL,{a:a1,fill:'rgba(111,200,240,.05)'});K.zone(810,230,380,190,'B社の企業APN',GOLD,{a:a1,fill:'rgba(240,166,90,.05)'});
  K.server(280,330,{s:.7,col:TEAL,a:a1,t});K.server(1000,330,{s:.7,col:GOLD,a:a1,t});
  const S=[[420,340],[860,340]];
  if(u<P3){const k=seg(u,1.2,2.4)*(1-seg(u,P2+.4,P2+1.2)*0);const hid=u>P2+1?seg(u,P2+1,P2+1.6):0;
    K.link(S,RED,{k,flow:t,a:(1-hid),lw:3.5});if(k>.9&&hid<1)K.flowDots(S,t,RED,{n:4,a:1-hid});
    if(u>2.4&&hid<1)K.warn(640,300,{s:.6,a:(1-hid)*seg(u,2.4,3)});pill('別企業の経路が混ざった（例）',640,265,RED,{size:17,a:seg(u,2.6,3.2)*(1-hid)})}
  if(u>=P2+1){K.cross(640,340,28,RED,seg(u,P2+1,P2+1.6)*(1-seg(u,P3,P3+.5)));pill('過剰な通信許可を止める',640,390,GOLD,{size:17,a:seg(u,P2+1.4,P2+2)*(1-seg(u,P3,P3+.5))})}
  if(u>=P4){const p=((u-P4)*.5)%1;const pp=[[420,340],[620,340]];if(p<.8)packet(pp,p/.8,'',GREEN);else K.cross(630,340,24,RED,Math.min(1,(p-.8)*10));
    }
  if(u>=P3+.8)K.checklist(330,470,620,['正常な通信が回復した（例）','隣のテナントに届かない（例）'],seg(u,P3+.8,P3+1.6)+seg(u,P4+1.6,P4+2.4),{rowH:56,col:GREEN})
  const pr=[[250,500,'影響するプレフィックス'],[560,500,'設定変更の時刻'],[960,500,'設計情報（VRF/VPN/route target等）'],[300,560,'FWの許可'],[480,560,'ログ']];
  if(u>=2.6&&u<P3)pr.forEach((p,i)=>pill(p[2],p[0],p[1],GOLD,{size:17,a:seg(u,3.4+i*.6,4+i*.6)*(1-seg(u,P3-.4,P3))}));
  ms_note('架空の 1 件の例',seg(u,.5,1))},'tense');
cap(.5,4.6,'例：A社の企業APNに、B社の経路が混ざってしまった。');
cap(5,10,'影響と記録を保全し、まず承認した方法で隔離します。');
cap(10.4,15.6,'戻したあとは、正常に通じるだけでなく、隣に届かないことも試します。');ev(1.6,'buzz');ev(3.6,'tick');ev(8.2,'ok');ev(10.6,'ping');ev(13.6,'ok');

// ============================================================ 13. まとめ
scene(12,'',TAG,(u,d,t)=>{K.bg('grid',t,{dim:.2});K.recap(u,['外とつながる口ごとに、守りを置く','鍵は、作る・運ぶ・入れるを保護する','運用の権限を絞り、記録と差分を残す','評価実績と自社の運用は、別に確かめる'],{col:ms_P,t0:.6,step:1.3})},'bright');
cap(.5,5.6,'口ごとに守りを置き、権限を絞り、記録を残す。');
cap(6,11.6,'製品の評価と、自社の運用は、別に確かめます。');ev(.8,'tick');ev(2.1,'tick');ev(3.4,'tick');ev(4.7,'ok');

// ============================================================ 14. しめ
scene(14,'',TAG,(u,d,t)=>endcard(u,t,'口ごとに、守りを置く。','MNOのセキュリティ：通信事業者の担当者が守ること'),'bright');
cap(.8,7,'守りは一つの壁ではなく、口ごとの設計です。');ev(2,'big');
