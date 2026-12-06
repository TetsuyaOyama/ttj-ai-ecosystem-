const TAGWO=['INSIDE THE WALL',GOLD];
// ---------- 部品（この作品の中だけで使う） ----------
function woFlow(pts,t,col,a=1,n=5,sp=.3,r=4.5){if(a<=0)return;for(let i=0;i<n;i++){const q=along(pts,(t*sp+i/n)%1);circ(q[0],q[1],r,col,{glow:col,blur:10,a})}}
function woNote(a=1){txt('数字は説明用のイメージ',1250,628,13,DIM,{al:'right',a})}
function woHeat(x0,x1,y,k,t,a=1,n=5){for(let i=0;i<n;i++){x.save();x.globalAlpha=k*.55*a;x.strokeStyle=RED;x.lineWidth=3;x.lineCap='round';x.beginPath();for(let j=0;j<=14;j++){const yy=y-j*3.4,xx=x0+(x1-x0)*(i+.5)/n+Math.sin(j*.7+t*5+i)*6;j?x.lineTo(xx,yy):x.moveTo(xx,yy)}x.stroke();x.restore()}}
// コンセントの顔。左の穴が少し長い。hl: 'L' 'R' 'G' で光らせる
function woOutlet(px,py,s,a=1,o={}){x.save();x.translate(px,py);x.scale(s,s);
  rr(-60,-85,120,170,14,{fill:'#1a2740',stroke:'#cdd6e6',lw:3/s,a});
  const hl=o.hl||'',lc=hl.includes('L')?INK:'#0a1020',rc=hl.includes('R')?RED:'#0a1020';
  rr(-30,-42,12,44,3,{fill:lc,stroke:hl.includes('L')?INK:'#6b7689',lw:2/s,a,glow:hl.includes('L')?INK:null,blur:14});
  rr(18,-36,12,32,3,{fill:rc,stroke:hl.includes('R')?RED:'#6b7689',lw:2/s,a,glow:hl.includes('R')?RED:null,blur:14});
  if(o.ground!==false){circ(0,40,8,hl.includes('G')?GREEN:'#0a1020',{a,glow:hl.includes('G')?GREEN:null,blur:14});circ(0,40,8,hl.includes('G')?GREEN:'#6b7689',{stroke:1,lw:2/s,a})}
  x.restore()}
// 20 A の遮断器（つまみ）。on=1 で上、0 で下
function woBreaker(px,py,on,a=1,col=BLUE){rr(px-55,py-75,110,150,10,{fill:'rgba(8,16,30,.95)',stroke:col,lw:3,a});rr(px-16,py-52,32,84,6,{fill:'#0a1020',stroke:'#6b7689',lw:2,a});
  const ly=py-52+(1-on)*44;rr(px-14,ly+2,28,38,5,{fill:on>.5?GREEN:RED,a,glow:on>.5?GREEN:RED,blur:8});txt('20 A',px,py+54,22,INK,{w:900,a})}

// ---------- 1 題 ----------
scene(6,'',TAGWO,(u,d,t)=>{bgPlant(t);const a=seg(u,.3,1.2);
  rr(300,330,680,270,10,{fill:'rgba(16,28,48,.55)',stroke:'rgba(147,160,181,.45)',lw:2,a});
  const pts=[[300,520],[560,520],[560,470],[640,470]];path(pts,1,'rgba(200,214,235,.55)',16,{a});path(pts,1,'#2b3850',10,{a});woFlow(pts,t,GOLD2,a,6,.25,4.5);
  woOutlet(700,465,.9,a);
  title('壁の中の線とコンセント','なぜ 1 か所 1,500 W までなのか',seg(u,.6,1.6),{y:165,size:74})},'warm');
cap(.8,5.6,'壁の中を通る線と、コンセント。その決まりには、わけがある。');ev(.6,'ding');ev(3,'tick');

// ---------- 2 壁の断面 ----------
scene(12,'分電盤から、壁の中を通ってコンセントへ',TAGWO,(u,d,t)=>{bgPlant(t);const a=seg(u,.3,1);
  rr(40,100,1200,500,10,{fill:'rgba(16,28,48,.55)',stroke:'rgba(147,160,181,.45)',lw:2,a});
  [380,700,900].forEach(sx=>line(sx,112,sx,588,'rgba(147,160,181,.14)',10,{a}));
  rr(70,230,170,230,12,{fill:'rgba(8,16,30,.95)',stroke:BLUE,lw:3,a,glow:BLUE,blur:12});txt('分電盤',155,262,24,INK,{w:900,a});
  rr(110,296,90,60,8,{fill:'#0a1020',stroke:'#6b7689',lw:2,a});txt('20 A',155,326,22,GOLD,{w:900,a});
  const p=ease(seg(u,1.5,4.5)),pts=[[240,325],[620,325],[620,470],[1026,470]];
  path(pts,p,'rgba(200,214,235,.55)',18);path(pts,p,'#2b3850',12);
  if(p>.05){const n=Math.round(3+9*p);for(let i=0;i<n;i++){const q=along(pts,((t*.22+i/n)%1)*p);circ(q[0],q[1],4.5,GOLD2,{glow:GOLD,blur:10})}}
  woOutlet(1090,470,.9,a);txt('コンセント',1090,572,20,INK,{w:900,a:seg(u,5,5.6)});
  pill('ケーブル（平たい形）',430,278,TEAL,{a:seg(u,4.6,5.2),size:19});
  pill('ここから先は、壁の中と天井裏を通る',640,60,GOLD,{a:seg(u,6.5,7.2),size:21});
  pill('ビニルで包んである',840,400,BLUE,{a:seg(u,8.5,9.2),size:18});
  pill('電気は、ケーブルを通ってコンセントへ',640,628,GOLD,{a:seg(u,9.6,10.4),size:19})},'warm');
cap(.5,6.5,'分電盤から先は、壁の中と天井裏を通るケーブルで、各部屋のコンセントへ届く。');cap(6.8,11.5,'ケーブルは平たい形で、中の銅の線をビニルで包んである。');ev(1.5,'whoosh');ev(5,'tick');ev(9,'ok');

// ---------- 3 ケーブルの中 ----------
scene(11,'ケーブルの中の 3 本',TAGWO,(u,d,t)=>{bgPlant(t);
  const a=seg(u,.3,1);rr(190,130,900,230,60,{fill:'#202a3c',stroke:'#cfd6e4',lw:3,a,glow:BLUE,blur:10});
  const W3=[[400,'#e9edf5','白','中性線（接地側）',INK],[640,'#10141c','黒','電圧側',RED],[880,'#3f9b6c','緑','アース',GREEN]];
  W3.forEach((w,i)=>{const wa=out(seg(u,1+i*1.4,1.8+i*1.4)),pu=.5+.5*Math.sin(t*4+i);circ(w[0],245,62,w[1],{a:wa});circ(w[0],245,62,w[1]==='#10141c'?'#cfd6e4':w[1],{stroke:1,lw:3,a:wa});circ(w[0],245,26,'#d08a4a',{a:wa});circ(w[0],245,26,'#f0b878',{stroke:1,lw:2,a:wa});
    const hot=seg(u,1.4+i*1.4,2.2+i*1.4)*(1-seg(u,3.6+i*1.4,4.4+i*1.4)*(i<2?1:0));ring(w[0],245,72+pu*5,w[4],hot*.9,3);
    txt(w[2],w[0],405,36,w[4],{w:900,a:wa});txt(w[3],w[0],447,19,INK,{w:700,a:wa})});
  pill('ビニルの被覆',640,100,BLUE,{a:seg(u,1,1.6),size:18});
  txt('真横から見ると',250,520,16,DIM,{al:'right',w:700,a:seg(u,5.5,6.2)});
  const sa=seg(u,5.5,6.2),ls=[[500,'#e9edf5',1],[520,'#cfd6e4',1],[540,GREEN,0]];
  line(300,500,980,500,'#e9edf5',8,{a:sa});line(300,520,980,520,'#cfd6e4',10,{a:sa});line(300,520,980,520,'#10141c',6,{a:sa});line(300,540,980,540,GREEN,8,{a:sa});
  woFlow([[300,500],[980,500]],t,GOLD,sa,5,.2,4);woFlow([[300,520],[980,520]],t,GOLD2,sa,5,.2,4);
  txt('アースの線は、ふだんは電気を流さない',640,575,17,GREEN,{w:700,a:seg(u,8,8.8)});
  pill('銅線の太さは、1.6 mm と 2.0 mm が一般的',640,616,GOLD,{a:seg(u,9,9.8),size:19})},'cool');
cap(.5,5.5,'ケーブルの中には、色の違う線が入っている。白は中性線、黒は電圧側。');cap(5.8,10.5,'緑はアース。銅の線の太さは 1.6 mm か 2.0 mm が一般的だ。');ev(1.2,'tick');ev(2.6,'tick');ev(4,'tick');ev(9,'ok');

// ---------- 4 コンセントの穴 ----------
scene(11,'コンセントの穴は、左右でちがう',TAGWO,(u,d,t)=>{bgPlant(t);const a=seg(u,.3,1);
  const hl=(u>1.2&&u<4.4?'L':'')+(u>4.4&&u<8.5?'R':'')+(u>7.2?'G':'');
  woOutlet(420,330,2.4,a,{hl:u>8.5?'LR':hl});
  pill('左の穴は、少し長い',140,282,INK,{a:seg(u,1.2,1.9),size:20});txt('中性線の側（接地側）',140,322,18,INK,{w:700,a:seg(u,1.6,2.3)});arrow(240,282,338,282,INK,{a:seg(u,1.4,2.1),lw:3});
  pill('右の穴は、電圧側',890,282,RED,{a:seg(u,4.4,5.1),size:20});arrow(815,282,545,282,RED,{a:seg(u,4.6,5.3),lw:3});
  txt('アース用の穴',140,440,18,GREEN,{w:700,a:seg(u,7.2,7.9)});txt('（3 つ穴のもの）',140,466,16,GREEN,{w:700,a:seg(u,7.2,7.9)});arrow(215,436,392,428,GREEN,{a:seg(u,7.2,7.9),lw:2.5});
  // スイッチの図
  const ca=seg(u,5.6,6.4);card(740,360,500,230,TEAL,ca,0);txt('スイッチは、電圧側の線を切る',990,388,18,TEAL,{w:900,a:ca});
  const cl=u<8.6?1:0,opn=ease(seg(u,8.6,9.2))*(u<8.6?0:1);
  line(840,440,900,440,RED,5,{a:ca});line(900,440,960,440-opn*34,RED,5,{a:ca});line(960,440,1100,440,RED,5,{a:ca*(1-opn*.65)});circ(900,440,6,INK,{a:ca});circ(960,440,6,INK,{a:ca});
  line(840,500,1100,500,INK,5,{a:ca});
  rr(1100,420,110,100,10,{fill:'rgba(8,16,30,.95)',stroke:BLUE,lw:3,a:ca});txt('器具',1155,470,22,INK,{w:900,a:ca});
  txt('電圧側',828,440,15,RED,{al:'right',w:700,a:ca});txt('中性線',828,500,15,INK,{al:'right',w:700,a:ca});
  if(cl){woFlow([[840,440],[1100,440]],t,GOLD,ca,4,.3,4);woFlow([[840,500],[1100,500]],t,GOLD2,ca,4,.3,4)}
  txt('切ったとき、器具の側に電圧が残らない',990,558,17,GOLD,{w:900,a:seg(u,9.3,10)})},'cool');
cap(.5,5.5,'コンセントの穴は、左が少し長い。左は中性線の側、右は電圧側だ。');cap(5.8,10.5,'スイッチは電圧側の線を切る。切ったとき、器具の側に電圧が残らないようにするためだ。');ev(1.3,'tick');ev(4.5,'tick');ev(7.3,'tick');ev(9,'click');

// ---------- 5 15 A の意味 ----------
scene(12,'15 A の意味',TAGWO,(u,d,t)=>{bgPlant(t);
  const a=seg(u,.3,1);big('100 V × 15 A ＝ 1,500 W',640,80,46,GOLD,seg(u,.4,1.2));
  card(100,150,230,370,BLUE,a,0);woOutlet(215,265,.8,a);woOutlet(215,415,.8,a);txt('2 口',215,500,18,INK,{w:900,a});
  const A=[[265,'機器 A',700,3],[415,'機器 B',800,5.6]];
  A.forEach(q=>{const aa=out(seg(u,q[3],q[3]+.8));rr(430,q[0]-42,230,84,12,{fill:'rgba(8,16,30,.95)',stroke:TEAL,lw:2.5,a:aa});txt(q[1],545,q[0]-12,22,INK,{w:900,a:aa});txt(q[2]+' W（例）',545,q[0]+20,20,TEAL,{w:700,a:aa});
    const pts=[[262,q[0]],[430,q[0]]];path(pts,aa,GOLD,4,{a:aa});woFlow(pts,t,GOLD2,aa,3,.4,4)});
  const tot=u<3?0:(700*ease(seg(u,3.2,4.2))+800*ease(seg(u,5.8,6.8))),gx=760,gw=440,gy=330;
  txt('1 か所の合計',gx,262,22,INK,{al:'left',w:900,a:seg(u,2,2.8)});
  const fa=seg(u,2,2.8);rr(gx,gy-30,gw,60,12,{fill:'rgba(8,16,30,.9)',stroke:DIM,lw:2,a:fa});
  const fw=gw*tot/1800;if(fw>2)rr(gx+2,gy-28,Math.min(fw,gw-4),56,10,{fill:tot>1450?GOLD:GREEN,a:fa,glow:tot>1450?GOLD:null});
  const lx=gx+gw*1500/1800;line(lx,gy-48,lx,gy+48,RED,4,{a:fa,glow:RED,blur:8});txt('1,500 W',lx,gy-66,20,RED,{w:900,a:fa});
  big((Math.round(tot/10)*10).toLocaleString('en-US')+' W',gx+gw/2,gy+88,36,tot>1450?GOLD:INK,fa);
  pill('例（説明用の数字）。実際の値は機器の表示を見る',990,200,TEAL,{a:seg(u,2.4,3.2),size:16});
  pill('2 口でも、1 か所の合計で 1,500 W まで',900,570,GOLD,{a:seg(u,8.5,9.3),size:21});woNote()},'bright');
cap(.5,6.5,'100 V で 15 A は、1,500 W。コンセント 1 か所は、この数が上限だ。');cap(6.8,11.5,'2 口あっても、合計で 1,500 W まで。足し算で考える。');ev(3,'click');ev(5.6,'click');ev(7,'up');ev(9,'ok');

// ---------- 6 1 つの回路に 3 か所 ----------
scene(13,'同じ回路は、合計で決まる',TAGWO,(u,d,t)=>{bgPlant(t);
  const a=seg(u,.3,1),trip=u>7.6,on=trip?0:1,rampB=ease(seg(u,5.4,6.2));
  const cur=trip?24*(1-ease(seg(u,8.6,9.4))):(12*ease(seg(u,3,3.8))+12*rampB);
  rr(50,180,180,290,12,{fill:'rgba(8,16,30,.95)',stroke:BLUE,lw:3,a,glow:BLUE,blur:12});txt('分電盤',140,208,22,INK,{w:900,a});
  woBreaker(140,330,trip?0:1,a);
  const rooms=[[190,'部屋 A','ドライヤー  1,200 W（例）',3],[325,'部屋 B','電気ケトル  1,200 W（例）',5.4],[460,'部屋 C','明かりだけ',0]];
  const trunk=[[230,325],[330,325]];line(330,190,330,460,trip?'#566177':GOLD,4,{a});line(230,325,330,325,trip?'#566177':GOLD,4,{a});
  rooms.forEach((r,i)=>{const y=r[0],ra=out(seg(u,.6+i*.5,1.3+i*.5)),lit=on?1:0;line(330,y,420,y,trip?'#566177':GOLD,4,{a:ra});
    rr(420,y-60,360,120,12,{fill:'rgba(8,16,30,.95)',stroke:lit?GOLD:'#566177',lw:2.5,a:ra});txt(r[1],450,y-34,18,TEAL,{al:'left',w:900,a:ra});
    const act=r[3]?(u>r[3]?1:0):1;txt(r[2],450,y+8,20,act?INK:DIM,{al:'left',w:700,a:ra});
    circ(740,y-30,13,mix('#1b2638',GOLD2,lit),{a:ra,glow:lit?GOLD2:null,blur:16});woOutlet(740,y+22,.22,ra,{ground:false})});
  if(!trip){woFlow([[230,325],[330,325],[330,190],[420,190]],t,GOLD2,seg(u,3,3.6),3,.35,4);woFlow([[330,325],[420,325]],t,GOLD2,seg(u,5.4,6),3,.35,4);woFlow([[330,325],[330,460],[420,460]],t,GOLD2,a,2,.3,3.5)}
  // 合計ゲージ
  const gx=960,gt=150,gb=550,ga=seg(u,2,2.8);txt('この回路の合計',1010,118,20,INK,{w:900,a:ga});
  rr(gx,gt,60,gb-gt,10,{fill:'rgba(8,16,30,.9)',stroke:DIM,lw:2,a:ga});const fh=(gb-gt-4)*Math.min(cur,30)/30;if(fh>2)rr(gx+2,gb-2-fh,56,fh,8,{fill:cur>20?RED:GREEN,a:ga,glow:cur>20?RED:null,blur:12});
  const ly=gb-(gb-gt)*20/30;line(gx-16,ly,gx+76,ly,RED,4,{a:ga});txt('20 A',gx+92,ly,20,RED,{al:'left',w:900,a:ga});
  if(cur>.5)txt(Math.round(cur)+' A',gx+92,gb-(gb-gt)*Math.min(cur,30)/30+(Math.abs(ly-(gb-(gb-gt)*Math.min(cur,30)/30))<26?32:0),24,cur>20?RED:INK,{al:'left',w:900,a:ga});
  if(trip)pill('遮断器が落ちた。この回路は、全部止まる',640,60,RED,{a:seg(u,7.8,8.5),size:21,glow:RED});
  pill('別の部屋なのに落ちた ＝ 同じ回路だった',640,616,GOLD,{a:seg(u,10.8,11.6),size:20});woNote()},'tense');
cap(.5,6.5,'分電盤の 20 A の遮断器から、1 つの回路が、いくつもの部屋のコンセントへ分かれていく。');cap(6.8,12.5,'同じ回路の合計が 20 A を超えると、遮断器が落ちる。例では 1,200 W が 2 つで、24 A だ。');ev(3,'click');ev(5.6,'click');ev(7.6,'alarm');ev(7.7,'thud');ev(11,'ok');

// ---------- 7 線の太さと熱 ----------
scene(12,'線の太さと熱',TAGWO,(u,d,t)=>{bgPlant(t);
  const L=[[200,12,'細い線',3.5],[430,56,'太い線',0]];
  L.forEach((q,i)=>{const y=q[0],th=q[1],a=seg(u,.4+i*4,1.2+i*4),k=i?0:ease(seg(u,3,7.5)),col=mix('#8793a8',RED,k);
    txt(q[2],130,y,24,INK,{w:900,a});rr(220,y-th/2,680,th,th/2,{fill:mix('#10141c','#7a2f2a',k*.9),stroke:col,lw:3,a,glow:k>.3?RED:null,blur:12});
    const n=8,r=i?6:4;for(let j=0;j<n;j++){const p=((t*.18)+j/n)%1;circ(220+th/2+p*(680-th),y+Math.sin(t*9+j)*k*1.5,r,GOLD2,{a,glow:GOLD,blur:8})}
    if(!i){woHeat(240,880,y-14,k,t,a,6);txt('熱を持つ',1010,y,26,RED,{w:900,a:seg(u,6,6.8)})}
    else{txt('平気',1010,y,26,GREEN,{w:900,a:seg(u,10,10.8)});check(1100,y,34,GREEN,seg(u,10,10.8))}
    pill(i?'同じ粒の数でも、通り道が広い':'同じ粒の数でも、通り道がせまい',560,y+th/2+(i?34:26),i?GREEN:RED,{a:seg(u,1+i*4,1.8+i*4),size:17})});
  pill('安全に流せる電流（許容電流）は、線の太さで決まる',640,310,TEAL,{a:seg(u,7.6,8.4),size:18});
  const oa=seg(u,9.6,10.4);pill('1 線の太さを決める',470,590,GOLD,{a:oa,size:21});arrow(600,590,690,590,DIM,{a:oa,lw:4});pill('2 遮断器を決める',830,590,GOLD,{a:oa,size:21})},'tense');
cap(.5,6.5,'細い線に電流を流すと、熱を持つ。送電線と同じ理屈だ。');cap(6.8,11.5,'線の太さで、安全に流せる電流が決まる。線を決めてから、遮断器を決める。');ev(2,'tick');ev(5,'buzz');ev(6.3,'up');ev(10,'ok');

// ---------- 8 200 V ----------
function woOutlet200(px,py,s,a=1){x.save();x.translate(px,py);x.scale(s,s);rr(-60,-85,120,170,14,{fill:'#1a2740',stroke:TEAL,lw:3/s,a});rr(-36,-30,34,12,3,{fill:'#0a1020',stroke:'#6b7689',lw:2/s,a});rr(8,-48,12,44,3,{fill:'#0a1020',stroke:'#6b7689',lw:2/s,a});circ(0,40,8,'#0a1020',{a});circ(0,40,8,'#6b7689',{stroke:1,lw:2/s,a});x.restore()}
scene(12,'200 V なら、電流は半分',TAGWO,(u,d,t)=>{bgPlant(t);
  const P=[[40,'100 V の機器',INK,8,4,1],[660,'200 V の機器',RED,4,1,2]];
  P.forEach((q,i)=>{const px=q[0],a=seg(u,.4+i*3,1.2+i*3);card(px,80,580,470,q[2],a,0);txt(q[1],px+290,118,28,q[2],{w:900,a});
    txt('同じ電力',px+290,160,19,GOLD,{w:700,a});
    line(px+40,215,px+540,215,q[2],6,{a,glow:q[2]});const n=q[3];for(let j=0;j<n;j++){const p=((t*.22)+j/n)%1;circ(px+40+p*500,215,6,GOLD2,{glow:GOLD,blur:12,a})}
    txt(i?'電流：半分':'電流：ふつう',px+40,265,22,GOLD,{al:'left',w:900,a});
    txt('線の発熱',px+40,325,22,RED,{al:'left',w:900,a});
    const cols=2,cs=34,cnt=q[4];for(let j=0;j<cnt;j++){const sa=a*out(seg(u,3.6+i*3.4+j*.12,4.1+i*3.4+j*.12));rr(px+40+(j%cols)*(cs+6),355+Math.floor(j/cols)*(cs+6),cs,cs,5,{fill:mix('#7a2f2a',RED,.7),stroke:RED,lw:2,a:sa,glow:RED,blur:8})}
    txt(i?'4 分の 1':'ふつう',px+190,i?372:395,26,i?GREEN:RED,{al:'left',w:900,a:seg(u,4.4+i*3.4,5.2+i*3.4)});
    if(i)woOutlet200(px+500,470,.5,seg(u,8.2,9));else woOutlet(px+500,470,.5,a,{ground:true});
    txt(i?'200 V 用は、形がちがう':'ふつうのコンセント',px+300,470,17,i?TEAL:DIM,{al:'right',w:700,a:i?seg(u,8.4,9.2):a});
    if(i)txt('まちがえて差せないように',px+300,496,17,TEAL,{al:'right',w:700,a:seg(u,8.6,9.4)})});
  pill('高い電圧で送る理由と、同じ理屈',640,600,GOLD,{a:seg(u,10,10.8),size:20});woNote()},'cool');
cap(.5,6.5,'200 V の機器は、同じ電力なら、電流が半分ですむ。線の発熱は 4 分の 1 になる。');cap(6.8,11.5,'高い電圧で送る理由と同じ理屈が、家の中にもある。');ev(2,'tick');ev(5.2,'dn');ev(7,'ok');ev(8.6,'tick');

// ---------- 9 つなぎ目 ----------
scene(12,'弱点は、つなぎ目',TAGWO,(u,d,t)=>{bgPlant(t);
  const a=seg(u,.3,1),k=ease(seg(u,3.5,7));
  // プラグの刃（ゆるく、かたむいて当たっている）
  rr(90,255,220,150,14,{fill:'rgba(8,16,30,.95)',stroke:BLUE,lw:3,a});txt('プラグ',200,330,22,INK,{w:900,a});
  x.save();x.globalAlpha*=a;x.translate(310,330);x.rotate(.1);rr(0,-24,300,48,5,{fill:'#aab4c6',stroke:'#e9edf5',lw:2});x.restore();
  rr(640,300,330,100,10,{fill:'#2a3550',stroke:'#8793a8',lw:3,a});txt('コンセントの受け',805,350,20,INK,{w:700,a});
  const pts=[[110,450],[600,450],[620,360],[1000,360]];
  circ(612,332,34*k+4,'rgba(240,117,106,.35)',{a:a*(.4+.6*k),glow:RED,blur:30});circ(612,332,7,mix('#aab4c6',RED,k),{glow:RED,blur:14,a});
  // 粒は 1 点にしぼられて通る
  for(let i=0;i<7;i++){const p=((t*.2)+i/7)%1,q=along([[300,330],[610,332],[1000,350]],p);circ(q[0],q[1],4,GOLD2,{glow:GOLD,blur:8,a:a*seg(u,1.4,2)})}
  woHeat(560,664,300,k,t,a,3);
  pill('接する面が、小さい',612,196,RED,{a:seg(u,2.4,3.2),size:20});arrow(612,222,612,310,RED,{a:seg(u,2.6,3.3),lw:3});
  txt('そこだけ、抵抗が大きくなって熱を持つ',634,236,16,RED,{al:'left',w:700,a:seg(u,5,5.8)});
  // 遮断器は気づかない
  const ba=seg(u,7.4,8.2);rr(110,490,300,90,12,{fill:'rgba(8,16,30,.95)',stroke:BLUE,lw:3,a:ba});txt('遮断器',200,525,22,INK,{w:900,a:ba});txt('電流の大きさしか見ていない',260,556,15,DIM,{w:700,a:ba});
  pill('定格の内側だから、動かない',680,535,GOLD,{a:seg(u,8.4,9.2),size:20});
  const sa=seg(u,9.8,10.6);  pill('熱い',930,480,RED,{a:sa,size:20});pill('変色',1020,480,RED,{a:sa,size:20});pill('ゆるい',1110,480,RED,{a:sa,size:20});
  txt('こんなときは、使うのをやめて、電気工事店へ',1010,520,16,INK,{w:700,a:sa,al:'center'})},'tense');
cap(.5,6.5,'弱点は、つなぎ目だ。プラグがゆるいと、接する面が小さくなり、そこだけ熱を持つ。');cap(6.8,11.5,'遮断器は電流しか見ていない。定格の内側の過熱には、気づけない。');ev(2.4,'tick');ev(5,'buzz');ev(8.4,'ok');ev(10,'alarm');

// ---------- 10 しめ ----------
scene(7,'',TAGWO,(u,d,t)=>{endcard(u,t,'熱い、変色、ゆるい。それが、やめるサイン。','線を決めてから、遮断器を決める')},'bright');
cap(.8,6.5,'熱い、変色、ゆるい。それが、使うのをやめるサイン。');ev(2,'big');
