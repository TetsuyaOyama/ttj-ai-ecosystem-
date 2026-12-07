const TAGN=['HOW THE NETWORK PICKS A NODE',TEAL];
function nsBox(px,py,w,h,col,label,sub,a=1,hl=0,ls=22){rr(px,py,w,h,12,{fill:'rgba(8,16,30,.95)',stroke:col,lw:3,a,glow:hl?col:null});if(sub){txt(label,px+w/2,py+h*.38,ls,col,{w:900,a});txt(sub,px+w/2,py+h*.72,15,INK,{w:700,a})}else txt(label,px+w/2,py+h/2,ls,col,{w:900,a})}

scene(6,'',TAGN,(u,d,t)=>{bgPlant(t);const a=seg(u,.5,1.5);
  for(let i=0;i<5;i++){const k=out(seg(u,.8+i*.15,1.5+i*.15));rr(430+i*86,440,70,56,10,{stroke:i===2?GOLD:DIM,lw:2.5,a:k,fill:i===2?'rgba(217,184,74,.2)':null,glow:i===2?GOLD:null})}
  title('ノードの選び方','たくさんの装置から、相手をどう決めるか',a,{y:210,size:84,k:'HOW THE NETWORK PICKS A NODE'})},'deep');
cap(1,5.6,'同じ役割の装置が、いくつもある。そのなかから、どれか1つを選ぶ。網は、これをどうやっているのか。');ev(.6,'ding');

scene(11,'なぜ、選ぶ作業が要るのか',TAGN,(u,d,t)=>{bgPlant(t);
  const a0=out(seg(u,.5,1.2));
  nsBox(60,250,200,110,BLUE,'端末と基地局','つながるたびに',a0);
  [['近い拠点',130,GREEN],['遠い拠点',300,DIM]].forEach((s,i)=>{const a=out(seg(u,.8+i*.4,1.5+i*.4));rr(520,s[1],640,150,16,{stroke:s[2],lw:2.5,a,fill:'rgba(8,16,30,.5)'});txt(s[0],545,s[1]+26,18,s[2],{al:'left',w:900,a});for(let k=0;k<2;k++)nsBox(610+k*260,s[1]+50,220,80,s[2]===DIM?DIM:GOLD,'出口の装置',null,a,0,19)});
  line(260,305,520,205,DIM,2,{dash:[4,8],a:a0});line(260,305,520,375,DIM,2,{dash:[4,8],a:a0});
  if(u>1.6&&u<4.4)packet([[260,305],[520,375],[610,390]],seg(u,1.6,4.4),'この装置にしよう',RED,{size:15});
  pill('遠い拠点を経由して、遅くなる',640,490,RED,{a:seg(u,4.6,5.2),size:19});
  pill('構成に合わない相手に届いて、失敗する',640,540,RED,{a:seg(u,6.2,6.8),size:19});
  pill('特定の装置に、負荷が偏る',640,590,RED,{a:seg(u,7.8,8.4),size:19})},'tense');
cap(.5,5.6,'コアには、同じ役割の装置がたくさんある。拠点ごとにもある。つなぐたびに、どれを使うかを決めなければならない。');
cap(5.9,10.5,'選びまちがえると、遅くなる。失敗する。負荷が偏る。だから、選び方に決まりがある。');ev(1.6,'whoosh');ev(4.6,'no');ev(6.2,'no');ev(7.8,'no');

scene(12,'だれが、だれを選ぶのか',TAGN,(u,d,t)=>{bgPlant(t);
  const R=[['基地局','選ぶ側','MME／AMF','4G：GUTI の GUMMEI。なければ重み','5G：5G-S-TMSI か GUAMI。なければ NSSAI と重み'],
   ['MME／AMF','4G：MME、5G：AMF','S-GW／SMF','4G：位置（TAI）の名前で DNS に問い合わせる','5G：AMF が NRF で探す（DNN、S-NSSAI、位置など）'],
   ['MME／AMF','4G：MME、5G：AMF','P-GW／SMF','4G：接続先（APN）の名前で DNS（または固定指定）','5G：同じ。SMF が PGW-C を兼ねる'],
   ['SMF','5G','UPF','4G（CUPS）：DNS または設定で選ぶ','5G：NRF または設定。DNN、S-NSSAI、位置、負荷']];
  R.forEach((r,i)=>{const a=out(seg(u,.6+i*2.2,1.3+i*2.2)),y=120+i*118;
    nsBox(60,y,230,92,BLUE,r[0],r[1],a,0,22);arrow(295,y+46,375,y+46,DIM,{a,lw:3});nsBox(380,y,230,92,GOLD,r[2],'選ばれる側',a,0,22);
    txt(r[3],640,y+30,17,INK,{al:'left',w:700,a});txt(r[4],640,y+64,17,GREEN,{al:'left',w:700,a})});
  pill('4Gは名前を引く。5Gは条件を渡す。基地局の選び方は、ほぼ共通',640,606,TEAL,{a:seg(u,9.6,10.2),size:18})},'road');
cap(.5,5.8,'基地局は、制御の装置を選ぶ。その制御の装置が、データの道の装置を選ぶ。選ぶ根拠は、4Gと5Gで違う。');
cap(6.1,11.5,'道の出口は、接続先の名前から。出口とデータの通り道を結ぶ装置も、選ばれる。');for(let i=0;i<4;i++)ev(.6+i*2.2,'tick');ev(9.6,'ok');

scene(13,'4G：名前を作って、DNSで引く',TAGN,(u,d,t)=>{bgPlant(t);
  const L=[['位置','TAI',BLUE,'S-GW',150],['接続先','APN',GOLD,'P-GW',270]];
  txt('3gppnetwork.org',840,118,16,DIM,{w:700,a:seg(u,.6,1.2)});
  L.forEach((l,i)=>{const a=out(seg(u,.6+i*2.2,1.3+i*2.2)),y=l[4];
    nsBox(60,y,230,90,l[2],l[0],l[1],a,0,24);arrow(295,y+45,375,y+45,DIM,{a,lw:3});
    rr(380,y,260,90,12,{fill:'rgba(8,16,30,.95)',stroke:l[2],lw:2.5,a,dash:[6,6]});txt(l[1]+'の名前（FQDN）',510,y+45,19,INK,{w:700,a});
    arrow(645,y+45,725,y+45,DIM,{a,lw:3});nsBox(730,y,220,90,TEAL,'DNS',null,a);arrow(955,y+45,1035,y+45,DIM,{a,lw:3});nsBox(1040,y,180,90,l[2],l[3],null,a,1)});
  pill('位置から S-GW、接続先から P-GW',640,395,GREEN,{a:seg(u,5.4,6),size:19});
  const a1=out(seg(u,6.4,7.2)),a2=out(seg(u,9.2,10));
  card(80,440,520,150,GOLD,a1,0);txt('MNC は 3桁にそろえる',340,475,20,GOLD,{w:900,a:a1});
  const sw=seg(u,7.6,8.4);txt('01',230,538,52,INK,{w:900,a:a1});txt('→',340,538,36,DIM,{w:900,a:a1*sw});txt('001',450,538,52,GOLD,{w:900,a:a1*sw});
  card(680,440,520,150,TEAL,a2,0);txt('名前の並びは、逆になる',940,475,20,TEAL,{w:900,a:a2});
  const sp=seg(u,10.4,11.4);txt('MCC → MNC',940,515,22,INK,{w:700,a:a2});txt('（IMSI や PLMN の並び）',940,540,15,DIM,{w:700,a:a2});
  txt('mnc → mcc',940,575,22,TEAL,{w:900,a:a2*sp});txt('（名前の並び）',1100,575,15,DIM,{w:700,a:a2*sp})},'cool');
cap(.5,5.8,'4Gでは、位置の名前から S-GW を、接続先の名前から P-GW を、DNS で探す。名前は、決まりで作る。');
cap(6.1,12.5,'作るときの注意が2つ。MNC は3桁にそろえる。そして、名前の中では、mnc が先、mcc があと。IMSI などの並びとは逆だ。');for(let i=0;i<2;i++)ev(.6+i*2.2,'tick');ev(5.4,'ok');ev(7.6,'tick');ev(10.4,'tick');

scene(13,'DNSの答えは「候補の一覧」',TAGN,(u,d,t)=>{bgPlant(t);
  nsBox(50,260,190,100,BLUE,'MME','選ぶ側',1);nsBox(330,260,190,100,TEAL,'DNS',null,1);
  line(240,310,330,310,DIM,2,{dash:[4,8]});
  const T=out(seg(u,3.6,4.4));
  txt('NAPTR の記録',910,128,22,TEAL,{w:900,a:T});
  const cols=[['優先度（order／preference）',730],['用途（services）',900],['ホスト名（replacement）',1090]];
  cols.forEach(c=>txt(c[0],c[1]-10,168,14,DIM,{w:700,a:T}));
  const rows=[['高：先に使う','x-3gpp-sgw:x-s11','同じ拠点',GREEN],['高：先に使う','x-3gpp-sgw:x-s11','同じ拠点',GREEN],['低：あとで','x-3gpp-sgw:x-s11','遠い拠点',DIM]];
  rows.forEach((r,i)=>{const a=T*out(seg(u,4+i*.5,4.6+i*.5)),y=190+i*84,sel=u>8.4&&i===0;rr(600,y,610,70,10,{fill:'rgba(8,16,30,.95)',stroke:sel?GOLD:r[3],lw:sel?4:2.5,a,glow:sel?GOLD:null});txt(r[0],730,y+35,16,INK,{w:700,a});txt(r[1],905,y+35,15,INK,{w:700,a});txt(r[2],1090,y+35,18,r[3],{w:900,a})});
  if(u>1&&u<3.2)packet([[240,310],[330,310]],seg(u,1,3.2),'この名前は？',BLUE,{size:15});
  if(u>3.4&&u<5.2)packet([[520,310],[600,310]],seg(u,3.4,5.2),'候補',TEAL,{size:15});
  pill('services が合う記録だけが、候補になる',640,470,TEAL,{a:seg(u,5.4,6),size:18});
  pill('ホスト名は、A／AAAA で IP アドレスにする',640,520,GOLD,{a:seg(u,6.6,7.2),size:18});
  pill('優先度 → 近さ → 重み の順で選ぶ。S-GW と P-GW は、同じ拠点の組が好まれる',640,578,GREEN,{a:seg(u,8.6,9.2),size:17})},'warm');
cap(.5,6,'DNS は、答えを1つだけ返すのではない。NAPTR という記録で、候補の一覧を返す。必要な用途の記録だけが、候補になる。');
cap(6.3,12.5,'候補のホスト名を、IP アドレスに直す。そして、優先度の高いもの、近いもの、同じ優先度なら重みで選ぶ。');ev(1,'whoosh');ev(3.6,'whoosh');ev(8.6,'ok');

scene(12,'基地局による選択：重みと、指名',TAGN,(u,d,t)=>{bgPlant(t);
  nsBox(60,270,220,110,BLUE,'基地局','全部に接続を持つ',1);
  const N=[['MME 1',140,.9],['MME 2',290,.5],['MME 3',440,.3]];
  N.forEach((n,i)=>{const sel=(u>2.4&&u<6&&i===0)||(u>8&&i===1);line(280,325,700,n[1]+45,DIM,2,{dash:[4,8]});rr(700,n[1],340,90,12,{fill:'rgba(8,16,30,.95)',stroke:sel?GOLD:TEAL,lw:3,glow:sel?GOLD:null});txt(n[0],790,n[1]+30,22,INK,{w:900});rr(850,n[1]+18,170,24,6,{stroke:DIM,lw:1.5});rr(852,n[1]+20,166*n[2],20,4,{fill:TEAL,a:.8});txt('重み',790,n[1]+62,15,DIM,{w:700})});
  txt('バーの長さは、重みのイメージ',870,556,16,DIM,{w:700});
  x.save();
  if(u>1&&u<3.6)packet([[280,325],[700,185]],seg(u,1,3.6),'GUTI なし',GREEN,{size:15});
  if(u>6.6&&u<9)packet([[280,325],[700,335]],seg(u,6.6,9),'GUTI あり',GOLD,{size:15});
  x.restore();
  pill('GUTI がない初回：重みで選ぶ',420,140,GREEN,{a:seg(u,3.8,4.4),size:18});
  pill('GUTI がある：GUMMEI で、元のノードを指名',420,600,GOLD,{a:seg(u,9.2,9.8),size:18});
  pill('5G も、基地局の選び方はほぼ共通',1000,610,TEAL,{a:seg(u,10.2,10.8),size:17})},'road');
cap(.5,6.2,'基地局は、制御の装置の全部に接続を持つ。初回で GUTI がなければ、重みの大きいものが選ばれやすい。');
cap(6.5,11.5,'GUTI があれば、そこに入っている GUMMEI で、元の装置を指名する。');ev(1,'whoosh');ev(6.6,'whoosh');ev(9.2,'ok');

scene(13,'5G：NRFに登録して、条件で探す',TAGN,(u,d,t)=>{bgPlant(t);
  const S=[['SMF 1',130],['SMF 2',290],['SMF 3',450]];
  const Q=[[260,315],[480,315]];
  S.forEach((s,i)=>{const sel=u>10.4&&i===2;line(800,315,1020,s[1]+45,DIM,2,{dash:[4,8]});rr(1020,s[1],200,90,12,{fill:'rgba(8,16,30,.95)',stroke:sel?GOLD:GREEN,lw:3,glow:sel?GOLD:null});txt(s[0],1120,s[1]+45,22,INK,{w:900})});
  line(260,315,480,315,DIM,2,{dash:[4,8]});
  nsBox(60,250,200,130,BLUE,'AMF','探す側',1);
  rr(480,250,320,130,14,{fill:'rgba(8,16,30,.95)',stroke:TEAL,lw:3});txt('NRF',640,290,28,TEAL,{w:900});txt('NF プロファイルを持つ',640,336,17,INK,{w:700});
  S.forEach((s,i)=>{if(u>1+i*1.1&&u<3+i*1.1)packet([[1020,s[1]+45],[800,315]],seg(u,1+i*1.1,3+i*1.1),'登録',GREEN,{size:15})});
  if(u>6&&u<8.4)packet([[260,315],[480,315]],seg(u,6,8.4),'DNN・S-NSSAI・位置で探す',BLUE,{size:15});
  if(u>8.8&&u<10.6)packet([[480,315],[260,315]],seg(u,8.8,10.6),'候補の一覧',TEAL,{size:15});
  pill('NF は起動すると、自分のプロファイルを NRF に登録する',640,110,GREEN,{a:seg(u,.5,1.1),size:18});
  pill('プロファイル：種別、サービス、S-NSSAI、DNN、TAI、負荷、優先度など',640,190,DIM,{a:seg(u,4,4.6),size:16,tc:INK});
  pill('探す側は、条件を渡して、候補をもらう',420,560,GOLD,{a:seg(u,10.6,11.2),size:18})},'cool');
cap(.5,5.6,'5Gでは、各機能が起動すると、自分の情報を NRF に登録する。種別、サービス、扱える範囲、負荷、優先度などだ。');
cap(5.9,12.5,'探す側は、条件を NRF に渡す。すると、条件に合う機能の一覧が返る。そこから1つを選ぶ。');for(let i=0;i<3;i++)ev(1+i*1.1,'tick');ev(6,'whoosh');ev(8.8,'whoosh');ev(10.6,'ok');

scene(12,'DNS と NRF のちがい',TAGN,(u,d,t)=>{bgPlant(t);
  const A=[['登録','管理者が記録を書く（静的）','NF が自分で登録・更新する'],['探し方','規則で作った名前で引く','種別と条件を渡して問い合わせる'],['返るもの','NAPTR／A の記録（アドレス）','NF プロファイルの一覧'],['状態の変化','TTL が切れるまで古い情報が残る','停止・変化を、通知で知らせられる'],['見つからない','NAPTR が 0 件','成功で返り、候補が空']];
  [['DNS（4G）',70,BLUE,1],['NRF（5G）',660,GREEN,2]].forEach((c,ci)=>{const a=out(seg(u,.5+ci*1.2,1.2+ci*1.2));card(c[1],110,550,430,c[2],a,0);txt(c[0],c[1]+275,148,28,c[2],{w:900,a});
    A.forEach((r,i)=>{const b=a*out(seg(u,2.4+i*1.2,3+i*1.2)),y=190+i*68;txt(r[0],c[1]+30,y,15,DIM,{al:'left',w:700,a:b});txt(r[c[3]],c[1]+30,y+28,18,INK,{al:'left',w:700,a:b})})});
  pill('規則で作った名前を引く　／　条件を渡して候補をもらう',640,590,GOLD,{a:seg(u,9.2,9.8),size:19})},'bright');
cap(.5,5.4,'DNS は、管理者が書いた記録を、規則で作った名前で引く。NRF は、機能が自分で登録した情報を、条件で探す。');
cap(5.7,11.5,'DNS は、記録を直しても、TTL の間は古い答えが残る。NRF は、変化を通知で知らせられる。');ev(.8,'tick');ev(2,'tick');ev(9.2,'ok');

scene(12,'取り違えやすい点',TAGN,(u,d,t)=>{bgPlant(t);
  G4(u,[['S-GW は位置、P-GW は APN','入れ替えて覚えると、記録をどこに書くか迷う',BLUE],['P-GW を選ぶのは MME','S-GW は、指定された宛先に送る',GOLD],['NRF は、候補なしでも成功','エラーではないので、ログだけでは見落とす',RED],['DNS は、TTL の間は古い答え','記録を直しても、すぐには変わらない',TEAL]],'見つからないときは、問い合わせと答えを見る',GOLD)},'tense');
cap(.5,6.2,'S-GW は位置、P-GW は APN。P-GW を選ぶのは MME だ。S-GW が選ぶのではない。');
cap(6.5,11.5,'NRF は、候補がなくても成功を返す。DNS は、TTL の間、古い答えを使う。見つからないときは、問い合わせと答えを見る。');for(let i=0;i<4;i++)ev(.6+i*2,'tick');

scene(14,'',TAGN,(u,d,t)=>{endcard(u,t,'名前を引くか、条件で探すか。','ノードの選び方：たくさんの装置から、1つを決める')},'bright');
cap(.8,6.5,'どの装置を使うか。その選び方で、通信の速さも、つながりやすさも変わる。');ev(2,'big');
