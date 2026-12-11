// 短期金利先物 — 「100 − 金利」という値段（取引所の金利デリバティブ 第 2 章）
// 筋：架空の短期金利先物 1 枚（買い。96.25 で建てる）を最後まで追う。
//   鏡の目盛（金利と価格）→ カレンダーの参照期間 → 日々の金利と最終決済の金利 → 1 bp の価値 → 1 ティック
//   → 買いと売りの損益 → 差金決済 → 実務の目 → 落とし穴 2 つ
const TAG=['STIR FUTURES',TEAL];

// ---------------------------------------------------------------- 前提（画面の数字はすべてここから計算する）
const SF_M='−';
const SF_N=1e8;                         // 想定元本（円）
const SF_D=90,SF_DEN=365;               // 式 3（考え方）の日数の出発点 90、分母 365（この例の商品は最終決済の金利も 365。日数計算をそろえる）
const SF_BP=2500;                       // 1 bp の価値（契約で決まる値。本文の円の商品：1 億円 × 0.25 年 × 0.01％ ＝ 2,500 円）
const SF_TICK=0.0025;                   // 最小の値動き（価格の幅）
const SF_TICKV=SF_BP*SF_TICK/0.01;      // 1 ティックの金額（625 円）
const SF_PT=SF_BP*100;                  // 価格 1.00 あたりの金額（25 万円）
const SF_ENTRY=96.25,SF_R0=100-SF_ENTRY;// 建てた値段（買い）と、逆算した金利（3.75）
const SF_DAYS=91;                       // この例の参照期間の実日数
const SF_DEN2=365;                      // 最終決済の金利の日数計算（この例は 365）
const sf_c=v=>Math.round(Math.abs(v)).toString().replace(/\B(?=(\d{3})+(?!\d))/g,',');
const sf_yen=(v,plus)=>(v<-.5?SF_M:(plus&&v>.5?'+':''))+sf_c(v)+' 円';
const sf_bp=v=>{const b=Math.round(v*100);return(b>0?'+':b<0?SF_M:'')+Math.abs(b)+' bp'};
const sf_note=a=>txt('説明用の例（架空の短期金利先物）',1240,700,14,DIM,{al:'right',a:a==null?1:a});

// 参照期間の日々の金利（架空）。日 0 ＝ 水曜日（開始日）。土日は新しい金利がなく、前の営業日の金利を使う
const SF_RATES=[];
for(let i=0;i<SF_DAYS;i++){const wd=(i+2)%7;
  if(wd>=5){SF_RATES.push(null);continue}
  const lvl=i<31?3.735:(i<60?3.995:4.235);
  const wig=[0,.01,-.01,.02,-.02,.01,0,-.01,.015,-.005][(i*7)%10]+((i===2||i===9)?.001:0);
  SF_RATES.push(Math.round((lvl+wig)*1000)/1000)}
const SF_BD=[];SF_RATES.forEach((r,i)=>{if(r!=null)SF_BD.push({i,r})});
(function(){let prod=1,sum=0;
  SF_BD.forEach((b,j)=>{const nx=j+1<SF_BD.length?SF_BD[j+1].i:SF_DAYS;b.nx=nx;b.d=nx-b.i;
    prod*=1+b.d/SF_DEN2*b.r/100;sum+=b.r*b.d;b.run=(prod-1)*SF_DEN2/nx*100;b.avg=sum/nx});   // 平均は暦日ごと（休業日は前の営業日の金利）の単純な平均
  SF_BD.raw=SF_BD[SF_BD.length-1].run})();
const SF_R=Math.round(SF_BD.raw*1e4)/1e4;                     // 最終決済の金利（複利。小数 4 けたに丸める）
const SF_AVG=Math.round(SF_BD[SF_BD.length-1].avg*1e4)/1e4;   // 同じ日々の金利の算術平均（参考）
const SF_EXIT=100-SF_R;                                       // 最終決済の価格
const SF_PNL=(SF_EXIT-SF_ENTRY)*SF_PT;                        // 買い 1 枚の損益
const sf_pl=(R,side)=>side*((100-R)-SF_ENTRY)*SF_PT;          // 損益（side：買い +1、売り −1）
const SF_PATH=[SF_ENTRY,96.28,96.22,96.14,96.17,96.08,96.03,SF_EXIT]; // 値洗いの価格の道すじ（説明用に 7 日分）
const SF_LONG=12,SF_SHORT=4,SF_NET=SF_LONG-SF_SHORT;          // 実務の例：買い 12 枚、売り 4 枚

// ============================================================ 1. 題
scene(6,'',TAG,(u,d,t)=>{K.bg('grid',t);
  const P=K.plot(160,330,960,300,{xr:[3,5],yr:[95,97],xt:[],yt:[],grid:false,frame:false,a:seg(u,.2,.8)});
  K.fn(P,r=>100-r,{k:ease(seg(u,.4,2.6)),col:TEAL});
  const r=SF_R0+.25*ease(seg(u,3,4.6))-.25*ease(seg(u,4.8,5.6)),sa=seg(u,2.2,2.8);
  K.dot(P,r,100-r,{pulse:t,a:sa});
  title('短期金利先物','「100 − 金利」という値段',seg(u,.4,1.4),{y:190,size:66,k:'金利デリバティブ'})},'cool');
cap(.6,5.6,'金利を、値段にして売り買いする。それが短期金利先物。');ev(.5,'ping');ev(2.8,'tick');ev(3.6,'whoosh');

// ============================================================ 2. つかみ
scene(12,'金利が上がると、値段は？',TAG,(u,d,t)=>{K.bg('grid',t);
  K.qa(u,['金利が上がったとき、','この先物の値段は？'],{sub:'債券のような現物ではなく、将来の期間の金利を価格にする'});
  pill('上がる？',420,590,BLUE,{size:24,a:seg(u,5.4,6)});
  pill('下がる？',860,590,BLUE,{size:24,a:seg(u,6.2,6.8)});
  pill('答え：価格 ＝ 100 − 金利。逆に動く',640,650,TEAL,{size:22,a:seg(u,8.6,9.4),glow:TEAL})},'cool');
cap(.5,5.4,'金利が上がったら、この先物の値段は、どうなるか。');
cap(5.6,8.4,'上がるのか、下がるのか。');
cap(8.6,11.6,'値段は、100 から金利を引く。');ev(.5,'ping');ev(5.6,'tick');ev(8.8,'ok');

// ============================================================ 3. 例の前提
scene(14,'最後まで追う、1 枚の先物',TAG,(u,d,t)=>{K.bg('paper',t);
  pill('説明用の例：架空の短期金利先物 1 枚',640,66,TEAL,{size:20,a:seg(u,.2,.8)});
  K.table(60,120,{cols:[{label:'条件',w:230},{label:'この例',w:420,al:'r'}],
    rows:[['想定元本（1 枚あたり）',(SF_N/1e8)+' 億円'],['参照期間','3 か月（この例は '+SF_DAYS+' 日）'],['価格','100 − 金利（単位なし）'],
      ['1 bp の価値',sf_c(SF_BP)+' 円'],['最小の値動き（1 ティック）',SF_TICK.toFixed(4)+'（'+sf_c(SF_TICKV)+' 円）'],['建てる（買い）','1 枚を '+SF_ENTRY.toFixed(2)]],
    k:seg(u,1,7)*6,rowH:58,size:21,hsize:18,col:TEAL,hdrH:46,a:seg(u,.8,1.4)});
  K.num(960,200,SF_ENTRY,{fmt:v=>v.toFixed(2),label:'建てた値段（買い）',col:TEAL,size:64,a:seg(u,7.6,8.4)});
  K.mtxt('100 − '+SF_R0.toFixed(2)+' ＝ '+SF_ENTRY.toFixed(2),960,300,24,INK,{a:seg(u,8.6,9.4)});
  K.num(960,420,SF_R0,{fmt:v=>v.toFixed(2),unit:'％',label:'逆算した金利',col:GOLD,size:56,a:seg(u,9.6,10.4)});
  txt('売買で決まった水準。将来の金利を保証しない',960,505,16,DIM,{a:seg(u,10.8,11.6)});
  pill('この 1 枚を、最後まで追う',960,570,GREEN,{size:19,a:seg(u,11.6,12.4)});
  sf_note()},'cool');
cap(.5,5.4,'架空の先物を 1 枚、最後まで追います。');
cap(5.8,9.6,'想定元本は 1 億円、参照期間は 3 か月。');
cap(10,13.4,'96.25 で買う。金利にすると 3.75。');ev(.6,'ping');ev(3,'tick');ev(7.8,'ok');ev(9.8,'tick');

// ============================================================ 4. 鏡の目盛
scene(16,'金利と価格は、鏡のように動く',TAG,(u,d,t)=>{K.bg('grid',t);
  const Lx=340,Rx=940,Y0=135,Y1=605;
  const rf=uu=>SF_R0+.25*ease(seg(uu,3,5.4))-.5*ease(seg(uu,8,11))+.25*ease(seg(uu,12,14));
  const r=rf(u),p=100-r,yR=v=>Y1-(v-3)/2*(Y1-Y0),yP=v=>Y1-(v-95)/2*(Y1-Y0);
  const sa=seg(u,.3,1);
  line(Lx,Y0-10,Lx,Y1+10,GOLD,3,{a:sa});line(Rx,Y0-10,Rx,Y1+10,TEAL,3,{a:sa});
  line(Lx,(Y0+Y1)/2,Rx,(Y0+Y1)/2,'rgba(147,160,181,.55)',1.5,{dash:[3,7],a:sa});
  for(let v=3;v<=5.0001;v+=.25){const major=Math.abs(v*2-Math.round(v*2))<1e-6;
    line(Lx-(major?10:6),yR(v),Lx+(major?10:6),yR(v),GOLD,major?2.5:1.5,{a:sa});
    K.mtxt(v.toFixed(2),Lx+18,yR(v),14,DIM,{al:'left',a:sa})}
  for(let v=95;v<=97.0001;v+=.25){const major=Math.abs(v*2-Math.round(v*2))<1e-6;
    line(Rx-(major?10:6),yP(v),Rx+(major?10:6),yP(v),TEAL,major?2.5:1.5,{a:sa});
    K.mtxt(v.toFixed(2),Rx-18,yP(v),14,DIM,{al:'right',a:sa})}
  txt('金利（年率 ％）',Lx,100,20,GOLD,{w:700,a:sa});txt('価格',Rx,100,20,TEAL,{w:700,a:sa});
  const ma=seg(u,1,1.8);
  line(Lx,yR(r),Rx,yP(p),'rgba(223,232,255,.55)',2,{dash:[8,6],a:ma});
  circ(Lx,yR(r),11,GOLD,{glow:GOLD,a:ma});circ(Rx,yP(p),11,TEAL,{glow:TEAL,a:ma});
  const dr=rf(u+.05)-rf(u-.05);
  if(Math.abs(dr)>.0006){const up=dr>0;
    arrow(Lx-58,yR(r)+(up?16:-16),Lx-58,yR(r)+(up?-16:16),GOLD,{lw:4,a:ma});
    arrow(Rx+58,yP(p)+(up?-16:16),Rx+58,yP(p)+(up?16:-16),TEAL,{lw:4,a:ma})}
  K.num(160,(Y0+Y1)/2,r,{fmt:v=>v.toFixed(2),unit:'％',label:'金利',col:GOLD,size:50,a:ma});
  K.num(1120,(Y0+Y1)/2,p,{fmt:v=>v.toFixed(2),label:'価格',col:TEAL,size:50,a:ma});
  K.mtxt(r.toFixed(2)+' ＋ '+p.toFixed(2)+' ＝ 100.00',640,172,28,INK,{a:seg(u,1.4,2.2)});
  const t1=seg(u,5.8,6.4)-seg(u,7.8,8.2),t2=seg(u,11.4,12)-seg(u,13.6,14);
  pill('金利 '+sf_bp(.25)+' → 価格 '+SF_M+'0.25',640,540,RED,{size:21,a:t1});
  pill('金利 '+sf_bp(-.5)+' → 価格 +0.50',640,540,GREEN,{size:21,a:t2});
  pill('1 bp ＝ 0.01',640,585,BLUE,{size:19,a:seg(u,14.2,14.8)});
  K.slider(430,662,420,(r-3)/2,'つまみ：金利を動かす',{val:r.toFixed(2)+'％',col:GOLD,a:ma});
  sf_note()},'cool');
cap(.5,5.2,'左が金利、右が価格。2 つの目盛は、鏡のように動きます。');
cap(5.6,11.4,'金利が上がれば価格は下がり、下がれば上がる。');
cap(11.8,15.8,'動く幅は同じ。向きだけが逆です。');ev(1.2,'tick');ev(4,'tick');ev(9.2,'tick');ev(13,'ok');

// ============================================================ 5. 参照期間：カレンダー
scene(16,'いつの金利を、価格にするか',TAG,(u,d,t)=>{K.bg('paper',t);
  const cx0=250,cw=66,cy0=195,ch=46,WD=['月','火','水','木','金','土','日'];
  txt('参照期間 ＝ 日々の金利を数える期間',640,52,24,TEAL,{w:700,a:seg(u,.2,.8)});
  const cnt=Math.floor(seg(u,3.2,10)*SF_DAYS+.0001);
  K.num(640,128,cnt,{fmt:v=>String(Math.round(v)),unit:'日',label:'数えた日数',col:TEAL,size:42,a:seg(u,3,3.6)});
  WD.forEach((w,i)=>txt(w,cx0-34,cy0+i*ch+ch/2,17,i>=5?DIM:INK,{a:seg(u,.5,1.1)}));
  const ca=seg(u,.6,1.4);
  for(let c=0;c<14;c++)for(let rw=0;rw<7;rw++){const i=c*7+rw-2;
    const px=cx0+c*cw,py=cy0+rw*ch,inP=i>=0&&i<SF_DAYS,done=inP&&i<cnt,wk=rw>=5;
    if(i<0||i>SF_DAYS)continue;
    rr(px+2,py+2,cw-4,ch-4,6,{fill:done?(wk?'rgba(79,209,197,.14)':'rgba(79,209,197,.42)'):(wk?'rgba(147,160,181,.10)':'rgba(147,160,181,.22)'),stroke:done?TEAL:'rgba(147,160,181,.4)',lw:done?1.6:1,a:ca});
    if(inP)K.mtxt(String(i+1),px+cw/2,py+ch/2,14,done?INK:DIM,{a:ca})}
  const sy=cy0+2*ch,sa2=seg(u,1.6,2.2);
  rr(cx0+1,sy+1,cw-2,ch-2,6,{stroke:GOLD,lw:3.5,glow:GOLD,a:sa2});
  line(cx0+cw/2,sy-6,cx0+cw/2,cy0-12,GOLD,2,{a:sa2});
  txt('開始：第 3 水曜日',cx0,168,18,GOLD,{al:'left',w:700,a:sa2});
  const ex=cx0+13*cw,ey=cy0+1*ch,ea=seg(u,10,10.6);
  rr(ex+1,ey+1,cw-2,ch-2,6,{stroke:RED,lw:3.5,glow:RED,a:ea});
  line(ex+cw/2,ey-6,ex+cw/2,cy0-12,RED,2,{a:ea});
  txt('終了：3 か月後の第 3 水曜日の前日（火）',ex+cw,168,18,RED,{al:'right',w:700,a:ea});
  const ny=cy0+2*ch,ga=seg(u,12,12.6);
  rr(ex+1,ny+1,cw-2,ch-2,6,{stroke:GREEN,lw:3,glow:GREEN,dash:[5,4],a:ga});
  K.mtxt('公表',ex+cw/2,ny+ch/2,15,GREEN,{a:ga});
  line(ex+cw/2,ny+ch+4,ex+cw/2,556,GREEN,2,{a:ga});
  pill('翌営業日に、最後の日の金利が公表される',ex-170,572,GREEN,{size:17,a:seg(u,12.4,13)});
  pill('取引は、参照期間が始まる前からできる',cx0+190,572,BLUE,{size:17,a:seg(u,14,14.8)});
  rr(190,632,24,18,4,{fill:'rgba(79,209,197,.42)',stroke:TEAL,lw:1.5,a:seg(u,2,2.6)});
  txt('営業日（その日の金利がある）',226,641,16,INK,{al:'left',a:seg(u,2,2.6)});
  rr(560,632,24,18,4,{fill:'rgba(79,209,197,.14)',stroke:TEAL,lw:1.5,a:seg(u,2,2.6)});
  txt('休業日（前の営業日の金利を使う）',596,641,16,INK,{al:'left',a:seg(u,2,2.6)});
  pill('この例では '+SF_DAYS+' 日',800,128,GOLD,{size:19,a:seg(u,10.2,10.8)});
  sf_note()},'cool');
cap(.5,5.2,'「いつの金利」を価格にするか。それを決めるのが参照期間です。');
cap(5.6,10,'第 3 水曜日から、3 か月後の第 3 水曜日の前日まで。');
cap(10.4,13.4,'期間が終わってから、最後の金利が出る。');
cap(13.6,15.8,'値段の確定は、期間のあと。');ev(1.8,'tick');ev(4,'tick');ev(10.2,'ok');ev(12.2,'ping');

// ============================================================ 6. 日々の金利 → 最終決済の金利
scene(18,'日々の金利が、1 つの金利に決まる',TAG,(u,d,t)=>{K.bg('grid',t);
  const P=K.plot(40,70,830,560,{xr:[0,SF_DAYS],yr:[3.5,4.5],xt:[0,14,28,42,56,70,91],yt:[3.5,3.75,4,4.25,4.5],fy:v=>v.toFixed(2),xl:'参照期間の何日目',yl:'翌日物の金利（年率 ％）'});
  const c=ease(seg(u,1.8,11.5))*SF_DAYS,sa=seg(u,.6,1.2);
  const pts=[],run=[];let cur=null;
  SF_BD.forEach(b=>{if(b.i>c)return;cur=b;const e=Math.min(b.nx,c);pts.push([b.i,b.r],[e,b.r]);run.push([Math.min(b.nx,c),b.run])});
  if(pts.length)K.pts(P,pts,{col:TEAL,lw:2,a:sa});
  SF_BD.forEach(b=>{if(b.i<=c)circ(P.X(b.i),P.Y(b.r),3.6,TEAL,{glow:TEAL,blur:8})});
  if(run.length>1)K.pts(P,run,{col:GOLD,lw:3.5,a:sa});
  K.legend(P.x0+16,P.y1-84,[[TEAL,'日々の金利（営業日ごと）'],[GOLD,'ここまでを複利でつないだ年率']],{col:true,a:sa});
  const fin=seg(u,12,12.8);
  if(fin>0)K.dot(P,SF_DAYS,SF_R,{label:'R ＝ '+SF_R.toFixed(4),at:'l',r:7,pulse:t,a:fin});
  K.num(1075,150,Math.min(SF_DAYS,Math.floor(c)),{fmt:v=>String(Math.round(v)),unit:'日目',label:'いま',col:INK,size:38,a:sa});
  K.num(1075,270,cur?cur.run:SF_R0,{fmt:v=>v.toFixed(4),unit:'％',label:'ここまでの複利の金利',col:GOLD,size:42,a:sa});
  K.num(1075,400,SF_R,{fmt:v=>v.toFixed(4),unit:'％',label:'最終決済の金利 R',col:GREEN,size:48,a:fin});
  K.burst(1075,400,seg(u,12,12.8),GREEN,{r0:60,r:34});
  K.mtxt('価格 ＝ 100 − '+SF_R.toFixed(4)+' ＝ '+SF_EXIT.toFixed(4),1075,470,19,INK,{a:seg(u,13.2,14)});
  K.num(1075,570,SF_AVG,{fmt:v=>v.toFixed(4),unit:'％',label:'参考：単純な平均だと',col:BLUE,size:34,a:seg(u,15,15.8)});
  sf_note()},'cool');
cap(.5,5.4,'参照期間のあいだ、営業日ごとに、翌日物の金利が出ます。');
cap(5.8,11,'その日々の金利を、複利でつないで、1 つの年率にします。');
cap(11.4,14.4,'期間の終わりで、最終決済の金利が決まる。');
cap(14.8,17.6,'単純な平均とは、少しちがいます。');ev(2,'tick');ev(6,'tick');ev(12.2,'ok');ev(15.2,'tick');

// ============================================================ 7. 1 bp の価値
scene(15,'1 bp の値打ちは、契約で決まる',TAG,(u,d,t)=>{K.bg('grid',t);
  const P=K.plot(40,70,830,560,{xr:[80,100],yr:[2150,2800],xt:[80,85,90,95,100],yt:[2200,2400,2600,2800],fy:v=>sf_c(v),xl:'参照期間の日数 d',yl:'1 bp の価値（円）'});
  const f=dd=>SF_N*1e-4*dd/SF_DEN;
  K.fn(P,f,{k:ease(seg(u,.4,2)),col:GOLD});
  K.hline(P,SF_BP,{col:TEAL,solid:true,k:ease(seg(u,1.4,2.6)),label:'契約で決まる値 '+sf_c(SF_BP)+' 円'});
  const dd=Math.round(SF_D-8*ease(seg(u,3,5.4))+16*ease(seg(u,5.8,8.4))-7*ease(seg(u,9,10.6))),sa=seg(u,2.6,3.2);
  K.dot(P,dd,SF_BP,{col:TEAL,r:6,a:sa});K.dot(P,dd,f(dd),{col:GOLD,r:6,pulse:t,a:sa});
  if(Math.abs(f(dd)-SF_BP)>1)K.gap(P,dd,SF_BP,f(dd),{col:GREEN,label:'差 '+Math.abs(f(dd)-SF_BP).toFixed(2)});
  K.slider(920,120,300,(dd-80)/20,'参照期間の日数 d',{val:dd+' 日',a:sa});
  txt('1 bp の価値 ＝ N × 0.0001 × d ÷ D',1075,205,18,DIM,{w:700,a:seg(u,2,2.8)});
  K.mtxt('1 億円 × 0.0001 × '+dd+' ÷ '+SF_DEN,1075,245,20,INK,{a:sa});
  K.num(1075,340,f(dd),{fmt:v=>v.toFixed(2),unit:'円',label:'式（考え方）の値',col:GOLD,size:44,a:sa});
  K.num(1075,470,SF_BP,{fmt:v=>sf_c(v),unit:'円',label:'契約で決まる値',col:TEAL,size:44,a:sa});
  pill(SF_DAYS+' 日でも '+sf_c(SF_BP)+' 円',1075,570,GREEN,{size:20,a:seg(u,10.8,11.6)});
  sf_note()},'cool');
cap(.5,5.6,'金利が 1 bp 動いたとき、1 枚で何円動くか。');
cap(6,11,'式は日数に比例します。でも商品は、値を契約で決めています。');
cap(11.4,14.4,'91 日でも、1 bp は 2,500 円。');ev(1.6,'tick');ev(6,'tick');ev(11,'ok');

// ============================================================ 8. 1 ティック
scene(13,'1 ティック ＝ 0.0025 ＝ 625 円',TAG,(u,d,t)=>{K.bg('paper',t);
  const j=Math.min(4,Math.floor(seg(u,1.6,7.6)*4.999)),sa=seg(u,.3,1);
  txt('価格',290,96,18,TEAL,{w:700,a:sa});txt('買い 1 枚の損益',640,96,18,RED,{w:700,a:sa});
  for(let i=0;i<=4;i++){const y=160+i*90,on=i<=j,a=sa*(on?1:.45);
    line(200,y,380,y,TEAL,on?3:1.5,{a});
    K.mtxt((SF_ENTRY-i*SF_TICK).toFixed(4),290,y-18,22,on?INK:DIM,{a});
    K.mtxt(i+' ティック',400,y,15,DIM,{al:'left',a});
    const w=i*60*(on?1:0);if(w>0)rr(520,y-16,w,32,5,{fill:'rgba(239,107,107,.30)',stroke:RED,lw:2,a:sa});
    if(on)K.mtxt(i===0?'0 円':sf_yen(-i*SF_TICKV),520+w+14,y,20,i===0?INK:RED,{al:'left',a:sa})}
  const cy=160+Math.min(j,4)*90;
  circ(185,cy,9,GOLD,{glow:GOLD,a:sa});
  const b=seg(u,8,8.8);
  if(b>0){line(150,160,150,520,GOLD,2.5,{a:b});line(150,160,160,160,GOLD,2.5,{a:b});line(150,520,160,520,GOLD,2.5,{a:b});
    txt('1 bp',100,340,20,GOLD,{w:700,a:b});K.mtxt('4 ティック',100,368,14,GOLD,{a:b})}
  K.mtxt('1 億円 × 0.25 年 × 0.0025％',1070,190,19,INK,{a:seg(u,3,3.8)});
  K.num(1070,270,SF_N*.25*SF_TICK/100,{fmt:v=>sf_c(v),unit:'円',label:'1 ティックの金額（¼ bp）',col:GOLD,size:50,a:seg(u,4,4.8)});
  K.mtxt('1 bp ＝ 4 ティック',1070,370,20,INK,{a:seg(u,8.4,9.2)});
  K.mtxt('＝ '+sf_c(SF_TICKV*4)+' 円',1070,402,20,INK,{a:seg(u,8.4,9.2)});
  K.mtxt('25 bp ＝ '+Math.round(.25/SF_TICK)+' ティック',1070,470,20,INK,{a:seg(u,10,10.8)});
  K.mtxt('＝ '+sf_c(SF_TICKV*.25/SF_TICK)+' 円',1070,502,20,INK,{a:seg(u,10,10.8)});
  sf_note()},'cool');
cap(.5,5.2,'価格が動く、いちばん細かい幅が、1 ティック。');
cap(5.4,9.4,'0.0025 で 625 円。4 つで 1 bp。');
cap(9.6,12.8,'25 bp なら、100 ティック。');ev(1.8,'tick');ev(3.4,'tick');ev(8.4,'ok');

// ============================================================ 9. 買いと売りの損益
scene(15,'買いと売り：どちらが得か',TAG,(u,d,t)=>{K.bg('grid',t);
  const P=K.plot(40,70,830,560,{xr:[3,4.5],yr:[-200000,200000],xt:[3,3.5,4,4.5],yt:[-200000,-100000,0,100000,200000],fx:v=>v.toFixed(2),fy:v=>(v<0?SF_M:'')+sf_c(v),zero:true,xl:'最終決済の金利 R（％）',yl:'損益（円・1 枚）'});
  K.fn(P,R=>sf_pl(R,1),{k:ease(seg(u,.4,2)),col:TEAL});
  K.fn(P,R=>sf_pl(R,-1),{k:ease(seg(u,1.2,2.8)),col:GOLD});
  K.vline(P,SF_R0,{label:'建てた金利 '+SF_R0.toFixed(2),at:'b',col:BLUE,k:ease(seg(u,2.4,3.2))});
  const R=SF_R0-.5*ease(seg(u,3.6,5.6))+1*ease(seg(u,6.6,9.4))-.25*ease(seg(u,10.6,11.8)),sa=seg(u,3,3.6);
  K.dot(P,R,sf_pl(R,1),{col:TEAL,r:6,a:sa});K.dot(P,R,sf_pl(R,-1),{col:GOLD,r:6,a:sa});
  K.legend(P.x1-170,P.y0+12,[[TEAL,'買い'],[GOLD,'売り']],{col:true,a:seg(u,1.4,2)});
  K.slider(920,130,300,(R-3)/1.5,'最終決済の金利 R',{val:R.toFixed(2)+'％',a:sa});
  K.num(1075,260,sf_pl(R,1),{fmt:v=>sf_yen(v,1),label:'買いの損益',col:Math.abs(sf_pl(R,1))<1?INK:(sf_pl(R,1)>0?GREEN:RED),size:38,a:sa});
  K.num(1075,370,sf_pl(R,-1),{fmt:v=>sf_yen(v,1),label:'売りの損益',col:Math.abs(sf_pl(R,-1))<1?INK:(sf_pl(R,-1)>0?GREEN:RED),size:38,a:sa});
  pill('金利が下がる ＝ 買いが得、売りが損',1030,480,GREEN,{size:17,a:seg(u,4.8,5.6)-seg(u,6.4,6.8)});
  pill('金利が上がる ＝ 買いが損、売りが得',1030,480,RED,{size:17,a:seg(u,8.8,9.6)-seg(u,10.4,10.8)});
  pill('R ＝ '+SF_R.toFixed(2)+'：買い '+sf_yen(SF_PNL),1030,560,RED,{size:18,a:seg(u,12.2,13)});
  sf_note()},'cool');
cap(.5,5,'買いも売りも、金利の向きで、損益が決まります。');
cap(5.4,9,'金利が下がれば買いが得。売りは損です。');
cap(9.4,12.4,'金利が上がれば、買いが損。売りが得。');
cap(12.6,14.8,'どちらにも、損は出ます。');ev(2.4,'tick');ev(5,'tick');ev(9,'tick');ev(12.4,'down');

// ============================================================ 10. 差金決済
scene(16,'最終日は、差額だけを受け払い',TAG,(u,d,t)=>{K.bg('desk',t,{ground:false});
  const days=SF_PATH.length-1,pl=i=>(SF_PATH[i]-SF_PATH[i-1])*SF_PT;
  const P=K.plot(40,90,560,480,{xr:[0,days],yr:[95.9,96.4],xt:[0,1,2,3,4,5,6,7],yt:[95.9,96,96.1,96.2,96.3,96.4],fy:v=>v.toFixed(2),xl:'日',yl:'値洗いの価格'});
  const k=seg(u,1.2,7.4)*days;
  const pts=[];for(let i=0;i<=days;i++){if(i<=k)pts.push([i,SF_PATH[i]]);else if(i-1<k){const f=k-(i-1);pts.push([i-1+f,SF_PATH[i-1]+(SF_PATH[i]-SF_PATH[i-1])*f])}}
  K.pts(P,pts,{col:TEAL,lw:3,dots:true,a:seg(u,.6,1.2)});
  K.hline(P,SF_ENTRY,{col:BLUE,label:'建てた値段 '+SF_ENTRY.toFixed(2),k:seg(u,.8,1.6)});
  if(k>=days)K.dot(P,days,SF_EXIT,{label:'最終決済 '+SF_EXIT.toFixed(2),at:'t',col:RED,r:7,pulse:t,a:seg(u,7.4,8)});
  const bx=680,by=140,rh=52,sc=.0035,bz=bx+240;
  txt('買い 1 枚の受払い（毎日の値洗い）',bx+250,by-34,18,INK,{w:700,a:seg(u,1,1.6)});
  for(let i=1;i<=days;i++){const g=seg(k,i-1,i),y=by+(i-1)*rh+rh/2;
    K.mtxt(i===days?'最終日':i+' 日目',bx+16,y,16,i===days?GOLD:DIM,{al:'left',a:seg(u,1,1.6)});
    const w=pl(i)*sc*g;
    if(g>0){rr(w>=0?bz:bz+w,y-15,Math.abs(w),30,4,{fill:pl(i)>=0?'rgba(120,201,142,.30)':'rgba(239,107,107,.30)',stroke:pl(i)>=0?GREEN:RED,lw:2});
      K.mtxt(sf_yen(pl(i),1),bx+300,y,16,pl(i)>=0?GREEN:RED,{al:'left',a:g})}}
  line(bz,by-6,bz,by+days*rh+4,DIM,1.5,{a:seg(u,1,1.6)});
  const ta=seg(u,8,8.8);
  line(bx+16,by+days*rh+22,bx+470,by+days*rh+22,INK,2,{a:ta});
  K.num(bx+330,by+days*rh+72,SF_PNL,{fmt:v=>sf_yen(v,1),label:'合計 ＝ 約定から最終決済までの損益',col:SF_PNL<0?RED:GREEN,size:40,a:ta});
  pill('現物の受渡しはない。差額をお金で受け払い',640,656,TEAL,{size:19,a:seg(u,10.4,11.2)});
  txt('途中は省いて 7 日分に縮めた例',40,700,14,DIM,{al:'left',a:seg(u,1,1.6)});
  sf_note()},'warm');
cap(.5,5.6,'毎日の値洗いで、その日の差額を、受け払いします。');
cap(6,10.2,'最終日の受払いまで足すと、約定からの損益です。');
cap(10.6,15.6,'現物の受渡しはなく、差額のお金だけ動きます。');ev(2,'tick');ev(4.6,'tick');ev(8.2,'down');

// ============================================================ 11. 実務者の見方：1 bp の損益で、建玉を測る
scene(13,'実務の目：1 bp あたりで測る',TAG,(u,d,t)=>{K.bg('desk',t,{ground:false});
  const bw=34,bh=34,gx=44,sa=seg(u,.3,.9);
  txt('同じ商品の建玉',230,100,20,INK,{w:700,a:sa});
  const row=(n,y,col,lab,a0)=>{txt(lab,70,y-34,17,col,{al:'left',w:700,a:sa});
    for(let i=0;i<n;i++){const px=70+(i%6)*(bw+6),py=y+Math.floor(i/6)*(bh+6),g=seg(u,a0+i*.12,a0+i*.12+.4);
      rr(px,py,bw,bh,5,{fill:'rgba(30,50,80,.6)',stroke:col,lw:2,a:g})}};
  row(SF_LONG,170,TEAL,'買い '+SF_LONG+' 枚',1);row(SF_SHORT,320,GOLD,'売り '+SF_SHORT+' 枚',2.8);
  const ce=seg(u,4.6,5.6);
  if(ce>0){for(let i=0;i<SF_SHORT;i++){const px=70+(i%6)*(bw+6),py=170+(bh+6)*0;rr(70+(SF_LONG-1-i)%6*(bw+6),170+Math.floor((SF_LONG-1-i)/6)*(bh+6),bw,bh,5,{stroke:RED,lw:3,a:ce})}
    txt('同じ数だけ、打ち消し合う',230,400,17,RED,{a:ce})}
  K.num(230,500,SF_NET,{fmt:v=>String(Math.round(v)),unit:'枚（買い越し）',label:'残る建玉',col:GREEN,size:48,a:seg(u,5.4,6.2)});
  K.mtxt('1 bp あたり '+sf_c(SF_NET*SF_BP)+' 円',230,590,24,GOLD,{a:seg(u,6,6.8)});
  const P=K.plot(480,80,760,540,{xr:[-50,50],yr:[-1e6,1e6],xt:[-50,-25,0,25,50],yt:[-1e6,-5e5,0,5e5,1e6],fx:v=>(v>0?'+':v<0?SF_M:'')+Math.abs(v),fy:v=>(v<0?SF_M:'')+sf_c(v),zero:true,xl:'金利の動き（bp）',yl:'建玉全体の損益（円）',a:seg(u,5.6,6.4)});
  const F=bp=>-bp*SF_NET*SF_BP;
  K.fn(P,F,{k:ease(seg(u,6,7.4)),col:GOLD});
  const bp=25*ease(seg(u,7.8,9.6))-50*ease(seg(u,10,11.4))+25*ease(seg(u,11.6,12.6)),pa=seg(u,7.4,8);
  K.dot(P,bp,F(bp),{col:GOLD,r:7,pulse:t,a:pa});
  K.num(1030,150,F(bp),{fmt:v=>sf_yen(v,1),label:'金利が '+(bp>=0?'+':SF_M)+Math.abs(Math.round(bp))+' bp のとき',col:Math.abs(F(bp))<1?INK:(F(bp)>0?GREEN:RED),size:34,a:pa});
  sf_note()},'cool');
cap(.5,5,'実務では、建玉を 1 bp あたりの金額で測ります。');
cap(5.4,9.6,'買い越し 8 枚なら、1 bp で 2 万円。');
cap(10,12.8,'動いたときの損益が、すぐ分かる。');ev(1.2,'tick');ev(4.8,'tick');ev(6.4,'ok');

// ============================================================ 12. 落とし穴 ① 符号 ② 1 bp は契約
scene(14,'落とし穴：向きと、1 bp の値',TAG,(u,d,t)=>{K.bg('desk',t,{ground:false});
  K.zone(40,100,600,480,'① 価格が上がるのは、金利が下がるとき',GOLD,{a:seg(u,.3,.9),tabW:560});
  const rowL=(y,lab1,up1,col1,lab2,up2,col2,res,rcol,a)=>{
    pill(lab1,150,y,col1,{size:22,a});arrow(150,y+(up1?-8:8)+(up1?-8:8)*0,150,y,col1,{a:0});
    txt(up1?'▲':'▼',215,y,26,col1,{a});
    pill(lab2,330,y,col2,{size:22,a});txt(up2?'▲':'▼',395,y,26,col2,{a});
    pill(res,525,y,rcol,{size:20,a})};
  rowL(240,'金利',true,GOLD,'価格',false,TEAL,'買いは損',RED,seg(u,1.2,2));
  rowL(340,'金利',false,GOLD,'価格',true,TEAL,'買いは得',GREEN,seg(u,3,3.8));
  txt('売りは、その逆',340,430,22,INK,{a:seg(u,4.6,5.2)});
  pill('「価格が上がった」＝「金利が下がった」',340,520,GOLD,{size:19,a:seg(u,5.4,6.2)});
  K.zone(660,100,580,480,'② 1 bp の価値は、契約が決める',TEAL,{a:seg(u,6.4,7),tabW:540});
  const a2=seg(u,7.2,8);
  txt('実日数 '+SF_DAYS+' 日の期間でも',950,190,20,INK,{w:700,a:a2});
  rr(690,230,250,130,14,{fill:'rgba(8,16,30,.9)',stroke:RED,lw:2.5,a:seg(u,8.4,9.2)});
  txt('式で計算すると',815,262,17,DIM,{a:seg(u,8.4,9.2)});
  K.mtxt((SF_N*1e-4*SF_DAYS/SF_DEN).toFixed(2)+' 円',815,310,28,RED,{a:seg(u,8.4,9.2)});K.cross(900,252,22,RED,seg(u,9.4,10));
  rr(960,230,250,130,14,{fill:'rgba(8,16,30,.9)',stroke:GREEN,lw:2.5,a:seg(u,10.2,11)});
  txt('契約の値',1085,262,17,DIM,{a:seg(u,10.2,11)});
  K.mtxt(sf_c(SF_BP)+' 円',1085,310,28,GREEN,{a:seg(u,10.2,11)});check(1170,252,22,GREEN,seg(u,11.2,11.8));
  pill('実験の日数を、実際の商品の値と取りちがえない',950,450,TEAL,{size:17,a:seg(u,12,12.8)});
  sf_note()},'tense');
cap(.5,5.4,'価格が上がったら、金利は下がったのです。符号に注意。');
cap(5.8,10,'1 bp の値は、式でなく、契約で決まっています。');
cap(10.4,13.4,'日数が違っても、2,500 円のままです。');ev(1.6,'tick');ev(3.4,'ok');ev(9.2,'no');ev(11.2,'ok');

// ============================================================ 13. 落とし穴 ③ 限月の名前 ④ 複利と平均
scene(14,'落とし穴：限月の名前と、金利のつなぎ方',TAG,(u,d,t)=>{K.bg('desk',t,{ground:false});
  K.zone(40,100,600,480,'③ 限月の名前は、期間が始まる月',GOLD,{a:seg(u,.3,.9),tabW:560});
  const bx=80,bw=160,by=290,a1=seg(u,1,1.8);
  [0,1,2].forEach(i=>{const a=seg(u,1+i*.5,1.8+i*.5);rr(bx+i*bw,by,bw-6,64,10,{fill:'rgba(79,209,197,.22)',stroke:TEAL,lw:2.5,a});txt((i+1)+' か月目',bx+i*bw+bw/2-3,by+32,19,INK,{a})});
  const a2=seg(u,3,3.8);
  line(bx+3,by+84,bx+3,by+138,GOLD,3,{a:a2});
  txt('始まる月',bx+3,by+160,19,GOLD,{w:700,a:a2});txt('＝ 限月の名前',bx+3,by+188,17,GOLD,{a:a2});
  const a3=seg(u,5.4,6.2),ex=bx+3*bw-9;
  line(ex,by+84,ex,by+138,RED,3,{a:a3});
  txt('終わる月',ex,by+160,19,RED,{w:700,a:a3});txt('規則の「受渡月」',ex,by+188,17,RED,{a:a3});
  pill('名前と受渡月は、同じ月ではない',340,500,GOLD,{size:19,a:seg(u,6.4,7.2)});
  K.zone(660,100,580,480,'④ 複利と平均は、別のもの',TEAL,{a:seg(u,7.4,8),tabW:540});
  txt('同じ日々の金利でも',950,185,20,INK,{w:700,a:seg(u,8,8.8)});
  const h1=seg(u,8.6,9.4);
  txt('日ごとの複利',815,250,18,DIM,{a:h1});
  K.num(815,310,SF_R,{fmt:v=>v.toFixed(4),unit:'％',col:GOLD,size:40,a:h1});
  K.mtxt('価格 '+SF_EXIT.toFixed(4),815,368,19,INK,{a:h1});
  const h2=seg(u,10,10.8);
  txt('算術平均',1085,250,18,DIM,{a:h2});
  K.num(1085,310,SF_AVG,{fmt:v=>v.toFixed(4),unit:'％',col:BLUE,size:40,a:h2});
  K.mtxt('価格 '+(100-SF_AVG).toFixed(4),1085,368,19,INK,{a:h2});
  pill('差 '+((SF_R-SF_AVG)*100).toFixed(2)+' bp',950,440,RED,{size:18,a:seg(u,11,11.8)});
  pill('3 か月の先物と 1 か月の先物を、混ぜない',950,520,TEAL,{size:17,a:seg(u,11.8,12.6)});
  sf_note()},'tense');
cap(.5,6,'限月の名前は、参照期間が始まる月でつけます。');
cap(6.4,10,'複利と平均では、同じ金利でも答えが変わる。');
cap(10.4,13.4,'3 か月と 1 か月の先物を、混ぜない。');ev(1.2,'tick');ev(3.2,'tick');ev(5.6,'tick');ev(8.8,'tick');ev(11.2,'no');

// ============================================================ 14. まとめ
scene(12,'',TAG,(u,d,t)=>{K.bg('grid',t,{dim:.2});
  K.recap(u,['価格 ＝ 100 − 金利。金利と逆に動く','参照期間の日々の金利が、期間の終わりに 1 つに決まる','1 bp ＝ 0.01。1 bp の値打ちは、契約が決める','差額を受け払い。買いは金利が下がると得'],{col:TEAL,step:1.5})},'bright');
cap(.5,5.6,'値段は、100 から金利を引いたもの。');
cap(6,11.4,'差額を受け払い。買いは金利が下がると得です。');ev(.8,'tick');ev(2.3,'tick');ev(3.8,'tick');ev(5.3,'ok');

// ============================================================ 15. しめ
scene(14,'',TAG,(u,d,t)=>{endcard(u,t,'値段は、金利の鏡。','しくみの説明であり、投資の助言ではありません');
  txt('数字はすべて架空の例です',640,440,20,DIM,{a:seg(u,2.4,3.2)})},'bright');
cap(.8,7,'値段の動きの向きと大きさを、見まちがえない。');ev(2,'big');
