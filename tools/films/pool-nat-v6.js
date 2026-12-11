// IPの割りあて設計 — IP Pool・NAT・IPv6（通信の講義室 第30章）
// 筋：1 台のクルマの住所を、Pool（どの箱から）→ NAT（書きかえる）→ IPv6（書きかえずに届く）の順に追い、サーバー側への効きまで。
const TAG=['IP ASSIGN','#6FC8F0'];
const NV='#6FC8F0';

function pn_rgba(c,a){if(c[0]!=='#')return c;const n=parseInt(c.slice(1),16);return `rgba(${n>>16},${n>>8&255},${n&255},${a})`}
function pn_note(s,a){txt(s,1240,702,14,DIM,{al:'right',a})}
// 動く玉。q は座標、label は玉の上の札
function pn_dot(q,label,col,dy){circ(q[0],q[1],9,col,{glow:col,blur:22});circ(q[0],q[1],4,'#fff');if(label)pill(label,q[0],q[1]+(dy??-36),col,{size:16})}

// ============================================================ 1. 題
scene(6,'',TAG,(u,d,t)=>{K.bg('night',t);
  K.tcu(250,480,{s:1.3,a:seg(u,.2,.8)});K.router(640,480,{s:1.3,a:seg(u,.4,1),t});K.server(1030,480,{s:1.3,a:seg(u,.6,1.2),t});
  K.link([[330,480],[560,480]],NV,{k:seg(u,1.6,3),arrow:1});K.link([[720,480],[950,480]],NV,{k:seg(u,2.4,3.8),arrow:1});
  K.flowDots([[330,480],[560,480],[720,480],[950,480]],t,GOLD2,{n:7,a:seg(u,3.8,4.4)});
  title('IPの割りあて設計','IP Pool・NAT・IPv6',seg(u,.4,1.4),{y:210,size:72,k:'通信の講義室 第30章',kc:NV})},'cool');
cap(.6,5.8,'クルマに、どんな住所を渡すか。その設計を追います。');ev(.5,'ping');ev(3,'whoosh');

// ============================================================ 2. つかみ
scene(14,'クルマの住所は、どう決まる？',TAG,(u,d,t)=>{K.bg('grid',t);
  const a1=seg(u,.2,.8);
  K.tcu(120,340,{s:1,label:'クルマ',sub:'通信機',a:a1});K.server(1160,340,{s:1,label:'サーバー',sub:'OEM側',a:a1});
  K.badge('?',120,222,GOLD,{r:24,fill:1,a:seg(u,.8,1.4)});pill('住所がほしい',120,180,GOLD,{size:17,a:seg(u,1,1.6)});
  K.zone(250,140,760,380,'通信事業者の網',NV,{a:seg(u,.6,1.2),fill:'rgba(111,200,240,.05)'});
  const it=[{x:400,f:'db',l:'Pool',a:['だれに','どの箱から'],c:NV,t0:2.2},{x:630,f:'router',l:'NAT',a:['中の住所を','外の住所に書きかえる'],c:GOLD,t0:4.4},{x:860,f:'globe',l:'IPv6',a:['プレフィックスを','配る'],c:GREEN,t0:6.6}];
  it.forEach(o=>{const a=seg(u,o.t0,o.t0+.7);K[o.f](o.x,290,{s:.9,label:o.l,col:o.c,a,t});txt(o.a[0],o.x,395,18,INK,{w:700,a});txt(o.a[1],o.x,423,18,INK,{w:700,a});
    K.burst(o.x,290,seg(u,o.t0+.2,o.t0+.9),o.c,{r:44})});
  K.link([[190,340],[248,340]],NV,{k:seg(u,1.2,1.8),arrow:1});K.link([[1012,340],[1100,340]],NV,{k:seg(u,1.4,2),arrow:1});
  pill('決め方しだいで、サーバー側の見え方も変わる',640,590,GOLD,{size:20,a:seg(u,10,10.8)})},'cool');
cap(.5,5.8,'クルマが通信を始めるとき、住所は、どう決まるのでしょう。');
cap(6.2,10.4,'だれに、どの箱から。書きかえるか、IPv6で配るか。');
cap(10.8,13.8,'サーバーにも、効いてきます。');ev(1,'tick');ev(2.4,'ping');ev(4.6,'ping');ev(6.8,'ping');

// ============================================================ 3. 割りあてる側（LTE / 5G）
scene(14,'割りあてるのは、だれか',TAG,(u,d,t)=>{K.bg('room',t,{dim:.35});
  const z1=seg(u,.3,.9);
  K.zone(60,100,1160,170,'LTE',BLUE,{a:z1});K.zone(60,290,1160,170,'5G',GREEN,{a:z1});
  K.node(300,195,230,76,'P-GW',{icon:'router',col:BLUE,sub:'IP設定を扱う',a:seg(u,1,1.6)});
  K.node(760,195,280,76,'外部の基盤',{icon:'db',col:BLUE,sub:'アドレス管理・認証',a:seg(u,1.8,2.4)});
  K.link([[415,195],[620,195]],BLUE,{k:seg(u,2.4,3.2),flow:t,lw:3});pill('連携',518,157,BLUE,{size:16,a:seg(u,3,3.6)});
  K.node(300,385,230,76,'SMF',{icon:'gear',col:GREEN,sub:'中心になる',a:seg(u,3.6,4.2),hit:seg(u,4.2,5)});
  K.node(640,385,230,76,'UPF',{icon:'router',col:GREEN,sub:'構成に含む',a:seg(u,4.2,4.8)});
  K.node(980,385,250,76,'外部データ網',{icon:'cloud',col:GREEN,sub:'構成に含む',a:seg(u,4.8,5.4)});
  txt('役目は、3 つに分けて考える',640,515,22,GOLD,{w:800,a:seg(u,6.4,7)});
  ['加入者に保持する固定値','セッション時の選択','実際の払い出し機能'].forEach((s,i)=>{const px=250+i*390,a=seg(u,7+i*.6,7.6+i*.6);rr(px-170,545,340,66,14,{fill:'rgba(8,16,30,.92)',stroke:NV,lw:2.5,a});txt(s,px,578,20,INK,{w:700,a})});
  const c=seg(u,10.6,11.2);pill('「この装置が全部IPを配る」と決めない',640,658,RED,{size:18,a:c});K.cross(448,658,22,RED,c)},'cool');
cap(.5,6.2,'LTEはP-GWと外の基盤の連携、5GはSMFが中心です。');
cap(6.6,13.4,'「この装置が全部配る」と決めず、役目を3つに分けます。');ev(1.2,'tick');ev(4.2,'ping');ev(7.2,'tick');ev(10.8,'no');

// ============================================================ 4. 容量
const pn_cells=[];for(let i=0;i<128;i++)pn_cells.push(i);
scene(15,'箱は、足りるか',TAG,(u,d,t)=>{K.bg('paper',t);
  txt('必要な数',300,100,24,NV,{w:800,a:seg(u,.2,.8)});
  K.table(50,128,{cols:[{label:'数えるもの',w:320},{label:'例',w:180,al:'r',mono:true}],
    rows:[['台数','10,000'],['同時オンライン率','35 %'],['1台のセッション数','1'],['余裕','20 %'],['必要な数',{s:'4,200',col:GOLD}]],k:seg(u,1,6.5)*5,rowH:52,size:20,col:NV,hl:[[4,-1,GOLD]]});
  txt('台数 × 同時オンライン率 × セッション数 × 余裕',300,470,17,DIM,{a:seg(u,6.6,7.2)});txt('→ 切り上げて、必要な数',300,498,17,DIM,{a:seg(u,6.8,7.4)});
  txt('プールの箱（/19）',920,100,22,NV,{w:800,a:seg(u,.2,.8)});
  const gx=640,gy=130,cw=35;
  const nu=Math.floor(seg(u,7.6,11)*66);
  pn_cells.forEach(i=>{const cx=gx+(i%16)*cw,cy=gy+Math.floor(i/16)*cw;let col='rgba(147,160,181,.35)',f=null;
    if(i>=125){const a=seg(u,4.4,5);col=GOLD;f=pn_rgba(GOLD,.55*a)}
    else if(i<nu){col=BLUE;f=pn_rgba(BLUE,.7)}
    rr(cx,cy,cw-4,cw-4,5,{stroke:col,lw:i<nu||i>=125?2:1.2,fill:f,a:seg(u,.4,1.2)})});
  txt('総数 8,192 − 予約 64 ＝ 使える 8,128',920,430,22,INK,{w:800,a:seg(u,5.2,5.8)});
  [['使用中',BLUE],['予約・除外',GOLD],['空き','rgba(147,160,181,.6)']].forEach((l,i)=>{const px=690+i*190;rr(px-12,468,18,18,4,{stroke:l[1],lw:2,fill:i<2?pn_rgba(l[1],.6):null,a:seg(u,5.8,6.4)});txt(l[0],px+18,477,17,INK,{al:'left',a:seg(u,5.8,6.4)})});
  txt('予約・除外：製品要件・運用予約・固定IP・隔離・将来分',640,535,18,GOLD,{a:seg(u,8,8.6)});
  pill('空きに見えるのに、割りあてられない所がある',640,585,GOLD,{size:18,a:seg(u,9,9.6)});
  pill('「全部から2個引く」と決めつけない',640,640,RED,{size:18,a:seg(u,11.8,12.4)});
  K.stamp('4,200 ＜ 8,128',1060,640,GREEN,seg(u,11,11.8),{size:26,fade:seg(u,13,14)});
  pn_note('数字は説明用の例／図は説明用のイメージ',1)},'cool');
cap(.5,6.4,'必要な数は、台数と同時オンライン率などから計算します。');
cap(6.8,11.4,'使える数は、箱の総数から、予約した分を引きます。');
cap(11.8,14.9,'一律に2個引く、とは決めません。');ev(2,'tick');ev(4.6,'tick');ev(8,'tick');ev(11.2,'ok');

// ============================================================ 5. NAT：書きかえる
scene(14,'NAT：中の住所を、外の住所に',TAG,(u,d,t)=>{K.bg('grid',t);
  const ys=[220,360,500],ad=['10.20.0.11','10.20.0.12','10.20.0.13'],nm=['A','B','C'];
  K.router(560,360,{s:1.2,label:'NAT',sub:'書きかえる',col:GOLD,a:seg(u,.4,1),t});K.server(1130,360,{s:1,label:'サーバー',sub:'OEM側',a:seg(u,.4,1)});
  ys.forEach((y,i)=>{const a=seg(u,.2+i*.2,.8+i*.2);K.tcu(100,y,{s:.6,a});txt('クルマ'+nm[i],100,y+52,16,DIM,{a});pill(ad[i],245,y,NV,{size:17,a});
    const P=[[310,y],[480,360]];K.link(P,DIM,{dim:1,a:a*.8})});
  K.link([[640,360],[1050,360]],DIM,{dim:1,a:seg(u,.6,1.2)});
  pill('203.0.113.5',860,450,GOLD,{size:18,a:seg(u,1.4,2)});txt('NATの外側の住所',860,490,16,DIM,{a:seg(u,1.4,2)});
  [0,1,2].forEach(i=>{const p=seg(u,2+i*3,5+i*3);if(p>0&&p<1){const pts=[[310,ys[i]],[480,360],[640,360],[1050,360]];const e=ease(p),q=along(pts,e);
    pn_dot(q,q[0]<560?ad[i]:'203.0.113.5',q[0]<560?NV:GOLD,-34)}});
  const hit=Math.max(seg(u,3.2,3.8),0);
  if(u>11)pill('サーバーに見えるのは、外側の住所だけ',640,630,GOLD,{size:20,a:seg(u,11,11.8)});
  pn_note('住所は説明用の例（10.20.0.0/20 と文書用の 203.0.113.0/24）',1)},'cool');
cap(.5,4.6,'NATは、中の住所を、外の住所に書きかえます。');
cap(5,10.4,'クルマごとの住所は、外へ出るとき、外側の住所になります。');
cap(10.8,13.9,'サーバーが見るのは、外側の住所です。');ev(3.6,'whoosh');ev(6.6,'whoosh');ev(9.6,'whoosh');ev(11.2,'ok');

// ============================================================ 6. NAT：変換の表
const pn_fl=[['10.20.0.11:50001','203.0.113.5:40001',1.5],['10.20.0.12:50002','203.0.113.5:40002',2.8],['10.20.0.11:50003','203.0.113.5:40003',4.1],['10.20.0.13:50001','203.0.113.5:40004',5.4],['10.20.0.12:50004','203.0.113.5:40005',6.7]];
scene(15,'NAT：変換の表',TAG,(u,d,t)=>{K.bg('room',t,{dim:.4});
  const ex=i=>9.6+i*.8;
  const rows=[],idx=[];pn_fl.forEach((f,i)=>{if(u>=f[2]&&u<ex(i)){rows.push([f[0],f[1],'']);idx.push(i)}});
  const hl=[];idx.forEach((i,r)=>{if(u<pn_fl[i][2]+.9)hl.push([r,-1,GOLD])});
  const T=K.table(50,110,{cols:[{label:'中の住所：ポート',w:290,mono:true},{label:'外の住所：ポート',w:290,mono:true},{label:'タイマー',w:210}],rows:rows,k:rows.length,rowH:50,size:19,col:GOLD,hl});
  idx.forEach((i,r)=>{const rem=u<8?1:1-seg(u,8,ex(i));const y=T.rowY(r),bx=T.colX(2)+16;
    rr(bx,y-8,170,16,8,{stroke:DIM,lw:1.5});if(rem>0)rr(bx+2,y-6,166*rem,12,6,{fill:rem>.5?GREEN:rem>.25?GOLD:RED})});
  pn_fl.forEach((f,i)=>{if(u>=f[2]&&u<f[2]+.6)K.burst(1050,440,seg(u,f[2],f[2]+.6),GOLD,{r:50})});
  txt(String(rows.length),1050,215,110,GOLD,{w:900,a:seg(u,.6,1.2)});txt('同時フロー（流れ）',1050,300,20,INK,{w:700,a:seg(u,.6,1.2)});
  K.router(1050,440,{s:1,label:'NAT',col:GOLD,t});
  const cur=.6*seg(u,1,1.6)+seg(u,7.6,8.2)+seg(u,9.4,10);
  K.steps(440,590,780,[{label:'流れが始まる',sub:'行が増える'},{label:'時間がたつ',sub:'タイマーが減る'},{label:'期限切れ',sub:'行が外れる'}],cur,{t});
  pn_note('表の動きとポート番号は、説明用のイメージ',1)},'cool');
cap(.5,6.4,'流れが増えると、変換の表の行も増える、と考えます。');
cap(6.8,10.8,'ポートも変換して、外側の住所を共有します。');
cap(11.2,14.9,'期限が切れた行は、表から外れます。');ev(1.5,'tick');ev(2.8,'tick');ev(4.1,'tick');ev(5.4,'tick');ev(6.7,'tick');ev(10,'dn');

// ============================================================ 7. NAT：容量
scene(15,'IPは取れるのに、つながらない',TAG,(u,d,t)=>{K.bg('room',t,{dim:.3});
  K.tcu(120,520,{s:.9,label:'クルマ',a:seg(u,.2,.8)});K.router(560,520,{s:1,label:'NAT',col:GOLD,t,a:seg(u,.2,.8)});K.server(1130,520,{s:1,label:'サーバー',a:seg(u,.2,.8)});
  const ok=seg(u,.8,1.4);check(120,430,22,GREEN,ok);pill('IPは取得ずみ',120,395,GREEN,{size:16,a:ok});
  const L1=[[200,520],[480,520]],L2=[[640,520],[1050,520]];K.link(L1,DIM,{dim:1});K.link(L2,DIM,{dim:1});
  K.flowDots(L2,t,GOLD2,{n:4,a:seg(u,1.4,2)*(1-seg(u,11,11.6))});
  K.gauge(380,250,100,.22,'外側のIP',{a:seg(u,.6,1.2),col:GREEN});
  K.gauge(720,250,100,.22+.78*ease(seg(u,3,9)),'ポート・同時フロー',{a:seg(u,.6,1.2)});
  txt('空きあり',380,372,18,GREEN,{w:700,a:seg(u,2,2.6)});
  const full=seg(u,9,9.6);txt('いっぱい',720,372,18,RED,{w:700,a:full});
  const p=seg(u,10,12);if(p>0&&p<1){pn_dot(along(L1,ease(p)),'新しい接続',BLUE,-34)}
  if(p>=1){K.cross(480,520,36,RED,seg(u,12,12.5));pill('新規TCPだけ失敗',560,610,RED,{size:19,a:seg(u,12.2,12.8)})}
  pn_note('図は説明用のイメージ',1)},'tense');
cap(.5,6.4,'NATの容量は、外側のIPの数だけでは決まりません。');
cap(6.8,10.8,'ポートと、同時に覚える流れにも限りがあります。');
cap(10.8,14.9,'IPは取れても、新規TCPだけ失敗することも。');ev(1,'ok');ev(9.2,'alarm');ev(12,'no');

// ============================================================ 8. IPv6：書きかえず届く
scene(14,'IPv6：プレフィックスを配る',TAG,(u,d,t)=>{K.bg('grid',t);
  K.zone(40,100,590,470,'IPv4 ＋ NAT',GOLD,{a:seg(u,.3,.9)});K.zone(650,100,590,470,'IPv6',GREEN,{a:seg(u,.3,.9)});
  const a1=seg(u,.6,1.2);
  K.tcu(110,330,{s:.7,a:a1});K.router(330,330,{s:.8,label:'NAT',col:GOLD,t,a:a1});K.server(550,330,{s:.7,a:a1});
  K.tcu(720,330,{s:.7,a:a1});K.server(1160,330,{s:.7,a:a1});
  const L=[[170,330],[260,330],[400,330],[490,330]],R=[[780,330],[1100,330]];
  K.link(L,DIM,{dim:1,a:a1});K.link(R,DIM,{dim:1,a:a1});
  const p=seg(u,2,7),q=seg(u,2,7);
  if(p>0&&p<1){const c=along(L,ease(p));pn_dot(c,c[0]<330?'10.20.0.11':'203.0.113.5',c[0]<330?NV:GOLD,-38)}
  if(q>0&&q<1){const c=along(R,ease(q));pn_dot(c,'2001:db8:1::10',GREEN,-38)}
  const r=seg(u,7.4,8);txt('NATが書きかえる',330,450,20,GOLD,{w:700,a:r});txt('/64のプレフィックスを配る',930,450,20,GREEN,{w:700,a:r});
  pill('アドレスは端末がSLAACで作る',930,520,GREEN,{size:17,a:seg(u,9,9.6)});
  pn_note('住所は文書用の範囲の例。IPv6側の玉の動きは説明用のイメージ',1)},'cool');
cap(.5,5.4,'IPv4では、出口のNATで住所が変わることがあります。');
cap(5.8,10,'IPv6では、ベアラごとにプレフィックスが配られます。');
cap(10.4,13.9,'アドレスは、端末がSLAACで作ります。');ev(2,'whoosh');ev(7.6,'ok');

// ============================================================ 9. IPv6：アプリまで試す
scene(15,'IPv6は、アプリまで試す',TAG,(u,d,t)=>{K.bg('grid',t);
  K.steps(640,150,1180,[{label:['IPv6対応','のTCU']},{label:['加入者の','IP種別']},{label:['網の','セッション設定']},{label:'DNS'},{label:'サーバー'},{label:['セキュリティ','機器']}],seg(u,.6,6.6)*6,{t});
  K.console(50,300,600,260,['> 名前をたずねる（A と AAAA）','A     192.0.2.10','AAAA  2001:db8:2::10','（AAAA が返ってきた）'],seg(u,7,11)*4,{title:'DNS の答え（例）',col:GREEN,hl:u>11.4?2:null,hlc:GREEN,t});
  const a=seg(u,9.6,10.2);
  K.tcu(790,440,{s:.7,a});K.server(1150,440,{s:.7,a});
  K.link([[850,420],[1090,420]],GREEN,{k:seg(u,10.2,11),arrow:1,a});
  K.link([[1090,470],[850,470]],RED,{k:seg(u,11.2,12),dim:1,a});K.cross(970,470,26,RED,seg(u,12,12.5));
  pill('IPv6の戻り経路がない',970,540,RED,{size:17,a:seg(u,12.2,12.8)});
  K.clock(790,330,{s:.55,h:3,a:seg(u,12.6,13.2)});txt('接続が遅くなる',900,330,18,GOLD,{a:seg(u,12.8,13.4)})},'cool');
cap(.5,6.2,'IPv6は、TCUから、サーバーや守りの機器まで通して試します。');
cap(6.6,11,'名前の答えにAAAAが返ってきても、安心できません。');
cap(11.4,14.9,'戻り経路がないと、遅くなることがあります。');ev(1.2,'tick');ev(2.4,'tick');ev(3.6,'tick');ev(4.8,'tick');ev(7.4,'tick');ev(12,'no');

// ============================================================ 10. IPv6-only 網で IPv4 宛て
scene(14,'IPv6だけの網で、IPv4宛てへ',TAG,(u,d,t)=>{K.bg('world',t,{dim:.35});
  K.zone(40,110,700,520,'IPv6だけの網',GREEN,{a:seg(u,.3,.9)});
  const a1=seg(u,.6,1.2);
  K.tcu(120,400,{s:.9,label:'クルマ',a:a1});
  K.node(470,250,200,70,'DNS64',{icon:'db',col:GREEN,sub:'名前の答え',a:seg(u,1.4,2)});
  K.node(470,400,200,70,'NAT64',{icon:'router',col:GREEN,sub:'変換',a:seg(u,2,2.6)});
  K.server(1110,400,{s:1,label:'サーバー',sub:'IPv4宛て',a:a1});
    const L1=[[190,400],[366,400]],L2=[[574,400],[1040,400]];
  K.link(L1,GREEN,{k:seg(u,3.2,4),arrow:1});K.link(L2,GREEN,{k:seg(u,3.6,4.6),arrow:1});
  K.flowDots(L1,t,GOLD2,{n:3,a:seg(u,4.6,5.2)});K.flowDots(L2,t,GOLD2,{n:5,a:seg(u,4.6,5.2)});
  pill('変換の構成を、あらかじめ検討する',470,500,GREEN,{size:18,a:seg(u,5,5.6)});
  const b=seg(u,8,8.8);pill('IPv4の数字を、そのまま指定すると',400,590,GOLD,{size:19,a:b});K.badge('?',640,590,GOLD,{r:22,fill:1,a:b});
  pill('成功すると決めつけない',900,590,GOLD,{size:19,a:seg(u,9.4,10)})},'cool');
cap(.5,5.8,'IPv6だけの網からIPv4宛てへは、変換の構成を検討します。');
cap(6.2,10,'DNS64とNAT64などを検討します。');
cap(10.2,13.9,'IPv4の数字の直接指定は、成功と決めません。');ev(2.2,'tick');ev(3.6,'whoosh');ev(8.2,'ping');

// ============================================================ 11. 落とし穴①：プールを拡張した日
scene(15,'落とし穴：新しい範囲だけ失敗',TAG,(u,d,t)=>{K.bg('room',t,{dim:.3});
  txt('プールを足したら、登録だけで終えない',320,100,22,NV,{w:800,a:seg(u,.2,.8)});
  K.checklist(50,128,540,[{label:'プールの登録'},'経路の広報','OEM側の戻り経路','ACL','NAT','監視','使用量との対応','HAのときの重複防止'],seg(u,1,8)*8,{rowH:50,col:NV});
  txt('古い範囲と、新しい範囲を比べる',900,100,22,GOLD,{w:800,a:seg(u,8.4,9)});
  K.table(620,128,{cols:[{label:'順にたしかめる',w:310},{label:'古い',w:100,al:'c'},{label:'新しい',w:100,al:'c'}],
    rows:[['払い出し',{s:'○',col:GREEN},{s:'○',col:GREEN}],['出口の送信',{s:'○',col:GREEN},{s:'○',col:GREEN}],['OEMの到着',{s:'○',col:GREEN},{s:'○',col:GREEN}],['OEMの返信',{s:'○',col:GREEN},{s:'✕',col:RED}],['MNO側の復路',{s:'○',col:GREEN},{s:'―',col:DIM}]],
    k:seg(u,9,13)*5,rowH:50,size:19,col:GOLD,hl:u>12?[[3,2,RED]]:[]});
  pill('OEM側の戻り経路・ACLを、新しい範囲にも',920,520,GOLD,{size:17,a:seg(u,13,13.8)});
  pn_note('架空の1件の例',seg(u,10,10.6))},'tense');
cap(.5,7,'範囲を足したら、経路、ACL、NATまで、全部そろえます。');
cap(7.4,12,'古い範囲と新しい範囲を、順に比べて、差を探します。');
cap(12.4,14.9,'OEM側の設定も、見ます。');ev(1.2,'tick');ev(9.4,'tick');ev(12,'no');

// ============================================================ 12. 落とし穴②：決め打ちと ICMPv6
scene(13,'落とし穴：IPv4の決め打ち',TAG,(u,d,t)=>{K.bg('paper',t);
  txt('短い固定長の欄',330,110,22,GOLD,{w:800,a:seg(u,.3,.9)});
  const n=15,cw=34,x0=330-n*cw/2,y=190;
  for(let i=0;i<n;i++)rr(x0+i*cw,y,cw-3,44,5,{stroke:GOLD,lw:2,a:seg(u,.3,.9)});
  const s4='192.0.2.10',s6='2001:db8:1234:5678::10';
  const k4=Math.floor(seg(u,1.2,2.6)*s4.length);
  if(u<4.4)for(let i=0;i<k4;i++)txt(s4[i],x0+i*cw+cw/2-1,y+23,22,INK,{w:700});
  if(u<4.4&&k4>=s4.length)check(x0+n*cw+30,y+22,20,GREEN,seg(u,2.6,3));
  if(u>=4.4){const k6=Math.floor(seg(u,4.4,7)*s6.length);for(let i=0;i<k6;i++){const px=x0+i*cw+cw/2-1,out=i>=n;txt(s6[i],px,y+23+(out?seg(u,7,8)*40:0),22,out?RED:INK,{w:700,a:out?1-seg(u,7.4,8.2):1})}
    if(k6>n)pill('入りきらない',330,y+100,RED,{size:18,a:seg(u,6,6.6)})}
  txt('server = "192.0.2.10"',330,360,24,INK,{w:700,a:seg(u,8.4,9)});pill('IPv4の数字を、文字で決め打ち',330,410,RED,{size:18,a:seg(u,9,9.6)});
  K.firewall(930,300,{s:1.1,k:seg(u,.4,2),t,label:'守りの機器',a:seg(u,.3,.9)});
  const f=seg(u,9.6,10.4);pill('ICMPv6を、まとめて遮断',930,440,RED,{size:19,a:f});pill('経路MTUの検出に影響する場合がある',930,490,GOLD,{size:17,a:seg(u,10.6,11.2)})},'tense');
cap(.5,6.4,'IPv4の数字を前提にした欄やコードは、IPv6で問題になります。');
cap(6.8,11,'ICMPv6の一括遮断は、通信に影響する場合があります。');
cap(11.4,12.9,'試験で見つけます。');ev(1.4,'tick');ev(6,'no');ev(9.8,'buzz');

// ============================================================ 13. まとめ
scene(11,'',TAG,(u,d,t)=>{K.bg('grid',t,{dim:.2});K.recap(u,['Pool：需要・予約・冗長化を合わせて決める','NAT：ポート・同時フロー・タイマーも設計する','IPv6：アプリまで通して試す','範囲を足したら、経路・ACL・NATまで合わせる'],{col:NV,t0:.6,step:1.3})},'bright');
cap(.5,5.4,'箱の数、変換の表、IPv6の確認。どれも設計です。');
cap(5.8,10.8,'決め方は、サーバーの側にも効いてきます。');ev(.8,'tick');ev(2.1,'tick');ev(3.4,'tick');ev(4.7,'ok');

// ============================================================ 14. しめ
scene(14,'',TAG,(u,d,t)=>endcard(u,t,'住所は、割りあて方で決まる。','Pool・NAT・IPv6 の設計'),'bright');
cap(.8,7,'どの箱から、どう届けるか。設計が、つながり方を決めます。');ev(2,'big');
