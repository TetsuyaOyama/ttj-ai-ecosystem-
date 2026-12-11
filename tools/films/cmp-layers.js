// 回線管理プラットフォーム — コアネットワークとの受け持ちの境目（路線7 eSIMと開通）
// 筋：1 台のクルマの回線を支える五つの層を下から 1 枚ずつ積み、③コアと④CMP の間に線を引き、2 つの困りごとを切り分ける。
const clC='#B79CF2';
const TAG=['CMP LAYERS',clC];
const clL=[
  {label:'① IoT機器',sub:'モジュール＋eUICC',col:BLUE},
  {label:'② RAN（無線）',sub:'電波の出入口',col:TEAL},
  {label:'③ コア',sub:'運ぶ・関所',col:GREEN},
  {label:'④ CMP',sub:'台帳・窓口',col:clC},
  {label:'⑤ サービスアプリ',sub:'客',col:GOLD}];
const clIc=['tcu','cell','server','db','cloud'];
const clPanel=[
  {t:'① IoT機器',c:BLUE,l:['モジュール＋eUICC','現場の最前線'],o:'観測点：ATコマンド応答・モジュールログ'},
  {t:'② RAN（無線）',c:TEAL,l:['電波の出入口','eNodeB / gNB'],o:'観測点：RRC・電波品質',w:'CMP からは基本的に見えない層'},
  {t:'③ コアネットワーク',c:GREEN,l:['認証し、セッションを張り','パケットを実際に運ぶ本体','リアルタイムの世界','HSS / MME / GW / IMS'],o:'観測点：コアの全ログ',w:'ここの障害は、即、通信断として現れる'},
  {t:'④ CMP（回線管理）',c:clC,l:['Connectivity Management Platform','回線の台帳と操作台','HSS や OCS への正規の操作窓口'],o:'観測点：操作履歴と API 応答',w:'落ちても既存の通信は流れ続けることが多い'},
  {t:'⑤ サービスアプリ層',c:GOLD,l:['IoT バックエンド','監視ダッシュボード・遠隔制御など','CMP の API を叩く「客」'],o:'観測点：アプリログ'}];
const CLX=360,CLW=320,CLH=64;
function clNote(s,a=1){txt(s||'図は説明用のイメージ',1244,702,14,DIM,{al:'right',w:700,a})}
function clHead(s,sub,a=1){txt(s,640,52,28,INK,{w:900,a});if(sub)txt(sub,640,86,17,DIM,{w:700,a})}
// 左のアイコンの列（層の高さにそろえる）
function clIcons(k,o={}){const ys=[502,431,360,289,218];ys.forEach((y,i)=>{const a=clamp(k-i)*(o.a??1);if(a>0)K[clIc[i]](118,y,{s:.62,col:clL[i].col,a,t:o.t,on:o.on&&o.on[i]!=null?o.on[i]:1})})}
function clStack(k,o={}){return K.stack(CLX,360,CLW,clL,Object.assign({k,h:CLH},o))}
function clCard(i,a){const P=clPanel[i],cx=610,cy=160,w=620,h=380;
  rr(cx,cy,w,h,16,{fill:'rgba(8,16,30,.9)',stroke:P.c,lw:2.5,glow:P.c,blur:10,a});
  txt(P.t,cx+30,cy+44,30,P.c,{al:'left',w:900,a});
  P.l.forEach((s,j)=>txt(s,cx+30,cy+100+j*38,21,INK,{al:'left',w:600,a}));
  pill(P.o,cx+w/2,cy+h-92-(P.w?0:20),P.c,{size:18,a});
  if(P.w)txt(P.w,cx+w/2,cy+h-36,19,RED,{w:800,a});
  line(522,[502,431,360,289,218][i],cx,[502,431,360,289,218][i],P.c,2.5,{dash:[6,5],a})}
function clPt(u,T){let k=0,cur=-1;T.forEach((s,i)=>{k+=seg(u,s,s+.8);if(u>=s)cur=i});return {k,cur}}

// 1. 題 ----------------------------------------------------------------
scene(7,'',TAG,(u,d,t)=>{
  K.bg('grid',t);
  const a=seg(u,.4,1.4);
  title('回線管理プラットフォーム','コアネットワークとの、受け持ちの境目',a,{y:210,size:62,k:'五つの層と、境目',kc:clC});
  K.stack(640,520,360,clL.map(l=>({label:l.label,col:l.col})),{k:seg(u,1.2,4.5)*5,h:34,gap:5,a:1});
},'bright');
cap(.5,6.5,'五つの層で見る。コアとの境目を引こう。');ev(.6,'ding');ev(1.5,'tick');ev(2.4,'tick');ev(3.3,'tick');

// 2. つかみ：2 つの困りごと ---------------------------------------------
scene(14,'2 つの困りごと',TAG,(u,d,t)=>{
  K.bg('night',t,{dim:.3});
  const [L,R]=K.split(seg(u,.3,1),{lt:'通信が切れた',rt:'操作ができない',lc:RED,rc:clC});
  const lx=L[0]+L[2]/2,rx=R[0]+R[2]/2;
  K.tcu(lx-150,300,{s:1.1,label:'通信ユニット',a:seg(u,1,1.6)});
  K.cloud(lx+150,300,{s:1.1,label:'サーバー',a:seg(u,1.2,1.8)});
  K.link([[lx-90,300],[lx+90,300]],RED,{dim:1,k:seg(u,2,3),a:seg(u,2,2.4)});
  K.cross(lx,300,26,RED,seg(u,3,3.6));K.burst(lx,300,seg(u,3,3.8),RED);
  pill('クルマの通信が、途切れた',lx,450,RED,{size:19,a:seg(u,3.6,4.2)});
  K.laptop(rx-150,300,{s:1.1,label:'管理画面',a:seg(u,1.4,2)});
  K.office(rx+150,300,{s:1.1,label:'CMP',col:clC,a:seg(u,1.6,2.2)});
  K.link([[rx-90,300],[rx+90,300]],clC,{dim:1,k:seg(u,4.4,5.4),a:seg(u,4.4,4.8)});
  K.cross(rx,300,26,clC,seg(u,5.4,6));K.burst(rx,300,seg(u,5.4,6.2),clC);
  pill('回線の操作が、できない',rx,450,clC,{size:19,a:seg(u,6,6.6)});
  pill('どちらも「困った」。でも、見る所がちがう',640,600,GOLD,{size:21,a:seg(u,9,9.8)});
  clNote();
},'tense');
cap(.5,6.5,'クルマの通信が切れた。管理画面が操作できない。');
cap(7,13.5,'同じ「困った」でも、見る場所はちがう。');
ev(3,'no');ev(5.4,'no');ev(9,'blip');

// 3. 積む ① ②  ③ ---------------------------------------------------
scene(14,'下から三枚',TAG,(u,d,t)=>{
  K.bg('grid',t);
  const T=[1,5,9],{k,cur}=clPt(u,T);
  clHead('下から、層を積む','①から③まで');
  clStack(k,{hl:cur<0?null:cur});clIcons(k,{t});
  if(cur>=0)clCard(cur,seg(u,T[cur]+.3,T[cur]+1));
  if(cur===1)K.rings(118,431,t,TEAL,{max:60,a:seg(u,5.5,6.5)*.7,clip:[88,401,60,60]});
  clNote('図は説明用のイメージ');
},'cool');
cap(.5,4.8,'一番下は、現場の機器。');
cap(5,8.8,'その上に、電波の出入口。');
cap(9,13.5,'三枚目が、パケットを運ぶコア。');
ev(1.2,'tick');ev(5.2,'tick');ev(9.2,'big');

// 4. 積む ④ ⑤ ----------------------------------------------------------
scene(14,'上から二枚',TAG,(u,d,t)=>{
  K.bg('grid',t);
  const T=[1,7],cur=u>=7?4:(u>=1?3:2),k=3+seg(u,T[0],T[0]+.8)+seg(u,T[1],T[1]+.8);
  clHead('その上に、CMP と客','④と⑤');
  clStack(k,{hl:cur});clIcons(k,{t});
  if(u>=1)clCard(cur,seg(u,u>=7?7.3:1.3,u>=7?8:2));
  clNote('図は説明用のイメージ');
},'cool');
cap(.5,6.5,'四枚目が、回線の台帳と操作台。CMP だ。');
cap(7,13.5,'その上の五枚目は、CMP を使う客。');
ev(1.2,'tick');ev(7.2,'tick');

// 5. 境目に線を引く -------------------------------------------------------
scene(15,'境目に線を引く',TAG,(u,d,t)=>{
  K.bg('grid',t);
  const k=seg(u,3.5,5)-seg(u,8.5,10);
  K.camTo(k,[640,360,1],[CLX,325,1.5],()=>{
    clStack(5);clIcons(5,{t});
    line(160,324.5,640,324.5,GOLD,4,{dash:[14,8],glow:GOLD,a:seg(u,1.5,2.8),off:-t*20});
    pill('受け持ちの境目',620,324.5,GOLD,{size:17,a:seg(u,2.4,3.2)});
  });
  clHead('③と④の間に、線を引く',null,seg(u,.2,.8));
  const a=seg(u,10,10.8);
  rr(730,150,500,160,14,{fill:'rgba(8,16,30,.9)',stroke:clC,lw:2.5,a});
  txt('④ CMP：営業所の窓口',760,186,24,clC,{al:'left',w:900,a});
  txt('時間は、秒〜分',760,230,19,INK,{al:'left',a});
  txt('責任者：MNOのIoT事業部門／外部PF事業者',760,266,18,INK,{al:'left',a});
  rr(730,350,500,160,14,{fill:'rgba(8,16,30,.9)',stroke:GREEN,lw:2.5,a:seg(u,11,11.8)});
  txt('③ コア：土管と関所',760,386,24,GREEN,{al:'left',w:900,a:seg(u,11,11.8)});
  txt('時間は、ミリ秒',760,430,19,INK,{al:'left',a:seg(u,11,11.8)});
  txt('責任者：MNOのネットワーク部門',760,466,18,INK,{al:'left',a:seg(u,11,11.8)});
  clNote('図は説明用のイメージ');
},'cool');
cap(.5,6.5,'③と④の間に、受け持ちの線を引く。');
cap(7,14.5,'下はコアの「関所」、上は CMP の「窓口」。');
ev(2,'whoosh');ev(4,'blip');ev(10.2,'tick');ev(11.2,'tick');

// 6. コアの仕事 ------------------------------------------------------------
scene(13,'コアの仕事：運ぶ・関所',TAG,(u,d,t)=>{
  K.bg('room',t,{dim:.2});
  clHead('③ コアの仕事：「運ぶ・関所」',null);
  K.tcu(110,300,{s:1,label:'通信ユニット',a:seg(u,.5,1.1)});
  K.node(380,300,170,90,'コア',{icon:'server',col:GREEN,sub:'関所',a:seg(u,.8,1.4),hit:seg(u,3,3.8)});
  K.cloud(640,300,{s:1,label:'相手',a:seg(u,.8,1.4)});
  K.link([[170,300],[285,300]],GREEN,{k:seg(u,1.2,2),a:seg(u,1.2,1.6)});
  K.link([[475,300],[580,300]],GREEN,{k:seg(u,1.6,2.4),a:seg(u,1.6,2)});
  K.flowDots([[170,300],[285,300]],t,GREEN,{a:seg(u,2.4,3),n:3});
  K.flowDots([[475,300],[580,300]],t,GREEN,{a:seg(u,2.4,3),n:3});
  pill('ミリ秒の世界',380,430,GREEN,{size:20,a:seg(u,3.5,4.1)});
  pill('止まれば、世界が止まる',380,520,RED,{size:19,a:seg(u,10,10.8)});
  K.checklist(760,120,470,['認証（AKA）','在圏管理','ベアラ確立','パケット転送','ポリシー適用（QoS）','リアルタイム課金情報の生成'],seg(u,3,9)*6,{rowH:56,col:GREEN});
  clNote();
},'cool');
cap(.5,6,'コアは、運ぶ関所。ミリ秒の世界で働く。');
cap(6.5,12.5,'止まれば、すぐ通信断として現れる。');
ev(1.4,'blip');for(let i=0;i<6;i++)ev(3.3+i*1,'tick');

// 7. CMP の仕事 ------------------------------------------------------------
scene(13,'CMP の仕事：台帳・窓口',TAG,(u,d,t)=>{
  K.bg('desk',t,{dim:.4});
  clHead('④ CMP の仕事：「台帳・窓口」',null);
  K.cloud(160,220,{s:.9,label:'客（アプリ）',col:GOLD,a:seg(u,.5,1.1)});
  K.node(470,220,180,90,'CMP',{icon:'office',col:clC,sub:'窓口',a:seg(u,.8,1.4),hit:seg(u,3,3.8)});
  K.link([[235,220],[375,220]],GOLD,{k:seg(u,1.4,2.2),arrow:1,a:seg(u,1.4,1.8)});
  pill('API',305,180,GOLD,{size:15,a:seg(u,2.2,2.8)});
  K.db(300,470,{s:.8,label:'HSS',col:GREEN,a:seg(u,3.6,4.2)});
  K.db(560,470,{s:.8,label:'OCS（課金）',col:GREEN,a:seg(u,3.8,4.4)});
  K.link([[470,265],[330,425]],clC,{dim:1,k:seg(u,4.2,5),a:seg(u,4.2,4.6)});
  K.link([[470,265],[550,425]],clC,{dim:1,k:seg(u,4.4,5.2),a:seg(u,4.4,4.8)});
  pill('正規の操作窓口',470,350,clC,{size:18,a:seg(u,5,5.6)});
  pill('秒〜分（準リアルタイム）',400,600,clC,{size:19,a:seg(u,10,10.8)});
  K.checklist(760,120,470,['回線の開通・休止・解約','プラン・ポリシー変更の受付','使用量の集計表示','しきい値アラート','一括操作 API','請求データ連携'],seg(u,5,10)*6,{rowH:56,col:clC});
  clNote();
},'bright');
cap(.5,6.5,'CMP は、営業所の窓口。台帳と操作を預かる。');
cap(7,12.5,'時間は秒から分。準リアルタイムだ。');
ev(1.5,'blip');ev(2.2,'tick');ev(4.4,'tick');for(let i=0;i<6;i++)ev(5.4+i*.8,'tick');

// 8. 困りごと 1：通信が切れた → コア -----------------------------------------
scene(12,'通信が切れたなら、コア',TAG,(u,d,t)=>{
  K.bg('room',t,{dim:.2});
  clHead('困りごと①：通信が切れた',null);
  K.tcu(150,330,{s:1.1,label:'通信ユニット',a:seg(u,.4,1)});
  K.cell(420,330,{s:1.1,label:'無線',a:seg(u,.5,1.1)});
  K.node(720,330,190,90,'コア',{icon:'server',col:u>3?RED:GREEN,sub:'③',led:u>3?RED:GREEN,hit:seg(u,3,3.8)});
  K.cloud(1050,330,{s:1.1,label:'サーバー',a:seg(u,.6,1.2)});
  K.link([[220,330],[360,330]],GREEN,{k:seg(u,1,1.8)});
  K.link([[480,330],[620,330]],GREEN,{k:seg(u,1.4,2.2)});
  K.link([[820,330],[980,330]],RED,{dim:1,k:seg(u,1.8,2.6),a:seg(u,1.8,2.2)});
  K.flowDots([[220,330],[360,330]],t,GREEN,{a:seg(u,2.2,2.8)*(1-seg(u,3,3.4)),n:3});
  K.cross(900,330,26,RED,seg(u,3,3.6));K.burst(720,330,seg(u,3,3.8),RED);
  ['通信断','遅延','認証失敗'].forEach((s,i)=>pill(s,520+i*200,480,RED,{size:20,a:seg(u,4.6+i*.6,5.2+i*.6)}));
  pill('ここの障害は、即、通信断として現れる',640,570,GOLD,{size:20,a:seg(u,7.5,8.3)});
  K.stamp('まずコアから見る',1050,170,GREEN,seg(u,9,9.6),{size:30});
  clNote();
},'tense');
cap(.5,5.5,'通信が切れたなら、まずコアから見る。');
cap(6,11.5,'コアの障害は、通信断・遅延・認証失敗として現れる。');
ev(3,'no');ev(4.8,'blip');ev(5.4,'blip');ev(9,'big');

// 9. 困りごと 2：操作できない → CMP ------------------------------------------
scene(13,'操作ができないなら、CMP',TAG,(u,d,t)=>{
  K.bg('room',t,{dim:.3});
  clHead('困りごと②：操作ができない',null);
  K.laptop(200,210,{s:1,label:'管理画面',a:seg(u,.4,1)});
  K.node(640,210,190,90,'CMP',{icon:'office',col:clC,sub:'窓口 ④',led:u>3?RED:GREEN,hit:seg(u,3,3.8)});
  K.link([[270,210],[540,210]],clC,{dim:1,k:seg(u,1.4,2.4),a:seg(u,1.4,1.8)});
  K.cross(405,210,26,RED,seg(u,2.6,3.2));
  K.warn(780,170,{s:.7,a:seg(u,3.2,3.8)});
  pill('新規登録も、捜索も止まる',1010,210,RED,{size:19,a:seg(u,6.5,7.3)});
  // 下：道路は動き続ける
  K.tcu(200,480,{s:.9,label:'通信ユニット',a:seg(u,.8,1.4)});
  K.node(640,480,190,90,'コア',{icon:'server',col:GREEN,sub:'道路 ③',led:GREEN,a:seg(u,.8,1.4)});
  K.cloud(1030,480,{s:.9,label:'サーバー',a:seg(u,.8,1.4)});
  K.link([[270,480],[540,480]],GREEN,{k:seg(u,1.6,2.4)});
  K.link([[740,480],[960,480]],GREEN,{k:seg(u,1.8,2.6)});
  K.flowDots([[270,480],[540,480]],t,GREEN,{a:seg(u,2.6,3.2),n:4});
  K.flowDots([[740,480],[960,480]],t,GREEN,{a:seg(u,2.6,3.2),n:4});
  pill('窓口が閉まっても、道路は動く',640,600,GREEN,{size:21,a:seg(u,5,5.8)});
  K.stamp('まず CMP から見る',1060,350,clC,seg(u,9.5,10.1),{size:30});
  clNote();
},'tense');
cap(.5,6.5,'操作ができないなら、まず CMP の窓口から見る。');
cap(7,12.5,'窓口が閉まっても、道路は動き続ける。');
ev(3,'no');ev(5,'ok');ev(9.5,'big');

// 10. 第一声 ------------------------------------------------------------------
const clT=K.tree({nodes:[
  {id:'q',kind:'q',label:'どんな困りごと？',x:340,y:170,w:260},
  {id:'a1',kind:'a',label:['コアから','見る'],x:160,y:400,w:200,col:GREEN},
  {id:'a2',kind:'a',label:['CMP から','見る'],x:520,y:400,w:200,col:clC}],
 edges:[{from:'q',to:'a1',label:'通信断'},{from:'q',to:'a2',label:'操作不能'}]});
scene(12,'切り分けの第一声',TAG,(u,d,t)=>{
  K.bg('paper',t);
  clHead('切り分けの第一声',null,seg(u,0,.7));
  clT.draw(u,1,{path:u<6?['q','a1']:['q','a2'],k:u<6?seg(u,1.5,4):seg(u,6,8.5)});
  rr(760,170,470,300,16,{fill:'rgba(8,16,30,.9)',stroke:GOLD,lw:2.5,a:seg(u,3,3.8)});
  txt('通信断 → コア',995,230,30,GREEN,{w:900,a:seg(u,4,4.8)});
  txt('「運ぶ・関所」',995,270,19,INK,{a:seg(u,4,4.8)});
  txt('操作不能 → CMP',995,360,30,clC,{w:900,a:seg(u,6.5,7.3)});
  txt('「台帳・窓口」',995,400,19,INK,{a:seg(u,6.5,7.3)});
  K.stamp('第一声',1080,120,GOLD,seg(u,9,9.6),{size:26});
  clNote('図は説明用のイメージ');
},'cool');
cap(.5,5.5,'切り分けの第一声は、この一言だ。');
cap(6,11.5,'通信断ならコア、操作不能なら CMP。');
ev(2.5,'tick');ev(5,'ok');ev(7.5,'ok');ev(9,'big');

// 11. 落とし穴：CMP で正常なのにつながらない ---------------------------------
scene(13,'落とし穴：CMP は正常なのに',TAG,(u,d,t)=>{
  K.bg('grid',t);
  clHead('落とし穴：CMP では正常なのに、つながらない',null,seg(u,0,.7));
  clStack(5,{hl:u>8?[1,2]:null});clIcons(5,{t});
  line(CLX+CLW/2+4,289,CLX+CLW/2+60,289,clC,2.5,{a:seg(u,1.5,2)});
  rr(CLX+CLW/2+60,254,260,70,12,{fill:'rgba(8,16,30,.9)',stroke:GREEN,lw:2.5,a:seg(u,1.5,2.2)});
  txt('CMP：正常',CLX+CLW/2+170,289,24,GREEN,{w:800,a:seg(u,1.8,2.4)});
  check(CLX+CLW/2+290,289,18,GREEN,seg(u,2.4,3));
  line(CLX+CLW/2+160,328,CLX+CLW/2+160,416,DIM,2.5,{dash:[7,6],a:seg(u,3.4,4.2)});
  K.cross(CLX+CLW/2+160,380,22,RED,seg(u,4.2,4.8));
  txt('② は CMP から',CLX+CLW/2+250,380,18,INK,{al:'left',a:seg(u,4.4,5)});
  txt('基本的に見えない',CLX+CLW/2+250,406,18,INK,{al:'left',a:seg(u,4.4,5)});
  pill('なのに、つながらない',930,170,RED,{size:21,a:seg(u,3,3.8)});
  pill('多くは ② か ③ に原因がある',930,560,GOLD,{size:21,a:seg(u,8.2,9)});
  clNote();
},'tense');
cap(.5,6,'CMP で正常なのに、つながらない。');
cap(6.5,12.5,'無線は CMP から見えない。多くは無線かコア。');
ev(2.4,'ok');ev(4.2,'no');ev(8.4,'blip');

// 12. 見る場所は層ごとにちがう ------------------------------------------------
scene(13,'見る場所は、層ごとにちがう',TAG,(u,d,t)=>{
  K.bg('paper',t);
  clHead('見る場所は、層ごとにちがう',null,seg(u,0,.7));
  K.table(80,110,{cols:[{label:'層',w:240},{label:'観測点',w:420},{label:'ひとこと',w:410}],
   rows:[['⑤ サービスアプリ','アプリログ','「止めたのに課金が続く」の入口'],
         ['④ CMP','操作履歴と API 応答','落ちても通信は続くことが多い'],
         ['③ コア','コアの全ログ','障害は、即、通信断'],
         ['② RAN','RRC・電波品質','CMP からは基本見えない'],
         ['① IoT機器','ATコマンド応答・モジュールログ','最終アクセス時刻で生存確認']],
   k:seg(u,.8,5)*5,hl:u>8?[[4,-1,BLUE]]:[],rowH:50,size:18,col:clC});
  K.tcu(250,560,{s:.9,label:'① 機器',col:BLUE,a:seg(u,7.5,8.1)});
  K.node(640,560,200,80,'CMP',{icon:'office',col:clC,sub:'窓口',a:seg(u,7.5,8.1)});
  K.clock(940,540,{s:.8,label:'最終アクセス時刻',a:seg(u,9.2,9.8)});
  pill('生存確認の最重要メトリクス',940,632,GOLD,{size:17,a:seg(u,10.2,10.9)});
  clNote('表は章の記述から');
},'cool');
cap(.5,6.5,'見る場所は、層ごとにちがう。');
cap(7,12.5,'最終アクセス時刻は、機器の生存確認に使える。');
for(let i=0;i<5;i++)ev(1.2+i*.8,'tick');ev(9.5,'ok');

// 13. まとめ ------------------------------------------------------------------
scene(9,'',TAG,(u,d,t)=>{
  K.bg('grid',t);
  K.recap(u,['五つの層を、下から積んで見る','③コアと④CMP の間に、受け持ちの線','通信断ならコア、操作不能なら CMP','CMP で正常でも、無線とコアを見る'],{col:clC});
},'bright');
cap(.5,8.5,'層で考え、境目に線を引き、第一声で切り分ける。');

// 14. しめ --------------------------------------------------------------------
scene(14,'',TAG,(u,d,t)=>endcard(u,t,'最初の一声で、境目を引く','回線管理プラットフォーム'),'bright');
cap(.5,7.5,'通信断ならコア、操作不能なら CMP。');
cap(8,13.5,'この一言から、切り分けを始めよう。');ev(.6,'ding');
