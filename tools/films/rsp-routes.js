// eSIMの3つの経路 — SGP.02・SGP.22・SGP.32（通信の講義室 25 章）
// 筋：舞台（サーバー、クルマ、eUICC）は置いたまま、プロファイルが届く線だけが 3 通りに引きかわる。
const TAG=['RSP ROUTES','#B79CF2'];
const RR_C={g2:GOLD,g22:TEAL,g32:GREEN,nd:'#9FB3D9'};
// 舞台の位置（中心）。どの場面でも同じ
const RR_P={mno:[150,350],dp:[520,170],sr:[520,350],eim:[520,535],ag:[880,430],eu:[1130,430],tcu:[1130,300],kan:[1130,120]};
// 経路の線
const RR_L={
  mnoDp:[[150,315],[150,170],[410,170]],
  dpSr:[[520,205],[520,315]],
  srEu:[[630,350],[1000,350],[1000,430],[1040,430]],
  euKan:[[1220,430],[1255,430],[1255,120],[1230,120]],
  dpAg:[[630,170],[880,170],[880,395]],
  agEu:[[965,430],[1040,430]],
  mnoEim:[[150,385],[150,535],[410,535]],
  eimAg:[[630,555],[880,555],[880,465]],
  eimDp:[[630,515],[700,515],[700,170],[630,170]]
};
const rr_rev=p=>p.slice().reverse();

// 舞台。o.dim[id]（0〜1 でうすく）、o.col[id]（枠の色）、o.hit[id]、o.lab[id]（名前の差しかえ）、o.a
function rr_stage(u,t,o){o=o||{};const A=o.a??1,D=o.dim||{},H=o.hit||{},L=o.lab||{},C=o.col||{},S=o.sub||{};
  K.zone(745,215,490,330,'クルマ',BLUE,{a:A});
  K.tcu(RR_P.tcu[0],RR_P.tcu[1],{s:.85,a:A,t});
  const nd=(id,w,lab,ic,sub)=>K.node(RR_P[id][0],RR_P[id][1],w,70,L[id]||lab,{icon:ic,col:C[id]||RR_C.nd,sub:S[id]||sub,dim:D[id]||0,a:A*(o.an&&o.an[id]!==undefined?o.an[id]:1),hit:H[id]||0});
  nd('mno',200,'MNO','office');
  nd('dp',220,'SM-DP','server','プロファイルの準備');
  nd('sr',220,'SM-SR','server','eUICCの管理情報');
  nd('eim',220,'eIM','gear','遠隔操作の調整');
  nd('ag',170,'LPA','phone');
  nd('eu',180,'eUICC','sim');
}
// 線を 1 本のばす（a〜b 秒）。のびきったら粒が流れる。two=true なら、あとから逆向きの矢印も足す
function rr_hop(u,t,pts,col,a,b,two){const k=seg(u,a,b);if(k<=0)return;
  K.link(pts,col,{k,arrow:1,dots:3,t,lw:4});
  if(two){const k2=seg(u,b+.1,b+.7);if(k2>0)K.link(rr_rev(pts),col,{k:k2,arrow:1,lw:4,dots:3,t})}}
// 番号つきの札
function rr_tag(u,n,s,px,py,col,a0,o){o=o||{};const a=seg(u,a0,a0+.6);if(a<=0)return;const size=o.size||16,w=tw(s,size,700)+26;
  pill(s,px,py,col,{size,a});K.badge(String(n),px-w/2-20,py,col,{r:14,fill:1,a})}

// ============================================================ 1. 題
scene(7,'',TAG,(u,d,t)=>{K.bg('grid',t);
  const a=seg(u,.2,.9);
  K.server(220,540,{s:1,a,t});K.tcu(1060,540,{s:1,a});
  K.link([[290,500],[990,500]],GOLD,{k:seg(u,1.2,2.6),arrow:1,dots:3,t,lw:4});
  K.link([[290,540],[990,540]],TEAL,{k:seg(u,1.8,3.2),arrow:1,dots:3,t,lw:4});
  K.link([[290,580],[990,580]],GREEN,{k:seg(u,2.4,3.8),arrow:1,dots:3,t,lw:4});
  title('eSIMの3つの経路','SGP.02・SGP.22・SGP.32',seg(u,.4,1.4),{y:210,size:72,k:'通信の講義室 25 章',kc:'#B79CF2'})},'cool');
cap(.6,6.4,'eSIMにプロファイルが届く、3つの道すじを見ていきます。');ev(.5,'ping');ev(2.2,'whoosh');ev(3.2,'whoosh');

// ============================================================ 2. つかみ
scene(10,'同じeSIMなのに',TAG,(u,d,t)=>{K.bg('night',t,{dim:.25});
  K.qa(u,['同じeSIMなのに、','プロファイルの届く道が3通り？'],{col:'#B79CF2',sub:'規格名を覚えるだけでは、移行できない'})},'cool');
cap(.6,5,'同じeSIMでも、届く経路は規格で違います。');
cap(5.4,9.8,'だれから、だれへ、どの順か。一手ずつ追います。');ev(.8,'ping');ev(3,'tick');

// ============================================================ 3. 舞台と役者
scene(15,'舞台は同じ。役が替わる',TAG,(u,d,t)=>{K.bg('room',t,{dim:.45});
  const an={mno:seg(u,.3,.8),dp:seg(u,.6,1.1),sr:seg(u,.9,1.4),eim:seg(u,1.2,1.7),ag:seg(u,1.5,2),eu:seg(u,1.8,2.3)};
  const ph=u<5?0:u<9?1:u<12?2:3;       // 1: SGP.02  2: SGP.22  3: SGP.32
  const dim={},col={},hit={},lab={};
  const on1=['dp','sr','eu'],on2=['dp','ag','eu'],on3=['dp','ag','eim','eu'];
  if(ph>=1){const on=ph===1?on1:ph===2?on2:on3,cc=ph===1?GOLD:ph===2?TEAL:GREEN;
    ['mno','dp','sr','eim','ag','eu'].forEach(id=>{dim[id]=on.includes(id)?0:.8;if(on.includes(id))col[id]=cc});
    const k0=ph===1?5:ph===2?9:12;const hh=seg(u,k0,k0+.8);on.forEach(id=>hit[id]=hh>0&&hh<1?hh:0)}
  if(ph===1)lab.dp='SM-DP';else lab.dp='SM-DP+';
  if(ph===3)lab.ag='IPA';
  rr_stage(u,t,{dim,col,hit,lab,an});
  const nm=ph===1?'SGP.02':ph===2?'SGP.22':ph===3?'SGP.32':'';
  const tc=ph===1?GOLD:ph===2?TEAL:GREEN;
  if(ph>=1){const kk=ph===1?5:ph===2?9:12;pill(nm,640,640,tc,{size:24,a:seg(u,kk,kk+.5)});
    const note=ph===1?'SM-DP と SM-SR と eUICC':ph===2?'SM-DP+ と LPA と eUICC':'SM-DP+ と IPA と eIM と eUICC';
    txt(note,640,684,20,INK,{w:700,a:seg(u,kk+.3,kk+.9)})}
  txt('必要に応じて SM-DS',1130,590,17,DIM,{a:seg(u,9.6,10.2)*(ph>=2?1:0)});
  K.lower('同じ舞台','サーバー・クルマ・eUICC',seg(u,.4,1))},'warm');
cap(.5,4.8,'舞台は同じ。サーバーと、クルマの中のeUICCです。');
cap(5.2,9,'SGP.02は、SM-DPとSM-SRが動かす。');
cap(9.2,14.8,'SGP.22はLPA、SGP.32はIPAとeIMが加わる。');ev(.5,'tick');ev(1.3,'tick');ev(2,'tick');ev(5,'ding');ev(9,'ding');ev(12,'ding');

// ============================================================ 4. SGP.02
scene(16,'SGP.02：サーバーから管理する',TAG,(u,d,t)=>{K.bg('grid',t);
  const dim={ag:.9,eim:.9},lab={dp:'SM-DP',ag:'LPA／IPA'};
  rr_stage(u,t,{dim,lab,sub:{ag:'表に無い'},hit:{sr:seg(u,8.6,9.4)>0&&seg(u,8.6,9.4)<1?seg(u,8.6,9.4):0}});
  // 管理基盤
  K.node(RR_P.kan[0],RR_P.kan[1],200,64,'管理基盤',{icon:'db',col:RR_C.nd,a:seg(u,11.6,12.2)});
  rr_hop(u,t,RR_L.mnoDp,GOLD,1,2.6);rr_tag(u,1,'注文と承認した内容',290,128,GOLD,2);
  rr_hop(u,t,RR_L.dpSr,GOLD,4,5.4,true);rr_tag(u,2,'準備・配信',650,262,GOLD,5);
  rr_hop(u,t,RR_L.srEu,GOLD,6,8,true);rr_tag(u,3,'保護された配信・管理',790,314,GOLD,7.4,{size:16});
  // EIS
  const ea=seg(u,9.4,10);if(ea>0){K.spot(520,350,170,.62*ea*(1-seg(u,11,11.6)));
    K.node(520,350,220,70,'SM-SR',{icon:'server',col:GOLD,sub:'eUICCの管理情報',a:ea*(1-seg(u,11,11.6)+0)});
    K.callout(440,385,300,455,'SM-SRがEISを扱う',GOLD,{a:ea*(1-seg(u,11,11.6)),size:18})}
  rr_hop(u,t,RR_L.euKan,GOLD,12,13.4);rr_tag(u,4,'結果を取得',1130,185,GOLD,13.2);
  const bk=seg(u,13.2,13.9);K.burst(1130,430,bk,GOLD,{});
  pill('加入・疎通は、別に確かめる',990,600,RED,{size:16,a:seg(u,14,14.6)});
  K.lower('SGP.02（M2M）','サーバー側からの管理が中心',seg(u,.3,.9),{col:GOLD})},'cool');
cap(.5,5.5,'一本目はSGP.02。サーバー側から、管理していく道。');
cap(5.8,10.8,'SM-DPが準備し、SM-SRを通して、eUICCまで届く。');
cap(11.2,15.8,'結果は管理基盤へ。加入や疎通は、別に確かめる。');ev(1.2,'up');ev(4.2,'whoosh');ev(6.2,'whoosh');ev(9.4,'click');ev(12,'whoosh');ev(13.3,'ok');

// ============================================================ 5. SGP.22
scene(16,'SGP.22：端末のLPAを介す',TAG,(u,d,t)=>{K.bg('grid',t);
  const dim={sr:.9,eim:.9},lab={dp:'SM-DP+',ag:'LPA'};
  rr_stage(u,t,{dim,lab,sub:{ag:'端末側'}});
  const st=seg(u,.8,1.4);if(st>0){pill('activation code などで開始',880,520,GOLD,{size:16,a:st*(1-seg(u,5,5.6))});K.burst(880,430,seg(u,1.2,1.9),TEAL,{})}
  rr_hop(u,t,RR_L.mnoDp,TEAL,2.4,3.8);rr_tag(u,1,'注文・準備',290,128,TEAL,3.6);
  pill('EIDとの結び付けは構成しだい',290,215,DIM,{size:15,a:seg(u,5,5.6)*(1-seg(u,9.6,10.2)),tc:INK});
  rr_hop(u,t,RR_L.dpAg,TEAL,6,8,true);rr_tag(u,2,'認証とBPPの受渡し',745,132,TEAL,7.4);
  rr_hop(u,t,RR_L.agEu,TEAL,10,11);rr_tag(u,3,'install・enable',1130,500,TEAL,10.8);
  K.burst(1130,430,seg(u,11,11.7),TEAL,{});
  pill('結果を確認',1000,390,TEAL,{size:16,a:seg(u,11.8,12.4)});
  txt('UI、利用者の意図・権限を確かめる',640,690,18,INK,{w:700,a:seg(u,13,13.6)});
  K.lower('SGP.22（Consumer）','端末のLPAを介したダウンロード',seg(u,.3,.9),{col:TEAL})},'cool');
cap(.5,5,'SGP.22は、端末のLPAを介する経路。');
cap(5.4,10.4,'LPAを介して認証し、保護されたBPPを受け渡す。');
cap(10.8,15.6,'LPAがeUICCに入れて有効にし、結果を確かめる。');ev(1,'click');ev(2.6,'up');ev(6.2,'whoosh');ev(10,'whoosh');ev(11,'ok');

// ============================================================ 6. SGP.32 直接
scene(16,'SGP.32：直接配信',TAG,(u,d,t)=>{K.bg('grid',t);
  const dim={sr:.9},lab={dp:'SM-DP+',ag:'IPA',mno:'OEM/MNO'};
  rr_stage(u,t,{dim,lab,sub:{ag:'.d ／ .e'}});
  rr_hop(u,t,RR_L.mnoEim,GREEN,1,2.6);rr_tag(u,1,'承認した操作を依頼',290,497,GREEN,2.4);
  rr_hop(u,t,RR_L.eimAg,GREEN,4,5.8,true);rr_tag(u,2,'遠隔操作を調整',790,520,GREEN,5.4);
  rr_hop(u,t,rr_rev(RR_L.dpAg),GREEN,7,9,true);rr_tag(u,3,'直接ダウンロード',755,132,GREEN,8.4);
  rr_hop(u,t,RR_L.agEu,GREEN,10.4,11.2);rr_tag(u,4,'install・enable、状態報告',1130,500,GREEN,11.2);
  K.burst(1130,430,seg(u,11.2,11.9),GREEN,{});
  const pa=seg(u,12.4,13);pill('IPA.d＝端末側',975,262,GREEN,{size:15,a:pa});pill('IPA.e＝eUICC側',975,300,GREEN,{size:15,a:pa});
  K.lower('SGP.32（IoT）直接','IPAがSM-DP+へ直接とどく',seg(u,.3,.9),{col:GREEN})},'cool');
cap(.5,4.5,'SGP.32の直接配信。まず、eIMに依頼する。');
cap(4.9,10.5,'eIMがIPAと調整し、IPAがSM-DP+から直接取る。');
cap(10.9,15.5,'eUICCへ入れて、結果を報告する。');ev(1.2,'up');ev(4.2,'whoosh');ev(7.2,'whoosh');ev(10.5,'whoosh');ev(11.3,'ok');

// ============================================================ 7. SGP.32 間接
scene(16,'SGP.32：間接配信',TAG,(u,d,t)=>{K.bg('grid',t);
  const dim={sr:.9,mno:.8},lab={dp:'SM-DP+',ag:'IPA'};
  rr_stage(u,t,{dim,lab,hit:{eim:seg(u,2.4,3.2)>0&&seg(u,2.4,3.2)<1?seg(u,2.4,3.2):0}});
  rr_hop(u,t,RR_L.eimAg,GREEN,1,2.6,true);rr_tag(u,1,'対象と操作を調整',800,592,GREEN,2.4);
  rr_hop(u,t,RR_L.eimDp,GREEN,4.4,6.6,true);rr_tag(u,2,'保護された配信を仲介',815,262,GREEN,6.2);
  // 3 本目：eIM → IPA → eUICC
  const p3=seg(u,8.4,10.6);const P3=[[630,555],[880,555],[880,465]];
  if(p3>0&&p3<1){const q=along(P3,ease(p3));circ(q[0],q[1],8,GOLD2,{glow:GOLD2,blur:20})}
  if(p3>=1){K.link(RR_L.agEu,GREEN,{k:seg(u,10.6,11.4),arrow:1,dots:3,t,lw:4})}
  rr_tag(u,3,'保護されたpackageを届ける',1050,500,GREEN,10.2);
  K.burst(1130,430,seg(u,11.4,12.1),GREEN,{});
  // 4 本目：結果報告
  const p4=seg(u,12.2,13.8);if(p4>0&&p4<1){const q=along([[1130,430],[1040,430],[880,430],[880,555],[630,555]],ease(p4));circ(q[0],q[1],8,TEAL,{glow:TEAL,blur:20})}
  rr_tag(u,4,'結果をeIMへ報告',1010,592,GREEN,12.4);
  pill('IP到達の制約を扱える',1000,262,GOLD,{size:16,a:seg(u,14,14.6)});
  K.lower('SGP.32（IoT）間接','eIMが、間に立つ',seg(u,.3,.9),{col:GREEN})},'cool');
cap(.5,5,'間接配信は、eIMを間に挟む経路。');
cap(5.4,11,'eIMがSM-DP+とのやりとりを仲介し、IPAへ届ける。');
cap(11.4,15.7,'結果はeIMへ戻る。IP到達の制約を扱える。');ev(1.2,'whoosh');ev(4.6,'whoosh');ev(8.6,'blip');ev(11.4,'ok');ev(12.6,'dn');

// ============================================================ 8. SGP.32 の九つの工程
scene(16,'SGP.32 の流れを一工程ずつ',TAG,(u,d,t)=>{K.bg('paper',t);
  const k=seg(u,1,12.5);
  const items=[{pos:0,label:'注文'},{pos:.125,label:'プロファイル準備'},{pos:.25,label:'eIMの指示'},{pos:.375,label:'IPAの通信'},{pos:.5,label:'認証・保護',sub:'SM-DP+とeUICC'},{pos:.625,label:'eUICCへ格納'},{pos:.75,label:'結果通知'},{pos:.875,label:'有効化'},{pos:1,label:'新網へ登録'}];
  K.timeline(640,200,1100,items,k,{col:GREEN});
  const idx=Math.min(8,Math.floor(k*9));
  // 行の並び：注文 / SM-DP+ / eIM / IPA / eUICC / 新しい網
  const ord=['OEM/MNO','SM-DP+','eIM','IPA','eUICC','新しい網'],ic=['office','server','gear','phone','sim','cell'];
  const mp=[[0],[1],[2],[3],[1,4],[4],[3,4],[4],[5]];
  const on=u>1?mp[idx]:[];
  txt('いま、だれの番か',640,400,20,GREEN,{w:800,a:seg(u,.6,1.2)});
  ord.forEach((n,i)=>{const lit=on.includes(i);K.node(130+i*204,480,170,70,n,{icon:ic[i],col:lit?GREEN:RR_C.nd,dim:lit?0:.65,a:seg(u,.4+i*.1,.9+i*.1),hit:lit?(seg(u,1,12.5)*9%1):0})});
  pill('論理的な見取り図。全メッセージではありません',640,600,GOLD,{size:17,a:seg(u,13,13.6)})},'cool');
cap(.5,5.5,'SGP.32の流れを、一工程ずつに分けて見ます。');
cap(5.9,11.5,'注文から新網への登録まで、九つの工程です。');
cap(11.9,15.8,'これは見取り図。全メッセージではありません。');ev(1.2,'tick');ev(3,'tick');ev(5,'tick');ev(7,'tick');ev(9,'tick');ev(11.5,'ok');

// ============================================================ 9. 落とし穴1：通り道の設計
scene(14,'直接でも間接でも、通り道を設計する',TAG,(u,d,t)=>{K.bg('grid',t);
  const items=['許可先（端末側・網側）','DNS','時刻','信頼する証明書','タイムアウト'];
  const kk=seg(u,2,9)*5;
  const f=Math.min(1,kk/5);
  K.node(150,230,190,70,'IPA',{icon:'phone',col:GREEN,a:seg(u,.2,.8)});K.node(500,230,190,70,'SM-DP+',{icon:'server',col:GREEN,a:seg(u,.2,.8)});K.node(325,450,190,70,'eIM',{icon:'gear',col:GREEN,a:seg(u,.4,1)});
  txt('直接',325,170,18,GREEN,{w:800,a:seg(u,.6,1.2)});txt('間接',325,395,18,GREEN,{w:800,a:seg(u,.8,1.4)});
  // 直接
  const dpts=[[245,230],[405,230]];K.link(dpts,GREEN,{k:f,arrow:1,dots:f>=1?3:0,t,lw:4,dim:f<1});
  // 間接
  const i1=[[200,265],[200,450],[230,450]],i2=[[420,450],[500,450],[500,265]];
  K.link(i1,GREEN,{k:Math.min(1,f*2),arrow:1,lw:4,dim:f<1});K.link(i2,GREEN,{k:Math.max(0,f*2-1),arrow:1,lw:4,dots:f>=1?3:0,t,dim:f<1});
  if(f<1&&f>0){K.cross(325,230,26,RED,seg(u,2,2.6)*(1-seg(u,9,9.4)))}
  K.checklist(700,160,520,items,kk,{col:GREEN,rowH:56});
  const sa=seg(u,9.4,10);if(sa>0)K.stamp('通り道がつながる',930,480,GREEN,sa,{size:30});
  txt('設計する項目',960,130,20,INK,{w:800,a:seg(u,1.2,1.8)})},'cool');
cap(.5,5,'直接でも間接でも、通り道の設計が要ります。');
cap(5.4,9.4,'許可先、DNS、時刻、証明書、タイムアウト。');
cap(9.8,13.6,'ひとつずつ、そろえていきます。');ev(2.4,'tick');ev(4,'tick');ev(5.6,'tick');ev(7.2,'tick');ev(8.8,'tick');ev(9.6,'ok');

// ============================================================ 10. 落とし穴2：切り替えは無条件ではない
scene(14,'eIMがあれば、どのMNOへも？',TAG,(u,d,t)=>{K.bg('world',t,{dim:.35});
  K.node(160,360,200,76,'eIM',{icon:'gear',col:GREEN,sub:'遠隔操作の調整',a:seg(u,.2,.8)});
  K.node(1090,360,220,76,'ほかのMNO',{icon:'office',col:BLUE,a:seg(u,.2,.8)});
  const items=['契約','対応プロファイル','規制','電波'];
  const kk=seg(u,3,9)*4;
  K.link([[260,360],[470,360]],GREEN,{k:seg(u,.8,2),arrow:0,lw:4});
  K.checklist(470,220,340,items,kk,{col:GREEN,rowH:60});
  txt('必要な条件',640,195,20,GOLD,{w:800,a:seg(u,2,2.6)});
  const ok=kk>=4;
  K.link([[810,360],[980,360]],GREEN,{k:ok?seg(u,9.2,10.2):0,arrow:1,dots:3,t,lw:4});
  if(!ok)K.cross(870,360,34,RED,seg(u,2.6,3.2));
  if(ok&&u>10.4)K.stamp('条件がそろって、はじめて',900,520,GREEN,seg(u,10.4,11),{size:28});
  K.lower('無条件ではない','eIMがあっても、切り替えには条件がある',seg(u,.4,1),{col:GREEN})},'cool');
cap(.5,5.2,'eIMがあれば、どのMNOへも替えられる？');
cap(5.6,13.6,'いいえ。契約、対応プロファイル、規制、電波がそろって、はじめて。');ev(2.6,'no');ev(4,'tick');ev(5.6,'tick');ev(7.2,'tick');ev(8.8,'tick');ev(10.4,'ok');

// ============================================================ 11. 落とし穴3：戻り道
scene(15,'入ったあとで、使えるとは限らない',TAG,(u,d,t)=>{K.bg('grid',t);
  const ST=K.states({nodes:[{id:'o',label:'旧回線',sub:'いまの回線',x:150,y:250,col:BLUE,w:150},{id:'n',label:'新プロファイル',sub:'入った',x:430,y:250,col:GREEN,w:170},{id:'r',label:'新網へ登録',sub:'使えるとは限らない',x:710,y:250,col:GOLD,w:170}],
    edges:[{from:'o',to:'n',label:'入れる'},{from:'n',to:'r',label:'有効化'},{from:'n',to:'o',label:'戻り道'}]});
  const cur=u<4?'o':u<7?'n':'r';
  ST.draw(u,1,{show:seg(u,.4,2.4)*3,cur:u>1?cur:null,t});
  const items=['電波','契約','APN','DNS','eIMまでの経路'];
  const kk=seg(u,6,11)*5;
  txt('入ったあとに、確かめるもの',1010,150,20,GOLD,{w:800,a:seg(u,5.4,6)});
  K.checklist(800,180,430,items,kk,{col:GREEN,rowH:56});
  pill('旧回線を失う場面を、先に決める',420,460,RED,{size:18,a:seg(u,11.4,12)});
  pill('自動で戻る機構を、全製品が持つとは限らない',420,520,GOLD,{size:17,a:seg(u,12.4,13)});
  pill('実機で検証する',420,580,GREEN,{size:18,a:seg(u,13.2,13.8)})},'cool');
cap(.5,5.5,'新しいプロファイルが入っても、使えるとは限りません。');
cap(5.9,11,'電波、契約、APN、DNS、eIMまでの経路を確かめる。');
cap(11.4,14.6,'旧回線を失う場面も、先に決めておく。');ev(1.5,'tick');ev(3.8,'up');ev(6.8,'tick');ev(8,'tick');ev(9,'tick');ev(10,'tick');ev(11.2,'ok');

// ============================================================ 12. まとめ
scene(12,'',TAG,(u,d,t)=>{K.bg('grid',t,{dim:.2});K.recap(u,['SGP.02：SM-DPとSM-SRが管理する','SGP.22：LPAを介して受け取る','SGP.32：eIMが調整し、IPAへ届く','対応版と、試験済みの組合せを固定する'],{col:'#B79CF2',t0:.6,step:1.3})},'bright');
cap(.5,5.5,'経路は三つ。舞台は同じでも、動く役が違います。');
cap(5.9,11.5,'そして、対応版と試験済みの組合せを固定します。');ev(.8,'tick');ev(2.1,'tick');ev(3.4,'tick');ev(4.7,'ok');

// ============================================================ 13. しめ
scene(14,'',TAG,(u,d,t)=>endcard(u,t,'同じeSIM、道は3通り。','eSIMの3つの経路：SGP.02・SGP.22・SGP.32'),'bright');
cap(.8,7,'同じeSIMでも、届く道は規格ごとに違う。');ev(2,'big');
