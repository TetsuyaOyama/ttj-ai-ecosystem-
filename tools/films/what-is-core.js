// コアネットワークとは何か — 無線の奥で、回線を成り立たせるもの（コアネットワーク講義 第1章）
// 筋：スマホでウェブを開く 1 回。端末が話せるのは基地局だけ。その奥で、だれが「つないでよい」と決めているのか。
const TAG=['WHAT IS THE CORE',GOLD];
const WC={ue:TEAL,ran:BLUE,core:GOLD,ext:GREEN,cp:'#F2A65A',up:'#6FC8F0'};

// 場面の右下の小さな注記
function wc_note(s,a){txt(s,1240,700,14,DIM,{al:'right',a})}
// 上に出す見出しの札
function wc_head(s,col,a){pill(s,640,46,col,{size:20,a})}
// 領域の下に置く説明（複数行）
function wc_lines(arr,px,py,col,a,size){size=size||18;arr.forEach((s,i)=>txt(s,px,py+i*30,size,i===0?col:INK,{w:i===0?800:500,a}))}

// ============================================================ 1. 題
scene(6,'',TAG,(u,d,t)=>{K.bg('night',t);
  K.phone(190,500,{s:1.2,a:seg(u,.2,.8),bars:3});K.cell(500,500,{s:1.2,a:seg(u,.4,1)});
  K.rack(840,500,{s:1.2,t,a:seg(u,.6,1.2)});K.cloud(1110,500,{s:1.2,a:seg(u,.8,1.4)});
  K.link([[260,500],[430,500]],TEAL,{k:seg(u,1.4,2.4),arrow:1});K.link([[570,500],[760,500]],BLUE,{k:seg(u,2.2,3.2),arrow:1});K.link([[920,500],[1030,500]],GOLD,{k:seg(u,3,3.8),arrow:1});
  K.flowDots([[260,500],[430,500],[570,500],[760,500],[920,500],[1030,500]],t,GOLD2,{n:7,a:seg(u,3.8,4.4)});
  title('コアネットワークとは何か','無線の奥で、回線を成り立たせるもの',seg(u,.4,1.4),{y:210,size:72,k:'コアネットワーク講義 第1章',kc:GOLD})},'cool');
cap(.6,5.8,'スマホの電波の、いちばん奥。そこで、何が決まっているのか。');ev(.5,'ping');ev(3,'whoosh');

// ============================================================ 2. つかみ（具体の困りごと）
scene(15,'基地局までは、見える。その奥は？',TAG,(u,d,t)=>{K.bg('night',t,{dim:.1});
  const a1=seg(u,.2,.8);
  K.phone(140,430,{s:1.3,label:'スマホ',sub:'ウェブを開く',a:a1,bars:4});K.cell(470,430,{s:1.3,label:'基地局',sub:'話せる相手は、ここだけ',a:a1});
  K.rings(140,430,t,TEAL,{a:seg(u,.8,1.4),max:80,clip:[90,380,100,100]});
  K.link([[215,430],[390,430]],TEAL,{k:seg(u,1,2),arrow:1});
  const gp=seg(u,2.4,4.6);if(gp>0&&gp<1){const q=along([[215,430],[540,430]],ease(gp));circ(q[0],q[1],9,GOLD2,{glow:GOLD2,blur:22});circ(q[0],q[1],4,'#fff');pill('ウェブを開きたい',q[0],q[1]-96,GOLD,{size:17,a:Math.min(1,gp*6)})}
  // 奥はもやの中
  const f=seg(u,5,6);K.zone(640,170,590,420,'基地局の奥',GOLD,{fill:'rgba(217,184,74,.06)',a:f});
  K.badge('?',935,380,GOLD,{r:46,fill:1,a:f*(.75+.25*Math.sin(t*3))});
  const q1=seg(u,7,7.8),q2=seg(u,9.2,10);
  pill('この人は誰で、つないでよいのか',935,230,GOLD,{size:19,a:q1});pill('どこへ、どんな品質でつなぐのか',935,520,GOLD,{size:19,a:q2});
  K.link([[535,430],[660,430]],GOLD,{dim:1,a:f});
  const e=seg(u,11.4,12.2);pill('決めているのは、基地局の奥の「コア」',640,640,GOLD,{size:22,a:e});K.burst(640,640,seg(u,11.4,12.1),GOLD,{r:70,n:14})},'cool');
cap(.5,6,'スマホが話しかけられるのは、基地局だけ。');
cap(6.4,11,'「誰なのか」「どこへつなぐのか」を決めるのは、その奥です。');
cap(11.4,14.6,'それが、コアネットワークです。');ev(2.6,'up');ev(5.4,'tick');ev(7,'ping');ev(9.2,'ping');ev(11.5,'big');

// ============================================================ 3. 三つの領域
scene(16,'携帯電話網の三つの領域',TAG,(u,d,t)=>{K.bg('grid',t);
  const z1=seg(u,.3,1),z2=seg(u,6.6,7.4),z3=seg(u,11.6,12.4);
  K.zone(40,100,380,330,'無線アクセス網（RAN）',WC.ran,{a:z1,fill:'rgba(127,168,245,.05)'});
  K.zone(450,100,380,330,'コアネットワーク',WC.core,{a:z2,fill:'rgba(217,184,74,.07)'});
  K.zone(860,100,380,330,'外部網',WC.ext,{a:z3,fill:'rgba(143,211,166,.05)'});
  K.phone(115,260,{s:.95,a:z1,bars:4,label:'端末'});K.cell(330,260,{s:.95,a:z1,label:'基地局'});
  K.link([[170,260],[285,260]],TEAL,{k:seg(u,1,1.8),a:z1});
  K.rack(640,250,{s:1.1,t,a:z2,label:'コア'});K.cloud(1050,260,{s:1.2,a:z3,label:'ネット'});
  K.link([[385,260],[560,260]],WC.ran,{k:seg(u,6.8,7.6),a:z2,arrow:1});K.link([[720,260],[960,260]],WC.core,{k:seg(u,11.8,12.6),a:z3,arrow:1});
  if(u>12.8)K.flowDots([[170,260],[285,260],[385,260],[560,260],[720,260],[960,260]],t,GOLD2,{n:8,a:seg(u,12.8,13.4)});
  const l1=seg(u,2,2.8),l2=seg(u,8,8.8),l3=seg(u,12.4,13.2);
  wc_lines(['電波で端末とつながる','基地局の集まり','4G：E-UTRAN（eNodeB）','5G：NG-RAN（gNB）'],230,480,WC.ran,l1);
  wc_lines(['認証・位置の管理・通信路の設定','ポリシーと課金・外部網への出入口','4G：EPC','5G：5GC'],640,480,WC.core,l2,17);
  wc_lines(['端末が最後に使いたい相手','インターネット','企業の閉域網','音声・メッセージの IMS'],1050,480,WC.ext,l3);
  const pk=seg(u,9.2,10);if(pk>0){rr(446,114,388,320,18,{stroke:GOLD,lw:3,glow:GOLD,a:pk});pill('この資料の主役',640,150,GOLD,{size:18,a:pk,fill:'rgba(40,30,4,.95)'})}
  },'cool');
cap(.5,6.4,'データは、三つの領域を通る。まず、電波で端末とつながる、基地局の集まり。');
cap(6.8,11.8,'まん中が、認証や通信路の設定を受け持つ、コア。');
cap(12.2,15.8,'その先が、使いたい相手のいる外部網。');ev(.6,'tick');ev(7,'tick');ev(9.4,'big');ev(12.4,'tick');

// ============================================================ 4. 役割分担（matrix＋ハンドオーバーの協力）
scene(15,'無線は RAN、誰とどうつなぐかはコア',TAG,(u,d,t)=>{K.bg('paper',t);
  const rows=['電波の割り当て','無線区間の暗号化・再送','加入者の認証','接続を許すかの判断','位置の把握','通信路（セッション）の設定'];
  const kk=seg(u,.8,6.5)*6;
  K.matrix(40,110,{rows,cols:['RAN','コア'],cells:[[1,0],[1,0],[0,1],[0,1],[0,1],[0,1]],k:kk,colW:110,labW:330,rowH:62,colors:[WC.ran,WC.core],legend:false});
  // 右：基地局とコア
    K.zone(760,110,470,470,'ハンドオーバーのとき',DIM,{a:seg(u,.4,1),tabW:300});
  const hv=seg(u,7.4,8);
  K.cell(880,220,{s:.95,label:'基地局 A',a:seg(u,.6,1.2),on:u<2.2?1:(u<10.4?1:.5)});K.cell(1110,220,{s:.95,label:'基地局 B',a:seg(u,.6,1.2),on:u<2.2?1:(u<10.4?.5:1)});
  K.rack(995,480,{s:1,label:'コア',t,a:seg(u,.6,1.2),on:u<2?.35:1});
  const mv=ease(seg(u,9,10.6));
  K.phone(880+230*mv,352,{s:.7,a:hv,bars:3});
  const toB=seg(u,10.6,11.2);
  K.link([[880,262],[880+(995-880)*.4,330],[995,432]],GOLD,{k:seg(u,8.4,9.2),a:(1-toB)});
  K.link([[1110,262],[1110-(1110-995)*.4,330],[995,432]],GOLD,{k:toB,a:toB,arrow:1});
  pill('RAN：無線の移動を実行',995,160+0,WC.ran,{size:16,a:seg(u,9.4,10)*(1-seg(u,12.6,12.9)),fill:'rgba(6,12,24,.95)'});
  pill('コア：通信路を付け替え',995,545+30,WC.core,{size:16,a:seg(u,11,11.6)});
  if(u>6.6){pill('無線のことは RAN、誰とどうつなぐかはコア',400,640,GOLD,{size:20,a:seg(u,6.6,7.4)})}
  wc_note('基地局 A・B は説明用の例',seg(u,.6,1.2));
  },'cool');
cap(.5,6.6,'電波や再送は、無線側の仕事。認証や接続の判断は、コアの仕事。');
cap(6.8,10.2,'基地局を移るときは、両方が協力します。');
cap(10.4,14.8,'無線の移動は無線側、通信路の付け替えはコア。');ev(1.2,'tick');ev(2.4,'tick');ev(3.6,'tick');ev(5,'tick');ev(10.6,'whoosh');ev(11.4,'ok');

// ============================================================ 5. 制御プレーンとユーザープレーン
scene(15,'二つの流れ：合図とデータ',TAG,(u,d,t)=>{K.bg('grid',t);
  const a1=seg(u,.2,.8);
  K.phone(110,360,{s:1,a:a1,label:'端末',bars:4});K.cell(330,360,{s:1,a:a1,label:'基地局'});
  K.link([[165,360],[285,360]],TEAL,{k:seg(u,.6,1.2),a:a1});
  K.zone(520,110,700,500,'コアネットワーク',GOLD,{a:seg(u,1,1.6),fill:'rgba(217,184,74,.05)'});
  K.node(670,230,250,76,'制御プレーン',{icon:'gear',col:WC.cp,sub:'接続・認証・移動',led:GREEN,a:seg(u,1.4,2),hit:seg(u,2,2.8)});
  K.node(670,490,250,76,'ユーザープレーン',{icon:'router',col:WC.up,sub:'利用者のデータ',led:GREEN,a:seg(u,5.6,6.2),hit:seg(u,6.2,7)});
  K.cloud(1130,490,{s:.9,a:seg(u,5.6,6.2),label:'外部網'});
  const L1=[[385,360],[440,360],[440,230],[545,230]],L2=[[385,360],[440,360],[440,490],[545,490]],L3=[[795,490],[1060,490]];
  K.link(L1,WC.cp,{k:seg(u,2.4,3.2),a:1});K.link(L2,WC.up,{k:seg(u,6.4,7.2),a:1});K.link(L3,WC.up,{k:seg(u,6.8,7.6)});
  K.flowDots(L1,t,WC.cp,{n:2,speed:.14,a:seg(u,3.2,3.8),r:6});
  K.flowDots(L2,t,WC.up,{n:6,speed:.3,a:seg(u,7.6,8.2),r:4});K.flowDots(L3,t,WC.up,{n:6,speed:.3,a:seg(u,7.6,8.2),r:4});
  const p1=seg(u,3.8,4.6),p2=seg(u,8.2,9);
  pill('量は少ない。でも、成否を左右する',1000,230,WC.cp,{size:18,a:p1});
  pill('量が多い。速度と遅延が品質',930,425,WC.up,{size:18,a:p2});
  const s=seg(u,10.4,11.2);if(s>0){pill('別の装置・別のプロトコルで扱う',900,350,GOLD,{size:20,a:s,fill:'rgba(40,30,4,.95)'});K.burst(860,350,seg(u,10.4,11.1),GOLD,{r:56,n:12})}
  wc_note('粒の数は説明用のイメージ',seg(u,7.6,8.2));
  },'cool');
cap(.5,6.6,'通信網を流れるものは二種類。つなぐための合図と、利用者のデータ。');
cap(6.8,12,'合図は少ないが、成否を左右する。データは多く、速さが品質になる。');
cap(12.2,14.8,'この二つは、別々に扱います。');ev(2.4,'up');ev(3.4,'tick');ev(6.4,'whoosh');ev(8.4,'tick');ev(10.6,'big');

// ============================================================ 6. 4G と 5G の装置
scene(15,'制御・データ・加入者データを担う装置',TAG,(u,d,t)=>{K.bg('grid',t);
  const za=seg(u,.2,.8);
  K.zone(40,100,570,540,'4G のコア（EPC）',BLUE,{a:za,fill:'rgba(127,168,245,.05)'});K.zone(670,100,570,540,'5G のコア（5GC）',GREEN,{a:za,fill:'rgba(143,211,166,.05)'});
  const R=[{y:250,l:'制御プレーン',c:WC.cp,t0:1},{y:410,l:'ユーザープレーン',c:WC.up,t0:6},{y:570,l:'加入者データ',c:GOLD,t0:11}];
  R.forEach(r=>{const a=seg(u,r.t0,r.t0+.7);txt(r.l,70,r.y,17,r.c,{al:'left',w:800,a});txt(r.l,700,r.y,17,r.c,{al:'left',w:800,a})});
  const n=(x,y,nm,sub,c,t0,icon)=>K.node(x,y,300,76,nm,{icon,col:c,sub,led:GREEN,a:seg(u,t0,t0+.7),hit:seg(u,t0+.7,t0+1.5)});
  n(440,250,'MME','移動管理・認証など',WC.cp,1.4,'operator');n(1070,250,'AMF／SMF','登録・移動／セッション管理',WC.cp,2.6,'operator');
  n(440,410,'S-GW／P-GW','GTP-U でデータを転送',WC.up,6.4,'router');n(1070,410,'UPF','GTP-U でデータを転送',WC.up,7.6,'router');
  n(440,570,'HSS','加入者データ',GOLD,11.4,'db');n(1070,570,'UDM','データの実体は UDR',GOLD,12.6,'db');
  },'cool');
cap(.5,5.4,'制御を担うのは、4G の MME、5G の AMF や SMF。');
cap(5.8,10.4,'データ運びは、S-GW・P-GW と、5G の UPF。');
cap(10.8,14.6,'加入者データは、HSS。5G は UDM。');ev(1.5,'tick');ev(2.7,'tick');ev(6.5,'tick');ev(7.7,'tick');ev(11.5,'tick');ev(12.7,'tick');

// ============================================================ 7. NAS：基地局は通り抜けさせるだけ
scene(15,'端末とコアの直接のやりとり（NAS）',TAG,(u,d,t)=>{K.bg('room',t,{dim:.3});
  const a1=seg(u,.2,.8);
  K.phone(150,400,{s:1.2,a:a1,label:'端末',bars:4});K.cell(520,400,{s:1.4,a:a1,label:'基地局'});K.server(930,400,{s:1.3,a:a1,t,label:'MME／AMF',sub:'網への窓口'});
  K.link([[220,400],[440,400]],TEAL,{k:seg(u,.8,1.6),a:a1});K.link([[600,400],[840,400]],GOLD,{k:seg(u,.8,1.6),a:a1});
  pill('AS：端末と基地局の無線の制御',330,500,TEAL,{size:16,a:seg(u,1.6,2.2)});
  // 要求の文
  pill('Attach したい',200,250,GOLD,{size:18,a:seg(u,2.2,2.8)*(1-seg(u,9.6,10))});pill('このセッションを作りたい',200,300,GOLD,{size:18,a:seg(u,2.8,3.4)*(1-seg(u,9.6,10))});
  // 手紙
  const p=ease(seg(u,3.8,5.6))*.47+ease(seg(u,8,10))*.53;
  const q=along([[210,400],[520,400],[880,400]],p);
  const hold=seg(u,5.6,6)*(1-seg(u,7.6,8));
  if(hold>0)K.spot(520,400,150,.6*hold);
  K.cell(520,400,{s:1.4,label:'基地局'});
  if(p>0&&p<1){K.mail(q[0],q[1]-6,{s:.62});pill('NAS',q[0]+66,q[1]-40,GOLD,{size:16,a:Math.min(1,p*8)})}
  if(p>=1)K.mail(930,330,{s:.62,dot:1});
  const e=seg(u,6,6.8)*(1-seg(u,8.4,8.8));if(e>0){K.eye(520,255,{s:.8,look:Math.sin(u*3)*.5,a:e});K.cross(520,255,46,RED,e);pill('中身は解釈しない',520,545,GOLD,{size:19,a:e})}
  const f=seg(u,10.2,11);if(f>0){K.burst(930,400,f,GREEN,{r:70});pill('NAS の宛先は、基地局ではない',700,600,GREEN,{size:20,a:f})}
  },'cool');
cap(.5,6.6,'端末は、「つなぎたい」という要求を、コアの窓口に直接送ります。これが NAS。');
cap(7,12,'基地局は通り抜けさせるだけ。中身は解釈しません。');ev(2.4,'tick');ev(4,'whoosh');ev(6,'tick');ev(8.2,'whoosh');ev(10.2,'ok');

// ============================================================ 8. 加入者データ：頭脳の材料
scene(16,'なぜ「網の頭脳」なのか',TAG,(u,d,t)=>{K.bg('desk',t,{dim:.35,ground:false});
  txt('すべての接続は、加入者データで判断される',640,52,26,GOLD,{w:800,a:seg(u,.2,.8)});
  K.db(190,360,{s:1.6,label:'加入者データ',sub:'HSS／UDM',a:seg(u,.2,.8)});
  const rows=[{y:170,n:'誰か',s:'識別子',v:'IMSI（4G）／SUPI（5G）',w:'端末が最初に網へ示す（または一時的な別名）',c:TEAL,t0:1.6},{y:360,n:'本物か',s:'認証情報',v:'SIM と網が共有する秘密鍵 K',w:'K 自体は流れない。計算結果の照合で確かめる',c:GREEN,t0:6},{y:550,n:'何が許されるか',s:'契約',v:'APN／DNN・速度の上限・既定の QoS',w:'この内容が、作るセッションの性質を決める',c:GOLD,t0:11}];
  rows.forEach((r,i)=>{const a=seg(u,r.t0,r.t0+.7);
    K.link([[290,360],[360,360],[360,r.y],[430,r.y]],r.c,{k:a,a:1,arrow:1});
    rr(430,r.y-62,790,124,16,{fill:'rgba(8,16,30,.94)',stroke:r.c,lw:2.5,a,glow:r.c,blur:10});
    K.badge(i+1,470,r.y,r.c,{r:20,fill:1,a});
    txt(r.n,520,r.y-30,26,r.c,{al:'left',w:900,a});txt('（'+r.s+'）',520+tw(r.n,26,900)+8,r.y-30,18,DIM,{al:'left',a});
    txt(r.v,520,r.y+6,21,INK,{al:'left',w:700,a});txt(r.w,520,r.y+40,17,DIM,{al:'left',a});
    K.burst(430,r.y,seg(u,r.t0+.5,r.t0+1.2),r.c,{r:40,n:10});
  });
  // K は流れない
  const kk=seg(u,7.2,8);if(kk>0){keyIcon(1165,355,34,GREEN,kk);txt('流れない',1165,392,15,GREEN,{w:800,a:kk})}
  },'cool');
cap(.5,6,'コアが頭脳と呼ばれるのは、接続のたびに加入者データで判断するから。');
cap(6.4,10.6,'鍵Kは流さず、計算結果の照合で本物か確かめる。');
cap(11,15.6,'契約の内容が、つくる通り道の性質を決める。');ev(1.8,'tick');ev(6.2,'tick');ev(8.6,'no');ev(11.2,'tick');

// ============================================================ 9. 位置とページング
scene(14,'居場所を覚えているのは、コアだけ',TAG,(u,d,t)=>{K.bg('night',t,{dim:.15});
  const a1=seg(u,.2,.8);
  K.rack(640,140,{s:1,t,a:a1,label:'コア'});
  const ZX=[60,470,880],NM=['エリア A','エリア B','エリア C'];
  ZX.forEach((zx,i)=>{const on=i===1;K.zone(zx,300,340,300,NM[i],on?GOLD:DIM,{a:a1,fill:on?'rgba(217,184,74,.07)':null});K.cell(zx+170,430,{s:.95,a:a1,label:'基地局',on:on?1:.55});
    if(!on)K.link([[640,206],[zx+170,370]],DIM,{dim:1,a:a1*.7})});
  // コアが覚える
  const m=seg(u,1.4,2.2);pill('例：この人は、エリア B にいる',380,160,GOLD,{size:19,a:m,fill:'rgba(40,30,4,.95)'});
  const wk=seg(u,9,9.6);
  K.phone(700,548,{s:.8,a:a1,bars:wk>0?4:1,on:.5+.5*wk});if(wk<=0)zz(745,520,u);
  // 着信
  const dp=seg(u,3.6,5.4);if(dp>0&&dp<1){const q=along([[1180,160],[740,160]],ease(dp));circ(q[0],q[1],9,BLUE,{glow:BLUE,blur:20});circ(q[0],q[1],4,'#fff');pill('着信',q[0],q[1]-34,BLUE,{size:17,a:Math.min(1,dp*6)})}
  if(dp>=1)K.burst(730,160,seg(u,5.4,6.1),BLUE,{r:50});
  const pg=seg(u,6,6.4);if(pg>0&&u<9.6){K.link([[640,206],[640,372]],GOLD,{k:seg(u,6,7),arrow:1});K.rings(640,430,t,GOLD,{n:3,max:130,a:seg(u,7,7.4)*(1-seg(u,9.6,10)),clip:[600,380,80,100]});K.cell(640,430,{s:.95,label:'基地局'});pill('呼び出し（ページング）',752,345,GOLD,{size:17,a:seg(u,7,7.6)*(1-seg(u,9.6,10))})}
  if(wk>0){K.burst(700,548,wk,GREEN,{r:50});pill('応えた',820,548,GREEN,{size:18,a:wk})}
  wc_note('エリアの数と配置は説明用の例',seg(u,1.4,2.2));
  },'deep');
cap(.5,5.4,'コアは、端末がいまどのエリアにいるかを、覚えています。');
cap(5.8,13.4,'着信があれば、そのエリアを呼び出せる。無線側はセルごとに動くので、全体を知るのはコアだけ。');ev(3.8,'blip');ev(7,'ping');ev(8,'ping');ev(9,'wake');

// ============================================================ 10. 具体例 ①② 要求・本人確認
const wc_s1=K.seq({x0:40,x1:1240,y0:100,y1:690,num:false,rowH:100,actors:[
  {id:'u',label:'端末',sub:'UE',col:WC.ue,icon:'phone'},
  {id:'r',label:'基地局',sub:'RAN',col:WC.ran,icon:'cell'},
  {id:'c',label:'コア制御',sub:'MME／AMF',col:WC.core,icon:'gear'},
  {id:'d',label:'加入者データ',sub:'HSS／UDM',col:'#F28FB3',icon:'db'}],
 msgs:[
  {t:1,from:'u',to:'r',label:'無線接続と接続要求',note:'電源を入れた端末'},
  {t:3,from:'r',to:'c',label:'要求の転送',note:'中身そのまま'},
  {t:5.4,from:'c',to:'d',label:'加入者情報の照会'},
  {t:7.6,from:'d',to:'c',label:'認証の材料・契約内容',dash:true},
  {t:9.8,from:'c',to:'u',label:'認証のやり取り（NAS）',note:'基地局は通過するだけ'}]});
scene(16,'つながるまで ①②',TAG,(u,d,t)=>{K.bg('grid',t);wc_s1.draw(u,1,{});
  const h1=seg(u,.2,.8)*(1-seg(u,5,5.4)),h2=seg(u,5.2,5.8);
  wc_head('① 接続の要求',GOLD,h1);wc_head('② 本人確認と契約確認',GOLD,h2);
  wc_note('世代を問わない概念図',1)},'cool');
cap(.5,6.4,'電源を入れた端末の要求は、基地局を通って、コアの制御ノードへ。');
cap(6.6,11.6,'コアは加入者データから、認証の材料と契約を取り寄せる。');
cap(11.8,15.6,'そして端末と、お互いが本物かを確かめ合う。');ev(1,'up');ev(3,'up');ev(5.4,'up');ev(7.6,'dn');ev(9.8,'whoosh');

// ============================================================ 11. 具体例 ③④ 通信路とデータ ＋ 落とし穴：遅いときは
const wc_s2=K.seq({x0:60,x1:1220,y0:100,y1:640,num:false,rowH:130,actors:[
  {id:'u',label:'端末',sub:'UE',col:WC.ue,icon:'phone'},
  {id:'r',label:'基地局',sub:'RAN',col:WC.ran,icon:'cell'},
  {id:'c',label:'コア制御',sub:'MME／AMF',col:WC.core,icon:'gear'},
  {id:'p',label:'コアUP',sub:'P-GW／UPF',col:WC.up,icon:'router'},
  {id:'x',label:'外部網',col:WC.ext,icon:'cloud'}],
 msgs:[
  {t:1,from:'c',to:'p',label:'通信路の作成指示',note:'IP アドレスの割当も用意'},
  {t:3,from:'c',to:'r',label:'基地局にも設定',dash:true,note:'トンネルの宛先など'},
  {t:5.4,from:'u',to:'x',label:'ユーザーデータ（トンネル経由）'}]});
scene(16,'つながるまで ③④',TAG,(u,d,t)=>{K.bg('grid',t);wc_s2.draw(u,1,{});
  const h1=seg(u,.2,.8)*(1-seg(u,5,5.4)),h2=seg(u,5.2,5.8);
  wc_head('③ 通信路づくり',GOLD,h1);wc_head('④ 通信',GOLD,h2);
  const e=seg(u,8.6,9.4);if(e>0){const cx=wc_s2.ax('c');K.cross(cx,wc_s2.my(2)+4,30,RED,e);pill('データは、制御を通らない',cx,wc_s2.my(2)+52,RED,{size:17,a:e})}
  const f=seg(u,11.4,12.2);if(f>0){const px=wc_s2.ax('p'),xx=wc_s2.ax('x');rr(px-70,wc_s2.my(2)-46,xx-px+140,100,16,{stroke:GOLD,lw:3,glow:GOLD,a:f});pill('つながったあとが遅い：まず、この側を疑う',(px+xx)/2,wc_s2.my(2)+120,GOLD,{size:20,a:seg(u,12,12.8)})}
  wc_note('世代を問わない概念図',1)},'tense');
cap(.5,6,'次に、データを流す通り道をつくり、基地局にも伝える。');
cap(6.4,11.2,'そのあとのデータは、制御を通らず、トンネルで外へ。');
cap(11.6,15.6,'つながったあとが遅いなら、データ側から疑う。');ev(1,'up');ev(3,'dn');ev(5.4,'whoosh');ev(8.8,'no');ev(11.6,'tick');

// ============================================================ 12. 落とし穴：S-GW／P-GW は「データだけ」ではない
scene(14,'落とし穴：データだけの装置、ではない',TAG,(u,d,t)=>{K.bg('paper',t);
  const a1=seg(u,.2,.8);
  K.zone(40,100,560,520,'4G',BLUE,{a:a1,fill:'rgba(127,168,245,.05)'});K.zone(670,100,570,520,'5G',GREEN,{a:seg(u,6.6,7.2),fill:'rgba(143,211,166,.05)'});
  K.node(320,200,230,70,'MME',{icon:'operator',col:WC.cp,sub:'制御ノード',led:GREEN,a:a1});
  K.node(320,400,280,84,'S-GW／P-GW',{icon:'router',col:WC.up,sub:'制御とデータが同居',led:GREEN,a:seg(u,.6,1.2),hit:seg(u,6,6.8)});
  K.cloud(320,560,{s:.55,a:a1});
  // 制御（GTPv2-C）
  const L1=[[320,236],[320,356]];K.link(L1,WC.cp,{k:seg(u,1.6,2.6),arrow:1});K.flowDots(L1,t,WC.cp,{n:3,a:seg(u,2.6,3.2),speed:.3});
  pill('GTPv2-C：制御',160,296,WC.cp,{size:17,a:seg(u,3,3.6)});
  // データ（GTP-U）
  const L2=[[320,446],[320,524]];K.link(L2,WC.up,{k:seg(u,3.8,4.6),arrow:1});K.flowDots(L2,t,WC.up,{n:4,a:seg(u,4.6,5.2),speed:.4});
  pill('GTP-U：データ',470,486,WC.up,{size:17,a:seg(u,4.8,5.4)});
  // 分かれる
  const mv=ease(seg(u,6.8,9));
  if(u>6.8){const sx=320+(955-320)*mv;
    K.node(sx,400-(130*mv),240,74,'SMF',{icon:'gear',col:WC.cp,sub:'制御',led:GREEN,a:seg(u,6.8,7.4)});
    K.node(sx,400+(70*mv),240,74,'UPF',{icon:'router',col:WC.up,sub:'データ',led:GREEN,a:seg(u,6.8,7.4)})}
  const c1=seg(u,9.6,10.4);pill('CUPS：4G の同居を分けた',320,600,GOLD,{size:18,a:c1,fill:'rgba(40,30,4,.95)'});
  pill('5G は、最初から別の装置',955,600,GREEN,{size:18,a:seg(u,10.4,11.2)});
  },'tense');
cap(.5,6.4,'4G の S-GW や P-GW は、制御のやりとりもする。');
cap(6.8,13.6,'同居を分けたのが CUPS。5G は、最初から SMF と UPF。');ev(1.6,'tick');ev(3.8,'tick');ev(6.8,'whoosh');ev(10.4,'ok');

// ============================================================ 13. まとめ
scene(12,'',TAG,(u,d,t)=>{K.bg('grid',t,{dim:.2});K.recap(u,['基地局は無線、コアは「誰と、どうつなぐか」','合図とデータは、別々の装置で扱う','加入者データを見て、つないでよいか決める','つながったあとが遅いなら、データ側から疑う'],{col:GOLD,t0:.6,step:1.3})},'bright');
cap(.5,5.6,'無線のことは基地局。誰とどうつなぐかは、コア。');
cap(6,11.4,'その判断の材料は、加入者データです。');ev(.8,'tick');ev(2.1,'tick');ev(3.4,'tick');ev(4.7,'ok');

// ============================================================ 14. しめ
scene(14,'',TAG,(u,d,t)=>endcard(u,t,'無線の奥に、回線を決める頭脳がある。','コアネットワークとは何か'),'bright');
cap(.8,7,'基地局の奥で、コアが、つないでよいかを決めている。');ev(2,'big');
