// インタフェースとプロトコル — 4Gコアのつなぎ目に、何が流れるか（コアネットワーク講義 第05章）
// 筋：1台のクルマの通信を、つなぎ目（インタフェース）ごとに追う。「どのプロトコルの、何層目に、何が載るか」。
const TAG=['INTERFACES 4G','#7FA8F5'];
const I4={s1:GOLD,gtp:TEAL,gu:GREEN,dia:'#B79CF2',rt:'#7FA8F5'};

// 小さな札を横に並べる（中心 cx、高さ y）
function i4_row(items,cx,y,col,a,size){size=size||17;const ws=items.map(s=>tw(s,size,700)+26),gap=16,tot=ws.reduce((p,q)=>p+q,0)+gap*(items.length-1);let px=cx-tot/2;
  items.forEach((s,i)=>{pill(s,px+ws[i]/2,y,Array.isArray(col)?col[i]:col,{size,a:a[i]});px+=ws[i]+gap})}
function i4_note(s,a){txt(s,1240,700,14,DIM,{al:'right',a})}

// ---- 4G コアの見取り図 ----
const I4P={ue:[95,500],enb:[340,500],sgw:[620,500],pgw:[900,500],ext:[1170,500],hss:[340,230],mme:[620,230],pcrf:[900,230]};
const I4N={enb:['eNodeB','cell',TEAL],sgw:['S-GW','router',TEAL],pgw:['P-GW','router',TEAL],mme:['MME','operator',TEAL],hss:['HSS','db',TEAL],pcrf:['PCRF','doc',TEAL]};
const I4HS={ue:[42,44],ext:[56,36]};
function i4_hs(id){return I4HS[id]||[72,34]}
// 2 つの装置のあいだの線（装置の縁から縁まで）
function i4_edge(a,b){const pa=I4P[a],pb=I4P[b],dx=pb[0]-pa[0],dy=pb[1]-pa[1],ha=i4_hs(a),hb=i4_hs(b);
  const ta=Math.min(ha[0]/(Math.abs(dx)||1e-6),ha[1]/(Math.abs(dy)||1e-6))+.012,tb=Math.min(hb[0]/(Math.abs(dx)||1e-6),hb[1]/(Math.abs(dy)||1e-6))+.012;
  return [[pa[0]+dx*ta,pa[1]+dy*ta],[pb[0]-dx*tb,pb[1]-dy*tb]]}
const I4L=[['LTE-Uu','ue','enb',0],['S1-MME','enb','mme',1],['S1-U','enb','sgw',2],['S11','mme','sgw',2],['S5/S8','sgw','pgw',2],['S6a','mme','hss',3],['Gx','pcrf','pgw',3],['SGi','pgw','ext',0]];
const I4FC=[DIM,I4.s1,I4.gtp,I4.dia];
function i4_nodes(u,t,a,o){o=o||{};
  K.tcu(I4P.ue[0],I4P.ue[1],{s:.8,label:'クルマ',a:a});
  K.cloud(I4P.ext[0],I4P.ext[1],{s:.8,label:'外部網',a:a});
  Object.keys(I4N).forEach((id,i)=>{const n=I4N[id],p=I4P[id];K.node(p[0],p[1],140,64,n[0],{icon:n[1],col:o.col&&o.col[id]||n[2],a:a,hit:o.hit&&o.hit[id]})})}
// 線と名前。k[i]＝のび具合、fam[i]＝色の系統（0 は灰色）、la[i]＝名前の濃さ
function i4_lines(u,t,o){I4L.forEach((L,i)=>{const e=i4_edge(L[1],L[2]),k=o.k?o.k[i]:1,f=o.fam?o.fam[i]:0,col=f?I4FC[f]:DIM;
  if(k>0)K.link(e,col,{k:k,lw:f?4:3,a:f?1:.8});
  if(f&&o.dots&&k>=1)K.flowDots(e,t,col,{n:3,speed:.25,r:5,a:o.dots});
  const la=o.la?o.la[i]:1;if(la>0){const m=[(e[0][0]+e[1][0])/2,(e[0][1]+e[1][1])/2];pill(L[0],m[0],m[1],f?col:'#9FB3D9',{size:16,a:la,fill:'rgba(6,12,24,.95)'})}})}

// ============================================================ 1. 題
scene(6,'',TAG,(u,d,t)=>{K.bg('grid',t);
  const a=seg(u,.2,1);
  i4_nodes(u,t,a*.9);i4_lines(u,t,{k:I4L.map(()=>seg(u,.6,2.4)),fam:[0,1,2,2,2,3,3,0],dots:seg(u,3,4),la:I4L.map(()=>0)});
  rr(150,278,980,190,20,{fill:'rgba(6,12,24,.96)',a:seg(u,.4,1.2)});
  title('インタフェースとプロトコル','4Gコアのつなぎ目に、何が流れるか',seg(u,.4,1.4),{y:360,size:58,k:'コアネットワーク講義 第5章',kc:I4.rt})},'cool');
cap(.6,5.8,'4Gコアの、装置と装置をつなぐ線。その上を、何が流れるのか。');ev(.5,'ping');ev(3,'whoosh');

// ============================================================ 2. つかみ：どの線も同じに見える
const I4PATH=[[95,500],[340,500],[620,500],[900,500],[1170,500]];
scene(14,'図ではどれも同じ線',TAG,(u,d,t)=>{K.bg('grid',t);
  const na=seg(u,.2,1);
  i4_nodes(u,t,na);
  i4_lines(u,t,{k:I4L.map((_,i)=>seg(u,1.4+i*.5,2+i*.5)),fam:null,la:I4L.map((_,i)=>seg(u,1.9+i*.5,2.4+i*.5))});
  // クルマの 1 通が、道を進む
  const p=seg(u,7.2,11.6);if(p>0&&p<1){const q=along(I4PATH,ease(p));circ(q[0],q[1]-34,9,GOLD2,{glow:GOLD2,blur:22});circ(q[0],q[1]-34,4,'#fff')}
  K.badge('?',560,332,RED,{r:20,fill:1,a:seg(u,6,6.6)});K.badge('?',800,466,RED,{r:20,fill:1,a:seg(u,6.2,6.8)});K.badge('?',668,332,RED,{r:20,fill:1,a:seg(u,6.4,7)});
  pill('つなぎ目ごとに、載るものが違う',640,625,I4.rt,{size:24,a:seg(u,9,9.8)});
  },'cool');
cap(.5,6.4,'4Gのコアは、装置と装置を「つなぎ目」でつないでいる。');
cap(6.8,13.6,'図ではどれも同じ線。でも、流れるものは違う。');ev(1.5,'tick');ev(3.5,'tick');ev(5.5,'tick');ev(7.4,'whoosh');ev(9.2,'ping');

// ============================================================ 3. 三つの運び方
scene(15,'三つの運び方',TAG,(u,d,t)=>{K.bg('grid',t);
  const T=[1.2,4.8,8.4];
  const fam=I4L.map(L=>{const f=L[3];return f&&u>=T[f-1]?f:0});
  i4_nodes(u,t,1);
  i4_lines(u,t,{fam,dots:1,la:I4L.map(()=>1)});
  I4L.forEach((L,i)=>{const f=L[3];if(f){const e=i4_edge(L[1],L[2]);K.burst((e[0][0]+e[1][0])/2,(e[0][1]+e[1][1])/2,seg(u,T[f-1],T[f-1]+.7),I4FC[f],{r:50})}});
  i4_row(['S1AP／SCTP：基地局とコアの制御','GTP：トンネル（制御とデータ）','Diameter：要求と応答でデータを取る'],640,618,[I4.s1,I4.gtp,I4.dia],[seg(u,T[0],T[0]+.6),seg(u,T[1],T[1]+.6),seg(u,T[2],T[2]+.6)],17);
  txt('LTE-Uu は無線の制御、SGi は IP のまま外へ',640,672,16,DIM,{a:seg(u,11,11.8)});
  },'cool');
cap(.5,4.4,'基地局とコアの制御は、S1AP。');
cap(4.8,8.2,'トンネルを作るのは、GTP。');
cap(8.6,14.6,'要求と応答でデータを取るのは、Diameter。');ev(1.2,'ping');ev(4.8,'ping');ev(8.4,'ping');

// ============================================================ 4. S1-MME：積み木と包み
scene(16,'S1-MME：SCTPの上にS1AP、その中にNAS',TAG,(u,d,t)=>{K.bg('paper',t);
  pill('積み木で見る',250,130,I4.s1,{size:19,a:seg(u,.3,.9)});pill('包みで見る',900,130,I4.s1,{size:19,a:seg(u,4,4.6)});
  K.stack(250,330,380,[{label:'SCTP',sub:'ポート 36412',col:BLUE},{label:'S1AP',sub:'PPID 18',col:I4.s1},{label:'NAS-PDU',sub:'端末と MME が読む',col:TEAL}],{k:seg(u,.6,3.6)*3,h:84});
  K.encap(900,330,[{label:['NAS','メッセージ'],col:TEAL,w:210},{label:'S1AP',col:I4.s1,w:140},{label:'SCTP',col:BLUE,w:150}],seg(u,4.6,8.2)*2.999,{h:110});
  // eNodeB は読まない
  const a=seg(u,9.4,10);
  K.node(330,570,170,64,'eNodeB',{icon:'cell',col:TEAL,a});
  K.eye(520,570,{s:.8,look:Math.sin(u*2)*.5,a:seg(u,9.8,10.4)});K.cross(595,570,34,RED,seg(u,10.4,10.9));
  pill('NAS は読まずに、そのまま受け渡す',900,570,GOLD,{size:18,a:seg(u,10.6,11.2)});
  txt('NAS の完全性保護は、端末と MME の間で完結する',640,650,18,DIM,{a:seg(u,12.4,13)});
  },'cool');
cap(.5,4.6,'S1-MMEは、SCTPの上にS1APを載せる。');
cap(5,9.2,'NASは、S1APの中に包んで運ぶ。');
cap(9.6,15.8,'eNodeBは中身を読まず、そのまま受け渡す。');ev(1,'tick');ev(2,'tick');ev(3,'tick');ev(5.2,'whoosh');ev(7,'whoosh');ev(10.5,'no');

// ============================================================ 5. S1AP：最初のメッセージと、IDの組
const i4_seq5=K.seq({x0:40,x1:600,y0:100,y1:410,rowH:120,actors:[{id:'e',label:'eNodeB',col:TEAL,icon:'cell'},{id:'m',label:'MME',col:TEAL,icon:'operator'}],
 msgs:[{t:1,from:'e',to:'m',label:'Initial UE Message',note:'eNB UE ID だけ',col:I4.s1},{t:7,from:'m',to:'e',label:'Downlink NAS Transport',dash:true,note:'MME UE ID を初めて伝える',col:I4.s1}]});
scene(16,'S1AP：端末ごとの接続と、IDの組',TAG,(u,d,t)=>{K.bg('grid',t);
  i4_seq5.draw(u,1,{});
  K.console(630,100,610,320,['S1AP  InitialUEMessage  (eNB → MME)','  eNB-UE-S1AP-ID : 4711','  NAS-PDU : Attach request','  TAI : PLMN 00 f1 10 / TAC 0x1234','  EUTRAN-CGI : PLMN 00 f1 10 / cell 0x01A2B03','  RRC-Establishment-Cause : mo-Signalling','  S-TMSI : （なし）'],seg(u,2,6.4)*7,{title:'trace — S1AP',hl:[1],hlc:GOLD,col:I4.s1,size:16});
  // ID の組
  const c1=seg(u,2.4,3.2),c2=seg(u,8,8.8),pr=seg(u,11,11.8);
  const cd=(px,s,sub,col,a)=>{rr(px,440,265,92,14,{fill:'rgba(8,16,30,.94)',stroke:col,lw:2.5,a,glow:col,blur:12});txt(s,px+132,468,18,INK,{w:700,a});txt(sub,px+132,505,15,col,{a})};
  cd(40,'eNB UE S1AP ID','24 ビット・eNodeB が割り当て',TEAL,c1);cd(335,'MME UE S1AP ID','32 ビット・MME が割り当て',GOLD,c2);
  txt('＋',318,486,30,INK,{w:900,a:c2});
  if(pr>0){rr(32,432,576,108,18,{stroke:GREEN,lw:3,a:pr,glow:GREEN,dash:[8,6]});pill('二つの ID の組で、1 台の端末',320,575,GREEN,{size:18,a:pr})}
  pill('最初に見る欄：どの端末か、どこにいるか',935,470,GOLD,{size:18,a:seg(u,6.6,7.4)});
  pill('片方だけで探すと、別の端末に当たることがある',320,640,RED,{size:17,a:seg(u,13,13.8)});
  i4_note('架空の 1 件の例',seg(u,2,2.6));
  },'cool');
cap(.5,6.4,'Attachの最初に、eNodeBが最初のメッセージを送る。');
cap(6.8,11,'MME側のIDは、最初の応答で初めて伝わる。');
cap(11.4,15.8,'二つのIDの組で、1台の端末を指す。');ev(1,'up');ev(2.4,'tick');ev(7,'dn');ev(8,'tick');ev(11,'ok');

// ============================================================ 6. GTP：データと制御の二つ
scene(15,'GTP：UDPの上に、TEIDを持つ',TAG,(u,d,t)=>{K.bg('grid',t);
  pill('S1-U：ユーザーデータ',250,150,I4.gu,{size:19,a:seg(u,.3,.9)});pill('S11：セッションの制御',790,150,I4.gtp,{size:19,a:seg(u,.3,.9)});
  const hl=u>9?1:undefined;
  const ys=K.stack(250,330,380,[{label:'UDP',sub:'ポート 2152',col:BLUE},{label:'GTP-U',sub:'TEID・長さ',col:I4.gu},{label:'ユーザーの IP',sub:'G-PDU（種別 255）',col:GOLD}],{k:seg(u,.6,3.6)*3,hl,h:80});
  const ys2=K.stack(790,330,380,[{label:'UDP',sub:'ポート 2123',col:BLUE},{label:'GTPv2-C',sub:'TEID・番号',col:I4.gtp},{label:'IE の並び',sub:'IMSI・APN…',col:GOLD}],{k:seg(u,1.2,4.2)*3,hl,h:80});
  const la=seg(u,5,5.8);line(440,ys[0],600,ys2[0],BLUE,3,{dash:[8,6],a:la});pill('どちらも UDP の上',520,ys[0]+48,BLUE,{size:16,a:la});
  const ta=seg(u,9.4,10.2);pill('ヘッダーに TEID（32 ビット）',250,555,I4.gu,{size:17,a:ta});pill('ヘッダーに TEID と 24 ビットの番号',790,555,I4.gtp,{size:17,a:ta});
  txt('TEID：どのトンネルかを見分ける番号',520,640,20,GOLD2,{w:700,a:seg(u,11,11.8)});
  },'cool');
cap(.5,5.2,'データはGTP-U、制御はGTPv2-C。どちらもUDPの上。');
cap(5.6,10,'どちらも、ヘッダーにTEIDという番号を持つ。');
cap(10.4,14.8,'TEIDで、どのトンネルかを見分ける。');ev(1,'tick');ev(2,'tick');ev(3,'tick');ev(5.2,'ping');ev(9.6,'ok');

// ============================================================ 7. TEIDの向き
scene(16,'TEIDは、受け取る側が決めて教える',TAG,(u,d,t)=>{K.bg('paper',t);
  const na=seg(u,.2,.9);
  K.node(190,330,200,92,'eNodeB',{icon:'cell',col:TEAL,a:na,hit:seg(u,8.6,9.4)});K.node(1090,330,200,92,'S-GW',{icon:'router',col:TEAL,a:na,hit:seg(u,5.8,6.6)});
  const U=[[300,300],[980,300]],Dn=[[980,360],[300,360]];
  K.link(U,GOLD,{k:seg(u,1.4,2.6),arrow:1});K.link(Dn,GREEN,{k:seg(u,6.8,8),arrow:1});
  pill('上り',640,262,GOLD,{size:18,a:seg(u,1.8,2.4)});pill('下り',640,398,GREEN,{size:18,a:seg(u,7,7.6)});
  const p=seg(u,3,5.8);if(p>0&&p<1)packet(U,p,'TEID：S-GW の番号',GOLD,{size:17});
  const q=seg(u,8.2,11);if(q>0&&q<1)packet(Dn,q,'',GREEN);
  const a1=seg(u,5.6,6.4),a2=seg(u,9,9.8);
  pill('S-GW が決めた番号',1090,420,GOLD,{size:17,a:a1});pill('eNodeB が決めた番号',190,420,GREEN,{size:17,a:a2});
  txt('下りの TEID：eNodeB の番号',640,436,18,GREEN,{w:700,a:seg(u,9.4,10.2)});
  txt('≠',640,330,34,RED,{w:900,a:seg(u,10.2,10.8)});
  pill('受け取る側が決めて、相手に教える',640,500,I4.rt,{size:21,a:seg(u,11,11.8)});
  pill('F-TEID',640,553,GOLD,{size:19,a:seg(u,11.8,12.4)});
  K.encap(640,610,[{label:'TEID',col:GOLD,w:140},{label:'IP アドレス',col:TEAL,w:200}],seg(u,12,13.6)*1.999,{h:56});
  },'cool');
cap(.5,6.4,'S1-Uの上りは、S-GWが決めたTEIDを付けてeNodeBが送る。');
cap(6.8,11.2,'下りは、eNodeBが決めたTEIDを付けて送る。');
cap(11.6,15.8,'TEIDは、受け取る側が決めて教える値。');ev(1.6,'whoosh');ev(3,'up');ev(6,'tick');ev(7,'whoosh');ev(9.2,'tick');ev(12.2,'ok');

// ============================================================ 8. 落とし穴①：1 本の線に、2 つの流れ
scene(14,'落とし穴：S5/S8は、1本の線に二つの流れ',TAG,(u,d,t)=>{K.bg('room',t,{dim:.3});
  const k=clamp(seg(u,2.6,4)-seg(u,11,12.5));
  K.camTo(k,[640,360,1],[640,336,1.4],()=>{
    const na=seg(u,.2,.9);
    K.node(310,330,170,72,'S-GW',{icon:'router',col:TEAL,a:na});K.node(970,330,170,72,'P-GW',{icon:'router',col:TEAL,a:na});
    const base=1-seg(u,4.6,5.4);
    K.link([[400,330],[880,330]],DIM,{k:seg(u,1.2,2.2),lw:3,a:base});
    pill('S5/S8',640,330,'#9FB3D9',{size:17,a:seg(u,1.8,2.4)*base,fill:'rgba(6,12,24,.95)'});
    const k1=seg(u,4.8,6),L1=[[400,295],[880,295]],L2=[[400,365],[880,365]];
    K.link(L1,I4.gtp,{k:k1,lw:4});K.link(L2,I4.gu,{k:k1,lw:4});
    K.flowDots(L1,t,I4.gtp,{n:3,speed:.18,r:5,a:seg(u,6.4,7)});K.flowDots(L2,t,I4.gu,{n:6,speed:.28,r:7,a:seg(u,6.4,7)});
    pill('GTPv2-C（制御）',640,258,I4.gtp,{size:16,a:seg(u,6,6.6)});pill('UDP 2123',850,258,BLUE,{size:16,a:seg(u,8,8.6)});
    pill('GTP-U（データ）',640,402,I4.gu,{size:16,a:seg(u,6.4,7)});pill('UDP 2152',850,402,BLUE,{size:16,a:seg(u,8.4,9)});
  });
  pill('図で 1 本でも、流れは 2 つ',640,640,RED,{size:22,a:seg(u,9.6,10.4)});
  },'tense');
cap(.5,4.6,'S-GWとP-GWの間は、図ではたった1本の線。');
cap(5,9.6,'流れは二つ。制御はGTPv2-C、データはGTP-U。');
cap(10,13.8,'ポートも別。2123と2152。');ev(1.4,'tick');ev(3,'whoosh');ev(5,'tick');ev(5.8,'tick');ev(10,'buzz');

// ============================================================ 9. GTPv2-C：Create Session で見る欄
scene(15,'GTPv2-C：Create Sessionで見る欄',TAG,(u,d,t)=>{K.bg('grid',t);
  pill('Create Session Request（32）／Response（33）',640,92,I4.gtp,{size:19,a:seg(u,.2,.8)});
  K.table(110,125,{cols:[{label:'向き',w:90,al:'c'},{label:'欄',w:420},{label:'見るところ',w:520}],
    rows:[['要求','IMSI、APN','要求に入る IE'],['要求','RAT Type','E-UTRAN は 6'],['要求','Sender F-TEID for Control Plane','MME が割り当てた S11 の TEID'],['要求','Bearer Contexts to be created','EBI（5 以上）と QoS（QCI・ARP）'],['応答','Cause','16 なら Request accepted'],['応答','PAA','払い出した IP アドレス'],['応答','Bearer Context','S1-U SGW F-TEID と S5/S8-U PGW F-TEID']],
    k:seg(u,1,5.6)*7,rowH:50,size:17,col:I4.gtp,hdrH:42,hl:u>11?[[2,-1,GOLD],[6,-1,GOLD]]:[]});
  const c=seg(u,6.2,6.8);
  i4_row(['16　成功','64　Context not found','73　No resources available'],640,592,[GREEN,RED,RED],[seg(u,6.4,7),seg(u,7.4,8),seg(u,8.4,9)],18);
  txt('Cause の値の例',640,555,16,DIM,{a:c});
  pill('別の IE：制御用と、ベアラ（ユーザー）用',640,648,GOLD,{size:19,a:seg(u,11.4,12.2)});
  },'cool');
cap(.5,5.4,'GTPv2-Cのメッセージは、種別とIEの並びでできている。');
cap(5.8,10.6,'応答のCauseが16なら成功。ほかは失敗か一部成功。');
cap(11,14.8,'制御用とベアラ用のTEIDは別。');ev(1.2,'tick');ev(3,'tick');ev(5,'tick');ev(6.4,'ok');ev(7.4,'no');ev(11.4,'ping');

// ============================================================ 10. Diameter：積み木と Application-Id
scene(15,'Diameter：ヘッダーとAVP',TAG,(u,d,t)=>{K.bg('grid',t);
  pill('積み木で見る',230,100,I4.dia,{size:19,a:seg(u,.3,.9)});
  K.stack(230,300,360,[{label:'TCP／SCTP',sub:'ポート 3868',col:BLUE},{label:'ヘッダー',sub:'コード・App-Id',col:I4.dia},{label:'AVP の並び',sub:'中身',col:GOLD}],{k:seg(u,.6,3.6)*3,h:80});
  K.table(520,120,{cols:[{label:'つなぎ目',w:140},{label:'つなぐもの',w:210},{label:'Application-Id',w:280,mono:true}],
    rows:[['S6a','MME – HSS','16777251'],['Gx','PCRF – P-GW','16777238'],['Rx','PCRF – AF','16777236'],['Gy','P-GW – OCS','4（基盤の Credit-Control）']],
    k:seg(u,4.6,8.2)*4,rowH:50,size:17,col:I4.dia,hdrH:42});
  // 要求と応答
  const na=seg(u,9,9.6);
  K.node(600,545,130,64,'MME',{icon:'operator',col:TEAL,a:na});K.node(1110,545,130,64,'HSS',{icon:'db',col:TEAL,a:na});
  K.link([[675,520],[1035,520]],I4.dia,{k:seg(u,9.6,10.4),lw:3.5});K.link([[1035,572],[675,572]],I4.dia,{k:seg(u,11,11.8),lw:3.5});
  pill('ULR（316）',855,520,I4.dia,{size:17,a:seg(u,10,10.6),fill:'rgba(6,12,24,.95)'});pill('ULA（316）',855,572,I4.dia,{size:17,a:seg(u,11.4,12),fill:'rgba(6,12,24,.95)'});
  pill('R フラグ＝要求',855,478,GOLD,{size:16,a:seg(u,10.6,11.2)});
  txt('コードは同じ。R フラグで区別する',855,622,17,GOLD2,{a:seg(u,12.2,13)});
  },'cool');
cap(.5,5,'DiameterはTCPかSCTPの上。ポートは3868。');
cap(5.4,10.2,'つなぎ目ごとに、Application-Idが違う。');
cap(10.6,14.8,'要求と応答は、同じコード番号を共有する。');ev(1,'tick');ev(2,'tick');ev(3,'tick');ev(4.8,'tick');ev(10,'up');ev(11.4,'dn');

// ============================================================ 11. 落とし穴②：Result-Code と Experimental-Result
scene(15,'落とし穴：エラーは、別の欄に入る',TAG,(u,d,t)=>{K.bg('paper',t);
  const row=u<7.6?[1]:[2,3,4];
  K.console(40,100,640,290,['S6a  ULA（応答）','  Result-Code : （なし）','  Experimental-Result','    Vendor-Id : 10415（3GPP）','    Experimental-Result-Code : 5001'],seg(u,.6,4.6)*5,{title:'trace — Diameter',hl:row,hlc:u<7.6?RED:GOLD,col:I4.dia,size:17});
  K.table(710,100,{cols:[{label:'コード',w:100,al:'c'},{label:'名前',w:420}],
    rows:[['5001','DIAMETER_ERROR_USER_UNKNOWN'],['5004','DIAMETER_ERROR_ROAMING_NOT_ALLOWED'],['5420','DIAMETER_ERROR_UNKNOWN_EPS_SUBSCRIPTION'],['5421','DIAMETER_ERROR_RAT_NOT_ALLOWED'],['4181','DIAMETER_AUTHENTICATION_DATA_UNAVAILABLE']],
    k:seg(u,8,11.6)*5,rowH:50,size:15,col:I4.dia,hdrH:42,a:seg(u,7.8,8.4)});
  // 見る欄
  const a1=seg(u,4.4,5)*(1-seg(u,7.2,7.6)),a2=seg(u,8,8.6);
  K.eye(130,500,{s:.9,look:Math.sin(u*2)*.6,a:seg(u,4.2,4.8)});K.cross(215,500,36,RED,a1);pill('Result-Code：空',400,500,RED,{size:19,a:a1});
  check(215,500,34,GREEN,a2);pill('Experimental-Result に 5001',470,500,GREEN,{size:19,a:a2});
  txt('成功の 2001 は、Result-Code に入る',640,600,20,GOLD2,{w:700,a:seg(u,11.8,12.6)});
  i4_note('架空の 1 件の例',seg(u,.6,1.2));
  },'tense');
cap(.5,5.6,'成功は、Result-Codeの2001。');
cap(6,10.6,'3GPPのエラーは、別の欄に入る。');
cap(11,14.8,'Result-Codeだけ見ると、見誤る。');ev(1,'tick');ev(4.6,'no');ev(8,'ok');ev(11.8,'ping');

// ============================================================ 12. 落とし穴③：2001 でも安心しない
scene(13,'落とし穴：2001でも、安心しない',TAG,(u,d,t)=>{K.bg('grid',t);
  K.mail(240,330,{s:1.2,label:'ULA',sub:'Result-Code 2001',a:seg(u,.3,.9)});
  K.stamp('2001',240,200,GREEN,seg(u,1.2,2),{size:34});
  K.link([[320,330],[540,330]],I4.dia,{k:seg(u,2.4,3.2),arrow:1});
  K.doc(640,330,{s:1.2,label:'加入データ',sub:'APN 設定など',a:seg(u,3,3.6),lines:5});
  const lk=seg(u,4.4,5.4),mx=640+Math.sin(u*3)*14*lk;
  if(lk>0)K.loupe(mx+60,300+Math.cos(u*3)*8*lk,{s:1,a:lk*(1-seg(u,8,8.6))});
  const w=seg(u,6.6,7.4);K.warn(740,250,{s:.8,a:w,t});pill('想定と違う APN（例）',640,470,GOLD,{size:18,a:w});
  K.link([[720,330],[930,330]],RED,{k:seg(u,7.6,8.4),arrow:1});
  K.node(1050,330,200,80,'後続の手順',{icon:'gear',col:RED,led:RED,a:seg(u,7.6,8.2)});
  K.cross(1050,262,40,RED,seg(u,9.2,9.8));pill('失敗することが多い',1050,410,RED,{size:19,a:seg(u,9.4,10)});
  pill('応答の中身まで、見る',640,610,I4.rt,{size:22,a:seg(u,10.4,11.2)});
  i4_note('架空の 1 件の例',seg(u,6.6,7.2));
  },'tense');
cap(.5,4.6,'応答が2001でも、安心しない。');
cap(5,9,'中のAPN設定が、想定と違うことがある。');
cap(9.4,12.8,'後続の手順で、失敗することが多い。');ev(1.4,'ok');ev(3.2,'tick');ev(6.8,'buzz');ev(9.4,'no');

// ============================================================ 13. まとめ
scene(12,'',TAG,(u,d,t)=>{K.bg('grid',t,{dim:.2});K.recap(u,['S1-MMEは、SCTPの上のS1AP。NASは包んで運ぶ','GTPは、TEIDでトンネルを見分ける','S5/S8は、1本の線にGTPv2-CとGTP-U','Diameterのエラーは、Experimental-Resultにも'],{col:I4.rt,t0:.6,step:1.3})},'bright');
cap(.5,5.4,'つなぎ目ごとに、プロトコルと載るものが違う。');
cap(5.8,11.6,'TEIDの向きと、エラーの欄に気をつけて読む。');ev(.8,'tick');ev(2.1,'tick');ev(3.4,'tick');ev(4.7,'ok');

// ============================================================ 14. しめ
scene(14,'',TAG,(u,d,t)=>endcard(u,t,'つなぎ目を、読み分ける。','4Gコアのインタフェースとプロトコル'),'bright');
cap(.8,7,'線の名前から、載っているものが見えてくる。');ev(2,'big');
