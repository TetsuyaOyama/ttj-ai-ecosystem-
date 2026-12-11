// 規格と企業の地図 — 規格と企業の関係を読む（通信の講義室 第51章）
// 筋：「クルマへの SMS」という 1 つの機能を、段ごとに追う。各段で「規格に書いてあること」と「会社どうしで取り決めること」の境目を地図に置く。
const SMC='#9FB3D9';
const TAG=['STANDARDS MAP',SMC];
const SM_STD=GOLD;            // 規格の側
const SM_MNO=TEAL,SM_PF='#B79CF2',SM_TCU='#C5DD6A',SM_OEM='#F2A65A';   // 会社の側（役割ごと）

// 右下の小さな注記
function sm_note(s,a){txt(s,1240,702,14,DIM,{al:'right',w:700,a:a??1})}
// 追っている 1 通の SMS の進み（上の帯）。cur は 0〜5
function sm_steps(u,t,cur,a){K.steps(640,92,1160,[
  {label:'SMSの形',sub:'規格'},{label:'方式の選択',sub:'事業者'},{label:'管理PFのAPI',sub:'PFの会社'},{label:'車載機',sub:'機器の会社'},{label:'アプリ',sub:'自動車メーカー'}],cur,{t,a:a??1})}

// ============================================================ 1. 題
scene(7,'',TAG,(u,d,t)=>{K.bg('world',t,{dim:.35});
  const a1=seg(u,.3,1);
  K.doc(260,500,{s:1.1,lines:4,col:SM_STD,a:a1});K.doc(430,540,{s:.9,lines:4,col:SM_STD,a:seg(u,.5,1.2)});
  K.office(850,520,{s:1.1,col:SM_MNO,a:seg(u,.7,1.4)});K.factory(1020,500,{s:1.1,col:SM_TCU,a:seg(u,.9,1.6),t});
  K.link([[490,520],[770,520]],SMC,{k:seg(u,1.8,3.4),dim:1});
  K.flowDots([[490,520],[770,520],[960,510]],t,GOLD2,{n:6,a:seg(u,3.4,4)});
  title('規格と企業の地図','規格と企業の関係を読む',seg(u,.4,1.4),{y:215,size:72,k:'通信の講義室 第51章',kc:SMC})},'bright');
cap(.6,6.4,'規格をつくる団体と、会社。その関係を、1枚の地図にします。');ev(.5,'ping');ev(3,'whoosh');

// ============================================================ 2. つかみ
scene(13,'規格に書いてある？ 会社の取り決め？',TAG,(u,d,t)=>{K.bg('grid',t);
  const a1=seg(u,.2,.8);
  K.mail(150,330,{s:1.1,label:'クルマへのSMS',sub:'例',a:a1});
  K.tcu(1130,330,{s:1.1,label:'クルマの通信機',a:a1});
  K.link([[230,330],[1040,330]],SMC,{dim:1,a:seg(u,.8,1.4)});
  const gp=seg(u,1.6,5);if(gp>0&&gp<1){const q=along([[230,330],[640,330]],ease(gp));circ(q[0],q[1],9,GOLD2,{glow:GOLD2,blur:22});circ(q[0],q[1],4,'#fff')}
  if(gp>=1){K.badge('?',640,330,RED,{r:24,fill:1,a:seg(u,5,5.6)})}
  // 二つの問い
  const p1=seg(u,6,6.8),p2=seg(u,8.6,9.4);
  K.doc(380,520,{s:1.1,lines:4,col:SM_STD,a:p1,label:'規格に書いてある？'});
  K.office(900,520,{s:1.1,col:SM_MNO,a:p2,label:'会社どうしの取り決め？'});
  K.rings(380,520,t,SM_STD,{n:2,max:80,a:p1*(1-seg(u,8.4,9)),clip:[330,470,100,100]});
  K.rings(900,520,t,SM_MNO,{n:2,max:80,a:p2,clip:[850,470,100,100]});
  sm_note('例：クルマへのSMS',seg(u,1,1.6))},'warm');
cap(.5,6.4,'クルマにSMSを送る。規格に書いてあるのは、どこまでだろう。');
cap(6.8,12.6,'規格の外に、会社どうしで取り決める所もあります。');ev(1.8,'whoosh');ev(5,'no');ev(6.2,'tick');ev(8.8,'tick');

// ============================================================ 3. 通信まわりの規格の団体
const SM_G1=[
 {n:'3GPP / ETSI',sub:'網・端末・SIM',t:'網・端末・SIMの機能と interface。商用PFの全API仕様ではない',col:SM_STD},
 {n:'GSMA',sub:'事業者間',t:'事業者間の相互運用 profile、eSIMの方式。文書の種類を区別する',col:SM_STD},
 {n:'TCA',sub:'profile形式',t:'eUICC profile package の形式。各社のファイルの全列を一律に指定するものではない',col:SM_STD},
 {n:'ITU-T',sub:'番号・識別',t:'番号の体系（E.164、E.212、E.118）。資源の付与は、権限を持つ主体の制度に従う',col:SM_STD},
 {n:'IETF',sub:'IP・DNS・TLS',t:'IPやTCP/TLSなど、網の外へ続く通信の共通言語',col:SM_STD}];
scene(16,'通信まわりの団体',TAG,(u,d,t)=>{K.bg('paper',t);
  K.zone(30,100,1220,300,'規格・枠組みを出す団体（通信まわり）',SM_STD,{a:seg(u,.2,.8),fill:'rgba(217,184,74,.05)'});
  K.zone(30,470,1220,200,'会社（商用の実装・契約・製品）',SM_MNO,{a:seg(u,.2,.8),fill:'rgba(92,195,199,.05)'});
  const cur=Math.floor((u-3)/2);   // 3〜13 秒に 1 団体ずつ
  SM_G1.forEach((g,i)=>{const x=150+i*245;
    K.node(x,230,225,84,g.n,{icon:'doc',col:g.col,sub:g.sub,a:seg(u,.8+i*.4,1.4+i*.4),dim:(u>=3&&cur!==i&&u<13)?.6:0,hit:(cur===i&&u>=3&&u<13)?ease(seg(u,3+i*2,3.8+i*2)):0});
    line(x,274,x,470,g.col,2.5,{dash:[7,8],a:seg(u,2.4,3)*((cur===i&&u<13)?1:.35)})});
  const cs=[['通信事業者',SM_MNO,'網・番号・SMS'],['車載機メーカー',SM_TCU,'モデムと設定'],['PFベンダー',SM_PF,'製品のAPI・設定']];
  cs.forEach((c,i)=>K.node(300+i*340,560,280,80,c[0],{icon:'office',col:c[1],sub:c[2],a:seg(u,1.6+i*.3,2.2+i*.3)}));
  // いま見ている団体の説明
  SM_G1.forEach((g,i)=>{if(cur===i&&u>=3&&u<13){const a=seg(u,3.2+i*2,3.8+i*2)*(1-seg(u,4.8+i*2,5+i*2));
    pill(g.t,640,420,SM_STD,{size:19,a:Math.max(a,.0)*1,w:700})}});
  const e=seg(u,13.2,14);if(e>0){pill('規格で可能でも、製品・版・契約で有効かは、ここで確かめる',640,520,GOLD,{size:20,a:e,glow:GOLD});K.burst(640,520,seg(u,13.2,14),GOLD,{r:70})}
  },'cool');
cap(.5,6.4,'規格の団体は、役割がちがう。まず、通信まわりの五つ。');
cap(6.8,12.8,'決めるのは、それぞれの一部です。商用のAPIまで書いてあるとは限りません。');
cap(13.2,15.8,'最後は、会社の側で確かめる。');ev(.8,'tick');ev(3.2,'ping');ev(5.2,'ping');ev(7.2,'ping');ev(9.2,'ping');ev(11.2,'ping');ev(13.4,'big');

// ============================================================ 4. クルマと安全の団体
scene(13,'クルマと安全の団体',TAG,(u,d,t)=>{K.bg('grid',t);
  K.zone(30,100,560,570,'規格・規則・指針（クルマと安全）',SM_STD,{a:seg(u,.2,.8),fill:'rgba(217,184,74,.05)'});
  const R=[
   {n:'CEN / EU・各国当局',sub:'eCallの仕様と適用条件',y:230,t:'技術の中身と、規則の期限・対象は、別に読む',ic:'doc'},
   {n:'ISO/SAE / UNECE',sub:'車両の engineering・型式認証',y:400,t:'ISO/SAE 21434、R155/R156など。対象の法域と範囲を確認',ic:'shield'},
   {n:'NIST / OWASP',sub:'risk管理・実装の指針',y:570,t:'サーバー・TCU・運用で使う。通信の相互接続規格ではない',ic:'safe'}];
  R.forEach((r,i)=>{const s=2+i*3.6;
    K.node(310,r.y,480,96,r.n,{icon:r.ic,col:SM_STD,sub:r.sub,a:seg(u,s-1,s-.4),hit:ease(seg(u,s,s+.8))*(1-seg(u,s+.8,s+.9))});
    K.link([[552,r.y],[660,r.y]],SMC,{k:seg(u,s,s+.8),dots:3,t});
    const a=seg(u,s+.6,s+1.3);rr(670,r.y-36,570,72,14,{fill:'rgba(8,16,30,.92)',stroke:SMC,lw:2.2,a});
    K.fit(r.t,690,r.y,530,19,INK,{w:700,al:'left',a})});
  const e=seg(u,11,11.8);if(e>0)pill('ここまでが、規格や規則の側',930,115,GOLD,{size:19,a:e})},'cool');
cap(.5,6,'クルマの側には、法規や安全の枠組みがあります。');
cap(6.4,12.6,'規格の中身と、規則の期限や対象は、別に読みます。');ev(1.6,'tick');ev(5.2,'tick');ev(8.8,'tick');

// ============================================================ 5. 1 段目：SMS の形（規格）
scene(15,'1段目：SMSの形は、規格に',TAG,(u,d,t)=>{K.bg('paper',t);sm_steps(u,t,0);
  K.zone(60,150,540,500,'規格に書いてある（3GPP）',SM_STD,{a:seg(u,.3,.9),fill:'rgba(217,184,74,.05)'});
  K.zone(690,150,530,500,'商用の製品（会社）',SM_PF,{a:seg(u,4.6,5.2),fill:'rgba(183,156,242,.05)'});
  K.stack(330,410,400,[{label:'端末と網の間',sub:'TS 24.011',col:SM_STD},{label:'SMSの技術実現',sub:'TS 23.040',col:SM_STD}],{k:seg(u,1,3.6)*2,h:96,gap:12});
  K.stack(955,410,400,[{label:'商用のAPI',sub:'HTTPの応答',col:SM_PF}],{k:seg(u,5.2,6.4),h:96});
  const q=seg(u,8.4,9.2);if(q>0){pill('層が違う',640,410,GOLD,{size:24,a:q,glow:GOLD});line(600,410,624,410,GOLD,3,{a:q});line(656,410,690,410,GOLD,3,{a:q})}
  txt('SM-TL・TPDU など',330,590,19,DIM,{a:seg(u,3.4,4)});
  },'cool');
cap(.5,6.4,'最初の一歩は、SMSそのものの形。これは規格に書いてある。');
cap(6.8,14.4,'でも、商用のAPIが返すHTTPの応答は、規格とは層が違います。');ev(1.2,'tick');ev(2.4,'tick');ev(5.4,'tick');ev(8.6,'big');

// ============================================================ 6. 2 段目：方式を選ぶのは事業者
const SM_MET=[['SGs','TS 23.272 / 29.118'],['SGd','TS 29.338'],['IMS','TS 24.341'],['5G NAS','TS 23.501']];
scene(15,'2段目：方式は、事業者の採用を確かめる',TAG,(u,d,t)=>{K.bg('grid',t);sm_steps(u,t,1);
  K.zone(40,150,1200,230,'規格の中にある、SMSの方式（例）',SM_STD,{a:seg(u,.3,.9),fill:'rgba(217,184,74,.05)'});
  const ch=u>=10;
  SM_MET.forEach((m,i)=>{const x=190+i*300;
    K.node(x,270,260,84,m[0],{icon:'doc',col:SM_STD,sub:m[1],a:seg(u,1+i*.7,1.7+i*.7),dim:ch&&i!==2?.65:0,hit:ch&&i===2?ease(seg(u,10,10.8))*(1-seg(u,10.8,10.9)):0});
    K.link([[x,314],[640,440]],SM_MNO,{k:seg(u,4.4+i*.3,5.2+i*.3),dim:1})});
  K.office(640,520,{s:1.3,col:SM_MNO,label:'通信事業者',sub:'採用する方式を決める',a:seg(u,3.6,4.4)});
  const p=seg(u,7,7.8);if(p>0)pill('事業者の採用と、端末の対応を確かめる',640,420,SM_MNO,{size:21,a:p,glow:SM_MNO});
  if(ch){K.stamp('採用（例）',790,208,GREEN,seg(u,10.2,11),{size:24});}
  const g=seg(u,12,12.8);if(g>0){K.doc(160,520,{s:.9,lines:4,col:SM_STD,a:g,label:'GSMA IR.92'});txt('相互運用の組合せを示す',160,610,17,SMC,{a:g});K.link([[220,520],[480,520]],SMC,{k:seg(u,12.4,13.4),dim:1})}
  sm_note('IMSの採用は、架空の 1 件の例',seg(u,10,10.8));
  },'cool');
cap(.5,6.4,'次は方式。SMSを運ぶ方式は、規格に、いくつも書いてある。');
cap(6.8,11.2,'どれを使うかは、事業者の採用と、端末の対応しだい。');
cap(11.4,14.9,'GSMAは、相互運用の組合せを示します。');ev(1.2,'tick');ev(2.6,'tick');ev(4.6,'up');ev(7.4,'ping');ev(10.4,'big');

// ============================================================ 7. 3 段目：管理PFのAPI
const sm_seq7=K.seq({x0:50,x1:760,y0:150,y1:665,rowH:125,num:true,actors:[
  {id:'o',label:['自動車','メーカー'],sub:'サーバー',col:SM_OEM,icon:'server'},
  {id:'p',label:'管理PF',sub:'回線管理',col:SM_PF,icon:'cloud'},
  {id:'s',label:'SMSC',sub:'SMSの配送設備',col:SM_MNO,icon:'router'}],
 msgs:[
  {t:1.2,from:'o',to:'p',label:'SMS送信を依頼',note:'HTTPのAPI'},
  {t:4.2,from:'p',to:'p',label:'IDを発行'},
  {t:7,from:'p',to:'s',label:'SMSCへ投入',fail:true,note:'例：失敗した場合'}]});
scene(16,'3段目：管理PFのAPIは、製品と契約',TAG,(u,d,t)=>{K.bg('room',t,{dim:.25});sm_steps(u,t,2);
  sm_seq7.draw(u,1,{});
  K.zone(800,150,440,250,'製品・契約で決まる条件',SM_PF,{a:seg(u,9,9.6),fill:'rgba(183,156,242,.06)'});
  ['契約の package','権限','接続元IPの制限'].forEach((s,i)=>pill(s,1020,220+i*60,SM_PF,{size:19,a:seg(u,9.6+i*.5,10.2+i*.5)}));
  const q=seg(u,12.6,13.4);if(q>0)pill('HTTPで受付 ≠ 無線で配達',405,610,GOLD,{size:24,a:q,glow:GOLD});
  sm_note('SMSC失敗は、架空の 1 件の例',seg(u,6.6,7.4));
  },'cool');
cap(.5,6.4,'管理PFのAPIは、製品と契約で条件が決まります。');
cap(6.8,12.4,'受け付けても、SMSCへ届かないことがある。');
cap(12.8,15.8,'ここは、会社どうしの約束です。');ev(1.4,'up');ev(4.4,'tick');ev(7.2,'no');ev(9.8,'tick');ev(12.8,'big');

// ============================================================ 8. 4 段目：車載機の中
scene(15,'4段目：車載機の中は、機種ごとに',TAG,(u,d,t)=>{K.bg('factory',t,{dim:.4});sm_steps(u,t,3);
  K.zone(50,150,730,330,'車載機（クルマの通信機）',SM_TCU,{a:seg(u,.3,.9),fill:'rgba(197,221,106,.05)'});
  K.node(230,310,230,86,'モデム',{icon:'cell',col:SM_TCU,sub:'無線の側',a:seg(u,1,1.6),hit:ease(seg(u,3.2,4))*(1-seg(u,4,4.1))});
  K.node(600,310,230,86,'ホスト',{icon:'laptop',col:SM_TCU,sub:'アプリの側',a:seg(u,1.2,1.8)});
  const mg=seg(u,2,3.4);if(mg>0&&mg<1){const q=along([[60,310],[115,310]],mg);K.mail(q[0],q[1],{s:.5,a:1})}
  K.link([[345,310],[485,310]],SM_TCU,{k:seg(u,4.4,5.4),arrow:1,dots:3,t});
  pill('TS 27.005：コマンドなど',415,246,GOLD,{size:18,a:seg(u,5.4,6)});
  const ps=seg(u,8,8.8);pill('モデムが受信しても、アプリの記録は別',415,420,GOLD,{size:20,a:ps,glow:GOLD});
  txt('確かめる点（車載機の供給元と）',1020,150,20,SM_TCU,{w:800,a:seg(u,6.4,7)});
  K.checklist(800,175,440,['受信の通知','保存','ホストとのinterface','通知設定の保持（+CNMI相当）','parser','wake'],seg(u,6.8,12)*6,{rowH:50,col:SM_TCU});
  txt('実機の対応コマンドと、保存・通知の仕様を確認する',415,530,19,INK,{a:seg(u,10,10.8)});
  },'cool');
cap(.5,6.4,'モデムからホストへ。この間のコマンドなどは、別の規格の文書に。');
cap(6.8,14.6,'実機が何に対応し、どう保存するかは、機種ごとに確かめます。');ev(1.2,'tick');ev(3.4,'ping');ev(4.6,'up');ev(7,'tick');ev(8.2,'big');

// ============================================================ 9. 5 段目：アプリ
scene(15,'5段目：届いたあとは、アプリの条件',TAG,(u,d,t)=>{K.bg('night',t,{ground:false});sm_steps(u,t,4);
  K.mail(130,290,{s:1,label:'SMS',sub:'配達済み',a:seg(u,.3,.9)});
  check(130,215,26,GREEN,seg(u,1.2,1.8));
  K.link([[215,290],[330,290]],SMC,{k:seg(u,1.4,2.2),arrow:1});
  K.tcu(430,290,{s:1.1,label:'車のアプリ',a:seg(u,.8,1.4)});
  K.server(1110,290,{s:1.1,label:'自動車メーカー',sub:'サーバー',a:seg(u,.8,1.4),t});
  K.link([[520,290],[1020,290]],SM_OEM,{k:seg(u,8,9.4),dots:3,t,dim:0});
  pill('アプリACK',770,248,SM_OEM,{size:19,a:seg(u,9.2,9.8)});
  txt('車のアプリが確かめる条件（例）',330,430,20,SM_OEM,{w:800,a:seg(u,2.6,3.2)});
  K.checklist(60,455,520,['署名・MAC','期限','重複','車両の状態'],seg(u,3.2,7)*4,{rowH:48,col:SM_OEM});
  const q=seg(u,10.4,11.2);if(q>0){pill('通信のDeliveredは、車両の操作の完了ではない',900,500,GOLD,{size:20,a:q,glow:GOLD});K.burst(900,500,seg(u,10.4,11.2),GOLD,{r:70})}
  sm_note('条件を満たした結果は、架空の 1 件の例',seg(u,7,7.8));
  },'cool');
cap(.5,6.4,'SMSが届いても、まだ途中。車のアプリが、条件を確かめる。');
cap(6.8,14.6,'通信のDeliveredは、車両の操作の完了ではない。ここは、自動車メーカーと車載機の側です。');ev(1.4,'ok');ev(3.4,'tick');ev(8.4,'up');ev(10.6,'big');

// ============================================================ 10. 全体の地図
scene(16,'段ごとに、境目を引く',TAG,(u,d,t)=>{K.bg('world',t,{dim:.3});
  const k=seg(u,.6,1.8)-seg(u,6.4,8);
  K.camTo(k,[640,360,1],[540,250,1.15],()=>{
    K.zone(40,120,400,560,'規格に書いてある',SM_STD,{a:seg(u,.2,.7),fill:'rgba(217,184,74,.06)'});
    K.zone(520,120,720,560,'会社どうしで取り決める',SM_MNO,{a:seg(u,.2,.7),fill:'rgba(92,195,199,.05)'});
    // ヘッダ行：SMS の形
    K.node(240,200,360,76,'SMSの形',{icon:'doc',col:SM_STD,sub:'TS 23.040・TS 24.011',a:seg(u,.8,1.4)});
    const rows=[
     {y:310,l:['方式と組合せ','TS 23.272ほか・IR.92',SM_STD,'doc'],r:['通信事業者','採用する方式を決める',SM_MNO,'office'],s:2.6},
     {y:420,l:['商用のAPI','規格とは層が違う',DIM,'cloud'],r:['管理PFの会社','APIの条件・契約',SM_PF,'cloud'],s:8},
     {y:530,l:['モデムとホスト','TS 27.005',SM_STD,'doc'],r:['車載機メーカー','対応コマンド・保存',SM_TCU,'factory'],s:9.6},
     {y:640,l:['アプリの条件','規格の文書とは別',DIM,'shield'],r:['自動車メーカー','アプリの確認・ACK',SM_OEM,'safe'],s:11.2}];
    rows.forEach(r=>{const a=seg(u,r.s,r.s+.7);
      K.node(240,r.y,360,76,r.l[0],{icon:r.l[3],col:r.l[2],sub:r.l[1],a,dim:r.l[2]===DIM?.5:0});
      K.node(880,r.y,380,76,r.r[0],{icon:r.r[3],col:r.r[2],sub:r.r[1],a});
      K.link([[422,r.y],[688,r.y]],r.r[2],{k:seg(u,r.s+.4,r.s+1.2),dim:1})});
  });
  const b=seg(u,13.2,14);if(b>0){pill('境目は、一段ごとに確かめる',640,92,GOLD,{size:24,a:b,glow:GOLD});K.burst(480,380,seg(u,13.2,14),GOLD,{r:80})}
  },'bright');
cap(.5,6.4,'1通のSMSを追うと、規格の側と会社の側が、段ごとに変わります。');
cap(6.8,12.6,'形と方式は規格に。方式の採用、API、機種、アプリは会社の側。');
cap(13,15.8,'境目は、一段ごとに確かめる。');ev(.8,'tick');ev(2.8,'tick');ev(8.2,'tick');ev(9.8,'tick');ev(11.4,'tick');ev(13.4,'big');

// ============================================================ 11. 落とし穴：規格に載っていても
scene(14,'落とし穴：規格に載っていても',TAG,(u,d,t)=>{K.bg('desk',t,{dim:.3,ground:false});
  K.doc(150,330,{s:1.3,lines:4,col:SM_STD,label:'規格にある機能',a:seg(u,.2,.8)});
  const G=[['製品',420,SM_TCU],['版',640,SM_PF],['契約',860,SM_OEM]];
  G.forEach((g,i)=>{K.node(g[1],330,170,80,g[0],{icon:['gear','doc','cert'][i],col:g[2],a:seg(u,.8+i*.4,1.4+i*.4),hit:ease(seg(u,3+i*1.8,3.8+i*1.8))*(1-seg(u,3.8+i*1.8,3.9+i*1.8))});
    line(g[1]-120+(i?0:0),330,g[1]-85,330,SMC,2,{a:seg(u,1.6,2.2),dash:[6,6]})});
  K.link([[230,330],[335,330]],SMC,{dim:1,a:seg(u,1.4,2)});
  K.link([[945,330],[1040,330]],SMC,{dim:1,a:seg(u,1.4,2)});
  K.phone(1120,330,{s:1.1,label:'クルマで使える？',bars:3,a:seg(u,1,1.6),on:u>8.6?.45:1});
  const gp=seg(u,2.4,7.6);if(gp>0&&gp<1){const q=along([[230,330],[940,330]],ease(gp));circ(q[0],q[1],9,GOLD2,{glow:GOLD2,blur:22,a:1-seg(u,7,7.6)});circ(q[0],q[1],4,'#fff',{a:1-seg(u,7,7.6)})}
  check(420,250,24,GREEN,seg(u,3.9,4.4));check(640,250,24,GREEN,seg(u,5.7,6.2));
  K.cross(860,250,28,RED,seg(u,7.4,7.8));
  K.stamp('確認できない',1000,470,RED,seg(u,8,8.8),{size:28});
  pill('契約した版・適用条項と、適合の証拠を確かめる',640,600,GOLD,{size:21,a:seg(u,10,10.8),glow:GOLD});
  sm_note('契約にない場合は、架空の 1 件の例',seg(u,7,7.8));
  },'tense');
cap(.5,6.4,'規格に書いてあっても、そのクルマで使えるとは限りません。');
cap(6.8,12.6,'製品、版、契約。会社の側で確かめます。');
ev(1,'tick');ev(4,'ok');ev(5.8,'ok');ev(7.6,'no');ev(8.2,'alarm');

// ============================================================ 12. まとめ
scene(9,'',TAG,(u,d,t)=>{K.bg('grid',t);
  K.recap(u,['規格の団体は、役割ごとに決める範囲がちがう','SMSの形と方式は規格に。採用は、事業者に確かめる','PFのAPI、機器の実装、アプリは、会社の取り決め','規格で可能でも、製品・版・契約で確かめる'],{col:SMC})},'bright');
cap(.5,8.5,'規格が決める所と、会社が取り決める所を、分けて読む。');

// ============================================================ 13. しめ
scene(14,'',TAG,(u,d,t)=>endcard(u,t,'だれが、何を決めるか','規格と企業の地図'),'bright');
cap(.5,7.5,'規格にあることと、会社の取り決め。その境目を読もう。');
cap(8,13.5,'次に文書を開くときも、まず「だれが決めるか」から。');ev(.6,'ding');
