// 回線管理PFの限界 — できること、できないこと（通信の講義室 CHAPTER 48）
// 筋：画面で「有効化」を押した 1 件を追う。「成功」と出たあと、どこから先が PF の手の届かない所か。
const TAG=['CMP LIMITS','#B79CF2'];
const CLC='#B79CF2';

// 小さな札を横に並べる（中心 cx、高さ y）
function cl_row(items,cx,y,col,a,size){size=size||17;const ws=items.map(s=>tw(s,size,700)+26),gap=16,tot=ws.reduce((p,q)=>p+q,0)+gap*(items.length-1);let px=cx-tot/2;
  items.forEach((s,i)=>{const c=Array.isArray(col)?col[i]:col;pill(s,px+ws[i]/2,y,c,{size,a:a[i]});px+=ws[i]+gap})}
function cl_note(s,a){txt(s,1240,700,14,DIM,{al:'right',a})}
// 数字つきの小さな玉（通知など）
function cl_ball(px,py,n,col,a){circ(px,py,17,col,{glow:col,blur:16,a});txt(n,px,py+1,18,'#04101f',{w:900,a})}

// ============================================================ 1. 題
scene(6,'',TAG,(u,d,t)=>{K.bg('night',t);
  K.laptop(250,470,{s:1.3,a:seg(u,.2,.8)});K.tcu(1030,470,{s:1.3,a:seg(u,.6,1.2),on:.4});
  K.link([[340,470],[640,470]],CLC,{k:seg(u,1.4,3),arrow:0});
  K.link([[640,470],[940,470]],DIM,{dim:1,a:seg(u,3,3.8)});
  K.badge('?',790,470,GOLD,{r:22,fill:1,a:seg(u,3.6,4.2)});
  title('回線管理PFの限界','できること、できないこと',seg(u,.4,1.4),{y:210,size:72,k:'通信の講義室 CHAPTER 48',kc:CLC})},'cool');
cap(.6,5.8,'回線管理PFにできることと、できないこと。');ev(.5,'ping');ev(3.2,'tick');

// ============================================================ 2. つかみ：成功と出たのに、つながらない
scene(15,'成功と出たのに、つながらない',TAG,(u,d,t)=>{K.bg('desk',t);
  const k=seg(u,7.2,8.6)-seg(u,11.6,13);
  K.camTo(k,[640,360,1],[960,380,1.5],()=>{
    K.laptop(250,380,{s:1.4,label:'PF の画面',a:seg(u,.2,.8)});
    K.tcu(1000,380,{s:1.4,label:'クルマの通信機',on:u>3?.3:1,a:seg(u,.4,1)});
    K.link([[360,380],[900,380]],DIM,{dim:1,a:seg(u,5,5.8)});
    K.badge('?',640,380,RED,{r:24,fill:1,a:seg(u,5.6,6.2)});
    const x1=seg(u,6,6.6);K.cross(1000,380,50,RED,x1);
  });
  // カメラの外：ボタンと結果
  const bp=seg(u,1.4,2),press=seg(u,2.4,3.2);
  pill('有効化',250,215,GOLD,{size:26,a:bp,glow:press>0&&press<1?GOLD:null});
  if(press>0&&press<1)K.burst(250,215,press,GOLD,{r:48});
  if(u>3.4)K.stamp('成功',250,290,GREEN,seg(u,3.4,4.1),{size:36});
  pill('まだ通信できない',760,520,RED,{size:20,a:seg(u,7.4,8.2)*(1-seg(u,11.4,11.9))});
  pill('このあと、何が起きている？',640,640,GOLD,{size:21,a:seg(u,12,12.8)});
  cl_note('架空の 1 件の例',seg(u,3.4,4))},'cool');
cap(.5,5.5,'画面で「有効化」を押した。結果は「成功」。');
cap(6,10.5,'なのに、クルマはまだ通信できない。');
cap(11,14.8,'この食いちがいは、どこから来るのだろう。');ev(2.5,'press');ev(3.6,'ok');ev(6.2,'no');ev(12,'tick');

// ============================================================ 3. PF は何ではないか
scene(14,'PFは、コア網でも SMSC でもない',TAG,(u,d,t)=>{K.bg('room',t,{dim:.2});
  K.node(640,170,300,78,'回線管理PF',{icon:'cloud',col:CLC,sub:'CMP',led:GREEN,a:seg(u,.2,.8)});
  const N=[{x:230,l:'コア網',ic:'router'},{x:640,l:'SMSC',ic:'mail'},{x:1050,l:'eSIM配信',sub:'保護された配信装置',ic:'safe'}];
  N.forEach((n,i)=>{const a=seg(u,1.2+i*.4,1.8+i*.4);
    K.link([[640,212],[640,260],[n.x,260],[n.x,340]],DIM,{dim:1,a:a*.8});
    K.node(n.x,400,270,76,n.l,{icon:n.ic,col:BLUE,sub:n.sub,a:a});
    const c=seg(u,3.4+i*1,4+i*1);K.cross(n.x+135,366,30,RED,c);pill('ではない',n.x,470,RED,{size:19,a:c})});
  // 窓口
  const w=seg(u,7.4,8);pill('提供の窓口',640,262,CLC,{size:20,a:w,glow:CLC});
  const its=['SIM在庫','状態変更','利用量','アラーム','API・SMS'];
  cl_row(its,640,610,[CLC,BLUE,GREEN,GOLD,TEAL],its.map((_,i)=>seg(u,8.4+i*.5,8.9+i*.5)),18)},'cool');
cap(.5,6.4,'回線管理PFは、コア網でも、SMSCでも、eSIMの配信装置でもない。');
cap(6.8,13.8,'SIM在庫、状態変更、利用量、アラーム、API、SMSなどの提供窓口です。');ev(1.4,'tick');ev(3.6,'no');ev(4.6,'no');ev(5.6,'no');ev(7.6,'ping');

// ============================================================ 4. 画面で分かること／分からないこと
scene(16,'役割と、画面だけでは確定しないこと',TAG,(u,d,t)=>{K.bg('grid',t);
  const [L,R]=K.split(seg(u,.2,.8),{lt:'PF の主な役割',rt:'その画面だけでは確定しないこと',lc:GREEN,rc:RED});
  K.laptop(L[0]+L[2]/2,L[1]+90,{s:1.1,a:seg(u,.6,1.2)});
  const li=['SIM在庫','状態の変更','利用量','アラーム','API と SMS の窓口'];
  li.forEach((s,i)=>{const a=seg(u,1.4+i*.7,2+i*.7),yy=L[1]+200+i*58;rr(L[0]+60,yy-22,L[2]-120,44,10,{fill:'rgba(8,16,30,.9)',stroke:GREEN,lw:2,a});
    txt(s,L[0]+100,yy+1,20,INK,{al:'left',w:700,a});check(L[0]+L[2]-96,yy,22,GREEN,a)});
  const ic=[{f:'tcu',l:'端末での実行完了',x:R[0]+100},{f:'loupe',l:'網内の全trace',x:R[0]+R[2]/2},{f:'sim',l:'RSPの全操作',x:R[0]+R[2]-100}];
  ic.forEach((c,i)=>{const a=seg(u,6.2+i*1.2,6.8+i*1.2);
    K[c.f](c.x,R[1]+140,{s:1,on:.45,a});
    K.badge('?',c.x+46,R[1]+92,RED,{r:17,fill:1,a:seg(u,7+i*1.2,7.6+i*1.2)});
    pill(c.l,c.x,R[1]+232,RED,{size:16,a})});
  pill('「成功」が、これらを保証するとは限らない',R[0]+R[2]/2,R[1]+360,GOLD,{size:19,a:seg(u,11.6,12.4)});
  txt('PF の画面だけでは、確定しない',R[0]+R[2]/2,R[1]+410,17,DIM,{a:seg(u,12.6,13.2)})},'cool');
cap(.5,6,'PFの主な役割は、在庫、状態の変更、利用量、アラームなど。');
cap(6.5,11,'端末での実行完了や網内の全traceは、確定しない。');
cap(11.5,15.8,'画面の「成功」が、全部を保証するわけではない。');ev(1.6,'tick');ev(6.4,'tick');ev(7.2,'no');ev(12,'ping');

// ============================================================ 5. 1 つの操作を追う：成功のあと
const cl_seq5=K.seq({x0:76,x1:600,y0:176,y1:640,num:true,rowH:130,actors:[
  {id:'c',label:'呼び出し側',sub:'画面や API',col:BLUE,icon:'laptop'},
  {id:'p',label:'PF',sub:'回線管理',col:CLC,icon:'cloud'}],
 msgs:[{t:1.2,from:'c',to:'p',label:'有効化 activate'},{t:3.2,from:'p',to:'c',label:'成功',dash:true,note:'API の応答'}]});
scene(17,'成功のあと、通信はまだ始まらない',TAG,(u,d,t)=>{K.bg('grid',t);
  const [L,R]=K.split(seg(u,.2,.8),{lt:'PF との やりとり',rt:'その先',lc:CLC,rc:GOLD});
  cl_seq5.draw(u,1,{});
  const cur=seg(u,3.2,4.6)*1.5;
  K.steps(R[0]+R[2]/2,R[1]+R[3]/2-6,R[3]-60,[{label:'成功を返す',sub:'PF の応答'},{label:'網への反映',sub:'非同期で進む'},{label:'通信が始まる',sub:'まだ'}],cur,{vert:true,bw:340,h:92,t});
  if(u>8.4){K.spot(R[0]+R[2]/2,R[1]+R[3]/2+96,150,.55*seg(u,8.4,9.2)-.55*seg(u,13.4,14));
    K.steps(R[0]+R[2]/2,R[1]+R[3]/2-6,R[3]-60,[{label:'成功を返す',sub:'PF の応答'},{label:'網への反映',sub:'非同期で進む'},{label:'通信が始まる',sub:'まだ'}],cur,{vert:true,bw:340,h:92,t,a:seg(u,8.4,9)*(1-seg(u,13.4,14))})}
  pill('反映が終わるまで、通信は始まらない',R[0]+R[2]/2,R[1]+R[3]-14,GOLD,{size:18,a:seg(u,11.6,12.4)});
  cl_note('架空の 1 件の例',seg(u,3,3.6))},'cool');
cap(.5,5.5,'呼び出し側が「有効化」を頼むと、PFは「成功」を返す。');
cap(6,12,'でも、網への反映が別に進む（非同期）なら、通信はまだ。');
cap(12.4,16.8,'反映が終わるまで、通信は始まらない。');ev(1.2,'up');ev(3.2,'dn');ev(4.6,'tick');ev(9,'buzz');

// ============================================================ 6. 期待と実際
scene(14,'期待と実際のずれ',TAG,(u,d,t)=>{K.bg('grid',t);
  const [L,R]=K.split(seg(u,.2,.8),{lt:'期待',rt:'実際',lc:GREEN,rc:RED,vs:'≠'});
  const y=L[1]+170;
  // 期待：成功ならすぐ通信
  K.laptop(L[0]+90,y,{s:.9,a:seg(u,.6,1.2)});K.tcu(L[0]+L[2]-90,y,{s:.9,a:seg(u,.6,1.2)});
  const l1=[[L[0]+160,y],[L[0]+L[2]-160,y]];K.link(l1,GREEN,{k:seg(u,1.6,3),arrow:1});K.flowDots(l1,t,GOLD2,{n:5,a:seg(u,3,3.6)});
  pill('成功',L[0]+90,y+80,GREEN,{size:17,a:seg(u,1.4,2)});pill('すぐ通信',L[0]+L[2]-90,y+80,GREEN,{size:17,a:seg(u,3.2,3.8)});
  txt('「成功」＝ もう通信できる',L[0]+L[2]/2,y+170,20,INK,{w:700,a:seg(u,3.6,4.2)});
  // 実際：反映の待ち
  K.laptop(R[0]+80,y,{s:.9,a:seg(u,5,5.6)});K.clock(R[0]+R[2]/2,y,{s:.9,h:u*.9,a:seg(u,5.4,6)});K.tcu(R[0]+R[2]-80,y,{s:.9,on:.35,a:seg(u,5,5.6)});
  K.link([[R[0]+150,y],[R[0]+R[2]/2-60,y]],RED,{dim:1,a:seg(u,5.6,6.2)});K.link([[R[0]+R[2]/2+60,y],[R[0]+R[2]-150,y]],RED,{dim:1,a:seg(u,5.6,6.2)});
  pill('成功',R[0]+80,y+80,GREEN,{size:17,a:seg(u,5.6,6.2)});pill('網への反映',R[0]+R[2]/2,y+80,GOLD,{size:17,a:seg(u,6.4,7)});pill('まだ',R[0]+R[2]-80,y+80,RED,{size:17,a:seg(u,7,7.6)});
  K.cross(R[0]+R[2]-80,y,44,RED,seg(u,7,7.6));
  txt('「成功」でも、反映はこれから',R[0]+R[2]/2,y+170,20,INK,{w:700,a:seg(u,8,8.6)});
  if(u>9.6){pill('この差が、行きちがいのもと',640,600,GOLD,{size:21,a:seg(u,9.6,10.4),glow:GOLD})}},'cool');
cap(.5,6,'期待は「成功なら、すぐ通信できる」。');
cap(6.4,10,'反映が非同期なら、通信はまだ始まらない。');
cap(10.4,13.8,'この差が、行きちがいのもとです。');ev(1.6,'whoosh');ev(7,'no');ev(9.8,'tick');

// ============================================================ 7. タイムアウトのあとの再実行
const cl_seq7=K.seq({x0:76,x1:620,y0:150,y1:660,num:true,rowH:100,actors:[
  {id:'c',label:'呼び出し側',sub:'画面や API',col:BLUE,icon:'laptop'},
  {id:'p',label:'PF',sub:'回線管理',col:CLC,icon:'cloud'}],
 msgs:[{t:1,from:'c',to:'p',label:'有効化 activate'},{t:2.6,from:'c',to:'c',label:'タイムアウト',note:'応答が来ない'},
  {t:5.4,from:'c',to:'c',label:'確かめる'}]});
scene(15,'タイムアウトのあとは、まず確かめる',TAG,(u,d,t)=>{K.bg('grid',t);
  cl_seq7.draw(u,1,{});
  rr(690,118,540,520,16,{fill:'rgba(8,16,30,.7)',stroke:GOLD,lw:2.5,dash:[10,8],a:seg(u,5,5.6)});
  txt('再実行の前に',960,152,24,GOLD,{w:900,a:seg(u,5,5.6)});
  K.checklist(720,190,480,[{label:'冪等性',sub:'2 回送っても同じ結果か'},{label:'現在の状態',sub:'いまの回線はどうなっているか'}],seg(u,6,10)*2,{rowH:88,col:GOLD});
  const x1=seg(u,11.2,12);K.cross(960,540,40,RED,x1);pill('確かめずに、くり返さない',960,596,RED,{size:19,a:x1})},'cool');
cap(.5,5.5,'要求のあとに、応答が来ない（タイムアウト）ことがある。');
cap(6,11,'再実行の前に、冪等性と、いまの状態を確かめる。');
cap(11.4,14.8,'確かめずに、同じ操作を重ねない。');ev(1,'up');ev(2.8,'no');ev(5.4,'tick');ev(7,'ok');ev(9.4,'ok');ev(11.4,'buzz');

// ============================================================ 8. webhook
scene(16,'webhook：重複・順序の逆転・欠落',TAG,(u,d,t)=>{K.bg('grid',t);
  K.cloud(130,330,{s:1,label:'PF',sub:'通知を出す',a:seg(u,.2,.8)});K.server(1150,330,{s:1,label:'受け取る側',t,a:seg(u,.2,.8)});
  const Y=[250,330,410],X0=215,X1=1075,px=p=>X0+(X1-X0)*ease(p);
  Y.forEach((y,i)=>K.link([[X0,y],[X1,y]],DIM,{dim:1,a:seg(u,.6+i*.2,1.2+i*.2)}));
  // 1 本目：同じ通知が 2 回
  const a1=seg(u,1.4,2);pill('同じ通知が 2 回',420,Y[0]-28,GOLD,{size:17,a:a1});
  [[1.6,3.6],[2.6,4.6]].forEach(r=>{const p=seg(u,r[0],r[1]);if(p>0&&p<1)cl_ball(px(p),Y[0],'①',GOLD,1)});
  pill('着いた：① ①',900,Y[0]-28,GOLD,{size:17,a:seg(u,4.7,5.3)});
  // 2 本目：順序の逆転
  const a2=seg(u,5.2,5.8);pill('順番が入れかわる',420,Y[1]-28,TEAL,{size:17,a:a2});
  const pa=seg(u,5.6,9),pb=seg(u,6.6,8.2);if(pa>0&&pa<1)cl_ball(px(pa),Y[1],'①',TEAL,1);if(pb>0&&pb<1)cl_ball(px(pb),Y[1],'②',TEAL,1);
  pill('着いた：② ①',900,Y[1]-28,TEAL,{size:17,a:seg(u,9.1,9.7)});
  // 3 本目：一時欠落
  const a3=seg(u,9.6,10.2);pill('一時的に欠ける',420,Y[2]-28,RED,{size:17,a:a3});
  const pc=seg(u,10,12.4),pm=Math.min(pc,.5);if(pc>0&&pc<1&&pc<.5)cl_ball(px(pc),Y[2],'③',RED,1);
  if(pc>=.5){K.cross(px(.5),Y[2],34,RED,seg(u,12.4,12.9)*0+seg(u,10+.5*2.4,10+.5*2.4+.5))}
  pill('着いた：なし',900,Y[2]-28,RED,{size:17,a:seg(u,12.6,13.2)});
  // 備え
  if(u>13.2){K.shield(520,590,{s:.8,mark:'check',label:'署名を確認',a:seg(u,13.2,13.8)});K.loupe(760,590,{s:.8,label:'再照会',a:seg(u,13.6,14.2)})}},'cool');
cap(.5,5.5,'webhookの通知は、同じものが2回来ることも。');
cap(5.8,9.6,'順番が入れかわることも。');
cap(9.8,12.5,'一時的に欠けることも。');
cap(12.6,15.9,'署名の確認と、再照会を用意しておく。');ev(1.6,'whoosh');ev(2.6,'whoosh');ev(5.6,'whoosh');ev(6.6,'whoosh');ev(10,'whoosh');ev(11.2,'no');ev(13.4,'ok');

// ============================================================ 9. CSV の一括変更
scene(14,'CSV の一括変更：行ごとの結果',TAG,(u,d,t)=>{K.bg('grid',t);
  const rows=[['1','…0001','有効化',{s:'成功',col:GREEN}],['2','…0002','有効化',{s:'成功',col:GREEN}],['3','…0003','有効化',{s:'失敗',col:RED}],['4','…0004','有効化',{s:'成功',col:GREEN}],['5','…0005','有効化',{s:'失敗',col:RED}],['6','…0006','有効化',{s:'成功',col:GREEN}]];
  const T=K.table(60,130,{cols:[{label:'行',w:90,al:'c'},{label:'回線（例）',w:240,mono:true},{label:'変更',w:200},{label:'結果',w:160,al:'c'}],rows:rows.map(r=>[r[0],r[1],r[2],r[3]]),k:seg(u,.8,6)*6,rowH:64,size:22,hsize:18,col:CLC,hdrH:50,hl:u>7?[[2,-1,RED],[4,-1,RED]]:[]});
  K.laptop(1010,230,{s:1.2,label:'CSV を渡す',a:seg(u,.4,1)});
  const s1=seg(u,7,7.8);K.stamp('部分成功',1010,420,GOLD,s1,{size:34});
  pill('行ごとの失敗を返せるか',1010,520,GOLD,{size:19,a:seg(u,9.2,10)});
  pill('全部成功 か 全部失敗、とは限らない',1010,580,CLC,{size:17,a:seg(u,10.6,11.4)});
  cl_note('架空の例',seg(u,.8,1.4))},'cool');
cap(.5,5,'CSVの一括変更では、行ごとに結果が分かれることも。');
cap(5.5,9.8,'一部だけ成功することもある。');
cap(10.2,13.8,'行ごとの失敗を返せるかが肝心。');ev(1.6,'tick');ev(3.2,'tick');ev(4.4,'no');ev(7.2,'big');

// ============================================================ 10. SMS：製品ごとの条件
scene(16,'SMS：製品ごとの条件',TAG,(u,d,t)=>{K.bg('room',t,{dim:.25});
  K.zone(500,170,280,350,'この製品の条件',CLC,{a:seg(u,.3,.9),fill:'rgba(183,156,242,.06)'});
  K.cloud(130,300,{s:.9,label:'顧客アプリ',a:seg(u,.4,1)});K.mail(130,450,{s:.9,label:'P2P MT',a:seg(u,.4,1)});K.tcu(1150,300,{s:.9,label:'クルマ',a:seg(u,.4,1)});
  const A=[[200,300],[1080,300]];K.link(A,TEAL,{k:seg(u,1,2),a:1});
  [[2,5.2],[3.2,6.4],[4.4,7.6]].forEach(r=>{const p=seg(u,r[0],r[1]);if(p>0&&p<1){const q=along(A,ease(p));K.mail(q[0],q[1]-4,{s:.4})}});
  pill('A2P（顧客アプリ発）：通る',860,252,TEAL,{size:17,a:seg(u,3,3.6)});
  // P2P は止まる
  K.link([[200,450],[560,450]],DIM,{dim:1,a:seg(u,6,6.6)});
  const pp=seg(u,6.6,8.4);if(pp>0&&pp<1){const q=along([[200,450],[560,450]],ease(pp));K.mail(q[0],q[1]-4,{s:.4})}
  const cx=seg(u,8.4,9);K.cross(560,450,36,RED,cx);pill('P2P MT：対応しない',720,505,RED,{size:17,a:cx});
  if(u>9.6)K.stamp('この製品の条件',1000,430,GOLD,seg(u,9.6,10.4),{size:28});
  pill('標準全体の限界ではない',640,610,GOLD,{size:21,a:seg(u,11,11.8),glow:GOLD});
  const lk=seg(u,13,13.6);if(lk>0){K.shield(1000,540,{s:.55,mark:'lock',a:lk});pill('追加契約が要る場合も',1000,600,CLC,{size:16,a:lk})};
  cl_note('ある接続サービスの条件の例',seg(u,2,2.6))},'cool');
cap(.5,6,'SMSは、製品やプランで、追加契約になることがある。');
cap(6.5,11.2,'あるサービスは、MTをA2P（顧客アプリ発）に限る。');
cap(11.8,15.8,'それは、そのサービスの条件。標準の限界ではない。');ev(2,'whoosh');ev(3.2,'whoosh');ev(6.6,'whoosh');ev(8.6,'no');ev(9.8,'big');ev(13,'tick');

// ============================================================ 11. 三つの「ある」
scene(15,'「標準で可能」「この製品で実装」「この契約で有効」',TAG,(u,d,t)=>{K.bg('paper',t);
  K.zone(50,120,740,540,'標準で可能',BLUE,{a:seg(u,.3,.9),fill:'rgba(127,168,245,.05)',tabW:300});
  K.zone(110,230,620,390,'この製品で実装',GOLD,{a:seg(u,1.4,2),fill:'rgba(240,200,80,.05)',tabW:300});
  K.zone(170,340,500,250,'この契約・アカウントで有効',GREEN,{a:seg(u,2.6,3.2),fill:'rgba(100,220,150,.06)',tabW:360});
  const D=[[110,180,0],[300,190,0],[520,190,0],[690,200,0],[160,300,1],[330,290,1],[560,300,1],[680,330,1],[240,400,2],[420,400,2],[600,410,2],[300,520,2],[500,530,2]];
  D.forEach((p,i)=>{const lv=p[2],col=[BLUE,GOLD,GREEN][lv],on=lv===2?1:(lv===1?seg(u,5.8,6.6)*.6+.4:seg(u,3.6,4.4)*.5+.5);
    const a=seg(u,.8+i*.12,1.2+i*.12);circ(p[0],p[1],11,col,{glow:col,blur:10,a:a*(u>6?.3+.7*(lv===2?1:0)*1:1)})});
  pill('同じ名前の機能でも、範囲は製品・プラン・契約で変わる',1000,215,CLC,{size:17,a:seg(u,4,4.8)});
  pill('一覧にあるだけでは、契約済みではない',1000,330,GOLD,{size:17,a:seg(u,8,8.8)});
  pill('未確認は、非対応と決めない',1000,445,TEAL,{size:17,a:seg(u,11,11.8)})},'cool');
cap(.5,5.5,'「標準で可能」でも、「この製品で実装」とは限らない。');
cap(6,10.5,'「この契約で有効」も、また別のこと。');
cap(10.8,14.8,'未確認を「非対応」と決めない。');ev(1.4,'tick');ev(2.6,'tick');ev(6,'tick');ev(11,'ping');

// ============================================================ 12. 機能確認票
scene(15,'機能確認票を、三段階にする',TAG,(u,d,t)=>{K.bg('paper',t);
  txt('機能確認票（記録のしかたの例）',340,128,22,INK,{w:900,a:seg(u,.2,.8)});
  K.table(50,160,{cols:[{label:'機能の例',w:150},{label:['標準で','可能'],w:120,al:'c'},{label:['この製品で','実装'],w:130,al:'c'},{label:['この契約で','有効'],w:130,al:'c'}],
    rows:[['状態の変更',{s:'○',col:GREEN},{s:'○',col:GREEN},{s:'○',col:GREEN}],['利用量の取得',{s:'○',col:GREEN},{s:'○',col:GREEN},{s:'未確認',col:GOLD}],['SMS の送信',{s:'○',col:GREEN},{s:'未確認',col:GOLD},{s:'未確認',col:GOLD}]],
    k:seg(u,1,5)*3,rowH:78,hdrH:72,size:20,hsize:16,col:CLC,a:seg(u,.6,1.2)});
  pill('未確認は、未確認のまま書く',340,560,GOLD,{size:18,a:seg(u,6,6.8)});
  txt('API ごとに確かめること',980,128,22,INK,{w:900,a:seg(u,7,7.6)});
  K.checklist(740,150,500,['認証方式','ロール（権限）','対象の SIM','上限','非同期の状態','履歴の保持','地域の差','費用'],seg(u,7.4,13)*8,{rowH:52,col:CLC})},'cool');
cap(.5,6.5,'機能確認票は、三段階に分けて記録する。');
cap(7,14.8,'APIごとに、認証、権限、対象のSIM、上限などを確かめる。');ev(1.6,'tick');ev(3,'tick');ev(4.4,'tick');ev(7.6,'tick');

// ============================================================ 13. まとめ
scene(12,'',TAG,(u,d,t)=>{K.bg('grid',t,{dim:.2});K.recap(u,['PF は「窓口」。コア網でも SMSC でもない','「成功」は、通信できる、ではないことがある','再実行・通知・CSV は、状態を見て確かめる','機能は、標準・製品・契約の三段階で記録する'],{col:CLC,t0:.6,step:1.3})},'bright');
cap(.5,5.5,'PFは窓口。画面の成功だけでは、全部は分からない。');
cap(6,11.6,'三段階で確かめて、行きちがいを減らす。');ev(.8,'tick');ev(2.1,'tick');ev(3.4,'tick');ev(4.7,'ok');

// ============================================================ 14. しめ
scene(14,'',TAG,(u,d,t)=>endcard(u,t,'限界を知って、PFを使う。','回線管理PFの限界：できること、できないこと'),'bright');
cap(.8,7,'できることと、できないこと。両方を知って使う。');ev(2,'big');
