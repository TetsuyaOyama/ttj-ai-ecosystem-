const TAGF=['HOW A CHIP IS MADE',GOLD];
function wafer(px,py,r,o={}){const a=o.a??1;circ(px,py,r,'#1b2233',{a});x.save();x.globalAlpha*=a;const g=x.createLinearGradient(px-r,py-r,px+r,py+r);g.addColorStop(0,'#5d6b88');g.addColorStop(.5,'#c9d3e6');g.addColorStop(1,'#4a5670');x.fillStyle=g;x.beginPath();x.arc(px,py,r,.25,Math.PI*2-.25+.5);x.fill();x.restore();if(o.dies){const n=o.dies,s=r*2/n;for(let i=0;i<n;i++)for(let j=0;j<n;j++){const dx=px-r+i*s+s/2,dy=py-r+j*s+s/2;if(Math.hypot(dx-px,dy-py)<r-s*.55){const bad=o.bad&&rnd(i*17+j*5+3)<o.bad;rr(dx-s/2+2,dy-s/2+2,s-4,s-4,2,{fill:bad?'#7a2a26':(o.col||'#2f6f5a'),stroke:bad?RED:(o.col2||GREEN),lw:1,a})}}}}
function stack(px,py,w,layers,o={}){rr(px,py,w,40,4,{fill:'#39445c',stroke:'#8793a8',lw:2});txt('シリコン',px+w/2,py+20,15,INK,{w:700});const C=['#6b4fd8','#d9b84a','#5cc3c7','#f0756a','#8fd3a6','#7fa8f5'];for(let i=0;i<layers;i++){const h=o.h||16;rr(px,py-(i+1)*h,w,h-2,2,{fill:C[i%6],a:.9})}}
function step(px,py,n,label,col,on,a=1){circ(px,py,44,'rgba(8,16,30,.95)',{a});circ(px,py,44,col,{stroke:1,lw:on?5:3,a,glow:on?col:null,blur:26});txt(String(n),px,py-8,24,col,{w:900,a});txt(label,px,py+16,15,INK,{w:900,a})}

scene(6,'',TAGF,(u,d,t)=>{bgPlant(t);const a=seg(u,.5,1.5);wafer(640,490,100,{a,dies:9});title('半導体の作り方','砂から、数百億個のスイッチへ',a,{y:210,size:84})},'cool');
cap(1,5.6,'数百億個のスイッチを、指先ほどの板にどうやって作るのか。その工程を追ってみよう。');ev(.6,'ding');

scene(15,'砂から、ウェーハへ',TAGF,(u,d,t)=>{bgPlant(t);const S=[['珪石','砂の仲間'],['高純度シリコン','99.999999999%'],['単結晶のインゴット','ゆっくり引き上げる'],['ウェーハ','直径 300 mm']];
  S.forEach((s,i)=>{const a=out(seg(u,.6+i*2.8,1.4+i*2.8)),px=170+i*310;if(i===0){for(let k=0;k<9;k++)circ(px-40+rnd(k)*80,360+rnd(k+4)*50,10+rnd(k+8)*10,'#8a7a5a',{a})}if(i===1){for(let k=0;k<5;k++)poly_(px-50+k*22,400-rnd(k)*30,a)}if(i===2){rr(px-34,250,68,190,34,{fill:'#9aa7c0',a,glow:'#c9d3e6'});line(px,170,px,250,DIM,3,{a})}if(i===3){wafer(px,350,84,{a});for(let k=0;k<3;k++)rr(px-84,452+k*10,168,6,3,{fill:'#9aa7c0',a:a*.7})}
    txt(s[0],px,510,24,INK,{w:900,a});txt(s[1],px,542,17,GOLD2,{w:700,a});if(i<3)arrow(px+110,360,px+190,360,GOLD,{a,lw:4})})},'warm');
function poly_(px,py,a){x.save();x.globalAlpha=a;x.fillStyle='#b9c4da';x.strokeStyle='#e6ecf7';x.lineWidth=2;x.beginPath();x.moveTo(px,py);x.lineTo(px+16,py-26);x.lineTo(px+30,py+4);x.lineTo(px+18,py+26);x.closePath();x.fill();x.stroke();x.restore()}
cap(.5,7,'原料は珪石。不純物を徹底的に取りのぞき、純度を99.999999999パーセントまで高める。');cap(7.3,14.5,'それを1本の結晶に育て、薄く切って磨く。直径300ミリの鏡のような円盤、ウェーハだ。');for(let i=0;i<4;i++)ev(.6+i*2.8,'tick');ev(9,'ding');

scene(13,'クリーンルーム ＝ ほこり1つが命取り',TAGF,(u,d,t)=>{bgPlant(t);rr(120,160,1040,400,16,{fill:'rgba(8,16,30,.6)',stroke:TEAL,lw:3});for(let i=0;i<9;i++){const px=180+i*115;arrow(px,170,px,230,TEAL,{a:.6,lw:2});const p=((t*.4)+i*.13)%1;circ(px,170+p*380,2.5,TEAL,{a:(1-p)*.8})}txt('天井から床へ、きれいな空気を流しつづける',640,196,18,TEAL,{w:700});
  for(let i=0;i<3;i++){rr(260+i*290,380,180,150,10,{fill:'rgba(8,16,30,.95)',stroke:BLUE,lw:3});txt('製造装置',350+i*290,455,18,INK,{w:700})}const k=((u*.12)%1);rr(220+k*800,300,60,40,6,{fill:'#231b0c',stroke:GOLD,lw:2.5,glow:GOLD});line(200,290,1080,290,DIM,3);txt('ウェーハは箱に入れて、天井の搬送機が運ぶ',640,268,17,GOLD2,{w:700,a:seg(u,3,3.6)});
  const a=seg(u,7,7.6);card(350,590,580,84,RED,a);circ(410,632,22,'#8a7a5a',{a});txt('ほこり1粒',440,632,19,INK,{al:'left',w:700,a});txt('＞',590,632,26,RED,{w:900,a});rr(630,628,8,8,1,{fill:EL_||TEAL,a});txt('トランジスタ 数千個ぶん',660,632,19,INK,{al:'left',w:700,a})},'cool');
const EL_='#7fd4ff';
cap(.5,6.6,'工場の中は、手術室よりはるかにきれいな空気で満たされている。');cap(6.9,12.5,'ほこり1粒が、トランジスタ数千個をつぶしてしまうからだ。ウェーハは人の手に触れず、箱ごと自動で運ばれる。');ev(.6,'whoosh');ev(7,'no');

scene(17,'くり返す ＝ 5つの基本工程',TAGF,(u,d,t)=>{bgPlant(t);const S=[['成膜','膜をつける',BLUE],['露光','模様を焼く',GOLD],['エッチング','削る',RED],['イオン注入','性質を変える',GREEN],['CMP','平らに磨く',TEAL]],cyc=Math.max(0,(u-1.4)*.62),cur=Math.floor(cyc)%5,lay=Math.floor(cyc/5*3)+1;
  S.forEach((s,i)=>{const an=-Math.PI/2+i*Math.PI*2/5,px=400+Math.cos(an)*190,py=370+Math.sin(an)*190;step(px,py,i+1,s[0],s[2],u>1.4&&i===cur);const a2=-Math.PI/2+(i+.5)*Math.PI*2/5;txt('›',400+Math.cos(a2)*196,370+Math.sin(a2)*196,30,DIM,{w:900})});if(u>1.4){txt(S[cur][0],400,352,34,S[cur][2],{w:900,glow:S[cur][2]});txt(S[cur][1],400,394,18,INK,{w:700})}
  stack(820,480,300,Math.min(lay,16));txt('積み上がった層',970,548,18,INK,{w:700});big(Math.min(lay,16)+' 層',970,180,44,GOLD2);pill('1周で1層。これを数十回くり返す',970,612,GOLD,{a:seg(u,9,9.6),size:18})},'road');
cap(.5,6,'作り方の基本は、5つの工程のくり返しだ。膜をつけ、模様を焼き、削り、性質を変え、磨く。');cap(6.3,11.4,'1周するたびに、1層ができあがる。');cap(11.7,16.5,'これを数十回くり返す。工程の数は、全部で数百になる。');for(let i=0;i<9;i++)ev(1.4+i*1.61,'tick');

scene(16,'露光 ＝ 光で回路を焼きつける',TAGF,(u,d,t)=>{bgPlant(t);const on=seg(u,3,3.6),dev=seg(u,8,9);circ(640,110,26,'#c9a0ff',{glow:'#c9a0ff',blur:40,a:.4+.6*on});txt('光源',640,70,17,'#c9a0ff',{w:700});
  rr(440,190,400,26,4,{fill:'#141d2c',stroke:INK,lw:2});for(let i=0;i<5;i++)rr(470+i*76,190,36,26,0,{fill:'#060d1c'});txt('マスク（回路の原版）',880,203,17,INK,{al:'left',w:700});
  x.save();x.strokeStyle=TEAL;x.lineWidth=3;x.beginPath();x.ellipse(640,300,150,26,0,0,7);x.stroke();x.restore();txt('レンズで縮める',830,300,17,TEAL,{al:'left',w:700});
  if(on>0)for(let i=0;i<5;i++){const sx=488+i*76,ex=580+i*30;x.save();x.globalAlpha=on*.55;x.fillStyle='#c9a0ff';x.beginPath();x.moveTo(sx-16,216);x.lineTo(sx+16,216);x.lineTo(ex+6,470);x.lineTo(ex-6,470);x.closePath();x.fill();x.restore()}
  rr(480,500,320,40,4,{fill:'#39445c',stroke:'#8793a8',lw:2});txt('ウェーハ',640,520,15,INK,{w:700});for(let i=0;i<11;i++){const lit=i%2===0&&i>=0;rr(552+i*15,474,15,26,0,{fill:lit&&on>0?'#7a55c9':'#b5651d',a:lit?1-dev:1})}txt('感光する膜（レジスト）',830,486,17,'#e0a060',{al:'left',w:700});
  pill('写真の焼きつけと同じ原理',300,300,GOLD,{a:seg(u,4.4,5),size:18});pill('最先端は、波長13.5ナノメートルの光（EUV）',300,560,'#c9a0ff',{a:seg(u,10.6,11.2),size:17});pill('光の当たった所だけ、溶けて消える',300,486,TEAL,{a:seg(u,8,8.6),size:17})},'deep');
cap(.5,6,'回路の原版に光を通し、レンズで縮めて、ウェーハの上の膜に焼きつける。写真と同じ原理だ。');cap(6.3,10.4,'光の当たった所だけが、薬で溶けて消える。回路の模様が残る。');cap(10.7,15.5,'細い線を描くには、波長の短い光が要る。最先端では、波長13.5ナノメートルの光を使う。');ev(3,'whoosh');ev(8,'drop');ev(10.6,'ok');

scene(14,'削る・打ちこむ',TAGF,(u,d,t)=>{bgPlant(t);for(const s of[0,1]){const ox=110+s*590,a=seg(u,.4+s*6,1+s*6),k=ease(seg(u,1.6+s*6,4.6+s*6));card(ox,150,480,400,s?GREEN:RED,a,0);txt(s?'イオン注入':'エッチング',ox+240,190,26,s?GREEN:RED,{w:900,a});
  rr(ox+60,400,360,90,4,{fill:'#39445c',stroke:'#8793a8',lw:2,a});for(let i=0;i<3;i++){rr(ox+60+i*140,360,80,40,2,{fill:'#b5651d',a});const gx=ox+140+i*140;if(i<2){if(!s){rr(gx,400,60,50*k,0,{fill:'#0a1526',a});for(let q=0;q<3;q++){const p=((t*1.2)+q/3)%1;circ(gx+12+q*18,250+p*150,3,RED,{a:a*(1-p*.3)})}}else{rr(gx,400,60,46,0,{fill:'#0d3a2a',a:a*k});for(let q=0;q<3;q++){const p=((t*1.6)+q/3)%1;circ(gx+12+q*18,230+p*190,4,GREEN,{a,glow:GREEN})}}}}
  txt(s?'原子を打ちこんで、n型やp型にする':'膜のない所だけを、ガスで削る',ox+240,520,18,INK,{w:700,a});txt('膜が守る',ox+100,344,14,'#e0a060',{w:700,a})}},'road');
cap(.5,6.4,'残った膜を盾にして、むき出しの所だけをガスで削る。これがエッチング。');cap(6.7,13.5,'同じように、むき出しの所にだけ原子を打ちこむ。そこがn型やp型に変わり、トランジスタができていく。');ev(1.6,'whoosh');ev(7.6,'whoosh');ev(10.6,'ok');

scene(14,'配線を積む ＝ 磨いては重ねる',TAGF,(u,d,t)=>{bgPlant(t);const n=Math.floor(12*ease(seg(u,1.4,9)));rr(300,520,680,50,4,{fill:'#39445c',stroke:'#8793a8',lw:2});txt('トランジスタの層',640,545,17,INK,{w:700});
  for(let i=0;i<n;i++){const y=500-i*30,w=6+i*1.6;for(let k=0;k<Math.floor(660/(w*3));k++)rr(310+k*w*3+(i%2)*w,y,w*1.6,22,2,{fill:i%2?GOLD:'#d98a4a',a:.92});rr(300,y+23,680,5,0,{fill:'#1b2740'})}
  big(n+' 層',1120,300,44,GOLD2);txt('配線',1120,350,20,INK,{w:700});pill('下は細く、上へ行くほど太い',640,110,GOLD,{a:seg(u,5,5.6),size:19});pill('1層ごとに、表面を平らに磨く（CMP）',640,640,TEAL,{a:seg(u,9.4,10),size:19})},'cool');
cap(.5,6.4,'トランジスタができたら、その上に配線を積む。銅の細い線で、数百億個をつないでいく。');cap(6.7,13.5,'配線は十数層。1層ごとに表面を平らに磨く。でこぼこが残ると、次の層にピントが合わないからだ。');ev(1.4,'whoosh');ev(9.4,'ok');

scene(15,'歩留まり ＝ 完璧をくり返す',TAGF,(u,d,t)=>{bgPlant(t);const k=ease(seg(u,5,10)),steps=Math.round(1+499*k),y=Math.pow(.999,steps);wafer(330,370,190,{dies:13,bad:1-y});txt('緑：良品　赤：不良',330,590,17,INK,{w:700});
  card(640,170,540,130,GOLD,1);txt('1工程の成功率',680,214,19,DIM,{al:'left',w:700});big('99.9%',1040,236,48,GOLD2);card(640,330,540,130,RED,seg(u,4,4.6));txt('工程の数',680,374,19,DIM,{al:'left',w:700,a:seg(u,4,4.6)});txt(steps+' 工程',1150,396,40,INK,{al:'right',w:900,a:seg(u,4,4.6)});
  card(640,490,540,130,y<.7?RED:GREEN,seg(u,4.6,5.2));txt('最後まで良品でいる割合',680,534,19,DIM,{al:'left',w:700,a:seg(u,4.6,5.2)});txt('約 '+Math.round(y*100)+'%',1150,556,44,y<.7?RED:GREEN,{al:'right',w:900,a:seg(u,4.6,5.2)})},'tense');
cap(.5,4.8,'できたチップのうち、良品の割合を「歩留まり」という。');cap(5.1,10.4,'1工程の成功率が99.9パーセントでも、500工程を重ねると、良品はおよそ6割まで減る。');cap(10.7,14.5,'だから、すべての工程で完璧に近い精度が求められる。');ev(5,'drop');ev(10,'no');

scene(15,'後工程 ＝ 切って、包んで、試す',TAGF,(u,d,t)=>{bgPlant(t);const S=[['検査','1個ずつ電気を通す',TEAL],['ダイシング','四角く切り分ける',GOLD],['パッケージ','台に載せ、線をつなぎ、包む',GREEN],['最終テスト','動作を確かめて出荷',BLUE]];
  S.forEach((s,i)=>{const a=out(seg(u,.6+i*2.8,1.4+i*2.8)),px=170+i*310;card(px-130,170,260,330,s[2],a);if(i===0){wafer(px,300,70,{dies:7,a});line(px-20,220,px+10,290,TEAL,3,{a,glow:TEAL})}if(i===1){for(let q=0;q<9;q++){const e=ease(seg(u,3.6,5.6))*8;rr(px-52+(q%3)*36+((q%3)-1)*e,250+Math.floor(q/3)*36+(Math.floor(q/3)-1)*e,30,30,3,{fill:'#2f6f5a',stroke:GREEN,lw:1.5,a})}}if(i===2){rr(px-60,270,120,70,8,{fill:'#141a26',stroke:INK,lw:2.5,a});for(let q=0;q<6;q++){line(px-50+q*20,340,px-50+q*20,358,GOLD,4,{a});line(px-50+q*20,270,px-50+q*20,252,GOLD,4,{a})}chip(px,305,34,{a,glow:false})}if(i===3){rr(px-60,270,120,70,8,{fill:'#141a26',stroke:INK,lw:2.5,a});check(px,305,40,GREEN,a*seg(u,10,10.6))}
    txt(s[0],px,410,24,INK,{w:900,a});txt(s[1],px,446,16,s[2],{w:700,a});if(i<3)arrow(px+136,330,px+174,330,DIM,{a,lw:4})});txt('ここからが「後工程」',640,590,24,INK,{w:900,a:seg(u,11,11.8)})},'road');
cap(.5,7,'ウェーハができたら、1個ずつ電気を通して検査し、四角く切り分ける。');cap(7.3,14.5,'良品を台に載せ、細い線でつないで、樹脂で包む。もう一度試験をして、ようやく出荷だ。');for(let i=0;i<4;i++)ev(.6+i*2.8,'tick');ev(10,'ok');

scene(15,'分業 ＝ 1社では作れない',TAGF,(u,d,t)=>{bgPlant(t);const S=[['設計','ファブレス','回路を考える',GOLD],['製造','ファウンドリ','ウェーハに作りこむ',TEAL],['組立・検査','後工程の専門会社','切って包んで試す',GREEN]];
  S.forEach((s,i)=>{const a=out(seg(u,.6+i*2.2,1.4+i*2.2)),px=90+i*380;card(px,150,340,210,s[3],a);txt(s[0],px+170,196,30,INK,{w:900,a});txt(s[1],px+170,244,20,s[3],{w:900,a});txt(s[2],px+170,300,18,INK,{w:700,a});if(i<2)arrow(px+344,255,px+376,255,DIM,{a,lw:4})});
  const b=seg(u,8,8.6);card(90,430,1100,110,BLUE,b);txt('装置メーカー・材料メーカー',300,486,24,INK,{w:900,a:b});txt('露光装置、ガス、薬液、ウェーハ。それぞれに世界で数社しかない専門家がいる',800,486,17,INK,{w:700,a:b});for(let i=0;i<3;i++)arrow(260+i*380,428,260+i*380,364,BLUE,{a:b,lw:3});
  txt('全部を1社でやる会社もあるが、いまは分業が主流',640,620,22,INK,{w:900,a:seg(u,10.6,11.4)})},'bright');
cap(.5,7.4,'いまの半導体は分業で作られる。設計だけをする会社、製造だけを請け負う会社、組み立てと検査の会社。');cap(7.7,14.5,'それを、装置と材料のメーカーが支えている。世界じゅうの専門家の技術が、1枚のチップに集まっている。');for(let i=0;i<3;i++)ev(.6+i*2.2,'tick');ev(8,'big');

scene(7,'',TAGF,(u,d,t)=>{endcard(u,t,'つけて、焼いて、削って、磨く。','半導体の作り方：数百の工程を、完璧に')},'bright');
cap(.8,6.5,'指先の1枚に、数百の工程と、世界じゅうの技術が詰まっている。');ev(2,'big');
