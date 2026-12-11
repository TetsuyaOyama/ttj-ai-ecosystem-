// 責任分担の地図 — 企業と装置を、一枚でつかむ（通信の講義室 第21章）
// 筋：「SIMは納品済みです」と言われた 1 件を追う。納品は五つの別の物。持ち主は、機能ごとに別。境目で、何が落ちるか。
const WD='#B79CF2';
const TAG=['WHO DOES WHAT',WD];

// ---------- 台本内の小さな部品（wd 接頭辞）----------
const WD_R={
  oem:{n:'OEM',sub:'サービスオーナー',icon:'office',col:GOLD},
  tcu:{n:'TCU供給者',sub:'Tier 1',icon:'tcu',col:BLUE},
  mno:{n:'MNO',sub:'接続サービス提供者',icon:'cell',col:TEAL},
  eum:{n:'EUM',sub:'eUICC供給者',icon:'sim',col:'#F28FB3'},
  prof:{n:'個別化事業者',sub:'プロファイル供給者',icon:'factory',col:GREEN},
  rsp:{n:'RSP運用者',sub:'SM-DP／SM-DP+／SM-SR／eIM',icon:'server',col:'#F2A65A'},
  cmp:{n:'CMP提供者',sub:'回線管理',icon:'laptop',col:'#9FB3D9'},
  cloud:{n:'OEMクラウド',sub:'車両サービス',icon:'cloud',col:'#6FC8F0'},
  psap:{n:'PSAP',sub:'緊急通報の受理',icon:'operator',col:RED}
};
const WD_P={prof:[215,175],oem:[640,175],psap:[1065,175],mno:[215,345],tcu:[640,345],cloud:[1065,345],eum:[215,515],rsp:[640,515],cmp:[1065,515]};
const WD_E=[['oem','mno'],['oem','tcu'],['oem','cloud'],['oem','psap'],['mno','prof'],['mno','eum'],['tcu','eum'],['tcu','rsp'],['tcu','cloud'],['cloud','cmp'],['eum','rsp']];
function wd_n(id,o){const p=WD_P[id],r=WD_R[id];K.node(p[0],p[1],270,74,r.n,Object.assign({icon:r.icon,col:r.col,sub:r.sub},o||{}))}
function wd_edge(a,b){const A=WD_P[a],B=WD_P[b],dx=B[0]-A[0],dy=B[1]-A[1];
  const t=Math.min(dx?(139/Math.abs(dx)):9,dy?(41/Math.abs(dy)):9);return [[A[0]+dx*t,A[1]+dy*t],[B[0]-dx*t,B[1]-dy*t]]}
function wd_note(s,a){txt(s,1244,700,14,DIM,{al:'right',a})}
const WD_DEL=['物理チップ','プロファイル在庫','番号一覧','網側投入データ','回線の開通完了'];

// ============================================================ 1. 題
scene(6,'',TAG,(u,d,t)=>{K.bg('grid',t);
  const P=[['eum',215,430],['tcu',640,430],['mno',1065,430]];
  P.forEach((q,i)=>{const a=seg(u,.3+i*.3,1+i*.3);K.node(q[1],q[2],270,74,WD_R[q[0]].n,{icon:WD_R[q[0]].icon,col:WD_R[q[0]].col,sub:WD_R[q[0]].sub,a})});
  K.link([[350,430],[505,430]],WD,{k:seg(u,1.6,2.6),a:seg(u,1.4,2)});K.link([[775,430],[930,430]],WD,{k:seg(u,2.2,3.2),a:seg(u,2,2.6)});
  K.flowDots([[350,430],[505,430]],t,GOLD2,{n:3,a:seg(u,3,3.6)});K.flowDots([[775,430],[930,430]],t,GOLD2,{n:3,a:seg(u,3.2,3.8)});
  title('責任分担の地図','企業と装置を、一枚でつかむ',seg(u,.4,1.4),{y:210,size:76,k:'通信の講義室 第21章',kc:WD})},'cool');
cap(1,5.6,'だれが何を持つのか。一枚の地図で、つかもう。');ev(.5,'ping');ev(3,'whoosh');

// ============================================================ 2. つかみ：「納品済みです」
scene(12,'「SIMは納品済みです」',TAG,(u,d,t)=>{K.bg('night',t,{ground:false});
  const a1=seg(u,.2,.8);
  K.office(180,360,{s:1.25,label:'相手の会社',a:a1});K.office(1100,360,{s:1.25,label:'発注した側',a:a1});
  const sp=seg(u,.8,1.5);pill('「SIMは納品済みです」',330,200,GOLD,{size:24,a:sp,glow:GOLD});
  const f=ease(seg(u,1.8,5.2)),tx=300+f*600;
  K.link([[250,440],[1030,440]],DIM,{dim:1,a:a1});
  K.truck(tx,408,{s:1,a:seg(u,1.5,2)});pill('SIM',tx,340,WD,{size:20,a:seg(u,1.7,2.2)*(1-seg(u,5.2,5.6)*.0)});
  const q=seg(u,5.4,6.2);K.badge('?',1100,236,RED,{r:28,fill:1,a:q});K.burst(1100,236,seg(u,5.4,6.2),RED,{});
  txt('何が、納品されたのか',640,556,38,INK,{w:900,a:seg(u,6.6,7.6),glow:WD,blur:24});
  txt('SIM 一枚では、通信は完結しない',640,616,22,DIM,{w:700,a:seg(u,8.6,9.4)})},'tense');
cap(.4,5.4,'「SIMは納品済みです」。何が納品されたのだろう。');cap(6,11.6,'SIM一枚では、通信は完結しない。持ち主は、何人もいる。');ev(.9,'ping');ev(5.5,'no');ev(6.8,'tick');

// ============================================================ 3. 納品を五つに分ける
scene(14,'納品は、五つの別の物',TAG,(u,d,t)=>{K.bg('paper',t);
  const X=[160,400,640,880,1120],Y=370;
  K.doc(640,150,{s:1.1,label:'発注書',sub:'納品単位',lines:4,a:seg(u,.3,1)});
  const ic=[(o)=>K.sim(X[0],Y,Object.assign({label:WD_DEL[0]},o)),(o)=>K.db(X[1],Y,Object.assign({label:WD_DEL[1]},o)),(o)=>K.doc(X[2],Y,Object.assign({label:WD_DEL[2]},o)),(o)=>K.server(X[3],Y,Object.assign({label:WD_DEL[3],t},o)),(o)=>K.phone(X[4],Y,Object.assign({label:WD_DEL[4],bars:4},o))];
  X.forEach((xx,i)=>{const s0=1.6+i*1.5;
    K.link([[640,244],[640,274],[xx,274],[xx,Y-62]],WD,{k:seg(u,s0,s0+.8),a:seg(u,s0,s0+.3)});
    const a=seg(u,s0+.6,s0+1.2);ic[i]({s:.95,a});
    K.badge(String(i+1),xx,486,WD,{r:19,fill:1,a:seg(u,s0+.9,s0+1.4)});
    const h=seg(u,s0+.6,s0+1.4);if(h>0&&h<1)K.burst(xx,Y,h,WD,{r:50});
  });
  pill('ぜんぶ別の納品物',640,586,GOLD,{size:26,a:seg(u,9.4,10.2),glow:GOLD})},'warm');
cap(.4,6.4,'発注書の「納品」を、五つに分けて数えてみる。');cap(6.8,13.4,'チップ、在庫、番号、網への投入、開通。どれも別の納品物だ。');for(let i=0;i<5;i++)ev(2.4+i*1.5,'tick');ev(9.6,'ok');

// ============================================================ 4. 会社と機能
scene(14,'まず「会社」と「機能」を分ける',TAG,(u,d,t)=>{K.bg('world',t,{dim:.35});
  const R=[['eUICC製造','チップ',0],['OS','チップの中',1],['プロファイル生成','SIMの中身',2],['RSP運用','サーバー',3]];
  const ph=ease(seg(u,5.6,8.2));
  const big=1-seg(u,5.4,6.2);
  K.zone(250,170,780,270,'eSIMベンダー',GOLD,{a:big*seg(u,.3,1),fill:'rgba(217,184,74,.06)'});
  for(let i=0;i<4;i++){const z=seg(u,6.6,7.4);K.zone(35+i*300,250,270,170,'別の会社',WD,{a:z,fill:'rgba(183,156,242,.05)'})}
  R.forEach((r,i)=>{const x1=440+(i%2)*400,y1=270+Math.floor(i/2)*100,x2=170+i*300,y2=345;
    const px=x1+(x2-x1)*ph,py=y1+(y2-y1)*ph,a=seg(u,.8+i*.4,1.4+i*.4);
    K.node(px,py,240,70,r[0],{icon:['sim','gear','factory','server'][i],col:[GOLD,BLUE,GREEN,'#F2A65A'][i],sub:r[1],a})});
  txt('一社が、複数の役割を兼ねる',640,112,26,GOLD,{w:900,a:big*seg(u,2.8,3.6)});
  txt('役割ごとに、別会社へ委託する',640,112,26,WD,{w:900,a:seg(u,7.6,8.4)});
  const c1=seg(u,10.2,10.8),c2=seg(u,11.4,12);
  pill('「大手だから全部」',400,505,RED,{size:22,a:c1});K.cross(400,505,0,RED,0);K.cross(560,505,22,RED,c1);
  pill('「MNOだから全部」',840,505,RED,{size:22,a:c2});K.cross(1010,505,22,RED,c2);
  pill('会社名でなく、機能で境目を決める',640,585,GOLD,{size:24,a:seg(u,12.6,13.4),glow:GOLD})},'warm');
cap(.4,5.4,'まず、会社と機能を分ける。eSIMベンダーは、企業の総称だ。');cap(6,10,'一社が兼ねることも、別会社に任せることもある。');cap(10.4,13.8,'「大手だから全部」と、会社名で決めない。');ev(1,'tick');ev(6.2,'whoosh');ev(10.4,'no');ev(11.6,'no');

// ============================================================ 5. 地図
scene(15,'九つの持ち場と、つなぎ目',TAG,(u,d,t)=>{K.bg('grid',t);
  const ORD=[['oem',.6],['tcu',1.6],['mno',2.6],['eum',3.4],['prof',4.2],['rsp',4.9],['cmp',5.6],['cloud',6.3],['psap',7]];
  const at={};ORD.forEach(o=>at[o[0]]=seg(u,o[1],o[1]+.6));
  WD_E.forEach((e,i)=>{const k=seg(u,7.2+i*.25,8+i*.25);if(k>0)K.link(wd_edge(e[0],e[1]),WD,{k,a:.9,lw:3})});
  K.flowDots(wd_edge('oem','mno'),t,GOLD2,{n:3,a:seg(u,10,10.6)*.0});
  ORD.forEach(o=>wd_n(o[0],{a:at[o[0]],hit:o[0]==='oem'?seg(u,.9,1.5):0}));
  const sp=seg(u,10.2,10.8)*(1-seg(u,14.2,14.8));
  if(sp>0){K.spot(640,175,170,.78*sp);wd_n('oem',{a:sp});pill('車両サービスと、顧客への約束',640,98,GOLD,{size:20,a:sp})}
  pill('線は「つなぎ目」。ここで取り決めが要る',640,620,WD,{size:20,a:seg(u,8.8,9.6)*(1-sp)})},'bright');
cap(.4,5.4,'登場するのは九つの持ち場。会社ではなく、機能で並べる。');cap(5.8,9.8,'線は、つなぎ目。ここで取り決めが要る。');cap(10.2,14.8,'中心のOEMは、車両サービスと、顧客への約束を決める。');for(let i=0;i<9;i++)ev(.7+i*.8,'tick');ev(10.4,'ping');

// ============================================================ 6. OEM→TCU、そしてモジュールの機能
scene(15,'要求は機器に落ちる。でも、機能は落ちることがある',TAG,(u,d,t)=>{K.bg('room',t,{dim:.4});
  const cm=seg(u,8.6,9.6)-seg(u,13.6,14.4);
  K.camTo(cm,[640,360,1],[960,340,1.5],()=>{
    K.node(330,190,290,74,'OEM',{icon:'office',col:GOLD,sub:'サービスオーナー',a:seg(u,.2,.8)});
    K.node(330,410,290,74,'TCU供給者',{icon:'tcu',col:BLUE,sub:'Tier 1',a:seg(u,.4,1)});
    K.link([[330,229],[330,371]],GOLD,{k:seg(u,1,2),arrow:1});
    const f=ease(seg(u,1.2,3)),dy=229+f*(371-229-62)+14;
    K.doc(330,dy,{s:.5,a:seg(u,1.2,1.5)*(1-seg(u,3.2,3.8))});pill('要求仕様',455,dy,GOLD,{size:17,a:seg(u,1.4,1.8)*(1-seg(u,3.2,3.8))});
    ['実装','設定','検証'].forEach((s,i)=>{const a=seg(u,3.6+i*.6,4.2+i*.6);K.link([[330,448],[330+(i-1)*140,520]],BLUE,{k:a,a:.8});pill(s,330+(i-1)*140,534,BLUE,{size:20,a})});
    // モジュールと、その上の層
    const ys=K.stack(940,340,330,[{label:'通信モジュール',sub:'機能に対応',col:TEAL},{label:'TCUのFW',col:BLUE},{label:'車両側の電源制御',col:GOLD}],{k:seg(u,5.8,8.2)*3,h:56});
    pill('供給者も、同じとは限らない',940,490,WD,{size:17,a:seg(u,7.6,8.4)});
    const br=ease(seg(u,9.8,11.6));
    line(1158,ys[0]+20,1158,ys[2]-10,DIM,2,{dash:[5,6],a:seg(u,9.2,9.8)});
    if(br>0||u>9.2){const by=ys[0]+(ys[1]+34-ys[0])*br;circ(1158,by,12,GREEN,{glow:GREEN,a:seg(u,9.2,9.8)});}
    pill('使いたい機能',1158,ys[0]+46,GREEN,{size:15,a:seg(u,9.2,9.8)*(1-seg(u,10.6,11)),w:700});
    const x1=seg(u,11.7,12.3);K.cross(1158,ys[1]+34,34,RED,x1);pill('使えない',1158,ys[1]+84,RED,{size:18,a:x1});
  });
  if(cm<=.01)pill('要求は、機器の実装・設定・検証に落ちる',960,610,WD,{size:19,a:seg(u,4.8,5.6)*0+0})},'cool');
cap(.4,5.2,'OEMが決めた要求を、TCUの供給者が、機器に落とす。');cap(5.6,9.2,'実装して、設定して、検証する。');cap(9.6,14.8,'対応していても、FWや電源制御で使えない場合がある。');ev(1.4,'whoosh');ev(3.8,'tick');ev(4.6,'tick');ev(5.2,'tick');ev(11.8,'no');

// ============================================================ 7. eSIM 側の三者
scene(14,'eSIM側は三者。受け取るものと、返す証跡',TAG,(u,d,t)=>{K.bg('paper',t);
  const C=[
    {x:220,id:'eum',s:'eUICC製品・EID',it:['製品仕様','対応規格版','認証・試験範囲','ロット情報'],t0:.8},
    {x:640,id:'prof',s:'承認済み仕様で生成',it:['Inputの検証結果','生成結果','保護された認証データ','検収情報'],t0:4.6},
    {x:1060,id:'rsp',s:'生成・配信・遠隔管理',it:['注文ID','トランザクションID','状態','完了通知'],t0:8.4}];
  C.forEach(c=>{const r=WD_R[c.id],a=seg(u,c.t0-.5,c.t0+.2);
    K.node(c.x,180,330,80,r.n,{icon:r.icon,col:r.col,sub:r.s,a,hit:seg(u,c.t0,c.t0+.7)});
    txt('受け取るもの・返す証跡',c.x,262,17,DIM,{w:700,a});
    c.it.forEach((s,i)=>{const k=seg(u,c.t0+.5+i*.55,c.t0+1.2+i*.55),py=232+(318+i*58-232)*ease(k);
      if(k>0)pill(s,c.x,py,r.col,{size:18,a:Math.min(1,k*2.2)})})});
  pill('各機能は、方式で異なる',1060,580,GOLD,{size:19,a:seg(u,11.4,12.2)})},'bright');
cap(.4,4.8,'eSIM側は三者。チップを作る人、中身を作る人、配る人。');cap(5.2,9.4,'それぞれが、受け取るものと返す証跡を持つ。');cap(9.8,13.8,'RSPの機能は方式で違う。一つと見ない。');ev(1,'ping');ev(4.8,'ping');ev(8.6,'ping');ev(11.6,'tick');

// ============================================================ 8. MNO と CMP
scene(14,'MNOが持つもの、CMPが持つもの',TAG,(u,d,t)=>{K.bg('room',t,{dim:.4});
  const M=[300,360],Cm=[960,360],a0=seg(u,.2,.8);
  const mc=[['加入者',300,200],['ローミング',480,280],['APN/DNN',480,440],['SMS・IMS',300,520],['回線状態',120,440],['商用条件',120,280]];
  mc.forEach((c,i)=>{const k=seg(u,1+i*.5,1.6+i*.5);K.link([[M[0],M[1]],[c[1],c[2]]],TEAL,{k,a:.5,lw:2});});
  K.node(M[0],M[1],240,86,'MNO',{icon:'cell',col:TEAL,sub:'接続サービス提供者',a:a0});
  mc.forEach((c,i)=>{const k=seg(u,1+i*.5,1.6+i*.5);pill(c[0],c[1],c[2],TEAL,{size:18,a:k})});
  const cc=[['画面',960,215],['API',1130,285],['料金プラン',1130,435],['使用量',960,505]];
  const ce=5.4;
  cc.forEach((c,i)=>{const k=seg(u,ce+i*.5,ce+.6+i*.5);K.link([[Cm[0],Cm[1]],[c[1],c[2]]],'#9FB3D9',{k,a:.5,lw:2})});
  K.node(Cm[0],Cm[1],240,86,'CMP提供者',{icon:'laptop',col:'#9FB3D9',sub:'回線管理',a:seg(u,ce-.4,ce+.2)});
  cc.forEach((c,i)=>{const k=seg(u,ce+i*.5,ce+.6+i*.5);pill(c[0],c[1],c[2],'#9FB3D9',{size:18,a:k})});
  const lk=seg(u,9,10.2);K.link([[540,360],[760,360]],WD,{k:lk,a:lk>0?1:0,lw:3});
  K.flowDots([[540,360],[760,360]],t,GOLD2,{n:3,a:seg(u,10.2,10.8)});
  pill('加入連携・利用記録',650,318,WD,{size:17,a:seg(u,10,10.8)})},'cool');
cap(.4,5,'MNOは、無線網と加入者サービスを提供する事業者だ。');cap(5.4,9,'画面やAPIは、CMP提供者が受け持つ。');cap(9.4,13.8,'二つの間は「加入連携・利用記録」でつながる。');for(let i=0;i<6;i++)ev(1.1+i*.5,'tick');ev(5.6,'ping');ev(10,'ping');

// ============================================================ 9. OEMクラウドと PSAP
scene(12,'クルマの先の、二種類の相手',TAG,(u,d,t)=>{K.bg('grid',t);
  const S=K.split(seg(u,.1,.7),{lt:'OEMクラウド',rt:'PSAP',lc:'#6FC8F0',rc:RED,vs:'≠'});
  const a=seg(u,.8,1.4);
  K.tcu(170,330,{s:.85,label:'TCU',a});K.cloud(470,330,{s:1,label:'車両サービス',a});
  K.link([[235,330],[395,330]],'#6FC8F0',{k:seg(u,1.4,2.4),a});K.flowDots([[235,318],[395,318]],t,GOLD2,{n:3,a:seg(u,2.4,3)});K.flowDots([[395,342],[235,342]],t,TEAL,{n:3,a:seg(u,2.6,3.2)});
  pill('TLS通信・アプリACK',320,420,'#6FC8F0',{size:17,a:seg(u,2.4,3.2)});
  pill('アプリ応答・監査記録',320,520,'#6FC8F0',{size:18,a:seg(u,4,4.8)});
  K.rings(940,330,t,RED,{n:3,max:80,a:seg(u,1.4,2),clip:[900,285,80,90]});
  K.operator(940,330,{s:1.1,label:'PSAP',a});
  pill('緊急通報の受理',940,435,RED,{size:18,a:seg(u,2.4,3.2)});
  pill('通常のサービスサーバーとは別',940,490,GOLD,{size:17,a:seg(u,6,6.8)});
  pill('eCall受理・音声・MSDの試験結果',940,560,RED,{size:18,a:seg(u,4.6,5.4)})},'bright');
cap(.4,5.4,'OEMクラウドは車両サービス、PSAPは緊急通報の受理。');cap(5.8,11.4,'どちらも証跡を返す。ただし中身も、持ち場も、別物だ。');ev(1.6,'ping');ev(4.2,'tick');ev(4.8,'tick');ev(6.2,'ping');

// ============================================================ 10. 納品物 × 持ち主
scene(16,'五つの納品物は、持ち主が違う',TAG,(u,d,t)=>{K.bg('paper',t);
  const M=K.matrix(60,110,{rows:WD_DEL,cols:['EUM',['個別化','事業者'],'MNO',['CMP','提供者'],'OEM'],
    cells:[[1,0,0,0,0],[0,1,0,0,0],[0,0,1,0,0],[0,0,1,0,0],[0,0,1,0,0]],k:seg(u,.8,7.5)*5,colW:150,labW:270,rowH:62,legend:true,
    colors:[WD_R.eum.col,WD_R.prof.col,WD_R.mno.col,WD_R.cmp.col,WD_R.oem.col]});
  const ry=110+58+62*4,h=seg(u,9,9.8);
  rr(52,ry+2,M.w+16,58,12,{stroke:GOLD,lw:3.5,glow:GOLD,a:h});
  const pulse=.5+.5*Math.sin(t*5);
  pill('受入基準は、OEMが決める',900,535,WD_R.oem.col,{size:17,a:seg(u,8,8.8)});
  pill('一つの会社でも、納品物は別',430,535,GOLD,{size:17,a:seg(u,9.6,10.4)});
  pill('どの納品物にも、持ち主がいる',640,610,WD,{size:23,a:seg(u,11.6,12.4),glow:WD});
  txt('表の読み取りの一例。実際の分担は、契約で合意する',1244,700,14,DIM,{al:'right',a:seg(u,1,1.6)})},'warm');
cap(.4,6,'五つの納品物を、持ち主の列にならべる。');cap(6.4,11.4,'受入基準はOEMが決める。番号も投入も開通も、別の納品物。');cap(11.8,15.6,'納品物ごとに、持ち主が違う。');for(let i=0;i<5;i++)ev(1.2+i*1.3,'tick');ev(9.2,'ping');

// ============================================================ 11. 「相手待ち」を、五つに分けて見つける
scene(14,'「相手待ち」の、中身を見つける',TAG,(u,d,t)=>{K.bg('desk',t,{ground:false});
  const A=1-seg(u,5.6,6.2),aa=seg(u,.2,.8)*A;
  if(A>0){K.office(250,360,{s:1.2,label:'会社A',a:aa});K.office(1030,360,{s:1.2,label:'会社B',a:aa});
    K.clock(250,210,{s:.8,h:10+t*2,a:aa});K.clock(1030,210,{s:.8,h:2+t*2,a:aa});
    pill('相手待ち',250,520,GOLD,{size:24,a:aa*seg(u,1,1.6)});pill('相手待ち',1030,520,GOLD,{size:24,a:aa*seg(u,2.2,2.8)});
    K.badge('?',640,360,RED,{r:30,fill:1,a:aa*seg(u,3.6,4.4)})}
  const B=seg(u,6.2,6.8);
  if(B>0){const C=K.checklist(310,130,600,[WD_DEL[0],WD_DEL[1],WD_DEL[2],WD_DEL[3],{label:WD_DEL[4],sub:'未納品',ng:true}],seg(u,6.6,10.4)*5,{rowH:62,a:B});
    const l=seg(u,10.6,11.6);if(l>0)K.loupe(960,C.rowY(4)+20,{s:1,a:l});
    pill('止まっているのは、ここ',1060,C.rowY(4)-50,GOLD,{size:20,a:seg(u,11.4,12.2)});
    wd_note('架空の 1 件の例',seg(u,6.8,7.4))}},'warm');
cap(.4,5.4,'会議で「相手待ち」になる。でも、何を待っているのだろう。');cap(5.8,10.4,'納品を五つに分ければ、止まっている一つが見えてくる。');cap(10.8,13.8,'たとえば、開通完了だけが、未納品。');ev(1.2,'tick');ev(2.4,'tick');ev(3.8,'no');for(let i=0;i<4;i++)ev(7+i*.9,'ok');ev(10.8,'no');

// ============================================================ 12. 落とし穴：図に出ない境目
scene(14,'図に出ない境目は、契約で決める',TAG,(u,d,t)=>{K.bg('room',t,{dim:.4});
  K.zone(50,120,590,440,'MNOの一括提供サービス',TEAL,{a:seg(u,.2,.8),fill:'rgba(92,195,199,.05)'});
  K.node(345,230,320,80,'MNO',{icon:'cell',col:TEAL,sub:'一括で提供',a:seg(u,.4,1)});
  const IN=[['RSP',175],['CMP',345],['ローミング',515]];
  IN.forEach((n,i)=>{const k=seg(u,2.2+i*.7,3+i*.7);K.link([[345,272],[n[1],372]],TEAL,{k,a:.7,lw:2});
    K.node(n[1],410,150,64,n[0],{col:'#9FB3D9',a:k*.95,icon:['server','laptop','globe'][i]})});
  pill('内側で、別の基盤に依存することがある',345,500,GOLD,{size:18,a:seg(u,5.4,6.2)});
  // 契約
  K.doc(930,200,{s:1.2,label:'契約',lines:4,a:seg(u,6.4,7.2)});
  ['障害時の一次窓口','最終承認者','再委託先','変更権限'].forEach((s,i)=>{const k=seg(u,7.4+i*.6,8+i*.6),py=290+i*54;K.link([[930,262],[930,py-24]],WD,{k:k*.0,a:0});pill(s,930,py+14,WD,{size:19,a:k})});
  pill('図とは別に、契約で合意する',930,560,GOLD,{size:20,a:seg(u,10.6,11.4),glow:GOLD})},'tense');
cap(.4,6,'一括提供でも、内側で別の基盤に頼ることがある。');cap(6.8,13.8,'一次窓口、最終承認者、再委託先、変更権限は、契約で決める。');ev(2.4,'tick');ev(3.1,'tick');ev(3.8,'tick');ev(7.6,'ping');ev(10.8,'ok');

// ============================================================ 13. まとめ
scene(9,'',TAG,(u,d,t)=>{K.bg('grid',t,{dim:.2});K.recap(u,['会社でなく、機能で境目を決める','「納品」は、五つの別の納品物','図に出ない境目は、契約で決める'],{col:WD,t0:.6,step:1.3})},'bright');
cap(.5,8.4,'機能で分ける。納品は五つに分ける。境目は契約で決める。');ev(1.2,'tick');ev(2.5,'tick');ev(3.8,'tick');

// ============================================================ 14. しめ
scene(14,'',TAG,(u,d,t)=>endcard(u,t,'「納品済み」の中身を、分けて数える。','責任分担の地図'),'bright');
