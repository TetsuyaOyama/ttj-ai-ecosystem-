const TAGS=['5G CORE ・ SBA',BLUE];
function sbN(px,py,label,sub,col,a=1,o={}){const w=o.w||150,h=o.h||66;rr(px-w/2,py-h/2,w,h,12,{fill:'#0b1730',stroke:col,lw:o.on?3.6:2.4,a,glow:o.on?col:null});txt(label,px,py-(sub?10:0),o.size||22,INK,{w:900,a});if(sub)txt(sub,px,py+17,13,col,{w:700,a})}
function sbPk(pts,p,label,col,o={}){if(p<=0||p>=1)return;const e=ease(p),q=along(pts,e);circ(q[0],q[1],9,col,{glow:col,blur:22});circ(q[0],q[1],4,'#fff');const dy=o.dy??-54,dx=o.dx??0;pill(label,q[0]+dx,q[1]+dy,col,{size:o.size||17})}

scene(6,'',TAGS,(u,d,t)=>{bgPlant(t);const a=seg(u,.5,1.5);
  rr(160,520,960,34,17,{fill:BLUE,a:a*.18});rr(160,520,960,34,17,{stroke:BLUE,lw:2.5,a,glow:BLUE,blur:10});
  const TN=['AMF','SMF','UDM','PCF'];[250,480,710,940].forEach((px,i)=>{const b=seg(u,1.2+i*.3,1.8+i*.3);line(px+(i<2?0:30),520,px+(i<2?0:30),470,BLUE,3,{a:b});rr(px-55+(i<2?0:30),410,110,60,10,{fill:'#0b1730',stroke:[GOLD,TEAL,GREEN,GOLD][i],lw:2.4,a:b});txt(TN[i],px+(i<2?0:30),440,19,INK,{w:900,a:b})});
  for(let i=0;i<4;i++){const q=along([[160,537],[1120,537]],((t*.3)+i/4)%1);circ(q[0],q[1],6,'#fff',{a:a,glow:BLUE})}
  title('5Gコアの考え方','機能を部品にして、たがいに呼び合う',a,{y:240,size:76,k:'HOW THE 5G CORE IS BUILT'})},'cool');
cap(1,5.6,'4Gの網は、装置と装置を、決まった線でつないでいた。5Gのコアは、考え方を変えた。');ev(.6,'ding');

scene(12,'4G ＝ 点と点のインタフェース',TAGS,(u,d,t)=>{bgPlant(t);
  const P={mme:[500,380,'MME',BLUE],hss:[220,380,'HSS',GREEN],sgw:[780,380,'S-GW',GOLD2],pgw:[1060,380,'P-GW',GREEN],pcrf:[1060,190,'PCRF',GOLD]};
  const L=[['mme','hss','S6a','Diameter',1.4],['mme','sgw','S11','GTPv2-C',3.2],['pgw','pcrf','Gx','Diameter',5]];
  L.forEach(l=>{const a=seg(u,l[4],l[4]+.8),p=P[l[0]],q=P[l[1]];line(p[0],p[1],q[0],q[1],GOLD,3,{a});const mx=(p[0]+q[0])/2,my=(p[1]+q[1])/2;txt(l[2],mx+(l[0]==='pgw'?-46:0),my+(l[0]==='pgw'?0:-50),20,GOLD,{w:900,a});txt(l[3],mx+(l[0]==='pgw'?-46:0),my+(l[0]==='pgw'?26:-26),15,INK,{w:700,a})});
  for(const k in P){const n=P[k];sbN(n[0],n[1],n[2],'',n[3],seg(u,.2,.8),{w:130})}
  const nw=seg(u,7.4,8.2);if(nw>0){rr(580,120,200,60,12,{fill:'#0b1730',stroke:RED,lw:2.5,a:nw});txt('新しい機能',680,150,20,RED,{w:900,a:nw});const b=seg(u,8.6,9.6);line(630,180,520,348,RED,3,{a:b,dash:[8,6]});line(780,150,995,190,RED,3,{a:b,dash:[8,6]});line(700,180,770,348,RED,3,{a:b,dash:[8,6]});txt('？',560,255,30,RED,{w:900,a:b});txt('？',890,150,30,RED,{w:900,a:b})}
  pill('ノードの組ごとに、専用のインタフェースとプロトコル',640,560,GOLD,{a:seg(u,5.6,6.2),size:19});pill('機能を足すたびに、新しい線とメッセージを、規格に書き足す',640,612,RED,{a:seg(u,9.8,10.4),size:18})},'road');
cap(.5,6.4,'4Gは、ノードの組ごとに専用の線があった。MMEとHSSはS6a、MMEとS-GWはS11、P-GWとPCRFはGx。');cap(6.7,11.6,'新しい機能を足すたびに、新しいインタフェースとメッセージを、規格に書き足す必要があった。');ev(1.4,'tick');ev(3.2,'tick');ev(5,'tick');ev(8.6,'no');

scene(12,'5G ＝ 共通の面に、つながる',TAGS,(u,d,t)=>{bgPlant(t);
  const T=[['AMF',160],['SMF',400],['UDM',640],['AUSF',880],['PCF',1120]],Bm=[['NRF',400],['NSSF',640]];
  const ba=seg(u,.4,1.2);rr(80,300,1120,44,22,{fill:BLUE,a:ba*.2});rr(80,300,1120,44,22,{stroke:BLUE,lw:3,a:ba,glow:BLUE,blur:12});txt('共通の面 ＝ SBI（HTTP/2 ・ JSON）',640,322,20,BLUE,{w:900,a:ba});
  T.forEach((n,i)=>{const a=seg(u,1.2+i*.4,1.8+i*.4);line(n[1],203,n[1],300,BLUE,3,{a});sbN(n[1],170,n[0],'',[GOLD,TEAL,GREEN,GOLD2,GOLD][i],a,{w:140,on:u>7&&u<9.6&&(i<2)})});
  Bm.forEach((n,i)=>{const a=seg(u,3.2+i*.4,3.8+i*.4);line(n[1],344,n[1],437,BLUE,3,{a});sbN(n[1],470,n[0],'',[BLUE,TEAL][i],a,{w:140})});
  const sp=seg(u,6,10);if(u>6&&u<10)sbPk([[160,203],[160,322],[400,322],[400,203]],sp,'サービスを呼ぶ',GOLD,{dy:48});
  const nw=seg(u,10,10.8);if(nw>0){rr(335,92,130,34,17,{fill:'#0b1730',stroke:GREEN,lw:2.5,a:nw,glow:GREEN});txt('＋ 新しいサービス',400,109,15,GREEN,{w:900,a:nw})}
  pill('どのNFも、同じ面につながる',640,70,BLUE,{a:seg(u,.6,1.2),size:19});
  pill('認可されたNFなら、誰でもサービスを呼べる',640,560,GOLD,{a:seg(u,6.6,7.2),size:19});pill('機能を足すときは、既存のNFに、サービスを足す',640,612,GREEN,{a:seg(u,10.4,11),size:18})},'cool');
cap(.5,6,'5Gでは、制御の機能をNFという部品に分けた。どの部品も、共通の面につながる。');cap(6.3,11.6,'その面を、SBIと呼ぶ。認可されたNFなら、ほかのNFのサービスを呼べる。機能を足すのも、サービスを足すだけだ。');for(let i=0;i<5;i++)ev(1.2+i*.4,'tick');ev(6,'whoosh');ev(10,'ok');

scene(11,'サービスと、呼ぶ側・提供する側',TAGS,(u,d,t)=>{bgPlant(t);
  const parts=[['Nsmf',GOLD,'NFの名前'],['_PDUSession',TEAL,'サービスの名前'],['_CreateSMContext',BLUE,'操作の名前']];let px=250;const w=parts.map(p=>tw(p[0],26,900));
  const tot=w[0]+w[1]+w[2]+tw('_CreateSMContext',26,900);let cx=640-(tw('Nsmf_PDUSession_CreateSMContext',26,900))/2;
  parts.forEach((p,i)=>{const a=seg(u,.4+i*.8,1+i*.8),ww=tw(p[0],26,900);txt(p[0],cx,130,26,p[1],{al:'left',w:900,a});line(cx,150,cx+ww,150,p[1],3,{a});txt(p[2],cx+ww/2,178,15,p[1],{w:700,a});cx+=ww});
  const sw=u>6.4;sbN(190,330,'AMF','窓口',GOLD,1,{w:200,h:100,on:!sw});sbN(1090,330,'SMF','セッションの司令塔',TEAL,1,{w:200,h:100,on:sw});
  arrow(300,300,980,300,GOLD,{a:seg(u,3,3.6),lw:4});arrow(980,370,300,370,TEAL,{a:seg(u,6.4,7),lw:4});
  pill('Nsmf_PDUSession_CreateSMContext',640,270,GOLD,{a:seg(u,3,3.6),size:17});pill('Namf_Communication_N1N2MessageTransfer',640,400,TEAL,{a:seg(u,6.4,7),size:16});
  const r1=seg(u,3.8,4.4)*(sw?0:1),r2=seg(u,7.2,7.8);pill('呼ぶ側 ＝ コンシューマ',190,420,GOLD,{a:r1,size:15});pill('提供する側 ＝ プロデューサ',1090,420,TEAL,{a:r1,size:15});
  pill('提供する側 ＝ プロデューサ',190,420,GOLD,{a:r2,size:15});pill('呼ぶ側 ＝ コンシューマ',1090,420,TEAL,{a:r2,size:15});
  pill('同じNFでも、サービスによって、立場が入れ替わる',640,540,BLUE,{a:seg(u,8,8.6),size:19});pill('やり取りの型は、要求／応答と、購読／通知の2つ',640,592,GREEN,{a:seg(u,9.4,10),size:18})},'warm');
cap(.5,3.8,'サービスの操作の名前は、NFの名前、サービス、操作の順に書く。');cap(4,8.2,'AMFは、SMFの操作を呼ぶ。ところが逆に、SMFはAMFのサービスを呼ぶ。');cap(8.4,10.6,'同じNFでも、サービスによって、呼ぶ側と提供する側が入れ替わる。');ev(.4,'tick');ev(1.2,'tick');ev(2,'tick');ev(3,'whoosh');ev(6.4,'whoosh');

scene(10,'SBAの対象は、制御のNFどうしだけ',TAGS,(u,d,t)=>{bgPlant(t);
  const ba=seg(u,.2,.8);rr(300,100,700,34,17,{fill:BLUE,a:ba*.2});rr(300,100,700,34,17,{stroke:BLUE,lw:3,a:ba,glow:BLUE,blur:10});txt('SBI（HTTP/2）',650,118,16,BLUE,{w:900,a:ba});
  line(430,134,430,238,BLUE,3,{a:ba});line(880,134,880,238,BLUE,3,{a:ba});
  const G=GOLD,al=seg(u,2,2.6);
  const D=(pts,col,a)=>{for(let i=0;i<pts.length-1;i++)line(pts[i][0],pts[i][1],pts[i+1][0],pts[i+1][1],col,3,{a,dash:[9,7]})};
  D([[130,450],[130,270],[345,270]],G,seg(u,2,2.6));D([[430,303],[430,447]],G,seg(u,3.2,3.8));D([[880,303],[880,447]],G,seg(u,4.4,5));D([[490,480],[815,480]],G,seg(u,5.6,6.2));D([[945,480],[1090,480]],G,seg(u,6.2,6.8));line(190,480,360,480,DIM,2);
  txt('N1（NAS）',240,248,16,G,{w:900,a:seg(u,2,2.6)});txt('N2（NGAP）',500,375,16,G,{w:900,a:seg(u,3.2,3.8)});txt('N4（PFCP）',955,375,16,G,{w:900,a:seg(u,4.4,5)});txt('N3（GTP-U）',655,458,16,G,{w:900,a:seg(u,5.6,6.2)});txt('N9',1018,458,16,G,{w:900,a:seg(u,6.2,6.8)});
  sbN(430,270,'AMF','窓口',GOLD,1,{w:170});sbN(880,270,'SMF','司令塔',TEAL,1,{w:170});sbN(130,480,'端末','',DIM,1,{w:120});sbN(430,480,'gNB','',TEAL,1,{w:130});sbN(880,480,'UPF','',GREEN,1,{w:130});sbN(1160,480,'UPF','',GREEN,1,{w:110});
  pill('HTTP/2になったのは、コアの中の、制御のNFどうしだけ',640,590,BLUE,{a:seg(u,1,1.6),size:19});pill('SBIの外は、従来どおりの専用プロトコル',640,640,GOLD,{a:seg(u,7.4,8),size:19})},'road');
cap(.5,6.4,'ただし、SBAの対象は制御のNFどうしだけだ。端末とAMFのN1はNAS、gNBとAMFのN2はNGAP。');cap(6.7,9.6,'SMFとUPFのN4はPFCP。ユーザーデータのN3とN9は、GTP-Uのままだ。');ev(.2,'tick');ev(2,'tick');ev(3.2,'tick');ev(4.4,'tick');ev(5.6,'tick');ev(7.4,'ok');

scene(12,'SBIの通信 ＝ HTTP/2とJSON',TAGS,(u,d,t)=>{bgPlant(t);
  const U=[['https://smf.example',GOLD,'apiRoot'],['/nsmf-pdusession',TEAL,'apiName'],['/v1',GREEN,'apiVersion'],['/sm-contexts',BLUE,'リソースのパス']];let tot=0;U.forEach(p=>tot+=tw(p[0],24,900));let cx=640-tot/2;
  U.forEach((p,i)=>{const a=seg(u,.4+i*.6,1+i*.6),ww=tw(p[0],24,900);txt(p[0],cx,100,24,p[1],{al:'left',w:900,a});line(cx,120,cx+ww,120,p[1],3,{a});txt(p[2],cx+ww/2,i%2?172:146,15,p[1],{w:700,a});cx+=ww});
  sbN(170,300,'AMF','',GOLD,1,{w:170,h:90});sbN(1110,300,'SMF','',TEAL,1,{w:170,h:90});line(255,300,1025,300,DIM,2);
  if(u>3.4&&u<6)sbPk([[255,300],[1025,300]],seg(u,3.4,6),'POST …/sm-contexts',GOLD,{dy:-48});
  if(u>6.4&&u<8.8)sbPk([[1025,300],[255,300]],seg(u,6.4,8.8),'201 Created ・ Location',GREEN,{dy:48});
  const M=[['GET','参照',DIM],['POST','作成・操作',GOLD],['PUT','登録・置換',TEAL],['PATCH','一部の更新',BLUE],['DELETE','削除',RED]];
  M.forEach((m,i)=>{const a=seg(u,1.8+i*.3,2.4+i*.3),px=70+i*226;rr(px,410,206,80,12,{fill:'#0b1730',stroke:m[2],lw:2.4,a});txt(m[0],px+103,438,24,m[2],{w:900,a});txt(m[1],px+103,470,16,INK,{w:700,a})});
  pill('成功は200台。作ったら201で、新しいURIが届く',640,550,GREEN,{a:seg(u,8.8,9.4),size:18});pill('503や429は、再試行や、別のインスタンスへ切り替える合図',640,602,GOLD,{a:seg(u,10,10.6),size:18})},'cool');
cap(.5,3.4,'SBIは、HTTP/2の上で、JSONを運ぶ。宛先は、いつもこの形のURIで表す。');cap(3.7,8.8,'何をするかは、メソッドとパスで表す。たとえばPOSTで、セッションの文脈を作らせる。');cap(9,11.6,'結果は、ステータスコードで返る。201は作成、503や429は再試行の合図だ。');ev(.4,'tick');ev(1.8,'tick');ev(3.4,'whoosh');ev(6.4,'ok');

scene(17,'NRF ＝ 登録、発見、呼び出し',TAGS,(u,d,t)=>{bgPlant(t);
  const P={nrf:[640,170,'NRF','NFの登録簿',BLUE],smf:[170,480,'SMF','提供する側',TEAL],amf:[1110,480,'AMF','呼ぶ側',GOLD]};
  const lk=(a,b)=>line(P[a][0],P[a][1],P[b][0],P[b][1],'rgba(147,160,181,.45)',2);lk('smf','nrf');lk('amf','nrf');lk('amf','smf');
  for(const k in P){const n=P[k];sbN(n[0],n[1],n[2],n[3],n[4],1,{w:170,h:78})}
  const st=u<6?['① 登録：SMFが、自分をNRFに置く',TEAL]:u<12?['② 発見：AMFが、条件を渡して探す',GOLD]:['③ 呼び出し：見つけた相手を呼ぶ',GREEN];pill(st[0],640,64,st[1],{size:19});
  if(u>.6&&u<2.6)sbPk([[170,480],[640,170]],seg(u,.6,2.6),'NFRegister（PUT）',TEAL,{dx:-70,dy:0});
  const c=seg(u,2.8,3.4)*(1-seg(u,6,6.6));if(c>0){card(420,250,440,160,TEAL,c);txt('NFプロファイル',640,278,19,TEAL,{w:900,a:c});['どんなNFか：nfType、S-NSSAI、DNN','どこにいるか：fqdn、IPアドレス','何を提供するか：nfServices','選ぶ手がかり：locality、priority、load'].forEach((s,i)=>txt(s,445,312+i*26,15,INK,{al:'left',w:700,a:c*seg(u,3.2+i*.5,3.7+i*.5)}))}
  if(u>6.8&&u<9)sbPk([[1110,480],[640,170]],seg(u,6.8,9),'NFDiscovery（GET）',GOLD,{dx:70,dy:0});
  pill('条件：NFの種別、サービス名、S-NSSAI、DNN',640,330,GOLD,{a:seg(u,7.2,7.8)*(1-seg(u,11.4,12)),size:16});
  if(u>9.4&&u<11.6)sbPk([[640,170],[1110,480]],seg(u,9.4,11.6),'合うNFの一覧',GREEN,{dx:-30,dy:60});
  if(u>12.2&&u<14)sbPk([[1110,480],[170,480]],seg(u,12.2,14),'POST CreateSMContext',GOLD,{dy:-54});
  if(u>14.2&&u<15.6)sbPk([[170,480],[1110,480]],seg(u,14.2,15.6),'201 Created',GREEN,{dy:64});
  pill('NRFは、5Gコアの電話帳。止まると、新しく探す操作が困る',640,600,BLUE,{a:seg(u,15.4,16),size:18})},'road');
cap(.5,5.8,'SMFは、NFプロファイルをNRFに登録する。どんなNFか、どこにいるか、何を提供するかを載せる。');cap(6.1,11.8,'AMFは、NRFに条件を渡して探す。合うNFのプロファイルの一覧が返ってくる。');cap(12,16.6,'AMFは、見つけたSMFを呼ぶ。成功すると、201 Createdが返る。');ev(.6,'whoosh');ev(2.8,'ok');ev(6.8,'whoosh');ev(9.4,'whoosh');ev(12.2,'whoosh');ev(14.2,'ok');

scene(10,'直接か、SCP経由か',TAGS,(u,d,t)=>{bgPlant(t);
  txt('直接通信',640,130,22,TEAL,{w:900,a:seg(u,.3,.9)});sbN(190,210,'AMF','コンシューマ',GOLD,seg(u,.3,.9),{w:170,h:78});sbN(1090,210,'SMF','プロデューサ',TEAL,seg(u,.3,.9),{w:170,h:78});
  const a1=seg(u,.8,1.4);line(275,210,1005,210,TEAL,3,{a:a1});for(let i=0;i<4;i++){const q=along([[275,210],[1005,210]],((t*.35)+i/4)%1);circ(q[0],q[1],6,'#fff',{a:a1,glow:TEAL})}
  const b=seg(u,3.4,4);txt('間接通信',640,310,22,GOLD,{w:900,a:b});sbN(190,390,'AMF','コンシューマ',GOLD,b,{w:170,h:78});sbN(640,390,'SCP','中継役',BLUE,b,{w:170,h:78,on:u>5});sbN(1090,390,'SMF','プロデューサ',TEAL,b,{w:170,h:78});
  line(275,390,555,390,GOLD,3,{a:b});line(725,390,1005,390,GOLD,3,{a:b});if(b>.9)for(let i=0;i<4;i++){const q=along([[275,390],[1005,390]],((t*.35)+i/4)%1);circ(q[0],q[1],6,'#fff',{glow:GOLD})}
  const c=seg(u,5.2,5.8);txt('選択 ・ 再試行 ・ 負荷分散 ・ 障害時の切替',640,470,17,BLUE,{w:900,a:c});
  pill('相手の選び方と、再試行を、SCPに任せられる',640,540,BLUE,{a:seg(u,5.8,6.4),size:18});pill('その代わり、経路にSCPが加わる。トレースを取る場所が変わる',640,592,RED,{a:seg(u,7.4,8),size:18});pill('規格は、これを4つの型（A〜D）に整理している',640,644,GOLD,{a:seg(u,8.6,9.2),size:17})},'cool');
cap(.5,3.2,'NF同士の通信には、2つの形がある。1つは、コンシューマが相手に直接つなぐ形。');cap(3.5,9.6,'もう1つは、SCPが間に入る形だ。選択、再試行、負荷分散を任せられる。ただし、経路にSCPが加わる。');ev(.8,'tick');ev(3.4,'tick');ev(5.2,'ok');ev(7.4,'alarm');

scene(10,'取り違えやすい点',TAGS,(u,d,t)=>{bgPlant(t);
  const C=[['参照点は、プロトコルとはかぎらない',['N11は、複数のサービス呼び出しの集まり。','N2はNGAP、N4はPFCPと、決まっている'],GOLD],['登録と発見は、向きが逆',['登録は、自分をNRFに置く（PUT）。','発見は、他のNFをNRFから探す（GET）'],TEAL],['201 Createdの、Locationを覚える',['作ったリソースのURIは、以後の操作に使う。','覚え漏れると、更新や解放が別へ飛ぶ'],BLUE],['「見つからない」は、プロファイルの不備',['S-NSSAIやDNNの書き漏れ、サービス名の綴り違い、','nfStatusがREGISTEREDでない、など'],RED]];
  C.forEach((c,i)=>{const a=out(seg(u,.6+i*1.8,1.3+i*1.8)),px=60+(i%2)*600,py=120+Math.floor(i/2)*200;card(px,py,560,170,c[2],a);txt(c[0],px+30,py+42,23,c[2],{al:'left',w:900,a});c[1].forEach((s,j)=>txt(s,px+30,py+92+j*30,17,INK,{al:'left',w:700,a}))});
  txt('4Gの探し方はDNSと設定。5Gでは、NRFが引き受ける',640,570,22,INK,{w:900,a:seg(u,8,8.8),glow:BLUE})},'road');
cap(.5,4.8,'参照点は、1つのプロトコルとはかぎらない。登録と発見は、向きも、メソッドも逆だ。');cap(5.1,9.6,'201のLocationは覚えておく。NFが見つからないときは、プロファイルの書き漏れを疑う。');for(let i=0;i<4;i++)ev(.6+i*1.8,'tick');

scene(14,'',TAGS,(u,d,t)=>{endcard(u,t,'決まった線から、呼び合う部品へ。','5Gコアの考え方：機能を部品にして、たがいに呼び合う')},'bright');
cap(.8,6.5,'NFが、サービスを公開し、NRFで見つけ合い、HTTP/2で呼び合う。それが5Gのコアだ。');ev(2,'big');
