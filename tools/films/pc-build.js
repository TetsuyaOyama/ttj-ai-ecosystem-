const TAGQ=['BUILDING AND FIRST BOOT',GREEN];
function stepno(n,name,a){rr(40,60,74,74,16,{fill:'rgba(6,12,24,.9)',stroke:GREEN,lw:3,a,glow:GREEN});txt(String(n),77,98,40,GREEN,{w:900,a});txt(name,134,98,name.length>9?22:30,INK,{al:'left',w:900,a})}
function tips(L,u,x0=930,y0=200){L.forEach((l,i)=>{const a=seg(u,l[1],l[1]+.6);card(x0,y0+i*96,310,78,l[2]||GOLD,a,0);txt(l[0],x0+155,y0+40+i*96,18,INK,{w:700,a})})}

scene(6,'',TAGQ,(u,d,t)=>{bgPlant(t);x.save();x.globalAlpha=.45;mobo(t,'all');x.restore();rr(0,0,W,H,0,{fill:'rgba(6,13,28,.55)'});title('組み立てと最初の起動','7つの手順と、動かないときの見方',seg(u,.6,1.6),{y:320,size:76,k:'自作PC',kc:GREEN})},'cool');
cap(1,5.6,'部品はそろった。ここからは、順番どおりに組んでいくだけだ。');ev(.6,'ding');

scene(12,'はじめる前に',TAGQ,(u,d,t)=>{bgPlant(t);const C=[['広い机','部品を並べられる',TEAL],['静電気を逃がす','金属にさわってから',GOLD],['ドライバー1本','ほぼこれだけで組める',GREEN],['説明書','マザーボードのものを手元に',BLUE]];C.forEach((c,i)=>{const a=out(seg(u,.6+i*1.6,1.3+i*1.6)),px=70+i*295;card(px,220,265,240,c[2],a);txt(c[0],px+132,310,c[0].length>6?24:30,INK,{w:900,a});txt(c[1],px+132,380,17,c[2],{w:700,a})});
  txt('あせらない。力を入れすぎない。',640,560,28,INK,{w:900,a:seg(u,8,8.8),glow:GREEN})},'cool');
cap(.5,6.4,'準備は4つ。広い机、静電気を逃がすこと、ドライバー1本、そしてマザーボードの説明書。');cap(6.7,11.5,'コツは、あせらないこと。どの部品も、正しい向きなら力はいらない。');for(let i=0;i<4;i++)ev(.6+i*1.6,'tick');

scene(15,'手順1 ＝ CPUを載せる',TAGQ,(u,d,t)=>{bgPlant(t);stepno(1,'CPUを載せる',seg(u,.2,.8));const dn=ease(seg(u,4,6.4)),lk=seg(u,7.4,8);mobo(t,'sock',{fill:dn>=1?{sock:'#3a2d08'}:null});
  if(dn<1){const cy=20+170*dn;rr(560,cy,130,130,8,{fill:'#3a2d08',stroke:GOLD,lw:3,glow:GOLD});txt('CPU',625,cy+65,26,GOLD2,{w:900})}else txt('CPU',625,255,26,GOLD2,{w:900});
  x.save();x.fillStyle=GOLD2;x.beginPath();x.moveTo(566,dn<1?26+170*dn:196);x.lineTo(586,dn<1?26+170*dn:196);x.lineTo(566,dn<1?46+170*dn:216);x.closePath();x.fill();x.restore();circ(574,330,7,RED,{glow:RED,a:.5+.5*Math.sin(t*6)});
  line(700,190,700+ (1-lk)*40,190+130-(1-lk)*10,INK,6);txt(lk>=1?'レバーを下ろして固定':'レバーを上げる',760,180,16,INK,{al:'left',w:700,a:seg(u,1.4,2)});
  tips([['三角の印を合わせる',2.4],['上からそっと置く。押さない',5],['レバーを下ろす',7.4,GREEN]],u)},'road');
cap(.5,5.4,'最初はCPU。ソケットのレバーを上げ、角の三角の印を合わせる。');cap(5.7,10,'上から、そっと置くだけ。押しこんではいけない。');cap(10.3,14.5,'レバーを下ろせば固定される。いちばん繊細な作業は、これで終わりだ。');ev(1.4,'click');ev(6.4,'ding');ev(7.4,'click');ev(8,'ok');

scene(13,'手順2 ＝ メモリを刺す',TAGQ,(u,d,t)=>{bgPlant(t);stepno(2,'メモリを刺す',seg(u,.2,.8));const d1=ease(seg(u,3,4.6)),d2=ease(seg(u,6,7.6));mobo(t,'mem',{fill:{sock:'#3a2d08'}});txt('CPU',625,255,26,GOLD2,{w:900});
  [[760,d1],[820,d2]].forEach(m=>{if(m[1]>0){const yy=-120+280*m[1];rr(m[0],yy,18,210,3,{fill:TEAL,stroke:'#bff3f5',lw:2,glow:TEAL})}});
  if(d1>=1&&u<5.6)txt('カチッ',740,400,24,GREEN,{w:900});if(d2>=1&&u<8.6)txt('カチッ',860,400,24,GREEN,{w:900});
  tips([['切り欠きの向きを合わせる',1.4],['説明書の指定の2か所へ',2.4],['両端が「カチッ」と鳴るまで',5,GREEN]],u)},'road');
cap(.5,6,'次はメモリ。切り欠きの向きを合わせて、まっすぐ押しこむ。');cap(6.3,12.5,'両端の爪が「カチッ」と閉じれば完了。2枚なら、説明書が指定する席に刺す。');ev(4.6,'click');ev(7.6,'click');ev(8,'ok');

scene(13,'手順3 ＝ SSDを付ける',TAGQ,(u,d,t)=>{bgPlant(t);stepno(3,'SSDを付ける',seg(u,.2,.8));const k=ease(seg(u,2.4,4.4)),dn=ease(seg(u,5.4,6.6));mobo(t,'m2',{fill:{sock:'#3a2d08',mem:1}});txt('CPU',625,255,26,GOLD2,{w:900});
  x.save();x.translate(540,375);x.rotate(-.5*(1-dn)*(k>0?1:0));rr(-200+200*k,-15,190,30,4,{fill:'#0d1a3a',stroke:BLUE,lw:3,glow:BLUE});x.restore();circ(726,375,8,dn>=1?GOLD:'#39445c',{glow:dn>=1?GOLD:null});
  tips([['ななめに差しこむ',1.6],['寝かせて',5,BLUE],['ねじ1本で留める',6.8,GREEN]],u)},'road');
cap(.5,5.4,'SSDは、ななめに差しこんでから寝かせる。');cap(5.7,12.5,'端をねじ1本で留めるだけ。小さなねじなので、なくさないように。');ev(2.4,'whoosh');ev(5.4,'click');ev(6.8,'ok');

scene(15,'手順4 ＝ CPU クーラーを載せる',TAGQ,(u,d,t)=>{bgPlant(t);stepno(4,'CPU クーラーを載せる',seg(u,.2,.8));const dn=ease(seg(u,6.4,8.4));mobo(t,'sock',{fill:{sock:'#3a2d08',mem:1,m2:'#0d1a3a'}});
  if(u>3.4)circ(625,255,14*seg(u,3.4,4),'#d9d3c0',{a:1-dn*.9});if(u<6.2)txt('CPU',625,300,18,GOLD2,{w:900});
  if(dn>0){const cy=-60+250*dn;rr(540,cy,170,170,12,{fill:'#141d2c',stroke:'#5fb0ff',lw:3,glow:'#5fb0ff'});circ(625,cy+85,60,'#5fb0ff',{stroke:1,lw:3});for(let b=0;b<5;b++){const an=(dn>=1?t*6:0)+b*1.257;line(625,cy+85,625+Math.cos(an)*54,cy+85+Math.sin(an)*54,'#5fb0ff',4)}if(dn>=1)[[548,198],[702,352],[702,198],[548,352]].forEach((p,i)=>{const a=seg(u,9+i*.7,9.4+i*.7);circ(p[0],p[1],9,GOLD,{a,glow:GOLD});txt(String(i+1),p[0],p[1]+1,12,'#10151f',{w:900,a})})}
  tips([['底の保護フィルムをはがす',1.4,RED],['グリスを少量',3.4],['ねじは対角の順に、少しずつ',9,GREEN],['ファンの線をつなぐ',12,BLUE]],u,930,170)},'road');
cap(.5,6,'クーラーは、まず底の保護フィルムをはがす。はがし忘れは、よくある失敗だ。');cap(6.3,11.6,'CPUに熱を伝えるグリスを少し。その上にクーラーを載せ、ねじを対角の順に少しずつ締める。');cap(11.9,14.5,'最後に、ファンの線をマザーボードにつなぐ。');ev(1.4,'no');ev(3.4,'tick');ev(8.4,'thud');for(let i=0;i<4;i++)ev(9+i*.7,'click');

scene(14,'手順5 ＝ ケースに固定する',TAGQ,(u,d,t)=>{bgPlant(t);stepno(5,'ケースに固定する',seg(u,.2,.8));const k=ease(seg(u,3.4,6));rr(300,120,560,500,14,{fill:'rgba(8,16,30,.9)',stroke:'rgba(200,214,235,.8)',lw:3});[[380,200],[640,200],[380,430],[640,430],[510,315],[640,315]].forEach((p,i)=>{circ(p[0],p[1],8,GOLD,{stroke:1,lw:2.5,a:seg(u,1.2+i*.2,1.6+i*.2)});if(k>=1)circ(p[0],p[1],5,GOLD,{a:seg(u,6.4+i*.4,6.8+i*.4),glow:GOLD})});
  x.save();x.translate(-330*(1-k)+0,0);x.globalAlpha=.3+.7*k;rr(350,170,330,300,6,{fill:'#0d2622',stroke:GREEN,lw:3});rr(450,220,90,90,6,{fill:'#141d2c',stroke:'#5fb0ff',lw:2.5});x.restore();
  const pa=seg(u,9.6,10.2);rr(330,520,220,80,8,{fill:'rgba(8,16,30,.95)',stroke:RED,lw:3,a:pa,glow:RED});txt('電源ユニット',440,560,18,INK,{w:900,a:pa});
  tips([['台座の位置を合わせる',1.2],['背面の端子をはめる',3.4],['ねじで6〜9か所',6.4,GREEN],['電源ユニットも固定',9.6,RED]],u,930,170)},'road');
cap(.5,6.2,'組み上げたマザーボードを、ケースに入れる。台座の位置と、背面の端子を合わせる。');cap(6.5,13.5,'ねじで数か所を留める。締めすぎない。続けて、電源ユニットもケースに固定する。');ev(3.4,'whoosh');for(let i=0;i<6;i++)ev(6.4+i*.4,'click');ev(9.6,'thud');

scene(15,'手順6 ＝ 配線する',TAGQ,(u,d,t)=>{bgPlant(t);stepno(6,'配線する',seg(u,.2,.8));mobo(t,u<4.4?'p24':u<8?'p8':'',{fill:{sock:'#141d2c',mem:1,m2:'#0d1a3a'}});rr(470,620,180,60,8,{fill:'rgba(8,16,30,.95)',stroke:RED,lw:3});txt('電源ユニット',560,650,16,INK,{w:900});
  const C=[[[640,620],[920,620],[920,275],[884,275]],[[520,620],[400,620],[400,137],[470,137]],[[600,620],[600,600],[480,560],[480,540]]],T0=[1.4,4.6,8];C.forEach((c,i)=>{const p=ease(seg(u,T0[i],T0[i]+1.8));path(c,p,[GOLD,TEAL,BLUE][i],6,{glow:[GOLD,TEAL,BLUE][i]})});
  rr(460,530,110,22,3,{fill:'rgba(8,16,30,.95)',stroke:u>8?BLUE:'#8793a8',lw:2.5,glow:u>8?BLUE:null});txt('スイッチ・ランプ',515,516,13,DIM,{w:700});
  tips([['いちばん太い24ピン',1.4],['CPU用の8ピン（上の端）',4.6,TEAL],['ケースのスイッチの細い線',8,BLUE],['奥まで、爪がかかるまで',11,GREEN]],u,930,170)},'road');
cap(.5,4.4,'配線は3種類。まず、いちばん太い24ピンを、マザーボードの右端に。');cap(4.7,8,'次に、CPU用の8ピンを上の端に。これを忘れると、起動しない。');cap(8.3,14.5,'最後に、ケースのスイッチやランプの細い線。場所は説明書の図のとおりに。どれも、爪がかかるまで奥まで差す。');ev(1.4,'whoosh');ev(3.2,'click');ev(4.6,'whoosh');ev(6.4,'click');ev(8,'whoosh');ev(9.8,'click');

scene(13,'手順7 ＝ GPUを刺す',TAGQ,(u,d,t)=>{bgPlant(t);stepno(7,'GPUを刺す',seg(u,.2,.8));const dn=ease(seg(u,2.4,4.6)),pw=ease(seg(u,7,8.6));mobo(t,'pcie',{fill:{sock:'#141d2c',mem:1,m2:'#0d1a3a'}});
  rr(330,260+150*dn,560,96,10,{fill:'#1a1430',stroke:'#c9a0ff',lw:3,glow:'#c9a0ff'});for(let i=0;i<3;i++){const fx=440+i*160,fy=308+150*dn;circ(fx,fy,34,'#c9a0ff',{stroke:1,lw:2.5})}if(dn>=1&&u<6)txt('カチッ',780,520,24,GREEN,{w:900});
  path([[560,640],[860,640],[860,430]],pw,RED,6,{glow:RED});rr(470,620,180,60,8,{fill:'rgba(8,16,30,.95)',stroke:RED,lw:3});txt('電源ユニット',560,650,16,INK,{w:900});
  tips([['背面のふたを外す',1.2],['爪が閉じるまで押しこむ',4.6,GREEN],['ねじで留める',5.8],['専用の電源ケーブルをつなぐ',7,RED]],u,930,170)},'road');
cap(.5,6,'最後にGPU。ケース背面のふたを外し、長い溝にまっすぐ押しこむ。爪が閉じたら、ねじで留める。');cap(6.3,12.5,'そして専用の電源ケーブルをつなぐ。これで、組み立ては終わりだ。');ev(2.4,'whoosh');ev(4.6,'click');ev(7,'whoosh');ev(8.6,'big');

scene(16,'最初の起動',TAGQ,(u,d,t)=>{bgPlant(t);const on=u>1.6,post=seg(u,3.4,4),ui=seg(u,5.6,6.2);circ(180,200,34,on?GREEN:'#2a3344',{glow:on?GREEN:null,blur:30});txt('電源ボタン',180,260,18,INK,{w:900});
  [['ファンが回る',1.8],['ランプがつく',2.6],['画面が出る',5.6]].forEach((s,i)=>{const a=seg(u,s[1],s[1]+.5);check(110,330+i*60,22,GREEN,a);txt(s[0],140,331+i*60,20,INK,{al:'left',w:900,a})});
  rr(420,110,760,470,14,{fill:'#04070f',stroke:'rgba(200,214,235,.8)',lw:4});rr(740,580,120,40,0,{fill:'#39445c'});
  if(post>0&&ui<1)txt('部品を確認中…',800,340,26,DIM,{w:700,a:post*(1-ui)});
  if(ui>0){txt('UEFI 設定画面',460,160,22,GOLD2,{al:'left',w:900,a:ui});[['CPU','認識'],['メモリ','2枚 認識'],['SSD','認識'],['温度','正常']].forEach((r,i)=>{const a=ui*seg(u,6.4+i*.8,6.9+i*.8);txt(r[0],480,230+i*60,22,INK,{al:'left',w:700,a});txt(r[1],1120,230+i*60,22,GREEN,{al:'right',w:900,a});line(470,256+i*60,1130,256+i*60,'#1b2740',1.5,{a:ui})});
    const a=seg(u,11,11.6);rr(470,490,660,60,10,{fill:'rgba(8,16,30,.95)',stroke:BLUE,lw:3,a});txt('USBメモリから、OSを入れる',800,521,22,INK,{w:900,a})}},'bright');
cap(.5,5.4,'電源ボタンを押す。ファンが回り、ランプがつく。マザーボードが、部品を1つずつ確かめている。');cap(5.7,10.6,'画面が出たら成功だ。設定画面で、CPU、メモリ、SSDが認識されているかを見る。');cap(10.9,15.5,'あとは、USBメモリからOSを入れるだけ。');ev(1.6,'click');ev(1.8,'start');ev(5.6,'big');for(let i=0;i<4;i++)ev(6.4+i*.8,'tick');ev(11,'ok');

scene(17,'動かないとき ＝ 順番に切り分ける',TAGQ,(u,d,t)=>{bgPlant(t);const R=[['電源が入らない',['電源ユニットの背面スイッチ','24ピンと8ピンの差しこみ','ケースのスイッチの線の位置'],RED],['回るが、画面が出ない',['映像ケーブルはGPU側の端子に','メモリを抜いて、刺し直す','CPU用8ピンを確かめる'],GOLD],['それでもだめなら',['最小構成に戻す','CPU・メモリ1枚・電源だけで試す','1つずつ足して、原因を見つける'],GREEN]];
  R.forEach((r,i)=>{const a=out(seg(u,.6+i*4.6,1.4+i*4.6)),px=60+i*395;card(px,140,365,430,r[2],a);txt(r[0],px+182,190,24,r[2],{w:900,a});line(px+24,226,px+341,226,r[2],1.5,{a:a*.6});r[1].forEach((s,k)=>{const b=a*seg(u,1.4+i*4.6+k*.9,1.9+i*4.6+k*.9);circ(px+40,280+k*90,8,r[2],{a:b});txt(s,px+62,281+k*90,17,INK,{al:'left',w:700,a:b})})});
  txt('たいていは、差しこみが浅いだけ',640,630,26,INK,{w:900,a:seg(u,14.4,15.2),glow:GREEN})},'tense');
cap(.5,5.2,'電源が入らないときは、電源ユニットのスイッチと、ケーブルの差しこみを確かめる。');cap(5.5,10,'ファンは回るのに画面が出ないなら、映像ケーブルの差し先と、メモリの刺し直し。');cap(10.3,16.5,'それでもだめなら、最小構成に戻して、1つずつ足していく。原因は、たいてい差しこみの浅さだ。');ev(.6,'no');ev(5.2,'no');ev(9.8,'tick');ev(14.4,'ok');

scene(7,'',TAGQ,(u,d,t)=>{endcard(u,t,'順番どおりに、力を入れずに。','自作PC：7つの手順と、最初の起動')},'bright');
cap(.8,6.5,'自分で組んだPCは、中身がわかる。だから、直せるし、育てられる。');ev(2,'big');
