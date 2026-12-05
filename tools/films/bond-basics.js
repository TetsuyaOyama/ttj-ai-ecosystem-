const TAGB=['HOW GOVERNMENT BONDS WORK',GOLD];
function bond(px,py,s,o={}){const a=o.a??1,c=o.col||GOLD;x.save();x.translate(px,py);x.scale(s,s);x.globalAlpha*=a;rr(-130,-80,260,160,12,{fill:'#231b0c',stroke:c,lw:3,glow:c});rr(-118,-68,236,136,8,{stroke:c,lw:1,a:.5});txt('国債',-104,-42,24,GOLD2,{al:'left',w:900});txt('額面',-104,0,15,DIM,{al:'left',w:700});txt('100円',-20,0,24,INK,{al:'left',w:900});txt('利率',-104,34,15,DIM,{al:'left',w:700});txt(o.cp||'年1%',-20,34,20,INK,{al:'left',w:900});txt('満期',-104,62,15,DIM,{al:'left',w:700});txt(o.mt||'10年',-20,62,20,INK,{al:'left',w:900});circ(92,-40,20,c,{stroke:1,lw:2.5});txt('証',92,-39,17,c,{w:900});x.restore()}
function saw(cx,cy,tilt,L,R,lc,rc){x.save();x.translate(cx,cy);x.strokeStyle=INK;x.lineWidth=3;x.fillStyle='rgba(8,16,30,.95)';x.beginPath();x.moveTo(0,0);x.lineTo(-30,90);x.lineTo(30,90);x.closePath();x.fill();x.stroke();x.rotate(tilt);line(-300,0,300,0,INK,8);rr(-360,-112,150,108,14,{fill:'rgba(8,16,30,.95)',stroke:lc,lw:3,glow:lc});txt(L[0],-285,-82,17,DIM,{w:700});big(L[1],-285,-44,34,lc);rr(210,-112,150,108,14,{fill:'rgba(8,16,30,.95)',stroke:rc,lw:3,glow:rc});txt(R[0],285,-82,17,DIM,{w:700});big(R[1],285,-44,34,rc);x.restore()}
const NOTE=()=>txt('数字は説明用の例',1230,696,14,DIM,{al:'right'});

scene(6,'',TAGB,(u,d,t)=>{bgPlant(t);const a=seg(u,.5,1.5);bond(640,480+Math.sin(t*2)*5,1,{a});title('国債のしくみ','値段と利回りは、なぜ逆に動くのか',a,{y:210,size:84})},'warm');
cap(1,5.6,'国の借金、国債。その値段と金利は、なぜいつも逆に動くのか。');ev(.6,'ding');

scene(15,'国債 ＝ 国の借用証書',TAGB,(u,d,t)=>{bgPlant(t);bank(230,330,'国',GOLD);person(1150,360,'投資家',TEAL);const g=ease(seg(u,1.2,3.4)),b=ease(seg(u,4.6,7));
  coins(1150-920*g,300,5,TEAL,1-seg(u,3.4,3.8));txt('お金を貸す',640,250,18,TEAL,{w:700,a:win(u,1.2,3.8,.3)});if(u>4.6)bond(230+ (520-230)*b,330+ (400-330)*b,.5+.6*b,{});
  const A=[['額面','満期に返ってくる金額',680],['利率（クーポン）','毎年もらえる利息の割合',680],['満期','お金が返ってくる日',680]];A.forEach((r,i)=>{const a=seg(u,8+i*1.6,8.6+i*1.6);txt(r[0],740,340+i*56,22,GOLD2,{al:'left',w:900,a});txt(r[1],740,366+i*56,16,INK,{al:'left',w:700,a})});NOTE()},'warm');
cap(.5,7,'国がお金を借りるとき、かわりに渡す証書。それが国債だ。');cap(7.3,14.5,'証書には3つの約束が書いてある。額面、利率、そして満期。');ev(1.2,'whoosh');ev(4.6,'whoosh');ev(8,'tick');ev(9.6,'tick');ev(11.2,'tick');

scene(15,'持っていると ＝ 利息と償還',TAGB,(u,d,t)=>{bgPlant(t);const yr=10*ease(seg(u,1.4,9)),x0=160,y0=360;line(x0,y0,x0+960,y0,DIM,3);for(let i=0;i<=10;i++){const px=x0+i*96;line(px,y0-8,px,y0+8,DIM,2);txt(i===0?'買う':i+'年',px,y0+30,16,i<=yr?INK:DIM,{w:700});if(i>=1&&i<=yr){const k=clamp(yr-i+1);coins(px,y0-30-40*(1-k),1,GOLD2,k);txt('1円',px,y0-64,15,GOLD2,{w:900,a:k})}}
  circ(x0+yr*96,y0,9,TEAL,{glow:TEAL});bond(x0,200,.42,{});const m=seg(u,9,9.8);coins(x0+960,y0-90,5,GREEN,m);txt('額面 100円が戻る',x0+960,y0-160,18,GREEN,{w:900,a:m,al:'right'});
  card(330,480,620,110,GOLD,seg(u,10.4,11));txt('毎年の利息 1円 × 10回',480,516,20,INK,{w:700,a:seg(u,10.4,11)});txt('＋ 満期に 100円',800,516,20,INK,{w:700,a:seg(u,10.4,11)});big('合計 110円',640,560,30,GOLD2,seg(u,11,11.6));NOTE()},'cool');
cap(.5,7.4,'持っているあいだ、毎年決まった利息が入る。これがクーポンだ。');cap(7.7,14.5,'満期が来ると、額面が返ってくる。償還という。約束の中身は、最後まで変わらない。');ev(1.4,'tick');ev(9,'ok');ev(11,'big');

scene(15,'途中で売り買いできる ＝ 値段がつく',TAGB,(u,d,t)=>{bgPlant(t);const P=[[220,'Aさん',TEAL],[640,'Bさん',GREEN],[1060,'Cさん',BLUE]];P.forEach(p=>person(p[0],430,p[1],p[2]));
  const k=u<6?ease(seg(u,2,4.4)):1+ease(seg(u,7.4,9.8)),px=220+420*k,pr=u<3?100:u<8.6?98:101;bond(px,230,.5,{});rr(px-58,300,116,44,22,{fill:'rgba(6,12,24,.95)',stroke:pr>100?GREEN:pr<100?RED:GOLD,lw:3});txt(pr+'円',px,323,24,pr>100?GREEN:pr<100?RED:GOLD2,{w:900});
  pill('満期を待たずに、ほかの人に売れる',640,120,GOLD,{a:seg(u,.8,1.4),size:19});pill('値段は、そのときの人気で毎日変わる',640,600,TEAL,{a:seg(u,10.4,11),size:19});NOTE()},'road');
cap(.5,7,'国債は、満期を待たずにほかの人に売ることができる。');cap(7.3,14.5,'だから値段がつく。額面は100円でも、98円になったり、101円になったりする。');ev(2,'whoosh');ev(4.4,'click');ev(7.4,'whoosh');ev(9.8,'click');

scene(18,'シーソー ＝ 金利が上がると、値段は下がる',TAGB,(u,d,t)=>{bgPlant(t);const k=ease(seg(u,6.4,10)),r=1+k,p=100-9*k;
  bond(250,200,.5,{});txt('手持ち：利率 1%',250,270,17,INK,{w:700});const na=seg(u,2.4,3);bond(1030,200,.5,{cp:'年2%',col:GREEN,a:na});txt('新しく出た国債：利率 2%',1030,270,17,GREEN,{w:700,a:na});pill('同じ値段なら、みんな新しいほうを買う',640,140,GOLD,{a:win(u,3.6,9.6,.3),size:18});
  saw(640,470,-.14*k,['世の中の金利',r.toFixed(1)+'%'],['手持ちの値段',p.toFixed(0)+'円'],RED,BLUE);
  pill('値段が下がって、はじめて買い手がつく',640,640,BLUE,{a:seg(u,10.6,11.2),size:19});NOTE()},'tense');
cap(.5,5.6,'世の中の金利が上がり、利率2パーセントの新しい国債が出たとする。');cap(5.9,11.4,'利率1パーセントの手持ちは見劣りする。値段を下げないと、だれも買ってくれない。');cap(11.7,17.5,'金利が上がれば値段は下がり、金利が下がれば値段は上がる。国債のいちばん大事な性質だ。');ev(2.4,'ding');ev(6.4,'drop');ev(10,'no');ev(11.7,'ok');

scene(16,'利回り ＝ 買った値段から見た、ほんとうの儲け',TAGB,(u,d,t)=>{bgPlant(t);const a=k=>seg(u,k,k+.6);bond(210,250,.6,{});rr(140,350,140,50,25,{fill:'rgba(6,12,24,.95)',stroke:BLUE,lw:3});txt('91円で買う',210,376,20,BLUE,{w:900});
  card(420,150,760,110,GOLD,a(1.4));txt('毎年の利息',460,190,18,DIM,{al:'left',w:700,a:a(1.4)});big('1円 × 10年',460,228,28,GOLD2,a(1.4)*0);txt('1円 × 10年',460,228,28,GOLD2,{al:'left',w:900,a:a(1.4)});
  card(420,280,760,110,GREEN,a(4));txt('満期の値上がり',460,320,18,DIM,{al:'left',w:700,a:a(4)});txt('91円 → 100円　＝　＋9円',460,358,28,GREEN,{al:'left',w:900,a:a(4)});
  card(420,430,760,130,BLUE,a(7.4));txt('1年あたり：利息 1円 ＋ 値上がり 0.9円',460,470,22,INK,{al:'left',w:700,a:a(7.4)});txt('÷ 買値 91円 ≒',460,520,24,INK,{al:'left',w:900,a:a(7.4)});big('利回り 約2%',860,518,40,BLUE,a(8.6));
  pill('安く買えば、利回りは上がる',640,640,GOLD,{a:a(11.4),size:19});NOTE()},'cool');
cap(.5,7,'91円で買えば、毎年の利息に加えて、満期に9円の値上がり益が入る。');cap(7.3,15.5,'合わせると、年およそ2パーセント。これが利回り。値段が下がった分だけ、利回りは上がっている。');ev(1.4,'tick');ev(4,'tick');ev(7.4,'tick');ev(8.6,'big');

scene(16,'満期が長いほど、大きく揺れる',TAGB,(u,d,t)=>{bgPlant(t);txt('金利が 1% 上がったときの値下がり',640,110,28,INK,{w:900,a:seg(u,.3,.9)});const B=[['2年もの',2,TEAL],['10年もの',9,GOLD],['30年もの',22,RED]];
  B.forEach((b,i)=>{const a=seg(u,1.4+i*2.6,2+i*2.6),g=ease(seg(u,1.8+i*2.6,3.6+i*2.6)),px=250+i*390;rr(px-80,180,160,330,10,{fill:'#141d2c',a});rr(px-80,180,160,330*(1-b[1]/100*g),10,{fill:b[2],a:a*.9,glow:b[2]});rr(px-80,180+330*(1-b[1]/100*g),160,330*b[1]/100*g,4,{fill:'rgba(240,117,106,.25)',stroke:RED,lw:2,dash:[6,6],a});txt(b[0],px,548,24,INK,{w:900,a});big('−'+Math.round(b[1]*g)+'%',px,590,34,b[2],a)});
  pill('待つ時間が長いほど、金利の影響を強く受ける',640,660,GOLD,{a:seg(u,10.6,11.2),size:19});NOTE()},'road');
cap(.5,8,'同じ金利の変化でも、満期の長い国債ほど、値段は大きく動く。');cap(8.3,15.5,'2年ものなら2パーセントほど。30年ものでは20パーセントを超える。この感度の物差しが、デュレーションだ。');ev(1.8,'drop');ev(4.4,'drop');ev(7,'drop');ev(10.6,'ok');

scene(16,'だれが売り、だれが持つか',TAGB,(u,d,t)=>{bgPlant(t);bank(170,300,'国',GOLD);const a1=seg(u,.8,1.4);card(330,230,220,140,GOLD,a1);txt('入札',440,276,28,GOLD2,{w:900,a:a1});txt('いちばん良い条件を',440,316,16,INK,{w:700,a:a1});txt('出した人から売る',440,340,16,INK,{w:700,a:a1});arrow(250,300,326,300,GOLD,{a:a1,lw:4});
  const H=[['中央銀行',GOLD,150],['銀行',TEAL,90],['保険・年金',GREEN,100],['海外',BLUE,70],['個人ほか',DIM,40]];let py=140;H.forEach((h,i)=>{const a=out(seg(u,3.4+i*1.2,4+i*1.2));rr(700,py,300,h[2]*.9,8,{fill:'rgba(8,16,30,.95)',stroke:h[1],lw:3,a,glow:i===0?h[1]:null});txt(h[0],850,py+h[2]*.45,22,INK,{w:900,a});py+=h[2]*.9+10});arrow(554,300,696,300,GOLD,{a:seg(u,3,3.6),lw:4});
  txt('持ち手の顔ぶれ（大きさはイメージ）',850,116,16,DIM,{w:700,a:seg(u,3.4,4)});pill('日本では、中央銀行がもっとも多く持っている',850,640,GOLD,{a:seg(u,10,10.6),size:18})},'deep');
cap(.5,7.4,'国債は、入札で売り出される。銀行や証券会社が、買いたい値段を出し合う。');cap(7.7,15.5,'そのあと市場で売り買いされ、銀行、保険、年金、海外の投資家へ。日本では、中央銀行が最大の持ち手だ。');ev(.8,'click');ev(3.4,'tick');ev(4.6,'tick');ev(5.8,'tick');ev(7,'tick');ev(8.2,'tick');

scene(15,'なぜ大事か ＝ あらゆる金利の物差し',TAGB,(u,d,t)=>{bgPlant(t);card(440,120,400,130,GOLD,seg(u,.4,1));txt('10年国債の利回り',640,164,22,INK,{w:900,a:seg(u,.4,1)});big('＝ 長期金利',640,212,34,GOLD2,seg(u,1.2,1.8));
  const T_=[['住宅ローンの固定金利',TEAL],['会社が借りる金利',GREEN],['株や不動産の値段',BLUE],['国の利払い',RED]];T_.forEach((r,i)=>{const a=out(seg(u,3+i*1.6,3.6+i*1.6)),px=70+i*295;arrow(640,254,px+130,396,r[1],{a,lw:3});card(px,400,260,110,r[1],a);txt(r[0],px+130,456,21,INK,{w:900,a})});
  txt('国債が動くと、世の中の金利がいっせいに動く',640,600,28,INK,{w:900,a:seg(u,10,10.8),glow:BLUE})},'bright');
cap(.5,7,'10年ものの国債の利回りを、長期金利と呼ぶ。');cap(7.3,14.5,'住宅ローンも、会社の借り入れも、株の値段も、これを物差しにしている。だから国債のニュースは大きく扱われる。');ev(1.2,'big');for(let i=0;i<4;i++)ev(3+i*1.6,'tick');ev(10,'ok');

scene(7,'',TAGB,(u,d,t)=>{endcard(u,t,'金利が上がれば、値段は下がる。','国債のしくみ：約束は固定、値段は毎日変わる')},'bright');
cap(.8,6.5,'このシーソーさえ頭に入れば、金利と国債のニュースが読めるようになる。');ev(2,'big');
