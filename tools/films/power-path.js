// 電力の旅 — 受電から機器までの電力の流れ（サーバーの講義 第12章）
// 筋：送電系統からチップまで、1 本の電気の道を追う。途中で「だれの設備か」が変わり、
//     2 回線・A 系 B 系の組み方で、止まる負荷が変わる。kW と kVA、IT 負荷と施設の負荷、変換のたびに出る熱。
// 数字は、本文にあるものだけ（電圧の区分、100 kW ÷ 0.8 ＝ 125 kVA）。機器の電圧・効率の数字は出さない。
const TAG=['POWER PATH',BLUE];
// ---- 前提（本文の例。架空）：画面の数字はすべてここから計算する ----
const PP_KW=100, PP_PF=.8;                    // 有効電力 100 kW、力率 0.8
const PP_KVA=PP_KW/PP_PF;                     // 皮相電力 125 kVA
const PP_CAP=100;                             // 容量が 100 kVA の機器（説明用の架空の例。落とし穴の絵だけで使う）
const PP_VOLT={ac:[600,7000],dc:[750,7000]};  // 低圧の上限（交流・直流）と高圧の上限
const PP_PARTY={a:'#B79CF2',b:TEAL,c:'#F2A65A'};
const PP_HEAT='#F2704A';
const pp_kva=pf=>PP_KW/pf;

// ---- 小さな部品 ----
function pp_note(s,a){txt(s,1240,702,14,DIM,{al:'right',a})}
function pp_row(items,cx,y,cols,as,size){size=size||17;const ws=items.map(s=>tw(s,size,700)+26),gap=16,tot=ws.reduce((p,q)=>p+q,0)+gap*(items.length-1);let px=cx-tot/2;
  items.forEach((s,i)=>{pill(s,px+ws[i]/2,y,Array.isArray(cols)?cols[i]:cols,{size,a:as[i]});px+=ws[i]+gap})}
function pp_wire(pts,f,t,col,al){col=col||GOLD;al=al??1;path(pts,1,'rgba(147,160,181,.5)',3,{a:al});if(f>0){path(pts,f,col,3.6,{glow:col,a:al});if(f>.98)K.flowDots(pts,t,col,{n:4,speed:.2,r:3.2,a:al})}}
function pp_flame(px,py,s,col,a){x.save();x.globalAlpha*=a;x.translate(px,py);x.scale(s,s);x.beginPath();x.moveTo(0,-22);x.bezierCurveTo(14,-8,18,6,8,18);x.bezierCurveTo(4,24,-4,24,-8,18);x.bezierCurveTo(-18,6,-12,-6,0,-22);x.fillStyle=col;x.shadowColor=col;x.shadowBlur=14;x.fill();x.restore()}
function pp_heat(px,py,t,a,sc){sc=sc||1;for(let i=0;i<4;i++){const life=(t*.5+i/4)%1,xx=px+Math.sin(life*7+i*2)*7*sc,yy=py-life*40*sc;circ(xx,yy,(3+life*6)*sc,PP_HEAT,{a:(1-life)*.6*a,glow:PP_HEAT,blur:8})}}
// 配電盤（盤の箱・母線・枝）。中心で置く
function pp_board(px,py,s,a,label){const w=110*s,h=84*s;rr(px-w/2,py-h/2,w,h,6*s,{fill:'rgba(8,16,30,.9)',stroke:TEAL,lw:2.6,a,glow:TEAL,blur:10});
  line(px-w/2+14*s,py-20*s,px+w/2-14*s,py-20*s,GOLD,5,{a,glow:GOLD,blur:8});
  [-.33,-.11,.11,.33].forEach(q=>{line(px+q*w,py-20*s,px+q*w,py+16*s,GOLD,2.4,{a});circ(px+q*w,py+20*s,3.6*s,GOLD,{a})});
  if(label)K.fit(label,px,py+h/2+24,170,17,INK,{w:700,a})}
// 電球（照明）
function pp_bulb(px,py,s,a,label){x.save();x.globalAlpha*=a;x.translate(px,py);x.scale(s,s);x.strokeStyle=GOLD;x.lineWidth=2.6;x.shadowColor=GOLD;x.shadowBlur=12;x.beginPath();x.arc(0,-8,18,Math.PI*.78,Math.PI*2.22);x.lineTo(7,22);x.lineTo(-7,22);x.closePath();x.stroke();x.beginPath();x.moveTo(-6,28);x.lineTo(6,28);x.stroke();x.restore();if(label)K.fit(label,px,py+62*s,170,17,INK,{w:700,a})}
// 単線結線図の記号を 1 つだけ描く（中心で置く）
function pp_sym(kind,px,py,o){o=o||{};return K.oneLine(px-60,py,120,[Object.assign({kind},o.it||{})],{k:o.k??1,t:o.t,a:o.a??1})}
// 電気の道 全 10 段。2 段に折り返す。v は、その記号の右の線の札（電圧の数字は出さない）
function pp_full(){return [
 {kind:'grid',label:'送電系統',v:'高い電圧'},{kind:'swgr',label:'受電',v:'高い電圧'},{kind:'xfmr',label:'変圧器',v:'使う電圧'},{kind:'pdu',label:'配電盤',v:'交流'},{kind:'ups',label:'UPS',v:'交流'},
 {kind:'pdu',label:'PDU',v:'交流'},{kind:'rack',label:'ラック',v:'交流'},{kind:'psu',label:'電源ユニット',v:'直流'},{kind:'vrm',label:'基板の変換',v:'低い直流'},{kind:'chip',label:'チップ'}]}
const PP_LINE={px:60,py:200,w:1160,rg:240};
function pp_pos(i,L){L=L||PP_LINE;const per=5,sw=L.w/per;return [L.px+sw*(i%per+.5),L.py+Math.floor(i/per)*L.rg]}

// ---- 例の構成（本文の演習。すべて架空）A 系・B 系 ----
const PP_AB={px:100,w:1120,yA:130,yB:560,rackX:[900,1010,1120],rackY:360,chX:660,chY:350,r4:[1210,130],jx:1150,busA:270,busB:450};
// 状態：fail＝T-A が止まった、bat＝UPS-A の蓄電池が受け持っている、dead＝蓄電池の時間も過ぎた。ka／kb／kl＝組み立ての進み
function pp_ab(u,t,o){o=o||{};const A=o.a??1,ka=o.ka??1,kb=o.kb??1,kl=o.kl??1,fail=o.fail||0,bat=o.bat||0,res=o.res||0,P=PP_AB;
  const iA=[{kind:'grid',label:'回線 1'},{kind:'xfmr',label:'変圧器 T-A',off:!!fail},{kind:'swgr',label:'配電盤 SB-A'},{kind:'ups',label:'UPS-A'},{kind:'pdu',label:'PDU-A'}];
  const iB=[{kind:'grid',label:'回線 2'},{kind:'xfmr',label:'変圧器 T-B'},{kind:'swgr',label:'配電盤 SB-B'},{kind:'ups',label:'UPS-B'},{kind:'pdu',label:'PDU-B'}];
  const aOn=fail?(bat?1:0):1;
  const oA=Object.assign({t,a:A,branch:[{at:3,items:[{kind:'batt',label:'蓄電池'}],label:bat?'放電':(o.dead?'尽きた':'待機'),live:bat?1:0,dy:105}]},fail?{live:[1,0,0,bat?1:0]}:{k:ka});
  const oB=Object.assign({t,a:A,branch:[{at:3,items:[{kind:'batt',label:'蓄電池'}],label:'待機',live:0,dy:90}],k:kb});
  const pa=K.oneLine(P.px,P.yA,P.w,iA,oA).pos, pb=K.oneLine(P.px,P.yB,P.w,iB,oB).pos;
  const pA=pa(4),pB=pb(4),pS=pa(2);
  const la=kl*A;
  // 配線
  const fA=kl*aOn,fB=kl,fC=kl*(fail?0:1);
  pp_wire([[pA[0]+30,P.yA],[P.r4[0]-36,P.yA]],fA,t,GOLD,la);
  pp_wire([[P.jx,P.yA],[P.jx,P.busA],[P.rackX[0],P.busA]],fA,t,GOLD,la);
  P.rackX.forEach(rx=>pp_wire([[rx,P.busA],[rx,P.rackY-40]],fA,t,GOLD,la));
  pp_wire([[pB[0]+30,P.yB],[P.jx,P.yB],[P.jx,P.busB],[P.rackX[0],P.busB]],fB,t,GOLD,la);
  P.rackX.forEach(rx=>pp_wire([[rx,P.busB],[rx,P.rackY+40]],fB,t,GOLD,la));
  pp_wire([[pS[0],P.yA+24],[pS[0],P.chY-46]],fC,t,GOLD,la);
  // 負荷
  P.rackX.forEach((rx,i)=>{K.rack(rx,P.rackY,{s:.8,on:1,a:la,t});txt('R'+(i+1),rx-54,P.rackY,18,INK,{w:700,a:la})});
  K.rack(P.r4[0],P.r4[1],{s:.75,on:aOn?1:.25,a:la,t});txt('R4',P.r4[0],P.r4[1]-58,18,INK,{w:700,a:la});txt('電源 1 台・A のみ',P.r4[0],P.r4[1]+62,15,DIM,{a:la});
  K.crah(P.chX,P.chY,{s:.8,dir:'r',label:'CH 空調機',sub:'SB-A だけから',on:fail?.25:1,t:fail?0:t,a:la});
  txt('A 系',54,P.yA,20,BLUE,{w:900,a:A*seg(ka,.02,.1)});txt('B 系',54,P.yB,20,BLUE,{w:900,a:A*seg(kb,.02,.1)});
  return{pa,pb}}

// ============================================================ 1. 題
scene(6,'',TAG,(u,d,t)=>{K.bg('room',t,{dim:.35});
  K.oneLine(90,520,1100,[{kind:'grid'},{kind:'swgr'},{kind:'xfmr'},{kind:'ups'},{kind:'pdu'},{kind:'rack'},{kind:'psu'},{kind:'vrm'},{kind:'chip'}],{k:seg(u,1.4,4.6),t});
  title('受電から機器までの電力の流れ','高い電圧から、チップまで',seg(u,.4,1.4),{y:250,size:64,k:'計算サーバー',kc:BLUE})},'cool');
cap(.6,5.8,'送電線から、チップまで。電気が通る、一本の道を追います。');ev(.5,'ping');ev(3,'whoosh');

// ============================================================ 2. つかみ
scene(10,'送電線の電気は、そのまま届くか',TAG,(u,d,t)=>{K.bg('grid',t);
  K.qa(u,['送電線の電気は、','そのままチップに届くのか？'],{col:BLUE,sub:'道の途中で、電圧も、電気の形も、変わります'});
  const its=['電圧を下げる','交流を直流に変える','守りながら、ラックへ分ける'];
  pp_row(its,640,590,[BLUE,TEAL,GREEN],its.map((_,i)=>seg(u,5.4+i*1.1,6+i*1.1)),19)},'cool');
cap(.5,5,'送電線の電気は、そのままチップに届くでしょうか。');
cap(5.4,9.6,'いいえ。電圧を下げ、形を変え、守りながら運びます。');ev(1.5,'tick');ev(5.6,'tick');ev(7.8,'tick');

// ============================================================ 3. 電力の旅の全景（7 つの拠点）
scene(15,'一本の道：7 つの拠点',TAG,(u,d,t)=>{K.bg('grid',t);
  const k=seg(u,1.2,10);const o=K.oneLine(PP_LINE.px,PP_LINE.py,PP_LINE.w,pp_full(),{k,t,rows:2,rowGap:PP_LINE.rg});
  // 7 つの拠点の目印（番号）
  const G=[[0,0],[1,1],[2,3],[4,4],[5,5],[6,6],[7,9]],a=seg(u,9.8,10.6);
  G.forEach((g,n)=>{const p0=pp_pos(g[0]),p1=pp_pos(g[1]),y=p0[1]-100,xa=p0[0]-52,xb=p1[0]+52;line(xa,y,xb,y,BLUE,3,{a,glow:BLUE});K.badge(String(n+1),(xa+xb)/2,y-18,BLUE,{r:15,fill:1,a})});
  const q=pp_pos(2);txt('電気室',(pp_pos(2)[0]+pp_pos(3)[0])/2,pp_pos(2)[1]-148,16,BLUE,{w:700,a});
  txt('サーバーの中',(pp_pos(7)[0]+pp_pos(9)[0])/2,pp_pos(7)[1]-148,16,BLUE,{w:700,a});
  const ck=seg(u,9.2,10);if(ck>0)K.burst(pp_pos(9)[0],pp_pos(9)[1],ck,GOLD,{r:60});
  pill('電圧を下げ、交流を直流に変えながら、チップへ',640,610,GOLD,{size:19,a:seg(u,12,12.8)})},'cool');
cap(.5,6.2,'電気は、一本の道を通ります。受電して、電圧を下げ、分けて、守ります。');
cap(6.6,11.6,'道を 7 つの拠点に分けます。ラックの先は、サーバーの中です。');
cap(12,14.8,'最後が、電源ユニットと基板。');ev(1.4,'whoosh');ev(4.6,'tick');ev(7.2,'tick');ev(9.4,'big');

// ============================================================ 4. だれの設備か（境目は契約で決まる）
const PP_VAR=[
 {t0:1.2,b:6,name:'自社のデータセンター（例）',note:'「DC 事業者」は自社の施設部門、「利用者」は自社の IT 部門'},
 {t0:5,b:7,name:'コロケーション：リテール（例）',note:'ラック単位などの小さな単位で借りる形。ラック PDU までを DC 事業者が持つ'},
 {t0:9,b:5,name:'コロケーション：ホールセール（例）',note:'区画やホール単位でまとめて借りる形。区画の配電は、利用者が持つことがある'}];
scene(14,'電気の道は、だれの設備か',TAG,(u,d,t)=>{K.bg('grid',t);
  const L={px:50,py:300,w:1180},sw=L.w/10,cx=i=>L.px+sw*(i+.5);
  const items=[{kind:'grid',label:'送電系統'},{kind:'swgr',label:'受電'},{kind:'xfmr',label:'変圧器'},{kind:'pdu',label:'配電盤'},{kind:'ups',label:'UPS'},{kind:'pdu',label:'PDU'},{kind:'rack',label:'ラック'},{kind:'psu',label:'電源ユニット'},{kind:'vrm',label:'基板の変換'},{kind:'chip',label:'チップ'}];
  K.oneLine(L.px,L.py,L.w,items,{t});
  let vi=0;PP_VAR.forEach((v,i)=>{if(u>=v.t0)vi=i});const V=PP_VAR[vi],prev=PP_VAR[Math.max(0,vi-1)],mv=vi===0?1:ease(seg(u,V.t0,V.t0+.8));
  const bx=L.px+sw*(prev.b+(V.b-prev.b)*mv),own=i=>i===0?'a':(i<V.b?'b':'c');
  const aBand=seg(u,.6,1.6);
  for(let i=0;i<10;i++)rr(L.px+sw*i+4,L.py+68,sw-8,16,5,{fill:PP_PARTY[own(i)],a:.85*aBand});
  // 分界点の線
  line(bx,L.py-96,bx,L.py+112,GOLD,3,{dash:[8,6],a:aBand,glow:GOLD,blur:8});
  pill('利用者の側',bx+80,L.py-104,PP_PARTY.c,{size:17,a:aBand});
  pill('責任分界点（例）',L.px+sw,L.py+112,GOLD,{size:16,a:seg(u,2,2.8)});
  // 見出しと補足
  const nm=u>=V.t0?seg(u,V.t0,V.t0+.5):1;
  txt(V.name,640,88,26,GOLD2,{w:800,a:nm});txt(V.note,640,128,18,INK,{a:nm*.9});
  if(u>=V.t0&&u<V.t0+.9&&vi>0)K.burst(bx,L.py+76,seg(u,V.t0+.5,V.t0+.9),GOLD,{r:46});
  // 凡例
  pp_row(['送配電の事業者','DC 事業者・施設管理者','利用者'],640,470,[PP_PARTY.a,PP_PARTY.b,PP_PARTY.c],[aBand,aBand,aBand],18);
  txt('実際の線引きは、事業者と契約ごとに違います',640,540,18,DIM,{a:seg(u,10.4,11.2)});
  pp_note('契約で決まる一般例',seg(u,1,1.6))},'cool');
cap(.5,4.8,'電気の道は、途中で「だれの設備か」が変わります。');
cap(5.2,8.8,'境目は、契約の形で変わります。');
cap(9.2,13.6,'事故や工事のときの、連絡先と責任を決める線です。');ev(1.6,'tick');ev(5.2,'whoosh');ev(9.2,'whoosh');

// ============================================================ 5. 責任分界点と財産分界点
scene(14,'責任分界点と財産分界点',TAG,(u,d,t)=>{K.bg('paper',t);
  const a1=seg(u,.3,1);
  K.zone(60,170,500,290,'送配電の事業者の設備',PP_PARTY.a,{a:a1,fill:'rgba(183,156,242,.06)'});
  K.zone(720,170,500,290,'施設側の設備',PP_PARTY.b,{a:a1,fill:'rgba(46,204,184,.06)'});
  pp_sym('grid',200,330,{it:{label:'送電系統'},a:a1});pp_sym('swgr',860,330,{it:{label:'受電'},a:a1});pp_sym('xfmr',1070,330,{it:{label:'変圧器'},a:a1});
  const W=[[262,330],[800,330]],W2=[[920,330],[1010,330]];path(W,1,'rgba(147,160,181,.5)',3,{a:a1});path([[262,330],[800,330]],seg(u,.6,1.6),GOLD,3.6,{glow:GOLD,a:a1});path(W2,seg(u,.8,1.6),GOLD,3.6,{glow:GOLD,a:a1});
  if(u>1.8)K.flowDots([[262,330],[800,330]],t,GOLD,{n:6,speed:.2,a:a1});
  // 柱
    // 2 枚の札。最初は別々の場所、あとで重なる（一致することが多い）
  const mv=ease(seg(u,5.6,7.4)),xr=480+(640-480)*mv,xp=800+(640-800)*mv;
  const ar=seg(u,2.8,3.5),ap=seg(u,4.2,4.9);
  line(xr,136,xr,430,GOLD,2.5,{dash:[7,6],a:ar});line(xp,136,xp,430,TEAL,2.5,{dash:[7,6],a:ap});
  pill('責任分界点',xr,118,GOLD,{size:19,a:ar});pill('財産分界点',xp,mv>.98?170:118,TEAL,{size:19,a:ap});
  if(ar>0)txt('保安上の責任の境目',360,520,20,GOLD,{w:800,a:ar});
  if(ap>0)txt('設備の所有の境目',920,520,20,TEAL,{w:800,a:ap});
  const oa=seg(u,7.6,8.4);pill('一致することが多い。でも、別の概念',640,575,INK,{size:19,a:oa,tc:INK});
  // 理由：事故や工事
  const f1=seg(u,9.2,10),f2=seg(u,11.2,12);
  if(f1>0){K.burst(380,330,f1,RED,{r:40});}
  if(f2>0){K.burst(960,330,f2,RED,{r:40});}
  const wr=seg(u,9.6,10.2);K.wrench(130,420,{s:.7,a:wr*(1-seg(u,11,11.4)),col:PP_PARTY.a});pill('こちら側は、送配電の事業者が直す',330,415,PP_PARTY.a,{size:16,a:wr*(1-seg(u,11,11.4))});
  const wr2=seg(u,11.6,12.2);K.wrench(1150,420,{s:.7,a:wr2,col:PP_PARTY.b});pill('こちら側は、施設側が直す',930,415,PP_PARTY.b,{size:16,a:wr2})},'cool');
cap(.4,4.9,'「責任」の境目と、「所有」の境目は、別の概念です。');
cap(5.2,8.7,'一致することが多いので、混ざりやすい。');
cap(9,13.6,'事故や工事のとき、だれが直し、点検するかを決めます。');ev(3,'ping');ev(4.4,'ping');ev(9.4,'buzz');ev(11.4,'buzz');

// ============================================================ 6. 受変電設備の 3 つ＋電圧の区分
function pp_xV(v){const a=Math.log(100),b=Math.log(30000);return 70+(Math.log(v)-a)/(b-a)*740}
function pp_band(y,rowName,bounds,f,a){ // 電圧の帯 1 本。bounds は [低圧の上限, 高圧の上限]
  const xs=[70,pp_xV(bounds[0]),pp_xV(bounds[1]),810],cols=[BLUE,GOLD,RED],names=['低圧','高圧','特別高圧'],lim=70+f*740;
  for(let i=0;i<3;i++){const x0=xs[i],x1=Math.min(xs[i+1],lim);if(x1-x0<2)continue;rr(x0,y,x1-x0,44,6,{fill:'rgba(8,16,30,.9)',stroke:cols[i],lw:2.2,a});rr(x0,y,x1-x0,44,6,{fill:cols[i],a:a*.18});if(x1-x0>80)txt(names[i],(x0+x1)/2,y+23,18,INK,{w:700,a})}
  txt(rowName,40,y+23,16,DIM,{w:700,a})}
scene(16,'受変電設備：遮断器・変圧器・配電盤',TAG,(u,d,t)=>{K.bg('room',t,{dim:.3});
  const op=ease(seg(u,2.2,3.6))*(1-ease(seg(u,4.8,6)));
  K.breaker(220,140,{s:1.2,col:TEAL,label:'遮断器',open:op,arc:(op>.05&&op<.95)?1:0,a:seg(u,.3,1)});
  K.xfmr(640,140,{s:1.2,label:'変圧器',a:seg(u,.6,1.3)});
  pp_board(1010,140,1.2,seg(u,.9,1.6),'配電盤');
  txt('電路を入り切りし、事故のとき電流を止める',220,250,17,INK,{a:seg(u,1.6,2.2)});
  txt('高い電圧を、使う電圧へ下げる',640,250,17,INK,{a:seg(u,3.6,4.2)});
  txt('各負荷へ分け、遮断器で守る',1010,250,17,INK,{a:seg(u,6.8,7.4)});
  const w1=[[300,140],[575,140]],w2=[[705,140],[940,140]];
  pp_wire(w1,seg(u,1.8,2.6)*(1-op*.9),t);pp_wire(w2,seg(u,4.2,5),t);
  pill('高い電圧',438,108,GOLD,{size:16,a:seg(u,2,2.6)});pill('使う電圧',822,108,GOLD,{size:16,a:seg(u,4.4,5)});
  const b1=[[1010,276],[1010,318],[930,318],[930,380]],b2=[[1010,318],[1130,318],[1130,380]];
  pp_wire(b1,seg(u,7.6,8.6),t,GOLD,seg(u,7.4,7.8));pp_wire(b2,seg(u,8,9),t,GOLD,seg(u,7.4,7.8));
  K.upsBox(930,440,{s:.85,label:'UPS',a:seg(u,8.2,8.8),level:1});K.chiller(1130,440,{s:1.1,label:'冷却設備',a:seg(u,8.4,9),t});
  const a=seg(u,9.6,10.4);txt('日本の電圧の区分（目盛は対数）',440,352,18,INK,{w:700,a});
  pp_band(410,'交流',PP_VOLT.ac,seg(u,10.2,11.6),a);pp_band(500,'直流',PP_VOLT.dc,seg(u,10.6,12),a);
  const lb=seg(u,11.6,12.4);
  txt('600 V',pp_xV(600),470,16,DIM,{a:lb});txt('7,000 V',pp_xV(7000),470,16,DIM,{a:lb});
  txt('750 V',pp_xV(750),560,16,DIM,{a:lb});txt('7,000 V',pp_xV(7000),560,16,DIM,{a:lb});
  pill('UPS や電源ユニットの電圧は、機器の仕様で別に決まる',440,622,GOLD,{size:17,a:seg(u,13,13.8)})},'cool');
cap(.5,6.6,'受変電の主な設備は三つ。遮断器が電路を入り切りし、変圧器が電圧を下げます。');
cap(6.8,10.8,'配電盤が、UPS や冷却設備へ電気を分けます。');
cap(11.2,15.6,'区分は、設備を規制する分類。機器の電圧は別です。');ev(2.6,'buzz');ev(4.2,'down');ev(7.8,'tick');ev(10.6,'tick');

// ============================================================ 7. 受電：1 回線と 2 回線
scene(15,'受電：1 回線と 2 回線',TAG,(u,d,t)=>{K.bg('grid',t);
  const tA=5.8,tG=6.8,two=seg(u,3.2,4),gap=u>=tA&&u<tG,aLive=u<tA?1:0,bLive=ease(seg(u,tG,tG+.4));
  const pA=K.oneLine(60,150,560,[{kind:'grid',label:'送電系統',note:'本線',off:u>=tA},{kind:'swgr',label:'遮断器'}],{live:[aLive],t}).pos;
  const pB=K.oneLine(60,330,560,[{kind:'grid',label:'送電系統',note:'予備線'},{kind:'swgr',label:'遮断器'}],{live:[bLive],t,a:two}).pos;
  const fC=u<tA?1:(gap?0:bLive);
  pp_wire([[pA(1)[0]+30,150],[700,150],[700,240]],aLive,t);pp_wire([[pB(1)[0]+30,330],[700,330],[700,240]],bLive*two,t);
  pp_wire([[700,240],[815,240]],fC,t);
  pp_sym('xfmr',860,240,{it:{label:'変圧器など',off:fC<.5},t});
  pp_wire([[905,240],[1010,240]],fC>.5?1:.6*0,t);
  const lv=1-.16*seg(u,tA,tG)*(1-seg(u,tG+.2,tG+2));
  K.upsBox(1090,240,{s:.9,label:'UPS',level:lv});
  // 札
  pill('1 回線',330,240,INK,{size:18,a:seg(u,.6,1.2)*(1-two),tc:INK});
  pill('2 回線（本線・予備線）',330,240,GOLD,{size:18,a:two});
  K.cross(pA(0)[0],150,38,RED,seg(u,tA,tA+.4));pill('工事や事故で停止',pA(0)[0]+150,100,RED,{size:16,a:seg(u,tA,tA+.5)});
  if(u>=tA)pill('切り替えの間の、短い停電',860,305,RED,{size:17,a:seg(u,tA,tA+.5)*(gap?1:1)});
  // 波形
  K.wave(60,420,520,210,t,{cycles:4,label:'受電点の電圧',val:u>=tA?'短い停電':'正常',col:u>=tA?GOLD:GREEN,cut:u>=tA?[.42,.54]:null,a:seg(u,.6,1.2)});
  const w2=seg(u,9,9.8);K.wave(700,420,520,210,t,{cycles:4,label:'UPS の先の電圧',val:'途切れない',a:w2});
  pill('UPS が、この穴を受け止める',960,380,GREEN,{size:17,a:w2});
  pp_note('イメージ（時間の数字は示さない）',seg(u,1,1.6))},'cool');
cap(.4,5.4,'線が 2 本なら、片方が止まっても、もう片方から受けられます。');
cap(5.8,9.4,'ただし、2 回線でも無停電とは限りません。');
cap(9.6,14.8,'切り替えで短い停電が出る方式もあり、UPS が受け止めます。');ev(3.4,'tick');ev(5.8,'buzz');ev(7,'ok');ev(9.2,'ping');

// ============================================================ 8. A 系・B 系の構成（本文の演習。架空）
scene(17,'A 系と B 系：架空の構成',TAG,(u,d,t)=>{K.bg('paper',t);
  pp_ab(u,t,{ka:seg(u,.8,4.6),kb:seg(u,5,8.4),kl:seg(u,8.8,11.6)});
  pill('電源 2 台（A・B 1 台ずつ）',1010,482,GREEN,{size:16,a:seg(u,12,12.8)});
  pp_note('架空の構成（本文の演習）',seg(u,.6,1.2))},'cool');
cap(.4,5.8,'回線 1 は、T-A、SB-A、UPS-A、PDU-A へ。');
cap(6.2,10.8,'B 系も、受電から PDU まで別の設備です。');
cap(11.2,16.6,'R1〜R3 は A と B から。R4 と CH は A だけ。');ev(1,'whoosh');ev(5.2,'whoosh');ev(9,'tick');ev(12,'tick');

// ============================================================ 9. 止まるのは、どれか（実務者の見方）
scene(20,'止まる負荷は、どれか',TAG,(u,d,t)=>{K.bg('paper',t);
  const fT=3.2,bT=8.6,fail=u>=fT?1:0,bat=(u>=fT&&u<bT)?1:0,dead=u>=bT?1:0,res=seg(u,10.4,11.2);
  const kz=clamp(seg(u,11.4,12.6)-seg(u,17.2,18.4));
  K.camTo(kz,[640,360,1],[900,300,1.3],()=>{
    pp_ab(u,t,{fail,bat,dead});
    K.stamp('停止',436,198,RED,seg(u,fT,fT+.8),{size:28,fade:seg(u,fT+2,fT+3)});
    if(dead)pill('蓄電池も尽きた',1010,190,RED,{size:16,a:seg(u,bT,bT+.5)});
    const P=PP_AB;
    K.cross(P.r4[0],P.r4[1],44,RED,res);K.cross(P.chX,P.chY,44,RED,res);
    pill('止まる',P.r4[0],P.r4[1]+98,RED,{size:17,a:res});pill('止まる',P.chX,P.chY+100,RED,{size:17,a:res});
    P.rackX.forEach(rx=>check(rx,P.rackY,34,GREEN,res));
    pill('動き続ける（B 系から）',1010,482,GREEN,{size:16,a:res});
    pill('冷却が弱まる',P.chX,P.chY+138,GOLD,{size:16,a:seg(u,14.6,15.4)*(1-seg(u,16.6,17.1))})});
  const hide=1-kz;
  txt('問い：T-A が止まり、UPS-A の蓄電池の時間も過ぎた。止まる負荷は？',640,40,22,INK,{w:800,a:seg(u,.4,1)*(1-seg(u,10,10.6))});
  const bl=1-seg(u,fT+.4,bT),ba=seg(u,fT,fT+.6)*hide,col=bl>.5?GREEN:(bl>.2?GOLD:RED);
  rr(60,300,380,34,8,{fill:'rgba(8,16,30,.9)',stroke:DIM,lw:2,a:ba});rr(64,304,372*bl,26,5,{fill:col,a:ba*.9,glow:col});
  txt('UPS-A の蓄電池が持つ時間（模式。数字は示さない）',250,276,16,INK,{w:700,a:ba});
  if(dead)txt('尽きた',250,352,17,RED,{w:800,a:seg(u,bT,bT+.5)*hide});
  pill('1 系統だけの機器や設備が、冗長を組むうえでの弱点',640,48,GOLD,{size:19,a:seg(u,15.8,16.6)*(1-seg(u,19.2,19.8))})},'tense');
cap(.4,5.6,'問い。T-A が止まり、蓄電池も尽きた。止まる負荷は？');
cap(5.8,9.8,'UPS-A は蓄電池でつなぎ、尽きると止まります。');
cap(10,15.4,'R4 と CH が止まります。R1〜R3 は、B 系から動き続けます。');
cap(15.8,19.6,'1 系統だけの機器や設備は、弱点になります。');ev(3.2,'buzz');ev(8.6,'alarm');ev(10.6,'no');ev(11.8,'whoosh');

// ============================================================ 10. kW と kVA と力率
scene(17,'kW と kVA と力率',TAG,(u,d,t)=>{K.bg('grid',t);
  const pf=1-(1-PP_PF)*ease(seg(u,3.4,7)),kva=pp_kva(pf),sc=4.6,x0=100,a1=seg(u,.6,1.2);
  K.slider(100,150,420,(pf-.6)/.4,'力率',{val:pf.toFixed(2),col:GOLD,a:a1});
  // 有効電力と皮相電力の棒
  const kw=PP_KW,bk=seg(u,1,2),bv=seg(u,2,3);
  txt('有効電力（仕事をする電力）',100,214,18,TEAL,{al:'left',w:700,a:bk});
  rr(x0,232,kw*sc*bk,50,8,{fill:TEAL,a:.85,glow:TEAL,blur:10});
  txt(kw+' kW',x0+kw*sc+14,257,26,TEAL,{al:'left',w:800,a:bk});
  txt('皮相電力（電圧と電流の積）',100,324,18,GOLD,{al:'left',w:700,a:bv});
  rr(x0,342,kva*sc*bv,50,8,{fill:GOLD,a:.85,glow:GOLD,blur:10});
  txt(kva.toFixed(0)+' kVA',x0+kva*sc+14,367,26,GOLD,{al:'left',w:800,a:bv});
  line(x0+kw*sc,226,x0+kw*sc,398,DIM,2,{dash:[6,6],a:bv});
  // 電流のイメージ
  const ca=seg(u,2.4,3.2);txt('流れる電流（イメージ）',1050,150,17,INK,{w:700,a:ca});
  const n=Math.round(3+(kva-PP_KW)/(PP_KVA-PP_KW)*4);const wp=[[880,230],[1230,230]];
  line(880,230,1230,230,'rgba(147,160,181,.5)',4+(kva/PP_KW-1)*14,{a:ca});K.flowDots(wp,t,GOLD,{n,speed:.25,r:4+(kva/PP_KW-1)*10,a:ca});
  // 式
  const fa=seg(u,7.4,8.2);pill(PP_KW+' ÷ '+PP_PF.toFixed(2)+' ＝ '+PP_KVA.toFixed(0)+' kVA',1050,330,GOLD,{size:22,a:fa});
  txt('有効電力（kW）＝ 皮相電力（kVA）× 力率',1050,380,17,INK,{a:fa});
  // 容量が kVA で書かれた機器（架空）に、kW をそのまま当てはめると
  const cp=seg(u,9.6,10.4);txt('容量が '+PP_CAP+' kVA の機器（架空の例）',100,452,18,INK,{al:'left',w:700,a:cp});
  rr(x0,470,PP_CAP*sc,50,8,{stroke:GREEN,lw:3,a:cp,glow:GREEN,blur:8});
  const ov=seg(u,11.4,12.6);rr(x0,470,PP_CAP*sc,50,8,{fill:GREEN,a:.5*cp});
  rr(x0+PP_CAP*sc,470,(PP_KVA-PP_CAP)*sc*ov,50,6,{fill:RED,a:.9,glow:RED,blur:10});
  if(ov>.2){txt('必要な '+PP_KVA.toFixed(0)+' kVA',x0+PP_KVA*sc+14,495,22,RED,{al:'left',w:800,a:ov});pill('足りない',x0+(PP_CAP+10)*sc,560,RED,{size:18,a:seg(u,12.4,13)})}
  pill('容量は、出典の単位のまま読む。自分で換算しない',700,625,GOLD,{size:19,a:seg(u,14,14.8)});
  pp_note('説明用の例（架空）',seg(u,1,1.6))},'cool');
cap(.4,6.6,'同じ 100 kW の仕事でも、力率が小さいほど、kVA は大きくなります。');
cap(7,11.4,'電流が増える。だから容量は、kVA で書くことが多い。');
cap(11.8,16.6,'kVA の容量に、kW をそのまま当てると、足りないことも。');ev(2,'tick');ev(3.4,'up');ev(7.6,'ok');ev(12,'no');

// ============================================================ 11. IT 負荷と施設の負荷
scene(14,'IT 負荷と施設の負荷',TAG,(u,d,t)=>{K.bg('room',t,{dim:.35});
  const a1=seg(u,.3,1);
  pp_sym('grid',120,370,{it:{label:'受電'},a:a1});
  const it=seg(u,1,2),fc=seg(u,5.6,6.6);
  K.zone(330,110,880,230,'IT 負荷',BLUE,{a:it,fill:'rgba(95,140,255,.05)'});
  K.zone(330,380,880,260,'施設の負荷',GOLD,{a:fc,fill:'rgba(242,166,90,.05)'});
  const wI=[[180,370],[260,370],[260,230],[330,230]],wF=[[260,370],[260,510],[330,510]];
  pp_wire(wI,it,t);pp_wire(wF,fc,t);
  K.server(470,225,{s:.9,label:'サーバー',a:seg(u,2,2.6),t});K.db(680,225,{s:.9,label:'ストレージ',a:seg(u,2.6,3.2)});K.switchBox(910,225,{s:1.4,label:'ネットワーク機器',a:seg(u,3.2,3.8),t});
  K.chiller(470,490,{s:.9,ly:78,label:'冷却設備',a:seg(u,6,6.6),t});pp_bulb(650,495,.9,seg(u,6.6,7.2),'照明');
  K.upsBox(830,500,{s:.8,label:'UPS',a:seg(u,7.2,7.8),level:1});K.xfmr(1010,505,{s:.9,label:'変圧器',a:seg(u,7.8,8.4)});
  const ls=seg(u,8.4,9.2);pp_heat(830+36,500-20,t,ls);pp_heat(1010+36,505-20,t,ls);
  pill('変換の損失も、施設の側',1000,590,PP_HEAT,{size:17,a:ls});
  const eq=seg(u,10.4,11.2);pill('IT 負荷',350,70,BLUE,{size:19,a:eq});txt('＋',420,70,26,INK,{w:800,a:eq});pill('施設の負荷',515,70,GOLD,{size:19,a:eq});txt('＝',610,70,26,INK,{w:800,a:eq});pill('受電の大きさ',720,70,GREEN,{size:19,a:eq});
  pp_note('大きさは、イメージ（数字は示さない）',seg(u,1,1.6))},'cool');
cap(.4,5.2,'IT 負荷は、サーバーなど IT 機器の電力です。');
cap(5.4,10.2,'施設の負荷は、冷却、照明、UPS や変圧器の損失など。');
cap(10.4,13.6,'受電の大きさは、両方の合計です。');ev(2,'tick');ev(6,'tick');ev(8.6,'tick');ev(10.6,'ok');

// ============================================================ 12. 変換のたびに、一部が熱になる
scene(13,'変換のたびに、一部が熱になる',TAG,(u,d,t)=>{K.bg('grid',t);
  const k=seg(u,.8,7.8),conv=[2,4,7,8],names=['変圧','UPS','電源ユニット','基板の変換'];
  conv.forEach(i=>{const l=clamp((k*10-i)/.35),p=pp_pos(i,{px:PP_LINE.px,py:PP_LINE.py-20,w:PP_LINE.w,rg:PP_LINE.rg-20});if(l>0)circ(p[0],p[1],44,PP_HEAT,{a:.22*l,glow:PP_HEAT,blur:36})});
  K.oneLine(PP_LINE.px,PP_LINE.py-20,PP_LINE.w,pp_full(),{k,t,rows:2,rowGap:PP_LINE.rg-20});
  conv.forEach(i=>{const l=clamp((k*10-i)/.35),p=pp_pos(i,{px:PP_LINE.px,py:PP_LINE.py-20,w:PP_LINE.w,rg:PP_LINE.rg-20});if(l>.3)pp_heat(p[0]+40,p[1]-30,t,l,.8)});
  txt('変換の段',130,590,18,INK,{w:700,a:seg(u,.8,1.4)});
  conv.forEach((i,j)=>{const on=clamp((k*10-i)/.35)>.9,px=330+j*220;pp_flame(px,585,1.1,PP_HEAT,on?1:.15);txt(names[j],px+38,590,17,on?INK:DIM,{al:'left',w:700})});
  pill('段が増えるほど、損失が積み重なる',640,650,PP_HEAT,{size:20,a:seg(u,8.4,9.2)});
  pp_note('段ごとの効率の数字は、この絵には出しません',seg(u,1,1.6))},'cool');
cap(.4,5.2,'変換のたびに、一部の電力が熱になります。');
cap(5.6,9.4,'段が増えるほど、損失が積み重なります。');
cap(9.6,12.6,'段ごとの数字は、ここでは示しません。');ev(2,'tick');ev(3.8,'tick');ev(5.8,'tick');ev(7,'tick');

// ============================================================ 13. 落とし穴：2 回線と A 系・B 系は別の話
scene(14,'落とし穴：2 回線と A 系・B 系は別の話',TAG,(u,d,t)=>{K.bg('grid',t);
  line(640,100,640,640,DIM,2,{dash:[8,8],a:seg(u,.3,.9)});
  const aL=seg(u,.4,1);pill('受電は 2 回線、でも中は 1 系統',340,115,GOLD,{size:20,a:aL});
  const H=72,nl=[['回線 1',105,250,110],['回線 2',105,450,110],['変圧器',290,350,120],['配電盤',440,350,120],['ラック',565,350,100]];
  const x1=seg(u,4,4.6);
  nl.forEach((n,i)=>K.node(n[1],n[2],n[3],H,n[0],{col:i<2?PP_PARTY.a:TEAL,a:seg(u,.8+i*.3,1.4+i*.3),dim:i>=2?x1*.75:0}));
  const kL=seg(u,2.2,3.4);
  [[[160,250],[200,250],[200,350],[230,350]],[[160,450],[200,450],[200,350],[230,350]]].forEach(p=>K.link(p,GOLD,{k:kL,a:aL}));
  K.link([[350,350],[380,350]],GOLD,{k:kL,arrow:1});K.link([[500,350],[515,350]],GOLD,{k:kL,arrow:1});
  if(kL>.98&&x1<.5){K.flowDots([[160,250],[200,250],[200,350],[230,350]],t,GOLD,{n:3,speed:.3});K.flowDots([[160,450],[200,450],[200,350],[230,350]],t,GOLD,{n:3,speed:.3})}
  K.cross(290,296,38,RED,x1);pill('1 か所の故障で、止まる',340,540,RED,{size:20,a:x1});txt('（単一障害点）',340,584,18,DIM,{a:x1});
  const aR=seg(u,6,6.6);pill('A・B 系、でも受電は 1 回線',960,115,GOLD,{size:20,a:aR});
  const nr=[['回線 1',725,350,110],['T-A',880,250,90],['T-B',880,450,90],['系統 A',1025,250,100],['系統 B',1025,450,100],['ラック',1165,350,100]];
  const x2=seg(u,9.6,10.2);
  nr.forEach((n,i)=>K.node(n[1],n[2],n[3],H,n[0],{col:i===0?PP_PARTY.a:TEAL,a:seg(u,6.4+i*.25,7+i*.25),dim:i>=1?x2*.75:0}));
  const kR=seg(u,8,9);
  [[[780,350],[815,350],[815,250],[835,250]],[[780,350],[815,350],[815,450],[835,450]],[[925,250],[975,250]],[[925,450],[975,450]],[[1075,250],[1100,250],[1100,350],[1115,350]],[[1075,450],[1100,450],[1100,350],[1115,350]]].forEach(p=>K.link(p,GOLD,{k:kR,a:aR}));
  if(kR>.98&&x2<.5)K.flowDots([[780,350],[815,350],[815,250],[835,250]],t,GOLD,{n:3,speed:.3});
  K.cross(725,296,38,RED,x2);
  pill('送電系統側の停止には',960,545,RED,{size:20,a:x2});pill('UPS と発電機で耐える',960,592,GREEN,{size:20,a:seg(u,10.8,11.4)})},'tense');
cap(.4,6,'2 回線でも、中が 1 系統なら、1 か所の故障で止まります。');
cap(6.4,13.4,'A 系・B 系でも、受電が 1 回線なら、送電側の停止には UPS と発電機で耐えます。');ev(4.2,'no');ev(9.8,'no');ev(11,'ok');

// ============================================================ 14. まとめ
scene(10,'',TAG,(u,d,t)=>{K.bg('grid',t,{dim:.2});K.recap(u,['電気は一本の道。電圧と形を、段ごとに変える','境目で持ち主が変わる。位置は契約で決まる','2 回線と A 系・B 系は別。1 系統の所が弱点','最初に確かめるのは、受電の電圧・回線数・責任分界点'],{col:BLUE,t0:.6,step:1.3})},'bright');
cap(.4,5,'電気は一本の道。境目で持ち主が変わり、弱点は 1 系統の所。');
cap(5.4,9.6,'引合いでは、電圧、回線数、責任分界点を確かめます。');ev(.8,'tick');ev(2.1,'tick');ev(3.4,'tick');ev(4.7,'ok');

// ============================================================ 15. しめ
scene(14,'',TAG,(u,d,t)=>{endcard(u,t,'電気は、一本の道。','電力の旅：受電から、チップまで');
  pill('しくみの説明です。作業は、有資格者が、手順に従って行います',640,480,GOLD,{size:19,a:seg(u,3,3.8)})},'bright');
cap(.8,7.4,'しくみの説明です。実際の作業は、法令で定められた有資格者が行います。');
cap(7.8,13.2,'電力の旅。受電から、チップまで。');ev(2,'big');ev(7.8,'ping');
