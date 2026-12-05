const TAGU=['INSIDE AN EUV SCANNER','#c9a0ff'],UV='#c9a0ff';
function beam(pts,a=1,w=10){path(pts,1,UV,w*2,{a:a*.18});path(pts,1,UV,w*.4,{a,glow:UV})}
function mirror(px,py,ang,a=1,l=70){x.save();x.translate(px,py);x.rotate(ang);rr(-l/2,-7,l,14,4,{fill:'#39445c',stroke:'#c9d3e6',lw:2.5,a});line(-l/2,-7,l/2,-7,'#e6ecf7',3,{a});x.restore()}

scene(6,'',TAGU,(u,d,t)=>{bgPlant(t);const a=seg(u,.5,1.5);for(let i=0;i<5;i++){const p=((t*.6)+i/5)%1;circ(300+p*680,480,5,'#c9d3e6',{a:a*(1-Math.abs(p-.5)*1.6)})}circ(640,480,30+Math.sin(t*20)*6,UV,{glow:UV,blur:50,a:a*.8});title('EUV露光装置の中','スズの粒と、鏡と、真空でできた機械',a,{y:220,size:80})},'deep');
cap(1,5.6,'最先端のチップを焼きつける、EUV露光装置。人類が作った、もっとも複雑な機械のひとつだ。');ev(.6,'ding');

scene(13,'なぜ、短い波長の光か',TAGU,(u,d,t)=>{bgPlant(t);for(const s of[0,1]){const ox=80+s*600,c=s?UV:TEAL,a=seg(u,.5+s*4.4,1.1+s*4.4),wl=s?10:70;card(ox,150,520,380,c,a,0);txt(s?'極端紫外線（EUV）':'これまでの紫外線',ox+260,192,24,c,{w:900,a});big(s?'13.5 nm':'193 nm',ox+260,250,40,c,a);curve(px=>330+26*Math.sin((px-ox-60)/wl*6.28+t*3),ox+60,ox+460,c,a,3);
  for(let i=0;i<(s?16:5);i++)rr(ox+70+i*(s?24:80),410,s?10:40,60,2,{fill:c,a:a*.85});txt(s?'細い線が描ける':'太い線しか描けない',ox+260,500,19,INK,{w:700,a})}
  txt('筆が細くなければ、細い線は描けない',640,600,24,INK,{w:900,a:seg(u,9,9.8),glow:UV})},'cool');
cap(.5,6,'光で描ける線の細さは、光の波長で決まる。太い筆では、細い線は描けない。');cap(6.3,12.5,'そこで、波長がわずか13.5ナノメートルの光を使う。これまでの光の、10分の1以下だ。');ev(.5,'tick');ev(4.9,'tick');ev(9,'ok');

scene(16,'光源 ＝ スズの粒を、レーザーで撃つ',TAGU,(u,d,t)=>{bgPlant(t);rr(160,150,620,420,20,{fill:'rgba(8,16,30,.7)',stroke:'rgba(200,214,235,.6)',lw:3});txt('真空の箱',200,186,17,DIM,{al:'left',w:700});const ph=(t*1.6)%1;
  rr(210,220,60,40,6,{fill:'#39445c',stroke:INK,lw:2});txt('スズ',240,204,15,INK,{w:700});for(let i=0;i<6;i++){const p=((t*1.6)+i/6)%1,px=270+p*400;if(px<470)circ(px,240+p*120,5,'#c9d3e6',{glow:'#fff'})}
  const hit=ph>.45&&ph<.6;if(u>3){line(900,300,470,300,RED,hit?5:2,{a:hit?1:.3,glow:RED});rr(880,270,120,60,8,{fill:'rgba(8,16,30,.95)',stroke:RED,lw:3});txt('レーザー',940,300,17,INK,{w:900})}
  if(u>5&&hit){circ(470,300,40,UV,{glow:UV,blur:60});circ(470,300,14,'#fff')}if(u>7){x.save();x.strokeStyle='#c9d3e6';x.lineWidth=5;x.beginPath();x.arc(470,300,150,Math.PI*.6,Math.PI*1.4);x.stroke();x.restore();txt('集める鏡',300,440,16,INK,{w:700});beam([[470,300],[740,470]],hit?1:.4)}
  const L=[['1秒に5万個','髪の毛より細いスズの粒を落とす',1],['2回撃つ','1発目でつぶし、2発目で光らせる',5],['数十万度のプラズマ','そこからEUVの光が出る',8.4]];L.forEach((l,i)=>{const a=seg(u,l[2],l[2]+.6);card(820,360+i*90,400,76,UV,a,0);txt(l[0],840,386+i*90,19,UV,{al:'left',w:900,a});txt(l[1],840,414+i*90,14,INK,{al:'left',w:700,a})})},'tense');
cap(.5,5,'この光は、ふつうの電球では作れない。真空の中に、スズの小さな粒を、1秒に5万個落とす。');cap(5.3,10.6,'その1粒1粒を、レーザーで2回撃つ。1発目で平たくつぶし、2発目で一気に熱する。');cap(10.9,15.5,'スズは数十万度のプラズマになり、そこからEUVの光が出る。これを鏡で集める。');ev(1,'tick');for(let i=0;i<6;i++)ev(5+i*1.6,'blip');ev(8.4,'big');

scene(15,'鏡で運ぶ ＝ レンズが使えない光',TAGU,(u,d,t)=>{bgPlant(t);const M=[[220,470,-.5],[430,200,.4],[640,470,-.4],[850,200,.5],[1060,470,-.5]],P=[[60,300]].concat(M.map(m=>[m[0],m[1]])).concat([[1220,330]]);const n=Math.min(6,Math.floor(clamp((u-1)/1.3,0,6)));
  for(let i=0;i<n&&i<P.length-1;i++){const w=10*Math.pow(.7,i);path([P[i],P[i+1]],1,UV,w*2,{a:.18});path([P[i],P[i+1]],1,UV,Math.max(1.2,w*.45),{glow:UV})}M.forEach((m,i)=>{mirror(m[0],m[1],m[2]);if(i<n)txt(Math.round(Math.pow(.7,i+1)*100)+'%',m[0],m[1]+(m[1]>300?40:-34),17,GOLD2,{w:900})});
  pill('EUVは、空気にもガラスにも吸われてしまう',640,90,UV,{a:seg(u,.4,1),size:19});pill('だから、すべて真空の中。レンズのかわりに鏡',640,620,TEAL,{a:seg(u,6.4,7),size:19});pill('鏡1枚ごとに、光の約3割が失われる',640,668,GOLD,{a:seg(u,9.4,10),size:18})},'deep');
cap(.5,6.2,'EUVは、空気にもガラスにも吸われてしまう。だから、光の通り道はすべて真空。レンズは使えない。');cap(6.5,14.5,'かわりに、原子レベルで磨いた特別な鏡で運ぶ。それでも鏡1枚ごとに、光の約3割が失われる。届くのは、ほんのわずかだ。');for(let i=0;i<5;i++)ev(1+i*1.3,'tick');ev(9.4,'no');

scene(14,'焼きつける ＝ 縮めて、走らせる',TAGU,(u,d,t)=>{bgPlant(t);const sc=Math.sin(u*1.4);rr(380,120,520,36,4,{fill:'#141d2c',stroke:INK,lw:2.5});for(let i=0;i<9;i++)rr(400+i*56,128,28,20,0,{fill:UV,a:.7});txt('マスク（回路の原版）。これも鏡',640,96,17,INK,{w:700});
  const mx=640+sc*180;beam([[mx,156],[640,330]],.9,8);x.save();x.strokeStyle=TEAL;x.lineWidth=3;x.beginPath();x.ellipse(640,330,90,22,0,0,7);x.stroke();x.restore();txt('4分の1に縮める',760,330,17,TEAL,{al:'left',w:700});beam([[640,352],[640-sc*45,520]],.9,5);
  rr(440,520,400,40,6,{fill:'#39445c',stroke:'#8793a8',lw:2.5});txt('ウェーハ',640,580,17,INK,{w:700});rr(640-sc*45-60,512,120,8,2,{fill:UV,glow:UV});
  pill('マスクとウェーハを、逆向きに動かしながら照らす',260,300,GOLD,{a:seg(u,3,3.6),size:16});pill('1時間に100枚以上のウェーハを処理する',1010,470,GREEN,{a:seg(u,8.4,9),size:16})},'road');
cap(.5,6.4,'光は、回路の原版であるマスクに当たり、4分の1に縮められて、ウェーハに届く。');cap(6.7,13.5,'マスクとウェーハを、息を合わせて逆向きに走らせながら、細い帯で照らしていく。これを、1時間に100枚以上こなす。');ev(.6,'whoosh');ev(3,'tick');ev(8.4,'ok');

scene(13,'重ね合わせ ＝ 数ナノメートルのずれも許さない',TAGU,(u,d,t)=>{bgPlant(t);const off=30*(1-ease(seg(u,3,7)));for(let i=0;i<6;i++){rr(300+i*110,260,60,200,4,{fill:'rgba(92,195,199,.5)',stroke:TEAL,lw:2});rr(300+i*110+off,300,60,120,4,{fill:'rgba(201,160,255,.5)',stroke:UV,lw:2})}txt('下の層',220,280,17,TEAL,{w:900});txt('今回の層',220,400,17,UV,{w:900});
  card(390,520,500,96,off>2?RED:GREEN,1);txt('ずれ',430,568,20,DIM,{al:'left',w:700});txt(off>2?(off/3).toFixed(1)+' nm':'1 nm 台',850,568,36,off>2?RED:GREEN,{al:'right',w:900});pill('前の層の目印を読んで、位置を合わせる',640,160,GOLD,{a:seg(u,1,1.6),size:19});
  txt('東京から見て、富士山頂の1円玉を狙うような精度',640,660,18,DIM,{w:700,a:seg(u,8,8.6)})},'cool');
cap(.5,7,'チップは何十層も重ねて作る。新しい層は、下の層とぴったり重ならなければならない。');cap(7.3,12.5,'許されるずれは、1ナノメートル台。装置は、ウェーハ上の目印を読み、1枚ごとに位置を合わせ直している。');ev(3,'whoosh');ev(7,'ok');

scene(13,'大きさと値段',TAGU,(u,d,t)=>{bgPlant(t);rr(260,250,640,240,16,{fill:'rgba(8,16,30,.95)',stroke:UV,lw:3,glow:UV});txt('EUV露光装置',580,370,30,INK,{w:900});person(1010,440,'',DIM);line(260,520,900,520,DIM,2);txt('バス1台ほどの大きさ',580,548,18,INK,{w:700});
  const C=[['重さ','百数十トン',GOLD],['値段','1台 数百億円',RED],['作れる会社','世界で1社だけ',TEAL]];C.forEach((c,i)=>{const a=seg(u,2+i*2.2,2.6+i*2.2);card(100+i*370,90,340,110,c[2],a,0);txt(c[0],130+i*370,126,18,DIM,{al:'left',w:700,a});txt(c[1],130+i*370,166,26,c[2],{al:'left',w:900,a})});
  pill('分けて運び、工場で何か月もかけて組み上げる',640,630,GOLD,{a:seg(u,9,9.6),size:19})},'bright');
cap(.5,7,'装置はバス1台ほどの大きさで、重さは百数十トン。値段は、1台で数百億円にのぼる。');cap(7.3,12.5,'量産できるのは、世界で1社だけ。いくつにも分けて運び、工場で何か月もかけて組み上げる。');ev(2,'tick');ev(4.2,'thud');ev(6.4,'tick');ev(9,'ok');

scene(7,'',TAGU,(u,d,t)=>{endcard(u,t,'スズを撃ち、鏡で運び、ナノで重ねる。','EUV露光装置：細い線のための、巨大な機械')},'bright');
cap(.8,6.5,'指先のチップの細い線は、この途方もない機械の、一瞬の光で描かれている。');ev(2,'big');
