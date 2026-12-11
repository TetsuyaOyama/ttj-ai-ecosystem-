// 短期金利の誘導 — フロアとコリドー（金利と国債 第16章）
// 筋：1 枚のグラフ（横軸＝準備の量、縦軸＝短期の市場金利）を最後まで追う。
//   準備の需要の曲線（右下がりで、右では平ら）と、中央銀行が決める供給の縦線。交点が市場の金利。
//   枠（上限・下限）→ 曲線 → 交点 → 左の急な所（コリドー）→ 目標へ導く → 右の平らな所（フロア）→ 付利を動かす
//   → 左と右を見くらべる → 下限より下へ漏れる → 吸収の取引で支える → 落とし穴
// 数字はすべて架空（章の演習と同じ前提：上限 3.0、下限 1.0、k ＝ 20）。国・制度・指標金利の名前は出さない。
const TAG=['FLOOR & CORRIDOR',GOLD];

// ---------------------------------------------------------------- 前提（画面の数字はすべてここから計算する）
const FC_UP=3.0,FC_LO=1.0,FC_KK=20;                 // 上限（貸出の金利）・下限（付利）・曲線の速さ k（架空）
const FC_RA=20,FC_RB=60,FC_STEP=10;                 // 準備の量の例：少なめの所・潤沢な所。動かす幅
const FC_TG=2.0;                                    // 目標の金利（架空）
const FC_LO2=1.5;                                   // 付利を上げた例（架空）
const FC_ABS=0.90,FC_LEAK=0.80;                     // 吸収の取引の金利（架空の仮置き）、付利を受けられない先の貸し金利の例（架空）
const fc_r=(R,lo=FC_LO)=>lo+(FC_UP-lo)*Math.exp(-R/FC_KK);   // 短期の市場金利（曲線の式）
const fc_pos=R=>Math.exp(-R/FC_KK)*100;                       // 幅のうち、下限から何％の位置か
const fc_rr=v=>Math.round(v*100)/100;                         // 画面に出す 2 けたの値
const fc_f2=v=>fc_rr(v).toFixed(2);
const fc_sg=v=>{const r=fc_rr(v);return(r>.004?'+':r<-.004?K.MINUS:'')+Math.abs(r).toFixed(2)};
const fc_RT=FC_KK*Math.log((FC_UP-FC_LO)/(FC_TG-FC_LO));      // 目標に合う準備の量
const FC_L1=FC_RA-FC_STEP,FC_R1=FC_RB-FC_STEP;                // 10 動かした先
const FC_DA=fc_rr(fc_r(FC_L1))-fc_rr(fc_r(FC_RA));            // 左の急な所：10 動かしたときの金利の動き（表示値の差）
const FC_DB=fc_rr(fc_r(FC_R1))-fc_rr(fc_r(FC_RB));            // 右の平らな所：同じ 10 の動き
const fc_note=a=>txt('図は説明用のイメージ（数字はすべて架空）',1240,700,14,DIM,{al:'right',a:a==null?1:a});

// 作図面（横 0〜100、縦 0.5〜3.5）
function fc_plot(px,py,w,h,a){return K.plot(px,py,w,h,{xr:[0,100],yr:[.5,3.5],xt:[0,20,40,60,80,100],yt:[1,1.5,2,2.5,3],fy:v=>v.toFixed(1),xl:'準備の量（架空の単位）',yl:'短期の市場金利（％・架空）',a:a==null?1:a})}
// 上限と下限の枠。o.lo＝下限の値、o.k＝伸び、o.fl:'left'＝下限の札を左に
function fc_lines(P,o={}){const lo=o.lo==null?FC_LO:o.lo,k=o.k==null?1:o.k;
  K.band(P,{y:[lo,FC_UP],col:TEAL,fillA:.07});
  K.hline(P,FC_UP,{col:RED,solid:true,k});K.hline(P,lo,{col:GREEN,solid:true,k});
  if(o.labels!==false&&k>.6){const la=seg(k,.6,1);
    txt('上限：貸出の金利  '+fc_f2(FC_UP),P.x1-10,P.Y(FC_UP)-18,16,RED,{al:'right',w:700,a:la});
    if(o.fl==='left')txt('下限：付利  '+fc_f2(lo),P.x0+10,P.Y(lo)-16,16,GREEN,{al:'left',w:700,a:la});
    else txt('下限：付利  '+fc_f2(lo),P.x1-(o.fx==null?10:o.fx),P.Y(lo)+18,16,GREEN,{al:'right',w:700,a:la})}}
// 供給の縦線（中央銀行が決める準備の量）
function fc_supply(P,R,o={}){const k=o.k==null?1:o.k,a=o.a==null?1:o.a;if(k<=0)return;const X=P.X(R);
  line(X,P.y1,X,P.y1-(P.y1-P.y0)*k,BLUE,4,{a,glow:BLUE,blur:10});
  if(o.label&&k>.7)txt(o.label,X+10,P.y0+16,16,BLUE,{al:'left',w:700,a:a*seg(k,.7,1)})}

// ============================================================ 1. 題
scene(6,'',TAG,(u,d,t)=>{K.bg('grid',t);
  const P=K.plot(160,330,960,300,{xr:[0,100],yr:[.5,3.5],xt:[],yt:[],grid:false,frame:false,a:seg(u,.2,.8)});
  fc_lines(P,{k:ease(seg(u,.3,1.8)),labels:false});
  K.fn(P,R=>fc_r(R),{k:ease(seg(u,.8,3)),col:GOLD});
  const R=80-60*ease(seg(u,2.8,4.8)),sa=seg(u,2.6,3.2);
  fc_supply(P,R,{a:sa});K.dot(P,R,fc_r(R),{pulse:t,a:sa});
  title('短期金利の誘導','フロアとコリドー',seg(u,.4,1.4),{y:190,size:62,k:'金利と国債'})},'cool');
cap(.6,5.6,'短期の金利を、中央銀行はどう導くのか。');ev(.5,'ping');ev(2.8,'tick');ev(4.4,'whoosh');

// ============================================================ 2. つかみ
scene(12,'余った資金、足りない資金',TAG,(u,d,t)=>{K.bg('grid',t);
  K.qa(u,['余った資金は、どこへ貸すか','足りない資金は、どこから借りるか'],{sub:'この選び方が、市場の金利に「枠」をつくる'});
  const rows=[['余ったとき',[['市場で貸す',TEAL],['中央銀行に預ける',GREEN]],545,6.4],['足りないとき',[['市場で借りる',TEAL],['中央銀行から借りる',RED]],615,8.4]];
  rows.forEach(r=>{txt(r[0],250,r[2],20,DIM,{al:'right',w:700,a:seg(u,r[3],r[3]+.6)});
    r[1].forEach((c,i)=>pill(c[0],420+i*330,r[2],c[1],{size:22,a:seg(u,r[3]+i*.9,r[3]+.7+i*.9)}))})},'cool');
cap(.5,6.2,'余った資金は、市場で貸すか、中央銀行に預けるか。');
cap(6.6,11.8,'足りない資金は、市場で借りるか、中央銀行から借りるか。');ev(.5,'ping');ev(6.6,'tick');ev(8.6,'tick');

// ============================================================ 3. 例の前提
scene(14,'最後まで追う、1 枚のグラフ',TAG,(u,d,t)=>{K.bg('paper',t);
  pill('説明用の例：数字はすべて架空',640,52,GOLD,{size:20,a:seg(u,.2,.8)});
  const P=fc_plot(40,90,830,550,seg(u,.2,.8));
  fc_lines(P,{k:ease(seg(u,1.4,3.6))});
  K.gap(P,45,FC_LO,FC_UP,{label:'幅 '+fc_f2(FC_UP-FC_LO),col:GOLD,k:seg(u,5.6,6.6)});
  txt('この枠の中で、市場の金利が決まる',P.X(77),P.Y(2.0),18,INK,{w:700,a:seg(u,9,9.8)});
  K.table(905,130,{cols:[{label:'前提（架空）',w:210},{label:'値',w:100,al:'r'}],
    rows:[['上限（貸出の金利）',fc_f2(FC_UP)],['下限（付利）',fc_f2(FC_LO)],['幅（上限 − 下限）',fc_f2(FC_UP-FC_LO)],['曲線の速さ k',String(FC_KK)]],
    k:seg(u,2,6.4)*4,rowH:48,size:19,col:GOLD,hdrH:42,mono:true,a:seg(u,1.8,2.4)});
  txt('金利の単位は ％、準備の量は架空の単位',1060,420,16,DIM,{a:seg(u,6.8,7.4)});
  fc_note(seg(u,.8,1.4))},'cool');
cap(.5,5.2,'ここから、架空の数字で、1 枚のグラフを追います。');
cap(5.6,9.6,'上は貸出の金利。下は預けたときの金利、付利。');
cap(10,13.8,'市場の金利は、この枠の中で決まります。');ev(.6,'ping');ev(2.6,'tick');ev(3.4,'tick');ev(9.2,'ok');

// ============================================================ 4. 需要の曲線
scene(15,'準備がふえるほど、金利は下がる',TAG,(u,d,t)=>{K.bg('grid',t);
  const P=fc_plot(40,70,830,560);
  fc_lines(P,{});
  K.fn(P,R=>fc_r(R),{k:ease(seg(u,.4,2.6)),col:GOLD});
  txt('準備の需要の曲線（架空の形）',P.X(63),P.Y(2.15),17,GOLD,{w:700,a:seg(u,2.4,3)});
  const R=100*ease(seg(u,3.6,8.8))-(100-FC_RA)*ease(seg(u,9.6,12.2)),sa=seg(u,2.8,3.4);
  K.vline(P,R,{to:fc_r(R),col:GOLD,a:sa});
  K.dot(P,R,fc_r(R),{pulse:t,a:sa});
  const pa=seg(u,12.2,13);
  pill('急な所',P.X(26),P.Y(2.45),TEAL,{size:18,a:pa});pill('平らな所',P.X(82),P.Y(1.55),GREEN,{size:18,a:pa});
  K.slider(930,150,290,R/100,'準備の量',{val:R.toFixed(0),a:sa});
  K.num(1075,290,fc_r(R),{fmt:fc_f2,label:'曲線の上の金利（％）',col:GOLD,size:56,a:sa});
  K.num(1075,420,fc_pos(R),{fmt:v=>v.toFixed(1),unit:'％',label:'幅のうち、下限からの位置',col:TEAL,size:44,a:sa});
  txt('金利 ＝ 下限 ＋ 幅 × e^(−R÷k)',1075,528,16,DIM,{w:700,a:seg(u,4,4.8)});
  txt('R は準備の量、幅 ＝ 上限 − 下限',1075,556,16,DIM,{a:seg(u,4,4.8)});
  fc_note()},'cool');
cap(.5,5.2,'準備が少ないと、金利は上限のそば。');
cap(5.6,10.4,'準備がふえるほど、金利は下がり、下限に近づく。');
cap(10.8,14.6,'右へいくほど、曲線は平らになります。');ev(1.2,'tick');ev(4.2,'tick');ev(8.8,'tick');ev(12.4,'ok');

// ============================================================ 5. 供給の線と交点
scene(14,'供給の線と、交点',TAG,(u,d,t)=>{K.bg('grid',t);
  const P=fc_plot(40,70,830,560);
  fc_lines(P,{});
  K.fn(P,R=>fc_r(R),{k:1,col:GOLD});
  const R=FC_RB-(FC_RB-FC_RA)*ease(seg(u,3.4,6.4)),r=fc_r(R);
  fc_supply(P,R,{k:ease(seg(u,.6,2)),label:'供給（中央銀行が決める量）'});
  const da=seg(u,1.8,2.4);
  K.hline(P,r,{to:R,col:GOLD,solid:true,a:da});
  K.dot(P,R,r,{r:7,pulse:t,a:da,label:'交点 '+fc_f2(r),at:'r'});
  K.burst(P.X(FC_RA),P.Y(fc_r(FC_RA)),seg(u,6.4,7.2),GOLD,{r0:20,r:50});
  K.legend(910,430,[[BLUE,'供給（中央銀行が決める量）'],[GOLD,'準備の需要の曲線']],{col:true,a:seg(u,.8,1.4)});
  K.num(1075,150,r,{fmt:fc_f2,label:'交点 ＝ 市場の金利（％）',col:GOLD,size:56,a:da});
  K.num(1075,290,R,{fmt:v=>v.toFixed(0),label:'準備の量（供給）',col:BLUE,size:44,a:da});
  pill('量を動かせば、交点が動く',1075,380,TEAL,{size:18,a:seg(u,8.6,9.4)});
  fc_note()},'cool');
cap(.5,4.6,'中央銀行は、準備の量を、縦の線で決めます。');
cap(5,9.4,'量は、お金の出し入れ（オペ）で調節します。');
cap(9.8,13.6,'縦の線と曲線の交点が、市場の金利です。');ev(1.4,'tick');ev(2.2,'ping');ev(6.8,'ok');

// ============================================================ 6. コリドー：左の急な所
scene(15,'コリドー：準備が少ない所は、急',TAG,(u,d,t)=>{K.bg('grid',t);
  const P=fc_plot(40,70,830,560);
  fc_lines(P,{});
  K.fn(P,R=>fc_r(R),{k:1,col:GOLD});
  const R=FC_RA-FC_STEP*ease(seg(u,2.4,5))+FC_STEP*ease(seg(u,9.6,12)),sa=seg(u,.6,1.2);
  const r0=fc_r(FC_RA),r1=fc_r(FC_L1),gk=seg(u,5,6.2);
  if(gk>0){K.hline(P,r1,{to:FC_L1,col:RED,solid:true,k:gk});K.hline(P,r0,{to:FC_RA,col:RED,solid:true,k:gk});
    K.gap(P,2,r0,r1,{col:RED,k:gk});K.dot(P,FC_L1,r1,{r:4,col:RED,a:gk});K.dot(P,FC_RA,r0,{r:4,col:RED,a:gk})}
  fc_supply(P,R,{a:sa});
  K.dot(P,R,fc_r(R),{pulse:t,a:sa});
  const dl=fc_rr(fc_r(R))-fc_rr(r0);
  K.slider(930,140,290,R/100,'準備の量（供給）',{val:R.toFixed(0),a:sa});
  K.num(1075,270,fc_r(R),{fmt:fc_f2,label:'市場の金利（％）',col:GOLD,size:56,a:sa});
  K.num(1075,400,dl,{fmt:fc_sg,label:FC_RA+' のときからの金利の動き',col:RED,size:48,a:sa});
  pill('コリドー方式',1075,520,GOLD,{size:20,a:seg(u,6.4,7.2)});
  txt('量の調節で、金利を導く',1075,562,17,INK,{w:700,a:seg(u,6.8,7.6)});
  fc_note()},'cool');
cap(.5,5.4,'準備が少ない所で、供給の線を動かします。');
cap(5.8,10.2,'準備を '+FC_STEP+' 減らすと、金利は '+fc_f2(FC_DA)+' 上がります。');
cap(10.6,14.8,'少しの量で、金利が大きく動く。コリドーの領域です。');ev(2.6,'tick');ev(5.4,'tick');ev(6.6,'ok');ev(9.8,'tick');

// ============================================================ 7. 目標へ導く
scene(14,'量を動かして、目標へ導く',TAG,(u,d,t)=>{K.bg('grid',t);
  const P=fc_plot(40,70,830,560);
  fc_lines(P,{});
  K.fn(P,R=>fc_r(R),{k:1,col:GOLD});
  K.hline(P,FC_TG,{col:INK,label:'目標 '+fc_f2(FC_TG),k:ease(seg(u,.4,1.4))});
  const R=40-(40-fc_RT)*ease(seg(u,2,5.6))-(fc_RT-6)*ease(seg(u,7.4,9))+(fc_RT-6)*ease(seg(u,10,12.2)),sa=seg(u,.8,1.4),r=fc_r(R),df=r-FC_TG;
  fc_supply(P,R,{a:sa});K.dot(P,R,r,{pulse:t,a:sa});
  K.slider(930,140,290,R/100,'準備の量（供給）',{val:R.toFixed(1),a:sa});
  K.num(1075,270,r,{fmt:fc_f2,label:'市場の金利（％）',col:GOLD,size:56,a:sa});
  const on=Math.abs(df)<.015,st=on?['目標に一致',GREEN]:df<0?['目標より低い：量を減らす',RED]:['目標より高い：量をふやす',RED];
  pill(st[0],1075,370,st[1],{size:19,a:sa});
  K.num(1075,490,fc_RT,{fmt:v=>v.toFixed(1),label:'目標に合う準備の量',col:BLUE,size:44,a:seg(u,6,6.8)});
  K.mtxt(FC_KK+' × ln('+(FC_UP-FC_LO).toFixed(1)+' ÷ '+(FC_TG-FC_LO).toFixed(1)+') ＝ '+fc_RT.toFixed(1),1075,556,17,INK,{a:seg(u,6.4,7.2)});
  fc_note()},'cool');
cap(.5,5.4,'目標の金利を置きます。いまは、目標より低い。');
cap(5.8,9.8,'量を減らすと、金利は上がって、目標に届く。');
cap(10.2,13.6,'高すぎれば、量をふやして戻します。');ev(.8,'tick');ev(5.6,'ok');ev(8.4,'tick');ev(12.2,'ok');

// ============================================================ 8. フロア：右の平らな所
scene(15,'フロア：準備が多い所は、平ら',TAG,(u,d,t)=>{K.bg('grid',t);
  const P=fc_plot(40,70,830,560);
  fc_lines(P,{fx:70});
  K.band(P,{y:[FC_LO,FC_LO+.2],col:GREEN,fillA:.2,a:seg(u,10.2,11)});
  K.fn(P,R=>fc_r(R),{k:1,col:GOLD});
  const R=FC_RB-FC_STEP*ease(seg(u,2,4.4))+FC_STEP*ease(seg(u,5.6,7.8))+40*ease(seg(u,9,11.4))-40*ease(seg(u,12,14)),sa=seg(u,.6,1.2);
  const r0=fc_r(FC_RB),r1=fc_r(FC_R1),gk=seg(u,4.4,5.6);
  if(gk>0){K.hline(P,r1,{to:FC_R1,col:RED,solid:true,k:gk});K.hline(P,r0,{to:FC_RB,col:RED,solid:true,k:gk});
    K.gap(P,2,r0,r1,{col:RED,k:gk});K.dot(P,FC_R1,r1,{r:4,col:RED,a:gk});K.dot(P,FC_RB,r0,{r:4,col:RED,a:gk})}
  fc_supply(P,R,{a:sa});
  K.dot(P,R,fc_r(R),{pulse:t,a:sa});
  const dl=fc_rr(fc_r(R))-fc_rr(r0);
  K.slider(930,140,290,R/100,'準備の量（供給）',{val:R.toFixed(0),a:sa});
  K.num(1075,270,fc_r(R),{fmt:fc_f2,label:'市場の金利（％）',col:GOLD,size:56,a:sa});
  K.num(1075,400,dl,{fmt:fc_sg,label:FC_RB+' のときからの金利の動き',col:RED,size:48,a:sa});
  pill('フロア方式',1075,520,GOLD,{size:20,a:seg(u,5.6,6.4)});
  txt('付利が床になる',1075,562,17,INK,{w:700,a:seg(u,6,6.8)});
  if(seg(u,10.2,11)>0)txt('下限のそばに張りつく',P.X(82),P.Y(1.62),17,GREEN,{w:700,a:seg(u,10.2,11)});
  fc_note()},'cool');
cap(.5,5.2,'こんどは、準備が多い右の所で、10 動かす。');
cap(5.6,9.8,FC_STEP+' 減らしても、金利は '+fc_f2(Math.abs(FC_DB))+' しか動かない。');
cap(10.2,14.6,'もっとふやしても、金利は下限に張りつきます。');ev(2.2,'tick');ev(4.6,'tick');ev(9.4,'tick');ev(11.2,'ok');

// ============================================================ 9. フロア：付利を動かすと金利が動く
scene(14,'フロア：付利を動かすと、金利が動く',TAG,(u,d,t)=>{K.bg('grid',t);
  const lo=FC_LO+(FC_LO2-FC_LO)*ease(seg(u,2.6,6))-(FC_LO2-FC_LO)*ease(seg(u,9.6,12.4)),sa=seg(u,.6,1.2);
  const P=fc_plot(40,70,830,560);
  fc_lines(P,{lo});
  K.fn(P,R=>fc_r(R),{k:1,col:GOLD,dash:[7,5],lw:2,glow:false,a:.45});
  K.fn(P,R=>fc_r(R,lo),{k:1,col:GOLD});
  fc_supply(P,FC_RB,{a:sa});
  const r=fc_r(FC_RB,lo);
  K.dot(P,FC_RB,r,{pulse:t,a:sa});
  txt('準備は '+FC_RB+' のまま',P.X(FC_RB)+12,P.Y(3.3),16,BLUE,{al:'left',w:700,a:sa});
  K.slider(930,140,290,(lo-.5)/1.5,'付利（下限）',{val:lo.toFixed(2),col:GREEN,a:sa});
  K.num(1075,270,r,{fmt:fc_f2,label:'市場の金利（％）',col:GOLD,size:56,a:sa});
  K.num(1075,400,fc_rr(r)-fc_rr(fc_r(FC_RB)),{fmt:fc_sg,label:'付利 '+fc_f2(FC_LO)+' のときからの動き',col:RED,size:48,a:sa});
  pill('金利は、主に付利の設定で決まる',1075,520,GREEN,{size:17,a:seg(u,6.8,7.6)});
  fc_note()},'cool');
cap(.5,4.8,'こんどは、準備を '+FC_RB+' のまま動かさない。');
cap(5.2,9.8,'付利を上げると、床が上がり、金利も上がる。');
cap(10.2,13.6,'金利は、主に付利の設定で決まります。');ev(2.8,'tick');ev(6.4,'ok');ev(10,'tick');

// ============================================================ 10. 実務の目：左と右、枠の中の位置
scene(14,'同じ図の、左と右',TAG,(u,d,t)=>{K.bg('grid',t);
  const P=K.plot(60,70,1160,440,{xr:[0,100],yr:[.5,3.5],xt:[0,20,40,60,80,100],yt:[1,1.5,2,2.5,3],fy:v=>v.toFixed(1),xl:'準備の量（架空の単位）',yl:'短期の市場金利（％・架空）'});
  fc_lines(P,{});
  K.fn(P,R=>fc_r(R),{k:1,col:GOLD});
  const sL=seg(u,4.2,5)-seg(u,8.4,9),sR=seg(u,9,9.8)-seg(u,13,13.6);
  const items=(which,a)=>{
    if(which==='L'){fc_supply(P,FC_RA,{a});K.hline(P,fc_r(FC_L1),{to:FC_L1,col:RED,solid:true,a});K.hline(P,fc_r(FC_RA),{to:FC_RA,col:RED,solid:true,a});
      K.gap(P,2,fc_r(FC_RA),fc_r(FC_L1),{col:RED,a});K.dot(P,FC_L1,fc_r(FC_L1),{r:4,col:RED,a});
      K.dot(P,FC_RA,fc_r(FC_RA),{r:7,pulse:t,a,label:fc_f2(fc_r(FC_RA)),at:'r'});
      pill('準備 '+FC_L1+' → '+FC_RA+'：金利の動き '+fc_f2(Math.abs(FC_DA)),P.X(40),P.Y(2.45),TEAL,{size:19,a})}
    else{fc_supply(P,FC_RB,{a});K.dot(P,FC_R1,fc_r(FC_R1),{r:4,col:RED,a});K.gap(P,64,fc_r(FC_RB),fc_r(FC_R1),{col:RED,a});
      K.dot(P,FC_RB,fc_r(FC_RB),{r:7,pulse:t,a,label:fc_f2(fc_r(FC_RB)),at:'t'});
      pill('準備 '+FC_R1+' → '+FC_RB+'：金利の動き '+fc_f2(Math.abs(FC_DB)),P.X(76),P.Y(1.75),GREEN,{size:19,a})}};
  items('L',seg(u,.6,1.2));items('R',seg(u,1.2,1.8));
  if(sL>0){K.spot(P.X(18),P.Y(2.1),210,.62*sL);items('L',sL)}
  if(sR>0){K.spot(P.X(72),P.Y(1.2),250,.62*sR);items('R',sR)}
  const hy=540,by=612;
  txt('翌日物の金利は、上限と下限の間の、どこにいるか',640,hy,19,INK,{w:700,a:seg(u,1.8,2.6)});
  const bx=210,bw=860;
  rr(bx,by-8,bw,16,8,{fill:'rgba(147,160,181,.25)',stroke:DIM,lw:1.5,a:seg(u,2,2.8)});
  txt('下限 '+fc_f2(FC_LO),bx,by+30,16,GREEN,{al:'left',w:700,a:seg(u,2,2.8)});txt('上限 '+fc_f2(FC_UP),bx+bw,by+30,16,RED,{al:'right',w:700,a:seg(u,2,2.8)});
  [[FC_RA,seg(u,5.2,6),TEAL],[FC_RB,seg(u,10.2,11),GREEN]].forEach(m=>{const mx=bx+bw*fc_pos(m[0])/100;
    circ(mx,by,9,m[2],{a:m[1],glow:m[2]});
    txt('準備 '+m[0]+'：'+fc_f2(fc_r(m[0]))+'（位置 '+fc_pos(m[0]).toFixed(1)+'％）',mx+(m[0]===FC_RB?-6:0),by+(m[0]===FC_RB?-32:32),17,m[2],{w:700,a:m[1],al:m[0]===FC_RB?'left':'center'})});
  fc_note()},'cool');
cap(.5,4.4,'同じ 1 枚のグラフを、左と右で見くらべます。');
cap(4.8,8.8,'左は急。量しだいで、金利が大きく動く。');
cap(9.2,13.6,'右は平ら。金利は、下限のそばにとどまる。');ev(.8,'tick');ev(4.4,'whoosh');ev(9.2,'whoosh');

// ============================================================ 11. 床が漏れる
scene(15,'付利を受けられない先',TAG,(u,d,t)=>{K.bg('grid',t);
  const P=fc_plot(40,90,650,520);
  fc_lines(P,{fl:'left'});
  K.fn(P,R=>fc_r(R),{k:ease(seg(u,.3,1.6)),col:GOLD});
  const RM=55,ym=FC_LO-(FC_LO-FC_LEAK)*ease(seg(u,8.4,10.6)),ma=seg(u,8,8.6);
  K.node(1000,150,420,80,'付利を受ける先',{icon:'office',col:GREEN,sub:'預ければ、付利がつく',a:seg(u,2,2.8)});
  check(800,232,24,GREEN,seg(u,3.6,4.2));txt('付利より低くは貸さない',830,232,20,INK,{al:'left',w:700,a:seg(u,3.6,4.2)});
  txt('だから、付利が床になる',830,266,17,DIM,{al:'left',a:seg(u,4.6,5.2)});
  K.node(1000,350,420,80,'付利のない先',{icon:'office',col:RED,sub:'預けても、付利はつかない',a:seg(u,5.8,6.6)});
  K.cross(800,432,24,RED,seg(u,7,7.6));txt('下限より低く貸すことがあり得る',830,432,20,INK,{al:'left',w:700,a:seg(u,7,7.6)});
  if(ma>0){K.vline(P,RM,{to:ym,col:RED,solid:true,a:ma});
    K.dot(P,RM,ym,{r:7,col:RED,pulse:t,a:ma,label:'貸し金利の例 '+fc_f2(ym),at:'l'});
    arrow(P.X(RM)+26,P.Y(FC_LO)+6,P.X(RM)+26,P.Y(ym)-4,RED,{lw:3,a:ma})}
  if(u>8.6){const sp=seg(u,9.2,10)*(1-seg(u,11.6,12.4));K.spot(P.X(RM),P.Y(FC_LEAK),150,.42*sp);
    if(sp>0){K.dot(P,RM,ym,{r:7,col:RED,a:sp});line(P.X(RM)-70,P.Y(FC_LO),P.X(RM)+70,P.Y(FC_LO),GREEN,2.4,{a:sp})}}
  pill('架空の例：位置は説明用',900,600,GOLD,{size:17,a:seg(u,10.6,11.4)});
  fc_note()},'cool');
cap(.5,5.2,'付利が床になるのは、預ければ付利がつくから。');
cap(5.6,9.6,'付利を受けられない先は、その床の外にいる。');
cap(10,14.6,'そのため、下限より低く貸すことがあり得ます。');ev(2.2,'tick');ev(5.9,'tick');ev(8.6,'no');ev(11,'tick');

// ============================================================ 12. 吸収の取引で支える
scene(14,'床の外を支える、吸収の取引',TAG,(u,d,t)=>{K.bg('grid',t);
  const P=fc_plot(40,90,650,520);
  fc_lines(P,{fl:'left'});
  K.fn(P,R=>fc_r(R),{k:1,col:GOLD});
  const RM=55,ak=ease(seg(u,3,4.6)),ym=FC_LEAK+(FC_ABS-FC_LEAK)*ease(seg(u,5.6,7.4));
  K.hline(P,FC_ABS,{col:BLUE,k:ak,solid:true});
  txt('吸収の取引の金利  '+fc_f2(FC_ABS)+'（架空）',P.x1-10,P.Y(FC_ABS)+18,16,BLUE,{al:'right',w:700,a:seg(ak,.6,1)});
  txt('付利との上下の位置は、説明用の仮置き',P.x1-10,P.Y(FC_ABS)+44,14,DIM,{al:'right',a:seg(ak,.6,1)});
  K.vline(P,RM,{to:ym,col:RED,solid:true,a:seg(u,.4,1)});
  K.dot(P,RM,ym,{r:7,col:RED,pulse:t,a:seg(u,.4,1),label:'付利のない先の貸し金利',at:'l'});
  K.steps(990,335,290,[{label:'証券を売る',sub:'中央銀行'},{label:'資金を吸収',sub:'翌日物'},{label:'買い戻す約束',sub:'同じ証券'}],seg(u,4,9)*3,{vert:true,bw:320,h:70,t});
  txt('付利を受けられない先も、使える取引',990,128,18,INK,{w:700,a:seg(u,3.4,4.2)});
  pill('銀行にとっての付利と、同じ役割',990,568,GOLD,{size:18,a:seg(u,9.2,10)});
  K.stamp('床を支える',990,638,GREEN,seg(u,10.6,11.4),{size:30});
  fc_note()},'cool');
cap(.5,4.6,'そこで、床を支える手当てがあります。');
cap(5,9.6,'付利を受けられない先も使える、資金吸収の取引。');
cap(10,13.6,'この金利で預けられれば、安く貸す理由が小さい。');ev(3.4,'tick');ev(6.4,'up');ev(10.8,'ok');

// ============================================================ 13. 落とし穴
scene(16,'落とし穴：値・上限・図',TAG,(u,d,t)=>{K.bg('desk',t,{ground:false});
  // ① 付利と目標は、別のもの
  txt('① 値は、別のもの',40,110,28,GOLD,{al:'left',w:800,a:seg(u,.3,.9)});
  pill('付利の金利',115,240,GREEN,{size:22,a:seg(u,.8,1.4)});txt('≠',236,240,50,INK,{w:900,a:seg(u,1.6,2.2)});pill('目標の金利',350,240,GOLD,{size:22,a:seg(u,1.2,1.8)});
  ['同じ値の時期があっても、','名前も、決める目的も別。','システムでも、別の項目。'].forEach((s,i)=>txt(s,40,350+i*46,22,INK,{al:'left',a:seg(u,2.4+i*.8,3.2+i*.8)}));
  // ② フロアでも上限は残る
  txt('② フロアでも、上限は残る',470,110,28,GOLD,{al:'left',w:800,a:seg(u,5.8,6.4)});
  line(470,200,810,200,RED,3.5,{a:seg(u,6.4,7.2)});txt('上限（貸出の金利）',640,170,20,RED,{w:700,a:seg(u,6.4,7.2)});
  line(470,340,810,340,GREEN,3.5,{a:seg(u,6.8,7.6)});txt('下限（付利）',640,372,20,GREEN,{w:700,a:seg(u,6.8,7.6)});
  const da=seg(u,7.6,8.2);if(da>0){const pp=(t*.8)%1;ring(640,326,10+pp*24,GOLD,da*(1-pp)*.8,2);circ(640,326,8,GOLD,{a:da,glow:GOLD})}
  pill('金利は下限のそば',720,270,GOLD,{size:19,a:seg(u,8,8.8)});
  ['準備が潤沢でも、','常設の貸出の金利は','上限として続きます。'].forEach((s,i)=>txt(s,470,450+i*46,22,INK,{al:'left',a:seg(u,8.8+i*.7,9.5+i*.7)}));
  // ③ 図は架空
  txt('③ 図は、架空',880,110,28,GOLD,{al:'left',w:800,a:seg(u,11,11.6)});
  const Q=K.plot(880,150,340,240,{xr:[0,100],yr:[.5,3.5],xt:[],yt:[],grid:false,a:seg(u,11.2,11.8)});
  K.fn(Q,R=>fc_r(R),{k:ease(seg(u,11.6,13.4)),col:GOLD});
  ['実在の曲線の形も、','「潤沢」の境目も、','この図は示しません。'].forEach((s,i)=>txt(s,880,450+i*46,22,INK,{al:'left',a:seg(u,13+i*.5,13.6+i*.5)}));
  fc_note()},'tense');
cap(.5,5.4,'付利の値と、目標の値は、別のものです。');
cap(5.8,10.6,'フロアでも、上限は残ります。');
cap(11,15.6,'そして、この図の曲線は、架空の形です。');ev(1.6,'tick');ev(7,'tick');ev(8.2,'ok');ev(11.6,'tick');

// ============================================================ 14. まとめ
scene(12,'',TAG,(u,d,t)=>{K.bg('grid',t,{dim:.2});
  K.recap(u,['曲線と供給の線の交点が、市場の金利','コリドー：準備が少ない所で、量で導く','フロア：準備が潤沢で、付利が床をつくる','付利のない先の穴は、吸収の取引で支える'],{col:GOLD,step:1.5})},'bright');
cap(.5,5.8,'曲線と供給の線の交点が、市場の金利。');
cap(6.2,11.4,'左は量で導き、右は付利で支えます。');ev(.8,'tick');ev(2.3,'tick');ev(3.8,'tick');ev(5.3,'ok');

// ============================================================ 15. しめ
scene(14,'',TAG,(u,d,t)=>{endcard(u,t,'左は量で導き、右は付利で床をつくる。','しくみの説明であり、投資の助言ではありません');
  txt('数字はすべて架空の例です',640,440,20,DIM,{a:seg(u,2.4,3.2)})},'bright');
cap(.8,7.6,'量で導くか、付利で支えるか。数字は、すべて架空です。');ev(2,'big');
