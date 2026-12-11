// 量的緩和と保有資産の縮小 — 中央銀行の貸借対照表が、ふくらみ、しぼむ（金利と国債 第17章。第13章も参考）
// 筋：架空の中央銀行 X と、架空の銀行 A の 2 枚の貸借対照表を、同じ縮尺で最後まで追う。
//   買い入れ（資産の国債と負債の当座預金が同時にふえる）→ 毎月続く → 満期（政府の口座を通って、国債と当座預金が減る）
//   → 再投資する／しない → 割合で動かす → 上限で動かす → 予定額を減らす → 売るのとは別 → 実務 → 落とし穴
const TAG=['QE / QT',GOLD];

// ---------------------------------------------------------------- 前提（画面の数字はすべてここから計算する。単位：兆円、すべて架空）
const QT_SC=4;                                    // 1 兆円あたりの画面の px（2 枚の表、全場面で同じ縮尺）
const QT_S0={bond:80,loan:20,note:30,res:55,gov:5,oth:10};    // 中央銀行 X（本文の例）：国債 80／貸付金 15＋その他 5｜銀行券 30／当座預金 55／政府預金 5／その他の負債 5＋純資産 5
const QT_B0={bond:20,res:10,loan:70,dep:90,cap:10};           // 銀行 A：国債 20／当座預金 10／貸出 70｜預金 90／資本 10
const QT_BUY=10;                                  // 1 回の買い入れ（本文の例）
const QT_OPS=[2,4];                               // 買い入れの月（2 か月に 1 回）
const QT_NBUY=QT_OPS.length;
const QT_MAT=24,QT_MM=QT_MAT/12;                  // 12 か月で満期になる額（月あたり 2）
const QT_CAPS=[3.0,2.5,2.0,1.5,1.0,.5];           // 四半期ごとの、月の買い入れ予定額（説明用）
const qt_A=s=>s.bond+s.loan,qt_L=s=>s.note+s.res+s.gov+s.oth;
const qt_ok=(s,n)=>{if(Math.abs(qt_A(s)-qt_L(s))>1e-9)throw new Error('貸借が合わない：'+n);return s};
const qt_buy=(s,n)=>Object.assign({},s,{bond:s.bond+n,res:s.res+n});                 // 買い入れ：国債 ＋n、当座預金 ＋n
const qt_collect=(s,n)=>Object.assign({},s,{res:s.res-n,gov:s.gov+n});                // 当座預金 → 政府預金
const qt_pay=(s,n)=>Object.assign({},s,{bond:s.bond-n,gov:s.gov-n});                 // 満期の元本：国債 －n、政府預金 －n
const qt_sell=(b,n)=>Object.assign({},b,{bond:b.bond-n,res:b.res+n});                // 銀行 A：国債 → 当座預金
const QT_S1=qt_ok(qt_buy(QT_S0,QT_BUY),'S1');                                         // 1 回の買い入れのあと
const QT_P=qt_ok(qt_buy(QT_S0,QT_BUY*QT_NBUY),'P');                                   // 買い入れを終えたあと（国債 100）
const QT_PA=qt_ok(qt_collect(QT_P,QT_MAT),'PA');                                      // 満期 24：政府が集める
const QT_PB=qt_ok(qt_pay(QT_PA,QT_MAT),'PB');                                         // 満期 24：政府の口座から払う
const QT_BR=qt_ok(qt_buy(QT_P,-QT_MAT),'BR');                                         // 差し引き（再投資しない）
const QT_B1=qt_sell(QT_B0,QT_BUY);
if(qt_A(qt_ok(QT_S0,'S0'))!==100||QT_B0.bond+QT_B0.res+QT_B0.loan!==100||QT_B0.dep+QT_B0.cap!==100||QT_B1.bond+QT_B1.res+QT_B1.loan!==100)throw new Error('例の前提が合わない');
const QT_HOLD=QT_P.bond;                                                              // 100
const qt_after=(r)=>QT_HOLD-QT_MAT*(1-r);                                              // 再投資の割合 r のときの 12 か月後の国債
const qt_runoff=(cap)=>Math.min(cap,QT_MM)*12;                                         // 上限 cap（月）のときの、12 か月で再投資しない額
const qt_note=a=>txt('説明用の例（架空・単位：兆円）',1240,700,14,DIM,{al:'right',a:a==null?1:a});
const QT_COL={bond:GOLD,loan:BLUE,note:'#8C9BC4',res:TEAL,gov:GREEN,oth:DIM};
function qt_a(c,al){const h=[parseInt(c.slice(1,3),16),parseInt(c.slice(3,5),16),parseInt(c.slice(5,7),16)];return 'rgba('+h[0]+','+h[1]+','+h[2]+','+al+')'}

// 中央銀行 X の表（a→b を k で動かす）。大きい表なので、先に描く
function qt_cbT(px,py,title,a,b,k,o){o=o||{};const f=(key,name)=>{const e={name,v:a[key],col:QT_COL[key]};if(b&&b[key]!==a[key])e.to=b[key];return e};
  return K.tacct(px,py,o.w||520,600,{title,left:[f('bond','国債'),f('loan','貸付金・その他')],right:[f('note','銀行券'),f('res','当座預金'),f('gov','政府預金'),f('oth','その他・純資産')]},{k,scale:QT_SC,a:o.a})}
// 銀行 A の表
function qt_bkT(px,py,title,a,b,k,o){o=o||{};const f=(key,name,col)=>{const e={name,v:a[key],col};if(b&&b[key]!==a[key])e.to=b[key];return e};
  return K.tacct(px,py,o.w||520,600,{title,left:[f('bond','国債',GOLD),f('res','当座預金',TEAL),f('loan','貸出',BLUE)],right:[f('dep','預金','#8C9BC4'),f('cap','資本',DIM)]},{k,scale:QT_SC,a:o.a})}
// 手順の札（満期の場面）
function qt_step(px,py,w,h,n,head,lines,col,a,glow){rr(px,py,w,h,14,{fill:'rgba(8,16,30,.94)',stroke:col,lw:glow?3:2,a,glow:glow?col:null,blur:12});
  K.badge(n,px+34,py+h/2,col,{r:20,fill:true,a});txt(head,px+68,py+26,21,col,{al:'left',w:800,a});
  lines.forEach((s,i)=>txt(s,px+68,py+58+i*26,18,INK,{al:'left',a}))}

// ============================================================ 1. 題
scene(6,'',TAG,(u,d,t)=>{K.bg('grid',t);
  const P=K.plot(160,330,960,300,{xr:[0,12],yr:[60,110],xt:[],yt:[],grid:false,frame:false,a:seg(u,.2,.8)});
  K.fn(P,m=>65+38*Math.exp(-Math.pow((m-5)/2.6,2)),{k:ease(seg(u,.4,3.4)),col:GOLD,fill:'zero',fillA:.10});
  title('量的緩和と保有資産の縮小','中央銀行の貸借対照表が、ふくらみ、しぼむ',seg(u,.4,1.4),{y:190,size:58,k:'金利と国債'})},'cool');
cap(.6,5.6,'中央銀行の帳簿は、ふくらみ、そして、しぼむ。');ev(.5,'ping');ev(2.6,'up');ev(4,'dn');

// ============================================================ 2. つかみ
scene(12,'国債を買う代金は、どこから',TAG,(u,d,t)=>{K.bg('grid',t);
  K.qa(u,['中央銀行が国債を買うと、','帳簿は、どう動くのか'],{sub:'資産と負債の、左右を追う'});
  const it=[['買い入れ：ふくらむ',TEAL],['満期と再投資：分かれ道',GOLD],['予定額の減額：やがて、しぼむ',GREEN]];
  it.forEach((v,i)=>pill(v[0],230+i*410,590,v[1],{size:22,a:seg(u,8.8+i*.9,9.5+i*.9)}))},'cool');
cap(.5,5.6,'国債を買う代金は、どこから出るのか。');
cap(5.8,8.6,'答えは、帳簿の左右にあります。');
cap(8.8,11.8,'買う、満期が来る、減らす。順に見ます。');ev(.5,'ping');ev(9,'tick');ev(9.9,'tick');ev(10.8,'tick');

// ============================================================ 3. 例の前提
scene(14,'最後まで追う、2 枚の帳簿',TAG,(u,d,t)=>{K.bg('paper',t);
  pill('説明用の例：架空の中央銀行と、架空の銀行',640,34,GOLD,{size:20,a:seg(u,.2,.8)});
  qt_cbT(40,60,'中央銀行 X（架空）',QT_S0,null,0,{a:seg(u,.6,1.6)});
  qt_bkT(720,60,'銀行 A（架空）',QT_B0,null,0,{a:seg(u,2.2,3.2)});
  txt('政府預金 '+QT_S0.gov,572,60+72+(QT_S0.note+QT_S0.res+QT_S0.gov/2)*QT_SC,16,GREEN,{al:'left',w:700,a:seg(u,5.6,6.4)});
  txt('同じ縮尺で、大きさを比べる',640,640,18,DIM,{a:seg(u,4.4,5.2)});
  const pa=seg(u,8.6,9.4);
  pill('左（資産）の合計 ＝ 右（負債・純資産）の合計',640,672,GREEN,{size:20,a:pa});
  qt_note()},'cool');
cap(.5,4.6,'架空の中央銀行 X と、架空の銀行 A です。');
cap(4.8,9.2,'単位は兆円。左が資産、右が負債と純資産。');
cap(9.6,13.4,'左右の合計は、いつも同じです。');ev(.8,'tick');ev(2.4,'tick');ev(9,'ok');

// ============================================================ 4. 買い入れ 1 回
scene(16,'買い入れ：両側が同時にふえる',TAG,(u,d,t)=>{K.bg('paper',t);
  const k=ease(seg(u,5,9)),kz=ease(seg(u,10,11.4))-ease(seg(u,14.2,15.4));
  const ka=seg(u,2.6,3.8);
  K.camTo(kz,[640,360,1],[985,372,1.15],()=>{
    qt_cbT(40,60,'中央銀行 X（架空）',QT_S0,QT_S1,k,{a:1-.75*kz});
    qt_bkT(720,60,'銀行 A（架空）',QT_B0,QT_B1,k);
    // 買い入れの前の合計（点線）
    const y0=60+34+30+8+100*QT_SC;line(40,y0,560,y0,DIM,1.5,{dash:[5,5],a:seg(u,5,6)*.8});txt('前の合計 100',566,y0-10,14,DIM,{al:'left',a:seg(u,5,6)});
    if(ka>0){K.link([[712,172],[568,172]],GOLD,{k:ka,arrow:1,dots:3,t});K.link([[568,236],[712,236]],TEAL,{k:ka,arrow:1,dots:3,t});
      txt('国債',640,148,17,GOLD,{w:800,a:ka});txt('入金',640,262,17,TEAL,{w:800,a:ka})}});
  const pa=seg(u,3,3.8);
  pill('中央銀行 X が、銀行 A から国債 '+QT_BUY+' を買う',640,34,GOLD,{size:19,a:pa*(1-kz)});
  K.stamp('同時',640,470,GOLD,seg(u,8.4,9.2),{size:34,fade:seg(u,9.8,10.4)});
  pill('負債の当座預金をふやすことが、支払い',300,632,TEAL,{size:19,a:seg(u,9.4,10.2)*(1-kz)});
  pill('売った銀行 A：国債が、当座預金に入れかわる',640,668,TEAL,{size:20,a:seg(u,11.6,12.4)*(1-seg(u,14.2,15))});
  pill('資産も負債も '+QT_BUY+' ふえて、合計は '+qt_A(QT_S1)+' で、そろう',640,672,GREEN,{size:20,a:seg(u,12.8,13.6)*(1-kz)});
  qt_note()},'cool');
cap(.5,4.6,'中央銀行が、銀行 A から国債を買います。');
cap(5,10.2,'代金は、A の当座預金への入金で払います。');
cap(10.6,15.4,'国債と当座預金が、同じ額だけふえます。');ev(3.2,'tick');ev(5.2,'up');ev(8.8,'big');ev(11.6,'tick');

// ============================================================ 5. 買い入れが続く：残高の線
scene(14,'買い入れを続けると、ふくらむ',TAG,(u,d,t)=>{K.bg('grid',t);
  const P=K.plot(40,70,830,540,{xr:[0,5],yr:[40,110],xt:[0,1,2,3,4,5],yt:[40,60,80,100],xl:'月（説明用のイメージ）',yl:'残高（兆円・架空）'});
  const m=5*seg(u,1.4,9.4),n=QT_OPS.filter(v=>v<=m).length;
  const stair=(f0,mm)=>{const pts=[[0,f0]];QT_OPS.forEach((j,i)=>{if(mm<j)return;pts.push([j,f0+QT_BUY*i]);pts.push([j,f0+QT_BUY*(i+1)])});pts.push([mm,f0+QT_BUY*QT_OPS.filter(v=>v<=mm).length]);return pts};
  const st=qt_ok(qt_buy(QT_S0,QT_BUY*n),'月'+n);
  K.pts(P,stair(QT_S0.bond,m),{col:GOLD,lw:3.5});K.pts(P,stair(QT_S0.res,m),{col:TEAL,lw:3.5});
  const sa=seg(u,1.2,1.8);
  K.dot(P,m,st.bond,{col:GOLD,r:6,a:sa});K.dot(P,m,st.res,{col:TEAL,r:6,a:sa});
  K.legend(P.x0+16,P.y0+12,[[GOLD,'国債（資産）'],[TEAL,'当座預金（負債）']],{col:true,a:sa});
  txt('2 か月に 1 回、'+QT_BUY+' 兆円ずつ買う（説明用のイメージ）',P.X(2.5),P.Y(47),17,DIM,{a:seg(u,2,2.8)});
  K.num(1075,150,st.bond,{fmt:v=>v.toFixed(0),label:'国債',col:GOLD,size:40,a:sa});
  K.num(1075,262,st.res,{fmt:v=>v.toFixed(0),label:'当座預金',col:TEAL,size:40,a:sa});
  K.num(1075,374,qt_A(st),{fmt:v=>v.toFixed(0),label:'資産の合計',col:INK,size:40,a:sa});
  K.num(1075,486,qt_L(st),{fmt:v=>v.toFixed(0),label:'負債・純資産の合計',col:INK,size:40,a:sa});
  txt('いつも同じ',1075,552,18,GREEN,{w:700,a:seg(u,3,3.8)});
  K.stamp('ふくらむ',470,215,TEAL,seg(u,10.6,11.4),{size:34});
  qt_note()},'cool');
cap(.5,5.4,'同じ買い入れを、2 か月に 1 回、続けます。');
cap(5.8,10.2,'国債の線も、当座預金の線も、並んで伸びます。');
cap(10.6,13.6,'帳簿が、ふくらんでいきます。');ev(2,'tick');ev(4.3,'tick');ev(6.6,'tick');ev(8.9,'tick');ev(10.8,'big');

// ============================================================ 6. 満期：政府の口座を通る
scene(17,'満期が来ると、帳簿はどう動くか',TAG,(u,d,t)=>{K.bg('paper',t);
  const k1=ease(seg(u,6.4,9)),k2=ease(seg(u,11.6,14.2));
  if(u<10.6)qt_cbT(40,60,'中央銀行 X（架空）',QT_P,QT_PA,k1);else qt_cbT(40,60,'中央銀行 X（架空）',QT_PA,QT_PB,k2);
  pill('満期 '+QT_MAT+'（1 年ぶんを、まとめて見る）',300,34,GOLD,{size:18,a:seg(u,.4,1.2)});
  const x0=630,w=600;
  qt_step(x0,100,w,118,1,'満期の元本は、だれが払うか',['満期の来た国債の元本は、','政府の口座から、中央銀行へ払われる'],GOLD,seg(u,.8,1.6),u<5);
  qt_step(x0,236,w,118,2,'政府は、払うお金を集める',['税収や、新しい国債の発行で集める。','払込みは、当座預金から政府の口座へ移る'],GREEN,seg(u,5.4,6.2),u>=5.4&&u<10.6);
  qt_step(x0,372,w,118,3,'政府の口座から、払う',['国債と、政府の口座の預金が、','同じ額だけ減る'],TEAL,seg(u,10.6,11.4),u>=10.6);
  pill('差し引き：国債も、当座預金も、'+QT_MAT+' 減る',930,548,GOLD,{size:20,a:seg(u,14.4,15.2)});
  txt('一般的な説明。細かい動きは、ほかにもある',930,596,16,DIM,{a:seg(u,14.8,15.6)});
  K.stamp('減る',1100,640,RED,seg(u,14.6,15.4),{size:34});
  qt_note()},'cool');
cap(.5,5.2,'満期の元本は、政府の口座から払われます。');
cap(5.6,10.2,'政府は、払うお金を、税や新しい国債で集める。');
cap(10.6,16.4,'政府の口座から払うと、差し引き、国債も当座預金も減る。');ev(1,'tick');ev(6.6,'tick');ev(8.8,'down');ev(11.8,'tick');ev(14,'down');ev(14.8,'ok');

// ============================================================ 7. 再投資する／しない
scene(14,'再投資する場合と、しない場合',TAG,(u,d,t)=>{K.bg('paper',t);
  const kA=ease(seg(u,2,4.6)),kB=ease(seg(u,6,8.6));
  if(u<5.4)qt_cbT(40,60,'満期の分を、買い直す',QT_P,QT_BR,kA);else qt_cbT(40,60,'満期の分を、買い直す',QT_BR,QT_P,kB);
  qt_cbT(720,60,'満期の分を、買い直さない',QT_P,QT_BR,kA);
  pill('満期 '+QT_MAT+' が払われる',640,34,GOLD,{size:18,a:seg(u,1.2,2)});
  txt('（政府の口座の',640,596,14,DIM,{a:seg(u,1.4,2.2)});txt('通り道は、省いた）',640,614,14,DIM,{a:seg(u,1.4,2.2)});
  pill('国債 '+QT_P.bond+'、当座預金 '+QT_P.res+'：変わらない',300,672,GREEN,{size:19,a:seg(u,8.8,9.6)});
  pill('国債 '+QT_BR.bond+'、当座預金 '+QT_BR.res+'：満期の分だけ減る',980,672,RED,{size:19,a:seg(u,10.2,11)});
  K.stamp('変わらず',640,330,GREEN,seg(u,9,9.8),{size:26});
  qt_note()},'cool');
cap(.5,5,'満期の分を、買い直すか、買い直さないか。');
cap(5.4,9.6,'買い直せば、国債の残高は変わりません。');
cap(10,13.6,'買い直さなければ、満期の分だけ減ります。');ev(2.2,'down');ev(6.2,'up');ev(9,'ok');ev(10.4,'tick');

// ============================================================ 8. 再投資の割合を動かす
scene(15,'再投資の割合を、動かす',TAG,(u,d,t)=>{K.bg('grid',t);
  const P=K.plot(40,70,830,540,{xr:[4,16],yr:[70,105],xt:[4,6,8,10,12,14,16],yt:[70,80,90,100],xl:'月（説明用のイメージ）',yl:'国債の残高（兆円・架空）'});
  const r=1-ease(seg(u,4,8))+.5*ease(seg(u,9,12)),sa=seg(u,.6,1.2);
  [[1,GOLD2],[.5,DIM],[0,DIM]].forEach(v=>K.pts(P,[[4,QT_HOLD],[16,qt_after(v[0])]],{col:v[1],lw:1.6,dash:[7,6],a:.55*sa}));
  K.pts(P,[[4,QT_HOLD],[16,qt_after(r)]],{col:GOLD,lw:4,a:sa});
  K.dot(P,16,qt_after(r),{col:GOLD,r:7,pulse:t,a:sa});
  txt('12 か月で満期 '+QT_MAT+'（月に '+QT_MM+'）',P.X(10),P.Y(73),17,DIM,{a:seg(u,1.4,2.2)});
  K.slider(930,140,290,r,'買い直す割合',{val:Math.round(r*100)+'％',a:sa});
  K.num(1075,260,QT_MAT*(1-r),{fmt:v=>v.toFixed(1),unit:'兆円',label:'買い直さない額',col:RED,size:40,a:sa});
  K.num(1075,390,qt_after(r),{fmt:v=>v.toFixed(1),unit:'兆円',label:'12 か月後の国債',col:GOLD,size:46,a:sa});
  K.burst(1075,390,seg(u,12,12.8),GOLD,{r0:70,r:34});
  pill('国債が減った分だけ、当座預金も減る方向',1030,500,TEAL,{size:17,a:seg(u,5.6,6.4)});
  qt_note()},'cool');
cap(.5,5.2,'買い直す割合を、動かします。満期は 24 兆円。');
cap(5.6,10.2,'割合が下がるほど、12 か月後の残高は小さい。');
cap(10.6,14.8,'50％ なら、88 兆円。減るのは 12 兆円です。');ev(4.2,'tick');ev(6.4,'tick');ev(9.6,'up');ev(12,'ok');

// ============================================================ 9. 上限を決める
scene(15,'もう 1 つの方法：上限を決める',TAG,(u,d,t)=>{K.bg('grid',t);
  const P=K.plot(40,70,830,540,{xr:[0,13],yr:[0,3],xt:[1,3,6,9,12],yt:[0,1,2,3],xl:'満期が来る月',yl:'月ごとの満期（兆円・架空）'});
  const cp=2.5*ease(seg(u,3.4,7))+(1.5-2.5)*ease(seg(u,8.6,10.6)),sa=seg(u,.6,1.2),run=qt_runoff(cp);
  for(let i=1;i<=12;i++){const lo=Math.min(cp,QT_MM),xa=P.X(i-.32),xb=P.X(i+.32),yb=P.Y(0),ym=P.Y(lo),yt2=P.Y(QT_MM);
    x.save();x.globalAlpha*=sa;
    if(lo>.02)rr(xa,ym,xb-xa,yb-ym,2,{fill:qt_a(RED,.35),stroke:RED,lw:1.6});
    if(QT_MM-lo>.02)rr(xa,yt2,xb-xa,ym-yt2,2,{fill:qt_a(BLUE,.28),stroke:BLUE,lw:1.6});
    x.restore()}
  K.hline(P,cp,{label:'上限 '+cp.toFixed(1),col:GOLD,a:sa});
  K.legend(P.x0+16,P.y0+10,[[RED,'再投資しない（減る）'],[BLUE,'再投資する']],{col:true,a:sa});
  K.slider(930,140,290,cp/3,'再投資しない額の上限（月）',{val:cp.toFixed(1)+' 兆円',a:sa});
  K.num(1075,260,run,{fmt:v=>v.toFixed(1),unit:'兆円',label:'12 か月で買い直さない額',col:RED,size:40,a:sa});
  K.num(1075,390,QT_HOLD-run,{fmt:v=>v.toFixed(1),unit:'兆円',label:'12 か月後の国債',col:GOLD,size:46,a:sa});
  K.burst(1075,390,seg(u,10.8,11.6),GOLD,{r0:70,r:34});
  txt('上限までは買い直さない。超える分だけ買い直す',1030,490,16,DIM,{w:600,a:seg(u,2,2.8)});
  qt_note()},'cool');
cap(.5,5.6,'もう 1 つは、再投資しない額に、上限を置く方法。');
cap(6,10.8,'上限までは買い直さず、超える分は買い直す。');
cap(11.2,14.6,'上限 1.5 なら、18 減って、82 兆円。');ev(3.6,'tick');ev(7,'tick');ev(10.6,'tick');ev(11,'ok');

// ============================================================ 10. 予定額を段階的に減らす
scene(14,'買い入れの予定額を、段階的に減らす',TAG,(u,d,t)=>{K.bg('grid',t);
  const P=K.plot(40,70,780,540,{xr:[.3,6.7],yr:[0,3.5],xt:[1,2,3,4,5,6],yt:[0,1,2,3],fx:v=>v+'期',xl:'四半期（説明用のイメージ）',yl:'月の買い入れ予定額（兆円・架空）'});
  const kk=seg(u,1.6,10.6)*6,qi=Math.min(5,Math.floor(kk)),sa=seg(u,.6,1.2);
  QT_CAPS.forEach((c,i)=>{const g=ease(clamp(kk-i)),xa=P.X(i+1-.3),xb=P.X(i+1+.3);if(g<=0)return;
    const top=Math.max(c,QT_MM)*g,ym=P.Y(Math.min(c,QT_MM)*g);
    x.save();
    rr(xa,ym,xb-xa,P.Y(0)-ym,2,{fill:qt_a(BLUE,.3),stroke:BLUE,lw:1.6});
    if(c>QT_MM)rr(xa,P.Y(c*g),xb-xa,ym-P.Y(c*g),2,{fill:qt_a(TEAL,.4),stroke:TEAL,lw:1.8});
    if(c<QT_MM)rr(xa,P.Y(QT_MM*g),xb-xa,ym-P.Y(QT_MM*g)+0,2,{fill:qt_a(RED,.22),stroke:RED,lw:1.8,});
    x.restore();
    K.mtxt(c.toFixed(1),(xa+xb)/2,c<QT_MM?P.Y(c*g)+16:P.Y(c*g)-14,15,INK,{a:g})});
  K.hline(P,QT_MM,{label:'満期 月 '+QT_MM,col:GOLD,a:sa});
  K.legend(P.x1-270,P.y0+8,[[TEAL,'満期より多く買う（ふえる）'],[BLUE,'満期の分を買い直す'],[RED,'満期に届かない（減る）']],{col:true,a:sa});
  const dq=QT_CAPS[qi]-QT_MM;let bal=QT_HOLD;for(let i=0;i<=qi;i++)bal+=3*(QT_CAPS[i]-QT_MM);
  K.num(1040,170,dq,{fmt:v=>Math.abs(v)<.05?'0.0':K.signed(v,1,''),unit:'兆円',label:'残高の変化（月あたり）',col:dq>.05?TEAL:dq<-.05?RED:INK,size:42,a:sa});
  K.num(1040,310,bal,{fmt:v=>v.toFixed(1),unit:'兆円',label:'この期の終わりの国債',col:GOLD,size:46,a:sa});
  txt('残高の変化 ＝ 買い入れ － 満期',1040,410,18,INK,{w:700,a:seg(u,3,3.8)});
  txt('（満期は月 '+QT_MM+' で一定と仮定。最初の国債は '+QT_HOLD+'）',1040,445,15,DIM,{a:seg(u,3.2,4)});
  pill('月の数字は予定額。実績ではない',1030,520,GOLD,{size:18,a:seg(u,10.4,11.2)});
  qt_note()},'cool');
cap(.4,3.2,'予定額を、段階的に減らす例です。');
cap(3.4,6.6,'満期より多い間は、残高はふえます。');
cap(6.8,10,'満期より少なくなると、減ります。');
cap(10.2,13.6,'月の数字は予定額。実績は別に確かめます。');ev(2,'tick');ev(4.4,'tick');ev(7.2,'down');ev(10.6,'ok');

// ============================================================ 11. 売るのと、満期で落とすの違い
scene(13,'「満期に任せる」と「売る」は別',TAG,(u,d,t)=>{K.bg('desk',t,{ground:false});
  const X0=300,DX=72,BW=54,H=64,YA=200,YB=470,sw=12*ease(seg(u,1.6,6.2));
  const ORD=[8,2,11,5,1,9,4,12,6,3,10,7];
  const rowT=(y,head,sub,col,a)=>{txt(head,40,y+24,24,col,{al:'left',w:800,a});txt(sub,40,y+54,17,DIM,{al:'left',a})};
  rowT(YA,'満期に任せる','（再投資しない）',GOLD,seg(u,.3,.9));rowT(YB,'売る','（別のやり方）',TEAL,seg(u,.3,.9));
  txt('満期が来る月',X0,YA-52,16,DIM,{al:'left',a:seg(u,.4,1)});
  let remA=0,remB=0;
  for(let i=0;i<12;i++){
    for(let r=0;r<2;r++){const y=r?YB:YA,col=r?TEAL:GOLD,ga=seg(u,.4+i*.04,.9+i*.04);
      let g=0;if(r===0)g=ease(clamp((sw-(i+.2))/.8));else{const idx=ORD.indexOf(i+1);g=ease(seg(u,7+idx*.2,7.6+idx*.2))}
      if(r===0&&g>=.999)remA++;if(r===1&&g>=.999)remB++;
      const bx=X0+i*DX;
      if(g>0)rr(bx,y,BW,H,6,{stroke:qt_a(col,.4),lw:1.5,a:ga});
      if(g<1)rr(bx,y+g*36,BW,H,6,{fill:qt_a(col,.28),stroke:col,lw:2,a:ga*(1-g)});
      if(g<1)K.mtxt(String(QT_MM),bx+BW/2,y+H/2+g*36,18,INK,{a:ga*(1-g)})}
    K.mtxt(String(i+1),X0+i*DX+BW/2,YA-26,15,DIM,{a:seg(u,.4,1)})}
  if(sw>0&&sw<12){line(X0+sw*DX-9,YA-16,X0+sw*DX-9,YA+H+14,RED,2.5,{dash:[6,5]});txt('日付が進む',X0+sw*DX-9,YA+H+34,15,RED,{a:1})}
  const balA=QT_HOLD-remA*QT_MM,balB=QT_HOLD-remB*QT_MM;
  K.num(X0+200,YA+H+92,balA,{fmt:v=>v.toFixed(0),unit:'兆円',label:'国債の残高',col:GOLD,size:38,a:seg(u,.8,1.4)});
  K.num(X0+200,YB+H+92,balB,{fmt:v=>v.toFixed(0),unit:'兆円',label:'国債の残高',col:TEAL,size:38,a:seg(u,.8,1.4)});
  txt('減る時期は、満期の日付で決まる',X0+640,YA+H+92,18,GOLD,{w:700,a:seg(u,6.4,7.2)});
  txt('満期の前でも、手放せる',X0+640,YB+H+92,18,TEAL,{w:700,a:seg(u,9.2,10)});
  pill('再投資しないのと、売るのは別のこと',640,670,GREEN,{size:20,a:seg(u,10.4,11.2)});
  qt_note()},'cool');
cap(.5,6.2,'満期に任せると、減る時期は日付で決まる。');
cap(6.4,10,'売るなら、満期の前にも減らせる。別のやり方。');
cap(10.2,12.6,'再投資しないのと、売るのは別。');ev(1.8,'tick');ev(3.6,'tick');ev(5.4,'tick');ev(7.2,'tick');ev(10.6,'ok');

// ============================================================ 12. 実務者の見方
scene(14,'実務の目：前提で、当座預金の道すじが変わる',TAG,(u,d,t)=>{K.bg('desk',t,{ground:false});
  const P=K.plot(40,80,740,540,{xr:[4,16],yr:[40,80],xt:[4,6,8,10,12,14,16],yt:[40,50,60,70,80],xl:'月（説明用のイメージ）',yl:'当座預金（兆円・架空）'});
  const L=[[1,GREEN,'全額を、買い直す'],[.5,GOLD,'半分を、買い直す'],[0,RED,'買い直さない']];
  L.forEach((v,i)=>{K.pts(P,[[4,QT_P.res],[16,QT_P.res-QT_MAT*(1-v[0])]],{col:v[1],lw:3.5,k:ease(seg(u,.8+i*2,2.8+i*2))})});
  K.legend(P.x0+16,P.y1-110,L.map(v=>[v[1],v[2]]),{col:true,a:seg(u,.8,1.4)});
  const gk=seg(u,7,8);if(gk>0)K.gap(P,16,QT_P.res-QT_MAT,QT_P.res,{col:INK,label:'ちがい '+QT_MAT,k:gk});
  txt('ほかの動き（銀行券・政府預金など）は、ないとした',P.X(11.6),P.Y(43),15,DIM,{a:seg(u,2,2.8)});
  txt('前提の確かめ方',1040,150,22,GOLD,{w:800,a:seg(u,8.4,9)});
  K.checklist(810,176,430,[{label:'公表文の日付と版を記録',sub:'どの決定の前提か'},{label:'予定額と実績は、別の列',sub:'予定は実績ではない'}],seg(u,9,12)*2,{rowH:70});
  qt_note()},'cool');
cap(.5,5.6,'前提がちがえば、当座預金の道すじもちがいます。');
cap(6,10.2,'ほかの動きがなければ、12 か月後は 24 ちがう。');
cap(10.6,13.6,'日付と版を残し、予定と実績は別の列に。');ev(1.6,'tick');ev(3.6,'tick');ev(5.6,'tick');ev(7.4,'ok');ev(9.4,'tick');ev(10.6,'tick');

// ============================================================ 13. 落とし穴
scene(15,'落とし穴：刷る・売る・予定',TAG,(u,d,t)=>{K.bg('desk',t,{ground:false});
  const cx=[50,455,860],W3=380,mid=i=>cx[i]+W3/2;
  const head=(i,s,a)=>{txt(s,mid(i),120,25,GOLD,{w:800,a});line(cx[i]+40,148,cx[i]+W3-40,148,qt_a(GOLD,.5),2,{a})};
  const body=(i,ls,a)=>ls.forEach((s,j)=>txt(s,mid(i),470+j*36,22,INK,{a,w:600}));
  // ① 刷るのではない
  {const a=seg(u,.3,.9),b=seg(u,1.4,2.2);head(0,'① お金を刷って買うのではない',a);
   const x0=cx[0]+10;rr(x0,260,150,92,10,{fill:'rgba(8,16,30,.9)',stroke:DIM,lw:3,a:b});line(x0+20,290,x0+130,290,DIM,3,{a:b});line(x0+20,320,x0+95,320,DIM,3,{a:b});K.cross(x0+75,306,46,RED,seg(u,2.4,3));
   arrow(x0+170,306,x0+212,306,TEAL,{lw:5,a:seg(u,3.2,3.8)});rr(x0+220,262,150,88,10,{fill:'rgba(8,16,30,.9)',stroke:TEAL,lw:3,a:seg(u,3.2,3.8),glow:TEAL,blur:10});txt('当座預金 ＋',x0+295,306,21,TEAL,{w:800,a:seg(u,3.2,3.8)});
   body(0,['負債の当座預金が、','ふえることが支払い。'],seg(u,4,4.8));
   txt('ふえ方は、銀行券や政府預金でも変わる',mid(0),565,17,DIM,{a:seg(u,5,5.8)})}
  // ② 売るのとは別
  {const a=seg(u,5.6,6.2),b=seg(u,6.6,7.4);head(1,'② 再投資しない ≠ 売る',a);
   rr(cx[1]+6,262,160,88,12,{fill:'rgba(8,16,30,.9)',stroke:GOLD,lw:3,a:b,glow:GOLD,blur:8});txt('満期で減る',cx[1]+86,306,22,GOLD,{w:800,a:b});
   txt('≠',mid(1),306,46,RED,{w:900,a:seg(u,7.4,8)});
   rr(cx[1]+W3-166,262,160,88,12,{fill:'rgba(8,16,30,.9)',stroke:TEAL,lw:3,a:seg(u,7.4,8.2),glow:TEAL,blur:8});txt('売って減る',cx[1]+W3-86,306,22,TEAL,{w:800,a:seg(u,7.4,8.2)});
   body(1,['再投資しないのは、','売ることとは別のこと。'],seg(u,8.2,9))}
  // ③ 予定額と実績
  {const a=seg(u,9.6,10.2),b=seg(u,10.6,11.4);head(2,'③ 予定額 ≠ 実績',a);
   const x0=cx[2]+70,yb=350;rr(x0,yb-100,100,100,6,{stroke:GOLD,lw:3,dash:[7,6],a:b});txt('予定',x0+50,yb+26,20,GOLD,{w:700,a:b});
   rr(x0+140,yb-84,100,84,6,{fill:qt_a(TEAL,.35),stroke:TEAL,lw:3,a:seg(u,11.2,12)});txt('実績',x0+190,yb+26,20,TEAL,{w:700,a:seg(u,11.2,12)});
   txt('≠',x0+120,yb-50,34,RED,{w:900,a:seg(u,11.4,12)});
   body(2,['月の数字は予定額。実績は別。','減額は、やめる決定ではない。'],seg(u,12,12.8))}
  pill('変わった前提は、日付と版で追う',640,640,TEAL,{size:21,a:seg(u,13.4,14.2)});
  qt_note()},'tense');
cap(.5,5.4,'紙幣を刷るのではなく、当座預金がふえる。');
cap(5.8,10.2,'再投資しないことと、売ることは別です。');
cap(10.6,14.4,'予定額は実績ではなく、減額はやめることでもない。');ev(2.6,'no');ev(4,'ok');ev(7.6,'tick');ev(11.4,'tick');ev(13.6,'ok');

// ============================================================ 14. まとめ
scene(12,'',TAG,(u,d,t)=>{K.bg('grid',t,{dim:.2});
  K.recap(u,['買い入れで、国債と当座預金が同時にふえる','満期の分を買い直さなければ、国債が減る','割合や上限で、減る速さが決まる','月の数字は予定額。実績は別に確かめる'],{col:GOLD,step:1.5})},'bright');
cap(.5,5.6,'左右そろって、ふえて、減ります。');
cap(6,11.4,'減る速さは、割合・上限・予定額で決まります。');ev(.8,'tick');ev(2.3,'tick');ev(3.8,'tick');ev(5.3,'ok');

// ============================================================ 15. しめ
scene(14,'',TAG,(u,d,t)=>{endcard(u,t,'帳簿は、左右そろって、ふくらみ、しぼむ。','しくみの説明であり、投資の助言ではありません');
  txt('数字はすべて架空の例です',640,440,20,DIM,{a:seg(u,2.4,3.2)})},'bright');
cap(.8,7,'ふくらむのも、しぼむのも、左右そろって。');ev(2,'big');
