// 参照点とプロトコル — 5Gコアのつなぎ目（コアネットワーク講義 第16章）
// 筋：1 台のクルマの NAS と、そのデータが、どのつなぎ目を、どのプロトコルで通るか。「線（つなぎ目）の側」から見る。
const TAG=['REF POINTS','#8FD3A6'];
const RPC={g:'#8FD3A6',rad:BLUE,sbi:GOLD,fwd:'#8FD3A6',ue:TEAL,upf:'#F2A65A',dn:'#9FB3D9'};

// 小さな札を、左から順に横に並べる（中心 cx、高さ y）。a は札ごとの濃さの配列
function rp_row(items,cx,y,col,a,size){size=size||17;const ws=items.map(s=>tw(s,size,700)+26),gap=14,tot=ws.reduce((p,q)=>p+q,0)+gap*(items.length-1);let px=cx-tot/2;
  items.forEach((s,i)=>{const c=Array.isArray(col)?col[i]:col;pill(s,px+ws[i]/2,y,c,{size,a:a[i]});px+=ws[i]+gap})}
// 場面の右下の小さな注記
function rp_note(s,a){txt(s,1240,700,14,DIM,{al:'right',a})}
// 情報の札（枠つき、2 行）
function rp_card(px,py,w,h,l1,l2,col,a,s1,s2){rr(px-w/2,py-h/2,w,h,12,{fill:'rgba(8,16,30,.94)',stroke:col,lw:2.4,a,glow:col,blur:10});
  if(l2){txt(l1,px,py-12,s1||18,INK,{w:700,a});txt(l2,px,py+14,s2||16,col,{w:700,a})}else txt(l1,px,py,s1||22,INK,{w:800,a})}

// ============================================================ 1. 題
scene(6,'',TAG,(u,d,t)=>{K.bg('night',t);
  K.node(260,470,210,76,'AMF',{icon:'operator',col:GOLD,led:GREEN,a:seg(u,.2,.8)});
  K.node(640,470,210,76,'SMF',{icon:'gear',col:RPC.g,led:GREEN,a:seg(u,.4,1)});
  K.node(1020,470,210,76,'UPF',{icon:'router',col:RPC.upf,led:GREEN,a:seg(u,.6,1.2)});
  K.link([[368,470],[532,470]],GOLD,{k:seg(u,1.6,2.8)});K.link([[748,470],[912,470]],RPC.g,{k:seg(u,2.4,3.6)});
  pill('N11',450,428,GOLD,{size:18,a:seg(u,2.6,3.2)});pill('N4',830,428,RPC.g,{size:18,a:seg(u,3.4,4)});
  K.flowDots([[368,470],[532,470]],t,GOLD2,{n:4,a:seg(u,3,3.6)});K.flowDots([[748,470],[912,470]],t,GOLD2,{n:4,a:seg(u,3.8,4.4)});
  title('参照点とプロトコル','5Gコアのつなぎ目',seg(u,.4,1.4),{y:210,size:72,k:'コアネットワーク講義 第16章',kc:RPC.g})},'cool');
cap(.6,5.8,'5Gコアのつなぎ目と、そこを流れるプロトコルを見ていきます。');ev(.5,'ping');ev(2.4,'whoosh');

// ============================================================ 2. つかみ（つなぎ目の地図）
scene(14,'線に、番号の名前がある',TAG,(u,d,t)=>{K.bg('grid',t);
  const a=seg(u,.2,.9);
  K.tcu(110,520,{s:.85,label:'UE',sub:'クルマの通信機',a});K.cell(400,520,{s:.85,label:'gNB',sub:'基地局',a});
  K.router(800,520,{s:.85,label:'UPF',sub:'データを運ぶ',a,t});K.cloud(1130,520,{s:.85,label:'DN',sub:'外部網',a});
  K.node(400,200,190,70,'AMF',{icon:'operator',col:GOLD,led:GREEN,a});K.node(800,200,190,70,'SMF',{icon:'gear',col:RPC.g,led:GREEN,a});
  K.link([[175,520],[335,520]],TEAL,{k:seg(u,1,1.8)});pill('無線（RRC）',255,480,TEAL,{size:16,a:seg(u,1.6,2.2)});
  K.link([[400,466],[400,236]],RPC.rad,{k:seg(u,2,2.8),dots:3,t});pill('N2',452,350,RPC.rad,{size:18,a:seg(u,2.6,3.2)});
  K.link([[495,200],[705,200]],RPC.sbi,{k:seg(u,3.2,4),dots:3,t});pill('N11',600,160,RPC.sbi,{size:18,a:seg(u,3.8,4.4)});
  K.link([[800,236],[800,466]],RPC.fwd,{k:seg(u,4.4,5.2),dots:3,t});pill('N4',852,350,RPC.fwd,{size:18,a:seg(u,5,5.6)});
  K.link([[462,520],[738,520]],RPC.fwd,{k:seg(u,5.6,6.4),dots:3,t});pill('N3',600,480,RPC.fwd,{size:18,a:seg(u,6.2,6.8)});
  K.link([[862,520],[1050,520]],RPC.dn,{k:seg(u,6.8,7.4),dots:3,t});pill('N6',955,480,RPC.dn,{size:18,a:seg(u,7.2,7.8)});
  // N1：ケーブルのない、論理の線
  K.link([[110,455],[110,200],[305,200]],TEAL,{dim:1,k:seg(u,9,10.2),a:seg(u,9,9.4)});
  pill('N1',110,330,TEAL,{size:18,a:seg(u,10,10.6)});K.burst(110,330,seg(u,10.6,11.4),TEAL,{r:50});
  pill('ケーブルは無い（論理の線）',280,290,GOLD,{size:17,a:seg(u,11,11.6)});
  txt('つなぎ目ごとに、流れるプロトコルがちがう',640,640,22,RPC.g,{w:800,a:seg(u,12,12.7)})},'cool');
cap(.4,6.4,'5Gコアのつなぎ目には、N1、N2…と番号の名前があります。');
cap(6.8,10.8,'でも、ケーブルが引かれた線は、どれでしょう。');
cap(11,13.8,'N1は、実は論理の線です。');ev(2.2,'tick');ev(3.4,'tick');ev(4.6,'tick');ev(5.8,'tick');ev(7,'tick');ev(10.4,'ping');ev(11.2,'ok');

// ============================================================ 3. つなぎ目ごとの積み木
scene(16,'つなぎ目ごとに、積み木がちがう',TAG,(u,d,t)=>{K.bg('paper',t);
  const BASE=470,H=53,SW=250;
  const ST=[
    {x:160,n:'N2',b:'gNB ⇄ AMF',c:RPC.rad,L:[{label:'IP'},{label:'SCTP',sub:'38412 番'},{label:'NGAP',sub:'ASN.1（PER）'},{label:'NAS-PDU'}]},
    {x:440,n:'SBI',b:'NF ⇄ NF',c:RPC.sbi,L:[{label:'IP'},{label:'TCP'},{label:'TLS',sub:'運用により'},{label:'HTTP/2'},{label:'JSON'}]},
    {x:745,n:'N4',b:'SMF ⇄ UPF',c:RPC.fwd,L:[{label:'IP'},{label:'UDP',sub:'8805 番'},{label:'PFCP'}]},
    {x:1030,n:'N3',b:'gNB ⇄ UPF',c:RPC.fwd,L:[{label:'IP'},{label:'UDP',sub:'2152 番'},{label:'GTP-U',sub:'TEID'},{label:'QFI の拡張ヘッダ'},{label:'UE の IP パケット'}]}];
  ST.forEach((s,i)=>{const n=s.L.length,py=BASE-n*H/2,a=seg(u,.4+i*1.5,1+i*1.5);
    txt(s.n,s.x,128,34,s.c,{w:900,a});txt(s.b,s.x,166,17,DIM,{w:700,a});
    K.stack(s.x,py,SW,s.L.map(l=>({label:l.label,sub:l.sub,col:s.c})),{k:seg(u,.8+i*1.5,3.4+i*1.5)*n,h:46,gap:7})});
  const w1=seg(u,8,8.7),w2=seg(u,9.6,10.3),w3=seg(u,11.2,11.9);
  pill('無線系の制御',160,545,RPC.rad,{size:19,a:w1});txt('UE 単位の ID で追う',160,590,17,INK,{a:w1});
  pill('コア内の制御',440,545,RPC.sbi,{size:19,a:w2});txt('メソッド・パス・ステータスで読む',440,590,17,INK,{a:w2});
  pill('転送系',887,545,RPC.fwd,{size:19,a:w3});txt('N4 は「ルールの配布」、N3 は「データそのもの」',887,590,17,INK,{a:w3});
  K.burst(887,545,seg(u,11.4,12.2),RPC.fwd,{r:46});
  txt('N2 の NAS と、N3 のデータは、中身の性格がちがう',640,650,19,GOLD,{w:700,a:seg(u,13.4,14.2)})},'cool');
cap(.4,6.2,'N2、N11、N4、N3。つなぎ目ごとに、積み木の組み方がちがいます。');
cap(6.6,11.6,'無線の制御は、NASとNGAP。コアの中の制御は、HTTP/2。');
cap(12,15.8,'データはGTP-U、ルールはPFCPです。');ev(.8,'tick');ev(2.3,'tick');ev(3.8,'tick');ev(5.3,'tick');ev(8.2,'ping');ev(9.8,'ping');ev(11.4,'ok');

// ============================================================ 4. N1 は、2 つの区間を乗り継ぐ
scene(14,'NASは、RRCとNGAPを乗り継ぐ',TAG,(u,d,t)=>{K.bg('room',t,{dim:.3});
  const a=seg(u,.2,.8);
  K.tcu(150,270,{s:1,label:'UE',sub:'クルマの通信機',a});K.cell(640,270,{s:1,label:'gNB',sub:'基地局',a});K.node(1130,270,200,72,'AMF',{icon:'operator',col:GOLD,led:GREEN,a});
  K.link([[222,270],[562,270]],TEAL,{k:seg(u,1,2),arrow:1});pill('無線区間（RRC）',392,212,TEAL,{size:18,a:seg(u,1.8,2.4)});
  K.link([[718,270],[1028,270]],RPC.rad,{k:seg(u,4.6,5.6),arrow:1});pill('N2（NGAP）',872,212,RPC.rad,{size:18,a:seg(u,5.4,6)});
  const e1=K.encap(385,470,[{label:'NAS',col:TEAL,w:110},{label:'RRCSetupComplete',col:BLUE,w:270}],seg(u,2.2,3.6),{h:58});
  const e1a=seg(u,1.6,2.2);if(e1a<1){}
  txt('dedicatedNAS-Message に入る',385,530,15,DIM,{a:seg(u,3.6,4.2)});
  if(u>1&&u<2.6){const q=along([[222,270],[562,270]],ease(seg(u,1.4,2.6)));circ(q[0],q[1],9,GOLD2,{glow:GOLD2,blur:22});circ(q[0],q[1],4,'#fff')}
  if(u>5.4&&u<6.6){const q=along([[718,270],[1028,270]],ease(seg(u,5.2,6.4)));circ(q[0],q[1],9,GOLD2,{glow:GOLD2,blur:22});circ(q[0],q[1],4,'#fff')}
  const ea=seg(u,6,6.6);if(ea>0){K.encap(885,470,[{label:'NAS',col:TEAL,w:110},{label:'Initial UE Message',col:BLUE,w:290}],seg(u,6.2,8),{h:58,a:ea});
    txt('NAS-PDU に入る',885,530,15,DIM,{a:seg(u,8,8.6)})}
  const ey=seg(u,9.8,10.4);if(ey>0){K.eye(640,470,{s:.6,look:Math.sin(u*2)*.4,a:ey});K.cross(640,470,38,RED,seg(u,10.2,10.8));pill('読まずに載せ替え',640,560,GOLD,{size:17,a:seg(u,10.4,11)})}
  pill('N1 ＝ この 2 つの区間を乗り継ぐ、論理の線',640,630,GOLD,{size:19,a:seg(u,11.8,12.6)})},'cool');
cap(.4,5.2,'クルマのNASは、2つの区間を乗り継いでAMFへ届きます。');
cap(5.6,9.4,'無線区間はRRC、gNBからAMFまではNGAP。');
cap(9.8,13.8,'gNBは、中身を読まずに載せ替えます。');ev(1.6,'whoosh');ev(3.4,'tick');ev(5.6,'whoosh');ev(7.8,'tick');ev(10.2,'no');

// ============================================================ 5. NAS の中に NAS（入れ子）
scene(16,'トレースでは、入れ子で見える',TAG,(u,d,t)=>{K.bg('paper',t);
  const lines=['NGAP: Uplink NAS Transport','└ NAS-PDU','   └ 5GMM: UL NAS TRANSPORT','      └ payload container (N1 SM information)','         └ 5GSM: PDU SESSION ESTABLISHMENT REQUEST'];
  K.console(50,100,720,300,lines,seg(u,.6,7.4)*5,{title:'トレースを開くと（PDU セッションの要求）',hl:u<9.6?[2]:[4],hlc:u<9.6?GOLD:TEAL,col:RPC.g,size:18,t});
  txt('外側の 5GMM が持つもの',1010,150,20,GOLD,{w:800,a:seg(u,4.6,5.2)});
  ['PDU session ID','S-NSSAI','DNN'].forEach((s,i)=>pill(s,1010,200+i*52,GOLD,{size:18,a:seg(u,5.2+i*.5,5.8+i*.5)}));
  const E=K.encap(640,540,[{label:['5GSM（内側）','PDU SESSION ESTABLISHMENT REQUEST'],col:TEAL,w:470},{label:['5GMM（外側）','UL NAS TRANSPORT'],col:GOLD,w:260},{label:['NGAP','Uplink NAS Transport'],col:BLUE,w:280}],seg(u,1.4,9)*2,{h:78});
  const p=seg(u,10,10.8);if(p>0){pill('外側の 5GMM と、内側の 5GSM を分けて読む',640,640,GOLD,{size:19,a:p});K.burst(640,640,seg(u,10,10.8),GOLD,{r:50})}
  },'cool');
cap(.4,6.4,'NASの中に、NASがあります。トレースを開くと、入れ子で見えます。');
cap(6.8,11.6,'外側が5GMM、内側が5GSM。セッションの番号は外側です。');
cap(12,15.8,'外側と内側を、まず分けて読みましょう。');ev(1.6,'tick');ev(3.4,'tick');ev(5.2,'tick');ev(7,'tick');ev(10,'ok');

// ============================================================ 6. N3：GTP-U と QFI
scene(14,'N3：トンネルは、セッションに1本',TAG,(u,d,t)=>{K.bg('grid',t);
  const R=K.split(seg(u,.2,.8),{lt:'4G（S1-U）：ベアラごとに 1 本',rt:'5G（N3）：セッションに 1 本',lc:TEAL,rc:RPC.g});
  const na=seg(u,.8,1.6);
  K.cell(110,350,{s:.7,label:'基地局',a:na});K.router(560,350,{s:.7,label:'転送の装置',a:na,t});
  K.cell(730,350,{s:.7,label:'gNB',a:na});K.router(1170,350,{s:.7,label:'UPF',a:na,t});
  // 4G：3 本の細いトンネル（例）
  [290,350,410].forEach((y,i)=>{const k=seg(u,1.6+i*.5,2.4+i*.5);rr(180,y-9,320,18,9,{stroke:TEAL,lw:2.5,a:k,glow:TEAL,blur:6});
    K.flowDots([[190,y],[490,y]],t,GOLD2,{n:3,a:seg(u,3.4,4)*k,speed:.3,r:4})});
  pill('ベアラごとに、トンネルを作る',330,470,TEAL,{size:17,a:seg(u,3.6,4.2)});
  // 5G：太い 1 本のトンネルと、中の流れ
  const tk=seg(u,4.6,5.6);rr(800,292,300,116,22,{stroke:RPC.g,lw:3,a:tk,glow:RPC.g,blur:10,fill:'rgba(143,211,166,.07)'});
  [[318,TEAL],[350,GOLD],[382,'#F28FB3']].forEach((f,i)=>{line(815,f[0],1085,f[0],f[1],2,{a:seg(u,5.4+i*.3,6+i*.3)*.7,dash:[6,6]});K.flowDots([[815,f[0]],[1085,f[0]]],t,f[1],{n:3,a:seg(u,6.2,6.8),speed:.3,r:4})});
  pill('1 本のトンネル',950,262,RPC.g,{size:17,a:seg(u,5.6,6.2)});
  pill('中の流れは、QFI で見分ける',950,440,GOLD,{size:17,a:seg(u,7.4,8)});pill('流れが増えても、トンネルは 1 本',950,490,RPC.g,{size:17,a:seg(u,8.4,9)});
  K.burst(950,350,seg(u,8.4,9.2),RPC.g,{r:70});
  pill('GTP-U（UDP の 2152 番）は、4G と同じ。ちがうのは数え方',640,600,GOLD,{size:18,a:seg(u,10,10.8)});
  rp_note('図は説明用のイメージ（本数は例）',seg(u,.8,1.6))},'cool');
cap(.4,5.4,'4Gでは、ベアラごとに、トンネルが1本ずつありました。');
cap(5.8,10.6,'5GのN3は、セッションに1本。流れはQFIで見分けます。');
cap(10.6,13.9,'GTP-Uは同じ。数え方が変わります。');ev(1.8,'tick');ev(2.4,'tick');ev(4.8,'big');ev(7.4,'ping');ev(10,'ok');

// ============================================================ 7. N4：PFCP は「ルールの配布」
scene(16,'N4：PFCPで、ルールを配る',TAG,(u,d,t)=>{K.bg('room',t,{dim:.35});
  const a=seg(u,.2,.8);
  K.node(190,330,200,72,'SMF',{icon:'gear',col:RPC.g,led:GREEN,a});K.router(1110,330,{s:.9,label:'UPF',sub:'SBI を持たない',a,t});
  K.zone(320,110,610,170,'ノード関連',GOLD,{a:seg(u,.8,1.4)});
  K.link([[345,225],[905,225]],GOLD,{k:seg(u,1.4,2.2),arrow:1});K.link([[905,225],[345,225]],GOLD,{k:seg(u,1.4,2.2),arrow:1});
  pill('Heartbeat',430,175,GOLD,{size:17,a:seg(u,2.2,2.8)});pill('Association Setup／Update／Release',740,175,GOLD,{size:17,a:seg(u,2.6,3.2)});
  txt('SMF と UPF が、互いに生きていることを確かめる',625,255,15,DIM,{a:seg(u,3,3.6)});
  K.zone(320,300,610,215,'セッション関連',RPC.g,{a:seg(u,4,4.6)});
  K.link([[345,395],[905,395]],RPC.g,{k:seg(u,4.6,5.4),arrow:1});
  rp_row(['Session Establishment','Modification','Deletion'],625,350,RPC.g,[seg(u,5.4,6),seg(u,5.8,6.4),seg(u,6.2,6.8)],16);
  K.link([[905,470],[345,470]],RPC.upf,{k:seg(u,7.4,8.2),arrow:1});
  pill('Session Report',470,432,RPC.upf,{size:16,a:seg(u,8,8.6)});txt('利用量の報告、下りデータの到着通知',745,432,15,DIM,{a:seg(u,8.4,9)});
  txt('PDU セッション 1 つ',1100,462,16,RPC.g,{w:700,a:seg(u,9,9.6)});txt('＝ PFCP セッション 1 つ',1100,488,16,RPC.g,{w:700,a:seg(u,9,9.6)});
  txt('ルールは、グループ化された情報要素で渡す',640,545,19,RPC.g,{w:700,a:seg(u,10,10.6)});
  [['Create PDR','パケットの見分け方'],['Create FAR','転送・破棄・バッファリング'],['Create QER','QoS の強制'],['Create URR','利用量の計測']].forEach((c,i)=>rp_card(265+i*250,597,230,68,c[0],c[1],RPC.upf,seg(u,10.6+i*.5,11.2+i*.5),19,15))
  },'cool');
cap(.4,5.6,'SMFとUPFの間のN4は、PFCPで、ルールを配ります。');
cap(6,11,'互いの確認と、セッションの手続き。UPFからは報告も届きます。');
cap(11.4,15.8,'ルールは、PDR・FAR・QER・URRで渡します。');ev(1.6,'tick');ev(4.8,'tick');ev(5.6,'up');ev(7.6,'dn');ev(10.8,'tick');ev(11.8,'tick');ev(12.8,'tick');ev(13.8,'ok');

// ============================================================ 8. SBI：番号ではなく、パスで読む
scene(16,'SBIは、パスのサービス名で読む',TAG,(u,d,t)=>{K.bg('paper',t);
  const a=seg(u,.2,.8);
  K.node(200,160,190,70,'AMF',{icon:'operator',col:GOLD,led:GREEN,a});K.node(680,160,190,70,'SMF',{icon:'gear',col:RPC.g,led:GREEN,a});
  const L=[[295,160],[585,160]];K.link(L,RPC.sbi,{k:seg(u,1,2),arrow:1});pill('N11',440,118,RPC.sbi,{size:18,a:seg(u,1.8,2.4)});
  const pk=seg(u,2.6,5);if(pk>0&&pk<1){const q=along(L,ease(pk));circ(q[0],q[1],9,GOLD2,{glow:GOLD2,blur:22});circ(q[0],q[1],4,'#fff');pill('POST …/sm-contexts',q[0],q[1]+40,GOLD,{size:15,a:Math.min(1,pk*6)})}
  if(u>=5)K.flowDots(L,t,GOLD2,{n:3,a:seg(u,5,5.6)});
  pill('N11 のメッセージ ＝ Nsmf／Namf のパス',985,160,RPC.sbi,{size:18,a:seg(u,6,6.8)});
  const T=K.table(90,260,{cols:[{label:'パスの先頭',w:340,mono:true},{label:'サービス',w:330},{label:'よく見る操作',w:450,mono:true}],
    rows:[['/namf-comm/','Namf_Communication','POST …/n1-n2-messages'],['/nsmf-pdusession/','Nsmf_PDUSession','POST …/sm-contexts'],['/nudm-uecm/','Nudm_UECM','PUT …/registrations/amf-3gpp-access'],['/nausf-auth/','Nausf_UEAuthentication','POST …/ue-authentications'],['/npcf-smpolicycontrol/','Npcf_SMPolicyControl','POST …/sm-policies']],
    k:seg(u,6.6,11)*5,rowH:50,hdrH:44,size:18,col:RPC.sbi,a:seg(u,6.4,7),hl:u>11.4?[[1,-1,GOLD]]:[]});
  if(u>11.4){K.burst(T.colX(1)+T.colW(1)/2,T.rowY(1),seg(u,11.4,12.2),GOLD,{r:48})}
  txt('番号ではなく、パスで何のサービスかを見分ける',640,625,20,RPC.sbi,{w:800,a:seg(u,12.6,13.4)})},'cool');
cap(.4,5.2,'N11は、HTTP/2のSBIです。ケーブルではありません。');
cap(5.6,10.8,'N11のメッセージは、NsmfやNamfのパスに現れます。');
cap(11.2,15.8,'番号ではなく、パスの先頭のサービス名で見分けます。');ev(1.2,'tick');ev(2.6,'up');ev(6.6,'tick');ev(8,'tick');ev(9.4,'tick');ev(11.4,'ping');

// ============================================================ 9. UE を追う「糸」
scene(14,'UEを追う「糸」を決める',TAG,(u,d,t)=>{K.bg('grid',t);
  const a=seg(u,.2,.8);
  const TH=[[130,250],[1150,250],[1150,520],[130,520],[130,250]];const tk=seg(u,2.2,9.4);
  if(tk>0)path(TH,tk,GOLD,10,{a:.5,glow:GOLD,blur:16});
  K.node(130,250,170,70,'gNB',{icon:'cell',col:BLUE,led:GREEN,a});K.node(470,250,170,70,'AMF',{icon:'operator',col:GOLD,led:GREEN,a});
  K.node(810,250,170,70,'SMF',{icon:'gear',col:RPC.g,led:GREEN,a});K.node(1150,250,170,70,'UPF',{icon:'router',col:RPC.upf,led:GREEN,a});
  const links=[[[215,250],[385,250],RPC.rad,'N2'],[[555,250],[725,250],RPC.sbi,'N11'],[[895,250],[1065,250],RPC.fwd,'N4']];
  links.forEach((l,i)=>{K.link([l[0],l[1]],l[2],{k:seg(u,.8+i*.3,1.4+i*.3),a});pill(l[3],(l[0][0]+l[1][0])/2,205,l[2],{size:17,a:seg(u,1.2+i*.3,1.8+i*.3)})});
  const P3=[[130,290],[130,520],[1150,520],[1150,290]];K.link(P3,RPC.fwd,{k:seg(u,1.7,2.7),a});pill('N3',420,520,RPC.fwd,{size:17,a:seg(u,2.4,3)});
  const cs=[[300,'AMF UE NGAP ID','＋ RAN UE NGAP ID の組',RPC.rad,3.4,'N2'],[640,'SUPI や smContextRef','リソースの URI',RPC.sbi,4.6,'N11'],[980,'F-SEID','SEID ＋ アドレス',RPC.fwd,5.8,'N4']];
  cs.forEach(c=>{const ca=seg(u,c[4],c[4]+.7);line(c[0],250,c[0],340,c[3],2,{a:ca*.8,dash:[5,5]});rp_card(c[0],380,300,80,c[1],c[2],c[3],ca,18,16)});
  const ta=seg(u,7.2,7.9);line(640,520,640,556,RPC.fwd,2,{a:ta*.8,dash:[5,5]});rp_card(640,596,300,76,'TEID','トンネルを特定',RPC.fwd,ta,22,16);
  K.stamp('追う糸を決める',1000,610,GOLD,seg(u,10.6,11.4),{size:28})},'cool');
cap(.4,4.6,'1回の手続きは、いくつものつなぎ目にまたがります。');
cap(4.8,8.2,'キーを、先に決めておくと迷いません。');
cap(8.4,13.8,'N2はID、SBIはURI、N4はF-SEID、N3はTEID。');ev(1,'tick');ev(3.4,'ping');ev(4.6,'ping');ev(5.8,'ping');ev(7.2,'ping');ev(10.6,'big');

// ============================================================ 10. トレースを開く（表示フィルタ）
scene(14,'トレースを開く：プロトコル別',TAG,(u,d,t)=>{K.bg('desk',t);
  const k=seg(u,.8,8.4)*5;
  K.console(40,110,330,330,['> ngap','> nas-5gs','> pfcp','> gtp','> http2'],k,{title:'表示フィルタの例',col:RPC.g,size:20,t});
  K.table(400,110,{cols:[{label:'見たいもの',w:210},{label:'注意',w:640}],
    rows:[['N2（NGAP）','SCTP の 38412 番。NAS は nas-5gs で展開される'],['NAS のみ','Security Mode Command のあとは読めない場合がある'],['N4（PFCP）','UDP の 8805。F-SEID をキーに追う'],['N3／N9（GTP-U）','TEID で PDU セッションを特定。QFI は拡張ヘッダに'],['SBI（HTTP/2）','TLS なら鍵が必要。途中から取るとヘッダが読めないことも']],
    k,rowH:56,hdrH:44,size:17,col:RPC.g,a:seg(u,.6,1.2)});
  pill('NAS は暗号化のあと、読めない。AMF や UE 側のログも併用する',640,540,GOLD,{size:19,a:seg(u,9.6,10.4)});
  K.burst(640,540,seg(u,9.6,10.4),GOLD,{r:46})},'cool');
cap(.4,4.2,'プロトコル名のフィルタで、トレースを絞ります。');
cap(4.6,9,'N2はngap、N4はpfcp、N3はgtp。');
cap(9.6,13.9,'NASは暗号化のあと、読めないことがあります。');ev(1,'tick');ev(2.6,'tick');ev(4.2,'tick');ev(5.8,'tick');ev(7.4,'tick');ev(9.8,'ping');

// ============================================================ 11. 落とし穴 ① N2 の SCTP が切れると
scene(12,'落とし穴：N2が切れると、全員に響く',TAG,(u,d,t)=>{K.bg('room',t,{dim:.3});
  const a=seg(u,.2,.8),off=seg(u,5,5.8);
  K.cell(560,335,{s:1.1,label:'gNB',sub:'基地局',a});K.node(1040,335,200,72,'AMF',{icon:'operator',col:GOLD,led:off>.5?RED:GREEN,a});
  [90,200,310].forEach((ux,i)=>[250,420].forEach((uy,j)=>{const n=i*2+j,aa=seg(u,.4+n*.12,1+n*.12);
    line(ux+26,uy,508,335,DIM,1.6,{a:aa*.5});K.tcu(ux,uy,{s:.5,a:aa,on:1-off*.85})}));
  const L=[[640,335],[940,335]];K.link(L,RPC.rad,{k:seg(u,1.6,2.4),arrow:1,a:1-off*.75});pill('N2（SCTP）',790,292,RPC.rad,{size:17,a:seg(u,2,2.6)});
  if(off<=0)K.flowDots(L,t,GOLD2,{n:4,a:seg(u,2.4,3),speed:.35});
  if(off>0){K.cross(790,335,48,RED,off);K.burst(790,335,seg(u,5,5.8),RED,{r:56});pill('その gNB の全 UE が、影響を受ける',310,500,RED,{size:17,a:seg(u,6,6.6)})}
  const m=seg(u,7.4,8);if(m>0){pill('1 台だけの異常？',310,170,GOLD,{size:18,a:m});K.cross(440,170,34,RED,seg(u,8,8.6))}
  pill('N2 の SCTP が切れると、その gNB の全 UE の制御が影響を受ける',640,620,GOLD,{size:18,a:seg(u,9,9.8)})},'tense');
cap(.4,4.4,'gNBの下には、たくさんの端末がいます。');
cap(4.8,9,'SCTPが切れると、その全員に影響が出ます。');
cap(9.2,11.8,'1台の異常と、見まちがえないで。');ev(1.8,'tick');ev(5,'buzz');ev(5.2,'no');ev(8,'tick');

// ============================================================ 12. 落とし穴 ② N4 の失敗が SMF のエラーに見える
const rp_seq12=K.seq({x0:330,x1:950,y0:96,y1:500,num:true,rowH:110,actors:[
  {id:'s',label:'SMF',col:RPC.g,icon:'gear'},{id:'u',label:'UPF',col:RPC.upf,icon:'router'}],
 msgs:[{t:1,from:'s',to:'u',label:'Establishment',note:'N4 のセッションを作る'},
       {t:3,from:'u',to:'s',label:'拒否（Cause つき）',dash:true,col:RED,note:'Session Establishment の拒否'},
       {t:5.2,from:'s',to:'s',label:'SMF の応答がエラー',col:RED}]});
scene(12,'落とし穴：エラーの原因は、N4にある',TAG,(u,d,t)=>{K.bg('grid',t);rp_seq12.draw(u,1,{});
  const q=seg(u,6.2,6.8);if(q>0){pill('SBI の失敗？',140,330,GOLD,{size:18,a:q});K.cross(235,330,34,RED,seg(u,6.8,7.4))}
  if(u>8.6){K.spot(640,rp_seq12.my(1),230,.62*seg(u,8.6,9.2));
    rr(rp_seq12.ax('s')-70,rp_seq12.my(1)-44,rp_seq12.ax('u')-rp_seq12.ax('s')+140,86,14,{stroke:GOLD,lw:3,glow:GOLD,a:seg(u,9,9.6)});
    pill('N4 の Cause を見る',1100,rp_seq12.my(1),GOLD,{size:19,a:seg(u,9.2,9.8)})}
  txt('SMF の応答がエラーでも、原因は UPF 側にあることがある',640,600,19,INK,{w:700,a:seg(u,10.4,11.2)})},'tense');
cap(.4,4.6,'SMFの応答がエラーでも、原因はUPF側かもしれません。');
cap(5,8.8,'UPFが、N4で拒否することがあります。');
cap(9,11.8,'N4のCauseを、見てください。');ev(1,'up');ev(3,'no');ev(5.2,'buzz');ev(9.2,'ping');

// ============================================================ 13. まとめ
scene(11,'',TAG,(u,d,t)=>{K.bg('grid',t,{dim:.2});K.recap(u,['N 番号は、つなぎ目の名前。線とは限らない','N1 は論理。トレースは RRC と N2（NGAP）','N3 は GTP-U、N4 は PFCP。データとルール','N11 などは HTTP/2。パスのサービス名で読む'],{col:RPC.g,t0:.6,step:1.3})},'bright');
cap(.4,5,'番号は、つなぎ目の名前。流れるものは、それぞれちがいます。');
cap(5.4,10.6,'N1は論理、N3はGTP-U、N4はPFCP、N11はHTTP/2。');ev(.8,'tick');ev(2.1,'tick');ev(3.4,'tick');ev(4.7,'ok');

// ============================================================ 14. しめ
scene(14,'',TAG,(u,d,t)=>endcard(u,t,'つなぎ目ごとに、読み方がある。','参照点とプロトコル：5Gコアのつなぎ目'),'bright');
cap(.8,7,'つなぎ目ごとに、読み方がある。それを知ると、トレースが読めます。');ev(2,'big');
