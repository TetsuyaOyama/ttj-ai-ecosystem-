// 担当 D の部品（サーバーと施設）の見本。1 場面 = 場面の題に使っている部品の名前
const TAG=['KIT D',TEAL];
const _bg=t=>bgPlant(t);
const _h=(s,u,y=50)=>txt(s,640,y,24,INK,{w:800,a:seg(u,0,.6)});

// 1. 計算の部品 ------------------------------------------------------
scene(8,'K.cpuChip / gpuCard / dimm / nvme / psu / fan（計算の部品）',TAG,(u,d,t)=>{
  _bg(t);_h('サーバーの中の部品（機器のアイコン）',u);
  const hot=.15+.8*seg(u,1,6);
  K.cpuChip(230,205,{s:1.7,label:'CPU（演算の中心）',sub:'熱くなると赤みを帯びる',hot});
  K.gpuCard(640,205,{s:2,label:'GPU カード',sub:'冷却板・端子の歯・補助電源',t:u});
  K.dimm(1050,205,{s:2.1,label:'メモリ（DIMM）',sub:'切り欠きで向きを間違えない'});
  K.nvme(230,500,{s:2.1,label:'NVMe SSD',sub:'細長い板に記憶チップ'});
  K.psu(640,495,{s:2,label:'サーバーの電源ユニット',sub:'ファンの格子と交流の差し込み口',t:u});
  K.fan(1050,490,{s:1.5,label:'冷却ファン',sub:'回転は時間 t で動く',t:u,rpm:600+2000*seg(u,1,6)});
},'cool');
cap(.5,7.5,'CPU、GPU、メモリ、SSD、電源、ファン。実物の特徴を押さえた線画です。');

// 2. ネットワークと電源の機器 -----------------------------------------
scene(8,'K.optic / switchBox / upsBox / battRack / genset / xfmr',TAG,(u,d,t)=>{
  _bg(t);_h('ネットワークと電源の機器',u);
  K.optic(230,205,{s:2,label:'光トランシーバ',sub:'先の口が光る',on:u>2.5?1:0,t:u,col:BLUE});
  K.switchBox(640,205,{s:2,label:'ネットワークスイッチ',sub:'ランプがまたたく',t:u});
  K.upsBox(1050,200,{s:1.35,label:'無停電電源',sub:'表示窓に残量',level:1-.6*seg(u,2,7)});
  K.battRack(230,495,{s:1.35,label:'蓄電池の棚',sub:'残量で色が変わる',level:1-.85*seg(u,1,7)});
  K.genset(640,490,{s:1.6,label:'非常用発電機',sub:u>3?'運転中（振動の線）':'停止中',on:u>3?1:.35,t:u});
  K.xfmr(1050,495,{s:1.6,label:'変圧器',sub:'巻線の記号と放熱のひだ'});
},'cool');
cap(.5,7.5,'ネットワークと電源の機器です。状態は on や level で変えます。');

// 3. 冷却と遮断の機器 -------------------------------------------------
scene(8,'K.breaker / cdu / chiller / ctower / crah',TAG,(u,d,t)=>{
  _bg(t);_h('冷却の機器と遮断器',u);
  const op=ease(seg(u,2,3.6))*(1-ease(seg(u,5.5,6.8)));
  K.breaker(190,205,{s:1.7,label:'遮断器',sub:op>.1?'開く':'閉じている',open:op,arc:1});
  K.cdu(520,205,{s:1.7,label:'冷却液の分配装置',sub:'ポンプが回る',t:u});
  K.chiller(880,205,{s:1.9,label:'冷凍機',sub:'上のファンが回る',t:u});
  K.ctower(190,500,{s:1.55,label:'冷却塔',sub:'湯気が立ちのぼる',t:u});
  K.crah(520,490,{s:1.45,label:'空調機（下向き）',sub:'床下から冷風',t:u});
  K.crah(870,490,{s:1.45,dir:'r',label:'空調機（横向き）',sub:'横から冷風',t:u});
  K.crah(1150,490,{s:1.0,label:'停止中',on:0});
},'cool');
cap(.5,7.5,'遮断器は開閉でき、冷却の機器は風や湯気、ポンプの動きを見せます。');

// 4. 基板とチップの中 --------------------------------------------------
scene(10,'K.board / chipDie（基板とチップの中）',TAG,(u,d,t)=>{
  _bg(t);_h('サーバーの基板を上から見る（熱を色で、注目を明るさで）',u);
  const parts=[
   {kind:'vrm',x:.045,y:.2,w:.05,h:.42,n:5,label:'電圧変換'},
   {kind:'cpu',x:.17,y:.16,w:.17,h:.36,label:'CPU 1'},{kind:'cpu',x:.17,y:.6,w:.17,h:.34,label:'CPU 2'},
   {kind:'dimm',x:.38,y:.06,w:.15,h:.4,n:4,label:'メモリ A'},{kind:'dimm',x:.38,y:.54,w:.15,h:.4,n:4,label:'メモリ B'},
   {kind:'gpu',x:.58,y:.06,w:.34,h:.2,label:'GPU'},{kind:'nvme',x:.58,y:.34,w:.22,h:.07,label:'SSD'},
   {kind:'nic',x:.58,y:.5,w:.12,h:.32,label:'NIC'},{kind:'bmc',x:.76,y:.5,w:.06,h:.12,label:'BMC'},
   {kind:'slot',x:.72,y:.72,w:.24,h:.04,label:'拡張スロット'},{kind:'fan',x:.012,y:.7,w:.03,h:.24,n:2}];
  const hl=u>5.5?(u>8?['GPU','NIC']:['CPU 1','CPU 2']):null;
  K.board(135,100,680,420,{parts},{t:u,front:true,hl,heat:{'CPU 1':.35+.6*seg(u,1,5),'CPU 2':.3+.25*seg(u,1,5),'GPU':.5+.3*Math.sin(u),'メモリ A':.25,'メモリ B':.25,'電圧変換':.45+.3*seg(u,2,6)}});
  K.chipDie(1100,250,210,{cores:[4,4],load:i=>clamp(.15+.85*seg(u,.5,5)*(.5+.5*Math.sin(i*1.7+u*1.3))),label:'CPU のなか（コアの負荷）',io:true});
  txt('4 コア × 4 行。明るいコアほど仕事が多い',1100,440,16,DIM,{w:600});
  txt('色は温度：青＝冷たい　金＝ふつう　赤＝熱い',450,572,18,INK,{w:700,a:seg(u,1,2)});
},'cool');
cap(.5,9.5,'基板の部品は、場所と大きさを割合で並べます。熱と注目は色と明るさで見せます。');

// 5. ラック・電力の内訳・温度計 ----------------------------------------
scene(10,'K.rackElev / stackBar / thermo（ラックと内訳と温度）',TAG,(u,d,t)=>{
  _bg(t);_h('ラックの正面と、電力の使いみち',u);
  K.rackElev(60,100,230,560,[
   {u:2,kind:'pdu',label:'電源の配り（下）'},{u:1,kind:'switch',label:'ネットワーク（TOR）'},{u:4,kind:'gpu',label:'GPU サーバー A'},{u:4,kind:'gpu',label:'GPU サーバー B'},
   {u:2,kind:'server',label:'管理サーバー'},{u:2,kind:'storage',label:'記憶装置'},{u:3,kind:'blank'},{u:2,kind:'pdu',label:'電源の配り（上）'}],
   {t:u,kw:'42 kW',hl:u>4?(u>7?[3]:[2]):null,labW:210});
  const items=[{name:'サーバー（IT 機器）',v:62},{name:'冷却',v:25},{name:'電力変換の損失',v:9},{name:'照明ほか',v:4}];
  K.stackBar(560,130,330,470,items,{k:seg(u,1,5),total:'受電 1.00 MW'});
  K.stackBar(1040,560,200,30,[{name:'IT',v:62},{name:'冷却',v:25},{name:'他',v:13}],{k:seg(u,1.5,5),horizontal:true,bw:30});
  K.thermo(990,150,380,.18+.55*seg(u,1,6),{label:'吸気の温度',val:(18+Math.round(14*seg(u,1,6)))+'℃',ticks:['15','20','25','30','35','40']});
  txt('冷却の割合が PUE を決める',1140,470,17,GOLD,{w:700,a:seg(u,5,6)});
},'cool');
cap(.5,9.5,'ラックは下から積み、強調で注目の機器を示します。棒と温度計は割合と温度を見せます。');

// 6. 機械室と風 -------------------------------------------------------
scene(10,'K.hall / air（機械室の冷たい通路と熱い通路）',TAG,(u,d,t)=>{
  _bg(t);_h(u<4.5?'冷たい通路と熱い通路が交互に並ぶ':'通路をふたで囲うと、熱い空気が戻らない',u);
  K.hall(40,90,830,470,{rows:3,racks:9,crah:3},{t:u,contain:seg(u,4,6)});
  K.air(910,110,330,90,u,{dir:'r',from:BLUE,to:RED});
  txt('風の粒（K.air）：冷たい → 熱い',1075,226,16,INK,{w:700});
  K.air(960,260,80,260,u,{dir:'u',from:BLUE,to:GOLD,n:14});
  K.air(1100,260,80,260,u,{dir:'d',from:GOLD,to:RED,n:14,speed:60});
  txt('上へ',1000,540,16,DIM,{w:700});txt('下へ',1140,540,16,DIM,{w:700});
  txt(u<5?'熱い空気が、ラックの上を越えて戻ってくる（破線）':'ふたと扉で囲って、混ざりを防ぐ',455,606,19,u<5?RED:BLUE,{w:700});
},'cool');
cap(.5,9.5,'空調機から冷たい通路へ、ラックを抜けて熱い通路へ。ふたで囲うと、回りこみが消えます。');

// 7. 液冷 --------------------------------------------------------------
scene(10,'K.pipeFlow / heatSink（液冷と空冷の断面）',TAG,(u,d,t)=>{
  _bg(t);_h('熱の逃がし方：液体で運ぶ／ひれで空気に渡す',u);
  K.cdu(150,350,{s:1.4,label:'冷却液の分配装置',t:u});
  const hs=K.heatSink(450,120,320,440,u,{liquid:true});
  K.pipeFlow([[226,344],[300,344],[300,hs.inY],[hs.inX,hs.inY]],u,{temp:[0,0],lw:14});
  K.pipeFlow([[hs.outX,hs.outY],[800,hs.outY],[800,620],[270,620],[270,389],[226,389]],u,{temp:[.78,.78],lw:14});
  K.heatSink(900,120,320,440,u,{});
  txt('液冷：冷却板の中を液が通る',610,96,18,BLUE,{w:700});
  txt('空冷：ベースからひれへ、空気に渡す',1060,96,18,GOLD,{w:700});
},'cool');
cap(.5,9.5,'液冷は、液の色が冷たい青から熱い赤へ変わります。空冷は、熱の粒がひれを通って上へ逃げます。');

// 8. 単線結線図 ---------------------------------------------------------
scene(11,'K.oneLine / wave（電力の系統と電圧の波形）',TAG,(u,d,t)=>{
  _bg(t);_h('受電からチップまで：電気は 4 回、形を変える',u);
  K.oneLine(60,150,1160,[
   {kind:'grid',label:'電力会社',v:'交流 6.6kV',note:'受電'},{kind:'swgr',label:'受電盤',v:'交流 6.6kV'},{kind:'xfmr',label:'変圧器',v:'交流 400V',note:'降圧'},
   {kind:'ats',label:'切替器'},{kind:'ups',label:'無停電電源',v:'交流 200V',note:'N+1'},
   {kind:'pdu',label:'分電盤',v:'交流 200V'},{kind:'rack',label:'ラック'},{kind:'psu',label:'サーバー電源',v:'直流 12V',note:'整流'},{kind:'vrm',label:'電圧変換',v:'直流 1V'},{kind:'chip',label:'CPU'}],
   {k:seg(u,.8,7),t:u,rows:2,rowGap:230});
  K.wave(60,470,430,200,u,{cycles:4,label:'交流 200V',val:'正常'});
  K.wave(520,470,430,200,u,{cycles:4,sag:[.35,.6],label:'瞬間の電圧低下',val:'80 %',col:GOLD,sagTo:.6});
  K.wave(980,470,260,200,u,{cycles:3,cut:[.4,.7],label:'停電',val:'0 V',col:RED});
},'cool');
cap(.5,10.5,'電気は左から右へ通電が進みます。波形は、電圧低下や停電を見せます。');

// 9. 停電の時間割 -------------------------------------------------------
scene(12,'K.gantt / oneLine（枝）/ wave（停電の受け持ち）',TAG,(u,d,t)=>{
  _bg(t);_h('停電のとき、だれが電気を受け持つか',u);
  const k=seg(u,.8,10);
  const G=K.gantt(40,80,1200,290,[
   {name:'商用電源',segs:[[0,3,GREEN,'正常'],[3,30,RED,'停電']]},
   {name:'蓄電池',segs:[[3,13,GOLD,'放電（約 10 秒でつなぐ）']]},
   {name:'非常用発電機',segs:[[3,8,DIM,'起動'],[8,30,BLUE,'発電（燃料 24 時間）']]},
   {name:'サーバー',segs:[[0,30,TEAL,'止まらずに動き続ける']]}],k,{tr:[0,30],ticks:[[0,'0'],[10,'10 秒'],[20,'20 秒'],[30,'30 秒']],fmt:v=>'停電から '+Math.max(0,v-3).toFixed(0)+' 秒'});
  const tn=k*30,out=tn>=3,bat=tn>=3&&tn<13,gen=tn>=8;
  K.wave(40,410,560,250,u,{cycles:5,label:'サーバーに届く電圧',val:'途切れない'});
  K.oneLine(640,470,600,[{kind:'grid',label:'電力会社',off:out},{kind:'ats',label:'切替器'},{kind:'ups',label:'無停電電源'},{kind:'rack',label:'ラック'}],
   {t:u,live:out?(gen?[0,1,1]:[0,0,1]):[1,1,1],branch:[{at:1,items:[{kind:'gen',label:'発電機'}],label:gen?'発電':'停止',live:gen?1:0,dy:105},{at:2,items:[{kind:'batt',label:'蓄電池'}],label:bat?'放電':'待機',live:bat?1:0,dy:105}]});
},'cool');
cap(.5,11.5,'時間の帯は、左から現在の線が進み、過ぎた所だけ色がつきます。受け持ちが、商用から蓄電池、発電機へ替わります。');

// 10. スパインとリーフ ----------------------------------------------------
scene(14,'K.fabric（スパイン・リーフの網）',TAG,(u,d,t)=>{
  _bg(t);_h('サーバー間の通信：リーフからスパインを通って、別のリーフへ',u);
  const down=u>8?[['s',0]]:[];
  const path=u>8?[['h',0],['l',0],['s',1],['l',3],['h',14]]:[['h',0],['l',0],['s',0],['l',3],['h',14]];
  K.fabric(50,90,800,560,{spines:2,leaves:4,hosts:4},{t:u,path,k:u>8?seg(u,8.8,10.5):seg(u,1,4),down});
  K.stackBar(930,250,260,40,[{name:'スパイン間',v:50},{name:'リーフ間',v:30},{name:'サーバー',v:20}],{horizontal:true,k:seg(u,2,6),bw:34});
  txt('スパイン 2 台 × リーフ 4 台',1050,160,22,INK,{w:800});
  txt('どのリーフも、全部のスパインとつながる',1050,200,16,DIM,{w:600});
  txt(u>8?'スパイン 1 が止まった（×印）':'サーバー → リーフ → スパイン',1050,400,18,u>8?RED:GOLD,{w:700});
  txt(u>8?'残りのスパインへ迂回して、通信は続く':'→ リーフ → サーバー',1050,436,18,u>8?GREEN:GOLD,{w:700});
},'cool');
cap(.5,13.5,'スパインとリーフの網。経路の光と、止まった装置の迂回を見せます。');
