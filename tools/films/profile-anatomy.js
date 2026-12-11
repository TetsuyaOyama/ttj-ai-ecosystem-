// プロファイルの解剖学 — SIMの中身は、こう作られる（sdv-dojo 第9章）
const TAG=['PROFILE ANATOMY','#B79CF2'];
const PA_C='#B79CF2';
// 六つの層（本文の順）：名前、補足、色
const PA_L=[['ファイルシステム','MF・DF・EF',BLUE],['鍵材料','Ki・OPc・アルゴリズム',GREEN],['アプレット','USIM・ISIM・OTA',TEAL],['セキュリティドメイン','ISD-P・MNO-SD',GOLD],['ポリシールール','PPR',RED],['メタデータ','SPN・アイコン・クラス',PA_C]];
function pa_note(s,px,py,w,col,a=1){rr(px-w/2,py-26,w,52,12,{fill:'rgba(8,16,30,.94)',stroke:col,lw:2.5,a,glow:col,blur:10});K.fit(s,px,py+1,w-36,21,INK,{w:700,a})}
function pa_ex(px,py,a=1,s='架空の1件の例'){pill(s,px,py,DIM,{size:15,a,w:700})}
// 上の見出し（層の番号と名前）と、六つの点（いまどの層か）
function pa_head(n,a=1){const L=PA_L[n-1];K.badge(String(n),78,52,L[2],{r:22,fill:1,a});txt(L[0],112,52,32,L[2],{al:'left',w:900,a,glow:L[2],blur:14});
  for(let i=0;i<6;i++){circ(880+i*34,52,i===n-1?11:7,PA_L[i][2],{a:a*(i===n-1?1:.4)})}}
// 層の札（スロット i に置く）
function pa_layer(i,px,py,w,a=1,hl=1){const L=PA_L[i],c=L[2];
  rr(px-w/2,py-29,w,58,12,{fill:'rgba(8,16,30,.95)',stroke:c,lw:hl>.5?3.5:2.5,a,glow:hl>.5?c:null,blur:16});
  K.badge(String(i+1),px-w/2+30,py,c,{r:16,fill:1,a});
  K.fit(L[0],px-w/2+58,py,200,22,c,{al:'left',w:900,a});
  K.fit(L[1],px+w/2-14,py,w-272,15,INK,{al:'right',w:600,a:a*.9,min:14})}
// 鍵の札
function pa_row(s,px,py,w,col,a=1){rr(px,py-23,w,46,10,{fill:'rgba(8,16,30,.95)',stroke:col,lw:2.5,a,glow:col,blur:8});K.fit(s,px+16,py+1,w-30,20,INK,{al:'left',w:700,a})}

// ===== 1 題 =====
scene(6,'',TAG,(u,d,t)=>{K.bg('grid',t);const a=seg(u,.4,1.2);
  title('プロファイルの解剖学','SIMの中身は、こう作られる',a,{y:190,size:78});
  K.sim(330,470,{s:1.7,a:seg(u,.8,1.6),on:1});
  for(let i=0;i<6;i++){const e=seg(u,1.6+i*.35,2.3+i*.35);const py=360+i*52;K.link([[420,470],[560,470],[560,py],[640,py]],PA_L[i][2],{k:e,a:e*.6});pa_layer(i,880,py,480,e,1)}
},'bright');
cap(.6,5.6,'SIMの中身は、何でできているのか。');ev(.8,'ding');ev(2.2,'tick');ev(3.4,'tick');

// ===== 2 つかみ：チップは金庫 =====
scene(13,'チップは、ただの金庫',TAG,(u,d,t)=>{K.bg('desk',t,{dim:.2});
  const T=[['番号',GOLD,230,210],['鍵',GREEN,230,500],['アプリ',TEAL,1050,210],['規則',RED,1050,500]];
  K.safe(640,360,{s:1.8,col:GREEN,a:seg(u,.2,.9),label:'SIMのチップ',sub:'物理は、ただの金庫'});
  T.forEach((n,i)=>{const e=seg(u,1.2+i*.8,2+i*.8),sx=n[2]<640?1:-1,x0=n[2]+sx*110;
    rr(n[2]-100,n[3]-34,200,68,14,{fill:'rgba(8,16,30,.95)',stroke:n[1],lw:3,a:e,glow:n[1],blur:14});txt(n[0],n[2],n[3]+1,30,n[1],{w:900,a:e});
    const p=[[x0,n[3]+(n[3]<360?20:-20)],[640-sx*110,360]];K.link(p,n[1],{k:e,arrow:1,a:e});if(u>2.2+i*.8)K.flowDots(p,t,n[1],{n:3,a:seg(u,2.2+i*.8,2.8+i*.8)})});
  K.burst(640,360,seg(u,5.2,6),GREEN,{r:100,n:16});
  const f=seg(u,5.4,6.2);pill('これが、プロファイル：データの束',640,150,PA_C,{size:26,a:f,glow:PA_C});
  const g=seg(u,8.4,9.2);if(g>0)pa_note('「SIMが悪い」と疑うとき、見ているのは、この束の中身',640,630,940,GOLD,g);
},'warm');
cap(.4,4.8,'チップは、ただの金庫。人格は、中のデータの束だ。');cap(5,8.2,'番号・鍵・アプリ・規則が、束になっている。');cap(8.6,12.9,'障害調査で疑うのは、この束の中身だ。');ev(1.4,'tick');ev(2.2,'tick');ev(3,'tick');ev(5.2,'big');

// ===== 3 ふたを開ける：六つの層 =====
scene(15,'六つの層',TAG,(u,d,t)=>{K.bg('grid',t);
  K.sim(230,340,{s:2.1,on:1,a:seg(u,0,.6)});
  const SY=i=>140+i*80;
  const cur=Math.floor((u-1.4)/1.3);
  for(let i=0;i<6;i++){const T0=1.4+i*1.3,e=ease(seg(u,T0,T0+1)),y=340+(SY(i)-340)*e,x0=330+(880-330)*e;
    if(e>0){const lk=seg(u,T0+.6,T0+1.2);K.link([[320,340],[500,340],[500,SY(i)],[640,SY(i)]],PA_L[i][2],{k:lk,a:lk*.5});
      pa_layer(i,x0,y,480,e,u<10.5?(cur===i?1:.3):1)}}
  const f=seg(u,10.4,11.2);if(f>0)pill('六つの層が重なって、一つのプロファイルになる',640,626,PA_C,{size:23,a:f,glow:PA_C});
  for(let i=0;i<6;i++)if(u>10.6)K.burst(880,SY(i),seg(u,10.6+i*.08,11.3+i*.08),PA_L[i][2],{r:44,n:8});
},'cool');
cap(.4,4.2,'SIMのふたを開けると、中は層になっている。');cap(4.4,10.2,'ファイル、鍵、アプリ、区画、規則、表示。一枚ずつ取り出す。');cap(10.6,14.8,'全部で、六つの層。順に見ていこう。');ev(1.5,'whoosh');ev(4.1,'whoosh');ev(6.7,'whoosh');ev(9.3,'whoosh');

// ===== 4 ① ファイルシステム =====
scene(15,'① ファイルシステム',TAG,(u,d,t)=>{K.bg('paper',t,{dim:.2});
  const EF=[['EF_IMSI','加入者番号'],['EF_ICCID','SIM／profile識別番号'],['EF_SPN','表示事業者名'],['EF_LOCI/PSLOCI','最後にいた場所'],['EF_FPLMN','禁止ネットワーク一覧']];
  const m=seg(u,.8,1.6);K.node(350,175,200,64,'MF',{icon:'db',col:BLUE,sub:'根',a:m});
  const CH=[[150,'DF','電話帳',TEAL],[350,'DF','USIM等',TEAL],[550,'EF','実データ',GOLD]];
  CH.forEach((c,i)=>{const e=seg(u,1.8+i*.5,2.5+i*.5);K.link([[350,207],[350,240],[c[0],240],[c[0],270]],c[3],{k:e,arrow:1,a:e});K.node(c[0],302,180,64,c[1],{col:c[3],sub:c[2],a:e,icon:'doc'})});
  EF.forEach((r,i)=>{const e=seg(u,4+i*1.1,4.8+i*1.1),y=170+i*78,fp=i===4&&u>11.4;
    K.link([[640,302],[700,302],[700,y],[760,y]],GOLD,{k:e,a:e*.8});
    rr(760,y-30,420,60,12,{fill:'rgba(8,16,30,.95)',stroke:fp?RED:BLUE,lw:fp?4:2.5,a:e,glow:fp?RED:BLUE,blur:fp?18:8});
    K.fit(r[0],780,y-10,380,22,fp?RED:BLUE,{al:'left',w:900,a:e});K.fit(r[1],780,y+14,380,16,INK,{al:'left',w:600,a:e})});
  const c=seg(u,9.6,10.4);K.console(60,400,580,120,['> READ BINARY'],seg(u,9.8,11.6),{title:'端末ログ：APDUトレース',col:BLUE,t});
  if(c>0)pill('読み書きは APDU コマンド。トレースが読めると一目置かれる',350,570,BLUE,{size:17,a:c});
  const q=seg(u,12,12.8);if(q>0){K.callout(1180,478,1010,580,'「圏外が直らない」時に見る所',RED,{a:q,size:18})}
  pa_head(1);
},'cool');
cap(.4,4.8,'一つ目は、ファイルシステム。根のMFの下に、DFとEF。');cap(5,9.4,'実データはEF。加入者番号や、最後にいた場所など。');cap(9.6,14.8,'読み書きはAPDU。禁止ネットワークの一覧もある。');ev(1,'tick');ev(4.1,'tick');ev(8.5,'tick');ev(12,'ding');

// ===== 5 ② 鍵材料 =====
scene(15,'② 鍵材料',TAG,(u,d,t)=>{K.bg('grid',t,{dim:.1});
  const R=['K（Ki）：加入者鍵','OP / OPc：Milenage','TOP / TOPc：TUAK'];
  R.forEach((s,i)=>{pa_row(s,70,160+i*58,370,GREEN,seg(u,.8+i*.7,1.5+i*.7))});
  txt('SIMの中の鍵材料',255,112,22,GREEN,{w:900,a:seg(u,.4,1)});
  const hs=K.node(1030,200,300,90,'HSS/AuC',{icon:'db',col:BLUE,sub:'網の側の値',a:seg(u,3,3.8),hit:seg(u,5.8,6.6)});
  const p=[[445,200],[880,200]];K.link(p,GOLD,{k:seg(u,4,5.2),a:seg(u,4,4.4),dash:[8,6]});
  pill('AKA認証で、突き合う',662,160,GOLD,{size:19,a:seg(u,4.6,5.2)});
  pill('プロファイルの心臓部',255,330,GREEN,{size:19,a:seg(u,6.8,7.4),glow:GREEN});
  const z=seg(u,8,8.8);K.zone(60,370,760,210,'承認した保護境界',GREEN,{a:z,fill:'rgba(143,211,166,.05)'});
  if(z>0){K.steps(440,480,700,[{label:'生成'},{label:'移送'},{label:'個別化'}],seg(u,9,12.4)*3,{t,col:GREEN,a:z})}
  const f=seg(u,12.4,13.2);if(f>0){K.doc(950,450,{s:1.2,label:'物流ファイル・ログ',a:f});keyIcon(990,400,34,GOLD,f);K.cross(940,450,52,RED,f);pill('Kを平文で配らない',990,565,RED,{size:19,a:f})}
  pa_head(2);
},'deep');
cap(.4,5.6,'二つ目は、鍵材料。認証のパラメータが入っている。');cap(5.8,11,'網の側の値と突き合う。プロファイルの心臓部になる。');cap(11.2,14.8,'Kは、承認した境界の中だけで扱う。');ev(1,'tick');ev(4.2,'whoosh');ev(8.2,'up');ev(12.5,'no');

// ===== 6 ③ アプレット =====
scene(15,'③ アプレット',TAG,(u,d,t)=>{K.bg('grid',t);
  const A=[['USIM','4G/5G認証',170],['ISIM','IMS/VoLTE登録用の別人格',290],['CSIM','',410],['OTA','SMS/HTTPS経由の遠隔管理',530]];
  K.sim(200,350,{s:1.7,on:1,a:seg(u,0,.6),label:'Java Card 等',sub:'で実装されるアプリ群'});
  const draw=()=>A.forEach((n,i)=>{const e=seg(u,1+i*1,1.8+i*1),px=700;
    K.link([[290,350],[420,350],[420,n[2]],[px-215,n[2]]],TEAL,{k:e,arrow:1,a:e*.7});
    K.node(px,n[2],430,84,n[0],{icon:'gear',col:TEAL,sub:n[1],a:e,hit:seg(u,1.4+i,2.2+i)})});
  draw();
  const s=seg(u,6.8,7.6)*(1-seg(u,10.4,11));if(s>0){K.spot(700,290,190,s*.75);K.node(700,290,430,84,'ISIM',{icon:'gear',col:TEAL,sub:'IMS/VoLTE登録用の別人格'})}
  const n=seg(u,7.6,8.4);if(n>0)pill('ISIMが全構成で必須とは限らない',1060,290,TEAL,{size:16,a:n*(1-seg(u,10.4,11))});
  const o=seg(u,11.2,12);if(o>0){pill('OTA鍵（SCP80/81）が合わない',1060,450,GOLD,{size:17,a:o});K.cross(960,530,40,RED,seg(u,11.8,12.4));K.stamp('遠隔更新が全滅',1060,560,RED,seg(u,12.4,13.2),{size:28})}
  pa_head(3);
},'cool');
cap(.4,5.4,'三つ目は、アプレット。SIMの中で動くアプリたちだ。');cap(5.6,10.6,'ISIMは、VoLTE登録のための別人格。必須とは限らない。');cap(11.2,14.8,'OTA鍵が合わないと、遠隔更新が全滅する。');ev(1.2,'tick');ev(2.2,'tick');ev(7,'whoosh');ev(12.6,'no');

// ===== 7 ④ セキュリティドメイン =====
scene(15,'④ セキュリティドメイン',TAG,(u,d,t)=>{K.bg('paper',t,{dim:.2});
  K.zone(110,110,1060,480,'eUICC',GOLD,{a:seg(u,.3,.9),fill:'rgba(217,184,74,.04)'});
  K.node(640,200,380,76,'ISD-R',{icon:'office',col:GOLD,sub:'大家（部屋を管理する）',a:seg(u,1,1.8),hit:seg(u,1.4,2.2)});
  const RM=[[310,'プロファイルA'],[640,'プロファイルB'],[970,'プロファイルC']];
  RM.forEach((r,i)=>{const e=seg(u,2.6+i*.9,3.4+i*.9),hi=i===1&&u>8.4;
    K.link([[640,238],[640,265],[r[0],265],[r[0],300]],GOLD,{k:e,arrow:1,a:e});
    K.zone(r[0]-150,300,300,250,'ISD-P（部屋）',hi?GREEN:TEAL,{a:e,fill:hi?'rgba(143,211,166,.1)':'rgba(92,195,199,.04)'});
    txt(r[1],r[0],362,19,INK,{w:700,a:e});
    const m=seg(u,4.4+i*.6,5.2+i*.6);K.node(r[0],450,240,80,'MNO-SD',{icon:'db',col:hi?GREEN:BLUE,sub:'事業者の金庫',a:m})});
  const b=seg(u,8.4,9.2);if(b>0){K.burst(640,420,seg(u,8.4,9.2),GREEN,{r:90});pill('ISD-P AID：部屋番号',640,560,GREEN,{size:19,a:b,glow:GREEN})}
  const f=seg(u,10.4,11.2);if(f>0)pa_note('有効化・無効化・削除の操作対象は、この部屋番号',640,636,900,GREEN,f);
  pa_ex(1060,150,seg(u,2.6,3.2),'部屋の数は例');
  pa_head(4);
},'cool');
cap(.4,4.4,'四つ目は、セキュリティドメイン。区画の構造だ。');cap(4.6,8.4,'ISD-Rは大家。部屋のISD-Pを管理する。');cap(8.6,13,'各部屋に、事業者の金庫MNO-SD。これで同居できる。');cap(13.2,14.9,'操作の相手は部屋。');ev(1.2,'tick');ev(2.8,'tick');ev(3.7,'tick');ev(4.6,'tick');ev(8.6,'ding');

// ===== 8 ⑤ ポリシールール と ⑥ メタデータ =====
scene(15,'⑤ ポリシールール　⑥ メタデータ',TAG,(u,d,t)=>{K.bg('grid',t,{dim:.15});
  K.split(1,{lt:'⑤ ポリシールール（PPR）',rt:'⑥ メタデータ',lc:RED,rc:PA_C,y0:92,y1:662});
  // 左：自己防衛の規則
  K.sim(190,290,{s:1.5,on:1,a:seg(u,.4,1),label:'プロファイル'});
  [['無効化禁止',230],['削除禁止',330]].forEach((r,i)=>{const e=seg(u,1.2+i*.9,2+i*.9);K.link([[270,290],[330,290],[330,r[1]],[372,r[1]]],RED,{k:e,a:e*.7});
    rr(372,r[1]-30,220,60,12,{fill:'rgba(8,16,30,.95)',stroke:RED,lw:3,a:e,glow:RED,blur:12});lockIcon(402,r[1],26,RED,e);txt(r[0],500,r[1]+1,22,INK,{w:800,a:e})});
  const c=seg(u,4.6,5.4);if(c>0){pill('削除制限だけで、接続の回復は保証されない',333,450,GOLD,{size:17,a:c});K.cross(333,500,40,RED,seg(u,5.2,5.8))}
  const c2=seg(u,6.2,7);if(c2>0)txt('旧profile・到達網・回復操作・権限の組合せを試験',333,560,16,INK,{w:600,a:c2});
  // 右：表示とクラス
  K.phone(790,270,{s:1.2,a:seg(u,.6,1.2)});
  [['SPN：事業者名',210],['アイコン',270],['ニックネーム',330]].forEach((r,i)=>{const e=seg(u,2+i*.7,2.7+i*.7);K.link([[850,270],[890,270],[890,r[1]],[920,r[1]]],PA_C,{k:e,a:e*.7});pill(r[0],1040,r[1],PA_C,{size:17,a:e})});
  const cl=['Test','Provisioning','Operational'],ws=cl.map(s=>tw(s,17,700)+26),tot=ws.reduce((a,b)=>a+b,0)+40,x0=949-tot/2;
  txt('プロファイルクラス',949,420,18,INK,{w:700,a:seg(u,7.6,8.2)});
  let cx=x0;cl.forEach((s,i)=>{const e=seg(u,8.2+i*.5,8.8+i*.5),px=cx+ws[i]/2;cx+=ws[i]+20;const bad=i===0&&u>11;pill(s,px,465,bad?RED:PA_C,{size:17,a:e,glow:bad?RED:null})});
  const w=seg(u,11,11.8);if(w>0){K.stamp('Testのまま量産',949,560,RED,w,{size:28});}
  txt('機能に無関係に見えて、検収では最初に見られる',949,610,16,GOLD,{w:700,a:seg(u,9.8,10.4)});
},'tense');
cap(.4,4.6,'五つ目は、ポリシールール。自己防衛の規則だ。');cap(4.8,8.2,'削除禁止だけで、接続の回復は保証されない。');cap(8.4,11.6,'六つ目は、メタデータ。表示名とクラス。');cap(11.8,14.9,'Testのまま量産に流す事故に注意。');ev(1.4,'tick');ev(2.4,'tick');ev(5.2,'no');ev(11.2,'no');

// ===== 9 共通の記述形式 =====
scene(15,'なぜ、共通の形式が要るのか',TAG,(u,d,t)=>{K.bg('paper',t,{dim:.15});
  const V=[['ベンダーA',GOLD,190,3],['ベンダーB',TEAL,360,5],['ベンダーC',RED,530,4]];
  const mv=ease(seg(u,6.4,8.2)),fa=1-seg(u,7.6,8.4);
  V.forEach((v,i)=>{const e=seg(u,.6+i*.6,1.4+i*.6);K.node(170,v[2],220,70,v[0],{icon:'factory',col:v[1],sub:'SIMベンダー',a:e*(1-.6*seg(u,8.2,9))});
    const dx=430+(820-430)*mv,dy=v[2]+(360-v[2])*mv;
    K.link([[290,v[2]],[dx-60,v[2]+(dy-v[2])]],v[1],{k:seg(u,1.2+i*.6,2+i*.6),arrow:1,a:e*.6*fa});
    K.doc(dx,dy,{s:1.1,col:v[1],lines:v[3],a:seg(u,1.8+i*.6,2.6+i*.6)*fa,label:v[0].replace('ベンダー','')+'の方言'})});
  pa_ex(170,620,seg(u,.6,1.2)*(1-seg(u,8.2,9)),'A・B・Cは例');
  const p=seg(u,4.4,5.2)*(1-seg(u,6.4,7));if(p>0)pill('中身の表現が、ベンダーごとにばらばら',560,640,GOLD,{size:20,a:p});
  const k=seg(u,8.2,9.2);if(k>0){rr(780,190,420,300,18,{fill:'rgba(8,16,30,.96)',stroke:PA_C,lw:4,a:k,glow:PA_C,blur:22});
    K.doc(990,290,{s:1.4,col:PA_C,lines:5,a:k});
    txt('eUICC Profile Package',990,390,24,INK,{w:900,a:k});txt('Interoperable Format',990,424,22,PA_C,{w:800,a:k});txt('ASN.1/DER で機械可読に記述',990,460,18,GOLD,{w:700,a:k})}
  K.burst(990,340,seg(u,8.4,9.2),PA_C,{r:110,n:16});
  const t1=seg(u,9.6,10.4);if(t1>0)pill('TCA（旧SIMalliance）が決めた「共通言語」',990,150,PA_C,{size:19,a:t1,glow:PA_C});
  const t2=seg(u,11.6,12.4);if(t2>0)pa_note('eSIM時代に、これを共通化した',990,560,520,GOLD,t2);
},'cool');
cap(.4,4.9,'かつて、プロファイルの表現はベンダーごとの方言だった。');cap(5,8.8,'ベンダーが違えば、書き方も違った。');cap(9,14.8,'そこでTCAが、共通の記述形式を決めた。機械が読める共通言語だ。');ev(1.2,'tick');ev(1.8,'tick');ev(2.4,'tick');ev(8.3,'ding');

// ===== 10 三層の分担 =====
scene(16,'中身はMNO、言語はTCA、輸送はGSMA',TAG,(u,d,t)=>{K.bg('grid',t,{dim:.1});
  const k3=seg(u,.6,3.6)*3;
  const ys=K.stack(230,330,380,[{label:'輸送：GSMA',sub:'RSP',col:GOLD},{label:'言語：TCA',sub:'共通記述',col:PA_C},{label:'中身：MNO',sub:'論理内容',col:TEAL}],{k:k3,h:76,gap:14,hl:u>8?(Math.floor((u-8)/2.2)%3):undefined});
  const rows=[['中身','MNO','どのファイルに何を入れるか'],['言語','TCA','共通の記述形式（ASN.1/DER）'],['輸送','GSMA RSP','SGP.22／SGP.32：BPP　SGP.02：SM-DP／SM-SR'],['工場・鍵管理','GSMA SAS','安全は、SAS認定']];
  const T=K.table(470,150,{cols:[{label:'受け持ち',w:150},{label:'担当',w:130},{label:'内容',w:450}],rows,k:seg(u,3.6,9)*4,rowH:78,size:17,col:PA_C,hl:u>9.6?[[3,-1,GREEN]]:[]});
  const a=seg(u,5,5.8);
  const f=seg(u,11.4,12.4);if(f>0)pa_note('「中身はMNO、言語はTCA、輸送はGSMA」',640,610,820,PA_C,f);
},'cool');
cap(.4,5.2,'全体は、三つの層に分かれる。中身はMNOが決める。');cap(5.4,9.4,'記述の言語はTCA。輸送はGSMAのRSPが扱う。');cap(9.6,15.4,'工場と鍵管理の安全は、GSMAのSAS認定だ。');ev(1.2,'tick');ev(2.2,'tick');ev(3.2,'tick');ev(9.8,'ding');

// ===== 11 不具合の四択 =====
scene(17,'不具合は、どの層か',TAG,(u,d,t)=>{K.bg('grid',t);
  const X=[188,489,790,1091],cur=seg(u,2.4,11.4)*4;
  txt('プロファイルの不具合は、どこで起きたか',640,130,34,INK,{w:900,a:seg(u,.3,1)});
  const IC=['doc','gear','cloud','sim'];
  X.forEach((x0,i)=>{const e=seg(u,1+i*.4,1.8+i*.4),act=cur>=i&&cur<i+1.3;K[IC[i]](x0,255,{s:.95,col:[GOLD,TEAL,BLUE,GREEN][i],a:e*(cur>=i?1:.45),on:1})});
  K.steps(640,410,1160,[{label:'① 記述',sub:'中身の定義ミス'},{label:'② 生成',sub:'ベンダー実装差'},{label:'③ 輸送',sub:'RSP経路'},{label:'④ 書込先',sub:'eUICC容量・OS差'}],cur,{t,col:PA_C});
  const C=[['MNO内製チーム',188],['SIMベンダー',489],['SM-DP+運用',790]];
  C.forEach((c,i)=>{const e=seg(u,3.6+i*3,4.4+i*3);if(e>0){K.link([[c[1],455],[c[1],505]],GOLD,{k:e,arrow:1,a:e});pill(c[0],c[1],540,GOLD,{size:20,a:e})}});
  const f=seg(u,13.2,14);if(f>0)pa_note('層を先に決める。すると、問い合わせ先が決まる',640,628,900,GOLD,f);
},'tense');
cap(.4,5,'不具合は、四つの関所のどこで起きたかを考える。');cap(5.2,10.4,'記述、生成、輸送、書込先。先に層を決めるのが近道。');cap(10.6,16.8,'決まれば、問い合わせ先が一つに絞れる。');ev(2.5,'tick');ev(5.5,'tick');ev(8.5,'tick');ev(11.5,'tick');ev(13.4,'ding');

// ===== 12 落とし穴 =====
scene(14,'落とし穴：圏外が直らない',TAG,(u,d,t)=>{K.bg('desk',t,{dim:.2});
  const z=ease(seg(u,5,7));
  K.camTo(z,[640,360,1],[760,330,1.3],()=>{
    K.phone(190,330,{s:1.5,bars:0,a:seg(u,.2,.8),label:'圏外のまま'});
    const k=seg(u,1.4,4)*3;
    K.table(430,190,{cols:[{label:'EF_FPLMN（禁止ネットワーク一覧）',w:620}],rows:[['禁止された他の網'],['禁止された他の網'],['自分の網']],k,rowH:62,size:24,col:BLUE,hl:u>6?[[2,0,RED]]:[]});
    const lq=ease(seg(u,3,5.4));K.loupe(900-120*lq,470-30*lq,{s:1.2,a:seg(u,3,3.6)});
    if(u>6.4)K.stamp('自網が誤登録',1090,430,RED,seg(u,6.4,7.2),{size:30});
  });
  pa_ex(1120,640,seg(u,6.4,7));
  const f=seg(u,9.4,10.2);if(f>0)pa_note('古典的な事故。「SIMが悪い」と決める前に、中身を見る',640,580,960,GOLD,f);
},'tense');
cap(.4,4.6,'現場の古典。圏外が直らない。SIMのせいにしがちだ。');cap(4.8,9.2,'中のEF_FPLMNに、自分の網が誤って入っていた。');cap(9.6,13.6,'疑う前に、中身を見る。トレースが読めると強い。');ev(1.6,'tick');ev(6.6,'no');

// ===== 13 まとめ =====
scene(9,'まとめ',TAG,(u,d,t)=>{K.bg('grid',t,{dim:.2});
  K.recap(u,['プロファイルは、六つの層でできている','共通の記述形式が、方言の壁をなくす','中身はMNO、言語はTCA、輸送はGSMA','不具合は、記述・生成・輸送・書込先で切り分ける'],{col:PA_C,t0:.8,step:1.6});
},'bright');
cap(.4,4.8,'六つの層と、共通の記述形式。');cap(5,8.9,'そして、層で切り分ける考え方。');

// ===== 14 しめ =====
scene(14,'',TAG,(u,d,t)=>endcard(u,t,'SIMの中身は、六つの層。','プロファイルの解剖学'),'bright');
cap(.8,6.5,'どの層の話かが分かれば、直す先も見えてくる。');ev(2,'big');
