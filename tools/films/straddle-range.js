const TAGO=['COMBINING OPTIONS',GREEN];
// ---------- この作品だけの部品（接頭辞 sr） ----------
const KK=1000,X0=850,X1=1150,OX=110,OW=1060,OY=408,VS=2.1,NL=624;
const sx=S=>OX+(S-X0)/(X1-X0)*OW,sy=v=>OY-v*VS;
const fm=n=>{n=Math.round(n);return n>=1000?Math.floor(n/1000)+','+String(n%1000).padStart(3,'0'):String(n)};
const PC=GOLD,PP=TEAL,PS=GREEN,PU='#c9a0ff';
const cB=S=>Math.max(S-KK,0)-40,pB=S=>Math.max(KK-S,0)-38,strd=S=>cB(S)+pB(S);
const strg=(S,g)=>Math.max(S-(KK+g),0)+Math.max(KK-g-S,0)-(78-.7*g);
const L1=S=>Math.max(S-950,0),L2=S=>-2*Math.max(S-KK,0),L3=S=>Math.max(S-1050,0),tent=S=>L1(S)+L2(S)+L3(S),fly=S=>tent(S)-9.75;
const srNote=(a=1)=>txt('図は説明用のイメージ（架空の指数X）',24,176,20,DIM,{al:'left',w:700,a});
function srNL(a=1,lab=1){line(sx(X0),NL,sx(X1),NL,DIM,3,{a});for(let S=X0;S<=X1;S+=50){line(sx(S),NL-8,sx(S),NL+8,DIM,2,{a});txt(fm(S),sx(S),NL+30,24,S===KK?GOLD2:DIM,{w:700,a})}if(lab)txt('満期の日の指数X',sx(X1),NL-30,22,DIM,{al:'right',w:700,a})}
function srGrid(a=1,o={}){line(OX,sy(0),OX+OW,sy(0),INK,2,{a});line(sx(KK),o.top||236,sx(KK),NL,'rgba(239,221,154,.3)',1.5,{a,dash:[4,8]});txt('利益',OX-10,sy(55),24,GREEN,{al:'right',w:900,a});txt('損失',OX-10,sy(-55),24,RED,{al:'right',w:900,a})}
function srPay(fn,p,col,a=1,lw=6,o={}){if(p<=0)return;const lo=o.lo??-84,hi=o.hi??95,S0=o.from??X0,S1=o.to??X1,n=Math.floor((S1-S0)*p);x.save();x.globalAlpha*=a;x.strokeStyle=col;x.lineWidth=lw;x.shadowColor=col;x.shadowBlur=14;x.lineJoin='round';x.lineCap='round';x.beginPath();let pen=false;for(let i=0;i<=n;i++){const S=S0+i,v0=fn(S);if(o.cut&&(v0<lo||v0>hi)){pen=false;continue}const v=clamp(v0,lo,hi);pen?x.lineTo(sx(S),sy(v)):x.moveTo(sx(S),sy(v));pen=true}x.stroke();x.restore()}
function srPtr(S,col,a=1,top=200){line(sx(S),top,sx(S),NL,col,2.5,{a:a*.6,dash:[3,7]});x.save();x.globalAlpha*=a;x.fillStyle=col;x.beginPath();x.moveTo(sx(S),NL-2);x.lineTo(sx(S)-13,NL-24);x.lineTo(sx(S)+13,NL-24);x.closePath();x.fill();x.restore();pill('指数 '+fm(S),sx(S),NL+66,col,{size:28,a})}
function srDot(S,v,col,a=1){circ(sx(S),sy(v),10,col,{glow:col,a});circ(sx(S),sy(v),4,'#fff',{a})}
function srBar(S,v0,v1,col,a=1,w=30){const ya=sy(v0),yb=sy(v1);rr(sx(S)-w/2,Math.min(ya,yb),w,Math.abs(ya-yb),4,{fill:col,a:a*.9,glow:col,blur:10});rr(sx(S)-w/2,Math.min(ya,yb),w,Math.abs(ya-yb),4,{stroke:'#fff',lw:1.2,a:a*.5})}
function srLeg(items,y,a=1){items.forEach(it=>{rr(it[0],y-9,18,18,4,{fill:it[2],a});txt(it[1],it[0]+28,y+1,26,it[2],{al:'left',w:900,a})})}
function srTicket(px,py,w,h,col,ttl,sub,cost,a,on){rr(px,py,w,h,18,{fill:'rgba(8,16,30,.95)',stroke:col,lw:3,a,glow:on?col:null,blur:22});circ(px,py+h/2,14,'#0a1424',{a});circ(px+w,py+h/2,14,'#0a1424',{a});line(px+w-150,py+14,px+w-150,py+h-14,col,2,{a:a*.7,dash:[5,7]});txt(ttl,px+22,py+40,34,col,{al:'left',w:900,a});txt(sub,px+22,py+88,22,INK,{al:'left',w:700,a});txt('券代',px+w-75,py+38,22,DIM,{w:700,a});txt(String(cost),px+w-75,py+82,46,INK,{w:900,a})}
const BASE=552,KS=1.5;
function srCol(cx,gain,cost,col,a){const cw=100;rr(cx-cw/2,BASE-cost*KS,cw,cost*KS,6,{fill:'rgba(240,117,106,.16)',a});if(gain>0)rr(cx-cw/2,BASE-gain*KS,cw,gain*KS,6,{fill:col,a:a*.85,glow:col,blur:10});rr(cx-cw/2,BASE-cost*KS,cw,cost*KS,6,{stroke:RED,lw:3,dash:[8,6],a});line(cx-cw/2-14,BASE,cx+cw/2+14,BASE,INK,2.5,{a});txt('券代',cx-cw/2-12,BASE-cost*KS/2,24,RED,{al:'right',w:900,a});const v=gain-cost;txt('差し引き',cx+cw/2+26,BASE-128,26,DIM,{al:'left',w:700,a});txt((v>=0?'＋':'−')+Math.abs(Math.round(v)),cx+cw/2+26,BASE-84,50,v>=0?GREEN:RED,{al:'left',w:900,a,glow:v>=0?GREEN:RED,blur:12})}
function srRow(px,py,w,label,col,a=1,dead=0){rr(px,py,w,40,10,{fill:'rgba(8,16,30,.95)',stroke:dead?DIM:col,lw:2.5,a});rr(px,py,10,40,5,{fill:dead?DIM:col,a});txt(label,px+26,py+21,24,dead?DIM:INK,{al:'left',w:900,a});if(dead){line(px+16,py+21,px+w-16,py+21,RED,3,{a:a*dead});pill('決済',px+w-58,py+20,RED,{size:20,a:a*dead})}}

// ===== 1 題 =====
scene(6,'',TAGO,(u,d,t)=>{bgPlant(t);const a=seg(u,.5,1.5);x.save();x.globalAlpha=.5*a;x.translate(0,70);srPay(strd,1,PS,1,8);x.restore();title('組み合わせの損益図','ストラドル、ストラングル、バタフライ',a,{y:200,size:76})},'cool');
cap(1,5.6,'券を2枚、3枚と組み合わせると、損と得の形が変わる。足し算で、順に見ていこう。');ev(.6,'ding');

// ===== 2 入口：2種類の券 =====
scene(12,'オプションは「券」 ＝ 買える券と、売れる券',TAGO,(u,d,t)=>{bgPlant(t);
  const S=u<1.5?KK:u<4.5?KK-140*ease(seg(u,1.5,4.5)):u<5.5?KK-140:u<9?KK-140+280*ease(seg(u,5.5,9)):KK+140-140*ease(seg(u,9,11.5));
  const a1=out(seg(u,.3,1)),a2=out(seg(u,.8,1.5));
  srTicket(70,196,530,118,PC,'コール：買える券','決めた値段 1,000 で買える',40,a1,S>KK+1);
  srTicket(680,196,530,118,PP,'プット：売れる券','決めた値段 1,000 で売れる',38,a2,S<KK-1);
  const ca=seg(u,1.2,2);srCol(230,Math.max(S-KK,0),40,PC,ca);srCol(840,Math.max(KK-S,0),38,PP,ca);
  srNL(1);srPtr(S,INK,seg(u,1,1.6),BASE+30);
  {const h1=seg(u,2.4,3)*(1-seg(u,5,5.6)),h2=seg(u,6.6,7.2);txt('指数が動くと、',640,432,30,INK,{w:900,a:h1});txt('色の柱が伸びる',640,470,30,INK,{w:900,a:h1});txt('柱が枠を超えた',640,432,30,GREEN,{w:900,a:h2});txt('ぶんが、利益',640,470,30,GREEN,{w:900,a:h2})}
  srNote()},'warm');
cap(.5,5,'オプションは「券」のようなもの。決めた値段で買える券がコール、売れる券がプット。');cap(5.3,11.7,'券代を払って持つ。満期の日の指数が動いて、得したぶんが券代を超えれば、利益になる。');ev(.5,'tick');ev(.9,'tick');ev(2,'whoosh');ev(6,'tick');

// ===== 3 1枚ずつの損益線 =====
scene(10,'1枚ずつの損益 ＝ 得した分 − 券代',TAGO,(u,d,t)=>{bgPlant(t);
  const q=ease(seg(u,1,6.5)),S=X0+300*q;srGrid(1);srNL(1);
  txt('決めた値段 1,000（権利行使価格）',sx(KK),204,26,GOLD2,{w:900,a:seg(u,5.4,6.2)});
  srPay(cB,q,PC,1,7);srPay(pB,q,PP,1,7);
  if(u>=1&&u<7){srPtr(S,INK,1,236);srDot(S,cB(S),PC);srDot(S,pB(S),PP)}
  pill('コール：損は券代 40 まで',sx(900),sy(-40)+46,PC,{a:seg(u,6.8,7.4),size:26});
  pill('プット：損は券代 38 まで',sx(1100),sy(-38)+46,PP,{a:seg(u,7.8,8.4),size:26});
  srNote()},'road');
cap(.5,6,'指数が動くと損益は変わる。コールは、1,000を超えたぶん得をする。プットは逆だ。');cap(6.3,9.6,'どちらも、損は券代まで。決めた値段の1,000を、権利行使価格という。');ev(1,'whoosh');ev(5.6,'tick');ev(7,'ok');ev(8,'ok');

// ===== 4 ストラドル（見せ場）=====
scene(15,'ストラドル ＝ 同じ値段のコールとプットを、1枚ずつ買う',TAGO,(u,d,t)=>{bgPlant(t);
  const S=u<1.5?X0:u<9?X0+300*ease(seg(u,1.5,9)):1150-150*ease(seg(u,9,11.5)),p=u<9?(S-X0)/300:1;
  srGrid(1,{top:236});srNL(1);srLeg([[130,'コールの損益',PC],[400,'プットの損益',PP],[670,'合計',PS]],206,seg(u,.8,1.4));
  srPay(cB,1,PC,.3,3);srPay(pB,1,PP,.3,3);srPay(strd,p,PS,1,8);
  const ba=seg(u,1,1.6),c=cB(S),pv=pB(S);
  srPtr(S,INK,ba,236);srBar(S,0,c,PC,ba,60);srBar(S,c,c+pv,PP,ba,60);srDot(S,c+pv,PS,ba);
  const sh=u>=9||S>922?1:0,sh2=u>=9||S>1078?1:0;
  circ(sx(922),OY,8,PS,{a:sh,glow:PS});circ(sx(1078),OY,8,PS,{a:sh2,glow:PS});
  txt('922',sx(922)-12,OY+28,30,PS,{al:'right',w:900,a:sh});txt('1,078',sx(1078)+12,OY+28,30,PS,{al:'left',w:900,a:sh2});
  const e=seg(u,11.6,12.3);txt('−40',sx(S),(sy(0)+sy(c))/2,28,'#06101c',{w:900,a:e});txt('−38',sx(S),(sy(c)+sy(c+pv))/2,28,'#06101c',{w:900,a:e});txt('損益分岐点',sx(922)-12,OY+62,24,DIM,{al:'right',w:700,a:sh});txt('損益分岐点',sx(1078)+12,OY+62,24,DIM,{al:'left',w:700,a:sh2});
  pill('最大の損失 −78（＝−78,000円）',960,540,RED,{a:seg(u,12.4,13.1),size:26});
  srNote()},'road');
cap(.5,6,'同じ決めた値段のコールとプットを、1枚ずつ買う。これがストラドル。');cap(6.3,11,'指数の位置ごとに、2枚の損益を足していく。足した点をつなぐと、V字になる。');cap(11.3,14.6,'どちらの券も使われない1,000が、損のいちばん深い所。券代の合計までで止まる。');ev(1.5,'whoosh');ev(7.2,'tick');ev(8.6,'tick');ev(11.8,'drop');ev(12.5,'big');

// ===== 5 ストラングル =====
scene(10,'ストラングル ＝ 少し離して、安く買う',TAGO,(u,d,t)=>{bgPlant(t);
  const g=40*ease(seg(u,2,6)),p=78-.7*g,lo=KK-g-p,hi=KK+g+p;
  srGrid(1,{top:236});srNL(1);srPay(strd,1,PS,.3,4);
  txt('ストラドル',sx(1150),sy(strd(1150))-28,24,PS,{al:'right',w:900,a:.7});
  srPay(S=>strg(S,g),1,BLUE,1,8);
  line(sx(lo),OY,sx(hi),OY,RED,9,{glow:RED});circ(sx(lo),OY,8,INK);circ(sx(hi),OY,8,INK);
  txt('損になる範囲',sx(KK),OY-30,26,RED,{w:900,a:seg(u,.6,1.2)});
  for(const [S,col] of [[KK+g,PC],[KK-g,PP]]){x.save();x.fillStyle=col;x.shadowColor=col;x.shadowBlur=10;x.beginPath();x.moveTo(sx(S),NL-4);x.lineTo(sx(S)-13,NL-26);x.lineTo(sx(S)+13,NL-26);x.closePath();x.fill();x.restore()}
  const la=seg(u,6,6.6);pill('コール 1,040',sx(KK+40),NL-58,PC,{size:22,a:la});pill('プット 960',sx(KK-40),NL-58,PP,{size:22,a:la});
  pill('券代は安くなる',640,262,BLUE,{a:seg(u,6.6,7.2),size:30});pill('利益の出る点は、外側へ',640,318,BLUE,{a:seg(u,8,8.6),size:30});
  srNote()},'road');
cap(.5,5.6,'コールは少し高い値段、プットは少し低い値段にずらす。これがストラングル。');cap(5.9,9.6,'2枚とも安くなる。そのかわり、損になる範囲が広がり、利益の出る点は外側へ動く。');ev(2,'whoosh');ev(6.6,'tick');ev(8,'ok');

// ===== 6 売る向き =====
scene(12,'売る向き ＝ 上下がひっくり返る',TAGO,(u,d,t)=>{bgPlant(t);
  const f=ease(seg(u,1.5,4.5)),fn=S=>strd(S)*Math.cos(Math.PI*f),col=mix(PS,RED,f);
  srGrid(1,{top:236});srNL(1,0);srPay(strd,1,PS,.25,4);srPay(fn,1,col,1,8,{lo:-120});
  txt(f>.5?'ストラドルの売り':'ストラドルの買い',640,352,30,f>.5?RED:PS,{w:900});
  pill('上下をひっくり返す',360,290,INK,{a:win(u,1,4.8,.3),size:28});
  pill('利益は最大 78（受け取った代金）',350,262,GREEN,{a:seg(u,4.8,5.4),size:26});
  const Sd=u<5.5?KK:KK+150*ease(seg(u,5.5,9)),v=-strd(Sd);
  if(u>5.5){srDot(Sd,v,RED);pill((v>=0?'＋':'−')+Math.abs(Math.round(v)),sx(Sd),sy(v)-44,v>=0?GREEN:RED,{size:28})}
  const r=seg(u,8.6,9.4);arrow(sx(1150),sy(-72),1264,sy(-72)+66,RED,{a:r,lw:5,dash:[2,9],glow:1});arrow(sx(850),sy(-72),30,sy(-72)+40,RED,{a:seg(u,9.6,10.4),lw:5,dash:[2,9],glow:1});
  pill('上は、どこまでも損が増える',870,590,RED,{a:r,size:26});pill('下は、指数0で止まる。それでも −922,000円',372,590,RED,{a:seg(u,9.8,10.6),size:26});
  srNote()},'tense');
cap(.5,5.5,'同じ2枚を売る向きにすると、図は上下がひっくり返る。山の形になる。');cap(5.8,8.8,'利益は、受け取った代金まで。上は、指数が上がるほど損が増え、終わりがない。');cap(9.1,11.7,'下は、指数が0になると止まる。ただし、それでも大きな額だ。');ev(2,'whoosh');ev(4.6,'ok');ev(8.7,'no');ev(9.8,'no');

// ===== 7 バタフライ（見せ場）=====
scene(14,'バタフライ ＝ 3つの値段で、買い1・売り2・買い1',TAGO,(u,d,t)=>{bgPlant(t);
  const S=X0+300*ease(seg(u,4,7.5)),sh=9.75*ease(seg(u,8.6,10.4)),la=1-.75*seg(u,8.4,10);
  srGrid(1,{top:240});srNL(1);
  for(const [S0,c] of [[950,PC],[KK,RED],[1050,PP]])line(sx(S0),240,sx(S0),NL,'rgba(245,241,227,.18)',1.5,{dash:[3,8]});
  srPay(L1,seg(u,.8,1.8),PC,.85*la,5,{cut:1,lo:-70});srPay(L2,seg(u,1.8,2.8),RED,.85*la,5,{cut:1,lo:-70});srPay(L3,seg(u,2.8,3.8),PP,.85*la,5,{cut:1,lo:-70});
  pill('買 ×1',sx(950),222,PC,{size:26,a:seg(u,.8,1.4)});pill('売 ×2',sx(KK),222,RED,{size:26,a:seg(u,1.8,2.4)});pill('買 ×1',sx(1050),222,PP,{size:26,a:seg(u,2.8,3.4)});
  const q=u<4?0:(S-X0)/300;
  srPay(S1=>tent(S1)-sh,q,PU,1,9);
  if(u>=4&&u<7.7){srDot(S,tent(S),PU)}
  const on=seg(u,8.6,9.4);
  circ(sx(959.75),OY,8,PS,{a:on,glow:PS});circ(sx(1040.25),OY,8,PS,{a:on,glow:PS});
  txt('959.75',sx(959.75)-12,OY-26,26,PS,{al:'right',w:900,a:on});txt('1,040.25',sx(1040.25)+12,OY-26,26,PS,{al:'left',w:900,a:on});
  txt('1 − 2 ＋ 1 ＝ 0',290,320,36,INK,{w:900,a:seg(u,7.4,8.2),glow:PU,blur:14});
  txt('右の端は水平',1010,486,28,PU,{w:900,a:seg(u,7.6,8.4)});arrow(1010,462,1010,440,PU,{a:seg(u,7.6,8.4),lw:4});
  pill('代金ぶん下げる',290,368,GOLD,{a:win(u,8.4,10.6,.3),size:26});
  pill('最大の利益 40,250円',640,sy(40.25)-34,PS,{a:seg(u,10.2,10.9),size:28});
  pill('最大の損失 9,750円',270,sy(-9.75)+44,RED,{a:seg(u,11.2,11.9),size:28});
  srNote()},'cool');
cap(.5,4,'コールを3つの値段で持つ。外側は1本ずつ買い、まん中を2本売る。これがバタフライ。');cap(4.3,8.4,'買い1、売り2、買い1で、本数の合計はゼロ。だから足した線の右の端は、水平になる。');cap(8.7,13.6,'代金のぶん下げたものが、損益の線。最大の損失は9,750円、最大の利益は40,250円。');ev(.8,'tick');ev(1.8,'tick');ev(2.8,'tick');ev(4,'whoosh');ev(8.6,'drop');ev(10.2,'ok');ev(11.2,'tick');

// ===== 8 現場：脚の一覧 =====
scene(11,'現場の目 ＝ 脚（1本ごとの券）の一覧を見る',TAGO,(u,d,t)=>{bgPlant(t);
  const m=ease(seg(u,5.4,7.4)),dead=seg(u,4.2,4.8);
  const fn=S=>S<=1050?fly(S):fly(1050)-m*(S-1050);
  srGrid(1,{top:380});srNL(1);
  srPay(fly,1,PU,1,9,{to:1050});
  if(m>0)srPay(fn,1,RED,1,9,{from:1050,lo:-84,cut:1});else srPay(fly,1,PU,1,9,{from:1050});
  txt('脚の一覧',130,212,26,GOLD2,{al:'left',w:900,a:seg(u,.4,1)});
  srRow(130,234,360,'買  コール  950  ×1',PC,seg(u,.6,1.2));srRow(130,280,360,'売  コール  1,000  ×2',RED,seg(u,1.1,1.7));srRow(130,326,360,'買  コール  1,050  ×1',PP,seg(u,1.6,2.2),dead);
  if(m>0){circ(sx(1050),sy(fly(1050)),14,RED,{stroke:1,lw:4,a:seg(u,5.4,6),glow:RED})}
  pill('上は、損に歯止めがない',930,300,RED,{a:seg(u,7.4,8.1),size:28});
  pill('名前でなく、脚の一覧で確かめる',640,560,GOLD,{a:seg(u,9,9.7),size:28});
  srNote()},'deep');
cap(.5,4,'現場では、合成の線だけでなく、脚の一覧も見る。脚とは、1本ごとの券のこと。');cap(4.3,8.8,'もし1本だけ決済されると、右の端は水平でなくなる。損に歯止めのない形が、残ることがある。');cap(9,10.6,'名前でなく、脚の一覧で確かめる。');ev(1,'tick');ev(4.4,'no');ev(6,'down');ev(9,'ok');

// ===== 9 限定されても小さいとは限らない =====
scene(10,'限定される ≠ 小さい',TAGO,(u,d,t)=>{bgPlant(t);
  const f=ease(seg(u,1.5,4)),fn=S=>fly(S)*Math.cos(Math.PI*f),col=mix(PU,RED,f);
  srGrid(1,{top:260});srNL(1);srPay(fly,1,PU,.25,4);srPay(fn,1,col,1,9,{lo:-84});
  txt(f>.5?'バタフライの売り':'バタフライの買い',640,300,30,f>.5?RED:PU,{w:900});
  const a=seg(u,4.6,5.4),b=seg(u,5.4,6.4),gw=98*out(seg(u,4.6,5.6)),rw=402*out(seg(u,5.6,6.8));
  rr(200,508,gw,36,6,{fill:GREEN,a,glow:GREEN,blur:10});txt('利益は最大 9,750円',200+gw+18,527,30,GREEN,{al:'left',w:900,a});
  rr(200,556,rw,36,6,{fill:RED,a:b,glow:RED,blur:10});txt('損失は最大 40,250円',200+rw+18,575,30,RED,{al:'left',w:900,a:b});
  pill('限られていても、小さいとは限らない',640,214,INK,{a:seg(u,7.4,8.2),size:30});
  srNote()},'deep');
cap(.5,4.6,'バタフライを、売る向きにしてみる。線は上下に反転する。');cap(4.9,8.6,'損失は40,250円までと限られる。それでも、利益の最大9,750円より、ずっと大きい。');cap(8.8,9.8,'限られることと、小さいことは別だ。');ev(1.5,'whoosh');ev(5,'tick');ev(5.6,'no');ev(7.4,'big');

// ===== 10 利益の出る範囲 =====
scene(11,'利益の出る範囲を、並べてみる',TAGO,(u,d,t)=>{bgPlant(t);
  const bx=S=>330+(S-850)/300*880,Y=[262,352,442,532],NB=590;
  const R=[['ストラドル（買い）',S=>strd(S)>0],['ストラングル（買い）',S=>strg(S,40)>0],['ストラドル（売り）',S=>strd(S)<0],['バタフライ（買い）',S=>fly(S)>0]];
  const P=u<1?850:u<7?850+300*ease(seg(u,1,7)):1150-150*ease(seg(u,7.4,9.6)),done=u>=7?1150:P;
  line(bx(850),NB,bx(1150),NB,DIM,3);for(let S=850;S<=1150;S+=50){line(bx(S),NB-8,bx(S),NB+8,DIM,2);txt(fm(S),bx(S),NB+30,24,S===KK?GOLD2:DIM,{w:700})}
  srLeg([[1000,'利益',GREEN],[1120,'損失',RED]],206);
  R.forEach((r,i)=>{const a=seg(u,.3+i*.2,.8+i*.2);txt(r[0],20,Y[i],30,INK,{al:'left',w:900,a});rr(bx(850),Y[i]-22,880,44,10,{fill:'#141d2c',a});
    {let st=850,cur=r[1](850.5);const run=en=>{if(en>st)rr(bx(st),Y[i]-22,bx(en)-bx(st),44,0,{fill:cur?GREEN:RED,a:.85*a})};for(let S=851;S<done;S++){const c2=r[1](S+.5);if(c2!==cur){run(S);st=S;cur=c2}}run(done)}
    rr(bx(850),Y[i]-22,880,44,10,{stroke:DIM,lw:2,a:a*.6})});
  line(bx(P),230,bx(P),NB,INK,2.5,{a:.7,dash:[3,7]});
  x.save();x.fillStyle=INK;x.beginPath();x.moveTo(bx(P),NB-2);x.lineTo(bx(P)-13,NB-24);x.lineTo(bx(P)+13,NB-24);x.closePath();x.fill();x.restore();
  R.forEach((r,i)=>{const on=r[1](P);circ(bx(P),Y[i],23,on?GREEN:RED,{glow:on?GREEN:RED});txt(on?'利益':'損失',bx(P),Y[i]+1,21,'#06101c',{w:900})});
  pill('指数 '+fm(P),bx(P),NB+68,INK,{size:28});
  pill('買いは外側、売りとバタフライは、まん中',450,206,GOLD,{a:seg(u,9.2,9.9),size:26});
  txt('ストラングルの幅は説明用のイメージ',1250,700,20,DIM,{al:'right',w:700});
  },'cool');
cap(.5,6.6,'指数の位置を動かすと、4つの形で、利益と損失が入れかわる。');cap(6.9,10.6,'買いのストラドルとストラングルは外側、売りのストラドルとバタフライは、まん中で利益になる。');for(let i=0;i<4;i++)ev(.4+i*.2,'tick');ev(7.4,'whoosh');ev(9.2,'ok');

// ===== 11 しめ =====
scene(8,'',TAGO,(u,d,t)=>{endcard(u,t,'形を足せば、損益の形が読める。','組み合わせの損益図：しくみの説明であり、投資の助言ではありません')},'bright');
cap(.8,7.5,'券の足し算で、形が決まる。図に、上がるか下がるかの見通しは入っていない。');ev(2,'big');
