const TAGR=['REDUNDANCY AND CAPACITY',BLUE];
// 装置の箱。dn=1 のとき、止まった表示（灰色＋赤い×）
function crBox(px,py,w,h,col,label,sub,a=1,dn=0,hl=0,ls=22){const c=dn?DIM:col;rr(px,py,w,h,12,{fill:'rgba(8,16,30,.95)',stroke:c,lw:3,a,glow:hl&&!dn?col:null});if(sub){txt(label,px+w/2,py+h*.38,ls,dn?DIM:col,{w:900,a});txt(sub,px+w/2,py+h*.72,15,INK,{w:700,a:a*(dn?.5:1)})}else txt(label,px+w/2,py+h/2,ls,dn?DIM:col,{w:900,a});if(dn){line(px+w-60,py+h/2-24,px+w-20,py+h/2+24,RED,5,{a});line(px+w-20,py+h/2-24,px+w-60,py+h/2+24,RED,5,{a})}}

scene(6,'',TAGR,(u,d,t)=>{bgPlant(t);const a=seg(u,.5,1.5);
  for(let i=0;i<3;i++){const k=out(seg(u,.8+i*.2,1.5+i*.2));rr(450+i*130,440,100,70,12,{stroke:i===1?DIM:BLUE,lw:3,a:k,fill:i===1?null:'rgba(127,168,245,.16)'});if(i===1){line(612,455,648,495,RED,5,{a:k});line(648,455,612,495,RED,5,{a:k})}}
  title('冗長化と容量','1台が倒れても、止めない',a,{y:210,size:84,k:'REDUNDANCY AND CAPACITY'})},'deep');
cap(1,5.6,'コアが止まれば、全員の通信が止まる。だから、1台が倒れても続くように、組で持つ。');ev(.6,'ding');

scene(11,'どの層も、1台が止まっても続ける',TAGR,(u,d,t)=>{bgPlant(t);
  const R=[['MME／AMF','制御の装置','プール／セット：複数台で、同じ領域を受け持つ'],['S-GW・P-GW・SMF・UPF','データの道の装置','複数台を、DNS／NRF の重みで使い分ける'],['HSS／UDM／UDR','加入者の台帳','データベースの複製と、複数のインスタンス'],['DNS／NRF','相手を探す係','複数台を置く。NRF は同じ情報を共有する'],['拠点','建物ごと','離れた拠点に、同じ機能を置く（地理冗長）']];
  R.forEach((r,i)=>{const a=out(seg(u,.5+i*1.5,1.2+i*1.5)),y=110+i*88;crBox(60,y,360,74,BLUE,r[0],r[1],a,0,0,20);arrow(425,y+37,495,y+37,DIM,{a,lw:3});txt(r[2],520,y+37,19,INK,{al:'left',w:700,a})});
  pill('単一障害点をなくす。止まれば、全加入者に影響するから',640,590,GOLD,{a:seg(u,8.4,9),size:19})},'cool');
cap(.5,7,'制御の装置、データの道、台帳、探す係、そして拠点。層ごとに手段は違うが、目的は同じだ。');
cap(7.3,10.5,'どれか1台が止まっても、全体が続くように作る。');for(let i=0;i<5;i++)ev(.5+i*1.5,'tick');ev(8.4,'ok');

scene(15,'4Gの制御の装置：プールと、1台の故障',TAGR,(u,d,t)=>{bgPlant(t);
  const M=[['MME 1',200,.9],['MME 2',320,.55],['MME 3',440,.35]];
  rr(600,120,620,440,16,{stroke:TEAL,lw:2.5,fill:'rgba(8,16,30,.4)'});txt('MME プール（MMEGI を共有。MMEC はそれぞれ別）',910,148,18,TEAL,{w:900});
  crBox(60,290,200,110,BLUE,'基地局','全部に接続（S1-flex）');
  M.forEach((m,i)=>{const dn=i===0&&u>7.4;line(260,345,700,m[1]+45,dn?'rgba(147,160,181,.3)':DIM,2,{dash:[4,8]})});
  M.forEach((m,i)=>{const dn=i===0&&u>7.4;crBox(700,m[1],360,90,TEAL,'',null,1,dn,u>1&&u<7&&i===0,22);txt(m[0],730,m[1]+45,22,dn?DIM:INK,{al:'left',w:900});if(!dn){rr(860,m[1]+30,170,24,6,{stroke:DIM,lw:1.5});rr(862,m[1]+32,166*m[2],20,4,{fill:TEAL,a:.8})}else txt('',0,0,1,INK)});
  M.forEach((m,i)=>{if(!(i===0&&u>7.4))txt('重み',852,m[1]+42,15,DIM,{w:700,al:'right'})});
  if(u>1.2&&u<3.4)packet([[260,345],[700,245]],seg(u,1.2,3.4),'GUTI なし',GREEN,{size:15});
  if(u>4.2&&u<6.4)packet([[260,345],[700,245]],seg(u,4.2,6.4),'GUTI あり',GOLD,{size:15});
  if(u>8.6&&u<10.6)packet([[260,345],[700,365]],seg(u,8.6,10.6),'GUTI あり',GOLD,{size:15});
  if(u>10.8&&u<12.8)packet([[700,365],[260,345]],seg(u,10.8,12.8),'再接続を促す',RED,{size:15});
  pill('初回は、重みで選ぶ',330,150,GREEN,{a:win(u,1,4,.4),size:18});
  pill('GUTI に入った GUMMEI で、同じ装置に戻る',330,570,GOLD,{a:win(u,4.4,7,.4),size:18});
  pill('1台が落ちた',330,150,RED,{a:win(u,7.4,13,.4),size:19});
  pill('別の装置は、元の情報を持たない。UE は、自動でつなぎ直す',640,610,RED,{a:seg(u,12.6,13.2),size:18});
  pill('プールは負荷分散。状態の同期ではない',330,570,TEAL,{a:seg(u,13.4,14,.4),size:18})},'tense');
cap(.5,7,'4Gの制御の装置はプールになっている。基地局は全部に接続を持ち、初回は重みで選ぶ。以降は、GUTI に入った印で、同じ装置に戻る。');
cap(7.3,14.5,'その1台が落ちると、次の要求は別の装置へ行く。別の装置は元の情報を持たないので、端末に再接続を促す。端末は自動でつなぎ直す。');ev(1.2,'whoosh');ev(4.2,'whoosh');ev(7.4,'alarm');ev(8.6,'whoosh');ev(10.8,'no');

scene(13,'5Gの制御の装置：状態を持ち出せる設計',TAGR,(u,d,t)=>{bgPlant(t);
  const A=[['AMF 1',330],['AMF 2',600],['AMF 3',870]];
  rr(300,100,810,150,16,{stroke:TEAL,lw:2.5,fill:'rgba(8,16,30,.4)'});txt('AMF セット（同じ AMF Region ID と Set ID）',705,122,17,TEAL,{w:900});
  crBox(60,160,160,90,BLUE,'gNB',null,1);
  rr(330,420,750,90,14,{fill:'rgba(8,16,30,.95)',stroke:GOLD,lw:3});txt('共有の入れ物（UDSF など）',705,452,22,GOLD,{w:900});txt('UE のコンテキストを置いておく',705,486,16,INK,{w:700});
  A.forEach((a,i)=>{const dn=i===0&&u>5.4;line(a[1]+100,230,a[1]+100,420,dn?'rgba(147,160,181,.3)':GOLD,2.5,{dash:[3,7],a:seg(u,1.4+i*.5,2.4+i*.5)});crBox(a[1],140,200,90,TEAL,a[0],null,1,dn,i===1&&u>9,22)});
  if(u>3&&u<5)path([[430,230],[430,420]],1,GOLD,3,{a:0});
  if(u>5.8&&u<7.8)packet([[430,140],[430,110],[140,110],[140,160]],seg(u,5.8,7.8),'AMF STATUS INDICATION',RED,{size:15});
  if(u>8.2&&u<10)packet([[140,250],[140,290],[700,290],[700,230]],seg(u,8.2,10),'別の AMF を選ぶ',GREEN,{size:15});
  if(u>10.2&&u<12)packet([[700,420],[700,230]],seg(u,10.2,12),'コンテキストを読む',GOLD,{size:15});
  pill('AMF 1 が使えなくなった',640,570,RED,{a:win(u,5.4,8.2,.4),size:18});
  pill('セット内の別の AMF が、UE の続きを受け持つ',640,570,GREEN,{a:seg(u,10.4,11,.4),size:18});
  pill('配備は、事業者の判断',1080,570,DIM,{a:seg(u,11.6,12.2),size:16,tc:INK})},'cool');
cap(.5,5.4,'5Gの AMF セットは、4G のプールに当たる。違いは、別の AMF が続きを受け持つことを前提にしている点だ。');
cap(5.7,12.5,'UE の情報を共有の入れ物に置けば、AMF は状態を持たずにすむ。AMF が使えなくなれば、gNB が別の AMF を選び、続きを引き継ぐ。');ev(1.4,'tick');ev(5.4,'alarm');ev(8.2,'whoosh');ev(10.4,'ok');

scene(12,'拠点ごと止まっても続く：平常時の余裕',TAGR,(u,d,t)=>{bgPlant(t);
  const base=470,H=250;
  function bar(px,lv,col,a,dn,lab){rr(px,base-H,90,H,8,{stroke:dn?DIM:col,lw:2.5,a});const v=Math.min(lv,1);if(!dn)rr(px+3,base-H*v+3,84,H*v-6,5,{fill:lv>1?RED:col,a:a*.55});if(!dn&&lv>1){rr(px,base-H-52,90,44,8,{fill:RED,a:a*.7});txt('あふれる',px+45,base-H-30,17,INK,{w:900,a})}txt(lab,px+45,base+26,18,dn?DIM:INK,{w:700,a});if(dn){line(px+15,base-H/2-30,px+75,base-H/2+30,RED,6,{a});line(px+75,base-H/2-30,px+15,base-H/2+30,RED,6,{a})}}
  const p1=out(seg(u,.5,1.2)),p2=out(seg(u,5.6,6.3));
  txt('平常時は、おおむね半分以下',340,140,22,GREEN,{w:900,a:p1});txt('平常時から、使いすぎていると',930,140,22,RED,{w:900,a:p2});
  [[140,p1],[640+0,p2]].forEach((p,k)=>{const px=p[0]+(k?60:0);line(px+40,base-H/2,px+400,base-H/2,DIM,1.5,{dash:[4,6],a:p[1]});txt('半分',px+415,base-H/2,15,DIM,{al:'left',w:700,a:p[1]})});
  bar(140,.45+.45*seg(u,3.6,4.6),GREEN,p1,u>3.4&&false,'拠点A');bar(330,.45,GREEN,p1,u>3.4,'拠点B');
  bar(700,.8+.8*seg(u,8,9),RED,p2,false,'拠点A');bar(890,.8,RED,p2,u>7.8,'拠点B');
  if(u>3.4)txt('1拠点を失う',430,base-H-20,17,RED,{w:900,a:seg(u,3.4,4)});
  if(u>7.8)txt('1拠点を失う',990,base-H-20,17,RED,{w:900,a:seg(u,7.8,8.4)});
  txt('高さは、イメージ',1180,base+26,15,DIM,{al:'right',w:700});
  pill('残りの拠点で、全体を受けられるように',640,580,GOLD,{a:seg(u,10,10.6),size:19})},'warm');
cap(.5,5.4,'2つの拠点の両方を使う構成では、1拠点を失うと、残りが全体を受ける。だから、平常時は、各拠点をおおむね半分以下にしておく。');
cap(5.7,11.5,'予備を1台持つ、N+1の考え方も同じだ。平常時に使いすぎていると、切り替えた瞬間に、あふれる。');ev(3.4,'alarm');ev(7.8,'alarm');ev(10,'ok');

scene(11,'ゲートウェイと台帳：互いの「生き死に」を見張る',TAGR,(u,d,t)=>{bgPlant(t);
  crBox(160,130,200,90,BLUE,'装置 A',null,1);crBox(920,130,200,90,BLUE,'装置 B',null,1,u>4&&u<6);
  line(360,175,920,175,DIM,2,{dash:[4,8]});
  const q=(u*.45)%1;if(u<4)circ(360+q*560,175,6,TEAL,{glow:TEAL});
  txt('Echo／Heartbeat：定期的に呼びかけて、生きているかを見る',640,110,17,TEAL,{w:700});
  const rc=u>6?2:1;txt('再起動カウンタ（Recovery）',1020,260,15,DIM,{w:700});for(let i=0;i<rc;i++)circ(990+i*30,290,9,u>6&&i===1?GOLD:TEAL,{glow:u>6&&i===1?GOLD:null});
  if(u>6.4)pill('再起動を検出',640,175,GOLD,{a:seg(u,6.4,7),size:22});
  if(u>7)pill('古いセッションの掃除や、再確立をする',640,230,GREEN,{a:seg(u,7,7.6),size:17});
  const L=[['GTP','Echo と Recovery（再起動カウンタ）'],['PFCP','Heartbeat と Recovery Time Stamp'],['Diameter','DWR／DWA で生死を見て選ぶ']];
  L.forEach((l,i)=>{const a=out(seg(u,1.2+i*.9,1.8+i*.9));rr(160+i*330,330,300,80,12,{fill:'rgba(8,16,30,.95)',stroke:TEAL,lw:2.5,a});txt(l[0],310+i*330,356,22,TEAL,{w:900,a});txt(l[1],310+i*330,388,15,INK,{w:700,a})});
  pill('IP アドレスを持つ装置が落ちると、IP が変わる。冗長にしても、守られない',640,500,RED,{a:seg(u,8.2,8.8),size:18});
  pill('そのセッションは、作り直しになる',640,552,RED,{a:seg(u,9.4,10),size:18})},'tense');
cap(.5,6.4,'ゲートウェイや台帳は、互いに呼びかけて、生きているかを見る。再起動カウンタが変われば、相手が再起動したと分かる。');
cap(6.7,10.5,'ただし、IP アドレスを持つ装置が落ちると、IP が変わる。そのセッションは作り直しだ。');for(let i=0;i<3;i++)ev(1.2+i*.9,'tick');ev(6.4,'ding');ev(8.2,'no');

scene(12,'過負荷制御：層ごとに、受け付けを絞る',TAGR,(u,d,t)=>{bgPlant(t);
  const L=[['無線のアクセス制限','ACB／EAB、UAC','基地局が、接続の試行を確率的に制限する'],['基地局と制御ノード','OVERLOAD START／STOP','受け付ける接続の種類を、絞らせる'],['NAS のバックオフ','T3346 など','UE に、再試行までの待ち時間を与える'],['GTP-C','Load／Overload Control','負荷や過負荷を知らせ、セッション要求を絞る'],['Diameter','DOIC','サーバーが、要求の削減を求める'],['SBI','503 と Retry-After など','過負荷・負荷を知らせ、別のインスタンスへ回す']];
  L.forEach((l,i)=>{const a=out(seg(u,.5+i*1.1,1.1+i*1.1)),y=100+i*72;crBox(60,y,340,62,GOLD,l[0],l[1],a,0,0,19);arrow(405,y+31,475,y+31,DIM,{a,lw:3});txt(l[2],500,y+31,18,INK,{al:'left',w:700,a})});
  pill('守る順番：緊急通報、高優先度、着信。新規の発信側を先に絞る',640,580,GREEN,{a:seg(u,8,8.6),size:18});
  pill('NAS のバックオフは、故障ではない',640,628,TEAL,{a:seg(u,9.8,10.4),size:16})},'road');
cap(.5,7.5,'想定を超える要求が来たら、重要なものを守って、受け付けを絞る。無線、基地局、NAS、GTP、Diameter、SBI。層ごとに別の手段があり、組み合わせて使う。');
cap(7.8,11.5,'守る順番は、緊急通報、高優先度、着信。新規の発信側を、先に絞る。');for(let i=0;i<6;i++)ev(.5+i*1.1,'tick');ev(8,'ok');

scene(13,'待ち時間は、ばらつかせる',TAGR,(u,d,t)=>{bgPlant(t);
  const base=470,cap_=base-170;
  function panel(x0,col,fn,lab,a,p,over){txt(lab,x0+260,135,22,col,{w:900,a});line(x0,base,x0+520,base,DIM,2,{a});line(x0,base,x0,base-250,DIM,2,{a});txt('再接続の数',x0+6,base-262,15,DIM,{al:'left',w:700,a});txt('時間',x0+520,base+22,15,DIM,{al:'right',w:700,a});
    line(x0,cap_,x0+520,cap_,GREEN,1.5,{dash:[5,6],a:a*.8});txt('受けられる量',x0+520,cap_-12,15,GREEN,{al:'right',w:700,a});
    if(p>0)curve(fn,x0+10,x0+10+500*p,over?RED:col,a,4)}
  const a1=out(seg(u,.5,1.2)),a2=out(seg(u,6,6.7));
  panel(80,RED,px=>base-300*Math.exp(-Math.pow((px-340)/26,2)),'同じ待ち時間',a1,seg(u,1.4,4.4),true);
  panel(680,GREEN,px=>base-100*Math.exp(-Math.pow((px-940)/110,2)),'ばらつかせた待ち時間',a2,seg(u,6.6,9.6),false);
  if(u>4.4)pill('満了と同時に、一斉に来る',200,200,RED,{a:seg(u,4.4,5),size:17});
  if(u>9.8)pill('散らばるので、受けきれる',940,200,GREEN,{a:seg(u,9.8,10.4),size:17});
  pill('制限は、段階的にかけて、解除も段階的に',640,570,GOLD,{a:seg(u,10.8,11.4),size:18});
  txt('形は、イメージ（数字ではありません）',1200,640,15,DIM,{al:'right',w:700})},'tense');
cap(.5,6,'端末に待ち時間を与えても、全員が同じ値だと、満了と同時に一斉に再接続する。そして、また過負荷になる。');
cap(6.3,12.5,'待ち時間を、端末ごとにばらつかせる。制限は段階的にかけ、解除も段階的に。切り替えが成功しても、再接続の集中で、過負荷になりうる。');ev(4.4,'alarm');ev(9.8,'ok');ev(10.8,'tick');

scene(12,'シグナリングの急増：何が起き、どう備えるか',TAGR,(u,d,t)=>{bgPlant(t);
  G4(u,[['障害のあとの一斉再接続','止まっていた端末が、復旧と同時にいっせいに登録',RED],['周期的な同期','同じ時刻に、IoT 機器が眠りから起きる',GOLD],['大規模イベント・人の集中','同じセルに多数が集まり、制御の通信が集中',TEAL],['アプリや端末の不具合','再接続を繰り返す端末、頻繁にデータを送るアプリ',BLUE]],'備え：Gbps とは別に、シグナリングの量を見積もる',GOLD)},'tense');
cap(.5,6.2,'急増の原因は、障害のあとの一斉再接続、同じ時刻の目覚め、人の集中、そして不具合。');
cap(6.5,11.5,'コアの限界は、通信量よりも、制御の処理にあることが多い。だから、Gbps とは別に、シグナリングの量を見積もる。');for(let i=0;i<4;i++)ev(.6+i*2,'tick');ev(9,'ok');

scene(14,'',TAGR,(u,d,t)=>{endcard(u,t,'組で持ち、引きつぎ、余裕を残す。','冗長化と容量：1台が倒れても、止めない')},'bright');
cap(.8,6.5,'止めないための備えは、切り替えの速さだけではない。そのあとの余裕まで含めて、設計する。');ev(2,'big');
