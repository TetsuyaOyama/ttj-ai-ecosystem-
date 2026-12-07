const TAG4=['MIDNIGHT eSIM KITCHEN ・ 第二夜',GOLD];
const CANT=[1048,361],TW=[760,320];
function mini(cx,gy,sc,o={}){x.save();x.translate(cx,gy);x.scale(sc,sc);car(0,0,Object.assign({lights:1},o));x.restore()}
function pcl(pts,p,label,col,o={}){if(p<=0||p>=1)return;const q=along(pts,ease(p));rr(q[0]-17,q[1]-13,34,26,4,{fill:'#2a2110',stroke:col,lw:2.5,glow:col});line(q[0],q[1]-13,q[0],q[1]+13,col,2,{a:.6});if(o.lock)lockIcon(q[0]+17,q[1]-13,16,TEAL);if(label)pill(label,q[0],q[1]-36,col,{size:16})}
function slots(px,py,a,b,al=1,ttl='eSIMの中'){rr(px,py,270,150,14,{fill:'rgba(6,12,24,.94)',stroke:GOLD,lw:2.5,a:al});chip(px+26,py+26,24,{a:al});txt(ttl,px+48,py+27,17,GOLD2,{al:'left',w:900,a:al});
  [['プロファイルA',a],['プロファイルB',b]].forEach((r,i)=>{const y=py+70+i*44,c=r[1]==='有効'?GREEN:r[1]==='無効'?DIM:r[1]==='空き'?'#3a4760':GOLD;txt(r[0],px+20,y,19,r[1]==='空き'?'#55627a':INK,{al:'left',w:700,a:al});pill(r[1],px+214,y,c,{size:15,a:al,glow:r[1]==='有効'?GREEN:null})})}
function carSide(t,o={}){line(880,470,1240,470,'rgba(92,195,199,.45)',2);tower(760,470,150,'基地局',{a:o.a??1});mini(1040,470,.7,{a:o.a??1});if(o.w)waves(CANT,TW,t,TEAL,.7,2)}
function head(n,name,sub,col,a){rr(40,60,74,74,16,{fill:'rgba(6,12,24,.9)',stroke:col,lw:3,a,glow:col});txt(n,77,98,40,col,{w:900,a});txt(name,134,84,28,INK,{al:'left',w:900,a});txt(sub,134,118,17,col,{al:'left',w:700,a})}

scene(6,'',TAG4,(u,d,t)=>{bgKitchen();steam(640,470,t,12);const fl=u<1.2?(rnd(Math.floor(u*18))>.42?1:.25):1;rr(300,150,680,210,20,{stroke:GOLD,lw:4,glow:GOLD,blur:30,a:fl,fill:'rgba(6,12,24,.55)'});txt('第二夜　出 前',640,196,28,TEAL,{w:700,glow:TEAL,a:fl});txt('eSIMの遠隔書き換え',640,272,62,GOLD2,{w:900,glow:GOLD,blur:30,a:fl});txt('走っているクルマへ、プロファイルを届ける3つの方式',640,410,24,INK,{a:seg(u,1.4,2.2),w:500})},'warm');
cap(1,5.6,'今夜の厨房は出前。できあがった一皿を、クルマまで届ける。');ev(.2,'buzz');ev(.7,'buzz');

scene(12,'なぜ出前か ＝ 抜き差しできないから',TAG4,(u,d,t)=>{bgRoad(t);car(250,540,{lights:1});
  const a=seg(u,.6,1.2);rr(460,220,150,96,12,{fill:'#1c2431',stroke:DIM,lw:2.5,a});chip(535,268,46,{a,glow:false});txt('差し替え',535,340,17,DIM,{w:700,a});const xa=seg(u,2,2.5);line(470,228,600,308,RED,6,{a:xa,glow:RED});line(600,228,470,308,RED,6,{a:xa,glow:RED});
  const s=seg(u,5,5.6),sw=u>8.6;slots(720,190,sw?'無効':'有効',u>7.2?(sw?'有効':'届いた'):'空き',s);if(u>6&&u<7.6)for(let i=0;i<3;i++){const k=((u-6)*.9+i/3)%1;ring(855,250,150*(1-k)+20,TEAL,k*.8,2)}
  pill('電波で入れ替える',855,372,TEAL,{a:seg(u,6,6.5),size:17})},'warm');
cap(.5,5,'はんだ付けされたeSIMは、抜き差しできない。');cap(5.3,11.5,'だから事業者を変えるときは、中身のプロファイルを電波で入れ替える。');ev(2,'no');ev(6,'whoosh');ev(7.2,'ding');ev(8.6,'ok');

scene(16,'方式1 ＝ M2M向け：店から押し届ける',TAG4,(u,d,t)=>{bgPlant(t);head('1','M2M向け','店から押し届ける（SGP.02）',GOLD,seg(u,.2,.8));carSide(t,{w:u>8});
  box(60,190,200,66,'MNO（注文主）',BLUE,{size:18});box(60,300,200,90,'SM-DP',GOLD,{ly:34,sub:'仕込み',size:24});box(400,300,200,90,'SM-SR',TEAL,{ly:34,sub:'配達係',size:24,glow:u>5.4&&u<12});
  line(160,256,160,300,DIM,2);line(260,345,400,345,DIM,2);path([[600,345],TW],1,DIM,2,{dash:[4,8]});keyIcon(574,290,26,GOLD2,seg(u,5.4,6));
  pcl([[160,256],[160,300]],seg(u,1,2.4),'届けて',BLUE);pcl([[260,345],[400,345]],seg(u,3,5.2),'封をした一皿',GOLD,{lock:1});
  pcl([[600,345],TW,CANT],seg(u,6.4,8),'起こす（SMS）',TEAL);pcl([[600,345],TW,CANT],seg(u,8.4,11.4),'プロファイル',GOLD,{lock:1});
  const sw=u>12.4;slots(930,150,sw?'無効':'有効',u>11.4?(sw?'有効':'届いた'):'空き',seg(u,.6,1.2));pill('チップに届ける鍵は、配達係だけが持つ',500,440,GOLD2,{a:win(u,5.6,11,.3),size:16});pill('人の操作：なし',1040,520,GREEN,{a:seg(u,12.8,13.3),size:17})},'cool');
cap(.5,5,'一つ目はM2M向け。店の側から、押し届ける方式だ。');cap(5.3,10.6,'配達係のSM-SRだけが、そのチップに届けるための鍵を持っている。');cap(10.9,15.5,'プロファイルが入り、切り替わる。クルマの側に、人の操作はいらない。');
ev(1,'up');ev(3,'whoosh');ev(5.4,'click');ev(6.4,'blip');ev(8.4,'whoosh');ev(11.4,'ding');ev(12.4,'ok');

scene(15,'方式2 ＝ 消費者向け：持ち主が取りに行く',TAG4,(u,d,t)=>{bgPlant(t);head('2','消費者向け','持ち主が取りに行く（SGP.22）',TEAL,seg(u,.2,.8));
  rr(150,200,190,330,26,{fill:'#0d1524',stroke:INK,lw:3});rr(164,228,162,270,8,{fill:'#111c30'});circ(245,214,4,DIM);
  const qa=1-seg(u,3.4,3.9);for(let i=0;i<7;i++)for(let j=0;j<7;j++)if(rnd(i*7+j+3)>.45||(i<2&&j<2)||(i>4&&j<2)||(i<2&&j>4))rr(189+i*16,262+j*16,14,14,2,{fill:INK,a:qa});txt('QRコードを読む',245,400,15,DIM,{w:700,a:qa});
  const da=seg(u,4,4.5);txt('プロファイルB',245,300,19,INK,{w:900,a:da});rr(190,330,110,12,6,{fill:'#141d2c',a:da});rr(190,330,110*ease(seg(u,6.4,9)),12,6,{fill:TEAL,glow:TEAL,blur:8,a:da});
  const ba=seg(u,9.2,9.7),ok=u>10.6;rr(184,420,122,44,22,{fill:ok?GREEN:'rgba(143,211,166,.15)',stroke:GREEN,lw:2.5,a:ba,glow:ok?GREEN:null});txt(ok?'有効になった':'有効にする',245,443,16,ok?'#07210f':GREEN,{w:900,a:ba});
  const fx=250+60*Math.sin(clamp((u-1.6)/1.4)*Math.PI)*0,fy=u>9.9&&u<10.7?452:u>1.6&&u<3.4?340:600;circ(fx+30,fy+26,16,'#EFDD9A',{a:fy<600?.9:0,glow:GOLD2});txt('持ち主',245,560,18,GOLD2,{w:900});
  box(620,300,240,90,'SM-DP+',GOLD,{ly:34,sub:'仕込みと受け渡し',size:24});line(340,345,620,345,DIM,2,{dash:[4,8]});
  pcl([[340,345],[620,345]],seg(u,4.2,6.2),'取りに来ました',TEAL);pcl([[620,345],[340,345]],seg(u,6.4,9),'プロファイル',GOLD,{lock:1});
  mini(1060,470,.6,{a:.5});line(940,470,1200,470,'rgba(92,195,199,.3)',2);pill('画面のない機器には向かない',1060,520,RED,{a:seg(u,11.4,12),size:16});pill('人の操作：必要',245,600,GOLD,{a:seg(u,10.8,11.3),size:17})},'cool');
cap(.5,4.6,'二つ目は消費者向け。スマホでQRコードを読む、あの方式。');cap(4.9,10,'端末のほうから、SM-DP+へ取りに行く。持ち主の画面操作が前提だ。');cap(10.3,14.5,'だから、画面のないクルマや機器には向かない。');
ev(1.6,'click');ev(3.4,'ok');ev(4.2,'up');ev(6.4,'whoosh');ev(10,'click');ev(10.6,'ok');ev(11.4,'no');

scene(17,'方式3 ＝ IoT向け：管理係が代わりに指示する',TAG4,(u,d,t)=>{bgPlant(t);head('3','IoT向け','管理係が代わりに指示する（SGP.32）',GREEN,seg(u,.2,.8));carSide(t,{w:u>2});
  box(60,300,200,90,'eIM',GREEN,{ly:34,sub:'遠隔の管理係',size:24,glow:u<5||u>13});box(400,180,240,90,'SM-DP+',GOLD,{ly:34,sub:'仕込みと受け渡し',size:24,glow:u>5.6&&u<11});
  path([[260,345],[640,400],TW],1,DIM,2,{dash:[4,8]});path([TW,[640,225]],1,DIM,2,{dash:[4,8]});
  pcl([[260,345],[640,400],TW,CANT],seg(u,1.6,4.6),'指示：これを入れて',GREEN);pcl([CANT,TW,[640,225]],seg(u,5.2,7.4),'取りに来ました',TEAL);pcl([[640,225],TW,CANT],seg(u,7.8,10.6),'プロファイル',GOLD,{lock:1});pcl([CANT,TW,[640,400],[260,345]],seg(u,12.2,14.6),'完了',GREEN);
  const sw=u>11.4;slots(930,150,sw?'無効':'有効',u>10.6?(sw?'有効':'届いた'):'空き',seg(u,.6,1.2));pill('クルマの中の受け取り係（IPA）',1040,520,TEAL,{a:win(u,4.6,11,.3),size:15});
  pill('画面も、専用の配達係もいらない',1040,560,GREEN,{a:seg(u,13,13.6),size:16})},'cool');
cap(.5,4.6,'三つ目はIoT向け。いちばん新しい方式だ。');cap(4.9,10.6,'遠隔の管理係eIMが、持ち主の代わりに指示を出す。クルマはSM-DP+へ取りに行く。');cap(10.9,16.5,'画面も、専用の配達係もいらない。小さな機器でも使える。');
ev(1.6,'up');ev(5.2,'blip');ev(7.8,'whoosh');ev(10.6,'ding');ev(11.4,'ok');ev(12.2,'dn');

scene(12,'見比べる ＝ 3つの届け方',TAG4,(u,d,t)=>{bgPlant(t);const C=[['1','M2M向け','SGP.02',GOLD,['店から押し届ける','SM-DP と SM-SR','人の操作なし','従来の車載・産業機器']],['2','消費者向け','SGP.22',TEAL,['持ち主が取りに行く','SM-DP+','画面で操作する','スマホ・時計']],['3','IoT向け','SGP.32',GREEN,['管理係が指示する','eIM と SM-DP+','人の操作なし','これからの車載・小型機器']]];
  C.forEach((c,i)=>{const px=60+i*400,a=out(seg(u,.3+i*.5,1+i*.5));rr(px,110,360,470,20,{fill:'rgba(8,16,30,.94)',stroke:c[3],lw:3,a,glow:c[3],blur:14});txt(c[0],px+44,162,44,c[3],{w:900,a});txt(c[1],px+84,152,26,INK,{al:'left',w:900,a});txt(c[2],px+84,182,16,c[3],{al:'left',w:700,a});line(px+24,214,px+336,214,c[3],1.5,{a:a*.6});
    ['きっかけ','仕込みと配達','クルマの側','向いているもの'].forEach((h,k)=>{const ra=a*seg(u,2+k*.9,2.5+k*.9);txt(h,px+28,250+k*84,15,DIM,{al:'left',w:700,a:ra});txt(c[4][k],px+28,282+k*84,21,INK,{al:'left',w:900,a:ra})})})},'bright');
cap(.5,5.6,'押し届ける、取りに行く、管理係が指示する。');cap(5.9,11.5,'届け方は違っても、チップの中へ安全に届けるという目的は同じだ。');ev(.3,'tick');ev(.8,'tick');ev(1.3,'tick');ev(6,'big');

scene(14,'',TAG4,(u,d,t)=>{endcard(u,t,'プロファイルは、電波で届く。','eSIMの遠隔書き換え：3つの方式')},'bright');
cap(.8,6.5,'深夜の厨房は、今夜も遠くのクルマへ出前を届けている。');ev(2,'big');
