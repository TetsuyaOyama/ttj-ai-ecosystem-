// 状態とモビリティ — 登録・接続の状態と、動く端末（コアネットワーク講義 第21章）
// 筋：1 台のクルマの 1 日（エンジン始動 → 走る → 信号待ち → 走り出す → 駐車 → 夜の着信）で、状態がどう移るかを追う。
const TAG=['STATES AND MOBILITY',GREEN];
const SM={ue:TEAL,gnb:BLUE,amf:GOLD,smf:GREEN,upf:'#F2A65A'};

// 左上の「いまの状態」札
function sm_st(s,col,a){pill('いま：'+s,230,44,col,{size:17,a:a??1})}
// 右下の小さな注記
function sm_note(a,s){txt(s||'クルマの 1 日は、説明用の架空の例',1244,700,14,DIM,{al:'right',a:a??1})}
// 六角形のセル（蜂の巣の地図）
function sm_hex(cx,cy,r,o){x.save();x.globalAlpha*=(o.a??1);x.beginPath();for(let k=0;k<6;k++){const q=(60*k-30)*Math.PI/180;k?x.lineTo(cx+r*Math.cos(q),cy+r*Math.sin(q)):x.moveTo(cx+r*Math.cos(q),cy+r*Math.sin(q))}x.closePath();
  if(o.fill){x.fillStyle=o.fill;x.fill()}if(o.stroke){x.strokeStyle=o.stroke;x.lineWidth=o.lw||1.5;x.stroke()}x.restore()}
function sm_map(x0,y0,r,cols,rows){return{x0,y0,r,w:r*Math.sqrt(3),cols,rows}}
function sm_xy(m,i,j){return[m.x0+(i+(j&1)*.5)*m.w,m.y0+j*m.r*1.5]}
function sm_nb(i,j,k){const o=j&1;return[[i+1,j],[i+o,j+1],[i+o-1,j+1],[i-1,j],[i+o-1,j-1],[i+o,j-1]][k]}
// 地図の土台
function sm_base(m,a){for(let j=0;j<m.rows;j++)for(let i=0;i<m.cols;i++){const c=sm_xy(m,i,j);sm_hex(c[0],c[1],m.r-1,{stroke:'rgba(147,160,181,.35)',lw:1.5,a})}}
// 範囲（inf(i,j) が真のセル）をうすく塗り、外周に線を引く。fa は塗りの濃さ
function sm_area(m,inf,col,a,fa){if(a<=.01)return;
  for(let j=0;j<m.rows;j++)for(let i=0;i<m.cols;i++)if(inf(i,j)){const c=sm_xy(m,i,j);sm_hex(c[0],c[1],m.r-1,{fill:col,a:a*fa})}
  x.save();x.globalAlpha*=a;x.strokeStyle=col;x.lineWidth=4;x.lineCap='round';x.shadowColor=col;x.shadowBlur=10;x.beginPath();
  for(let j=0;j<m.rows;j++)for(let i=0;i<m.cols;i++)if(inf(i,j)){const c=sm_xy(m,i,j);for(let k=0;k<6;k++){const n=sm_nb(i,j,k),ins=n[0]>=0&&n[0]<m.cols&&n[1]>=0&&n[1]<m.rows&&inf(n[0],n[1]);
    if(!ins){const q1=(60*k-30)*Math.PI/180,q2=(60*k+30)*Math.PI/180,R=m.r-1;x.moveTo(c[0]+R*Math.cos(q1),c[1]+R*Math.sin(q1));x.lineTo(c[0]+R*Math.cos(q2),c[1]+R*Math.sin(q2))}}}
  x.stroke();x.restore()}

// ============================================================ 1. 題
scene(6,'',TAG,(u,d,t)=>{K.bg('night',t);
  const a=seg(u,.3,1);
  K.tcu(640,520,{s:1.2,a});
  const L=[['RM',GOLD,-250],['CM',GREEN,0],['RRC',BLUE,250]];
  L.forEach((p,i)=>{const aa=seg(u,1.2+i*.5,1.8+i*.5);pill(p[0],640+p[2],420,p[1],{size:26,a:aa,glow:p[1]});line(640+p[2],440,640,470,p[1],2,{a:aa*.7,dash:[5,6]})});
  title('状態とモビリティ','クルマの 1 日で、状態の移りかわりを追う',seg(u,.4,1.4),{y:210,size:72,k:'コアネットワーク講義 第21章',kc:GREEN})},'cool');
cap(.6,5.6,'クルマの1日を追って、状態の移りかわりを見ます。');ev(.5,'ping');ev(1.4,'tick');ev(2.4,'tick');

// ============================================================ 2. つかみ（問い）
scene(12,'「つながっている」は、どの状態？',TAG,(u,d,t)=>{K.bg('grid',t);
  K.qa(u,['クルマが「つながっている」とは、','どの状態のことだろう？'],{sub:'5G では、聞く相手ごとに、物差しが別々にある',col:GREEN})},'cool');
cap(.6,6,'クルマが「つながっている」とは、どの状態でしょう。');cap(6.4,11.6,'実は、聞く相手ごとに、物差しが別々にあります。');ev(.8,'ping');ev(6.6,'tick');

// ============================================================ 3. 3 つの物差し
const sm_cards=[
 {tag:'RM',q:'網に登録されているか',s:'登録の状態',col:GOLD,node:'AMF',icon:'operator',lab:'登録',t:1},
 {tag:'CM',q:'AMF とのつながりがあるか',s:'NAS のシグナリング接続',col:GREEN,node:'AMF',icon:'operator',lab:'NAS シグナリング',t:5.4},
 {tag:'RRC',q:'無線は、つながっているか',s:'無線の接続の状態',col:BLUE,node:'gNB',icon:'cell',lab:'無線',t:9.8}];
scene(15,'3 つの物差し：RM・CM・RRC',TAG,(u,d,t)=>{K.bg('grid',t);
  sm_cards.forEach((c,i)=>{const cy=170+i*160,a=seg(u,c.t,c.t+.6),k=seg(u,c.t+.6,c.t+1.8);
    rr(90,cy-65,1100,130,16,{fill:'rgba(8,16,30,.92)',stroke:c.col,lw:2.5,a,glow:c.col,blur:12});
    txt(c.tag,170,cy,44,c.col,{w:900,a,glow:c.col});
    txt(c.q,270,cy-17,25,INK,{al:'left',w:700,a});txt(c.s,270,cy+22,18,DIM,{al:'left',a});
    K.tcu(780,cy,{s:.55,a});
    K.node(1085,cy,170,64,c.node,{icon:c.icon,col:c.col,a});
    K.link([[825,cy],[990,cy]],c.col,{k,a,dots:3,t});
    pill(c.lab,908,cy-38,c.col,{size:15,a:seg(u,c.t+1.4,c.t+2)});
    if(c.tag==='RM')check(1175,cy-34,22,GREEN,seg(u,c.t+1.6,c.t+2.2))});
  pill('4G の EMM・ECM・RRC に当たる物差し',640,632,TEAL,{size:19,a:seg(u,12,12.8)})},'cool');
cap(.5,5.2,'1つ目はRM。網に登録されているか、です。');cap(5.6,9.6,'2つ目はCM。AMFとのシグナリング接続があるか。');cap(10,14.6,'3つ目はRRC。無線の接続の状態です。');ev(1,'tick');ev(5.4,'tick');ev(9.8,'tick');ev(12,'ok');

// ============================================================ 4. クルマの 1 日（状態の図）
const sm_ST=K.states({nodes:[
  {id:'i',label:'RRC_IDLE',sub:'CM-IDLE',x:200,y:400,col:BLUE,w:250},
  {id:'c',label:'RRC_CONNECTED',sub:'CM-CONNECTED',x:640,y:400,col:GREEN,w:280},
  {id:'n',label:'RRC_INACTIVE',sub:'CM-CONNECTED',x:1080,y:400,col:GOLD,w:260}],
 edges:[{from:'i',to:'c',label:'RRCSetup（つなぐ）'},{from:'c',to:'i',label:'RRCRelease（落とす）'},{from:'c',to:'n',label:'RRCRelease（中断）'},{from:'n',to:'c',label:'RRCResume（再開）'}]});
const sm_stg=[['i','c'],['c','n'],['n','c'],['c','i']],sm_ev=['エンジンをかける','信号待ちで、一休み','また走り出す','駐車して、眠る'];
const SM_T0=4,SM_D=2.2;
scene(15,'クルマの 1 日：状態が移る',TAG,(u,d,t)=>{K.bg('grid',t);
  txt('クルマの 1 日',640,70,28,INK,{w:900,a:seg(u,0,.6)});
  let cur='i',from=null,to=null,k=0;const i=Math.floor((u-SM_T0)/SM_D);
  if(u>=SM_T0){if(i<sm_stg.length){const ph=(u-SM_T0)/SM_D-i;if(ph<.5){from=sm_stg[i][0];to=sm_stg[i][1];k=ease(ph/.5);cur=from}else cur=sm_stg[i][1]}else cur='i'}
  sm_ST.draw(u,1,{cur,from,to,k,show:seg(u,.4,2.2)*4,t});
  const pf=sm_ST.pos(from||cur),pt=sm_ST.pos(to||cur),cpx=pf[0]+(pt[0]-pf[0])*k,cpy=pf[1]+(pt[1]-pf[1])*k-96;
  K.tcu(cpx,cpy,{s:.6,a:seg(u,.8,1.4)});
  const ei=u<SM_T0?-1:Math.min(i,3);
  if(ei<0)pill('朝、駐車中',640,170,BLUE,{size:22,a:seg(u,.8,1.4)});else pill(sm_ev[ei],640,170,[GREEN,GOLD,GREEN,BLUE][ei],{size:22,a:seg(u,SM_T0+ei*SM_D,SM_T0+ei*SM_D+.4)});
  const rows=[['位置：登録エリア','位置：セル','位置：RNA'],['下り：保留→コアが呼ぶ','下り：そのまま届く','下り：最後のgNBが呼ぶ'],['N2・N3：なし','N2・N3：あり','N2・N3：あり']],cx=[200,640,1080];
  rows.forEach((r,ri)=>r.forEach((s,ci)=>txt(s,cx[ci],520+ri*40,18,ri===0?INK:DIM,{w:ri===0?700:500,a:seg(u,1.8+ri*.5,2.4+ri*.5)})));
  sm_note(seg(u,1,1.6))},'cool');
cap(.5,5.4,'まず全体像。クルマは、3つの状態を行き来します。');cap(5.8,10.4,'5Gでは、無線だけ止める状態が加わりました。');cap(10.8,14.6,'AMFからは、右の2つは同じ接続中です。');ev(2,'tick');ev(4.4,'whoosh');ev(6.6,'whoosh');ev(8.8,'whoosh');ev(11,'whoosh');

// ============================================================ 5. エンジン始動：Service Request（UE 起点）
scene(16,'エンジンをかける：Service Request',TAG,(u,d,t)=>{K.bg('room',t,{dim:.3});
  const a1=seg(u,.2,.8);
  K.tcu(130,500,{s:.95,label:'UE',sub:'クルマ',a:a1});K.cell(450,500,{s:.95,label:'gNB',sub:'基地局',a:a1});K.router(1010,500,{s:.95,label:'UPF',sub:'データを運ぶ',a:a1,t});
  K.node(450,200,210,70,'AMF',{icon:'operator',col:SM.amf,sub:'登録の主役',led:GREEN,a:a1});K.node(830,200,210,70,'SMF',{icon:'gear',col:SM.smf,sub:'セッションの主役',led:GREEN,a:a1});
  K.link([[195,500],[385,500]],TEAL,{k:seg(u,.6,1.4),a:a1});
  const idle=1-seg(u,12,12.4);
  pipe([[515,500],[945,500]],seg(u,10,11.4),SM.upf,{a:1,flow:t});
  if(u<10.2)pipe([[515,500],[945,500]],1,SM.upf,{dim:1,a:a1});
  pill('N3：解放ずみ',730,548,RED,{size:16,a:seg(u,1.8,2.4)*(1-seg(u,9.6,10))});
  // 1. UE が送る
  const sp=seg(u,3,5.6);if(sp>0&&sp<1){const P=[[130,500],[450,500],[450,236]];const q=along(P,ease(sp));circ(q[0],q[1],9,GOLD2,{glow:GOLD2,blur:22});circ(q[0],q[1],4,'#fff');pill('SERVICE REQUEST',q[0]+(sp>.5?120:0),q[1]-36,GOLD,{size:16,a:Math.min(1,sp*6)})}
  if(u>5.6){K.rings(450,200,t,GOLD,{n:2,max:50,a:.7*(1-seg(u,6.6,7.4)),clip:[345,165,210,70]})}
  // 2. N2
  K.link([[450,236],[450,448]],BLUE,{k:seg(u,5.8,6.8),a:seg(u,5.8,6.1)});pill('N2',490,340,BLUE,{size:16,a:seg(u,6.6,7.2)});
  // 3. N11
  K.link([[555,200],[725,200]],GOLD,{k:seg(u,7,8.2),arrow:1,a:seg(u,7,7.3)});pill('N11',640,168,GOLD,{size:16,a:seg(u,8,8.6)});
  // 4. N4
  const P4=[[830,236],[830,300],[1010,300],[1010,448]];K.link(P4,SM.upf,{k:seg(u,8.6,9.8),arrow:1,a:seg(u,8.6,8.9)});pill('N4',920,268,SM.upf,{size:16,a:seg(u,9.4,10)});
  // 5. N3
  pill('N3：張り直し',730,548,GREEN,{size:16,a:seg(u,11,11.6)});
  if(u>11.4)K.burst(730,500,seg(u,11.4,12.2),GREEN,{r:70,n:14});
  if(u<12.2)sm_st('CM-IDLE／RRC_IDLE',BLUE,seg(u,.8,1.4)*(1-seg(u,11.8,12.2)));
  if(u>=12)sm_st('CM-CONNECTED／RRC_CONNECTED',GREEN,seg(u,12,12.6));
  // Service type
  txt('Service type',150,640,18,DIM,{al:'left',w:700,a:seg(u,13,13.6)});
  const sv=['signalling','data','mobile terminated services','emergency services'],cl=[TEAL,GOLD,BLUE,RED];let px=330;
  sv.forEach((s,i)=>{const w=tw(s,17,700)+26;pill(s,px+w/2,640,cl[i],{size:17,a:seg(u,13.2+i*.4,13.8+i*.4)});px+=w+14});
  sm_note(seg(u,1,1.6))},'cool');
cap(.5,5.6,'朝、エンジンをかけると、クルマはデータを送りたくなる。');cap(6,11,'N2とN3を張り直すため、N11とN4のやりとりが起きます。');cap(11.4,15.6,'つながりました。状態は、接続中に変わります。');ev(3,'up');ev(5.8,'tick');ev(7.4,'whoosh');ev(8.8,'whoosh');ev(11.4,'ok');ev(12.2,'big');

// ============================================================ 6. 走る：ハンドオーバー（Xn と N2）
const sm_x=K.seq({x0:60,x1:580,y0:136,y1:640,actors:[{id:'a',label:['元の','gNB'],col:SM.gnb,icon:'cell'},{id:'b',label:['先の','gNB'],col:TEAL,icon:'cell'},{id:'c',label:'AMF',col:SM.amf,icon:'operator'}],
 msgs:[{t:1.2,from:'a',to:'b',label:'HANDOVER REQUEST',note:'準備：XnAP で直接'},{t:3,from:'a',to:'b',label:'下りを転送',dash:true,note:'Xn-U'},
  {t:4.8,from:'b',to:'c',label:'経路の切替えを頼む',note:'PATH SWITCH REQUEST'},{t:6.6,from:'c',to:'b',label:'切替えを承認',dash:true,note:'NH／NCC を運ぶ'}]});
const sm_n=K.seq({x0:680,x1:1230,y0:136,y1:640,actors:[{id:'a',label:['元の','gNB'],col:SM.gnb,icon:'cell'},{id:'m',label:'AMF',col:SM.amf,icon:'operator'},{id:'s',label:'SMF',col:SM.smf,icon:'gear'},{id:'b',label:['先の','gNB'],col:TEAL,icon:'cell'}],
 msgs:[{t:10.4,from:'a',to:'m',label:'HANDOVER REQUIRED',note:'準備を頼む（NGAP）'},{t:12,from:'m',to:'s',label:'問い合わせ',note:'UPF の要否など'},
  {t:13.6,from:'m',to:'b',label:'Handover Request',note:'NH／NCC を運ぶ'},{t:15.2,from:'b',to:'m',label:'HANDOVER NOTIFY',dash:true,note:'終了時'}]});
scene(18,'走る：ハンドオーバーは 2 通り',TAG,(u,d,t)=>{K.bg('night',t,{dim:.35});
  sm_st('RRC_CONNECTED（走行中）',GREEN,seg(u,.3,.9));
  const xa=seg(u,.6,1.2),na=seg(u,9.6,10.2);
  txt('Xn ハンドオーバー',320,106,24,TEAL,{w:900,a:xa});txt('N2 ハンドオーバー',955,106,24,GOLD,{w:900,a:na});
  sm_x.draw(u,xa*(1-.35*na),{});sm_n.draw(u,na,{});
  pill('AMF も UPF も変わらないのが典型',320,672,TEAL,{size:17,a:seg(u,7.6,8.2)});
  pill('Xn がなくても、この道なら移れる',955,672,GOLD,{size:17,a:seg(u,16,16.6)})},'road');
cap(.5,5.8,'走ると、基地局が測定報告を見て、移るかを決めます。');cap(6.2,11.4,'Xnは基地局どうしで進め、最後にコアへ切替えを頼みます。');cap(11.8,17.6,'N2は、準備の段階から、AMFが間に入ります。');ev(1.2,'up');ev(3,'whoosh');ev(4.8,'up');ev(6.6,'ok');ev(10.4,'up');ev(12,'tick');ev(13.6,'whoosh');ev(15.2,'ok');

// ============================================================ 7. 登録エリア（RM）
const sm_m7=sm_map(150,200,60,7,4);
scene(14,'登録エリアの中は、黙って走る',TAG,(u,d,t)=>{K.bg('night',t,{dim:.2});
  const z=ease(seg(u,5.6,6.6))-ease(seg(u,8.6,9.6));
  const carP=along([[250,290],[800,290]],ease(seg(u,2,8)));
  K.camTo(z,[640,360,1],[760,280,1.3],()=>{
    sm_base(sm_m7,seg(u,.2,.8));
    sm_area(sm_m7,(i,j)=>i<=4,GREEN,seg(u,.8,1.6),.14);
    K.node(1090,200,230,70,'AMF',{icon:'operator',col:SM.amf,sub:'登録エリアを与える',led:GREEN,a:seg(u,.4,1)});
    K.tcu(carP[0],carP[1],{s:.5});
    // 登録エリアの外へ
    const mp=seg(u,6.7,8.2);if(mp>0&&mp<1){const q=along([[669,290],[1090,236]],ease(mp));circ(q[0],q[1],9,GOLD2,{glow:GOLD2,blur:22});circ(q[0],q[1],4,'#fff')}
    // 周期更新
    K.clock(1090,430,{s:.9,label:'T3512',sub:'周期タイマー',h:(u-9)*1.2,a:seg(u,9,9.6)});
    const pp=seg(u,10.6,12);if(pp>0&&pp<1){const q=along([[820,300],[1090,236]],ease(pp));circ(q[0],q[1],9,GOLD2,{glow:GOLD2,blur:22});circ(q[0],q[1],4,'#fff')}
    if(u>11.8)K.burst(1090,200,seg(u,11.8,12.6),GOLD,{r:60})});
  pill('登録エリア ＝ TAI のリスト',380,120,GREEN,{size:19,a:seg(u,1,1.6)});
  pill('Registration Accept で、AMF から受け取る',380,160,GREEN,{size:16,a:seg(u,1.4,2)*(1-seg(u,2.6,3))});
  pill('エリアの中では、位置を知らせなくてよい',380,160,GREEN,{size:16,a:seg(u,3.2,3.8)*(1-seg(u,5.4,5.8))});
  const m1=seg(u,6.9,7.5)*(1-seg(u,9.2,9.8));pill('Mobility Registration Update',700,120,GOLD,{size:17,a:m1});pill('エリアの外へ出たとき',700,160,GOLD,{size:15,a:m1});
  const m2=seg(u,10.2,10.8);pill('Periodic Registration Update',700,120,GOLD,{size:17,a:m2});pill('タイマーが切れたとき。圏内だと知らせる',700,160,GOLD,{size:15,a:m2});
  pill('更新が来ないと、AMF は暗黙に登録を解除',1010,600,RED,{size:16,a:seg(u,12.4,13)});
  sm_note(seg(u,1,1.6))},'cool');
cap(.5,5,'登録が済むと、AMFから「登録エリア」をもらいます。');cap(5.4,9.4,'エリアの外へ出たら、登録の更新を行います。');cap(9.8,13.8,'止まっていても、タイマーが切れたら更新します。');ev(.8,'ok');ev(7,'up');ev(10.8,'up');ev(11.8,'ok');

// ============================================================ 8. 信号待ち：RRC_INACTIVE に入る
scene(14,'信号待ち：無線だけ、一時停止',TAG,(u,d,t)=>{K.bg('room',t,{dim:.3});
  const a1=seg(u,.2,.8),ST=u>5.4;
  K.tcu(170,470,{s:.95,label:'UE',sub:'クルマ',a:a1});K.cell(560,470,{s:.95,label:'gNB',sub:'基地局',a:a1});K.router(980,470,{s:.95,label:'UPF',sub:'データを運ぶ',a:a1,t});
  K.node(560,200,210,70,'AMF',{icon:'operator',col:SM.amf,sub:'登録の主役',led:GREEN,a:a1});
  K.link([[560,236],[560,418]],BLUE,{k:seg(u,.6,1.4),a:a1,dots:3,t});pill('N2',600,330,BLUE,{size:16,a:a1});
  pipe([[620,470],[920,470]],seg(u,.6,1.6),SM.upf,{flow:t});pill('N3',770,430,SM.upf,{size:16,a:a1});
  // 無線
  if(!ST)K.link([[235,470],[500,470]],TEAL,{k:seg(u,.6,1.4),a:a1,dots:3,t});else{K.link([[235,470],[500,470]],DIM,{dim:1});pill('無線だけ一時停止',368,418,GOLD,{size:16,a:seg(u,5.6,6.2)})}
  const rp=seg(u,3,5.4);if(rp>0&&rp<1){const q=along([[500,470],[235,470]],ease(rp));circ(q[0],q[1],9,GOLD2,{glow:GOLD2,blur:22});circ(q[0],q[1],4,'#fff');pill('RRCRelease＋suspendConfig',q[0]+40,q[1]-36,GOLD,{size:16,a:Math.min(1,rp*6)})}
  // コンテキスト
  const cx=seg(u,6,6.8);K.doc(790,300,{s:.7,lines:3,col:GOLD,a:cx});pill('UE のコンテキスト',790,372,GOLD,{size:16,a:cx});line(760,330,615,430,GOLD,2,{dash:[5,6],a:cx});
  // suspendConfig の中身
  txt('suspendConfig の中身',1090,130,18,GOLD,{w:700,a:seg(u,8.6,9.2)});
  ['I-RNTI','RAN ページングのサイクル','RNA の設定'].forEach((s,i)=>pill(s,1090,180+i*50,GOLD,{size:17,a:seg(u,9+i*.5,9.6+i*.5)}));
  pill('AMF からは、CM-CONNECTED のまま',560,128,GREEN,{size:17,a:seg(u,10.6,11.2)});
  pill('N2 も N3 も、張ったまま',640,620,GREEN,{size:19,a:seg(u,12,12.6)});
  if(!ST)sm_st('CM-CONNECTED／RRC_CONNECTED',GREEN,seg(u,.4,1));else sm_st('CM-CONNECTED／RRC_INACTIVE',GOLD,seg(u,5.4,6));
  const sp=seg(u,6.2,6.8)*(1-seg(u,8.2,8.8));if(sp>0){K.spot(700,380,190,.7*sp);K.doc(790,300,{s:.7,lines:3,col:GOLD});pill('UE のコンテキスト',790,372,GOLD,{size:16});K.cell(560,470,{s:.95,label:'gNB',sub:'基地局'});pill('gNB が残す',560,372,GOLD,{size:16,a:sp})}
  sm_note(seg(u,1,1.6))},'cool');
cap(.5,5,'信号待ち。少量のデータだけなら、無線だけを止めます。');cap(5.4,10,'gNBはコンテキストを残し、N2もN3も張ったままです。');cap(10.4,13.8,'AMFからは、接続中のままに見えます。');ev(3,'whoosh');ev(5.4,'drop');ev(6.2,'ping');ev(10.6,'ok');

// ============================================================ 9. 再開
const sm_sq=K.seq({x0:50,x1:800,y0:92,y1:680,rowH:130,actors:[{id:'u',label:'UE',sub:'クルマ',col:SM.ue,icon:'tcu'},{id:'l',label:['最後の','gNB'],col:SM.gnb,icon:'cell'},{id:'n',label:['新しい','gNB'],col:TEAL,icon:'cell'},{id:'a',label:'AMF',col:SM.amf,icon:'operator'}],
 msgs:[{t:1,from:'u',to:'n',label:'RRCResumeRequest',note:'再開を求める'},{t:3,from:'n',to:'u',label:'RRCResume',dash:true,note:'gNB が応じる'},
  {t:5.2,from:'n',to:'l',label:'コンテキストを取り出す',note:'Xn で（別の gNB に戻ったとき）'},{t:7.4,from:'n',to:'a',label:'Path Switch Request',note:'経路の切替えを求める'}]});
scene(14,'走り出す：無線を再開する',TAG,(u,d,t)=>{K.bg('paper',t);
  sm_st('RRC_INACTIVE → RRC_CONNECTED',GOLD,seg(u,.3,.9));
  sm_sq.draw(u,1,{});
  const A=seg(u,8.8,9.4),B=seg(u,9.6,10.2);
  rr(860,150,380,130,14,{fill:'rgba(8,16,30,.94)',stroke:GREEN,lw:2.5,a:A,glow:GREEN,blur:10});txt('RRC_INACTIVE から戻る',1050,182,19,GREEN,{w:900,a:A});txt('AMF・SMF・UPF とのやりとりは',1050,222,17,INK,{a:A});txt('ほとんど発生しない',1050,250,17,INK,{a:A});
  rr(860,310,380,130,14,{fill:'rgba(8,16,30,.94)',stroke:GOLD,lw:2.5,a:B,glow:GOLD,blur:10});txt('RRC_IDLE から戻る',1050,342,19,GOLD,{w:900,a:B});txt('N2・N3 の再構築のため',1050,382,17,INK,{a:B});txt('N11 と N4 のやりとりが発生',1050,410,17,INK,{a:B});
  pill('小さなデータを頻繁に送る端末で、差が効く',1050,520,TEAL,{size:16,a:seg(u,11.4,12)})},'cool');
cap(.5,4.6,'ふたたび走り出すと、UEが再開を求めます。');cap(5,9.4,'別の基地局なら、前の基地局から情報を取りよせます。');cap(9.8,13.6,'コアには、経路の切替えだけを頼みます。');ev(1,'up');ev(3,'dn');ev(5.2,'whoosh');ev(7.4,'up');ev(9,'ok');

// ============================================================ 10. 夜：着信と呼び出し（CM-IDLE）
const sm_pg=K.seq({x0:60,x1:1130,y0:100,y1:660,rowH:150,actors:[{id:'p',label:'UPF',col:SM.upf,icon:'router'},{id:'a',label:'AMF',col:SM.amf,icon:'operator'},{id:'g',label:'gNB',col:SM.gnb,icon:'cell'},{id:'u',label:'UE',sub:'駐車中のクルマ',col:SM.ue,icon:'tcu'}],
 msgs:[{t:1.4,from:'p',to:'p',label:'下りを保留・通知',note:'UE は CM-IDLE'},{t:3.8,from:'a',to:'g',label:'Paging',note:'NGAP で呼ぶ'},{t:6.4,from:'u',to:'a',label:'SERVICE REQUEST',note:'ページングへの応答'}]});
scene(15,'夜の着信：眠るクルマを呼ぶ',TAG,(u,d,t)=>{K.bg('night',t,{dim:.15});
  if(u<10.2)sm_st('CM-IDLE／RRC_IDLE',BLUE,seg(u,.3,.9)*(1-seg(u,9.8,10.2)));else sm_st('CM-CONNECTED',GREEN,seg(u,10.2,10.8));
  sm_pg.draw(u,1,{});
  const ux=sm_pg.ax('u');
  txt('zzz',ux+96,215,30,DIM,{w:900,a:(1-seg(u,5.4,6))*(.5+.5*Math.sin(t*3))});
  const br=seg(u,5,5.6)*(1-seg(u,8.6,9.2));K.bell(ux+100,330,{s:.7,t,ring:br,a:seg(u,5,5.6)});
  if(u>7.2)K.burst(sm_pg.ax('a'),sm_pg.my(2),seg(u,7.2,8),GREEN,{r:60});
  pill('眠っている間、位置は登録エリアの単位でしか分からない',640,640,BLUE,{size:17,a:seg(u,10.6,11.2)});
  sm_note(seg(u,1,1.6))},'deep');
cap(.5,5,'夜、駐車。クルマは眠り、下りのデータだけが届きます。');cap(5.4,9.6,'AMFが、ページングで起こしにいきます。');cap(10,14.6,'UEが応えて、ふたたび接続中に戻ります。');ev(1.4,'tick');ev(3.8,'alarm');ev(6.4,'up');ev(7.6,'ok');

// ============================================================ 11. 落とし穴：2 つのページングと RNA
const sm_m11=sm_map(110,270,52,6,4);
scene(16,'落とし穴：呼ぶのは、状態しだい',TAG,(u,d,t)=>{K.bg('grid',t);
  const m=sm_m11,inRNA=(i,j)=>(i===2||i===3)&&(j===1||j===2),c3=sm_xy(m,3,1),g2=sm_xy(m,2,2),c0=sm_xy(m,0,3),c4=sm_xy(m,4,1);
  sm_base(m,seg(u,.2,.8));
  const pA=seg(u,1,5.2),pB=seg(u,5.8,10),pC=seg(u,10.4,15);
  const regA=Math.max(pA,0)*(1-seg(u,5.4,5.8));
  sm_area(m,(i,j)=>true,BLUE,seg(u,.8,1.4),.1+.14*regA*(.5+.5*Math.sin(t*6)));
  sm_area(m,inRNA,TEAL,seg(u,5.6,6.4),.16+.2*(pB>0&&pC<=0?(.5+.5*Math.sin(t*6)):0));
  txt('登録エリア',110,200,17,BLUE,{al:'left',w:700,a:seg(u,1,1.6)});
  txt('RNA',c3[0]+2,m.y0-m.r*.2-16+m.r*1.5-6,17,TEAL,{w:900,a:seg(u,6,6.6)*0});
  pill('RNA',sm_xy(m,3,0)[0]+10,sm_xy(m,3,0)[1],TEAL,{size:16,a:seg(u,6,6.6)});
  // AMF（呼ぶ側）
  K.node(380,135,200,66,'AMF',{icon:'operator',col:SM.amf,led:GREEN,a:seg(u,.4,1)});
  // フェーズ A：CM-IDLE
  const pk=seg(u,2,4);if(pk>0&&pk<1){const q=along([[380,168],[c0[0],c0[1]-40]],ease(pk));circ(q[0],q[1],9,GOLD2,{glow:GOLD2,blur:22});circ(q[0],q[1],4,'#fff')}
  if(pk>0)pill('Paging（NGAP）',500,200,GOLD,{size:16,a:seg(u,2,2.6)*(1-seg(u,5.2,5.6))});
  // 車
  const carA=seg(u,.4,1)*(1-seg(u,5.4,5.8));K.tcu(c0[0],c0[1],{s:.5,a:carA});if(carA>0&&u<5.4)txt('zzz',c0[0]+34,c0[1]-34,22,DIM,{w:900,a:carA*(.5+.5*Math.sin(t*3))});
  // フェーズ B：RRC_INACTIVE
  K.cell(g2[0],g2[1],{s:.5,a:seg(u,5.8,6.4)*(1-seg(u,13.4,13.8))});
  const cm=ease(seg(u,10.6,12.4)),cp=[c3[0]+(c4[0]-c3[0])*cm,c3[1]+(c4[1]-c3[1])*cm];
  K.tcu(cp[0],cp[1],{s:.5,a:seg(u,5.8,6.4)});
  if(pB>0&&pC<=0){for(let r=0;r<2;r++){const p=((t*.7)+r*.5)%1;circ(g2[0],g2[1],14+p*88,TEAL,{stroke:1,lw:2.5,a:(1-p)*.7*seg(u,7,7.6)})}}
  pill('RAN ページング',g2[0]+10,g2[1]+78,TEAL,{size:16,a:seg(u,7,7.6)*(1-seg(u,10,10.4)*1)});
  // フェーズ C：RNA の外へ
  const upd=seg(u,12.4,14);if(upd>0&&upd<1){const q=along([[cp[0],cp[1]],[g2[0],g2[1]]],ease(upd));circ(q[0],q[1],9,GOLD2,{glow:GOLD2,blur:22});circ(q[0],q[1],4,'#fff')}
  // 右の札
  const cards=[[BLUE,'CM-IDLE の UE','AMF が、NGAP の Paging で呼ぶ',seg(u,1.4,2)*(1-.45*seg(u,5.8,6.4))],[TEAL,'RRC_INACTIVE の UE','最後の gNB が、RAN ページングで呼ぶ',seg(u,6.4,7)*(1-.45*seg(u,10.4,11))],[GOLD,'RNA の外へ出たら','RNA の更新（RAN の中の手続き）',seg(u,12.4,13)]];
  cards.forEach((c,i)=>{const cy=190+i*130;rr(700,cy-52,540,104,14,{fill:'rgba(8,16,30,.94)',stroke:c[0],lw:2.5,a:c[3],glow:c[0],blur:10});txt(c[1],720,cy-16,22,c[0],{al:'left',w:900,a:c[3]});txt(c[2],720,cy+20,19,INK,{al:'left',a:c[3]})});
  pill('AMF への登録更新とは、別の手続き',970,590,GOLD,{size:17,a:seg(u,13.4,14)});
  pill('トレースに Paging が見えないときは、どちらの状態の UE かを確かめる',640,660,RED,{size:17,a:seg(u,14.2,14.8)})},'tense');
cap(.5,5.6,'眠っている端末は、AMFがNGAPのPagingで呼びます。');cap(6,10.6,'無線だけ止めた端末は、最後のgNBが呼びます。');cap(11,15.6,'RNAの外へ出たら、RNAの更新。登録の更新とは別です。');ev(2,'alarm');ev(7,'alarm');ev(12.6,'up');ev(14.2,'tick');

// ============================================================ 12. 落とし穴：成功 ≠ データが流れる
scene(15,'落とし穴：Service Request の成功と、データ',TAG,(u,d,t)=>{K.bg('grid',t);
  const cur=seg(u,4.8,5.3)+seg(u,9.2,9.7)+seg(u,10.2,10.7)+seg(u,13.6,14.1);
  K.steps(640,140,1120,[{label:'Service Request',sub:'成功'},{label:['Initial Context','Setup Response'],sub:'N2 の応答'},{label:['SMF が AN の','宛先を受け取る'],sub:'下りの宛先'},{label:'下りが流れる',sub:'ここから'}],cur,{t});
  const X={ue:150,gnb:480,upf:860,dn:1120},Y=450,a1=seg(u,.4,1);
  K.tcu(X.ue,Y,{s:.9,label:'UE',sub:'クルマ',a:a1});K.cell(X.gnb,Y,{s:.9,label:'gNB',sub:'基地局',a:a1});K.router(X.upf,Y,{s:.9,label:'UPF',a:a1,t});K.cloud(X.dn,Y,{s:.9,label:'外部網',a:a1});
  K.link([[X.ue+60,Y],[X.gnb-60,Y]],TEAL,{k:a1,a:a1});K.link([[X.upf+62,Y],[X.dn-70,Y]],SM.upf,{k:a1,a:a1});
  const ok=seg(u,10,10.8);
  pipe([[X.gnb+62,Y],[X.upf-62,Y]],1,SM.upf,{dim:ok<.5,flow:ok>.5?t:0,a:a1});
  if(ok<=0){K.cross(670,Y,36,RED,seg(u,4,4.6));pill('まだ、下りが流れない',670,Y+56,RED,{size:17,a:seg(u,4.2,4.8)})}
  if(ok>0){K.flowDots([[X.dn,Y+30],[X.upf,Y+30],[X.gnb,Y+30],[X.ue,Y+30]],t,TEAL,{n:6,speed:.22,a:ok});K.burst(670,Y,seg(u,10,10.8),GREEN,{r:60})}
  pill('受け入れられなかった PDU セッションの一覧が、入りうる',640,270,GOLD,{size:18,a:seg(u,5.6,6.2)*(1-seg(u,9.2,9.6))});
  pill('SMF が宛先を受け取ってから、下りが流れ始める',640,270,GREEN,{size:18,a:seg(u,10.4,11)})},'tense');
cap(.5,5,'「成功」と出ても、まだデータは流れません。');cap(5.4,9.8,'拒否されたPDUセッションが、応答に入りえます。');cap(10.2,14.2,'SMFが宛先を受けとって、下りが流れます。');ev(1,'tick');ev(4.2,'no');ev(5.6,'buzz');ev(10,'ok');

// ============================================================ 13. まとめ
scene(12,'',TAG,(u,d,t)=>{K.bg('grid',t,{dim:.2});K.recap(u,['状態は 3 つの物差し：RM・CM・RRC','RRC_INACTIVE は、無線だけを一時停止','呼ぶのは、IDLE なら AMF、INACTIVE なら gNB','動くときは、Xn か N2 でハンドオーバー'],{col:GREEN,t0:.6,step:1.5})},'bright');
cap(.5,5.8,'1日を通して、状態は、行ったり来たりします。');cap(6.2,11.6,'どの状態かで、呼び方も、戻り方も変わります。');ev(.8,'tick');ev(2.3,'tick');ev(3.8,'tick');ev(5.3,'ok');

// ============================================================ 14. しめ
scene(14,'',TAG,(u,d,t)=>endcard(u,t,'状態を知れば、呼び方が分かる。','状態とモビリティ：登録・接続の状態と、動く端末'),'bright');
cap(.8,7,'状態を知れば、呼び方も、戻り方も見えてきます。');ev(2,'big');
