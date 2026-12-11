// 破綻処理と損失の負担の順序 — ウォーターフォール（金利デリバティブ 第26章）
// 筋：架空の清算機関と、参加者 A・B・C・D。D が払えなくなる。
//   清算機関はすべての取引の相手方 → D が払えない → 破綻処理の流れ → 損失 100 億円を、決まった順に受け止める（滝）
//   → つまみで損失を動かす → なぜこの順か → 清算機関ごとに順序が違う → 足りないとき → 備えの大きさ → 実務の目 → 落とし穴
// 数字はすべて架空（本文の実験台と同じ前提：D の証拠金 60、D の清算基金 10、清算機関の資金 5、
//   ほかの参加者の清算基金 100、追加の負担の上限 50、損失 100。単位は億円）。会社・機関・国の名前は出さない。
const TAG=['DEFAULT WATERFALL',TEAL];

// ---------------------------------------------------------------- 前提（画面の数字はすべてここから計算する）
const DW_V=[60,10,5,100,50];                                         // 各段の資源（億円）
const DW_NAMES=['D の証拠金','D の清算基金','清算機関の資金','ほかの参加者の清算基金','追加の負担（上限つき）'];
const DW_PARTY=['a','a','b','c','d'];                                // a 破綻した参加者／b 清算機関側／c 破綻していない参加者の事前の拠出／d 追加の負担
const DW_PC={a:GOLD,b:TEAL,c:BLUE,d:'#B79CF2'};
const DW_COL=[GOLD,GOLD2,TEAL,BLUE,'#B79CF2'];
const DW_LOSS=100;                                                   // 例の損失
const DW_TOT=DW_V.reduce((s,v)=>s+v,0);                              // 5 段の合計
const DW_MAX=300,DW_REST=DW_MAX-DW_TOT;                              // 実験台の損失の上限／5 段でも足りない分の最大
const DW_CUM=DW_V.map((v,i)=>DW_V.slice(0,i+1).reduce((s,w)=>s+w,0)); // 各段の終わり（累計）
// 各段の使用額 ＝ min(残りの損失, その段の資源)
function dw_use(L){let r=L;const u=DW_V.map(v=>{const m=Math.max(0,Math.min(r,v));r-=m;return m});return{u,rest:Math.max(0,r)}}
const DW_R=dw_use(DW_LOSS);                                          // 例の損失 100 のとき：[60,10,5,25,0]、残り 0
const dw_n=v=>String(Math.round(v));
const dw_note=a=>txt('説明用の例（架空の清算機関・架空の数字・単位は億円）',1240,700,14,DIM,{al:'right',a:a==null?1:a});
// 損失の動き：[[秒,損失],…] の折れ線。初めて b を越える秒
function dw_pl(u,K2){if(u<=K2[0][0])return K2[0][1];for(let i=1;i<K2.length;i++){if(u<=K2[i][0]){const a=K2[i-1],b=K2[i];return a[1]+(b[1]-a[1])*(u-a[0])/(b[0]-a[0])}}return K2[K2.length-1][1]}
function dw_tc(K2,b){for(let u=0;u<40;u+=.01){if(dw_pl(u,K2)>=b-1e-9)return Math.round(u*100)/100}return 99}
const dw_nu=(v,s)=>v+(s||'');

// 損失の滝の幾何（K.fall と同じ式）
function dw_geo(py,h,rest){const V=DW_TOT+(rest?DW_REST:0),top=py+30,H=h-34;return{V,top,H,sc:H/V,y:c=>top+c*H/V}}
// 滝：K.fall を呼び、左に段の名前を足す（K.fall は 24px 未満の段の名前を出さないため）。
// o.rest：5 段の下に「5 段でも足りない分」の枠を足す（同じ縮尺。K.fall は 5 段だけ描き、足りない分は自分で描く）
function dw_fall(px,py,w,h,L,o={}){
  const rest=!!o.rest,G=dw_geo(py,h,rest),a=o.a==null?1:o.a;
  const lay=DW_V.map((v,i)=>({name:o.names?DW_NAMES[i]:'',v,col:DW_COL[i]}));
  const colX=px+36,colW=Math.max(120,w*.56),lossX=colX+colW+34,lossW=px+w-lossX-2;
  let R;
  if(rest){const hf=G.sc*DW_TOT+34,Lr=Math.max(0,L-DW_TOT),bot=G.y(DW_TOT),oh=G.sc*DW_REST;
    R=K.fall(px,py,w,hf,lay,Math.min(L,DW_TOT)/DW_TOT,{total:DW_TOT,a,fmt:v=>Math.abs(v-DW_TOT)<1e-6?dw_n(L):dw_n(v)});
    x.save();x.globalAlpha*=a;
    rr(colX,bot+3,colW,oh-3,5,{fill:'rgba(8,16,30,.7)',stroke:'rgba(147,160,181,.55)',lw:2,dash:[6,5]});
    rr(lossX,bot,lossW,oh,5,{stroke:'rgba(147,160,181,.3)',lw:1.2,dash:[3,4]});
    if(Lr>0){const hl=Lr*G.sc;
      x.save();x.beginPath();x.roundRect(colX,bot+3,colW,oh-3,5);x.clip();x.fillStyle='rgba(240,117,106,.5)';x.fillRect(colX,bot,colW,hl);
      x.strokeStyle='rgba(240,117,106,.42)';x.lineWidth=1.3;for(let dd=-hl;dd<colW+hl;dd+=11){x.beginPath();x.moveTo(colX+dd,bot+hl);x.lineTo(colX+dd+hl,bot);x.stroke()}x.restore();
      line(colX,bot+hl,colX+colW,bot+hl,RED,2.2,{glow:RED,blur:8});
      rr(lossX,bot-2,lossW,hl+2,5,{fill:'rgba(240,117,106,.5)',stroke:RED,lw:2,glow:RED,blur:10});
      arrow(px+2,bot+hl/2+2,colX-5,bot+hl/2+2,RED,{lw:3,h:10,glow:1})}
    x.restore()}
  else R=K.fall(px,py,w,h,lay,L/G.V,{total:G.V,a,fmt:dw_n});
  if(!o.names){
    const nud=[0,-9,11,0,0,0];
    for(let i=0;i<(rest?6:5);i++){const c0=i?DW_CUM[i-1]:0,v=i<5?DW_V[i]:DW_REST,my=G.y(c0+v/2),
      nm=i<5?DW_NAMES[i]:'5 段でも足りない分',col=i<5?DW_COL[i]:DIM;
      rr(colX-5,G.y(c0)+1,3,G.y(c0+v)-G.y(c0)-2,1,{fill:col,a:a*.9});
      K.fit(nm+(i<5?'  '+DW_V[i]:''),px-6,my+nud[i],px-14,17,i<5?INK:DIM,{al:'right',w:700,a,min:14})}}
  return{R,G,colX,colW,cx:colX+colW/2}}
// 段の境目で火花
function dw_pop(F,u,T,n){T.forEach((tc,i)=>{if(i>=n)return;const k=seg(u,tc,tc+.7);if(k>0&&k<1)K.burst(F.cx,F.G.y(DW_CUM[i]),k,i<5?DW_COL[i]:GOLD,{r0:18,r:58})})}
// 右の表：各段の使用額
function dw_panel(px,py,w,L,o={}){const a=o.a==null?1:o.a,R=dw_use(L),rh=o.rh||50,hh=rh-8;
  txt(o.title||'各段の使用額（億円・架空）',px,py-22,16,DIM,{al:'left',w:700,a});
  DW_V.forEach((v,i)=>{const y=py+i*rh,us=R.u[i],on=us>1e-6,full=us>=v-1e-6;
    rr(px,y,w,hh,8,{fill:'rgba(8,16,30,.92)',stroke:on?DW_COL[i]:'rgba(147,160,181,.28)',lw:on?2.2:1.2,a});
    rr(px,y,7,hh,3,{fill:DW_COL[i],a:a*(on?1:.4)});
    K.fit(DW_NAMES[i],px+20,y+hh/2,w-128,17,on?INK:DIM,{al:'left',w:700,a,min:14});
    K.mtxt(dw_n(us)+' / '+v,px+w-12,y+hh/2,19,on?(full?RED:GOLD2):DIM,{al:'right',a})});
  if(o.rest){const y=py+5*rh,on=R.rest>1e-6;
    rr(px,y,w,hh,8,{fill:'rgba(8,16,30,.92)',stroke:on?RED:'rgba(147,160,181,.28)',lw:on?2.4:1.2,a,dash:on?null:[5,4]});
    K.fit('5 段でも足りない分',px+20,y+hh/2,w-128,17,on?RED:DIM,{al:'left',w:700,a,min:14});
    K.mtxt(dw_n(R.rest),px+w-12,y+hh/2,19,on?RED:DIM,{al:'right',a})}
  return R}

// ---------------------------------------------------------------- 清算機関を中心にした図
const DW_CC=[340,375];
const DW_PP={A:[150,200],B:[530,200],C:[150,550],D:[530,550]};
function dw_edge(p,q,w,h,m){const dx=q[0]-p[0],dy=q[1]-p[1],tx=dx?(w/2)/Math.abs(dx):1e9,ty=dy?(h/2)/Math.abs(dy):1e9,tt=Math.min(tx,ty),L=Math.hypot(dx,dy);return[p[0]+dx*tt+dx/L*m,p[1]+dy*tt+dy/L*m]}
// o.a 濃さ、o.k リンクののび、o.fail（D のリンクが切れる 0〜1）、o.out（清算機関 → A・B・C の矢印の伸び 0〜1）、o.flow（粒）、o.P/o.cc 位置、o.s 倍率
function dw_hub(t,o={}){const a=o.a==null?1:o.a,P=o.P||DW_PP,cc=o.cc||DW_CC,k=o.k==null?1:o.k,f=o.fail||0,out2=o.out||0,pw=o.pw||150,ph=o.ph||60,cw=o.cw||200,ch=o.ch||76;
  ['A','B','C','D'].forEach(id=>{const p=P[id],isD=id==='D',e1=dw_edge(p,cc,pw,ph,4),e2=dw_edge(cc,p,cw,ch,4);
    if(isD&&f>0){K.link([e1,e2],RED,{dim:true,k:1,a:a*(1-.3*f)});const mx=(e1[0]+e2[0])/2,my=(e1[1]+e2[1])/2;K.cross(mx,my,26,RED,a*f)}
    else if(o.out&&!isD){K.link([e2,e1],GREEN,{k:out2,arrow:1,a,lw:3.5});if(out2>=1)K.flowDots([e2,e1],t,GREEN,{n:3,speed:.35,a})}
    else K.link([e1,e2],isD?GOLD:BLUE,{k,a,flow:o.flow?t:undefined,dots:o.flow?3:undefined,t})});
  K.node(cc[0],cc[1],cw,ch,'清算機関',{icon:'shield',col:TEAL,sub:'全取引の相手方',a,hit:o.hit||0});
  ['A','B','C','D'].forEach(id=>{const p=P[id],isD=id==='D';
    K.node(p[0],p[1],pw,ph,'参加者 '+id,{icon:'office',col:isD?(f>0?RED:GOLD):BLUE,a,dim:isD&&f>0?.25*f:0,led:isD&&f>0?RED:undefined})})}

// ============================================================ 1. 題
scene(6,'',TAG,(u,d,t)=>{K.bg('grid',t);
  dw_hub(t,{a:seg(u,.4,1.2),k:ease(seg(u,.6,1.8)),flow:u>1.8,cc:[640,610],P:{A:[250,540],B:[460,470],C:[820,470],D:[1030,540]},pw:140,ph:56,cw:190,ch:70});
  title('破綻処理と損失の負担の順序','ウォーターフォール',seg(u,.4,1.4),{y:190,size:58,k:'金利デリバティブ'})},'cool');
cap(.6,5.6,'参加者が払えなくなったら、損は、だれが受け止めるのか。');ev(.5,'ping');ev(3,'tick');

// ============================================================ 2. つかみ
scene(11,'損を受け止める順番',TAG,(u,d,t)=>{K.bg('grid',t);
  K.qa(u,['参加者の 1 社が、払えなくなったとき','その損は、だれが、どの順で受け止めるのか'],{sub:'清算機関は、ほかの参加者への義務を、果たし続けなければならない'});
  [['順番',TEAL,'どの順で',6.6],['理由',GOLD,'なぜその順か',7.8],['足りないとき',RED,'それでも足りなければ',9]].forEach((c,i)=>{const a=seg(u,c[3],c[3]+.7),px=250+i*390;
    pill(c[0],px,570,c[1],{size:24,a});txt(c[2],px,618,18,INK,{a})})},'cool');
cap(.5,5.6,'参加者の 1 社が、払えなくなったら。損は、だれが受け止めるのか。');
cap(6,10.6,'順番と、その理由。足りないときまで、見ていきます。');ev(.5,'ping');ev(6.8,'tick');ev(8,'tick');ev(9.2,'tick');

// ============================================================ 3. 例の前提
scene(14,'最後まで追う、1 つの例',TAG,(u,d,t)=>{K.bg('grid',t);
  pill('説明用の例：架空の清算機関と、参加者 4 社',640,60,TEAL,{size:20,a:seg(u,.2,.8)});
  dw_hub(t,{a:seg(u,.5,1.2),k:ease(seg(u,1,2.6)),flow:u>2.6});
  const rows=DW_NAMES.map((n,i)=>[String(i+1),{s:n,col:DW_COL[i]},{s:String(DW_V[i]),col:DW_COL[i]}]);
  rows.push([{s:'',col:INK},{s:'5 段の合計',col:DIM},{s:String(DW_TOT),col:INK}]);
  txt('損を受け止める資源（億円）',930,112,19,INK,{w:800,a:seg(u,6,6.8)});
  K.table(690,140,{cols:[{label:'順',w:60,al:'c'},{label:'資源',w:360},{label:'額',w:120,al:'r'}],rows,k:seg(u,6.4,11)*rows.length,rowH:56,hdrH:44,size:19,col:TEAL,a:seg(u,6,6.8)});
  pill('上の段から、順に使う',930,600,GOLD,{size:19,a:seg(u,11.4,12.2)});
  dw_note(seg(u,.8,1.4))},'cool');
cap(.5,5.2,'この作品の例です。架空の清算機関と、参加者の 4 社。');
cap(5.6,9.6,'清算機関が、すべての取引の相手方になっています。');
cap(10,13.6,'右は、損を受け止める資源の順。単位は億円。');ev(.6,'ping');ev(3,'tick');ev(6.6,'tick');ev(10.4,'ok');

// ============================================================ 4. 1 社が払えなくなる
scene(13,'D が払えなくなる',TAG,(u,d,t)=>{K.bg('grid',t);
  const f=ease(seg(u,1.4,2.4)),o2=ease(seg(u,8.4,10));
  const pD=DW_PP.D,zk=ease(seg(u,1.2,2.4))-ease(seg(u,4.4,5.4)),ca=seg(u,3,3.8);
  K.camTo(zk,[640,360,1],[430,520,1.45],()=>{
    dw_hub(t,{fail:f,out:o2,flow:u<1.4,hit:seg(u,1.4,2)});
    // 建玉の札（清算機関のそば）
    rr(245,470,190,44,10,{fill:'rgba(8,16,30,.95)',stroke:RED,lw:2.4,glow:RED,blur:10,a:ca});
    txt('破綻した D の建玉',340,493,17,INK,{w:700,a:ca});
    line(340,415,340,468,RED,2,{dash:[5,4],a:ca});
    K.stamp('払えない',pD[0]+95,pD[1]-70,RED,seg(u,1.5,2.1),{size:30,fade:seg(u,5.6,6.4)})});
  const a1=seg(u,5.4,6.2),a2=seg(u,8.8,9.6);
  rr(720,150,520,170,16,{fill:'rgba(8,16,30,.92)',stroke:RED,lw:2.6,a:a1});
  txt('最初の対応',750,184,17,RED,{al:'left',w:800,a:a1});
  txt('破綻した D への',750,226,24,INK,{al:'left',w:800,a:a1});
  txt('支払いと担保の引渡しを、まず止める',750,268,24,INK,{al:'left',w:800,a:a1});
  rr(720,350,520,170,16,{fill:'rgba(8,16,30,.92)',stroke:GREEN,lw:2.6,a:a2});
  txt('清算機関は',750,384,17,GREEN,{al:'left',w:800,a:a2});
  txt('A・B・C への義務を、',750,426,24,INK,{al:'left',w:800,a:a2});
  txt('果たし続ける必要がある',750,468,24,INK,{al:'left',w:800,a:a2});
  dw_note()},'tense');
cap(.5,4.8,'そのうちの 1 社、D が、払えなくなりました。');
cap(5,8.8,'まず、D への支払いと担保の引渡しを止めます。');
cap(9,12.8,'ほかの参加者への義務は、果たし続けます。');ev(1.6,'alarm');ev(3.2,'thud');ev(5.6,'tick');ev(9.2,'ok');

// ============================================================ 5. 破綻処理の流れ
const DW_STEPS=[
 {label:['破綻の認定','支払いの停止'],sub:'最初の対応',col:RED,d:'破綻した参加者への支払いと担保の引渡しを、まず止める'},
 {label:'ヘッジ',sub:'価格変動への対応',col:GOLD,d:'破綻者の建玉を、ヘッジする'},
 {label:'入札',sub:'建玉の処分',col:GOLD,d:'建玉を、入札にかけて処分する'},
 {label:'移管',sub:'顧客の建玉の引継ぎ',col:GOLD,d:'顧客の建玉を、ほかの参加者へ引き継ぐ'},
 {label:['破綻者の','資源の処分'],sub:'証拠金と基金の拠出',col:GOLD,d:'破綻者の証拠金と、清算基金の拠出を、損失に充てる'},
 {label:['順序に従った','負担'],sub:'残りの損失',col:TEAL,d:'残りの損失を、あらかじめ決めた順序で負担させる'}];
scene(15,'破綻処理の流れ',TAG,(u,d,t)=>{K.bg('paper',t);
  const cur=clamp(seg(u,1,10.5)*6,0,6),ci=Math.min(5,Math.floor(cur));
  K.steps(640,210,1180,DW_STEPS.map(s=>({label:s.label,sub:s.sub,col:s.col})),cur,{t,h:128,a:seg(u,.2,.9)});
  const sa=seg(u,1,1.8);
  rr(160,340,960,110,16,{fill:'rgba(8,16,30,.92)',stroke:DW_STEPS[ci].col,lw:2.4,a:sa});
  txt((ci+1)+'  '+DW_STEPS[ci].d,640,395,26,INK,{w:800,a:sa});
  txt('認定の条件や、ヘッジ・入札・移管の方法は、清算機関の規則で決まる',640,490,17,DIM,{a:seg(u,2,2.8)});
  const la=seg(u,11.2,12);
  K.num(480,610,DW_LOSS,{fmt:dw_n,unit:'億円',label:'建玉の処理で生じた損失（この例）',col:RED,size:56,a:la});
  K.burst(480,610,seg(u,11.2,12),RED,{r0:80,r:46});
  pill('この損失を、順序に従って負担させる',900,610,TEAL,{size:20,a:seg(u,12.6,13.4)});
  dw_note()},'cool');
cap(.5,4.6,'破綻の処理は、順を追って進みます。');
cap(5,10,'ヘッジ、入札、移管。建玉を、処分し、引き継ぎます。');
cap(10.4,14.6,'生じた損失は、あらかじめ決めた順序で負担します。');ev(1.2,'tick');ev(5,'tick');ev(9,'tick');ev(11.2,'big');

// ============================================================ 6. 損失 100 を滝で受け止める
const DW_K6=[[1.2,0],[2.6,55],[5.2,80],[6.8,DW_LOSS]],DW_T6=DW_CUM.slice(0,3).map(b=>dw_tc(DW_K6,b));
scene(14,'損失を、決まった順に受け止める',TAG,(u,d,t)=>{K.bg('grid',t);
  const L=dw_pl(u,DW_K6),F=dw_fall(262,64,560,590,L,{a:seg(u,.2,.8)});
  dw_pop(F,u,DW_T6,3);
  const R=dw_panel(870,120,370,L,{a:seg(u,.6,1.2)});
  const fa=seg(u,8,8.8);
  K.mtxt(DW_LOSS+' − '+DW_R.u[0]+' − '+DW_R.u[1]+' − '+DW_R.u[2]+' ＝ '+DW_R.u[3],1055,420,24,GOLD2,{a:fa});
  txt('4 段目の使用額',1055,392,16,DIM,{a:fa});
  txt('各段の使用額 ＝ min(残りの損失, その段の資源)',1055,470,16,DIM,{a:seg(u,9.4,10.2)});
  pill('届いたのは 4 段目まで。追加の負担は使わない',1055,560,GREEN,{size:18,a:seg(u,10.6,11.4)});
  dw_note()},'cool');
cap(.5,5,'処理の結果、損失が 100 億円になりました。');
cap(5.4,9.6,'損失は、上の段から、順に受け止められます。');
cap(10,13.6,'4 段目まで届き、25 億円が使われました。');DW_T6.forEach(tc=>ev(tc,'tick'));ev(8,'ok');

// ============================================================ 7. つまみ：損失を動かす
const DW_K7=[[1,0],[2.4,55],[5.6,80],[7.6,170],[9.8,DW_TOT],[11.4,DW_TOT],[14,DW_LOSS]],DW_T7=DW_CUM.map(b=>dw_tc(DW_K7,b));
scene(18,'つまみで、損失を動かす',TAG,(u,d,t)=>{K.bg('grid',t);
  const L=dw_pl(u,DW_K7),F=dw_fall(262,64,560,590,L,{a:seg(u,.2,.8)});
  dw_pop(F,u,DW_T7,5);
  const sa=seg(u,.6,1.2);
  K.slider(880,106,340,L/DW_MAX,'損失（億円）',{val:dw_n(L),a:sa});
  const R=dw_panel(870,176,370,L,{a:sa,title:' '});
  const R2=dw_use(L),ri=R2.u.reduce((m,v,i)=>v>1e-6?i:m,-1);
  if(ri>=0)pill(ri===4?'5 段目まで届いた':(ri+1)+' 段目まで届いた',1055,470,ri>=3?GOLD:GREEN,{size:20,a:sa});
  const pa=seg(u,10.2,11);
  txt('境目を越えるたびに、次の段へ',1055,540,18,INK,{a:seg(u,5.6,6.4)*(1-seg(u,9,9.6))});
  pill('5 段を使い切った',1055,540,RED,{size:20,a:pa*(1-seg(u,12,12.8))});
  const ea=seg(u,15.4,16.2);
  txt('例の損失 100 億円',1055,600,18,GOLD2,{a:ea});
  dw_note()},'cool');
cap(.5,5.4,'損失を動かすと、受け止める段が変わります。');
cap(5.8,10,'段の境目を越えるたびに、次の段へ進みます。');
cap(10.4,14.2,'5 段を使い切ると、この模型は限界です。');
cap(14.6,17.6,'例の 100 億円は、4 段目まで。');[0,3,4].forEach(i=>ev(DW_T7[i],'tick'));ev(14.2,'ok');

// ============================================================ 8. なぜこの順番か
scene(17,'なぜ、この順番なのか',TAG,(u,d,t)=>{K.bg('grid',t);
  const kL=DW_TOT*ease(seg(u,.8,16)),F=dw_fall(40,64,560,590,kL,{a:seg(u,.2,.8),names:true});
  const G=F.G,x0=F.colX-4,x1=F.colX+F.colW+4;
  const grp=[ // 段の範囲、色、見出し、説明、出る秒
    {a:0,b:2,c:DW_PC.a,h:'まず、破綻した本人の資源（'+DW_V[0]+' ＋ '+DW_V[1]+'）',s:['骨組みは共通。最初に、','本人の証拠金と基金を使う'],t:1.2},
    {a:2,b:3,c:DW_PC.b,h:'次に、清算機関の側（'+DW_V[2]+'）',s:['ある清算機関は、自らの負担を先に置く理由を、','リスク管理の動機を保つためと書く'],t:5.6},
    {a:3,b:4,c:DW_PC.c,h:'そのあと、ほかの参加者の拠出（'+DW_V[3]+'）',s:['破綻していない参加者が、','事前に預けた清算基金'],t:13.6},
    {a:4,b:5,c:DW_PC.d,h:'最後に、追加の負担（上限 '+DW_V[4]+'）',s:['上限つきなど。','事前には積み立てない'],t:15.4}];
  grp.forEach((g,i)=>{const ga=seg(u,g.t,g.t+.7),y0=G.y(g.a?DW_CUM[g.a-1]:0),y1=G.y(DW_CUM[g.b-1]);
    const nx=i<3?grp[i+1].t:99,fo=.6*seg(u,nx,nx+.6);
    rr(x0,y0-2,x1-x0,y1-y0+4,8,{stroke:g.c,lw:3,glow:g.c,blur:10,a:ga*(1-fo)});
    const py=92+i*140;
    rr(650,py,590,126,14,{fill:'rgba(8,16,30,.92)',stroke:g.c,lw:2.4,a:ga});
    K.badge(i+1,684,py+30,g.c,{r:18,fill:true,a:ga});
    K.fit(g.h,716,py+30,500,22,g.c,{al:'left',w:800,a:ga,min:16});
    g.s.forEach((l,j)=>K.fit(l,676,py+68+j*29,550,19,INK,{al:'left',a:ga,min:14}))});
  dw_note()},'cool');
cap(.4,4.6,'順番には、共通の骨組みがあります。');
cap(4.8,8.4,'まず本人の資源。次に、清算機関の側です。');
cap(8.6,13,'リスク管理の動機を保つため、と書く資料があります。');
cap(13.2,16.9,'そのあと、他の参加者。最後は、追加の負担。');ev(1.4,'tick');ev(5.8,'tick');ev(13.8,'tick');ev(15.6,'tick');

// ============================================================ 9. 清算機関ごとに、順序が違う
function dw_band(py,segs,k,label,sub,col,u,t0){
  const n=segs.length,X0=90,W=1100,w=W/n,hh=96,la=seg(u,t0,t0+.6);
  txt(label,X0,py-84,22,col,{al:'left',w:800,a:la});txt(sub,X0+W,py-84,16,DIM,{al:'right',a:la});
  segs.forEach((s,i)=>{const kk=seg(k,i,i+.8),xx=X0+i*w;if(kk<=0)return;
    rr(xx+4,py-hh/2,w-8,hh,12,{fill:'rgba(8,16,30,.94)',stroke:DW_PC[s.p],lw:2.6,glow:DW_PC[s.p],blur:8,a:kk});
    rr(xx+4,py-hh/2,w-8,12,[12,12,0,0],{fill:DW_PC[s.p],a:kk*.55});
    K.badge(i+1,xx+26,py-hh/2-1,DW_PC[s.p],{r:15,fill:true,a:kk});
    K.fit(s.l,xx+w/2,py-2,w-24,18,INK,{w:700,a:kk,min:14});
    if(s.s)K.fit(s.s,xx+w/2,py+28,w-24,14,DIM,{a:kk,min:14})})}
scene(14,'清算機関ごとに、順序が違う',TAG,(u,d,t)=>{K.bg('grid',t);
  const B1=[{p:'a',l:'破綻者の資源'},{p:'b',l:'清算機関の拠出'},{p:'c',l:'参加者の拠出'},{p:'d',l:'追加の負担',s:'積み立てなし'}];
  const B2=[{p:'a',l:'破綻者の担保'},{p:'b',l:'市場による補償'},{p:'b',l:'清算機関の補填'},{p:'c',l:'参加者の清算基金'},{p:'d',l:'追加の負担',s:'上限つき'},{p:'d',l:'勝ち方による補填',s:'意味は規則で'}];
  dw_band(215,B1,seg(u,1,4.2)*4,'ある清算機関の公表文：4 層','1 段目から順に',TEAL,u,.6);
  dw_band(410,B2,seg(u,4.8,10)*6,'別の清算機関の公表文：6 段','1 段目から順に',GOLD,u,4.4);
  // 凡例
  const LG=[['a','破綻した参加者の資源'],['b','清算機関・取引所側の資源'],['c','破綻していない参加者の事前の拠出'],['d','追加の負担']];
  let lx=90;const la=seg(u,1,1.8);
  LG.forEach(g=>{const w=tw(g[1],16,600)+34;rr(lx,512,16,16,4,{fill:DW_PC[g[0]],a:la});txt(g[1],lx+24,521,16,INK,{al:'left',w:600,a:la});lx+=w+26});
  pill('段ごとに、1 対 1 で対応させない',640,584,RED,{size:20,a:seg(u,11.2,12)});
  txt('段の数がちがうのは、制度がちがうから。安全性の優劣ではない',640,638,18,INK,{a:seg(u,12,12.8)});
  dw_note()},'cool');
cap(.5,4.8,'段の数も、語も、清算機関ごとに違います。');
cap(5,10.4,'ある資料は 4 層、別の資料は 6 段で書いています。');
cap(10.8,13.6,'段ごとに、1 対 1 にはできません。');ev(1.6,'tick');ev(5.4,'tick');ev(8,'tick');ev(11.4,'no');

// ============================================================ 10. それでも足りないとき
const DW_K10=[[1,DW_TOT],[1.8,DW_TOT],[5,250]];
scene(15,'5 段でも足りないとき',TAG,(u,d,t)=>{K.bg('grid',t);
  const L=dw_pl(u,DW_K10),F=dw_fall(262,64,560,590,L,{a:seg(u,.2,.8),rest:true});
  const sa=seg(u,.6,1.2);
  K.slider(880,106,340,L/DW_MAX,'損失（億円）',{val:dw_n(L),a:sa});
  const R=dw_panel(870,176,370,L,{a:sa,rest:true,title:' '});
  if(dw_use(L).rest>0.5)K.stamp('足りない',F.cx+285,F.G.y(DW_TOT+DW_REST*.5),RED,seg(u,2.6,3.2),{size:30,fade:seg(u,7,8)});
  const rest=dw_use(L).rest;
  const a1=seg(u,6,6.8),a2=seg(u,9.4,10.2),a3=seg(u,11.4,12.2);
  pill('追加の負担も、上限の '+DW_V[4]+' まで',1055,507,DW_PC.d,{size:19,a:a1});
  pill('残り '+dw_n(dw_use(250).rest)+' は、5 段の外',1055,553,RED,{size:19,a:a2});
  pill('扱いは、清算機関の規則で確かめる',1055,599,GOLD,{size:18,a:a3});
  dw_note()},'tense');
cap(.5,4.6,'損失がもっと大きくなると、どうなるのか。');
cap(5,9,'5 段を使い切っても、まだ足りない分が出ます。');
cap(9.2,13.8,'250 億円なら、残りは 25 億円です。');
ev(2.8,'no');ev(6.2,'tick');ev(9.6,'tick');ev(11.6,'ok');

// ============================================================ 11. 備えの大きさ：上位 2 社
const DW_EX=[['D',DW_LOSS-DW_V[0]],['A',25],['B',15],['C',10]];     // 損失が証拠金を超える額（D は例の値。A・B・C は説明用の架空）
const DW_EX2=DW_EX[0][1]+DW_EX[1][1];
scene(15,'備えの大きさ：上位 2 社',TAG,(u,d,t)=>{K.bg('paper',t);
  const bx=110,by=520,bw=110,gap=50,sc=7,ba=seg(u,.4,1);
  txt('証拠金を超える損失（億円・架空）',330,60,20,INK,{w:800,a:ba});
  line(bx-20,by,bx+4*(bw+gap)-30,by,'rgba(147,160,181,.7)',2,{a:ba});
  DW_EX.forEach((e,i)=>{const xx=bx+i*(bw+gap),g=ease(seg(u,1+i*.7,2.4+i*.7)),hh=e[1]*sc*g,top2=i<2,c=top2?(i?BLUE:GOLD):DIM;
    rr(xx,by-hh,bw,hh,6,{fill:mix(c,'#0b1626',.72),stroke:c,lw:2.4});
    K.mtxt(dw_n(e[1]*g),xx+bw/2,by-hh-18,22,c===DIM?INK:c,{w:800,a:g});
    txt('参加者 '+e[0],xx+bw/2,by+26,18,INK,{w:700,a:ba})});
  // 2 社の括り
  const ka=seg(u,5,5.8);
  rr(bx-10,150,2*bw+gap+20,by-150+8,14,{stroke:GOLD,lw:3,dash:[9,6],glow:GOLD,blur:8,a:ka});
  K.num(bx+bw+gap/2,128,DW_EX2,{fmt:dw_n,unit:'億円',label:'上位 2 社の合計',col:GOLD,size:44,a:ka});
  txt('D の 40 ＝ 損失 100 − 証拠金 60（例の値）',330,610,16,DIM,{a:seg(u,2.6,3.4)});
  // 右：基準
  const ra=seg(u,6.4,7.2),rb=seg(u,8.6,9.4),rc=seg(u,11,11.8);
  rr(720,130,520,150,14,{fill:'rgba(8,16,30,.92)',stroke:TEAL,lw:2.4,a:ra});
  txt('清算基金の大きさ（ある清算機関の資料）',745,160,17,TEAL,{al:'left',w:800,a:ra});
  txt('損失が証拠金を超える、',745,200,22,INK,{al:'left',w:800,a:ra});txt('上位 2 社が同時に破綻する場合に備える',745,238,22,INK,{al:'left',w:800,a:ra});
  rr(720,300,520,170,14,{fill:'rgba(8,16,30,.92)',stroke:BLUE,lw:2.4,a:rb});
  txt('国際的な基準',745,330,17,BLUE,{al:'left',w:800,a:rb});
  txt('一般の清算機関は、最大の 1 先の破綻',745,370,20,INK,{al:'left',w:700,a:rb});
  txt('複雑なリスクや、複数の法域で重要な',745,408,20,INK,{al:'left',w:700,a:rb});txt('清算機関には、2 先を含む範囲を求める',745,440,20,INK,{al:'left',w:700,a:rb});
  pill('すべての清算機関に 2 先が求められるわけではない',980,520,GOLD,{size:18,a:rc});
  dw_note()},'cool');
cap(.5,5.4,'ある清算機関は、清算基金を、上位 2 社に備えて決めます。');
cap(5.8,10.4,'証拠金を超える損失の、上位 2 社の合計です。');
cap(10.8,14.6,'国際的な基準は、1 先と 2 先を区別します。');ev(1.6,'tick');ev(2.3,'tick');ev(5.2,'ok');ev(11.2,'tick');

// ============================================================ 12. 実務の目
scene(13,'実務の目：請求と、公表文の版',TAG,(u,d,t)=>{K.bg('desk',t,{ground:false});
  txt('清算機関からの請求は、別の項目に分ける',365,100,24,GOLD,{w:800,a:seg(u,.3,.9)});
  K.table(50,140,{cols:[{label:'請求の種類',w:190},{label:'中身',w:440}],
    rows:[[{s:'証拠金',col:GOLD},'損失に備えて預ける'],[{s:'清算基金',col:BLUE},'証拠金で足りないときに備えて預ける'],[{s:'追加の負担',col:'#B79CF2'},'事前に積み立てない。上限つきなど']],
    k:seg(u,.8,5)*3,rowH:96,hdrH:52,size:21,hsize:18,col:GOLD,a:seg(u,.5,1.1)});
  txt('順序と金額は、公表文の版つきで残す',950,100,24,GOLD,{w:800,a:seg(u,6,6.6)});
  // 版ごとの 5 段（説明用の架空の値。版が変わると額が変わる）
  const VER=[[DW_V,'版 1'],[[60,10,5,120,50],'版 2'],[[60,10,5,120,40],'版 3']],sc=.9,by=470;
  VER.forEach((vr,i)=>{const xx=760+i*170,ga=ease(seg(u,6.6+i*1.4,7.6+i*1.4)),tot=vr[0].reduce((q,v)=>q+v,0)*sc*ga;let cy=by-tot;const top=cy;
    vr[0].forEach((v,j)=>{const hh=v*sc*ga,ch=i>0&&v!==VER[i-1][0][j];
      rr(xx,cy,110,hh,3,{fill:mix(DW_COL[j],'#0b1626',.7),stroke:ch?GREEN:DW_COL[j],lw:ch?3.2:1.6,glow:ch?GREEN:null,blur:8,a:ga});
      if(hh>18)K.mtxt(String(v),xx+55,cy+hh/2,15,ch?GREEN:INK,{a:ga});cy+=hh});
    txt(vr[1],xx+55,by+26,20,INK,{w:800,a:ga});txt('公表の日付つき',xx+55,by+50,14,DIM,{a:ga});
    if(i>0)txt('改定',xx+55,top-16,16,GREEN,{w:800,a:seg(u,8.2+i*1.4,8.8+i*1.4)})});
  const ba=seg(u,11.4,12.2);
  pill('変更の公表を、日付つきで追えるか',900,580,GREEN,{size:20,a:ba});
  pill('金額は、時点で変わる',900,636,TEAL,{size:20,a:seg(u,12,12.8)});
  dw_note()},'cool');
cap(.5,5.6,'請求は、証拠金、清算基金、追加の負担を、別の項目に。');
cap(6,10.6,'順序と金額は、公表文の版つきで、残します。');
cap(10.8,12.9,'変更を、日付つきで追う。');ev(1,'tick');ev(7,'tick');ev(9.8,'tick');ev(11.4,'ok');

// ============================================================ 13. 落とし穴
function dw_pane(px,py,w,h,col,a,head){rr(px,py,w,h,14,{fill:'rgba(8,16,30,.9)',stroke:col,lw:2.2,a});txt(head,px+20,py+30,20,col,{al:'left',w:800,a})}
scene(15,'落とし穴',TAG,(u,d,t)=>{K.bg('desk',t,{ground:false});
  const W=560,Hh=270;
  // ① 1 対 1 に対応させない
  let a=seg(u,.3,.9);dw_pane(60,80,W,Hh,GOLD,a,'① 段を 1 対 1 に結ばない');
  [4,6].forEach((n,r)=>{for(let i=0;i<n;i++){const ww=(W-60)/n;rr(90+i*ww+2,150+r*70,ww-4,40,6,{fill:mix(DW_PC['abcd'[Math.min(3,Math.round(i*3/(n-1)))]],'#0b1626',.7),stroke:DW_PC['abcd'[Math.min(3,Math.round(i*3/(n-1)))]],lw:2,a})}});
  K.cross(60+W/2,240,34,RED,seg(u,2,2.6));
  txt('4 層と 6 段は、段の数も語も違う',60+W/2,320,16,INK,{a:seg(u,1.2,1.8)});
  // ② 金額は時点で変わる
  a=seg(u,3.2,3.8);dw_pane(660,80,W,Hh,TEAL,a,'② 金額は、時点で変わる');
  [['版 1',60],['版 2',80],['版 3',70]].forEach((v,i)=>{const g=ease(seg(u,4+i*.6,5+i*.6)),xx=720+i*150;rr(xx,296-v[1]*1.5*g,90,v[1]*1.5*g,5,{fill:mix(TEAL,'#0b1626',.7),stroke:TEAL,lw:2,a});txt(v[0],xx+45,314,16,INK,{a})});
  line(700,296,1160,296,'rgba(147,160,181,.6)',1.5,{a});
  txt('同じ段でも、版が変わると額が変わる（架空）',660+W/2,343,16,INK,{a:seg(u,5.8,6.4)});
  // ③ 実験台の 5 段は架空
  a=seg(u,6.4,7);dw_pane(60,380,W,Hh,BLUE,a,'③ この例の 5 段は、架空の模型');
  DW_V.forEach((v,i)=>{rr(90+i*100,460,88,40+0,6,{fill:mix(DW_COL[i],'#0b1626',.72),stroke:DW_COL[i],lw:2,a});K.mtxt(String(v),134+i*100,480,20,INK,{a})});
  K.stamp('架空',60+W/2+150,570,RED,seg(u,7.6,8.2),{size:34});
  txt('実際の順序や金額ではない',60+W/2-60,590,16,INK,{a:seg(u,7.4,8)});
  // ④ 定義のない語
  a=seg(u,9.6,10.2);dw_pane(660,380,W,Hh,'#B79CF2',a,'④ 定義のない語を、決めつけない');
  K.mtxt('？',660+W/2-190,500,86,'#B79CF2',{a:seg(u,10.4,11)});
  txt('「勝ち方の参加者による補填」',660+W/2+30,470,20,INK,{w:700,a:seg(u,10.6,11.2)});
  txt('意味は、資料に書かれていない',660+W/2+30,510,17,DIM,{a:seg(u,11,11.6)});
  txt('清算機関の規則で確かめる',660+W/2+30,546,17,GOLD,{a:seg(u,11.4,12)});
  dw_note()},'tense');
cap(.5,3.6,'段は、1 対 1 に結べません。');
cap(3.8,6.6,'金額は、時点で変わります。');
cap(6.8,9.8,'例の 5 段は、架空の模型。');
cap(10,14.6,'定義のない語は、決めつけず、規則で確かめます。');ev(2.2,'no');ev(5.5,'tick');ev(7.8,'big');ev(10.6,'tick');

// ============================================================ 14. まとめ
scene(12,'',TAG,(u,d,t)=>{K.bg('grid',t,{dim:.2});
  K.recap(u,['損は、決まった順に、段ごとに受け止める','まず本人、次に清算機関、そのあと他の参加者','最後は追加の負担。足りない分は規則で確かめる','段の数や金額は、清算機関と時点で変わる'],{col:TEAL,step:1.5})},'bright');
cap(.5,5.6,'まず本人。次に清算機関の側。そのあと、ほかの参加者。');
cap(6,11.4,'最後が追加の負担。順序と金額は、版で確かめます。');ev(.8,'tick');ev(2.3,'tick');ev(3.8,'tick');ev(5.3,'ok');

// ============================================================ 15. しめ
scene(14,'',TAG,(u,d,t)=>{endcard(u,t,'損は、決まった順に受け止める。','しくみの説明であり、投資の助言ではありません');
  txt('数字はすべて架空の例です',640,440,20,DIM,{a:seg(u,2.4,3.2)})},'bright');
cap(.8,7,'順序を知れば、1 社の失敗の行き先が見えてくる。');ev(2,'big');
