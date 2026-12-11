// 障害の見方 — どこから見て、どう切り分けるか（路線10 調べる力）
// 筋：コアの側から、1 件の障害を追う。統計で入り、範囲を割り、通しのトレースを作り、三つの問いで「止まった手順」を決め、原因値は起点まで掘る。
const fvC='#9FB3D9';
const TAG=['FAULT VIEW',fvC];
// ---- 台本内の小さな部品（fv 接頭辞）----
function fvNote(s,a=1){txt(s||'架空の 1 件の例',1244,702,14,DIM,{al:'right',w:700,a})}
function fvHead(s,sub,a=1){txt(s,640,50,28,INK,{w:900,a});if(sub)txt(sub,640,84,17,DIM,{w:700,a})}

// 1. 題 ----------------------------------------------------------------
scene(7,'',TAG,(u,d,t)=>{
  K.bg('grid',t);
  const a=seg(u,.4,1.4);
  title('障害の見方','どこから見て、どう切り分けるか',a,{y:230,size:72,k:'コアネットワークの側から',kc:fvC});
  [[280,'tcu'],[1000,'tcu']].forEach((p,i)=>{
    K.link([[p[0]+(i?-50:50),500],[i?710:570,500]],fvC,{k:seg(u,1.2+i*.3,2.2+i*.3),arrow:1,a:.9});
    K.flowDots([[p[0]+(i?-50:50),500],[i?710:570,500]],t,fvC,{a:seg(u,2.2,2.8),n:3});
    K.tcu(p[0],500,{s:1.1,a:seg(u,.9+i*.2,1.6+i*.2),col:BLUE})});
  K.server(640,500,{s:1.3,label:'コア',t,a:seg(u,1,1.7),col:TEAL});
  K.warn(720,440,{s:.75,a:seg(u,2.6,3.2)});
},'cool');
cap(.5,6.5,'クルマがつながらない。コアの側からは、どう見えるか。');ev(.6,'ding');ev(2.6,'alarm');

// 2. つかみ：先に疑ってはいけないもの ----------------------------------
scene(13,'先に疑ってはいけないもの',TAG,(u,d,t)=>{
  K.bg('grid',t);
  K.bell(640,150,{s:1.1,label:'障害の知らせ',ring:seg(u,.6,1)*(1-seg(u,5,6)*.8),t,a:seg(u,.3,.9)});
  const S=[[250,'phone','端末の故障',BLUE],[640,'cell','無線の電波',TEAL],[1030,'server','ノードの再起動',GOLD]];
  S.forEach((s,i)=>{
    const b=seg(u,1.4+i*.5,2.1+i*.5),n=seg(u,5.2+i*.5,6+i*.5);
    K[s[1]](s[0],360,{s:1.15,label:s[2],col:s[3],a:b,on:1-n*.7,t});
    K.cross(s[0],360,70,RED,n);
    pill('先に疑わない',s[0],500,RED,{size:18,a:n})});
  K.loupe(300,610,{s:1,a:seg(u,8.6,9.4)});
  txt('見るのは、トレース',760,590,26,GOLD,{w:900,a:seg(u,9,9.8)});
  txt('止まった手順が決まれば、見る装置は自然に決まる',760,632,20,INK,{w:700,a:seg(u,9.8,10.6)});
},'tense');
cap(.5,6.4,'つながらない。すると、端末や電波や再起動を疑いたくなる。');
cap(6.8,12.6,'それは時間を失う。見るのは、止まった手順だ。');
ev(.7,'alarm');ev(1.6,'blip');ev(5.4,'no');ev(6,'no');ev(6.6,'no');ev(9,'ok');

// 3. 手順の地図 ---------------------------------------------------------
scene(13,'手順の地図',TAG,(u,d,t)=>{
  K.bg('paper',t);
  fvHead('手順は、順番に進む','前の手順が成功しないと、次に進まない');
  const items=[{label:'接続'},{label:'認証'},{label:['NAS','セキュリティ']},{label:['加入','データ']},{label:'セッション'},{label:'無線'},{label:['待受け','・移動']}];
  const cur=seg(u,1.2,6.5)*3.6;
  K.steps(640,270,1200,items,cur,{t});
  const stop=seg(u,7,7.8);
  K.cross(0+(40+1200/7*3.5)+0,214,44,RED,stop);
  pill('ここで止まる',40+1200/7*3.5,360,RED,{size:20,a:stop});
  [4,5,6].forEach(i=>txt('進めない',40+1200/7*(i+.5),360,18,DIM,{w:700,a:seg(u,8,8.8)}));
  pill('4G も 5G も、区切りは同じ',640,500,fvC,{size:22,a:seg(u,9.4,10.2)});
  txt('区切りごとに、見る装置が決まる',640,560,20,INK,{w:700,a:seg(u,10.4,11.2)});
  fvNote('止まる場所は説明用の例',seg(u,7,7.8));
},'cool');
cap(.5,6.4,'手順は順番に進む。前の手順が成功しないと、次へは進まない。');
cap(6.8,12.6,'だから障害は、どの区切りで止まったかで切り分ける。');
for(let i=0;i<4;i++)ev(1.8+i*1.2,'tick');ev(7.2,'no');ev(9.5,'ok');

// 4. 統計から入る -------------------------------------------------------
scene(14,'入口は統計',TAG,(u,d,t)=>{
  K.bg('grid',t);
  fvHead('入口は、統計','個別のトレースの前に、手順ごとの成功率を見る');
  K.bars(60,150,640,360,[{label:'登録',v:.94,col:GREEN},{label:'セッション',v:.36,col:RED},{label:'位置の更新',v:.9,col:GREEN},{label:'待受けの再開',v:.92,col:GREEN},{label:'ハンドオーバー',v:.88,col:GREEN}],seg(u,.8,4.5),{demo:true});
  const q=seg(u,5,5.8);
  txt('落ちたときの疑い',950,170,24,GOLD,{w:900,a:q});
  const L=['P-GW／SMF の設定','DNS／NRF','PCRF／PCF','CHF','アドレスプール'];
  L.forEach((s,i)=>pill(s,950,225+i*58,i%2?BLUE:TEAL,{size:20,a:seg(u,5.6+i*.5,6.2+i*.5)}));
  K.loupe(1130,520,{s:.9,a:seg(u,9,9.8)});
  pill('手順ごとの成功率が、そのまま区切りになる',640,630,fvC,{size:20,a:seg(u,10.6,11.4)});
  fvNote('図と数は説明用のイメージ');
},'cool');
cap(.5,6.4,'個別のトレースの前に、統計を見る。成功率が、区切りになる。');
cap(6.8,13.4,'セッションの成功率だけが落ちた。疑うのは、この五つ。');
ev(1.4,'tick');ev(2.2,'tick');ev(3,'no');ev(3.8,'tick');ev(4.4,'tick');for(let i=0;i<5;i++)ev(5.8+i*.5,'blip');

// 5. 割って範囲を決める ---------------------------------------------------
scene(14,'範囲を割る',TAG,(u,d,t)=>{
  K.bg('grid',t);
  fvHead('全体が落ちたか、一部か','分けて見ると、原因の範囲が分かる');
  const PX=[60,460,860],HEAD=['APN で割る','基地局で割る','ローミング先で割る'];
  const RES=[['特定の APN だけ','設定',GOLD],['特定の基地局だけ','無線・S1',TEAL],['特定のローミング先だけ','事業者間',BLUE]];
  // 同じ 18 台の失敗を、三つの軸で分けたときの、赤の数
  const RED_N=[[6,0,0],[2,2,2],[2,2,2]];
  PX.forEach((px,i)=>{
    const a=seg(u,.6+i*.3,1.2+i*.3),scan=seg(u,2+i*1.6,3.4+i*1.6),win=i===0?seg(u,6.5,7.2):0;
    rr(px,128,360,320,16,{fill:'rgba(8,16,30,.9)',stroke:win?GOLD:DIM,lw:win?3.5:2,a,glow:win?GOLD:null});
    txt(HEAD[i],px+180,160,22,INK,{w:900,a});
    for(let g=0;g<3;g++){
      const gx=px+70+g*110;
      txt('ABC'[g],gx,408,17,DIM,{w:700,a});
      for(let j=0;j<6;j++){
        const dx=(j%2?13:-13),dy=Math.floor(j/2)*34;
        const isRed=j<RED_N[i][g],c=scan>(g*.3+j*.03)?(isRed?RED:GREEN):'#5b6f93';
        circ(gx+dx,262+dy,10,c,{a,glow:(c===RED&&scan>.3)?RED:null,blur:10})}}
    const b=seg(u,5+i*.6,5.8+i*.6);
    txt(RES[i][0],px+180,490,19,INK,{w:700,a:b});
    pill(RES[i][1],px+180,540,RES[i][2],{size:20,a:b});
    });
  K.burst(240,290,seg(u,6.5,7.3),GOLD);
  pill('集まった所が、最初に見る範囲',640,620,GOLD,{size:21,a:seg(u,10,10.8)});
  fvNote('点は説明用のイメージ（架空の 1 件）');
},'cool');
cap(.5,6.4,'全体が落ちたのか、一部か。軸を変えて、分けてみる。');
cap(6.8,13.4,'APN だけなら設定。基地局なら無線。ローミング先なら事業者間。');
ev(1,'tick');ev(2.8,'blip');ev(4.4,'blip');ev(6,'blip');ev(6.6,'ok');

// 6. 一つの端末の通しのトレース ----------------------------------------
const fvRowsN=['IMSI／SUPI','S1AP／NGAP の ID','GTP の TEID','Diameter の Session-Id'];
const fvMine=[[0,.6],[1,1.5],[3,2.4],[1,3.3],[2,4.4],[3,5.3]];
const fvOther=[[0,1.4],[0,3.6],[0,5],[1,.6],[1,2.5],[1,4.8],[2,1.2],[2,2.8],[2,5.4],[3,.9],[3,3.9],[3,4.6]];
const fvX=tt=>390+tt*125,fvY=r=>150+r*74;
scene(14,'通しのトレースを作る',TAG,(u,d,t)=>{
  K.bg('desk',t,{dim:.45});
  fvHead('一つの端末の、通しのトレース','番号でつなぎ、全インタフェースを時間順に並べる');
  const sk=ease(seg(u,8.6,9.6))-ease(seg(u,11.6,12.6));
  fvRowsN.forEach((n,r)=>{
    const a=seg(u,.4+r*.25,1+r*.25);
    txt(n,56,fvY(r),18,INK,{al:'left',w:700,a});
    line(380,fvY(r),1190,fvY(r),DIM,1.5,{a:a*.6});
    fvOther.filter(e=>e[0]===r).forEach(e=>{const tt=e[1]-(r===3?1.4*sk:0);rr(fvX(tt)-6,fvY(r)-14,12,28,3,{fill:'#5b6f93',a:a*.8})})});
  // 通しのトレース（下の 1 本）
  const LY=520,la=seg(u,2.8,3.4);
  txt('通しのトレース',56,LY,20,GOLD,{al:'left',w:900,a:la});
  line(380,LY,1190,LY,GOLD,2.5,{a:la*.7});
  txt('時間',1190,LY+30,15,DIM,{al:'right',w:700,a:la});
  const ev2=fvMine.map((e,i)=>({i,r:e[0],t:e[1]-(e[0]===3?1.4*sk:0)}));
  const order=ev2.slice().sort((p,q)=>p.t-q.t),rank={};order.forEach((e,k)=>rank[e.i]=k+1);
  ev2.forEach(e=>{
    const p=seg(u,3.2+e.i*.55,4+e.i*.55),x0=fvX(e.t),y0=fvY(e.r),yy=y0+(LY-y0)*ease(p);
    const hi=seg(u,2,2.8);
    if(p<=0){rr(x0-6,y0-14,12,28,3,{fill:GOLD,a:hi,glow:GOLD,blur:12});return}
    rr(x0-6,y0-14,12,28,3,{fill:GOLD,a:1-p,glow:GOLD,blur:12});
    circ(x0,yy,15,GOLD,{glow:GOLD,blur:12});
    txt(String(rank[e.i]),x0,yy+1,17,'#05101f',{w:900,a:p>=1?1:p})});
  const bad=seg(u,9.4,10)*(1-seg(u,11.4,12));
  pill('この行の時計が、ずれている',930,fvY(3)+36,RED,{size:17,a:bad});
  txt('順序が、逆に見える',640,586,22,RED,{w:900,a:bad});
  K.stamp('時刻を合わせる',1000,586,GREEN,seg(u,12.2,12.8),{size:24});
  fvNote('点と時刻は説明用のイメージ（架空の 1 件）');
},'cool');
cap(.5,7,'一つの端末の通しのトレースを作る。番号でつなぎ、時間順に並べる。');
cap(7.5,13.4,'装置の時計がずれると、順序が逆に見える。時刻を合わせる。');
ev(2.4,'blip');for(let i=0;i<6;i++)ev(3.4+i*.55,'tick');ev(9.4,'no');ev(12.2,'ok');

// 7. 三つの問い ---------------------------------------------------------
const fvS=K.seq({x0:60,x1:800,y0:112,y1:650,num:true,rowH:84,actors:[
  {id:'u',label:'端末',sub:'UE',col:TEAL,icon:'tcu'},
  {id:'m',label:'登録の係',sub:'MME',col:GOLD},
  {id:'h',label:'台帳',sub:'HSS',col:GREEN,icon:'db'}],
 msgs:[
  {t:1,from:'m',to:'h',label:'AIR'},
  {t:2.1,from:'h',to:'m',label:'AIA',dash:true},
  {t:3.2,from:'m',to:'u',label:'Security Mode Command'},
  {t:4.3,from:'u',to:'m',label:'Security Mode Complete',dash:true},
  {t:5.4,from:'m',to:'h',label:'ULR'},
  {t:6.5,from:'h',to:'m',label:'ULA（拒否）',dash:true,fail:true,col:RED}]});
scene(17,'三つの問い',TAG,(u,d,t)=>{
  K.bg('paper',t);
  txt('三つの問いで、止まった手順を決める',640,52,28,INK,{w:900,a:seg(u,0,.7)});
  fvS.draw(u,1,{});
  const ok=seg(u,5.4,6.2),ng=seg(u,8.4,9),both=seg(u,12.2,13);
  rr(fvS.ax('u')-60,fvS.my(3)-38,fvS.ax('m')-fvS.ax('u')+120,76,14,{stroke:GREEN,lw:3.5,glow:GREEN,a:ok});
  rr(fvS.ax('m')-60,fvS.my(5)-38,fvS.ax('h')-fvS.ax('m')+120,76,14,{stroke:RED,lw:3.5,glow:RED,a:ng});
  const Q=[['① 最後に成功したのは？','Security Mode Complete まで正常',GREEN,ok,150],['② 最初に失敗したのは？','ULA の拒否。④ 加入データで止まった',RED,ng,300],['③ その両端は、だれか？','登録の係と台帳。拒否したのは、台帳',GOLD,both,450]];
  Q.forEach(q=>{
    rr(840,q[4]-52,400,112,14,{fill:'rgba(8,16,30,.94)',stroke:q[2],lw:2.5,a:q[3]});
    K.fit(q[0],1040,q[4]-18,370,21,q[2],{w:900,a:q[3]});
    K.fit(q[1],1040,q[4]+22,370,18,INK,{w:700,a:q[3]})});
  K.stamp('止まった手順',1040,600,RED,seg(u,10.2,10.8),{size:30});
  pill('拒否した側の設定・状態が、最初に見る所',1000,664,GOLD,{size:18,a:seg(u,14,14.8)});
  fvNote();
},'tense');
cap(.5,7.2,'手順は順番に進む。まず、最後に成功したメッセージを探す。');
cap(7.4,11.8,'次は、最初に失敗したメッセージ。ここが止まった手順。');
cap(12,16.6,'最後に、その両端はだれか。拒否した側を、最初に見る。');
ev(5.6,'ok');ev(7.2,'no');ev(8.6,'tick');ev(10.2,'big');ev(12.4,'tick');ev(14.2,'ok');
for(let i=0;i<4;i++)ev(1.2+i*1.1,'blip');ev(5.6,'blip');

// 8. 応答がない／拒否された ---------------------------------------------
scene(13,'応答がない、と、拒否された',TAG,(u,d,t)=>{
  K.bg('grid',t);
  const R=K.split(seg(u,0,.6),{lt:'応答がない',rt:'拒否された',lc:BLUE,rc:RED,vs:'ちがう',y0:100,y1:640});
  const L=R[0],Rr=R[1];
  // 左：要求だけが行く
  const lx0=L[0]+110,lx1=L[0]+L[2]-110,ly=300;
  K.node(lx0,ly,150,70,'送った側',{col:BLUE,a:seg(u,.6,1.2)});
  K.node(lx1,ly,150,70,'相手',{col:BLUE,a:seg(u,.6,1.2)});
  for(let i=0;i<3;i++){const p=seg(u,1.4+i*1.6,2.6+i*1.6);packet([[lx0+80,ly],[lx1-80,ly]],p,'',BLUE)}
  txt('同じ内容を、くり返す',L[0]+L[2]/2,ly-70,19,INK,{w:700,a:seg(u,3.4,4.2)});
  const rq=seg(u,6,6.8);
  txt('？',L[0]+L[2]/2,ly+70,40,DIM,{w:900,a:rq});
  K.clock(L[0]+L[2]/2,ly+205,{s:.75,h:10.5,a:rq});
  txt('返事が、来ない',L[0]+L[2]/2,ly+118,18,DIM,{w:700,a:rq});
  pill('多いのは：疎通・負荷',L[0]+L[2]/2,585,BLUE,{size:20,a:seg(u,8.6,9.4)});
  // 右：返事が来て、断られる
  const rx0=Rr[0]+110,rx1=Rr[0]+Rr[2]-110;
  K.node(rx0,ly,150,70,'送った側',{col:RED,a:seg(u,.6,1.2)});
  K.node(rx1,ly,150,70,'相手',{col:RED,a:seg(u,.6,1.2)});
  packet([[rx0+80,ly-14],[rx1-80,ly-14]],seg(u,1.6,2.8),'',RED);
  K.link([[rx1-80,ly+14],[rx0+80,ly+14]],RED,{k:seg(u,3.6,4.8),arrow:1,dash:1});
  K.cross(Rr[0]+Rr[2]/2,ly+14,30,RED,seg(u,4.8,5.4));
  pill('拒否の理由が、返る',Rr[0]+Rr[2]/2,ly-70,RED,{size:19,a:seg(u,5.4,6.2)});
  txt('だれが、なぜ断ったか',Rr[0]+Rr[2]/2,ly+90,20,INK,{w:700,a:seg(u,6.8,7.6)});
  pill('多いのは：設定・契約',Rr[0]+Rr[2]/2,585,RED,{size:20,a:seg(u,9.2,10)});
  fvNote('図は説明用のイメージ');
},'tense');
cap(.5,6.4,'応答がないのと、拒否されたのは、別の問題だ。');
cap(6.8,12.6,'応答なしは疎通や負荷。拒否は設定や契約が多い。');
ev(1.8,'blip');ev(3.4,'blip');ev(5,'blip');ev(4.8,'no');ev(6.2,'tick');ev(8.8,'ok');ev(9.4,'ok');

// 9. 原因値は、どのプロトコルの値か -------------------------------------
scene(12,'原因値の引き方',TAG,(u,d,t)=>{
  K.bg('paper',t);
  fvHead('原因値は、プロトコルごとに別の表','番号が同じでも、意味が同じとは限らない');
  const k=seg(u,.8,6)*5;
  const T=K.table(110,125,{cols:[{label:'どのプロトコルか',w:260},{label:'番号',w:250,al:'c',mono:true},{label:'意味',w:480}],
    rows:[['ESM','#26','Insufficient resources'],['GTPv2','26','使われない値'],['EMM','#22','Congestion'],['5GMM','#22','Congestion'],['5GSM','#26、#67、#69','混雑を示す']],
    k,rowH:56,size:21,col:fvC,hl:[[0,-1,GOLD],[1,-1,GOLD],[2,-1,GREEN],[3,-1,GREEN]].filter((_,i)=>i<2?u>6.4:u>8.4)});
  K.loupe(1190,300,{s:1.0,a:seg(u,6,6.8)});
  pill('番号が同じ 26 でも、別の意味',640,500,GOLD,{size:21,a:seg(u,6.6,7.4)});
  pill('必ず、どのプロトコルの値かを先に確かめる',640,560,fvC,{size:20,a:seg(u,9.2,10)});
  txt('細部は規格の表を引く（TS 24.301、24.501、29.274 など）',640,622,19,INK,{w:700,a:seg(u,10.2,11)});
},'cool');
cap(.5,6.4,'原因値は、プロトコルごとに別の表。番号が同じでも、意味は違う。');
cap(6.8,11.6,'まず、どのプロトコルの値かを確かめる。');
for(let i=0;i<5;i++)ev(1+i*1,'tick');ev(6.6,'blip');ev(9.2,'ok');

// 10. 起点まで掘る -------------------------------------------------------
const fvS2=K.seq({x0:60,x1:740,y0:130,y1:520,num:true,rowH:130,actors:[
  {id:'u',label:'端末',sub:'UE',col:TEAL,icon:'tcu'},
  {id:'m',label:'登録の係',sub:'MME',col:GOLD},
  {id:'p',label:'出口の装置',sub:'P-GW',col:BLUE,icon:'router'}],
 msgs:[
  {t:1.2,from:'p',to:'p',label:'GTP Cause 78',note:'網の内部の原因',col:BLUE},
  {t:2.8,from:'m',to:'u',label:'ESM #27',note:'端末に見える値',col:TEAL,dash:true}]});
scene(13,'原因値は、起点まで掘る',TAG,(u,d,t)=>{
  K.bg('grid',t);
  txt('端末に見える値は、最終結果',640,52,28,INK,{w:900,a:seg(u,0,.7)});
  fvS2.draw(u,1,{});
  // 掘る矢印
  const dg=seg(u,5,8);
  const xa=fvS2.ax('u'),xb=fvS2.ax('p');
  line(xa,580,xa+(xb-xa)*dg,580,GOLD,3.5,{dash:[10,8],glow:GOLD,a:seg(u,5,5.4)});
  if(dg>.02)K.loupe(xa+(xb-xa)*dg,596,{s:.7});
  txt('起点まで掘る',(xa+xb)/2,632,20,GOLD,{w:900,a:seg(u,5,5.8)});
  rr(790,130,450,330,16,{fill:'rgba(8,16,30,.94)',stroke:fvC,lw:2.5,a:seg(u,3.6,4.2)});
  const L=[['端末に見える #27 は',INK,166],['網の内部の原因を、丸めたものかも',INK,206],['',INK,0],['出した装置と、セットで見る',GOLD,290],['MME が自分で出したか',INK,340],['P-GW の Cause 78 を変換したか',INK,380],['見る所が、変わる',RED,430]];
  L.forEach((l,i)=>{if(l[2])K.fit(l[0],1015,l[2],410,i===3?22:19,l[1],{w:i===3||i===6?900:700,a:seg(u,4.2+i*.6,4.9+i*.6)})});
  pill('内部の Cause（GTP、Diameter、SBI）まで',640,676,fvC,{size:19,a:seg(u,10,10.8)});
  fvNote();
},'cool');
cap(.5,6.4,'端末に見える原因値は、最終結果。起点とは限らない。');
cap(6.8,12.6,'出口の装置の Cause 78 を、登録の係が変換したのかも。');
ev(1.6,'blip');ev(3.2,'blip');ev(5.4,'tick');ev(8,'ok');

// 11. 落とし穴：5G の SBI --------------------------------------------------
scene(13,'落とし穴：HTTP の数字だけでは足りない',TAG,(u,d,t)=>{
  K.bg('grid',t);
  const R=K.split(seg(u,0,.6),{lt:'返事 A',rt:'返事 B',lc:TEAL,rc:GOLD,vs:'？',y0:70,y1:440});
  [[R[0],TEAL,'USER_NOT_FOUND',1],[R[1],GOLD,'DATA_NOT_FOUND',1.8]].forEach((p,i)=>{
    const r=p[0],cx=r[0]+r[2]/2,a=seg(u,p[3],p[3]+.7);
    rr(cx-200,r[1]+20,400,150,14,{fill:'rgba(6,12,24,.95)',stroke:p[1],lw:2.5,a});
    txt('HTTP 404',cx,r[1]+60,34,INK,{w:900,a});
    line(cx-170,r[1]+90,cx+170,r[1]+90,DIM,1.5,{a});
    txt('cause',cx,r[1]+118,17,DIM,{w:700,a:seg(u,p[3]+.8,p[3]+1.4)});
    txt(p[2],cx,r[1]+148,22,p[1],{w:900,a:seg(u,p[3]+.8,p[3]+1.4)})});
  K.stamp('意味が、ちがう',640,385,RED,seg(u,4.4,5),{size:26});
  // どの NF が返したか
  const b=seg(u,6.2,6.9);
  K.node(240,560,230,66,'呼ぶ NF',{col:BLUE,a:b});
  K.node(640,560,230,66,'SCP',{col:fvC,sub:'間に立つ係',a:b});
  K.node(1040,560,230,66,'返す NF',{col:GREEN,a:b});
  K.link([[360,560],[520,560]],BLUE,{k:seg(u,6.9,7.7),arrow:1});
  K.link([[760,560],[920,560]],GREEN,{k:seg(u,7.4,8.2),arrow:1});
  txt('どの NF が返したかも見る',640,490,22,GOLD,{w:900,a:seg(u,7,7.8)});
  pill('SCP の代理応答かも',640,640,RED,{size:19,a:seg(u,9.6,10.4)});
  fvNote('図は説明用のイメージ');
},'tense');
cap(.5,6.4,'5G の SBI は、HTTP の数字だけでは足りない。');
cap(6.8,12.6,'同じ 404 でも、cause が違えば意味が違う。返した NF も見る。');
ev(1.4,'blip');ev(2.2,'blip');ev(4.6,'big');ev(7,'blip');ev(9.8,'no');

// 12. 落とし穴：統合ノード ------------------------------------------------
scene(12,'落とし穴：統合ノードは、二つのログに出る',TAG,(u,d,t)=>{
  K.bg('room',t,{dim:.3});
  txt('4G と 5G をつなぐ、統合ノード',640,56,28,INK,{w:900,a:seg(u,0,.7)});
  K.node(640,330,260,90,'統合ノード',{icon:'router',col:fvC,sub:'SMF＋PGW-C',a:seg(u,.6,1.4)});
  const lg=[[170,'4G の側','S5／Gx',['S5','Gx'],TEAL],[1110,'5G の側','N11／N7',['N11','N7'],GOLD]];
  lg.forEach((g,i)=>{
    const a=seg(u,1.4+i*1.4,2.2+i*1.4),x1=i?1010:270,x0=i?770:510;
    K.link(i?[[x0,330],[x1,330]]:[[x0,330],[x1,330]],g[4],{k:seg(u,1.8+i*1.4,2.8+i*1.4),arrow:1,a});
    K.flowDots([[x0,330],[x1,330]],t,g[4],{a:seg(u,3+i*1.4,3.6+i*1.4),n:3,rev:!i});
    pill(g[3][0],(x0+x1)/2,290,g[4],{size:20,a:seg(u,2.4+i*1.4,3+i*1.4)});
    pill(g[3][1],(x0+x1)/2,372,g[4],{size:20,a:seg(u,2.6+i*1.4,3.2+i*1.4)});
    K.doc(g[0],330,{s:1.3,lines:5,col:g[4],label:g[2]+' のログ',a});
    txt(g[1],g[0],190,22,g[4],{w:900,a})});
  pill('二つのログを、両方見る',640,520,GOLD,{size:24,a:seg(u,7,7.8)});
  txt('片方だけ見ると、見落とす',640,580,20,INK,{w:700,a:seg(u,8.2,9)});
  fvNote('図は説明用のイメージ');
},'cool');
cap(.5,6.4,'統合ノードは、二つのログに出る。4G の側と、5G の側。');
cap(6.8,11.6,'S5 と Gx、N11 と N7。両方を見る。');
ev(1,'blip');ev(2.8,'tick');ev(4.2,'tick');ev(7.2,'ok');

// 13. まとめ ------------------------------------------------------------
scene(9,'',TAG,(u,d,t)=>{
  K.bg('grid',t);
  K.recap(u,['最後の成功と、最初の失敗を探す','応答がないのと、拒否されたのは別','範囲を割り、通しのトレースをつなぐ','原因値は、どのプロトコルか、起点まで'],{col:fvC});
},'bright');
cap(.5,8.5,'最後の成功と最初の失敗を探す。応答なしと拒否は別。原因値は起点まで。');

// 14. しめ --------------------------------------------------------------
scene(14,'',TAG,(u,d,t)=>endcard(u,t,'止まった手順から、見る所を決める','障害の見方'),'bright');
cap(.5,7.5,'端末や電波を疑う前に、止まった手順を探そう。');
cap(8,13.5,'見る装置は、そこから自然に決まる。');ev(.6,'ding');
