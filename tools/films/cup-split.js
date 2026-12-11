// 制御とデータに分ける — 無線・コア・認証を、2つの面で見る（通信の講義室 第27章）
// 筋：同じ 1 枚の見取り図を、制御の色（金）とデータの色（青緑）で塗り分ける。
const TAG=['CONTROL / USER',BLUE];
const CS_C=GOLD,CS_D=TEAL,CS_N='#7C8AA3';
const CS_P={ue:[110,480],cell:[330,480],mme:[590,230],hss:[870,230],sgw:[590,480],pgw:[870,480],net:[1160,480]};
const CS_L={uuC:[[158,462],[284,462]],uuD:[[158,498],[284,498]],cellMme:[[330,432],[330,230],[475,230]],s6a:[[705,230],[765,230]],
  mmeGw:[[590,265],[590,445]],s1u:[[376,480],[500,480]],s5:[[680,480],[780,480]],out:[[960,480],[1090,480]]};

// 2 本の流れ（行きと帰り）の線。k=1 で粒が流れる
function cs_lane(pts,col,k,t,a){a=a??1;K.link(pts,col,{k,a,lw:3});
  if(k>=1&&a>0){K.flowDots(pts.map(p=>[p[0]+7,p[1]+7]),t,col,{n:3,a,speed:.28,r:4});K.flowDots(pts.map(p=>[p[0]-7,p[1]-7]),t,col,{n:3,a,speed:.28,r:4,rev:true})}}
function cs_base(a){['uuC','uuD','cellMme','s6a','mmeGw','s1u','s5','out'].forEach(n=>K.link(CS_L[n],CS_N,{dim:1,a:a*.8}))}
function cs_zones(a){K.zone(40,380,400,230,'RAN：電波を扱う',BLUE,{a});K.zone(470,120,520,500,'コア：加入者と接続を管理',BLUE,{a})}
// 見取り図の登場人物。paint：0 なし色／色の指定。dc,dd：制御側・データ側のうすさ。n：個別の濃さ
function cs_nodes(o){o=o||{};const A=o.a??1,n=o.n||[1,1,1,1,1,1,1],dc=o.dc||0,dd=o.dd||0,pc=o.pc,pd=o.pd;
  const P=CS_P,cc=pc?CS_C:CS_N,dcol=pd?CS_D:CS_N;
  K.tcu(P.ue[0],P.ue[1],{s:.8,label:'車載機',a:A*n[0]});
  K.cell(P.cell[0],P.cell[1],{s:.8,label:'基地局',sub:'eNodeB',a:A*n[1]});
  K.node(P.mme[0],P.mme[1],230,70,'MME',{icon:'operator',col:cc,sub:'登録・モビリティ',dim:dc,a:A*n[2]});
  K.node(P.hss[0],P.hss[1],200,70,'HSS／AuC',{icon:'db',col:cc,sub:'加入者・認証',dim:dc,a:A*n[3]});
  K.node(P.sgw[0],P.sgw[1],180,70,'S-GW',{icon:'router',col:dcol,sub:'データの道',dim:dd,a:A*n[4]});
  K.node(P.pgw[0],P.pgw[1],180,70,'P-GW',{icon:'router',col:dcol,sub:'データの道',dim:dd,a:A*n[5]});
  K.cloud(P.net[0],P.net[1],{s:.9,label:'外部網',a:A*n[6]*(1-dd*.6)})}
function cs_banner(s,col,a){pill(s,640,66,col,{size:20,a})}

// ============ 1. 題
scene(6,'',TAG,(u,d,t)=>{K.bg('grid',t);
  const a=seg(u,.3,1);K.tcu(250,470,{s:1.2,a});K.cell(640,470,{s:1.2,a:seg(u,.5,1.1)});K.cloud(1030,470,{s:1.2,a:seg(u,.7,1.3)});
  const l1=[[330,452],[560,452]],l2=[[720,452],[940,452]],l3=[[330,492],[560,492]],l4=[[720,492],[940,492]];
  K.link(l1,CS_C,{k:seg(u,1.4,2.6),dots:3,t});K.link(l2,CS_C,{k:seg(u,1.8,3),dots:3,t});
  K.link(l3,CS_D,{k:seg(u,2.2,3.4),dots:3,t});K.link(l4,CS_D,{k:seg(u,2.6,3.8),dots:3,t});
  title('制御とデータに分ける','無線・コア・認証を、2つの面で見る',seg(u,.4,1.4),{y:210,size:68,k:'通信の講義室 第27章',kc:BLUE})},'cool');
cap(.6,5.8,'1つの網を、2つの面に分けて見てみます。');ev(.5,'ping');ev(3,'whoosh');

// ============ 2. つかみ
scene(14,'見えているのに、つながらない',TAG,(u,d,t)=>{K.bg('night',t,{ground:false});
  K.phone(180,360,{s:1.2,bars:4,label:'端末',sub:'電波は十分',a:seg(u,.2,.8)});
  const rg=seg(u,.6,1);if(rg>0)K.rings(560,360,t,TEAL,{a:rg,n:3,max:100,clip:[500,300,120,120]});
  K.cell(560,360,{s:1.1,label:'基地局',a:seg(u,.4,1)});
  K.link([[270,360],[490,360]],TEAL,{k:seg(u,1,2),dots:3,t});
  const c1=seg(u,2.4,3);check(380,300,28,GREEN,c1);pill('基地局に見えている',380,250,GREEN,{size:18,a:c1});
  K.node(1000,360,270,84,'コア',{icon:'db',col:CS_C,sub:'加入者として許可？',led:RED,a:seg(u,5.4,6.2),hit:seg(u,6.2,7)});
  K.link([[630,360],[865,360]],CS_N,{dim:1,a:seg(u,5.6,6.4)});K.badge('?',750,360,GOLD,{r:22,fill:1,a:seg(u,6.4,7)});
  pill('見えている ≠ 許可されている',750,270,GOLD,{size:19,a:seg(u,7,7.8)});
  const b=seg(u,9.6,10.4);pill('制御手順の成功',420,560,CS_C,{size:20,a:b});K.badge('≠',640,560,RED,{r:24,fill:1,a:seg(u,10.4,11)});pill('実データの転送',860,560,CS_D,{size:20,a:seg(u,10.8,11.6)});
  },'cool');
cap(.4,5.6,'電波は強く、基地局には見えている。');
cap(5.8,9.4,'でも、加入者として許可されているかは、別の話。');
cap(9.6,13.6,'手順の成功と、実データの転送も、別に見る。');ev(2.6,'ok');ev(6.4,'no');ev(10.4,'ping');

// ============ 3. 見取り図
scene(13,'1枚の見取り図',TAG,(u,d,t)=>{K.bg('paper',t);
  cs_zones(seg(u,.2,.8));
  cs_base(seg(u,3,4.5));
  const s=(a,b)=>seg(u,a,b);
  cs_nodes({n:[s(.8,1.4),s(1,1.6),s(3.2,3.8),s(3.5,4.1),s(4.2,4.8),s(4.5,5.1),s(4.8,5.4)]});
  pill('この1枚を、使い回す',640,665,GOLD,{size:20,a:s(8.6,9.4)});
  },'cool');
cap(.4,4.8,'無線の奥には、役割の違う装置が並んでいます。');
cap(5,9.2,'RANは電波を扱い、コアは加入者と接続を管理する。');
cap(9.4,12.8,'この1枚の見取り図を、使い回します。');ev(1,'tick');ev(3.4,'tick');ev(4.6,'tick');

// ============ 4. 制御の面
scene(14,'制御の面',TAG,(u,d,t)=>{K.bg('paper',t);
  cs_zones(1);cs_base(1);
  cs_nodes({pc:1,dd:.6});
  cs_banner('制御プレーン：登録・認証・セッション設定のやり取り',CS_C,seg(u,.2,.8));
  cs_lane(CS_L.uuC,CS_C,seg(u,.8,1.8),t,seg(u,.8,1.8));
  cs_lane(CS_L.cellMme,CS_C,seg(u,1.8,3.2),t,seg(u,1.8,3.2));
  pill('RRC・NAS',220,420,CS_C,{size:17,a:seg(u,1.4,2)});
  cs_lane(CS_L.s6a,CS_C,seg(u,3.6,4.6),t,seg(u,3.6,4.6));
  pill('S6a',730,184,CS_C,{size:17,a:seg(u,4.2,4.8)});
  K.burst(870,230,seg(u,4.6,5.4),CS_C,{r:50});
  K.link(CS_L.mmeGw,CS_C,{k:seg(u,9.6,11),a:.9,lw:3});pill('データの通り道を作る',720,355,CS_C,{size:17,a:seg(u,10.6,11.2)});
  },'cool');
cap(.4,5.2,'制御の面は、登録・認証・セッション設定のやり取り。');
cap(5.4,9.4,'無線はRRCとNAS、MMEとHSSの間はS6a。');
cap(9.6,13.6,'コアは、データの通り道も作ります。');ev(1,'up');ev(2.4,'up');ev(4,'up');ev(10,'whoosh');

// ============ 5. データの面
scene(14,'データの面',TAG,(u,d,t)=>{K.bg('paper',t);
  cs_zones(1);cs_base(1);
  cs_nodes({pd:1,dc:.6});
  cs_banner('ユーザープレーン：アプリのパケットを運ぶ道',CS_D,seg(u,.2,.8));
  cs_lane(CS_L.uuD,CS_D,seg(u,.8,1.6),t,seg(u,.8,1.6));
  cs_lane(CS_L.s1u,CS_D,seg(u,1.8,2.8),t,seg(u,1.8,2.8));pill('S1-U',437,520,CS_D,{size:17,a:seg(u,2.4,3)});
  cs_lane(CS_L.s5,CS_D,seg(u,3,4),t,seg(u,3,4));pill('S5・S8',730,520,CS_D,{size:17,a:seg(u,3.6,4.2)});
  cs_lane(CS_L.out,CS_D,seg(u,4.2,5.2),t,seg(u,4.2,5.2));
  const g=seg(u,6.4,7.2);pill('GTP-U のトンネル',584,590,CS_D,{size:18,a:g});
  pill('TEID',840,590,CS_D,{size:18,a:seg(u,8.8,9.4)});pill('両方向のカウンタ',1040,590,CS_D,{size:18,a:seg(u,10,10.6)});
  },'cool');
cap(.4,5.2,'実データの面は、アプリのパケットを運ぶ道。');
cap(5.4,9.2,'S1-UとS5・S8は、GTP-Uで運ぶ。');
cap(9.4,13.6,'トンネルは、TEIDと両方向のカウンタで見る。');ev(1,'up');ev(2.4,'dn');ev(3.6,'up');ev(9,'tick');

// ============ 6. 制御は成功、データだけ止まる
scene(16,'制御は成功、データだけ止まる',TAG,(u,d,t)=>{K.bg('grid',t);
  cs_zones(1);cs_base(.5);
  cs_nodes({pc:1,pd:1});
  const ph=u<7?0:u<10?1:2; // 0 GTP-U / 1 戻り経路 / 2 ファイアウォール
  ['cellMme','s6a','mmeGw','uuC'].forEach(n=>K.link(CS_L[n],CS_C,{k:seg(u,.4,1.6),a:.9,lw:3}));
  [['uuD'],['s1u'],['s5'],['out']].forEach(([n])=>K.link(CS_L[n],CS_D,{k:seg(u,.4,1.6),a:.4,lw:3}));
  const ck=seg(u,1.8,2.6);check(330,330,26,GREEN,ck);check(730,266,26,GREEN,ck);check(220,420,24,GREEN,ck);
  K.stamp('制御ログは、成功',1090,340,GREEN,seg(u,2.6,3.4),{size:24});
  K.firewall(1025,480,{s:.5,k:1,t,a:seg(u,3.6,4.2)});
  // 止まる場所の候補
  const st=seg(u,4.6,5.2);
  if(u>4.6){
    const live=ph===0?[CS_L.uuD]:ph===1?[CS_L.uuD,CS_L.s1u,CS_L.s5,CS_L.out]:[CS_L.uuD,CS_L.s1u,CS_L.s5];
    live.forEach(p=>K.flowDots(p,t,CS_D,{n:3,speed:.3,r:5,a:st}));
    const sp=ph===0?[437,480]:ph===1?[1040,512]:[1025,440];
    K.cross(sp[0],sp[1],34,RED,st);}
  const cand=[['GTP-U',430],['戻り経路',770],['ファイアウォール',1060]];
  cand.forEach((c,i)=>{const on=u>4.6&&i===ph;pill(c[0],c[1],585,on?RED:DIM,{size:18,a:seg(u,4.2,4.8)*(on?1:.55)})});
  pill('止まる場所の例',640,545,DIM,{size:16,a:seg(u,4.2,4.8)});
  pill('まず、どちらの面の話かを分ける',640,665,GOLD,{size:20,a:seg(u,12.6,13.4)});
  },'tense');
cap(.4,3.6,'制御のログは、成功している。');
cap(3.8,8.2,'それでも、実データだけが止まることがある。');
cap(8.4,12.4,'GTP-U、戻り経路、ファイアウォールなどで。');
cap(12.6,15.8,'だから、まず「どちらの面か」を分ける。');ev(2,'ok');ev(2.8,'big');ev(5,'buzz');ev(7.2,'no');ev(10.2,'no');

// ============ 7. 無線区間の入口
scene(15,'無線区間の入口',TAG,(u,d,t)=>{K.bg('grid',t);
  K.steps(640,150,1160,[{label:['車両の','アンテナ']},{label:'同軸'},{label:'モデム'},{label:'周波数帯'},{label:['基地局の','セル']}],seg(u,.6,5.4)*5,{t});
  K.phone(190,440,{s:1.2,bars:4,label:'受信強度',sub:'十分',a:seg(u,5.6,6.2)});
  pill('強さは十分。それでも…',760,258,BLUE,{size:19,a:seg(u,5.8,6.4)});
  K.checklist(470,295,560,[{label:'干渉',ng:true},{label:'送信側の不良',ng:true},{label:'混雑',ng:true},{label:'対応バンドの不足',ng:true},{label:'網の選択条件',ng:true}],seg(u,7,12)*5,{rowH:56});
  K.cross(300,400,40,RED,seg(u,12,12.6));
  pill('接続に失敗し得る',190,570,RED,{size:18,a:seg(u,12,12.6)});
  },'cool');
cap(.4,5.6,'無線区間の入口は、アンテナから基地局のセルまで。');
cap(5.8,10.4,'受信強度が十分でも、接続に失敗し得る。');
cap(10.6,14.6,'干渉、混雑、対応バンドの不足、網の選択条件など。');ev(1,'tick');ev(2,'tick');ev(3,'tick');ev(4,'tick');ev(12,'no');

// ============ 8. 指標
scene(13,'RSRP・RSRQ・SINR',TAG,(u,d,t)=>{K.bg('grid',t,{dim:.2});
  const vs=[.86,.58,.18],nm=['RSRP','RSRQ','SINR'],ds=['信号の強さ','品質','信号と干渉・雑音の関係'];
  vs.forEach((v,i)=>{const px=240+i*400,a=seg(u,.3+i*3.8,1+i*3.8);
    if(a>0){K.gauge(px,330,120,v*ease(seg(u,.8+i*3.8,2.4+i*3.8)),nm[i],{rev:true,a});pill(ds[i],px,470,[GREEN,GOLD,RED][i],{size:18,a:seg(u,2+i*3.8,2.6+i*3.8)})}});
  pill('一つの値だけで「通信は正常」と決めない',640,600,GOLD,{size:21,a:seg(u,9.2,10)});
  txt('図は説明用のイメージ',1240,700,14,DIM,{al:'right'});
  },'cool');
cap(.4,4.6,'RSRPは信号の強さ。RSRQは品質。');
cap(4.8,8.6,'SINRは、信号と干渉・雑音の関係。');
cap(8.8,12.8,'一つの値だけで、「通信は正常」とは決めない。');ev(1.6,'tick');ev(5.4,'tick');ev(9.4,'ping');

// ============ 9. 認証：秘密は送らない
scene(15,'認証：同じ秘密を知っているか',TAG,(u,d,t)=>{K.bg('desk',t,{ground:false});
  K.sim(200,440,{label:'SIM',sub:'端末の中',a:seg(u,.2,.8)});
  K.cell(640,440,{s:.8,label:'基地局',a:seg(u,.4,1)});
  K.node(1080,440,260,80,'HSS／AuC',{icon:'db',col:CS_C,sub:'ホーム側',a:seg(u,.4,1)});
  keyIcon(200,290,60,GOLD,seg(u,1.2,1.8));keyIcon(1080,290,60,GOLD,seg(u,1.2,1.8));
  K.link([[270,290],[1010,290]],GOLD,{k:seg(u,1.8,3),dots:3,t});
  pill('同じ秘密を知っている',640,290,GOLD,{size:19,a:seg(u,3,3.8)});
  const L1=[[270,440],[585,440]],L2=[[695,440],[950,440]];
  K.link(L1,CS_C,{k:seg(u,5.6,6.6)});K.link(L2,CS_C,{k:seg(u,6,7)});
  if(u>7){[L1,L2].forEach(p=>{K.flowDots(p.map(q=>[q[0],q[1]-8]),t,CS_C,{n:3,r:4,a:seg(u,7,7.6)});K.flowDots(p.map(q=>[q[0],q[1]+8]),t,TEAL,{n:3,r:4,rev:true,a:seg(u,7,7.6)})})}
  pill('チャレンジ',430,395,GOLD,{size:17,a:seg(u,6.6,7.2)});pill('応答',430,490,TEAL,{size:17,a:seg(u,7,7.6)});
  keyIcon(640,560,56,GOLD,seg(u,9.6,10.2));K.cross(640,560,56,RED,seg(u,10.4,11));
  pill('長期秘密鍵を、毎回無線で送るわけではない',640,640,RED,{size:19,a:seg(u,10.8,11.6)});
  },'cool');
cap(.4,5.4,'AKAは、端末とホーム側が、同じ秘密を知っているかの確認。');
cap(5.6,9.2,'確認は、チャレンジと応答で行う。');
cap(9.4,14.6,'長期秘密鍵を、毎回無線で送るわけではない。');ev(1.6,'tick');ev(6.6,'up');ev(7.4,'dn');ev(10.6,'no');

// ============ 10. 認証の落とし穴
scene(16,'成功は、どの段階の成功か',TAG,(u,d,t)=>{K.bg('grid',t);
  K.node(400,130,240,70,'MME',{icon:'operator',col:CS_C,a:seg(u,.2,.8)});K.node(880,130,240,70,'HSS／AuC',{icon:'db',col:CS_C,a:seg(u,.2,.8)});
  K.link([[520,130],[760,130]],CS_C,{k:seg(u,.8,1.6),dots:3,t});pill('AIR／AIA',640,92,CS_C,{size:17,a:seg(u,1.4,2)});
  check(640,172,26,GREEN,seg(u,2.2,2.8));
  const cur=1+seg(u,6,7)*0;
  K.steps(640,360,1160,[{label:['網がベクタを','返した']},{label:['端末がAUTNを','受け入れた']},{label:['網が応答を','受け入れた']},{label:['セキュリティ','設定を終えた']}],seg(u,3,5)*1.001+ (u>4.6?0:0),{t});
  [1,2,3].forEach(i=>K.badge('?',190+i*300,270,GOLD,{r:18,a:seg(u,6,6.8)}));
  pill('ここまでの成功で',640,490,GOLD,{size:19,a:seg(u,8.4,9)});
  pill('「SIMの秘密は絶対に問題ない」は早い',640,560,RED,{size:21,a:seg(u,10.6,11.4)});
  K.stamp('早い結論',1080,200,RED,seg(u,11.4,12.2),{size:28});
  },'tense');
cap(.4,5.8,'網がベクタを返しても、端末が答えたとは限らない。');
cap(6,10.4,'端末が受け入れ、網が応答を受け入れ、設定を終える。');
cap(10.6,15.6,'「AIR/AIAが成功だから安心」は、早い。');ev(2.4,'ok');ev(6.2,'tick');ev(11.5,'buzz');

// ============ 11. 5G と別の基盤
scene(16,'5Gでも、分け方は同じ',TAG,(u,d,t)=>{K.bg('grid',t);
  const s=(a,b)=>seg(u,a,b),o4=1-s(4.2,5),o5=s(4.6,5.4);
  K.zone(40,380,400,230,'RAN：電波を扱う',BLUE,{});K.zone(470,120,520,500,'コア：加入者と接続を管理',BLUE,{});
  K.tcu(110,480,{s:.8,label:'車載機'});
  K.cell(330,480,{s:.8,label:'基地局',sub:'eNodeB',a:o4});K.cell(330,480,{s:.8,label:'基地局',sub:'gNodeB',a:o5});
  K.cloud(1160,480,{s:.9,label:'外部網'});
  K.link([[158,462],[284,462]],CS_C,{});K.link([[158,498],[284,498]],CS_D,{});
  K.link([[330,432],[330,190],[455,190]],CS_C,{});K.link([[376,480],[625,480]],CS_D,{});K.link([[815,480],[1090,480]],CS_D,{});
  K.node(570,190,230,70,'MME',{icon:'operator',col:CS_C,sub:'登録・モビリティ',a:o4});K.node(570,190,230,70,'AMF',{icon:'operator',col:CS_C,sub:'登録・モビリティ',a:o5});
  K.node(880,190,200,70,'HSS／AuC',{icon:'db',col:CS_C,sub:'加入者・認証',a:o4});K.node(880,190,200,70,'UDM等',{icon:'db',col:CS_C,sub:'AUSFなど',a:o5});
  K.node(720,480,260,70,'S-GW／P-GW',{icon:'router',col:CS_D,sub:'データの道',a:o4});
  K.node(720,480,190,70,'UPF',{icon:'router',col:CS_D,sub:'データを転送',a:o5});
  const sy=480-150*ease(s(5.6,7));
  K.node(720,sy,190,70,'SMF',{icon:'gear',col:CS_C,sub:'セッション管理',a:s(5.4,5.9)});
  const nk=s(7,8);K.link([[720,sy+35],[720,445]],CS_C,{k:nk,a:nk});pill('N4',790,395,CS_C,{size:17,a:s(7.4,8)});
  pill('一対一の置き換えではない',880,128,GOLD,{size:17,a:s(5.4,6.2)});
  pill('制御と転送を分ける',560,395,BLUE,{size:17,a:s(8,8.8)});
  const z=s(11,11.8);
  if(z>0){K.zone(1040,150,220,190,'別の基盤',BLUE,{a:z});K.node(1150,255,180,70,'IMS',{icon:'mail',col:BLUE,sub:'SMSC',a:z});
    pill('5Gのデータ登録だけでは、音声・SMSの成立は分からない',640,665,GOLD,{size:19,a:s(12.4,13.2)})}
  },'cool');
cap(.4,5.6,'5Gでは、役割が分かれます。一対一の置き換えではない。');
cap(5.8,10.8,'SMFがセッションを管理し、UPFがデータを転送する。');
cap(11,15.6,'音声とSMSは別の基盤。データ登録だけでは分からない。');ev(5,'tick');ev(6,'whoosh');ev(7.4,'ping');ev(11.2,'tick');

// ============ 12. つなぎ目の表
scene(15,'つなぎ目の、問い合わせの言い方',TAG,(u,d,t)=>{K.bg('paper',t);
  const row=Math.min(3,Math.floor(Math.max(0,u-1.4)/2.4));
  K.table(90,100,{cols:[{label:'面',w:100,al:'c'},{label:'区間',w:210},{label:'運ぶもの',w:380},{label:'問い合わせの言い方',w:410}],
    rows:[[{s:'両方',col:BLUE},'LTE Uu／5G NR Uu','無線、RRC、NASの運搬','セルとRAT、原因値、UTC時刻を対にする'],
      [{s:'制御',col:CS_C},'S6a','MMEとHSSの加入者・認証（Diameter）','AIR/AIAとULR/ULAを分ける'],
      [{s:'データ中心',col:CS_D},'S1-U／S5・S8','LTEのGTP-U等','トンネル、TEID、両方向カウンタ'],
      [{s:'両方',col:BLUE},'N2／N3／N4／N6','アクセス制御／データ／UPF制御／出口','AMF・SMF・UPF・戻り経路を対応づける']],
    k:seg(u,.6,4.2)*4,hl:u>1.4?[[row,-1,[BLUE,CS_C,CS_D,BLUE][row]]]:[],rowH:70,size:17,hsize:17,col:BLUE});
  pill('同じ原因値に、複数の原因が対応し得る',640,540,GOLD,{size:19,a:seg(u,11,11.8)});
  pill('原因値だけで、責任企業を断定しない',640,600,GOLD,{size:19,a:seg(u,12,12.8)});
  },'cool');
cap(.4,5.6,'区間ごとに、運ぶものと、問い合わせの言い方がある。');
cap(5.8,10.8,'S6aではAIR/AIAとULR/ULAを分けて問い合わせる。');
cap(11,14.8,'同じ原因値でも、原因は複数あり得る。');ev(1.6,'tick');ev(4,'tick');ev(6.4,'tick');ev(8.8,'tick');

// ============ 13. まとめ
scene(12,'',TAG,(u,d,t)=>{K.bg('grid',t,{dim:.2});K.recap(u,['「見える」と「許可された」は別の話','制御の面と、データの面に分けて見る','制御が成功でも、実データだけ止まる','認証は段階で区切る。原因値は証拠とセット'],{col:BLUE,t0:.6,step:1.3})},'bright');
cap(.5,5.8,'まず、どちらの面の話かを分ける。');
cap(6.2,11.6,'分ければ、次に見る場所が決まります。');ev(.8,'tick');ev(2.1,'tick');ev(3.4,'tick');ev(4.7,'ok');

// ============ 14. しめ
scene(14,'',TAG,(u,d,t)=>endcard(u,t,'制御とデータ、まず分ける。','2つの面で見ると、見る場所が決まる'),'bright');
cap(.8,7,'制御とデータ、どちらの面か。それが、最初の切り分けです。');ev(2,'big');
