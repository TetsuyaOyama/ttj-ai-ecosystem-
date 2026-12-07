const TAG1=['A DAY ON THE CORE NETWORK',TEAL];
const CN={hss:[60,96,220,70,'加入者データベース',BLUE],mme:[330,96,220,70,'移動管理（MME）',GOLD],gw:[600,96,220,70,'出入口（ゲートウェイ）',TEAL],net:[870,96,250,70,'インターネット・サーバー',BLUE]};
const P={hss:[170,166],mme:[440,166],gw:[710,166],net:[995,166]},TA=[420,340],TB=[900,340];
function core(o={}){const a=o.a??1,hl=o.hl||{};line(280,131,330,131,DIM,2,{a});line(550,131,600,131,DIM,2,{a});line(820,131,870,131,DIM,2,{a});for(const k in CN){const c=CN[k];box(c[0],c[1],c[2],c[3],c[4],hl[k]||c[5],{a,size:17,glow:!!hl[k]})}}
function under(a,b){return[P[a],[P[a][0],215],[P[b][0],215],P[b]]}

scene(7,'',TAG1,(u,d,t)=>{bgSky(t,.02,0);car(250,540,{lights:0,a:.8});tower(900,540,200,'',{on:.6});title('コアネットワークの一日','クルマの裏で働く、見えない交換局',seg(u,.6,1.6),{k:'06:30',kc:TEAL,size:68})},'warm');
cap(1,6.5,'朝6時半。クルマが目を覚ます前から、ネットワークは待っている。');ev(.8,'ping');

scene(15,'始動 ＝ ネットワークに登録する',TAG1,(u,d,t)=>{bgSky(t,.06+.14*u/d,0);const an=ant(250),done=seg(u,11.5,12);
  core({hl:u>3.2&&u<6.4?{hss:GOLD2}:u>6.5&&u<11?{gw:GREEN}:null});tower(420,540,200,'基地局',{});waves(an,TA,t,TEAL,.7*seg(u,.6,1.2),2);
  line(TA[0],TA[1],P.mme[0],P.mme[1],'rgba(217,184,74,.35)',2,{dash:[3,8]});
  const pp=ease(seg(u,9,11));pipe([an,TA,P.gw],pp,TEAL,{flow:u});if(pp>=1)line(820,131,870,131,TEAL,4,{glow:TEAL});
  car(250,540,{lights:seg(u,.4,.9)});
  packet([an,TA,P.mme],seg(u,1,3),'登録したい',GOLD);packet(under('mme','hss'),seg(u,3.2,4.7),'本人？',GOLD);packet(under('hss','mme'),seg(u,4.9,6.3),'確認OK',GREEN);packet(under('mme','gw'),seg(u,6.5,8.4),'通り道を用意',TEAL);
  pill('IPアドレス 付与',250,330,TEAL,{a:seg(u,11,11.5),size:18});banner('登録 完了',GREEN,done*(1-seg(u,14.2,14.7)),270)},'warm');
cap(.6,5,'エンジン始動。通信機が基地局を通じて「登録したい」と申し出る。');cap(5.3,9.8,'移動管理が加入者データベースに照会して、本人確認。');cap(10.1,14.6,'出入口がデータの通り道を用意し、IPアドレスを渡す。これで登録完了。');
ev(.5,'start');ev(1,'up');ev(3.2,'blip');ev(4.9,'dn');ev(6.5,'up');ev(9,'whoosh');ev(11.5,'big');

scene(15,'走行 ＝ 基地局から基地局へ引き継ぐ',TAG1,(u,d,t)=>{bgSky(t,.4,300);const cx=200+800*seg(u,1,12),an=ant(cx),onB=cx>660,act=onB?TB:TA,sw=u-7.325;
  core({hl:sw>0&&sw<2.6?{gw:GREEN}:null});tower(420,540,200,'基地局A',{on:onB?.3:1});tower(900,540,200,'基地局B',{on:onB?1:.3});
  pipe([an,act,P.gw],1,TEAL,{flow:u});line(820,131,870,131,TEAL,4,{glow:TEAL});waves(an,act,t,TEAL,.8,2);
  if(sw>0&&sw<1)ring(act[0],act[1],20+sw*90,GREEN,1-sw);
  const sA=clamp(1.1-Math.abs(cx-420)/400),sB=clamp(1.1-Math.abs(cx-900)/400);rr(cx-64,268,128,76,10,{fill:'rgba(6,12,24,.85)',stroke:'rgba(147,160,181,.5)',lw:1.5});meter(cx-48,314,'A',sA,!onB);meter(cx+14,314,'B',sB,onB);
  car(cx,540,{lights:1});banner('ハンドオーバー',GOLD,win(u,7.3,10.4,.3),250);pill('通り道を基地局Bへ付け替え',710,215,GREEN,{a:win(u,8,11,.3),size:17})},'road');
cap(.5,5,'走り出すと、基地局からの電波は強くなったり弱くなったりする。');cap(5.3,10,'弱くなりきる前に、次の基地局へ引き継ぐ。これがハンドオーバー。');cap(10.3,14.6,'コア側は通り道を新しい基地局へ付け替える。通話もデータも切れない。');
ev(7.3,'ok');ev(7.5,'whoosh');

scene(13,'トラッキングエリアをまたぐ ＝ 居場所を届け出る',TAG1,(u,d,t)=>{bgPlant(t);const cx=200+840*seg(u,1,11),Z=[[80,'エリアA'],[460,'エリアB'],[840,'エリアC']],zi=cx<450?0:cx<830?1:2;
  box(520,60,240,70,'移動管理（MME）',GOLD,{size:17,ly:24});txt('いまの居場所：'+Z[zi][1],640,108,16,GREEN,{w:700});
  Z.forEach((z,i)=>{const on=i===zi;rr(z[0],230,360,260,24,{fill:on?'rgba(92,195,199,.12)':'rgba(8,16,30,.5)',stroke:on?TEAL:'rgba(127,168,245,.4)',lw:on?3:2,dash:on?null:[8,8],glow:on?TEAL:null});txt(z[1],z[0]+24,262,20,on?TEAL:DIM,{al:'left',w:900});for(let k=0;k<3;k++){const tx=z[0]+70+k*110,ty=k%2?300:430;circ(tx,ty,7,on?TEAL:DIM,{glow:on?TEAL:null});ring(tx,ty,14+((t*.6+k*.3)%1)*26,on?TEAL:DIM,(1-((t*.6+k*.3)%1))*(on?.6:.2),2)}});
  line(60,365,1220,365,'rgba(245,241,227,.25)',26);line(60,365,1220,365,'rgba(245,241,227,.5)',2,{dash:[18,14],off:-t*40});
  rr(cx-26,351,52,28,8,{fill:'#12284a',stroke:BLUE,lw:2.5,glow:BLUE});circ(cx+20,365,4,GOLD2,{glow:GOLD2});
  for(const c of[3.976,8.5]){const k=u-c;if(k>0&&k<2.2){ring(cx,365,20+k*40,GOLD,1-k/2.2);packet([[cx,350],[640,130]],k/1.6,'位置の更新（TAU）',GOLD)}}},'cool');
cap(.5,6,'基地局は「トラッキングエリア」という単位でまとめられている。');cap(6.3,12.6,'エリアをまたぐと、クルマは居場所を届け出る。網はエリア単位で居場所を知っている。');
ev(3.98,'up');ev(8.5,'up');

scene(13,'駐車 ＝ 待ち受けに入る',TAG1,(u,d,t)=>{bgSky(t,.72+.26*u/d,0);const an=ant(250),rel=seg(u,3.2,4.4),ps=seg(u,9.3,9.8);
  core({});tower(420,540,200,'基地局',{on:1-.6*rel});
  pipe([an,TA,P.gw],1,TEAL,{a:1-rel,flow:u});pipe([an,TA,P.gw],1,TEAL,{dim:1,a:rel});line(820,131,870,131,TEAL,4,{glow:TEAL});
  car(250,540,{lights:1-seg(u,1.6,2.2),a:1-.35*rel});if(rel>=1)zz(300,380,u);
  pill('無線の接続：解放',420,300,RED,{a:seg(u,4.4,4.9),size:17});pill('登録：そのまま',440,215,GOLD,{a:seg(u,5.6,6.1),size:17});pill('IPアドレス：そのまま',710,215,TEAL,{a:seg(u,6.2,6.7),size:17});
  banner('待ち受け（アイドル状態）',BLUE,win(u,5,9,.3),440,28);
  if(ps>0){const k=((u-9.5)%2)/2;if(u>9.5&&k<.5)ring(an[0],an[1],10+k*120,GOLD2,(1-k*2)*.9,2);pill('決まった間隔でだけ耳を澄ます',230,258,GOLD2,{a:ps*seg(u,9.3,9.8),size:16})}},'deep');
cap(.5,5,'駐車してしばらく通信がないと、無線の接続だけを手放す。');cap(5.3,9.2,'登録とIPアドレスは残したまま。これが待ち受けの状態。');cap(9.5,12.6,'電池を守るため、決まった間隔でだけ呼び出しを確かめる。');
ev(3.4,'drop');ev(9.5,'ping');ev(11.5,'ping');

scene(15,'呼び出し（ページング） ＝ 眠るクルマを探して起こす',TAG1,(u,d,t)=>{bgSky(t,1,0);const an=ant(250),wk=seg(u,7.5,7.9),pp=ease(seg(u,9,10.4));
  core({hl:u>2.6&&u<10.4?{gw:GOLD2}:u>4.2&&u<7.5?{mme:GOLD2}:null});tower(420,540,200,'基地局A',{});tower(900,540,200,'基地局B',{});
  line(TA[0],TA[1],P.mme[0],P.mme[1],'rgba(217,184,74,.3)',2,{dash:[3,8]});line(TB[0],TB[1],P.mme[0],P.mme[1],'rgba(217,184,74,.3)',2,{dash:[3,8]});
  pipe([an,TA,P.gw],1,TEAL,{dim:1,a:1-pp});pipe([an,TA,P.gw],pp,TEAL,{flow:u});line(820,131,870,131,TEAL,4,{glow:TEAL});
  car(250,540,{lights:wk,a:.6+.4*wk});if(wk<=0)zz(300,380,u);
  packet([[995,166],[995,215],[710,215],[710,166]],seg(u,.8,2.6),'クルマ宛のデータ',BLUE);pill('預かり中',710,215,GOLD2,{a:win(u,2.6,10.6,.3),size:16});
  packet(under('gw','mme'),seg(u,2.9,4.2),'',GOLD);packet([P.mme,TA],seg(u,4.3,5.6),'',GOLD);packet([P.mme,TB],seg(u,4.3,5.6),'',GOLD);
  if(u>5.5&&u<7.6)for(const T_ of[TA,TB]){const k=((u-5.5)*.9)%1;ring(T_[0],T_[1],20+k*150,GOLD,(1-k)*.9);pill('ページング',T_[0],T_[1]-40,GOLD,{size:16})}
  packet([an,TA,P.mme],seg(u,7.7,9),'います',GREEN);packet([P.gw,TA,an],seg(u,10.6,12.6),'データ',BLUE);
  banner('配達 完了',GREEN,win(u,12.6,14.6,.3),270)},'deep');
cap(.5,4.6,'夜、サーバーからクルマ宛のデータが届く。出入口がいったん預かる。');cap(4.9,9,'移動管理は、最後に届け出のあったエリアの基地局すべてから呼び出す。ページングだ。');cap(9.3,14.6,'クルマが応えると通り道が復活し、預かっていたデータが届く。');
ev(.8,'blip');ev(2.9,'up');ev(5.5,'ping');ev(6.2,'ping');ev(6.9,'ping');ev(7.5,'wake');ev(9,'whoosh');ev(12.6,'ok');

scene(19,'まとめ ＝ 3つの状態を行き来する',TAG1,(u,d,t)=>{bgPlant(t);const N=[[220,460,'未登録',DIM],[640,300,'接続中',GREEN],[1060,460,'待ち受け',BLUE]],cur=u<2.5?0:u<5?1:u<7.5?2:1;
  const A=[[0,1,'登録',-18],[1,2,'通信が止まる',-18],[2,1,'呼び出し・送信',26],[1,0,'電源オフ',26]];
  A.forEach((a,i)=>{const p=N[a[0]],q=N[a[1]],dy=a[3]>0?34:-34,x1=p[0]+(q[0]>p[0]?110:-110),x2=q[0]+(q[0]>p[0]?-110:110),on=seg(u,.4+i*.5,.9+i*.5);arrow(x1,p[1]+dy,x2,q[1]+dy,GOLD,{a:on*.9});const mx=(x1+x2)/2,my=(p[1]+q[1])/2+dy+a[3]*1.2;pill(a[2],mx,my,GOLD,{a:on,size:16})});
  N.forEach((n,i)=>{const on=i===cur;rr(n[0]-110,n[1]-46,220,92,20,{fill:'rgba(8,16,30,.94)',stroke:n[3],lw:on?4:2.5,glow:on?n[3]:null,blur:28});txt(n[2],n[0],n[1],30,on?INK:DIM,{w:900})});
  txt('一日のあいだ、クルマは3つの状態を行き来する',640,110,30,INK,{w:900,a:seg(u,.3,1.2)});txt('TTJ',640,650,20,GOLD,{w:900,a:seg(u,8,9)})},'bright');
cap(.5,6,'登録、引き継ぎ、待ち受け、呼び出し。クルマは3つの状態を行き来している。');cap(6.3,11.5,'見えないところで、コアネットワークは一日じゅう居場所と通り道を守っている。');
ev(2.5,'up');ev(5,'dn');ev(7.5,'up');ev(8.5,'big');
