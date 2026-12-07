const TAG5R=['5G REGISTRATION AND SESSION',GREEN];
function mini(cx,gy,sc,o={}){x.save();x.translate(cx,gy);x.scale(sc,sc);car(0,0,Object.assign({lights:1},o));x.restore()}
const N5={amf:[430,170,'AMF','登録・移動',GOLD],udm:[760,170,'認証の係・UDM','本人確認・加入者データ',BLUE],smf:[430,330,'SMF','セッション',TEAL],upf:[760,470,'UPF','データを運ぶ',GREEN]};
function st5(t,hl={},o={}){bgPlant(t);line(40,540,400,540,'rgba(92,195,199,.4)',2);mini(130,540,.55);tower(300,540,190,'5Gの基地局',{col:GREEN});waves([137,454],[300,350],t,GREEN,.6,2);
  for(const k in N5){const n=N5[k];if(o.only&&!o.only.includes(k))continue;box(n[0]-110,n[1]-42,220,84,n[2],n[4],{ly:30,sub:n[3],size:k==='udm'?18:24,glow:!!hl[k],a:o.a&&o.a[k]!=null?o.a[k]:1})}
  if(!o.only||o.only.includes('upf')){box(1010,428,200,84,'インターネット',DIM,{size:18,a:o.a&&o.a.upf!=null?o.a.upf:1});line(870,470,1010,470,DIM,2,{dash:[4,8]})}
  line(300,350,320,170,DIM,2,{dash:[4,8]});line(540,170,650,170,DIM,2,{dash:[4,8]});line(430,212,430,288,DIM,2,{dash:[4,8]})}
const PA=[[137,454],[300,350],[320,170]],PU=[[540,170],[650,170]],PS=[[430,212],[430,288]],PF=[[540,330],[760,330],[760,428]];
function pk(pts,p,l,c){if(p<=0||p>=1)return;packet(pts,p,l,c)}

scene(6,'',TAG5R,(u,d,t)=>{bgSky(t,.05,0);mini(250,540,.9);tower(900,540,230,'',{col:GREEN});title('5Gの登録とセッション','つながるまでの2段階',seg(u,.6,1.6),{y:220,size:76})},'cool');
cap(1,5.6,'5Gのクルマが、電源を入れてからつながるまで。その流れは、きれいに2段階に分かれている。');ev(.6,'ping');

scene(13,'登場人物',TAG5R,(u,d,t)=>{const O=['amf','udm','smf','upf'],i=Math.floor(clamp((u-1)/2.6,0,3.99)),a={};O.forEach((k,j)=>a[k]=u<1?1:(j<=i?1:.25));st5(t,u<1||u>11.4?{}:{[O[i]]:1},{a})},'cool');
cap(.5,6,'5Gコアの主な係は4つ。登録と移動を受け持つAMF。本人確認と加入者データの係。');cap(6.3,12.5,'通り道の段取りをするSMF。そして、実際にデータを運ぶUPF。');for(let q=0;q<4;q++)ev(1+q*2.6,'tick');

scene(14,'第1段階 ＝ 登録を申しこむ',TAG5R,(u,d,t)=>{st5(t,{amf:u>3.4},{only:['amf','udm']});pk(PA,seg(u,1,3.6),'登録したい',GOLD);
  const a=seg(u,4.4,5);card(560,300,640,220,GOLD,a);txt('名乗り方が、4Gと違う',880,340,22,GOLD2,{w:900,a});txt('4G：加入者番号を、そのまま送ることがあった',600,392,18,DIM,{al:'left',w:700,a});txt('5G：加入者番号を暗号で隠して送る',600,440,20,INK,{al:'left',w:900,a});txt('途中で盗み見ても、だれの端末かわからない',600,484,17,GREEN,{al:'left',w:700,a:seg(u,7,7.6)});lockIcon(1150,440,34,GREEN,a)},'road');
cap(.5,6,'まず第1段階、登録。クルマは基地局を通じて、AMFに「登録したい」と申しこむ。');cap(6.3,13.5,'5Gでは、加入者番号を暗号で隠して名乗る。電波を盗み見られても、だれの端末かはわからない。');ev(1,'up');ev(4.4,'click');ev(7,'ok');

scene(15,'認証 ＝ ホームの網が確かめる',TAG5R,(u,d,t)=>{st5(t,{amf:1,udm:u>1.4&&u<10},{only:['amf','udm']});pk(PU,seg(u,1,2.6),'この人は？',GOLD);pk([...PU].reverse(),seg(u,3,4.6),'問題',BLUE);pk([...PA].reverse(),seg(u,4.8,6.8),'問題',BLUE);pk(PA,seg(u,7.2,9.2),'答え',GREEN);pk(PU,seg(u,9.4,10.6),'答え',GREEN);
  keyIcon(760,250,28,GOLD2,1);txt('鍵',800,250,18,GOLD2,{w:900});keyIcon(130,400,24,GOLD2,1);banner('認証 OK',GREEN,seg(u,11,11.6),400,30);pill('答え合わせは、契約先（ホーム）の網がする',900,340,BLUE,{a:win(u,5,10.8,.3),size:17})},'deep');
cap(.5,7,'AMFは、認証の係に問い合わせる。係は問題を出し、クルマのSIMが、秘密の鍵で答えを計算して返す。');cap(7.3,14.5,'答え合わせをするのは、契約先の網だ。外国でつないでいても、最後の確認は、かならずホームの網がする。');ev(1,'up');ev(3,'dn');ev(7.2,'up');ev(11,'big');

scene(13,'登録完了 ＝ 仮の名前をもらう',TAG5R,(u,d,t)=>{st5(t,{amf:1},{only:['amf','udm']});pk([...PA].reverse(),seg(u,1,3.4),'登録OK',GREEN);const a=seg(u,3.6,4.2);rr(60,330,150,50,25,{fill:'rgba(6,24,16,.95)',stroke:GREEN,lw:2.5,a,glow:GREEN});txt('仮の名前',135,355,18,GREEN,{w:900,a});
  const C=[['仮の名前','次からは、これで名乗る',GREEN],['使ってよいスライス','用途別の専用網のうち、どれか',TEAL],['動いてよい範囲','居場所を届け出る単位',GOLD]];C.forEach((c,i)=>{const b=seg(u,4.6+i*1.6,5.2+i*1.6);card(560,300+i*86,640,70,c[2],b,0);txt(c[0],590,336+i*86,21,c[2],{al:'left',w:900,a:b});txt(c[1],860,336+i*86,17,INK,{al:'left',w:700,a:b})});
  pill('ここまでは、まだデータは流せない',640,620,RED,{a:seg(u,10,10.6),size:19})},'cool');
cap(.5,6.4,'認証が通ると、登録完了。クルマは、仮の名前と、使ってよいスライスの一覧を受け取る。');cap(6.7,12.5,'ただし、ここまではまだ「名簿に載った」だけ。データを流す道は、まだできていない。');ev(1,'dn');ev(3.6,'ok');ev(10,'no');

scene(16,'第2段階 ＝ セッションを作る',TAG5R,(u,d,t)=>{st5(t,{smf:u>3&&u<9,upf:u>6});pk(PA,seg(u,1,2.6),'データの道がほしい',TEAL);pk(PS,seg(u,2.8,3.8),'',TEAL);pk(PF,seg(u,4.6,6.6),'この道を運んで',TEAL);
  const g=ease(seg(u,8,10.4)),P=[[137,454],[300,350],[650,470]];pipe(P,g,GREEN,{flow:u});if(g>=1){line(870,470,1010,470,GREEN,4,{glow:GREEN})}pill('IPアドレス 付与',130,400-40,GREEN,{a:seg(u,10.4,11),size:16});banner('セッション 確立',GREEN,win(u,11,15.4,.3),620,28);
  pill('SMFが、運ぶ係（UPF）を選んで指示する',900,250,TEAL,{a:win(u,4.6,10,.3),size:17})},'road');
cap(.5,5.6,'第2段階は、セッション。クルマが「データの道がほしい」と頼むと、AMFはSMFに引き継ぐ。');cap(5.9,10.4,'SMFは、運ぶ係のUPFを選び、道の作り方を指示する。');cap(10.7,15.5,'道ができ、IPアドレスが渡される。ここで初めて、データが流れはじめる。');ev(1,'up');ev(4.6,'whoosh');ev(8,'whoosh');ev(11,'big');

scene(14,'4Gとの違い',TAG5R,(u,d,t)=>{bgPlant(t);for(const s of[0,1]){const ox=80+s*600,c=s?GREEN:TEAL,a=seg(u,.5+s*5,1.1+s*5);card(ox,140,520,400,c,a,0);txt(s?'5G':'4G',ox+260,190,34,c,{w:900,a});
  if(!s){rr(ox+60,260,400,90,12,{fill:'rgba(8,16,30,.95)',stroke:c,lw:3,a});txt('登録 ＋ 道を1本',ox+260,305,24,INK,{w:900,a});txt('登録すると、かならず道が1本つく',ox+260,420,18,INK,{w:700,a});txt('ひとまとめ',ox+260,470,20,c,{w:900,a})}
  else{rr(ox+60,260,180,90,12,{fill:'rgba(8,16,30,.95)',stroke:GOLD,lw:3,a});txt('登録',ox+150,305,24,INK,{w:900,a});rr(ox+280,260,180,90,12,{fill:'rgba(8,16,30,.95)',stroke:c,lw:3,a:a*seg(u,7,7.6)});txt('道を作る',ox+370,305,24,INK,{w:900,a:a*seg(u,7,7.6)});txt('登録だけして、道はあとから',ox+260,420,18,INK,{w:700,a});txt('別々の2段階',ox+260,470,20,c,{w:900,a})}}
  pill('道のいらない機器や、道を何本も使う機器に、柔軟に合わせられる',640,610,GOLD,{a:seg(u,10,10.6),size:18})},'cool');
cap(.5,5.4,'4Gでは、登録すると、かならずデータの道が1本ついてきた。登録と道づくりは、ひとまとめだった。');cap(5.7,13.5,'5Gは、それを2段階に分けた。登録だけして、道は必要になってから作る。用途に合わせて、何本でも作れる。');ev(.5,'tick');ev(5.5,'tick');ev(7,'click');ev(10,'ok');

scene(13,'道の行き先とスライスを選ぶ',TAG5R,(u,d,t)=>{bgPlant(t);line(40,520,360,520,'rgba(92,195,199,.45)',2);mini(130,520,.55);tower(300,520,190,'',{col:GREEN});const L=[[230,RED,'運転支援・緊急','急ぐスライス ／ 専用の行き先'],[370,BLUE,'地図・映像','大容量のスライス ／ インターネット'],[510,GREEN,'車両の状態','省電力のスライス ／ 管理サーバー']];
  L.forEach((l,i)=>{const a=seg(u,1+i*2.4,1.8+i*2.4),g=ease(a);line(300,330,400,l[0],l[1],3,{a});rr(400,l[0]-36,780*g,72,36,{fill:'rgba(8,16,30,.7)',stroke:l[1],lw:2.5,a,glow:l[1],blur:12});txt(l[2],430,l[0]-10,21,INK,{al:'left',w:900,a:seg(u,1.6+i*2.4,2.2+i*2.4)});txt(l[3],430,l[0]+17,15,l[1],{al:'left',w:700,a:seg(u,1.6+i*2.4,2.2+i*2.4)});if(a>=1)for(let k=0;k<3;k++){const q=((u*.3*(3-i))+k/3)%1;circ(880+q*260,l[0],5,l[1],{glow:l[1],a:Math.min(q*6,1,(1-q)*6)})}});
  pill('セッションごとに、行き先（DNN）とスライスを指定する',640,110,GOLD,{a:seg(u,8.4,9),size:19})},'road');
cap(.5,7,'セッションを頼むとき、クルマは2つを指定する。どこへつなぐかという行き先と、どのスライスを使うか。');cap(7.3,12.5,'急ぐもの、大きいもの、こまめなもの。用途ごとに別々の道を、同時に持てる。');ev(1,'whoosh');ev(3.4,'whoosh');ev(5.8,'whoosh');ev(8.4,'ok');

scene(13,'3つの状態 ＝ 5Gには「うたた寝」がある',TAG5R,(u,d,t)=>{bgPlant(t);const S=[['接続中','すぐ送れる。電池は使う',GREEN],['うたた寝','無線は休むが、基地局が覚えている',GOLD],['待ち受け','深く休む。起こすには手間がかかる',BLUE]],cur=Math.floor(clamp((u-1)/3.4,0,2.99));
  S.forEach((s,i)=>{const on=i===cur,px=80+i*390;card(px,180,340,300,s[2],1,on);big(s[0],px+170,270,40,on?s[2]:DIM,1);txt(s[1],px+170,360,17,on?INK:DIM,{w:700});rr(px+60,410,220,16,8,{fill:'#141d2c'});rr(px+60,410,220*[1,.35,.08][i],16,8,{fill:s[2],glow:on?s[2]:null});txt('電池の消費',px+170,446,14,DIM,{w:700});if(i<2)arrow(px+346,330,px+386,330,DIM,{lw:4})});
  pill('うたた寝からは、合図ひとつですぐ戻れる',640,580,GOLD,{a:seg(u,8.4,9),size:20})},'cool');
cap(.5,6.6,'つながったあとの状態は3つ。接続中と、待ち受け。そして5Gには、そのあいだに「うたた寝」の状態がある。');cap(6.9,12.5,'無線は休むが、基地局が端末のことを覚えている。だから合図ひとつで、すぐ通信に戻れる。こまめに送る機器に向いている。');ev(1,'tick');ev(4.4,'tick');ev(7.8,'tick');ev(8.4,'ok');

scene(14,'',TAG5R,(u,d,t)=>{endcard(u,t,'名簿に載る。それから、道を作る。','5Gの登録とセッション：2段階に分けて、柔軟に')},'bright');
cap(.8,6.5,'分けたことで、機器ごとに、必要な道を必要なだけ持てるようになった。');ev(2,'big');
