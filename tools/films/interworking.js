const TAGI=['MOVING BETWEEN 4G AND 5G',BLUE];
function iMini(cx,gy,sc,o={}){x.save();x.translate(cx,gy);x.scale(sc,sc);car(0,0,Object.assign({lights:1},o));x.restore()}
function iNb(cx,cy,w,h,label,col,a=1,o={}){rr(cx-w/2,cy-h/2,w,h,12,{fill:'rgba(8,16,30,.95)',stroke:col,lw:o.lw||2.5,a,glow:o.glow?col:null});txt(label,cx,cy-(o.sub?11:0),o.size||19,INK,{w:900,a});if(o.sub)txt(o.sub,cx,cy+15,o.ss||14,o.sc||col,{w:700,a})}
const IA=200,IB=1080;

// 1 題
scene(6,'',TAGI,(u,d,t)=>{bgRoad(t);const a=seg(u,.6,1.6),cx=330+u*60;
  tower(IA,540,210,'5G の基地局',{col:GREEN,a});tower(IB,540,210,'4G の基地局',{col:GOLD,a});iMini(cx,540,.55);
  waves([cx+7,454],[IA,330],t,GREEN,.5*a,2);waves([cx+7,454],[IB,330],t,GOLD,.5*a,2);
  title('4Gと5Gを行き来する','つながったまま、世代をまたぐ',a,{y:170,size:78})},'cool');
cap(1,5.6,'5Gの圏外に出ても、通話や通信を切りたくない。IPアドレスも、変えたくない。');ev(.6,'ding');

// 2 なぜ要るか＋出口をひとつに
scene(13,'世代をまたいでも、出口は動かさない',TAGI,(u,d,t)=>{bgPlant(t);
  const a=seg(u,.4,1);
  rr(80,120,1120,170,85,{fill:'rgba(127,168,245,.07)',stroke:BLUE,lw:2.5,dash:[10,8],a});txt('4G（LTE）の範囲',200,152,18,BLUE,{w:900,a});
  rr(400,140,440,130,65,{fill:'rgba(143,211,166,.12)',stroke:GREEN,lw:2.5,a});txt('5G（NR）の範囲',620,162,18,GREEN,{w:900,a});
  const k=ease(seg(u,1,5)),cx=140+k*1000;iMini(cx,262,.36);
  pill('IP アドレスは、同じまま',cx,318,GOLD,{a:seg(u,1.4,2),size:15});
  const A=1-seg(u,8.2,8.8),B=seg(u,8.6,9.4);
  if(A>0){pill('出口が世代ごとに別だと',640,372,RED,{a:seg(u,5.4,6)*A,size:18});
    iNb(380,460,300,70,'5G 側の出口',GREEN,seg(u,5.6,6.2)*A);iNb(900,460,300,70,'4G 側の出口',GOLD,seg(u,5.6,6.2)*A);
    arrow(540,460,740,460,RED,{a:seg(u,6.6,7.2)*A,lw:4});txt('IP アドレスが変わり、通信が切れる',640,520,19,RED,{w:900,a:seg(u,7,7.6)*A})}
  if(B>0){pill('4G と 5G で、同じ装置を出口にする',640,372,GREEN,{a:B,size:18});
    iNb(640,460,460,80,'UPF＋PGW-U（共通の出口）',GREEN,B,{sub:'外部網への出口と、端末の IP を保持',sc:GREEN,glow:1,size:22});
    arrow(260,460,404,460,GREEN,{a:B,lw:4});arrow(1020,460,876,460,GREEN,{a:B,lw:4});txt('5G から',200,460,18,GREEN,{w:900,a:B});txt('4G から',1080,460,18,GOLD,{w:900,a:B});
    txt('世代が変わっても、出口が動かない',640,560,20,INK,{w:900,a:seg(u,10.2,10.8)})}},'road');
cap(.5,5.6,'5Gの網でも、全国が5Gの圏内とは限らない。圏外では4Gに移り、戻れるなら5Gに戻る。その間、IPアドレスは変えたくない。');cap(5.9,12.5,'世代ごとに出口が変わると、IPアドレスが変わって通信が切れる。そこで、同じ装置を出口に使う。');ev(1,'whoosh');ev(7,'no');ev(8.8,'ok');

// 3 統合ノード
scene(13,'4G と 5G の両方を兼ねる装置',TAGI,(u,d,t)=>{bgPlant(t);
  const R=[['P-GW の制御','SMF','セッションの係',GOLD,['一つのセッションを両世代で扱い、','QoS フローと EPS ベアラの対応づけを持つ']],['P-GW のユーザープレーン','UPF','出口の装置',GREEN,['外部網への出口と、端末の IP を保持。','世代が変わっても、出口が動かない']],['HSS','UDM','契約の台帳',BLUE,['同じ契約を、両世代から引ける。','サービング側の装置の情報を共有する']],['PCRF','PCF','ポリシーの係',TEAL,['ポリシーを世代で変えない。','規格の図にはあるが、配備は事業者による']]];
  R.forEach((r,i)=>{const a=out(seg(u,.5+i*2.4,1.2+i*2.4)),y=120+i*125;
    rr(60,y,440,100,14,{fill:'rgba(8,16,30,.95)',stroke:r[3],lw:3,a,glow:r[3],blur:12});line(280,y+6,280,y+94,r[3],2,{a:a*.6,dash:[4,6]});
    txt('4G',170,y+22,13,GOLD,{w:900,a});txt('5G',390,y+22,13,GREEN,{w:900,a});
    if(i===1){txt('P-GW の',170,y+50,16,INK,{w:900,a});txt('ユーザープレーン',170,y+74,16,INK,{w:900,a})}else txt(r[0],170,y+58,20,INK,{w:900,a});txt(r[1],390,y+50,26,INK,{w:900,a});txt(r[2],390,y+80,14,r[3],{w:700,a});
    txt('＋',280,y+50,30,r[3],{w:900,a});
    txt(r[4][0],540,y+36,19,INK,{al:'left',w:700,a});txt(r[4][1],540,y+68,19,INK,{al:'left',w:700,a})});},'deep');
cap(.5,7,'そのために、4Gの装置と5Gの装置を兼ねるノードを置く。セッションの制御、出口、契約の台帳、ポリシーの係。');cap(7.3,12.5,'どれも、一つのセッションと一つの契約を、両方の世代から扱えるようにするためだ。');for(let i=0;i<4;i++)ev(.5+i*2.4,'tick');

// 4 構成図
scene(14,'二つのコアの間にあるもの',TAGI,(u,d,t)=>{bgPlant(t);
  const P={mme:[260,130],amf:[1020,130],smf:[640,270],upf:[640,430],sgw:[290,430],enb:[110,590],gnb:[1170,590],dn:[640,610]};
  const c=(k,l)=>iNb(P[k][0],P[k][1],l.w,l.h,l.t,l.col,l.a,l.o);
  // lines
  line(360,130,920,130,GOLD,4,{glow:GOLD,a:seg(u,1.4,2.2)});
  line(1020,170,760,250,DIM,2);txt('N11',930,226,14,DIM,{w:900});
  line(640,310,640,390,DIM,2);txt('N4',664,350,14,DIM,{w:900});
  line(510,285,290,390,DIM,2);txt('S5-C',380,320,14,DIM,{w:900});
  const g=seg(u,5,6),dg=[[1170,560],[1060,500],[770,440]],dl=[[110,560],[200,490],[290,470],[510,440]];
  line(1170,560,770,450,g>0?GREEN:DIM,3);txt('N3',1010,478,14,GREEN,{w:900});
  line(110,560,230,470,u>9?GREEN:DIM,3);line(350,430,510,430,u>9?GREEN:DIM,3);txt('S5-U',430,408,14,u>9?GREEN:DIM,{w:900});
  line(640,470,640,580,GREEN,3);txt('N6／SGi',700,530,14,GREEN,{w:900});
  iNb(260,130,200,64,'MME',GOLD,1,{sub:'4G の登録の係',sc:DIM,size:20,ss:13});iNb(1020,130,200,64,'AMF',GREEN,1,{sub:'5G の登録の係',sc:DIM,size:20,ss:13});
  iNb(640,270,290,70,'SMF＋PGW-C',GOLD,1,{glow:1,size:20});iNb(640,430,290,70,'UPF＋PGW-U',GREEN,1,{glow:1,size:20});
  iNb(290,430,120,56,'S-GW',GOLD,1,{size:18});iNb(110,590,130,48,'4G 基地局',GOLD,1,{size:15});iNb(1170,590,130,48,'5G 基地局',GREEN,1,{size:15});iNb(640,620,220,46,'外部網',BLUE,1,{size:17});
  txt('N26',640,104,22,GOLD,{w:900,a:seg(u,1.4,2.2)});
  if(u>2.4&&u<4.4){packet([[360,130],[920,130]],seg(u,2.4,4.4),'',GOLD)}
  if(u>4.6&&u<9){for(let i=0;i<3;i++){const p=((t*.4)+i/3)%1,q=along([[1170,560],[770,450],[640,470],[640,580]],p);circ(q[0],q[1],6,GREEN,{glow:GREEN})}}
  if(u>9&&u<13){for(let i=0;i<3;i++){const p=((t*.4)+i/3)%1,q=along([[110,560],[230,470],[290,450],[510,430],[640,470],[640,580]],p);circ(q[0],q[1],6,GREEN,{glow:GREEN})}}
  pill('N26：制御の受け渡しだけ',640,190,GOLD,{a:seg(u,3,3.6),size:17});
  pill('ユーザーデータは、統合ノードを通ったまま',830,660,GREEN,{a:seg(u,6.6,7.2),size:16})},'cool');
cap(.5,5,'二つのコアをつなぐ線は、AMFとMMEの間のN26。これは制御の受け渡しの線だ。');cap(5.3,13.5,'ユーザーデータは、5Gからも4Gからも、同じUPF＋PGW-Uを通って外へ出る。N26はデータの線ではない。');ev(2.4,'whoosh');ev(4.6,'tick');ev(9,'tick');

// 5 N26 あり・なし
scene(12,'N26 があるか、ないか',TAGI,(u,d,t)=>{bgPlant(t);
  const H=[['N26 あり','単一登録',GREEN],['N26 なし','',GOLD]];
  const RW=[['コンテキストの移し方',['網どうしが N26 で受け渡す。','端末の登録は一つ'],['受け渡さない。端末が移動先に、','自分で新しく登録する']],['接続中の移動',['網主導のハンドオーバー','（無瞬断を狙う）'],['ハンドオーバーは使わず、リダイレクトや','セル再選択のあと、端末がつなぎ直す']],['アイドル中の移動',['移動先が、N26 で元の網から取得する'],['移動先で Attach／Registration。要求種別で','同じ SMF＋PGW-C に結びつけ、IP を保つ']]];
  H.forEach((h,j)=>{const a=seg(u,.4,1);txt(h[0],j?960:430,125,26,h[2],{w:900,a})});
  RW.forEach((r,i)=>{const a=out(seg(u,1+i*2.2,1.7+i*2.2)),y=160+i*130;txt(r[0],36,y+55,14,DIM,{al:'left',w:900,a});
    [r[1],r[2]].forEach((c,j)=>{const px=j?650:210,w=j?570:420;card(px,y,w,110,H[j][2],a,0);c.forEach((s,k)=>txt(s,px+24,y+(c.length===1?55:36+k*38),17,INK,{al:'left',w:700,a}))})});
  pill('N26 がなくても、世代はまたげる。ただし接続中の断は、長くなりやすい',640,590,GOLD,{a:seg(u,8,8.6),size:18});
  pill('配備の有無は、網が端末に伝える（Registration Accept などの中で）',640,640,TEAL,{a:seg(u,9.8,10.4),size:16})},'road');
cap(.5,6.4,'N26があれば、網どうしがコンテキストを受け渡す。接続中は、網主導のハンドオーバーで移る。');cap(6.7,11.5,'なければ、端末が移動先で自分から登録し直す。動くが、接続中の断は長くなりやすい。');for(let i=0;i<3;i++)ev(1+i*2.2,'tick');ev(8,'ok');

// 6 名前の付け替え
scene(13,'同じものを、別の名前に付け替える',TAGI,(u,d,t)=>{bgPlant(t);
  const R=[['SUPI','回線の名前','IMSI','','IMSI 形式なら、同じ値のまま'],['5G-GUTI','一時的な名前','GUTI','','マップド GUTI を作る（5G-TMSI は M-TMSI に写す）'],['PDU セッション','','PDN 接続','','一つが一つになる'],['QoS フロー','','EPS ベアラ','','EBI を割り当てたフローが対応づく'],['5QI','品質の種類','QCI','','1〜9 は同じ番号。優先度は 5G では 10 倍の値'],['Session-AMBR','帯域の上限','APN-AMBR','','セッション単位と、同じ接続先の全体の上限']];
  txt('5G',185,130,22,GREEN,{w:900,a:seg(u,.3,.8)});txt('4G',465,130,22,GOLD,{w:900,a:seg(u,.3,.8)});
  R.forEach((r,i)=>{const a=out(seg(u,.6+i*1.4,1.2+i*1.4)),y=170+i*72,sw=ease(seg(u,.9+i*1.4,1.8+i*1.4));
    rr(70,y,230,56,10,{fill:'rgba(8,16,30,.95)',stroke:GREEN,lw:2.5,a});rr(350,y,230,56,10,{fill:'rgba(8,16,30,.95)',stroke:GOLD,lw:2.5,a});
    txt(r[0],185,y+(r[1]?20:28),r[0].length>8?17:20,INK,{w:900,a});if(r[1])txt(r[1],185,y+42,13,GREEN,{w:700,a});
    txt(r[2],465,y+28,r[2].length>8?17:20,INK,{w:900,a});
    arrow(304,y+28,346,y+28,DIM,{a,lw:3});arrow(346,y+28,304,y+28,DIM,{a,lw:3});
    txt(r[4],610,y+28,16,INK,{al:'left',w:700,a})});
  pill('変換は、AMF と SMF＋PGW-C が引き受ける',640,630,GOLD,{a:seg(u,9.8,10.4),size:19})},'deep');
cap(.5,7.6,'世代が変わると、同じものに別の名前が付く。回線の名前、一時的な名前、セッションと接続、品質の通り道。');cap(7.9,12.5,'この付け替えを引き受けるのは、AMFと、SMF＋PGW-C。端末は、名前の違いを気にしなくてよい。');for(let i=0;i<6;i++)ev(.6+i*1.4,'tick');ev(9.8,'ok');

// 7 5GS→EPS 接続中
scene(14,'5G から 4G へ：接続中の移動（N26 あり）',TAGI,(u,d,t)=>{bgPlant(t);
  const ph=u<5?0:(u<8.4?1:2),k=ease(seg(u,5,8.4)),cx=240+k*800;
  [['準備',GOLD],['実行',TEAL],['付け替え',GREEN]].forEach((p,i)=>{const on=ph===i;pill(p[0],100+i*130,50,p[1],{size:16,a:on?1:.35,glow:on?p[1]:null})});
  line(330,125,950,125,GOLD,3,{dash:[6,6],a:.6});txt('N26',640,100,16,GOLD,{w:900});
  iNb(230,125,200,60,'AMF',GREEN,1,{size:20});iNb(1050,125,200,60,'MME',GOLD,1,{size:20});
  iNb(640,250,300,64,'SMF＋PGW-C',GOLD,1,{size:19});iNb(640,380,300,64,'UPF＋PGW-U',GREEN,1,{size:19,glow:1});line(640,282,640,348,DIM,2);
  txt('出口は動かない',640,435,16,GREEN,{w:900,a:seg(u,1,1.6)});
  const sg=seg(u,2.4,3.2);iNb(940,380,150,56,'S-GW',GOLD,sg,{size:18});
  tower(120,600,170,'5G 基地局',{col:GREEN});tower(1160,600,170,'4G 基地局',{col:GOLD});iMini(cx,600,.42);
  const d5=ph<2?GREEN:DIM,d4=ph===2?GREEN:DIM;
  line(160,440,490,390,d5,3);txt('N3',320,398,14,d5,{w:900});line(790,380,865,380,d4,ph===2?3:2,{dash:ph===2?null:[4,6]});txt('S5-U',830,356,14,d4,{w:900});if(sg>0)line(960,404,1150,440,d4,2,{a:sg});
  if(u>.6&&u<4.6)pill('Forward Relocation Request',640,60+8,GOLD,{a:seg(u,.6,1.2),size:16});
  if(u>.8&&u<2.6)packet([[330,125],[950,125]],seg(u,.8,2.6),'',GOLD);
  if(u>3.4&&u<4.8)txt('資源を先に確保。経路はまだ切りかえない',640,520,19,INK,{w:700,a:seg(u,3.4,4)});
  if(u>9&&u<9.8)pill('Modify Bearer と N4 の変更',640,70,GREEN,{a:seg(u,9,9.4),size:16});
  if(ph===2){for(let i=0;i<3;i++){const p=((t*.45)+i/3)%1,q=along([[790,380],[865,380]],p);circ(q[0],q[1],5,GREEN,{glow:GREEN})}txt('下りの宛先だけが、基地局から S-GW へ',640,530,19,GREEN,{w:900,a:seg(u,8.8,9.4)})}
  if(u>11.2)pill('失敗しても、元の 5G 側に戻れる',640,640,TEAL,{a:seg(u,11.2,11.8),size:18})},'tense');
cap(.5,5,'準備の段階で、網は移る先の資源を先に確保する。S-GWを新しく作る。ただし経路は、まだ切りかえない。');cap(5.3,8.6,'次に、端末が4Gの基地局へ移る。');cap(8.9,13.5,'到着してから、下りの宛先だけを付けかえる。出口の装置は動かない。');ev(.8,'whoosh');ev(5.2,'whoosh');ev(9,'ok');

// 8 EPS→5GS 戻り
scene(12,'4G から 5G へ：戻りの移動',TAGI,(u,d,t)=>{bgPlant(t);
  const R=[['アイドル中',GREEN,[['NR から Registration Request','（マップド 5G-GUTI つき）'],['GUAMI から','元の MME を探す'],['N26 で Context Request','コンテキストを受け取る'],['SMF＋PGW-C が','PDN 接続を引き継ぐ']]],['接続中',GOLD,[['MME が','Handover Required を受ける'],['Forward Relocation Request','を N26 で AMF へ'],['AMF が SMF＋PGW-C と','目標 gNB の準備をする'],['4G から 5G へ','移る']]]];
  R.forEach((r,i)=>{const y=190+i*200,a=out(seg(u,.4+i*4,1+i*4));txt(r[0],60,y-60,24,r[1],{al:'left',w:900,a});
    r[2].forEach((b,j)=>{const c=seg(u,.8+i*4+j*.8,1.4+i*4+j*.8),px=60+j*295;rr(px,y-40,265,90,12,{fill:'rgba(8,16,30,.95)',stroke:r[1],lw:2.5,a:c});txt(b[0],px+132,y-8,15,INK,{w:900,a:c});txt(b[1],px+132,y+22,15,INK,{w:700,a:c});if(j<3)arrow(px+268,y+5,px+292,y+5,DIM,{a:c,lw:3})})});
  pill('準備・実行・付け替えの形は、行きと同じ',640,570,TEAL,{a:seg(u,8.6,9.2),size:19});
  pill('許可されないスライスにつながる PDN 接続は、引き継がれない',640,624,RED,{a:seg(u,10,10.6),size:17})},'cool');
cap(.5,4.4,'戻りは、アイドル中なら、NRから登録し直す。AMFが元のMMEを探し、N26でコンテキストを受け取る。');cap(4.7,10.8,'接続中なら、MMEがN26でAMFに準備を頼む。方向は逆だが、形は同じ。5G側の機能は、移ったあとで足される。');ev(.8,'tick');ev(4.8,'tick');ev(8.6,'ok');ev(10,'no');

// 9 よくある取り違え
scene(12,'よくある取り違え',TAGI,(u,d,t)=>{bgPlant(t);
  const C=[['N26 は、データの線ではない',['制御（コンテキスト）の受け渡しだけ。','データは、統合ノードを通ったまま'],BLUE],['N26 なし ＝ つながらない、ではない',['端末が自分で登録し直す形で動く。','ただし断が長くなりやすい'],GOLD],['EBI のない QoS フローは、持ち越せない',['5G で作った専用のフローが、','4G に移ると消える理由の一つ'],RED],['EN-DC（NSA）は、N26 を使わない',['コアは 4G のまま。','世代間の移動ではない'],TEAL]];
  C.forEach((c,i)=>{const a=out(seg(u,.6+i*2,1.3+i*2)),px=70+(i%2)*580,py=140+Math.floor(i/2)*190;card(px,py,540,160,c[2],a);txt(c[0],px+30,py+44,23,c[2],{al:'left',w:900,a});txt(c[1][0],px+30,py+96,18,INK,{al:'left',w:700,a});txt(c[1][1],px+30,py+126,18,INK,{al:'left',w:700,a})});
  pill('統合ノードは、両方のコアにいる。切り分けには、二つの視点が要る',640,570,GOLD,{a:seg(u,9,9.6),size:18})},'road');
cap(.5,6.6,'N26はデータの線ではない。なくても世代はまたげるが、断は長くなる。EBIのない専用のフローは、4Gに持ち越せない。');cap(6.9,11.5,'NSAのEN-DCは、N26を使わない。統合ノードは両方のコアにいるので、切り分けには二つの視点が要る。');for(let i=0;i<4;i++)ev(.6+i*2,'tick');ev(9,'ok');

scene(14,'',TAGI,(u,d,t)=>{endcard(u,t,'出口は動かさず、名前だけを付けかえる。','4Gと5Gを行き来する：つながったまま、世代をまたぐ')},'bright');
cap(.8,6.5,'N26は、S10の世代またぎ版。そう考えると、読みやすい。');ev(2,'big');
