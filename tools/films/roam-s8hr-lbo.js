// ローミングの2つの道 — S8HRとLBO（通信の講義室 第7章）
// 筋：国を出た1台のクルマ。同じ舞台（自分の国の網／訪問先の国の網）で、データの道と声の道を、S8HR と LBO で引きかえて見る。
const TAG=['ROAMING PATHS',  '#F2A65A'];
const RLC='#F2A65A',RLD=BLUE,RLV='#F28FB3';
const RL={car:[1130,350],sgw:[640,350],vpgw:[900,225],vcscf:[900,470],hpgw:[250,250],hims:[250,470]};
// データ・声の道（折れ線）
const RL_P={
  s8d:[[1085,335],[550,335],[460,335],[460,250],[350,250]],
  s8v:[[1085,365],[550,365],[460,365],[460,268],[300,268],[300,435]],  // 声も S8 で自国の P-GW を通り、自国の IMS へ（本文の図の順）
  lbd:[[1085,325],[1040,325],[1040,225],[1000,225]],
  lbv:[[1085,375],[1058,375],[1058,242],[960,242],[960,435]],  // 声も訪問先の P-GW を通り、P-CSCF へ（本文の図の順）
  ctl:[[800,470],[350,470]]};
function rl_len(p){let s=0;for(let i=1;i<p.length;i++)s+=Math.hypot(p[i][0]-p[i-1][0],p[i][1]-p[i-1][1]);return s}
function rl_dot(p,d,col,a){const L=rl_len(p),q=along(p,Math.max(0,Math.min(1,d/L)));circ(q[0],q[1],9,col,{glow:col,blur:20,a:a??1});circ(q[0],q[1],4,'#fff',{a:a??1})}
function rl_banner(s,col,a){txt(s,640,80,26,col||RLC,{w:900,a:a??1,glow:col||RLC,blur:14})}
// 出口の札（ノードの上）
function rl_exit(x,y,s,col,a){K.link([[x,y-38],[x,y-62]],col,{arrow:1,a});pill(s,x,y-84,col,{size:17,a})}
// 舞台：2つの国の網。paths はノードの下に描く線
function rl_stage(t,u,o,paths){o=o||{};const za=o.za??1,N=Object.assign({sgw:1,vpgw:0,vcscf:0,hpgw:1,hims:1},o.n||{}),H=o.hit||{};
  K.zone(40,120,400,440,'自分の国の網',GOLD,{a:za,fill:'rgba(217,184,74,.06)'});
  K.zone(480,120,760,440,'訪問先の国の網',TEAL,{a:za,fill:'rgba(92,195,199,.06)'});
  if(paths)paths();
  if((o.rings??1)>0)K.rings(RL.car[0],RL.car[1],t,TEAL,{n:2,max:72,a:(o.rings??1)*za,clip:[1076,296,108,108]});
  const nd=(k,px,py,lab,col,sub,icon)=>{if(N[k]>0)K.node(px,py,190,70,lab,{icon,col,sub,dim:1-Math.min(1,N[k]),hit:H[k]||0,a:za})};
  nd('sgw',RL.sgw[0],RL.sgw[1],'S-GW',TEAL,'訪問先','router');
  nd('vpgw',RL.vpgw[0],RL.vpgw[1],'P-GW',TEAL,'訪問先','router');
  nd('vcscf',RL.vcscf[0],RL.vcscf[1],'P-CSCF',TEAL,'IMSの玄関','server');
  nd('hpgw',RL.hpgw[0],RL.hpgw[1],'P-GW',GOLD,'自国','router');
  nd('hims',RL.hims[0],RL.hims[1],o.lbo?'S-CSCF':'IMS',GOLD,'自国','server');
  K.tcu(RL.car[0],RL.car[1],{s:1,label:'クルマ',sub:'訪問先を走行',a:za})}
function rl_ln(pts,col,k,t,a,dots){K.link(pts,col,{k,arrow:1,dots:(dots===undefined?4:dots),t,a:a??1})}

// ============================================================ 1. 題
scene(6,'',TAG,(u,d,t)=>{K.bg('world',t,{dim:.2});
  K.zone(80,350,420,230,'自分の国の網',GOLD,{a:seg(u,.3,.9),fill:'rgba(217,184,74,.06)'});
  K.zone(560,350,640,230,'訪問先の国の網',TEAL,{a:seg(u,.3,.9),fill:'rgba(92,195,199,.06)'});
  const cx=240+640*ease(seg(u,1.2,5.2));K.tcu(cx,470,{s:1.2,a:seg(u,.3,.9)});
  title('ローミングの2つの道','S8HR と LBO',seg(u,.4,1.4),{y:200,size:72,k:'通信の講義室 第7章',kc:RLC})},'cool');
cap(.6,5.8,'クルマが国を出ると、通信の道はどうなるのか。');ev(.5,'ping');ev(2,'whoosh');

// ============================================================ 2. つかみ
scene(14,'国の外で、どこを通る？',TAG,(u,d,t)=>{K.bg('world',t,{dim:.3});
  rl_stage(t,u,{n:{sgw:0},rings:seg(u,.4,1)},()=>{
    const a=seg(u,4.8,5.6);
    K.link([[1085,335],[350,250]],RLD,{dim:1,a});K.link([[1085,365],[350,470]],RLV,{dim:1,a});
    K.badge('?',717,292,RLD,{r:20,fill:1,a:seg(u,5.4,6)});K.badge('?',717,420,RLV,{r:20,fill:1,a:seg(u,5.8,6.4)});
    pill('データ',717,250,RLD,{size:18,a:seg(u,6,6.6)});pill('声',717,466,RLV,{size:18,a:seg(u,6.4,7)})});
  pill('生まれた国を離れて動く',RL.car[0],262,RLC,{size:18,a:seg(u,.8,1.6)});
  const b=seg(u,9.8,10.6);
  pill('S8HR：自国へ持ち帰る',330,620,RLC,{size:19,a:b});pill('LBO：訪問先で出す',950,620,RLC,{size:19,a:seg(u,10.6,11.4)})},'cool');
cap(.5,4.5,'クルマは、生まれた国を離れて動く。');
cap(4.8,9.5,'国の外で、データと声は、どこを通るのか。');
cap(9.8,13.6,'運び方には、2つの考え方がある。');ev(.8,'ping');ev(5.4,'tick');ev(9.8,'tick');ev(10.6,'tick');

// ============================================================ 3. S8HR の道
scene(18,'S8HR：データと声を、自国へ',TAG,(u,d,t)=>{K.bg('world',t,{dim:.3});
  rl_stage(t,u,{n:{},hit:{hims:seg(u,14.6,15.4),hpgw:seg(u,7.4,8.2)}},()=>{
    rl_ln(RL_P.s8d,RLD,seg(u,3,7.2),t,1);
    rl_ln(RL_P.s8v,RLV,seg(u,11.6,14.6),t,1)});
  rl_banner('S8HR（ホームルーテッド）',RLC,seg(u,.3,1));
  pill('訪問先の電波でつながる',RL.car[0],262,TEAL,{size:18,a:seg(u,1.2,2)});
  pill('S8',460,300,RLD,{size:17,a:seg(u,7.4,8)});
  const e=seg(u,8.6,9.2);if(e>0)rl_exit(RL.hpgw[0],RL.hpgw[1],'データの出口',RLD,e);
  pill('声・SMSも自国で',250,560-24,RLV,{size:17,a:seg(u,15,15.8)})},'road');
cap(.5,6,'S8HRでは、訪問先の電波でつながり、そこから自国へ運ぶ。');
cap(6.3,11.3,'データは、S8という道で、自国の出口へ。');
cap(11.6,17.6,'声やSMSも、自国のIMSで受ける。');ev(1.2,'ping');ev(3,'whoosh');ev(7.4,'ok');ev(11.6,'whoosh');ev(14.8,'ok');

// ============================================================ 4. S8HR の利点
scene(14,'S8HRの利点',TAG,(u,d,t)=>{K.bg('world',t,{dim:.3});
  rl_stage(t,u,{n:{}},()=>{rl_ln(RL_P.s8d,RLD,1,t,1);rl_ln(RL_P.s8v,RLV,1,t,1)});
  rl_banner('S8HRの利点',RLC,seg(u,.3,1));
  // 訪問網は土管。IMS対応は求めない
  const g=seg(u,1,2);
  rr(540,440,300,70,12,{stroke:DIM,lw:2.5,dash:[8,7],a:g*.9});txt('IMSへの対応',665,475,19,DIM,{w:700,a:g});
  K.cross(815,475,30,RED,seg(u,2,2.6));
  pill('訪問先に、IMS対応は求めない',690,530,RLC,{size:17,a:seg(u,2.6,3.2)});
  // 主導権は自国
  const h=seg(u,6,6.8);
  pill('品質',150,170+0,GOLD,{size:19,a:h});pill('課金',350,170,GOLD,{size:19,a:seg(u,6.4,7.2)});
  K.burst(250,170,seg(u,7.2,8),GOLD);
  pill('主導権は自国',250,530,GOLD,{size:19,a:seg(u,7.4,8.2)});
  // 世界で広がる
  K.globe(1140,205,{s:.9,rot:t*.6,a:seg(u,10,10.6)});
  K.stamp('展開が速い',960,200,RLC,seg(u,10.6,11.2),{size:30,fade:0})},'cool');
cap(.5,5.5,'訪問先は、土管に徹する。IMS対応は求めない。');
cap(5.8,10,'品質と課金の主導権は、自国の事業者が握れる。');
cap(10.3,13.8,'展開が速く、今のVoLTEローミングの主流。');ev(2,'tick');ev(2.6,'no');ev(6.4,'ping');ev(7.2,'ok');ev(10.6,'big');

// ============================================================ 5. S8HR の論点① 遅延
scene(14,'S8HRの論点：遠回り',TAG,(u,d,t)=>{K.bg('world',t,{dim:.3});
  rl_stage(t,u,{n:{},rings:.5},()=>{rl_ln(RL_P.s8d,RLD,1,t,.55,0);rl_ln(RL_P.s8v,RLV,1,t,.55,0)});
  rl_banner('S8HRの論点 その1',RLC,seg(u,.3,1));
  // 行って戻る粒
  const L=rl_len(RL_P.s8d),s=((u-1.5)*260)%(2*L),dd=s<L?s:2*L-s;
  if(u>1.5){rl_dot(RL_P.s8d,dd,RLD,seg(u,1.5,2.2))}
  const L2=rl_len(RL_P.s8v),s2=((u-2.2)*260)%(2*L2),d2=s2<L2?s2:2*L2-s2;
  if(u>2.2){rl_dot(RL_P.s8v,d2,RLV,seg(u,2.2,2.9))}
  K.clock(1140,200,{s:.8,h:(u*1.3)%12,a:seg(u,3,3.8)});
  pill('遠回りで、遅れが増える',810,560-70,RED,{size:19,a:seg(u,6,6.8)})},'tense');
cap(.5,5,'データも声も、自国まで持ち帰る。つまり、遠回り。');
cap(5.4,10,'行って、戻る。そのぶん、遅れが増える。');
cap(10.3,13.6,'S8HRの論点の1つです。');ev(1.5,'tick');ev(6,'no');

// ============================================================ 6. S8HR の論点② 訪問国の制度
scene(15,'S8HRの論点：訪問国の制度',TAG,(u,d,t)=>{K.bg('world',t,{dim:.3});
  rl_stage(t,u,{n:{},rings:.5},()=>{rl_ln(RL_P.s8d,RLD,1,t,.7);rl_ln(RL_P.s8v,RLV,1,t,.7)});
  rl_banner('S8HRの論点 その2',RLC,seg(u,.3,1));
  K.office(900,205,{s:.85,label:'訪問国の制度',col:TEAL,a:seg(u,1,1.8)});
  pill('緊急通報',770,285,RED,{size:18,a:seg(u,5.8,6.5)});pill('合法傍受',1030,285,RED,{size:18,a:seg(u,6.4,7.1)});
  const sp=seg(u,10.4,11)*.72;
  if(sp>0){K.spot(460,360,120,sp);K.warn(460,330,{s:.7,a:seg(u,10.8,11.4)});pill('個別に詰める',460,470,RLC,{size:18,a:seg(u,11.2,11.8)})}},'tense');
cap(.5,5.5,'もう1つの論点は、訪問先の国の制度。');
cap(5.8,10.5,'緊急通報や合法傍受は、訪問国の制度との整合が論点。');
cap(10.8,14.6,'個別に、詰める必要がある。');ev(1,'tick');ev(5.8,'no');ev(6.4,'no');ev(10.8,'alarm');

// ============================================================ 7. 道を引きかえる → LBO のデータ
scene(16,'道を引きかえる：LBO',TAG,(u,d,t)=>{K.bg('world',t,{dim:.3});
  const f=1-seg(u,.8,2.6);
  rl_stage(t,u,{lbo:1,n:{sgw:Math.max(0,f),vpgw:seg(u,2.6,3.2),hpgw:1-.6*seg(u,2.6,3.4),hims:1-.6*seg(u,2.6,3.4)},hit:{vpgw:seg(u,3.2,4)}},()=>{
    if(f>0){rl_ln(RL_P.s8d,RLD,f,t,f);rl_ln(RL_P.s8v,RLV,f,t,f)}
    rl_ln(RL_P.lbd,RLD,seg(u,5.4,7.6),t,1)});
  if(u<2.4)rl_banner('S8HR（ホームルーテッド）',RLC,1-seg(u,1.2,2));else rl_banner('LBO（ローカルブレイクアウト）',RLC,seg(u,2.4,3.2));
  const e=seg(u,8,8.6);if(e>0)rl_exit(RL.vpgw[0],RL.vpgw[1],'データの出口',RLD,e);
  pill('出口は、訪問先の国',640,560-24,RLD,{size:18,a:seg(u,9,9.8)})},'cool');
cap(.5,5.5,'ここで、道を引きかえる。もう1つの考え方、LBO。');
cap(5.8,10.8,'データの出口を、訪問先の国に置く。');
cap(11.1,15.6,'経路は短くなり、遅れに有利になる。');ev(1,'whoosh');ev(3.2,'ok');ev(5.4,'whoosh');ev(8,'ok');

// ============================================================ 8. LBO の声の道
scene(15,'LBO：声は訪問先の玄関で',TAG,(u,d,t)=>{K.bg('world',t,{dim:.3});
  rl_stage(t,u,{lbo:1,n:{sgw:0,vpgw:1,vcscf:seg(u,.8,1.6),hpgw:.4,hims:1},hit:{vcscf:seg(u,5,5.8),hims:seg(u,9.8,10.6)}},()=>{
    rl_ln(RL_P.lbd,RLD,1,t,.8,2);
    rl_ln(RL_P.lbv,RLV,seg(u,2,4.8),t,1);
    const c=seg(u,6,9);K.link(RL_P.ctl,GOLD,{k:c,lw:3})});
  rl_banner('LBO：声の道',RLC,seg(u,.3,1));
  pill('制御だけ、自国と連携',560,420,GOLD,{size:18,a:seg(u,8.6,9.4)});
  pill('声：訪問先のIMSの玄関へ',900,560-24,RLV,{size:17,a:seg(u,5.2,6)})},'cool');
cap(.5,5.5,'声は、訪問先のIMSの玄関、P-CSCFで受ける。');
cap(5.8,10.5,'自国のS-CSCFとは、制御だけをやりとりする。');
cap(10.8,14.6,'声の玄関は、訪問先の国に置かれる。');ev(1.6,'ping');ev(5,'ok');ev(6,'whoosh');ev(9.8,'ok');

// ============================================================ 9. LBO の利点（競走）
scene(14,'LBOの利点：近い',TAG,(u,d,t)=>{K.bg('world',t,{dim:.3});
  rl_stage(t,u,{lbo:1,n:{sgw:0,vpgw:1,vcscf:1,hpgw:.4,hims:.4}},()=>{
    path(RL_P.s8d,1,RLD,3,{a:.5,dash:[8,8]});rl_ln(RL_P.lbd,RLD,1,t,1,0)});
  rl_banner('LBOの利点',RLC,seg(u,.3,1));
  // 短い道と、長い道の競走（同じ速さ）
  if(u>1.4){const v=190,cyc=((u-1.4)%6);const dS=cyc*v,dL=cyc*v;
    rl_dot(RL_P.lbd,Math.min(dS,rl_len(RL_P.lbd)),RLD,seg(u,1.4,2));rl_dot(RL_P.s8d,dL,RLD,seg(u,1.4,2)*.6)}
  pill('S8HRの道：遠い',640,385,DIM,{size:16,a:seg(u,3,3.6)});pill('近い',900,150,GREEN,{size:20,a:seg(u,3,3.6)});
  K.office(620,200,{s:.8,label:'訪問国の制度',col:TEAL,a:seg(u,6.4,7)});
  check(740,200,30,GREEN,seg(u,8,8.6));pill('なじみやすい',640,290,GREEN,{size:17,a:seg(u,8,8.8)});
  pill('データも、声の玄関も、訪問先',640,560-24,RLC,{size:18,a:seg(u,10.2,11)})},'bright');
cap(.5,5,'LBOの利点は、近いこと。経路が短く、遅れに有利。');
cap(5.3,9.6,'訪問先の国の制度とも、なじみやすい。');
cap(9.9,13.6,'データも、声の玄関も、訪問先の国にある。');ev(1.6,'tick');ev(3,'ok');ev(8,'ok');

// ============================================================ 10. LBO の論点
scene(15,'LBOの論点：調整が重い',TAG,(u,d,t)=>{K.bg('world',t,{dim:.3});
  rl_stage(t,u,{lbo:1,n:{sgw:0,vpgw:1,vcscf:1,hpgw:.7,hims:.7},rings:.5},()=>{
    rl_ln(RL_P.lbd,RLD,1,t,.6,0);rl_ln(RL_P.lbv,RLV,1,t,.6,0);K.link(RL_P.ctl,GOLD,{dim:1,a:.8})});
  rl_banner('LBOの論点',RLC,seg(u,.3,1));
  // IMS対応
  K.warn(1130,470,{s:.6,a:seg(u,1,1.8)});pill('訪問網にも、IMS対応が要る',1080,522,RED,{size:16,a:seg(u,1.6,2.4)});
  // 2つの網にまたがる課金・品質
  const m=seg(u,5.6,6.4);
  K.link([[250,520],[900,520]],GOLD,{a:m,lw:3});
  pill('課金',380,520,GOLD,{size:19,a:seg(u,6,6.8)});pill('品質',720,520,GOLD,{size:19,a:seg(u,6.4,7.2)});
  txt('2つの網にまたがる',575,486,17,INK,{w:700,a:seg(u,6.8,7.6)});
  // 調整のコスト
  K.gear(460,350,{s:.9,rot:t*1.1,col:RLC,a:seg(u,10.2,10.8)});
  pill('調整のコストが高い',460,290,RLC,{size:18,a:seg(u,10.6,11.4)})},'tense');
cap(.5,5,'論点の1つは、訪問先の網にもIMS対応が要ること。');
cap(5.3,10,'もう1つは、2つの網にまたがる課金と品質の責任。');
cap(10.3,14.6,'整理が重く、事業者間の調整の手間が大きい。');ev(1.2,'no');ev(6,'tick');ev(6.4,'tick');ev(10.4,'buzz');

// ============================================================ 11. GSMA と 3GPP の文書
scene(15,'規格の文書の位置づけ',TAG,(u,d,t)=>{K.bg('paper',t);
  const X=[230,640,1050];
  rl_banner('どの文書が、どの道か',RLC,seg(u,.3,1));
  const mini=(cx,c1,c2,l1,l2,col,a,lab)=>{
    K.node(cx-120,470,140,64,l1,{col:c1,a});K.node(cx+120,470,140,64,l2,{col:c2,a});
    K.link([[cx-50,470],[cx+50,470]],col,{k:1,a});
    if(lab)pill(lab,cx,420,col,{size:17,a})};
  // IR.88
  let a=seg(u,.8,1.6);K.doc(X[0],220,{s:1.15,label:'IR.88',sub:'GSMA',col:BLUE,a});
  txt('LTEデータローミング',X[0],330,19,INK,{w:700,a:seg(u,1.6,2.4)});txt('の、ガイドライン',X[0],358,19,INK,{w:700,a:seg(u,1.6,2.4)});
  mini(X[0],TEAL,GOLD,'訪問網','自国の網',RLD,seg(u,2.4,3.2),'データ');
  // IR.65
  a=seg(u,5.3,6.1);K.doc(X[1],220,{s:1.15,label:'IR.65',sub:'GSMA',col:RLV,a});
  txt('IMS／VoLTEローミング',X[1],330,19,INK,{w:700,a:seg(u,6.1,6.9)});txt('の、ガイドライン',X[1],358,19,INK,{w:700,a:seg(u,6.1,6.9)});
  mini(X[1],TEAL,GOLD,'訪問網','自国の網',RLV,seg(u,6.9,7.7),'声');
  // TR 23.749
  a=seg(u,10.3,11.1);K.doc(X[2],220,{s:1.15,label:'TR 23.749',sub:'3GPP',col:RLC,a});
  txt('S8HR方式も',X[2],330,19,INK,{w:700,a:seg(u,11.1,11.9)});txt('3GPPで検討された',X[2],358,19,INK,{w:700,a:seg(u,11.1,11.9)});
  mini(X[2],TEAL,GOLD,'S-GW','P-GW',RLC,seg(u,11.9,12.7),'S8')},'cool');
cap(.5,5,'事業者どうしのガイドラインは、GSMAの文書にある。');
cap(5.3,10,'データはIR.88、IMSとVoLTEはIR.65。');
cap(10.3,14.6,'S8HRは、3GPPのTR 23.749でも検討された。');ev(.8,'ping');ev(5.3,'ping');ev(10.3,'ping');ev(12,'tick');

// ============================================================ 12. 確認する項目
scene(14,'確認する項目を、育てる',TAG,(u,d,t)=>{K.bg('paper',t);
  rl_banner('海外の事業者との調整で、確認する点',RLC,seg(u,.3,1));
  const rows=[['S8HR','自国まで運ぶので、遅延が増える'],['S8HR','緊急通報・合法傍受と、訪問国の制度'],['LBO','訪問網のIMS対応'],['LBO','課金・品質の責任の整理']];
  const kk=seg(u,2,10)*4;
  K.table(70,150,{cols:[{label:'方式',w:130,al:'c'},{label:'確認する点',w:570}],rows,k:kk,rowH:64,size:20,hsize:18,col:RLC,hl:[[0,0,RLD],[1,0,RLD],[2,0,GREEN],[3,0,GREEN]]});
  const n=Math.min(6,1+Math.floor(kk));
  K.doc(1040,330,{s:1.7,lines:n,label:'自分用のリスト',col:RLC,a:seg(u,1.4,2.2)});
  pill('育てていく',1040,520,RLC,{size:19,a:seg(u,10.4,11.2)});
  txt('例：この章の論点を、方式ごとに並べたもの',405,560,17,DIM,{w:700,a:seg(u,2,2.8)})},'cool');
cap(.5,5,'海外の事業者との調整では、確認する項目を決めておく。');
cap(5.3,10,'この章の論点なら、遅れ、制度、IMS、課金と品質の責任。');
cap(10.3,13.6,'自分用のリストを、育てていく。');ev(2.5,'tick');ev(4.5,'tick');ev(6.5,'tick');ev(8.5,'tick');

// ============================================================ 13. まとめ
scene(12,'',TAG,(u,d,t)=>{K.bg('grid',t,{dim:.2});K.recap(u,['S8HR：データも声も、自国へ持ち帰る','利点は展開の速さ。論点は遅れと、訪問国の制度','LBO：出口とIMSの玄関を、訪問先に置く','利点は近さ。論点は、事業者間の調整'],{col:RLC,t0:.6,step:1.3})},'bright');
cap(.5,5.5,'持ち帰るのがS8HR、現地で出すのがLBO。');
cap(5.8,11.6,'利点も、事業者間の調整も、それぞれちがう。');ev(.8,'tick');ev(2.1,'tick');ev(3.4,'tick');ev(4.7,'ok');

// ============================================================ 14. しめ
scene(14,'',TAG,(u,d,t)=>endcard(u,t,'運ぶ道には、2つの思想がある。','ローミングの2つの道：S8HRとLBO'),'bright');
cap(.8,7,'持ち帰るか、現地で出すか。2つの道は、利点も調整も別です。');ev(2,'big');
