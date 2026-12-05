const TAGX=['ONE PASS OF TIG WELDING','#ff9a3c'],HOT='#ff9a3c';
function plate(a=1){rr(120,400,1040,120,6,{fill:'#39445c',stroke:'#8793a8',lw:2.5,a});line(120,460,1160,460,'#1b2233',5,{a})}
function torch(px,py,o={}){const a=o.a??1;x.save();x.translate(px,py);x.rotate(-.42);x.globalAlpha*=a;rr(-22,-210,44,150,10,{fill:'rgba(8,16,30,.95)',stroke:INK,lw:3});rr(-30,-70,60,48,8,{fill:'#5a3a2a',stroke:'#c98a5a',lw:2.5});line(0,-22,0,6,'#d9d3c0',5);x.restore();if(o.arc){const fl=.7+.3*Math.sin(o.t*40);const g=x.createRadialGradient(px,py+10,2,px,py+10,60*fl);g.addColorStop(0,'rgba(255,255,255,.95)');g.addColorStop(.3,'rgba(160,200,255,.6)');g.addColorStop(1,'rgba(160,200,255,0)');x.fillStyle=g;x.fillRect(px-70,py-60,140,140)}
  if(o.gas)for(let i=0;i<10;i++){const p=((o.t*1.2)+i/10)%1;circ(px+(rnd(i)-.5)*70*p-10,py-30+p*46,3,'#9be7ea',{a:(1-p)*.7*a})}}
function pool(px,py,a=1){x.save();x.globalAlpha*=a;const g=x.createRadialGradient(px,py,2,px,py,34);g.addColorStop(0,'#fff6d0');g.addColorStop(.5,'#ffb347');g.addColorStop(1,'rgba(255,122,60,.2)');x.fillStyle=g;x.beginPath();x.ellipse(px,py,34,16,0,0,7);x.fill();x.restore()}
function bead(x0,x1,a=1){for(let px=x0;px<x1;px+=14){x.save();x.globalAlpha*=a;x.strokeStyle=mix('#c9d3e6','#ff9a3c',clamp(1-(x1-px)/160));x.lineWidth=3;x.beginPath();x.arc(px,460,14,-1.2,1.2);x.stroke();x.restore()}rr(x0-6,448,Math.max(x1-x0,0),24,10,{fill:'rgba(201,211,230,.25)',a})}
function rod(px,py,a=1){line(px+150,py-90,px+30,py-6,'#c9d3e6',5,{a});circ(px+30,py-6,4,HOT,{a,glow:HOT})}
function groove(n,a=1){const cx=640,cy=420;x.save();x.globalAlpha*=a;x.fillStyle='#39445c';x.strokeStyle='#8793a8';x.lineWidth=2.5;for(const s of[-1,1]){x.beginPath();x.moveTo(cx+s*8,cy+120);x.lineTo(cx+s*8,cy+96);x.lineTo(cx+s*90,cy-60);x.lineTo(cx+s*330,cy-60);x.lineTo(cx+s*330,cy+120);x.closePath();x.fill();x.stroke()}x.restore();
  const L=[[HOT,8,96,22,'初層'],[GOLD,22,60,52,'2層目'],[GOLD2,52,8,74,'3層目'],[TEAL,74,-40,90,'仕上げ']];for(let i=0;i<n;i++){const l=L[i];x.save();x.globalAlpha*=a;x.fillStyle=l[0];x.beginPath();x.moveTo(cx-l[1],cy+(i?L[i-1][2]:120));x.lineTo(cx+l[1],cy+(i?L[i-1][2]:120));x.lineTo(cx+l[3],cy+l[2]);x.lineTo(cx-l[3],cy+l[2]);x.closePath();x.fill();x.restore();txt(l[4],cx+l[3]+70,cy+(l[2]+(i?L[i-1][2]:120))/2,18,l[0],{w:900,a})}}

scene(6,'',TAGX,(u,d,t)=>{bgPlant(t);plate(.6);bead(160,160+ (t*40)%600,.6);pool(160+(t*40)%600,460,.8);title('配管溶接の1パス','溶けた金属の池を、少しずつ進める',seg(u,.6,1.6),{y:220,size:80})},'warm');
cap(1,5.6,'発電所の配管は、何百という継ぎ目でつながっている。その1本を、人の手がどう溶接するのか。');ev(.6,'ding');

scene(13,'つなぐ相手 ＝ 管と管の突き合わせ',TAGX,(u,d,t)=>{bgPlant(t);const a=seg(u,.5,1.1);for(const s of[-1,1]){rr(640+s*250-200,230,400,200,20,{fill:'#39445c',stroke:'#8793a8',lw:3,a});rr(640+s*250-200,290,400,80,0,{fill:'#0a1526',a})}line(640,220,640,440,HOT,3,{a:seg(u,2,2.6),dash:[6,6]});txt('継ぎ目',640,196,20,HOT,{w:900,a:seg(u,2,2.6)});
  const b=seg(u,5,5.6);card(340,480,600,150,GOLD,b);txt('端をななめに削って、V字の溝を作る',640,520,20,INK,{w:700,a:b});txt('溝の底まで溶かしこめるようにするため',640,556,17,GOLD2,{w:700,a:b});txt('この溝を「開先」という',640,596,19,INK,{w:900,a:seg(u,8,8.6)})},'cool');
cap(.5,5.6,'管と管を突き合わせて、ぐるりと1周つなぐ。中を高温高圧の蒸気が通るので、すき間は許されない。');cap(5.9,12.5,'そこで管の端をななめに削り、V字の溝を作る。溝の底まで溶かしこんで、内側までつなぐためだ。');ev(2,'tick');ev(5,'ok');

scene(14,'道具 ＝ トーチ、ガス、溶加棒',TAGX,(u,d,t)=>{bgPlant(t);plate();torch(520,440,{t,a:seg(u,.6,1.2)});rod(520,460,seg(u,6,6.6));
  const L=[['トーチ','先端にタングステンの電極。溶けない',INK,1],['アルゴンガス','先端から吹き出して、空気をさえぎる',TEAL,3.4],['溶加棒','足す金属。もう片方の手で送る',HOT,6]];L.forEach((l,i)=>{const a=seg(u,l[3],l[3]+.6);card(760,120+i*100,460,84,l[2],a,0);txt(l[0],790,150+i*100,22,l[2],{al:'left',w:900,a});txt(l[1],790,182+i*100,16,INK,{al:'left',w:700,a})});if(u>3.4)torch(520,440,{t,gas:1,a:0});
  pill('TIG溶接：電極は溶けず、金属は別の手で足す',640,620,GOLD,{a:seg(u,9,9.6),size:19})},'road');
cap(.5,6,'使うのはTIG溶接。トーチの先には、溶けないタングステンの電極。まわりからアルゴンガスが吹き出す。');cap(6.3,13.5,'足す金属は、もう片方の手で持つ溶加棒。右手と左手が、別々の仕事をする。');ev(.6,'tick');ev(3.4,'whoosh');ev(6,'tick');ev(9,'ok');

scene(13,'アーク ＝ 数千度の光',TAGX,(u,d,t)=>{bgPlant(t);plate();const on=u>2;torch(520,440,{t,arc:on,gas:on});if(on)pool(520,462,seg(u,3,5));
  pill('電極と管のあいだに、電気の火花を飛ばしつづける',760,200,'#a0c8ff',{a:seg(u,2.2,2.8),size:18});pill('温度は数千度。鋼がすぐ溶ける',760,260,HOT,{a:seg(u,4.6,5.2),size:18});pill('溶けてできる小さな池 ＝ 溶融池',760,320,GOLD,{a:seg(u,7,7.6),size:18});pill('強い光。かならず遮光の面をつける',760,620,RED,{a:seg(u,9.4,10),size:17})},'tense');
cap(.5,6,'スイッチを入れると、電極と管のあいだにアークが飛ぶ。温度は数千度。');cap(6.3,12.5,'その真下で、鋼が溶けて小さな池になる。溶融池だ。溶接とは、この池をあやつる仕事だと言っていい。');ev(2,'thud');ev(2.1,'buzz');ev(7,'ok');

scene(16,'進める ＝ 池を保ち、棒を足し、少し進む',TAGX,(u,d,t)=>{bgPlant(t);plate();const px=220+ease(seg(u,1,14))*620,dab=Math.max(0,Math.sin(u*5));bead(220,px-20);pool(px,462);torch(px,440,{t,arc:1,gas:1});rod(px+ (1-dab)*26,460-(1-dab)*12);
  const st=Math.floor((u*5/Math.PI)%2);pill(dab>.5?'棒を足す':'少し進む',px,300,dab>.5?HOT:TEAL,{size:17});txt('うしろに残るうろこ模様 ＝ 溶接ビード',300,560,19,INK,{w:700,a:seg(u,6,6.6)});pill('速すぎると溶けこまない。遅すぎると溶け落ちる',760,620,GOLD,{a:seg(u,9.4,10),size:18})},'road');
cap(.5,6,'池の大きさを保ちながら、棒の先をちょんと足し、トーチを少し進める。そのくり返し。');cap(6.3,11.4,'うしろには、うろこのような模様が残る。これが溶接ビードだ。');cap(11.7,15.5,'速すぎれば溶けこまず、遅すぎれば溶け落ちる。目と手で、池の表情を読みつづける。');for(let i=0;i<8;i++)ev(1+i*1.8,'blip');

scene(13,'ガスの盾 ＝ 空気に触れさせない',TAGX,(u,d,t)=>{bgPlant(t);plate();const bad=u>6.4;torch(520,440,{t,arc:1,gas:!bad});pool(520,462);x.save();x.globalAlpha=bad?0:.25;x.fillStyle='#9be7ea';x.beginPath();x.ellipse(520,455,90,40,0,0,7);x.fill();x.restore();
  if(bad){bead(300,500);for(let i=0;i<6;i++)circ(320+i*30,456+(i%2)*8,5,'#10151f');txt('穴・変色',400,560,19,RED,{w:900})}else bead(300,500,.9);
  pill(bad?'ガスが切れると、溶けた金属が空気と反応する':'アルゴンが、池を空気から守っている',760,220,bad?RED:TEAL,{size:18});pill('管の内側にも、ガスを流しておく',760,620,TEAL,{a:seg(u,10,10.6),size:18})},'cool');
cap(.5,6.2,'溶けた金属は、空気に触れるとすぐに傷む。アルゴンガスが、池のまわりに盾を作っている。');cap(6.5,12.5,'ガスが切れたり、風で流されたりすると、穴や変色ができる。ステンレスの管では、内側にもガスを流しておく。');ev(.6,'whoosh');ev(6.4,'no');ev(10,'ok');

scene(14,'層を重ねる ＝ 底から、仕上げまで',TAGX,(u,d,t)=>{bgPlant(t);const n=Math.min(4,Math.floor((u-1)/2.4)+1);groove(u>1?n:0);txt('管の壁の断面',640,250,18,DIM,{w:700});
  pill('初層：裏側まできれいに溶かしこむ。いちばん難しい',640,150,HOT,{a:win(u,1,5.6,.3),size:18});pill('上の層：溝を埋めていく',640,150,GOLD,{a:win(u,5.8,8.2,.3),size:18});pill('仕上げ：表面を整える',640,150,TEAL,{a:seg(u,8.4,9),size:18});pill('1層ごとに、表面をみがいてから次へ',640,640,INK,{a:seg(u,10.6,11.2),size:18})},'road');
cap(.5,5.6,'厚い管は、一度では埋まらない。まず底の1層。裏側まできれいに溶かしこむ、いちばん難しいところだ。');cap(5.9,13.5,'その上に、層を重ねて溝を埋めていく。最後に仕上げの層。1層ごとに表面をみがき、傷を残さない。');for(let i=0;i<4;i++)ev(1+i*2.4,'tick');

scene(13,'熱の管理 ＝ 入れすぎない',TAGX,(u,d,t)=>{bgPlant(t);const T=.3+.6*Math.abs(Math.sin(u*.5));rr(200,160,70,380,35,{fill:'rgba(8,16,30,.95)',stroke:INK,lw:3});rr(212,172+356*(1-T),46,356*T,23,{fill:T>.75?RED:T>.4?GOLD:TEAL,glow:T>.75?RED:GOLD});txt('管の温度',235,570,18,INK,{w:900});line(290,172+356*.25,330,172+356*.25,RED,3);txt('ここを超えたら、冷めるまで待つ',340,172+356*.25,17,RED,{al:'left',w:700});
  const C=[['ゆがむ','熱で伸び縮みして、形がくるう',GOLD],['材質が変わる','ステンレスは、さびに弱くなることがある',RED]];C.forEach((c,i)=>{const a=seg(u,3+i*2.6,3.6+i*2.6);card(700,200+i*150,480,120,c[2],a,0);txt(c[0],730,244+i*150,24,c[2],{al:'left',w:900,a});txt(c[1],730,284+i*150,17,INK,{al:'left',w:700,a})});pill('急がず、熱を逃がしながら進める',940,560,TEAL,{a:seg(u,8.6,9.2),size:19})},'tense');
cap(.5,6.4,'溶接は、熱との付き合いだ。熱を入れすぎると、管がゆがむ。材質が変わることもある。');cap(6.7,12.5,'だから、層と層のあいだで温度を測り、高すぎれば冷めるまで待つ。急がないことも、技術のうちだ。');ev(3,'tick');ev(5.6,'no');ev(8.6,'ok');

scene(14,'検査 ＝ 見えない傷まで探す',TAGX,(u,d,t)=>{bgPlant(t);const C=[['外観','形・高さ・変色を目で見る',TEAL],['浸透探傷','赤い液をしみこませ、割れを浮かび上がらせる',RED],['放射線','中を透かして、内部の傷を写す',BLUE],['耐圧試験','高い圧力をかけて、漏れないか確かめる',GOLD]];C.forEach((c,i)=>{const a=out(seg(u,.6+i*2.2,1.3+i*2.2));card(160,120+i*112,960,92,c[2],a,0);txt(c[0],200,166+i*112,26,c[2],{al:'left',w:900,a});txt(c[1],420,166+i*112,19,INK,{al:'left',w:700,a});check(1070,166+i*112,24,GREEN,a*seg(u,1.6+i*2.2,2.1+i*2.2))});
  txt('1か所でも不合格なら、削ってやり直す',640,610,24,INK,{w:900,a:seg(u,10.6,11.4),glow:HOT})},'deep');
cap(.5,7,'できた継ぎ目は、かならず検査する。目で見て、液をしみこませ、放射線で中まで透かす。');cap(7.3,13.5,'最後は耐圧試験。高い圧力をかけて、漏れないことを確かめる。1か所でも不合格なら、削ってやり直しだ。');for(let i=0;i<4;i++)ev(1.6+i*2.2,'ok');ev(10.6,'no');

scene(7,'',TAGX,(u,d,t)=>{endcard(u,t,'池を読み、手で進める。','配管溶接の1パス：発電所は、人の手の継ぎ目でできている')},'bright');
cap(.8,6.5,'巨大な発電所も、もとをたどれば、1つ1つの継ぎ目を仕上げた人の手にいきつく。');ev(2,'big');
