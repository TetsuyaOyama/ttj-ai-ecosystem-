// イールドカーブ — 形と、その読み方（金利と国債 第4章）
// 筋：架空の 1 本のカーブ（3 か月 1.80％・1 年 1.90％・2 年 2.00％・5 年 2.60％・10 年 3.00％・30 年 3.30％）を最後まで追う。
//   点を打つ → 形の言葉 → 2 点の見方 → 動き（平行・傾き・4 つの名前・曲率）→ 形の読み方の限界
//   → 先渡しの金利 → 価格への影響 → 落とし穴
// 3 か月 1.80％・2 年 2.00％・10 年 3.00％ は本文の例。1 年・5 年・30 年の値は、説明のために足した架空の値。
const TAG=['YIELD CURVE',GOLD];

// ---------------------------------------------------------------- 前提（画面の数字は、すべてここから計算する）
const YC_M='−';
const YC_YRS=[.25,1,2,5,10,30];                    // 年限（年）
const YC_R=[1.80,1.90,2.00,2.60,3.00,3.30];        // 利回り（％）。架空
const YC_NAME=['3 か月','1 年','2 年','5 年','10 年','30 年'];
const yc_pos=y=>Math.log(y/.25)/Math.LN2;          // 横軸は対数の目盛（短い年限も広く見せる）
const YC_X=YC_YRS.map(yc_pos);
const yc_lab=v=>{const i=YC_X.findIndex(p=>Math.abs(p-v)<.02);return i<0?'':YC_NAME[i].replace(' ','')};
const yc_arr=r=>r.map((v,i)=>[YC_X[i],v]);
const YC_BASE=yc_arr(YC_R);
const yc_d=(a,b)=>Math.round((a-b)*100);            // 利回りの差（bp）
const yc_sp=c=>yc_d(c[4][1],c[2][1]);               // 長短金利差＝10 年 − 2 年（bp）
const yc_bp=v=>(v>0?'+':v<0?YC_M:'±')+Math.abs(v)+' bp';
const yc_f2=v=>v.toFixed(2)+'％';
const yc_shape=sp=>sp>10?'右上がり':sp<-10?'右下がり（逆イールド）':'平ら';
const yc_shapeCol=sp=>sp>10?GREEN:sp<-10?RED:TEAL;
const YC_FLAT=yc_arr([2.5,2.5,2.5,2.5,2.5,2.5]);
const YC_INV=yc_arr([3.40,3.25,3.10,2.85,2.60,2.40]);
const YC_HUMP=yc_arr([3.20,3.05,2.90,2.95,3.05,3.20]);   // 3 か月が高く、2 年が低い形
const yc_note=a=>txt('説明用の例（架空のカーブ）',1240,700,14,DIM,{al:'right',a:a==null?1:a});
const yc_plot=(px,py,w,h,o)=>K.plot(px,py,w,h,Object.assign({xr:[-.35,7.3],yr:[1.4,4.0],xt:YC_X,yt:[1.5,2,2.5,3,3.5,4],fx:yc_lab,fy:v=>v.toFixed(1)+'％',xl:'年限（満期までの年数）',yl:'利回り'},o||{}));
// 点の列を、年限ごとの動き（bp）で動かす。w＝各点の重み
const yc_move=(c,dl)=>c.map((p,i)=>[p[0],p[1]+dl[i]/100]);
const yc_w=(i,lo,hi)=>{const p=YC_X[i];return Math.max(0,Math.min(1,(p-YC_X[lo])/(YC_X[hi]-YC_X[lo])))};
// 2 年は d2、10 年は d10 だけ動き、間は直線で結ぶ（2 年より短いところは 2 年と同じ、10 年より長いところは 10 年と同じ）
const yc_two=(d2,d10)=>YC_X.map((p,i)=>d2+(d10-d2)*yc_w(i,2,4));
// 4 つの名前（2 年と 10 年の利回りの変化。bp）
const YC_SC=[['ブル・スティープ',-40,-10,0,0],['ベア・スティープ',10,40,1,0],['ブル・フラット',-10,-40,0,1],['ベア・フラット',40,10,1,1]];
// 価格の近似に使う 2 本の債券（年 1 回払い、基準の利回りは利率と同じ）
const YC_B2=K.bond(2,2,2),YC_B10=K.bond(3,3,10);
const yc_dp=(b,bp)=>-b.modD*bp/100;                // 価格の変化率の近似（％）
const yc_pct=v=>K.signed(v,2,'％');
// 先渡し：1 年後から 1 年（スポットレート s1,s2 は％）
const yc_fwd=(s1,s2)=>(Math.pow(1+s2/100,2)/(1+s1/100)-1)*100;
const YC_S1=YC_R[1],YC_S2=YC_R[2];

// 2 点を結ぶ線（作図面の画面座標で）
function yc_chord(P,c,i,j,col,k,lw){const x1=P.X(c[i][0]),y1=P.Y(c[i][1]),x2=P.X(c[j][0]),y2=P.Y(c[j][1]);
  line(x1,y1,x1+(x2-x1)*k,y1+(y2-y1)*k,col,lw||4,{glow:col,a:k>0?1:0,dash:[10,6]})}

// ============================================================ 1. 題
scene(6,'',TAG,(u,d,t)=>{K.bg('grid',t);
  const P=yc_plot(160,330,960,300,{xt:[],yt:[],grid:false,frame:false,xl:'',yl:'',a:seg(u,.2,.8)});
  K.pts(P,YC_BASE,{k:ease(seg(u,.4,3)),smooth:true,dots:true});
  title('イールドカーブ','形と、その読み方',seg(u,.4,1.4),{y:190,size:66,k:'金利と国債'})},'cool');
cap(.6,5.6,'満期ごとの利回りを、1 本の線にすると。');ev(.5,'ping');ev(2.8,'tick');

// ============================================================ 2. つかみ
scene(12,'利回りは、満期で違う',TAG,(u,d,t)=>{K.bg('grid',t);
  K.qa(u,['満期ごとの利回りを並べると、','何が見えるのか'],{sub:'「利回り」と言っても、満期によって値が違う'});
  const items=[['形','右上がり・平ら・右下がり',TEAL],['動き','水準・傾き・曲率',GOLD],['先渡し','カーブから計算する、先の期間の金利',GREEN]];
  items.forEach((it,i)=>{const a=seg(u,7.4+i*1.2,8.1+i*1.2),px=230+i*410;
    pill(it[0],px,570,it[2],{size:24,a});txt(it[1],px,620,18,INK,{a})})},'cool');
cap(.5,6.4,'「利回り」と言っても、満期によって値が違います。');
cap(6.8,11.8,'その並びを 1 本の線にしたのが、イールドカーブ。');ev(.5,'ping');ev(7.6,'tick');ev(8.8,'tick');ev(10,'tick');

// ============================================================ 3. 例の前提：点を 1 つずつ打つ
scene(14,'最後まで追う、1 本のカーブ',TAG,(u,d,t)=>{K.bg('grid',t);
  pill('説明用の例：架空のカーブ',640,44,GOLD,{size:20,a:seg(u,.2,.8)});
  const P=yc_plot(40,80,770,540,{a:seg(u,.3,.9)});
  const kk=seg(u,1.4,9);
  K.pts(P,YC_BASE,{k:kk,smooth:true,dots:true,labels:YC_R.map(yc_f2),thin:true});
  K.burst(P.X(YC_X[5]),P.Y(YC_R[5]),seg(u,9,9.8),GOLD,{r0:16,r:30});
  K.table(840,110,{cols:[{label:'年限',w:150},{label:'利回り',w:210,al:'r'}],
    rows:YC_NAME.map((n,i)=>[n,yc_f2(YC_R[i])]),k:kk*6,rowH:48,size:20,col:GOLD,hdrH:44,mono:true,a:seg(u,.8,1.4)});
  txt('横軸は対数の目盛（短い年限も見やすく）',1020,500,16,DIM,{a:seg(u,2,2.8)});
  txt('縦軸は、その年限の利回り',1020,530,16,DIM,{a:seg(u,2,2.8)});
  pill('点を線でつなぐ ＝ イールドカーブ',1020,600,TEAL,{size:19,a:seg(u,10,10.8)});
  yc_note()},'cool');
cap(.5,5,'1 本の架空のカーブを、最後まで追います。');
cap(5.4,10,'年限ごとに、利回りの点を 1 つずつ打ちます。');
cap(10.4,13.6,'点を線でつなぐと、カーブになります。');ev(.6,'ping');ev(3,'tick');ev(5,'tick');ev(7,'tick');ev(9.2,'ok');

// ============================================================ 4. 形の言葉：同じ線が形を変える
scene(16,'右上がり・平ら・右下がり',TAG,(u,d,t)=>{K.bg('paper',t);
  const P=yc_plot(40,70,830,570);
  const k1=ease(seg(u,2.6,5.2)),k2=ease(seg(u,7.4,10.2)),k3=ease(seg(u,12,14.6));
  let c=K.morph(YC_BASE,YC_FLAT,k1);
  if(u>6.2)c=K.morph(YC_FLAT,YC_INV,k2);
  if(u>11.2)c=K.morph(YC_INV,YC_BASE,k3);
  const sp=yc_sp(c);
  yc_chord(P,c,2,4,TEAL,seg(u,.6,1.4),3);
  K.pts(P,c,{smooth:true,dots:true});
  K.dot(P,c[2][0],c[2][1],{col:TEAL,r:6});K.dot(P,c[4][0],c[4][1],{col:TEAL,r:6});
  K.num(1075,190,sp,{fmt:v=>yc_bp(Math.round(v)),label:'長短金利差（10 年 − 2 年）',col:yc_shapeCol(sp),size:52,a:seg(u,.6,1.4)});
  txt('長期の利回り − 短期の利回り',1075,254,16,DIM,{a:seg(u,.6,1.4)});
  pill(yc_shape(sp),1075,330,yc_shapeCol(sp),{size:26,a:seg(u,.6,1.4)});
  txt('1％ポイント ＝ 100 bp',1075,420,18,INK,{a:seg(u,1.4,2.2)});
  txt('名前の境目（10 bp）は、目安',1075,460,16,DIM,{a:seg(u,1.4,2.2)});
  txt('2 年と 10 年の 2 点で見る',1075,520,18,TEAL,{w:700,a:seg(u,1.4,2.2)});
  yc_note()},'cool');
cap(.5,6,'右上がり、平ら、右下がり。形の言葉は 3 つです。');
cap(6.4,11,'2 年と 10 年の差で、形を言い分けます。');
cap(11.4,15.6,'右下がりを、逆イールドとも呼びます。');ev(2.8,'tick');ev(7.8,'tick');ev(9.6,'dn');ev(12.6,'up');

// ============================================================ 5. どの 2 点で見るか
scene(15,'逆転かどうかは、どの 2 点かで変わる',TAG,(u,d,t)=>{K.bg('paper',t);
  const P=yc_plot(40,70,830,570);
  const c=K.morph(YC_BASE,YC_HUMP,ease(seg(u,.8,3.4)));
  const s1=yc_d(YC_HUMP[4][1],YC_HUMP[2][1]),s2=yc_d(YC_HUMP[4][1],YC_HUMP[0][1]);
  const k1=ease(seg(u,4,5.4)),k2=ease(seg(u,8.6,10));
  yc_chord(P,c,2,4,TEAL,k1,4);yc_chord(P,c,0,4,RED,k2,4);
  K.pts(P,c,{smooth:true,dots:true});
  if(k1>0){K.dot(P,c[2][0],c[2][1],{col:TEAL,r:7});K.dot(P,c[4][0],c[4][1],{col:TEAL,r:7})}
  if(k2>0)K.dot(P,c[0][0],c[0][1],{col:RED,r:7});
  const a1=seg(u,5.2,6),a2=seg(u,9.8,10.6);
  txt('2 年 → 10 年',1000,150,20,TEAL,{w:700,a:a1});
  K.num(1000,200,s1,{fmt:v=>yc_bp(v),col:TEAL,size:50,a:a1});
  pill(yc_shape(s1),1000,262,yc_shapeCol(s1),{size:22,a:a1});
  txt('3 か月 → 10 年',1000,360,20,RED,{w:700,a:a2});
  K.num(1000,410,s2,{fmt:v=>yc_bp(v),col:RED,size:50,a:a2});
  pill(yc_shape(s2),1000,472,yc_shapeCol(s2),{size:22,a:a2});
  K.stamp('逆転',1180,330,RED,seg(u,10,10.8),{size:40});
  pill('日付と、見る 2 点を添えて言う',640,668,GOLD,{size:20,a:seg(u,12.6,13.4)});
  yc_note()},'cool');
cap(.5,4,'同じ線でも、見る 2 点で答えが変わります。');
cap(4.2,8.4,'2 年と 10 年なら、差がプラスで右上がり。');
cap(8.6,12.4,'3 か月と 10 年なら、マイナス。逆転です。');
cap(12.6,14.8,'2 点を添えて言います。');ev(1.6,'tick');ev(5.2,'tick');ev(9.8,'tick');ev(10,'no');

// ============================================================ 6. 動き① 水準（平行移動）
scene(13,'動き①：水準 ＝ 全体の上下',TAG,(u,d,t)=>{K.bg('grid',t);
  const P=yc_plot(40,70,830,570);
  const dd=50*ease(seg(u,1.6,3.8))-100*ease(seg(u,5,8.4))+50*ease(seg(u,9.2,11.2));
  const dl=YC_X.map(()=>dd),cur=yc_move(YC_BASE,dl);
  K.curveShift(P,YC_BASE,{to:cur,k:1});
  K.legend(P.x0+16,P.y0+12,[[BLUE,'動く前'],[GOLD,'動いたあと']],{col:true});
  const sa=seg(u,.6,1.2);
  K.slider(930,130,290,(dd+60)/120,'全体の動き',{val:yc_bp(Math.round(dd)),a:sa});
  K.num(1075,250,cur[2][1],{fmt:yc_f2,label:'2 年の利回り',col:GOLD,size:40,a:sa});
  K.num(1075,360,cur[4][1],{fmt:yc_f2,label:'10 年の利回り',col:GOLD,size:40,a:sa});
  K.num(1075,490,yc_sp(cur),{fmt:v=>yc_bp(Math.round(v)),label:'長短金利差',col:GREEN,size:48,a:sa});
  pill('全体が動いても、差は変わらない',1075,590,GREEN,{size:19,a:seg(u,9.4,10.2)});
  yc_note()},'cool');
cap(.5,4.6,'まず、全体が同じだけ上がる。平行移動です。');
cap(5,8.6,'下がっても同じ。長短金利差は、動きません。');
cap(9,12.6,'全体の上下を、水準と呼びます。');ev(2.2,'up');ev(6,'dn');ev(9.6,'ok');

// ============================================================ 7. 動き② 傾き（スティープ化・フラット化）
scene(15,'動き②：傾き ＝ 長短金利差の変化',TAG,(u,d,t)=>{K.bg('grid',t);
  const P=yc_plot(40,70,830,570);
  const dd=60*ease(seg(u,1.8,4.6))-120*ease(seg(u,6.6,10))+60*ease(seg(u,11,13.4));
  const dl=YC_X.map((p,i)=>dd*yc_w(i,2,4)),cur=yc_move(YC_BASE,dl);
  K.curveShift(P,YC_BASE,{to:cur,k:1});
  K.legend(P.x0+16,P.y0+12,[[BLUE,'動く前'],[GOLD,'動いたあと']],{col:true});
  const sa=seg(u,.6,1.2),sp=yc_sp(cur),ch=sp-yc_sp(YC_BASE);
  K.slider(930,130,290,(dd+80)/160,'10 年の動き',{val:yc_bp(Math.round(dd)),a:sa});
  K.num(1075,250,cur[2][1],{fmt:yc_f2,label:'2 年の利回り',col:GOLD,size:38,a:sa});
  K.num(1075,350,cur[4][1],{fmt:yc_f2,label:'10 年の利回り',col:GOLD,size:38,a:sa});
  K.num(1075,460,sp,{fmt:v=>yc_bp(Math.round(v)),label:'長短金利差',col:GREEN,size:44,a:sa});
  K.num(1075,560,ch,{fmt:v=>yc_bp(Math.round(v)),label:'差の変化',col:ch>0?TEAL:ch<0?RED:DIM,size:34,a:sa});
  const nm=ch>5?'スティープ化（差が広がる）':ch<-5?'フラット化（差が縮む）':'変化なし';
  pill(nm,1075,640,ch>5?TEAL:ch<-5?RED:DIM,{size:20,a:sa});
  yc_note()},'cool');
cap(.5,5.6,'次は傾き。短期はそのまま、長期だけ動かします。');
cap(6,10.6,'差が広がるのが、スティープ化。縮むのが、フラット化。');
cap(11,14.6,'どちらも、金利が上がる下がるの話ではない。');ev(2.6,'up');ev(7.4,'dn');ev(12,'tick');

// ============================================================ 8. 4 つの名前
scene(16,'ブル・ベアと、スティープ・フラット',TAG,(u,d,t)=>{K.bg('grid',t);
  const P=yc_plot(30,70,640,520,{xl:'年限',yl:''});
  const i=Math.max(0,Math.min(3,Math.floor((u-1.2)/3.2))),s=1.2+3.2*i,sc=YC_SC[i];
  const k=ease(seg(u,s,s+1.1))-(i<3?ease(seg(u,s+2.3,s+3)):0);
  const to=yc_move(YC_BASE,yc_two(sc[1],sc[2]));
  K.curveShift(P,YC_BASE,{to,k});
  // 2×2 の表
  const X0=830,Y0=150,CW=200,CH=120;
  txt('スティープ',X0+CW/2,Y0-52,20,TEAL,{w:700});txt('差が広がる',X0+CW/2,Y0-26,16,DIM);
  txt('フラット',X0+CW*1.5,Y0-52,20,RED,{w:700});txt('差が縮む',X0+CW*1.5,Y0-26,16,DIM);
  [['ブル','利回りが下がる'],['ベア','利回りが上がる']].forEach((r,j)=>{txt(r[0],X0-62,Y0+CH*j+CH/2-14,24,GOLD,{w:700});txt(r[1],X0-62,Y0+CH*j+CH/2+14,15,DIM)});
  YC_SC.forEach((q,n)=>{const on=n===i,cx=X0+CW*q[4],cy=Y0+CH*q[3];
    rr(cx+4,cy+4,CW-8,CH-8,12,{fill:on?'rgba(217,184,74,.16)':'rgba(8,16,30,.7)',stroke:on?GOLD:'rgba(147,160,181,.4)',lw:on?3:1.5,glow:on?GOLD:null,blur:12});
    txt(q[0],cx+CW/2,cy+CH/2,19,on?INK:DIM,{w:700})});
  const a=seg(u,s,s+.8);
  K.mtxt('2 年 '+yc_bp(sc[1])+'　10 年 '+yc_bp(sc[2]),1010,420,19,INK,{a:Math.min(a,1-(i<3?seg(u,s+2.4,s+3):0))});
  const avg=(sc[1]+sc[2])/2,df=sc[2]-sc[1];
  K.mtxt('平均 '+yc_bp(avg)+' → '+(avg<0?'ブル':'ベア'),1010,470,19,GOLD,{a:Math.min(a,1-(i<3?seg(u,s+2.4,s+3):0))});
  K.mtxt('差の変化 '+yc_bp(df)+' → '+(df>0?'スティープ':'フラット'),1010,520,19,df>0?TEAL:RED,{a:Math.min(a,1-(i<3?seg(u,s+2.4,s+3):0))});
  txt('ブル・ベアは 2 年と 10 年の平均で決める（約束）',1010,600,16,DIM,{a:seg(u,13.6,14.4)});
  pill('動きの向きと差を言うだけ。理由は言わない',640,660,GOLD,{size:19,a:seg(u,14.4,15.2)});
  yc_note()},'cool');
cap(.5,5,'ブルは利回りが下がる。ベアは上がる。');
cap(5.4,10,'スティープは差が広がり、フラットは縮む。');
cap(10.4,15.6,'2 つを組み合わせて、4 つの名前になります。');ev(2,'tick');ev(5.2,'tick');ev(8.4,'tick');ev(11.6,'tick');

// ============================================================ 9. 動き③ 曲率（バタフライ）
scene(13,'動き③：曲率 ＝ 中期のふくらみ',TAG,(u,d,t)=>{K.bg('paper',t);
  const P=yc_plot(40,70,830,570);
  const dd=25*ease(seg(u,1.8,4))-50*ease(seg(u,5.2,8))+25*ease(seg(u,8.8,10.6));
  const dl=YC_X.map((p,i)=>i===3?dd:0),cur=yc_move(YC_BASE,dl);
  K.curveShift(P,YC_BASE,{to:cur,k:1});
  K.legend(P.x0+16,P.y0+12,[[BLUE,'動く前'],[GOLD,'動いたあと']],{col:true});
  const sa=seg(u,.6,1.2),r2=cur[2][1],r5=cur[3][1],r10=cur[4][1];
  const bf=Math.round((2*r5-r2-r10)*100);
  K.slider(930,130,290,(dd+40)/80,'5 年の動き',{val:yc_bp(Math.round(dd)),a:sa});
  txt('バタフライ ＝ 2 × 5 年 − 2 年 − 10 年',1075,230,17,DIM,{w:700,a:sa});
  K.mtxt('2 × '+r5.toFixed(2)+' − '+r2.toFixed(2)+' − '+r10.toFixed(2),1075,280,22,INK,{a:sa});
  K.num(1075,380,bf,{fmt:v=>yc_bp(Math.round(v)),label:'バタフライ',col:TEAL,size:52,a:sa});
  txt('中期が、2 年と 10 年の平均より高いほど大きい',1075,450,16,DIM,{a:sa});
  pill('中期のふくらみ ＝ 曲率',1075,540,GOLD,{size:20,a:seg(u,9,9.8)});
  yc_note()},'cool');
cap(.5,5.4,'3 つ目は曲率。中期の 5 年だけを動かします。');
cap(5.8,9.6,'中期の高さで、ふくらみが変わります。');
cap(10,12.6,'水準・傾き・曲率で整理します。');ev(2.4,'up');ev(6,'dn');ev(9.2,'ok');

// ============================================================ 10. 形の理由：3 つの考え方
scene(13,'なぜその形か：3 つの考え方',TAG,(u,d,t)=>{K.bg('desk',t,{ground:false});
  const cols=[['期待',TEAL],['期間プレミアム',GOLD],['需給',BLUE]];
  const MIX=[[.55,.15,.30],[.25,.45,.30]];
  const H=300,BY=590,BW=120,xs=[130,330];
  txt('どちらも 10 年の利回りは同じ高さ',230,126,18,INK,{w:700,a:seg(u,.4,1)});
  xs.forEach((bx,j)=>{const g=ease(seg(u,1+j*2.6,2.6+j*2.6));let y=BY;
    MIX[j].forEach((v,n)=>{const hh=H*v*g;y-=hh;rr(bx-BW/2,y,BW,hh,0,{fill:mix(cols[n][1],'#0b1626',.35),stroke:cols[n][1],lw:2})});
    txt(j?'べつの日':'ある日',bx,BY+30,18,INK,{w:700,a:g})});
  line(60,BY-H,430,BY-H,GREEN,2,{dash:[8,6],a:seg(u,3,3.8)});
  txt('同じ高さ',480,BY-H,16,GREEN,{al:'left',a:seg(u,3,3.8)});
  txt('割合は説明用のイメージ',230,BY+62,14,DIM,{a:seg(u,1,1.6)});
  const rows=[['期待仮説','将来の短期金利の予想の平均で決まる',TEAL],['期間プレミアム','長く持つと価格が大きく動くので、上乗せを求める',GOLD],['需給','年限ごとに、買う人と売る量がある',BLUE]];
  rows.forEach((r,n)=>{const a=seg(u,4.4+n*1.4,5.2+n*1.4),yy=190+n*120;
    rr(660,yy-40,580,90,14,{fill:'rgba(8,16,30,.9)',stroke:r[2],lw:2.5,a});
    rr(676,yy-14,22,22,4,{fill:r[2],a});
    txt(r[0],716,yy-10,22,r[2],{al:'left',w:700,a});txt(r[1],716,yy+22,17,INK,{al:'left',a})});
  pill('形だけでは、どれが効いているか分からない',900,590,GREEN,{size:19,a:seg(u,9.2,10)});
  yc_note()},'cool');
cap(.5,5,'形の理由には、3 つの考え方があります。');
cap(5.4,9.4,'予想、長く持つ見返り、年限ごとの需給です。');
cap(9.8,12.6,'どれか 1 つで決まるとは言えません。');ev(1.8,'tick');ev(5,'tick');ev(6.4,'tick');ev(7.8,'tick');

// ============================================================ 11. 先渡しの金利：カーブの上の 2 点から
scene(15,'カーブの 2 点から、先渡しを読む',TAG,(u,d,t)=>{K.bg('paper',t);
  const s2=YC_S2-.3*ease(seg(u,2.6,5.4))+.3*ease(seg(u,8.4,11)),s1=YC_S1;
  const f=yc_fwd(s1,s2);
  const P=K.plot(40,80,580,530,{xr:[.4,2.6],yr:[1.2,2.6],xt:[1,2],yt:[1.5,2,2.5],fx:v=>v+' 年',fy:v=>v.toFixed(1)+'％',xl:'年限',yl:'利回り'});
  K.pts(P,[[1,s1],[2,s2]],{col:GOLD,dots:true});
  K.dot(P,1,s1,{label:'1 年 '+yc_f2(s1),at:'t'});K.dot(P,2,s2,{label:'2 年 '+yc_f2(s2),at:f>s2?'b':'t'});
  const kf=ease(seg(u,1.2,3));
  line(P.X(1),P.Y(f),P.X(1)+(P.X(2)-P.X(1))*kf,P.Y(f),TEAL,6,{glow:TEAL,a:kf>0?1:0});
  txt('先渡し '+yc_f2(f),P.X(1.5),P.Y(f)-26,17,TEAL,{w:700,a:seg(u,2.4,3.2),glow:'rgba(8,16,30,.95)',blur:6});
  const sa=seg(u,.6,1.2);
  K.slider(700,120,300,(s2-1.5)/1,'2 年の利回り',{val:yc_f2(s2),a:sa,col:GOLD});
  K.mtxt('(1 ＋ s2)² ÷ (1 ＋ s1) − 1',1010,200,20,INK,{a:seg(u,3.4,4.2)});
  const A=Math.pow(1+s2/100,2),B=(1+s1/100)*(1+f/100);
  const a1=seg(u,3.6,4.4);
  rr(680,250,560,86,12,{fill:'rgba(8,16,30,.9)',stroke:GOLD,lw:2.5,a:a1});
  txt('2 年つづけて運用',700,276,18,GOLD,{al:'left',w:700,a:a1});K.mtxt('(1 ＋ '+(s2/100).toFixed(4)+')² ＝ '+A.toFixed(4),700,312,20,INK,{al:'left',a:a1});
  rr(680,352,560,86,12,{fill:'rgba(8,16,30,.9)',stroke:TEAL,lw:2.5,a:a1});
  txt('1 年運用して、次の 1 年を先渡しの金利で',700,378,18,TEAL,{al:'left',w:700,a:a1});K.mtxt((1+s1/100).toFixed(4)+' × '+(1+f/100).toFixed(4)+' ＝ '+B.toFixed(4),700,414,20,INK,{al:'left',a:a1});
  K.num(840,520,f,{fmt:yc_f2,label:'先渡しの金利',col:TEAL,size:44,a:seg(u,4.6,5.4)});
  K.num(1090,520,s2,{fmt:yc_f2,label:'2 年のスポット',col:GOLD,size:44,a:seg(u,4.6,5.4)});
  pill(f<s2?'右下がり：先渡しは、2 年よりさらに低い':'右上がり：先渡しは、2 年よりさらに高い',960,600,f<s2?RED:GREEN,{size:19,a:seg(u,5.4,6.2)});
  txt('予想そのものではない（期間プレミアムなども含む）',960,646,17,INK,{a:seg(u,11.6,12.4)});
  K.burst(P.X(1.5),P.Y(f),seg(u,4.6,5.4)-seg(u,5.4,5.5),TEAL,{r0:20,r:34});
  yc_note()},'cool');
cap(.5,4.6,'カーブの上の 2 点から、先の期間の金利を計算できる。');
cap(5,9,'2 年が 1 年より低いと、先渡しはさらに低い。');
cap(9.4,14.6,'戻すと、先渡しは高い。ただし予想そのものではない。');ev(2,'tick');ev(4.8,'ok');ev(9.6,'tick');

// ============================================================ 12. 実務者の見方：動きで、2 本の価格はどう動くか
scene(16,'同じカーブの動きでも、価格の動きは違う',TAG,(u,d,t)=>{K.bg('desk',t,{ground:false});
  const i=Math.max(0,Math.min(3,Math.floor((u-1)/3))),s=1+3*i,sc=YC_SC[i];
  const k=ease(seg(u,s,s+.9))-(i<3?ease(seg(u,s+2.2,s+2.9)):0);
  const A=seg(u,.4,1);
  pill('架空の 2 本の債券（年 1 回払い・利回りは利率と同じ）',640,58,GOLD,{size:19,a:A});
  txt(sc[0],640,128,30,INK,{w:900,a:Math.min(seg(u,s,s+.6),1-(i<3?seg(u,s+2.4,s+2.9):0)),glow:BLUE});
  K.mtxt('2 年 '+yc_bp(sc[1])+'　　10 年 '+yc_bp(sc[2]),640,176,22,GOLD,{a:Math.min(seg(u,s,s+.6),1-(i<3?seg(u,s+2.4,s+2.9):0))});
  const rows=[['2 年債',YC_B2,sc[1],'利率 2.0％・残り 2 年'],['10 年債',YC_B10,sc[2],'利率 3.0％・残り 10 年']];
  const CX=800,SC=110;
  line(CX,230,CX,540,'rgba(147,160,181,.7)',2,{a:A});
  rows.forEach((r,n)=>{const yy=300+n*150,v=yc_dp(r[1],r[2]),len=v*SC*k;
    txt(r[0],70,yy-18,26,INK,{al:'left',w:700,a:A});txt(r[3],70,yy+14,16,DIM,{al:'left',a:A});
    K.mtxt('修正デュレーション '+r[1].modD.toFixed(2),70,yy+42,16,TEAL,{al:'left',a:A});
    rr(Math.min(CX,CX+len),yy-24,Math.abs(len),48,6,{fill:v<0?'rgba(224,106,106,.28)':'rgba(111,207,151,.28)',stroke:v<0?RED:GREEN,lw:2.5});
    if(k>.02)K.mtxt(yc_pct(v*k),len<0?CX+len-12:CX+len+12,yy,22,v<0?RED:GREEN,{al:len<0?'right':'left'})});
  txt('価格の変化率 ≈ − 修正デュレーション × 利回りの変化',640,600,18,DIM,{a:seg(u,1.6,2.4)});
  pill('10 年の利回りの変化は小さくても、価格の動きは 10 年債のほうが大きいことがある',640,648,TEAL,{size:19,a:seg(u,11.4,12.2)});
  txt('売買の損益ではない（利息・費用を含まない）',1240,676,14,DIM,{al:'right',a:A});
  yc_note()},'cool');
cap(.5,4.4,'カーブの動きは、債券の価格に響きます。');
cap(4.8,9.6,'同じ幅なら、デュレーション（感じやすさ）の長い方が大きい。');
cap(10,15.6,'利回りの変化が小さくても、10 年債が大きく動くことがある。');ev(1.6,'tick');ev(4.6,'tick');ev(7.6,'tick');ev(10.6,'tick');ev(12,'ok');

// ============================================================ 13. 落とし穴
scene(15,'落とし穴：言いすぎ・単位・定義',TAG,(u,d,t)=>{K.bg('desk',t,{ground:false});
  // 左：全体が同じだけ動くのは、スティープ化ではない
  txt('① 全体が上がるだけなら、スティープ化ではない',300,96,20,GOLD,{w:800,a:seg(u,.3,.9)});
  const P=yc_plot(30,120,540,330,{xl:'',yl:'',a:seg(u,.4,1)});
  const dd=50*ease(seg(u,1.2,3));
  K.curveShift(P,YC_BASE,{to:yc_move(YC_BASE,YC_X.map(()=>dd)),k:1,a:seg(u,.6,1.2)});
  const cur=yc_move(YC_BASE,YC_X.map(()=>dd)),sa=seg(u,3,3.8);
  K.mtxt('全体 '+yc_bp(Math.round(dd)),300,486,22,GOLD,{a:sa});
  K.mtxt('長短金利差 '+yc_bp(yc_sp(YC_BASE))+' → '+yc_bp(yc_sp(cur)),300,530,22,GREEN,{a:sa});
  txt('差が同じなら、スティープでもフラットでもない',300,574,17,INK,{a:seg(u,3.6,4.4)});
  // 右：3 つの取りちがえ
  const rows=[['差の変化は、％でなく ％ポイントか bp で','「0.2％ 上がった」ではなく「20 bp 上がった」'],
    ['右下がりでも、将来の短期金利が下がるとは言えない','期待のほかに、期間プレミアムと需給が混ざる'],
    ['ブルは「景気が良い」ではない','利回りの向きを言う名前'],
    ['別の公表元のカーブは、定義をそろえて比べる','利回りの種類・時刻・入力の価格を確かめる']];
  rows.forEach((r,n)=>{const a=seg(u,4.8+n*2.4,5.6+n*2.4),yy=130+n*122;
    rr(620,yy-34,620,100,12,{fill:'rgba(8,16,30,.9)',stroke:n===0?TEAL:GOLD,lw:2.2,a});
    txt(['②','③','④','⑤'][n]+' '+r[0],636,yy-8,19,GOLD,{al:'left',w:700,a});txt(r[1],636,yy+28,16,INK,{al:'left',a});
    });
  yc_note()},'tense');
cap(.5,5,'全体が動くだけなら、差は変わらない。');
cap(5.4,10,'差の変化は、％でなく、％ポイントか bp で書きます。');
cap(10.4,14.6,'形だけで、将来の金利を言い切りません。');ev(2.4,'tick');ev(5.6,'tick');ev(8,'no');ev(10.6,'no');

// ============================================================ 14. まとめ
scene(12,'',TAG,(u,d,t)=>{K.bg('grid',t,{dim:.2});
  K.recap(u,['カーブは、満期ごとの利回りを並べた線','形は 2 点の差で言う。2 点を添える','動きは、水準・傾き・曲率で整理する','形も先渡しも、予想そのものではない'],{col:GOLD,step:1.5})},'bright');
cap(.5,5.6,'点を並べた線を、形と動きで読む。');
cap(6,11.4,'2 点を添えて言い、予想とは分けて読みます。');ev(.8,'tick');ev(2.3,'tick');ev(3.8,'tick');ev(5.3,'ok');

// ============================================================ 15. しめ
scene(14,'',TAG,(u,d,t)=>{endcard(u,t,'形を読み、言いすぎない。','しくみの説明であり、投資の助言ではありません');
  txt('数字はすべて架空の例です',640,440,20,DIM,{a:seg(u,2.4,3.2)})},'bright');
cap(.8,7,'線の形と動きは、事実。将来の予想は、別の話。');ev(2,'big');
