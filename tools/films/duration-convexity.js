// デュレーションとコンベクシティ — 価格は、金利にどれだけ感じるか（金利と国債 第5章）
// 筋：架空の 1 本の債券（利率 2％・残り 10 年・年 1 回払い・額面 100・利回り 2％で価格 100）を最後まで追う。
//   受取りの重心 → 修正デュレーション → 接線と曲線（近似のずれ）→ 曲がり → DV01 → 条件で変わる → 実務 → 落とし穴
const TAG=['DURATION',GOLD];

// ---------------------------------------------------------------- 前提（画面の数字はすべてここから計算する）
const DC_MINUS='\u2212';
const DC_C=2,DC_Y=2,DC_N=10;
const dc_b=(y,n,c)=>K.bond(c==null?DC_C:c,y,n==null?DC_N:n);      // 債券の計算（額面 100、年 1 回払い）
const dc_p=y=>dc_b(y).price;                                        // 価格（例の債券）
const DC_0=dc_b(DC_Y),DC_PRICE=Math.round(DC_0.price*1e6)/1e6,DC_MAC=DC_0.macD,DC_MOD=DC_0.modD;
const dc_apx=dy=>DC_PRICE*(1-DC_MOD*dy/100);                        // 近似の価格（dy は利回りの変化。％ポイント）
const dc_chg=p=>(p/DC_PRICE-1)*100;                                 // 価格の変化率（％）
const dc_pct=v=>(v<0?DC_MINUS:'+')+Math.abs(v).toFixed(2)+'％';
const dc_bp=y=>{const v=Math.round((y-DC_Y)*100);return(v>0?'+':v<0?DC_MINUS:'')+Math.abs(v)+' bp'};
const DC_DV01=DC_MOD*DC_PRICE*0.0001;                               // 額面 100 あたりの 1bp の価格変化（円）
const DC_ROWS=[];for(let i=1;i<=DC_N;i++){const cf=DC_C+(i===DC_N?100:0),df=Math.pow(1+DC_Y/100,-i);DC_ROWS.push({t:i,cf,df,pv:cf*df,tpv:i*cf*df})}
const DC_SUMPV=DC_ROWS.reduce((s,r)=>s+r.pv,0),DC_SUMT=DC_ROWS.reduce((s,r)=>s+r.tpv,0);
const dc_note=a=>txt('説明用の例（架空の債券）',1240,700,14,DIM,{al:'right',a:a==null?1:a});

// 年の線に、現在価値の棒を立ててつり合わせる絵。f＝支点の位置（年）、a＝濃さ、kb＝棒の立ち上がり（0〜1）
function dc_beam(f,a,kb){const X0=110,XW=1020,by=440,X=tt=>X0+tt/10*XW,SC=7,CAP=150;
  let tor=0;DC_ROWS.forEach(r=>{tor+=r.pv/DC_SUMPV*(r.t-f)});
  const ang=Math.max(-.1,Math.min(.1,tor*.03));
  x.save();x.globalAlpha*=a;
  line(X(0)-10,by+150,X(10)+30,by+150,'rgba(147,160,181,.7)',2);
  for(let tt=0;tt<=10;tt++){line(X(tt),by+144,X(tt),by+156,'rgba(147,160,181,.7)',1.5);K.mtxt(tt===10?'10（満期）':String(tt),X(tt),by+174,14,DIM)}
  txt('年',X(10)+68,by+150,16,DIM,{al:'left',w:700});
  x.save();x.translate(X(f),by);x.rotate(ang);x.translate(-X(f),-by);
  rr(X(0)-26,by-7,XW+52,14,6,{fill:'#c9d3e6',stroke:INK,lw:1.5});
  DC_ROWS.forEach(r=>{const g=ease(seg(kb,(r.t-1)/10*.7,(r.t-1)/10*.7+.3));if(g<=0)return;
    const full=r.pv*SC,hh=Math.min(CAP,full)*g,xx=X(r.t),top=by-7-hh;
    rr(xx-17,top,34,hh,3,{fill:'rgba(217,184,74,.30)',stroke:GOLD,lw:2});
    if(full>CAP){rr(xx-21,by-7-CAP*.55-4,42,9,0,{fill:'#0b1626'});line(xx-22,by-7-CAP*.55+4,xx+22,by-7-CAP*.55-5,INK,2);line(xx-22,by-7-CAP*.55+9,xx+22,by-7-CAP*.55,INK,2)}
    K.mtxt(r.pv.toFixed(2),xx,top-14,14,GOLD2,{a:g})});
  x.restore();
  const fx=X(f);
  x.save();x.beginPath();x.moveTo(fx,by+8);x.lineTo(fx-32,by+112);x.lineTo(fx+32,by+112);x.closePath();x.fillStyle='#0b1626';x.fill();x.strokeStyle=GOLD;x.lineWidth=3;x.shadowColor=GOLD;x.shadowBlur=12;x.stroke();x.restore();
  x.restore();return {X,tor,ang}}

// ============================================================ 1. 題
scene(6,'',TAG,(u,d,t)=>{K.bg('grid',t);
  const P=K.plot(160,330,960,300,{xr:[0,6],yr:[70,125],xt:[],yt:[],grid:false,frame:false,a:seg(u,.2,.8)});
  K.fn(P,dc_p,{k:ease(seg(u,.4,2.8)),col:GOLD});
  K.tangent(P,dc_p,2,{len:480,k:ease(seg(u,2.6,3.8)),col:TEAL});
  K.dot(P,2,DC_PRICE,{pulse:t,a:seg(u,2.2,2.8)});
  title('デュレーションとコンベクシティ','価格は、金利にどれだけ感じるか',seg(u,.4,1.4),{y:190,size:62,k:'金利と国債'})},'cool');
cap(.6,5.6,'債券の価格は、金利の動きに、どれだけ敏感なのか。');ev(.5,'ping');ev(2.8,'tick');ev(3.6,'whoosh');

// ============================================================ 2. つかみ
scene(13,'1 つの数で言えるか',TAG,(u,d,t)=>{K.bg('grid',t);
  K.qa(u,['利回りが 1％ポイント動くと、','債券の価格は何％動くか'],{sub:'1 つの数で言えれば、債券どうしを比べられる'});
  const items=[['デュレーション','動きやすさを、年で表す',TEAL],['DV01','1bp の動きを、金額で表す',GOLD],['コンベクシティ','線の曲がり',GREEN]];
  items.forEach((it,i)=>{const a=seg(u,7.2+i*1.3,7.9+i*1.3),px=230+i*410;
    pill(it[0],px,590,it[2],{size:22,a});txt(it[1],px,632,18,INK,{a})})},'cool');
cap(.5,6.4,'利回りが 1％ポイント動いたら、債券の価格は何％動くのか。');
cap(6.8,9.6,'答えを、1 つの数にしたい。');
cap(9.8,12.8,'年と、金額と、曲がりの 3 つです。');ev(.5,'ping');ev(7.4,'tick');ev(8.7,'tick');ev(10,'tick');

// ============================================================ 3. 例の前提
scene(14,'最後まで追う、1 本の債券',TAG,(u,d,t)=>{K.bg('paper',t);
  pill('説明用の例：架空の債券',640,66,GOLD,{size:20,a:seg(u,.2,.8)});
  const items=DC_ROWS.map(r=>({t:r.t,v:r.cf}));
  K.cashflows(80,520,700,items,{k:seg(u,1.4,6),h:300,tmax:10,a:seg(u,.8,1.4)});
  txt('受取り（額面 100 円あたり）',80,170,18,INK,{al:'left',w:700,a:seg(u,1.4,2)});
  txt('毎年の利息 2 と、10 年目の額面 100',80,200,16,DIM,{al:'left',a:seg(u,1.4,2)});
  K.table(850,120,{cols:[{label:'条件',w:150},{label:'この債券',w:240,al:'r'}],
    rows:[['利率','年 '+DC_C+'％'],['残り','10 年'],['利払い','年 1 回'],['額面','100 円'],['利回り','年 '+DC_Y+'％']],
    k:seg(u,2.4,6.4)*5,rowH:48,size:19,col:GOLD,hdrH:42,a:seg(u,2.2,2.8)});
  K.num(1040,500,DC_PRICE,{fmt:v=>v.toFixed(2),unit:'円',label:'価格（受取りの現在価値の合計）',col:GOLD,size:56,a:seg(u,7.4,8.2)});
  pill('利回りが利率と同じだから、価格は額面と同じ',640,640,TEAL,{size:19,a:seg(u,9.6,10.4)});
  dc_note(seg(u,.8,1.4))},'cool');
cap(.5,5.4,'1 本の債券で、最後まで追います。架空の債券です。');
cap(5.8,9.4,'利率 2％、残り 10 年、年に 1 回の払い。');
cap(9.8,13.4,'利回りも 2％。だから価格は 100 です。');ev(.6,'ping');ev(3,'tick');ev(7.6,'ok');

// ============================================================ 4. 表に 1 列足す
scene(14,'現在価値の表に、1 列足す',TAG,(u,d,t)=>{K.bg('paper',t);
  const f2=v=>v.toFixed(2);
  const f4=v=>v.toFixed(4);
  const rows=DC_ROWS.map(r=>[String(r.t),String(r.cf),r.df.toFixed(5),f4(r.pv),f4(r.tpv)]);
  rows.push([{s:'合計',col:GOLD},'',{s:'',col:GOLD},{s:f2(DC_SUMPV),col:GOLD},{s:f2(DC_SUMT),col:GOLD}]);
  const k=seg(u,.8,8.4)*rows.length;
  K.table(50,100,{cols:[{label:'年 t',w:90,al:'c'},{label:'受取り',w:120,al:'r'},{label:'割引係数',w:170,al:'r'},{label:'現在価値',w:170,al:'r'},{label:['t × 現在価値','（足した列）'],w:210,al:'r'}],
    rows,k,rowH:40,hdrH:56,size:18,col:GOLD,mono:true,hl:u>9?[[9,-1,GOLD]]:[]});
  const a1=seg(u,8.6,9.2),a2=seg(u,9.6,10.2),a3=seg(u,10.6,11.4);
  K.num(1080,150,DC_SUMT,{fmt:f2,label:'t × 現在価値の合計',col:TEAL,size:48,a:a1});
  K.num(1080,280,DC_SUMPV,{fmt:f2,label:'価格（現在価値の合計）',col:GOLD,size:48,a:a2});
  txt('割り算',1080,365,18,DIM,{a:a3});
  K.burst(1080,460,seg(u,10.8,11.6),GOLD,{r0:58,r:36});
  K.num(1080,460,DC_SUMT/DC_SUMPV,{fmt:f2,unit:'年',label:'マコーレー・デュレーション',col:GREEN,size:60,a:a3});
  dc_note()},'cool');
cap(.5,5.8,'現在価値の表に、1 列だけ足します。年数を掛けるのです。');
cap(6,10.2,'年数×現在価値を足して、価格で割ります。');
cap(10.4,13.6,'答えは、約 9.16 年です。');ev(1,'tick');ev(4.5,'tick');ev(8.8,'up');ev(10.8,'ok');

// ============================================================ 5. てんびん：現在価値の重心
scene(16,'受取りの重心が、デュレーション',TAG,(u,d,t)=>{K.bg('paper',t);
  const f=5.5+(DC_MAC-5.5)*ease(seg(u,5,11));
  const kz=clamp(seg(u,11.6,12.8)-seg(u,15,15.8));
  let B;
  K.camTo(kz,[640,360,1],[960,420,1.25],()=>{B=dc_beam(f,seg(u,.3,1),seg(u,1.2,4.4))});
  K.num(250,128,f,{fmt:v=>v.toFixed(2),unit:'年',label:'支点の位置',col:GOLD,size:56,a:seg(u,3.6,4.4)});
  const bal=Math.abs(B.tor)<.02,rt=B.tor>0;
  const sa=seg(u,3.6,4.4);
  pill(bal?'つり合った':(rt?'右（遠い年）が重い':'左（近い年）が重い'),640,128,bal?GREEN:RED,{size:22,a:sa});
  K.stamp('9.16 年',1060,200,GREEN,seg(u,11.8,12.6),{size:34});
  pill('支点 ＝ 現在価値の重心 ＝ マコーレー・デュレーション',640,652,GOLD,{size:19,a:seg(u,12.6,13.4)});
  txt('棒の高さ ＝ 現在価値（10 年目は、途中を省いて描いた）',40,700,14,DIM,{al:'left',a:seg(u,2,2.6)});
  dc_note()},'cool');
cap(.5,4.6,'受取りを、いまの価値に直して、年の線にのせます。');
cap(5,11,'支点を右へずらして、つり合う場所を探します。');
cap(11.6,15.6,'つり合う場所が、デュレーション。満期より手前です。');ev(1.6,'tick');ev(3.4,'tick');ev(11.6,'big');ev(12,'ok');

// ============================================================ 6. 修正デュレーション
scene(14,'修正デュレーションで、見積もる',TAG,(u,d,t)=>{K.bg('grid',t);
  const P=K.plot(40,70,830,520,{xr:[0,6],yr:[70,125],xt:[0,1,2,3,4,5,6],yt:[70,80,90,100,110,120],fx:v=>v+'％',xl:'利回り（年）',yl:'価格（額面 100）'});
  K.fn(P,dc_p,{k:ease(seg(u,.3,2)),col:GOLD});
  K.tangent(P,dc_p,2,{len:440,k:ease(seg(u,2.2,3.6)),label:'接線の傾き ＝ デュレーション'});
  K.dot(P,2,DC_PRICE,{label:'いま '+DC_PRICE.toFixed(2),at:'l',pulse:t,a:seg(u,1.6,2.2)});
  const sy=DC_Y+.25*ease(seg(u,8,10.5)),sa=seg(u,7.6,8.2);
  K.move(P,DC_Y,sy,P.yr[0]+5,{col:RED,label:dc_bp(sy),k:1,a:sa});
  K.dot(P,sy,dc_p(sy),{r:5,a:sa});K.dot(P,sy,dc_apx(sy-DC_Y),{r:5,col:TEAL,a:sa});
  const a1=seg(u,4,4.8),a2=seg(u,5.2,6),a3=seg(u,6.6,7.4);
  txt('修正デュレーション ＝ マコーレー ÷ (1＋利回り)',1075,112,16,DIM,{w:700,a:a1});
  K.mtxt(DC_MAC.toFixed(3)+' ÷ '+(1+DC_Y/100).toFixed(2),1075,160,28,INK,{a:a1});
  K.num(1075,250,DC_MOD,{fmt:v=>v.toFixed(2),label:'修正デュレーション',col:TEAL,size:56,a:a2});
  K.num(1075,400,-DC_MOD*1,{fmt:dc_pct,label:'利回り +100 bp のときの近似',col:RED,size:44,a:a3});
  txt('価格の変化率 ≈ − 修正デュレーション × 利回りの変化',1075,470,15,DIM,{a:a3});
  pill('小さな動き（+25 bp）なら、接線と曲線はほぼ重なる',455,625,GOLD,{size:18,a:seg(u,10.6,11.4)});
  dc_note()},'cool');
cap(.5,5,'傾きを、価格の変化率として使うのが、修正デュレーション。');
cap(5.3,8.4,'マコーレーを、1 ＋ 利回りで割ります。');
cap(8.8,13.4,'小さな動きなら、この見積もりで十分です。');ev(2.4,'tick');ev(5.2,'tick');ev(6.8,'ok');ev(9,'tick');

// ============================================================ 7. 大きな動きで、ずれる
scene(16,'大きく動くと、接線から離れる',TAG,(u,d,t)=>{K.bg('grid',t);
  const P=K.plot(40,70,830,580,{xr:[0,4],yr:[80,120],xt:[0,1,2,3,4],yt:[80,90,100,110,120],fx:v=>v+'％',xl:'利回り（年）',yl:'価格（額面 100）'});
  K.fn(P,dc_p,{k:1,col:GOLD});
  K.tangent(P,dc_p,DC_Y,{len:760,col:TEAL});
  const y=DC_Y+ease(seg(u,1.5,3.5))-2*ease(seg(u,5.8,8.6))+3*ease(seg(u,10.4,13.6));
  const ex=dc_p(y),ap=dc_apx(y-DC_Y),sa=seg(u,.8,1.4);
  K.dot(P,y,ex,{col:GOLD,r:6,a:sa});K.dot(P,y,ap,{col:TEAL,r:6,a:sa});
  if(Math.abs(ex-ap)>.03)K.gap(P,y,ap,ex,{label:'開き '+(ex-ap).toFixed(2),col:GREEN});
  K.legend(P.x1-250,P.y0+10,[[GOLD,'正確な価格（再計算）'],[TEAL,'近似（接線）']],{col:true});
  K.slider(930,150,290,y/4,'利回り',{val:y.toFixed(2)+'％',a:sa});
  K.num(1075,262,y-DC_Y,{fmt:v=>(v>.001?'+':v<-.001?DC_MINUS:'')+Math.abs(v*100).toFixed(0),unit:'bp',label:'利回りの変化',col:INK,size:40,a:sa});
  K.num(1075,382,dc_chg(ap),{fmt:dc_pct,label:'近似の変化率',col:TEAL,size:40,a:sa});
  K.num(1075,502,dc_chg(ex),{fmt:dc_pct,label:'正確な変化率',col:GOLD,size:40,a:sa});
  const ga=seg(u,13.8,14.4);pill('この債券では、曲線はいつも接線の上',1075,610,GREEN,{size:20,a:ga});
  dc_note()},'cool');
cap(.5,5.2,'+100 bp。近似 −8.98％、正確は −8.53％。');
cap(5.6,10.2,'−100 bp。近似 +8.98％、正確は +9.47％。');
cap(10.4,15.6,'どちらへ動いても、正確な価格が上。動くほど開きます。');ev(2.6,'tick');ev(7,'tick');ev(12,'tick');ev(14,'ok');

// ============================================================ 8. 曲がり＝傾きが変わる
scene(13,'曲がり ＝ 傾きが一定でない',TAG,(u,d,t)=>{K.bg('grid',t);
  const P=K.plot(40,70,830,540,{xr:[0,8],yr:[55,125],xt:[0,1,2,3,4,5,6,7,8],yt:[60,80,100,120],fx:v=>v+'％',xl:'利回り（年）',yl:'価格（額面 100）'});
  K.fn(P,dc_p,{k:ease(seg(u,.3,2)),col:GOLD});
  const y=.5+7*ease(seg(u,3,10)),sa=seg(u,2.4,3);
  [1,2,4,6].forEach(v=>K.tangent(P,dc_p,v,{len:200,col:TEAL,lw:1.6,a:sa*.45}));
  K.tangent(P,dc_p,y,{len:360,col:TEAL,a:sa});
  K.dot(P,y,dc_p(y),{pulse:t,a:sa});
  const m=dc_b(y);
  K.num(1075,150,y,{fmt:v=>v.toFixed(1),unit:'％',label:'利回り',col:GOLD,size:44,a:sa});
  K.num(1075,290,m.macD,{fmt:v=>v.toFixed(2),unit:'年',label:'マコーレー・デュレーション',col:TEAL,size:44,a:sa});
  K.num(1075,430,dc_p(y),{fmt:v=>v.toFixed(1),label:'価格',col:INK,size:44,a:sa});
  pill('線が曲がっている ＝ 場所で傾きが変わる',455,632,GREEN,{size:19,a:seg(u,10.4,11.2)});
  dc_note()},'cool');
cap(.5,4.6,'価格の線は、まっすぐではなく、曲がっています。');
cap(5,9.4,'利回りが上がるほど、線は寝て、傾きはゆるやかになる。');
cap(9.8,12.8,'この曲がりが、コンベクシティです。');ev(2.6,'tick');ev(6,'tick');ev(10.6,'ok');

// ============================================================ 9. DV01：1bp に寄る
scene(14,'DV01：1 bp に寄る',TAG,(u,d,t)=>{K.bg('grid',t);
  const e=ease(seg(u,1.2,7)),hw=2*Math.pow(.05/2,e),hh=11.2*hw;
  const P=K.plot(40,70,830,560,{xr:[DC_Y-hw,DC_Y+hw],yr:[DC_PRICE-hh,DC_PRICE+hh],fx:v=>String(parseFloat(v.toPrecision(10))).replace('-',DC_MINUS)+'％',xl:'利回り（年）',yl:'価格（額面 100）'});
  K.fn(P,dc_p,{k:1,col:GOLD,n:200});
  K.tangent(P,dc_p,DC_Y,{len:900,col:TEAL,lw:2});
  K.dot(P,DC_Y,DC_PRICE,{pulse:t,a:seg(u,.4,1)});
  const m=seg(u,8.2,9.6),p1=dc_p(DC_Y+.01);
  if(m>0){K.move(P,DC_Y,DC_Y+.01,DC_PRICE+hh*.55,{col:RED,label:'1 bp ＝ 0.01％ポイント',k:m});
    K.vline(P,DC_Y+.01,{col:RED,k:m,to:p1,solid:true});K.hline(P,DC_PRICE,{k:m,col:RED,to:DC_Y+.01});
    K.dot(P,DC_Y+.01,p1,{r:5,col:GOLD,a:m})}
  if(seg(u,9.8,10.6)>0)K.gap(P,DC_Y+.01,p1,DC_PRICE,{col:GREEN,label:'−'+DC_DV01.toFixed(4)+' 円',k:seg(u,9.8,10.6)});
  const a1=seg(u,2,2.8);
  txt('拡大するほど、曲線は直線に近づく',1075,130,17,DIM,{w:700,a:a1});
  K.num(1075,230,DC_DV01,{fmt:v=>v.toFixed(4),unit:'円',label:'DV01（額面 100 あたり）',col:GREEN,size:50,a:seg(u,10.6,11.4)});
  K.mtxt(DC_MOD.toFixed(2)+' × '+DC_PRICE.toFixed(0)+' × 0.0001',1075,300,20,INK,{a:seg(u,10.8,11.6)});
  txt('額面 1 億円なら、1 bp で約 '+(DC_DV01/100*1e8/1e4).toFixed(2)+' 万円',1075,420,19,GOLD,{w:700,a:seg(u,11.8,12.6)});
  dc_note()},'cool');
cap(.5,5.4,'1 bp ＝ 0.01％ポイント。そこまで寄ると、ほぼ直線です。');
cap(5.8,10,'1 bp 動くと約 0.09 円。これが DV01。');
cap(10.4,13.6,'額面の合計がわかれば、金額に直せます。');ev(1.4,'whoosh');ev(8.4,'tick');ev(10,'ok');

// ============================================================ 10. 満期が長いほど
scene(14,'満期が長いほど、傾きは急',TAG,(u,d,t)=>{K.bg('grid',t);
  const P=K.plot(40,70,830,560,{xr:[.5,3.5],yr:[60,150],xt:[.5,1,1.5,2,2.5,3,3.5],yt:[60,80,100,120,140],fx:v=>v+'％',xl:'利回り（年）',yl:'価格（額面 100）'});
  const L=[[5,BLUE,'残り 5 年'],[10,GOLD,'残り 10 年（例の債券）'],[30,GREEN,'残り 30 年']];
  L.forEach((l,i)=>{const k=seg(u,.6+i*2.6,2.6+i*2.6);K.fn(P,y=>dc_b(y,l[0]).price,{k:ease(k),col:l[1]});
    K.tangent(P,y=>dc_b(y,l[0]).price,DC_Y,{len:330,col:l[1],lw:2,k:ease(seg(u,2.4+i*2.6,3.6+i*2.6))});
    K.num(1075,200+i*140,dc_b(DC_Y,l[0]).macD,{fmt:v=>v.toFixed(2),unit:'年',label:l[2]+'のデュレーション',col:l[1],size:44,a:seg(u,3.2+i*2.6,4+i*2.6)})});
  K.dot(P,DC_Y,DC_PRICE,{pulse:t,a:seg(u,.4,1)});
  K.legend(P.x0+16,P.y0+12,L.map(l=>[l[1],l[2]]),{col:true,a:seg(u,.6,1.2)});
  pill('利率 2％・利回り 2％は、どれも同じ',455,632,TEAL,{size:18,a:seg(u,9,9.8)});
  dc_note()},'cool');
cap(.5,5.2,'満期が長いほど、デュレーションは長い。');
cap(5.6,10,'遠い将来の受取りの割合が、ふえるからです。');
cap(10.4,13.6,'傾きが急で、金利に敏感です。');ev(1.6,'tick');ev(4.2,'tick');ev(6.8,'tick');

// ============================================================ 11. 利率が低いほど、利回りが高いほど
scene(14,'利率と利回りで変わる',TAG,(u,d,t)=>{K.bg('grid',t);
  const A=K.plot(30,90,610,470,{xr:[0,8],yr:[7.5,10.5],xt:[0,2,4,6,8],yt:[8,9,10],fx:v=>v+'％',xl:'利率（年）',yl:'デュレーション（年）'});
  K.fn(A,c=>dc_b(DC_Y,DC_N,c).macD,{k:ease(seg(u,.4,2.4)),col:TEAL});
  K.hline(A,10,{label:'満期 10 年',k:seg(u,1.2,2.2),col:BLUE});
  const cc=8*ease(seg(u,3,7)),sa=seg(u,2.4,3);
  K.dot(A,cc,dc_b(DC_Y,DC_N,cc).macD,{col:TEAL,pulse:t,a:sa});
  K.num(335,605,dc_b(DC_Y,DC_N,cc).macD,{fmt:v=>v.toFixed(2),unit:'年',label:'利率 '+cc.toFixed(1)+'％',col:TEAL,size:40,a:sa});
  const B=K.plot(660,90,590,470,{xr:[1.5,8],yr:[8.5,9.5],xt:[2,4,6,8],yt:[8.5,9,9.5],fx:v=>v+'％',xl:'利回り（年）',yl:'デュレーション（年）'});
  K.fn(B,y=>dc_b(y).macD,{k:ease(seg(u,6.4,8.4)),col:GOLD});
  const yy=1.5+6.5*ease(seg(u,9,12.6)),sb=seg(u,8.4,9);
  K.dot(B,yy,dc_b(yy).macD,{col:GOLD,pulse:t,a:sb});
  K.num(955,605,dc_b(yy).macD,{fmt:v=>v.toFixed(2),unit:'年',label:'利回り '+yy.toFixed(1)+'％',col:GOLD,size:40,a:sb});
  txt('利率が低いほど長い（0％は満期と同じ）',335,70,18,TEAL,{w:700,a:seg(u,.4,1)});
  txt('利回りが高いほど短い',955,70,18,GOLD,{w:700,a:seg(u,6.4,7)});
  dc_note()},'cool');
cap(.5,6.2,'満期が同じなら、利率が低いほど長い。0％の割引債は満期と同じ。');
cap(6.6,10.4,'利回りが高いほど、短くなります。');
cap(10.8,13.8,'遠い受取りの重みが、軽くなるからです。');ev(1.6,'tick');ev(7.4,'tick');ev(10,'tick');

// ============================================================ 12. 実務者の見方
scene(15,'実務の目：近似か、再計算か',TAG,(u,d,t)=>{K.bg('desk',t);
  const P=K.plot(40,80,760,540,{xr:[-200,200],yr:[0,2.2],xt:[-200,-100,0,100,200],yt:[0,.5,1,1.5,2],fx:v=>(v>0?'+':v<0?DC_MINUS:'')+Math.abs(v),xl:'利回りの変化（bp）',yl:'近似のずれ（円・額面 100 あたり）'});
  const gf=bp=>dc_p(DC_Y+bp/100)-dc_apx(bp/100);
  K.fn(P,gf,{k:ease(seg(u,.6,3)),col:RED,fill:'zero',fillA:.14});
  const bp=-200*ease(seg(u,3.6,6))+400*ease(seg(u,7,11))-200*ease(seg(u,11.4,12.6));
  const sa=seg(u,3.4,4);
  K.dot(P,bp,gf(bp),{col:RED,r:6,pulse:t,a:sa});K.vline(P,bp,{to:0,col:RED,a:sa});
  K.num(930,150,gf(bp),{fmt:v=>v.toFixed(2),unit:'円',label:'近似のずれ',col:RED,size:44,a:sa});
  K.num(1090,150,gf(bp)/DC_PRICE*100,{fmt:v=>v.toFixed(2),unit:'％',label:'価格に対して',col:RED,size:30,a:sa});
  K.node(930,330,260,76,'近似（DV01）',{icon:'clock',col:TEAL,sub:'はやい。ずれが出る',a:seg(u,5,5.8)});
  K.node(930,450,260,76,'再計算',{icon:'gear',col:GOLD,sub:'正確。手間がかかる',a:seg(u,6.2,7)});
  pill('動きの大きさで、選ぶ',1030,580,GREEN,{size:19,a:seg(u,8.6,9.4)});
  dc_note()},'cool');
cap(.5,5.4,'ずれは、小さな動きでは小さく、大きな動きで急にふえる。');
cap(5.8,10.4,'速さをとるなら近似、精度をとるなら再計算。');
cap(10.8,14.4,'動きの大きさで、使い分けます。');ev(1.6,'tick');ev(5.2,'tick');ev(6.4,'tick');ev(8.8,'ok');

// ============================================================ 13. 落とし穴
scene(16,'落とし穴：年・符号・取りちがえ',TAG,(u,d,t)=>{K.bg('desk',t,{ground:false});
  // 左：年は、満期ではない
  const lx=70,scale=54;
  txt('① 年の単位。でも、満期ではない',lx,110,22,GOLD,{al:'left',w:800,a:seg(u,.3,.9)});
  line(lx,440,lx+10*scale+20,440,'rgba(147,160,181,.7)',2,{a:seg(u,.5,1)});
  for(let i=0;i<=10;i+=2){line(lx+i*scale,434,lx+i*scale,446,DIM,1.5,{a:seg(u,.5,1)});K.mtxt(String(i),lx+i*scale,466,14,DIM,{a:seg(u,.5,1)})}
  txt('年',lx+10*scale+44,440,16,DIM,{al:'left',a:seg(u,.5,1)});
  const g1=ease(seg(u,1,2.6)),g2=ease(seg(u,2.4,4));
  rr(lx,230,DC_N*scale*g1,56,6,{fill:'rgba(127,168,245,.25)',stroke:BLUE,lw:2.5});
  rr(lx,320,DC_MAC*scale*g2,56,6,{fill:'rgba(217,184,74,.25)',stroke:GOLD,lw:2.5});
  txt('満期  10 年',lx+12,258,20,INK,{al:'left',w:700,a:g1});
  txt('マコーレー  '+DC_MAC.toFixed(2)+' 年',lx+12,348,20,INK,{al:'left',w:700,a:g2});
  pill('利付債では、満期より短い',lx+270,540,GOLD,{size:19,a:seg(u,4.4,5.2)});
  // 右：混ぜない・符号
  const rx=700;
  txt('② 近似に使うのは、修正デュレーション',rx,110,22,GOLD,{al:'left',w:800,a:seg(u,5.6,6.2)});
  const r1=seg(u,6.4,7.2),r2=seg(u,8,8.8);
  K.mtxt(DC_MOD.toFixed(2)+' × 1％ ＝ '+DC_MOD.toFixed(2)+'％',rx,190,26,INK,{al:'left',a:r1});check(rx+330,190,26,GREEN,r1);
  K.mtxt(DC_MAC.toFixed(2)+' × 1％ ＝ '+DC_MAC.toFixed(2)+'％',rx,260,26,DIM,{al:'left',a:r2});K.cross(rx+330,260,24,RED,r2);
  txt('マコーレーを混ぜると、ずれる',rx,310,17,RED,{al:'left',a:r2});
  txt('③ 符号：利回りが上がれば、価格は下がる',rx,400,22,GOLD,{al:'left',w:800,a:seg(u,10.4,11)});
  const s1=seg(u,11,11.8);
  arrow(rx+30,500,rx+30,445,RED,{lw:5,a:s1});txt('利回り',rx+30,525,17,INK,{a:s1});
  arrow(rx+260,445,rx+260,500,GREEN,{lw:5,a:seg(u,11.8,12.6)});txt('価格',rx+260,525,17,INK,{a:seg(u,11.8,12.6)});
  K.mtxt(dc_pct(-DC_MOD),rx+390,470,34,RED,{al:'left',a:seg(u,12.2,13)});
  pill('大きな動きは、近似でなく、再計算',640,630,TEAL,{size:19,a:seg(u,13.4,14.2)});
  dc_note()},'tense');
cap(.5,5.4,'デュレーションは「年」。でも、満期そのものではない。');
cap(5.6,10.2,'価格の近似に使うのは、修正デュレーションです。');
cap(10.4,15.6,'利回りが上がれば、価格は下がる。符号に気をつけます。');ev(2.6,'tick');ev(7,'ok');ev(8.4,'no');ev(12,'tick');

// ============================================================ 14. まとめ
scene(12,'',TAG,(u,d,t)=>{K.bg('grid',t,{dim:.2});
  K.recap(u,['デュレーションは、受取りの重心（年）','修正デュレーションで、価格の動きを見積もる','大きく動くと、曲がりのぶん、近似はずれる','DV01 は、1 bp の動きを金額で表す'],{col:GOLD,step:1.5})},'bright');
cap(.5,5.6,'年の重心が、デュレーション。傾きが、価格の感じやすさ。');
cap(6,11.4,'大きな動きは、曲がりのぶんずれる。DV01 は金額です。');ev(.8,'tick');ev(2.3,'tick');ev(3.8,'tick');ev(5.3,'ok');

// ============================================================ 15. しめ
scene(14,'',TAG,(u,d,t)=>{endcard(u,t,'価格の感じやすさは、傾きと曲がり。','しくみの説明であり、投資の助言ではありません');
  txt('数字はすべて架空の例です',640,440,20,DIM,{a:seg(u,2.4,3.2)})},'bright');
cap(.8,7,'傾きで見積もり、曲がりで、ずれを知る。');ev(2,'big');
