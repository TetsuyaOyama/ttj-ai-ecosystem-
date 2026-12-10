const TAGD=['DESIGNING POLICY AND QOS',GOLD];
// ---------- 台本内の小さな部品（pd 接頭辞）----------
const pdL=(a,b,k)=>a+(b-a)*k;
function pdFit(s,px,py,maxw,size,col,o={}){let z=size;while(z>12&&tw(s,z,o.w||700)>maxw)z-=1;txt(s,px,py,z,col,o)}
function pdNote(a=1,s='図は説明用のイメージ'){txt(s,1244,702,14,DIM,{al:'right',w:700,a})}
function pdBox(px,py,w,h,col,l1,l2,a=1,ls=22,o={}){rr(px,py,w,h,12,{fill:'rgba(8,16,30,.95)',stroke:col,lw:o.lw||3,a,glow:o.glow?col:null,blur:o.blur||16,dash:o.dash});if(l2){pdFit(l1,px+w/2,py+h*.37,w-20,ls,o.tc||col,{w:900,a});pdFit(l2,px+w/2,py+h*.74,w-20,o.ss||16,INK,{w:700,a})}else pdFit(l1,px+w/2,py+h/2,w-20,ls,o.tc||col,{w:900,a})}
function pdBlk(px,py,col,a=1,s=1){const w=26*s,h=17*s;rr(px-w/2,py-h/2,w,h,4,{fill:col,a:a*.9,glow:col,blur:8});rr(px-w/2,py-h/2,w,h,4,{stroke:'#fff',lw:1.2,a:a*.45})}
function pdPipe(x1,x2,y,h,col,a=1){rr(x1,y-h/2,x2-x1,h,h/2,{fill:col,a:a*.1});rr(x1,y-h/2,x2-x1,h,h/2,{stroke:col,lw:2.2,a:a*.7})}
// 弁。f=0 開、1 閉
function pdGate(gx,py,f,col,a=1){f=clamp(f);const g=24-17*f,c=mix(col,RED,f);rr(gx-9,py-54,18,54-g,4,{fill:c,a,glow:f>.3?RED:null,blur:12});rr(gx-9,py+g,18,54-g,4,{fill:c,a,glow:f>.3?RED:null,blur:12})}
// 順番待ちの列の計画。st=[{x,gap:(直前の通過時刻,番号)=>間隔}]。k 番目の粒は k/r0 秒に x0 から出る
function pdPlan(N,r0,vel,x0,st,off=0){const sp=[],S=st.map(()=>[]),A=st.map(()=>[]);for(let k=0;k<N;k++)sp.push(off+k/r0);
  for(let j=0;j<st.length;j++)for(let k=0;k<N;k++){const xp=j?st[j-1].x:x0,tp=j?S[j-1][k]:sp[k],a=tp+(st[j].x-xp)/vel;A[j].push(a);S[j].push(k?Math.max(a,S[j][k-1]+st[j].gap(S[j][k-1],k-1)):a)}
  return{N,vel,x0,st,sp,S,A}}
function pdPos(P,k,u){let xp=P.x0,tp=P.sp[k];if(u<tp)return null;
  for(let j=0;j<P.st.length;j++){if(u<P.S[j][k]){let m=0;for(let q=0;q<k;q++)if(P.A[j][q]<=u&&u<P.S[j][q])m++;return Math.min(xp+(u-tp)*P.vel,P.st[j].x-26-m*17)}xp=P.st[j].x;tp=P.S[j][k]}
  return xp+(u-tp)*P.vel}
function pdRun(P,u,y,col,a=1,s=1){for(let k=0;k<P.N;k++){const px=pdPos(P,k,u);if(px===null||px>1215)continue;pdBlk(px,y,col,a*Math.min(1,(px-70)/40),s)}}
function pdPhone(px,py,a=1,col=GOLD,on=0){rr(px-30,py-54,60,108,12,{fill:'#0b1730',stroke:col,lw:3,a,glow:on?col:null});rr(px-23,py-42,46,70,4,{fill:'#111c30',a});circ(px,py+43,4,DIM,{a})}
function pdUser(px,py,kind,a=1){const c=kind==='優先'?GOLD:TEAL;circ(px,py,31,c,{a,glow:c,blur:14});txt(kind,px,py+1,19,'#0a1526',{w:900,a})}
function pdKF(K,u){if(u<=K[0][0])return[K[0][1],K[0][2]];for(let i=0;i<K.length-1;i++)if(u<K[i+1][0]){const f=ease(seg(u,K[i][0],K[i+1][0]));return[pdL(K[i][1],K[i+1][1],f),pdL(K[i][2],K[i+1][2],f)]}const Z=K[K.length-1];return[Z[1],Z[2]]}

// ===== 1 題 =====
scene(6,'',TAGD,(u,d,t)=>{bgPlant(t);const a=seg(u,.5,1.5);
  const X=[330,640,950],Y=480,N=[['商品の約束',GOLD],['網のルール',TEAL],['説明できる明細',GREEN]],p=ease(seg(u,1.2,4.6)),cx=X[0]+p*(X[2]-X[0]);
  line(X[0],Y,X[2],Y,'rgba(147,160,181,.35)',3,{a,dash:[3,10]});if(p>0)line(X[0],Y,cx,Y,GOLD,4,{a:a*.8,glow:GOLD});
  N.forEach((n,i)=>{const lit=p>0&&cx>=X[i]-4;rr(X[i]-100,Y-36,200,72,12,{fill:'rgba(8,16,30,.95)',stroke:lit?n[1]:'#4a566b',lw:3,a,glow:lit?n[1]:null});txt(n[0],X[i],Y+1,22,lit?n[1]:DIM,{w:900,a})});
  if(p>0&&p<1){rr(cx-26,Y-92-Math.abs(Math.sin(p*7*Math.PI))*10,52,34,6,{fill:'#1c2431',stroke:GOLD,lw:2.5,glow:GOLD,blur:12});txt('約束',cx,Y-75-Math.abs(Math.sin(p*7*Math.PI))*10,16,GOLD,{w:900})}
  title('ポリシーとQoSの設計','だれに、どの品質を、どう数えるか',a,{y:215,size:78,k:'DESIGNING POLICY AND QOS'})},'deep');
cap(1,5.6,'商品の約束を、網のルールに落とす。その設計の判断を、順に見ていこう。');ev(.6,'ding');

// ===== 2 入口：明細の 1 行から、逆に読む =====
scene(13,'設計の順序は、約束から明細へ',TAGD,(u,d,t)=>{bgPlant(t);
  const NM=[['商品の約束','何を保証するか',GOLD],['識別の方法','',TEAL],['実行点','',TEAL],['数える場所','',TEAL],['超過時の動作','',TEAL],['説明できる明細','',GREEN]];
  const SB=[4,0,1,2,3,5],sw=ease(seg(u,10.5,12)),Y=430,W=172,H=100,TY=508;
  const sx=i=>140+(i+(SB[i]-i)*sw)*200;
  // 探り玉の経路：吹き出し → 明細 → 下の線 → 左へ
  const PT=[[1140,272],[1140,TY],[140,TY]];
  const run1=seg(u,3.2,7.4),run2=seg(u,7.9,9.0);
  // 下の線（なぜ？をたどる道）
  const trk=seg(u,2.9,3.4)*(1-seg(u,10,10.6));
  line(1140,TY,140,TY,'rgba(147,160,181,.4)',3,{a:trk,dash:[3,9]});
  if(run1>0)path(PT,run1,GOLD,4,{a:(1-seg(u,9.8,10.4)),glow:GOLD});
  // 鎖の矢印
  for(let i=0;i<5;i++){const a=seg(u,.9+i*.4,1.4+i*.4);arrow(140+i*200+W/2+3,Y,140+(i+1)*200-W/2-3,Y,DIM,{a:a*(1-sw),lw:3,h:8})}
  // 吹き出し
  const bq=out(seg(u,2.4,3))*(1-seg(u,10.2,10.8));rr(940,205,300,62,14,{fill:'#1c2431',stroke:INK,lw:3,a:bq,glow:GOLD,blur:14});txt('請求のこの行は、何？',1090,236,24,INK,{w:900,a:bq});line(1140,268,1140,Y-H/2,INK,2,{a:bq*(1-seg(u,3.2,3.6)),dash:[3,6]});
  // 説明できない動作
  const ob=out(seg(u,7.2,7.9)),ej=ease(seg(u,9.2,10.2)),ox=pdL(740,420,ej),oy=pdL(318,190,ej)-(1-ob)*60;
  const oa=ob*(1-seg(u,9.6,10.2));
  if(oa>0){line(740,oy+28,740,Y-H/2,RED,2.5,{a:oa*(1-ej),dash:[4,6]});rr(ox-130,oy-27,260,54,12,{fill:'rgba(8,16,30,.95)',stroke:RED,lw:3,dash:[9,6],a:oa,glow:RED,blur:12});txt('説明できない動作',ox,oy+1,24,RED,{w:900,a:oa})}
  // 鎖のノード
  const dist=run1*1238,xpr=dist<=238?1140:1140-(dist-238);
  NM.forEach((n,i)=>{const a=out(seg(u,.3+i*.4,.9+i*.4)),px=sx(i),lit=run1>0&&xpr<=140+i*200+W/2;
    const moving=sw>0&&sw<1&&i===0,hop=i===0?-Math.sin(Math.PI*sw)*135:0;const col=moving?RED:n[2];
    rr(px-W/2,Y-H/2+hop,W,H,12,{fill:'rgba(8,16,30,.95)',stroke:col,lw:3,a,glow:(lit&&u<10.4)||moving?col:null,blur:18});
    if(n[1]){pdFit(n[0],px,Y-14+hop,W-16,23,col,{w:900,a});pdFit(n[1],px,Y+22+hop,W-16,17,INK,{w:700,a})}else pdFit(n[0],px,Y+1+hop,W-16,23,col,{w:900,a})});
  // 探り玉
  if(run1>0&&run1<1){const q=along(PT,run1);circ(q[0],q[1],11,'#fff',{glow:GOLD,blur:24});pill('なぜ？',q[0],q[1]+(q[1]>=TY-1?42:0)-(q[1]>=TY-1?0:34),GOLD,{size:19})}
  if(run2>0&&run2<1){const q=pdKF([[7.9,1140,TY],[8.9,740,TY],[9.3,740,TY-70]],u);circ(q[0],q[1],11,'#fff',{glow:GOLD,blur:24});if(u>8.2)pill('なぜ？',q[0]+100,q[1]+32,GOLD,{size:19})}
  // 結果の札
  const ok=seg(u,7,7.6)*(1-seg(u,7.8,8.3));if(ok>0){check(140,TY+60,34,GREEN,ok);pill('約束まで、つながる',320,TY+62,GREEN,{a:ok,size:20})}
  const ng=seg(u,9,9.4)*(1-seg(u,10.3,10.8));if(ng>0){txt('×',740,Y-H/2-6,58,RED,{w:900,a:ng,glow:RED});pill('約束につながらない',740,TY+58,RED,{a:ng,size:20})}
  const rj=seg(u,10.2,10.8)*(1-seg(u,11.9,12.4));
  txt('明細から、逆に読む',640,596,26,GOLD,{w:900,a:seg(u,4,4.6)*(1-seg(u,7.6,8.2))});
  pill('説明できない動作は、設計に入れない',640,596,RED,{a:seg(u,9.6,10.2)*(1-seg(u,10.6,11)),size:22});
  const sw2=seg(u,11.3,11.9);pill('順序が逆だと、実装が先で、約束があとから決まる',640,596,RED,{a:sw2,size:21})},'warm');
cap(.5,6.6,'設計の順序は、約束から明細まで六つ。利用者の問い合わせには、明細から逆にたどって答える。');cap(7,10.4,'途中でつながらない動作は、説明できない。設計に入れない。');cap(10.3,12.9,'順序を入れ替えると、約束があとから決まる。');for(let i=0;i<6;i++)ev(.4+i*.4,'tick');ev(2.4,'ding');ev(7.4,'ok');ev(9.2,'no');ev(11.6,'no');

// ===== 3 ルールは「どの通信を・どの品質で・どう課金するか」の組 =====
scene(11,'ルールは「どの通信を、どの品質で、どう課金するか」の組',TAGD,(u,d,t)=>{bgPlant(t);
  const a0=out(seg(u,.3,.9)),a1=out(seg(u,.6,1.2)),a2=out(seg(u,.9,1.5)),RY=185,RH=92;
  const lit2=(u>1.6&&u<5.6)?1:0,lit3=u>7.4?1:0;
  pdBox(30,RY,340,RH,TEAL,'契約の情報を持つ役','',a0,24);pdBox(450,RY,340,RH,BLUE,'決める役','4G：PCRF／5G：PCF',a1,26,{glow:lit2,ss:18});pdBox(870,RY,380,RH,GOLD,'実行する役（出口の装置）','4G：PGW／5G：SMF・UPF',a2,24,{glow:lit3,ss:18});
  // 読む
  arrow(374,RY+RH/2,446,RY+RH/2,TEAL,{a:a1,lw:3});txt('読む',410,RY+RH/2-18,18,TEAL,{w:900,a:a1});
  for(let i=0;i<3;i++){const p=((u*.8)+i/3)%1;if(u>1.6&&u<4)circ(374+p*72,RY+RH/2,5,TEAL,{glow:TEAL,a:seg(u,1.6,2)*(1-seg(u,3.6,4))})}
  arrow(794,RY+RH/2,866,RY+RH/2,GOLD,{a:a2*seg(u,6.8,7.4),lw:3});txt('渡す',830,RY+RH/2-18,18,GOLD,{w:900,a:seg(u,6.8,7.4)});
  // 3 つの片が出て、1 つの組になる
  const JN=ease(seg(u,5.4,6.2)),PP=[['どの通信を','フィルタ',TEAL],['どの品質で','',BLUE],['どう課金するか','課金の区分',GOLD]],SPX=[150,423,696],FNX=[165,423,681];
  PP.forEach((p,i)=>{const k=out(seg(u,2.6+i*.6,3.4+i*.6)),cx=pdL(pdL(620,SPX[i],k),FNX[i],JN),cy=pdL(RY+RH+10,375,k);if(k>0)pdBox(cx-115,cy-44,230,88,p[2],p[0],p[1],k,24,{ss:18})});
  txt('＋',294,375,26,DIM,{w:900,a:seg(u,4.6,5.2)});txt('＋',552,375,26,DIM,{w:900,a:seg(u,4.6,5.2)});
  // 3 つをまとめる枠
  const fr=seg(u,5.8,6.6);if(fr>0){rr(36,312,780,126,18,{stroke:GOLD,lw:3.5,a:fr,glow:GOLD,blur:16});txt('ルール',426,300,24,GOLD,{w:900,a:fr})}
  // 渡る札
  if(u>6.6&&u<7.7){const q=pdKF([[6.6,820,375],[7.6,930,RY+RH+34]],u);rr(q[0]-34,q[1]-18,68,36,7,{fill:'#1c2431',stroke:GOLD,lw:2.5,glow:GOLD,blur:12});txt('ルール',q[0],q[1]+1,17,GOLD,{w:900})}
  // 出口の仕分け
  const LY=580,SXX=900;
  pdPipe(40,1240,LY,74,DIM,.9*seg(u,3,3.6));
  line(SXX,RY+RH,SXX,LY-60,GOLD,2.5,{a:lit3*.9,dash:[4,6]});
  rr(SXX-40,LY-60,80,120,12,{stroke:GOLD,lw:3,a:seg(u,6.8,7.6),glow:GOLD,blur:12});
  if(u>3){for(let i=0;i<12;i++){const p=((u*.1)+i/12)%1,px=40+p*1200,m=rnd(i*3.1+1)>.45,al=Math.min(1,p*10,(1-p)*10);
    pdBlk(px,LY,m?TEAL:'#7b869a',al,1.5);
    if(m&&px>SXX+44){const q=seg(u,7.8,8.4)*seg(px,SXX+44,SXX+100);if(q>0){rr(px-27,LY-66,54,26,7,{fill:'#0b1730',stroke:BLUE,lw:2,a:al*q});txt('品質',px,LY-52,17,BLUE,{w:900,a:al*q});rr(px-27,LY+40,54,26,7,{fill:'#0b1730',stroke:GOLD,lw:2,a:al*q});txt('課金',px,LY+54,17,GOLD,{w:900,a:al*q})}}}}
  txt('通信',70,LY-56,20,DIM,{al:'left',w:900,a:seg(u,3,3.6)});
  pill('合う通信だけに、品質と課金が付く',430,LY-112,GOLD,{a:seg(u,8.8,9.4),size:20});
  txt('PCC：TS 23.203（4G）・TS 23.503（5G）',1244,702,14,DIM,{al:'right',w:700,a:seg(u,9.6,10.2)})},'cool');
cap(.5,5.6,'決める役が、契約の情報を読んで、ルールを組み立てる。ルールは三つの片でできている。');cap(5.9,10.6,'ルールは、どの通信を、どの品質で、どう課金するかの組。出口の装置が、通信に当てはめる。');ev(1.6,'tick');for(let i=0;i<3;i++)ev(2.6+i*.6,'tick');ev(5.8,'ok');ev(7.4,'whoosh');ev(8.1,'ding');

// ===== 4 単位が変わる：ベアラ → QoS フロー =====
scene(10,'4G はベアラ、5G は QoS フロー',TAGD,(u,d,t)=>{bgPlant(t);
  const k=ease(seg(u,4.6,6.6)),a=seg(u,.2,.8);
  const L4=[395,450,545],L5=[405,455,505],ys=L4.map((y,i)=>pdL(y,L5[i],k)),LX=[150,1112],col=[BLUE,TEAL,GOLD];
  pdPhone(100,470,a,GOLD);pdBox(1120,435,110,70,GREEN,'出口','',a,22);
  // 4G の枠（合計上限）
  const f4=a*(1-k);
  rr(215,282,850,320,16,{stroke:RED,lw:2.5,dash:[10,7],a:f4});txt('端末単位の合計上限（AMBR）',235,305,19,RED,{al:'left',w:900,a:f4});
  rr(232,336,816,162,12,{stroke:RED,lw:2.5,dash:[10,7],a:f4});txt('APN 単位の合計上限',250,355,18,RED,{al:'left',w:900,a:f4});
  // 5G の枠
  const f5=a*k;rr(215,330,850,230,16,{stroke:RED,lw:2.8,dash:[10,7],a:f5,fill:'rgba(240,117,106,.05)'});txt('セッション単位の合計上限（AMBR）',235,352,19,RED,{al:'left',w:900,a:f5});
  ys.forEach((y,i)=>{pdPipe(LX[0],LX[1],y,22,col[i],a);for(let q=0;q<5;q++){const p=((t*.16*(1+i*.15))+q/5)%1;pdBlk(LX[0]+10+p*(LX[1]-LX[0]-20),y,col[i],a*Math.min(1,p*8,(1-p)*8))}
    const lb=k<.5?'ベアラ':'QoS フロー';pill(lb,400,y,col[i],{a:a*seg(u,.8+i*.3,1.3+i*.3),size:19});
    const qc=k<.5?'QCI':'5QI';rr(920,y-13,62,26,7,{fill:'#0b1730',stroke:col[i],lw:2,a:a*seg(u,1.4+i*.3,1.9+i*.3)});txt(qc,951,y+1,16,col[i],{w:900,a:a*seg(u,1.4+i*.3,1.9+i*.3)})});
  // 見出し
  const h4=seg(u,.6,1.2)*(1-seg(u,4.6,5.2)),h5=seg(u,5.4,6)*1;
  pill('4G：品質は、ベアラの単位で付く',640,208,BLUE,{a:h4,size:24});pill('5G：品質は、QoS フローの単位で付く',640,208,GOLD,{a:h5,size:24});
  // 合計上限の下のことば
  txt('端末単位と APN 単位の上限が、別々にある',640,640,22,INK,{w:900,a:seg(u,2.4,3)*(1-seg(u,4.4,5))});
  txt('上限は、セッション単位に変わる',640,640,24,GOLD,{w:900,a:seg(u,6.8,7.4)});
  txt('用語の対応：QCI → 5QI、PCRF → PCF、PGW → SMF・UPF',640,676,17,DIM,{w:700,a:seg(u,8,8.6)})},'cool');
cap(.4,4.5,'4Gは品質をベアラ単位で扱う。合計上限（AMBR）は、APN単位と端末単位にある。');cap(4.7,9.6,'5Gでは、QoSフローの単位に変わる。合計上限は、セッション単位だ。');ev(.8,'tick');ev(4.8,'whoosh');ev(6.6,'ok');

// ===== 5 速度制御は、複数の点で実装できる =====
const PD5={y:505,A:300,B:600,C:1040,r0:2.2,vel:240};
const pd5A=u=>1-.55*ease(seg(u,10.6,11.4)),pd5B=u=>1-.55*ease(seg(u,6.4,7.2)),pd5C=u=>1-.75*(ease(seg(u,8.3,8.7))-ease(seg(u,9.6,10)));
const pd5P=pdPlan(60,PD5.r0,PD5.vel,100,[{x:PD5.A,gap:s=>1/PD5.r0/pd5A(s)},{x:PD5.B,gap:s=>1/PD5.r0/pd5B(s)},{x:PD5.C,gap:s=>1/PD5.r0/pd5C(s)}],.2);
scene(14,'速度制御は、複数の点で実装できる',TAGD,(u,d,t)=>{bgPlant(t);
  const Y=PD5.y,cA=pd5A(u),cB=pd5B(u),cC=pd5C(u),dimB=1-seg(u,10.2,10.8),a0=seg(u,.2,.8);
  pill('商品の約束：速度を抑える',640,200,INK,{a:seg(u,.3,.9)*(1-seg(u,3.2,3.8)),size:22});
  pdPipe(100,1180,Y,54,DIM,a0);
  // 使用量タンク（②）
  const ta=seg(u,2.4,3)*dimB,U=seg(u,2.8,5.4)*.9,TH=.72;
  rr(565,232,70,168,10,{stroke:GOLD,lw:2.5,a:ta});rr(568,400-U*165,64,U*165,7,{fill:U>TH?RED:GOLD,a:ta*.85,glow:U>TH?RED:GOLD,blur:10});
  line(552,400-TH*165,648,400-TH*165,RED,2.5,{a:ta,dash:[6,5]});txt('しきい値',548,400-TH*165,17,RED,{al:'right',w:900,a:ta});txt('使用量',600,214,19,GOLD,{w:900,a:ta});
  if(u>2.8&&u<5.4)for(let i=0;i<4;i++){const p=((u*.9)+i/4)%1;circ(600,Y-30-p*60,4,GOLD,{a:ta*Math.min(1,p*6,(1-p)*6)})}
  const da=seg(u,4.2,4.8)*dimB;pdBox(760,222,200,76,BLUE,'決める役','4G：PCRF／5G：PCF',da,24,{glow:u>5.3&&u<6.4,ss:15});
  if(u>4.9&&u<5.8)packet([[640,300],[760,262]],seg(u,4.9,5.8),'通知',GOLD);
  if(u>5.9&&u<6.8)packet([[860,298],[600,470]],seg(u,5.9,6.8),'ルール差し替え',BLUE);
  // 時間帯の時計（③）
  const ca=seg(u,7.2,7.8)*dimB,ang=u=>-Math.PI/2+seg(u,7.4,10.6)*Math.PI*1.7,CX=1040,CY=330;
  circ(CX,CY,56,'rgba(8,16,30,.95)',{a:ca});circ(CX,CY,56,BLUE,{stroke:1,lw:3,a:ca,glow:BLUE,blur:12});
  x.save();x.globalAlpha*=ca*.4;x.fillStyle=BLUE;x.beginPath();x.moveTo(CX,CY);x.arc(CX,CY,50,ang(8.3),ang(9.7));x.closePath();x.fill();x.restore();
  line(CX,CY,CX+Math.cos(ang(u))*44,CY+Math.sin(ang(u))*44,GOLD2,4,{a:ca});circ(CX,CY,5,GOLD2,{a:ca});line(CX,CY+56,CX,Y-34,BLUE,2,{a:ca*.8,dash:[4,6]});
  txt('時間帯・場所',CX,CY-76,18,BLUE,{w:900,a:ca});
  // 流れ
  pdRun(pd5P,u,Y,BLUE,a0);
  // 弁
  pdGate(PD5.A,Y,(1-cA)/.55,TEAL,a0);pdGate(PD5.B,Y,(1-cB)/.55,GOLD,a0);pdGate(PD5.C,Y,(1-cC)/.75,BLUE,a0);
  // 名札
  const NB=[['① 契約上の上限','合計上限（AMBR）',TEAL,PD5.A,.9],['② 超過後の低速化','使用量を見て、ルールを差し替える',GOLD,PD5.B,2.6],['③ 時間帯や場所の切替','決めた時間帯・場所だけ',BLUE,PD5.C,7.2]];
  NB.forEach((n,i)=>{const a=seg(u,n[4],n[4]+.6);pdFit(n[0],n[3],572,300,22,n[2],{w:900,a});pdFit(n[1],n[3],598,300,16,INK,{w:700,a});const c=seg(u,12.6+i*.3,13.1+i*.3);if(c>0)check(n[3]+(i===1?150:130),572,24,GREEN,c)});
  // 速度計
  const MX=330,MW=600,sa=seg(u,.8,1.4),lv=Math.min(cA,cB,cC);
  txt('速度',MX-24,640,22,INK,{al:'right',w:900,a:sa});rr(MX,628,MW,26,8,{fill:'#253044',a:sa});rr(MX,628,Math.max(14,MW*lv),26,8,{fill:lv>.9?GREEN:GOLD,a:sa});rr(MX,628,MW,26,8,{stroke:DIM,lw:2,a:sa});
  line(MX+MW*cA,620,MX+MW*cA,662,TEAL,4,{a:sa,glow:TEAL});txt('上限',MX+MW*cA,672,17,TEAL,{w:900,a:sa});
  // 重ねると
  const q=seg(u,10.4,11);if(q>0){const bl=Math.sin(u*6)>0;txt('？',PD5.A,Y-90,52,RED,{w:900,a:q*(bl?1:.35),glow:RED});txt('？',PD5.B,Y-90,52,RED,{w:900,a:q*(bl?.35:1),glow:RED});
    pill('同じ約束を、2 点で重ねた',640,200,RED,{a:q*(1-seg(u,12.3,12.8)),size:22});txt('どちらが効いているのか、見えない',640,262,26,RED,{w:900,a:seg(u,11.2,11.8)*(1-seg(u,12.3,12.8))})}
  pill('役割を分けて決める',640,200,GREEN,{a:seg(u,12.6,13.2),size:24});
  pdNote(sa)},'cool');
cap(.4,4.4,'速度を抑える手段は三つ。契約上の上限、超過後の低速化、時間帯や場所の切替。');cap(4.6,9.8,'使用量がしきい値を越えると通知が上がり、ルールが差し替わって、弁が絞られる。');cap(10.4,13.6,'同じ約束を複数の点で重ねると、どれが効いているのか見えない。役割を分ける。');ev(.9,'tick');ev(2.6,'tick');ev(5,'ping');ev(6.4,'down');ev(7.2,'tick');ev(8.3,'down');ev(9.7,'up');ev(10.8,'no');ev(12.6,'ok');

// ===== 6 ARP：混雑のときに、席を取り合う =====
scene(11,'ARP：混雑のときに、席を取り合う',TAGD,(u,d,t)=>{bgPlant(t);
  const SX=i=>170+i*130,SY=442,cr=seg(u,3.3,3.9)*(1-seg(u,9.4,9.9)),ha=seg(u,.2,.8);
  rr(100,372,1080,150,16,{fill:'rgba(8,16,30,.6)',stroke:mix(DIM,RED,cr),lw:3,a:ha,glow:cr>.3?RED:null,blur:14});
  for(let i=0;i<8;i++)rr(SX(i)-48,392,96,110,12,{stroke:'#4a566b',lw:2,a:ha});
  const drop=(i,arr,kind,y0=300)=>{const k=seg(u,arr,arr+.5),a=seg(u,arr,arr+.2);if(a>0)pdUser(SX(i),pdL(y0,SY,out(k)),kind,a)};
  drop(0,.9,'一般');drop(1,1.9,'優先');
  for(let i=2;i<8;i++){if(i===5){const arr=3.7+3*.35,k=seg(u,arr,arr+.5),sl=ease(seg(u,7.0,8.8)),a=seg(u,arr,arr+.2)*(1-seg(u,8.2,9));if(a>0){x.save();x.translate(SX(5)+sl*190,pdL(300,SY,out(k))+sl*170);x.rotate(sl*1.1);pdUser(0,0,'一般',a);x.restore()}}else drop(i,3.7+(i-2)*.35,'一般')}
  // 優先のサービスが来る
  const pa=seg(u,5.9,6.4),pk=seg(u,7.5,8),py=pdL(300,SY,out(pk));if(pa>0)pdUser(SX(5),py,'優先',pa);
  pill('緊急や優先のサービス',SX(5),262,GOLD,{a:seg(u,6,6.6)*(1-seg(u,8.2,8.8)),size:18});
  {const sl=ease(seg(u,7.0,8.8));pill('席を譲る',SX(5)+190*sl,SY+170*sl-52,RED,{a:seg(u,7.4,7.9)*(1-seg(u,8.3,9)),size:19})}
  txt('平時：席に余裕がある。ARP の差は、見えない',640,222,23,DIM,{w:900,a:seg(u,1.2,1.8)*(1-seg(u,3.1,3.6))});
  banner('混雑',RED,seg(u,3.4,4)*(1-seg(u,9.4,9.9)),222,28);
  txt('だれの席を先に確保し、だれに譲らせるか',640,574,25,GOLD,{w:900,a:seg(u,8.3,8.9)*(1-seg(u,9.8,10.3))});
  pill('試験でも、混雑を作って確かめる',640,645,GREEN,{a:seg(u,9.6,10.2),size:22});
  pdNote(seg(u,3.4,4))},'tense');
cap(.4,4,'ふだんは席に余裕がある。ARPの違いは、平時には効果が見えない。');cap(4.3,10.6,'混雑すると、だれの席を先に確保し、だれに譲らせるかが決まる。だから試験でも、混雑を作る。');ev(.9,'tick');ev(1.9,'tick');ev(3.4,'alarm');ev(6,'up');ev(7.6,'dn');ev(9.6,'ok');

// ===== 7 使用量を、二重に数える（見せ場） =====
const PD7={q:.09,th:.62,r0:3,vel:300,xs:330,x0:60,y:345,BX:430,BW:700};
function pdMk7(uP,uB){const pl=pdPlan(40,PD7.r0,PD7.vel,PD7.x0,[{x:PD7.xs,gap:(s,k)=>(k+1)*PD7.q*uP>=PD7.th?1/(PD7.r0*.22):1/PD7.r0}]);const kth=Math.ceil(PD7.th/(PD7.q*uP))-1;return{uP,uB,pl,tsl:pl.S[0][kth]+.45}}
const PD7A=pdMk7(1,.55),PD7B=pdMk7(.55,.8),PD7C=pdMk7(1,1);
function pdLevel(P,v,w){let s=0;for(let k=0;k<P.pl.N;k++){const f=clamp((v-P.pl.S[0][k])/.45);if(f<=0)break;s+=f*PD7.q*w}return Math.min(1,s)}
scene(18,'使用量を、二重に数える',TAGD,(u,d,t)=>{bgPlant(t);
  const idx=u<7.1?0:u<12.9?1:2,P=[PD7A,PD7B,PD7C][idx],u0=[1,7.4,13][idx],v=[0,1,1][idx]+Math.max(0,u-u0);
  const fa=[seg(u,.3,1)*(1-seg(u,6.4,7.1)),seg(u,7.1,7.7)*(1-seg(u,12.3,12.9)),seg(u,12.9,13.5)][idx],ha=seg(u,.2,.8);
  const Y=PD7.y,XS=PD7.xs,BX=PD7.BX,BW=PD7.BW,PY=215,BY=475,lvP=pdLevel(P,v,P.uP),lvB=pdLevel(P,v,P.uB),slow=v>=P.tsl,ref=idx===2;
  // 流れの道
  pdPipe(40,1215,Y,44,DIM,ha);
  txt('同じ通信',170,Y-52,24,GOLD,{w:900,a:ha});
  // 2 本の目盛り
  txt('ポリシー側の使用量',60,PY,22,BLUE,{al:'left',w:900,a:ha});txt('課金側の使用量',60,BY,22,GOLD,{al:'left',w:900,a:ha});
  rr(BX,PY-18,BW,36,9,{fill:'#253044',a:ha});rr(BX,PY-18,Math.max(0,BW*lvP),36,9,{fill:BLUE,a:ha*fa,glow:BLUE,blur:10});rr(BX,PY-18,BW,36,9,{stroke:ref?GOLD:DIM,lw:ref?3.5:2,a:ha,glow:ref?GOLD:null,blur:14});
  rr(BX,BY-18,BW,36,9,{fill:'#253044',a:ha});rr(BX,BY-18,Math.max(0,BW*lvB),36,9,{fill:ref?DIM:GOLD,a:ha*fa*(ref?.6:1),glow:ref?null:GOLD,blur:10});rr(BX,BY-18,BW,36,9,{stroke:DIM,lw:2,a:ha,dash:ref?[8,6]:null});
  const tx=BX+BW*PD7.th;line(tx,PY-28,tx,PY+34,RED,3,{a:ha});txt('低速化のしきい値',tx,PY-40,18,RED,{w:900,a:ha});
  if(ref){const s=out(seg(u,13.6,14.2));circ(1195,PY,26,GOLD,{a:s,glow:GOLD});txt('正',1195,PY+1,30,'#0a1526',{w:900,a:s});txt('参考値',BX+BW+20,BY,22,DIM,{al:'left',w:900,a:s})}
  const xP=BX+BW*lvP,xB=BX+BW*lvB,gp=seg(Math.abs(xP-xB),30,70)*fa*ha*(ref?0:1);
  if(gp>0){line(xP,PY+20,xP,282,BLUE,2,{a:gp,dash:[4,5]});line(xB,BY-20,xB,282,GOLD,2,{a:gp,dash:[4,5]});const l=Math.min(xP,xB),r=Math.max(xP,xB);arrow(l+2,282,r-2,282,RED,{a:gp,lw:3,h:9});arrow(r-2,282,l+2,282,RED,{a:gp,lw:3,h:9});txt('ずれ',(l+r)/2,262,22,RED,{w:900,a:gp})}
  // 計数所と弁
  circ(XS,Y,44,TEAL,{stroke:1,lw:2.5,a:ha*.6});txt('数える所',XS,Y+66,17,TEAL,{w:900,a:ha*.9});
  pdGate(XS,Y,ease(seg(v,P.tsl-.2,P.tsl+.5)),GOLD,ha*fa);
  pdRun(P.pl,v,Y,TEAL,ha*fa);
  // 複製：1 つの粒が 2 つに数えられる
  for(let k=0;k<P.pl.N;k++){const s0=P.pl.S[0][k],f=(v-s0)/.45;if(f<=0||f>=1)continue;const e=ease(f);
    const tP=BX+BW*Math.min(1,(k+1)*PD7.q*P.uP),tB=BX+BW*Math.min(1,(k+1)*PD7.q*P.uB);
    pdBlk(pdL(XS,tP,e),pdL(Y,PY,e),BLUE,fa*(1-f*.4),.5+.8*P.uP);pdBlk(pdL(XS,tB,e),pdL(Y,BY,e),ref?DIM:GOLD,fa*(1-f*.4),.5+.8*P.uB)}
  pill('1 つの通信が、2 回数えられる',XS+250,Y+68,GOLD,{a:seg(u,1.2,1.8)*(1-seg(u,5.2,5.8)),size:21});
  // 利用者に見えるもの
  txt('速度',60,628,22,INK,{al:'left',w:900,a:ha});circ(170,628,20,slow?RED:GREEN,{glow:slow?RED:GREEN,a:ha*Math.max(fa,.0)});txt(slow?'低速':'通常',206,629,30,slow?RED:GREEN,{al:'left',w:900,a:ha*fa});
  const cn=Math.max(0,Math.min(10,Math.floor((ref?lvP:lvB)*11)));txt('請求額',560,628,22,INK,{al:'left',w:900,a:ha});if(fa>0)coins(690,672,cn,GOLD,fa*ha);
  if(ref){txt('正に連動',690,584,16,GOLD,{w:900,a:fa*seg(u,14.2,14.8)});txt('正に連動',230,584,16,GOLD,{w:900,a:fa*seg(u,14.2,14.8)})}
  // 同時に起きる合図
  if(ref&&v>=P.tsl&&v<P.tsl+1.1){const k=(v-P.tsl)/1.1;ring(170,628,22+k*40,GOLD,1-k,3);ring(690,640,34+k*40,GOLD,1-k,3)}
  // ずれの指摘
  const pA=seg(v,PD7A.tsl+1.4,PD7A.tsl+2)*fa,pB=seg(v,PD7B.pl.S[0][6]+.45,PD7B.pl.S[0][6]+1.1)*(1-seg(v,PD7B.tsl-.1,PD7B.tsl+.3))*fa;
  if(idx===0)pill('低速になったのに、請求が増えない',640,530,RED,{a:pA,size:23});
  if(idx===1)pill('まだ低速でないのに、請求が増えた',640,530,RED,{a:pB,size:23});
  if(ref){txt('どちらの数を正とするかを、先に決める',640,516,26,GREEN,{w:900,a:seg(u,14.6,15.3)});txt('もう一方は、参考値とする',640,550,21,INK,{w:700,a:seg(u,15.4,16)})}
  pdNote(ha)},'tense');
cap(.4,5.2,'同じ通信を、ポリシー側と課金側が別々に数える。数え方が違うと、値がずれる。');cap(5.2,12.6,'低速になったのに、請求が増えない。逆に、まだ低速でないのに、請求が増える。');cap(13,17.8,'どちらの数を正とするかを、先に決める。もう一方は、参考値にする。');
ev(1.2,'tick');ev(1+PD7A.tsl,'no');ev(7.4+PD7B.pl.S[0][6]+.45-1,'tick');ev(7.4+PD7B.tsl-1,'no');ev(13.6,'ok');ev(13+PD7C.tsl-1,'ding');

// ===== 8 3 つの部門の前提が、交わる場所 =====
scene(11,'3 つの部門の前提が、交わる場所',TAGD,(u,d,t)=>{bgPlant(t);
  const CC=[[640,298,'商品の約束','営業の部門',GOLD,[640,240]],[545,432,'ポリシー','網の部門',BLUE,[474,470]],[735,432,'課金','請求の部門',TEAL,[806,470]]];
  CC.forEach((c,i)=>{const a=out(seg(u,.3+i*.5,.9+i*.5));circ(c[0],c[1],118,c[4],{stroke:1,lw:3.5,a,glow:c[4]});circ(c[0],c[1],118,c[4],{a:a*.06});txt(c[2],c[5][0],c[5][1],25,c[4],{w:900,a});txt(c[3],c[5][0],c[5][1]+30,18,INK,{w:700,a})});
  const dec=seg(u,9.2,9.8),cp=seg(u,2.2,2.8);
  rr(565,354,150,60,30,{fill:'rgba(8,16,30,.95)',stroke:dec>0?GREEN:GOLD,lw:3.5,a:cp,glow:dec>0?GREEN:GOLD,blur:dec>0?22:10,dash:dec>0?null:[7,5]});txt('数え方',640,386,28,dec>0?GREEN:GOLD,{w:900,a:cp});
  txt('使用量の',640,342,18,GOLD,{w:700,a:cp});
  // 利用者と問い合わせの札
  const ua=seg(u,2.8,3.4);pdPhone(120,400,ua,INK,u>3.6&&u<9);txt('利用者',120,482,20,INK,{w:900,a:ua});
  const K=[[3.6,205,400],[4.7,520,262],[5.0,520,262],[6.0,440,410],[6.3,440,410],[7.3,850,410],[7.6,850,410],[8.7,205,400],[9.3,205,400],[10.3,640,446],[10.6,640,446],[11,205,400]];
  const tk=pdKF(K,u),ta=seg(u,3.4,3.8);
  const TR=[[205,400],[520,262],[440,410],[850,410],[205,400]],tr=seg(u,3.8,8.7);if(tr>0)path(TR,tr,'rgba(240,117,106,.7)',2.5,{dash:[3,8],a:ta*(1-seg(u,9.2,9.8))});
  rr(tk[0]-48,tk[1]-18,96,36,8,{fill:'#1c2431',stroke:dec>0&&u>10?GREEN:INK,lw:2.5,a:ta,glow:INK,blur:10});txt('問い合わせ',tk[0],tk[1]+1,17,INK,{w:900,a:ta});
  [[4.7,5.7,520,262],[6.0,7.0,440,410],[7.3,8.3,850,410]].forEach(q=>{const a=seg(u,q[0],q[0]+.3)*(1-seg(u,q[1],q[1]+.3));if(a>0){txt('？',q[2],q[3]-50,54,RED,{w:900,a,glow:RED})}});
  const ng=seg(u,8.8,9.4)*(1-seg(u,9.6,10));txt('答えられない',1020,330,36,RED,{w:900,a:ng});txt('どの部門も',1020,290,24,RED,{w:900,a:ng});
  if(u>10.4){check(215,435,30,GREEN,seg(u,10.4,10.9));txt('答えられる',1020,330,36,GREEN,{w:900,a:seg(u,9.8,10.4)});txt('数え方を、先に決める',1020,290,24,GREEN,{w:900,a:seg(u,9.8,10.4)})}
  },'warm');
cap(.4,4.2,'ポリシーは網の部門、課金は請求の部門、商品の約束は営業の部門が持つ。');cap(4.4,9.6,'使用量の数え方は、3部門の前提が交わる場所。曖昧だと、どの部門も答えられない。');ev(.4,'tick');ev(.9,'tick');ev(1.4,'tick');ev(4.7,'no');ev(6,'no');ev(7.3,'no');ev(9.4,'ok');

// ===== 9 自社の網だけでは、制御できない条件 =====
scene(13,'自社の網だけでは、制御できない条件',TAGD,(u,d,t)=>{bgPlant(t);
  const CW=395,CY=182,CH=176;
  const T=[['① ローミング先','品質の設定が、引き継がれない'],['② 暗号化','無料の扱いを、見分けにくい'],['③ 専用ベアラ','対応しない端末がある']];
  T.forEach((c,i)=>{const a=out(seg(u,.3+i*.6,.9+i*.6)),cx=30+i*415+CW/2;card(30+i*415,CY,CW,CH,GOLD,a,0);txt(c[0],cx,CY+CH-52,24,GOLD,{w:900,a});pdFit(c[1],cx,CY+CH-22,CW-24,18,INK,{w:700,a});
    const my=i===0?CY+82:CY+68,p=(t*.34+i*.3)%1;
    if(i===0){line(cx,CY+10,cx,CY+120,DIM,2.5,{a,dash:[5,6]});txt('自社',cx-70,CY+14,17,DIM,{w:700,a});txt('ローミング先',cx+66,CY+14,17,DIM,{w:700,a});
      const tx=cx-140+p*270,cr=tx>cx,fl=cr?(tx-cx)/130:0;rr(tx-30,my-16,60,32,7,{fill:'#1c2431',stroke:GOLD,lw:2.5,a});txt('ルール',tx,my+1,16,GOLD,{w:900,a});
      rr(tx-24,my-52+fl*fl*90,48,22,6,{fill:'#0b1730',stroke:BLUE,lw:2,a:a*(1-fl*.9)});txt('品質',tx,my-41+fl*fl*90,14,BLUE,{w:900,a:a*(1-fl*.9)})}
    if(i===1){const lx=cx+66;lockIcon(lx,my-6,40,GREEN,a);rr(lx-60,my-28,120,64,8,{stroke:DIM,lw:2,a:a*.4,dash:[4,5]});txt('無料',lx,my+8,15,GREEN,{w:900,a:a*.35});
      rr(cx-140,my-16,44,32,7,{fill:'#0b1730',stroke:TEAL,lw:2.5,a});txt('見分け',cx-118,my+1,12,TEAL,{w:900,a});const b=Math.abs(Math.sin(p*Math.PI*2)),bx=cx-96+b*(lx-60-(cx-96));line(cx-96,my,bx,my,TEAL,3,{a:a*.8,dash:[4,5]});if(b>.9)txt('？',lx-72,my-22,30,RED,{w:900,a})}
    if(i===2){const px=cx+98,b=Math.abs(Math.sin(p*Math.PI*2));x.save();x.translate(px,my-2);x.scale(.72,.72);pdPhone(0,0,a,DIM);x.restore();const tipX=pdL(cx-140,px-40,b);rr(cx-150,my-9,tipX-(cx-150),18,9,{fill:GOLD,a:a*.5,stroke:GOLD,lw:2});if(b>.92)txt('×',px-38,my-26,34,RED,{w:900,a})}});
  // 下：2 つの進め方
  const A=out(seg(u,5.4,6)),B=out(seg(u,8.4,9));
  card(30,385,590,290,GREEN,A,0);txt('約束の側で、先に分ける',325,418,26,GREEN,{w:900,a:A});
  rr(55,452,250,170,12,{stroke:GREEN,lw:3,a:A,fill:'rgba(143,211,166,.08)'});txt('できること',180,478,22,GREEN,{w:900,a:A});
  rr(335,452,260,170,12,{stroke:DIM,lw:3,a:A,dash:[8,6]});txt('できないこと',465,478,22,DIM,{w:900,a:A});
  [0,1,2].forEach(i=>{const arr=6.2+i*.7,k=seg(u,arr,arr+.6),a=seg(u,arr,arr+.15);if(a>0){rr(375+(i)*70,pdL(430,560,out(k)),56,36,8,{fill:'#1c2431',stroke:GOLD,lw:2.5,a});txt(['①','②','③'][i],403+i*70,pdL(430,560,out(k))+19,20,GOLD,{w:900,a})}});
  txt('説明できる',180,560,24,GREEN,{w:900,a:seg(u,8,8.6)});check(180,598,24,GREEN,seg(u,8.2,8.8));
  card(660,385,590,290,RED,B,0);txt('実装で、無理に合わせる',955,418,26,RED,{w:900,a:B});
  const NB=6,tilt=Math.sin(u*5)*.02*seg(u,10.6,11.4)*(NB-4)/3;
  x.save();x.translate(955,655);x.rotate(tilt);
  for(let i=0;i<NB;i++){const e=out(seg(u,9+i*.42,9.5+i*.42)),w=i%2?170:190;if(e>0)rr(-w/2+(i%3-1)*10,-31*(i+1)-(1-e)*60,w,27,7,{fill:'rgba(8,16,30,.95)',stroke:RED,lw:2.5,a:e});if(e>0)txt('例外の処理',(i%3-1)*10,-31*(i+1)+14-(1-e)*60,17,RED,{w:900,a:e})}
  x.restore();
  txt('説明できない動作が、残る',955,450,22,RED,{w:900,a:seg(u,11.6,12.2)});
  pdNote(seg(u,9,9.6),'例外の数は説明用のイメージ')},'cool');
cap(.4,5.2,'ローミングや暗号化のように、自社の網だけでは制御できない条件がある。');cap(5.5,8.8,'約束の側で、できることとできないことを、先に分けておく。');cap(9,12.8,'実装で無理に合わせると、例外の処理が増え、説明できない動作が残る。');for(let i=0;i<3;i++)ev(.3+i*.6,'tick');ev(6.3,'tick');ev(7,'tick');ev(7.7,'tick');ev(8.2,'ok');for(let i=0;i<4;i++)ev(9+i*.84,'thud');ev(11.8,'no');

scene(14,'',TAGD,(u,d,t)=>{endcard(u,t,'約束から、逆に読んで設計する。','ポリシーとQoSの設計：説明できる明細から、実装を決める')},'bright');
cap(.8,6.5,'説明できない動作は、設計に入れない。それが、この章の設計の判断だ。');ev(2,'big');
