// サーバーの守りの設計 — OEMサービスサーバー（通信の講義室 44 章）
// 筋：クルマへの命令（ドアを開ける・例）1 件が、入口から奥へ進むあいだに、どの関所で何を確かめられるか。
const TAG=['BACKEND SECURITY','#F28FB3'];
const BS_P='#F28FB3';

// 小さな札を、左から順に横に並べる（中心 cx、高さ y）
function bs_row(items,cx,y,col,a,size,gap){size=size||17;gap=gap||16;const ws=items.map(s=>tw(s,size,700)+26),tot=ws.reduce((p,q)=>p+q,0)+gap*(items.length-1);let px=cx-tot/2;
  items.forEach((s,i)=>{const c=Array.isArray(col)?col[i]:col;pill(s,px+ws[i]/2,y,c,{size,a:a[i]});px+=ws[i]+gap})}
function bs_note(s,a){txt(s,1240,702,14,DIM,{al:'right',a:a??1})}
// 玉を 1 つ、折れ線の上で動かす
function bs_dot(pts,p,col,label,size){if(p<=0||p>=1)return;const q=along(pts,ease(p));circ(q[0],q[1],9,col,{glow:col,blur:22});circ(q[0],q[1],4,'#fff');if(label)pill(label,q[0],q[1]-34,col,{size:size||16,a:Math.min(1,p*6)})}

// ============================================================ 1. 題
scene(6,'',TAG,(u,d,t)=>{K.bg('night',t);
  K.tcu(230,470,{s:1.3,a:seg(u,.2,.8)});K.shield(640,470,{s:1.5,mark:'lock',a:seg(u,.4,1)});K.server(1050,470,{s:1.3,a:seg(u,.6,1.2),t});
  K.link([[310,470],[540,470]],BS_P,{k:seg(u,1.6,3),arrow:1});K.link([[740,470],[960,470]],BS_P,{k:seg(u,2.4,3.8),arrow:1});
  K.flowDots([[310,470],[540,470],[740,470],[960,470]],t,GOLD2,{n:7,a:seg(u,3.8,4.4)});
  title('サーバーの守りの設計','クルマとつながる、自動車メーカー側のサーバー',seg(u,.4,1.4),{y:210,size:72,k:'通信の講義室 44 章',kc:BS_P})},'cool');
cap(.6,5.8,'クルマとつながるサーバーの守りを、設計として見ます。');ev(.5,'ping');ev(3,'whoosh');

// ============================================================ 2. つかみ
scene(11,'',TAG,(u,d,t)=>{K.bg('grid',t,{dim:.15});
  K.qa(u,['入口で 1 回確かめれば、','サーバーの守りは足りる？'],{col:BS_P,sub:'クルマへの命令 1 件を、奥まで追いながら考えます'})},'cool');
cap(.8,5.4,'入口で 1 回確かめれば、それで足りるでしょうか。');
cap(5.8,10.4,'クルマへの命令を 1 件、奥まで追ってみます。');ev(1,'ping');

// ============================================================ 3. 見取り図
const bs_zt=[{x:215,l:'入口',c:BLUE,ic:'firewall',sb:'TLS・WAF・制限'},{x:460,l:'認証',c:GOLD,ic:'cert',sb:'だれか'},{x:705,l:'認可',c:GREEN,ic:'shield',sb:'どの車・どの操作か'},{x:950,l:'コマンド',c:BS_P,ic:'doc',sb:'ID・期限・ACK'}];
const bs_zb=[{x:215,l:'サービス間',c:TEAL,ic:'router',sb:'短命 token'},{x:460,l:'データ層',c:BLUE,ic:'db',sb:'最小権限・暗号化'},{x:705,l:'管理面',c:GOLD,ic:'laptop',sb:'SSO/MFA・承認'},{x:950,l:'供給・配信',c:GREEN,ic:'factory',sb:'署名・分離'}];
scene(17,'サーバーの中の見取り図',TAG,(u,d,t)=>{K.bg('grid',t);
  K.zone(190,92,1065,575,'サーバー（自動車メーカーの側）',BS_P,{a:seg(u,.2,.9),fill:'rgba(242,143,179,.05)',tabW:520});
  bs_zt.forEach((z,i)=>{const a=seg(u,.9+i*.5,1.5+i*.5);K.zone(z.x,150,225,255,z.l,z.c,{a,fill:'rgba(8,16,30,.4)'});
    K[z.ic](z.x+112,282,{s:.8,a,t});txt(z.sb,z.x+112,372,16,INK,{w:700,a})});
  K.phone(95,215,{s:.7,label:'アプリ',a:seg(u,.3,.9)});
  const pts=[[145,215],[1175,215]],p=seg(u,4.2,10.5);
  if(p>0&&p<1){bs_dot(pts,p,GOLD2)}
  bs_zt.forEach((z,i)=>{const pi=((z.x+112)-145)/1030,ui=4.2+6.3*pi,ca=seg(u,ui,ui+.4);if(ca>0){check(z.x+198,176,20,GREEN,ca);rr(z.x,150,225,255,14,{stroke:z.c,lw:3,glow:z.c,a:ca*(1-seg(u,ui+.5,ui+1.1))})}});
  if(p>=1)txt('関所をいくつも通る',700,122,18,GOLD2,{w:700,a:seg(u,10.6,11.2)});
  bs_zb.forEach((z,i)=>{const a=seg(u,11.2+i*.45,11.8+i*.45);K.zone(z.x,430,225,215,z.l,z.c,{a,fill:'rgba(8,16,30,.4)'});
    K[z.ic](z.x+112,528,{s:.7,a,t});txt(z.sb,z.x+112,603,16,INK,{w:700,a})});
  },'cool');
cap(.5,4.2,'サーバーの中は、いくつかの区画に分かれています。');
cap(4.6,10.6,'命令は入口から奥へ進みます。区画ごとに、確かめることが違います。');
cap(11.2,16.6,'奥と周りにも、守る区画があります。');ev(1,'tick');ev(2.4,'tick');ev(5.5,'tick');ev(7.5,'tick');ev(9.4,'tick');ev(11.4,'tick');

// ============================================================ 4. 入口
scene(15,'入口：まず、通してよい要求か',TAG,(u,d,t)=>{K.bg('room',t,{dim:.3});
  K.phone(110,380,{s:.9,label:'アプリ',a:seg(u,.2,.8)});
  K.link([[180,380],[480,380]],BLUE,{k:seg(u,.8,1.8),a:seg(u,.6,1)});
  lockIcon(330,342,30,GOLD,seg(u,1.6,2.2));pill('TLS',330,420,GOLD,{size:17,a:seg(u,1.8,2.4)});
  K.firewall(580,370,{s:1.5,k:seg(u,1,3.2),t,label:'WAF',a:seg(u,.6,1)});
  K.node(840,380,190,76,'Gateway',{icon:'router',col:BLUE,sub:'API の受付',led:GREEN,a:seg(u,3,3.8)});
  K.link([[680,380],[740,380]],BLUE,{k:seg(u,3.2,3.8),a:seg(u,3,3.8)});
  rr(980,310,250,140,16,{stroke:DIM,lw:2.5,dash:[8,7],a:seg(u,4,4.8)});
  txt('この先は',1105,358,19,DIM,{w:700,a:seg(u,4,4.8)});txt('まだ、これから',1105,394,19,DIM,{w:700,a:seg(u,4,4.8)});
  // 大きすぎる・多すぎる要求は、壁の手前で止まる
  const fl=seg(u,5.5,9.5);for(let i=0;i<3;i++){const q=clamp(fl*1.2-i*.12);if(q>0&&q<1){const k=q<.5?q*2:2-q*2,X=300+k*210,Y=230+k*100;circ(X,Y,12-i*2,RED,{glow:RED,blur:14,a:.9});}}
  pill('大きすぎる・多すぎる要求は、ここで止める',560,200,RED,{size:17,a:seg(u,6.4,7.2)});
  // 通常の要求
  bs_dot([[180,380],[480,380],[760,380],[960,380]],seg(u,9.6,13),GOLD2);
  const ok=seg(u,12.6,13.2);if(ok>0){check(960,380,26,GREEN,ok)}
  bs_row(['DDoS 対策','TLS','WAF','API Gateway','サイズ・速度の制限'],640,560,BLUE,[0,1,2,3,4].map(i=>seg(u,2+i*.7,2.6+i*.7)),17);
  pill('入口を通っただけ。API の認可まで済んだわけではない',640,630,GOLD,{size:19,a:seg(u,10,10.8)});
  },'tense');
cap(.5,5.2,'まず入口。TLSと壁で、通してよい要求かを見ます。');
cap(5.6,9.8,'大きすぎる要求や、多すぎる要求も、ここで止めます。');
cap(10,14.6,'ただ、入口を通っただけです。認可は、まだ終わっていません。');ev(1.6,'ok');ev(3,'big');ev(6.4,'buzz');ev(12.6,'ok');

// ============================================================ 5. 認証
scene(15,'認証：だれの要求かを、区別する',TAG,(u,d,t)=>{K.bg('paper',t);
  const xs=[190,470,750,1030],cols=[TEAL,GOLD,BLUE,GREEN];
  K.phone(xs[0],190,{s:.85,label:'利用者',sub:'アプリ',a:seg(u,.3,.9)});
  K.tcu(xs[1],190,{s:.85,label:'TCU',sub:'車の通信機',a:seg(u,.7,1.3)});
  K.server(xs[2],190,{s:.85,label:'業務システム',sub:'社内',a:seg(u,1.1,1.7),t});
  K.laptop(xs[3],190,{s:.85,label:'運用者',sub:'管理の担当',a:seg(u,1.5,2.1)});
  xs.forEach((X,i)=>{const a=seg(u,2.4+i*.4,3+i*.4);keyIcon(X,325,46,cols[i],a);line(X,262,X,296,cols[i],2,{a:a*.8,dash:[5,5]})});
  pill('4 種類を、別々に区別する',640,400,GOLD,{size:19,a:seg(u,4.6,5.2)});
  // 落とし穴：共通の鍵
  const A=seg(u,6.4,7.2),B=seg(u,10,10.8);
  txt('よくない例',330,462,19,RED,{w:900,a:A});txt('車ごとに、別の身元',930,462,19,GREEN,{w:900,a:B});
  keyIcon(330,508,46,GOLD,A);
  [200,330,460].forEach((X,i)=>{const a=seg(u,7+i*.3,7.6+i*.3);line(330,528,X,582,GOLD,2,{a:a*.7});K.tcu(X,612,{s:.5,a})});
  K.cross(330,508,34,RED,seg(u,8.6,9.2));pill('全車両で共通の API キー',330,676,RED,{size:17,a:seg(u,8.6,9.2)});
  [800,930,1060].forEach((X,i)=>{const a=seg(u,10.6+i*.3,11.2+i*.3);keyIcon(X,540,34,[TEAL,GOLD,BLUE][i],a);K.tcu(X,612,{s:.5,a})});
  check(1150,580,30,GREEN,seg(u,12.2,12.8));
  },'cool');
cap(.5,6.2,'認証は、だれの要求かを区別します。利用者、通信機、業務システム、運用者。');
cap(6.6,10.2,'全車で共通のAPIキーは、よくない例。');
cap(10.4,14.6,'車ごとに、別の身元を持たせるほうが、区別できます。');ev(2.6,'tick');ev(3.4,'tick');ev(4.2,'tick');ev(8.6,'no');ev(12.2,'ok');

// ============================================================ 6. 認可（BOLA）
const bs_az=['tenant','VIN（車の番号）','所有・借用の関係','機能の範囲（scope）','時刻・状態'];
scene(17,'認可：この車の、この操作を、してよいか',TAG,(u,d,t)=>{K.bg('grid',t);
  txt('認可で見るもの',285,118,20,GREEN,{w:900,a:seg(u,.3,.9)});
  K.checklist(50,150,470,bs_az,seg(u,4.2,8.2)*5,{rowH:52,col:GREEN});
  // 右：利用者と 2 台
  K.phone(660,330,{s:.85,label:'利用者',a:seg(u,.5,1.1)});
  K.tcu(1100,230,{s:.9,label:'車 A（例）',sub:'この人の車',a:seg(u,1,1.6)});
  K.tcu(1100,430,{s:.9,label:'車 B（例）',sub:'ほかの人の車',a:seg(u,1.4,2)});
  const lA=[[730,320],[1010,240]],lB=[[730,345],[1010,425]];
  K.link(lA,GREEN,{k:seg(u,2.2,3),dim:1,a:seg(u,2.2,3)});K.link(lB,DIM,{k:seg(u,2.4,3.2),dim:1,a:seg(u,2.4,3.2)});
  pill('所有',900,318,GREEN,{size:16,a:seg(u,3,3.6)});
  bs_dot(lA,seg(u,4.2,8.2),GOLD2,'ドアを開ける（例）',16);
  const okA=seg(u,8.4,9);if(okA>0){K.burst(1100,230,okA,GREEN,{r:60});check(1020,170,28,GREEN,okA)}
  const pB=seg(u,9.6,11.4);if(pB>0&&pB<1)bs_dot([[730,345],[960,408]],pB,GOLD2,'同じ操作',16);
  const xB=seg(u,11.4,12);if(xB>0)K.cross(965,410,38,RED,xB);
  pill('車の番号を知っていても、操作できるとは限らない',880,540,GOLD,{size:19,a:seg(u,12,12.8)});
  // 下左：API の種類
  txt('どの API でも、そのつど判定',285,470,18,INK,{w:700,a:seg(u,12.8,13.4)});
  bs_row(['位置の閲覧','ドア操作'],285,520,GREEN,[seg(u,13,13.5),seg(u,13.3,13.8)],17);
  bs_row(['契約変更','診断の取得'],285,570,GREEN,[seg(u,13.6,14.1),seg(u,13.9,14.4)],17);
  pill('画面のボタンを隠すだけでは、対策にならない',880,610,RED,{size:18,a:seg(u,14.6,15.4)});
  bs_note('車 A・車 B は、説明用の例',seg(u,1.6,2.2));
  },'cool');
cap(.5,4.2,'この車の、この操作を、してよいかを決めます。');
cap(4.6,9.6,'所有の関係や時刻などを、サーバーが見て判定します。');
cap(9.8,14.4,'車の番号を知っていることと、操作してよいことは、違います。');
cap(14.6,16.8,'ボタンを隠すだけでは不十分。');ev(3,'tick');ev(8.4,'ok');ev(11.4,'no');ev(14.7,'ping');

// ============================================================ 7. コマンド（サーバー側）
const bs_s7=K.seq({x0:100,x1:1180,y0:92,y1:590,rowH:74,num:true,actors:[
  {id:'a',label:'アプリ',sub:'利用者',col:TEAL,icon:'phone'},
  {id:'s',label:'サーバー',col:BS_P,icon:'server'},
  {id:'c',label:'TCU',sub:'車の通信機',col:GOLD,icon:'tcu'}],
 msgs:[
  {t:1,from:'a',to:'s',label:'操作を要求',note:'ドアを開ける（例）'},
  {t:2.8,from:'s',to:'s',label:'利用者を認証'},
  {t:4.4,from:'s',to:'s',label:'車と操作を認可'},
  {t:6,from:'s',to:'s',label:'ID と期限を付ける'},
  {t:7.6,from:'s',to:'s',label:'キューに入れる'},
  {t:9.4,from:'s',to:'c',label:'命令を届ける'}]});
scene(15,'遠隔操作：サーバー側の流れ',TAG,(u,d,t)=>{K.bg('grid',t,{dim:.2});bs_s7.draw(u,1,{});
  bs_row(['一意の ID','期限','安全条件','結果 ACK','監査'],640,640,BS_P,[0,1,2,3,4].map(i=>seg(u,10.4+i*.45,11+i*.45)),17);
  bs_note('架空の 1 件の例',seg(u,1,1.6));
  },'cool');
cap(.5,5.8,'ドアを開ける、という要求の例です。まず、認証と認可。');
cap(6,9.2,'通ったら、IDと期限を付け、キューへ。');
cap(9.6,14.6,'命令には、安全条件、結果ACK、監査も設計します。');ev(1,'up');ev(2.8,'tick');ev(4.4,'tick');ev(6,'tick');ev(7.6,'tick');ev(9.4,'whoosh');

// ============================================================ 8. TCU 側と結果
const bs_s8=K.seq({x0:100,x1:1180,y0:92,y1:590,rowH:80,num:true,actors:[
  {id:'a',label:'アプリ',sub:'利用者',col:TEAL,icon:'phone'},
  {id:'s',label:'サーバー',col:BS_P,icon:'server'},
  {id:'c',label:'TCU',sub:'車の通信機',col:GOLD,icon:'tcu'}],
 msgs:[
  {t:1,from:'c',to:'c',label:'受信を検証'},
  {t:2.8,from:'c',to:'c',label:'車の状態で実行を判断'},
  {t:4.8,from:'c',to:'s',label:'結果 ACK',dash:true},
  {t:6.6,from:'s',to:'s',label:'途中の状態を保存'},
  {t:8.4,from:'s',to:'a',label:'結果を表示',dash:true}]});
scene(15,'遠隔操作：車での判断と、結果',TAG,(u,d,t)=>{K.bg('grid',t,{dim:.2});bs_s8.draw(u,1,{});
  pill('ACK を待つ前に、成功と見せない',640,640,GOLD,{size:20,a:seg(u,10,10.8)});
  bs_note('架空の 1 件の例',seg(u,1,1.6));
  },'cool');
cap(.5,4.6,'クルマ側の通信機も、受け取った命令を検証します。');
cap(5,8.2,'車の状態を見て、実行するか判断します。');
cap(8.6,14.6,'結果ACKが戻ってから、利用者に表示します。早く成功と見せません。');ev(1,'tick');ev(2.8,'tick');ev(4.8,'dn');ev(6.6,'tick');ev(8.4,'ok');

// ============================================================ 9. サービス間
scene(14,'内側でも、確かめ合う',TAG,(u,d,t)=>{K.bg('room',t,{dim:.35});
  K.zone(80,100,1120,420,'サーバーの内部網',TEAL,{a:seg(u,.2,.9),fill:'rgba(92,195,199,.05)'});
  const N={c:[260,260],a:[640,230],d:[1020,260]};
  K.node(N.c[0],N.c[1],200,70,'コマンド',{icon:'doc',col:BS_P,led:GREEN,a:seg(u,.8,1.4)});
  K.node(N.a[0],N.a[1],200,70,'認可',{icon:'shield',col:GREEN,led:GREEN,a:seg(u,1,1.6)});
  K.node(N.d[0],N.d[1],200,70,'データ',{icon:'db',col:BLUE,led:GREEN,a:seg(u,1.2,1.8)});
  const L1=[[360,255],[540,235]],L2=[[740,235],[920,255]];
  K.link(L1,TEAL,{k:seg(u,2,2.8),a:seg(u,2,2.8)});K.link(L2,TEAL,{k:seg(u,2.4,3.2),a:seg(u,2.4,3.2)});
  const ka=seg(u,3,3.6);keyIcon(430,215,34,GOLD,ka);keyIcon(830,215,34,GOLD,ka);
  K.flowDots(L1,t,GOLD2,{n:3,a:seg(u,3.6,4.2),speed:.25});K.flowDots(L2,t,GOLD2,{n:3,a:seg(u,3.6,4.2),speed:.25});
  pill('サービスごとの身元と、短命の token',640,150,GOLD,{size:18,a:seg(u,3.4,4.2)});
  // 内部にいるだけの装置
  const ox=seg(u,6,6.8);K.node(640,420,230,70,'ただ内部にいる',{icon:'router',col:DIM,sub:'身元の確認なし',dim:.6,a:ox});
  const lp=[[640,385],[640,270]];
  const pr=seg(u,7.4,9);if(pr>0&&pr<1)bs_dot([[640,385],[640,310]],pr,GOLD2);
  const kx=seg(u,9,9.6);if(kx>0){K.cross(640,325,34,RED,kx)}
  pill('内部網にいるだけで、すべての権限を与えない',640,570,GOLD,{size:20,a:seg(u,9.8,10.6)});
  bs_row(['送信先の制御','依存の管理'],640,625,TEAL,[seg(u,11,11.6),seg(u,11.3,11.9)],17);
  },'tense');
cap(.5,6,'サービス同士も、身元と短命のtokenで確かめ合います。');
cap(6.4,10.2,'内部網にいるだけで、すべての権限を与えはしません。');
cap(10.6,13.6,'送信先の制御や、依存の管理も設計します。');ev(2.2,'tick');ev(3,'ping');ev(6.2,'tick');ev(9,'no');

// ============================================================ 10. 落とし穴 ① 再送
const bs_s10=K.seq({x0:30,x1:700,y0:92,y1:640,rowH:86,num:true,actors:[
  {id:'s',label:'サーバー',col:BS_P,icon:'server'},
  {id:'c',label:'TCU',sub:'車の通信機',col:GOLD,icon:'tcu'}],
 msgs:[
  {t:1,from:'s',to:'c',label:'ID A1 の命令',note:'ID は例'},
  {t:2.8,from:'c',to:'c',label:'実行して、記録'},
  {t:4.4,from:'c',to:'s',label:'ACK',dash:true,fail:true},
  {t:6.4,from:'s',to:'c',label:'ID A1 を再送'},
  {t:8.4,from:'c',to:'c',label:'同じ ID だと気づく'}]});
scene(16,'落とし穴：再送で、同じ操作が何度も',TAG,(u,d,t)=>{K.bg('paper',t);bs_s10.draw(u,1,{});
  K.table(760,150,{cols:[{label:'命令の ID',w:200,mono:true},{label:'状態',w:270}],rows:[['A1（例）','実行済み']],k:seg(u,3.4,4.2)*1,rowH:56,size:20,col:BS_P,hdrH:44,a:seg(u,3.2,3.8),hl:u>8.6?[[0,-1,GREEN]]:[]});
  const a=seg(u,9.2,10);if(a>0){pill('2 回目は、実行しない',1000,330,GREEN,{size:20,a});K.burst(1000,330,seg(u,9.2,9.9),GREEN,{r:50})}
  pill('一意の ID と冪等性（同じ結果になる作り）',1000,430,GOLD,{size:17,a:seg(u,11,11.8)});
  bs_note('架空の 1 件の例',seg(u,1,1.6));
  },'tense');
cap(.5,5.4,'ACKが途中で届かず、サーバーが命令を再送した、という例です。');
cap(5.8,9.6,'同じ命令が、もう一度届きます。');
cap(10,15.4,'IDで同じ命令と分かれば、2回目は実行しません。');ev(1,'up');ev(2.8,'tick');ev(4.4,'no');ev(6.4,'up');ev(9.4,'ok');

// ============================================================ 11. 落とし穴 ② オーナー変更
scene(17,'オーナーが変わった瞬間',TAG,(u,d,t)=>{K.bg('night',t,{ground:false});
  const nodes=[{x:120,y:170,l:'古い token',ok:1},{x:320,y:170,l:'共有鍵'},{x:520,y:170,l:'家庭内共有'},{x:220,y:290,l:'予約コマンド'},{x:420,y:290,l:'外部連携'}];
  const CX=320,CY=500;
  K.tcu(CX,CY,{s:1.1,label:'中古の車',sub:'持ち主が変わる',a:seg(u,.2,.8)});
  txt('旧オーナーの手もとに、残り得るもの',320,112,19,GOLD,{w:700,a:seg(u,.5,1)});
  nodes.forEach((n,i)=>{const a=seg(u,1+i*.35,1.6+i*.35);const cut=seg(u,6.4+i*.6,7+i*.6);K.node(n.x,n.y,170,56,n.l,{col:cut>.5||n.ok&&u>3.5?GREEN:RED,led:cut>.5||n.ok&&u>3.5?GREEN:RED,a});
    const kk=1-cut;
    line(n.x,n.y+30,CX+(n.x-CX)*.25,CY-60,RED,2.5,{a:a*(n.ok?.0:1)*Math.max(.0,1-cut),dash:[6,6]});
    if(n.ok){line(n.x,n.y+30,CX+(n.x-CX)*.25,CY-60,GREEN,2.5,{a:a*.5});}
  });
  // token だけ消した、のあと
  const t1=seg(u,3.2,4);if(t1>0){check(120,232,26,GREEN,t1)}
  const r=seg(u,4.4,5.2);if(r>0)pill('それだけでは足りない',320,380,RED,{size:19,a:r*(1-seg(u,6.2,6.8))});
  // 右：直す手順
  txt('所有関係を、更新する',900,118,20,GREEN,{w:900,a:seg(u,5.6,6.2)});
  K.checklist(660,150,570,['所有関係を、有効時刻つきで更新','必要な再ペアリング','資格情報の失効','予約済みコマンドの取消','アクセス履歴の分離'],seg(u,6.4,11.4)*5,{rowH:54,col:GREEN});
  const nw=seg(u,11.6,12.4);K.phone(560,500,{s:.7,label:'新オーナー',a:nw});K.link([[505,500],[400,500]],GREEN,{k:nw,a:nw,arrow:1});
  pill('試験：旧オーナーがアクセスできない',940,520,GOLD,{size:19,a:seg(u,12.6,13.4)});
  K.stamp('引き渡し',940,610,GREEN,seg(u,14,14.6),{size:28});
  bs_note('例',seg(u,1,1.6));
  },'tense');
cap(.5,5.4,'持ち主が変わるとき。古いtokenを消すだけでは足りません。');
cap(5.8,11.6,'共有鍵、家族との共有、予約済みの命令、外部連携も、残り得ます。');
cap(12,16.4,'引き渡し試験に、旧オーナーが使えないことを含める。');ev(1.2,'tick');ev(4.4,'buzz');ev(6.6,'tick');ev(8.4,'tick');ev(10.2,'tick');ev(14,'ok');

// ============================================================ 12. まとめ
scene(11,'',TAG,(u,d,t)=>{K.bg('grid',t,{dim:.2});K.recap(u,['守りは層になっていて、層ごとに確かめる','入口の次に、だれの、どの車の、どの操作か','命令に ID と期限を付け、結果 ACK まで追う','内部網にいるだけで、すべての権限は与えない'],{col:BS_P,t0:.6,step:1.5})},'bright');
cap(.5,5.6,'入口の次にも、確かめる関所があります。');
cap(6,10.6,'命令は結果ACKまで追い、内部でも確かめます。');ev(.8,'tick');ev(2.3,'tick');ev(3.8,'tick');ev(5.3,'ok');

// ============================================================ 13. しめ
scene(14,'',TAG,(u,d,t)=>endcard(u,t,'1 回の確認で、終わりにしない。','サーバーの守りの設計：層ごとに確かめる'),'bright');
cap(.8,7,'入口から奥まで、関所ごとに確かめる。それが設計です。');ev(2,'big');
