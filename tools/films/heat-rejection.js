// 熱の捨て方と効率の指標 — 冷熱源・水・PUE（サーバーの講義 第17章）
// 筋：サーバーが出した熱が、建物の外へ出ていく 1 本の道を追う（機器 → 室内の空気 → 冷水 → 冷熱源 → 冷却塔と外気）。
//     そのうえで、外気の温度で働く道が切りかわること、水の蒸発で熱を捨てること、PUE（式・つまみ・測定点・読み方）、ほかの指標。
// 数字は本文にあるものだけ：10 kW のラック（説明用）、演習の 1 年分の電力量（架空）、調査値 1.52 と 1.36、最大 10,000 戸（公開例）。
// 本文にない数値（温度・水の量・効率）は出さない。外気の温度の絵は「イメージ」と断る。
const TAG=['HEAT REJECTION',BLUE];
// ---- 前提（本文の演習。架空の施設の 1 年分）：画面の数字は、すべてここから計算する ----
const HR_IT=10000, HR_COOL=2500, HR_LOSS=800, HR_OTH=200;   // MWh（IT 機器の電源の入口で測った値、冷却、電力変換と配電の損失、その他）
const HR_LOSS_UPS=300;                                       // 損失のうち、UPS の出力から機器の入口までの分
const HR_TOTAL=HR_IT+HR_COOL+HR_LOSS+HR_OTH;                 // 13,500
const HR_PUE=HR_TOTAL/HR_IT;                                 // 1.35
const HR_IT_UPS=HR_IT+HR_LOSS_UPS;                           // UPS の出力で測ると 10,300
const HR_PUE_UPS=HR_TOTAL/HR_IT_UPS;                         // 約 1.31
const HR_RACK_KW=10;                                         // 本文の例：10 kW のラックは、約 10 kW の熱を出す（説明用）
const HR_SURVEY=[1.52,1.36];                                 // ある調査の、業界全体の年平均 PUE と、容量で重みを付けた値
const HR_HOMES=10000;                                        // 公開されている排熱利用の例：最大 10,000 戸
const HR_B={it:2000,oth:1000};                               // 比べるための、もう 1 つの架空の施設 B（説明用）
const HR_COL={it:TEAL,cool:BLUE,loss:GOLD,oth:'#8FA0BD'};
const HR_HOT='#F2704A', HR_IT_SIDE='#B79CF2';
const HR_SC=440/HR_TOTAL, HR_YB=630;                       // 積み上げの縮尺（2 つの場面でそろえる）
const hr_n=v=>Math.round(v).toString().replace(/\B(?=(\d{3})+(?!\d))/g,',');
const hr_pue=(c,it)=>(it+c+HR_LOSS+HR_OTH)/it;

// ---- 小さな部品 ----
function hr_note(s,a){txt(s,1240,702,14,DIM,{al:'right',a})}
function hr_head(s,a,col){txt(s,640,56,26,col||GOLD2,{w:800,a})}
// 乾式冷却器（水を蒸発させない。空気を管の外に当てる）。中心で置く
function hr_dry(px,py,s,o){o=o||{};const a=o.a??1,on=o.on??1,t=o.t,c=on>=1?BLUE:'#66728a',lw=2.6/Math.sqrt(s);
  x.save();x.globalAlpha*=a*(.5+.5*on);x.translate(px,py);x.scale(s,s);
  rr(-50,-4,100,42,4,{fill:'rgba(8,16,30,.94)',stroke:c,lw});
  for(let i=0;i<13;i++)line(-44+i*7.3,2,-44+i*7.3,32,c,lw*.55,{a:.55});
  rr(-50,-4,100,42,4,{stroke:c,lw});
  x.beginPath();x.ellipse(0,-12,32,9,0,0,7);x.fillStyle='rgba(8,16,30,1)';x.fill();x.lineWidth=lw;x.strokeStyle=c;x.stroke();
  const ang=on>.5&&t!==undefined?t*5:.4;for(let i=0;i<4;i++){const q=ang+i*Math.PI/2;line(0,-12,Math.cos(q)*27,-12+Math.sin(q)*7.5,c,lw*1.2)}
  if(on>.5)for(let j=0;j<3;j++)for(let i=0;i<3;i++){const p=t===undefined?.5:(t*.5+i/3+j*.11)%1,yy=-24-p*30,xx=-18+j*18;line(xx-4,yy+3,xx,yy-2,BLUE,lw,{a:(1-p)*.9});line(xx,yy-2,xx+4,yy+3,BLUE,lw,{a:(1-p)*.9})}
  rr(-56,10,8,6,1.5,{fill:RED});rr(48,10,8,6,1.5,{fill:BLUE});
  x.restore();
  if(o.label){const y=py+(o.ly??58)*s;K.fit(o.label,px,y,Math.max(120,170*s),17,INK,{w:700,a});if(o.sub)K.fit(o.sub,px,y+22,Math.max(120,170*s),14,DIM,{a})}}
// 熱の粒（左から右へ運ばれる）。pts の上を n 個
function hr_dots(pts,t,n,a,sp,r){sp=sp||.09;r=r||6;for(let i=0;i<n;i++){const p=(t*sp+i/n)%1,q=along(pts,p),f=Math.min(1,p*14,(1-p)*14);circ(q[0],q[1],r,HR_HOT,{a:a*f,glow:HR_HOT,blur:14});circ(q[0],q[1],r*.45,'#FFE2CF',{a:a*f})}}
// 区間の枠と札
function hr_seg(px,py,w,h,label,col,a,n){rr(px,py,w,h,16,{stroke:col,lw:3,a,glow:col,blur:14,fill:rgba(col,.06)});K.badge(String(n),px+22,py-4,col,{r:16,fill:1,a});pill(label,px+w/2+10,py-4,col,{size:16,a})}
function rgba(c,a){if(c[0]==='#'){const n=parseInt(c.slice(1),16);return `rgba(${n>>16&255},${n>>8&255},${n&255},${a})`}return c}
// 縦の積み上げ（面積は電力量に比例）。yb は下端
function hr_stack(px,yb,bw,sc,segs,o){o=o||{};const a=o.a??1,k=o.k??1;let acc=0;const labs=[];
  const tot=segs.reduce((s,q)=>s+q.v,0);rr(px-1,yb-tot*sc-1,bw+2,tot*sc+2,4,{stroke:rgba(DIM,.6),lw:2,a});
  segs.forEach((q,i)=>{const hh=q.v*sc*clamp(k*segs.length-i),y1=yb-acc*sc;acc+=q.v;
    if(hh>.5){rr(px,y1-hh,bw,hh,2,{fill:rgba(q.col,.32),stroke:q.col,lw:2.4,glow:q.col,blur:8,a})}
    labs.push({y:yb-(acc-q.v/2)*sc,q,g:clamp(k*segs.length-i)})});
  let ly=1e9;labs.sort((p,q)=>q.y-p.y);
  for(const L of labs){if(L.g<.5)continue;const yy=Math.min(L.y,ly-24);ly=yy;line(px+bw+2,L.y,px+bw+18,yy,rgba(L.q.col,.7),1.6,{a:a*L.g});
    K.fit(L.q.name+'  '+(L.q.val||hr_n(L.q.v)),px+bw+26,yy,o.lw||300,17,INK,{al:'left',w:700,a:a*L.g,min:14})}
  return yb-tot*sc}

// ---- 1 本の道（機器 → 室内の空気 → 冷水 → 冷熱源 → 冷却塔と外気）の座標 ----
const HR_P={rack:[115,335],crah:[310,335],chil:[620,345],tow:[985,470],cloud:[985,180]};
const HR_AIRH=[[115,282],[115,195],[310,195],[310,292]];                         // 熱い空気（機器 → 空調機）
const HR_AIRC=[[310,396],[310,446],[115,446],[115,392]];                         // 冷やした空気（空調機 → 機器）
const HR_CWH=[[342,312],[470,312],[470,358],[537,358]];                          // 冷水の戻り（熱い側）→ 冷凍機
const HR_CWC=[[537,388],[440,388],[440,352],[342,352]];                          // 冷やした水 → 空調機
const HR_CNH=[[713,394],[745,394],[745,495],[919,495]];                          // 冷凍機の熱を受けた水 → 冷却塔
const HR_CNC=[[1051,495],[1100,495],[1100,300],[775,300],[775,381],[713,381]];  // 冷えた水 → 冷凍機
const HR_ROUTE=[[115,282],[115,195],[310,195],[310,296],[342,312],[470,312],[470,358],[537,358],[620,372],[713,394],[745,394],[745,495],[919,495],[985,470],[985,340],[985,225]];
// 1 本の道の全景。o.k：各装置の出方（0〜5）、o.heat：熱の粒、o.lit：いま明るくする区間（0 なし／1〜4）
function hr_hero(u,t,o){o=o||{};const k=o.k??5,A=o.a??1,ga=i=>A*seg(k,i,i+1);
  K.zone(40,150,380,340,'機械室',BLUE,{a:ga(0)*.9,fill:'rgba(95,140,255,.04)'});
  const pa=A*seg(k,.6,1.4);
  K.flowDots(HR_AIRH,t,RED,{n:5,speed:.3,r:4,a:pa});K.flowDots(HR_AIRC,t,BLUE,{n:5,speed:.3,r:4,a:pa});
  [HR_AIRH,HR_AIRC].forEach((p,i)=>path(p,1,i?BLUE:RED,2.4,{a:pa*.5}));
  K.pipeFlow(HR_CWH,t,{temp:[.7,.75],lw:8,a:A*seg(k,1.6,2.4)});K.pipeFlow(HR_CWC,t,{temp:[.12,.12],lw:8,a:A*seg(k,1.6,2.4)});
  K.pipeFlow(HR_CNH,t,{temp:[.85,.9],lw:7,a:A*seg(k,2.6,3.4)});K.pipeFlow(HR_CNC,t,{temp:[.15,.2],lw:7,a:A*seg(k,2.6,3.4)});
  K.rack(HR_P.rack[0],HR_P.rack[1],{s:.95,t,a:ga(0),label:'サーバー',on:1});
  K.crah(HR_P.crah[0],HR_P.crah[1],{s:1.05,t,a:ga(1),label:'空調機',ly:80});
  K.chiller(HR_P.chil[0],HR_P.chil[1],{s:1.6,t,a:ga(2),label:'チラー',sub:'冷水をつくる',ly:48});
  K.ctower(HR_P.tow[0],HR_P.tow[1],{s:1.5,t,a:ga(3),label:'冷却塔',sub:'水を一部蒸発させる',ly:56});
  K.cloud(HR_P.cloud[0],HR_P.cloud[1],{s:1,a:ga(4),label:'外気',col:BLUE});
  if(o.heat)hr_dots(HR_ROUTE,t,o.heatN||9,A*o.heat)}

// ============================================================ 1. 題
scene(6,'',TAG,(u,d,t)=>{K.bg('room',t,{dim:.35});
  const k=seg(u,1.2,4.6);
  K.crah(250,520,{s:.9,t,a:seg(u,.8,1.4),on:1});K.chiller(520,525,{s:1.3,t,a:seg(u,1.2,1.8)});K.ctower(800,520,{s:1.2,t,a:seg(u,1.6,2.2)});K.cloud(1050,500,{s:.9,a:seg(u,2,2.6),col:BLUE});
  hr_dots([[250,470],[520,470],[800,470],[1050,430]],t,6,seg(u,2.4,3.4),.12,5);
  title('熱の捨て方と効率の指標','冷熱源・水・PUE',seg(u,.4,1.4),{y:250,size:62,k:'計算サーバー',kc:BLUE})},'cool');
cap(.6,5.8,'サーバーが出した熱は、どうやって外へ出ていくのでしょう。');ev(.5,'ping');ev(3,'whoosh');

// ============================================================ 2. つかみ
scene(10,'入った電気は、どこへ行くのか',TAG,(u,d,t)=>{K.bg('grid',t);
  K.qa(u,['サーバーに入った電気は、','最後に、どこへ行くのか？'],{col:BLUE,sub:'答えは、熱。その熱を、建物の外へ捨てる話です'});
  const its=['熱を運ぶ','熱を捨てる','効率を測る'];
  const ws=its.map(s=>tw(s,19,700)+26),gap=18,tot=ws.reduce((p,q)=>p+q,0)+gap*2;let px=640-tot/2;
  its.forEach((s,i)=>{pill(s,px+ws[i]/2,590,[BLUE,TEAL,GOLD][i],{size:19,a:seg(u,5.4+i*1.1,6+i*1.1)});px+=ws[i]+gap})},'cool');
cap(.5,5,'サーバーに入った電気は、最後にどこへ行くでしょう。');
cap(5.4,9.6,'熱になります。運んで、捨てて、効率を測ります。');ev(1.5,'tick');ev(5.6,'tick');ev(6.7,'tick');ev(7.8,'tick');

// ============================================================ 3. 熱は消えない
scene(12,'電力は、ほぼ全部が熱になる',TAG,(u,d,t)=>{K.bg('room',t,{dim:.4});
  hr_head('熱は消えない。運んで、捨てるだけ',seg(u,.3,1));
  const ra=seg(u,.6,1.4);K.rack(640,345,{s:1.7,t,a:ra,label:'ラック 1 本',ly:92});
  // 入る電力
  const ia=seg(u,1.8,2.6);
  K.link([[300,345],[570,345]],GOLD,{k:ia,arrow:1,lw:6,dots:4,t});
  pill('電力  '+HR_RACK_KW+' kW',380,300,GOLD,{size:22,a:ia});
  // 出る熱
  const oa=seg(u,4.2,5.2);
  K.link([[710,345],[980,345]],HR_HOT,{k:oa,arrow:1,lw:6,dots:4,t,});
  pill('熱  約 '+HR_RACK_KW+' kW',900,300,HR_HOT,{size:22,a:oa});
  // 信号として出る分は、ごくわずか
  const sa=seg(u,6.6,7.4);K.link([[710,420],[820,420]],TEAL,{k:sa,arrow:1,lw:2});
  txt('信号として出る分は、ごくわずか',880,420,17,TEAL,{al:'left',a:sa});
  // 棒でくらべる
  const ba=seg(u,8,8.8),bw=360,bk=seg(u,8,9.4);
  rr(300,520,bw*bk,26,6,{fill:GOLD,a:.85*ba,glow:GOLD,blur:8});rr(300,560,bw*bk,26,6,{fill:HR_HOT,a:.85*ba,glow:HR_HOT,blur:8});
  txt('入る電力',282,533,17,GOLD,{al:'right',w:700,a:ba});txt('出る熱',282,573,17,HR_HOT,{al:'right',w:700,a:ba});
  pill('ほぼ同じ',760,553,INK,{size:20,a:seg(u,9.6,10.4),tc:INK});
  hr_note('説明用の例（本文）',seg(u,1,1.6))},'cool');
cap(.4,5.6,'電力は、ほぼ全部が熱になります。10 キロワットなら、熱も約 10。');
cap(6,10,'信号になって外へ出る分は、ごくわずかです。');
cap(10.2,11.9,'だから、熱を捨てます。');ev(2.2,'tick');ev(4.6,'tick');ev(8.2,'ok');

// ============================================================ 4. 1 本の道
scene(16,'熱の 1 本の道',TAG,(u,d,t)=>{K.bg('room',t,{dim:.45});
  const kb=seg(u,.4,4.2)*5;
  hr_head('サーバーの熱が、外へ出るまで',seg(u,.3,.9));
  hr_hero(u,t,{k:kb,heat:seg(u,3.6,4.4)});
  // 区間の強調
  const T0=4.6,L=[[1,[60,230,110,200],HR_IT_SIDE,'機器の中'],[2,[56,178,330,300],HR_IT_SIDE,'機器から室内へ'],[3,[330,290,230,120],TEAL,'室内から冷熱源へ'],[4,[700,290,430,300],TEAL,'冷熱源から外へ']];
  const durs=[1.8,2.8,2.8,3.4];let st=T0;
  L.forEach((q,i)=>{const a=seg(u,st,st+.5)*(1-seg(u,st+durs[i]-.4,st+durs[i]));if(a>0){const r=q[1];
      if(q[0]===1)rr(78,252,76,170,18,{stroke:q[2],lw:3,glow:q[2],a,fill:rgba(q[2],.06)});else hr_seg(r[0],r[1],r[2],r[3],q[3],q[2],a,q[0])}
    if(q[0]===1&&a>0){K.badge('1',92,250,q[2],{r:16,fill:1,a});pill('機器の中',196,224,q[2],{size:16,a})}
    st+=durs[i]});
  const sb=seg(u,13.6,14.4);pill('受け持ちは、機器側から施設側へ',640,610,GOLD,{size:19,a:sb});
  const bu=seg(u,11.6,12.4)-seg(u,12.4,13);if(bu>0)K.burst(985,250,seg(u,11.8,12.6),GOLD,{r:60});
  pill('IT 機器側',150,118,HR_IT_SIDE,{size:16,a:seg(u,5,5.6)*(1-seg(u,10.4,11)),tc:INK});
  pill('施設側',480,118,TEAL,{size:16,a:seg(u,7.8,8.4)*(1-seg(u,10.4,11))})},'cool');
cap(.4,4.4,'熱は、4 つの区間を通って、外へ出ます。');
cap(4.6,10.4,'機器の熱は空気へ。空調機の冷水が、冷熱源へ運びます。');
cap(10.8,15.8,'冷熱源が、熱を外気や水へ渡して、道は終わります。');ev(1,'whoosh');ev(4.6,'tick');ev(7.4,'tick');ev(10.6,'tick');ev(12,'ok');

// ============================================================ 5. 冷熱源の種類
scene(14,'冷熱源：熱を建物の外へ捨てる設備',TAG,(u,d,t)=>{K.bg('grid',t);
  hr_head('熱を捨てる設備を、冷熱源と呼ぶ',seg(u,.3,.9));
  const X=[170,460,750,1040],Y=300,aa=i=>seg(u,.9+i*2.4,1.7+i*2.4);
  const names=['チラー','冷却塔','乾式冷却器','外気冷房'],subs=['圧縮機で冷水をつくる','水を蒸発させて冷やす','水を使わず、空気で冷やす','外気が低い時間に使う'];
  const cols=[BLUE,TEAL,GOLD,GREEN];
  X.forEach((px,i)=>rr(px-130,150,260,380,16,{stroke:cols[i],lw:2.4,a:aa(i)*.8,fill:rgba(cols[i],.05)}));
  K.chiller(X[0],Y,{s:1.7,t,a:aa(0)});K.ctower(X[1],Y+20,{s:1.7,t,a:aa(1)});hr_dry(X[2],Y,2,{t,a:aa(2)});
  // 外気冷房：冷凍機を止め、外気の冷たさで冷やす
  const fa=aa(3);K.chiller(X[3],Y+40,{s:1.3,on:.28,a:fa*.9});K.cloud(X[3]-20,Y-80,{s:.8,col:BLUE,a:fa});
  K.link([[X[3]-20,Y-35],[X[3]-20,Y+5]],BLUE,{k:fa,arrow:1,lw:5,dots:3,t});txt('外気',X[3]+50,Y-70,17,BLUE,{al:'left',w:700,a:fa});txt('圧縮機を減らす・止める',X[3],Y+110,16,DIM,{a:fa});
  names.forEach((n,i)=>{txt(n,X[i],190,24,cols[i],{w:800,a:aa(i)});txt(subs[i],X[i],470,17,INK,{a:aa(i)})});
  txt('チラーの熱は、冷却塔の水か外気へ',X[0],500,15,DIM,{a:aa(0)});
  pill('どれを使うかは、気候・水・冷却液の温度で決まる',640,600,GOLD,{size:19,a:seg(u,11.4,12.2)})},'cool');
cap(.4,3.4,'熱を捨てる設備を、冷熱源と呼びます。');
cap(3.8,8.6,'チラーは冷水をつくり、冷却塔は水の蒸発で冷やします。');
cap(9,13.6,'乾式冷却器は空気で冷やし、外気冷房は冷凍機を休ませます。');ev(1.3,'tick');ev(3.7,'tick');ev(6.1,'tick');ev(8.5,'tick');

// ============================================================ 6. 外気の温度で、働く道が変わる
const HR_FREE=v=>{const z=clamp((v-.15)/.7);return z*z*(3-2*z)};   // 外気が高いほど、冷凍機の受け持ちが増える（形のイメージ）
scene(16,'外気の温度で、働く道が変わる',TAG,(u,d,t)=>{K.bg('grid',t);
  const v=.08+.84*ease(seg(u,3.2,11.2)),f=HR_FREE(v),lab=v<.34?'低い':v<.67?'中くらい':'高い';
  K.slider(180,120,920,v,'外気の温度（イメージ）',{val:lab,col:v<.34?BLUE:v<.67?GOLD:RED,a:seg(u,.3,.9)});
  txt('低い',180,148,14,DIM,{al:'left'});txt('高い',1100,148,14,DIM,{al:'right'});
  // 2 つの道
  const Y1=270,Y2=500,aw=.35+.65*(1-f),bw2=.3+.7*f;
  const top=[[190,360],[250,360],[250,Y1],[1030,Y1],[1030,360],[1090,360]].map(p=>p),bot=[[190,360],[250,360],[250,Y2],[1030,Y2],[1030,360],[1090,360]];
  const mkTop=[[250,Y1],[1030,Y1]],mkBot=[[250,Y2],[1030,Y2]];
  K.pipeFlow(mkTop,t,{temp:[.6,.25],lw:14,a:aw*seg(u,.6,1.4)});K.pipeFlow(mkBot,t,{temp:[.8,.15],lw:14,a:bw2*seg(u,.6,1.4)});
  path([[190,360],[250,360],[250,Y1]],1,HR_HOT,4,{a:aw*.7});path([[190,360],[250,360],[250,Y2]],1,HR_HOT,4,{a:bw2*.7});
  path([[1030,Y1],[1030,360],[1090,360]],1,BLUE,4,{a:aw*.7});path([[1030,Y2],[1030,360],[1090,360]],1,BLUE,4,{a:bw2*.7});
  hr_dots([[190,360],[250,360],[250,Y1],[1030,Y1],[1030,360],[1090,360]],t,Math.max(1,Math.round(8*(1-f))),seg(u,.8,1.6)*(1-f*.9),.1,5);
  hr_dots([[190,360],[250,360],[250,Y2],[1030,Y2],[1030,360],[1090,360]],t,Math.max(1,Math.round(8*f)),seg(u,.8,1.6)*(.1+.9*f),.1,5);
  K.node(130,360,120,70,'機械室',{col:BLUE,sub:'熱の出どころ',a:seg(u,.4,1)});K.node(1150,360,120,70,'外',{col:GREEN,sub:'外気・水',a:seg(u,.4,1)});
  hr_dry(640,Y1,1.5,{t,on:.3+.7*(1-f),a:seg(u,.6,1.4),label:'外気の冷たさで冷やす',ly:44});
  K.chiller(640,Y2-6,{s:1.4,t,on:f>.04?.3+.7*f:.3,a:seg(u,.8,1.6),label:'チラー（圧縮機）',ly:46});
  // 冷凍機の受け持ち
  const ma=seg(u,1.2,2);rr(300,606,640,22,8,{stroke:DIM,lw:2,a:ma});rr(302,608,636*f,18,6,{fill:BLUE,a:.85*ma,glow:BLUE,blur:8});
  txt('チラーの受け持ち（イメージ）',300,590,16,INK,{al:'left',w:700,a:ma});
  if(v>.8)pill('外気が高いと、冷やせる水温に限りがある',860,Y1-52,GOLD,{size:16,a:seg(u,10.2,11)});
  if(v<.3)pill('冷凍機を減らす・止める',860,Y2-60,GREEN,{size:16,a:seg(u,2,2.8)*(1-seg(u,3.6,4.2))});
  const st=seg(u,11.6,12.4);if(st>0)K.stamp('チラーが受け持つ',860,Y2+52,RED,st,{size:24});
  hr_note('温度の数字は示さない（イメージ）',seg(u,1,1.6))},'cool');
cap(.4,5.4,'外気が低い時間は、冷凍機を減らしたり、止めたりできます。');
cap(5.8,10.4,'外気が上がるにつれて、チラーの受け持ちが増えます。');
cap(10.8,15.6,'高い時間は、チラーが受け持ちます。');ev(3.4,'tick');ev(7.2,'up');ev(11.8,'big');

// ============================================================ 7. 水：蒸発で熱を捨てる
scene(16,'水：蒸発で熱を捨てると、水が減る',TAG,(u,d,t)=>{K.bg('grid',t,{dim:.15});
  const ph1=1-seg(u,8.6,9.4),ph2=seg(u,9,9.8);
  // --- 前半：冷却塔の 1 周 ---
  if(ph1>0){x.save();x.globalAlpha*=ph1;
  const tx=450,ty=410,s=2.1,zk=seg(u,.6,2)*(1-seg(u,8,8.6));
  hr_head('冷却塔：水の一部が、蒸発する',seg(u,.3,.9));
  const pin=[[130,ty+16.5*s],[tx-44*s,ty+16.5*s]],pout=[[tx+44*s,ty+16.5*s],[760,ty+16.5*s]];
  K.pipeFlow(pin,t,{temp:[.85,.85],lw:12,a:seg(u,.5,1.2)});K.pipeFlow(pout,t,{temp:[.15,.15],lw:12,a:seg(u,.5,1.2)});
  K.ctower(tx,ty,{s,t,label:'冷却塔',ly:70,a:seg(u,.4,1)});
  txt('熱を受けた水',210,ty+16.5*s-30,16,HR_HOT,{w:700,a:seg(u,1,1.6)});txt('冷えた水',690,ty+16.5*s-30,16,BLUE,{w:700,a:seg(u,1,1.6)});
  // 蒸発：熱（潜熱）を持っていく粒
  const ea=seg(u,2.2,3);for(let i=0;i<5;i++){const p=(t*.22+i/5)%1;circ(tx-30+i*15+Math.sin(p*6+i)*6,ty-110-p*120,6+p*3,HR_HOT,{a:ea*(1-p)*.9,glow:HR_HOT,blur:12})}
  pill('蒸発するとき、熱（潜熱）を奪う',tx,ty-250,HR_HOT,{size:18,a:seg(u,3,3.8)});
  // 水槽の水位と濃さ（イメージ）
  const cyc=((u-3)/4.4)%1,lv=u<3?1:1-.5*Math.min(1,cyc*1.1)*(cyc<.8?1:1)+(cyc>.8?(cyc-.8)*2.5:0),cone=u<3?.15:.15+.7*Math.min(1,cyc/.8)*(cyc<.8?1:0);
  const gx=860,ga=seg(u,3.4,4.2);txt('水槽の水位',gx+30,170,17,INK,{w:700,a:ga});txt('溶けた成分の濃さ',gx+190,170,17,INK,{w:700,a:ga});
  rr(gx,190,60,220,8,{stroke:DIM,lw:2,a:ga});rr(gx+3,190+214*(1-clamp(lv)),54,214*clamp(lv),6,{fill:BLUE,a:.7*ga});
  rr(gx+160,190,60,220,8,{stroke:DIM,lw:2,a:ga});rr(gx+163,190+214*(1-clamp(cone)),54,214*clamp(cone),6,{fill:GOLD,a:.7*ga});
  // 補給水とブロー
  const ma=seg(u,6.2,7);pill('補給水：失った分を足す',gx+40,470,BLUE,{size:16,a:ma});pill('ブロー：一部を捨てて入れ替える',gx+200,525,GOLD,{size:16,a:seg(u,6.6,7.4)});
  K.link([[tx+60,640],[tx+60,ty+36*s+10]],BLUE,{k:ma,arrow:1,lw:5,dots:2,t,a:.9});txt('補給水',tx+76,622,16,BLUE,{al:'left',a:ma});
  txt('水質管理で、汚れ・腐食・微生物を抑える',640,690,16,DIM,{a:seg(u,7.2,8)});
  x.restore()}
  // --- 後半：水を使う塔と、使わない乾式 ---
  if(ph2>0){x.save();x.globalAlpha*=ph2;
  hr_head('水と、電力と、設備の大きさは、引き換え',seg(u,9.2,9.8));
  const cx=[340,940],a2=seg(u,9.4,10.2);
  rr(110,120,460,430,16,{stroke:TEAL,lw:2.4,fill:rgba(TEAL,.05),a:a2});rr(710,120,460,430,16,{stroke:GOLD,lw:2.4,fill:rgba(GOLD,.05),a:a2});
  K.ctower(cx[0],300,{s:1.6,t,a:a2});hr_dry(cx[1],300,2,{t,a:a2});
  txt('冷却塔',cx[0],165,24,TEAL,{w:800,a:a2});txt('乾式冷却器',cx[1],165,24,GOLD,{w:800,a:a2});
  const L=[['水を使う（補給水が要る）','水を使わない（ほとんど）'],['同じ熱を、少ない電力で捨てやすい','外気が高い時間は、冷却に限り'],['水質の管理が要る','設備が大きくなることもある']];
  L.forEach((r,i)=>{const a=seg(u,11+i*1.2,11.8+i*1.2);txt(r[0],cx[0],420+i*40,18,INK,{a});txt(r[1],cx[1],420+i*40,18,INK,{a})});
  pill('水を測る指標が、あとで出る WUE',640,610,GOLD,{size:19,a:seg(u,14.4,15.2)});
  x.restore()}
  },'cool');
cap(.4,5,'冷却塔は、水の一部を蒸発させます。蒸発するとき熱を奪います。');
cap(5.4,8.6,'減った分は補給し、濃くなった水は入れ替えます。');
cap(9.2,13.4,'水を使わない乾式は、外気が高い時間に限りが出ます。');
cap(13.8,15.8,'水と電力と設備は引き換え。');ev(2.4,'tick');ev(6.6,'drop');ev(7,'drop');ev(9.6,'whoosh');

// ============================================================ 8. PUE の式
scene(14,'PUE ＝ 全体 ÷ IT 機器',TAG,(u,d,t)=>{K.bg('paper',t);
  const yb=HR_YB,sc=HR_SC,bw=120,px=130,k=seg(u,1,6);
  hr_stack(px,yb,bw,sc,[{name:'IT 機器',v:HR_IT,col:HR_COL.it},{name:'冷却',v:HR_COOL,col:HR_COL.cool},{name:'電力変換・配電の損失',v:HR_LOSS,col:HR_COL.loss},{name:'照明などその他',v:HR_OTH,col:HR_COL.oth}],{k,lw:330,a:seg(u,.3,.9)});
  txt('1 年分の電力量（MWh）',px+bw/2,yb+28,16,DIM,{a:seg(u,.5,1)});
  // 全体の括弧と IT の括弧
  const topY=yb-HR_TOTAL*sc,itY=yb-HR_IT*sc,ba=seg(u,6.4,7.2);
  line(px-16,topY,px-16,yb,GOLD,3,{a:ba});line(px-16,topY,px-6,topY,GOLD,3,{a:ba});line(px-16,yb,px-6,yb,GOLD,3,{a:ba});
  line(px-36,itY,px-36,yb,TEAL,3,{a:ba});line(px-36,itY,px-26,itY,TEAL,3,{a:ba});line(px-36,yb,px-26,yb,TEAL,3,{a:ba});
  txt('全体',px-24,topY-16,17,GOLD,{w:700,a:ba});txt('IT',px-40,itY-16,17,TEAL,{w:700,a:ba});
  // 式
  const fa=seg(u,7.4,8.4);
  pill('PUE ＝ 全体の電力量 ÷ IT 機器の電力量',840,200,GOLD,{size:24,a:fa});
  txt('同じ期間、同じ単位',840,244,17,DIM,{a:fa});
  const ca=seg(u,9.2,10);txt(hr_n(HR_TOTAL)+' ÷ '+hr_n(HR_IT),840,330,40,INK,{w:800,a:ca});
  const ra=seg(u,10.6,11.4);K.num(840,430,HR_PUE,{fmt:v=>'＝ '+v.toFixed(2),size:76,col:GOLD,a:ra});
  const st=seg(u,11.2,11.9);if(st>0)K.burst(900,430,st,GOLD,{r:60});
  const la=seg(u,12.2,13);txt('1.0 が下限。1 に近いほど、IT 以外の分が少ない',840,520,18,INK,{a:la});
  pill('説明用の例（架空の施設）',1060,650,DIM,{size:15,a:seg(u,.8,1.4),tc:DIM})},'cool');
cap(.4,5.8,'PUE は、全体の電力量を、IT 機器の電力量で割った比です。');
cap(6.4,11.4,'この例は、全体が 13,500、IT が 10,000。');
cap(11.6,13.8,'PUE は 1.35 です。');ev(1.5,'tick');ev(3,'tick');ev(4.4,'tick');ev(10.8,'ok');

// ============================================================ 9. つまみ：冷却を動かす
scene(14,'冷却を動かすと、PUE はどう動くか',TAG,(u,d,t)=>{K.bg('paper',t);
  const Cmax=5000,C=HR_COOL+(Cmax-HR_COOL)*ease(seg(u,2.6,5.8))-(Cmax)*ease(seg(u,6.2,9.6))+HR_COOL*ease(seg(u,10,12.4))*1;
  // 2500 → 5000（2.6〜5.8）→ 0（6.2〜9.6）→ 2500（10〜12.4）
  const cc=u<6?HR_COOL+(Cmax-HR_COOL)*ease(seg(u,2.6,5.8)):u<10?Cmax-Cmax*ease(seg(u,6.2,9.6)):HR_COOL*ease(seg(u,10,12.4));
  const pue=hr_pue(cc,HR_IT),tot=HR_IT+cc+HR_LOSS+HR_OTH,sc=HR_SC,yb=HR_YB,bw=120,px=130;
  K.slider(600,130,560,cc/Cmax,'冷却の電力量（1 年）',{val:hr_n(cc)+' MWh',col:BLUE,a:seg(u,.3,.9)});
  hr_stack(px,yb,bw,sc,[{name:'IT 機器',v:HR_IT,col:HR_COL.it},{name:'冷却',v:cc,col:HR_COL.cool},{name:'損失',v:HR_LOSS,col:HR_COL.loss},{name:'その他',v:HR_OTH,col:HR_COL.oth}],{lw:260,a:seg(u,.3,.9)});
  txt('IT 機器は、そのまま',px+bw+26,yb-HR_IT*sc/2-30,16,TEAL,{al:'left',a:seg(u,1.2,2)});
  // 式
  const ea=seg(u,1,1.8);
  txt('全体 '+hr_n(tot)+'  ÷  IT '+hr_n(HR_IT),860,250,28,INK,{w:700,a:ea});
  K.num(860,350,pue,{fmt:v=>'PUE '+v.toFixed(2),size:70,col:pue<=HR_PUE+1e-9&&u>12.4?GOLD:(cc>HR_COOL?RED:GREEN),a:ea});
  // 目盛：1.0〜1.6
  const x0=600,x1=1160,yy=470,X=v=>x0+(v-1)/.6*(x1-x0);
  line(x0,yy,x1,yy,'rgba(147,160,181,.6)',3,{a:ea});[1,1.1,1.2,1.3,1.4,1.5,1.6].forEach(v=>{line(X(v),yy-6,X(v),yy+6,DIM,1.5,{a:ea});K.mtxt(v.toFixed(1),X(v),yy+28,15,DIM,{a:ea})});
  circ(X(pue),yy,11,GOLD,{glow:GOLD,a:ea});circ(X(pue),yy,4,'#fff',{a:ea});
  txt('1.0 ＝ 全部が IT へ（理論上の理想）',x0,yy-40,15,DIM,{al:'left',a:seg(u,2,2.8)});
  const na=seg(u,7.2,8);if(cc<400)pill('冷却が 0 でも、1.0 にはならない。損失などが残る',860,560,GOLD,{size:17,a:na*(1-seg(u,9.6,10.2))});
  const ha=seg(u,12.6,13.4);if(ha>0)pill('冷却 '+hr_n(HR_COOL)+' MWh のとき  ＝  '+pue.toFixed(2),860,560,GOLD,{size:19,a:ha});
  hr_note('説明用の例（架空の施設）',seg(u,1,1.6))},'cool');
cap(.4,5.6,'冷却の電力量を増やすと、PUE は大きくなります。');
cap(6.2,10.6,'減らすと小さくなります。でも、1.0 にはなりません。');
cap(11,13.6,'元の値に戻すと、1.35 です。');ev(3,'up');ev(7,'dn');ev(11,'ok');

// ============================================================ 10. 落とし穴：IT 機器を、どこで測るか
scene(16,'どこで測るかで、PUE が変わる',TAG,(u,d,t)=>{K.bg('paper',t);
  hr_head('IT 機器のエネルギーを、どこで測るか',seg(u,.3,.9));
  const NX=[150,440,730,1020],Y=300,nm=['受電点','UPS','PDU など','サーバー'];
  NX.forEach((px,i)=>K.node(px,Y,180,70,nm[i],{col:i===3?TEAL:(i?GOLD:GREEN),a:seg(u,.5+i*.3,1.1+i*.3)}));
  [[0,1],[1,2],[2,3]].forEach(([a,b],i)=>K.link([[NX[a]+90,Y],[NX[b]-90,Y]],GOLD,{k:seg(u,1.4+i*.3,2+i*.3),arrow:1,dots:3,t}));
  // 全体は、受電点で測る
  const ta=seg(u,2.6,3.4);line(60,190,1110,190,GOLD,3,{a:ta});line(60,190,60,206,GOLD,3,{a:ta});line(1110,190,1110,206,GOLD,3,{a:ta});
  pill('全体：受電点で測る  '+hr_n(HR_TOTAL)+' MWh',585,160,GOLD,{size:19,a:ta});
  // 測る場所：機器の入口 → UPS の出力
  const mv=ease(seg(u,8.4,10.6)),mx=NX[3]-90+(NX[1]+90-(NX[3]-90))*mv,ia=seg(u,4,4.8);
  line(mx,230,mx,400,TEAL,3,{dash:[7,6],a:ia,glow:TEAL});pill(mv<.5?'測る場所：機器の入口':'測る場所：UPS の出力',mx,215,TEAL,{size:16,a:ia});
  // 損失 300
  const la=seg(u,6,6.8);rr(NX[1]+90,Y-26,NX[3]-NX[1]-180,52,6,{fill:rgba(HR_HOT,.22),stroke:HR_HOT,lw:2,a:la*.9,glow:HR_HOT,blur:8});
  txt('損失  '+hr_n(HR_LOSS_UPS)+' MWh',(NX[1]+NX[3])/2,Y+60,17,HR_HOT,{w:700,a:la});txt('UPS の出力から機器の入口まで',(NX[1]+NX[3])/2,Y+84,14,DIM,{a:la});
  // IT 機器の範囲
  const bx=mx,ex=NX[3]+90;line(bx,420,ex,420,TEAL,5,{a:ia,glow:TEAL});
  const it=HR_IT+HR_LOSS_UPS*mv,pu=HR_TOTAL/it;
  txt('IT 機器のエネルギー',(bx+ex)/2,448,17,TEAL,{w:700,a:ia});K.mtxt(hr_n(it)+' MWh',(bx+ex)/2,476,26,TEAL,{w:700,a:ia});
  const qa=seg(u,4.4,5.2);txt(hr_n(HR_TOTAL)+' ÷ '+hr_n(it),340,560,34,INK,{w:700,a:qa});
  K.num(690,556,pu,{fmt:v=>(mv>.98?'＝ 約 ':'＝ ')+v.toFixed(2),size:56,col:mv>.98?GREEN:GOLD,a:qa,al:'l'});
  const ea=seg(u,11.4,12.2);pill('施設は、何も変わっていない',640,640,RED,{size:20,a:ea});
  const bu=seg(u,10.8,11.5);if(bu>0)K.burst(900,556,bu,GREEN,{r:50});
  const lv=seg(u,13,13.8);pill('PUE を示すときは、測った場所を必ず添える',640,104,GOLD,{size:19,a:lv});
  hr_note('説明用の例（架空の施設）',seg(u,1,1.6))},'cool');
cap(.4,5.4,'全体は受電点で。IT 機器は、測る場所で値が変わります。');
cap(5.8,10.4,'UPS の出力で測ると、損失 300 も IT 側へ。');
cap(10.8,15.8,'施設は同じ。PUE は 1.35 から約 1.31 へ。');ev(2.8,'tick');ev(6.2,'tick');ev(10.6,'up');ev(11.6,'no');

// ============================================================ 11. 落とし穴：負荷と季節
const HR_CF=0.08,HR_CV=0.2;   // 形のイメージ：固定的な消費 0.08、負荷に比例する分 0.2（数字は画面に出さない）
const hr_pf=L=>1+HR_CV+HR_CF/L;
scene(14,'負荷と季節で、PUE は変わる',TAG,(u,d,t)=>{K.bg('paper',t);
  const ph1=1-seg(u,6.6,7.4),ph2=seg(u,7,7.8);
  if(ph1>0){x.save();x.globalAlpha*=ph1;
    hr_head('IT 機器の負荷が小さいと、PUE は大きく見える',seg(u,.3,.9));
    const P=K.plot(120,100,820,500,{xr:[0.1,1],yr:[1.1,2],xt:[.25,.5,.75,1],yt:[],fx:v=>Math.round(v*100)+'%',xl:'IT 機器の負荷率',yl:'PUE（形のイメージ）',a:seg(u,.3,.9)});
    K.fn(P,hr_pf,{k:ease(seg(u,.8,3)),col:GOLD});
    const L=1-.82*ease(seg(u,3.2,5.6));const pt=K.dot(P,L,hr_pf(L),{col:RED,label:'',pulse:t});
    const a=seg(u,3.2,4);txt(L>.6?'負荷が大きい':'負荷が小さい',P.X(L)+22,P.Y(hr_pf(L))-34,18,RED,{al:'left',w:700,a});
    pill('冷却などの固定的な消費が、相対的に大きくなる',1010,300,GOLD,{size:16,a:seg(u,5,5.8),tc:INK});
    hr_note('一般的な説明（数字は示さない）',seg(u,1,1.6));x.restore()}
  if(ph2>0){x.save();x.globalAlpha*=ph2;
    hr_head('季節で変わる。だから、1 年で測る',seg(u,7.2,7.8));
    const P=K.plot(120,100,820,500,{xr:[1,12],yr:[1.1,1.7],xt:[1,3,5,7,9,11],yt:[],fx:v=>v+' 月',xl:'月',yl:'PUE（形のイメージ）',a:ph2});
    const mm=m=>1.4-.2*Math.cos((m-1)/12*2*Math.PI)*1;
    K.fn(P,mm,{k:ease(seg(u,7.6,10)),col:TEAL});
    const av=(()=>{let s=0;for(let m=1;m<=12;m++)s+=mm(m);return s/12})();
    K.hline(P,av,{label:'年平均',col:GOLD,k:seg(u,10.2,11.4)});
    pill('外気が低い時間は、外気冷房が使える',1040,230,BLUE,{size:16,a:seg(u,9,9.8)});
    pill('白書は、1 年間の測定と、年平均の報告を勧める',700,640,GOLD,{size:17,a:seg(u,11.6,12.4)});
    hr_note('形のイメージ。数字は示さない',seg(u,7.4,8));x.restore()}
  },'cool');
cap(.4,6.4,'IT 機器の負荷が小さいと、冷却などの固定分が目立ち、PUE は大きく見えます。');
cap(7,11.2,'外気の温度も季節で変わります。だから、年平均で報告します。');ev(2,'tick');ev(5,'dn');ev(9.4,'tick');ev(11.2,'ok');

// ============================================================ 12. 落とし穴：集計と、PUE が表さないもの
scene(14,'調査の平均は、目標ではない',TAG,(u,d,t)=>{K.bg('paper',t);
  const ph1=1-seg(u,6.6,7.4),ph2=seg(u,7,7.8);
  if(ph1>0){x.save();x.globalAlpha*=ph1;
    hr_head('ある調査の、業界全体の年平均 PUE（2026 年）',seg(u,.3,.9));
    const x0=420,sc=900/(0.6),B=[[HR_SURVEY[0],'報告された年平均',BLUE],[HR_SURVEY[1],['大きな施設を容量に比例して','重くみる計算'],TEAL]];
    B.forEach((b,i)=>{const y=210+i*140,a=seg(u,1+i*1.6,1.8+i*1.6),w=(b[0]-1)*sc*.55*ease(seg(u,1.2+i*1.6,2.6+i*1.6));
      (Array.isArray(b[1])?b[1]:[b[1]]).forEach((ln,j,ar)=>txt(ln,x0-18,y+30+(j-(ar.length-1)/2)*24,17,INK,{al:'right',w:700,a}));rr(x0,y,(b[0]-1)*sc*.55,60,8,{stroke:rgba(b[2],.4),lw:2,a:a*.5});rr(x0,y,w,60,8,{fill:rgba(b[2],.4),stroke:b[2],lw:2.4,a,glow:b[2],blur:8});
      K.mtxt(b[0].toFixed(2),x0+w+16,y+30,34,b[2],{al:'left',w:800,a})});
    line(x0,190,x0,460,DIM,2,{a:seg(u,.8,1.4)});txt('1.0',x0,478,15,DIM,{a:seg(u,.8,1.4)});
    pill('同じ調査でも、集計の仕方で数字が変わる',640,560,GOLD,{size:19,a:seg(u,4.4,5.2)});
    txt('前提のちがう数字は、並べて比べない。自分の施設の目標でもない',640,620,18,INK,{a:seg(u,5.4,6.2)});
    x.restore()}
  if(ph2>0){x.save();x.globalAlpha*=ph2;
    hr_head('PUE が小さいことは、消費電力が小さいことではない',seg(u,7.2,7.8));
    const sc=700/HR_TOTAL,x0=300,A={it:HR_IT,oth:HR_TOTAL-HR_IT},Bf={it:HR_B.it,oth:HR_B.oth};
    [['施設 A',A,230],['施設 B',Bf,400]].forEach(([nm,f,y],i)=>{const a=seg(u,7.6+i*1.6,8.4+i*1.6),k2=ease(seg(u,7.8+i*1.6,9.4+i*1.6)),tt=f.it+f.oth;
      txt(nm,x0-18,y+28,22,INK,{al:'right',w:800,a});rr(x0,y,f.it*sc*k2,56,6,{fill:rgba(HR_COL.it,.35),stroke:HR_COL.it,lw:2.4,a,glow:HR_COL.it,blur:6});
      rr(x0+f.it*sc*k2,y,f.oth*sc*k2,56,6,{fill:rgba(HR_COL.cool,.35),stroke:HR_COL.cool,lw:2.4,a});
      txt('全体 '+hr_n(tt)+' MWh',x0+tt*sc*k2+16,y+20,17,INK,{al:'left',w:700,a});K.mtxt('PUE '+(tt/f.it).toFixed(2),x0+tt*sc*k2+16,y+44,22,i?RED:GREEN,{al:'left',w:800,a})});
    txt('青緑：IT 機器　青：それ以外',x0,330,16,DIM,{al:'left',a:seg(u,8.6,9.4)});
    pill('PUE は A が小さい。でも、全体の電力量は A のほうが大きい',640,560,GOLD,{size:19,a:seg(u,11,11.8)});
    txt('分母の IT 機器が、どれだけ仕事をしたかも、PUE には出ない',640,615,18,INK,{a:seg(u,12,12.8)});
    hr_note('説明用の例（A は前の例。B は架空）',seg(u,7.6,8.2));x.restore()}
  },'cool');
cap(.4,4.6,'ある調査では 1.52。重みを変えると 1.36。');
cap(4.8,6.8,'集計で数字が変わります。');
cap(7.2,10.8,'小さい PUE でも、電力量は大きいことがある。');
cap(11.2,13.6,'仕事量は、PUE に出ません。');ev(2,'tick');ev(3.6,'tick');ev(8.6,'tick');ev(10.2,'tick');

// ============================================================ 13. ほかの指標
scene(14,'ほかの指標：水・炭素・熱の再利用',TAG,(u,d,t)=>{K.bg('grid',t);
  hr_head('PUE は、電力だけを見る。ほかは、別の指標で見る',seg(u,.3,.9));
  const X=[200,490,780,1070],Y=140,nm=['PUE','WUE','CUE','ERF'],cs=[GOLD,BLUE,'#F2A65A',GREEN],sub=['電力','水の使用','CO2 の排出','熱の再利用'];
  const aa=i=>seg(u,.8+i*1.5,1.6+i*1.5);
  X.forEach((px,i)=>{rr(px-130,Y,260,330,16,{stroke:cs[i],lw:2.4,a:aa(i)*.85,fill:rgba(cs[i],.05)});txt(nm[i],px,Y+34,34,cs[i],{w:900,a:aa(i)});txt(sub[i],px,Y+74,19,INK,{a:aa(i)})});
  // PUE：電力
  K.psu(X[0],Y+190,{s:1.3,t,a:aa(0),col:GOLD});txt('全体 ÷ IT 機器',X[0],Y+290,16,DIM,{a:aa(0)});
  // WUE：水のしずく
  for(let i=0;i<4;i++){const p=(t*.5+i/4)%1;circ(X[1]-30+i*20,Y+130+p*110,7*(1-p*.4),BLUE,{a:aa(1)*(1-p)*.95,glow:BLUE,blur:8})}
  K.ctower(X[1],Y+200,{s:1.0,t,a:aa(1)*.9});txt('稼働中の水の使用',X[1],Y+290,16,DIM,{a:aa(1)});
  // CUE：CO2
  K.cloud(X[2],Y+180,{s:1.1,a:aa(2),col:'#F2A65A'});txt('CO2',X[2],Y+186,24,INK,{w:800,a:aa(2)});txt('稼働中の排出',X[2],Y+290,16,DIM,{a:aa(2)});
  // ERF：再利用 ÷ 全体
  const ra=aa(3);K.link([[X[3]-80,Y+200],[X[3]+40,Y+200]],HR_HOT,{k:ra,arrow:1,lw:5,dots:3,t});K.office(X[3]+80,Y+190,{s:.8,a:ra,col:GREEN});txt('再利用 ÷ 全体',X[3],Y+290,16,DIM,{a:ra});
  // 注意
  const pa=seg(u,8,8.8);pill('公開例：最大 '+hr_n(HR_HOMES)+' 戸の集合住宅を暖められる排熱を、地域の熱供給へ流す協定',640,510,GREEN,{size:17,a:pa});
  txt('受け取る相手がいないと、再利用は 0。温度を上げる設備や契約も要ることが多い',640,552,16,DIM,{a:seg(u,9,9.8)});
  const wa=seg(u,10.6,11.4);pill('水を使わないほうが、よいとは限らない。PUE と WUE は、合わせて見る',640,610,GOLD,{size:18,a:wa});
  txt('ISO/IEC 30134 シリーズ',1240,702,14,DIM,{al:'right',a:seg(u,1,1.6)})},'cool');
cap(.4,4.2,'PUE は電力だけを見ます。ほかは別の指標です。');
cap(4.6,8.6,'水は WUE、炭素は CUE、熱の再利用は ERF。');
cap(9,13.8,'水を使わない冷却は、電力が増えることも。合わせて見ます。');ev(1.6,'tick');ev(3.1,'tick');ev(4.6,'tick');ev(6.1,'tick');ev(8.2,'ok');

// ============================================================ 14. まとめ
scene(10,'',TAG,(u,d,t)=>{K.bg('grid',t,{dim:.2});K.recap(u,['熱は消えない。運んで、外へ捨てる','外気・水・チラーは、引き換えで使い分ける','PUE ＝ 全体 ÷ IT 機器。1.0 が下限','聞かれたら、測る場所・期間・範囲を確かめる'],{col:BLUE,t0:.6,step:1.3})},'bright');
cap(.4,5,'熱は運んで捨てる。外気と水とチラーは、引き換えです。');
cap(5.4,9.6,'PUE は、測る場所と期間をそろえて読みます。');ev(.8,'tick');ev(2.1,'tick');ev(3.4,'tick');ev(4.7,'ok');

// ============================================================ 15. しめ
scene(14,'',TAG,(u,d,t)=>{endcard(u,t,'熱は、運んで、捨てる。','熱の捨て方と効率の指標');
  pill('冷却液・冷媒・水処理の薬品は、安全データシートと現場の手順に従う',640,480,GOLD,{size:18,a:seg(u,3,3.8)})},'bright');
cap(.8,7.4,'しくみの説明です。薬品や冷媒の扱いは、現場の手順に従います。');
cap(7.8,13.2,'熱の捨て方と、効率の指標。');ev(2,'big');ev(7.8,'ping');
