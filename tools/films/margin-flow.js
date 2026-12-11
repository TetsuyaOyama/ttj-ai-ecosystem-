// 証拠金と値洗い — 当初証拠金と変動証拠金（取引所の金利デリバティブ 第 24 章。方式の考え方は第 25 章）
// 筋：架空の先物 X を、買い手と売り手が 2 枚ずつ、数日間持つ（本文の例：0 日目 140.00、1 日目 139.90、2 日目 140.15、乗数 1,000,000 円）。
//   三者と 2 つの証拠金 → 毎日の値洗い（折れ線と棒）→ 買いと売りの鏡・合計ゼロ → つまみ（途中の値段は順序だけ）
//   → 当初証拠金は何のためか → シナリオ方式 → 損失を並べる見方（VaR と期待ショートフォール）→ 1 日の流れと不足の請求
//   → 実務の目（台帳）→ 落とし穴 3 つ
const TAG=['MARGIN FLOW',TEAL];

// ---------------------------------------------------------------- 前提（画面の数字はすべてここから計算する）
const MF_M=1000000;                                   // 乗数（円）。額面 1 億円・価格は額面 100 円あたり
const MF_Q=2;                                         // 枚数
const MF_C=[14000,13990,14015,13990,14010];           // 清算値段（単位は 0.01。0 日目は建てた値段）。1・2 日目は本文の例、3・4 日目は延ばした架空の値
const MF_PX=i=>MF_C[i]/100;
const MF_CENT=MF_M/100*MF_Q;                          // 値段が 0.01 動いたときの金額（円）＝ 20,000
const mf_vmc=(i,dir)=>dir*(MF_C[i]-MF_C[i-1])*MF_CENT;                 // 変動証拠金（＋受取り／−支払い）
const MF_VB=MF_C.map((c,i)=>i?mf_vmc(i,1):0);          // 買い手
const MF_VS=MF_C.map((c,i)=>i?mf_vmc(i,-1):0);         // 売り手
const MF_CB=[];MF_VB.reduce((s,v,i)=>(MF_CB[i]=s+v),0); // 買い手の累計
const MF_CS=[];MF_VS.reduce((s,v,i)=>(MF_CS[i]=s+v),0); // 売り手の累計
const MF_TOT=(MF_C[4]-MF_C[0])*MF_CENT;               // 検算：最後の値段 − 建てた値段（買い手の累計）
(function(){for(let i=1;i<5;i++)if(MF_VB[i]+MF_VS[i]!==0)throw new Error('mf: 買いと売りの和が 0 でない');
  if(MF_CB[4]!==MF_TOT||MF_CS[4]!==-MF_TOT)throw new Error('mf: 累計と値段の差が合わない');
  if(MF_VB[1]!==-200000||MF_VB[2]!==500000||MF_CB[2]!==300000)throw new Error('mf: 本文の例と合わない')})();
const MF_SCAN=[.30,.30,.30,.30,.40];                  // シナリオ方式の「価格の動きの幅」（説明用。日ごとに更新）
const mf_im=s=>Math.round(s*MF_M*MF_Q);               // 買い手の、いちばんひどい損失（＝当初証拠金の所要額の考え方）
const MF_IM=MF_SCAN.map(mf_im);                       // 0〜4 日目の所要額
const MF_SH=[-.3,-.2,-.1,0,.1,.2,.3];                 // 価格の動きのシナリオ
const mf_pnl=s=>Math.round(s*MF_M*MF_Q);              // 買い手の損益
const MF_LOSS=[50,30,20,10,5,0,-5,-10,-20,-30];       // 別の説明用の 10 本のシナリオの損失（万円。本文の損益 −50〜+30 の符号を逆にしたもの）
const mf_var=(l1,conf)=>{const k=Math.round((1-conf/100)*10),a=[l1].concat(MF_LOSS.slice(1));
  return {k,vr:a[k-1],es:a.slice(0,k).reduce((s,v)=>s+v,0)/k,a}};
const MF_M_=String.fromCharCode(0x2212);
const mf_c=v=>Math.round(Math.abs(v)).toString().replace(/\B(?=(\d{3})+(?!\d))/g,',');
const mf_s=v=>(v<-.5?MF_M_:v>.5?'+':'')+mf_c(v);                       // 符号つきの額（円の字なし）
const mf_col=v=>v>0?GREEN:v<0?RED:INK;
const mf_sg=(v,d)=>(v<-1e-9?MF_M_:v>1e-9?'+':'')+Math.abs(v).toFixed(d);
const mf_note=a=>txt('説明用の例（架空の先物 X）',1240,700,14,DIM,{al:'right',a:a==null?1:a});
const mf_lerp=(arr,c)=>{const i=Math.max(0,Math.min(arr.length-2,Math.floor(c))),f=c-i;return arr[i]+(arr[i+1]-arr[i])*f};

// ============================================================ 1. 題
scene(6,'',TAG,(u,d,t)=>{K.bg('grid',t);
  const P=K.plot(160,330,960,300,{xr:[0,4],yr:[139.6,140.4],xt:[],yt:[],grid:false,frame:false,a:seg(u,.2,.8)});
  K.pts(P,MF_C.map((c,i)=>[i,c/100]),{k:ease(seg(u,.4,2.6)),col:TEAL,dots:true});
  MF_VB.forEach((v,i)=>{if(!i)return;const g=ease(seg(u,2.4+i*.35,3+i*.35)),h=v/500000*34*g,by=612;
    rr(P.X(i)-22,Math.min(by,by-h),44,Math.abs(h),3,{fill:v>0?'rgba(143,211,166,.55)':'rgba(240,113,103,.55)',stroke:v>0?GREEN:RED,lw:2,a:g})});
  title('証拠金と値洗い','当初証拠金と、変動証拠金',seg(u,.4,1.4),{y:190,size:66,k:'金利デリバティブ'})},'cool');
cap(.6,5.6,'毎日の精算と、先に預けるお金。証拠金の動きを追います。');ev(.5,'ping');ev(2.8,'tick');ev(3.6,'tick');

// ============================================================ 2. つかみ
scene(12,'毎日精算するのに、なぜ預けるのか',TAG,(u,d,t)=>{K.bg('grid',t);
  K.qa(u,['毎日、損益を受け払いするのに、','なぜ、先にも証拠金を預けるのか'],{sub:'証拠金には、役割のちがう 2 つがある'});
  const a1=seg(u,6.6,7.2),a2=seg(u,8.2,8.8);
  pill('変動証拠金',330,570,GOLD,{size:24,a:a1});txt('すでに生じた損益の、受け払い',330,614,18,INK,{a:a1});
  pill('当初証拠金',950,570,BLUE,{size:24,a:a2});txt('これから起こりうる損失への、備え',950,614,18,INK,{a:a2})},'cool');
cap(.5,6,'毎日、損益を受け払いするのに、なぜ先にも預けるのか。');
cap(6.4,10,'役割のちがう、2 つの証拠金があります。');
cap(10.2,12,'その中身を追います。');ev(.5,'ping');ev(6.8,'tick');ev(8.4,'tick');

// ============================================================ 3. 例の前提
scene(14,'最後まで追う、先物 2 枚',TAG,(u,d,t)=>{K.bg('paper',t);
  pill('説明用の例：架空の先物 X ・数日間',640,60,TEAL,{size:20,a:seg(u,.2,.8)});
  K.table(50,110,{cols:[{label:'条件',w:200},{label:'この例',w:400,al:'r'}],
    rows:[['持つ枚数','買い手 '+MF_Q+' 枚 ／ 売り手 '+MF_Q+' 枚'],['乗数','1 枚・価格 1.00 あたり '+mf_c(MF_M)+' 円'],['価格の単位','額面 100 円あたり（額面 1 億円）'],['0 日目','約定の価格で建てる']],
    k:seg(u,1,5)*4,rowH:56,size:19,hsize:17,col:TEAL,hdrH:44,a:seg(u,.8,1.4)});
  K.table(710,110,{cols:[{label:'日',w:180,al:'l'},{label:'清算値段',w:170,al:'r'},{label:'前の日との差',w:180,al:'r'}],
    rows:MF_C.map((c,i)=>[i?i+' 日目':'0 日目（建て）',(c/100).toFixed(2),i?{s:mf_sg((c-MF_C[i-1])/100,2),col:mf_col(c-MF_C[i-1])}:'―']),
    k:seg(u,5.4,10)*5,rowH:52,size:20,hsize:16,col:GOLD,hdrH:44,mono:true,a:seg(u,5,5.6)});
  const fa=seg(u,10.6,11.4);
  rr(110,468,1060,150,16,{fill:'rgba(8,16,30,.92)',stroke:GOLD,lw:2.5,a:fa});
  txt('変動証拠金 ＝ 方向 × （その日の清算値段 − 前の日の清算値段） × 乗数 × 枚数',640,510,22,INK,{w:700,a:fa});
  txt('方向：買い ＋1、売り −1。プラスは受取り、マイナスは支払い',640,560,19,GOLD2,{a:seg(u,11.6,12.4)});
  txt('例：1 日目の買い手 ＝ ＋1 ×（139.90 − 140.00）× 1,000,000 × 2 ＝ −200,000 円',640,596,17,DIM,{a:seg(u,12.2,13)});
  mf_note()},'cool');
cap(.5,5.8,'架空の先物を、買い手と売り手が 2 枚ずつ持ちます。');
cap(6,10.2,'価格 1.00 の動きは、1 枚で 100 万円。');
cap(10.4,14,'毎日の清算値段で、受け払いを計算します。');ev(.6,'ping');ev(3,'tick');ev(6.4,'tick');ev(10.8,'ok');

// ============================================================ 4. 三者と、2 つの証拠金
scene(15,'買い手・清算機関・売り手',TAG,(u,d,t)=>{K.bg('grid',t);
  const BX=200,CX=640,SX=1080,NY=250,A=seg(u,.3,1);
  const imL=seg(u,1.6,2.8),lock=ease(seg(u,5.2,5.8));
  const L1=[[200,296],[200,510],[498,510]],L2=[[1080,296],[1080,510],[782,510]];
  // 当初証拠金：預ける（青）
  K.link(L1,BLUE,{k:imL,lw:3,a:.7});K.link(L2,BLUE,{k:imL,lw:3,a:.7});
  const fd=seg(u,2.8,3.2)-seg(u,5.2,5.8);
  if(fd>0){K.flowDots(L1,t,BLUE,{n:3,speed:.28,r:6,a:fd});K.flowDots(L2,t,BLUE,{n:3,speed:.28,r:6,a:fd})}
  // 変動証拠金：毎日動く（金）
  const vk=seg(u,8.6,9.2);
  const LA=[[318,NY],[522,NY]],LB=[[758,NY],[962,NY]];
  K.link(LA,GOLD,{k:vk,lw:3.5,a:.9});K.link(LB,GOLD,{k:vk,lw:3.5,a:.9});
  const d1=seg(u,9.6,10.2)-seg(u,12.1,12.5),d2=seg(u,12.5,13.1)-seg(u,14.6,15);
  if(d1>0){K.flowDots(LA,t,GOLD,{n:3,speed:.45,r:7,a:d1});K.flowDots(LB,t,GOLD,{n:3,speed:.45,r:7,a:d1})}
  if(d2>0){K.flowDots(LA,t,GOLD,{n:3,speed:.45,r:7,a:d2,rev:true});K.flowDots(LB,t,GOLD,{n:3,speed:.45,r:7,a:d2,rev:true})}
  K.node(BX,NY,230,86,'買い手',{col:GREEN,icon:'office',sub:MF_Q+' 枚を買う',a:A});
  K.node(CX,NY,230,86,'清算機関',{col:TEAL,icon:'shield',sub:'間に入る',a:seg(u,.7,1.4)});
  K.node(SX,NY,230,86,'売り手',{col:RED,icon:'office',sub:MF_Q+' 枚を売る',a:A});
  // 預かりの箱
  const ba=seg(u,1.6,2.4);
  rr(500,460,280,100,14,{fill:'rgba(8,16,30,.95)',stroke:BLUE,lw:3,glow:BLUE,a:ba});
  txt('当初証拠金',640,492,22,INK,{w:800,a:ba});
  txt('預けたまま',640,530,18,GOLD2,{a:ba});
  lockIcon(750,492,22,BLUE,lock);
  // スポット（当初証拠金の場面）
  const sp=.7*(seg(u,3.2,3.8)-seg(u,5.4,6));
  if(sp>0){K.spot(640,510,230,sp);rr(500,460,280,100,14,{fill:'rgba(8,16,30,.95)',stroke:BLUE,lw:3,glow:BLUE});
    txt('当初証拠金',640,492,22,INK,{w:800});txt('預けたまま',640,530,18,GOLD2);lockIcon(750,492,22,BLUE,lock);
    if(fd>0){K.flowDots(L1,t,BLUE,{n:3,speed:.28,r:6,a:fd});K.flowDots(L2,t,BLUE,{n:3,speed:.28,r:6,a:fd})}}
  txt('預ける',200,420,17,BLUE,{a:seg(u,2.6,3.2)});txt('預ける',1080,420,17,BLUE,{a:seg(u,2.6,3.2)});
  pill('当初証拠金 ＝ 預けるお金（担保）',640,615,BLUE,{size:21,a:seg(u,3,3.6)});
  txt('損益の受け払いとは、別のお金',640,655,17,DIM,{a:seg(u,5.6,6.2)});
  // 変動証拠金の見出しと、1 日目・2 日目
  pill('変動証拠金 ＝ 毎日、負けた側から勝った側へ',640,120,GOLD,{size:21,a:seg(u,8.6,9.2)});
  const t1=d1>0?d1:0,t2=d2>0?d2:0;
  pill('1 日目   '+MF_PX(0).toFixed(2)+' → '+MF_PX(1).toFixed(2),640,172,RED,{size:19,a:t1});
  pill('2 日目   '+MF_PX(1).toFixed(2)+' → '+MF_PX(2).toFixed(2),640,172,GREEN,{size:19,a:t2});
  [[MF_VB[1],t1],[MF_VB[2],t2]].forEach(r=>{if(r[1]<=0)return;
    K.mtxt(mf_s(r[0])+' 円',420,212,20,mf_col(r[0]),{a:r[1]});K.mtxt(mf_s(-r[0])+' 円',860,212,20,mf_col(-r[0]),{a:r[1]})});
  txt('清算機関を通って',640,330,16,DIM,{a:seg(u,9.2,9.8)});
  [[MF_VB[1],t1],[MF_VB[2],t2]].forEach(r=>{if(r[1]<=0)return;
    txt(r[0]<0?'払う':'受け取る',420,272,16,mf_col(r[0]),{a:r[1]});txt(r[0]<0?'受け取る':'払う',860,272,16,mf_col(-r[0]),{a:r[1]})});
  mf_note()},'cool');
cap(.5,4.8,'まず、買い手と売り手のあいだに、清算機関が入ります。');
cap(5,9,'当初証拠金は、預けるお金。受け払いとは別です。');
cap(9.4,15,'変動証拠金は、負けた側から勝った側へ。毎日動きます。');ev(.8,'tick');ev(3,'tick');ev(5.4,'click');ev(9.8,'tick');ev(12.7,'tick');

// ============================================================ 5. 毎日の値洗い：折れ線と、受け払いの棒
scene(16,'毎日の値洗い',TAG,(u,d,t)=>{K.bg('grid',t);
  const S0=[1.2,4.2,7.2,10.2];
  const cur=S0.reduce((s,a)=>s+ease(seg(u,a,a+1)),0);
  const gs=S0.map(a=>ease(seg(u,a+.9,a+1.7)));
  const shown=S0.filter(a=>u>=a+.95).length;
  const P1=K.plot(40,64,790,300,{xr:[-.3,4.5],yr:[139.7,140.3],xt:[0,1,2,3,4],yt:[139.8,140,140.2],fx:v=>v+' 日目',fy:v=>v.toFixed(2),yl:'清算値段'});
  K.hline(P1,MF_PX(0),{col:'rgba(147,160,181,.7)',k:seg(u,.4,1)});
  K.pts(P1,MF_C.map((c,i)=>[i,c/100]),{k:cur/4,col:TEAL,dots:true});
  K.dot(P1,cur,mf_lerp(MF_C,cur)/100,{pulse:t,a:seg(u,1,1.6)});
  const P2=K.plot(40,384,790,290,{xr:[-.3,4.5],yr:[-75,65],xt:[0,1,2,3,4],yt:[-50,0,50],zero:true,fx:v=>v+' 日目',fy:v=>(v>0?'+':v<0?MF_M_:'')+Math.abs(v)+'万',yl:'買い手の受け払い（円）'});
  for(let i=1;i<=4;i++){const g=gs[i-1];if(g<=0)continue;const v=MF_VB[i]/1e4*g,yy=P2.Y(v),y0=P2.Y(0),bw=76;
    rr(P2.X(i)-bw/2,Math.min(yy,y0),bw,Math.abs(yy-y0),4,{fill:MF_VB[i]>0?'rgba(143,211,166,.5)':'rgba(240,113,103,.5)',stroke:MF_VB[i]>0?GREEN:RED,lw:2.5,a:Math.min(1,g*2)});
    K.mtxt(mf_s(MF_VB[i]),P2.X(i),MF_VB[i]>0?yy-16:yy+16,15,mf_col(MF_VB[i]),{a:g})}
  // 右：その日の計算
  const px=1050;
  if(shown>0){const i=shown;
    txt(i+' 日目の値洗い（買い手）',px,92,20,INK,{w:800});
    K.mtxt('('+MF_PX(i).toFixed(2)+' − '+MF_PX(i-1).toFixed(2)+') × 1,000,000 × '+MF_Q,px,138,16,DIM);
    K.num(px,214,MF_VB[i],{fmt:v=>mf_s(v),unit:'円',col:mf_col(MF_VB[i]),size:46});
    K.num(px,330,MF_CB[i],{fmt:v=>mf_s(v),unit:'円',label:'ここまでの累計',col:INK,size:40})}
  const fa=seg(u,13.2,14),ba=seg(u,14.6,15.4);
  txt('最後の値段 − 建てた値段',px,420,17,DIM,{a:fa});
  K.mtxt(MF_PX(4).toFixed(2)+' − '+MF_PX(0).toFixed(2)+' ＝ '+mf_sg((MF_C[4]-MF_C[0])/100,2),px,456,20,INK,{a:fa});
  K.mtxt(mf_sg((MF_C[4]-MF_C[0])/100,2).replace('+','')+' × 1,000,000 × '+MF_Q+' ＝ '+mf_s(MF_TOT),px,496,17,GOLD2,{a:seg(u,13.8,14.6)});
  K.burst(px,570,seg(u,14.8,15.7),GREEN,{r0:40,r:26});
  pill('累計と一致',px,570,GREEN,{size:22,a:ba});
  mf_note()},'cool');
cap(.4,4.1,'値段が下がると、買い手が払います。');
cap(4.3,10.2,'上がれば受け取り。それを毎日くり返します。');
cap(10.4,15.8,'日々の合計は、最後と建てた値段の差で決まります。');ev(2.2,'tick');ev(5.4,'ok');ev(8.4,'tick');ev(11.4,'ok');ev(14.8,'big');

// ============================================================ 6. 買い手と売り手は、ちょうど逆
scene(14,'買い手と売り手は、ちょうど逆',TAG,(u,d,t)=>{K.bg('paper',t);
  const rows=[];for(let i=1;i<=4;i++)rows.push([i+' 日目',MF_PX(i).toFixed(2),{s:mf_s(MF_VB[i]),col:mf_col(MF_VB[i])},{s:mf_s(MF_VS[i]),col:mf_col(MF_VS[i])},{s:'0',col:GOLD}]);
  rows.push([{s:'累計',col:GOLD},'',{s:mf_s(MF_CB[4]),col:mf_col(MF_CB[4])},{s:mf_s(MF_CS[4]),col:mf_col(MF_CS[4])},{s:'0',col:GOLD}]);
  const T=K.table(60,100,{cols:[{label:'日',w:100,al:'c'},{label:'清算値段',w:150,al:'r'},{label:['買い手の','受け払い（円）'],w:220,al:'r'},{label:['売り手の','受け払い（円）'],w:220,al:'r'},{label:['買い＋売り','（円）'],w:150,al:'r'}],
    rows,k:seg(u,.8,6.2)*5,rowH:54,hdrH:62,size:20,hsize:16,col:TEAL,mono:true,hl:u>9?[[4,-1,GOLD]]:[]});
  const a1=seg(u,6.4,7.2);
  txt('毎日、買い手と売り手は',1135,150,19,INK,{a:a1});txt('符号だけが逆',1135,184,19,INK,{a:a1});
  K.stamp('合計ゼロ',1135,300,GREEN,seg(u,7.2,7.9),{size:34});
  const fa=seg(u,9,9.8);
  rr(60,470,1160,170,16,{fill:'rgba(8,16,30,.92)',stroke:GOLD,lw:2.5,a:fa});
  txt('買い手の累計 ＝ 最後の値段 − 建てた値段 の差金',640,508,21,INK,{w:700,a:fa});
  K.mtxt('('+MF_PX(4).toFixed(2)+' − '+MF_PX(0).toFixed(2)+') × 1,000,000 × '+MF_Q+' ＝ '+mf_s(MF_TOT)+' 円',640,556,24,GOLD2,{a:seg(u,10,10.8)});
  K.mtxt('売り手：'+mf_s(MF_CS[4])+' 円　　合計：0 円',640,602,20,DIM,{a:seg(u,11,11.8)});
  K.burst(1135,300,seg(u,12,12.7),GREEN,{r0:60,r:30});
  mf_note()},'cool');
cap(.5,5,'売り手の受け払いは、買い手とちょうど逆です。');
cap(5.4,9.6,'毎日、買い手と売り手を足すと、ゼロになります。');
cap(10,13.8,'累計は、値段の差で決まる額と一致します。');ev(1.4,'tick');ev(3.4,'tick');ev(5.4,'tick');ev(7.3,'big');ev(10.2,'ok');

// ============================================================ 7. つまみ：途中の値段は、順序にだけ効く
scene(14,'途中の値段を動かす',TAG,(u,d,t)=>{K.bg('grid',t);
  const raw=13990+70*ease(seg(u,2,4.4))-120*ease(seg(u,5,9.4))+50*ease(seg(u,10,12.4));
  const f1=Math.round(raw/5)*5;
  const v1=(f1-14000)*MF_CENT,v2=(14015-f1)*MF_CENT,tot=v1+v2;
  const A=seg(u,.3,1);
  const P=K.plot(40,70,560,400,{xr:[-.3,2.3],yr:[139.3,140.7],xt:[0,1,2],yt:[139.5,140,140.5],fx:v=>v+' 日目',fy:v=>v.toFixed(2),yl:'清算値段',a:A});
  K.hline(P,140,{col:'rgba(147,160,181,.7)'});
  K.pts(P,[[0,140],[1,f1/100],[2,140.15]],{col:TEAL,dots:true,lw:3});
  K.dot(P,1,f1/100,{pulse:t,col:GOLD,r:7});
  const Q2=K.plot(640,70,600,400,{xr:[.4,3.6],yr:[-140,190],xt:[1,2,3],yt:[-100,0,100],zero:true,fx:v=>['','1 日目','2 日目','合計'][v]||'',fy:v=>(v>0?'+':v<0?MF_M_:'')+Math.abs(v)+'万',yl:'買い手の受け払い（円）',a:A});
  [v1,v2,tot].forEach((v,i)=>{const yy=Q2.Y(v/1e4),y0=Q2.Y(0),bw=100,c=i===2?GOLD:v>=0?GREEN:RED;
    rr(Q2.X(i+1)-bw/2,Math.min(yy,y0),bw,Math.max(1,Math.abs(yy-y0)),4,{fill:i===2?'rgba(217,184,74,.35)':v>=0?'rgba(143,211,166,.5)':'rgba(240,113,103,.5)',stroke:c,lw:2.5,a:A});
    K.mtxt(mf_s(v),Q2.X(i+1),v>=0?yy-16:yy+16,15,i===2?GOLD2:mf_col(v),{a:A})});
  K.slider(70,545,500,(f1-13940)/120,'つまみ：1 日目の清算値段',{val:(f1/100).toFixed(2),col:TEAL,a:A});
  txt('2 日目は 140.15 のまま。0 日目は 140.00',320,600,17,DIM,{a:seg(u,2,2.8)});
  pill('2 日間の合計 ＝ '+mf_s(tot)+' 円',930,545,GOLD,{size:24,a:seg(u,2,2.8)});
  K.mtxt('('+MF_PX(2).toFixed(2)+' − '+MF_PX(0).toFixed(2)+') × 1,000,000 × '+MF_Q,930,598,19,INK,{a:seg(u,6,6.8)});
  pill('変わるのは、受け払いの順序だけ',930,646,TEAL,{size:19,a:seg(u,10.6,11.4)});
  mf_note()},'cool');
cap(.5,5.8,'1 日目の値段を、つまみで動かします。');
cap(6.2,10,'額は変わっても、合計は同じです。');
cap(10.2,14,'合計を決めるのは、最初と最後の値段です。');ev(2.4,'tick');ev(6,'tick');ev(10.4,'tick');ev(12.8,'ok');

// ============================================================ 8. 当初証拠金は、何のためか
scene(15,'当初証拠金は、何のためか',TAG,(u,d,t)=>{K.bg('grid',t);
  const F4=MF_PX(4);
  const P=K.plot(40,70,810,560,{xr:[-.2,6.4],yr:[139.55,140.6],xt:[0,1,2,3,4,5,6],yt:[139.6,139.8,140,140.2,140.4],fy:v=>v.toFixed(2),fx:v=>v+' 日目',yl:'清算値段'});
  K.band(P,{x:[0,4],col:GOLD,label:'毎日の受け払いで、精算済み',fillA:.05,a:seg(u,3.6,4.4)});
  K.band(P,{x:[4,6],col:BLUE,label:'処理し終えるまで',fillA:.12,a:seg(u,4.6,5.4)});
  K.pts(P,MF_C.map((c,i)=>[i,c/100]),{k:ease(seg(u,1.2,3.4)),col:TEAL,dots:true});
  K.vline(P,4,{col:RED,label:'破綻した日',at:'b',k:seg(u,3.6,4.4),solid:true});
  const fk=ease(seg(u,6,8.6));
  MF_SH.forEach(s=>{K.pts(P,[[4,F4],[6,F4+s]],{k:fk,col:s<0?RED:s>0?GREEN:DIM,lw:2.2})});
  const ga=seg(u,8.8,9.6);
  if(ga>0){K.dot(P,6,F4-.3,{r:6,col:RED,a:ga});K.dot(P,6,F4,{r:5,col:TEAL,a:ga});K.gap(P,6,F4-.3,F4,{col:RED,label:'0.30',k:ga})}
  // 右：3 つの段
  const items=[[['破綻の日までの損益は、','毎日の受け払いで精算済み'],GOLD,3.8],[['処理し終えるまでに、','値段はまだ動く'],RED,6],[['その間の損失に備えて、','先に預けるのが','当初証拠金'],BLUE,10.4]];
  items.forEach((it,i)=>{const a=seg(u,it[2],it[2]+.7),y0=120+i*165;
    K.badge(String(i+1),890,y0+8,it[1],{a});it[0].forEach((l,j)=>txt(l,920,y0+j*30+8,j===it[0].length-1&&i===2?22:18,i===2&&j===it[0].length-1?BLUE:INK,{al:'left',w:i===2&&j===it[0].length-1?900:500,a}))});
  mf_note()},'cool');
cap(.5,5.4,'毎日の受け払いは、すでに生じた損益の精算です。');
cap(5.8,10,'破綻のあとも、処理し終えるまで値段は動きます。');
cap(10.4,14.8,'その間の損失に備えるのが、当初証拠金です。');ev(2,'tick');ev(4,'no');ev(6.6,'whoosh');ev(9,'tick');ev(11,'ok');

// ============================================================ 9. シナリオ方式
scene(14,'シナリオ方式：決めた動きに、当てはめる',TAG,(u,d,t)=>{K.bg('grid',t);
  const P=K.plot(40,70,800,530,{xr:[-.4,.4],yr:[-75,75],xt:MF_SH,yt:[-60,-30,0,30,60],fx:v=>mf_sg(v,2).replace('+0.00','0.00'),fy:v=>(v>0?'+':v<0?MF_M_:'')+Math.abs(v),zero:true,xl:'価格の動き（シナリオ）',yl:'買い手の損益（万円）'});
  K.band(P,{x:[-.3,.3],col:BLUE,label:'あらかじめ決めた動きの幅',fillA:.1,a:seg(u,.4,1.2)});
  K.fn(P,s=>mf_pnl(s)/1e4,{k:ease(seg(u,.8,2.2)),col:GOLD});
  const sw=-.3+.6*ease(seg(u,2.6,6.6));
  const sa=seg(u,2.4,3);
  K.dot(P,sw,mf_pnl(sw)/1e4,{col:GOLD,r:8,pulse:t,a:sa*(1-seg(u,6.6,6.8))});
  MF_SH.forEach((s,i)=>{if(sw<s-.001&&u<6.6)return;const a=seg(u,2.6+(s+.3)/.6*4-.1,2.6+(s+.3)/.6*4+.3)||(u>=6.6?1:0);
    K.dot(P,s,mf_pnl(s)/1e4,{col:s<0?RED:s>0?GREEN:DIM,r:6,a:Math.max(a,u>=6.6?1:0),label:(mf_pnl(s)/1e4>0?'+':mf_pnl(s)<0?MF_M_:'')+Math.abs(mf_pnl(s)/1e4),at:s>=0?'t':'b'})});
  const wa=seg(u,7.4,8.2);
  K.hline(P,-60,{col:RED,to:-.3,k:wa,solid:true});
  K.num(1050,150,-mf_pnl(-.3),{fmt:v=>mf_c(v),unit:'円',label:'いちばんひどい損失（買い手）',col:RED,size:44,a:wa});
  txt('この例では、この損失を',1050,235,18,INK,{a:seg(u,8.2,9)});txt('所要額とみなす（説明用の単純な形）',1050,265,18,INK,{a:seg(u,8.2,9)});
  K.mtxt('0.30 × 1,000,000 × '+MF_Q+' ＝ '+mf_c(MF_IM[0]),1050,320,17,GOLD2,{a:seg(u,8.6,9.4)});
  txt('売り手なら、値段が',1050,395,17,DIM,{a:seg(u,9.4,10)});txt('上がる側のシナリオ',1050,422,17,DIM,{a:seg(u,9.4,10)});
  const ba=seg(u,10.8,11.6),bb=seg(u,12,12.8);
  K.badge('＋',890,500,TEAL,{a:ba,r:14});txt('オプションは、ゆれの大きさも動かす',916,500,17,INK,{al:'left',a:ba,w:500});
  K.badge('＋',890,548,TEAL,{a:bb,r:14});txt('限月間・商品間の相殺も評価する',916,548,17,INK,{al:'left',a:bb,w:500});
  mf_note()},'cool');
cap(.5,5.6,'考え方の 1 つは、シナリオ方式。値動きを決めて当てはめます。');
cap(6,10.4,'ひとつずつ損益を出して、いちばんひどい損失を見ます。');
cap(10.4,14,'オプションは、ゆれの大きさも動かします。');ev(2.8,'tick');ev(4.2,'tick');ev(5.6,'tick');ev(7.6,'ok');ev(10.9,'tick');ev(12.1,'tick');

// ============================================================ 10. 損失を並べる見方：VaR と期待ショートフォール
scene(16,'損失を大きい順に並べる',TAG,(u,d,t)=>{K.bg('grid',t);
  const l1=50+100*ease(seg(u,4.4,7.4))-100*ease(seg(u,8.4,10.4));
  const L1=Math.round(l1/10)*10;
  const conf0=80+10*ease(seg(u,11,12.3))-10*ease(seg(u,13.2,14.5)),conf=Math.round(conf0/10)*10;
  const r=mf_var(L1,conf),a=r.a,k=r.k;
  const bx0=90,sp=72,bw=52,base=500,sc=2.45;
  const A=seg(u,.3,.9);
  txt('損失の大きい順（左から）　10 本の架空のシナリオ・数字は損益（万円）',440,100,18,INK,{a:A,w:700});
  line(bx0-20,base,bx0+sp*10-10,base,'rgba(200,210,225,.6)',1.6,{a:A});
  txt('損失',48,base-80,16,DIM,{a:A});txt('利益',48,base+40,16,DIM,{a:A});
  a.forEach((v,i)=>{const g=ease(seg(u,.5+i*.2,1.2+i*.2)),h=v*sc*g,top=Math.min(base,base-h),hh=Math.max(2,Math.abs(h));
    const hot=i<k&&u>3,col=hot?RED:(v<0?GREEN:BLUE);
    rr(bx0+i*sp-bw/2+bw/2,top,bw,hh,3,{fill:hot?'rgba(240,113,103,.55)':v<0?'rgba(143,211,166,.4)':'rgba(127,168,245,.35)',stroke:col,lw:2.2,a:g});
    K.mtxt((v>0?MF_M_:v<0?'+':'')+Math.abs(v),bx0+i*sp+bw/2,v>=0?top-14:top+hh+14,15,hot?RED:INK,{a:g})});
  // VaR と ES の線
  const la=seg(u,3,3.8);
  const vy=base-r.vr*sc,ey=base-r.es*sc;
  line(bx0-10,vy,bx0+sp*10-10,vy,TEAL,2.5,{dash:[9,6],a:la});
  line(bx0-10,ey,bx0+sp*10-10,ey,GOLD,2.5,{dash:[3,5],a:la});
  K.mtxt('VaR',bx0+sp*10+4,vy+(Math.abs(vy-ey)<22?12:0),15,TEAL,{al:'left',a:la});
  K.mtxt('ES',bx0+sp*10+4,ey-(Math.abs(vy-ey)<22?12:0),15,GOLD,{al:'left',a:la});
  // 右：つまみと数字
  const px=950;
  K.slider(px-20,140,300,(L1-50)/150,'つまみ：最悪の損失（万円）',{val:String(L1),col:RED,a:A});
  K.slider(px-20,225,300,(conf-50)/40,'つまみ：信頼水準',{val:conf+'％',col:BLUE,a:A});
  K.mtxt('k ＝ (1 − '+(conf/100).toFixed(2)+') × 10 ＝ '+k,px+130,300,19,INK,{a:la});
  K.num(px+130,380,r.vr,{fmt:v=>v.toFixed(1),unit:'万円',label:'VaR（k 番目の損失）',col:TEAL,size:44,a:la});
  K.num(px+130,490,r.es,{fmt:v=>v.toFixed(1),unit:'万円',label:'期待ショートフォール（上位 k 個の平均）',col:GOLD,size:44,a:la});
  txt('VaR ＝ k 番目の損失　　ES ＝ 期待ショートフォール',420,128,16,DIM,{a:la});
  txt('講座の簡略の定義。実際の方式とは細部が違う',px+130,560,14,DIM,{a:la});
  mf_note()},'cool');
cap(.5,4.4,'もう 1 つは、損失を大きい順に並べる見方です。');
cap(4.6,10.8,'最悪の損失が増えても、VaR は動かず、期待ショートフォールは増える。');
cap(11,15.8,'どこまで端を見るかを、信頼水準で決めます。');ev(1,'tick');ev(3.2,'tick');ev(5.6,'up');ev(9,'dn');ev(11.6,'tick');ev(13.8,'tick');

// ============================================================ 11. 1 日の流れと、不足の請求
scene(16,'1 日の流れ：不足したら、追加で差し入れる',TAG,(u,d,t)=>{K.bg('paper',t);
  const items=[{label:['取引の','終わり']},{label:['清算','値段']},{label:['値洗いと','変動証拠金']},{label:['当初証拠金','の再計算']},{label:['不足の','請求']},{label:['差し入れ']}];
  const scan=Math.round((.30+.10*ease(seg(u,6.4,8.6)))*100)/100;
  const dep=MF_IM[0]+(MF_IM[4]-MF_IM[0])*ease(seg(u,12.2,13.8));
  const req=mf_im(scan),sh=Math.max(0,req-dep);
  const cur=seg(u,1,4.6)*3+seg(u,6.4,8.6)+seg(u,9,10)+seg(u,12.2,13.8);
  K.steps(640,110,1160,items,Math.min(cur,6),{t});
  txt('1 日の流れ（手順の名前と順序は、講座の整理）',640,196,15,DIM,{a:seg(u,.6,1.2)});
  const ba=seg(u,5,5.8),X0=80,S=.00072;
  txt('預けている額（預託の残高）',X0,272,18,INK,{al:'left',a:ba});
  rr(X0,290,dep*S,50,5,{fill:'rgba(127,168,245,.4)',stroke:BLUE,lw:2.5,a:ba});
  K.mtxt(mf_c(dep)+' 円',X0+dep*S+12,315,19,BLUE,{al:'left',a:ba});
  txt('当初証拠金の所要額（更新後）',X0,402,18,INK,{al:'left',a:ba});
  rr(X0,420,req*S,50,5,{fill:'rgba(217,184,74,.3)',stroke:GOLD,lw:2.5,a:ba});
  K.mtxt(mf_c(req)+' 円',X0+req*S+12,445,19,GOLD,{al:'left',a:ba});
  const sa=Math.min(1,sh/1000)*seg(u,8.8,9.6);
  txt('不足の額',X0,532,18,INK,{al:'left',a:sa});
  rr(X0,550,Math.max(2,sh*S),50,5,{fill:'rgba(240,113,103,.45)',stroke:RED,lw:2.5,a:sa});
  K.mtxt(mf_c(sh)+' 円',X0+Math.max(2,sh*S)+12,575,19,RED,{al:'left',a:sa});
  line(X0+dep*S,282,X0+dep*S,482,BLUE,2,{dash:[5,5],a:ba*.7});
  // 右：つまみ
  const px=830;
  K.slider(px,270,380,(scan-.3)/.1,'つまみ：シナリオの幅（価格の動き）',{val:'±'+scan.toFixed(2),col:GOLD,a:ba});
  K.mtxt(scan.toFixed(2)+' × 1,000,000 × '+MF_Q+' ＝ '+mf_c(req),px+190,352,17,GOLD2,{a:seg(u,6,6.8)});
  txt('最悪の損失を所要額とみなす、この例の単純な形',px+190,382,15,DIM,{a:seg(u,6.4,7.2)});
  const pa=seg(u,9.4,10.2)-seg(u,12.6,13.4);
  pill('不足の額が、請求される',px+190,430,RED,{size:20,a:pa});
  const pb=seg(u,13.6,14.4);
  pill('差し入れて、不足は 0',px+190,430,GREEN,{size:20,a:pb});
  txt('預託の期限の時刻は、規則で決まる',px+190,520,16,DIM,{a:seg(u,10.6,11.4)});
  mf_note()},'paper'===0?'cool':'cool');
cap(.5,5.6,'1 日の流れです。値洗いのあと、当初証拠金も計算し直します。');
cap(6,10.8,'更新したシナリオで、所要額がふえたとします。');
cap(11,15.8,'預けた額が足りなければ、不足の額を請求されます。');ev(1.6,'tick');ev(2.8,'tick');ev(4.2,'tick');ev(7.4,'tick');ev(9.6,'alarm');ev(13.6,'ok');

// ============================================================ 12. 実務の目：日付つきの台帳、別の列
scene(14,'実務の目：台帳と、別の列',TAG,(u,d,t)=>{K.bg('desk',t,{ground:false});
  const rows=MF_C.map((c,i)=>[i?i+' 日目':'0 日目（建て）',(c/100).toFixed(2),i?{s:mf_s(MF_VB[i]),col:mf_col(MF_VB[i])}:'―',i?{s:mf_s(MF_CB[i]),col:mf_col(MF_CB[i])}:'―',{s:mf_c(MF_IM[i]),col:i===4?GOLD:INK}]);
  const T=K.table(150,130,{cols:[{label:'日',w:170,al:'l'},{label:'清算値段',w:150,al:'r'},{label:'値洗い差金',w:190,al:'r'},{label:'累計',w:190,al:'r'},{label:['当初証拠金','の所要額'],w:240,al:'r'}],
    rows,k:seg(u,.6,4.6)*5,rowH:48,hdrH:58,size:20,hsize:17,col:TEAL,mono:true,hl:u>6.4?[[4,4,GOLD]]:[]});
  const a1=seg(u,4.8,5.4),a2=seg(u,6,6.6);
  pill('変動証拠金：毎日の受け払い',660,98,GOLD,{size:17,a:a1});
  pill('当初証拠金：預けておく額',990,98,BLUE,{size:17,a:a2});
  txt('買い手 '+MF_Q+' 枚の分',150,100,16,DIM,{al:'left',a:seg(u,.6,1.2)});
  K.checklist(150,440,980,['建玉ごとに、毎日の清算値段と値洗い差金を、日付つきで残す','当初証拠金と変動証拠金は、別の列に分けて集計する','請求の時限を、規則で確かめる'],seg(u,7,12)*3,{rowH:52,col:GREEN});
  mf_note()},'warm');
cap(.5,5.6,'建玉ごとに、清算値段と値洗い差金を、日付つきで残します。');
cap(6,10.4,'変動証拠金と当初証拠金は、別の列で集計します。');
cap(10.8,13.8,'請求の時限も、規則で確かめます。');ev(1.6,'tick');ev(5,'tick');ev(6.2,'tick');ev(7.4,'ok');ev(9,'ok');ev(11,'ok');

// ============================================================ 13. 落とし穴
scene(16,'落とし穴：別のもの・損失の側・額のちがい',TAG,(u,d,t)=>{K.bg('desk',t,{ground:false});
  const A1=seg(u,.3,.9),A2=seg(u,5.4,6),A3=seg(u,11,11.6);
  // ① 別のもの
  pill('① 2 つは、別のもの',230,100,GOLD,{size:21,a:A1});
  circ(90,230,28,GREEN,{stroke:GREEN,lw:3,fill:'rgba(8,16,30,.95)',a:A1});txt('買',90,230,20,GREEN,{w:800,a:A1});
  circ(370,230,28,RED,{stroke:RED,lw:3,fill:'rgba(8,16,30,.95)',a:A1});txt('売',370,230,20,RED,{w:800,a:A1});
  line(124,230,336,230,'rgba(217,184,74,.5)',3,{a:A1});
  K.flowDots([[124,230],[336,230]],t,GOLD,{n:4,speed:.4,r:6,a:seg(u,1,1.6)});
  txt('変動証拠金',230,284,20,GOLD,{w:800,a:seg(u,1,1.6)});txt('毎日、受け払いして動く',230,314,16,DIM,{a:seg(u,1,1.6)});
  circ(90,410,28,GREEN,{stroke:GREEN,lw:3,fill:'rgba(8,16,30,.95)',a:seg(u,2.2,2.8)});txt('買',90,410,20,GREEN,{w:800,a:seg(u,2.2,2.8)});
  const bk=seg(u,2.2,2.8);
  line(124,410,280,410,'rgba(127,168,245,.5)',3,{a:bk});
  rr(280,372,130,76,12,{fill:'rgba(8,16,30,.95)',stroke:BLUE,lw:3,glow:BLUE,a:bk});
  const mv=ease(seg(u,3,4.4));
  if(bk>0)circ(124+(300-124)*mv,410,9,BLUE,{glow:BLUE,a:bk});
  lockIcon(345,410,24,BLUE,seg(u,4.4,4.9));
  txt('当初証拠金',230,478,20,BLUE,{w:800,a:bk});txt('預けたまま（担保）',230,508,16,DIM,{a:bk});
  // ② 損失の側にも続く
  const x0=490,base=600,sc=.0002;
  pill('② 損失の側にも続く',640,100,GOLD,{size:21,a:A2});
  txt('価格が下がり続ける例（説明用）',640,150,16,DIM,{a:seg(u,5.6,6.2)});
  const DAYS=[[-400000,'1'],[-400000,'2'],[-600000,'3']];let acc=0;
  DAYS.forEach((dd,i)=>{const g=ease(seg(u,6.4+i*1.4,7.4+i*1.4)),h=-dd[0]*sc*g,top=base-acc*sc-h;
    rr(x0,top,100,Math.max(0,h),3,{fill:'rgba(240,113,103,.5)',stroke:RED,lw:2,a:Math.min(1,g*2)});
    if(g>.5)txt(dd[1]+' 日目',x0+50,top+16,17,INK,{w:700,a:g});acc+=-dd[0]});
  const hy=base-MF_IM[0]*sc;
  line(x0-20,hy,x0+330,hy,BLUE,2.5,{dash:[9,6],a:seg(u,6,6.6)});
  txt('預けた額',x0+215,hy-16,17,BLUE,{a:seg(u,6,6.6)});K.mtxt(mf_c(MF_IM[0])+' 円',x0+215,hy+14,15,BLUE,{a:seg(u,6,6.6)});
  const ta=seg(u,10.2,10.8);
  K.mtxt('支払いの累計  '+MF_M_+mf_c(acc)+' 円',x0+165,base-acc*sc-24,17,RED,{a:ta});
  pill('預けた額を超えることもある',640,650,RED,{size:18,a:seg(u,10.4,11)});
  // ③ 額は同じとは限らない
  pill('③ 額は、同じとは限らない',1050,100,GOLD,{size:21,a:A3});
  txt('顧客の額は、証券会社などが個別に定める',1050,150,16,DIM,{a:seg(u,11.2,11.8)});
  const bb=560,hA=250,osc=1+.28*Math.sin((u-12)*2.2),aa=seg(u,11.4,12);
  rr(930,bb-hA*aa,90,hA*aa,4,{fill:'rgba(127,168,245,.4)',stroke:BLUE,lw:2.5,a:aa});
  const hB=hA*osc;
  rr(1090,bb-hB*aa,90,hB*aa,4,{fill:'rgba(217,184,74,.15)',stroke:GOLD,lw:2.5,a:seg(u,12,12.6)});
  txt('清算機関が',975,bb+26,15,INK,{a:aa});txt('証券会社に求める額',975,bb+48,15,INK,{a:aa});
  txt('証券会社が',1135,bb+26,15,INK,{a:seg(u,12,12.6)});txt('顧客に求める額',1135,bb+48,15,INK,{a:seg(u,12,12.6)});
  pill('≠',1055,300,GOLD,{size:26,a:seg(u,12.8,13.4)});
  txt('実際の額は、それぞれの説明で確かめる',1050,640,16,DIM,{a:seg(u,13.8,14.4)});
  mf_note()},'tense');
cap(.5,5.2,'1 つ目。変動証拠金と当初証拠金は、別のものです。');
cap(5.4,10.8,'2 つ目。損失の側にも、毎日の支払いは続きます。');
cap(11,15.8,'3 つ目。清算機関の額と、顧客への額は同じと限りません。');ev(1.4,'tick');ev(4.4,'click');ev(7,'dn');ev(10.4,'no');ev(12.8,'tick');

// ============================================================ 14. まとめ
scene(12,'',TAG,(u,d,t)=>{K.bg('grid',t,{dim:.2});
  K.recap(u,['変動証拠金は、毎日の損益の受け払い','買い手と売り手は、毎日ちょうど逆','当初証拠金は、破綻のあとの値動きへの備え','シナリオで、起こりうる損失を見積もる'],{col:TEAL,step:1.5})},'bright');
cap(.5,5.6,'毎日の受け払いが変動証拠金。預けるのが当初証拠金。');
cap(6,11.4,'買い手と売り手は、毎日ちょうど逆。合計はゼロです。');ev(.8,'tick');ev(2.3,'tick');ev(3.8,'tick');ev(5.3,'ok');

// ============================================================ 15. しめ
scene(14,'',TAG,(u,d,t)=>{endcard(u,t,'毎日の精算と、先に預ける備え。','しくみの説明であり、投資の助言ではありません');
  txt('数字はすべて架空の例です',640,440,20,DIM,{a:seg(u,2.4,3.2)})},'bright');
cap(.8,7,'毎日の精算と、先に預ける備え。2 つを分けて考えます。');ev(2,'big');
