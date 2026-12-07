const TAGF=['事実 ・ 法令と公的資料',TEAL],TAGN=['新しい制度',GOLD];
// ---- 部品（ht = hire-taxi）----
const HT_GY=480;
function htCar(px,gy,s,a=1,lights=0){x.save();x.translate(px,gy);x.scale(s,s);car(0,0,{a,chip:false,lights});x.restore()}
function htOffice(px,col,a=1){const gy=HT_GY;rr(px-80,gy-170,160,170,8,{fill:'rgba(8,16,30,.95)',stroke:col,lw:3,a,glow:col,blur:12});for(let i=0;i<3;i++)for(let j=0;j<3;j++)rr(px-58+j*42,gy-148+i*38,26,22,3,{fill:col,a:a*.35});rr(px-16,gy-52,32,52,3,{fill:'rgba(8,16,30,.95)',stroke:col,lw:2.5,a})}
function htStand(px,col,a=1){const gy=HT_GY;line(px,gy,px,gy-170,col,5,{a});rr(px-60,gy-210,120,48,8,{fill:'rgba(8,16,30,.95)',stroke:col,lw:3,a,glow:col,blur:10});txt('乗り場',px,gy-186,22,col,{w:900,a})}
function htLamp(px,col,a=1){const gy=HT_GY;line(px,gy,px,gy-190,col,5,{a});line(px,gy-190,px+44,gy-190,col,5,{a});circ(px+44,gy-180,9,col,{a,glow:col})}
function htPlace(k,px,on,a=1){const col=on?GOLD:'#4a5568';if(k==='office')htOffice(px,col,a);else if(k==='stand')htStand(px,col,a);else htLamp(px,col,a);
  txt(k==='office'?'営業所':k==='stand'?'乗り場':'街頭',px,HT_GY+36,22,on?GOLD:DIM,{w:900,a})}
function htGround(a=1){line(60,HT_GY,1220,HT_GY,'rgba(147,160,181,.55)',3,{a})}
function htBox(px,py,w,h,label,sub,col,a=1,glow=0){rr(px,py,w,h,14,{fill:'rgba(8,16,30,.95)',stroke:col,lw:3,a,glow:glow?col:null,blur:16});txt(label,px+w/2,py+(sub?h*.36:h/2),24,col,{w:900,a});if(sub)txt(sub,px+w/2,py+h*.72,16,INK,{w:700,a})}

// 1 題
scene(6,'',TAGF,(u,d,t)=>{bgRoad(t);const a=seg(u,.4,1.2);htCar(420+Math.sin(t)*10,600,.9,a,1);htCar(900-Math.sin(t)*10,600,.9,a);
  title('タクシーとハイヤーのちがい','どこで注文を受けるか',seg(u,.6,1.6),{y:210,size:66,k:'TAXI, HIRE CAR AND RIDE-HAILING'})},'warm');
cap(1,5.6,'タクシー、ハイヤー、配車アプリ、新しい制度。何がちがうのかを、注文を受ける場所から整理しよう。');ev(.6,'ding');

// 2 同じ事業の中の 2 つの形
scene(11,'同じ事業の中の、2 つの形',TAGF,(u,d,t)=>{bgPlant(t);
  const a=out(seg(u,.5,1.3));rr(120,130,1040,330,24,{fill:'rgba(8,16,30,.7)',stroke:GOLD,lw:3,a,glow:GOLD,blur:14});
  txt('一般乗用旅客自動車運送事業（ハイヤー・タクシー）',640,166,26,GOLD,{w:900,a});
  const b=out(seg(u,2.4,3.2)),b2=out(seg(u,3.6,4.4));htBox(180,215,400,200,'','',TEAL,b,1);htBox(700,215,400,200,'','',BLUE,b2,1);txt('ハイヤー',380,250,30,TEAL,{w:900,a:b});txt('タクシー',900,250,30,BLUE,{w:900,a:b2});
  htCar(380,395,.55,b);htCar(900,395,.55,seg(u,3.6,4.4));
  txt('＝',640,315,52,GOLD,{w:900,a:seg(u,5.2,6),glow:GOLD});
  txt('法律上は、同じ種類の事業',640,500,28,INK,{w:900,a:seg(u,5.4,6.2),glow:GOLD});
  txt('1 個の契約により、乗車定員 11 人未満の自動車を貸し切って旅客を運送する事業',640,556,18,INK,{w:700,a:seg(u,7.4,8.2)});txt('（国土交通省 北海道運輸局のページの説明）',640,588,16,DIM,{w:700,a:seg(u,7.8,8.6)})},'cool');
cap(.5,5.6,'道路運送法は、旅客を運ぶ事業を種類に分けている。ハイヤーとタクシーは、法律上は同じ種類の事業だ。');cap(6,10.4,'ちがいは、別の法律の定義にある。それは、運送の「引受け」をどこで行うかだ。');ev(2.4,'tick');ev(3.6,'tick');ev(5.4,'ok');

// 3 引受けとは
scene(11,'「引受け」とは',TAGF,(u,d,t)=>{bgPlant(t);
  person(200,380,'お客さん',TEAL,seg(u,.4,1));htBox(880,250,300,260,'事業者','',GOLD,seg(u,.6,1.4),1);htCar(1030,490,.5,seg(u,.8,1.4));
  const P=[[290,370],[870,370]];
  if(u>1.8&&u<4.6){const p=seg(u,1.8,4.4);const q=along(P,ease(p));circ(q[0],q[1],9,TEAL,{glow:TEAL,blur:20});pill('申し込み',q[0],q[1]-34,TEAL,{size:18})}
  if(u>5.2&&u<8){const p=seg(u,5.2,7.8);const q=along([P[1],P[0]],ease(p));circ(q[0],q[1],9,GOLD,{glow:GOLD,blur:20});pill('運ぶ約束',q[0],q[1]-34,GOLD,{size:18})}
  line(290,370,870,370,'rgba(147,160,181,.4)',3,{dash:[3,9]});
  const b=seg(u,8,8.8);banner('引受け ＝ 申し込みを受けて、運ぶ約束をすること',GOLD,b,590,26);
  txt('この約束をどこで行うかが、ハイヤーとタクシーを分ける',640,150,24,INK,{w:900,a:seg(u,8.8,9.6),glow:GOLD})},'road');
cap(.5,5.6,'お客さんが、運んでほしいと申し込む。事業者がそれを受けて、運ぶ約束をする。');cap(6,10.4,'これが引受けだ。ハイヤーの定義は、運送の引受けが営業所のみで行われるもの、となっている。');ev(1.8,'whoosh');ev(5.2,'whoosh');ev(8,'ok');

// 4 ハイヤー
scene(11,'ハイヤー ＝ 引受けは営業所のみ',TAGF,(u,d,t)=>{bgPlant(t);htGround();
  const X={office:230,stand:640,street:1050};['office','stand','street'].forEach(k=>htPlace(k,X[k],k==='office'&&u>1.4,seg(u,.3,.9)));
  const a=seg(u,2,2.8);person(110,HT_GY-72,'お客さん',TEAL,a);
  if(u>2.8&&u<5){const q=along([[150,HT_GY-80],[200,HT_GY-80]],ease(seg(u,2.8,4.6)));circ(q[0],q[1],8,TEAL,{glow:TEAL});pill('予約',q[0]+10,q[1]-36,TEAL,{size:17})}
  check(230,HT_GY-210,46,GREEN,seg(u,5,5.6));txt('引受け',230,HT_GY-252,22,GREEN,{w:900,a:seg(u,5,5.6)});
  const b=seg(u,6.4,7);person(720,HT_GY-72,'',DIM,b*.8);person(985,HT_GY-72,'',DIM,b*.8);
  for(const px of[640,1050]){line(px-26,HT_GY-240,px+26,HT_GY-290,RED,6,{a:b});line(px-26,HT_GY-290,px+26,HT_GY-240,RED,6,{a:b})}
  pill('ここでは引き受けない',845,HT_GY-340,RED,{a:b,size:19});
  pill('ハイヤーは、営業所で予約を受ける',640,640,TEAL,{a:seg(u,8.2,8.8),size:22})},'road');
cap(.5,5.6,'ハイヤーは、営業所で予約を受ける。お客さんと、運ぶ約束をするのは営業所だ。');cap(6,10.4,'乗り場や街頭では、引き受けない。引受けが営業所のみ、というのがハイヤーの定義だ。');ev(2.8,'whoosh');ev(5,'ok');ev(6.4,'no');

// 5 タクシー
scene(11,'タクシー ＝ 営業所のほかにも',TAGF,(u,d,t)=>{bgPlant(t);htGround();
  const X={office:230,stand:640,street:1050};['office','stand','street'].forEach(k=>htPlace(k,X[k],u>1.4,seg(u,.3,.9)));
  const a=seg(u,1.6,2.4);person(110,HT_GY-72,'お客さん',TEAL,a);
  htCar(520,HT_GY,.5,seg(u,2.4,3));
  person(740,HT_GY-72,'お客さん',TEAL,seg(u,3.6,4.2));
  person(960,HT_GY-72,'お客さん',TEAL,seg(u,5.4,6));line(978,HT_GY-84,1004,HT_GY-136,TEAL,5,{a:seg(u,5.8,6.4)});
  [[230,1.8],[640,4,],[1050,6]].forEach(k=>{check(k[0],HT_GY-270,46,GREEN,seg(u,k[1]+1,k[1]+1.6));txt('引受け',k[0],HT_GY-310,22,GREEN,{w:900,a:seg(u,k[1]+1,k[1]+1.6)})});
  pill('タクシーは、街頭や乗り場でもお客さんを乗せる',640,640,BLUE,{a:seg(u,8,8.8),size:22})},'bright');
cap(.5,5.6,'タクシーは、営業所のほかにも、乗り場でお客さんを乗せる。');cap(6,10.4,'街頭でも乗せる。ハイヤーとのちがいは、この「引受けの場所」にある。');ev(2.8,'tick');ev(5,'ok');ev(7,'ok');

// 6 配車アプリ
scene(12,'配車アプリ ＝ 呼び出しの窓口',TAGF,(u,d,t)=>{bgPlant(t);
  const y=250;person(120,y+30,'お客さん',TEAL,seg(u,.4,1));
  htBox(300,y-60,280,140,'配車アプリ','呼び出しの窓口',BLUE,seg(u,1.4,2.2),1);
  const e=seg(u,5,5.8);htBox(740,y-60,300,140,'許可を受けた事業者','道路運送法の許可',GOLD,seg(u,2.8,3.6),e>0?1:0);
  htCar(1170,y+70,.5,seg(u,3.6,4.2));
  const L=[[190,y+10,295,y+10],[585,y+10,735,y+10],[1045,y+10,1100,y+10]];L.forEach((l,i)=>arrow(l[0],l[1],l[2],l[3],DIM,{a:seg(u,1.4+i*1.4,2.2+i*1.4),lw:4}));
  if(u>6){const q=along([[190,y+10],[740,y+10],[1100,y+10]],ease(seg(u,6,8.6)));circ(q[0],q[1],9,TEAL,{glow:TEAL,blur:20})}
  pill('提携',662,y-92,BLUE,{a:seg(u,4.2,4.8),size:18});
  pill('運ぶのは、許可を受けた事業者',890,y+134,GOLD,{a:e,size:20});
  const f=seg(u,8.6,9.4);card(200,440,880,140,DIM,f,0);txt('海外で生まれたサービスも、日本では、許可を受けた事業者と',640,490,22,INK,{w:900,a:f});txt('提携する形で動いている',640,526,22,INK,{w:900,a:f});txt('配車アプリを運営する会社の位置づけは、制度の議論の対象',640,562,16,DIM,{w:700,a:seg(u,10,10.6)})},'cool');
cap(.5,6,'配車アプリは、日本では、お客さんが事業者の車を呼ぶための窓口だ。');cap(6.3,11.5,'運ぶのは、許可を受けた事業者。海外で生まれたサービスも、日本では事業者と提携する形で動いている。');ev(1.4,'tick');ev(2.8,'tick');ev(6,'whoosh');

// 7 自家用車活用事業（新しい制度）
scene(12,'自家用車活用事業 ＝ 日本版ライドシェア',TAGN,(u,d,t)=>{bgPlant(t);
  txt('道路運送法 第 78 条第 3 号に基づく制度（日本版ライドシェアとも呼ばれる）',640,126,22,INK,{w:900,a:seg(u,.4,1.2)});
  const ty=210;line(200,ty,1080,ty,DIM,3,{a:seg(u,1,1.6)});
  const A=seg(u,1.8,2.6),B=seg(u,4,4.8);circ(360,ty,12,GOLD,{a:A,glow:GOLD});txt('令和 6 年（2024 年）3 月',360,ty-44,20,GOLD,{w:900,a:A});txt('制度ができる',360,ty+40,20,INK,{w:700,a:A});
  circ(920,ty,12,GREEN,{a:B,glow:GREEN});txt('同年 4 月',920,ty-44,20,GREEN,{w:900,a:B});txt('運送が始まる',920,ty+40,20,INK,{w:700,a:B});arrow(380,ty,900,ty,GOLD,{a:seg(u,3.2,4),lw:3});
  txt('「配車アプリが普及している交通圏」とされる 12 地域',640,320,22,BLUE,{w:900,a:seg(u,5.4,6.2)});
  const Z=['東京','横浜','名古屋','京都','札幌','仙台','さいたま','千葉','大阪','神戸','広島','福岡'];Z.forEach((z,i)=>{const a=out(seg(u,6.2+i*.18,6.7+i*.18)),px=200+(i%6)*176,py=380+Math.floor(i/6)*74;rr(px-70,py-26,140,52,26,{fill:'rgba(8,16,30,.95)',stroke:BLUE,lw:2.5,a});txt(z,px,py+1,22,INK,{w:900,a})});
  txt('そのほかの地域でも、都道府県のタクシー協会・事業者・自治体などの申出に基づいて行われる',640,580,18,INK,{w:700,a:seg(u,9.6,10.4)})},'bright');
cap(.5,5.6,'自家用車活用事業は、日本版ライドシェアとも呼ばれる制度。2024年3月にできて、4月から運送が始まった。');cap(5.9,11.5,'配車アプリが普及している12の地域がまず対象。ほかの地域でも、申出に基づいて行われる。');ev(1.8,'tick');ev(4,'ok');ev(6.4,'whoosh');

// 8 運行の責任
scene(12,'責任を持つのは、タクシー事業者',TAGN,(u,d,t)=>{bgPlant(t);
  htCar(330,430,.9,seg(u,.4,1.2));txt('自家用車を使い、一般のドライバーが運転する',330,480,19,INK,{w:700,a:seg(u,1.2,2)});
  htBox(700,130,480,120,'タクシー事業者','事業の主体',GOLD,seg(u,2.6,3.4),1);
  const c1=seg(u,4.2,5),c2=seg(u,5.4,6.2);
  arrow(850,255,800,320,GOLD,{a:c1,lw:3});arrow(1030,255,1080,320,GOLD,{a:c2,lw:3});
  htBox(640,326,320,100,'運行管理','',TEAL,c1);htBox(1000,326,200,100,'車両整備管理','',TEAL,c2);txt('タクシーと同等の水準で行う',930,470,22,INK,{w:900,a:seg(u,6.4,7.2),glow:TEAL});
  line(500,350,640,200,GOLD,3,{a:seg(u,2.6,3.6),dash:[3,9]});
  card(560,520,640,76,DIM,seg(u,8.2,9),0);txt('令和 6 年 4 月時点の許可基準：タクシー事業の許可を受けていることが条件',880,558,18,INK,{w:700,a:seg(u,8.2,9)});
  pill('制度は見直されている（雨天・酷暑・イベント時の供給の拡充など）',640,648,GOLD,{a:seg(u,10,10.6),size:17})},'warm');
cap(.5,5.6,'自家用車を使い、一般のドライバーが運転する。それでも、運行の責任はタクシー事業者が持つ。');cap(5.9,11.5,'運行管理と車両整備管理は、タクシーと同等の水準。事業の主体は、タクシー事業者だ。');ev(2.6,'tick');ev(4.2,'ok');ev(5.4,'ok');

// 9 まとめ
scene(12,'まとめ',TAGF,(u,d,t)=>{bgPlant(t);
  const C=[['ハイヤーとタクシー','法律上は同じ事業。分けるのは「引受けの場所」（営業所のみ、か、営業所のほかにも、か）',TEAL],['配車アプリ','呼び出しの窓口。運ぶのは、許可を受けた事業者',BLUE],['自家用車活用事業','2024 年 4 月から運送。事業の主体は、タクシー事業者',GOLD]];
  C.forEach((c,i)=>{const a=out(seg(u,.6+i*2.2,1.4+i*2.2)),py=120+i*118;card(100,py,1080,98,c[2],a,0);txt(c[0],140,py+34,25,c[2],{al:'left',w:900,a});txt(c[1],140,py+70,18,INK,{al:'left',w:700,a})});
  txt('「ライドシェア」という言葉は、国や場面で意味が違う。ここでは、日本の自家用車活用事業のこと',640,520,19,INK,{w:700,a:seg(u,7.4,8.2)});
  txt('制度は変わりやすい。利用や就業を考えるときは、最新の資料で確かめる',640,570,22,INK,{w:900,a:seg(u,9.4,10.2),glow:GOLD})},'bright');
cap(.5,6,'ハイヤーとタクシーは同じ事業。配車アプリは窓口。自家用車活用事業の主体は、タクシー事業者だ。');cap(6.3,11.5,'ライドシェアという言葉は、国や場面で意味が違う。制度は変わるので、最新の資料で確かめよう。');ev(.6,'ok');ev(2.8,'ok');ev(5,'ok');

scene(7,'',TAGF,(u,d,t)=>{endcard(u,t,'注文を受ける場所で、分ける。','タクシーとハイヤーのちがい：制度は、最新の資料で確かめる')},'bright');
cap(.8,6.5,'どこで引き受けるのか。その一点を押さえると、新しい制度の位置づけも見えてくる。');ev(2,'big');
