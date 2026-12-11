// NFと役割 — 5Gコアの登場人物（コアネットワーク講義 第15章）
// 筋：1 台のクルマ（UE）が網につながり、データを流すまでに、順に出会う NF を、受け持ちごとに見ていく。
const TAG=['5GC NF',"#8FD3A6"];
const NR={a:GOLD,b:'#F28FB3',c:'#B79CF2',d:'#9FB3D9',g:'#8FD3A6',u:'#F2A65A'};

// 4 つの束
const nr_groups=[
 {t:'接続・移動・セッション',c:NR.a,x:262,y:92,w:490,h:262,n:[['AMF','UEの窓口'],['SMF','司令塔'],['UPF','運ぶ'],['N3IWF','非3GPP入口']]},
 {t:'加入者データ・認証・ポリシー',c:NR.b,x:762,y:92,w:480,h:262,n:[['AUSF','認証'],['UDM','ロジック'],['UDR','データ庫'],['PCF','ポリシー'],['BSF','対応メモ']]},
 {t:'課金・スライス・公開・分析',c:NR.c,x:262,y:372,w:490,h:262,n:[['CHF','課金'],['NSSF','スライス'],['NEF','公開'],['NWDAF','分析']]},
 {t:'基盤',c:NR.d,x:762,y:372,w:480,h:262,n:[['NRF','登録と発見'],['SCP','中継'],['SEPP','境界の守り']]}];

// 左の箱（名前＋補足）
function nr_box(px,py,w,h,label,col,a,sub){rr(px-w/2,py-h/2,w,h,10,{fill:'rgba(8,16,30,.92)',stroke:col,lw:2.2,a});
  if(sub){txt(label,px,py-8,17,INK,{w:700,a});txt(sub,px,py+14,14,DIM,{a})}else txt(label,px,py,17,INK,{w:700,a})}

// ============================================================ 1. 題
scene(6,'',TAG,(u,d,t)=>{K.bg('night',t);
  const ys=[330,420,510],xs=[330,500,670,840,1010];
  const labs=['AMF','SMF','UPF','UDM','PCF'],cols=[NR.a,NR.g,NR.u,NR.b,NR.b];
  labs.forEach((s,i)=>{const a=seg(u,.5+i*.25,1.1+i*.25);K.node(xs[i],470,128,60,s,{col:cols[i],a,led:GREEN})});
  title('NFと役割','5Gコアの登場人物',seg(u,.4,1.4),{y:210,size:72,k:'コアネットワーク講義 第15章',kc:'#8FD3A6'})},'cool');
cap(.6,5.8,'5Gのコアの登場人物を、一人ずつ見ていきます。');ev(.5,'ping');ev(2.2,'tick');ev(3,'tick');

// ============================================================ 2. つかみ（16 の NF を 4 つの束で）
scene(15,'名前が多い。まず、4つの束',TAG,(u,d,t)=>{K.bg('grid',t);
  const a1=seg(u,.2,.8);
  K.tcu(120,370,{s:1.1,label:'UE',sub:'クルマの通信機',a:a1});
  K.badge('?',190,300,GOLD,{r:20,fill:1,a:seg(u,.8,1.4)});
  nr_groups.forEach((g,gi)=>{const t0=1.8+gi*2.9,az=seg(u,t0,t0+.6);
    K.zone(g.x,g.y,g.w,g.h,g.t,g.c,{a:az,fill:'rgba(8,16,30,.35)'});
    g.n.forEach((n,i)=>{const col=i%3,row=Math.floor(i/3),nx=g.x+95+col*155,ny=g.y+100+row*92,aa=seg(u,t0+.5+i*.28,t0+1+i*.28);
      K.node(nx,ny,140,66,n[0],{col:g.c,sub:n[1],a:aa,hit:seg(u,t0+.5+i*.28,t0+1.1+i*.28)})})});
  pill('つながる順に、1台のクルマを追っていく',900,668,'#8FD3A6',{size:18,a:seg(u,13,13.8)});
  },'cool');
cap(.5,5.2,'クルマがつながるまでに、だれが何を受け持つのか。名前は多い。');
cap(5.6,10.6,'役割で4つの束に分けると、覚えやすい。');
cap(11,14.6,'この順に、クルマを追っていきます。');ev(1.8,'whoosh');ev(4.7,'tick');ev(7.6,'tick');ev(10.5,'tick');

// ============================================================ 3. AMF：UE の窓口
scene(15,'AMF：UEの窓口',TAG,(u,d,t)=>{K.bg('grid',t);
  const a1=seg(u,.2,.8);
  K.tcu(120,250,{s:1,label:'UE',sub:'クルマの通信機',a:a1});K.cell(400,250,{s:1,label:'基地局',a:a1});
  K.node(720,250,230,84,'AMF',{icon:'operator',col:NR.a,sub:'UEの窓口',led:GREEN,a:a1,hit:seg(u,2.8,3.6)});
  K.link([[185,250],[335,250]],'#8FD3A6',{k:seg(u,.8,1.6),a:a1});
  K.link([[465,250],[605,250]],BLUE,{k:seg(u,1.6,2.6),a:a1});
  K.link([[120,190],[120,140],[720,140],[720,206]],TEAL,{k:seg(u,2.6,4),a:a1});
  pill('N1（NASの5GMM）',420,112,TEAL,{size:16,a:seg(u,3.4,4)});pill('N2（NGAP）',535,222,BLUE,{size:16,a:seg(u,2.2,2.8)});
  const pk=seg(u,1,4.6);if(pk>0&&pk<1){const q=along([[185,250],[335,250],[465,250],[605,250]],ease(pk));circ(q[0],q[1],9,GOLD2,{glow:GOLD2,blur:22});circ(q[0],q[1],4,'#fff')}
  K.checklist(110,340,640,['登録管理と接続管理（RM／CM の状態）','認証の実行点（SEAF）','到達性とモビリティ（TAI list・ページング）','SMF や PCF を選び、5GSM は中継する'],seg(u,5,10.4)*4,{rowH:54,col:NR.a});
  const as=seg(u,11,11.8);
  K.zone(880,320,350,200,'AMF Set',NR.a,{a:as,fill:'rgba(8,16,30,.35)'});
  [[935,420],[1055,420],[1175,420]].forEach((p,i)=>K.node(p[0],p[1],104,52,'AMF',{col:NR.a,a:seg(u,11.4+i*.35,12+i*.35)}));
  txt('同じUEを扱える集まりで冗長化',1055,480,16,NR.a,{a:seg(u,13,13.6)});
  },'cool');
cap(.5,5.4,'クルマが最初に出会うのは、AMF。UEの窓口です。');
cap(5.6,10.8,'登録、認証の実行点、到達性、ほかのNFへのつなぎを受け持つ。');
cap(11,14.8,'AMFは、AMF Setの単位で冗長化されます。');ev(1.2,'up');ev(2.8,'big');ev(5.5,'tick');ev(7.2,'tick');ev(8.8,'tick');ev(10.4,'tick');ev(11.6,'ping');

// ============================================================ 4. HSS が三つに分かれた
scene(16,'4GのHSSが、三つに分かれた',TAG,(u,d,t)=>{K.bg('paper',t);
  const a1=seg(u,.2,.8);
  K.node(170,340,230,92,'HSS',{icon:'db',col:RED,sub:'4Gでは一台で三役',led:GREEN,a:a1});
  ['加入者データの保管','認証ベクトルの生成','位置登録の管理'].forEach((s,i)=>pill(s,170,420+i*44,RED,{size:16,a:seg(u,1.2+i*.6,1.8+i*.6)}));
  const ys=[190,340,490],nf=[['UDM','ロジック',NR.b],['UDR','データベース',NR.b],['AUSF','認証の実行',NR.b]],t0=4.6;
  const sp=seg(u,t0-.4,t0+.6);
  ys.forEach((y,i)=>{K.link([[285,340],[365,340],[365,y],[445,y]],nf[i][2],{k:seg(u,t0+i*.5,t0+i*.5+.8),arrow:1,a:.9});
    K.node(560,y,230,76,nf[i][0],{icon:i===1?'db':(i===0?'gear':'shield'),col:nf[i][2],sub:nf[i][1],led:GREEN,a:seg(u,t0+.5+i*.5,t0+1.1+i*.5),hit:seg(u,t0+.5+i*.5,t0+1.2+i*.5)})});
  const tx=[[['SUCI から SUPI への復号（SIDF）','認証情報の処理（ARPF）']],[['加入データ・ポリシーデータを保管']],[['ホーム網での認証の実行','KAUSF を持ち、AMF と認証を進める']]];
  tx.forEach((g,i)=>g[0].forEach((s,j)=>txt(s,700,ys[i]+(g[0].length===1?0:(j?18:-18)),18,INK,{al:'left',a:seg(u,7.4+i*1.6+j*.5,8+i*1.6+j*.5)})));
  },'cool');
cap(.5,5.2,'4GのHSSは、保管、認証、位置登録を、一台でやっていた。');
cap(5.6,10.6,'5Gでは、UDM、UDR、AUSFの三つに分かれた。');
cap(11,15.6,'認証の実行はAUSF。SUCIの復号はUDMです。');ev(1.2,'tick');ev(4.8,'whoosh');ev(5.5,'tick');ev(6.5,'tick');ev(7.5,'tick');

// ============================================================ 5. ロジックとデータを分ける理由
scene(14.5,'ロジックとデータを分けるわけ',TAG,(u,d,t)=>{K.bg('room',t,{dim:.3});
  const a1=seg(u,.2,.8);
  K.db(900,330,{s:1.4,label:'UDR',sub:'データを持つ',col:NR.b,a:a1});
  const dd=seg(u,6.4,7);
  K.node(300,200,230,76,'UDM',{icon:'gear',col:NR.b,sub:'ロジックだけ',a:a1,led:dd>0?RED:GREEN,dim:dd*.8});
  K.node(300,330,230,76,'UDM',{col:NR.b,sub:'増やせる',a:seg(u,3.6,4.2),led:GREEN});
  K.node(300,460,230,76,'UDM',{col:NR.b,sub:'増やせる',a:seg(u,4,4.6),led:GREEN});
  [200,330,460].forEach((y,i)=>{const kk=i===0?seg(u,1,2):seg(u,3.8+i*.2,4.8+i*.2);const dead=i===0?seg(u,6.4,7):0;
    K.link([[415,y],[775,i===0?300:(i===1?330:360)]],NR.b,{k:kk,dim:dead>0.5?1:0,a:.9-dead*.5,flow:t})});
  if(dd>0){K.cross(300,200,50,RED,dd);pill('UDMが落ちた',300,262,RED,{size:17,a:dd})}
  // データは UDR に残る
  const sp=seg(u,8,8.8);
  if(sp>0){K.spot(900,330,150,.5*sp);K.db(900,330,{s:1.4,label:'UDR',sub:'データを持つ',col:NR.b});pill('データは UDR に残る',900,500,GREEN,{size:19,a:seg(u,8.6,9.4)});K.burst(900,330,seg(u,8.4,9.2),GREEN,{r:90,n:14})}
  txt('UDMは状態を持たない NF（ステートレス）',640,640,22,NR.b,{w:700,a:seg(u,10.2,10.8)});
  },'cool');
cap(.5,5.4,'ロジック（UDM）とデータ（UDR）を分けるのは、なぜか。');
cap(5.8,10,'UDMを状態のないNFにして、増減や再起動を楽にする。');
cap(10.4,14,'UDMが落ちても、データはUDRに残ります。');ev(1.2,'ping');ev(3.8,'tick');ev(4.2,'tick');ev(6.6,'no');ev(8.4,'ok');

// ============================================================ 6. SMF が司令塔、UPF は運ぶだけ
scene(16,'SMF：司令塔　UPF：運ぶだけ',TAG,(u,d,t)=>{K.bg('grid',t);
  const a1=seg(u,.2,.8);
  K.tcu(90,480,{s:.8,label:'UE',a:a1});K.cell(290,480,{s:.8,label:'基地局',a:a1});K.router(560,480,{s:1,label:'UPF',sub:'データを運ぶ',a:a1,t});K.cloud(900,480,{s:1,label:'外部網',a:a1});
  K.node(330,190,250,84,'SMF',{icon:'gear',col:NR.g,sub:'セッションの司令塔',led:GREEN,a:a1,hit:seg(u,.8,1.6)});
  K.link([[150,480],[245,480]],'#8FD3A6',{k:seg(u,.8,1.4),a:a1});
  K.link([[335,480],[496,480]],GREEN,{k:seg(u,1,1.8),a:a1});pill('N3',415,448,GREEN,{size:15,a:seg(u,1.6,2.2)});
  K.link([[624,480],[820,480]],NR.u,{k:seg(u,1,1.8),a:a1});pill('N6',722,448,NR.u,{size:15,a:seg(u,1.6,2.2)});
  K.checklist(680,100,540,['UEのIPアドレスの割当と管理','UPFの選択と制御','QoSフローの決定','課金データをCHF（N40）へ'],seg(u,2,6)*4,{rowH:52,col:NR.g});
  // N4：ルールを配る
  const L=[[330,232],[330,340],[560,340],[560,424]],k=seg(u,6.6,8.2);
  K.link(L,NR.g,{k,arrow:1});pill('N4（PFCP）でルールを配る',445,306,NR.g,{size:16,a:seg(u,7.4,8)});
  const pk=seg(u,7,8.4);if(pk>0&&pk<1){const q=along(L,ease(pk));circ(q[0],q[1],9,GOLD2,{glow:GOLD2,blur:22});circ(q[0],q[1],4,'#fff')}
  ['どう見分ける','どう転送する','どう数える'].forEach((s,i)=>pill(s,400+i*160,590,NR.u,{size:16,a:seg(u,8.6+i*.6,9.2+i*.6)}));
  if(u>8.4)K.burst(560,480,seg(u,8.4,9.2),NR.u,{r:70,n:12});
  K.flowDots([[150,448],[335,448],[496,448],[624,448],[820,448]],t,GOLD2,{n:6,speed:.25,a:seg(u,10.6,11.2)});
  pill('UPFは、ルールに従うだけ。自分では判断しない',640,665,NR.u,{size:18,a:seg(u,12,12.8)});
  },'cool');
cap(.5,6.2,'データを送る道は、SMFが作る。IP、UPF、QoS、課金のデータ。');
cap(6.6,11.6,'SMFは、N4で、UPFにルールを配ります。');
cap(11.8,15.8,'UPFは、そのルールに従って運ぶだけです。');ev(1,'tick');ev(2.4,'tick');ev(3.6,'tick');ev(4.8,'tick');ev(7,'whoosh');ev(8.6,'big');ev(11,'up');

// ============================================================ 7. PCF と BSF
scene(15,'PCF：ポリシーを出す　BSF：担当をおぼえる',TAG,(u,d,t)=>{K.bg('paper',t);
  const a1=seg(u,.2,.8);
  K.node(640,230,260,84,'PCF',{icon:'doc',col:NR.b,sub:'4GのPCRFに当たる',led:GREEN,a:a1,hit:seg(u,.8,1.6)});
  K.node(240,470,200,70,'SMF',{icon:'gear',col:NR.g,led:GREEN,a:a1});K.node(640,470,200,70,'AMF',{icon:'operator',col:NR.a,led:GREEN,a:a1});K.tcu(1040,470,{s:.9,label:'UE',a:a1});
  const rs=[{L:[[510,230],[240,230],[240,432]],x:240,s1:'セッションのポリシー',s2:'PCCルール・QoS・Session-AMBR',c:NR.g,t:2},
            {L:[[640,272],[640,432]],x:640,s1:'アクセス・移動のポリシー',s2:'',c:NR.a,t:5},
            {L:null,x:1040,s1:'UEポリシー（URSPなど）',s2:'UE 向け',c:TEAL,t:8}];
  rs.forEach(r=>{if(r.L){K.link(r.L,r.c,{k:seg(u,r.t,r.t+1.2),arrow:1,a:.95});const pk=seg(u,r.t,r.t+1.2);if(pk>0&&pk<1){const q=along(r.L,ease(pk));circ(q[0],q[1],8,GOLD2,{glow:GOLD2,blur:20});circ(q[0],q[1],4,'#fff')}}
    pill(r.s1,r.x,560,r.c,{size:17,a:seg(u,r.t+1,r.t+1.6)});if(r.s2)txt(r.s2,r.x,604,15,DIM,{a:seg(u,r.t+1.4,r.t+2)})});
  K.node(1060,110,200,66,'BSF',{icon:'loupe',col:NR.b,sub:'担当PCF',led:GREEN,a:seg(u,10,10.6),hit:seg(u,10.6,11.4)});
  pill('IP・DNN・S-NSSAI ＝ 担当のPCF',1000,170,NR.b,{size:15,a:seg(u,11.2,11.8)});
  },'cool');
cap(.5,5.2,'PCFは、ポリシーを出すNF。相手は三つあります。');
cap(5.6,10.4,'SMFにはセッション、AMFには移動、UEにはUEポリシー。');
cap(10.8,14.8,'BSFは、担当のPCFをおぼえておく。');ev(1,'ping');ev(2.2,'whoosh');ev(5.2,'whoosh');ev(8.2,'whoosh');ev(10.6,'ping');

// ============================================================ 8. 課金・スライス・公開・分析
function nr_lane(u,y,t0,title,col,l,nm,nsub,icon,r,aext){
  K.zone(60,y,1160,128,title,col,{a:seg(u,t0,t0+.5),fill:'rgba(8,16,30,.35)'});
  const cy=y+78;
  pill(l,250,cy,aext?DIM:col,{size:17,a:seg(u,t0+.4,t0+1)});
  K.link([[385,cy],[500,cy]],col,{k:seg(u,t0+.8,t0+1.4),arrow:1,a:.9});
  K.node(630,cy,220,64,nm,{icon,col,sub:nsub,led:GREEN,a:seg(u,t0+1,t0+1.5),hit:seg(u,t0+1.4,t0+2)});
  K.link([[745,cy],[860,cy]],col,{k:seg(u,t0+1.8,t0+2.4),arrow:1,a:.9});
  txt(r,880,cy,17,INK,{al:'left',a:seg(u,t0+2.2,t0+2.8)})}
scene(18,'課金・スライス・公開・分析',TAG,(u,d,t)=>{K.bg('grid',t);
  nr_lane(u,92,.3,'課金',NR.c,'SMFなど（N40）','CHF','課金機能','invoice','オンラインとオフラインを一つに');
  nr_lane(u,230,4.3,'スライス',NR.c,'Requested NSSAI','NSSF','スライス選び','gear','Allowed NSSAIと、扱うAMFを決める助け');
  nr_lane(u,368,8.3,'公開',NR.c,'外部のAF','NEF','網を公開','shield','認可して、内部のNF向けに変換する',1);
  nr_lane(u,506,12.3,'分析',NR.c,'網のデータ','NWDAF','分析','eye','分析結果を、ほかのNFに提供する');
  },'cool');
cap(.5,4,'CHFは、課金を一つにまとめた機能。');
cap(4.5,8,'NSSFは、使えるスライスを決める助け。');
cap(8.5,12,'NEFは、外部のAFに網を安全に公開する。');
cap(12.5,17,'NWDAFは、分析結果を他のNFに渡す。');ev(.9,'tick');ev(2.6,'ok');ev(5.2,'tick');ev(7,'ok');ev(9.2,'tick');ev(11,'ok');ev(13.2,'tick');ev(15,'ok');

// ============================================================ 9. NRF・SCP・SEPP（基盤）
scene(15,'基盤：見つけて、つないで、守る',TAG,(u,d,t)=>{K.bg('room',t,{dim:.25});
  const a1=seg(u,.2,.8);
  K.zone(40,100,670,500,'自分の網',TEAL,{a:a1,fill:'rgba(8,16,30,.45)'});K.zone(940,100,300,500,'ほかの事業者の網',DIM,{a:a1,fill:'rgba(8,16,30,.45)'});
  const ph=u<5.6?1:(u<10.2?2:3);
  const dm=i=>(ph===i?0:.55);
  K.node(340,215,220,70,'NRF',{icon:'loupe',col:NR.d,sub:'登録と発見',led:GREEN,a:a1,dim:dm(1),hit:seg(u,.8,1.6)});
  K.node(120,400,140,64,'AMF',{col:NR.a,a:a1,dim:ph===3?.55:0});K.node(340,400,200,70,'SCP',{icon:'router',col:NR.d,sub:'間接通信を中継',led:GREEN,a:a1,dim:dm(2)});K.node(560,400,140,64,'SMF',{col:NR.g,a:a1,dim:ph===3?.55:0});
  K.node(710,400,120,64,'SEPP',{col:NR.d,a:a1,dim:dm(3),led:GREEN});K.node(940,400,120,64,'SEPP',{col:NR.d,a:a1,dim:dm(3),led:GREEN});
  // 1. 登録と発見
  K.link([[560,368],[560,215],[450,215]],NR.g,{k:seg(u,1,2),a:ph===1?.9:.3});pill('登録・発見',520,250,NR.g,{size:15,a:seg(u,1.8,2.4)*(ph===1?1:.35)});
  K.link([[120,368],[120,215],[230,215]],NR.a,{k:seg(u,2.4,3.4),a:ph===1?.9:.3});pill('登録・発見',160,250,NR.a,{size:15,a:seg(u,3.2,3.8)*(ph===1?1:.35)});
  // 2. 中継
  const P2=[[190,400],[240,400]],P3=[[440,400],[490,400]];
  const k2=seg(u,5.8,7.4);K.link(P2,NR.d,{k:k2,arrow:1,a:ph===2?1:.3});K.link(P3,NR.d,{k:seg(u,6.6,8),arrow:1,a:ph===2?1:.3});
  if(ph===2){['選択','負荷分散','再試行'].forEach((s,i)=>pill(s,240+i*110,500,NR.d,{size:16,a:seg(u,7.6+i*.6,8.2+i*.6)}))}
  // 3. 境界
  K.link([[770,400],[880,400]],NR.d,{k:seg(u,10.4,11),a:ph===3?1:.3});pill('N32',825,360,NR.d,{size:15,a:seg(u,10.6,11.2)});
  if(ph===3){const q=along([[770,400],[880,400]],ease((t*.6)%1));circ(q[0],q[1],6,GOLD2,{glow:GOLD2,blur:16});
    pill('メッセージを保護。自網の内部を隠す',640,540,NR.d,{size:17,a:seg(u,11.4,12)});pill('PLMNの境界',825,325,DIM,{size:15,a:seg(u,10.6,11.2)})}
  },'cool');
cap(.5,5.4,'基盤の一つ目はNRF。NFの登録と、発見を受け持つ。');
cap(5.8,10,'SCPは、NF間の通信を中継し、選択や再試行を担う。');
cap(10.4,14.8,'SEPPは事業者の境界。N32で他の網とつながる。');ev(1.2,'tick');ev(3,'tick');ev(5.8,'whoosh');ev(7,'whoosh');ev(10.4,'whoosh');ev(11.4,'ok');

// ============================================================ 10. 4G のノードとの対応
const nr_map=[
 ['MME',null,['AMF','SMF'],1],
 ['S-GW／P-GW','制御',['SMF'],0],
 ['S-GW／P-GW','ユーザープレーン',['UPF'],0],
 ['HSS',null,['UDM','UDR','AUSF'],1],
 ['PCRF',null,['PCF','BSF'],0],
 ['OCS／OFCS',null,['CHF'],0],
 ['ePDG',null,['N3IWF'],0],
 ['SCEF',null,['NEF'],0]];
const nr_nfc={AMF:NR.a,SMF:NR.a,UPF:NR.a,N3IWF:NR.a,UDM:NR.b,UDR:NR.b,AUSF:NR.b,PCF:NR.b,BSF:NR.b,CHF:NR.c,NEF:NR.c};
scene(15,'4Gのノードは、どのNFに当たるか',TAG,(u,d,t)=>{K.bg('paper',t);
  txt('4G',200,84,22,DIM,{w:900,a:seg(u,.2,.8)});txt('5G',700,84,22,'#8FD3A6',{w:900,a:seg(u,.2,.8)});
  nr_map.forEach((r,i)=>{const y=134+i*66,t0=.8+i*1.0,a=seg(u,t0,t0+.5);
    nr_box(200,y,260,54,r[0],RED,a,r[1]?'（'+r[1]+'）':null);
    const kk=seg(u,t0+.3,t0+.9);K.link([[345,y],[500,y]],'#8FD3A6',{k:kk,arrow:1,a:.9});
    r[2].forEach((n,j)=>{const aa=seg(u,t0+.7+j*.25,t0+1.1+j*.25);pill((j?'＋ ':'')+n,640+j*0+j*130+(j?0:0),y,nr_nfc[n],{size:18,a:aa})})});
  // 1対1ではない
  [0,3].forEach(i=>{const y=134+i*66;rr(100,y-34,920,68,14,{stroke:GOLD,lw:3,glow:GOLD,a:seg(u,10.4+(i?.5:0),11+(i?.5:0))})});
  K.stamp('1対1ではない',1000,520,GOLD,seg(u,11.6,12.4),{size:34});
  txt('MMEをAMFと考えない',1000,585,19,GOLD,{w:700,a:seg(u,12.6,13.2)});
  },'cool');
cap(.5,6.2,'4Gのノードと5GのNFは、おおまかに対応します。');
cap(6.6,10.4,'SMFは制御、UPFはユーザープレーンの部分。');
cap(10.8,14.8,'ただし、MMEもHSSも、1対1ではありません。');ev(1.3,'tick');ev(2.3,'tick');ev(3.3,'tick');ev(4.3,'tick');ev(5.3,'tick');ev(6.3,'tick');ev(11.6,'big');

// ============================================================ 11. 落とし穴：疑う NF を絞る
const nr_tn=[
 {id:'r',kind:'q',label:'何が起きた？',x:390,y:130,w:230},
 {id:'q1',kind:'q',label:['セッション管理','の障害'],x:140,y:290,w:200},
 {id:'q2',kind:'q',label:['UPFのログに','ルールがない'],x:400,y:290,w:200},
 {id:'q3',kind:'q',label:['加入データが','出てこない'],x:660,y:290,w:200},
 {id:'a1',kind:'a',label:'SMFを見る',sub:'AMFではない',x:140,y:470,w:200},
 {id:'a2',kind:'a',label:'SMFのN4',sub:'メッセージを確認',x:400,y:470,w:200},
 {id:'a3',kind:'a',label:'UDMのcause',sub:'ないのか、取れないのか',x:660,y:470,w:210}];
const nr_te=[{from:'r',to:'q1'},{from:'r',to:'q2'},{from:'r',to:'q3'},{from:'q1',to:'a1'},{from:'q2',to:'a2'},{from:'q3',to:'a3'}];
const nr_tree=K.tree({nodes:nr_tn,edges:nr_te});
scene(14,'落とし穴：疑うNFを絞る',TAG,(u,d,t)=>{K.bg('grid',t);
  const p=u<4.6?['r','q1','a1']:(u<8?['r','q2','a2']:['r','q3','a3']);
  const kk=u<4.6?seg(u,.8,3.4)*2:(u<8?seg(u,4.8,7.2)*2:seg(u,8.2,11)*2);
  nr_tree.draw(u,1,{path:p,k:kk});
  K.table(800,130,{cols:[{label:'NF',w:100},{label:'何をするか',w:340}],
    rows:[['AMF','5GSMの中身は読まず中継'],['SMF','決める：ルール・IP・QoS'],['UPF','判断せず、ルールに従う'],['UDM','ロジック。データはUDR']],
    k:seg(u,1.6,6)*4,rowH:58,size:17,col:NR.g,hdrH:40,hl:u<4.6?[[1,-1,GOLD]]:(u<8?[[2,-1,GOLD]]:[[3,-1,GOLD]])});
  pill('MMEをAMFと考えると、セッション管理の障害をAMFで探してしまう',640,640,GOLD,{size:17,a:seg(u,11.4,12.2)});
  },'tense');
cap(.5,5.6,'疑うNFは、何を決めるか、何を持つかで絞る。');
cap(6,10.2,'UPFの「ルールがない」は、SMFのN4を見る。');
cap(10.6,13.6,'MMEをAMFとだけ考えない。');ev(1.2,'tick');ev(3,'ok');ev(5.2,'tick');ev(7,'ok');ev(8.6,'tick');ev(10.4,'ok');ev(11.6,'alarm');

// ============================================================ 12. 落とし穴：SMFはUEと直接話さない
const nr_seq=K.seq({x0:60,x1:1220,y0:100,y1:680,num:true,rowH:130,actors:[
  {id:'s',label:'SMF',sub:'セッションの司令塔',col:NR.g,icon:'gear'},
  {id:'a',label:'AMF',sub:'窓口',col:NR.a,icon:'operator'},
  {id:'g',label:'gNB',sub:'基地局',col:BLUE,icon:'cell'},
  {id:'u',label:'UE',sub:'クルマの通信機',col:TEAL,icon:'tcu'}],
 msgs:[
  {t:1.2,from:'s',to:'u',label:'UEへ直接は話せない',fail:true,col:RED},
  {t:4.4,from:'s',to:'a',label:'N1N2MessageTransfer',note:'Namf_Communication'},
  {t:7.6,from:'a',to:'g',label:'NGAPに入れて送る',note:'5GSMメッセージは、N2のNGAPの中'}]});
scene(13,'落とし穴：SMFはUEと直接話さない',TAG,(u,d,t)=>{K.bg('grid',t);nr_seq.draw(u,1,{});
  pill('トレースは、AMFを経由して追う',640,656,GOLD,{size:19,a:seg(u,10.4,11.2)});
  },'tense');
cap(.5,4.2,'SMFがUEに伝えるときは、必ずAMFを経由する。');
cap(4.6,9,'AMFは、NGAPの中に入れて、gNBに送ります。');
cap(9.4,12.6,'これを知らないと、トレースの追い方を誤る。');ev(1.2,'whoosh');ev(2,'no');ev(4.4,'up');ev(7.6,'up');ev(10.6,'ping');

// ============================================================ 13. まとめ
scene(12,'',TAG,(u,d,t)=>{K.bg('grid',t,{dim:.2});K.recap(u,['AMFが窓口、SMFが司令塔、UPFは運ぶだけ','加入者データと認証は、UDM・UDR・AUSFに分かれた','基盤のNRF・SCP・SEPPが、見つけ、つなぎ、守る','4Gとは1対1でない。決める・持つ・しないで絞る'],{col:'#8FD3A6',t0:.6,step:1.3})},'bright');
cap(.5,5.4,'窓口はAMF、司令塔はSMF、運ぶのはUPF。');
cap(5.8,11.6,'4Gとは1対1ではない。役割で疑うNFを絞ります。');ev(.8,'tick');ev(2.1,'tick');ev(3.4,'tick');ev(4.7,'ok');

// ============================================================ 14. しめ
scene(14,'',TAG,(u,d,t)=>endcard(u,t,'NFは、役割で覚える。','NFと役割：5Gコアの登場人物'),'bright');
cap(.8,7,'何を決め、何を持ち、何をしないか。それが、NFの見分け方です。');ev(2,'big');
