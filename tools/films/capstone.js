// 証拠から次の一手 — 実務演習（路線10 調べる力）
// 筋：章の演習から 2 題（Output は全件・通信は 0 件／API 受付成功・車両は圏外）を選び、
//     「手もとの証拠を並べる → 分かること・まだ分からないことを分ける → 次に取る 1 つの証拠を決める」の 3 拍子で進める。
const cpC='#9FB3D9';
const TAG=['CAPSTONE',cpC];
// ---- 台本内の小さな部品（cp 接頭辞）----
function cpNote(s,a=1){txt(s||'架空の 1 件の例',1244,702,14,DIM,{al:'right',w:700,a})}
// 演習の見出し（左上）：番号・3 拍子のどこか・題
function cpBeat(c,cur,sub,a=1){
  txt('演習 '+c,60,46,28,INK,{al:'left',w:900,a});
  const L=['① 並べる','② 分ける','③ 決める'];let xx=190;
  L.forEach((s,i)=>{const w=tw(s,18,700)+26;pill(s,xx+w/2,46,i===cur?cpC:DIM,{size:18,a:a*(i===cur?1:.5),tc:i===cur?INK:DIM});xx+=w+22});
  if(sub)txt(sub,60,86,19,DIM,{al:'left',w:700,a})}
// 考える間（ま）：細い棒が満ちる
function cpThink(u,t0,t1,a=1,y=668){
  const p=seg(u,t0,t1),al=a*seg(u,t0,t0+.4)*(1-seg(u,t1,t1+.5));if(al<=0)return;
  pill('まず、自分で考える間',640,y-30,GOLD,{size:19,a:al});
  rr(490,y,300,12,6,{stroke:GOLD,lw:2,a:al});rr(492,y+2,296*p,8,4,{fill:GOLD,a:al})}
// 証拠の 1 枚（札）
function cpItem(px,py,w,h,s,col,mk,a=1){
  if(a<=0)return;
  rr(px-w/2,py-h/2,w,h,12,{fill:'rgba(8,16,30,.94)',stroke:col,lw:2.5,a,glow:col,blur:10});
  let z=19;while(z>15&&tw(s,z,600)>w-84)z--;
  txt(s,px-w/2+62,py,z,INK,{al:'left',w:600,a});
  if(mk==='ok')check(px-w/2+32,py,26,GREEN,a);
  else if(mk==='no')K.cross(px-w/2+32,py,24,RED,a);
  else K.badge('?',px-w/2+32,py,GOLD,{r:16,a})}
function cpSlot(px,py,w,h,a=1){rr(px-w/2,py-h/2,w,h,12,{stroke:DIM,lw:2,dash:[8,7],a:a*.6})}
// 落ちてきて机に置かれる
function cpDrop(u,t0){return ease(seg(u,t0,t0+.7))}

// 1. 題 ----------------------------------------------------------------
scene(7,'',TAG,(u,d,t)=>{
  K.bg('desk',t);
  const a=seg(u,.4,1.4);
  title('証拠から次の一手','実務演習',a,{y:200,size:68,k:'答えを当てる前に',kc:cpC});
  const k1=cpDrop(u,1.2),k2=cpDrop(u,1.6),k3=cpDrop(u,2);
  K.doc(450,480-(1-k1)*60,{s:1.1,lines:4,a:k1});
  K.file(640,480-(1-k2)*60,{s:1.1,ext:'.log',a:k2});
  K.doc(830,480-(1-k3)*60,{s:1.1,lines:5,a:k3});
  K.loupe(1010,470,{s:1.3,a:seg(u,2.6,3.2)});
  K.burst(1010,470,seg(u,3,3.8),cpC);
},'cool');
cap(.5,6.5,'答えを当てる前に、机の上の証拠を見てみよう。');ev(.6,'ding');ev(1.4,'tick');ev(1.8,'tick');ev(2.2,'tick');ev(3,'ping');

// 2. つかみ：問い -------------------------------------------------------
scene(12,'証拠が足りないとき',TAG,(u,d,t)=>{
  K.bg('grid',t);
  K.qa(u,['証拠が足りないとき','次に、何を取りに行くか'],{sub:'どこまで確認済みか。何を見れば、仮説が変わるか。',col:cpC});
},'cool');
cap(.5,6.4,'証拠が足りないとき、次に何を取りに行くか、決められるか。');
cap(6.8,11.6,'どこまで確認済みか、まず、そこから話す。');ev(.8,'ding');

// 3. 3 拍子 -------------------------------------------------------------
scene(12,'3 拍子で進める',TAG,(u,d,t)=>{
  K.bg('paper',t);
  txt('どの演習も、同じ 3 拍子で進める',640,70,32,INK,{w:900,a:seg(u,0,.7)});
  K.steps(640,270,1100,[{label:['手もとの','証拠を並べる'],sub:'机の上'},{label:['分かる・分からないを','分ける'],sub:'線を引く'},{label:['次に取る','1 つを決める'],sub:'一手'}],seg(u,1,8)*3,{t,col:cpC});
  const xs=[640-1100/2+1100/6,640,640+1100/2-1100/6];
  K.doc(xs[0],500,{s:1,lines:3,a:seg(u,1.6,2.3),label:'証拠'});
  K.eye(xs[1],500,{s:1,a:seg(u,4,4.7),label:'見分ける',look:Math.sin(t*1.5)*.8});
  K.loupe(xs[2],500,{s:1,a:seg(u,6.5,7.2),label:'次の 1 つ'});
  txt('答えを先に言わない。考える間を取る',640,640,22,GOLD,{w:700,a:seg(u,8.8,9.6)});
},'cool');
cap(.5,6.4,'まず、証拠を机に並べる。次に、分かることと、まだ分からないことを分ける。');
cap(6.8,11.6,'最後に、次に取る証拠を、1 つ決める。');
ev(1.6,'tick');ev(4,'tick');ev(6.5,'tick');

// 4. 演習 1 ① 机に並べる ------------------------------------------------
scene(14,'演習 1 ① 手もとの証拠を並べる',TAG,(u,d,t)=>{
  K.bg('desk',t);
  cpBeat(1,0,'Output は全件、通信は 0 件');
  const X=[190,420,650,880,1100];
  const k=[cpDrop(u,1),cpDrop(u,2.4),cpDrop(u,3.8),cpDrop(u,5.2)];
  K.file(X[0],320-(1-k[0])*70,{s:1.6,ext:'.dat',label:'Output',sub:'全件ある',a:k[0]});
  K.doc(X[1],320-(1-k[1])*70,{s:1.6,lines:4,label:'manifest',sub:'EID 対応は一致',a:k[1]});
  K.tcu(X[2],320-(1-k[2])*70,{s:1.6,label:'通信',sub:'0 件',a:k[2],col:RED});
  K.doc(X[3],320-(1-k[3])*70,{s:1.6,lines:3,label:'加入投入 ACK',sub:'未取得',a:k[3]*.55});
  K.badge('?',X[3]+50,262,GOLD,{r:18,a:seg(u,5.8,6.3)});
  cpSlot(X[4],320,150,130,seg(u,6.4,7)*.9);
  txt('次は？',X[4],320,26,GOLD,{w:800,a:seg(u,6.8,7.4)});
  cpThink(u,8,13,1,640);
  cpNote();
},'cool');
cap(.5,6.4,'1 題目。Output は全件あるのに、通信は 0 件。');
cap(6.8,13.2,'手もとにあるのは、この 4 つ。さあ、何が言えるだろう。');
ev(1.4,'tick');ev(2.8,'tick');ev(4.2,'tick');ev(5.6,'blip');

// 5. 演習 1 ② 分ける ---------------------------------------------------
scene(14,'演習 1 ② 分かることと、まだ分からないこと',TAG,(u,d,t)=>{
  K.bg('grid',t);
  cpBeat(1,1,'Output は全件、通信は 0 件');
  const [L,R]=K.split(seg(u,.4,1),{lt:'分かること',rt:'まだ分からないこと',lc:GREEN,rc:GOLD,y0:112,y1:604});
  const lw=L[2]-40,rw=R[2]-40,lx=L[0]+L[2]/2,rx=R[0]+R[2]/2;
  const Ly=i=>L[1]+110+i*92,Ry=i=>R[1]+110+i*92;
  [0,1,2].forEach(i=>cpSlot(lx,Ly(i),lw,70,seg(u,1,1.6)*(1-seg(u,3+i*1.6,3.6+i*1.6))));
  [0,1].forEach(i=>cpSlot(rx,Ry(i),rw,70,seg(u,1,1.6)*(1-seg(u,7+i*1.8,7.6+i*1.8))));
  cpItem(lx,Ly(0),lw,70,'Output は全件ある',GREEN,'ok',seg(u,3,3.6));
  cpItem(lx,Ly(1),lw,70,'manifest と EID の対応は一致',GREEN,'ok',seg(u,4.6,5.2));
  cpItem(lx,Ly(2),lw,70,'通信は 0 件',GREEN,'ok',seg(u,6,6.6));
  cpItem(rx,Ry(0),rw,70,'加入投入 ACK は、未取得',GOLD,'q',seg(u,7.4,8));
  cpItem(rx,Ry(1),rw,70,'ベンダーが全 profile を誤生成した',GOLD,'q',seg(u,9.2,9.8));
  K.stamp('断定できない',rx,Ry(1)+84,RED,seg(u,10.4,11),{size:26,fade:seg(u,12.5,13.2)});
  cpThink(u,.6,2.8,1,648);
  cpNote();
},'cool');
cap(.5,5.4,'次に、線を引く。分かることは、どれだろう。');
cap(5.8,10.6,'対応は一致、通信は 0 件。投入の結果は、まだ不明。');
cap(11,13.6,'誤生成とは、まだ断定できない。');
ev(3.2,'ok');ev(4.8,'ok');ev(6.2,'ok');ev(7.6,'blip');ev(9.4,'blip');ev(10.6,'big');

// 6. 演習 1 ③ 決める ---------------------------------------------------
const cpT1=K.tree({nodes:[
  {id:'q0',kind:'q',label:['manifest と','EID は一致？'],x:330,y:160,w:230},
  {id:'a0',kind:'a',label:['この 1 件では','当てはまらない'],x:130,y:330,col:DIM,w:190},
  {id:'q1',kind:'q',label:'ACK は取れた？',x:520,y:330,w:230},
  {id:'a2',kind:'a',label:['この 1 件では','当てはまらない'],x:380,y:500,col:DIM,w:190},
  {id:'a1',kind:'a',label:['投入結果と','APN 許可'],x:660,y:500,col:GOLD,w:190}],
 edges:[{from:'q0',to:'a0',label:'いいえ'},{from:'q0',to:'q1',label:'はい'},{from:'q1',to:'a2',label:'はい'},{from:'q1',to:'a1',label:'いいえ'}]});
scene(14,'演習 1 ③ 次に取る 1 つの証拠',TAG,(u,d,t)=>{
  K.bg('paper',t);
  cpBeat(1,2,'Output は全件、通信は 0 件');
  cpT1.draw(u,1,{path:['q0','q1','a1'],k:seg(u,3.6,8.5)*2});
  const m=seg(u,9,10);
  K.node(1030,500,260,76,'MNO',{icon:'cell',col:TEAL,sub:'HSS/UDM 側',a:m,hit:seg(u,11.6,12.4)});
  K.link([[800,500],[895,500]],GOLD,{k:seg(u,9.6,10.6),arrow:1,a:m});
  pill('確認する',848,456,GOLD,{size:18,a:seg(u,10.2,10.8)});
  pill('次に取る証拠は、1 つ',1030,372,GOLD,{size:20,a:seg(u,10.8,11.5)});
  cpThink(u,.8,3.4,1,648);
  cpNote();
},'cool');
cap(.5,4.6,'次に取る証拠は、どれか。1 つに絞ろう。');
cap(5,9.2,'ACK が取れていない。ここが、分かれ道だ。');
cap(9.4,13.9,'通信事業者に、投入結果と APN の許可を確認する。');
ev(4,'tick');ev(6.4,'tick');ev(8.4,'ok');ev(10,'whoosh');ev(11.8,'ok');

// 7. 演習 2 ① 机に並べる ------------------------------------------------
scene(14,'演習 2 ① 手もとの証拠を並べる',TAG,(u,d,t)=>{
  K.bg('desk',t,{dim:.1});
  cpBeat(2,0,'API 受付は成功、車両は圏外');
  const X=[170,400,630,860,1090],k=[0,1,2,3,4].map(i=>cpDrop(u,1+i*1.2));
  K.cloud(X[0],320-(1-k[0])*70,{s:1.5,label:'API 受付',sub:'成功',a:k[0],col:GREEN});
  K.mail(X[1],320-(1-k[1])*70,{s:1.5,label:'message ID',sub:'ID あり',a:k[1]});
  K.clock(X[2],320-(1-k[2])*70,{s:1.5,label:'Pending',sub:'状態',a:k[2],h:10.5});
  K.doc(X[3],320-(1-k[3])*70,{s:1.5,lines:3,label:'有効期限',sub:'期限内',a:k[3]});
  K.tcu(X[4],320-(1-k[4])*70,{s:1.5,label:'車両',sub:'圏外',a:k[4],col:RED,on:.5});
  K.cross(X[4]+52,262,22,RED,seg(u,6,6.5));
  cpThink(u,8,13,1,640);
  cpNote();
},'cool');
cap(.5,6.4,'2 題目。API の受付は成功した。でも、車両は圏外。');
cap(6.8,13.2,'message ID、Pending、期限内。机の上は、これだけだ。');
ev(1.2,'tick');ev(2.4,'tick');ev(3.6,'tick');ev(4.8,'tick');ev(6,'no');

// 8. 演習 2 ② 分ける ---------------------------------------------------
scene(13,'演習 2 ② 分かることと、まだ分からないこと',TAG,(u,d,t)=>{
  K.bg('night',t,{dim:.15,ground:false});
  cpBeat(2,1,'API 受付は成功、車両は圏外');
  const [L,R]=K.split(seg(u,.4,1),{lt:'分かること',rt:'まだ分からないこと',lc:GREEN,rc:GOLD,y0:112,y1:604});
  const lw=L[2]-40,rw=R[2]-40,lx=L[0]+L[2]/2,rx=R[0]+R[2]/2;
  const Ly=i=>L[1]+100+i*84,Ry=i=>R[1]+100+i*84;
  const sl=(a,k)=>(1-k)*60*a;
  const A=[seg(u,3,3.6),seg(u,4.2,4.8),seg(u,5.4,6)],B=[seg(u,7,7.6),seg(u,8.4,9),seg(u,9.8,10.4)];
  cpItem(lx-sl(1,A[0]),Ly(0),lw,68,'API の受付は成功（ID あり）',GREEN,'ok',A[0]);
  cpItem(lx-sl(1,A[1]),Ly(1),lw,68,'状態は Pending',GREEN,'ok',A[1]);
  cpItem(lx-sl(1,A[2]),Ly(2),lw,68,'有効期限の内側にある',GREEN,'ok',A[2]);
  cpItem(rx+sl(1,B[0]),Ry(0),rw,68,'端末に届く予定は？',GOLD,'q',B[0]);
  cpItem(rx+sl(1,B[1]),Ry(1),rw,68,'再試行は、どうなるか',GOLD,'q',B[1]);
  cpItem(rx+sl(1,B[2]),Ry(2),rw,68,'故障の場所は TCU アプリか',GOLD,'q',B[2]);
  K.stamp('断定できない',rx,Ry(2)+80,RED,seg(u,10.8,11.4),{size:24,fade:seg(u,12,12.6)});
  cpThink(u,.6,2.8,1,648);
  cpNote();
},'cool');
cap(.5,5.8,'線を引こう。受付と状態と期限は、分かっている。');
cap(6.2,10.4,'届く予定と再試行は、まだ分からない。');
cap(10.6,13,'アプリの故障と断定できない。');
ev(3.2,'ok');ev(4.4,'ok');ev(5.6,'ok');ev(7.2,'blip');ev(8.6,'blip');ev(10,'blip');ev(11,'big');

// 9. 演習 2 ③ 決める ---------------------------------------------------
const cpT2=K.tree({nodes:[
  {id:'q0',kind:'q',label:'まだ期限内？',x:330,y:170,w:230},
  {id:'a0',kind:'a',label:['この 1 件では','当てはまらない'],x:130,y:370,col:DIM,w:190},
  {id:'a1',kind:'a',label:['端末到達予定と','再試行'],x:520,y:370,col:GOLD,w:220}],
 edges:[{from:'q0',to:'a0',label:'いいえ'},{from:'q0',to:'a1',label:'はい'}]});
scene(14,'演習 2 ③ 次に取る 1 つの証拠',TAG,(u,d,t)=>{
  K.bg('paper',t);
  cpBeat(2,2,'API 受付は成功、車両は圏外');
  cpT2.draw(u,1,{path:['q0','a1'],k:seg(u,3.4,6.2)*1});
  pill('次に取る証拠',520,472,GOLD,{size:20,a:seg(u,6.4,7)});
  const m=seg(u,6.6,7.6);
  K.clock(960,250,{s:1.5,label:'有効期限',sub:'待てる時間',h:10.5+.5*seg(u,7,13),a:m});
  K.mail(960,480,{s:1.2,label:'Pending',a:m,dot:true});
  pill('必要なら、業務の期限を短く設計',700,590,GOLD,{size:20,a:seg(u,10.5,11.3)});
  cpThink(u,.8,3.2,1,648);
  cpNote();
},'cool');
cap(.5,3.8,'次に取る証拠は、どれか。');
cap(4.2,9.8,'期限内なら、端末への到達予定と、再試行を確認する。');
cap(10.2,13.8,'必要なら、業務の期限を短く設計する。');
ev(3.8,'tick');ev(5.8,'ok');ev(7.2,'blip');ev(10.6,'tick');

// 10. 言い切らない ------------------------------------------------------
scene(13,'言い切らない',TAG,(u,d,t)=>{
  K.bg('grid',t);
  txt('2 題とも、言い切らなかったこと',640,56,30,INK,{w:900,a:seg(u,0,.7)});
  const [L,R]=K.split(seg(u,.4,1),{lt:'演習 1',rt:'演習 2',lc:BLUE,rc:GREEN,y0:96,y1:622});
  const Cx=[L[0]+L[2]/2,R[0]+R[2]/2];
  const T=[['ベンダーが全 profile を','誤生成した','Output は全件、通信は 0 件'],['PF の受付成功だけで','TCU アプリの故障','API 受付は成功、車両は圏外']];
  T.forEach((s,i)=>{
    const a0=seg(u,1.6+i*.8,2.4+i*.8);
    K.doc(Cx[i],250,{s:1.3,lines:3,a:a0,col:i?GREEN:BLUE});
    txt(s[0],Cx[i],362,22,INK,{w:700,a:a0});txt(s[1],Cx[i],394,22,INK,{w:700,a:a0});
    const w=Math.max(tw(s[0],22,700),tw(s[1],22,700))+20;
    line(Cx[i]-w/2,394,Cx[i]+w/2,394,RED,3,{a:seg(u,5+i*1,5.8+i*1),glow:RED});
    K.stamp('断定できない',Cx[i],480,RED,seg(u,6+i*1,6.6+i*1),{size:28,fade:seg(u,11,12)});
    txt(s[2],Cx[i],580,17,DIM,{w:600,a:a0})});
  pill('分かっていないことを、分かっていないと言う',640,664,GOLD,{size:20,a:seg(u,9,9.8)});
  cpNote('演習の例');
},'tense');
cap(.5,6.2,'2 題とも、言い切らなかったことがある。');
cap(6.6,12.4,'分かっていないことを、分かっていないと言うのも、仕事だ。');
ev(2.2,'tick');ev(3,'tick');ev(6.2,'big');ev(7.2,'big');ev(9.2,'tick');

// 11. AI に渡す：落とし穴 ----------------------------------------------
scene(14,'落とし穴：AI に渡してよいもの',TAG,(u,d,t)=>{
  K.bg('room',t,{dim:.35});
  txt('AI に整理させるなら、照合作業から',640,50,28,INK,{w:900,a:seg(u,0,.7)});
  const L=['目的: 通信障害の次の調査手順を整理する','環境: 国/網/RAT/TCU版を匿名化して記載','時系列: UTC、観測点、要求ID、結果、cause','確認済み: 登録 / AKA / session / IP / DNS / TLS / app ACK','依頼: 確認済みの事実と推測を分離','依頼: 仮説ごとに支持証拠と反証条件を提示','依頼: 次の観測点、依頼先、再試験条件を列挙'];
  K.console(40,100,700,400,L,seg(u,1,8)*L.length,{title:'分析依頼のひな型（匿名化したログ）',col:cpC,t,size:20});
  K.checklist(780,110,460,[{label:'実際の K / OPc',sub:'渡さない',ng:1},{label:'証明書の秘密鍵',sub:'渡さない',ng:1},{label:'API token',sub:'渡さない',ng:1},{label:'顧客識別・位置情報',sub:'渡さない',ng:1}],seg(u,6,9.5)*4,{rowH:62});
  K.shield(1010,440,{s:.9,mark:'lock',a:seg(u,9,9.6)});
  txt('承認されていない AI 環境へは',1010,520,18,INK,{w:700,a:seg(u,9.4,10)});
  pill('AI の説明は、仮説として扱う',640,570,GOLD,{size:21,a:seg(u,10.6,11.3)});
  pill('原典の版と、実際のログで検証する',640,630,GOLD,{size:21,a:seg(u,11.6,12.3)});
},'tense');
cap(.5,6.4,'AI には、匿名化したログの整理を頼める。事実と推測を分けさせる。');
cap(6.6,10.8,'承認のない AI へ、鍵や token は渡さない。');
cap(11,13.8,'説明は仮説。原典とログで確かめる。');
ev(1.4,'tick');ev(6.8,'no');ev(7.6,'no');ev(8.4,'no');ev(9.2,'no');ev(10.7,'tick');

// 12. 一続きで説明する --------------------------------------------------
scene(13,'人に説明できるか',TAG,(u,d,t)=>{
  K.bg('desk',t,{dim:.3});
  txt('人に説明できれば、理解が進んでいる',640,66,32,INK,{w:900,a:seg(u,0,.7)});
  K.steps(640,270,1180,[{label:['誰が','profile を作り'],sub:'作る'},{label:['どこが','番号と鍵を持ち'],sub:'持つ'},{label:['誰が加入を','有効にし'],sub:'有効'},{label:['どこで IP が','割り当たり'],sub:'IP'},{label:['どの境界で','SMS とデータを'],sub:'確認'}],seg(u,1,8)*5,{t,col:cpC});
  const p=seg(u,8.6,9.3);
  K.loupe(880,500,{s:1.5,a:p,label:'迷った所'});
  K.burst(880,500,seg(u,9.2,10),GOLD);
  txt('迷った場所が、次に学ぶ章になる',640,620,28,GOLD,{w:800,a:seg(u,10,10.8)});
},'cool');
cap(.5,6.6,'最後に、一続きで説明してみよう。誰が、どこが、どの境界で。');
cap(7,12.6,'迷った場所が、次に学ぶ章になる。');
ev(2,'tick');ev(3.6,'tick');ev(5.2,'tick');ev(6.8,'tick');ev(8.4,'tick');ev(9.4,'ping');

// 13. まとめ ------------------------------------------------------------
scene(9,'',TAG,(u,d,t)=>{
  K.bg('grid',t);
  K.recap(u,['手もとの証拠を、机に並べる','分かることと、まだ分からないことを分ける','次に取る証拠を、1 つ決める','言い切れないことは、言い切らない'],{col:cpC});
},'bright');
cap(.5,8.5,'並べて、分けて、1 つ決める。言い切れないことは、言い切らない。');

// 14. しめ --------------------------------------------------------------
scene(14,'',TAG,(u,d,t)=>endcard(u,t,'次の一手は、証拠が決める','証拠から次の一手'),'bright');
cap(.5,7.5,'答えを当てるより、どこまで確認済みかを話せるように。');
cap(8,13.5,'次に取る証拠が、言えれば十分だ。');ev(.6,'ding');
