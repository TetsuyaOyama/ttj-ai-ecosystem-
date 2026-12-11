// APNとDNN — 端末・加入者・出口の設定をそろえる（路線6 データ通信とIP）
// 筋：1 台のクルマの通信ユニットが、3 つの錠（端末の設定・加入者の契約・出口の設定）を 1 つずつ開けて、初めてつながる。
const adC='#6FC8F0';
const TAG=['APN AND DNN',adC];
const adSX=[210,640,1070];
// ---- 台本内の部品（ad 接頭辞）----
function adNote(s,a=1){txt(s||'架空の 1 件の例',1244,702,14,DIM,{al:'right',w:700,a})}
// 錠：open 0→1 で、つるが持ち上がって開く
function adLock(px,py,s,col,open=0,a=1){
  x.save();x.globalAlpha*=a;x.fillStyle=col;x.strokeStyle=col;x.lineWidth=s*.16;x.lineCap='round';x.shadowColor=col;x.shadowBlur=10;
  x.beginPath();x.roundRect(px-s*.42,py-s*.08,s*.84,s*.6,s*.1);x.fill();
  x.save();x.translate(px-s*.26,py-s*.08-open*s*.12);x.rotate(-open*.9);x.beginPath();x.moveTo(0,s*.12);x.lineTo(0,0);x.arc(s*.26,0,s*.26,Math.PI,0);x.lineTo(s*.52,open>.05?s*.0:s*.12);x.stroke();x.restore();
  x.restore();
  x.save();x.globalAlpha*=a;x.fillStyle='#08101e';x.beginPath();x.arc(px,py+s*.22,s*.07,0,7);x.fill();x.restore()}
function adLockCol(o,bad){return bad?RED:(o>.5?GREEN:GOLD)}
// 上の小さな 3 つの錠の帯（いま見ている錠を光らせる）
function adStrip(st,cur,a=1){const N=['端末','契約','出口'];
  for(let i=0;i<3;i++){const px=780+i*76,on=i===cur;
    adLock(px,50,34,adLockCol(st[i],0),st[i],a*(on?1:.55));
    txt(N[i],px,96,15,on?INK:DIM,{w:700,a});
    if(on)rr(px-33,22,66,92,10,{stroke:adC,lw:2,a:a*.9})}}
// 3 つの駅（端末の設定・契約・出口）と錠。st=[0..1]、bad=赤にする番号
function adSpine(u,t,o={}){const cy=o.cy||380,st=o.st||[0,0,0],a=o.a??1,bad=o.bad??-1,dim=o.dim||[0,0,0];
  const L=[['端末の設定','TCU'],['加入者の契約','台帳'],['出口の設定','P-GW／SMF・UPF']];
  for(let i=0;i<2;i++){const ok=st[i]>.9&&st[i+1]>.01;K.link([[adSX[i]+95,cy],[adSX[i+1]-95,cy]],ok?GREEN:DIM,{arrow:1,a:a*(dim[i+1]?.4:1),dim:ok?0:1})}
  const IC=['tcu','db','router'];
  for(let i=0;i<3;i++){const da=dim[i]?.4:1;K[IC[i]](adSX[i],cy,{s:1.3,label:L[i][0],sub:L[i][1],a:a*da,col:[BLUE,GOLD,TEAL][i],t});
    adLock(adSX[i],cy-150,76,adLockCol(st[i],bad===i),st[i],a*da)}
  K.badge('1',adSX[0]-62,cy-188,GOLD,{r:15,a:a*.9});K.badge('2',adSX[1]-62,cy-188,GOLD,{r:15,a:a*.9});K.badge('3',adSX[2]-62,cy-188,GOLD,{r:15,a:a*.9})}
const adPts=(i,j,cy)=>[[adSX[i]+95,cy],[adSX[j]-95,cy]];

// 1. 題 ------------------------------------------------------------------
scene(7,'',TAG,(u,d,t)=>{
  K.bg('grid',t);
  title('APNとDNN','端末・契約・出口の設定をそろえる',seg(u,.4,1.4),{y:230,size:72,k:'3 つの錠を、1 つずつ開ける',kc:adC});
  for(let i=0;i<3;i++)adLock(480+i*160,450,86,GOLD,0,seg(u,1.4+i*.4,2+i*.4));
  K.tcu(250,470,{s:1,a:seg(u,1,1.6),col:BLUE});
},'cool');
cap(.5,6.5,'つながるには、3つの錠が要る。順に開けていこう。');ev(.6,'ding');ev(2,'tick');ev(2.8,'tick');ev(3.6,'tick');

// 2. つかみ：名前は合っているのに ------------------------------------------
scene(14,'名前を入れたのに、つながらない',TAG,(u,d,t)=>{
  K.bg('grid',t);
  adSpine(u,t,{cy:400,a:seg(u,.2,1)});
  const p=(u-2)/2.4,q=(u-8)/2.4;
  if(u>2&&u<4.4)packet(adPts(0,1,400).map(v=>v.slice()),p,'tele.example',GOLD);
  if(u>=4.4&&u<8)K.cross(adSX[1]-110,400,30,RED,seg(u,4.4,4.8));
  if(u>8&&u<10.4)packet(adPts(0,1,400),q,'IPv4v6',GOLD);
  if(u>=10.4)K.cross(adSX[1]-110,400,30,RED,seg(u,10.4,10.8));
  pill('端末に、名前を設定した。なのに',640,150,adC,{size:21,a:seg(u,1.4,2)});
  pill('3つの錠が、まだ閉じたまま',640,600,RED,{size:22,a:seg(u,5.2,5.9)});
  pill('錠は、別々の場所にある',640,648,GOLD,{size:19,a:seg(u,10.6,11.2)});
  adNote('名前は架空の例');
},'tense');
cap(.5,6.4,'端末に名前を設定した。でも、つながらない。');
cap(6.8,13,'錠は3つあり、それぞれ別の場所にある。');
ev(2,'whoosh');ev(4.4,'no');ev(8,'whoosh');ev(10.4,'no');

// 3. APN/DNN とは何の名前か ------------------------------------------------
scene(14,'APN と DNN は、何の名前か',TAG,(u,d,t)=>{
  K.bg('paper',t);
  const items=[['サーバーの URL','server',BLUE,1.2,0],['SIM の秘密鍵','safe',GOLD,2.6,0],['接続先の名前','cloud',adC,4.2,1]];
  items.forEach((it,i)=>{const px=200+i*270,a=seg(u,it[3],it[3]+.7);K[it[1]](px,300,{s:1.2,label:it[0],a,col:it[2]});
    if(it[4])check(px+80,240,30,GREEN,seg(u,it[3]+.6,it[3]+1.2));else K.cross(px+80,240,22,RED,seg(u,it[3]+.6,it[3]+1.2))});
  rr(990,200,230,200,16,{fill:'rgba(8,16,30,.94)',stroke:adC,lw:3,a:seg(u,5.5,6.1),glow:adC});
  txt('データネットワーク',1105,235,19,adC,{w:900,a:seg(u,5.5,6.1)});
  K.cloud(1105,310,{s:1,a:seg(u,5.5,6.1),col:adC});
  arrow(740,300,985,300,adC,{lw:3,h:12,a:seg(u,6,6.8)});
  pill('LTE では APN',330,520,BLUE,{size:21,a:seg(u,8,8.6)});
  pill('5G SA では DNN',640,520,GREEN,{size:21,a:seg(u,8.6,9.2)});
  pill('どちらも、つなぐ先のデータ網の名前',985,520,GOLD,{size:19,a:seg(u,10,10.6)});
  adNote('絵は説明用のイメージ');
},'cool');
cap(.5,6.5,'APNは、つなぐ先の名前。サーバーのURLでも、SIMの鍵でもない。');
cap(7,13.4,'LTEではAPN、5G SAではDNNと呼ぶ。');
ev(1.9,'no');ev(3.3,'no');ev(4.9,'ok');ev(6.4,'whoosh');

// 4. 錠 1：端末の設定 -----------------------------------------------------
scene(15,'錠 1：端末の設定',TAG,(u,d,t)=>{
  K.bg('desk',t,{dim:.4});
  const st=[seg(u,11,12),0,0];adStrip(st,0);
  txt('錠 1：TCU の接続プロファイル',60,50,28,INK,{al:'left',w:900,a:seg(u,0,.6)});
  K.tcu(170,300,{s:1.4,label:'TCU',a:seg(u,.5,1.1),col:BLUE});
  const T=K.table(340,150,{cols:[{label:'端末に入れる値',w:330},{label:'例（架空）',w:420}],
    rows:[['APN／DNN の文字列','tele.example'],['CID（接続の管理 ID）','端末の中だけで使う'],['IP の種別','IP ／ IPv6 ／ IPv4v6'],['認証方式・資格情報','必要なときだけ']],
    k:seg(u,1.2,6)*4,rowH:52,size:19,col:adC,hl:u>6.4&&u<9.6?[[1,-1,GOLD]]:[]});
  pill('CID は電話番号ではない',175,425,GOLD,{size:18,a:seg(u,6.4,7)*out(seg(u,9.4,9.8))});
  txt('合意の証跡',340,430,18,DIM,{al:'left',w:700,a:seg(u,8.6,9.2)});
  ['設定ファイル','投入手順','読戻し結果'].forEach((s,i)=>pill(s,430+i*230,480,adC,{size:19,a:seg(u,9+i*.5,9.6+i*.5)}));
  adLock(170,500,90,adLockCol(st[0]),st[0],seg(u,.5,1.1));
  K.burst(170,490,seg(u,11.4,12.2),GREEN);
  pill('端末の側の約束がそろった',640,640,GREEN,{size:20,a:seg(u,12.2,12.9)});
  adNote('名前は架空の例');
},'cool');
cap(.5,6.6,'最初の錠は端末の設定。名前とIPの種別を決める。');
cap(7,12.4,'CIDは端末の中の管理IDで、電話番号ではない。');
ev(1.4,'tick');ev(2.6,'tick');ev(3.8,'tick');ev(5,'tick');ev(11.4,'ok');

// 5. 錠 2：加入者の契約 ---------------------------------------------------
scene(15,'錠 2：加入者の契約',TAG,(u,d,t)=>{
  K.bg('grid',t);
  const st=[1,seg(u,11,12),0];adStrip(st,1);
  txt('錠 2：加入者・契約',60,50,28,INK,{al:'left',w:900,a:seg(u,0,.6)});
  K.tcu(130,300,{s:1,label:'TCU',a:seg(u,.3,.9),col:BLUE});
  K.node(410,300,220,80,'網',{icon:'cell',col:TEAL,sub:'コアネットワーク',a:seg(u,.6,1.2),hit:seg(u,5,5.8)});
  K.link([[190,300],[310,300]],BLUE,{k:seg(u,1.4,2.2),arrow:1});
  if(u>2.2&&u<4.4)packet([[190,300],[310,300]],(u-2.2)/2.2,'要求',BLUE);
  const A=seg(u,4,4.6);
  txt('網が確かめる、加入者の契約',860,132,22,GOLD,{w:900,a:A});
  K.checklist(560,165,640,['許可された APN／DNN','デフォルトの接続','ローミングの許可','IP の種別','SMS・音声の別契約'],seg(u,5.2,10)*5,{rowH:54,col:GOLD});
  txt('対象 ICCID／IMSI の加入者テンプレート',860,456,18,DIM,{w:700,a:seg(u,8.5,9.1)});
  pill('網は、許可されているかを確認する',860,540,GOLD,{size:20,a:seg(u,9.4,10)});
  adLock(400,470,90,adLockCol(st[1]),st[1],seg(u,.5,1.1));
  K.burst(400,460,seg(u,11.4,12.2),GREEN);
  pill('契約の側もそろった',640,640,GREEN,{size:20,a:seg(u,12.2,12.9)});
},'cool');
cap(.5,6.6,'次の錠は加入者の契約。網は、許可されているかを確認する。');
cap(7,12.4,'許可の名前、ローミング、IPの種別などが書かれている。');
ev(2.2,'whoosh');ev(5,'ding');for(let i=0;i<5;i++)ev(5.6+i*.9,'tick');ev(11.4,'ok');

// 6. 錠 3：出口の設定 -----------------------------------------------------
scene(15,'錠 3：出口の設定',TAG,(u,d,t)=>{
  K.bg('room',t,{dim:.3});
  const st=[1,1,seg(u,12,13)];
  const k=seg(u,3,5)-seg(u,7.2,8.6);
  K.camTo(k,[640,360,1],[480,350,1.4],()=>{
    K.node(160,350,230,80,'網',{icon:'cell',col:TEAL,sub:'コアネットワーク'});
    K.node(500,230,230,80,'出口 A',{icon:'router',col:TEAL,sub:'P-GW／SMF・UPF',a:seg(u,.8,1.4),dim:u>4.2?.7:0});
    K.node(500,470,230,80,'出口 B',{icon:'router',col:TEAL,sub:'P-GW／SMF・UPF',a:seg(u,1.2,1.8),hit:seg(u,5.4,6.2)});
    K.link([[275,350],[385,230]],DIM,{k:seg(u,1.6,2.4),arrow:1,dim:1});
    K.link([[275,350],[385,470]],u>4.2?GOLD:DIM,{k:seg(u,1.8,2.6),arrow:1,dim:u>4.2?0:1});
    if(u>4.4&&u<6.4)packet([[275,350],[385,470]],(u-4.4)/2,'この名前',GOLD);
  });
  txt('錠 3：出口の設定',60,50,28,INK,{al:'left',w:900,a:seg(u,0,.6)});
  adStrip(st,2);
  pill('網が、必要な出口を選ぶ',500,640,GOLD,{size:20,a:seg(u,5.4,6)*out(seg(u,7.2,7.8))});
  if(u>8){const A=seg(u,8.2,8.8);txt('出口で決まること',940,150,22,adC,{w:900,a:A});
    K.checklist(740,180,480,['出口とアドレスのプール','固定 IP の方式','DNS','QoS','ポリシー・課金','MTU'],seg(u,8.8,12)*6,{rowH:52,col:adC})}
  adLock(300,590,80,adLockCol(st[2]),st[2],seg(u,8,8.6));
  K.burst(300,580,seg(u,12.3,13.1),GREEN);
  adNote('出口 A・B は説明用の絵');
},'cool');
cap(.5,7.4,'3つ目の錠は出口。網は、必要な出口の装置を選ぶ。');
cap(8,14,'IPの割当やDNS、課金なども、出口で決まる。');
ev(2,'tick');ev(5.4,'blip');ev(9,'tick');ev(9.8,'tick');ev(10.6,'tick');ev(12.3,'ok');

// 7. 3 つそろって、つながる ------------------------------------------------
scene(13,'3 か所がそろって、つながる',TAG,(u,d,t)=>{
  K.bg('grid',t);
  const st=[seg(u,1.2,2),seg(u,3,3.8),seg(u,4.8,5.6)];
  adSpine(u,t,{cy:330,st});
  if(u>1.2&&u<7)packet([[adSX[0]+95,330],[adSX[2]-95,330]],clamp((u-2)/4.6),'つなぐ',GOLD);
  K.burst(adSX[2],330,seg(u,6.8,7.6),GREEN,{r:60});
  if(u>7)txt('つながった',640,470,36,GREEN,{w:900,a:seg(u,7,7.8),glow:GREEN});
  txt('出口の先も、別にそろえる',640,540,20,adC,{w:900,a:seg(u,8.6,9.2)});
  ['接続方式','相手の CIDR と NAT','両方向の経路','許可ポート'].forEach((s,i)=>pill(s,[250,560,860,1100][i],595,adC,{size:18,a:seg(u,9+i*.5,9.6+i*.5)}));
  adNote('架空の 1 件の例');
},'bright');
cap(.5,6.6,'端末、契約、出口。まず、この3つをそろえる。');
cap(7,12.4,'出口の先の、閉域やOEM側の設定も別にそろえる。');
ev(1.4,'ok');ev(3.2,'ok');ev(5,'ok');ev(6.8,'big');

// 8. 食いちがい 1：契約の錠で止まる ----------------------------------------
scene(14,'食いちがい：契約が許していない名前',TAG,(u,d,t)=>{
  K.bg('grid',t);
  const st=[1,0,0];
  adSpine(u,t,{cy:350,st,bad:u>5?1:-1});
  if(u>1&&u<4)packet(adPts(0,1,350),(u-1)/3,'fota.example',GOLD);
  if(u>=4){K.cross(adSX[1]-110,350,30,RED,seg(u,4,4.5));K.burst(adSX[1]-110,350,seg(u,4,4.8),RED,{r:50})}
  if(u>7){const q=seg(u,7,8);K.spot(adSX[1],250,170,.7*q);
    adLock(adSX[1],200,76,RED,0,q);K.db(adSX[1],350,{s:1.3,label:'加入者の契約',sub:'台帳',col:GOLD,a:q});
    pill('許可の中に、この名前がない',adSX[1],130,RED,{size:19,a:q})}
  const A=seg(u,8.6,9.2);
  pill('端末が要求',320,560,RED,{size:19,a:A});txt('fota.example',320,605,22,RED,{w:900,a:A});
  txt('≠',640,585,40,DIM,{w:900,a:A});
  pill('契約が許可',960,560,GREEN,{size:19,a:A});txt('tele.example',960,605,22,GREEN,{w:900,a:A});
  txt('どこかが違えば、そこで止まる',640,665,18,GOLD,{w:700,a:seg(u,11,11.6)});
  adNote('架空の 1 件の例');
},'tense');
cap(.5,6.6,'端末が、契約にない名前を要求したとする。');
cap(7,13,'契約の確認で止まる。錠は、閉じたままだ。');
ev(1,'whoosh');ev(4,'no');ev(8.6,'buzz');

// 9. 食いちがい 2：同じ文字列でも、同じ設定とは限らない ---------------------
scene(14,'同じ文字列でも、同じ設定とは限らない',TAG,(u,d,t)=>{
  K.bg('paper',t);
  const [L,R]=K.split(seg(u,.3,1),{lt:'LTE：APN',rt:'5G SA：DNN',lc:BLUE,rc:GREEN,vs:'≠？'});
  const lx=L[0]+L[2]/2,rx=R[0]+R[2]/2;
  pill('tele.example',lx,200,BLUE,{size:21,a:seg(u,1.5,2.1)});
  pill('tele.example',rx,200,GREEN,{size:21,a:seg(u,1.5,2.1)});
  K.link([[lx,230],[lx,320]],BLUE,{k:seg(u,2.4,3.2),arrow:1});
  K.link([[rx,230],[rx,320]],GREEN,{k:seg(u,2.4,3.2),arrow:1});
  K.node(lx,370,230,80,'4G の出口',{icon:'router',col:BLUE,sub:'P-GW など',a:seg(u,3,3.6),hit:seg(u,4,4.8)});
  K.node(rx,370,230,80,'5G の出口',{icon:'router',col:GREEN,sub:'SMF・UPF など',a:seg(u,3,3.6),hit:seg(u,4.4,5.2)});
  pill('S-NSSAI なども選びに関わる',rx,470,GREEN,{size:17,a:seg(u,6,6.6)});
  pill('NSA の 5G 表示でも EPC なら、APN が中心',lx,530,BLUE,{size:17,a:seg(u,8,8.6)});
  pill('同じ設定・同じ経路に、自動でなるわけではない',640,615,GOLD,{size:20,a:seg(u,10,10.8)});
},'cool');
cap(.5,6.6,'APNと同じ文字列をDNNに使うこともある。');
cap(7,13,'でも、自動で同じ設定や経路になるとは限らない。');
ev(2.4,'tick');ev(4,'blip');ev(4.4,'blip');ev(10,'ok');

// 10. 落とし穴：ユーザー名・パスワード -------------------------------------
scene(13,'落とし穴：ユーザー名とパスワード',TAG,(u,d,t)=>{
  K.bg('desk',t,{dim:.4});
  K.tcu(150,260,{s:1.2,label:'TCU の設定画面',a:seg(u,.3,.9),col:BLUE});
  const wr=out(seg(u,6.4,7));
  rr(260,170,330,170,14,{fill:'rgba(8,16,30,.94)',stroke:adC,lw:2.5,a:seg(u,.8,1.4)});
  ['ユーザー名','パスワード'].forEach((s,i)=>{const y=215+i*68,a=seg(u,1,1.6);
    txt(s,280,y-18,16,DIM,{al:'left',w:700,a});rr(280,y-6,290,36,8,{stroke:'#56627a',lw:2,a});
    if(u>2.4&&u<6.8)txt('（適当な値）',292,y+12,18,GOLD,{al:'left',w:700,a:seg(u,2.4+i*.5,3+i*.5)*wr})});
  if(u>4.4&&u<6.8){K.warn(660,255,{s:.9,a:seg(u,4.4,5)*wr});pill('意図しない認証を要求することも',480,380,RED,{size:18,a:seg(u,4.8,5.4)*wr})}
  K.doc(900,230,{s:1.4,lines:5,label:'MNO の端末設定書',a:seg(u,7,7.6)});
  ['空欄','未送信','固定値'].forEach((s,i)=>pill(s,780+i*120,390,[TEAL,GOLD,GREEN][i],{size:20,a:seg(u,8.2+i*.6,8.8+i*.6)}));
  pill('この 3 つを、区別して読む',900,450,GOLD,{size:19,a:seg(u,10.4,11)});
  txt('セルラーの加入者認証は、USIM と網の AKA が中心',640,590,19,INK,{w:700,a:seg(u,11,11.7)});
  adNote('入力欄の値は架空の例');
},'tense');
cap(.5,6.6,'入力欄があっても、どの契約でも要るとは限らない。');
cap(7,12.4,'設定書の「空欄」「未送信」「固定値」を区別する。');
ev(2.6,'tick');ev(3.2,'tick');ev(4.8,'alarm');ev(8.4,'tick');ev(9,'tick');ev(9.6,'tick');

// 11. 落とし穴：どの接続へ流すか -------------------------------------------
scene(14,'落とし穴：どのアプリを、どの接続へ',TAG,(u,d,t)=>{
  K.bg('grid',t);
  const A=[['テレメトリ',190],['FOTA',340],['インフォ',490]],C=['tele.example','fota.example','info.example'];
  A.forEach((a,i)=>K.node(190,a[1],210,70,a[0],{icon:'phone',col:BLUE,sub:'アプリ',a:seg(u,.4+i*.3,1+i*.3)}));
  C.forEach((c,i)=>K.node(640,A[i][1],240,70,'接続 '+(i+1),{icon:'gear',col:TEAL,sub:c,a:seg(u,1+i*.3,1.6+i*.3)}));
  K.node(1100,340,170,300,'データ網',{icon:'cloud',col:adC,a:seg(u,1.6,2.2)});
  for(let i=0;i<3;i++)K.link([[760,A[i][1]],[1015,340]],DIM,{k:seg(u,2,2.8),arrow:1,dim:1});
  K.link([[295,190],[520,190]],GOLD,{k:seg(u,2.6,3.4),arrow:1});
  K.link([[295,490],[520,490]],GOLD,{k:seg(u,2.8,3.6),arrow:1});
  const w=seg(u,4.4,5.2),fx=seg(u,8,8.8);
  if(fx<1)K.link([[295,340],[520,200]],RED,{k:w,arrow:1,a:1-fx});
  K.cross(450,270,24,RED,seg(u,5.2,5.6)*(1-fx));
  K.link([[295,340],[520,340]],GREEN,{k:fx,arrow:1});
  pill('FOTA が、別の接続から出てしまう',640,100,RED,{size:19,a:seg(u,5.4,6)*(1-fx)});
  pill('正しい名前は、ひとつ存在するのに',640,100,GREEN,{size:19,a:fx});
  txt('ずれる所：',90,600,18,DIM,{al:'left',w:700,a:seg(u,6.6,7.2)});
  ['OS のルート優先度','モデムの接続','VPN','DNS の適用先'].forEach((s,i)=>pill(s,[270,520,720,900][i]+60,600,GOLD,{size:17,a:seg(u,6.8+i*.4,7.4+i*.4)}));
  adNote('名前は架空の例');
},'cool');
cap(.5,6.6,'接続をいくつも持つなら、アプリごとの行き先を決める。');
cap(7,13,'ずれると、名前が正しくても別の接続で通信する。');
ev(3.4,'tick');ev(5.2,'no');ev(8.6,'ok');

// 12. 変える前に、読む ----------------------------------------------------
scene(14,'変える前に、読む',TAG,(u,d,t)=>{
  K.bg('room',t,{dim:.35});
  txt('設定を変える前に、まず今の値を読む',640,56,28,INK,{w:900,a:seg(u,0,.7)});
  K.console(50,110,640,330,['（読み取りのコマンド）','> AT+CPIN?','> AT+CEREG?','> AT+CGDCONT?','> AT+CGACT?','> AT+CGPADDR','> AT+CGCONTRDP'],seg(u,.8,6.5)*7,{title:'モデム（出力は製品ごとに違う）',col:adC,t,size:18,hl:u>6.8?3:null,hlc:GOLD});
  txt('変えるなら、先に保存する',960,130,22,GOLD,{w:900,a:seg(u,6.8,7.4)});
  K.checklist(720,160,500,['いまの値','変更してよい権限','適用の条件','もとに戻す値'],seg(u,7.4,10.4)*4,{rowH:56,col:GOLD});
  pill('読む → 保存する → 変える',960,440,adC,{size:21,a:seg(u,10.6,11.2)});
  pill('出力の形は、製品のマニュアルで確かめる',360,500,DIM,{size:17,a:seg(u,11.2,11.8)});
  adNote('コマンドの組は章の例');
},'cool');
cap(.5,6.6,'変える前に、ATコマンドで今の設定を読む。');
cap(7,13,'現在値と、戻す値を、先に保存しておく。');
ev(1.2,'tick');ev(2.2,'tick');ev(3.2,'tick');ev(4.2,'tick');ev(5.2,'tick');ev(8,'tick');ev(9,'tick');

// 13. まとめ ------------------------------------------------------------
scene(9,'',TAG,(u,d,t)=>{
  K.bg('grid',t);
  K.recap(u,['端末・契約・出口の 3 か所がそろって、つながる','1 つでも食いちがえば、そこで止まる','APN と DNN は、同じ文字列でも同じ設定ではない','変える前に、今の値を読んで保存する'],{col:adC});
},'bright');
cap(.5,8.5,'3か所をそろえ、食いちがいは疑い、変える前に読む。');

// 14. しめ --------------------------------------------------------------
scene(14,'',TAG,(u,d,t)=>endcard(u,t,'3つの錠を、そろえて開ける。','APNとDNN：端末・契約・出口'),'bright');
cap(.5,7,'つながらないときは、錠を1つずつ確かめよう。');
cap(8,13.5,'どの錠が閉じているかが、分かれば近道だ。');ev(.6,'ding');
