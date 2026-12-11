// 国債先物 — 標準物と、いちばん割安な銘柄（金利デリバティブ 第 5 章）
// 筋：架空の標準物（利率 6％・10 年）と、受渡適格銘柄 A・B・C の 3 本、先物の価格 140.00 を最後まで追う。
//   標準物は架空 → 受け渡すのは現物 → 値段の水準がちがう → 流れ → 交換比率で換算 → 受渡しの金額
//   → 費用の差（式 5）→ 交換比率を動かす → 落とし穴 → 実務 → 落とし穴 → まとめ
const TAG=['BOND FUTURES',TEAL];

// ---------------------------------------------------------------- 前提（画面の数字はすべてここから計算する）
const BF_F=140.00;                       // 先物の価格（標準物の値段）
const BF_ACC=0.30;                       // 経過利子（本文の受渡しの例）
const BF_FACE=100000000;                 // 額面 1 億円（取引単位）
const BF_STD={cpn:6,yrs:10};             // 標準物：額面 100・利率 6％・10 年（架空）
const BF_BONDS=[{n:'A',px:101.00,cf:0.720,col:BLUE},{n:'B',px:99.50,cf:0.710,col:GOLD},{n:'C',px:103.00,cf:0.734,col:GREEN}];
const BF_CFLOW=0.700;                    // B の交換比率を下げたときの値（本文の実験台の例）
const bf_rd=v=>Math.round(v*1e9)/1e9;
const bf_conv=(F,cf)=>bf_rd(F*cf);                         // 先物の価格 × 交換比率
const bf_diff=(F,b,cf)=>bf_rd(b.px-F*(cf==null?b.cf:cf));  // 式 5：現物の価格 − 先物の価格 × 交換比率
const bf_best=ds=>{let k=0;for(let i=1;i<ds.length;i++)if(ds[i]<ds[k]-1e-9)k=i;return k};
const bf_f2=v=>(Math.abs(v)<5e-10?0:v).toFixed(2);
const bf_f3=v=>v.toFixed(3);
const bf_com=n=>String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g,',');
const BF_D0=BF_BONDS.map(b=>bf_diff(BF_F,b));                // 0.20 / 0.10 / 0.24
const BF_BEST0=bf_best(BF_D0);                                // 銘柄 B
const BF_BB=BF_BONDS[1];
const BF_DLOW=BF_BONDS.map((b,i)=>bf_diff(BF_F,b,i===1?BF_CFLOW:null));   // B の交換比率 0.700 のとき：0.20 / 1.50 / 0.24
const BF_BEST1=bf_best(BF_DLOW);                              // 銘柄 A
const BF_CROSS=(BF_BB.px-Math.min(BF_D0[0],BF_D0[2]))/BF_F;   // B の差が A の差（B 以外で最小）と並ぶ交換比率
const BF_CONVB=bf_conv(BF_F,BF_BB.cf);                        // 99.40
const BF_AMT=bf_rd(BF_CONVB+BF_ACC);                          // 99.70（式 4）
const BF_YEN=Math.round(BF_AMT*BF_FACE/100);                  // 99,700,000
const BF_SENS=bf_rd(BF_F*0.001);                              // 交換比率 0.001 あたりの差の動き 0.14
const BF_SENSYEN=Math.round(BF_SENS*BF_FACE/100);             // 額面 1 億円あたり 140,000 円
const bf_note=a=>txt('説明用の例（すべて架空）',1240,700,14,DIM,{al:'right',a:a==null?1:a});
const bf_rgba=(h,a)=>{const n=parseInt(h.slice(1),16);return 'rgba('+(n>>16)+','+((n>>8)&255)+','+(n&255)+','+a+')'};
const bf_cfAt=u=>Math.round((BF_BB.cf-(BF_BB.cf-BF_CFLOW)*ease(seg(u,2.5,9.5)))*1000)/1000;   // 場面 10 のつまみ（0.001 きざみ）
let BF_TC=0;for(let q=0;q<17;q+=.01){if(bf_cfAt(q)<BF_CROSS){BF_TC=q;break}}   // つまみが入れかわりを越える秒

// 横棒 1 本（左端 px、中心 py、長さ len）
function bf_bar(px,py,len,h,col,a,hl){if(len<=0)return;
  rr(px,py-h/2,Math.max(len,3),h,6,{fill:bf_rgba(col,hl?.5:.28),stroke:col,lw:hl?3:2,glow:hl?col:null,blur:18,a})}
// 銘柄の札（丸に A・B・C）
function bf_tag(b,px,py,r,a){circ(px,py,r,'rgba(6,12,24,.9)',{stroke:1,lw:2.5,a});circ(px,py,r,b.col,{stroke:1,lw:2.5,a,glow:b.col,blur:10});txt(b.n,px,py+1,r*1.15,b.col,{w:900,a})}
// 点線の矢印つき両端の目印
function bf_dim(x1,x2,py,col,label,a,size){line(x1,py,x2,py,col,2.5,{a});line(x1,py-8,x1,py+8,col,2.5,{a});line(x2,py-8,x2,py+8,col,2.5,{a});
  if(label)txt(label,(x1+x2)/2,py-22,size||18,col,{w:700,a})}

// ============================================================ 1. 題
scene(6,'',TAG,(u,d,t)=>{K.bg('grid',t);
  BF_BONDS.forEach((b,i)=>{const py=410+i*58,g=ease(seg(u,.6+i*.35,2.8+i*.35)),hl=i===BF_BEST0,aa=seg(u,.4,1);
    txt('銘柄 '+b.n,330,py,20,b.col,{al:'right',w:700,a:aa});
    line(350,py-26,350,py+26,'rgba(147,160,181,.6)',2,{a:aa});
    const L=BF_D0[i]/.30*560*g;bf_bar(350,py,L,32,hl?TEAL:b.col,aa,hl);
    if(g>.5)K.mtxt(bf_f2(BF_D0[i]),350+L+14,py,22,hl?TEAL:INK,{al:'left',a:seg(g,.5,1)*aa})});
  txt('受渡しの費用の差',350,362,16,DIM,{al:'left',a:seg(u,.6,1.2)});
  title('国債先物','標準物と、いちばん割安な銘柄',seg(u,.4,1.4),{y:190,size:62,k:'金利デリバティブ'})},'cool');
cap(.6,5.6,'国債先物の、いちばん割安な銘柄とは。');ev(.5,'ping');ev(3.4,'tick');

// ============================================================ 2. つかみ
scene(11,'実在しない債券を、どう受け渡すか',TAG,(u,d,t)=>{K.bg('grid',t);
  K.qa(u,['先物の値段は、実在しない債券の値段。','では、何を受け渡すのか'],{sub:'持ち越したまま最終日を越えると、現物の国債が動く'});
  const items=[['標準物','値段のもとになる架空の債券',GOLD],['受渡適格銘柄','受け渡せる本物の国債',TEAL],['交換比率','両方をつなぐ数',GREEN]];
  items.forEach((it,i)=>{const a=seg(u,5.8+i*1.3,6.5+i*1.3),px=230+i*410;
    pill(it[0],px,590,it[2],{size:22,a});txt(it[1],px,632,18,INK,{a})})},'cool');
cap(.5,5.2,'国債先物の値段は、実在しない債券の値段です。');
cap(5.6,8.2,'でも、渡すのは本物の国債。');
cap(8.4,10.8,'つなぐのが、交換比率です。');ev(.5,'ping');ev(6,'tick');ev(7.3,'tick');ev(8.6,'tick');

// ============================================================ 3. 例の前提
scene(14,'最後まで追う例',TAG,(u,d,t)=>{K.bg('paper',t);
  pill('説明用の例：すべて架空',640,62,GOLD,{size:20,a:seg(u,.2,.8)});
  // 左：標準物
  const a0=seg(u,.6,1.4);
  rr(60,130,360,340,16,{fill:'rgba(8,16,30,.9)',stroke:GOLD,lw:2.5,dash:[10,7],a:a0});
  txt('標準物',240,172,28,GOLD,{w:800,a:a0});
  txt('架空の債券',240,206,17,DIM,{a:a0});
  [['額面','100 円'],['利率','年 '+BF_STD.cpn+'％'],['償還まで',BF_STD.yrs+' 年']].forEach((r,i)=>{const a=seg(u,1.4+i*.5,2+i*.5),py=266+i*52;
    txt(r[0],110,py,19,DIM,{al:'left',a});txt(r[1],370,py,24,INK,{al:'right',w:700,a})});
  txt('利率は、取引のために決めた値',240,432,16,DIM,{a:seg(u,3.4,4)});
  // 右上：先物の価格
  K.num(775,150,BF_F,{fmt:bf_f2,label:'先物の価格（標準物の値段）',col:GOLD,size:56,a:seg(u,3.6,4.4)});
  arrow(425,230,500,200,GOLD,{lw:3,a:seg(u,3.6,4.2)});
  // 右：3 本
  const T=K.table(470,250,{cols:[{label:'受渡適格銘柄',w:210,al:'c'},{label:'現物の価格',w:250,al:'r'},{label:'交換比率',w:250,al:'r'}],
    rows:BF_BONDS.map(b=>[{s:'銘柄 '+b.n,col:b.col},bf_f2(b.px),bf_f3(b.cf)]),
    k:seg(u,5.4,8.4)*3,rowH:56,hdrH:46,size:24,col:GOLD,mono:true,a:seg(u,5.2,5.8)});
  txt('3 本は、利率も、残りの年数も、ちがう',770,520,18,INK,{a:seg(u,9.2,9.8)});
  pill('先物の価格 × 交換比率 と、現物の価格を、くらべる',770,580,TEAL,{size:19,a:seg(u,10.4,11.2)});
  bf_note(seg(u,.8,1.4))},'cool');
cap(.5,5.2,'最後まで追う、架空の例です。先物の価格は 140.00。');
cap(5.6,9.6,'標準物は、利率 6％、10 年の架空の債券。');
cap(10,13.6,'受け渡せる銘柄が、A・B・C の 3 本。');ev(.6,'ping');ev(3.8,'ok');ev(5.8,'tick');ev(7,'tick');ev(8.2,'tick');

// ============================================================ 4. 標準物は架空、渡せるのは範囲内の本物
scene(14,'標準物は渡さない。渡せる範囲がある',TAG,(u,d,t)=>{K.bg('grid',t);
  const X0=110,XW=1060,X=yr=>X0+yr/12*XW,AY=372;
  // 左：標準物の説明
  txt('標準物（架空）',60,196,28,GOLD,{al:'left',w:800,a:seg(u,.4,1)});
  txt('額面 100 円・利率 '+BF_STD.cpn+'％・'+BF_STD.yrs+' 年',60,240,21,INK,{al:'left',a:seg(u,.7,1.3)});
  txt('この値段が、先物の価格 '+bf_f2(BF_F),60,278,18,DIM,{al:'left',a:seg(u,1,1.6)});
  // 年の定規
  const ra=seg(u,.6,1.4);
  line(X(0)-10,AY,X(12)+14,AY,'rgba(147,160,181,.7)',2,{a:ra});
  for(let i=0;i<=12;i++){line(X(i),AY-6,X(i),AY+6,'rgba(147,160,181,.7)',1.5,{a:ra});K.mtxt(String(i),X(i),AY+26,14,DIM,{a:ra})}
  txt('残りの年数（年）',X(12)+14,AY+54,16,DIM,{al:'right',a:ra});
  // 受渡適格の範囲 7 年以上 11 年未満
  const bw=ease(seg(u,1.8,4.4));
  rr(X(7),AY-122,(X(11)-X(7))*bw,122,10,{fill:'rgba(92,195,199,.16)',stroke:TEAL,lw:2.5,glow:TEAL,blur:14,a:seg(u,1.8,2.4)});
  txt('受渡適格銘柄',(X(7)+X(11))/2,AY-166,24,TEAL,{w:800,a:seg(u,3.6,4.4)});
  txt('残存 7 年以上 11 年未満',(X(7)+X(11))/2,AY-138,17,INK,{a:seg(u,3.8,4.6)});
  // 標準物（10 年）の印
  const mk=seg(u,5,6);
  const my=AY-62+(1-out(mk))*-40;
  circ(X(10),my,30,'rgba(6,12,24,.85)',{a:mk});circ(X(10),my,30,GOLD,{stroke:1,lw:3,a:mk,glow:GOLD,blur:12});
  txt('標準物',X(10),my-8,16,GOLD,{w:800,a:mk});txt('10 年',X(10),my+11,16,GOLD,{w:800,a:mk});
  txt('架空',X(10),my+46,16,DIM,{a:seg(u,6,6.6)});
  pill('標準物そのものは、受け渡さない',330,326,RED,{size:19,a:seg(u,7,7.8)});
  // 本物の 3 本
  const by=seg(u,8.6,9.8);
  line((X(7)+X(11))/2,AY+70,(X(7)+X(11))/2,AY+110,TEAL,2,{dash:[7,5],a:by});
  line(X(7)+30,AY+110,X(11)-30,AY+110,TEAL,2,{a:by});
  BF_BONDS.forEach((b,i)=>{const px=X(7)+(X(11)-X(7))*(.2+.3*i),g=out(seg(u,9+i*.4,9.8+i*.4));
    line(px,AY+110,px,AY+135,TEAL,2,{a:by});
    K.doc(px,AY+190-(1-g)*30,{s:.62,col:b.col,a:g});txt('銘柄 '+b.n,px,AY+240,17,b.col,{w:700,a:g})});
  txt('本物の国債は、銘柄ごとに、利率も',60,500,20,INK,{al:'left',a:seg(u,9.8,10.4)});
  txt('残りの年数も、ちがう',60,534,20,INK,{al:'left',a:seg(u,9.8,10.4)});
  bf_note()},'cool');
cap(.5,5,'標準物は、取引のために決めた、架空の債券。');
cap(5.4,10,'渡せるのは、残りが 7 年以上 11 年未満の国債。');
cap(10.4,13.6,'この範囲に、銘柄は複数あります。');ev(2,'whoosh');ev(5.4,'drop');ev(7.2,'no');ev(9.2,'tick');ev(9.9,'tick');

// ============================================================ 5. 値段の水準がちがう
scene(12,'値段の水準が、そろっていない',TAG,(u,d,t)=>{K.bg('grid',t);
  const px=230,W=790,MAX=150,PY=[185,290,375,460],H=40,S=v=>v/MAX*W;
  txt('額面 100 円あたりの値段',px,126,18,DIM,{al:'left',a:seg(u,.3,.9)});
  const za=seg(u,2.4,3.2);
  K.zone(30,236,1220,274,'かご：受渡適格銘柄',TEAL,{a:za,fill:'rgba(92,195,199,.05)'});
  // 先物の価格（標準物）
  const g0=ease(seg(u,.6,2.2));
  txt('標準物',px-16,PY[0],20,GOLD,{al:'right',w:700,a:seg(u,.5,1)});
  line(px,PY[0]-30,px,PY[3]+30,'rgba(147,160,181,.6)',2,{a:seg(u,.5,1)});
  rr(px,PY[0]-H/2,S(BF_F)*g0,H,6,{fill:'rgba(217,184,74,.16)',stroke:GOLD,lw:2.5,dash:[9,6],a:seg(u,.5,1)});
  if(g0>.6)K.mtxt(bf_f2(BF_F),px+S(BF_F)+14,PY[0],24,GOLD,{al:'left',a:seg(g0,.6,1)});
  BF_BONDS.forEach((b,i)=>{const g=ease(seg(u,2.8+i*.6,4.4+i*.6)),py=PY[i+1];
    txt('銘柄 '+b.n,px-16,py,20,b.col,{al:'right',w:700,a:seg(u,2.8+i*.6,3.4+i*.6)});
    bf_bar(px,py,S(b.px)*g,H,b.col,1,false);
    if(g>.6)K.mtxt(bf_f2(b.px),px+S(b.px)+14,py,24,INK,{al:'left',a:seg(g,.6,1)})});
  // 先物の価格の位置に、縦の点線
  line(px+S(BF_F),PY[0]+26,px+S(BF_F),PY[3]+30,GOLD,2,{dash:[8,6],a:seg(u,5,5.8)});
  pill('同じ 140.00 では、並ばない',px+S(BF_F)-170,PY[3]+78,RED,{size:19,a:seg(u,5.6,6.4)});
  pill('ものさしを、そろえる',640,610,TEAL,{size:22,a:seg(u,8.4,9.2)});
  bf_note()},'cool');
cap(.5,4.6,'ところが、値段の水準が、まるでちがう。');
cap(5,8.6,'この 140.00 とは、比べられません。');
cap(8.8,11.4,'ものさしをそろえます。');ev(1.6,'tick');ev(3.4,'tick');ev(5.8,'no');ev(8.6,'ok');

// ============================================================ 6. 受渡しの流れ
scene(14,'最終日から、受渡決済日まで',TAG,(u,d,t)=>{K.bg('paper',t);
  const cur=seg(u,1.2,9.6)*4;
  K.steps(640,200,1120,[{label:'取引最終日',sub:'取引の終わり'},{label:'銘柄の指定',sub:'かごから決まる'},{label:'金額の計算',sub:'交換比率を使う'},{label:'受渡決済日',sub:'現物と代金を渡す'}],cur,{col:TEAL,t,a:seg(u,.3,.9)});
  // 営業日の帯
  const sx=160,ex=1120,N=5,SX=i=>sx+(ex-sx)*i/N,SY=450,sa=seg(u,3.6,4.4);
  txt('取引最終日',sx,SY-50,20,GOLD,{w:800,a:sa});txt('受渡決済日',ex,SY-50,20,GOLD,{w:800,a:sa});
  line(sx,SY,ex,SY,'rgba(147,160,181,.7)',2.5,{a:sa});
  for(let i=0;i<=N;i++){const e=i===0||i===N;circ(SX(i),SY,e?11:7,e?GOLD:'rgba(147,160,181,.9)',{a:seg(u,3.8+i*.35,4.4+i*.35),glow:e?GOLD:null})}
  for(let i=1;i<N;i++)K.mtxt(String(i),SX(i),SY+30,16,DIM,{a:seg(u,4.2+i*.35,4.8+i*.35)});
  bf_dim(sx,ex,SY+92,TEAL,'5 営業日（休業日は数えない）',seg(u,6.2,7),19);
  const ta=seg(u,8,8.8);
  txt('最終日までに反対売買した建玉は、受渡しにならない',sx,SY+150,19,INK,{al:'left',a:ta});
  txt('受渡決済日は、3・6・9・12 月の 20 日（休業日は順次繰り下げ）',sx,SY+188,19,INK,{al:'left',a:seg(u,10,10.8)})},'cool');
cap(.5,4.6,'売りのまま最終日を越えると、現物を渡します。');
cap(5,9.4,'最終日までに反対売買すれば、受け渡しはありません。');
cap(9.8,13.6,'決済日は、最終日の 5 営業日あと。');ev(1.4,'tick');ev(4.2,'tick');ev(6.4,'tick');ev(9.4,'ok');

// ============================================================ 7. 交換比率で、換算する
scene(16,'交換比率で、同じものさしに',TAG,(u,d,t)=>{K.bg('grid',t);
  const e=ease(seg(u,8.6,11.6)),lo=99.2*e,hi=150+(99.7-150)*e;
  const P=K.plot(40,100,870,460,{xr:[lo,hi],yr:[0,1],yt:[],fx:v=>Math.abs(v-Math.round(v))<1e-6?String(Math.round(v)):v.toFixed(2),xl:'額面 100 円あたりの値段',a:seg(u,.2,.8)});
  const cfa=1-(1-BF_BB.cf)*ease(seg(u,4,8)),cv=BF_F*cfa,Y1=P.Y(.74),Y2=P.Y(.30),H=50,ga=seg(u,.8,1.6);
  P.clip(()=>{
    // 上：先物の価格 → 換算した値段
    rr(P.X(0)-20,Y1-H/2,P.X(BF_F)-P.X(0)+20,H,6,{fill:'rgba(217,184,74,.06)',stroke:GOLD,lw:1.8,dash:[8,6],a:ga*.7});
    rr(P.X(0)-20,Y1-H/2,(P.X(cv)-P.X(0)+20)*ease(ga),H,6,{fill:'rgba(217,184,74,.30)',stroke:GOLD,lw:3,glow:cfa<.9999?null:GOLD,blur:16,a:ga});
    // 下：銘柄 B の現物の価格
    rr(P.X(0)-20,Y2-H/2,(P.X(BF_BB.px)-P.X(0)+20)*ease(seg(u,1.2,2)),H,6,{fill:'rgba(127,168,245,.28)',stroke:BLUE,lw:3,a:seg(u,1.2,1.8)})});
  const lx=P.x0+14;
  txt(cfa>.9999?'先物の価格':'先物の価格 × 交換比率',lx,Y1-H/2-18,19,GOLD,{al:'left',w:700,a:ga});
  txt('銘柄 B の現物の価格',lx,Y2-H/2-18,19,BLUE,{al:'left',w:700,a:seg(u,1.2,1.8)});
  const inX=v=>Math.min(P.x1-12,P.X(v)-12);
  K.mtxt(bf_f2(cv),inX(cv),Y1,24,INK,{al:'right',a:ga});
  K.mtxt(bf_f2(BF_BB.px),inX(BF_BB.px),Y2,24,INK,{al:'right',a:seg(u,1.4,2)});
  // 差
  const ka=seg(u,11.8,12.8);
  if(ka>0){const dx=bf_diff(BF_F,BF_BB);
    line(P.X(BF_CONVB),Y1+H/2,P.X(BF_CONVB),Y2-H/2,GOLD,1.6,{dash:[5,4],a:ka});line(P.X(BF_BB.px),Y1+H/2,P.X(BF_BB.px),Y2-H/2,BLUE,1.6,{dash:[5,4],a:ka});
    const ym=(Y1+Y2)/2;K.move(P,BF_CONVB,BF_BB.px,P.yr[0]+(P.y1-ym)/(P.y1-P.y0),{col:GREEN,k:ka,label:'差 '+bf_f2(dx)})}
  // 右の数字
  const ra=seg(u,3,3.8);
  K.num(1090,160,cfa,{fmt:bf_f3,label:'交換比率（銘柄 B）',col:GREEN,size:48,a:ra});
  K.mtxt(bf_f2(BF_F)+' × '+bf_f3(cfa),1090,218,19,DIM,{a:ra});
  K.num(1090,330,cv,{fmt:bf_f2,label:'先物の価格 × 交換比率',col:GOLD,size:48,a:ra});
  K.num(1090,450,BF_BB.px,{fmt:bf_f2,label:'銘柄 B の現物の価格',col:BLUE,size:48,a:seg(u,1.4,2)});
  K.num(1090,570,bf_diff(BF_F,BF_BB),{fmt:bf_f2,label:'差（受渡しの費用の差）',col:GREEN,size:48,a:ka});
  pill('同じものさしに乗せて、はじめて比べられる',470,622,TEAL,{size:19,a:seg(u,13.6,14.4)});
  bf_note()},'cool');
cap(.5,4.6,'140.00 を、B のものさしに直します。');
cap(5,9.6,'交換比率 0.710 を掛けると、99.40。');
cap(10,15.6,'B の現物は 99.50。差は 0.10 と読めます。');ev(1.6,'tick');ev(4.2,'whoosh');ev(8.2,'ok');ev(9,'whoosh');ev(12,'ok');

// ============================================================ 8. 受渡しの金額
scene(14,'受渡しの金額（式 4）',TAG,(u,d,t)=>{K.bg('paper',t);
  txt('受渡しの金額（額面 100 円あたり）＝ 先物の価格 × 交換比率 ＋ 経過利子',640,76,22,INK,{w:700,a:seg(u,.3,1)});
  const bx=[60,460,860],bw=330,by=118,bh=170,bc=[GOLD,GREEN,TEAL];
  const vals=[BF_CONVB,BF_ACC,BF_AMT],labs=['先物の価格 × 交換比率','経過利子','受渡しの金額'];
  const subs=[bf_f2(BF_F)+' × '+bf_f3(BF_BB.cf)+'（銘柄 B）','前回の利払日から積み上がった利息','式 4 の答え'];
  [0,1,2].forEach(i=>{const a=seg(u,1+i*1.6,1.8+i*1.6);
    rr(bx[i],by,bw,bh,14,{fill:'rgba(8,16,30,.9)',stroke:bc[i],lw:2.5,a,glow:i===2?bc[i]:null,blur:16});
    txt(labs[i],bx[i]+bw/2,by+30,19,bc[i],{w:700,a});
    K.num(bx[i]+bw/2,by+98,vals[i],{fmt:bf_f2,col:i===2?GOLD2:INK,size:58,a});
    txt(subs[i],bx[i]+bw/2,by+148,i===1?16:18,DIM,{a})});
  txt('＋',425,by+bh/2,40,INK,{w:700,a:seg(u,2.4,3)});txt('＝',825,by+bh/2,40,INK,{w:700,a:seg(u,4,4.6)});
  K.burst(bx[2]+bw/2,by+bh/2,seg(u,5,5.8),GOLD,{r0:90,r:40});
  // 額面 1 億円
  const ya=seg(u,6.6,7.4);
  txt('額面 1 億円の受渡しなら',640,334,20,DIM,{a:ya});
  K.num(640,398,BF_YEN,{fmt:bf_com,unit:'円',col:GOLD,size:64,a:ya});
  K.mtxt(bf_f2(BF_AMT)+' × '+bf_com(BF_FACE)+' ÷ 100',640,450,18,DIM,{a:ya});
  // 授受
  const ea=seg(u,9,9.8);
  K.node(210,556,280,76,'売りの建玉',{icon:'safe',col:GOLD,sub:'国債証券を渡す',a:ea});
  K.node(1070,556,280,76,'買いの建玉',{icon:'invoice',col:TEAL,sub:'代金を渡す',a:ea});
  // 本文は「売りの側が国債証券を、買いの側が代金を」とだけ言い、相手（だれに）は書いていない。矢印にせず、各側の渡すものを横に置く。
  txt('国債証券（銘柄 B）',372,556,18,GOLD,{al:'left',w:700,a:seg(u,10,10.6)});
  txt(bf_com(BF_YEN)+' 円',908,556,18,TEAL,{al:'right',w:700,a:seg(u,11.2,11.8)});
  txt('交換比率は、小数第 6 位まで求め、第 7 位以下は切り捨てる',640,664,15,DIM,{a:seg(u,12.2,12.8)});
  bf_note()},'cool');
cap(.5,5.4,'受け渡しの金額は、換算した値段に、経過利子を足します。');
cap(5.8,10,'99.40 に 0.30 を足して、99.70。');
cap(10.4,13.6,'額面 1 億円なら、9,970 万円です。');ev(1.8,'tick');ev(3.4,'tick');ev(5,'ok');ev(10.2,'tick');ev(11.4,'tick');

// ============================================================ 9. 費用の差（式 5）と、最割安
scene(16,'費用の差が、いちばん小さい銘柄',TAG,(u,d,t)=>{K.bg('grid',t);
  txt('式 5　差 ＝ 現物の価格 − 先物の価格 × 交換比率',640,76,24,INK,{w:700,a:seg(u,.2,.9)});
  txt('差が小さいほど、受け渡す側の費用が小さい',640,110,17,DIM,{a:seg(u,.6,1.2)});
  const px=130,W=760,MAX=.30,RY=[236,372,508],T0=[1.2,3.8,6.4];
  BF_BONDS.forEach((b,i)=>{const g=ease(seg(u,T0[i]+.8,T0[i]+3)),py=RY[i],a=seg(u,T0[i],T0[i]+.8),hl=i===BF_BEST0&&u>10.6;
    bf_tag(b,70,py+16,22,a);
    txt(bf_f2(b.px)+' − '+bf_f2(BF_F)+' × '+bf_f3(b.cf),px,py-34,22,INK,{al:'left',w:600,a});
    line(px,py-4,px,py+38,'rgba(147,160,181,.6)',2,{a});
    const L=BF_D0[i]/MAX*W*g;bf_bar(px,py+16,L,34,hl?TEAL:b.col,a,hl);
    if(g>.5)K.mtxt('＝ '+bf_f2(BF_D0[i]),px+L+14,py+16,26,hl?TEAL:INK,{al:'left',a:seg(g,.5,1)})});
  const k=seg(u,10.8,11.6);
  K.stamp('最割安',1090,RY[1]+16,TEAL,k,{size:44});
  txt('銘柄 B',1090,RY[1]+66,24,GOLD,{w:800,a:seg(u,11.4,12)});
  pill('いちばん小さい差 ＝ 最割安銘柄',640,636,TEAL,{size:21,a:seg(u,12.4,13.2)});
  bf_note()},'cool');
cap(.5,4.8,'3 本とも、現物の価格から、換算した値段を引きます。');
cap(5.2,10.4,'銘柄 A は 0.20、B は 0.10、C は 0.24。');
cap(10.8,15.6,'いちばん小さい B が、最割安銘柄です。');ev(1.4,'tick');ev(4,'tick');ev(6.6,'tick');ev(10.9,'big');ev(11.2,'ok');

// ============================================================ 10. つまみ：B の交換比率を動かす
scene(17,'交換比率を動かすと、順位が変わる',TAG,(u,d,t)=>{K.bg('grid',t);
  const cf=bf_cfAt(u),ds=BF_BONDS.map((b,i)=>bf_diff(BF_F,b,i===1?cf:null)),bi=bf_best(ds),sa=seg(u,.3,1);
  // つまみ
  const sx=90,sw=620,sy=150,V=c=>(c-.690)/.040;
  K.slider(sx,sy,sw,V(cf),'銘柄 B の交換比率',{val:bf_f3(cf),col:GOLD,a:sa});
  [[.710,'0.710'],[.700,'0.700']].forEach(r=>{line(sx+sw*V(r[0]),sy+16,sx+sw*V(r[0]),sy+26,DIM,1.5,{a:sa});K.mtxt(r[1],sx+sw*V(r[0]),sy+40,14,DIM,{a:sa})});
  line(sx+sw*V(BF_CROSS),sy-14,sx+sw*V(BF_CROSS),sy+62,RED,2,{dash:[5,4],a:sa});
  txt('A と並ぶ所 '+BF_CROSS.toFixed(4),sx+sw*V(BF_CROSS),sy+78,16,RED,{w:700,a:sa});
  // 棒
  const px=170,W=560,MAX=1.6,RY=[300,400,500];
  txt('受渡しの費用の差',px,254,17,DIM,{al:'left',a:sa});
  BF_BONDS.forEach((b,i)=>{const py=RY[i],hl=i===bi;
    bf_tag(b,90,py,22,sa);
    line(px,py-30,px,py+30,'rgba(147,160,181,.6)',2,{a:sa});
    const L=Math.max(0,ds[i])/MAX*W;bf_bar(px,py,L,36,hl?TEAL:b.col,sa,hl);
    K.mtxt(bf_f2(ds[i]),px+L+14,py,26,hl?TEAL:INK,{al:'left',a:sa})});
  // 右：いまの状態
  K.num(1030,196,bi,{fmt:v=>'銘柄 '+BF_BONDS[v].n,label:'いまの最割安',col:TEAL,size:44,a:sa});
  K.mtxt(bf_f2(BF_BB.px)+' − '+bf_f2(BF_F)+' × '+bf_f3(cf),1030,300,19,INK,{a:sa});
  K.num(1030,376,ds[1],{fmt:bf_f2,label:'B の差',col:GOLD,size:48,a:sa});
  const wh=bi!==BF_BEST0;
  if(u>BF_TC-.05)K.stamp('入れかわり',1030,468,TEAL,seg(u,BF_TC,BF_TC+.6),{size:34,fade:seg(u,BF_TC+2.4,BF_TC+3.4)});
  pill('B の現物の価格は 99.50 のまま',1030,570,GOLD,{size:18,a:seg(u,10.6,11.4)});
  pill('価格は変わらなくても、順位は変わる',1030,620,TEAL,{size:18,a:seg(u,12.4,13.2)});
  bf_note()},'cool');
cap(.5,4.2,'B の交換比率を、少しずつ下げます。');
cap(4.6,9.8,'0.709 まで下げると、最割安は A に変わります。');
cap(10.2,16.4,'0.700 では、B の差は 1.50。A が最割安です。');ev(3.2,'tick');ev(BF_TC+.1,'big');ev(BF_TC+.4,'ok');ev(10.8,'tick');

// ============================================================ 11. 落とし穴：現物の価格が低い銘柄が、最割安とは限らない
scene(14,'落とし穴：安い銘柄が、最割安とは限らない',TAG,(u,d,t)=>{K.bg('desk',t,{ground:false});
  txt('B の交換比率が 0.700 のとき',640,70,22,GOLD,{w:800,a:seg(u,.2,.8)});
  // 左：現物の価格
  txt('現物の価格',300,132,20,INK,{w:700,a:seg(u,.5,1)});
  const P=K.plot(40,160,540,380,{xr:[98,104],yr:[0,1],xt:[98,99,100,101,102,103,104],yt:[],grid:true,a:seg(u,.4,1)});
  BF_BONDS.forEach((b,i)=>{const a=seg(u,1+i*.5,1.6+i*.5);
    line(P.X(b.px),P.Y(.5),P.X(b.px),P.y1,b.col,1.6,{dash:[4,4],a:a*.6});
    K.dot(P,b.px,.5,{col:b.col,r:9,a});
    txt('銘柄 '+b.n,P.X(b.px),P.Y(.5)-46,19,b.col,{w:800,a});K.mtxt(bf_f2(b.px),P.X(b.px),P.Y(.5)-22,19,INK,{a})});
  // 右：費用の差
  txt('費用の差',940,132,20,INK,{w:700,a:seg(u,5,5.6)});
  const px=760,W=420,MAX=1.6,RY=[250,360,470];
  BF_BONDS.forEach((b,i)=>{const g=ease(seg(u,5.4+i*.5,7+i*.5)),py=RY[i],a=seg(u,5.2+i*.5,5.8+i*.5),hl=i===BF_BEST1&&u>8.6;
    bf_tag(b,700,py,20,a);line(px,py-28,px,py+28,'rgba(147,160,181,.6)',2,{a});
    const L=BF_DLOW[i]/MAX*W*g;bf_bar(px,py,L,34,hl?TEAL:b.col,a,hl);
    if(g>.5)K.mtxt(bf_f2(BF_DLOW[i]),px+L+12,py,24,hl?TEAL:INK,{al:'left',a:seg(g,.5,1)})});
  txt('≠',650,360,60,RED,{w:900,a:seg(u,4.2,4.8)});
  // 強調：B の点
  const sp=win(u,2.8,4.6,.5);
  if(sp>0){const bp=[P.X(BF_BB.px),P.Y(.5)];K.spot(bp[0],bp[1],70,.74*sp);
    K.dot(P,BF_BB.px,.5,{col:GOLD,r:9,a:sp});txt('銘柄 B',bp[0],bp[1]-46,19,GOLD,{w:800,a:sp});K.mtxt(bf_f2(BF_BB.px),bp[0],bp[1]-22,19,INK,{a:sp});
    pill('いちばん安い',bp[0],bp[1]+64,GOLD,{size:17,a:sp})}
  K.stamp('A が最割安',1010,568,TEAL,seg(u,8.8,9.6),{size:36});
  pill('現物の価格が低いことと、最割安は、別のこと',640,632,TEAL,{size:21,a:seg(u,10.2,11)});
  bf_note()},'tense');
cap(.5,4.4,'B の交換比率が 0.700 のまま、見くらべます。');
cap(4.8,9.4,'現物の価格が最も低いのは B。でも、最割安は A。');
cap(9.8,13.6,'現物の価格だけでは、決まりません。');ev(1.4,'tick');ev(3,'tick');ev(4.4,'no');ev(8.9,'big');ev(9.2,'ok');

// ============================================================ 12. 実務の目
scene(15,'実務の目：小さな比率が、大きな金額',TAG,(u,d,t)=>{K.bg('desk',t,{ground:false});
  const P=K.plot(40,80,720,520,{xr:[.695,.715],yr:[-.5,2.5],xt:[.695,.70,.705,.71,.715],yt:[0,.5,1,1.5,2,2.5],fx:v=>v.toFixed(3),fy:v=>v.toFixed(1),xl:'B の交換比率',yl:'B の費用の差',zero:true});
  const fB=c=>bf_diff(BF_F,BF_BB,c);
  K.band(P,{y:[Math.min(BF_D0[0],BF_D0[2]),Math.max(BF_D0[0],BF_D0[2])],col:BLUE,label:'A・C の差',fillA:.14});
  K.fn(P,fB,{k:ease(seg(u,.4,2.4)),col:GOLD});
  K.dot(P,BF_CROSS,Math.min(BF_D0[0],BF_D0[2]),{col:RED,r:6,a:seg(u,7.4,8)});
  // 0.700 → 0.701
  const c1=BF_CFLOW+.001*ease(seg(u,2.6,5)),ma=seg(u,2,2.6);
  K.dot(P,c1,fB(c1),{col:GOLD,r:7,pulse:t,a:ma});
  const gm=seg(u,5.2,6);
  if(gm>0){K.vline(P,BF_CFLOW,{to:fB(BF_CFLOW),col:DIM,solid:true,a:gm});K.hline(P,fB(BF_CFLOW),{to:BF_CFLOW+.001,col:RED,a:gm});
    K.gap(P,BF_CFLOW+.001,fB(BF_CFLOW+.001),fB(BF_CFLOW),{col:RED,label:bf_f2(BF_SENS),k:gm})}
  // 右：金額
  const ra=seg(u,5.4,6.2);
  txt('交換比率が 0.001 ちがうと',1010,112,19,INK,{w:700,a:ra});
  K.num(1010,176,BF_SENS,{fmt:bf_f2,label:'差の動き（先物の価格 × 0.001）',col:RED,size:46,a:ra});
  txt('額面 1 億円なら、約 '+bf_com(BF_SENSYEN)+' 円',1010,236,20,GOLD,{w:700,a:seg(u,6.6,7.4)});
  txt('現場で確かめること',1010,310,18,DIM,{w:700,a:seg(u,8.4,9)});
  const R=[['システム','適格銘柄と交換比率を持つ','server',GOLD],['事務','代金と経過利子を確かめる','invoice',TEAL],['リスク管理','受渡しか反対売買かを管理する','clock',GREEN]];
  R.forEach((r,i)=>K.node(1010,372+i*92,420,76,r[0],{icon:r[2],col:r[3],sub:r[1],a:seg(u,9+i*.9,9.8+i*.9)}));
  bf_note()},'cool');
cap(.5,5.6,'交換比率が 0.001 ずれると、差は 0.14 動きます。');
cap(6,10.4,'額面 1 億円なら、約 14 万円の差です。');
cap(10.8,14.6,'だから現場は、参照データと通知を確かめます。');ev(2.2,'tick');ev(5.4,'ok');ev(7.6,'tick');ev(9.2,'tick');ev(10.1,'tick');ev(11,'tick');

// ============================================================ 13. 落とし穴
scene(14,'落とし穴：簡略の式・別の日・逆向き',TAG,(u,d,t)=>{K.bg('desk',t,{ground:false});
  x.save();x.translate(0,50);
  const cx=[230,640,1050];
  [['① 式 5 は、簡略の定義',.3],['② 最終日と決済日は別',5],['③ 金利と価格は、逆向き',9.4]].forEach((h,i)=>txt(h[0],cx[i],96,22,GOLD,{w:800,a:seg(u,h[1],h[1]+.6)}));
  // ① 含まれないもの
  const a1=seg(u,.8,1.6);
  rr(70,136,320,64,12,{fill:'rgba(8,16,30,.9)',stroke:TEAL,lw:2.5,a:a1});
  K.fit('差 ＝ 現物 − 先物 × 交換比率',230,168,290,18,INK,{w:700,a:a1});
  txt('この式に入っていないもの',230,238,16,DIM,{a:seg(u,1.6,2.2)});
  ['経過利子','資金の調達の費用','受渡しの選択の自由度'].forEach((s,i)=>{const a=seg(u,2+i*.7,2.7+i*.7),py=290+i*62;
    rr(80,py-22,300,44,22,{fill:'rgba(6,12,24,.7)',stroke:'rgba(147,160,181,.8)',lw:2,dash:[7,5],a});
    txt(s,230,py+1,18,INK,{w:600,a});K.cross(354,py,16,RED,a)});
  // ② 最終日と決済日
  const a2=seg(u,5.4,6.2),x1=450,x2=800,ly=330;
  line(x1,ly,x2,ly,'rgba(147,160,181,.7)',2.5,{a:a2});
  circ(x1,ly,12,GOLD,{a:a2,glow:GOLD});circ(x2,ly,12,TEAL,{a:seg(u,6.4,7),glow:TEAL});
  txt('取引最終日',x1,ly-42,19,GOLD,{w:800,a:a2});txt('受渡決済日',x2,ly-42,19,TEAL,{w:800,a:seg(u,6.4,7)});
  txt('取引が終わる日',x1,ly+42,16,DIM,{a:seg(u,6,6.6)});txt('現物と代金を渡す日',x2,ly+42,16,DIM,{a:seg(u,7,7.6)});
  bf_dim(x1+20,x2-20,ly+110,INK,'5 営業日',seg(u,7.6,8.4),20);
  pill('同じ日ではない',640,ly+190,RED,{size:19,a:seg(u,8.2,9)});
  // ③ 逆向き
  const a3=seg(u,9.8,10.6),ax=950,ay=330;
  arrow(ax,ay+50,ax,ay-50,RED,{lw:6,h:16,a:a3});txt('利回り',ax,ay+82,19,INK,{w:700,a:a3});txt('金利が上がる',ax,ay+108,16,DIM,{a:a3});
  const a3b=seg(u,11,11.8),bx=1190;
  arrow(bx,ay-50,bx,ay+50,GREEN,{lw:6,h:16,a:a3b});txt('先物の価格',bx,ay+82,19,INK,{w:700,a:a3b});txt('下がる',bx,ay+108,16,DIM,{a:a3b});
  txt('→',1070,ay,40,INK,{w:700,a:a3b});
  pill('買いは、損失になる',1050,ay+190,RED,{size:19,a:seg(u,12.2,13)});
  x.restore();bf_note()},'tense');
cap(.5,4.6,'式 5 は簡略。調達の費用などは入っていません。');
cap(5,9,'最終日と決済日は、別の日です。');
cap(9.4,13.6,'金利が上がると、先物の価格は下がります。');ev(2.2,'tick');ev(3.6,'no');ev(6.6,'tick');ev(8.6,'no');ev(10.8,'tick');ev(12.4,'no');

// ============================================================ 14. まとめ
scene(12,'',TAG,(u,d,t)=>{K.bg('grid',t,{dim:.2});
  K.recap(u,['標準物は架空。受け渡すのは本物の国債','交換比率で、銘柄を標準物に換算する','差 ＝ 現物の価格 − 先物の価格 × 交換比率','差が最小の銘柄が、最割安銘柄'],{col:TEAL,step:1.5})},'bright');
cap(.5,5.6,'標準物は架空。渡すのは、本物の国債です。');
cap(6,11.4,'交換比率でそろえ、差が最小の銘柄が最割安です。');ev(.8,'tick');ev(2.3,'tick');ev(3.8,'tick');ev(5.3,'ok');

// ============================================================ 15. しめ
scene(14,'',TAG,(u,d,t)=>{endcard(u,t,'最割安は、価格ではなく、換算して決まる。','しくみの説明であり、投資の助言ではありません');
  txt('数字はすべて架空の例です',640,440,20,DIM,{a:seg(u,2.4,3.2)})},'bright');
cap(.8,7,'価格の低さではなく、換算して決まる。');ev(2,'big');
