const TAGC=['HOW A CENTRAL BANK MOVES MONEY',GOLD];
// ---------- 台本内の小さな部品（cb 接頭辞）----------
const cbL=(a,b,k)=>a+(b-a)*k;
function cbNote(a=1){txt('図は説明用のイメージ',1244,702,20,DIM,{al:'right',w:700,a})}
function cbKey(u,K){if(u<=K[0][0])return K[0][1];for(let i=0;i<K.length-1;i++){if(u<K[i+1][0]){return cbL(K[i][1],K[i+1][1],ease(seg(u,K[i][0],K[i+1][0])))}}return K[K.length-1][1]}
function cbArc(x1,y1,x2,y2,h,p){return[cbL(x1,x2,p),cbL(y1,y2,p)-h*Math.sin(Math.PI*p)]}
// 平たい硬貨（口座の中に積む）
function cbDisc(px,py,rx,a=1,o={}){if(a<=0)return;x.save();x.globalAlpha*=a;const ry=rx*.42;if(o.glow){x.shadowColor=GOLD;x.shadowBlur=o.blur||14}
  x.fillStyle=o.dark||'#8f7216';x.beginPath();x.ellipse(px,py+rx*.16,rx,ry,0,0,7);x.fill();
  x.fillStyle=o.col||GOLD;x.beginPath();x.ellipse(px,py,rx,ry,0,0,7);x.fill();x.shadowBlur=0;
  x.strokeStyle='#F6E7A8';x.lineWidth=1.6;x.beginPath();x.ellipse(px,py,rx*.62,ry*.62,0,0,7);x.stroke();x.restore()}
// 硬貨の山。n は小数でもよい（最後の 1 枚が半透明になる）。per 枚ごとに列を増やす
function cbStack(px,by,n,rx,a=1,per=7,o={}){const cols=Math.max(1,Math.ceil(n/per-1e-6)),sp=rx*2+10;for(let i=0;i<Math.ceil(n-1e-6);i++){const c=Math.floor(i/per),r=i%per;cbDisc(px+(c-(cols-1)/2)*sp,by-r*rx*.52,rx,a*clamp(n-i),o)}}
// 口座（箱＋名前＋硬貨の山）
function cbAcct(px,py,w,h,label,col,n,a=1,o={}){rr(px,py,w,h,16,{fill:'rgba(8,16,30,.95)',stroke:col,lw:3,a,glow:o.hl?col:null,blur:18});txt(label,px+18,py+30,o.size||34,col,{al:'left',w:900,a});cbStack(px+(o.sx??w*.68),py+h-22,n,o.rx||24,a,o.per||6,o.co)}
// 国債（紙の証書）
function cbBond(px,py,a=1,s=1,col=BLUE){if(a<=0)return;const w=92*s,h=60*s;rr(px-w/2,py-h/2,w,h,7*s,{fill:'#10213f',stroke:col,lw:2.6,a,glow:col,blur:10});line(px-w/2+10*s,py+h/2-12*s,px+w/2-10*s,py+h/2-12*s,col,2,{a:a*.7});txt('国債',px,py-6*s,Math.round(24*s),INK,{w:900,a})}
function cbBondStack(px,by,n,a=1){for(let i=0;i<Math.ceil(n-1e-6);i++)cbBond(px,by-30-i*17,a*clamp(n-i),.9)}
// きらめき。k 0→1
function cbSpark(px,py,k,col=GOLD,r=70){if(k<=0||k>=1)return;ring(px,py,10+k*r,col,(1-k)*.9,4);for(let i=0;i<8;i++){const q=i/8*Math.PI*2+.3,r1=cbL(r*.3,r*.95,k),r2=cbL(r*.1,r*.7,k);line(px+Math.cos(q)*r1,py+Math.sin(q)*r1,px+Math.cos(q)*r2,py+Math.sin(q)*r2,col,3,{a:1-k})}}
// ふき消え。k 0→1（硬貨が上へほどけて消える）
function cbPoof(px,py,k,col=RED){if(k<=0||k>=1)return;ring(px,py,14+k*70,col,(1-k)*.9,5);for(let i=0;i<16;i++){const q=rnd(i+3)*6.28,r=14+k*100*(.4+rnd(i+9));circ(px+Math.cos(q)*r,py-k*50+Math.sin(q)*r*.6,9*(1-k)+2,col,{a:(1-k)*.95,glow:col,blur:10})}}
function cbPen(px,py,a=1){x.save();x.globalAlpha*=a;x.translate(px,py);x.rotate(-.9);x.fillStyle=INK;x.shadowColor=GOLD;x.shadowBlur=10;x.beginPath();x.roundRect(-8,-70,16,60,4);x.fill();x.fillStyle=GOLD;x.beginPath();x.moveTo(-8,-10);x.lineTo(8,-10);x.lineTo(0,10);x.closePath();x.fill();x.restore()}
// 帳簿のカード。lines は書きこまれた行の数（小数で伸びる）
function cbLedger(px,py,w,h,lines,a=1,col=GOLD){rr(px,py,w,h,12,{fill:'rgba(8,16,30,.95)',stroke:col,lw:2.6,a});txt('帳簿',px+18,py+30,34,col,{al:'left',w:900,a});for(let i=0;i<3;i++){const k=clamp(lines-i),yy=py+66+i*(h-86)/2;line(px+18,yy,px+18+(w-36)*(i<2?1:.7)*k,yy,i===2?col:DIM,i===2?5:2.5,{a:a*(i===2?1:.5)})}}
// タンク：中の硬貨の数と水位で、世の中の当座預金の量を表す
function cbTank(px,py,w,h,lv,a=1,t=0){const top=py+h-8-lv*(h-16);rr(px,py,w,h,12,{fill:'rgba(8,16,30,.7)',stroke:DIM,lw:3,a});
  x.save();x.globalAlpha*=a;x.beginPath();x.roundRect(px+3,py+3,w-6,h-6,10);x.clip();x.fillStyle='rgba(217,184,74,.22)';x.beginPath();x.moveTo(px,py+h);for(let i=0;i<=20;i++){const qx=px+w*i/20;x.lineTo(qx,top+Math.sin(i*.9+t*3)*3)}x.lineTo(px+w,py+h);x.closePath();x.fill();
  const N=Math.round(lv*20),cw=w/4;for(let i=0;i<N;i++){const c=i%3,r=Math.floor(i/3);cbDisc(px+w*.2+c*(w*.3),py+h-22-r*14,Math.min(26,w*.13),1,{})}x.restore()}
function cbCap(s,px,py,col,a,size=34){if(a>0)pill(s,px,py,col,{a,size})}

// ===== 1 題 =====
scene(6,'',TAGC,(u,d,t)=>{bgPlant(t);const a=seg(u,.5,1.5);
  cbAcct(110,470,280,130,'A銀行',TEAL,4,a,{size:30,per:6,rx:22});cbAcct(890,470,280,130,'B銀行',BLUE,4,a,{size:30,per:6,rx:22});
  bank(640,500,'',GOLD,a);
  for(let i=0;i<3;i++){const p=((t*.28)+i/3)%1,q=cbArc(390,500,890,500,120,p);cbDisc(q[0],q[1],20,a*Math.min(1,p*6,(1-p)*6),{glow:1})}
  title('中央銀行のお金の出し入れ','当座預金と、公開市場操作のしくみ',a,{y:215,size:72})},'deep');
cap(1,5.6,'中央銀行は、世の中のお金の量と金利を、どうやって動かしているのだろう。');ev(.6,'ding');

// ===== 2 入口：友だちへの送金 =====
scene(12,'送金 ＝ 銀行どうしは、中央銀行の口座で受け渡す',TAGC,(u,d,t)=>{bgPlant(t);
  const mv=seg(u,5.2,7.6),pa=ease(mv),nA=5-(mv>=1?1:pa),nB=3+(mv>=1?1:pa),panel=seg(u,3.6,4.4);
  rr(250,180,780,236,20,{fill:'rgba(8,16,30,.55)',stroke:GOLD,lw:3,a:panel,glow:GOLD,blur:12});txt('中央銀行の中',640,208,28,GOLD,{w:900,a:panel});
  cbAcct(280,226,340,170,'A銀行',TEAL,nA,panel,{size:34,sx:240,rx:22});cbAcct(660,226,340,170,'B銀行',BLUE,nB,panel,{size:34,sx:240,rx:22});
  // 下の段：人と銀行
  person(120,560,'',TEAL);person(1160,560,'',BLUE);txt('送る人',120,640,26,INK,{w:900});txt('受け取る人',1160,640,26,INK,{w:900});
  bank(340,540,'',TEAL);bank(940,540,'',BLUE);txt('A銀行',340,614,34,TEAL,{w:900});txt('B銀行',940,614,34,BLUE,{w:900});
  line(340,472,340,400,DIM,2.5,{a:panel,dash:[6,7]});line(940,472,940,400,DIM,2.5,{a:panel,dash:[6,7]});
  const s1=seg(u,.8,2.4);arrow(190,540,262,540,DIM,{a:s1,lw:3});arrow(1018,540,1090,540,DIM,{a:seg(u,7.8,8.6),lw:3});
  if(u>.8&&u<3){const q=((u-.8)*.8)%1;ring(120,560,34+q*40,TEAL,(1-q)*.8,3)}
  arrow(600,540,680,540,DIM,{a:seg(u,2.6,3.2),dash:[8,8],lw:3});pill('送金',640,486,GOLD,{a:seg(u,2.4,3),size:34});
  // 当座預金の付けかえ：硬貨が A から B へ
  if(u>5.2&&u<7.6){const q=cbArc(559,318,939,318,90,pa);cbDisc(q[0],q[1],24,1,{glow:1})}
  cbSpark(939,330,seg(u,7.4,8.4),GOLD,60);
  check(1160,478,34,GREEN,seg(u,8.6,9.2));
  cbCap('銀行どうしの受け渡しは、口座の付けかえ',640,660,GOLD,seg(u,9.2,9.8),34);cbNote(seg(u,1,1.6))},'cool');
cap(.5,4.2,'友だちに、別の銀行へ送金する。お金は、どうやって届くのだろう。');cap(4.5,8.8,'銀行どうしの受け渡しは、中央銀行にある口座の数字の付けかえで済む。');cap(9,11.6,'この口座が当座預金。いわば、銀行にとってのお金だ。');ev(2.6,'tick');ev(5.2,'whoosh');ev(7.6,'ok');

// ===== 3 資金を出す：国債を買う。代金は、どこから？ =====
scene(13,'資金を出す ＝ 国債を買う。代金は書きこむだけ',TAGC,(u,d,t)=>{bgPlant(t);
  const bx=ease(seg(u,1,3)),land=seg(u,3,3.4);
  bank(190,330,'',GOLD);txt('中央銀行',190,402,34,GOLD,{w:900});
  // 右：銀行の当座預金と国債の棚
  const wr=ease(seg(u,7.4,8.4)),nA=3+wr;cbAcct(740,200,460,180,'銀行の当座預金',TEAL,nA,1,{size:34,sx:340,rx:24,hl:wr>0&&wr<1});
  rr(740,440,460,120,16,{fill:'rgba(8,16,30,.95)',stroke:BLUE,lw:3});txt('銀行の国債',760,470,34,BLUE,{al:'left',w:900});
  if(bx<.999){const q=cbArc(1070,510,300,372,0,bx);cbBond(q[0],q[1],1,1)}else{cbBond(300,372,1,1)}
  if(bx<.05)cbBond(1070,510,1,1);
  // 「集めたお金」の金庫：減らない
  rr(70,470,300,120,16,{fill:'rgba(8,16,30,.95)',stroke:DIM,lw:3,a:seg(u,3.4,4)});txt('集めたお金',90,502,34,DIM,{al:'left',w:900,a:seg(u,3.4,4)});cbStack(300,568,4,22,seg(u,3.4,4)*.9,6,{col:'#9aa3b4',dark:'#5b6272'});
  const q1=seg(u,4,4.8),q2=seg(u,5.2,6);
  arrow(380,500,730,330,DIM,{a:q1*(1-q2*.5),dash:[10,8],lw:4});
  pill('代金は、どこから？',520,408,GOLD,{a:q1*(1-seg(u,5.2,5.6)),size:36});
  if(q2>0){txt('×',555,415,96,RED,{w:900,a:q2,glow:RED});txt('そのまま',220,624,36,RED,{w:900,a:q2})}
  // 書きこむ
  const wl=seg(u,6,7.4);rr(450,200,250,150,14,{fill:'rgba(8,16,30,.95)',stroke:GOLD,lw:2.6,a:seg(u,5.8,6.3)});
  if(wl>0){cbLedger(450,200,250,150,wl*3,1);cbPen(470+Math.min(wl*3,3)%1*170,330,seg(u,5.8,6.3)*(1-seg(u,7.6,8)))}
  if(wr>0&&wr<1){const q=cbArc(700,300,860,300,0,wr);circ(q[0],q[1],12,GOLD,{glow:GOLD,blur:24});circ(q[0],q[1],5,'#fff')}
  cbSpark(870,310,seg(u,8.2,9.4),GOLD,80);
  cbCap('中央銀行が、口座に数字を書きこむだけ',640,640,GREEN,seg(u,8.6,9.2),34);cbNote(seg(u,1,1.6))},'road');
cap(.4,4.2,'資金を出したいとき、中央銀行は銀行から国債を買う。代金は、どこから出るのだろう。');cap(4.5,8.6,'どこかから集めたお金を運ぶのではない。口座に数字を書きこむだけだ。');cap(8.9,12.6,'紙幣を刷って払うのでもない。こうして、銀行の当座預金が増える。');ev(1,'whoosh');ev(4,'tick');ev(5.2,'no');ev(7.8,'ok');ev(8.3,'ding');

// ===== 4 帳簿は、両側が同時に動く =====
function cbBeam(cx,cy,L,ang,a=1){const ex=Math.cos(ang)*L,ey=Math.sin(ang)*L;line(cx,cy+8,cx-60,cy+170,DIM,4,{a});line(cx,cy+8,cx+60,cy+170,DIM,4,{a});line(cx-90,cy+170,cx+90,cy+170,DIM,5,{a});
  line(cx-ex,cy-ey,cx+ex,cy+ey,INK,8,{a,glow:GOLD,blur:10});circ(cx,cy,14,GOLD,{a,glow:GOLD});
  for(const s of[-1,1]){const px=cx+s*ex,py=cy+s*ey;line(px,py,px,py+34,DIM,3,{a});line(px-110,py+34,px+110,py+34,GOLD2,6,{a})}return[[cx-ex,cy-ey+34],[cx+ex,cy+ey+34]]}
scene(12,'同時に増える ＝ 帳簿の両側は、いつもそろう',TAGC,(u,d,t)=>{bgPlant(t);
  const c1=ease(seg(u,1.4,2.4)),b1=ease(seg(u,4.6,5.6)),osc=u>5.6?Math.sin((u-5.6)*14)*.06*Math.exp(-(u-5.6)*2.6):0;
  const wl=2+b1,wr=2+c1,ang=clamp((wr-wl)*.2,-.3,.3)+osc,P=cbBeam(450,330,235,ang);
  cbBondStack(P[0][0],P[0][1],2,1);cbStack(P[1][0],P[1][1]-6,2+c1,24,1,6);
  if(c1>0&&c1<1){cbDisc(P[1][0],P[1][1]-6-(1-c1)*150-20,24,c1,{glow:1})}
  if(b1>0&&b1<1){cbBond(P[0][0],P[0][1]-30-34-(1-b1)*150,1,.9)}else if(b1>=1)cbBond(P[0][0],P[0][1]-30-34,1,.9);
  txt('持っているもの',P[0][0],P[0][1]+68,34,INK,{w:900});txt('国債',P[0][0],P[0][1]+110,40,BLUE,{w:900});
  txt('負っているもの',P[1][0],P[1][1]+68,34,INK,{w:900});txt('当座預金',P[1][0],P[1][1]+104,40,GOLD,{w:900});
  const bad=seg(u,2.6,3.2)*(1-seg(u,4.4,4.8));if(bad>0)pill('合わない',450,215,RED,{a:bad,size:40});
  const ok=seg(u,6.2,6.8);if(ok>0){check(450,215,50,GREEN,ok);cbCap('いつも、両側が同じ額',640,660,GREEN,seg(u,7,7.6),34)}
  // 世の中の当座預金のタンク
  const lv=.4+.3*c1;cbTank(990,220,150,300,lv,1,t);txt('世の中の',1065,548,34,INK,{w:900});txt('当座預金',1065,596,40,GOLD,{w:900});
  if(c1>0&&c1<1)circ(1065,260,10,GOLD,{glow:GOLD});
  const up=seg(u,8,8.6);if(up>0)txt('増えた',1065,196,38,GREEN,{w:900,a:up});cbNote(seg(u,1,1.6))},'warm');
cap(.4,4.4,'当座預金だけが増えたら、帳簿は合わなくなる。天びんが傾いてしまう。');cap(4.7,8,'そこで国債も、同じ額だけ同時に増える。帳簿の両側は、いつもそろう。');cap(8.2,11.6,'その結果、世の中の当座預金の量が増える。');ev(1.6,'ding');ev(2.8,'no');ev(5,'whoosh');ev(6.2,'ok');ev(8,'up');

// ===== 5 資金を引きあげる：売ると、口座の数字が消える =====
scene(12,'資金を引きあげる ＝ 逆のことをする',TAGC,(u,d,t)=>{bgPlant(t);
  const bx=ease(seg(u,1.2,3.2)),cx=ease(seg(u,3,5)),n=cbL(4,3,seg(u,5,5.4)),lv=cbKey(u,[[0,.66],[5,.66],[8,.36],[12,.36]]);
  bank(170,330,'',GOLD);txt('中央銀行',170,402,34,GOLD,{w:900});
  cbAcct(400,200,420,180,'銀行の当座預金',TEAL,n,1,{size:34,sx:310,rx:24,hl:u>3&&u<5.4});
  rr(400,440,420,120,16,{fill:'rgba(8,16,30,.95)',stroke:BLUE,lw:3});txt('銀行の国債',420,470,34,BLUE,{al:'left',w:900});
  if(bx<.001)cbBond(280,372,1,1);else if(bx<.999){const q=cbArc(280,372,700,512,0,bx);cbBond(q[0],q[1],1,1)}else cbBond(700,512,1,1);
  // 硬貨が中央銀行へ渡り、そこで消える
  if(u>3&&u<5.2){const q=cbArc(710,330,230,330,60,cx);cbDisc(q[0],q[1],24,1-seg(u,4.6,5.2),{glow:1})}
  cbPoof(210,320,seg(u,4.8,6.2));
  if(u>5.2){txt('消える',170,226,42,RED,{w:900,a:seg(u,5.2,5.8)*(1-seg(u,7.4,8))})}
  cbTank(960,200,150,330,lv,1,t);txt('世の中の',1035,558,34,INK,{w:900});txt('当座預金',1035,606,40,GOLD,{w:900});
  if(u>5.4)txt('減った',1035,176,38,RED,{w:900,a:seg(u,6,6.6)});
  cbCap('国債を売ると、当座預金は消える',620,656,RED,seg(u,6.4,7)*(1-seg(u,8.6,9)),34);
  cbCap('買うと増え、売ると減る。これが公開市場操作',620,656,GOLD,seg(u,9.2,9.8),34);
  cbNote(seg(u,1,1.6))},'cool');
cap(.4,5.4,'引きあげたいときは、逆をする。中央銀行が国債を売ると、銀行は代金を当座預金から払う。');cap(5.7,11.4,'払われた数字は消える。買えば増え、売れば減る。市場での売買による調節が、公開市場操作だ。');ev(1.2,'whoosh');ev(3,'whoosh');ev(5,'down');ev(9.2,'ok');

// ===== 6 量と金利：お金が余れば、貸し賃は下がる =====
scene(13,'金利が動く ＝ お金が余れば、貸し賃は下がる',TAGC,(u,d,t)=>{bgPlant(t);
  const lv=cbKey(u,[[0,.45],[1.5,.45],[5,.9],[7,.9],[9.5,.12],[11.5,.12],[13,.45]]),X0=520,Y0=590,fn=px=>Y0-290*Math.exp(-(px-X0)/170)-24;
  cbTank(110,210,200,330,lv,1,t);txt('世の中の',210,566,34,INK,{w:900});txt('当座預金',210,614,40,GOLD,{w:900});
  axes(X0,Y0,640,330,'当座預金の量','貸し賃',1);curve(fn,X0,X0+620,TEAL,1,5);
  const mx=X0+30+lv*560,my=fn(mx);line(mx,my,mx,Y0,GOLD,3,{dash:[8,6]});circ(mx,my,13,GOLD,{glow:GOLD,blur:24});
  circ(850,372,13,GOLD,{glow:GOLD,blur:20});txt('貸し賃（短期金利）',878,372,36,GOLD,{w:900,al:'left'});
  const hi=lv>.6,lo=lv<.3;
  txt(hi?'当座預金が余っている → 貸し賃は下がる':lo?'当座預金が足りない → 貸し賃は上がる':'',800,206,36,hi?GREEN:RED,{w:900});
  cbCap('量を増やしたり減らしたりして、金利を導く',800,650,TEAL,seg(u,10.6,11.2),34);cbNote(seg(u,1,1.6))},'road');
cap(.4,3.6,'銀行は、足りない分を1晩だけ借りる。その貸し賃が、短期金利だ。');cap(3.9,8.4,'当座預金が余れば、貸し賃は下がる。足りなくなれば、上がる。');cap(8.7,12.4,'中央銀行は、量を増減させて、短期金利をねらった水準へ導く。');ev(1.5,'up');ev(5,'dn');ev(9.5,'up');ev(10.8,'ok');

// ===== 7 上限と下限：金利の通り道 =====
scene(14,'上限と下限 ＝ 金利の通り道',TAGC,(u,d,t)=>{bgPlant(t);
  const X0=110,X1=830,CE=290,FL=500,pr=seg(u,.8,10),raw=px=>395+150*Math.sin((px-X0)*.0125+.5)+70*Math.sin((px-X0)*.036),CL=v=>clamp(v,CE,FL);
  const a1=seg(u,.6,1.2),a2=seg(u,3,3.6);
  rr(X0-10,CE,X1-X0+20,FL-CE,0,{fill:'rgba(92,195,199,.06)',a:a1});
  line(X0,CE,X1,CE,RED,4,{a:a1,glow:RED,blur:10});line(X0,FL,X1,FL,GREEN,4,{a:a2,glow:GREEN,blur:10});
  // 通り道をはみ出そうとする線（うすい）と、実際の金利（金色）
  const xe=X0+(X1-X0)*pr;
  x.save();x.globalAlpha*=.4*a1;x.strokeStyle=DIM;x.lineWidth=3;x.setLineDash([6,8]);x.beginPath();for(let px=X0;px<=xe;px+=6){const py=raw(px);px===X0?x.moveTo(px,py):x.lineTo(px,py)}x.stroke();x.restore();
  x.save();x.strokeStyle=GOLD;x.lineWidth=6;x.lineJoin='round';x.shadowColor=GOLD;x.shadowBlur=14;x.beginPath();for(let px=X0;px<=xe;px+=4){const py=CL(raw(px));px===X0?x.moveTo(px,py):x.lineTo(px,py)}x.stroke();x.restore();
  if(pr>0){const cy=CL(raw(xe));circ(xe,cy,11,'#fff',{glow:GOLD,blur:22});
    const over=raw(xe)<CE,under=raw(xe)>FL;
    if(over){ring(xe,CE,18+(t*40)%30,RED,.7,4)}if(under){ring(xe,FL,18+(t*40)%30,GREEN,.7,4)}}
  txt('時間',X1-4,FL+120,24,DIM,{al:'right',w:700,a:a1*0});
  // 右の札
  card(870,200,380,150,RED,a1,0);txt('上限',892,238,44,RED,{al:'left',w:900,a:a1});txt('中央銀行が',892,282,32,INK,{al:'left',w:700,a:a1});txt('いつでも貸す金利',892,318,32,INK,{al:'left',w:700,a:a1});
  card(870,420,380,150,GREEN,a2,0);txt('下限',892,458,44,GREEN,{al:'left',w:900,a:a2});txt('当座預金に',892,502,32,INK,{al:'left',w:700,a:a2});txt('つく利息',892,538,32,INK,{al:'left',w:700,a:a2});
  const msg=seg(u,10.6,11.2);cbCap('市場の金利は、この通り道におさまる',560,640,GOLD,msg,34);
  // はみ出しそうなとき、何が起きるか
  if(pr>0){const ov=raw(xe)<CE,un=raw(xe)>FL;if(ov&&u<10)txt('中央銀行から借りられる',Math.min(xe,560),CE-30,32,RED,{w:900,a:.95});if(un&&u<10)txt('口座に置けば利息がつく',Math.min(xe,560),FL+36,32,GREEN,{w:900,a:.95})}
  cbNote(seg(u,1,1.6))},'cool');
cap(.4,6.4,'金利には、通り道がある。上は、中央銀行がいつでも貸す金利。これより高く借りる銀行はいない。');cap(6.7,10.4,'下は、当座預金につく利息。これより安く貸すくらいなら、口座に置いておく。');cap(10.7,13.6,'だから市場の金利は、二つのあいだにおさまる。');ev(.8,'tick');ev(3,'tick');ev(10.6,'ok');

// ===== 8 大規模な買い入れ：国債と当座預金が、並んでふくらむ =====
scene(13,'大規模な買い入れ ＝ 量的緩和',TAGC,(u,d,t)=>{bgPlant(t);
  const g=ease(seg(u,1.2,9.4)),BY=550,H=60+g*220,PX1=210,PX2=420;
  txt('中央銀行の帳簿',110,206,36,DIM,{al:'left',w:900,a:seg(u,.3,.9)});
  rr(PX1-60,BY-H,120,H,8,{fill:'rgba(127,168,245,.28)',stroke:BLUE,lw:3,glow:BLUE,blur:12});rr(PX2-60,BY-H,120,H,8,{fill:'rgba(217,184,74,.28)',stroke:GOLD,lw:3,glow:GOLD,blur:12});
  line(PX1-80,BY,PX2+80,BY,DIM,3);line(PX1-70,BY-H,PX2+70,BY-H,WHITEISH(),2,{dash:[6,6],a:.7});
  txt('国債',PX1,BY+44,40,BLUE,{w:900});txt('当座預金',PX2,BY+42,40,GOLD,{w:900});
  // 銀行（右）
  bank(1060,300,'',TEAL);txt('銀行',1060,372,34,TEAL,{w:900});
  cbAcct(760,430,430,150,'銀行の当座預金',TEAL,1+g*11,1,{size:32,sx:300,rx:20,per:4});
  // 国債が右から左へ、同じ額の当座預金が左から右へ
  if(u>1.2&&u<10){for(let i=0;i<5;i++){const p=((u*.55)+i/5)%1;const q=cbArc(1000,300,PX1+30,BY-H-30,40,p);cbBond(q[0],q[1],Math.min(1,p*6,(1-p)*6),.8);
    const r=cbArc(PX2+30,BY-H,880,500,-50,p);cbDisc(r[0],r[1],18,Math.min(1,p*6,(1-p)*6)*.95,{glow:1})}}
  const tg=seg(u,9.6,10.2);txt('同じ額',PX2+84,BY-H,40,GREEN,{al:'left',w:900,a:tg});
  cbCap('小さな買いと同じ動き。ただ、量が大きい',640,664,GOLD,seg(u,10.6,11.2),34);cbNote(seg(u,1,1.6))},'deep');
cap(.4,5.6,'量的緩和は、国債などを大量に買って、当座預金を増やす政策だ。');cap(5.9,9.8,'国債と当座預金が、同じ額だけ並んでふくらんでいく。');cap(10,12.6,'動きのしくみは、さっきの1回と同じだ。');ev(1.4,'up');ev(5,'tick');ev(9.6,'ok');
function WHITEISH(){return'#cfd8e8'}

// ===== 9 縮める：買い直さないと、満期のぶんだけ減る =====
scene(12,'やめるときは ＝ 満期が来ても、買い直さない',TAGC,(u,d,t)=>{bgPlant(t);
  const GX=150,FX=1010,BYL=300,SP=85,E=[];for(let k=-8;k<=4;k++)E.push(k*1.2);
  let cnt=0;
  E.forEach(e=>{if(u<e)return;const px=FX-(u-e)*SP;if(px<GX-20)return;const aIn=seg(FX-px,0,40)*seg(px,GX-10,GX+50);cnt+=aIn;cbBond(px,BYL,aIn,.85)});
  // 満期の門
  rr(GX-62,BYL-62,50,124,8,{stroke:RED,lw:3,fill:'rgba(240,117,106,.12)'});txt('満期',GX-37,BYL-96,38,RED,{w:900});
  E.forEach(e=>{const ta=e+(FX-GX)/SP;if(u>ta&&u<ta+.6)cbPoof(GX-37,BYL,(u-ta)/.6,GOLD)});
  line(GX,BYL+44,FX+30,BYL+44,DIM,3,{dash:[10,8]});txt('中央銀行が持つ国債',560,BYL-96,38,BLUE,{w:900});
  // 買い直しの口
  const on=u<5.4,blink=on?1:seg(u,5.4,6);
  arrow(FX+90,BYL,FX+34,BYL,on?GREEN:RED,{lw:5,dash:on?null:[8,8],a:1});txt('買い直し',FX+60,BYL-60,36,on?GREEN:RED,{w:900});if(!on)txt('×',FX+60,BYL+52,60,RED,{w:900,a:blink});
  // 持つ量
  const k=cnt/8.4;
  txt('国債',150,448,42,BLUE,{al:'left',w:900});rr(330,424,780*k,50,8,{fill:'rgba(127,168,245,.35)',stroke:BLUE,lw:3});
  txt('当座預金',150,538,40,GOLD,{al:'left',w:900});rr(330,514,780*k,50,8,{fill:'rgba(217,184,74,.35)',stroke:GOLD,lw:3});
  cbCap('買い直すと、持つ量は変わらない',640,630,GREEN,seg(u,2.4,3)*(1-seg(u,5.2,5.6)),34);
  cbCap('買い直しを止めると、満期のぶんだけ縮む',640,630,RED,seg(u,8,8.6),34);cbNote(seg(u,1,1.6))},'tense');
cap(.4,5.2,'国債に満期が来ても、また買い直せば、中央銀行の持つ量は変わらない。');cap(5.6,11.4,'買い直しを止めると、満期のぶんだけ少しずつ縮む。当座預金は減る方向に働く。');ev(1,'tick');ev(5.4,'no');ev(8,'down');

scene(8,'',TAGC,(u,d,t)=>{endcard(u,t,'買えば増え、売れば減る。','公開市場操作：しくみの説明であり、投資の助言ではありません')},'bright');
cap(.8,7.4,'ニュースで聞く金融政策は、突きつめれば、この口座の数字の出し入れだ。');ev(2,'big');
