const ADB='#D9A3F5';
const TAGA=['SELF-DRIVING AND THE JOB',GOLD];
const TAGB=['筆者の信念（事実でも予測でもない）',ADB];
const TAGF=['事実（出典つき）',TEAL];
const TAGP=['発表された計画（まだ運行ではない）',BLUE];
const TAGJ=['この講座の整理（筆者の意見ではない）',GREEN];
const TAGM=['信念と事実を分けて読む',BLUE];
const TAGD=['事実：事業者の公表と第三者の分析',TEAL];
const TAGZ=['事実（文献レビュー。特定の製品の性能ではない）',TEAL];
// ---- custom drawing ----
function adCar(cx,gy,s,o={}){x.save();x.translate(cx,gy);x.scale(s,s);car(0,0,o);x.restore()}
function adChip(s,px,py,col,a=1,size=15){pill(s,px,py,col,{a,size})}
function adNote(a=1){txt('数字は説明用のイメージ',1244,622,14,DIM,{al:'right',w:700,a})}
function adCone(px,py,len,half,col,a){x.save();x.globalAlpha*=a;const g=x.createLinearGradient(px,0,px+len,0);g.addColorStop(0,col);g.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=g;x.beginPath();x.moveTo(px,py);x.lineTo(px+len,py-half);x.lineTo(px+len,py+half);x.closePath();x.globalAlpha*=.6;x.fill();x.restore();line(px,py,px+len,py-half,col,2,{a:a*.8});line(px,py,px+len,py+half,col,2,{a:a*.8})}
function adBar(px,py,w,pct,col,label,a,k=1){txt(label,px,py-18,18,INK,{al:'left',w:700,a});rr(px,py,w,30,8,{fill:'rgba(8,16,30,.9)',stroke:'#3b4558',lw:2,a});const fw=Math.max(8,w*pct/100*k);rr(px,py,fw,30,8,{fill:col,a:a*.75});txt('約'+Math.round(pct)+'%少ない',px+fw-12,py+16,18,'#06101e',{al:'right',w:900,a:a*(k>.9?1:0)})}

// ---- 1 title ----
scene(6,'',TAGA,(u,d,t)=>{bgRoad(t);const a=seg(u,.4,1.2);
  adCar(320,560,.9,{lights:1,a});for(let i=0;i<3;i++){const p=(t*.5+i/3)%1;ring(320+10,470,30+p*150,TEAL,a*(1-p)*.6,3)}
  title('自動運転で、仕事はどう変わるか','筆者の信念、事実、計画を、分けて読む',a,{y:170,size:62,k:'SELF-DRIVING AND THE JOB'});
  [['筆者の信念',ADB],['事実',TEAL],['発表された計画',BLUE]].forEach((c,i)=>adChip(c[0],[470,640,830][i],335,c[1],seg(u,2+i*.5,2.6+i*.5),18))},'road');
cap(.8,5.8,'自動運転で、運転の仕事はどう変わるのか。信念と、事実と、計画を、分けて見ていく。');ev(.6,'ding');ev(3,'tick');

// ---- 2 belief ----
scene(11,'筆者の信念',TAGB,(u,d,t)=>{bgPlant(t);
  const a=seg(u,.3,1);person(170,260,'筆者',ADB,a);
  const bob=Math.sin(t*1.5)*3;rr(290,110+bob,760,150,26,{fill:'rgba(8,16,30,.94)',stroke:ADB,lw:3,a,glow:ADB,blur:14});
  circ(262,236,8,ADB,{a,stroke:1,lw:3});circ(240,258,5,ADB,{a,stroke:1,lw:3});
  txt('自動運転は、実現できる',670,165+bob,36,INK,{w:900,a:seg(u,1,1.7)});txt('ロボットの職人も、ありうる',670,222+bob,30,INK,{w:900,a:seg(u,2,2.7)});
  adChip('夜通し都内を走った経験と、自動運転の仕事に関わった経験から',670,300,ADB,seg(u,2.8,3.5),17);
  txt('実現の時期は、ここでは述べない',670,345,20,INK,{w:700,a:seg(u,3.6,4.2)});
  const C=[['筆者の信念','経験から生まれた、個人の考え',ADB],['事実','出典のある、確かめられること',TEAL],['計画・整理','発表された計画。この講座の整理',BLUE]];
  C.forEach((c,i)=>{const b=out(seg(u,4.6+i*.6,5.3+i*.6)),px=80+i*380;card(px,400,360,120,c[2],b,0);txt(c[0],px+180,442,26,c[2],{w:900,a:b});txt(c[1],px+180,486,17,INK,{w:700,a:b})});
  const e=seg(u,7.4,8.2);arrow(260,545,640,545,RED,{a:e,lw:4});drX(450,545,e);
  txt('信念は、事実の根拠にならない',450,590,22,RED,{w:900,a:e});
  },'deep');
cap(.5,5.6,'筆者は、自動運転は実現できる、ロボットの職人もありうる、と強く考えている。');cap(6,10.6,'これは経験から生まれた個人の信念。事実でも予測でもなく、事実の根拠にもならない。');ev(1,'tick');ev(4.8,'tick');ev(7.4,'no');
function drX(px,py,a=1){line(px-14,py-14,px+14,py+14,RED,5,{a,glow:RED,blur:8});line(px-14,py+14,px+14,py-14,RED,5,{a,glow:RED,blur:8})}

// ---- 3 law ----
scene(10,'制度：特定自動運行',TAGF,(u,d,t)=>{bgPlant(t);
  txt('特定自動運行の制度',640,86,30,INK,{w:900,a:seg(u,.2,.8)});adChip('出典：警察白書（令和8年版）',640,126,TEAL,seg(u,.4,1));
  line(120,340,1160,340,'#3b4558',4,{a:seg(u,.3,.9)});
  const N=[[220,'令和4年','道路交通法の改正','許可制度ができる'],[640,'令和5年4月1日','自動運転の規定が','施行された'],[1060,'令和7年末現在','全国で、延べ9件の','特定自動運行の許可']];
  const k=ease(seg(u,1.2,6));adCar(220+840*k,334,.34,{a:seg(u,.8,1.2),chip:false});
  N.forEach((n,i)=>{const lit=seg(u,1.2+i*2.3,1.9+i*2.3),a=seg(u,.6,1);circ(n[0],340,12,lit>0?GOLD:'#3b4558',{a,glow:lit>0?GOLD:null});
    txt(n[1],n[0],240,28,GOLD,{w:900,a:lit});txt(n[2],n[0],410,22,INK,{w:700,a:lit});txt(n[3],n[0],446,22,INK,{w:700,a:lit})});
  const c=seg(u,7,7.8);card(160,500,960,100,TEAL,c,0);
  txt('特定自動運行：SAEレベル4に相当する、',640,536,24,INK,{w:700,a:c});txt('運転者がいない状態での自動運転',640,574,24,TEAL,{w:900,a:c})},'cool');
cap(.5,6.2,'令和4年の道路交通法の改正で、特定自動運行の許可制度ができた。施行は令和5年4月1日。');cap(6.6,9.6,'特定自動運行は、運転者がいない状態での自動運転。許可は、令和7年末で延べ9件。');ev(1.4,'tick');ev(3.7,'tick');ev(6,'tick');

// ---- 4 operating now ----
scene(12,'いま運行しているもの',TAGF,(u,d,t)=>{bgPlant(t);
  txt('実際に運行しているもの',640,70,28,INK,{w:900,a:seg(u,.2,.8)});adChip('確認日：2026年11月21日',1100,70,TEAL,seg(u,.2,.8),15);
  const J=[['日本：町の例','2023年5月から','無人','無人で運行',GREEN],['日本：バスの例','2025年2月から','乗務員あり','乗務員ありで運行',GOLD],['日本：地区の例','2026年1月から','乗務員あり','乗務員ありで運行',GOLD]];
  J.forEach((c,i)=>{const a=out(seg(u,.6+i*.7,1.3+i*.7)),px=80+i*380;card(px,110,360,200,c[4],a,0);txt(c[0],px+180,142,24,INK,{w:900,a});txt(c[1],px+180,178,20,c[4],{w:700,a});
    rr(px+30,282,300,10,5,{fill:'#16233b',a});const cx=px+180+80*Math.sin(t*.8+i*1.7);adCar(cx,280,.3,{a,chip:false});adChip(c[2],cx,222,c[4],a,14);});
  txt('手引き（国土交通省のサイト）が挙げる、レベル4の社会実装例',640,336,17,DIM,{w:700,a:seg(u,2.8,3.4)});
  const O=[['米国の事業者の発表と報道',['運転者のいない運行：まず従業員の乗車から。','一般の乗車も始まったと、事業者が伝える。','2026年の初め、既存の都市全体で、','週に約50万回の有料乗車（報道）'],BLUE],['中国などの事業者の決算発表',['完全無人の走行距離：2.4億km超','28都市（2026年8月18日の決算発表）','数字は、発表の時点のもの。'],BLUE]];
  O.forEach((c,i)=>{const a=out(seg(u,4+i*1.2,4.8+i*1.2)),px=80+i*580;card(px,365,540,185,c[2],a,0);txt(c[0],px+270,396,22,c[2],{w:900,a});c[1].forEach((l,j)=>txt(l,px+270,432+j*30,18,INK,{w:700,a}))});
  if(u>8.6)pill('運行している＝いま走っている。計画とは、別に読む',640,610,GOLD,{a:seg(u,8.6,9.3),size:22})},'warm');
cap(.5,5.2,'日本では、無人や乗務員ありのレベル4の運行が、いくつかの地域で始まっている。');cap(5.6,11.4,'米国や中国などでも、事業者が運行を伝えている。数字は、発表の時点のものだ。');ev(1,'tick');ev(4.2,'tick');ev(5.4,'tick');ev(8.6,'ding');

// ---- 5 plans ----
scene(11,'発表された計画',TAGP,(u,d,t)=>{bgPlant(t);
  txt('計画：「目指す」という発表',640,80,30,BLUE,{w:900,a:seg(u,.2,.8)});
  line(120,340,640,340,GREEN,4,{a:seg(u,.3,.9)});
  const dp=ease(seg(u,1.5,4));path([[640,340],[1160,340]],dp,BLUE,4,{dash:[10,10],a:1});
  circ(160,340,12,GREEN,{glow:GREEN});txt('今',160,244,28,GREEN,{w:900,a:seg(u,.5,1)});
  adCar(160,332,.34,{a:seg(u,.5,1),chip:false});
  const g2=seg(u,3,3.8);adCar(640,332,.34,{a:g2*.35,chip:false});circ(640,340,12,'rgba(8,16,30,1)',{a:g2});circ(640,340,12,BLUE,{stroke:1,lw:3,a:g2});
  txt('令和9年（2027年）中',640,244,28,BLUE,{w:900,a:g2});
  const g3=seg(u,5.4,6.2);circ(1100,340,12,'rgba(8,16,30,1)',{a:g3});circ(1100,340,12,BLUE,{stroke:1,lw:3,a:g3});txt('2030年度',1100,244,28,BLUE,{w:900,a:g3});
  rr(60,380,300,150,16,{fill:'rgba(8,16,30,.9)',stroke:GREEN,lw:3,a:seg(u,.8,1.4)});txt('前の場面の、実際の運行',210,430,22,GREEN,{w:900,a:seg(u,.8,1.4)});txt('日本のレベル4の例など',210,472,18,INK,{w:700,a:seg(u,.8,1.4)});
  const c2=seg(u,3.6,4.4);rr(400,380,460,170,16,{fill:'rgba(8,16,30,.9)',stroke:BLUE,lw:3,a:c2,dash:[10,7]});
  ['東京で、無人の商用タクシーを目指す','3社が合意（令和8年9月15日）','報道：小規模から、約100台規模へ'].forEach((l,i)=>txt(l,630,420+i*38,i?19:22,i?INK:BLUE,{w:i?700:900,a:c2}));
  txt('すでに数十台が試験走行しているとされる',630,533,16,DIM,{w:700,a:c2});
  const c3=seg(u,6,6.8);rr(900,380,320,150,16,{fill:'rgba(8,16,30,.9)',stroke:BLUE,lw:3,a:c3,dash:[10,7]});txt('政府の目標',1060,420,22,BLUE,{w:900,a:c3});txt('自動運転サービス車両',1060,462,19,INK,{w:700,a:c3});txt('1万台',1060,500,26,INK,{w:900,a:c3});
  if(u>8.2)pill('「目指す」は、運行の開始ではない',640,598,RED,{a:seg(u,8.2,8.9),size:26});
  if(u>9.6)txt('実現するか、いつかは、この講座では述べない',640,634,18,INK,{w:700,a:seg(u,9.6,10.2)})},'cool');
cap(.5,5.6,'東京では、3社が、無人の商用タクシーを、令和9年中に目指すことで合意した。');cap(6,10.6,'政府は、2030年度に1万台の目標。どちらも計画で、まだ運行の開始ではない。');ev(3.4,'tick');ev(5.8,'tick');ev(8.2,'ding');

// ---- 6 sensors ----
scene(16,'センサーの得意と不得意',TAGZ,(u,d,t)=>{bgPlant(t);
  const wet=ease(seg(u,9.2,10.6));
  txt(wet<.5?'晴れた日':'雨・雪・霧・強い光のとき',380,95,26,wet<.5?INK:RED,{w:900,a:seg(u,.2,.8)});
  const cx=290,cy=400,fx=cx+104;
  const R=[['カメラ',BLUE,'標識・車線・物体の認識。色が分かる','夜、まぶしい光、霧、雨、雪'],['ミリ波レーダー',GOLD,'雨・霧・雪に強い。相手の速度','止まったもの、細かい形'],['LiDAR（レーザー）',TEAL,'距離が正確。立体の地図。明るさ不問','霧・雨・雪の粒で、光が散る'],['超音波センサー',GREEN,'近くで正確で、安い','遠くでは、音が弱くなる']];
  const T=[1.2,3.4,5.6,7.8];const act=i=>seg(u,T[i],T[i]+.6);
  const lr=180-60*wet;
  ring(cx+30,cy,lr,TEAL,act(2)*(.5+.5*Math.sin(t*3)*.3)+.0,3);circ(cx+30,cy,lr,TEAL,{a:act(2)*.07});
  adCone(fx,cy-26,230-30*wet,32,GOLD,act(1));
  adCone(fx-10,cy-50,180-70*wet,90,BLUE,act(0)*(1-.35*wet));
  x.save();x.globalAlpha*=act(3);x.strokeStyle=GREEN;x.lineWidth=3;x.beginPath();x.ellipse(cx+20,cy+10,170,78,0,0,7);x.stroke();x.restore();
  adCar(cx,cy+60,.8,{chip:false});
  if(wet>0)for(let i=0;i<90;i++){const rx=40+rnd(i)*620,ry=(110+((rnd(i+9)*500+t*420)%500)),ln=16;line(rx,ry,rx-5,ry+ln,'#9fb6d9',2,{a:wet*.55})}
  adCar(cx,cy+60,.8,{chip:false,a:wet>0?wet*.6:0});
  R.forEach((r,i)=>{const a=out(seg(u,T[i]-.4,T[i]+.4)),py=120+i*118,hot=act(i)>0&&seg(u,T[i]+2.1,T[i]+2.5)<1;
    rr(730,py,510,108,14,{fill:'rgba(8,16,30,.94)',stroke:r[1],lw:hot?4:2.5,a,glow:hot?r[1]:null,blur:12});circ(752,py+24,7,r[1],{a});txt(r[0],772,py+24,22,r[1],{al:'left',w:900,a});
    txt('○ '+r[2],754,py+60,17,GREEN,{al:'left',w:700,a});txt('× '+r[3],754,py+88,17,RED,{al:'left',w:700,a:a*seg(u,T[i]+1,T[i]+1.6)})});
  const f=seg(u,12.3,13)*(1-seg(u,14.4,15));if(f>0)pill('センサーフュージョン：弱点を補うために、組み合わせる',640,616,GOLD,{a:f,size:22});
  const g=seg(u,14.8,15.4);if(g>0)pill('センサーは、見る道具。判断の性能は、確かめていない',640,616,BLUE,{a:g,size:22});
  adNote(seg(u,2,3))},'cool');
cap(.5,8.4,'カメラ、レーダー、LiDAR、超音波。センサーは、それぞれ、得意なことと不得意なことがある。');cap(9,15.4,'雨や雪、霧、強い光は弱点になる。そこで、センサーを組み合わせる。見たあとの判断は、ソフトの役目。');ev(1.2,'tick');ev(3.4,'tick');ev(5.6,'tick');ev(7.8,'tick');ev(9.4,'alarm');ev(12.4,'ok');

// ---- 7 speed ----
scene(11,'速度と致死率',TAGM,(u,d,t)=>{bgPlant(t);
  txt('生活道路で、ぶつかったときの速度と、死亡事故の確率',350,80,23,INK,{w:900,a:seg(u,.2,.8)});adChip('事実：令和2年のデータ',350,122,TEAL,seg(u,.2,.8),15);
  axes(90,520,520,340,'','',seg(u,.2,.8));
  const b1=ease(seg(u,1,2.4)),b2=ease(seg(u,2.6,4.4));
  if(b1>.03)rr(150,520-52*b1,130,52*b1,6,{fill:'rgba(92,195,199,.35)',stroke:TEAL,lw:3});if(b2>.03)rr(370,520-260*b2,130,260*b2,6,{fill:'rgba(240,117,106,.35)',stroke:RED,lw:3});
  txt('時速30km以下',215,555,20,INK,{w:700,a:seg(u,1,1.6)});txt('時速30km超',435,555,20,INK,{w:700,a:seg(u,2.6,3.2)});
  txt('0.34%',215,520-52*b1-22,28,TEAL,{w:900,a:seg(u,1.8,2.4)});txt('1.70%',435,520-260*b2-22,28,RED,{w:900,a:seg(u,4,4.5)});
  txt('約5分の1',325,240,22,GOLD,{w:900,a:seg(u,4.6,5.2)});
  txt('計算のしかたは、資料に書かれていない',350,600,17,DIM,{w:700,a:seg(u,5.2,5.8)});
  const c1=seg(u,5.6,6.4);rr(660,130,570,170,18,{fill:'rgba(8,16,30,.94)',stroke:ADB,lw:3,a:c1,glow:ADB,blur:12});adChip('筆者の信念',760,130,ADB,c1,15);
  txt('「速度が高いほど、',945,185,24,INK,{w:900,a:c1});txt('致死率は上がるのだから」',945,222,24,INK,{w:900,a:c1});txt('→ この部分は、資料である程度確かめられる',945,268,18,GREEN,{w:700,a:seg(u,6.8,7.4)});
  const c2=seg(u,8,8.8);rr(660,350,570,200,18,{fill:'rgba(8,16,30,.94)',stroke:ADB,lw:3,a:c2,dash:[10,7]});adChip('筆者の信念',760,350,ADB,c2,15);
  txt('「人よりも、ロボットのほうが、',945,405,24,INK,{w:900,a:c2});txt('事故を起こさなそうだ」',945,442,24,INK,{w:900,a:c2});txt('こちらは、事実でも予測でもなく、信念',945,494,19,ADB,{w:900,a:seg(u,8.8,9.4)});
  txt('資料ごとに、数え方が違う',945,526,16,DIM,{w:700,a:seg(u,9.2,9.8)})},'deep');
cap(.5,6,'生活道路では、時速30kmを超えると、死亡事故の確率が上がる。0.34%が1.70%に。');cap(6.4,10.6,'信念のうち、速度の部分は確かめられる。ロボットは事故が少なそうだ、は信念のまま。');ev(2.4,'tick');ev(4.4,'up');ev(8,'tick');

// ---- 8 safety data ----
scene(14,'自動運転タクシーの安全のデータ',TAGD,(u,d,t)=>{bgPlant(t);
  txt('米国の、一部の都市・条件の中での結果',640,66,24,INK,{w:900,a:seg(u,.2,.8)});
  const P=[[50,'事業者自身の公表（2026年6月まで）',GOLD,[['重いけが以上の事故',95],['けがのあった事故',82]],['比べる基準は、同社がつくった','一般道だけ。雪がほとんど降らない地域','死亡事故は、距離が足りず別に出せない']],[650,'第三者の分析（令和8年7月23日の発表）',TEAL,[['警察に届け出られそうな事故',68],['けがのあった事故',81]],['都市による差が大きい：35%少ない〜4%多い','サンプルは小さい','大きく広がったとき、監視には足りない']]];
  P.forEach((p,i)=>{const a=out(seg(u,.6+i*.8,1.3+i*.8));rr(p[0],100,580,372,16,{fill:'rgba(8,16,30,.94)',stroke:p[2],lw:3,a});txt(p[1],p[0]+290,136,22,p[2],{w:900,a});
    p[3].forEach((b,j)=>adBar(p[0]+30,214+j*72,520,b[1],p[2],b[0],a*seg(u,2+i*2.4+j*.5,2.5+i*2.4+j*.5),ease(seg(u,2.4+i*2.4+j*.5,3.6+i*2.4+j*.5))));
    line(p[0]+24,335,p[0]+556,335,'rgba(147,160,181,.35)',2,{a:a*seg(u,6.4,7)});
    txt('比べ方の限界',p[0]+34,358,17,RED,{al:'left',w:900,a:seg(u,6.4,7)});
    p[4].forEach((l,j)=>txt('・'+l,p[0]+34,386+j*26,16,INK,{al:'left',w:700,a:seg(u,6.8+i*1.2+j*.3,7.4+i*1.2+j*.3)}))});
  const c=seg(u,10.2,11);pill('当局が調べた事例もある：無人の運行の許可の停止、リコール後の調査',640,530,RED,{a:c,size:19});
  if(u>11.8)pill('事故が少ない、は、走った地域と条件の中での結果',640,582,GOLD,{a:seg(u,11.8,12.5),size:24});
  txt('事業者自身のデータと、第三者の分析を、区別して読む',640,624,19,INK,{w:700,a:seg(u,12.6,13.3)})},'tense');
cap(.5,6,'事業者の公表では、人の基準より事故が少ない。第三者の分析でも、少ないという結果だった。');cap(6.4,13.6,'ただし、条件に限りがある。当局が調べた事例もある。どこでも成り立つとは限らない。');ev(2.6,'tick');ev(5,'tick');ev(7,'tick');ev(10.3,'alarm');

// ---- 9 summary ----
scene(12,'まとめ：分けて読む',TAGJ,(u,d,t)=>{bgPlant(t);
  const C=[['確かめられていること',TEAL,['速度が高いほど、死亡事故の確率は上がる','AEBのある車は、追突する事故が少ない分析','（観察による比較。ほかの要因は除ききれない）']],['事業者や第三者が示していること',BLUE,['限られた地域・条件では、無人タクシーの','事故が、人の基準より少ない','（条件に限りがあり、都市による差もある）']],['まだ分かっていないこと',RED,['雪の道、高速道路、大きな規模での安全','死亡事故での、人との比較','日本の道での実績（公表データは未確認）']],['筆者の信念',ADB,['「人よりも、ロボットのほうが、','事故を起こさなそうだ」','事実でも予測でもない。事実の根拠にならない']]];
  C.forEach((c,i)=>{const a=out(seg(u,.5+i*1.5,1.2+i*1.5)),px=60+(i%2)*600,py=70+Math.floor(i/2)*210;rr(px,py,560,190,16,{fill:'rgba(8,16,30,.94)',stroke:c[1],lw:3,a,dash:i===3?[10,7]:null});txt(c[0],px+30,py+34,25,c[1],{al:'left',w:900,a});c[2].forEach((l,j)=>txt(l,px+30,py+82+j*34,18,INK,{al:'left',w:700,a}))});
  const e=seg(u,7.4,8.2);pill('この講座の整理：人の役割は、乗る位置から、見守る位置などに移る可能性がある',640,520,GREEN,{a:e,size:20});txt('予測ではない。どの役割が、いつまで残るかは、述べない。',640,562,18,INK,{w:700,a:seg(u,8.4,9)});
  if(u>9.6)pill('「安全だ」とも「安全ではない」とも、言い切らない',640,612,GOLD,{a:seg(u,9.6,10.3),size:24})},'bright');
cap(.5,6.8,'確かめられたこと、事業者や第三者が示したこと、まだ分からないこと、そして筆者の信念。');cap(7.2,11.6,'この章は、自動運転が安全かどうかを、言い切らない。転職や就業の判断の材料でもない。');ev(1,'tick');ev(2.5,'tick');ev(4,'tick');ev(5.5,'tick');ev(9.6,'ding');

// ---- 10 end ----
scene(7,'',TAGA,(u,d,t)=>{endcard(u,t,'信念と事実を、混ぜない。','自動運転で仕事はどう変わるか：計画と運行も、分けて読む')},'bright');
cap(.8,6.5,'信念、事実、計画。この3つを分けて読むことが、これからを考える、第一歩になる。');ev(2,'big');
