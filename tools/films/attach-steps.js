const TAGA=['ATTACH',TEAL];
const AT={ue:[230,500,'端末','電源を入れる側',GOLD],enb:[470,500,'eNodeB','無線の基地局',TEAL],sgw:[770,500,'S-GW','データの通り道',GOLD2],pgw:[1070,500,'P-GW','IPアドレスの割当',GREEN],mme:[610,250,'MME','全体の指揮者',BLUE],hss:[290,250,'HSS','加入者データ',GREEN],pcrf:[1070,250,'PCRF','ポリシーを決める',GOLD]};
const AL=[['ue','enb','RRC',350,478],['enb','mme','S1-MME',502,372],['mme','hss','S6a',450,232],['mme','sgw','S11',742,372],['enb','sgw','S1-U',620,478],['sgw','pgw','S5/S8',920,478],['pgw','pcrf','Gx',1096,378]];
function atP(...ks){return ks.map(k=>[AT[k][0],AT[k][1]])}
function atMap(on={},a=1,dataOn=0,t=0){
  AL.forEach(l=>{const p=AT[l[0]],q=AT[l[1]];line(p[0],p[1],q[0],q[1],'rgba(147,160,181,.5)',2,{a});txt(l[2],l[3],l[4]-(l[4]>470?16:0),14,DIM,{w:700,a})});
  if(dataOn){const pts=atP('enb','sgw','pgw');line(pts[0][0],pts[0][1],pts[2][0],pts[2][1],GREEN,5,{a:dataOn,glow:GREEN});for(let i=0;i<4;i++){const q=along(pts,((t*.4)+i/4)%1);circ(q[0],q[1],6,'#fff',{a:dataOn,glow:GREEN})}}
  for(const k in AT){const n=AT[k],o=on[k]?1:0;rr(n[0]-80,n[1]-38,160,76,12,{fill:'#0b1730',stroke:n[4],lw:o?3.6:2.2,a,glow:o?n[4]:null});txt(n[2],n[0],n[1]-10,22,INK,{w:900,a});txt(n[3],n[0],n[1]+17,13,n[4],{w:700,a})}
}
function atPk(pts,p,label,col){if(p<=0||p>=1)return;const e=ease(p),q=along(pts,e),q1=along(pts,Math.max(0,e-.03)),q2=along(pts,Math.min(1,e+.03));circ(q[0],q[1],9,col,{glow:col,blur:22});circ(q[0],q[1],4,'#fff');if(Math.abs(q2[0]-q1[0])<Math.abs(q2[1]-q1[1])*.6)pill(label,q[0]-30-(tw(label,17,700)+26)/2,q[1],col,{size:17});else pill(label,q[0],q[1]-64,col,{size:17})}
function atStep(s,col,a=1,y=130){if(a>0)pill(s,640,y,col,{a,size:19})}

scene(6,'',TAGA,(u,d,t)=>{bgPlant(t);const a=seg(u,.5,1.5);
  const N=['要求','認証','NAS','位置','作成','無線','確定'];N.forEach((s,i)=>{const b=seg(u,1.4+i*.4,2+i*.4);const px=190+i*150;circ(px,520,24,TEAL,{stroke:1,lw:3,a:b,glow:TEAL});txt(String(i+1),px,521,22,INK,{w:900,a:b});if(i<6)line(px+28,520,px+122,520,DIM,2,{a:b*.7})});
  title('Attachを一手ずつ','電源を入れてから、データの道ができるまで',a,{y:260,size:76,k:'ATTACH, STEP BY STEP'})},'cool');
cap(1,5.6,'端末の電源を入れる。そこから、データが流れる道ができるまで、網の中で何が起きるのか。');ev(.6,'ding');

scene(11,'Attach ＝ 登録と、データの道を、いっぺんに',TAGA,(u,d,t)=>{bgPlant(t);
  rr(90,250,130,230,18,{fill:'#0b1730',stroke:GOLD,lw:3,a:seg(u,.4,1)});rr(110,280,90,150,6,{fill:'rgba(127,168,245,.18)',a:seg(u,.4,1)});
  const on=seg(u,1.4,2);circ(155,455,12,GOLD,{stroke:1,lw:3,a:on*seg(u,.4,1),glow:GOLD});line(155,445,155,455,GOLD,3,{a:on});txt('電源ON',155,520,17,GOLD,{w:900,a:seg(u,1.4,2)});
  const A=seg(u,2.4,3.2);circ(520,365,70,TEAL,{stroke:1,lw:4,a:A,glow:TEAL});txt('Attach',520,365,26,INK,{w:900,a:A});
  arrow(230,365,440,365,DIM,{a:A,lw:4});
  const c1=seg(u,4,4.8),c2=seg(u,6.2,7);arrow(595,340,770,290,TEAL,{a:c1,lw:4});arrow(595,390,770,440,TEAL,{a:c2,lw:4});
  card(780,220,420,130,GREEN,c1);txt('① 網に登録される',990,262,24,GREEN,{w:900,a:c1});txt('（EMM-REGISTERED）',990,305,18,INK,{w:700,a:c1});
  card(780,390,420,130,GOLD,c2);txt('② デフォルトのデータの道',990,432,23,GOLD,{w:900,a:c2});txt('（IPアドレスつき・デフォルトベアラ）',990,475,17,INK,{w:700,a:c2});
  pill('4Gは「常時接続」が前提。登録とデータ接続を分けていない',640,610,TEAL,{a:seg(u,8,8.6),size:19});pill('5Gでは、二つの手順に分かれる',640,660,GOLD,{a:seg(u,9.4,10),size:18})},'warm');
cap(.5,5.6,'Attachは、電源を入れたあとなどに、端末が網に登録され、同時にデータの道を得る手順だ。');cap(5.9,10.6,'4Gは常時接続を前提に作られた。だから、登録とデータ接続を一度に行う。');ev(1.4,'wake');ev(2.6,'ding');ev(4,'tick');ev(6.2,'tick');

scene(11,'七つの区間',TAGA,(u,d,t)=>{bgPlant(t);
  const C=[['要求','Attach Request','端末 → MME',GOLD],['認証','EPS-AKA','MME ⇄ HSS・端末',BLUE],['NASセキュリティ','Security Mode','MME ⇄ 端末',TEAL],['位置登録','Update-Location','MME ⇄ HSS',GREEN],['セッション作成','Create Session','MME → S-GW → P-GW',GOLD],['無線設定','Initial Context Setup','MME → eNodeB → 端末',BLUE],['経路確定','Modify Bearer','MME → S-GW',GREEN]];
  const pos=Math.min(6,(u-1)/1.1);
  C.forEach((c,i)=>{const px=78+i*162,a=out(seg(u,.4+i*.35,1+i*.35)),lit=pos>=i-.2?1:0;rr(px,230,152,210,12,{fill:'#0b1730',stroke:c[3],lw:lit?3.6:2.2,a,glow:lit?c[3]:null});txt(String(i+1),px+76,275,40,c[3],{w:900,a,glow:lit?c[3]:null});txt(c[0],px+76,332,c[0].length>6?16:20,INK,{w:900,a});txt(c[1],px+76,372,c[1].length>14?12:13,c[3],{w:700,a});txt(c[2],px+76,408,c[2].length>12?12:13,DIM,{w:700,a})});
  const q=1+Math.min(6,(u-1)/1.1);if(u>1)circ(78+(Math.min(6,(u-1)/1.1))*162+76,200,9,GOLD2,{glow:GOLD2});
  pill('全体の指揮者は、MME',640,130,BLUE,{a:seg(u,.6,1.2),size:20});
  pill('HSSへ（S6a）、S-GWへ（S11）、eNodeBへ（S1-MME）と、順に頼んでいく',640,540,GOLD,{a:seg(u,8,8.6),size:18})},'cool');
cap(.5,7.6,'Attachは七つの区間で進む。要求、認証、NASセキュリティ、位置登録、セッション作成、無線設定、経路確定。');cap(7.9,10.6,'MMEが全体を指揮し、三方向に順に依頼を出す。');for(let i=0;i<7;i++)ev(1+i*1.1,'tick');

scene(11,'① 要求 ＝ まだ鍵がないので、平文',TAGA,(u,d,t)=>{bgPlant(t);
  const B=[['端末',150,GOLD],['eNodeB',470,TEAL],['MME',790,BLUE]];B.forEach(b=>box(b[1]-80,100,160,70,b[0],b[2]));line(230,135,390,135,DIM,2);line(550,135,710,135,DIM,2);
  box(70,100,160,70,'端末',GOLD);box(390,100,160,70,'eNodeB',TEAL);box(710,100,160,70,'MME',BLUE);
  if(u>.6&&u<3.4)packet([[150,135],[470,135],[790,135]],seg(u,.6,3.4),'Attach Request',GOLD);
  const a=seg(u,3.2,4);card(110,215,1060,330,GOLD,a);txt('Attach Requestの主な中身',640,250,22,GOLD,{w:900,a});
  const R=[['EPS attach type','どの種類のAttachか（通常、CSFB・SMS用、緊急）'],['EPS mobile identity','IMSI（初回）か、古いGUTI。後の手順が変わる'],['UE network capability','対応する暗号・完全性のアルゴリズム'],['ESM message container','PDN接続の要求（PDNタイプ、APN〈省略可〉など）'],['Last visited registered TAI','前回登録したTAI。MMEがTAI listを決める手がかり']];
  R.forEach((r,i)=>{const b=seg(u,3.8+i*.7,4.3+i*.7),y=300+i*47;txt(r[0],150,y,18,GOLD2,{al:'left',w:900,a:b});txt(r[1],470,y,18,INK,{al:'left',w:700,a:b})});
  pill('この時点では暗号化していない。初回のIMSIも、そのまま空中を流れる',640,600,RED,{a:seg(u,8.2,8.8),size:18});pill('4Gの既知の弱点。5Gでは秘匿する',640,650,GOLD,{a:seg(u,9.4,10),size:17})},'tense');
cap(.5,6.4,'まず端末が、MMEにAttach Requestを送る。この時点では、まだNASのセキュリティがない。');cap(6.7,10.6,'だからメッセージは平文だ。初回のIMSIも隠せない。これが4Gの弱点になる。');ev(.6,'whoosh');ev(3.4,'ok');ev(8.2,'alarm');

scene(15,'② 認証 ・ ③ NASセキュリティ',TAGA,(u,d,t)=>{bgPlant(t);
  const on={mme:1,hss:u<5,ue:u>5};atMap(on,1,0,t);
  atStep(u<5.2?'② 認証：お互いが正しい相手かを確かめる（EPS-AKA）':u<11.4?'② 端末がUSIMで確かめ、MMEが照合する':'③ NASセキュリティを始める',u<11.4?BLUE:TEAL,seg(u,.4,1));
  if(u>.6&&u<2.6)atPk(atP('mme','hss'),seg(u,.6,2.6),'認証情報の要求',GOLD);
  if(u>2.8&&u<4.8)atPk(atP('hss','mme'),seg(u,2.8,4.8),'認証ベクトル',BLUE);
  if(u>5.2&&u<7.8)atPk(atP('mme','enb','ue'),seg(u,5.2,7.8),'RAND・AUTN',GOLD);
  if(u>8.4&&u<11)atPk(atP('ue','enb','mme'),seg(u,8.4,11),'RES',GREEN);
  if(u>7.8&&u<8.4)txt('USIMで検証',230,570,16,GOLD,{w:900});
  if(u>11&&u<11.8)check(610,300,34,GREEN,seg(u,11,11.4));
  if(u>11.8&&u<14.2)atPk(atP('mme','enb','ue'),seg(u,11.8,14.2),'Security Mode Command',TEAL);
  if(u>13.4){lockIcon(230,575,34,TEAL,seg(u,13.4,14));lockIcon(735,250,30,TEAL,seg(u,13.4,14))}
  pill('MMEはRESとXRESを照らし合わせる',640,610,GREEN,{a:seg(u,11,11.6)*(u<13.4?1:0),size:18});
  pill('新しい鍵で守られた、最初のメッセージ',640,610,TEAL,{a:seg(u,13.4,14),size:18})},'tense');
cap(.5,7.8,'MMEはHSSから認証ベクトルを受けとり、端末にRANDとAUTNを送る。');cap(8.1,11.6,'端末はUSIMで確かめてRESを返し、MMEがXRESと照合する。');cap(11.9,14.6,'成功すると、Security Mode Commandで、以降のやり取りが暗号化と完全性保護に入る。');ev(.6,'whoosh');ev(2.8,'whoosh');ev(5.2,'whoosh');ev(8.4,'whoosh');ev(11,'ok');ev(11.8,'whoosh');ev(13.6,'ding');

scene(15,'④ 位置登録 ・ ⑤ セッション作成',TAGA,(u,d,t)=>{bgPlant(t);
  const on={mme:1,hss:u<5,sgw:u>5&&u<13.6,pgw:u>7.4&&u<13.6,pcrf:u>8.8&&u<11};atMap(on,1,0,t);
  atStep(u<5?'④ 位置登録：HSSに、登録先を知らせる':'⑤ セッション作成：S-GWとP-GWに、道と住所を用意させる',u<5?GREEN:GOLD,seg(u,.4,1));
  if(u>.6&&u<2.4)atPk(atP('mme','hss'),seg(u,.6,2.4),'Update-Location',GOLD);
  if(u>2.6&&u<4.6)atPk(atP('hss','mme'),seg(u,2.6,4.6),'加入データ',GREEN);
  if(u>4.4&&u<5)pill('要求したAPNは、契約の一覧にあるか',770,330,GREEN,{a:seg(u,4.4,4.7),size:16});
  if(u>5.2&&u<7)atPk(atP('mme','sgw'),seg(u,5.2,7),'Create Session Request',GOLD);
  if(u>7.1&&u<8.8)atPk(atP('sgw','pgw'),seg(u,7.1,8.8),'Create Session Request',GOLD);
  if(u>8.9&&u<10.3)atPk(atP('pgw','pcrf'),seg(u,8.9,10.3),'ポリシーを照会',BLUE);
  if(u>10.4&&u<11.6)atPk(atP('pcrf','pgw'),seg(u,10.4,11.6),'ポリシー',BLUE);
  if(u>11.6){const b=seg(u,11.6,12.2);rr(980,552,180,36,18,{fill:'rgba(6,12,24,.92)',stroke:GREEN,lw:2,a:b});txt('IPアドレスを割当',1070,570,16,GREEN,{w:900,a:b})}
  if(u>12.2&&u<14.6)atPk(atP('pgw','sgw','mme'),seg(u,12.2,14.6),'Create Session Response',GREEN);
  pill('道の両端の宛先札（TEID）は、受け取る側が割り当てて、交換する',640,630,TEAL,{a:seg(u,6,6.6),size:17});
  if(u>8)pill('はじめのRequestは、相手の札をまだ知らない。TEIDは0',640,672,GOLD,{a:seg(u,8,8.6),size:16})},'road');
cap(.5,4.8,'MMEはHSSに、この端末の登録先が自分になったと知らせ、契約の内容を受けとる。');cap(5.1,10.3,'次にDNSでS-GWとP-GWを選び、作成を依頼する。P-GWはPCRFからポリシーを取る。');cap(10.5,14.6,'P-GWがIPアドレスを割り当て、応答は逆の順に戻る。');ev(.6,'whoosh');ev(2.6,'whoosh');ev(5.2,'whoosh');ev(7.1,'whoosh');ev(8.9,'whoosh');ev(11.6,'ok');ev(12.2,'whoosh');

scene(14,'⑥ 無線設定 ・ ⑦ 経路確定',TAGA,(u,d,t)=>{bgPlant(t);
  const on={mme:1,enb:u>.6&&u<9,ue:u>2.6&&u<9,sgw:u>9.6};atMap(on,1,u>12?seg(u,12,12.6):0,t);
  atStep(u<9.4?'⑥ 無線設定：eNodeBと端末に、無線の道とセキュリティを設定':'⑦ 経路確定：下りの道を完成させる',u<9.4?BLUE:GREEN,seg(u,.4,1));
  if(u>.6&&u<2.4)atPk(atP('mme','enb'),seg(u,.6,2.4),'Initial Context Setup Request',GOLD);
  if(u>2.6&&u<4.4)atPk(atP('enb','ue'),seg(u,2.6,4.4),'再設定＋Attach Accept',TEAL);
  if(u>4.6&&u<5.8)atPk(atP('ue','enb'),seg(u,4.6,5.8),'設定完了',GREEN);
  if(u>6&&u<7.6)atPk(atP('enb','mme'),seg(u,6,7.6),'Initial Context Setup Response',BLUE);
  if(u>7.4&&u<9.4)atPk(atP('ue','enb','mme'),seg(u,7.4,9.4),'Attach Complete',GREEN);
  if(u>9.4&&u<10)check(610,300,34,GREEN,seg(u,9.4,9.8));
  if(u>10&&u<11.8)atPk(atP('mme','sgw'),seg(u,10,11.8),'Modify Bearer Request',GOLD);
  pill('Attach Acceptは、この中に入って届く',640,610,GOLD,{a:seg(u,2.6,3.2)*(u<5?1:0),size:18});
  pill('この二つがそろってから、Modify Bearer',640,610,TEAL,{a:seg(u,9,9.6)*(u<11.8?1:0),size:18});
  pill('S-GWが、下りデータをeNodeBへ送れるようになった',640,610,GREEN,{a:seg(u,12.4,13),size:18})},'bright');
cap(.5,6,'MMEは、Attach Acceptを入れた設定依頼を、eNodeBへ渡す。eNodeBは端末に無線の設定を送る。');cap(6.3,10.3,'eNodeBの返事と、端末のAttach Complete。二つがそろったところで、');cap(10.4,13.6,'MMEがS-GWにeNodeBの宛先を伝える。ここで、道が完成する。');ev(.6,'whoosh');ev(2.6,'whoosh');ev(6,'whoosh');ev(7.4,'whoosh');ev(9.4,'ok');ev(10,'whoosh');ev(12.4,'up');

scene(11,'止まった所を見分ける',TAGA,(u,d,t)=>{bgPlant(t);
  const C=['要求','認証','NAS','位置登録','作成','無線設定','確定'],K=[
   {stop:1,sym:'Authentication-Informationが失敗応答',chk:'HSSに加入者がいるか。認証データを用意できているか',col:BLUE},
   {stop:4,sym:'Create Session Responseが、受理（16）以外',chk:'Cause値、DNSの解決、P-GWのアドレスプール、Gxの応答',col:GOLD},
   {stop:6,sym:'Attach Acceptは出たが、Attach Completeが来ない',chk:'RRC再設定の失敗、無線品質、端末側の拒否',col:RED}];
  const k=Math.max(0,Math.min(2,Math.floor((u-.2)/3.5))),lu=u-.2-k*3.5,c=K[k],pos=c.stop*out(seg(lu,.2,1.5)),hit=lu>1.5;
  pill('最後に成功したメッセージが、止まった区間を教える',640,100,GOLD,{a:seg(u,.3,.9),size:19});
  C.forEach((s,i)=>{const px=78+i*162,bad=hit&&i===c.stop,ok=i<c.stop&&pos>=i-.05||(hit&&i<c.stop);const col=bad?RED:ok?GREEN:DIM;rr(px,170,152,80,12,{fill:'#0b1730',stroke:col,lw:bad?4:2.4,glow:bad?RED:null});txt(String(i+1),px+28,210,30,col,{w:900});txt(s,px+92,210,s.length>3?16:20,INK,{w:900})});
  const q=along([[78+76,150],[78+6*162+76,150]],pos/6);circ(q[0],q[1],9,GOLD2,{glow:GOLD2});
  if(hit){const a=seg(lu,1.5,2);card(120,300,1040,200,c.col,a);txt('症状',200,345,18,c.col,{w:900,a,al:'left'});txt(c.sym,320,345,22,INK,{w:900,a,al:'left'});txt('まず疑う所',200,420,18,c.col,{w:900,a,al:'left'});txt(c.chk,320,420,20,INK,{w:700,a,al:'left'});txt('×',1110,345,40,RED,{w:900,a})}
  pill('原因値は一部。全体は、TS 24.301、29.272、29.274 を見る',640,600,TEAL,{a:seg(u,9,9.6),size:17})},'tense');
cap(.3,3.6,'失敗したときは、最後に成功したメッセージを探す。たとえば認証の失敗応答なら、HSSの側を見る。');cap(3.8,7.2,'セッション作成が受理されないなら、DNS、アドレスプール、PCRFの応答を見る。');cap(7.4,10.6,'Acceptは出たがCompleteが来ないなら、無線の再設定や端末側の拒否を疑う。');ev(1.6,'no');ev(5.1,'no');ev(8.6,'no');

scene(11,'取り違えやすい点',TAGA,(u,d,t)=>{bgPlant(t);
  const C=[['Attach Acceptが見えない',['NASだが、運ぶのはS1APの','Initial Context Setup Request。NAS-PDUの中を探す'],GOLD],['Modify Bearerを送る条件',['Initial Context Setup ResponseとAttach Completeが','そろってから。欠けると、下りデータが溜まる'],TEAL],['認証は毎回とはかぎらない',['GUTIで再Attachし、有効なセキュリティコンテキストが','あれば、MMEは認証を省略できる'],BLUE],['TEIDだけで絞り込まない',['最初のGTPv2-CのTEIDは0。','IMSIやSequence Numberでも絞る'],GREEN]];
  C.forEach((c,i)=>{const a=out(seg(u,.6+i*2,1.3+i*2)),px=60+(i%2)*600,py=130+Math.floor(i/2)*200;card(px,py,560,170,c[2],a);txt(c[0],px+30,py+42,25,c[2],{al:'left',w:900,a});c[1].forEach((s,j)=>txt(s,px+30,py+92+j*30,17,INK,{al:'left',w:700,a}))});
  txt('5Gでは、登録とセッション作成の、二つの手順に分かれる',640,580,22,INK,{w:900,a:seg(u,9,9.8),glow:GOLD})},'road');
cap(.5,5.4,'Acceptが見えないときは、S1APの中を探す。Modify Bearerは、二つの知らせがそろってから送られる。');cap(5.7,10.6,'認証は省略されることがある。TEIDで絞ると、TEID 0の最初のメッセージを取りこぼす。');for(let i=0;i<4;i++)ev(.6+i*2,'tick');

scene(14,'',TAGA,(u,d,t)=>{endcard(u,t,'一手ずつ追えば、止まった所が見える。','Attach：電源を入れてから、データの道ができるまで')},'bright');
cap(.8,6.5,'七つの区間を順に追えば、つながるまでの道すじが、そのまま見えてくる。');ev(2,'big');
