// プロファイルを焼くのは誰か — SIMの中身が書きこまれるまで（通信の講義室 第23章）
// 筋：1 台のクルマの eSIM に、プロファイルが入るまでを、工程ごとに「だれが・どこで」追う。
const TAG=['WHO WRITES',"#B79CF2"];
const WB='#B79CF2';
const WB_STEPS=['要求仕様','個別生成','工場搭載','遠隔配信','インストール','網側準備'];
// 左上の進みぐあい（cur は 0 始まりの番号。小数は不可）
function wb_prog(cur,a=1){let px=40;WB_STEPS.forEach((s,i)=>{const w=tw(s,15,700)+26;const on=i===cur,done=i<cur;
  pill(s,px+w/2,30,on?WB:(done?TEAL:DIM),{size:15,a:a*(on?1:.5),glow:on?WB:null});px+=w+8})}
// 小さな注記（右下）
function wb_note(s,a=1){txt(s,1240,700,14,DIM,{al:'right',a})}
// 説明の帯
function wb_band(s,px,py,w,col,a=1,size=24){rr(px-w/2,py-30,w,60,30,{fill:'rgba(6,12,24,.95)',stroke:col,lw:3,a,glow:col,blur:18});K.fit(s,px,py+1,w-40,size,col,{w:900,a})}
// 個別プロファイルのカード（共通の帯と、個体ごとに別の色の行）
function wb_card(px,py,hue,k,a=1){const w=122,h=190;rr(px-w/2,py-h/2,w,h,12,{fill:'rgba(8,16,30,.94)',stroke:'rgba(147,160,181,.6)',lw:2,a});
  const c=seg(k,0,.5);rr(px-w/2+8,py-h/2+8,w-16,44,8,{fill:'rgba(92,195,199,.28)',stroke:TEAL,lw:2,a:a*c});txt('共通',px,py-h/2+30,18,TEAL,{w:800,a:a*c});
  ['ICCID','IMSI','秘密情報'].forEach((s,i)=>{const e=seg(k,.45+i*.18,.75+i*.18),yy=py-h/2+80+i*34;
    rr(px-w/2+8,yy-14,w-16,29,7,{fill:`hsla(${(hue+i*38)%360},60%,38%,.92)`,stroke:`hsl(${(hue+i*38)%360},70%,62%)`,lw:2,a:a*e});txt(s,px,yy+1,16,INK,{w:800,a:a*e})})}

// ===== 1 題 =====
scene(6,'',TAG,(u,d,t)=>{K.bg('factory',t,{dim:.2});
  title('プロファイルを焼くのは誰か','SIMの中身が書きこまれるまで',seg(u,.3,1.2),{y:210,size:70,k:'通信の講義室 第23章',kc:WB});
  const a=seg(u,.8,1.6);
  K.office(230,500,{s:1.1,a,label:'通信事業者'});K.factory(520,500,{s:1.1,a:seg(u,1,1.8),t,label:'工場'});K.cloud(810,500,{s:1.1,a:seg(u,1.2,2),label:'遠隔'});K.sim(1080,500,{s:1.2,kind:'esim',a:seg(u,1.4,2.2),on:seg(u,3.6,4.4),label:'eSIM'});
  const P=[[300,500],[440,500]],Q=[[590,500],[730,500]],R=[[880,500],[1000,500]];
  [P,Q,R].forEach((p,i)=>{K.link(p,WB,{k:seg(u,2+i*.5,2.8+i*.5),arrow:1});if(u>3)K.flowDots(p,t,GOLD2,{n:3,a:seg(u,3,3.4)})});
  K.burst(1080,500,seg(u,3.8,4.6),GOLD,{r:70});
},'bright');
cap(.8,5.6,'SIMの中身を書きこむのは、だれなのか。');ev(.6,'ding');ev(3.8,'ok');

// ===== 2 つかみ：「だれが焼きますか？」 =====
scene(14,'「だれが焼きますか？」',TAG,(u,d,t)=>{K.bg('desk',t,{dim:.15});
  K.operator(150,380,{s:1.4,label:'担当者',a:seg(u,.2,.8)});
  const b=seg(u,.8,1.4);rr(250,190,420,70,18,{fill:'rgba(8,16,30,.95)',stroke:GOLD,lw:3,a:b,glow:GOLD,blur:12});txt('「だれが焼きますか？」',460,226,26,INK,{w:800,a:b});
  K.steps(790,420,760,[{label:['設計'],col:BLUE},{label:['生成'],col:TEAL},{label:['工場での','書込み'],col:GREEN},{label:['遠隔','インストール'],col:GOLD}],seg(u,4.5,11.5)*4,{t});
  const p=seg(u,2.6,3.4);txt('「焼く」とは…',790,255,26,WB,{w:900,a:p});
  const f=seg(u,11.6,12.4);if(f>0)wb_band('これらをまとめて指すことがある',790,580,640,WB,f,24);
  K.burst(790,580,seg(u,11.8,12.6),WB,{r:70,n:14});
},'warm');
cap(.5,5,'「だれが焼きますか？」と聞かれたら、どう答える？');cap(5.4,13.5,'「焼く」は現場の言い方。いくつもの工程をまとめている。');ev(1,'blip');ev(5,'tick');ev(7,'tick');ev(9,'tick');ev(11.7,'ding');

// ===== 3 二つの意味 =====
scene(14,'MNOのプロファイルは二つある',TAG,(u,d,t)=>{K.bg('grid',t,{dim:.1});
  const L=seg(u,.8,1.6),R=seg(u,5.4,6.2);
  K.zone(40,100,590,370,'SIMプロファイル（eUICCの中）',TEAL,{a:L,fill:'rgba(92,195,199,.05)'});
  K.sim(130,300,{s:1.3,kind:'esim',a:L,on:1,label:'eUICC'});
  ['USIM等のアプリ','加入者識別','秘密情報','ファイル','設定','メタデータ'].forEach((s,i)=>{const e=seg(u,1.4+i*.5,2+i*.5);pill(s,420,170+i*52,TEAL,{size:20,a:e})});
  K.zone(650,100,590,370,'網側の加入者設定',BLUE,{a:R,fill:'rgba(127,168,245,.05)',tabW:400});
  K.server(740,290,{s:1.2,a:R,t,label:'網側の基盤'});txt('HSS・UDM・IMS・ポリシー',770,400,15,DIM,{a:R,w:700});
  ['許可APN／DNN','SMS・音声の可否','ローミング','QoS','課金状態'].forEach((s,i)=>{const e=seg(u,5.8+i*.45,6.4+i*.45);pill(s,1040,185+i*58,BLUE,{size:20,a:e})});
  const q=seg(u,9.6,10.4);pill('「MNO profileを更新」',640,560,GOLD,{size:24,a:q});
  K.link([[560,538],[340,480]],GOLD,{k:seg(u,10.2,11),arrow:1,a:q});K.link([[720,538],[940,480]],GOLD,{k:seg(u,10.6,11.4),arrow:1,a:q});
  const w=seg(u,11.4,12.2);if(w>0){txt('？',340,500,48,GOLD,{w:900,a:w*(.6+.4*Math.sin(t*6))});txt('？',940,500,48,GOLD,{w:900,a:w*(.6+.4*Math.cos(t*6))});pill('どちらの、どの項目か',640,630,GOLD,{size:22,a:w})}
},'cool');
cap(.4,5.2,'MNOのプロファイルには、二つの意味がある。');cap(5.4,9.4,'もう一つは、網側で管理する加入者の設定。');cap(9.8,13.8,'「更新して」と言われたら、どちらかを確かめる。');ev(1.5,'tick');ev(5.6,'tick');ev(10.2,'whoosh');

// ===== 4 六つの工程 =====
const WB_W=[['MNOのSIM／','サービス担当'],['MNOまたは','委託先'],['認定範囲の','個別化拠点等'],['SM-DP+など','（方式で違う）'],['受信先の','eUICC'],['MNOの','各基盤']];
scene(16,'工程に分けると、担当が見える',TAG,(u,d,t)=>{K.bg('paper',t,{dim:.15});
  const cur=seg(u,1.5,13.5)*6;
  K.steps(640,230,1160,[{label:['要求と','論理仕様'],col:WB},{label:['実装と','個別生成'],col:WB},{label:['工場での','事前搭載'],col:WB},{label:['遠隔','配信'],col:WB},{label:['遠隔','インストール'],col:WB},{label:['網側の','加入者準備'],col:WB}],cur,{t});
  const sx=i=>60+1160/6*(i+.5);
  WB_W.forEach((s,i)=>{const e=seg(u,2+i*1.9,2.8+i*1.9);if(e>0){rr(sx(i)-88,340,176,84,12,{fill:'rgba(8,16,30,.94)',stroke:WB,lw:2.5,a:e,glow:WB,blur:8});txt(s[0],sx(i),369,17,INK,{w:800,a:e});txt(s[1],sx(i),397,17,INK,{w:800,a:e})}});
  line(sx(0),540,sx(5),540,'rgba(147,160,181,.45)',3,{dash:[10,8],a:seg(u,1,1.6)});[0,1,2,3,4,5].forEach(i=>circ(sx(i),540,7,i<=cur+.5?WB:'rgba(147,160,181,.5)'));
  {const px=sx(0)+(sx(5)-sx(0))*Math.min(1,cur/5.5)*(5/5);K.sim(px,520,{s:.7,kind:'esim',on:Math.min(1,cur/5),a:seg(u,1,1.6)});}
  const c=Math.min(5,Math.floor(cur));const e=seg(u,13.6,14.4);
  if(e>0){wb_band('工程に分けると、担当企業が明確になる',640,640,780,WB,e,26);K.burst(640,640,seg(u,13.8,14.6),WB,{r:80,n:14})}
},'cool');
cap(.4,5.6,'焼く作業を工程に分けると、担当の会社がはっきりする。');cap(6,10.8,'要求を決める。個別データを作る。工場で載せる。');cap(11.2,15.6,'遠隔で届ける。網側も用意する。この順に見ていく。');ev(2,'tick');ev(4,'tick');ev(6,'tick');ev(8,'tick');ev(10,'tick');ev(12,'tick');ev(13.8,'ding');

// ===== 5 要求と論理仕様 =====
scene(14,'要求と論理仕様',TAG,(u,d,t)=>{K.bg('paper',t,{dim:.2});wb_prog(0);
  const S=K.seq({x0:60,x1:660,y0:100,y1:640,rowH:200,actors:[{id:'o',label:'OEM・TCU',sub:'要求する側',icon:'tcu',col:BLUE},{id:'m',label:'MNOのSIM',sub:'サービス担当',icon:'office',col:WB}],
    msgs:[{t:1.2,from:'o',to:'m',label:'要求を提示'},{t:3.6,from:'m',to:'m',label:'承認する'}]});
  S.draw(u,1,{});
  const h=seg(u,4.4,5);pill('承認する項目',950,125,WB,{size:20,a:h});
  K.checklist(710,160,500,['対象RAT','SMS・IMS','ローミング','必要なファイル・アプリ','許容条件'],seg(u,5,10)*5,{col:WB,rowH:80});
},'warm');
cap(.4,4.8,'最初は要求。OEMとTCU側が、必要なことを提示する。');cap(5,9.4,'通信事業者のSIM・サービス担当が、中身を承認する。');cap(9.8,13.8,'対象の方式、SMS、ローミングなどを承認する。');ev(1.4,'whoosh');ev(3.8,'ok');ev(5.3,'tick');

// ===== 6 テンプレートと個別データ =====
scene(15,'テンプレートと個別データ',TAG,(u,d,t)=>{K.bg('paper',t,{dim:.2});wb_prog(1);
  K.doc(130,350,{s:1.2,lines:5,a:seg(u,.3,.9),label:'テンプレート',sub:'MNO承認版'});
  K.link([[210,350],[270,350]],WB,{k:seg(u,1,1.6),arrow:1});
  K.node(390,350,230,84,'MNO／委託先',{icon:'gear',col:WB,sub:'実装・個別生成',a:seg(u,.8,1.4),hit:seg(u,3.8,4.6)});
  const o=seg(u,2,2.8);pill('注文と番号・鍵の方針',390,190,GOLD,{size:19,a:o});K.link([[390,216],[390,300]],GOLD,{k:seg(u,2.2,3.2),arrow:1,a:o});
  K.link([[510,350],[546,350]],WB,{k:seg(u,3.6,4.2),arrow:1});
  [0,1,2,3].forEach(i=>wb_card(610+i*146,350,[200,330,40,110][i],seg(u,4.6+i*.7,7.4+i*.7),seg(u,4.4+i*.7,5+i*.7)));
  const e=seg(u,9.2,10);txt('…',1198,350,40,DIM,{w:900,a:e});
  pill('同じテンプレートの一万台',830,196,WB,{size:20,a:seg(u,4.6,5.2)});
  const f=seg(u,10.4,11.2);if(f>0){pill('共通',640,560,TEAL,{size:20,a:f});pill('個体ごとに別',850,560,GOLD,{size:20,a:f});wb_band('個体情報は、全部が同じではない',700,630,720,WB,seg(u,11.4,12.2),24)}
  wb_note('図は説明用のイメージ',seg(u,5,6));
},'warm');
cap(.4,5,'次は、テンプレートの実装と、個別データの作成。');cap(5.4,10,'注文と鍵の方針から、1枚ずつ個別に作る。');cap(10.4,14.6,'同じテンプレートの一万台も、個体情報まで同じではない。');ev(1,'tick');ev(4.8,'tick');ev(5.5,'tick');ev(6.2,'tick');ev(11.5,'ding');

// ===== 7 鍵はだれが作る？ =====
scene(17,'鍵の作り手は、決めつけない',TAG,(u,d,t)=>{K.bg('room',t,{dim:.3});wb_prog(1);
  K.office(190,270,{s:1.2,a:seg(u,.3,.9),label:'通信事業者'});K.factory(1090,270,{s:1.2,a:seg(u,.5,1.1),label:'委託先'});
  K.db(190,500,{s:1.1,a:seg(u,.7,1.3),label:'認証基盤',sub:'MNO側'});K.truck(1090,500,{s:1.1,a:seg(u,.9,1.5),label:'OEM'});
  const mode=u<8.6?0:(u<13.2?1:2);
  const h=seg(u,.8,1.4);
  txt('鍵は、契約と実装で作り手が分かれる',640,130,30,WB,{w:900,a:h*(u<13?1:.6)});
  // 方式A：MNO → 委託先
  const A=[[300,260],[980,260]];
  if(u>=4.4){K.link(A,GOLD,{k:seg(u,4.6,5.6),arrow:1,a:mode===0?1:.3});const p=seg(u,5.6,8.2);if(p>0&&p<1&&mode===0){const q=along(A,ease(p));keyIcon(q[0]-14,q[1]-6,40,GOLD,1);lockIcon(q[0]+24,q[1]+8,24,GREEN,1)}}
  if(mode===0){const e=seg(u,4.6,5.2);pill('方式A：通信事業者が作り、安全に供給',640,215,GOLD,{size:21,a:e});K.burst(190,270,seg(u,4.6,5.4),GOLD,{r:70})}
  // 方式B：委託先 → 認証基盤
  const B=[[1090,360],[1090,440],[190,440],[190,455]];
  if(u>=8.8){K.link(B,TEAL,{k:seg(u,9.4,11),arrow:1,a:mode===1?1:.3});
    K.burst(1090,270,seg(u,8.8,9.6),TEAL,{r:70});
    const p=seg(u,10.6,12.8);if(p>0&&p<1&&mode===1){const q=along(B,ease(p));lockIcon(q[0],q[1]+6,28,GREEN,1)}
    if(mode===1){pill('方式B：委託先が作り、必要な情報を渡す',640,372,TEAL,{size:21,a:seg(u,9.2,9.8)});}}
  // OEM に鍵は要らない
  if(mode===2){const e=seg(u,13.4,14.2);keyIcon(930,500,44,GOLD,e);K.cross(930,500,56,RED,seg(u,14.2,14.8));
    wb_band('OEMの通常の業務に、鍵そのものは不要',640,610,820,RED,seg(u,14.6,15.4),24)}
  if(u>=13.2&&mode===2){txt('どちらの方式か、契約と実装しだい',640,350,24,WB,{w:800,a:seg(u,13.2,13.8)})}
},'tense');
cap(.4,4.2,'鍵は、だれが作るのか。契約と実装で分かれる。');cap(4.4,8.6,'通信事業者が作って、委託先へ安全に供給する。');cap(8.8,13,'または委託先が作って、認証基盤へ渡す。');cap(13.2,16.9,'OEMの物流や開通に、鍵そのものは要らない。');ev(4.8,'whoosh');ev(9,'whoosh');ev(10.8,'tick');ev(14.4,'no');

// ===== 8 工場での事前搭載 =====
scene(14,'工場での事前搭載',TAG,(u,d,t)=>{K.bg('factory',t,{dim:.25});wb_prog(2);
  K.zone(540,90,700,520,'認定範囲を持つ個別化拠点',GREEN,{a:seg(u,.4,1),fill:'rgba(143,211,166,.05)',tabW:520});
  K.factory(890,300,{s:1.8,t,a:seg(u,.6,1.2),label:'個別化拠点',sub:'初期プロファイルを格納'});
  // eUICC が流れてくる
  const P=[[330,510],[1180,510]];line(330,510,1180,510,'rgba(147,160,181,.45)',3,{dash:[10,8],a:seg(u,1,1.6)});
  const p=seg(u,2,8.4),q=along(P,p),inn=p>.5;
  if(p>0)K.sim(q[0],q[1]-8,{s:.9,kind:'esim',on:inn?1:.2,a:1,label:'eUICC'});
  K.burst(755,510,seg(u,5.2,6),GOLD,{r:60});
  const pf=seg(u,5.4,6.2);if(pf>0)pill('初期プロファイルが入った',880,570,GOLD,{size:20,a:pf});
  // 半導体の製造工程とは別
  const L=seg(u,9.6,10.4);if(L>0){K.factory(180,270,{s:1.2,a:L*.8,label:'半導体製造',sub:'工程'});txt('≠',360,270,60,RED,{w:900,a:L});txt('同じ意味ではない',270,420,20,RED,{w:800,a:seg(u,10.4,11)})}
},'warm');
cap(.4,4.4,'次は、工場での事前搭載。');cap(4.6,9.4,'認定された個別化拠点が、初期プロファイルを格納する。');cap(9.6,13.8,'半導体の製造工程と、同じ意味ではない。');ev(2.4,'tick');ev(5.4,'ding');ev(10.2,'no');

// ===== 9 遠隔配信 =====
scene(16,'遠隔配信：方式で顔ぶれが変わる',TAG,(u,d,t)=>{K.bg('world',t,{dim:.3});wb_prog(3);
  const e=ease(seg(u,8,9.4));
  K.sim(1060,360,{s:1.5,kind:'esim',on:1,label:'eUICC',a:seg(u,.3,.9)});
  const y1=250+110*e;
  const sr=1-e;
  if(sr>0){K.server(260,480,{s:1.1,t,label:'SM-SR',a:seg(u,.6,1.2)*sr});
    const L2=[[340,480],[960,380]];K.link(L2,GREEN,{k:seg(u,2.8,4),arrow:1,a:sr});if(u>4)K.flowDots(L2,t,GOLD2,{n:4,a:sr*seg(u,4,4.4)})}
  K.server(260,y1,{s:1.1,t,label:u<8.6?'SM-DP':'SM-DP+',a:seg(u,.4,1)});
  // SGP.02：SM-DP → SM-SR → eUICC（第24章の図のデータ「SM-DP ↔ SM-SR ↔ eUICC」）。SGP.22/32：SM-DP+ → eUICC
  if(sr>0){const V=[[260,y1+82],[260,426]];K.link(V,GOLD,{k:seg(u,2,2.8),arrow:1,a:sr});if(u>3.4)K.flowDots(V,t,GOLD2,{n:3,a:sr*seg(u,3.4,3.8)});
    pill('保護されたプロファイル',650,392,GOLD,{size:19,a:seg(u,3.2,3.8)*sr});
    if(u>5){K.flowDots([[960,410],[340,510]],t,TEAL,{n:3,a:sr*seg(u,5,5.4),speed:.25});pill('結果',650,500,TEAL,{size:18,a:sr*seg(u,5.2,5.8)})}}
  if(e>0){const L1=[[340,y1],[960,360]];
    K.link(L1,GOLD,{arrow:1,a:e});K.flowDots(L1,t,GOLD2,{n:5,a:e});
    pill('保護されたプロファイル',650,y1-34,GOLD,{size:19,a:e});
    K.flowDots([[960,y1+30],[340,y1+30]],t,TEAL,{n:3,a:e,speed:.25});pill('結果',650,y1+62,TEAL,{size:18,a:e})}
  const m1=seg(u,.8,1.4)*(1-seg(u,8,8.6)),m2=seg(u,9,9.8);
  pill('SGP.02：SM-DP と SM-SR',640,130,WB,{size:24,a:m1});pill('SGP.22／SGP.32：SM-DP+ が中心',640,130,WB,{size:24,a:m2});
},'cool');
cap(.4,4.6,'次は遠隔配信。保護されたプロファイルを届ける。');cap(5,10.4,'SGP.02では、SM-DPとSM-SRが中心の構成になる。');cap(10.8,15.8,'SGP.22とSGP.32では、SM-DP+が中心になる。');ev(2.2,'whoosh');ev(5.4,'ping');ev(8.4,'whoosh');

// ===== 10 遠隔インストールの実行 =====
scene(14,'遠隔インストールの実行',TAG,(u,d,t)=>{K.bg('room',t,{dim:.3});wb_prog(4);
  const S=K.seq({x0:60,x1:700,y0:100,y1:600,rowH:100,actors:[{id:'d',label:'SM-DP+など',sub:'配信する側',icon:'cloud',col:GOLD},{id:'e',label:'eUICC',sub:'受信先',icon:'sim',col:WB}],
    msgs:[{t:1,from:'d',to:'e',label:'保護されたプロファイル'},{t:3.4,from:'e',to:'e',label:'相手・データを検証'},{t:5.6,from:'e',to:'e',label:'検証できたら格納'},{t:8.2,from:'e',to:'d',label:'結果',dash:true}]});
  S.draw(u,1,{});
  const z=seg(u,2.6,3.2);
  K.shield(1000,300,{s:1.5,mark:'check',a:z,label:'eUICCの保護された機能',col:GREEN});
  K.rings(1000,300,t,GREEN,{n:3,max:100,a:seg(u,3.4,3.8)*(1-seg(u,6.5,7.2))*.6});
  const h=seg(u,9.6,10.4);
  if(h>0){K.node(1000,500,280,80,'LPA／IPA',{icon:'gear',col:BLUE,sub:'方式に応じて助ける',a:h});pill('転送や管理',1000,580,BLUE,{size:19,a:h})}
  K.link([[1000,455],[1000,382]],BLUE,{k:seg(u,10.2,11),dim:1,a:h});
},'cool');
cap(.4,4.8,'届いたら、受け取ったeUICCの保護された機能が働く。');cap(5,9.6,'相手とデータを検証してから、格納する。');cap(9.8,13.8,'LPAやIPAは、方式に応じて転送や管理を助ける。');ev(1.2,'whoosh');ev(3.6,'tick');ev(5.8,'ok');ev(8.4,'ping');

// ===== 11 網側加入者の準備 =====
scene(15,'網側加入者の準備',TAG,(u,d,t)=>{K.bg('room',t,{dim:.25});wb_prog(5);
  K.zone(670,86,380,540,'網側（MNOの各基盤）',BLUE,{a:seg(u,.3,.9),fill:'rgba(127,168,245,.05)',tabW:340});
  K.node(200,360,230,84,'網側投入者',{icon:'operator',col:WB,sub:'MNOの担当',a:seg(u,.4,1)});
  const N=[['加入者基盤','db'],['認証基盤','shield'],['IMS','server'],['サービス基盤','gear'],['課金基盤','invoice']];
  N.forEach((n,i)=>{const y=170+i*100,e0=1.6+i*.8,e=seg(u,e0,e0+.8),ok=seg(u,e0+1.6,e0+2.2);
    K.node(860,y,300,72,n[0],{icon:n[1],col:BLUE,a:seg(u,.6+i*.1,1.2+i*.1),led:ok>.5?GREEN:null,hit:seg(u,e0+1.2,e0+2)});
    const p=[[320,360],[420,360],[420,y],[702,y]];K.link(p,WB,{k:e,arrow:1,a:e*.9});if(e>=1)K.flowDots([[420,y],[702,y]],t,GOLD2,{n:2,a:seg(u,e0+.8,e0+1.2)*(1-ok*.8)});
    if(ok>0)check(1000,y,24,GREEN,ok)});
  const pl=seg(u,2,2.8);pill('認証情報と、サービス設定',420,300,GOLD,{size:19,a:pl});lockIcon(520,505,34,GREEN,seg(u,3,3.6));pill('安全に投入',420,505,GREEN,{size:19,a:seg(u,3,3.6)});
  K.stamp('利用を許可',200,560,GREEN,seg(u,10.6,11.4),{size:34});
  const q=seg(u,11.8,12.6);if(q>0)wb_band('網側にも、加入者の設定がある',640,650,720,BLUE,q,22);
},'warm');
cap(.4,5,'最後に網側。加入者や認証、IMS、課金の基盤を整える。');cap(5.4,10,'必要な認証情報とサービス設定を、安全に投入する。');cap(10.4,14.8,'そのうえで、利用を許可する。');ev(2,'whoosh');ev(4,'ping');ev(6,'ping');ev(8,'ping');ev(10.8,'big');

// ===== 12 落とし穴：質問の言いかえ =====
scene(15,'落とし穴：「だれが焼きますか？」',TAG,(u,d,t)=>{K.bg('desk',t,{dim:.2});
  const q=seg(u,.3,.9);pill('「だれが焼きますか？」',420,100,GOLD,{size:24,a:q*(1-seg(u,5,5.6)*.5)});
  const c=seg(u,4.6,5.4);K.cross(620,100,40,RED,c);
  K.link([[420,128],[420,156]],GOLD,{k:seg(u,5.2,6),arrow:1,a:seg(u,5.2,5.6),dim:0});
  const R=['テンプレートの承認者','個別データの生成者','初期搭載拠点','SM-DP+の運用者','網側投入者','インストール結果の検収者'];
  const T=K.table(140,160,{cols:[{label:'担当する機能',w:560},{label:'会社名',w:400,al:'c'}],rows:R.map(s=>[s,{s:'＿＿＿＿＿',col:DIM}]),k:seg(u,5.6,10)*6,rowH:58,size:22,hsize:20,col:WB});
  const m=seg(u,10.6,11.4);if(m>0){rr(140+560,160,400,T.h,10,{stroke:GOLD,lw:3,a:m,glow:GOLD,blur:12});}
  const f=seg(u,11.6,12.4);if(f>0)wb_band('会社名と担当機能を、対で残す',640,630,720,GOLD,f,26);
  K.burst(640,630,seg(u,11.8,12.6),GOLD,{r:70});
},'tense');
cap(.4,4.8,'「だれが焼きますか？」では、答えがばらける。');cap(5,10,'工程ごとに、担当を聞く言い方に変えよう。');cap(10.4,14.8,'議事録にも、会社名と担当機能を対で残す。');ev(5,'no');ev(6.4,'tick');ev(10.8,'ding');

// ===== 13 まとめ =====
scene(9,'まとめ',TAG,(u,d,t)=>{K.bg('grid',t,{dim:.2});
  K.recap(u,['「焼く」は、いくつもの工程をまとめた言い方','工程に分けると、担当の会社が見える','鍵の作り手は、契約と実装で分かれる','会社名と担当機能を、対で残す'],{col:WB,t0:.8,step:1.5});
},'bright');
cap(.4,4.8,'焼くは、工程のまとめ言葉。担当は、工程ごとに聞く。');cap(5,8.9,'鍵の作り手は決めつけず、機能で残す。');

// ===== 14 しめ =====
scene(14,'',TAG,(u,d,t)=>endcard(u,t,'「焼く」を、工程に分ける。','プロファイルを焼くのは誰か'),'bright');
cap(.8,6.5,'SIMの中身は、工程ごとに、別の手で書きこまれる。');ev(2,'big');
