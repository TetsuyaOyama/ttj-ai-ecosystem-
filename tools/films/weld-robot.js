const TAGR=['ROBOTS, AI AND PIPE WELDING',TEAL],OR='#ff9a3c';
function wr_kind(s,col,a=1){pill(s,1090,84,col,{a,size:17})}
function wr_spark(px,py,t,a=1){const fl=.7+.3*Math.sin(t*40);x.save();x.globalAlpha*=a;const g=x.createRadialGradient(px,py,1,px,py,36*fl);g.addColorStop(0,'rgba(255,255,255,.98)');g.addColorStop(.3,'rgba(160,200,255,.6)');g.addColorStop(1,'rgba(160,200,255,0)');x.fillStyle=g;x.fillRect(px-40,py-40,80,80);x.restore()}
// 説明の札（左に細い色の帯、題 + 行）
function wr_card(px,py,w,h,col,title,lines,a,ts=20,ls=17){card(px,py,w,h,col,a,0);txt(title,px+22,py+28,ts,col,{al:'left',w:900,a});lines.forEach((l,i)=>txt(l,px+22,py+60+i*26,ls,INK,{al:'left',w:700,a}))}
// 管の端面とオービタルヘッド
function wr_orbit(cx,cy,th,prog,a,t){circ(cx,cy,120,'#39445c',{a});circ(cx,cy,120,'#8793a8',{stroke:1,lw:2.5,a});circ(cx,cy,86,'#0a1526',{a});circ(cx,cy,86,'#8793a8',{stroke:1,lw:2,a});
  circ(cx,cy,152,'#8793a8',{stroke:1,lw:3,a:a*.7});
  if(prog>0){x.save();x.globalAlpha*=a;x.strokeStyle=OR;x.lineWidth=9;x.lineCap='round';x.shadowColor=OR;x.shadowBlur=10;x.beginPath();x.arc(cx,cy,121,-Math.PI/2,-Math.PI/2+prog*Math.PI*2);x.stroke();x.restore()}
  const hx=cx+Math.cos(th)*152,hy=cy+Math.sin(th)*152;x.save();x.globalAlpha*=a;x.translate(hx,hy);x.rotate(th+Math.PI/2);rr(-22,-14,44,32,6,{fill:'rgba(8,16,30,.97)',stroke:INK,lw:3});x.restore();
  wr_spark(cx+Math.cos(th)*124,cy+Math.sin(th)*124,t,a)}
// 角形の柱とレール上の小型ロボット
function wr_sqpt(p,h){p=((p%1)+1)%1;const s=p*4,k=Math.floor(s),f=s-k;return[[h*(-1+2*f),-h],[h,h*(-1+2*f)],[h*(1-2*f),h],[-h,h*(1-2*f)]][k]}
function wr_column(cx,cy,prog,a,t){rr(cx-100,cy-100,200,200,6,{fill:'#39445c',stroke:'#8793a8',lw:2.5,a});rr(cx-70,cy-70,140,140,4,{fill:'#0a1526',stroke:'#8793a8',lw:2,a});
  rr(cx-140,cy-140,280,280,10,{stroke:'#8793a8',lw:3,a:a*.8,dash:[10,6]});
  if(prog>0){x.save();x.globalAlpha*=a;x.strokeStyle=OR;x.lineWidth=8;x.lineJoin='round';x.shadowColor=OR;x.shadowBlur=10;x.beginPath();const n=Math.max(2,Math.floor(prog*80));for(let i=0;i<=n;i++){const q=wr_sqpt(i/80,102);i?x.lineTo(cx+q[0],cy+q[1]):x.moveTo(cx+q[0],cy+q[1])}x.stroke();x.restore()}
  const q=wr_sqpt(prog,140);rr(cx+q[0]-20,cy+q[1]-16,40,32,6,{fill:'rgba(8,16,30,.97)',stroke:INK,lw:3,a});const q2=wr_sqpt(prog,106);wr_spark(cx+q2[0],cy+q2[1],t,a)}
function wr_robot(px,py,s,col,a,t){x.save();x.globalAlpha*=a;x.translate(px,py);x.scale(s,s);x.lineWidth=3;x.strokeStyle=col;x.fillStyle='rgba(8,16,30,.97)';x.shadowColor=col;x.shadowBlur=8;x.beginPath();x.roundRect(-36,-30,72,60,12);x.fill();x.stroke();x.beginPath();x.roundRect(-24,-70,48,34,10);x.fill();x.stroke();x.beginPath();x.arc(-9,-53,5,0,7);x.arc(9,-53,5,0,7);x.fillStyle=col;x.fill();x.beginPath();x.moveTo(36,-6);x.lineTo(70,10+6*Math.sin(t*3));x.lineTo(86,34);x.stroke();x.restore()}

// 1 題
scene(6,'',TAGR,(u,d,t)=>{bgPlant(t);const a=seg(u,.5,1.5);wr_orbit(1000,420,-Math.PI/2+t*1.1,((t*.17)%1),a*.8,t);title('配管溶接とロボット・AI','自動化できるところ、むずかしいところ',a,{y:200,size:72,k:'配管溶接 第10章'});},'cool');
cap(1,5.6,'配管の溶接を、機械は、どこまで担えるのか。事実と、筆者の信念を分けて見ていく。');ev(.6,'ding');

// 2 読み方
scene(9,'この章の読み方：事実と、筆者の見立てを分ける',TAGR,(u,d,t)=>{bgPlant(t);
  const A=out(seg(u,.6,1.4)),B=out(seg(u,3.2,4));
  card(60,130,540,330,TEAL,A,0);txt('事実',90,172,34,TEAL,{al:'left',w:900,a:A});['導入の事例、研究、技術的に難しい点','出典と時点を付けて書く'].forEach((l,i)=>txt(l,90,240+i*44,21,INK,{al:'left',w:700,a:A}));check(530,172,34,GREEN,A*seg(u,1.6,2.2));
  card(680,130,540,330,GOLD,B,0);txt('筆者の見立て',710,172,34,GOLD,{al:'left',w:900,a:B});['個人の信念','事実でも、予測でもない'].forEach((l,i)=>txt(l,710,240+i*44,21,INK,{al:'left',w:700,a:B}));
  const k=seg(u,2.4,3.2);line(640,130,640,460,DIM,3,{a:k,dash:[8,8]});
  pill('事例は、ロボットの普及の広がりを示す統計ではない',640,540,RED,{a:seg(u,5.4,6.2),size:20})},'warm');
cap(.5,4,'前半は事実。事例や研究、技術的に難しい点を、出典と時点を付けて書く。');cap(4.3,8.4,'後半は、筆者の見立て。個人の信念で、事実でも予測でもない。');ev(1,'tick');ev(3.2,'tick');ev(5.4,'no');

// 3 オービタル溶接
scene(13,'事実 1：配管の自動溶接の現状',['FACT 1 ・ AUTOMATIC PIPE WELDING',TEAL],(u,d,t)=>{bgPlant(t);
  const cx=300,cy=350,pr=seg(u,1.6,10.4),th=-Math.PI/2+pr*Math.PI*2,A=seg(u,.4,1);
  wr_orbit(cx,cy,th,pr,A,t);txt('レール・軌道',cx-160,cy-170,16,DIM,{w:700,a:A,al:'right'});txt('溶接ヘッド',cx+120,cy-182,16,INK,{w:700,a:A,al:'left'});txt('管',cx,cy,22,DIM,{w:900,a:A});
  wr_kind('事実',TEAL,A);
  wr_card(580,110,650,138,TEAL,'しくみ',['溶接ヘッドが、管のまわりを、レールや軌道に沿って回る','自動の方法。プログラムで制御される'],seg(u,1.2,1.9));
  wr_card(580,262,650,166,BLUE,'使われる所',['ステンレスの薄肉管（半導体・医薬品・食品などの分野）や、','発電・石油・化学のプラントの配管','管の太さでヘッドが違い、肉厚によっては管の端の準備が必要'],seg(u,4.4,5.1));
  wr_card(580,442,650,138,GOLD,'仕上がり',['速度、電極の角度、ガスの流量を、設定どおりに自動で保つ','ので、仕上がりが一様（機器メーカー系の記事、2025 年 8 月）'],seg(u,8,8.7));
  txt('※自社製品の宣伝を含む資料',1230,598,14,DIM,{al:'right',w:700,a:seg(u,9.4,10)})},'road');
cap(.5,6.2,'オービタル溶接は、溶接ヘッドが、管のまわりをレールや軌道に沿って回る自動の方法だ。');cap(6.5,12.4,'速度や電極の角度、ガスの流量を設定どおりに保つので、仕上がりが一様になるという。');ev(1.6,'whoosh');ev(4.4,'tick');ev(8,'tick');

// 4 建築の柱の例
scene(11,'事実 1：現場の溶接ロボットの例（配管ではない）',['FACT 1 ・ ON-SITE EXAMPLE',TEAL],(u,d,t)=>{bgPlant(t);
  const A=seg(u,.4,1),pr=seg(u,1.4,8.4);wr_column(290,350,pr,A,t);txt('建築の鋼管柱（断面）',290,540,17,DIM,{w:700,a:A});wr_kind('事実',TEAL,A);
  pill('配管ではなく、建築の鋼管柱の例',290,150,RED,{a:seg(u,.6,1.4),size:17});
  wr_card(580,120,650,130,TEAL,'レールの上を走る、小型で持ち運べるロボット',['角形鋼管の柱の継ぎ手を、現場で自動で溶接する'],seg(u,1,1.7),19);
  wr_card(580,264,650,110,GREEN,'現場の試験の結果',['手直しが不要になり、超音波探傷と外観検査に合格'],seg(u,4.2,4.9));
  wr_card(580,388,650,200,RED,'課題',['専用レールの設置に、多くの時間と人手がかかる','レールの精度で、溶接の量がばらつく','周辺の部材との干渉は、適用範囲の計算で考慮されていない'],seg(u,6.4,7.1));
  txt('（企業の技報、2025 年 11 月の報告）',1230,600,14,DIM,{al:'right',w:700,a:seg(u,8,8.6)})},'road');
cap(.5,5.6,'建築の現場では、柱の継ぎ手を、レールの上を走る小型ロボットで自動溶接した例がある。');cap(5.9,10.5,'手直しは不要になった。ただし、専用レールの設置に時間と人手がかかる。');ev(1.4,'whoosh');ev(4.2,'ok');ev(6.4,'no');

// 5 難しい理由
scene(15,'事実 2：現場の固定管・狭い場所で、難しい理由',['FACT 2 ・ WHY IT IS HARD ON SITE',RED],(u,d,t)=>{bgPlant(t);
  const A=seg(u,.4,1);wr_kind('事実',TEAL,A);
  rr(60,150,520,36,6,{fill:'#2b3446',stroke:DIM,lw:2,a:A});txt('周辺の部材',320,168,16,DIM,{w:700,a:A});
  rr(60,310,235,110,8,{fill:'#39445c',stroke:'#8793a8',lw:2.5,a:A});rr(345,310,235,110,8,{fill:'#39445c',stroke:'#8793a8',lw:2.5,a:A});
  rr(300,238,40,66,8,{fill:'rgba(8,16,30,.97)',stroke:INK,lw:3,a:A});wr_spark(320,308,t,A);
  const M=[[1,320,206,RED,1.2],[2,320,372,GOLD,3.6],[3,130,262,BLUE,6.2],[4,80,490,TEAL,9]];
  // 風
  const w3=seg(u,6.2,7);for(let i=0;i<3;i++){const p=((t*.5)+i/3)%1;arrow(70+p*150,236+i*26,110+p*150,236+i*26,BLUE,{a:w3*(1-p*.5),lw:3,h:9})}
  for(let i=0;i<6;i++){const p=((t*.9)+i/6)%1;circ(322+(rnd(i)-.5)*30+p*(rnd(i+4)>.5?40:-40),308-p*30,3,'#9be7ea',{a:A*(1-p)*(w3>0?.9:.4)})}
  // 干渉
  const i1=seg(u,1.2,2);arrow(320,236,320,190,RED,{a:i1,lw:3,h:9});arrow(320,190,320,236,RED,{a:i1,lw:3,h:9});ws_cross_wr(380,212,10,i1);
  // すき間
  const g2=seg(u,3.6,4.4);line(295,440,345,440,GOLD,3,{a:g2});line(295,430,295,450,GOLD,3,{a:g2});line(345,430,345,450,GOLD,3,{a:g2});txt('すき間',320,466,16,GOLD,{w:900,a:g2});
  // レール
  const r4=seg(u,9,9.8);line(60,520,580,520,TEAL,5,{a:r4,dash:[14,8]});txt('専用レール',320,550,16,TEAL,{w:900,a:r4});
  M.forEach(m=>{const a=seg(u,m[4],m[4]+.6);if(a>0){circ(m[1]+(m[0]===3?-90:0),m[2],15,'rgba(8,16,30,.97)',{a});circ(m[1]+(m[0]===3?-90:0),m[2],15,m[3],{stroke:1,lw:3,a});txt(String(m[0]),m[1]+(m[0]===3?-90:0),m[2]+1,17,m[3],{w:900,a})}});
  const C=[['空間・周辺との干渉',['すべての場所で使えるとは、書かれていない','柱継の例でも、干渉は適用範囲の計算に入っていない'],RED,1.2],
   ['管の準備と、すき間のばらつき',['肉厚によっては、管の端の準備が必要','裏波溶接の自動化では、すき間が 2 mm を超えると','施工が難しい'],GOLD,3.6],
   ['風・現場の条件',['屋外の風は、シールドガスを飛ばし、ブローホールなどの','原因になる。ガスシールドは、風に弱い'],BLUE,6.2],
   ['設置・段取りの手間',['専用レールの設置に、多くの時間と人手がかかる'],TEAL,9]];
  C.forEach((c,i)=>{const y=[110,224,372,488][i],h=[104,138,104,84][i],a=out(seg(u,c[3],c[3]+.7));wr_card(680,y,550,h,c[2],(i+1)+'  '+c[0],c[1],a,18,16)});
  txt('絵の大きさは説明用のイメージ',1230,606,14,DIM,{al:'right',w:700,a:seg(u,10,10.6)})},'tense');
cap(.5,6.4,'現場の固定管は、周辺との干渉、すき間のばらつき、風。工場のラインとは条件が違う。');cap(6.7,14,'裏波溶接の自動化では、すき間が 2 mm を超えると難しい。専用レールの設置にも手間がかかる。');ev(1.2,'tick');ev(3.6,'tick');ev(6.2,'whoosh');ev(9,'tick');
function ws_cross_wr(px,py,s,a=1){x.save();x.globalAlpha*=a;x.strokeStyle=RED;x.lineWidth=5;x.lineCap='round';x.beginPath();x.moveTo(px-s,py-s);x.lineTo(px+s,py+s);x.moveTo(px+s,py-s);x.lineTo(px-s,py+s);x.stroke();x.restore()}

// 6 3D計測
scene(11,'事実 3：計測と図面作成の自動化',['FACT 3 ・ 3D MEASURING (2016)',TEAL],(u,d,t)=>{bgPlant(t);
  const A=seg(u,.4,1);wr_kind('事実',TEAL,A);
  rr(60,150,520,340,10,{stroke:'#8793a8',lw:2.5,a:A});for(const cx of[250,430])rr(cx-18,150,36,340,2,{fill:'#2b3446',stroke:'#8793a8',lw:2,a:A});
  // 走査
  const sw=seg(u,1,5.5);rr(86,452,40,38,5,{fill:'rgba(8,16,30,.97)',stroke:TEAL,lw:3,a:A});circ(106,444,8,TEAL,{a:A,glow:TEAL});
  const ang=-.2-sw*1.4;if(sw>0&&sw<1)line(106,444,106+Math.cos(ang)*420,444+Math.sin(ang)*330,TEAL,2,{a:.6,dash:[6,6]});
  for(let i=0;i<260;i++){const r=rnd(i*3+1),q=rnd(i*7+2);let px,py;if(i%4===0){px=250+(rnd(i)-.5)*34;py=155+q*330}else if(i%4===1){px=430+(rnd(i)-.5)*34;py=155+q*330}else if(i%4===2){px=70+r*500;py=160+rnd(i+5)*5}else{px=70+r*500;py=482+rnd(i+6)*5}
    if(r<sw)circ(px,py,2.4,TEAL,{a:.9})}
  const rt=[[90,300],[220,300],[220,230],[460,230],[460,300],[560,300]];path(rt,seg(u,5.8,8.2),GOLD,5,{glow:GOLD});txt('配管の経路',320,205,17,GOLD,{w:900,a:seg(u,7,7.6)});
  wr_card(630,120,600,130,TEAL,'3D スキャナで、建物全体を測る',['点群データから配管を設計し、','部材の長さと数量を、自動で取り出す'],seg(u,2,2.7));
  wr_card(630,264,600,88,GREEN,'正確な長さの部材を搬入でき、現合が不要になった',[],seg(u,6,6.7),19);
  wr_card(630,366,600,130,RED,'課題',['点群データは容量が大きく、軽くする工夫が前提','柱の影の部分は、別の位置から測る必要がある'],seg(u,8,8.7));
  pill('2016 年の報告。現在の技術の水準を示すものではない',930,550,GOLD,{a:seg(u,9.4,10.2),size:17})},'cool');
cap(.5,5.6,'3D スキャナで建物全体を測り、点群から配管を設計。部材の長さと数量が自動で出る。');cap(5.9,10.5,'現合が不要になった。ただし、データの重さや、柱の影という課題もある。');ev(1,'whoosh');ev(6,'ok');ev(8,'no');

// 7 遠隔指導
scene(14,'事実 4：遠隔から、映像で指導する',['FACT 4 ・ REMOTE COACHING',TEAL],(u,d,t)=>{bgPlant(t);
  const A=seg(u,.4,1);wr_kind('事実',TEAL,A);
  person(110,330,'熟練者',GOLD,A);person(540,330,'初心者',TEAL,A);rr(70,200,80,56,6,{stroke:GOLD,lw:2.5,a:A});rr(500,408,80,30,4,{fill:'#39445c',stroke:'#8793a8',lw:2,a:A});wr_spark(540,408,t,seg(u,1,1.6));
  const K=[['映像',230,BLUE],['溶接の音',290,TEAL],['電流と電圧',350,GOLD]];K.forEach((k,i)=>{const a=seg(u,1+i*.6,1.6+i*.6);line(180,k[1],470,k[1],k[2],2,{a:a*.5,dash:[6,8]});const p=((t*.28)+i/3)%1;if(a>0)packet([[470,k[1]],[180,k[1]]],p*.96+.02,k[0],k[2],{size:15})});
  txt('3 つを合わせて見て、指導',325,430,18,INK,{w:900,a:seg(u,3.6,4.2)});
  // 点数
  const B=seg(u,5,5.7);card(650,120,580,300,GOLD,B,0);txt('初心者の外観試験の点数',680,152,20,GOLD,{al:'left',w:900,a:B});axes(710,380,320,200,'','',B);
  const h1=36,h2=36+(190-36)*ease(seg(u,6,8));rr(750,380-h1,90,h1,4,{fill:DIM,a:B});rr(900,380-h2,90,h2,4,{fill:GOLD,a:B});txt('指導前',795,402,16,INK,{w:700,a:B});txt('8 回の溶接後',945,402,16,INK,{w:700,a:B});txt('10 点台',795,380-h1-18,19,DIM,{w:900,a:B});txt('80 点台',945,380-h2-18,19,GOLD,{w:900,a:seg(u,7,7.7)});
  txt('棒の高さは説明用のイメージ',1230,610,14,DIM,{al:'right',w:700,a:B});
  card(650,436,580,92,BLUE,seg(u,8.6,9.2),0);const L=seg(u,8.6,9.2);txt('通信の遅れ：500〜800 ミリ秒（データを合わせる方式）、',672,466,17,INK,{al:'left',w:700,a:L});txt('130 ミリ秒（超短遅延の映像方式）。支障のない水準とされた',672,498,17,INK,{al:'left',w:700,a:L});
  pill('工場での実証の 1 例。配管の現場の効果を示すものではない',640,570,RED,{a:seg(u,10.4,11.2),size:17});pill('人の技能を伝える実証。ロボットを指示する実証ではない',640,614,GOLD,{a:seg(u,12,12.8),size:16})},'cool');
cap(.5,6,'熟練者が、映像、溶接の音、電流と電圧を合わせて見て、遠隔から初心者を指導した。');cap(6.3,13,'外観試験の点数は、10 点台から、8 回の溶接後に 80 点台まで上がったと報告されている。');ev(1,'blip');ev(7,'ok');ev(10.4,'no');

// 8 筆者の信念
scene(14,'筆者の見立て（個人の信念）',['AUTHOR’S BELIEF',GOLD],(u,d,t)=>{bgPlant(t);
  const A=seg(u,.4,1);wr_kind('筆者の信念（事実でも、予測でもない）',GOLD,A);
  // 屋根裏
  rr(50,150,560,24,4,{fill:'#2b3446',stroke:DIM,lw:2,a:A});for(let i=0;i<5;i++)line(90+i*120,174,90+i*120+40,232,'#2b3446',6,{a:A});
  for(let i=0;i<18;i++){const p=((t*.18)+i/18)%1;circ(70+rnd(i)*520,200+p*250,2.5+rnd(i+3)*2,i%3?'#9be7ea':'#b9b2a4',{a:A*.55*(1-Math.abs(p-.5)*1.4)})}
  rr(120,420,400,34,8,{fill:'#39445c',stroke:'#8793a8',lw:2.5,a:A});
  const ro=seg(u,1.2,2);wr_robot(260,330,1.2,GOLD,ro,t);wr_spark(350,430,t,ro);
  txt('湿気とほこり',560,240,17,'#9be7ea',{w:900,al:'right',a:seg(u,5,5.6)});
  person(300,540,'ベテラン',GOLD,seg(u,3,3.6));rr(370,510,70,46,5,{stroke:GOLD,lw:2.5,a:seg(u,3,3.6)});
  const v=seg(u,3.6,4.2);line(380,512,300,360,GOLD,2.5,{a:v,dash:[6,8],off:-t*30});txt('動画で、下から指示',450,470,16,GOLD,{w:900,a:v,al:'left'});
  wr_card(660,120,570,150,GOLD,'筆者の考え',['計測・プランニング・溶接を、重い荷物も狭い所も含めて、','ロボットが担い、ベテランは、下から動画で指示する'],seg(u,1.2,1.9));
  wr_card(660,284,570,100,GOLD,'そのロボットには',['湿気とほこりに耐える作りが要る、と筆者は考えている'],seg(u,5,5.7));
  card(660,398,570,142,BLUE,seg(u,8,8.7),0);const G=seg(u,8,8.7);pill('一般の話',740,424,BLUE,{a:G,size:15});txt('IP コード（JIS C 60529:2026）：防じんと防水の度合いを',682,466,17,INK,{al:'left',w:700,a:G});txt('表す保護等級。人の接近、固形物の侵入、水の浸入が対象',682,494,17,INK,{al:'left',w:700,a:G});txt('ロボットの製品や性能には触れない',682,522,15,DIM,{al:'left',w:700,a:G});
  pill('いつ実現するかは書かない。収入や転職の判断の根拠にしない',640,590,RED,{a:seg(u,10.6,11.4),size:17})},'deep');
cap(.5,6.4,'ここからは、筆者個人の信念。ロボットが計測も溶接も担い、ベテランは下から動画で指示する。');cap(6.7,13,'湿気とほこりに耐える作りが要る、と筆者は考える。時期は書かない。判断の根拠にしない。');ev(1.2,'tick');ev(5,'tick');ev(8,'ping');

// 9 距離とつまずき
scene(11,'信念と事実の間にある距離',['READ WITH CARE',RED],(u,d,t)=>{bgPlant(t);
  const A=out(seg(u,.4,1.1)),B=out(seg(u,1.6,2.3));
  card(60,110,430,130,GOLD,A,0);txt('筆者の信念',84,142,22,GOLD,{al:'left',w:900,a:A});txt('重い荷物も、狭い所も、ロボットが担う',84,188,19,INK,{al:'left',w:700,a:A});
  card(790,110,430,130,TEAL,B,0);txt('事実 2',814,142,22,TEAL,{al:'left',w:900,a:B});txt('現場では、難しい点がまだ多く残っている',814,188,19,INK,{al:'left',w:700,a:B});
  const D=seg(u,2.6,3.4);arrow(500,175,780,175,RED,{a:D,lw:4});arrow(780,175,500,175,RED,{a:D,lw:4});txt('この距離を、自分の目で確かめる',640,140,18,RED,{w:900,a:D});for(let i=0;i<4;i++){const p=((t*.4)+i/4)%1;circ(520+p*240,175,4,RED,{a:D*(1-Math.abs(p-.5)*1.2)})}
  const C=[['事例があるから、すぐ仕事がなくなる？必ず収入が上がる？','事例は、広がりを示す統計ではない',4.4],['筆者の信念を、予測として読む？','時期を書かないのは、そのため',6.6],['工場での成果を、現場の固定管に、そのまま当てはめる？','事実 2 の難しさが残る',8.4]];
  C.forEach((c,i)=>{const a=out(seg(u,c[2],c[2]+.7)),px=60+i*395;card(px,300,370,250,RED,a,0);ws_cross_wr(px+330,336,13,a);
    const L=[['事例があるから、','すぐ仕事がなくなる？','必ず収入が上がる？'],['筆者の信念を、','予測として読む？',''],['工場での成果を、','現場の固定管に、','そのまま当てはめる？']][i];L.forEach((l,k)=>txt(l,px+24,350+k*32,20,INK,{al:'left',w:900,a}));
    const R=[['事例は、広がりを','示す統計ではない'],['時期を書かないのは、','そのため'],['事実 2 の難しさが','残る']][i];R.forEach((l,k)=>txt(l,px+24,462+k*30,19,GREEN,{al:'left',w:700,a:a*seg(u,c[2]+.8,c[2]+1.4)}))})},'warm');
cap(.5,5.6,'筆者の信念と、現場の事実の間には、距離がある。その距離を、読者が自分の目で確かめる。');cap(5.9,10.4,'事例は統計ではない。信念は予測ではない。工場の成果は、現場の固定管とは条件が違う。');ev(2.6,'ping');ev(4.4,'no');ev(6.6,'no');ev(8.4,'no');

// 10 しめ
scene(6,'',TAGR,(u,d,t)=>{endcard(u,t,'事実は事実、信念は信念。','配管溶接とロボット・AI：TTJ')},'bright');
cap(.8,5.5,'事実と信念を分けて読む。それが、この章の読み方だ。');ev(2,'big');
