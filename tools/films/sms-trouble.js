// SMS障害を追う — 受付から、クルマのアプリまで（路線10 調べる力）
// 筋：「クルマに指令の SMS を送ったのに、クルマが動かない」という 1 件を、区間ごとに追い、各区間の「ここまで届いた」証拠を、道の上の旗で示す。
const stC='#9FB3D9';
const TAG=['SMS TROUBLE',stC];
// ---- 台本内の小さな部品（st 接頭辞）----
function stNote(s,a=1){txt(s||'架空の 1 件の例',1244,702,14,DIM,{al:'right',w:700,a})}
function stHead(s,sub,a=1){txt(s,56,46,28,INK,{al:'left',w:900,a});if(sub)txt(sub,56,78,16,DIM,{al:'left',w:700,a})}
// 旗：px=旗ざおの根もと x、by=根もとの y。k 0→1 で立つ。miss=true は「旗がまだ無い」印
function stFlag(px,by,col,k,l1,l2,o={}){
  const H=o.h||130,kk=Math.max(0,Math.min(1,k));if(kk<=0)return;
  const top=by-H*Math.min(1,kk*1.5),fa=seg(kk,.55,.9);
  if(o.miss){line(px,by,px,by-H,DIM,3,{dash:[6,6],a:kk});circ(px,by,5,DIM,{a:kk});
    rr(px,by-H,44,32,6,{stroke:DIM,lw:2,dash:[5,5],a:kk});txt('?',px+22,by-H+17,20,DIM,{w:900,a:kk})}
  else{line(px,by,px,top,col,4,{a:kk,glow:col});circ(px,by,6,col,{a:kk});
    x.save();x.globalAlpha*=fa;x.shadowColor=col;x.shadowBlur=12;x.fillStyle=col;x.beginPath();x.moveTo(px,top);x.lineTo(px+46,top+16);x.lineTo(px,top+32);x.closePath();x.fill();x.restore()}
  const c=o.miss?DIM:INK;
  txt(l1,px,by+26,o.size||17,c,{w:700,a:kk});if(l2)txt(l2,px,by+50,16,o.miss?DIM:col,{w:700,a:kk});
}

// 1. 題 ----------------------------------------------------------------
scene(7,'',TAG,(u,d,t)=>{
  K.bg('grid',t);
  const a=seg(u,.4,1.4);
  title('SMS障害を追う','受付から、クルマのアプリまで',a,{y:220,size:68,k:'「動かない」の 1 件から',kc:stC});
  K.server(380,500,{s:1.2,a:seg(u,1,1.8),t});
  K.link([[450,500],[810,500]],GOLD,{k:seg(u,1.6,2.8),arrow:1,dots:4,t});
  K.mail(630,430,{s:.8,a:seg(u,2,2.6)});
  K.rings(900,500,t,RED,{max:80,a:seg(u,3,3.6)*.8,clip:[850,450,100,100]});
  K.tcu(900,500,{s:1.3,a:seg(u,1.4,2.2),col:BLUE});
  K.warn(990,455,{s:.7,a:seg(u,3.4,4)});
},'cool');
cap(.5,6.5,'クルマに指令の SMS を送った。でも、クルマは動かない。');ev(.6,'ding');ev(3.4,'alarm');

// 2. つかみ：送ったのに、起きない -------------------------------------
scene(13,'Delivered なのに、動かない',TAG,(u,d,t)=>{
  K.bg('night',t);
  K.server(220,230,{s:1.2,label:'送る側',a:seg(u,.5,1.1),t});
  K.link([[300,230],[880,230]],GOLD,{k:seg(u,1.2,2.6),arrow:1,a:seg(u,1.2,1.8)});
  K.flowDots([[300,230],[880,230]],t,GOLD,{a:seg(u,2.6,3.2),n:5});
  K.tcu(960,230,{s:1.2,label:'クルマの通信機',a:seg(u,.8,1.4)});
  car(960,520,{a:seg(u,.8,1.4)});
  pill('API：成功',220,360,GREEN,{size:22,a:seg(u,3,3.6)});
  pill('Delivered',220,420,GREEN,{size:22,a:seg(u,3.6,4.2)});
  txt('Z  z  z',1090,430,34,DIM,{w:900,a:seg(u,4.6,5.2)*(.6+.4*Math.sin(t*3))});
  pill('クルマは、動かない',960,355,RED,{size:22,a:seg(u,4.8,5.4)});
  K.burst(960,355,seg(u,4.8,5.5),RED);
  ['送れない','届かない','届いたが動かない'].forEach((s,i)=>pill(s,[290,640,990][i],625,[TEAL,GOLD,RED][i],{size:22,a:seg(u,8+i*.8,8.7+i*.8)}));
  txt('担当も、調べる証拠も、ちがう',640,580,20,INK,{w:700,a:seg(u,8,8.7)});
  stNote();
},'tense');
cap(.5,6.2,'送った側の API は成功。PF の状態も、Delivered。');
cap(6.6,13,'なのに、クルマは動かない。さて、どこまで届いたのか。');
ev(2.6,'whoosh');ev(3.2,'ok');ev(3.8,'ok');ev(5,'no');ev(8,'tick');

// 3. 最初に固定する 6 つ ---------------------------------------------
scene(13,'調べる前に、6 つを固定する',TAG,(u,d,t)=>{
  K.bg('desk',t,{dim:.3});
  stHead('調べる前に、6 つの情報を固定する','同じ物差しで、あとから証拠をつなぐ');
  K.checklist(56,120,640,['UTC の送信時刻','対象の ICCID と、いまの MSISDN','送信 API と、アカウント','HTTP 応答と、要求 ID','メッセージ ID','端末の在圏網と、RAT'],seg(u,1,7)*6,{rowH:58,col:stC});
  K.doc(960,220,{s:1.5,lines:6,label:'証拠の控え',a:seg(u,.8,1.4)});
  pill('再送か、新しい要求かを区別する',960,400,GOLD,{size:19,a:seg(u,7.4,8.1)});
  pill('機微な本文と認証情報は、伏せる',960,455,RED,{size:19,a:seg(u,8.4,9.1)});
  pill('回線の交換直後は、番号の対応のずれも見る',640,640,GOLD,{size:19,a:seg(u,10,10.8)});
  stNote();
},'cool');
cap(.5,6.2,'まず、6 つの情報を固定する。時刻、回線、API、応答、ID、在圏網。');
cap(6.6,12.6,'再送か、新しい要求かも区別する。機微な本文は伏せる。');
for(let i=0;i<6;i++)ev(1.4+i*.95,'tick');ev(7.6,'blip');

// 4. 道の上に、旗を立てる -----------------------------------------------
const stNames=['利用企業','API','PF','SMSC','網','モデム','ホスト','実行'];
const stX=stNames.map((_,i)=>100+i*154);
const stFL=[null,['HTTP 応答','要求 ID'],['PF の','ジョブ状態'],['投入結果と','メッセージ ID'],['配達結果','Delivered'],['受信の','記録'],['アプリの','記録'],['結果 ACK','コマンド ID']];
const stCol=[GOLD,BLUE,TEAL,GOLD,GREEN,BLUE,RED,GREEN];
scene(15,'道の上に、旗を立てる',TAG,(u,d,t)=>{
  K.bg('grid',t);
  txt('区間ごとに、「ここまで届いた」の旗を立てる',640,60,28,INK,{w:900,a:seg(u,0,.7)});
  K.link([[stX[0],230],[stX[7],230]],stC,{k:seg(u,.5,2.4),arrow:1,lw:4,a:.8});
  stNames.forEach((n,i)=>K.node(stX[i],230,128,60,n,{col:stCol[i],a:seg(u,.5+i*.2,1.1+i*.2)}));
  for(let i=1;i<=5;i++)stFlag(stX[i],470,stCol[i],seg(u,2.8+(i-1)*1.2,3.8+(i-1)*1.2),stFL[i][0],stFL[i][1]);
  stFlag(stX[6],470,DIM,seg(u,9.2,10),'アプリの','記録',{miss:1});
  stFlag(stX[7],470,DIM,seg(u,9.4,10.2),'結果 ACK','',{miss:1});
  if(u>10.4){const q=seg(u,10.4,11.2);K.spot(stX[6],230,110,.45*q);K.node(stX[6],230,128,60,'ホスト',{col:RED,hit:seg(u,11,11.8)});}
  pill('最後に旗が立った所の、次の区間を調べる',640,650,GOLD,{size:20,a:seg(u,11.4,12.2)});
  stNote();
},'cool');
cap(.5,6.4,'道の途中に、旗を立てていく。旗は、ここまで届いた証拠。');
cap(6.8,11.6,'今回は、モデムの旗まで立った。ホストの旗が、ない。');
cap(11.8,14.8,'次に調べるのは、その区間だ。');
for(let i=0;i<5;i++)ev(3.2+i*1.2,'tick');ev(9.4,'no');ev(11.2,'blip');

// 5. API の入口 ---------------------------------------------------------
const stS1=K.seq({x0:40,x1:640,y0:110,y1:640,num:true,actors:[
  {id:'u',label:'利用企業',sub:'送る側',col:GOLD,icon:'server'},
  {id:'a',label:'API',sub:'受付',col:BLUE,icon:'cloud'}],
 msgs:[
  {t:1.2,from:'u',to:'a',label:'送信要求'},
  {t:2.6,from:'a',to:'u',label:'応答',dash:true,note:'HTTP 応答と要求 ID'},
  {t:5.4,from:'u',to:'a',label:'次の送信要求',fail:true,note:'応答なし'},
  {t:7,from:'u',to:'u',label:'Retry-After に従う',note:'指令の ID で重複を防ぐ'}]});
scene(14,'API の入口',TAG,(u,d,t)=>{
  K.bg('paper',t);
  stHead('API の入口：応答を読む','まず、HTTP の応答があるか');
  stS1.draw(u,1,{});
  rr(690,120,540,420,16,{fill:'rgba(8,16,30,.9)',stroke:stC,lw:2.5,a:seg(u,2.6,3.2)});
  stFlag(760,230,BLUE,seg(u,3.2,4.2),'API 受付','',{h:110,size:18});
  txt('送信要求が、処理に入った段階',990,170,20,INK,{w:700,a:seg(u,4,4.7)});
  txt('無線の配達までは、示さない',990,210,20,GOLD,{w:700,a:seg(u,4.8,5.5)});
  line(720,300,1200,300,DIM,1.5,{a:seg(u,6,6.6)});
  txt('時間切れは、未受付の証明ではない',975,345,20,RED,{w:700,a:seg(u,6,6.7)});
  txt('再送が二重の操作にならないよう、',975,395,19,INK,{w:700,a:seg(u,8,8.7)});
  txt('車両側の指令 ID で重複を排除する',975,425,19,INK,{w:700,a:seg(u,8,8.7)});
  pill('応答があるかを、まず確かめる',975,490,GOLD,{size:19,a:seg(u,10,10.8)});
  stNote();
},'cool');
cap(.5,5.8,'最初の旗は、API の応答。HTTP の応答と、要求 ID だ。');
cap(6.2,11.6,'時間切れは、未受付とは限らない。再送は、指令の ID で重複を防ぐ。');
ev(1.4,'blip');ev(2.8,'ok');ev(3.6,'ping');ev(5.6,'no');ev(7.2,'tick');

// 6. PF から SMSC へ ----------------------------------------------------
scene(13,'PF と SMSC の受付',TAG,(u,d,t)=>{
  K.bg('room',t,{dim:.25});
  stHead('PF と SMSC：受付のあとを追う','要求 ID から、メッセージ ID へ');
  const X=[200,520,840],P=[[260,160],[460,160]],Q=[[580,160],[780,160]];
  K.node(X[0],160,170,64,'API',{icon:'cloud',col:BLUE,a:seg(u,.6,1.2)});
  K.node(X[1],160,170,64,'PF',{icon:'gear',col:TEAL,sub:'回線管理',a:seg(u,.8,1.4)});
  K.node(X[2],160,170,64,'SMSC',{icon:'server',col:GOLD,sub:'配送設備',a:seg(u,1,1.6)});
  K.link([[285,160],[435,160]],BLUE,{k:seg(u,1.6,2.4),arrow:1});
  K.link([[605,160],[755,160]],TEAL,{k:seg(u,2.4,3.2),arrow:1});
  K.flowDots([[605,160],[755,160]],t,TEAL,{a:seg(u,3.2,3.8),n:3});
  K.console(56,260,700,330,['受付 ID：あり','PF のジョブ状態：Delivered','SMSC への投入結果：成功','メッセージ ID：追跡できる'],seg(u,3.5,8.5)*4,{title:'PF の記録（架空の 1 件の例）',col:stC,t,hl:u>8.8?3:null,hlc:GREEN,size:18});
  stFlag(810,500,GOLD,seg(u,8.4,9.4),'SMSC 受付','',{h:130,size:18});
  txt('配送設備が引き受けた段階',880,420,19,INK,{al:'left',w:700,a:seg(u,9.2,9.9)});
  txt('端末への配達までは、示さない',880,455,19,GOLD,{al:'left',w:700,a:seg(u,9.6,10.3)});
  pill('ここで失敗なら、PF と通信事業者の担当',640,650,GOLD,{size:19,a:seg(u,10.8,11.6)});
  stNote();
},'cool');
cap(.5,6.2,'次の旗は、PF のジョブ状態と、SMSC への投入結果。');
cap(6.6,12.4,'投入結果と、追跡できるメッセージ ID。これが SMSC の旗だ。');
ev(1.6,'whoosh');ev(3,'whoosh');for(let i=0;i<4;i++)ev(4+i*1.1,'tick');ev(9,'ok');

// 7. 網の道：Pending と Delivered ----------------------------------------
const stST=K.states({nodes:[
  {id:'a',label:'SMSC 受付',x:130,y:250,col:GOLD,w:150},
  {id:'d',label:'Delivered',sub:'配送先へ到達',x:640,y:250,col:GREEN,w:160},
  {id:'p',label:'Pending',sub:'まだ待っている',x:385,y:450,col:RED,w:170}],
 edges:[{from:'a',to:'p',label:'待つ'},{from:'p',to:'d',label:'届く'},{from:'a',to:'d',label:'届く'}]});
scene(14,'網の道：Pending と Delivered',TAG,(u,d,t)=>{
  K.bg('grid',t);
  stHead('網の道：Pending か、Delivered か','端末へ届くまでの、状態を見る');
  stST.draw(u,1,{cur:u<4?'a':'d',from:'a',to:'d',k:ease(seg(u,4,5.5)),show:seg(u,.6,2.6)*3,t});
  stFlag(700,440,GREEN,seg(u,5.6,6.6),'網の旗','',{h:90,size:18});
  K.checklist(800,130,430,['有効期限','最後の登録','PSM / eDRX','圏外','SMS の経路','再試行の時刻'],seg(u,6.8,10)*6,{rowH:52,col:RED});
  txt('Pending が続くとき、見るもの',1015,112,19,RED,{w:700,a:seg(u,6.6,7.2)});
  pill('Delivered：定義された配送先への到達',385,620,GREEN,{size:19,a:seg(u,5.8,6.6)});
  pill('今回は Delivered。Pending なら、調べる先が変わる',640,670,GOLD,{size:18,a:seg(u,10.6,11.4)});
  stNote();
},'cool');
cap(.5,6,'網の旗は、配達の結果。Delivered は、配送先への到達だ。');
cap(6.4,13.4,'Pending が続くなら、有効期限、登録、PSM と eDRX、圏外を見る。');
ev(2.8,'tick');ev(5.5,'ok');for(let i=0;i<6;i++)ev(7+i*.55,'tick');

// 8. 分岐：Delivered なのに、モデムに受信がない ---------------------------
const stCH=['VIN','TCU','EID','ICCID','IMSI','MSISDN'].map((s,i)=>({label:s,col:[GOLD,BLUE,TEAL,GREEN,GOLD,BLUE][i]}));
scene(14,'もし、モデムに記録がなかったら',TAG,(u,d,t)=>{
  K.bg('paper',t);
  stHead('もし、モデムに受信の記録がなかったら','Delivered の相手は、いまの車か');
  const z=seg(u,8.4,10);
  K.camTo(z,[640,360,1],[640,340,1.06],()=>{
    txt('交換前の対応',90,142,19,DIM,{al:'left',w:700,a:seg(u,.8,1.4)});
    K.steps(640,230,1100,stCH,seg(u,1,3.4)*6,{t,});
    txt('交換後の対応',90,372,19,GOLD,{al:'left',w:700,a:seg(u,3.8,4.4)});
    K.steps(640,450,1100,stCH,seg(u,4.2,6.6)*6,{t});
    rr(70,172,1140,138,14,{stroke:RED,lw:2.5,dash:[8,6],a:seg(u,7,7.6)});
    txt('古い対応は、無効にする',640,330,19,RED,{w:700,a:seg(u,7,7.7)});
  });
  pill('有効期間つきの対応表で、照らす',640,600,GOLD,{size:20,a:seg(u,8.2,9)});
  pill('別の端末への配達でないと分かるまで、アプリの故障と断定しない',640,650,GOLD,{size:18,a:seg(u,10.6,11.6)});
  stNote('架空の 1 件の例（もしもの場合）');
},'cool');
cap(.5,6.2,'もし、Delivered なのにモデムに記録がなかったら。');
cap(6.6,13.2,'交換のあと、別の車へ届いた可能性を、対応表で確かめる。');
ev(1.4,'tick');ev(3,'tick');ev(4.4,'whoosh');ev(7.2,'no');

// 9. モデム → ホスト ----------------------------------------------------
const stS2=K.seq({x0:40,x1:640,y0:110,y1:640,num:true,actors:[
  {id:'m',label:'モデム',sub:'受信側',col:BLUE,icon:'tcu'},
  {id:'h',label:'ホスト',sub:'アプリ側',col:RED,icon:'server'}],
 msgs:[
  {t:1.2,from:'m',to:'m',label:'受信を記録',note:'モデムの記録は、ある'},
  {t:3,from:'m',to:'h',label:'受信の通知',fail:true,note:'ホストの記録がない'}]});
scene(14,'モデムから、ホストへ',TAG,(u,d,t)=>{
  K.bg('night',t,{dim:.3});
  stHead('モデムから、ホストへ','受信の記録はある。アプリの記録がない');
  stS2.draw(u,1,{});
  K.checklist(700,120,530,['通知の設定','保存の領域','ホストとの接続口','通知設定の保持（再起動後も）','受信の解析','起こす仕組み'],seg(u,5,9.5)*6,{rowH:52,col:RED});
  txt('ここを順に確かめる',965,102,19,RED,{w:700,a:seg(u,4.6,5.2)});
  {const q=seg(u,8,9),y=stS2.my(1);rr(stS2.ax('m')-40,y-40,stS2.ax('h')-stS2.ax('m')+90,84,14,{stroke:RED,lw:3,glow:RED,a:q});pill('ここが境目',(stS2.ax('m')+stS2.ax('h'))/2,y+68,RED,{size:18,a:q});}
  pill('次の担当は、通信ユニット側',640,620,GOLD,{size:20,a:seg(u,10.2,11)});
  stNote();
},'tense');
cap(.5,6.2,'モデムには、受信の記録がある。ホストには、ない。');
cap(6.6,13.2,'この境目が、今回の調べる所。担当は、通信ユニット側だ。');
ev(1.4,'blip');ev(3.6,'no');for(let i=0;i<6;i++)ev(5.2+i*.7,'tick');

// 10. AT で現状を採る ---------------------------------------------------
scene(14,'モデムに、問い合わせる',TAG,(u,d,t)=>{
  K.bg('room',t,{dim:.3});
  stHead('モデムに、現状を問い合わせる','読み取りで、いまの設定を採る');
  K.console(56,120,660,380,['> AT+CPMS?','  保存の領域を見る','> AT+CNMI?','  受信通知の設定を見る','> AT+CMGF?','  テキストか PDU かを見る','> AT+CSCA?','  SMSC 関連の設定を見る'],seg(u,.8,9)*8,{title:'モデム（架空の 1 件の例）',col:stC,t,size:19,hl:u>9.2?[1,3]:null,hlc:GOLD});
  K.tcu(990,210,{s:1.4,label:'モデム',a:seg(u,.5,1.1),t});
  pill('機種により、対応や意味が違う',990,340,GOLD,{size:18,a:seg(u,5,5.7)});
  pill('現状を採って、量産設定は上書きしない',990,400,RED,{size:18,a:seg(u,6.2,6.9)});
  pill('SMSC 番号の書きかえで、網の道は直らない',990,460,RED,{size:18,a:seg(u,7.6,8.3)});
  pill('直したら、圏外復帰・再起動・連結 SMS でも確かめる',640,630,GREEN,{size:19,a:seg(u,10.4,11.2)});
  stNote();
},'cool');
cap(.5,6.2,'問い合わせで、保存、通知、モード、SMSC まわりを採る。');
cap(6.6,13.4,'上書きはしない。直したら、再起動のあとでも確かめる。');
for(let i=0;i<4;i++)ev(1.2+i*2,'tick');ev(9.4,'ok');

// 11. アプリの検査と ACK --------------------------------------------------
const stS3=K.seq({x0:40,x1:660,y0:110,y1:640,num:true,actors:[
  {id:'m',label:'モデム',col:BLUE,icon:'tcu'},
  {id:'a',label:'ホストアプリ',col:GREEN,icon:'gear'}],
 msgs:[
  {t:1.2,from:'m',to:'a',label:'受信の通知'},
  {t:2.6,from:'a',to:'a',label:'署名・形式を検査'},
  {t:4,from:'a',to:'a',label:'期限・重複を見る'},
  {t:5.4,from:'a',to:'a',label:'操作を実行'},
  {t:6.8,from:'a',to:'a',label:'結果 ACK を記録',note:'指令 ID と一致'}]});
scene(14,'Delivered の先',TAG,(u,d,t)=>{
  K.bg('grid',t);
  stHead('Delivered の先：実行は、別の確認','アプリの旗は、結果 ACK');
  stS3.draw(u,1,{});
  rr(720,130,510,300,16,{fill:'rgba(8,16,30,.9)',stroke:GREEN,lw:2.5,a:seg(u,6.8,7.4)});
  stFlag(790,260,GREEN,seg(u,7.2,8.2),'結果 ACK','',{h:110,size:18});
  txt('指令 ID と、結果 ACK が一致',990,180,19,INK,{w:700,a:seg(u,8,8.7)});
  txt('これが、実行の証拠',990,220,19,GREEN,{w:700,a:seg(u,8.6,9.3)});
  K.stamp('Delivered ≠ 実行',975,370,RED,seg(u,9.6,10.2),{size:28});
  pill('網の配達結果は、実行までは示さない',640,620,GOLD,{size:20,a:seg(u,11,11.8)});
  stNote();
},'cool');
cap(.5,6.2,'ホストが受け取ったあとも、検査と実行がある。');
cap(6.6,13.4,'実行の証拠は、結果 ACK。Delivered とは、別の旗だ。');
ev(1.4,'blip');for(let i=0;i<3;i++)ev(2.8+i*1.4,'tick');ev(7.2,'ok');ev(9.8,'big');

// 12. 落とし穴：翌日、古い操作が実行された ---------------------------------
scene(14,'落とし穴：翌日の、古い操作',TAG,(u,d,t)=>{
  K.bg('paper',t);
  txt('落とし穴：翌日、古い操作が実行された',640,56,28,RED,{w:900,a:seg(u,0,.7)});
  K.timeline(640,190,1000,[{pos:.05,label:'SMS を送る',sub:'受付',col:GOLD},{pos:.38,label:'届かない間',sub:'待っている',col:RED},{pos:.7,label:'翌日',sub:'端末に届く',col:BLUE},{pos:.97,label:'古い操作',sub:'実行される',col:RED}],seg(u,.8,5),{});
  K.clock(150,430,{s:1.1,label:'期限',h:10.5,a:seg(u,5.4,6)});
  K.checklist(330,350,560,[{label:'短い有効期限'},{label:'署名された発行時刻と、操作 ID'},{label:'期限切れと再送を、拒否する'},{label:'監査の記録を残す'}],seg(u,6,9.4)*4,{rowH:56,col:GREEN});
  K.shield(1070,430,{s:1.3,mark:'check',label:'受け取る側の守り',a:seg(u,6.4,7)});
  K.stamp('期限切れは、拒否',1070,560,GREEN,seg(u,9.8,10.4),{size:24});
  pill('SMSC の期限、端末の時刻、アプリの期限と重複判定',640,650,GOLD,{size:18,a:seg(u,10.8,11.6)});
  stNote();
},'tense');
cap(.5,6.4,'古い指令が、翌日に実行されてしまうことがある。');
cap(6.8,13.4,'短い期限、署名された発行時刻、操作 ID で、古い操作を拒否する。');
ev(1.2,'tick');ev(2.6,'tick');ev(4,'alarm');ev(6.6,'ok');ev(10,'big');

// 13. まとめ ------------------------------------------------------------
scene(9,'',TAG,(u,d,t)=>{
  K.bg('grid',t);
  K.recap(u,['API 受付は、処理に入った証拠','Delivered は、定義された配送先までの証拠','最後に旗が立った所の、次の区間を調べる','実行は、アプリの結果 ACK で確かめる'],{col:stC});
},'bright');
cap(.5,8.5,'旗を立てて、最後の旗の次を調べる。実行は、結果 ACK で。');

// 14. しめ --------------------------------------------------------------
scene(14,'',TAG,(u,d,t)=>endcard(u,t,'旗を立てて、道をたどる','SMS障害を追う'),'bright');
cap(.5,7.5,'どこまで届いたかは、旗が教えてくれる。');
cap(8,13.5,'次の 1 件も、この道で。');ev(.6,'ding');
