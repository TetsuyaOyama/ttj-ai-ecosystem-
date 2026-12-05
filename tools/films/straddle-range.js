const TAGO=['COMBINING OPTIONS',GREEN],OX=200,OY=430,OW=880,K=1000;
const sx=S=>OX+(S-900)/200*OW,sy=v=>OY-v*3.2;
function grid(a=1,o={}){line(OX,sy(0),OX+OW,sy(0),INK,2,{a});line(OX,sy(-50),OX,sy(80),DIM,2,{a});[900,950,1000,1050,1100].forEach(S=>{line(sx(S),sy(0)-6,sx(S),sy(0)+6,DIM,2,{a});txt(String(S),sx(S),sy(0)+ (o.lblUp?-22:24),15,S===K?GOLD2:DIM,{w:700,a})});txt('満期の指数X',OX+OW+10,sy(0)-22,15,DIM,{al:'right',w:700,a});txt('利益',OX-12,sy(60),15,GREEN,{al:'right',w:700,a});txt('損失',OX-12,sy(-40),15,RED,{al:'right',w:700,a});line(sx(K),sy(-50),sx(K),sy(80),'rgba(239,221,154,.3)',1.5,{a,dash:[4,8]});txt('権利行使価格',sx(K),sy(80)-16,15,GOLD2,{w:700,a})}
function pay(fn,p,col,a=1,lw=5,lo=-55){x.save();x.globalAlpha*=a;x.strokeStyle=col;x.lineWidth=lw;x.shadowColor=col;x.shadowBlur=14;x.lineJoin='round';x.beginPath();const n=Math.floor(200*p);for(let i=0;i<=n;i++){const S=900+i,py=sy(clamp(fn(S),lo,85));i?x.lineTo(sx(S),py):x.moveTo(sx(S),py)}x.stroke();x.restore()}
function cursor(fn,S,col){const v=fn(S);line(sx(S),sy(0),sx(S),sy(v),v>=0?GREEN:RED,3,{dash:[4,6]});circ(sx(S),sy(v),9,col,{glow:col});pill((v>=0?'＋':'−')+Math.abs(Math.round(v)),sx(S),sy(clamp(v,-50,80))-30,v>=0?GREEN:RED,{size:17})}
const callB=S=>Math.max(S-K,0)-20,putB=S=>Math.max(K-S,0)-20,callS=S=>-callB(S),tv=(S,w)=>.5*((S-K)+Math.sqrt((S-K)*(S-K)+w*w))-20;
const NT=()=>txt('架空の指数Xによる説明用の例',1230,696,14,DIM,{al:'right'});


const putS=S=>-putB(S),strad=S=>callB(S)+putB(S),strang=S=>Math.max(S-1040,0)+Math.max(960-S,0)-16,fly=S=>Math.max(S-960,0)-2*Math.max(S-1000,0)+Math.max(S-1040,0)-12;
function band(fn,col,y,a=1){let on=false,st=0;for(let S=900;S<=1100;S++){const p=fn(S)>0;if(p&&!on){st=S;on=true}if((!p||S===1100)&&on){rr(sx(st),y,sx(S)-sx(st),14,7,{fill:col,a,glow:col});on=false}}}

scene(6,'',TAGO,(u,d,t)=>{bgPlant(t);const a=seg(u,.5,1.5);x.save();x.globalAlpha=.5*a;x.translate(0,170);pay(strad,1,GREEN);x.restore();title('組み合わせの損益図','ストラドル、ストラングル、バタフライ',a,{y:200,size:76})},'cool');
cap(1,5.6,'オプションは、組み合わせると別の形になる。部品は4つ。足し算のしかたで、ねらいが変わる。');ev(.6,'ding');

scene(13,'部品は4つ',TAGO,(u,d,t)=>{bgPlant(t);const P=[['コールの買い',callB,GOLD],['コールの売り',callS,RED],['プットの買い',putB,TEAL],['プットの売り',putS,'#c9a0ff']];P.forEach((p,i)=>{const a=out(seg(u,.6+i*1.6,1.3+i*1.6)),px=60+i*295;card(px,180,270,300,p[2],a,0);txt(p[0],px+135,220,22,INK,{w:900,a});x.save();x.globalAlpha=a;x.beginPath();x.rect(px+12,244,246,226);x.clip();x.translate(px+135-(OX+OW/2)*.26,150);x.scale(.26,.5);line(OX,sy(0),OX+OW,sy(0),DIM,4);pay(p[1],1,p[2],1,12,-70);x.restore()});
  txt('買いは「損が限られる」、売りは「利益が限られる」',640,560,24,INK,{w:900,a:seg(u,8,8.8)});NT()},'cool');
cap(.5,7,'部品は、コールとプットの、買いと売り。4つの折れ線だ。');cap(7.3,12.5,'買いは、損が払った代金までに限られる。売りは、利益が受け取った代金までに限られる。');for(let i=0;i<4;i++)ev(.6+i*1.6,'tick');ev(8,'ok');

scene(15,'ストラドル ＝ 同じ値段のコールとプットを、両方買う',TAGO,(u,d,t)=>{bgPlant(t);grid();pay(callB,1,GOLD,.3,3);pay(putB,1,TEAL,.3,3);const p=ease(seg(u,2,5));pay(strad,p,GREEN);if(u>6)cursor(strad,900+200*(.5+.5*Math.sin((u-6)*.8)),GREEN);
  pill('代金は2つぶん：40',sx(1000),sy(-40)+34,RED,{a:seg(u,5,5.6),size:17});circ(sx(960),sy(0),7,GREEN,{a:seg(u,5.6,6.2)});circ(sx(1040),sy(0),7,GREEN,{a:seg(u,5.6,6.2)});txt('960',sx(960),sy(0)-22,16,GREEN,{w:900,a:seg(u,5.6,6.2)});txt('1,040',sx(1040),sy(0)-22,16,GREEN,{w:900,a:seg(u,5.6,6.2)});
  pill('上でも下でも、大きく動けば利益',640,664,GREEN,{a:seg(u,9.6,10.2),size:20});NT()},'road');
cap(.5,6,'権利行使価格が同じコールとプットを、両方買う。図を足すと、V字になる。これがストラドル。');cap(6.3,14.5,'代金は2つぶんかかる。そのかわり、上でも下でも、大きく動けば利益になる。動かなければ、代金のぶんだけ損だ。');ev(2,'whoosh');ev(5,'tick');ev(9.6,'ok');

scene(13,'ストラングル ＝ 少し離して、安く買う',TAGO,(u,d,t)=>{bgPlant(t);grid();pay(strad,1,GREEN,.3,3);pay(strang,ease(seg(u,2,5)),BLUE);txt('ストラドル',sx(930),sy(strad(930))-20,16,GREEN,{w:900});txt('ストラングル',sx(915),sy(strang(915))+26,16,BLUE,{w:900,a:seg(u,5,5.6)});
  pill('代金は安い：16',sx(1000),sy(-16)+34,BLUE,{a:seg(u,5,5.6),size:17});pill('そのかわり、もっと大きく動かないと利益にならない',640,610,BLUE,{a:seg(u,7.6,8.2),size:19});NT()},'road');
cap(.5,6,'コールは少し高い値段、プットは少し低い値段のものを買う。これがストラングル。');cap(6.3,12.5,'どちらも安いので、代金は少なくてすむ。そのかわり、もっと大きく動かないと利益にならない。');ev(2,'whoosh');ev(5,'tick');ev(7.6,'ok');

scene(14,'売る側 ＝ 動かなければ利益',TAGO,(u,d,t)=>{bgPlant(t);grid();const f=ease(seg(u,2.4,5.4));pay(S=>strad(S)*(1-2*f),1,f>.5?RED:GREEN,1,5,-90);if(u>6.4)cursor(S=>-strad(S),900+200*(.5+.5*Math.sin((u-6.4)*.8)),RED);
  txt(f>.5?'ストラドルの売り':'ストラドルの買い',330,196,24,f>.5?RED:GREEN,{w:900});card(140,62,820,70,RED,seg(u,9,9.6));txt('動かなければ、受け取った代金が利益。',400,98,20,GREEN,{w:900,a:seg(u,9,9.6)});txt('大きく動くと、損がふくらむ。',790,98,20,RED,{w:900,a:seg(u,10,10.6)});NT()},'tense');
cap(.5,6.2,'売る側の図は、上下が逆になる。山の形だ。');cap(6.5,13.5,'指数が動かなければ、受け取った代金がそのまま利益になる。けれど大きく動くと、損はどこまでもふくらむ。');ev(2.4,'whoosh');ev(5.4,'no');ev(9,'tick');ev(10,'no');

scene(15,'バタフライ ＝ 山の両すそを、切り落とす',TAGO,(u,d,t)=>{bgPlant(t);grid();pay(S=>-strad(S),1,RED,.3,3,-90);pay(fly,ease(seg(u,2.4,6)),'#c9a0ff');txt('売りの山',sx(1000),sy(40)-22,16,RED,{w:900});
  pill('両側に、遠いオプションを買い足す',640,110,'#c9a0ff',{a:seg(u,1,1.6),size:19});pill('損の上限：12',sx(930),sy(-12)+34,'#c9a0ff',{a:seg(u,6.2,6.8),size:17});pill('動かなければ利益。大きく動いても、損は限られる',640,610,'#c9a0ff',{a:seg(u,9,9.6),size:19});NT()},'road');
cap(.5,6.4,'売りの山は、損が大きくなるのがこわい。そこで、両側に遠いオプションを買い足す。');cap(6.7,14.5,'山の両すそが切り落とされて、損に上限ができる。動かなければ利益、大きく動いても傷は浅い。これがバタフライ。');ev(1,'tick');ev(2.4,'whoosh');ev(6.2,'ok');

scene(14,'利益の出る範囲を、並べてみる',TAGO,(u,d,t)=>{bgPlant(t);const R=[['ストラドルの買い',strad,GREEN],['ストラングルの買い',strang,BLUE],['ストラドルの売り',S=>-strad(S),RED],['バタフライ',fly,'#c9a0ff']];[900,950,1000,1050,1100].forEach(S=>{line(sx(S),150,sx(S),520,'rgba(245,241,227,.12)',1.5);txt(String(S),sx(S),548,15,S===1000?GOLD2:DIM,{w:700})});txt('満期の指数X',sx(1100),580,15,DIM,{al:'right',w:700});
  R.forEach((r,i)=>{const a=seg(u,.8+i*2,1.4+i*2),y=190+i*84;txt(r[0],sx(900)-14,y+7,17,r[2],{al:'right',w:900,a});rr(sx(900),y,OW,14,7,{fill:'#141d2c',a});band(r[1],r[2],y,a)});
  pill('色のついた所が、利益の出る範囲',640,110,GOLD,{a:seg(u,.4,1),size:19});pill('買いは「外側」、売りは「まん中」',640,630,INK,{a:seg(u,9.6,10.2),size:19});NT()},'cool');
cap(.5,7.6,'利益の出る範囲を並べると、違いがよくわかる。買いは外側、売りはまん中だ。');cap(7.9,13.5,'バタフライはまん中だけ。範囲は狭いが、損も小さい。形を見れば、何に賭けているかが読める。');for(let i=0;i<4;i++)ev(.8+i*2,'tick');ev(9.6,'ok');

scene(13,'賭けているのは、方向ではなく「動きの大きさ」',TAGO,(u,d,t)=>{bgPlant(t);for(const s of[0,1]){const ox=80+s*600,c=s?RED:GREEN,a=seg(u,.5+s*4.6,1.1+s*4.6);card(ox,150,520,360,c,a,0);txt(s?'売り':'買い',ox+260,200,34,c,{w:900,a});txt(s?'「あまり動かない」と見ている':'「大きく動く」と見ている',ox+260,270,22,INK,{w:900,a});txt(s?'時間がたつほど有利':'時間がたつほど不利',ox+260,340,19,INK,{w:700,a});txt(s?'値動きが荒くなると不利':'値動きが荒くなると有利',ox+260,390,19,INK,{w:700,a});txt(s?'損が大きくなりうる。証拠金が要る':'損は代金まで',ox+260,450,18,c,{w:900,a})}
  txt('上がるか下がるかは、問わない',640,580,26,INK,{w:900,a:seg(u,9.4,10.2),glow:GOLD});NT()},'deep');
cap(.5,6.2,'この組み合わせが賭けているのは、上か下かではない。動きの大きさだ。');cap(6.5,12.5,'買いは「大きく動く」、売りは「あまり動かない」という見方。時間がたつほど、売りが有利になっていく。');ev(.5,'tick');ev(5.1,'tick');ev(9.4,'ok');

scene(8,'',TAGO,(u,d,t)=>{endcard(u,t,'形を足せば、ねらいが作れる。','組み合わせの損益図：しくみの説明であり、投資の助言ではありません')},'bright');
cap(.8,7.5,'4つの部品の足し算で、ねらいに合った形が作れる。図が読めれば、リスクも読める。');ev(2,'big');
