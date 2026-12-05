const TAGO=['FROM POWER BUTTON TO DESKTOP',GOLD];
function side(k,s,sub,right,py,a){const px=right?1080:215;card(px-180,py-50,360,100,GOLD,a,0);txt(s,px,py-14,21,GOLD,{w:900,a});txt(sub,px,py+22,15,INK,{w:700,a})}
function hl(k,col,a=1){const m=MB[k];rr(m[0]-6,m[1]-6,m[2]+12,m[3]+12,8,{stroke:col,lw:4,glow:col,a})}

scene(6,'',TAGO,(u,d,t)=>{bgPlant(t);const a=seg(u,.5,1.5),on=u>2.4;circ(640,470,44,on?GREEN:DIM,{stroke:1,lw:5,glow:on?GREEN:null,a});line(640,440,640,470,on?GREEN:DIM,5,{a});title('電源ボタンからデスクトップまで','数十秒のあいだに、起きていること',a,{y:200,size:64})},'cool');
cap(1,5.6,'電源ボタンを押してから、画面が出るまでの数十秒。そのあいだ、中では何が起きているのだろう。');ev(2.4,'press');

scene(13,'電気が落ちつくのを待つ',TAGO,(u,d,t)=>{bgPlant(t);mobo(t,'p24');hl('p24',GOLD,seg(u,1,1.6));if(u>1)for(let i=0;i<4;i++){const p=((t*.9)+i/4)%1;circ(1010-p*130,275,5,GOLD,{glow:GOLD,a:1-p*.3})}rr(1010,220,150,110,10,{fill:'rgba(8,16,30,.95)',stroke:GOLD,lw:3});txt('電源',1085,275,22,INK,{w:900});
  side('p24','電源が電圧をつくる','12V・5V・3.3V',0,230,seg(u,1.4,2));axes(80,560,270,170,'時間','電圧',seg(u,3,3.6));curve(px=>560-150*(1-Math.exp(-(px-80)/45))*(1+.12*Math.exp(-(px-80)/30)*Math.sin((px-80)/8)),80,80+270*seg(u,3.4,6.4),GOLD,seg(u,3,3.6),3);
  pill('電圧が安定したら「準備よし」の合図を出す',640,650,GREEN,{a:seg(u,7.4,8),size:19})},'road');
cap(.5,6.6,'ボタンを押すと、まず電源が動きだし、部品に必要な電圧をつくる。最初の一瞬は、電圧がふらつく。');cap(6.9,12.5,'電圧が落ちつくと、電源はマザーボードに「準備よし」の合図を送る。それまで、CPUは眠ったまま待たされている。');ev(1,'start');ev(7.4,'ok');

scene(14,'CPUが目を覚まし、最初の指示書を読む',TAGO,(u,d,t)=>{bgPlant(t);mobo(t,'sock');hl('sock',TEAL,seg(u,.6,1.2));const a=seg(u,3,3.6);hl('chip',GOLD,a);if(u>4)for(let i=0;i<5;i++){const p=((t*.8)+i/5)%1,q=along([[795,470],[795,400],[625,400],[625,320]],p);circ(q[0],q[1],5,GOLD,{glow:GOLD})}
  side('sock','CPUが目を覚ます','でも、何をすればいいか知らない',0,250,seg(u,1,1.6));side('x','UEFI（ファームウェア）','基板の小さなチップに入った指示書',1,540,seg(u,3.4,4));
  pill('CPUは、決まった場所から最初の命令を読みはじめる',640,650,GOLD,{a:seg(u,8,8.6),size:19})},'cool');
cap(.5,6.4,'合図を受けて、CPUが目を覚ます。けれど、起きたばかりのCPUは、何をすればいいかを知らない。');cap(6.7,13.5,'そこで、マザーボードの小さなチップに書かれた、最初の指示書を読む。これがUEFI。昔はBIOSと呼ばれていたものだ。');ev(.6,'wake');ev(3,'tick');ev(4,'blip');ev(8,'ok');

scene(15,'自己診断 ＝ 部品をひとつずつ確かめる',TAGO,(u,d,t)=>{bgPlant(t);const O=['mem','pcie','m2','io'],N=['メモリは読み書きできるか','グラフィックスは応えるか','SSDは見えるか','キーボードはつながっているか'],i=Math.min(3,Math.floor(clamp((u-1)/2.6,0,3.99)));mobo(t,O[i]);hl(O[i],TEAL,1);
  N.forEach((n,k)=>{const a=seg(u,1+k*2.6,1.5+k*2.6);txt(n,60,190+k*70,18,INK,{al:'left',w:700,a});check(390,190+k*70,20,GREEN,seg(u,2.6+k*2.6,3+k*2.6))});
  const b=seg(u,11.4,12);card(910,170,330,230,RED,b,0);txt('異常があると',1075,210,20,RED,{w:900,a:b});txt('ブザーの鳴り方や',1075,262,17,INK,{w:700,a:b});txt('基板の小さなランプで',1075,292,17,INK,{w:700,a:b});txt('どこが悪いかを知らせる',1075,322,17,INK,{w:700,a:b});
  pill('組んで最初の起動は、メモリの調整で数分かかることがある',640,650,GOLD,{a:seg(u,12.4,13),size:18})},'road');
cap(.5,7,'UEFIは、部品をひとつずつ確かめていく。メモリは読み書きできるか。グラフィックスは応えるか。SSDは見えるか。');cap(7.3,14.5,'異常があれば、ブザーや基板のランプで知らせる。組んで最初の起動は、メモリの調整に時間がかかり、数分のあいだ画面が真っ暗なこともある。');for(let k=0;k<4;k++)ev(2.6+k*2.6,'ok');ev(11.4,'buzz');

scene(13,'どこから起動するかを探す',TAGO,(u,d,t)=>{bgPlant(t);const D=[['USBメモリ','見つからない',DIM,0],['SSD','起動用の印がある',GREEN,1],['ネットワーク','（調べない）',DIM,0]];txt('起動の順番',640,130,20,DIM,{w:700});D.forEach((r,i)=>{const a=seg(u,.6+i*.4,1+i*.4),on=u>2+i*2.4;rr(240,170+i*120,800,96,12,{fill:'rgba(8,16,30,.95)',stroke:on&&r[3]?GREEN:(on&&i<2?'#8793a8':DIM),lw:3,a,glow:on&&r[3]?GREEN:null});txt((i+1)+'. '+r[0],280,218+i*120,26,INK,{al:'left',w:900,a});if(on&&i<2)txt(r[1],1000,218+i*120,20,r[2]===DIM?RED:GREEN,{al:'right',w:900});if(i===2&&u>7)txt(r[1],1000,218+i*120,18,DIM,{al:'right',w:700})});
  pill('OSを入れるときは、USBメモリを先頭にする',640,570,GOLD,{a:seg(u,8.4,9),size:19});pill('入れ終わったら、SSDを先頭に戻す',640,622,TEAL,{a:seg(u,10.4,11),size:17})},'cool');
cap(.5,7,'診断がすむと、UEFIは決められた順番で、起動できる装置を探す。SSDに起動用の印を見つけたら、そこから始める。');cap(7.3,12.5,'OSを入れるときは、USBメモリを順番の先頭にする。入れ終わったら、SSDを先頭に戻しておく。');ev(2,'no');ev(4.4,'ok');ev(8.4,'tick');

scene(14,'OSを読みこむ ＝ SSDからメモリへ',TAGO,(u,d,t)=>{bgPlant(t);rr(120,240,260,240,14,{fill:'rgba(8,16,30,.95)',stroke:BLUE,lw:3});txt('SSD',250,210,22,BLUE,{w:900});rr(900,240,260,240,14,{fill:'rgba(8,16,30,.95)',stroke:TEAL,lw:3});txt('メモリ',1030,210,22,TEAL,{w:900});
  const S=[['OSの中心部',GOLD],['部品を動かすソフト',GREEN],['裏方の仕事',BLUE],['画面まわり',TEAL]];S.forEach((s,i)=>{const m=ease(seg(u,1+i*2.2,2.6+i*2.2));rr(140+m*780,262+i*52,220,42,6,{fill:'rgba(8,16,30,.95)',stroke:s[1],lw:2.5,glow:m>0&&m<1?s[1]:null});txt(s[0],250+m*780,283+i*52,16,INK,{w:700})});
  const p=seg(u,1,10.4);rr(440,560,400,22,8,{stroke:DIM,lw:2});rr(440,560,400*p,22,8,{fill:GOLD});txt('起動中…',640,530,18,DIM,{w:700});
  pill('SSDが速いほど、この引っ越しが早く終わる',640,130,GOLD,{a:seg(u,10.6,11.2),size:19})},'road');
cap(.5,7,'ここからは、OSの出番だ。SSDにしまってあるOSを、少しずつメモリへ運びこんでいく。');cap(7.3,13.5,'中心部、部品を動かすソフト、裏方の仕事、そして画面まわり。SSDが速いほど、この引っ越しは早く終わる。');for(let i=0;i<4;i++)ev(1+i*2.2,'whoosh');ev(10.4,'ok');

scene(12,'画面が出ないとき ＝ 見るところ',TAGO,(u,d,t)=>{bgPlant(t);const C=[['映像のケーブル','グラフィックスカード側の端子に挿したか',RED],['メモリ','奥まで、カチッと入っているか',GOLD],['電源の線','CPU用の線を挿し忘れていないか',TEAL],['基板のランプ','どの部品で止まっているかを示している',GREEN]];C.forEach((c,i)=>{const a=out(seg(u,.6+i*2,1.3+i*2)),px=100+(i%2)*560,py=150+Math.floor(i/2)*190;card(px,py,520,160,c[2],a);txt(c[0],px+36,py+60,26,c[2],{al:'left',w:900,a});txt(c[1],px+36,py+110,17,INK,{al:'left',w:700,a})});
  txt('あわてず、ひとつずつ',640,600,26,INK,{w:900,a:seg(u,9,9.8),glow:GOLD})},'tense');
cap(.5,6.4,'もし画面が出なかったら。映像のケーブルは、グラフィックスカード側に挿したか。メモリは奥まで入っているか。');cap(6.7,11.5,'CPU用の電源の線を忘れていないか。基板のランプは、どこで止まっているかを教えてくれる。あわてず、ひとつずつだ。');for(let i=0;i<4;i++)ev(.6+i*2,'tick');

scene(8,'',TAGO,(u,d,t)=>{bgPlant(t);const a=seg(u,.4,1.4);rr(340,150,600,360,14,{fill:'rgba(20,40,70,.9)',stroke:INK,lw:4,a,glow:BLUE});rr(590,510,100,50,0,{fill:'#39445c',a});rr(520,560,240,14,6,{fill:'#39445c',a});for(let i=0;i<4;i++)rr(380+i*70,190,48,48,8,{fill:[GOLD,TEAL,GREEN,BLUE][i],a:a*seg(u,1.4+i*.3,1.8+i*.3)});rr(340,470,600,40,0,{fill:'rgba(8,16,30,.8)',a});txt('ようこそ',640,340,44,INK,{w:900,a:seg(u,2.4,3.2),glow:GOLD});txt('合図、指示書、診断、読みこみ。',640,620,26,INK,{w:900,a:seg(u,3.6,4.4)});txt('TTJ',640,680,18,GOLD,{w:900,a:seg(u,4.4,5)})},'bright');
cap(.8,7.4,'そして、デスクトップが現れる。たった数十秒のあいだに、これだけのリレーが行われている。');ev(2.4,'big');
