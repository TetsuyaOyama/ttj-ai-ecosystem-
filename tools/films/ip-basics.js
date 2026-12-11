// IP・DNS・TCP・TLS — インターネットの基礎を、現場の言葉で（通信の講義室 CHAPTER 28）
// 筋：1 台のクルマが、サーバーと 1 回つながるまで。名前を引く → 道を決める → つなぎを作る → 相手を確かめる。
const IPC='#6FC8F0';
const TAG=['IP BASICS',IPC];

// 左右の 2 点を結ぶ線の上を、ラベル付きの玉が進む（p は 0〜1）
function ib_ball(pts,p,label,col,size){if(p<=0||p>=1)return;const q=along(pts,ease(p));circ(q[0],q[1],9,col,{glow:col,blur:22});circ(q[0],q[1],4,'#fff');if(label)pill(label,q[0],q[1]-36,col,{size:size||17})}
// 右下の小さな注記
function ib_note(s,a){txt(s,1240,700,14,DIM,{al:'right',a})}
// 番号つきの小包
function ib_pk(px,py,n,col,a){circ(px,py,22,col,{glow:col,blur:16,a});circ(px,py,17,'#0a1426',{a});txt(String(n),px,py+1,20,INK,{w:900,a})}

// ============================================================ 1. 題
scene(7,'',TAG,(u,d,t)=>{K.bg('night',t);
  K.tcu(250,470,{s:1.3,a:seg(u,.2,.8)});K.cloud(640,470,{s:1.2,a:seg(u,.4,1)});K.server(1030,470,{s:1.3,a:seg(u,.6,1.2),t});
  K.link([[330,470],[550,470]],IPC,{k:seg(u,1.6,3),arrow:1});K.link([[730,470],[940,470]],IPC,{k:seg(u,2.4,3.8),arrow:1});
  K.flowDots([[330,470],[550,470],[730,470],[940,470]],t,GOLD2,{n:7,a:seg(u,3.8,4.4)});
  title('IP・DNS・TCP・TLS','インターネットの基礎を、現場の言葉で',seg(u,.4,1.4),{y:210,size:68,k:'通信の講義室 第28章',kc:IPC})},'cool');
cap(.6,6.6,'クルマが、サーバーと1回つながるまで。順に追います。');ev(.5,'ping');ev(3,'whoosh');

// ============================================================ 2. つかみ：出られない → 四つに分ける
scene(14,'出られない、を分けて見る',TAG,(u,d,t)=>{K.bg('grid',t);
  const a1=seg(u,.2,.8),cur=seg(u,4.6,11.6)*4;
  K.tcu(150,215,{s:1.1,label:'クルマ',a:a1});K.server(1130,215,{s:1.1,label:'サーバー',a:a1,t});
  const L=[[240,215],[1040,215]];
  K.link(L,DIM,{dim:1,a:a1});
  const q=seg(u,.8,1.6);if(q>0){pill('インターネットに出られない',640,150,RED,{size:22,a:q});}
  K.cross(640,215,40,RED,seg(u,1.6,2.2)*(1-seg(u,4,4.6)));
  if(u>4.6){const pr=Math.min(1,cur/4);K.link(L,IPC,{k:pr,a:seg(u,4.6,5.2)});if(pr<1)ib_ball(L,pr,'',GOLD2)}
  K.steps(640,430,1160,[{label:['名前を','引く'],sub:'DNS'},{label:['道を','決める'],sub:'IP'},{label:['つなぎを','作る'],sub:'TCP'},{label:['相手を','確かめる'],sub:'TLS'}],cur,{t});
  const bad=['名前が引けない','住所がない・道がない','相手が受けない','認証できない'];
  bad.forEach((s,i)=>{const a=seg(u,5.6+i*1.7,6.2+i*1.7);pill(s,205+i*290,570,i===1?GOLD:IPC,{size:18,a})});
  txt('うまくいかないと、現場ではこう見える',640,516,19,DIM,{a:seg(u,5.4,6)});
  },'cool');
cap(.5,5.2,'クルマが、インターネットに出られない。');
cap(5.6,13.6,'名前、道、つなぎ、相手の確認。四つの順に、分けて見ます。');ev(1,'no');ev(4.8,'ping');ev(6.2,'tick');ev(8,'tick');ev(9.7,'tick');ev(11.4,'ok');

// ============================================================ 3. DNS：名前から接続先を調べる
scene(14,'名前から、接続先を調べる',TAG,(u,d,t)=>{K.bg('grid',t);
  K.tcu(140,330,{s:1.1,label:'クルマ',a:seg(u,.2,.8)});
  K.node(640,330,250,80,'DNS',{icon:'db',col:IPC,sub:'名前から調べる',led:GREEN,a:seg(u,.4,1),hit:seg(u,3.6,4.4)});
  K.server(1140,330,{s:1.1,label:'サーバー',sub:'api.example.test',on:.25+.75*seg(u,8.6,9.4),a:seg(u,.6,1.2),t});
  const O=[[205,316],[510,316]],B=[[510,350],[205,350]];
  K.link(O,DIM,{dim:1,a:seg(u,.8,1.4)});
  txt('api.example.test は、名前です',640,205,22,INK,{w:700,a:seg(u,1,1.6)});
  ib_ball(O,seg(u,1.8,3.8),'api.example.test',GOLD2,16);
  const rp=seg(u,4.8,7);ib_ball(B,rp,'接続先（A／AAAA）',IPC,16);
  if(u>7){K.link(B,IPC,{k:1,a:seg(u,7,7.4)*.4});}
  const lk=seg(u,8,9.2);if(lk>0){K.link([[205,420],[640,420],[1070,420],[1070,386]],GREEN,{k:lk,arrow:1});}
  if(u>9.2){K.burst(1140,330,seg(u,9.2,10),GREEN,{r:70});pill('住所が分かった',640,470,GREEN,{size:20,a:seg(u,9.6,10.2)})}
  txt('DNS は、名前から接続先を調べる仕組み',640,610,20,IPC,{w:700,a:seg(u,10.4,11)});
  },'cool');
cap(.5,6.8,'まず名前です。名前から、接続先を調べます。');
cap(7.2,13.6,'接続先が分かると、はじめてサーバーへ向かえます。');ev(1.8,'up');ev(4,'tick');ev(5,'dn');ev(9.2,'ok');

// ============================================================ 4. DNS の故障
scene(14,'名前が引けないときの見え方',TAG,(u,d,t)=>{K.bg('grid',t);
  const ph=u<4?0:u<7?1:u<10?2:3,p=u-[1,4,7,10][ph],A=[1,1,1,1];
  K.tcu(120,290,{s:1,label:'クルマ',a:seg(u,.2,.8)});
  K.node(450,290,200,72,'DNS',{icon:'db',col:IPC,sub:ph===3?'':'',led:GREEN,a:seg(u,.4,1)});
  const O=[[185,276],[350,276]];K.link(O,DIM,{dim:1,a:seg(u,.6,1.2)});
  if(u>=1){
   if(ph<3)ib_ball(O,seg(p,0.1,1.1),'名前',GOLD2,16);
   if(ph===0){const k=seg(p,1.2,2);K.stamp('NXDOMAIN',830,290,RED,k,{size:34})}
   if(ph===1){const k=seg(p,1.2,1.8);if(k>0){K.clock(830,290,{s:1.1,h:3+p*3,a:k});pill('返事が来ない',830,380,GOLD,{size:19,a:k})}}
   if(ph===2){const B=[[350,306],[185,306]];ib_ball(B,seg(p,1,1.8),'答え',IPC,16);
     const W=[[120,340],[120,470],[1000,470],[1000,420]];K.link(W,RED,{k:seg(p,1.8,2.7),arrow:1});
     K.server(1000,330,{s:.8,label:'ちがうサーバー',col:RED,a:seg(p,1.6,2.1)});if(p>2.7)K.cross(1000,330,36,RED,seg(p,2.7,3))}
   if(ph===3){const k=seg(p,.8,1.4);
     K.node(450,450,200,72,'DNS',{icon:'db',col:BLUE,sub:'プライベート',a:k,led:GREEN});K.link([[120,350],[120,450],[350,450]],DIM,{dim:1,a:k});
     pill('答え ア',700,290,IPC,{size:20,a:seg(p,1.2,1.8)});pill('答え イ',700,450,BLUE,{size:20,a:seg(p,1.6,2.2)});
     K.link([[550,290],[630,290]],IPC,{k:seg(p,1.2,1.6),arrow:1,a:seg(p,1.2,1.6)});K.link([[550,450],[630,450]],BLUE,{k:seg(p,1.6,2),arrow:1,a:seg(p,1.6,2)});
     pill('見え方の差',880,370,GOLD,{size:22,a:seg(p,2.2,2.8)})}
  }
  const names=['NXDOMAIN','タイムアウト','誤ったA／AAAA','プライベートDNSの差'];
  names.forEach((s,i)=>pill(s,175+i*310,620,i===ph&&u>=1?GOLD:DIM,{size:19,a:i===ph&&u>=1?1:.45}));
  },'tense');
cap(.5,6.2,'名前が引けないときの、見え方は四つあります。');
cap(6.6,13.6,'名前が無い、返事が来ない、答えが違う、DNSによって見え方が違う。');ev(1.5,'up');ev(3,'buzz');ev(4.5,'up');ev(7.5,'up');ev(10.5,'up');

// ============================================================ 5. IP：住所と道、出口で変わる送信元
scene(15,'住所と道、そして出口',TAG,(u,d,t)=>{K.bg('grid',t);
  const a1=seg(u,.2,.8);
  K.zone(640,210,240,250,'通信事業者の出口',TEAL,{a:seg(u,.5,1.1)});
  K.tcu(120,330,{s:1,label:'クルマ',a:a1});
  K.router(420,330,{s:.9,label:'ルーター',sub:'経路表で選ぶ',a:a1,t});
  K.node(760,330,200,76,'NAT',{icon:'gear',col:TEAL,sub:'送信元を変換',led:GREEN,a:a1,hit:seg(u,7.2,8)});
  K.server(1140,330,{s:1,label:'サーバー',a:a1,t});
  const P=[[185,330],[340,330],[660,330],[860,330],[1070,330]];
  K.link(P,IPC,{k:seg(u,.8,1.8),a:.55});
  const pp=seg(u,2.4,10);const q=along(P,ease(pp));
  if(pp>0&&pp<1){const lab=q[0]<760?'送信元 10.20.1.7':'送信元 別のアドレス';ib_ball(P,pp,lab,q[0]<760?GOLD2:GREEN,18)}
  if(u>4.2&&u<6.5)pill('経路表で、次の転送先を選ぶ',420,430,IPC,{size:17,a:seg(u,4.2,4.8)*(1-seg(u,6,6.5))});
  if(u>8.2){const a=seg(u,8.2,8.8);pill('クルマの見え方：10.20.1.7',330,540,GOLD,{size:20,a});pill('サーバーの見え方：別のアドレス',900,540,GREEN,{size:20,a:seg(u,9.2,9.8)});
    txt('≠',640,540,34,RED,{w:900,a:seg(u,9.6,10.2)})}
  ib_note('10.20.1.7 は本文の例',seg(u,2,2.6));
  },'cool');
cap(.5,5.6,'パケットには宛先があり、道を選ぶのはルーターです。');
cap(6,10.2,'クルマの住所が10.20.1.7でも、');
cap(10.4,14.6,'出口で変換されれば、別の住所に見えます。');ev(2.4,'up');ev(4.4,'tick');ev(7.4,'big');ev(9.4,'ping');

// ============================================================ 6. IP の故障：道と変換
const ib_seq6=K.seq({x0:50,x1:600,y0:92,y1:430,rowH:110,actors:[
  {id:'c',label:'クルマ',col:TEAL,icon:'tcu'},{id:'s',label:'サーバー',col:BLUE,icon:'server'}],
 msgs:[{t:1.2,from:'c',to:'s',label:'リクエスト'},{t:3.4,from:'s',to:'c',label:'へんじ',dash:true,fail:true,note:'戻り経路なし'}]});
scene(14,'道と変換の故障',TAG,(u,d,t)=>{K.bg('grid',t);
  ib_seq6.draw(u,1,{});
  pill('Route／VRF：宛先へ送る道と、テナントごとの分離',330,500,IPC,{size:17,a:seg(u,5,5.6)});
  pill('NAT／NAPT：送信元やポートを変換し、アドレスを共有',330,570,TEAL,{size:17,a:seg(u,8,8.6)});
  txt('Route／VRF の故障',945,125,21,IPC,{w:800,a:seg(u,5.2,5.8)});
  ['戻り経路なし','経路重複','別APNのVRFへ接続','フェイルオーバー先の漏れ'].forEach((s,i)=>pill(s,945,175+i*50,IPC,{size:18,a:seg(u,5.8+i*.45,6.3+i*.45)}));
  txt('NAT／NAPT の故障',945,392,21,TEAL,{w:800,a:seg(u,8.2,8.8)});
  ['変換枯渇','セッション期限切れ','想定外の送信元IP','片方向通信'].forEach((s,i)=>pill(s,945,442+i*50,TEAL,{size:18,a:seg(u,8.8+i*.45,9.3+i*.45)}));
  },'tense');
cap(.5,5.6,'出た道に戻り道がなければ、返事は届きません。');
cap(6,13.6,'道の故障と、変換の故障。典型的な見え方を並べます。');ev(1.2,'up');ev(3.4,'buzz');ev(6,'tick');ev(9,'tick');

// ============================================================ 7. TCP：順序と再送、入口の番号
scene(14,'TCP：順序を守り、落ちたら送り直す',TAG,(u,d,t)=>{K.bg('grid',t);
  const a1=seg(u,.2,.8);
  K.tcu(120,260,{s:1,label:'クルマ',a:a1});K.server(1120,260,{s:1,label:'サーバー',a:a1,t});
  const P=[[190,260],[1050,260]];K.link(P,DIM,{dim:1,a:a1});
  const ts=[1,1.7,2.4,3.1],T=1.8;
  ts.forEach((s,i)=>{const p=seg(u,s,s+T);if(p<=0||p>=1)return;const q=along(P,p);
    if(i===2){if(p<.5){ib_pk(q[0],q[1],3,GOLD2,1)}else{const f=seg(p,.5,.65);if(f<1)ib_pk(q[0],q[1],3,RED,1-f);}}
    else ib_pk(q[0],q[1],i+1,GOLD2,p>.9?1-seg(p,.9,1):1)});
  const lp=along(P,.5);const lf=seg(u,3.3,3.8);if(lf>0)K.cross(lp[0],lp[1],34,RED,lf*(1-seg(u,4.6,5)));
  if(u>3.8)pill('届かない',lp[0],lp[1]-44,RED,{size:18,a:seg(u,3.8,4.2)*(1-seg(u,5,5.4))});
  const rp=seg(u,5.2,5.2+T);if(rp>0&&rp<1){const q=along(P,rp);ib_pk(q[0],q[1],3,GREEN,rp>.9?1-seg(rp,.9,1):1);pill('送り直し',q[0],q[1]-44,GREEN,{size:18,a:Math.min(1,rp*5)})}
  txt('サーバーで、順番に並べる',900,420,20,IPC,{w:700,a:seg(u,1.5,2.1)});
  const fill=[2.8,3.5,7,4.9],xs=[780,880,980,1080];
  for(let i=0;i<4;i++){const f=seg(u,fill[i],fill[i]+.4),wait=i===3&&u<7.4;
    rr(xs[i]-38,455,76,66,10,{fill:'rgba(8,16,30,.9)',stroke:wait&&f>0?DIM:(f>0?IPC:DIM),lw:2.2,a:seg(u,1.5,2.1)});
    if(f>0)ib_pk(xs[i],488,i+1,wait?DIM:GOLD2,f);
    if(f>0&&wait)txt('待つ',xs[i],545,16,GOLD,{w:700,a:f});}
  if(u>7.6)check(1138,488,24,GREEN,seg(u,7.6,8.2));
  const a2=seg(u,9,9.6);
  pill('TCP 443',1010,130,GREEN,{size:20,a:a2});pill('UDP 443',1210,130,GOLD,{size:20,a:a2});
  pill('入口の番号＝ポート。TCPとUDPは別のルール',640,620,IPC,{size:19,a:seg(u,10.2,10.8)});
  ib_note('小包の数と、落ちる順は説明用',seg(u,1,1.6));
  },'cool');
cap(.5,6.6,'TCPは、順序を守り、落ちた分は送り直します。');
cap(7,13.6,'入口の番号がポート。TCPの443とUDPの443は、別のルールです。');ev(1,'up');ev(1.7,'up');ev(3.6,'buzz');ev(5.4,'whoosh');ev(7.4,'ok');

// ============================================================ 8. TCP の故障
const ib_seq8=K.seq({x0:50,x1:620,y0:92,y1:430,rowH:110,actors:[
  {id:'c',label:'クルマ',col:TEAL,icon:'tcu'},{id:'s',label:'サーバー',col:BLUE,icon:'server'}],
 msgs:[{t:1.2,from:'c',to:'s',label:'SYN',fail:true},{t:3.4,from:'c',to:'s',label:'SYN 再送',fail:true}]});
scene(14,'つながり始めで止まる',TAG,(u,d,t)=>{K.bg('grid',t);
  ib_seq8.draw(u,1,{});
  pill('相手がlistenしていない',335,490,GOLD,{size:20,a:seg(u,5.4,6)});
  txt('TCP の故障：SYN 再送、相手がlistenしていない',335,560,17,DIM,{a:seg(u,5.4,6)});
  const a=seg(u,7.4,8);
  txt('UDP の故障',960,100,21,IPC,{w:800,a});
  K.table(700,130,{cols:[{label:'通信',w:260},{label:'出口の状態表',w:260,al:'c'}],
    rows:[['TCP 443','あり'],['UDP の返事','あり']],k:seg(u,8,9)*2,rowH:56,size:20,col:IPC,hdrH:46,a,strike:[1],sk:seg(u,10,10.8)});
  pill('UDP応答が状態表から外れる',960,360,RED,{size:20,a:seg(u,10.6,11.2)});
  ib_note('再送の回数と表は、説明用の例',seg(u,1.2,1.8));
  },'tense');
cap(.5,6.4,'つなぎ始めの合図に、返事がない。SYNの再送が見えます。');
cap(6.8,13.6,'TCPは、相手が待っていないと失敗。UDPは、返事が状態表から外れます。');ev(1.2,'up');ev(1.9,'no');ev(3.4,'up');ev(4.1,'no');ev(10.2,'buzz');

// ============================================================ 9. TLS：相手を確かめ、保護する
scene(15,'TLS：相手を確かめて、守る',TAG,(u,d,t)=>{K.bg('paper',t);
  const a1=seg(u,.2,.8);
  K.tcu(130,250,{s:1,label:'クルマ',a:a1});K.server(1150,250,{s:1,label:'サーバー',a:a1,t});
  const L=[[200,250],[1080,250]];
  const lk=seg(u,9.6,10.6);
  if(lk<1)K.link(L,DIM,{dim:1,a:a1});
  const cp=seg(u,1.4,4.6);if(cp>0){const x1=1050-ease(cp)*740;K.cert(x1,250,{s:.8,label:'証明書',a:1})}
  const items=['証明書の期限','端末の時刻','名前が合っている','発行元（CA）を知っている'];
  K.checklist(60,350,520,items,seg(u,5,8.6)*4,{rowH:54});
  txt('クルマが、ひとつずつ確かめる',900,350,19,IPC,{w:700,a:seg(u,4.8,5.4)});
  if(lk>0){K.link(L,GREEN,{k:lk,glow:1,a:1});K.flowDots(L,t,GOLD2,{n:6,a:seg(u,10.6,11)});lockIcon(640,236,34,GREEN,seg(u,10,10.6));if(u>10.2)K.burst(640,250,seg(u,10.2,11),GREEN,{r:60})}
  const b1=seg(u,5.6,6.2),b2=seg(u,10.6,11.4);
  pill('通信相手を確かめる',900,420,IPC,{size:21,a:b1});pill('内容を保護する',900,500,GREEN,{size:21,a:b2});
  },'cool');
cap(.5,5.6,'次は、相手の確認です。サーバーが証明書を見せます。');
cap(6,10.4,'クルマが、期限、時刻、名前、発行元を確かめる。');
cap(10.8,14.6,'確かめ終えて、内容が守られます。');ev(1.4,'whoosh');ev(5.4,'tick');ev(6.6,'tick');ev(7.7,'tick');ev(8.6,'tick');ev(10,'ok');

// ============================================================ 10. TLS の故障
const ib_seq10=K.seq({x0:690,x1:1230,y0:92,y1:440,rowH:110,actors:[
  {id:'c',label:'クルマ',col:TEAL,icon:'tcu'},{id:'s',label:'サーバー',col:BLUE,icon:'server'}],
 msgs:[{t:8,from:'c',to:'s',label:'機器証明書'},{t:10.4,from:'s',to:'c',label:'拒否',dash:true,fail:true,col:RED}]});
scene(14,'認証できない、の見え方',TAG,(u,d,t)=>{K.bg('paper',t);
  txt('サーバーの証明書を、クルマが確かめる',310,110,20,IPC,{w:700,a:seg(u,.4,1)});
  K.checklist(60,150,500,[{label:'証明書の期限',ng:true},{label:'端末の時刻',ng:true},{label:'名前の不一致',ng:true},{label:'CAの不足',ng:true}],seg(u,1,6.5)*4,{rowH:64,ngCol:RED});
  pill('どれか 1 つでも当てはまると、認証できない',310,470,GOLD,{size:19,a:seg(u,6.6,7.2)});
  ib_seq10.draw(u,1,{});
  txt('サーバーが、クルマの証明書を確かめる',960,110,20,IPC,{w:700,a:seg(u,7.4,8)*0});
  pill('クライアント証明書拒否',960,500,RED,{size:20,a:seg(u,11,11.6)});
  },'tense');
cap(.5,7,'証明書の期限、端末の時刻、名前、発行元。一つでも合わないと、つながりません。');
cap(7.6,13.6,'機器の証明書を、サーバーが断ることもあります。');ev(1.8,'no');ev(3.2,'no');ev(4.6,'no');ev(6,'no');ev(8,'up');ev(10.4,'buzz');

// ============================================================ 11. 機器の識別：IP だけに任せない
scene(14,'IPだけに任せない',TAG,(u,d,t)=>{K.bg('grid',t);
  const a1=seg(u,.2,.8),ys=[170,330,490],cols=[TEAL,GOLD,'#F28FB3'],nm=['A','B','C'];
  ys.forEach((y,i)=>{K.tcu(120,y,{s:.7,label:'クルマ'+nm[i],a:a1});
    const pts=[[190,y],[480,330]];K.link(pts,cols[i],{k:seg(u,.6+i*.2,1.4+i*.2),a:.7});K.flowDots(pts,t,cols[i],{n:3,a:seg(u,1.6,2),speed:.3})});
  K.node(600,330,180,76,'NAT',{icon:'gear',col:TEAL,sub:'同じ出口',led:GREEN,a:a1});
  const P=[[690,330],[1040,330]];K.link(P,IPC,{k:seg(u,1.6,2.6),a:.8});
  K.server(1130,330,{s:1,label:'サーバー',a:a1,t});
  pill('複数のクルマが、同じ出口を共有する',640,170,GOLD,{size:20,a:seg(u,3,3.6)});
  pill('IPは、再割当やNATで変わる',640,225,RED,{size:19,a:seg(u,4.2,4.8)});
  if(u>6.6){const a=seg(u,6.6,7.4);
    ys.forEach((y,i)=>{K.cert(270,y,{s:.45,col:cols[i],a});pill('Device ID',330,y+34,cols[i],{size:15,a:seg(u,7.2,7.8)})});
    pill('機器証明書 ＋ Device ID',640,450,GREEN,{size:21,a:seg(u,7.8,8.4)});
    const b=seg(u,9,9.8);pill('どの車両へ何を許可するか',900,570,GOLD,{size:20,a:b});txt('アプリが判断する',900,615,20,INK,{w:700,a:b})}
  },'cool');
cap(.5,7,'複数のクルマが、同じ出口を共有することもあります。');
cap(7.4,13.8,'だから、機器の証明書とDevice IDを組み合わせます。');ev(1.4,'up');ev(3.2,'tick');ev(7,'ping');ev(9,'ok');

// ============================================================ 12. ping は通らない、でも HTTPS は使える
scene(14,'pingだけでは、決められない',TAG,(u,d,t)=>{K.bg('paper',t);
  function row(y,l1,ok1,l2,ok2,msg,a){pill(l1,150,y,GOLD,{size:20,a});if(ok1)check(260,y,26,GREEN,a);else K.cross(260,y,26,RED,a);
    txt('→',330,y,26,DIM,{a});pill(l2,520,y,IPC,{size:20,a});if(ok2===1)check(700,y,26,GREEN,a);else K.badge('?',700,y,GOLD,{r:18,a});
    txt(msg,780,y,20,INK,{al:'left',w:700,a})}
  row(140,'ping（ICMP）',0,'HTTPS',1,'ICMPを許可しない構成でも、業務通信は成立',seg(u,.6,1.4));
  row(230,'ping（ICMP）',1,'TCP 443・TLS・API',0,'ここは、まだ確かめていない',seg(u,3.6,4.4));
  txt('そこで、実際に必要なものを、順に確かめる',640,340,21,IPC,{w:700,a:seg(u,6,6.6)});
  K.steps(640,470,1160,[{label:'FQDN'},{label:'ポート'},{label:'プロトコル'},{label:'認証'},{label:['最小の','業務応答']}],seg(u,6.6,12.6)*5,{t});
  },'cool');
cap(.5,6.8,'pingだけ失敗しても、HTTPSが使えることがあります。');
cap(7.2,13.6,'確かめるのは、名前、ポート、プロトコル、認証、最小の業務応答です。');ev(.8,'no');ev(1.6,'ok');ev(3.8,'ping');ev(7,'tick');ev(8.6,'tick');ev(10.2,'tick');ev(11.8,'ok');

// ============================================================ 13. まとめ
scene(12,'',TAG,(u,d,t)=>{K.bg('grid',t,{dim:.2});K.recap(u,['名前を引き、接続先を知る（DNS）','道を決める。戻り道と、出口の変換も見る（IP）','つなぎを作る。入口はポート番号（TCP）','相手を確かめ、内容を守る（TLS）'],{col:IPC,t0:.6,step:1.3})},'bright');
cap(.5,5.6,'名前、道、つなぎ、相手の確認。四つの順です。');
cap(6,11.6,'どこで止まったかを、分けて見ます。');ev(.8,'tick');ev(2.1,'tick');ev(3.4,'tick');ev(4.7,'ok');

// ============================================================ 14. しめ
scene(14,'',TAG,(u,d,t)=>endcard(u,t,'どこで止まったかを、分けて見る。','IP・DNS・TCP・TLS：インターネットの基礎'),'bright');
cap(.8,7,'名前、道、つなぎ、相手の確認。一つずつ、確かめましょう。');ev(2,'big');
