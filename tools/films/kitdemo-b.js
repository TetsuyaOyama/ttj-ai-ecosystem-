// 担当 B の部品（図の骨組み）の見本。1 場面 = 場面の題に使っている部品の名前
const TAG=['KIT B',TEAL];
const _bg=t=>bgPlant(t);

// 1. K.seq ------------------------------------------------------------
scene(10,'K.seq（シーケンス図）',TAG,(u,d,t)=>{
  _bg(t);
  txt('車載の通信ユニットが、ネットワークに初めて登録されるまで',640,60,24,INK,{w:800,a:seg(u,0,.6)});
  const S=_seqA;
  S.draw(u,1,{});
},'cool');
const _seqA=K.seq({x0:50,x1:1230,y0:92,y1:680,num:true,actors:[
  {id:'u',label:['車載の','通信ユニット'],col:TEAL,icon:'tcu'},
  {id:'b',label:'基地局',sub:'電波の窓口',col:BLUE,icon:'cell'},
  {id:'r',label:'登録の係',sub:'つなぐ許可を出す',col:GOLD},
  {id:'d',label:'契約の台帳',sub:'加入者の情報',col:GREEN,icon:'db'}],
 msgs:[
  {t:1,from:'u',to:'b',label:'接続を要求'},
  {t:2.1,from:'b',to:'r',label:'登録の依頼を転送'},
  {t:3.2,from:'r',to:'d',label:'契約を照会',note:'加入者の番号で探す'},
  {t:4.4,from:'d',to:'r',label:'契約あり（有効）',dash:true},
  {t:5.6,from:'r',to:'r',label:'鍵を作る'},
  {t:6.8,from:'r',to:'b',label:'登録を許可',dash:true},
  {t:7.9,from:'b',to:'u',label:'つながりました',dash:true,note:'ここから通信できる'}]});
cap(.5,9,'端末・基地局・登録の係・台帳が、順にやりとりして登録します。');

// 1b. K.seq（5 人・長い名前・focus・番号つき）
const _seqB=K.seq({num:true,x0:40,x1:1240,y0:96,y1:690,actors:[
  {id:'a',label:['車載の通信ユニット','（eUICC 搭載）'],col:TEAL,icon:'tcu'},{id:'b',label:'訪問先の網の基地局',col:BLUE,icon:'cell'},{id:'c',label:'訪問先の登録の係',col:GREEN},{id:'d',label:'自国の登録の係',col:GOLD},{id:'e',label:'契約の台帳',col:RED,icon:'db'}],
 msgs:[{t:.8,from:'a',to:'b',label:'接続を要求'},{t:1.6,from:'b',to:'c',label:'登録を依頼'},{t:2.4,from:'c',to:'d',label:'国をまたいで、契約の確認をお願いする'},{t:3.4,from:'d',to:'e',label:'照会',fail:true,note:'応答がない（届かない）'},{t:4.6,from:'d',to:'e',label:'もう一度、照会'},{t:5.6,from:'e',to:'d',label:'有効です',dash:true},{t:6.5,from:'d',to:'c',label:'確認できました',dash:true}]});
scene(8,'K.seq（5 人・focus・番号つき）',TAG,(u,d,t)=>{
  _bg(t);_seqB.draw(u,1,{focus:u>7.2?2:null});
},'cool');
cap(.5,7.5,'人数が多く、名前が長い場合も、札が重なりません。');

// 2. K.table ----------------------------------------------------------
scene(8,'K.table（表・台帳）',TAG,(u,d,t)=>{
  _bg(t);
  txt('回線台帳（説明用の例）',640,64,26,INK,{w:800,a:seg(u,0,.6)});
  K.table(110,110,{cols:[{label:'回線の番号',w:250},{label:'車種の区分',w:220},{label:'状態',w:170,al:'c'},{label:'いまの契約の中身',w:330},{label:'更新',w:100,al:'r'}],
    rows:[['001 01 0123400001','乗用車 A タイプ','開通','データ通信＋緊急通報','12/01'],['001 01 0123400002','乗用車 A タイプ','開通','データ通信＋緊急通報','12/01'],['001 01 0123400003','商用バン','休止','待ち受けのみ（更新を一時停止中）','11/20'],['001 01 0123400004','商用バン','試験','試験用の枠','11/28'],['001 01 0123400005','二輪車 向け','解約','—','10/15'],['001 01 0123400006','乗用車 B（長めの区分名）','開通','データ通信','12/03']],
    mono:false,k:seg(u,.5,4)*6,hl:[[2,2,GOLD],[3,-1,TEAL]],strike:[4],sk:seg(u,4.6,5.4),rowH:48,size:19,col:GOLD,
    cols_:0});
  K.table(110,490,{cols:[{label:'項目',w:200},{label:'値（等幅）',w:330,mono:true},{label:'メモ',w:300}],rows:[['加入者の番号','001010123456789','15 けた'],['端末の識別','352099001761481','機器の番号'],['台帳の更新','2026-12-11 09:30:15','最新']],k:seg(u,5,7)*3,rowH:42,col:TEAL,size:18});
},'cool');
cap(.5,7.5,'台帳は、行が順に増えます。強調の枠と、取り消し線も使えます。');

// 3. K.digits ---------------------------------------------------------
scene(8,'K.digits（番号の解剖）',TAG,(u,d,t)=>{
  _bg(t);
  txt('15 けたの番号を、3 つに分ける',640,70,28,INK,{w:800,a:seg(u,0,.6)});
  K.digits(640,210,'001010123456789',[{n:3,label:'国',sub:'どの国の網か',col:GOLD},{n:2,label:'事業者',sub:'どの会社か',col:TEAL},{n:10,label:'加入者の番号',sub:'その会社の中の通し番号',col:BLUE}],{k:seg(u,.8,5)*3});
  txt('端末の識別の番号（一部を伏せる）',640,400,22,INK,{w:700,a:seg(u,4,4.6)});
  K.digits(640,490,'35209900176148',[{n:2,label:'報告',sub:'ごと',col:GOLD},{n:6,label:'型の番号',sub:'どの機種か',col:GREEN},{n:6,label:'製造番号',sub:'個体を決める番号',col:RED}],{cell:40,k:seg(u,4.2,7.5)*3,mask:[8,9,10,11,12,13],a:seg(u,4,4.6)});
},'cool');
cap(.5,7.5,'番号は、意味のある部分に区切ってできています。');

// 3b. K.digits（強調・落とす・19 けた）/ K.table（行全体の強調）/ 返り値の使い方
scene(9,'K.digits（mark・drop・19 けた）/ K.table（返り値の使い方）',TAG,(u,d,t)=>{
  _bg(t);
  txt('国内の書き方では、先頭に 0 がつく（説明用の例）',640,54,22,INK,{w:800,a:seg(u,0,.6)});
  K.digits(640,130,'0901234567',[{n:1,label:'先頭の 0',sub:'国内だけの印',col:RED},{n:9,label:'ここから先は、国際の形でも同じ',col:BLUE}],{cell:48,k:seg(u,.6,1.8)*2,drop:[0],dropK:seg(u,2.6,4),mark:[1]});
  txt('19 けたの番号（cell=46）',640,262,20,INK,{w:700,a:seg(u,4,4.6)});
  K.digits(640,330,'8981100000000000001',[{n:2,label:'業種',col:GOLD},{n:2,label:'国',col:TEAL},{n:2,label:'事業者',col:GREEN},{n:12,label:'個別の番号',col:BLUE},{n:1,label:'検査',col:RED}],{cell:46,k:seg(u,4,7)*5,mark:[18],markCol:GOLD,a:seg(u,4,4.6)});
  const T=K.table(150,470,{cols:[{label:'項目',w:260},{label:'状態',w:200,al:'c'},{label:'更新',w:200,al:'r'}],rows:[['回線 A','開通','12/01'],['回線 B','休止','11/20'],['回線 C','開通','12/03']],k:seg(u,1,3)*3,hl:[[1,-1,GOLD]],rowH:44,col:TEAL});
  const ry=T.rowY(1);pill('← 返り値の rowY(1) に札を足した',T.colX(2)+T.colW(2)+160,ry,GOLD,{size:17,a:seg(u,5,5.6)});
},'cool');
cap(.5,8.5,'番号の一部を強調したり、落としたりできます。');

// 4. K.stack / K.encap ------------------------------------------------
scene(8,'K.stack（積み木）/ K.encap（包む）',TAG,(u,d,t)=>{
  _bg(t);
  const L=[{label:'物理の層',sub:'電波・ケーブル',col:BLUE},{label:'リンクの層',sub:'隣の機器へ',col:TEAL},{label:'ネットワークの層',sub:'宛先を決める',col:GREEN},{label:'輸送の層',sub:'確実に届ける',col:GOLD},{label:'アプリケーションの層',sub:'メッセージの中身',col:RED}];
  const k=seg(u,.4,3.5)*5,hl=u>4?2:null;
  txt('端末側',250,92,22,INK,{w:800,a:seg(u,0,.6)});txt('サーバー側',790,92,22,INK,{w:800,a:seg(u,0,.6)});
  const ys=K.stack(250,290,360,L,{k,hl});
  const ys2=K.stack(790,290,360,L,{k,hl});
  if(u>4)line(430,ys[2],610,ys2[2],GREEN,3,{a:seg(u,4,4.8),glow:GREEN,dash:[8,6]});
  const parts=[{label:'データ',col:GOLD},{label:'輸送の見出し',col:TEAL},{label:'宛先の見出し',col:GREEN},{label:['枠の','見出し'],col:BLUE},{label:'誤り検査',col:RED}];
  txt('包んで送る（カプセル化）',640,500,22,INK,{w:800,a:seg(u,0,.6)});
  K.encap(640,590,parts,seg(u,3.5,7.2)*4);
},'cool');
cap(.5,7.5,'層を積み、データは見出しで包まれていきます。');

// 5. K.states ---------------------------------------------------------
const _st=K.states({nodes:[{id:'s',label:'在庫',sub:'工場の棚',x:130,y:360,col:BLUE,w:130},{id:'t',label:'試験',sub:'つながるか確認',x:390,y:360,col:TEAL,w:130},{id:'a',label:'開通',sub:'使える',x:650,y:360,col:GREEN,w:130},{id:'p',label:'休止',sub:'いったん止める',x:910,y:360,col:GOLD,w:130},{id:'c',label:'解約',sub:'もう使わない',x:1160,y:360,col:RED,w:130},{id:'e',label:'再試験（やり直し）',x:390,y:180,col:BLUE,w:250}],
 edges:[{from:'s',to:'t',label:'出荷'},{from:'t',to:'a',label:'合格'},{from:'a',to:'p',label:'一時停止'},{from:'p',to:'a',label:'再開'},{from:'p',to:'c',label:'解約'},{from:'t',to:'e',label:'不合格'},{from:'e',to:'t',label:'やり直し'},{from:'a',to:'a',label:'更新'}]});
scene(9,'K.states（状態の図）',TAG,(u,d,t)=>{
  _bg(t);
  txt('回線の一生（説明用の例）',640,64,26,INK,{w:800,a:seg(u,0,.6)});
  const stages=[['s','t'],['t','a'],['a','p'],['p','a'],['a','p'],['p','c']];
  const T0=1.2,D=1.1;let cur='s',from=null,to=null,k=0;
  const i=Math.floor((u-T0)/D);
  if(u<T0){cur='s'}
  else if(i<stages.length){const ph=(u-T0)/D-i;if(ph<.6){from=stages[i][0];to=stages[i][1];k=ease(ph/.6);cur=from}else{cur=stages[i][1]}}
  else cur='c';
  _st.draw(u,1,{cur,from,to,k,show:seg(u,0,1.2)*8,t,done:i>=1?['s']:[]});
  txt('光っているのが、いまの状態。玉が矢印の上を動きます。',640,640,19,DIM,{a:seg(u,1,1.8)});
},'cool');
cap(.5,8.5,'在庫から解約まで、状態が移り変わります。');

// 6. K.timeline / K.steps ---------------------------------------------
scene(9,'K.timeline（年表）/ K.steps（工程の鎖）',TAG,(u,d,t)=>{
  _bg(t);
  K.timeline(640,180,1100,[{pos:.04,label:'構想',sub:'2000 年代',col:BLUE},{pos:.2,label:'初の試験',sub:'小さな網',col:TEAL},{pos:.42,label:'標準の策定',sub:'みんなで決める',col:GREEN},{pos:.5,label:'量産の開始',col:GOLD},{pos:.74,label:'世界で相互接続',sub:'国をまたぐ',col:GOLD},{pos:.96,label:'いま',sub:'説明用の例',col:RED}],seg(u,.5,4.5));
  const items=[{label:'申し込み',sub:'受付'},{label:'本人確認',sub:'書類'},{label:'SIM の準備',sub:'工場'},{label:'基地局の登録',sub:'設定'},{label:'試験の通信',sub:'確認'},{label:'料金の開始',sub:'請求'},{label:'開通の通知',sub:'連絡'}];
  K.steps(640,430,1160,items,seg(u,3,8)*7,{t});
  K.steps(640,580,520,[{label:'送る'},{label:'受ける'},{label:'返す'}],seg(u,3,8)*3,{t});
  txt('7 つの工程',100,355,16,DIM,{al:'left',a:seg(u,3,3.6)});
},'cool');
cap(.5,8.5,'年表は光が進み、工程は済んだものにチェックが入ります。');

// 7. K.console / K.checklist ------------------------------------------
scene(9,'K.console（端末の窓）/ K.checklist（点検の表）',TAG,(u,d,t)=>{
  _bg(t);
  const lines=['$ at-shell open /dev/ttyModem0','接続しました（通信モジュール）','> AT+CPIN?','+CPIN: READY','> AT+CREG?','+CREG: 0,1','$ send-sms --to=gateway "初回の登録を実行"','OK','> AT+CSQ','+CSQ: 21,99（電波は十分）'];
  K.console(50,100,640,300,lines,seg(u,.5,7.5)*lines.length,{title:'modem-console — 通信モジュールの確認',hl:u>6.5?7:null,hlc:GREEN,t});
  K.console(50,430,640,200,['$ show-state --line 4','state: 開通   updated: 2026-12-11','$ ota-update --check','新しい設定はありません（最新）'],seg(u,5,8.5)*4,{title:'ota — 設定の更新',col:GOLD,t});
  K.checklist(740,128,500,['SIM が認識されている','基地局に登録できた',{label:'電波の強さが十分',sub:'21 / 31'},{label:'通知の送り先が設定されている',sub:'未設定',ng:true},'契約の状態が「開通」','緊急通報の試験（長い名前の点検項目の例）'],seg(u,1.5,8)*6,{rowH:52});
  txt('起動後の点検',990,100,22,INK,{w:800,a:seg(u,0,.6)});
},'cool');
cap(.5,8.5,'命令と返事が 1 行ずつ出ます。右は点検の表です。');

// 8. K.tree / K.matrix ------------------------------------------------
const _tr=K.tree({nodes:[{id:'q1',kind:'q',label:'つながらない',sub:'まず何から？',x:300,y:130,col:GOLD,w:220},{id:'q2',kind:'q',label:'電波は届いている？',x:140,y:270,w:230},{id:'q3',kind:'q',label:'登録はできている？',x:460,y:270,w:230},{id:'a1',kind:'a',label:['アンテナと','設置を見る'],x:80,y:430,col:TEAL,w:150},{id:'a2',kind:'a',label:'SIM を見る',x:260,y:430,col:TEAL,w:150},{id:'a3',kind:'a',label:'台帳の契約を見る',x:430,y:430,col:GREEN,w:180},{id:'a4',kind:'a',label:'課金・料金の状態',x:620,y:430,col:BLUE,w:170}],
 edges:[{from:'q1',to:'q2',label:'電波の話'},{from:'q1',to:'q3',label:'登録の話'},{from:'q2',to:'a1',label:'いいえ'},{from:'q2',to:'a2',label:'はい'},{from:'q3',to:'a3',label:'いいえ'},{from:'q3',to:'a4',label:'はい'}]});
scene(9,'K.tree（切り分けの木）/ K.matrix（分担の表）',TAG,(u,d,t)=>{
  _bg(t);
  _tr.draw(u,1,{path:['q1','q3','a3'],k:seg(u,1,4.5)*2});
  K.matrix(720,100,{rows:['端末の設定','基地局の運用','登録の判定','契約の台帳','料金の計算'],cols:['車載機','通信事業者','自動車会社',['運用の','委託先']],cells:[[1,0,2,0],[0,1,0,2],[0,1,0,0],[0,1,2,0],[2,1,0,2]],k:seg(u,2,6.5)*5,colW:88,labW:160,rowH:50});
  txt('だれが・なにを',980,660,17,DIM,{a:seg(u,2,3)});
},'cool');
cap(.5,8.5,'左は原因の切り分け、右は分担の表です。');

// 9. K.bars / K.gauge / K.split ---------------------------------------
scene(8,'K.bars / K.gauge / K.split',TAG,(u,d,t)=>{
  _bg(t);
  const r=K.split(1,{lt:'いまの方式',rt:'新しい方式',lc:TEAL,rc:GOLD,vs:'VS'});
  K.bars(r[0][0]+10,r[0][1]+10,r[0][2]-20,r[0][3]-40,[{label:'登録の時間',v:.8,val:'長い',col:TEAL},{label:'手作業',v:.9,val:'多い',col:RED},{label:'費用',v:.6,val:'中',col:GOLD}],seg(u,.8,3.5),{demo:true});
  K.gauge(r[1][0]+r[1][2]/2,r[1][1]+r[1][3]*.55,r[1][2]*.34,.28+.5*seg(u,1,4)*0+.5*ease(seg(u,1,5)),'電波の強さ',{val:u>3?'強い':'測定中'});
},'cool');
cap(.5,7.5,'左右の見くらべ、棒グラフ、計器です。');

// 9b. 縦の steps / gauge の色 / 5 本の bars / 1 行の qa 以外の細かい姿
scene(8,'K.steps（縦）/ K.gauge（3 色）/ K.bars（5 本）',TAG,(u,d,t)=>{
  _bg(t);
  txt('縦の工程',210,52,22,INK,{w:800,a:seg(u,0,.6)});
  K.steps(210,370,500,[{label:'ケーブルを外す',sub:'安全'},{label:'SIM を取り出す',sub:'手順 2'},{label:'新しい SIM を入れる',sub:'向きに注意'},{label:'ケーブルを戻す'},{label:'通信の試験',sub:'確認'}],seg(u,.8,6.5)*5,{vert:true,bw:360,t});
  txt('3 つの計器（色は値で変わる）',830,70,22,INK,{w:800,a:seg(u,0,.6)});
  const gv=[.18,.55,.92];gv.forEach((v,i)=>K.gauge(520+i*230+75,260,92,v*ease(seg(u,1,3)),['良好','注意','警告'][i],{val:['低','中','高'][i]}));
  K.bars(470,360,700,280,[{label:'東',v:.4,val:'少',col:TEAL},{label:'西',v:.65,val:'中',col:BLUE},{label:'南',v:.9,val:'多',col:GOLD},{label:'北',v:.3,val:'少',col:GREEN},{label:'長めの地域名',v:.55,val:'中',col:RED}],seg(u,2,5.5),{demo:true});
},'cool');
cap(.5,7.5,'縦の工程、色が変わる計器、5 本の棒グラフです。');

// 10. K.qa ------------------------------------------------------------
scene(5,'K.qa（問いの場面）',TAG,(u,d,t)=>{
  _bg(t);
  K.qa(u,['車の通信は、どうして','海をこえても切れないのか'],{sub:'登録の係と、台帳のつなぎ方を見てみよう'});
},'cool');
cap(.5,4.5,'問いの場面です。');

// 11. K.recap ---------------------------------------------------------
scene(9,'K.recap（まとめ）',TAG,(u,d,t)=>{
  _bg(t);
  K.recap(u,['端末は、まず基地局に接続を要求する','登録の係が、台帳で契約を確かめる','許可が出ると、鍵が作られて通信が始まる','状態は「在庫→試験→開通」と移り変わる'],{});
},'cool');
cap(.5,8.5,'まとめの場面です。');
scene(14,'',TAG,(u,d,t)=>endcard(u,t,'おわり','kit B'));
