// インプライド・ボラティリティとスキュー — 値段から逆算する「ゆれの大きさ」（指数オプション 第11章・第12章）
// 筋：架空の指数 X の 1 つの満期（残り 0.25 年）のオプションを最後まで追う。
//   σ は見えない → 値段から逆算（曲線と横線・二分法・往復の検算）→ 権利行使価格ごとに並べる（スキュー）
//   → 値段の言葉に直す → 資料の説明（理由は断定しない）→ 満期をまじえた表（サーフェス）
//   → ヒストリカルとの違い → 入力で変わる・求まらない場合 → 落とし穴
const TAG=['IV & SKEW','#B79CF2'];
const IV_VIO='#B79CF2';

// ---------------------------------------------------------------- 前提（画面の数字はすべてここから計算する）
const IV_S=1000,IV_K=1000,IV_R=.01,IV_T=.25,IV_MULT=1000;           // 原資産の値段、権利行使価格（ATM）、金利（年・連続複利）、残り期間（年）、乗数（円）
const IV_SIG=.20;                                                    // 基準のボラティリティ（年率）
const IV_MKT=45;                                                     // 例の「市場の値段」（コール・架空）
const IV_KS=[900,950,1000,1050,1100];                                // 権利行使価格の列
const IV_SK3=[24,22,20,18,16];                                       // 満期 3 か月（T＝0.25）の IV（％）。縦に読む＝スキュー
const IV_TERM=[[22,24,26],[20,22,24],[18,20,22],[16,18,20],[14,16,18]]; // 行＝権利行使価格、列＝満期 1・3・6 か月（IV ％）
const IV_MON=[1,3,6],IV_TM=[1/12,.25,.5];
const IV_CLOSE=[1000,1010,1005,1020,1015,1025];                      // 架空の終値 6 日分（ヒストリカルの例）

// 値段の計算（ブラック–ショールズ、配当なし）。s は σ（小数）。ty は 'call' か 'put'
// 校閲で変更：K.bs の累積分布は近似（誤差 1e-7 程度）で、σ＝21.25％ のコールが 43.575 をまたいで 43.58 と出ていた（正しくは 43.57）。
// 累積分布を erf の級数で計算し直す（|z|≦8 で十分な精度）。
const ivs_N=z=>{if(z>8)return 1;if(z<-8)return 0;const x=z/Math.SQRT2;let s=0,tm=x,n=0;while(Math.abs(tm)>1e-17*Math.max(1,Math.abs(s))&&n<400){s+=tm/(2*n+1);n++;tm*=-x*x/n}return .5*(1+2/Math.sqrt(Math.PI)*s)};
const ivs_bs=(Kx,s,ty,r,T)=>{T=T==null?IV_T:T;r=r==null?IV_R:r;const sq=Math.sqrt(T),d1=(Math.log(IV_S/Kx)+(r+s*s/2)*T)/(s*sq),d2=d1-s*sq,df=Math.exp(-r*T);
  return ty==='put'?Kx*df*ivs_N(-d2)-IV_S*ivs_N(-d1):IV_S*ivs_N(d1)-Kx*df*ivs_N(d2)};
// 横軸が σ（％）の「モデルの値段」の曲線。σ→0 のごく手前から描く
const ivs_curve=(sp,r)=>ivs_bs(IV_K,Math.max(sp,.3)/100,'call',r);
// 逆算（二分法）：値段 P に合う σ（小数）を、範囲 [lo,hi] を半分ずつにして探す。範囲の外なら NaN
function ivs_solve(P,Kx,ty,r,T,lo,hi){
  let a=lo==null?.0005:lo,b=hi==null?2:hi;
  const f=s=>ivs_bs(Kx,s,ty,r,T);
  if(!(f(a)<=P&&P<=f(b)))return NaN;
  for(let i=0;i<80;i++){const m=(a+b)/2;if(f(m)>P)b=m;else a=m}
  return(a+b)/2}
// 二分法の途中経過（画面に出す回数ぶん）。範囲は ％ で持つ
function ivs_steps(P,lo,hi,n){const rows=[];let a=lo,b=hi;
  for(let i=0;i<n;i++){const m=(a+b)/2,p=ivs_curve(m),up=p>P;rows.push({lo:a,hi:b,mid:m,p,up});if(up)b=m;else a=m}
  rows.push({lo:a,hi:b});return rows}
const ivs_typ=Kx=>Kx<IV_S?'put':'call';                              // 外側（OTM）のオプション。K＝S はコール
const ivs_pxK=(i,r)=>ivs_bs(IV_KS[i],IV_SK3[i]/100,ivs_typ(IV_KS[i]),r);   // 権利行使価格 i の「市場の値段」（IV の表から作った架空の値）
const IV_PX=IV_KS.map((k,i)=>ivs_pxK(i));
const IV_BACK=IV_KS.map((k,i)=>ivs_solve(IV_PX[i],k,ivs_typ(k))*100);       // 逆算で戻した IV（％）
const IV_FLAT=IV_KS.map(k=>ivs_bs(k,IV_SIG,ivs_typ(k)));                     // 平ら（σ＝20％）で計算した値段
const IV_C0=ivs_bs(IV_K,IV_SIG,'call'),IV_P0=ivs_bs(IV_K,IV_SIG,'put');     // 基準の例（σ＝20％）のコール・プットの値段
const IV_ROOT=ivs_solve(IV_MKT,IV_K,'call')*100;                             // 市場の値段 45.00 に合う σ（％）
const IV_LB=IV_S-IV_K*Math.exp(-IV_R*IV_T);                                  // σ→0 のときのコールの値段（モデルが出せる最小）
// ヒストリカル（過去の終値 → 日次の対数の変化 → 標本の標準偏差 → ×√252）
const IV_LR=IV_CLOSE.slice(1).map((c,i)=>Math.log(c/IV_CLOSE[i]));
const IV_MEAN=IV_LR.reduce((s,v)=>s+v,0)/IV_LR.length;
const IV_SD=Math.sqrt(IV_LR.reduce((s,v)=>s+(v-IV_MEAN)*(v-IV_MEAN),0)/(IV_LR.length-1));
const IV_HV=IV_SD*Math.sqrt(252)*100;

const ivs_f2=v=>v.toFixed(2);
const ivs_sg=v=>(v>0.0049?'+':v<-0.0049?K.MINUS:'')+Math.abs(v).toFixed(2);   // 符号つき 2 けた
const ivs_note=a=>txt('説明用の例（架空の指数 X）',1240,700,14,DIM,{al:'right',a:a==null?1:a});
const ivs_ps=r=>String(parseFloat((r*100).toFixed(1)));
const ivs_rg=v=>String(parseFloat(v.toFixed(2)));                              // 範囲の端（10・17.5・21.25・23.13）。真ん中の列と同じ桁

// 横軸が σ（％）の作図面（場面 4・5・12 で共通）
function ivs_sigPlot(px,py,w,h,a){return K.plot(px,py,w,h,{xr:[0,60],yr:[0,130],xt:[0,10,20,30,40,50,60],yt:[0,25,50,75,100,125],fx:v=>v+'％',xl:'ゆれの大きさ σ（年率）',yl:'モデルの値段（指数ポイント）',a:a==null?1:a})}

// ============================================================ 1. 題
scene(6,'',TAG,(u,d,t)=>{K.bg('grid',t);
  const P=K.plot(160,330,960,300,{xr:[880,1120],yr:[10,28],xt:[],yt:[],grid:false,frame:false,a:seg(u,.2,.8)});
  K.fn(P,()=>20,{k:ease(seg(u,.4,1.6)),col:BLUE,dash:[7,5],glow:false});
  K.pts(P,IV_KS.map((k,i)=>[k,IV_SK3[i]]),{k:ease(seg(u,1.4,3.4)),col:GOLD,smooth:true,dots:true});
  title('インプライド・ボラティリティとスキュー','値段から逆算する「ゆれの大きさ」',seg(u,.4,1.4),{y:190,size:50,k:'指数オプション'})},'cool');
cap(.6,5.6,'値段は見える。でも、ゆれの大きさは、見えません。');ev(.5,'ping');ev(3,'tick');

// ============================================================ 2. つかみ
scene(13,'値段は見える。σ は見えない',TAG,(u,d,t)=>{K.bg('grid',t);
  K.qa(u,['オプションの値段は見える。','でも「ゆれの大きさ」は見えない'],{sub:'値段から、さかのぼって求める',col:IV_VIO});
  const items=[['インプライド・ボラティリティ','値段から逆算した、ゆれの大きさ',IV_VIO],['スキュー','権利行使価格ごとの形',GOLD],['期間構造','満期ごとの形',TEAL]];
  items.forEach((it,i)=>{const a=seg(u,7.6+i*1.4,8.3+i*1.4),px=[250,690,1050][i];
    pill(it[0],px,590,it[2],{size:i?22:20,a});txt(it[1],px,632,18,INK,{a})})},'cool');
cap(.5,5.2,'値段は見える。でも、ゆれの大きさは見えない。');
cap(5.4,9.6,'そこで、値段から、さかのぼって求めます。');
cap(9.8,12.8,'名前は、インプライド・ボラティリティ。');ev(.5,'ping');ev(7.8,'tick');ev(9.2,'tick');ev(10.6,'tick');

// ============================================================ 3. 例の前提
scene(14,'最後まで追う、1 つの例',TAG,(u,d,t)=>{K.bg('paper',t);
  pill('説明用の例：架空の指数 X のコール・オプション',640,56,IV_VIO,{size:20,a:seg(u,.2,.8)});
  txt('前提（見える値）',60,112,20,INK,{al:'left',w:800,a:seg(u,.8,1.4)});
  K.table(50,140,{cols:[{label:'前提',w:270},{label:'値',w:190,al:'r'}],
    rows:[['原資産の値段 S',IV_S.toLocaleString('en-US')],['権利行使価格 K',IV_K.toLocaleString('en-US')],['金利 r（年・連続複利）',(IV_R*100)+'％'],['残りの期間 T',IV_T+' 年'],['配当','なし']],
    k:seg(u,1.4,5.2)*5,rowH:46,hdrH:42,size:19,col:IV_VIO,a:seg(u,1,1.6)});
  txt('ここまでは、市場で分かる値',280,452,18,GREEN,{a:seg(u,5.4,6.2)});
  txt('乗数 '+IV_MULT.toLocaleString('en-US')+' 円（1 ポイント ＝ '+IV_MULT.toLocaleString('en-US')+' 円）',280,490,16,DIM,{a:seg(u,5.4,6.2)});
  // 右：σ を入れると、値段が出る
  const base=560,sc=5.4;
  txt('σ を入れると、モデルの値段が出る',930,128,20,INK,{w:800,a:seg(u,5.8,6.6)});
  line(640,base,1230,base,'rgba(147,160,181,.7)',2,{a:seg(u,5.8,6.4)});
  [15,20,25].forEach((s,i)=>{const px=720+i*190,p=ivs_bs(IV_K,s/100,'call'),g=ease(seg(u,6.4+i*1.2,7.4+i*1.2)),hh=p*sc*g;
    rr(px-48,base-hh,96,hh,6,{fill:'rgba(183,156,242,.26)',stroke:IV_VIO,lw:2.5,a:g>0?1:0});
    K.mtxt(ivs_f2(p),px,base-hh/2,26,INK,{a:g});txt('σ ＝ '+s+'％',px,base+26,19,INK,{a:seg(u,6.2+i*1.2,6.8+i*1.2)})});
  const ml=seg(u,10.2,11);
  line(640,base-IV_MKT*sc,1230,base-IV_MKT*sc,GOLD,2.5,{dash:[8,6],a:ml});
  pill('市場の値段 '+ivs_f2(IV_MKT)+'（架空）',790,base-IV_MKT*sc-30,GOLD,{size:18,a:ml});
  ivs_note()},'cool');
cap(.5,5.2,'最後まで追う例です。架空の指数 X のコール。');
cap(5.4,10.2,'σ を入れると値段が出る。大きいほど、高い。');
cap(10.4,13.6,'値段が 45.00 なら、σ は？');ev(.6,'ping');ev(3,'tick');ev(7,'tick');ev(8.2,'tick');ev(9.4,'tick');ev(10.4,'ok');

// ============================================================ 4. 逆算：曲線と横線（つまみ 1）
scene(16,'値段の横線と、曲線の交点',TAG,(u,d,t)=>{K.bg('grid',t);
  const P=ivs_sigPlot(40,70,830,540);
  K.fn(P,s=>ivs_curve(s),{k:ease(seg(u,.3,2.2)),col:TEAL});
  const pm=IV_MKT-7*ease(seg(u,6,7.6))+17*ease(seg(u,8.6,10.8))-10*ease(seg(u,11.6,13.2));
  const iv=ivs_solve(pm,IV_K,'call')*100,sh=seg(u,2.4,3.2),dr=seg(u,3.4,4.4);
  K.hline(P,pm,{label:'市場の値段 '+ivs_f2(pm),col:GOLD,k:sh});
  K.vline(P,iv,{to:pm,solid:true,col:GREEN,k:dr});
  K.dot(P,iv,pm,{col:GREEN,r:7,pulse:t,a:dr});
  K.burst(P.X(IV_ROOT),P.Y(IV_MKT),seg(u,4.2,5)-seg(u,5,5.1),GREEN,{r0:16,r:30});
  txt('σ ＝ '+ivs_f2(iv)+'％',P.X(iv)+(iv>40?-56:56),P.y1-18,17,GREEN,{w:800,a:dr});
  const lg=seg(u,1.6,2.2)-seg(u,5,5.4);
  K.legend(920,150,[[TEAL,'モデルの値段（σ から計算）'],[GOLD,'市場の値段（架空）'],[GREEN,'合う σ']],{col:true,a:lg});
  const sa=seg(u,5.4,6);
  K.slider(930,150,290,(pm-20)/60,'市場の値段（架空）',{val:ivs_f2(pm),col:GOLD,a:sa});
  K.num(1075,290,iv,{fmt:ivs_f2,unit:'％',label:'合う σ（インプライド・ボラティリティ）',col:GREEN,size:56,a:dr});
  txt('モデルの線は右上がり',1075,400,18,TEAL,{w:700,a:seg(u,13.6,14.4)});
  txt('だから、交わる点は 1 つだけ',1075,432,18,TEAL,{w:700,a:seg(u,13.6,14.4)});
  pill('値段が高いほど、合う σ も大きい',455,650,GOLD,{size:19,a:seg(u,13.8,14.6)});
  ivs_note()},'cool');
cap(.5,5.4,'σ を横軸に、モデルの値段を描くと、右上がりの線。');
cap(5.6,10.6,'横線との交点が、合う σ。値段が動けば、σ も動く。');
cap(10.8,15.8,'線は右上がりだから、交わる点は 1 つだけ。');ev(1.2,'whoosh');ev(3,'tick');ev(4.3,'ok');ev(6.8,'tick');ev(9.6,'tick');ev(12.4,'tick');

// ============================================================ 5. 二分法
const IV_ST=ivs_steps(IV_MKT,10,40,6);
scene(15,'二分法：範囲を半分ずつに絞る',TAG,(u,d,t)=>{K.bg('grid',t);
  const P=ivs_sigPlot(40,70,630,540);
  K.fn(P,s=>ivs_curve(s),{k:1,col:TEAL});
  K.hline(P,IV_MKT,{label:'市場の値段 '+ivs_f2(IV_MKT),col:GOLD});
  const U0=1.6,DT=1.4,uu=Math.max(0,u-U0)/DT,i=Math.min(5,Math.floor(uu)),f=Math.min(1,uu-i);
  const A=IV_ST[i],B=IV_ST[i+1],sh=u<U0?0:ease(seg(f,.62,.92));
  const lo=A.lo+(B.lo-A.lo)*sh,hi=A.hi+(B.hi-A.hi)*sh,ba=seg(u,1,1.6);
  K.band(P,{x:[lo,hi],col:IV_VIO,fillA:.16,a:ba});
  if(u>=U0&&uu<6){const pa=seg(f,.0,.3);
    K.vline(P,A.mid,{solid:true,col:A.up?RED:GREEN,k:pa,to:A.p});
    K.dot(P,A.mid,A.p,{col:A.up?RED:GREEN,r:6,a:pa})}
  // 表（試した回だけ出す）
  const done=u<U0?0:Math.min(6,i+seg(f,.2,.5)),rows=IV_ST.slice(0,6).map(r=>[String(IV_ST.indexOf(r)+1),ivs_rg(r.lo)+'〜'+ivs_rg(r.hi),r.mid.toFixed(2),ivs_f2(r.p),r.up?'上の端を下げる':'下の端を上げる']);
  K.table(690,100,{cols:[{label:'回',w:44,al:'c'},{label:'範囲（％）',w:160,al:'r'},{label:'真ん中',w:90,al:'r'},{label:'値段',w:100,al:'r'},{label:'判定',w:170}],
    rows,k:done,rowH:46,hdrH:44,size:17,col:IV_VIO,mono:true,a:seg(u,.8,1.4),hl:u>=U0&&uu<6?[[i,-1,IV_VIO]]:[]});
  const ea=seg(u,10.6,11.4);
  K.num(970,478,hi-lo,{fmt:v=>v.toFixed(2),unit:'％ポイント',label:'いまの範囲の幅',col:IV_VIO,size:36,a:seg(u,1.6,2.2)});
  txt('1 回ごとに、幅は半分',970,528,20,INK,{w:800,a:seg(u,9,9.8)});
  txt('幅 30％ポイント → 10 回で '+(30/1024).toFixed(2)+'％ポイント',970,556,17,DIM,{a:seg(u,9.6,10.4)});
  K.num(970,632,IV_ROOT,{fmt:ivs_f2,unit:'％',label:'さらに絞ると、合う σ',col:GREEN,size:52,a:ea});
  ivs_note()},'cool');
cap(.5,5.2,'探し方は、二分法。範囲を決めて、真ん中を試す。');
cap(5.4,10.4,'真ん中の値段が高ければ上の端を下げ、安ければ下の端を上げる。');
cap(10.6,14.6,'1 回ごとに、幅は半分になります。');ev(1.2,'tick');ev(3,'tick');ev(4.4,'tick');ev(5.8,'tick');ev(7.2,'tick');ev(8.6,'tick');ev(11,'ok');

// ============================================================ 6. 往復の検算
scene(12,'往復して、もとに戻る',TAG,(u,d,t)=>{K.bg('grid',t);
  txt('σ ＝ '+(IV_SIG*100)+'％ から値段を出し、値段から σ を逆算する',640,52,22,INK,{w:800,a:seg(u,.2,.8)});
  [[IV_C0,'コール',0],[IV_P0,'プット',1]].forEach(([p,nm,r])=>{
    const y=215+r*200,b=2.2+r*3.4,ty=r?'put':'call',back=ivs_solve(p,IV_K,ty)*100,a1=seg(u,b-1.4,b-.8),a2=seg(u,b-.6,b);
    rr(70,y-52,270,104,14,{fill:'rgba(8,16,30,.94)',stroke:IV_VIO,lw:3,glow:IV_VIO,blur:14,a:a1});
    txt('見えない値（入れる）',205,y-30,16,DIM,{a:a1});K.mtxt('σ ＝ '+ivs_f2(IV_SIG*100)+'％',205,y+8,30,INK,{a:a1});
    rr(560,y-52,300,104,14,{fill:'rgba(8,16,30,.94)',stroke:GOLD,lw:3,glow:GOLD,blur:14,a:a2});
    txt(nm+'の値段（モデル）',710,y-30,16,DIM,{a:a2});K.mtxt(ivs_f2(p),710,y+8,34,GOLD,{a:a2});
    K.link([[350,y-20],[550,y-20]],GOLD,{k:seg(u,b-1,b),arrow:1});
    txt('モデルで計算',450,y-44,17,GOLD,{a:seg(u,b-1,b-.4)});
    K.link([[550,y+22],[350,y+22]],GREEN,{k:seg(u,b+.4,b+1.4),arrow:1});
    txt('二分法で逆算',450,y+50,17,GREEN,{a:seg(u,b+.4,b+1)});
    K.num(1050,y,back,{fmt:ivs_f2,unit:'％',label:'逆算した σ',col:GREEN,size:52,a:seg(u,b+1.2,b+1.8)});
    check(1186,y-6,26,GREEN,seg(u,b+1.8,b+2.3))});
  pill('パリティが成り立つ値段なら、コールとプットで同じ σ',640,650,IV_VIO,{size:19,a:seg(u,9,9.8)});
  ivs_note()},'cool');
cap(.5,5,'σ から値段を出し、逆算すると、もとの σ に戻る。');
cap(5.2,11,'コールでも、プットでも、同じ σ になります。');ev(2.3,'tick');ev(4,'ok');ev(5.7,'tick');ev(7.4,'ok');

// ============================================================ 7. 権利行使価格ごとに並べる → スキュー
scene(17,'権利行使価格ごとに、σ を逆算する',TAG,(u,d,t)=>{K.bg('grid',t);
  const P=K.plot(600,70,650,540,{xr:[880,1120],yr:[10,30],xt:IV_KS,yt:[10,15,20,25,30],fx:v=>v.toLocaleString('en-US'),fy:v=>v+'％',xl:'権利行使価格 K',yl:'逆算した σ（年率）'});
  K.fn(P,()=>IV_SIG*100,{k:ease(seg(u,.8,2)),col:BLUE,dash:[7,5],glow:false});
  K.vline(P,IV_S,{label:'S ＝ '+IV_S.toLocaleString('en-US'),col:DIM,k:seg(u,1,2)});
  const R0=3,RD=1.4,n=Math.max(0,Math.min(5,(u-R0)/RD)),cur=Math.min(4,Math.floor(n));
  const rows=IV_KS.map((k,i)=>[k.toLocaleString('en-US'),ivs_typ(k)==='put'?'プット':'コール',ivs_f2(IV_PX[i]),ivs_f2(IV_BACK[i])+'％']);
  K.table(30,110,{cols:[{label:['権利行使','価格 K'],w:110,al:'r'},{label:'種類',w:90,al:'c'},{label:['市場の値段','（架空）'],w:130,al:'r'},{label:['逆算した','σ'],w:130,al:'r'}],
    rows,k:seg(u,R0-.4,R0+5*RD)*5,rowH:52,hdrH:56,size:19,col:IV_VIO,mono:true,a:seg(u,2,2.6),hl:(u>R0&&u<R0+5*RD)?[[cur,-1,IV_VIO]]:[]});
  txt('架空の IV から作った値段の表',280,456,17,DIM,{a:seg(u,2.6,3.2)});
  const vis=IV_KS.map((k,i)=>seg(u,R0+i*RD+.5,R0+i*RD+1.1));
  const m=vis.filter(v=>v>.5).length;
  if(m>=2)K.pts(P,IV_KS.slice(0,m).map((k,i)=>[k,IV_BACK[i]]),{col:GOLD,smooth:false,lw:2.4});
  IV_KS.forEach((k,i)=>K.dot(P,k,IV_BACK[i],{col:GOLD,r:7,a:vis[i]}));
  const ga=seg(u,11.4,12.2);
  K.gap(P,900,IV_SIG*100,IV_BACK[0],{label:ivs_sg(IV_BACK[0]-IV_SIG*100),k:ga,col:RED});
  K.gap(P,1100,IV_SIG*100,IV_BACK[4],{label:ivs_sg(IV_BACK[4]-IV_SIG*100),k:ga,col:GREEN});
  K.legend(P.x0+16,P.y1-62,[[BLUE,'前提どおりなら（σ が一定）',{dash:[7,5]}],[GOLD,'値段から逆算した σ']],{col:true,a:seg(u,1.6,2.4)});
  K.stamp('スキュー',P.X(1070),P.Y(26.4),IV_VIO,seg(u,12.4,13.2),{size:34});
  pill('右下がり ＝ 低い権利行使価格ほど、σ が高い',910,650,GOLD,{size:19,a:seg(u,13.4,14.2)});
  pill('両端が高い形は「笑顔（スマイル）」',420,650,TEAL,{size:19,a:seg(u,15,15.8)});
  ivs_note()},'cool');
cap(.5,4.6,'前提なら、σ はどの権利行使価格でも同じはず。');
cap(4.8,11,'値段を 1 本ずつ逆算して、点を打ちます。');
cap(11.2,16.6,'点は横一列にならず、低い側ほど高い。これがスキュー。');ev(1.2,'tick');ev(3.4,'tick');ev(4.8,'tick');ev(6.2,'tick');ev(7.6,'tick');ev(9,'tick');ev(12.6,'big');

// ============================================================ 8. 値段の言葉に直す
scene(15,'同じ形を、値段の言葉で',TAG,(u,d,t)=>{K.bg('paper',t);
  txt('同じ満期・同じ権利行使価格。ちがうのは、使う σ だけ',640,50,22,INK,{w:800,a:seg(u,.2,.8)});
  K.legend(150,84,[[BLUE,'σ ＝ '+(IV_SIG*100)+'％（平ら）で計算'],[IV_VIO,'その権利行使価格の σ で計算']],{a:seg(u,.6,1.2)});
  const rowsI=[0,1,3,4],sc=21,bx=300;
  rowsI.forEach((ri,j)=>{const y=190+j*118,b=1.6+j*2.2,g=ease(seg(u,b,b+1.2)),ty=ivs_typ(IV_KS[ri]),ps=IV_PX[ri],pf=IV_FLAT[ri],df=Math.round((Math.round(ps*100)-Math.round(pf*100)))/100;
    txt('K ＝ '+IV_KS[ri].toLocaleString('en-US')+'（'+(ty==='put'?'プット':'コール')+'）',60,y,20,INK,{al:'left',w:800,a:seg(u,b-.3,b+.3)});
    txt('σ ＝ '+IV_SK3[ri]+'％',60,y+28,17,DIM,{al:'left',a:seg(u,b-.3,b+.3)});
    rr(bx,y-34,pf*sc*g,28,5,{fill:'rgba(127,168,245,.30)',stroke:BLUE,lw:2});
    rr(bx,y+2,ps*sc*g,28,5,{fill:'rgba(183,156,242,.30)',stroke:IV_VIO,lw:2});
    K.mtxt(ivs_f2(pf),bx+pf*sc*g+10,y-20,18,BLUE,{al:'left',a:g});
    K.mtxt(ivs_f2(ps),bx+ps*sc*g+10,y+16,18,IV_VIO,{al:'left',a:g});
    const da=seg(u,b+1.2,b+1.9);
    K.num(1100,y,df,{fmt:ivs_sg,label:'差（その σ − 平ら）',col:df>0?GREEN:RED,size:44,a:da});
    txt('1 枚で '+(df<0?K.MINUS:'+')+Math.round(Math.abs(df)*IV_MULT).toLocaleString('en-US')+' 円',1100,y+44,15,DIM,{a:da})});
  pill('1 つの σ では、全部の値段を同時に説明できない',640,660,IV_VIO,{size:20,a:seg(u,11.6,12.4)});
  ivs_note()},'cool');
cap(.5,5.4,'値段の言葉で見ます。σ を 20％ に固定すると？');
cap(5.6,10.4,'低い側のプットは、平らな場合より、高い値段。');
cap(10.6,14.6,'1 つの σ では、全部の値段を説明できません。');ev(1.8,'tick');ev(4,'tick');ev(6.2,'tick');ev(8.4,'tick');ev(12,'ok');

// ============================================================ 9. 資料の説明：なぜ、この形か（断定しない）
scene(14,'形の理由は、資料の説明の範囲で',TAG,(u,d,t)=>{K.bg('desk',t,{ground:false});
  const P=K.plot(40,90,640,520,{xr:[800,1200],yr:[-130,130],xt:[800,900,1000,1100,1200],yt:[-100,0,100],fx:v=>v.toLocaleString('en-US'),xl:'満期の指数',yl:'持ち主の損益（指数ポイント）',zero:true});
  const legs=[{type:'under',side:1,strike:IV_S},{type:'put',side:1,strike:900,prem:IV_PX[0]},{type:'call',side:-1,strike:1100,prem:IV_PX[4]}];
  K.payoff(P,legs,{k:ease(seg(u,1,3.6))});
  K.vline(P,900,{label:'プットを買う K ＝ 900',col:TEAL,k:seg(u,3,3.8),at:'b'});
  K.vline(P,1100,{label:'コールを売る K ＝ 1,100',col:RED,k:seg(u,4,4.8),at:'b'});
  const rx=720,a1=seg(u,2.4,3.2),a2=seg(u,5,5.8),a3=seg(u,6.6,7.4),a4=seg(u,8.8,9.6);
  txt('資料の説明（原因を断定しない）',rx,100,22,IV_VIO,{al:'left',w:800,a:seg(u,.4,1)});
  txt('株式・指数などのオプションでは、',rx,150,18,INK,{al:'left',a:a1});
  txt('低い権利行使価格の側の IV が高い形が、',rx,180,18,INK,{al:'left',a:a1});
  txt('主な形とされる',rx,210,18,INK,{al:'left',a:a1});
  txt('資産を持つ人が、売らずに守る組み合わせ（カラー）',rx,250,19,GOLD,{al:'left',w:800,a:a2});
  txt('① 低い側のプットを買う',rx,290,19,TEAL,{al:'left',a:a2});
  txt('② 高い側のコールを売る',rx,324,19,RED,{al:'left',a:a2});
  txt('→ 低い側のプットへの持続的な需要と、',rx,392,18,INK,{al:'left',a:a3});
  txt('　 高い側のコールの供給を生む、という説明',rx,422,18,INK,{al:'left',a:a3});
  pill('「見られる」「傾向がある」という話',rx+230,500,GOLD,{size:18,a:a4});
  pill('将来の形や、値段の向きの予測ではない',rx+230,548,RED,{size:18,a:seg(u,10.2,11)});
  ivs_note()},'tense');
cap(.5,5,'形の理由は、資料の説明の範囲で。断定はしません。');
cap(5.2,10.4,'資産を持つ人が、プットを買い、コールを売る、という説明。');
cap(10.6,13.6,'見られる傾向で、予測ではない。');ev(1.6,'tick');ev(3.4,'tick');ev(5.2,'tick');ev(6.8,'tick');ev(9,'tick');

// ============================================================ 10. サーフェス：縦に読む、横に読む
scene(15,'サーフェス：縦に読む、横に読む',TAG,(u,d,t)=>{K.bg('grid',t);
  const lo=14,hi=26,vals=IV_TERM.map(r=>r.map(v=>(v-lo)/(hi-lo)));
  const hc=u<7.6?IV_KS.map((k,i)=>[i,1]):(u<8.2?[]:[[2,0],[2,1],[2,2]]);
  txt('架空の IV の表（権利行使価格 × 満期）',330,56,20,INK,{w:800,a:seg(u,.2,.8)});
  const H=K.heat(60,100,520,420,vals,{rows:IV_KS.map(k=>k.toLocaleString('en-US')),cols:['1 か月','3 か月','6 か月'],fmt:(v,i,j)=>IV_TERM[i][j]+'％',k:seg(u,.5,3),hl:seg(u,3.4,3.8)>.5?hc:[],bar:true,lo:'IV 小',hi:'IV 大'});
  txt('権利行使価格 K',58,84,15,DIM,{al:'left',a:seg(u,1,1.6)});
  const sk=seg(u,3.4,4)-seg(u,7.6,8.2),tm=seg(u,8.2,8.8);
  // 右：縦に読む＝スキュー
  if(sk>0){const P=K.plot(650,100,590,420,{xr:[880,1120],yr:[10,30],xt:IV_KS,yt:[10,15,20,25,30],fx:v=>v.toLocaleString('en-US'),fy:v=>v+'％',xl:'権利行使価格 K',yl:'IV（年率）',a:sk});
    [[0,BLUE,'1 か月',.55],[2,GREEN,'6 か月',.55],[1,GOLD,'3 か月（縦に読む）',1]].forEach(([c,col,lb,al])=>K.pts(P,IV_KS.map((k,i)=>[k,IV_TERM[i][c]]),{k:ease(seg(u,3.8+(c===1?0:.6),5.4)),col,dots:true,lw:c===1?3.2:2,a:al}));
    K.legend(P.x1-250,P.y0+10,[[BLUE,'満期 1 か月'],[GOLD,'満期 3 か月'],[GREEN,'満期 6 か月']],{col:true,a:sk})}
  // 右：横に読む＝期間構造
  if(tm>0){const P=K.plot(650,100,590,420,{xr:[0,7],yr:[10,30],xt:[1,3,6],yt:[10,15,20,25,30],fx:v=>v+' か月',fy:v=>v+'％',xl:'満期',yl:'IV（年率）・K ＝ 1,000',a:tm});
    K.pts(P,IV_MON.map((m,j)=>[m,IV_TERM[2][j]]),{k:ease(seg(u,8.8,10.6)),col:TEAL,dots:true,lw:3.2,labels:IV_MON.map((m,j)=>IV_TERM[2][j]+'％')})}
  if(u<7.6)pill('縦に読む ＝ スキュー（同じ満期で、形を見る）',640,590,GOLD,{size:19,a:seg(u,5.6,6.4)});
  else pill('横に読む ＝ 期間構造（同じ権利行使価格で、満期を見る）',640,590,TEAL,{size:19,a:seg(u,10.6,11.4)});
  pill('サーフェス ＝ 権利行使価格 × 満期 の表',640,648,IV_VIO,{size:20,a:seg(u,12.2,13)});
  txt('形も値も架空',1240,700,14,DIM,{al:'right'})},'cool');
cap(.5,5,'権利行使価格と満期の表を、サーフェスと呼びます。');
cap(5.2,9.8,'縦に読むと、スキュー。同じ満期で、形を見ます。');
cap(10,14.6,'横に読むと、期間構造。満期ごとの並びです。');ev(1.2,'tick');ev(4,'tick');ev(8.4,'tick');ev(12.4,'ok');

// ============================================================ 11. ヒストリカルとの違い
scene(13,'過去から計算するか、いまの値段から逆算するか',TAG,(u,d,t)=>{K.bg('paper',t);
  txt('過去の終値から（ヒストリカル）',330,60,21,BLUE,{w:800,a:seg(u,.2,.8)});
  txt('いまの値段から（インプライド）',960,60,21,IV_VIO,{w:800,a:seg(u,.2,.8)});
  line(640,90,640,640,'rgba(147,160,181,.35)',2,{dash:[6,8],a:seg(u,.4,1)});
  const P=K.plot(40,96,570,270,{xr:[.5,6.5],yr:[995,1030],xt:[1,2,3,4,5,6],yt:[1000,1010,1020,1030],fx:v=>v+' 日目',fy:v=>v.toLocaleString('en-US'),xl:'日',yl:'終値（架空）',a:seg(u,.4,1)});
  K.pts(P,IV_CLOSE.map((c,i)=>[i+1,c]),{k:ease(seg(u,1,3)),col:BLUE,dots:true});
  const b1=seg(u,3.4,4.2),b2=seg(u,5,5.8);
  K.mtxt('日次の対数の変化の標準偏差（標本）  '+(IV_SD*100).toFixed(3)+'％',60,412,19,INK,{al:'left',a:b1});
  K.mtxt('× √252（年率にする）',60,446,19,DIM,{al:'left',a:b2});
  K.num(330,580,IV_HV,{fmt:ivs_f2,unit:'％',label:'ヒストリカル・ボラティリティ',col:BLUE,size:56,a:b2});
  // 右
  K.node(960,150,300,80,'コールの値段 '+ivs_f2(IV_MKT),{col:GOLD,sub:'いまの市場の値段（架空）',a:seg(u,4,4.8)});
  K.link([[960,194],[960,262]],IV_VIO,{k:seg(u,4.8,5.6),arrow:1});
  K.node(960,306,300,80,'モデルを逆に解く',{col:IV_VIO,sub:'二分法',a:seg(u,5.2,6)});
  K.link([[960,350],[960,450]],IV_VIO,{k:seg(u,6,6.8),arrow:1});
  K.num(960,580,IV_ROOT,{fmt:ivs_f2,unit:'％',label:'インプライド・ボラティリティ',col:IV_VIO,size:56,a:seg(u,6.8,7.6)});
  pill('別の量。差を、高い・低いの判定に使わない',640,654,GOLD,{size:19,a:seg(u,9,9.8)});
  txt('252 は、年の営業日の簡略の定数',60,478,15,DIM,{al:'left',a:b2});
  ivs_note()},'cool');
cap(.5,4.6,'過去の終値から計算するのが、ヒストリカル。');
cap(4.8,8.6,'いまの値段から逆算するのが、インプライド。');
cap(8.8,12.6,'別の量です。差で、高い・低いは判定しません。');ev(1.6,'tick');ev(5.4,'ok');ev(7.2,'ok');

// ============================================================ 12. 実務の目：入力で変わる・求まらない場合
scene(17,'逆算の前提を、記録しておく',TAG,(u,d,t)=>{K.bg('grid',t);
  const P=ivs_sigPlot(40,70,830,540);
  const r=IV_R-.01*ease(seg(u,2.4,4.2))+.03*ease(seg(u,5,6.8))-.02*ease(seg(u,7.4,9)),pm=IV_MKT-(IV_MKT-1.5)*ease(seg(u,10.8,13));
  const lb=IV_S-IV_K*Math.exp(-r*IV_T);
  K.fn(P,s=>ivs_curve(s,r),{k:ease(seg(u,.3,1.6)),col:TEAL});
  K.hline(P,pm,{label:'市場の値段 '+ivs_f2(pm),col:GOLD,k:seg(u,1.2,1.9)});
  const iv=ivs_solve(pm,IV_K,'call',r)*100,ok=!isNaN(iv),da=seg(u,1.9,2.6);
  if(ok){K.vline(P,iv,{to:pm,solid:true,col:GREEN,k:da});K.dot(P,iv,pm,{col:GREEN,r:7,pulse:t,a:da})}
  const la=seg(u,10,10.8);
  if(la>0){const Q=K.plot(P.x0+44,P.y0+30,330,250,{xr:[0,3],yr:[0,6],xt:[0,1,2,3],yt:[0,2,4,6],fx:v=>v+'％',xl:'σ（拡大）',yl:'値段（拡大）',a:la});
    K.fn(Q,s=>ivs_curve(s,r),{k:1,col:TEAL,lw:2.4});
    K.hline(Q,lb,{label:'下限 '+ivs_f2(lb),col:RED,a:la});
    if(pm<5.5){K.hline(Q,pm,{col:GOLD,a:la});K.mtxt('市場 '+ivs_f2(pm),Q.x1-8,Q.Y(pm)+16,16,GOLD,{al:'right',w:700,a:la})}
    txt('下限 ＝ σ を 0 に近づけたときの値段',Q.x0,Q.y1+80,15,DIM,{al:'left',a:la})}
  K.slider(930,150,290,r/.03,'金利 r の入れ方（年）',{val:ivs_ps(r)+'％',col:BLUE,a:seg(u,1.6,2.2)});
  if(ok)K.num(1075,290,iv,{fmt:ivs_f2,unit:'％',label:'逆算した σ',col:GREEN,size:56,a:da});
  else{txt('求まらない',1075,292,44,RED,{w:900,glow:RED});txt('逆算した σ',1075,244,16,DIM)}
  [[0,4.2],[.01,1.9],[.03,6.8]].forEach(([rr0,ts],j)=>{const y=416+j*34,aa=seg(u,ts,ts+.6)*(1-seg(u,10.2,10.8));
    K.mtxt('金利 '+ivs_ps(rr0)+'％ → '+ivs_f2(ivs_solve(IV_MKT,IV_K,'call',rr0)*100)+'％',930,y,19,INK,{al:'left',a:aa})});
  txt('同じ値段 '+ivs_f2(IV_MKT)+' でも、入力で σ が変わる',1075,384,16,DIM,{a:seg(u,4.2,5)*(1-seg(u,10.2,10.8))});
  K.stamp('交わらない',P.X(40),P.Y(112),RED,seg(u,13,13.8),{size:36});
  pill('下限より小さい値段の扱いは、仕様として決める',455,650,GOLD,{size:19,a:seg(u,14.2,15)});
  ivs_note()},'cool');
cap(.5,5,'金利の入れ方を変えると、同じ値段でも σ が変わる。');
cap(5.2,9.6,'配当や満期の入れ方でも、同じことが起きます。');
cap(10,13.5,'値段が下限より小さいと、σ は求まりません。');
cap(13.7,16.6,'扱いは、仕様として決めます。');ev(1.9,'ok');ev(3.6,'tick');ev(6.2,'tick');ev(8.4,'tick');ev(13,'no');

// ============================================================ 13. 落とし穴
scene(14,'落とし穴：予測ではない、向きではない、判定ではない',TAG,(u,d,t)=>{K.bg('desk',t,{ground:false});
  const C=[
    {n:'1',t:'予測そのものではない',c:IV_VIO,ls:['モデルの前提のもとで','値段から逆算した値','リスクの対価も含みうる']},
    {n:'2',t:'大きい ≠ 上がる',c:GOLD,ls:['変動の大きさ（年率）で、','向きは表さない','買い手の損は、払った値段まで']},
    {n:'3',t:'高い・低いの判定にしない',c:TEAL,ls:['ヒストリカルとの差も、','スキューの形も、前提と','市場の違いの表れ']}];
  C.forEach((c,i)=>{const px=40+i*410,a=seg(u,.6+i*3.4,1.4+i*3.4);
    card(px,110,380,340,c.c,a);
    K.badge(c.n,px+46,164,c.c,{r:22,fill:true,a});
    txt(c.t,px+80,164,22,c.c,{al:'left',w:800,a});
    c.ls.forEach((l,j)=>txt(l,px+36,246+j*58,21,INK,{al:'left',a:seg(u,1.2+i*3.4+j*.35,1.9+i*3.4+j*.35)}))});
  txt('売り手は、受け取った値段を超える損が出ることがある',640,510,20,RED,{w:700,a:seg(u,6.6,7.4)});
  pill('形は、時期や原資産で変わりうる。数字はすべて架空',640,580,IV_VIO,{size:19,a:seg(u,11,11.8)});
  ivs_note()},'tense');
cap(.5,5,'1 つめ。IV は、予測そのものではありません。');
cap(5.2,9.6,'2 つめ。大きいことは、上がることではない。');
cap(9.8,13.6,'3 つめ。高い・低いの判定には使いません。');ev(1.2,'tick');ev(4.6,'tick');ev(8,'tick');ev(11.2,'ok');

// ============================================================ 14. まとめ
scene(12,'',TAG,(u,d,t)=>{K.bg('grid',t,{dim:.2});
  K.recap(u,['値段は見える。σ は、逆算で求める','値段が高いほど、合う σ も大きい','形が、スキュー。満期をまじえると、サーフェス','予測ではなく、モデルの前提のもとの値'],{col:IV_VIO,step:1.5})},'bright');
cap(.5,5.6,'σ は値段から逆算する。形が、スキューです。');
cap(6,11.4,'満期をまじえると、サーフェス。予測ではありません。');ev(.8,'tick');ev(2.3,'tick');ev(3.8,'tick');ev(5.3,'ok');

// ============================================================ 15. しめ
scene(14,'',TAG,(u,d,t)=>{endcard(u,t,'値段から、ゆれの大きさを読む。','しくみの説明であり、投資の助言ではありません');
  txt('数字はすべて架空の例です',640,440,20,DIM,{a:seg(u,2.4,3.2)})},'bright');
cap(.8,7,'値段から逆算して、ゆれの大きさを読む。');ev(2,'big');
