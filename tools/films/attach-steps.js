const TAGA=['ATTACH',TEAL];
// ---------- 部品（この作品だけで使う。接頭辞 at）----------
const AN={ue:[150,540,'端末','',GOLD],enb:[420,540,'基地局','eNodeB',TEAL],sgw:[740,540,'中継','S-GW',GOLD2],pgw:[1070,540,'出口','P-GW',GREEN],mme:[600,330,'指揮者','MME',BLUE],hss:[250,330,'契約の名簿','HSS',GREEN],pcrf:[1070,330,'方針係','PCRF',GOLD]};
const ALK=[['ue','enb'],['enb','mme'],['mme','hss'],['mme','sgw'],['enb','sgw'],['sgw','pgw'],['pgw','pcrf']];
let AD=0;
const atXY=k=>[AN[k][0],AN[k][1]+AD];
const atPts=(...ks)=>ks.map(atXY);
function atBG(t){AD=0;bgPlant(t)}
function atNote(a=1){txt('図は説明用のイメージ',1244,700,14,DIM,{al:'right',w:700,a})}
function atNode(k,a=1,on=0){const n=AN[k],px=n[0],py=n[1]+AD,col=n[4];rr(px-86,py-42,172,84,12,{fill:'#0b1730',stroke:col,lw:on?4:2.4,a,glow:on?col:null});txt(n[2],px,n[3]?py-10:py,28,INK,{w:900,a});if(n[3])txt(n[3],px,py+21,17,col,{w:700,a})}
// o: a, only(強調する節点の配列。ほかは薄く), on(光らせる節点), al(節点ごとの透明度), skip(描かない節点)
function atMap(o={}){const a=o.a??1,only=o.only,on=o.on||{},al=k=>a*(only&&!only.includes(k)?.22:1)*(o.al&&o.al[k]!==undefined?o.al[k]:1);
  ALK.forEach(l=>{const p=atXY(l[0]),q=atXY(l[1]);line(p[0],p[1],q[0],q[1],'rgba(147,160,181,.45)',2,{a:Math.min(al(l[0]),al(l[1])),dash:l[0]==='ue'?[3,8]:null})});
  for(const k in AN){if(o.skip&&o.skip.includes(k))continue;atNode(k,al(k),on[k]?1:0)}}
const ATN=['要求','認証','暗号化','位置登録','道づくり','無線設定','道の完成'];
// 画面下の「いま何段目か」。cur=0..6 が現在、7 で全部完了、-1 で未着手
function atTrack(cur,a=1){const y=652,x0=100,dx=128;line(x0,y,x0+dx*6,y,'rgba(147,160,181,.35)',3,{a});if(cur>0)line(x0,y,x0+dx*Math.min(cur,6),y,GOLD,3,{a,glow:GOLD});
  ATN.forEach((s,i)=>{const px=x0+dx*i,done=i<cur,now=i===cur,col=done?GREEN:now?GOLD:DIM;circ(px,y,17,'#0b1730',{a});circ(px,y,17,col,{stroke:1,lw:now?4:2.5,a,glow:now?GOLD:null});if(done)check(px,y,16,GREEN,a);else txt(String(i+1),px,y+1,19,col,{w:900,a});txt(s,px,y+35,18,done||now?INK:DIM,{w:700,a})})}
function atPhone(px,py,a=1,o={}){const s=o.s||1,col=o.col||GOLD,b=o.bars||0;rr(px-36*s,py-66*s,72*s,132*s,13*s,{fill:'#0b1730',stroke:o.on?TEAL:col,lw:3,a,glow:o.on?TEAL:null});rr(px-28*s,py-52*s,56*s,92*s,5*s,{fill:'#111c30',a});
  for(let i=0;i<4;i++){const h=(6+i*5)*s;rr(px-22*s+i*9*s,py-28*s-h,6*s,h,1.5*s,{fill:b>i+.5?TEAL:'#2a3447',a,glow:b>i+.5?TEAL:null,blur:8})}circ(px,py+53*s,4*s,DIM,{a})}
function atToggle(px,py,on,a=1){rr(px-48,py-22,96,44,22,{fill:mix('#2a3447',GOLD,on),stroke:DIM,lw:2,a});circ(px-26+52*on,py,16,INK,{a})}
function atTag(px,py,col,a=1,s=1){rr(px-18*s,py-11*s,36*s,22*s,5*s,{fill:col,a:a*.92,glow:col,blur:8});circ(px-10*s,py,3*s,'#0b1730',{a})}
function atDot(pts,p,col,label,o={}){if(p<=0||p>=1)return;const q=along(pts,ease(p));circ(q[0],q[1],o.r||9,col,{glow:col,blur:22});circ(q[0],q[1],4,'#fff');if(label)pill(label,q[0],q[1]-(o.dy||38),col,{size:o.size||18})}
// 封筒。glass=中身が見える、frost=鍵つき、それ以外は普通
function atEnv(px,py,s,col,o={}){const a=o.a??1,w=56*s,h=38*s;
  if(o.glass){rr(px-w/2,py-h/2,w,h,6*s,{fill:'rgba(143,176,234,.12)',stroke:col,lw:2.5,a,glow:col,blur:12});const R=o.rows||[RED,DIM,DIM],bh=(h-12*s)/3-3*s;R.forEach((c,i)=>rr(px-w/2+8*s,py-h/2+7*s+i*(bh+3*s),w-16*s,bh,2*s,{fill:c,a:a*(i?.5:.9)}));return}
  if(o.frost){rr(px-w/2,py-h/2,w,h,6*s,{fill:'#26324a',stroke:col,lw:2.5,a,glow:col,blur:12});lockIcon(px,py-6*s,22*s,col,a);return}
  rr(px-w/2,py-h/2,w,h,5*s,{fill:'#1c2431',stroke:col,lw:2.5,a,glow:col,blur:10});x.save();x.globalAlpha*=a;x.strokeStyle=col;x.lineWidth=2;x.beginPath();x.moveTo(px-w/2,py-h/2);x.lineTo(px,py+2*s);x.lineTo(px+w/2,py-h/2);x.stroke();x.restore()}
function atKey(px,py,s,col,a=1,o={}){const T=[2,0,3,1,2];x.save();x.globalAlpha*=a;x.strokeStyle=col;x.fillStyle=col;x.lineWidth=3;if(o.glow){x.shadowColor=col;x.shadowBlur=14}if(o.ghost){x.lineWidth=2;x.globalAlpha*=.75}
  x.beginPath();x.arc(px-34*s,py,12*s,0,7);x.moveTo(px-22*s,py);x.lineTo(px+40*s,py);x.stroke();
  for(let i=0;i<5;i++){const tx=px-4*s+i*9*s,th=T[i]*6*s+4*s;if(o.ghost)x.strokeRect(tx,py,6*s,th);else x.fillRect(tx,py,6*s,th)}x.restore()}
function atLetter(px,py,head,inside,a=1){rr(px-64,py-42,128,84,8,{fill:'#1c2431',stroke:INK,lw:2.5,a,glow:GOLD,blur:10});txt('宛先札',px-54,py-24,15,DIM,{al:'left',w:700,a});if(head===0)txt('0',px+40,py-24,28,RED,{w:900,a});else atTag(px+40,py-24,head,a,.8);
  line(px-64,py-10,px+64,py-10,'rgba(147,160,181,.5)',1.5,{a});txt('中の札',px-54,py+16,15,DIM,{al:'left',w:700,a});atTag(px+30,py+16,inside,a,.9)}
function atPkg(px,py,a,open){rr(px-52,py-36,104,72,10,{fill:'rgba(11,23,48,.95)',stroke:BLUE,lw:3,a,glow:BLUE,blur:12});atEnv(px,py-open*70,.9,GOLD,{a})}

// ===== 1 題 =====
scene(6,'',TAGA,(u,d,t)=>{atBG(t);const a=seg(u,.5,1.5);
  const on=1-seg(u,1,1.6);txt('機内モード',140,418,20,DIM,{w:900,a});atToggle(140,455,on,a);atPhone(140,568,a,{s:.75,bars:seg(u,1.8,2.6)*4,on:u>2.2});
  const X=i=>340+i*125,Y=570,p=seg(u,2,5.2)*6;
  for(let i=0;i<6;i++){const g=clamp(p-i);line(X(i)+26,Y,X(i+1)-26,Y,'rgba(147,160,181,.4)',3,{a});if(g>0)line(X(i)+26,Y,X(i)+26+(X(i+1)-X(i)-52)*g,Y,GOLD,4,{a,glow:GOLD})}
  for(let i=0;i<7;i++){const lit=p>=i-.02&&u>2;circ(X(i),Y,24,'#0b1730',{a});circ(X(i),Y,24,lit?GOLD:TEAL,{stroke:1,lw:3,a,glow:lit?GOLD:TEAL});txt(String(i+1),X(i),Y+1,24,INK,{w:900,a})}
  title('Attachを一手ずつ','電源を入れてから、データの道ができるまで',a,{y:250,size:76,k:'ATTACH, STEP BY STEP'})},'cool');
cap(1,5.6,'端末の電源を入れる。そこから、データが流れる道ができるまで、網の中で何が起きるのか。');ev(.6,'ding');ev(1.2,'click');

// ===== 2 入口：機内モードを切る → 登録 と 道 を いっぺんに =====
scene(12,'Attach ＝ 登録と、データの道を、いっぺんに',TAGA,(u,d,t)=>{atBG(t);
  const P=[190,500],N=[640,500],I=[1090,500],a=out(seg(u,.2,.9));
  txt('機内モード',190,262,22,DIM,{w:900,a});atToggle(190,305,1-seg(u,1.4,2),a);
  // 網とネット
  rr(540,430,200,140,22,{fill:'#0b1730',stroke:TEAL,lw:3,a,glow:TEAL,blur:14});txt('携帯網',640,468,32,INK,{w:900,a});
  circ(I[0],I[1],62,BLUE,{stroke:1,lw:3,a,glow:BLUE});x.save();x.globalAlpha*=a;x.strokeStyle=BLUE;x.lineWidth=2;x.beginPath();x.ellipse(I[0],I[1],28,62,0,0,7);x.moveTo(I[0]-62,I[1]);x.lineTo(I[0]+62,I[1]);x.stroke();x.restore();txt('ネット',I[0],I[1]+96,26,INK,{w:900,a});
  const reg=seg(u,6.2,6.8)*(1-seg(u,7.5,8)),pip=seg(u,5,7)*(1-seg(u,7.5,8)*.8);
  // 4G：いっぺんに
  if(pip>0)pipe([[250,545],[1030,545]],seg(u,5,7),TEAL,{a:1-seg(u,7.5,8)*.8});
  atPhone(P[0],P[1],a,{s:1.3,bars:seg(u,1.9,2.6)*4,on:u>2.6});
  if(u>2.6&&u<4.3)atEnv(lerp2(P[0]+60,N[0]-100,ease(seg(u,2.6,4.3))),P[1]-30,1.1,GOLD,{});
  if(u>2.6&&u<4.3)pill('つなぎたい',lerp2(P[0]+60,N[0]-100,ease(seg(u,2.6,4.3))),P[1]-76,GOLD,{size:20});
  const rg=seg(u,4.3,5.1);if(rg>0&&rg<1)ring(N[0],N[1],60+rg*70,GOLD,1-rg,4);
  pill('この一手が Attach',640,215,GOLD,{a:seg(u,4.4,5)*(1-seg(u,7.4,7.9)),size:26});
  const st=seg(u,4.8,6.4);if(st>0&&st<1){const q=along([[630,392],[255,392]],ease(st));circ(q[0],q[1],24,GREEN,{stroke:1,lw:3,glow:GREEN});check(q[0],q[1],22,GREEN)}
  if(reg>0||(u>6.4&&u<7.9)){circ(P[0]+54,P[1]-86,24,'#0b1730',{a:1-seg(u,7.5,7.9)});circ(P[0]+54,P[1]-86,24,GREEN,{stroke:1,lw:3,glow:GREEN,a:1-seg(u,7.5,7.9)});check(P[0]+54,P[1]-86,22,GREEN,1-seg(u,7.5,7.9))}
  pill('① 網に登録される',430,330,GREEN,{a:seg(u,5.2,5.8)*(1-seg(u,7.4,7.9)),size:22});
  pill('② 最初の1本のデータの道',840,616,TEAL,{a:seg(u,5.6,6.2)*(1-seg(u,7.4,7.9)),size:22});txt('デフォルトベアラ',840,650,18,DIM,{w:700,a:seg(u,6,6.6)*(1-seg(u,7.4,7.9))});
  const ip=seg(u,6.6,7.6);if(ip>0&&ip<1){const q=along([[1030,505],[250,505]],ease(ip));pill('IP',q[0],q[1],GREEN,{size:20})}
  if(u>=7.6&&u<7.9)pill('IP',250,505,GREEN,{size:20,a:1-seg(u,7.6,7.9)});
  // 5G：二つに分かれる
  pill('5Gでは、二つの手順に分かれる',640,215,RED,{a:seg(u,8,8.6),size:24});
  const e2=seg(u,8.2,9.3);if(e2>0&&e2<1){const px=lerp2(P[0]+60,N[0]-100,ease(e2));atEnv(px,P[1]-30,1.1,GOLD,{});pill('つなぎたい',px,P[1]-76,GOLD,{size:20})}
  const b1=seg(u,9.4,10.4);if(b1>0&&b1<1){const q=along([[630,392],[255,392]],ease(b1));circ(q[0],q[1],24,GREEN,{stroke:1,lw:3,glow:GREEN});check(q[0],q[1],22,GREEN);pill('登録',q[0],q[1]-46,GREEN,{size:18})}
  if(u>=10.4&&u>8){circ(P[0]+54,P[1]-86,24,'#0b1730');circ(P[0]+54,P[1]-86,24,GREEN,{stroke:1,lw:3,glow:GREEN});check(P[0]+54,P[1]-86,22,GREEN)}
  const b2=seg(u,10.6,11.4);if(b2>0&&b2<1){const px=lerp2(P[0]+60,N[0]-100,ease(b2));atEnv(px,P[1]-30,1.1,TEAL,{});pill('道づくり',px,P[1]-76,TEAL,{size:20})}
  txt('登録のあとで、別の依頼',640,640,22,GOLD2,{w:900,a:seg(u,10.2,10.8)});
  },'warm');
cap(.5,4.6,'スマホの機内モードを切ると、網に登録され、データの道ももらう。');cap(4.8,8,'この手順がAttach。4Gは常時接続が前提なので、一度に済ませる。');cap(8.2,11.8,'5Gでは、登録とデータの道が、二つの手順に分かれる。');ev(1.6,'click');ev(2.2,'wake');ev(4.4,'ding');ev(6.4,'ok');ev(7,'up');ev(9.6,'tick');ev(11,'tick');
function lerp2(a,b,k){return a+(b-a)*k}

// ===== 3 指揮者の MME が、三方向に順に頼む =====
scene(11,'七つの区間 ＝ MMEが三方向に順に頼む',TAGA,(u,d,t)=>{atBG(t);
  const O=['ue','enb','mme','hss','sgw','pgw','pcrf'],al={};O.forEach((k,i)=>al[k]=out(seg(u,.2+i*.12,.7+i*.12)));
  const BT=[atPts('ue','enb','mme'),atPts('mme','hss','mme'),atPts('mme','enb','ue','enb','mme'),atPts('mme','hss','mme'),atPts('mme','sgw','pgw','sgw','mme'),atPts('mme','enb','ue','enb','mme'),atPts('mme','sgw')],
    COL=[GOLD,BLUE,TEAL,GREEN,GOLD,BLUE,GREEN],NM=['① 要求','② 認証','③ 暗号化（NASセキュリティ）','④ 位置登録','⑤ セッション作成','⑥ 無線設定','⑦ 経路確定'],NODES=[['ue','enb','mme'],['mme','hss'],['mme','enb','ue'],['mme','hss'],['mme','sgw','pgw'],['mme','enb','ue'],['mme','sgw']];
  const cur=u<1.5?-1:u>=8.1?7:Math.min(6,Math.floor((u-1.5)/.95));const on={};if(cur>=0&&cur<7)NODES[cur].forEach(k=>on[k]=1);if(u>=8.1)on.mme=1;
  atMap({al,on});
  BT.forEach((pts,i)=>{const s=1.5+i*.95,p=seg(u,s,s+.9);if(p>0)path(pts,ease(p),COL[i],4,{a:p>=1?.28:.95,glow:p>=1?null:COL[i]});if(p>0&&p<1){const q=along(pts,ease(p));circ(q[0],q[1],10,COL[i],{glow:COL[i],blur:22});circ(q[0],q[1],4,'#fff')}});
  if(cur>=0&&cur<7)pill(NM[cur],640,215,COL[cur],{size:26});
  if(u>=8.1){const r=seg(u,8.1,8.8),M=atXY('mme'),H=atXY('hss'),S=atXY('sgw'),E=atXY('enb');
    [[H,'S6a',[425,300]],[S,'S11',[722,430]],[E,'S1-MME',[480,418]]].forEach((z,i)=>{const b=seg(u,8.1+i*.4,8.7+i*.4);const g=[M[0]+(z[0][0]-M[0])*.78,M[1]+(z[0][1]-M[1])*.78];arrow(M[0],M[1]+(i?42:0),g[0],g[1]-(i?42:0)*0,BLUE,{a:b,lw:5,h:16,glow:1});txt(z[1],z[2][0],z[2][1],20,GOLD2,{w:900,a:b})});
    pill('三方向に、順に頼んでいく',640,215,BLUE,{a:r,size:26})}
  atTrack(cur,seg(u,1,1.6))},'cool');
cap(.5,7.6,'Attachは七つの区間で進む。全体を指揮するのは、MME。');cap(8,10.8,'MMEは、名簿（HSS）、中継（S-GW）、基地局（eNodeB）へ、順に頼む。');for(let i=0;i<7;i++)ev(1.5+i*.95,'tick');ev(8.2,'ding');

// ===== 4 ① 要求 ＝ 鍵がまだない。中身は丸見え =====
scene(10,'① 要求 ＝ まだ鍵がないので、平文',TAGA,(u,d,t)=>{atBG(t);
  atMap({only:['ue','enb','mme'],on:{ue:u>.8&&u<1.4,mme:u>4.1&&u<5}});
  const pts=atPts('ue','enb','mme'),MG=[285,462];
  // のぞき見
  const rd=win(u,1.7,4.4,.25),rd2=win(u,5.8,8,.25);
  circ(MG[0],MG[1],22,RED,{stroke:1,lw:4,a:.9,glow:rd>0?RED:null});line(MG[0]+16,MG[1]+16,MG[0]+34,MG[1]+34,RED,6,{a:.9});txt('のぞき見',MG[0]+34,MG[1]-14,20,RED,{al:'left',w:900,a:seg(u,.8,1.4)});
  if(rd>0){line(MG[0],MG[1]-22,MG[0],418,RED,2,{a:rd*.7,dash:[4,5]});pill('IMSI（契約者番号）が、読み取れる',285,396,RED,{a:rd,size:22})}
  const p1=seg(u,.9,4.4);if(p1>0&&p1<1){const q=along(pts,ease(p1));atEnv(q[0],q[1],2.4,GOLD,{glass:1})}
  if(rd2>0){txt('？',MG[0],MG[1]-2,30,RED,{w:900,a:rd2});pill('読み取れない',285,396,GREEN,{a:rd2,size:22})}
  const p2=seg(u,5.6,8.4);if(p2>0&&p2<1){const q=along(pts,ease(p2));atEnv(q[0],q[1],2.4,TEAL,{frost:1})}
  pill('端末が MME に「つなぎたい」と頼む',640,215,GOLD,{a:seg(u,.4,1)*(1-seg(u,4.4,4.8)),size:24});
  pill('鍵がない。手紙の中身は、そのまま空中を流れる',640,215,RED,{a:seg(u,4.6,5.2)*(1-seg(u,5.4,5.7)),size:24});
  pill('5Gでは、契約者番号を隠して送る（SUCI）',640,215,GREEN,{a:seg(u,5.8,6.4),size:24});
  atTrack(0,1)},'tense');
cap(.4,4.4,'まず端末が、MMEにAttach Requestを送る。中身は、ガラス越しに見える。');cap(4.7,7.8,'この時点では鍵がない。初回の契約者番号（IMSI）も、そのまま流れる。');cap(8,9.8,'これは4Gの弱点。5Gでは隠して送る。');ev(.9,'whoosh');ev(2,'alarm');ev(5.6,'whoosh');ev(7.2,'ok');

// ===== 5 ② 認証 ・ ③ 暗号化 ＝ 鍵が合えば、扉が開く =====
const AKP=[770,330];
scene(15,'② 認証 ・ ③ NASセキュリティ ＝ 鍵が合えば、正しい相手',TAGA,(u,d,t)=>{atBG(t);
  const match=seg(u,10.2,10.9);
  atMap({only:['ue','enb','mme','hss'],on:{hss:u>.6&&u<4.6,ue:(u>6.6&&u<8.6)||u>13.4,mme:u>9.8&&u<11.2}});
  // MME の横の「正解」の鍵穴
  const pa=seg(u,3.4,4.2);txt('正解の鍵穴',AKP[0],AKP[1]-52,20,GOLD2,{w:900,a:pa});atKey(AKP[0],AKP[1],1.6,match>0?GREEN:GOLD2,pa,{ghost:match<.5,glow:match>.5});
  if(match>.5){check(AKP[0]+130,AKP[1]-4,36,GREEN,match);txt('合った',AKP[0]+10,AKP[1]+64,26,GREEN,{w:900,a:match})}
  // MME → HSS 照会
  atDot(atPts('mme','hss'),seg(u,.6,2.2),GOLD,'認証データを',{size:18});
  // HSS → MME  問い＋正解
  const q1=seg(u,2.4,4);if(q1>0&&q1<1){const q=along(atPts('hss','mme'),ease(q1));rr(q[0]-34,q[1]-36,68,48,8,{fill:'#0b1730',stroke:BLUE,lw:2.5,glow:BLUE});txt('？',q[0],q[1]-12,32,GOLD2,{w:900});atKey(q[0]+8,q[1]+24,.6,GOLD2,1)}
  // 問いが端末へ
  const q2=seg(u,4.3,6.5);if(q2>0&&q2<1){const q=along(atPts('mme','enb','ue'),ease(q2));rr(q[0]-34,q[1]-24,68,48,8,{fill:'#0b1730',stroke:BLUE,lw:2.5,glow:BLUE});txt('？',q[0],q[1]+1,32,GOLD2,{w:900})}
  if(u>3.9&&u<4.4)atKey(lerp2(600,AKP[0],seg(u,3.9,4.4)),330,.8,GOLD2,1);
  txt('問い',335,448,20,BLUE,{w:900,a:win(u,4.8,6.4,.2)});
  // 端末の USIM が答えを作る
  const us=win(u,6.5,8.2,.25);if(us>0){chip(150,462,44,{a:us,on:1});for(let i=0;i<3;i++){const an=t*5+i*2.1;circ(150+Math.cos(an)*38,462+Math.sin(an)*38,4,GOLD,{a:us,glow:GOLD})}txt('USIMで答えを作る',150,418,18,GOLD,{w:900,a:us})}
  // 答えの鍵が戻る
  const r1=seg(u,8,9.9);if(r1>0&&r1<1){const q=along(atPts('ue','enb','mme'),ease(r1));atKey(q[0],q[1],1.1,GOLD,1,{glow:1});txt('答え',q[0],q[1]-30,20,GOLD,{w:900})}
  const r2=seg(u,9.9,10.8);if(r2>0&&r2<1){const q=along([[600,330],[AKP[0],AKP[1]]],ease(r2));atKey(q[0],q[1],1.6,GOLD,1,{glow:1})}
  // ③ 鍵つきの手紙
  const s1=seg(u,11.3,13.5);if(s1>0&&s1<1){const q=along(atPts('mme','enb','ue'),ease(s1));atEnv(q[0],q[1],1.5,TEAL,{frost:1});pill('鍵つきの手紙',q[0]+20,q[1]-44,TEAL,{size:18})}
  if(u>13.4){const b=seg(u,13.4,14);lockIcon(236,512,30,TEAL,b);lockIcon(690,300,30,TEAL,b)}
  pill('② 認証：答えが正解に合えば、正しい相手',640,215,BLUE,{a:seg(u,.4,1)*(1-seg(u,10.9,11.3)),size:24});
  pill('③ ここから先の手紙は、鍵つき',640,215,TEAL,{a:seg(u,11.2,11.9),size:26});
  pill('再Attachで有効な鍵が残っていれば、認証は省けることもある',640,612,GOLD2,{a:seg(u,13.4,14.2),size:19});
  atTrack(u<11?1:2,1)},'tense');
cap(.4,6.4,'MMEは名簿（HSS）から問いと正解をもらい、問いを端末へ送る。');cap(6.6,10.9,'端末はUSIMで答えを作って返す。MMEが、正解の鍵穴に合わせる。');cap(11.2,14.8,'合えば、ここから先の手紙に鍵がかかる。NASセキュリティだ。');ev(.6,'whoosh');ev(2.4,'whoosh');ev(4.4,'whoosh');ev(6.8,'blip');ev(8,'whoosh');ev(10.3,'ok');ev(11.3,'whoosh');ev(13.6,'ding');

// ===== 6 ④ 位置登録 ＝ 名簿に、担当を書き込む。契約に接続先はあるか =====
scene(9,'④ 位置登録 ＝ 名簿に担当を記し、契約を受け取る',TAGA,(u,d,t)=>{atBG(t);
  atMap({only:['mme','hss'],on:{hss:u>1.6&&u<3.4,mme:u>4.4}});
  // 名簿の台帳
  const lg=seg(u,.2,.8);rr(120,404,260,96,12,{fill:'rgba(8,16,30,.94)',stroke:GREEN,lw:2.5,a:lg});txt('この端末の担当',250,426,20,GREEN,{w:900,a:lg});rr(150,444,200,40,8,{stroke:DIM,lw:2,dash:[5,5],a:lg});
  const pn=seg(u,2.3,3);if(pn>0){const py=lerp2(380,464,out(pn));atTag(215,py,BLUE,1,1.2);txt('MME',276,py,20,BLUE,{w:900})}
  atDot(atPts('mme','hss'),seg(u,.6,2.2),GOLD,'私が担当です',{size:18});
  // 契約の控え
  const ct=seg(u,3.2,4.8);if(ct>0&&ct<1){const q=along(atPts('hss','mme'),ease(ct));rr(q[0]-30,q[1]-36,60,72,6,{fill:'#10202e',stroke:GREEN,lw:2.5,glow:GREEN});for(let i=0;i<3;i++)line(q[0]-18,q[1]-18+i*16,q[0]+18,q[1]-18+i*16,GREEN,3)}
  const la=seg(u,4.6,5.2);if(la>0){rr(702,258,236,178,14,{fill:'rgba(8,16,30,.94)',stroke:GREEN,lw:2.5,a:la});txt('契約の接続先（APN）',820,282,18,GREEN,{w:900,a:la});
    const RW=[['接続先 1（デフォルト）',TEAL],['接続先 2',GOLD],['接続先 3',BLUE]];RW.forEach((r,i)=>{const y=312+i*40,hit=i===0&&u>7.6;rr(714,y,212,32,7,{fill:hit?'rgba(143,211,166,.25)':'rgba(11,23,48,.9)',stroke:hit?GREEN:r[1],lw:hit?3:2,a:la,glow:hit?GREEN:null});rr(714,y,12,32,6,{fill:r[1],a:la});txt(r[0],738,y+17,16,INK,{al:'left',w:700,a:la})})}
  // 端末が求める接続先：A=契約にない、B=ある
  const A1=seg(u,5.4,6.1),A2=seg(u,6.1,6.7);if(A1>0&&A2<1){const px=lerp2(560,700,A1*(1-A2*A2)),py=455;rr(px-8,py-17,106,34,8,{fill:'#0b1730',stroke:RED,lw:2.5,glow:RED});rr(px-8,py-17,12,34,6,{fill:RED});txt('求める名前',px+50,py+1,16,INK,{w:700});if(A1>=1&&A2<.4){txt('×',px+120,py,38,RED,{w:900})}}
  const B1=seg(u,7,7.9);if(B1>0){const k=ease(B1),px=lerp2(560,712,k),py=lerp2(455,328,k);rr(px-8,py-17,106,34,8,{fill:'#0b1730',stroke:TEAL,lw:2.5,glow:TEAL,a:1-seg(u,7.9,8.3)});rr(px-8,py-17,12,34,6,{fill:TEAL,a:1-seg(u,7.9,8.3)});txt('求める名前',px+50,py+1,16,INK,{w:700,a:1-seg(u,7.9,8.3)})}
  if(u>7.9){check(962,328,26,GREEN,seg(u,7.9,8.4))}
  pill('④ 位置登録：名簿に、登録先を知らせる',640,215,GREEN,{a:seg(u,.3,.9)*(1-seg(u,5.3,5.7)),size:24});
  pill('求めた接続先が一覧になければ、Attachは断られる',640,215,RED,{a:win(u,5.5,7,.25),size:24});
  pill('一覧にあれば、先へ進める',640,215,GREEN,{a:seg(u,7.5,8.1),size:24});
  atTrack(3,1)},'cool');
cap(.4,3.4,'MMEはHSSに、この端末の登録先は自分だと知らせる。');cap(3.6,6.8,'返ってきた契約に、端末が求めた接続先（APN）があるか確かめる。');cap(7,8.8,'一覧になければ、Attachはここで断られる。');ev(.6,'whoosh');ev(2.4,'drop');ev(3.2,'whoosh');ev(5.8,'no');ev(7.9,'ok');

// ===== 7 ⑤ 道づくり ＝ 宛先札を、受け取る側が決めて渡す =====
scene(14,'⑤ セッション作成 ＝ 道を作り、宛先札を交換する',TAGA,(u,d,t)=>{atBG(t);
  atMap({only:['mme','sgw','pgw','pcrf'],on:{sgw:u>2.8&&u<3.8||u>9.6&&u<10.6,pgw:u>5&&u<8.8,mme:u>11.6&&u<12.4}});
  const M=atXY('mme'),S=atXY('sgw'),G=atXY('pgw'),C=atXY('pcrf');
  // できあがった道：S-GW と P-GW の間
  const rd=seg(u,11,12.2);if(rd>0){rr(826,530,150,22,11,{fill:'rgba(92,195,199,.25)',stroke:TEAL,lw:2.5,a:rd,glow:TEAL});for(let i=0;i<4;i++){const q=((t*.5)+i/4)%1;circ(840+q*120,541,5,'#fff',{a:rd*Math.min(1,q*6,(1-q)*6),glow:TEAL})}}
  const ds=seg(u,12,12.8);if(ds>0){line(655,560,505,560,DIM,3,{a:ds,dash:[6,8]});txt('基地局へは、まだ',580,596,16,DIM,{w:700,a:ds})}
  // 手紙
  const L1=seg(u,.8,3),L2=seg(u,3.4,5.4),R1=seg(u,8.4,10),R2=seg(u,10.2,11.8);
  if(L1>0&&L1<1){const q=along([M,S],ease(L1));atLetter(q[0],q[1],0,GOLD)}
  if(L2>0&&L2<1){const q=along([S,G],ease(L2));atLetter(q[0],q[1]-6,0,TEAL)}
  if(R1>0&&R1<1){const q=along([G,S],ease(R1));atLetter(q[0],q[1]-6,TEAL,GREEN)}
  if(R2>0&&R2<1){const q=along([S,M],ease(R2));atLetter(q[0],q[1],GOLD,TEAL)}
  // 受け取った札を、手元に置く
  const hold=(k,cols,a)=>{const p=atXY(k);cols.forEach((c,i)=>atTag(p[0]-24+i*48,p[1]+64,c,a,.9))};
  hold('sgw',[GOLD],seg(u,3,3.6));if(u>9.9)hold('sgw',[GOLD,GREEN],1);hold('pgw',[TEAL],seg(u,5.2,5.8));if(u>11.6)hold('mme',[TEAL],seg(u,11.6,12.2));
  // IPアドレスの決定
  const ip=seg(u,5.6,6.4);if(ip>0){pill('IPアドレス',G[0],G[1]-76,GREEN,{a:ip,size:20})}
  // 方針係に確かめる
  {const pp=seg(u,6.4,8.2);atDot([G,C,G],pp,BLUE,null);if(pp>0&&pp<1){const q=along([G,C,G],ease(pp));pill('方針を確認',q[0]-110,q[1],BLUE,{size:18})}}
  pill('まだ相手の札を知らない ＝ 0',640,215,RED,{a:win(u,1.6,4.8,.3),size:24});
  pill('P-GWは、IPアドレスを決め、PCRFに方針を確かめる',640,215,GREEN,{a:win(u,5.2,8.6,.3),size:24});
  pill('宛先札は、受け取る側が決めて、相手に渡す',640,215,GOLD,{a:win(u,8.6,11.8,.3),size:24});
  pill('現場の勘所：TEIDで絞ると、最初の1通を見落とす',640,215,TEAL,{a:seg(u,12.2,12.8),size:22});
  atTrack(4,1)},'road');
cap(.4,5,'MMEが、中継（S-GW）と出口（P-GW）に、道づくりを頼む。');cap(5.2,8.6,'P-GWはIPアドレスを決め、方針係（PCRF）に確かめる。');cap(8.8,13.6,'宛先札（TEID）は受け取る側が決める。最初の手紙だけは0。');ev(.8,'whoosh');ev(3.4,'whoosh');ev(6,'ok');ev(6.4,'tick');ev(8.4,'whoosh');ev(10.2,'whoosh');ev(11.6,'up');

// ===== 8 ⑥ 無線設定 ・ ⑦ 経路確定 ＝ 二つそろうまで、水門は開かない（見せ場）=====
function atTank(level,a=1,t=0,warm=0){const X0=650,Y0=455,W=180,H=150;rr(X0,Y0,W,H,14,{fill:'rgba(8,16,30,.9)',stroke:mix(GOLD2,RED,warm),lw:3+warm*2,a,glow:mix(GOLD2,RED,warm),blur:10+warm*10});
  const wh=(H-12)*level,top=Y0+H-6-wh;x.save();x.globalAlpha*=a;x.beginPath();x.roundRect(X0+6,Y0+6,W-12,H-12,10);x.clip();x.globalAlpha*=.5;x.fillStyle=TEAL;x.beginPath();x.moveTo(X0,Y0+H);for(let i=0;i<=24;i++){const px=X0+i*W/24;x.lineTo(px,top+Math.sin(i*.9+t*3)*3)}x.lineTo(X0+W,Y0+H);x.closePath();x.fill();x.restore();
  txt('中継',X0+W/2,Y0-38,24,INK,{w:900,a});txt('S-GW',X0+W/2,Y0-14,15,GOLD2,{w:700,a})}
scene(17,'⑥ 無線設定 ・ ⑦ 経路確定 ＝ 二つそろうまで開かない',TAGA,(u,d,t)=>{atBG(t);
  const open=seg(u,11.8,12.6),flow=seg(u,12.6,13),slot1=u>7,slot2=u>9.4;
  atMap({only:['ue','enb','mme','pgw'],skip:['sgw'],on:{mme:(u>.4&&u<1)||(u>9.4&&u<10),enb:u>2.4&&u<3.2,ue:u>4.6&&u<5.6||u>14}});
  const lev=u<12?.06+.74*ease(seg(u,.8,9.6)):.8-.55*seg(u,12.2,16.4);
  // 下りデータが、ネット側から流れこむ
  for(let i=0;i<5;i++){const q=((t*.35)+i/5)%1;circ(985-q*150,545,6,TEAL,{a:Math.min(1,q*6,(1-q)*6)*(u<12?1:.6),glow:TEAL})}
  // 基地局へ向かう管と水門
  rr(505,527,145,36,18,{fill:'rgba(147,160,181,.1)',stroke:'rgba(147,160,181,.55)',lw:2});
  const gy=lerp2(0,-64,ease(open));rr(570,500+gy,16,92,4,{fill:mix(RED,GREEN,open),stroke:INK,lw:1.5,glow:open>.5?GREEN:RED,blur:12});
  atTank(lev,1,t,u<12?seg(lev,.5,.8):0);txt('ネットから届く下りデータ',945,612,17,DIM,{w:700,a:seg(u,.8,1.4)});if(open<.5)txt('水門',578,478,18,RED,{w:900,a:seg(u,.8,1.4)});
  // ⑥ 受理の知らせは、包みの中
  const pk=seg(u,.5,2.4);if(pk>0&&pk<1){const q=along(atPts('mme','enb'),ease(pk));atPkg(q[0],q[1],1,0);pill('設定の包み',q[0]+40,q[1]-62,BLUE,{size:18})}
  const op=seg(u,2.4,3.2);if(u>=2.4&&u<3.2){const E=atXY('enb');atPkg(E[0],E[1]-12,1,op);}
  const ac=seg(u,3.2,5);if(ac>0&&ac<1){const q=along(atPts('enb','ue'),ease(ac));atEnv(q[0],q[1],1.1,GOLD,{});pill('受理の知らせ',q[0],q[1]-42,GOLD,{size:18})}
  if(u>2.6&&u<5){const E=atXY('enb');for(let i=0;i<3;i++){const k=((t*.8)+i/3)%1;ring(E[0],E[1],40+k*70,TEAL,(1-k)*.5,2.5)}}
  if(u>=5){const U=atXY('ue'),E=atXY('enb');line(U[0],U[1],E[0],E[1],TEAL,4,{glow:TEAL,a:seg(u,5,5.6)})}
  // 二つの返事
  const t1=seg(u,5.4,7),t2=seg(u,7.6,9.4);
  if(t1>0&&t1<1){const q=along(atPts('enb','mme'),ease(t1));atEnv(q[0],q[1],.9,TEAL,{});atTag(q[0],q[1]+4,TEAL,1,.7);pill('基地局の返事',q[0]-120,q[1]-6,TEAL,{size:18})}
  if(t2>0&&t2<1){const q=along(atPts('ue','enb','mme'),ease(t2));circ(q[0],q[1],20,'#0b1730');circ(q[0],q[1],20,GREEN,{stroke:1,lw:3,glow:GREEN});check(q[0],q[1],18,GREEN);pill('端末の完了',q[0]+50,q[1]-40,GREEN,{size:18})}
  // MME 横の「そろったか」
  const sl=[[775,'基地局の返事',slot1,TEAL],[890,'端末の完了',slot2,GREEN]];sl.forEach((z,i)=>{circ(z[0],330,28,'#0b1730');circ(z[0],330,28,z[2]?z[3]:DIM,{stroke:1,lw:3,glow:z[2]?z[3]:null});if(z[2])check(z[0],330,26,z[3]);else txt(String(i+1),z[0],331,26,DIM,{w:900});txt(z[1],z[0],378,17,z[2]?INK:DIM,{w:700})});
  if(slot1&&!slot2&&u<9.4)txt('？',890,330,34,GOLD,{w:900,a:.5+.5*Math.sin(t*8)});
  // 変更依頼：基地局の宛先札を、中継へ
  const mb=seg(u,9.9,11.5);if(mb>0&&mb<1){const q=along([[600,372],[740,455]],ease(mb));atEnv(q[0],q[1],.9,GOLD,{});atTag(q[0],q[1]+4,TEAL,1,.7);pill('基地局の宛先を伝える',q[0]-150,q[1]+4,GOLD,{size:18})}
  // 開通：下りが基地局を経て端末へ
  if(u>12.6){for(let i=0;i<6;i++){const q=((t*.45)+i/6)%1,px=650-q*520;circ(px,545,6,TEAL,{a:flow*Math.min(1,q*8,(1-q)*8),glow:TEAL})}}
  if(u>13.6){pill('データが流れる',150,468,GREEN,{a:seg(u,13.6,14.2),size:20})}
  pill('⑥ 受理の知らせは、設定の包みの中に入って届く',640,215,BLUE,{a:seg(u,.4,1)*(1-seg(u,5.2,5.6)),size:24});
  pill('片方だけでは、水門は開かない。下りが溜まる',640,215,RED,{a:win(u,7.2,9.8,.3),size:24});
  pill('⑦ そろった。基地局の宛先を中継に伝える',640,215,GREEN,{a:seg(u,9.9,10.6),size:24});
  atTrack(u<9.4?5:6,1);atNote(seg(u,.8,1.4))},'bright');
cap(.4,5,'受理の知らせ（Attach Accept）は、設定の包みの中に入って届く。');cap(5.2,9.6,'基地局の返事と、端末の完了。二つそろうまで、道は開かない。');cap(9.8,16.6,'そろうとMMEが、基地局の宛先を中継に伝える。溜まった下りデータが流れだす。');ev(.5,'whoosh');ev(2.6,'click');ev(5,'ok');ev(5.4,'whoosh');ev(7.6,'whoosh');ev(9.4,'ok');ev(9.9,'whoosh');ev(11.8,'thud');ev(12.6,'up');ev(13.8,'big');

// ===== 9 止まった所を見分ける =====
scene(11,'止まった所を見分ける',TAGA,(u,d,t)=>{atBG(t);AD=80;
  const K=[{f:1,sym:'認証データの応答が、失敗',sus:['hss'],tx:'加入者はいるか。認証データを用意できているか'},{f:4,sym:'セッション作成の応答が、「受理」以外',sus:['sgw','pgw','pcrf'],tx:'原因値・DNS・アドレスのプール・PCRFの応答'},{f:6,sym:'受理は出たが、完了が来ない',sus:['enb','ue'],tx:'無線の再設定・無線品質・端末側の拒否'}];
  const k=Math.max(0,Math.min(2,Math.floor((u-.2)/3.6))),lu=u-.2-k*3.6,c=K[k],X=i=>150+i*163,Y=270,run=ease(seg(lu,.1,1.5)),hit=lu>1.5;
  const pos=c.f*run;
  line(X(0),Y,X(6),Y,'rgba(147,160,181,.35)',3);
  ATN.forEach((s,i)=>{const bad=hit&&i===c.f,ok=i<c.f&&pos>=i-.02,col=bad?RED:ok?GREEN:DIM;circ(X(i),Y,26,'#0b1730');circ(X(i),Y,26,col,{stroke:1,lw:bad?5:3,glow:bad?RED:null});if(bad)txt('×',X(i),Y,34,RED,{w:900});else if(ok)check(X(i),Y,20,GREEN);else txt(String(i+1),X(i),Y+1,24,col,{w:900});txt(s,X(i),Y+47,17,ok||bad?INK:DIM,{w:700})});
  const qx=X(0)+(X(c.f)-X(0))*run;if(!hit)circ(qx,Y-42,10,GOLD2,{glow:GOLD2});
  atMap({only:c.sus,a:.95});
  if(hit){const a=seg(lu,1.5,2.1);c.sus.forEach(n=>{const p=atXY(n),pul=.7+.3*Math.sin(t*8);rr(p[0]-98,p[1]-54,196,108,16,{stroke:RED,lw:4,a:a*pul,glow:RED})});
    pill(c.sym,640,352,RED,{a,size:24});txt('まず疑う所：'+c.tx,640,692,20,GOLD2,{w:900,a:seg(lu,1.9,2.6)})}
  pill('最後に成功した所が、止まった区間を教える',640,196,GOLD,{a:seg(u,.2,.8),size:22})},'tense');
cap(.3,3.6,'失敗したときは、最後に成功した手順を探す。認証の失敗応答なら、名簿（HSS）の側を見る。');cap(3.8,7.2,'作成の応答が受理でなければ、原因値、DNS、アドレスのプール、PCRFを見る。');cap(7.4,10.6,'受理は出たのに完了が来ないなら、無線の再設定、無線品質、端末側を疑う。');ev(1.7,'no');ev(5.3,'no');ev(8.9,'no');

// ===== 10 しめ =====
scene(14,'',TAGA,(u,d,t)=>{endcard(u,t,'一手ずつ追えば、止まった所が見える。','Attach：電源を入れてから、データの道ができるまで')},'bright');
cap(.8,6.5,'七つの区間を順に追えば、つながるまでの道すじが、そのまま見えてくる。');ev(2,'big');
