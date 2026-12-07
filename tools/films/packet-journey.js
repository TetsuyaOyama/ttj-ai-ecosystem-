const TAG2=['THE JOURNEY OF ONE PACKET',GOLD];
const R=[[137,354],[330,290],[345,395],[470,395],[640,395],[740,395],[910,395]],SRVP=[1010,470];
function parcel(px,py,s,o={}){const a=o.a??1,col=o.col||GOLD;rr(px-s/2,py-s*.4,s,s*.8,s*.1,{fill:'#2a2110',stroke:col,lw:2.5,a,glow:col});line(px,py-s*.4,px,py+s*.4,col,2,{a:a*.7});line(px-s/2,py-s*.1,px+s/2,py-s*.1,col,2,{a:a*.5});if(o.lock)lockIcon(px+s*.5,py-s*.42,s*.42,TEAL,a);if(o.label)pill(o.label,px,py-s*.4-28,col,{size:o.ls||16,a})}
function ride(pts,p,o={}){if(p<=0||p>=1)return;const q=along(pts,o.lin?p:ease(p));parcel(q[0],q[1],o.s||40,o)}
function tube(x1,x2,on){rr(x1,376,x2-x1,38,19,{fill:'rgba(92,195,199,.1)',stroke:TEAL,lw:2,a:on?1:.4,glow:on?TEAL:null})}
function strip(i){const S=['包む','住所を調べる','無線','トンネル','出口を選ぶ','到着','返事'];S.forEach((n,k)=>{const px=130+k*170,on=k===i,dn=k<i;if(k<6)line(px+14,600,px+156,600,dn?GOLD:'#2a3850',3);circ(px,600,on?10:8,on?GOLD:dn?'#8a7630':'#2a3850',{glow:on?GOLD:null});txt(n,px,630,on?19:16,on?GOLD2:dn?'#a89a66':DIM,{w:on?900:700})})}
function pmap(t,hl={},o={}){bgPlant(t);if(o.step!=null)strip(o.step);const A=k=>hl[k]?1:.42;
  line(40,440,410,440,'rgba(92,195,199,.45)',2);x.save();x.translate(130,440);x.scale(.55,.55);car(0,0,{lights:1,a:A('car')});x.restore();txt('クルマ',130,462,17,DIM,{w:700,a:A('car')});
  tower(330,440,150,'基地局',{a:A('bs')});tube(345,470,hl.tun);tube(640,740,hl.tun);txt('トンネル',690,356,14,TEAL,{w:700,a:hl.tun?1:.5});
  box(470,350,170,90,'S-GW',TEAL,{a:A('sgw'),ly:34,sub:'転送の拠点',glow:!!hl.sgw});box(740,350,170,90,'P-GW',GOLD,{a:A('pgw'),ly:34,sub:'外への出入口',glow:!!hl.pgw});
  line(910,395,1010,290,DIM,2,{a:.5,dash:[4,8]});line(910,395,1010,470,hl.srv?GREEN:DIM,2,{a:hl.srv?1:.5,dash:[4,8]});
  box(1010,250,210,80,'インターネット',BLUE,{a:A('net'),ly:40});box(1010,430,210,80,'管理サーバー',GREEN,{a:A('srv'),ly:30,sub:'閉域の接続',glow:!!hl.srv});
  if(o.dns){line(825,350,825,250,BLUE,2,{dash:[4,8],a:.7});box(740,170,170,80,'DNS',BLUE,{a:A('dns'),ly:30,sub:'名前 → 住所',glow:!!hl.dns})}}

scene(6,'',TAG2,(u,d,t)=>{bgPlant(t);const a=seg(u,.5,1.5);title('データの旅','パケット1個に乗って、クルマからサーバーまで',a,{y:300,size:84});parcel(640+Math.sin(t*1.5)*8,500+Math.cos(t*2)*5,70,{a,lock:1})},'cool');
cap(1,5.6,'クルマが送る、たった1個のデータ。その旅についていこう。');ev(.6,'ding');

scene(13,'荷造り ＝ データをIPパケットにする',TAG2,(u,d,t)=>{bgPlant(t);const sh=ease(seg(u,10.6,12)),sc=1-.7*sh;x.save();x.translate(640+0*sh,360);x.scale(sc,sc);
  const a3=out(seg(u,5.4,6.2));rr(-250,-170,500,340,18,{fill:'#231b0c',stroke:GOLD,lw:4,a:a3,glow:GOLD});txt('IPパケット',-226,-138,22,GOLD2,{al:'left',w:900,a:a3});txt('宛先：管理サーバー',226,-146,17,INK,{al:'right',w:700,a:seg(u,6.6,7.1)});txt('差出人：クルマ',226,-122,17,INK,{al:'right',w:700,a:seg(u,7.3,7.8)});
  const a2=out(seg(u,2.4,3.2));rr(-180,-90,360,200,14,{fill:'#0d2622',stroke:TEAL,lw:3,a:a2,glow:TEAL});lockIcon(160,-90,40,TEAL,a2);txt('中身に鍵をかける（暗号化）',-160,88,17,TEAL,{al:'left',w:700,a:a2});
  const a1=out(seg(u,.4,1.1));rr(-120,-50,240,100,10,{fill:'rgba(8,16,30,.95)',stroke:GREEN,lw:2.5,a:a1});txt('電池 82%',0,-6,34,GREEN,{w:900,a:a1});txt('クルマからの知らせ',0,28,15,DIM,{w:700,a:a1});x.restore();strip(0)},'cool');
cap(.5,5.2,'送るのは「電池82%」という小さな知らせ。まず中身に鍵をかける。');cap(5.5,12.5,'宛先と差出人の住所を書いた外箱に入れる。これがIPパケット。');
ev(.5,'blip');ev(2.5,'click');ev(5.5,'thud');ev(6.6,'tick');ev(7.3,'tick');ev(10.6,'whoosh');

scene(11,'住所を調べる ＝ DNS',TAG2,(u,d,t)=>{pmap(t,{car:1,dns:1,bs:1},{dns:1,step:1});const go=R.slice(0,6).concat([[825,350],[825,250]]),bk=[...go].reverse();
  packet(go,seg(u,1,5),'サーバーの住所は？',BLUE);packet(bk,seg(u,5.5,9),'IPアドレス',GREEN);parcel(137,300,44,{lock:1,label:u>9?'宛先：IPアドレス':'宛先：名前だけ',col:u>9?GREEN:GOLD})},'cool');
cap(.5,5.2,'ただし宛先は、まだ名前しか知らない。まずDNSに住所を尋ねる。');cap(5.5,10.5,'返ってきたIPアドレスを、宛名に書き込む。');ev(1,'up');ev(5.5,'dn');ev(9,'ok');

scene(12,'無線区間とトンネル',TAG2,(u,d,t)=>{pmap(t,{car:1,bs:1,tun:u>4.6,sgw:u>7},{step:u>4.6?3:2});waves(R[0],R[1],t,TEAL,.9,3);
  ride([R[0],R[1]],seg(u,1,4.2),{lock:1});pill('電波の上も暗号で守る',235,250,TEAL,{a:win(u,1.4,4.6,.3),size:16});
  ride([R[1],R[2],R[3]],seg(u,4.6,8.6),{lock:1,s:30});const k=u-4.6;if(k>0&&k<1)ring(R[1][0],R[1][1],16+k*70,TEAL,1-k);
  pill('このクルマ専用のトンネルへ',408,330,TEAL,{a:win(u,5,9.5,.3),size:16})},'road');
cap(.5,4.6,'電波に乗って基地局へ。無線の区間は、それ自体も暗号で守られる。');cap(4.9,11.5,'基地局から先は、このクルマ専用のトンネルで運ばれる。');ev(1,'whoosh');ev(4.6,'click');ev(5,'whoosh');

scene(16,'コアを抜ける ＝ S-GW と P-GW',TAG2,(u,d,t)=>{pmap(t,{sgw:u<5.5,pgw:u>=5.5,tun:1,srv:u>12},{step:u>8.4?4:3});
  line(650,387,730,387,GOLD2,2,{dash:[6,6],off:-u*90});line(650,403,730,403,'rgba(245,241,227,.5)',2,{dash:[6,6],off:-u*40});
  ride([R[3],R[4]],seg(u,.8,3),{lock:1,s:30});ride([[640,403],[740,403]],seg(u,5.2,8.2),{lock:1,s:26,lin:1});
  const v=seg(u,5.6,7);if(v>0&&v<1){const q=650+80*v;circ(q,387,7,GOLD2,{glow:GOLD2});pill('通話（優先）',690,340,GOLD2,{size:15})}
  pill('クルマが動いても、ここでつなぎ替える',555,300,TEAL,{a:win(u,1,5,.3),size:16});
  pill('APN：どこにつなぐか',825,300,GOLD,{a:win(u,9,15.6,.3),size:17});pill('データ量を数える',825,470,GOLD2,{a:win(u,10.4,15.6,.3),size:16});
  ride([R[5],R[6]],seg(u,8.4,10.6),{lock:1,s:30});ride([R[6],SRVP],seg(u,12,14.4),{lock:1,s:30,col:GREEN})},'road');
cap(.5,5,'S-GWは転送の拠点。クルマが動いても、ここがトンネルをつなぎ替える。');cap(5.3,9.6,'トンネルには車線がある。通話のように急ぐものは、優先の車線を走る。');cap(9.9,15.5,'P-GWは外への出入口。APNを見て出口を決め、データ量も数える。');
ev(.8,'whoosh');ev(5.6,'blip');ev(8.4,'whoosh');ev(9,'click');ev(10.4,'tick');ev(12,'up');

scene(11,'到着 ＝ 鍵が開く',TAG2,(u,d,t)=>{pmap(t,{srv:1},{step:5});const op=seg(u,2.6,3.4);
  rr(380,120,440,190,16,{fill:'rgba(8,16,30,.96)',stroke:GREEN,lw:3,glow:GREEN,a:seg(u,.4,1)});txt('管理サーバーの画面',408,152,18,INK,{al:'left',w:700,a:seg(u,.4,1)});
  parcel(470,230,54,{a:seg(u,.8,1.4)*(1-op),lock:1});txt('電池',540,224,20,DIM,{al:'left',w:700,a:op});rr(600,214,190,20,10,{fill:'#141d2c',a:op});rr(600,214,190*.82*ease(seg(u,3.2,4.6)),20,10,{fill:GREEN,glow:GREEN,blur:10,a:op});txt('82%',696,262,26,GREEN,{w:900,a:seg(u,4.4,5)});
  lockIcon(430,230,40,op>0?GREEN:TEAL,seg(u,.8,1.4));if(op>0&&op<1)ring(430,230,20+op*50,GREEN,1-op);
  line(820,300,1010,430,GREEN,2,{dash:[4,8],a:.6})},'bright');
cap(.5,4.8,'出口から閉域の線を通って、管理サーバーへ。ここで初めて鍵が開く。');cap(5.1,10.5,'途中のどの装置も、中身は読んでいない。運んだだけだ。');ev(.8,'whoosh');ev(2.6,'click');ev(3.2,'ok');

scene(12,'帰り道 ＝ 返事が戻る',TAG2,(u,d,t)=>{pmap(t,{srv:u<3,pgw:u>2.4&&u<7,tun:u>5,bs:u>7,car:u>8.6},{step:6});
  ride([SRVP,R[6]],seg(u,.8,3),{label:'返事：OK',col:GREEN,s:30});pill('宛先の住所から、トンネルを引き当てる',825,300,GOLD,{a:win(u,3,7,.3),size:16});
  ride([R[6],R[5],R[4],R[3],R[2],R[1]],seg(u,5,8.4),{col:GREEN,s:28});ride([R[1],R[0]],seg(u,8.4,9.6),{col:GREEN,s:34});if(u>8)waves(R[1],R[0],t,GREEN,.8,2);
  const k=u-9.6;if(k>0&&k<1.6)ring(130,400,30+k*70,GREEN,1-k/1.6);banner('往復 完了',GREEN,win(u,9.8,11.6,.3),170)},'bright');
cap(.5,5.6,'返事は逆向きに。P-GWは、宛先の住所からどのトンネルかを引き当てる。');cap(5.9,11.5,'トンネルを戻り、基地局から電波でクルマへ。往復しても、ほんの一瞬。');ev(.8,'up');ev(5,'whoosh');ev(8.4,'whoosh');ev(9.6,'big');

scene(14,'',TAG2,(u,d,t)=>{endcard(u,t,'1個のパケットに、これだけの旅。','データの旅：包む・運ぶ・届ける')},'bright');
cap(.8,6.5,'クルマは今日も、こんな小さな旅を何千回も送り出している。');ev(2,'big');
