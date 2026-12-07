// 料金の仕組み（講座 hire ch06）：距離制・時間距離併用・迎車回送・事前確定・変動運賃・ハイヤーの時間制と規制の違い・体験記
const TQ=['HOW THE FARE WORKS',GOLD],TQL=['事実 ・ 国の制度',TEAL],TQX=['体験記（筆者の体験）',GOLD2];
const TQ_P='#8fb4f5';
function tqHead(s,a){txt(s,640,88,30,INK,{w:900,a})}
function tqBadge(s,col,a){const w=tw(s,17,900)+30;rr(1244-w,66,w,40,20,{fill:'rgba(6,12,24,.92)',stroke:col,lw:2.5,a});txt(s,1244-w/2,87,17,col,{w:900,a})}
function tqNote(a=1){txt('数字は説明用のイメージ',1244,622,14,DIM,{al:'right',w:700,a})}
function tqCar(cx,gy,sc,o={}){x.save();x.translate(cx,gy);x.scale(sc,sc);car(0,0,Object.assign({chip:false},o));x.restore()}
function tqPin(px,py,col,a=1){x.save();x.globalAlpha*=a;x.fillStyle=col;x.shadowColor=col;x.shadowBlur=12;x.beginPath();x.arc(px,py-30,13,Math.PI*.82,Math.PI*2.18);x.lineTo(px,py);x.closePath();x.fill();x.shadowBlur=0;x.fillStyle='#0a1526';x.beginPath();x.arc(px,py-30,5,0,7);x.fill();x.restore()}
function tqRoad(y,off,a=1,x1=70,x2=1210){line(x1,y,x2,y,'rgba(147,160,181,.5)',3,{a});for(let i=-1;i<14;i++){const px=i*90-(off%90)+30;if(px>x1+10&&px+44<x2-10)line(px,y+16,px+44,y+16,'rgba(245,241,227,.3)',4,{a})}}
// メーター：lit = 0..1（点灯した目盛りの割合）、cover = 0..1（カバー）
function tqMeter(px,py,w,h,lit,a,cover=0){rr(px,py,w,h,14,{fill:'rgba(8,16,30,.96)',stroke:GOLD,lw:3,a,glow:GOLD,blur:12});txt('運賃',px+34,py+22,16,GOLD2,{w:900,a});
  const n=10;for(let i=0;i<n;i++){const on=lit>(i+.5)/n;rr(px+18+i*((w-36)/n),py+40,(w-36)/n-5,h-62,4,{fill:on?GOLD:'#253044',a,glow:on?GOLD:null,blur:8})}
  if(cover>0){const cw=w*cover;rr(px,py,cw,h,14,{fill:'#1b2434',stroke:RED,lw:3,a});if(cover>.9)txt('貸切',px+w/2,py+h/2+2,34,RED,{w:900,a})}}
function tqStairs(x0,y0,xmax,L0,run0,run,rise){const P=[[x0,y0],[x0,y0-L0]];let px=x0,py=y0-L0,first=true;while(px<xmax){const r=first?run0:run;const nx=Math.min(px+r,xmax);P.push([nx,py]);px=nx;if(px>=xmax)break;py-=rise;P.push([px,py]);first=false}return P}

scene(6,'',TQ,(u,d,t)=>{bgPlant(t);const L=.35+.35*Math.abs(Math.sin(t*.8));tqMeter(430,330,420,150,L*seg(u,.4,1.2)+.0,seg(u,.2,.8));
  title('料金の仕組み','距離・時間・迎車・事前確定',seg(u,.6,1.6),{y:150,size:72})},'warm');
cap(.8,5.6,'運賃は、どうやって決まるのか。距離、時間、迎車、そして乗る前に決まる運賃。');ev(.7,'ding');

scene(12,'距離制運賃：走った距離で決まる',TQL,(u,d,t)=>{bgPlant(t);tqHead('距離制運賃：初乗運賃と加算運賃',seg(u,.2,.8));
  const p=ease(seg(u,2,9.4)),a0=seg(u,.4,1);tqRoad(340,p*1500,a0);tqPin(120,340,TEAL,a0);tqPin(1170,340,RED,a0);txt('乗った地点',120,392,17,TEAL,{w:900,a:a0});txt('降りた地点',1170,392,17,RED,{w:900,a:a0});
  tqCar(270+p*730,340,.72,{a:a0});
  const X0=200,Y0=596,Wd=860;axes(X0,Y0,Wd,180,'走った距離','運賃',seg(u,.8,1.4));
  const P=tqStairs(X0,Y0,X0+Wd*p,70,130,64,9);if(p>0){path(P,1,GOLD,5,{glow:GOLD})}
  const e=P[P.length-1];if(p>0)circ(e[0],e[1],7,'#fff',{glow:GOLD});
  const a1=seg(u,3,3.6);if(a1>0){line(X0,Y0-100,X0+130,Y0-100,GOLD2,2,{a:a1});txt('初乗運賃',X0+65,Y0-118,19,GOLD2,{w:900,a:a1})}
  txt('そのあとは、距離に応じて加算運賃が積み上がる',X0+560,Y0-206,19,GOLD,{w:900,a:seg(u,5.4,6.2)});
  pill('乗った地点から降りた地点までの、実際に走った距離',640,150,TEAL,{a:seg(u,9.8,10.6),size:18});tqNote(seg(u,.8,1.4))},'road');
cap(.5,5.6,'まず、距離制運賃。初乗運賃と加算運賃を定めたもの。');cap(5.8,11.4,'乗った地点から降りた地点まで、実際に走った距離に応じて、運賃が決まる。');ev(2,'blip');ev(3,'tick');for(let i=0;i<5;i++)ev(5.4+i*.9,'blip');

scene(12,'時間距離併用制運賃：渋滞でも積み上がる',TQL,(u,d,t)=>{bgPlant(t);tqHead('時間距離併用制運賃',seg(u,.2,.8));
  const tau=seg(u,1.6,11),D=tau<.35?tau:tau<.75?.35:.35+(tau-.75),F=.12+.6*D+.55*Math.min(Math.max(tau-.35,0),.4),jam=tau>.35&&tau<.75,a0=seg(u,.4,1);
  tqRoad(300,D*3200,a0);for(const cx of[310,600,890])tqCar(cx,300,.5,{a:a0,lights:jam?0:.6});if(jam)for(const cx of[310,600,890])circ(cx-72,264,5,RED,{glow:RED,a:.9});
  const X0=200,Y0=596,Wd=860,Hh=190,xx=k=>X0+Wd*k;axes(X0,Y0,Wd,Hh,'時間','',seg(u,.8,1.4));
  rr(xx(.35),Y0-Hh,xx(.4),Hh,0,{fill:'rgba(240,117,106,.13)',a:seg(u,3,3.8)});txt('渋滞：10 km/h を超えない速度以下',(xx(.35)+xx(.75))/2,Y0-Hh-14,17,RED,{w:900,a:seg(u,3,3.8)});
  const fn=(k,f)=>Y0-f(k)*Hh*1.35,Df=k=>k<.35?k:k<.75?.35:.35+(k-.75),Ff=k=>.12+.6*Df(k)+.55*Math.min(Math.max(k-.35,0),.4);
  if(tau>0){curve(px=>fn((px-X0)/Wd,Df),X0,X0+Wd*tau,TEAL,1,4,80);curve(px=>fn((px-X0)/Wd,Ff),X0,X0+Wd*tau,GOLD,1,5,80)}
  txt('走った距離',X0+Wd*tau+14,fn(tau,Df)+16,17,TEAL,{al:'left',w:900,a:seg(u,2,2.6)});txt('運賃',X0+Wd*tau+14,fn(tau,Ff)-12,19,GOLD,{al:'left',w:900,a:seg(u,2,2.6)});
  txt('時間を、距離に換算して、距離制のメーターに加える',640,140,21,GOLD2,{w:900,a:seg(u,4,4.8)});
  txt('渋滞のときも、運賃が積み上がる',640,176,19,INK,{w:700,a:seg(u,7.4,8.2)});tqNote(seg(u,.8,1.4))},'tense');
cap(.5,5.6,'時間距離併用制運賃。速度が10キロ以下になったとき、その時間を距離に換算する。');cap(5.8,11.6,'それを距離制のメーターに加える。渋滞のときも、運賃が積み上がる仕組みだ。');ev(3.2,'tick');ev(7.4,'ok');

scene(14,'迎車回送料金と、事前確定運賃',TQL,(u,d,t)=>{bgPlant(t);tqHead('乗る前に出てくる、2つの料金',seg(u,.2,.8));
  const a0=seg(u,.4,1);card(50,130,590,420,TEAL,a0,0);card(670,130,560,420,GOLD,seg(u,6,6.8),0);
  txt('迎車回送料金',345,166,24,TEAL,{w:900,a:a0});
  tqRoad(360,0,seg(u,.8,1.4),80,610);const p=ease(seg(u,1.4,5));tqCar(170+p*230,360,.42,{a:seg(u,.8,1.4)});
  tqPin(560,360,TEAL,seg(u,.8,1.4));txt('お客さん',560,392,16,TEAL,{w:900,a:seg(u,.8,1.4)});
  if(p>0&&p<1)line(190+p*230,326,540,326,TEAL,3,{dash:[6,8],a:.8});
  pill('回送：お客さんを乗せる前',345,262,TEAL,{a:seg(u,2.4,3.2),size:17});
  txt('お客さんの求めで、乗る地点まで',345,450,18,INK,{w:700,a:seg(u,4.6,5.4)});txt('車を回送するときの料金',345,478,18,INK,{w:700,a:seg(u,4.6,5.4)});
  const b=seg(u,5,5.8);pill('迎車回送料金',345,520,GOLD,{a:b,size:19});
  // phone
  const a1=seg(u,6,6.8);txt('配車アプリ：事前確定運賃',950,166,24,GOLD,{w:900,a:a1});
  rr(790,190,320,340,24,{fill:'rgba(8,16,30,.96)',stroke:DIM,lw:3,a:a1});
  rr(810,214,280,48,10,{stroke:TEAL,lw:2,a:a1});txt('乗る場所',826,238,16,TEAL,{al:'left',w:900,a:a1});rr(810,278,280,48,10,{stroke:RED,lw:2,a:a1});txt('降りる場所',826,302,16,RED,{al:'left',w:900,a:a1});
  const f1=seg(u,7.4,8.2),f2=seg(u,8.4,9.2);rr(930,226,150*f1,24,6,{fill:TEAL,a:.6});rr(930,290,150*f2,24,6,{fill:RED,a:.6});
  const r=seg(u,9.6,10.4);if(r>0){card(810,350,280,150,GOLD,r,0);lockIcon(950,404,50,GOLD,r);txt('運賃が、乗る前に決まる',950,468,19,INK,{w:900,a:r})}
  pill('深夜・早朝の割増などもある。金額は、地域ごとに公示される',640,596,GOLD2,{a:seg(u,11.4,12.2),size:18})},'cool');
cap(.5,5.6,'迎車回送料金は、お客さんの求めで、乗る地点まで車を回送するときの料金。');cap(5.8,10.8,'配車アプリでは、乗る場所と降りる場所を入力すると、乗る前に運賃が決まる。');cap(11,13.6,'この講座では、金額は書かない。地域ごとの公示で確かめる。');ev(2.4,'tick');ev(5,'ok');ev(7.4,'blip');ev(9.6,'ok');

scene(15,'需要に応じて運賃を変える：変動運賃',TQL,(u,d,t)=>{bgPlant(t);tqHead('需要に応じて運賃を変える：事前確定型変動運賃',seg(u,.2,.8));
  const GX0=200,GW=880,GY=420,C=640;
  const act=u<4.2?1:u<9?2:3;
  // gauge range
  let lo=-1,hi=1,lab=['少ないとき：下げる','多いとき：上げる'];if(act===2){lo=-.5;hi=.7}
  const sc=act===3?440:act===2?250:420;
  // act 1
  if(act===1){const a=seg(u,.4,1);
    line(GX0,GY,GX0+GW,GY,DIM,4,{a});arrow(GX0+GW-10,GY,GX0+GW+10,GY,DIM,{a});
    const m=Math.sin(u*1.7),k=.5+.5*m;circ(C+m*400,GY,13,GOLD,{glow:GOLD,a});txt('運賃',C+m*400,GY+38,18,GOLD,{w:900,a});
    txt('需要が少ないとき：下げる',GX0+80,GY-44,19,TEAL,{al:'left',w:900,a});txt('需要が多いとき：上げる',GX0+GW-80,GY-44,19,RED,{al:'right',w:900,a});
    // demand / supply
    const n=Math.round(2+4*k);for(let i=0;i<6;i++)tqPin(380+i*34,260,i<n?RED:'rgba(147,160,181,.3)',a);txt('配車を求める人',470,282,17,RED,{w:900,a});
    for(let i=0;i<3;i++)tqCar(830+i*84,262,.17,{a,chip:false});txt('車',914,282,17,TEAL,{w:900,a});
    pill('配車アプリで需要が集中すると、車が足りなくなる',640,530,GOLD,{a:seg(u,1.4,2.2)*seg(u,4.2,3.6),size:19})}
  // act 2 : 実証実験
  if(act===2){const a=win(u,4.2,9,.5);
    rr(C-210,GY-20,420,40,8,{fill:'rgba(143,211,166,.25)',stroke:GREEN,lw:2.5,a});txt('公定幅（上限〜下限）',C,GY,19,GREEN,{w:900,a});
    rr(C+210,GY-20,160,40,8,{fill:'rgba(240,117,106,.3)',stroke:RED,lw:2.5,a:a*seg(u,5.4,6.2)});rr(C-210-80,GY-20,80,40,8,{fill:'rgba(127,168,245,.3)',stroke:TQ_P,lw:2.5,a:a*seg(u,5.4,6.2)});
    txt('上限から2割増し',C+290,GY-48,19,RED,{w:900,a:a*seg(u,5.8,6.4)});txt('下限から1割引',C-250,GY-48,19,TQ_P,{w:900,a:a*seg(u,5.8,6.4)});
    const mm=Math.sin((u-4.2)*1.5);circ(mm>0?C+mm*370:C+mm*290,GY+62,11,GOLD,{glow:GOLD,a:a*seg(u,6.4,7)});txt('運賃',mm>0?C+mm*370:C+mm*290,GY+92,17,GOLD,{w:900,a:a*seg(u,6.4,7)});
    txt('令和3年（2021年）10月から、東京で実証実験',640,200,24,INK,{w:900,a});txt('配車アプリで呼ぶ場合だけに適用。街で手を挙げる場合には適用しない',640,240,19,GOLD2,{w:700,a:a*seg(u,6.8,7.6)})}
  // act 3 : 制度
  if(act===3){const a=seg(u,9,9.8);
    rr(C-440,GY-16,880,32,8,{fill:'rgba(217,184,74,.14)',stroke:GOLD,lw:2.5,a});line(C,GY-30,C,GY+30,GOLD,3,{a});txt('事前確定運賃',C,GY+56,18,GOLD,{w:900,a});
    txt('5割引',C-440,GY-44,22,TQ_P,{al:'left',w:900,a});txt('5割増',C+440,GY-44,22,RED,{al:'right',w:900,a});
    const m=Math.sin((u-9)*1.6);circ(C+m*400,GY,12,GOLD,{glow:GOLD,a});
    txt('令和5年（2023年）7月1日から施行',640,196,24,INK,{w:900,a});
    pill('この幅の中で、10円単位',640,262,GOLD,{a:seg(u,10.6,11.4),size:19});
    const c=seg(u,11.8,12.6);if(c>0){card(120,500,520,80,TEAL,c,0);txt('モニタリング期間は、最初の事業者が始めてから6か月',380,526,17,INK,{w:700,a:c});txt('実績は、3か月ごとに報告する',380,556,17,GOLD2,{w:700,a:c});
      card(660,500,500,80,TQ_P,c,0);txt('変動運賃の平均額が、原価に基づいて',910,526,17,INK,{w:700,a:c});txt('定めた運賃の幅に収まるようにする',910,556,17,GOLD2,{w:700,a:c})}}},'tense');
cap(.5,4,'配車アプリで需要が集中すると、車が足りなくなる。そこで、需給に応じて運賃を変える考え方がある。');cap(4.4,8.8,'令和3年10月から、東京で実証実験。配車アプリで呼ぶ場合だけに適用された。');cap(9.2,14.6,'令和5年7月1日から制度が施行。事前確定運賃の5割増から5割引の範囲内で、10円単位。');ev(.8,'tick');ev(4.4,'whoosh');ev(9.2,'whoosh');ev(11.8,'ok');

scene(11,'ハイヤーの運賃：時間制',TQL,(u,d,t)=>{bgPlant(t);tqHead('ハイヤーの運賃：時間制運賃が中心',seg(u,.2,.8));
  const a1=seg(u,.6,1.4);card(70,150,300,260,TEAL,a1,0);
  rr(130,200,180,140,6,{fill:'rgba(8,16,30,.9)',stroke:TEAL,lw:2.5,a:a1});for(let i=0;i<3;i++)for(let j=0;j<2;j++)rr(150+i*52,218+j*50,32,30,3,{fill:'rgba(239,221,154,.35)',a:a1});
  txt('営業所',220,372,24,TEAL,{w:900,a:a1});
  arrow(380,280,450,280,DIM,{a:seg(u,2,2.6),lw:4});
  const a2=seg(u,2.4,3.2);card(460,150,300,260,GOLD,a2,0);txt('時間制運賃の',610,200,21,GOLD,{w:900,a:a2});txt('事前の特約',610,232,21,GOLD,{w:900,a:a2});for(let i=0;i<4;i++)line(500,276+i*26,720,276+i*26,'rgba(245,241,227,.4)',3,{a:a2});check(690,360,30,GREEN,seg(u,4,4.6));
  arrow(770,280,840,280,DIM,{a:seg(u,4.8,5.4),lw:4});
  const a3=seg(u,5.2,6);card(850,150,330,260,RED,a3,0);tqMeter(880,200,270,120,.6,a3,seg(u,6,7.2));txt('メーターにカバー',1015,368,19,INK,{w:900,a:seg(u,6.6,7.4)});txt('前面に「貸切」と表示',1015,396,16,GOLD2,{w:700,a:seg(u,6.6,7.4)});
  // clock
  const cx=640,cy=520,R=54,a4=seg(u,7.6,8.4);ring(cx-200,cy,R,'rgba(147,160,181,.7)',a4,3);const an=-Math.PI/2+(u-7.6)*1.6;line(cx-200,cy,cx-200+Math.cos(an)*(R-12),cy+Math.sin(an)*(R-12),GOLD,5,{a:a4});circ(cx-200,cy,6,GOLD,{a:a4});
  txt('時間制：時間をもとにした運賃',cx+90,cy,22,INK,{w:900,a:a4})},'warm');
cap(.5,5.2,'ハイヤーは、時間制運賃が中心。営業所で、時間制運賃の事前の特約があるときに適用する。');cap(5.4,10.6,'契約が時間制のときは、タクシーメーターにカバーをして、前面に「貸切」と表示する。');ev(2.4,'tick');ev(5.2,'tick');ev(6.4,'click');

scene(12,'規制の考え方：タクシーとハイヤー',['事実 ・ 国土交通省の通達',TEAL],(u,d,t)=>{bgPlant(t);tqHead('運賃の規制の考え方は、ちがう',seg(u,.2,.8));
  txt('特定地域・準特定地域の運賃制度で',640,124,17,DIM,{w:700,a:seg(u,.4,1)});
  const L=360,Rt=860,Y1=210,Y2=330,a0=seg(u,.6,1.2);
  line(L,170,L,380,DIM,2.5,{a:a0,dash:[6,8]});line(Rt,170,Rt,380,DIM,2.5,{a:a0,dash:[6,8]});txt('下限運賃',L,158,18,TQ_P,{w:900,a:a0});txt('上限運賃',Rt,158,18,RED,{w:900,a:a0});
  txt('タクシー',200,Y1+28,26,GOLD,{w:900,a:seg(u,1.2,1.8)});rr(L,Y1,(Rt-L)*seg(u,1.8,3.4),56,12,{fill:'rgba(217,184,74,.55)',stroke:GOLD,lw:2.5});txt('上限と下限で範囲を定め、その範囲内で公定幅運賃を設定',(L+Rt)/2,Y1+30,18,INK,{w:900,a:seg(u,3.4,4)});
  txt('ハイヤー',200,Y2+28,26,TEAL,{w:900,a:seg(u,4.6,5.2)});const q=seg(u,5.2,7);rr(L,Y2,(1180-L)*q,56,12,{fill:'rgba(92,195,199,.5)',stroke:TEAL,lw:2.5});if(q>.9)arrow(1150,Y2+28,1200,Y2+28,TEAL,{lw:4});txt('範囲の指定がなく、公定幅運賃は下限運賃以上',(L+1180)/2,Y2+30,18,INK,{w:900,a:seg(u,7,7.6)});
  // 手続の条件
  const a2=seg(u,8.4,9.2);card(120,420,1040,160,GOLD2,a2,0);txt('令和5年6月1日の通達：ハイヤーの運賃改定の手続を始める条件',640,452,20,GOLD2,{w:900,a:a2});
  txt('申請した事業者の車両数の割合',300,520,18,INK,{w:700,a:a2});const sh=seg(u,9.6,10.8);rr(480,500,320,40,8,{stroke:DIM,lw:2,a:a2});rr(480,500,320*.7,40,8,{fill:'rgba(147,160,181,.35)',a:a2*(1-sh*.0)});rr(480,500,320*(.7-.2*ease(sh)),40,8,{fill:GOLD,a:a2*.9});
  txt('7割以上',850,520,22,DIM,{al:'left',w:900,a:a2*(1-sh*.6)});txt('→  5割以上',950,520,24,GOLD,{al:'left',w:900,a:seg(u,10.6,11.4)});tqNote(0)},'cool');
cap(.5,5.8,'運賃の規制の考え方は、タクシーとハイヤーで違う。タクシーは、上限と下限で範囲を定める。');cap(6,10.4,'ハイヤーには範囲の指定がなく、公定幅運賃は下限運賃以上とされている。');cap(10.6,11.8,'手続を始める条件も、ハイヤーだけ7割から5割に。');ev(1.8,'tick');ev(5.2,'tick');ev(9.6,'ok');

scene(12,'体験記：花火の日と、雨の日',TQX,(u,d,t)=>{bgPlant(t);tqHead('筆者の体験での、料金の倍率の一例',seg(u,.2,.8));tqBadge('体験記（筆者の体験）',GOLD2,seg(u,.2,.8));
  const B=540,U=28,X=[200,380,560],H=[1,5,10],C=[DIM,TEAL,GOLD];
  line(150,B,760,B,DIM,2,{a:seg(u,.3,.9)});
  const lab=['ふだん','台風・大雨・電車の遅延','花火の日'],mult=['1','約5倍','約10倍'];
  [0,1,2].forEach(i=>{const s=i===0?seg(u,.6,1.4):i===1?seg(u,4,5.4):seg(u,1.6,3);rr(X[i],B-H[i]*U*out(s),130,H[i]*U*out(s),10,{fill:C[i],a:.9});
    txt(lab[i],X[i]+65,B+26,i===1?15:19,C[i]===DIM?INK:C[i],{w:900,a:seg(u,i===1?4:i===2?1.6:.6,i===1?4.6:i===2?2.2:1.2)});if(i>0)txt(mult[i],X[i]+65,B-H[i]*U-26,28,C[i],{w:900,a:seg(u,i===1?5:2.8,i===1?5.6:3.4),glow:C[i]})});
  // 花火
  const fa=seg(u,2.6,3.2);for(let k=0;k<14;k++){const an=k/14*Math.PI*2,p=((t*.7)%1);circ(625+Math.cos(an)*(18+p*46),B-H[2]*U-86+Math.sin(an)*(18+p*46),3.5,k%2?GOLD:RED,{a:fa*(1-p),glow:GOLD})}
  // 雨
  const ra=seg(u,5,5.6);for(let k=0;k<8;k++){const p=((t*.9)+k/8)%1;line(400+k*18-p*20,B-H[1]*U-70+p*50,396+k*18-p*20,B-H[1]*U-58+p*50,BLUE,2.5,{a:ra*(1-p)})}
  const c1=seg(u,3.6,4.4);card(800,200,400,110,GOLD,c1,0);txt('花火の日',824,226,19,GOLD,{al:'left',w:900,a:c1});txt('貸切1回で、約20万円になることがあった',824,262,17,INK,{al:'left',w:700,a:c1});txt('お客さんには、都心の家族連れもいた',824,288,15,DIM,{al:'left',w:700,a:c1});
  const c2=seg(u,6.2,7);card(800,340,400,110,TEAL,c2,0);txt('台風・大雨・電車の遅延',824,366,19,TEAL,{al:'left',w:900,a:c2});txt('空港までの長距離になって、報酬がありました',824,402,16,INK,{al:'left',w:700,a:c2});
  pill('どの運賃の制度によるかは、この講座では確かめていません',640,610,GOLD2,{a:seg(u,8.6,9.4),size:17});tqNote(0)},'warm');
cap(.5,5.8,'筆者の体験での一例。花火の日は、料金が約10倍。貸切1回で約20万円になることがあった。');cap(6,11.4,'台風や大雨、電車の遅延のときは約5倍。長距離になって、報酬になることもあった。');ev(2,'big');ev(2.6,'tick');ev(5,'tick');

scene(9,'つまずきやすい点',['まとめ',GOLD],(u,d,t)=>{bgPlant(t);R3(u,[['1　「倍率が上がる」は、運転者の収入が同じだけ増えるのではない','収入は、会社の給与の決め方（歩合か固定給か）で決まる',GOLD],['2　変動運賃の幅は、タクシーの制度の話','ハイヤーの時間制運賃や貸切の料金には、そのまま当てはめられない',TEAL],['3　運賃の制度は、変わりやすい','最新の内容は、国土交通省の資料で確かめる',TQ_P]],null,null,{step:2})},'bright');
cap(.4,8.6,'倍率と収入は同じではない。変動運賃はタクシーの話。制度は変わるので、最新の資料で確かめる。');ev(.8,'tick');ev(2.8,'tick');ev(4.8,'tick');

scene(7,'',TQ,(u,d,t)=>{endcard(u,t,'料金の仕組み','距離・時間・迎車・事前確定、そしてハイヤーの時間制')},'bright');
cap(.8,6.4,'メーターの先にある制度を知ると、料金の見え方が変わる。');ev(2,'big');
