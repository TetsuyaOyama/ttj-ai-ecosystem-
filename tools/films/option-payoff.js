const TAGO=['READING OPTION PAYOFFS',GOLD],OX=200,OY=430,OW=880,K=1000;
const sx=S=>OX+(S-900)/200*OW,sy=v=>OY-v*3.2;
function grid(a=1,o={}){line(OX,sy(0),OX+OW,sy(0),INK,2,{a});line(OX,sy(-50),OX,sy(80),DIM,2,{a});[900,950,1000,1050,1100].forEach(S=>{line(sx(S),sy(0)-6,sx(S),sy(0)+6,DIM,2,{a});txt(String(S),sx(S),sy(0)+ (o.lblUp?-22:24),15,S===K?GOLD2:DIM,{w:700,a})});txt('満期の指数X',OX+OW+10,sy(0)-22,15,DIM,{al:'right',w:700,a});txt('利益',OX-12,sy(60),15,GREEN,{al:'right',w:700,a});txt('損失',OX-12,sy(-40),15,RED,{al:'right',w:700,a});line(sx(K),sy(-50),sx(K),sy(80),'rgba(239,221,154,.3)',1.5,{a,dash:[4,8]});txt('権利行使価格',sx(K),sy(80)-16,15,GOLD2,{w:700,a})}
function pay(fn,p,col,a=1,lw=5,lo=-55){x.save();x.globalAlpha*=a;x.strokeStyle=col;x.lineWidth=lw;x.shadowColor=col;x.shadowBlur=14;x.lineJoin='round';x.beginPath();const n=Math.floor(200*p);for(let i=0;i<=n;i++){const S=900+i,py=sy(clamp(fn(S),lo,85));i?x.lineTo(sx(S),py):x.moveTo(sx(S),py)}x.stroke();x.restore()}
function cursor(fn,S,col){const v=fn(S);line(sx(S),sy(0),sx(S),sy(v),v>=0?GREEN:RED,3,{dash:[4,6]});circ(sx(S),sy(v),9,col,{glow:col});pill((v>=0?'＋':'−')+Math.abs(Math.round(v)),sx(S),sy(clamp(v,-50,80))-30,v>=0?GREEN:RED,{size:17})}
const callB=S=>Math.max(S-K,0)-20,putB=S=>Math.max(K-S,0)-20,callS=S=>-callB(S),tv=(S,w)=>.5*((S-K)+Math.sqrt((S-K)*(S-K)+w*w))-20;
const NT=()=>txt('架空の指数Xによる説明用の例',1230,696,14,DIM,{al:'right'});

scene(6,'',TAGO,(u,d,t)=>{bgPlant(t);const a=seg(u,.5,1.5);x.save();x.globalAlpha=.5*a;x.translate(0,150);pay(callB,1,GOLD);x.restore();title('オプションの損益図','折れ線1本で、損と得を読む',a,{y:210,size:84})},'cool');
cap(1,5.6,'オプションは、むずかしそうに見える。でも、折れ線の図が読めれば、中身はつかめる。');ev(.6,'ding');

scene(15,'オプション ＝ 権利の売り買い',TAGO,(u,d,t)=>{bgPlant(t);for(const s of[0,1]){const ox=80+s*600,c=s?TEAL:GOLD,a=seg(u,.5+s*3,1.1+s*3);card(ox,140,520,230,c,a);txt(s?'プット・オプション':'コール・オプション',ox+260,188,26,INK,{w:900,a});big(s?'売る権利':'買う権利',ox+260,260,46,c,a);txt('決めた値段（権利行使価格）で',ox+260,326,17,INK,{w:700,a})}
  const b=seg(u,7,7.6);person(360,500,'買い手',GREEN,b);person(920,500,'売り手',RED,b);arrow(430,470,850,470,GOLD,{a:b,lw:4});txt('プレミアム（権利の代金）を払う',640,446,18,GOLD2,{w:900,a:b});txt('権利を持つ。使うかどうかは自由',360,590,17,GREEN,{w:700,a:seg(u,9,9.6)});txt('義務を負う。求められたら応じる',920,590,17,RED,{w:700,a:seg(u,10.6,11.2)});NT()},'cool');
cap(.5,6.6,'コールは、決めた値段で買う権利。プットは、決めた値段で売る権利。');cap(6.9,14.5,'買い手は、代金としてプレミアムを払い、権利を持つ。売り手は、プレミアムを受け取り、義務を負う。');ev(.5,'tick');ev(3.5,'tick');ev(7,'whoosh');ev(9,'ok');

scene(17,'コールの買い',TAGO,(u,d,t)=>{bgPlant(t);grid();const p=ease(seg(u,1.4,5));pay(callB,p,GOLD);const S=u<6?null:900+200*(.5+.5*Math.sin((u-6)*.7-1.57));if(S)cursor(callB,S,GOLD2);
  pill('プレミアム 20 を払って買う',340,sy(-20)+40,RED,{a:seg(u,2,2.6),size:17});pill('損益分岐点 1,020',sx(1020),sy(0)+60,GOLD,{a:seg(u,5,5.6),size:17});circ(sx(1020),sy(0),7,GOLD2,{a:seg(u,5,5.6)});
  card(240,560,800,90,GOLD,seg(u,10,10.6));txt('損は、払ったプレミアムまで。',470,606,22,RED,{w:900,a:seg(u,10,10.6)});txt('利益は、上がるほど大きい。',820,606,22,GREEN,{w:900,a:seg(u,11,11.6)});NT()},'road');
cap(.5,5.6,'権利行使価格が1,000のコールを、プレミアム20で買う。満期の指数が1,000以下なら、権利は使わず、損は20で止まる。');cap(5.9,10.4,'1,000を超えると、超えた分が利益になる。1,020でちょうど元が取れる。ここが損益分岐点。');cap(10.7,16.5,'損は、払ったプレミアムまで。利益は、上がるほど大きくなる。これがコールの買いの形だ。');ev(1.4,'whoosh');ev(5,'ok');ev(10,'tick');ev(11,'big');

scene(14,'プットの買い',TAGO,(u,d,t)=>{bgPlant(t);grid();pay(callB,1,GOLD,.25,3);const p=ease(seg(u,1.4,5));pay(S=>putB(1100-(S-900)),p,TEAL,0);x.save();x.globalAlpha=1;x.strokeStyle=TEAL;x.lineWidth=5;x.shadowColor=TEAL;x.shadowBlur=14;x.beginPath();const n=Math.floor(200*p);for(let i=0;i<=n;i++){const S=1100-i,py=sy(clamp(putB(S),-55,85));i?x.lineTo(sx(S),py):x.moveTo(sx(S),py)}x.stroke();x.restore();
  const S=u<6?null:900+200*(.5+.5*Math.sin((u-6)*.7+1.57));if(S)cursor(putB,S,TEAL);pill('損益分岐点 980',sx(980),sy(0)+60,TEAL,{a:seg(u,5,5.6),size:17});
  card(240,560,800,90,TEAL,seg(u,9,9.6));txt('下がるほど利益。値下がりへの「保険」になる',640,606,22,INK,{w:900,a:seg(u,9,9.6)});NT()},'road');
cap(.5,6,'プットの買いは、コールを左右に裏返した形。指数が下がるほど、利益が増える。');cap(6.3,13.5,'損はやはり、払ったプレミアムまで。値下がりに備える「保険」として使われるのは、この形のためだ。');ev(1.4,'whoosh');ev(5,'ok');ev(9,'big');

scene(15,'売り手は、上下が逆',TAGO,(u,d,t)=>{bgPlant(t);grid();const f=ease(seg(u,3,6));pay(S=>callB(S)*(1-2*f),1,f>.5?RED:GOLD,1,5,-90);if(u>7)cursor(callS,900+200*(.5+.5*Math.sin((u-7)*.7-1.57)),RED);
  txt(f>.5?'コールの売り':'コールの買い',320,250,26,f>.5?RED:GOLD2,{w:900});pill('上下をひっくり返す',640,130,INK,{a:win(u,2.4,6.4,.3),size:18});
  card(140,62,780,76,RED,seg(u,9.6,10.2));txt('利益は、受け取ったプレミアムまで。',360,101,21,GREEN,{w:900,a:seg(u,9.6,10.2)});txt('損は、大きくなりうる。',750,101,21,RED,{w:900,a:seg(u,10.8,11.4)});NT()},'tense');
cap(.5,6.4,'売り手の損益図は、買い手の図を上下にひっくり返したもの。買い手の利益が、そのまま売り手の損になる。');cap(6.7,14.5,'利益は、受け取ったプレミアムまで。損は、相場しだいで大きくなりうる。だから売り手は、証拠金を預ける。');ev(3,'whoosh');ev(6,'no');ev(9.6,'tick');ev(10.8,'no');

scene(16,'満期の前 ＝ 本質価値と時間価値',TAGO,(u,d,t)=>{bgPlant(t);grid();pay(callB,1,GOLD,.5,3);const T=1-ease(seg(u,6,12)),w=40*Math.sqrt(T)+.01;pay(S=>tv(S,w),1,GREEN);
  x.save();x.globalAlpha=.18;x.fillStyle=GREEN;x.beginPath();for(let i=0;i<=200;i++){const S=900+i;i?x.lineTo(sx(S),sy(tv(S,w))):x.moveTo(sx(S),sy(tv(S,w)))}for(let i=200;i>=0;i--){const S=900+i;x.lineTo(sx(S),sy(callB(S)))}x.fill();x.restore();
  txt('時間価値',sx(1000),sy(tv(1000,w))-26,18,GREEN,{w:900,a:T>.05?1:0});txt('折れ線：満期の損益',sx(1060),sy(-34),15,GOLD2,{w:700});
  rr(240,580,800,24,12,{fill:'#141d2c'});rr(240,580,800*T,24,12,{fill:GREEN,glow:GREEN});txt('満期までの残り時間',240,560,16,DIM,{al:'left',w:700});txt(T<.03?'満期':'残り '+Math.round(T*30)+' 日',1040,560,18,INK,{al:'right',w:900});NT()},'deep');
cap(.5,6,'満期の前は、折れ線より少し上の、なめらかな曲線になる。このふくらみが、時間価値だ。');cap(6.3,12,'「これから動くかもしれない」という期待の分。満期が近づくにつれて、少しずつ消えていく。');cap(12.3,15.5,'満期には、ふくらみは消え、折れ線にぴったり重なる。');ev(.6,'tick');ev(6,'drop');ev(12,'ok');

scene(14,'値段を動かす3つ',TAGO,(u,d,t)=>{bgPlant(t);const F=[['指数の水準',['上がればコールは高く、','プットは安く'],GOLD,'↕'],['残り時間',['長いほど高い。','日ごとに減っていく'],GREEN,'⏱'],['ボラティリティ',['値動きが荒いと','見られるほど、高い'],RED,'〰']];F.forEach((f,i)=>{const a=out(seg(u,.6+i*3,1.4+i*3)),px=60+i*395;card(px,160,365,330,f[2],a);big(f[3],px+182,240,60,f[2],a);txt(f[0],px+182,330,26,INK,{w:900,a});txt(f[1][0],px+182,390,17,INK,{w:700,a});txt(f[1][1],px+182,418,17,INK,{w:700,a})});
  txt('プレミアムは、この3つで毎日変わる',640,580,26,INK,{w:900,a:seg(u,10,10.8),glow:GOLD});NT()},'cool');
cap(.5,6.6,'プレミアムを動かすのは、おもに3つ。指数の水準と、満期までの残り時間。');cap(6.9,13.5,'そしてボラティリティ。値動きが荒くなると見られるほど、権利の値段は上がる。保険料と同じ理屈だ。');ev(.6,'tick');ev(3.6,'tick');ev(6.6,'tick');ev(10,'ok');

scene(16,'組み合わせる',TAGO,(u,d,t)=>{bgPlant(t);grid();const m=u<8?0:1,a0=u<8?win(u,.4,7.8,.4):seg(u,8.2,8.8);
  if(!m){pay(callB,1,GOLD,.3*a0,3);pay(putB,1,TEAL,.3*a0,3);pay(S=>callB(S)+putB(S),ease(seg(u,2,5)),GREEN,a0);txt('コールの買い ＋ プットの買い',640,110,24,GREEN,{w:900,a:a0});pill('どちらかに大きく動けば利益（ストラドル）',640,600,GREEN,{a:seg(u,5,5.6)*a0,size:19})}
  else{const sp=S=>Math.max(S-1000,0)-Math.max(S-1040,0)-12;pay(sp,ease(seg(u,9,12)),BLUE,a0);txt('コールを買い、もっと高いコールを売る',640,110,24,BLUE,{w:900,a:a0});pill('利益も損も、あらかじめ上限が決まる（スプレッド）',640,600,BLUE,{a:seg(u,12,12.6),size:19})}NT()},'road');
cap(.5,7.6,'図は足し算できる。コールとプットを両方買うと、V字になる。上でも下でも、大きく動けば利益だ。');cap(7.9,15.5,'コールを買って、もっと高いコールを売る。すると、利益にも損にも上限ができる。組み合わせで、形は自由に作れる。');ev(2,'whoosh');ev(5,'ok');ev(9,'whoosh');ev(12,'ok');

scene(11,'金額にする ＝ 乗数',TAGO,(u,d,t)=>{bgPlant(t);const a=k=>seg(u,k,k+.6);card(140,220,300,200,GOLD,a(.5));txt('プレミアム',290,270,20,DIM,{w:700,a:a(.5)});big('20',290,350,80,GOLD2,a(.5));txt('×',490,320,50,DIM,{w:900,a:a(2.4)});card(540,220,300,200,TEAL,a(2.4));txt('乗数',690,270,20,DIM,{w:700,a:a(2.4)});big('1,000円',690,350,54,TEAL,a(2.4));txt('＝',890,320,50,DIM,{w:900,a:a(4.4)});card(940,220,260,200,GREEN,a(4.4));txt('1枚の代金',1070,270,20,DIM,{w:700,a:a(4.4)});big('2万円',1070,350,54,GREEN,a(4.4));
  txt('図の縦軸の「1」は、1枚あたり1,000円',640,520,24,INK,{w:900,a:a(6.4)});NT()},'bright');
cap(.5,10.5,'図の数字に乗数を掛けると、金額になる。乗数が1,000円なら、プレミアム20は、1枚あたり2万円だ。');ev(.5,'tick');ev(2.4,'tick');ev(4.4,'big');

scene(8,'',TAGO,(u,d,t)=>{endcard(u,t,'形を読めば、損と得が見える。','オプションの損益図：しくみの説明であり、投資の助言ではありません')},'bright');
cap(.8,7.5,'折れ線の形さえ読めれば、どこで得をして、どこで損をするかが、ひと目でわかる。');ev(2,'big');
