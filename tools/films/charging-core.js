const TAGC2=['CHARGING CORE',GOLD];
function ccBox(px,py,w,h,label,col,a=1,o={}){rr(px,py,w,h,12,{fill:'rgba(8,16,30,.95)',stroke:col,lw:o.lw||3,a,glow:o.glow?col:null,dash:o.dash});if(label)txt(label,px+w/2,py+h/2-(o.sub?11:0),o.size||19,o.tc||INK,{w:900,a});if(o.sub)txt(o.sub,px+w/2,py+h/2+16,o.ss||14,o.sc||DIM,{w:700,a})}
function ccNote(a=1){txt('数や形は説明用のイメージ',1244,700,14,DIM,{al:'right',w:700,a})}
function ccHatch(px,py,w,h,col,a=1){x.save();x.globalAlpha*=a;x.beginPath();x.rect(px,py,w,h);x.clip();x.strokeStyle=col;x.lineWidth=2;for(let i=-h;i<w;i+=10){x.beginPath();x.moveTo(px+i,py+h);x.lineTo(px+i+h,py);x.stroke()}x.restore();rr(px,py,w,h,3,{stroke:col,lw:2,a})}
function ccClock(px,py,r,ang,col,a=1){circ(px,py,r,col,{stroke:1,lw:3,a});line(px,py,px+Math.sin(ang)*r*.75,py-Math.cos(ang)*r*.75,col,3,{a});line(px,py,px+Math.sin(ang*12)*r*.5,py-Math.cos(ang*12)*r*.5,col,2,{a});circ(px,py,3,col,{a})}

scene(6,'',TAGC2,(u,d,t)=>{bgPlant(t);const a=seg(u,.5,1.5);
  coins(380,470,4,GOLD,a);coins(500,470,3,TEAL,a);
  for(let i=0;i<7;i++){const b=seg(u,1.2+i*.25,1.8+i*.25);rr(640+i*52,452,40,30,5,{fill:'rgba(217,184,74,.3)',stroke:GOLD,lw:2,a:b})}
  title('課金の骨格','記録を作る場所と、先に枠を取るしくみ',a,{y:190,size:84})},'deep');
cap(1,5.6,'使った量の記録は、どこで生まれ、どこで失われるのか。先に枠を取るか、あとで集めるか。その設計の話だ。');ev(.6,'ding');

scene(12,'方式は、商品の約束で決まる',TAGC2,(u,d,t)=>{bgPlant(t);
  const a=out(seg(u,.3,1)),b=out(seg(u,.8,1.5));line(640,110,640,580,DIM,1.5,{a:.4,dash:[4,8]});
  txt('オフライン課金',350,126,28,GOLD,{w:900,a});txt('使った事実を記録にして、あとで集める',350,164,17,INK,{w:700,a});
  txt('オンライン課金',930,126,28,TEAL,{w:900,a:b});txt('使う前に、枠を予約する',930,164,17,INK,{w:700,a:b});
  const LIM=.6,G=[[100,480,GOLD],[680,480,TEAL]];
  G.forEach((g,i)=>{const px=g[0],on=i===1,fill=seg(u,2,6.2),lv=on?Math.min(fill,LIM+.0):fill*1.0;const aa=on?b:a;
    rr(px,226,g[1],36,8,{fill:'#253044',a:aa});
    const w1=g[1]*Math.min(lv,LIM);rr(px,226,Math.max(0,w1),36,8,{fill:g[2],a:aa*.9});
    if(!on&&lv>LIM)rr(px+g[1]*LIM,226,g[1]*(lv-LIM),36,6,{fill:RED,a:aa,glow:RED});
    line(px+g[1]*LIM,212,px+g[1]*LIM,276,RED,3,{a:aa});txt('上限',px+g[1]*LIM,202,15,RED,{w:900,a:aa});
    rr(px,226,g[1],36,8,{stroke:DIM,lw:2,a:aa})});
  // オフライン：記録がたまる
  const n=Math.floor(seg(u,2.4,6.4)*8);for(let i=0;i<8;i++)rr(100+i*60,300,48,32,6,{fill:'rgba(217,184,74,.3)',stroke:GOLD,lw:2,a:a*(i<n?1:0)});
  txt('記録（CDR）が、あとから集まる',340,356,16,DIM,{w:700,a:seg(u,3,3.6)});
  txt('超過は、あとで分かる',340,392,20,RED,{w:900,a:seg(u,6.4,7)});
  // オンライン：4 つの流れ
  const S=['割り当て','消費','追加の要求','終了の報告'];S.forEach((s,i)=>{const c=seg(u,2.4+i*.9,3+i*.9);pill(s,760+(i%2)*270-30+((i%2)?0:0),(i<2?312:352)+0,TEAL,{a:c,size:16})});
  txt('枠が尽きたら、動作を切りかえる',930,392,20,TEAL,{w:900,a:seg(u,6.4,7)});
  const c1=out(seg(u,7.6,8.4));card(60,440,540,90,GOLD,c1,0);txt('後払いで、明細だけ出せばよい → オフラインで足りる',330,485,19,INK,{w:900,a:c1});
  const c2=out(seg(u,8.6,9.4));card(680,440,540,110,TEAL,c2,0);txt('「使いすぎを止める」「残高がなければ通さない」',950,475,18,INK,{w:900,a:c2});txt('と約束するなら → オンラインが要る',950,512,19,TEAL,{w:900,a:c2});
  pill('一つの通信に、両方を重ねる構成もある',640,610,GREEN,{a:seg(u,10.4,11),size:19})},'warm');
cap(.5,6.2,'オフラインは、記録をあとで集める。超過はあとで分かる。オンラインは、使う前に枠を予約し、尽きたら動作を切りかえる。');
cap(6.5,11.5,'どちらを使うかは、商品の約束で決まる。止めると約束するなら、オンラインが要る。');ev(2.4,'tick');ev(6.4,'no');ev(7.6,'tick');ev(8.6,'tick');ev(10.4,'ok');

scene(12,'方式の選択は、網だけの判断ではない',TAGC2,(u,d,t)=>{bgPlant(t);
  const P=[['商品を企画する側',['「止められる商品」を','売りたい'],GOLD],['請求の側',['「記録が一本で追える構成」を','望む'],BLUE],['網の側',['課金の装置への問い合わせが増えるほど、','障害の影響が広がる、と心配する'],TEAL]];
  P.forEach((p,i)=>{const a=out(seg(u,.3+i*.7,.9+i*.7)),px=40+i*410;card(px,110,390,130,p[2],a,0);txt(p[0],px+195,146,24,p[2],{w:900,a});txt(p[1][0],px+195,188,i===2?15:17,INK,{w:700,a});txt(p[1][1],px+195,212,i===2?15:17,INK,{w:700,a});path([[px+195,242],[px+195,282],[640,282],[640,306]],seg(u,2.6+i*.4,3.4+i*.4),p[2],3,{a:.8})});
  const c=out(seg(u,3.8,4.6));ccBox(400,308,480,60,'商品の定義',GOLD,c,{size:24,glow:1});txt('三者の前提を、この時点でそろえる',640,396,18,GOLD,{w:900,a:seg(u,4.6,5.2)});
  const tw=seg(u,6.4,7);ccBox(460,470,360,72,'枠の大きさ・既定動作',GOLD,tw,{size:21,glow:1});
  ccBox(40,470,340,72,'網の担当',TEAL,tw,{size:20,sub:'信号を減らす方向',sc:TEAL,ss:17});ccBox(900,470,340,72,'請求の担当',BLUE,tw,{size:20,sub:'取りこぼしを減らす方向',sc:BLUE,ss:17});
  arrow(456,506,386,506,TEAL,{a:tw,lw:4,h:12});arrow(824,506,894,506,BLUE,{a:tw,lw:4,h:12});
  txt('別々に決めると、前提が食い違う',640,436,17,RED,{w:900,a:seg(u,7.4,8)});
  pill('商品の企画の段階で、両方を同じ場で決める',640,610,GREEN,{a:seg(u,9.2,9.8),size:21})},'cool');
cap(.5,5.6,'企画は止められる商品を、請求は一本で追える記録を望む。網は、問い合わせの増える心配をする。');
cap(5.9,11.5,'枠の大きさと既定動作を別々に決めると、前提が食い違う。商品の企画の段階で、同じ場で決める。');for(let i=0;i<3;i++)ev(.4+i*.7,'tick');ev(7.4,'no');ev(9.2,'ok');

scene(12,'5G は、窓口と記録の系を一つにまとめた',TAGC2,(u,d,t)=>{bgPlant(t);
  const h1=out(seg(u,.3,1));txt('4G まで',90,128,24,DIM,{al:'left',w:900,a:h1});
  ccBox(60,170,200,90,'出口の装置',BLUE,h1,{size:20});
  ccBox(420,150,320,60,'オフラインの系',GOLD,h1,{size:19,sub:'装置も記録も別',ss:14});ccBox(420,226,320,60,'オンラインの系',TEAL,h1,{size:19,sub:'装置も記録も別',ss:14});
  arrow(264,200,416,180,GOLD,{a:h1,lw:3,h:10});arrow(264,232,416,256,TEAL,{a:h1,lw:3,h:10});
  const w1=seg(u,1.6,3.2);if(w1>0&&w1<1){packet([[264,200],[416,180]],w1,'使用量',GOLD,{size:14});packet([[264,232],[416,256]],w1,'使用量',TEAL,{size:14})}
  txt('同じ使用量を、二つの系で、別々に数える',930,215,18,RED,{w:900,a:seg(u,3.2,3.8)});
  line(60,330,1220,330,DIM,1.5,{a:seg(u,4,4.6)*.4,dash:[4,8]});
  const h2=out(seg(u,4.2,5));txt('5G',90,368,24,GREEN,{al:'left',w:900,a:h2});
  ccBox(60,410,200,90,'出口の装置',BLUE,h2,{size:20});ccBox(420,410,320,90,'課金の機能（CHF）',GREEN,h2,{size:22,sub:'オフラインも、オンラインも',ss:15,glow:1});
  arrow(264,455,416,455,GREEN,{a:h2,lw:4,h:12});if(u>5.4&&u<7.4)packet([[264,455],[416,455]],seg(u,5.4,7.4),'使用量',GREEN,{size:14});
  txt('課金の窓口が、一つ',930,430,22,GREEN,{w:900,a:seg(u,7,7.6)});txt('突き合わせの対象が減る（第09章）',930,470,18,INK,{w:900,a:seg(u,8,8.6)});
  pill('設計の問いは、変わる：枠を取る使い方と、記録だけを残す使い方を、商品ごとにどう割り振るか',640,590,GOLD,{a:seg(u,9.4,10),size:17})},'warm');
cap(.5,5.8,'4Gまでは、オフラインとオンラインで、装置も記録も別だった。同じ使用量を、二つの系で数えていた。');
cap(6.1,11.5,'5Gは、一つの課金の機能が両方を受け持つ。突き合わせの対象が減り、問いは、商品ごとの割り振りに変わる。');ev(1.6,'whoosh');ev(3.4,'no');ev(5.4,'whoosh');ev(7,'ok');

scene(13,'記録を作る場所は、一か所ではない',TAGC2,(u,d,t)=>{bgPlant(t);
  const a0=out(seg(u,.3,1));ccBox(40,270,170,100,'同じ利用者の通信',BLUE,a0,{size:17});
  const S=[['出口の装置','4G：P-GW ／ 5G：SMF と UPF',GOLD],['在圏側の装置','',TEAL],['音声：IMS の各装置','',GREEN],['SMS：メッセージの装置','',BLUE]];
  S.forEach((s,i)=>{const a=out(seg(u,1+i*.8,1.6+i*.8)),py=100+i*110;ccBox(320,py,320,84,s[0],s[2],a,{size:s[0].length>9?19:21,sub:s[1]||null,ss:14});path([[214,320],[270,320],[270,py+42],[316,py+42]],seg(u,.9+i*.8,1.5+i*.8),s[2],2.5,{a:.7});
    for(let k=0;k<2;k++){const q=seg(u,4.4+i*.5+k*.5,6.2+i*.5+k*.5);if(q>0&&q<1){const p=along([[644,py+42],[760,py+42]],q);rr(p[0]-12,p[1]-8,24,16,4,{fill:s[2],a:.9,glow:s[2],blur:10})}}});
  const K=out(seg(u,6.6,7.4));card(780,110,440,150,GOLD,K,0);txt('レーティンググループ',1000,146,24,GOLD,{w:900,a:K});txt('通信を、課金の区分に分ける',1000,186,18,INK,{w:700,a:K});
  card(780,290,440,150,TEAL,seg(u,7.8,8.6),0);txt('課金の識別子',1000,326,24,TEAL,{w:900,a:seg(u,7.8,8.6)});txt('記録どうしを、結びつける',1000,366,18,INK,{w:700,a:seg(u,7.8,8.6)});
  txt('あとで束ねる、2 つの鍵',1000,84,18,DIM,{w:900,a:K});
  pill('区分が粗い → 明細で、用途を説明できない',640,530,RED,{a:seg(u,9.6,10.2),size:19});pill('細かすぎる → 記録が増え、料金表の管理も重い',640,584,RED,{a:seg(u,10.8,11.4),size:19});ccNote(1)},'road');
cap(.5,6,'データは出口の装置が、音声はIMSの各装置が、SMSはメッセージの装置が記録を作る。出どころが分かれる。');
cap(6.3,12.5,'あとで束ねる鍵は2つ。課金の区分と、記録を結ぶ識別子。区分は、粗くても細かすぎても困る。');for(let i=0;i<4;i++)ev(1+i*.8,'tick');ev(6.6,'ok');ev(9.6,'no');ev(10.8,'no');

scene(12,'枠の大きさは、天秤だ',TAGC2,(u,d,t)=>{bgPlant(t);
  const X0=160,Wd=960,a=out(seg(u,.3,1));
  const rows=[[150,'小さい枠',['残高に忠実。だが、要求の信号が増えて、','課金の装置を忙しくする'],8,GOLD],[360,'大きい枠',['信号は減る。だが、使い残しが出る',''],2,TEAL]];
  rows.forEach((r,i)=>{const y=r[0],N=r[3],sw=Wd/N,aa=out(seg(u,.4+i*2.6,1.2+i*2.6)),p=seg(u,1.4+i*2.6,5+i*2.6),cut=i?1.35:7.55,usedN=Math.min(N,cut*p/ (1)),used=Math.min(cut,p*N*1.0);
    txt(r[1],X0,y-60,26,r[4],{al:'left',w:900,a:aa});txt(r[2][0],X0+170,y-66,17,INK,{al:'left',w:700,a:aa});if(r[2][1])txt(r[2][1],X0+170,y-42,17,INK,{al:'left',w:700,a:aa});
    for(let k=0;k<N;k++){const sx=X0+k*sw,done=seg(u,1.4+i*2.6+k*(3.6/N),1.4+i*2.6+(k+.6)*(3.6/N));rr(sx+2,y,sw-4,50,8,{fill:'#253044',a:aa});
      const fill=Math.max(0,Math.min(1,(used-k)/1));if(fill>0)rr(sx+2,y,(sw-4)*fill,50,8,{fill:r[4],a:aa*.85});
      rr(sx+2,y,sw-4,50,8,{stroke:r[4],lw:2,a:aa});
      if(k<N&&p*N>k)line(sx+sw/2,y-14,sx+sw/2,y-2,r[4],3,{a:aa}),circ(sx+sw/2,y-18,4,r[4],{a:aa*seg(u,1.4+i*2.6+k*(3.6/N),1.7+i*2.6+k*(3.6/N))})}
    // 切断
    const cx=X0+cut*sw;if(p>=1){txt('✕',cx,y+25,30,RED,{w:900,a:seg(u,5+i*2.6,5.4+i*2.6)});if(i===0){}}
    if(p>=1){const hx=Math.min(X0+Wd,Math.ceil(cut)*sw+X0);ccHatch(cx,y+4,hx-cx-2,42,RED,seg(u,5.2+i*2.6,5.8+i*2.6)*.8);txt(i?'使い残し・取りこぼし':'取りこぼし',cx+(hx-cx)/2,y+72,15,RED,{w:900,a:seg(u,5.6+i*2.6,6.2+i*2.6)})}});
  txt('● ＝ 枠を求める信号',1120,100,16,DIM,{al:'right',w:700,a:seg(u,1.4,2)});
  pill('枠を持ったまま通信が切れると、取りこぼしも出る',640,560,RED,{a:seg(u,9.6,10.2),size:20});ccNote(1)},'cool');
cap(.5,5.2,'小さい枠は、残高に忠実だが、枠を求める信号が増えて、課金の装置を忙しくする。');
cap(5.5,11.5,'大きい枠は、信号が減るが、使い残しが出る。枠を持ったまま通信が切れると、取りこぼしも出る。');ev(1.6,'tick');ev(4.6,'no');ev(6.2,'tick');ev(8.2,'no');

scene(13,'尽きたとき、届かないとき',TAGC2,(u,d,t)=>{bgPlant(t);
  txt('枠が尽きたときの動作',640,112,23,GOLD,{w:900,a:seg(u,.3,.9)});
  const O=[['遮断','それ以上は、通さない',RED],['案内ページへの誘導','理由を、画面で伝えられる',GOLD],['低速化','つながりは残す',TEAL]];
  O.forEach((o,i)=>{const a=out(seg(u,.8+i*.6,1.4+i*.6)),px=50+i*410;card(px,140,380,100,o[2],a,0);txt(o[0],px+190,180,i===1?22:26,o[2],{w:900,a});txt(o[1],px+190,216,16,INK,{w:700,a})});
  txt('商品の約束と、利用者への説明のしやすさで選ぶ',640,274,19,INK,{w:900,a:seg(u,3.2,3.8)});
  line(60,310,1220,310,DIM,1.5,{a:seg(u,4,4.6)*.4,dash:[4,8]});
  txt('課金の装置に、届かないとき',640,338,23,RED,{w:900,a:seg(u,4.2,4.8)});
  const b=out(seg(u,4.6,5.2));ccBox(60,380,220,80,'出口の装置',BLUE,b,{size:21});ccBox(480,380,220,80,'課金の装置',GOLD,b,{size:21});arrow(284,420,476,420,DIM,{a:b,lw:3,h:10});
  if(u>5.4&&u<7.2)packet([[284,420],[400,420]],seg(u,5.4,7.2),'問い合わせ',TEAL,{size:14});txt('✕',410,420,34,RED,{w:900,a:seg(u,7.2,7.6)});
  const c1=out(seg(u,7.8,8.5)),c2=out(seg(u,8.6,9.3));card(780,360,440,60,GOLD,c1,0);txt('通す → 収益の漏れが、残る',1000,390,20,INK,{w:900,a:c1});card(780,436,440,60,RED,c2,0);txt('止める → 利用者は、使えなくなる',1000,466,20,INK,{w:900,a:c2});
  pill('収益と体験の天秤。障害が起きてから議論しても、間に合わない',640,560,RED,{a:seg(u,10,10.6),size:19});
  pill('商品の種類ごとに、先に決めて、文書にする',640,614,GREEN,{a:seg(u,11.4,12),size:20})},'tense');
cap(.5,5.2,'枠が尽きたときの動作は、遮断、案内ページへの誘導、低速化。商品の約束と、説明のしやすさで選ぶ。');
cap(5.5,12.5,'課金の装置に届かないとき、通せば漏れが残り、止めれば使えない。障害の前に、商品ごとに決めて文書にする。');for(let i=0;i<3;i++)ev(.8+i*.6,'tick');ev(7.2,'no');ev(8.6,'tick');ev(11.4,'ok');

scene(13,'記録は、条件が変わるところで閉じる',TAGC2,(u,d,t)=>{bgPlant(t);
  const X0=120,X1=1160,CP=[400,700,950],CL=['時間帯の切替','在圏の網の変更','品質の変更'],COL=[BLUE,GOLD,GREEN,TEAL];
  CP.forEach((c,i)=>{const a=seg(u,.4+i*.5,1+i*.5);line(c,128,c,300,DIM,2,{a:a*.6,dash:[4,6]});txt(CL[i],c,112,16,GOLD,{w:900,a})});
  const pts=[X0,...CP,X1];
  const A=out(seg(u,1.8,2.4));txt('区切らない',X0,166,18,RED,{al:'left',w:900,a:A});
  for(let k=0;k<4;k++)rr(pts[k],178,pts[k+1]-pts[k],44,k?0:8,{fill:COL[k],a:A*.55});rr(X0,178,X1-X0,44,8,{stroke:RED,lw:3,a:A});
  txt('一つの記録に、別の料金が混ざる → 後段で、料金を当てられない',640,252,18,RED,{w:900,a:seg(u,3.2,3.8)});
  const B=out(seg(u,4.6,5.2));txt('変わり目で区切る',X0,286,18,GREEN,{al:'left',w:900,a:B});
  for(let k=0;k<4;k++)rr(pts[k]+(k?3:0),298,pts[k+1]-pts[k]-(k?3:0)-(k<3?3:0),44,8,{fill:COL[k],stroke:COL[k],lw:2,a:B*.8});
  line(60,376,1220,376,DIM,1.5,{a:seg(u,6,6.6)*.4,dash:[4,8]});
  const C=out(seg(u,6.4,7.2));txt('IoT の常時接続',X0,404,20,TEAL,{al:'left',w:900,a:C});
  const M=640;line(M,424,M,610,GOLD,3,{a:C,dash:[8,6]});txt('月の境目',M,420,15,GOLD,{w:900,a:C});
  rr(X0,444,X1-X0,36,8,{fill:'rgba(92,195,199,.35)',stroke:TEAL,lw:2.5,a:C});txt('途中で区切らない → 月をまたいでも、記録が出ない',X0+10,516,17,RED,{al:'left',w:900,a:seg(u,8.2,8.8)});
  txt('月の請求に載らず、翌月にまとめて出る',X1,554,18,RED,{al:'right',w:900,a:seg(u,9.2,9.8)});
  pill('区切る条件を、網の設定で明示する',640,630,GREEN,{a:seg(u,11,11.6),size:20});
  const D=seg(u,11,11.8);rr(M-3,444,3,36,0,{fill:INK,a:D});rr(X0,444,M-X0-3,36,8,{stroke:GREEN,lw:3,a:D});rr(M+3,444,X1-M-3,36,8,{stroke:GREEN,lw:3,a:D})},'cool');
cap(.5,6,'記録は、量、時間、料金の条件が変わるときに閉じる。区切らないと、一つの記録に別の料金が混ざる。');
cap(6.3,12.5,'IoTの常時接続は、区切らないと月をまたいでも出ない。翌月にまとめて出る。区切る条件を、網の設定で明示する。');for(let i=0;i<3;i++)ev(.4+i*.5,'tick');ev(3.2,'no');ev(4.6,'ok');ev(9.2,'no');ev(11,'ok');

scene(12,'記録の品質は、請求の前に決まる',TAGC2,(u,d,t)=>{bgPlant(t);
  const H=[['時刻と時間帯',GOLD],['通し番号',TEAL],['再送',BLUE]];
  H.forEach((h,i)=>{const a=out(seg(u,.3+i*.5,.9+i*.5)),px=40+i*410;card(px,100,390,300,h[1],a,0);txt(h[0],px+195,136,24,h[1],{w:900,a})});
  // 時刻
  const a1=seg(u,1.6,2.2);ccClock(135,250,44,.9,GOLD,a1);ccClock(300,250,44,1.25,GOLD,a1);txt('装置 A',135,320,16,INK,{w:700,a:a1});txt('装置 B',300,320,16,INK,{w:700,a:a1});txt('≠',217,250,32,RED,{w:900,a:seg(u,2.6,3)});
  txt('どの装置の時計を基準にするか',235,358,16,GOLD,{w:900,a:seg(u,3.2,3.8)});txt('決めないと、料金がずれる',235,382,15,RED,{w:700,a:seg(u,3.6,4.2)});
  // 通し番号
  const N=['1','2','3','3','?','5'];N.forEach((n,i)=>{const a=seg(u,2+i*.35,2.5+i*.35),px=470+i*60,dup=i===3,mis=i===4;rr(px,230,52,44,8,{fill:mis?null:'rgba(8,16,30,.95)',stroke:dup?RED:(mis?GOLD:TEAL),lw:2.5,a,dash:mis?[4,4]:null});txt(n,px+26,252,20,dup?RED:(mis?GOLD:INK),{w:900,a})});
  txt('重複は、捨てる',620,310,17,RED,{w:900,a:seg(u,4.4,5)});txt('欠落に、気づける',680,342,17,GOLD,{w:900,a:seg(u,5.2,5.8)});
  // 再送
  const bx=880;ccBox(bx,200,110,50,'送る側',BLUE,seg(u,2,2.6),{size:17});ccBox(bx+190,200,110,50,'受ける側',BLUE,seg(u,2,2.6),{size:17});
  if(u>3&&u<4.6)packet([[bx+112,225],[bx+188,225]],seg(u,3,4.6),'記録',BLUE,{size:14});txt('応答が届かない',bx+150,290,16,GOLD,{w:900,a:seg(u,4.6,5.2)});
  if(u>5.4&&u<7)packet([[bx+112,225],[bx+188,225]],seg(u,5.4,7),'再送',BLUE,{size:14});
  txt('同じ記録が、2 つ届く',bx+150,330,17,RED,{w:900,a:seg(u,7.2,7.8)});txt('取りこぼしは防げる。重複の原因にもなる',bx+150,364,14,INK,{w:700,a:seg(u,7.6,8.2)});
  const e=out(seg(u,8.8,9.6));card(60,440,1160,70,GOLD,e,0);txt('オンラインで止めた量と、記録に残った量は、一致しているか → 第09章の突き合わせで確かめる',640,475,20,INK,{w:900,a:e});
  pill('枠の設計を変えたときは、記録の側も一緒に見直す',640,570,GREEN,{a:seg(u,10.4,11),size:20})},'road');
cap(.5,6,'品質は三点。時刻と時間帯、通し番号による重複と欠落の検出、再送の扱い。');
cap(6.3,11.5,'再送は取りこぼしを防ぐが、重複の原因にもなる。枠の設計を変えたら、記録の側も一緒に見直す。');ev(2,'tick');ev(4.4,'ok');ev(5.2,'tick');ev(7.2,'no');ev(8.8,'tick');ev(10.4,'ok');

scene(14,'',TAGC2,(u,d,t)=>{endcard(u,t,'記録の場所と、枠の約束を、先に決める。','課金の骨格：記録を作る場所と、先に枠を取るしくみ')},'bright');
cap(.8,6.8,'方式と、枠と、届かないときの動作を、商品の定義の時点で決める。記録は、そこから生まれる。');ev(2,'big');
