const TAGH=['HANDOVER',TEAL];
function mini(cx,gy,sc,o={}){x.save();x.translate(cx,gy);x.scale(sc,sc);car(0,0,Object.assign({lights:1},o));x.restore()}
const XA=260,XB=1020;
function stageH(t,cx,o={}){bgRoad(t);tower(XA,540,210,'基地局A',{col:o.a===0?DIM:GOLD,a:o.aa??1});tower(XB,540,210,'基地局B',{col:o.b===0?DIM:GREEN,a:o.ba??1});mini(cx,540,.55)}
function sig(k){return [1-k*.85,.15+k*.85]}

scene(6,'',TAGH,(u,d,t)=>{const cx=300+u*100;stageH(t,cx);waves([cx+7,454],[XA,330],t,GOLD,.6,2);title('ハンドオーバー','走りながら、基地局を乗りかえる',seg(u,.6,1.6),{y:170,size:80})},'road');
cap(1,5.6,'時速100キロで走っても、通信は切れない。クルマは走りながら、基地局を次々に乗りかえている。');ev(.6,'ding');

scene(14,'セルの境目 ＝ 2つの電波が入れかわる',TAGH,(u,d,t)=>{const k=seg(u,1,12),cx=300+k*680;stageH(t,cx);const s=sig(k);waves([cx+7,454],[XA,330],t,GOLD,s[0]*.9,2);waves([cx+7,454],[XB,330],t,GREEN,s[1]*.9,2);
  axes(400,250,480,150,'場所','電波の強さ',1);curve(px=>250-150*(1-(px-400)/480*.85),400,880,GOLD,1,3);curve(px=>250-150*(.15+(px-400)/480*.85),400,880,GREEN,1,3);line(400+480*k,100,400+480*k,250,INK,2,{dash:[5,5]});txt('A',440,122,18,GOLD,{w:900});txt('B',850,122,18,GREEN,{w:900});
  pill('Aは弱くなり、Bは強くなる',640,600,TEAL,{a:seg(u,4,4.6),size:19});pill('どこかで、乗りかえなければならない',640,650,GOLD,{a:seg(u,8,8.6),size:19})},'road');
cap(.5,7,'基地局Aから離れると、電波はだんだん弱くなる。かわりに、行く手の基地局Bの電波が強くなってくる。');cap(7.3,13.5,'このまま走ればAの電波は届かなくなる。その前に、Bへ乗りかえなければならない。');ev(4,'tick');ev(8,'ok');

scene(15,'測る ＝ 端末が、隣の電波を報告する',TAGH,(u,d,t)=>{const cx=620;stageH(t,cx);axes(330,300,620,200,'時間','電波の強さ',1);const k=seg(u,1,9);curve(px=>300-200*(.8-(px-330)/620*.6),330,330+620*k,GOLD,1,3);curve(px=>300-200*(.25+(px-330)/620*.6),330,330+620*k,GREEN,1,3);
  const xc=330+620*.458,xr=330+620*.72;if(k>.46){line(xc,100,xc,300,DIM,2,{dash:[4,6]});txt('逆転',xc,86,15,DIM,{w:700})}if(k>.72){line(xr,100,xr,300,RED,3);txt('ここで報告',xr,86,17,RED,{w:900});rr(xc,306,xr-xc,12,3,{fill:RED,a:.6})}
  if(u>9.4){const p=seg(u,9.4,10.6);packet([[cx+7,454],[XA,330]],p,'測定の報告',GOLD)}
  pill('逆転しても、すぐには動かない',1090,180,GOLD,{a:seg(u,5,5.6),size:15});pill('差が十分に開き、それが一定時間つづいたら報告',640,620,TEAL,{a:seg(u,7.4,8),size:19});pill('行ったり来たりの「ピンポン」を防ぐため',640,670,GOLD,{a:seg(u,11,11.6),size:17})},'cool');
cap(.5,7,'端末は、いまの基地局だけでなく、隣の基地局の電波もずっと測っている。そして条件を満たすと、基地局に報告する。');cap(7.3,14.5,'逆転した瞬間には動かない。差が十分に開き、それが一定時間つづいてからだ。境目で行ったり来たりを繰り返さないためである。');ev(4.1,'tick');ev(6.5,'alarm');ev(9.4,'whoosh');

scene(14,'決める ＝ 基地局どうしの下準備',TAGH,(u,d,t)=>{const cx=640;stageH(t,cx);waves([cx+7,454],[XA,330],t,GOLD,.5,2);const L=[[XA,300],[640,230],[XB,300]];line(XA,300,640,230,DIM,2,{dash:[4,8]});line(640,230,XB,300,DIM,2,{dash:[4,8]});
  if(u>2&&u<5)packet(L,seg(u,2,5),'この端末を頼めるか',GOLD);if(u>6&&u<9)packet([L[2],L[1],L[0]],seg(u,6,9),'受け入れ可。この設定で',GREEN);
  const a=seg(u,5,5.6);rr(XB-130,120,260,70,10,{fill:'rgba(8,16,30,.95)',stroke:GREEN,lw:2.5,a,glow:GREEN});txt('席を用意する',XB,155,19,INK,{w:900,a});
  pill('乗りかえを決めるのは、端末ではなく基地局',640,600,GOLD,{a:seg(u,.6,1.2),size:19});pill('移る先は、先に席と設定を用意して待つ',640,650,GREEN,{a:seg(u,9.6,10.2),size:19})},'road');
cap(.5,6,'報告を受けて、乗りかえを決めるのは基地局Aだ。Aは基地局Bに、この端末を引き受けられるかを尋ねる。');cap(6.3,13.5,'Bは空きを確かめ、端末のための席と設定を用意して、返事をする。乗りかえの前に、受け入れ準備はすんでいる。');ev(2,'whoosh');ev(5,'thud');ev(6,'whoosh');ev(9.6,'ok');

scene(15,'切り替えの瞬間 ＝ 数十ミリ秒の空白',TAGH,(u,d,t)=>{const cx=640,sw=u>5,done=u>7;stageH(t,cx,{a:done?0:1});if(!sw)waves([cx+7,454],[XA,330],t,GOLD,.7,2);if(done)waves([cx+7,454],[XB,330],t,GREEN,.9,2);
  if(u>2&&u<4)packet([[XA,330],[cx+7,454]],seg(u,2,4),'Bへ移れ',GOLD);if(sw&&!done){txt('…',cx,400,50,RED,{w:900});packet([[cx+7,454],[XB,330]],seg(u,5,7),'来ました',GREEN)}
  rr(540,110,200,60,10,{fill:'rgba(8,16,30,.95)',stroke:BLUE,lw:2.5});txt('コア網',640,140,19,INK,{w:900});line(640,170,XA,300,DIM,2,{dash:[4,8]});line(XA,280,XB,280,sw?TEAL:DIM,sw?3:2,{dash:[6,6]});
  if(u>4&&u<11){for(let i=0;i<3;i++){const p=((t*.5)+i/3)%1,q=along([[640,170],[XA,300]],p);circ(q[0],q[1],6,BLUE,{glow:BLUE});if(sw){const q2=along([[XA,280],[XB,280]],p);circ(q2[0],q2[1],6,TEAL,{glow:TEAL})}}}
  if(sw)txt('Aに届いたデータは、Bへ転送する',640,256,16,TEAL,{w:900});pill('この一瞬だけ、端末はどこにもつながっていない',640,610,RED,{a:seg(u,5,5.6)*(done?.4:1),size:19});pill('転送のおかげで、データは失われない',640,660,GREEN,{a:seg(u,9,9.6),size:19})},'tense');
cap(.5,7,'Aが端末に、Bへ移れと命じる。端末はAとの接続を切り、Bの電波に合わせ直す。この数十ミリ秒、端末はどこにもつながっていない。');cap(7.3,14.5,'そのあいだにAへ届いてしまったデータは、AからBへ転送される。だから、通信は途切れたように見えない。');ev(2,'whoosh');ev(5,'drop');ev(7,'ok');ev(9,'tick');

scene(13,'道の付け替え ＝ コアに知らせる',TAGH,(u,d,t)=>{const cx=760,sw=u>6;stageH(t,cx,{a:0});waves([cx+7,454],[XB,330],t,GREEN,.9,2);rr(540,110,200,60,10,{fill:'rgba(8,16,30,.95)',stroke:BLUE,lw:2.5,glow:sw?BLUE:null});txt('コア網',640,140,19,INK,{w:900});line(640,170,XA,300,sw?'rgba(200,214,235,.15)':DIM,2,{dash:[4,8]});line(640,170,XB,300,sw?GREEN:DIM,sw?3:2,{dash:sw?null:[4,8]});
  if(u>2&&u<5)packet([[XB,300],[640,170]],seg(u,2,5),'これからは、こちらへ',GREEN);if(sw)for(let i=0;i<3;i++){const p=((t*.5)+i/3)%1,q=along([[640,170],[XB,300]],p);circ(q[0],q[1],6,BLUE,{glow:BLUE})}
  if(u>8&&u<10.4)packet([[XB,280],[XA,280]],seg(u,8,10.4),'片づけてよし',TEAL);
  pill('コア網が、データの届け先をBに付け替える',640,600,GREEN,{a:seg(u,6,6.6),size:19});pill('最後に、Aが古い席を片づける',640,650,TEAL,{a:seg(u,10.4,11),size:19})},'road');
cap(.5,6,'乗りかえがすむと、Bはコア網に知らせる。これからは、この端末あてのデータを、こちらへ送ってほしいと。');cap(6.3,12.5,'コア網が道を付け替えると、転送はいらなくなる。最後にBがAへ合図を送り、Aは古い席を片づける。');ev(2,'whoosh');ev(6,'ok');ev(8,'whoosh');

scene(13,'2つの型 ＝ 直接か、コア経由か',TAGH,(u,d,t)=>{bgPlant(t);for(const s of[0,1]){const ox=70+s*600,c=s?BLUE:TEAL,a=seg(u,.6+s*4.6,1.2+s*4.6);card(ox,140,540,360,c,a,0);txt(s?'コア経由（S1）':'基地局どうしで直接（X2）',ox+270,180,23,c,{w:900,a});tower(ox+130,400,120,'',{a,col:GOLD});tower(ox+410,400,120,'',{a,col:GREEN});
    if(a>0){if(!s){line(ox+130,300,ox+410,300,c,3,{a});const p=(t*.5)%1;circ(ox+130+280*p,300,6,c,{glow:c,a})}else{rr(ox+200,220,140,44,8,{fill:'rgba(8,16,30,.95)',stroke:c,lw:2.5,a});txt('コア網',ox+270,242,16,INK,{w:900,a});line(ox+130,290,ox+230,264,c,3,{a});line(ox+310,264,ox+410,290,c,3,{a});const p=(t*.5)%1,q=along([[ox+130,290],[ox+230,264],[ox+310,264],[ox+410,290]],p);circ(q[0],q[1],6,c,{glow:c,a})}}
    txt(s?'直接つながっていない相手や、':'速い。ふつうはこちら',ox+270,440,17,INK,{w:700,a});txt(s?'管理する装置が変わるとき':'',ox+270,466,17,INK,{w:700,a})}
  pill('世代の違う網（4Gと5G）のあいだでも、乗りかえはできる',640,580,GOLD,{a:seg(u,9.6,10.2),size:18})},'cool');
cap(.5,5.2,'乗りかえには2つの型がある。基地局どうしが直接話せるなら、そのまま2局で段取りする。速いので、ふつうはこちらだ。');cap(5.5,12.5,'直接つながっていない相手や、管理する装置が変わるときは、コア網が仲立ちをする。4Gと5Gのあいだでも、乗りかえはできる。');ev(.6,'tick');ev(5.2,'tick');ev(9.6,'ok');

scene(12,'失敗の型',TAGH,(u,d,t)=>{bgPlant(t);G4(u,[['遅すぎる','命令が届く前に、Aの電波が切れてしまう',RED],['早すぎる','移った先のBが、まだ弱すぎた',GOLD],['隣を知らない','隣の基地局の登録もれで、移る先がない',BLUE],['ピンポン','境目で、行ったり来たりを繰り返す',TEAL]],'切れたら、つなぎ直す。数秒の空白になる',RED)},'tense');
cap(.5,6.4,'失敗にも型がある。命令が届く前に電波が切れる、遅すぎる乗りかえ。移った先がまだ弱い、早すぎる乗りかえ。');cap(6.7,11.5,'隣の基地局の登録もれ。境目での行ったり来たり。失敗すると、端末は一からつなぎ直し、数秒の空白ができる。');for(let i=0;i<4;i++)ev(.6+i*2,'tick');

scene(14,'',TAGH,(u,d,t)=>{endcard(u,t,'測って、準備して、一瞬で移る。','ハンドオーバー：切れないための、下準備の技術')},'bright');
cap(.8,6.5,'切れない通信は、乗りかえの一瞬より、その前の準備で決まっている。');ev(2,'big');
