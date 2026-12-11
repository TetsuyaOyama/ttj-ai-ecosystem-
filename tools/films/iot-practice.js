// IoT通信の実務 — 機器と網の間に立つ（路線9 クルマとIoT）
// 筋：1 枚の SIM の一生（在庫→テスト→有効化→休止→再開→解約）を、状態ごとの「誰が・どこで・何を確かめるか」で追い、最後に五段のトラブルシューティング。
const ipC='#C5DD6A';
const TAG=['IOT PRACTICE',ipC];
// ---- 台本内の小さな部品（ip 接頭辞）----
function ip_note(s,a=1){txt(s||'架空の 1 件の例',1244,702,14,DIM,{al:'right',w:700,a})}
// 上の見出し：状態の札と、担当の一文
function ip_head(st,col,who,a=1){pill(st,92,46,col,{size:24,a,glow:col});txt(who,170,46,19,INK,{al:'left',w:700,a})}

// 1. 題 -----------------------------------------------------------------
scene(7,'',TAG,(u,d,t)=>{
  K.bg('grid',t);
  title('IoT通信の実務','機器と網の間に立つ',seg(u,.4,1.4),{y:225,size:68,k:'通信の講義室 第8章',kc:ipC});
  K.tcu(330,510,{s:1.3,a:seg(u,1,1.8),col:BLUE});
  K.sim(640,510,{s:1.3,a:seg(u,1.3,2.1),on:seg(u,2.2,3.4)});
  K.cell(950,510,{s:1.3,a:seg(u,1.6,2.4)});
  K.link([[400,510],[570,510]],ipC,{k:seg(u,2.4,3.4),arrow:1});
  K.link([[710,510],[880,510]],ipC,{k:seg(u,3,4),arrow:1});
  K.rings(950,510,t,ipC,{max:90,a:seg(u,3.6,4.2)*.7,clip:[890,450,120,120]});
},'cool');
cap(.5,6.5,'IoT 通信の実務。機器と網の、あいだに立つ。');ev(.6,'ding');ev(2.4,'whoosh');

// 2. つかみ：見る場所がいくつもある -------------------------------------
scene(12,'クルマがつながらない。どこを見る？',TAG,(u,d,t)=>{
  K.bg('night',t,{dim:.15});
  K.rings(190,330,t,RED,{max:90,a:seg(u,1,1.6)*.7,clip:[120,260,140,140]});
  K.tcu(190,330,{s:1.3,label:'クルマの通信機',a:seg(u,.3,1),col:BLUE});
  K.sim(190,500,{s:.8,label:'この 1 枚',a:seg(u,.8,1.4)});
  K.link([[270,330],[560,330]],RED,{dim:1,k:seg(u,1.4,2.4),a:seg(u,1.4,2)});
  K.cross(415,330,28,RED,seg(u,2.4,3));
  K.cell(640,330,{s:1.2,label:'網',a:seg(u,1.2,1.8)});
  K.burst(415,330,seg(u,2.4,3.1),RED);
  const Q=[['CMP の画面','db',GOLD],['網の台帳','server',TEAL],['機器のログ','laptop',BLUE]];
  Q.forEach((q,i)=>{const px=930+(i%1)*0,py=170+i*170,a=seg(u,3.6+i*.7,4.3+i*.7);
    K.node(px,py,270,70,q[0],{icon:q[1],col:q[2],a,hit:seg(u,7+i*.6,7.8+i*.6)});
    const pp=.5+.5*Math.sin(t*4+i);
    txt('？',px+165,py,34,q[2],{w:900,a:a*(.5+pp*.5)})});
  pill('状態によって、見る先がちがう',640,640,ipC,{size:22,a:seg(u,9,9.8)});
  ip_note();
},'tense');
cap(.5,6.2,'クルマがつながらない。見る場所は、いくつもある。');
cap(6.6,11.6,'SIM の状態によって、見る先がちがう。');
ev(2.5,'no');ev(4,'blip');ev(4.7,'blip');ev(5.4,'blip');ev(9,'ok');

// 3. 登場人物 -----------------------------------------------------------
const ipP=[
  {n:'機器メーカー',sub:'機器とサービスの責任者',w:'通信要件の発生源',ic:'factory',col:GOLD,x:230,y:170},
  {n:'モジュール社',sub:'組込通信ユニットの製造',w:'モデム挙動・AT／ログの一次情報',ic:'tcu',col:BLUE,x:230,y:360},
  {n:'eUICC供給',sub:'チップ SIM と OS',w:'プロファイル仕様・RSP 運用規程',ic:'sim',col:'#B79CF2',x:230,y:550},
  {n:'通信事業者',sub:'回線とプロファイルの提供者',w:'技術調整・トラブル解析の相手方',ic:'cell',col:TEAL,x:1050,y:170},
  {n:'CMP',sub:'回線の開通・状態・課金',w:'SIM オーダー運用・ステータス確認',ic:'db',col:GREEN,x:1050,y:360},
  {n:'PSAP・当局',sub:'緊急通報の受け手／各国ルール',w:'eCall・データ越境などの法令順守',ic:'shield',col:RED,x:1050,y:550}];
scene(16,'登場人物は 6 つの立場',TAG,(u,d,t)=>{
  K.bg('room',t,{dim:.35});
  txt('1 枚の SIM のまわりに立つ人たち',640,52,28,INK,{w:900,a:seg(u,0,.7)});
  K.sim(640,360,{s:1.8,label:'この 1 枚',sub:'機器と網のあいだ',a:seg(u,.4,1.2),on:1});
  ipP.forEach((p,i)=>{const a=seg(u,1.2+i*1.1,1.9+i*1.1),h=seg(u,2+i*1.1,2.8+i*1.1);
    K.node(p.x,p.y,300,76,p.n,{icon:p.ic,col:p.col,sub:p.sub,a,hit:h});
    txt(p.w,p.x,p.y+60,17,p.col,{w:700,a:seg(u,2.2+i*1.1,2.9+i*1.1)})});
  K.zone(60,110,340,560,'機器の側',GOLD,{a:seg(u,.8,1.4)*.9});
  K.zone(880,110,340,560,'網と、まわりの側',TEAL,{a:seg(u,.8,1.4)*.9});
  pill('要点を整理して、相手の言葉で伝える',640,630,ipC,{size:21,a:seg(u,12.2,13)});
},'cool');
cap(.5,6.4,'登場するのは 6 つの立場。機器の側と、網の側。');
cap(6.8,11.8,'それぞれに、あいだに立つ人との接点がある。');
cap(12.2,15.6,'要点を整理して、相手の言葉で伝える。');
for(let i=0;i<6;i++)ev(2+i*1.1,'blip');ev(12.4,'ok');

// 4. SIM の長い旅 --------------------------------------------------------
scene(14,'1 枚の SIM の、長い旅',TAG,(u,d,t)=>{
  K.bg('world',t,{dim:.25});
  const P=[[140,280],[400,420],[660,280],[920,420],[1140,280]];
  const L=[P[0],P[1],P[2],P[3],P[4]];
  txt('組込 SIM は、スマホとちがう旅をする',640,56,28,INK,{w:900,a:seg(u,0,.7)});
  K.link(L,ipC,{k:seg(u,1,6),a:seg(u,1,1.6),dim:1,lw:3});
  K.factory(P[0][0],P[0][1],{s:1,label:'製造ライン',sub:'組み込まれる',a:seg(u,.6,1.2),t});
  K.truck(P[1][0],P[1][1],{s:1,label:'輸送',sub:'船で運ばれる',a:seg(u,1.6,2.2)});
  K.globe(P[2][0],P[2][1],{s:1,label:'販売国',sub:'そこで開通',a:seg(u,2.6,3.2),rot:t});
  K.clock(P[3][0],P[3][1],{s:1,label:'10 年以上',sub:'使われ続ける',a:seg(u,3.6,4.2),h:10.5});
  K.warn(P[4][0],P[4][1],{s:1,label:'廃棄',sub:'そこで終わる',a:seg(u,4.6,5.2)});
  const pk=seg(u,1.4,7);
  if(pk>0&&pk<1){const q=along(L,pk);K.sim(q[0],q[1]-70,{s:.55})}
  const R=[['出荷時のブートストラップ',GOLD],['販売国の事業者のプロファイルへ切替',TEAL],['商用運用',GREEN],['3G停波などへの対応',RED]];
  const ws=R.map(r=>tw(r[0],17,700)+26),gap=34,tot=ws.reduce((p,q)=>p+q,0)+gap*3;let px=640-tot/2;
  R.forEach((r,i)=>{pill(r[0],px+ws[i]/2,620,r[1],{size:17,a:seg(u,7.4+i*.9,8.1+i*.9)});
    if(i<3)arrow(px+ws[i]+4,620,px+ws[i]+gap-4,620,DIM,{lw:2,h:8,a:seg(u,7.6+i*.9,8.2+i*.9)});px+=ws[i]+gap});
  txt('販売国への切替は、SGP.02 では SM-SR／SM-DP 経由',640,670,16,DIM,{w:600,a:seg(u,11,11.8)});
},'cool');
cap(.5,6.4,'SIM は、工場で組み込まれ、船で運ばれる。');
cap(6.8,13.4,'販売国で開通し、10 年以上使われ、廃棄で終わる。');
ev(1.6,'tick');ev(2.6,'tick');ev(3.6,'tick');ev(4.6,'tick');ev(7.6,'blip');

// 5. 状態の全景 ---------------------------------------------------------
const ipST=K.states({nodes:[
  {id:'s',label:'在庫',sub:'棚で待つ',x:120,y:250,col:BLUE,w:130},
  {id:'t',label:'テスト',sub:'試す',x:380,y:250,col:GOLD,w:130},
  {id:'a',label:'有効化',sub:'使える',x:640,y:250,col:GREEN,w:130},
  {id:'p',label:'休止',sub:'いったん止める',x:900,y:250,col:'#F2A65A',w:150},
  {id:'x',label:'解約',sub:'終わり',x:1160,y:250,col:RED,w:130},
  {id:'r',label:'再開',sub:'動かし直す',x:770,y:470,col:TEAL,w:130}],
 edges:[{from:'s',to:'t',label:'出荷'},{from:'t',to:'a',label:'開通'},{from:'a',to:'p',label:'休止'},{from:'p',to:'r',label:'再開要求'},{from:'r',to:'a',label:'戻る'},{from:'p',to:'x',label:'解約'}]});
const ipM=[['s','t'],['t','a'],['a','p'],['p','r'],['r','a'],['a','p'],['p','x']];
const ipWH={s:'在庫管理・CMP・HSS／AuC',t:'CMP・HSS／UDM・PCRF／OCS',a:'CMP → HSS／UDM・PCRF／OCS',p:'CMP → HSS／UDM・PCRF',r:'CMP → HSS／UDM・課金',x:'CMP → HSS／UDM・課金'};
scene(15,'SIM の一生は、6 つの状態',TAG,(u,d,t)=>{
  K.bg('grid',t);
  txt('1 枚の SIM の一生（説明用の例）',640,56,28,INK,{w:900,a:seg(u,0,.7)});
  const idx=Math.floor((u-2.5)/1.5),fr=ease(seg(u,2.5+Math.max(0,idx)*1.5,3.8+Math.max(0,idx)*1.5));
  const done=['s','t','a','p','r','x'].filter((k,i)=>u>2.5&&idx>=0&&ipM.slice(0,Math.min(idx+(fr>.9?1:0),ipM.length)).some(m=>m[1]===k||m[0]===k)&&k!=ipM[Math.min(idx,ipM.length-1)][1]);
  let o={show:seg(u,.5,2.5)*6,t,done};
  let cur='s';
  if(u>=2.5&&idx>=0){const m=ipM[Math.min(idx,ipM.length-1)];if(idx>=ipM.length){cur='x'}else if(fr>.92){cur=m[1]}else{cur=m[0];o.from=m[0];o.to=m[1];o.k=fr}}
  o.cur=cur;ipST.draw(u,1,o);
  const p=ipST.pos(cur);const ph=Math.min(1,seg(u,2.4,3));
  if(ph>0)pill(ipWH[cur],p[0],p[1]+(cur==='r'?62:-72),ipC,{size:17,a:ph});
  pill('状態が変わると、見る先も変わる',640,640,ipC,{size:22,a:seg(u,12,12.8)});
  ip_note('順は説明用の例');
},'cool');
cap(.5,6.2,'在庫、テスト、有効化、休止、再開、解約。');
cap(6.8,14.4,'1 枚の SIM の一生。状態ごとに、確かめる先が変わる。');
for(let i=0;i<7;i++)ev(3.8+i*1.5,'tick');

// 6. 在庫 ---------------------------------------------------------------
scene(14,'在庫：納品の番号を、台帳と突き合わせる',TAG,(u,d,t)=>{
  K.bg('desk',t,{dim:.35});
  ip_head('在庫',BLUE,'担当：MNO の SIM 発注・在庫管理（納品するのは SIM ベンダー）',seg(u,0,.6));
  txt('納品データ（Output File）',300,120,19,GOLD,{w:700,a:seg(u,.6,1.2)});
  txt('CMP の登録',920,120,19,GREEN,{w:700,a:seg(u,.6,1.2)});
  const cols=[{label:'ICCID',w:200,mono:1},{label:'IMSI',w:240,mono:1}];
  const A=[['…0001','…5001'],['…0002','…5002'],['…0003','…5003'],['…0004','…5004']];
  const B=[['…0001','…5001'],['…0002','…5002'],['…0003','…5030'],['…0004','…5004']];
  const kk=seg(u,1,7)*4;
  K.table(80,140,{cols,rows:A,k:kk,rowH:48,size:20,col:GOLD});
  const tb=K.table(700,140,{cols,rows:B,k:kk,rowH:48,size:20,col:GREEN,hl:u>7.4?[[2,1,RED]]:[]});
  arrow(560,260,670,260,ipC,{lw:3,h:11,a:seg(u,1.4,2)});
  pill('突き合わせ',615,224,ipC,{size:15,a:seg(u,1.4,2)});
  K.cross(tb.colX(1)+tb.colW(1)+30,tb.rowY(2),22,RED,seg(u,7.4,8));
  K.burst(tb.colX(1)+tb.colW(1)+30,tb.rowY(2),seg(u,7.4,8.2),RED);
  K.checklist(80,420,640,[{label:'ICCID・IMSI が CMP の登録と一致',sub:u>7.4?'例：1 行ずれ':'',ng:u>7.4},'HSS／AuC への投入が済んでいる','数量とロットが納品内容と合う'],seg(u,5,11)*3,{rowH:52,col:GREEN});
  K.node(1000,500,300,76,'HSS／AuC',{icon:'server',col:TEAL,sub:'Output File の取り込み先',a:seg(u,8.6,9.4),hit:seg(u,9.6,10.4)});
  ip_note('番号は架空の例');
},'cool');
cap(.5,6.2,'在庫のとき。納品された SIM の番号を、CMP の登録と突き合わせる。');
cap(6.6,13.4,'HSS／AuC への投入と、数量・ロットも確かめる。');
for(let i=0;i<4;i++)ev(1.4+i*1.5,'tick');ev(7.5,'no');ev(9.7,'blip');

// 7. テスト -------------------------------------------------------------
scene(14,'テスト：つながるかを、機器の側から',TAG,(u,d,t)=>{
  K.bg('factory',t,{dim:.4});
  ip_head('テスト',GOLD,'担当：機器メーカーの評価・製造ライン（MNO の運用窓口が必要に応じ支援）',seg(u,0,.6));
  K.console(40,100,600,260,['> AT+CEREG?','+CEREG: 0,1','OK','> AT+CGPADDR','（IP が返る：架空の例）','OK'],seg(u,.8,6.5)*6,{title:'機器の窓 — 架空の例',col:ipC,t,hl:u>4.2?1:null,hlc:GREEN});
  txt('1 ＝ 登録済（自網）',340,388,17,GREEN,{w:700,a:seg(u,4.4,5)});
  K.checklist(690,112,550,['Attach できる','APN と IP 割当が想定どおり',{label:'試験枠の上限・期限が出荷後に響かない'}],seg(u,3.5,10)*3,{rowH:56,col:GOLD});
  K.gauge(990,470,90,.35+.5*seg(u,6,11),'試験枠（イメージ）',{val:'上限に近づく',a:seg(u,6,6.8)});
  txt('図は説明用のイメージ',990,610,14,DIM,{a:seg(u,6,6.8)});
  K.zone(40,440,720,210,'確かめ先',GOLD,{a:seg(u,5,5.6)});
  [['CMP','状態・上限・期限',165],['HSS／UDM','Attach の可否',400],['PCRF／OCS','試験のポリシー・課金',635]].forEach((n,i)=>
    K.node(n[2],555,220,66,n[0],{sub:n[1],icon:['db','server','gear'][i],col:[GREEN,TEAL,BLUE][i],a:seg(u,5.6+i*.7,6.3+i*.7),hit:seg(u,9+i*.7,9.8+i*.7)}));
  ip_note('試験枠の仕様は、プラン・契約ごとに異なる');
},'cool');
cap(.5,6.4,'テストのとき。機器の担当が、つながるかを確かめる。');
cap(6.8,13.4,'試験枠の上限や期限が、出荷後に響かないかも見る。');
ev(1.2,'tick');ev(2.8,'tick');ev(4.2,'ok');for(let i=0;i<3;i++)ev(4+i*2.1,'tick');

// 8. 有効化 -------------------------------------------------------------
const ipS8=K.seq({x0:50,x1:790,y0:100,y1:640,rowH:135,actors:[
  {id:'o',label:'サービス事業者',sub:'または OEM',col:GOLD,icon:'operator'},
  {id:'c',label:'CMP',sub:'状態・プラン',col:GREEN,icon:'db'},
  {id:'h',label:'HSS／UDM',sub:'加入者データ',col:TEAL,icon:'server'},
  {id:'q',label:'PCRF／OCS',sub:'ポリシー・課金',col:BLUE,icon:'gear'}],
 msgs:[
  {t:1.2,from:'o',to:'c',label:'開通を指示',note:'API・管理画面'},
  {t:2.9,from:'c',to:'h',label:'反映',note:'加入者データ'},
  {t:4.6,from:'c',to:'q',label:'反映',note:'ポリシー・課金'}]});
scene(14,'有効化：開通を指示し、網側へ',TAG,(u,d,t)=>{
  K.bg('room',t,{dim:.4});
  ip_head('有効化',GREEN,'担当：サービス事業者・OEM（MNO の運用も関わる）',seg(u,0,.6));
  ipS8.draw(u,1,{});
  K.checklist(830,120,410,['網側に反映された','Attach・セッションができる','プラン・APN・IP プールが意図どおり','MSISDN の紐付けと配信（11 章）','使用量が計上されている'],seg(u,6.4,11.5)*5,{rowH:60,col:GREEN,size:17});
  K.sim(1010,610,{s:.8,label:'この 1 枚',a:seg(u,5.8,6.4),on:seg(u,6,7.4)});
  K.burst(1010,610,seg(u,7.2,8),GREEN);
},'cool');
cap(.5,6.4,'有効化。サービス事業者や OEM が、CMP に開通を指示する。');
cap(6.8,13.4,'網側に反映されたか、Attach とセッションで確かめる。');
ev(1.6,'whoosh');ev(3.3,'whoosh');ev(5,'whoosh');ev(7.4,'ok');for(let i=0;i<5;i++)ev(6.8+i*1,'tick');

// 9. 休止と再開 ---------------------------------------------------------
scene(17,'休止と再開：止めたあとも、機器は動く',TAG,(u,d,t)=>{
  K.bg('night',t,{dim:.2});
  const pa=u<8.2,ph=out(seg(u,7.6,8.4));
  ip_head(pa?'休止':'再開',pa?'#F2A65A':TEAL,pa?'担当：サービス事業者の運用担当（盗難・紛失の疑い、料金の都合など）':'担当：サービス事業者の運用担当（必要に応じ MNO の運用が確認）',seg(u,0,.6));
  // 機器 → 基地局
  K.tcu(130,250,{s:1.1,label:'機器',a:seg(u,.4,1)});
  K.cell(430,250,{s:1.1,label:'基地局',a:seg(u,.5,1.1)});
  K.link([[200,250],[370,250]],ipC,{k:seg(u,.8,1.6),a:seg(u,.8,1.4)});
  const flow=(u<2.5||u>11.4)?1:0;
  if(flow)K.flowDots([[200,250],[370,250]],t,ipC,{n:3,a:seg(u,.8,1.4)*(u>11.4?seg(u,11.4,12):1)});
  // 網側
  K.node(900,170,250,66,'HSS／UDM',{icon:'server',col:TEAL,sub:pa?'接続の停止':'加入者状態の復帰',a:seg(u,.8,1.4)});
  K.node(900,330,250,66,pa?'PCRF':'課金システム',{icon:'gear',col:BLUE,sub:pa?'制限の反映':'再開の反映',a:seg(u,1,1.6)});
  K.node(1170,250,150,66,'CMP',{icon:'db',col:GREEN,sub:pa?'状態変更':'再開指示',a:seg(u,1.2,1.8),hit:pa?seg(u,2.4,3.2):seg(u,8.6,9.4)});
  const k1=pa?seg(u,2.8,3.8):seg(u,8.8,9.8);
  K.link([[1095,250],[1040,250],[1040,170],[1030,170]],GREEN,{k:k1,arrow:1,a:seg(u,2.6,3)*(pa?1:0)+seg(u,8.6,9)*(pa?0:1)});
  K.link([[1095,250],[1040,250],[1040,330],[1030,330]],GREEN,{k:k1,arrow:1,a:seg(u,2.6,3)*(pa?1:0)+seg(u,8.6,9)*(pa?0:1)});
  // 休止：止まる。機器は信号を出し続ける
  if(pa&&u>4.2){K.cross(285,250,28,RED,seg(u,4.2,4.8));K.rings(130,250,t*1.6,RED,{max:75,a:seg(u,5,5.6)*.8,clip:[80,200,100,100]});
    pill('データ・SMS が止まる',285,175,RED,{size:17,a:seg(u,4.4,5)});
    pill('再接続を繰り返していない？',300,362,RED,{size:17,a:seg(u,5.4,6)})}
  if(!pa&&u>10.2){check(285,250,26,GREEN,seg(u,10.4,11));pill('Attach・セッション成功',285,175,GREEN,{size:17,a:seg(u,10.6,11.2)})}
  // 点検の表
  const L1=['休止が網側に反映され、止まっている','機器が再接続を繰り返していない','休止中の料金と、再開の手順・期限'];
  const L2=['再開後に Attach とセッションが成功','休止前のプラン・APN・MSISDN が維持','手数料や最低期間などの契約条件'];
  K.checklist(60,430,760,pa?L1:L2,pa?seg(u,5.4,8)*3:seg(u,10,15)*3,{rowH:66,col:pa?'#F2A65A':TEAL,a:pa?1-ph:ph});
  if(u>14.8)pill('契約によって、ちがう',1000,520,GOLD,{size:19,a:seg(u,14.8,15.5)});
  ip_note();
},'tense');
cap(.5,7.4,'休止。網側で止まったか。機器が、信号を出し続けていないか。');
cap(8,13.6,'再開。休止前のプランと APN は、維持されているか。');
cap(14,16.6,'料金や手数料は、契約による。');
ev(1.4,'tick');ev(3,'whoosh');ev(4.4,'no');ev(5.6,'alarm');ev(9,'whoosh');ev(10.6,'ok');

// 10. 解約 --------------------------------------------------------------
const ipS10=K.seq({x0:50,x1:780,y0:100,y1:640,rowH:78,actors:[
  {id:'d',label:'機器',sub:'残っていたら',col:BLUE,icon:'tcu'},
  {id:'h',label:'網側',sub:'HSS／UDM ほか',col:TEAL,icon:'server'},
  {id:'c',label:'CMP',sub:'解約の指示',col:GREEN,icon:'db'},
  {id:'b',label:'課金',sub:'締め処理',col:GOLD,icon:'invoice'}],
 msgs:[
  {t:1.2,from:'c',to:'h',label:'解約を反映',note:'HSS／UDM：削除または無効化'},
  {t:2.8,from:'c',to:'b',label:'締め処理'},
  {t:4.6,from:'d',to:'h',label:'接続を要求'},
  {t:5.8,from:'h',to:'d',label:'拒否応答',dash:1,fail:1,col:RED},
  {t:7.2,from:'d',to:'h',label:'接続を要求'},
  {t:8.4,from:'h',to:'d',label:'拒否応答',dash:1,fail:1,col:RED}]});
scene(14,'解約：終わったあとの、機器の動き',TAG,(u,d,t)=>{
  K.bg('room',t,{dim:.4});
  ip_head('解約',RED,'担当：サービス事業者・MNO の運用（廃棄・譲渡の担当も関わる）',seg(u,0,.6));
  ipS10.draw(u,1,{});
  K.checklist(830,130,410,['網側の加入者データが無効化された',{label:'機器が残ると、拒否応答が返り続けることも'},'ICCID・MSISDN の再利用は事業者ごと'],seg(u,5.5,10.5)*3,{rowH:66,col:RED,size:17});
  K.stamp('通常は戻せない前提',1030,420,RED,seg(u,10,10.8),{size:28});
  pill('戻せない前提で、確かめる',1030,500,GOLD,{size:19,a:seg(u,11,11.8)});
},'tense');
cap(.5,6.4,'解約。網側の加入者データが、無効になったかを見る。');
cap(6.8,13.4,'機器が残れば、拒否応答が返り続けることも。通常は、元に戻せない。');
ev(1.6,'whoosh');ev(3.2,'whoosh');ev(5,'blip');ev(6.2,'no');ev(7.6,'blip');ev(8.8,'no');ev(10.2,'big');

// 11. 落とし穴：プロファイル切替で、番号が変わる ------------------------
scene(13,'落とし穴：切り替えると、ふつうは番号が変わる',TAG,(u,d,t)=>{
  K.bg('paper',t);
  ip_head('切替',ipC,'担当：プロファイルの運用管理者（SGP.02 は SM-SR／SM-DP、SGP.32 は eIM）',seg(u,0,.6));
  K.node(150,170,230,66,'SM-SR／SM-DP',{icon:'server',col:'#B79CF2',sub:'SGP.02',a:seg(u,.6,1.2)});
  K.node(150,290,230,66,'eIM',{icon:'server',col:'#B79CF2',sub:'SGP.32',a:seg(u,.8,1.4)});
  K.link([[270,170],[360,170],[360,230],[420,230]],'#B79CF2',{k:seg(u,1.4,2.4),arrow:1});
  K.link([[270,290],[360,290],[360,250],[420,250]],'#B79CF2',{k:seg(u,1.6,2.6),arrow:1});
  const sw=seg(u,3.6,5);
  K.sim(500,240,{s:1.3,kind:'esim',label:'eUICC',a:seg(u,.8,1.4),on:1});
  pill('切替前',470,370,DIM,{size:16,a:seg(u,3,3.6)*(1-sw*.7)});
  pill('切替先',640,370,GREEN,{size:16,a:seg(u,3,3.6)});
  arrow(515,370,590,370,ipC,{lw:3,h:10,a:seg(u,3.6,4.2)});
  K.burst(640,370,seg(u,5,5.8),GREEN);
  K.table(720,110,{cols:[{label:'CMP・サービス側の対応表',w:300},{label:'ICCID',w:180,mono:1}],rows:[['切替前','…A001'],['切替後','…B002']],k:seg(u,5.4,7.4)*2,rowH:54,size:20,col:RED,strike:[0],sk:seg(u,7.6,8.4),hl:u>8.6?[[1,-1,GOLD]]:[]});
  pill('通常は ICCID／IMSI が変わる',860,300,RED,{size:19,a:seg(u,6.6,7.2)});
  K.checklist(60,440,720,['切替先の有効化が完了し、Attach できる','切替前の状態（無効・削除）','途切れる時間と、失敗時に戻れる経路'],seg(u,8,11.5)*3,{rowH:52,col:GREEN,size:18});
  pill('対応表も更新されたか（11 章）',990,520,GOLD,{size:20,a:seg(u,9,9.8)});
  ip_note('番号は架空の例');
},'tense');
cap(.5,6.4,'プロファイルを切り替えると、通常は ICCID や IMSI が変わる。');
cap(6.8,12.4,'CMP とサービス側の対応表も、更新されたか。');
ev(2,'whoosh');ev(4.2,'blip');ev(5.2,'ok');ev(8,'no');ev(9,'ok');

// 12. トラブルシューティングの型 ----------------------------------------
scene(18,'トラブルシューティングは、五段',TAG,(u,d,t)=>{
  K.bg('grid',t);
  txt('困ったときの型（五段）',640,50,28,INK,{w:900,a:seg(u,0,.7)});
  const cur=seg(u,1.2,14.7)*5;
  K.steps(640,150,1180,[{label:['事象の','一文化'],sub:'5 つの問い'},{label:['レイヤ','切り分け'],sub:'5 層'},{label:['ログの','事前精査'],sub:'会議の前'},{label:['多国間','会議'],sub:'合意まで'},{label:['書面で','フォロー'],sub:'期限と担当'}],cur,{t});
  const i=Math.min(4,Math.floor(cur)),lt=u-(1.2+i*2.62);
  const pa=seg(u,1.2,2)*(1-seg(u,14.7,15.4)*0);
  const win=(n)=>{const a=1.2+n*2.62,b=a+2.62;return seg(u,a+.15,a+.7)*(n<4?1-seg(u,b-.3,b):1)};
  // ① 5 つの問い
  {const a=win(0);['誰が','いつ','どこで','何が','どの範囲'].forEach((s,k)=>pill(s,260+k*190,320,[TEAL,GOLD,BLUE,GREEN,RED][k],{size:22,a:a*seg(u,1.4+k*.15,1.9+k*.15)}));
   if(a>0){arrow(640,365,640,420,ipC,{lw:3,h:11,a});pill('1 つの文にする',640,465,ipC,{size:22,a})}}
  // ② 5 層
  {const a=win(1);['電波','アタッチ','認証・SIM','セッション','サービス'].forEach((s,k)=>{const lit=seg(u,3.9+k*.3,4.2+k*.3);rr(110+k*210,290,190,70,14,{fill:'rgba(8,16,30,.9)',stroke:[TEAL,BLUE,GOLD,GREEN,RED][k],lw:3,a:a,glow:lit>.5?[TEAL,BLUE,GOLD,GREEN,RED][k]:null});txt(s,205+k*210,325,20,INK,{w:700,a});if(k<4)arrow(302+k*210,325,318+k*210,325,DIM,{lw:2,h:7,a})});
   if(a>0)txt('どの層の問題かを、切り分ける',640,490,22,ipC,{w:700,a})}
  // ③ ログ
  {const a=win(2);K.doc(420,360,{s:1.2,lines:5,label:'ベンダーのログ',a});K.loupe(560,320,{s:1.2,a});pill('会議の前に読む',760,340,GOLD,{size:21,a});pill('論点を作っておく',760,400,GREEN,{size:21,a})}
  // ④ 会議
  {const a=win(3);K.globe(250,360,{s:1.1,rot:t,a});['アポ調整','司会','その場の合意','ラップアップ'].forEach((s,k)=>pill(s,520+k*0+(k%2)*230,320+Math.floor(k/2)*70,[TEAL,GOLD,GREEN,BLUE][k],{size:21,a}))}
  // ⑤ 書面
  {const a=win(4);K.mail(300,360,{s:1.2,label:'書面',a});pill('期限',560,330,GOLD,{size:22,a});pill('担当者',720,330,TEAL,{size:22,a});pill('必ず文字にする',640,410,GREEN,{size:22,a});}
  if(u>15.2){pill('③と⑤の地味さが、解決の速さを決める',640,610,RED,{size:22,a:seg(u,15.2,16)})}
  ip_note('型は章の記述から');
},'cool');
cap(.5,6.4,'トラブルには、型がある。五段で進める。');
cap(6.8,12.8,'一文化、切り分け、ログの事前精査、会議、書面。');
cap(13.2,17.6,'地味な③と⑤が、解決の速さを決める。');
for(let i=0;i<5;i++)ev(1.5+i*2.6,'tick');ev(15.4,'big');

// 13. まとめ ------------------------------------------------------------
scene(8,'',TAG,(u,d,t)=>{
  K.bg('grid',t);
  K.recap(u,['1 枚の SIM に、状態ごとの確かめ先がある','指示する人・反映先・確かめる点を、組で覚える','休止・解約のあとの機器の動きも、見ておく','型で進め、③ログと⑤書面を丁寧に'],{col:ipC,t0:.6,step:1.3});
},'bright');
cap(.5,7.5,'状態ごとに、見る先がある。そして、型で進める。');

// 14. しめ --------------------------------------------------------------
scene(14,'',TAG,(u,d,t)=>endcard(u,t,'状態を見て、見る先を決める。','IoT通信の実務：機器と網の間に立つ'),'bright');
cap(.5,7.5,'状態を見て、見る先を決める。');
cap(8,13.5,'機器と網の、あいだで。');ev(.6,'ding');
