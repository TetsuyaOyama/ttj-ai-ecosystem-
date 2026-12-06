const TAGB=['CIRCUIT BREAKER',GOLD];
const BK_METAL='#9aa7bd';
// ---- custom drawing ----
function bkFlow(pts,t,col,a=1,n=9,sp=.4){if(a<=0)return;for(let i=0;i<n;i++){const q=along(pts,(t*sp+i/n)%1);circ(q[0],q[1],5,col,{glow:col,blur:12,a})}}
function bkStem(x1,x2,y,h=16,col=BK_METAL){rr(Math.min(x1,x2),y-h/2,Math.abs(x2-x1),h,4,{fill:col,stroke:'#566177',lw:1.5})}
// 接点：左は固定、右が動く。左の先端 lx、すき間 gap、右の導体は ex まで
function bkContacts(lx,gap,y,sx,ex,o={}){const h=o.h||16;bkStem(sx,lx,y,h);bkStem(lx+gap,ex,y,h);rr(lx-4,y-h*.9,10,h*1.8,3,{fill:'#d6dde9',stroke:'#566177',lw:1.5});rr(lx+gap-6,y-h*.9,10,h*1.8,3,{fill:'#d6dde9',stroke:'#566177',lw:1.5})}
function bkArc(x1,x2,y,t,k,o={}){if(k<=0.01||Math.abs(x2-x1)<2)return;const y2=o.y2??y;const n=Math.max(4,Math.round(Math.abs(x2-x1)/14)),amp=(o.amp||16)*k,fr=Math.floor(t*28);const pts=[];for(let i=0;i<=n;i++){const e=(i===0||i===n)?0:1;pts.push([x1+(x2-x1)*i/n,y+(y2-y)*i/n+(rnd(i*7.3+fr*13.1)-.5)*2*amp*e])}
  const dr=(col,lw,al,gl)=>{x.save();x.globalAlpha*=al*Math.min(1,k*1.4);x.strokeStyle=col;x.lineWidth=lw;x.lineJoin='round';x.shadowColor=gl||col;x.shadowBlur=gl?24:0;x.beginPath();pts.forEach((p,i)=>i?x.lineTo(p[0],p[1]):x.moveTo(p[0],p[1]));x.stroke();x.restore()};
  dr('#FF8A3D',12*k+2,.35,'#FF8A3D');dr('#FFD27A',4.5*k+1,.95,'#FFB347');dr('#ffffff',2,1);
  circ(x1,y,10*k+3,'#FFF1C2',{glow:'#FFB347',blur:26,a:.9});circ(x2,y2,10*k+3,'#FFF1C2',{glow:'#FFB347',blur:26,a:.9});
  for(let i=0;i<7;i++){const ph=(t*1.6+rnd(i+fr*0.0+3))%1,ang=rnd(i*5+1)*6.28,r=ph*60*k+8;circ((x1+x2)/2+Math.cos(ang)*r*1.6,y+Math.sin(ang)*r,2.2,'#FFD27A',{a:(1-ph)*k,glow:'#FFB347'})}}
function bkLamp(px,py,on,r=26){if(on>0){const g=x.createRadialGradient(px,py,4,px,py,r*3);g.addColorStop(0,`rgba(239,221,154,${.5*on})`);g.addColorStop(1,'rgba(239,221,154,0)');x.fillStyle=g;x.fillRect(px-r*3,py-r*3,r*6,r*6)}circ(px,py,r,on>0?mix('#3a4150','#FFE9B0',on):'#3a4150',{glow:on>0?'#FFD77A':null,blur:26});circ(px,py,r,'rgba(147,160,181,.8)',{stroke:1,lw:2.5});line(px-r*.45,py+r*.9,px+r*.45,py+r*.9,DIM,4)}
function bkWave(cx0,cx1,cy,A,ph,col,a=1,per=80,lw=4){curve(px=>cy-A*Math.sin((px-640)/per+ph),cx0,cx1,col,a,lw,90)}
function bkNote(a=1){txt('数字は説明用のイメージ',1244,622,14,DIM,{al:'right',w:700,a})}
// 断路器（刃が回る）/ 遮断器（箱）
function bkBlade(px,py,open,col,a=1,label){x.save();x.globalAlpha*=a;circ(px-44,py,7,'#d6dde9');circ(px+44,py,7,'#d6dde9');x.translate(px-44,py);x.rotate(-open*.62);x.fillStyle=BK_METAL;x.strokeStyle='#566177';x.lineWidth=1.5;x.beginPath();x.roundRect(0,-5,88,10,4);x.fill();x.stroke();x.restore();if(label)txt(label,px,py+46,20,col,{w:900,a})}
function bkBreakerBox(px,py,open,col,a=1,label,arc=0,t=0){rr(px-62,py-40,124,80,10,{fill:'rgba(8,16,30,.95)',stroke:col,lw:3,a,glow:col});const g=open*38;bkStem(px-56,px-g/2,py,10);bkStem(px+g/2,px+56,py,10);if(arc>0)bkArc(px-g/2,px+g/2,py,t,arc,{amp:9});if(label)txt(label,px,py+66,20,col,{w:900,a})}

// ---- 1 title ----
scene(6,'',TAGB,(u,d,t)=>{bgPlant(t);const a=seg(u,.5,1.5);const ph=(u*.7)%1,g=ph<.7?ease(seg(ph,0,.5))*150:150;bkContacts(560,Math.min(g,150),470,300,980);if(g>10&&ph<.7)bkArc(560,560+g,470,t,1);if(ph>=.7)bkArc(560,710,470,t,1-seg(ph,.7,.8));
  title('遮断器','電気の炎を、一瞬で消す',a,{y:210,size:88,k:'THE CIRCUIT BREAKER'})},'tense');
cap(.8,5.8,'電気の道を切るスイッチ、遮断器。高い電圧の電気は、ふつうには切れない。');ev(.6,'ding');ev(2.2,'buzz');

// ---- 2 home switch vs high voltage ----
scene(11,'家のスイッチは、開けば切れる',TAGB,(u,d,t)=>{bgPlant(t);
  const g=ease(seg(u,3,5));
  [[60,'家のスイッチ','低い電圧',GREEN,50],[660,'送電の高い電圧','高い電圧',RED,90]].forEach((P,i)=>{const px=P[0],cx=px+270,Lx=cx-40,y=290,high=i===1,gap=g*P[4];
    card(px,100,560,430,P[3],seg(u,.3,.9),0);txt(P[1],px+280,140,26,P[3],{w:900,a:seg(u,.5,1)});
    const flow=!high?(gap<10):true;const lampOn=flow?1:0;
    line(px+40,y,px+120,y,'#566177',6);line(px+430,y,px+470,y,'#566177',6);
    bkContacts(Lx,gap,y,px+90,px+470);
    if(high)bkArc(Lx,Lx+gap,y,t,seg(u,3.1,3.6),{amp:14});
    if(flow&&u>1)bkFlow([[px+40,y],[px+470,y]],t,GOLD,seg(u,1,1.6),8,.35);
    bkLamp(px+510,y,lampOn*seg(u,.8,1.4),22);
    if(u>5.2)txt(high?'すき間をあけても、火花の橋で電気が流れつづける':'すき間があけば、電気は止まる',px+280,420,high?18:19,high?RED:GREEN,{w:900,a:seg(u,5.2,5.8)});
    if(u>7.5)txt(high?'ふつうのスイッチでは、切れない':'これで切れる',px+280,470,22,INK,{w:900,a:seg(u,7.5,8.2)})});
  pill('高い電圧は、すき間の空気さえ飛びこえようとする',640,590,GOLD,{a:seg(u,9,9.7),size:20})},'road');
cap(.5,5.5,'家のスイッチは、接点を開けば電気が止まる。すき間は、空気が絶縁してくれる。');cap(5.9,10.6,'ところが高い電圧では、すき間をあけても、電気が空気を飛びこえて流れつづける。');ev(3,'click');ev(3.3,'buzz');ev(5.4,'ok');ev(7.6,'no');

// ---- 3 the arc ----
scene(13,'すき間にかかる火花の橋 ＝ アーク',TAGB,(u,d,t)=>{bgPlant(t);const y=330,gap=ease(seg(u,2,6))*230,Lx=640-gap/2-0;const lx=480;
  const glow=x.createRadialGradient(lx+gap/2,y,10,lx+gap/2,y,260);glow.addColorStop(0,`rgba(255,160,70,${.28*seg(u,2,3)})`);glow.addColorStop(1,'rgba(255,160,70,0)');x.fillStyle=glow;x.fillRect(lx+gap/2-260,y-260,520,520);
  line(120,y,230,y,'#566177',6);line(1050,y,1160,y,'#566177',6);bkContacts(lx,gap,y,200,1080,{h:22});
  bkArc(lx,lx+gap,y,t,seg(u,2.05,2.5),{amp:26});bkFlow([[140,y],[1150,y]],t,GOLD,seg(u,.6,1.2),12,.28);
  pill('電源側',210,y-60,DIM,{size:18,a:seg(u,.5,1)});pill('負荷側',1090,y-60,DIM,{size:18,a:seg(u,.5,1)});
  if(u>1.2)pill('接点が開いていく',lx+60,y-120,TEAL,{a:seg(u,1.2,1.8)*(1-seg(u,6.5,7)),size:20});
  if(u>3.5){const a=seg(u,3.5,4.2);arrow(lx+gap/2,y+130,lx+gap/2,y+50,RED,{a,glow:1,lw:4});pill('アーク（火花の橋）',lx+gap/2,y+162,RED,{a,size:22})}
  if(u>7)banner('橋を渡って、電気は流れつづける',GOLD,seg(u,7,7.7),130,30);
  if(u>10)txt('橋は、とても熱い。放っておくと、接点も傷む',640,596,19,INK,{w:700,a:seg(u,10,10.7)})},'tense');
cap(.5,6.5,'接点を開くと、すき間に火花の橋がかかる。これがアークだ。');cap(6.9,12.5,'電気は橋を渡って流れつづける。切ったつもりでも、まだ切れていない。');ev(2,'click');ev(2.1,'buzz');ev(7,'alarm');ev(10,'tick');

// ---- 4 zero ----
scene(12,'交流には、ゼロの一瞬がある',TAGB,(u,d,t)=>{bgPlant(t);const cy=235,A=85,sp=1.5,ph=u*sp+.4;const al=seg(u,.4,1);
  line(140,cy,1140,cy,DIM,2,{a:al,dash:[6,8]});line(140,cy-110,140,cy+110,DIM,2,{a:al});txt('電流',150,cy-122,18,GOLD,{al:'left',w:900,a:al});txt('時間 →',1136,cy+24,16,DIM,{al:'right',w:700,a:al});
  bkWave(140,1140,cy,A,ph,GOLD,al);
  for(let k=-6;k<=6;k++){const px=640+(k*Math.PI-ph)*80;if(px>150&&px<1130)circ(px,cy,8,TEAL,{glow:TEAL,a:al*seg(u,1,1.6)})}
  line(640,cy-115,640,cy+115,TEAL,2,{dash:[4,8],a:al*.8});
  const s=Math.sin(ph),zero=Math.abs(s)<.1;
  // small switch with arc
  const by=510,lx=520,gap=240;card(340,400,600,200,zero?GREEN:RED,seg(u,2.5,3),0);bkContacts(lx,gap,by,380,900,{h:14});bkArc(lx,lx+gap,by,t,zero?0:.25+.75*Math.abs(s),{amp:14});if(u>2.5)txt(zero?'いま ゼロ：橋が消えかける':'電流が大きいほど、橋は強い',640,435,19,zero?GREEN:INK,{w:900,a:seg(u,2.5,3)});
  if(u>6)pill('1 周期に 2 回、ゼロになる',640,110,GOLD,{a:seg(u,6,6.7),size:21});
  if(u>9.2)pill('この一瞬が、ねらい目',1080,500,GREEN,{a:seg(u,9.2,9.8),size:20})},'cool');
cap(.5,6.2,'交流の電流は、向きが入れかわる。その途中で、1 周期に 2 回、かならずゼロになる。');cap(6.6,11.5,'ゼロのとき、火花の橋は消えかける。この一瞬に、橋を断ち切るのがねらいだ。');ev(1,'tick');ev(6,'ding');ev(9.3,'ok');

// ---- 5 gas ----
scene(13,'ガスを吹きつけて、橋を消す',TAGB,(u,d,t)=>{bgPlant(t);const y=380,cutT=6.4,lx=470,gap=200;
  rr(300,y-90,680,180,40,{fill:'rgba(8,16,30,.85)',stroke:BLUE,lw:3,glow:BLUE});txt('ガスのつまった筒',640,y+120,18,BLUE,{w:700,a:seg(u,.4,1)});
  bkContacts(lx,gap,y,330,950,{h:18});
  // inset wave
  const wy=170,wa=seg(u,.4,1);line(420,wy,860,wy,DIM,2,{a:wa});curve(px=>wy-48*Math.sin(Math.PI*(px-420)/440),420,860,GOLD,wa,3,60);txt('電流',400,wy-44,16,GOLD,{al:'right',w:900,a:wa});const cx=420+440*seg(u,2,cutT);if(u>=2)circ(cx,wy-48*Math.sin(Math.PI*(cx-420)/440),8,TEAL,{glow:TEAL});
  const alive=u<cutT,k=alive?Math.max(.3,Math.sin(Math.PI*(cx-420)/440)):0;
  if(u>=cutT&&u<cutT+.5)circ(lx+gap/2,y,60*(1-(u-cutT)/.5),'#fff',{a:.5*(1-(u-cutT)/.5),glow:'#fff'});
  bkArc(lx,lx+gap,y,t,u<1?0:k,{amp:12});
  // gas dots
  if(u>1.5){const ga=seg(u,1.5,2.2);for(let i=0;i<26;i++){const p=(t*.55+rnd(i)*1)%1,side=i%2?1:-1,gx=lx+gap/2+side*p*260,gy=y+(rnd(i+40)-.5)*70*(0.3+p);circ(gx,gy,3.2,TEAL,{a:ga*(1-p*.6),glow:TEAL,blur:8})}
    arrow(lx+gap/2-30,y-66,lx+gap/2-130,y-66,TEAL,{a:ga,lw:3});arrow(lx+gap/2+30,y-66,lx+gap/2+130,y-66,TEAL,{a:ga,lw:3});pill('ガスを吹きつけて冷やす',lx+gap/2,y-112,TEAL,{a:ga,size:19})}
  if(u>=cutT)banner('橋が消えた',GREEN,seg(u,cutT,cutT+.5)*(1-seg(u,9,9.5)),270,30);
  if(u>7.5){const a=seg(u,7.5,8.2),ins=ease(seg(u,7.2,10.2));card(1000,200,250,330,GREEN,a,0);txt('すき間の絶縁',1125,232,18,GREEN,{w:900,a});rr(1040,260,60,230,6,{stroke:DIM,lw:2,a});rr(1040,490-230*ins,60,230*ins,6,{fill:GREEN,a});txt('かかる電圧',1180,300,15,RED,{w:700,a,al:'center'});line(1110,330,1225,330,RED,3,{a,dash:[6,6]});
    if(ins>.5)check(1180,420,34,GREEN,seg(u,10,10.6));}
  if(u>10.4)pill('絶縁が勝てば、橋は二度とかからない',500,590,GOLD,{a:seg(u,10.4,11),size:20})},'cool');
cap(.5,6.4,'そこでガスを吹きつけて、すき間を冷やす。ゼロの一瞬に、橋が消える。');cap(6.8,12.5,'冷えたすき間は、絶縁を取りもどす。電圧が戻っても、橋はもう、かからない。');ev(1.6,'whoosh');ev(6.4,'ok');ev(10.2,'ding');

// ---- 6 fault current ----
scene(11,'故障の電流は、ふだんより大きい',TAGB,(u,d,t)=>{bgPlant(t);const x0=170,y0=545,H0=360;line(x0,y0,x0,y0-H0-20,DIM,2);line(x0,y0,700,y0,DIM,2);txt('電流の大きさ',x0,y0-H0-40,17,DIM,{al:'left',w:700});
  const bars=[['ふだん',60,GREEN,1],['故障',250,GOLD,3],['上限を超える故障',410,RED,7.6]];bars.forEach((b,i)=>{const bx=230+i*160,hh=b[1]*ease(seg(u,b[3]-.8+(i==0?.5:0),b[3]+.8)),a=seg(u,b[3]-.8,b[3]-.2);rr(bx,y0-hh,110,hh,6,{fill:b[2],a:.85*a});txt(b[0],bx+55,y0+24,16,b[2],{w:900,a})});
  const la=seg(u,4.8,5.4);line(x0,y0-340,700,y0-340,BLUE,3,{a:la,dash:[10,8]});txt('切れる大きさの上限',x0+8,y0-362,17,BLUE,{al:'left',w:900,a:la});
  if(u>5.4)check(230+160+55,y0-250-30,36,GREEN,seg(u,5.4,6));
  if(u>9.5){const a=seg(u,9.5,10);txt('×',230+320+55,y0-440,46,RED,{w:900,a})}
  const a2=seg(u,6.5,7.2);card(760,150,470,250,GOLD,a2,0);txt('遮断器ごとに',995,200,22,GOLD,{w:900,a:a2});txt('切れる大きさの上限がある',995,238,22,GOLD,{w:900,a:a2});txt('置く場所で起こりうる故障の大きさに',995,298,17,INK,{w:700,a:seg(u,7.4,8)});txt('合わせて、選ぶ',995,326,17,INK,{w:700,a:seg(u,7.4,8)});
  bkNote()},'tense');
cap(.5,6,'故障のときの電流は、ふだんの何倍も大きい。それでも切れる力が、遮断器には要る。');cap(6.4,10.6,'切れる大きさには上限がある。置く場所の故障の大きさに合わせて選ぶ。');ev(3,'up');ev(5.4,'ok');ev(7.6,'alarm');ev(9.6,'no');

// ---- 7 disconnector ----
scene(14,'断路器との違い ＝ 順番がだいじ',TAGB,(u,d,t)=>{bgPlant(t);const y=250,DX=470,BX=800;
  // phases: 0-4.5 correct open; 4.8-9.6 wrong; 9.8- lock
  const wrong=u>=5.2&&u<10;const brkOpen=u<5.2?ease(seg(u,1.8,2.6)):(u<10?0:ease(seg(u,12,12.01))*0);
  const discOpen=u<5.2?ease(seg(u,3.6,4.6)):(u<10?ease(seg(u,6.6,7.2)):0);
  const flowing=u<1.8||(u>=5.2&&u<9.4)||(u>=10);
  box(70,y-40,110,80,'電源',BLUE);box(1090,y-40,110,80,'負荷',BLUE);line(180,y,DX-44,y,'#566177',5);line(DX+44,y,BX-62,y,'#566177',5);line(BX+62,y,1090,y,'#566177',5);
  bkBlade(DX,y,discOpen,TEAL,1,'断路器');bkBreakerBox(BX,y,brkOpen,GOLD,1,'遮断器',0,t);
  if(flowing)bkFlow([[180,y],[1090,y]],t,GOLD,1,10,.3);
  if(u>=5.2&&u<9.6){const an=discOpen*.62;bkArc(DX-44+88*Math.cos(an),DX+44,y-88*Math.sin(an),t,seg(u,6.7,7)*(1-seg(u,9.2,9.6)),{amp:10,y2:y});if(u>6.7&&u<9.4)circ(DX,y,120,'rgba(255,140,60,.35)',{a:.5,glow:'#FF8A3D',stroke:1,lw:3})}
  // labels
  if(u<5){const s=u<3?1:2;pill(s===1?'① 先に、遮断器で電気を切る':'② 次に、断路器を開く',640,130,GOLD,{size:22,a:seg(u,.8,1.3)});if(u>4.7)txt('目に見える形で、切りはなされた',DX,y+100,17,GREEN,{w:900,a:seg(u,4.7,5.1)})}
  else if(u<10){banner('電気が流れたまま、断路器を開くと',RED,seg(u,5.4,6)*(1-seg(u,9.2,9.8)),130,26);if(u>7.2){txt('アークが出て、大事故になる',640,360,26,RED,{w:900,a:seg(u,7.2,7.8)*(1-seg(u,9.2,9.8))})}}
  if(u>=10){const a=seg(u,10,10.8);lockIcon(DX,y-85,40,GOLD,a);txt('遮断器が開くまで、断路器は動かせない',640,100,22,GOLD,{w:900,a});pill('順番をしばる仕掛け',DX,y+100,GOLD,{a:seg(u,11,11.6),size:19})}
  // role cards
  const ca=seg(u,.6,1.4);card(130,420,500,150,TEAL,ca,0);txt('断路器：電気が流れていないときに、',380,468,19,TEAL,{w:900,a:ca});txt('目に見える形で切りはなす',380,500,19,TEAL,{w:900,a:ca});
  card(650,420,500,150,GOLD,ca,0);txt('遮断器：電気が流れているときも、',900,468,19,GOLD,{w:900,a:ca});txt('故障のときも、切る',900,500,19,GOLD,{w:900,a:ca})},'tense');
cap(.5,7.2,'断路器は、電気が流れていないときに、目に見える形で切りはなすもの。先に遮断器で電気を切る。');cap(7.6,13.5,'順番をまちがえると大事故になる。だから、順番をしばる仕掛けがある。');ev(2.2,'click');ev(4,'thud');ev(6.8,'alarm');ev(10.4,'ding');ev(11.2,'ok');

// ---- 8 GIS ----
scene(12,'金属の容器に収めて、ガスで絶縁する',TAGB,(u,d,t)=>{bgPlant(t);
  const sh=ease(seg(u,3.6,6.4));
  // outdoor (air) yard
  const oa=1-sh;const ow=840,cx0=420,cy0=330;
  if(oa>0){x.save();x.globalAlpha*=oa;for(let i=0;i<3;i++){const bx=cx0-260+i*260;for(let k=0;k<5;k++)rr(bx-12,cy0-130+k*18,24,12,5,{fill:'#d6dde9',stroke:'#566177',lw:1});line(bx,cy0-150,bx,cy0-170,BK_METAL,4);line(bx,cy0-40,bx,cy0+90,'#566177',6)}line(cx0-260,cy0-170,cx0+260,cy0-170,BK_METAL,4);
    rr(cx0-380,cy0-210,760,330,10,{stroke:DIM,lw:2,dash:[10,8]});arrow(cx0-380,cy0+150,cx0-20,cy0+150,DIM,{lw:2});arrow(cx0+380,cy0+150,cx0+20,cy0+150,DIM,{lw:2});txt('空気で絶縁：広い場所が要る',cx0,cy0+190,20,DIM,{w:900});x.restore()}
  // compact container
  const ca=sh;if(ca>0){const w=520-sh*0+0,cx=420,cy=330;x.save();x.globalAlpha*=ca;rr(cx-180,cy-70,360,140,40,{fill:'rgba(120,135,160,.22)',stroke:BK_METAL,lw:6});line(cx-250,cy,cx-180,cy,GOLD,8);line(cx+180,cy,cx+250,cy,GOLD,8);bkContacts(cx-26,56,cy,cx-180,cx+180,{h:12});
    for(let i=0;i<30;i++){const px=cx-165+((rnd(i)*330+t*12*(1+rnd(i+3)))%330),py=cy-52+((rnd(i+9)*104+Math.sin(t*1.4+i)*18+104*3)%104);circ(px,py,2.4,TEAL,{a:.7,glow:TEAL,blur:6})}x.restore();
    txt('金属の容器の中に、ガス',cx,cy+112,20,TEAL,{w:900,a:ca});txt('小さくなる',cx,cy-130,24,GREEN,{w:900,a:seg(u,5.4,6)})}
  // city: below-ground
  const ba=seg(u,7.4,8.4);if(ba>0){x.save();x.globalAlpha*=ba;line(760,300,1230,300,'rgba(92,195,199,.5)',2);[800,880,1000,1100].forEach((bx,i)=>{const hh=[80,130,100,60][i];rr(bx,300-hh,64,hh,3,{fill:'#0d1c33',stroke:'#2f4d79',lw:2});for(let k=0;k<3;k++)rr(bx+10+k*16,300-hh+12,8,8,1,{fill:'rgba(239,221,154,.5)'})});
    rr(850,360,200,100,24,{fill:'rgba(120,135,160,.22)',stroke:BK_METAL,lw:5});line(800,410,850,410,GOLD,6);line(1050,410,1100,410,GOLD,6);bkContacts(930,36,410,850,1050,{h:10});txt('町の地下にも置ける',950,500,20,GREEN,{w:900});txt('地面',1190,320,15,DIM,{w:700});x.restore()}
  if(u>9.4)pill('ガス絶縁開閉装置',640,590,GOLD,{a:seg(u,9.4,10),size:22})},'bright');
cap(.5,6.4,'空気で絶縁すると、広い場所が要る。金属の容器に収め、ガスで絶縁すれば小さくなる。');cap(6.8,11.5,'場所のせまい町の中や、地下にも置ける。これがガス絶縁の開閉装置だ。');ev(4,'whoosh');ev(6.4,'thud');ev(8,'ok');ev(9.6,'ding');

// ---- 9 gas leak ----
scene(10,'そのガスは、温室効果が強い',TAGB,(u,d,t)=>{bgPlant(t);const cx=300,cy=400;
  rr(cx-160,cy-80,320,160,40,{fill:'rgba(120,135,160,.22)',stroke:BK_METAL,lw:6});txt('ガス絶縁の容器',cx,cy+112,19,BK_METAL,{w:900});
  const leak=seg(u,2,3);for(let i=0;i<20;i++){const inside=i<12;if(inside||leak>0){const p=(t*.4+rnd(i))%1;const px=inside?cx-140+rnd(i+4)*280:cx+140+p*220*leak;const py=inside?cy-60+rnd(i+8)*120+Math.sin(t*2+i)*6:cy-70-p*170*leak;circ(px,py,3,TEAL,{glow:TEAL,blur:6,a:inside?.8:(1-p)*leak})}}
  if(leak>0){line(cx+158,cy-60,cx+168,cy-50,RED,3,{a:leak});pill('漏れ',cx+140,cy-100,RED,{a:leak,size:18})}
  // sky layer
  const la=seg(u,3.2,4);if(la>0){x.save();x.globalAlpha*=la;rr(520,110,330,40,20,{fill:'rgba(240,117,106,.2)',stroke:RED,lw:2});txt('地球をつつむ空気',685,130,16,RED,{w:700});for(let i=0;i<5;i++){const p=(t*.5+i/5)%1;arrow(560+i*60,230-p*70,560+i*60,200-p*70,RED,{lw:2,a:Math.sin(p*3.14)*.8,h:7})}x.restore();txt('熱がにげにくくなる',685,260,19,RED,{w:900,a:seg(u,4,4.6)})}
  const c1=seg(u,5.4,6),c2=seg(u,7.2,7.8);card(640,330,590,110,GREEN,c1,0);txt('漏らさない管理',670,368,22,GREEN,{al:'left',w:900,a:c1});txt('ガスの量を見はり、回収して使いまわす',670,406,17,INK,{al:'left',w:700,a:c1});
  card(640,460,590,110,BLUE,c2,0);txt('代わりのガスの開発',670,498,22,BLUE,{al:'left',w:900,a:c2});txt('温室効果の小さいガスで、絶縁できないか',670,536,17,INK,{al:'left',w:700,a:c2})},'deep');
cap(.5,5.2,'絶縁に使うガスは、温室効果が強い。漏れて空へ出れば、熱をにがしにくくする。');cap(5.6,9.5,'だから、漏らさない管理と、代わりのガスの開発が進められている。');ev(2.2,'drop');ev(3.4,'tick');ev(5.6,'ok');ev(7.4,'up');

// ---- 10 end ----
scene(7,'',TAGB,(u,d,t)=>{endcard(u,t,'電流がゼロの一瞬に、火花の橋を断つ。','遮断器：切るための、特別なスイッチ')},'bright');
cap(.8,6.5,'切るのは、電流が小さくなる一瞬。その一瞬を、ガスが確実にしとめる。');ev(2,'big');
