const TAGB=['BEARER ・ QoS',GOLD];
function bqNode(px,py,label,col,a=1,w=130,on=0){rr(px-w/2,py-33,w,66,12,{fill:'#0b1730',stroke:col,lw:on?3.6:2.4,a,glow:on?col:null});txt(label,px,py,21,INK,{w:900,a})}
function bqPipe(x1,x2,y,col,a=1,h=24){if(x2-x1<4)return;rr(x1,y-h/2,x2-x1,h,h/2,{fill:col,a:a*.2});rr(x1,y-h/2,x2-x1,h,h/2,{stroke:col,lw:2.5,a,glow:col,blur:10})}
function bqDots(x1,x2,y,col,t,a=1,n=5,dir=1,r=5){for(let i=0;i<n;i++){const p=((t*.35)+i/n)%1,px=dir>0?x1+12+p*(x2-x1-24):x2-12-p*(x2-x1-24);circ(px,y,r,col,{a,glow:col})}}
function bqNote(a=1){txt('図の大きさは説明用のイメージ',1240,700,14,DIM,{al:'right',w:700,a})}

scene(6,'',TAGB,(u,d,t)=>{bgPlant(t);const a=seg(u,.5,1.5);
  bqNode(240,520,'端末',GOLD,a);bqNode(1040,520,'P-GW',GREEN,a);
  bqPipe(305,975,490,BLUE,a*.8,14);bqPipe(305,975,550,GOLD,a*.8,14);bqDots(305,975,490,BLUE,t,a);bqDots(305,975,550,GOLD,t*1.3,a,3);
  title('ベアラとQoS','同じ回線の中の、ちがう扱い',a,{y:240,size:80,k:'BEARERS AND QOS'})},'cool');
cap(1,5.6,'スマホの通信は1本に見える。けれど網の中には、品質のちがう通り道が、何本も走っている。');ev(.6,'ding');

scene(12,'ベアラ ＝ 品質をそろえた通り道',TAGB,(u,d,t)=>{bgPlant(t);
  const X=[140,440,740,1040],N=[['端末',GOLD],['eNodeB',TEAL],['S-GW',GOLD2],['P-GW',GREEN]],Y=390;
  N.forEach((n,i)=>bqNode(X[i],Y,n[0],n[1],seg(u,.2+i*.2,.8+i*.2)));
  const S=[['無線ベアラ（DRB）','端末 ⇄ eNodeB',BLUE],['S1ベアラ','eNodeB ⇄ S-GW',TEAL],['S5/S8ベアラ','S-GW ⇄ P-GW',GREEN]];
  S.forEach((s,i)=>{const a=seg(u,1.5+i*1.3,2.2+i*1.3),x1=X[i]+65,x2=X[i+1]-65;bqPipe(x1,x1+(x2-x1)*a,Y,s[2],1,26);if(a>.9)bqDots(x1,x2,Y,s[2],t,seg(u,2.6,3.2),3);txt(s[0],(x1+x2)/2,Y+50,18,s[2],{w:900,a});txt(s[1],(x1+x2)/2,Y+78,15,INK,{w:700,a})});
  const b=seg(u,5.4,6.2);if(b>0){line(140,310,1040,310,GOLD,3,{a:b});line(140,310,140,330,GOLD,3,{a:b});line(1040,310,1040,330,GOLD,3,{a:b});pill('EPSベアラ ＝ 端末とP-GWのあいだの、1本の通り道',640,272,GOLD,{a:b,size:19})}
  const e=seg(u,7.6,8.4);for(let i=0;i<3;i++)pill('同じEBI',(X[i]+X[i+1])/2,350,DIM,{a:e,size:14});
  const r=seg(u,9.2,10);if(r>0){line(140,500,740,500,TEAL,3,{a:r});line(140,490,140,500,TEAL,3,{a:r});line(740,490,740,500,TEAL,3,{a:r});pill('無線ベアラ ＋ S1ベアラ ＝ E-RAB',440,540,TEAL,{a:r,size:17})}
  pill('EBIは5〜15。三つの区間で、同じ番号を使う',640,625,GOLD,{a:seg(u,7.8,8.4),size:18})},'warm');
cap(.5,5.3,'ベアラは、同じ品質の扱いを受けるパケットの通り道だ。三つの区間をつないで、できている。');cap(5.6,11.5,'区間は、無線、S1、S5/S8。三つで同じEBIの番号を使う。無線とS1を合わせて、E-RABと呼ぶ。');for(let i=0;i<3;i++)ev(1.5+i*1.3,'tick');ev(5.4,'ok');

scene(11,'デフォルトベアラ ＝ 最初にできる、1本',TAGB,(u,d,t)=>{bgPlant(t);
  const Y=380,g=seg(u,2,3.6),dead=u>9.2;
  bqNode(140,Y,'端末',GOLD,1);bqNode(1040,Y,'P-GW',GREEN,1);
  const col=dead?RED:TEAL;bqPipe(205,205+770*g,Y,col,dead?.5:1,30);if(g>.99&&!dead)bqDots(205,975,Y,TEAL,t,1,6);
  txt('デフォルトベアラ',640,Y-50,24,col,{w:900,a:seg(u,3.4,4)*(dead?.6:1)});
  pill('PDN接続の確立（Attachなど）',640,160,GOLD,{a:seg(u,.5,1.1),size:20});
  const ip=seg(u,4.6,5.2);pill('IPアドレスは、ここに付く',1040,Y-80,GREEN,{a:ip,size:16});pill('IPアドレス',140,Y-80,GREEN,{a:ip,size:16});
  pill('Non-GBRのみ',360,Y+70,BLUE,{a:seg(u,5.8,6.4),size:17});pill('インターネット（QCI 9）',640,Y+70,TEAL,{a:seg(u,6.4,7),size:17});pill('IMS用APN（QCI 5）',920,Y+70,GOLD,{a:seg(u,7,7.6),size:17});
  pill('PDN接続の間、ずっとある',640,540,TEAL,{a:seg(u,7.8,8.4)*(dead?0:1),size:19});
  if(dead){const a=seg(u,9.2,9.8);txt('×',640,Y,70,RED,{w:900,a});pill('消すと、PDN接続が切れる',640,540,RED,{a,size:19})}},'road');
cap(.5,6.2,'PDN接続ができるとき、最初に1本できる。これがデフォルトベアラだ。IPアドレスは、この道に付く。');cap(6.5,10.6,'種類はNon-GBRだけ。PDN接続の間ずっとあり、これを消すとPDN接続が切れる。');ev(2,'whoosh');ev(4.6,'ok');ev(9.2,'no');

scene(11,'専用ベアラ ＝ 必要なときに足す、もう1本',TAGB,(u,d,t)=>{bgPlant(t);
  rr(70,240,130,250,14,{fill:'#0b1730',stroke:GOLD,lw:2.4});txt('端末',135,365,22,INK,{w:900});rr(1000,240,130,250,14,{fill:'#0b1730',stroke:GREEN,lw:2.4});txt('P-GW',1065,365,22,INK,{w:900});
  bqPipe(200,1000,300,TEAL,1,26);bqDots(200,1000,300,BLUE,t,1,6,-1);txt('デフォルトベアラ（インターネット）',600,262,19,TEAL,{w:900});
  const g=seg(u,2,3.4);bqPipe(200,200+800*g,430,GOLD,1,26);if(g>.99)bqDots(200,1000,430,GOLD2,t*1.2,1,4,-1,6);txt('専用ベアラ（VoLTEの音声：QCI 1）',600,392,19,GOLD,{w:900,a:seg(u,3,3.6)});
  const f=seg(u,4.4,5);rr(920,340,70,50,10,{fill:'#0b1730',stroke:BLUE,lw:2.5,a:f,glow:BLUE});txt('TFT',955,365,20,BLUE,{w:900,a:f});line(955,340,955,313,BLUE,2.5,{a:f});line(955,390,955,417,GOLD,2.5,{a:f});
  pill('パケットは、TFTのフィルタで、載せるベアラが決まる',640,160,BLUE,{a:seg(u,4.6,5.2),size:18});
  pill('必要になったときに、網が作るのが基本',640,545,GOLD,{a:seg(u,1.2,1.8),size:18});
  pill('IPアドレスは、デフォルトベアラと同じ。新しくは付かない',640,596,GREEN,{a:seg(u,6.2,6.8),size:18});
  pill('GBRも、Non-GBRも選べる。いらなければ、個別に外せる',640,647,TEAL,{a:seg(u,8,8.6),size:18})},'cool');
cap(.5,5.6,'通話のように、特別な扱いが要るときは、網が専用ベアラをもう1本足す。VoLTEの音声がその例だ。');cap(5.9,10.6,'IPアドレスは共有する。どのパケットがどちらを通るかは、TFTのフィルタで決まる。');ev(2,'whoosh');ev(4.4,'tick');ev(6.2,'ok');

scene(13,'品質の札 ・ QCI、ARP、GBRとMBR',TAGB,(u,d,t)=>{bgPlant(t);
  const H=[['QCI','パケットの扱いの番号',BLUE],['ARP','受付と追い出しの判断',RED],['GBR ／ MBR','保証する帯域と、上限',GREEN]];
  H.forEach((h,i)=>{const a=out(seg(u,.4+i*.5,1.1+i*.5)),px=40+i*410;card(px,110,380,470,h[2],a);txt(h[0],px+190,155,30,h[2],{w:900,a});txt(h[1],px+190,198,17,INK,{w:700,a})});
  const q=[['QCI 1','VoLTEの音声',GREEN],['QCI 5','IMSのシグナリング',GOLD],['QCI 9','インターネット',TEAL]];
  q.forEach((r,i)=>{const a=seg(u,2+i*.8,2.6+i*.8),y=260+i*62;rr(70,y,320,50,10,{fill:'rgba(6,12,24,.95)',stroke:r[2],lw:2,a});txt(r[0],90,y+25,19,r[2],{al:'left',w:900,a});txt(r[1],185,y+25,16,INK,{al:'left',w:700,a})});
  txt('GBRか、優先度、遅延、損失を表す',230,470,16,INK,{w:700,a:seg(u,4.6,5.2)});txt('強制する所：eNodeBのスケジューラなど',230,505,15,DIM,{w:700,a:seg(u,4.6,5.2)});
  const s=seg(u,5.4,6);for(let i=0;i<4;i++)rr(480+i*62,270,48,50,8,{fill:BLUE,a:s*.5,stroke:BLUE,lw:2});txt('受け入れ中のベアラ',590,345,15,DIM,{w:700,a:s});
  const n=seg(u,6.4,7.4);if(n>0){const px=480+4*62+(1-n)*60;rr(px,270,48,50,8,{fill:RED,a:n*.7,stroke:RED,lw:2});txt('新しい要求',752,345,15,RED,{w:900,a:n})}
  txt('Priority level（1〜15）',640,445,17,INK,{w:700,a:seg(u,7.4,8)});txt('追い出し（Pre-emption）の可否',640,478,16,INK,{w:700,a:seg(u,7.4,8)});txt('足りないときは、追い出すか、拒否する',640,525,15,RED,{w:900,a:seg(u,8.2,8.8)});
  const g=seg(u,8.8,10);rr(900,300,300,40,6,{stroke:GREEN,lw:2,a:seg(u,8.8,9.2)});rr(900,300,150*g,40,6,{fill:GREEN,a:.8});txt('GBR：保証する帯域',975,372,16,GREEN,{w:900,a:seg(u,9.6,10.2)});txt('MBR：上限',1150,272,15,GOLD,{w:900,a:seg(u,10.2,10.8)});line(1200,285,1200,355,GOLD,4,{a:seg(u,10.2,10.8)});
  txt('予約はeNodeB、上限はP-GW',1070,470,16,INK,{w:700,a:seg(u,10.8,11.4)});bqNote(seg(u,9,9.6))},'deep');
cap(.5,5.2,'ベアラの品質は三つの札で決まる。まずQCI。パケットの扱いを表す番号だ。');cap(5.5,9.6,'次にARP。基地局の資源が足りないとき、受け付けるか、追い出すかを決める札だ。');cap(9.9,12.6,'そしてGBRとMBR。保証する帯域と、超えてはいけない上限だ。');ev(2,'tick');ev(6.4,'whoosh');ev(8.8,'alarm');ev(10.2,'tick');

scene(12,'上限 ・ AMBRは、GBRを数えない',TAGB,(u,d,t)=>{bgPlant(t);
  const B=520;txt('APN-AMBR ・ PDN接続ごと',300,200,20,BLUE,{w:900,a:seg(u,.4,1)});txt('UE-AMBR ・ 端末ごと',860,200,20,GOLD,{w:900,a:seg(u,4.6,5.2)});
  line(150,B,1130,B,DIM,2);
  const L=[[55,BLUE,'Non-GBR A'],[50,TEAL,'Non-GBR B'],[45,GOLD2,'Non-GBR C']];let y=B;L.forEach((l,i)=>{const g=seg(u,.8+i*.6,1.4+i*.6),h=l[0]*g;rr(190,y-h,130,h,3,{fill:l[1],a:.75});y-=h});
  const c1=seg(u,3,3.6);line(165,B-170,345,B-170,RED,3,{a:c1,dash:[8,6]});txt('APN-AMBR',255,B-190,16,RED,{w:900,a:c1});
  const g=seg(u,2.2,3);rr(420,B-110*g,100,110*g,3,{fill:GREEN,a:.85});txt('GBR',470,B-140,17,GREEN,{w:900,a:g>.9?1:0});txt('AMBRの外',470,B-163,14,GREEN,{w:700,a:seg(u,3.2,3.8)});
  const w=seg(u,4.8,5.4);rr(740,B-130*w,130,130*w,3,{fill:BLUE,a:.75});const w2=seg(u,5.4,6);rr(740,B-130-90*w2,130,90*w2,3,{fill:TEAL,a:.75});
  txt('APN-AMBR ①',805,B-65,15,INK,{w:700,a:w>.9?1:0});txt('APN-AMBR ②',805,B-198,15,INK,{w:700,a:w2>.9?1:0});
  const c2=seg(u,6.4,7);line(710,B-220,950,B-220,GOLD,3,{a:c2,dash:[8,6]});txt('有効なAPN-AMBRの合計',1040,B-222,15,GOLD,{w:700,a:c2});
  const c3=seg(u,7.4,8);line(710,B-150,950,B-150,RED,3,{a:c3,dash:[8,6]});txt('契約のUE-AMBR',1040,B-150,15,RED,{w:900,a:c3});pill('小さい方を、MMEが使う',1040,B-105,TEAL,{a:seg(u,8.2,8.8),size:16});
  txt('P-GWと端末（上り）が守らせる',255,B+34,15,INK,{w:700,a:seg(u,3.6,4.2)});txt('eNodeBが守らせる',805,B+34,15,INK,{w:700,a:seg(u,8.4,9)});
  pill('上限を超えた通信ができているように見えたら、GBRを疑う',640,640,GREEN,{a:seg(u,9.6,10.2),size:18});bqNote(seg(u,.8,1.4))},'tense');
cap(.5,4.4,'APN-AMBRは、PDN接続のNon-GBRベアラ全体の上限だ。GBRは数えない。');cap(4.7,9.4,'UE-AMBRは、端末全体の上限。契約の値と、APN-AMBRの合計の小さい方を、MMEが使う。');cap(9.7,11.6,'GBRの帯域は、別枠で管理される。');ev(1,'tick');ev(3,'ok');ev(7.4,'tick');ev(9.6,'ok');

scene(12,'PCC ・ ポリシーが、道を作らせる',TAGB,(u,d,t)=>{bgPlant(t);
  const R=[['AF','アプリ側',BLUE,150],['PCRF','ルールを決める',GOLD,640],['P-GW（PCEF）','ルールを実行する',GREEN,1130]];
  R.forEach((r,i)=>{const px=r[3];rr(px-110,110,220,90,14,{fill:'#0b1730',stroke:r[2],lw:2.6,a:seg(u,.2+i*.3,.8+i*.3)});txt(r[0],px,140,22,INK,{w:900,a:seg(u,.2+i*.3,.8+i*.3)});txt(r[1],px,172,16,r[2],{w:700,a:seg(u,.2+i*.3,.8+i*.3)})});
  line(260,155,530,155,DIM,2);line(750,155,1020,155,DIM,2);txt('Rx',395,138,15,DIM,{w:700});txt('Gx',885,138,15,DIM,{w:700});
  if(u>1.2&&u<2.8)packet([[260,155],[530,155]],seg(u,1.2,2.8),'メディアの要求',BLUE);
  const c=seg(u,3.2,4),mv=seg(u,6,7.4);const cx=640+(1000-640)*ease(mv),cy=330+(250-330)*0;
  if(c>0){card(cx-250,250+0,500,170,GOLD,c);txt('PCCルール',cx,278,20,GOLD,{w:900,a:c});[['Flow-Information','パケットフィルタ（IP 5タプル）'],['QoS-Information','QCI、ARP、GBR／MBR'],['課金のキー','Rating-Group']].forEach((r,i)=>{const a=seg(u,3.6+i*.6,4.2+i*.6);txt(r[0],cx-230,318+i*34,16,GOLD2,{al:'left',w:900,a});txt(r[1],cx-60,318+i*34,15,INK,{al:'left',w:700,a})})}
  const b=seg(u,7.8,8.6);if(b>0){rr(470,480,640,60,12,{fill:'rgba(6,12,24,.95)',stroke:GREEN,lw:2.5,a:b});txt('ベアラバインディング：QCI・ARPに合うベアラを探す',790,510,19,INK,{w:900,a:b})}
  const n=seg(u,9.2,10);if(n>0){bqPipe(200,1000,610,GOLD,n,24);if(n>.99)bqDots(200,1000,610,GOLD2,t,1,4,1,6);pill('なければ、専用ベアラを作る',640,566,GOLD,{a:n,size:17})}
  pill('フィルタは、TFTになって、端末とP-GWに配られる',640,665,BLUE,{a:seg(u,10.4,11),size:17})},'road');
cap(.5,5.2,'ポリシーでベアラを作る仕組みがPCCだ。アプリ側のAFが要求し、PCRFがルールを決める。');cap(5.5,11.6,'ルールはP-GWが実行する。合うベアラがなければ専用ベアラを作り、フィルタはTFTにして配る。');ev(1.2,'whoosh');ev(3.2,'tick');ev(6,'whoosh');ev(9.2,'ok');

const BQ={ue:[230,520,'端末',GOLD],enb:[470,520,'eNodeB',TEAL],sgw:[770,520,'S-GW',GOLD2],pgw:[1070,520,'P-GW',GREEN],mme:[610,300,'MME',BLUE],pcrf:[1070,300,'PCRF',GOLD],af:[1070,130,'AF（P-CSCF）',DIM]};
const BL=[['ue','enb','RRC',350,498],['enb','mme','S1-MME',520,410],['mme','sgw','S11',714,410],['enb','sgw','S1-U',620,498],['sgw','pgw','S5/S8',920,498],['pgw','pcrf','Gx',1094,410],['pcrf','af','Rx',1094,215]];
function bqP(...ks){return ks.map(k=>[BQ[k][0],BQ[k][1]])}
function bqMap(on,t,ded){BL.forEach(l=>{const p=BQ[l[0]],q=BQ[l[1]];line(p[0],p[1],q[0],q[1],'rgba(147,160,181,.5)',2);txt(l[2],l[3],l[4],14,DIM,{w:700})});
  if(ded>0){const pts=bqP('enb','sgw','pgw');line(pts[0][0],pts[0][1],pts[2][0],pts[2][1],GOLD,5,{a:ded,glow:GOLD});for(let i=0;i<4;i++){const q=along(pts,((t*.4)+i/4)%1);circ(q[0],q[1],6,'#fff',{a:ded,glow:GOLD})}}
  for(const k in BQ){const n=BQ[k],o=on[k]?1:0;rr(n[0]-80,n[1]-34,160,68,12,{fill:'#0b1730',stroke:n[3],lw:o?3.6:2.2,glow:o?n[3]:null});txt(n[2],n[0],n[1],k==='af'?18:22,INK,{w:900})}}
function bqPk(pts,p,label,col){if(p<=0||p>=1)return;const e=ease(p),q=along(pts,e),q1=along(pts,Math.max(0,e-.03)),q2=along(pts,Math.min(1,e+.03));circ(q[0],q[1],9,col,{glow:col,blur:22});circ(q[0],q[1],4,'#fff');if(Math.abs(q2[0]-q1[0])<Math.abs(q2[1]-q1[1])*.6)pill(label,q[0]-30-(tw(label,17,700)+26)/2,q[1],col,{size:17});else pill(label,q[0],q[1]-58,col,{size:17})}

scene(15,'専用ベアラができるまで ・ 網が起点',TAGB,(u,d,t)=>{bgPlant(t);
  bqMap({mme:u>4&&u<12,pcrf:u>1.8&&u<4.4,pgw:u>3.8&&u<7,enb:u>7.4&&u<9.4,ue:u>9.8&&u<11.6,sgw:u>11.8&&u<13.6},t,u>13.6?seg(u,13.6,14.2):0);
  if(u>.4&&u<2)bqPk(bqP('af','pcrf'),seg(u,.4,2),'メディアの要求',BLUE);
  if(u>2.2&&u<4)bqPk(bqP('pcrf','pgw'),seg(u,2.2,4),'PCCルール（QCI 1）',GOLD);
  if(u>4.2&&u<7)bqPk(bqP('pgw','sgw','mme'),seg(u,4.2,7),'Create Bearer Request',GOLD);
  if(u>7.6&&u<9.2)bqPk(bqP('mme','enb'),seg(u,7.6,9.2),'E-RAB Setup Request',TEAL);
  if(u>9.6&&u<11.8)bqPk(bqP('ue','enb','mme'),seg(u,9.6,11.8),'端末の応答（Accept）',GREEN);
  if(u>12&&u<13.6)bqPk(bqP('mme','sgw'),seg(u,12,13.6),'Create Bearer Response',GREEN);
  pill('EBIは、MMEが割り当てる。P-GWとS-GWからの要求では0',640,605,GOLD,{a:seg(u,6.6,7.2)*(u<9.4?1:0),size:17});
  pill('GBRを保証できないとき、eNodeBは、ARPで追い出すか、拒否する',640,605,RED,{a:seg(u,9.2,9.8)*(u<11.8?1:0),size:17});
  pill('端末の応答が来て初めて、MMEは応答を返す',640,605,TEAL,{a:seg(u,12,12.6)*(u<13.6?1:0),size:17});
  pill('QCI 1の専用ベアラができた',640,640,GOLD,{a:seg(u,14,14.6),size:19});
  pill('P-GWが起点。要求は、PCRF、P-GW、S-GW、MMEの順に流れる',640,50,GOLD,{a:seg(u,.3,.9),size:17})},'tense');
cap(.5,7.2,'VoLTEの通話の準備では、AFが要求し、PCRFがルールを渡す。P-GWが、MMEに向けて作成を要求する。');cap(7.5,11.8,'MMEは、eNodeBに無線の設定をさせる。eNodeBが保証できなければ、追い出すか、断る。');cap(12,14.8,'端末の応答が来て、MMEが応答を返す。専用ベアラの完成だ。');ev(.4,'whoosh');ev(2.2,'whoosh');ev(4.2,'whoosh');ev(7.6,'whoosh');ev(9.6,'whoosh');ev(12,'whoosh');ev(14,'up');

scene(11,'取り違えやすい点',TAGB,(u,d,t)=>{bgPlant(t);
  const C=[['QCI 5は、GBRではない',['VoLTEは、SIP用にQCI 5のデフォルトベアラ、','音声用にQCI 1の専用ベアラの、二つを使う'],GOLD],['専用ベアラに、新しいIPは付かない',['TFTのフィルタに合うパケットだけが、','そのベアラに載る'],TEAL],['PCRFが、QoSを上書きできる',['HSSの契約値と実際のQCIが違うときは、','GxのCCAやRARの内容を見る'],BLUE],['GBRは、eNodeBで断られうる',['E-RAB Setup Failureが返ると、','音声が確立しない。原因の定番']  ,RED]];
  C.forEach((c,i)=>{const a=out(seg(u,.6+i*2,1.3+i*2)),px=60+(i%2)*600,py=130+Math.floor(i/2)*200;card(px,py,560,170,c[2],a);txt(c[0],px+30,py+42,25,c[2],{al:'left',w:900,a});c[1].forEach((s,j)=>txt(s,px+30,py+92+j*30,17,INK,{al:'left',w:700,a}))});
  txt('AMBRはNon-GBRだけ。GBRの合計は含まれない',640,580,22,INK,{w:900,a:seg(u,9,9.8),glow:GOLD})},'road');
cap(.5,5.4,'QCI 5はGBRではない。専用ベアラには、新しいIPアドレスは付かない。');cap(5.7,10.6,'PCRFは契約のQoSを上書きできる。GBRはeNodeBに断られることがあり、音声の不具合の定番だ。');for(let i=0;i<4;i++)ev(.6+i*2,'tick');

scene(14,'',TAGB,(u,d,t)=>{endcard(u,t,'道は1本に見えて、扱いは道ごと。','ベアラとQoS：同じ回線の中の、ちがう扱い')},'bright');
cap(.8,6.5,'品質をそろえた通り道を、いくつも持つ。それが、4Gの通信の基本の形だ。');ev(2,'big');
